---
name: icon-palette
description: 生成或重绘个人专属桌面软件透明背景渐变图标（#009AE4 -> #6C78D2 -> #9F50A3）。当需要为新软件制作 icon、统一桌面图标配色或把现有 logo 改成同款透明背景渐变图标并导出多尺寸 .ico 时使用。
---

# 个人专属 Icon 配色规范

本规范用于将任意软件 Logo 或新建图标统一为同一套**明亮、柔和、高对比、适配青绿色系桌面**的扁平渐变透明背景风格。

## 1. 标准色板与渐变参数

| 位置 | 名称 | HEX | RGB | 作用 |
| --- | --- | --- | --- | --- |
| `0.00` | 晴空湛蓝 | `#009AE4` | `(0, 154, 228)` | 左上起始色，明亮清爽，避免沉闷 |
| `0.50` | 雾面靛蓝 | `#6C78D2` | `(108, 120, 210)` | 中间过渡色，柔化冷暖反差，层次干净 |
| `1.00` | 梅子兰紫 | `#9F50A3` | `(159, 80, 163)` | 右下收尾色，在青绿/浅蓝壁纸上提供稳定对比 |

- **渐变方向**：对角线线性渐变，坐标权重推荐为 `t = 0.55 * (x / (w - 1)) + 0.45 * (y / (h - 1))`（左上 `#009AE4` → 中部 `#6C78D2` → 右下 `#9F50A3`）。
- **色彩特征**：不使用荧光红橙、纯黑深灰或高饱和霓虹紫，避免“太冲”或“太阴沉”。

## 2. 视觉与导出硬性规范

- **背景**：必须是**真透明 RGBA 背景**（四角 `alpha = 0`），不加底色块、圆角方框、边框或投影。
- **风格**：扁平极简矢量风（Flat Minimalist Vector），**禁止** 3D 浮雕、高光反光、玻璃质感或描边发光。
- **留白**：按主体可见像素外接框裁切后，居中补齐正方形并四周留约 **6%** 透明边距。
- **ICO 多尺寸标准**：`256x256`、`128x128`、`64x64`、`48x48`、`32x32`、`16x16`（RGBA）。
- **Windows 编译接入**：使用 `csc.exe` 编译 WinForms EXE 时加上：
  `/win32icon:"%~dp0你的图标.ico"`

## 3. 两个标准示例

### 示例一：CodexSwitcher（六边交织结）
- **文件**：`app.ico`（应用于 `CodexSwitcher.exe`）
- **图形特征**：极简几何六边交织线条轮廓，内部镂空全部保持真透明，桌面壁纸可直接透过镂空显示。
- **配色应用**：左上环弧呈 `#009AE4`，中心交错区域柔和过渡至 `#6C78D2`，右下环弧收于 `#9F50A3`。
- **导出规格**：透明 RGBA 多尺寸 `.ico`（256 → 16），6% 四周透明留白。

### 示例二：DeepSeekDSH（官方鲸鱼轮廓）
- **文件**：`deepseek.ico`（应用于 `DeepSeekDSH.exe`）
- **图形特征**：严格保留官方鲸鱼原始轮廓（背鳍、尾鳍、胸鳍、眼部镂空与腹部弧形负空间），不做任何形态改写。
- **配色应用**：鲸背与额部呈 `#009AE4`，躯干中部平滑过渡为 `#6C78D2`，尾鳍与腹鳍边缘过渡至 `#9F50A3`。
- **导出规格**：透明 RGBA 多尺寸 `.ico`（256 → 16），6% 四周透明留白。

## 4. 可复用执行流程

### 方式 A：已有 Logo / 透明 PNG（优先推荐）
直接基于原图 Alpha 通道像素级重填色板，可 **100% 保留原始轮廓与抗锯齿边缘**，零形状漂移：

```python
import numpy as np
from PIL import Image

def hex_rgb(h):
    h = h.lstrip("#")
    return np.array([int(h[i:i+2], 16) for i in (0, 2, 4)], dtype=np.float32)

STOPS = [
    (0.00, hex_rgb("#009AE4")),
    (0.50, hex_rgb("#6C78D2")),
    (1.00, hex_rgb("#9F50A3")),
]

def apply_gradient(t):
    t = np.clip(t, 0.0, 1.0)
    rgb = np.zeros(t.shape + (3,), dtype=np.float32)
    for i in range(len(STOPS) - 1):
        t0, c0 = STOPS[i]
        t1, c1 = STOPS[i + 1]
        mask = (t >= t0) & (t <= t1 if i == len(STOPS) - 2 else t < t1)
        f = np.zeros_like(t)
        f[mask] = (t[mask] - t0) / (t1 - t0)
        for ch in range(3):
            rgb[..., ch][mask] = c0[ch] + (c1[ch] - c0[ch]) * f[mask]
    return np.clip(np.round(rgb), 0, 255).astype(np.uint8)

def recolor_to_ico(src_png, out_ico, pad_ratio=0.06):
    im = Image.open(src_png).convert("RGBA")
    alpha = np.array(im, dtype=np.uint8)[..., 3]
    ys, xs = np.where(alpha > 10)
    y0, y1 = int(ys.min()), int(ys.max()) + 1
    x0, x1 = int(xs.min()), int(xs.max()) + 1
    crop_a = alpha[y0:y1, x0:x1]
    h, w = crop_a.shape

    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    t = 0.55 * (xx / max(1, w - 1)) + 0.45 * (yy / max(1, h - 1))
    crop_im = Image.fromarray(np.dstack([apply_gradient(t), crop_a]), mode="RGBA")

    side = max(w, h)
    pad = int(round(side * pad_ratio))
    canvas_side = side + pad * 2
    canvas = Image.new("RGBA", (canvas_side, canvas_side), (0, 0, 0, 0))
    canvas.paste(crop_im, ((canvas_side - w) // 2, (canvas_side - h) // 2), crop_im)

    sizes = [(256, 256), (128, 128), (64, 64), (48, 48), (32, 32), (16, 16)]
    canvas.save(out_ico, format="ICO", sizes=sizes)
```

