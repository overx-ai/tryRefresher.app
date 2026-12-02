# Anti-slop: 日本語 (ja), loaded with banned.md for `--lang ja`

The site uses です/ます in body copy; table cells and labels may be noun-ended. Typography: full-width 。、・「」（）, half-width digits, no spaces between words (none around Latin either: 「Apple Watchで」). No em dashes, no en dash as a sentence dash; 〜 only for ranges (3〜10秒). App terms come from `Localizable.xcstrings` (ja) and `Scripts/l10n/glossary/ja.json` in the app repo.
Add one line per new pattern. Editors: remove or rewrite; never just soften.

## Pass 1: 誇大語
- 革命的、画期的、圧倒的、究極の、最強、神アプリ、驚きの、劇的に
- たった〜で、わずか〜で、簡単に〜できる、誰でも簡単（install or result promises）
- シームレス、エンパワー、ソリューション、次のレベルへ、新しい体験（as filler）
- 解き放つ、可能性を広げる、ワンランク上の

## Pass 1: ウェルネスの決まり文句
- 自律神経を整える、心と体を整える、心身のバランス、本来の自分
- 癒し、癒される、深いリラックス、リラックス（as the lede）、ストレスフリー、ストレス解消（as a promise）
- マインドフルな毎日、毎日の習慣、日々の練習（= daily practice）
- ガイド付き、誘導瞑想、コーチ、パーソナルトレーナー（= guided / coach）
- 呼吸の旅、ジャーニー（= journey）
- 設定不要、数秒で始められる、すぐに始められる（zero-ceremony claims）
- トラッカーなし（say 広告なし、広告SDKなし、アカウント不要）
- ペースメーカー for the pacer: reads as the cardiac device. Say ペース, 呼吸ペーサー, or describe what moves

## Pass 1: 医療・因果の表現（app `audit_medical_claims.py`）
- 治る、治す、治療、治癒、完治、療法、セラピー、診断、臨床的に、うつ病、病気が
- 向上、改善、高める、上げる、増やす、最適化 within ~40 characters of 心拍変動 or HRV

## Pass 2: 翻訳調
- 「あなたの〜」 on every noun (あなたの呼吸、あなたの心拍数). Drop it or say ご自身の once
- 「〜することができます」 → 「〜できます」; 「〜を可能にします」 → 「〜できます」
- 主語の「それは」「このアプリは」 opening sentence after sentence
- 受動態の多用（〜されます）where the active reads naturally
- English comma lists ending in 「、そして」; one 「そして」 per paragraph at most
- 「〜ではなく、〜です」 as a rhythm device (Not X, but Y)
- Three sentences in a row ending in 〜ます。 with the same verb

## /ja/coherence-kokyuho で見つけたもの (2026-12-02)
- 「音声ガイド」: アプリの設定名に「ガイド」が入っていても、サイトでは「音声」か、何をするかを書く（各フェーズを数える音声）
- カタカナの固有名詞の中の半角スペース（ナショナル ジオグラフィック）→ ナショナルジオグラフィック
- Hz を毎回「1分間にN回」に言い換える繰り返し: 一度換算したら、あとは参照する
- 出典タイトルの罫線ダッシュ（「呼吸と健康 ─ …」）は em ダッシュの検査をすり抜ける: 引用ではコロンに置き換える
