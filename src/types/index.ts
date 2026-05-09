export interface ThemeSettings {
  backgroundColor: string;
  fontFamily: string;
  fontSize: number;
  textColor: string;
}

export interface Diary {
  id: string;
  title: string;
  content: string;
  images: string[];
  createdAt: string;
  updatedAt: string;
  theme: ThemeSettings;
}

export interface AppSettings {
  globalTheme: 'light' | 'dark';
  defaultFont: string;
  defaultFontSize: number;
}

export const STORAGE_KEYS = {
  DIARIES: 'diary_app_diaries',
  SETTINGS: 'diary_app_settings',
} as const;

export const DEFAULT_SETTINGS: AppSettings = {
  globalTheme: 'light',
  defaultFont: 'Noto Serif SC',
  defaultFontSize: 16,
};

export const DEFAULT_THEME: ThemeSettings = {
  backgroundColor: '#FFFFFF',
  fontFamily: 'Noto Serif SC',
  fontSize: 16,
  textColor: '#5A4C3B',
};

export const FONT_OPTIONS = [
  { value: 'Noto Serif SC', label: '思源宋体' },
  { value: 'Inter', label: 'Inter' },
  { value: 'Georgia', label: 'Georgia' },
  { value: 'Playfair Display', label: 'Playfair Display' },
  { value: 'system-ui', label: '系统默认' },
] as const;

export const THEME_PRESETS = [
  {
    name: '温暖米色',
    backgroundColor: '#FFFDF7',
    textColor: '#5A4C3B',
  },
  {
    name: '淡雅粉色',
    backgroundColor: '#FFF5F5',
    textColor: '#6B4C4C',
  },
  {
    name: '清新蓝色',
    backgroundColor: '#F5F9FF',
    textColor: '#4C5B6B',
  },
  {
    name: '自然绿色',
    backgroundColor: '#F5FFF7',
    textColor: '#4C6B4C',
  },
  {
    name: '优雅紫色',
    backgroundColor: '#FAF5FF',
    textColor: '#5B4C6B',
  },
  {
    name: '深色模式',
    backgroundColor: '#2A2520',
    textColor: '#EBE1D1',
  },
] as const;
