// SM-2 Spaced Repetition System + Strict Validated User Progress Storage
(function (root) {
  const DEFAULT_TIMEZONE = "Asia/Hong_Kong";
  const SCHEMA_VERSION = 1;
  const MAX_IMPORT_BYTES = 2 * 1024 * 1024; // 2 MB
  const MAX_INTERVAL_DAYS = 36500; // 100 years
  const MAX_REPETITIONS = 10000;
  const MAX_EASE_FACTOR = 10.0;
  const MAX_STREAK = 36500;
  const MAX_DAILY_XP = 1000000;
  const MAX_DAILY_GOAL = 100000;
  const PRE_IMPORT_BACKUP_KEY = "lingoflow_state_backup_before_import";
  const CORRUPT_BACKUP_KEY = "lingoflow_state_corrupted_backup";

  const BCP47_RE = /^[a-z]{2,3}(-[A-Za-z0-9]{2,8}){0,2}$/;

  const ALLOWED_STATE_KEYS = new Set([
    "schemaVersion",
    "activeLang",
    "streak",
    "lastStudyDate",
    "studiedToday",
    "dailyXp",
    "dailyGoal",
    "showPhonetics",
    "theme",
    "completedLessons",
    "srsCards",
    "mistakes",
    "syncedRemote"
  ]);

  const ALLOWED_CARD_KEYS = new Set([
    "id",
    "word",
    "phonetic",
    "meaning",
    "usage",
    "langId",
    "speechLang",
    "interval",
    "repetitions",
    "easeFactor",
    "nextReview"
  ]);

  const ALLOWED_MISTAKE_KEYS = new Set([
    "id",
    "langId",
    "q",
    "correctAnswer",
    "timestamp"
  ]);

  function isPlainObject(v) {
    return typeof v === "object" && v !== null && !Array.isArray(v);
  }

  function formatDateInTZ(date = new Date(), timeZone = DEFAULT_TIMEZONE) {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(date);
  }

  function isValidYMD(str) {
    if (typeof str !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
    const [y, m, d] = str.split("-").map(Number);
    if (m < 1 || m > 12 || d < 1 || d > 31) return false;
    const dt = new Date(Date.UTC(y, m - 1, d));
    return (
      dt.getUTCFullYear() === y &&
      dt.getUTCMonth() === m - 1 &&
      dt.getUTCDate() === d
    );
  }

  function isValidSpeechLang(code) {
    return typeof code === "string" && BCP47_RE.test(code);
  }

  function diffDaysYMD(fromYMD, toYMD) {
    const [y1, m1, d1] = fromYMD.split("-").map(Number);
    const [y2, m2, d2] = toYMD.split("-").map(Number);
    return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
  }

  function addDaysYMD(ymd, days) {
    const safeDays = Math.min(MAX_INTERVAL_DAYS, Math.max(-MAX_INTERVAL_DAYS, Math.trunc(Number(days) || 0)));
    const [y, m, d] = ymd.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + safeDays));
    if (Number.isNaN(dt.getTime())) {
      throw new RangeError(`addDaysYMD overflow for ${ymd} + ${days}`);
    }
    return dt.toISOString().slice(0, 10);
  }

  function hasUnknownKeys(obj, allowedSet) {
    for (const k of Object.keys(obj)) {
      if (!allowedSet.has(k)) return k;
    }
    return null;
  }

  function validateCard(id, c) {
    if (!isPlainObject(c)) return `srsCards["${id}"] 必須為物件。`;
    const unk = hasUnknownKeys(c, ALLOWED_CARD_KEYS);
    if (unk) return `srsCards["${id}"] 含未允許欄位 "${unk}"。`;

    for (const req of ["id", "word", "phonetic", "meaning", "langId", "speechLang", "nextReview"]) {
      if (typeof c[req] !== "string" || !c[req].trim()) {
        return `srsCards["${id}"].${req} 必須為非空字串。`;
      }
    }
    if (c.id !== id) {
      return `srsCards["${id}"].id 與鍵名不一致。`;
    }
    if (c.usage !== undefined && typeof c.usage !== "string") {
      return `srsCards["${id}"].usage 必須為字串。`;
    }
    if (!isValidSpeechLang(c.speechLang)) {
      return `srsCards["${id}"].speechLang 格式無效（僅允許 BCP-47 語言代碼）。`;
    }
    if (!isValidYMD(c.nextReview)) {
      return `srsCards["${id}"].nextReview 必須為真實日期（YYYY-MM-DD）。`;
    }
    if (typeof c.interval !== "number" || !Number.isFinite(c.interval) || c.interval < 0 || c.interval > MAX_INTERVAL_DAYS) {
      return `srsCards["${id}"].interval 必須為 0..${MAX_INTERVAL_DAYS} 的有限數字。`;
    }
    if (!Number.isInteger(c.repetitions) || c.repetitions < 0 || c.repetitions > MAX_REPETITIONS) {
      return `srsCards["${id}"].repetitions 必須為 0..${MAX_REPETITIONS} 的整數。`;
    }
    if (typeof c.easeFactor !== "number" || !Number.isFinite(c.easeFactor) || c.easeFactor < 1.3 || c.easeFactor > MAX_EASE_FACTOR) {
      return `srsCards["${id}"].easeFactor 必須為 1.3..${MAX_EASE_FACTOR} 的有限數字。`;
    }
    return null;
  }

  function validateMistake(i, m) {
    if (!isPlainObject(m)) return `mistakes[${i}] 必須為非 null 物件。`;
    const unk = hasUnknownKeys(m, ALLOWED_MISTAKE_KEYS);
    if (unk) return `mistakes[${i}] 含未允許欄位 "${unk}"。`;
    for (const req of ["id", "langId", "q", "correctAnswer"]) {
      if (typeof m[req] !== "string" || !m[req].trim()) {
        return `mistakes[${i}].${req} 必須為非空字串。`;
      }
    }
    if (m.timestamp !== undefined && (typeof m.timestamp !== "number" && typeof m.timestamp !== "string")) {
      return `mistakes[${i}].timestamp 型別無效。`;
    }
    return null;
  }

  function validateStateObject(s) {
    if (!isPlainObject(s)) return "state 必須為物件。";
    const unk = hasUnknownKeys(s, ALLOWED_STATE_KEYS);
    if (unk) return `state 含未允許欄位 "${unk}"。`;

    // Required top-level fields (reject empty state {})
    const required = [
      "activeLang",
      "streak",
      "lastStudyDate",
      "dailyXp",
      "dailyGoal",
      "showPhonetics",
      "theme",
      "completedLessons",
      "srsCards",
      "mistakes"
    ];
    for (const req of required) {
      if (!(req in s)) return `state 缺少必要欄位 "${req}"。`;
    }
    if (typeof s.activeLang !== "string" || !/^[a-z]{2,8}(?:-[a-z0-9]{1,8})?$/i.test(s.activeLang.trim())) {
      return "activeLang 格式無效。";
    }
    if (!Number.isInteger(s.streak) || s.streak < 0 || s.streak > MAX_STREAK) return `streak 必須為 0..${MAX_STREAK} 的整數。`;
    if (!isValidYMD(s.lastStudyDate)) return "lastStudyDate 必須為真實日期（YYYY-MM-DD）。";
    const maxAllowedDate = addDaysYMD(formatDateInTZ(new Date(), DEFAULT_TIMEZONE), 1);
    if (s.lastStudyDate > maxAllowedDate) return "lastStudyDate 不可為未來日期。";
    if (s.studiedToday !== undefined && typeof s.studiedToday !== "boolean") return "studiedToday 必須為布林值。";
    if (typeof s.dailyXp !== "number" || !Number.isFinite(s.dailyXp) || s.dailyXp < 0 || s.dailyXp > MAX_DAILY_XP) return `dailyXp 必須為 0..${MAX_DAILY_XP} 的有限數字。`;
    if (typeof s.dailyGoal !== "number" || !Number.isFinite(s.dailyGoal) || s.dailyGoal <= 0 || s.dailyGoal > MAX_DAILY_GOAL) return `dailyGoal 必須為 1..${MAX_DAILY_GOAL} 的有限數字。`;
    if (typeof s.showPhonetics !== "boolean") return "showPhonetics 必須為布林值。";
    if (s.theme !== "light" && s.theme !== "dark") return "theme 必須為 light 或 dark。";
    if (s.syncedRemote !== undefined && typeof s.syncedRemote !== "boolean") return "syncedRemote 必須為布林值。";
    if (!Array.isArray(s.completedLessons) || !s.completedLessons.every((x) => typeof x === "string" && x.trim().length > 0)) {
      return "completedLessons 必須為非空字串陣列。";
    }
    if (!isPlainObject(s.srsCards)) return "srsCards 必須為物件。";
    for (const [id, c] of Object.entries(s.srsCards)) {
      const err = validateCard(id, c);
      if (err) return err;
    }
    if (!Array.isArray(s.mistakes)) return "mistakes 必須為陣列。";
    for (let i = 0; i < s.mistakes.length; i++) {
      const err = validateMistake(i, s.mistakes[i]);
      if (err) return err;
    }
    return null;
  }

  const LingoSRS = {
    STORAGE_KEY: "lingoflow_state_v1",
    PRE_IMPORT_BACKUP_KEY,
    CORRUPT_BACKUP_KEY,
    SCHEMA_VERSION,
    MAX_IMPORT_BYTES,
    DEFAULT_TIMEZONE,
    formatDateInTZ,
    isValidYMD,
    isValidSpeechLang,
    addDaysYMD,
    diffDaysYMD,
    lastRecoveryWarning: null,

    getDefaultState(now = new Date(), timeZone = DEFAULT_TIMEZONE) {
      const today = formatDateInTZ(now, timeZone);
      return {
        schemaVersion: SCHEMA_VERSION,
        activeLang: "ja",
        streak: 0,
        lastStudyDate: today,
        studiedToday: false,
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
          // Only preserve streak if the user actually studied yesterday; never increment just by opening the app
          if (diffDays > 1 || (diffDays === 1 && !state.studiedToday)) {
            state.streak = 0;
          }
        } else {
          state.streak = 0;
        }
        state.dailyXp = 0;
        state.studiedToday = false;
        state.lastStudyDate = today;
      }
      return state;
    },

    recordStudyActivity(state, now = new Date(), timeZone = DEFAULT_TIMEZONE) {
      this.applyDailyRollover(state, now, timeZone);
      if (!state.studiedToday) {
        state.studiedToday = true;
        state.streak = (Number(state.streak) || 0) + 1;
      }
      return state;
    },

    load(now = new Date(), timeZone = DEFAULT_TIMEZONE) {
      this.lastRecoveryWarning = null;
      let raw = null;
      try {
        raw = localStorage.getItem(this.STORAGE_KEY);
      } catch {
        return this.getDefaultState(now, timeZone);
      }
      if (!raw) return this.getDefaultState(now, timeZone);

      try {
        const parsed = JSON.parse(raw);
        if (!isPlainObject(parsed)) throw new Error("not an object");
        // P1-5: 剝除未知欄位而非全盤清空使用者進度；補齊舊版缺少的 studiedToday / schemaVersion
        const candidate = {};
        for (const k of ALLOWED_STATE_KEYS) {
          if (Object.prototype.hasOwnProperty.call(parsed, k)) {
            candidate[k] = parsed[k];
          }
        }
        if (candidate.studiedToday === undefined) candidate.studiedToday = false;
        if (candidate.schemaVersion === undefined) candidate.schemaVersion = SCHEMA_VERSION;
        const err = validateStateObject(candidate);
        if (err) throw new Error(err);
        // 若現無進度且有舊備份則清理過期備份
        if (Object.keys(candidate.srsCards).length === 0 && candidate.completedLessons.length === 0) {
          try { localStorage.removeItem(PRE_IMPORT_BACKUP_KEY); } catch {}
        }
        return this.applyDailyRollover(candidate, now, timeZone);
      } catch (e) {
        try {
          localStorage.setItem(CORRUPT_BACKUP_KEY, raw);
        } catch {}
        this.lastRecoveryWarning = `偵測到本機進度資料損壞（已備份至 ${CORRUPT_BACKUP_KEY}），已自動重設為安全預設狀態。`;
        const fresh = this.getDefaultState(now, timeZone);
        try {
          localStorage.setItem(this.STORAGE_KEY, JSON.stringify(fresh));
        } catch {}
        return fresh;
      }
    },

    save(state) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
    },

    addCardIfMissing(state, vocabItem, langId, speechLang, now = new Date(), timeZone = DEFAULT_TIMEZONE) {
      if (!state.srsCards[vocabItem.id]) {
        const today = formatDateInTZ(now, timeZone);
        const safeLang = isValidSpeechLang(speechLang) ? speechLang : "en-US";
        state.srsCards[vocabItem.id] = {
          id: vocabItem.id,
          word: vocabItem.word,
          phonetic: vocabItem.phonetic,
          meaning: vocabItem.meaning,
          usage: vocabItem.usage || "",
          langId,
          speechLang: safeLang,
          interval: 0,
          repetitions: 0,
          easeFactor: 2.5,
          nextReview: today
        };
      }
    },

    reviewCard(state, cardId, quality, now = new Date(), timeZone = DEFAULT_TIMEZONE) {
      const card = state.srsCards[cardId];
      if (!card) return;
      this.recordStudyActivity(state, now, timeZone);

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
          card.interval = Math.min(MAX_INTERVAL_DAYS, Math.round(card.interval * card.easeFactor));
        }
        card.repetitions = Math.min(MAX_REPETITIONS, card.repetitions + 1);
      }

      card.easeFactor = Math.min(
        MAX_EASE_FACTOR,
        Math.max(
          1.3,
          card.easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
        )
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
      if (!isPlainObject(obj)) {
        return { ok: false, error: "匯入資料必須為 JSON 物件。" };
      }
      const unkTop = hasUnknownKeys(obj, new Set(["app", "schemaVersion", "exportedAt", "state"]));
      if (unkTop) {
        return { ok: false, error: `匯入檔含未允許頂層欄位 "${unkTop}"。` };
      }
      if (obj.app !== "lingoflow") {
        return { ok: false, error: "缺少或無效的 app 識別（必須為 \"lingoflow\"）。" };
      }
      if (obj.schemaVersion !== SCHEMA_VERSION) {
        return { ok: false, error: `不支援的 schemaVersion: ${obj.schemaVersion}` };
      }
      if (typeof obj.exportedAt !== "string" || Number.isNaN(Date.parse(obj.exportedAt))) {
        return { ok: false, error: "缺少或無效的 exportedAt 時間戳。" };
      }
      const stateErr = validateStateObject(obj.state);
      if (stateErr) {
        return { ok: false, error: stateErr };
      }
      return {
        ok: true,
        summary: {
          schemaVersion: obj.schemaVersion,
          exportedAt: obj.exportedAt,
          cardCount: Object.keys(obj.state.srsCards).length,
          completedLessonsCount: obj.state.completedLessons.length,
          mistakeCount: obj.state.mistakes.length
        },
        state: { ...obj.state, schemaVersion: SCHEMA_VERSION }
      };
    },

    importState(rawJson) {
      if (typeof rawJson !== "string") {
        return { ok: false, error: "匯入內容必須為文字。" };
      }
      const byteLen = typeof Buffer !== "undefined"
        ? Buffer.byteLength(rawJson, "utf8")
        : new TextEncoder().encode(rawJson).length;
      if (byteLen > MAX_IMPORT_BYTES) {
        return { ok: false, error: `檔案過大（上限 ${MAX_IMPORT_BYTES} bytes）。` };
      }
      let parsed;
      try {
        parsed = JSON.parse(rawJson);
      } catch {
        return { ok: false, error: "JSON 解析失敗，原有進度未被修改。" };
      }
      return this.validateImportedState(parsed);
    },

    applyImportAtomically(rawJson) {
      const res = this.importState(rawJson);
      if (!res.ok) return res;
      // Save pre-import rollback snapshot before overwriting
      try {
        const existing = localStorage.getItem(this.STORAGE_KEY);
        if (existing) {
          localStorage.setItem(PRE_IMPORT_BACKUP_KEY, existing);
        }
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(res.state));
      } catch (e) {
        return { ok: false, error: "寫入本機儲存失敗，請確認瀏覽器空間。" };
      }
      return res;
    },

    restorePreImportBackup() {
      try {
        const raw = localStorage.getItem(PRE_IMPORT_BACKUP_KEY);
        if (!raw) return { ok: false, error: "沒有可還原的匯入前備份。" };
        const parsed = JSON.parse(raw);
        if (!isPlainObject(parsed)) return { ok: false, error: "匯入前備份格式無效。" };
        const candidate = { ...parsed };
        if (candidate.studiedToday === undefined) candidate.studiedToday = false;
        if (candidate.schemaVersion === undefined) candidate.schemaVersion = SCHEMA_VERSION;
        const err = validateStateObject(candidate);
        if (err) return { ok: false, error: `匯入前備份驗證失敗：${err}` };
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(candidate));
        return { ok: true, state: candidate };
      } catch {
        return { ok: false, error: "還原匯入前備份失敗。" };
      }
    }
  };

  if (root) {
    root.LingoSRS = LingoSRS;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = LingoSRS;
  }
})(typeof window !== "undefined" ? window : globalThis);
