/* 单测：CSI 与射频信号分离（rf 模态）+ 数据与渲染自检 + 中英双语渲染 */
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync('assets/i18n.js', 'utf8') + '\n' + fs.readFileSync('assets/app.js', 'utf8');

const els = {};
function el(sel) {
  if (!els[sel]) els[sel] = { innerHTML: '', textContent: '', value: '', checked: false,
    addEventListener() {}, classList: { add() {}, remove() {}, toggle() {} }, dataset: {},
    setAttribute() {}, getAttribute() { return null; } };
  return els[sel];
}
const store = {};
const ctx = { console, Date,
  localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = v; } },
  navigator: { language: 'zh-CN' },
  document: { addEventListener: (t, f) => { if (t === 'DOMContentLoaded') ctx.__boot = f; },
    querySelector: el, querySelectorAll: () => [],
    documentElement: { setAttribute() {} }, title: '' } };
vm.createContext(ctx);
vm.runInContext(src + `
;globalThis.__M = MODALITIES; globalThis.__D = DATASETS; globalThis.__st = state;
globalThis.__f = filtered; globalThis.__cards = renderCards; globalThis.__mx = renderMatrix;
globalThis.__wireless = WIRELESS_BY_ID; globalThis.__facets = renderFacets; globalThis.__stats = renderStats;
globalThis.__authors = authorsOf; globalThis.__AUTHOR_KEYS = AUTHOR_KEYS; globalThis.__setLang = setLang; globalThis.__t = t; globalThis.__I18N = I18N;
globalThis.__lang = () => LANG; globalThis.__wl = wlLabel; globalThis.__fo = fieldOf;`, ctx);

const M = ctx.__M, D = ctx.__D, st = ctx.__st;
let bad = 0;
const ck = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) bad++;
  console.log((ok ? 'PASS ' : 'FAIL ') + name, '=>', JSON.stringify(got), ok ? '' : '期待 ' + JSON.stringify(want));
};
const byId = Object.fromEntries(D.map(d => [d.id, d]));
const CJK = /[\u4e00-\u9fa5]/;

ck('模态数与顺序', M.map(m => m.key), ['la','csi','rf','rgb','ir','lidar','radar','imu','weather','acoustic']);
ck('核心模态数', M.filter(m => m.core).length, 7);
ck('补充模态', M.filter(m => !m.core).map(m => m.key), ['rf','ir','acoustic']);
ck('数据集总数', D.length, 94);

/* 每条都必须有 10 个模态字段且取值合法 */
const missing = D.filter(d => M.some(m => !(d.modality[m.key] === 1 || d.modality[m.key] === .5 || d.modality[m.key] === 0)));
ck('模态字段缺失/非法', missing.map(d => d.id), []);

/* 双语字段：中英各一条说明，英文不得残留中文 */
ck('缺 focusZh / focusEn', D.filter(d => !d.focusZh || !d.focusEn).map(d => d.id), []);
ck('缺 descZh / descEn', D.filter(d => !d.descZh || !d.descEn).map(d => d.id), []);
ck('descEn 含中日韩字符', D.filter(d => CJK.test(d.descEn)).map(d => d.id), []);
ck('descZh 过短（<10 字）', D.filter(d => d.descZh.length < 10).map(d => d.id), []);

/* 分组 */
const la = D.filter(d => d.modality.la > 0), gen = D.filter(d => d.modality.la === 0);
ck('低空 / 通用', [la.length, gen.length], [80, 14]);

/* 获取方式 */
const LEGAL_ACCESS = ['open','preview','register','request','pending'];
ck('access 字段非法或缺失', D.filter(d => !LEGAL_ACCESS.includes(d.access)).map(d => d.id), []);
ck('access 分布', ['open','preview','register','request','pending'].map(k => D.filter(d => (d.access||'open') === k).length), [77,5,5,4,3]);
ck('非开放条目', D.filter(d => d.access !== 'open').map(d => d.id).sort(),
   ['a2a-uav','a2g-cir-rt','aerpaw','agi-coop','ata','cooperative-uav-isac','cpd-uav','diat-msat','eflash','isac-uav-ilmenau','multifly','taltech-5g-mmwave','tmrgbt-d2d','tricross-d2d','uav-csi','uav-mm3d','v2u-coo']);

/* CSI / 射频：两类模态不得混用 */
ck('CSI 分布 (1/.5/0)', [1,.5,0].map(v => D.filter(d => d.modality.csi === v).length), [18, 10, 66]);
ck('射频分布 (1/.5/0)', [1,.5,0].map(v => D.filter(d => d.modality.rf === v).length), [16, 6, 72]);
const RF_ONLY = ['dronerfa','dronerfb-dir','dronerfc-mm','rfuav','cagedronerf',
                 'ku-leuven-drone-rf','drone-rf-mendeley','em-134k','em-bench','lipase','uavsig'];
ck('纯射频条目：CSI 必须为 0', RF_ONLY.filter(i => byId[i].modality.csi !== 0), []);
ck('纯射频条目：射频必须为 1', RF_ONLY.filter(i => byId[i].modality.rf !== 1), []);
ck('部分 CSI 条目', D.filter(d => d.modality.csi === .5).map(d => d.id).sort(),
   ['a2g-cir','a2g-cir-rt','aerpaw','cooperative-uav-isac','deepsense6g','drone-swarm-sounding','eflash','live-ris','pml-cellulareye','uav-csi']);
