(function () {
  const Data = window.LingoFlowData;
  const Audio = window.LingoAudio;
  const SRS = window.LingoSRS;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let state = SRS.load();
  let currentView = "dashboard";
  let activeModalLesson = null;
  let activeModalLevel = null;
  let activeModalTab = "vocab";
  let srsFlipped = false;

  // DOM refs
  const langSwitcher = document.getElementById("langSwitcher");
  const contentArea = document.getElementById("contentArea");
  const streakCount = document.getElementById("streakCount");
  const dailyXpEl = document.getElementById("dailyXp");
  const dailyGoalEl = document.getElementById("dailyGoal");
  const dailyGoalBar = document.getElementById("dailyGoalBar");
  const dailyGoalText = document.getElementById("dailyGoalText");
  const dueCountBadge = document.getElementById("dueCountBadge");
  const mistakeCountBadge = document.getElementById("mistakeCountBadge");
  const dueCountBadgeMobile = document.getElementById("dueCountBadgeMobile");
  const mistakeCountBadgeMobile = document.getElementById("mistakeCountBadgeMobile");
  const togglePhoneticsBtn = document.getElementById("togglePhoneticsBtn");
  const phoneticsState = document.getElementById("phoneticsState");
  const themeToggleBtn = document.getElementById("themeToggleBtn");

  // Modal refs
  const lessonModal = document.getElementById("lessonModal");
  const modalLevelTag = document.getElementById("modalLevelTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");

  function getActiveLang() {
    return Data.languages.find((l) => l.id === state.activeLang) || Data.languages[0];
  }

  function addXp(amount) {
    SRS.recordStudyActivity(state);
    state.dailyXp += amount;
    SRS.save(state);
    updateStatsUI();
  }

  function attachMicHandlers(container, defaultSpeechLang) {
    container.querySelectorAll(".mic-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetText = decodeURIComponent(btn.dataset.text);
        const speechLang = btn.dataset.speech || defaultSpeechLang;
        const resultBox = btn.closest("[data-pronounce-wrap]").querySelector(".pronunciation-result");

        if (btn.classList.contains("listening")) {
          Audio.stopListening();
          return;
        }

        Audio.evaluatePronunciation(targetText, speechLang, {
          onStart: () => {
            btn.classList.add("listening");
            btn.textContent = "⏹️ 聆聽中…";
            resultBox.className = "pronunciation-result";
            resultBox.textContent = "請對著麥克風大聲朗讀…";
            resultBox.style.display = "block";
          },
          onResult: ({ transcript, score }) => {
            let tier = "low";
            let label = "再試一次！建議先按 🔊 聽 0.7x 慢速示範";
            if (score >= 80) {
              tier = "good";
              label = "非常標準！(+5 XP)";
              addXp(5);
            } else if (score >= 55) {
              tier = "mid";
              label = "不錯喔！再稍微放慢吐字會更準";
            }
            resultBox.className = `pronunciation-result ${tier}`;
            resultBox.innerHTML = `<strong>準確度 ${esc(score)}%</strong> · ${esc(label)}<br><small>辨識結果：「${esc(transcript)}」</small>`;
            resultBox.style.display = "block";
          },
          onError: (msg) => {
            resultBox.className = "pronunciation-result low";
            resultBox.textContent = msg;
            resultBox.style.display = "block";
          },
          onEnd: () => {
            btn.classList.remove("listening");
            btn.textContent = "🎙️ 跟讀";
          }
        });
      });
    });
  }

  function applyThemeAndPhonetics() {
    document.documentElement.setAttribute("data-theme", state.theme);
    themeToggleBtn.textContent = state.theme === "dark" ? "☀️" : "🌙";
    document.body.classList.toggle("phonetics-hidden", !state.showPhonetics);
    phoneticsState.textContent = state.showPhonetics ? "開" : "關";
  }

  function updateStatsUI() {
    const lang = getActiveLang();
    streakCount.textContent = state.streak;
    dailyXpEl.textContent = state.dailyXp;
    dailyGoalEl.textContent = state.dailyGoal;

    const pct = Math.min(100, Math.round((state.dailyXp / state.dailyGoal) * 100));
    dailyGoalBar.style.width = `${pct}%`;
    const remaining = Math.max(0, state.dailyGoal - state.dailyXp);
    dailyGoalText.textContent =
      remaining === 0
        ? "🎉 已達成今日學習目標！"
        : `再獲得 ${remaining} XP 即可完成今日目標`;

    const dueCount = SRS.getDueCards(state, lang.id).length;
    dueCountBadge.textContent = dueCount;
    if (dueCountBadgeMobile) dueCountBadgeMobile.textContent = dueCount;

    const langMistakes = state.mistakes.filter((m) => m.langId === lang.id);
    mistakeCountBadge.textContent = langMistakes.length;
    if (mistakeCountBadgeMobile) mistakeCountBadgeMobile.textContent = langMistakes.length;
  }

  function renderLangSwitcher() {
    langSwitcher.innerHTML = Data.languages
      .map(
        (lang) => `
        <button class="lang-btn ${lang.id === state.activeLang ? "active" : ""}" data-lang="${esc(lang.id)}">
          <span>${esc(lang.flag)}</span>
          <span>${esc(lang.name)}</span>
        </button>
      `
      )
      .join("");

    langSwitcher.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeLang = btn.dataset.lang;
        SRS.save(state);
        renderLangSwitcher();
        updateStatsUI();
        renderCurrentView();
      });
    });
  }

  function renderDashboard() {
    const lang = getActiveLang();
    const totalLessons = lang.levels.reduce((acc, lv) => acc + lv.lessons.length, 0);
    const doneLessons = lang.levels.reduce(
      (acc, lv) => acc + lv.lessons.filter((ls) => state.completedLessons.includes(ls.id)).length,
      0
    );

    contentArea.innerHTML = `
      <section class="hero-banner">
        <div>
          <h1>${lang.flag} ${lang.name} · 5 級漸進學習路線</h1>
          <p>${lang.subtitle}（已完成 ${doneLessons} / ${totalLessons} 課）</p>
        </div>
        <button class="btn btn-white" id="goToDailyBtn">📅 查看今日更新教材</button>
      </section>

      <section class="levels-grid">
        ${lang.levels
          .map(
            (lv) => `
          <div class="level-card">
            <div class="level-header">
              <div>
                <span class="level-badge">${esc(lv.code)} · ${esc(lv.cefr)}</span>
                <div class="level-title">${esc(lv.title)}</div>
                <div class="level-desc">${esc(lv.desc)}</div>
              </div>
            </div>
            <div class="lessons-row">
              ${lv.lessons
                .map((lesson) => {
                  const isDone = state.completedLessons.includes(lesson.id);
                  return `
                  <div class="lesson-tile ${isDone ? "completed" : ""}" data-level="${esc(lv.level)}" data-lesson="${esc(lesson.id)}">
                    <div class="lesson-tile-top">
                      <span>${isDone ? "✅ 已完成" : "📖 未開始"}</span>
                      <span>${lesson.vocab.length} 詞 · ${lesson.quiz.length} 題</span>
                    </div>
                    <div class="lesson-tile-title">${esc(lesson.title)}</div>
                    <div class="lesson-tile-tags">
                      ${lesson.focus.map((tag) => `<span class="mini-tag">${esc(tag)}</span>`).join("")}
                    </div>
                  </div>
                `;
                })
                .join("")}
            </div>
          </div>
        `
          )
          .join("")}
      </section>
    `;

    document.getElementById("goToDailyBtn").addEventListener("click", () => {
      switchView("daily");
    });

    contentArea.querySelectorAll(".lesson-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        const levelNum = Number(tile.dataset.level);
        const lessonId = tile.dataset.lesson;
        openLessonModal(levelNum, lessonId);
      });
    });
  }

  function renderDailyView() {
    const lang = getActiveLang();
    const packs = [...Data.weeklyPacks];
    if (state.syncedRemote) {
      packs.unshift(Data.remoteUpdateSample);
    }

    contentArea.innerHTML = `
      <section class="hero-banner">
        <div>
          <h1>📅 每日 / 每週更新課程教材</h1>
          <p>系統每週定期推出主題特輯，並支援每日即時同步最新情境詞彙與例句。</p>
        </div>
        <button class="btn btn-white" id="syncUpdatesBtn">
          ${state.syncedRemote ? "✅ 已同步今日最新微課" : "🔄 檢查並同步今日教材"}
        </button>
      </section>

      <section class="feed-grid">
        ${packs
          .map((pack) => {
            const langItems = pack.items.filter((i) => i.langId === lang.id);
            const displayItems = langItems.length > 0 ? langItems : pack.items;
            return `
            <div class="feed-card">
              <div class="feed-meta">
                <span>${esc(pack.weekId)} · ${esc(pack.date)}</span>
                <span class="mini-tag">${esc(pack.badge)}</span>
              </div>
              <h3>${esc(pack.title)}</h3>
              <p class="level-desc">${esc(pack.summary)}</p>
              ${displayItems
                .map(
                  (item, idx) => `
                <div class="vocab-card" data-pronounce-wrap>
                  <div class="vocab-top">
                    <span class="vocab-word">${esc(item.word)}</span>
                    <div class="audio-actions">
                      <button class="speak-btn feed-speak" data-text="${encodeURIComponent(item.word)}" data-speech="${esc(lang.speechLang)}" title="朗讀發音">🔊</button>
                      <button class="mic-btn" data-text="${encodeURIComponent(item.word)}" data-speech="${esc(lang.speechLang)}" title="跟讀檢測">🎙️ 跟讀</button>
                    </div>
                  </div>
                  <div class="vocab-phonetic">${esc(item.phonetic)}</div>
                  <div class="vocab-meaning">${esc(item.meaning)}</div>
                  <div class="vocab-usage">${esc(item.note)}</div>
                  <div class="pronunciation-result" style="display:none;"></div>
                  <button class="btn btn-outline add-feed-srs" data-pack="${esc(pack.weekId)}" data-idx="${idx}" style="margin-top:6px; padding:6px 10px; font-size:12px;">
                    ＋ 加入 SRS 記憶複習
                  </button>
                </div>
              `
                )
                .join("")}
            </div>
          `;
          })
          .join("")}
      </section>
    `;

    document.getElementById("syncUpdatesBtn").addEventListener("click", () => {
      if (!state.syncedRemote) {
        state.syncedRemote = true;
        SRS.save(state);
        addXp(10);
        renderDailyView();
      }
    });

    contentArea.querySelectorAll(".feed-speak").forEach((btn) => {
      btn.addEventListener("click", () => {
        Audio.speak(decodeURIComponent(btn.dataset.text), btn.dataset.speech);
      });
    });

    attachMicHandlers(contentArea, lang.speechLang);

    contentArea.querySelectorAll(".add-feed-srs").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pack = packs.find((p) => p.weekId === btn.dataset.pack);
        const langItems = pack.items.filter((i) => i.langId === lang.id);
        const item = (langItems.length > 0 ? langItems : pack.items)[Number(btn.dataset.idx)];
        SRS.addCardIfMissing(
          state,
          {
            id: `${pack.weekId}-${item.langId}-${btn.dataset.idx}`,
            word: item.word,
            phonetic: item.phonetic,
            meaning: item.meaning,
            usage: item.note
          },
          lang.id,
          lang.speechLang
        );
        SRS.save(state);
        updateStatsUI();
        btn.textContent = "✓ 已加入複習清單";
        btn.disabled = true;
      });
    });
  }

  function renderReviewView() {
    const lang = getActiveLang();
    const dueCards = SRS.getDueCards(state, lang.id);

    if (dueCards.length === 0) {
      contentArea.innerHTML = `
        <div class="srs-box">
          <h2>🧠 ${esc(lang.flag)} ${esc(lang.name)} 間隔重複複習</h2>
          <p class="level-desc" style="margin: 14px 0;">目前沒有到期的複習卡片！請先到「學習路線圖」完成課程，或從「每日更新」加入新單字。</p>
          <button class="btn btn-primary" id="backToMapBtn">前往學習路線圖</button>
        </div>
      `;
      document.getElementById("backToMapBtn").addEventListener("click", () => switchView("dashboard"));
      return;
    }

    const card = dueCards[0];
    contentArea.innerHTML = `
      <div class="srs-box" data-pronounce-wrap>
        <div class="feed-meta">
          <span>待複習卡片：剩餘 ${dueCards.length} 張</span>
          <span>SM-2 記憶演算法</span>
        </div>
        <div class="srs-word">${esc(card.word)}</div>
        <div class="vocab-phonetic" style="margin-bottom: 10px;">${esc(card.phonetic)}</div>
        <div style="display:flex; gap:8px; justify-content:center; margin-bottom:14px; flex-wrap:wrap;">
          <button class="btn btn-outline" id="srsSpeakBtn">🔊 聆聽發音</button>
          <button class="mic-btn" data-text="${encodeURIComponent(card.word)}" data-speech="${esc(SRS.isValidSpeechLang(card.speechLang) ? card.speechLang : "en-US")}" style="height:auto; padding:10px 14px; font-size:14px;">🎙️ 跟讀檢測</button>
        </div>
        <div class="pronunciation-result" style="display:none; margin-bottom:14px;"></div>

        ${
          !srsFlipped
            ? `<div><button class="btn btn-primary" id="flipCardBtn" style="width:100%;">顯示中文解釋與用法</button></div>`
            : `
          <div class="grammar-box" style="text-align:left; margin-top:10px;">
            <h4>${esc(card.meaning)}</h4>
            <p class="vocab-usage">${esc(card.usage || "")}</p>
          </div>
          <div class="srs-actions">
            <button class="srs-grade-btn" data-q="0">忘記了<br><small>明天再試</small></button>
            <button class="srs-grade-btn" data-q="3">有點難<br><small>短期複習</small></button>
            <button class="srs-grade-btn" data-q="4">記住了<br><small>正常間隔</small></button>
            <button class="srs-grade-btn" data-q="5">超簡單<br><small>拉長間隔</small></button>
          </div>
        `
        }
      </div>
    `;

    document.getElementById("srsSpeakBtn").addEventListener("click", () => {
      Audio.speak(card.word, card.speechLang);
    });

    attachMicHandlers(contentArea, card.speechLang);

    if (!srsFlipped) {
      document.getElementById("flipCardBtn").addEventListener("click", () => {
        srsFlipped = true;
        renderReviewView();
      });
    } else {
      contentArea.querySelectorAll(".srs-grade-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          SRS.reviewCard(state, card.id, Number(btn.dataset.q));
          srsFlipped = false;
          addXp(5);
          renderReviewView();
        });
      });
    }
  }

  function renderMistakesView() {
    const lang = getActiveLang();
    const list = state.mistakes.filter((m) => m.langId === lang.id);

    contentArea.innerHTML = `
      <section class="level-card">
        <div class="level-header">
          <div>
            <div class="level-title">📌 ${esc(lang.flag)} ${esc(lang.name)} 錯題本</div>
            <div class="level-desc">測驗答錯的題目會自動收錄於此，方便針對弱點重複強化。</div>
          </div>
        </div>
        ${
          list.length === 0
            ? `<p class="level-desc">太棒了！目前沒有錯題紀錄。</p>`
            : `<div class="dialogue-list">
              ${list
                .map(
                  (m, idx) => `
                <div class="dialogue-line">
                  <div>
                    <div class="dialogue-speaker">錯題紀錄</div>
                    <div class="vocab-meaning">${esc(m.q)}</div>
                    <div class="vocab-phonetic" style="margin-top:4px;">正確答案：${esc(m.correctAnswer)}</div>
                  </div>
                  <button class="btn btn-outline remove-mistake-btn" data-idx="${idx}">已掌握 ✓</button>
                </div>
              `
                )
                .join("")}
            </div>`
        }
      </section>

      <section class="level-card" style="margin-top:16px;">
        <div class="level-header">
          <div>
            <div class="level-title">💾 學習進度備份與還原</div>
            <div class="level-desc">進度預設儲存在本機瀏覽器。建議定期匯出 JSON 備份；匯入前會自動驗證格式，失敗不會覆蓋現有進度。</div>
          </div>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
          <button class="btn btn-primary" id="exportProgressBtn">匯出 JSON 備份</button><button class="btn btn-outline" id="rollbackImportBtn">還原匯入前備份</button>
          <label class="btn btn-outline" style="cursor:pointer;">
            匯入 JSON 還原
            <input type="file" id="importProgressInput" accept=".json,application/json" style="display:none;" />
          </label>
          <span id="backupStatusMsg" class="level-desc" style="margin:0;"></span>
        </div>
      </section>
    `;

    const exportBtn = document.getElementById("exportProgressBtn");
    const importInput = document.getElementById("importProgressInput");
    const statusMsg = document.getElementById("backupStatusMsg");

    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const json = SRS.exportState(state);
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `lingoflow-backup-${SRS.formatDateInTZ()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        if (statusMsg) statusMsg.textContent = "✅ 已匯出備份檔案。";
      });
    }

    const rollbackBtn = document.getElementById("rollbackImportBtn");
    if (rollbackBtn) {
      rollbackBtn.addEventListener("click", () => {
        if (!window.confirm("確定要還原匯入前的學習進度備份嗎？")) return;
        const r = SRS.restorePreImportBackup();
        if (!r.ok) {
          if (statusMsg) statusMsg.textContent = `❌ ${r.error}`;
          return;
        }
        state = r.state;
        applyThemeAndPhonetics();
        renderLangSwitcher();
        updateStatsUI();
        renderMistakesView();
        const newStatus = document.getElementById("backupStatusMsg");
        if (newStatus) newStatus.textContent = "✅ 已還原匯入前備份。";
      });
    }

    if (importInput) {
      importInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (file.size > SRS.MAX_IMPORT_BYTES) {
          if (statusMsg) statusMsg.textContent = `❌ 匯入失敗：檔案超過上限（${SRS.MAX_IMPORT_BYTES / 1024 / 1024} MB）。`;
          importInput.value = "";
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          const raw = String(reader.result || "");
          const preview = SRS.importState(raw);
          if (!preview.ok) {
            if (statusMsg) statusMsg.textContent = `❌ 匯入失敗：${preview.error}`;
            return;
          }
          const sum = preview.summary;
          const ok = window.confirm(
            `備份摘要：\n- Schema 版本：v${sum.schemaVersion}\n- 匯出時間：${sum.exportedAt}\n- 單字卡數量：${sum.cardCount}\n- 已完成課程：${sum.completedLessonsCount}\n- 錯題數量：${sum.mistakeCount}\n\n確定覆蓋現有進度？（系統會自動保留匯入前備份可還原）`
          );
          if (!ok) {
            if (statusMsg) statusMsg.textContent = "已取消匯入，原有進度未受影響。";
            return;
          }
          const result = SRS.applyImportAtomically(raw);
          if (!result.ok) {
            if (statusMsg) statusMsg.textContent = `❌ 匯入失敗：${result.error}`;
            return;
          }
          state = result.state;
          applyThemeAndPhonetics();
          renderLangSwitcher();
          updateStatsUI();
          renderMistakesView();
          const newStatus = document.getElementById("backupStatusMsg");
          if (newStatus) newStatus.textContent = "✅ 已成功還原學習進度（已保留匯入前備份）。";
        };
        reader.readAsText(file, "utf-8");
        importInput.value = "";
      });
    }

    contentArea.querySelectorAll(".remove-mistake-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = list[Number(btn.dataset.idx)];
        state.mistakes = state.mistakes.filter((m) => m !== target);
        SRS.save(state);
        updateStatsUI();
        renderMistakesView();
      });
    });
  }

  function openLessonModal(levelNum, lessonId) {
    const lang = getActiveLang();
    const levelObj = lang.levels.find((lv) => lv.level === levelNum);
    const lessonObj = levelObj.lessons.find((ls) => ls.id === lessonId);
    activeModalLevel = levelObj;
    activeModalLesson = lessonObj;
    activeModalTab = "vocab";

    // Auto-add lesson vocab to SRS deck on open
    lessonObj.vocab.forEach((v) => SRS.addCardIfMissing(state, v, lang.id, lang.speechLang));
    SRS.save(state);
    updateStatsUI();

    modalLevelTag.textContent = `${lang.flag} ${lang.name} · ${levelObj.code} (${levelObj.cefr})`;
    modalTitle.textContent = lessonObj.title;
    lessonModal.classList.remove("hidden");
    renderModalTab();
  }

  function renderModalTab() {
    const lang = getActiveLang();
    document.querySelectorAll(".modal-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.tab === activeModalTab);
    });

    if (activeModalTab === "vocab") {
      modalBody.innerHTML = `
        <div class="grammar-box">
          <h4>💡 核心文法：${esc(activeModalLesson.grammar.title)}</h4>
          <p style="font-size:14px;">${esc(activeModalLesson.grammar.note)}</p>
        </div>
        <div class="vocab-list">
          ${activeModalLesson.vocab
            .map(
              (v) => `
            <div class="vocab-card" data-pronounce-wrap>
              <div class="vocab-top">
                <span class="vocab-word">${esc(v.word)}</span>
                <div class="audio-actions">
                  <button class="speak-btn modal-speak" data-text="${encodeURIComponent(v.word)}" title="朗讀發音">🔊</button>
                  <button class="mic-btn" data-text="${encodeURIComponent(v.word)}" title="跟讀檢測">🎙️ 跟讀</button>
                </div>
              </div>
              <div class="vocab-phonetic">${esc(v.phonetic)}</div>
              <div class="vocab-meaning">${esc(v.meaning)}</div>
              <div class="vocab-usage">${esc(v.usage)}</div>
              <div class="pronunciation-result" style="display:none;"></div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    } else if (activeModalTab === "dialogue") {
      modalBody.innerHTML = `
        <div class="dialogue-list">
          ${activeModalLesson.dialogue
            .map(
              (d) => `
            <div class="dialogue-line" data-pronounce-wrap style="flex-direction:column;">
              <div style="display:flex; justify-content:space-between; width:100%; align-items:flex-start; gap:12px;">
                <div>
                  <div class="dialogue-speaker">${esc(d.speaker)}</div>
                  <div class="dialogue-native">${esc(d.native)}</div>
                  <div class="dialogue-phonetic">${esc(d.phonetic)}</div>
                  <div class="dialogue-zh">${esc(d.zh)}</div>
                </div>
                <div class="audio-actions">
                  <button class="speak-btn modal-speak" data-text="${encodeURIComponent(d.native)}" title="朗讀對話">🔊</button>
                  <button class="mic-btn" data-text="${encodeURIComponent(d.native)}" title="跟讀檢測">🎙️ 跟讀</button>
                </div>
              </div>
              <div class="pronunciation-result" style="display:none; width:100%;"></div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    } else if (activeModalTab === "quiz") {
      modalBody.innerHTML = `
        ${activeModalLesson.quiz
          .map(
            (qItem, qIdx) => `
          <div class="quiz-card" data-qidx="${qIdx}">
            <div class="quiz-question">Q${qIdx + 1}. ${esc(qItem.q)}</div>
            <div class="quiz-options">
              ${qItem.options
                .map(
                  (opt, oIdx) => `
                <button class="quiz-option" data-qidx="${qIdx}" data-oidx="${oIdx}">${esc(opt)}</button>
              `
                )
                .join("")}
            </div>
          </div>
        `
          )
          .join("")}
        <button class="btn btn-primary" id="completeLessonBtn">完成本課並領取 +20 XP</button>
      `;

      modalBody.querySelectorAll(".quiz-option").forEach((optBtn) => {
        optBtn.addEventListener("click", () => {
          const qIdx = Number(optBtn.dataset.qidx);
          const oIdx = Number(optBtn.dataset.oidx);
          const qItem = activeModalLesson.quiz[qIdx];
          const card = optBtn.closest(".quiz-card");
          if (card.dataset.answered) return;
          card.dataset.answered = "true";

          if (oIdx === qItem.answer) {
            optBtn.classList.add("correct");
            addXp(10);
          } else {
            optBtn.classList.add("wrong");
            card.querySelectorAll(".quiz-option")[qItem.answer].classList.add("correct");
            state.mistakes.push({
              id: `${activeModalLesson.id}-${qIdx}`,
              langId: lang.id,
              q: qItem.q,
              correctAnswer: qItem.options[qItem.answer]
            });
            SRS.save(state);
            updateStatsUI();
          }
        });
      });

      document.getElementById("completeLessonBtn").addEventListener("click", () => {
        if (!state.completedLessons.includes(activeModalLesson.id)) {
          state.completedLessons.push(activeModalLesson.id);
          addXp(20);
        }
        lessonModal.classList.add("hidden");
        renderCurrentView();
      });
    }

    modalBody.querySelectorAll(".modal-speak").forEach((btn) => {
      btn.addEventListener("click", () => {
        Audio.speak(decodeURIComponent(btn.dataset.text), lang.speechLang);
      });
    });

    attachMicHandlers(modalBody, lang.speechLang);
  }

  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll(".nav-item, .mobile-nav-item").forEach((item) => {
      item.classList.toggle("active", item.dataset.view === viewName);
    });
    renderCurrentView();
  }

  function renderCurrentView() {
    if (currentView === "dashboard") renderDashboard();
    else if (currentView === "daily") renderDailyView();
    else if (currentView === "review") renderReviewView();
    else if (currentView === "mistakes") renderMistakesView();
  }

  // Event listeners
  document.querySelectorAll(".nav-item, .mobile-nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.querySelectorAll(".modal-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeModalTab = tab.dataset.tab;
      renderModalTab();
    });
  });

  closeModalBtn.addEventListener("click", () => lessonModal.classList.add("hidden"));
  lessonModal.addEventListener("click", (e) => {
    if (e.target === lessonModal) lessonModal.classList.add("hidden");
  });

  togglePhoneticsBtn.addEventListener("click", () => {
    state.showPhonetics = !state.showPhonetics;
    SRS.save(state);
    applyThemeAndPhonetics();
  });

  themeToggleBtn.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    SRS.save(state);
    applyThemeAndPhonetics();
  });

  document.querySelectorAll(".speed-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".speed-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      Audio.setRate(btn.dataset.speed);
    });
  });

  // Init
  applyThemeAndPhonetics();
  renderLangSwitcher();
  updateStatsUI();
  renderCurrentView();
  if (SRS.lastRecoveryWarning) { window.alert(SRS.lastRecoveryWarning); }
})();
