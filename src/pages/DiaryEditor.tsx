import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDiaryStore } from '@/store/useDiaryStore';
import { diaryStorage, createDefaultDiary } from '@/utils/storage';
import { formatDateTime, getCurrentDateTime } from '@/utils/date';
import { compressImage, validateImage } from '@/utils/image';
import { Diary, ThemeSettings, FONT_OPTIONS, THEME_PRESETS } from '@/types';
import {
  ArrowLeft,
  Save,
  Settings,
  Image as ImageIcon,
  X,
  Bold,
  Italic,
  Underline,
  Sun,
  Moon,
} from 'lucide-react';

export default function DiaryEditor() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addDiary, updateDiary, settings, updateSettings } = useDiaryStore();
  const [diary, setDiary] = useState<Omit<Diary, 'id' | 'createdAt' | 'updatedAt'>>(createDefaultDiary());
  const [showSettings, setShowSettings] = useState(false);
  const [currentTime, setCurrentTime] = useState(getCurrentDateTime());
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (id && id !== 'new') {
      const existingDiary = diaryStorage.getById(id);
      if (existingDiary) {
        setDiary(existingDiary);
        if (editorRef.current) {
          editorRef.current.innerHTML = existingDiary.content;
        }
      } else {
        navigate('/');
      }
    }
  }, [id, navigate]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(getCurrentDateTime());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleContentChange = useCallback(() => {
    if (editorRef.current) {
      const content = editorRef.current.innerHTML;
      setDiary((prev) => ({ ...prev, content }));
    }
  }, []);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDiary((prev) => ({ ...prev, title: e.target.value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (id && id !== 'new') {
        updateDiary(id, diary);
      } else {
        const newDiary = addDiary(diary);
        navigate(`/edit/${newDiary.id}`, { replace: true });
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateImage(file);
    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    try {
      const compressedImage = await compressImage(file);
      setDiary((prev) => ({
        ...prev,
        images: [...prev.images, compressedImage],
      }));
    } catch (error) {
      alert('图片上传失败，请重试');
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveImage = (index: number) => {
    setDiary((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleThemeChange = (theme: Partial<ThemeSettings>) => {
    setDiary((prev) => ({
      ...prev,
      theme: { ...prev.theme, ...theme },
    }));
  };

  const applyPresetTheme = (preset: (typeof THEME_PRESETS)[number]) => {
    handleThemeChange({
      backgroundColor: preset.backgroundColor,
      textColor: preset.textColor,
    });
  };

  const toggleGlobalTheme = () => {
    updateSettings({
      globalTheme: settings.globalTheme === 'light' ? 'dark' : 'light',
    });
  };

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value || undefined);
    editorRef.current?.focus();
  };

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: diary.theme.backgroundColor }}
    >
      <div className="max-w-4xl mx-auto px-4 py-6">
        <header className="flex items-center justify-between mb-6 animate-fade-in">
          <button
            onClick={() => navigate('/')}
            className="p-2 rounded-lg hover:bg-warm-100 dark:hover:bg-warm-700 transition-colors"
            style={{ color: diary.theme.textColor }}
          >
            <ArrowLeft size={24} />
          </button>

          <div className="text-center" style={{ color: diary.theme.textColor }}>
            <p className="text-sm opacity-75">{currentTime}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleGlobalTheme}
              className="p-2 rounded-lg hover:bg-warm-100 dark:hover:bg-warm-700 transition-colors"
              style={{ color: diary.theme.textColor }}
              title={settings.globalTheme === 'light' ? '切换到深色模式' : '切换到浅色模式'}
            >
              {settings.globalTheme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 rounded-lg hover:bg-warm-100 dark:hover:bg-warm-700 transition-colors"
              style={{ color: diary.theme.textColor }}
            >
              <Settings size={20} />
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn btn-primary flex items-center gap-2"
            >
              <Save size={18} />
              <span>{saving ? '保存中...' : saved ? '已保存 ✓' : '保存'}</span>
            </button>
          </div>
        </header>

        {showSettings && (
          <div className="card p-6 mb-6 animate-slide-up">
            <h3 className="text-lg font-semibold text-warm-900 dark:text-cream-100 mb-4">
              主题设置
            </h3>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-warm-700 dark:text-warm-300 mb-2">
                  预设主题
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {THEME_PRESETS.map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() => applyPresetTheme(preset)}
                      className="p-3 rounded-lg border-2 border-warm-200 dark:border-warm-600 hover:border-warm-400 dark:hover:border-warm-400 transition-all"
                      style={{
                        backgroundColor: preset.backgroundColor,
                        color: preset.textColor,
                      }}
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-warm-700 dark:text-warm-300 mb-2">
                    背景颜色
                  </label>
                  <input
                    type="color"
                    value={diary.theme.backgroundColor}
                    onChange={(e) => handleThemeChange({ backgroundColor: e.target.value })}
                    className="w-full h-10 rounded-lg cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-warm-700 dark:text-warm-300 mb-2">
                    文字颜色
                  </label>
                  <input
                    type="color"
                    value={diary.theme.textColor}
                    onChange={(e) => handleThemeChange({ textColor: e.target.value })}
                    className="w-full h-10 rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-warm-700 dark:text-warm-300 mb-2">
                    字体
                  </label>
                  <select
                    value={diary.theme.fontFamily}
                    onChange={(e) => handleThemeChange({ fontFamily: e.target.value })}
                    className="input"
                  >
                    {FONT_OPTIONS.map((font) => (
                      <option key={font.value} value={font.value}>
                        {font.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-warm-700 dark:text-warm-300 mb-2">
                    字号: {diary.theme.fontSize}px
                  </label>
                  <input
                    type="range"
                    min="12"
                    max="24"
                    value={diary.theme.fontSize}
                    onChange={(e) => handleThemeChange({ fontSize: Number(e.target.value) })}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="card p-8 animate-slide-up">
          <input
            type="text"
            placeholder="日记标题..."
            value={diary.title}
            onChange={handleTitleChange}
            className="w-full text-3xl font-display font-semibold bg-transparent border-none outline-none mb-4 placeholder:text-warm-300 dark:placeholder:text-warm-500"
            style={{
              color: diary.theme.textColor,
              fontFamily: diary.theme.fontFamily,
            }}
          />

          <div className="flex items-center gap-2 mb-4 pb-4 border-b border-warm-200 dark:border-warm-700 flex-wrap">
            <button
              onClick={() => execCommand('bold')}
              className="p-2 rounded hover:bg-warm-100 dark:hover:bg-warm-700 transition-colors"
              style={{ color: diary.theme.textColor }}
              title="粗体"
            >
              <Bold size={18} />
            </button>
            <button
              onClick={() => execCommand('italic')}
              className="p-2 rounded hover:bg-warm-100 dark:hover:bg-warm-700 transition-colors"
              style={{ color: diary.theme.textColor }}
              title="斜体"
            >
              <Italic size={18} />
            </button>
            <button
              onClick={() => execCommand('underline')}
              className="p-2 rounded hover:bg-warm-100 dark:hover:bg-warm-700 transition-colors"
              style={{ color: diary.theme.textColor }}
              title="下划线"
            >
              <Underline size={18} />
            </button>
            <div className="w-px h-6 bg-warm-200 dark:bg-warm-700 mx-2" />
            <select
              value={diary.theme.fontFamily}
              onChange={(e) => {
                execCommand('fontName', e.target.value);
                handleThemeChange({ fontFamily: e.target.value });
              }}
              className="px-3 py-1.5 rounded text-sm border border-warm-200 dark:border-warm-700 bg-white dark:bg-warm-800 text-warm-900 dark:text-cream-100"
              title="字体"
            >
              {FONT_OPTIONS.map((font) => (
                <option key={font.value} value={font.value}>
                  {font.label}
                </option>
              ))}
            </select>
            <div className="w-px h-6 bg-warm-200 dark:bg-warm-700 mx-2" />
            <div className="relative">
              <input
                type="color"
                value={diary.theme.textColor}
                onChange={(e) => {
                  execCommand('foreColor', e.target.value);
                  handleThemeChange({ textColor: e.target.value });
                }}
                className="w-8 h-8 rounded cursor-pointer border border-warm-200 dark:border-warm-700"
                title="字体颜色"
              />
            </div>
            <div className="w-px h-6 bg-warm-200 dark:bg-warm-700 mx-2" />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-2 rounded hover:bg-warm-100 dark:hover:bg-warm-700 transition-colors flex items-center gap-2"
              style={{ color: diary.theme.textColor }}
              title="插入图片"
            >
              <ImageIcon size={18} />
              <span className="text-sm">插入图片</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>

          {diary.images.length > 0 && (
            <div className="grid grid-cols-2 gap-4 mb-6">
              {diary.images.map((image, index) => (
                <div key={index} className="relative group">
                  <img
                    src={image}
                    alt={`图片 ${index + 1}`}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <button
                    onClick={() => handleRemoveImage(index)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div
            ref={editorRef}
            contentEditable
            onInput={handleContentChange}
            className="min-h-[400px] outline-none diary-content scrollbar-thin"
            style={{
              color: diary.theme.textColor,
              fontFamily: diary.theme.fontFamily,
              fontSize: `${diary.theme.fontSize}px`,
            }}
            suppressContentEditableWarning
          />
        </div>

        {id && id !== 'new' && (
          <div className="mt-4 text-center text-sm text-warm-500 dark:text-warm-400">
            <p>创建于 {formatDateTime(diaryStorage.getById(id)?.createdAt || '')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
