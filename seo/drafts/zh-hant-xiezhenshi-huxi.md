---
slug: zh-hant/xiezhenshi-huxi
final_url: https://tryrefresher.app/zh-hant/xiezhenshi-huxi
judge: "88 PASS (2026-12-02, fresh subagent; fixes applied)"
keyword: 諧振式呼吸
locale: zh-hant
lang_tag: zh-Hant-TW
intent: how-to / definition (informational; the /zh-hant home keeps the app query and already carries 共振呼吸 in its title)
keyword_choice: "Taiwan uses two names for coherent breathing: 諧振式呼吸 and 共振呼吸. Google zh-TW autocomplete on 2026-12-02 (suggestqueries, hl=zh-TW, gl=tw) returns four refinements for 諧振式呼吸 (諧振式呼吸好處, 諧振式呼吸app, 諧振式呼吸法, 楊定一 諧振式呼吸) and only two spelling variants for 共振呼吸 (共振呼吸法, 共振式呼吸). The Google TW SERP for 諧振式呼吸 is a full informational page: the 康健雜誌 column by 楊定一, 風潮 / 《重生》 audio, tabn.org, pixier, three practice videos (康健雜誌, 長庚生技) and related searches 諧振式呼吸app / 好處 / mp3. So 諧振式呼吸 is the term Taiwanese searchers type for the method. 共振呼吸 is the app's own name (Localizable.xcstrings technique_coherent_name) and is already in the /zh-hant home title, so targeting it here would put the article against the home. The other name appears once in the answer block, where both searchers land, and once as the UI label in HowTo step 1."
serp_format: "Google zh-TW (hl=zh-TW, gl=tw), captured 2026-12-02 in Chrome: videos (CGB長庚生技 吳長泰 示範, 康健雜誌 '諧振式呼吸：1分鐘6次到5次', Corey Yoga); 康健雜誌 楊定一專欄 '諧振式呼吸很簡單' (2024-05-01); 風潮 21days 《重生》 諧振式呼吸 一分鐘五次 (paid audio); squaregood.com.tw (楊定一 book summary, causal claims); pixier.com 諧振式呼吸法 (0.1 Hz, 5:5 or 5.5:5.5); tabn.org 呼吸訓練 article; Facebook 康健雜誌 video post; firstory podcast; short videos (AHO學院, 原真學學 '諧振式呼吸又稱共振式'). Related: 諧振式呼吸app, 諧振式呼吸好處, 諧振式呼吸mp3. No People Also Ask block. Short magazine columns and practice audio/video dominate; no page explains why 5.5 appears next to 6 or how to hold the pace without counting."
angle: "The Taiwan method is 楊定一's: 1 分鐘 4～7 次, start at 6 (5 s in, 5 s out), and he paces it with 磬聲 / 鼓聲 in 《重生》. Explain where 5.5 comes from (Lehrer & Gevirtz 2014), show that tabn.org's biofeedback protocol tests 4.5 to 6.5 per minute so neither number is universal, give the exact in-app setting for the 5 s version (pace 5 s, 30 rounds = 5:00, slider gate), and stay honest about what the app measures (heart rate start and end on Apple Watch, HRV only as a 30-day trend)."
author: Yauheni Malashchytski (developer of Refresher)
datePublished: 2026-12-02
sources:
  - url: https://pmc.ncbi.nlm.nih.gov/articles/PMC4104929/
    supports: "Lehrer & Gevirtz 2014, Front. Psychol. 5:756. 'This frequency varied from individual to individual, but was ∼0.1 Hz.' Later research 'refined the average frequency for highest heart rate oscillations to be at about 0.09 Hz, or 5.5 breaths per minute, with breath duration of about 11 s' (Vaschillo et al., 2002). 'We have found that taller people and men ... have lower resonance frequencies.'"
    access_note: "PMC answers bots with a browser check. Read on 2026-12-02 through the publisher page https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2014.00756/full (WebFetch). PMC URL kept, as on the de/es/fr/it/ru pages."
  - url: https://www.commonhealth.com.tw/blog/5898
    supports: "楊定一〈諧振式呼吸很簡單〉，康健雜誌 2024年5月（第304期）：「1分鐘4～7次的呼吸，可以和身心最穩重、最根本的頻率達到共振」「這就是諧振，一種和諧的共振」；「剛開始接觸的朋友，可以從1分鐘6次的練習開始。吸氣5秒，吐氣5秒。」；「練習前，先做幾次長吐氣」；「坐或躺，感覺舒適自在是最重要的」「我們不需要那麼嚴肅去規定自己」；「在《重生》專輯錄製了諧振式呼吸的練習，方便大家跟著磬聲與鼓聲的引導」「磬聲，輕輕細細地吸氣……等鼓聲出來，再慢慢呼氣」。 The column also makes causal claims (副交感神經, 睡得比較沉); only the method is cited."
    access_note: "commonhealth.com.tw returns a Cloudflare 403 to curl and WebFetch, and the Chrome extension has no read permission on the domain. The full column was read on 2026-12-02 in the reprint PDF published by 楊定一's company 長庚生技: https://www.cgb.com.tw/j2j0_ext/public/att/art/doctorArticle/DOC1715305264270.PDF (page footer '康健雜誌2024年5月', byline 楊定一｜真原醫). Google zh-TW maps the title '諧振式呼吸很簡單' to www.commonhealth.com.tw/blog/5898 (exact-title search 2026-12-02; SERP date 2024年5月1日). Swap the page URL to the cgb.com.tw PDF if the judge needs one that opens without a bot check."
  - url: https://tabn.org/hrv-biofeedback-20170115/
    supports: "台灣生理與神經回饋學會（TABN），〈美食當前，不再失控！〉（文／王三瑜，2017-01-15）：「治療師藉由測量個體在不同呼吸次數下(例如：4.5、5、5.5、6、6.5次/分)最佳的心跳變異，找到最佳的共振呼吸頻率」. Opened in Chrome 2026-12-02. The article is about food cravings and makes outcome claims; only the protocol sentence is cited, and the page paraphrases it without 治療師."
