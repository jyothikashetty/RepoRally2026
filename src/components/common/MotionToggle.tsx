import React from 'react';
import { Pause, Play } from 'lucide-react';
import { useCareBridge } from '../../context/CareBridgeContext';

export const MotionToggle: React.FC = () => {
  const { motionPaused, toggleMotionPaused, t } = useCareBridge();

  return (
    <button
      type="button"
      onClick={toggleMotionPaused}
      aria-pressed={motionPaused}
      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
        motionPaused
          ? 'border-[#0F172A]/25 bg-[#0F172A] text-white'
          : 'border-slate-200 bg-white text-[#0F172A] hover:bg-[#ECFDF5]'
      }`}
    >
      {motionPaused ? (
        <Play className="h-3.5 w-3.5 shrink-0" />
      ) : (
        <Pause className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
      )}
      <span>{motionPaused ? t.resumeAnimation : t.pauseAnimation}</span>
    </button>
  );
};
