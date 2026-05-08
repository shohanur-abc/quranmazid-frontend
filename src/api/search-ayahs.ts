"use server";

import { api } from '@/lib/api';
import { SearchResultDto } from '@/lib/api/model';

export async function searchAyahs(query: string): Promise<SearchResultDto[]> {
    if (!query || query.trim().length < 3) return [];

    try {
        return await api.searchAyahs({ q: query });
    } catch (e) {
        console.error(e);
        return [];
    }
}
