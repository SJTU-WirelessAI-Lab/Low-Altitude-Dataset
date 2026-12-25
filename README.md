# 低空数据集索引 · Low-Altitude Datasets

**中文** ｜ [English](README.en.md)

> ### 🌐 在线浏览（推荐）
>
> **[sjtu-wirelessai-lab.github.io/Low-Altitude-Dataset](https://sjtu-wirelessai-lab.github.io/Low-Altitude-Dataset/)**
>
> 可搜索、按分面筛选，含模态覆盖对比矩阵与增长趋势图，建议优先使用网页版。

面向**低空经济**与**UAV通感一体化（ISAC）**研究的开源数据集汇编，系统收集并展示已有数据集，统一给出**名称、官方网站链接、发布年份、作者/机构**以及**模态覆盖对比**。

清单以 **[LAMBDA: A Low-Altitude Multimodal Base Dataset for UAV Sensing and Communication](https://arxiv.org/abs/2607.03826)**（arXiv:2607.03826）表1 为基准，并逐一核实各数据集的官方主页与论文链接；此外补充收录了 ISAC 仿真与实测、射频/雷达探测、声学感知、无人机视觉与多模态感知等方向的公开数据集。

> 总览、矩阵与详情均按**是否涉及低空 / UAV 场景**拆为两张表：**低空相关数据集**与**通用 / 上游基准数据集**（后者完全不含低空场景）。低空部分另按**信道级数据**用颜色区分：🟢 有 CSI、🟡 部分 CSI、🔵 仅射频信号（波形、频谱或射频指标，无 CSI）、⚪ 均无。

> 📦 **结构化数据**：[data/datasets.json](https://cdn.jsdelivr.net/gh/SJTU-WirelessAI-Lab/Low-Altitude-Dataset@main/data/datasets.json)（jsDelivr CDN，返回 `application/json`，可直接 fetch；CDN 有缓存延迟，数据更新以仓库内同路径文件为准）。

**增长趋势**：当前索引覆盖至 2026 出版年，低空相关索引条目累计 **80** 个，其中 **11** 个提供完整 MIMO 信道 CSI。下图按出版年分组累计：实线为全部低空相关索引条目，虚线为含完整 CSI 者。

![低空索引条目累计数量（2015–2026）](assets/timeline.svg)

---

## 目录

- [数据集总览](#数据集总览)
- [模态覆盖对比矩阵](#模态覆盖对比矩阵)
- [数据集详情](#数据集详情)
- [收录说明](#收录说明)
- [贡献方式](#贡献方式)
- [引用](#引用)

---

## 数据集总览

共 **94** 条索引记录（含本文 LAMBDA），时间跨度 **2012–2026**；其中**低空相关 80 个**、**通用 / 上游基准 14 个**。

**信道级数据标注**：🟢 有 CSI（完整 MIMO 信道）、🟡 部分 CSI（实测信道测量，但未给完整 MIMO CSI）、🔵 仅射频信号（波形、频谱或射频指标，数据本身不含 CSI）、⚪ 均无。**CSI 与射频信号是两类不同模态**，不能互相替代：前者是信道估计结果，后者是接收机采到的原始波形 / 频谱。

**获取方式**：默认标为 **开放下载**（官方页面公开提供，卡片上不另加徽章）；另有 4 种受限情形会单独标注——**仅预览**（只公开子集）、**需注册**（平台账号）、**需申请**（邮件 / 表单审批）、**未发布**（官方标注即将发布）。当前 94 条中：开放下载 77、仅预览 5、需注册 5、需申请 4、未发布 3。

**数据来源**：**实测**（真实传感器 / 外场采集）、**混合**（真实与合成并用）、**仿真**（射线追踪 / 数字孪生 / 渲染器生成）。当前 94 条中实测 61、混合 10、仿真 23；其中低空相关 80 条为实测 56、混合 6、仿真 18。

### 低空相关数据集（80 个）

| # | 数据集 | 来源 | CSI | 射频 | 年份 | 作者 | 机构 | 官网 |
|---|--------|:----:|:---:|:----:|------|------|------|------|
| 1 | **UAV123** | 实测 | ⚪ | · | 2016-09 | Matthias Mueller, Neil Smith, Bernard Ghanem | King Abdullah University of Science and Technology (KAUST) | [链接](https://cemse.kaust.edu.sa/ivul/datasets) |
| 2 | **DOTA** | 实测 | ⚪ | · | 2018 | Gui-Song Xia, Xiang Bai, Jian Ding, Zhen Zhu, Serge Belongie, et al. | Wuhan University | [链接](https://captain-whu.github.io/DOTA/dataset.html) |
| 3 | **UAVDT** | 实测 | ⚪ | · | 2018 | Dawei Du, Yuankai Qi, Hongyang Yu, Yifan Yang, et al. | Chinese Academy of Sciences 等 | [链接](https://sites.google.com/site/daviddo0323/projects/uavdt) |
| 4 | **VisDrone** | 实测 | ⚪ | · | 2018 | AISKYEYE team（Zhu, Wen, Bian, Ling, Liang, et al.） | Tianjin University | [链接](https://github.com/VisDrone/VisDrone-Dataset) |
| 5 | **DroneRF (Mendeley)** | 实测 | ⚪ | 🔵 | 2019-03 | Mohammad F. Al-Sa'd, Mhd Saria Allahham, Amr Mohamed, Abdulla Al-Ali, Tamer Khattab, Aiman Erbad | Qatar University | [链接](https://data.mendeley.com/datasets/f4c2b4n755/1) |
| 6 | **Anti-UAV300** | 实测 | ⚪ | · | 2021-01 | Nan Jiang, Kuiran Wang, Xiaoke Peng, Xuehui Yu, Qiang Wang, Junliang Xing, Guorong Li, Jian Zhao, Guodong Guo, Zhenjun Han | 中国科学院大学 / 北方电子设备研究所 | [链接](https://github.com/ucas-vg/Anti-UAV) |
| 7 | **Drone-detection (DREGON)** | 实测 | ⚪ | · | 2021-12 | Fredrik Svanström, Fernando Alonso-Fernandez, Cristofer Englund | Halmstad University (CAISR) / Swedish Armed Forces | [链接](https://github.com/DroneDetectionThesis/Drone-detection-dataset) |
| 8 | **DIAT-µSAT** | 实测 | ⚪ | · | 2022 | Harish Chandra Kumawat, Mainak Chakraborty, A. Arockia Bazil Raj, Sunita Vikrant Dhavale | Defence Institute of Advanced Technology (DIAT), India | [链接](https://ieee-dataport.org/documents/diat-msat-micro-doppler-signature-dataset-small-unmanned-aerial-vehicle-suav) |
| 9 | **DeepSense 6G** | 实测 | 🟡 | · | 2023-09 | Ahmed Alkhateeb, et al. | Arizona State University | [链接](https://www.deepsense6g.net/) |
| 10 | **ISAC UAV (TU Ilmenau)** | 实测 | 🟢 | · | 2023-03 | Julia Beuster, Carsten Andrich, Michael Döbereiner, Steffen Schieler, Maximilian Engelhardt, Christian Schneider, Reiner Thomä | Technische Universität Ilmenau (EMS Group) | [链接](https://ems-tu-ilmenau.github.io/isac-uav-dataset-docs/) |
| 11 | **M3ED** | 实测 | ⚪ | · | 2023 | Kenneth Chaney, Fernando Cladera, Ziyun Wang, Anthony Bisulco, M. Ani Hsieh, Christopher Korpela, Vijay Kumar, Camillo J. Taylor, Kostas Daniilidis | University of Pennsylvania et al. | [链接](https://m3ed.io/) |
| 12 | **MaMIMO-UAV 3D CSI** | 实测 | 🟢 | · | 2023 | Achiel Colpaert, Cel Thys, Zhuangzhuang Cui, Sofie Pollin | KU Leuven (ESAT) | [链接](https://doi.org/10.48804/0IMQDF) |
| 13 | **Sensiverse** | 仿真 | 🟢 | · | 2023-08 | Jiajin Luo, Baojian Zhou, Yang Yu, Ping Zhang, et al. (Huawei) | Huawei Technologies | [链接](https://sensiverse.github.io/) |
| 14 | **AERPAW** | 实测 | 🟡 | 🔵 | 2024 | Ismail Guvenc, Mihail L. Sichitiu, Rudra Dutta, et al. | North Carolina State University | [链接](https://aerpaw.org/experiments/datasets/) |
| 15 | **DADS** | 实测 | ⚪ | · | 2024 | 社区整理（schiffman / geronimobasso） | Community (Hugging Face) | [链接](https://huggingface.co/datasets/geronimobasso/drone-audio-detection-samples) |
| 16 | **DeepVerse 6G** | 仿真 | 🟢 | · | 2024 | Umut Demirhan, Abdelrahman Taha, Ahmed Alkhateeb | Arizona State University | [链接](https://deepverse6g.net/) |
| 17 | **DroneRFa** | 实测 | ⚪ | 🔵 | 2024 | 俞宁宁, 毛盛健, 周成伟, 孙国威, 史治国, 陈积明 | 浙江大学信息与电子工程学院 | [链接](https://www.scidb.cn/detail?dataSetId=34f0a91e8a544904998b8fdc44477380) |
| 18 | **KU Leuven Drone RF** | 实测 | ⚪ | 🔵 | 2024 | Sanjoy Basak, Sofie Pollin, Bart Scheers | KU Leuven (ESAT) / Royal Military Academy | [链接](https://doi.org/10.48804/HZRVNZ) |
| 19 | **LSS-FMCWR-1.0** | 实测 | ⚪ | · | 2024 | 陈小龙, 袁旺, 杜晓林, 于刚, 何肖阳, 关键, 汪兴海 | 海军航空大学 / 烟台大学 / 济南大学 | [链接](https://radars.ac.cn/article/doi/10.12000/JR23142) |
| 20 | **MMAUD** | 实测 | ⚪ | · | 2024-05 | Shenghai Yuan, Yizhuo Yang, Thien Hoang Nguyen, Thien-Minh Nguyen, Jianfei Yang, Fen Liu, Jianping Li, Han Wang, Lihua Xie | Nanyang Technological University (NTU) | [链接](https://github.com/ntu-aris/MMAUD) |
| 21 | **UAVSig** | 实测 | ⚪ | 🔵 | 2024 | T. Zhao, B. W. Domae, C. Steigerwald, L. B. Paradis, T. Chabuk, D. Cabric | University of California, Los Angeles (UCLA) | [链接](https://cores.ee.ucla.edu/downloads/datasets/uavsig/) |
| 22 | **3D MaMIMO A2G UAV CSI** | 实测 | 🟢 | · | 2025 | Achiel Colpaert, Sofie Pollin | KU Leuven (ESAT) | [链接](https://doi.org/10.48804/MTNAEG) |
| 23 | **A2G CIR (3.6 GHz)** | 实测 | 🟡 | · | 2025-08 | Qiuming Zhu, Hangang Li, Kai Mao, Hanpeng Li, Xuhan Wen, Shaolong Zhang, Jie Wang | Nanjing University of Aeronautics and Astronautics (NUAA) | [链接](https://doi.org/10.17632/8p6r8ft4fz.2) |
| 24 | **AGC-Drive** | 实测 | ⚪ | · | 2025-06 | Yunhao Hou, Bochao Zou, Min Zhang, Ran Chen, Shangdong Yang, Yanmei Zhang, Junbao Zhuo, Siheng Chen, Jiansheng Chen, Huimin Ma | University of Science and Technology Beijing (USTB) / Xiamen NEVC Advanced Electric Powertrain Technology Innovation Center / Shanghai Jiao Tong University | [链接](https://agc-drive.github.io/) |
| 25 | **AirV2X-Perception** | 仿真 | ⚪ | · | 2025-06 | Xiangbo Gao, Yuheng Wu, Fengze Yang, Xuewen Luo, Keshu Wu, Xinghao Chen, Yuping Wang, Chenxi Liu, Yang Zhou, Zhengzhong Tu | Texas A&M University / KAIST / University of Utah / University of Washington / University of Michigan | [链接](https://github.com/taco-group/AirV2X-Perception) |
| 26 | **AnyVisLoc** | 实测 | ⚪ | · | 2025-03 | Yibin Ye, Xichao Teng, Shuo Chen, Zhang Li, Leqi Liu, Qifeng Yu, Tao Tan | National University of Defense Technology / Macao Polytechnic University | [链接](https://github.com/UAV-AVL/Benchmark) |
| 27 | **DrIFT** | 混合 | ⚪ | · | 2025 | Fardad Dadboud, Hamid Azad, Varun Mehta, Miodrag Bolic, Iraj Mantegh | University of Ottawa / NRC Canada | [链接](https://github.com/CARG-uOttawa/DrIFT) |
| 28 | **DroneRFb-DIR** | 实测 | ⚪ | 🔵 | 2025 | 任俊宇, 俞宁宁, 周成伟, 史治国, 陈积明 | 浙江大学信息与电子工程学院 / 工业控制技术全国重点实验室 | [链接](https://www.scidb.cn/detail?dataSetId=84cf9101e739402784b1396783881202) |
| 29 | **Great-MSD** | 仿真 | 🟢 | · | 2025-07 | Kongwu Huang, Shiyi Mu, Jun Jiang, Yuan Gao, Shugong Xu | Shanghai University / Xi'an Jiaotong-Liverpool University | [链接](https://github.com/hkw-xg/Great-MCD) |
| 30 | **LAE UAV** | 仿真 | ⚪ | · | 2025-04 | Zhengru Fang, Zhenghao Liu, Jingjing Wang, Senkang Hu, et al., Yuguang Fang | City University of Hong Kong / Beihang University | [链接](https://github.com/fangzr/TOC-Edge-Aerial) |
| 31 | **LIPASE** | 实测 | ⚪ | 🔵 | 2025 | Yifei Sun, Chao Yu, Yan Luo, Tony Xiao Han, Haisheng Tan, Rui Wang, Francis C. M. Lau | The University of Hong Kong / SUSTech / Huawei 等 | [链接](https://github.com/yfsun0327/lipase-dataset) |
| 32 | **Lund UAV Audio** | 实测 | ⚪ | · | 2025 | Erik Tegler, Max Modig, Per Skarin, Kalle Åström, Magnus Oskarsson, Gabrielle Flood | Lund University / SAAB | [链接](https://vision.maths.lth.se/drone_sound/) |
| 33 | **MathWorks Radar Drone** | 实测 | ⚪ | · | 2025-02 | Zhongliang Guo, Samiur Rahman, Duncan Robertson | University of St Andrews | [链接](https://doi.org/10.5281/zenodo.15224887) |
| 34 | **NeoDrone** | 实测 | ⚪ | · | 2025 | NeoDrone 团队（北京市数据知识产权登记） | 北京 · 低空智能系统 | [链接](https://github.com/playezio/NeoDrone) |
| 35 | **Oryx (Drone Swarm Sounding)** | 实测 | 🟡 | · | 2025-07 | Julia Beuster, Carsten Andrich, Sebastian Giehl, Marc Miranda, et al. | Technische Universität Ilmenau | [链接](https://doi.org/10.71758/refodat.60) |
| 36 | **RFUAV** | 实测 | ⚪ | 🔵 | 2025-03 | Rui Shi, Xiaodong Yu, Shengming Wang, Yijia Zhang, Lu Xu, Peng Pan, Chunlai Ma | Beijing University of Posts and Telecommunications 等 | [链接](https://github.com/kitoweeknd/RFUAV) |
| 37 | **SynthSoM** | 仿真 | 🟢 | · | 2025-05 | Xiang Cheng, Ziwei Huang, Yong Yu, Lu Bai, Mingran Sun, et al. | Peking University / Shandong University | [链接](https://github.com/ZiweiHuang96/SynthSoM) |
| 38 | **TMRGBT-D2D** | 实测 | ⚪ | · | 2025-10 | Hexiang Hao, Yueping Peng, Zecong Ye, Baixuan Han, Wei Tang, Wenchao Kang, Xuekai Zhang, Qilong Li, Wenchao Liu | Engineering University of the Chinese People's Armed Police Force | [链接](https://github.com/HexiangH/TMRGBT-D2D) |
| 39 | **UAV-LowAlt-MOT** | 实测 | ⚪ | · | 2025 | Xin Wang | Xidian University | [链接](https://www.scidb.cn/en/detail?dataSetId=239a78b317464fb9943387df112a0345) |
| 40 | **UAV-MM3D** | 仿真 | ⚪ | · | 2025-11 | Longkun Zou, Jiale Wang, Rongqin Liang, Hai Wu, Ke Chen, Yaowei Wang | Pengcheng Laboratory / University of Southern California | [链接](https://github.com/zou-longkun/UAVMM3D) |
| 41 | **UAVScenes** | 实测 | ⚪ | · | 2025 | Sijie Wang, Siqi Li, Yawei Zhang, Shangshu Yu, Shenghai Yuan, et al., Lihua Xie, Wee Peng Tay | Nanyang Technological University / Shanghai Jiao Tong University 等 | [链接](https://github.com/sijieaaa/UAVScenes) |
| 42 | **V2U-COO** | 仿真 | ⚪ | · | 2025-03 | Yuchao Wang, Zhirui Wang, Peirui Cheng, Pengju Tian, Ziyang Yuan, Jing Tian, Wensheng Wang, Liangjin Zhao | Aerospace Information Research Institute, Chinese Academy of Sciences | [链接](https://github.com/wyccoo/uvcp) |
| 43 | **16-Ch UAV Acoustic** | 实测 | ⚪ | · | 2026-10 | Huilong Wang, Peng Chen, Zhimin Chen, Yuye Liu | Southeast University / Shanghai Dianji University | [链接](https://doi.org/10.5281/zenodo.23613504) |
| 44 | **6GL-CLD26_v2** | 实测 | ⚪ | 🔹 | 2026-07 | Francesco Paolucci, Emilio Paolini, Massimo Satler, Michelangelo Guaitolini, Filippo Cugini, Andrea Sgambelluri | Consorzio Nazionale Interuniversitario per le Telecomunicazioni (CNIT) / Scuola Superiore Sant'Anna | [链接](https://doi.org/10.5281/zenodo.21240929) |
| 45 | **A2A-UAV** | 实测 | ⚪ | · | 2026-11 | Hongtao Liang, Yiyao Wan, Kezhi Zhu, Jiayi Zhang, Zequn Jiang, Ziyu Zhou, Jiahuan Ji, Fuhui Zhou, Qihui Wu | Nanjing University of Aeronautics and Astronautics (NUAA) / HKUST | [链接](https://github.com/lht-research/A2A-UAV) |
| 46 | **A2G CIR + RT (Multi-band)** | 混合 | 🟡 | · | 2026-11 | Qiuming Zhu, Nan Ming, Jianan Xie, Weidong Li, Junwei Bao, Kai Mao, et al. | Nanjing University of Aeronautics and Astronautics (NUAA) | [链接](https://doi.org/10.17632/pztzfz4vy4.1) |
| 47 | **AERPAW AADM** | 混合 | ⚪ | 🔵 | 2026-03 | Md Sharif Hossen, Cole Dickerson, Ozgur Ozdemir, Mihail Sichitiu, Ismail Guvenc | North Carolina State University | [链接](https://doi.org/10.5061/dryad.7d7wm3898) |
| 48 | **AGI-Coop** | 实测 | ⚪ | · | 2026-12 | Tianheng Zhu, Yumeng Bai, Zhenhao Wang, et al. | Purdue University | [链接](https://purr.purdue.edu/projects/cooperativepercep) |
| 49 | **ARM-Omni (FARM)** | 仿真 | ⚪ | 🔹 | 2026-05 | Shijian Gao, Jiahui Liang, Yifeng Yuan, Wenlihan Lu, Guobin Shen, Liuqing Yang | The Hong Kong University of Science and Technology (Guangzhou) | [链接](https://huggingface.co/datasets/jliang097/FARM_training_test) |
| 50 | **ATA** | 实测 | ⚪ | · | 2026-06 | Wenchao Kang, Xuekai Zhang, Yueping Peng, Wei Tang, Qilong Li, Hexiang Hao, Kang Liu, Qinghe Chen | Engineering University of the Chinese People's Armed Police Force | [链接](https://github.com/kkbushi/ATA) |
| 51 | **CPD-UAV** | 实测 | ⚪ | · | 2026-06 | Xuekai Zhang, Wenchao Kang, Yueping Peng, Wei Tang, Qilong Li, Hexiang Hao, Liming Hou, Xin Ying | Engineering University of the Chinese People's Armed Police Force | [链接](https://github.com/18510004596/CPD-UAV) |
| 52 | **CageDroneRF** | 混合 | ⚪ | 🔵 | 2026-01 | Mohammad Rostami, Atik Faysal, Hongtao Xia, Hadi Kasasbeh, Ziang Gao, Huaxia Wang | Rowan University | [链接](https://arxiv.org/abs/2601.03302) |
| 53 | **Cooperative Monostatic/Bistatic UAV ISAC** | 实测 | 🟡 | · | 2026-08 | Nan Ming, Hanwen Xu, Kai Mao, Hanpeng Li, Mingqi Guo, Xiaomin Chen, Qiuming Zhu | NUAA / Queen’s University Belfast | [链接](https://www.mdpi.com/1424-8220/26/16/5015#data-availability) |
| 54 | **Cross-layer UAV 6G** | 实测 | ⚪ | 🔹 | 2026-07 | Francesco Paolucci, Emilio Paolini, Massimo Satler, et al. | CNIT / Scuola Superiore Sant'Anna | [链接](https://zenodo.org/records/21468734) |
| 55 | **DRFF-R2** | 实测 | ⚪ | 🔵 | 2026-02 | Haolin Zheng, Ning Gao, Zhenghang Zhu, Zhijun Huang, Shi Jin, Michail Matthaiou | Southeast University / Queen's University Belfast | [链接](https://www.scidb.cn/detail?dataSetId=b8a16448c1284fd1be1ded9ccc45be20) |
| 56 | **DroneRFc-MM** | 实测 | ⚪ | 🔵 | 2026 | 虞涛菘, 杨倩倩, 胡卓, 李明锴, 吴嘉俊, 苏煜繁, 潘俊宇, 史治国, 陈积明 | 浙江大学全省空域感知与自主无人系统重点实验室 | [链接](https://www.scidb.cn/detail?dataSetId=0af05173ce5d45528ebd707d67f3d641) |
| 57 | **FR3 UxNB CKM** | 仿真 | ⚪ | 🔹 | 2026-08 | Guillem Moreno-Garcia, Sergi Abadal, Evgenii Vinogradov | KU Leuven / Universitat Politècnica de Catalunya (UPC) | [链接](https://doi.org/10.5281/zenodo.21839568) |
| 58 | **FlyAwareV2** | 混合 | ⚪ | · | 2026-03 | Francesco Barbato, Matteo Caligiuri, Pietro Zanuttigh | University of Padova | [链接](https://medialab.dei.unipd.it/paper_data/FlyAwareV2) |
| 59 | **Griffin** | 仿真 | ⚪ | · | 2026-03 | Jiahao Wang, Xiangyu Cao, Jiaru Zhong, Yuner Zhang, Zeyu Han, Haibao Yu, Chuang Zhang, Lei He, Shaobing Xu, Jianqiang Wang | Tsinghua University / The Hong Kong Polytechnic University / University of Pennsylvania / The University of Hong Kong | [链接](https://github.com/wang-jh18-SVM/Griffin) |
| 60 | **ITU-ARIS Acoustic** | 实测 | ⚪ | · | 2026-09 | İhsan Mert Muhacıroğlu, Tayfun Akgül | Istanbul Technical University (ARIS Lab) | [链接](https://zenodo.org/records/22682339) |
| 61 | **LACN-Dataset** | 实测 | ⚪ | 🔹 | 2026-04 | Boqun Huang, Yancheng Wang, Wei Guo, Zhaojie Guo, Di Wu, Ran Li, Dayang Liu, Wanshun Lan, Chuan Huang, Shuguang Cui | UESTC / CUHK-Shenzhen / HKUST / China Mobile | [链接](https://github.com/ycw671/LACN-Dataset/tree/main/dataset) |
| 62 | **LIVE-RIS** | 实测 | 🟡 | · | 2026-09 | David Müller, Kevin Weinberger, Aydin Sezgin, Martin Mönnigmann | Ruhr University Bochum | [链接](https://zenodo.org/records/23011126) |
| 63 | **MultiFly** | 实测 | ⚪ | · | 2026-10 | Markus Gross, Andreas Greiner, Taehyoung Kim, Sivasubiramaniam Subbiah, Tomaž Cotič, Conrad Christoph, Oussema Dhaouadi, Simon Zieher, Surya Kumar, Gordon Elger, Henri Meeß, Olaf Wysocki, Paul Spannaus, Daniel Cremers | Fraunhofer IVI / TU Munich / University of Cambridge / TH Ingolstadt | [链接](https://markus-42.github.io/multifly/) |
| 64 | **Multimodal-NF** | 仿真 | 🟢 | · | 2026-03 | Mengyuan Li, Qianfan Lu, Jiachen Tian, Hongjun Hu, Yu Han, Xiao Li, Chao-Kai Wen, Shi Jin | Southeast University | [链接](https://lmyxxn.github.io/6GXLMIMODatasets/) |
| 65 | **OPV2V-Air** | 仿真 | ⚪ | · | 2026-03 | Xianke Wu, Xinyi Li, Minxue Li, Jian Di, Guiyang Luo, Yonglin Tian | Beijing University of Posts and Telecommunications / Shanxi Datong University / University of Science and Technology of China / Institute of Automation, Chinese Academy of Sciences | [链接](https://huggingface.co/datasets/Flying-Intelligence/OPV2V-Air) |
| 66 | **PML-CellularEye** | 实测 | 🟡 | 🔵 | 2026-05 | Ziguo Zhong, Yongming Huang, Huazhou Hou, Fanfei Xu, Haisheng Feng, Shengheng Liu, Xiaohu You | Purple Mountain Laboratories / Southeast University | [链接](https://ffxu1024.github.io/CellularEye/) |
| 67 | **SkyEV** | 实测 | ⚪ | · | 2026-07 | Jakub Mandula, Sebastian Heusinger, Julian Moosmann, Christian Vogt, Michele Magno | ETH Zurich | [链接](https://arxiv.org/abs/2607.18747) |
| 68 | **TSMS-Drone** | 实测 | ⚪ | 🔵 | 2026-03 | Seung-Kyu Han, Young-Ho Jung | Korea Aerospace University | [链接](https://doi.org/10.25452/figshare.plus.30027313) |
| 69 | **TalTech UAV 5G mmWave** | 实测 | ⚪ | 🔹 | 2026 | Junaid Sajid, Marika Kulmar, Lauri Anton, Margus Rohtla, Priit Roosipuu, Ivo Müürsepp, Muhammad Mahtab Alam | Tallinn University of Technology / University of Essex | [链接](https://data.taltech.ee/records/p1hk3-ve652) |
| 70 | **TriCross-D2D** | 实测 | ⚪ | · | 2026-06 | Wei Tang, Qilong Li, Yueping Peng, Hexiang Hao, Wenchao Kang, Xuekai Zhang, Liming Hou, Hongyan Lu | Engineering University of the Chinese People's Armed Police Force | [链接](https://github.com/vv0930/TriCross-D2D) |
| 71 | **UAV Wireless MM-Bench** | 仿真 | ⚪ | · | 2026-03 | Najmeh Alibabaie, Antonello Calabrò, Eda Marchetti | CNR-ISTI (Italy) | [链接](https://doi.org/10.5281/zenodo.17486134) |
| 72 | **UAV-5G CSI (DFKI)** | 实测 | 🟡 | · | 2026-11 | Qiuheng Zhou, Sergiy Melnyk, Hans D. Schotten, Robert Vilter, Nick Stuckert | DFKI GmbH / RPTU Kaiserslautern-Landau / TH Wildau | [链接](https://git-in.dfki.de/Greatqz/uav-csi) |
| 73 | **UAV-CUFAS** | 实测 | ⚪ | · | 2026-11 | Vesal Ahsani, Homayoun Najjaran, Afzal Suleman | University of Victoria (CfAR) | [链接](https://doi.org/10.5281/zenodo.23956461) |
| 74 | **UAV-Flow** | 混合 | ⚪ | · | 2026-11 | Donglin Yang, Xiangyu Wang, Yantong Zhong, Wenhao Zheng, Zihan Ding, Yue Liao, Hongsheng Li, Ke Xu, Si Liu | Beihang University / National University of Singapore / CUHK MMLab | [链接](https://prince687028.github.io/UAV-Flow/) |
| 75 | **UAV-RIS-140G** | 仿真 | 🟢 | · | 2026-12 | Akua Achiaa, Justice Owusu Agyemang, James Dzisi Gadze | Koforidua Technical University / Kwame Nkrumah University of Science and Technology | [链接](https://doi.org/10.5281/zenodo.25414540) |
| 76 | **UAV-VisLoc** | 实测 | ⚪ | · | 2026-11 | Wenjia Xu, Xuhao Chen, Jiaqi Cao, Jiuniu Wang, Zhiwei Wei, Chunbo Liu, Deyan Wang, Fanchen Meng, Mugen Peng | Beijing University of Posts and Telecommunications (BUPT) / City University of Hong Kong / et al. | [链接](https://doi.org/10.5281/zenodo.24442075) |
| 77 | **V2U4Real** | 实测 | ⚪ | · | 2026-07 | Weijia Li, Haoen Xiang, Tianxu Wang, Shuaibing Wu, Qiming Xia, Cheng Wang, Chenglu Wen | Xiamen University | [链接](https://github.com/VjiaLi/V2U4Real) |
| 78 | **VVSim** | 仿真 | ⚪ | · | 2026-04 | Zengle Zhu, Zhen Li, Tianyi Huai, Tianshun Li, Zihang Xu, Liuqing Yang, Rongqing Zhang, Xinhu Zheng | The Hong Kong University of Science and Technology (Guangzhou) / The Hong Kong University of Science and Technology | [链接](https://github.com/LOTEAT/vvdetection3d) |
| 79 | **Huangpu River Water–Air** ⭐ | 仿真 | 🟢 | · | 2026-09 | Haofeng Zhong, Jianhua Mo | Shanghai Jiao Tong University | [链接](https://doi.org/10.57760/sciencedb.0130w) |
| 80 | **LAMBDA** ⭐ | 仿真 | 🟢 | · | 2026-07 | Lin Zhou, Peichuan Rao, Chenshuo Zhang, Jianhua Mo, Shu Sun, Zhiyong Chen, Meixia Tao | Shanghai Jiao Tong University | [链接](https://doi.org/10.57760/sciencedb.36052) |

### 通用 / 上游基准数据集（14 个）

以下数据集**完全不含低空 / UAV 场景**，多为地面视角感知或纯信道 / 电磁数据集，作为上游经典基准一并列出，不与低空场景条目混排。

| # | 数据集 | 来源 | CSI | 射频 | 年份 | 作者 | 机构 | 官网 |
|---|--------|:----:|:---:|:----:|------|------|------|------|
| 1 | **KITTI** | 实测 | ⚪ | · | 2012-06 | Andreas Geiger, Philip Lenz, Raquel Urtasun | Karlsruhe Institute of Technology (KIT) | [链接](https://www.cvlibs.net/datasets/kitti/) |
| 2 | **DeepMIMO** | 仿真 | 🟢 | · | 2019-02 | Ahmed Alkhateeb | Arizona State University | [链接](https://www.deepmimo.net/) |
| 3 | **ViWi** | 混合 | 🟢 | · | 2020-05 | Muhammad Alrabeiah, Andrew Hredzak, Zhenhao Liu, Ahmed Alkhateeb | Arizona State University | [链接](https://www.viwi-dataset.net/) |
| 4 | **DAIR-V2X** | 实测 | ⚪ | · | 2022-06 | Haibao Yu, Yizhen Luo, Mao Shu, Yiyi Huo, et al. | Tsinghua University AIR / Baidu | [链接](https://air.tsinghua.edu.cn/DAIR-V2X/index.html) |
| 5 | **E-FLASH** | 实测 | 🟡 | · | 2022-11 | Jerry Gu, Batool Salehi, Debashri Roy, Kaushik R. Chowdhury | Northeastern University | [链接](https://ieee-dataport.org/documents/e-flash) |
| 6 | **OPV2V** | 仿真 | ⚪ | · | 2022-05 | Runsheng Xu, Hao Xiang, Zhengzhong Tu, Xin Xia, Ming-Hsuan Yang, Jiaqi Ma | University of California, Los Angeles (UCLA) | [链接](https://mobility-lab.seas.ucla.edu/opv2v/) |
| 7 | **WAIR-D** | 仿真 | 🟢 | · | 2022 | Yourui Huangfu, Jian Wang, Shengchen Dai, Rong Li, et al. | Huawei Wireless Technology Lab / Zhejiang University | [链接](https://www.mobileai-dataset.com/html/default/yingwen/DateSet/1590994253188792322.html?index=1) |
| 8 | **M3SC** | 混合 | 🟢 | · | 2023-11 | Xiang Cheng, Ziwei Huang, Lu Bai, Haotian Zhang, et al. | Peking University (PCNI Lab) | [链接](http://pcni.pku.edu.cn/dataset_1.html) |
| 9 | **LuViRA** | 实测 | 🟢 | · | 2024-02 | Ilayda Yaman, Guoda Tian, Martin Larsson, Patrik Persson, et al. (Lund University) | Lund University | [链接](https://github.com/ilaydayaman/LuViRA_Dataset) |
| 10 | **SDCD** | 仿真 | ⚪ | · | 2024-03 | Jihao Li, Jincheng Hu, Yanjun Huang, Zheng Chen, Bingzhao Gao, Jingjing Jiang, Yuanjian Zhang | University of Southampton / Tongji University | [链接](https://github.com/ReparkHjc/SDCD) |
| 11 | **Multimodal-Wireless** | 仿真 | 🟢 | · | 2025-11 | Tianhao Mao, Le Liang, Jie Yang, Hao Ye, Shi Jin, Geoffrey Ye Li | Southeast University / Imperial College London | [链接](https://le-liang.github.io/mmw) |
| 12 | **EM-134K** | 混合 | ⚪ | 🔵 | 2026-03 | Junyu Shen, Zhendong She, Chenghanyu Zhang, Yuchuang Sun, et al., Maosong Sun | Tsinghua University / BUPT / Tianjin University / IMECAS 等 | [链接](https://em-merlin.github.io/) |
| 13 | **EM-Bench** | 混合 | ⚪ | 🔵 | 2026-03 | Junyu Shen, Zhendong She, Chenghanyu Zhang, Yuchuang Sun, et al., Maosong Sun | Tsinghua University / BUPT / Tianjin University / IMECAS 等 | [链接](https://em-merlin.github.io/) |
| 14 | **U6G-WISE** | 实测 | 🟢 | · | 2026-11 | Yijia Feng, Hanzhong Zhang, Tao Tao, Ting Zhou, Yang Wang, Dong Li, Yunbo Hu, Zhenghang Zhu, Mingrui Zhu, Shuang Chen, Zhi Wang, Guangxing Li, Jingxin Liu, Liyu Cai | Shanghai Academy of Networked Intelligence / Shanghai University / Transcom Technologies | [链接](https://doi.org/10.57760/sciencedb.01a31) |

**获取受限的 17 条**（其余 77 条可在官网直接下载）：

| 数据集 | 年份 | 获取方式 | 说明 |
|---|---|---|---|
| **DIAT-µSAT** | 2022 | 需注册 | 需在托管平台注册（免费）账号后下载 |
| **E-FLASH** | 2022-11 | 需注册 | 需在托管平台注册（免费）账号后下载 |
| **ISAC UAV (TU Ilmenau)** | 2023-03 | 需申请 | 需邮件 / 表单申请，授权后获取 |
| **AERPAW** | 2024 | 需注册 | 需在托管平台注册（免费）账号后下载 |
| **TMRGBT-D2D** | 2025-10 | 仅预览 | 只公开部分 / 预览子集，完整数据待发布 |
| **UAV-MM3D** | 2025-11 | 需注册 | 需在托管平台注册（免费）账号后下载 |
| **V2U-COO** | 2025-03 | 未发布 | 官方标注即将发布，当前无法获取 |
| **A2A-UAV** | 2026-11 | 仅预览 | 只公开部分 / 预览子集，完整数据待发布 |
| **A2G CIR + RT (Multi-band)** | 2026-11 | 仅预览 | 只公开部分 / 预览子集，完整数据待发布 |
| **AGI-Coop** | 2026-12 | 仅预览 | 只公开部分 / 预览子集，完整数据待发布 |
| **ATA** | 2026-06 | 未发布 | 官方标注即将发布，当前无法获取 |
| **CPD-UAV** | 2026-06 | 需申请 | 需邮件 / 表单申请，授权后获取 |
| **Cooperative Monostatic/Bistatic UAV ISAC** | 2026-08 | 需申请 | 需邮件 / 表单申请，授权后获取 |
| **MultiFly** | 2026-10 | 未发布 | 官方标注即将发布，当前无法获取 |
| **TalTech UAV 5G mmWave** | 2026 | 需申请 | 需邮件 / 表单申请，授权后获取 |
| **TriCross-D2D** | 2026-06 | 仅预览 | 只公开部分 / 预览子集，完整数据待发布 |
| **UAV-5G CSI (DFKI)** | 2026-11 | 需注册 | 需在托管平台注册（免费）账号后下载 |

---

## 模态覆盖对比矩阵

模态覆盖对照 LAMBDA 论文表1（并含补充收录的数据集）：![包含](assets/icon-yes.svg) 包含；![部分支持](assets/icon-part.svg) 有限或部分支持；![缺失或不适用](assets/icon-none.svg) 缺失或不适用。数据集名称前的圆点表示**信道级数据**（🟢 完整 CSI / 🟡 部分 CSI / 🔵 仅射频信号 / ⚪ 均无）。

> **阅读提示**：仿真集的模态覆盖系统性高于实测集——仿真器可任意开模态，实测受设备配置与多传感器硬同步限制。若关注可直接复现的实测数据，建议同时看「来源」列与「CSI」列，两者叠加后的可选面比总表窄得多。

> **关于图标**：Markdown 表格无法填充单元格底色（GitHub、GitLab、VS Code 都会过滤 `style` 与 `bgcolor`），故每格用一个 20×20 的图标表示覆盖情况，配色与网页版一致：深绿 = 包含、琥珀 = 部分支持、浅灰 = 缺失或不适用。

### 低空相关数据集（80 个）

| 数据集 | 年份 | 低空 | CSI信道 | 射频信号 | RGB/深度 | 红外 | LiDAR | 雷达 | IMU/GPS | 天气/时间 | 声学 | 主要关注点 |
|--------|------|:----: | :----: | :----: | :----: | :----: | :----: | :----: | :----: | :----: | :----:|------------|
| ⚪ UAV123 | 2016-09 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 低空无人机视角单目标跟踪基准（123段，11万帧） |
| ⚪ DOTA | 2018 | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 航空影像目标检测（15/16类，18.8万实例） |
| ⚪ UAVDT | 2018 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 无人机车辆检测与跟踪基准（8万帧，含14类属性） |
| ⚪ VisDrone | 2018 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 无人机视角目标检测与跟踪基准（14城市，260万+框） |
| 🔵 DroneRF (Mendeley) | 2019-03 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 三型无人机多飞行模式的射频采样库（CSV）（227段、约40 GB，含背景射频） |
| ⚪ Anti-UAV300 | 2021-01 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | RGB-红外成对视频的反无人机跟踪基准（318对视频、58万+框，昼夜两类光照） |
| ⚪ Drone-detection (DREGON) | 2021-12 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![✓](assets/icon-yes.svg) | 红外+可见光视频与音频的多传感器无人机探测（650段视频、20.3万标注帧，按DRI距离分档） |
| ⚪ DIAT-µSAT | 2022 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | X波段连续波雷达小型无人机微多普勒特征（6类4849幅） |
| 🟡 DeepSense 6G | 2023-09 | ![△](assets/icon-part.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 实测多模态无线测量 |
| 🟢 ISAC UAV (TU Ilmenau) | 2023-03 | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 伊尔梅瑙工业大学：3.75 GHz 三接收机 ISAC 实测库（60场景、约200 GB，含信道传递函数 H(f,t)、目标时延/多普勒估计与机载 RTK 真值，15/30 m 两档飞行高度，需邮件申请解密口令） |
| ⚪ M3ED | 2023 | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 无人机、地面车辆与四足机器人实测集合。包含无人机飞行序列，传感器涵盖同步事件相机、RGB／灰度图像、LiDAR、IMU 与 RTK。 |
| 🟢 MaMIMO-UAV 3D CSI | 2023 | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 鲁汶大学：无人机与8×8 Massive MIMO基站的3D非平稳信道CSI（校园飞行轨迹） |
| 🟢 Sensiverse | 2023-08 | ![△](assets/icon-part.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 多场景多频段ISAC感知信道数据集（3.5/10/26/100 GHz） |
| 🟡 AERPAW | 2024 | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 空地/空空信道探测、频谱监测与5G KPI实测合集（30+数据集；其中 Dataset-31 空空信道探测、Dataset-32 3.4 GHz 空地信道探测可单独引用，AADM 多模态测量集已另立条目） |
| ⚪ DADS | 2024 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | 目前规模最大的公开无人机音频库（约18万条） |
| 🟢 DeepVerse 6G | 2024 | ![△](assets/icon-part.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 数字孪生无线数据集 |
| 🔵 DroneRFa | 2024 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 大规模无人机射频信号低空探测（25类场景，3个ISM频段） |
| 🔵 KU Leuven Drone RF | 2024 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 鲁汶大学：半电波暗室采集的无人机射频I/Q（100 MSps @2.44 GHz，43.5 GB） |
| ⚪ LSS-FMCWR-1.0 | 2024 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 多波段FMCW雷达低慢小目标探测（6类无人机微动特征） |
| ⚪ MMAUD | 2024-05 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | 南洋理工大学：俯视视角的反无人机多模态探测/分类/跟踪与轨迹估计基准（双3D LiDAR、双鱼眼相机、毫米波雷达与四路麦克风阵列，Leica全站仪真值） |
| 🔵 UAVSig | 2024 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 无人机及遥控器射频指纹数据，含带标注的原始 I/Q。官方说明部分采样段丢失，原始序列存在随机缺口。 |
| 🟢 3D MaMIMO A2G UAV CSI | 2025 | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 鲁汶大学：GPS标注的无人机–64天线Massive MIMO空对地信道CSI（校园环境，46 GB） |
| 🟡 A2G CIR (3.6 GHz) | 2025-08 | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 南京航空航天大学：3.6 GHz（带宽61.44 MHz）空地信道实测CIR数据集（运动场、农田、水域三类场景×10 m与15 m飞行高度，提供功率时延谱、路径损耗与RMS时延扩展） |
| ⚪ AGC-Drive | 2025-06 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 北京科技大学：真实空地协同驾驶感知数据集（2 车 + 1 无人机，8 万 LiDAR 帧 / 36 万图像 / 72 万 3D 框，含 AGC-V2V 与 AGC-VUC 两个 3D 检测基准） |
| ⚪ AirV2X-Perception | 2025-06 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | 德州农工大学：CARLA+AirSim 空地协同车联网感知仿真数据集（无人机作为路侧单元的替代或补充，悬停/巡逻/护航三种飞行模式，6.73 小时、约 12.1 万帧与 196 万标注目标） |
| ⚪ AnyVisLoc | 2025-03 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 低空多视角无人机绝对视觉定位基准（1.8万图像） |
| ⚪ DrIFT | 2025 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | 域漂移下的视觉无人机检测（14个域，含背景分割图） |
| 🔵 DroneRFb-DIR | 2025 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 非合作无人机个体识别（6类×3架，含视距/非视距标注） |
| 🟢 Great-MSD | 2025-07 | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 单引擎仿真低空多模态通感一体化数据集（10万样本） |
| ⚪ LAE UAV | 2025-04 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | GNSS拒止城市环境下的无人机视觉导航数据集（35.7万帧） |
| 🔵 LIPASE | 2025 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | LTE下行信号+数字阵列的无人机被动雷达跟踪 |
| ⚪ Lund UAV Audio | 2025 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | 隆德大学：无人机自噪声的12元麦克风阵列测向定位（真实飞行+真值位置，17.7 GiB） |
| ⚪ MathWorks Radar Drone | 2025-02 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 大规模雷达无人机分类微多普勒训练集（约10.9 TB） |
| ⚪ NeoDrone | 2025 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | 无人机近地观测视觉感知（15万+图像，可见光-红外对齐） |
| 🟡 Oryx (Drone Swarm Sounding) | 2025-07 | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 无人机群多基地信道探测实测，公开多节点 SISO 链路的复信道频响与位置数据 |
| 🔵 RFUAV | 2025-03 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 37种无人机大规模射频指纹基准（约1.3 TB原始I/Q） |
| 🟢 SynthSoM | 2025-05 | ![△](assets/icon-part.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | 空地协同机器联觉(SoM)合成数据集 |
| ⚪ TMRGBT-D2D | 2025-10 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 武警工程大学：时间同步但空间错位的空对空RGB-热成像（红外）检测数据集（DJI Mavic 3T双相机并行采集19对视频、各21312帧，夜间占38.8%；两模态分别独立标注共94323框，快速运动帧1830个；因视差与视场差异无法全局配准，平均目标仅占画面0.02%；GitHub当前仅公开1段样例序列，完整集待发布） |
| ⚪ UAV-LowAlt-MOT | 2025 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 低空无人机对地多目标检测与跟踪（行人/车辆） |
| ⚪ UAV-MM3D | 2025-11 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | CARLA 合成低空 3D 感知基准，约 40 万同步帧，提供 RGB、红外、LiDAR、雷达及事件相机数据，覆盖晴、阴、雨、雾。作者提供百度网盘入口，完整包未实测。 |
| ⚪ UAVScenes | 2025 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 多模态无人机感知（图像+LiDAR逐帧语义标注，12万+帧） |
| ⚪ V2U-COO | 2025-03 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 中科院空天院：相机式车—无人机协同三维检测仿真数据集（1 车 + 2 无人机护航，70/80 m 两档高度，随 AVCPNet 框架提出；官方仓库标注待整理后发布，数据尚未公开） |
| ⚪ 16-Ch UAV Acoustic | 2026-10 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | 东南大学：16通道平面十字麦克风阵列的无人机被动声学监测数据集（DJI Flip 悬停200段、背景28段、非无人机对照45段，273条记录/4368个WAV/7.22小时，覆盖四方位、5–30 m高度与5–70 m距离） |
| 🔵 6GL-CLD26_v2 | 2026-07 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | CNIT / 比萨圣安娜高等学校：6G-LEADER 跨层数据集 2026 v2（室内 5G O-RAN 网络下的无人机飞行，同步采集无人机遥测、RAN 测量与应用层 QoE 指标） |
| ⚪ A2A-UAV | 2026-11 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 南京航空航天大学：空对空反无人机多模态探测与机型识别基准（机载RGB-热成像（红外）云台+全景相机+频谱仪+毫米波雷达，13机型15类、昼夜两档、105294同步样本与209539框；200样本预览集已公开，完整集待接收） |
| 🟡 A2G CIR + RT (Multi-band) | 2026-11 | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 南京航空航天大学：城市、郊区、农田、水域四类场景的空地CIR实测与射线追踪对照数据集（标称1.4/3.2/4.9 GHz三频段与25/50/100 m三档高度，带宽50 MHz；当前公开文件仅含100 m高度的1.4 GHz与3.2 GHz两档，其余档位待发布） |
| 🔵 AERPAW AADM | 2026-03 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 北卡州立大学AERPAW：自主空中数据中继（AADM）竞赛多模态无线测量集（7.7 GB，含USRP链路质量与数据下载测量、无人机遥测、Keysight射频传感器定位、LoRa接收机链路质量与Fortem雷达测量，覆盖数字孪生与真实外场两阶段；可作为AERPAW体系的独立子集引用） |
| ⚪ AGI-Coop | 2026-12 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 普渡大学：真实空—地—基础设施协同感知数据集（2车+1路侧+2无人机，UAV悬停122 m与护航70 m两档，相机/LiDAR/雷达，5.4万同步帧与367万3D框，当前仅样本公开） |
| 🔵 ARM-Omni (FARM) | 2026-05 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 香港科技大学（广州）：面向低空网络的空中无线电地图数据集（Sionna RT射线追踪，130个城市街区、7频段2.1–7.1 GHz、4种天线方向图、5–150 m高度30层） |
| ⚪ ATA | 2026-06 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 武警工程大学：空空反无人机微小目标视觉-语言跟踪基准（50段真实飞行序列、38094帧，逐帧框标注+视频级英文描述，目标平均仅占画面0.03%，支持纯框与语言辅助两种设定；GitHub仓库当前仅放说明页，标注待数据整理后发布） |
| ⚪ CPD-UAV | 2026-06 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 武警工程大学：无人机视角下与环境视觉融合人员的搜救检测基准（DJI Mavic 3T在20–80 m高度采集15段视频抽帧1061张1920×1080图像，丛林46%/草地42%/雪地6.5%/沙漠5.5%，目标多为面积<2.5%的长尾小目标；提供像素级二值掩码而不用框标注。GitHub仅公开31对样例，完整集需向通讯作者申请且限定人道主义非商业用途） |
| 🔵 CageDroneRF | 2026-01 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 射频笼采集+合成增强的无人机检测与识别基准 |
| 🟡 Cooperative Monostatic/Bistatic UAV ISAC | 2026-08 | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 同一低空城市场景的机载单站与空地双站 ISAC 实测，主要测量结果为 CIR 和 PDP。数据须向通讯作者申请，原始 IQ 的交付范围未公开。 |
| 🔵 Cross-layer UAV 6G | 2026-07 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 5G测试床无人机跨层（移动性-无线-应用）测量 |
| 🔵 DRFF-R2 | 2026-02 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 东南大学：多场景无人机射频信号数据集 DRFF-R2（26 架 8 款 DJI 机型、7 个子集、2.4/5.8 GHz 原始 I/Q 录音，规模 374.33 GB） |
| 🔵 DroneRFc-MM | 2026 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | 反无人机多模态实测数据集（六类传感器同步观测城市低空目标） |
| 🔵 FR3 UxNB CKM | 2026-08 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 鲁汶大学：7.125 GHz无人机基站信道知识图谱（FR3频段、66城市3236布局共16180个513×513格网样本，含建筑几何、视距状态、衰减、时延扩展与角度扩展，高精度射线追踪生成） |
| ⚪ FlyAwareV2 | 2026-03 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | 城市场景理解的多模态跨域无人机数据（真实+合成，含天气昼夜；真实样本深度为单目估计） |
| ⚪ Griffin | 2026-03 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | 清华大学：CARLA—AirSim 联合仿真空地协同检测与跟踪数据集（1 车 + 1 无人机，20–60 m 多档飞行高度，遮挡感知 3D 标注，37.7K 帧 / 34 万图像 / 91.5 万 3D 框） |
| ⚪ ITU-ARIS Acoustic | 2026-09 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | 户外无人机声学探测数据集（无人机/背景两类，5491段） |
| 🔵 LACN-Dataset | 2026-04 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 5G NR 低空覆盖实测：约 75、230、400、500 m 四档飞行高度，提供基站配置优化前后的配对 RSRP、SINR 与位置记录。 |
| 🟡 LIVE-RIS | 2026-09 | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 室内无人机挂载 RIS 飞行实测，提供 VNA 测得的 S21、RIS 配置、状态估计与位置真值。Zenodo 提供 19.7 MB 下载包。 |
| ⚪ MultiFly | 2026-10 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 弗劳恩霍夫IVI：真实低空多模态语义感知基准（RGB/热成像（红外）/LiDAR/雷达四模态逐帧一致标注，4个郊区场景×2档高度×15类语义，17272同步样本，含GNSS-RTK/IMU；截至2026-11数据与代码仍标为即将发布） |
| 🟢 Multimodal-NF | 2026-03 | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 近场低空XL-MIMO |
| ⚪ OPV2V-Air | 2026-03 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 北京邮电大学等：基于 OPV2V 扩展的车—车—无人机空地协同相机/LiDAR 仿真基准（68 场景 / 10,280 帧，无人机标称 50 m 高度，RGB+深度+LiDAR） |
| 🟡 PML-CellularEye | 2026-05 | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | 实测基站侧低空ISAC数据（含可见光/红外视频） |
| ⚪ SkyEV | 2026-07 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | RGB-事件相机同步的无人机检测与跟踪数据集 |
| 🔵 TSMS-Drone | 2026-03 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 韩国航空大学：时间同步多传感器无人机数据集（24 GHz FMCW雷达、2.495 GHz CW雷达与2.4 GHz射频接收机三者同步采集，DJI Inspire 2 / Mavic 2 Pro / Phantom 4 Pro / Matrice 30 及角反射器参照，2–30 m共15个距离点、每条件500次重复；输出原始I/Q、距离-多普勒图与PSD） |
| 🔵 TalTech UAV 5G mmWave | 2026 | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 5G NR n258 波束实测，包含无人机、地面和屋顶记录，提供坐标、SSB 索引、RSSI、RSRP、SINR 和 RSRQ。记录公开，文件受限，需登录查看权限。 |
| ⚪ TriCross-D2D | 2026-06 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 武警工程大学：空对空无人机检测的跨场景-跨视角-跨天气域适应基准（13段RGB视频/23403帧抽取7045张图，源域4045+目标域训练2000/验证1000，9771个目标框；操场/树林/建筑/工地四类场景×低角度/平视/鸟瞰三视角×晴天与合成雾两档天气，支持UDA与SSDA两种协议，单类UAV且微小目标占73.8%；GitHub当前仅公开32对样例，完整集待发布） |
| ⚪ UAV Wireless MM-Bench | 2026-03 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 意大利国家研究委员会ISTI：无人机无线通信多模态仿真基准（Wireless InSite射线追踪生成11个乡村/郊区/城市区域、2/3.5/28 GHz、静动态场景的链路级与路径级参数——接收功率、ToA、时延扩展、AoA/AoD与多径交互序列，另附GeoJSON/STL/OBJ/DXF环境几何；纯仿真，不含CSI与原始波形） |
| 🟡 UAV-5G CSI (DFKI) | 2026-11 | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 德国人工智能研究中心：开源OAI/USRP无人机—地面实测CSI平台（Sub-6 GHz复数值信道频响、100/200 Hz采样、同步GPS遥测，机场7组航线约100分钟、60万+时频快照，托管于DFKI内网GitLab需注册审批） |
| ⚪ UAV-CUFAS | 2026-11 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 维多利亚大学：嵌入式反无人机检测飞行数据集（39段4K/60fps原始视频共512143帧、13104张人工复核标注图像，YOLO格式单类drone，覆盖多旋翼/固定翼/FPV与空空、地对空视角） |
| ⚪ UAV-Flow | 2026-11 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 北京航空航天大学：语言引导短程无人机机动的视觉-语言-动作基准（30692条真实专家轨迹+10109条仿真轨迹，覆盖8类动作与100余小时第一视角视频，同步自然语言指令、6-DoF状态与RTK定位；数据托管于 Hugging Face） |
| 🟢 UAV-RIS-140G | 2026-12 | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 加纳 Koforidua 理工 / KNUST：无人机载 256×256 RIS 的无蜂窝 MIMO 73 GHz 与 140 GHz 成对信道快照及上行 SINR 仿真数据集（300 场景 × 16 AP × 40 用户，19.2 万对链路） |
| ⚪ UAV-VisLoc | 2026-11 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 北京邮电大学：UAV视觉地理定位数据集（30架次14998张序列图像配12万余张地理配准卫星图，RGB+红外，真实航拍120–850 m覆盖七类场景，另含六大洲正射影像衍生子集与逐帧真值） |
| ⚪ V2U4Real | 2026-07 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 厦门大学：真实车—无人机协同感知数据集（1 车 + 1 无人机，3 台激光雷达 + 多视角 RGB，5.6 万 LiDAR 帧 / 70 万 3D 框，城市/校园/乡村道路） |
| ⚪ VVSim | 2026-04 | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | 香港科技大学（广州）：AirSim 空地协同多模态感知数据集（约 6.1 万帧、25.5 万 LiDAR 扫描、350 万张图像，5 种天气、11 类场景，悬停/周期/护航飞行模式，附 VVFormer 基准） |
| 🟢 **Huangpu River Water–Air ⭐** | 2026-09 | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | **上海交通大学：黄浦江水域-低空一体化多模态感知仿真数据集（UE5+ASVSim 构建岸基基站与船舶场景，同步RGB/深度/LiDAR/雷达点云与多模态天气，Sionna RT 生成多频段复数CSI；当前支持水面船舶与低空无人机场景（UAV 支持状态依据维护者于 2026-11-24 的确认更新））** |
| 🟢 **LAMBDA ⭐** | 2026-07 | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | **低空多模态通感一体化基础数据集** |

### 通用 / 上游基准数据集（14 个）

| 数据集 | 年份 | 低空 | CSI信道 | 射频信号 | RGB/深度 | 红外 | LiDAR | 雷达 | IMU/GPS | 天气/时间 | 声学 | 主要关注点 |
|--------|------|:----: | :----: | :----: | :----: | :----: | :----: | :----: | :----: | :----: | :----:|------------|
| ⚪ KITTI | 2012-06 | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 地面自动驾驶感知基准 |
| 🟢 DeepMIMO | 2019-02 | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 可配置射线追踪信道数据集 |
| 🟢 ViWi | 2020-05 | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 视觉辅助无线通信 |
| ⚪ DAIR-V2X | 2022-06 | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 真实车路协同感知 |
| 🟡 E-FLASH | 2022-11 | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 实测毫米波V2X波束选择 |
| ⚪ OPV2V | 2022-05 | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | 车车协同感知 |
| 🟢 WAIR-D | 2022 | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 真实地图上的无线AI信道 |
| 🟢 M3SC | 2023-11 | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | 混合多模态通感一体化数据 |
| 🟢 LuViRA | 2024-02 | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | 隆德大学：视觉+5G Massive MIMO射频+音频三模态同步室内定位（非低空） |
| ⚪ SDCD | 2024-03 | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | 合成数字城市RGB-深度鲁棒性 |
| 🟢 Multimodal-Wireless | 2025-11 | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | V2X多模态通信与感知 |
| 🔵 EM-134K | 2026-03 | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 电磁信号-文本配对预训练集（13.4万对，源自3500万信号） |
| 🔵 EM-Bench | 2026-03 | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![△](assets/icon-part.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 电磁信号理解与推理评测基准（4200+问答，3级14子任务） |
| 🟢 U6G-WISE | 2026-11 | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![✓](assets/icon-yes.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | ![×](assets/icon-none.svg) | 上海智联信息技术研究院与上海大学：上6GHz（6425–7125 MHz）实测多模态信道测量数据集（44000+样本、室内20余类场景，同步无线信道测量、图像与LiDAR点云） |

---

## 数据集详情

### 低空相关数据集（80 个）

#### 1. UAV123 (2016-09)  ⚪
- **作者**：Matthias Mueller, Neil Smith, Bernard Ghanem
- **机构**：King Abdullah University of Science and Technology (KAUST)
- **出处**：ECCV 2016 · [论文](https://doi.org/10.1007/978-3-319-46448-0_27)
- **官网**：[主链接](https://cemse.kaust.edu.sa/ivul/datasets)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：低空无人机视角单目标跟踪基准，含 123 段视频、11 万+ 帧，全部标注直立边界框，并含长期跟踪子集 UAV20L。

#### 2. DOTA (2018)  ⚪
- **作者**：Gui-Song Xia, Xiang Bai, Jian Ding, Zhen Zhu, Serge Belongie, et al.
- **机构**：Wuhan University
- **出处**：CVPR 2018 · [论文](https://arxiv.org/abs/1711.10398)
- **官网**：[主链接](https://captain-whu.github.io/DOTA/dataset.html)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：武汉大学发布的航空影像目标检测数据集，含 15/16 类、约 18.8 万实例，图像分辨率最高达 2 万像素级。

#### 3. UAVDT (2018)  ⚪
- **作者**：Dawei Du, Yuankai Qi, Hongyang Yu, Yifan Yang, et al.
- **机构**：Chinese Academy of Sciences 等
- **出处**：ECCV 2018 / IJCV 2019 · [论文](https://arxiv.org/abs/1804.00518)
- **官网**：[主链接](https://sites.google.com/site/daviddo0323/projects/uavdt) ｜ [备用](https://sites.google.com/view/grli-uavdt/)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：无人机车辆检测与跟踪基准，含约 8 万帧带框与 14 类属性（天气、飞行高度、视角、遮挡等）标注。

#### 4. VisDrone (2018)  ⚪
- **作者**：AISKYEYE team（Zhu, Wen, Bian, Ling, Liang, et al.）
- **机构**：Tianjin University
- **出处**：ECCV Workshops 2018 / TPAMI 2021 · [论文](https://arxiv.org/abs/2001.07420)
- **官网**：[主链接](https://github.com/VisDrone/VisDrone-Dataset)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：天津大学 AISKYEYE 团队构建的无人机视角目标检测与跟踪基准，含 288 段视频（26 万+ 帧）与 1 万+ 静态图像，覆盖 14 个城市。

#### 5. DroneRF (Mendeley) (2019-03)  🔵
- **作者**：Mohammad F. Al-Sa'd, Mhd Saria Allahham, Amr Mohamed, Abdulla Al-Ali, Tamer Khattab, Aiman Erbad
- **机构**：Qatar University
- **出处**：Mendeley Data v1 (2019) · Future Generation Computer Systems 98: 259–269 (2019) · [论文](https://doi.org/10.1016/j.future.2019.05.007)
- **官网**：[主链接](https://data.mendeley.com/datasets/f4c2b4n755/1) ｜ [备用](https://al-sad.github.io/DroneRF/)
- **CSI**：无 CSI
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：卡塔尔大学发布的射频无人机数据库：用两台 NI-USRP2943R 接收机（2.4 GHz 频段，各 40 MHz 瞬时带宽）拦截无人机与遥控器之间的通信链路，覆盖 3 型无人机在关机/开机连接/悬停/飞行/录像等飞行模式下的射频采样，共 227 个片段（454 个 csv 文件，约 40 GB），并含无无人机的背景射频记录。

#### 6. Anti-UAV300 (2021-01)  ⚪
- **作者**：Nan Jiang, Kuiran Wang, Xiaoke Peng, Xuehui Yu, Qiang Wang, Junliang Xing, Guorong Li, Jian Zhao, Guodong Guo, Zhenjun Han
- **机构**：中国科学院大学 / 北方电子设备研究所
- **出处**：arXiv:2101.08466 · CVPR 2021 Workshop · [论文](https://arxiv.org/abs/2101.08466)
- **官网**：[主链接](https://github.com/ucas-vg/Anti-UAV) ｜ [备用](https://anti-uav.github.io/)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：中国科学院大学与北方电子设备研究所发布的反无人机多模态跟踪基准：318 对高清 RGB 与热红外视频（合计 58 万余个人工标注包围框），6 种消费级机型、昼夜两种光照与建筑/云/树木等多样背景，两模态为非对齐采集；文中给出 DFSC 训练策略与 40 余种跟踪器的基准评测，并附可见性、遮挡、快速运动、尺度变化等属性标签。

#### 7. Drone-detection (DREGON) (2021-12)  ⚪
- **作者**：Fredrik Svanström, Fernando Alonso-Fernandez, Cristofer Englund
- **机构**：Halmstad University (CAISR) / Swedish Armed Forces
- **出处**：Data in Brief 39: 107521 (2021) · [论文](https://doi.org/10.1016/j.dib.2021.107521)
- **官网**：[主链接](https://github.com/DroneDetectionThesis/Drone-detection-dataset)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：瑞典哈尔姆斯塔德大学与瑞典国防军联合构建的多传感器无人机探测数据集（DREGON）：在 3 座瑞典机场以云台自动跟踪采集，含 365 段红外视频、285 段可见光视频（合计 203328 个标注帧）与 90 段音频（无人机/直升机/背景），目标类别含 3 型无人机及鸟类、飞机、直升机等易混目标，并按行业 DRI（检测-识别-辨认）准则随传感器-目标距离分档（近/中/远，最大 200 m）。

#### 8. DIAT-µSAT (2022)  ⚪
- **作者**：Harish Chandra Kumawat, Mainak Chakraborty, A. Arockia Bazil Raj, Sunita Vikrant Dhavale
- **机构**：Defence Institute of Advanced Technology (DIAT), India
- **出处**：IEEE GRSL 19: 6004005 (2022) · [论文](https://doi.org/10.1109/LGRS.2021.3102039)
- **官网**：[主链接](https://ieee-dataport.org/documents/diat-msat-micro-doppler-signature-dataset-small-unmanned-aerial-vehicle-suav)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：需注册 —— 需在托管平台注册（免费）账号后下载
- **说明**：X 波段连续波雷达采集的 6 类空中小目标微多普勒特征图像数据集（4849 幅），含 RC 飞机、三叶/长叶旋翼、四旋翼、仿生鸟与迷你直升机等。

#### 9. DeepSense 6G (2023-09)  🟡
- **作者**：Ahmed Alkhateeb, et al.
- **机构**：Arizona State University
- **出处**：IEEE Communications Magazine 2023 · [论文](https://doi.org/10.1109/MCOM.006.2200730)
- **官网**：[主链接](https://www.deepsense6g.net/)
- **CSI**：部分 CSI（实测信道测量，但未给完整 MIMO CSI）
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：大规模真实世界感知-通信一体化多模态数据集，含 100 万+ 样本。

#### 10. ISAC UAV (TU Ilmenau) (2023-03)  🟢
- **作者**：Julia Beuster, Carsten Andrich, Michael Döbereiner, Steffen Schieler, Maximilian Engelhardt, Christian Schneider, Reiner Thomä
- **机构**：Technische Universität Ilmenau (EMS Group)
- **出处**：EuCAP 2023 · [论文](https://doi.org/10.23919/EuCAP57121.2023.10133118)
- **官网**：[主链接](https://ems-tu-ilmenau.github.io/isac-uav-dataset-docs/) ｜ [备用](https://github.com/EMS-TU-Ilmenau/isac-uav-dataset)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：需申请 —— 需邮件 / 表单申请，授权后获取
- **说明**：伊尔梅瑙工业大学 EMS 组的 3.75 GHz 多基地 ISAC 实测库：以 3 部接收机同时采集无人机回波与发射信号，共 60 个场景（360 个文件、约 200 GB，完整版约 4 TB），每个场景含信道传递函数 H(f,t)、目标时延与多普勒估计、收发天线位置，以及机载 RTK 提供的真值位置/速度/加速度；航线按 15 m 与 30 m 两档飞行高度、5 m/s 与 11 m/s 两档最大速度组合，便于分离多径遮挡与时延-多普勒估计性能。数据需邮件申请解密口令，CC BY-NC-ND 4.0。

#### 11. M3ED (2023)  ⚪
- **作者**：Kenneth Chaney, Fernando Cladera, Ziyun Wang, Anthony Bisulco, M. Ani Hsieh, Christopher Korpela, Vijay Kumar, Camillo J. Taylor, Kostas Daniilidis
- **机构**：University of Pennsylvania et al.
- **出处**：CVPR Workshops 2023 · [论文](https://openaccess.thecvf.com/content/CVPR2023W/EventVision/papers/Chaney_M3ED_Multi-Robot_Multi-Sensor_Multi-Environment_Event_Dataset_CVPRW_2023_paper.pdf)
- **官网**：[主链接](https://m3ed.io/)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：宾夕法尼亚大学等发布的多机器人多模态事件相机数据集（M3ED）：在同一采集框架下覆盖无人机、地面车辆与四足机器人，传感器含同步事件相机、RGB/灰度图像、LiDAR、IMU 与 RTK。其中无人机飞行序列与本索引的低空主题一致，但数据集整体并非专为低空设计，故 `低空` 记为 0.5 并按 `la > 0` 归入低空相关组。

#### 12. MaMIMO-UAV 3D CSI (2023)  🟢
- **作者**：Achiel Colpaert, Cel Thys, Zhuangzhuang Cui, Sofie Pollin
- **机构**：KU Leuven (ESAT)
- **出处**：IEEE TVT 73(5): 6061–6072 (2024) · KU Leuven RDR · [论文](https://doi.org/10.1109/TVT.2023.3340447)
- **官网**：[主链接](https://doi.org/10.48804/0IMQDF)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：KU Leuven 在校园内采集的无人机–Massive MIMO 基站三维非平稳信道数据集：ESAT 楼前停车场架设 8×8 矩形贴片阵列基站指向天空，无人机沿多条轨迹飞行并发射导频序列，据此估计空地信道，采样点带 GPS 位置标注；约 15.8 GB，CC-BY-NC-4.0。

#### 13. Sensiverse (2023-08)  🟢
- **作者**：Jiajin Luo, Baojian Zhou, Yang Yu, Ping Zhang, et al. (Huawei)
- **机构**：Huawei Technologies
- **出处**：arXiv:2308.13789 · [论文](https://arxiv.org/abs/2308.13789)
- **官网**：[主链接](https://sensiverse.github.io/)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：华为发布的 ISAC 感知信道数据集，覆盖 25+ 城市、100+ 场景，总量 15 TB 级，含 3.5/10/26/100 GHz 四个频段，支持三维环境重建与单/双基地动目标检测。

#### 14. AERPAW (2024)  🟡
- **作者**：Ismail Guvenc, Mihail L. Sichitiu, Rudra Dutta, et al.
- **机构**：North Carolina State University
- **出处**：AERPAW / Dryad / IEEE DataPort (2024–2026) · [论文](https://arxiv.org/abs/2510.08752)
- **官网**：[主链接](https://aerpaw.org/experiments/datasets/)
- **CSI**：部分 CSI（实测信道测量，但未给完整 MIMO CSI）
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：需注册 —— 需在托管平台注册（免费）账号后下载
- **说明**：北卡州立大学 AERPAW 平台的公开数据集族（30+ 个），涵盖空地/空空信道探测与路损、宽频段频谱监测、5G-NSA KPI、LoRaWAN 传播与 TDOA 定位等，多数托管于 Dryad / IEEE DataPort。

#### 15. DADS (2024)  ⚪
- **作者**：社区整理（schiffman / geronimobasso）
- **机构**：Community (Hugging Face)
- **出处**：Hugging Face Datasets · [论文](https://huggingface.co/datasets/geronimobasso/drone-audio-detection-samples)
- **官网**：[主链接](https://huggingface.co/datasets/geronimobasso/drone-audio-detection-samples) ｜ [备用](https://huggingface.co/datasets/schiffman/drone-audio-detection-samples)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：目前规模最大的公开无人机音频库（约 18 万条 16 kHz 音频），含「有/无无人机」两类，用于声学无人机检测。

#### 16. DeepVerse 6G (2024)  🟢
- **作者**：Umut Demirhan, Abdelrahman Taha, Ahmed Alkhateeb
- **机构**：Arizona State University
- **出处**：Preprint / IEEE DataPort · [论文](https://doi.org/10.21227/nk8m-6087)
- **官网**：[主链接](https://deepverse6g.net/) ｜ [备用](https://www.wi-lab.net/datasets-page/)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：数字孪生数据集生成框架，融合无线射线追踪与逼真视觉/雷达/LiDAR 仿真。

#### 17. DroneRFa (2024)  🔵
- **作者**：俞宁宁, 毛盛健, 周成伟, 孙国威, 史治国, 陈积明
- **机构**：浙江大学信息与电子工程学院
- **出处**：电子与信息学报 46(4): 1147–1156 (2024) · [论文](https://jeit.ac.cn/cn/article/doi/10.11999/JEIT230570)
- **官网**：[主链接](https://www.scidb.cn/detail?dataSetId=34f0a91e8a544904998b8fdc44477380) ｜ [备用](https://jeit.ac.cn/web/data/getData?dataType=Dataset3)
- **CSI**：无 CSI
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：依托 USRP-2955 采集的大规模无人机射频信号数据集，覆盖城市户外 9 类、室内 15 类及背景参照 1 类，涉及 915 MHz / 2.4 GHz / 5.8 GHz 三个 ISM 频段，每类不少于 12 个片段、每片段 1 亿采样点以上，以原始 I/Q 存储并带机型、探测距离、频段标签。2026 年入选 ScienceDB「科学数据奖」十佳数据集。

#### 18. KU Leuven Drone RF (2024)  🔵
- **作者**：Sanjoy Basak, Sofie Pollin, Bart Scheers
- **机构**：KU Leuven (ESAT) / Royal Military Academy
- **出处**：KU Leuven RDR (2024) · ICACT 2023 · [论文](https://doi.org/10.23919/ICACT56868.2023.10079363)
- **官网**：[主链接](https://doi.org/10.48804/HZRVNZ)
- **CSI**：无 CSI
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：KU Leuven 与比利时皇家军事学院（RMA）联合发布的无人机射频数据集：在 RMA 半电波暗室内用 USRP X310 采集，100 MSps 采样、中心频率 2.44 GHz、全向天线，无人机与遥控器距接收天线 7 m，以 .mat 存储原始 I/Q；约 43.5 GB，CC-BY-NC-4.0。

#### 19. LSS-FMCWR-1.0 (2024)  ⚪
- **作者**：陈小龙, 袁旺, 杜晓林, 于刚, 何肖阳, 关键, 汪兴海
- **机构**：海军航空大学 / 烟台大学 / 济南大学
- **出处**：雷达学报 13(3): 539–553 (2024) · [论文](https://radars.ac.cn/article/doi/10.12000/JR23142)
- **官网**：[主链接](https://radars.ac.cn/article/doi/10.12000/JR23142)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：基于 Ku 波段与 L 波段 FMCW 雷达采集的 6 类无人机回波数据，面向低慢小目标检测与高分辨微动特征提取，并附局部极大值同步提取变换方法。

#### 20. MMAUD (2024-05)  ⚪
- **作者**：Shenghai Yuan, Yizhuo Yang, Thien Hoang Nguyen, Thien-Minh Nguyen, Jianfei Yang, Fen Liu, Jianping Li, Han Wang, Lihua Xie
- **机构**：Nanyang Technological University (NTU)
- **出处**：ICRA 2024 · [论文](https://doi.org/10.1109/ICRA57147.2024.10610957)
- **官网**：[主链接](https://github.com/ntu-aris/MMAUD) ｜ [备用](https://ntu-aris.github.io/MMAUD/)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：南洋理工大学 ARIS 实验室发布的反无人机多模态基准：在屋顶与停车场上以**俯视视角**采集 DJI Mavic2/3、Phantom4、Avata、M300 等 5 型消费级无人机的双 3D LiDAR（Conic + Peripheral）、双时间同步鱼眼相机、毫米波雷达与四路麦克风阵列数据，并以 **Leica 全站仪**生成高精度三维真值；面向无人机检测、机型分类、跟踪与轨迹估计，刻意保留重型机械等强背景噪声，V1 飞行高度约 30 m 以内，V2/V3（停车场场景）最高达 100 m。

#### 21. UAVSig (2024)  🔵
- **作者**：T. Zhao, B. W. Domae, C. Steigerwald, L. B. Paradis, T. Chabuk, D. Cabric
- **机构**：University of California, Los Angeles (UCLA)
- **出处**：MILCOM 2024 / UCLA Dataverse · [论文](https://ieeexplore.ieee.org/document/10773837)
- **官网**：[主链接](https://cores.ee.ucla.edu/downloads/datasets/uavsig/)
- **CSI**：无 CSI
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：加州大学洛杉矶分校发布的无人机与遥控器射频指纹数据集：提供带标注的原始 I/Q 序列，面向特定辐射源识别（SEI）与射频指纹研究，覆盖多型无人机及其遥控链路。需注意官方已说明部分采样段丢失，原始序列存在随机缺口，使用前应做完整性检查。

#### 22. 3D MaMIMO A2G UAV CSI (2025)  🟢
- **作者**：Achiel Colpaert, Sofie Pollin
- **机构**：KU Leuven (ESAT)
- **出处**：KU Leuven RDR (2025) · [论文](https://doi.org/10.48804/MTNAEG)
- **官网**：[主链接](https://doi.org/10.48804/MTNAEG)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：KU Leuven 校园环境下的无人机–64 天线 Massive MIMO 基站空对地 CSI 数据集：基站位于距 25 m 高楼 17 m、距 25 m 树线 12 m 的停车场，无人机按预设航迹机控飞行，提供**带 GPS 位置标注的信道状态信息**；约 46.3 GB，CC-BY-NC-4.0。

#### 23. A2G CIR (3.6 GHz) (2025-08)  🟡
- **作者**：Qiuming Zhu, Hangang Li, Kai Mao, Hanpeng Li, Xuhan Wen, Shaolong Zhang, Jie Wang
- **机构**：Nanjing University of Aeronautics and Astronautics (NUAA)
- **出处**：Mendeley Data V2 (2025)
- **官网**：[主链接](https://doi.org/10.17632/8p6r8ft4fz.2)
- **CSI**：部分 CSI（实测信道测量，但未给完整 MIMO CSI）
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：南京航空航天大学朱秋明团队发布的 3.6 GHz 空地信道实测 CIR 数据集：中心频率 3.6 GHz、带宽 61.44 MHz，覆盖运动场（SportsField）、农田（Farmland）与水域（OverWater）三类场景，各含 10 m 与 15 m 两档飞行高度。每个场景-高度组合提供功率时延谱（PDP，含时延轴与时间轴两个维度）、路径损耗与 RMS 时延扩展的 `.mat` 文件，另附 `.xlsx` 汇总表与 `guidemanual.pdf` 说明。**测量为实测信道探测而非射线追踪仿真，是本索引中最接近真实低空传播环境的一类数据**；但只给 CIR/PDP 级结果、未提供完整 MIMO 天线对维度的 CSI，故信道级数据记为「部分 CSI」。数据于 2025-08-26 发布（V2），CC BY 4.0。

#### 24. AGC-Drive (2025-06)  ⚪
- **作者**：Yunhao Hou, Bochao Zou, Min Zhang, Ran Chen, Shangdong Yang, Yanmei Zhang, Junbao Zhuo, Siheng Chen, Jiansheng Chen, Huimin Ma
- **机构**：University of Science and Technology Beijing (USTB) / Xiamen NEVC Advanced Electric Powertrain Technology Innovation Center / Shanghai Jiao Tong University
- **出处**：NeurIPS 2025 (Datasets & Benchmarks) · [论文](https://arxiv.org/abs/2506.16371)
- **官网**：[主链接](https://agc-drive.github.io/) ｜ [备用](https://github.com/AGC-Drive/AGC-Drive)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：北京科技大学联合厦门新能源智能网联汽车技术创新中心与上海交通大学发布的真实空地协同感知数据集（AGC-Drive）：由 2 辆智能车（各 5 台相机 + 1 台 128 线 LiDAR）与 1 架无人机（前视相机 + 32 线 LiDAR）在真实道路上同步采集，覆盖城市环岛、城市与高速路口、匝道、隧道、施工路段等 14 类场景，约 2 个月累计 80 余小时行车记录，整理为 350 段、约 8 万 LiDAR 帧、36 万张图像与 72 万个标注 3D 框（13 类目标），日夜比例 8:2，17% 含切入/切出与频繁变道等动态交互事件，并逐目标标注遮挡等级。数据集给出 AGC-V2V（车—车）与 AGC-VUC（车—无人机）两个 3D 检测基准，无人机飞行高度约 15–20 m；官方页面当前公开 Lidar-only 分支下载，图像分支标注为即将上线、雷达分支处理中，代码与工具链以 GitHub 仓库维护。

#### 25. AirV2X-Perception (2025-06)  ⚪
- **作者**：Xiangbo Gao, Yuheng Wu, Fengze Yang, Xuewen Luo, Keshu Wu, Xinghao Chen, Yuping Wang, Chenxi Liu, Yang Zhou, Zhengzhong Tu
- **机构**：Texas A&M University / KAIST / University of Utah / University of Washington / University of Michigan
- **出处**：arXiv:2506.19283 (2025) · [论文](https://arxiv.org/abs/2506.19283)
- **官网**：[主链接](https://github.com/taco-group/AirV2X-Perception) ｜ [备用](https://huggingface.co/datasets/xiangbog/AirV2X-Perception)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：德州农工大学联合 KAIST、犹他大学等发布的空地协同车联网感知仿真数据集（AirV2X-Perception）：在 CARLA 与 AirSim 联合仿真中使用无人机作为固定路侧单元（RSU）的灵活替代或补充，场景覆盖城市、郊区与乡村，含晴、雨、雾、多云 4 类天气与白天、黄昏、夜晚 3 类光照，无人机可按悬停、巡逻、护航三种导航方式飞行。车辆配 64 线 LiDAR、6 路环视相机与 GNSS/IMU，路侧单元配 64 线 LiDAR 与 4 路相机，无人机配下视 64 线 LiDAR、1 路下视相机与 GNSS/IMU，飞行高度约 60–105 m。数据共 6.73 小时协同驾驶序列（约 12.1 万帧、196 万个标注目标），提供 3D 检测、跟踪、BEV 语义分割与深度估计标注及 OpenCOOD 风格基线；托管于 Hugging Face，另提供 mini batch 供快速调试。

#### 26. AnyVisLoc (2025-03)  ⚪
- **作者**：Yibin Ye, Xichao Teng, Shuo Chen, Zhang Li, Leqi Liu, Qifeng Yu, Tao Tan
- **机构**：National University of Defense Technology / Macao Polytechnic University
- **出处**：arXiv:2503.10692 · [论文](https://arxiv.org/abs/2503.10692)
- **官网**：[主链接](https://github.com/UAV-AVL/Benchmark)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：低空多视角条件下的无人机绝对视觉定位基准，含 1.8 万幅多场景多高度图像与 2.5D 参考图，并统一评测主流 AVL 方法。

#### 27. DrIFT (2025)  ⚪
- **作者**：Fardad Dadboud, Hamid Azad, Varun Mehta, Miodrag Bolic, Iraj Mantegh
- **机构**：University of Ottawa / NRC Canada
- **出处**：WACV 2025 · [论文](https://openaccess.thecvf.com/content/WACV2025/html/Dadboud_DrIFT_Autonomous_Drone_Dataset_with_Integrated_Real_and_Synthetic_Data_WACV_2025_paper.html)
- **官网**：[主链接](https://github.com/CARG-uOttawa/DrIFT)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：混合 —— 真实采集与仿真 / 合成增强并用
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：面向域漂移下视觉无人机检测的数据集，含 14 个域（视角/真实-合成/季节/恶劣天气），并提供背景分割图以支持按背景评估。

#### 28. DroneRFb-DIR (2025)  🔵
- **作者**：任俊宇, 俞宁宁, 周成伟, 史治国, 陈积明
- **机构**：浙江大学信息与电子工程学院 / 工业控制技术全国重点实验室
- **出处**：电子与信息学报 47(3): 573–581 (2025) · [论文](https://jeit.ac.cn/cn/article/doi/10.11999/JEIT240804)
- **官网**：[主链接](https://www.scidb.cn/detail?dataSetId=84cf9101e739402784b1396783881202)
- **CSI**：无 CSI
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：面向非合作无人机**个体识别**的射频数据集，含 6 种机型、每型 3 架不同个体及 1 类背景信号；2.4–2.48 GHz、80 MHz 采样，原始 I/Q 存储，共 4690 个片段（每片段 4 M 以上采样点），含个体编号与视距/非视距标注，并已划分训练/测试集。

#### 29. Great-MSD (2025-07)  🟢
- **作者**：Kongwu Huang, Shiyi Mu, Jun Jiang, Yuan Gao, Shugong Xu
- **机构**：Shanghai University / Xi'an Jiaotong-Liverpool University
- **出处**：arXiv:2507.08716（Great-X 平台） · [论文](https://arxiv.org/abs/2507.08716)
- **官网**：[主链接](https://github.com/hkw-xg/Great-MCD)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：基于 Great-X 平台（在 Unreal Engine 内重构 Sionna 射线追踪）生成的低空多模态通感一体化数据集，10 万样本同步 CSI、RGB、深度、雷达、LiDAR 与三维坐标/轨迹，并附基于 CSI 的无人机三维定位基线。

#### 30. LAE UAV (2025-04)  ⚪
- **作者**：Zhengru Fang, Zhenghao Liu, Jingjing Wang, Senkang Hu, et al., Yuguang Fang
- **机构**：City University of Hong Kong / Beihang University
- **出处**：arXiv:2504.18317 · [论文](https://arxiv.org/abs/2504.18317)
- **官网**：[主链接](https://github.com/fangzr/TOC-Edge-Aerial)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：面向低空经济中 GNSS 拒止城市环境的无人机视觉导航数据集，基于 CARLA 仿真，含 35.7 万帧对齐的 RGB/深度/语义多视角图像与精确位姿。

#### 31. LIPASE (2025)  🔵
- **作者**：Yifei Sun, Chao Yu, Yan Luo, Tony Xiao Han, Haisheng Tan, Rui Wang, Francis C. M. Lau
- **机构**：The University of Hong Kong / SUSTech / Huawei 等
- **出处**：IEEE OJ-COMS 6: 3779–3794 (2025) · [论文](https://doi.org/10.1109/OJCOMS.2025.3558430)
- **官网**：[主链接](https://github.com/yfsun0327/lipase-dataset)
- **CSI**：无 CSI
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：基于 LTE 下行信号与数字阵列的无人机被动雷达跟踪实测数据集，提供距离-多普勒图与 GPS 轨迹，面向被动雷达与 ISAC 研究。

#### 32. Lund UAV Audio (2025)  ⚪
- **作者**：Erik Tegler, Max Modig, Per Skarin, Kalle Åström, Magnus Oskarsson, Gabrielle Flood
- **机构**：Lund University / SAAB
- **出处**：CVPRW 2025 (Anti-UAV) · [论文](https://openaccess.thecvf.com/content/CVPR2025W/Anti-UAV/html/Tegler_Detection_and_Localization_of_Drones_and_UAVs_Using_Sound_and_CVPRW_2025_paper.html)
- **官网**：[主链接](https://vision.maths.lth.se/drone_sound/)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：隆德大学（数学科学中心）与 SAAB 联合发布的无人机声学探测数据集：12 元麦克风阵列配合 9 台固定相机（合计 280° 视场）与 PTZ 云台，在 Ljungbyhed 试验场用多种旋翼与固定翼无人机开展真实飞行实验，用到达方向（DOA）方法仅凭无人机自噪声即可定位至数百米，数据集含真实录音与无人机**真值位置**；约 17.7 GiB。

#### 33. MathWorks Radar Drone (2025-02)  ⚪
- **作者**：Zhongliang Guo, Samiur Rahman, Duncan Robertson
- **机构**：University of St Andrews
- **出处**：Zenodo (2025) · [论文](https://doi.org/10.5281/zenodo.15224887)
- **官网**：[主链接](https://doi.org/10.5281/zenodo.15224887)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：圣安德鲁斯大学与 MathWorks 发布的雷达无人机分类微多普勒训练集，约 10.9 TB，面向雷达无人机分类。

#### 34. NeoDrone (2025)  ⚪
- **作者**：NeoDrone 团队（北京市数据知识产权登记）
- **机构**：北京 · 低空智能系统
- **出处**：北京市数据知识产权登记 (2025) · [论文](https://webs.bjidex.com/sys-bsc-home/#/bscConsole/intellectualProperty/infoPublicity?action=1)
- **官网**：[主链接](https://github.com/playezio/NeoDrone)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：面向低空无人机视觉感知的近地观测数据集，含 15 万+ 图像、150 万+ 标注实例与 7176 对时空对齐的可见光-红外图像，附 15 项结构化元数据。

#### 35. Oryx (Drone Swarm Sounding) (2025-07)  🟡
- **作者**：Julia Beuster, Carsten Andrich, Sebastian Giehl, Marc Miranda, et al.
- **机构**：Technische Universität Ilmenau
- **出处**：arXiv:2507.12010 · [论文](https://arxiv.org/abs/2507.12010)
- **官网**：[主链接](https://doi.org/10.71758/refodat.60) ｜ [备用](https://ems-tu-ilmenau.github.io/dataset/multi-node-uav-sensing/)
- **CSI**：部分 CSI（实测信道测量，但未给完整 MIMO CSI）
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：伊尔梅瑙工业大学 Oryx 数据，配套 Drone Swarm Sounding 论文。公开多静态节点间的 SISO 复信道频响和位置记录，支持空空与空地链路分析。按公开数据格式计为部分 CSI。

#### 36. RFUAV (2025-03)  🔵
- **作者**：Rui Shi, Xiaodong Yu, Shengming Wang, Yijia Zhang, Lu Xu, Peng Pan, Chunlai Ma
- **机构**：Beijing University of Posts and Telecommunications 等
- **出处**：arXiv:2503.09033 · [论文](https://arxiv.org/abs/2503.09033)
- **官网**：[主链接](https://github.com/kitoweeknd/RFUAV)
- **CSI**：无 CSI
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：大规模射频无人机检测识别基准，约 1.3 TB 原始 I/Q，覆盖 37 种机型与多档 SNR，并附预处理与评测工具。

#### 37. SynthSoM (2025-05)  🟢
- **作者**：Xiang Cheng, Ziwei Huang, Yong Yu, Lu Bai, Mingran Sun, et al.
- **机构**：Peking University / Shandong University
- **出处**：Scientific Data 12:819 (2025) · [论文](https://doi.org/10.1038/s41597-025-05065-x)
- **官网**：[主链接](https://github.com/ZiweiHuang96/SynthSoM) ｜ [备用](https://figshare.com/s/3c0203236d3ae2eed872)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：面向机器联觉(SoM)的空地多链路协同合成数据集，含 5 个典型场景。

#### 38. TMRGBT-D2D (2025-10)  ⚪
- **作者**：Hexiang Hao, Yueping Peng, Zecong Ye, Baixuan Han, Wei Tang, Wenchao Kang, Xuekai Zhang, Qilong Li, Wenchao Liu
- **机构**：Engineering University of the Chinese People's Armed Police Force
- **出处**：Drones 9(10):694 (2025) · [论文](https://doi.org/10.3390/drones9100694)
- **官网**：[主链接](https://github.com/HexiangH/TMRGBT-D2D)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：仅预览 —— 只公开部分 / 预览子集，完整数据待发布
- **说明**：武警工程大学发布的空对空 RGB-热成像双模态检测数据集（TMRGBT-D2D）：由 DJI Mavic 3T 的广角可见光相机（1920×1080）与非制冷 VOx 长波红外相机（640×512，8–14 μm，NETD < 50 mK）并行采集 19 对视频、两模态各 21,312 帧，共 94,323 个标注框（RGB 55,086、红外 39,237），夜间场景占 38.8%，并覆盖静止/移动平台、正前视/俯视/仰视与天空、森林、建筑、工地、操场、道路六类背景。**其最具辨识度的特性是「时间同步、空间错位」**：两路视频同一时刻出发、帧率同为 30 fps，但因传感器视差与视场差异，目标在两模态中的位置与视角不同且随景深变化，常规单应性变换无法全局配准（只能对齐固定景深），因此作者对两个模态**分别独立标注**而非只标单模态。快速运动帧（相邻帧位移 > 10 像素）1,830 个；目标尺度极小，平均面积约占图像 0.02%，微小目标在可见光中占 80.4%。**当前 GitHub 仓库仅含 1 段样例序列（1 个 mp4 + 843 个 VOC xml，约 11 MB），README 标注待完整发布**，故记为「仅预览」。

#### 39. UAV-LowAlt-MOT (2025)  ⚪
- **作者**：Xin Wang
- **机构**：Xidian University
- **出处**：Science Data Bank / IEEE DataPort (2025) · [论文](https://doi.org/10.21227/2gt9-aa39)
- **官网**：[主链接](https://www.scidb.cn/en/detail?dataSetId=239a78b317464fb9943387df112a0345)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：低空无人机对地多目标检测与跟踪基准，含行人、车辆等地物目标的带框与身份标注图像与视频序列，突出小目标、遮挡与尺度变化等挑战。

#### 40. UAV-MM3D (2025-11)  ⚪
- **作者**：Longkun Zou, Jiale Wang, Rongqin Liang, Hai Wu, Ke Chen, Yaowei Wang
- **机构**：Pengcheng Laboratory / University of Southern California
- **出处**：arXiv:2511.22404 · [论文](https://arxiv.org/abs/2511.22404)
- **官网**：[主链接](https://github.com/zou-longkun/UAVMM3D)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：需注册 —— 需在托管平台注册（免费）账号后下载
- **说明**：鹏城实验室与南加州大学发布的 CARLA 合成低空三维感知基准（UAV-MM3D）：约 40 万帧同步数据，同时提供 RGB、红外、LiDAR、雷达与事件相机五种模态，覆盖晴、阴、雨、雾四类天气，面向低空目标检测与跟踪。数据经百度网盘分发、需登录后获取，完整数据包尚未逐项实测，故获取方式记为「需注册」。

#### 41. UAVScenes (2025)  ⚪
- **作者**：Sijie Wang, Siqi Li, Yawei Zhang, Shangshu Yu, Shenghai Yuan, et al., Lihua Xie, Wee Peng Tay
- **机构**：Nanyang Technological University / Shanghai Jiao Tong University 等
- **出处**：ICCV 2025 · [论文](https://arxiv.org/abs/2507.22412)
- **官网**：[主链接](https://github.com/sijieaaa/UAVScenes)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：基于 MARS-LVIG 扩展的大规模多模态无人机数据集，提供逐帧图像与 LiDAR 语义标注及精确 6-DoF 位姿，支持分割、深度估计、定位、场景识别与新视角合成等任务。

#### 42. V2U-COO (2025-03)  ⚪
- **作者**：Yuchao Wang, Zhirui Wang, Peirui Cheng, Pengju Tian, Ziyang Yuan, Jing Tian, Wensheng Wang, Liangjin Zhao
- **机构**：Aerospace Information Research Institute, Chinese Academy of Sciences
- **出处**：IEEE TGRS 2025 · [论文](https://doi.org/10.1109/TGRS.2025.3546669)
- **官网**：[主链接](https://github.com/wyccoo/uvcp)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：未发布 —— 官方标注即将发布，当前无法获取
- **说明**：中国科学院空天信息创新研究院发布的相机式车—无人机协同三维检测仿真数据集（V2U-COO），随 AVCPNet 框架一同提出，用于研究空地视角与高度差下的跨域特征对齐与协同深度估计：由 1 辆地面车与 2 架无人机按护航方式协同，无人机飞行高度 70 m 与 80 m，仅使用相机图像、无激光雷达，约 9.3K 帧。相关代码计划发布在 github.com/wyccoo/uvcp，仓库说明标注待全部文件整理完成后一并发布；截至 2026-12 数据集仍未公开，故获取方式记为「未发布」，文献中亦将其列为尚未公开的数据集。

#### 43. 16-Ch UAV Acoustic (2026-10)  ⚪
- **作者**：Huilong Wang, Peng Chen, Zhimin Chen, Yuye Liu
- **机构**：Southeast University / Shanghai Dianji University
- **出处**：Zenodo (2026)
- **官网**：[主链接](https://doi.org/10.5281/zenodo.23613504)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：东南大学发布的 16 通道平面十字麦克风阵列无人机被动声学监测数据集：以 SMD-CR16 阵列采集 200 段 DJI Flip 悬停、28 段现场背景与 45 段非无人机声音对照，合计 273 条记录、4,368 个 48 kHz/16 bit WAV 文件、7.221 小时；无人机子集覆盖 4 个方位、5–30 m 的 4 档高度与 5–70 m 的 6 档水平距离，含安静的户外与临路城市两类环境，并附麦克风坐标、记录级 JSON 元数据、数据划分与可复现的检测/方位分类基线（检测平衡准确率 0.917、四类方位分类 macro-F1 0.910）。

#### 44. 6GL-CLD26_v2 (2026-07)  🔵
- **作者**：Francesco Paolucci, Emilio Paolini, Massimo Satler, Michelangelo Guaitolini, Filippo Cugini, Andrea Sgambelluri
- **机构**：Consorzio Nazionale Interuniversitario per le Telecomunicazioni (CNIT) / Scuola Superiore Sant'Anna
- **出处**：Zenodo (2026) · [论文](https://doi.org/10.5281/zenodo.21240929)
- **官网**：[主链接](https://doi.org/10.5281/zenodo.21240929) ｜ [备用](https://zenodo.org/records/21240929)
- **CSI**：无 CSI
- **射频信号**：部分 —— 仅射频侧派生指标（KPI、RSRP、频谱统计等），无原始波形
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：欧盟 6G-LEADER 项目（CNIT 与比萨圣安娜高等学校主导）发布的跨层测量数据集 2026 年第 2 版（6GL-CLD26_v2，Zenodo 记录 21240929，2026-07-07 发布）。数据在室内 5G O-RAN 网络覆盖下由真实无人机执行飞行任务时采集，将无人机端遥测（位置、姿态、飞行状态）、无线接入网侧测量（O-RAN 指标）与应用层流量测量（含服务质量体验 QoE 指标）做统一时间同步，用于研究低空网联无人机的跨层性能关联、QoE 建模与 O-RAN 闭环控制。数据包为单个约 0.19 GB 的 zip 压缩包，CC BY 4.0 许可开放下载。**RAN 侧为指标类测量而非原始 I/Q 或 CSI，故射频仅记部分覆盖（rf=0.5），无线类型标为 RF KPI。**

#### 45. A2A-UAV (2026-11)  ⚪
- **作者**：Hongtao Liang, Yiyao Wan, Kezhi Zhu, Jiayi Zhang, Zequn Jiang, Ziyu Zhou, Jiahuan Ji, Fuhui Zhou, Qihui Wu
- **机构**：Nanjing University of Aeronautics and Astronautics (NUAA) / HKUST
- **出处**：arXiv:2611.21311 (2026) · [论文](https://arxiv.org/abs/2611.21311)
- **官网**：[主链接](https://github.com/lht-research/A2A-UAV)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：仅预览 —— 只公开部分 / 预览子集，完整数据待发布
- **说明**：南京航空航天大学联合香港科技大学发布的**空对空**反无人机多模态数据集：以无人机挂载 RGB-热成像云台、全景相机、频谱仪与毫米波雷达，在 3 个室外场地对 13 款商用机型的 15 架目标无人机昼夜采集，共 105,294 个时间对齐样本（210,588 幅 RGB/全景图像、209,539 个人工校核框），并给出按采集组分隔的训练/验证/测试划分。热成像与频谱图均为处理后显示产品，不含标定温度/功率；雷达点云无逐点目标身份。200 样本预览子集已公开，完整数据待论文接收后发布。

#### 46. A2G CIR + RT (Multi-band) (2026-11)  🟡
- **作者**：Qiuming Zhu, Nan Ming, Jianan Xie, Weidong Li, Junwei Bao, Kai Mao, et al.
- **机构**：Nanjing University of Aeronautics and Astronautics (NUAA)
- **出处**：Mendeley Data V1 (2026)
- **官网**：[主链接](https://doi.org/10.17632/pztzfz4vy4.1)
- **CSI**：部分 CSI（实测信道测量，但未给完整 MIMO CSI）
- **射频信号**：无
- **数据来源**：混合 —— 真实采集与仿真 / 合成增强并用
- **获取方式**：仅预览 —— 只公开部分 / 预览子集，完整数据待发布
- **说明**：南京航空航天大学朱秋明团队发布的空地 CIR 实测与射线追踪对照数据集：标称覆盖城市（Urban）、郊区（Suburban）、农田（Farmland）与水域（Over-water）四类场景，频段 1.4/3.2/4.9 GHz，飞行高度 25/50/100 m，带宽 50 MHz，同时给出实测 CIR 与射线追踪结果，便于比较数字孪生与真实传播的偏差。**需注意当前公开文件只含 100 m 高度下 1.4 GHz 与 3.2 GHz 两档**（每个 `.xlsx` 按场景分文件，单文件 33–269 MB），4.9 GHz 与 25/50 m 两档尚未随数据发布，故获取方式记为「仅预览」。V1 于 2026-11-16 发布，CC BY 4.0。

#### 47. AERPAW AADM (2026-03)  🔵
- **作者**：Md Sharif Hossen, Cole Dickerson, Ozgur Ozdemir, Mihail Sichitiu, Ismail Guvenc
- **机构**：North Carolina State University
- **出处**：Dryad V4 (2026)
- **官网**：[主链接](https://doi.org/10.5061/dryad.7d7wm3898)
- **CSI**：无 CSI
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：混合 —— 真实采集与仿真 / 合成增强并用
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：北卡州立大学 AERPAW 团队发布的自主空中数据中继（AADM，Autonomous Aerial Data Mule）竞赛多模态无线测量集：单包 7.7 GB，含比赛所用的 USRP 测量、无人机遥测、Keysight 射频传感器的位置估计、LoRa 接收机链路质量与 Fortem 雷达测量，同时覆盖第一阶段数字孪生环境与第二阶段室外试验场的最终试飞。任务设定为一架自主无人机充当数据中继，在多基站之间规划航迹与接入决策以在限定时间内最大化下载量，故数据天然带有**多小区关联、调度与空地传播**的标注价值，也可用于数字孪生到真实世界的迁移研究。该集有独立 Dryad DOI（2026-03-12 发布，V4），可视作 AERPAW 体系下的独立子集引用。

#### 48. AGI-Coop (2026-12)  ⚪
- **作者**：Tianheng Zhu, Yumeng Bai, Zhenhao Wang, et al.
- **机构**：Purdue University
- **出处**：arXiv:2612.06581 (2026) · [论文](https://arxiv.org/abs/2612.06581)
- **官网**：[主链接](https://purr.purdue.edu/projects/cooperativepercep) ｜ [备用](https://arxiv.org/abs/2612.06581)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：仅预览 —— 只公开部分 / 预览子集，完整数据待发布
- **说明**：普渡大学发布的真实空—地—基础设施协同感知数据集（AGI-Coop）：在信号控制十字路口同时部署 2 辆智能车、1 个路侧单元与 2 架无人机，无人机分悬停（约 122 m）与护航（约 70 m）两种模式从俯视视角补充地面盲区。共 5.4 万帧同步多智能体数据、367 万个标注 3D 框，其中地面三方采集 16.3 万次 LiDAR 扫描、无人机提供 8.4 万张图像，并含雷达模态；用摄影测量对齐流水线把无人机影像注册到与地面传感器共享的度量坐标系，给出 V2V/V2I/V2U/V2I2U 多种协同配置的检测基线。**当前仅样本数据集公开，完整数据与代码声明待论文发表后发布**，故获取方式记为「仅预览」。

#### 49. ARM-Omni (FARM) (2026-05)  🔵
- **作者**：Shijian Gao, Jiahui Liang, Yifeng Yuan, Wenlihan Lu, Guobin Shen, Liuqing Yang
- **机构**：The Hong Kong University of Science and Technology (Guangzhou)
- **出处**：arXiv:2604.17362 (2026) · [论文](https://arxiv.org/abs/2604.17362)
- **官网**：[主链接](https://huggingface.co/datasets/jliang097/FARM_training_test)
- **CSI**：无 CSI
- **射频信号**：部分 —— 仅射频侧派生指标（KPI、RSRP、频谱统计等），无原始波形
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：香港科技大学（广州）发布的 ARM-Omni 空中无线电地图（ARM）数据集，配套 FARM 基础模型（arXiv:2604.17362）。用 Sionna RT 射线追踪在 130 个 OpenStreetMap 城市街区（各 1 km²、1 m 分辨率高程）上生成，覆盖 7 个载频（2.1/2.6/3.3/3.5/4.9/5.9/7.1 GHz）、4 种天线方向图（各向同性及 30°/60°/120° 波束）与每站 3 个随机偏航角，接收机高度 5–150 m 共 30 层（5 m 步长），完整版约 2640 万张图。Hugging Face 已开放 D1–D10 训练与域内评测、P1/F1/A1 零样本评测共 13 组、128 个场景的 ARM 子集，每场景以 `.tar.gz` 打包，解包为 `1×30×512×512` 的 `.npy` 张量并附发射机位置表，MIT 许可；完整 ARM-Omni 计划后续发布。**数据为仿真生成的 RSS/路径损耗场，属传播 KPI 格网而非原始 I/Q 或 CSI**，故射频信号记为部分覆盖、CSI 记为缺失。

#### 50. ATA (2026-06)  ⚪
- **作者**：Wenchao Kang, Xuekai Zhang, Yueping Peng, Wei Tang, Qilong Li, Hexiang Hao, Kang Liu, Qinghe Chen
- **机构**：Engineering University of the Chinese People's Armed Police Force
- **出处**：Drones 10(6):429 (2026) · [论文](https://doi.org/10.3390/drones10060429)
- **官网**：[主链接](https://github.com/kkbushi/ATA)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：未发布 —— 官方标注即将发布，当前无法获取
- **说明**：武警工程大学信息工程学院发布的空空反无人机微小目标视觉-语言跟踪基准（ATA：Air-to-Air）：50 段真实飞行视频序列合计 38,094 帧，统一 1920×1080、30 fps、总时长约 21 分钟，训练集 40 段（uav-m1~m22、uav-s1~s18）、测试集 10 段；每序列提供逐帧边界框（`groundtruth.txt`）与视频级英文描述（`language.txt`），支持纯框（BBox-only）与语言辅助两种任务设定。目标平均仅占画面 0.03%，呈现显著的微小目标特性，并覆盖双动态扰动（跟踪平台与目标同时运动）、复杂背景切换与同类无人机干扰三类难点；论文另评测 8 个代表性跟踪器并验证相邻帧时序增强模块 AFTE。**截至 2026-11 其 GitHub 仓库仅有说明页，明确标注待数据整理完成后发布，故获取方式记为「未发布」**，引用前需先核仓库状态。

#### 51. CPD-UAV (2026-06)  ⚪
- **作者**：Xuekai Zhang, Wenchao Kang, Yueping Peng, Wei Tang, Qilong Li, Hexiang Hao, Liming Hou, Xin Ying
- **机构**：Engineering University of the Chinese People's Armed Police Force
- **出处**：Drones 10(6):447 (2026) · [论文](https://doi.org/10.3390/drones10060447)
- **官网**：[主链接](https://github.com/18510004596/CPD-UAV)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：需申请 —— 需邮件 / 表单申请，授权后获取
- **说明**：武警工程大学发布的无人机视角「与环境视觉融合人员」检测基准（CPD-UAV，Wilderness Search and Rescue 场景）：以 DJI Mavic 3T 在 20–80 m 高度、变化斜视角下模拟搜救扫描航迹采集 15 段视频，每 10 帧抽 1 帧并统一到 1920×1080，共 1,061 张图像（野外实拍 929 张 + 网络补充 132 张），按 848/106/107 划分训练、验证、测试。地形背景为丛林 46%、草地 42%、雪地 6.5%、沙漠 5.5%（雪地与沙漠为网络补充图像，用于抑制绿/棕色调先验）；目标是身着低对比度户外装备、采取蹲伏或藏于枝叶下姿态的人员，属**人工伪装**而非自然生物伪装，传统 COD 数据集存在明显域偏移。**标注为像素级二值掩码**（ISAT + Segment Anything 半自动标注后人工精修，抽检 30 张平均 IoU 90.89%），不是检测框；目标面积绝大多数 < 2.5%，呈长尾分布。**仅公开部分**：GitHub 仓库只放 31 对图像-掩码样例，完整 1,061 张需向通讯作者提交正式申请并逐案审批，限人道主义非商业研究用途（论文附 DURC 双重用途声明，故限制完整数据访问）。作者自述当前缺少雾、雨、极端低光与季节变化。

#### 52. CageDroneRF (2026-01)  🔵
- **作者**：Mohammad Rostami, Atik Faysal, Hongtao Xia, Hadi Kasasbeh, Ziang Gao, Huaxia Wang
- **机构**：Rowan University
- **出处**：arXiv:2601.03302 · [论文](https://arxiv.org/abs/2601.03302)
- **官网**：[主链接](https://arxiv.org/abs/2601.03302)
- **CSI**：无 CSI
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：混合 —— 真实采集与仿真 / 合成增强并用
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：由真实采集与系统化合成增强（SNR 控制、干扰注入、频移）构成的射频无人机检测识别基准，覆盖大量当代机型，支持分类、开集识别与检测。

#### 53. Cooperative Monostatic/Bistatic UAV ISAC (2026-08)  🟡
- **作者**：Nan Ming, Hanwen Xu, Kai Mao, Hanpeng Li, Mingqi Guo, Xiaomin Chen, Qiuming Zhu
- **机构**：NUAA / Queen’s University Belfast
- **出处**：Sensors 26(16):5015 · [论文](https://doi.org/10.3390/s26165015)
- **官网**：[主链接](https://www.mdpi.com/1424-8220/26/16/5015#data-availability)
- **CSI**：部分 CSI（实测信道测量，但未给完整 MIMO CSI）
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：需申请 —— 需邮件 / 表单申请，授权后获取
- **说明**：南京航空航天大学与贝尔法斯特女王大学联合发布的协同 ISAC 实测数据集：在同一低空城市场景中同时开展机载单站与空地双站探测，主要交付结果为 CIR 与功率时延谱（PDP）。数据须向通讯作者申请，原始 I/Q 的交付范围官方未明确说明，故获取方式记为「需申请」。

#### 54. Cross-layer UAV 6G (2026-07)  🔵
- **作者**：Francesco Paolucci, Emilio Paolini, Massimo Satler, et al.
- **机构**：CNIT / Scuola Superiore Sant'Anna
- **出处**：Zenodo (2026) · [论文](https://doi.org/10.5281/zenodo.21468734)
- **官网**：[主链接](https://zenodo.org/records/21468734)
- **CSI**：无 CSI
- **射频信号**：部分 —— 仅射频侧派生指标（KPI、RSRP、频谱统计等），无原始波形
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：5G 测试床中以无人机为移动终端采集的跨层数据集，同步 UAV 移动性测量、O-RAN 分离式 DU/CU/UE 无线指标与应用层（合成流量、视频流）性能指标。

#### 55. DRFF-R2 (2026-02)  🔵
- **作者**：Haolin Zheng, Ning Gao, Zhenghang Zhu, Zhijun Huang, Shi Jin, Michail Matthaiou
- **机构**：Southeast University / Queen's University Belfast
- **出处**：Scientific Data (2026) · [论文](https://doi.org/10.1038/s41597-026-08490-8)
- **官网**：[主链接](https://www.scidb.cn/detail?dataSetId=b8a16448c1284fd1be1ded9ccc45be20) ｜ [备用](https://doi.org/10.57760/sciencedb.36815)
- **CSI**：无 CSI
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：东南大学联合贝尔法斯特女王大学发布的多场景无人机射频数据集（DRFF-R2），对应论文《A Multi-Scenario UAV RF Dataset with Real-World Acquisition and Signal Processing Benchmarking》（Scientific Data，2026-10-22 在线，arXiv:2603.00106）。团队搭建统一采集平台（UHD 软件无线电 + 移动工作站），在硬件配置与环境一致的前提下收录 26 架商用消费级无人机、8 款 DJI 机型（Mini 5 Pro、Mini 4 Pro、Mini 3 Pro、Mavic 3、Mavic 3C、Mavic Air 3S、Mavic Air 2S、Mavic Air 2），覆盖多种飞行状态（巡航、起飞、爬升、下降、降落、悬停）、高度、速度、采集日期、室内外环境与接收机配置，频段为 2.4 GHz 与 5.8 GHz。数据集按场景组织为七个子集，分别面向单机多飞行状态、多机同频混叠（多源信号分离）、双频跳频、跨日/跨接收机域迁移以及 Wi-Fi 共存干扰等任务，每个文件以自解释命名并内嵌标注元数据。数据托管于中国科技云 ScienceDB（DOI:10.57760/sciencedb.36815，CSTR:31253.11.sciencedb.36815），共 736 个文件、374.33 GB，CC BY 4.0 许可，采集脚本一并公开。**收录的是原始 I/Q 录音（射频采集），不含信道估计，故 csi 记 0、rf 记 1。**

#### 56. DroneRFc-MM (2026)  🔵
- **作者**：虞涛菘, 杨倩倩, 胡卓, 李明锴, 吴嘉俊, 苏煜繁, 潘俊宇, 史治国, 陈积明
- **机构**：浙江大学全省空域感知与自主无人系统重点实验室
- **出处**：电子与信息学报（网络优先出版, 2026） · [论文](https://jeit.ac.cn/cn/article/doi/10.11999/JEIT260889)
- **官网**：[主链接](https://www.scidb.cn/detail?dataSetId=0af05173ce5d45528ebd707d67f3d641)
- **CSI**：无 CSI
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：城市低空场景下**六类传感器同步采集**的反无人机多模态数据集——云台相机、广角相机、射频天线（USRP-2955 + VERT2450，2.45 GHz）、激光雷达（RoboSense EM4）、毫米波雷达（Arbe Phoenix，77–81 GHz）与传声器阵列；覆盖 6 种消费级 DJI 机型，飞行数据总时长超 30 分钟，含机型、三维位置、姿态与速度细粒度标注，并附样本处理代码。

#### 57. FR3 UxNB CKM (2026-08)  🔵
- **作者**：Guillem Moreno-Garcia, Sergi Abadal, Evgenii Vinogradov
- **机构**：KU Leuven / Universitat Politècnica de Catalunya (UPC)
- **出处**：Zenodo V1 (2026)
- **官网**：[主链接](https://doi.org/10.5281/zenodo.21839568)
- **CSI**：无 CSI
- **射频信号**：部分 —— 仅射频侧派生指标（KPI、RSRP、频谱统计等），无原始波形
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：鲁汶大学与加泰罗尼亚理工大学发布的 FR3 频段无人机基站信道知识图谱（CKM）：面向 7.125 GHz UxNB 部署的信道建模与环境感知，用高精度射线追踪结合三维建筑数据库（弥补 OpenStreetMap 高度信息缺失）生成 16,180 个样本，覆盖全球 66 座城市的 3,236 个城市布局。每个样本是 513×513 格网，逐格记录建筑几何、视距状态、衰减、时延扩展、角度扩展及可变发射机高度，用于零样本空间泛化与信道知识预测。数据为单个 2.7 GB 的 `.h5` 文件，CC BY 4.0 开放下载；**提供的是传播 KPI 格网而非原始 I/Q 或完整 CSI**，故射频信号记为部分覆盖、CSI 记为缺失。配套论文《Channel Knowledge Maps for FR3 UAV Base Stations》截至 2026-12 仍在审稿中，暂无正式发表出处。

#### 58. FlyAwareV2 (2026-03)  ⚪
- **作者**：Francesco Barbato, Matteo Caligiuri, Pietro Zanuttigh
- **机构**：University of Padova
- **出处**：Signal Processing: Image Communication (2026) · [论文](https://doi.org/10.1016/j.image.2026.117483)
- **官网**：[主链接](https://medialab.dei.unipd.it/paper_data/FlyAwareV2)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：混合 —— 真实采集与仿真 / 合成增强并用
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：面向城市场景理解的多模态跨域无人机数据集，融合真实与合成影像，提供 RGB/深度/语义标注与天气、昼夜变化。合成样本的深度由 CARLA/UE 渲染引擎的 3D 几何直接导出；真实样本（训练集取自 VisDrone、测试集取自 UAVid）原本无深度标注，改用 **Marigold 单目深度估计**生成，因此真实部分深度为**估计值而非传感器实测**，且统一逐样本归一化到 [0,1] 后绝对尺度已被去除。

#### 59. Griffin (2026-03)  ⚪
- **作者**：Jiahao Wang, Xiangyu Cao, Jiaru Zhong, Yuner Zhang, Zeyu Han, Haibao Yu, Chuang Zhang, Lei He, Shaobing Xu, Jianqiang Wang
- **机构**：Tsinghua University / The Hong Kong Polytechnic University / University of Pennsylvania / The University of Hong Kong
- **出处**：AAAI 2026 · [论文](https://arxiv.org/abs/2503.06983)
- **官网**：[主链接](https://github.com/wang-jh18-SVM/Griffin) ｜ [备用](https://huggingface.co/datasets/wjh-svm/Griffin)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：清华大学联合香港理工大学、宾夕法尼亚大学与香港大学发布的空地协同检测与跟踪数据集（Griffin）：用 CARLA 与 AirSim 联合仿真生成 250 余段动态场景，地面车辆配备 4 台相机与 1 台 80 线 LiDAR，无人机配备 5 台相机（无 LiDAR），巡航高度覆盖 20–60 m（25/40/55 m 固定档与 20–60 m 随机档），并模拟真实无人机姿态动力学与抗风微调。数据涵盖晴、雨、雾与正午、日落、夜晚及多档风速，共 37.7K 帧、约 34 万张图像、91.5 万个 3D 标注，带跟踪 ID 与逐目标遮挡可见率标注；配套统一基准框架与 AGILE 实例级融合基线，并提供通信延迟、丢包与定位误差的鲁棒性评测协议。数据经百度网盘与 Hugging Face 开放，代码采用 MIT 许可。

#### 60. ITU-ARIS Acoustic (2026-09)  ⚪
- **作者**：İhsan Mert Muhacıroğlu, Tayfun Akgül
- **机构**：Istanbul Technical University (ARIS Lab)
- **出处**：IEEE SIU 2026 / Zenodo · [论文](https://doi.org/10.1109/SIU71813.2026.11636719)
- **官网**：[主链接](https://zenodo.org/records/22682339)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：户外无人机声学探测数据集，单次连续采集约 3.12 小时，切分为 5491 段 1 秒音频（无人机 4491 / 背景 1000），并附防泄漏的分组与划分协议。

#### 61. LACN-Dataset (2026-04)  🔵
- **作者**：Boqun Huang, Yancheng Wang, Wei Guo, Zhaojie Guo, Di Wu, Ran Li, Dayang Liu, Wanshun Lan, Chuan Huang, Shuguang Cui
- **机构**：UESTC / CUHK-Shenzhen / HKUST / China Mobile
- **出处**：arXiv:2604.17781 · [论文](https://arxiv.org/abs/2604.17781)
- **官网**：[主链接](https://github.com/ycw671/LACN-Dataset/tree/main/dataset)
- **CSI**：无 CSI
- **射频信号**：部分 —— 仅射频侧派生指标（KPI、RSRP、频谱统计等），无原始波形
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：电子科技大学与香港中文大学（深圳）、香港科技大学、中国移动等联合发布的 5G NR 低空覆盖实测数据集：在约 75、230、400、500 m 四档飞行高度上采集基站配置优化前后的配对 RSRP、SINR 与位置记录。配对结构使其可直接用于覆盖增益的前后对比与低空网络部署参数调优；射频侧交付的是派生指标（KPI、RSRP 等）而非原始波形，故 `射频信号` 记为部分支持。

#### 62. LIVE-RIS (2026-09)  🟡
- **作者**：David Müller, Kevin Weinberger, Aydin Sezgin, Martin Mönnigmann
- **机构**：Ruhr University Bochum
- **出处**：Zenodo / arXiv:2609.34993 · [论文](https://arxiv.org/abs/2609.34993)
- **官网**：[主链接](https://zenodo.org/records/23011126)
- **CSI**：部分 CSI（实测信道测量，但未给完整 MIMO CSI）
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：鲁尔波鸿大学发布的室内无人机挂载可重构智能表面（RIS）飞行实测数据集：用矢量网络分析仪测得 S21 信道传递函数，配套 RIS 配置、状态估计与位置真值，Zenodo 提供约 19.7 MB 下载包。面向上机载 RIS 的信道建模与波束控制验证，属实测信道测量但未给完整 MIMO CSI，故信道级数据记为「部分 CSI」。

#### 63. MultiFly (2026-10)  ⚪
- **作者**：Markus Gross, Andreas Greiner, Taehyoung Kim, Sivasubiramaniam Subbiah, Tomaž Cotič, Conrad Christoph, Oussema Dhaouadi, Simon Zieher, Surya Kumar, Gordon Elger, Henri Meeß, Olaf Wysocki, Paul Spannaus, Daniel Cremers
- **机构**：Fraunhofer IVI / TU Munich / University of Cambridge / TH Ingolstadt
- **出处**：arXiv:2610.10359 (2026) · [论文](https://arxiv.org/abs/2610.10359)
- **官网**：[主链接](https://markus-42.github.io/multifly/) ｜ [备用](https://github.com/Markus-42/MultiFly)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：未发布 —— 官方标注即将发布，当前无法获取
- **说明**：弗劳恩霍夫 IVI 联合慕尼黑工业大学、剑桥大学与因戈尔施塔特应用技术大学发布的真实低空多模态感知数据集：仅人工标注 115 帧 RGB，即借助共享三维几何把标签迁移到其余 RGB、热成像图像以及 8.4 亿个 LiDAR 点与 340 万个雷达点，得到 4 个郊区场景、2 档飞行高度、15 类语义的 17,272 个同步样本，跨模态标注与留出人工标注平均一致率 89.93%；另附标定与 GNSS-RTK/IMU 数据。**截至 2026-11 数据与代码仍标注为即将发布**，仓库目前仅有项目页与示意图。

#### 64. Multimodal-NF (2026-03)  🟢
- **作者**：Mengyuan Li, Qianfan Lu, Jiachen Tian, Hongjun Hu, Yu Han, Xiao Li, Chao-Kai Wen, Shi Jin
- **机构**：Southeast University
- **出处**：arXiv:2603.28280 · [论文](https://arxiv.org/abs/2603.28280)
- **官网**：[主链接](https://lmyxxn.github.io/6GXLMIMODatasets/)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：面向近场低空 XL-MIMO 的无线数据集，同步近场 CSI 与 RGB/LiDAR/GPS 多模态数据。

#### 65. OPV2V-Air (2026-03)  ⚪
- **作者**：Xianke Wu, Xinyi Li, Minxue Li, Jian Di, Guiyang Luo, Yonglin Tian
- **机构**：Beijing University of Posts and Telecommunications / Shanxi Datong University / University of Science and Technology of China / Institute of Automation, Chinese Academy of Sciences
- **出处**：arXiv:2603.13919 (2026) · [论文](https://arxiv.org/abs/2603.13919)
- **官网**：[主链接](https://huggingface.co/datasets/Flying-Intelligence/OPV2V-Air) ｜ [备用](https://arxiv.org/abs/2603.13919)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：北京邮电大学联合山西大同大学、中国科学技术大学与中国科学院自动化研究所发布的空地协同 3D 车辆检测仿真基准（OPV2V-Air）：在 OPV2V 驾驶场景基础上加入同步无人机观测，用改进 OpenCDA 流程在 CARLA 0.9.12 的 8 张城镇地图重放 68 个场景（训练 43 / 验证 9 / 测试 16），合计 10,280 帧、35,313 个无人机视角与 89.1 万个航拍视角车辆 3D 框，车辆与无人机观测共享同一世界坐标系，标称 10 Hz。地面车配 4 路 RGB + 4 路深度相机与 64 线 LiDAR，无人机配 1 路下视 RGB + 深度相机与 32 线 LiDAR（视场 −90° 至 −30°），标称高度为配对车辆上方 50 m，另提供鸟瞰可见性图与逐帧元数据。随论文《OpenCOOD-Air》（arXiv:2603.13919v1，v2 更名为《AGuide: Guiding Air-Ground Feature Adaptation with Flow Matching》）发布，采用 AFL-3.0 许可。

#### 66. PML-CellularEye (2026-05)  🟡
- **作者**：Ziguo Zhong, Yongming Huang, Huazhou Hou, Fanfei Xu, Haisheng Feng, Shengheng Liu, Xiaohu You
- **机构**：Purple Mountain Laboratories / Southeast University
- **出处**：Science China Information Sciences 69(6):167301 (2026) · [论文](https://doi.org/10.1007/s11432-026-4923-1)
- **官网**：[主链接](https://ffxu1024.github.io/CellularEye/) ｜ [备用](https://github.com/ffxu1024/CellularEye)
- **CSI**：部分 CSI（实测信道测量，但未给完整 MIMO CSI）
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：基于商用 5G/5G-A 基站设备的实测多模态数据集，含 IQ、可见光/红外视频与气象数据。CSI 以距离域形式随 I/Q 归档，用官方工具包做一次 FFT 即还原为子载波×慢时间的复数 CSI；但采集按 30 波束分时扫描、每波束单 OFDM 符号单接收通道，不含 MIMO 天线对维度，故记为部分 CSI。数据托管于 ScienceDB（DOI: 10.57760/sciencedb.018bv，约 2.7 TB，CC BY-NC 4.0），工具包与格式说明见官网与备用链接。

#### 67. SkyEV (2026-07)  ⚪
- **作者**：Jakub Mandula, Sebastian Heusinger, Julian Moosmann, Christian Vogt, Michele Magno
- **机构**：ETH Zurich
- **出处**：arXiv:2607.18747 · [论文](https://arxiv.org/abs/2607.18747)
- **官网**：[主链接](https://arxiv.org/abs/2607.18747)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：面向反无人机检测与跟踪的 RGB-事件相机同步数据集，采集未压缩、高同步的双模态数据，覆盖相机自运动、小目标尺度等真实挑战。

#### 68. TSMS-Drone (2026-03)  🔵
- **作者**：Seung-Kyu Han, Young-Ho Jung
- **机构**：Korea Aerospace University
- **出处**：Scientific Data 13:407 (2026) · [论文](https://doi.org/10.1038/s41597-026-06802-6)
- **官网**：[主链接](https://doi.org/10.25452/figshare.plus.30027313)
- **CSI**：无 CSI
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：韩国航空大学（Korea Aerospace University）发布的时间同步多传感器无人机数据集：将 24 GHz FMCW 雷达（Analog Devices Eval-TinyRad）、2.495 GHz CW 雷达与 2.4 GHz 射频接收机（均为 ADALM-Pluto SDR 平台）物理共址安装，由单一 MATLAB 主循环控制三路并行采集，靠结构化文件名 `Model_Distance_Index.mat` 保证跨传感器对齐，未使用 GPS/PPS 硬件触发。目标含 DJI Inspire 2、Mavic 2 Pro、Phantom 4 Pro、Matrice 30 四款机型与一个四面角反射器参照物，悬停高度 1.5 m，距离 2–30 m 每 2 m 一档共 15 个距离点，每个条件重复 500 次（分 5 个 100 次子集交替采集机型以防过拟合）。FMCW 侧输出预处理后的距离-多普勒图（161×4096）并附少量原始 ADC 样本与重建代码，CW 与 RF 侧保留原始复 I/Q（分别为 16,384 与 262,144 样本）。数据约 2026-03 发布于 Figshare（CC BY 4.0），附 MATLAB 加载/预处理/融合与 GoogLeNet 分类基线代码。**与 DroneRF 系列、LSS-FMCWR 的关键区别在于跨传感器的时间同步采集**，可直接用于雷达-射频融合检测。

#### 69. TalTech UAV 5G mmWave (2026)  🔵
- **作者**：Junaid Sajid, Marika Kulmar, Lauri Anton, Margus Rohtla, Priit Roosipuu, Ivo Müürsepp, Muhammad Mahtab Alam
- **机构**：Tallinn University of Technology / University of Essex
- **出处**：TalTech Data Repository V1
- **官网**：[主链接](https://data.taltech.ee/records/p1hk3-ve652)
- **CSI**：无 CSI
- **射频信号**：部分 —— 仅射频侧派生指标（KPI、RSRP、频谱统计等），无原始波形
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：需申请 —— 需邮件 / 表单申请，授权后获取
- **说明**：塔林理工大学与埃塞克斯大学发布的 5G NR n258（26 GHz）毫米波波束实测数据集：记录空中无人机、地面与屋顶三类采集点的坐标、SSB 波束索引、RSSI、RSRP、SINR 与 RSRQ。记录元数据公开，但文件本身受限、需登录并获得查看权限，故获取方式记为「需申请」。低空仅为三类采集点之一，故 `低空` 记为 0.5。

#### 70. TriCross-D2D (2026-06)  ⚪
- **作者**：Wei Tang, Qilong Li, Yueping Peng, Hexiang Hao, Wenchao Kang, Xuekai Zhang, Liming Hou, Hongyan Lu
- **机构**：Engineering University of the Chinese People's Armed Police Force
- **出处**：Drones 10(6):459 (2026) · [论文](https://doi.org/10.3390/drones10060459)
- **官网**：[主链接](https://github.com/vv0930/TriCross-D2D)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：仅预览 —— 只公开部分 / 预览子集，完整数据待发布
- **说明**：武警工程大学信息工程学院发布的可跨场景、跨视角、跨天气迁移的空对空无人机检测基准（TriCross-D2D）：由 DJI Mavic 3T 在单一有限区域内对 DJI Avata 2、Mini 3 Pro、Mini 4 Pro 三型消费级目标机采集，13 段 RGB 视频共 23,403 帧，按间隔抽帧得到 7,045 张基准图像（`Source_train` 4,045、`Target_train` 2,000、`Target_val` 1,000），合计 9,771 个单类 UAV 水平框实例。三重域偏移由 4 类背景语境（操场、树林、建筑、工地）× 3 类视角（低角度、平视、鸟瞰）× 2 类天气（晴天实拍、基于大气散射模型合成的雾）耦合而成，按视频片段级划分以避免帧级泄漏，支持仅用源域标签的 UDA 与使用部分目标域标签的 SSDA 两种协议；作者的单因子实验显示**视角变化带来的域间差距最大**。极小/微小/小目标合计占 73.8%，双标注一致性平均 IoU > 0.75。**当前 GitHub 仓库仅含 32 对图像-标注样例（约 17 MB），README 明确标注待完整发布**，故获取方式记为「仅预览」；另有 115 网盘镜像（论文给出访问密码）。

#### 71. UAV Wireless MM-Bench (2026-03)  ⚪
- **作者**：Najmeh Alibabaie, Antonello Calabrò, Eda Marchetti
- **机构**：CNR-ISTI (Italy)
- **出处**：Drones 10(4):244 (2026) · [论文](https://doi.org/10.3390/drones10040244)
- **官网**：[主链接](https://doi.org/10.5281/zenodo.17486134)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：意大利国家研究委员会 ISTI 发布的无人机无线通信多模态仿真基准：用 Wireless InSite X3D 射线追踪在 11 个乡村/郊区/城市区域（美国田纳西、加州 Palo Alto、意大利比萨西区、韩国首尔、曼哈顿等）生成 2/3.5/28 GHz 三个频段的信道数据，覆盖静态与移动场景及 G2A/A2G/A2A 三类链路。每个场景输出五类 CSV——空中节点与地面节点空间元数据、链路级统计（多径数、接收功率、平均 ToA、时延扩展、LOS/NLOS/Blocked 状态）、路径级参数（各多径功率、相位、精确 ToA、到达/离开方位角与俯仰角、交互编码）与射线交互序列，另附 GeoJSON/STL/OBJ/DXF 多格式三维环境几何。**该数据集完全基于仿真（作者自述 "entirely simulation-based"），不含原始 CSI、CIR 或任何实测波形**，提供的是几何感知的传播描述符；天线为 0 dBi 全向基线，无波束赋形与极化维度。数据托管于 Zenodo（CC BY 4.0），无需商业仿真软件即可读取。

#### 72. UAV-5G CSI (DFKI) (2026-11)  🟡
- **作者**：Qiuheng Zhou, Sergiy Melnyk, Hans D. Schotten, Robert Vilter, Nick Stuckert
- **机构**：DFKI GmbH / RPTU Kaiserslautern-Landau / TH Wildau
- **出处**：IEEE VTC2026-Spring (2026) · [论文](https://arxiv.org/abs/2611.16644)
- **官网**：[主链接](https://git-in.dfki.de/Greatqz/uav-csi) ｜ [备用](https://arxiv.org/abs/2611.16644)
- **CSI**：部分 CSI（实测信道测量，但未给完整 MIMO CSI）
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：需注册 —— 需在托管平台注册（免费）账号后下载
- **说明**：德国人工智能研究中心（DFKI）智能网络组联合凯撒斯劳滕-兰道大学与维尔德豪应用技术大学发布的无人机—地面 5G 信道实测数据集：基于 OpenAirInterface 与商用 USRP 搭建可编程独立组网，直接从 gNB 的 SRS 信道估计器取出**复数值信道频响（CFR）**，并与飞行遥测逐帧对齐，而非依靠商业终端的黑盒上报。采集在德国 Schönhagen 机场进行，7 组航线覆盖 40/50/60 m 三档高度、5/10/15 m/s 三档最大速度，累计约 100 分钟飞行、60 万+ 个宽带信道时频快照，采样率 100 或 200 Hz、GPS 1 Hz。论文据此发现商用 SDR 的硬件相位噪声会主导可观测谱脊、使主导多普勒峰偏离理想运动学轨迹，并以此实测数据评测 CSI 预测模型。**数据提供复数值信道频响但未明确给出完整 MIMO 天线对维度，故按全站口径记为「部分 CSI」**；托管于 DFKI 内网 GitLab（git-in.dfki.de），注册后仍需管理员审批，故获取方式记为「需注册」。论文标注为 VTC2026-Spring 接收版本。

#### 73. UAV-CUFAS (2026-11)  ⚪
- **作者**：Vesal Ahsani, Homayoun Najjaran, Afzal Suleman
- **机构**：University of Victoria (CfAR)
- **出处**：Zenodo V1 (2026)
- **官网**：[主链接](https://doi.org/10.5281/zenodo.23956461)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：加拿大维多利亚大学发布的嵌入式反无人机（C-UAS）检测数据集：39 段原始 4K（3840×2160）60 fps 飞行视频，合计 512,143 帧、约 142 分钟，覆盖多旋翼、固定翼与 FPV 机型，含空对空与地对空观测、静止与运动相机、单目标与多目标、追逐/平移/穿越等场景。从 17,106 张按 2 fps 采样的图像中经检测器辅助标注、人工复核与 CVAT 质检保留 13,104 张（训练 6,620/验证 2,906/测试 3,578），以单类 `drone` 的 YOLO 格式提供，另含负背景样本与划分配置。面向嵌入式平台的小目标检测与跟踪鲁棒性评测，文件总量约 108 GB，CC BY 4.0 开放下载，V1 于 2026-11-04 发布。

#### 74. UAV-Flow (2026-11)  ⚪
- **作者**：Donglin Yang, Xiangyu Wang, Yantong Zhong, Wenhao Zheng, Zihan Ding, Yue Liao, Hongsheng Li, Ke Xu, Si Liu
- **机构**：Beihang University / National University of Singapore / CUHK MMLab
- **出处**：arXiv:2611.17163 (2026) · [论文](https://arxiv.org/abs/2611.17163)
- **官网**：[主链接](https://prince687028.github.io/UAV-Flow/) ｜ [备用](https://github.com/buaa-colalab/UAV-Flow)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：混合 —— 真实采集与仿真 / 合成增强并用
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：北京航空航天大学联合新加坡国立大学与香港中文大学 MMLab 发布的语言引导无人机飞行基准（Flow / Flying-on-a-Word 任务）：含 30,692 条由持证飞行员在 3 座校园（约 5.02 km²）遥控采集的真实轨迹与 10,109 条 UAV-Flow-Sim 仿真轨迹，覆盖平移、旋转、悬停、后退、环绕、靠近、穿过、降落 8 类动作、100 余小时第一视角视频；每条样本对齐自然语言指令、机载 FPV 图像、6-DoF 位姿与 RTK 定位及连续动作，并提供闭环仿真评测协议。真值采集平台为 DJI Mavic 3T RTK。

#### 75. UAV-RIS-140G (2026-12)  🟢
- **作者**：Akua Achiaa, Justice Owusu Agyemang, James Dzisi Gadze
- **机构**：Koforidua Technical University / Kwame Nkrumah University of Science and Technology
- **出处**：Zenodo (2026) · [论文](https://doi.org/10.5281/zenodo.25414540)
- **官网**：[主链接](https://doi.org/10.5281/zenodo.25414540) ｜ [备用](https://zenodo.org/records/25414540)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：加纳 Koforidua Technical University 与 KNUST 发布的仿真信道数据集，面向无人机载可重构智能表面（RIS）辅助的无蜂窝 MIMO 网络：无人机携带 256×256 单元 RIS，覆盖 300 个场景，每个场景含 16 个接入点与 40 个用户，在两频段间匹配同一 AP—用户链路共得 192,000 对链路，用于对比 73 GHz 与 140 GHz 的时延扩展、角度扩展与接收功率。每个场景每频段提供一个 HDF5 信道快照与配套 JSON 聚类记录，快照覆盖 0 与 40.96 μs 两个时刻（150 帧轨迹仅描述几何）；场景 0–269 还给出上行 SINR（每频段 10,800 个用户观测，含 8 种接收机配置、每 AP 4 或 16 阵元、16 次导频噪声抽样以及有无 RIS 支路，并区分基于真实信道与估计信道的合并向量）。140 GHz 结果为把 3GPP TR 38.901 城市宏蜂窝模型外推至 100 GHz 以上所得。CC BY 4.0 许可，HDF5/JSON 格式开放下载。

#### 76. UAV-VisLoc (2026-11)  ⚪
- **作者**：Wenjia Xu, Xuhao Chen, Jiaqi Cao, Jiuniu Wang, Zhiwei Wei, Chunbo Liu, Deyan Wang, Fanchen Meng, Mugen Peng
- **机构**：Beijing University of Posts and Telecommunications (BUPT) / City University of Hong Kong / et al.
- **出处**：Zenodo V3 (2026)
- **官网**：[主链接](https://doi.org/10.5281/zenodo.24442075)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：北京邮电大学联合香港城市大学、湖南师范大学、中科院空天院与北京航天控制仪器研究所发布的无人机视觉地理定位数据集（UAV-VisLoc）：面向 GNSS 拒止环境下的跨视角定位，含 30 架次共 14,998 张序列无人机图像与 11.8 万余张地理配准卫星影像，覆盖七类场景、RGB 与红外两种成像。真实航拍子集（01–21 架次、11,476 张）在中国境内 120–850 m 高度沿航线采集，正射影像衍生子集（22–30 架次、3,522 张）从覆盖六大洲的 OpenAerialMap 正射影像沿预设路径裁剪；提供逐图像元数据与定位真值，并给出数据质量校验与真实子集的基线实验。文件总量约 193 GB，CC BY 4.0 开放下载，V3 于 2026-11-22 发布。

#### 77. V2U4Real (2026-07)  ⚪
- **作者**：Weijia Li, Haoen Xiang, Tianxu Wang, Shuaibing Wu, Qiming Xia, Cheng Wang, Chenglu Wen
- **机构**：Xiamen University
- **出处**：CVPR 2026 · [论文](https://arxiv.org/abs/2603.25275)
- **官网**：[主链接](https://github.com/VjiaLi/V2U4Real) ｜ [备用](https://huggingface.co/datasets/VJiaLi/V2U4Real)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：厦门大学发布的真实车—无人机（V2U）协同目标感知数据集（V2U4Real）：一辆地面车与一架无人机在城市街道、大学校园与乡村道路协同采集，车辆搭载 2 台机械式 128 线激光雷达（Ouster OS-128、RoboSense RS-128）、1 台固态激光雷达（M1-Plus）与 3 路 RGB 相机，无人机搭载 1 台 OS-128 激光雷达与 1 个下视相机，双方均配 GPS/IMU 并以 PTP/PPS 做硬件时间同步（异源时延不超过 20 ms）。数据集含 56,200 帧激光雷达点云与对应多视角图像、70 万个标注 3D 框（小汽车、卡车、骑行者、行人 4 类），给出单智能体 3D 检测、协同 3D 检测与目标跟踪三类基准并评测 7 种协同感知算法；传感器校准参数与多源点云配准流程一并公开，采用 MIT 许可，数据托管于 Hugging Face（下载链接 2026-07 发布）。

#### 78. VVSim (2026-04)  ⚪
- **作者**：Zengle Zhu, Zhen Li, Tianyi Huai, Tianshun Li, Zihang Xu, Liuqing Yang, Rongqing Zhang, Xinhu Zheng
- **机构**：The Hong Kong University of Science and Technology (Guangzhou) / The Hong Kong University of Science and Technology
- **出处**：ECCV 2026 · [论文](https://eccv.ecva.net/virtual/2026/poster/4802)
- **官网**：[主链接](https://github.com/LOTEAT/vvdetection3d) ｜ [备用](https://huggingface.co/datasets/LOTEAT/VVSim)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：香港科技大学（广州）发布的空地协同感知数据集（VVSim）：基于扩展 AirSim 平台构建，各智能体传感器以 25 Hz 工作，地面车辆配 4 路 RGB、4 路语义分割与 4 路深度相机及 1 台顶置激光雷达，无人机配 1 路下视 RGB 与 1 路语义分割相机，支持悬停、周期、护航等无人机飞行模式。数据集含约 6.1 万帧全标注样本、25.5 万次 LiDAR 扫描与 350 万张图像（RGB、语义分割、深度），覆盖晴、雾、雨、多云、雪 5 种天气与城市、城镇、校园、高速、山地等 11 类场景，提供 2D/3D 框、目标轨迹与 6-DoF 智能体状态标注；配套基准模型 VVFormer 与基于 OpenMMLab 的训练评测代码，代码采用 Apache-2.0 许可。

#### 79. Huangpu River Water–Air (2026-09) ⭐  🟢
- **作者**：Haofeng Zhong, Jianhua Mo
- **机构**：Shanghai Jiao Tong University
- **出处**：Science Data Bank V3 (2026)
- **官网**：[主链接](https://doi.org/10.57760/sciencedb.0130w) ｜ [备用](https://www.scidb.cn/en/detail?dataSetId=b84d794e94634d3e80e63422df4fb07b&version=V3)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：上海交通大学 Wireless AI 团队构建的黄浦江水域-低空一体化多模态感知仿真数据集：以 Unreal Engine 5 还原黄浦江三维场景，配合 ASVSim 模拟岸基基站与船舶的运动、水动力与多传感器输出，再由 Sionna RT 依据同帧位姿做电磁射线追踪，生成**多频段复数 CSI 及其传播路径参数**（保留未归一化的原始复信道系数，便于跨频段信道建模与对比）。模态含 RGB、深度、GPS/位姿、LiDAR 点云、雷达点云，以及晴/雨/云/雾/雪与不同时段等天气条件；提供相遇与追踪两类运动场景，并要求按船号 + 同一帧号跨模态读取。约 375 GB，V1 于 2026-09-20 发布、V3 于 2026-10-30 更新（CC BY 4.0）。**当前支持水面船舶与低空无人机场景**；UAV 支持状态依据维护者于 2026-11-24 的确认更新。

#### 80. LAMBDA (2026-07) ⭐  🟢
- **作者**：Lin Zhou, Peichuan Rao, Chenshuo Zhang, Jianhua Mo, Shu Sun, Zhiyong Chen, Meixia Tao
- **机构**：Shanghai Jiao Tong University
- **出处**：arXiv:2607.03826 · Science Data Bank · [论文](https://arxiv.org/abs/2607.03826)
- **官网**：[主链接](https://doi.org/10.57760/sciencedb.36052)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：低空多模态基础数据集，通过高保真数字孪生流水线生成，同步 RGB、深度、LiDAR、IMU、UAV 位姿、CSI 与雷达资源，覆盖城市/郊区/园区场景与晴雨雪雾天气。

### 通用 / 上游基准数据集（14 个）

#### 1. KITTI (2012-06)  ⚪
- **作者**：Andreas Geiger, Philip Lenz, Raquel Urtasun
- **机构**：Karlsruhe Institute of Technology (KIT)
- **出处**：CVPR 2012 · [论文](https://doi.org/10.1109/CVPR.2012.6248074)
- **官网**：[主链接](https://www.cvlibs.net/datasets/kitti/)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：自动驾驶感知领域经典基准，提供双目相机、LiDAR 与 GPS 数据。

#### 2. DeepMIMO (2019-02)  🟢
- **作者**：Ahmed Alkhateeb
- **机构**：Arizona State University
- **出处**：ITA Workshop 2019 · [论文](https://doi.org/10.48550/arXiv.1902.06435)
- **官网**：[主链接](https://www.deepmimo.net/)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：基于 3D 射线追踪的可配置毫米波/大规模MIMO信道数据集生成框架。

#### 3. ViWi (2020-05)  🟢
- **作者**：Muhammad Alrabeiah, Andrew Hredzak, Zhenhao Liu, Ahmed Alkhateeb
- **机构**：Arizona State University
- **出处**：IEEE VTC2020-Spring · [论文](https://doi.org/10.1109/VTC2020-Spring48590.2020.9128579)
- **官网**：[主链接](https://www.viwi-dataset.net/)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：混合 —— 真实采集与仿真 / 合成增强并用
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：面向视觉辅助无线通信的深度学习数据集框架。

#### 4. DAIR-V2X (2022-06)  ⚪
- **作者**：Haibao Yu, Yizhen Luo, Mao Shu, Yiyi Huo, et al.
- **机构**：Tsinghua University AIR / Baidu
- **出处**：CVPR 2022 · [论文](https://doi.org/10.1109/CVPR52688.2022.02067)
- **官网**：[主链接](https://air.tsinghua.edu.cn/DAIR-V2X/index.html) ｜ [备用](https://thudair.baai.ac.cn/index)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：大规模真实车路协同 3D 目标检测数据集。

#### 5. E-FLASH (2022-11)  🟡
- **作者**：Jerry Gu, Batool Salehi, Debashri Roy, Kaushik R. Chowdhury
- **机构**：Northeastern University
- **出处**：IEEE Communications Magazine 2022 · [论文](https://doi.org/10.1109/MCOM.002.2200028)
- **官网**：[主链接](https://ieee-dataport.org/documents/e-flash)
- **CSI**：部分 CSI（实测信道测量，但未给完整 MIMO CSI）
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：需注册 —— 需在托管平台注册（免费）账号后下载
- **说明**：真实毫米波 V2X 场景下同步 LiDAR/相机/GPS 的多模态波束选择数据集（约 23 GB）。

#### 6. OPV2V (2022-05)  ⚪
- **作者**：Runsheng Xu, Hao Xiang, Zhengzhong Tu, Xin Xia, Ming-Hsuan Yang, Jiaqi Ma
- **机构**：University of California, Los Angeles (UCLA)
- **出处**：ICRA 2022 · [论文](https://doi.org/10.1109/ICRA46639.2022.9812038)
- **官网**：[主链接](https://mobility-lab.seas.ucla.edu/opv2v/)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：基于 CARLA 的车车协同感知基准数据集与融合流水线。

#### 7. WAIR-D (2022)  🟢
- **作者**：Yourui Huangfu, Jian Wang, Shengchen Dai, Rong Li, et al.
- **机构**：Huawei Wireless Technology Lab / Zhejiang University
- **出处**：IEEE/CIC ICCC 2022 · [论文](https://ieeexplore.ieee.org/document/9880684)
- **官网**：[主链接](https://www.mobileai-dataset.com/html/default/yingwen/DateSet/1590994253188792322.html?index=1)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：覆盖 40+ 城市真实地图的无线AI研究信道数据集，含稀疏/密集两种部署场景。

#### 8. M3SC (2023-11)  🟢
- **作者**：Xiang Cheng, Ziwei Huang, Lu Bai, Haotian Zhang, et al.
- **机构**：Peking University (PCNI Lab)
- **出处**：China Communications 2023 · [论文](https://doi.org/10.23919/JCC.fa.2023-0268.202311)
- **官网**：[主链接](http://pcni.pku.edu.cn/dataset_1.html)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：混合 —— 真实采集与仿真 / 合成增强并用
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：混合多模态感知与通信一体化数据集，物理空间与电磁空间精确对齐。

#### 9. LuViRA (2024-02)  🟢
- **作者**：Ilayda Yaman, Guoda Tian, Martin Larsson, Patrik Persson, et al. (Lund University)
- **机构**：Lund University
- **出处**：ICRA 2024 · arXiv:2302.05309 · [论文](https://arxiv.org/abs/2302.05309)
- **官网**：[主链接](https://github.com/ilaydayaman/LuViRA_Dataset)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：隆德大学「视觉-射频-音频」（LuViRA）三模态同步室内定位数据集：RGB-D 相机、5G Massive MIMO（LuMaMi）射频系统与分布式麦克风阵列在同一环境下同步采集（真值 100 Hz、相机 30/15 fps、无线 100 Hz、音频 96 kHz），含 89 条轨迹并附各模态基线。**场景为室内，不含低空/UAV**，故归入通用/上游基准。

#### 10. SDCD (2024-03)  ⚪
- **作者**：Jihao Li, Jincheng Hu, Yanjun Huang, Zheng Chen, Bingzhao Gao, Jingjing Jiang, Yuanjian Zhang
- **机构**：University of Southampton / Tongji University
- **出处**：Scientific Data 11:301 (2024) · [论文](https://doi.org/10.1038/s41597-024-03025-5)
- **官网**：[主链接](https://github.com/ReparkHjc/SDCD)
- **CSI**：无 CSI
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：合成数字城市数据集，93 万张高清 RGB 图像与完美深度图，覆盖 6 种天气。

#### 11. Multimodal-Wireless (2025-11)  🟢
- **作者**：Tianhao Mao, Le Liang, Jie Yang, Hao Ye, Shi Jin, Geoffrey Ye Li
- **机构**：Southeast University / Imperial College London
- **出处**：arXiv:2511.03220 · ICC 2026 · [论文](https://arxiv.org/abs/2511.03220)
- **官网**：[主链接](https://le-liang.github.io/mmw)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：仿真 —— 射线追踪、数字孪生或渲染器生成，无真实采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：基于 CARLA + Sionna 的大规模开源数据集，约 16.1 万帧，CSI 与 5 类传感器模态 100 Hz 同步。

#### 12. EM-134K (2026-03)  🔵
- **作者**：Junyu Shen, Zhendong She, Chenghanyu Zhang, Yuchuang Sun, et al., Maosong Sun
- **机构**：Tsinghua University / BUPT / Tianjin University / IMECAS 等
- **出处**：MERLIN, arXiv:2603.08174 · [论文](https://arxiv.org/abs/2603.08174)
- **官网**：[主链接](https://em-merlin.github.io/)
- **CSI**：无 CSI
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：混合 —— 真实采集与仿真 / 合成增强并用
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：面向多模态大模型的**电磁信号-文本配对预训练集**，由 3500 万+ 真实与仿真信号（10 个子集：调制识别、参数估计、协议识别、雷达/通信干扰及抗干扰等）程序化生成 134,107 条指令微调样本，采用类 LLaVA 的单轮对话格式。

#### 13. EM-Bench (2026-03)  🔵
- **作者**：Junyu Shen, Zhendong She, Chenghanyu Zhang, Yuchuang Sun, et al., Maosong Sun
- **机构**：Tsinghua University / BUPT / Tianjin University / IMECAS 等
- **出处**：MERLIN, arXiv:2603.08174 · [论文](https://arxiv.org/abs/2603.08174)
- **官网**：[主链接](https://em-merlin.github.io/)
- **CSI**：无 CSI
- **射频信号**：有 —— 提供原始射频采集（原始 I/Q、频谱、信号片段等）
- **数据来源**：混合 —— 真实采集与仿真 / 合成增强并用
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：电磁信号**理解与推理评测基准**，含 4200+ 条专家校验问答，按 3 个层级、14 个子任务组织：感知（信号刻画、干扰识别、片段检测）与推理（雷达/通信场景下的干扰与抗干扰策略生成）。

#### 14. U6G-WISE (2026-11)  🟢
- **作者**：Yijia Feng, Hanzhong Zhang, Tao Tao, Ting Zhou, Yang Wang, Dong Li, Yunbo Hu, Zhenghang Zhu, Mingrui Zhu, Shuang Chen, Zhi Wang, Guangxing Li, Jingxin Liu, Liyu Cai
- **机构**：Shanghai Academy of Networked Intelligence / Shanghai University / Transcom Technologies
- **出处**：Science Data Bank V1 (2026)
- **官网**：[主链接](https://doi.org/10.57760/sciencedb.01a31) ｜ [备用](https://www.scidb.cn/en/detail?dataSetId=b234b4646bf34e95bf401365bd2b1bf0)
- **CSI**：有 CSI（完整 MIMO 信道）
- **射频信号**：无
- **数据来源**：实测 —— 真实传感器 / 外场采集
- **获取方式**：开放下载 —— 官方页面公开提供下载
- **说明**：上海智联信息技术研究院与上海大学联合发布的上6GHz频段实测多模态数据集（U6G-WISE：Wireless, Imaging, and Spatial Sensing of Environments）：44000+ 样本、20 余类室内场景与无线配置，同步无线信道测量、场景图像与 LiDAR 点云，面向 6G 无线 AI 从仿真走向实测、从单模态走向多模态的环境-信道联合建模。V1 于 2026-11-23 上线（CC BY 4.0），官方表示将持续扩充。**场景为室内，不含低空/UAV**，故归入通用/上游基准。

---

## 收录说明

- **统计单位**：总览、网页与趋势图均按索引条目计数。合集及另有独立引用的子集可各占一条（如 AERPAW 和 AERPAW AADM），因此条目可能覆盖同一批数据。仅列在合集下的子集链接不计数，同一索引条目的版本更新不另计。
- **模态标注**：`1` 包含 / `0.5` 有限或部分支持 / `0` 缺失或不适用。
- **低空 / 通用分区**：`la = 0` 即完全不含低空 / UAV 场景的数据集，统一归入「通用 / 上游基准数据集」表，不与低空相关条目混排。`la = 0.5` 表示数据或构建平台**部分支持**低空场景——例如仅有平台级扩展能力、当前发布版本仅部分覆盖飞行场景，或低空仅为若干场景之一；这类条目按 `la > 0` 一并归入低空组。
- **获取方式（`access` 字段）**：`open` 为默认档——官方页面公开提供下载，页面卡片不另加徽章；`preview`（仅预览子集）、`register`（需平台账号）、`request`（需申请审批）、`pending`（尚未发布）四档会在卡片上标出，并集中列于「获取受限」表。该字段只记录**获取门槛**，不等同于许可条款——各数据集的许可证（CC BY、CC BY-NC、自定义学术用途等）请以官网为准。
- **数据来源（`source` 字段）**：`real` 实测——真实传感器 / 外场采集；`mixed` 混合——真实采集与合成增强并用；`sim` 仿真——射线追踪、数字孪生或渲染器生成，无真实采集。判定口径看**底层数据是否来自真实传感器采集**：由实测 I/Q 处理出的微多普勒谱图仍算实测（如 MathWorks Radar Drone），纯渲染 / 射线追踪生成的一律算仿真（LAMBDA、Sensiverse、DeepVerse 6G、SynthSoM、Great-MSD、Multimodal-NF、LAE UAV、UAV Wireless MM-Bench、AirV2X-Perception、V2U-COO、Griffin、OPV2V-Air、VVSim），真实与合成拼接的算混合（DrIFT、FlyAwareV2、UAV-Flow、CageDroneRF、A2G CIR + RT、AERPAW AADM）。每条都必须显式声明，`gen.js` 生成时会校验缺失或非法取值。
- **信道级数据颜色标注**：🟢 有 CSI —— 提供完整 MIMO 信道 CSI（含仿真射线追踪与实测信道）；🟡 部分 CSI —— 有实测信道测量（波束 SNR、功率时延谱、下行信道传递函数等），但未给完整 MIMO CSI；🔵 仅射频信号 —— 数据是接收机采到的射频波形 / 频谱（原始 I/Q、距离-多普勒图等）或射频侧指标，**本身不含 CSI**，矩阵中 `CSI` 列为 `×`、`射频信号` 列为 `✓` 或有限支持；⚪ 均无 —— 既无 CSI 也无射频采集数据。同一颜色同时体现在总览表、矩阵表名称前的圆点与详情条目。
- **核心模态与补充模态**：核心模态为低空、CSI、RGB/深度、LiDAR、雷达、IMU/GPS、天气/时间 7 类；**射频信号**、**红外**与**声学**为补充模态。射频信号见于 DroneRF 系列、RFUAV、CageDroneRF、KU Leuven Drone RF、EM-134K / EM-Bench、LIPASE、TSMS-Drone（雷达与射频同步采集）、AERPAW AADM、AERPAW、PML-CellularEye（后两条同时含 CSI）与 Cross-layer UAV 6G、LACN、TalTech UAV 5G mmWave（仅射频侧指标）；红外见于 Anti-UAV300、Drone-detection、NeoDrone 与 PML-CellularEye（部分）；声学见于 DroneRFc-MM、Drone-detection、LuViRA、ITU-ARIS Acoustic、DADS 与 Lund UAV Audio。
- **年份**：以 LAMBDA 论文表1 为准；个别数据集论文发表年与数据集发布年不同，已在详情中注明出处。
- **月份**：网页卡片在核实到首次公开月时显示「年-月」（优先取数据集托管平台发布日期，其次取配套论文首次公开月）；未核实到月份的条目仅显示年份，不作推测。
- **链接**：优先给出数据集官方主页；如官网不稳定，另附备用镜像或代码仓库链接。
- **范围**：聚焦低空/UAV 通感一体化相关，同时收录必要的上游经典基准（如 KITTI、DeepMIMO 等）、低空安防常用的射频/雷达探测数据集（DroneRF 系列、RFUAV、LSS-FMCWR 等）与电磁信号理解数据集（EM-134K / EM-Bench）。
- **射频信号（`rf`）与 CSI 分开标注**：`CSI` 只记信道估计结果，`rf` 记射频采集数据——`1` 提供原始波形 / 频谱（I/Q、距离-多普勒图、信号片段），`0.5` 仅射频侧派生指标（KPI、RSRP、频谱统计），`0` 无。DroneRF 系列、RFUAV、CageDroneRF、KU Leuven Drone RF、DroneRF (Mendeley)、EM-134K / EM-Bench、LIPASE 等只采射频、不做信道估计，故 `CSI` 为 `0`、`射频信号` 为 `1`；AERPAW 与 PML-CellularEye 两者兼有，两列同时标注。EM-134K / EM-Bench 同时含雷达与通信域信号，`雷达` 列另标为「有限支持」。
- **已知访问限制**：UAVDT 官网（Google Sites）与 DADS 托管页（Hugging Face）在部分网络环境下不可达，如无法访问可改用各自的镜像或联系数据发布方。

## 贡献方式

欢迎补充遗漏的数据集或修正失效链接：

1. Fork 本仓库；
2. 在 `assets/app.js` 的 `DATASETS` 数组中新增/修改条目，并运行 `node tools/gen.js` 、`python tools/gen_readme.py` 和 `python tools/gen_chart.py` 同步 JSON、README 与趋势图；
3. 提交 Pull Request，或直接开 Issue 说明（数据集名称、官网、年份、作者、模态覆盖）。

## 引用

若本索引对你的研究有帮助，请引用 LAMBDA 论文：

```bibtex
@article{zhou2026lambda,
  title   = {LAMBDA: A Low-Altitude Multimodal Base Dataset for UAV Sensing and Communication},
  author  = {Zhou, Lin and Rao, Peichuan and Zhang, Chenshuo and Mo, Jianhua
             and Sun, Shu and Chen, Zhiyong and Tao, Meixia},
  journal = {arXiv:2607.03826},
  year    = {2026}
}
```

使用具体数据集时，请另行引用其对应论文或数据论文（见各条目「出处」）。

## License

本索引的整理内容以 CC BY 4.0 发布；各数据集本身的使用请遵循其各自许可协议。

## 无线数据类型索引

字段 `wirelessTypes` 独立于模态矩阵；标签只列已确认的格式，可能还有待核实的格式。字段 `wirelessStatus` 区分 `tagged`（已有标签）、`unverified`（涉及无线或雷达，类型待核实）、`none`（按索引的模态和记录范围无适用无线类型）。网页可筛选这两类空标签条目。RF KPI 不代表原始 I/Q；CIR/PDP 不自动等同于完整 MIMO CSI。

| 类型 | 数据集 |
|---|---|
| Beam/RSRP | E-FLASH, DeepSense 6G, AERPAW, LACN-Dataset, TalTech UAV 5G mmWave |
| CIR/PDP | A2G CIR (3.6 GHz), A2G CIR + RT (Multi-band), Cooperative Monostatic/Bistatic UAV ISAC |
| I/Q 波形 | EM-134K, EM-Bench |
| MIMO CSI | DeepMIMO, ViWi, WAIR-D, M3SC, DeepVerse 6G, SynthSoM, Multimodal-Wireless, Multimodal-NF, Great-MSD, Sensiverse, MaMIMO-UAV 3D CSI, 3D MaMIMO A2G UAV CSI, LuViRA, ISAC UAV (TU Ilmenau), U6G-WISE, Huangpu River Water–Air, LAMBDA, UAV-RIS-140G |
| Path Loss/RSSI | AERPAW, A2G CIR (3.6 GHz), TalTech UAV 5G mmWave |
| RF KPI | Cross-layer UAV 6G, AERPAW, AERPAW AADM, LACN-Dataset, TalTech UAV 5G mmWave, FR3 UxNB CKM, ARM-Omni (FARM), 6GL-CLD26_v2 |
| RF 采样（CSV） | DroneRF (Mendeley) |
| Radar I/Q | TSMS-Drone |
| Raw I/Q | PML-CellularEye, DroneRFa, DroneRFb-DIR, AERPAW, RFUAV, KU Leuven Drone RF, TSMS-Drone, UAVSig, DRFF-R2 |
| 传播路径参数 | UAV Wireless MM-Bench, Huangpu River Water–Air |
| 信道传递函数 | Oryx (Drone Swarm Sounding), ISAC UAV (TU Ilmenau), LIVE-RIS, UAV-5G CSI (DFKI) |
| 微多普勒谱 | DIAT-µSAT, MathWorks Radar Drone |
| 距离-多普勒图 | LIPASE, TSMS-Drone |
| 雷达点云 | MMAUD, MultiFly, Huangpu River Water–Air |
| 频谱/PSD | TSMS-Drone |

AERPAW 子集保留在父条目下，不增加总数：

- [Dataset-12: A2G I/Q / RSS](https://aerpaw.org/dataset/uav-based-signal-data-collected-at-varying-altitudes-and-sampling-rates-for-wireless-communication-studies/)
- [Dataset-18: 5G NSA RF / throughput](https://doi.org/10.5061/dryad.wh70rxx06)
- [Dataset-31: A2A channel sounding](https://aerpaw.org/dataset/dataset-31-aerpaw-air-to-air-channel-sounding-measurement-with-uavs/)
- [Dataset-32: A2G sounding / path loss](https://aerpaw.org/dataset/dataset-32-aerpaw-air-to-ground-channel-sounding-and-path-loss-measurements-at-3-4-ghz-with-linear-and-zigzag-uav-trajectories/)

本地检查：运行 `node tools/test_data.js`。CI 会检查重新生成的 JSON、README 与趋势图是否和仓库版本一致。
