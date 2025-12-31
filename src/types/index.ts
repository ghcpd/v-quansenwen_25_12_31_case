export * from './user';
export * from './post';
export * from './comment';

export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export type Theme = 'light' | 'dark';

export interface AppSettings {
  theme: Theme;
  language: string;
}
