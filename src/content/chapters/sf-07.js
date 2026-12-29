// Part I · Chapter 07 — Danke, sorry & bis dann!
export default {
  id: 'sf-07',
  level: 'I',
  unit: 'kontakte',
  status: 'ready',
  scene: 'compliment-smile',
  title: {
    de: 'Danke, sorry & bis dann!',
    en: 'Thanking, Compliments, Sorry & Smooth Goodbyes',
    ne: 'धन्यवाद, सरी, प्रशंसा र बिदाइ',
  },

  canDo: [
    {
      en: 'Thank someone warmly for something specific and give or accept casual compliments.',
      ne: 'कसैले गरेको सानो सहयोगका लागि मनैदेखि धन्यवाद दिन र सहजै प्रशंसा गर्न वा स्वीकार्न सक्छु।',
    },
    {
      en: 'Separate "Tschuldigung" (excuse me) from "Tut mir leid / Sorry" (apologizing).',
      ne: 'बाटो माग्दाको "Tschuldigung" र गल्ती हुँदाको "Tut mir leid / Sorry" छुट्टाछुट्टै मिलाएर बोल्न सक्छु।',
    },
    {
      en: 'Wrap up a chat smoothly with "So, ich muss dann mal los" and a warm goodbye.',
      ne: '"So, ich muss dann mal los" भन्दै नमीठो नलाग्ने गरी कुरा टुङ्ग्याएर बिदा हुन सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi thanks Hannah for bringing tea and compliments her jacket, navigates a café aisle and a tiny coffee spill smoothly, and leaves Lena’s place right on time without an awkward exit.',
    ne: 'लक्ष्मी चिया ल्याइदिएकी हान्नालाई मनैदेखि धन्यवाद दिँदै ज्याकेटको तारिफ गर्छिन्, क्याफेमा बाटो माग्ने र कप ठोक्किँदा सरी भन्ने अभ्यास गर्छिन्, अनि लेनाकहाँबाट मिठो तरिकाले बिदा हुन्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Specific thanks & everyday compliments',
        ne: 'मनैदेखि धन्यवाद र प्रशंसा',
      },
      setting: {
        en: 'In the uni courtyard with close friend Hannah — casual "du".',
        ne: 'युनिभर्सिटीको चौरमा मिल्ने साथी हान्नासँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'compliment-smile',
      lines: [
        {
          id: 'd1-1',
          speaker: 'hannah',
          de: 'Hey Lakshmi, ich hab dir einen warmen Tee mitgebracht.',
          spoken: "Hey Lakshmi, hab dir 'nen Tee mitgebracht.",
          en: 'Hey Lakshmi, I brought you a warm tea.',
          ne: 'हे लक्ष्मी, मैले तिम्रो लागि तातो चिया ल्याइदिएकी छु।',
          focus: ['mitgebracht'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Oh, danke dir fürs Mitbringen! Das ist voll lieb von dir.',
          en: 'Oh, thanks for bringing that! That is so sweet of you.',
          ne: 'ओहो, ल्याइदिएकोमा धेरै धन्यवाद! कति राम्रो गर्‍यौ!',
          focus: ['danke dir', 'voll lieb von dir'],
        },
        {
          id: 'd1-3',
          speaker: 'hannah',
          de: 'Kein Ding, gerne doch! Bei dem kalten Wetter braucht man das.',
          en: 'No worries, anytime! You need that in this cold weather.',
          ne: 'केही छैन, खुसीसाथ! यस्तो चिसो मौसममा यत्ति त चाहिन्छ नि।',
          focus: ['Kein Ding', 'gerne doch'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Übrigens, coole Jacke! Die Farbe steht dir richtig gut.',
          spoken: 'Coole Jacke, steht dir voll gut!',
          en: 'By the way, cool jacket! That color really suits you.',
          ne: 'अनि नि, ज्याकेट बबाल छ त! यो रङ तिमीलाई एकदम सुहाएको छ।',
          focus: ['steht dir richtig gut'],
        },
        {
          id: 'd1-5',
          speaker: 'hannah',
          de: 'Oh, danke! Hab ich letzte Woche günstig im Secondhand gefunden.',
          en: 'Oh, thanks! I found it cheap at a thrift shop last week.',
          ne: 'ओहो, धन्यवाद! गएको हप्ता सेकेन्डह्यान्ड पसलमा सस्तोमै भेटेकी हुँ।',
          focus: ['Oh, danke!'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Echt? Mega guter Fund! Du hast einfach ein Auge dafür.',
          en: 'Really? Awesome find, you just have an eye for that.',
          ne: 'हो र? गजबको भेट भयो त, तिम्रो रोजाइ साँच्चै दामी छ।',
          focus: ['Mega guter Fund'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Excuse me vs. My bad & No worries',
        ne: 'माफ गर्नुहोस् र सरीको फरक',
      },
      setting: {
        en: 'In a busy café booth with Lena and Jonas — casual "du".',
        ne: 'भीडभाड क्याफेको टेबलमा लेना र जोनाससँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'thank-you-cup',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lakshmi',
          de: 'Tschuldigung, darf ich da mal kurz durch?',
          spoken: 'Tschuldigung, darf ich kurz durch?',
          en: 'Excuse me, could I squeeze past there real quick?',
          ne: 'सरी है, म एकछिन यहाँबाट छिर्न मिल्छ?',
          focus: ['Tschuldigung', 'kurz durch'],
        },
        {
          id: 'd2-2',
          speaker: 'lena',
          de: 'Na klar, bitte schön! Ich mach dir kurz Platz.',
          en: 'Of course, go right ahead! Let me make room for you.',
          ne: 'हुन्छ नि, जाऊ! म तिम्रो लागि अलि बाटो छोडिदिन्छु।',
          focus: ['bitte schön'],
        },
        {
          id: 'd2-3',
          speaker: 'jonas',
          de: 'Hey Lakshmi, setz dich! Oh, warte — wolltest du grad was sagen?',
          en: 'Hey Lakshmi, have a seat! Oh wait — were you just about to say something?',
          ne: 'हे लक्ष्मी, बस न! ओ पख — तिमी भर्खर केही भन्न लागेकी थियौ?',
          focus: ['wolltest du grad'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Oh sorry, red du zuerst! Ups, deine Tasse — tut mir leid!',
          en: 'Oh sorry, you go first! Oops — your cup, I am so sorry!',
          ne: 'ओहो सरी, पहिले तिमी भन! अरे — तिम्रो कप ठोक्कियो, सरी है!',
          focus: ['red du zuerst', 'tut mir leid'],
        },
        {
          id: 'd2-5',
          speaker: 'jonas',
          de: 'Alles gut, halb so wild! Ist ja kaum was rausgeschwappt.',
          en: 'All good, no big deal! Barely anything spilled anyway.',
          ne: 'केही भएको छैन, त्यति ठूलो कुरा होइन! खासै पोखिएकै छैन नि।',
          focus: ['halb so wild'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Mein Fehler! Ich hol schnell ein paar Servietten.',
          en: 'My bad! Let me grab a few napkins real quick.',
          ne: 'मेरो गल्ती भयो! म छिट्टै अलिकति टिस्यु लिएर आउँछु।',
          focus: ['Mein Fehler'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Wrapping up & saying goodbye smoothly',
        ne: 'कुरा टुङ्ग्याएर राम्रोसँग बिदा हुने',
      },
      setting: {
        en: 'Leaving Lena’s WG before catching the bus — casual "du".',
        ne: 'बस समात्न लेनाको WG बाट निस्कँदै गर्दा — सहज "du"।',
      },
      register: 'informal',
      scene: 'goodbye-doorway-wave',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lakshmi',
          de: 'So, ich muss dann mal langsam los. Mein Bus kommt gleich.',
          spoken: 'So, ich muss dann mal los.',
          en: 'Alright, I should slowly get going. My bus is coming soon.',
          ne: 'ल, म अब बिस्तारै लाग्नुपर्छ। मेरो बस आउनै लाग्यो।',
          focus: ['So, ich muss dann mal langsam los'],
        },
        {
          id: 'd3-2',
          speaker: 'lena',
          de: 'Alles klar! War echt schön, dass wir uns gesehen haben.',
          en: 'Got it! It was really great seeing you.',
          ne: 'हुन्छ! आज भेटेर साँच्चै रमाइलो भयो।',
          focus: ['War echt schön'],
        },
        {
          id: 'd3-3',
          speaker: 'lakshmi',
          de: 'Fand ich auch! Danke noch mal für den Kaffee und den Kuchen.',
          en: 'Same here! Thanks again for the coffee and cake.',
          ne: 'मलाई पनि एकदम रमाइलो लाग्यो! कफी र केकको लागि फेरि धन्यवाद।',
          focus: ['Danke noch mal'],
        },
        {
          id: 'd3-4',
          speaker: 'lena',
          de: 'Immer gerne! Komm gut heim und meld dich kurz.',
          spoken: 'Gerne! Komm gut heim!',
          en: 'Anytime! Get home safe and drop me a quick text.',
          ne: 'जहिले नि! राम्ररी घर पुग अनि पुगेर सानो म्यासेज गर है।',
          focus: ['Komm gut heim'],
        },
        {
          id: 'd3-5',
          speaker: 'lakshmi',
          de: 'Mach ich! Wir sehen uns nächste Woche in der Uni.',
          en: 'Will do! See you next week at uni.',
          ne: 'गर्छु नि! अर्को हप्ता युनिभर्सिटीमा भेटौँला।',
          focus: ['nächste Woche'],
        },
        {
          id: 'd3-6',
          speaker: 'lena',
          de: "Ja, bis nächste Woche! Mach's gut! Tschüss!",
          en: 'Yes, see you next week! Take care! Bye!',
          ne: 'ल, अर्को हप्ता भेटौँला! ख्याल राख है! बाई!',
          focus: ['bis nächste Woche', 'Tschüss'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-07-p-1',
      de: 'Danke dir fürs Mitbringen — voll lieb!',
      register: 'informal',
      en: 'Thanks for bringing that — so sweet of you!',
      ne: 'ल्याइदिएकोमा धन्यवाद — कति राम्रो गर्‍यौ!',
      note: {
        en: 'Naming what you thank someone for makes it feel genuine.',
        ne: 'के को लागि धन्यवाद दिएको हो त्यो खुलाउँदा अझै आत्मीय सुनिन्छ।',
      },
    },
    {
      id: 'sf-07-p-2',
      de: 'Kein Ding, gerne doch!',
      spoken: 'Gerne!',
      register: 'informal',
      en: 'No worries, happy to!',
      ne: 'केही छैन, खुसीसाथ!',
      note: {
        en: 'The go-to reply to "Danke" among friends and coworkers.',
        ne: 'साथी वा सहकर्मीले धन्यवाद भन्दा सबैभन्दा स्वाभाविक जवाफ।',
      },
    },
    {
      id: 'sf-07-p-3',
      de: 'Coole Jacke, steht dir richtig gut!',
      spoken: 'Steht dir voll gut!',
      register: 'informal',
      en: 'Cool jacket, it looks really great on you!',
      ne: 'दामी ज्याकेट, तिमीलाई एकदम सुहाएको छ!',
      note: {
        en: '"stehen + Dativ" means a color, outfit, or haircut suits someone.',
        ne: 'कपडा, रङ वा कपाल सुहायो भन्न जर्मनमा "steht dir gut" भनिन्छ।',
      },
    },
    {
      id: 'sf-07-p-4',
      de: 'Oh, danke! Das freut mich.',
      register: 'neutral',
      en: 'Oh, thank you! That makes me happy.',
      ne: 'ओहो, धन्यवाद! सुनेर खुसी लाग्यो।',
      note: {
        en: 'Clean, graceful way to accept any compliment.',
        ne: 'कसैले प्रशंसा गर्दा नलजाई सहजै स्वीकार्ने राम्रो तरिका।',
      },
    },
    {
      id: 'sf-07-p-5',
      de: 'Tschuldigung, darf ich mal kurz durch?',
      register: 'neutral',
      en: 'Excuse me, may I squeeze past real quick?',
      ne: 'माफ गर्नुहोस्, म एकछिन यहाँबाट जान मिल्ला?',
      note: {
        en: 'Everyday German on trains, in shops, and in crowded cafés.',
        ne: 'रेल, पसल वा भीड भएको क्याफेमा बाटो माग्दा सधैँ काम लाग्छ।',
      },
    },
    {
      id: 'sf-07-p-6',
      de: 'Oh sorry, tut mir voll leid!',
      register: 'informal',
      en: 'Oh sorry, I am really sorry about that!',
      ne: 'ओहो सरी, साँच्चै माफ गर है!',
      note: {
        en: 'Warm apology when you bump someone or spill something.',
        ne: 'कसैसँग ठोक्किँदा वा केही पोखिँदा साथीसँग माफी माग्न।',
      },
    },
    {
      id: 'sf-07-p-7',
      de: 'Oh sorry, mein Fehler!',
      register: 'informal',
      en: 'Oh sorry, my bad!',
      ne: 'ओहो सरी, मेरो गल्ती भयो!',
      note: {
        en: 'Quick, low-drama way to own a small slip-up.',
        ne: 'सानो गल्ती हुँदा कुरा नबढाई सीधै स्वीकार्ने शैली।',
      },
    },
    {
      id: 'sf-07-p-8',
      de: 'Macht nichts, halb so wild!',
      spoken: 'Kein Problem, alles gut.',
      register: 'informal',
      en: 'No worries, not a big deal at all!',
      ne: 'केही छैन, त्यति ठूलो कुरा होइन!',
      note: {
        en: 'Instantly puts the other person at ease after a small mistake.',
        ne: 'कसैले सानो गल्ती गरेर सरी भन्दा तुरुन्तै सहज बनाइदिन्छ।',
      },
    },
    {
      id: 'sf-07-p-9',
      de: 'Oh sorry, red du zuerst!',
      register: 'informal',
      en: 'Oh sorry, you go first!',
      ne: 'ओहो सरी, पहिले तिमी भन!',
      note: {
        en: 'Lifesaver when two people start talking at the exact same second.',
        ne: 'दुई जना एकैचोटि बोल्न थाल्दा कुरा मिलाउने सजिलो वाक्य।',
      },
    },
    {
      id: 'sf-07-p-10',
      de: 'Entschuldigung, das tut mir sehr leid.',
      register: 'formal',
      en: "Excuse me, I'm very sorry about that.",
      ne: 'माफ गर्नुहोला, यसको लागि म साँच्चै माफी माग्छु।',
      note: {
        en: 'Clear, polite formal apology with strangers, teachers, or bosses.',
        ne: 'अपरिचित, टिचर वा अफिसमा शिष्ट तरिकाले माफी माग्दा।',
      },
    },
    {
      id: 'sf-07-p-11',
      de: 'So, ich muss dann mal langsam los.',
      spoken: 'So, ich mach mich mal auf den Weg.',
      register: 'informal',
      en: 'Alright, I should slowly head off now.',
      ne: 'ल, म अब बिस्तारै निस्कनुपर्छ।',
      note: {
        en: 'Starting with "So..." is the classic German cue that you are leaving.',
        ne: '"So..." बाट सुरु गर्नु नै जर्मनीमा "अब म जान्छु है" भन्ने प्राकृतिक संकेत हो।',
      },
    },
    {
      id: 'sf-07-p-12',
      de: 'Komm gut heim! Bis nächste Woche!',
      register: 'informal',
      en: 'Get home safe! See you next week!',
      ne: 'राम्ररी घर पुग है! अर्को हप्ता भेटौँला!',
      note: {
        en: 'Warm parting wish Germans say almost every evening.',
        ne: 'बेलुका वा राति छुट्टिँदा जर्मनीमा लगभग सधैँ भनिने मिठो बिदाइ।',
      },
    },
  ],

  theory: [
    {
      kind: 'watch',
      title: {
        en: 'Entschuldigung vs. Tut mir leid vs. Sorry',
        ne: 'Entschuldigung, Tut mir leid र Sorry को सही ठाउँ',
      },
      body: {
        en: 'Use "Entschuldigung" (usually clipped to "Tschuldigung") to get attention or squeeze past someone. Use "Tut mir leid" — or casual "Sorry!" with friends — when you actually made a mistake or bumped into someone.',
        ne: 'बाटो माग्न वा कसैको ध्यान तान्न "Entschuldigung" (बोलचालमा "Tschuldigung") भन्नुहोस्। तर केही गल्ती भयो वा ठोक्कियो भने "Tut mir leid" वा साथीहरूसँग "Sorry!" भनिन्छ।',
      },
      examples: [
        {
          de: 'Tschuldigung, ist hier noch frei?',
          en: 'Excuse me, is this seat still free?',
          ne: 'माफ गर्नुहोला, यो सिट खाली छ?',
        },
        {
          de: 'Oh sorry, das tut mir echt leid!',
          en: 'Oh sorry, I am really sorry about that!',
          ne: 'ओहो सरी, साँच्चै माफ गर है!',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'The famous German "So…" exit signal',
        ne: 'जर्मनीमा निस्कने बेलाको प्रसिद्ध "So…"',
      },
      body: {
        en: 'In Germany, people rarely vanish abruptly or drag out a 20-minute doorway chat. Saying a drawn-out "So…" (often while grabbing your bag or tapping your knees) tells everyone warmly: time to wrap up!',
        ne: 'जर्मनीमा भेटघाट टुङ्ग्याउनुपर्दा अलमल नगरी "So…" (नेपालीको "ल अब..." जस्तै) भनेर झोला समाउँदै उठ्ने चलन छ। यसले कसैलाई नराम्रो नलाग्ने गरी "अब निस्कन्छु" भन्ने संकेत दिन्छ।',
      },
      examples: [
        {
          de: 'So, ich muss dann mal los.',
          en: 'Alright, I need to head out now.',
          ne: 'ल, म अब लाग्नुपर्छ है।',
        },
        {
          de: 'So, ich mach mich mal auf den Weg!',
          en: 'Alright, I am going to get on my way!',
          ne: 'ल, म अब बाटो लाग्छु है!',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Accept compliments cleanly without deflecting',
        ne: 'प्रशंसा पाउँदा "हैन त्यस्तो छैन" नगरी सीधा "Danke!" भन्नुहोस्',
      },
      body: {
        en: 'In Kathmandu, modesty often makes us brush off compliments ("ए, पुरानो हो नि!"). In Germany, rejecting a compliment can feel slightly awkward — a smiling "Oh, danke! Das freut mich" lands best.',
        ne: 'काठमाडौंतिर कसैले लुगा राम्रो छ भन्दा हामी प्रायः "ए, पुरानो हो नि" भनेर टार्छौँ। जर्मनीमा चाहिँ प्रशंसा टार्नुभन्दा मुस्कुराएर "Oh, danke!" भन्नु धेरै राम्रो मानिन्छ।',
      },
      examples: [
        {
          de: 'Coole Jacke! — Oh, danke! Freut mich.',
          en: 'Cool jacket! — Oh, thanks! Glad you like it.',
          ne: 'ज्याकेट दामी छ! — ओहो, धन्यवाद! सुनेर खुसी लाग्यो।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Vielen Dank! — Bitte schön, gern geschehen.',
      spoken: 'Danke dir! — Kein Ding, gerne doch!',
      note: {
        en: '"Kein Ding" and "Gerne!" are what 20-somethings actually reply in daily life.',
        ne: 'दैनिक बोलचालमा युवाहरूले "gern geschehen" भन्दा "Kein Ding!" वा "Gerne!" धेरै बोल्छन्।',
      },
    },
    {
      textbook: 'Entschuldigen Sie bitte die Störung.',
      spoken: 'Tschuldigung, darf ich mal kurz stören?',
      note: {
        en: '"Entschuldigung" is routinely clipped to "Tschuldigung" in real spoken German — or "darf ich mal kurz durch?" when squeezing past.',
        ne: 'बोलचालमा लामो "Entschuldigung" छोट्टिएर प्रायः "Tschuldigung" सुनिन्छ — बाटो माग्दा "darf ich mal kurz durch?" भनिन्छ।',
      },
    },
    {
      textbook: 'Ich muss jetzt gehen. Auf Wiedersehen.',
      spoken: 'So, ich muss dann mal los — bis dann!',
      note: {
        en: 'Leading with "So..." is the universal German cue for wrapping up warmly — finish with "bis dann!" or "Ciao!".',
        ne: '"So..." बाट सुरु गरेर "bis dann!" वा "Ciao!" भन्दा बिदाइ एकदम प्राकृतिक हुन्छ।',
      },
    },
    {
      textbook: 'Das macht überhaupt nichts aus.',
      spoken: 'Macht nichts, halb so wild!',
      note: {
        en: 'Short, warm reassurance after any tiny mishap.',
        ne: 'सानोतिनो गल्ती हुँदा "केही भाको छैन" भन्न यही छोटो रूप चल्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-07-v-1',
      de: 'Kompliment',
      article: 'das',
      plural: 'die Komplimente',
      pos: 'noun',
      en: 'compliment',
      ne: 'प्रशंसा / तारिफ',
      example: {
        de: 'Danke für das liebe Kompliment!',
        en: 'Thanks for the sweet compliment!',
        ne: 'यस्तो मिठो तारिफको लागि धन्यवाद!',
      },
    },
    {
      id: 'sf-07-v-2',
      de: 'Fehler',
      article: 'der',
      plural: 'die Fehler',
      pos: 'noun',
      en: 'mistake',
      ne: 'गल्ती',
      example: {
        de: 'Oh sorry, das war echt mein Fehler.',
        en: 'Oh sorry, that was really my mistake.',
        ne: 'ओहो सरी, त्यो साँच्चै मेरो गल्ती थियो।',
      },
    },
    {
      id: 'sf-07-v-3',
      de: 'Weg',
      article: 'der',
      plural: 'die Wege',
      pos: 'noun',
      en: 'way / path',
      ne: 'बाटो',
      example: {
        de: 'So, ich mach mich jetzt auf den Weg.',
        en: 'Alright, I am heading on my way now.',
        ne: 'ल, म अब बाटो लाग्छु।',
      },
    },
    {
      id: 'sf-07-v-4',
      de: 'Entschuldigung',
      article: 'die',
      plural: 'die Entschuldigungen',
      pos: 'noun',
      en: 'excuse me / apology',
      ne: 'माफी / माफ गर्नुहोस्',
      example: {
        de: 'Entschuldigung, könnten Sie mich kurz vorbeilassen?',
        en: 'Excuse me, could you let me pass real quick?',
        ne: 'माफ गर्नुहोला, मलाई एकछिन जान दिनुहुन्छ कि?',
      },
    },
    {
      id: 'sf-07-v-5',
      de: 'Jacke',
      article: 'die',
      plural: 'die Jacken',
      pos: 'noun',
      en: 'jacket',
      ne: 'ज्याकेट',
      example: {
        de: 'Deine neue Jacke steht dir richtig gut!',
        en: 'Your new jacket looks really good on you!',
        ne: 'तिम्रो नयाँ ज्याकेट तिमीलाई एकदम सुहाएको छ!',
      },
    },
    {
      id: 'sf-07-v-6',
      de: 'lieb',
      pos: 'adj',
      en: 'kind / sweet',
      ne: 'मायालु / असल',
      example: {
        de: 'Das ist voll lieb von dir, danke!',
        en: 'That is so kind of you, thanks!',
        ne: 'तिमीले कति राम्रो गर्‍यौ, धन्यवाद!',
      },
    },
    {
      id: 'sf-07-v-7',
      de: 'halb so wild',
      pos: 'phrase',
      en: 'no big deal / not that bad',
      ne: 'त्यति ठूलो कुरा होइन / केही छैन',
      example: {
        de: 'Keine Sorge, halb so wild — ist nur Wasser!',
        en: 'No worries, not a big deal — it is only water!',
        ne: 'चिन्ता नगर, केही ठूलो कुरा होइन — पानी मात्रै त हो!',
      },
    },
    {
      id: 'sf-07-v-8',
      de: 'danken',
      pos: 'verb',
      en: 'to thank',
      ne: 'धन्यवाद दिनु',
      example: {
        de: 'Ich danke dir für deine schnelle Hilfe!',
        en: 'I thank you for your quick help!',
        ne: 'छिटो सहयोग गरिदिएकोमा तिमीलाई धन्यवाद!',
      },
    },
    {
      id: 'sf-07-v-9',
      de: 'entschuldigen',
      pos: 'verb',
      en: 'to excuse / to apologize',
      ne: 'माफी माग्नु / माफ गर्नु',
      example: {
        de: 'Ich wollte mich kurz für gestern entschuldigen.',
        en: 'I wanted to apologize quickly for yesterday.',
        ne: 'हिजोको कुराको लागि म सानो माफी माग्न चाहन्थेँ।',
      },
    },
    {
      id: 'sf-07-v-10',
      de: 'stehen',
      pos: 'verb',
      en: 'to suit (clothes/colors) / to stand',
      ne: 'सुहाउनु (लुगा/रङ) / उभिनु',
      example: {
        de: 'Grün steht dir echt total gut!',
        en: 'Green really suits you!',
        ne: 'हरियो रङ तिमीलाई साँच्चै सुहाउँछ!',
      },
    },
    {
      id: 'sf-07-v-11',
      de: 'losmüssen',
      pos: 'verb',
      en: 'to have to head out / leave',
      ne: 'निस्कनुपर्ने हुनु / लाग्नुपर्ने हुनु',
      example: {
        de: 'Sorry, ich muss jetzt leider los — mein Zug fährt gleich.',
        en: 'Sorry, I have to head out now — my train leaves soon.',
        ne: 'सरी, म अब निस्कनै पर्छ — मेरो रेल छुट्न लाग्यो।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Hannah hands you a coffee she bought for you. Thank her specifically and warmly.',
        ne: 'हान्नाले तपाईंको लागि कफी ल्याइदिइन्। मनैदेखि धन्यवाद भन्नुहोस्।',
      },
      cue: { de: 'Hier, ich hab dir einen Kaffee mitgebracht!', speaker: 'hannah' },
      model: { de: 'Oh, danke dir fürs Mitbringen! Voll lieb von dir.', speaker: 'lakshmi' },
      explain: {
        en: 'Naming "fürs Mitbringen" plus "voll lieb" sounds genuinely warm.',
        ne: '"fürs Mitbringen" र "voll lieb" जोड्दा मनैदेखि धन्यवाद दिएको सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas thanks you for lending him your charger. Reply casually.',
        ne: 'जोनासले चार्जर दिएकोमा धन्यवाद भन्छन्। सहज जवाफ दिनुहोस्।',
      },
      cue: { de: 'Danke dir noch mal fürs Ladegerät, Lakshmi!', speaker: 'jonas' },
      model: { de: 'Kein Ding, gerne doch!', speaker: 'lakshmi' },
      explain: {
        en: '"Kein Ding, gerne doch!" is the most natural peer response to thanks.',
        ne: 'साथीहरूसँग "Kein Ding, gerne doch!" सबैभन्दा सहज जवाफ हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You accidentally bump Jonas’s cup on the table. Apologize naturally.',
        ne: 'टेबलमा अन्जानमा जोनासको कप ठोक्कियो। स्वाभाविक रूपमा सरी भन्नुहोस्।',
      },
      cue: { de: 'Oh, Vorsicht, mein Kaffee!', speaker: 'jonas' },
      model: { de: 'Oh sorry, mein Fehler! Tut mir voll leid!', speaker: 'lakshmi' },
      explain: {
        en: 'Quickly owning it with "Oh sorry, mein Fehler!" keeps things relaxed.',
        ne: '"Oh sorry, mein Fehler!" भन्दा कुरा तुरुन्तै सामान्य हुन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena apologizes for dropping your pen. Put her at ease right away.',
        ne: 'लेनाले तपाईंको कलम खसालेकोमा सरी भन्छिन्। केही छैन भनेर ढुक्क बनाउनुहोस्।',
      },
      cue: { de: 'Oh sorry, dein Stift ist runtergefallen!', speaker: 'lena' },
      model: { de: 'Macht nichts, halb so wild!', speaker: 'lakshmi' },
      explain: {
        en: '"Halb so wild" tells a friend not to worry at all.',
        ne: '"Halb so wild" ले "त्यति ठूलो कुरा होइन, चिन्ता नगर" भन्ने अर्थ दिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You need to leave Lena’s place to catch your bus. Give a smooth wrap-up cue.',
        ne: 'बस समात्न लेनाकहाँबाट निस्कनुपर्‍यो। राम्रोसँग बिदा माग्नुहोस्।',
      },
      cue: { de: 'Soll ich uns noch einen Tee machen?', speaker: 'lena' },
      model: { de: 'Voll lieb, danke — aber ich muss dann mal los!', speaker: 'lakshmi' },
      explain: {
        en: 'A warm "Voll lieb, danke — aber..." declines kindly before wrapping up with "ich muss dann mal los".',
        ne: 'पहिले माया देखाएर अनि "aber ich muss dann mal los!" भन्दा नमीठो नलाग्ने गरी निस्कन सजिलो हुन्छ।',
      },
    },
  ],

  mission: {
    en: 'Practice the German exit ritual aloud once right now: tap your knees, say "So, ich muss dann mal los — bis dann!", and walk to the doorway.',
    ne: 'अहिले एकचोटि उठ्ने बेला हात घुँडामा राखेर ठूलो स्वरमा "So, ich muss dann mal los — bis dann!" भन्दै ढोकासम्म हिँडेर अभ्यास गर्नुहोस्।',
  },
};
