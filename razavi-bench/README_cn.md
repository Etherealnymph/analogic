<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/analogic/razavi-bench/index.html"><img src="../portal/analogic-49007af7-192.png" alt="Razavi-Bench 跑分榜" width="100"></a>
</p>

<h1 align="center">Razavi-Bench 跑分榜</h1>

<p align="center">
  <strong>在同一分卷内比较模拟电路推理成绩，展开一行查看各轮得分和原始答卷。</strong>
</p>

<p align="center">
  <a href="README_cn.md"><img src="../portal/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_en.md"><img src="../portal/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/analogic/razavi-bench/index.html"><img src="../portal/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/analogic"><img src="https://img.shields.io/github/stars/Etherealnymph/analogic?style=flat" alt="GitHub Stars"></a> <a href="#license"><img src="https://img.shields.io/badge/License-Notes-785395" alt="License"></a>
</p>

<div align="center">

[上级 · AnalogIC · 观澜模拟集成电路](../README_cn.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/analogic/downloads.html) &nbsp;·&nbsp; [⭐ Star](#stars)

</div>

<a name="reference"></a>

<details>
<summary>项目原始说明与使用记录</summary>

# Razavi-Bench 跑分榜

[综合榜](./index.html) · [Part 1](./index.html#part1) · [Part 2](./index.html#part2) · [原站](https://razavi-bench.tokenzhang.com/)

在浏览器里比较 AI 模型的模拟电路分析表现。页面可独立部署到静态网站，无需 API 密钥或本地数据库。首次加载需要联网。

## 阅读榜单

- 排名按所选卷的得分从高到低排列，同分沿用原站数据顺序。搜索、筛选和按其他列排序时保留名次。概览统计所选卷的全部模型配置。
- 得分使用原站当前生效的 `active.score_percent`，包含部分分。满分率是 4 分作答次数除以总作答次数。各轮区间表示单轮得分的最低值到最高值。
- 点击分布图按每 5 个百分点筛选，区间含左端，最后一档包含 100%。再次点击同一柱形可取消。展开模型行可查看各轮得分、0 到 4 分的作答次数、全卷资源用量和原站答卷链接。
- Token 和预估美元费用汇总所有题目与轮次，仅统计答题模型。费用按未缓存输入、缓存输入和输出各自的单价估算。切换分卷不拆分费用。缺少用量或单价时，相应指标显示“—”。

## 数据与刷新

浏览器直接读取 [Razavi-Bench 成绩索引](https://razavi-bench.tokenzhang.com/data/direct_qa/index.json) 和[原站单价表](https://razavi-bench.tokenzhang.com/assets/pricing.js)。程序仅解析单价表里的数值，不执行远程脚本。原站暂时不可用时尝试[上游 GitHub 备份](https://raw.githubusercontent.com/Arcadia-1/razavi-bench/main/docs/data/direct_qa/index.json)，备用数据可能有延迟。页面不打包题目、图片、答案或完整数据集。

打开页面即请求数据，标签页可见时每 60 秒检查一次。回到页面时如果距上次检查已满一分钟，会立即刷新。右上角显示本次同步时间，页尾和“评分说明”显示原站数据生成时间，均为北京时间。同步成功后，浏览器会在允许时保存最近一次成绩汇总。请求失败或收到更旧的榜单时保留已有成绩并显示提示。

## 维护

`scores.js` 负责数据读取、校验、估价及本地缓存，`bench.js` 负责筛选、排序、绘图和定时刷新。完整 AnalogIC 工程中如需修改页面，可在根目录运行以下命令，更新发布清单和本机文件索引后启动预览。

```powershell
python -B portal/export.py --bench-only
python -B portal/build.py
python -B portal/serve.py
```

单独打包使用 `python -B portal/package_pages.py --project Razavi-Bench`。日常查看成绩无需重新导出或打包。

</details>

<a name="stars"></a>

## ⭐ Star 趋势与认可

若这里的电路或说明帮你验证了一个想法，欢迎在 [GitHub 点亮 Star](https://github.com/Etherealnymph/analogic)。图表与头像反映整个 AnalogIC 仓库。

<p align="center">
  <a href="https://www.star-history.com/#Etherealnymph/analogic&amp;Date"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Etherealnymph/analogic&amp;type=Date&amp;theme=dark">
    <img width="760" src="https://api.star-history.com/svg?repos=Etherealnymph/analogic&amp;type=Date" alt="AnalogIC Star History">
  </picture></a>
</p>

### 感谢贡献者

<p align="center">
  <a href="https://github.com/Etherealnymph/analogic/graphs/contributors"><img src="https://contrib.rocks/image?repo=Etherealnymph/analogic" alt="AnalogIC contributors"></a>
</p>

[参与讨论与反馈](https://github.com/Etherealnymph/analogic/issues) · [贡献记录](https://github.com/Etherealnymph/analogic/graphs/contributors)

<a name="license"></a>

## 📄 许可证

本目录未声明统一许可。论文、图纸、软件与赛题请分别核对原始授权，转载时保留来源与署名。

[↑ 回到顶部](#top)
