"use server";

export async function searchAyahs(query: string): Promise<SearchResult[]> {
    if (!query || query.trim().length < 3) return [];

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
    try {
        const response = await fetch(`${backendUrl}/ayahs/search?q=${encodeURIComponent(query)}`, {
            cache: 'no-store'
        });
        if (!response.ok) {
            console.error("Failed to search ayahs from backend", response.statusText);
            return [];
        }
        const data = await response.json();
        return data as SearchResult[];
    } catch (e) {
        console.error(e);
        return [];
    }
}


export type SearchResult = {
    globalIndex: number;
    surahNumber: number;
    ayahNumber: number;
    text: string;
    source: string;
};
