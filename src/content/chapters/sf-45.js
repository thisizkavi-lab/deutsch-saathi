// Part V · Chapter 45 — Entscheidungen, Rückschläge & „Was wäre, wenn …?“
export default {
  id: 'sf-45',
  level: 'V',
  unit: 'ausdruck',
  status: 'ready',
  scene: 'thinking-choice',
  title: {
    de: 'Entscheidungen, Rückschläge & „Was wäre, wenn …?“',
    en: 'Setbacks, Crossroads, Values, Big Decisions & What-Ifs',
    ne: 'ठूला निर्णय, बाटो मोडिँदा र \'यस्तो भए के हुन्थ्यो?\'',
  },

  canDo: [
    {
      en: 'Talk steadily about collapsed plans, limbo periods, and balancing family expectations with your own path.',
      ne: 'प्लान बिग्रिँदा, अनिश्चित समय चल्दा र परिवारको अपेक्षा अनि आफ्नो बाटो सन्तुलन गर्दा सहजै बोल्न सक्छु।',
    },
    {
      en: 'Think out loud through tough 50/50 choices by weighing head vs. gut feeling.',
      ne: 'दोधारको निर्णयमा दिमाग र मनको आवाज तौलिँदै खुलस्त सल्लाह गर्न सक्छु।',
    },
    {
      en: 'Explore playful "what ifs", let go of dwelling, and express deep, specific gratitude.',
      ne: '"यस्तो भए के हुन्थ्यो?" जस्ता कल्पना गर्न, पछुतो छोड्न र मनैदेखिको धन्यवाद भन्न सक्छु।',
    },
  ],

  situation: {
    en: 'Walking along the Rhine in Köln, Lakshmi talks steadily with Hannah after a flat plan falls through and reflects on balancing love for her parents in Kathmandu with her own path. Later she bounces a 50/50 career choice off Jonas, lets go of regrets with German humor, and shares deep gratitude.',
    ne: 'कोलोनको राइन नदी किनारमा हिँड्दै लक्ष्मी कोठाको प्लान बिग्रिएपछि हान्नासँग शान्तसँग मनको कुरा गर्छिन् र काठमाडौँका आमाबाबुको अपेक्षा तथा आफ्नो बाटोबारे सोच्छिन्। पछि जोनाससँग दोधारको निर्णयमा सल्लाह गर्छिन्, पछुतो बिर्सिन्छिन् र मनैदेखि धन्यवाद दिन्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Collapsed plans, limbo & family expectations',
        ne: 'प्लान बिग्रिँदा र परिवारको अपेक्षा सम्हाल्दा',
      },
      setting: {
        en: 'Strolling along the Rhine promenade — honest "du" with Hannah.',
        ne: 'राइन नदी किनारमा हिँड्दै — हान्नासँग खुलस्त "du"।',
      },
      register: 'informal',
      scene: 'support-comfort',
      lines: [
        {
          id: 'd1-1',
          speaker: 'hannah',
          de: 'Oh nein, die Wohnung hat echt nicht geklappt? Wie geht\'s dir damit?',
          en: 'Oh no, the apartment really didn\'t work out? How are you feeling about it?',
          ne: 'ओहो, त्यो कोठा साँच्चै मिलेन? तिमीलाई कस्तो लागिरहेको छ?',
          focus: ['nicht geklappt'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Klar war\'s ein Rückschlag, aber gerade hängt noch alles in der Schwebe.',
          spoken: 'Blöd gelaufen — grad hängt halt noch alles in der Schwebe.',
          en: 'Sure, it was a setback, though right now everything\'s just still up in the air.',
          ne: 'हल्का धक्का त लाग्यो, तर अहिले सब कुरा अनिश्चित नै छ।',
          focus: ['Rückschlag', 'in der Schwebe'],
        },
        {
          id: 'd1-3',
          speaker: 'hannah',
          de: 'Dieses Warten nervt echt am meisten. Und was meinen deine Eltern dazu?',
          en: 'That waiting part is honestly the worst. And what do your parents think?',
          ne: 'यो पर्खाइ नै सबैभन्दा दिक्कलाग्दो हुन्छ। अनि तिम्रा आमाबाबुले के भन्छन्?',
          focus: ['Warten'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Sie meinen\'s total gut, aber ich muss meinen eigenen Weg finden.',
          en: 'They mean so well, yet I have to find my own path.',
          ne: 'उहाँहरूले मेरो भलोकै लागि भन्नुहुन्छ, तर मैले आफ्नै बाटो खोज्नुपर्छ।',
          focus: ['meinen\'s total gut', 'eigenen Weg'],
        },
        {
          id: 'd1-5',
          speaker: 'hannah',
          de: 'Stark, wie ruhig du bleibst! Oft ergibt sich ja wirklich was Besseres.',
          en: 'Impressive how calm you stay! Something better really does open up often.',
          ne: 'तिमी कति शान्त रहन्छ्यौ! धेरैजसो अझ राम्रो अवसर खुल्छ नै।',
          focus: ['was Besseres'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Stimmt! Ich nehm\'s als Erfahrung mit und geh das Schritt für Schritt an.',
          en: 'True! I\'ll take it as experience and go step by step.',
          ne: 'हो नि! यसलाई अनुभव ठानेर एक-एक पाइला अगाडि बढ्छु।',
          focus: ['Schritt für Schritt'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Weighing a 50/50 choice: head vs. gut',
        ne: 'दोधारको निर्णयमा दिमाग र मनको तौल',
      },
      setting: {
        en: 'On a bench overlooking the Rhine — thoughtful "du" with Jonas.',
        ne: 'राइन नदी हेर्दै बेन्चमा — जोनाससँग गम्भीर तर सहज "du"।',
      },
      register: 'informal',
      scene: 'thinking-choice',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lakshmi',
          de: 'Jonas, ich bin grad echt am Grübeln — Kopf sagt A, Bauch sagt B.',
          en: 'Jonas, I\'m really mulling things over — head says A, gut says B.',
          ne: 'जोनास, म अहिले निकै सोचमग्न छु — दिमागले A भन्छ, मनले B।',
          focus: ['am Grübeln', 'Kopf sagt A'],
        },
        {
          id: 'd2-2',
          speaker: 'jonas',
          de: 'Also das große Unternehmen oder das kleinere Team hier in Köln?',
          en: 'So the big company or the smaller team right here in Köln?',
          ne: 'भनेपछि त्यो ठूलो कम्पनी कि यहीँ कोलोनको सानो टिम?',
          focus: ['kleinere Team'],
        },
        {
          id: 'd2-3',
          speaker: 'lakshmi',
          de: 'Genau! Auf dem Papier klingt Option A super, aber mein Bauchgefühl tendiert zu B.',
          spoken: 'Auf dem Papier top — aber mein Bauchgefühl tendiert zu B.',
          en: 'Exactly! On paper option A sounds great, yet my gut pulls toward B.',
          ne: 'ठ्याक्कै! कागजमा पहिलो विकल्प दामी छ, तर मेरो मन दोस्रोतिर तानिन्छ।',
          focus: ['Auf dem Papier', 'Bauchgefühl'],
        },
        {
          id: 'd2-4',
          speaker: 'jonas',
          de: 'Wenn du eine Münze wirfst — worauf hoffst du insgeheim?',
          spoken: 'Stell dir vor, du wirfst eine Münze — worauf hoffst du insgeheim?',
          en: 'If you flip a coin — what are you secretly hoping for?',
          ne: 'सिक्का उफाल्यौ भने भित्रभित्रै कुन परोस् जस्तो लाग्छ?',
          focus: ['Münze wirfst', 'insgeheim'],
        },
        {
          id: 'd2-5',
          speaker: 'lakshmi',
          de: 'Haha, erwischt! Definitiv auf das Team in Köln. Das sagt wohl alles.',
          en: 'Haha, caught me! Definitely the team in Köln. Guess that says it all.',
          ne: 'हाहा, पक्र्यौ! पक्कै कोलोनकै टिम। त्यतिले नै सबै कुरा भनिहाल्यो।',
          focus: ['erwischt'],
        },
        {
          id: 'd2-6',
          speaker: 'jonas',
          de: 'Wenn ich an deiner Stelle wäre, würde ich genau darauf hören!',
          en: 'If I were in your shoes, I\'d listen to exactly that!',
          ne: 'म तिम्रो ठाउँमा भएको भए ठ्याक्कै त्यही मनको कुरा सुन्थेँ!',
          focus: ['an deiner Stelle'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Playful "what ifs", letting go & gratitude',
        ne: 'कल्पना, पछुतो बिर्सने र मनैदेखिको धन्यवाद',
      },
      setting: {
        en: 'Golden hour in the park — warm, reflective "du" with Hannah.',
        ne: 'बेलुकीपख घाम अस्ताउँदा पार्कमा — हान्नासँग न्यानो "du"।',
      },
      register: 'informal',
      scene: 'afternoon-park',
      lines: [
        {
          id: 'd3-1',
          speaker: 'hannah',
          de: 'Sag mal, was wäre, wenn du noch mal komplett neu in Deutschland anfangen könntest?',
          en: 'Tell me, what if you could start all over again in Germany from scratch?',
          ne: 'भन त, यदि तिमीले जर्मनीमा फेरि शून्यबाट सुरु गर्न पाए के गर्थ्यौ?',
          focus: ['was wäre, wenn'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Dann würde ich mir von Tag eins an viel weniger Druck machen.',
          en: 'Then I\'d put way less pressure on myself from day one.',
          ne: 'त्यसो भए म पहिलो दिनदेखि नै आफूलाई त्यति धेरै दबाब दिन्नथेँ।',
          focus: ['weniger Druck'],
        },
        {
          id: 'd3-3',
          speaker: 'hannah',
          de: 'Oh ja! Hinterher ist man immer schlauer, oder?',
          en: 'Oh yeah! Hindsight is always 20/20, right?',
          ne: 'हो नि! पछि आएर त मान्छे जहिल्यै बाठो हुन्छ, होइन र?',
          focus: ['Hinterher ist man immer schlauer'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Total! Ach, hätte, hätte, Fahrradkette — abhaken und nach vorn schauen.',
          en: 'Totally! Oh well, woulda coulda shoulda — check it off and look ahead.',
          ne: 'एकदम! ल, बितेको कुरामा पछुतो गरेर के काम — अगाडि बढ्नुपर्छ।',
          focus: ['hätte, hätte, Fahrradkette', 'abhaken'],
        },
        {
          id: 'd3-5',
          speaker: 'hannah',
          de: 'Genau so! Und du hast in diesem Jahr echt viel geschafft.',
          en: 'Exactly! And you really accomplished a ton this year.',
          ne: 'ठ्याक्कै त्यस्तै! अनि तिमीले यो वर्ष साँच्चै धेरै प्रगति गर्यौ।',
          focus: ['viel geschafft'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Auch dank dir! Ich bin dir echt dankbar, dass du da bist.',
          spoken: 'Ich bin dir echt dankbar, dass du immer da bist.',
          en: 'Thanks to you too! I\'m really grateful you\'re here for me.',
          ne: 'तिमीले गर्दा पनि हो! तिमी सधैं साथ छौ, म साँच्चै आभारी छु।',
          focus: ['dankbar'],
        },
        {
          id: 'd3-7',
          speaker: 'hannah',
          de: 'Ach, Lakshmi — das freut mich riesig! Auf alles, was noch kommt!',
          en: 'Aw, Lakshmi — that makes me so happy! Here\'s to everything still ahead!',
          ne: 'ओहो लक्ष्मी — सुनेर साह्रै खुसी लाग्यो! आउने राम्रा दिनहरूको नाममा!',
          focus: ['was noch kommt'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-45-p-1',
      de: 'Gerade hängt noch alles ein bisschen in der Schwebe — ich muss einfach abwarten.',
      spoken: 'Grad hängt alles noch in der Schwebe.',
      register: 'informal',
      en: 'Right now everything is still a bit up in the air — I just have to wait it out.',
      ne: 'अहिले सब कुरा अलि अनिश्चित नै छ — अलि पर्खिनुबाहेक उपाय छैन।',
      note: {
        en: '"In der Schwebe hängen" is the exact idiom for being in limbo.',
        ne: 'निर्णय नटुङ्गिएको वा अनिश्चित अवस्थालाई जर्मनमा "in der Schwebe hängen" भनिन्छ।',
      },
    },
    {
      id: 'sf-45-p-2',
      de: 'Auf dem Papier klingt Option A super, aber mein Bauchgefühl tendiert zu B.',
      register: 'neutral',
      en: 'On paper option A sounds great, but my gut leans toward B.',
      ne: 'कागजमा पहिलो विकल्प राम्रो छ, तर मेरो भित्री मन दोस्रोतिर ढल्किन्छ।',
      note: {
        en: 'Natural way to weigh logic against intuition out loud.',
        ne: 'तर्क र मनको भावनालाई सँगै तुलना गर्ने एकदम राम्रो वाक्य।',
      },
    },
    {
      id: 'sf-45-p-3',
      de: 'Ich bin grad echt am Grübeln — Kopf sagt A, Bauch sagt B.',
      register: 'informal',
      en: 'I\'m really mulling it over right now — head says A, gut says B.',
      ne: 'म अहिले निकै सोचमग्न छु — दिमागले एउटा भन्छ, मनले अर्को।',
      note: {
        en: '"Am + Infinitiv + sein" ("am Grübeln sein") is classic spoken Rhineland/Köln German!',
        ne: '"am Grübeln sein" कोलोन र राइनल्यान्डतिरको एकदमै स्वाभाविक बोलचाल हो।',
      },
    },
    {
      id: 'sf-45-p-4',
      de: 'Wenn ich an deiner Stelle wäre, würde ich auf mein Bauchgefühl hören.',
      register: 'informal',
      en: 'If I were in your shoes, I\'d listen to my gut.',
      ne: 'म तिम्रो ठाउँमा भएको भए आफ्नै भित्री मनको कुरा सुन्थेँ।',
      note: {
        en: 'Warm "would / were" phrasing for giving gentle advice without being pushy.',
        ne: 'दबाब नदिई मिठो सल्लाह दिने नरम शैली।',
      },
    },
    {
      id: 'sf-45-p-5',
      de: 'Meine Eltern meinen\'s total gut, aber ich muss meinen eigenen Weg finden.',
      register: 'informal',
      en: 'My parents mean so well, but I need to find my own path.',
      ne: 'मेरा आमाबाबुले मेरो भलोकै लागि भन्नुहुन्छ, तर मैले आफ्नै बाटो रोज्नुपर्छ।',
      note: {
        en: 'Honors family love while holding adult independence cleanly.',
        ne: 'परिवारको मायाको सम्मान गर्दै आफ्नो स्वतन्त्र बाटो बताउने सन्तुलित वाक्य।',
      },
    },
    {
      id: 'sf-45-p-6',
      de: 'Wenn ich noch mal neu anfangen könnte, würde ich mir viel weniger Druck machen.',
      register: 'informal',
      en: 'If I could start over again, I\'d put way less pressure on myself.',
      ne: 'फेरि सुरु गर्न पाउने भए म आफूलाई यति धेरै दबाब दिन्नथेँ।',
      note: {
        en: 'Reflective "Was wäre, wenn...?" structure in natural spoken rhythm.',
        ne: 'विगत सम्झेर "यस्तो भए..." भन्ने स्वाभाविक बोलचालको ढाँचा।',
      },
    },
    {
      id: 'sf-45-p-7',
      de: 'Ach, hätte, hätte, Fahrradkette — abhaken und nach vorn schauen!',
      spoken: 'Hätte, hätte, Fahrradkette!',
      register: 'informal',
      en: 'Oh well, woulda coulda shoulda — check it off and look ahead!',
      ne: 'बितिसकेको कुरामा "यसो गरेको भए" भनेर के काम — अब अगाडि बढौँ!',
      note: {
        en: 'Germany\'s beloved playful rhyme to stop dwelling on past choices.',
        ne: 'पछुतो छोडेर अगाडि बढ्न जर्मनीमा धेरै बोलिने रमाइलो तुकबन्दी।',
      },
    },
    {
      id: 'sf-45-p-8',
      de: 'Hinterher ist man immer schlauer — ich nehm\'s als Erfahrung mit.',
      register: 'neutral',
      en: 'Hindsight is always 20/20 — I\'ll just take it as experience.',
      ne: 'पछि आएर त सबै बाठो हुन्छन् — म यसलाई अनुभवको रूपमा लिन्छु।',
      note: {
        en: 'Grounded way to turn a setback into calm perspective.',
        ne: 'असफलता वा गल्तीलाई शान्तसँग अनुभवमा बदल्ने वाक्य।',
      },
    },
    {
      id: 'sf-45-p-9',
      de: 'Blöd gelaufen, aber oft ergibt sich dadurch was anderes.',
      register: 'informal',
      en: 'Tough break, though something else often opens up because of it.',
      ne: 'अलि बिग्रियो, तर त्यही कारणले धेरैजसो अर्को राम्रो बाटो खुल्छ।',
      note: {
        en: 'Steady optimism when a plan falls through.',
        ne: 'प्लान बिग्रिँदा पनि धैर्य र सकारात्मक सोच देखाउने भनाइ।',
      },
    },
    {
      id: 'sf-45-p-10',
      de: 'Wenn du eine Münze wirfst — worauf hoffst du insgeheim?',
      register: 'informal',
      en: 'If you flip a coin — what are you secretly hoping for?',
      ne: 'सिक्का उफाल्यौ भने भित्रभित्रै कुन परोस् जस्तो लाग्छ?',
      note: {
        en: 'Playful coaching question when a friend is stuck 50/50.',
        ne: 'दोधारमा परेको साथीलाई आफ्नै मन चिन्न सघाउने रमाइलो प्रश्न।',
      },
    },
    {
      id: 'sf-45-p-11',
      de: 'Was ist dir langfristig eigentlich am wichtigsten?',
      register: 'informal',
      en: 'What actually matters most to you in the long run?',
      ne: 'लामो समयको लागि तिम्रो विचारमा सबैभन्दा महत्त्वपूर्ण कुरा के हो?',
      note: {
        en: 'Brings a sprawling decision back to core values.',
        ne: 'ठूलो निर्णयलाई मुख्य मूल्य र लक्ष्यसँग जोड्ने प्रश्न।',
      },
    },
    {
      id: 'sf-45-p-12',
      de: 'Ich wollt dir einfach mal sagen, wie dankbar ich bin, dass du immer da bist.',
      register: 'informal',
      en: 'I just wanted to tell you how grateful I am that you\'re always there.',
      ne: 'तिमी सधैं मेरो साथमा छौ, म कति आभारी छु भनेर मनैदेखि भन्न चाहेकी।',
      note: {
        en: 'Specific, unhurried gratitude lands deeply in German friendships.',
        ne: 'स्पष्ट र मनैदेखिको धन्यवादले जर्मन मित्रता अझ गहिरो बनाउँछ।',
      },
    },
  ],

  theory: [
    {
      kind: 'say',
      title: {
        en: '"Was wäre, wenn ...?" without heavy grammar tables',
        ne: 'किताबी भारी नियमबिना "Was wäre, wenn ...?" बोल्ने तरिका',
      },
      body: {
        en: 'In everyday German, you only need four simple "would / could" words ("wäre", "hätte", "könnte", "würde + verb") to talk smoothly about crossroads, advice, and playful what-ifs.',
        ne: 'बोलचालको जर्मनमा ठूला कल्पना वा सल्लाहका लागि भारी नियम चाहिँदैन — खाली "wäre", "hätte", "könnte" र "würde + क्रिया" मिलाएर मजाले बोल्न सकिन्छ।',
      },
      examples: [
        {
          de: 'Wenn ich an deiner Stelle wäre, würde ich Option B nehmen.',
          en: 'If I were in your place, I\'d take option B.',
          ne: 'म तिम्रो ठाउँमा भएको भए दोस्रो विकल्प रोज्थेँ।',
        },
        {
          de: 'Was wäre, wenn wir einfach mal loslegen würden?',
          en: 'What if we just went ahead and started?',
          ne: 'हामीले सिधै सुरु गरिहाले के हुन्थ्यो होला?',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'Two iconic German sayings for letting go of regret',
        ne: 'पछुतो छोडेर अगाडि बढ्ने दुई लोकप्रिय जर्मन भनाइ',
      },
      body: {
        en: 'When someone gets stuck replaying "Hätte ich doch...", Germans gently break the loop with "Hätte, hätte, Fahrradkette!" (literally "woulda, woulda, bike chain!") or "Hinterher ist man immer schlauer."',
        ne: 'कोही "मैले यसो गरेको भए..." भनेर एउटै कुरामा अल्झिरहँदा जर्मनहरू हाँस्दै "Hätte, hätte, Fahrradkette!" वा "Hinterher ist man immer schlauer" भनेर मन हल्का बनाइदिन्छन्।',
      },
      examples: [
        {
          de: 'Ach, hätte, hätte, Fahrradkette — abhaken und weitermachen!',
          en: 'Oh well, woulda coulda shoulda — check it off and keep going!',
          ne: 'बितिसकेको कुरा छोडौँ — अब अगाडि बढौँ!',
        },
        {
          de: 'Hinterher ist man immer schlauer.',
          en: 'You\'re always wiser afterward.',
          ne: 'पछि आएर त सबै बाठो भइहाल्छन्।',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Honoring parents in Kathmandu while choosing your own path',
        ne: 'परिवारको माया र आफ्नो निर्णय सन्तुलन गर्ने भाषा',
      },
      body: {
        en: 'Explaining close Nepali family expectations to German friends can feel tricky because German youth culture prizes early independence. Pairing "Sie meinen\'s total gut" with "aber ich muss meinen eigenen Weg finden" explains both love and autonomy cleanly.',
        ne: 'जर्मन साथीहरूलाई नेपाली परिवारको गहिरो सम्बन्ध र अपेक्षा बुझाउन कहिलेकाहीँ गाह्रो लाग्छ। "उहाँहरूले मेरो भलोकै लागि भन्नुहुन्छ, तर मैले आफ्नै बाटो रोज्नुपर्छ" भन्दा माया र स्वतन्त्रता दुवै स्पष्ट देखिन्छ।',
      },
      examples: [
        {
          de: 'Meine Eltern meinen\'s total gut, aber ich muss meinen eigenen Weg finden.',
          en: 'My parents mean so well, yet I need to find my own path.',
          ne: 'मेरा आमाबाबुले राम्रै सोचेर भन्नुहुन्छ, तर मैले आफ्नै बाटो खोज्नुपर्छ।',
        },
        {
          de: 'Familie bedeutet mir viel, gleichzeitig treffe ich meine Entscheidungen selbst.',
          en: 'Family means a lot to me, while I still make my own decisions.',
          ne: 'परिवार मेरो लागि धेरै महत्त्वपूर्ण छ, सँगसँगै म आफ्ना निर्णय आफैँ गर्छु।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Es nützt nichts, vergangenen Fehlern nachzutrauern.',
      spoken: 'Ach, hätte, hätte, Fahrradkette — abhaken und nach vorn schauen!',
      note: {
        en: '"Hätte, hätte, Fahrradkette" is Germany\'s favorite playful rhyme for "woulda, coulda, shoulda."',
        ne: 'बितेको पछुतो उडाउन जर्मनीभरि बोलिने सबैभन्दा रमाइलो तुकबन्दी।',
      },
    },
    {
      textbook: 'Ich bin noch unentschlossen bezüglich meiner beruflichen Zukunft.',
      spoken: 'Ich bin grad echt am Grübeln — Kopf sagt A, Bauch sagt B.',
      note: {
        en: '"Am + Infinitiv + sein" ("am Grübeln sein") is super natural spoken German, especially around Köln!',
        ne: '"am Grübeln sein" कोलोनतिरको एकदमै स्वाभाविक बोलचालको रूप हो।',
      },
    },
    {
      textbook: 'Ich danke dir für deine fortwährende Unterstützung.',
      spoken: 'Ich wollt dir einfach mal sagen, wie dankbar ich bin, dass du immer da bist.',
      note: {
        en: 'Specific, heartfelt gratitude lands deeply in German friendships.',
        ne: 'किताबी धन्यवादभन्दा मनैदेखि स्पष्ट कारणसहित भनेको धन्यवादले मन छुन्छ।',
      },
    },
    {
      textbook: 'Die Situation ist derzeit noch ungeklärt.',
      spoken: 'Gerade hängt noch alles ein bisschen in der Schwebe.',
      note: {
        en: '"In der Schwebe hängen" paints a vivid picture of waiting in limbo.',
        ne: 'निर्णय पर्खिरहेको अनिश्चित समय बुझाउने सटिक जर्मन भनाइ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-45-v-1',
      de: 'Entscheidung',
      article: 'die',
      plural: 'die Entscheidungen',
      pos: 'noun',
      en: 'decision',
      ne: 'निर्णय',
      example: {
        de: 'Große Entscheidungen brauchen manchmal eine Nacht zum Nachdenken.',
        en: 'Big decisions sometimes need a night to sleep on them.',
        ne: 'ठूला निर्णय लिन कहिलेकाहीँ एक रात शान्त भएर सोच्नुपर्छ।',
      },
    },
    {
      id: 'sf-45-v-2',
      de: 'Rückschlag',
      article: 'der',
      plural: 'die Rückschläge',
      pos: 'noun',
      en: 'setback',
      ne: 'धक्का / पछि हट्नुपर्ने अवस्था',
      example: {
        de: 'Ein kleiner Rückschlag wirft mich nicht sofort aus der Bahn.',
        en: 'A small setback doesn\'t knock me off track right away.',
        ne: 'सानो धक्काले मलाई तुरुन्तै बाटोबाट हल्लाउँदैन।',
      },
    },
    {
      id: 'sf-45-v-3',
      de: 'Schwebe',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'limbo / suspension (in "in der Schwebe")',
      ne: 'अनिश्चित अवस्था / बीचमै अड्किएको स्थिति',
      example: {
        de: 'Bis Freitag hängt unsere Planung noch in der Schwebe.',
        en: 'Until Friday our plans are still up in the air.',
        ne: 'शुक्रबारसम्म हाम्रो योजना अझै अनिश्चित नै छ।',
      },
    },
    {
      id: 'sf-45-v-4',
      de: 'Erwartung',
      article: 'die',
      plural: 'die Erwartungen',
      pos: 'noun',
      en: 'expectation',
      ne: 'अपेक्षा',
      example: {
        de: 'Manchmal spürt man die Erwartungen der Familie ziemlich stark.',
        en: 'Sometimes you feel your family\'s expectations pretty strongly.',
        ne: 'कहिलेकाहीँ परिवारको अपेक्षा अलि बढी महसुस हुन्छ।',
      },
    },
    {
      id: 'sf-45-v-5',
      de: 'Wert',
      article: 'der',
      plural: 'die Werte',
      pos: 'noun',
      en: 'value / core principle',
      ne: 'मूल्य–मान्यता',
      example: {
        de: 'Mir ist wichtig, dass der Job zu meinen Werten passt.',
        en: 'It matters to me that the job aligns with my values.',
        ne: 'मेरो काम मेरो मूल्य–मान्यतासँग मिल्नुपर्छ भन्ने मलाई लाग्छ।',
      },
    },
    {
      id: 'sf-45-v-6',
      de: 'Grauzone',
      article: 'die',
      plural: 'die Grauzonen',
      pos: 'noun',
      en: 'gray area',
      ne: 'स्पष्ट नभएको बीचको क्षेत्र',
      example: {
        de: 'Im echten Leben gibt es viele Grauzonen statt nur richtig oder falsch.',
        en: 'In real life there are plenty of gray areas instead of just right or wrong.',
        ne: 'वास्तविक जीवनमा ठिक र बेठिक मात्र होइन, बीचका धेरै अवस्था हुन्छन्।',
      },
    },
    {
      id: 'sf-45-v-7',
      de: 'Ziel',
      article: 'das',
      plural: 'die Ziele',
      pos: 'noun',
      en: 'goal',
      ne: 'लक्ष्य',
      example: {
        de: 'Mein nächstes Ziel ist es, im Job sicher frei zu sprechen.',
        en: 'My next goal is speaking freely and confidently at work.',
        ne: 'मेरो अर्को लक्ष्य काममा आत्मविश्वासका साथ खुलेर जर्मन बोल्नु हो।',
      },
    },
    {
      id: 'sf-45-v-8',
      de: 'Dankbarkeit',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'gratitude',
      ne: 'आभार / मनैदेखिको धन्यवाद',
      example: {
        de: 'Wenn ich auf dieses Jahr schaue, spüre ich vor allem Dankbarkeit.',
        en: 'When I look back on this year, I mostly feel gratitude.',
        ne: 'यो वर्ष फर्किएर हेर्दा मेरो मनमा सबैभन्दा बढी आभार आउँछ।',
      },
    },
    {
      id: 'sf-45-v-9',
      de: 'insgeheim',
      pos: 'adv',
      en: 'secretly / deep down',
      ne: 'भित्रभित्रै / मनमनै',
      example: {
        de: 'Insgeheim wusste ich die Antwort schon die ganze Zeit.',
        en: 'Deep down I already knew the answer the whole time.',
        ne: 'भित्रभित्रै त मलाई उत्तर पहिलेदेखि नै थाहा थियो।',
      },
    },
    {
      id: 'sf-45-v-10',
      de: 'abwägen',
      pos: 'verb',
      en: 'to weigh up (pros and cons)',
      ne: 'तौलिनु / राम्रो–नराम्रो विचार गर्नु',
      example: {
        de: 'Lass uns beide Optionen in Ruhe gegeneinander abwägen.',
        en: 'Let\'s calmly weigh both options against each other.',
        ne: 'दुवै विकल्पलाई शान्तसँग तौलिएर हेरौँ न।',
      },
    },
    {
      id: 'sf-45-v-11',
      de: 'abhaken',
      pos: 'verb',
      en: 'to check off / move past and let go',
      ne: 'टुङ्ग्याएर बिर्सिनु / अगाडि बढ्नु',
      example: {
        de: 'Den Fehler kann ich jetzt abhaken und nach vorn schauen.',
        en: 'I can put that mistake behind me now and look ahead.',
        ne: 'त्यो गल्ती अब पछाडि छोडेर म अगाडि बढ्न सक्छु।',
      },
    },
    {
      id: 'sf-45-v-12',
      de: 'grübeln',
      pos: 'verb',
      en: 'to brood / mull over deeply',
      ne: 'गहिरिएर सोच्नु / घोत्लिनु',
      example: {
        de: 'Hör auf, nachts noch stundenlang darüber zu grübeln.',
        en: 'Stop mulling over it for hours at night.',
        ne: 'राति घण्टौँसम्म त्यही कुरामा घोत्लिन छोड न।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Hannah asks how your apartment hunt is going while everything is still waiting on replies. Describe the limbo naturally.',
        ne: 'हान्नाले कोठा खोज्ने काम कहाँ पुग्यो भनेर सोध्छिन्, तर अझै जवाफ आइसकेको छैन। अनिश्चित अवस्था स्वाभाविक तरिकाले बताउनुहोस्।',
      },
      cue: { de: 'Und, hast du schon eine Zusage für das Zimmer bekommen?', speaker: 'hannah' },
      model: { de: 'Noch nicht — gerade hängt noch alles ein bisschen in der Schwebe.', speaker: 'lakshmi' },
      explain: {
        en: '"Hängt noch alles in der Schwebe" captures limbo cleanly in one phrase.',
        ne: '"In der Schwebe" ले अझै टुङ्गो नलागेको अवस्था ठ्याक्कै बुझाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas asks why you\'re torn between two offers. Contrast head vs. gut feeling.',
        ne: 'जोनासले दुई प्रस्तावमध्ये किन दोधारमा छौ भनेर सोध्छन्। कागजी कुरा र मनको आवाज तुलना गर्नुहोस्।',
      },
      cue: { de: 'Warum fällt dir die Entscheidung zwischen den beiden Jobs so schwer?', speaker: 'jonas' },
      model: { de: 'Auf dem Papier klingt Option A super, aber mein Bauchgefühl tendiert zu B.', speaker: 'lakshmi' },
      explain: {
        en: 'Contrasting "auf dem Papier" and "Bauchgefühl" is super clear and idiomatic.',
        ne: '"कागजमा" र "मनको आवाज" को तुलना एकदम सटिक र स्वाभाविक सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena keeps kicking herself over a missed deadline last month. Cheer her up with Germany\'s favorite rhyme.',
        ne: 'लेना गत महिनाको एउटा गल्ती सम्झेर अझै पछुताउँदै छिन्। जर्मनीको रमाइलो भनाइले उनको मन हल्का पार्नुहोस्।',
      },
      cue: { de: 'Hätte ich mich doch bloß zwei Wochen früher beworben!', speaker: 'lena' },
      model: { de: 'Ach, hätte, hätte, Fahrradkette — abhaken und nach vorn schauen!', speaker: 'lakshmi' },
      explain: {
        en: 'Playful German humor snaps a friend out of dwelling with warmth.',
        ne: 'हल्का रमाइलो तुकबन्दीले साथीलाई पछुतोबाट बाहिर निकाल्न मद्दत गर्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah asks how you handle loving family advice from Kathmandu when you want a different path.',
        ne: 'काठमाडौँको परिवारको सल्लाह र आफ्नो फरक चाहना कसरी मिलाउँछ्यौ भनेर हान्ना सोध्छिन्। सन्तुलित जवाफ दिनुहोस्।',
      },
      cue: { de: 'Ist es schwer, wenn deine Eltern eine andere Richtung im Kopf haben?', speaker: 'hannah' },
      model: { de: 'Sie meinen\'s total gut, aber ich muss am Ende meinen eigenen Weg finden.', speaker: 'lakshmi' },
      explain: {
        en: 'Honoring their care first makes your boundary sound mature and grounded.',
        ne: 'उहाँहरूको मायालाई सम्मान गर्दै आफ्नो बाटो बताउँदा एकदम परिपक्व सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Before parting ways by the Rhine, thank Hannah warmly and specifically for being there all year.',
        ne: 'राइन किनारबाट छुट्टिनुअघि वर्षभरि साथ दिएकोमा हान्नालाई मनैदेखि धन्यवाद दिनुहोस्।',
      },
      cue: { de: 'Meld dich einfach, sobald du dich entschieden hast, okay?', speaker: 'hannah' },
      model: { de: 'Mach ich! Ich bin dir echt dankbar, dass du immer für mich da bist.', speaker: 'lakshmi' },
      explain: {
        en: 'Unprompted, specific gratitude is one of the warmest things you can say in German.',
        ne: 'स्पष्ट कारणसहित मनैदेखि दिइने धन्यवादले मित्रतालाई अझ न्यानो बनाउँछ।',
      },
    },
  ],

  mission: {
    en: 'Say two reflective lines aloud today: one playful "Was wäre, wenn...?" sentence about your own journey, plus one genuine "Ich bin dir echt dankbar, dass..." message to someone who supports you.',
    ne: 'आजै मुखले दुईवटा कुरा अभ्यास गर्नुहोस्: आफ्नै यात्राबारे एउटा "Was wäre, wenn...?" वाक्य अनि आफूलाई साथ दिने मान्छेको लागि मनैदेखिको "Ich bin dir echt dankbar, dass..." सन्देश।',
  },
};
