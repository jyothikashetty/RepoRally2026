import React from 'react';
import {
  Activity,
  ArrowRight,
  Check,
  FileWarning,
  HeartPulse,
  Moon,
  Sparkles,
  Sun,
  Sunrise,
  User,
  Users,
} from 'lucide-react';
import { useCareBridge } from '../../context/CareBridgeContext';

/** 1. Read Discharge Summary: Messy paper -> glowing checkmarks */
export const ReadSummaryMiniScene: React.FC = () => {
  return (
    <div className="flex items-center justify-center gap-4 rounded-2xl border border-teal-800/10 bg-gradient-to-r from-amber-50/70 via-white to-[#ECFDF5] px-4 py-4">
      <div className="gentle-float relative flex h-16 w-14 -rotate-6 flex-col justify-center gap-1 rounded-xl border border-amber-500/35 bg-white p-2 shadow-sm">
        <FileWarning className="h-4 w-4 text-[#D97706]" />
        <div className="h-1 w-8 rounded bg-slate-300" />
        <div className="h-1 w-6 rounded bg-slate-200" />
        <div className="h-1 w-9 rounded bg-slate-300" />
      </div>

      <div className="flex items-center gap-1 text-[#0D9488]">
        <Sparkles className="h-4 w-4" />
        <ArrowRight className="travel-dot-anim h-5 w-5" />
      </div>

      <div className="flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{ animationDelay: `${i * 0.35}s` }}
            className="gentle-float flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D9488] text-white shadow-sm"
          >
            <Check className="h-5 w-5 stroke-[2.5]" />
          </div>
        ))}
      </div>
    </div>
  );
};

/** 2. Medicine Schedule: 3D capsule visual with Morning/Afternoon/Night icons */
export const MedicineScheduleMiniScene: React.FC = () => {
  const { t } = useCareBridge();

  return (
    <div className="grid grid-cols-3 gap-3 rounded-2xl border border-teal-800/10 bg-gradient-to-r from-amber-50/50 via-white to-[#ECFDF5]/80 p-4 text-center">
      <div className="flex flex-col items-center gap-1.5">
        <div className="pill-3d-bob flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-[#D97706] shadow-sm">
          <Sunrise className="h-5 w-5" />
        </div>
        <span className="text-xs font-bold text-[#0F172A]">{t.medicines.morning}</span>
      </div>

      <div className="flex flex-col items-center gap-1.5">
        <div
          style={{ animationDelay: '0.6s' }}
          className="pill-3d-bob flex h-11 w-11 items-center justify-center rounded-2xl bg-[#CCFBF1] text-[#0D9488] shadow-sm"
        >
          <Sun className="h-5 w-5" />
        </div>
        <span className="text-xs font-bold text-[#0F172A]">{t.medicines.afternoon}</span>
      </div>

      <div className="flex flex-col items-center gap-1.5">
        <div
          style={{ animationDelay: '1.2s' }}
          className="pill-3d-bob flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-800 text-white shadow-sm"
        >
          <Moon className="h-5 w-5" />
        </div>
        <span className="text-xs font-bold text-[#0F172A]">{t.medicines.night}</span>
      </div>
    </div>
  );
};

/** 3. Warning Signs & Checkups: Animated pulse rings (Amber = Call Doctor, Green = Normal) */
export const WarningCheckupsMiniScene: React.FC = () => {
  const { t } = useCareBridge();

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="flex items-center gap-3.5 rounded-2xl border border-amber-500/30 bg-[#FFFBEB] px-4 py-3">
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
          <span className="pulse-ring-anim absolute inset-0 rounded-full bg-amber-400/50" />
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#D97706] text-white">
            <Activity className="h-5 w-5" />
          </div>
        </div>
        <span className="text-sm font-bold text-[#B45309]">{t.checkups.callDoctorTag}</span>
      </div>

      <div className="flex items-center gap-3.5 rounded-2xl border border-teal-700/20 bg-[#ECFDF5] px-4 py-3">
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
          <span className="pulse-ring-anim absolute inset-0 rounded-full bg-teal-400/45" />
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#0D9488] text-white">
            <HeartPulse className="h-5 w-5" />
          </div>
        </div>
        <span className="text-sm font-bold text-[#0F766E]">{t.checkups.normalTag}</span>
      </div>
    </div>
  );
};

/** 4. Family Share: Animated connection linking patient to family avatars */
export const FamilyShareMiniScene: React.FC = () => {
  const { t } = useCareBridge();

  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-teal-800/10 bg-gradient-to-r from-white via-[#ECFDF5]/60 to-white px-5 py-4">
      <div className="flex flex-col items-center gap-1">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F172A] text-white shadow-sm">
          <User className="h-6 w-6" />
        </div>
        <span className="text-xs font-bold text-[#0F172A]">{t.family.patientLabel}</span>
      </div>

      <div className="flex flex-1 items-center justify-center gap-2">
        <div className="h-0.5 flex-1 bg-teal-200" />
        <div className="travel-dot-anim h-3 w-3 rounded-full bg-[#0D9488] shadow-sm" />
        <div className="h-0.5 flex-1 bg-teal-200" />
      </div>

      <div className="flex flex-col items-center gap-1">
        <div className="gentle-float flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0D9488] text-white shadow-sm">
          <Users className="h-6 w-6" />
        </div>
        <span className="text-xs font-bold text-[#0F766E]">{t.family.caregiverLabel}</span>
      </div>
    </div>
  );
};

/** 5. Ask a Question: Friendly animated 3D medical guide mascot */
export const AskGuideMiniScene: React.FC = () => {
  return (
    <div className="flex items-center justify-center py-1">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <span className="pulse-ring-anim absolute inset-0 rounded-full bg-[#0D9488]/25" />
        <div className="pill-3d-bob relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0D9488] to-[#0F766E] text-white shadow-md">
          <HeartPulse className="h-7 w-7" />
        </div>
      </div>
    </div>
  );
};
