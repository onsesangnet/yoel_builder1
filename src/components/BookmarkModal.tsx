import React, { useState, useEffect } from 'react';
import { Bookmark, Category } from '../types';
import { Translations } from '../utils/i18n';
import { normalizeUrl, getDomainFromUrl, getFaviconUrl } from '../utils/storage';
import { X, Globe, Plus, Sparkles, Tag, Folder, Link as LinkIcon } from 'lucide-react';

interface BookmarkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (bookmark: Omit<Bookmark, 'id' | 'visitCount' | 'createdAt' | 'updatedAt'> & { id?: string }) => void;
  initialBookmark?: Bookmark | null;
  categories: Category[];
  onRequestAddCategory: () => void;
  t?: Translations;
}

export const BookmarkModal: React.FC<BookmarkModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialBookmark,
  categories,
  onRequestAddCategory,
  t,
}) => {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState('기타');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [description, setDescription] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [iconUrl, setIconUrl] = useState('');
  const [previewError, setPreviewError] = useState(false);

  useEffect(() => {
    if (initialBookmark) {
      setTitle(initialBookmark.title);
      setUrl(initialBookmark.url);
      setCategory(initialBookmark.category);
      setTags(initialBookmark.tags || []);
      setDescription(initialBookmark.description || '');
      setIsFavorite(initialBookmark.isFavorite || false);
      setIconUrl(initialBookmark.iconUrl || '');
    } else {
      setTitle('');
      setUrl('');
      setCategory(categories[0]?.name || (t ? t.otherCategory : '기타'));
      setTags([]);
      setDescription('');
      setIsFavorite(false);
      setIconUrl('');
    }
    setPreviewError(false);
  }, [initialBookmark, isOpen, categories, t]);

  if (!isOpen) return null;

  // Auto detect domain and suggest title if title is empty
  const handleUrlBlur = () => {
    if (!url) return;
    const norm = normalizeUrl(url);
    setUrl(norm);
    if (!title) {
      const domain = getDomainFromUrl(norm);
      if (domain) {
        // Capitalize domain name
        const cleanName = domain.split('.')[0];
        const suggested = cleanName.charAt(0).toUpperCase() + cleanName.slice(1);
        setTitle(suggested);
      }
    }
  };

  const handleAddTag = (e: React.KeyboardEvent | React.MouseEvent) => {
    if ('key' in e && e.key !== 'Enter' && e.key !== ',') return;
    e.preventDefault();
    const trimmed = tagInput.trim().replace(/^#/, '');
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    const normalizedUrl = normalizeUrl(url);
    const domain = getDomainFromUrl(normalizedUrl);
    const finalTitle = title.trim() || domain || (t ? t.newBookmark : '새 즐겨찾기');

    onSave({
      id: initialBookmark?.id,
      title: finalTitle,
      url: normalizedUrl,
      category,
      tags,
      description: description.trim(),
      isFavorite,
      iconUrl: iconUrl.trim() || undefined,
    });
    onClose();
  };

  const currentFavicon = getFaviconUrl(url || 'https://example.com', iconUrl);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <LinkIcon className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {initialBookmark
                ? (t ? t.editBookmarkTitle : '즐겨찾기 수정')
                : (t ? t.addBookmarkTitle : '새 즐겨찾기 추가')}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* URL Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {t ? t.urlLabel : '웹사이트 주소 (URL)'} <span className="text-rose-500">*</span>
            </label>
            <div className="relative flex items-center">
              <input
                type="text"
                required
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  setPreviewError(false);
                }}
                onBlur={handleUrlBlur}
                placeholder={t ? t.urlPlaceholder : 'https://naver.com 또는 github.com'}
                className="w-full pl-3 pr-10 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 text-slate-900 dark:text-slate-100"
              />
              <div className="absolute right-3 w-5 h-5 flex items-center justify-center shrink-0">
                {!previewError && url ? (
                  <img
                    src={currentFavicon}
                    alt="Favicon"
                    onError={() => setPreviewError(true)}
                    className="w-4 h-4 object-contain rounded"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <Globe className="w-4 h-4 text-slate-400" />
                )}
              </div>
            </div>
          </div>

          {/* Title Input */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t ? t.titleLabel : '제목'} <span className="text-rose-500">*</span>
              </label>
              {url && !title && (
                <button
                  type="button"
                  onClick={() => {
                    const dom = getDomainFromUrl(url);
                    if (dom) {
                      const clean = dom.split('.')[0];
                      setTitle(clean.charAt(0).toUpperCase() + clean.slice(1));
                    }
                  }}
                  className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline"
                >
                  <Sparkles className="w-3 h-3" /> {t ? t.autoTitleButton : '도메인명으로 자동 입력'}
                </button>
              )}
            </div>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t ? t.titlePlaceholder : '예: 네이버, GitHub, ChatGPT'}
              className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 text-slate-900 dark:text-slate-100"
            />
          </div>

          {/* Category Select */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t ? t.categoryLabel : '카테고리'}
              </label>
              <button
                type="button"
                onClick={onRequestAddCategory}
                className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 flex items-center gap-0.5 hover:underline"
              >
                <Plus className="w-3 h-3" /> {t ? t.newCategoryButton : '새 카테고리'}
              </button>
            </div>
            <div className="relative">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 text-slate-900 dark:text-slate-100 appearance-none"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
                {!categories.some((c) => c.name === '기타') && (
                  <option value="기타">{t ? t.otherCategory : '기타'}</option>
                )}
              </select>
              <Folder className="absolute right-3 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Tags Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {t ? t.tagsLabel : '태그 (Enter 키로 추가)'}
            </label>
            <div className="flex items-center gap-2 mb-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleAddTag}
                  placeholder={t ? t.tagsPlaceholder : '예: 코딩, 뉴스, 쇼핑'}
                  className="w-full pl-8 pr-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 text-slate-900 dark:text-slate-100"
                />
                <Tag className="absolute left-2.5 top-2.5 w-4 h-4 text-slate-400" />
              </div>
              <button
                type="button"
                onClick={handleAddTag}
                className="px-3 py-2 text-xs font-semibold text-white bg-slate-800 dark:bg-slate-700 hover:bg-slate-700 dark:hover:bg-slate-600 rounded-xl transition-colors"
              >
                {t ? t.addTagButton : '추가'}
              </button>
            </div>

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/50 dark:border-indigo-800/50 rounded-lg"
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="text-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-200"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {t ? t.memoLabel : '메모 / 설명 (선택)'}
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t ? t.memoPlaceholder : '사이트에 대한 간단한 노트나 관련 설명을 입력하세요.'}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 text-slate-900 dark:text-slate-100"
            />
          </div>

          {/* Favorite Pin Checkbox */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="isFavoriteCheck"
              checked={isFavorite}
              onChange={(e) => setIsFavorite(e.target.checked)}
              className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500 cursor-pointer"
            />
            <label
              htmlFor="isFavoriteCheck"
              className="text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer select-none"
            >
              {t ? t.pinFavoriteCheckbox : '⭐ 상단 즐겨찾기(Favorites)에 고정'}
            </label>
          </div>

          {/* Footer buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            >
              {t ? t.cancel : '취소'}
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-500/20 transition-all"
            >
              {initialBookmark
                ? (t ? t.saveEditButton : '수정 완료')
                : (t ? t.saveBookmarkButton : '즐겨찾기 저장')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
