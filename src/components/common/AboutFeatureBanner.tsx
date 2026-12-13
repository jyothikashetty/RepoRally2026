import React from 'react';
import { Info } from 'lucide-react';
import { useCareBridge } from '../../context/CareBridgeContext';
import { FeatureId } from '../../types/carebridge';

interface AboutFeatureBannerProps {
  featureId: FeatureId;
  icon: React.ReactNode;
}

export const AboutFeatureBanner: React.FC<AboutFeatureBannerProps> = ({ featureId, icon }) => {
  const { t } = useCareBridge();
  const copy = t.features[featureId];

  return (
    <section
      aria-label={copy.title}
      className="calm-card rounded-3xl border border-teal-800/15 bg-gradient-to-r from-[#ECFDF5]/85 via-white to-[#F8FAFC] p-4 sm:p-5"
    >
      <div className="flex items-start gap-3.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#0D9488] text-white shadow-sm">
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[#0D9488]">
            <Info className="h-3 w-3 shrink-0" />
            <span>{t.aboutLabel}</span>
          </div>
          <h1 className="font-serif text-lg font-bold text-[#0F172A] sm:text-xl">
            {copy.title}
          </h1>
          <p className="mt-1 text-sm leading-snug text-slate-700">{copy.aboutTwoSentences}</p>
        </div>
      </div>
    </section>
  );
};
