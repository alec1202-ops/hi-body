// Names and photos from github.com/yuhonas/free-exercise-db (Unlicense)
export const MACHINE_GROUPS = ['胸', '背', '肩', '手臂', '腿臀', '核心'] as const;

export interface GymMachine { id: string; name: string; group: (typeof MACHINE_GROUPS)[number] }

export const GYM_MACHINES: GymMachine[] = [
  { id: 'Machine_Bench_Press', name: '坐姿胸推機', group: '胸' },
  { id: 'Leverage_Incline_Chest_Press', name: '上斜胸推機', group: '胸' },
  { id: 'Butterfly', name: '蝴蝶機夾胸', group: '胸' },
  { id: 'Cable_Crossover', name: '滑輪夾胸', group: '胸' },
  { id: 'Smith_Machine_Bench_Press', name: '史密斯臥推', group: '胸' },
  { id: 'Wide-Grip_Lat_Pulldown', name: '滑輪下拉', group: '背' },
  { id: 'V-Bar_Pulldown', name: '窄握下拉', group: '背' },
  { id: 'Seated_Cable_Rows', name: '坐姿划船', group: '背' },
  { id: 'Leverage_High_Row', name: '高位划船機', group: '背' },
  { id: 'Lying_T-Bar_Row', name: 'T槓划船', group: '背' },
  { id: 'Straight-Arm_Pulldown', name: '直臂下壓', group: '背' },
  { id: 'Machine_Shoulder_Military_Press', name: '肩推機', group: '肩' },
  { id: 'Smith_Machine_Overhead_Shoulder_Press', name: '史密斯肩推', group: '肩' },
  { id: 'Reverse_Machine_Flyes', name: '反向飛鳥機', group: '肩' },
  { id: 'Face_Pull', name: '滑輪臉拉', group: '肩' },
  { id: 'Machine_Bicep_Curl', name: '二頭彎舉機', group: '手臂' },
  { id: 'Standing_Biceps_Cable_Curl', name: '滑輪二頭彎舉', group: '手臂' },
  { id: 'Triceps_Pushdown', name: '三頭下壓', group: '手臂' },
  { id: 'Machine_Triceps_Extension', name: '三頭伸展機', group: '手臂' },
  { id: 'Dip_Machine', name: '雙槓撐體機', group: '手臂' },
  { id: 'Leg_Press', name: '腿推機', group: '腿臀' },
  { id: 'Hack_Squat', name: '哈克深蹲機', group: '腿臀' },
  { id: 'Smith_Machine_Squat', name: '史密斯深蹲', group: '腿臀' },
  { id: 'Leg_Extensions', name: '腿部伸展機', group: '腿臀' },
  { id: 'Seated_Leg_Curl', name: '坐姿腿彎舉', group: '腿臀' },
  { id: 'Lying_Leg_Curls', name: '俯臥腿彎舉', group: '腿臀' },
  { id: 'Thigh_Abductor', name: '髖外展機', group: '腿臀' },
  { id: 'Thigh_Adductor', name: '髖內收機', group: '腿臀' },
  { id: 'One-Legged_Cable_Kickback', name: '滑輪後踢腿', group: '腿臀' },
  { id: 'Standing_Calf_Raises', name: '站姿提踵機', group: '腿臀' },
  { id: 'Seated_Calf_Raise', name: '坐姿提踵機', group: '腿臀' },
  { id: 'Ab_Crunch_Machine', name: '捲腹機', group: '核心' },
  { id: 'Cable_Crunch', name: '滑輪捲腹', group: '核心' },
  { id: 'Standing_Cable_Wood_Chop', name: '滑輪伐木', group: '核心' },
  { id: 'Pallof_Press', name: '抗旋轉推', group: '核心' },
  { id: 'Pull_Through', name: '滑輪髖伸', group: '核心' },
];

export const machineImage = (id: string) => `/exercises/${id}.jpg`;

export const findMachine = (name: string) => GYM_MACHINES.find((m) => m.name === name);
