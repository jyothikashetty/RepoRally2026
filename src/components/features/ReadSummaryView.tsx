import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { useCareBridge } from '../../context/CareBridgeContext';
import { AboutFeatureBanner } from '../common/AboutFeatureBanner';
import { ReadSummaryMiniScene } from '../three/FeatureMiniScenes';

export const ReadSummaryView: React.FC = () => {
  const {
    t,
    extractedSteps,
    addCustomNoteToReader,
    saveExtractedToMedicines,
    setActiveFeature,
  } = useCareBridge();

  const fileRef = useRef<HTMLInputElement | null>(null);
  const [pasteText, setPasteText] = useState('');
  const [showOriginal, setShowOriginal] = useState(false);
  const [checkedOriginal, setCheckedOriginal] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleFile = (file?: File) => {
    if (!file) return;
    setSavedNotice(false);
    if (file.type.startsWith('text/') || file.name.endsWith('.txt')) {
      const reader = new FileReader();
      reader.onload = () => {
        const text = typeof reader.result === 'string' ? reader.result : '';
        if (text.trim()) addCustomNoteToReader(text.split('\n')[0] || file.name);
      };
      reader.readAsText(file);
    } else {
      addCustomNoteToReader(file.name);
    }
  };

  const handleSimplify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pasteText.trim()) return;
    setSavedNotice(false);
    addCustomNoteToReader(pasteText);
    setPasteText('');
  };

  const handleSave = () => {
    if (!checkedOriginal) return;
    const count = saveExtractedToMedicines();
    if (count > 0) {
      setSavedNotice(true);
      setCheckedOriginal(false);
    }
  };

  const pendingToSave = extractedSteps.some((s) => !s.addedToSchedule);

  return (
    <div className="space-y-5">
      <AboutFeatureBanner featureId="reader" icon={<FileText className="h-5 w-5" />} />

      {/* Animated Visual: Messy Paper -> Clean Checkmarks */}
      <ReadSummaryMiniScene />

      {/* Safety Badge + Original Paper Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-teal-800/15 bg-[#ECFDF5] px-4 py-2.5 text-xs font-bold text-[#0F766E]">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
          {t.safetyBadge}
        </span>
        <button
          type="button"
          onClick={() => setShowOriginal((v) => !v)}
          className="text-[#0D9488] underline"
        >
          {showOriginal ? t.reader.hideOriginalBtn : t.reader.viewOriginalBtn}
        </button>
      </div>

      {showOriginal && (
        <pre className="calm-card whitespace-pre-wrap rounded-2xl p-4 font-mono text-xs leading-relaxed text-[#0F172A]">
          {t.reader.originalSample}
        </pre>
      )}

      {/* Compact Upload / Paste Bar */}
      <form onSubmit={handleSimplify} className="calm-card flex flex-wrap items-center gap-2.5 rounded-3xl p-4">
        <input
          ref={fileRef}
          type="file"
          accept=".txt,.pdf,.png,.jpg,.jpeg"
          onChange={(e) => handleFile(e.target.files?.[0])}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-3.5 py-2.5 text-xs font-bold text-white hover:bg-[#0F766E] sm:text-sm"
        >
          <Upload className="h-4 w-4" />
          <span>{t.reader.uploadBtn}</span>
        </button>

        <input
          type="text"
          value={pasteText}
          onChange={(e) => setPasteText(e.target.value)}
          placeholder={t.reader.pastePlaceholder}
          className="min-w-[200px] flex-1 rounded-xl border border-slate-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
        />

        <button
          type="submit"
          disabled={!pasteText.trim()}
          className="rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-bold text-white disabled:bg-slate-300 sm:text-sm"
        >
          {t.reader.simplifyBtn}
        </button>
      </form>

      {/* Clean Step Cards */}
      <div className="space-y-3">
        {extractedSteps.map((step) => (
          <div
            key={step.id}
            className={`calm-card flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
              step.addedToSchedule
                ? 'border-teal-700/20 bg-[#ECFDF5]'
                : step.unclear
                  ? 'border-amber-500/40 bg-[#FFFBEB]'
                  : ''
            }`}
          >
            <div>
              <div className="text-base font-bold text-[#0F172A]">{step.name}</div>
              <div className="text-sm font-medium text-[#0D9488]">{step.shortRule}</div>
            </div>

            {step.addedToSchedule ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0F766E] ring-1 ring-teal-700/20">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />
                {t.reader.addedTag}
              </span>
            ) : step.unclear ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#B45309]">
                <AlertTriangle className="h-3.5 w-3.5 text-[#D97706]" />
                {t.reader.unclearTag}
              </span>
            ) : null}
          </div>
        ))}
      </div>

      {/* Verification Checkbox + Save */}
      {pendingToSave && (
        <div className="calm-card space-y-3 rounded-3xl p-4 sm:p-5">
          <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold text-[#0F172A]">
            <input
              type="checkbox"
              checked={checkedOriginal}
              onChange={(e) => setCheckedOriginal(e.target.checked)}
              className="h-5 w-5 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488]"
            />
            <span>{t.reader.confirmCheck}</span>
          </label>

          <button
            type="button"
            disabled={!checkedOriginal}
            onClick={handleSave}
            className="rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {t.reader.saveBtn}
          </button>
        </div>
      )}

      {savedNotice && (
        <button
          type="button"
          onClick={() => setActiveFeature('medicines')}
          className="flex w-full items-center justify-between rounded-2xl border border-teal-700/20 bg-[#ECFDF5] px-4 py-3 text-sm font-bold text-[#0F766E]"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
            {t.reader.savedToast}
          </span>
          <span className="underline">{t.features.medicines.navLabel} →</span>
        </button>
      )}
    </div>
  );
};
