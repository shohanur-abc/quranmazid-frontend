let activeWordEl: HTMLElement | null = null;
let activeVerseEl: HTMLElement | null = null;

const wordMap = new Map<string, HTMLElement>();
const verseMap = new Map<string, HTMLElement>();

export function registerWord(key: string, el: HTMLElement | null) {
    if (!el) {
        wordMap.delete(key);
        return;
    }
    wordMap.set(key, el);
}

export function getWordRef(key: string) {
    return wordMap.get(key) ?? null;
}

export function registerVerse(key: string, el: HTMLElement | null) {
    if (!el) {
        verseMap.delete(key);
        return;
    }
    verseMap.set(key, el);
}

export function setActiveWord(key: string) {
    if (activeWordEl) activeWordEl.dataset.active = "false";

    const el = wordMap.get(key);
    if (!el) return;

    el.dataset.active = "true";
    activeWordEl = el;
}

export function setActiveVerse(key: string) {
    if (activeVerseEl) activeVerseEl.dataset.verseActive = "false";

    const el = verseMap.get(key);
    if (!el) return;

    el.dataset.verseActive = "true";
    activeVerseEl = el;
}

export function scrollToVerse(key: string) {
    const el = verseMap.get(key);
    if (!el) return;

    el.scrollIntoView({ behavior: "smooth", block: "center" });
}

export function clearActive() {
    if (activeWordEl) activeWordEl.dataset.active = "false";
    activeWordEl = null;

    if (activeVerseEl) activeVerseEl.dataset.verseActive = "false";
    activeVerseEl = null;
}
