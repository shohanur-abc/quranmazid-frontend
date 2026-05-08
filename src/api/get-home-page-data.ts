import { api } from "@/lib/api";

export async function getHomePageData() {
    try {
        return await api.getHomeData();
    } catch (e) {
        console.error(e);
        return null;
    }
}


