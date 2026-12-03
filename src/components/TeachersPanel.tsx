import React, { useState } from 'react';
import { Plus, Trash2, UserCheck, Star, Info } from 'lucide-react';
import { ProjectState, Teacher } from '../types';

interface Props {
  state: ProjectState;
  setState: React.Dispatch<React.SetStateAction<ProjectState>>;
}

export const TeachersPanel: React.FC<Props> = ({ state, setState }) => {
  const [name, setName] = useState('');
  const [initial, setInitial] = useState('');
  const [priority, setPriority] = useState<number>(1);
  const [email, setEmail] = useState('');

  const addTeacher = () => {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const trimmedInitial = initial.trim() || trimmedName.split(' ').map((n) => n[0]).join('').toUpperCase();

    const newTeacher: Teacher = {
      id: `tch-${Date.now()}`,
      name: trimmedName,
      initial: trimmedInitial,
      priority,
      email: email.trim(),
      prefs: [],
    };

    setState((prev) => ({ ...prev, teachers: [...prev.teachers, newTeacher] }));
    setName('');
    setInitial('');
    setEmail('');
  };

  const removeTeacher = (id: string) => {
    setState((prev) => ({
      ...prev,
      teachers: prev.teachers.filter((t) => t.id !== id),
    }));
  };

  const updatePriority = (id: string, newPrio: number) => {
    setState((prev) => ({
      ...prev,
      teachers: prev.teachers.map((t) => (t.id === id ? { ...t, priority: Math.max(1, newPrio) } : t)),
    }));
  };

  const toggleSlotPreference = (teacherId: string, day: string, slotIndex: number) => {
    setState((prev) => ({
      ...prev,
      teachers: prev.teachers.map((t) => {
        if (t.id !== teacherId) return t;

        const existingIdx = t.prefs.findIndex((p) => p.day === day && p.slotIndex === slotIndex);
        let updatedPrefs = [...t.prefs];

        if (existingIdx >= 0) {
          // Remove if clicked again
          updatedPrefs.splice(existingIdx, 1);
        } else {
          // Add to preference list
          updatedPrefs.push({ day, slotIndex });
        }

        return { ...t, prefs: updatedPrefs };
      }),
    }));
  };

  const sortedTeachers = [...state.teachers].sort((a, b) => a.priority - b.priority);

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="font-serif text-2xl font-bold text-slate-900">Faculty & Priority Settings</h2>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          Assign teacher priority ranks (1 = highest preference priority). Use the interactive slot matrices below to mark individual teacher preferred teaching windows (1st choice, 2nd choice, etc.).
        </p>
      </div>

      {/* Add Teacher Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
          <UserCheck className="w-5 h-5 text-amber-600" />
          <h3 className="font-serif font-bold text-slate-900">Add Faculty Member</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              Full Name & Title
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTeacher()}
              placeholder="e.g. Prof. Dr. M. A. H. Khan"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 bg-slate-50"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              Initial / Code
            </label>
            <input
              type="text"
              value={initial}
              onChange={(e) => setInitial(e.target.value)}
              placeholder="e.g. MAHK"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 bg-slate-50"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              Priority Rank (1=Highest)
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                min="1"
                value={priority}
                onChange={(e) => setPriority(parseInt(e.target.value) || 1)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 bg-slate-50"
              />
              <button
                onClick={addTeacher}
                className="flex items-center gap-1 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg text-sm transition-colors shadow-sm shrink-0"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Teachers List & Preference Grids */}
      <div className="space-y-4">
        {sortedTeachers.map((teacher) => (
          <div key={teacher.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex items-center justify-between gap-4 flex-wrap pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-600 to-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center shadow-inner shrink-0">
                  #{teacher.priority}
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-base flex items-center gap-2">
                    {teacher.name}
                    <span className="text-xs font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                      {teacher.initial}
                    </span>
                  </h4>
                  {teacher.email && <p className="text-xs text-slate-500">{teacher.email}</p>}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                  <span>Priority Rank:</span>
                  <input
                    type="number"
                    min="1"
                    value={teacher.priority}
                    onChange={(e) => updatePriority(teacher.id, parseInt(e.target.value) || 1)}
                    className="w-12 text-center rounded border border-slate-300 py-0.5 font-bold text-slate-800 bg-white"
                  />
                </div>
                <button
                  onClick={() => removeTeacher(teacher.id)}
                  className="text-slate-400 hover:text-red-600 p-1.5 rounded hover:bg-red-50 transition-colors"
                  title="Remove faculty member"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Interactive Preference Grid */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-slate-600 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  Preferred Teaching Slot Matrix
                </p>
                <p className="text-[11px] text-slate-400">
                  Click slot cells in order of preference (1st, 2nd choice...). Click again to unselect.
                </p>
              </div>

              {state.days.length > 0 && state.slots.length > 0 ? (
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-center text-xs border-collapse">
                    <thead className="bg-slate-100 text-slate-600 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="p-2 border-r border-slate-200 text-left w-24">Day</th>
                        {state.slots.map((slot) => (
                          <th key={slot.id} className="p-2 border-r border-slate-200 font-normal">
                            {slot.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {state.days.map((day) => (
                        <tr key={day}>
                          <td className="p-2 border-r border-slate-200 font-medium text-slate-700 text-left bg-slate-50">
                            {day}
                          </td>
                          {state.slots.map((_, slotIdx) => {
                            const rank = teacher.prefs.findIndex(
                              (p) => p.day === day && p.slotIndex === slotIdx
                            );
                            const isSelected = rank >= 0;

                            return (
                              <td
                                key={slotIdx}
                                onClick={() => toggleSlotPreference(teacher.id, day, slotIdx)}
                                className={`p-2 border-r border-slate-200 cursor-pointer select-none font-bold transition-colors text-center ${
                                  isSelected
                                    ? 'bg-amber-400 text-slate-950 hover:bg-amber-500 shadow-inner'
                                    : 'hover:bg-slate-100 text-slate-300'
                                }`}
                              >
                                {isSelected ? (
                                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-900 text-amber-300 text-[10px]">
                                    {rank + 1}
                                  </span>
                                ) : (
                                  '+'
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-500 flex items-center gap-2">
                  <Info className="w-4 h-4 text-slate-400" />
                  Please add days and time slots first to enable teacher slot preference ranking.
                </div>
              )}
            </div>
          </div>
        ))}

        {sortedTeachers.length === 0 && (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-400 text-sm italic">
            No faculty members added yet. Add teachers above to assign class responsibilities.
          </div>
        )}
      </div>
    </div>
  );
};
