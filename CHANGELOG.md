# Changelog / 更新日誌

本項目遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 約定。

## [Unreleased]

### Added
- **網頁端學習與交互旗艦體驗**：
  - **2 分鐘可選自適應詞彙量定級小測（#22）**：跨 A1–C2 共 18 詞漸進評估，估算詞彙量與推薦起點等級，支援一鍵設為學習起點並生成 1080×1350 黑金定級分享海報 PNG。
  - **90 天星光學習熱力圖 & PWA CEFR 分級離線包下載器**：「我的」頁新增 91 天星光學習日曆（含活躍天數與最長連勝），以及按 A1–C2 一鍵預快取詞條與音訊的離線包管理器（帶進度條、取消與存儲用量估算）。
  - **拼寫容錯模糊搜尋 & 圖鑑狀態篩選**：引入有界 Damerau-Levenshtein 拼寫容錯兜底（如搜 `enviroment` 命中 `environment`）；圖鑑頁支援「未學 / 學習中 / 已掌握 / 收藏 / 錯詞本」全狀態篩選，並支援從首頁或圖鑑一鍵開啟「錯詞本突擊複習」。
  - **詞卡手動「標熟 / 早就認識」 & 練習快刪（#63）**：詞卡詳情頁支援一鍵標熟（僅排除手動標熟詞，保留 FSRS 自動達標詞複習）與動態 `<title>`；練習頁新增「回刪一詞（`Ctrl/Alt+Backspace`）」「清空重打（`Esc`）」及快捷鍵提示欄。
  - **原生 IndexedDB 無感持久化 + FSRS `revlog`**：將全量進度異步鏡像至零相依 IndexedDB（`localStorage` 撞配額時無縫兜底，同步記錄首次作答 `revlog`），同時預設關閉首次點擊環境聲偷跑（省約 2 MB 流量）、移除移動端高開銷 `<feTurbulence>` 濾鏡並補齊 `192×192` PWA 圖標。
  - **拼寫字元級 Diff 勘誤對比（#64）**：學習與練習模式答錯/看答案時逐字元紅綠對比拼寫差異。
  - **靈活學習節奏（#65）**：今日頁支援「只學新詞 / 只複習 / 混合旅程」，設定頁支援 1–100 自訂每日新詞量，待複習計數每 60 秒及切回前臺自動重新整理。
  - **後臺「磨耳朵連播」與原生 Media Session API（#81）**：圖鑑頁新增按當前篩選列表連播模式，基於單 `HTMLAudioElement` `ended` 事件無感銜接，支援桌面/鎖屏媒體控制且最小化不中斷。
  - **詞卡知識圖譜速查**：詳情頁例句支援即點即查 Popover（內置詞形還原與發音預覽），近義詞/反義詞命中詞庫後直接可跳轉。
  - **3D 星圖搜尋候選浮層（#69）**：星圖模式下搜尋詞條實時展示前 5 個匹配詞與聚焦跳轉。
  - **匯出 Anki CSV**：在「我的」頁面支援一鍵將已學與收藏詞條匯出為帶標籤的 Anki CSV 檔案。
  - **Playwright E2E 冒煙測試套件**：新增 `e2e/smoke.spec.mjs` 與 `npm run test:e2e`，覆蓋桌面與 `375×812` 移動端全部 6 條核心路徑。
- **CI/CD & 治理**：
  - 在 `.github/workflows/check.yml` 中新增 Python 腳本單元測試（`test_package_public.py`）。
  - 新增 `.github/workflows/pages.yml`（支援手動觸發部署到 GitHub Pages）。
  - 新增 `.github/dependabot.yml`（每週檢查 `npm` 與 `github-actions` 相依更新）。
  - 將 `.github/ISSUE_TEMPLATE/` 升級為結構化 YAML Issue Forms（`bug_report.yml`、`content_fix.yml`、`feature_request.yml`、`config.yml`），自動打標並引導至 Discussions 與安全報告通道。
- **社區與開源文檔**：
  - 新增 `CODE_OF_CONDUCT.md`（Contributor Covenant 2.1）、`CITATION.cff` 與 `CHANGELOG.md`。
  - 在 `README.md` 與 `README.en.md` 中新增頂部狀態徽章、社區生態展示與本機執行排障提示。
  - 在 `package.json` 中新增 `format:check` 與 `test:py` 腳本，並將 `pack:public` 預設輸出路徑改為通用的 `../word-atlas-public`。
  - 在 `docs/deployment.md` 中補充扁平 Nginx 快取規則、`VITE_ATLAS_BASE_URL` 遠程 CDN 媒體分離、連接埠 `5188` 衝突排障與 IPv6/本地迴環安全說明。

### Changed
- **音訊生成管線遷移與加固**：
  - 將 `scripts/atlas/gen_word_audio.py` 與 `gen_sentence_audio.py` 預設聲線從即將於 2026 年 12 月 31 日退役的 ElevenLabs `Alice`/`Sarah` 遷移至官方替代聲線 `Alicia`（UK）與 `Talia`（US），並支援 `ELEVENLABS_VOICE_UK` / `ELEVENLABS_VOICE_US` 環境變量與 `--voice-uk` / `--voice-us` 命令行參數覆蓋。
  - 為 `credits_left` 添加重試與容錯處理，避免瞬時網路抖動中斷整批合成任務。
  - 修復 `gen_sentence_audio.py` 多線程訪問和修改 `alive` 帳號列表的競態問題。
- **授權與文檔完善**：
  - 在 `CONTENT_LICENSE.md` 明確 `public/sfx/` 同樣遵循 CC BY 4.0 許可，並補充新舊聲線來源說明。
  - 在 `docs/dataset.md` 補充 `media` 位標記 `16` 及 `public/atlas/audio/ex2/<id>.mp3` 文檔。
  - 修復 `README.en.md` 音訊樣本連結，指向可直接播放的線上地址。
- **儲存庫瘦身**：清理 `docs/assets/` 中 7 個未被任何文檔或頁面引用的冗餘媒體檔案，減少約 21.85 MiB（22.91 MB）體積。

### Fixed
- 修復練習模式輸入與鍵盤交互、拼寫雙拼容錯、跳過與正確率統計問題（#60）。
- 修復日期/星期詞卡插畫映射問題（#59）、拼寫輸入溢出（#80）與播放發音後焦點丟失（#79）。
- 修復測驗選項洗牌種子偏差（#82）、干擾項詞義匹配（#12）、聽寫重播按鈕（#10）與練習詞池篩選（#14）。
- 支援搜尋詞條全部中文義項而非僅首義項（#40），並按詞形變化匹配例句詞頭。
- 修復 UI 音效淡出截斷、跨標籤頁本機儲存覆蓋、配額重試（#13）、備份版本驗證（#15）、會話驗證（#11）及分享卡學習計數問題。
- 加固 `scripts/package_public.py` 輸出目錄保護機制並補充單元測試（#18），並將白名單擴展至新增社區治理檔案。

## [1.0.0]

### Added
- 開源初版發佈：7,298 個 CEFR A1–C2 雅思詞條、14,596 條原創雙語例句、7,298 幅 512px WebP 插畫與 22,905 段英美/例句音訊。
- 基於 React 19、TypeScript、Vite、ts-fsrs 與 WebGL2 詞彙星圖的本地優先學習應用（無帳號、無追蹤、支援離線快取與 JSON 備份匯出）。
- 完整開放資料匯出（`data/word-atlas.json`、`data/word-atlas.csv`）、資料驗證腳本（`scripts/check-atlas.mjs`）與內容生成流水線（`scripts/atlas/`）。
