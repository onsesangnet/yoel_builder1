import React, { useState } from 'react';
import { Bookmark } from '../types';
import { Translations } from '../utils/i18n';
import { getDomainFromUrl, getFaviconUrl } from '../utils/storage';
import { Star, ExternalLink, Copy, Edit2, Trash2, Globe, Flame } from 'lucide-react';

interface BookmarkListItemProps {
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

export const BookmarkListItem: React.FC<BookmarkListItemProps> = ({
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

  return (
    <div
      onClick={() => {
        if (isSelectMode && onToggleSelect) {
          onToggleSelect(bookmark.id);
        } else {
          onLaunch(bookmark);
        }
      }}
      className={`group flex items-center justify-between gap-4 p-3.5 bg-white dark:bg-slate-900 rounded-xl border transition-all duration-150 cursor-pointer shadow-xs hover:shadow-sm ${
        isSelected
          ? 'border-indigo-500 bg-indigo-50/20 dark:bg-indigo-950/20'
          : 'border-slate-200/80 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-slate-700'
      }`}
    >
      {/* Left: Favicon & Info */}
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        {isSelectMode && (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onToggleSelect && onToggleSelect(bookmark.id)}
            onClick={(e) => e.stopPropagation()}
            className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500 cursor-pointer shrink-0"
          />
        )}

        <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 shrink-0 overflow-hidden">
          {!imgError && faviconUrl ? (
            <img
              src={faviconUrl}
              alt={bookmark.title}
              onError={() => setImgError(true)}
              className="w-5 h-5 object-contain rounded"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase bg-indigo-50 dark:bg-indigo-950/40">
              {domain ? domain.charAt(0) : <Globe className="w-4 h-4" />}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-center">
          <div className="sm:col-span-5 min-w-0">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {bookmark.title}
            </h3>
            <p className="text-xs text-slate-400 font-mono truncate">{domain}</p>
          </div>

          <div className="sm:col-span-3 min-w-0 flex items-center gap-1.5">
            <span className="inline-block px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-md shrink-0">
              {bookmark.category}
            </span>
          </div>

          <div className="sm:col-span-4 hidden md:flex items-center gap-1 overflow-x-auto no-scrollbar">
            {bookmark.tags?.slice(0, 3).map((tag) => (
              <span
                key={tag}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTag && onSelectTag(tag);
                }}
                className="px-1.5 py-0.5 text-[10px] font-medium text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400 hover:text-indigo-600 rounded transition-colors shrink-0"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Visit count & action toolbar */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="hidden lg:flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 mr-2">
          <Flame className="w-3.5 h-3.5 text-amber-500" />
          <span>{t ? t.visits.replace('{count}', String(bookmark.visitCount)) : `${bookmark.visitCount}회`}</span>
        </div>

        <button
          title={bookmark.isFavorite ? (t ? t.removeFavorite : '즐겨찾기 해제') : (t ? t.addFavorite : '즐겨찾기 추가')}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(bookmark.id, e);
          }}
          className={`p-1.5 rounded-lg transition-colors ${
            bookmark.isFavorite
              ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40'
              : 'text-slate-300 dark:text-slate-600 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Star className={`w-4 h-4 ${bookmark.isFavorite ? 'fill-amber-500' : ''}`} />
        </button>

        <div className="flex items-center gap-1">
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
          <button
            title={t ? t.openInNewTab : '열기'}
            onClick={(e) => {
              e.stopPropagation();
              onLaunch(bookmark);
            }}
            className="p-1.5 rounded-lg text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
