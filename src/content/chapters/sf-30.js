// Part III · Chapter 30 — Kaffeepause, Feierabend & Chat-Etikette
export default {
  id: 'sf-30',
  level: 'III',
  unit: 'arbeitsalltag',
  status: 'ready',
  scene: 'cafe-counter',
  title: {
    de: 'Kaffeepause, Feierabend & Chat-Etikette',
    en: 'Coworker Warmth, Coffee Breaks, Feierabend & Slack/Teams',
    ne: 'कफी ब्रेक, Feierabend र अफिस च्याटको चलन',
  },

  canDo: [
    {
      en: 'Build relaxed everyday rapport in the office kitchen and use lunchtime "Mahlzeit!" naturally.',
      ne: 'अफिसको कफी ब्रेकमा सहज गफ गर्न र दिउँसो "Mahlzeit!" स्वाभाविक रूपमा प्रयोग गर्न सक्छु।',
    },
    {
      en: 'Write clean, friendly Slack or Teams messages without annoying naked "Hallo"-only pings.',
      ne: 'खालि "Hallo" मात्र नपठाई Slack वा Teams मा स्पष्ट र मिठो म्यासेज लेख्न सक्छु।',
    },
    {
      en: 'Enjoy German Feierabend boundaries and decline after-work plans warmly without guilt.',
      ne: 'कामपछिको समय (Feierabend) जोगाउन र थाकेको बेला बाहिर जाने निम्तो मिठो तरिकाले टार्न सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi is settling right into German office culture in Köln! She chats with Tobias and Lena during a coffee break, decodes lunchtime "Mahlzeit!", sends tidy low-stress Teams messages, and warmly handles an after-work Feierabendbier invite when she\'s tired.',
    ne: 'लक्ष्मी कोलोनको अफिस जीवनमा मजाले भिज्दै छिन्! उनी कफी ब्रेकमा तोबियास र लेनासँग गफ गर्छिन्, दिउँसोको "Mahlzeit!" चलन बुझ्छिन्, Teams मा छरितो म्यासेज लेख्छिन् र थाकेको दिन अफिसपछिको बियर निम्तो मिठोसँग अर्कोपटकलाई सार्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Office kitchen banter, coffee runs & lunchtime "Mahlzeit!"',
        ne: 'अफिस किचन गफ, कफी ब्रेक र दिउँसोको "Mahlzeit!"',
      },
      setting: {
        en: '12:15 p.m., office coffee kitchen with Tobias and Lena — casual "du".',
        ne: 'दिउँसो १२:१५ बजे, अफिसको कफी किचनमा तोबियास र लेनासँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'cafe-counter',
      lines: [
        {
          id: 'd1-1',
          speaker: 'tobias',
          de: 'Mahlzeit zusammen! Ich hol mir \'nen Kaffee — soll ich euch einen mitbringen?',
          en: 'Lunchtime everyone! I\'m grabbing a coffee — should I bring you guys one?',
          ne: 'Mahlzeit सबैलाई! म कफी लिँदै छु — तिमीहरूलाई पनि ल्याइदिऊँ?',
          focus: ['Mahlzeit', 'mitbringen'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Mahlzeit! Mega lieb, gern einen mit Hafermilch. Was gibt\'s heute in der Kantine?',
          en: 'Mahlzeit! Super sweet, one with oat milk please. What\'s in the cafeteria today?',
          ne: 'Mahlzeit! एकदम धन्यवाद, ओट मिल्क भएको एउटा है। आज अफिस मेसमा के छ नि?',
          focus: ['Kantine'],
        },
        {
          id: 'd1-3',
          speaker: 'lena',
          de: 'Pasta mit Pesto oder Gemüsesuppe! Am Anfang fand ich "Mahlzeit" im Flur voll lustig.',
          en: 'Pasta with pesto or veggie soup! At first I found "Mahlzeit" in the hallway hilarious.',
          ne: 'पेस्टो पास्ता वा तरकारी सुप छ! सुरुमा त मलाई करिडोरमा "Mahlzeit" भन्दा खुब रमाइलो लाग्थ्यो।',
          focus: ['Mahlzeit'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Ich auch! Jetzt sag ich\'s automatisch ab halb zwölf zu jedem auf dem Flur.',
          en: 'Me too! Now I say it automatically from 11:30 to everyone in the hallway.',
          ne: 'मलाई पनि! अहिले त साढे ११ बजेपछि बाटोमा भेटिने सबैलाई आफैँ भन्न थालेँ।',
          focus: ['automatisch'],
        },
        {
          id: 'd1-5',
          speaker: 'tobias',
          de: 'Echter deutscher Büro-Klassiker! Und, wie läuft deine erste richtige Woche bisher?',
          en: 'True German office ritual! So, how\'s your first full week going so far?',
          ne: 'असली जर्मन अफिस चलन हो! अनि तिम्रो पहिलो पूरै हप्ता कस्तो जाँदै छ?',
          focus: ['erste richtige Woche'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Richtig gut — die kurzen Kaffeepausen helfen total beim Ankommen.',
          en: 'Really well — the quick coffee breaks totally help with settling in.',
          ne: 'एकदम राम्रो — यी छोटा कफी ब्रेकले टिममा भिज्न धेरै सजिलो बनाएको छ।',
          focus: ['Kaffeepausen'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Slack & Teams etiquette: clear, kind & low-stress',
        ne: 'Slack र Teams मा स्पष्ट, मिठो र तनावमुक्त म्यासेज',
      },
      setting: {
        en: '3:30 p.m., chatting with Tobias about writing tidy work messages — casual "du".',
        ne: 'दिउँसो ३:३० बजे, तोबियाससँग अफिस च्याटको चलनबारे कुरा गर्दै — सहज "du"।',
      },
      register: 'informal',
      scene: 'texting-email',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lakshmi',
          de: 'Kurze Frage zu Teams: Schreibst du im Kanal oder lieber direkt per Nachricht?',
          en: 'Quick question on Teams: Do you post in the channel or send a direct message?',
          ne: 'Teams बारे सानो प्रश्न: तिमी टिम च्यानलमा लेख्छौ कि सीधै म्यासेज गर्छौ?',
          focus: ['Kanal', 'Nachricht'],
        },
        {
          id: 'd2-2',
          speaker: 'tobias',
          de: 'Alles fürs Team gern in den Kanal! Und kleiner Tipp: nie nur "Hallo" schicken.',
          en: 'Anything for the team goes in the channel! And small tip: never send just "Hallo".',
          ne: 'टिमको कुरा च्यानलमै राखे राम्रो! अनि सानो टिप: खालि "Hallo" मात्र कहिल्यै नपठाऊ है।',
          focus: ['nie nur "Hallo"'],
        },
        {
          id: 'd2-3',
          speaker: 'lakshmi',
          de: 'Stimmt, lieber Hallo und Frage in einer Nachricht — das mag ich selbst auch!',
          en: 'True, better hi plus the question in one message — I prefer that myself too!',
          ne: 'हो त नि, नमस्ते र प्रश्न एउटै म्यासेजमा राख्दा राम्रो — मलाई पनि त्यही मन पर्छ!',
          focus: ['in einer Nachricht'],
        },
        {
          id: 'd2-4',
          speaker: 'tobias',
          de: 'Genau! Und schreib ruhig "Kein Stress, reicht morgen" dazu, wenn\'s nicht brennt.',
          en: 'Exactly! And add "No rush, tomorrow is fine" whenever it\'s not urgent.',
          ne: 'ठ्याक्कै! अनि हतार छैन भने "Kein Stress, reicht morgen" लेखिदिँदा अझ सहज हुन्छ।',
          focus: ['Kein Stress, reicht morgen'],
        },
        {
          id: 'd2-5',
          speaker: 'lakshmi',
          de: 'Mega hilfreich! Ich schreib gleich noch rein, dass ich ab siebzehn Uhr off bin.',
          en: 'Super helpful! I\'ll also drop in that I\'m offline from 5 p.m.',
          ne: 'निकै काम लाग्यो! म ५ बजेदेखि अफलाइन हुन्छु भनेर पनि लेखिदिन्छु है।',
          focus: ['ab siebzehn Uhr off'],
        },
        {
          id: 'd2-6',
          speaker: 'tobias',
          de: 'Perfekt — nach Feierabend antwortet hier eh niemand mehr. Abschalten ist wichtig!',
          en: 'Perfect — after work nobody replies here anyway. Switching off matters!',
          ne: 'एकदम ठिक — काम सकिएपछि यहाँ कोही जवाफ दिँदैन। दिमाग आराम दिनु जरुरी छ!',
          focus: ['Feierabend', 'Abschalten'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Feierabend & declining an after-work drink warmly',
        ne: 'Feierabend र अफिसपछिको निम्तो मिठो तरिकाले अर्कोपटकलाई सार्ने',
      },
      setting: {
        en: '5:05 p.m., packing up by the office door with Lena — warm "du".',
        ne: 'बेलुका ५:०५ बजे, अफिसको ढोकानजिक झोला प्याक गर्दै लेनासँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'goodbye-doorway-wave',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lena',
          de: 'Machst du auch Feierabend? Wir gehen gleich auf ein Feierabendbier — kommst du mit?',
          en: 'Calling it a day too? We\'re heading out for an after-work drink — wanna come along?',
          ne: 'तिमी पनि काम सकेर निस्कन लाग्यौ? हामी एकछिनमा Feierabendbier खान जाँदै छौँ — तिमी पनि आउँछ्यौ?',
          focus: ['Feierabend', 'Feierabendbier'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Lieb, dass du fragst! Ich bin heute echt platt — schaff ich leider nicht.',
          spoken: 'Lieb, dass du fragst — bin heut echt platt, schaff ich leider nicht.',
          en: 'So sweet of you to ask! I\'m honestly wiped out today — can\'t make it tonight.',
          ne: 'सोधिदिएकोमा धेरै धन्यवाद! आज म साँच्चै थाकेकी छु — आज चाहिँ भ्याउँदिनँ होला।',
          focus: ['bin heute echt platt'],
        },
        {
          id: 'd3-3',
          speaker: 'lena',
          de: 'Kein Problem, völlig verständlich! Ist ja ganz unverbindlich bei uns.',
          en: 'No problem, totally understandable! It\'s super casual and optional with us.',
          ne: 'केही छैन, म बुझ्छु नि! हाम्रोमा यो बिल्कुलै इच्छाअनुसार हो, करकाप छैन।',
          focus: ['unverbindlich'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Danke dir! Nächstes Mal bin ich super gern wieder dabei.',
          en: 'Thanks! Next time I\'d love to join you guys again.',
          ne: 'धन्यवाद! अर्कोपटक चाहिँ म पक्का खुसीसाथ आउँछु है।',
          focus: ['Nächstes Mal'],
        },
        {
          id: 'd3-5',
          speaker: 'lena',
          de: 'Abgemacht! Dann erhol dich gut — schönen Feierabend dir, Lakshmi!',
          en: 'Deal! Get some good rest then — have a great evening off, Lakshmi!',
          ne: 'पक्का! त्यसो भए राम्ररी आराम गर — साँझ रमाइलो होस्, लक्ष्मी!',
          focus: ['schönen Feierabend'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Euch ganz viel Spaß später! Bis morgen früh — schönen Feierabend!',
          en: 'Have tons of fun later! See you tomorrow morning — enjoy your evening off!',
          ne: 'तिमीहरू मजाले रमाइलो गर है! भोलि बिहान भेटौँला — schönen Feierabend!',
          focus: ['Bis morgen früh'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-30-p-1',
      de: 'Ich hol mir \'nen Kaffee — soll ich dir einen mitbringen?',
      register: 'informal',
      en: 'I\'m grabbing a coffee — want me to bring you one?',
      ne: 'म कफी लिन जाँदै छु — तिमीलाई पनि एउटा ल्याइदिऊँ?',
      note: {
        en: 'The easiest, warmest daily gesture to bond with German coworkers.',
        ne: 'जर्मन सहकर्मीहरूसँग छिट्टै घुलमिल हुने सबैभन्दा मिठो दैनिक बानी।',
      },
    },
    {
      id: 'sf-30-p-2',
      de: 'Mahlzeit! Und, was gibt\'s heute Gutes?',
      register: 'neutral',
      en: 'Lunchtime! So, what\'s good for lunch today?',
      ne: 'Mahlzeit! अनि आज खाजामा के मिठो छ नि?',
      note: {
        en: 'Between 11:30 and 14:00, "Mahlzeit!" works as both "hello" and "enjoy your lunch" in German offices.',
        ne: 'बिहान ११:३० देखि दिउँसो २ बजेसम्म अफिसमा भेट्दा र खाजा खाँदा दुवै बेला "Mahlzeit!" भनिन्छ।',
      },
    },
    {
      id: 'sf-30-p-3',
      de: 'Hi Tobias, kurze Frage zur Datei — kein Stress, reicht morgen: Liegt die schon im Ordner?',
      register: 'informal',
      en: 'Hi Tobias, quick question about the file (no rush, tomorrow\'s fine!): Is it in the folder yet?',
      ne: 'हाई तोबियास, फाइलबारे सानो प्रश्न (हतार छैन, भोलि भए पुग्छ!): त्यो फोल्डरमा छ?',
      note: {
        en: 'The gold-standard Slack/Teams message: greeting + context + urgency signal + question in ONE ping.',
        ne: 'उत्कृष्ट अफिस म्यासेज: नमस्ते + सन्दर्भ + हतार छैन भन्ने सङ्केत + प्रश्न — सबै एउटै म्यासेजमा।',
      },
    },
    {
      id: 'sf-30-p-4',
      de: 'Kein Stress, das reicht locker bis Donnerstag!',
      register: 'informal',
      en: 'No stress, Thursday is plenty of time!',
      ne: 'तनाव नलेऊ, बिहीबारसम्म मजाले चल्छ!',
      note: {
        en: 'Coworkers genuinely appreciate when you mark non-urgent pings clearly.',
        ne: 'तुरुन्त नचाहिने काममा हतार छैन भनेर स्पष्ट लेखिदिँदा सहकर्मीलाई धेरै सहज लाग्छ।',
      },
    },
    {
      id: 'sf-30-p-5',
      de: 'Nur kurz zur Info: Ich bin ab siebzehn Uhr off.',
      register: 'informal',
      en: 'Just a quick FYI: I\'m offline from 5 p.m.',
      ne: 'सानो जानकारीका लागि: म ५ बजेदेखि अफलाइन हुन्छु है।',
      note: {
        en: 'Clear, casual way to signal your Feierabend in team chat.',
        ne: 'टिम च्याटमा आफ्नो काम सकिने समय प्रस्ट बताउने सहज तरिका।',
      },
    },
    {
      id: 'sf-30-p-6',
      de: 'Danke dir! Ich mach jetzt Feierabend — bis morgen früh!',
      register: 'informal',
      en: 'Thanks! I\'m calling it a day now — see you tomorrow morning!',
      ne: 'धन्यवाद! म अब काम सकेर निस्किएँ — भोलि बिहान भेटौँला!',
      note: {
        en: 'Saying "Ich mach dann mal Feierabend" is the universal German end-of-workday sign-off.',
        ne: 'काम सकेर निस्कँदा सबैले प्रयोग गर्ने जर्मनीको लोकप्रिय बिदाइ वाक्य।',
      },
    },
    {
      id: 'sf-30-p-7',
      de: 'Schönen Feierabend euch allen!',
      register: 'informal',
      en: 'Have a great evening off, everyone!',
      ne: 'तिमीहरू सबैको कामपछिको साँझ रमाइलो होस् (Schönen Feierabend)!',
      note: {
        en: 'For "du" teams; in formal "Sie" offices say "Schönen Feierabend Ihnen allen!"',
        ne: '"du" चल्ने टिममा बोलिन्छ; औपचारिक "Sie" अफिसमा "Schönen Feierabend Ihnen allen!" भन्नुहोस्।',
      },
    },
    {
      id: 'sf-30-p-8',
      de: 'Lieb, dass du fragst, aber ich bin heut platt — nächstes Mal beim Feierabendbier bin ich dabei!',
      register: 'informal',
      en: 'Sweet of you to ask, but I\'m wiped out today — next time for after-work drinks I\'m in!',
      ne: 'सोधिदिएकोमा धन्यवाद, आज म एकदम थाकेँ — अर्कोपटक Feierabendbier मा पक्का आउँछु!',
      note: {
        en: 'Warmly declining without making up an excuse — Germans respect honest low energy.',
        ne: 'झुटो बहाना नबनाई "आज थाकेँ, अर्कोपटक आउँछु" भन्दा जर्मन साथीहरूले सहजै सम्मान गर्छन्।',
      },
    },
    {
      id: 'sf-30-p-9',
      de: 'Lass uns dazu kurz im Thread bleiben, dann bleibt der Kanal übersichtlich.',
      register: 'informal',
      en: 'Let\'s stay in the thread for this so the channel stays tidy.',
      ne: 'यसको कुरा यही थ्रेडमै राखौँ है, च्यानल सफा रहन्छ।',
      note: {
        en: 'German teams love neat Slack/Teams threads.',
        ne: 'जर्मन टिममा च्याट च्यानल सफा राख्न थ्रेडमा जवाफ दिने बानी धेरै मन पराइन्छ।',
      },
    },
    {
      id: 'sf-30-p-10',
      de: 'Hast du fünf Minuten für \'nen kurzen Austausch beim Kaffee?',
      register: 'informal',
      en: 'Got five minutes for a quick catch-up over coffee?',
      ne: 'कफी पिउँदै ५ मिनेट छोटो कुरा गर्ने फुर्सद छ?',
      note: {
        en: '"kurzer Austausch" is the friendly German phrase for an informal check-in.',
        ne: 'अफिसमा हल्का सल्लाह वा गफ गर्न "kurzer Austausch" निकै प्रयोग हुन्छ।',
      },
    },
    {
      id: 'sf-30-p-11',
      de: 'Schalt gut ab und bis Montag — schönes Wochenende!',
      register: 'informal',
      en: 'Enjoy unplugging and see you Monday — have a great weekend!',
      ne: 'आरामसँग काम बिर्सेर रमाऊ अनि सोमबार भेटौँला — विकएन्ड रमाइलो होस्!',
      note: {
        en: 'The Friday 4:30 p.m. classic across Germany.',
        ne: 'शुक्रबार बेलुका अफिसबाट निस्कँदा जर्मनीभरि सुनिने रमाइलो बिदाइ।',
      },
    },
  ],

  theory: [
    {
      kind: 'know',
      title: {
        en: '"Mahlzeit!" and "Feierabend!" — two magical German work words',
        ne: '"Mahlzeit!" र "Feierabend!" — जर्मन अफिसका दुइटा खास शब्द',
      },
      body: {
        en: 'Between roughly 11:30 and 14:00, coworkers greet each other in hallways, elevators, and kitchens with "Mahlzeit!" (literally "mealtime"). And once work finishes, "Feierabend" kicks in — work laptops close, chat goes quiet, and personal evening time is genuinely protected.',
        ne: 'बिहान ११:३० देखि दिउँसो २ बजेसम्म अफिसको करिडोर, लिफ्ट वा किचनमा भेट्दा सबैले "Mahlzeit!" भन्छन्। अनि काम सकिएपछिको समयलाई "Feierabend" भनिन्छ — त्यो बेला ल्यापटप बन्द हुन्छ र व्यक्तिगत समयलाई साँच्चै सम्मान गरिन्छ।',
      },
      examples: [
        { de: 'Mahlzeit zusammen!', en: 'Happy lunchtime, everyone!', ne: 'Mahlzeit सबैलाई!' },
        { de: 'Ich mach jetzt Feierabend!', en: 'I\'m wrapping up work now!', ne: 'म अब काम सकेर निस्किएँ!' },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'The golden Slack/Teams rule: never send a lone "Hallo"!',
        ne: 'Slack र Teams को सुनौलो नियम: खालि "Hallo" मात्र कहिल्यै नपठाउनुहोस्!',
      },
      body: {
        en: 'Sending "Hi Tobias" and waiting silently for them to type back pulls coworkers out of deep focus twice. Combine your warm greeting + your exact question + urgency in ONE neat message — your whole team will love working with you.',
        ne: 'खालि "Hi Tobias" मात्र पठाएर जवाफ कुरी बस्दा सहकर्मीको कामको ध्यान दुईपटक टुट्छ। नमस्ते + आफ्नो प्रश्न + हतार छ कि छैन भन्ने कुरा एउटै म्यासेजमा पठाउँदा सबै खुसी हुन्छन्।',
      },
      table: {
        caption: {
          en: 'Naked ping vs. clean German team message',
          ne: 'झन्झटिलो म्यासेज बनाम छरितो म्यासेज',
        },
        head: ['Avoid', 'Send instead'],
        rows: [
          ['"Hallo Tobias." [waits 5 min]', '"Hi Tobias! Kurze Frage zu X (reicht morgen): ..."'],
          ['5 separate one-word bubbles', '1 clear message inside the right thread'],
          ['Messaging at 9 p.m. expecting reply', 'Schedule for 9 a.m. — respect Feierabend!'],
        ],
      },
    },
    {
      kind: 'nepali',
      title: {
        en: 'Real Feierabend boundaries without feeling guilty',
        ne: 'अप्ठ्यारो नमानी कामपछिको समय र आराम जोगाउने बानी',
      },
      body: {
        en: 'If you\'re used to staying reachable late at night or saying yes to every social invite to be polite, German Feierabend culture can feel refreshing! Logging off at your contracted time and honestly saying "Ich bin heute platt, nächstes Mal gern!" is totally normal and respected.',
        ne: 'रातिसम्म अफिस म्यासेज हेर्ने वा अरूको मन राख्न थाके पनि बाहिर जाने बानी छ भने जर्मन Feierabend संस्कृति तपाईंलाई निकै आरामदायी लाग्नेछ! समय सकिँदा अफलाइन हुनु र थाकेको दिन "आज थाकेँ, अर्कोपटक आउँछु" भन्नु यहाँ एकदमै स्वाभाविक मानिन्छ।',
      },
      examples: [
        {
          de: 'Lieb, dass ihr fragt — heute mach ich Couch-Abend, nächstes Mal bin ich dabei!',
          en: 'Sweet of you to ask — tonight\'s a couch night for me, I\'m in next time!',
          ne: 'बोलाएकोमा धन्यवाद — आज घरमै आराम गर्छु, अर्कोपटक पक्का आउँछु!',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Guten Tag und guten Appetit!',
      spoken: 'Mahlzeit!',
      note: {
        en: 'In German workplaces, "Mahlzeit!" means both "hello" and "enjoy your lunch" around midday — even in the hallway!',
        ne: 'जर्मन अफिसमा दिउँसोको समयमा करिडोरमा भेट्दा पनि "नमस्ते" र "राम्रोसँग खाजा खाऊ" दुवैको अर्थमा "Mahlzeit!" भनिन्छ।',
      },
    },
    {
      textbook: 'Ich beende nun meine heutige Arbeitszeit.',
      spoken: 'Ich mach dann mal Feierabend — schönen Abend euch!',
      note: {
        en: '"Feierabend" is sacred in Germany: once work ends, work messages genuinely stop.',
        ne: 'जर्मनीमा "Feierabend" धेरै महत्त्वपूर्ण हुन्छ: काम सकिएपछि अफिसका म्यासेज साँच्चै रोकिन्छन्।',
      },
    },
    {
      textbook: 'Hallo Tobias.',
      spoken: 'Hey Tobias! Kurze Frage zur Datei — liegt die schon im Ordner?',
      note: {
        en: 'Never send a lone "Hallo" on Slack/Teams and wait 5 minutes — put your greeting and question together in one message!',
        ne: 'Slack वा Teams मा खालि "Hallo" पठाएर ५ मिनेट नकुर्नुहोस् — नमस्ते र प्रश्न दुवै एउटै म्यासेजमा लेख्नुहोस्!',
      },
    },
    {
      textbook: 'Leider muss ich Ihre Einladung für heute Abend ablehnen.',
      spoken: 'Lieb, dass du fragst, aber ich bin heut platt — nächstes Mal gern!',
      note: {
        en: 'Warm, honest, and keeps the friendship strong without forcing yourself out when tired.',
        ne: 'थाकेको दिन साँचो कुरा भनेर अर्कोपटक आउँछु भन्दा सम्बन्ध अझै मिठो रहन्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-30-v-1',
      de: 'Kaffeepause',
      article: 'die',
      plural: 'die Kaffeepausen',
      pos: 'noun',
      en: 'coffee break',
      ne: 'कफी ब्रेक',
      example: {
        de: 'In der Kaffeepause lernt man die anderen Teams am besten kennen.',
        en: 'During coffee breaks you get to know the other teams best.',
        ne: 'कफी ब्रेकको बेला अरू टिमका साथीहरूसँग सबैभन्दा राम्रो चिनजान हुन्छ।',
      },
    },
    {
      id: 'sf-30-v-2',
      de: 'Feierabend',
      article: 'der',
      plural: 'die Feierabende',
      pos: 'noun',
      en: 'end of the workday / evening off',
      ne: 'काम सकिएपछिको फुर्सदको समय',
      example: {
        de: 'Um siebzehn Uhr klappe ich den Laptop zu und genieße meinen Feierabend.',
        en: 'At 5 p.m. I close my laptop and enjoy my evening off.',
        ne: '५ बजे म ल्यापटप बन्द गरेर आफ्नो फुर्सदको साँझ रमाइलोसँग बिताउँछु।',
      },
    },
    {
      id: 'sf-30-v-3',
      de: 'Kantine',
      article: 'die',
      plural: 'die Kantinen',
      pos: 'noun',
      en: 'workplace cafeteria / canteen',
      ne: 'अफिसको खाजा घर / मेस',
      example: {
        de: 'Donnerstags gehen wir fast alle zusammen in die Kantine.',
        en: 'On Thursdays almost all of us go to the canteen together.',
        ne: 'बिहीबार त हामी लगभग सबै सँगै अफिसको मेसमा खान जान्छौँ।',
      },
    },
    {
      id: 'sf-30-v-4',
      de: 'Kollegin',
      article: 'die',
      plural: 'die Kolleginnen',
      pos: 'noun',
      en: 'coworker / colleague (female)',
      ne: 'सहकर्मी (महिला)',
      example: {
        de: 'Meine Kollegin Lena bringt mir oft einen Kaffee mit.',
        en: 'My coworker Lena often brings me a coffee too.',
        ne: 'मेरी सहकर्मी लेनाले मलाई प्रायः कफी ल्याइदिन्छिन्।',
      },
    },
    {
      id: 'sf-30-v-5',
      de: 'Flurfunk',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'office grapevine / hallway chatter',
      ne: 'अफिसको हल्काफुल्का गफगाफ',
      example: {
        de: 'Über den Flurfunk hört man immer zuerst von neuen Projekten.',
        en: 'Through the office grapevine you always hear about new projects first.',
        ne: 'अफिसको हल्काफुल्का गफबाट नै नयाँ प्रोजेक्टको खबर पहिले थाहा हुन्छ।',
      },
    },
    {
      id: 'sf-30-v-6',
      de: 'Nachricht',
      article: 'die',
      plural: 'die Nachrichten',
      pos: 'noun',
      en: 'message',
      ne: 'म्यासेज / सन्देश',
      example: {
        de: 'Ich packe Begrüßung und Frage immer in eine kurze Nachricht.',
        en: 'I always put greeting and question into one short message.',
        ne: 'म नमस्ते र प्रश्न सधैँ एउटै छोटो म्यासेजमा लेख्छु।',
      },
    },
    {
      id: 'sf-30-v-7',
      de: 'Kanal',
      article: 'der',
      plural: 'die Kanäle',
      pos: 'noun',
      en: 'chat channel (Slack / Teams)',
      ne: 'च्याट च्यानल',
      example: {
        de: 'Team-Updates posten wir immer im gemeinsamen Kanal.',
        en: 'We always post team updates in the shared channel.',
        ne: 'टिमको अपडेट हामी सधैँ साझा च्यानलमा राख्छौँ।',
      },
    },
    {
      id: 'sf-30-v-8',
      de: 'Mahlzeit!',
      pos: 'phrase',
      en: 'Happy lunchtime! (midday office greeting)',
      ne: 'दिउँसोको अफिस नमस्ते / खाना मिठो होस्!',
      example: {
        de: 'Mahlzeit! Kommst du mit runter zum Mittagessen?',
        en: 'Mahlzeit! Are you coming downstairs for lunch?',
        ne: 'Mahlzeit! दिउँसोको खाना खान तल सँगै झर्ने हो?',
      },
    },
    {
      id: 'sf-30-v-9',
      de: 'unverbindlich',
      pos: 'adj',
      en: 'optional / no-pressure / non-binding',
      ne: 'करकाप नभएको / इच्छाअनुसार',
      example: {
        de: 'Das Feierabendbier am Donnerstag ist total unverbindlich.',
        en: 'Thursday\'s after-work drink is totally optional.',
        ne: 'बिहीबारको अफिसपछिको भेटघाट बिल्कुलै इच्छाअनुसार हो।',
      },
    },
    {
      id: 'sf-30-v-10',
      de: 'Austausch',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'catch-up / exchange of ideas',
      ne: 'छोटो कुराकानी / विचार साटासाट',
      example: {
        de: 'Danke für den netten Austausch beim Kaffee!',
        en: 'Thanks for the nice catch-up over coffee!',
        ne: 'कफी पिउँदै भएको मिठो कुराकानीको लागि धन्यवाद!',
      },
    },
    {
      id: 'sf-30-v-11',
      de: 'abschalten',
      pos: 'verb',
      en: 'to switch off / unwind after work',
      ne: 'काम बिर्सेर आराम गर्नु',
      example: {
        de: 'Nach einem langen Tag kann ich beim Spaziergang gut abschalten.',
        en: 'After a long day, I can really unwind on a walk.',
        ne: 'लामो दिनपछि एकछिन हिँडडुल गर्दा म मजाले दिमाग शान्त पार्न सक्छु।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'You\'re walking to the office coffee machine at 10:30 a.m. Offer warmly to bring Lena a cup too.',
        ne: 'बिहान १०:३० बजे कफी मेसिनतिर जाँदै हुनुहुन्छ। लेनालाई पनि कफी ल्याइदिऊँ भनेर सोध्नुहोस्।',
      },
      cue: { de: 'Puh, ich bräuchte gleich dringend mal eine kleine Pause!', speaker: 'lena' },
      model: { de: 'Ich hol mir grad \'nen Kaffee — soll ich dir einen mitbringen?', speaker: 'lakshmi' },
      explain: {
        en: 'Warm, quick, and instantly builds coworker rapport.',
        ne: 'छोटो र न्यानो — सहकर्मीसँगको सम्बन्ध तुरुन्तै रमाइलो बन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You pass Tobias in the hallway at 12:30 p.m. Reply naturally with the classic German midday office greeting.',
        ne: 'दिउँसो १२:३० बजे करिडोरमा तोबियास भेटिए। जर्मन अफिसको खास दिउँसोको चलनअनुसार जवाफ दिनुहोस्।',
      },
      cue: { de: 'Mahlzeit, Lakshmi!', speaker: 'tobias' },
      model: { de: 'Mahlzeit! Und, was gibt\'s heute Gutes zum Mittag?', speaker: 'lakshmi' },
      explain: {
        en: 'Echoing "Mahlzeit!" back makes you sound like you\'ve worked in Germany for years.',
        ne: '"Mahlzeit!" फर्काएर खाजाबारे सोध्दा तपाईं जर्मन अफिसमा पूरै भिजिसकेको सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You need a file from Tobias on Slack/Teams, but tomorrow is fine. Combine greeting, urgency, and question in one message.',
        ne: 'तोबियाससँग फाइल माग्नुपर्ने छ तर भोलि भए पनि चल्छ। एउटै म्यासेजमा स्पष्ट र तनावमुक्त तरिकाले सोध्नुहोस्।',
      },
      cue: { de: 'Schreib mir am besten einfach kurz bei Teams, wenn du was brauchst!', speaker: 'tobias' },
      model: { de: 'Hi Tobias, kurze Frage zur Datei — kein Stress, reicht morgen: Liegt die schon im Ordner?', speaker: 'lakshmi' },
      explain: {
        en: 'One crisp message with zero naked "Hallo" pings.',
        ne: 'एउटै सफा म्यासेजमा सबै कुरा — सहकर्मीले तुरुन्तै बुझ्छन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena invites you to an after-work Feierabendbier, but you\'re exhausted today. Decline warmly and keep next time open.',
        ne: 'लेनाले अफिसपछिको बियरमा बोलाउँछिन् तर आज तपाईं थाक्नुभएको छ। मिठो तरिकाले अर्कोपटक आउँछु भन्नुहोस्।',
      },
      cue: { de: 'Kommst du gleich noch mit auf ein kleines Feierabendbier?', speaker: 'lena' },
      model: { de: 'Lieb, dass du fragst! Heut bin ich platt — nächstes Mal bin ich gern dabei!', speaker: 'lakshmi' },
      explain: {
        en: 'Honest, warm, and zero guilt.',
        ne: 'इमानदार र मिठो — कुनै अप्ठ्यारो नमानी आफ्नो आराम जोगाउने तरिका।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'It\'s 5:00 p.m. and you\'re logging off for the evening. Say a natural German Feierabend goodbye to the team.',
        ne: 'बेलुका ५ बज्यो र तपाईं काम सकेर निस्कँदै हुनुहुन्छ। टिमलाई सहज जर्मन बिदाइ भन्नुहोस्।',
      },
      cue: { de: 'So, ich packe auch langsam zusammen — bis morgen!', speaker: 'tobias' },
      model: { de: 'Ich mach dann auch mal Feierabend — schönen Abend euch und bis morgen früh!', speaker: 'lakshmi' },
      explain: {
        en: 'The most natural end-of-day sign-off in Germany.',
        ne: 'जर्मनीमा काम सकेर निस्कँदा बोलिने सबैभन्दा स्वाभाविक बिदाइ।',
      },
    },
  ],

  mission: {
    en: 'Draft one real one-bubble Slack/Teams message aloud ("Hi ..., kurze Frage zu ... — kein Stress, reicht morgen: ...") and practice your cheerful 5 p.m. sign-off ("Ich mach jetzt Feierabend — schönen Abend!").',
    ne: 'एउटै म्यासेजमा अटाउने अफिस च्याट ("Hi ..., kurze Frage zu ... — kein Stress, reicht morgen: ...") र बेलुका ५ बजेको बिदाइ ("Ich mach jetzt Feierabend — schönen Abend!") ठूलो स्वरले अभ्यास गर्नुहोस्।',
  },
};
