import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const SRS = require("../js/srs.js");

test("formatDateInTZ handles Hong Kong midnight rollover accurately (not UTC)", () => {
  // 2026-12-30T16:30:00Z == 2026-12-31 00:30:00 Asia/Hong_Kong
  const lateUtc = new Date("2026-12-30T16:30:00Z");
  assert.equal(SRS.formatDateInTZ(lateUtc, "UTC"), "2026-12-30");
  assert.equal(SRS.formatDateInTZ(lateUtc, "Asia/Hong_Kong"), "2026-12-31");
});

test("applyDailyRollover increments streak on consecutive day and resets otherwise", () => {
  const s1 = SRS.getDefaultState(new Date("2026-12-29T04:00:00Z"));
  s1.dailyXp = 40;
  s1.streak = 5;
  SRS.applyDailyRollover(s1, new Date("2026-12-30T04:00:00Z"));
  assert.equal(s1.streak, 6);
  assert.equal(s1.dailyXp, 0);
  assert.equal(s1.lastStudyDate, "2026-12-30");

  // Missed a day -> reset to 1
  SRS.applyDailyRollover(s1, new Date("2027-01-02T04:00:00Z"));
  assert.equal(s1.streak, 1);
});

test("addCardIfMissing and SM-2 reviewCard transitions", () => {
  const now = new Date("2026-12-30T04:00:00Z");
  const state = SRS.getDefaultState(now);
  SRS.addCardIfMissing(
    state,
    { id: "ja-v1", word: "こんにちは", phonetic: "Konnichiwa", meaning: "你好" },
    "ja",
    "ja-JP",
    now
  );
  assert.equal(SRS.getDueCards(state, "ja", now).length, 1);

  // First good review (q=4): interval 1, reps 1
  SRS.reviewCard(state, "ja-v1", 4, now);
  assert.equal(state.srsCards["ja-v1"].repetitions, 1);
  assert.equal(state.srsCards["ja-v1"].interval, 1);
  assert.equal(state.srsCards["ja-v1"].nextReview, "2026-12-31");
  assert.equal(SRS.getDueCards(state, "ja", now).length, 0);

  // Second good review: interval 6, reps 2
  SRS.reviewCard(state, "ja-v1", 4, now);
  assert.equal(state.srsCards["ja-v1"].repetitions, 2);
  assert.equal(state.srsCards["ja-v1"].interval, 6);

  // Third easy review (q=5): interval scales by easeFactor
  SRS.reviewCard(state, "ja-v1", 5, now);
  assert.equal(state.srsCards["ja-v1"].repetitions, 3);
  assert.ok(state.srsCards["ja-v1"].interval > 6);

  // Lapse (q=0): resets reps to 0, interval to 1
  SRS.reviewCard(state, "ja-v1", 0, now);
  assert.equal(state.srsCards["ja-v1"].repetitions, 0);
  assert.equal(state.srsCards["ja-v1"].interval, 1);
});

test("easeFactor never drops below 1.3", () => {
  const now = new Date("2026-12-30T04:00:00Z");
  const state = SRS.getDefaultState(now);
  SRS.addCardIfMissing(state, { id: "c1", word: "a", phonetic: "a", meaning: "a" }, "ja", "ja-JP", now);
  for (let i = 0; i < 15; i++) {
    SRS.reviewCard(state, "c1", 0, now);
  }
  assert.equal(state.srsCards["c1"].easeFactor, 1.3);
});

test("exportState and importState roundtrip preserves all progress", () => {
  const now = new Date("2026-12-30T04:00:00Z");
  const state = SRS.getDefaultState(now);
  state.streak = 7;
  state.completedLessons.push("ja-1-1");
  SRS.addCardIfMissing(state, { id: "ja-v1", word: "早安", phonetic: "ohayo", meaning: "good morning" }, "ja", "ja-JP", now);

  const exported = SRS.exportState(state, now);
  const res = SRS.importState(exported);
  assert.equal(res.ok, true);
  assert.equal(res.state.streak, 7);
  assert.deepEqual(res.state.completedLessons, ["ja-1-1"]);
  assert.equal(res.state.srsCards["ja-v1"].word, "早安");
});

test("importState rejects invalid JSON, wrong schema version, and malformed cards", () => {
  assert.equal(SRS.importState("{bad json").ok, false);
  assert.equal(SRS.importState(JSON.stringify({ app: "lingoflow", schemaVersion: 99, state: {} })).ok, false);
  assert.equal(
    SRS.importState(
      JSON.stringify({
        app: "lingoflow",
        schemaVersion: 1,
        state: { srsCards: { bad: { id: "bad", langId: "ja", nextReview: "not-a-date", easeFactor: 2.5 } } }
      })
    ).ok,
    false
  );
  assert.equal(
    SRS.importState(
      JSON.stringify({
        app: "lingoflow",
        schemaVersion: 1,
        state: { srsCards: { bad: { id: "bad", langId: "ja", nextReview: "2026-12-30", easeFactor: 0.5 } } }
      })
    ).ok,
    false
  );
});
