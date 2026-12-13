import React from 'react';
import { AlertCircle, Calendar, CheckCircle2, PhoneCall, ShieldCheck } from 'lucide-react';
import { useCareBridge } from '../../context/CareBridgeContext';
import { AboutFeatureBanner } from '../common/AboutFeatureBanner';
import { WarningCheckupsMiniScene } from '../three/FeatureMiniScenes';

export const WarningCheckupsView: React.FC = () => {
  const { t, checkups, toggleCheckupDone } = useCareBridge();

  return (
    <div className="space-y-5">
      <AboutFeatureBanner featureId="checkups" icon={<AlertCircle className="h-5 w-5" />} />

      {/* Animated Pulse Visuals: Amber Call Doctor vs Green Normal Recovery */}
      <WarningCheckupsMiniScene />

      {/* Visual Split: Call Doctor vs Normal Recovery */}
      <div className="grid gap-4 sm:grid-cols-2">
        <section className="calm-card rounded-3xl border border-amber-500/35 bg-[#FFFBEB]/85 p-4 sm:p-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#B45309]">
            <PhoneCall className="h-4 w-4 text-[#D97706]" />
            <span>{t.checkups.callDoctorTitle}</span>
          </div>
          <ul className="space-y-2">
            {t.checkups.warningSigns.map((sign, i) => (
              <li
                key={i}
                className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2 text-sm font-medium text-[#0F172A]"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#D97706]" />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="calm-card rounded-3xl border border-teal-700/20 bg-[#ECFDF5]/75 p-4 sm:p-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#0F766E]">
            <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
            <span>{t.checkups.normalTitle}</span>
          </div>
          <ul className="space-y-2">
            {t.checkups.normalSigns.map((sign, i) => (
              <li
                key={i}
                className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2 text-sm font-medium text-[#0F172A]"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#0D9488]" />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Upcoming Checkup Timeline */}
      <section className="calm-card rounded-3xl p-4 sm:p-5">
        <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#0F172A]">
          <Calendar className="h-4 w-4 text-[#0D9488]" />
          <span>{t.checkups.upcomingTitle}</span>
        </div>

        <div className="space-y-2.5">
          {checkups.map((chk) => (
            <div
              key={chk.id}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5 ${
                chk.done
                  ? 'border-teal-700/20 bg-[#ECFDF5]'
                  : 'border-amber-500/30 bg-[#FAF9F6]'
              }`}
            >
              <div>
                <div className="text-xs font-bold text-[#0D9488]">{chk.whenLabel}</div>
                <div
                  className={`text-base font-bold ${
                    chk.done ? 'text-slate-500 line-through' : 'text-[#0F172A]'
                  }`}
                >
                  {chk.title}
                </div>
                <div className="text-sm text-slate-600">{chk.prepTip}</div>
              </div>

              <button
                type="button"
                onClick={() => toggleCheckupDone(chk.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                  chk.done
                    ? 'bg-white text-[#0F766E] ring-1 ring-teal-700/25'
                    : 'bg-[#0D9488] text-white hover:bg-[#0F766E]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{chk.done ? t.checkups.doneTag : t.checkups.markDone}</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
