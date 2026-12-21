'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { GYM_MACHINES, MACHINE_GROUPS, type GymMachine } from '@/lib/gymMachines';

export function MachinePicker({ selected, onToggle, onClose }: {
  selected: string[];
  onToggle: (m: GymMachine) => void;
  onClose: () => void;
}) {
  const [group, setGroup] = useState<GymMachine['group']>(MACHINE_GROUPS[0]);
  const count = GYM_MACHINES.filter((m) => selected.includes(m.name)).length;

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-gray-900">
      <div className="w-full max-w-[480px] mx-auto px-4 pt-12 pb-3 border-b border-gray-700/50">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-white">選擇動作</h2>
          <button onClick={onClose} className="px-4 py-1.5 bg-emerald-500 text-white text-sm font-semibold rounded-xl">
            完成{count > 0 && `（${count}）`}
          </button>
        </div>
        <div className="flex gap-1 bg-gray-800 rounded-xl p-1">
          {MACHINE_GROUPS.map((g) => (
            <button key={g} onClick={() => setGroup(g)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${group === g ? 'bg-gray-600 text-white' : 'text-gray-400'}`}>
              {g === '自由重量' ? '自由' : g}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="w-full max-w-[480px] mx-auto grid grid-cols-2 gap-3 p-4 pb-24">
          {GYM_MACHINES.filter((m) => m.group === group).map((m) => {
            const on = selected.includes(m.name);
            return (
              <button key={m.id} onClick={() => onToggle(m)} aria-pressed={on}
                className={`relative rounded-2xl overflow-hidden bg-gray-800 text-left ${on ? 'ring-2 ring-emerald-500' : ''}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.image} alt={m.name} loading="lazy"
                  className={`w-full bg-white ${m.image.startsWith('/machines/') ? 'aspect-square object-contain p-1' : 'aspect-[3/2] object-cover'}`} />
                <p className="px-3 py-2 text-sm font-medium text-white">{m.name}</p>
                {on && <span className="absolute top-2 right-2 bg-emerald-500 rounded-full p-1"><Check size={14} className="text-white" /></span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
