
<div align="center">

<a href="https://0xlei.tech/words/"><img src="docs/assets/cover-v2.jpg" alt="詞光 Word Atlas — 一詞一畫，點亮雅思" width="100%"></a>

# 詞光 · Word Atlas（繁體中文版）

**把單字變成畫面，讓複習有跡可循。**

7,298 個雅思詞條 · 原創插畫 · 英美發音 · FSRS 間隔複習

[**立即體驗 ↗**](https://0xlei.tech/words/)　 /　 [48 秒介紹](docs/assets/launch.mp4)　 /　 [下載詞庫](data/)　 /　 [繁體中文（簡介）](README.zh-TW.md)　 /　 [English](README.en.md)　 /　 [日本語](README.ja.md)　 /　 [한국어](README.ko.md)

[![CI](https://img.shields.io/github/actions/workflow/status/artemis9898/word-atlas/check.yml?branch=main&label=CI&style=flat-square)](https://github.com/artemis9898/word-atlas/actions/workflows/check.yml)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-17283B?style=flat-square)](LICENSE)
[![Dataset: CC BY 4.0](https://img.shields.io/badge/Dataset-CC_BY_4.0-AD5038?style=flat-square)](CONTENT_LICENSE.md)
[![Upstream](https://img.shields.io/badge/Upstream-designfuchen%2Fword--atlas-4B6382?style=flat-square&logo=github)](https://github.com/designfuchen/word-atlas)

<br>

**詞光 iOS 原生 App 已上架 App Store**：3D Metal 詞光星圖 · 7,298 詞一詞一畫 · 原版書與 AI 雅思口說寫作 · 支援匯入網頁版進度<br>[App Store 免費下載](https://apps.apple.com/app/id6827459612)　/　[**領取 3 天 Pro 官方體驗碼 `WORDATLAS3`**](https://apps.apple.com/redeem?ctx=offercodes&id=6827459612&code=WORDATLAS3)　/　[簡體中文](https://api.billswise.cn/app/)　/　[繁體中文](https://api.billswise.cn/app/tw/)　/　[English](https://api.billswise.cn/app/en/)　/　[日本語](https://api.billswise.cn/app/ja/)　/　[한국어](https://api.billswise.cn/app/ko/)　/　[澳洲專頁](https://api.billswise.cn/app/au/)
- **澳洲專項直達**：[澳洲雅思 7/8 炸專頁](https://api.billswise.cn/app/au/) · [澳洲 PTE 7/8 炸高頻搭配專頁](https://api.billswise.cn/app/au/pte/) · [雪梨/墨爾本澳洲八大留學生專頁](https://api.billswise.cn/app/au/sydney-melbourne-ielts/)
- **加/英/美高分備考**：[Canada Express Entry CLB 9](https://api.billswise.cn/app/en/canada-express-entry-ielts/) · [UK Russell Group IELTS](https://api.billswise.cn/app/en/uk-universities-ielts-oet/) · [US TOEFL / Grad Vocab](https://api.billswise.cn/app/en/usa-toefl-gre-grad-vocab/)

[![關注 @yangleiocx3](https://img.shields.io/badge/%E9%97%9C%E6%B3%A8%E6%88%91-@yangleiocx3-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/yangleiocx3)

</div>

---

詞光是一款以插畫和語境為核心的雅思背詞應用。看畫面理解詞義，聽發音建立聯繫，再用主動回憶和間隔複習鞏固記憶。無需帳號，學習進度儲存在自己的裝置上。

> **繁體中文 Fork 說明**：本儲存庫衍生自 [`designfuchen/word-atlas`](https://github.com/designfuchen/word-atlas)，已將前端介面（`lang="zh-TW"` 與繁體字體優先配置）、7,298 個詞條與 14,596 句例句資料集、建置腳本、測試與說明文件全面轉換為繁體中文（含台灣常用詞彙與多音字校對）。原始開源程式碼與資料集分別遵循下方的 MIT / CC BY 4.0 授權；上游線上展示網站獨立迭代，功能與語言版本可能與本儲存庫不同。

[產品預覽](#產品預覽) · [學習方式](#學習方式) · [本機執行](#本機執行) · [開放資料](#開放資料) · [社群生態](#社群生態) · [參與貢獻](#參與貢獻)

## 產品預覽

### 一本可以聽、可以練的單字圖鑑

<img src="docs/assets/atlas-desktop.jpg" alt="開源版桌面圖鑑：插畫詞卡和詞彙瀏覽" width="100%">

<table>
<tr>
<td width="50%"><img src="docs/assets/today-mobile.jpg" alt="手機版今日學習頁" width="100%"></td>
<td width="50%"><img src="docs/assets/word-mobile.jpg" alt="手機版詞卡，展示插畫、英美發音與例句" width="100%"></td>
</tr>
<tr><td align="center">每日計畫，把注意力放在今天</td><td align="center">插畫、詞義、發音，在一張詞卡裡</td></tr>
</table>

<sub>以上為儲存庫開源版的實際介面。頁首為品牌概念插畫。</sub>

### 學過的詞，匯成自己的星圖

<img src="docs/assets/galaxy.jpg" alt="詞彙星圖介面：按話題組織單字，展示學習進度" width="100%">

19 個話題組成詞彙星圖。拖曳旋轉、滾動縮放，點擊星星打開詞卡；學習狀態用不同亮度呈現。採用 WebGL2 渲染，不支援的裝置提供降級顯示。

<details>
<summary><b>看 48 秒宣傳片</b></summary>

<a href="docs/assets/launch.mp4"><img src="docs/assets/launch-preview.webp" alt="點擊觀看詞光宣傳片" width="100%"></a>

[播放完整影片（含聲音）](docs/assets/launch.mp4)

</details>

## 學習方式

| 環節 | 你會做什麼 |
| :--- | :--- |
| **看見** | 每個詞配一幅插畫、中英釋義、兩條原創例句，以及搭配、詞族和用法提示。 |
| **聽見** | 切換英音、美音，聽日常例句朗讀；部分詞條另含第二條例句錄音。 |
| **想起** | 看義選詞、看圖補句、聽音辨詞、拼寫，逐步練習主動回憶。 |
| **複習** | FSRS 根據學習記錄安排複習，目標記憶率可調。只有首次作答計入正確率。 |
| **累積** | 星圖展示學習進度；打字練習獨立統計；支援匯出和恢復本機進度。 |

**本機優先。** 無需註冊；看過的詞條與媒體可快取供離線使用。更換裝置前，請先匯出進度備份。

<details>
<summary><b>聽發音、例句與環境音樣本</b></summary>

拿 *abandon* 舉例，點開就能聽（線上播放）：

| | |
|---|---|
| 🇬🇧 英音 | [abandon /əˈbændən/](https://0xlei.tech/words/atlas/audio/uk/abandon.mp3) |
| 🇺🇸 美音 | [abandon /əˈbændən/](https://0xlei.tech/words/atlas/audio/us/abandon.mp3) |
| 📖 例句朗讀 | [We had to abandon our car in the snow.](https://0xlei.tech/words/atlas/audio/ex/abandon.mp3) |

全部 7,298 個詞都有英音、美音和例句朗讀，還有 1,011 個重點詞的第二條例句也配了朗讀。

### 環境音與互動音效

| | |
|---|---|
| 🎙 **開屏配音** | [「歡迎打開雅思大門」](https://0xlei.tech/words/sfx/splash-voice.mp3)：星塵匯聚成「詞光」，大門打開 |
| 🌌 **星圖配音** | [「這是你的詞彙星圖。每學會一個詞，就點亮一顆星。」](https://0xlei.tech/words/sfx/voice-galaxy-hello.mp3) |
| 🎵 **星空音樂** | [一段可無縫循環的原創配樂](https://0xlei.tech/words/sfx/amb-stars.mp3)，陪你專注背詞 |
| 🌧 **6 段環境音** | [雨天圖書館](https://0xlei.tech/words/sfx/amb-rain.mp3) · [清晨海岸](https://0xlei.tech/words/sfx/amb-sea.mp3) · [林間早晨](https://0xlei.tech/words/sfx/amb-forest.mp3) · [夜晚壁爐](https://0xlei.tech/words/sfx/amb-fire.mp3) · [遠航船艙](https://0xlei.tech/words/sfx/amb-voyage.mp3) · [安靜咖啡館](https://0xlei.tech/words/sfx/amb-cafe.mp3) |
| ✨ **介面音效** | 答對、答錯、翻卡、打字、連勝、點亮星星……每個操作都有自己的聲音；讀單字時背景音會自動壓低 |

全部素材都在儲存庫裡：插畫在 `public/atlas/img/`，詞條錄音在 `public/atlas/audio/`，介面音效與環境音在 `public/sfx/`，均按 [CC BY 4.0](CONTENT_LICENSE.md) 開放。

</details>

## 本機執行

需要 **Node.js 20+** 和 npm。儲存庫含完整圖片與錄音，首次下載可能較久。

```bash
git clone --depth 1 https://github.com/artemis9898/word-atlas.git
cd word-atlas
npm ci
npm run dev
```

打開 **http://localhost:5188**。

```bash
npm test             # 前端單元測試
npm run test:py      # Python 打包腳本單元測試
npm run check:atlas  # 詞庫結構與媒體驗證
npm run build        # 建置到 dist/
npm run test:e2e     # Playwright 端對端測試（需先建置或會自動建置）
```

子路徑部署：`ATLAS_BASE=/words/ npm run build`。完整說明見 [部署文件](docs/deployment.md)。

> **本機執行提示**：
> - **連接埠 `5188` 被佔用**：專案啟用了 `strictPort: true`，可先釋放 5188 連接埠，或臨時改連接埠啟動：`npx vite --port 5189`。
> - **IPv6 / 網路監聽**：純 IPv6 環境可使用 `npx vite --host ::`；若目錄中含 `.local/` 私有素材，建議使用 `npx vite --host 127.0.0.1` 僅限本機存取。

**技術棧**：React 19 · TypeScript · Vite · ts-fsrs · WebGL2

## 開放資料

不僅可以直接使用應用程式，也可以把詞庫用於自己的學習工具、Anki 牌組或研究專案。

| 資源 | 開源版內容 | 入口 |
| :--- | :--- | :--- |
| 詞條 | **7,298** 條，CEFR A1–C2、19 個話題 | [JSON](data/word-atlas.json) · [CSV](data/word-atlas.csv) |
| 例句 | **14,596** 條，日常與雅思語境，附中文翻譯 | [欄位說明](docs/dataset.md) |
| 插畫 | **7,298** 幅，512 px WebP，另有縮圖 | [圖片目錄](public/atlas/img/) |
| 錄音 | **22,905** 段，英音、美音與例句朗讀 | [音訊目錄](public/atlas/audio/) |

```python
import json
from pathlib import Path

words = json.loads(Path("data/word-atlas.json").read_text(encoding="utf-8"))
b2_environment = [w for w in words if w["cefr"] == "B2" and w["topic"] == "environment"]
```

<details>
<summary><b>檢視一條詞條的資料結構</b></summary>

```json
{
  "id": "principle",
  "w": "principle",
  "uk": "/ˈprɪnsəpəl/",
  "us": "/ˈprɪnsəpəl/",
  "senses": [{ "pos": "n.", "zh": "原則；行為準則", "en": "A belief or rule that guides decisions and behaviour." }],
  "ex": [
    { "en": "I refused the extra money as a matter of principle.", "zh": "出於原則，我拒絕了那筆額外的錢。" },
    { "en": "The principle of equal opportunity should guide policies designed to improve access to higher education.", "zh": "…" }
  ],
  "col": ["in principle｜原則上", "basic principle｜基本原則"],
  "fam": ["principled (adj.)"],
  "tip": "principle 是原則；principal 是校長、主要的。",
  "cefr": "B2",
  "topic": "thinking"
}
```

</details>

### 內容來源與侷限

釋義、例句、插畫和錄音為本專案生成：文字與插畫使用生成式 AI，語音使用 ElevenLabs。內容經過自動結構與一致性驗證，**尚未逐條人工審校**，可能出現釋義、例句、插畫或發音錯誤。它不是官方雅思詞表，也不承諾提分。

[內容生成流程](docs/pipeline.md) · [記憶模型](docs/learning-model.md) · [生成腳本](scripts/atlas/)

## 社群生態

基於詞光程式碼或開源詞庫衍生的社群專案：

| 專案 | 簡介 | 連結 |
| :--- | :--- | :--- |
| **英語星空** | 面向人教版國中英語學習者的詞彙學習站 | [GitHub](https://github.com/wenchester8-droid/english-starry-sky) · [線上瀏覽 ↗](https://gjenglish.com) |
| **Word Atlas Russian Edition** | 面向俄語學習者的社群衍生適配版 | [GitHub](https://github.com/ivkiwi/word-atlas) |

歡迎在上游 [GitHub Discussions](https://github.com/designfuchen/word-atlas/discussions) 分享你基於詞光製作的衍生應用、詞庫或工具。

## 參與貢獻

發現問題時，請附上**詞條 ID、重現步驟和預期結果**。內容勘誤如有詞典或其他可靠依據，也請一併提供。

- [報告問題](https://github.com/artemis9898/word-atlas/issues/new/choose)：詞條勘誤、介面問題或功能建議。
- [上游社群討論](https://github.com/designfuchen/word-atlas/discussions)：使用問答、部署交流與衍生專案展示。
- [貢獻指南](CONTRIBUTING.md) · [行為準則](CODE_OF_CONDUCT.md) · [更新日誌](CHANGELOG.md) · [安全政策](SECURITY.md)

## 授權

| 範圍 | 許可 |
| :--- | :--- |
| 應用程式碼 | [MIT](LICENSE) |
| 詞庫文字、插畫、詞條錄音與介面音效（`public/sfx/`） | [CC BY 4.0](CONTENT_LICENSE.md)，署名 Word Atlas contributors（詞光） |
| 第三方相依套件與字體 | 遵循各自許可，詳見相應檔案 |

學術或課程材料引用請參見 [CITATION.cff](CITATION.cff)。

---

原作者為 [@designfuchen](https://github.com/designfuchen)，產品進展與製作過程見 [X · @yangleiocx3](https://x.com/yangleiocx3)；本繁體中文版由 [@artemis9898](https://github.com/artemis9898) 維護。

如果詞光對你有用，歡迎 Star，或把它分享給正在學英語的朋友。

- **澳洲在職高分專頁**：[澳洲護士 AHPRA / 會計 CPA / 工程 EA 職業評估雅思與 PTE 專頁](https://api.billswise.cn/app/au/nursing-accounting-engineering-ielts/) · [PTE Reading FIB 搭配](https://api.billswise.cn/app/en/pte-reading-fill-in-the-blanks/) · [IELTS Writing Task 2](https://api.billswise.cn/app/en/ielts-writing-task-2-vocabulary/)

- **開發者官方認證主頁**：[Google Search Profile (@yangleiocx3)](https://profile.google/@yangleiocx3)
