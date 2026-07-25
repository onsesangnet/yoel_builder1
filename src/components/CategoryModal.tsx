import React, { useState } from 'react';
import { Category } from '../types';
import { Translations } from '../utils/i18n';
import { X, FolderPlus, Trash2 } from 'lucide-react';

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  onAddCategory: (category: Omit<Category, 'id'>) => void;
  onDeleteCategory: (categoryId: string) => void;
  t?: Translations;
}

const COLOR_OPTIONS = [
  { label: '블루', value: 'bg-blue-500 text-blue-500' },
  { label: '에메랄드', value: 'bg-emerald-500 text-emerald-500' },
  { label: '인디고', value: 'bg-indigo-500 text-indigo-500' },
  { label: '로즈', value: 'bg-rose-500 text-rose-500' },
  { label: '엠버', value: 'bg-amber-500 text-amber-500' },
  { label: '퍼플', value: 'bg-purple-500 text-purple-500' },
  { label: '시안', value: 'bg-cyan-500 text-cyan-500' },
  { label: '슬레이트', value: 'bg-slate-500 text-slate-500' },
];

export const CategoryModal: React.FC<CategoryModalProps> = ({
  isOpen,
  onClose,
  categories,
  onAddCategory,
  onDeleteCategory,
  t,
}) => {
  const [name, setName] = useState('');
  const [color, setColor] = useState(COLOR_OPTIONS[0].value);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddCategory({
      name: name.trim(),
      iconName: 'Folder',
      color,
    });
    setName('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <FolderPlus className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {t ? t.manageCategoriesTitle : '카테고리 관리'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Form to add new category */}
          <form onSubmit={handleSubmit} className="space-y-3 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700/80">
            <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              {t ? t.addCategoryHeading : '새 카테고리 추가'}
            </h3>
            <div>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t ? t.categoryNamePlaceholder : '카테고리 이름 (예: 금융, 디자인, 스터디)'}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-900 dark:text-slate-100"
              />
            </div>

            {/* Color selection */}
            <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-1">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setColor(c.value)}
                  className={`w-6 h-6 rounded-full shrink-0 transition-transform ${c.value.split(' ')[0]} ${
                    color === c.value ? 'ring-2 ring-indigo-500 ring-offset-2 scale-110' : 'opacity-70 hover:opacity-100'
                  }`}
                  title={c.label}
                />
              ))}
            </div>

            <button
              type="submit"
              className="w-full py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors shadow-xs"
            >
              {t ? t.createCategoryButton : '카테고리 생성'}
            </button>
          </form>

          {/* Current categories list */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">
              {t ? t.registeredCategories.replace('{count}', String(categories.length)) : `등록된 카테고리 (${categories.length})`}
            </h3>
            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800"
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-3 h-3 rounded-full ${cat.color.split(' ')[0]}`} />
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      {cat.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteCategory(cat.id)}
                    className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                    title={t ? t.deleteCategory : '카테고리 삭제'}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end px-6 py-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors"
          >
            {t ? t.close : '닫기'}
          </button>
        </div>
      </div>
    </div>
  );
};
