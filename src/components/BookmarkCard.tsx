import React, { useState } from 'react';
import { Bookmark } from '../types';
import { Translations } from '../utils/i18n';
import { getDomainFromUrl, getFaviconUrl } from '../utils/storage';
import { Star, ExternalLink, Copy, Edit2, Trash2, Globe, Flame } from 'lucide-react';

interface BookmarkCardProps {
  bookmark: Bookmark;
  onLaunch: (bookmark: Bookmark) => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onCopyUrl: (url: string, e: React.MouseEvent) => void;
  onEdit: (bookmark: Bookmark, e: React.MouseEvent) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
  onSelectTag?: (tag: string) => void;
  isSelectMode?: boolean;
  isSelected?: boolean;
  onToggleSelect?: (id: string) => void;
  t?: Translations;
}

export const BookmarkCard: React.FC<BookmarkCardProps> = ({
  bookmark,
  onLaunch,
  onToggleFavorite,
  onCopyUrl,
  onEdit,
  onDelete,
  onSelectTag,
  isSelectMode,
  isSelected,
  onToggleSelect,
  t,
}) => {
  const [imgError, setImgError] = useState(false);
  const domain = getDomainFromUrl(bookmark.url);
  const faviconUrl = getFaviconUrl(bookmark.url, bookmark.iconUrl);

  const handleClick = (e: React.MouseEvent) => {
    if (isSelectMode && onToggleSelect) {
      onToggleSelect(bookmark.id);
      return;
    }
    onLaunch(bookmark);
  };

  return (
    <div
      onClick={handleClick}
      className={`group relative flex flex-col justify-between p-4 bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md ${
        isSelected
          ? 'border-indigo-500 ring-2 ring-indigo-500/20 bg-indigo-50/20 dark:bg-indigo-950/20'
          : 'border-slate-200/80 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-slate-700'
      }`}
    >
      {/* Top row: Checkbox or Favicon + Category & Actions */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3 min-w-0">
            {isSelectMode && (
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => onToggleSelect && onToggleSelect(bookmark.id)}
                onClick={(e) => e.stopPropagation()}
                className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500 cursor-pointer shrink-0"
              />
            )}
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 shrink-0 overflow-hidden">
              {!imgError && faviconUrl ? (
                <img
                  src={faviconUrl}
                  alt={bookmark.title}
                  onError={() => setImgError(true)}
                  className="w-6 h-6 object-contain rounded"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-full text-indigo-600 dark:text-indigo-400 font-bold text-base uppercase bg-indigo-50 dark:bg-indigo-950/40">
                  {domain ? domain.charAt(0) : <Globe className="w-5 h-5" />}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <span className="inline-block px-2 py-0.5 mb-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-md">
                {bookmark.category}
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {bookmark.title}
              </h3>
            </div>
          </div>

          <button
            title={bookmark.isFavorite ? (t ? t.removeFavorite : '즐겨찾기 해제') : (t ? t.addFavorite : '즐겨찾기 추가')}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(bookmark.id, e);
            }}
            className={`p-1.5 rounded-lg transition-colors shrink-0 ${
              bookmark.isFavorite
                ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/50'
                : 'text-slate-300 dark:text-slate-600 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Star className={`w-4 h-4 ${bookmark.isFavorite ? 'fill-amber-500' : ''}`} />
          </button>
        </div>

        {/* URL Domain & Description */}
        <p className="text-xs text-slate-400 dark:text-slate-500 truncate mb-1.5 font-mono">
          {domain}
        </p>

        {bookmark.description && (
          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-3">
            {bookmark.description}
          </p>
        )}

        {/* Tags */}
        {bookmark.tags && bookmark.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {bookmark.tags.map((tag) => (
              <span
                key={tag}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTag && onSelectTag(tag);
                }}
                className="px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-950 dark:hover:text-indigo-300 rounded-md transition-colors cursor-pointer"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Card Footer: Visit count & action buttons */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-[11px]">
          <Flame className="w-3.5 h-3.5 text-amber-500" />
          <span>{t ? t.visits.replace('{count}', String(bookmark.visitCount)) : `방문 ${bookmark.visitCount}회`}</span>
        </div>

        <div className="flex items-center gap-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            title={t ? t.copyUrl : 'URL 복사'}
            onClick={(e) => {
              e.stopPropagation();
              onCopyUrl(bookmark.url, e);
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button
            title={t ? t.edit : '수정'}
            onClick={(e) => {
              e.stopPropagation();
              onEdit(bookmark, e);
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            title={t ? t.delete : '삭제'}
            onClick={(e) => {
              e.stopPropagation();
              onDelete(bookmark.id, e);
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <div className="w-px h-3 bg-slate-200 dark:bg-slate-700 mx-0.5" />
          <button
            title={t ? t.openInNewTab : '새 탭에서 열기'}
            onClick={(e) => {
              e.stopPropagation();
              onLaunch(bookmark);
            }}
            className="p-1.5 rounded-lg text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
