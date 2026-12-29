---
name: analogic-skill-index
description: 按任务查找 AnalogIC 技能和配套文档，区分芯片仿真与网页调试、PCB 通用要求与免费打样预检、源码交付与完整归档，也可查找软件开发、写作和沟通技能。
---

# AnalogIC 技能导航

先确认要操作的对象和交付物，再从下表打开对应的 `SKILL.md`。用户点名的技能优先。需要组合时，只选分工互补的技能。配套文件的相对路径以引用它的文档为准。

## 统一入口

- [game](game/SKILL.md) 负责游戏开发，自动选择引擎、玩法、美术和测试角色。游戏设置页显示版本号和更新日期，提供「检查更新」按钮。游戏界面可转入 UI 设计入口。
- [ui-library](ui-library/SKILL.md) 负责 UI 设计、交互、前端与桌面实现、验收和组件检索。只设计游戏界面时也可直接使用。

## Agency Agents 专业角色

界面设计、游戏开发、文献综述、前端与桌面应用、电气与嵌入式、统计及测试任务，查阅 [42 个角色的中文用途与技能入口](agency-agents/README_cn.md)。按任务打开相应的 SKILL.md，再读取同目录的 role.md。前端开发可直接进入 [engineering-frontend-developer](agency-agents/engineering/engineering-frontend-developer/SKILL.md)。

## 电路与 PCB

| 任务 | 选择依据 | 入口 |
| --- | --- | --- |
| 芯片设计与仿真 | 在 Virtuoso 或 Spectre 中处理 Library、CellView、测试台、网表、PVT 或 Calibre 物理验证。 | [cadence-analog-ic](cadence-analog-ic/SKILL.md) |
| 网页电路调试 | 在已打开的 OpenCircuit EDA 工作台中定位实例、调试电路、运行 ngspice 或导出波形。 | [opencircuit-workbench](../../opencircuit-eda/skills/opencircuit-workbench/SKILL.md) |
| 通用 PCB 设计与审查 | 启动嘉立创 EDA 专业版，或检查 R3 圆角、M3 绝缘固定孔与禁铜区、鳄鱼夹供电、手焊焊盘、线宽与回流、高速等长、地孔和屏蔽。 | [pcb-user-requirements](pcb-user-requirements/SKILL.md) |
| 嘉立创免费打样 | 刚性板确定走免费打样时，追加检查原理图连接、板框尺寸、层数、阻焊、ERC/DRC、Gerber 与钻孔文件，并核对当期券种。 | [jlcpcb-free-pcb](jlcpcb-free-pcb/SKILL.md) |

用户只说“检查 DRC”时，先根据工程文件区分芯片版图和 PCB。芯片版图选 `cadence-analog-ic`。PCB 先按通用要求审查，以用户的安装图和电气条件为准。仅指定嘉立创 EDA 时，按通用要求处理。明确要免费打样时，再叠加 `jlcpcb-free-pcb`。

## 检索、文档与交付

| 目录 | 什么时候去这里 | 技能入口 |
| --- | --- | --- |
| `find-skill/` | 不记得技能名或希望自动选取技能时，根据任务检索个人技能库。 | [find-skill](find-skill/SKILL.md) |
| `article/` | 降低中文文章的 AI 味，精简套话和重复，保留作者语气与事实。 | [article](article/SKILL.md) |
| `docx/` | 撰写、润色和排版中文文档或技术报告。写电子科大本科论文时，查封面、字体、图表、公式、引用与参考文献规范。 | [docx](docx/SKILL.md) · [本科论文排版规范](docx/references/uestc-undergraduate-thesis.md) |
| `explain-clearly/` | 为零基础读者回答和解释问题。用大白话、生活比喻和具体例子讲清原理或操作步骤。 | [清晰化（explain-clearly）](explain-clearly/SKILL.md) |
| `path/` | 统一使用相对路径，确定引用基准，检查文件、图片和工程链接。 | [path](path/SKILL.md) |
| `output-briefly/` | 用户只要源码和必要目录结构时选用。额外文件按明确要求添加，跳过完整归档流程。 | [output-briefly](output-briefly/SKILL.md) |
| `output/` | 用户需要工程归档、版本交接或验收材料时选用。记录改动、性能变化、复现步骤和验证证据，沿用专业技能指定的文件名和路径。 | [output](output/SKILL.md) |
| `ui-library/` | 检索六个离线 UI 组件库，按图册编号查预览、视频和源码，选型并接入工程。 | [ui-library](ui-library/SKILL.md) |
| `icon_palette/` | 制作或检查桌面图标时读规范第 1 至 6 节。开发软件界面或编写相关提示词时，另读第 7 节，核对应用命名、Etherealnymph 署名、设置页作者按钮、版本号、更新日期、检查更新、字号、窗口、主题与语言。 | [icon-palette](icon_palette/SKILL.md) · [图标与软件界面规范](icon_palette/icon_palette.md) |
| `poteto/` | 复述需求、把模糊描述说准确，或把一项任务的论证和验收做深。 | 见「土豆姐技能」 |
| `matt-pocock/skills/` | 需求访谈、规格、任务拆分、实现、测试、调试、审查、交接。 | 见「Matt Pocock 技能」 |

## 土豆姐技能

| 入口 | 用途 |
| --- | --- |
| [in-your-own-words](poteto/in-your-own-words/SKILL.md) | 让 Agent 用自己的话复述目标和要解决的问题，适合开工前对齐。 |
| [reframe](poteto/reframe/SKILL.md) | 根据现有资料找出对应的专业概念，重写含糊的需求。 |
| [sharpen](poteto/sharpen/SKILL.md) | 在既定范围内补足一手材料、方法和外部验证方式，产出更扎实的提示词。 |

