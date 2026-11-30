import { useState } from 'react';
export type Language = 'zh' | 'en';
const key = 'vet-language';
export function useLanguage() {
  const [language, update] = useState<Language>(() => {
    try { return localStorage.getItem(key) === 'en' ? 'en' : 'zh'; }
    catch { return 'zh'; }
  });
  const setLanguage = (next: Language) => {
    update(next);
    try { localStorage.setItem(key, next); } catch { /* Storage is optional. */ }
  };
  return [language, setLanguage] as const;
}
