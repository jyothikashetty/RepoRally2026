import React from 'react';
import { AlertTriangle, CheckCircle2, Moon, Pill, Sun, Sunrise } from 'lucide-react';
import { useCareBridge } from '../../context/CareBridgeContext';
import { TimeOfDay } from '../../types/carebridge';
import { AboutFeatureBanner } from '../common/AboutFeatureBanner';
import { MedicineScheduleMiniScene } from '../three/FeatureMiniScenes';

export const MedicineScheduleView: React.FC = () => {
  const { t, medicines, toggleMedicineTaken } = useCareBridge();

  const takenCount = medicines.filter((m) => m.taken).length;
  const totalCount = medicines.length;
  const pct = totalCount === 0 ? 0 : Math.round((takenCount / totalCount) * 100);

  const slots: Array<{ slot: TimeOfDay; label: string; icon: React.ReactNode }> = [
    { slot: 'morning', label: t.medicines.morning, icon: <Sunrise className="h-4 w-4 text-[#D97706]" /> },
    { slot: 'afternoon', label: t.medicines.afternoon, icon: <Sun className="h-4 w-4 text-[#0D9488]" /> },
    { slot: 'night', label: t.medicines.night, icon: <Moon className="h-4 w-4 text-[#0F172A]" /> },
  ];

  return (
    <div className="space-y-5">
      <AboutFeatureBanner featureId="medicines" icon={<Pill className="h-5 w-5" />} />

      {/* 3D Animated Time-of-Day Capsules */}
      <MedicineScheduleMiniScene />

      {/* Progress Strip */}
      <div className="calm-card rounded-2xl p-4">
        <div className="flex items-center justify-between text-sm font-bold text-[#0F172A]">
          <span>{t.medicines.takenCountLabel}</span>
          <span className="text-[#0D9488]">
            {takenCount} / {totalCount} ({pct}%)
          </span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-[#0D9488] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Time-of-Day Pill Cards */}
      <div className="space-y-4">
        {slots.map((s) => {
          const list = medicines.filter((m) => m.timeOfDay === s.slot);
          return (
            <section key={s.slot} className="calm-card rounded-3xl p-4 sm:p-5">
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                {s.icon}
                <span>{s.label}</span>
              </div>

              {list.length === 0 ? (
                <div className="rounded-xl bg-[#FAF9F6] px-3 py-2 text-xs text-slate-500">
                  {t.medicines.noneLabel}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {list.map((med) => (
                    <div
                      key={med.id}
                      className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5 transition ${
                        med.taken
                          ? 'border-teal-700/20 bg-[#ECFDF5]'
                          : med.needsDoctorCheck
                            ? 'border-amber-500/35 bg-[#FFFBEB]'
                            : 'border-slate-200 bg-[#FAF9F6]'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-base font-bold text-[#0F172A]">{med.name}</span>
                          {med.needsDoctorCheck && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-bold text-[#B45309]">
                              <AlertTriangle className="h-3 w-3 text-[#D97706]" />
                              {t.medicines.doctorCheckTag}
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-[#0D9488]">{med.shortRule}</div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleMedicineTaken(med.id)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                          med.taken
                            ? 'bg-white text-[#0F766E] ring-1 ring-teal-700/25'
                            : 'bg-[#0D9488] text-white shadow-sm hover:bg-[#0F766E]'
                        }`}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        <span>{med.taken ? t.medicines.takenTag : t.medicines.markTaken}</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
