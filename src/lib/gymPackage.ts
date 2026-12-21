import type { WorkoutEntry } from '@/types';
import type { GymPackage } from './store';

// 自主訓練不扣堂數；沒有標記類型的舊紀錄視為教練課
export function countPackageSessions(entries: WorkoutEntry[], pkg: GymPackage) {
  const recorded = entries.filter(
    (e) => (e.type === 'gym' || e.actualType === 'gym') && e.date >= pkg.startDate && e.gymMode !== 'self'
  ).length;
  return recorded + (pkg.offset ?? 0);
}
