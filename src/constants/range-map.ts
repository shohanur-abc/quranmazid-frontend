import { ViewType } from "./views";

export const RANGE_MAP: Record<ViewType, [number, number]> = {
    surah: [1, 114],
    juz: [1, 30],
    page: [1, 604],
    ruku: [1, 556],
    manzil: [1, 7],
    hizb: [1, 60],
    sajda: [1, 14],
} as const;