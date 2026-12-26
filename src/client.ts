import { defaultLang, isLang, t, type Lang } from './i18n';

const search = document.querySelector<HTMLInputElement>('#search')!;
const mode = document.querySelector<HTMLSelectElement>('#mode')!;
const language = document.querySelector<HTMLSelectElement>('#language')!;
const noResults = document.querySelector<HTMLElement>('#no-results')!;
const cards = document.querySelectorAll<HTMLElement>('[data-search]');

// ブラウザがサイトデータをブロックしていると、localStorage は例外を投げることがある。
function load(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

function setLanguage(lang: Lang) {
  document.documentElement.lang = lang;
  language.value = lang;

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n!, lang);
  });
  // data-i18n-<属性名>="キー" は、テキストではなく属性を翻訳する。
  for (const attr of ['placeholder', 'aria-label', 'content']) {
    document.querySelectorAll(`[data-i18n-${attr}]`).forEach((el) => {
      el.setAttribute(attr, t(el.getAttribute(`data-i18n-${attr}`)!, lang));
    });
  }
}

function filterCards() {
  const words = search.value.normalize('NFKC').toLowerCase().split(/\s+/).filter(Boolean);
  let visible = 0;
  cards.forEach((card) => {
    const matches = words.every((word) => card.dataset.search!.includes(word));
    card.hidden = !matches;
    if (matches) visible++;
  });
  noResults.hidden = visible > 0;
}

search.addEventListener('input', filterCards);

mode.addEventListener('change', () => {
  document.documentElement.dataset.bsTheme = mode.value;
  save('mode', mode.value);
});

language.addEventListener('change', () => {
  if (!isLang(language.value)) return;
  setLanguage(language.value);
  save('language', language.value);
});

mode.value = document.documentElement.dataset.bsTheme ?? 'light';
const savedLang = load('language');
if (isLang(savedLang) && savedLang !== defaultLang) setLanguage(savedLang);
