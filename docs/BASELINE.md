# LingoFlow Baseline 記錄（Stage B1）

- **Repo**：`matthewsit/lingoflow`（公開）
- **技術棧**：原生 HTML / CSS / JS PWA（無框架、無 build、無 `package.json`），託管於 GitHub Pages
- **部署網址**：`https://matthewsit.github.io/lingoflow/`
- **運行方法**：以任何靜態 HTTP 伺服器提供根目錄（如 `npx serve .` 或 `python3 -m http.server 8000`）
- **驗證指令**：
  - `node scripts/validate-curriculum.mjs data/curriculum.js`
  - `node --test tests/srs.test.mjs`
- **安全性狀態**：
  - GitHub Secret Scanning / Push Protection：`enabled`
  - Stage A1 已修復匯入 schema 嚴格驗證、`speechLang` BCP-47 白名單、全 `innerHTML` 跳脫、2 MB 上限、匯入前確認與還原備份、損壞 `localStorage` 回復、`streak` 計算。
- **待用戶決定項目**：
  1. **LICENSE**：目前無授權檔（預設保留所有權利）。若要開源建議選 `MIT`；若只作個人公開展示可維持無 LICENSE。
  2. **Branch protection**：建議於 GitHub Settings → Branches 為 `main` 啟用 `Require status checks to pass before merging`（選擇 `validate-and-test`）。
  3. **Web Speech API**：不同瀏覽器語音清單差異明顯（詳見 `README.md`），離線時語音辨識需要連線。
