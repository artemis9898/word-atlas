# 內容生成流程 / Content pipeline

所有腳本在 `scripts/atlas/`，憑證只從環境變量或儲存庫外目錄讀取（見 [SECURITY.md](../SECURITY.md)）。中間產物寫入被 Git 忽略的 `.local/forge/`，可斷點續跑。

1. **詞頭**：`.local/forge/headwords.json`，每項 `{hid, word, raw}`。`raw` 是可選的義項提示，只用於判斷哪些義項重要，不會被複制進輸出。
2. **詞條文字** `gen_text.py`：每批 10 個詞，按 [`gen_text.py`](../scripts/atlas/gen_text.py) 中的編寫規範（準確優先、原創、兩類例句、不編造詞源、安全中立）生成 JSON。
3. **插畫** `gen_images.py`：每個詞條自帶一個場景描述 `scene`，與統一畫風提示詞組合後生成 1024px 圖片，壓縮為 768px WebP 母版。按學習路線順序生成。
4. **發音** `gen_word_audio.py`：使用 ElevenLabs 合成英美詞頭發音。預設聲線為官方 Infinity 聲線 **Alicia**（英音，`BFd5oBc2DDna33pSi4Gf`）與 **Talia**（美音，`OZ0L6eISlOejga3XjDFt`），用於替代將於 2026 年 12 月 31 日退役的初始聲線 **Alice** 與 **Sarah**。支援通過環境變量 `ELEVENLABS_VOICE_UK` / `ELEVENLABS_VOICE_US` 或命令行參數 `--voice-uk` / `--voice-us` 覆蓋聲線 ID。
5. **例句朗讀** `gen_sentence_audio.py`：按學習路線順序合成例句朗讀，預設 `--example 0` 生成 `ex[0]`（寫入 `ex/`，英音），傳 `--example 1` 生成 `ex[1]`（寫入 `ex2/`，美音）。同樣支援 `ELEVENLABS_VOICE_UK` / `ELEVENLABS_VOICE_US` 及 `--voice-uk` / `--voice-us`。
6. **編譯** `build_atlas.py`：清洗欄位、排序、切塊，生成 `public/atlas/` 與 `data/`。
7. **驗證** `npm run check:atlas`：結構、順序、引用與媒體檔案存在性。

```bash
export SUB2_BASE_URL=... SUB2_API_KEY=... ELEVENLABS_API_KEY=...
# 可選：自訂 ElevenLabs 聲線 ID
# export ELEVENLABS_VOICE_UK=BFd5oBc2DDna33pSi4Gf ELEVENLABS_VOICE_US=OZ0L6eISlOejga3XjDFt
python3 scripts/atlas/gen_text.py --workers 8
python3 scripts/atlas/gen_images.py --workers 8 --follow
python3 scripts/atlas/gen_word_audio.py
python3 scripts/atlas/gen_sentence_audio.py --follow
python3 scripts/atlas/gen_sentence_audio.py --example 1
python3 scripts/atlas/build_atlas.py
npm run check:atlas
```

`SUB2_BASE_URL` 指向任意 OpenAI 兼容的介面。

## 品質邊界

自動驗證覆蓋結構、欄位、順序和檔案，不覆蓋語義正確性。插畫和例句沒有逐條人工審校；發現問題請提 Issue 或 PR。
