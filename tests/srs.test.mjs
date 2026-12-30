import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

// Minimal in-memory localStorage mock for Node tests
function makeMockStorage(initial = {}) {
  const store = new Map(Object.entries(initial));
  return {
    getItem(k) { return store.has(k) ? store.get(k) : null; },
    setItem(k, v) { store.set(k, String(v)); },
    removeItem(k) { store.delete(k); },
    clear() { store.clear(); },
    dump() { return Object.fromEntries(store.entries()); }
  };
}

globalThis.localStorage = makeMockStorage();
const SRS = require("../js/srs.js");

function makeValidState(now = new Date("2026-12-30T04:00:00Z")) {
  const s = SRS.getDefaultState(now);
  SRS.addCardIfMissing(
    s,
    { id: "ja-v1", word: "早安", phonetic: "ohayo", meaning: "good morning", usage: "早上" },
    "ja",
    "ja-JP",
    now
  );
  return s;
}

test("formatDateInTZ handles Hong Kong midnight rollover accurately (not UTC)", () => {
  const lateUtc = new Date("2026-12-30T16:30:00Z");
  assert.equal(SRS.formatDateInTZ(lateUtc, "UTC"), "2026-12-30");
  assert.equal(SRS.formatDateInTZ(lateUtc, "Asia/Hong_Kong"), "2026-12-31");
});

test("isValidYMD rejects impossible calendar dates like 2026-99-99 and 2026-02-30", () => {
  assert.equal(SRS.isValidYMD("2026-12-30"), true);
  assert.equal(SRS.isValidYMD("2026-99-99"), false);
  assert.equal(SRS.isValidYMD("2026-02-30"), false);
  assert.equal(SRS.isValidYMD("not-a-date"), false);
});

test("streak only increments on actual study activity, not just opening app", () => {
  const day1 = new Date("2026-12-29T04:00:00Z");
  const day2 = new Date("2026-12-30T04:00:00Z");
  const s = SRS.getDefaultState(day1);
  assert.equal(s.streak, 0);

  // Just opening on day2 does NOT increment streak
  SRS.applyDailyRollover(s, day2);
  assert.equal(s.streak, 0);

  // Actual study increments streak to 1
  SRS.recordStudyActivity(s, day2);
  assert.equal(s.streak, 1);
  assert.equal(s.studiedToday, true);

  // Repeated activity on same day doesn't double-increment
  SRS.recordStudyActivity(s, day2);
  assert.equal(s.streak, 1);

  // Studying on day3 increments to 2
  const day3 = new Date("2026-12-31T04:00:00Z");
  SRS.recordStudyActivity(s, day3);
  assert.equal(s.streak, 2);
});

test("applyImportAtomically rejects all 6 malicious/broken inputs and leaves localStorage untouched", () => {
  globalThis.localStorage = makeMockStorage();
  const base = makeValidState();
  SRS.save(base);
  const before = globalThis.localStorage.getItem(SRS.STORAGE_KEY);

  const badPayloads = [
    ["empty object", "{}"],
    ["empty state", JSON.stringify({ app: "lingoflow", schemaVersion: 1, exportedAt: "2026-12-30T00:00:00Z", state: {} })],
    [
      "mistakes contains null",
      JSON.stringify({
        app: "lingoflow",
        schemaVersion: 1,
        exportedAt: "2026-12-30T00:00:00Z",
        state: { ...base, mistakes: [null] }
      })
    ],
    [
      "card missing required fields",
      JSON.stringify({
        app: "lingoflow",
        schemaVersion: 1,
        exportedAt: "2026-12-30T00:00:00Z",
        state: { ...base, srsCards: { c1: { id: "c1", langId: "ja" } } }
      })
    ],
    [
      "impossible date 2026-99-99",
      JSON.stringify({
        app: "lingoflow",
        schemaVersion: 1,
        exportedAt: "2026-12-30T00:00:00Z",
        state: {
          ...base,
          srsCards: {
            "ja-v1": { ...base.srsCards["ja-v1"], nextReview: "2026-99-99" }
          }
        }
      })
    ],
    [
      "XSS payload in card.speechLang",
      JSON.stringify({
        app: "lingoflow",
        schemaVersion: 1,
        exportedAt: "2026-12-30T00:00:00Z",
        state: {
          ...base,
          srsCards: {
            "ja-v1": { ...base.srsCards["ja-v1"], speechLang: 'ja-JP"><img src=x onerror=alert(1)>' }
          }
        }
      })
    ],
    [
      "oversized payload > MAX_IMPORT_BYTES",
      "x".repeat(SRS.MAX_IMPORT_BYTES + 10)
    ],
    [
      "unknown top-level field",
      JSON.stringify({ app: "lingoflow", schemaVersion: 1, exportedAt: "2026-12-30T00:00:00Z", extra: true, state: base })
    ]
  ];

  for (const [label, payload] of badPayloads) {
    const res = SRS.applyImportAtomically(payload);
    assert.equal(res.ok, false, `Expected rejection for: ${label}`);
    assert.equal(
      globalThis.localStorage.getItem(SRS.STORAGE_KEY),
      before,
      `localStorage was mutated on failed import: ${label}`
    );
  }
});

