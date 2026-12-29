---
name: game
description: 游戏开发统一入口。用于原创游戏策划、原型、玩法编程、关卡、叙事、音效、美术、游戏界面与测试。按项目选择网页、Unity、Godot、Unreal 或 Roblox 工作方法。
---

# 游戏开发

通过 Codex 全局入口调用时，先解析本技能目录联接的真实目标，再相对该目录打开下表链接。也可从 `analogic-skill-index` 所在目录定位同一技能库。按任务只读匹配的 SKILL.md 和它引用的 role.md，组合必要的互补角色。直接完成用户要求，无需用户逐个调用。不要重复加载已读入口。

先识别现有引擎、平台、输入方式和用户要求的交付物。已有工程沿用其技术栈。只改局部功能时只读对应角色，例如修复 Godot 材质只看着色器。新建可玩原型时先打通输入、玩法反馈和胜负或重开流程，再扩展内容。

| 任务 | 角色入口（按左侧顺序） |
| --- | --- |
| 核心循环、规则与难度 | [game-designer](../agency-agents/game-development/game-designer/SKILL.md) |
| 关卡、剧情、资源平衡，按需分别选取 | [level-designer](../agency-agents/game-development/level-designer/SKILL.md)、[narrative-designer](../agency-agents/game-development/narrative-designer/SKILL.md)、[economy-designer](../agency-agents/game-development/economy-designer/SKILL.md) |
| 音效、技术美术、Blender 工具 | [game-audio-engineer](../agency-agents/game-development/game-audio-engineer/SKILL.md)、[technical-artist](../agency-agents/game-development/technical-artist/SKILL.md)、[blender-addon-engineer](../agency-agents/game-development/blender-addon-engineer/SKILL.md) |
| Unity 架构、编辑器、联机、材质 | [unity-architect](../agency-agents/game-development/unity-architect/SKILL.md)、[unity-editor-tool-developer](../agency-agents/game-development/unity-editor-tool-developer/SKILL.md)、[unity-multiplayer-engineer](../agency-agents/game-development/unity-multiplayer-engineer/SKILL.md)、[unity-shader-graph-artist](../agency-agents/game-development/unity-shader-graph-artist/SKILL.md) |
| Godot 玩法、联机、着色器 | [godot-gameplay-scripter](../agency-agents/game-development/godot-gameplay-scripter/SKILL.md)、[godot-multiplayer-engineer](../agency-agents/game-development/godot-multiplayer-engineer/SKILL.md)、[godot-shader-developer](../agency-agents/game-development/godot-shader-developer/SKILL.md) |
| Unreal 系统、联机、美术、场景 | [unreal-systems-engineer](../agency-agents/game-development/unreal-systems-engineer/SKILL.md)、[unreal-multiplayer-architect](../agency-agents/game-development/unreal-multiplayer-architect/SKILL.md)、[unreal-technical-artist](../agency-agents/game-development/unreal-technical-artist/SKILL.md)、[unreal-world-builder](../agency-agents/game-development/unreal-world-builder/SKILL.md) |
| Roblox 体验、脚本、角色 | [roblox-experience-designer](../agency-agents/game-development/roblox-experience-designer/SKILL.md)、[roblox-systems-scripter](../agency-agents/game-development/roblox-systems-scripter/SKILL.md)、[roblox-avatar-creator](../agency-agents/game-development/roblox-avatar-creator/SKILL.md) |
| 网页游戏、桌面外壳、多语言 | [engineering-frontend-developer](../agency-agents/engineering/engineering-frontend-developer/SKILL.md)、[engineering-desktop-app-engineer](../agency-agents/engineering/engineering-desktop-app-engineer/SKILL.md)、[engineering-i18n-engineer](../agency-agents/engineering/engineering-i18n-engineer/SKILL.md) |
| 性能、回归测试、无障碍 | [testing-performance-benchmarker](../agency-agents/testing/testing-performance-benchmarker/SKILL.md)、[testing-test-automation-engineer](../agency-agents/testing/testing-test-automation-engineer/SKILL.md)、[testing-accessibility-auditor](../agency-agents/testing/testing-accessibility-auditor/SKILL.md) |
| HUD、菜单、背包、设置、按钮和交互反馈 | [UI 设计入口](../ui-library/SKILL.md)，按引擎使用原生控件或适配网页实现 |

## 游戏设置

开发游戏或修改设置界面时，在设置页显示只读的「版本号」和「更新日期」（YYYY-MM-DD）。从项目版本配置和对应版本的发布记录读取，随版本同步更新。缺少数据时标为「待确认」，不要用设备当天日期代替。验收时打开设置页，核对两项与当前版本的发布信息一致。

### 检查更新

在版本信息旁提供「检查更新」按钮（英文为「Check for updates」）。点击后异步查询该应用当前平台和发布渠道的官方版本信息。检查期间显示进度并防止重复请求。按项目版本规则比较版本号，确保 1.10 高于 1.9。

- 有新版时显示目标版本、发布日期和可用的更新说明，提供「前往更新」入口。由用户确认后打开官方发布页或应用商店。
- 查询成功且没有更高版本时显示「已是最新版本」。离线、超时或返回数据无效时说明检查失败并提供重试。未配置更新源时明确提示，不虚报已是最新版。
- 验收时分别验证有新版、已是最新版、检查失败后重试三种情况。检查过程不自动安装、重启或刷新页面。保留当前游戏进度和暂停状态。

## 交付

只要求策划时提供设计成果。要求实现时实际开发，按范围验证输入、状态切换、失败重试、画面适配和性能。区分实测结果与尚未运行的项目。
