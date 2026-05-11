import { create } from "zustand";
import type { Virtualizer } from "@tanstack/react-virtual";

interface VirtualStore {
    virtualizer: Virtualizer<Window, Element> | Virtualizer<HTMLElement, Element> | null;
    setVirtualizer: (v: Virtualizer<Window, Element> | Virtualizer<HTMLElement, Element>) => void;
    scrollToAyah: (ayahId: string) => void;
    virtualAyah: (ayahId: string) => HTMLLIElement | null;

}

export const ayahToKeyMap = new Map<string, number>();
export const ayahToRefMap = new Map<string, HTMLLIElement>();


export const useVirtualStore = create<VirtualStore>((set, get) => ({
    virtualizer: null,
    setVirtualizer: (v) => set({ virtualizer: v }),

    scrollToAyah: (ayahId) => {
        const index = ayahToKeyMap.get(ayahId);
        if (index !== undefined) {
            get().virtualizer?.scrollToIndex(index, { align: "start", behavior: "smooth" });
        }
    },
    virtualAyah: (ayahId) => {
        console.log("Retrieving virtual Ayah for ID:", ayahId);
        return ayahToRefMap.get(ayahId) || null;
    }
}));