### 方式 B：用 AI 生图工具制作新图标或重绘参考图
可直接复用以下提示词模板：

```text
Keep the exact logo silhouette, proportions, and negative-space cutouts unchanged
(or design a clean minimalist single-shape icon for <软件主题>).
Remove the background completely so it is truly transparent (alpha = 0).
Flat minimalist vector app icon style: no 3D bevel, no glossy highlights,
no drop shadow, no outer border, no background square, no text.
Fill strictly with a smooth diagonal linear gradient:
#009AE4 (top-left cerulean blue) -> #6C78D2 (middle soft indigo blue) -> #9F50A3 (bottom-right plum orchid purple).
Crisp anti-aliased edges centered with ~6% even transparent padding.
```

## 5. 验收清单

- [ ] 四角与镂空区域为真透明（无白底或棋盘格底）。
- [ ] 实际渐变色值严格为 `#009AE4` → `#6C78D2` → `#9F50A3`。
- [ ] 放置在青绿色桌面壁纸（如 `#72F0DE`）上轮廓清晰、不融色、不刺眼。
- [ ] 导出 `.ico` 包含 `256/128/64/48/32/16` 六个尺寸图层。

## 6. 配色参考图

制作前，打开与本文件同级的 [reference 目录](reference/)，查看 [app.ico](reference/app.ico)、[deepseek.ico](reference/deepseek.ico) 和 [perm_tool.ico](reference/perm_tool.ico)。这些图标用于对照渐变方向、颜色过渡和明暗层次。新图标的轮廓以本次任务为准。

导出后，将成品与参考图按相同尺寸、相同背景并排检查。具体色值以第 1 节为准。若无法预览 ICO 文件，按第 1、2 节制作，并注明未完成目视比对。

## 7. 软件命名、作者标识与界面设置

仅在软件开发需求涉及应用界面或编写相应开发提示词时使用本节。单独制作图标、撰写普通文档、翻译或处理无界面的脚本时不套用这些规则。局部修改限于用户要求的范围。

为新应用命名时优先使用简洁的英文名称。保留用户指定的名称和已有品牌名。应用名称与界面语言分别决定，英文应用名不代表需要双语界面。

### 作者标识

- 在设置页或「关于」页显示「作者 Etherealnymph」。没有这两个页面时，在现有的软件信息区显示署名。作者名始终保留原有大小写。
- 设置页允许添加按钮时，优先将署名做成「作者 Etherealnymph」按钮。用户点击后，用系统默认浏览器打开 [Etherealnymph 主页](https://etherealnymph.github.io/web-projects/index.html)。仅打开设置页时不触发跳转。
- 英文界面使用「Author Etherealnymph」，链接地址保持不变。

### 版本信息

在设置页显示只读的「版本号」和「更新日期」（YYYY-MM-DD）。从项目版本配置和对应版本的发布记录读取，随版本同步更新。缺少数据时标为「待确认」，不要用设备当天日期代替。验收时打开设置页，核对两项与当前版本的发布信息一致。英文标签使用「Version」和「Last updated」。

### 检查更新

在版本信息旁提供「检查更新」按钮（英文为「Check for updates」）。点击后异步查询该应用当前平台和发布渠道的官方版本信息。检查期间显示进度并防止重复请求。按项目版本规则比较版本号，确保 1.10 高于 1.9。

- 有新版时显示目标版本、发布日期和可用的更新说明，提供「前往更新」入口。由用户确认后打开官方发布页或应用商店。
- 查询成功且没有更高版本时显示「已是最新版本」。离线、超时或返回数据无效时说明检查失败并提供重试。未配置更新源时明确提示，不虚报已是最新版。
- 验收时分别验证有新版、已是最新版、检查失败后重试三种情况。检查过程不自动安装、重启或刷新页面。

### 基础设置

- 设置页提供字体大小、默认窗口大小和主题三项。保存用户选择，重启后恢复。默认窗口大小用于下次打开窗口。
- 主题提供「日间」「夜间」「跟随系统」三种模式。手动选择日间或夜间时保持该主题。选择跟随系统时，启动时读取系统外观，运行中响应系统变化。主窗口、设置页、菜单和弹窗应同步更新。

### 语言设置

- 用户未明确要求中英双语时，按用户指定或项目现有的界面语言提供单语版本，不添加语言切换控件，也不并排显示中英文。
- 仅在用户明确要求中英双语时，在上述三项基础设置之外增加「语言」设置，提供简体中文和英语两种选择。切换后更新所有已打开的界面，后续新窗口和重启后继续使用所选语言。
- 英文模式下，应用提供的所有中文内容都要有英文版本。覆盖窗口标题、菜单、按钮、表单、占位文字、提示、错误消息、通知、空状态、图表、帮助、关于页、无障碍标签及图片内文字。动态生成的消息和默认示例也要翻译。集中管理文案，英文缺项时不得回退到中文。保留用户输入、文件名和原始数据。

### 验收

核对作者名为 `Etherealnymph`。若提供作者按钮，确认进入设置页时不会自动跳转，点击后能打开指定主页。

逐一切换三种主题，再改变系统外观，确认只有跟随系统模式自动切换。检查字体大小和默认窗口大小在重启后生效。单语版检查没有语言切换入口。双语版对照两套文案检查缺项，切到英文后遍历各页面并触发异常提示，确认应用文案无中文残留、无截断，再切回中文验证。
