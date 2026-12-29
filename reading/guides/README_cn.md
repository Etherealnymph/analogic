<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/analogic/reading/index.html"><img src="../../portal/analogic-49007af7-192.png" alt="论文导读" width="100"></a>
</p>

<h1 align="center">论文导读</h1>

<p align="center">
  <strong>查找研究问题、阅读难度和论文出处，按编号与 CSV 题录交叉核对。</strong>
</p>

<p align="center">
  <a href="README_cn.md"><img src="../../portal/readme/cn-on.svg" alt="简体中文"></a> &nbsp; <a href="README_en.md"><img src="../../portal/readme/en-off.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/analogic/reading/index.html"><img src="../../portal/readme/open-cn.svg" alt="打开网站"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/analogic"><img src="https://img.shields.io/github/stars/Etherealnymph/analogic?style=flat" alt="GitHub Stars"></a> <a href="#license"><img src="https://img.shields.io/badge/License-Notes-785395" alt="License"></a>
</p>

<div align="center">

[上级 · 模拟 IC 阅读库](../README_cn.md) &nbsp;·&nbsp; [总目录](../../README_cn.md) &nbsp;·&nbsp; [项目索引](#children) &nbsp;·&nbsp; [下载中心](https://etherealnymph.github.io/analogic/downloads.html) &nbsp;·&nbsp; [⭐ Star](#stars)

</div>

<a name="children"></a>

## 项目与独立入口

<details>
<summary>按名称浏览 · 40</summary>

| 工程 | 用途 | 双语说明 | 入口与下载 |
| --- | --- | --- |
| **P001 · A CMOS Bandgap Reference Circuit With Sub-1-V Operation** | 把温度补偿与输出电压缩放分开，是低压带隙的清楚入门案例；可练习区分仿真供电下限与芯片实测。 | [中文](P001/README_cn.md) · [EN](P001/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P001.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P002 · A 300 nW, 15 ppm/°C, 20 ppm/V CMOS Voltage Reference Circuit Consisting of Subthreshold MOSFETs** | 用MOS阈值温漂和热电压项构成参考，适合从带隙转向全MOS低功耗偏置；实测统计很适合训练证据阅读。 | [中文](P002/README_cn.md) · [EN](P002/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P002.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P003 · A Portable 2-Transistor Picowatt Temperature-Compensated Voltage Reference Operating at 0.5 V** | 建立极简器件数与绝对精度、负载能力、温漂之间的权衡意识。 | [中文](P003/README_cn.md) · [EN](P003/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P003.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P004 · A 1.1-/0.9-nA Temperature-Independent 213-/565-ppm/°C Self-Biased CMOS-Only Current Reference in 65-nm Bulk and 22-nm FDSOI** | 连接电压基准与温稳电流基准；65nm仿真和22nm实测并列，适合训练证据等级辨识。 | [中文](P004/README_cn.md) · [EN](P004/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P004.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P005 · A 2.5-nA Area-Efficient Temperature-Independent 176-/82-ppm/°C CMOS-Only Current Reference in 0.11-µm Bulk and 22-nm FD-SOI** | 把器件模型、尺寸选择、校准和高低温测量误差连成完整设计论证；可学习识别标题均值背后的条件。 | [中文](P005/README_cn.md) · [EN](P005/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P005.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P006 · A Low-Voltage, Low Quiescent Current, Low Drop-Out Regulator** | 用负载电流驱动偏置需求，清楚展示LDO静态功耗、功率管栅电容与响应速度的冲突。 | [中文](P006/README_cn.md) · [EN](P006/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P006.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P007 · A Capacitor-Free CMOS Low-Dropout Regulator With Damping-Factor-Control Frequency Compensation** | 接在传统LDO之后，学习输出大电容移除后如何重新安排闭环极点和阻尼。 | [中文](P007/README_cn.md) · [EN](P007/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P007.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P008 · Design Techniques for Fully Integrated Switched-Capacitor DC-DC Converters** | 先建立SC的损耗和功率密度框架，再读单个高性能芯片，便于看懂P009/P014/P015。 | [中文](P008/README_cn.md) · [EN](P008/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P008.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P009 · A Fully-Integrated Switched-Capacitor Step-Down DC-DC Converter With Digital Capacitance Modulation in 45 nm CMOS** | 从每周期电荷推到可调电容阵列，再到比较器状态机和负载阶跃，机制链条清晰。 | [中文](P009/README_cn.md) · [EN](P009/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P009.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P010 · A Battery-Less Thermoelectric Energy Harvesting Interface Circuit With 35 mV Startup Voltage** | 用冷启动问题提醒读者：稳态可以工作，不代表从零储能时也能启动。 | [中文](P010/README_cn.md) · [EN](P010/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P010.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P011 · A Fully-Integrated 3-Level DC-DC Converter for Nanosecond-Scale DVFS** | 连接功率级、开关耐压、片上电感损耗与数字控制；可练习辨别开环电压跃迁和闭环负载响应。 | [中文](P011/README_cn.md) · [EN](P011/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P011.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P012 · A Fully Integrated Multi-Phase Buck Converter With On-Chip Capacitor Dynamic Re-Allocation and Fine-Grained Phase-Shedding Techniques** | 学习多相电源在轻载、器件失配与快速电压调节之间的资源分配。 | [中文](P012/README_cn.md) · [EN](P012/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P012.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P013 · A 4-Phase DAB Current-Mode Hysteretic Controlled Buck Converter With Relaxed Inductor Requirements and Enhanced DC and Dynamic Performance** | 把控制器实际延时和无损电流感测误差纳入设计，适合有Buck基础后阅读。 | [中文](P013/README_cn.md) · [EN](P013/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P013.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P014 · A Cross-Coupled Hybrid Switched-Capacitor Buck Converter With Extended Conversion Range and Enhanced DCR Loss Reduction** | 从芯片功率通路和浮动域驱动理解混合拓扑；适合电池供电与模拟电源方向。 | [中文](P014/README_cn.md) · [EN](P014/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P014.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P015 · A Fully Integrated, Automatically Generated DC–DC Converter Maintaining >75% Efficiency From 398 K Down to 23 K Across Wide Load Ranges in 12-nm FinFET** | 观察先进工艺、模型有效温区、自动化版图和极低温实测之间的边界。 | [中文](P015/README_cn.md) · [EN](P015/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P015.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P016 · Capacitor-Less Design of Power-Rail ESD Clamp Circuit With Adjustable Holding Voltage for On-Chip ESD Protection** | 把快速ESD钳位与正常上电区分开，入门保护器件的触发、保持和面积代价。 | [中文](P016/README_cn.md) · [EN](P016/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P016.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P017 · A Hybrid Magnetic Current Sensor With a Dual Differential DC Servo Loop** | 用互补传感路径理解从DC到MHz的电流检测，适合电源监测与保护前端设计。 | [中文](P017/README_cn.md) · [EN](P017/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P017.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P018 · A PNP-Based Temperature Sensor With Continuous-Time Readout and ±0.1 °C (3σ) Inaccuracy From −55 °C to 125 °C** | 把PTAT/CTAT、失配消除和数字读出连接到热监测；需辨别校准精度与保护响应速度。 | [中文](P018/README_cn.md) · [EN](P018/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P018.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P019 · A 1.5-V, 1.5-GHz CMOS Low Noise Amplifier** | 以可推导的输入阻抗连接低噪声匹配、器件噪声和实际封装，是进入射频LNA的经典教学入口。 | [中文](P019/README_cn.md) · [EN](P019/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P019.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P020 · Wide-Band CMOS Low-Noise Amplifier Exploiting Thermal Noise Canceling** | 通过同一噪声在两个节点的相关性解释宽带噪声抵消，把输入匹配与辅助放大器设计分开。 | [中文](P020/README_cn.md) · [EN](P020/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P020.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P021 · Fully Integrated CMOS Power Amplifier Design Using the Distributed Active-Transformer Architecture** | 把低电压CMOS有源单元与高功率输出联系到片上功率合成和阻抗变换，是PA路线经典入口。 | [中文](P021/README_cn.md) · [EN](P021/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P021.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P022 · Noise in RF-CMOS Mixers: A Simple Physical Model** | 把噪声分析从静态放大器扩展到周期性换向与频率搬移，为阅读混频接收前端建立方法基础。 | [中文](P022/README_cn.md) · [EN](P022/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P022.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P023 · Low-Power High-Linearity Mixer-First Receiver Using Implicit Capacitive Stacking With 3× Voltage Gain** | 近期低功耗接收前端案例，展示被动电压增益、时钟驱动、基带放大和抗干扰的共同设计。 | [中文](P023/README_cn.md) · [EN](P023/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P023.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P024 · A Capacitive Stacking Mixer-First Receiver With Higher Order Capacitive Feedback** | 承接电容堆叠接收机，展示用高阶反馈改善混频基带节点选择性与邻道线性度的近年前沿。 | [中文](P024/README_cn.md) · [EN](P024/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P024.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P025 · A Compact 19.7- to 43.8-GHz Power Amplifier With 20.3-dBm Psat and 35.5% PAE in 28-nm Bulk CMOS** | 近期28nm bulk CMOS宽带PA，与经典DAT配对讨论带宽、匹配非理想性、线性度和面积。 | [中文](P025/README_cn.md) · [EN](P025/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P025.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P026 · Efficient Wideband mmW Transceiver Front End for 5G Base Stations in 22-nm FD-SOI CMOS** | 从独立PA/LNA进入完整收发前端，强调开关损耗、调制信号和包括本振驱动的系统功耗口径。 | [中文](P026/README_cn.md) · [EN](P026/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P026.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P027 · The Recycling Folded Cascode: A General Enhancement of the Folded Cascode Amplifier** | 在常见FC架构上展示怎样让偏置支路参与信号放大，适合练习公平对照、跨导与大信号速度分析。 | [中文](P027/README_cn.md) · [EN](P027/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P027.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P028 · A gm/ID Based Methodology for the Design of CMOS Analog Circuits and Its Application to the Synthesis of a Silicon-on-Insulator Micropower OTA** | 以统一设计变量把器件效率、电流和OTA性能联系起来，适合作为本分区初学者第一篇。 | [中文](P028/README_cn.md) · [EN](P028/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P028.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P029 · A General Theory of Phase Noise in Electrical Oscillators** | 从电路扰动时刻解释RF振荡器相位噪声，适合作为LC VCO与环振噪声设计的共同基础；随附更正避免沿用初刊错误系数。 | [中文](P029/README_cn.md) · [EN](P029/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P029.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P030 · Low-Jitter Process-Independent DLL and PLL Based on Self-Biased Techniques** | 用可跟踪的偏置、电容比和器件比组织闭环动态；适合连接MOS偏置电路与PLL/DLL系统理解。 | [中文](P030/README_cn.md) · [EN](P030/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P030.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P031 · A 3.2-GHz 405 fsrms Jitter -237.2 dB FoMJIT Ring-Based Fractional-N Synthesizer** | 展示环振合成器如何同时处理参考倍频、TDC阈值与DTC非线性；适合研究模拟环路与后台校准的协作。 | [中文](P031/README_cn.md) · [EN](P031/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P031.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P032 · A DTC-Free Fractional-N BBPLL With FIR-Embedded Injection-Locked-Oscillator-Based Phase-Domain Lowpass Filter** | 提供用注入锁定振荡器与FIR相位滤波抑制分数N量化噪声的路线，适合与依赖DTC线性化的架构比较。 | [中文](P032/README_cn.md) · [EN](P032/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P032.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P033 · An Ultra-Low-Voltage Bias-Current-Free Fractional-N Hybrid PLL With Voltage-Mode Phase Detection and Interpolation** | 面向低电源电压，考察电压模式相位检测、无静态偏置电流与混合环路结构的设计权衡。 | [中文](P033/README_cn.md) · [EN](P033/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P033.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P034 · A 0.5-μm CMOS 4.0-Gbit/s Serial Link Transceiver With Data Recovery Using Oversampling** | 以清楚的并行化和采样时序解释CMOS如何实现高速IO，并直接展示额外数字逻辑、采样器与模拟带宽的代价。 | [中文](P034/README_cn.md) · [EN](P034/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P034.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P035 · A 0.3-μm CMOS 8-Gb/s 4-PAM Serial Link Transceiver** | 在NRZ基础上学习用幅度级数换带宽，并把发送预整形、接收均衡与噪声裕量放在同一条链路中考察。 | [中文](P035/README_cn.md) · [EN](P035/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P035.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P036 · A 2.29-pJ/b 112-Gb/s Wireline Transceiver With RX Four-Tap FFE for Medium-Reach Applications in 28-nm CMOS** | 把早期PAM4的均衡思想推进到现代采样式FFE和时间交织，适合分析模拟输入负载、求和时间与每比特能量。 | [中文](P036/README_cn.md) · [EN](P036/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P036.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P037 · A Fractional-N Digital MDLL With Background Two-Point DTC Calibration** | 直接服务模拟时钟：用数字估计修正DTC增益和偏移，适合学习校准的可观测性、激励和量化误差。 | [中文](P037/README_cn.md) · [EN](P037/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P037.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P038 · A Feedforward Controlled Digital Low-Dropout Regulator With Weight Redistribution Algorithm and Body Voltage Control for Improving Line Regulation With 99.99% Current Efficiency and 0.5-mV Output Voltage Ripple** | 以数字权重调整和体电压控制改善LDO输入扰动响应，连接模拟功率管、数字决策及静态电流预算。 | [中文](P038/README_cn.md) · [EN](P038/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P038.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P039 · A 12-bit intrinsic accuracy high-speed CMOS DAC** | 用不依赖校准的分段电流舵DAC建立失配、版图梯度和动态毛刺的基础认识，是本分区的历史方法入口。经典定位为本资料库的教学判断，不宣称获奖。 | [中文](P039/README_cn.md) · [EN](P039/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P039.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |
| **P040 · A 12-bit 1-GS/s Current-Steering DAC With Paired Current Source Switching Background Mismatch Calibration** | 在已有分段DAC基础上继续理解后台校准本身引入的动态误差，提供从静态失配到校准杂散的近年前沿连接。 | [中文](P040/README_cn.md) · [EN](P040/README_en.md) | [打开](https://etherealnymph.github.io/analogic/reading/guides/P040.html)<br>[题录 CSV](https://etherealnymph.github.io/analogic/reading/papers.csv) |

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
