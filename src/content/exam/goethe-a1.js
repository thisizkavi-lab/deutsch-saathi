// Goethe-Zertifikat A1: Start Deutsch 1 (adult version) — exam guide + practice tasks.
//
// Exam facts (verified Dec 2026 via goethe.de exam pages + Goethe Durchführungsbestimmungen, as summarised by search):
//   Hören ca. 20 min (3 Teile, 15 Aufgaben) · Lesen 25 min (3 Teile, 15 Aufgaben) · Schreiben 20 min (2 Teile)
//   → written exam ca. 65 min. Sprechen ca. 15 min, group exam (usually 4 candidates, 2 examiners).
//   Max. 100 points (25 per module). Pass = 60 points in total; all four modules must be taken
//   (A1 is not modular — no per-module minimum). Grades: 90–100 sehr gut, 80–89 gut, 70–79 befriedigend,
//   60–69 ausreichend, 0–59 nicht bestanden.
//   Sources: https://www.goethe.de/de/spr/prf/gzsd1.html · Übungsmaterialien: https://www.goethe.de/de/spr/prf/gzsd1/ueb.html
//   CHECK: goethe.de returned 403 to direct fetch from this machine; facts confirmed via search summaries of goethe.de pages.
//
// ALL practice items below are ORIGINAL (written for this app) — not copied from official test material.
//
// Extra optional fields used here (not required by the validator, safe to ignore in the UI):
//   listening/reading items → `explain: Gloss` (feedback after answering)
//   question-cards / request-cards → `meaning: Gloss` (translation of question + answer)
//   intro-script followUps → `model: 'German model answer'`

