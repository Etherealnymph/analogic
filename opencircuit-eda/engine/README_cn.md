<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/analogic/opencircuit-eda/workbench.html"><img src="../../portal/analogic-49007af7-192.png" alt="浏览器求解器" width="100"></a>
</p>

<h1 align="center">浏览器求解器</h1>

<p align="center">
  <strong>查看 ngspice 的 WebAssembly 封装和许可，回到工作台核对仿真输出。</strong>
</p>

<p align="center">
  <a href="README_cn.md"><img src="../../portal/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_en.md"><img src="../../portal/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/analogic/opencircuit-eda/workbench.html"><img src="../../portal/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/analogic"><img src="https://img.shields.io/github/stars/Etherealnymph/analogic?style=flat" alt="GitHub Stars"></a> <a href="https://etherealnymph.github.io/analogic/opencircuit-eda/download.html"><img src="https://img.shields.io/badge/OpenCircuit-3.1.2-196fb9" alt="OpenCircuit 3.1.2"></a> <a href="#license"><img src="https://img.shields.io/badge/License-Notes-785395" alt="License"></a>
</p>

<div align="center">

[上级 · OpenCircuit EDA](../README_cn.md) &nbsp;·&nbsp; [总目录](../../README_cn.md) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/analogic/downloads.html) &nbsp;·&nbsp; [⭐ Star](#stars)

</div>

<a name="reference"></a>

<details>
<summary>项目原始说明与使用记录</summary>

# OpenCircuit 浏览器求解器

`ngspice.mjs` 与同仓库 `circuit-lab/vendor/ngspice.mjs` 字节一致。原始包为 `@o.z/ngspice-wasm@0.0.0`（ngspice 46）。构建来源、打包修订和许可证见 [原始封装](https://github.com/Etherealnymph/web-projects/tree/54f201e5933fd3419a71cb55617ac6403856083b/circuit-lab/vendor)、[WASM 许可证](WASM-LICENSE.txt)和 [ngspice 许可证](NGSPICE-COPYING.txt)。

`sky130/sky130_fd_pr__ind_03_90.model.spice` 为 SkyWater 原始四端螺旋电感子电路。引脚顺序为 a、b、中心抽头 ct、衬底 sub。获取自 [SkyWater 固定版本](https://github.com/google/skywater-pdk-libs-sky130_fd_pr/blob/f62031a1be9aefe902d6d54cddd6f59b57627436/cells/ind_03/sky130_fd_pr__ind_03_90.model.spice)，保留原文和 [Apache-2.0 许可证](sky130/LICENSE)。将该模型和 `sky130/tank.cir` 放入同一工程目录，运行入口中的 AC 分析即可观察并联谐振峰。测试激励为 1 A 小信号电流，端口电压数值对应端口阻抗（Ω）。

`sky130/mos-transfer.cir` 采用同一发布版本的 [1.8 V NMOS](https://github.com/google/skywater-pdk-libs-sky130_fd_pr/tree/f62031a1be9aefe902d6d54cddd6f59b57627436/cells/nfet_01v8)。入口引用原始 `__mismatch.corner.spice`、`__tt.corner.spice`，后者再引用 `__tt.pm3.spice`，三份模型文件都保留上游参数和版权声明。在 W = L = 1 µm、VDS = 50 mV、VGS = 1.8 V、27 °C、TT 条件下，仿真端点为 −I(VD) ≈ 12.0773 µA。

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

[WASM 封装许可](https://etherealnymph.github.io/analogic/opencircuit-eda/engine/WASM-LICENSE.txt)

[↑ 回到顶部](#top)
