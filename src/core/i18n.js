import { STRINGS } from '../data/strings.js';

let lang = 'en';
const listeners = new Set();

export function setLang(l) {
  lang = l === 'ne' ? 'ne' : 'en';
  document.documentElement.lang = lang;
  document.body.classList.toggle('lang-ne', lang === 'ne');
  listeners.forEach((f) => f(lang));
}
export const getLang = () => lang;
export const onLangChange = (f) => listeners.add(f);

// t('key', {n: 3}) -> string in the current language, falls back to English then the key.
export function t(key, vars) {
  const entry = STRINGS[key];
  let s = entry ? (entry[lang] ?? entry.en) : key;
  if (vars) for (const k in vars) s = s.split(`{${k}}`).join(vars[k]);
  return s;
}
// Nepali digits for numbers when the language is Nepali.
const NE_DIGITS = '०१२३४५६७८९';
export function num(n) {
  const s = String(n);
  return lang === 'ne' ? s.replace(/[0-9]/g, (d) => NE_DIGITS[d]) : s;
}
