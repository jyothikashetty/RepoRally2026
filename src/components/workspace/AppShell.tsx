import React from 'react';
import {
  AlertCircle,
  FileText,
  HeartPulse,
  HelpCircle,
  Home,
  Pill,
  Share2,
} from 'lucide-react';
import { useCareBridge } from '../../context/CareBridgeContext';
import { FeatureId } from '../../types/carebridge';
import { AppFooter } from '../common/AppFooter';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { MotionToggle } from '../common/MotionToggle';
import { AskQuestionView } from '../features/AskQuestionView';
import { FamilyShareView } from '../features/FamilyShareView';
import { MedicineScheduleView } from '../features/MedicineScheduleView';
import { ReadSummaryView } from '../features/ReadSummaryView';
import { WarningCheckupsView } from '../features/WarningCheckupsView';

const TABS: Array<{ id: FeatureId; icon: React.ReactNode }> = [
  { id: 'reader', icon: <FileText className="h-4 w-4 shrink-0" /> },
  { id: 'medicines', icon: <Pill className="h-4 w-4 shrink-0" /> },
  { id: 'checkups', icon: <AlertCircle className="h-4 w-4 shrink-0" /> },
  { id: 'family', icon: <Share2 className="h-4 w-4 shrink-0" /> },
  { id: 'ask', icon: <HelpCircle className="h-4 w-4 shrink-0" /> },
];

export const AppShell: React.FC = () => {
  const { activeFeature, setActiveFeature, goHome, t } = useCareBridge();

  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#FAF9F6]/95 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={goHome}
                className="flex items-center gap-2 rounded-xl text-left transition hover:opacity-80"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0D9488] text-white shadow-sm">
                  <HeartPulse className="h-5 w-5" />
                </div>
                <span className="font-serif text-lg font-bold text-[#0F172A]">
                  {t.brandName}
                </span>
              </button>

              <button
                type="button"
                onClick={goHome}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Home className="h-3.5 w-3.5" />
                <span>{t.backToHome}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <LanguageSwitcher />
              <MotionToggle />
            </div>
          </div>

          <nav
            aria-label={t.brandName}
            className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-3"
          >
            {TABS.map((tab) => {
              const active = activeFeature === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFeature(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'bg-[#0D9488] text-white shadow-sm'
                      : 'border border-slate-200/90 bg-white text-[#0F172A] hover:bg-[#ECFDF5] hover:text-[#0F766E]'
                  }`}
                >
                  {tab.icon}
                  <span className="whitespace-normal text-left leading-snug">
                    {t.features[tab.id].navLabel}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-5 px-4 py-6 sm:px-6">
        <div className="rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-2.5 text-xs font-semibold text-[#0F172A] shadow-sm sm:text-sm">
          {t.patientChip}
        </div>

        {activeFeature === 'reader' && <ReadSummaryView />}
        {activeFeature === 'medicines' && <MedicineScheduleView />}
        {activeFeature === 'checkups' && <WarningCheckupsView />}
        {activeFeature === 'family' && <FamilyShareView />}
        {activeFeature === 'ask' && <AskQuestionView />}
      </main>

      <AppFooter />
    </div>
  );
};
