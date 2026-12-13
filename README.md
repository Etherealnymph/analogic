# AnalogIC · 观澜模拟集成电路

[站点首页](index.html) · [文件索引](./index.html#files) · [前仿真总报告（PDF）](./pre-simulation/Cadence前仿真总报告.pdf)

AnalogIC 是一个面向模拟集成电路学习与设计的静态站点。你可以按拓扑查找电路原图，对照 Cadence 仿真报告分析性能，检索相关论文，也可以在浏览器里调整元件参数、观察波形。

## 在线仿真、下载与集创赛

| 入口 | 使用方法 |
| --- | --- |
| [OpenCircuit EDA 3.1.2 网页版](./opencircuit-eda/index.html) | 从首页或顶部导航直接打开[器件表征](./opencircuit-eda/characterize.html)、[电路工作台](./opencircuit-eda/workbench.html)、[原理图编辑器](./opencircuit-eda/classic.html)和[经典电路](./opencircuit-eda/examples.html)。 |
| [下载 Windows x64 便携版](./opencircuit-eda/download.html) | 在下载页点击“下载 Windows 版”。浏览器核对 SHA-256 后保存一个约 102.2 MiB 的 EXE 文件。程序未签名，自带桌面运行环境。 |
| [CircuitJS 经典电路](./opencircuit-eda/examples.html) | 交互运行 131 个电路，另有 4 个 ngspice 测试台，可从共射放大器或全加器开始。 |
| [第十一届集创赛 · CICIEC](./ciciec/11ciciecindex.html) | 按 14 个技术方向浏览赛题与附件，查看[选题推荐](./ciciec/11ciciecrecommend.html)和[命题企业调研](./ciciec/11cicieccompanies.html)。 |

网页版和便携版都能使用通用 MOS 模型。需要 RF018 时，在器件表征页点击“载入模型”，选择包含 `rf018.scs` 和 `cor_*.scs` 的授权目录。文件由本机读取，站点和下载包均未附带该工艺库。转换使用确定性工艺角，不运行统计失配、Verilog-A 或 PCF，签核前请用原始工艺环境复核。桌面版和网页版分别保存工程，完整工程导出可能包含导入的模型。

请通过 HTTPS 或本机 HTTP 服务打开网页版和下载页。首页加载时不会预取桌面程序。下载过程中请保持页面打开，校验失败时可以重新下载。没有安装 Node.js 也能使用桌面版。

## 工程导航

| 模块 | 可以做什么 |
| --- | --- |
| [Cadence 前仿真](./pre-simulation/web.html) | 查看电流基准、全差分运放、LDO、DAC、ADC 和 PLL 的原图、测试条件与结果，共 689 项分析。 |
| [电路参考库](./circuit-reference/) | 从 9,360 条电路记录中按拓扑、来源、器件数量和网表状态筛选，放大查看原图。 |
| [PaperDB 论文库](./PaperDB/) | 按标题、作者、年份或 DOI 检索 JSSC 与 ISSCC 论文题录，跳转至出版页面。 |
| [Cadence Bridge](./cadence-bridge/v2/web.html) | 对比五个工艺角的运放波形，查看 45 组工艺、电压与温度（PVT）条件下的指标。 |
| [模拟 IC 阅读库](./reading/) | 按专题与难度选择文献，查看先修知识、推荐理由和阅读重点。 |
| [CircuitJS 工作台](./circuitjs/) | 打开示例电路，操作开关、调整元件参数，观察电压和电流的变化。 |

在首页按 `/` 或 `Ctrl+K`（macOS 使用 `⌘K`）进入文件搜索。试着输入 `全差分运放`，再按文件类型筛选报告或原图。

## 示例：比较运放在不同工艺角下的表现

1. 打开 [Cadence Bridge](./cadence-bridge/v2/web.html)，选择「开环增益」，对比不同工艺角下曲线穿过 0 dB 的频率。
2. 在 [PVT 数据](./cadence-bridge/v2/web.html#results) 中固定电压和温度，比较各工艺角的单位增益带宽与相位裕度。
3. 对照[运放仿真报告](./cadence-bridge/v2/report/web.html)中的测试方法和指标要求，检查结果是否达标。

Cadence Bridge 展示已完成的仿真数据。需要实时修改电路并重新仿真时，可以使用 CircuitJS 工作台中的示例。

## 项目文件放在哪里

在本机工程中，每个项目只有一个一级目录。日常使用从首页或桌面快捷方式进入。日常更新只生成公开文件和索引。整站和单个项目的 ZIP 按需打包。

| 项目目录 | 主要内容 |
| --- | --- |
| `opencircuit-eda/` | 网页、两个启动脚本、`source/` 源码、`releases/3.1.2/` 桌面版和便携版、`backup-2.1.0/` 源码基线 |
| `circuitjs/` | 经典电路网页、`经典电路库/` 原始演示与网表、`desktop/` 独立工作台 |
| `cadence-bridge/` | `v1/`、`v2/` 工具和报告，`v3-notes/` 脚本与记录 |
| `PaperDB/` | 论文检索、数据库、`audit/` 核查结果和 `archives/` 原始分卷 |
| `reading/` | 模拟 CMOS 阅读页与 `library/` 阅读资料 |
| `ciciec/` | 赛题、附件、选题推荐及企业调研 |
| `circuit-reference/` | 电路参考库、预览、网表与维护工具 |
| `pre-simulation/` | 前仿真报告、原图和复现记录 |
| `portal/` | 首页资源、预览服务、导出和打包工具 |
| `deploy-to-github/` | 发布工具与使用说明 |
| `docs/model/` | 各工程共用的本机工艺库，保留原路径 |

## 站点目录与部署

根目录的 `index.html` 和本 README 是站点入口。公开文件与工程共用同一份路径，原始 Cadence 工程中的本机入口保留为 `index.html`，公开报告和回放使用 `web.html`。站点文件索引只读取公开清单。

### 在 GitHub Pages 上使用

1. 将 [首页](./index.html)、`.nojekyll` 和公开资源一起发布。使用完整工程时，按 `.gitignore` 和 `portal/pages-manifest.json` 核对公开文件，避免上传本机数据库与工艺库。直接部署不需要 ZIP。
2. 在 GitHub Pages 中选择存放首页的发布目录。站内链接、模块、下载文件和演示资源均相对各自的页面或脚本加载。修改仓库名称或在子目录部署时无需修改站点域名。
3. 从发布后的首页进入 [器件表征](./opencircuit-eda/characterize.html)、[下载页](./opencircuit-eda/download.html) 或 [集创赛](./ciciec/11ciciecindex.html)。Markdown 在仓库页面中打开时会显示文件预览，交互功能请从 Pages 站点进入。

### 按需打包（完整工程）

在项目根目录运行 `python -B portal/package_pages.py` 可生成整站包 `portal/releases/AnalogIC.zip`。部署时解压其中的文件，保留 `.nojekyll`。只需单个项目时，使用 `python -B portal/package_pages.py --project CICIEC`，或用 `--help` 查看其他项目名称。生成的 ZIP 可在分发后删除。Windows 下载页直接读取 `opencircuit-eda/windows/` 下的分片，保留这些文件才能正常下载。

### 本机预览

完整工程中双击“启动网站.bat”，或在项目根目录运行 `python -B portal/serve.py`，打开终端显示的地址。该服务只提供公开清单中的文件。若手中只有部署 ZIP，在解压后的独立目录启动静态 HTTP 服务，浏览器访问服务给出的地址。

## 资料来源与反馈

CircuitJS 电路模拟器由 Paul Falstad 开发，Iain Sharp 完成 JavaScript 移植。详见 [CircuitJS 作者与许可说明](./circuitjs/about.html)。引用论文时，请通过题录中的 DOI 核对原始出版信息。

遇到失效链接、题录错误或仿真数据疑问，欢迎在当前仓库的 Issues 中反馈，附上页面地址、复现步骤和相关测试条件。
