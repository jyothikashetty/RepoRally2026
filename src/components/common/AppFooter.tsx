import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useCareBridge } from '../../context/CareBridgeContext';

export const AppFooter: React.FC = () => {
  const { t } = useCareBridge();

  return (
    <footer className="relative z-10 mt-auto border-t border-slate-200/80 bg-white/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-bold text-[#0F766E] ring-1 ring-teal-700/15">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#0D9488]" />
          <span>{t.safetyBadge}</span>
        </span>
        <span className="text-xs text-slate-600">{t.safetyShort}</span>
      </div>
    </footer>
  );
};
