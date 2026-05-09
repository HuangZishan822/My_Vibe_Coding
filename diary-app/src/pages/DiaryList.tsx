import { useDiaryStore } from '@/store/useDiaryStore';
import { formatDate } from '@/utils/date';
import { Link } from 'react-router-dom';
import { Plus, Search, Trash2, Calendar } from 'lucide-react';
import { useState } from 'react';

export default function DiaryList() {
  const { diaries, loadDiaries, deleteDiary } = useDiaryStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useState(() => {
    loadDiaries();
  });

  const filteredDiaries = diaries.filter(
    (diary) =>
      diary.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      diary.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (deleteConfirm === id) {
      deleteDiary(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-cream-100 to-warm-100 dark:from-warm-900 dark:via-warm-800 dark:to-warm-900">
      <div className="container max-w-4xl mx-auto px-4 py-8">
        <header className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-display font-bold text-warm-900 dark:text-cream-100 mb-2">
                我的日记
              </h1>
              <p className="text-warm-600 dark:text-warm-300">记录生活的美好瞬间</p>
            </div>
            <Link
              to="/edit/new"
              className="btn btn-primary flex items-center gap-2 shadow-lg hover:shadow-xl"
            >
              <Plus size={20} />
              <span>写日记</span>
            </Link>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-400" size={20} />
            <input
              type="text"
              placeholder="搜索日记..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-12"
            />
          </div>
        </header>

        <div className="space-y-4">
          {filteredDiaries.length === 0 ? (
            <div className="card p-12 text-center animate-slide-up">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-cream-200 dark:bg-warm-700 flex items-center justify-center">
                <Calendar size={40} className="text-warm-400" />
              </div>
              <h3 className="text-xl font-semibold text-warm-800 dark:text-cream-100 mb-2">
                {searchQuery ? '没有找到匹配的日记' : '还没有日记'}
              </h3>
              <p className="text-warm-600 dark:text-warm-300 mb-6">
                {searchQuery ? '试试其他关键词吧' : '开始记录你的第一个日记吧'}
              </p>
              {!searchQuery && (
                <Link to="/edit/new" className="btn btn-primary inline-flex">
                  开始写日记
                </Link>
              )}
            </div>
          ) : (
            filteredDiaries.map((diary, index) => (
              <Link
                key={diary.id}
                to={`/edit/${diary.id}`}
                className="card p-6 block group animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-semibold text-warm-900 dark:text-cream-100 mb-2 group-hover:text-warm-700 dark:group-hover:text-cream-200 transition-colors">
                      {diary.title || '无标题'}
                    </h3>
                    <p className="text-warm-600 dark:text-warm-300 line-clamp-2 mb-3 diary-content">
                      {diary.content || '暂无内容'}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-warm-500 dark:text-warm-400">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {formatDate(diary.updatedAt)}
                      </span>
                      {diary.images.length > 0 && (
                        <span className="flex items-center gap-1">
                          <span className="w-4 h-4 rounded bg-warm-200 dark:bg-warm-600 flex items-center justify-center text-xs">
                            📷
                          </span>
                          {diary.images.length} 张图片
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleDelete(diary.id);
                    }}
                    className={`p-2 rounded-lg transition-all ${
                      deleteConfirm === diary.id
                        ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                        : 'opacity-0 group-hover:opacity-100 hover:bg-warm-100 dark:hover:bg-warm-700 text-warm-400'
                    }`}
                    title={deleteConfirm === diary.id ? '再次点击确认删除' : '删除日记'}
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
