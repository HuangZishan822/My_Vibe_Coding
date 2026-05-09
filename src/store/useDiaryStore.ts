import { create } from 'zustand';
import { Diary, AppSettings } from '@/types';
import { diaryStorage, settingsStorage } from '@/utils/storage';

interface DiaryStore {
  diaries: Diary[];
  settings: AppSettings;
  loadDiaries: () => void;
  addDiary: (diary: Omit<Diary, 'id' | 'createdAt' | 'updatedAt'>) => Diary;
  updateDiary: (id: string, updates: Partial<Diary>) => void;
  deleteDiary: (id: string) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
}

export const useDiaryStore = create<DiaryStore>((set, get) => ({
  diaries: [],
  settings: settingsStorage.get(),

  loadDiaries: () => {
    const diaries = diaryStorage.getAll();
    set({ diaries });
  },

  addDiary: (diary) => {
    const newDiary = diaryStorage.create(diary);
    set((state) => ({ diaries: [newDiary, ...state.diaries] }));
    return newDiary;
  },

  updateDiary: (id, updates) => {
    const updatedDiary = diaryStorage.update(id, updates);
    if (updatedDiary) {
      set((state) => ({
        diaries: state.diaries.map((d) => (d.id === id ? updatedDiary : d)),
      }));
    }
  },

  deleteDiary: (id) => {
    diaryStorage.delete(id);
    set((state) => ({
      diaries: state.diaries.filter((d) => d.id !== id),
    }));
  },

  updateSettings: (settings) => {
    const newSettings = { ...get().settings, ...settings };
    settingsStorage.save(newSettings);
    set({ settings: newSettings });
  },
}));
