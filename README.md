# AnalogIC · 观澜模拟集成电路

[站点首页](index.html) · [Razavi-Bench 跑分榜](./razavi-bench/index.html) · [电路与系统课堂](./doc/circuits-and-systems-classroom/index.html) · [IC 设计就业行情](./ic-careers/index.html) · [文件索引](./files.html) · [前仿真总报告（PDF）](./pre-simulation/Cadence前仿真总报告.pdf)

AnalogIC 是一个面向模拟集成电路学习与设计的静态站点。你可以按拓扑查找电路原图，对照 Cadence 仿真报告分析性能，检索相关论文，也可以在浏览器里调整元件参数、观察波形。

从[工程导航](projects.html)按分类查找工程，在[下载中心](downloads.html)获取软件与资料。[Skill 库](skills.html)提供独立阅读页、配套说明、单项下载和[完整合集](skills/analogic-skills.zip)。在网站模式下打开[留言与反馈](index.html#feedback)，可通过 FormSubmit 的验证页提交留言。直接打开本地 HTML 时可以先复制留言。

## Razavi-Bench 模拟电路推理跑分榜

打开[综合榜](./razavi-bench/index.html)、[Part 1](./razavi-bench/index.html#part1) 或 [Part 2](./razavi-bench/index.html#part2)，比较 AI 模型分析模拟电路的表现。点击分布图中的柱形筛选分数段，展开模型行查看各轮成绩、评分分布和原站答卷。分卷排名按该卷得分排列，Token 用量与预估费用均按全卷统计。

页面打开时从 [Razavi-Bench 原站](https://razavi-bench.tokenzhang.com/)读取最新成绩，在前台每 60 秒自动检查一次，也可手动刷新。首次使用需要联网。原站不可用时，页面会标明正在使用的备用源或上次同步时间。详见[数据来源和更新说明](./razavi-bench/README.md)。

## 电路与系统课堂

[技术讲义](./doc/circuits-and-systems-classroom/index.html#notes)收录 17 篇英文原文，配有中文标题和导读。按主题筛选，或按 `/` 搜索当前栏目中的标题、文件名与正文。打开讲义后可以使用章节目录、查看 Markdown 源码或下载原文。公式、图表与正文均可离线阅读。

| 学习入口 | 可以怎么用 |
| --- | --- |
| [五管差分放大器](./doc/circuits-and-systems-classroom/index.html#read/5T-Differential-Amplifier-Analysis.md) | 从有源负载和差分对出发，推导增益、共模抑制比和噪声。 |
| [比较器噪声计算](./doc/circuits-and-systems-classroom/index.html#read/Comparator-Noise-Calculation.md) | 结合概率分布图，从判决结果估算输入等效噪声。 |
| [互动实验](./doc/circuits-and-systems-classroom/index.html#labs) | 按 ADC、PLL、SerDes、电路与系统筛选 15 项实验。点标题联网打开实验，点下方链接直接读本地 Markdown 中的实验说明或核查记录。 |
| [项目文档](./doc/circuits-and-systems-classroom/index.html#docs) | 查看原作者的仓库说明、网站开发指南、课程核查等 6 份文档。 |

内容来自 Token Zhang 的 [Circuits & Systems Classroom](https://github.com/Arcadia-1/circuits-and-systems-classroom/tree/e3586f7ff397dcf3037a6466da23a98084c69f67)，遵循 [MIT 许可](./doc/circuits-and-systems-classroom/LICENSE)。[课程原站](https://circuits-and-systems.tokenzhang.com/)与本地讲义按各自实际内容编目。修改讲义后，在工程根目录运行 `python -B portal/export.py --classroom-only` 刷新阅读页数据和公开索引，需安装 `beautifulsoup4` 和 `markdown-it-py`。只阅读无需安装依赖。

## 中国大陆 IC 设计就业行情

[打开行情更新表](./ic-careers/index.html)，点击日期查看当天报告。每次更新保留北京时间、材料链接和当期结论，同一天的旧版可在日期下展开。

| 日期 | 更新时间（北京时间） | 更新内容 |
| --- | --- | --- |
| [2026-12-14](./ic-careers/index.html?issue=2026-12-14T11%3A02) | 11:02 · [初版 10:41](./ic-careers/index.html?issue=2026-12-14T10%3A41) | 增补模拟芯片设计、模拟版图、制造与封装招聘同比，新增 2027 年行业展望。 |

| 入口 | 首期内容 |
| --- | --- |
| [行业展望](./ic-careers/index.html?issue=2026-12-14T11%3A02#forecast) | 对照国内生产、招聘和全球销售预测，按产品线列出判断与后续观察指标。 |
| [设计方向对比](./ic-careers/index.html?issue=2026-12-14T11%3A02#tracks) | 11 个模拟与混合信号方向，按校招或社招样本单位数排序。展开查看岗位要求、项目建议与出处。 |
| [薪酬样本](./ic-careers/index.html?issue=2026-12-14T11%3A02#pay) | 6 条校招、8 条社招报价与 4 项平台均值，按不同口径展示，可下载带来源的 CSV。 |
| [公司与招聘](./ic-careers/index.html?issue=2026-12-14T11%3A02#companies) | 10 家企业，涵盖大陆芯片公司和联发科技（MediaTek）大陆岗位，分开记录经营指标、招聘计划与招聘入口。 |
| [读研选组](./ic-careers/index.html?issue=2026-12-14T11%3A02#labs) | 按方向查 10 个代表课题组，含牛胜普、刘佳欣、孙楠。查看公开成果、招生依据与进组前值得问的问题。 |

[项目说明与首期材料](./ic-careers/README.md)介绍数据范围、样本局限和更新方法。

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
| [电路与系统课堂](./doc/circuits-and-systems-classroom/index.html) | 阅读电路讲义、公式和仿真图，按主题查找互动实验。 |
| [Razavi-Bench 跑分榜](./razavi-bench/index.html) | 按模型、厂商和分数段查找成绩，对比模拟电路推理得分、满分率与成本。 |
| [Cadence 前仿真](./pre-simulation/web.html) | 查看电流基准、全差分运放、LDO、DAC、ADC 和 PLL 的原图、测试条件与结果，共 689 项分析。 |
| [电路参考库](./circuit-reference/) | 按拓扑、来源、器件数量或网表状态筛选，查看中文说明、原文和原理图，也可[只看原站 Verified 电路](./circuit-reference/index.html?verified=1)。 |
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

从首页或桌面快捷方式进入各项目。课程和工具资料统一放在 `doc/` 下。日常更新只生成公开文件和索引。整站和单个项目的 ZIP 按需打包。

| 项目目录 | 主要内容 |
| --- | --- |
| `opencircuit-eda/` | 网页、两个启动脚本、`source/` 源码、`releases/3.1.2/` 桌面版和便携版、`backup-2.1.0/` 源码基线 |
| `circuitjs/` | 经典电路网页、`经典电路库/` 原始演示与网表、`desktop/` 独立工作台 |
| `cadence-bridge/` | `v1/`、`v2/` 工具和报告，`v3-notes/` 脚本与记录 |
| `PaperDB/` | 论文检索、数据库、`audit/` 核查结果和 `archives/` 原始分卷 |
| `reading/` | 模拟 CMOS 阅读页与 `library/` 阅读资料 |
| `ciciec/` | 赛题、附件、选题推荐及企业调研 |
| `ic-careers/` | IC 设计就业报告、薪酬样本、公司招聘、研究生选组和按期保存的来源 |
| `razavi-bench/` | 模拟电路推理跑分榜、原站数据读取脚本与指标说明 |
| `circuit-reference/` | 电路参考库、预览、网表与维护工具 |
| `pre-simulation/` | 前仿真报告、原图和复现记录 |
| `portal/` | 首页资源、预览服务、导出和打包工具 |
| `deploy-to-github/` | 发布工具与使用说明 |
| `doc/circuits-and-systems-classroom/` | 上游仓库快照、图表与交互实验源码，新增的中文导航页为 `index.html`，阅读器资源放在 `classroom/` |
| `doc/tool/` | 本机保留的 `Toolbox/`（ADCToolbox）和 `gmoverid-skill/` 源码及中文 Word 指南，不随课堂网页发布 |
| `docs/model/` | 各工程共用的本机工艺库，保留原路径 |

## 站点目录与部署

根目录的 `index.html` 和本 README 是站点入口。公开文件与工程共用同一份路径，原始 Cadence 工程中的本机入口保留为 `index.html`，公开报告和回放使用 `web.html`。在线文件索引读取公开仓库目录，无法连接时使用公开快照。直接打开本地文件索引时可读取本机清单。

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
