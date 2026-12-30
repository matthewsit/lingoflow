import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const targetPath = process.argv[2] || path.join(process.cwd(), "data", "curriculum.js");

if (!fs.existsSync(targetPath)) {
  console.error(`[FAIL] Curriculum file not found: ${targetPath}`);
  process.exit(1);
}

const source = fs.readFileSync(targetPath, "utf8");
const sandbox = { window: {} };
try {
  vm.runInNewContext(source, sandbox, { filename: targetPath });
} catch (err) {
  console.error(`[FAIL] Syntax/runtime error loading curriculum: ${err.message}`);
  process.exit(1);
}

const data = sandbox.window.LingoFlowData;
const errors = [];

if (!data || typeof data !== "object") {
  errors.push("window.LingoFlowData is missing or not an object");
} else if (!Array.isArray(data.languages) || data.languages.length === 0) {
  errors.push("languages must be a non-empty array");
} else {
  const langIds = new Set();
  const lessonIds = new Set();
  const vocabIds = new Set();

  data.languages.forEach((lang, li) => {
    const lp = `languages[${li}]`;
    for (const field of ["id", "name", "flag", "speechLang", "subtitle"]) {
      if (typeof lang[field] !== "string" || !lang[field].trim()) {
        errors.push(`${lp}.${field} must be a non-empty string`);
      }
    }
    if (typeof lang.speechLang === "string" && !/^[a-z]{2,3}(-[A-Za-z0-9]{2,8}){0,2}$/.test(lang.speechLang)) {
      errors.push(`${lp}.speechLang invalid BCP-47 tag: ${lang.speechLang}`);
    }
    if (lang.id) {
      if (langIds.has(lang.id)) errors.push(`Duplicate language id: ${lang.id}`);
      langIds.add(lang.id);
    }
    if (!Array.isArray(lang.levels) || lang.levels.length === 0) {
      errors.push(`${lp}.levels must be a non-empty array`);
      return;
    }

    lang.levels.forEach((lv, lvi) => {
      const lvp = `${lp}.levels[${lvi}]`;
      if (typeof lv.level !== "number") errors.push(`${lvp}.level must be a number`);
      for (const field of ["code", "title", "cefr", "desc"]) {
        if (typeof lv[field] !== "string" || !lv[field].trim()) {
          errors.push(`${lvp}.${field} must be a non-empty string`);
        }
      }
      if (!Array.isArray(lv.lessons) || lv.lessons.length === 0) {
        errors.push(`${lvp}.lessons must be a non-empty array`);
        return;
      }

      lv.lessons.forEach((ls, lsi) => {
        const lsp = `${lvp}.lessons[${lsi}]`;
        if (typeof ls.id !== "string" || !ls.id.trim()) {
          errors.push(`${lsp}.id must be a non-empty string`);
        } else if (lessonIds.has(ls.id)) {
          errors.push(`Duplicate lesson id: ${ls.id}`);
        } else {
          lessonIds.add(ls.id);
        }
        if (typeof ls.title !== "string" || !ls.title.trim()) {
          errors.push(`${lsp}.title must be a non-empty string`);
        }
        if (!Array.isArray(ls.focus) || ls.focus.length === 0) {
          errors.push(`${lsp}.focus must be a non-empty array`);
        }
        if (!ls.grammar || typeof ls.grammar.title !== "string" || typeof ls.grammar.note !== "string") {
          errors.push(`${lsp}.grammar must have string title and note`);
        }

        if (!Array.isArray(ls.vocab) || ls.vocab.length === 0) {
          errors.push(`${lsp}.vocab must be a non-empty array`);
        } else {
          ls.vocab.forEach((v, vi) => {
            const vp = `${lsp}.vocab[${vi}]`;
            for (const field of ["id", "word", "phonetic", "meaning"]) {
              if (typeof v[field] !== "string" || !v[field].trim()) {
                errors.push(`${vp}.${field} must be a non-empty string`);
              }
            }
            if (v.id) {
              if (vocabIds.has(v.id)) errors.push(`Duplicate vocab id: ${v.id}`);
              vocabIds.add(v.id);
            }
          });
        }

        if (!Array.isArray(ls.dialogue) || ls.dialogue.length === 0) {
          errors.push(`${lsp}.dialogue must be a non-empty array`);
        } else {
          ls.dialogue.forEach((d, di) => {
            const dp = `${lsp}.dialogue[${di}]`;
            for (const field of ["speaker", "native", "zh"]) {
              if (typeof d[field] !== "string" || !d[field].trim()) {
                errors.push(`${dp}.${field} must be a non-empty string`);
              }
            }
          });
        }

        if (!Array.isArray(ls.quiz) || ls.quiz.length === 0) {
          errors.push(`${lsp}.quiz must be a non-empty array`);
        } else {
          ls.quiz.forEach((q, qi) => {
            const qp = `${lsp}.quiz[${qi}]`;
            if (typeof q.q !== "string" || !q.q.trim()) {
              errors.push(`${qp}.q must be a non-empty string`);
            }
            if (!Array.isArray(q.options) || q.options.length < 2) {
              errors.push(`${qp}.options must have at least 2 items`);
            } else if (typeof q.answer !== "number" || q.answer < 0 || q.answer >= q.options.length) {
              errors.push(`${qp}.answer (${q.answer}) is out of range [0, ${q.options.length - 1}]`);
            }
          });
        }
      });
    });
  });

  if (errors.length === 0) {
    console.log(
      `[OK] Curriculum valid: ${langIds.size} languages, ${lessonIds.size} lessons, ${vocabIds.size} vocab cards.`
    );
  }
}

if (errors.length > 0) {
  console.error(`[FAIL] Found ${errors.length} curriculum validation error(s):`);
  errors.slice(0, 50).forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}
