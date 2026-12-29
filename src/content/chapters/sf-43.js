// Part V · Chapter 43 — Persönlichkeit, echte Gefühle & warme Grenzen
export default {
  id: 'sf-43',
  level: 'V',
  unit: 'ausdruck',
  status: 'ready',
  scene: 'personality-trip-plan',
  title: {
    de: 'Persönlichkeit, echte Gefühle & warme Grenzen',
    en: 'Quirks, Social Battery, Mixed Emotions, Venting & Boundaries',
    ne: 'आफ्नो बानी, मनका कुरा, साथ र स्पष्ट सीमा',
  },

  canDo: [
    {
      en: 'Name mixed adult feelings, your social battery, and your bilingual quirks naturally.',
      ne: 'मनका मिसिएका भावना, सामाजिक थकान र दुई भाषामा बदलिने आफ्नो शैली सहजै बताउन सक्छु।',
    },
    {
      en: 'Check mental space before venting and offer real validation instead of toxic positivity.',
      ne: 'मन पोख्नुअघि साथीको समय सोध्न र खोक्रो सान्त्वना नदिई साँच्चै बुझिदिन सक्छु।',
    },
    {
      en: 'Deflect nosy questions, say no without guilt, and clear the air warmly.',
      ne: 'व्यक्तिगत प्रश्न टार्न, नहिच्किचाई नाइँ भन्न र मनमा लागेको कुरा शान्तसँग राख्न सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi talks with Hannah about mixed feelings and how her humor shifts between Nepali and German, checks in before listening to Lena vent, and sets an honest, guilt-free weekend boundary with Jonas when her social battery runs dry.',
    ne: 'लक्ष्मी हान्नासँग मनका मिसिएका भावना र नेपाली–जर्मनमा बदलिने आफ्नो ठट्टाको शैलीबारे गफ गर्छिन्। उनी लेनालाई सुन्ने कि समाधान खोज्ने भनेर सोध्छिन् अनि थकान हुँदा जोनासलाई बहाना नबनाई मिठो तरिकाले नाइँ भन्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Mixed feelings, bilingual humor & nosy asks',
        ne: 'मिसिएका भावना, भाषाअनुसारको स्वभाव र व्यक्तिगत प्रश्न',
      },
      setting: {
        en: 'Sunday afternoon coffee with Hannah — warm "du".',
        ne: 'आइतबार दिउँसो हान्नासँग कफी पिउँदै — सहज "du"।',
      },
      register: 'informal',
      scene: 'personality-trip-plan',
      lines: [
        {
          id: 'd1-1',
          speaker: 'hannah',
          de: 'Lakshmi, freust du dich eigentlich schon auf das neue Praktikum?',
          en: 'Lakshmi, are you already excited for the new internship?',
          ne: 'लक्ष्मी, नयाँ इन्टर्नसिपको लागि कत्तिको उत्साहित छौ नि?',
          focus: ['Praktikum'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Ehrlich? Ich bin hin- und hergerissen — erleichtert, aber auch ein bisschen wehmütig.',
          spoken: 'Bin echt hin- und hergerissen — erleichtert, aber auch wehmütig.',
          en: 'Honestly? I\'m torn — relieved, yet also a little wistful.',
          ne: 'साँच्चै भनूँ? म दोधारमा छु — हलुका पनि लाग्या छ, तर अलि नरमाइलो पनि।',
          focus: ['hin- und hergerissen', 'wehmütig'],
        },
        {
          id: 'd1-3',
          speaker: 'hannah',
          de: 'Voll verständlich! Merkst du, dass du auf Deutsch manchmal anders tickst?',
          en: 'Totally understandable! Do you notice you act a bit differently in German?',
          ne: 'एकदम बुझिने कुरा हो! जर्मन बोल्दा तिम्रो बानी अलि फरक हुन्छ जस्तो लाग्छ?',
          focus: ['anders tickst'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Total! Auf Nepali bin ich lauter, auf Deutsch hab ich eher trockenen Humor.',
          en: 'Totally! In Nepali I\'m louder, in German my humor is drier.',
          ne: 'एकदम! नेपालीमा म अलि चर्को र खुलेर बोल्छु, जर्मनमा चाहिँ अलि सीधा पाराको ठट्टा गर्छु।',
          focus: ['trockenen Humor'],
        },
        {
          id: 'd1-5',
          speaker: 'hannah',
          de: 'Und was war das eigentlich mit diesem Typen gestern? Läuft da was?',
          en: 'And what was the deal with that guy yesterday? Anything going on?',
          ne: 'अनि हिजोको त्यो केटासँग के कुरा हो नि? केही चलिरहेको छ कि के हो?',
          focus: ['Läuft da was'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Haha, da halt ich mich lieber bedeckt! Erzähl mal von dir.',
          spoken: 'Da halt ich mich lieber bedeckt — erzähl mal von dir!',
          en: 'Haha, I\'m keeping that under wraps for now! Tell me about you instead.',
          ne: 'हाहा, त्यसबारे अहिले नखोलूँ होला! बरु तिम्रो सुनाऊ न।',
          focus: ['halt ich mich', 'bedeckt'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Responsible venting & real validation',
        ne: 'मन पोख्ने अनुमति र साँचो साथ',
      },
      setting: {
        en: 'On the WG couch after a rough day — close "du" with Lena.',
        ne: 'गाह्रो दिनपछि WG को सोफामा — लेनासँग सहज "du"।',
      },
      register: 'informal',
      scene: 'support-comfort',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lena',
          de: 'Hey, hast du grad den Kopf dafür, dass ich mich kurz auskotze?',
          en: 'Hey, do you have the headspace right now for me to vent briefly?',
          ne: 'हे, एकछिन मनको दिक्दारी पोख्न तिमीसँग समय र मुड छ?',
          focus: ['den Kopf dafür', 'auskotze'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Klar! Willst du\'s nur loswerden oder soll ich mitüberlegen?',
          spoken: 'Klar! Nur mal was loswerden oder zusammen überlegen?',
          en: 'Sure! Do you just want to get it off your chest or think through it together?',
          ne: 'भइहाल्छ नि! खाली सुनाएर मन हलुका पार्ने कि सँगै उपाय सोच्ने?',
          focus: ['loswerden', 'überlegen'],
        },
        {
          id: 'd2-3',
          speaker: 'lena',
          de: 'Erst mal nur loswerden! Unser Prof hat heute alles kurzfristig umgeworfen.',
          en: 'Just venting for now! Our prof flipped everything last minute today.',
          ne: 'अहिले खाली सुनाउन मात्र! हाम्रो प्रोफेसरले आज अन्तिम बेलामा सब बदलिदिए।',
          focus: ['kurzfristig'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Boah, das ist echt blöd — kein Wunder, dass du total überfordert bist.',
          en: 'Ugh, that really sucks — no wonder you\'re completely overwhelmed.',
          ne: 'ओहो, त्यो त साह्रै नराम्रो भयो — तिमी आत्तिनु स्वाभाविक नै हो।',
          focus: ['echt blöd', 'überfordert'],
        },
        {
          id: 'd2-5',
          speaker: 'lena',
          de: 'Danke! Ich hatte echt keine Lust auf dieses "Wenigstens lernst du draus".',
          en: 'Thanks! I really had zero patience for "At least you\'ll learn from it."',
          ne: 'धन्यवाद! "कम्तीमा पाठ सिक्यौ नि" भन्ने अर्ती सुन्ने मुड नै थिएन।',
          focus: ['Wenigstens'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Versteh ich total. Komm, ich mach uns erst mal einen Tee.',
          spoken: 'Versteh ich. Komm, ich setz uns erst mal Tee auf.',
          en: 'I totally get that. Come on, I\'ll make us some tea first.',
          ne: 'म पूरै बुझ्छु। ल, पहिले म हामीलाई चिया बनाइदिन्छु।',
          focus: ['erst mal'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Guilt-free no & clearing the air',
        ne: 'नहिच्किचाई नाइँ भन्ने र मनको गाँठो फुकाउने',
      },
      setting: {
        en: 'In the stairwell on Friday evening — honest "du" with Jonas.',
        ne: 'शुक्रबार बेलुका भर्याङमा — जोनाससँग इमानदार "du"।',
      },
      register: 'informal',
      scene: 'reunion-hug',
      lines: [
        {
          id: 'd3-1',
          speaker: 'jonas',
          de: 'Hey Lakshmi, kommst du morgen mit zum Umzug von meinem Bruder?',
          en: 'Hey Lakshmi, are you coming tomorrow to help my brother move?',
          ne: 'हे लक्ष्मी, भोलि मेरो दाइको सामान सार्न सघाउन आउँछ्यौ?',
          focus: ['Umzug'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Lieb, dass du fragst, aber ich schaff\'s dieses Wochenende leider nicht.',
          spoken: 'Lieb, dass du fragst — schaff ich diesmal leider nicht.',
          en: 'Sweet of you to ask, but I unfortunately can\'t make it this weekend.',
          ne: 'सोधेकोमा खुसी लाग्यो, तर यो विकएन्ड म भ्याउँदिनँ होला, सरी।',
          focus: ['schaff\'s', 'leider nicht'],
        },
        {
          id: 'd3-3',
          speaker: 'jonas',
          de: 'Alles gut, gar kein Problem! Bist du nach der Woche ziemlich platt?',
          en: 'All good, zero problem! Are you pretty wiped after this week?',
          ne: 'केही छैन, ठिक छ! यो हप्ता अलि धेरै थाक्यौ कि के हो?',
          focus: ['platt'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Ja, mein sozialer Akku ist leer — ich klink mich mal aus.',
          en: 'Yeah, my social battery is empty — I\'m unplugging for a bit.',
          ne: 'अँ, आज मान्छेसँग भेटघाट गर्ने इनर्जी नै सकियो — अलि आराम गर्छु।',
          focus: ['sozialer Akku', 'klink mich'],
        },
        {
          id: 'd3-5',
          speaker: 'jonas',
          de: 'Total fair, ruh dich aus! Sonst alles gut bei dir?',
          en: 'Totally fair, get some rest! Everything else good with you?',
          ne: 'एकदम ठिक छ, मजाले आराम गर! अरू सबै ठिक छ नि?',
          focus: ['ruh dich aus'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Fast! Ich wollt kurz was ansprechen, bevor es zwischen uns steht.',
          en: 'Almost! I wanted to mention something briefly before it sits between us.',
          ne: 'लगभग ठिकै छ! हाम्रो बीचमा कुरा नबसोस् भनेर एउटा सानो कुरा अहिल्यै भनिहालूँ।',
          focus: ['kurz was', 'ansprechen'],
        },
        {
          id: 'd3-7',
          speaker: 'jonas',
          de: 'Danke, dass du\'s direkt sagst! Klar, schieß einfach los.',
          en: 'Thanks for bringing it up directly! Sure, go right ahead.',
          ne: 'सीधै भनेकोमा धन्यवाद! ल, धक नमानी भन न।',
          focus: ['schieß einfach los'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-43-p-1',
      de: 'Ich bin ehrlich gesagt ein bisschen hin- und hergerissen.',
      spoken: 'Bin grad echt hin- und hergerissen.',
      register: 'informal',
      en: 'Honestly, I\'m a bit torn right now.',
      ne: 'साँच्चै भन्नुपर्दा म अहिले अलि दोधारमा छु।',
      note: {
        en: 'Great phrase for mixed adult emotions instead of just "gut" or "gestresst".',
        ne: 'केवल "ठिक" वा "तनाव" मात्र नभनी मनको दोधार देखाउने स्वाभाविक वाक्य।',
      },
    },
    {
      id: 'sf-43-p-2',
      de: 'Mein sozialer Akku ist nach der Woche echt leer — ich klink mich aus.',
      spoken: 'Mein sozialer Akku ist heut bei null.',
      register: 'informal',
      en: 'My social battery is completely drained after this week — I\'m bowing out.',
      ne: 'यो हप्तापछि मेरो भेटघाट गर्ने इनर्जी सकियो — म आज आराम गर्छु।',
      note: {
        en: 'Super common among 20–35-year-olds in Germany — warm and immediately respected.',
        ne: 'जर्मनीका युवाहरूबीच निकै चलनचल्तीमा रहेको र सबैले सम्मान गर्ने वाक्य।',
      },
    },
    {
      id: 'sf-43-p-3',
      de: 'Hast du grad überhaupt den Kopf dafür, dass ich mich kurz auskotze?',
      register: 'informal',
      en: 'Do you even have the mental space right now for me to vent a bit?',
      ne: 'अहिले मेरो मनको दिक्दारी सुन्ने फुर्सद र मुड छ तिमीसँग?',
      note: {
        en: 'Asking permission before venting protects close friendships.',
        ne: 'मन पोख्नुअघि साथीको मानसिक अवस्था सोध्नु परिपक्व मित्रता हो।',
      },
    },
    {
      id: 'sf-43-p-4',
      de: 'Willst du das nur loswerden oder soll ich mit dir nach einer Lösung suchen?',
      spoken: 'Willst du\'s nur loswerden oder soll ich mitüberlegen?',
      register: 'informal',
      en: 'Do you just want to get it out, or should I help think of a solution?',
      ne: 'खाली मन हलुका पार्न सुनाउने हो कि सँगै समाधान खोजौँ?',
      note: {
        en: 'Prevents giving unwanted advice when a friend just needs a listening ear.',
        ne: 'साथीलाई खाली सुन्ने मान्छे चाहिएको बेला अनावश्यक सल्लाह दिनबाट जोगाउँछ।',
      },
    },
    {
      id: 'sf-43-p-5',
      de: 'Boah, das ist einfach nur blöd — kein Wunder, dass dich das fertigmacht.',
      register: 'informal',
      en: 'Ugh, that just plain sucks — no wonder it\'s draining you.',
      ne: 'ओहो, त्यो त साँच्चै नराम्रो भयो — तिमी थाक्नु स्वाभाविक नै हो।',
      note: {
        en: 'Real validation beats silver-lining "Wenigstens..." every time.',
        ne: '"कम्तीमा..." भनेर टार्नुभन्दा साँचो बुझाइ देखाउनु धेरै राम्रो हुन्छ।',
      },
    },
    {
      id: 'sf-43-p-6',
      de: 'Lieb, dass du fragst, aber ich schaff\'s dieses Wochenende leider nicht.',
      spoken: 'Schaff ich diesmal leider nicht.',
      register: 'informal',
      en: 'Sweet of you to ask, but I unfortunately can\'t manage it this weekend.',
      ne: 'सोधेकोमा धन्यवाद, तर यो विकएन्ड म भ्याउँदिनँ, सरी।',
      note: {
        en: 'A clean, warm no needs zero fake excuses.',
        ne: 'न्यानो र स्पष्ट "नाइँ" भन्न झुटो बहाना बनाइरहनु पर्दैन।',
      },
    },
    {
      id: 'sf-43-p-7',
      de: 'Da mag ich grad nicht drüber reden — aber danke fürs Nachfragen.',
      register: 'informal',
      en: 'I don\'t really feel like talking about that right now — thanks for asking though.',
      ne: 'त्यसबारे अहिले कुरा गर्न मन छैन — सोधेकोमा धन्यवाद है।',
      note: {
        en: 'Calm boundary for sensitive or personal questions.',
        ne: 'संवेदनशील वा निजी प्रश्नमा शान्त तर स्पष्ट सीमा राख्ने तरिका।',
      },
    },
    {
      id: 'sf-43-p-8',
      de: 'Haha, da halt ich mich lieber noch ein bisschen bedeckt!',
      register: 'informal',
      en: 'Haha, I\'m keeping that a bit under wraps for now!',
      ne: 'हाहा, त्यसबारे अहिले अलि गोप्य नै राखूँ होला!',
      note: {
        en: 'Playful, zero-awkwardness deflection for dating or nosy questions.',
        ne: 'डेटिङ वा अलि निजी प्रश्न हाँसेरै टार्ने सहज शैली।',
      },
    },
    {
      id: 'sf-43-p-9',
      de: 'Ich wollt kurz was ansprechen, bevor es zwischen uns steht.',
      register: 'informal',
      en: 'I wanted to bring something up briefly before it sits between us.',
      ne: 'हाम्रो बीचमा खटपट नबसोस् भनेर एउटा सानो कुरा अहिल्यै राख्न खोजेकी।',
      note: {
        en: 'Gold-standard opener for clearing the air without blame.',
        ne: 'दोष नलगाई मनको गाँठो फुकाउने सबैभन्दा राम्रो सुरुवात।',
      },
    },
    {
      id: 'sf-43-p-10',
      de: 'Ich bin gleichzeitig total erleichtert und irgendwie ein bisschen wehmütig.',
      register: 'informal',
      en: 'I\'m super relieved and somehow a bit wistful at the same time.',
      ne: 'मलाई एकैचोटि एकदम ढुक्क पनि लागेको छ र अलि नरमाइलो पनि।',
      note: {
        en: 'Names two opposite emotions side by side effortlessly.',
        ne: 'दुई फरक भावना एकैपटक स्पष्टसँग व्यक्त गर्ने तरिका।',
      },
    },
    {
      id: 'sf-43-p-11',
      de: 'Mein Bauchgefühl sagt mir, dass ich grad eine Pause brauche.',
      register: 'neutral',
      en: 'My gut tells me I need a break right now.',
      ne: 'मेरो भित्री मनले अहिले अलिकति आराम चाहियो भनिरहेको छ।',
      note: {
        en: 'Trusting your "Bauchgefühl" is widely respected in Germany.',
        ne: 'आफ्नो "Bauchgefühl" (भित्री अनुभूति) सुन्ने कुरालाई जर्मनीमा सम्मान गरिन्छ।',
      },
    },
    {
      id: 'sf-43-p-12',
      de: 'Uff, das tut mir echt leid — klingt mega anstrengend!',
      register: 'informal',
      en: 'Oof, I\'m really sorry — that sounds super exhausting!',
      ne: 'ओहो, सुनेर नरमाइलो लाग्यो — साँच्चै थाक्ने खालको रहेछ!',
      note: {
        en: 'Warm, grounded reaction that lets a friend exhale.',
        ne: 'साथीलाई साँच्चै बुझिएको महसुस गराउने न्यानो जवाफ।',
      },
    },
  ],

  theory: [
    {
      kind: 'watch',
      title: {
        en: 'Skip "Wenigstens..." — offer real validation first',
        ne: '"कम्तीमा..." नथप्नुहोस् — पहिले साँचो बुझाइ देखाउनुहोस्',
      },
      body: {
        en: 'When someone vents, jumping straight to "Wenigstens hast du was gelernt" (toxic positivity) makes them feel dismissed. Name how frustrating it is first, then ask if they want solutions.',
        ne: 'कोही दुःखी भएर कुरा सुनाउँदा तुरुन्तै "कम्तीमा अनुभव त भयो नि" भन्दा उनीहरूलाई आफ्नो दुःख नबुझेजस्तो लाग्छ। पहिले त्यो अवस्था गाह्रो छ भनेर स्विकार्नुहोस्, अनि मात्र उपाय सोध्नुहोस्।',
      },
      examples: [
        {
          de: 'Boah, das ist echt blöd — kein Wunder, dass du fertig bist.',
          en: 'Ugh, that really sucks — no wonder you\'re wiped out.',
          ne: 'ओहो, त्यो त साह्रै नराम्रो भयो — तिमी थाक्नु स्वाभाविक हो।',
        },
        {
          de: 'Willst du\'s nur loswerden oder soll ich mitüberlegen?',
          en: 'Just want to vent, or should I help brainstorm?',
          ne: 'खाली मन हलुका पार्ने कि सँगै उपाय सोचौँ?',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Saying "no" without a 5-minute excuse (नाइँ भन्ने कला)',
        ne: 'लामो बहाना नबनाई मिठो तरिकाले "नाइँ" भन्ने कला',
      },
      body: {
        en: 'In Kathmandu, turning down a friend often feels harsh unless you invent a big reason. In Germany, a short, warm boundary ("Lieb, dass du fragst, aber mein Wochenende ist voll") actually builds MORE trust than a fake excuse.',
        ne: 'काठमाडौँमा साथीलाई सीधै नाइँ भन्न अलि अप्ठ्यारो लाग्छ र हामी लामो कारण दिन्छौँ। तर जर्मनीमा न्यानो र छोटो सीमा ("सोधेकोमा धन्यवाद, तर यो विकएन्ड भ्याउँदिनँ") ले झुटो बहानाभन्दा बढी विश्वास बढाउँछ।',
      },
      examples: [
        {
          de: 'Lieb, dass du fragst, aber ich schaff\'s diesmal leider nicht.',
          en: 'Sweet of you to ask, but I can\'t make it this time.',
          ne: 'सोधेकोमा खुसी लाग्यो, तर यसपालि म भ्याउँदिनँ, सरी।',
        },
        {
          de: 'Mein sozialer Akku ist leer — nächstes Mal total gern!',
          en: 'My social battery is empty — next time for sure!',
          ne: 'अहिले मेरो इनर्जी सकियो — अर्कोपटक पक्का आउँछु है!',
        },
      ],
    },
    {
      kind: 'say',
      title: {
        en: 'Clearing the air before small stings grow',
        ne: 'सानो मनमुटाव बढ्नुअघि नै शान्तसँग कुरा राख्ने',
      },
      body: {
        en: 'Germans appreciate direct, calm repair. Open with "Ich wollt kurz was ansprechen, bevor es zwischen uns steht" and speak from "Ich-Botschaften" (how it landed on you) rather than accusations.',
        ne: 'जर्मनहरू मनको कुरा शान्त र सिधै राखेको मन पराउँछन्। "हाम्रो बीचमा कुरा नबसोस् भनेर अहिल्यै भनूँ" बाट सुरु गर्नुहोस् र आरोप नलगाई आफूलाई कस्तो लाग्यो भनेर बताउनुहोस्।',
      },
      examples: [
        {
          de: 'Hey, ich wollt kurz was ansprechen, bevor es zwischen uns steht.',
          en: 'Hey, I wanted to mention something before it sits between us.',
          ne: 'हे, हाम्रो बीचमा खटपट नबसोस् भनेर एउटा सानो कुरा भन्न खोजेकी।',
        },
        {
          de: 'Gestern kam das bei mir ein bisschen scharf an — war sicher nicht so gemeint.',
          en: 'Yesterday that landed a bit sharp on me — sure you didn\'t mean it that way.',
          ne: 'हिजोको त्यो कुरा मलाई अलि बिझ्यो — तिमीले नराम्रो सोचेर भनेको त होइनौ होला।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Wenigstens hast du daraus etwas gelernt.',
      spoken: 'Uff, das tut mir echt leid — klingt mega anstrengend!',
      note: {
        en: 'Skip "Wenigstens..." silver-lining lines when a friend just needs to feel heard.',
        ne: 'साथीलाई सुन्ने मान्छे चाहिएको बेला "कम्तीमा..." भनेर सान्त्वना दिन नहतारिनुहोस्।',
      },
    },
    {
      textbook: 'Ich möchte diese Frage aus privaten Gründen nicht beantworten.',
      spoken: 'Haha, da halt ich mich lieber noch bedeckt — erzähl mal von dir!',
      note: {
        en: 'A warm, smiling deflection leaves zero awkwardness.',
        ne: 'मुस्कुराउँदै कुरा मोड्दा कत्ति पनि अप्ठ्यारो वातावरण बन्दैन।',
      },
    },
    {
      textbook: 'Tut mir leid, ich kann nicht helfen — ich glaube, ich kriege gerade Migräne.',
      spoken: 'Ich würd gern helfen, aber mein Wochenende ist komplett voll — tut mir leid!',
      note: {
        en: 'An honest, warm boundary without a fictional excuse builds real adult trust.',
        ne: 'झुटो बहानाबिनाको इमानदार र स्पष्ट सीमाले सम्बन्ध झन् बलियो बनाउँछ।',
      },
    },
    {
      textbook: 'Ich bin heute Abend zu müde für soziale Aktivitäten.',
      spoken: 'Mein sozialer Akku ist heut komplett leer — ich klink mich mal aus!',
      note: {
        en: 'Playful modern phrasing every peer in Germany immediately understands.',
        ne: 'जर्मनीका सबै युवाले तुरुन्तै बुझ्ने र सम्मान गर्ने आधुनिक बोलचाल।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-43-v-1',
      de: 'Akku',
      article: 'der',
      plural: 'die Akkus',
      pos: 'noun',
      en: 'battery (also "sozialer Akku")',
      ne: 'ब्याट्री / मानसिक इनर्जी',
      example: {
        de: 'Nach drei Treffen ist mein sozialer Akku leer.',
        en: 'After three meetups, my social battery is drained.',
        ne: 'तीनवटा भेटघाटपछि मेरो सामाजिक इनर्जी सकियो।',
      },
    },
    {
      id: 'sf-43-v-2',
      de: 'Grenze',
      article: 'die',
      plural: 'die Grenzen',
      pos: 'noun',
      en: 'boundary / limit',
      ne: 'सीमा',
      example: {
        de: 'Klare Grenzen tun jeder Freundschaft gut.',
        en: 'Clear boundaries are healthy for every friendship.',
        ne: 'स्पष्ट सीमाले हरेक मित्रतालाई स्वस्थ राख्छ।',
      },
    },
    {
      id: 'sf-43-v-3',
      de: 'Bauchgefühl',
      article: 'das',
      plural: 'die Bauchgefühle',
      pos: 'noun',
      en: 'gut feeling / intuition',
      ne: 'भित्री अनुभूति / मनको आवाज',
      example: {
        de: 'Mein Bauchgefühl lag bisher fast immer richtig.',
        en: 'My gut feeling has almost always been right so far.',
        ne: 'मेरो भित्री अनुभूति अहिलेसम्म लगभग सधैं सही ठहरिएको छ।',
      },
    },
    {
      id: 'sf-43-v-4',
      de: 'Erleichterung',
      article: 'die',
      plural: 'die Erleichterungen',
      pos: 'noun',
      en: 'relief',
      ne: 'राहत / ढुक्कपन',
      example: {
        de: 'Nach dem Gespräch spürte ich eine riesige Erleichterung.',
        en: 'After the talk I felt huge relief.',
        ne: 'कुराकानीपछि मलाई निकै हलुका र ढुक्क महसुस भयो।',
      },
    },
    {
      id: 'sf-43-v-5',
      de: 'Enttäuschung',
      article: 'die',
      plural: 'die Enttäuschungen',
      pos: 'noun',
      en: 'disappointment',
      ne: 'निराशा / खल्लोपन',
      example: {
        de: 'Manchmal darf man eine Enttäuschung einfach kurz aushalten.',
        en: 'Sometimes it\'s okay to just sit with a disappointment for a moment.',
        ne: 'कहिलेकाहीँ निराशालाई लुकाउनुभन्दा एकछिन सहजै स्विकार्नु राम्रो हुन्छ।',
      },
    },
    {
      id: 'sf-43-v-6',
      de: 'Wehmut',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'wistfulness / bittersweet nostalgia',
      ne: 'मिठो नरमाइलो / पुरानो सम्झनाको भाव',
      example: {
        de: 'Beim Abschied schwingt immer ein bisschen Wehmut mit.',
        en: 'There\'s always a touch of wistfulness in a goodbye.',
        ne: 'बिदाइको बेला मनमा सधैं अलिअलि मिठो नरमाइलो लाग्छ।',
      },
    },
    {
      id: 'sf-43-v-7',
      de: 'Kopf',
      article: 'der',
      plural: 'die Köpfe',
      pos: 'noun',
      en: 'head / mental space (in "Kopf dafür haben")',
      ne: 'टाउको / मानसिक फुर्सद',
      example: {
        de: 'Hast du heute Abend überhaupt den Kopf für das Thema?',
        en: 'Do you even have the headspace for that topic tonight?',
        ne: 'आज बेलुका त्यो कुरा सोच्ने फुर्सद र मुड छ तिम्रो?',
      },
    },
    {
      id: 'sf-43-v-8',
      de: 'hin- und hergerissen',
      pos: 'adj',
      en: 'torn / conflicted',
      ne: 'दोधारमा परेको',
      example: {
        de: 'Bei dem Angebot war ich tagelang hin- und hergerissen.',
        en: 'I was torn for days about that offer.',
        ne: 'त्यो प्रस्तावबारे म दिनौँसम्म दोधारमा परेँ।',
      },
    },
    {
      id: 'sf-43-v-9',
      de: 'überfordert',
      pos: 'adj',
      en: 'overwhelmed',
      ne: 'धेरै बोझले आत्तिएको',
      example: {
        de: 'Mit drei Abgaben auf einmal fühle ich mich leicht überfordert.',
        en: 'With three deadlines at once, I feel a bit overwhelmed.',
        ne: 'एकैचोटि तीनवटा काम पर्दा म अलि आत्तिएकी छु।',
      },
    },
    {
      id: 'sf-43-v-10',
      de: 'sich auskotzen',
      pos: 'verb',
      en: 'to vent (casual, warm peer German)',
      ne: 'मनको दिक्दारी पोख्नु (साथीबीचको बोलचाल)',
      example: {
        de: 'Manchmal tut es gut, sich bei einer Freundin kurz auszukotzen.',
        en: 'Sometimes it feels great to vent briefly to a friend.',
        ne: 'कहिलेकाहीँ मिल्ने साथीसँग मनको दिक्दारी पोख्दा साह्रै हलुका हुन्छ।',
      },
    },
    {
      id: 'sf-43-v-11',
      de: 'loswerden',
      pos: 'verb',
      en: 'to get off one\'s chest / get rid of',
      ne: 'मनबाट हटाउनु / सुनाएर हलुका हुनु',
      example: {
        de: 'Danke fürs Zuhören, das musste ich einfach mal loswerden.',
        en: 'Thanks for listening, I just had to get that off my chest.',
        ne: 'सुनिदिएकोमा धन्यवाद, यो कुरा मलाई जसरी नि सुनाउनु थियो।',
      },
    },
    {
      id: 'sf-43-v-12',
      de: 'sich ausklinken',
      pos: 'verb',
      en: 'to bow out / unplug for a bit',
      ne: 'एकछिन छुट्टिएर आराम गर्नु',
      example: {
        de: 'Ich klink mich heute Abend mal aus und lese einfach.',
        en: 'I\'m going to unplug tonight and just read.',
        ne: 'म आज बेलुका बाहिर नगई घरमै आराम गरेर किताब पढ्छु।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Lena asks if you have headspace for her to vent. Say yes and check whether she wants listening or advice.',
        ne: 'लेनाले मनको कुरा पोख्ने समय छ कि भनेर सोध्छिन्। हुन्छ भन्दै खाली सुन्ने कि उपाय खोज्ने भनेर सोध्नुहोस्।',
      },
      cue: { de: 'Hey, hast du grad kurz den Kopf dafür, dass ich mich auskotze?', speaker: 'lena' },
      model: { de: 'Klar! Willst du\'s nur loswerden oder soll ich mitüberlegen?', speaker: 'lakshmi' },
      explain: {
        en: 'Asking "listening or solutions?" makes you an extraordinary friend in any language.',
        ne: '"सुन्ने कि उपाय खोज्ने?" भनेर सोध्दा साथीलाई साँच्चै साथ पाएको महसुस हुन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah tells you her week fell apart. Validate her warmly without saying "Wenigstens...".',
        ne: 'हान्नाले आफ्नो हप्ता पूरै बिग्रियो भन्छिन्। "कम्तीमा..." नभनी साँचो बुझाइ देखाउनुहोस्।',
      },
      cue: { de: 'Erst streikt die Bahn, und dann ist mein Referat verschoben worden!', speaker: 'hannah' },
      model: { de: 'Boah, das ist echt blöd — kein Wunder, dass dich das fertigmacht.', speaker: 'lakshmi' },
      explain: {
        en: 'Naming the frustration directly feels way warmer than forced silver linings.',
        ne: 'दुःख र झन्झटलाई सिधै स्विकार्दा खोक्रो सान्त्वनाभन्दा धेरै न्यानो सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas invites you to a loud party tonight, but your social battery is drained. Decline warmly without a fake excuse.',
        ne: 'जोनासले आज बेलुका पार्टीमा बोलाउँछन्, तर तिम्रो सामाजिक इनर्जी सकिएको छ। बहाना नबनाई मिठोसँग नाइँ भन्नुहोस्।',
      },
      cue: { de: 'Kommst du heut Abend noch mit auf die WG-Party?', speaker: 'jonas' },
      model: { de: 'Lieb, dass du fragst — mein sozialer Akku ist leer, ich klink mich aus.', speaker: 'lakshmi' },
      explain: {
        en: '"Sozialer Akku ist leer" is honest, modern, and keeps zero guilt in the air.',
        ne: 'आफ्नो इनर्जी सकिएको कुरा इमानदारीसाथ राख्दा कत्ति पनि नराम्रो मान्नुपर्दैन।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'A classmate asks a slightly nosy question about your dating life. Deflect lightly with a smile.',
        ne: 'साथीले तिम्रो डेटिङबारे अलि निजी प्रश्न सोध्छिन्। हाँस्दै सहज तरिकाले विषय मोड्नुहोस्।',
      },
      cue: { de: 'Na, erzähl schon — läuft da jetzt was zwischen euch beiden?', speaker: 'hannah' },
      model: { de: 'Haha, da halt ich mich lieber noch bedeckt — erzähl mal von dir!', speaker: 'lakshmi' },
      explain: {
        en: 'Smiling + bouncing the spotlight back ends nosy questions painlessly.',
        ne: 'मुस्कुराएर प्रश्न उतै फर्काउँदा वातावरण कत्ति पनि खल्लो हुँदैन।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Tobias made a quick remark yesterday that stung a little. Open a calm air-clearing chat.',
        ne: 'तोबियासको हिजोको एउटा कुरा अलि बिझ्यो। मनमा नराखी शान्तसँग कुरा सुरु गर्नुहोस्।',
      },
      cue: { de: 'Hey Lakshmi, alles klar bei dir? Du wirkst heute etwas ruhig.', speaker: 'tobias' },
      model: { de: 'Hey Tobias, ich wollt kurz was von gestern ansprechen, bevor es zwischen uns steht.', speaker: 'lakshmi' },
      explain: {
        en: 'Naming your goal ("bevor es zwischen uns steht") signals care, not conflict.',
        ne: 'सम्बन्ध जोगाउन कुरा उठाएको देखाउँदा उताको मान्छे पनि शान्तसँग सुन्छ।',
      },
    },
  ],

  mission: {
    en: 'Say two warm boundaries aloud today: "Lieb, dass du fragst, aber ich schaff\'s diesmal leider nicht" and "Willst du\'s nur loswerden oder soll ich mitüberlegen?"',
    ne: 'आजै मुखले दुईवटा स्पष्ट र मिठा सीमा अभ्यास गर्नुहोस्: "Lieb, dass du fragst, aber ich schaff\'s diesmal leider nicht" र "Willst du\'s nur loswerden oder soll ich mitüberlegen?"',
  },
};
