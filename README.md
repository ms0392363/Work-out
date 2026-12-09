# 金剛熊康復 × 實證科學 5日居家 PPLUL 訓練系統（Web + iPhone PWA）

免 `.bat`、免安裝原生 App Store 開發環境，同一份靜態網站即可於 **電腦瀏覽器** 與 **iPhone 主畫面獨立 App（PWA）** 無縫使用。

## 特色功能
- **免 `.bat` 直接上線**：部署至 GitHub Pages（HTTPS）後，電腦與 iPhone 開啟同一網址即可完整使用，YouTube 動作教學 100% 內嵌播放（無 Error 153）。
- **iPhone App 專屬優化（PWA）**：
  - 專屬 App 圖示（180/192/512px）與全螢幕深色狀態列。
  - Safe Area 安全區適配（相容動態島／瀏海與底部手勢條）＋ 底部 5 大常用分頁拇指導覽列。
  - 修正 iOS Safari 計時器音效解鎖與背景切分頁精準倒數（休息計時器、拳擊 HIIT、4–6 秒呼吸節拍器）。
  - 訓練計時啟動時自動開啟螢幕防休眠（Wake Lock）。
  - 支援 Service Worker 離線快取（無網路時仍可查看課表、計時與記錄）。
  - 訓練紀錄支援 iOS 原生「手機一鍵分享紀錄」與 JSON 備份匯出入。

## 3 步驟部署到 GitHub Pages（免費）

1. 登入 [GitHub](https://github.com/new) 建立一個新的 **Public** 空白倉庫（例如命名為 `workout-pplul`，**不要**勾選 Add README / .gitignore）。
2. 在本專案資料夾開啟終端機（或直接把倉庫網址貼給 Antigravity Agent 幫您推上去），執行：
   ```powershell
   git remote add origin https://github.com/<你的GitHub帳號>/workout-pplul.git
   git push -u origin main
   ```
3. 回到 GitHub 該倉庫頁面 → **Settings** → 左側 **Pages** → Source 選 **Deploy from a branch** → Branch 選 **`main`**、資料夾選 **`/ (root)`** → 點 **Save**。
   等待約 1–2 分鐘後，即可取得專屬網址：`https://<你的GitHub帳號>.github.io/workout-pplul/`

## 在 iPhone 安裝成獨立 App（加入主畫面）
1. 用 iPhone **Safari** 打開上述 GitHub Pages 網址。
2. 點擊底部工具列的 **「分享」**（方框向上箭頭）。
3. 往下滑選擇 **「加入主畫面」** → 點右上角 **「新增」**。
4. 之後直接點擊桌面「居家PPLUL」圖示即可全螢幕開啟！

## 日後更新課表如何同步？
只要請 Antigravity 修改 `data.js` 或網頁後執行：
```powershell
git add .
git commit -m "更新課表"
git push
```
電腦網站與 iPhone App 會在重新開啟後自動拉取最新版本。
