import type { ConvertTarget } from 'koikatu.js';
import type { Character } from '../types/gallery';
import { ZH_HANS_MESSAGES, ZH_HANT_MESSAGES } from './zh';

export const LOCALE_LABELS = {
  ja: '日本語',
  en: 'English',
  'zh-Hans': '简体中文',
  'zh-Hant': '繁體中文',
};

export type Locale = keyof typeof LOCALE_LABELS;
export type LocalePreference = 'auto' | Locale;

export function isLocale(value: string): value is Locale {
  return Object.prototype.hasOwnProperty.call(LOCALE_LABELS, value);
}

export interface Messages {
  common: {
    loading: string;
    galleryLoadError: string;
  };
  header: {
    home: string;
    xAriaLabel: string;
    githubAriaLabel: string;
    toggleMenu: string;
    languageSelectAria: string;
    languageAuto: string;
  };
  home: {
    heroDescription1: string;
    heroDescription2: string;
    githubAriaLabel: string;
  };
  gamePage: {
    notFound: string;
    dataNotFound: string;
    back: string;
    scenes: string;
    characters: string;
  };
  sceneItem: {
    downloadSuccess: string;
    openXPost: (sceneTitle: string) => string;
    convertButton: (targetLabel: string) => string;
    loadingConvert: (targetLabel: string) => string;
    convertSuccess: (targetLabel: string) => string;
    convertError: (targetLabel: string) => string;
  };
  characterItem: {
    loadingOriginal: string;
    downloadOriginal: string;
    loadingConvert: string;
    checkingFormats: string;
    originalOnly: string;
    convertButton: (targetLabel: string) => string;
    convertSuccess: (targetLabel: string) => string;
    convertError: (targetLabel: string) => string;
    originalSuccess: string;
    originalError: string;
  };
  footer: {
    copyrightLead: string;
    copyrightTail: string;
    termsLead: string;
    termsLink: string;
    termsTail: string;
  };
}

const JA_MESSAGES: Messages = {
  common: {
    loading: '読み込み中...',
    galleryLoadError: 'ギャラリーデータの読み込みに失敗しました。',
  },
  header: {
    home: 'Home',
    xAriaLabel: 'X (Twitter)',
    githubAriaLabel: 'GitHub',
    toggleMenu: 'Toggle menu',
    languageSelectAria: '表示言語',
    languageAuto: '自動',
  },
  home: {
    heroDescription1: 'Xにて公開しているゲームのSSを置いておく場所です！',
    heroDescription2: '画像をクリックしてシーン/キャラデータをダウンロードできます！',
    githubAriaLabel: 'GitHub Repository',
  },
  gamePage: {
    notFound: '指定されたゲームが見つかりませんでした。',
    dataNotFound: 'ゲームデータが見つかりませんでした。',
    back: '戻る',
    scenes: 'シーン',
    characters: 'キャラクター',
  },
  sceneItem: {
    downloadSuccess: 'シーンデータをダウンロードしました',
    openXPost: sceneTitle => `${sceneTitle} のX投稿を開く`,
    convertButton: targetLabel => `${targetLabel}へ変換`,
    loadingConvert: targetLabel => `${targetLabel}向けに変換中...`,
    convertSuccess: targetLabel => `${targetLabel}向けに変換してダウンロードしました`,
    convertError: targetLabel => `${targetLabel}への変換に失敗しました`,
  },
  characterItem: {
    loadingOriginal: 'ダウンロード中...',
    downloadOriginal: 'キャラクターをDL',
    loadingConvert: '変換中...',
    checkingFormats: '対応する変換形式を確認中です。',
    originalOnly: 'このカードで利用できるのはオリジナルDLのみです。',
    convertButton: targetLabel => `${targetLabel}向けに変換してDL`,
    convertSuccess: targetLabel => `${targetLabel}向けに変換してダウンロードしました`,
    convertError: targetLabel => `${targetLabel}への変換に失敗しました`,
    originalSuccess: 'オリジナルをダウンロードしました',
    originalError: 'オリジナルのダウンロードに失敗しました',
  },
  footer: {
    copyrightLead: 'ハニカム/サマすく/アイコミのデータの著作権は',
    copyrightTail: 'に帰属します。',
    termsLead: '各データの使用は',
    termsLink: 'ILLGAMESの利用規約',
    termsTail: '以外の制限はありません。ご自由に使用/改変/再配布してください！',
  },
};

const EN_MESSAGES: Messages = {
  common: {
    loading: 'Loading...',
    galleryLoadError: 'Failed to load gallery data.',
  },
  header: {
    home: 'Home',
    xAriaLabel: 'X account',
    githubAriaLabel: 'GitHub repository',
    toggleMenu: 'Toggle menu',
    languageSelectAria: 'Display language',
    languageAuto: 'Auto',
  },
  home: {
    heroDescription1: 'A place to keep the game screenshots I share on X.',
    heroDescription2: 'Click an image to download scene or character data.',
    githubAriaLabel: 'GitHub repository',
  },
  gamePage: {
    notFound: 'The requested game could not be found.',
    dataNotFound: 'Game data could not be found.',
    back: 'Back',
    scenes: 'Scenes',
    characters: 'Characters',
  },
  sceneItem: {
    downloadSuccess: 'Scene data downloaded.',
    openXPost: sceneTitle => `Open the X post for ${sceneTitle}`,
    convertButton: targetLabel => `Convert to ${targetLabel}`,
    loadingConvert: targetLabel => `Converting for ${targetLabel}...`,
    convertSuccess: targetLabel => `Converted for ${targetLabel} and downloaded.`,
    convertError: targetLabel => `Failed to convert for ${targetLabel}.`,
  },
  characterItem: {
    loadingOriginal: 'Downloading...',
    downloadOriginal: 'Download Character',
    loadingConvert: 'Converting...',
    checkingFormats: 'Checking available conversion formats.',
    originalOnly: 'Only the original download is available for this card.',
    convertButton: targetLabel => `Convert for ${targetLabel}`,
    convertSuccess: targetLabel => `Converted for ${targetLabel} and downloaded.`,
    convertError: targetLabel => `Failed to convert for ${targetLabel}.`,
    originalSuccess: 'Original file downloaded.',
    originalError: 'Failed to download the original file.',
  },
  footer: {
    copyrightLead: 'Data copyrights for Honeycome / Summer Vacation Scramble / Aicomi belong to ',
    copyrightTail: '.',
    termsLead: 'Each asset may be used, modified, and redistributed freely, subject only to the ',
    termsLink: 'ILLGAMES Terms of Use',
    termsTail: '.',
  },
};

