import React, { useState, useEffect, useMemo } from 'react';
import { Bookmark, Category, ViewMode, SortOption, AppStats } from './types';
import { Language, TRANSLATIONS } from './utils/i18n';
import {
  getStoredBookmarks,
  saveBookmarks,
  getStoredCategories,
  saveCategories,
} from './utils/storage';
import { DEFAULT_BOOKMARKS, DEFAULT_CATEGORIES } from './data/defaultBookmarks';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { BookmarkCard } from './components/BookmarkCard';
import { BookmarkListItem } from './components/BookmarkListItem';
import { BookmarkSpeedDial } from './components/BookmarkSpeedDial';
import { BookmarkModal } from './components/BookmarkModal';
import { CategoryModal } from './components/CategoryModal';
import { ImportExportModal } from './components/ImportExportModal';
import { ToastContainer, ToastMessage } from './components/Toast';
import { BookmarkX, Sparkles, FilterX, Plus } from 'lucide-react';

export default function App() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortOption, setSortOption] = useState<SortOption>('recent');

  // Language state
  const [lang, setLang] = useState<Language>('ko');
  const t = useMemo(() => TRANSLATIONS[lang], [lang]);

  // Modals state
  const [isBookmarkModalOpen, setIsBookmarkModalOpen] = useState(false);
  const [editingBookmark, setEditingBookmark] = useState<Bookmark | null>(null);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isImportExportModalOpen, setIsImportExportModalOpen] = useState(false);

  // Batch Select state
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Toasts state
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Load initial data from localStorage
  useEffect(() => {
    setBookmarks(getStoredBookmarks());
    setCategories(getStoredCategories());
  }, []);

  // Sync state changes to storage
  const updateAndSaveBookmarks = (newBookmarks: Bookmark[]) => {
    setBookmarks(newBookmarks);
    saveBookmarks(newBookmarks);
  };

  const updateAndSaveCategories = (newCategories: Category[]) => {
    setCategories(newCategories);
    saveCategories(newCategories);
  };

  // Helper to add toast messages
  const addToast = (text: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Launch Bookmark in new window & update visit count
  const handleLaunch = (bm: Bookmark) => {
    const updated = bookmarks.map((b) => {
      if (b.id === bm.id) {
        return {
          ...b,
          visitCount: (b.visitCount || 0) + 1,
          lastVisitedAt: Date.now(),
        };
      }
      return b;
    });
    updateAndSaveBookmarks(updated);
    window.open(bm.url, '_blank', 'noopener,noreferrer');
  };

  // Toggle Favorite Status
  const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = bookmarks.map((b) => {
      if (b.id === id) {
        const nextFav = !b.isFavorite;
        addToast(nextFav ? t.toastFavAdded : t.toastFavRemoved, 'info');
        return { ...b, isFavorite: nextFav, updatedAt: Date.now() };
      }
      return b;
    });
    updateAndSaveBookmarks(updated);
  };

  // Copy URL to Clipboard
  const handleCopyUrl = async (url: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(url);
      addToast(t.toastCopied, 'success');
    } catch {
      addToast(t.toastCopyFailed, 'error');
    }
  };

  // Save Bookmark (Create or Edit)
  const handleSaveBookmark = (
    data: Omit<Bookmark, 'id' | 'visitCount' | 'createdAt' | 'updatedAt'> & { id?: string }
  ) => {
    if (data.id) {
      // Edit existing
      const updated = bookmarks.map((b) =>
        b.id === data.id
          ? {
              ...b,
              ...data,
              updatedAt: Date.now(),
            }
          : b
      );
      updateAndSaveBookmarks(updated);
      addToast(t.toastSaved, 'success');
    } else {
      // Create new
      const newBm: Bookmark = {
        ...data,
        id: `bm-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        visitCount: 0,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      updateAndSaveBookmarks([newBm, ...bookmarks]);
      addToast(t.toastAdded, 'success');
    }
  };

  // Delete single bookmark
  const handleDeleteBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(t.confirmDeleteBookmark)) {
      const updated = bookmarks.filter((b) => b.id !== id);
      updateAndSaveBookmarks(updated);
      addToast(t.toastDeleted, 'info');
    }
  };

  // Batch Selection
  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleBatchDelete = () => {
    if (selectedIds.size === 0) return;
    if (window.confirm(t.confirmBatchDelete.replace('{count}', String(selectedIds.size)))) {
      const updated = bookmarks.filter((b) => !selectedIds.has(b.id));
      updateAndSaveBookmarks(updated);
      addToast(t.toastBatchDeleted.replace('{count}', String(selectedIds.size)), 'info');
      setSelectedIds(new Set());
      setIsSelectMode(false);
    }
  };

  // Category Management
  const handleAddCategory = (catData: Omit<Category, 'id'>) => {
    const newCat: Category = {
      ...catData,
      id: `cat-${Date.now()}`,
    };
    if (categories.some((c) => c.name === newCat.name)) {
      addToast(t.toastCategoryExists, 'error');
      return;
    }
    updateAndSaveCategories([...categories, newCat]);
    addToast(t.toastCategoryAdded, 'success');
  };

  const handleDeleteCategory = (categoryId: string) => {
    const targetCat = categories.find((c) => c.id === categoryId);
    if (!targetCat) return;
    if (window.confirm(t.confirmDeleteCategory.replace('{name}', targetCat.name))) {
      const updatedCats = categories.filter((c) => c.id !== categoryId);
      updateAndSaveCategories(updatedCats);

      // Reassign affected bookmarks to '기타' or other category
      const fallbackCat = t.otherCategory;
      const updatedBms = bookmarks.map((b) =>
        b.category === targetCat.name ? { ...b, category: fallbackCat } : b
      );
      updateAndSaveBookmarks(updatedBms);
      addToast(t.toastCategoryDeleted, 'info');
    }
  };

  // Import complete handler
  const handleImportComplete = (data: { bookmarks: Bookmark[]; categories?: Category[] }) => {
    if (data.categories && data.categories.length > 0) {
      // Merge categories without duplicates
      const existingNames = new Set(categories.map((c) => c.name));
      const newCats = [...categories];
      data.categories.forEach((c) => {
        if (!existingNames.has(c.name)) {
          newCats.push(c);
        }
      });
      updateAndSaveCategories(newCats);
    }

    // Merge bookmarks (avoid exact id collisions)
    const existingIds = new Set(bookmarks.map((b) => b.id));
    const merged = [...bookmarks];
    let addedCount = 0;

    data.bookmarks.forEach((b) => {
      let finalId = b.id;
      if (existingIds.has(finalId)) {
        finalId = `bm-imp-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
      }
      merged.push({ ...b, id: finalId });
      addedCount++;
    });

    updateAndSaveBookmarks(merged);
    addToast(t.toastImportSuccess.replace('{count}', String(addedCount)), 'success');
  };

  // Reset to default presets
  const handleResetDefaultBookmarks = () => {
    if (window.confirm(t.confirmRestoreDefaults)) {
      updateAndSaveBookmarks(DEFAULT_BOOKMARKS);
      updateAndSaveCategories(DEFAULT_CATEGORIES);
      addToast(t.toastRestored, 'success');
    }
  };

  // Calculate statistics
  const stats: AppStats = useMemo(() => {
    return {
      totalBookmarks: bookmarks.length,
      totalFavorites: bookmarks.filter((b) => b.isFavorite).length,
      totalVisits: bookmarks.reduce((sum, b) => sum + (b.visitCount || 0), 0),
      totalCategories: categories.length,
    };
  }, [bookmarks, categories]);

  // Available tags across all bookmarks
  const availableTags = useMemo(() => {
    const set = new Set<string>();
    bookmarks.forEach((b) => {
      b.tags?.forEach((t) => set.add(t));
    });
    return Array.from(set);
  }, [bookmarks]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    bookmarks.forEach((b) => {
      const cat = b.category || t.otherCategory;
      map[cat] = (map[cat] || 0) + 1;
    });
    return map;
  }, [bookmarks, t]);

  // Filter & Sort Pipeline
  const filteredAndSortedBookmarks = useMemo(() => {
    let list = [...bookmarks];

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.url.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q) ||
          (b.description && b.description.toLowerCase().includes(q)) ||
          (b.tags && b.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }

    // Category filter
    if (selectedCategory === 'favorites') {
      list = list.filter((b) => b.isFavorite);
    } else if (selectedCategory !== 'all') {
      list = list.filter((b) => b.category === selectedCategory);
    }

    // Tag filter
    if (selectedTag) {
      list = list.filter((b) => b.tags && b.tags.includes(selectedTag));
    }

    // Sorting
    list.sort((a, b) => {
      if (sortOption === 'recent') {
        return b.createdAt - a.createdAt;
      }
      if (sortOption === 'popular') {
        return (b.visitCount || 0) - (a.visitCount || 0);
      }
      if (sortOption === 'title') {
        return a.title.localeCompare(b.title);
      }
      if (sortOption === 'oldest') {
        return a.createdAt - b.createdAt;
      }
      return 0;
    });

    return list;
  }, [bookmarks, searchQuery, selectedCategory, selectedTag, sortOption]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Header Bar */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        sortOption={sortOption}
        onSortChange={setSortOption}
        onOpenAddModal={() => {
          setEditingBookmark(null);
          setIsBookmarkModalOpen(true);
        }}
        onOpenImportExportModal={() => setIsImportExportModalOpen(true)}
        isSelectMode={isSelectMode}
        onToggleSelectMode={() => {
          setIsSelectMode(!isSelectMode);
          setSelectedIds(new Set());
        }}
        selectedCount={selectedIds.size}
        onBatchDelete={handleBatchDelete}
        currentLang={lang}
        onLangChange={setLang}
        t={t}
      />

      {/* Main Body */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 flex flex-col lg:flex-row gap-6">
        {/* Left Sidebar */}
        <Sidebar
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedTag={selectedTag}
          onSelectTag={setSelectedTag}
          availableTags={availableTags}
          stats={stats}
          onRequestAddCategory={() => setIsCategoryModalOpen(true)}
          onResetDefaultBookmarks={handleResetDefaultBookmarks}
          categoryCounts={categoryCounts}
          t={t}
        />

        {/* Content Main Panel */}
        <main className="flex-1 min-w-0">
          {/* Active Filter Title Bar */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-slate-900 dark:text-slate-100">
                {selectedCategory === 'all' && !selectedTag && t.allBookmarks}
                {selectedCategory === 'favorites' && !selectedTag && `⭐ ${t.favoritesPinned}`}
                {selectedCategory !== 'all' && selectedCategory !== 'favorites' && !selectedTag && selectedCategory}
                {selectedTag && `#${selectedTag}`}
              </h2>
              <span className="text-xs font-bold text-slate-400 bg-slate-200/70 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                {filteredAndSortedBookmarks.length}
              </span>
            </div>

            {(selectedTag || searchQuery || selectedCategory !== 'all') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedTag(null);
                }}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
              >
                <FilterX className="w-3.5 h-3.5" />
                {t.clearFilter}
              </button>
            )}
          </div>

          {/* Bookmarks Display List */}
          {filteredAndSortedBookmarks.length > 0 ? (
            <div>
              {viewMode === 'grid' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredAndSortedBookmarks.map((bm) => (
                    <BookmarkCard
                      key={bm.id}
                      bookmark={bm}
                      onLaunch={handleLaunch}
                      onToggleFavorite={handleToggleFavorite}
                      onCopyUrl={handleCopyUrl}
                      onEdit={(item) => {
                        setEditingBookmark(item);
                        setIsBookmarkModalOpen(true);
                      }}
                      onDelete={handleDeleteBookmark}
                      onSelectTag={(t) => setSelectedTag(t)}
                      isSelectMode={isSelectMode}
                      isSelected={selectedIds.has(bm.id)}
                      onToggleSelect={handleToggleSelect}
                      t={t}
                    />
                  ))}
                </div>
              )}

              {viewMode === 'list' && (
                <div className="space-y-2">
                  {filteredAndSortedBookmarks.map((bm) => (
                    <BookmarkListItem
                      key={bm.id}
                      bookmark={bm}
                      onLaunch={handleLaunch}
                      onToggleFavorite={handleToggleFavorite}
                      onCopyUrl={handleCopyUrl}
                      onEdit={(item) => {
                        setEditingBookmark(item);
                        setIsBookmarkModalOpen(true);
                      }}
                      onDelete={handleDeleteBookmark}
                      onSelectTag={(t) => setSelectedTag(t)}
                      isSelectMode={isSelectMode}
                      isSelected={selectedIds.has(bm.id)}
                      onToggleSelect={handleToggleSelect}
                      t={t}
                    />
                  ))}
                </div>
              )}

              {viewMode === 'speeddial' && (
                <BookmarkSpeedDial
                  bookmarks={filteredAndSortedBookmarks}
                  onLaunch={handleLaunch}
                  onToggleFavorite={handleToggleFavorite}
                />
              )}
            </div>
          ) : (
            /* Empty State */
            <div className="flex flex-col items-center justify-center py-16 px-4 bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 text-center">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-500 flex items-center justify-center mb-3">
                <BookmarkX className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                {t.noBookmarksFound}
              </h3>
              <p className="text-xs text-slate-400 max-w-sm mb-4">
                {searchQuery
                  ? t.noSearchMatch.replace('{query}', searchQuery)
                  : t.noCategoryMatch}
              </p>
              <button
                onClick={() => {
                  setEditingBookmark(null);
                  setIsBookmarkModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md transition-all"
              >
                <Plus className="w-4 h-4" />
                {t.addFirstBookmark}
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      <BookmarkModal
        isOpen={isBookmarkModalOpen}
        onClose={() => {
          setIsBookmarkModalOpen(false);
          setEditingBookmark(null);
        }}
        onSave={handleSaveBookmark}
        initialBookmark={editingBookmark}
        categories={categories}
        onRequestAddCategory={() => {
          setIsBookmarkModalOpen(false);
          setIsCategoryModalOpen(true);
        }}
        t={t}
      />

      <CategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        categories={categories}
        onAddCategory={handleAddCategory}
        onDeleteCategory={handleDeleteCategory}
        t={t}
      />

      <ImportExportModal
        isOpen={isImportExportModalOpen}
        onClose={() => setIsImportExportModalOpen(false)}
        bookmarks={bookmarks}
        categories={categories}
        onImportComplete={handleImportComplete}
        t={t}
      />

      {/* Floating Toast Container */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
