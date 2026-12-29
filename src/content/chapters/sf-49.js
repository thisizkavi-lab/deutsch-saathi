// Part V · Chapter 49 — Zwischen den Zeilen, trockener Humor & Redewendungen
export default {
  id: 'sf-49',
  level: 'V',
  unit: 'echtes-deutsch',
  status: 'ready',
  scene: 'opinion-table-chat',
  title: {
    de: 'Zwischen den Zeilen, trockener Humor & Redewendungen',
    en: 'Reading Between the Lines, Dry Humor & Living Idioms',
    ne: 'भित्री अर्थ, हल्का ठट्टा र चलनचल्तीका भनाइ',
  },

  canDo: [
    {
      en: 'Decode German understatement and soft no\'s like Nicht schlecht!, Kann man machen, and Mal schauen.',
      ne: 'Nicht schlecht!, Kann man machen र Mal schauen जस्ता वाक्यांशको वास्तविक भित्री अर्थ चिन्न सक्छु।',
    },
    {
      en: 'Spot and enjoy bone-dry deadpan German humor when everyday little things go sideways.',
      ne: 'सानातिना कुरा बिग्रिँदा जर्मनहरूले गर्ने चिसो र सीधा ठट्टा बुझेर रमाउन सक्छु।',
    },
    {
      en: 'Use living idioms real 20-somethings actually say, like auf dem Schlauch stehen and Schwein gehabt.',
      ne: 'auf dem Schlauch stehen र Schwein gehabt जस्ता आजकल बोलिने रमाइला भनाइ सहजै प्रयोग गर्न सक्छु।',
    },
  ],

  situation: {
    en: 'Over coffee with Lena, ducking out of a Köln downpour with Jonas after missing the tram, and chatting with Hannah before an interview, Lakshmi learns to hear what\'s really meant behind understated German comments, laugh along with dry deadpan humor, and drop living idioms naturally.',
    ne: 'लेनासँग कफी पिउँदा, ट्राम छुटेपछि जोनाससँग कोलोनको झरीमा ओत लाग्दा र हान्नासँग गफिँदा लक्ष्मीले जर्मन बोलचालको भित्री अर्थ चिन्न, चिसो पाराको ठट्टामा हाँस्न र जीवन्त बोलचालका भनाइ मिलाएर प्रयोग गर्न सिक्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Reading between the lines: "Nicht schlecht!" & "Mal schauen"',
        ne: 'भित्री अर्थ बुझ्ने र गोलमटोल जवाफ चिन्ने',
      },
      setting: {
        en: 'Afternoon coffee with Lena — decoding German understatement and vague invites ("du").',
        ne: 'दिउँसो लेनासँग कफी खाँदै — जर्मन भित्री अर्थ र गोलमटोल निम्तो बुझ्दै ("du")।',
      },
      register: 'informal',
      scene: 'opinion-table-chat',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lakshmi',
          de: 'Lena, dein Bruder meinte gestern zu meinem Curry nur „Nicht schlecht!“. War\'s okay?',
          en: 'Lena, your brother only said "Not bad!" about my curry yesterday. Was it okay?',
          ne: 'लेना, तिम्रो दाइले हिजो मेरो करी खाएर "Nicht schlecht!" मात्र भने। ठिकै मात्र भाथ्यो र?',
          focus: ['Nicht schlecht!'],
        },
        {
          id: 'd1-2',
          speaker: 'lena',
          de: 'Haha, im Norden ist „Nicht schlecht!“ höchstes Lob — das muss man heraushören!',
          en: 'Haha, up north "Not bad!" is the highest praise — you\'ve gotta hear it between the lines!',
          ne: 'हाहा, उत्तर जर्मनीमा "Nicht schlecht!" त सबैभन्दा ठुलो प्रशंसा हो! भित्री भाव सुन्नुपर्छ।',
          focus: ['heraushören'],
        },
        {
          id: 'd1-3',
          speaker: 'lakshmi',
          de: 'Echt jetzt? Und was schwingt bei „Ja, kann man machen“ meistens mit?',
          en: 'For real? And what\'s usually hiding underneath "Yeah, you can do that"?',
          ne: 'साँच्चै हो? अनि "Ja, kann man machen" भन्दा भित्र के अर्थ लुकेको हुन्छ नि?',
          focus: ['kann man machen'],
        },
        {
          id: 'd1-4',
          speaker: 'lena',
          de: 'Das ist die höfliche Version von „na ja, eher mittelmäßig“ — ganz klarer Unterton!',
          en: 'That\'s the polite version of "eh, kinda average" — super clear undertone!',
          ne: 'त्यो चाहिँ "खै, त्यति खास लागेन" भन्ने शिष्ट तरिका हो — प्रस्ट भित्री स्वर हुन्छ!',
          focus: ['Unterton'],
        },
        {
          id: 'd1-5',
          speaker: 'lakshmi',
          de: 'Ein Bekannter schrieb „Schauen wir mal“ wegen Kaffee — heißt das eher nein?',
          en: 'And an acquaintance texted "Let\'s see" about grabbing coffee — probably a no?',
          ne: 'अनि एक चिनजानको मान्छेले कफीको कुरामा "Schauen wir mal" लेखे — सायद हुँदैन भन्न खोजेको?',
          focus: ['Schauen wir mal'],
        },
        {
          id: 'd1-6',
          speaker: 'lena',
          de: 'Meistens ja! Schlag einmal locker einen Tag vor — wenn nichts kommt, lass es.',
          spoken: 'Meistens ja — schlag einmal locker was vor, sonst einfach abhaken.',
          en: 'Usually yes! Suggest one concrete day lightly — if nothing comes back, let it go.',
          ne: 'प्रायः त्यस्तै हो! एकपटक सहजै ठोस दिन सोधेर हेर, उताबाट केही आएन भने छोडिदेऊ।',
          focus: ['locker'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Dry deadpan humor & living idioms in the rain',
        ne: 'जर्मन शैलीको ठट्टा र रमाइला बोलचालका भनाइ',
      },
      setting: {
        en: 'Missing the Köln tram by two seconds in pouring rain with Jonas — casual "du".',
        ne: 'दर्केको पानीमा २ सेकेन्डले ट्राम छुटेपछि जोनाससँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'apology-spill',
      lines: [
        {
          id: 'd2-1',
          speaker: 'jonas',
          de: 'Bahn weg, Regen, Kaffee leer — läuft ja wieder perfekt bei mir heute!',
          en: 'Tram gone, rain pouring, coffee empty — everything\'s just going flawlessly for me today!',
          ne: 'ट्राम छुट्यो, पानी पर्यो, कफी नि सकियो — आज त मेरो दिन गजबै चलिराछ!',
          focus: ['läuft ja wieder perfekt'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Haha, super trocken! Aber hey, wir haben Schwein gehabt: Da drüben ist ein Vordach.',
          spoken: 'Haha, herrlich trocken! Immerhin Schwein gehabt — da ist ein Vordach.',
          en: 'Haha, super deadpan! Still, we totally lucked out: there\'s shelter right over there.',
          ne: 'हाहा, कस्तो सीधा ठट्टा! तर ल, हाम्रो भाग्य बलियो रहेछ: उता ओत लाग्ने छानो छ।',
          focus: ['trocken', 'Schwein gehabt'],
        },
        {
          id: 'd2-3',
          speaker: 'jonas',
          de: 'Diese ewigen Baustellen gehen mir echt auf den Keks. Ich hab null Bock heut.',
          en: 'These endless roadworks are really getting on my nerves. I\'m totally not feeling today.',
          ne: 'यी कहिल्यै नसकिने बाटो मर्मतले मलाई हैरान पारिसके। आज त कत्ति जाँगर छैन।',
          focus: ['auf den Keks', 'null Bock'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Warte, „auf den Keks“? Ich steh da grad echt komplett auf dem Schlauch!',
          en: 'Wait, "on the cookie"? I\'m totally drawing a blank on that one right now!',
          ne: 'पख त, "auf den Keks" रे? अहिले त म पूरै अलमलमा परेँ!',
          focus: ['auf dem Schlauch'],
        },
        {
          id: 'd2-5',
          speaker: 'jonas',
          de: '„Auf den Keks gehen“ heißt einfach „richtig nerven“. Klassische Redewendung im Alltag!',
          en: '"Going on someone\'s cookie" simply means "really annoying them". Classic everyday expression!',
          ne: '"Auf den Keks gehen" को सिधा अर्थ "बेस्सरी दिक्क पार्नु" हो। दैनिक बोलचालको चर्चित भनाइ!',
          focus: ['Redewendung'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Ah, jetzt macht\'s klick! Und bei dem Wetter braucht man definitiv trockenen Humor.',
          en: 'Ah, now it clicks! And in weather like this you definitely need dry humor.',
          ne: 'ए, अब छर्लङ्ग बुझेँ! अनि यस्तो मौसममा त पक्कै हल्का ठट्टा नै चाहिन्छ।',
          focus: ['trockenen Humor'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Everyday encouragement & idioms with Hannah',
        ne: 'हान्नासँग शुभकामना र चलनचल्तीका रमाइला भनाइ',
      },
      setting: {
        en: 'Before Lakshmi\'s big agency interview — warm peer chat with Hannah ("du").',
        ne: 'लक्ष्मीको एजेन्सी इन्टरभ्यूअघि — मिल्ने साथी हान्नासँग न्यानो "du" गफ।',
      },
      register: 'informal',
      scene: 'compliment-smile',
      lines: [
        {
          id: 'd3-1',
          speaker: 'hannah',
          de: 'Morgen ist dein Gespräch bei der Agentur, oder? Ich drück dir beide Daumen!',
          en: 'Your interview at the agency is tomorrow, right? Keeping both thumbs pressed for you!',
          ne: 'भोलि तिम्रो एजेन्सीमा भेटघाट छ हैन? तिमीलाई मेरो पूरै शुभकामना छ है!',
          focus: ['drück dir beide Daumen'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Danke, Hannah! Im Moment ist noch alles in Butter — ich bin recht entspannt.',
          en: 'Thanks, Hannah! Right now everything\'s smooth sailing — I\'m pretty relaxed.',
          ne: 'धन्यवाद, हान्ना! अहिलेसम्म त सब ठिकठाक छ — म राम्रै ढुक्क छु।',
          focus: ['alles in Butter'],
        },
        {
          id: 'd3-3',
          speaker: 'hannah',
          de: 'Das ist ja leicht untertrieben — du hast dich die ganze Woche top vorbereitet!',
          en: 'That\'s a slight understatement — you\'ve prepared like a pro all week!',
          ne: 'अलि कमै भन्यौ — तिमीले हप्ताभरि कस्तो गजब तयारी गरेकी छौ!',
          focus: ['untertrieben'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Na gut, erwischt! Hoffentlich bleib ich bei den Fachfragen morgen locker.',
          en: 'Alright, caught me! Hopefully I\'ll stay cool during the technical questions tomorrow.',
          ne: 'ल, समातियौ! भोलि कामसम्बन्धी प्रश्न आउँदा पनि यस्तै शान्त रहन पाऊँ।',
          focus: ['erwischt'],
        },
        {
          id: 'd3-5',
          speaker: 'hannah',
          de: 'Falls es mal hakt, einfach lächeln — ein bisschen Humor rettet fast jede Situation.',
          en: 'If it ever gets tricky, just smile — a little humor saves almost any moment.',
          ne: 'कतै अड्कियो भने हल्का मुस्कुराइदेऊ — अलि रमाइलो भावले लगभग हरेक अवस्था सम्हाल्छ।',
          focus: ['Humor'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Damit triffst du den Nagel auf den Kopf! Ich schreib dir direkt danach.',
          en: 'You hit the nail right on the head there! I\'ll text you right afterward.',
          ne: 'तिमीले ठ्याक्कै चुरो कुरा समात्यौ! सकिनेबित्तिकै म तिमीलाई मेसेज गरिहाल्छु।',
          focus: ['den Nagel auf den Kopf'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-49-p-1',
      de: 'Nicht schlecht!',
      spoken: 'Kann man echt essen!',
      register: 'informal',
      en: 'Not bad at all! (genuine high praise in German understatement)',
      ne: 'नराम्रो छैन! (जर्मनीमा यसको अर्थ: एकदम राम्रो!)',
      note: {
        en: 'Especially in Northern and Southern Germany, "Nicht schlecht!" means someone is genuinely impressed.',
        ne: 'विशेषगरी उत्तर र दक्षिण जर्मनीमा "Nicht schlecht!" भन्नु साँचो ठूलो प्रशंसा हो।',
      },
    },
    {
      id: 'sf-49-p-2',
      de: 'Ja, kann man machen.',
      spoken: 'Na ja, kann man mal machen.',
      register: 'informal',
      en: 'Yeah, I guess you can do that. (polite "meh")',
      ne: 'अँ, ठिकै छ भनूँ न। (खासै मन नपर्दाको शिष्ट जवाफ)',
      note: {
        en: 'Listen for the flat tone — polite German for "not really my favorite".',
        ne: 'सुस्त स्वरमा आयो भने यसको अर्थ "खासै मन परेन" भन्ने बुझ्नुहोस्।',
      },
    },
    {
      id: 'sf-49-p-3',
      de: 'Schauen wir mal!',
      spoken: 'Mal schauen, ich meld mich!',
      register: 'neutral',
      en: 'Let\'s see! (often a polite, soft no)',
      ne: 'हेरौँला नि! (धेरैजसो नरम "नाइँ")',
      note: {
        en: 'Like "Wir melden uns", this can be a gentle brush-off. Suggest one concrete day once; if it stays vague, move on with zero stress.',
        ne: '"Wir melden uns" जस्तै यो पनि गोलमटोल जवाफ हुन सक्छ। एकचोटि ठोस दिन सोध्नुहोस्; तैपनि प्रस्ट नभए तनाव नलिई छोडिदिनुहोस्।',
      },
    },
    {
      id: 'sf-49-p-4',
      de: 'Zug weg, Regen, Kaffee leer — läuft bei mir heute!',
      spoken: 'Na super, läuft ja heute!',
      register: 'informal',
      en: 'Train gone, rain, empty coffee — things are going great for me today! (deadpan)',
      ne: 'रेल छुट्यो, पानी पर्यो, कफी सकियो — आज त बबालै चलिराछ! (उल्टो पाराको ठट्टा)',
      note: {
        en: 'Classic German dry deadpan: smiling through small daily disasters.',
        ne: 'दैनिक सानातिना गडबडीमा हाँस्दै उल्टो प्रशंसा गर्ने खास जर्मन ठट्टा।',
      },
    },
    {
      id: 'sf-49-p-5',
      de: 'Sorry, ich steh grad komplett auf dem Schlauch — wie meinst du das?',
      register: 'informal',
      en: 'Sorry, I\'m completely drawing a blank right now — what do you mean?',
      ne: 'सरी, म अहिले पूरै अलमलमा परेँ — भन्न खोजेको के हो?',
      note: {
        en: 'Literally "standing on the hose" (blocking the water of thought!) — super warm way to admit confusion.',
        ne: 'दिमागमा कुरा झट्ट नआउँदा वा नबुझ्दा हाँस्दै भन्न मिल्ने एकदम चल्तीको भनाइ।',
      },
    },
    {
      id: 'sf-49-p-6',
      de: 'Puh, da hast du echt Schwein gehabt!',
      register: 'informal',
      en: 'Whew, you seriously lucked out there!',
      ne: 'ओहो, तिम्रो त साँच्चै भाग्य बलियो रहेछ!',
      note: {
        en: 'Pigs are a traditional lucky charm in Germany — "Schwein gehabt" = lucky break!',
        ne: 'जर्मनीमा सुँगुरलाई सौभाग्यको प्रतीक मानिन्छ — "Schwein gehabt" भनेको गजब भाग्य चल्यो!',
      },
    },
    {
      id: 'sf-49-p-7',
      de: 'Das geht mir langsam echt auf den Keks.',
      register: 'informal',
      en: 'That\'s seriously starting to get on my nerves.',
      ne: 'यसले त मलाई बिस्तारै बेस्सरी दिक्क पार्न थाल्यो।',
      note: {
        en: 'Playful, clean everyday idiom ("on the cookie") for venting frustration.',
        ne: 'कुनै कुराले वाक्क पार्दा साथीहरूसँग रमाइलो पाराले भन्न मिल्ने भनाइ।',
      },
    },
    {
      id: 'sf-49-p-8',
      de: 'Ich drück dir die Daumen!',
      register: 'informal',
      en: 'I\'m keeping my fingers crossed for you!',
      ne: 'तिमीलाई मेरो धेरै शुभकामना छ!',
      note: {
        en: 'In Germany you press your thumbs (not cross your fingers!) to wish someone luck.',
        ne: 'जर्मनीमा कसैलाई शुभकामना दिँदा औँला होइन, बूढीऔँला थिचेर (Daumen drücken) भनिन्छ।',
      },
    },
    {
      id: 'sf-49-p-9',
      de: 'Keine Sorge, alles in Butter!',
      register: 'informal',
      en: 'No worries, everything\'s totally fine!',
      ne: 'चिन्ता नगर, सब एकदम ठिकठाक छ!',
      note: {
        en: 'Literally "everything in butter" — breezy reassurance that nothing went wrong.',
        ne: '"सब कुरा मजाले मिलेको छ" भन्न प्रयोग हुने रमाइलो बोलचालको भनाइ।',
      },
    },
    {
      id: 'sf-49-p-10',
      de: 'Ich hab heut echt null Bock.',
      register: 'informal',
      en: 'I seriously have zero motivation today.',
      ne: 'आज त मलाई कत्ति पनि जाँगर छैन।',
      note: {
        en: 'Super common among peers — just keep it out of formal Sie settings!',
        ne: 'साथीभाइमा धेरै चल्छ — तर औपचारिक Sie ठाउँमा चाहिँ नबोल्नुहोस्।',
      },
    },
    {
      id: 'sf-49-p-11',
      de: 'Damit triffst du den Nagel auf den Kopf!',
      register: 'informal',
      en: 'You hit the nail right on the head with that!',
      ne: 'तिमीले ठ्याक्कै चुरो कुरा समात्यौ!',
      note: {
        en: 'Works smoothly in friend chats — and in formal Sie: "Damit treffen Sie den Nagel auf den Kopf!"',
        ne: 'साथीको गफमा मजाले सुहाउँछ — अनि औपचारिक Sie मा: "Damit treffen Sie den Nagel auf den Kopf!"',
      },
    },
    {
      id: 'sf-49-p-12',
      de: 'Da bist du leider auf dem Holzweg.',
      register: 'informal',
      en: 'You\'re barking up the wrong tree there.',
      ne: 'त्यसमा चाहिँ तिमी अलि गलत बाटोतिर लाग्यौ।',
      note: {
        en: 'A "Holzweg" was a dead-end logging trail — playful way to tell someone their guess is off.',
        ne: 'कसैको अनुमान नमिल्दा हल्का रमाइलो पाराले सच्याउने बोलचालको भनाइ।',
      },
    },
  ],

  theory: [
    {
      kind: 'know',
      title: {
        en: 'The German understatement decoder',
        ne: 'जर्मन भित्री अर्थ चिन्ने सानो गाइड',
      },
      body: {
        en: 'Germans rarely shower things in giant superlatives — they often understate praise and soften criticism with cool, minimal words. Remember the classic Swabian saying: "Net gschimpft isch globt gnug" (not complaining is already praise!). Listen closely to the tone of voice.',
        ne: 'जर्मनहरू प्रायः धेरै बढाइचढाइ गरेर प्रशंसा गर्दैनन् — सानै शब्दमा ठुलो प्रशंसा र हल्का शब्दमा असहमति लुकेको हुन्छ। दक्षिण जर्मनीको एउटा रमाइलो भनाइ छ: "गाली नगर्नु नै पर्याप्त प्रशंसा हो!" त्यसैले शब्दसँगै बोल्ने स्वर पनि सुन्नुहोस्।',
      },
      table: {
        caption: {
          en: 'What you hear vs. what it usually means',
          ne: 'सुनिने शब्द बनाम वास्तविक अर्थ',
        },
        head: ['What you hear', 'What it means', 'Cue'],
        rows: [
          ['Nicht schlecht! / Kann man essen.', 'Really delicious / impressive!', 'Warm smile or nod'],
          ['Ja, kann man machen.', 'Meh, pretty average.', 'Flat tone, tiny shrug'],
          ['Interessant ...', 'Odd, or I disagree.', 'Slow, flat falling voice'],
          ['Schauen wir mal.', 'Probably not.', 'No concrete date offered'],
        ],
      },
    },
    {
      kind: 'nepali',
      title: {
        en: 'Catching deadpan German humor without getting thrown off',
        ne: 'नहाँसीकनै गर्ने जर्मन ठट्टा कसरी चिन्ने?',
      },
      body: {
        en: 'In Nepal, people usually smile, laugh, or nudge you when joking so everyone knows it\'s playful. In Germany, "trockener Humor" (dry humor) is delivered with a completely straight face — saying "Na super, läuft ja heute!" while drenched in rain! Check the context first, then look for the tiny sparkle in their eyes.',
        ne: 'नेपालमा ठट्टा गर्दा प्रायः हाँसेर वा अनुहारमै रमाइलो भाव देखाएर भनिन्छ। जर्मनीमा चाहिँ "trockener Humor" गम्भीर अनुहारमै बोलिन्छ — जस्तै झरीमा भिज्दै "आज त बबालै चलिराछ!" भन्नु। शब्दभन्दा पहिले परिस्थिति हेर्नुहोस्, अनि आँखाको हल्का चमक देख्नेबित्तिकै तपाईं पनि सँगै हाँस्न थाल्नुहुन्छ।',
      },
      examples: [
        {
          de: 'Perfektes Grillwetter heute!',
          en: 'Perfect barbecue weather today! (said deadpan during a hailstorm)',
          ne: 'आज त पिकनिकको लागि कस्तो गजब मौसम! (असिना पर्दै गर्दा)',
        },
        {
          de: 'Läuft ja wieder rund bei mir!',
          en: 'Everything\'s going super smoothly for me again! (after dropping keys)',
          ne: 'मेरो त फेरि सब गजब चलिराछ! (साँचो खसेपछि)',
        },
      ],
    },
    {
      kind: 'say',
      title: {
        en: 'Living idioms vs. dusty textbook sayings',
        ne: 'आजकल साँच्चै बोलिने भनाइ मात्र छान्नुहोस्',
      },
      body: {
        en: 'Skip old-fashioned sayings nobody under 70 uses. Just five living expressions — "auf dem Schlauch stehen", "Schwein gehabt", "Daumen drücken", "alles in Butter", and "auf den Keks gehen" — will show up constantly in podcasts, WG kitchens, and café chats.',
        ne: 'किताबका पुराना भनाइ घोकिरहनु पर्दैन। आजकलका मान्छेले साँच्चै बोल्ने यी ५ भनाइ — "auf dem Schlauch stehen", "Schwein gehabt", "Daumen drücken", "alles in Butter" र "auf den Keks gehen" — पोडकास्ट, WG र क्याफेमा बारम्बार भेटिन्छन्।',
      },
      examples: [
        {
          de: 'Ich drück dir fest die Daumen!',
          en: 'Keeping my fingers crossed tight for you!',
          ne: 'तिमीलाई मेरो मनैदेखि शुभकामना!',
        },
        {
          de: 'Sorry, ich steh grad total auf dem Schlauch!',
          en: 'Sorry, I\'m totally blanking on this right now!',
          ne: 'सरी, अहिले मेरो दिमागै चलेन!',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Das Essen war ausgezeichnet.',
      spoken: 'Nicht schlecht — kann man echt essen!',
      note: {
        en: 'Remember the Swabian classic: "Net gschimpft isch globt gnug" (not complaining is already praise!).',
        ne: 'जर्मन शैलीमा कम शब्दमै प्रशंसा गरिन्छ — "Nicht schlecht!" भन्नु नै एकदम मिठो थियो भन्नु हो।',
      },
    },
    {
      textbook: 'Das ist leider schiefgegangen.',
      spoken: 'Na super — läuft ja wieder perfekt bei mir!',
      note: {
        en: 'Dry, deadpan understatement is the heart of everyday German humor.',
        ne: 'कुरा बिग्रिँदा उल्टो पाराको सीधा ठट्टा गर्नु जर्मन दैनिक हाँसोको मूल शैली हो।',
      },
    },
    {
      textbook: 'Ich habe heute keine Motivation.',
      spoken: 'Ich hab heut echt null Bock.',
      note: {
        en: 'Super common casual phrase among friends — just keep it out of formal Sie rooms.',
        ne: 'साथीभाइबीच अति प्रचलित छ — तर औपचारिक Sie ठाउँमा प्रयोग नगर्नुहोस्।',
      },
    },
    {
      textbook: 'Entschuldigung, ich verstehe diesen Zusammenhang gerade nicht.',
      spoken: 'Sorry, ich steh grad komplett auf dem Schlauch!',
      note: {
        en: 'Disarming, funny, and immediately invites a friendly explanation.',
        ne: 'हाँसोठट्टासँगै नबुझेको कुरा सहजै भन्न मिल्छ र अर्काले पनि खुसीसाथ बुझाइदिन्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-49-v-1',
      de: 'Redewendung',
      article: 'die',
      plural: 'die Redewendungen',
      pos: 'noun',
      en: 'everyday expression / idiom',
      ne: 'बोलचालको भनाइ',
      example: {
        de: '„Schwein gehabt“ ist eine meiner liebsten deutschen Redewendungen.',
        en: '"Schwein gehabt" is one of my favorite German idioms.',
        ne: '"Schwein gehabt" मलाई मनपर्ने जर्मन बोलचालका भनाइमध्ये एक हो।',
      },
    },
    {
      id: 'sf-49-v-2',
      de: 'Ironie',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'irony / deadpan twist',
      ne: 'उल्टो पाराको ठट्टा',
      example: {
        de: 'Manchmal merkt man die feine Ironie erst am kleinen Grinsen.',
        en: 'Sometimes you only catch the subtle irony from the tiny grin.',
        ne: 'कहिलेकाहीँ हल्का उल्टो ठट्टा मुहारको सानो मुस्कानबाट मात्र चिनिन्छ।',
      },
    },
    {
      id: 'sf-49-v-3',
      de: 'Humor',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'humor',
      ne: 'रमाइलो भाव / ठट्टा',
      example: {
        de: 'Jonas rettet jede Regenpause mit seinem trockenen Humor.',
        en: 'Jonas saves every rainy wait with his dry humor.',
        ne: 'जोनास आफ्नो सीधा ठट्टाले झरीको हरेक बसाइ रमाइलो बनाइदिन्छन्।',
      },
    },
    {
      id: 'sf-49-v-4',
      de: 'Unterton',
      article: 'der',
      plural: 'die Untertöne',
      pos: 'noun',
      en: 'undertone / hidden tone',
      ne: 'भित्री भाव / स्वरको सङ्केत',
      example: {
        de: 'In seinem „Interessant“ war ein leicht skeptischer Unterton.',
        en: 'There was a slightly skeptical undertone in his "Interesting".',
        ne: 'उनको "Interessant" मा हल्का शङ्काको भित्री भाव थियो।',
      },
    },
    {
      id: 'sf-49-v-5',
      de: 'Schlauch',
      article: 'der',
      plural: 'die Schläuche',
      pos: 'noun',
      en: 'hose / tube (in "auf dem Schlauch stehen")',
      ne: 'पाइप (बोलचालमा अलमलिनु)',
      example: {
        de: 'Hilf mir kurz, ich steh bei dem Rätsel total auf dem Schlauch!',
        en: 'Help me out quick, I\'m totally stumped on this riddle!',
        ne: 'एकछिन सघाऊ न, यो प्रश्नमा मेरो दिमागै चलेन!',
      },
    },
    {
      id: 'sf-49-v-6',
      de: 'Schwein',
      article: 'das',
      plural: 'die Schweine',
      pos: 'noun',
      en: 'pig (in "Schwein gehabt" = lucky!)',
      ne: 'सुँगुर ("Schwein gehabt" = भाग्य बलियो)',
      example: {
        de: 'Die Bahn hatte Verspätung, also hab ich sie noch erwischt — Schwein gehabt!',
        en: 'The train was late so I still caught it — lucky break!',
        ne: 'रेल ढिला भएकोले मैले भ्याएँ — कस्तो भाग्य चल्यो!',
      },
    },
    {
      id: 'sf-49-v-7',
      de: 'Keks',
      article: 'der',
      plural: 'die Kekse',
      pos: 'noun',
      en: 'cookie / biscuit (in "auf den Keks gehen")',
      ne: 'बिस्कुट ("auf den Keks gehen" = दिक्क पार्नु)',
      example: {
        de: 'Der ständige Baulärm geht der ganzen WG auf den Keks.',
        en: 'The nonstop construction noise is getting on the whole WG\'s nerves.',
        ne: 'लगातारको हल्लाले पूरै WG लाई दिक्क पारिसक्यो।',
      },
    },
    {
      id: 'sf-49-v-8',
      de: 'Bock',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'desire / mood to do something (casual: "null Bock")',
      ne: 'जाँगर / मन (साथीभाइमा "null Bock")',
      example: {
        de: 'Hast du heute Abend Bock auf Kino?',
        en: 'Feel like going to the movies tonight?',
        ne: 'आज बेलुका फिल्म हेर्न जाने मन छ?',
      },
    },
    {
      id: 'sf-49-v-9',
      de: 'trocken',
      pos: 'adj',
      en: 'dry / deadpan (humor)',
      ne: 'सीधा / नहाँसी गर्ने (ठट्टा)',
      example: {
        de: 'Ich liebe ihren trockenen Humor bei langen Meetings.',
        en: 'I love her dry humor during long meetings.',
        ne: 'लामो मिटिङमा उनको सीधा पाराको ठट्टा मलाई एकदम मनपर्छ।',
      },
    },
    {
      id: 'sf-49-v-10',
      de: 'untertrieben',
      pos: 'adj',
      en: 'understated / downplayed',
      ne: 'कम गरेर भनिएको',
      example: {
        de: '„Ganz nett“ war nach diesem riesigen Konzert ziemlich untertrieben!',
        en: '"Quite nice" was pretty understated after that huge concert!',
        ne: 'त्यति भव्य कन्सर्टपछि "ठिकै थियो" भन्नु त अलि कमै भयो नि!',
      },
    },
    {
      id: 'sf-49-v-11',
      de: 'heraushören',
      pos: 'verb',
      en: 'to pick up on / hear between the lines',
      ne: 'भित्री अर्थ सुनेर चिन्नु',
      example: {
        de: 'Mit etwas Erfahrung kann man den echten Ton leicht heraushören.',
        en: 'With a little experience, you can easily hear the real tone between the lines.',
        ne: 'अलि अनुभव भएपछि बोल्नेको वास्तविक भाव सजिलै सुनेर चिनिन्छ।',
      },
    },
    {
      id: 'sf-49-v-12',
      de: 'mitschwingen',
      pos: 'verb',
      en: 'to resonate underneath / be implied in tone',
      ne: 'भित्री भाव सँगै आउनु',
      example: {
        de: 'Bei einem zögernden „Mal schauen“ schwingt oft ein Nein mit.',
        en: 'In a hesitant "Let\'s see", a soft no is often implied underneath.',
        ne: 'अलमलिएर भनेको "Mal schauen" भित्र धेरैजसो "नाइँ" को भाव लुकेको हुन्छ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'You just spilled coffee right as the tram doors shut in front of you. React with dry deadpan German humor.',
        ne: 'तपाईंको अगाडि नै ट्रामको ढोका बन्द भयो र कफी पनि पोखियो। जर्मन शैलीको सीधा ठट्टामा जवाफ दिनुहोस्।',
      },
      cue: { de: 'Oh nein, die Bahn ist weg — und dein Becher ist auch noch ausgelaufen!', speaker: 'jonas' },
      model: { de: 'Na super — läuft ja wieder perfekt bei mir heute!', speaker: 'lakshmi' },
      explain: {
        en: 'Deadpan "Na super, läuft ja perfekt!" turns a tiny disaster into a shared laugh.',
        ne: 'उल्टो पाराको "Na super, läuft ja perfekt!" ले सानो गडबडीलाई हाँसोमा बदलिदिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena drops a joke you totally miss in the moment. Laugh it off using auf dem Schlauch stehen.',
        ne: 'लेनाले गरेको एउटा ठट्टा तपाईंले झट्ट बुझ्नुभएन। auf dem Schlauch stehen प्रयोग गरेर हाँस्दै सोध्नुहोस्।',
      },
      cue: { de: 'Na, klingelt\'s? Das war doch genau das Wortspiel von gestern!', speaker: 'lena' },
      model: { de: 'Sorry, ich steh grad komplett auf dem Schlauch — hilf mir kurz!', speaker: 'lakshmi' },
      explain: {
        en: '"Ich steh grad auf dem Schlauch" is the most natural, charming way to admit a brain blank.',
        ne: 'दिमागमा कुरा झट्ट नआउँदा "Ich steh grad auf dem Schlauch" एकदम रमाइलो र सहज सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah tells you she caught the very last regional train by five seconds. React with Schwein gehabt!',
        ne: 'हान्नाले ५ सेकेन्डले अन्तिम रेल भ्याएँ भन्छिन्। Schwein gehabt प्रयोग गरेर जवाफ दिनुहोस्।',
      },
      cue: { de: 'Ich bin gerannt wie verrückt und hab den letzten Zug wirklich noch gekriegt!', speaker: 'hannah' },
      model: { de: 'Puh, da hast du echt Schwein gehabt! Alles in Butter jetzt?', speaker: 'lakshmi' },
      explain: {
        en: 'Pairing "Schwein gehabt!" with "Alles in Butter?" sounds super idiomatic and warm.',
        ne: '"Schwein gehabt!" सँगै "Alles in Butter?" जोड्दा ठ्याक्कै स्थानीय मान्छेजस्तै सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Tobias has a big client pitch in ten minutes. Wish him luck the authentic German way.',
        ne: 'तोबियासको १० मिनेटमा ठुलो प्रेजेन्टेसन छ। जर्मन शैलीमा शुभकामना दिनुहोस्।',
      },
      cue: { de: 'So, in zehn Minuten geht mein Pitch los — wünsch mir Glück!', speaker: 'tobias' },
      model: { de: 'Ich drück dir fest die Daumen! Du rockst das schon.', speaker: 'lakshmi' },
      explain: {
        en: '"Ich drück dir die Daumen!" + reassuring "schon" is the quintessential German send-off.',
        ne: '"Ich drück dir die Daumen!" र "schon" जर्मनीको सबैभन्दा न्यानो शुभकामना हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas tries the momos you cooked and nods with a grin: "Nicht schlecht!". Play along warmly.',
        ne: 'जोनासले तपाईंले पकाएको म:म खाएर मुस्कुराउँदै "Nicht schlecht!" भन्छन्। रमाइलो पाराले जवाफ दिनुहोस्।',
      },
      cue: { de: 'Hm, also die Momos sind echt nicht schlecht, Lakshmi!', speaker: 'jonas' },
      model: { de: 'Haha, das nehme ich auf Deutsch mal als höchstes Lob!', speaker: 'lakshmi' },
      explain: {
        en: 'Showing you recognize German understatement always earns a huge grin.',
        ne: 'जर्मन भित्री प्रशंसा बुझेको देखाउँदा अर्को मान्छे झन् रमाउँछन्।',
      },
    },
  ],

  mission: {
    en: 'Next time something tiny goes wrong today (a slow elevator, a dropped pen, sudden rain), smile and say aloud in deadpan German: "Na super — läuft ja wieder perfekt bei mir!" And text or tell one friend "Ich drück dir die Daumen!"',
    ne: 'आजै कुनै सानो कुरा अलि तलमाथि पर्दा (जस्तै कलम खस्दा वा पानी पर्दा) मुस्कुराउँदै जर्मनमा भन्नुहोस्: "Na super — läuft ja wieder perfekt bei mir!" अनि एकजना साथीलाई "Ich drück dir die Daumen!" भनेर शुभकामना दिनुहोस्।',
  },
};
