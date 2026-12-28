window.LingoAudio = {
  rate: 1.0,

  setRate(newRate) {
    this.rate = Number(newRate) || 1.0;
  },

  speak(text, langCode) {
    if (!("speechSynthesis" in window)) {
      alert("您的瀏覽器不支援語音合成 (Web Speech API)。");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langCode || "en-US";
    utterance.rate = this.rate;

    const voices = window.speechSynthesis.getVoices();
    const matched = voices.find((v) =>
      v.lang.toLowerCase().startsWith(utterance.lang.split("-")[0].toLowerCase())
    );
    if (matched) utterance.voice = matched;

    window.speechSynthesis.speak(utterance);
  }
};
