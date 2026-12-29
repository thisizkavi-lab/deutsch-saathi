// Part V · Chapter 44 — 30-Sekunden-Geschichten, Reaktionen & Selbstironie
export default {
  id: 'sf-44',
  level: 'V',
  unit: 'ausdruck',
  status: 'ready',
  scene: 'group-gathering',
  title: {
    de: '30-Sekunden-Geschichten, Reaktionen & Selbstironie',
    en: 'Everyday Storytelling, Magnetic Reactions & Laughing at Yourself',
    ne: 'छोटा रमाइला घटना सुनाउने, रिएक्सन र आफैँमाथि हाँस्ने',
  },

  canDo: [
    {
      en: 'Tell crisp 30-second daily stories using a quick hook, vivid present tense, and clean punchline.',
      ne: 'छोटो हुक, जीवन्त वर्तमान काल र रमाइलो अन्त्यसहित ३० सेकेन्डको घटना सुनाउन सक्छु।',
    },
    {
      en: 'Energize friends\' stories with lively German reactions without hijacking the floor.',
      ne: 'साथीको कथा नबिथोलिकन जोसिलो जर्मन रिएक्सन दिन र कुरा अगाडि बढाउन सक्छु।',
    },
    {
      en: 'Turn German tongue-ties and everyday mishaps into effortless humor and warmth.',
      ne: 'जर्मन बोल्दा भएका ससाना गल्ती र अल्झनलाई हाँसो र रमाइलोमा बदल्न सक्छु।',
    },
  ],

  situation: {
    en: 'Over coffee with Jonas and Lena, Lakshmi hooks them with a 30-second morning bakery mishap while they jump in with lively German reactions. Later she laughs off a classic German slip of the tongue with Hannah and swaps memories without stealing the spotlight.',
    ne: 'जोनास र लेनासँग कफी खाँदै लक्ष्मी बिहान बेकरीमा भएको ३० सेकेन्डको रमाइलो घटना सुनाउँछिन् अनि साथीहरू जोसिला रिएक्सन दिन्छन्। पछि हान्नासँग जर्मन शब्द बिग्रिँदाको रमाइलो गल्तीमा हाँस्छिन् र साथीको पालो नमिची अनुभव साट्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'The 30-second morning bakery story',
        ne: 'बिहान बेकरीमा भएको ३० सेकेन्डको रमाइलो घटना',
      },
      setting: {
        en: 'At a neighborhood coffee shop — lively "du" with Jonas and Lena.',
        ne: 'टोलको कफी सपमा — जोनास र लेनासँग रमाइलो "du"।',
      },
      register: 'informal',
      scene: 'group-gathering',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lakshmi',
          de: 'Leute, ihr glaubt nicht, was mir vorhin beim Bäcker passiert ist!',
          spoken: 'Ratet mal, was mir vorhin beim Bäcker passiert ist!',
          en: 'Guys, you won\'t believe what just happened to me at the bakery!',
          ne: 'साथीहरू, अघि बेकरीमा मलाई के भयो, पत्याउँदै पत्याउँदैनौ!',
          focus: ['ihr glaubt nicht', 'passiert ist'],
        },
        {
          id: 'd1-2',
          speaker: 'jonas',
          de: 'Oh, erzähl! Was war denn los?',
          en: 'Ooh, tell us! What happened?',
          ne: 'ए, सुनाऊ न! के भयो र?',
          focus: ['erzähl'],
        },
        {
          id: 'd1-3',
          speaker: 'lakshmi',
          de: 'Ich steh da völlig ahnungslos, und auf einmal winkt mir jemand zu.',
          en: 'So I\'m standing there totally clueless, and suddenly someone waves at me.',
          ne: 'म केही थाहा नपाएजस्तो उभिरहेकी थिएँ, एक्कासि कसैले मलाई हात हल्लायो।',
          focus: ['ahnungslos', 'auf einmal'],
        },
        {
          id: 'd1-4',
          speaker: 'lena',
          de: 'Nein, im Ernst?! Und du hast natürlich voll begeistert zurückgewinkt?',
          spoken: 'Nein, echt?! Und du hast natürlich voll begeistert zurückgewunken?',
          en: 'No, seriously?! And of course you waved right back enthusiastically?',
          ne: 'होइन होला, साँच्चै?! अनि तिमीले पनि फुरुङ्ग परेर हात हल्लायौ नि?',
          focus: ['Nein, im Ernst?!'],
        },
        {
          id: 'd1-5',
          speaker: 'lakshmi',
          de: 'Klar — dabei meinte sie ihren Hund hinter mir! Wir mussten einfach loslachen.',
          en: 'Of course — except it was for her dog right behind me! We burst out laughing.',
          ne: 'अनि त — तर ऊ त ठ्याक्कै मेरो पछाडिको कुकुरलाई बोलाउँदै रहिछ! हामी हाँस्दाहाँस्दै लोट्यौँ।',
          focus: ['loslachen'],
        },
        {
          id: 'd1-6',
          speaker: 'jonas',
          de: 'Ach was, wie genial! Klassiker — das passiert mir auch ständig.',
          en: 'No way, that\'s hilarious! Classic — that happens to me all the time too.',
          ne: 'ए बाबै, कति रमाइलो! यो त मलाई पनि भइरहन्छ नि।',
          focus: ['Ach was'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Funny German tongue-ties & laughing at yourself',
        ne: 'शब्द बिग्रिँदाको रमाइलो र आफैँमाथि हाँस्ने',
      },
      setting: {
        en: 'Walking out of German class — playful "du" with Hannah.',
        ne: 'जर्मन क्लासबाट निस्किँदै — हान्नासँग रमाइलो "du"।',
      },
      register: 'informal',
      scene: 'apology-spill',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lakshmi',
          de: 'Boah, ich wär vorhin im Seminar fast im Erdboden versunken!',
          en: 'Whoa, I almost wanted to sink into the floor during seminar earlier!',
          ne: 'ओहो, अघि क्लासमा त लाजले भुइँमै भासिऊँजस्तो भयो!',
          focus: ['im Erdboden versunken'],
        },
        {
          id: 'd2-2',
          speaker: 'hannah',
          de: 'Hör auf! Was hast du denn wieder angestellt?',
          en: 'Get out! What did you get up to this time?',
          ne: 'नजिस्क न! के गर्यौ र फेरि?',
          focus: ['Hör auf!'],
        },
        {
          id: 'd2-3',
          speaker: 'lakshmi',
          de: 'Ich wollte "schwierig" sagen — und sag laut: "Das Thema ist echt schwanger!"',
          en: 'I meant to say "difficult" — and loudly said, "This topic is really pregnant!"',
          ne: 'म "गाह्रो" (schwierig) भन्न खोज्दै थिएँ — चर्को स्वरमा "गर्भवती" (schwanger) पो भनिदिएँ!',
          focus: ['schwanger'],
        },
        {
          id: 'd2-4',
          speaker: 'hannah',
          de: 'Haha, nein! Was für ein legendärer Versprecher! Wie hat Frau Weber reagiert?',
          en: 'Haha, no! What a legendary slip of the tongue! How did Frau Weber react?',
          ne: 'हाहा, होइन होला! कस्तो गजबको शब्द चिप्लियो! फ्राउ वेबरले के भनिन्?',
          focus: ['Versprecher'],
        },
        {
          id: 'd2-5',
          speaker: 'lakshmi',
          de: 'Sie grinst und meint: "Dann hoffen wir auf eine leichte Geburt!"',
          en: 'She grins and says, "Then let\'s hope for an easy delivery!"',
          ne: 'उनी हाँस्दै भन्छिन्, "त्यसो भए सजिलै नतिजा आओस् भनेर कामना गरौँ!"',
          focus: ['grinst'],
        },
        {
          id: 'd2-6',
          speaker: 'hannah',
          de: 'Genial! Peinlich für drei Sekunden, aber irgendwie auch mega witzig.',
          en: 'Brilliant! Awkward for three seconds, yet somehow super funny too.',
          ne: 'गजब! तीन सेकेन्ड लाज लाग्यो होला, तर पछि त कति रमाइलो भयो नि।',
          focus: ['Peinlich', 'witzig'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Sharing a memory without stealing the spotlight',
        ne: 'साथीको पालो नमिची आफ्नो सम्झना साट्ने',
      },
      setting: {
        en: 'Sitting on a park bench after class — warm "du" with Hannah.',
        ne: 'क्लासपछि पार्कको बेन्चमा बस्दै — हान्नासँग सहज "du"।',
      },
      register: 'informal',
      scene: 'reunion-smile',
      lines: [
        {
          id: 'd3-1',
          speaker: 'hannah',
          de: 'Stell dir vor, mir ist letzte Woche im Zug was Ähnliches passiert.',
          en: 'Imagine this, something similar happened to me on the train last week.',
          ne: 'अन्दाज गर त, पोहोर हप्ता रेलमा मलाई पनि यस्तै भयो नि।',
          focus: ['Stell dir vor'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Oh, das erinnert mich an meinen ersten Monat — aber erzähl erst weiter!',
          en: 'Oh, that reminds me of my first month — wait, keep telling yours first!',
          ne: 'ए, मलाई पनि पहिलो महिनाको घटना याद आयो — तर पहिले तिमी नै भन न!',
          focus: ['erzähl erst weiter'],
        },
        {
          id: 'd3-3',
          speaker: 'hannah',
          de: 'Ich steig in den falschen Zug und merk\'s erst, als der Schaffner lacht!',
          en: 'I get on the wrong train and only notice when the conductor laughs!',
          ne: 'म अर्कै रेलमा चढेछु अनि टिकट जाँच्नेले हाँस्दा मात्र चाल पाएँ!',
          focus: ['merk\'s erst'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Krass! Und wie bist du dann wieder zurück nach Köln gekommen?',
          en: 'Wild! And how did you get back to Köln after that?',
          ne: 'आम्मामा! अनि त्यहाँबाट कोलोन कसरी फर्कियौ त?',
          focus: ['Krass!'],
        },
        {
          id: 'd3-5',
          speaker: 'hannah',
          de: 'Nächster Halt raus, Kaffee geholt, Zug zurück — Ende gut, alles gut!',
          en: 'Hopped off next stop, grabbed a coffee, train back — all\'s well that ends well!',
          ne: 'अर्को स्टेसनमा ओर्लिएँ, कफी खाएँ अनि फर्किने रेल समातेँ — अन्त्य भलो त सब भलो!',
          focus: ['Ende gut, alles gut'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Perfekte Pointe! Ohne kleine Pannen wär der Alltag doch langweilig.',
          en: 'Perfect punchline! Without tiny mishaps, everyday life would be boring anyway.',
          ne: 'गजबको अन्त्य! ससाना रमाइला गल्ती नभए त दैनिक जीवन खल्लो भइहाल्छ नि।',
          focus: ['Pointe', 'Pannen'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-44-p-1',
      de: 'Du glaubst nicht, was mir vorhin passiert ist!',
      spoken: 'Rate mal, was mir grad passiert ist!',
      register: 'informal',
      en: 'You won\'t believe what just happened to me!',
      ne: 'अघि मलाई के भयो, तिमी पत्याउँदै पत्याउँदैनौ!',
      note: {
        en: 'The #1 one-line hook to open a quick everyday German story.',
        ne: 'छोटो रमाइलो घटना सुरु गर्ने सबैभन्दा प्रभावकारी पहिलो वाक्य।',
      },
    },
    {
      id: 'sf-44-p-2',
      de: 'Ich steh da also völlig ahnungslos, und auf einmal ruft jemand meinen Namen!',
      spoken: 'Ich steh da völlig ahnungslos, und plötzlich ruft jemand meinen Namen!',
      register: 'informal',
      en: 'So I\'m standing there completely clueless, and suddenly someone calls my name!',
      ne: 'म केही थाहा नपाएजस्तो उभिरहेकी थिएँ, अनि एक्कासि कसैले मेरो नाम बोलायो!',
      note: {
        en: 'Switching into vivid present tense ("steh da") pulls listeners straight into the twist.',
        ne: 'वर्तमान कालमा ("steh da") मोडिएर सुनाउँदा कथा एकदम जीवन्त बन्छ।',
      },
    },
    {
      id: 'sf-44-p-3',
      de: 'Nein, im Ernst?! Und was hast du dann gemacht?',
      spoken: 'Nein, echt?! Und dann?',
      register: 'informal',
      en: 'No, seriously?! And what did you do next?',
      ne: 'होइन होला, साँच्चै?! अनि त्यसपछि के गर्यौ?',
      note: {
        en: 'Magnetic reaction + follow-up question keeps your friend energized.',
        ne: 'जोसिलो रिएक्सन र छोटो प्रश्नले साथीलाई कथा सुनाउन झन् रमाइलो लाग्छ।',
      },
    },
    {
      id: 'sf-44-p-4',
      de: 'Ach was! Hör auf!',
      spoken: 'Krass! Echt jetzt?',
      register: 'informal',
      en: 'No way! Get out!',
      ne: 'ए बाबै! नजिस्क न!',
      note: {
        en: 'Ultra-natural German listening reactions — also try "Krass!" (Wild!) or "Ach echt?" at any table.',
        ne: 'जर्मनीमा हरेक गफगाफमा सुन्न पाइने जीवन्त रिएक्सन — "Krass!" (आम्मामा!) वा "Ach echt?" पनि खुब बोलिन्छ।',
      },
    },
    {
      id: 'sf-44-p-5',
      de: 'Stell dir vor, was da auf einmal passiert ist!',
      register: 'informal',
      en: 'Imagine what suddenly happened there!',
      ne: 'कल्पना गर त, त्यहाँ एक्कासि के भयो होला!',
      note: {
        en: 'Invites the listener visually right before the punchline.',
        ne: 'रमाइलो मोड आउनुअघि सुन्ने मान्छेको ध्यान तान्ने तरिका।',
      },
    },
    {
      id: 'sf-44-p-6',
      de: 'Das erinnert mich kurz an meinen ersten Monat — aber erzähl erst weiter!',
      register: 'informal',
      en: 'That briefly reminds me of my first month — wait, keep going first!',
      ne: 'मलाई पनि मेरो पहिलो महिनाको कुरा याद आयो — तर पहिले तिमी नै सुनाऊ!',
      note: {
        en: 'Shows connection without hijacking your friend\'s story.',
        ne: 'साथीको कथा नकाटिकन आफ्नो सम्बन्ध देखाउने सभ्य तरिका।',
      },
    },
    {
      id: 'sf-44-p-7',
      de: 'Ich wär am liebsten im Erdboden versunken!',
      register: 'informal',
      en: 'I honestly wanted to sink straight into the ground!',
      ne: 'लाजले भुइँमै भासिऊँजस्तो भयो!',
      note: {
        en: 'Classic German idiom for hilarious embarrassment.',
        ne: 'लाज लागेको घटना रमाइलो पाराले सुनाउने चलनचल्तीको जर्मन भनाइ।',
      },
    },
    {
      id: 'sf-44-p-8',
      de: 'Erst war\'s mir megapeinlich, aber im Nachhinein ist\'s einfach witzig.',
      spoken: 'Peinlich, aber irgendwie auch witzig!',
      register: 'informal',
      en: 'At first I was super embarrassed, but looking back it\'s just funny.',
      ne: 'सुरुमा त साह्रै लाज लाग्यो, तर पछि सम्झिँदा एकदम हाँसो लाग्यो।',
      note: {
        en: 'Turns awkward slip-ups into self-ironic charm.',
        ne: 'अप्ठ्यारो गल्तीलाई आफैँमाथि हाँसेर रमाइलो बनाउने शैली।',
      },
    },
    {
      id: 'sf-44-p-9',
      de: 'Ende gut, alles gut!',
      register: 'neutral',
      en: 'All\'s well that ends well!',
      ne: 'अन्त्य भलो त सब भलो!',
      note: {
        en: 'Cleanest German landing line to wrap up a 30-second mishap story.',
        ne: 'सानो घटना रमाइलोसँग टुङ्ग्याउने सबैभन्दा सजिलो वाक्य।',
      },
    },
    {
      id: 'sf-44-p-10',
      de: 'Haha, mein Gehirn hat grad kurz gestreikt!',
      register: 'informal',
      en: 'Haha, my brain just went on strike for a second!',
      ne: 'हाहा, मेरो दिमाग एकछिनलाई ह्याङ भइदियो!',
      note: {
        en: 'Effortless way to laugh off forgetting a German word mid-sentence.',
        ne: 'बोल्दाबोल्दै जर्मन शब्द बिर्सिँदा सहजै हाँसेर टार्ने वाक्य।',
      },
    },
    {
      id: 'sf-44-p-11',
      de: 'Was für ein Zufall!',
      register: 'neutral',
      en: 'What a coincidence!',
      ne: 'कस्तो संयोग!',
      note: {
        en: 'Great warm reaction whenever a story takes a surprising turn.',
        ne: 'कथामा अनौठो संयोग पर्दा दिने मिठो जवाफ।',
      },
    },
    {
      id: 'sf-44-p-12',
      de: 'Wir mussten alle einfach nur noch loslachen.',
      register: 'informal',
      en: 'All of us just had to burst out laughing.',
      ne: 'हामी सबै हाँसो थाम्न नसकेर गलल हाँस्यौँ।',
      note: {
        en: 'Signals clearly that your story has reached its warm landing.',
        ne: 'कथा रमाइलो अन्त्यमा पुग्यो भन्ने स्पष्ट संकेत।',
      },
    },
  ],

  theory: [
    {
      kind: 'say',
      title: {
        en: 'The 30-second story formula: Hook → Vivid Present → Land',
        ne: '३० सेकेन्डमा रमाइलो घटना सुनाउने सूत्र: हुक → वर्तमान काल → अन्त्य',
      },
      body: {
        en: 'Great spoken German stories start in the past ("was mir passiert ist"), flip into present tense ("Ich steh da, und auf einmal...") right at the twist, and land fast in one sentence. No 5-minute backstory needed!',
        ne: 'जर्मनमा रमाइलो घटना सुनाउँदा बितेको कुराबाट ("was mir passiert ist") सुरु गरेर मुख्य मोडमा वर्तमान काल ("Ich steh da...") मा जाँदा एकदम जीवन्त सुनिन्छ। अनि एकै वाक्यमा टुङ्ग्याइदिनुहोस्!',
      },
      examples: [
        {
          de: 'Rate mal, was mir vorhin passiert ist!',
          en: 'Guess what just happened to me! (Hook)',
          ne: 'अन्दाज गर त, अघि मलाई के भयो! (हुक)',
        },
        {
          de: 'Ich steh da völlig ahnungslos, und auf einmal winkt sie ihrem Hund zu!',
          en: 'I\'m standing there clueless, and suddenly she\'s waving at her dog! (Twist + Land)',
          ne: 'म केही थाहा नपाएजस्तो उभिरहेकी थिएँ, एक्कासि ऊ त कुकुरलाई बोलाउँदै रहिछ!',
        },
      ],
    },
    {
      kind: 'try',
      title: {
        en: 'Be a magnetic listener (without stealing the mic)',
        ne: 'राम्रो श्रोता बन्ने तरिका (साथीको पालो नमिचिकन)',
      },
      body: {
        en: 'Drop short reactions ("Nein, echt?!", "Ach was!", "Krass!") while your friend speaks. If a similar memory pops into your head, park it briefly ("Das erinnert mich an... — aber erzähl erst weiter!") so they keep the spotlight.',
        ne: 'साथीले घटना सुनाउँदा बीचबीचमा "Nein, echt?!", "Ach was!" जस्ता रिएक्सन दिनुहोस्। आफूलाई पनि उस्तै घटना याद आए पहिले साथीलाई नै पूरा भन्न दिनुहोस्।',
      },
      examples: [
        {
          de: 'Nein, im Ernst?! Und was hast du dann gemacht?',
          en: 'No, seriously?! And what did you do next?',
          ne: 'होइन होला, साँच्चै?! अनि के गर्यौ त?',
        },
        {
          de: 'Das erinnert mich kurz an was — aber erzähl erst weiter!',
          en: 'That reminds me of something — wait, keep going first!',
          ne: 'मलाई पनि एउटा कुरा याद आयो — तर पहिले तिमी नै सुनाऊ!',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Turning German slip-ups into instant charm (आफैँमाथि हाँस्ने कला)',
        ne: 'जर्मन शब्द चिप्लिँदा लाज नमानी रमाइलो बनाउने कला',
      },
      body: {
        en: 'Many learners freeze when they say "schwanger" instead of "schwierig". In Germany, light "Selbstironie" (laughing at yourself with a grin) melts every bit of tension and makes native speakers love talking with you.',
        ne: 'शब्द बिग्रिँदा धेरैजना अत्तालिन्छन् र बोल्नै छोड्छन्। तर जर्मनीमा हल्का मुस्कुराउँदै आफैँमाथि हाँस्दा ("मेरो दिमाग एकछिन ह्याङ भयो!") सबै तनाव हराउँछ र कुराकानी झन् मिठो बन्छ।',
      },
      examples: [
        {
          de: 'Haha, mein Gehirn hat grad kurz gestreikt — ich meinte "schwierig"!',
          en: 'Haha, my brain just went on strike — I meant "difficult"!',
          ne: 'हाहा, मेरो दिमाग एकछिन अड्कियो — म "गाह्रो" भन्न खोज्दै थिएँ!',
        },
        {
          de: 'Was für ein Versprecher — aber wenigstens haben alle gelacht!',
          en: 'What a slip of the tongue — at least everyone got a good laugh!',
          ne: 'कस्तो शब्द चिप्लियो — तर सबै मजाले हाँस्न पाए!',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Ich möchte dir von einem amüsanten Vorfall berichten.',
      spoken: 'Rate mal, was mir grad passiert ist!',
      note: {
        en: 'Start with a 1-line hook, switch into vivid present tense for the twist, and land fast.',
        ne: 'एक वाक्यको हुकबाट सुरु गरी रमाइलो मोडमा छिट्टै पुग्नु नै असल शैली हो।',
      },
    },
    {
      textbook: 'Das ist wirklich unglaublich.',
      spoken: 'Nein, echt?! Hör auf, wie krass!',
      note: {
        en: 'Lively reactions like "Nein, echt?!", "Ach was!", "Hör auf!", or "Krass!" make your German friends feel heard and energized.',
        ne: '"Nein, echt?!", "Ach was!", "Hör auf!" वा "Krass!" जस्ता जोसिला रिएक्सनले सुनाउने मान्छेलाई झन् उत्साहित बनाउँछ।',
      },
    },
    {
      textbook: 'Ich habe mich sehr geschämt.',
      spoken: 'Ich wär am liebsten im Erdboden versunken — aber im Nachhinein ist\'s echt witzig!',
      note: {
        en: '"Im Erdboden versinken" (sink into the ground) is the classic German cringe idiom.',
        ne: 'लाज लागेको क्षणलाई रमाइलो पाराले भन्न जर्मनीमा "im Erdboden versinken" बोलिन्छ।',
      },
    },
    {
      textbook: 'Mir ist ein sprachlicher Fehler unterlaufen.',
      spoken: 'Haha, was für ein Versprecher — mein Gehirn hat grad kurz gestreikt!',
      note: {
        en: 'Light self-irony makes slip-ups endearing instead of stressful.',
        ne: 'आफ्नै सानो गल्तीमा हल्का हाँस्दा कुराकानी तनावमुक्त र रमाइलो बन्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-44-v-1',
      de: 'Panne',
      article: 'die',
      plural: 'die Pannen',
      pos: 'noun',
      en: 'mishap / hiccup / minor blunder',
      ne: 'सानो गडबडी / रमाइलो अड्को',
      example: {
        de: 'Auf dem Weg zum Bahnhof gab es eine kleine Panne.',
        en: 'There was a tiny mishap on the way to the station.',
        ne: 'स्टेसन जाँदा बाटोमा सानो गडबडी भइदियो।',
      },
    },
    {
      id: 'sf-44-v-2',
      de: 'Zufall',
      article: 'der',
      plural: 'die Zufälle',
      pos: 'noun',
      en: 'coincidence / chance',
      ne: 'संयोग',
      example: {
        de: 'Dass wir uns hier treffen — was für ein Zufall!',
        en: 'Running into each other here — what a coincidence!',
        ne: 'यहाँ यसरी भेट हुनु — कस्तो संयोग!',
      },
    },
    {
      id: 'sf-44-v-3',
      de: 'Pointe',
      article: 'die',
      plural: 'die Pointen',
      pos: 'noun',
      en: 'punchline / climax of a story',
      ne: 'कथाको मुख्य रमाइलो अन्त्य',
      example: {
        de: 'Bei der Pointe mussten alle am Tisch lachen.',
        en: 'At the punchline everyone at the table burst out laughing.',
        ne: 'अन्त्यको रमाइलो कुरा सुनेर टेबुलका सबै गलल हाँसे।',
      },
    },
    {
      id: 'sf-44-v-4',
      de: 'Erinnerung',
      article: 'die',
      plural: 'die Erinnerungen',
      pos: 'noun',
      en: 'memory',
      ne: 'सम्झना / याद',
      example: {
        de: 'Diese Zugfahrt bleibt eine meiner lustigsten Erinnerungen.',
        en: 'That train ride remains one of my funniest memories.',
        ne: 'त्यो रेल यात्रा मेरो सबैभन्दा रमाइलो सम्झनामध्ये एक हो।',
      },
    },
    {
      id: 'sf-44-v-5',
      de: 'Versprecher',
      article: 'der',
      plural: 'die Versprecher',
      pos: 'noun',
      en: 'slip of the tongue',
      ne: 'बोल्दा शब्द चिप्लिनु',
      example: {
        de: 'Ein lustiger Versprecher lockert oft die ganze Runde auf.',
        en: 'A funny slip of the tongue often loosens up the whole group.',
        ne: 'रमाइलो तरिकाले शब्द चिप्लिँदा कहिलेकाहीँ पूरै वातावरण हल्का हुन्छ।',
      },
    },
    {
      id: 'sf-44-v-6',
      de: 'Selbstironie',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'self-irony / laughing at yourself',
      ne: 'आफैँमाथि हल्का हाँस्ने बानी',
      example: {
        de: 'Mit ein bisschen Selbstironie wirkt man sofort entspannter.',
        en: 'With a little self-irony you immediately seem more relaxed.',
        ne: 'आफैँमाथि अलिकति हाँस्न सक्दा मान्छे झन् सहज र मिलनसार देखिन्छ।',
      },
    },
    {
      id: 'sf-44-v-7',
      de: 'ahnungslos',
      pos: 'adj',
      en: 'clueless / suspecting nothing',
      ne: 'केही थाहा नपाएको / अनजान',
      example: {
        de: 'Ich stehe da völlig ahnungslos in der Schlange.',
        en: 'I\'m standing there completely clueless in line.',
        ne: 'म लाइनमा केही थाहा नपाएजस्तो उभिरहेकी छु।',
      },
    },
    {
      id: 'sf-44-v-8',
      de: 'peinlich',
      pos: 'adj',
      en: 'embarrassing / awkward',
      ne: 'लाजमर्दो / अप्ठ्यारो',
      example: {
        de: 'Im ersten Moment war\'s mir kurz peinlich.',
        en: 'For the first second I was briefly embarrassed.',
        ne: 'पहिलो छिन त मलाई अलि लाज लाग्यो।',
      },
    },
    {
      id: 'sf-44-v-9',
      de: 'auf einmal',
      pos: 'phrase',
      en: 'all of a sudden / suddenly',
      ne: 'एक्कासि / अचानक',
      example: {
        de: 'Und auf einmal fing der ganze Wagen an zu lachen.',
        en: 'And all of a sudden the whole train car started laughing.',
        ne: 'अनि एक्कासि रेलको पूरै डिब्बा हाँस्न थाल्यो।',
      },
    },
    {
      id: 'sf-44-v-10',
      de: 'loslachen',
      pos: 'verb',
      en: 'to burst out laughing',
      ne: 'गलल हाँस्नु / हाँसो फुट्नु',
      example: {
        de: 'Als sie das sagte, musste ich sofort loslachen.',
        en: 'When she said that, I had to burst out laughing right away.',
        ne: 'उनले त्यसो भन्दा मेरो तुरुन्तै हाँसो फुट्यो।',
      },
    },
    {
      id: 'sf-44-v-11',
      de: 'weitererzählen',
      pos: 'verb',
      en: 'to keep telling (a story)',
      ne: 'कुरा अगाडि सुनाइरहनु',
      example: {
        de: 'Sorry fürs Unterbrechen — erzähl bitte weiter!',
        en: 'Sorry for interrupting — please keep going!',
        ne: 'बीचमा रोकेकोमा सरी — कृपया अगाडि सुनाऊ न!',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Jonas asks how your morning went. Open a quick 30-second story with a lively hook.',
        ne: 'जोनासले बिहान कस्तो बित्यो भनेर सोध्छन्। जोसिलो हुकबाट सानो रमाइलो घटना सुरु गर्नुहोस्।',
      },
      cue: { de: 'Na Lakshmi, wie war dein Morgen so?', speaker: 'jonas' },
      model: { de: 'Du glaubst nicht, was mir vorhin beim Bäcker passiert ist!', speaker: 'lakshmi' },
      explain: {
        en: '"Du glaubst nicht, was mir vorhin passiert ist!" grabs attention in one second.',
        ne: 'एकै सेकेन्डमा साथीको ध्यान तान्ने सबैभन्दा चलनचल्तीको सुरुवात।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena tells you she accidentally walked into the wrong lecture hall. Give a lively German reaction and ask what happened next.',
        ne: 'लेनाले झुक्किएर अर्कै क्लासमा पसेको सुनाउँछिन्। जोसिलो जर्मन रिएक्सन दिएर त्यसपछि के भयो सोध्नुहोस्।',
      },
      cue: { de: 'Ich setz mich hin, pack aus — und merk, ich bin im falschen Hörsaal!', speaker: 'lena' },
      model: { de: 'Nein, im Ernst?! Und was hast du dann gemacht?', speaker: 'lakshmi' },
      explain: {
        en: '"Nein, im Ernst?!" + a follow-up question makes your friend feel heard.',
        ne: 'रिएक्सनसँगै अर्को प्रश्न सोध्दा सुनाउने मान्छे झन् रमाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah\'s story reminds you of a funny moment, but she isn\'t finished yet. Show connection without hijacking.',
        ne: 'हान्नाको कुराले तिमीलाई पनि एउटा घटना याद आयो, तर उनको कुरा सकिएको छैन। उनको पालो नमिची जवाफ दिनुहोस्।',
      },
      cue: { de: 'Und dann stand ich ohne Ticket mitten am Kölner Hauptbahnhof!', speaker: 'hannah' },
      model: { de: 'Oh, das erinnert mich an meinen ersten Monat — aber erzähl erst weiter!', speaker: 'lakshmi' },
      explain: {
        en: 'Handing the floor right back with "aber erzähl erst weiter!" is top-tier social skill.',
        ne: '"पहिले तिमी नै सुनाऊ!" भनेर पालो फर्काउनु असल श्रोताको चिनारी हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You just mixed up a German word in front of Tobias and laugh it off with light self-irony.',
        ne: 'तोबियासको अगाडि जर्मन शब्द अलिकति बिग्रियो। हल्का हाँस्दै सहजै सम्हाल्नुहोस्।',
      },
      cue: { de: 'Haha, meintest du gerade "schwierig" oder wirklich "schwanger"?', speaker: 'tobias' },
      model: { de: 'Haha, mein Gehirn hat grad kurz gestreikt — was für ein Versprecher!', speaker: 'lakshmi' },
      explain: {
        en: 'Laughing at a "Versprecher" keeps the energy light and confident.',
        ne: 'आफ्नै शब्द चिप्लाइमा हल्का हाँस्दा आत्मविश्वास र सहजता देखिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Wrap up your funny missed-tram mishap cleanly for Jonas.',
        ne: 'जोनासलाई रेल छुटेको रमाइलो घटना छोटो र मिठो अन्त्यसहित टुङ्ग्याउनुहोस्।',
      },
      cue: { de: 'Und hast du den Termin am Ende trotzdem noch geschafft?', speaker: 'jonas' },
      model: { de: 'Ja, genau zwei Minuten vorher — Ende gut, alles gut!', speaker: 'lakshmi' },
      explain: {
        en: '"Ende gut, alles gut!" lands any everyday mishap cleanly.',
        ne: '"Ende gut, alles gut!" ले हरेक सानो घटना मिठोसँग टुङ्ग्याउँछ।',
      },
    },
  ],

  mission: {
    en: 'Tell one tiny 30-second mishap aloud in German today using Hook ("Rate mal..."), vivid present ("Ich steh da, und auf einmal..."), and Land ("Ende gut, alles gut!").',
    ne: 'आजै मुखले ३० सेकेन्डको सानो रमाइलो घटना जर्मनमा सुनाउनुहोस्: हुक ("Rate mal..."), वर्तमान काल ("Ich steh da, und auf einmal...") र अन्त्य ("Ende gut, alles gut!") मिलाएर।',
  },
};
