window.LingoAudio = {
  rate: 1.0,
  activeRecognition: null,
  _voicesCache: [],
  _voicesBound: false,

  setRate(newRate) {
    this.rate = Number(newRate) || 1.0;
  },

  _ensureVoicesListener() {
    if (this._voicesBound || !("speechSynthesis" in window)) return;
    this._voicesBound = true;
    const refresh = () => {
      try {
        this._voicesCache = window.speechSynthesis.getVoices() || [];
      } catch {
        this._voicesCache = [];
      }
    };
    refresh();
    if (typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", refresh);
    } else if ("onvoiceschanged" in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = refresh;
    }
  },

  speak(text, langCode, onWarning) {
    if (!("speechSynthesis" in window)) {
      const msg = "您的瀏覽器不支援語音合成 (Web Speech API)。";
      if (typeof onWarning === "function") onWarning(msg);
      else alert(msg);
      return;
    }
    this._ensureVoicesListener();
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langCode || "en-US";
    utterance.rate = this.rate;

    const voices = (window.speechSynthesis.getVoices() || []).length
      ? window.speechSynthesis.getVoices()
      : this._voicesCache;
    const prefix = utterance.lang.split("-")[0].toLowerCase();
    const matched = voices.find((v) =>
      v.lang && v.lang.toLowerCase().startsWith(prefix)
    );
    if (matched) {
      utterance.voice = matched;
    } else if (voices.length > 0 && typeof onWarning === "function") {
      onWarning(`目前裝置缺少 ${utterance.lang} 系統語音包，已使用預設語音嘗試發音。`);
    }

    window.speechSynthesis.speak(utterance);
  },

  isRecognitionSupported() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  },

  normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // strip Latin diacritics/macrons for fair comparison
      .replace(/[.,!?;:¡¿「」『』、。！？()（）~〜\s]+/g, "");
  },

  levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
      }
    }
    return dp[m][n];
  },

  scorePronunciation(targetText, spokenText) {
    const cleanTarget = this.normalizeText(targetText);
    const cleanSpoken = this.normalizeText(spokenText);
    if (!cleanTarget || !cleanSpoken) return 0;
    const dist = this.levenshtein(cleanTarget, cleanSpoken);
    const maxLen = Math.max(cleanTarget.length, cleanSpoken.length);
    return Math.max(0, Math.round((1 - dist / maxLen) * 100));
  },

  stopListening() {
    if (this.activeRecognition) {
      try {
        this.activeRecognition.stop();
      } catch {}
      this.activeRecognition = null;
    }
  },

  evaluatePronunciation(targetText, langCode, { onStart, onResult, onError, onEnd }) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      if (onError) onError("此瀏覽器不支援語音辨識，建議使用 Chrome 或 Safari 開啟。");
      return;
    }

    this.stopListening();
    window.speechSynthesis && window.speechSynthesis.cancel();

    const recognition = new SpeechRec();
    recognition.lang = langCode || "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;
    this.activeRecognition = recognition;

    recognition.onstart = () => {
      if (onStart) onStart();
    };

    recognition.onresult = (event) => {
      const alternatives = Array.from(event.results[0] || []);
      let bestTranscript = alternatives[0]?.transcript || "";
      let bestScore = 0;

      for (const alt of alternatives) {
        const s = this.scorePronunciation(targetText, alt.transcript);
        if (s >= bestScore) {
          bestScore = s;
          bestTranscript = alt.transcript;
        }
      }

      if (onResult) {
        onResult({
          transcript: bestTranscript,
          score: bestScore
        });
      }
    };

    recognition.onerror = (event) => {
      const msgMap = {
        "not-allowed": "請允許瀏覽器使用麥克風權限。",
        "no-speech": "未偵測到聲音，請靠近麥克風再試一次。",
        "network": "語音辨識需要網路連線。"
      };
      if (onError) onError(msgMap[event.error] || `辨識失敗 (${event.error})`);
    };

    recognition.onend = () => {
      this.activeRecognition = null;
      if (onEnd) onEnd();
    };

    try {
      recognition.start();
    } catch (e) {
      if (onError) onError("無法啟動麥克風，請稍後再試。");
    }
  }
};
