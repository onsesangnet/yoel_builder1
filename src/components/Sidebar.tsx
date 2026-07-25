import React from 'react';
import { Category, AppStats } from '../types';
import { Translations } from '../utils/i18n';
import {
  Bookmark as BookmarkIcon,
  Star,
  Folder,
  Tag,
  Plus,
  RefreshCw,
  Flame,
  LayoutGrid,
} from 'lucide-react';

interface SidebarProps {
  categories: Category[];
  selectedCategory: string; // 'all' | 'favorites' | categoryName
  onSelectCategory: (cat: string) => void;
  selectedTag: string | null;
  onSelectTag: (tag: string | null) => void;
  availableTags: string[];
  stats: AppStats;
  onRequestAddCategory: () => void;
  onResetDefaultBookmarks: () => void;
  categoryCounts: Record<string, number>;
  t: Translations;
}

export const Sidebar: React.FC<SidebarProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  selectedTag,
  onSelectTag,
  availableTags,
  stats,
  onRequestAddCategory,
  onResetDefaultBookmarks,
  categoryCounts,
  t,
}) => {
  return (
    <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-6 p-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-xs">
      {/* Category Menu */}
      <div>
        <div className="flex items-center justify-between mb-3 px-2">
          <h3 className="text-xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            {t.categoriesHeader}
          </h3>
          <button
            onClick={onRequestAddCategory}
            className="p-1 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={t.newCategoryButton}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <nav className="space-y-1">
          {/* All Bookmarks */}
          <button
            onClick={() => {
              onSelectCategory('all');
              onSelectTag(null);
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === 'all' && !selectedTag
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <LayoutGrid className="w-4 h-4" />
              <span>{t.allBookmarks}</span>
            </div>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] ${
                selectedCategory === 'all' && !selectedTag
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
              }`}
            >
              {stats.totalBookmarks}
            </span>
          </button>

          {/* Favorites */}
          <button
            onClick={() => {
              onSelectCategory('favorites');
              onSelectTag(null);
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === 'favorites' && !selectedTag
                ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{t.favoritesPinned}</span>
            </div>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] ${
                selectedCategory === 'favorites' && !selectedTag
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
              }`}
            >
              {stats.totalFavorites}
            </span>
          </button>

          <div className="my-2 border-t border-slate-100 dark:border-slate-800/80" />

          {/* Dynamic Categories */}
          {categories.map((cat) => {
            const count = categoryCounts[cat.name] || 0;
            const isSelected = selectedCategory === cat.name && !selectedTag;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  onSelectCategory(cat.name);
                  onSelectTag(null);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${cat.color.split(' ')[0]}`} />
                  <span className="truncate">{cat.name}</span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] shrink-0 ${
                    isSelected
                      ? 'bg-white/20 text-white dark:bg-slate-900/20 dark:text-slate-900'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Filter by Tag Cloud */}
      {availableTags.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2 px-2">
            <h3 className="text-xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" />
              {t.tagFilter}
            </h3>
            {selectedTag && (
              <button
                onClick={() => onSelectTag(null)}
                className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                {t.clearFilter}
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5 p-1 max-h-36 overflow-y-auto no-scrollbar">
            {availableTags.map((tag) => {
              const isTagSelected = selectedTag === tag;
              return (
                <button
                  key={tag}
                  onClick={() => onSelectTag(isTagSelected ? null : tag)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors ${
                    isTagSelected
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-950'
                  }`}
                >
                  #{tag}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Stats Widget & Reset */}
      <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mb-1">
            <span className="flex items-center gap-1">
              <BookmarkIcon className="w-3.5 h-3.5 text-indigo-500" />
              {t.totalBookmarks}
            </span>
            <span className="font-bold text-slate-900 dark:text-slate-100">{stats.totalBookmarks}</span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              {t.totalVisits}
            </span>
            <span className="font-bold text-slate-900 dark:text-slate-100">{stats.totalVisits}</span>
          </div>
        </div>

        <button
          onClick={onResetDefaultBookmarks}
          className="w-full flex items-center justify-center gap-1.5 py-2 px-3 text-[11px] font-medium text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          {t.restoreDefaults}
        </button>
      </div>
    </aside>
  );
};
