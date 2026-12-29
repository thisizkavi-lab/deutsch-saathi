// Part I · Chapter 01 — Hallo! Na, alles klar?
export default {
  id: 'sf-01',
  level: 'I',
  unit: 'kontakte',
  status: 'ready',
  scene: 'hello-wave',
  title: {
    de: 'Hallo! Na, alles klar?',
    en: 'Hello, Quick Check-Ins & Sie vs. du',
    ne: 'नमस्ते! सन्चै छ? (Sie र du)',
  },

  canDo: [
    {
      en: 'Greet peers and strangers naturally using du or Sie.',
      ne: 'साथी र अपरिचित मान्छेसँग du वा Sie मिलाएर सजिलै बोल्न सक्छु।',
    },
    {
      en: 'Handle quick German hallway, class, and shop check-ins.',
      ne: 'भर्याङ, क्लास वा पसलमा छिटो सन्चो-बिसन्चो सोध्न र जवाफ दिन सक्छु।',
    },
    {
      en: 'Use everyday shortcuts like "Morgen!", "\'n Abend!", and "Gleichfalls!".',
      ne: 'Morgen!, \'n Abend! र Gleichfalls! जस्ता बोलचालका छोटा रूप बुझ्न र प्रयोग गर्न सक्छु।',
    },
  ],

  situation: {
    en: 'In her first week in Köln, Lakshmi switches naturally between casual hallway check-ins with her neighbor Jonas, polite greetings with Frau Weber in class, and brisk evening shop hellos with Herr Schmidt.',
    ne: 'लक्ष्मी कोलोन आएको पहिलो हप्ता हो। उनी भर्याङमा छिमेकी जोनाससँग सहज "du", क्लासमा फ्राउ वेबरसँग शिष्ट "Sie", अनि बेलुका पसलमा हेर श्मिटसँग छिटो बोलचाल गर्न सिक्दै छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'In the stairwell with Jonas',
        ne: 'भर्याङमा छिमेकी जोनाससँग',
      },
      setting: {
        en: '8 a.m. in the hallway — casual "du" with a friendly neighbor.',
        ne: 'बिहान ८ बजे भर्याङमा — मिलनसार छिमेकीसँग सहज "du"।',
      },
      register: 'informal',
      scene: 'morning-street',
      lines: [
        {
          id: 'd1-1',
          speaker: 'jonas',
          de: 'Hey Lakshmi! Na, alles klar bei dir?',
          spoken: 'Hey Lakshmi! Na, alles klar?',
          en: 'Hey Lakshmi! Everything good with you?',
          ne: 'हे लक्ष्मी! सन्चै छौ नि?',
          focus: ['Na, alles klar'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Morgen, Jonas! Ja, läuft super. Und selbst?',
          en: 'Morning, Jonas! Yeah, going great. And you?',
          ne: 'गुड मर्निङ जोनास! एकदम ठिक चल्दै छ। अनि तिमी नि?',
          focus: ['Morgen', 'Und selbst?'],
        },
        {
          id: 'd1-3',
          speaker: 'jonas',
          de: 'Passt schon, danke. Gehst du jetzt zum Kurs?',
          spoken: 'Passt schon! Gehst du grad zum Kurs?',
          en: 'All good, thanks. Heading to class now?',
          ne: 'ठिकै छ, धन्यवाद। अहिले क्लास जान लागेकी?',
          focus: ['Passt schon'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Ja, in zehn Minuten geht\'s los.',
          en: 'Yeah, it starts in ten minutes.',
          ne: 'अँ, दस मिनेटमा सुरु हुन्छ।',
          focus: ['geht\'s'],
        },
        {
          id: 'd1-5',
          speaker: 'jonas',
          de: 'Okay, dann viel Spaß heute! Bis später!',
          en: 'Okay, have fun today then! See you later!',
          ne: 'ल, आज रमाइलो गर्नू! पछि भेटौँला!',
          focus: ['Bis später!'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Danke, dir auch! Ciao, Jonas!',
          en: 'Thanks, you too! Bye, Jonas!',
          ne: 'धन्यवाद, तिमीलाई पनि! बाई जोनास!',
          focus: ['dir auch'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'In German class with Frau Weber',
        ne: 'जर्मन क्लासमा फ्राउ वेबरसँग',
      },
      setting: {
        en: '9 a.m. in the classroom — polite "Sie" with the course instructor.',
        ne: 'बिहान ९ बजे क्लासमा — टिचरसँग औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'classroom-campus',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lakshmi',
          de: 'Guten Morgen, Frau Weber! Wie geht es Ihnen?',
          en: 'Good morning, Frau Weber! How are you?',
          ne: 'नमस्ते, फ्राउ वेबर! तपाईंलाई कस्तो छ?',
          focus: ['Guten Morgen', 'Wie geht es Ihnen?'],
        },
        {
          id: 'd2-2',
          speaker: 'weber',
          de: 'Guten Morgen, Frau Shrestha! Danke, sehr gut. Und Ihnen?',
          en: 'Good morning, Ms. Shrestha! Very well, thank you. And you?',
          ne: 'नमस्ते, फ्राउ श्रेष्ठ! धन्यवाद, एकदम राम्रो छ। अनि तपाईंलाई?',
          focus: ['Frau Shrestha', 'Und Ihnen?'],
        },
        {
          id: 'd2-3',
          speaker: 'lakshmi',
          de: 'Mir geht es auch gut, danke!',
          en: 'I\'m doing well too, thank you!',
          ne: 'मलाई पनि राम्रै छ, धन्यवाद!',
          focus: ['Mir geht es'],
        },
        {
          id: 'd2-4',
          speaker: 'weber',
          de: 'Schön! Nehmen Sie doch schon mal Platz.',
          en: 'Lovely! Please go ahead and take a seat.',
          ne: 'राम्रो! ल, बसिहाल्नुहोस् न।',
          focus: ['doch'],
        },
        {
          id: 'd2-5',
          speaker: 'lakshmi',
          de: 'Danke schön! Ich freue mich auf den Kurs.',
          en: 'Thank you very much! I\'m looking forward to class.',
          ne: 'धेरै धन्यवाद! क्लासको लागि एकदम उत्साहित छु।',
          focus: ['Danke schön'],
        },
        {
          id: 'd2-6',
          speaker: 'weber',
          de: 'Ich mich auch! Wir fangen gleich an.',
          en: 'Me too! We\'ll get started right away.',
          ne: 'म पनि! एकछिनमै सुरु गरिहाल्छौँ।',
          focus: ['gleich'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Evening at the corner shop with Herr Schmidt',
        ne: 'बेलुका पसलमा हेर श्मिटसँग',
      },
      setting: {
        en: '7 p.m. at a Köln Kiosk — brisk everyday "Sie".',
        ne: 'बेलुका ७ बजे कोलोनको पसलमा — छिटो र शिष्ट "Sie"।',
      },
      register: 'formal',
      scene: 'hello-wave',
      lines: [
        {
          id: 'd3-1',
          speaker: 'schmidt',
          de: 'Guten Abend! Was darf es sein?',
          spoken: '\'n Abend! Was darf\'s sein?',
          en: 'Good evening! What can I get you?',
          ne: 'नमस्ते! के दिऊँ होला?',
          focus: ['Guten Abend'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: '\'n Abend, Herr Schmidt! Ein Wasser und ein Brötchen, bitte.',
          en: 'Evening, Herr Schmidt! A water and a bread roll, please.',
          ne: 'नमस्ते, हेर श्मिट! एउटा पानी र एउटा पाउरोटी दिनुहोस् न।',
          focus: ['\'n Abend'],
        },
        {
          id: 'd3-3',
          speaker: 'schmidt',
          de: 'Sehr gern. Das macht zwei Euro zwanzig.',
          spoken: 'Gern. Zwei zwanzig, bitte.',
          en: 'Sure thing. That comes to two twenty.',
          ne: 'हस्। दुई युरो बीस सेन्ट भयो।',
          focus: ['Sehr gern'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Hier, bitte schön!',
          en: 'Here you go!',
          ne: 'लिनुहोस्!',
          focus: ['bitte schön'],
        },
        {
          id: 'd3-5',
          speaker: 'schmidt',
          de: 'Vielen Dank! Schönen Abend noch!',
          en: 'Thank you very much! Have a lovely evening!',
          ne: 'धेरै धन्यवाद! बेलुका रमाइलो होस्!',
          focus: ['Schönen Abend noch!'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Danke, gleichfalls! Auf Wiedersehen!',
          spoken: 'Danke, gleichfalls! Tschüss!',
          en: 'Thanks, you too! Goodbye!',
          ne: 'धन्यवाद, तपाईंलाई पनि! नमस्ते!',
          focus: ['gleichfalls'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-01-p-1',
      de: 'Na, alles klar?',
      spoken: 'Na, alles fit?',
      register: 'informal',
      en: 'Hey, all good?',
      ne: 'के छ, सब ठिक छ?',
      note: {
        en: 'Everyday peer greeting and check-in rolled into one.',
        ne: 'साथीहरूसँग भेट्दा नमस्ते र सन्चो-बिसन्चो दुवै यही एउटैले काम गर्छ।',
      },
    },
    {
      id: 'sf-01-p-2',
      de: 'Hey, wie geht\'s? — Gut, und dir?',
      spoken: 'Wie geht\'s? — Gut, und selbst?',
      register: 'informal',
      en: 'Hey, how\'s it going? — Good, and you?',
      ne: 'हे, कस्तो छ? — ठिक छ, अनि तिमीलाई?',
      note: {
        en: 'Fast, natural peer check-in; always bounce the question back.',
        ne: 'साथीहरूसँगको छिटो सन्चो-बिसन्चो; जवाफ दिएर उता पनि सोध्न नबिर्सनुहोस्।',
      },
    },
    {
      id: 'sf-01-p-3',
      de: 'Guten Morgen, Frau Weber! Wie geht es Ihnen?',
      register: 'formal',
      en: 'Good morning, Frau Weber! How are you?',
      ne: 'गुड मर्निङ, फ्राउ वेबर! तपाईंलाई कस्तो छ?',
      note: {
        en: 'Warm formal greeting with Herr/Frau + family name.',
        ne: 'टिचर, अफिस वा ठूला मान्छेसँग Herr/Frau अनि थर जोडेर बोलिन्छ।',
      },
    },
    {
      id: 'sf-01-p-4',
      de: 'Guten Morgen!',
      spoken: 'Morgen!',
      register: 'neutral',
      en: 'Good morning! / Morning!',
      ne: 'गुड मर्निङ!',
      note: {
        en: 'Before ~11 a.m. People drop "Guten" in hallways, bakeries, and offices.',
        ne: 'बिहान ११ बजेतिरसम्म। भर्याङ, बेकरी वा अफिसमा धेरैजसो "Guten" छोडेर "Morgen!" मात्र भन्छन्।',
      },
    },
    {
      id: 'sf-01-p-5',
      de: 'Guten Abend!',
      spoken: '\'n Abend!',
      register: 'neutral',
      en: 'Good evening! / Evening!',
      ne: 'नमस्ते! (बेलुका)',
      note: {
        en: 'After ~6 p.m. Shortened spoken version of "Guten Abend!".',
        ne: 'बेलुका ६ बजेपछि भेट्दा। "Guten Abend!" को बोलचालको छोटो रूप हो।',
      },
    },
    {
      id: 'sf-01-p-6',
      de: 'Läuft!',
      spoken: 'Passt schon.',
      register: 'informal',
      en: 'Going well! / All good.',
      ne: 'मजाले चल्दै छ! / ठिकै छ।',
      note: {
        en: 'How real 20-somethings answer "Wie geht\'s?" without sounding stiff.',
        ne: 'युवाहरूले "Wie geht\'s?" को जवाफमा किताबको भाषा होइन, यस्तै सहज जवाफ दिन्छन्।',
      },
    },
    {
      id: 'sf-01-p-7',
      de: 'Und selbst?',
      register: 'neutral',
      en: 'And yourself?',
      ne: 'अनि तपाईं नि? / अनि तिमी नि?',
      note: {
        en: 'Lifesaver! Works smoothly whether you\'re on du or Sie terms.',
        ne: 'बडो काम लाग्ने शब्द! du र Sie दुवैमा सजिलै चल्छ।',
      },
    },
    {
      id: 'sf-01-p-8',
      de: 'Einen schönen Abend noch!',
      spoken: 'Schönen Abend noch!',
      register: 'neutral',
      en: 'Have a nice evening!',
      ne: 'बेलुका रमाइलो होस्!',
      note: {
        en: 'You\'ll hear this (or "Schönen Tag noch!" earlier in the day) at the end of almost every shop or café visit.',
        ne: 'पसल वा क्याफेबाट निस्कँदा लगभग हरेकचोटि यही (वा दिउँसो "Schönen Tag noch!") सुनिन्छ।',
      },
    },
    {
      id: 'sf-01-p-9',
      de: 'Danke, gleichfalls!',
      spoken: 'Danke, ebenfalls!',
      register: 'neutral',
      en: 'Thanks, same to you!',
      ne: 'धन्यवाद, तपाईंलाई पनि!',
      note: {
        en: 'The fastest all-purpose bounce-back to any good wish — works smoothly in both du and Sie.',
        ne: 'कसैले राम्रो दिन वा बेलुकाको शुभकामना दिँदा सबैभन्दा छिटो फर्काउने जवाफ — du र Sie दुवैमा मिल्छ।',
      },
    },
    {
      id: 'sf-01-p-10',
      de: 'Bis später!',
      spoken: 'Bis dann!',
      register: 'neutral',
      en: 'See you later! / Catch you then!',
      ne: 'पछि भेटौँला! / त्यतिबेला भेटौँला!',
      note: {
        en: 'Works seamlessly with friends, coworkers, and teachers alike — swap in "Bis morgen!" for tomorrow.',
        ne: 'साथी, सहकर्मी र टिचर सबैसँग सजिलै मिल्छ — भोलि भेट्ने भए "Bis morgen!" भन्नुहोस्।',
      },
    },
    {
      id: 'sf-01-p-11',
      de: 'Tschüss!',
      spoken: 'Ciao!',
      register: 'informal',
      en: 'Bye! / See ya!',
      ne: 'बाई!',
      note: {
        en: 'Everyday goodbye; "Tschüss!" is super common in casual shops too.',
        ne: 'दैनिक बिदाइ; आजकल धेरै पसलहरूमा पनि "Tschüss!" मजाले भनिन्छ।',
      },
    },
    {
      id: 'sf-01-p-12',
      de: 'Moin!',
      spoken: 'Servus!',
      register: 'informal',
      en: 'Hey! (North Germany: Moin / South & Austria: Servus)',
      ne: 'हाई! (उत्तर जर्मनी: Moin / दक्षिण र अस्ट्रिया: Servus)',
      note: {
        en: 'Regional flavor: "Moin!" works all day in Hamburg; "Servus!" is hi and bye in Munich and Austria.',
        ne: 'क्षेत्रीय बोली: ह्याम्बर्गतिर दिनभरि "Moin!" चल्छ; म्युनिख र अस्ट्रियामा "Servus!" भेट्दा र छुट्टिँदा दुवैमा चल्छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'nepali',
      title: {
        en: 'Sie and du work just like तपाईं and तिमी',
        ne: 'Sie र du ठ्याक्कै तपाईं र तिमीजस्तै हुन्',
      },
      body: {
        en: 'English only has "you", so Nepali gives you a real head start here. Use "Sie" (तपाईं) with strangers, teachers, shop staff, and offices. Use "du" (तिमी) with friends, classmates, WG-mates, and most people your age. Just like in Nepali, wait for an older or senior person to offer "du" first.',
        ne: 'अङ्ग्रेजीमा "you" मात्र हुन्छ, तर नेपालीको तपाईं र तिमीजस्तै जर्मनमा पनि Sie र du छुट्टै छन्। अपरिचित, टिचर, पसल र अफिसमा "Sie" (तपाईं) भन्नुहोस्। साथी, सहपाठी, WG का साथी र आफ्नै उमेरकासँग "du" (तिमी) चल्छ। नेपालीमा जस्तै ठूलाले आफैँ नभन्दासम्म "du" सुरु नगर्नुहोस्।',
      },
      table: {
        caption: {
          en: 'Same everyday moments in Sie vs. du',
          ne: 'एउटै कुराकानी Sie र du मा',
        },
        head: ['Situation', 'Sie (तपाईं)', 'du (तिमी)'],
        rows: [
          ['Check-in', 'Wie geht es Ihnen?', 'Na, alles klar?'],
          ['Ask back', 'Und Ihnen?', 'Und dir?'],
          ['Good wish reply', 'Danke, Ihnen auch!', 'Danke, dir auch!'],
          ['Goodbye', 'Auf Wiedersehen!', 'Tschüss!'],
        ],
      },
    },
    {
      kind: 'say',
      title: {
        en: 'Real answers to "Wie geht\'s?" stay short and grounded',
        ne: '"Wie geht\'s?" को वास्तविक जवाफ छोटो र सहज हुन्छ',
      },
      body: {
        en: 'In Germany, people don\'t expect a huge "Awesome!!". Short, relaxed replies like "Läuft!" (things are rolling), "Passt schon" (all good), or "Gut, danke — und selbst?" sound completely natural.',
        ne: 'जर्मनीमा "एकदम गजब!" भनेर धेरै बढाइचढाइ गरिरहनु पर्दैन। "Läuft!" (मजाले चल्दै छ), "Passt schon" (ठिकै छ), वा "Gut, danke — und selbst?" भन्दा ठ्याक्कै स्थानीय मान्छेजस्तै सुनिन्छ।',
      },
      examples: [
        {
          de: 'Läuft super, danke!',
          en: 'Going great, thanks!',
          ne: 'एकदम राम्रो चल्दै छ, धन्यवाद!',
        },
        {
          de: 'Passt schon. Und bei dir?',
          en: 'All good. And with you?',
          ne: 'ठिकै छ। अनि तिम्रो तिर?',
        },
        {
          de: 'Muss ja, ne?',
          en: 'Hanging in there, you know?',
          ne: 'चलिराछ, के गर्नु है?',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'Regional hellos & the "Gute Nacht" rule',
        ne: 'क्षेत्रीय हाई-हेलो र "Gute Nacht" को नियम',
      },
      body: {
        en: 'Even inside Köln you\'ll meet people from all over DACH: Lena from Hamburg says "Moin!" morning, noon, or night, while Tobias from Munich says "Servus!". One universal rule everywhere: "Gute Nacht!" is only for going to sleep or leaving late — never to greet someone at 8 p.m.',
        ne: 'कोलोनमै पनि जर्मन बोल्ने विभिन्न ठाउँका मान्छे भेटिन्छन्: ह्याम्बर्गकी लेना बिहान-बेलुका जहिल्यै "Moin!" भन्छिन्, अनि म्युनिखका तोबियास "Servus!" भन्छन्। एउटा नियम चाहिँ सबैतिर एउटै छ: "Gute Nacht!" सुत्न जाँदा वा राति ढिलो छुट्टिँदा मात्र भनिन्छ, बेलुका भेट्दा होइन।',
      },
      examples: [
        {
          de: 'Moin! Alles klar?',
          en: 'Hey! All good? (Northern Germany, any time of day)',
          ne: 'हाई! सन्चै छ? (उत्तर जर्मनीमा जुनसुकै बेला)',
        },
        {
          de: 'Servus! Bis morgen!',
          en: 'Bye! See you tomorrow! (Bavaria & Austria)',
          ne: 'बाई! भोलि भेटौँला! (बभेरिया र अस्ट्रियातिर)',
        },
        {
          de: 'Schlaf gut — gute Nacht!',
          en: 'Sleep well — good night!',
          ne: 'राम्ररी सुत्नू — गुड नाइट!',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Hallo! Wie geht es dir?',
      spoken: 'Hey! Na, alles klar?',
      note: {
        en: 'Among peers in Germany, "Na, alles klar?" or "Wie geht\'s?" replaces stiff greetings in one relaxed breath.',
        ne: 'साथीहरूबीच लामो "Wie geht es dir?" को सट्टा "Na, alles klar?" वा "Wie geht\'s?" ले नै हाई र कस्तो छ दुवैको काम गर्छ।',
      },
    },
    {
      textbook: 'Guten Abend!',
      spoken: '\'n Abend!',
      note: {
        en: 'In real everyday speech, "Guten" is routinely shortened or dropped — just like "Guten Morgen!" becomes "Morgen!".',
        ne: 'दैनिक बोलचालमा "Guten" धेरैजसो छोट्याएर वा छोडेर बोलिन्छ — जस्तै "Guten Morgen!" को सट्टा "Morgen!"।',
      },
    },
    {
      textbook: 'Danke, es geht mir gut. Und Ihnen?',
      spoken: 'Gut, danke — und selbst?',
      note: {
        en: 'Short, natural rhythm; "Und selbst?" works smoothly in both du and Sie (or say "Und Ihnen?" in formal settings).',
        ne: 'छोटो र स्वाभाविक ताल; "Und selbst?" चाहिँ du र Sie दुवैमा मजाले मिल्छ (औपचारिकमा "Und Ihnen?" पनि भन्न सकिन्छ)।',
      },
    },
    {
      textbook: 'Danke, ich wünsche Ihnen auch einen schönen Tag.',
      spoken: 'Danke, gleichfalls!',
      note: {
        en: '"Gleichfalls!" (or "Ihnen auch!") is the fastest everyday bounce-back in shops, cafés, and hallways.',
        ne: 'पसल, क्याफे र बाटोमा शुभकामना फर्काउने सबैभन्दा छिटो तरिका "Gleichfalls!" (वा "Ihnen auch!") हो।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-01-v-1',
      de: 'Morgen',
      article: 'der',
      plural: 'die Morgen',
      pos: 'noun',
      en: 'morning',
      ne: 'बिहान',
      example: {
        de: 'Am Morgen ist es in Köln noch ganz ruhig.',
        en: 'In the morning it\'s still really quiet in Köln.',
        ne: 'बिहानतिर कोलोन अझै एकदम शान्त हुन्छ।',
      },
    },
    {
      id: 'sf-01-v-2',
      de: 'Abend',
      article: 'der',
      plural: 'die Abende',
      pos: 'noun',
      en: 'evening',
      ne: 'बेलुका',
      example: {
        de: 'Ich wünsche Ihnen noch einen schönen Abend!',
        en: 'Have a lovely rest of your evening!',
        ne: 'तपाईंको बेलुका रमाइलो होस्!',
      },
    },
    {
      id: 'sf-01-v-3',
      de: 'Nacht',
      article: 'die',
      plural: 'die Nächte',
      pos: 'noun',
      en: 'night',
      ne: 'रात',
      example: {
        de: 'Gute Nacht, schlaf gut!',
        en: 'Good night, sleep well!',
        ne: 'गुड नाइट, राम्ररी सुत्नू!',
      },
    },
    {
      id: 'sf-01-v-4',
      de: 'Nachbar',
      article: 'der',
      plural: 'die Nachbarn',
      pos: 'noun',
      en: 'neighbor',
      ne: 'छिमेकी',
      example: {
        de: 'Mein Nachbar Jonas ist super nett.',
        en: 'My neighbor Jonas is super nice.',
        ne: 'मेरो छिमेकी जोनास एकदम मिलनसार छन्।',
      },
    },
    {
      id: 'sf-01-v-5',
      de: 'Frau',
      article: 'die',
      plural: 'die Frauen',
      pos: 'noun',
      en: 'woman / Ms.',
      ne: 'महिला / फ्राउ (सम्मान)',
      example: {
        de: 'Guten Morgen, Frau Weber!',
        en: 'Good morning, Frau Weber!',
        ne: 'गुड मर्निङ, फ्राउ वेबर!',
      },
    },
    {
      id: 'sf-01-v-6',
      de: 'Herr',
      article: 'der',
      plural: 'die Herren',
      pos: 'noun',
      en: 'man / Mr.',
      ne: 'पुरुष / हेर (सम्मान)',
      example: {
        de: '\'n Abend, Herr Schmidt!',
        en: 'Evening, Herr Schmidt!',
        ne: 'नमस्ते, हेर श्मिट!',
      },
    },
    {
      id: 'sf-01-v-7',
      de: 'alles klar',
      pos: 'phrase',
      en: 'all good / got it',
      ne: 'सब ठिक छ / बुझियो',
      example: {
        de: 'Na, alles klar bei dir?',
        en: 'Hey, everything good with you?',
        ne: 'के छ, तिम्रो तिर सब ठिक छ?',
      },
    },
    {
      id: 'sf-01-v-8',
      de: 'gleichfalls',
      pos: 'adv',
      en: 'same to you / likewise',
      ne: 'तपाईंलाई पनि / तिमीलाई पनि',
      example: {
        de: 'Schönen Tag noch! — Danke, gleichfalls!',
        en: 'Have a nice day! — Thanks, same to you!',
        ne: 'दिन रमाइलो होस्! — धन्यवाद, तपाईंलाई पनि!',
      },
    },
    {
      id: 'sf-01-v-9',
      de: 'bis später',
      pos: 'phrase',
      en: 'see you later',
      ne: 'पछि भेटौँला',
      example: {
        de: 'Ich muss los — bis später!',
        en: 'I\'ve gotta run — see you later!',
        ne: 'म जानुपर्यो — पछि भेटौँला!',
      },
    },
    {
      id: 'sf-01-v-10',
      de: 'schön',
      pos: 'adj',
      en: 'nice / lovely',
      ne: 'राम्रो / रमाइलो',
      example: {
        de: 'Schön, dich wiederzusehen!',
        en: 'Nice to see you again!',
        ne: 'फेरि भेट्न पाउँदा खुसी लाग्यो!',
      },
    },
    {
      id: 'sf-01-v-11',
      de: 'gut',
      pos: 'adj',
      en: 'good / well',
      ne: 'राम्रो / ठिक',
      example: {
        de: 'Mir geht es richtig gut heute.',
        en: 'I\'m doing really well today.',
        ne: 'आज मलाई एकदमै राम्रो छ।',
      },
    },
    {
      id: 'sf-01-v-12',
      de: 'gehen',
      pos: 'verb',
      en: 'to go (also in "wie geht\'s")',
      ne: 'जानु (कस्तो छ सोध्दा पनि प्रयोग हुन्छ)',
      example: {
        de: 'Wir gehen jetzt zusammen zum Kurs.',
        en: 'We\'re heading to class together now.',
        ne: 'हामी अहिले सँगै क्लास जाँदै छौँ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Jonas passes you in the stairwell in the morning. Reply warmly and bounce the check-in back.',
        ne: 'बिहान भर्याङमा जोनासले सन्चो-बिसन्चो सोध्छन्। सहज जवाफ दिएर उता पनि सोध्नुहोस्।',
      },
      cue: { de: 'Hey Lakshmi! Na, alles klar?', speaker: 'jonas' },
      model: { de: 'Morgen, Jonas! Ja, läuft super. Und selbst?', speaker: 'lakshmi' },
      explain: {
        en: '"Morgen!", "Läuft!", and "Und selbst?" sound relaxed and completely natural.',
        ne: '"Morgen!", "Läuft!" र "Und selbst?" ले कुराकानी एकदम सहज र स्वाभाविक बनाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Frau Weber greets you politely before class. Reply using formal Sie.',
        ne: 'क्लासअघि फ्राउ वेबरले औपचारिक नमस्ते गर्छिन्। शिष्ट "Sie" मा जवाफ फर्काउनुहोस्।',
      },
      cue: { de: 'Guten Morgen, Frau Shrestha! Wie geht es Ihnen?', speaker: 'weber' },
      model: { de: 'Guten Morgen, Frau Weber! Danke, sehr gut. Und Ihnen?', speaker: 'lakshmi' },
      explain: {
        en: 'Match her formal register with "Frau Weber" and "Und Ihnen?".',
        ne: 'औपचारिकता मिलाउन "Frau Weber" र "Und Ihnen?" भन्नुहोस्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena from Hamburg greets you with a northern "Moin!". Answer casually.',
        ne: 'ह्याम्बर्गकी लेनाले "Moin!" भनेर बोलाउँछिन्। साथीको पाराले जवाफ दिनुहोस्।',
      },
      cue: { de: 'Moin Lakshmi! Wie geht\'s dir heute?', speaker: 'lena' },
      model: { de: 'Hey Lena! Passt schon, danke. Und bei dir?', speaker: 'lakshmi' },
      explain: {
        en: '"Passt schon" and "Und bei dir?" keep peer small talk light and natural.',
        ne: '"Passt schon" र "Und bei dir?" साथीहरूबीचको गफमा एकदम सुहाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Herr Schmidt wishes you a nice evening as you leave the shop. Bounce it back fast.',
        ne: 'पसलबाट निस्कँदा हेर श्मिटले बेलुका रमाइलो होस् भन्छन्। छिटो जवाफ फर्काउनुहोस्।',
      },
      cue: { de: 'Vielen Dank! Schönen Abend noch!', speaker: 'schmidt' },
      model: { de: 'Danke, gleichfalls! Auf Wiedersehen!', speaker: 'lakshmi' },
      explain: {
        en: '"Danke, gleichfalls!" is the go-to reply in German shops and bakeries.',
        ne: 'जर्मन पसल र बेकरीमा "Danke, gleichfalls!" सबैभन्दा चलनचल्तीको जवाफ हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas has to run and says goodbye. Wrap up casually.',
        ne: 'जोनास हतारमा छन् र बाई भन्छन्। सहज तरिकाले बिदाइ गर्नुहोस्।',
      },
      cue: { de: 'Ich muss los, wir sehen uns! Bis später!', speaker: 'jonas' },
      model: { de: 'Alles klar, bis später! Ciao!', speaker: 'lakshmi' },
      explain: {
        en: 'Echoing "Bis später!" with "Ciao!" or "Tschüss!" ends peer chats smoothly.',
        ne: '"Bis später!" सँगै "Ciao!" वा "Tschüss!" भन्दा बिदाइ एकदम मिठो सुनिन्छ।',
      },
    },
  ],

  mission: {
    en: 'Today, say two greetings aloud right after each other: casual "Hey! Na, alles klar?" and formal "Guten Morgen! Wie geht es Ihnen?", plus "Danke, gleichfalls!" as your reflex reply.',
    ne: 'आजै मुखले दुईथरी नमस्ते अभ्यास गर्नुहोस्: साथीको "Hey! Na, alles klar?" र औपचारिक "Guten Morgen! Wie geht es Ihnen?", अनि छिटो जवाफको रूपमा "Danke, gleichfalls!" भन्नुहोस्।',
  },
};