ck('Cross-layer UAV 6G 只有 KPI', [byId['crosslayer-uav6g'].modality.csi, byId['crosslayer-uav6g'].modality.rf], [0, .5]);
ck('AERPAW 两者兼有', [byId['aerpaw'].modality.csi, byId['aerpaw'].modality.rf], [.5, 1]);
ck('PML-CellularEye 两者兼有', [byId['pml-cellulareye'].modality.csi, byId['pml-cellulareye'].modality.rf], [.5, 1]);
ck('低空且含 CSI 计数', D.filter(d => d.modality.la > 0 && d.modality.csi > 0).length, 20);
ck('低空且含射频计数', D.filter(d => d.modality.la > 0 && d.modality.rf > 0).length, 20);

/* 新增条目 */
ck('DroneRF(Mendeley) 模态', byId['drone-rf-mendeley'].modality, { la:1, csi:0, rf:1, rgb:0, ir:0, lidar:0, radar:0, imu:0, weather:0, acoustic:0 });
ck('MMAUD 存在且模态正确', byId['mmaud'] && byId['mmaud'].modality, { la:1, csi:0, rf:0, rgb:1, ir:0, lidar:1, radar:1, imu:.5, weather:0, acoustic:1 });
ck('MMAUD 年份/机构', [byId['mmaud'].year, /Nanyang/.test(byId['mmaud'].org)], [2024, true]);
ck('ISAC UAV 模态', byId['isac-uav-ilmenau'].modality, { la:1, csi:1, rf:0, rgb:0, ir:0, lidar:0, radar:1, imu:1, weather:0, acoustic:0 });
ck('MultiFly 模态', byId['multifly'].modality, { la:1, csi:0, rf:0, rgb:1, ir:1, lidar:1, radar:1, imu:1, weather:0, acoustic:0 });
ck('A2A-UAV 模态', byId['a2a-uav'].modality, { la:1, csi:0, rf:0, rgb:1, ir:1, lidar:0, radar:1, imu:0, weather:.5, acoustic:0 });
ck('16Ch 声学模态', byId['drone-acoustic-16ch'].modality, { la:1, csi:0, rf:0, rgb:0, ir:0, lidar:0, radar:0, imu:0, weather:0, acoustic:1 });
ck('UAV-Flow 模态', byId['uav-flow'].modality, { la:1, csi:0, rf:0, rgb:1, ir:0, lidar:0, radar:0, imu:1, weather:0, acoustic:0 });
ck('DREGON 模态', byId['drone-detection-dregon'].modality, { la:1, csi:0, rf:0, rgb:1, ir:1, lidar:0, radar:0, imu:0, weather:.5, acoustic:1 });
ck('Anti-UAV300 模态', byId['anti-uav300'].modality, { la:1, csi:0, rf:0, rgb:1, ir:1, lidar:0, radar:0, imu:0, weather:.5, acoustic:0 });
ck('DroneRFc-MM acoustic 已修正', byId['dronerfc-mm'].modality.acoustic, 1);
ck('NeoDrone ir', byId['neodrone'].modality.ir, 1);
ck('PML-CellularEye ir', byId['pml-cellulareye'].modality.ir, .5);
ck('M3ED 低空记为部分支持', byId['m3ed'].modality.la, .5);
ck('UAV-MM3D 需注册', byId['uav-mm3d'].access, 'register');

/* 2026-11 补录：空地信道实测 / 雷达-射频同步 / 视觉跟踪 / AERPAW 子集 */
ck('TSMS-Drone 模态（雷达+射频，无 CSI）', byId['tsms-drone'].modality, { la:1, csi:0, rf:1, rgb:0, ir:0, lidar:0, radar:1, imu:0, weather:0, acoustic:0 });
ck('TSMS-Drone 归类', [byId['tsms-drone'].year, byId['tsms-drone'].modality.la > 0], [2026, true]);
ck('A2G CIR (3.6 GHz) 记为部分 CSI', byId['a2g-cir'].modality.csi, .5);
ck('A2G CIR (3.6 GHz) 不含射频原始波形', byId['a2g-cir'].modality.rf, 0);
ck('A2G CIR + RT 为混合来源且仅预览', [byId['a2g-cir-rt'].source, byId['a2g-cir-rt'].access], ['mixed', 'preview']);
ck('UAV MM-Bench 为纯仿真且无 CSI', [byId['uav-mm-bench'].source, byId['uav-mm-bench'].modality.csi, byId['uav-mm-bench'].modality.rf], ['sim', 0, 0]);
ck('ATA 归入低空视觉轨道', [byId['ata'].modality.la, byId['ata'].modality.rgb, byId['ata'].access], [1, 1, 'pending']);
ck('AERPAW AADM 射频+遥测+雷达', byId['aerpaw-aadm'].modality, { la:1, csi:0, rf:1, rgb:0, ir:0, lidar:0, radar:.5, imu:1, weather:0, acoustic:0 });
ck('AADM 无正式论文以外字段齐全', [byId['aerpaw-aadm'].site.startsWith('https://doi.org/10.5061/dryad.'), !!byId['aerpaw-aadm'].authors], [true, true]);

/* 武警工程大学同系列三条（样例已公开、完整集未发布） */
ck('TriCross-D2D 纯 RGB 单模态', byId['tricross-d2d'].modality, { la:1, csi:0, rf:0, rgb:1, ir:0, lidar:0, radar:0, imu:0, weather:.5, acoustic:0 });
ck('TriCross-D2D 仅样例', byId['tricross-d2d'].access, 'preview');
ck('TMRGBT-D2D 双模态且年份为 2025', [byId['tmrgbt-d2d'].year, byId['tmrgbt-d2d'].modality.rgb, byId['tmrgbt-d2d'].modality.ir], [2025, 1, 1]);
ck('CPD-UAV 掩码数据需申请', [byId['cpd-uav'].access, byId['cpd-uav'].modality.ir], ['request', 0]);

