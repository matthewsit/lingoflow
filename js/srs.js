// SM-2 Spaced Repetition System + User Progress Storage
(function (root) {
  const DEFAULT_TIMEZONE = "Asia/Hong_Kong";
  const SCHEMA_VERSION = 1;

  function formatDateInTZ(date = new Date(), timeZone = DEFAULT_TIMEZONE) {
    // Intl en-CA outputs YYYY-MM-DD deterministically
    return new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(date);
  }

  function diffDaysYMD(fromYMD, toYMD) {
    const [y1, m1, d1] = fromYMD.split("-").map(Number);
    const [y2, m2, d2] = toYMD.split("-").map(Number);
    const utc1 = Date.UTC(y1, m1 - 1, d1);
    const utc2 = Date.UTC(y2, m2 - 1, d2);
    return Math.round((utc2 - utc1) / 86400000);
  }

  function addDaysYMD(ymd, days) {
    const [y, m, d] = ymd.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + days));
    return dt.toISOString().slice(0, 10);
  }

  function isValidYMD(str) {
    return typeof str === "string" && /^\d{4}-\d{2}-\d{2}$/.test(str);
  }

  const LingoSRS = {
    STORAGE_KEY: "lingoflow_state_v1",
    SCHEMA_VERSION,
    DEFAULT_TIMEZONE,
    formatDateInTZ,
    addDaysYMD,
    diffDaysYMD,

    getDefaultState(now = new Date(), timeZone = DEFAULT_TIMEZONE) {
      const today = formatDateInTZ(now, timeZone);
      return {
        schemaVersion: SCHEMA_VERSION,
        activeLang: "ja",
        streak: 1,
        lastStudyDate: today,
        dailyXp: 0,
        dailyGoal: 50,
        showPhonetics: true,
        theme: "light",
        completedLessons: [],
        srsCards: {},
        mistakes: [],
        syncedRemote: false
      };
    },

    applyDailyRollover(state, now = new Date(), timeZone = DEFAULT_TIMEZONE) {
      const today = formatDateInTZ(now, timeZone);
      if (state.lastStudyDate !== today) {
        if (isValidYMD(state.lastStudyDate)) {
          const diffDays = diffDaysYMD(state.lastStudyDate, today);
          state.streak = diffDays === 1 ? (Number(state.streak) || 1) + 1 : 1;
        } else {
          state.streak = 1;
        }
        state.dailyXp = 0;
        state.lastStudyDate = today;
      }
      return state;
    },

    load(now = new Date(), timeZone = DEFAULT_TIMEZONE) {
      try {
        const raw = localStorage.getItem(this.STORAGE_KEY);
        if (!raw) return this.getDefaultState(now, timeZone);
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          return this.getDefaultState(now, timeZone);
        }
        const state = { ...this.getDefaultState(now, timeZone), ...parsed };
        return this.applyDailyRollover(state, now, timeZone);
      } catch {
        return this.getDefaultState(now, timeZone);
      }
    },

    save(state) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
    },

    addCardIfMissing(state, vocabItem, langId, speechLang, now = new Date(), timeZone = DEFAULT_TIMEZONE) {
      if (!state.srsCards[vocabItem.id]) {
        const today = formatDateInTZ(now, timeZone);
        state.srsCards[vocabItem.id] = {
          id: vocabItem.id,
          word: vocabItem.word,
          phonetic: vocabItem.phonetic,
          meaning: vocabItem.meaning,
          usage: vocabItem.usage || "",
          langId,
          speechLang,
          interval: 0,
          repetitions: 0,
          easeFactor: 2.5,
          nextReview: today
        };
      }
    },

    // quality: 0 (忘記了), 3 (有點難), 4 (記住了), 5 (超簡單)
    reviewCard(state, cardId, quality, now = new Date(), timeZone = DEFAULT_TIMEZONE) {
      const card = state.srsCards[cardId];
      if (!card) return;

      const q = Number(quality);
      if (q < 3) {
        card.repetitions = 0;
        card.interval = 1;
      } else {
        if (card.repetitions === 0) {
          card.interval = 1;
        } else if (card.repetitions === 1) {
          card.interval = 6;
        } else {
          card.interval = Math.round(card.interval * card.easeFactor);
        }
        card.repetitions += 1;
      }

      card.easeFactor = Math.max(
        1.3,
        card.easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
      );

      const today = formatDateInTZ(now, timeZone);
      card.nextReview = addDaysYMD(today, card.interval);
    },

    getDueCards(state, langId, now = new Date(), timeZone = DEFAULT_TIMEZONE) {
      const today = formatDateInTZ(now, timeZone);
      return Object.values(state.srsCards).filter(
        (c) => c.langId === langId && c.nextReview <= today
      );
    },

    exportState(state, now = new Date()) {
      const payload = {
        app: "lingoflow",
        schemaVersion: SCHEMA_VERSION,
        exportedAt: now.toISOString(),
        state: {
          ...state,
          schemaVersion: SCHEMA_VERSION
        }
      };
      return JSON.stringify(payload, null, 2);
    },

    validateImportedState(obj) {
      if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
        return { ok: false, error: "匯入資料必須為 JSON 物件。" };
      }
      const hasEnvelope = obj.app === "lingoflow" && obj.state && typeof obj.state === "object";
      const version = hasEnvelope ? obj.schemaVersion : (obj.schemaVersion ?? SCHEMA_VERSION);
      if (version !== SCHEMA_VERSION) {
        return { ok: false, error: `不支援的 schemaVersion: ${version}` };
      }
      const s = hasEnvelope ? obj.state : obj;
      if (typeof s !== "object" || s === null || Array.isArray(s)) {
        return { ok: false, error: "缺少有效的 state 物件。" };
      }
      if (s.srsCards !== undefined && (typeof s.srsCards !== "object" || s.srsCards === null || Array.isArray(s.srsCards))) {
        return { ok: false, error: "srsCards 必須為物件。" };
      }
      if (s.completedLessons !== undefined && !Array.isArray(s.completedLessons)) {
        return { ok: false, error: "completedLessons 必須為陣列。" };
      }
      if (s.mistakes !== undefined && !Array.isArray(s.mistakes)) {
        return { ok: false, error: "mistakes 必須為陣列。" };
      }
      if (s.srsCards) {
        for (const [id, c] of Object.entries(s.srsCards)) {
          if (!c || typeof c !== "object" || typeof c.id !== "string" || typeof c.langId !== "string") {
            return { ok: false, error: `srsCards["${id}"] 缺少必要欄位 (id/langId)。` };
          }
          if (!isValidYMD(c.nextReview)) {
            return { ok: false, error: `srsCards["${id}"].nextReview 日期格式無效。` };
          }
          if (typeof c.easeFactor !== "number" || !Number.isFinite(c.easeFactor) || c.easeFactor < 1.3) {
            return { ok: false, error: `srsCards["${id}"].easeFactor 無效。` };
          }
        }
      }
      return { ok: true, state: { ...this.getDefaultState(), ...s, schemaVersion: SCHEMA_VERSION } };
    },

    importState(rawJson) {
      let parsed;
      try {
        parsed = JSON.parse(rawJson);
      } catch {
        return { ok: false, error: "JSON 解析失敗，原有進度未被修改。" };
      }
      return this.validateImportedState(parsed);
    }
  };

  if (root) {
    root.LingoSRS = LingoSRS;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = LingoSRS;
  }
})(typeof window !== "undefined" ? window : globalThis);
