// SM-2 Spaced Repetition System + User Progress Storage
window.LingoSRS = {
  STORAGE_KEY: "lingoflow_state_v1",

  getDefaultState() {
    const today = new Date().toISOString().slice(0, 10);
    return {
      activeLang: "ja",
      streak: 1,
      lastStudyDate: today,
      dailyXp: 0,
      dailyGoal: 50,
      showPhonetics: true,
      theme: "light",
      completedLessons: [],
      srsCards: {}, // { [cardId]: { word, phonetic, meaning, langId, speechLang, interval, repetitions, easeFactor, nextReview } }
      mistakes: [], // [{ id, langId, q, correctAnswer, timestamp }]
      syncedRemote: false
    };
  },

  load() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (!raw) return this.getDefaultState();
      const parsed = JSON.parse(raw);
      const state = { ...this.getDefaultState(), ...parsed };

      // Check daily rollover
      const today = new Date().toISOString().slice(0, 10);
      if (state.lastStudyDate !== today) {
        const last = new Date(state.lastStudyDate);
        const now = new Date(today);
        const diffDays = Math.round((now - last) / (1000 * 60 * 60 * 24));
        state.streak = diffDays === 1 ? state.streak + 1 : 1;
        state.dailyXp = 0;
        state.lastStudyDate = today;
      }
      return state;
    } catch {
      return this.getDefaultState();
    }
  },

  save(state) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
  },

  addCardIfMissing(state, vocabItem, langId, speechLang) {
    if (!state.srsCards[vocabItem.id]) {
      const today = new Date().toISOString().slice(0, 10);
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
  reviewCard(state, cardId, quality) {
    const card = state.srsCards[cardId];
    if (!card) return;

    if (quality < 3) {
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
      card.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    );

    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + card.interval);
    card.nextReview = nextDate.toISOString().slice(0, 10);
  },

  getDueCards(state, langId) {
    const today = new Date().toISOString().slice(0, 10);
    return Object.values(state.srsCards).filter(
      (c) => c.langId === langId && c.nextReview <= today
    );
  }
};
