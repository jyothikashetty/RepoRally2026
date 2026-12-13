import React from 'react';
import { ArrowRight, HeartPulse } from 'lucide-react';
import { useCareBridge } from '../../context/CareBridgeContext';
import { AppFooter } from '../common/AppFooter';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { MotionToggle } from '../common/MotionToggle';
import { HeroStoryCharacter3D } from '../three/HeroStoryCharacter3D';

export const Homepage: React.FC = () => {
  const { t, enterApp } = useCareBridge();

  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0D9488] text-white shadow-sm">
            <HeartPulse className="h-5 w-5" />
          </div>
          <span className="font-serif text-lg font-bold text-[#0F172A]">{t.brandName}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <LanguageSwitcher />
          <MotionToggle />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-6 text-center sm:px-6">
        <HeroStoryCharacter3D />

        <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
          {t.brandName}
        </h1>

        <p className="mt-3 max-w-xl text-lg text-slate-700 sm:text-xl">{t.home.sentence}</p>

        <button
          type="button"
          onClick={() => enterApp('reader')}
          className="mt-7 inline-flex items-center gap-3 rounded-2xl bg-[#0D9488] px-8 py-4 text-base font-bold text-white shadow-[0_12px_30px_-8px_rgba(13,148,136,0.55)] transition hover:bg-[#0F766E] sm:text-lg"
        >
          <span>{t.home.cta}</span>
          <ArrowRight className="h-5 w-5" />
        </button>
      </main>

      <AppFooter />
    </div>
  );
};
