export interface Bookmark {
  id: string;
  title: string;
  url: string;
  category: string; // Category name or ID
  tags: string[];
  description?: string;
  isFavorite: boolean;
  visitCount: number;
  createdAt: number; // Timestamp
  updatedAt: number; // Timestamp
  lastVisitedAt?: number; // Timestamp
  customColor?: string;
  iconUrl?: string;
}

export interface Category {
  id: string;
  name: string;
  iconName: string; // Lucide icon identifier
  color: string; // Tailwind color or hex
  description?: string;
}

export type ViewMode = 'grid' | 'list' | 'speeddial';

export type SortOption = 'recent' | 'popular' | 'title' | 'oldest';

export interface AppStats {
  totalBookmarks: number;
  totalFavorites: number;
  totalVisits: number;
  totalCategories: number;
}
