# LingoFlow 語流 — 多語言漸進式學習 PWA

LingoFlow 是一個免框架、可離線使用的原生 HTML/CSS/JS 多語言漸進式學習 Progressive Web App（PWA），內建 5 級課程架構、Web Speech API 發音／跟讀檢測與 SM-2 間隔重複（SRS）記憶複習。

## 目錄結構

- `index.html` — PWA 主畫面與導覽列
- `styles.css` — 響應式樣式與深淺色主題
- `sw.js` — Service Worker（Network-First 快取策略）
- `data/curriculum.js` — 多語言課程教材（`window.LingoFlowData`）
- `js/srs.js` — SM-2 記憶演算法、`Asia/Hong_Kong` 跨日計算與進度 JSON 匯出／匯入
- `js/audio.js` — Web Speech API 語音合成與跟讀評分
- `js/app.js` — 介面渲染與事件處理（含統一 HTML 跳脫）
- `scripts/validate-curriculum.mjs` — 教材 Schema 與 ID 唯一性驗證工具
- `tests/srs.test.mjs` — SRS 核心邏輯與匯出／匯入單元測試

## 本機運行

可使用任何靜態伺服器啟動（例如 `npx serve .` 或 `python3 -m http.server 8000`），再於瀏覽器開啟對應網址。

## 驗證與測試（Node.js 22+）

```bash
node scripts/validate-curriculum.mjs data/curriculum.js
node --test tests/srs.test.mjs
```

## 學習進度備份與還原

進度預設儲存於瀏覽器 `localStorage`（key: `lingoflow_state_v1`）。請於「錯題本與備份」頁面使用 **匯出 JSON 備份** 與 **匯入 JSON 還原**；匯入前會自動驗證 schema 版本與卡片欄位，驗證失敗時不會覆蓋現有進度。

## 限制說明

- Web Speech API 的語音清單與語音辨識支援度視瀏覽器與作業系統而異。
- 所有進度皆存於本機裝置，清除瀏覽器資料前請先匯出備份。