/* 2026-12-25 补录 3 条：DRFF-R2 / 6GL-CLD26_v2 / UAV-RIS-140G */
ck('DRFF-R2 模态（纯射频实测盲辨 I/Q）', byId['drff-r2'].modality, { la:1, csi:0, rf:1, rgb:0, ir:0, lidar:0, radar:0, imu:0, weather:0, acoustic:0 });
ck('DRFF-R2 来源/获取/无线类型', [byId['drff-r2'].source, byId['drff-r2'].access, byId['drff-r2'].wirelessTypes], ['real', 'open', ['Raw I/Q']]);
ck('DRFF-R2 年份月份', [byId['drff-r2'].year, byId['drff-r2'].month], [2026, '02']);
ck('6GL-CLD26_v2 模态（遥测+RAN 指标）', byId['6gl-cld26'].modality, { la:1, csi:0, rf:.5, rgb:0, ir:0, lidar:0, radar:0, imu:1, weather:0, acoustic:0 });
ck('6GL-CLD26_v2 来源/获取/无线类型', [byId['6gl-cld26'].source, byId['6gl-cld26'].access, byId['6gl-cld26'].wirelessTypes], ['real', 'open', ['RF KPI']]);
ck('UAV-RIS-140G 模态（仅仿真 CSI）', byId['uav-ris-140g'].modality, { la:1, csi:1, rf:0, rgb:0, ir:0, lidar:0, radar:0, imu:0, weather:0, acoustic:0 });
ck('UAV-RIS-140G 来源/获取/无线类型', [byId['uav-ris-140g'].source, byId['uav-ris-140g'].access, byId['uav-ris-140g'].wirelessTypes], ['sim', 'open', ['MIMO CSI']]);
ck('三条新条目双语齐全', ['drff-r2','6gl-cld26','uav-ris-140g'].filter(id => {
  const d = byId[id];
  return !d.descZh || !d.descEn || !d.focusZh || !d.focusEn || !d.site || !d.paper || d.descZh.length < 200 || CJK.test(d.descEn);
}), []);

/* 2026-12 补录：空地协同感知 7 条（AGI-Coop 论文 arXiv:2612.06581 表1 空地对比组） */
const AG7 = ['agc-drive','airv2x','v2u-coo','griffin','opv2v-air','v2u4real','vvsim'];
ck('空地协同 7 条全部存在且归低空组', AG7.filter(id => !byId[id] || byId[id].modality.la !== 1), []);
ck('空地协同 7 条均无 CSI 且无射频', AG7.filter(id => byId[id].modality.csi !== 0 || byId[id].modality.rf !== 0), []);
ck('空地协同 7 条均非无线标记条目', AG7.filter(id => byId[id].wirelessStatus !== 'none'), []);
ck('AGC-Drive 实测模态（RGB+LiDAR+IMU）', byId['agc-drive'].modality, { la:1, csi:0, rf:0, rgb:1, ir:0, lidar:1, radar:0, imu:1, weather:.5, acoustic:0 });
ck('AGC-Drive 年份月份与获取', [byId['agc-drive'].year, byId['agc-drive'].month, byId['agc-drive'].source, byId['agc-drive'].access], [2025, '06', 'real', 'open']);
ck('AirV2X-Perception 仿真模态（4 类天气）', byId['airv2x'].modality, { la:1, csi:0, rf:0, rgb:1, ir:0, lidar:1, radar:0, imu:1, weather:1, acoustic:0 });
ck('AirV2X 年份月份与获取', [byId['airv2x'].year, byId['airv2x'].month, byId['airv2x'].source, byId['airv2x'].access], [2025, '06', 'sim', 'open']);
ck('V2U-COO 纯相机仿真且未发布', [byId['v2u-coo'].modality, byId['v2u-coo'].access, byId['v2u-coo'].source],
   [{ la:1, csi:0, rf:0, rgb:1, ir:0, lidar:0, radar:0, imu:0, weather:0, acoustic:0 }, 'pending', 'sim']);
