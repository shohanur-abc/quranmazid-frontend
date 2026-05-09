export async function playAyah(
    verseKey: string,
    reciter = "AbdulBaset",
    style = "Mujawwad"
) {
    const [surah, ayah] = verseKey.split(":");

    if (!surah || !ayah) {
        console.warn("Invalid verseKey:", verseKey);
        return;
    }

    const file = `${surah.padStart(3, "0")}${ayah.padStart(3, "0")}`;

    const url = `https://audio.qurancdn.com/${reciter}/${style}/mp3/${file}.mp3`;

    const audio = new Audio(url);

    audio.play().catch((err) => {
        console.error("Audio play failed:", err);
    });

    return url;
}