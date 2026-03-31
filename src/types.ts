export interface Article {
  id: string;
  title: string;
  shortDescription: string;
  fullContent: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  category: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  views: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface AdminStats {
  totalPosts: number;
  totalViews: number;
  activeUsers: number;
  categoriesCount: number;
}
