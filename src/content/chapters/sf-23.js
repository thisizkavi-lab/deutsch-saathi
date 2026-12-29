// Part II · Chapter 23 — Telefonieren, Hotlines & klare E-Mails
export default {
  id: 'sf-23',
  level: 'II',
  unit: 'wohnen-gesundheit-aemter',
  status: 'ready',
  scene: 'phone-call',
  title: {
    de: 'Telefonieren, Hotlines & klare E-Mails',
    en: 'Phone Calls, Voicemails, Hotlines & Everyday Emails',
    ne: 'फोनमा बोल्ने, भ्वाइसमेल र स्पष्ट इमेल',
  },

  canDo: [
    {
      en: 'Answer German phone calls naturally, handle customer hotlines, and spell names with city names.',
      ne: 'जर्मन शैलीमा फोन उठाउन, कस्टमर केयरमा कुरा गर्न र सहरको नामले अक्षर छुट्याएर भन्न सक्छु।',
    },
    {
      en: 'Leave a crisp 15-second German voicemail with your name, reason, and callback number.',
      ne: 'आफ्नो नाम, कारण र फोन नम्बर सहित छोटो र स्पष्ट भ्वाइसमेल छोड्न सक्छु।',
    },
    {
      en: 'Write modern, scannable German emails and polite follow-ups without dusty textbook formulas.',
      ne: 'पुरानो किताबी शैली नराखी सफा, छिटो बुझिने आधुनिक जर्मन इमेल र फलो-अप लेख्न सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi calls her internet provider on a crackly line in Köln, spells "Shrestha" cleanly with modern German city names, and leaves a crisp voicemail for her landlord. Later she asks Jonas how to keep her follow-up email to Frau Weber warm and clear.',
    ne: 'लक्ष्मी कोलोनमा इन्टरनेट कम्पनीको कस्टमर केयरमा फोन गरेर जर्मन सहरको नाम प्रयोग गरी "Shrestha" बुझाउँछिन् अनि घरबेटीलाई स्पष्ट भ्वाइसमेल छोड्छिन्। पछि उनी जोनाससँग फ्राउ वेबरलाई पठाउने आधुनिक इमेलको शैली मिलाउँछिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Customer-service hotline & spelling out letters',
        ne: 'कस्टमर केयर फोन र अक्षर छुट्याएर भन्ने',
      },
      setting: {
        en: 'Calling the internet provider hotline on a crackly line — formal "Sie".',
        ne: 'आवाज अलि नबुझिने लाइनमा इन्टरनेट कस्टमर केयरसँग कुरा — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'phone-call',
      lines: [
        {
          id: 'd1-1',
          speaker: 'schmidt',
          de: 'Kundenservice, Schmidt am Apparat. Haben Sie Ihre Kundennummer bereit?',
          en: 'Customer service, Schmidt speaking. Do you have your customer number ready?',
          ne: 'कस्टमर केयर, श्मिट बोल्दै छु। तपाईंको कस्टमर नम्बर तयार छ?',
          focus: ['Kundennummer'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Guten Tag, hier ist Lakshmi Shrestha. Meine Nummer ist 48 29 10.',
          en: 'Hello, this is Lakshmi Shrestha. My number is 48 29 10.',
          ne: 'नमस्ते, म लक्ष्मी श्रेष्ठ बोल्दै छु। मेरो नम्बर ४८ २९ १० हो।',
          focus: ['hier ist Lakshmi Shrestha'],
        },
        {
          id: 'd1-3',
          speaker: 'schmidt',
          de: 'Die Leitung knackt etwas — könnten Sie Ihren Nachnamen kurz buchstabieren?',
          en: 'The line is crackling a bit — could you quickly spell your last name?',
          ne: 'लाइन अलि खसखस आएको छ — तपाईंको थर एकछिन अक्षर छुट्याएर भन्नुहुन्छ?',
          focus: ['Leitung', 'buchstabieren'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Gern: S wie Stuttgart, H wie Hamburg, R wie Rostock — Shrestha.',
          en: 'Sure: S as in Stuttgart, H as in Hamburg, R as in Rostock — Shrestha.',
          ne: 'हुन्छ: S स्टुटगार्टको, H ह्याम्बर्गको, R रोस्टोकको — श्रेष्ठ।',
          focus: ['S wie Stuttgart', 'H wie Hamburg'],
        },
        {
          id: 'd1-5',
          speaker: 'schmidt',
          de: 'Danke, jetzt hab ich Sie! Ich stelle Sie kurz zur Technik durch.',
          en: 'Thanks, got you now! I\'ll transfer you to tech support for a second.',
          ne: 'धन्यवाद, भेटियो! म तपाईंलाई एकछिन टेक्निकल टिममा जोडिदिन्छु।',
          focus: ['stelle Sie kurz', 'durch'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Super, und könnten Sie mir vorab noch die Vorgangsnummer geben?',
          en: 'Great, and could you give me the reference number first?',
          ne: 'एकदम राम्रो, अनि जोड्नुअघि केस नम्बर (Vorgangsnummer) दिनुहुन्छ?',
          focus: ['Vorgangsnummer'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Leaving a crisp voicemail & answering the callback',
        ne: 'स्पष्ट भ्वाइसमेल छोड्ने र कलब्याक उठाउने',
      },
      setting: {
        en: 'First Herr Schmidt\'s voicemail, then his callback an hour later — formal "Sie".',
        ne: 'पहिले हेर श्मिटको भ्वाइसमेल, अनि एक घण्टापछि उहाँको कलब्याक — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'office-desk',
      lines: [
        {
          id: 'd2-1',
          speaker: 'schmidt',
          de: 'Hier ist die Mailbox von Schmidt. Bitte sprechen Sie nach dem Signalton.',
          en: 'You\'ve reached Schmidt\'s voicemail. Please speak after the beep.',
          ne: 'यो श्मिटको भ्वाइसमेल हो। कृपया सिग्नल बजेपछि बोल्नुहोस्।',
          focus: ['Mailbox', 'nach dem Signalton'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Guten Tag, Lakshmi Shrestha hier. Bitte rufen Sie mich unter 0152 48 29 zurück.',
          spoken: 'Hallo, hier ist Lakshmi Shrestha — rufen Sie gern unter 0152 48 29 zurück.',
          en: 'Hello, this is Lakshmi Shrestha. Please call me back at 0152 48 29.',
          ne: 'नमस्ते, म लक्ष्मी श्रेष्ठ। कृपया ०१५२ ४८ २९ मा कल ब्याक गरिदिनुहोला।',
          focus: ['rufen Sie mich'],
        },
        {
          id: 'd2-3',
          speaker: 'schmidt',
          de: 'Guten Tag, Frau Shrestha! Hier ist Schmidt — danke für Ihre Nachricht.',
          en: 'Hello, Ms. Shrestha! This is Schmidt — thanks for your message.',
          ne: 'नमस्ते, फ्राउ श्रेष्ठ! म श्मिट बोल्दै छु — तपाईंको मेसेजको लागि धन्यवाद।',
          focus: ['danke für Ihre Nachricht'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Hallo, Herr Schmidt! Danke für den schnellen Rückruf — klappt Donnerstag um zehn?',
          en: 'Hello, Mr. Schmidt! Thanks for the quick callback — does Thursday at ten work?',
          ne: 'नमस्ते हेर श्मिट! छिटो फोन फर्काउनुभएकोमा धन्यवाद — बिहीबार १० बजे मिल्छ?',
          focus: ['Rückruf'],
        },
        {
          id: 'd2-5',
          speaker: 'schmidt',
          de: 'Ja, perfekt, Donnerstag zehn Uhr steht. Sonst bin ich ab zwei erreichbar.',
          en: 'Yes, perfect, Thursday at ten is set. Otherwise I\'m reachable from two onward.',
          ne: 'हजुर, बिहीबार १० बजे पक्का भयो। नत्र म २ बजेपछि फोनमा उपलब्ध हुन्छु।',
          focus: ['erreichbar'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Wunderbar, vielen Dank und auf Wiederhören!',
          en: 'Wonderful, many thanks and goodbye!',
          ne: 'एकदम राम्रो, धेरै धन्यवाद अनि फेरि कुरा गरौँला!',
          focus: ['auf Wiederhören'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Modern everyday emails & polite follow-ups',
        ne: 'छोटो-मिठो इमेल र फलो-अप लेख्ने',
      },
      setting: {
        en: 'At the study desk with Jonas, comparing a formal email to Frau Weber vs. a peer email — casual "du".',
        ne: 'पढ्ने टेबुलमा जोनाससँग औपचारिक र अनौपचारिक इमेल मिलाउँदै — सहज "du"।',
      },
      register: 'informal',
      scene: 'texting-email',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lakshmi',
          de: 'Jonas, schreibst du Dozenten noch "Sehr geehrte" oder eher "Guten Tag"?',
          en: 'Jonas, do you still write "Sehr geehrte" to lecturers or more like "Guten Tag"?',
          ne: 'जोनास, तिमी टिचरलाई इमेलमा अझै "Sehr geehrte" लेख्छौ कि "Guten Tag"?',
          focus: ['Guten Tag'],
        },
        {
          id: 'd3-2',
          speaker: 'jonas',
          de: 'Bei Frau Weber reicht locker "Guten Tag, Frau Weber," und "Viele Grüße".',
          en: 'With Frau Weber, "Guten Tag, Frau Weber," and "Viele Grüße" is totally fine.',
          ne: 'फ्राउ वेबरलाई त "Guten Tag, Frau Weber," र "Viele Grüße" मज्जाले चल्छ।',
          focus: ['Viele Grüße'],
        },
        {
          id: 'd3-3',
          speaker: 'lakshmi',
          de: 'Und der Betreff? Ich schreib "Rückfrage zum Termin am 14.05." rein.',
          en: 'And the subject line? I\'m putting "Follow-up on appointment on 14.05."',
          ne: 'अनि विषय (Betreff) मा? म "Rückfrage zum Termin am 14.05." लेख्छु।',
          focus: ['Betreff'],
        },
        {
          id: 'd3-4',
          speaker: 'jonas',
          de: 'Mega klar! Pack deine Frage direkt in den ersten Satz, nicht ans Ende.',
          en: 'Super clear! Put your question right in the first sentence, not at the end.',
          ne: 'एकदम स्पष्ट! आफ्नो मुख्य प्रश्न अन्तिममा होइन, सिधै पहिलो वाक्यमै राख।',
          focus: ['ersten Satz'],
        },
        {
          id: 'd3-5',
          speaker: 'lakshmi',
          de: 'Wenn keine Antwort kommt: "Ich wollte kurz freundlich nachhaken" klingt gut, oder?',
          en: 'If there\'s no reply: "I just wanted to kindly follow up" sounds good, right?',
          ne: 'जवाफ नआएमा "Ich wollte kurz freundlich nachhaken" भन्दा राम्रो सुनिन्छ, हैन?',
          focus: ['freundlich nachhaken'],
        },
        {
          id: 'd3-6',
          speaker: 'jonas',
          de: 'Total! Und schick mir deine Notizen einfach kurz per Mail mit "LG"!',
          en: 'Totally! And just email me your notes with a quick "LG"!',
          ne: 'एकदम! अनि मलाई चाहिँ नोट्स इमेल गर्दा सिधै "LG" लेखेर पठाइदेऊ!',
          focus: ['LG'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-23-p-1',
      de: 'Shrestha, hallo?',
      register: 'neutral',
      en: 'Shrestha speaking, hello?',
      ne: 'श्रेष्ठ बोल्दै छु, हेलो?',
      note: {
        en: 'Germans normally answer unknown phone calls with their surname first.',
        ne: 'जर्मनीमा नचिनेको फोन उठाउँदा पहिले आफ्नो थर भन्ने चलन छ।',
      },
    },
    {
      id: 'sf-23-p-2',
      de: 'Guten Tag, hier ist Lakshmi Shrestha — es geht kurz um meinen Vertrag.',
      spoken: 'Hallo, Lakshmi Shrestha hier — ich hab \'ne kurze Frage zu meinem Vertrag.',
      register: 'formal',
      en: 'Hello, this is Lakshmi Shrestha — I\'m calling briefly about my contract.',
      ne: 'नमस्ते, म लक्ष्मी श्रेष्ठ — मेरो सम्झौताबारे एकछिन कुरा गर्न फोन गरेको।',
      note: {
        en: 'Always introduce yourself with "hier ist ..." on the phone, never "ich bin ...".',
        ne: 'फोनमा आफ्नो नाम दिँदा "ich bin" होइन, "hier ist ..." भनिन्छ।',
      },
    },
    {
      id: 'sf-23-p-3',
      de: 'Ich buchstabiere kurz: S wie Stuttgart, H wie Hamburg.',
      register: 'formal',
      en: 'Let me spell it quickly: S as in Stuttgart, H as in Hamburg.',
      ne: 'म अक्षर छुट्याएर भन्छु: स्टुटगार्टको S, ह्याम्बर्गको H।',
      note: {
        en: 'Modern DIN 5009 uses German city names (classic version: A wie Anton, B wie Berta).',
        ne: 'आधुनिक जर्मनमा सहरको नामले अक्षर छुट्याइन्छ (पुरानो चलनमा A wie Anton पनि सुनिन्छ)।',
      },
    },
    {
      id: 'sf-23-p-4',
      de: 'Die Verbindung ist gerade schlecht — könnten Sie das wiederholen?',
      spoken: 'Sie sind grad abgehackt — noch mal bitte?',
      register: 'formal',
      en: 'The connection is bad right now — could you repeat that?',
      ne: 'अहिले नेटवर्क अलि कमजोर छ — फेरि भनिदिनुहुन्छ?',
      note: {
        en: 'Useful on trains or crackly hotline connections.',
        ne: 'रेलमा वा आवाज काटिने फोन लाइनमा एकदम काम लाग्छ।',
      },
    },
    {
      id: 'sf-23-p-5',
      de: 'Rufen Sie mich gern unter der 0152 48 29 zurück — ich wiederhole noch mal: 0152 48 29.',
      register: 'formal',
      en: 'Feel free to call me back at 0152 48 29 — let me repeat that: 0152 48 29.',
      ne: 'कृपया मलाई ०१५२ ४८ २९ मा फोन फर्काउनुहोला — म फेरि दोहोर्याउँछु: ०१५२ ४८ २९।',
      note: {
        en: 'On voicemails, always read your number slowly in pairs and repeat it once.',
        ne: 'भ्वाइसमेलमा आफ्नो नम्बर बिस्तारै दुई-दुई अंक मिलाएर दुईपटक भन्नु राम्रो हुन्छ।',
      },
    },
    {
      id: 'sf-23-p-6',
      de: 'Auf Wiederhören!',
      register: 'formal',
      en: 'Goodbye! (on the phone)',
      ne: 'बिदा! (फोनमा औपचारिक बिदाइ)',
      note: {
        en: 'On the phone, Germans say "Auf Wiederhören" (hear again), not "Auf Wiedersehen" (see again)!',
        ne: 'फोनमा "Auf Wiedersehen" (फेरि भेटौँला) होइन, "Auf Wiederhören" (फेरि सुनौँला) भनिन्छ।',
      },
    },
    {
      id: 'sf-23-p-7',
      de: 'Betreff: Rückfrage zum Termin am 14.05., Kundennummer 48 29 10.',
      register: 'formal',
      en: 'Subject: Question about appointment on 14.05., customer no. 48 29 10',
      ne: 'विषय: १४.०५ को अपोइन्टमेन्टबारे सोधपुछ, कस्टमर नम्बर ४८ २९ १०',
      note: {
        en: 'Put dates or customer numbers right in the subject line so your email is easy to find.',
        ne: 'विषयमै मिति वा कस्टमर नम्बर राख्दा पछि इमेल खोज्न र जवाफ पाउन सजिलो हुन्छ।',
      },
    },
    {
      id: 'sf-23-p-8',
      de: 'Guten Tag, Frau Weber,',
      spoken: 'Hallo Frau Weber,',
      register: 'formal',
      en: 'Hello Ms. Weber,',
      ne: 'नमस्ते फ्राउ वेबर,',
      note: {
        en: 'Today\'s standard warm-formal email opening — start with "Guten Tag, Frau Weber," and switch to "Hallo Frau Weber," once you\'ve emailed before.',
        ne: 'आजकल अफिस र युनिभर्सिटीमा यही आधुनिक सुरुवात चल्छ — पहिलोपटक "Guten Tag, Frau Weber," अनि चिनजान भएपछि "Hallo Frau Weber,"।',
      },
    },
    {
      id: 'sf-23-p-9',
      de: 'Ich wollte kurz freundlich nachhaken, ob meine Mail angekommen ist.',
      spoken: 'Ich wollte mal kurz nachfragen, wie der Stand ist.',
      register: 'formal',
      en: 'I just wanted to kindly follow up on whether my email arrived.',
      ne: 'मेरो इमेल पुग्यो कि भनेर एकछिन नम्र भएर फलो-अप गर्न खोजेको।',
      note: {
        en: 'Polite, warm, zero passive-aggression — works after 3–5 business days.',
        ne: '३–५ दिनसम्म जवाफ नआउँदा नरिसाई मीठो पारामा सम्झाउने उत्तम तरिका।',
      },
    },
    {
      id: 'sf-23-p-10',
      de: 'Im Anhang finden Sie das ausgefüllte Formular.',
      register: 'formal',
      en: 'Attached you\'ll find the completed form.',
      ne: 'यसै इमेलको एट्याचमेन्टमा भरिएको फारम राखेको छु।',
      note: {
        en: 'Check you actually attached the PDF before hitting send!',
        ne: 'इमेल पठाउनुअघि साँच्चै फाइल जोडियो कि जोडिएन पक्का गर्नुहोस् है!',
      },
    },
    {
      id: 'sf-23-p-11',
      de: 'Viele Grüße',
      spoken: 'Liebe Grüße',
      register: 'neutral',
      en: 'Best regards / Warm regards',
      ne: 'हार्दिक नमस्ते / शुभेच्छा',
      note: {
        en: '"Mit freundlichen Grüßen" for authorities, "Viele Grüße" or "Beste Grüße" for almost everyone else, and "Liebe Grüße" (or "LG") for friends.',
        ne: 'सरकारी अफिसमा "Mit freundlichen Grüßen", अरूतिर "Viele Grüße" वा "Beste Grüße", अनि साथीलाई "Liebe Grüße" वा "LG"।',
      },
    },
  ],

  theory: [
    {
      kind: 'say',
      title: {
        en: 'Modern German spelling table: city names (DIN 5009)',
        ne: 'फोनमा अक्षर छुट्याउने नयाँ जर्मन तरिका: सहरको नाम',
      },
      body: {
        en: 'On crackly German hotlines, spelling your name letter-by-letter can still get misheard (B/P, D/T, S/F). Germany updated its official spelling alphabet (DIN 5009) to city names — like "S wie Stuttgart" and "H wie Hamburg" — though older speakers also still use classic names like "A wie Anton" or "N wie Nordpol".',
        ne: 'फोनमा लाइन कमजोर हुँदा B/P वा D/T झुक्किन सक्छ। त्यसैले जर्मनीमा अक्षर बुझाउन सहरको नाम भनिन्छ (जस्तै S wie Stuttgart, H wie Hamburg)। पाका मान्छेले पुरानो तरिका (A wie Anton) पनि बोल्छन् — दुवै सजिलै बुझिन्छ।',
      },
      examples: [
        { de: 'L wie Leipzig, A wie Aachen, K wie Köln', en: 'L as in Leipzig, A as in Aachen, K as in Cologne', ne: 'लाइप्जिगको L, आखेनको A, कोलोनको K' },
        { de: 'S wie Stuttgart, H wie Hamburg, R wie Rostock', en: 'S as in Stuttgart, H as in Hamburg, R as in Rostock', ne: 'स्टुटगार्टको S, ह्याम्बर्गको H, रोस्टोकको R' },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'Phone German has two tiny habits that surprise newcomers',
        ne: 'जर्मन फोन शैलीका दुइटा अनौठा तर सामान्य बानी',
      },
      body: {
        en: 'First, Germans answer unknown calls with just their last name ("Shrestha?") instead of "Hello?". Second, you say "Auf Wiederhören!" instead of "Auf Wiedersehen!" when hanging up a formal call — literally "until we hear again".',
        ne: 'पहिलो, जर्मनहरू फोन उठाउँदा सिधै "हेलो" मात्र नभनी आफ्नो थर ("Shrestha?") भन्छन्। दोस्रो, औपचारिक फोन राख्दा "Auf Wiedersehen" होइन, "Auf Wiederhören" (फेरि सुनौँला) भनिन्छ।',
      },
      table: {
        caption: {
          en: 'Email greetings & sign-offs by closeness',
          ne: 'चिनजानअनुसार इमेलको सुरुवात र अन्त्य',
        },
        head: ['Who', 'Opening', 'Sign-off'],
        rows: [
          ['Authority / unknown office', 'Sehr geehrte Damen und Herren,', 'Mit freundlichen Grüßen'],
          ['Lecturer / colleague (Sie)', 'Guten Tag, Frau Weber,', 'Viele Grüße oder Beste Grüße'],
          ['Friend / classmate (du)', 'Hallo Jonas oder Hey Lena,', 'Liebe Grüße oder LG'],
        ],
      },
    },
    {
      kind: 'nepali',
      title: {
        en: 'Put your ask first — skip long warm-ups in German emails',
        ne: 'जर्मन इमेलमा लामो भूमिका नबाँधी मुख्य कुरा सुरुमै लेख्नुहोस्',
      },
      body: {
        en: 'In Nepali and South Asian English, polite emails often open with long well-wishes ("I hope this email finds you well..."). In Germany, busy readers appreciate getting straight to the point after a warm greeting: clear subject line, main ask in sentence one, friendly sign-off.',
        ne: 'हामी प्रायः इमेलको सुरुमा लामो हालखबर र औपचारिक भूमिका बाँध्छौँ। जर्मनीमा भने छोटो नमस्तेपछि पहिलो वाक्यमै मुख्य कुरा राख्दा अझ विनम्र र व्यावसायिक मानिन्छ।',
      },
      examples: [
        {
          de: 'Guten Tag, Frau Weber, ich wollte kurz fragen, ob wir den Termin verschieben können.',
          en: 'Hello Ms. Weber, I wanted to quickly ask whether we could move the appointment.',
          ne: 'नमस्ते फ्राउ वेबर, के हामी अपोइन्टमेन्ट अलि सार्न सक्छौँ भनेर सोध्न खोजेको।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Hiermit erlaube ich mir, mich nach dem Stand zu erkundigen.',
      spoken: 'Ich wollte mal kurz nachfragen, wie der Stand ist.',
      note: {
        en: 'Skip dusty relics like "Hiermit erlaube ich mir"; clear, warm German wins every time.',
        ne: '"Hiermit erlaube ich mir" जस्तो पुरानो किताबी शैली छोडेर सरल, मिठो जर्मन लेख्नुहोस्।',
      },
    },
    {
      textbook: 'Mit vorzüglicher Hochachtung',
      spoken: 'Viele Grüße',
      note: {
        en: '"Mit freundlichen Grüßen" for offices; "Viele Grüße" for almost everyone else; "LG" for friends.',
        ne: 'कार्यालयमा "Mit freundlichen Grüßen", सामान्य काममा "Viele Grüße", साथीलाई "LG"।',
      },
    },
    {
      textbook: 'Hallo, wer spricht dort?',
      spoken: 'Shrestha, hallo?',
      note: {
        en: 'Answering an unknown call with just your last name is standard German phone etiquette.',
        ne: 'नचिनेको नम्बर उठाउँदा आफ्नो थर भन्नु जर्मनीको सामान्य फोन शिष्टाचार हो।',
      },
    },
    {
      textbook: 'Könnten Sie mich bitte mit der zuständigen Abteilung verbinden?',
      spoken: 'Könnten Sie mich kurz durchstellen?',
      note: {
        en: '"durchstellen" is the everyday phone verb for transferring a call.',
        ne: 'अर्को मान्छे वा विभागमा फोन जोड्न बोलचालमा "durchstellen" भनिन्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-23-v-1',
      de: 'Betreff',
      article: 'der',
      plural: 'die Betreffe',
      pos: 'noun',
      en: 'email subject line',
      ne: 'इमेलको विषय',
      example: {
        de: 'Ein klarer Betreff spart beiden Seiten viel Zeit.',
        en: 'A clear subject line saves both sides a lot of time.',
        ne: 'स्पष्ट विषय लेख्दा दुवैतिरको धेरै समय बच्छ।',
      },
    },
    {
      id: 'sf-23-v-2',
      de: 'Anhang',
      article: 'der',
      plural: 'die Anhänge',
      pos: 'noun',
      en: 'email attachment',
      ne: 'इमेलमा जोडिएको फाइल',
      example: {
        de: 'Der Lebenslauf ist als PDF im Anhang.',
        en: 'The CV is attached as a PDF.',
        ne: 'सीभी PDF को रूपमा एट्याचमेन्टमा छ।',
      },
    },
    {
      id: 'sf-23-v-3',
      de: 'Mailbox',
      article: 'die',
      plural: 'die Mailboxen',
      pos: 'noun',
      en: 'voicemail',
      ne: 'भ्वाइसमेल',
      example: {
        de: 'Er war nicht da, also hab ich auf die Mailbox gesprochen.',
        en: 'He wasn\'t there, so I left a message on his voicemail.',
        ne: 'उहाँले फोन उठाउनुभएन, त्यसैले मैले भ्वाइसमेल छोडिदिएँ।',
      },
    },
    {
      id: 'sf-23-v-4',
      de: 'Kundennummer',
      article: 'die',
      plural: 'die Kundennummern',
      pos: 'noun',
      en: 'customer number',
      ne: 'कस्टमर नम्बर',
      example: {
        de: 'Halt am besten deine Kundennummer vor dem Anruf bereit.',
        en: 'It\'s best to keep your customer number handy before calling.',
        ne: 'फोन गर्नुअघि नै आफ्नो कस्टमर नम्बर तयार राख्नु राम्रो।',
      },
    },
    {
      id: 'sf-23-v-5',
      de: 'Rückruf',
      article: 'der',
      plural: 'die Rückrufe',
      pos: 'noun',
      en: 'callback',
      ne: 'फर्काइएको फोन (कलब्याक)',
      example: {
        de: 'Vielen Dank für Ihren schnellen Rückruf!',
        en: 'Thank you so much for your quick callback!',
        ne: 'छिटो फोन फर्काउनुभएकोमा धेरै धन्यवाद!',
      },
    },
    {
      id: 'sf-23-v-6',
      de: 'Verbindung',
      article: 'die',
      plural: 'die Verbindungen',
      pos: 'noun',
      en: 'phone connection / signal',
      ne: 'फोन कनेक्सन / नेटवर्क',
      example: {
        de: 'Im Tunnel bricht die Verbindung leider oft ab.',
        en: 'Unfortunately, the connection often drops in the tunnel.',
        ne: 'सुरुङभित्र फोनको नेटवर्क प्रायः काटिन्छ।',
      },
    },
    {
      id: 'sf-23-v-7',
      de: 'Leitung',
      article: 'die',
      plural: 'die Leitungen',
      pos: 'noun',
      en: 'phone line',
      ne: 'फोन लाइन',
      example: {
        de: 'Bleiben Sie bitte kurz in der Leitung.',
        en: 'Please stay on the line for a moment.',
        ne: 'कृपया एकछिन लाइनमै बसिरहनुहोस्।',
      },
    },
    {
      id: 'sf-23-v-8',
      de: 'durchstellen',
      pos: 'verb',
      en: 'to put through / transfer a call',
      ne: 'अर्को लाइनमा जोडिदिनु',
      example: {
        de: 'Könnten Sie mich bitte zu Frau Weber durchstellen?',
        en: 'Could you please put me through to Ms. Weber?',
        ne: 'कृपया मलाई फ्राउ वेबरसँग जोडिदिनुहुन्छ?',
      },
    },
    {
      id: 'sf-23-v-9',
      de: 'zurückrufen',
      pos: 'verb',
      en: 'to call back',
      ne: 'फोन फर्काउनु',
      example: {
        de: 'Ich bin gerade in der Vorlesung — darf ich später zurückrufen?',
        en: 'I\'m in a lecture right now — may I call back later?',
        ne: 'म अहिले क्लासमा छु — पछि फोन फर्काऊँ?',
      },
    },
    {
      id: 'sf-23-v-10',
      de: 'nachhaken',
      pos: 'verb',
      en: 'to follow up / check back in',
      ne: 'फलो-अप गर्नु / फेरि सोध्नु',
      example: {
        de: 'Nach einer Woche darf man ruhig freundlich nachhaken.',
        en: 'After a week, it\'s totally fine to follow up politely.',
        ne: 'एक हप्तापछि नम्र भएर फलो-अप गर्न मज्जाले मिल्छ।',
      },
    },
    {
      id: 'sf-23-v-11',
      de: 'erreichbar',
      pos: 'adj',
      en: 'reachable / available',
      ne: 'सम्पर्कमा उपलब्ध',
      example: {
        de: 'Ab vierzehn Uhr bin ich telefonisch wieder erreichbar.',
        en: 'From two p.m. onward I\'m reachable by phone again.',
        ne: 'दिउँसो दुई बजेपछि म फोनमा फेरि उपलब्ध हुन्छु।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'The hotline agent says the line is crackly and asks you to spell your name. Use two German cities.',
        ne: 'कस्टमर केयरले लाइन कमजोर छ, थर अक्षर छुट्याएर भन्नुहोस् भन्छन्। जर्मन सहरको नामले बुझाउनुहोस्।',
      },
      cue: { de: 'Könnten Sie Ihren Nachnamen bitte kurz buchstabieren?', speaker: 'schmidt' },
      model: { de: 'Gern: S wie Stuttgart, H wie Hamburg, R wie Rostock — Shrestha.', speaker: 'lakshmi' },
      explain: {
        en: 'Using city names ("S wie Stuttgart") makes every tricky letter crystal clear.',
        ne: 'सहरको नाम जोडेर भन्दा फोनमा जस्तो सुकै अक्षर पनि ठ्याक्कै बुझिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You hit Herr Schmidt\'s voicemail. Leave a short message with your name and callback number.',
        ne: 'हेर श्मिटको भ्वाइसमेल आयो। आफ्नो नाम र कल ब्याक नम्बर सहित छोटो सन्देश छोड्नुहोस्।',
      },
      cue: { de: 'Hier ist die Mailbox von Schmidt. Bitte sprechen Sie nach dem Signalton.', speaker: 'schmidt' },
      model: { de: 'Guten Tag, Lakshmi Shrestha hier. Rufen Sie mich gern unter 0152 48 29 zurück.', speaker: 'lakshmi' },
      explain: {
        en: 'Short, calm, and clear: name + callback request + number.',
        ne: 'नाम, कलब्याक अनुरोध र फोन नम्बर — छोटो र स्पष्ट भ्वाइसमेल।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'The connection keeps cutting out during a call. Politely ask the caller to repeat.',
        ne: 'फोनमा आवाज काटिएर आयो। नम्र भएर फेरि भनिदिन अनुरोध गर्नुहोस्।',
      },
      cue: { de: 'Wir schicken den Techniker am — äh, Moment, hören Sie mich noch?', speaker: 'schmidt' },
      model: { de: 'Entschuldigung, die Verbindung war kurz schlecht — könnten Sie das wiederholen?', speaker: 'lakshmi' },
      explain: {
        en: 'Clean and natural whenever audio breaks up on a German call.',
        ne: 'नेटवर्क कमजोर हुँदा यही वाक्यले सजिलै कुरा दोहोर्याउन लगाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You emailed Frau Weber four days ago and haven\'t heard back. Say a polite follow-up opener.',
        ne: 'चार दिनअघि फ्राउ वेबरलाई इमेल पठाउँदा जवाफ आएन। नम्र फलो-अप वाक्य भन्नुहोस्।',
      },
      cue: { de: 'Wie schreibst du denn so ein höfliches Follow-up auf Deutsch?', speaker: 'jonas' },
      model: { de: 'Ich wollte kurz freundlich nachhaken, ob meine Mail angekommen ist.', speaker: 'lakshmi' },
      explain: {
        en: '"kurz freundlich nachhaken" sounds warm, professional, and never pushy.',
        ne: '"kurz freundlich nachhaken" नरिसाई सम्झाउने एकदम सभ्य तरिका हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Herr Schmidt finishes confirming your appointment on the phone. Close the call formally.',
        ne: 'हेर श्मिटले फोनमा समय पक्का गरे। औपचारिक फोन बिदाइ गर्नुहोस्।',
      },
      cue: { de: 'Dann sehen wir uns Donnerstag um zehn. Alles Gute bis dahin!', speaker: 'schmidt' },
      model: { de: 'Vielen Dank für den schnellen Rückruf und auf Wiederhören!', speaker: 'lakshmi' },
      explain: {
        en: '"Auf Wiederhören!" is the classic formal phone goodbye.',
        ne: 'औपचारिक फोन राख्दा "Auf Wiederhören!" भन्नु सही चलन हो।',
      },
    },
  ],

  mission: {
    en: 'Spell your own first and last name aloud using German city names (DIN 5009), then record a 15-second practice voicemail on your phone saying your name, reason, and phone number twice.',
    ne: 'जर्मन सहरको नाम प्रयोग गरी आफ्नो नाम र थर ठूलो स्वरले भन्नुहोस्, अनि फोनमा १५ सेकेन्डको अभ्यास भ्वाइसमेल रेकर्ड गरेर आफैँ सुन्नुहोस्।',
  },
};