export default {
  id: 'goethe-a1',
  title: 'Goethe-Zertifikat A1: Start Deutsch 1',

  overview: {
    ne: 'Goethe-Zertifikat A1: Start Deutsch 1 जर्मन भाषाको पहिलो आधिकारिक परीक्षा हो। यसले तपाईं धेरै सजिलो, दैनिक जीवनको जर्मन बुझ्न र प्रयोग गर्न सक्नुहुन्छ भनेर देखाउँछ। जर्मनीको भिसाका लागि (जस्तै श्रीमान् वा श्रीमतीसँग बस्न जाँदा) धेरैलाई यो प्रमाणपत्र चाहिन्छ।\n\n'
      + 'परीक्षामा चार भाग (मोड्युल) हुन्छन्: Hören (सुन्ने, करिब २० मिनेट), Lesen (पढ्ने, २५ मिनेट), Schreiben (लेख्ने, २० मिनेट) र Sprechen (बोल्ने, करिब १५ मिनेट)। पहिलो तीन भाग कागजमा, एकपछि अर्को गरी हुन्छन् — जम्मा करिब ६५ मिनेट। Sprechen छुट्टै हुन्छ (प्रायः सोही दिन)। यो सानो समूहमा हुन्छ: प्रायः ४ जना परीक्षार्थी सँगै बस्छन्, अगाडि दुई जना परीक्षक हुन्छन्।\n\n'
      + 'अङ्क: जम्मा १०० अङ्क — हरेक भागको २५ अङ्क। जम्मा ६० वा सोभन्दा बढी अङ्क ल्याए पास। हरेक भाग छुट्टाछुट्टै पास गर्नु पर्दैन, तर चारै भागमा सहभागी हुनैपर्छ। ६०–६९ = ausreichend (पास), ७०–७९ = befriedigend (सन्तोषजनक), ८०–८९ = gut (राम्रो), ९०–१०० = sehr gut (धेरै राम्रो)।\n\n'
      + 'दर्ता: Goethe-Institut वा Goethe को आधिकारिक परीक्षा केन्द्रमा नाम दर्ता गर्नुहोस्। चाँडै दर्ता गर्नुहोस् — सिट छिट्टै भरिन्छ। परीक्षाको दिन फोटो भएको परिचयपत्र (राहदानी/पासपोर्ट) लिएर जानुहोस्।\n\n'
      + 'वास्तविक ढाँचामा अभ्यास गर्नुहोस्: goethe.de मा Start Deutsch 1 को निःशुल्क Übungssatz (अभ्यास परीक्षा) अडियोसहित पाइन्छ। कम्तीमा दुई पटक गर्नुहोस्: एक पटक सुरुमै, ढाँचा बुझ्न; अनि परीक्षाभन्दा १–२ हप्ता अघि, घडी हेरेर। यो एपले उही ढाँचामा थप अभ्यास दिन्छ, तर आधिकारिक अभ्यास परीक्षाले कागज ठ्याक्कै कस्तो देखिन्छ भनेर देखाउँछ।',
    en: 'The Goethe-Zertifikat A1: Start Deutsch 1 is the first official German exam. It shows that you can understand and use very simple, everyday German. Many people need it for a visa for Germany (for example, to join a husband or wife).\n\n'
      + 'The exam has four parts (modules): Hören (listening, about 20 minutes), Lesen (reading, 25 minutes), Schreiben (writing, 20 minutes) and Sprechen (speaking, about 15 minutes). The first three are on paper, one after the other — about 65 minutes in total. Sprechen is separate (often on the same day). It happens in a small group: usually 4 candidates sit together, with two examiners.\n\n'
      + 'Points: 100 points in total — 25 for each module. You pass with 60 points or more in total. You do not need to pass each module separately, but you must take all four. 60–69 = ausreichend (pass), 70–79 = befriedigend (satisfactory), 80–89 = gut (good), 90–100 = sehr gut (very good).\n\n'
      + 'Registering: book at a Goethe-Institut or an official Goethe exam centre. Book early — places fill up fast. On exam day, bring an ID with a photo (your passport).\n\n'
      + 'Practise with the real format: goethe.de has a free Übungssatz (practice test) for Start Deutsch 1, with audio. Do it at least twice: once at the start, to understand the format, and once 1–2 weeks before the exam, with a timer. This app gives you extra practice in the same format, but the official practice test shows you exactly what the paper looks like.',
  },

  modules: [
    // ───────────────────────────── HÖREN ─────────────────────────────
    {
      id: 'hoeren',
      title: { de: 'Hören', ne: 'सुन्ने', en: 'Listening' },
      minutes: 20,
      about: {
        ne: '३ भाग, जम्मा १५ प्रश्न। छोटा दैनिक कुराकानी, सार्वजनिक घोषणा र फोन सन्देश सुन्नुहुन्छ। भाग १ र भाग ३ दुई पटक सुनाइन्छ, भाग २ एक पटक मात्र। तपाईंले सबै शब्द बुझ्नु पर्दैन — एउटा मुख्य कुरा (समय, मूल्य, ठाउँ, दिन) समात्नु हो।',
        en: '3 parts, 15 questions in total. You hear short everyday conversations, public announcements and phone messages. Parts 1 and 3 are played twice, Part 2 only once. You do not need to understand every word — you need to catch one key detail (time, price, place, day).',
      },
      parts: [
        {
          id: 'hoeren-1',
          title: { ne: 'भाग १: छोटा कुराकानी', en: 'Part 1: Short conversations' },
          about: {
            ne: '६ वटा छोटा दैनिक कुराकानी (पसल, स्टेसन, डाक्टरकहाँ, फोनमा…)। हरेकमा एउटा प्रश्न र तीन उत्तर (a, b, c) हुन्छन्। हरेक कुराकानी दुई पटक सुनिन्छ। जाँच्ने कुरा: एउटा सानो विवरण — समय, मूल्य, सङ्ख्या, दिन वा ठाउँ — ठ्याक्कै समात्न सक्नुहुन्छ कि सक्नुहुन्न।',
            en: '6 short everyday conversations (shop, station, doctor, on the phone…). Each has one question and three answers (a, b, c). You hear each conversation twice. What is tested: can you catch one small detail exactly — a time, price, number, day or place?',
          },
          tips: [
            { ne: 'अडियो सुरु हुनुअघि प्रश्न र तीनै उत्तर पढ्नुहोस्। प्रश्न-शब्दमा ध्यान दिनुहोस्: Wann? (कहिले), Wie viel? (कति), Wo? (कहाँ)।', en: 'Before the audio starts, read the question and all three answers. Look at the question word: Wann? (when), Wie viel? (how much), Wo? (where).' },
            { ne: 'प्रायः तीनै उत्तर अडियोमा सुनिन्छन्! अन्तिम वा सच्याइएको कुरा नै सही हुन्छ: "Nein, nicht um drei — um vier."', en: 'Often all three answers are mentioned in the audio! The last or corrected detail is the right one: "Nein, nicht um drei — um vier."' },
            { ne: 'सङ्ख्यामा होसियार: 24 = "vierundzwanzig" (चार-र-बीस) — पछाडिको अङ्क पहिले भनिन्छ। "halb elf" = १०:३० (११ होइन!)।', en: 'Be careful with numbers: 24 = "vierundzwanzig" (four-and-twenty) — the last digit comes first. "halb elf" = 10:30 (not 11!).' },
            { ne: 'पहिलो पटक सुन्दा उत्तर छान्नुहोस्, दोस्रो पटक जाँच्नुहोस्।', en: 'Choose your answer the first time. Use the second time to check.' },
          ],
          task: 'hoeren-1',
        },
        {
          id: 'hoeren-2',
          title: { ne: 'भाग २: सार्वजनिक घोषणा', en: 'Part 2: Announcements' },
          about: {
            ne: '४ वटा घोषणा — जस्तै रेल स्टेसन, विमानस्थल, ठूलो पसल वा सुपरमार्केटमा। हरेक घोषणाका लागि एउटा वाक्य हुन्छ: richtig (सही) कि falsch (गलत)? यो भाग एक पटक मात्र सुनाइन्छ। जाँच्ने कुरा: सार्वजनिक ठाउँको छोटो सूचनाबाट मुख्य जानकारी बुझ्ने।',
            en: '4 announcements — for example at a train station, an airport, a department store or a supermarket. For each one there is a sentence: richtig (right) or falsch (wrong)? This part is played only once. What is tested: understanding the main information in a short public announcement.',
          },
          tips: [
            { ne: 'एक पटक मात्र सुनिन्छ — त्यसैले वाक्य पहिल्यै पढेर के सुन्ने हो थाहा पाउनुहोस्।', en: 'You hear it only once — so read the sentence first and know what to listen for.' },
            { ne: 'यी शब्द चिन्नुहोस्: Gleis (प्लेटफर्म), Verspätung (ढिलाइ), Stock/Etage (तल्ला), Angebot (छुट/अफर), Ausgang (बाहिर निस्कने ढोका)।', en: 'Learn these words: Gleis (platform), Verspätung (delay), Stock/Etage (floor), Angebot (special offer), Ausgang (exit).' },
            { ne: 'सबै बुझिएन भने नआत्तिनुहोस्। एउटा सङ्ख्या वा ठाउँ मिल्यो कि मिलेन — त्यति मात्र हेर्नुहोस्।', en: 'Do not panic if you do not understand everything. Only check: does the number or place match?' },
          ],
        },
        {
          id: 'hoeren-3',
          title: { ne: 'भाग ३: फोन सन्देश', en: 'Part 3: Phone messages' },
          about: {
            ne: '५ वटा छोटा सन्देश (जस्तै Anrufbeantworter — फोनमा छोडिएको आवाज सन्देश)। हरेकमा प्रश्न र तीन उत्तर (a, b, c)। दुई पटक सुनिन्छ। जाँच्ने कुरा: कसले फोन गर्‍यो, किन, र कुन समय/ठाउँ/सङ्ख्या भन्यो।',
            en: '5 short messages (for example on an answering machine). Each has a question and three answers (a, b, c). You hear them twice. What is tested: who is calling, why, and which time, place or number they say.',
          },
          tips: [
            { ne: 'सन्देशको सुरुमा सुन्नुहोस्: "Hier ist …" — को बोल्दैछ? (डाक्टरको क्लिनिक, साथी, स्कूल…)', en: 'Listen to the start: "Hier ist …" — who is speaking? (a doctor\'s office, a friend, a school…)' },
            { ne: 'सङ्ख्या सुन्नेबित्तिकै प्रश्नपत्रको छेउमा लेखिहाल्नुहोस्।', en: 'Write numbers in the margin as soon as you hear them.' },
            { ne: 'परिवर्तनका शब्दमा ध्यान: "leider" (दुःखको कुरा), "nicht … sondern …" (… होइन, … हो), "fällt aus" (हुँदैन/रद्द)।', en: 'Watch for change words: "leider" (unfortunately), "nicht … sondern …" (not … but …), "fällt aus" (is cancelled).' },
          ],
          task: 'hoeren-3',
        },
      ],
    },

    // ───────────────────────────── LESEN ─────────────────────────────
    {
      id: 'lesen',
      title: { de: 'Lesen', ne: 'पढ्ने', en: 'Reading' },
      minutes: 25,
      about: {
        ne: '३ भाग, जम्मा १५ प्रश्न। छोटा इमेल/चिठी, विज्ञापन वा वेबसाइट, र सूचना/साइनबोर्ड पढ्नुहुन्छ। समय पर्याप्त हुन्छ — तर पहिले प्रश्न पढ्नुहोस्, अनि पाठमा उत्तर खोज्नुहोस्।',
        en: '3 parts, 15 questions in total. You read short emails or letters, ads or web pages, and notices or signs. There is enough time — but read the questions first, then look for the answer in the text.',
      },
      parts: [
        {
          id: 'lesen-1',
          title: { ne: 'भाग १: छोटा इमेल र चिठी', en: 'Part 1: Short emails and letters' },
          about: {
            ne: '२ वटा छोटा पाठ (जस्तै साथीको इमेल वा सानो चिट)। ५ वटा वाक्य: richtig कि falsch? जाँच्ने कुरा: व्यक्तिगत सन्देशको मुख्य जानकारी — को, कहिले, कहाँ, के गर्नुपर्छ।',
            en: '2 short texts (for example an email from a friend or a short note). 5 sentences: richtig or falsch? What is tested: the main information in a personal message — who, when, where, what to do.',
          },
          tips: [
            { ne: 'पहिले वाक्य पढ्नुहोस्, अनि पाठमा त्यो ठाउँ खोज्नुहोस्। उत्तरहरू प्रायः पाठकै क्रममा आउँछन्।', en: 'Read the sentence first, then find that place in the text. The answers usually come in the same order as the text.' },
            { ne: 'पाठमा अर्कै शब्द हुन सक्छ: वाक्यमा "am Abend", पाठमा "um 19 Uhr" — अर्थ उही।', en: 'The text may use different words: the sentence says "am Abend", the text says "um 19 Uhr" — same meaning.' },
            { ne: 'आफ्नो विचार होइन, पाठमा के लेखिएको छ त्यही हेर्नुहोस्।', en: 'Do not use your own opinion — only what the text says.' },
          ],
          task: 'lesen-1',
        },
        {
          id: 'lesen-2',
          title: { ne: 'भाग २: विज्ञापन र वेबसाइट', en: 'Part 2: Ads and web pages' },
          about: {
            ne: '५ वटा अवस्था। हरेकमा दुई वटा छोटा विज्ञापन वा वेबसाइट (a र b)। कुन पाठमा चाहिएको जानकारी छ — a कि b? जाँच्ने कुरा: छिटो हेरेर (पूरा नपढी) चाहिएको जानकारी भेट्टाउने।',
            en: '5 situations. For each one there are two short ads or web pages (a and b). Which one has the information the person needs — a or b? What is tested: finding the information you need quickly, without reading every word.',
          },
          tips: [
            { ne: 'पहिले अवस्था पढ्नुहोस्: व्यक्तिलाई ठ्याक्कै के चाहिएको छ? (सस्तो? शनिबार? बच्चाका लागि? अनलाइन?)', en: 'Read the situation first: what exactly does the person need? (Cheap? On Saturday? For children? Online?)' },
            { ne: 'दुवै पाठमा त्यो एउटा कुरा मात्र खोज्नुहोस्। बाँकी सबै पढ्नु पर्दैन।', en: 'Look for only that one thing in both texts. You do not need to read the rest.' },
            { ne: 'Öffnungszeiten (खुल्ने समय), Preis (मूल्य), kostenlos (निःशुल्क), Anmeldung (दर्ता) जस्ता शब्द सिक्नुहोस्।', en: 'Learn words like Öffnungszeiten (opening hours), Preis (price), kostenlos (free), Anmeldung (registration).' },
          ],
        },
        {
          id: 'lesen-3',
          title: { ne: 'भाग ३: सूचना र साइनबोर्ड', en: 'Part 3: Signs and notices' },
          about: {
            ne: '५ वटा छोटा सूचना — ढोकामा, पसलमा, डाक्टरको क्लिनिकमा, स्कूलमा। हरेकमा एउटा वाक्य: richtig कि falsch? जाँच्ने कुरा: दैनिक जीवनका सूचना (खुल्ने समय, बन्द, नयाँ कोठा…) बुझ्ने।',
            en: '5 short notices — on a door, in a shop, at a doctor\'s office, at school. Each has one sentence: richtig or falsch? What is tested: understanding everyday notices (opening hours, closed, a new room…).',
          },
          tips: [
            { ne: 'दिन र समय ध्यानले हेर्नुहोस्: Mo–Fr = सोमबारदेखि शुक्रबार, Sa = शनिबार, So = आइतबार।', en: 'Read days and times carefully: Mo–Fr = Monday to Friday, Sa = Saturday, So = Sunday.' },
            { ne: 'geöffnet / offen = खुला, geschlossen = बन्द, Feiertag = सार्वजनिक बिदा, Ruhetag = बन्द हुने दिन।', en: 'geöffnet / offen = open, geschlossen = closed, Feiertag = public holiday, Ruhetag = closing day.' },
            { ne: 'मितिमा जर्मनहरूले दिन पहिले लेख्छन्: 2.1. = २ जनवरी (फेब्रुअरी १ होइन)।', en: 'In dates, Germans write the day first: 2.1. = 2 January (not 1 February).' },
          ],
          task: 'lesen-3',
        },
      ],
    },

    // ───────────────────────────── SCHREIBEN ─────────────────────────────
    {
      id: 'schreiben',
      title: { de: 'Schreiben', ne: 'लेख्ने', en: 'Writing' },
      minutes: 20,
      about: {
        ne: '२ भाग। भाग १ मा एउटा फारम भर्नुहुन्छ। भाग २ मा करिब ३० शब्दको छोटो सन्देश (इमेल वा चिट) लेख्नुहुन्छ। उत्तर-पत्रमा सफा अक्षरले लेख्नुहोस्।',
        en: '2 parts. In Part 1 you fill in a form. In Part 2 you write a short message (email or note) of about 30 words. Write clearly on the answer sheet.',
      },
      parts: [
        {
          id: 'schreiben-1',
          title: { ne: 'भाग १: फारम भर्ने', en: 'Part 1: Filling in a form' },
          about: {
            ne: 'एउटा व्यक्तिबारे छोटो पाठ पढ्नुहुन्छ। त्यसपछि फारममा ५ वटा खाली ठाउँ भर्नुहुन्छ (जस्तै नाम, ठेगाना, जन्ममिति, मानिसको सङ्ख्या, पैसा कसरी तिर्ने)। जाँच्ने कुरा: पाठबाट सही जानकारी भेट्टाएर फारममा ठीकसँग लेख्ने।',
            en: 'You read a short text about a person. Then you fill in 5 gaps in a form (for example name, address, date of birth, number of people, how to pay). What is tested: finding the right information in the text and writing it correctly in the form.',
          },
          tips: [
            { ne: 'फारमका शब्द सिक्नुहोस्: Vorname (पहिलो नाम), Familienname/Nachname (थर), Geburtsdatum (जन्ममिति), Straße (सडक), Hausnummer (घर नम्बर), PLZ/Postleitzahl (हुलाक कोड), Wohnort (बस्ने सहर)।', en: 'Learn the form words: Vorname (first name), Familienname/Nachname (surname), Geburtsdatum (date of birth), Straße (street), Hausnummer (house number), PLZ/Postleitzahl (postcode), Wohnort (town).' },
            { ne: 'नाम र ठेगाना पाठबाट अक्षर-अक्षर ठ्याक्कै सार्नुहोस्। एउटा अक्षर गलत भए पनि अङ्क जान सक्छ।', en: 'Copy names and addresses from the text letter by letter. One wrong letter can cost the point.' },
            { ne: 'कहिलेकाहीँ एउटै शब्द वा सङ्ख्या मात्र चाहिन्छ, पूरा वाक्य होइन: "2", "bar" (नगद), "Kreditkarte"।', en: 'Often you need only one word or number, not a full sentence: "2", "bar" (cash), "Kreditkarte" (credit card).' },
            { ne: 'जर्मनमा मिति: 14.03.1995 (दिन.महिना.वर्ष)।', en: 'Dates in German: 14.03.1995 (day.month.year).' },
          ],
          // Tips only — no interactive task for the form.
        },
        {
          id: 'schreiben-2',
          title: { ne: 'भाग २: छोटो सन्देश लेख्ने', en: 'Part 2: Writing a short message' },
          about: {
            ne: 'एउटा अवस्था र ३ वटा बुँदा दिइन्छ। ती तीनै बुँदा समेटेर करिब ३० शब्दको इमेल वा चिट लेख्नुहुन्छ — सम्बोधन (Liebe …) र अन्त्य (Viele Grüße) सहित। जाँच्ने कुरा: तीनै बुँदा छन् कि छैनन्, र पाठकले बुझ्न सक्छ कि सक्दैन।',
            en: 'You get a situation and 3 points. You write an email or note of about 30 words that covers all three points — with a greeting (Liebe …) and an ending (Viele Grüße). What is tested: are all three points there, and can the reader understand you?',
          },
          tips: [
            { ne: 'हरेक बुँदाका लागि १–२ छोटा वाक्य। एउटा बुँदा छुट्यो भने धेरै अङ्क जान्छ।', en: 'Write 1–2 short sentences for each point. If you miss a point, you lose many points.' },
            { ne: 'साथीलाई: "Liebe Lena," / "Lieber Jonas," … "Viele Grüße"। अपरिचित वा कार्यालयलाई: "Sehr geehrte Damen und Herren," … "Mit freundlichen Grüßen"।', en: 'To a friend: "Liebe Lena," / "Lieber Jonas," … "Viele Grüße". To a stranger or an office: "Sehr geehrte Damen und Herren," … "Mit freundlichen Grüßen".' },
            { ne: 'धेरै लामो नलेख्नुहोस् — जति लामो, उति धेरै गल्ती। ३०–४० शब्द पर्याप्त।', en: 'Do not write too much — longer means more mistakes. 30–40 words is enough.' },
            { ne: 'अन्तिममा जाँच्नुहोस्: क्रियापद दोस्रो स्थानमा छ? नाम (noun) ठूलो अक्षरबाट सुरु भएको छ?', en: 'Check at the end: is the verb in position 2? Do nouns start with a capital letter?' },
          ],
          task: 'schreiben-2',
        },
      ],
    },

    // ───────────────────────────── SPRECHEN ─────────────────────────────
    {
      id: 'sprechen',
      title: { de: 'Sprechen', ne: 'बोल्ने', en: 'Speaking' },
      minutes: 15,
      about: {
        ne: 'सानो समूहमा हुन्छ (प्रायः ४ जना परीक्षार्थी, २ जना परीक्षक)। ३ भाग: आफ्नो परिचय दिने; कुनै विषयमा प्रश्न सोध्ने र जवाफ दिने; अनुरोध गर्ने र जवाफ दिने। तपाईं परीक्षकसँग मात्र होइन, अरू परीक्षार्थीसँग पनि बोल्नुहुन्छ।',
        en: 'It happens in a small group (usually 4 candidates, 2 examiners). 3 parts: introduce yourself; ask and answer questions about a topic; make a request and react to one. You talk not only with the examiners but also with the other candidates.',
      },
      parts: [
        {
          id: 'sprechen-1',
          title: { ne: 'भाग १: आफ्नो परिचय', en: 'Part 1: Introducing yourself' },
          about: {
            ne: 'कार्डमा शब्दहरू हुन्छन्: Name? Alter? Land? Wohnort? Sprachen? Beruf? Hobby? — त्यसका आधारमा आफ्नो परिचय दिनुहुन्छ। त्यसपछि परीक्षकले केही हिज्जे गर्न (जस्तै आफ्नो नाम) र एउटा सङ्ख्या (जस्तै फोन नम्बर) भन्न लगाउँछन्।',
            en: 'A card shows words: Name? Alter? Land? Wohnort? Sprachen? Beruf? Hobby? — you introduce yourself with them. Then the examiner asks you to spell something (for example your name) and to say a number (for example your phone number).',
          },
          tips: [
            { ne: 'यी ७ वाक्य घरमै तयार पारेर कण्ठ गर्नुहोस् — यो सबैभन्दा सजिलो अङ्क हो।', en: 'Prepare these 7 sentences at home and learn them by heart — these are the easiest points.' },
            { ne: 'जर्मन वर्णमाला अभ्यास गर्नुहोस्, विशेष गरी आफ्नो नाम र सहरको हिज्जे।', en: 'Practise the German alphabet, especially spelling your name and your town.' },
            { ne: 'फोन नम्बर अङ्क-अङ्क गरी बिस्तारै भन्नुहोस्: "null – eins – sieben – sechs …"।', en: 'Say your phone number slowly, digit by digit: "null – eins – sieben – sechs …".' },
            { ne: 'बिस्तारै र स्पष्ट बोल्नुहोस्। छिटो बोल्नु जरुरी छैन।', en: 'Speak slowly and clearly. You do not need to be fast.' },
          ],
          task: 'sprechen-1',
        },
        {
          id: 'sprechen-2',
          title: { ne: 'भाग २: प्रश्न सोध्ने र जवाफ दिने', en: 'Part 2: Asking and answering' },
          about: {
            ne: 'एउटा विषय हुन्छ (जस्तै "Essen und Trinken")। तपाईं एउटा कार्ड तान्नुहुन्छ — त्यसमा एउटा शब्द हुन्छ (जस्तै "Frühstück")। त्यो शब्द प्रयोग गरेर छेउको व्यक्तिलाई प्रश्न सोध्नुहुन्छ; उहाँले जवाफ दिनुहुन्छ। त्यसपछि उहाँले अर्कोलाई सोध्नुहुन्छ। प्रायः दुई चरण, दुई फरक विषयमा।',
            en: 'There is a topic (for example "Essen und Trinken"). You take a card — it shows one word (for example "Frühstück"). You use that word to ask the person next to you a question; they answer. Then they ask the next person. Usually two rounds, with two different topics.',
          },
          tips: [
            { ne: 'प्रश्नमा कार्डको शब्द हुनैपर्छ। W-प्रश्न (Was? Wann? Wo?) वा हो/होइन प्रश्न (Trinken Sie …?) दुवै ठीक।', en: 'Your question must use the word on the card. A W-question (Was? Wann? Wo?) or a yes/no question (Trinken Sie …?) — both are fine.' },
            { ne: 'जवाफ छोटो तर पूरा वाक्यमा दिनुहोस्: "Ja." मात्र होइन, "Ja, ich trinke gern Kaffee."', en: 'Answer in a short but full sentence: not just "Ja.", but "Ja, ich trinke gern Kaffee."' },
            { ne: 'प्रश्न बुझिएन भने: "Wie bitte? Noch einmal, bitte." — यो पूरै सामान्य हो।', en: 'If you do not understand the question: "Wie bitte? Noch einmal, bitte." — this is completely normal.' },
          ],
          task: 'sprechen-2',
        },
        {
          id: 'sprechen-3',
          title: { ne: 'भाग ३: अनुरोध गर्ने र जवाफ दिने', en: 'Part 3: Making requests' },
          about: {
            ne: 'तपाईं एउटा कार्ड तान्नुहुन्छ — त्यसमा चित्र (वा शब्द) हुन्छ, जस्तै झ्याल, पानी, कलम। त्यसको बारेमा छेउको व्यक्तिलाई नम्र अनुरोध गर्नुहुन्छ। उहाँले जवाफ दिनुहुन्छ (वा केही गर्नुहुन्छ)। त्यसपछि उल्टो। जाँच्ने कुरा: सजिलो, नम्र अनुरोध गर्न र त्यसको जवाफ दिन सक्ने।',
            en: 'You take a card — it shows a picture (or a word), for example a window, water, a pen. You make a polite request about it to the person next to you. They react (in words or by doing it). Then the other way round. What is tested: making a simple, polite request and reacting to one.',
          },
          tips: [
            { ne: 'तीन ढाँचा कण्ठ गर्नुहोस्: "Können Sie bitte …?", "Geben Sie mir bitte …", "Ich möchte bitte …"।', en: 'Learn three patterns by heart: "Können Sie bitte …?", "Geben Sie mir bitte …", "Ich möchte bitte …".' },
            { ne: '"bitte" कहिल्यै नबिर्सनुहोस् — यो नम्रताको मुख्य शब्द हो।', en: 'Never forget "bitte" — it is the key word for being polite.' },
            { ne: 'जवाफका लागि: "Ja, gern." / "Hier, bitte." / "Ja, natürlich." / "Tut mir leid, …"।', en: 'To react: "Ja, gern." / "Hier, bitte." / "Ja, natürlich." / "Tut mir leid, …".' },
            { ne: 'चित्रको ठ्याक्कै शब्द आएन भने पनि ठीक छ — अर्थपूर्ण अनुरोध भए पुग्छ।', en: 'It is OK if you do not know the exact word for the picture — a sensible request is enough.' },
          ],
          task: 'sprechen-3',
        },
      ],
    },
  ],

  // ═════════════════════════════ PRACTICE TASKS (original content) ═════════════════════════════
  tasks: {
    'hoeren-1': {
      type: 'listening',
      instructions: {
        ne: '६ वटा छोटा कुराकानी सुन्नुहोस्। हरेक कुराकानी दुई पटक सुनिन्छ। सुन्नुअघि प्रश्न र उत्तरहरू पढ्नुहोस्। सही उत्तर छान्नुहोस्: a, b वा c।',
        en: 'Listen to 6 short conversations. You hear each one twice. Read the question and answers before you listen. Choose the right answer: a, b or c.',
      },
      plays: 2,
      items: [
        {
          id: 'h1-1',
          lines: [
            { speaker: 'lakshmi', de: 'Guten Tag. Ich möchte vier Brötchen, bitte.' },
            { speaker: 'schmidt', de: 'Gern. Sonst noch etwas?' },
            { speaker: 'lakshmi', de: 'Ja, ein Brot. Was kostet das zusammen?' },
            { speaker: 'schmidt', de: 'Das macht drei Euro fünfzig, bitte.' },
            { speaker: 'lakshmi', de: 'Drei Euro fünfzehn?' },
            { speaker: 'schmidt', de: 'Nein, drei Euro fünfzig.' },
          ],
          question: { de: 'Wie viel bezahlt die Frau?', ne: 'महिलाले कति तिर्छिन्?', en: 'How much does the woman pay?' },
          options: ['3,15 €', '3,50 €', '4,50 €'],
          answer: 1,
          explain: {
            ne: 'पसलेले सच्याउँछन्: "fünfzig" = ५०, "fünfzehn" = १५। त्यसैले ३,५० युरो।',
            en: 'The seller corrects her: "fünfzig" = 50, "fünfzehn" = 15. So 3.50 euros.',
          },
        },
        {
          id: 'h1-2',
          lines: [
            { speaker: 'lakshmi', de: 'Entschuldigung, fährt der Zug nach München von Gleis acht?' },
            { speaker: 'schmidt', de: 'Nein, heute nicht. Heute fährt er von Gleis elf.' },
            { speaker: 'lakshmi', de: 'Gleis elf? Vielen Dank!' },
          ],
          question: { de: 'Von welchem Gleis fährt der Zug nach München?', ne: 'म्युनिख जाने रेल कुन प्लेटफर्मबाट छुट्छ?', en: 'Which platform does the train to Munich leave from?' },
          options: ['Gleis 11', 'Gleis 8', 'Gleis 1'],
          answer: 0,
          explain: {
            ne: '"Gleis acht" आशाको प्रश्न हो; जवाफ "Nein … Gleis elf" हो। elf = ११।',
            en: '"Gleis acht" is Asha\'s question; the answer is "Nein … Gleis elf". elf = 11.',
          },
        },
        {
          id: 'h1-3',
          lines: [
            { speaker: 'schmidt', de: 'Praxis Dr. Becker, guten Tag.' },
            { speaker: 'lakshmi', de: 'Guten Tag, hier ist Lakshmi Shrestha. Ich brauche einen Termin, bitte.' },
            { speaker: 'schmidt', de: 'Geht es am Dienstag um neun Uhr?' },
            { speaker: 'lakshmi', de: 'Am Dienstag kann ich leider nicht. Geht es am Mittwoch?' },
            { speaker: 'schmidt', de: 'Ja, am Mittwoch um halb elf.' },
            { speaker: 'lakshmi', de: 'Gut, vielen Dank!' },
          ],
          question: { de: 'Wann hat die Frau einen Termin?', ne: 'महिलाको अपोइन्टमेन्ट कहिले छ?', en: 'When is the woman\'s appointment?' },
          options: ['Dienstag, 9:00 Uhr', 'Mittwoch, 10:30 Uhr', 'Mittwoch, 11:30 Uhr'],
          answer: 1,
          explain: {
            ne: 'मङ्गलबार मिल्दैन। "halb elf" = ११ को आधा बाटो = १०:३०।',
            en: 'Tuesday does not work. "halb elf" = half way to eleven = 10:30.',
          },
        },
        {
          id: 'h1-4',
          lines: [
            { speaker: 'weber', de: 'Guten Morgen! Achtung, der Deutschkurs ist heute nicht in Raum zwölf.' },
            { speaker: 'lakshmi', de: 'Nicht in Raum zwölf? Wo denn?' },
            { speaker: 'weber', de: 'In Raum zwanzig, im zweiten Stock.' },
          ],
          question: { de: 'Wo ist der Deutschkurs heute?', ne: 'आज जर्मन कक्षा कहाँ छ?', en: 'Where is the German course today?' },
          options: ['in Raum 12', 'in Raum 2', 'in Raum 20'],
          answer: 2,
          explain: {
            ne: 'zwölf = १२ (आज होइन), zwanzig = २०। "zweiten Stock" तल्ला हो, कोठा होइन।',
            en: 'zwölf = 12 (not today), zwanzig = 20. "zweiten Stock" is the floor, not the room.',
          },
        },
        {
          id: 'h1-5',
          lines: [
            { speaker: 'jonas', de: 'Hallo Asha! Gehen wir morgen ins Kino? Der Film beginnt um acht.' },
            { speaker: 'lakshmi', de: 'Gern! Treffen wir uns um Viertel vor acht vor dem Kino?' },
            { speaker: 'jonas', de: 'Super, bis morgen!' },
          ],
          question: { de: 'Wann treffen sich Asha und Jonas?', ne: 'आशा र जोनास कति बजे भेट्छन्?', en: 'What time do Asha and Jonas meet?' },
          options: ['um 7:45 Uhr', 'um 8:00 Uhr', 'um 8:15 Uhr'],
          answer: 0,
          explain: {
            ne: 'फिल्म ८ बजे सुरु हुन्छ, तर भेट "Viertel vor acht" = ८ बज्न १५ मिनेट बाँकी = ७:४५।',
            en: 'The film starts at 8, but they meet at "Viertel vor acht" = a quarter to eight = 7:45.',
          },
        },
        {
          id: 'h1-6',
          lines: [
            { speaker: 'schmidt', de: 'Restaurant Linde, guten Abend.' },
            { speaker: 'lakshmi', de: 'Guten Abend. Ich möchte einen Tisch für Samstag reservieren.' },
            { speaker: 'schmidt', de: 'Gern. Für wie viele Personen?' },
            { speaker: 'lakshmi', de: 'Für vier … nein, Entschuldigung, für fünf Personen.' },
            { speaker: 'schmidt', de: 'Gut, also fünf Personen am Samstag.' },
          ],
          question: { de: 'Für wie viele Personen reserviert die Frau?', ne: 'महिलाले कति जनाका लागि टेबल बुक गर्छिन्?', en: 'How many people does the woman book a table for?' },
          options: ['für vier Personen', 'für fünf Personen', 'für sechs Personen'],
          answer: 1,
          explain: {
            ne: 'उनी पहिले "vier" भन्छिन्, तर सच्याउँछिन्: "nein … fünf"। सच्याइएको कुरा नै सही।',
            en: 'She first says "vier", then corrects herself: "nein … fünf". The corrected detail is the right one.',
          },
        },
      ],
    },

    'hoeren-3': {
      type: 'listening',
      instructions: {
        ne: '३ वटा फोन सन्देश सुन्नुहोस्। हरेक सन्देश दुई पटक सुनिन्छ। सही उत्तर छान्नुहोस्: a, b वा c।',
        en: 'Listen to 3 phone messages. You hear each message twice. Choose the right answer: a, b or c.',
      },
      plays: 2,
      items: [
        {
          id: 'h3-1',
          lines: [
            { speaker: 'schmidt', de: 'Guten Tag, Frau Gurung, hier ist die Praxis Dr. Becker. Ihr Termin am Donnerstag um zehn Uhr geht leider nicht. Bitte kommen Sie am Freitag, auch um zehn Uhr. Auf Wiederhören!' },
          ],
          question: { de: 'Wann soll Frau Gurung in die Praxis kommen?', ne: 'श्रीमती गुरुङ क्लिनिकमा कहिले आउनुपर्छ?', en: 'When should Ms Gurung come to the doctor\'s office?' },
          options: ['Freitag, 10 Uhr', 'Donnerstag, 10 Uhr', 'Freitag, 12 Uhr'],
          answer: 0,
          explain: {
            ne: 'बिहिबार "leider nicht" (मिल्दैन)। नयाँ दिन शुक्रबार, समय उही — "auch um zehn Uhr"।',
            en: 'Thursday is "leider nicht" (not possible). The new day is Friday, same time — "auch um zehn Uhr".',
          },
        },
        {
          id: 'h3-2',
          lines: [
            { speaker: 'lena', de: 'Hallo Asha, hier ist Lena. Wir treffen uns heute nicht im Café am Markt, sondern im Café Mia. Das ist in der Bahnhofstraße vierzehn. Bis um drei, tschüss!' },
          ],
          question: { de: 'Wo ist das Café Mia?', ne: 'Café Mia कहाँ छ?', en: 'Where is Café Mia?' },
          options: ['am Markt', 'Bahnhofstraße 40', 'Bahnhofstraße 14'],
          answer: 2,
          explain: {
            ne: '"nicht … sondern …" = "… होइन, … हो"। vierzehn = १४ (vierzig = ४० हुन्थ्यो)।',
            en: '"nicht … sondern …" = "not … but …". vierzehn = 14 (vierzig would be 40).',
          },
        },
        {
          id: 'h3-3',
          lines: [
            { speaker: 'weber', de: 'Guten Tag, hier ist Frau Weber von der Sprachschule. Der Deutschkurs am Montag fällt leider aus. Wir machen am Dienstag weiter, wie immer um neun Uhr. Bitte bringen Sie Ihr Buch mit. Vielen Dank!' },
          ],
          question: { de: 'Wann ist der nächste Deutschkurs?', ne: 'अर्को जर्मन कक्षा कहिले छ?', en: 'When is the next German class?' },
          options: ['Montag, 9 Uhr', 'Dienstag, 9 Uhr', 'Dienstag, 10 Uhr'],
          answer: 1,
          explain: {
            ne: '"fällt aus" = हुँदैन (रद्द)। त्यसैले सोमबार होइन — मङ्गलबार, "wie immer" (सधैँ जस्तै) ९ बजे।',
            en: '"fällt aus" = is cancelled. So not Monday — Tuesday, at 9 "wie immer" (as always).',
          },
        },
      ],
    },

    'lesen-1': {
      type: 'reading',
      instructions: {
        ne: 'दुई वटा छोटा पाठ पढ्नुहोस्। हरेक वाक्य richtig (सही) हो कि falsch (गलत)? पहिले वाक्य पढ्नुहोस्, अनि पाठमा उत्तर खोज्नुहोस्।',
        en: 'Read two short texts. Is each sentence richtig (right) or falsch (wrong)? Read the sentence first, then find the answer in the text.',
      },
      texts: [
        {
          id: 'l1-email',
          de: 'Liebe Asha,\n\nwie geht es dir? Am Samstag habe ich Geburtstag. Ich mache eine kleine Party bei mir zu Hause. Kommst du auch? Die Party beginnt um 19 Uhr. Jonas und Tim kommen auch.\n\nDu musst nichts mitbringen, aber ich brauche Hilfe in der Küche. Kannst du schon um 17 Uhr kommen? Meine Adresse ist Gartenstraße 8.\n\nBitte schreib mir bis Donnerstag.\n\nLiebe Grüße\nLena',
          ne: 'प्रिय आशा,\n\nतिमीलाई कस्तो छ? शनिबार मेरो जन्मदिन हो। म घरमै सानो पार्टी गर्दैछु। तिमी पनि आउँछौ? पार्टी साँझ ७ बजे सुरु हुन्छ। जोनास र टिम पनि आउँदैछन्।\n\nतिमीले केही ल्याउनु पर्दैन, तर मलाई भान्सामा सहयोग चाहिन्छ। के तिमी ५ बजे नै आउन सक्छौ? मेरो ठेगाना Gartenstraße 8 हो।\n\nकृपया बिहिबारसम्म मलाई जवाफ लेख।\n\nमायासहित\nलेना',
          en: 'Dear Asha,\n\nhow are you? It is my birthday on Saturday. I am having a small party at my home. Are you coming too? The party starts at 7 p.m. Jonas and Tim are coming too.\n\nYou do not have to bring anything, but I need help in the kitchen. Can you come at 5 p.m. already? My address is Gartenstraße 8.\n\nPlease write to me by Thursday.\n\nLove,\nLena',
          items: [
            { id: 'l1-1', statement: 'Lena hat am Samstag Geburtstag.', answer: true,
              explain: { ne: '"Am Samstag habe ich Geburtstag." — ठ्याक्कै लेखिएको छ।', en: '"Am Samstag habe ich Geburtstag." — it says exactly this.' } },
            { id: 'l1-2', statement: 'Die Party ist in einem Restaurant.', answer: false,
              explain: { ne: 'पार्टी "bei mir zu Hause" — लेनाको घरमा हो।', en: 'The party is "bei mir zu Hause" — at Lena\'s home.' } },
            { id: 'l1-3', statement: 'Asha soll Essen mitbringen.', answer: false,
              explain: { ne: '"Du musst nichts mitbringen" = केही ल्याउनु पर्दैन।', en: '"Du musst nichts mitbringen" = you do not have to bring anything.' } },
            { id: 'l1-4', statement: 'Asha soll schon um 17 Uhr kommen.', answer: true,
              explain: { ne: 'लेनालाई भान्सामा सहयोग चाहिन्छ: "Kannst du schon um 17 Uhr kommen?"', en: 'Lena needs help in the kitchen: "Kannst du schon um 17 Uhr kommen?"' } },
            { id: 'l1-5', statement: 'Asha soll bis Freitag antworten.', answer: false,
              explain: { ne: 'शुक्रबार होइन — "bis Donnerstag" = बिहिबारसम्म।', en: 'Not Friday — "bis Donnerstag" = by Thursday.' } },
          ],
        },
        {
          id: 'l1-note',
          de: 'Hallo Asha,\n\nich bin heute bis 18 Uhr bei der Arbeit. Kannst du bitte mein Paket nehmen? Der Postbote kommt am Vormittag. Ich hole das Paket heute Abend bei dir ab.\n\nDanke!\nJonas',
          ne: 'नमस्ते आशा,\n\nम आज साँझ ६ बजेसम्म काममा छु। के तिमी मेरो पार्सल बुझिदिन सक्छौ? हुलाकी (पार्सल ल्याउने मान्छे) बिहानतिर आउँछ। म आज बेलुका तिमीकहाँ आएर पार्सल लैजान्छु।\n\nधन्यवाद!\nजोनास',
          en: 'Hi Asha,\n\nI am at work until 6 p.m. today. Can you please take my parcel? The postman comes in the morning. I will pick up the parcel from you this evening.\n\nThanks!\nJonas',
          items: [
            { id: 'l1-6', statement: 'Jonas arbeitet heute bis 18 Uhr.', answer: true,
              explain: { ne: '"ich bin heute bis 18 Uhr bei der Arbeit" — १८ बजे = साँझ ६ बजे।', en: '"ich bin heute bis 18 Uhr bei der Arbeit" — 18 Uhr = 6 p.m.' } },
            { id: 'l1-7', statement: 'Der Postbote kommt am Nachmittag.', answer: false,
              explain: { ne: '"am Vormittag" = बिहानतिर (दिउँसोअघि)। Nachmittag = दिउँसो/अपराह्न।', en: '"am Vormittag" = in the morning (before noon). Nachmittag = afternoon.' } },
            { id: 'l1-8', statement: 'Asha soll das Paket zur Post bringen.', answer: false,
              explain: { ne: 'आशाले पार्सल बुझ्ने मात्र हो ("nehmen")। पोस्टमा लैजानु पर्दैन।', en: 'Asha only has to take the parcel ("nehmen"). She does not bring it to the post office.' } },
            { id: 'l1-9', statement: 'Jonas holt das Paket am Abend ab.', answer: true,
              explain: { ne: '"Ich hole das Paket heute Abend bei dir ab." — "abholen" = लिन आउनु।', en: '"Ich hole das Paket heute Abend bei dir ab." — "abholen" = to pick up.' } },
          ],
        },
      ],
    },

    'lesen-3': {
      type: 'reading',
      instructions: {
        ne: 'सूचनाहरू पढ्नुहोस्। हरेक वाक्य richtig (सही) हो कि falsch (गलत)? दिन, समय र मिति ध्यानले हेर्नुहोस्।',
        en: 'Read the notices. Is each sentence richtig (right) or falsch (wrong)? Look carefully at days, times and dates.',
      },
      texts: [
        {
          id: 'l3-praxis',
          de: 'Praxis Dr. Becker\nSprechzeiten:\nMo, Di, Do: 8–12 Uhr und 15–18 Uhr\nMi, Fr: 8–12 Uhr\n\nVom 22.12. bis 02.01. ist die Praxis geschlossen.\nIn dringenden Fällen: Dr. Wolf, Tel. 0821 456789',
          ne: 'डा. बेकरको क्लिनिक\nजाँच गर्ने समय:\nसोम, मङ्गल, बिहि: बिहान ८–१२ बजे र दिउँसो ३–६ बजे\nबुध, शुक्र: बिहान ८–१२ बजे\n\n२२ डिसेम्बरदेखि २ जनवरीसम्म क्लिनिक बन्द रहन्छ।\nधेरै जरुरी परेमा: डा. वोल्फ, फोन 0821 456789',
          en: 'Dr Becker\'s practice\nConsultation hours:\nMon, Tue, Thu: 8–12 and 15–18\nWed, Fri: 8–12\n\nThe practice is closed from 22 December to 2 January.\nIn urgent cases: Dr Wolf, phone 0821 456789',
          items: [
            { id: 'l3-1', statement: 'Am Mittwochnachmittag ist die Praxis geöffnet.', answer: false,
              explain: { ne: 'बुधबार (Mi) बिहान ८–१२ मात्र खुला। दिउँसो बन्द।', en: 'On Wednesday (Mi) it is open only 8–12. Closed in the afternoon.' } },
            { id: 'l3-2', statement: 'Am 28. Dezember ist die Praxis geschlossen.', answer: true,
              explain: { ne: '२८ डिसेम्बर "22.12. bis 02.01." भित्र पर्छ — बन्द।', en: '28 December is inside "22.12. bis 02.01." — closed.' } },
          ],
        },
        {
          id: 'l3-supermarkt',
          de: 'Frischmarkt\nÖffnungszeiten:\nMontag bis Samstag 7–21 Uhr\nSonntag und an Feiertagen geschlossen',
          ne: 'फ्रिसमार्केट (सुपरमार्केट)\nखुल्ने समय:\nसोमबारदेखि शनिबारसम्म बिहान ७ – राति ९ बजे\nआइतबार र सार्वजनिक बिदाका दिन बन्द',
          en: 'Frischmarkt (supermarket)\nOpening hours:\nMonday to Saturday 7 a.m. – 9 p.m.\nClosed on Sundays and public holidays',
          items: [
            { id: 'l3-3', statement: 'Man kann am Sonntag im Frischmarkt einkaufen.', answer: false,
              explain: { ne: '"Sonntag … geschlossen" — आइतबार बन्द। जर्मनीमा धेरैजसो पसल आइतबार बन्द हुन्छन्।', en: '"Sonntag … geschlossen" — closed on Sunday. In Germany most shops are closed on Sundays.' } },
            { id: 'l3-4', statement: 'Am Samstag ist der Frischmarkt bis 21 Uhr offen.', answer: true,
              explain: { ne: '"Montag bis Samstag 7–21 Uhr" — शनिबार पनि राति ९ बजेसम्म।', en: '"Montag bis Samstag 7–21 Uhr" — Saturday too, until 9 p.m.' } },
          ],
        },
        {
          id: 'l3-sprachschule',
          de: 'Sprachschule Lingua\n\nLiebe Kursteilnehmerinnen und Kursteilnehmer,\nder Kurs A1 ist ab Montag in Raum 5 im 2. Stock.\nDer Aufzug ist leider kaputt. Bitte nehmen Sie die Treppe.',
          ne: 'लिङ्गुआ भाषा विद्यालय\n\nप्रिय विद्यार्थीहरू,\nसोमबारदेखि A1 कक्षा दोस्रो तल्लाको कोठा नं. ५ मा हुन्छ।\nदुःखको कुरा, लिफ्ट बिग्रेको छ। कृपया भर्‍याङ प्रयोग गर्नुहोस्।',
          en: 'Lingua Language School\n\nDear course participants,\nfrom Monday the A1 course is in room 5 on the 2nd floor.\nUnfortunately the lift is broken. Please take the stairs.',
          items: [
            { id: 'l3-5', statement: 'Der Kurs A1 ist ab Montag im zweiten Stock.', answer: true,
              explain: { ne: '"in Raum 5 im 2. Stock" — "2. Stock" = "zweiten Stock" = दोस्रो तल्ला।', en: '"in Raum 5 im 2. Stock" — "2. Stock" = "zweiten Stock" = second floor.' } },
            { id: 'l3-6', statement: 'Man kann den Aufzug benutzen.', answer: false,
              explain: { ne: '"Der Aufzug ist leider kaputt" — लिफ्ट बिग्रेको छ।', en: '"Der Aufzug ist leider kaputt" — the lift is broken.' } },
          ],
        },
      ],
    },

    'schreiben-2': {
      type: 'message',
      instructions: {
        ne: 'तल दिइएको अवस्था पढ्नुहोस्। तीनै बुँदाबारे लेख्नुहोस् (हरेकका लागि १–२ वाक्य)। सम्बोधन र अन्त्य नबिर्सनुहोस्। करिब ३० शब्द। लेखिसकेपछि नमुना उत्तरसँग दाँज्नुहोस्।',
        en: 'Read the situation below. Write about all three points (1–2 sentences for each). Do not forget the greeting and the ending. About 30 words. When you finish, compare with the model answer.',
      },
      situation: {
        ne: 'तपाईं र तपाईंकी साथी लेना शुक्रबार सँगै जर्मन कक्षाको तयारी (पढाइ) गर्ने कुरा भएको थियो। तर तपाईं शुक्रबार आउन सक्नुहुन्न। लेनालाई छोटो इमेल लेख्नुहोस्।',
        en: 'You and your friend Lena planned to study together for the German course on Friday. But you cannot come on Friday. Write a short email to Lena.',
      },
      points: [
        { ne: 'शुक्रबार आउन सक्नुहुन्न भनेर लेख्नुहोस्।', en: 'Say that you cannot come on Friday.' },
        { ne: 'किन आउन सक्नुहुन्न, कारण लेख्नुहोस्।', en: 'Give the reason.' },
        { ne: 'सँगै पढ्न अर्को दिन प्रस्ताव गर्नुहोस्।', en: 'Suggest another day to study together.' },
      ],
      frames: [
        'Liebe Lena,',
        'Lieber Jonas,',
        'Hallo …,',
        'leider kann ich am … nicht kommen.',
        'Ich habe am … einen Termin beim Arzt.',
        'Ich muss am … arbeiten.',
        'Können wir am … zusammen lernen?',
        'Hast du am … Zeit?',
        'Viele Grüße',
        'Liebe Grüße',
      ],
      model: 'Liebe Lena,\n\nleider kann ich am Freitag nicht kommen. Ich habe um 15 Uhr einen Termin beim Arzt. Können wir am Samstag zusammen lernen? Vielleicht um 10 Uhr bei mir?\n\nViele Grüße\nAsha',
    },

    'sprechen-1': {
      type: 'intro-script',
      instructions: {
        ne: 'परीक्षामा कार्डमा यी शब्द हुन्छन्। हरेकका लागि आफ्नो जानकारी राखेर एउटा वाक्य बनाउनुहोस्। आफ्नो पूरा परिचय ठूलो स्वरमा भन्ने अभ्यास गर्नुहोस् — घडी हेर्नुहोस्: करिब १ मिनेट। अन्तिममा परीक्षकको थप प्रश्नको अभ्यास गर्नुहोस्।',
        en: 'In the exam, a card shows these words. For each one, make a sentence with your own information. Practise saying your whole introduction out loud — check the time: about 1 minute. At the end, practise the examiner\'s extra questions.',
      },
      fields: [
        { key: 'name', keyword: 'Name?', label: { ne: 'नाम', en: 'Name' }, frame: 'Ich heiße {value}.', example: 'Lakshmi Shrestha' },
        { key: 'alter', keyword: 'Alter?', label: { ne: 'उमेर', en: 'Age' }, frame: 'Ich bin {value} Jahre alt.', example: '28' },
        { key: 'land', keyword: 'Land?', label: { ne: 'देश (कहाँबाट)', en: 'Country (where from)' }, frame: 'Ich komme aus {value}.', example: 'Nepal' },
        { key: 'wohnort', keyword: 'Wohnort?', label: { ne: 'बसोबास गर्ने ठाउँ', en: 'Where you live' }, frame: 'Ich wohne in {value}.', example: 'Köln' },
        // CHECK: "Nepali" vs. "Nepalesisch" — both are used for the language; "Nepali" is common and in Duden.
        { key: 'sprachen', keyword: 'Sprachen?', label: { ne: 'भाषाहरू', en: 'Languages' }, frame: 'Ich spreche {value}.', example: 'Nepali, Englisch und ein bisschen Deutsch' },
        { key: 'beruf', keyword: 'Beruf?', label: { ne: 'पेशा / काम', en: 'Job' }, frame: 'Ich bin {value} von Beruf.', example: 'Krankenschwester' },
        { key: 'hobby', keyword: 'Hobby?', label: { ne: 'सोख / रुचि', en: 'Hobby' }, frame: 'Mein Hobby ist {value}.', example: 'Kochen' },
      ],
      followUps: [
        { de: 'Buchstabieren Sie bitte Ihren Namen.', ne: 'कृपया आफ्नो नामको हिज्जे गर्नुहोस्।', en: 'Please spell your name.',
          model: 'A – S – H – A. Asha. Und G – U – R – U – N – G. Gurung.' },
        { de: 'Wie ist Ihre Telefonnummer?', ne: 'तपाईंको फोन नम्बर कति हो?', en: 'What is your phone number?',
          model: 'Meine Telefonnummer ist 0176 2345891.' },
        { de: 'Wie ist Ihre Adresse?', ne: 'तपाईंको ठेगाना के हो?', en: 'What is your address?',
          model: 'Ich wohne in der Bahnhofstraße 14 in Köln.' },
        { de: 'Wie ist die Postleitzahl?', ne: 'हुलाक कोड (पोस्टल कोड) कति हो?', en: 'What is the postcode?',
          model: 'Die Postleitzahl ist 86150.' },
        { de: 'Wie lange lernen Sie schon Deutsch?', ne: 'तपाईं कति समयदेखि जर्मन सिक्दै हुनुहुन्छ?', en: 'How long have you been learning German?',
          model: 'Ich lerne seit sechs Monaten Deutsch.' },
      ],
    },

    'sprechen-2': {
      type: 'question-cards',
      instructions: {
        ne: 'विषय र कार्डको शब्द हेर्नुहोस्। त्यो शब्द प्रयोग गरेर एउटा प्रश्न सोध्नुहोस् (ठूलो स्वरमा)। त्यसपछि त्यो प्रश्नको छोटो जवाफ आफैँ दिनुहोस्। अन्तिममा नमुनासँग दाँज्नुहोस्। परीक्षामा प्रायः "Sie" प्रयोग हुन्छ, तर "du" पनि मिल्छ।',
        en: 'Look at the topic and the word on the card. Ask a question with that word (out loud). Then give a short answer to the question yourself. At the end, compare with the model. In the exam people usually use "Sie", but "du" is also OK.',
      },
      // CHECK: Goethe accepts both du and Sie in Teil 2; Sie-forms used here as in most prep material.
      decks: [
        {
          topic: 'Essen und Trinken',
          cards: [
            { word: 'Frühstück', question: 'Was essen Sie zum Frühstück?', answer: 'Ich esse Brot mit Butter und trinke Tee.',
              meaning: { ne: 'बिहानको खाजामा तपाईं के खानुहुन्छ? — म बटरसहित पाउरोटी खान्छु र चिया पिउँछु।', en: 'What do you eat for breakfast? — I eat bread with butter and drink tea.' } },
            { word: 'Lieblingsessen', question: 'Was ist Ihr Lieblingsessen?', answer: 'Mein Lieblingsessen ist Dal Bhat.',
              meaning: { ne: 'तपाईंको मनपर्ने खाना के हो? — मेरो मनपर्ने खाना दालभात हो।', en: 'What is your favourite food? — My favourite food is dal bhat.' } },
            { word: 'Kaffee', question: 'Trinken Sie gern Kaffee?', answer: 'Nein, ich trinke lieber Tee mit Milch.',
              meaning: { ne: 'तपाईंलाई कफी मन पर्छ? — होइन, मलाई दूध चिया बढी मन पर्छ।', en: 'Do you like coffee? — No, I prefer tea with milk.' } },
            { word: 'Obst', question: 'Welches Obst essen Sie gern?', answer: 'Ich esse gern Äpfel und Bananen.',
              meaning: { ne: 'तपाईंलाई कुन फलफूल मन पर्छ? — मलाई स्याउ र केरा मन पर्छ।', en: 'Which fruit do you like? — I like apples and bananas.' } },
            { word: 'Abendessen', question: 'Wann essen Sie zu Abend?', answer: 'Ich esse um sieben Uhr zu Abend.',
              meaning: { ne: 'तपाईं बेलुकाको खाना कति बजे खानुहुन्छ? — म साँझ ७ बजे खाना खान्छु।', en: 'When do you have dinner? — I have dinner at seven o\'clock.' } },
          ],
        },
        {
          topic: 'Freizeit',
          cards: [
            { word: 'Wochenende', question: 'Was machen Sie am Wochenende?', answer: 'Am Wochenende gehe ich spazieren.',
              meaning: { ne: 'सप्ताहान्तमा तपाईं के गर्नुहुन्छ? — सप्ताहान्तमा म घुम्न (हिँड्न) जान्छु।', en: 'What do you do at the weekend? — At the weekend I go for a walk.' } },
            { word: 'Sport', question: 'Machen Sie gern Sport?', answer: 'Ja, ich gehe gern schwimmen.',
              meaning: { ne: 'तपाईंलाई खेलकुद/व्यायाम मन पर्छ? — हो, मलाई पौडी खेल्न मन पर्छ।', en: 'Do you like doing sport? — Yes, I like going swimming.' } },
            { word: 'Kino', question: 'Gehen Sie oft ins Kino?', answer: 'Nein, nicht oft. Ich sehe Filme lieber zu Hause.',
              meaning: { ne: 'तपाईं प्रायः सिनेमा हेर्न जानुहुन्छ? — होइन, धेरै होइन। मलाई घरमै फिल्म हेर्न बढी मन पर्छ।', en: 'Do you often go to the cinema? — No, not often. I prefer watching films at home.' } },
            { word: 'Musik', question: 'Welche Musik hören Sie gern?', answer: 'Ich höre gern nepalesische Musik.',
              meaning: { ne: 'तपाईंलाई कस्तो सङ्गीत सुन्न मन पर्छ? — मलाई नेपाली गीत सुन्न मन पर्छ।', en: 'What music do you like listening to? — I like listening to Nepali music.' } },
            { word: 'Urlaub', question: 'Wohin fahren Sie im Urlaub?', answer: 'Im Urlaub fahre ich nach Nepal.',
              meaning: { ne: 'बिदामा तपाईं कहाँ जानुहुन्छ? — बिदामा म नेपाल जान्छु।', en: 'Where do you go on holiday? — On holiday I go to Nepal.' } },
          ],
        },
        {
          topic: 'Wohnen',
          cards: [
            { word: 'Wohnung', question: 'Wie groß ist Ihre Wohnung?', answer: 'Meine Wohnung hat zwei Zimmer.',
              meaning: { ne: 'तपाईंको फ्ल्याट कत्रो छ? — मेरो फ्ल्याटमा दुई वटा कोठा छन्।', en: 'How big is your flat? — My flat has two rooms.' } },
            { word: 'Küche', question: 'Ist Ihre Küche groß?', answer: 'Nein, meine Küche ist klein, aber hell.',
              meaning: { ne: 'तपाईंको भान्सा ठूलो छ? — होइन, मेरो भान्सा सानो छ, तर उज्यालो छ।', en: 'Is your kitchen big? — No, my kitchen is small, but bright.' } },
            { word: 'Miete', question: 'Wie viel Miete bezahlen Sie?', answer: 'Ich bezahle 650 Euro im Monat.',
              meaning: { ne: 'तपाईं कति भाडा तिर्नुहुन्छ? — म महिनाको ६५० युरो तिर्छु।', en: 'How much rent do you pay? — I pay 650 euros a month.' } },
            { word: 'Nachbarn', question: 'Wie sind Ihre Nachbarn?', answer: 'Meine Nachbarn sind sehr nett.',
              meaning: { ne: 'तपाईंका छिमेकी कस्ता छन्? — मेरा छिमेकी धेरै राम्रा (मिलनसार) छन्।', en: 'What are your neighbours like? — My neighbours are very nice.' } },
            { word: 'Stadt', question: 'Wohnen Sie in der Stadt oder auf dem Land?', answer: 'Ich wohne in der Stadt, im Zentrum.',
              meaning: { ne: 'तपाईं सहरमा बस्नुहुन्छ कि गाउँमा? — म सहरमा, बीच बजारमा बस्छु।', en: 'Do you live in the city or in the countryside? — I live in the city, in the centre.' } },
          ],
        },
      ],
    },

    'sprechen-3': {
      type: 'request-cards',
      instructions: {
        ne: 'कार्डको चित्र/वस्तु हेर्नुहोस्। त्यसबारे नम्र अनुरोध ठूलो स्वरमा भन्नुहोस् ("bitte" नबिर्सनुहोस्!)। त्यसपछि जवाफ पनि अभ्यास गर्नुहोस्। परीक्षामा प्रायः "Sie" प्रयोग हुन्छ; साथीसँग "du" पनि मिल्छ।',
        en: 'Look at the picture or thing on the card. Say a polite request about it out loud (do not forget "bitte"!). Then practise the reply too. In the exam people usually use "Sie"; with a friend "du" is also OK.',
      },
      cards: [
        { id: 'fenster', thing: { ne: 'झ्याल', en: 'window' }, request: 'Können Sie bitte das Fenster aufmachen?', reply: 'Ja, natürlich.',
          meaning: { ne: 'कृपया झ्याल खोलिदिनुहुन्छ? — हजुर, अवश्य।', en: 'Could you please open the window? — Yes, of course.' } },
        { id: 'kaffee', thing: { ne: 'कफी', en: 'coffee' }, request: 'Ich möchte bitte einen Kaffee.', reply: 'Gern. Mit Milch und Zucker?',
          meaning: { ne: 'मलाई एउटा कफी चाहियो। — हुन्छ। दूध र चिनीसहित?', en: 'I would like a coffee, please. — Sure. With milk and sugar?' } },
        { id: 'kuli', thing: { ne: 'कलम (बल-पेन)', en: 'pen' }, request: 'Können Sie mir bitte Ihren Kuli geben?', reply: 'Ja, hier, bitte.',
          meaning: { ne: 'कृपया तपाईंको कलम दिनुहुन्छ? — हुन्छ, लिनुहोस्।', en: 'Could you please give me your pen? — Yes, here you are.' } },
        { id: 'wasser', thing: { ne: 'पानी', en: 'water' }, request: 'Geben Sie mir bitte ein Glas Wasser.', reply: 'Natürlich. Hier, bitte.',
          meaning: { ne: 'कृपया मलाई एक गिलास पानी दिनुहोस्। — अवश्य। लिनुहोस्।', en: 'Please give me a glass of water. — Of course. Here you are.' } },
        { id: 'handy', thing: { ne: 'मोबाइल फोन', en: 'mobile phone' }, request: 'Kann ich bitte kurz Ihr Handy benutzen?', reply: 'Tut mir leid, mein Akku ist leer.',
          meaning: { ne: 'के म एकछिन तपाईंको मोबाइल चलाउन सक्छु? — माफ गर्नुहोस्, मेरो ब्याट्री सकिएको छ।', en: 'Can I use your mobile phone for a moment, please? — Sorry, my battery is empty.' } },
        { id: 'tuer', thing: { ne: 'ढोका', en: 'door' }, request: 'Machen Sie bitte die Tür zu.', reply: 'Ja, gern.',
          meaning: { ne: 'कृपया ढोका बन्द गरिदिनुहोस्। — हुन्छ।', en: 'Please close the door. — Yes, sure.' } },
        { id: 'buch', thing: { ne: 'किताब', en: 'book' }, request: 'Kannst du mir bitte dein Buch geben?', reply: 'Ja, klar. Hier.',
          meaning: { ne: '(साथीलाई) मलाई तिम्रो किताब देऊ न। — हुन्छ, लेऊ।', en: '(to a friend) Can you give me your book, please? — Yes, sure. Here.' } },
        { id: 'hilfe', thing: { ne: 'सहयोग', en: 'help' }, request: 'Können Sie mir bitte helfen?', reply: 'Ja, gern. Was kann ich für Sie tun?',
          meaning: { ne: 'कृपया मलाई सहयोग गर्नुहुन्छ? — हुन्छ। म तपाईंका लागि के गर्न सक्छु?', en: 'Could you help me, please? — Yes, of course. What can I do for you?' } },
        { id: 'salz', thing: { ne: 'नुन', en: 'salt' }, request: 'Gib mir bitte das Salz.', reply: 'Hier, bitte.',
          meaning: { ne: '(साथीलाई) नुन देऊ न। — लेऊ।', en: '(to a friend) Pass me the salt, please. — Here you are.' } },
        { id: 'licht', thing: { ne: 'बत्ती', en: 'light' }, request: 'Können Sie bitte das Licht anmachen?', reply: 'Ja, sofort.',
          meaning: { ne: 'कृपया बत्ती बालिदिनुहुन्छ? — हुन्छ, अहिल्यै।', en: 'Could you please turn on the light? — Yes, right away.' } },
      ],
    },
  },
};
