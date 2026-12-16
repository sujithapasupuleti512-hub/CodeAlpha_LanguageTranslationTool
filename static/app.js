const sourceText = document.getElementById("sourceText");
const translatedText = document.getElementById("translatedText");
const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");
const translateBtn = document.getElementById("translateBtn");
const message = document.getElementById("message");
const copyBtn = document.getElementById("copyBtn");
const speakBtn = document.getElementById("speakBtn");

document.getElementById("charCount").textContent = `0 / ${sourceText.maxLength}`;
document.getElementById("targetBadge").textContent = targetLang.options[targetLang.selectedIndex].text;

sourceText.addEventListener("input", () => {
  document.getElementById("charCount").textContent = `${sourceText.value.length} / ${sourceText.maxLength}`;
  message.textContent = "";
});
sourceLang.addEventListener("change", () => {
  document.getElementById("sourceBadge").textContent = sourceLang.value === "auto" ? "Auto detect" : sourceLang.options[sourceLang.selectedIndex].text;
});
targetLang.addEventListener("change", () => {
  document.getElementById("targetBadge").textContent = targetLang.options[targetLang.selectedIndex].text;
});

document.getElementById("clearBtn").addEventListener("click", () => {
  sourceText.value = "";
  translatedText.textContent = "Your translation will appear here...";
  translatedText.classList.add("placeholder");
  document.getElementById("charCount").textContent = `0 / ${sourceText.maxLength}`;
  copyBtn.disabled = true;
  speakBtn.disabled = true;
  message.textContent = "";
});

document.getElementById("swapBtn").addEventListener("click", () => {
  if (sourceLang.value === "auto") {
    showMessage("Choose a source language before swapping.", false);
    return;
  }
  const oldSource = sourceLang.value;
  sourceLang.value = targetLang.value;
  targetLang.value = oldSource;
  document.getElementById("sourceBadge").textContent = sourceLang.options[sourceLang.selectedIndex].text;
  document.getElementById("targetBadge").textContent = targetLang.options[targetLang.selectedIndex].text;
  const oldText = sourceText.value;
  const result = translatedText.classList.contains("placeholder") ? "" : translatedText.textContent;
  if (result) sourceText.value = result;
  if (oldText && result) {
    translatedText.textContent = "Your translation will appear here...";
    translatedText.classList.add("placeholder");
    copyBtn.disabled = true;
    speakBtn.disabled = true;
  }
  document.getElementById("charCount").textContent = `${sourceText.value.length} / ${sourceText.maxLength}`;
});

function showMessage(text, success) {
  message.textContent = text;
  message.className = success ? "message success" : "message";
}

translateBtn.addEventListener("click", async () => {
  const text = sourceText.value.trim();
  if (!text) { showMessage("Please enter text before translating.", false); sourceText.focus(); return; }
  translateBtn.disabled = true;
  translateBtn.querySelector(".btn-label").textContent = "Translating...";
  showMessage("Connecting to translation service…", true);
  try {
    const response = await fetch("/translate", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({text, source: sourceLang.value, target: targetLang.value})
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Translation failed.");
    translatedText.textContent = data.translated;
    translatedText.classList.remove("placeholder");
    document.getElementById("targetBadge").textContent = data.target_name;
    copyBtn.disabled = false;
    speakBtn.disabled = false;
    showMessage(`Translated from ${data.source_name} to ${data.target_name}.`, true);
  } catch (error) {
    showMessage(error.message || "Something went wrong. Please try again.", false);
  } finally {
    translateBtn.disabled = false;
    translateBtn.querySelector(".btn-label").textContent = "Translate now";
  }
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(translatedText.textContent);
    copyBtn.innerHTML = "Copied ✓";
    setTimeout(() => copyBtn.innerHTML = 'Copy <span>▣</span>', 1400);
  } catch {
    showMessage("Clipboard access was blocked by your browser.", false);
  }
});

speakBtn.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) { showMessage("Text-to-speech is not supported in this browser.", false); return; }
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(translatedText.textContent);
  const languageMap = {te:"te-IN",hi:"hi-IN",ta:"ta-IN",kn:"kn-IN",ml:"ml-IN",en:"en-US",fr:"fr-FR",es:"es-ES",de:"de-DE",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN"};
  utterance.lang = languageMap[targetLang.value] || targetLang.value;
  speechSynthesis.speak(utterance);
});