product_facts_used:
  note: "Quoted from seo/product.md and seo/experience.md. zh-Hant UI terms from the app's Localizable.xcstrings and Scripts/l10n/glossary/zh-Hant.json: 共振呼吸 (technique_coherent_name), 呼吸節奏 (coherent.breathing_pace), 回合 / 回合數 (common.cycles), 心率追蹤 (settings.heart_rate_tracking), 設定 (tab_settings), 「Apple 健康」, 進階版 (premium), 練習 (session), 心率變異（HRV）, and the sanctioned sentence 對照你有練習的日子 (statistics.hrv_caption). 完成畫面 and 語音 follow src/i18n/home/zh-hant.ts (語音引導 avoided per banned.zh-Hant.md)."
  items:
    - "'Coherent | 5.5 in · 5.5 out | 27 | inhale/exhale, 3–10 s'"
    - "'Box, 4-7-8 and coherent are free from the start and never level-gated.'"
    - "'Rounds: 1 to 200 on all three. Defaults: ... coherent 27 (4:57). Round count is free for everyone.' 11 rounds x 11 s = 2:01 ('大約兩分鐘'); 30 rounds x 10 s = 5:00."
    - "'Coherent pace: 3 to 10 s per phase, 0.5 s steps, one slider drives both. Free for the first 5 qualifying sessions, then Premium. Free users run at 5.5.' Qualifying session = at least 60 s."
    - "'Heart rate before and after a session, with the delta rendered on the completion screen ... Produced from Apple Watch samples; an iPhone alone cannot measure it, and heartRateTrackingEnabled defaults off. Absent data renders as silence, never as a zero.'"
    - "'HRV as a 30-day TREND, not a delta ... Needs an Apple Watch, heartRateTrackingEnabled (defaults off), and ≥2 days of data.'"
    - "'The completion card shows the latest HRV reading from Apple Health with its date ... never a session delta.'"
    - "'The 30-day HRV chart is inside the advanced-statistics gate: free through the 10th qualifying session, then Premium.'"
    - "'Voice guidance that counts each phase, in the user's language, and switchable off entirely'"
    - "watchOS companion app 'runs a session without the phone in range' (never 'standalone')."
    - "'7-day free trial'. No price."
    - "Not written: prices, ratings, inventory counts, causal HRV, per-session HRV number, zero-ceremony install, 'no trackers', 'standalone', 'resets to 5.5', infinite rounds."
