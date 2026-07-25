import React, { useState } from 'react';
import { Bookmark } from '../types';
import { getDomainFromUrl, getFaviconUrl } from '../utils/storage';
import { Globe, Star, Flame } from 'lucide-react';

interface BookmarkSpeedDialProps {
  bookmarks: Bookmark[];
  onLaunch: (bookmark: Bookmark) => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
}

export const BookmarkSpeedDial: React.FC<BookmarkSpeedDialProps> = ({
  bookmarks,
  onLaunch,
  onToggleFavorite,
}) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {bookmarks.map((bm) => (
        <SpeedDialTile
          key={bm.id}
          bookmark={bm}
          onLaunch={onLaunch}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};

interface TileProps {
  bookmark: Bookmark;
  onLaunch: (bookmark: Bookmark) => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
}

const SpeedDialTile: React.FC<TileProps> = ({ bookmark, onLaunch, onToggleFavorite }) => {
  const [imgError, setImgError] = useState(false);
  const domain = getDomainFromUrl(bookmark.url);
  const faviconUrl = getFaviconUrl(bookmark.url, bookmark.iconUrl);

  return (
    <div
      onClick={() => onLaunch(bookmark)}
      className="group relative flex flex-col items-center justify-center p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-lg transition-all duration-200 cursor-pointer text-center"
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(bookmark.id, e);
        }}
        className="absolute top-3 right-3 p-1 rounded-lg text-slate-300 dark:text-slate-600 hover:text-amber-500 transition-colors"
      >
        <Star className={`w-4 h-4 ${bookmark.isFavorite ? 'fill-amber-500 text-amber-500' : ''}`} />
      </button>

      <div className="relative flex items-center justify-center w-14 h-14 mb-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 shadow-inner group-hover:scale-105 transition-transform overflow-hidden">
        {!imgError && faviconUrl ? (
          <img
            src={faviconUrl}
            alt={bookmark.title}
            onError={() => setImgError(true)}
            className="w-8 h-8 object-contain rounded"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full text-indigo-600 dark:text-indigo-400 font-extrabold text-xl uppercase bg-indigo-50 dark:bg-indigo-950/40">
            {domain ? domain.charAt(0) : <Globe className="w-6 h-6" />}
          </div>
        )}
      </div>

      <h4 className="w-full text-xs font-bold text-slate-800 dark:text-slate-100 truncate mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
        {bookmark.title}
      </h4>

      <span className="text-[10px] text-slate-400 font-mono truncate max-w-full mb-1">
        {domain}
      </span>

      <div className="flex items-center gap-1 text-[10px] text-slate-400">
        <Flame className="w-3 h-3 text-amber-500" />
        <span>{bookmark.visitCount}</span>
      </div>
    </div>
  );
};
