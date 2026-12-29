// Part I · Chapter 09 — Familie, enge Freunde, Dating & Grenzen
export default {
  id: 'sf-09',
  level: 'I',
  unit: 'leben-zuhause',
  status: 'ready',
  scene: 'reunion-smile',
  title: {
    de: 'Familie, enge Freunde, Dating & Grenzen',
    en: 'Family, Close Friends, Moods & Dating Vibes',
    ne: 'परिवार, मिल्ने साथी, मुड र डेटिङ',
  },

  canDo: [
    {
      en: 'Talk warmly about your family and hype friends up before exams or big moments.',
      ne: 'आफ्नो परिवारबारे आत्मीयताले कुरा गर्न र परीक्षा वा प्रेजेन्टेसनअघि साथीलाई हौसला दिन सक्छु।',
    },
    {
      en: 'Check in gently on a friend’s mood, ask for solo recharge time, and repair a snappy moment.',
      ne: 'साथीको मुड बुझ्न, एकछिन एक्लै आराम गर्न समय माग्न र रिसाएको कुरा सजिलै मिलाउन सक्छु।',
    },
    {
      en: 'Navigate everyday German dating talk and clarify boundaries kindly.',
      ne: 'जर्मनीमा डेटिङ र सम्बन्धका चलनचल्तीका कुरा बुझ्न र नमीठो नलाग्ने गरी सीमा राख्न सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi tells Hannah about calling home to Kathmandu and hypes her up before a talk. Later she asks Jonas for a quiet night to recharge, repairs a stressed moment warmly, and chats with Lena about German dating signals.',
    ne: 'लक्ष्मी हान्नासँग काठमाडौंको परिवारको कुरा गर्दै भोलिको प्रेजेन्टेसनको लागि हौसला दिन्छिन्। पछि जोनाससँग आज एक्लै शान्त बस्न चाहेको बताउँदै सानो मनमुटाव मिलाउँछिन्, अनि लेनासँग डेटिङ र सीमाबारे गफ गर्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Talking about family & hyping friends up',
        ne: 'काठमाडौंको परिवारको कुरा र साथीलाई हौसला',
      },
      setting: {
        en: 'Catching up over snacks with Hannah — casual "du".',
        ne: 'हान्नासँग खाजा खाँदै मनका कुरा — सहज "du"।',
      },
      register: 'informal',
      scene: 'reunion-smile',
      lines: [
        {
          id: 'd1-1',
          speaker: 'hannah',
          de: 'Hast du heute schon mit deiner Familie in Kathmandu telefoniert?',
          en: 'Have you already called your family in Kathmandu today?',
          ne: 'तिमीले आज काठमाडौंमा परिवारसँग फोन गरिसक्यौ?',
          focus: ['Familie'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Ja, gerade eben! Ich vermiss meine Eltern und Geschwister manchmal schon.',
          spoken: 'Ja, grad eben! Vermiss meine Familie manchmal schon.',
          en: 'Yes, just now! I do miss my parents and siblings sometimes.',
          ne: 'अँ, भर्खरै! कहिलेकाहीँ आमाबुबा र दाजुभाइ-दिदीबहिनीको निकै याद आउँछ।',
          focus: ['vermiss', 'Geschwister'],
        },
        {
          id: 'd1-3',
          speaker: 'hannah',
          de: 'Das glaub ich dir sofort. Hast du morgen eigentlich Prüfungsstress?',
          en: 'I totally get that. Do you actually have exam stress tomorrow?',
          ne: 'त्यो त पक्कै हो। अनि भोलि तिमीलाई परीक्षाको तनाव छ र?',
          focus: ['Das glaub ich dir'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Nee, aber du hältst doch morgen dein Referat! Du schaffst das!',
          spoken: 'Nee, aber du rockst das morgen auf jeden Fall!',
          en: "Nope, but you have your presentation tomorrow! You've got this!",
          ne: 'छैन, तर भोलि त तिम्रो प्रेजेन्टेसन छ नि! तिमीले पक्का राम्रो गर्छौ!',
          focus: ['Du schaffst das!'],
        },
        {
          id: 'd1-5',
          speaker: 'hannah',
          de: 'Hoffentlich! Ich bin so nervös, ich vergess bestimmt meinen Namen.',
          en: 'Hopefully! I am so nervous I will probably forget my own name.',
          ne: 'त्यस्तै होस्! यति नर्भस छु कि आफ्नै नाम पनि बिर्सन्छु होला।',
          focus: ['vergess bestimmt'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Ach komm, ernsthaft? Du bist top vorbereitet. Ich drück die Daumen!',
          en: 'Oh come on, seriously? You are super prepared. Fingers crossed for you!',
          ne: 'ए लौ, साँच्चै? तिम्रो तयारी दामी छ। मेरो तर्फबाट पूरा शुभकामना!',
          focus: ['Ach komm, ernsthaft?', 'Ich drück die Daumen!'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Reading moods, needing space & making up',
        ne: 'मुड बुझ्ने, एकछिन एक्लै बस्ने र मिल्ने',
      },
      setting: {
        en: 'Evening in the WG living room with Jonas — casual "du".',
        ne: 'बेलुका WG को बैठक कोठामा जोनाससँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'support-comfort',
      lines: [
        {
          id: 'd2-1',
          speaker: 'jonas',
          de: 'Hey Lakshmi, alles okay bei dir? Du wirkst heute ein bisschen ruhig.',
          en: 'Hey Lakshmi, everything okay with you? You seem a bit quiet today.',
          ne: 'हे लक्ष्मी, सब ठिक छ नि? आज तिमी अलि चुपचाप देखिन्छौ।',
          focus: ['alles okay bei dir?', 'bisschen ruhig'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Danke fürs Fragen. Bin nur platt — ich brauch heut mal Ruhe.',
          spoken: "Bin total platt, brauch heut einfach 'nen ruhigen Abend.",
          en: 'Thanks for asking. Just wiped out — I need some quiet today.',
          ne: 'सोधेकोमा धन्यवाद। अलिकति थाकेकी छु — आज मलाई एकछिन शान्त बस्न मन छ।',
          focus: ['ich brauch heut mal Ruhe'],
        },
        {
          id: 'd2-3',
          speaker: 'jonas',
          de: 'Versteh ich total! Nimm dir einfach Zeit für dich.',
          en: 'I completely get it! Just take some time for yourself.',
          ne: 'म पूरै बुझ्छु! आनन्दले आफ्नै लागि समय लेऊ।',
          focus: ['Versteh ich total'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Und sorry, ich war vorhin ein bisschen gereizt. War nicht gegen dich.',
          en: 'And sorry, I was a bit snappy earlier. Nothing against you.',
          ne: 'अनि सरी है, अघिन म अलि झर्केकी थिएँ। तिमीसँग रिसाएर होइन नि।',
          focus: ['bisschen gereizt', 'War nicht gegen dich'],
        },
        {
          id: 'd2-5',
          speaker: 'jonas',
          de: 'Ach, alles gut! Passiert mir auch, wenn ich gestresst bin.',
          en: 'Oh, all good! Happens to me too when I am stressed.',
          ne: 'ए, केही छैन! तनाव हुँदा मलाई पनि यस्तै हुन्छ।',
          focus: ['Passiert mir auch'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Voll lieb, dass du das verstehst. Morgen kochen wir zusammen!',
          en: 'So sweet that you understand. Let us cook together tomorrow!',
          ne: 'तिमीले बुझिदिएकोमा खुसी लाग्यो। भोलि सँगै खाना पकाऔँला है!',
          focus: ['Voll lieb'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Dating, defining vibes & declining kindly',
        ne: 'डेटिङका कुरा र राम्रोसँग सीमा राख्ने',
      },
      setting: {
        en: 'Tea chat with Lena about friends vs. dating — casual "du".',
        ne: 'लेनासँग चिया पिउँदै साथी र डेटिङबारे गफ — सहज "du"।',
      },
      register: 'informal',
      scene: 'reunion-hug',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lena',
          de: 'Sag mal, du und Tim — seid ihr eigentlich zusammen?',
          spoken: 'Läuft da was zwischen dir und Tim?',
          en: 'Tell me, you and Tim — are you two actually together?',
          ne: 'भन त, तिमी र टिम — के तिमीहरू साँच्चै रिलेसनसिपमा छौ?',
          focus: ['seid ihr eigentlich zusammen?'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Ach nein! Er ist nur ein guter Freund von mir.',
          en: 'Oh no! He is just a good friend of mine.',
          ne: 'ए होइन! ऊ त मेरो मिल्ने साथी मात्रै हो।',
          focus: ['ein guter Freund von mir'],
        },
        {
          id: 'd3-3',
          speaker: 'lena',
          de: 'Ach so! Ich dachte, ihr hattet gestern ein richtiges Date.',
          en: 'Oh I see! I thought you two went on an actual date yesterday.',
          ne: 'ए त्यस्तो पो! मलाई त हिजो तिमीहरू साँच्चिकै डेटमा गएको जस्तो लागेको थियो।',
          focus: ['ein richtiges Date'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Er hat gefragt, aber ich war direkt ehrlich zu ihm.',
          en: 'He asked, but I was straight-up honest with him.',
          ne: 'उसले सोधेको थियो, तर मैले सीधै मनको कुरा प्रस्ट भनिदिएँ।',
          focus: ['ehrlich'],
        },
        {
          id: 'd3-5',
          speaker: 'lena',
          de: 'Stark! Was hast du ihm denn genau gesagt?',
          en: 'Nice! What exactly did you tell him?',
          ne: 'गजब! तिमीले उसलाई ठ्याक्कै के भन्यौ त?',
          focus: ['Was hast du ihm denn'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: "Ich mag dich voll als Kumpel, aber bei mir funkt's nicht.",
          en: 'I really like you as a buddy, but there is no spark for me.',
          ne: 'साथीको रूपमा तिमी मलाई एकदम मन पर्छौ, तर त्यो खालको फिलिङ्स चाहिँ आएन।',
          focus: ['als Kumpel', "funkt's nicht"],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-09-p-1',
      de: 'Ich vermiss meine Familie in Kathmandu manchmal schon.',
      register: 'informal',
      en: 'I do miss my family in Kathmandu sometimes.',
      ne: 'मलाई कहिलेकाहीँ काठमाडौंको परिवारको निकै याद आउँछ।',
      note: {
        en: '"schon" adds quiet honesty — "yeah, honestly, I do".',
        ne: '"schon" राख्दा मनको साँचो भावना मिठो गरी बाहिर आउँछ।',
      },
    },
    {
      id: 'sf-09-p-2',
      de: 'Du schaffst das! Ich drück dir ganz fest die Daumen.',
      spoken: 'Du rockst das! Ich drück die Daumen!',
      register: 'informal',
      en: 'You have got this! Crossing my fingers for you.',
      ne: 'तिमीले पक्का सक्छौ! मेरो तर्फबाट धेरै शुभकामना।',
      note: {
        en: 'The warmest German encouragement before exams, interviews, or talks.',
        ne: 'परीक्षा, इन्टरभ्यू वा प्रेजेन्टेसनअघि साथीलाई हौसला दिने सबैभन्दा राम्रो वाक्य।',
      },
    },
    {
      id: 'sf-09-p-3',
      de: 'Ich bin voll stolz auf dich!',
      register: 'informal',
      en: 'I am so proud of you!',
      ne: 'तिमीमाथि मलाई एकदम गर्व छ!',
      note: {
        en: 'Heartfelt way to celebrate a close friend’s win.',
        ne: 'मिल्ने साथीको सफलतामा खुसी बाँड्ने वाक्य।',
      },
    },
    {
      id: 'sf-09-p-4',
      de: 'Ach komm, ernsthaft?',
      register: 'informal',
      en: 'Oh come on, seriously?',
      ne: 'ए लौ, साँच्चै भन्या?',
      note: {
        en: 'Playful disbelief when a friend jokes or doubts themselves.',
        ne: 'साथीले हल्का ठट्टा गर्दा वा आफैँलाई कम ठान्दा भन्ने रमाइलो रिएक्सन।',
      },
    },
    {
      id: 'sf-09-p-5',
      de: 'Hey, alles okay bei dir? Du wirkst heute ein bisschen ruhig.',
      register: 'informal',
      en: 'Hey, everything okay? You seem a little quiet today.',
      ne: 'हे, सब ठिक छ नि? आज अलि चुपचाप देखिन्छौ।',
      note: {
        en: 'Gentle check-in that invites sharing without pushing.',
        ne: 'कर नलगाई साथीको हालखबर र मनको कुरा सोध्ने नरम तरिका।',
      },
    },
    {
      id: 'sf-09-p-6',
      de: "Nimm's mir nicht übel, ich brauch heut einfach 'nen ruhigen Abend.",
      spoken: 'Ich brauch heut mal Ruhe.',
      register: 'informal',
      en: 'Do not take it the wrong way, I just need a quiet night tonight.',
      ne: 'नराम्रो नमान है, आज मलाई अलि शान्त बेलुका चाहिएको छ।',
      note: {
        en: 'Clear, kind boundary when your social battery is low.',
        ne: 'थाकेको बेला एक्लै आराम गर्न चाहँदा नमीठो नलाग्ने गरी भन्न मिल्ने।',
      },
    },
    {
      id: 'sf-09-p-7',
      de: 'Sorry, ich war vorhin ein bisschen gereizt — war nicht gegen dich.',
      register: 'informal',
      en: 'Sorry, I was a bit irritable earlier — it was not about you.',
      ne: 'सरी है, अघिन म अलि झर्केकी थिएँ — तिमीसँग रिसाएर होइन।',
      note: {
        en: 'Quick, grounded repair that clears the air immediately.',
        ne: 'तनावमा झर्किँदा तुरुन्तै कुरा मिलाउने इमानदार तरिका।',
      },
    },
    {
      id: 'sf-09-p-8',
      de: 'Wollen wir uns wieder vertragen?',
      register: 'informal',
      en: 'Shall we make up?',
      ne: 'ल अब फेरि मिलौँ न?',
      note: {
        en: 'Warm, direct way to close a small argument with a friend or partner.',
        ne: 'सानो ठाकठुकपछि फेरि मिल्नको लागि सिधा र मिठो भनाइ।',
      },
    },
    {
      id: 'sf-09-p-9',
      de: 'Seid ihr zusammen?',
      spoken: 'Läuft da was?',
      register: 'informal',
      en: 'Are you two together? / Is something going on there?',
      ne: 'के तिमीहरू रिलेसनसिपमा छौ? / केही चल्दै छ कि?',
      note: {
        en: '"zusammen sein" is the everyday German phrase for dating/being a couple.',
        ne: 'जर्मनमा प्रेम सम्बन्धमा हुनुलाई बोलचालमा "zusammen sein" भनिन्छ।',
      },
    },
    {
      id: 'sf-09-p-10',
      de: 'Das ist ein Freund von mir.',
      register: 'neutral',
      en: 'That is a friend of mine (platonic).',
      ne: 'ऊ मेरो एक जना साथी हो (केवल साथी)।',
      note: {
        en: 'Use "ein Freund von mir" for a platonic male friend — NOT "mein Freund"!',
        ne: 'केवल साथी जनाउन "ein Freund von mir" भन्नुहोस्, "mein Freund" होइन!',
      },
    },
    {
      id: 'sf-09-p-11',
      de: 'Hast du Lust auf ein richtiges Date am Wochenende?',
      register: 'informal',
      en: 'Would you like to go on a real date this weekend?',
      ne: 'विकएन्डमा साँच्चिकै डेटमा जाने मन छ?',
      note: {
        en: 'Germans appreciate clarity when turning a hangout into a date.',
        ne: 'साथी भेट हो कि डेट हो भन्ने कुरा स्पष्ट राखेको जर्मनहरूलाई मन पर्छ।',
      },
    },
    {
      id: 'sf-09-p-12',
      de: "Ich mag dich voll als Freund, aber bei mir funkt's leider nicht.",
      register: 'informal',
      en: 'I really like you as a friend, but there is no spark for me.',
      ne: 'साथीको रूपमा तिमी मलाई एकदम मन पर्छौ, तर मलाई रोमान्टिक फिलिङ्स चाहिँ आएन।',
      note: {
        en: 'Kind, honest, and zero mixed signals.',
        ne: 'अर्कोको मन नदुखाई सीधा र प्रस्ट कुरा राख्ने तरिका।',
      },
    },
  ],

  theory: [
    {
      kind: 'watch',
      title: {
        en: '"mein Freund" means boyfriend — say "ein Freund von mir"!',
        ne: '"mein Freund" भनेको ब्वाइफ्रेन्ड हो — साथी भन्न "ein Freund von mir"!',
      },
      body: {
        en: 'This is the #1 social mix-up in German! "Mein Freund" almost always means your romantic boyfriend. For a platonic male friend, say "ein Freund von mir" or casual "ein Kumpel".',
        ne: 'जर्मनमा धेरैजना यहीँ झुक्किन्छन्! "Mein Freund" भन्यो भने प्रायः ब्वाइफ्रेन्ड बुझिन्छ। सामान्य केटा साथीलाई सधैँ "ein Freund von mir" वा बोलचालमा "ein Kumpel" भन्नुहोस्।',
      },
      table: {
        caption: {
          en: 'Avoid the boyfriend/friend mix-up',
          ne: 'साथी र पार्टनरको फरक',
        },
        head: ['German', 'Meaning', 'Nepali'],
        rows: [
          ['mein Freund', 'my boyfriend', 'मेरो ब्वाइफ्रेन्ड'],
          ['ein Freund von mir', 'a male friend of mine', 'मेरो एक जना केटा साथी'],
          ['ein Kumpel', 'a buddy / pal', 'मेरो मिल्ने केटा साथी'],
        ],
      },
    },
    {
      kind: 'know',
      title: {
        en: '"Daumen drücken" — pressing thumbs for good luck',
        ne: '"Daumen drücken" — शुभकामना दिने जर्मन चलन',
      },
      body: {
        en: 'Where English speakers cross their fingers, Germans tuck their thumbs inside their fists and squeeze ("Ich drück dir die Daumen!"). Say it before any exam, interview, or big presentation.',
        ne: 'जर्मनीमा कसैलाई शुभकामना दिँदा औँला क्रस नगरी बुढीऔँला मुठीभित्र च्याप्ने चलन छ ("Ich drück dir die Daumen!")। परीक्षा वा इन्टरभ्यूअघि यो भन्दा साथी एकदम खुसी हुन्छन्।',
      },
      examples: [
        {
          de: 'Ich drück dir morgen ganz fest die Daumen!',
          en: 'Keeping my fingers tightly crossed for you tomorrow!',
          ne: 'भोलिको लागि तिमीलाई मेरो धेरै-धेरै शुभकामना!',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Asking for solo time is healthy, not cold',
        ne: 'एक्लै आराम गर्न समय माग्नु नराम्रो मानिँदैन',
      },
      body: {
        en: 'In warm Kathmandu homes, saying you want to stay alone in your room can worry people. In Germany, saying "Ich brauch heut mal Ruhe" is totally normal — friends respect honest boundaries and never take it personally.',
        ne: 'नेपालमा घरपरिवारमा "आज एक्लै बस्छु" भन्दा कतै रिसायो कि भन्ने लाग्न सक्छ। जर्मनीमा भने "Ich brauch heut mal Ruhe" भन्नु एकदम सामान्य हो — साथीहरूले यसलाई इमानदार र राम्रो बानी ठान्छन्।',
      },
      examples: [
        {
          de: "Nimm's mir nicht übel, ich brauch heut einfach 'nen ruhigen Abend.",
          en: 'Do not take it wrong, I just need a quiet night tonight.',
          ne: 'नराम्रो नमान है, आज मलाई अलि शान्त बेलुका चाहिएको छ।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Ich wünsche dir viel Erfolg!',
      spoken: 'Du schaffst das! Ich drück die Daumen!',
      note: {
        en: 'Way warmer with friends than formal "viel Erfolg".',
        ne: 'साथीभाइसँग "viel Erfolg" अलि किताबी सुनिन्छ; "Du schaffst das!" मनैदेखि आउँछ।',
      },
    },
    {
      textbook: 'Es tut mir leid, dass ich unhöflich war.',
      spoken: 'Sorry, ich war vorhin ein bisschen gestresst — war nicht gegen dich.',
      note: {
        en: 'Quick, honest repair without making it overly dramatic.',
        ne: 'लामो भूमिका नबाँधी तुरुन्तै मन सफा गर्ने सहज तरिका।',
      },
    },
    {
      textbook: 'Seid ihr in einer festen Beziehung?',
      spoken: 'Seid ihr eigentlich zusammen?',
      note: {
        en: 'Everyday language when asking friends about their dating life — or casually "Läuft da was?".',
        ne: 'साथीहरूसँग डेटिङबारे सोध्दा यही बोलचालको रूप प्रयोग हुन्छ — अझै अनौपचारिक रूपमा "Läuft da was?" पनि भनिन्छ।',
      },
    },
    {
      textbook: 'Ich möchte heute Abend lieber allein sein.',
      spoken: "Ich brauch heut einfach mal 'nen ruhigen Abend.",
      note: {
        en: 'Sounds cozy and self-caring instead of distant.',
        ne: 'टाढा भागेको जस्तो नलागी आराम गर्न खोजेको भन्ने बुझिन्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-09-v-1',
      de: 'Familie',
      article: 'die',
      plural: 'die Familien',
      pos: 'noun',
      en: 'family',
      ne: 'परिवार',
      example: {
        de: 'Sonntags telefoniere ich fast immer mit meiner Familie.',
        en: 'On Sundays I almost always call my family.',
        ne: 'आइतबार म प्रायः सधैँ मेरो परिवारसँग फोन गर्छु।',
      },
    },
    {
      id: 'sf-09-v-2',
      de: 'Geschwister',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'siblings (plural only)',
      ne: 'दाजुभाइ दिदीबहिनी (बहुवचन मात्र)',
      example: {
        de: 'Hast du Geschwister oder bist du Einzelkind?',
        en: 'Do you have siblings or are you an only child?',
        ne: 'तिम्रा दाजुभाइ दिदीबहिनी छन् कि तिमी एक्लो सन्तान हौ?',
      },
    },
    {
      id: 'sf-09-v-3',
      de: 'Kumpel',
      article: 'der',
      plural: 'die Kumpel',
      pos: 'noun',
      en: 'buddy / pal',
      ne: 'मिल्ने केटा साथी',
      example: {
        de: 'Jonas ist ein richtig guter Kumpel von mir.',
        en: 'Jonas is a really good buddy of mine.',
        ne: 'जोनास मेरो एकदम मिल्ने साथी हो।',
      },
    },
    {
      id: 'sf-09-v-4',
      de: 'Beziehung',
      article: 'die',
      plural: 'die Beziehungen',
      pos: 'noun',
      en: 'relationship',
      ne: 'सम्बन्ध / रिलेसनसिप',
      example: {
        de: 'Ehrlichkeit ist mir in einer Beziehung total wichtig.',
        en: 'Honesty is super important to me in a relationship.',
        ne: 'सम्बन्धमा इमानदारी मेरो लागि एकदम महत्त्वपूर्ण छ।',
      },
    },
    {
      id: 'sf-09-v-5',
      de: 'Stimmung',
      article: 'die',
      plural: 'die Stimmungen',
      pos: 'noun',
      en: 'mood / atmosphere',
      ne: 'मुड / माहोल',
      example: {
        de: 'Heute ist bei uns in der WG richtig gute Stimmung.',
        en: 'Today there is a really good vibe in our WG.',
        ne: 'आज हाम्रो WG मा एकदम रमाइलो माहोल छ।',
      },
    },
    {
      id: 'sf-09-v-6',
      de: 'Ruhe',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'peace / quiet',
      ne: 'शान्ति / एकान्त',
      example: {
        de: 'Nach einem langen Tag brauche ich kurz meine Ruhe.',
        en: 'After a long day I need a little quiet time.',
        ne: 'लामो दिनपछि मलाई एकछिन शान्त बस्न मन लाग्छ।',
      },
    },
    {
      id: 'sf-09-v-7',
      de: 'stolz',
      pos: 'adj',
      en: 'proud',
      ne: 'गर्वित',
      example: {
        de: 'Du hast die Prüfung bestanden — ich bin so stolz auf dich!',
        en: 'You passed the exam — I am so proud of you!',
        ne: 'तिमीले परीक्षा पास गर्‍यौ — मलाई तिमीमाथि एकदम गर्व छ!',
      },
    },
    {
      id: 'sf-09-v-8',
      de: 'genervt',
      pos: 'adj',
      en: 'annoyed / irritated',
      ne: 'झर्को लागेको / दिक्क भएको',
      example: {
        de: 'Sorry, ich war nur vom Regen total genervt.',
        en: 'Sorry, I was just super annoyed by the rain.',
        ne: 'सरी, म त झरीले गर्दा मात्र दिक्क भएकी थिएँ।',
      },
    },
    {
      id: 'sf-09-v-9',
      de: 'ehrlich',
      pos: 'adj',
      en: 'honest',
      ne: 'इमानदार / साँचो',
      example: {
        de: 'Danke, dass du so ehrlich zu mir bist.',
        en: 'Thanks for being so honest with me.',
        ne: 'मसँग यति इमानदार भएर बोलेकोमा धन्यवाद।',
      },
    },
    {
      id: 'sf-09-v-10',
      de: 'vermissen',
      pos: 'verb',
      en: 'to miss (someone/home)',
      ne: 'याद आउनु / मिस गर्नु',
      example: {
        de: 'Ich vermisse das Essen meiner Mama in Kathmandu.',
        en: 'I miss my mom’s cooking in Kathmandu.',
        ne: 'मलाई काठमाडौंमा आमाले पकाएको खानाको निकै याद आउँछ।',
      },
    },
    {
      id: 'sf-09-v-11',
      de: 'aufmuntern',
      pos: 'verb',
      en: 'to cheer someone up',
      ne: 'मन बुझाउनु / हौसला बढाउनु',
      example: {
        de: 'Hannah schafft es immer, mich wieder aufzumuntern.',
        en: 'Hannah always manages to cheer me right back up.',
        ne: 'हान्नाले जहिले पनि मेरो मुड फ्रेस बनाइदिन्छिन्।',
      },
    },
    {
      id: 'sf-09-v-12',
      de: 'sich vertragen',
      pos: 'verb',
      en: 'to make up / to get along',
      ne: 'फेरि मिल्नु / मेलमिलाप गर्नु',
      example: {
        de: 'Wir streiten selten und vertragen uns immer schnell wieder.',
        en: 'We rarely argue and always make up fast.',
        ne: 'हामी खासै झगडा गर्दैनौँ र छिट्टै फेरि मिलिहाल्छौँ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Hannah is nervous about her presentation tomorrow. Hype her up warmly.',
        ne: 'हान्ना भोलिको प्रेजेन्टेसनले नर्भस छिन्। मनैदेखि हौसला दिनुहोस्।',
      },
      cue: { de: 'Ich hab morgen mein Referat und bin total nervös!', speaker: 'hannah' },
      model: { de: 'Du schaffst das! Ich drück dir ganz fest die Daumen.', speaker: 'lakshmi' },
      explain: {
        en: '"Du schaffst das!" + "Ich drück die Daumen" is classic German encouragement.',
        ne: '"Du schaffst das!" र "Ich drück die Daumen" ले साथीलाई तुरुन्तै आँट दिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas asks if you want to hang out tonight, but your social battery is empty. Ask kindly for a quiet night.',
        ne: 'जोनास आज बेलुका बाहिर जाऔँ भन्छन्, तर तपाईं थाक्नुभएको छ। आज शान्त बस्न चाहेको बताउनुहोस्।',
      },
      cue: { de: 'Kommst du heute Abend mit in die Bar?', speaker: 'jonas' },
      model: { de: "Nimm's mir nicht übel, ich brauch heut einfach 'nen ruhigen Abend.", speaker: 'lakshmi' },
      explain: {
        en: 'Friendly, clear, and zero guilt — Germans completely respect recharging.',
        ne: 'स्पष्ट र नरम तरिकाले भन्दा साथीले सहजै बुझ्छन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You snapped at Jonas earlier because you were stressed. Repair it warmly.',
        ne: 'तनावले गर्दा अघिन तपाईं जोनाससँग हल्का झर्किनुभयो। मिठोसँग कुरा मिलाउनुहोस्।',
      },
      cue: { de: 'Hey, alles wieder gut bei dir?', speaker: 'jonas' },
      model: { de: 'Ja, sorry, ich war vorhin ein bisschen gereizt — war nicht gegen dich.', speaker: 'lakshmi' },
      explain: {
        en: 'Owning your stress + "war nicht gegen dich" fixes the vibe in five seconds.',
        ne: 'तनावको कारण बताउँदै "तिमीसँग रिसाएर होइन" भन्दा मनमुटाव तुरुन्तै सकिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena thinks your classmate Tim is your boyfriend. Clarify he is just a friend.',
        ne: 'लेनाले तपाईंको सहपाठी टिमलाई ब्वाइफ्रेन्ड ठानिन्। केवल साथी हो भनेर प्रस्ट पार्नुहोस्।',
      },
      cue: { de: 'Oh, ist Tim dein neuer Freund?', speaker: 'lena' },
      model: { de: 'Nee, gar nicht! Er ist nur ein guter Freund von mir.', speaker: 'lakshmi' },
      explain: {
        en: '"ein guter Freund von mir" makes the platonic meaning 100% clear.',
        ne: '"ein guter Freund von mir" ले केवल साथी हो भन्ने प्रस्ट बुझाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena asks how you would kindly tell someone you only feel friendship. Say the line.',
        ne: 'कसैलाई "साथी मात्र हौ" भनेर नमीठो नलाग्ने गरी कसरी भन्ने? अभ्यास गर्नुहोस्।',
      },
      cue: { de: 'Wie sagst du jemandem nett ab, wenn es nicht passt?', speaker: 'lena' },
      model: { de: "Ich mag dich voll als Freund, aber bei mir funkt's leider nicht.", speaker: 'lakshmi' },
      explain: {
        en: 'Honest, warm, and respectful without leaving awkward guesswork.',
        ne: 'मन नदुखाई सीधा र इमानदार जवाफ दिने उत्तम शैली।',
      },
    },
  ],

  mission: {
    en: 'Send a real friend (or say aloud to yourself) one warm German hype message today: "Du schaffst das! Ich drück dir ganz fest die Daumen!"',
    ne: 'आज कुनै साथीलाई (वा आफैँलाई ऐनाअगाडि) ठूलो स्वरमा हौसला दिनुहोस्: "Du schaffst das! Ich drück dir ganz fest die Daumen!"',
  },
};
