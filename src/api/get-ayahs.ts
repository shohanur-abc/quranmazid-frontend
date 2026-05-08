"use server";

import { api } from '@/lib/api';

export async function getAyahs(start: number, end: number) {
    try {
        return await api.getAyahs({ start, end });
    } catch (e) {
        console.error(e);
        return [];
    }
}
