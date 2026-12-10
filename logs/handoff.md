# 跨裝置交接紀錄（Handoff Log）

- **最後更新時間**：2026-12-09
- **本次完成項目**：
  1. **全面移除 `.bat` 與本機伺服器依賴**：已移除 `啟動健身網站.bat` 與 `server.ps1`，改為 **Web + iPhone PWA（Progressive Web App）＋ GitHub Pages** 雙端架構。
  2. **PWA 與 iPhone App 專屬升級**：
     - 建立 `manifest.webmanifest`、專屬深色圖示組（`icons/apple-touch-icon.png`、`icon-192.png`、`icon-512.png`、`icon-maskable-512.png`、`favicon.svg`）與離線快取 `sw.js`（Network-First 自動同步更新）。
     - 升級 `index.html`、`styles.css`、`app.js`：加入 iOS 全螢幕與 Safe Area 安全區適配、行動版底部 5 鍵導覽列、防 iOS 輸入框自動放大（16px）、iOS Safari `AudioContext` 音效解鎖、螢幕防休眠（Screen Wake Lock）、背景不掉秒的真實時間倒數計時器（組間休息與拳擊 HIIT）、行動版收合膠囊計時器、iPhone 原生分享按鈕（`navigator.share`），以及若以 `file://` 直接開啟時的免 Error 153 影片預覽卡降級模式。
  3. **Git 與 GitHub Pages 準備就緒**：
     - 已建立 `.gitignore`（排除 `logs/`、`GEMINI.md`、`.agents/` 確保私人紀錄不外洩）、`.nojekyll` 與 `README.md`，並完成本機 Git `main` 分支初始提交。
- **待接續／追蹤事項**：
  - 等待使用者建立 GitHub 公開倉庫並提供網址（或自行 `git remote add origin` + `git push -u origin main`）以正式上線 GitHub Pages，接著於 iPhone Safari「加入主畫面」即可啟用。
  - 尚未有正式訓練重量數據寫入 `logs/workout-history.md`，下次使用者回報當日訓練數據時直接依範本建立並追加紀錄。
