// Official Goethe-Zertifikat A1–C2 exam-day mechanics, timing, breaks, pass rules,
// and Paper vs. Digital differences — verified against Goethe-Institut
// Durchführungsbestimmungen and official 2013–2026 Modellsatz booklets.

export const GOETHE_GRADES = [
  { range: '90 – 100', de: 'sehr gut', en: 'Very good', ne: 'धेरै राम्रो', tone: 'good' },
  { range: '80 – 89', de: 'gut', en: 'Good', ne: 'राम्रो', tone: 'good' },
  { range: '70 – 79', de: 'befriedigend', en: 'Satisfactory', ne: 'सन्तोषजनक', tone: 'mid' },
  { range: '60 – 69', de: 'ausreichend', en: 'Pass', ne: 'पास', tone: 'pass' },
  { range: '0 – 59', de: 'nicht bestanden', en: 'Fail', ne: 'फेल', tone: 'fail' },
]

export const PAPER_VS_DIGITAL = [
  {
    skill: 'Hören',
    paper: {
      en: 'Room speakers. Mark the booklet first, then copy to the Antwortbogen in the transfer window.',
      ne: 'कोठाको स्पिकरमा बज्छ। पहिला प्रश्नपत्रमा चिन्ह लगाएर पछि उत्तरपुस्तिकामा सार्नुपर्छ।',
    },
    digital: {
      en: 'Personal headphones with volume control. Click answers directly on screen — no transfer step.',
      ne: 'आफ्नै हेडफोनमा सुन्न पाइन्छ। उत्तर सिधै स्क्रिनमा क्लिक हुन्छ, सार्ने झन्झट हुँदैन।',
    },
  },
  {
    skill: 'Lesen',
    paper: {
      en: 'Underline on paper with a pen. Budget ~5 min inside the clock to copy answers to the sheet.',
      ne: 'कलमले कागजमै रेखा तान्न पाइन्छ। उत्तरपुस्तिकामा सार्न त्यही समयभित्र करिब ५ मिनेट बचाउनुपर्छ।',
    },
    digital: {
      en: 'Split-screen text and questions, digital highlighter, adjustable font size, instant click.',
      ne: 'स्क्रिनमा पाठ र प्रश्न सँगै देखिन्छन्। हाइलाइटर र अक्षर ठूलो-सानो पार्ने सुविधा हुन्छ।',
    },
  },
  {
    skill: 'Schreiben',
    paper: {
      en: 'Handwritten in blue or black pen on lined sheets. No word counter — plan edits neatly.',
      ne: 'निलो वा कालो कलमले हातैले लेख्नुपर्छ। शब्द गन्ने सुविधा हुँदैन, सफासँग लेख्नुपर्छ।',
    },
    digital: {
      en: 'Typed on a German QWERTZ keyboard (Y/Z swapped, ä ö ü ß keys) with a live word counter.',
      ne: 'जर्मन QWERTZ किबोर्डमा टाइप गरिन्छ (Y र Z साटिएको हुन्छ)। शब्द संख्या आफैँ गनिन्छ।',
    },
  },
  {
    skill: 'Sprechen',
    paper: {
      en: 'Always face-to-face with two human examiners. Identical in Nepal and Germany.',
      ne: 'सधैँ दुई जना परीक्षकको अगाडि प्रत्यक्ष हुन्छ। नेपाल र जर्मनीमा एउटै हो।',
    },
    digital: {
      en: 'Always face-to-face with two human examiners — never by computer.',
      ne: 'कम्प्युटरमा हुँदैन — सधैँ दुई जना परीक्षकको अगाडि प्रत्यक्ष नै हुन्छ।',
    },
  },
]

