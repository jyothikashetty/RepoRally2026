import { LanguageCode } from '../types/carebridge';
import { ar, ja, ko, ru, zh } from './locales/ar_ru_ja_ko_zh';
import { de, en, es, fr, pt } from './locales/en_es_fr_de_pt';
import { hi, kn, ml, ta, te } from './locales/hi_te_ta_kn_ml';
import { as, bn, gu, mr, or, pa, ur } from './locales/mr_bn_gu_pa_or_as_ur';
import { id, sw, th, vi } from './locales/vi_th_id_sw';
import { TranslationDictionary } from './types';

export type { TranslationDictionary };

export const DICTIONARIES: Record<LanguageCode, TranslationDictionary> = {
  en,
  hi,
  te,
  ta,
  kn,
  ml,
  mr,
  bn,
  gu,
  pa,
  ur,
  or,
  as,
  es,
  fr,
  de,
  ar,
  pt,
  ru,
  ja,
  ko,
  zh,
  vi,
  th,
  id,
  sw,
};

export const LANGUAGE_OPTIONS: Array<{
  code: LanguageCode;
  nativeName: string;
  englishName: string;
}> = [
  { code: 'en', nativeName: 'English', englishName: 'English' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi' },
  { code: 'te', nativeName: 'తెలుగు', englishName: 'Telugu' },
  { code: 'ta', nativeName: 'தமிழ்', englishName: 'Tamil' },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', englishName: 'Kannada' },
  { code: 'ml', nativeName: 'മലയാളം', englishName: 'Malayalam' },
  { code: 'mr', nativeName: 'मराठी', englishName: 'Marathi' },
  { code: 'bn', nativeName: 'বাংলা', englishName: 'Bengali' },
  { code: 'gu', nativeName: 'ગુજરાતી', englishName: 'Gujarati' },
  { code: 'pa', nativeName: 'ਪੰਜਾਬੀ', englishName: 'Punjabi' },
  { code: 'ur', nativeName: 'اردو', englishName: 'Urdu' },
  { code: 'or', nativeName: 'ଓଡ଼ିଆ', englishName: 'Odia' },
  { code: 'as', nativeName: 'অসমীয়া', englishName: 'Assamese' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish' },
  { code: 'fr', nativeName: 'Français', englishName: 'French' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese' },
  { code: 'ko', nativeName: '한국어', englishName: 'Korean' },
  { code: 'zh', nativeName: '中文', englishName: 'Mandarin Chinese' },
  { code: 'vi', nativeName: 'Tiếng Việt', englishName: 'Vietnamese' },
  { code: 'th', nativeName: 'ภาษาไทย', englishName: 'Thai' },
  { code: 'id', nativeName: 'Bahasa Indonesia', englishName: 'Indonesian' },
  { code: 'sw', nativeName: 'Kiswahili', englishName: 'Swahili' },
];

export function getDictionary(lang: LanguageCode): TranslationDictionary {
  return DICTIONARIES[lang] ?? DICTIONARIES.en;
}