export const MESSAGES: Record<Locale, Messages> = {
  ja: JA_MESSAGES,
  en: EN_MESSAGES,
  'zh-Hans': ZH_HANS_MESSAGES,
  'zh-Hant': ZH_HANT_MESSAGES,
};

interface GameCopy {
  title: string;
  shortTitle: string;
  description: Record<Exclude<Locale, 'ja'>, string>;
}

function gameCopy(title: string, shortTitle: string): GameCopy {
  return {
    title,
    shortTitle,
    description: {
      en: `Scene and character data for ${title}`,
      'zh-Hans': `《${title}》的场景和角色数据`,
      'zh-Hant': `《${title}》的場景和角色資料`,
    },
  };
}

const GAME_COPY: Record<string, GameCopy> = {
  ac: gameCopy('AiComi', 'AC'),
  svs: gameCopy('Summer Vacation Scramble', 'SVS'),
  hc: gameCopy('Honeycome', 'HC'),
  kks: gameCopy('Koikatsu Sunshine', 'KKS'),
  kk: gameCopy('Koikatsu', 'KK'),
  'kk-kks-mod': {
    title: 'Koikatsu (MOD)',
    shortTitle: 'KK(mod)',
    description: {
      en: 'Scene and character data using mods for Koikatsu or Koikatsu Sunshine',
      'zh-Hans': '使用了《Koikatsu》或《Koikatsu Sunshine》MOD 的场景和角色数据',
      'zh-Hant': '使用了《Koikatsu》或《Koikatsu Sunshine》MOD 的場景和角色資料',
    },
  },
};

const JA_TARGET_LABELS: Record<ConvertTarget, string> = {
  KK: 'コイカツ',
  KKS: 'コイカツサンシャイン',
  EC: 'エモクリ',
  HC: 'ハニカム',
  SV: 'サマすく',
  AC: 'アイコミ',
};

const TARGET_GAMES: Record<ConvertTarget, GameCopy> = {
  KK: GAME_COPY.kk,
  KKS: GAME_COPY.kks,
  EC: gameCopy('Emotion Creators', 'EC'),
  HC: GAME_COPY.hc,
  SV: GAME_COPY.svs,
  AC: GAME_COPY.ac,
};

function normalizeLocale(value: string): Locale | null {
  const language = value.toLowerCase().split(/[-_]/)[0];
  if (language === 'ja' || language === 'en') {
    return language;
  }

  if (language === 'zh') {
    // 明示された文字体系を優先し、未指定なら地域から推定する。
    try {
      const locale = new Intl.Locale(value.replace(/_/g, '-'));
      return locale.maximize().script === 'Hant' ? 'zh-Hant' : 'zh-Hans';
    } catch {
      return 'zh-Hans';
    }
  }

  return null;
}

export function detectLocale(): Locale {
  if (typeof navigator === 'undefined') {
    return 'en';
  }

  const primaryLanguage = navigator.languages[0] ?? navigator.language;
  return normalizeLocale(primaryLanguage) ?? 'en';
}

export function getLocalizedGameTitle(gameId: string, fallbackTitle: string, locale: Locale): string {
  if (locale === 'ja') {
    return fallbackTitle;
  }

  return GAME_COPY[gameId]?.title ?? fallbackTitle;
}

export function getLocalizedGameShortTitle(gameId: string, fallbackTitle: string, locale: Locale): string {
  if (locale === 'ja') {
    return fallbackTitle;
  }

  return GAME_COPY[gameId]?.shortTitle ?? fallbackTitle;
}

export function getLocalizedGameDescription(
  gameId: string,
  fallbackDescription: string,
  locale: Locale,
): string {
  if (locale === 'ja') {
    return fallbackDescription;
  }

  return GAME_COPY[gameId]?.description[locale] ?? fallbackDescription;
}

export function getLocalizedTargetLabel(target: ConvertTarget, locale: Locale): string {
  return locale === 'ja' ? JA_TARGET_LABELS[target] : TARGET_GAMES[target].title;
}

export function getLocalizedTargetShortLabel(target: ConvertTarget, locale: Locale): string {
  return locale === 'ja' ? JA_TARGET_LABELS[target] : TARGET_GAMES[target].shortTitle;
}

export function getLocalizedCharacterName(character: Character, locale: Locale): string {
  if (locale === 'en') {
    return character.nameEn || character.nameJa || character.name || '';
  }

  return character.nameJa || character.nameEn || character.name || '';
}
