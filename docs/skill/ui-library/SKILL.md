---
name: ui-library
description: UI 设计统一入口。用于网页、桌面软件与游戏界面的设计、美化、交互、实现和验收。从本地离线 UI 图册挑选网页或桌面应用组件，按编号、效果或名称查找预览、视频和源码。本地缺失时自动访问对应官网补查。适用于 React Bits、Aceternity UI、Motion Primitives、Cult UI、Animate UI、Libraries.dev 的选型与集成。
---

# UI 设计与组件库

通过 Codex 全局入口调用时，先解析本技能目录联接的真实目标，再相对该目录打开下表链接。也可从 `analogic-skill-index` 所在目录定位同一技能库。按任务只读匹配的 SKILL.md 和它引用的 role.md，组合必要的互补角色。直接完成用户要求，无需用户逐个调用。不要重复加载已读入口。

| 任务 | 角色入口（按左侧顺序） |
| --- | --- |
| 布局、配色、字体、组件样式 | [design-ui-designer](../agency-agents/design/design-ui-designer/SKILL.md) |
| 导航与任务流程、用户研究、按画像走查 | [design-ux-architect](../agency-agents/design/design-ux-architect/SKILL.md)、[design-ux-researcher](../agency-agents/design/design-ux-researcher/SKILL.md)、[design-persona-walkthrough](../agency-agents/design/design-persona-walkthrough/SKILL.md) |
| 品牌一致性、包容性视觉、图解叙事、生图提示词 | [design-brand-guardian](../agency-agents/design/design-brand-guardian/SKILL.md)、[design-inclusive-visuals-specialist](../agency-agents/design/design-inclusive-visuals-specialist/SKILL.md)、[design-visual-storyteller](../agency-agents/design/design-visual-storyteller/SKILL.md)、[design-image-prompt-engineer](../agency-agents/design/design-image-prompt-engineer/SKILL.md) |
| 微交互、动效与操作反馈 | [design-whimsy-injector](../agency-agents/design/design-whimsy-injector/SKILL.md) |
| 网页实现、桌面应用、国际化、数据可视化 | [engineering-frontend-developer](../agency-agents/engineering/engineering-frontend-developer/SKILL.md)、[engineering-desktop-app-engineer](../agency-agents/engineering/engineering-desktop-app-engineer/SKILL.md)、[engineering-i18n-engineer](../agency-agents/engineering/engineering-i18n-engineer/SKILL.md)、[engineering-data-visualization-engineer](../agency-agents/engineering/engineering-data-visualization-engineer/SKILL.md) |
| 界面精修、无障碍、性能、自动化回归 | [design-ui-finish-gate-reviewer](../agency-agents/design/design-ui-finish-gate-reviewer/SKILL.md)、[testing-accessibility-auditor](../agency-agents/testing/testing-accessibility-auditor/SKILL.md)、[testing-performance-benchmarker](../agency-agents/testing/testing-performance-benchmarker/SKILL.md)、[testing-test-automation-engineer](../agency-agents/testing/testing-test-automation-engineer/SKILL.md) |
| 应用图标、主题和设置页规范 | [icon-palette](../icon_palette/SKILL.md) |

只查组件编号或预览时直接使用下方检索流程。纯设计评审无需查询组件库。开发界面时优先沿用项目设计系统，需要具体控件或动效时再检索组件。游戏 HUD 和菜单优先考虑输入设备、可读性与引擎约束。

## 资料入口

以本技能真实源目录为基准，资料位于 `../../../../html/docs/UI-Archive/`。使用全局入口时先解析目录联接。优先检索本地资料，按需联网补查。目录迁移后通过参数 `--root` 指定资料目录。

- `UI.docx` 按编号浏览静态图册。打开 `index.html` 可搜索并播放本地演示，保留同级 `gallery/`。点击组件名会联网。
- `final.json` 每行记录依次包含库序号、图册编号、名称、分类、官网链接、图片名和视频名。空文件名表示没有对应预览。媒体文件相对 `gallery/` 解析。
- `source/` 内为六份源码压缩包。日常查找无需解压 `Offline.zip`。该备份不含 final.json，若仅有备份，用网页搜名称，再查源码包。

## 选型

先看项目框架、版本、样式系统和目标交互。把中文需求换成英文关键词，例如流光边框试 border、beam、trail，粒子背景试 particles，加载动画试 loader、orbs。以本技能目录为基准运行下列命令，也可直接用脚本路径从其他工作目录调用。

```sh
python scripts/search.py 001 --files
python scripts/search.py "blur text" --files
python scripts/search.py "Vue tooltip"
```

| 组件库官网 | 用途 | 压缩包内入口 |
| --- | --- | --- |
| [React Bits](https://reactbits.dev/) | 文字、背景、鼠标特效 | src 下按 JS 或 TS、CSS 或 Tailwind 选择对应版本 |
| [Aceternity UI](https://ui.aceternity.com/) | 卡片、光效与网页组件 | 读取同名 JSON 的 files、依赖和样式配置 |
| [Motion Primitives](https://motion-primitives.com/) | 过渡与交互反馈 | components/core |
| [Cult UI](https://www.cult-ui.com/) | 创意控件和组合示例 | apps/www/registry/default/ui 与 example |
| [Animate UI](https://animate-ui.com/) | React 或 Vue 控件 | apps/v2/registry，核对框架与底层组件库 |
| [Libraries.dev](https://libraries.dev/) | 光效、语音与模型 | packages 中查实现，sites 中查示例 |

## 官网补查

1. 本地目录不可用、检索无匹配，或缺少任务所需的源码、预览、依赖说明、框架版本时，自动访问对应官网补查。用户要求仅离线处理时跳过联网，说明本地缺项。
2. 有组件记录时先打开 `final.json` 中的官方详情页。链接失效或没有记录时，从上表进入对应官网，按组件名、效果和框架查找。未指定组件库时按用途选择最相关的官网。需要源码时可继续查阅官网链接的官方仓库。
3. 核对线上版本与目标工程的兼容性及许可。回复中标明线上补查的内容并附详情页链接，不为线上独有组件编造本地编号。官网无法访问或内容受限时说明缺项，给出可用的本地替代项。未经用户要求不覆盖离线备份。

## 接入与验收

只问推荐时，给出少量候选的编号、名称、用途和相对预览路径。指定编号时优先查该条目。脚本返回的路径只是候选，打开源码核实功能和许可。缺少公开实现时明确说明，不把演示页面当作完整源码。

要求实现时，只将所需源码、样式和资源复制到目标工程，保留许可声明。不要改写资料库或直接运行归档脚本。检查依赖、别名、主题变量和外部资源。原生桌面框架按交互原理适配。涉及应用主题与语言时配合 icon-palette。

验证构建、交互、键盘操作、深浅主题和减少动态效果设置。需要离线运行时断网检查资源加载，报告实际验证范围和剩余依赖。