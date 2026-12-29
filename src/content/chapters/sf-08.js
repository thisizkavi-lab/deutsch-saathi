// Part I · Chapter 08 — Wetter, Wochenende, Pläne & Verspätung
export default {
  id: 'sf-08',
  level: 'I',
  unit: 'leben-zuhause',
  status: 'ready',
  scene: 'weather-elements',
  title: {
    de: 'Wetter, Wochenende, Pläne & Verspätung',
    en: 'Small Talk, Schedules, Invites & Running Late',
    ne: 'मौसम गफ, विकएन्ड, भेट्ने प्लान र ढिला हुँदा',
  },

  canDo: [
    {
      en: 'Break the ice with weather small talk and keep Monday weekend chats rolling.',
      ne: 'मौसमको कुराबाट सजिलै गफ सुरु गर्न र सोमबार विकएन्ड कस्तो भयो भनेर कुराकानी अगाडि बढाउन सक्छु।',
    },
    {
      en: 'Invite someone casually for coffee and clarify "diesen" vs. "nächsten Freitag".',
      ne: 'सहजै कफीको निम्तो दिन र "यो शुक्रबार" कि "अर्को शुक्रबार" भनेर प्रस्ट पार्न सक्छु।',
    },
    {
      en: 'Postpone warmly with a new day and text live updates when your train runs late.',
      ne: 'अर्को दिन तोकेर नमीठो नलाग्ने गरी प्लान सार्न र रेल ढिला हुँदा छिटो अपडेट म्यासेज गर्न सक्छु।',
    },
  ],

  situation: {
    en: 'Waiting at a rainy Köln bus stop, Lakshmi bonds with Jonas over typical German weather and weekend stories. Later she sets up a casual Friday coffee with Lena and sends Hannah a live ETA when her tram is delayed.',
    ne: 'कोलोनको पानी परिरहेको बस स्टपमा लक्ष्मी जोनाससँग मौसम र विकएन्डको रमाइलो गफ गर्छिन्। पछि लेनासँग शुक्रबार कफी भेट्ने प्लान मिलाउँछिन् र रेल ढिला हुँदा हान्नालाई समयमै म्यासेज पठाउँछिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Weather icebreaker & Monday weekend chat',
        ne: 'मौसमको गफ र सोमबार विकएन्डको कुरा',
      },
      setting: {
        en: 'Monday morning at the bus stop in Köln drizzle — casual "du".',
        ne: 'सोमबार बिहान कोलोनको हल्का झरीमा बस स्टपमा — सहज "du"।',
      },
      register: 'informal',
      scene: 'weather-elements',
      lines: [
        {
          id: 'd1-1',
          speaker: 'jonas',
          de: 'Boah, typisch deutsches Wetter heute — erst Sonne, dann Regen!',
          spoken: 'Typisch deutsches Wetter — erst Sonne, dann Regen!',
          en: 'Ugh, typical German weather today — sun first, then rain!',
          ne: 'हैट, आज ठ्याक्कै जर्मनीको मौसम — पहिले घाम, अनि फेरि पानी!',
          focus: ['typisch deutsches Wetter'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Echt so! Aber gestern war es schön. Wie war dein Wochenende?',
          spoken: "Echt so! Gestern war's schön. Wie war dein Wochenende?",
          en: 'So true! Yesterday was nice though. How was your weekend?',
          ne: 'साँच्चै हो नि! तर हिजो चाहिँ राम्रो थियो। तिम्रो विकएन्ड कस्तो भयो?',
          focus: ['Wie war dein Wochenende?'],
        },
        {
          id: 'd1-3',
          speaker: 'jonas',
          de: 'Richtig entspannt! Ich war Samstag am Rhein. Und bei dir so?',
          en: 'Really chill! I was by the Rhine on Saturday. And you?',
          ne: 'एकदम आरामदायी! शनिबार राइन नदी किनार गएको थिएँ। अनि तिम्रो नि?',
          focus: ['Richtig entspannt', 'Und bei dir so?'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Voll gut! Ich hab lange ausgeschlafen und mit der WG Momos gekocht.',
          en: 'Super nice! I slept in late and cooked momos with my WG.',
          ne: 'एकदम राम्रो! म मज्जाले अबेरसम्म सुतेँ अनि WG साथीहरूसँग म:म पकाएँ।',
          focus: ['ausgeschlafen'],
        },
        {
          id: 'd1-5',
          speaker: 'jonas',
          de: 'Oh, selbst gemachte Momos? Klingt nach einem perfekten Sonntag!',
          en: 'Oh, homemade momos? Sounds like a perfect Sunday!',
          ne: 'ओहो, घरमै बनाएको म:म? गजबको आइतबार भएछ त!',
          focus: ['Klingt nach'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Total! Oh, da kommt unser Bus — endlich mal pünktlich!',
          en: 'Totally! Oh, here comes our bus — finally on time!',
          ne: 'एकदम! ल, हाम्रो बस आयो — बल्ल समयमै आएछ!',
          focus: ['endlich mal pünktlich'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Inviting for coffee & swapping WhatsApp',
        ne: 'कफी भेट्ने निम्तो र ह्वाट्सएप साटासाट',
      },
      setting: {
        en: 'Walking across the park after class with Lena — casual "du".',
        ne: 'क्लासपछि पार्कमा लेनासँग हिँड्दै गर्दा — सहज "du"।',
      },
      register: 'informal',
      scene: 'afternoon-park',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lakshmi',
          de: "Hey Lena, hast du Lust, diese Woche mal 'nen Kaffee zu trinken?",
          spoken: "Hast du Bock auf 'nen Kaffee diese Woche?",
          en: 'Hey Lena, feel like grabbing a coffee sometime this week?',
          ne: 'हे लेना, यो हप्ता कतै कफी खान जाने मन छ?',
          focus: ['hast du Lust', "'nen Kaffee"],
        },
        {
          id: 'd2-2',
          speaker: 'lena',
          de: 'Oh ja, voll gerne! Passt dir dieser Freitag nach der Uni?',
          en: 'Oh yes, I would love to! Does this Friday after uni work for you?',
          ne: 'ए हुन्छ, एकदम खुसीसाथ! युनिभर्सिटीपछि यो शुक्रबार मिल्छ?',
          focus: ['dieser Freitag'],
        },
        {
          id: 'd2-3',
          speaker: 'lakshmi',
          de: 'Meinst du diesen Freitag, also übermorgen, oder erst nächste Woche?',
          en: 'Do you mean this Friday, like the day after tomorrow, or next week?',
          ne: 'यो शुक्रबार भनेको पर्सि हो कि अर्को हप्ता?',
          focus: ['diesen Freitag', 'also übermorgen'],
        },
        {
          id: 'd2-4',
          speaker: 'lena',
          de: 'Genau, übermorgen! So gegen vier im Café um die Ecke?',
          en: 'Exactly, the day after tomorrow! Around four at the café around the corner?',
          ne: 'ठ्याक्कै, पर्सि नै! करिब चार बजेतिर कुनाको क्याफेमा भेटौँ?',
          focus: ['So gegen vier'],
        },
        {
          id: 'd2-5',
          speaker: 'lakshmi',
          de: 'Perfekt, klappt bei mir! Wollen wir schnell Nummern tauschen?',
          en: 'Perfect, works for me! Want to swap numbers real quick?',
          ne: 'एकदम ठिक छ, मलाई मिल्छ! छिट्टै नम्बर साटासाट गरौँ?',
          focus: ['klappt bei mir', 'Nummern tauschen'],
        },
        {
          id: 'd2-6',
          speaker: 'lena',
          de: 'Klar! Ich schreib dir kurz auf WhatsApp.',
          en: "Sure! I'll shoot you a quick message on WhatsApp.",
          ne: 'हुन्छ! म तिमीलाई ह्वाट्सएपमा सानो म्यासेज पठाइदिन्छु।',
          focus: ['auf WhatsApp'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Postponing warmly or texting live ETA',
        ne: 'प्लान सार्ने वा ढिला हुँदा म्यासेज गर्ने',
      },
      setting: {
        en: 'WhatsApp chat with Hannah — rescheduling to Saturday, then texting a live ETA — casual "du".',
        ne: 'हान्नासँग ह्वाट्सएप च्याट — प्लान शनिबार सारेर पछि ढिला हुँदाको अपडेट — सहज "du"।',
      },
      register: 'informal',
      scene: 'texting-email',
      lines: [
        {
          id: 'd3-1',
          speaker: 'hannah',
          de: "Hey Lakshmi, schaffen wir's heute Abend noch ins Kino?",
          en: 'Hey Lakshmi, can we still make it to the cinema tonight?',
          ne: 'हे लक्ष्मी, आज बेलुका सँगै फिल्म हेर्न भ्याउँछौँ?',
          focus: ['schaffen wir'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: "Heute schaff ich's leider nicht, aber wie wär's am Samstag?",
          en: 'I sadly cannot make it today, but how about Saturday?',
          ne: 'आज चाहिँ भ्याउँदिनँ होला, तर शनिबार कस्तो होला?',
          focus: ["schaff ich's leider nicht", "wie wär's"],
        },
        {
          id: 'd3-3',
          speaker: 'hannah',
          de: 'Samstag passt mir super! Sagen wir um drei am Neumarkt?',
          en: 'Saturday works great for me! Shall we say three at Neumarkt?',
          ne: 'शनिबार मलाई एकदम मिल्छ! तीन बजे नोइमार्क्टमा भेटौँ?',
          focus: ['passt mir super'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Sorry, meine Bahn hat Verspätung — bin zehn Minuten später da!',
          spoken: 'Sorry, Bahn hat Verspätung — bin zehn Minuten später da!',
          en: "Sorry, my tram's delayed — I'll be ten minutes late!",
          ne: 'सरी, मेरो रेल ढिला भयो — दस मिनेट ढिलो पुग्छु है!',
          focus: ['hat Verspätung', 'zehn Minuten später'],
        },
        {
          id: 'd3-5',
          speaker: 'hannah',
          de: 'Kein Stress, danke fürs Bescheidsagen! Ich warte schon mal im Café.',
          en: 'No stress, thanks for letting me know! I will go ahead and wait in the café.',
          ne: 'टेन्सन नलेऊ, खबर गरेकोमा धन्यवाद! म क्याफेमै बसेर कुर्दै गर्छु।',
          focus: ['danke fürs Bescheidsagen'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Bin gleich da! Bestell dir ruhig schon mal was.',
          en: 'Almost there! Feel free to go ahead and order something.',
          ne: 'म पुग्न लागिसकेँ! तिमी ढुक्कले पहिले नै केही अर्डर गरिराख।',
          focus: ['Bin gleich da'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-08-p-1',
      de: 'Endlich mal Sonne heute, ne?',
      register: 'informal',
      en: 'Finally some sun today, right?',
      ne: 'आज बल्ल घाम लाग्यो नि, है?',
      note: {
        en: 'Instant icebreaker in Köln and all over Germany — "ne?" invites a quick nod.',
        ne: 'जर्मनीमा मौसमको कुरा झिकेर गफ सुरु गर्ने सबैभन्दा सजिलो तरिका।',
      },
    },
    {
      id: 'sf-08-p-2',
      de: 'Typisch deutsches Wetter!',
      register: 'informal',
      en: 'Typical German weather!',
      ne: 'ठ्याक्कै जर्मनीको मौसम!',
      note: {
        en: 'Guaranteed smile when sun turns to drizzle in five minutes.',
        ne: 'पाँच मिनेटमै घाम हराएर पानी पर्दा भन्दा जो पनि हाँस्छन्।',
      },
    },
    {
      id: 'sf-08-p-3',
      de: 'Na, wie war dein Wochenende?',
      register: 'informal',
      en: 'So, how was your weekend?',
      ne: 'ल भन त, तिम्रो विकएन्ड कस्तो भयो?',
      note: {
        en: 'Every Monday morning conversation in Germany starts right here.',
        ne: 'सोमबार बिहान हरेक अफिस र युनिभर्सिटीमा यही प्रश्नबाट कुरा सुरु हुन्छ।',
      },
    },
    {
      id: 'sf-08-p-4',
      de: 'War richtig entspannt — und bei dir so?',
      register: 'informal',
      en: 'It was super chill — how about you?',
      ne: 'एकदम आरामदायी थियो — अनि तिम्रो कस्तो रह्यो?',
      note: {
        en: 'Short answer + bounce-back keeps small talk moving effortlessly.',
        ne: 'छोटो जवाफ दिएर उता सोधिहाल्दा गफगाफ सजिलै अगाडि बढ्छ।',
      },
    },
    {
      id: 'sf-08-p-5',
      de: "Hast du Lust, diese Woche mal 'nen Kaffee zu trinken?",
      spoken: "Hast du Bock auf 'nen Kaffee?",
      register: 'informal',
      en: 'Feel like grabbing a coffee sometime this week?',
      ne: 'यो हप्ता कतै कफी खान जाने मन छ?',
      note: {
        en: '"mal" makes the invite relaxed and zero-pressure.',
        ne: '"mal" थप्दा निम्तो एकदम हल्का र सहज सुनिन्छ।',
      },
    },
    {
      id: 'sf-08-p-6',
      de: 'Passt dir dieser Freitag, also übermorgen?',
      register: 'informal',
      en: 'Does this Friday, the day after tomorrow, work for you?',
      ne: 'तिमीलाई यो शुक्रबार, भनेको पर्सि मिल्छ?',
      note: {
        en: 'Adding "also übermorgen" or the date avoids any mix-up.',
        ne: '"also übermorgen" वा तारिख थप्दा कहिल्यै झुक्किँदैन।',
      },
    },
    {
      id: 'sf-08-p-7',
      de: 'Klappt bei mir! Passt mir super.',
      register: 'informal',
      en: 'Works for me! Suits me great.',
      ne: 'मलाई मिल्छ! एकदम ठिक छ।',
      note: {
        en: '"klappen" and "passen" are the two core German scheduling verbs.',
        ne: 'समय मिल्यो भन्न जर्मनमा "klappen" र "passen" सबैभन्दा बढी चल्छन्।',
      },
    },
    {
      id: 'sf-08-p-8',
      de: "Heute schaff ich's leider nicht, aber wie wär's am Samstag?",
      register: 'informal',
      en: 'I sadly cannot make it today, but how about Saturday?',
      ne: 'आज चाहिँ भ्याउँदिनँ होला, तर शनिबार कस्तो होला?',
      note: {
        en: 'Always pair a "no" with a counter-day so they know you still want to meet.',
        ne: 'आज भ्याउँदिनँ भन्दा अर्को दिन तोकिदिँदा भेट्न मन छ भन्ने देखिन्छ।',
      },
    },
    {
      id: 'sf-08-p-9',
      de: 'Sorry, meine Bahn hat Verspätung — bin zehn Minuten später da!',
      spoken: 'Sorry, bin zehn Minuten später da!',
      register: 'informal',
      en: "Sorry, my train's delayed — I'll be ten minutes late!",
      ne: 'सरी, मेरो रेल ढिला भयो — दस मिनेट ढिलो पुग्छु!',
      note: {
        en: 'Texting BEFORE the meeting time is huge for German punctuality.',
        ne: 'भेट्ने समय कट्नुअघि नै म्यासेज गर्नु जर्मनीमा धेरै राम्रो बानी मानिन्छ।',
      },
    },
    {
      id: 'sf-08-p-10',
      de: 'Danke fürs Bescheidsagen!',
      register: 'neutral',
      en: 'Thanks for letting me know!',
      ne: 'खबर गरिदिएकोमा धन्यवाद!',
      note: {
        en: 'Warm reply whenever someone texts an update or heads-up.',
        ne: 'कसैले समयमै खबर वा अपडेट पठाउँदा दिने मिठो जवाफ।',
      },
    },
    {
      id: 'sf-08-p-11',
      de: 'Können wir unseren Termin auf nächste Woche verschieben?',
      register: 'formal',
      en: 'Could we move our appointment to next week?',
      ne: 'के हामी हाम्रो भेट अर्को हप्ता सार्न सक्छौँ?',
      note: {
        en: 'Clear, polite phrasing for doctors, teachers, or offices.',
        ne: 'डाक्टर, टिचर वा अफिसको समय सार्नुपर्दा प्रयोग गर्ने वाक्य।',
      },
    },
    {
      id: 'sf-08-p-12',
      de: 'Entschuldigen Sie bitte, ich verspäte mich um etwa zehn Minuten.',
      register: 'formal',
      en: 'Excuse me, I am running about ten minutes late.',
      ne: 'माफ गर्नुहोला, म करिब दस मिनेट ढिला हुँदै छु।',
      note: {
        en: 'Formal heads-up for job interviews, appointments, or seminars.',
        ne: 'इन्टरभ्यू, अफिस वा औपचारिक भेटमा ढिला हुँदा खबर गर्ने तरिका।',
      },
    },
  ],

  theory: [
    {
      kind: 'watch',
      title: {
        en: '"diesen Freitag" vs. "nächsten Freitag" confuses Germans too!',
        ne: '"diesen Freitag" र "nächsten Freitag" मा जर्मनहरू पनि झुक्किन्छन्!',
      },
      body: {
        en: 'On Wednesday, some people call Friday two days away "nächsten Freitag", while others mean Friday of next week. Save yourself a missed meetup by adding "also übermorgen" or the exact date.',
        ne: 'बुधबारको दिन कसैले पर्सि आउने शुक्रबारलाई "nächsten Freitag" भन्छन् त कसैले अर्को हप्ताको शुक्रबारलाई। झन्झटबाट बच्न सधैँ "also übermorgen" वा तारिख थप्नुहोस्।',
      },
      examples: [
        {
          de: 'Passt dir dieser Freitag, also der 14. Mai?',
          en: 'Does this Friday, May 14th, work for you?',
          ne: 'यो शुक्रबार, १४ मे, तिमीलाई मिल्छ?',
        },
        {
          de: 'Meinst du übermorgen oder nächste Woche?',
          en: 'Do you mean the day after tomorrow or next week?',
          ne: 'पर्सि भनेको कि अर्को हप्ता?',
        },
      ],
    },
    {
      kind: 'why',
      title: {
        en: 'In Germany, text BEFORE you are late',
        ne: 'जर्मनीमा ढिला पुग्नुअघि नै म्यासेज पठाउनुहोस्',
      },
      body: {
        en: 'Being 10 minutes late because of a delayed train happens to everyone in Germany. What matters is texting before the meeting time — arriving late silently feels rude, whereas a quick "Bin 10 Min später da!" earns "Danke fürs Bescheidsagen!".',
        ne: 'रेल ढिला भएर १० मिनेट ढिलो हुनु जर्मनीमा सामान्य हो। तर समयमै म्यासेज नगर्नु चाहिँ नराम्रो मानिन्छ — भेट्ने समयअगावै "Bin 10 Min später da!" पठाइदियो भने कोही रिसाउँदैनन्।',
      },
      examples: [
        {
          de: 'Sorry, meine Bahn hat Verspätung — bin um 15:10 Uhr da!',
          en: 'Sorry, my train is delayed — I will be there at 3:10!',
          ne: 'सरी, मेरो रेल ढिला भयो — ३:१० मा आइपुग्छु!',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Keep Monday chats alive: Answer + 1 Detail + Bounce Back',
        ne: 'छोटो जवाफमा कुरा नरोक्नुहोस्: जवाफ + १ कुरा + फर्केर प्रश्न',
      },
      body: {
        en: 'Just replying "Gut" makes German small talk stop cold. Add one tiny detail ("Ich hab Momos gekocht") and bounce it back ("Und bei dir so?") — just like friendly Kathmandu chitchat.',
        ne: 'कसैले विकएन्ड कस्तो भयो सोध्दा "Gut" मात्र भन्यो भने गफ त्यहीँ रोकिन्छ। एउटा सानो कुरा थप्नुहोस् ("म:म पकाएँ") अनि "Und bei dir so?" भनेर उता सोधिहाल्नुहोस्।',
      },
      examples: [
        {
          de: 'Voll entspannt, ich war im Park — und bei dir so?',
          en: 'Super chill, I went to the park — how about you?',
          ne: 'एकदम आरामदायी, पार्क गएकी थिएँ — अनि तिम्रो नि?',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Möchtest du mit mir einen Kaffee trinken gehen?',
      spoken: "Wollen wir mal 'nen Kaffee holen?",
      note: {
        en: '"Einen" shrinks to "\'nen" in everyday speech, and "mal" keeps the invite low-pressure — "Hast du Lust auf \'nen Kaffee?" works just as well.',
        ne: 'बोलचालमा "einen" छोट्टिएर "\'nen" हुन्छ, अनि "mal" ले निम्तोलाई सहज बनाउँछ — "Hast du Lust auf \'nen Kaffee?" पनि उत्तिकै चल्छ।',
      },
    },
    {
      textbook: 'Ich komme leider zehn Minuten zu spät.',
      spoken: 'Sorry, ich komm zehn Minuten später — bin gleich da!',
      note: {
        en: 'Quick WhatsApp style (often texted as "10 Min") — sending this ahead of time shows real German respect.',
        ne: 'ह्वाट्सएपमा छिटो पठाउने चलनचल्तीको शैली — पहिल्यै खबर गर्दा सम्मान देखिन्छ।',
      },
    },
    {
      textbook: 'Hast du am kommenden Freitag Zeit?',
      spoken: 'Passt dir dieser Freitag, also übermorgen?',
      note: {
        en: 'Clarifying "also übermorgen" saves everyone from the classic Friday mix-up.',
        ne: '"also übermorgen" थप्दा कुन शुक्रबार हो भन्ने कहिल्यै भ्रम हुँदैन।',
      },
    },
    {
      textbook: 'Es tut mir leid, ich habe heute keine Zeit.',
      spoken: "Heute schaff ich's leider nicht — lass uns das verschieben!",
      note: {
        en: '"Schaff ich leider nicht" sounds warmer and shows you wish you could make it.',
        ne: '"भ्याउँदिनँ" भन्दा अलि मायालु र व्यस्त भएर नसकेको भाव आउँछ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-08-v-1',
      de: 'Wetter',
      article: 'das',
      plural: '—',
      pos: 'noun',
      en: 'weather',
      ne: 'मौसम',
      example: {
        de: 'Bei dem Wetter bleib ich lieber drin.',
        en: 'In this weather I would rather stay inside.',
        ne: 'यस्तो मौसममा म बरु भित्रै बस्छु।',
      },
    },
    {
      id: 'sf-08-v-2',
      de: 'Regen',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'rain',
      ne: 'पानी / झरी',
      example: {
        de: 'Schon wieder Regen — ich hab meinen Schirm vergessen!',
        en: 'Rain again — I forgot my umbrella!',
        ne: 'फेरि पानी पर्‍यो — मैले त छाता बिर्सेँ!',
      },
    },
    {
      id: 'sf-08-v-3',
      de: 'Sonne',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'sun',
      ne: 'घाम',
      example: {
        de: 'Endlich scheint mal wieder die Sonne!',
        en: 'Finally the sun is shining again!',
        ne: 'बल्ल फेरि घाम लाग्यो!',
      },
    },
    {
      id: 'sf-08-v-4',
      de: 'Wochenende',
      article: 'das',
      plural: 'die Wochenenden',
      pos: 'noun',
      en: 'weekend',
      ne: 'विकएन्ड (शनिबार-आइतबार)',
      example: {
        de: 'Hast du am Wochenende schon was vor?',
        en: 'Do you already have plans for the weekend?',
        ne: 'विकएन्डमा तिम्रो पहिल्यै केही प्लान छ?',
      },
    },
    {
      id: 'sf-08-v-5',
      de: 'Termin',
      article: 'der',
      plural: 'die Termine',
      pos: 'noun',
      en: 'appointment / date',
      ne: 'भेट्ने समय / अपोइन्टमेन्ट',
      example: {
        de: 'Ich hab morgen früh einen wichtigen Termin.',
        en: 'I have an important appointment tomorrow morning.',
        ne: 'भोलि बिहान मेरो एउटा जरुरी अपोइन्टमेन्ट छ।',
      },
    },
    {
      id: 'sf-08-v-6',
      de: 'Verspätung',
      article: 'die',
      plural: 'die Verspätungen',
      pos: 'noun',
      en: 'delay',
      ne: 'ढिलाइ',
      example: {
        de: 'Die S-Bahn hat heute zehn Minuten Verspätung.',
        en: 'The S-Bahn is ten minutes delayed today.',
        ne: 'आज एस-बान दस मिनेट ढिला छ।',
      },
    },
    {
      id: 'sf-08-v-7',
      de: 'Lust',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'mood / desire (to do something)',
      ne: 'मन / इच्छा',
      example: {
        de: "Hast du heute Abend Lust auf 'ne Pizza?",
        en: 'Are you in the mood for pizza tonight?',
        ne: 'आज बेलुका पिज्जा खाने मन छ?',
      },
    },
    {
      id: 'sf-08-v-8',
      de: 'entspannt',
      pos: 'adj',
      en: 'relaxed / chill',
      ne: 'आरामदायी / शान्त',
      example: {
        de: 'Mein Sonntag war echt super entspannt.',
        en: 'My Sunday was really super chill.',
        ne: 'मेरो आइतबार साँच्चै एकदम आरामदायी रह्यो।',
      },
    },
    {
      id: 'sf-08-v-9',
      de: 'pünktlich',
      pos: 'adj',
      en: 'punctual / on time',
      ne: 'समयमै / ठ्याक्क समयमा',
      example: {
        de: 'Ich versuche immer, pünktlich da zu sein.',
        en: 'I always try to be there on time.',
        ne: 'म सधैँ समयमै पुग्न कोसिस गर्छु।',
      },
    },
    {
      id: 'sf-08-v-10',
      de: 'klappen',
      pos: 'verb',
      en: 'to work out',
      ne: 'मिल्नु / बन्नु (योजना)',
      example: {
        de: 'Super, dann klappt Freitag um vier!',
        en: 'Great, then Friday at four works out!',
        ne: 'गजब, त्यसो भए शुक्रबार चार बजे मिल्यो!',
      },
    },
    {
      id: 'sf-08-v-11',
      de: 'schaffen',
      pos: 'verb',
      en: 'to manage / to make it',
      ne: 'भ्याउनु / सक्नु',
      example: {
        de: "Ich schaff's heute leider nicht mehr zur Post.",
        en: 'I sadly will not make it to the post office today.',
        ne: 'आज म हुलाक जान भ्याउँदिनँ होला।',
      },
    },
    {
      id: 'sf-08-v-12',
      de: 'verschieben',
      pos: 'verb',
      en: 'to postpone / reschedule',
      ne: 'सार्नु (समय/योजना)',
      example: {
        de: 'Können wir unser Treffen auf Sonntag verschieben?',
        en: 'Can we move our meetup to Sunday?',
        ne: 'के हामी हाम्रो भेट आइतबार सार्न सक्छौँ?',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Jonas asks how your weekend was. Answer + give one detail + bounce it back.',
        ne: 'जोनासले विकएन्ड कस्तो भयो सोध्छन्। जवाफ + एउटा सानो कुरा + फर्केर सोध्नुहोस्।',
      },
      cue: { de: 'Na Lakshmi, wie war dein Wochenende?', speaker: 'jonas' },
      model: { de: 'Richtig entspannt, ich hab Momos gekocht — und bei dir so?', speaker: 'lakshmi' },
      explain: {
        en: 'Answer + detail + "und bei dir so?" is the golden formula for small talk.',
        ne: 'छोटो जवाफ, एउटा विवरण र "und bei dir so?" ले गफलाई जीवन्त बनाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena suggests meeting "nächsten Freitag". Double-check which Friday she means.',
        ne: 'लेनाले "nächsten Freitag" भेटौँ भन्छिन्। कुन शुक्रबार हो प्रस्ट पार्नुहोस्।',
      },
      cue: { de: 'Wollen wir nächsten Freitag Kaffee trinken?', speaker: 'lena' },
      model: { de: 'Voll gern! Meinst du diesen Freitag, also übermorgen?', speaker: 'lakshmi' },
      explain: {
        en: 'Confirming "also übermorgen" prevents showing up a week apart.',
        ne: '"also übermorgen" सोधेर पक्का गर्दा झुक्किने डर रहँदैन।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah invites you out tonight, but you are busy. Decline warmly and suggest Saturday.',
        ne: 'हान्नाले आज बेलुका बोलाउँछिन्, तर तपाईं व्यस्त हुनुहुन्छ। शनिबारको प्रस्ताव राखेर मिलाउनुहोस्।',
      },
      cue: { de: 'Hast du heute Abend Zeit für einen Spaziergang?', speaker: 'hannah' },
      model: { de: "Heute schaff ich's leider nicht, aber wie wär's am Samstag?", speaker: 'lakshmi' },
      explain: {
        en: 'Offering another day shows you still really want to hang out.',
        ne: 'अर्को दिन तोकिदिँदा भेट्न मन छ भन्ने स्पष्ट देखिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Your tram is 10 minutes late. Send Hannah a quick, clear update.',
        ne: 'तपाईंको रेल १० मिनेट ढिला भयो। हान्नालाई छिटो र स्पष्ट अपडेट पठाउनुहोस्।',
      },
      cue: { de: 'Hey, ich bin schon am Neumarkt — bist du unterwegs?', speaker: 'hannah' },
      model: { de: 'Sorry, meine Bahn hat Verspätung — bin in zehn Minuten da!', speaker: 'lakshmi' },
      explain: {
        en: 'Giving an exact minute estimate ("in zehn Minuten") is what Germans appreciate most.',
        ne: 'ठ्याक्क कति मिनेट लाग्छ भनिदिँदा पर्खने मान्छेलाई धेरै सजिलो हुन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'It finally stopped raining while walking with Jonas. Drop a quick weather icebreaker.',
        ne: 'जोनाससँग हिँड्दा पानी रोकिएर घाम लाग्यो। मौसमबारे रमाइलो कुरा झिक्नुहोस्।',
      },
      cue: { de: 'Oh schau mal, die Wolken sind weg!', speaker: 'jonas' },
      model: { de: 'Endlich mal Sonne heute, ne? Typisch deutsches Wetter!', speaker: 'lakshmi' },
      explain: {
        en: 'Adding ", ne?" at the end sounds super natural in Köln and across Germany.',
        ne: 'अन्त्यमा ", ne?" राख्दा बोलचालको जर्मन एकदमै प्राकृतिक सुनिन्छ।',
      },
    },
  ],

  mission: {
    en: 'Draft one real German WhatsApp message aloud right now inviting a friend for coffee this week ("Hast du Lust, diese Woche mal \'nen Kaffee zu trinken? Passt dir ...?").',
    ne: 'यो हप्ता कुनै साथीलाई कफी भेट्न बोलाउने एउटा सानो जर्मन ह्वाट्सएप म्यासेज अहिले नै मुखले बोलेर अभ्यास गर्नुहोस् ("Hast du Lust, diese Woche mal \'nen Kaffee zu trinken? Passt dir ...?")।',
  },
};
