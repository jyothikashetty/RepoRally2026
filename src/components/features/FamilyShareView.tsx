import React, { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { useCareBridge } from '../../context/CareBridgeContext';
import { AboutFeatureBanner } from '../common/AboutFeatureBanner';
import { FamilyShareMiniScene } from '../three/FeatureMiniScenes';

export const FamilyShareView: React.FC = () => {
  const { t, medicines, checkups } = useCareBridge();
  const [copied, setCopied] = useState(false);

  const takenCount = medicines.filter((m) => m.taken).length;
  const nextCheckup = checkups.find((c) => !c.done);

  const message = [
    t.family.shareHeader,
    `${t.family.takenLabel}: ${takenCount} / ${medicines.length}`,
    `${t.family.nextVisitLabel}: ${
      nextCheckup ? `${nextCheckup.title} (${nextCheckup.whenLabel})` : t.checkups.doneTag
    }`,
    t.safetyBadge,
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      // Clipboard fallback handled gracefully by visual state
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="space-y-5">
      <AboutFeatureBanner featureId="family" icon={<Share2 className="h-5 w-5" />} />

      {/* Animated Patient <-> Family Connection */}
      <FamilyShareMiniScene />

      <section className="calm-card space-y-4 rounded-3xl p-4 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-[#ECFDF5] p-3.5">
            <div className="text-xs font-bold text-[#0F766E]">{t.family.takenLabel}</div>
            <div className="mt-1 text-2xl font-extrabold text-[#0F172A]">
              {takenCount} / {medicines.length}
            </div>
          </div>

          <div className="rounded-2xl bg-[#FFFBEB] p-3.5">
            <div className="text-xs font-bold text-[#B45309]">{t.family.nextVisitLabel}</div>
            <div className="mt-1 text-sm font-bold text-[#0F172A]">
              {nextCheckup ? `${nextCheckup.title} · ${nextCheckup.whenLabel}` : t.checkups.doneTag}
            </div>
          </div>
        </div>

        <pre className="whitespace-pre-wrap rounded-2xl border border-slate-200 bg-[#FAF9F6] p-4 text-sm leading-relaxed text-[#0F172A]">
          {message}
        </pre>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F766E]"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          <span>{copied ? t.family.copiedTag : t.family.copyBtn}</span>
        </button>
      </section>
    </div>
  );
};
