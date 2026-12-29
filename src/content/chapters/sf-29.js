// Part III · Chapter 29 — Aufgaben, Prioritäten & höflich Nein sagen
export default {
  id: 'sf-29',
  level: 'III',
  unit: 'arbeitsalltag',
  status: 'ready',
  scene: 'meeting-board',
  title: {
    de: 'Aufgaben, Prioritäten & höflich Nein sagen',
    en: 'Tasks, Updates, Blockers & Pushing Back Politely',
    ne: 'कामको प्राथमिकता, अपडेट र नरिसाई \'नाइँ\' भन्ने',
  },

  canDo: [
    {
      en: 'Clarify fuzzy task expectations and exact deadlines upfront before diving in.',
      ne: 'काम सुरु गर्नुअघि नै के-कति र कहिलेसम्म चाहिने हो प्रस्ट सोध्न सक्छु।',
    },
    {
      en: 'Give crisp 20-second standup updates and flag a blocker early before a deadline slips.',
      ne: '२० सेकेन्डमै छरितो कामको अपडेट दिन र कतै अड्किए समयमै खबर गर्न सक्छु।',
    },
    {
      en: 'Push back calmly with clear priority trade-offs when your plate is already full.',
      ne: 'कामको चाप धेरै हुँदा नरिसाई विकल्प देखाएर प्राथमिकता मिलाउन सक्छु।',
    },
  ],

  situation: {
    en: 'Work is picking up in Lakshmi\'s Köln office! She double-checks a task brief with Tobias, gives a crisp standup update while flagging a missing file early, and calmly negotiates priorities with senior lead Frau Weber when an urgent extra request lands on her desk.',
    ne: 'कोलोनको अफिसमा लक्ष्मीको कामको रफ्तार बढ्दै छ! उनी तोबियाससँग कामको दायरा प्रस्ट पार्छिन्, मिटिङमा छोटो अपडेट दिँदै अड्किएको कुरा समयमै बताउँछिन्, अनि सिनियर फ्राउ वेबरले अर्को जरुरी काम थप्दा शान्तसँग प्राथमिकता मिलाउँछिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Clarifying scope & exact deadlines upfront',
        ne: 'काम के-कति र कहिलेसम्म गर्ने प्रस्ट पार्ने',
      },
      setting: {
        en: '9:30 a.m., quick desk check-in with team lead Tobias — casual "du".',
        ne: 'बिहान ९:३० बजे, डेस्कमा तोबियाससँग काम बुझ्दै — सहज "du"।',
      },
      register: 'informal',
      scene: 'office-desk',
      lines: [
        {
          id: 'd1-1',
          speaker: 'tobias',
          de: 'Hey Lakshmi, könntest du diese Woche die Kundenliste für Köln aktualisieren?',
          en: 'Hey Lakshmi, could you update the Cologne client list this week?',
          ne: 'हे लक्ष्मी, यो हप्ता कोलोनको ग्राहक सूची अपडेट गरिदिन सक्छ्यौ?',
          focus: ['aktualisieren'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Klar, mach ich gern! Bis wann brauchst du das genau?',
          en: 'Sure, happy to! When exactly do you need it by?',
          ne: 'पक्का, गरिहाल्छु नि! तिमीलाई यो ठ्याक्कै कहिलेसम्म चाहिन्छ?',
          focus: ['Bis wann brauchst du das genau?'],
        },
        {
          id: 'd1-3',
          speaker: 'tobias',
          de: 'Donnerstagmittag wär super — Hauptsache, die neuen Kontakte sind schon drin.',
          en: 'Thursday noon would be great — main thing is the new contacts are in.',
          ne: 'बिहीबार दिउँसोसम्म भए गजब हुन्थ्यो — मुख्य कुरा नयाँ नम्बरहरू चढेका होऊन्।',
          focus: ['Hauptsache'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Damit wir auf demselben Stand sind: Reicht ein erster Entwurf bis Donnerstag?',
          spoken: 'Kurz zum Abgleich: Reicht erst mal ein Entwurf bis Donnerstag?',
          en: 'Just so we\'re on the same page: Is a first draft by Thursday enough?',
          ne: 'हामी दुवै प्रस्ट हुनका लागि: बिहीबारसम्म पहिलो ड्राफ्ट भए पुग्छ?',
          focus: ['Stand', 'Entwurf'],
        },
        {
          id: 'd1-5',
          speaker: 'tobias',
          de: 'Vollkommen! Das Feintuning machen wir dann kurz gemeinsam am Freitag.',
          en: 'Completely! We\'ll do the fine-tuning together quickly on Friday.',
          ne: 'एकदम पुग्छ! बाँकी मिलाउने काम शुक्रबार सँगै एकछिनमा गरौँला।',
          focus: ['Vollkommen'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Super, ich geb dir Mittwoch schon ein kurzes Update, wie es läuft.',
          en: 'Great, I\'ll give you a quick update Wednesday on how it\'s going.',
          ne: 'राम्रो, बुधबार नै कति पुग्यो भनेर छोटो अपडेट दिइहाल्छु।',
          focus: ['kurzes Update'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'When your plate is full: prioritizing calmly with Frau Weber',
        ne: 'काम धेरै हुँदा विकल्प देखाएर फ्राउ वेबरसँग प्राथमिकता मिलाउने',
      },
      setting: {
        en: '2:15 p.m., Frau Weber drops by with an urgent extra report — polite formal "Sie".',
        ne: 'दिउँसो २:१५ बजे, फ्राउ वेबर अर्को जरुरी काम लिएर आउँछिन् — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'thinking-choice',
      lines: [
        {
          id: 'd2-1',
          speaker: 'weber',
          de: 'Frau Shrestha, könnten Sie bis Freitag noch die Präsentation für München fertigmachen?',
          en: 'Ms. Shrestha, could you also finish the Munich presentation by Friday?',
          ne: 'फ्राउ श्रेष्ठ, शुक्रबारसम्म म्युनिखको प्रेजेन्टेसन पनि सकिदिन सक्नुहुन्छ?',
          focus: ['bis Freitag'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Sehr gern! Nur kurz vorab: Meine Woche ist gerade leider ziemlich voll.',
          en: 'Gladly! Just a quick heads-up upfront: My week is unfortunately pretty packed right now.',
          ne: 'खुसीसाथ! तर सानो जानकारी: यो हप्ता मेरो कामको चाप अलि धेरै छ।',
          focus: ['Nur kurz vorab'],
        },
        {
          id: 'd2-3',
          speaker: 'weber',
          de: 'Verstehe — woran arbeiten Sie gerade hauptsächlich?',
          en: 'I see — what are you mainly working on right now?',
          ne: 'बुझेँ — अहिले मुख्य कुन काममा व्यस्त हुनुहुन्छ?',
          focus: ['hauptsächlich'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Am Monatsbericht für Tobias. Ich schaffe die Folien, wenn wir den Bericht schieben.',
          en: 'On the monthly report for Tobias. I can finish the slides if we push the report.',
          ne: 'तोबियासको मासिक रिपोर्टमा। रिपोर्ट अलि पर सार्न मिल्छ भने स्लाइड शुक्रबारसम्म सकिदिन्छु।',
          focus: ['wenn wir den Bericht schieben'],
        },
        {
          id: 'd2-5',
          speaker: 'weber',
          de: 'Guter Punkt! Was denken Sie — reicht Montagmorgen für den Bericht?',
          en: 'Good point! What do you think — is Monday morning okay for the report?',
          ne: 'राम्रो कुरा! तपाईंलाई के लाग्छ — रिपोर्ट सोमबार बिहानसम्म भए चल्छ?',
          focus: ['Guter Punkt'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Ja, perfekt! Ich stimme mich kurz mit Tobias ab, dann haben Sie Freitag alles.',
          en: 'Yes, perfect! I\'ll quickly align with Tobias, then you\'ll have everything Friday.',
          ne: 'हजुर, एकदम ठिक! म तोबियाससँग एकछिन सल्लाह गर्छु, अनि शुक्रबार सबै तयार हुन्छ।',
          focus: ['stimme mich kurz', 'ab'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Crisp standup update & flagging a blocker early',
        ne: 'छोटो मिटिङ अपडेट र अड्किएको काम समयमै बताउने',
      },
      setting: {
        en: '10:00 a.m. Wednesday, quick team standup at the board with Tobias — casual "du".',
        ne: 'बुधबार बिहान १० बजे, टिम बोर्डअगाडि तोबियाससँग छोटो अपडेट — सहज "du"।',
      },
      register: 'informal',
      scene: 'meeting-board',
      lines: [
        {
          id: 'd3-1',
          speaker: 'tobias',
          de: 'Kurze Runde: Lakshmi, wie ist der Stand bei deinen beiden Aufgaben?',
          en: 'Quick round: Lakshmi, what\'s the status on your two tasks?',
          ne: 'छोटो अपडेट गरौँ: लक्ष्मी, तिम्रा दुइटा काम कति पुगे?',
          focus: ['wie ist der Stand'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Kurzes Update: Teil eins läuft nach Plan, bei Teil zwei häng ich grad fest.',
          en: 'Quick update: Part one is on track, on part two I\'m currently stuck.',
          ne: 'छोटो अपडेट: पहिलो भाग समयमै चल्दै छ, दोस्रो भागमा चाहिँ अलि अड्किएकी छु।',
          focus: ['läuft nach Plan', 'häng ich grad fest'],
        },
        {
          id: 'd3-3',
          speaker: 'tobias',
          de: 'Gut, dass du\'s früh sagst! Woran hakt es denn genau?',
          en: 'Good thing you\'re saying it early! What\'s the holdup exactly?',
          ne: 'समयमै भनेको राम्रो गर्‍यौ! ठ्याक्कै कहाँ अड्कियो नि?',
          focus: ['Woran hakt es'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Mir fehlt noch die Rückmeldung aus dem Vertrieb. Ohne die Zahlen wird\'s knapp.',
          en: 'I\'m still waiting on feedback from sales. Without those numbers it\'ll be tight.',
          ne: 'सेल्स टिमको जवाफ अझै आएको छैन। त्यो डेटाबिना समय पुग्न गाह्रो हुन्छ।',
          focus: ['Rückmeldung', 'knapp'],
        },
        {
          id: 'd3-5',
          speaker: 'tobias',
          de: 'Ich hak da gleich nach! Was hat danach bei dir gerade Prio eins?',
          en: 'I\'ll follow up right away! After that, what\'s priority one for you right now?',
          ne: 'म अहिले नै उता सोधिदिन्छु! त्यसपछि अहिले तिम्रो पहिलो प्राथमिकता के छ?',
          focus: ['Prio eins'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Frau Webers Folien bis Freitag — ich schick dir den Bericht dann Montagmorgen.',
          en: 'Frau Weber\'s slides by Friday — I\'ll send you the report Monday morning then.',
          ne: 'शुक्रबारसम्म फ्राउ वेबरको स्लाइड — तिम्रो रिपोर्ट सोमबार बिहान पठाइदिन्छु है।',
          focus: ['Montagmorgen'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-29-p-1',
      de: 'Nur damit wir auf demselben Stand sind: Bis wann brauchst du das genau?',
      register: 'informal',
      en: 'Just so we\'re on the same page: When exactly do you need this by?',
      ne: 'हामी दुवै प्रस्ट हुनका लागि: तिमीलाई यो ठ्याक्कै कहिलेसम्म चाहिन्छ?',
      note: {
        en: 'Prevents misread deadlines and makes you sound sharp and organized.',
        ne: 'सुरुमै स्पष्ट म्याद बुझ्दा पछि अन्योल हुँदैन र तपाईं व्यवस्थित देखिनुहुन्छ।',
      },
    },
    {
      id: 'sf-29-p-2',
      de: 'Reicht dir erst mal ein grober Entwurf bis Donnerstagmittag?',
      register: 'informal',
      en: 'Is a rough draft by Thursday noon enough for you first?',
      ne: 'बिहीबार दिउँसोसम्म पहिले एउटा कच्चा ड्राफ्ट भए पुग्छ?',
      note: {
        en: 'Asking if a draft ("Entwurf") works saves you hours of unnecessary polishing.',
        ne: 'ड्राफ्ट भए पुग्छ कि भनेर सुरुमै सोध्दा अनावश्यक मेहनत र समय बच्छ।',
      },
    },
    {
      id: 'sf-29-p-3',
      de: 'Kurzes Update von mir: Teil eins steht, bei Teil zwei warte ich noch auf die Zahlen.',
      register: 'neutral',
      en: 'Quick update from me: Part one is done, on part two I\'m still waiting on the numbers.',
      ne: 'मेरो छोटो अपडेट: पहिलो भाग तयार भयो, दोस्रो भागका लागि अझै डेटा कुर्दै छु।',
      note: {
        en: 'The ideal German standup structure: done + in progress + what you\'re waiting on.',
        ne: 'अफिस मिटिङमा बोल्ने उत्तम शैली: सकिएको काम + चलिरहेको काम + रोकिएको कारण।',
      },
    },
    {
      id: 'sf-29-p-4',
      de: 'Kurzes Update: Läuft alles nach Plan!',
      register: 'informal',
      en: 'Quick update: Everything\'s right on schedule!',
      ne: 'छोटो अपडेट: सबै काम योजनाअनुसार नै चल्दै छ!',
      note: {
        en: 'Clean, reassuring, and takes 3 seconds.',
        ne: 'छोटो, स्पष्ट र टिमलाई ढुक्क बनाउने अपडेट।',
      },
    },
    {
      id: 'sf-29-p-5',
      de: 'Ich häng grad an der Tabelle, weil mir noch zwei Infos fehlen.',
      register: 'informal',
      en: 'I\'m currently stuck on the spreadsheet because I\'m still missing two details.',
      ne: 'म अहिले स्प्रेडसिटमै अड्किएकी छु, किनकि दुइटा जानकारी अझै आएको छैन।',
      note: {
        en: 'Always pair a blocker with the exact reason so someone can unblock you immediately.',
        ne: 'अड्किएको कुरा भन्दा कारण पनि सँगै राखे अरूले तुरुन्तै मद्दत गर्न सक्छन्।',
      },
    },
    {
      id: 'sf-29-p-6',
      de: 'Kurze Vorwarnung: Es könnte knapp werden bis morgen — soll ich schon mal die Hälfte schicken?',
      register: 'neutral',
      en: 'Quick heads-up: Tomorrow might be tight — should I send the first half already?',
      ne: 'सानो पूर्वसूचना: भोलिसम्म अलि भ्याउन गाह्रो हुन सक्छ — अहिले नै आधा पठाइदिऊँ?',
      note: {
        en: 'Early warning + partial solution = German manager gold.',
        ne: 'समयमै खबर गर्ने र सँगै आधा समाधान दिने बानी जर्मन अफिसमा निकै रुचाइन्छ।',
      },
    },
    {
      id: 'sf-29-p-7',
      de: 'Meine Woche ist leider komplett voll. Was soll ich vorziehen?',
      spoken: 'Ich bin diese Woche leider komplett zu — was hat grad Prio?',
      register: 'informal',
      en: 'My week is completely packed, unfortunately. What should I tackle first?',
      ne: 'यो हप्ता म पूरै व्यस्त छु। पहिले कुन काम गरूँ?',
      note: {
        en: '"komplett zu sein" or "meine Woche ist voll" means "totally swamped" in everyday office German.',
        ne: 'कामले पूरै भरिँदा अफिसको बोलचालमा "ich bin komplett zu" वा "meine Woche ist voll" भनिन्छ।',
      },
    },
    {
      id: 'sf-29-p-8',
      de: 'Schaff ich gern bis Freitag, wenn wir das andere Thema auf Montag schieben.',
      register: 'neutral',
      en: 'Happy to get that done by Friday if we move the other topic to Monday.',
      ne: 'अर्को काम सोमबार सार्ने हो भने यो शुक्रबारसम्म खुसीसाथ सकिदिन्छु।',
      note: {
        en: 'Never just say a flat "Nein" — offer a clear A-or-B trade-off instead!',
        ne: 'रुखो "नाइँ" भन्नुभन्दा ए वा बी विकल्प दिँदा काम र सम्बन्ध दुवै राम्रो रहन्छ।',
      },
    },
    {
      id: 'sf-29-p-9',
      de: 'Was hat gerade Prio eins?',
      register: 'informal',
      en: 'What\'s top priority right now?',
      ne: 'अहिले पहिलो प्राथमिकता (Prio 1) के हो?',
      note: {
        en: 'Almost every modern German office shortens "Priorität" to "Prio".',
        ne: 'आधुनिक जर्मन अफिसहरूमा "Priorität" लाई छोटकरीमा "Prio" भनिन्छ।',
      },
    },
    {
      id: 'sf-29-p-10',
      de: 'Ich stimme mich kurz mit Tobias ab und melde mich gleich zurück.',
      register: 'formal',
      en: 'I\'ll quickly coordinate with Tobias and get right back to you.',
      ne: 'म तोबियाससँग एकछिन सल्लाह गरेर तुरुन्तै खबर गर्छु।',
      note: {
        en: '"sich abstimmen" is the classic German office verb for aligning with coworkers.',
        ne: 'सहकर्मीसँग कुरा मिलाउनुलाई अफिस जर्मनमा "sich abstimmen" भनिन्छ।',
      },
    },
    {
      id: 'sf-29-p-11',
      de: 'Ist das super dringend oder reicht es Anfang nächster Woche?',
      register: 'informal',
      en: 'Is this super urgent or is early next week fine?',
      ne: 'यो एकदमै जरुरी छ कि अर्को हप्ताको सुरुमा हुँदा चल्छ?',
      note: {
        en: 'Half the time, an "urgent" request actually isn\'t due today — asking saves panic!',
        ne: 'प्रायः जरुरी देखिने काम पनि अर्को हप्तासम्म चल्ने हुन्छ — एकपटक सोध्दा तनाव कम हुन्छ।',
      },
    },
    {
      id: 'sf-29-p-12',
      de: 'Nur kurz zur Info: Ich warte noch auf eine Rückmeldung, bevor ich weitermachen kann.',
      register: 'formal',
      en: 'Just a quick FYI: I\'m still waiting on a reply before I can continue.',
      ne: 'छोटो जानकारीका लागि: अगाडि बढ्नुअघि म अझै उताको जवाफ कुर्दै छु।',
      note: {
        en: 'Keeps everything transparent without blaming anyone.',
        ne: 'कसैलाई दोष नलगाई काम कहाँ रोकिएको छ भनेर प्रस्ट देखाउने तरिका।',
      },
    },
  ],

  theory: [
    {
      kind: 'nepali',
      title: {
        en: 'In Germany, saying "My plate is full" is professionalism — not rudeness!',
        ne: 'जर्मनीमा "अहिले भ्याउँदिनँ, प्राथमिकता मिलाऔँ" भन्नु असभ्य होइन, व्यावसायिकता हो!',
      },
      body: {
        en: 'Many Nepali learners feel guilty turning down an extra task from a boss, say "Yes" to everything, and end up stressed or late. In German work culture, saying "Yes" and missing a deadline breaks trust — while flagging capacity early with a clear trade-off ("Option A by Friday, or Option B?") earns huge respect.',
        ne: 'हामी प्रायः बोस वा सिनियरलाई नाइँ भन्न नमानेर सबै काममा "हुन्छ" भन्छौँ, अनि पछि समयमै नसकेर तनावमा पर्छौँ। जर्मन अफिसमा चाहिँ सबैमा "हुन्छ" भनेर ढिला गर्नुभन्दा सुरुमै आफ्नो समय बताएर "पहिले कुन गरूँ?" भनी सोध्दा झन् ठूलो विश्वास बढ्छ।',
      },
      examples: [
        {
          de: 'Beides bis Freitag wird leider zu knapp — was hat für Sie gerade höhere Priorität?',
          en: 'Both by Friday will unfortunately be too tight — which has higher priority for you right now?',
          ne: 'शुक्रबारसम्म दुवै भ्याउन अलि गाह्रो हुन्छ — तपाईंको लागि अहिले कुन बढी जरुरी छ?',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'Flag blockers at 11 a.m., never at 17:59!',
        ne: 'काम अड्कियो भने बेलुका अन्तिम मिनेट होइन, पहिल्यै भन्नुहोस्!',
      },
      body: {
        en: 'German teams hate last-minute surprises. If a file is missing or a task takes longer than expected, drop a two-sentence "Kurze Vorwarnung" early — your team lead will genuinely thank you.',
        ne: 'जर्मन टिमलाई अन्तिम घडीको आकस्मिक समस्या मन पर्दैन। फाइल नआएको वा काम ढिला हुने देखिए पहिल्यै दुई वाक्यमा "Kurze Vorwarnung" पठाउँदा म्यानेजर झन् खुसी हुन्छन्।',
      },
      examples: [
        {
          de: 'Kurze Vorwarnung: Mir fehlen noch die Daten — bis vierzehn Uhr wird es knapp.',
          en: 'Quick heads-up: I\'m still missing the data — 2 p.m. will be tight.',
          ne: 'सानो खबर: मलाई अझै डेटा आएको छैन — दिउँसो २ बजेसम्म अलि हतार हुन सक्छ।',
        },
      ],
    },
    {
      kind: 'say',
      title: {
        en: 'The 3-step polite German pushback formula',
        ne: 'नरिसाई \'नाइँ\' भन्ने ३ सजिला चरण',
      },
      body: {
        en: 'Combine warmth + honest capacity + choice. That way you sound helpful AND protect your time.',
        ne: 'मिठो सुरुवात + आफ्नो व्यस्तताको स्पष्ट कुरा + विकल्प — यति तीन कुरा मिलाउँदा तपाईं सहयोगी पनि देखिनुहुन्छ र आफ्नो समय पनि बच्छ।',
      },
      table: {
        caption: {
          en: '3-step priority pushback',
          ne: 'प्राथमिकता मिलाउने ३ चरण',
        },
        head: ['Step', 'German phrase'],
        rows: [
          ['1. Warm yes-energy', 'Mach ich sehr gern!'],
          ['2. Honest capacity', 'Meine Woche ist gerade leider ziemlich voll.'],
          ['3. Clear trade-off', 'Schaff ich bis Freitag, wenn wir den Bericht auf Montag schieben — was hat Prio?'],
        ],
      },
    },
  ],

  realTalk: [
    {
      textbook: 'Ich habe derzeit keine freien Kapazitäten.',
      spoken: 'Ich bin grad ziemlich zu — lass uns kurz priorisieren!',
      note: {
        en: 'You can also say "Mein Tisch ist voll." In German workplaces, clear capacity boundaries are respected as professionalism, NOT laziness.',
        ne: '"Mein Tisch ist voll" पनि भन्न मिल्छ। जर्मन अफिसमा आफ्नो कामको सीमा प्रस्ट भन्नु अल्छीपन होइन, जिम्मेवार व्यावसायिक बानी मानिन्छ।',
      },
    },
    {
      textbook: 'Es gibt ein Hindernis bei der Bearbeitung.',
      spoken: 'Ich häng grad fest, weil mir noch die Zahlen fehlen.',
      note: {
        en: 'Flagging blockers early is huge in German teams — surprises at 17:59 are what annoy managers.',
        ne: 'अड्किएको कुरा पहिल्यै बताउनु जर्मन टिममा निकै महत्त्वपूर्ण हुन्छ — बेलुका अन्तिम समयमा भन्नु हुँदैन।',
      },
    },
    {
      textbook: 'Welcher Aufgabe kommt die höchste Priorität zu?',
      spoken: 'Was hat grad Prio eins?',
      note: {
        en: '"Prio" is everywhere in modern German offices.',
        ne: 'आधुनिक जर्मन अफिसमा "Prio" शब्द दिनहुँ सुनिन्छ।',
      },
    },
    {
      textbook: 'Ich muss Ihnen mitteilen, dass der Termin nicht einzuhalten ist.',
      spoken: 'Kurze Vorwarnung: Bis morgen wird\'s knapp — reicht dir erst mal die Hälfte?',
      note: {
        en: 'Bringing a realistic backup plan keeps everyone calm and on your side.',
        ne: 'समस्यासँगै सानो वैकल्पिक उपाय राख्दा सबैले सजिलै बुझिदिन्छन्।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-29-v-1',
      de: 'Aufgabe',
      article: 'die',
      plural: 'die Aufgaben',
      pos: 'noun',
      en: 'task / assignment',
      ne: 'काम / जिम्मेवारी',
      example: {
        de: 'Ich schreibe mir morgens immer meine drei wichtigsten Aufgaben auf.',
        en: 'Every morning I write down my three most important tasks.',
        ne: 'बिहान म सधैँ आफ्ना तीन मुख्य काम टिपेर राख्छु।',
      },
    },
    {
      id: 'sf-29-v-2',
      de: 'Deadline',
      article: 'die',
      plural: 'die Deadlines',
      pos: 'noun',
      en: 'deadline',
      ne: 'अन्तिम म्याद (डेडलाइन)',
      example: {
        de: 'Wann genau ist unsere Deadline für den Bericht?',
        en: 'When exactly is our deadline for the report?',
        ne: 'रिपोर्ट बुझाउने हाम्रो अन्तिम म्याद ठ्याक्कै कहिले हो?',
      },
    },
    {
      id: 'sf-29-v-3',
      de: 'Priorität',
      article: 'die',
      plural: 'die Prioritäten',
      pos: 'noun',
      en: 'priority',
      ne: 'प्राथमिकता',
      example: {
        de: 'Die Kundenanfrage hat heute höchste Priorität.',
        en: 'The client inquiry has top priority today.',
        ne: 'आज ग्राहकको सोधपुछलाई पहिलो प्राथमिकता दिइएको छ।',
      },
    },
    {
      id: 'sf-29-v-4',
      de: 'Stand',
      article: 'der',
      plural: 'die Stände',
      pos: 'noun',
      en: 'current status',
      ne: 'अहिलेको अवस्था / अपडेट',
      example: {
        de: 'Wie ist der aktuelle Stand bei dem Projekt?',
        en: 'What\'s the current status on the project?',
        ne: 'प्रोजेक्टको अहिलेको अवस्था कस्तो छ?',
      },
    },
    {
      id: 'sf-29-v-5',
      de: 'Entwurf',
      article: 'der',
      plural: 'die Entwürfe',
      pos: 'noun',
      en: 'draft',
      ne: 'कच्चा ड्राफ्ट',
      example: {
        de: 'Ich schicke dir heute Nachmittag schon mal den ersten Entwurf.',
        en: 'I\'ll already send you the first draft this afternoon.',
        ne: 'म तिमीलाई आज दिउँसो नै पहिलो ड्राफ्ट पठाइदिन्छु।',
      },
    },
    {
      id: 'sf-29-v-6',
      de: 'Rückmeldung',
      article: 'die',
      plural: 'die Rückmeldungen',
      pos: 'noun',
      en: 'response / reply / feedback',
      ne: 'जवाफ / प्रतिक्रिया',
      example: {
        de: 'Danke für deine schnelle Rückmeldung!',
        en: 'Thanks for your quick reply!',
        ne: 'छिटो जवाफ पठाएकोमा धन्यवाद!',
      },
    },
    {
      id: 'sf-29-v-7',
      de: 'Kapazität',
      article: 'die',
      plural: 'die Kapazitäten',
      pos: 'noun',
      en: 'bandwidth / capacity',
      ne: 'समय र काम गर्ने क्षमता',
      example: {
        de: 'Nächste Woche habe ich wieder mehr Kapazität für neue Themen.',
        en: 'Next week I\'ll have more bandwidth again for new topics.',
        ne: 'अर्को हप्ता नयाँ काम लिन मसँग फेरि समय हुनेछ।',
      },
    },
    {
      id: 'sf-29-v-8',
      de: 'knapp',
      pos: 'adj',
      en: 'tight (time-wise) / close',
      ne: 'समय अपुग / साँघुरो',
      example: {
        de: 'Bis vierzehn Uhr wird es zeitlich leider ziemlich knapp.',
        en: 'By 2 p.m. it\'ll unfortunately be pretty tight time-wise.',
        ne: 'दिउँसो २ बजेसम्म समय अलि अपुग हुन सक्छ।',
      },
    },
    {
      id: 'sf-29-v-9',
      de: 'dringend',
      pos: 'adj',
      en: 'urgent',
      ne: 'जरुरी / अत्यावश्यक',
      example: {
        de: 'Ist die Mail dringend oder kann ich morgen früh antworten?',
        en: 'Is the email urgent or can I reply tomorrow morning?',
        ne: 'त्यो इमेल एकदमै जरुरी छ कि भोलि बिहान जवाफ दिँदा हुन्छ?',
      },
    },
    {
      id: 'sf-29-v-10',
      de: 'priorisieren',
      pos: 'verb',
      en: 'to prioritize',
      ne: 'प्राथमिकता छुट्याउनु',
      example: {
        de: 'Lass uns kurz priorisieren, was heute wirklich raus muss.',
        en: 'Let\'s quickly prioritize what really has to go out today.',
        ne: 'आज पक्कै पठाउनुपर्ने काम कुन हो, एकछिन प्राथमिकता छुट्याऔँ।',
      },
    },
    {
      id: 'sf-29-v-11',
      de: 'abstimmen',
      pos: 'verb',
      en: 'to align / coordinate',
      ne: 'सल्लाह गरेर मिलाउनु',
      example: {
        de: 'Wir stimmen die Termine kurz im Team ab.',
        en: 'We\'ll quickly align the dates within the team.',
        ne: 'हामी टिममा एकछिन सल्लाह गरेर मिति मिलाउँछौँ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Tobias hands you a vague task without a deadline. Ask cleanly when he needs it and if a draft is enough.',
        ne: 'तोबियासले म्याद नतोकी काम दिन्छन्। कहिलेसम्म चाहिने हो र ड्राफ्ट भए पुग्छ कि भनेर सोध्नुहोस्।',
      },
      cue: { de: 'Kannst du die Liste für Köln die Tage mal fertigmachen?', speaker: 'tobias' },
      model: { de: 'Klar! Bis wann brauchst du das genau — reicht erst mal ein Entwurf bis Donnerstag?', speaker: 'lakshmi' },
      explain: {
        en: 'Clarifying deadline + depth upfront prevents rework.',
        ne: 'सुरुमै म्याद र कामको स्तर प्रस्ट पार्दा पछि दोहोर्‍याएर काम गर्नुपर्दैन।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'It\'s your turn in the morning standup. Give a 15-second update: part 1 is done, part 2 is waiting on numbers.',
        ne: 'बिहानको मिटिङमा तपाईंको पालो आयो। पहिलो भाग सकियो र दोस्रो भागमा डेटा कुर्दै छु भन्नुहोस्।',
      },
      cue: { de: 'Lakshmi, wie sieht\'s bei dir heute aus?', speaker: 'tobias' },
      model: { de: 'Kurzes Update von mir: Teil eins steht, bei Teil zwei warte ich noch auf die Zahlen.', speaker: 'lakshmi' },
      explain: {
        en: 'Crisp, zero fluff, and immediately tells the team where help is needed.',
        ne: 'छोटो र स्पष्ट — टिमले तुरुन्तै स्थिति बुझ्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Your week is full and Frau Weber adds an urgent presentation for Friday. Offer a calm trade-off.',
        ne: 'हप्ताभरि काम भरिएको बेला फ्राउ वेबरले शुक्रबारको लागि अर्को काम थप्छिन्। विकल्प देखाएर शान्त जवाफ दिनुहोस्।',
      },
      cue: { de: 'Könnten Sie mir bis Freitag zusätzlich noch diese Präsentation erstellen?', speaker: 'weber' },
      model: { de: 'Das schaffe ich bis Freitag, wenn wir den Bericht schieben — was hat für Sie Priorität?', speaker: 'lakshmi' },
      explain: {
        en: 'Warm + realistic + puts the priority decision cleanly on the table.',
        ne: 'नम्र र व्यावहारिक — प्राथमिकताको निर्णय सँगै मिलेर गर्न सजिलो हुन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'A deadline tomorrow is getting tight because you\'re missing info. Give Tobias an early heads-up and offer half now.',
        ne: 'भोलिको म्याद भ्याउन गाह्रो देखियो। तोबियासलाई पहिल्यै खबर गरेर अहिले नै आधा पठाइदिने प्रस्ताव राख्नुहोस्।',
      },
      cue: { de: 'Hey, klappt das mit der Übersicht bis morgen Vormittag?', speaker: 'tobias' },
      model: { de: 'Kurze Vorwarnung: Es könnte knapp werden — soll ich dir heute schon mal die Hälfte schicken?', speaker: 'lakshmi' },
      explain: {
        en: 'Proactive heads-up + partial delivery shows real reliability.',
        ne: 'पहिल्यै जानकारी दिनु र आधा काम अगाडि पठाउनुले तपाईंको भरोसा बढाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Tobias asks if you can take on two more tasks today when you\'re completely swamped. Ask what has Prio 1.',
        ne: 'तपाईं पूरै व्यस्त हुँदा तोबियासले आजै दुइटा अरू काम थप्छन्। पहिले कुन काम गर्ने (Prio 1) सोध्नुहोस्।',
      },
      cue: { de: 'Schaffst du heute Nachmittag noch die beiden Mails und die Tabelle?', speaker: 'tobias' },
      model: { de: 'Ich bin heute leider komplett zu — was hat grad Prio eins?', speaker: 'lakshmi' },
      explain: {
        en: 'Honest, calm, and totally normal in a German team.',
        ne: 'इमानदार र शान्त — जर्मन अफिसमा यस्तो कुराकानी एकदमै सामान्य हो।',
      },
    },
  ],

  mission: {
    en: 'Say your polite priority trade-off line aloud twice ("Schaff ich gern bis Freitag, wenn wir das andere Thema auf Montag schieben — was hat gerade Prio?") until it sounds calm and effortless.',
    ne: 'विकल्प देखाएर प्राथमिकता सोध्ने वाक्य ("Schaff ich gern bis Freitag, wenn wir das andere Thema auf Montag schieben — was hat gerade Prio?") दुईपटक शान्त स्वरले ठूलो गरी अभ्यास गर्नुहोस्।',
  },
};
