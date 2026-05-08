export const VIEWS = ['surah', 'juz', 'page', 'hizb', 'manzil', 'sajda', 'ruku'] as const;
export type ViewType = typeof VIEWS[number];