ck('V2U-COO 年份月份', [byId['v2u-coo'].year, byId['v2u-coo'].month], [2025, '03']);
ck('Griffin 仿真模态（多天气）', byId['griffin'].modality, { la:1, csi:0, rf:0, rgb:1, ir:0, lidar:1, radar:0, imu:.5, weather:1, acoustic:0 });
ck('Griffin 年份 2026-03（AAAI 正式发表 2026-03-14）', [byId['griffin'].year, byId['griffin'].month, byId['griffin'].source], [2026, '03', 'sim']);
ck('OPV2V-Air 仿真模态（车辆+无人机 LiDAR/相机）', byId['opv2v-air'].modality, { la:1, csi:0, rf:0, rgb:1, ir:0, lidar:1, radar:0, imu:.5, weather:.5, acoustic:0 });
ck('OPV2V-Air 年份月份', [byId['opv2v-air'].year, byId['opv2v-air'].month, byId['opv2v-air'].access], [2026, '03', 'open']);
ck('V2U4Real 实测模态（多线 LiDAR+RGB+GPS/IMU）', byId['v2u4real'].modality, { la:1, csi:0, rf:0, rgb:1, ir:0, lidar:1, radar:0, imu:1, weather:0, acoustic:0 });
ck('V2U4Real 年份月份与来源', [byId['v2u4real'].year, byId['v2u4real'].month, byId['v2u4real'].source], [2026, '07', 'real']);
ck('VVSim 仿真模态（LiDAR+相机+5 天气）', byId['vvsim'].modality, { la:1, csi:0, rf:0, rgb:1, ir:0, lidar:1, radar:0, imu:.5, weather:1, acoustic:0 });
ck('VVSim 年份月份与获取', [byId['vvsim'].year, byId['vvsim'].month, byId['vvsim'].access], [2026, '04', 'open']);
ck('空地协同 7 条双语与搜索索引齐全', AG7.filter(id => {
  const d = byId[id];
  return !d.descZh || !d.descEn || !d.focusZh || !d.focusEn || !d.site || !d.paper || d.descZh.length < 80 || CJK.test(d.descEn);
}), []);
ck('搜 AGC-Drive 命中', (() => { st.q = 'AGC-Drive'; const n = ctx.__f().length; st.q = ''; return n; })(), 1);
ck('搜 VVSim 命中', (() => { st.q = 'VVSim'; const n = ctx.__f().length; st.q = ''; return n; })(), 1);
ck('搜 V2U4Real 命中', (() => { st.q = 'V2U4Real'; const n = ctx.__f().length; st.q = ''; return n; })(), 1);
ck('搜 OPV2V-Air 命中', (() => { st.q = 'OPV2V-Air'; const n = ctx.__f().length; st.q = ''; return n; })(), 1);
ck('搜 Griffin 命中', (() => { st.q = 'Griffin'; const n = ctx.__f().length; st.q = ''; return n; })(), 1);
ck('搜 V2U-COO 命中', (() => { st.q = 'V2U-COO'; const n = ctx.__f().length; st.q = ''; return n; })(), 1);

/* 2026-12 补录五条：实测 CSI / CKM / 空地协同 / 视觉定位 / 反无人机 */
ck('UAV-5G CSI 模态（实测复数值 CFR、部分 CSI）', byId['uav-csi'].modality, { la:1, csi:.5, rf:0, rgb:0, ir:0, lidar:0, radar:0, imu:1, weather:0, acoustic:0 });
ck('UAV-5G CSI 需注册且为实测', [byId['uav-csi'].access, byId['uav-csi'].source, byId['uav-csi'].month], ['register', 'real', '11']);
ck('UAV-5G CSI 带信道传递函数标签', byId['uav-csi'].wirelessTypes, ['信道传递函数']);
ck('FR3 CKM 模态（仿真、仅 RF KPI）', byId['fr3-ckm'].modality, { la:1, csi:0, rf:.5, rgb:0, ir:0, lidar:0, radar:0, imu:0, weather:0, acoustic:0 });
ck('FR3 CKM 归类与月份', [byId['fr3-ckm'].source, byId['fr3-ckm'].month, byId['fr3-ckm'].wirelessTypes], ['sim', '08', ['RF KPI']]);
ck('AGI-Coop 模态（空地 LiDAR/相机/雷达）', byId['agi-coop'].modality, { la:1, csi:0, rf:0, rgb:1, ir:0, lidar:1, radar:1, imu:.5, weather:0, acoustic:0 });
ck('AGI-Coop 仅预览样本且为 2026-12', [byId['agi-coop'].access, byId['agi-coop'].month], ['preview', '12']);
ck('UAV-VisLoc 模态（RGB+红外）', byId['uav-visloc'].modality, { la:1, csi:0, rf:0, rgb:1, ir:1, lidar:0, radar:0, imu:.5, weather:0, acoustic:0 });
ck('UAV-VisLoc 开放获取且为 2026-11', [byId['uav-visloc'].access, byId['uav-visloc'].month], ['open', '11']);
ck('UAV-CUFAS 模态（纯 RGB 反无人机）', byId['uav-cufas'].modality, { la:1, csi:0, rf:0, rgb:1, ir:0, lidar:0, radar:0, imu:0, weather:0, acoustic:0 });
ck('五条新条目双语说明齐全且月份已核实', ['uav-csi','fr3-ckm','agi-coop','uav-visloc','uav-cufas'].filter(id => {
  const d = byId[id];
  return !d.descZh || !d.descEn || !d.month || CJK.test(d.descEn);
}), []);
ck('搜 UxNB', (() => { st.q = 'UxNB'; const n = ctx.__f().length; st.q = ''; return n; })(), 1);
ck('搜 AGI-Coop', (() => { st.q = 'AGI-Coop'; const n = ctx.__f().length; st.q = ''; return n; })(), 1);

/* 筛选：分面语义（行内「或」、模态行「且」、跨行「且」） */
const clearFacets = () => { st.facets = { scope: new Set(), year: new Set(), mod: new Set(),
  chan: new Set(), wtype: new Set(), access: new Set(), source: new Set(), team: new Set() }; };
const pick = (k, ...vs) => { st.facets[k] = new Set(vs); };
const hit = (k) => { pick('mod', k); const n = ctx.__f().length; clearFacets(); return n; };
ck('射频筛选命中数', hit('rf'), 22);
ck('红外筛选命中数', hit('ir'), 9);
ck('声学筛选命中数', hit('acoustic'), 8);
ck('红外命中条目', (() => { pick('mod', 'ir'); const ids = ctx.__f().map(d => d.id).sort(); clearFacets(); return ids; })(),
   ['a2a-uav','anti-uav300','drone-detection-dregon','multifly','neodrone','pml-cellulareye','tmrgbt-d2d','uav-mm3d','uav-visloc']);

