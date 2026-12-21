// Machine icons: public/machines (supplied illustrations). Free weight photos: github.com/yuhonas/free-exercise-db (Unlicense)
export const MACHINE_GROUPS = ['胸', '背', '肩', '手臂', '腿臀', '核心', '自由重量'] as const;

export interface GymMachine {
  id: string;
  name: string;
  group: (typeof MACHINE_GROUPS)[number];
  image: string;
  perHand?: boolean;
}

const icon = (id: string, name: string, group: GymMachine['group']): GymMachine =>
  ({ id, name, group, image: `/machines/${id}.jpg` });
const photo = (id: string, name: string, perHand?: boolean): GymMachine =>
  ({ id, name, group: '自由重量', image: `/exercises/${id}.jpg`, ...(perHand ? { perHand } : {}) });

export const GYM_MACHINES: GymMachine[] = [
  icon('chest_press', '坐姿胸推機', '胸'),
  icon('incline_press', '上斜胸推機', '胸'),
  icon('decline_press', '下斜胸推機', '胸'),
  icon('pec_deck', '蝴蝶機／夾胸機', '胸'),
  icon('lat_pulldown', '滑輪下拉機', '背'),
  icon('seated_row', '坐姿划船機', '背'),
  icon('chest_supported_row', '胸支撐划船機', '背'),
  icon('assisted_pullup', '輔助引體向上機', '背'),
  icon('cable_crossover', '滑輪繩索多功能機', '背'),
  icon('shoulder_press', '肩推機', '肩'),
  icon('shoulder_press_2', '坐姿肩推機', '肩'),
  icon('lateral_raise', '側平舉機', '肩'),
  icon('rear_delt', '反向飛鳥機', '肩'),
  icon('shrug', '聳肩機', '肩'),
  icon('bicep_curl', '二頭彎舉機', '手臂'),
  icon('tricep_ext', '三頭下壓機', '手臂'),
  icon('assisted_dip', '輔助雙槓臂屈伸機', '手臂'),
  icon('wrist_curl', '前臂腕力機', '手臂'),
  icon('leg_press', '腿推機', '腿臀'),
  icon('hack_squat', '哈克深蹲機', '腿臀'),
  icon('leg_extension', '腿屈伸機', '腿臀'),
  icon('seated_leg_curl', '坐姿腿彎舉機', '腿臀'),
  icon('lying_leg_curl', '俯臥腿彎舉機', '腿臀'),
  icon('hip_thrust', '臀推機', '腿臀'),
  icon('hip_adductor', '大腿內收／外展機', '腿臀'),
  icon('calf_raise', '提踵機', '腿臀'),
  icon('ab_crunch', '捲腹機', '核心'),
  icon('torso_rotation', '旋轉軀幹機', '核心'),
  icon('roman_chair', '羅馬椅／背部伸展椅', '核心'),
  icon('captain_chair', '垂懸抬腿架', '核心'),
  icon('smith', '史密斯機', '自由重量'),
  icon('squat_rack', '深蹲架／力量架', '自由重量'),
  icon('dumbbell_bench', '啞鈴區／臥推椅', '自由重量'),
  icon('barbell_plates', '槓鈴與槓片區', '自由重量'),
  photo('Barbell_Bench_Press_-_Medium_Grip', '槓鈴臥推'),
  photo('Barbell_Incline_Bench_Press_-_Medium_Grip', '上斜槓鈴臥推'),
  photo('Barbell_Squat', '槓鈴深蹲'),
  photo('Barbell_Deadlift', '硬舉'),
  photo('Romanian_Deadlift', '羅馬尼亞硬舉'),
  photo('Standing_Military_Press', '槓鈴肩推'),
  photo('Bent_Over_Barbell_Row', '槓鈴划船'),
  photo('Barbell_Curl', '槓鈴彎舉'),
  photo('Barbell_Hip_Thrust', '槓鈴臀推'),
  photo('Dumbbell_Bench_Press', '啞鈴臥推', true),
  photo('Incline_Dumbbell_Press', '上斜啞鈴臥推', true),
  photo('Dumbbell_Flyes', '啞鈴飛鳥', true),
  photo('Dumbbell_Shoulder_Press', '啞鈴肩推', true),
  photo('Side_Lateral_Raise', '啞鈴側平舉', true),
  photo('One-Arm_Dumbbell_Row', '單臂啞鈴划船', true),
  photo('Dumbbell_Bicep_Curl', '啞鈴彎舉', true),
  photo('Hammer_Curls', '錘式彎舉', true),
  photo('Standing_Dumbbell_Triceps_Extension', '啞鈴頭後伸展'),
  photo('Dumbbell_Lunges', '啞鈴弓箭步', true),
  photo('Goblet_Squat', '高腳杯深蹲'),
  photo('One-Arm_Kettlebell_Swings', '壺鈴擺盪'),
];

export const findMachine = (name: string) => GYM_MACHINES.find((m) => m.name === name);