experience_quoted:
  - "Coherent. The default is 5.5 s in, 5.5 s out because Lehrer and Gevirtz put the average resonance frequency at about 5.5 breaths a minute, and the slider runs 3 to 10 s in half-second steps because resonance varies by person. The pace is the one phase setting I made adjustable, and it goes Premium after five sessions; the round count never does."
  - "HRV. Apple Watch writes a handful of SDNN samples a day, not a stream, so a before/after HRV number for one session can't be produced honestly. I refused to fake one."
siblings: "None yet: first zh-hant article, so siblings is an empty array."
schema: "TechniqueLayout with the article prop emits Article, FAQPage, HowTo, BreadcrumbList; H1 = query; self-canonical, no hreflang. Needs 'zh-hant' in ArticleLocale (src/site-pages.ts), a zh-hant block in technique-strings.ts and the page registered in src/site-pages.ts."
lengths: "title 27 chars (before any suffix), description 67, answer 130, lede 60, FAQ answers 70 / 104 / 78 / 103 / 85."
---

## Page source (src/pages/zh-hant/xiezhenshi-huxi.astro)
---
import TechniqueLayout from '../../layouts/TechniqueLayout.astro';
---

<TechniqueLayout
  slug="xiezhenshi-huxi"
  locale="zh-hant"
  technique="coherent"
  crumb="諧振式呼吸"
  query="諧振式呼吸"
  title="諧振式呼吸怎麼做：吸吐各 5 秒，與 5.5 秒的由來"
  description="諧振式呼吸：吸氣 5 秒、吐氣 5 秒，一分鐘 6 次，中間不閉氣。一步步說明做法，以及 Refresher 為什麼預設 5.5 秒。"
  lede="吸氣 5 秒，吐氣 5 秒，中間不停。規則一句話就講完了，難的是連續幾分鐘速度都不走樣。另一個問題是，5 秒未必適合每個人。"
  answer="諧振式呼吸是吸氣與吐氣一樣長、中間不閉氣的慢呼吸。入門的步調是吸氣 5 秒、吐氣 5 秒，一分鐘 6 次。在 Refresher 裡，這個呼吸法叫「共振呼吸」，預設每個階段 5.5 秒，可以在 iPhone、iPad 與 Apple Watch 上跟著節拍做。"
  sections={[
    {
      h2: "基本做法：一吸一吐，一樣長",
      paras: [
        "諧振式呼吸只有兩個階段，吸氣和吐氣，兩者一樣長，吸完直接吐。楊定一在 2024 年 5 月號康健雜誌的專欄〈諧振式呼吸很簡單〉寫到，一分鐘 4～7 次的呼吸能達到他所說的諧振，剛接觸的人可以從一分鐘 6 次開始，也就是吸氣 5 秒、吐氣 5 秒。",
        "這樣一次呼吸是 10 秒。姿勢方面，坐著或躺著都可以，他的建議是以舒服為主，不必規定得太嚴格；開始前，先做幾次長長的吐氣。",
      ],
    },
    {
      h2: "5 秒，還是 5.5 秒",
      paras: [
        "5 秒好記，但研究共振頻率的學者得出的數字略有不同。共振頻率指的是一種很慢的呼吸速度，呼吸維持在這個速度時，心率會跟著吸吐同步起伏。",
        "學者 Paul Lehrer 與 Richard Gevirtz 在 2014 年的回顧論文中提到，這個頻率最早量到的是 0.1 Hz 左右，也就是一次呼吸 10 秒，而且因人而異。後來的研究把平均值修正到約 0.09 Hz，換算成一分鐘約 5.5 次，一次呼吸大約 11 秒，平分給吸氣和吐氣，就是各 5.5 秒。他們也觀察到，個子高的人和男性，共振頻率通常比較低。",
        "台灣生理與神經回饋學會介紹心跳變異生理回饋時，也描述了實際的找法：分別用每分鐘 4.5、5、5.5、6、6.5 次呼吸，比較心跳變異，找出每個人自己的共振頻率。所以 5 秒和 5.5 秒都只是起點，未必剛好是你的數字。",
      ],
      aside: [
        "我把預設值定在每個階段 5.5 秒，依據就是這個平均值。也因為它只是平均，我讓呼吸節奏可以在 3 到 10 秒之間調整，每次 0.5 秒。同一個滑桿同時控制吸氣和吐氣，兩者永遠一樣長。",
        "在這個呼吸法裡，節奏是我唯一開放調整的階段設定。沒有閉氣，也沒有不等長的吸吐比例。",
      ],
    },
    {
      h2: "在 Refresher 裡照 5 秒做",
      paras: [
        "Refresher 以回合計算，一個回合就是一次吸氣加一次吐氣。想照入門的 5 秒版本做，把呼吸節奏調到 5 秒，回合數設 30，整段剛好五分鐘。呼吸節奏滑桿在前五次一分鐘以上的練習可以免費調整，之後需要進階版，沒有進階版時固定在 5.5 秒。",
        "不調節奏也可以直接開始。預設是 27 個回合，共 4 分 57 秒。回合數可以設 1 到 200，不需要進階版。時間不多時設 11 回合，大約兩分鐘。",
      ],
    },
    {
      h2: "不用在心裡數秒",
      paras: [
        "用 5 秒的步調做五分鐘，等於在心裡從一數到五，連數六十次。每個階段不知不覺少數一秒，一分鐘就變成 7.5 次。這個呼吸法練的就是速度，數秒這件事，機器比人可靠。",
        "楊定一在《重生》專輯裡用磬聲提示吸氣、鼓聲提示吐氣。Refresher 用的是畫面：吸氣時圖形放大，吐氣時縮小。語音會用你的語言數出每個階段，不想聽可以關掉，只看圖形。",
      ],
    },
    {
      h2: "戴著 Apple Watch：練習前後的心率",
      paras: [
        "開啟「心率追蹤」後，Refresher 會在練習開始和結束時從 Apple Watch 讀取心率，並在完成畫面顯示兩者的差值。少了任何一端的讀數，這一行就不出現，不會顯示成 0。iPhone 本身沒有心率感測器。「心率追蹤」是「設定」裡的開關，預設為關閉。",
        "心率變異（HRV）則是從「Apple 健康」讀取的 30 天趨勢，對照你有練習的日子來看。需要 Apple Watch、開啟心率追蹤，並累積至少兩天的資料。趨勢圖屬於進階統計，前十次一分鐘以上的練習可以看，之後需要進階版。完成畫面也會列出「Apple 健康」裡最新一筆 HRV 和它的日期。",
      ],
      aside: [
        "單次練習前後的 HRV 數字，我沒有放進 App。Apple Watch 一天只記錄幾筆 HRV，用這幾筆算出來的差值等於是編出來的，我寧可不放。",
      ],
    },
    {
      h2: "頭暈或喘不過氣時",
      paras: [
        "吸氣不必吸到最滿。如果秒數還沒到就吸飽了，下一次吸慢一點，讓吸氣剛好填滿時間。",
        "如果覺得頭暈或喘不過氣，吸淺一點，或者先停下來。Refresher 只負責報時，不知道你當下的感覺。",
      ],
    },
  ]}
  howTo={{
    name: "用節拍器做諧振式呼吸",
    description: "每個回合有吸氣、吐氣兩個階段，各 5.5 秒。Refresher 會數到你設定的回合數。",
    totalTime: 'PT4M57S',
    steps: [
      { name: "坐好", text: "坐著或躺著，肩膀不要聳起。打開 Refresher，選擇共振呼吸。" },
      { name: "吸氣", seconds: 5.5, text: "圖形放大時慢慢吸氣，速度跟著圖形走。" },
      { name: "吐氣", seconds: 5.5, text: "圖形縮小時平穩吐氣，吐完直接接下一次吸氣。" },
      { name: "做到最後一個回合", text: "App 會數到設定的回合數。戴著 Apple Watch 並開啟心率追蹤時，完成畫面會顯示心率差值。" },
    ],
  }}
  faqs={[
    {
      q: "諧振式呼吸怎麼做？",
      a: "坐好後吸氣 5 秒、吐氣 5 秒，中間不停頓，這是常見的入門步調。速度穩定比吸得深重要。不想在心裡數秒，可以跟著節拍器或 App 的畫面做。",
    },
    {
      q: "諧振式呼吸一分鐘要呼吸幾次？",
      a: "楊定一在康健雜誌的專欄寫的是一分鐘 4～7 次，初學從 6 次開始。學者 Paul Lehrer 與 Richard Gevirtz 整理的研究則把平均的共振頻率放在一分鐘約 5.5 次，但這個數字因人而異。",
    },
    {
      q: "諧振式呼吸一次要做多久？",
      a: "沒有固定的長度，可以先從幾分鐘做起。在 Refresher 裡，長度由回合數決定：預設 27 回合是 4 分 57 秒，時間不多時設 11 回合，約兩分鐘。",
    },
    {
      q: "做諧振式呼吸需要 Apple Watch 嗎？",
      a: "呼吸本身不需要。Apple Watch 用來在練習開始和結束時量心率，也用來讀取 HRV 趨勢，因為 iPhone 沒有心率感測器。在手錶上安裝 Refresher 後，iPhone 不在身邊也能開始練習。",
    },
    {
      q: "在 Refresher 做諧振式呼吸要付費嗎？",
      a: "不用付費，從第一次練習就能做，回合數也不收費。呼吸節奏滑桿在前五次一分鐘以上的練習可以調整，之後屬於進階版，沒有進階版時維持每階段 5.5 秒。進階版有 7 天免費試用。",
    },
  ]}
  siblings={[]}
  sources={[
    { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4104929/', supports: "Paul Lehrer 與 Richard Gevirtz，2014：共振頻率最早量到約 0.1 Hz（一分鐘 6 次），因人而異；後來的研究把平均值修正為約 0.09 Hz，即一分鐘 5.5 次、一次呼吸約 11 秒；個子高的人與男性較低" },
    { url: 'https://www.commonhealth.com.tw/blog/5898', supports: "楊定一，〈諧振式呼吸很簡單〉，康健雜誌 2024 年 5 月：一分鐘 4～7 次的呼吸；剛接觸的人從一分鐘 6 次開始，吸氣 5 秒、吐氣 5 秒；練習前先做幾次長吐氣，姿勢以舒適為主；《重生》專輯以磬聲與鼓聲提示吸吐" },
    { url: 'https://tabn.org/hrv-biofeedback-20170115/', supports: "台灣生理與神經回饋學會：在每分鐘 4.5、5、5.5、6、6.5 次等不同呼吸次數下比較心跳變異，找出個人的共振頻率" },
  ]}
  closeH2="秒數交給節拍器。"
  closeP="打開 Refresher，選好呼吸法，跟著圖形一吸一吐。想做久一點，回合數最多可以設到 200。"
  article={{ datePublished: '2026-12-02', dateModified: '2026-12-02' }}
/>
