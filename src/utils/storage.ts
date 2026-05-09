import { Diary, AppSettings, STORAGE_KEYS, DEFAULT_SETTINGS, DEFAULT_THEME } from '@/types';

export const diaryStorage = {
  getAll: (): Diary[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.DIARIES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to load diaries:', error);
      return [];
    }
  },

  save: (diaries: Diary[]): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.DIARIES, JSON.stringify(diaries));
    } catch (error) {
      console.error('Failed to save diaries:', error);
    }
  },

  getById: (id: string): Diary | undefined => {
    const diaries = diaryStorage.getAll();
    return diaries.find((d) => d.id === id);
  },

  create: (diary: Omit<Diary, 'id' | 'createdAt' | 'updatedAt'>): Diary => {
    const diaries = diaryStorage.getAll();
    const newDiary: Diary = {
      ...diary,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    diaryStorage.save([newDiary, ...diaries]);
    return newDiary;
  },

  update: (id: string, updates: Partial<Diary>): Diary | undefined => {
    const diaries = diaryStorage.getAll();
    const index = diaries.findIndex((d) => d.id === id);
    if (index === -1) return undefined;

    const updatedDiary: Diary = {
      ...diaries[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    diaries[index] = updatedDiary;
    diaryStorage.save(diaries);
    return updatedDiary;
  },

  delete: (id: string): boolean => {
    const diaries = diaryStorage.getAll();
    const filtered = diaries.filter((d) => d.id !== id);
    if (filtered.length === diaries.length) return false;
    diaryStorage.save(filtered);
    return true;
  },
};

export const settingsStorage = {
  get: (): AppSettings => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
    } catch (error) {
      console.error('Failed to load settings:', error);
      return DEFAULT_SETTINGS;
    }
  },

  save: (settings: AppSettings): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  },
};

export const createDefaultDiary = (): Omit<Diary, 'id' | 'createdAt' | 'updatedAt'> => ({
  title: '',
  content: '',
  images: [],
  theme: { ...DEFAULT_THEME },
});
