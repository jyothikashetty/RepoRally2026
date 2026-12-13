import React, { useState } from 'react';
import { HelpCircle, Search } from 'lucide-react';
import { useCareBridge } from '../../context/CareBridgeContext';
import { AboutFeatureBanner } from '../common/AboutFeatureBanner';
import { AskGuideMiniScene } from '../three/FeatureMiniScenes';

export const AskQuestionView: React.FC = () => {
  const { t } = useCareBridge();
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(t.ask.glossary[0]?.id ?? '');

  const q = query.trim().toLowerCase();
  const entry = q
    ? t.ask.glossary.find(
        (g) =>
          g.term.toLowerCase().includes(q) ||
          g.bullets.some((b) => b.toLowerCase().includes(q))
      )
    : t.ask.glossary.find((g) => g.id === selectedId) ?? t.ask.glossary[0];

  const bullets = entry ? entry.bullets : t.ask.fallbackBullets;

  return (
    <div className="space-y-5">
      <AboutFeatureBanner featureId="ask" icon={<HelpCircle className="h-5 w-5" />} />

      <div className="calm-card rounded-3xl p-4 sm:p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.ask.placeholder}
            className="w-full rounded-2xl border border-slate-300 bg-[#FAF9F6] py-2.5 pl-10 pr-4 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
          />
        </div>

        <div className="mt-4">
          <div className="mb-2 text-xs font-bold text-slate-500">{t.ask.tapPrompt}</div>
          <div className="flex flex-wrap gap-2">
            {t.ask.glossary.map((item) => {
              const active = !q && selectedId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSelectedId(item.id);
                  }}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? 'bg-[#0D9488] text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-[#0F172A] hover:bg-[#ECFDF5]'
                  }`}
                >
                  {item.term}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Animated Medical Guide + 2-Bullet Plain Answer */}
      <div className="calm-card flex flex-col items-center gap-4 rounded-3xl border-2 border-teal-700/15 bg-gradient-to-br from-[#ECFDF5]/70 to-white p-5 sm:flex-row sm:items-start">
        <AskGuideMiniScene />

        <div className="flex-1 space-y-2">
          {entry && <div className="text-base font-bold text-[#0F172A]">{entry.term}</div>}
          <ul className="space-y-2">
            {bullets.map((b, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm font-medium text-slate-700 sm:text-base">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#0D9488]" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
