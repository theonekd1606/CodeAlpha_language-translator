const inputText = document.getElementById("inputText");
const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");
const translateButton = document.getElementById("translateButton");
const translatedText = document.getElementById("translatedText");
const copyButton = document.getElementById("copyButton");
const speakButton = document.getElementById("speakButton");
const swapButton = document.getElementById("swapButton");
const status = document.getElementById("status");
const charCount = document.getElementById("charCount");

// Character counter
inputText.addEventListener("input", () => {
    charCount.textContent = `${inputText.value.length} / 5000`;
});

// Translate text
translateButton.addEventListener("click", async () => {

    const text = inputText.value.trim();
    const source = sourceLanguage.value;
    const target = targetLanguage.value;

    if (!text) {
        status.textContent = "Please enter some text to translate.";
        return;
    }

    if (source === target) {
        translatedText.textContent = text;
        status.textContent = "Source and target languages are the same.";
        return;
    }

    translatedText.textContent = "Translating...";
    status.textContent = "";

    try {

        const url =
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Translation request failed.");
        }

        const data = await response.json();

        if (data.responseStatus !== 200) {
            throw new Error("Unable to translate the text.");
        }

        translatedText.textContent =
            data.responseData.translatedText;

        status.textContent = "Translation completed successfully.";

    } catch (error) {

        console.error(error);

        translatedText.textContent =
            "Sorry, translation failed.";

        status.textContent =
            "Please check your internet connection and try again.";
    }
});

// Copy translation
copyButton.addEventListener("click", async () => {

    const text = translatedText.textContent;

    if (
        !text ||
        text === "Your translation will appear here..." ||
        text === "Translating..."
    ) {
        return;
    }

    try {
        await navigator.clipboard.writeText(text);

        copyButton.textContent = "✓ Copied";

        setTimeout(() => {
            copyButton.textContent = "📋 Copy";
        }, 1500);

    } catch (error) {
        alert("Unable to copy the translation.");
    }
});

// Text-to-speech
speakButton.addEventListener("click", () => {

    const text = translatedText.textContent;

    if (
        !text ||
        text === "Your translation will appear here..." ||
        text === "Translating..."
    ) {
        return;
    }

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = getSpeechLanguage(targetLanguage.value);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
});

// Swap languages and text
swapButton.addEventListener("click", () => {

    const oldSource = sourceLanguage.value;
    sourceLanguage.value = targetLanguage.value;
    targetLanguage.value = oldSource;

    const oldInput = inputText.value;
    inputText.value = translatedText.textContent;

    if (
        inputText.value === "Your translation will appear here..." ||
        inputText.value === "Translating..."
    ) {
        inputText.value = oldInput;
    }

    charCount.textContent = `${inputText.value.length} / 5000`;
});

// Speech language mapping
function getSpeechLanguage(language) {

    const languages = {
        en: "en-US",
        mr: "mr-IN",
        hi: "hi-IN",
        fr: "fr-FR",
        de: "de-DE",
        es: "es-ES",
        it: "it-IT",
        pt: "pt-PT",
        ja: "ja-JP",
        ko: "ko-KR",
        zh: "zh-CN",
        ar: "ar-SA"
    };

    return languages[language] || "en-US";
}