/* 模态行多选取「且」：结果必须同时具备所选的每一类模态 */
pick('mod', 'radar', 'ir');
ck('模态多选为「同时具备」', ctx.__f().every(d => d.modality.radar > 0 && d.modality.ir > 0), true);
ck('模态多选结果非空且少于单选', ctx.__f().length > 0 && ctx.__f().length < 8, true);
clearFacets();

/* 其他行多选取「或」 */
pick('year', '2026', '2025');
ck('年份多选取「或」', ctx.__f().length, 63);
ck('年份或结果的年份集合', [...new Set(ctx.__f().map(d => d.year))].sort(), [2025, 2026]);
clearFacets();

/* 研究团队筛选：命中条目必须属于指定团队 */
pick('team', 'zju');
ck('团队筛选命中数', ctx.__f().length, 3);
ck('团队筛选命中集合', ctx.__f().map(d => d.id).sort(), ['dronerfa','dronerfb-dir','dronerfc-mm']);
clearFacets();
pick('team', 'zju', 'armed');
ck('团队行内取「或」', ctx.__f().length, 7);
clearFacets();

/* 跨行取「且」（csiLevel 是 gen.js 生成物，网页侧等价判据是 modality.csi === 1） */
pick('scope', 'la'); pick('chan', 'full');
ck('跨行取「且」（低空 ∩ 完整 CSI）',
   ctx.__f().every(d => d.modality.la > 0 && d.modality.csi === 1), true);
ck('跨行结果等于交集体量', ctx.__f().length,
   D.filter(d => d.modality.la > 0 && d.modality.csi === 1).length);
clearFacets();

/* 搜索：中文界面下英文关键词同样可命中（descEn / 英文模态名参与索引） */
const q = (s) => { st.q = s; const n = ctx.__f().length; st.q = ''; return n; };
ck('搜 DREGON', q('dregon'), 1);
ck('搜 Mendeley', q('mendeley'), 3);
ck('搜 中国科学院大学', q('中国科学院大学'), 1);
ck('搜 Svanström', q('svanström'), 1);
ck('搜 南洋理工大学', q('南洋理工大学'), 1);
ck('搜 MMAUD', q('mmaud'), 1);
ck('搜 红外', q('红外'), 9);
ck('搜 range-doppler（英文）', q('range-doppler'), 2);
ck('搜 digital-twin（英文）', q('digital-twin') > 0, true);
ck('搜 2026-10（年月）', q('2026-10') > 0, true);

/* 渲染：中文（默认语言） */
ctx.__mx();
const cnt = (html) => (html.match(/<tr /g) || []).length;
ck('低空矩阵行数', cnt(els['#matrix-table'].innerHTML), 80);
ck('通用矩阵行数', cnt(els['#matrix-table-other'].innerHTML), 14);
ck('矩阵表头列数', (els['#matrix-table'].innerHTML.match(/<th[ >]/g) || []).length, 12);
ck('矩阵含射频列', els['#matrix-table'].innerHTML.includes('射频信号'), true);
ck('矩阵射频色条数', (els['#matrix-table'].innerHTML.match(/csi-bar csi-rf/g) || []).length, 18);
const mxYM = () => ['#matrix-table', '#matrix-table-other'].reduce((n, sel) =>
  n + (els[sel].innerHTML.match(/<span class="yr">\d{4}-\d{2}<\/span>/g) || []).length, 0);
