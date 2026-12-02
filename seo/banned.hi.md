# Anti-slop: हिन्दी (hi), loaded with banned.md for `--lang hi`

The site says आप with -ें imperatives, in everyday Hindustani with the loanwords the app uses (सेशन, राउंड, प्रीमियम, फ़्री ट्रायल). Typography: sentence end ।, Western digits, decimal point (5.5). "Refresher", "Apple Watch", "iPhone", "iPad", "HRV", "Apple Health" stay in Latin script (app spec 087). No em dashes, no en dash as a sentence dash. App terms come from `Localizable.xcstrings` (hi) and `Scripts/l10n/glossary/hi.json` in the app repo.
Add one line per new pattern. Editors: remove or rewrite; never just soften.

## Pass 1: हाइप शब्द
- जादुई, क्रांतिकारी, ज़बरदस्त, कमाल का, बेमिसाल, सबसे बेहतरीन, नंबर 1
- गेम-चेंजर, नेक्स्ट लेवल, अगले लेवल पर ले जाएं, अनलॉक करें (figurative; fine for the app's literal gate)
- बस एक टैप में, चुटकियों में, बिना मेहनत

## Pass 1: वेलनेस के घिसे-पिटे वाक्य
- तनाव-मुक्त, तनाव छूमंतर, मन की शांति (as a promise), आंतरिक शांति, संपूर्ण स्वास्थ्य, जीवन बदल देने वाला
- रिलैक्स करें / आराम पाएं (as the lede), हीलिंग
- गाइडेड, निर्देशित, कोच, आपका पर्सनल कोच (= guided / coach)
- सफ़र, यात्रा (= journey)
- रोज़ का अभ्यास, दैनिक अभ्यास (= daily practice)
- बिना सेटअप, सेकंडों में शुरू करें (zero-ceremony claims)
- कोई ट्रैकर नहीं (say विज्ञापन नहीं, विज्ञापन SDK नहीं, अकाउंट नहीं)

## Pass 1: चिकित्सा और कारण वाले दावे (app `audit_medical_claims.py`)
- इलाज, उपचार, रोग, बीमारी, क्लिनिकल, निदान, थेरेपी, दवा, डिप्रेशन, अवसाद
- बढ़ाए / बढ़ाता, सुधार, बेहतर, ऑप्टिमाइज़, उन्नत within ~40 characters of HRV or परिवर्तनशीलता

## Pass 2: अनुवाद जैसी हिन्दी
- Verbs that gender the reader (थके हैं / थकी हैं, आप करते हैं / करती हैं): use ने-perfectives, subjunctive -ें, or a noun phrase
- Sanskritised register where the app says it plainly: श्वसन क्रिया → सांस, उपयोगकर्ता → आप
- "आपकी यात्रा", "आपके लिए डिज़ाइन किया गया", "को सक्षम बनाता है", "में मदद करता है" stacked
- English word order: "Refresher, iPhone के लिए..." with the subject set off by a comma
- "." at a sentence end instead of ।
- "X नहीं, बल्कि Y" as a rhythm device

## /hi/coherent-breathing-kaise-kare लिखते समय मिले (2026-12-02)
- स्रोत का नाम ऐसी साइट या ब्रांड से देना जिसमें बैन शब्द हो (physiotherapyhindi / फिज़ियोथेरेपी में "थेरेपी"): लेखक का नाम लिखें
- "सुसंगत श्वास": coherent breathing का Google Translate रूप; Google India autocomplete में कभी नहीं आता, तकनीक का हिंदी नाम न बनाएं
- किसी हिंदी अख़बार के आम धीमी-सांस वाले लेख को इस तकनीक का स्रोत बताना: लिखें कि वह लेख किस बारे में है
- हिंदी स्रोतों की "HRV बेहतर" जैसी causal लाइनें: सिर्फ़ गति (pace) लें, फ़ायदों की सूची छोड़ दें
