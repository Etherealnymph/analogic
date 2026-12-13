# AnalogIC · 观澜模拟集成电路

[在线浏览](https://etherealnymph.github.io/analogic/) · [文件索引](https://etherealnymph.github.io/analogic/#files) · [前仿真总报告（PDF）](./pre-simulation/Cadence前仿真总报告.pdf)

AnalogIC 是一个面向模拟集成电路学习与设计的静态站点。你可以按拓扑查找电路原图，对照 Cadence 仿真报告分析性能，检索相关论文，也可以在浏览器里调整元件参数、观察波形。

## 工程导航

| 模块 | 可以做什么 |
| --- | --- |
| [Cadence 前仿真](https://etherealnymph.github.io/analogic/pre-simulation/) | 查看电流基准、全差分运放、LDO、DAC、ADC 和 PLL 的原图、测试条件与结果，共 689 项分析。 |
| [电路参考库](https://etherealnymph.github.io/analogic/circuit-reference/) | 从 9,360 条电路记录中按拓扑、来源、器件数量和网表状态筛选，放大查看原图。 |
| [PaperDB 论文库](https://etherealnymph.github.io/analogic/PaperDB/) | 按标题、作者、年份或 DOI 检索 JSSC 与 ISSCC 论文题录，跳转至出版页面。 |
| [Cadence Bridge](https://etherealnymph.github.io/analogic/cadence-bridge-v2/) | 对比五个工艺角的运放波形，查看 45 组工艺、电压与温度（PVT）条件下的指标。 |
| [模拟 IC 阅读库](https://etherealnymph.github.io/analogic/reading/) | 按专题与难度选择文献，查看先修知识、推荐理由和阅读重点。 |
| [CircuitJS 工作台](https://etherealnymph.github.io/analogic/circuitjs/) | 打开示例电路，操作开关、调整元件参数，观察电压和电流的变化。 |

在首页按 `/` 或 `Ctrl+K`（macOS 使用 `⌘K`）进入文件搜索。试着输入 `全差分运放`，再按文件类型筛选报告或原图。

## 示例：比较运放在不同工艺角下的表现

1. 打开 [Cadence Bridge](https://etherealnymph.github.io/analogic/cadence-bridge-v2/)，选择「开环增益」，对比不同工艺角下曲线穿过 0 dB 的频率。
2. 在 [PVT 数据](https://etherealnymph.github.io/analogic/cadence-bridge-v2/#results) 中固定电压和温度，比较各工艺角的单位增益带宽与相位裕度。
3. 对照[运放仿真报告](https://etherealnymph.github.io/analogic/cadence-bridge-v2/report/index.html)中的测试方法和指标要求，检查结果是否达标。

Cadence Bridge 展示已完成的仿真数据。需要实时修改电路并重新仿真时，可以使用 CircuitJS 工作台中的示例。

## 本地运行

站点无需构建。安装 Git 和 Python 3 后，在终端运行以下命令。

```sh
git clone https://github.com/Etherealnymph/analogic.git
cd analogic
python -m http.server 8000 --bind 127.0.0.1
```

打开 [http://127.0.0.1:8000/](http://127.0.0.1:8000/)。如果系统使用 `python3` 或 `py` 启动 Python，请替换最后一行的 `python`。按 `Ctrl+C` 停止服务。

## 部署到 GitHub Pages

在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，指定 `main` 分支和 `/(root)` 目录。保留根目录下的 [index.html](./index.html) 和 [.nojekyll](./.nojekyll)，并保持目录名的大小写与链接一致。

## 资料来源与反馈

CircuitJS 电路模拟器由 Paul Falstad 开发，Iain Sharp 完成 JavaScript 移植。详见 [CircuitJS 作者与许可说明](https://etherealnymph.github.io/analogic/circuitjs/about.html)。引用论文时，请通过题录中的 DOI 核对原始出版信息。

遇到失效链接、题录错误或仿真数据疑问，欢迎[提交 Issue](https://github.com/Etherealnymph/analogic/issues)，附上页面地址、复现步骤和相关测试条件。
