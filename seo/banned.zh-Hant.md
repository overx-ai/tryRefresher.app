# Anti-slop: 繁體中文 (zh-Hant, Taiwan), loaded with banned.md for `--lang zh-Hant`

The site says 你, like the app. Taiwan vocabulary only. Typography: full-width ，。、：「」（）, half-width digits; no spaces between CJK words, one half-width space between CJK and Latin or digits (「Apple Watch 上」「5.5 次」), as the app and `chrome.ts` do. No em dashes, no en dash as a sentence dash. App terms come from `Localizable.xcstrings` (zh-Hant) and `Scripts/l10n/glossary/zh-Hant.json` in the app repo.
Add one line per new pattern. Editors: remove or rewrite; never just soften.

## Pass 1: 誇大用語
- 革命性、顛覆、極致、終極、最強、神器、必備、天花板、黑科技
- 一鍵、秒懂、輕鬆搞定、零門檻、無縫（as filler）
- 賦能、打造（stacked）、助力、致力於、全方位、一站式
- 解鎖（figurative: 解鎖你的潛能）, fine only for the app's literal gate

## Pass 1: 身心靈套話
- 紓壓、療癒、放鬆身心、身心平衡、找回自己、內在平靜、零壓力、好眠（as a promise）
- 正念生活、每天練習、每日功課（= daily practice）
- 引導式、帶領你、教練、私人教練（= guided / coach）; the app's 語音引導 label is avoided on the site, say 語音
- 旅程、呼吸之旅（= journey）
- 免設定、幾秒就能開始、立即上手（zero-ceremony claims）
- 無追蹤（say 無廣告、無廣告 SDK、免帳號）; 免註冊 too, since there is an optional email opt-in

## Pass 1: 醫療與因果用語（app `audit_medical_claims.py`）
- 治療、治癒、治好、根治、療效、臨床證實、診斷、療法、藥物、醫療、憂鬱症
- 提升、改善、提高、增加、增強、優化 within ~40 characters of 心率變異 or HRV

## Pass 2: 中國大陸用語與翻譯腔
- 視頻→影片、軟件→軟體、用戶→使用者、信息→資訊、屏幕→螢幕、默認→預設、質量→品質、激活→啟用、支持→支援
- 「你的」 on every noun; drop it where context already says whose
- 「進行一個〜」「做一個〜的動作」
- 「被」 passives that English forced (被記錄 → 會記錄)
- 「讓你能夠」「使你可以」 → 「可以」
- 「不是 X，而是 Y」 as a rhythm device
- English list order with 和 before every last item; prefer 、 and one 與 or 和

## 寫 /zh-hant/xiezhenshi-huxi 時發現（2026-12-02）
- 台灣來源把 App 的語音提示叫「引導」（磬聲與鼓聲的引導）：改寫成「提示」，不要沿用「引導」
- 「共振頻率」可以用；來源裡的「共振呼吸頻率」「治療師」在 supports 文字中要改寫，因為來源清單也會公開
- 「免費」之後，下一句就要接節奏滑桿的限制，中間不能插別的句子