test("exportState -> clear -> applyImportAtomically roundtrip & pre-import rollback", () => {
  globalThis.localStorage = makeMockStorage();
  const now = new Date("2026-12-30T04:00:00Z");
  const original = makeValidState(now);
  original.completedLessons.push("ja-1-1");
  SRS.save(original);

  const exported = SRS.exportState(original, now);
  globalThis.localStorage.removeItem(SRS.STORAGE_KEY);
  assert.equal(globalThis.localStorage.getItem(SRS.STORAGE_KEY), null);

  const res = SRS.applyImportAtomically(exported);
  assert.equal(res.ok, true);
  assert.equal(res.summary.cardCount, 1);
  assert.deepEqual(res.state.completedLessons, ["ja-1-1"]);

  // Import a second state and verify pre-import rollback restores first state
  const second = makeValidState(now);
  second.completedLessons.push("ja-1-2");
  const res2 = SRS.applyImportAtomically(SRS.exportState(second, now));
  assert.equal(res2.ok, true);
  assert.deepEqual(SRS.load(now).completedLessons, ["ja-1-2"]);

  const rolled = SRS.restorePreImportBackup();
  assert.equal(rolled.ok, true);
  assert.deepEqual(rolled.state.completedLessons, ["ja-1-1"]);
});

test("load() recovers safely from corrupted localStorage and backs up raw value", () => {
  globalThis.localStorage = makeMockStorage({ [SRS.STORAGE_KEY]: '{"mistakes":[null]}' });
  const recovered = SRS.load(new Date("2026-12-30T04:00:00Z"));
  assert.ok(SRS.lastRecoveryWarning, "Expected recovery warning message");
  assert.equal(globalThis.localStorage.getItem(SRS.CORRUPT_BACKUP_KEY), '{"mistakes":[null]}');
  assert.deepEqual(recovered.mistakes, []);
});

test("P0-2: applyImportAtomically rejects 1e9 upper-bound overflow values and boundary reviewCard does not throw", () => {
  globalThis.localStorage = makeMockStorage();
  const now = new Date("2026-12-30T04:00:00Z");
  const base = makeValidState(now);
  SRS.save(base);
  const before = globalThis.localStorage.getItem(SRS.STORAGE_KEY);

  const overflowPayloads = [
    ["interval 1e9", { ...base, srsCards: { "ja-v1": { ...base.srsCards["ja-v1"], interval: 1e9 } } }],
    ["easeFactor 1e9", { ...base, srsCards: { "ja-v1": { ...base.srsCards["ja-v1"], easeFactor: 1e9 } } }],
    ["repetitions 1e9", { ...base, srsCards: { "ja-v1": { ...base.srsCards["ja-v1"], repetitions: 1e9 } } }],
    ["streak 1e9", { ...base, streak: 1e9 }],
    ["dailyXp 1e9", { ...base, dailyXp: 1e9 }]
  ];

  for (const [label, st] of overflowPayloads) {
    const res = SRS.applyImportAtomically(JSON.stringify({ app: "lingoflow", schemaVersion: 1, exportedAt: "2026-12-30T00:00:00Z", state: st }));
    assert.equal(res.ok, false, `Expected rejection for ${label}`);
    assert.equal(globalThis.localStorage.getItem(SRS.STORAGE_KEY), before);
  }

  // Boundary values must review cleanly without RangeError
  base.srsCards["ja-v1"].interval = 36500;
  base.srsCards["ja-v1"].easeFactor = 10.0;
  base.srsCards["ja-v1"].repetitions = 5;
  assert.doesNotThrow(() => SRS.reviewCard(base, "ja-v1", 5, now));
  assert.ok(base.srsCards["ja-v1"].interval <= 36500);
  assert.ok(SRS.isValidYMD(base.srsCards["ja-v1"].nextReview));
});

