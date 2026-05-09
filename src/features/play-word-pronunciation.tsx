
let audio: HTMLAudioElement | null = null;

export function playWordPronunciation(wordKey: string) {
    const [surah, ayah, word] = wordKey.split(":");
    const url = `https://verses.quran.com/wbw/${surah.padStart(3, "0")}_${ayah.padStart(3, "0")}_${word.padStart(3, "0")}.mp3`;

    if (!audio) audio = new Audio();

    audio.pause();
    audio.currentTime = 0;
    audio.src = url;

    audio.play().catch(console.error);
}