ck('矩阵年份带月份数', mxYM(), 70);
ck('矩阵纯年份数', 94 - mxYM(), 24);
ck('矩阵计数标签', [els['#mx-la-count'].textContent, els['#mx-gen-count'].textContent], ['80 个','14 个']);
/* ---------------- 分面筛选：结构与计数 ---------------- */
ctx.__facets();
const FAC = () => els['#facets'].innerHTML;
const facCount = (k, v) => {
  const key = String(v).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = FAC().match(new RegExp('data-facet="' + k + '" data-value="' + key +
    '"[^>]*>[^<]*<span class="n">(\\d+)</span>'));
  return m ? Number(m[1]) : null;
};
ck('分面维度行数', (FAC().match(/class="facet-row"/g) || []).length, 9);
ck('分面胶囊总数', (FAC().match(/class="f-chip/g) || []).length, 73);
ck('模态行胶囊数', (FAC().match(/data-facet="mod"/g) || []).length, 10);
ck('补充模态虚线胶囊数', (FAC().match(/class="f-chip sub"/g) || []).length, 3);
ck('年份胶囊数', (FAC().match(/data-facet="year"/g) || []).length, 11);
ck('范围计数', [facCount('scope', 'la'), facCount('scope', 'gen')], [80, 14]);
ck('模态计数（低空 / LiDAR）', [facCount('mod', 'la'), facCount('mod', 'lidar')], [80, 28]);
ck('信道数据计数', ['full', 'part', 'rf', 'none'].map(v => facCount('chan', v)), [18, 10, 20, 46]);
ck('获取方式计数', ['open', 'preview', 'register', 'request', 'pending'].map(v => facCount('access', v)), [77, 5, 5, 4, 3]);
ck('数据来源计数', ['real', 'mixed', 'sim'].map(v => facCount('source', v)), [61, 10, 23]);
ck('研究团队胶囊数', (FAC().match(/data-facet="team"/g) || []).length, 12);

/* ARM-Omni（FARM）专门断言 */
const ARM = D.find(d => d.id === 'arm-omni');
ck('ARM-Omni 已收录', [ARM && ARM.year, ARM && ARM.month, ARM && ARM.source, ARM && ARM.access],
   [2026, '05', 'sim', 'open']);
ck('ARM-Omni 模态口径', [ARM.modality.la, ARM.modality.csi, ARM.modality.rf], [1, 0, 0.5]);
ck('ARM-Omni 无线类型', ARM.wirelessTypes, ['RF KPI']);
ck('ARM-Omni 团队归类', facCount('team', 'hkustgz'), 1);
ck('搜 ARM-Omni 命中', (() => { st.q = 'ARM-Omni'; const n = ctx.__f().length; st.q = ''; return n; })(), 1);
ck('研究团队计数', ['nuaa','armed','seu','zju','kuleuven','asu','sjtu','ncsu','ilmenau','sweden','other']
   .map(v => facCount('team', v)), [4,4,5,3,4,4,3,2,2,3,59]);
ck('研究团队计数闭合到总数', ['nuaa','armed','seu','zju','kuleuven','asu','sjtu','ncsu','ilmenau','sweden','other']
   .reduce((n,v) => n + facCount('team', v), 0), 93);
ck('无线类型计数（MIMO CSI / 无适用）', [facCount('wtype', 'MIMO CSI'), facCount('wtype', 'none')], [18, 37]);

/* 作者分面：全部署名作者进入维度，默认折叠，展开可见全体 */
ck('作者总数', ctx.__AUTHOR_KEYS.length, 462);
ck('作者默认显示胶囊数', (FAC().match(/data-facet="author"/g) || []).length, 9);
ck('作者行更多按钮', (FAC().match(/data-more="author"/g) || []).length, 1);
ck('作者行更多文案', (FAC().match(/class="f-more"[^>]*>([^<]+)</) || [])[1], '更多 +453');
ck('作者解析剔除 et al 与团队署名',
   ctx.__D.filter(d => /et al|团队|AISKYEYE team/.test(ctx.__authors(d).join(' '))).map(d => d.id), []);
ck('首位作者计数', facCount('author', ctx.__AUTHOR_KEYS[0]), 4);
ck('选中靠后作者仍可见', (() => {
  const v = ctx.__AUTHOR_KEYS[200]; pick('author', v); ctx.__facets();
  return (FAC().match(/data-facet="author"/g) || []).length;
})(), 10);
clearFacets(); ctx.__facets();
ck('展开后作者胶囊数', (() => {
  st.expanded.add('author'); ctx.__facets();
  return (FAC().match(/data-facet="author"/g) || []).length;
})(), 462);
ck('展开后仍可收起', (FAC().match(/data-more="author"/g) || []).length, 1);
st.expanded.clear(); ctx.__facets();
ck('作者筛选命中数', (() => {
  pick('author', 'Ahmed Alkhateeb'); const n = ctx.__f().length; clearFacets(); return n;
})(), 4);
ck('分面行标签', [...FAC().matchAll(/class="facet-name"[^>]*>([^<]+)</g)].map(m => m[1]),
   ['范围', '年份', '模态', '信道数据', '无线类型', '获取方式', '数据来源', '研究团队', '作者']);
ck('重置按钮初始文案', els['#reset'].textContent, '重置');
ck('选中态与按下态', (FAC().match(/aria-pressed="true"/g) || []).length, 0);

/* 计数必须随其他维度联动（忽略自身维度） */
pick('year', '2026'); ctx.__facets();
ck('分面计数随其他条件联动', facCount('scope', 'la'),
   D.filter(d => d.year === 2026 && d.modality.la > 0).length);
ck('自身维度计数不被自己清零', facCount('year', '2025'), 22);
/* 年份取值是数字、选中集合存字符串，必须仍能高亮（曾因此全站年份胶囊无选中态） */
ck('年份胶囊选中高亮', (FAC().match(/class="f-chip on" data-facet="year" data-value="2026" aria-pressed="true"/g) || []).length, 1);
clearFacets(); ctx.__facets();
ck('清空后年份胶囊无高亮', (FAC().match(/aria-pressed="true"/g) || []).length, 0);

/* 激活筛选后重置按钮显示条数 */
pick('mod', 'ir'); ctx.__facets();
ck('激活筛选后的重置按钮', els['#reset'].textContent, '清空 1 项');
pick('mod', 'ir', 'rf'); ctx.__facets();
ck('两项筛选的重置按钮', els['#reset'].textContent, '清空 2 项');
clearFacets(); ctx.__facets();
ck('清空后重置按钮复原', els['#reset'].textContent, '重置');
ctx.__stats();
ck('hero 统计', (els['#stats'].innerHTML.match(/<div class="num[^"]*">([^<]*)<\/div>/g) || []).map(x => x.replace(/<[^>]+>/g, '')),
   ['94','80','14','20','20','2012\u20132026']);
ctx.__cards();
ck('卡片总数', (els['#grid-host'].innerHTML.match(/<article class="/g) || []).length, 94);
ck('access 徽章只标非开放', (els['#grid-host'].innerHTML.match(/badge-access/g) || []).length, 17);
/* 关键：射频类卡片不得再出现「部分 CSI」，且要有「射频信号」徽章 */
ck('「部分 CSI」徽章数 = 真·部分 CSI 条目数', (els['#grid-host'].innerHTML.match(/部分 CSI/g) || []).length, 10);
ck('「射频信号」徽章数', (els['#grid-host'].innerHTML.match(/badge-csi csi-rf/g) || []).length, 20);
ck('「部分射频」标记 KPI 条目', (els['#grid-host'].innerHTML.match(/部分射频/g) || []).length, 6);
ck('结果行', els['#result-line'].innerHTML.replace(/<[^>]+>/g, ''), '显示 94 / 94 条索引记录（低空相关 80 · 通用基准 14）');

/* 无 paper 的条目：卡片不得输出 href="undefined" */
ck('卡片无 undefined 链接', /href="undefined"/.test(els['#grid-host'].innerHTML), false);
ck('无正式论文标签数', (els['#grid-host'].innerHTML.match(/无正式论文/g) || []).length, 10);

/* 月份：只给核实到首次公开月的条目显示 YYYY-MM，其余保留纯年份 */
const MONTH_RE = /^(0[1-9]|1[0-2])$/;
const HC = els['#grid-host'].innerHTML;
ck('月份字段格式合法', D.filter(d => d.month && !MONTH_RE.test(d.month)).map(d => d.id), []);
ck('有月份条目数', D.filter(d => d.month).length, 70);
ck('无月份条目不编造', byId['visdrone'].month === undefined, true);
ck('16-Ch 声学数据集月份', [byId['drone-acoustic-16ch'].year, byId['drone-acoustic-16ch'].month], [2026, '10']);
ck('卡片 YYYY-MM 徽章数', (HC.match(/<span class="badge-year">\d{4}-\d{2}<\/span>/g) || []).length, 70);
ck('卡片纯年份徽章数', (HC.match(/<span class="badge-year">\d{4}<\/span>/g) || []).length, 24);
ck('截图目标卡片显示 2026-10', HC.includes('<span class="badge-year">2026-10</span>'), true);

const exportData = JSON.parse(fs.readFileSync('data/datasets.json', 'utf8')).datasets;
const normalize = data => JSON.parse(JSON.stringify(data));
const datasetById = new Map(D.map(d => [d.id, d]));
ck('唯一数据集 ID', datasetById.size, D.length);
ck('无线标签引用有效条目', Object.keys(ctx.__wireless).filter(id => !datasetById.has(id)), []);
ck('无线标签无重复且状态与内容一致', D.filter(d =>
  new Set(d.wirelessTypes).size !== d.wirelessTypes.length ||
  (d.wirelessTypes.length ? d.wirelessStatus !== 'tagged' : !['none', 'unverified'].includes(d.wirelessStatus))
).map(d => d.id), []);
ck('父条目必须是合集', D.filter(d =>
  d.parentId && (d.parentId === d.id || datasetById.get(d.parentId)?.kind !== 'collection')
).map(d => d.id), []);
const wirelessMetadata = d => [d.id, d.wirelessStatus, d.wirelessTypes, d.kind, d.parentId, d.subsets];
const exportedById = new Map(exportData.map(d => [d.id, d]));
ck('网页与 JSON 条目数', exportData.length, D.length);
ck('网页与 JSON 无线标签及合集关系', D.filter(d => {
  const exported = exportedById.get(d.id);
  return !exported || JSON.stringify(normalize(wirelessMetadata(d))) !==
    JSON.stringify(normalize(wirelessMetadata(exported)));
}).map(d => d.id), []);
/* 双语说明也必须落到 datasets.json（gen.js 逐字段映射，漏透传会静默丢字段） */
ck('网页与 JSON 双语说明', D.filter(d => {
  const x = exportedById.get(d.id);
  return !x || x.descZh !== d.descZh || x.descEn !== d.descEn;
}).map(d => d.id), []);
/* 月份必须显式透传；无月份的条目不应写出空字段 */
ck('月份透传 datasets.json', D.filter(d => d.month && exportedById.get(d.id)?.month !== d.month).map(d => d.id), []);
ck('JSON 无空月份字段', exportData.filter(d => 'month' in d && !d.month).map(d => d.id), []);
pick('wtype', 'Radar I/Q');
ck('雷达 I/Q 使用细分类型筛选', ctx.__f().some(d => d.id === 'tsms-drone'), true);
ck('雷达 I/Q 筛选排除纯射频条目', ctx.__f().some(d => d.id === 'rfuav'), false);
clearFacets();
pick('wtype', 'unverified');
ck('待核实筛选排除无适用类型', ctx.__f().some(d => d.id === 'kitti'), false);
ck('待核实筛选保留待核实条目', ctx.__f().length, 6);
clearFacets();
pick('wtype', 'none');
ck('无适用类型筛选', ctx.__f().length, 37);
clearFacets();

/* ---------------- i18n 基础设施 ---------------- */
const ZK = Object.keys(ctx.__I18N.zh).sort(), EK = Object.keys(ctx.__I18N.en).sort();
ck('中英字典键集合一致', ZK.filter(k => !EK.includes(k)).concat(EK.filter(k => !ZK.includes(k))), []);
ck('字典键数（>80）', ZK.length > 80, true);
ck('英文文案残留中文', EK.filter(k => CJK.test(ctx.__I18N.en[k])).map(k => [k]), []);
ck('默认语言', ctx.__lang(), 'zh');
ck('t() 变量替换', ctx.__t('grid.count', { n: 5 }), '5 个');
ck('t() 未知键回退', ctx.__t('no.such.key'), 'no.such.key');

/* ---------------- 渲染：英文 ---------------- */
ctx.__setLang('en');
ck('切换后语言', ctx.__lang(), 'en');
ck('语言写入 localStorage', store['lad-lang'], 'en');
ck('英文 t(nav.datasets)', ctx.__t('nav.datasets'), 'Datasets');
ck('无线类型英文映射', ctx.__wl('距离-多普勒图'), 'Range-Doppler map');
ck('英文机构覆盖', ctx.__fo(byId['anti-uav300'], 'org'), 'University of Chinese Academy of Sciences / North Institute of Electronic Equipment');
ck('英文出处覆盖', ctx.__fo(byId['dronerfa'], 'venue'), 'Journal of Electronics & Information Technology 46(4): 1147–1156 (2024)');
ck('英文全角括号转半角', ctx.__fo(byId['dads'], 'authors'), 'Community (schiffman / geronimobasso)');

ctx.__mx();
ck('英文矩阵行数', [cnt(els['#matrix-table'].innerHTML), cnt(els['#matrix-table-other'].innerHTML)], [80, 14]);
ck('英文矩阵表头', els['#matrix-table'].innerHTML.includes('Main focus'), true);
ck('英文矩阵含模态名', els['#matrix-table'].innerHTML.includes('Weather/Time'), true);
ck('英文矩阵表头无中文', els['#matrix-table'].innerHTML.split('</thead>')[0].includes('数据集'), false);
ck('英文矩阵计数', [els['#mx-la-count'].textContent, els['#mx-gen-count'].textContent], ['80 datasets','14 datasets']);
ck('英文矩阵射频色条数', (els['#matrix-table'].innerHTML.match(/csi-bar csi-rf/g) || []).length, 18);
ck('英文矩阵年份带月份数', mxYM(), 70);

ctx.__facets();
const FACE = FAC();
ck('英文分面行数', (FACE.match(/class="facet-row"/g) || []).length, 9);
ck('英文分面行标签', [...FACE.matchAll(/class="facet-name"[^>]*>([^<]+)</g)].map(m => m[1]),
   ['Scope', 'Year', 'Modality', 'Channel data', 'Wireless type', 'Access', 'Data source', 'Research team', 'Author']);
/* data-value 里保留数据原始（中文）取值用于筛选，不算文案泄漏 */
ck('英文分面胶囊无中文', CJK.test(FACE.replace(/data-value="[^"]*"/g, '')), false);
ck('英文重置按钮', els['#reset'].textContent, 'Reset');
ctx.__stats();
ck('英文 hero 统计标签', els['#stats'].innerHTML.includes('Datasets'), true);
ck('英文 hero 统计值不变', (els['#stats'].innerHTML.match(/<div class="num[^"]*">([^<]*)<\/div>/g) || []).map(x => x.replace(/<[^>]+>/g, '')),
   ['94','80','14','20','20','2012\u20132026']);

ctx.__cards();
const HE = els['#grid-host'].innerHTML;
ck('英文卡片总数', (HE.match(/<article class="/g) || []).length, 94);
ck('英文结果行', els['#result-line'].innerHTML.replace(/<[^>]+>/g, ''), 'Showing 94 of 94 entries (low-altitude 80 · general 14)');
ck('英文卡片无 undefined 链接', /href="undefined"/.test(HE), false);
ck('英文卡片机构已英文化', HE.includes('浙江大学') || HE.includes('中国科学院大学'), false);
ck('英文卡片按钮文案', HE.includes('Dataset site') && HE.includes('>Authors<'), true);
ck('英文卡片无正式论文标签', (HE.match(/No paper</g) || []).length, 10);
ck('英文卡片月份格式不变', (HE.match(/<span class="badge-year">\d{4}-\d{2}<\/span>/g) || []).length, 70);
/* 作者中文人名保留原文，不应因英文化而丢失 */
ck('英文卡片保留中文作者名', HE.includes('史治国'), true);

/* 切回中文应完全恢复 */
ctx.__setLang('zh');
ck('切回中文', ctx.__lang(), 'zh');
ctx.__cards();
ck('切回后结果行', els['#result-line'].innerHTML.replace(/<[^>]+>/g, ''), '显示 94 / 94 条索引记录（低空相关 80 · 通用基准 14）');
ck('切回后机构中文', els['#grid-host'].innerHTML.includes('浙江大学信息与电子工程学院'), true);

/* 默认排序：按年月从新到旧，同年内不再退化为名称字母序 */
const ymKey = d => d.year * 100 + (d.month ? Number(d.month) : 0);
st.sort = 'year-desc';
const descList = ctx.__f();
ck('默认排序首条为最新年月', [descList[0].year, descList[0].month, descList[0].name], [2026, '12', 'AGI-Coop']);
ck('默认排序年月单调不增', descList.every((d, i) => !i || ymKey(descList[i - 1]) >= ymKey(d)), true);
ck('默认排序不按名称字母序',
   descList.findIndex(d => d.id === 'agi-coop') < descList.findIndex(d => d.id === 'drone-acoustic-16ch'), true);
st.sort = 'year-asc';
const ascList = ctx.__f();
ck('升序排序年月单调不减', ascList.every((d, i) => !i || ymKey(ascList[i - 1]) <= ymKey(d)), true);
ck('升序排序首条为最旧年月', [ascList[0].year, ascList[0].name], [2012, 'KITTI']);
st.sort = 'year-desc';

console.log(bad === 0 ? '\nALL PASS' : '\n' + bad + ' FAILED');
process.exit(bad ? 1 : 0);