test("P0-1: validate-curriculum rejects XSS in speechLang and js/app.js escapes curriculum interpolations", async () => {
  const fs = await import("node:fs");
  const os = await import("node:os");
  const path = await import("node:path");
  const { spawnSync } = await import("node:child_process");

  const tmpFile = path.join(os.tmpdir(), "bad-curriculum-xss.js");
  const orig = fs.readFileSync(path.join(process.cwd(), "data", "curriculum.js"), "utf8");
  const bad = orig.replace('speechLang: "ja-JP"', 'speechLang: "ja-JP\\"><img onerror=alert(1)>"');
  fs.writeFileSync(tmpFile, bad, "utf8");

  const run = spawnSync(process.execPath, ["scripts/validate-curriculum.mjs", tmpFile], { encoding: "utf8" });
  fs.unlinkSync(tmpFile);
  assert.notEqual(run.status, 0, "Expected validate-curriculum to reject XSS speechLang");

  const appSrc = fs.readFileSync(path.join(process.cwd(), "js", "app.js"), "utf8");
  for (const rawExpr of ["${lv.title}", "${lv.desc}", "${lesson.title}", "${pack.title}", "${item.word}", "${qItem.q}", "${opt}", "${lang.speechLang}"]) {
    assert.equal(appSrc.includes(rawExpr), false, `Found unescaped interpolation: ${rawExpr}`);
  }
});

test("SM-2 reviewCard transitions and easeFactor floor", () => {
  const now = new Date("2026-12-30T04:00:00Z");
  const state = makeValidState(now);
  assert.equal(SRS.getDueCards(state, "ja", now).length, 1);

  SRS.reviewCard(state, "ja-v1", 4, now);
  assert.equal(state.srsCards["ja-v1"].repetitions, 1);
  assert.equal(state.srsCards["ja-v1"].interval, 1);
  assert.equal(state.srsCards["ja-v1"].nextReview, "2026-12-31");

  SRS.reviewCard(state, "ja-v1", 4, now);
  assert.equal(state.srsCards["ja-v1"].interval, 6);

  SRS.reviewCard(state, "ja-v1", 0, now);
  assert.equal(state.srsCards["ja-v1"].repetitions, 0);
  assert.equal(state.srsCards["ja-v1"].interval, 1);

  for (let i = 0; i < 15; i++) SRS.reviewCard(state, "ja-v1", 0, now);
  assert.equal(state.srsCards["ja-v1"].easeFactor, 1.3);
});

test("P1-5: load() strips unknown keys without wiping valid progress and import rejects future lastStudyDate", () => {
  const now = new Date("2026-12-30T04:00:00Z");
  const base = makeValidState(now);
  base.streak = 3;
  base.lastStudyDate = SRS.formatDateInTZ(now, SRS.DEFAULT_TIMEZONE);
  base.unknownFutureField = "harmless-extra";
  localStorage.setItem(SRS.STORAGE_KEY, JSON.stringify(base));

  const loaded = SRS.load(now);
  assert.equal(loaded.unknownFutureField, undefined);
  assert.equal(loaded.streak, 3);
  assert.ok(loaded.srsCards["ja-v1"]);

  const futureState = makeValidState(now);
  futureState.lastStudyDate = "2099-01-01";
  const futurePayload = JSON.stringify({
    app: "lingoflow",
    schemaVersion: 1,
    exportedAt: now.toISOString(),
    state: futureState
  });
  const res = SRS.importState(futurePayload);
  assert.equal(res.ok, false);
});

test("P1-3: validate-curriculum rejects empty grammar title", async () => {
  const fs = await import("node:fs");
  const os = await import("node:os");
  const path = await import("node:path");
  const { spawnSync } = await import("node:child_process");

  const tmpFile = path.join(os.tmpdir(), "bad-curriculum-p1.js");
  const bad = `window.CURRICULUM_DATA = ${JSON.stringify({
    languages: [{
      id: "ja",
      name: "日語",
      speechLang: "ja-JP",
      levels: [{
        id: "n5",
        title: "N5",
        desc: "d",
        lessons: [{
          id: "l1",
          title: "t",
          focus: ["a"],
          grammar: { title: "", note: "n" },
          vocab: [{ id: "v1", word: "w", phonetic: "p", meaning: "m" }],
          dialogue: [{ speaker: "A", native: "x", phonetic: "p", zh: "z" }],
          quiz: [{ q: "q", options: ["a", "b"], answer: 0 }]
        }]
      }]
    }]
  })};`;
  fs.writeFileSync(tmpFile, bad, "utf8");

  const run = spawnSync(process.execPath, ["scripts/validate-curriculum.mjs", tmpFile], { encoding: "utf8" });
  fs.unlinkSync(tmpFile);
  assert.notEqual(run.status, 0, "Expected validate-curriculum to reject non-integer quiz answer");
});
