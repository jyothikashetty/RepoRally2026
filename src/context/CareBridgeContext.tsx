import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getDictionary, TranslationDictionary } from '../i18n';
import {
  CheckupReminder,
  ExtractedStep,
  FeatureId,
  LanguageCode,
  MedicineItem,
  TimeOfDay,
} from '../types/carebridge';

type ViewMode = 'home' | 'app';

interface CustomStepRecord {
  id: string;
  timeOfDay: TimeOfDay;
  name: string;
  shortRule: string;
  addedToSchedule: boolean;
}

interface CareBridgeContextValue {
  viewMode: ViewMode;
  activeFeature: FeatureId;
  language: LanguageCode;
  t: TranslationDictionary;
  motionPaused: boolean;
  medicines: MedicineItem[];
  extractedSteps: ExtractedStep[];
  checkups: CheckupReminder[];
  setLanguage: (lang: LanguageCode) => void;
  toggleMotionPaused: () => void;
  enterApp: (feature?: FeatureId) => void;
  goHome: () => void;
  setActiveFeature: (feature: FeatureId) => void;
  toggleMedicineTaken: (id: string) => void;
  toggleCheckupDone: (id: string) => void;
  addCustomNoteToReader: (rawNote: string) => void;
  saveExtractedToMedicines: () => number;
}

const CareBridgeContext = createContext<CareBridgeContextValue | null>(null);

export const CareBridgeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [activeFeature, setActiveFeature] = useState<FeatureId>('reader');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [motionPaused, setMotionPaused] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  const [takenMap, setTakenMap] = useState<Record<string, boolean>>({ 'm-1': true });
  const [checkupDoneMap, setCheckupDoneMap] = useState<Record<string, boolean>>({});
  const [savedStepIds, setSavedStepIds] = useState<Record<string, boolean>>({});
  const [customSteps, setCustomSteps] = useState<CustomStepRecord[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (motionPaused) {
      root.classList.add('motion-paused');
    } else {
      root.classList.remove('motion-paused');
    }
  }, [motionPaused]);

  const t = useMemo(() => getDictionary(language), [language]);

  const extractedSteps = useMemo<ExtractedStep[]>(() => {
    const base = t.reader.steps.map((step) => ({
      ...step,
      addedToSchedule: Boolean(savedStepIds[step.id]),
    }));
    const custom: ExtractedStep[] = customSteps.map((cs) => ({
      id: cs.id,
      timeOfDay: cs.timeOfDay,
      name: cs.name,
      shortRule: cs.shortRule,
      unclear: true,
      addedToSchedule: cs.addedToSchedule,
    }));
    return [...custom, ...base];
  }, [t, savedStepIds, customSteps]);

  const medicines = useMemo<MedicineItem[]>(() => {
    const base: MedicineItem[] = t.medicines.items.map((m) => ({
      ...m,
      taken: takenMap[m.id] ?? m.taken,
    }));

    const addedFromReader: MedicineItem[] = extractedSteps
      .filter((step) => step.addedToSchedule)
      .map((step) => ({
        id: `from-${step.id}`,
        timeOfDay: step.timeOfDay,
        name: step.name,
        shortRule: step.shortRule,
        taken: Boolean(takenMap[`from-${step.id}`]),
        needsDoctorCheck: step.unclear,
      }));

    return [...base, ...addedFromReader];
  }, [t, takenMap, extractedSteps]);

  const checkups = useMemo<CheckupReminder[]>(() => {
    return t.checkups.items.map((chk) => ({
      ...chk,
      done: Boolean(checkupDoneMap[chk.id]),
    }));
  }, [t, checkupDoneMap]);

  const enterApp = (feature: FeatureId = 'reader') => {
    setActiveFeature(feature);
    setViewMode('app');
    window.scrollTo({ top: 0, behavior: motionPaused ? 'auto' : 'smooth' });
  };

  const goHome = () => {
    setViewMode('home');
    window.scrollTo({ top: 0, behavior: motionPaused ? 'auto' : 'smooth' });
  };

  const toggleMedicineTaken = (id: string) => {
    setTakenMap((prev) => ({
      ...prev,
      [id]: !(prev[id] ?? medicines.find((m) => m.id === id)?.taken ?? false),
    }));
  };

  const toggleCheckupDone = (id: string) => {
    setCheckupDoneMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const addCustomNoteToReader = (rawNote: string) => {
    const clean = rawNote.trim();
    if (!clean) return;
    const lower = clean.toLowerCase();
    let timeOfDay: TimeOfDay = 'morning';
    if (lower.includes('night') || lower.includes('bed') || lower.includes('hs')) {
      timeOfDay = 'night';
    } else if (lower.includes('afternoon') || lower.includes('lunch')) {
      timeOfDay = 'afternoon';
    }
    const shortName = clean.length > 44 ? `${clean.slice(0, 44)}…` : clean;
    setCustomSteps((prev) => [
      {
        id: `custom-${Date.now()}`,
        timeOfDay,
        name: shortName,
        shortRule: clean.length > 64 ? `${clean.slice(0, 64)}…` : clean,
        addedToSchedule: false,
      },
      ...prev,
    ]);
  };

  const saveExtractedToMedicines = (): number => {
    let added = 0;
    const nextSaved = { ...savedStepIds };
    t.reader.steps.forEach((step) => {
      if (!nextSaved[step.id]) {
        nextSaved[step.id] = true;
        added += 1;
      }
    });
    setSavedStepIds(nextSaved);

    setCustomSteps((prev) =>
      prev.map((cs) => {
        if (!cs.addedToSchedule) added += 1;
        return { ...cs, addedToSchedule: true };
      })
    );
    return added;
  };

  return (
    <CareBridgeContext.Provider
      value={{
        viewMode,
        activeFeature,
        language,
        t,
        motionPaused,
        medicines,
        extractedSteps,
        checkups,
        setLanguage,
        toggleMotionPaused: () => setMotionPaused((p) => !p),
        enterApp,
        goHome,
        setActiveFeature,
        toggleMedicineTaken,
        toggleCheckupDone,
        addCustomNoteToReader,
        saveExtractedToMedicines,
      }}
    >
      {children}
    </CareBridgeContext.Provider>
  );
};

export function useCareBridge() {
  const ctx = useContext(CareBridgeContext);
  if (!ctx) throw new Error('useCareBridge must be used within CareBridgeProvider');
  return ctx;
}
