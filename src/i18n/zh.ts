import type { Messages } from './config';

export const ZH_HANS_MESSAGES: Messages = {
  common: {
    loading: '加载中…',
    galleryLoadError: '无法加载图库数据。',
  },
  header: {
    home: '首页',
    xAriaLabel: 'X 账号',
    githubAriaLabel: 'GitHub 仓库',
    toggleMenu: '展开或收起菜单',
    languageSelectAria: '显示语言',
    languageAuto: '自动',
  },
  home: {
    heroDescription1: '这里收录了我在 X 上分享的游戏截图。',
    heroDescription2: '点击图片即可下载场景或角色数据。',
    githubAriaLabel: 'GitHub 仓库',
  },
  gamePage: {
    notFound: '未找到指定的游戏。',
    dataNotFound: '未找到游戏数据。',
    back: '返回',
    scenes: '场景',
    characters: '角色',
  },
  sceneItem: {
    downloadSuccess: '场景数据已下载。',
    openXPost: sceneTitle => `在 X 上查看「${sceneTitle}」的帖子`,
    convertButton: targetLabel => `转为 ${targetLabel} 格式`,
    loadingConvert: targetLabel => `正在转换为 ${targetLabel} 格式…`,
    convertSuccess: targetLabel => `已转换为 ${targetLabel} 格式并下载。`,
    convertError: targetLabel => `转换为 ${targetLabel} 格式失败。`,
  },
  characterItem: {
    loadingOriginal: '下载中…',
    downloadOriginal: '下载角色卡',
    loadingConvert: '转换中…',
    checkingFormats: '正在检查可用的转换格式…',
    originalOnly: '此角色卡仅支持下载原始文件。',
    convertButton: targetLabel => `转为 ${targetLabel} 格式并下载`,
    convertSuccess: targetLabel => `已转换为 ${targetLabel} 格式并下载。`,
    convertError: targetLabel => `转换为 ${targetLabel} 格式失败。`,
    originalSuccess: '原始文件已下载。',
    originalError: '原始文件下载失败。',
  },
  footer: {
    copyrightLead: 'Honeycome、Summer Vacation Scramble 和 AiComi 的数据版权归 ',
    copyrightTail: ' 所有。',
    termsLead: '只要遵守',
    termsLink: '《ILLGAMES 使用条款》',
    termsTail: '，即可自由使用、修改和再分发这些数据。',
  },
};

export const ZH_HANT_MESSAGES: Messages = {
  common: {
    loading: '載入中…',
    galleryLoadError: '無法載入圖庫資料。',
  },
  header: {
    home: '首頁',
    xAriaLabel: 'X 帳號',
    githubAriaLabel: 'GitHub 儲存庫',
    toggleMenu: '展開或收合選單',
    languageSelectAria: '顯示語言',
    languageAuto: '自動',
  },
  home: {
    heroDescription1: '這裡收錄了我在 X 上分享的遊戲截圖。',
    heroDescription2: '點選圖片即可下載場景或角色資料。',
    githubAriaLabel: 'GitHub 儲存庫',
  },
  gamePage: {
    notFound: '找不到指定的遊戲。',
    dataNotFound: '找不到遊戲資料。',
    back: '返回',
    scenes: '場景',
    characters: '角色',
  },
  sceneItem: {
    downloadSuccess: '已下載場景資料。',
    openXPost: sceneTitle => `在 X 上查看「${sceneTitle}」的貼文`,
    convertButton: targetLabel => `轉為 ${targetLabel} 格式`,
    loadingConvert: targetLabel => `正在轉換為 ${targetLabel} 格式…`,
    convertSuccess: targetLabel => `已轉換為 ${targetLabel} 格式並下載。`,
    convertError: targetLabel => `轉換為 ${targetLabel} 格式失敗。`,
  },
  characterItem: {
    loadingOriginal: '下載中…',
    downloadOriginal: '下載角色卡',
    loadingConvert: '轉換中…',
    checkingFormats: '正在檢查可用的轉換格式…',
    originalOnly: '此角色卡僅提供原始檔下載。',
    convertButton: targetLabel => `轉為 ${targetLabel} 格式並下載`,
    convertSuccess: targetLabel => `已轉換為 ${targetLabel} 格式並下載。`,
    convertError: targetLabel => `轉換為 ${targetLabel} 格式失敗。`,
    originalSuccess: '已下載原始檔。',
    originalError: '原始檔下載失敗。',
  },
  footer: {
    copyrightLead: 'Honeycome、Summer Vacation Scramble 和 AiComi 的資料版權歸 ',
    copyrightTail: ' 所有。',
    termsLead: '只要遵守',
    termsLink: '《ILLGAMES 使用條款》',
    termsTail: '，即可自由使用、修改及再散布這些資料。',
  },
};
