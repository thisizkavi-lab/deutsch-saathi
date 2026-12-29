// Part V · Chapter 48 — Buchdeutsch vs. Straßendeutsch: Rhythmus & Abkürzungen
export default {
  id: 'sf-48',
  level: 'V',
  unit: 'echtes-deutsch',
  status: 'ready',
  scene: 'morning-street',
  title: {
    de: 'Buchdeutsch vs. Straßendeutsch: Rhythmus & Abkürzungen',
    en: 'Reading the Room, Spoken Contractions & Real Rhythm',
    ne: 'किताबी जर्मन र बाहिर बोलिने जर्मन',
  },

  canDo: [
    {
      en: 'Catch fast everyday sound drops like hab\', ham wir, \'n/\'ne/\'nen, auf\'m, and nich\' at full speed.',
      ne: 'छिटो बोलचालमा आउने hab\', ham wir, \'n/\'ne/\'nen, auf\'m र nich\' सजिलै सुनेर बुझ्न सक्छु।',
    },
    {
      en: 'Use natural German rhythm words like ne?, passt, läuft, joa, nee, and krass with peers.',
      ne: 'साथीहरूसँग बोल्दा ne?, passt, läuft, joa, nee र krass जस्ता वास्तविक तालका शब्द मिलाउन सक्छु।',
    },
    {
      en: 'Read the room and switch in two seconds between casual friend German and warm polished German.',
      ne: 'ठाउँ र मान्छे हेरेर दुई सेकेन्डमै साथीको भाषा र औपचारिक शिष्ट भाषाबीच सहजै स्विच गर्न सक्छु।',
    },
  ],

  situation: {
    en: 'Walking to the Köln tram with Lena and Jonas, grabbing a quick espresso with Tobias, and stepping straight into a meeting with Frau Weber, Lakshmi decodes full-speed spoken reductions and practices shifting her tone effortlessly to match the room.',
    ne: 'लेना र जोनाससँग ट्रामतिर हिँड्दा, तोबियाससँग छिटो कफी पिउँदा अनि तुरुन्तै फ्राउ वेबरसँग मिटिङमा बस्दा लक्ष्मीले छिटो बोलिने जर्मनका छोटा रूप बुझ्छिन् र ठाउँअनुसार बोल्ने शैली तुरुन्त बदल्न सिक्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Decoding full-speed street reductions & fillers',
        ne: 'छिटो बोलिने सडकको जर्मन बुझ्ने र बोल्ने',
      },
      setting: {
        en: '8:15 a.m. heading to the tram stop with Lena and Jonas — natural fast "du".',
        ne: 'बिहान ८:१५ बजे ट्राम स्टपतिर लेना र जोनाससँग — छिटो र सहज "du" गफ।',
      },
      register: 'informal',
      scene: 'morning-street',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lena',
          de: 'Ham wir noch \'n bisschen Zeit? Ich hol mir schnell \'nen Kaffee, ne?',
          en: 'Do we still have a bit of time? I\'m gonna grab a quick coffee, okay?',
          ne: 'हामीसँग अलि समय छ नि? म छिटो एउटा कफी लिइहाल्छु है?',
          focus: ['Ham wir', '\'n bisschen', '\'nen Kaffee', 'ne?'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Klar, acht Minuten noch! Holst du mir auf\'m Rückweg \'n Wasser mit?',
          en: 'Sure, eight minutes left! Can you grab me a water on the way back?',
          ne: 'अँ, आठ मिनेट बाँकी छ! फर्कँदा बाटोमा मलाई पनि एउटा पानी ल्याइदिन्छौ?',
          focus: ['auf\'m', '\'n Wasser'],
        },
        {
          id: 'd1-3',
          speaker: 'jonas',
          de: 'Bleibt hier, ich geh\' eben rüber — dauert nich\' mal zwei Minuten!',
          en: 'Stay here, I\'ll hop right across — won\'t even take two minutes!',
          ne: 'तिमीहरू यहीँ बस, म यसो पारि गएर ल्याइहाल्छु — दुई मिनेट पनि लाग्दैन!',
          focus: ['geh\'', 'nich\''],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Krass, wie schnell ihr redet! Am Anfang hab ich da nur Bahnhof verstanden.',
          en: 'Wild how fast you guys talk! At first I couldn\'t make out a thing.',
          ne: 'आम्मामा, तिमीहरू कति छिटो बोल्छौ! सुरुमा त मलाई केही पत्तै लाग्दैनथ्यो।',
          focus: ['Krass', 'hab ich'],
        },
        {
          id: 'd1-5',
          speaker: 'lena',
          de: 'Ach Quatsch, das verstehst du längst! „Haben wir“ wird einfach zu „ham wir“.',
          en: 'Oh nonsense, you catch it easily now! "Haben wir" simply turns into "ham wir".',
          ne: 'छोड् न, तिमीले अहिले मजाले बुझिसक्यौ! "Haben wir" त सजिलै "ham wir" बनिहाल्छ।',
          focus: ['Quatsch', 'ham wir'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Stimmt — nach \'nem halben Jahr klingt\'s gar nicht mehr wie Buchdeutsch!',
          spoken: 'Stimmt — nach \'nem halben Jahr klingt\'s echt viel flüssiger.',
          en: 'True — after half a year it doesn\'t sound like textbook German anymore!',
          ne: 'हो त नि — आधा वर्षपछि त किताबी जर्मनजस्तो सुनिँदै सुनिँदैन!',
          focus: ['\'nem halben Jahr', 'Buchdeutsch'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Pre-meeting banter with Tobias — casual street German',
        ne: 'मिटिङअघिको रमाइलो गफ — तोबियाससँग सहज शैली',
      },
      setting: {
        en: 'At the office coffee machine with Tobias 2 minutes before a client meeting — relaxed "du".',
        ne: 'मिटिङ सुरु हुनु २ मिनेटअघि कफी मेसिनमा तोबियाससँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'cafe-counter',
      lines: [
        {
          id: 'd2-1',
          speaker: 'tobias',
          de: 'Na Lakshmi, startklar für gleich? Alle Zahlen stehen schon — läuft bei dir!',
          en: 'Hey Lakshmi, ready to roll for the meeting? All the numbers are done already — you\'re crushing it!',
          ne: 'के छ लक्ष्मी, एकछिनपछिको मिटिङको लागि तयार छौ? सबै हिसाब तयारै रहेछ — गजब चलिराछ त!',
          focus: ['läuft bei dir'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Joa, passt schon — kann mich nich\' beschweren. Hab alle Folien parat.',
          en: 'Yeah, all good — can\'t complain. Got all the slides ready.',
          ne: 'अँ, ठिकै छ — गुनासो छैन। सबै स्लाइड तयार पारिसकेँ।',
          focus: ['Joa', 'passt schon', 'nich\''],
        },
        {
          id: 'd2-3',
          speaker: 'tobias',
          de: 'Krass, dass das so fix geklappt hat! Ich hatte heut früh irgendwie null Bock.',
          en: 'Awesome that it came together so fast! Somehow I had zero motivation this morning.',
          ne: 'कस्तो छिटो मिल्यो है! आज बिहान त मलाई किन हो जाँगरै चलेको थिएन।',
          focus: ['Krass', 'irgendwie', 'null Bock'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Ach, ging mir erst genauso — aber der Espresso ist sozusagen mein Retter!',
          en: 'Oh, I felt the exact same at first — yet this espresso is basically my lifesaver!',
          ne: 'अँ, मलाई नि सुरुमा त्यस्तै भाथ्यो — तर यो एस्प्रेसो भनूँ न, मेरो सहारा बन्यो!',
          focus: ['sozusagen'],
        },
        {
          id: 'd2-5',
          speaker: 'tobias',
          de: 'Haha, stimmt! Oh, da kommt Frau Weber schon — schalten wir mal um.',
          en: 'Haha, true! Oh, here comes Frau Weber already — let\'s switch gears.',
          ne: 'हाहा, हो त नि! ए, फ्राउ वेबर आइपुग्नुभयो — ल अब औपचारिक मोडमा जाऔँ।',
          focus: ['schalten wir mal um'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Alles klar, machen wir — los geht\'s, rein in den Raum!',
          en: 'Got it, let\'s do it — here we go, into the room!',
          ne: 'ल, त्यसै गरौँ — जाऔँ अब कोठाभित्र!',
          focus: ['Alles klar'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Two seconds later: polished German with Frau Weber',
        ne: 'दुई सेकेन्डमै स्विच: फ्राउ वेबरसँग शिष्ट र सफा जर्मन',
      },
      setting: {
        en: 'Inside the meeting room with Frau Weber — warm, concise formal "Sie".',
        ne: 'मिटिङ कोठाभित्र फ्राउ वेबरसँग — न्यानो र स्पष्ट औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'office-desk',
      lines: [
        {
          id: 'd3-1',
          speaker: 'weber',
          de: 'Guten Morgen, Frau Shrestha! Schön, dass es heute so kurzfristig geklappt hat.',
          en: 'Good morning, Ms. Shrestha! Lovely that this worked out on such short notice today.',
          ne: 'नमस्ते, फ्राउ श्रेष्ठ! आज यति छिटो भेट मिलाउन सकिएकोमा खुसी लाग्यो।',
          focus: ['kurzfristig'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Guten Morgen, Frau Weber! Sehr gern — ich habe die Übersicht direkt mitgebracht.',
          en: 'Good morning, Frau Weber! My pleasure — I brought the overview right along.',
          ne: 'नमस्ते, फ्राउ वेबर! खुसीसाथ — मैले सारांश सिधै लिएर आएकी छु।',
          focus: ['Sehr gern'],
        },
        {
          id: 'd3-3',
          speaker: 'weber',
          de: 'Wunderbar! Könnten Sie die beiden letzten Punkte im Anschluss noch kurz aktualisieren?',
          en: 'Wonderful! Could you briefly update those last two points right afterward?',
          ne: 'बडो राम्रो! मिटिङपछि अन्तिमका दुई बुँदा एकछिन अपडेट गरिदिनुहुन्छ?',
          focus: ['im Anschluss'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Selbstverständlich, ich kümmere mich direkt darum und schicke sie Ihnen heute Nachmittag.',
          spoken: 'Sehr gern, ich kümmere mich direkt darum.',
          en: 'Of course, I\'ll take care of that right away and send it over this afternoon.',
          ne: 'पक्कै, म तुरुन्तै त्यसमा काम गरेर आज दिउँसै तपाईंलाई पठाइदिन्छु।',
          focus: ['ich kümmere mich direkt darum'],
        },
        {
          id: 'd3-5',
          speaker: 'weber',
          de: 'Perfekt, das passt zeitlich sehr gut. Herzlichen Dank für Ihre schnelle Vorbereitung!',
          en: 'Perfect, that works very well timing-wise. Thank you kindly for preparing so quickly!',
          ne: 'एकदम ठिक, समयको हिसाबले मजाले मिल्छ। छिटो तयारीको लागि धेरै धन्यवाद!',
          focus: ['das passt'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Gern geschehen! Geben Sie mir einfach Bescheid, falls noch Fragen auftauchen.',
          en: 'You\'re very welcome! Just let me know if any other questions come up.',
          ne: 'खुसीसाथ! अरू केही प्रश्न आए मलाई खबर गरिहाल्नुहोला।',
          focus: ['Geben Sie mir einfach Bescheid'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-48-p-1',
      de: 'Ich geh\' mal kurz raus, \'nen Kaffee holen — du willst auch einen, ne?',
      register: 'informal',
      en: 'I\'m gonna step out quick to grab a coffee — you want one too, right?',
      ne: 'म एकछिन बाहिर कफी लिन जान्छु — तिमीलाई नि चाहिन्छ हैन?',
      note: {
        en: 'Packs four real-life reductions in one easy breath: geh\', \'nen, mal kurz, ne?.',
        ne: 'एउटै वाक्यमा चारवटा वास्तविक बोलचालका छोटा रूप छन्: geh\', \'nen, mal kurz र ne?।',
      },
    },
    {
      id: 'sf-48-p-2',
      de: 'Ham wir noch Milch oder muss ich auf\'m Rückweg kurz einkaufen?',
      register: 'informal',
      en: 'Do we still have milk, or should I pick some up on the way back?',
      ne: 'हामीसँग दूध अझै छ कि फर्कँदा बाटोमा किनूँ?',
      note: {
        en: '"Haben wir" -> "ham wir" and "auf dem" -> "auf\'m" happen constantly at normal speed.',
        ne: 'सामान्य गतिमा बोल्दा "Haben wir" बाट "ham wir" र "auf dem" बाट "auf\'m" बन्छ।',
      },
    },
    {
      id: 'sf-48-p-3',
      de: 'Joa, passt schon — kann mich nicht beschweren.',
      spoken: 'Joa, passt schon, kann mich nich\' beschweren.',
      register: 'informal',
      en: 'Yeah, all good — can\'t complain.',
      ne: 'अँ, ठिकै छ — गुनासो छैन।',
      note: {
        en: 'Pure contemporary 20-something German check-in rhythm — pairs naturally after "Läuft bei dir?".',
        ne: 'आजकलका युवाहरूबीचको ठ्याक्कै वास्तविक सन्चो–बिसन्चोको ताल — "Läuft bei dir?" को सहज जवाफ।',
      },
    },
    {
      id: 'sf-48-p-4',
      de: 'Krass, dass das so schnell geklappt hat!',
      register: 'informal',
      en: 'Wild that that worked out so fast!',
      ne: 'वाउ, त्यति छिटै मिल्यो है!',
      note: {
        en: '"Krass" works for positive amazement ("awesome/crazy good") and shock alike.',
        ne: '"Krass" राम्रो अचम्म र छक्क पर्दा दुवै बेला मजाले चल्छ।',
      },
    },
    {
      id: 'sf-48-p-5',
      de: 'Alles klar, ich mach das fix fertig!',
      register: 'informal',
      en: 'All good, I\'ll knock that out real quick!',
      ne: 'ल, म त्यो छिट्टै सिध्याइहाल्छु!',
      note: {
        en: 'Casual peer version — notice dropped "-e" on "mach" and breezy "fix".',
        ne: 'साथी वा सहकर्मीसँगको सहज रूप — "mache" को "-e" छोडिन्छ।',
      },
    },
    {
      id: 'sf-48-p-6',
      de: 'Sehr gern, ich kümmere mich direkt darum.',
      register: 'formal',
      en: 'Happy to, I\'ll take care of that right away.',
      ne: 'खुसीसाथ, म तुरुन्तै त्यसको व्यवस्था मिलाउँछु।',
      note: {
        en: 'Polished twin of #5 — clean, warm, and crisp for clients, bosses, or professors.',
        ne: 'अफिस, ग्राहक वा प्रोफेसरसँग बोल्दा त्यही कुराको सफा र शिष्ट रूप।',
      },
    },
    {
      id: 'sf-48-p-7',
      de: 'Ich hab \'nen kleinen Fehler gemacht, ne?',
      register: 'informal',
      en: 'I made a little mistake, didn\'t I?',
      ne: 'मैले सानो गल्ती गरेँ है?',
      note: {
        en: 'In real spoken German, "ne?" or "oder?" completely replaces textbook "nicht wahr?".',
        ne: 'बोलचालको जर्मनमा किताबी "nicht wahr?" को सट्टा लगभग सबैले "ne?" वा "oder?" भन्छन्।',
      },
    },
    {
      id: 'sf-48-p-8',
      de: 'Ich fahr mit\'m Rad in den Park — kommst du mit?',
      register: 'informal',
      en: 'I\'m biking to the park — coming along?',
      ne: 'म साइकलमा पार्क जान लाग्या — तिमी नि आउँछौ?',
      note: {
        en: '"Mit dem" -> "mit\'m" (and at full speed even "in den" -> "in\'n") fuses naturally in everyday speech.',
        ne: '"Mit dem" बाट "mit\'m" (र अझ छिटो बोल्दा "in den" बाट "in\'n") स्वाभाविकै जोडिन्छ।',
      },
    },
    {
      id: 'sf-48-p-9',
      de: 'Nee, das ist doch Quatsch!',
      register: 'informal',
      en: 'Nah, that\'s total nonsense!',
      ne: 'अहँ, त्यो त बेकारको कुरा हो!',
      note: {
        en: '"Nee" is the everyday spoken twin of "nein" among friends and family.',
        ne: 'साथीभाइ र परिवारसँग "nein" को सट्टा धेरैजसो "nee" बोलिन्छ।',
      },
    },
    {
      id: 'sf-48-p-10',
      de: 'Irgendwie hab ich heute gar keinen Fokus.',
      register: 'informal',
      en: 'Somehow I have zero focus today.',
      ne: 'किन हो कुन्नि, आज मेरो ध्यानै लागेको छैन।',
      note: {
        en: '"Irgendwie" is Germany\'s favorite soft filler ("somehow / kind of").',
        ne: 'जर्मन बोलचालमा "किन हो / खै कस्तो" भन्न "irgendwie" अति धेरै चल्छ।',
      },
    },
    {
      id: 'sf-48-p-11',
      de: 'Das ist sozusagen mein kleiner Geheimtipp.',
      register: 'neutral',
      en: 'That\'s sort of my little insider tip.',
      ne: 'त्यो भनूँ न, मेरो एउटा सानो खास टिप्स हो।',
      note: {
        en: '"Sozusagen" ("so to speak") bridges casual chat and polished speech smoothly.',
        ne: '"Sozusagen" सहज गफ र औपचारिक कुराकानी दुवैमा सुहाउँछ।',
      },
    },
    {
      id: 'sf-48-p-12',
      de: 'Passt!',
      spoken: 'Läuft!',
      register: 'informal',
      en: 'Works for me! / Going smoothly!',
      ne: 'मिल्यो! / मजाले चल्दै छ!',
      note: {
        en: 'Two one-word powerhouses you hear dozens of times a day across Germany: "Passt!" (all good / works) and "Läuft!" (going smoothly).',
        ne: 'जर्मनीमा दिनभरि दर्जनौँ पटक सुनिने दुई छोटा र शक्तिशाली शब्द: "Passt!" (मिल्यो) र "Läuft!" (मजाले चल्दै छ)।',
      },
    },
  ],

  theory: [
    {
      kind: 'know',
      title: {
        en: 'The 5 sound drops you hear every minute in Germany',
        ne: 'जर्मनीमा हरेक मिनेट सुनिने ५ बोलचालका छोटा रूप',
      },
      body: {
        en: 'Native speakers aren\'t trying to mumble — German rhythm simply squeezes unstressed little words between the stressed beats. Once your ear expects these five shortcuts, fast street German suddenly sounds crystal clear.',
        ne: 'जर्मन मान्छेले नबुझिने गरी बोल्न खोजेका होइनन् — छिटो बोल्दा जोड नपर्ने साना शब्दहरू स्वतः खुम्चिन्छन्। यी ५ छोटा रूप कानमा बसेपछि बाहिरको छिटो जर्मन पनि छर्लङ्ग बुझिन थाल्छ।',
      },
      table: {
        caption: {
          en: 'Buchdeutsch (written) vs. Alltagsdeutsch (spoken)',
          ne: 'किताबी रूप बनाम बोलचालको रूप',
        },
        head: ['Written', 'Spoken', 'Meaning'],
        rows: [
          ['ich habe / ich gehe', 'ich hab\' / ich geh\'', 'I have / I go'],
          ['haben wir / gibt es', 'ham wir / gibt\'s', 'do we have / is there'],
          ['ein / eine / einen', '\'n / \'ne / \'nen', 'a (m/n, f, acc m)'],
          ['auf dem / mit dem / in den', 'auf\'m / mit\'m / in\'n', 'on the / with the / into the'],
          ['nicht / nein / ja (so-so)', 'nich\' / nee / joa', 'not / nah / yeah, kinda'],
        ],
      },
    },
    {
      kind: 'nepali',
      title: {
        en: 'Spoken Nepali compresses words the exact same way',
        ne: 'बोलचालको नेपालीमा पनि शब्दहरू ठ्याक्कै यसरी नै छोट्टिन्छन्',
      },
      body: {
        en: 'Nobody in Kathmandu speaks like a news anchor over tea: "गरेको छु" turns into "गर्या छु", "होइन र?" shrinks to "हैन?", and "खाँदै छु" flows together smoothly. German "haben wir -> ham wir" and "nicht wahr? -> ne?" are the exact same phenomenon. You don\'t have to copy every slang word — just recognize them all and use the ones that feel natural in your own voice.',
        ne: 'काठमाडौंमा चिया खाँदै गफ गर्दा कोही टिभीमा समाचार पढेजस्तो बोल्दैन: "गरेको छु" सजिलै "गर्या छु" हुन्छ, "होइन र?" छोटिएर "हैन?" बन्छ। जर्मनमा पनि "haben wir -> ham wir" र "nicht wahr? -> ne?" ठ्याक्कै त्यही हो। सबै छोटा रूप आफैँ बोल्नैपर्छ भन्ने छैन — सुनेर बुझ्न जान्नुहोस् र आफूलाई सहज लाग्ने मात्र प्रयोग गर्नुहोस्।',
      },
      examples: [
        {
          de: 'Geht\'s dir gut, ne?',
          en: 'You\'re doing good, right?',
          ne: 'तिमी सन्चै छौ, हैन?',
        },
        {
          de: 'Ich hab \'ne gute Idee!',
          en: 'I\'ve got a good idea!',
          ne: 'मसँग एउटा राम्रो जुक्ति छ!',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'Reading the room: when to keep it loose vs. polished',
        ne: 'ठाउँ चिनेर बोल्ने: कहिले सहज र कहिले सफा औपचारिक?',
      },
      body: {
        en: 'Great German speakers don\'t pick one style forever — they read the room. Keep "krass", "null Bock", "nee", and "Quatsch" for peers and relaxed moments. The second a formal meeting, client call, or written email starts, flip cleanly to "sehr gern", "selbstverständlich", and full endings ("ich habe", "einen").',
        ne: 'राम्रो जर्मन बोल्नेले एउटै शैली सधैं टाँसेर राख्दैनन् — ठाउँअनुसार बदल्छन्। "krass", "null Bock", "nee" र "Quatsch" साथीभाइसँग राख्नुहोस्। औपचारिक मिटिङ, ग्राहक वा इमेल सुरु हुनेबित्तिकै सफा "sehr gern", "selbstverständlich" र पूरा शब्दमा फर्कनुहोस्।',
      },
      examples: [
        {
          de: 'Läuft, ich mach das fix!',
          en: 'With peers: All good, I\'ll knock it out quick!',
          ne: 'साथीसँग: मिल्यो, म छिट्टै सिध्याइहाल्छु!',
        },
        {
          de: 'Sehr gern, ich kümmere mich direkt darum.',
          en: 'In formal rooms: Happy to, I\'ll take care of that right away.',
          ne: 'औपचारिक: खुसीसाथ, म तुरुन्तै व्यवस्था मिलाउँछु।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Ich habe einen kleinen Fehler gemacht, nicht wahr?',
      spoken: 'Ich hab \'nen kleinen Fehler gemacht, ne?',
      note: {
        en: 'In real spoken German, "nicht wahr?" is practically extinct — everyone says "ne?", "oder?", or "gell?" in the south.',
        ne: 'आजकलको बोलचालमा "nicht wahr?" लगभग हराइसक्यो — सबैले "ne?", "oder?" वा दक्षिणतिर "gell?" भन्छन्।',
      },
    },
    {
      textbook: 'Haben wir noch etwas Zeit?',
      spoken: 'Ham wir noch \'n bisschen Zeit?',
      note: {
        en: '"Haben" routinely fuses to "ham" and "ein" to "\'n" at everyday speaking speed.',
        ne: 'दैनिक गतिमा बोल्दा "Haben" प्रायः "ham" र "ein" छोटिएर "\'n" बन्छ।',
      },
    },
    {
      textbook: 'Das ist in Ordnung, das funktioniert sehr gut.',
      spoken: 'Passt, läuft super!',
      note: {
        en: '"Passt!" and "Läuft!" are two one-word powerhouses you hear fifty times a day across Germany.',
        ne: '"Passt!" र "Läuft!" जर्मनीभरि दिनमै पचासौँ पटक सुनिने दुई छोटा र काम लाग्ने शब्द हुन्।',
      },
    },
    {
      textbook: 'Nein, das ergibt meines Erachtens keinen Sinn.',
      spoken: 'Nee, das ist doch Quatsch!',
      note: {
        en: 'Keep "Nee, Quatsch!" for friendly banter — it\'s playful among friends, too blunt for formal meetings.',
        ne: '"Nee, Quatsch!" साथीहरूसँगको रमाइलो गफमा सुहाउँछ, तर औपचारिक मिटिङमा अलि कडा सुनिन्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-48-v-1',
      de: 'Buchdeutsch',
      article: 'das',
      plural: '—',
      pos: 'noun',
      en: 'textbook / bookish German',
      ne: 'किताबी जर्मन',
      example: {
        de: 'Im Café klingt steifes Buchdeutsch manchmal etwas ungewohnt.',
        en: 'In a café, stiff textbook German sometimes sounds a bit unusual.',
        ne: 'क्याफेमा कडा किताबी जर्मन कहिलेकाहीँ अलि अनौठो सुनिन्छ।',
      },
    },
    {
      id: 'sf-48-v-2',
      de: 'Alltagsdeutsch',
      article: 'das',
      plural: '—',
      pos: 'noun',
      en: 'everyday spoken German',
      ne: 'दैनिक बोलचालको जर्मन',
      example: {
        de: 'Mit Podcasts und Freunden lernt man echtes Alltagsdeutsch am schnellsten.',
        en: 'You pick up real everyday German fastest with podcasts and friends.',
        ne: 'पोडकास्ट र साथीहरूसँग गफिँदा वास्तविक बोलचालको जर्मन सबैभन्दा छिटो सिकिन्छ।',
      },
    },
    {
      id: 'sf-48-v-3',
      de: 'Umgangssprache',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'casual everyday speech',
      ne: 'बोलचालको भाषा',
      example: {
        de: 'In der Umgangssprache sagt fast niemand „nicht wahr?“.',
        en: 'In casual speech, almost nobody says "nicht wahr?".',
        ne: 'बोलचालको भाषामा "nicht wahr?" लगभग कसैले भन्दैन।',
      },
    },
    {
      id: 'sf-48-v-4',
      de: 'Tonfall',
      article: 'der',
      plural: 'die Tonfälle',
      pos: 'noun',
      en: 'tone of voice',
      ne: 'बोल्ने लवज / स्वरको भाव',
      example: {
        de: 'Oft zählt der freundliche Tonfall mehr als das perfekte Wort.',
        en: 'Often a friendly tone of voice matters more than the perfect word.',
        ne: 'प्रायः ठ्याक्कै शब्दभन्दा पनि मिठो लवज बढी महत्त्वपूर्ण हुन्छ।',
      },
    },
    {
      id: 'sf-48-v-5',
      de: 'passt',
      pos: 'phrase',
      en: 'works / sounds good / all set',
      ne: 'मिल्छ / ठिक छ',
      example: {
        de: 'Treffen wir uns um sechs? — Ja, passt perfekt!',
        en: 'Shall we meet at six? — Yeah, works great!',
        ne: '६ बजे भेटौँ? — अँ, एकदम मिल्छ!',
      },
    },
    {
      id: 'sf-48-v-6',
      de: 'läuft',
      pos: 'phrase',
      en: 'going well / on track',
      ne: 'मजाले चल्दै छ',
      example: {
        de: 'Wie geht\'s im neuen Job? — Danke, läuft super!',
        en: 'How\'s the new job going? — Thanks, going great!',
        ne: 'नयाँ जागिर कस्तो चल्दै छ? — धन्यवाद, एकदम राम्रो चल्दै छ!',
      },
    },
    {
      id: 'sf-48-v-7',
      de: 'krass',
      pos: 'adj',
      en: 'wild / awesome / intense (casual)',
      ne: 'गजब / अचम्मको (साथीभाइमा)',
      example: {
        de: 'Krass, du hast die Prüfung schon beim ersten Mal bestanden!',
        en: 'Whoa, you passed the exam on the very first try!',
        ne: 'आम्मामा, तिमीले त पहिलो चोटिमै परीक्षा पास गर्यौ!',
      },
    },
    {
      id: 'sf-48-v-8',
      de: 'joa',
      pos: 'other',
      en: 'yeah, kinda / pretty much (relaxed "ja")',
      ne: 'अँ, ठिकै छ (आरामको "हो")',
      example: {
        de: 'War der Film gut? — Joa, kann man gucken.',
        en: 'Was the movie good? — Yeah, it was alright.',
        ne: 'फिल्म राम्रो थियो? — अँ, ठिकै थियो।',
      },
    },
    {
      id: 'sf-48-v-9',
      de: 'nee',
      pos: 'other',
      en: 'nah / nope (everyday spoken "nein")',
      ne: 'अहँ (बोलचालको "होइन")',
      example: {
        de: 'Kommst du heute noch mit? — Nee, bin total müde.',
        en: 'Coming along today? — Nah, I\'m wiped out.',
        ne: 'आज सँगै आउँछौ? — अहँ, एकदम थाकेको छु।',
      },
    },
    {
      id: 'sf-48-v-10',
      de: 'irgendwie',
      pos: 'adv',
      en: 'somehow / kind of',
      ne: 'किन हो / कताकता',
      example: {
        de: 'Irgendwie fühlt sich dieser Montag wie Freitag an.',
        en: 'Somehow this Monday feels like Friday.',
        ne: 'किन हो कुन्नि, आजको सोमबार शुक्रबारजस्तो लागिरहेको छ।',
      },
    },
    {
      id: 'sf-48-v-11',
      de: 'sozusagen',
      pos: 'adv',
      en: 'so to speak / basically',
      ne: 'भनूँ न / एक किसिमले',
      example: {
        de: 'Die WG-Küche ist sozusagen unser Wohnzimmer.',
        en: 'The WG kitchen is basically our living room.',
        ne: 'WG को भान्सा भनूँ न, हाम्रो बैठक कोठा नै हो।',
      },
    },
    {
      id: 'sf-48-v-12',
      de: 'Quatsch',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'nonsense / rubbish (playful)',
      ne: 'बेकारको कुरा / गफ',
      example: {
        de: 'Ach Quatsch, du musst dich dafür echt nicht entschuldigen!',
        en: 'Oh nonsense, you really don\'t need to apologize for that!',
        ne: 'छोड् न, त्यति कुराको लागि सरी भन्नै पर्दैन!',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Lena talks fast on the way to the tram asking if you want a coffee. Reply in relaxed everyday German.',
        ne: 'ट्रामतिर जाँदै गर्दा लेनाले छिटो शैलीमा कफी चाहिन्छ कि भनेर सोध्छिन्। सहज बोलचालको जर्मनमा जवाफ दिनुहोस्।',
      },
      cue: { de: 'Ham wir noch \'n bisschen Zeit? Ich hol schnell \'nen Kaffee — du auch, ne?', speaker: 'lena' },
      model: { de: 'Klar, passt! Holst du mir auf\'m Rückweg \'n Wasser mit?', speaker: 'lakshmi' },
      explain: {
        en: '"Passt!" and "auf\'m Rückweg \'n Wasser" match Lena\'s natural street rhythm cleanly.',
        ne: '"Passt!" र "auf\'m Rückweg \'n Wasser" ले लेनाको सहज तालसँग ठ्याक्कै मिलाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas checks in casually at the café. Answer with relaxed 20-something German.',
        ne: 'क्याफेमा जोनासले साथीको पाराले सन्चो–बिसन्चो सोध्छन्। सहज युवा शैलीमा जवाफ दिनुहोस्।',
      },
      cue: { de: 'Na Lakshmi, alles fit? Läuft bei dir diese Woche?', speaker: 'jonas' },
      model: { de: 'Joa, passt schon — kann mich nich\' beschweren! Und selbst?', speaker: 'lakshmi' },
      explain: {
        en: '"Joa, passt schon" is effortless, grounded, and 100% real contemporary German.',
        ne: '"Joa, passt schon" बनावटी नलाग्ने, आजकलको ठ्याक्कै वास्तविक जर्मन हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Tobias asks casually if you can finish the slides before lunch. Confirm in breezy coworker du.',
        ne: 'तोबियासले खाजाअघि स्लाइड सकिन्छ कि भनेर सोध्छन्। सहकर्मीको सहज du मा पक्का गर्नुहोस्।',
      },
      cue: { de: 'Schaffst du die letzten zwei Folien noch vorm Mittagessen?', speaker: 'tobias' },
      model: { de: 'Alles klar, ich mach das fix fertig — kein Ding!', speaker: 'lakshmi' },
      explain: {
        en: 'Dropped "-e" in "ich mach" plus "fix" sounds confident and relaxed with a close coworker.',
        ne: 'नजिकको सहकर्मीसँग "ich mach das fix" सहज र आत्मविश्वासी सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Now flip the room in 2 seconds: Frau Weber asks formally for the updated summary today. Reply in warm polished Sie.',
        ne: 'अब २ सेकेन्डमै शैली बदल्नुहोस्: फ्राउ वेबरले औपचारिक रूपमा आजको अपडेट माग्नुहुन्छ। सफा र शिष्ट Sie मा जवाफ दिनुहोस्।',
      },
      cue: { de: 'Könnten Sie mir die aktualisierte Übersicht bis heute Nachmittag senden, Frau Shrestha?', speaker: 'weber' },
      model: { de: 'Sehr gern, Frau Weber — ich kümmere mich direkt darum.', speaker: 'lakshmi' },
      explain: {
        en: 'Clean, full words ("Sehr gern", "ich kümmere mich direkt darum") nail the formal register instantly.',
        ne: '"Sehr gern" र "ich kümmere mich direkt darum" ले तुरुन्तै औपचारिक स्तर मिलाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah worries she\'s bothering you by asking a quick favor. Brush it off warmly using Quatsch.',
        ne: 'हान्ना सानो सहयोग माग्दा आफूले डिस्टर्ब गरेँ कि भनेर चिन्ता गर्छिन्। Quatsch जोडेर न्यानो जवाफ दिनुहोस्।',
      },
      cue: { de: 'Sorry, ich nerv dich bestimmt voll mit meinen ganzen Fragen.', speaker: 'hannah' },
      model: { de: 'Nee, ach Quatsch! Frag einfach, passt schon.', speaker: 'lakshmi' },
      explain: {
        en: '"Nee, ach Quatsch!" is warm, playful reassurance among close friends.',
        ne: 'मिल्ने साथीहरूबीच "Nee, ach Quatsch!" एकदमै आत्मीय र रमाइलो ढाडस हो।',
      },
    },
  ],

  mission: {
    en: 'Practice the 2-second register flip aloud right now: say the casual peer line "Alles klar, ich mach das fix fertig, ne?" and immediately switch to the polished line "Sehr gern, ich kümmere mich direkt darum." Feel how your posture and rhythm shift!',
    ne: 'अहिले नै २ सेकेन्डको शैली बदल्ने अभ्यास मुखले गर्नुहोस्: पहिले साथीको शैलीमा "Alles klar, ich mach das fix fertig, ne?" भन्नुहोस्, अनि तुरुन्तै औपचारिक शैलीमा "Sehr gern, ich kümmere mich direkt darum." भन्नुहोस्!',
  },
};