复述现有需求选 `in-your-own-words`。需要逐轮确认取舍时选 Matt 的 `grill-me` 或 `grill-with-docs`。

## Matt Pocock 技能

插件调用名使用 `mattpocock-skills:<技能名>`。读取本地归档时，从对应子目录的 SKILL.md 开始，按需读取同目录的模板和参考文件。

### engineering

| 入口 | 用途 | 具体工作 |
| --- | --- | --- |
| [ask-matt](matt-pocock/skills/engineering/ask-matt/SKILL.md) | 工程流程选择 | 根据当前进度推荐 Matt 的技能或工作流。 |
| [setup-matt-pocock-skills](matt-pocock/skills/engineering/setup-matt-pocock-skills/SKILL.md) | 项目配置 | 配置工单位置、分诊标签、术语表和架构决策记录的布局。 |
| [grill-with-docs](matt-pocock/skills/engineering/grill-with-docs/SKILL.md) | 需求对齐 | 结合现有代码与项目资料追问需求，并记录术语和关键设计决策。 |
| [domain-modeling](matt-pocock/skills/engineering/domain-modeling/SKILL.md) | 领域建模 | 明确业务概念和术语，维护词汇表和架构决策记录。 |
| [prototype](matt-pocock/skills/engineering/prototype/SKILL.md) | 方案验证 | 做一个小原型，验证界面、状态模型或逻辑上的具体假设。 |
| [wayfinder](matt-pocock/skills/engineering/wayfinder/SKILL.md) | 大型任务规划 | 把跨多个会话的大任务拆成一组逐步解决的决策工单。 |
| [to-spec](matt-pocock/skills/engineering/to-spec/SKILL.md) | 整理规格 | 把已经确认的讨论整理成规格，按项目设置处理工单位置。 |
| [to-tickets](matt-pocock/skills/engineering/to-tickets/SKILL.md) | 拆分工单 | 把规格拆成可独立验收的任务，写明前置依赖。 |
| [triage](matt-pocock/skills/engineering/triage/SKILL.md) | 工单分诊 | 分类和核实已有 issue 或外部 PR，整理成可以接手的工作说明。 |
| [implement](matt-pocock/skills/engineering/implement/SKILL.md) | 按任务实现 | 根据指定规格或工单开发并验证具体改动。 |
| [implement-spec](matt-pocock/skills/engineering/implement-spec/SKILL.md) | 整份规格实施 | 按工单依赖推进整份规格，整合改动并完成评审。 |
| [tdd](matt-pocock/skills/engineering/tdd/SKILL.md) | 测试先行 | 按公开行为写失败测试，以最小实现使其通过，再逐项推进。 |
| [diagnosing-bugs](matt-pocock/skills/engineering/diagnosing-bugs/SKILL.md) | 故障诊断 | 复现故障或性能回退，缩小范围、验证原因并检查回归。 |
| [code-review](matt-pocock/skills/engineering/code-review/SKILL.md) | 代码审查 | 分别检查改动是否遵循项目规范、是否实现了原始规格。 |
| [codebase-design](matt-pocock/skills/engineering/codebase-design/SKILL.md) | 模块设计 | 推敲模块职责、接口和测试边界，将复杂逻辑封装在易用接口后。 |
| [improve-codebase-architecture](matt-pocock/skills/engineering/improve-codebase-architecture/SKILL.md) | 架构审视 | 找出值得重构的模块，给出候选和图文报告供选择。 |
| [research](matt-pocock/skills/engineering/research/SKILL.md) | 资料调研 | 查一手资料，整理结论和出处到项目 Markdown。 |
| [pr](matt-pocock/skills/engineering/pr/SKILL.md) | PR 说明 | 梳理改动、前后证据和合并影响，生成 PR 正文。 |
| [retro](matt-pocock/skills/engineering/retro/SKILL.md) | 会话复盘 | 根据编码会话中发生的问题，找出可改进的文档、检查与工具。 |
| [wizard](matt-pocock/skills/engineering/wizard/SKILL.md) | 人工步骤引导 | 将需要人工完成的环境配置或迁移整理成交互式向导。 |

### productivity

| 入口 | 用途 | 具体工作 |
| --- | --- | --- |
| [grill-me](matt-pocock/skills/productivity/grill-me/SKILL.md) | 方案访谈 | 逐轮追问想法或方案，确认关键取舍。 |
| [grilling](matt-pocock/skills/productivity/grilling/SKILL.md) | 访谈基础流程 | 按决策依赖组织问题，给出推荐选项，供访谈技能复用。 |
| [handoff](matt-pocock/skills/productivity/handoff/SKILL.md) | 会话交接 | 记录完成事项、待办和证据路径，让下一位接手者继续。 |
| [teach](matt-pocock/skills/productivity/teach/SKILL.md) | 教学 | 结合当前工作区，分阶段讲解技能或概念。 |
| [to-questionnaire](matt-pocock/skills/productivity/to-questionnaire/SKILL.md) | 问卷 | 把需要他人回答或拍板的事项整理成 Markdown 问卷。 |
| [wait-what](matt-pocock/skills/productivity/wait-what/SKILL.md) | 重新解释 | 补充缺失背景，把上一条没讲清的内容用易懂的话重讲一遍。 |
| [writing-for-agents](matt-pocock/skills/productivity/writing-for-agents/SKILL.md) | Agent 文档 | 写或维护 SKILL.md、AGENTS.md、CLAUDE.md 及其引用资料。 |
