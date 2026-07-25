import { Bookmark, Category } from '../types';
import { DEFAULT_BOOKMARKS, DEFAULT_CATEGORIES } from '../data/defaultBookmarks';

const BOOKMARKS_STORAGE_KEY = 'my_fav_bookmarks_v1';
const CATEGORIES_STORAGE_KEY = 'my_fav_categories_v1';

export function getStoredBookmarks(): Bookmark[] {
  try {
    const data = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!data) {
      saveBookmarks(DEFAULT_BOOKMARKS);
      return DEFAULT_BOOKMARKS;
    }
    return JSON.parse(data);
  } catch (err) {
    console.error('Failed to load bookmarks from storage:', err);
    return DEFAULT_BOOKMARKS;
  }
}

export function saveBookmarks(bookmarks: Bookmark[]): void {
  try {
    localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
  } catch (err) {
    console.error('Failed to save bookmarks to storage:', err);
  }
}

export function getStoredCategories(): Category[] {
  try {
    const data = localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (!data) {
      saveCategories(DEFAULT_CATEGORIES);
      return DEFAULT_CATEGORIES;
    }
    return JSON.parse(data);
  } catch (err) {
    console.error('Failed to load categories from storage:', err);
    return DEFAULT_CATEGORIES;
  }
}

export function saveCategories(categories: Category[]): void {
  try {
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
  } catch (err) {
    console.error('Failed to save categories to storage:', err);
  }
}

/**
 * Normalizes URL string to include protocol if missing
 */
export function normalizeUrl(urlInput: string): string {
  let trimmed = urlInput.trim();
  if (!trimmed) return '';
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = `https://${trimmed}`;
  }
  return trimmed;
}

/**
 * Extracts clean domain name (e.g. "naver.com") from URL
 */
export function getDomainFromUrl(url: string): string {
  try {
    const parsed = new URL(normalizeUrl(url));
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/**
 * Generates Google favicon API URL for high quality icon
 */
export function getFaviconUrl(url: string, customIconUrl?: string): string {
  if (customIconUrl && customIconUrl.trim() !== '') {
    return customIconUrl;
  }
  const domain = getDomainFromUrl(url);
  if (!domain) return '';
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
}

/**
 * Export bookmarks to JSON download
 */
export function exportBookmarksToJSON(bookmarks: Bookmark[], categories: Category[]) {
  const exportData = {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    categories,
    bookmarks,
  };
  const jsonStr = JSON.stringify(exportData, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `즐겨찾기_백업_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Export bookmarks to HTML format compatible with Chrome/Safari/Edge import
 */
export function exportBookmarksToHTML(bookmarks: Bookmark[]) {
  let html = `<!DOCTYPE NETSCAPE-Bookmark-file-1>
<!-- This is an automatically generated file.
     It will read and write properly.
     Do Not Edit! -->
<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">
<TITLE>Bookmarks</TITLE>
<H1>Bookmarks</H1>
<DL><p>
`;

  // Group by category
  const categoriesMap = new Map<string, Bookmark[]>();
  bookmarks.forEach((bm) => {
    const cat = bm.category || '기타';
    if (!categoriesMap.has(cat)) categoriesMap.set(cat, []);
    categoriesMap.get(cat)!.push(bm);
  });

  categoriesMap.forEach((items, catName) => {
    html += `    <DT><H3>${catName}</H3>\n    <DL><p>\n`;
    items.forEach((item) => {
      const addDate = Math.floor(item.createdAt / 1000);
      html += `        <DT><A HREF="${item.url}" ADD_DATE="${addDate}">${item.title}</A>\n`;
    });
    html += `    </DL><p>\n`;
  });

  html += `</DL><p>\n`;

  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `즐겨찾기_브라우저_백업_${new Date().toISOString().slice(0, 10)}.html`;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Parse uploaded HTML or JSON file content to extract imported bookmarks
 */
export async function parseImportFile(file: File): Promise<{
  bookmarks: Bookmark[];
  categories?: Category[];
}> {
  const text = await file.text();

  if (file.name.endsWith('.json') || text.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed.bookmarks)) {
        return {
          bookmarks: parsed.bookmarks.map((b: Partial<Bookmark>) => ({
            id: b.id || `bm-imp-${Math.random().toString(36).substring(2, 9)}`,
            title: b.title || '제목 없음',
            url: normalizeUrl(b.url || 'https://'),
            category: b.category || '기타',
            tags: Array.isArray(b.tags) ? b.tags : [],
            description: b.description || '',
            isFavorite: Boolean(b.isFavorite),
            visitCount: Number(b.visitCount) || 0,
            createdAt: b.createdAt || Date.now(),
            updatedAt: Date.now(),
          })),
          categories: Array.isArray(parsed.categories) ? parsed.categories : undefined,
        };
      }
    } catch (e) {
      console.error('JSON parse error:', e);
    }
  }

  // Fallback: Parse HTML bookmark file (Netscape Bookmark Format)
  const parser = new DOMParser();
  const doc = parser.parseFromString(text, 'text/html');
  const links = Array.from(doc.querySelectorAll('a'));

  const importedBookmarks: Bookmark[] = links.map((link, idx) => {
    const title = link.textContent?.trim() || link.getAttribute('href') || '웹사이트';
    const href = link.getAttribute('href') || '';
    
    // Find folder/category name if available
    let category = '기타';
    const parentFolder = link.closest('dl')?.previousElementSibling;
    if (parentFolder && parentFolder.tagName.toUpperCase() === 'H3') {
      category = parentFolder.textContent?.trim() || '기타';
    }

    return {
      id: `bm-imp-html-${Date.now()}-${idx}`,
      title,
      url: normalizeUrl(href),
      category,
      tags: ['가져옴'],
      description: '',
      isFavorite: false,
      visitCount: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
  });

  return { bookmarks: importedBookmarks };
}