export const EXAM_OVERVIEW = {
  a1: {
    whatItTests: {
      en: 'Basic everyday German: introducing yourself, spelling your name, catching times and prices in announcements, filling out a simple form, writing a 30-word note, and making polite requests.',
      ne: 'दैनिक आधारभूत जर्मन: आफ्नो परिचय दिने, नाम हिज्जे गर्ने, घोषणाबाट समय र मूल्य बुझ्ने, सरल फारम भर्ने, ३० शब्दको सन्देश लेख्ने र विनम्र अनुरोध गर्ने।',
    },
    quickStats: {
      time: { en: '~80 min', ne: 'करिब ८० मिनेट' },
      pass: { en: '60 / 100 total', ne: 'जम्मा ६० / १००' },
      breaks: { en: 'No breaks', ne: 'ब्रेक हुँदैन' },
      speaking: { en: 'Group of 4 · no prep', ne: '४ जनाको समूह · तयारी समय छैन' },
    },
    times: { hoeren: 20, lesen: 25, schreiben: 20, sprechen: 15 },
    orderNote: {
      en: 'Written test runs 65 minutes straight with no breaks. Hören plays first (~20 min). Then Lesen and Schreiben share one 45-minute block — you can do them in either order.',
      ne: 'लिखित परीक्षा ब्रेक नगरी लगातार ६५ मिनेट चल्छ। पहिला Hören (~२० मिनेट) बज्छ। त्यसपछि Lesen र Schreiben को लागि ४५ मिनेट सँगै दिइन्छ — जुन पहिला गरे पनि हुन्छ।',
    },
    sequence: [
      {
        skill: 'hoeren',
        label: 'Hören',
        time: '~20 min',
        note: {
          en: 'Audio plays straight through (Parts 1 & 3 twice, Part 2 once). No pause or rewind.',
          ne: 'अडियो लगातार बज्छ (भाग १ र ३ दुई पटक, भाग २ एक पटक)। रोक्न वा दोहोर्‍याउन पाइँदैन।',
        },
      },
      {
        skill: 'lesen',
        label: 'Lesen + Schreiben',
        time: '45 min combined',
        note: {
          en: 'Suggested ~25 min Reading + ~20 min Writing. You control the split and order.',
          ne: 'सामान्यतः ~२५ मिनेट Lesen + ~२० मिनेट Schreiben। समय र क्रम आफैँ मिलाउन पाइन्छ।',
        },
      },
      {
        skill: 'sprechen',
        label: 'Sprechen',
        time: '~15 min · separate slot',
        note: {
          en: 'Group of up to 4 candidates with 2 examiners. No separate preparation time.',
          ne: 'बढीमा ४ जनाको समूह र २ परीक्षक। छुट्टै तयारी समय हुँदैन।',
        },
      },
    ],
    answerSheet: {
      en: 'Use blue or black pen only (no pencil). Plan ~5 min inside the written block to copy answers to the Antwortbogen. Schreiben Part 2 is written straight on the Answer Sheet.',
      ne: 'निलो वा कालो कलम मात्र चलाउनुहोस् (पेन्सिल पाइँदैन)। उत्तरपुस्तिकामा सार्न लिखित समयभित्रै करिब ५ मिनेट राख्नुहोस्। Schreiben भाग २ सिधै उत्तरपुस्तिकामा लेखिन्छ।',
    },
    scoringMode: 'a1',
    scoringSummary: {
      en: 'Each skill has 15 raw points, multiplied by 1.66 = 25 points (100 total). You pass with 60 / 100 overall after sitting all four parts. A strong skill can lift a weaker one — but if you fail, you retake the whole exam.',
      ne: 'हरेक भागमा १५ अंक हुन्छ, जसलाई १.६६ ले गुणन गरेर २५ बनाइन्छ (जम्मा १००)। चारै भाग दिएर कुल ६० / १०० ल्याए पास हुन्छ। फेल भए पूरै परीक्षा फेरि दिनुपर्छ।',
    },
    scoringMath: {
      en: 'Written (75) + Oral (25) = 100. If Written is below 35 / 75, passing is impossible even with full marks in Speaking.',
      ne: 'लिखित (७५) + मौखिक (२५) = १००। लिखितमा ३५ / ७५ भन्दा कम आए Sprechen मा पूरा अंक आए पनि पास हुन सकिँदैन।',
    },
    zeroRule: null,
    skillNotes: {
      hoeren: { en: '15 raw pts → 25 pts (×1.66)', ne: '१५ अंक → २५ (×१.६६)' },
      lesen: { en: '15 raw pts → 25 pts (×1.66)', ne: '१५ अंक → २५ (×१.६६)' },
      schreiben: { en: 'Form (5) + Message (10) → 25 pts', ne: 'फारम (५) + सन्देश (१०) → २५ अंक' },
      sprechen: { en: 'Intro (3) + Cards (6) + Requests (6) → 25 pts', ne: 'परिचय (३) + कार्ड (६) + अनुरोध (६) → २५ अंक' },
    },
  },

  a2: {
    whatItTests: {
      en: 'Routine everyday German: reading emails, timetables, and ads; following radio clips and short conversations; writing an informal SMS and a polite email; and making plans together using a calendar.',
      ne: 'दैनिक व्यवहारिक जर्मन: इमेल, तालिका र विज्ञापन पढ्ने; रेडियो र छोटो संवाद बुझ्ने; साथीलाई SMS र औपचारिक इमेल लेख्ने; क्यालेन्डर हेरेर भेट्ने योजना बनाउने।',
    },
    quickStats: {
      time: { en: '~105 min', ne: 'करिब १०५ मिनेट' },
      pass: { en: '60 / 100 (≥45W + ≥15O)', ne: '६० / १०० (लिखित ≥४५ + मौखिक ≥१५)' },
      breaks: { en: 'No breaks', ne: 'ब्रेक हुँदैन' },
      speaking: { en: 'Pair · no prep', ne: 'जोडी · तयारी समय छैन' },
    },
    times: { lesen: 30, hoeren: 30, schreiben: 30, sprechen: 15 },
    orderNote: {
      en: 'Written test runs 90 minutes straight with no breaks, but unlike A1 each section is timed separately: Lesen (30m) → Hören (~30m) → Schreiben (30m). Unused time does not roll over.',
      ne: 'लिखित परीक्षा ब्रेक नगरी ९० मिनेट चल्छ, तर A1 जस्तो समय साट्न मिल्दैन: Lesen (३० मि.) → Hören (~३० मि.) → Schreiben (३० मि.) अलग-अलग समयमा चल्छ।',
    },
    sequence: [
      {
        skill: 'lesen',
        label: 'Lesen',
        time: '30 min',
        note: {
          en: '4 parts (20 items). Includes ~3 min inside the 30 min to copy answers to the sheet.',
          ne: '४ भाग (२० प्रश्न)। उत्तरपुस्तिकामा सार्ने ~३ मिनेट यही ३० मिनेटभित्र पर्छ।',
        },
      },
      {
        skill: 'hoeren',
        label: 'Hören',
        time: '~30 min',
        note: {
          en: '4 parts (20 items): Parts 1 & 4 twice, Parts 2 & 3 once. Includes ~3 min transfer.',
          ne: '४ भाग (२० प्रश्न): भाग १ र ४ दुई पटक, भाग २ र ३ एक पटक। सार्ने ~३ मिनेट भित्रै हुन्छ।',
        },
      },
      {
        skill: 'schreiben',
        label: 'Schreiben',
        time: '30 min',
        note: {
          en: '2 short messages (SMS + semi-formal email) written directly on the Answer Sheet.',
          ne: '२ सन्देश (SMS + अर्ध-औपचारिक इमेल) सिधै उत्तरपुस्तिकामा लेखिन्छ।',
        },
      },
      {
        skill: 'sprechen',
        label: 'Sprechen',
        time: '~15 min · separate slot',
        note: {
          en: 'Pair exam (~10 min if solo) with 2 examiners. No preparation room.',
          ne: 'जोडी परीक्षा (एकल भए ~१० मि.) र २ परीक्षक। छुट्टै तयारी समय हुँदैन।',
        },
      },
    ],
    answerSheet: {
      en: 'Blue or black pen only. Copy Lesen and Hören answers onto the Antwortbogen within each section’s 30 minutes (~3 min each). Writing goes straight onto the Answer Sheet.',
      ne: 'निलो वा कालो कलम मात्र। Lesen र Hören का उत्तर आ-आफ्नै ३० मिनेटभित्र उत्तरपुस्तिकामा सार्नुपर्छ। Schreiben सिधै उत्तरपुस्तिकामा लेखिन्छ।',
    },
    scoringMode: 'a2',
    scoringSummary: {
      en: 'Each skill is worth 25 points (Lesen, Hören, Schreiben: 20 raw × 1.25; Sprechen: 25 direct). You must pass BOTH floors: at least 45 / 75 Written AND at least 15 / 25 Oral (60 / 100 total). Missing either floor fails the whole exam.',
      ne: 'चारै भाग २५-२५ अंकका हुन्छन्। पास हुन दुवै सीमा काट्नुपर्छ: लिखितमा कम्तीमा ४५ / ७५ र मौखिकमा कम्तीमा १५ / २५ (जम्मा ६० / १००)। कुनै एक नपुगे पूरै परीक्षा फेल हुन्छ।',
    },
    scoringMath: {
      en: 'Example: 55 / 75 Written + 14 / 25 Oral = 69 total, but still FAIL because Oral is below 15.',
      ne: 'उदाहरण: लिखित ५५/७५ + मौखिक १४/२५ = कुल ६९ आए पनि मौखिक १५ भन्दा कम भएकाले फेल हुन्छ।',
    },
    zeroRule: {
      en: 'Writing & Speaking kill-switch: missing the topic or writing under 50% of the word count gives 0 points for the entire task.',
      ne: 'महत्त्वपूर्ण नियम: विषय बाहिर गए वा तोकिएको आधाभन्दा कम शब्द लेखे त्यो पूरै प्रश्नमा ० अंक आउँछ।',
    },
    skillNotes: {
      lesen: { en: '20 raw pts → 25 pts (×1.25)', ne: '२० अंक → २५ (×१.२५)' },
      hoeren: { en: '20 raw pts → 25 pts (×1.25)', ne: '२० अंक → २५ (×१.२५)' },
      schreiben: { en: 'Task 1 (10) + Task 2 (10) → 25 pts', ne: 'भाग १ (१०) + भाग २ (१०) → २५ अंक' },
      sprechen: { en: '25 pts direct (2 examiners)', ne: 'सिधै २५ अंक (२ परीक्षक)' },
    },
  },

  b1: {
    whatItTests: {
      en: 'Independent German for living, working, or studying in Germany: reading news, ads, and opinions; following native talks and radio debates; writing 3 distinct genres; and giving a 5-slide presentation.',
      ne: 'जर्मनीमा बस्न, काम गर्न र पढ्न चाहिने स्वतन्त्र जर्मन: समाचार र विचार पढ्ने, सामान्य कुराकानी र रेडियो बहस बुझ्ने, ३ किसिमका लेखन गर्ने, र ५-स्लाइड प्रस्तुति दिने।',
    },
    quickStats: {
      time: { en: '~180 min + 15m prep', ne: 'करिब १८० मि. + १५ मि. तयारी' },
      pass: { en: '60 / 100 per module', ne: 'हरेक भागमा ६० / १००' },
      breaks: { en: '≥15 min between modules', ne: 'हरेक भागबीच कम्तीमा १५ मि. ब्रेक' },
      speaking: { en: 'Pair · 15m prep room', ne: 'जोडी · १५ मि. तयारी कोठा' },
    },
    times: { lesen: 65, hoeren: 40, schreiben: 60, sprechen: 15 },
    orderNote: {
      en: 'NOT continuous. B1 is 4 separate modules with at least a 15-minute break between Lesen, Hören, and Schreiben. Papers are collected after every module — you cannot carry leftover time across modules.',
      ne: 'लगातार हुँदैन। B1 मा ४ अलग-अलग मोड्युल हुन्छन् र Lesen, Hören, Schreiben को बीचमा कम्तीमा १५ मिनेट ब्रेक हुन्छ। हरेक भागपछि कापी संकलन हुन्छ।',
    },
    sequence: [
      {
        skill: 'lesen',
        label: 'Lesen',
        time: '65 min',
        note: {
          en: '5 parts (30 items) in any order. Copy answers to the Antwortbogen inside the 65 min.',
          ne: '५ भाग (३० प्रश्न), जुन पहिला गरे पनि हुन्छ। यही ६५ मिनेटभित्र उत्तरपुस्तिकामा सार्नुपर्छ।',
        },
      },
      {
        skill: 'break',
        label: 'Break',
        time: '≥ 15 min',
        note: {
          en: 'Lesen papers collected. Leave the room, stretch, drink water.',
          ne: 'Lesen कापी बुझाइन्छ। कोठाबाहिर निस्केर आराम गर्न र पानी पिउन पाइन्छ।',
        },
      },
      {
        skill: 'hoeren',
        label: 'Hören',
        time: '~40 min',
        note: {
          en: '4 parts (30 items): Parts 1 & 4 twice, Parts 2 & 3 once. Plus 5 min at the end to copy answers.',
          ne: '४ भाग (३० प्रश्न): भाग १ र ४ दुई पटक, भाग २ र ३ एक पटक। अन्त्यमा सार्न ५ मिनेट पाइन्छ।',
        },
      },
      {
        skill: 'break',
        label: 'Break',
        time: '≥ 15 min',
        note: {
          en: 'Hören papers collected before Writing starts.',
          ne: 'Hören कापी बुझाएपछि फेरि कम्तीमा १५ मिनेट ब्रेक हुन्छ।',
        },
      },
      {
        skill: 'schreiben',
        label: 'Schreiben',
        time: '60 min',
        note: {
          en: '3 tasks (informal email, forum opinion, formal email) in any order directly on the Answer Sheet.',
          ne: '३ लेखन (साथीलाई इमेल, विचार, औपचारिक इमेल) — जुन पहिला लेखे पनि हुन्छ।',
        },
      },
      {
        skill: 'sprechen',
        label: 'Sprechen',
        time: '15m prep + ~15m live',
        note: {
          en: '15 min supervised prep with notes first, then ~15 min pair exam (~10 min solo) with 2 examiners.',
          ne: 'पहिला १५ मिनेट तयारी कोठामा नोट बनाउने, अनि २ परीक्षकअगाडि ~१५ मिनेट जोडी परीक्षा।',
        },
      },
    ],
    answerSheet: {
      en: 'Blue or black pen only. Hören gives 5 extra minutes after the audio stops; Lesen gives 0 extra minutes (copy inside 65 min). You can jump freely between Parts 1–5 inside Lesen and Tasks 1–3 inside Schreiben.',
      ne: 'निलो वा कालो कलम मात्र। Hören सकेपछि सार्न ५ मिनेट थप पाइन्छ, तर Lesen मा ६५ मिनेटभित्रै सार्नुपर्छ। एउटै भागभित्र प्रश्नको क्रम आफैँ रोज्न पाइन्छ।',
    },
    scoringMode: 'modular',
    scoringSummary: {
      en: '4 independent 100-point modules. You need 60 / 100 in each module. Scores do not average together — but if you pass 3 and fail 1, you keep the 3 passed certificates and retake ONLY the failed module.',
      ne: 'चारै भाग अलग-अलग १०० अंकका हुन्छन् र हरेकमा ६० / १०० चाहिन्छ। ३ वटा पास भएर १ वटा फेल भए बाँकी ३ सुरक्षित रहन्छन् र फेल भएको भाग मात्र फेरि दिन पाइन्छ।',
    },
    scoringMath: {
      en: 'Lesen (30 items × 3.33) · Hören (30 items × 3.33) · Schreiben (40 + 40 + 20) · Sprechen (100).',
      ne: 'Lesen (३० प्रश्न × ३.३३) · Hören (३० प्रश्न × ३.३३) · Schreiben (४० + ४० + २०) · Sprechen (१००)।',
    },
    zeroRule: {
      en: 'Writing & Speaking kill-switch: writing under 50% of the target words or missing the topic scores 0 for that entire task. Always cover every bullet point.',
      ne: 'महत्त्वपूर्ण नियम: तोकिएको आधाभन्दा कम शब्द लेखे वा विषय छुटाए त्यो पूरै प्रश्नमा ० अंक आउँछ। सबै बुँदा अनिवार्य समेट्नुहोस्।',
    },
    skillNotes: {
      lesen: { en: '30 items → 100 pts (Part 3 has one "0" no-match trap)', ne: '३० प्रश्न → १०० अंक (भाग ३ मा एउटा "०" नमिल्ने हुन्छ)' },
      hoeren: { en: '30 items → 100 pts (+5 min transfer at end)', ne: '३० प्रश्न → १०० अंक (अन्त्यमा ५ मि. सार्ने समय)' },
      schreiben: { en: 'Task 1 (40) + Task 2 (40) + Task 3 (20) = 100 pts', ne: 'भाग १ (४०) + भाग २ (४०) + भाग ३ (२०) = १०० अंक' },
      sprechen: { en: '15m prep + Plan, 5-slide talk, Q&A = 100 pts', ne: '१५ मि. तयारी + योजना, ५-स्लाइड प्रस्तुति, प्रश्नोत्तर = १०० अंक' },
    },
  },

  b2: {
    whatItTests: {
      en: 'Fluent workplace and study-entry German: handling fast single-play conversations, rebuilding missing sentences in articles, writing a 150-word opinion essay and a workplace email, and debating pros and cons live.',
      ne: 'काम र उच्च शिक्षाका लागि सहज जर्मन: एक पटक मात्र बज्ने संवाद बुझ्ने, लेखमा छुटेका वाक्य मिलाउने, १५० शब्दको विचार लेख र अफिस इमेल लेख्ने, र पक्ष–विपक्ष बहस गर्ने।',
    },
    quickStats: {
      time: { en: '~195 min + 15m prep', ne: 'करिब १९५ मि. + १५ मि. तयारी' },
      pass: { en: '60 / 100 per module', ne: 'हरेक भागमा ६० / १००' },
      breaks: { en: '≥15 min between modules', ne: 'हरेक भागबीच कम्तीमा १५ मि. ब्रेक' },
      speaking: { en: 'Pair · 15m prep room', ne: 'जोडी · १५ मि. तयारी कोठा' },
    },
    times: { lesen: 65, hoeren: 40, schreiben: 75, sprechen: 15 },
    orderNote: {
      en: '4 separate modules with at least a 15-minute break between Lesen (65m), Hören (~40m), and Schreiben (75m). Biggest jump from B1: Hören Part 1 is now played ONCE only.',
      ne: '४ अलग मोड्युल र हरेक लिखित भागबीच कम्तीमा १५ मिनेट ब्रेक: Lesen (६५ मि.) → Hören (~४० मि.) → Schreiben (७५ मि.)। B1 बाट ठूलो फरक: Hören भाग १ अब एक पटक मात्र बज्छ।',
    },
    sequence: [
      {
        skill: 'lesen',
        label: 'Lesen',
        time: '65 min',
        note: {
          en: '5 parts (30 items) in any order. Plan ~5 min inside the 65 min to transfer answers.',
          ne: '५ भाग (३० प्रश्न)। यही ६५ मिनेटभित्र उत्तरपुस्तिकामा सार्न ~५ मिनेट छुट्याउनुहोस्।',
        },
      },
      {
        skill: 'break',
        label: 'Break',
        time: '≥ 15 min',
        note: {
          en: 'Lesen papers collected. Mandatory rest break.',
          ne: 'Lesen कापी संकलनपछि कम्तीमा १५ मिनेट ब्रेक।',
        },
      },
      {
        skill: 'hoeren',
        label: 'Hören',
        time: '~40 min',
        note: {
          en: '4 parts (30 items): Parts 1 & 3 ONCE only, Parts 2 & 4 twice. Plus 5 min transfer after audio.',
          ne: '४ भाग (३० प्रश्न): भाग १ र ३ एक पटक मात्र, भाग २ र ४ दुई पटक। अन्त्यमा ५ मिनेट सार्ने समय।',
        },
      },
      {
        skill: 'break',
        label: 'Break',
        time: '≥ 15 min',
        note: {
          en: 'Hören papers collected before Writing.',
          ne: 'Hören कापी संकलनपछि दोस्रो १५ मिनेट ब्रेक।',
        },
      },
      {
        skill: 'schreiben',
        label: 'Schreiben',
        time: '75 min',
        note: {
          en: '2 tasks (~150-word forum essay + ~100-word formal message) written directly on the Answer Sheet.',
          ne: '२ लेखन (~१५० शब्दको विचार लेख + ~१०० शब्दको औपचारिक सन्देश)।',
        },
      },
      {
        skill: 'sprechen',
        label: 'Sprechen',
        time: '15m prep + ~15m live',
        note: {
          en: '15 min prep room first, then ~4 min seminar talk + Q&A and ~5 min Pro/Contra debate.',
          ne: '१५ मिनेट तयारीपछि ~४ मिनेट प्रस्तुति + प्रश्नोत्तर र ~५ मिनेट पक्ष–विपक्ष बहस।',
        },
      },
    ],
    answerSheet: {
      en: 'Blue or black pen only. Hören adds 5 minutes after audio finishes; Lesen transfer fits inside 65 min. Scrap paper is allowed in Writing, but only the Answer Sheet is graded.',
      ne: 'निलो वा कालो कलम मात्र। Hören मा अडियोपछि ५ मिनेट सार्ने समय पाइन्छ; Lesen मा ६५ मिनेटभित्रै सार्नुपर्छ। रफ कागज जाँचिँदैन, उत्तरपुस्तिका मात्र जाँचिन्छ।',
    },
    scoringMode: 'modular',
    scoringSummary: {
      en: '4 independent 100-point modules. Pass mark is 60 / 100 in each module. Passed modules stay valid; any failed module can be retaken on its own.',
      ne: '४ अलग-अलग १०० अंकका मोड्युल। हरेकमा ६० / १०० चाहिन्छ। पास भएका मोड्युल सुरक्षित रहन्छन्; फेल भएको भाग मात्र पुनः दिन पाइन्छ।',
    },
    scoringMath: {
      en: 'Lesen (30 items → 100) · Hören (30 items → 100) · Schreiben (60 + 40) · Sprechen (100).',
      ne: 'Lesen (३० प्रश्न → १००) · Hören (३० प्रश्न → १००) · Schreiben (६० + ४०) · Sprechen (१००)।',
    },
    zeroRule: {
      en: 'Writing & Speaking kill-switch: if Task Fulfillment scores 0 (off-topic or under 50% of the word count), the whole task receives 0 points.',
      ne: 'महत्त्वपूर्ण नियम: विषय नमिल्ने वा आधाभन्दा कम शब्द लेखे पूरै प्रश्नमा ० अंक आउँछ।',
    },
    skillNotes: {
      lesen: { en: '30 items → 100 pts (includes 6-sentence gap insertion)', ne: '३० प्रश्न → १०० अंक (६ वाक्य मिलाउने भागसहित)' },
      hoeren: { en: '30 items → 100 pts (Part 1 & 3 heard ONCE · +5m transfer)', ne: '३० प्रश्न → १०० अंक (भाग १ र ३ एक पटक · +५ मि. सार्ने)' },
      schreiben: { en: 'Forum essay (60) + Formal message (40) = 100 pts', ne: 'विचार लेख (६०) + औपचारिक सन्देश (४०) = १०० अंक' },
      sprechen: { en: '15m prep + Talk & Q&A + Pro/Contra debate = 100 pts', ne: '१५ मि. तयारी + प्रस्तुति र पक्ष–विपक्ष बहस = १०० अंक' },
    },
  },

  c1: {
    whatItTests: {
      en: 'University and specialist-career German (2024 modular format): catching exact word choices and implied attitudes in dense articles and radio debates, writing a 230-word essay and diplomatic formal message, and giving a 5-minute seminar talk.',
      ne: 'युनिभर्सिटी र उच्च पेशागत जर्मन (२०२४ मोड्युलर ढाँचा): गहन लेख र बहसमा सूक्ष्म अर्थ बुझ्ने, २३० शब्दको निबन्ध र शिष्ट औपचारिक पत्र लेख्ने, र ५ मिनेटको सेमिनार प्रस्तुति दिने।',
    },
    quickStats: {
      time: { en: '~200 min + 20m prep', ne: 'करिब २०० मि. + २० मि. तयारी' },
      pass: { en: '60 / 100 per module', ne: 'हरेक भागमा ६० / १००' },
      breaks: { en: '≥15 min between modules', ne: 'हरेक भागबीच कम्तीमा १५ मि. ब्रेक' },
      speaking: { en: 'Pair · 20m prep room', ne: 'जोडी · २० मि. तयारी कोठा' },
    },
    times: { lesen: 65, hoeren: 40, schreiben: 75, sprechen: 20 },
    orderNote: {
      en: 'Redesigned as 4 separate modules (since 2024) with at least a 15-minute break between Lesen (65m), Hören (~40m), and Schreiben (75m). Speaking prep rises to 20 minutes.',
      ne: '२०२४ देखि ४ अलग मोड्युलमा चल्छ: Lesen (६५ मि.) → १५ मि. ब्रेक → Hören (~४० मि.) → १५ मि. ब्रेक → Schreiben (७५ मि.)। Sprechen तयारी समय २० मिनेट हुन्छ।',
    },
    sequence: [
      {
        skill: 'lesen',
        label: 'Lesen',
        time: '65 min',
        note: {
          en: '4 parts (30 items: 8 + 7 + 8 + 7) in any order. Copy answers inside the 65 min.',
          ne: '४ भाग (३० प्रश्न: ८ + ७ + ८ + ७)। यही ६५ मिनेटभित्र उत्तरपुस्तिकामा सार्नुपर्छ।',
        },
      },
      {
        skill: 'break',
        label: 'Break',
        time: '≥ 15 min',
        note: {
          en: 'Lesen papers collected. Mandatory break before Listening.',
          ne: 'Lesen कापी बुझाएपछि कम्तीमा १५ मिनेट ब्रेक।',
        },
      },
      {
        skill: 'hoeren',
        label: 'Hören',
        time: '~40 min',
        note: {
          en: '4 parts (30 items: 6 + 9 + 8 + 7): Parts 1 & 3 ONCE, Parts 2 & 4 twice. Only 3 min transfer at end.',
          ne: '४ भाग (३० प्रश्न: ६ + ९ + ८ + ७): भाग १ र ३ एक पटक, २ र ४ दुई पटक। अन्त्यमा सार्न ३ मिनेट मात्र।',
        },
      },
      {
        skill: 'break',
        label: 'Break',
        time: '≥ 15 min',
        note: {
          en: 'Hören papers collected before Writing.',
          ne: 'Hören कापी बुझाएपछि दोस्रो १५ मिनेट ब्रेक।',
        },
      },
      {
        skill: 'schreiben',
        label: 'Schreiben',
        time: '75 min',
        note: {
          en: '2 tasks (~230-word essay + ~120-word formal complaint/letter) in any order.',
          ne: '२ लेखन (~२३० शब्दको निबन्ध + ~१२० शब्दको औपचारिक पत्र)।',
        },
      },
      {
        skill: 'sprechen',
        label: 'Sprechen',
        time: '20m prep + ~20m live',
        note: {
          en: '20 min prep room first, then ~20 min pair exam (~15 min solo): 5-min talk + Q&A + 5-min debate.',
          ne: '२० मिनेट तयारीपछि ~२० मिनेट जोडी परीक्षा (~१५ मि. एकल): ५ मिनेट प्रस्तुति + प्रश्नोत्तर + बहस।',
        },
      },
    ],
    answerSheet: {
      en: 'Blue or black pen only. Watch the tighter Hören transfer clock: C1 gives 3 minutes after audio stops (not 5 like B1/B2).',
      ne: 'निलो वा कालो कलम मात्र। ध्यान दिनुहोस्: C1 Hören मा अडियोपछि उत्तर सार्न ३ मिनेट मात्र पाइन्छ (B1/B2 जस्तो ५ मिनेट होइन)।',
    },
    scoringMode: 'modular',
    scoringSummary: {
      en: '4 independent 100-point modules. Pass mark is 60 / 100 per module; retake only any module you miss.',
      ne: '४ अलग-अलग १०० अंकका मोड्युल। हरेकमा ६० / १०० चाहिन्छ; फेल भएको भाग मात्र पुनः दिन पाइन्छ।',
    },
    scoringMath: {
      en: 'Lesen (30 items → 100) · Hören (30 items → 100) · Schreiben (60 + 40) · Sprechen (100).',
      ne: 'Lesen (३० प्रश्न → १००) · Hören (३० प्रश्न → १००) · Schreiben (६० + ४०) · Sprechen (१००)।',
    },
    zeroRule: {
      en: 'Writing & Speaking kill-switch: under 50% word count or failing task fulfillment sets that task to 0 points.',
      ne: 'महत्त्वपूर्ण नियम: आधाभन्दा कम शब्द लेखे वा विषय छुटाए त्यो पूरै प्रश्नमा ० अंक आउँछ।',
    },
    skillNotes: {
      lesen: { en: '30 items (8+7+8+7) → 100 pts', ne: '३० प्रश्न (८+७+८+७) → १०० अंक' },
      hoeren: { en: '30 items (6+9+8+7) → 100 pts (+3m transfer)', ne: '३० प्रश्न (६+९+८+७) → १०० अंक (+३ मि. सार्ने)' },
      schreiben: { en: 'Essay (60) + Formal letter (40) = 100 pts', ne: 'निबन्ध (६०) + औपचारिक पत्र (४०) = १०० अंक' },
      sprechen: { en: '20m prep + 5m talk + 5m debate = 100 pts', ne: '२० मि. तयारी + ५ मि. प्रस्तुति + ५ मि. बहस = १०० अंक' },
    },
  },

  c2: {
    whatItTests: {
      en: 'Near-native German (Großes Deutsches Sprachdiplom): catching irony and implicit meaning in fast radio speech and commentaries, paraphrasing academic prose, writing a 350-word essay or literary review, and handling a solo oral debate with two examiners.',
      ne: 'पूर्ण दक्ष जर्मन (GDS): छिटो रेडियो र गहन लेखको सूक्ष्म अर्थ बुझ्ने, शैलीगत पुनर्लेखन गर्ने, ३५० शब्दको निबन्ध वा साहित्यिक समीक्षा लेख्ने, र दुई परीक्षकसँग एकल बहस गर्ने।',
    },
    quickStats: {
      time: { en: '~210 min + 15m prep', ne: 'करिब २१० मि. + १५ मि. तयारी' },
      pass: { en: '60 / 100 per module', ne: 'हरेक भागमा ६० / १००' },
      breaks: { en: '≥15 min between modules', ne: 'हरेक भागबीच कम्तीमा १५ मि. ब्रेक' },
      speaking: { en: 'Solo · 15m prep room', ne: 'एकल · १५ मि. तयारी कोठा' },
    },
    times: { lesen: 80, hoeren: 35, schreiben: 80, sprechen: 15 },
    orderNote: {
      en: '4 separate modules with at least a 15-minute break between Lesen (80m), Hören (~35m), and Schreiben (80m). Speaking is always a SOLO exam with 2 examiners.',
      ne: '४ अलग मोड्युल र हरेक लिखित भागबीच कम्तीमा १५ मिनेट ब्रेक: Lesen (८० मि.) → Hören (~३५ मि.) → Schreiben (८० मि.)। Sprechen सधैँ एकल परीक्षा हुन्छ।',
    },
    sequence: [
      {
        skill: 'lesen',
        label: 'Lesen',
        time: '80 min',
        note: {
          en: '4 parts (30 items: 10 + 6 + 6 + 8). Copy answers to the Antwortbogen within the 80 min.',
          ne: '४ भाग (३० प्रश्न: १० + ६ + ६ + ८)। यही ८० मिनेटभित्र उत्तरपुस्तिकामा सार्नुपर्छ।',
        },
      },
      {
        skill: 'break',
        label: 'Break',
        time: '≥ 15 min',
        note: {
          en: 'Lesen papers collected. Mandatory rest break.',
          ne: 'Lesen कापी बुझाएपछि कम्तीमा १५ मिनेट ब्रेक।',
        },
      },
      {
        skill: 'hoeren',
        label: 'Hören',
        time: '~35 min',
        note: {
          en: '3 parts (30 items: 15 + 5 + 10): Parts 1 & 2 ONCE, Part 3 twice. Plus 3 min transfer at end.',
          ne: '३ भाग (३० प्रश्न: १५ + ५ + १०): भाग १ र २ एक पटक, भाग ३ दुई पटक। अन्त्यमा ३ मिनेट सार्ने समय।',
        },
      },
      {
        skill: 'break',
        label: 'Break',
        time: '≥ 15 min',
        note: {
          en: 'Hören papers collected before Writing.',
          ne: 'Hören कापी बुझाएपछि दोस्रो १५ मिनेट ब्रेक।',
        },
      },
      {
        skill: 'schreiben',
        label: 'Schreiben',
        time: '80 min',
        note: {
          en: 'Part 1: paraphrase 10 passages (~20m). Part 2: ~350-word essay OR review of 1 of 2 set books (~60m).',
          ne: 'भाग १: १० अंशको पुनर्लेखन (~२० मि.)। भाग २: ~३५० शब्दको निबन्ध वा तोकिएको साहित्यिक पुस्तक समीक्षा (~६० मि.)।',
        },
      },
      {
        skill: 'sprechen',
        label: 'Sprechen',
        time: '15m prep + ~15m solo',
        note: {
          en: '15 min prep, then SOLO with 2 examiners: ~10 min presentation + follow-ups, ~5 min live debate.',
          ne: '१५ मिनेट तयारीपछि २ परीक्षकसँग एकल परीक्षा: ~१० मिनेट प्रस्तुति र प्रश्नोत्तर + ~५ मिनेट बहस।',
        },
      },
    ],
    answerSheet: {
      en: 'Blue or black pen only. Hören adds 3 minutes after audio stops; Lesen and Schreiben fit inside 80 min each. Writing Part 2 offers 2 general prompts or 2 official literature books (set with LMU Munich).',
      ne: 'निलो वा कालो कलम मात्र। Hören पछि ३ मिनेट सार्ने समय पाइन्छ। Schreiben भाग २ मा २ सामान्य विषय वा २ तोकिएका साहित्यिक पुस्तकमध्ये एक छान्न पाइन्छ।',
    },
    scoringMode: 'modular',
    scoringSummary: {
      en: '4 independent 100-point modules. Pass mark is 60 / 100 per module. Once all 4 are passed, Goethe awards the Großes Deutsches Sprachdiplom.',
      ne: '४ अलग-अलग १०० अंकका मोड्युल। हरेकमा ६० / १०० चाहिन्छ। चारै पास भएपछि Großes Deutsches Sprachdiplom प्रमाणपत्र पाइन्छ।',
    },
    scoringMath: {
      en: 'Lesen (30 items → 100) · Hören (30 items → 100) · Schreiben (20 + 80) · Sprechen (50 + 50).',
      ne: 'Lesen (३० प्रश्न → १००) · Hören (३० प्रश्न → १००) · Schreiben (२० + ८०) · Sprechen (५० + ५०)।',
    },
    zeroRule: {
      en: 'Writing & Speaking kill-switch: scoring 0 on Task Fulfillment sets that entire task to 0 points.',
      ne: 'महत्त्वपूर्ण नियम: विषय पूरा नगरे वा ० आए पूरै प्रश्नको अंक ० हुन्छ।',
    },
    skillNotes: {
      lesen: { en: '30 items (10+6+6+8) → 100 pts', ne: '३० प्रश्न (१०+६+६+८) → १०० अंक' },
      hoeren: { en: '30 items (15+5+10) → 100 pts (+3m transfer)', ne: '३० प्रश्न (१५+५+१०) → १०० अंक (+३ मि. सार्ने)' },
      schreiben: { en: 'Paraphrase (20) + Essay or Book (80) = 100 pts', ne: 'पुनर्लेखन (२०) + निबन्ध वा पुस्तक (८०) = १०० अंक' },
      sprechen: { en: '15m prep + Solo Talk (50) + Debate (50) = 100 pts', ne: '१५ मि. तयारी + एकल प्रस्तुति (५०) + बहस (५०) = १०० अंक' },
    },
  },
}
