import messages from '../localization.json';

export type Lang = keyof typeof messages;

export const defaultLang: Lang = 'ja';
export const languages: Record<Lang, string> = { ja: '日本語', en: 'English' };

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && Object.hasOwn(messages, value);
}

/** ドット区切りのキーで文字列を取得する。例: t('title.sensoji', 'en') */
export function t(key: string, lang: Lang = defaultLang): string {
  let node: unknown = messages[lang];
  for (const part of key.split('.')) {
    node = (node as Record<string, unknown> | undefined)?.[part];
  }
  if (typeof node !== 'string') {
    throw new Error(`localization.json: missing "${key}" for "${lang}"`);
  }
  return node;
}
