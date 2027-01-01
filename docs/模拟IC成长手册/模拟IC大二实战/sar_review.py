"""复查寒假训练中的 10 位单调切换 SAR。只读已有波形，不调用仿真器。

用法  python sar_review.py
      python sar_review.py --results 数据 --frame 2 --lead 40
这里只适用于原工程 1.2 V 供电、1 V 参考、50 MS/s 和 65 ps 锁存延时的测试台。
"""
import argparse
import cmath
import csv
import math
from bisect import bisect_left
from collections import defaultdict
from pathlib import Path
from statistics import mean

DEFAULT = Path(__file__).resolve().parent / "数据"


def load_psf(path):
    """读取随手册保存的逐位波形表，也支持原实验的 PSF ASCII。"""
    data = defaultdict(list)
    if path.suffix == ".csv":
        with path.open(encoding="ascii", newline="") as lines:
            for row in csv.DictReader(lines):
                for key, value in row.items():
                    data[key].append(float(value))
    else:
        with path.open(encoding="ascii") as lines:
            for line in lines:
                if line.strip() == "VALUE":
                    break
            for line in lines:
                if line.startswith("END"):
                    break
                name, value = line.split()
                data[name.strip('"').lower()].append(float(value))
    time = data["time"]
    if not time or any(len(v) != len(time) for v in data.values()):
        raise ValueError("波形为空或向量长度不一致")
    if any(a >= b for a, b in zip(time, time[1:])):
        raise ValueError("时间轴非严格递增")
    return data


def trace(path, frame, lead):
    d = load_psf(path)
    t = d["time"]

    def sample(key, instant):
        i = bisect_left(t, instant)
        if not 0 < i < len(t):
            raise ValueError("采样时间越界")
        w = (instant - t[i-1]) / (t[i] - t[i-1])
        return d[key][i-1] * (1-w) + d[key][i] * w

    def edges(key, rising):
        x = d[key]
        for i, (a, b) in enumerate(zip(x, x[1:])):
            crossed = (a < .6 <= b) if rising else (b <= .6 < a)
            if crossed:
                yield t[i] + (t[i+1] - t[i]) * (.6-a) / (b-a)

    starts = list(edges("clks", False))
    if not 1 <= frame <= len(starts):
        raise ValueError(f"帧号应在 1 到 {len(starts)} 之间")
    start = starts[frame-1]
    stop = next((x for x in edges("clks", True) if x > start), t[-1])
    def in_frame(key, rising):
        return [x for x in edges(key, rising) if start < x < stop]

    clock = in_frame("xdut.clkc", False)
    valid = in_frame("xdut.valid", True)
    eoc = in_frame("eoc", True)
    if (len(clock), len(valid), len(eoc)) != (10, 10, 1):
        raise ValueError("本帧的比较、有效信号或转换完成信号次数异常")
    voltage = sample("vip", start) - sample("vin", start)
    residual = voltage * 1000
    ideal = max(0, min(1023, math.floor((voltage + 1) * 512)))
    # 码线稳定后再读，独立核对由十次 outp 拼出的结果。
    code = sum((sample(f"d{b}", eoc[0] + 200e-12) > .6) << b for b in range(10))
    reconstructed = 0
    rows = []
    for i, (begin, done) in enumerate(zip(clock, valid)):
        bit = 9 - i
        if not begin < done < done + 65e-12 < (clock + [stop])[i+1]:
            raise ValueError("比较、Valid 和锁存的先后关系异常")
        vp = sample("xdut.tp", begin - lead * 1e-12)
        vn = sample("xdut.tn", begin - lead * 1e-12)
        ideal_bit = (ideal >> bit) & 1
        outp = sample("xdut.outp", done + 65e-12)
        actual_bit = int(outp > .6)
        reconstructed += actual_bit << bit
        rows.append([bit, begin*1e9, residual, (vp-vn)*1000, (vp+vn)*500,
                     (done-begin)*1e12, outp, ideal_bit, actual_bit])
        # 沿理想路径逐位更新。分歧之后两条路径采用的开关动作可能不同。
        residual -= (2*ideal_bit - 1) * 500 / 2**i
    if reconstructed != code:
        raise ValueError(f"逐位重建为 {reconstructed}，输出总线为 {code}，请复核时序")
    return voltage, ideal, code, rows


def records(path, n):
    with path.open(encoding="utf-8-sig", newline="") as file:
        rows = list(csv.DictReader(file))
    if len(rows) != n or any(r["valid"].lower() != "true" for r in rows):
        raise ValueError(f"{path.name} 点数或有效标志异常")
    return rows


def gain(root):
    # 首尾两点分别碰到 0 和 1023，排除输出限幅后再拟合。
    grid = records(root / "oa_sparse.csv", 66)
    x = [float(r["input_v"]) for r in grid[1:-1]]
    y = [int(r["code"]) for r in grid[1:-1]]
    xm, ym = mean(x), mean(y)
    k = sum((u-xm)*(v-ym) for u,v in zip(x,y)) / sum((u-xm)**2 for u in x)
    b = ym - k*xm
    residual = [v-(k*u+b) for u,v in zip(x,y)]
    print(f"中间 64 点拟合  code = {k:.5f} × Vin + {b:.5f}，斜率偏差 {(k/512-1):+.4%}")
    print(f"最大绝对拟合残差 {max(map(abs, residual)):.4f} 码。不能据此判定全码 INL。")
    # 相干正弦，直接计算基波的 DFT 系数，单边峰值除以 0.98 V 输入峰值。
    for name, tone in [("oa_fft_low", 3), ("oa_fft_10MHz", 51)]:
        rows = records(root / (name+".csv"), 256)
        if any(abs(float(r["time_s"])-(18+20*i)*1e-9) > 1e-13 for i,r in enumerate(rows)):
            raise ValueError("采样时刻偏离原测试台")
        coef = sum(int(r["code"])*cmath.exp(-2j*math.pi*tone*i/256) for i,r in enumerate(rows))
        print(f"{50*tone/256:.6f} MHz 基波幅度法  {2*abs(coef)/256/.98:.4f} 码/V")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--results", type=Path, default=DEFAULT)
    parser.add_argument("--frame", type=int, default=2, help="直流帧号，从 1 开始")
    parser.add_argument("--lead", type=int, default=40, choices=range(20,101), metavar="20..100",
                        help="在比较时钟下降沿中点之前多少 ps 读上极板")
    args = parser.parse_args()
    wave = args.results / "逐位波形.csv"
    if not wave.is_file():
        wave = args.results / "oa_smoke.psfascii"
    v, ideal, code, rows = trace(wave, args.frame, args.lead)
    print(f"第 {args.frame} 帧  Vin = {v:.6f} V  理想码 {ideal}  输出码 {code}  提前 {args.lead} ps")
    print("位  时钟/ns  理想/mV  上极板差/mV  共模/mV  至Valid/ps  outp/V  理想位  锁存位")
    for bit, t, ref, dv, cm, delay, outp, a, b in rows:
        print(f"D{bit} {t:8.4f} {ref:9.4f} {dv:11.4f} {cm:9.4f} {delay:9.2f} {outp:8.4f} {a:5} {b:6}",
              "*" if a != b else "")
    gain(args.results)
