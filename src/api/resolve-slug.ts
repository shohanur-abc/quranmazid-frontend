import { api } from "@/lib/api";

export async function resolveSlug(slug: string[]) {
    try {
        return await api.resolveSlug({
            slug: slug.join('/'),
        });
    } catch {
        return null;
    }
}

