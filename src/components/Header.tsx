import React from 'react';
import { ViewMode, SortOption } from '../types';
import { Language, Translations, LANGUAGE_OPTIONS } from '../utils/i18n';
import {
  Search,
  Plus,
  Grid,
  List,
  LayoutGrid,
  Download,
  CheckSquare,
  X,
  SlidersHorizontal,
  BookmarkCheck,
  Globe,
} from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  sortOption: SortOption;
  onSortChange: (sort: SortOption) => void;
  onOpenAddModal: () => void;
  onOpenImportExportModal: () => void;
  isSelectMode: boolean;
  onToggleSelectMode: () => void;
  selectedCount: number;
  onBatchDelete: () => void;
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  t: Translations;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  sortOption,
  onSortChange,
  onOpenAddModal,
  onOpenImportExportModal,
  isSelectMode,
  onToggleSelectMode,
  selectedCount,
  onBatchDelete,
  currentLang,
  onLangChange,
  t,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-4 py-3 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Logo & App Name */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white shadow-md shadow-indigo-500/25 shrink-0">
              <BookmarkCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold text-slate-900 dark:text-slate-100 leading-tight">
                {t.appName}
              </h1>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          {/* Mobile Quick Action */}
          <div className="flex items-center gap-1.5 md:hidden">
            <button
              onClick={onOpenAddModal}
              className="p-2 rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm"
              title={t.newBookmark}
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search Input Bar */}
        <div className="relative w-full md:max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 text-slate-900 dark:text-slate-100 transition-all"
          />
          <Search className="absolute left-3 top-2.5 sm:top-2.5 w-4 h-4 text-slate-400 pointer-events-none" />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Toolbar: Views, Sorting, Language & Buttons */}
        <div className="flex items-center justify-between md:justify-end gap-2 w-full md:w-auto overflow-x-auto no-scrollbar">
          {/* Language Selector Dropdown */}
          <div className="relative flex items-center shrink-0">
            <select
              value={currentLang}
              onChange={(e) => onLangChange(e.target.value as Language)}
              className="pl-7 pr-3 py-1.5 text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 rounded-xl text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer appearance-none hover:bg-slate-200/60 dark:hover:bg-slate-700 transition-colors"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.flag} {opt.name}
                </option>
              ))}
            </select>
            <Globe className="absolute left-2.5 w-3.5 h-3.5 text-indigo-500 pointer-events-none" />
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl shrink-0">
            <button
              title={t.cardView}
              onClick={() => onViewModeChange('grid')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              title={t.listView}
              onClick={() => onViewModeChange('list')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              title={t.speedDialView}
              onClick={() => onViewModeChange('speeddial')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'speeddial'
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>

          {/* Sort Selector */}
          <div className="relative flex items-center shrink-0">
            <select
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="pl-7 pr-3 py-1.5 text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 rounded-xl text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer appearance-none"
            >
              <option value="recent">{t.sortRecent}</option>
              <option value="popular">{t.sortPopular}</option>
              <option value="title">{t.sortTitle}</option>
              <option value="oldest">{t.sortOldest}</option>
            </select>
            <SlidersHorizontal className="absolute left-2.5 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>

          {/* Select Mode / Batch Delete */}
          <button
            onClick={onToggleSelectMode}
            className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors shrink-0 ${
              isSelectMode
                ? 'bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 border border-indigo-200 dark:border-indigo-800'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title={t.batchSelect}
          >
            <CheckSquare className="w-4 h-4" />
            <span className="hidden sm:inline">{t.batchSelect}</span>
          </button>

          {isSelectMode && selectedCount > 0 && (
            <button
              onClick={onBatchDelete}
              className="px-3 py-1.5 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-xs transition-colors shrink-0"
            >
              {selectedCount}{t.deleteSelected}
            </button>
          )}

          {/* Export/Import Modal Button */}
          <button
            onClick={onOpenImportExportModal}
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors shrink-0"
            title={t.backupAndImport}
          >
            <Download className="w-4 h-4" />
          </button>

          {/* Add Bookmark Primary Button */}
          <button
            onClick={onOpenAddModal}
            className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-500/20 transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{t.newBookmark}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
