// Part IV · Chapter 41 — Migration, Akzente, Alltag & Zugehörigkeit
export default {
  id: 'sf-41',
  level: 'IV',
  unit: 'gesellschaft',
  status: 'ready',
  scene: 'reunion-smile',
  title: {
    de: 'Migration, Akzente, Alltag & Zugehörigkeit',
    en: 'Community Life, Multilingual Roots, Accents & Belonging',
    ne: 'विदेश बसाइ, उच्चारण, पहिचान र आफ्नोपन',
  },

  canDo: [
    {
      en: 'Own your multilingual accent and answer clumsy origin questions with calm poise.',
      ne: 'आफ्नो बहुभाषी उच्चारणमा गर्व गर्न र अप्ठ्यारो प्रश्न शान्तसँग सम्हाल्न सक्छु।',
    },
    {
      en: 'Talk about building community in Germany through clubs (Vereine) and everyday routines.',
      ne: 'क्लब (Verein) र दैनिक बानीबाट जर्मनीमा नयाँ साथी र आफ्नोपन बनाउने कुरा गर्न सक्छु।',
    },
    {
      en: 'Check in gently with a friend when heavy news hits their home country.',
      ne: 'साथीको घरदेशमा ठूलो घटना हुँदा दबाब नदिई मायालु तरिकाले हालखबर सोध्न सक्छु।',
    },
  ],

  situation: {
    en: 'Living in Köln, Lakshmi chats warmly about her trilingual Nepali–English–German voice and handles clumsy "Wo kommen Sie eigentlich her?" moments with grace. She also talks about finding community in a Verein, laughs about pre-smartphone days with Frau Weber, and receives a gentle check-in from Hannah when news hits home.',
    ne: 'कोलोनमा बस्दै जाँदा लक्ष्मी आफ्नो नेपाली, अङ्ग्रेजी र जर्मन तीनै भाषाको पहिचानमा गर्व गर्छिन् र अप्ठ्यारा प्रश्नहरू सहजै सम्हाल्छिन्। उनी क्लब (Verein) बाट साथी बनाएको अनुभव, स्मार्टफोनअघिको जमानाको गफ र घरदेशको खबरमा साथीले देखाउने न्यानो मायाबारे कुरा गर्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Owning your accent with calm poise',
        ne: 'उच्चारणमा गर्व र अप्ठ्यारो प्रश्नको मिठो जवाफ',
      },
      setting: {
        en: 'At a Köln neighborhood street fair — polite "Sie" with Herr Schmidt.',
        ne: 'कोलोनको टोल मेलामा — हेर श्मिटसँग औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'reunion-smile',
      lines: [
        {
          id: 'd1-1',
          speaker: 'schmidt',
          de: 'Mensch, Sie sprechen aber gut Deutsch! Wo kommen Sie eigentlich her?',
          spoken: 'Sie sprechen echt gut Deutsch! Wo kommen Sie denn her?',
          en: 'Wow, you speak German so well! Where are you actually from?',
          ne: 'वाह, तपाईं त कति राम्रो जर्मन बोल्नुहुन्छ! खासमा कहाँबाट आउनुभएको हो?',
          focus: ['eigentlich'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Danke! Ich wohne hier in Köln, komme aber ursprünglich aus Nepal.',
          en: 'Thanks! I live right here in Köln, though I\'m originally from Nepal.',
          ne: 'धन्यवाद! म यहीँ कोलोनमा बस्छु, तर खासमा नेपालबाट आएकी हुँ।',
          focus: ['ursprünglich'],
        },
        {
          id: 'd1-3',
          speaker: 'schmidt',
          de: 'Ach, aus Nepal! Man hört ja nur einen ganz leichten Akzent.',
          en: 'Oh, from Nepal! You can only hear a very slight accent.',
          ne: 'ए, नेपालबाट! तपाईंको बोलीमा त एकदमै हल्का मात्र लवज सुनिन्छ।',
          focus: ['Akzent'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Stimmt, ich spreche halt drei Sprachen — da gehört der einfach dazu!',
          spoken: 'Ich sprech drei Sprachen — da gehört der einfach dazu!',
          en: 'True, I speak three languages, so it\'s just part of the package!',
          ne: 'हो, म तीनवटा भाषा बोल्छु — त्यति त स्वाभाविक नै भइहाल्यो नि!',
          focus: ['drei Sprachen', 'gehört der einfach dazu'],
        },
        {
          id: 'd1-5',
          speaker: 'schmidt',
          de: 'Da haben Sie absolut recht! Fühlen Sie sich denn wohl in Köln?',
          en: 'You\'re absolutely right! Do you feel comfortable in Köln?',
          ne: 'त्यो त एकदम साँचो कुरा हो! अनि कोलोनमा रमाइलो लागिरहेको छ त?',
          focus: ['wohl'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Total! Mittlerweile fühlt sich das Veedel hier richtig wie zu Hause an.',
          en: 'Totally! By now this neighborhood really feels like home.',
          ne: 'एकदम! अहिले त यो टोल आफ्नै घरजस्तै लाग्न थालिसक्यो।',
          focus: ['Mittlerweile', 'wie zu Hause'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Clubs, bureaucracy & pre-smartphone stories',
        ne: 'क्लबबाट चिनजान र स्मार्टफोनअघिको जमानाको गफ',
      },
      setting: {
        en: 'Over tea after a community workshop — warm "Sie" with Frau Weber.',
        ne: 'सामुदायिक कार्यक्रमपछि चिया पिउँदै — फ्राउ वेबरसँग शिष्ट "Sie"।',
      },
      register: 'formal',
      scene: 'group-gathering',
      lines: [
        {
          id: 'd2-1',
          speaker: 'weber',
          de: 'Frau Shrestha, wie haben Sie damals eigentlich Anschluss in Köln gefunden?',
          en: 'Ms. Shrestha, how did you actually find your circle in Köln back then?',
          ne: 'फ्राउ श्रेष्ठ, सुरुमा तपाईंले कोलोनमा साथीभाइ र चिनजान कसरी बनाउनुभयो?',
          focus: ['Anschluss'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Am Anfang war es zäh, aber im Laufverein ging es schnell.',
          spoken: 'Am Anfang war\'s zäh, aber im Laufverein ging\'s fix.',
          en: 'At first it was tough, but in the running club it happened fast.',
          ne: 'सुरुमा अलि गाह्रो थियो, तर दौडने क्लबमा पसेपछि छिटै घुलमिल भएँ।',
          focus: ['Laufverein'],
        },
        {
          id: 'd2-3',
          speaker: 'weber',
          de: 'Typisch deutsch! Und die ganze Bürokratie haben Sie auch gemeistert?',
          en: 'So German! And you managed all the bureaucracy too?',
          ne: 'जर्मनीको चलन नै त्यस्तै हो! अनि यहाँको कागजी झन्झट पनि पार लगाउनुभयो?',
          focus: ['Bürokratie', 'gemeistert'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Mit Übersetzungs-App und guten Nerven! Wie lief das eigentlich früher?',
          spoken: 'Mit einer App und guten Nerven! Wie lief das denn früher?',
          en: 'With a translation app and steady nerves! How did that work back in the day?',
          ne: 'ट्रान्सलेसन एप र धैर्यले काम चलाएँ! पहिले चाहिँ कसरी चल्थ्यो नि?',
          focus: ['früher'],
        },
        {
          id: 'd2-5',
          speaker: 'weber',
          de: 'Früher ohne Smartphone? Mit Stadtplan, Wörterbuch und ganz viel Nachfragen!',
          en: 'Back then without smartphones? City maps, dictionaries, and asking tons of people!',
          ne: 'पहिले स्मार्टफोनबिना? कागजको नक्सा, शब्दकोश अनि मान्छेलाई सोध्दै हिँड्नुपर्थ्यो!',
          focus: ['ohne Smartphone', 'Stadtplan'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Respekt! Da kamen Sie bestimmt automatisch mit den Nachbarn ins Gespräch.',
          en: 'Respect! That must have automatically gotten you chatting with the neighbors.',
          ne: 'मान्नैपर्छ! त्यसो गर्दा त छिमेकीहरूसँग आफैँ कुराकानी सुरु हुन्थ्यो होला नि।',
          focus: ['ins Gespräch'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'A gentle check-in when news hits home',
        ne: 'घरदेशको खबरमा न्यानो र दबाबरहित हालखबर',
      },
      setting: {
        en: 'Evening tea in the WG kitchen — close "du" with Hannah.',
        ne: 'बेलुका WG को भान्सामा चिया पिउँदै — हान्नासँग सहज "du"।',
      },
      register: 'informal',
      scene: 'support-comfort',
      lines: [
        {
          id: 'd3-1',
          speaker: 'hannah',
          de: 'Hey Lakshmi, ich hab die Nachrichten aus Nepal gesehen. Alles okay?',
          en: 'Hey Lakshmi, I saw the news from Nepal. Is everything okay?',
          ne: 'हे लक्ष्मी, मैले नेपालको खबर देखेँ। सबै ठिक छ नि?',
          focus: ['Nachrichten'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Lieb, dass du fragst! Zum Glück geht\'s meiner Familie in Kathmandu gut.',
          en: 'So sweet of you to ask! Luckily my family in Kathmandu is okay.',
          ne: 'सोधेकोमा धेरै खुसी लाग्यो! धन्न काठमाडौँमा मेरो परिवार ठिक छ।',
          focus: ['Lieb, dass du fragst'],
        },
        {
          id: 'd3-3',
          speaker: 'hannah',
          de: 'Puh, da bin ich froh. Wenn du nicht reden magst, völlig okay!',
          spoken: 'Puh, zum Glück. Wenn du nicht reden magst, alles gut!',
          en: 'Phew, I\'m glad. If you don\'t feel like talking about it, totally fine!',
          ne: 'ओहो, सुनेर ढुक्क भयो। यसबारे कुरा गर्न मन छैन भने पनि केही छैन है!',
          focus: ['völlig okay'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Danke dir, echt. So weit weg macht man sich halt schnell Sorgen.',
          en: 'Thank you, really. Being so far away, you quickly start worrying.',
          ne: 'साँच्चै धन्यवाद। यति टाढा बस्दा मनमा छिट्टै चिन्ता लाग्न थाल्छ।',
          focus: ['weit weg', 'Sorgen'],
        },
        {
          id: 'd3-5',
          speaker: 'hannah',
          de: 'Klar, versteh ich total. Ich bin immer da, sag einfach Bescheid.',
          en: 'Of course, I totally get that. I\'m here anytime, just let me know.',
          ne: 'त्यो त म मजाले बुझ्छु। म सधैं छु, चाहिएको बेला भनिहाल्नू है।',
          focus: ['sag einfach Bescheid'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Genau deshalb fühl ich mich hier bei euch richtig dazugehörig.',
          en: 'That\'s exactly why I feel like I really belong here with you guys.',
          ne: 'ठ्याक्कै यही कारणले गर्दा मलाई यहाँ तिमीहरूसँग आफ्नैजस्तो लाग्छ।',
          focus: ['dazugehörig'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-41-p-1',
      de: 'Ein Akzent zeigt doch nur, dass ich mehrere Sprachen spreche!',
      spoken: 'Ein Akzent heißt nur, ich sprech drei Sprachen!',
      register: 'neutral',
      en: 'An accent just shows I speak more than one language!',
      ne: 'उच्चारणले त म एकभन्दा बढी भाषा बोल्छु भन्ने पो देखाउँछ नि!',
      note: {
        en: 'Confident, smiling reframe whenever someone comments on your accent.',
        ne: 'कसैले उच्चारणबारे टिप्पणी गर्दा मुस्कुराउँदै दिने आत्मविश्वासी जवाफ।',
      },
    },
    {
      id: 'sf-41-p-2',
      de: 'Ich komme ursprünglich aus Kathmandu, lebe aber hier in Köln.',
      spoken: 'Ich komm ursprünglich aus Kathmandu, wohn aber hier in Köln.',
      register: 'neutral',
      en: 'I\'m originally from Kathmandu, and I live here in Köln.',
      ne: 'म खासमा काठमाडौँकी हुँ, तर अहिले यहीँ कोलोनमा बस्छु।',
      note: {
        en: 'Calmly answers "Wo kommst du her?" while anchoring your life here.',
        ne: '"कहाँबाट आएको?" भन्ने प्रश्नको शान्त र सन्तुलित जवाफ।',
      },
    },
    {
      id: 'sf-41-p-3',
      de: 'Mittlerweile fühle ich mich hier richtig zu Hause.',
      spoken: 'Inzwischen fühl ich mich hier echt zu Hause.',
      register: 'neutral',
      en: 'By now I really feel at home here.',
      ne: 'अहिले त मलाई यहाँ साँच्चिकै आफ्नै घरजस्तो लाग्छ।',
      note: {
        en: '"Mittlerweile" signals how your feeling of belonging has grown over time.',
        ne: '"Mittlerweile" ले समयसँगै आफ्नोपन बढेको कुरा मिठोसँग जनाउँछ।',
      },
    },
    {
      id: 'sf-41-p-4',
      de: 'Über den Laufverein habe ich schnell Anschluss gefunden.',
      spoken: 'Über den Laufverein hab ich mega schnell Anschluss gefunden.',
      register: 'informal',
      en: 'I quickly found my circle through the running club.',
      ne: 'दौडने क्लबमार्फत मैले छिटै साथीभाइ र चिनजान बनाएँ।',
      note: {
        en: '"Anschluss finden" is the exact idiomatic phrase for finding community in Germany.',
        ne: 'जर्मनीमा नयाँ ठाउँमा घुलमिल भएर साथी बनाउनुलाई "Anschluss finden" भनिन्छ।',
      },
    },
    {
      id: 'sf-41-p-5',
      de: 'In Deutschland brauchen Freundschaften manchmal ein bisschen länger — dafür halten sie.',
      spoken: 'Freundschaften brauchen hier am Anfang länger — dafür halten sie echt!',
      register: 'informal',
      en: 'Friendships in Germany sometimes take a bit longer, yet they really last.',
      ne: 'जर्मनीमा साथी बन्न सुरुमा अलि समय लाग्छ, तर बनेपछि चाहिँ बलियो हुन्छ।',
      note: {
        en: 'Classic warm observation Germans themselves often nod along to.',
        ne: 'जर्मनहरूले पनि सहमत भएर टाउको हल्लाउने एकदम साँचो अनुभव।',
      },
    },
    {
      id: 'sf-41-p-6',
      de: 'Die deutsche Bürokratie war am Anfang echt eine Herausforderung.',
      spoken: 'Die Bürokratie am Anfang war echt krass.',
      register: 'neutral',
      en: 'German bureaucracy was a real challenge at the start.',
      ne: 'सुरुमा जर्मनीको कागजी प्रक्रिया साँच्चै चुनौतीपूर्ण थियो।',
      note: {
        en: 'Instant bonding topic with both locals and fellow internationals.',
        ne: 'स्थानीय र विदेशी सबैसँग तुरुन्तै कुरा मिल्ने साझा विषय।',
      },
    },
    {
      id: 'sf-41-p-7',
      de: 'Wie habt ihr das eigentlich früher ohne Smartphone gemacht?',
      register: 'informal',
      en: 'How did you guys actually manage that back then without smartphones?',
      ne: 'पहिले स्मार्टफोन नहुँदा तिमीहरू त्यो सब कसरी गर्थ्यौ नि?',
      note: {
        en: 'Great lighthearted bridge across generations.',
        ne: 'पुरानो र नयाँ पुस्ताबीच रमाइलो गफ जोड्ने सजिलो प्रश्न।',
      },
    },
    {
      id: 'sf-41-p-8',
      de: 'Ich hab die Nachrichten aus deiner Heimat gesehen — geht\'s deiner Familie gut?',
      register: 'informal',
      en: 'I saw the news from your home country — is your family doing okay?',
      ne: 'मैले तिम्रो देशको समाचार देखेँ — तिम्रो परिवार सब ठिक छन् नि?',
      note: {
        en: 'Focuses warmly on loved ones instead of quizzing someone on politics.',
        ne: 'राजनीतिक विश्लेषण सोध्नुभन्दा परिवारको हालखबर सोध्नु धेरै न्यानो हुन्छ।',
      },
    },
    {
      id: 'sf-41-p-9',
      de: 'Ich denk an dich — du musst gar nicht groß antworten.',
      register: 'informal',
      en: 'Thinking of you — no need to write a big reply at all.',
      ne: 'तिमीलाई सम्झिरहेकी छु — लामो जवाफ पठाउनैपर्छ भन्ने छैन है।',
      note: {
        en: 'A zero-pressure message that shows care without adding emotional work.',
        ne: 'कुनै दबाब नदिई आफ्नो माया र साथ देखाउने एकदम राम्रो म्यासेज।',
      },
    },
    {
      id: 'sf-41-p-10',
      de: 'Ich spreche zu Hause Nepali und im Alltag Deutsch und Englisch.',
      register: 'neutral',
      en: 'I speak Nepali at home, and German and English in everyday life.',
      ne: 'म घरमा नेपाली बोल्छु अनि दैनिक जीवनमा जर्मन र अङ्ग्रेजी बोल्छु।',
      note: {
        en: 'Natural way to describe everyday multilingual life.',
        ne: 'बहुभाषी दैनिकी सरल शब्दमा बताउने तरिका।',
      },
    },
    {
      id: 'sf-41-p-11',
      de: 'Eigentlich hab ich inzwischen zwei Heimaten.',
      spoken: 'Irgendwie hab ich mittlerweile zwei Heimaten.',
      register: 'informal',
      en: 'Honestly, by now I kind of have two homes.',
      ne: 'अहिले आएर मसँग दुईवटा घरदेश भएजस्तो लाग्छ।',
      note: {
        en: 'Warm way to describe belonging to both Nepal and Germany.',
        ne: 'नेपाल र जर्मनी दुवैतिरको आफ्नोपन व्यक्त गर्ने मिठो वाक्य।',
      },
    },
    {
      id: 'sf-41-p-12',
      de: 'Danke fürs Nachfragen — das bedeutet mir echt viel.',
      register: 'neutral',
      en: 'Thanks for asking — that really means a lot to me.',
      ne: 'सोधिदिनुभएकोमा धन्यवाद — यसले मेरो मन छोयो।',
      note: {
        en: 'Works gracefully in both casual and polite conversations.',
        ne: 'साथी र औपचारिक दुवै कुराकानीमा सुहाउने विनम्र जवाफ।',
      },
    },
  ],

  theory: [
    {
      kind: 'say',
      title: {
        en: 'Handling "Wo kommst du EIGENTLICH her?" without tension',
        ne: '"खासमा कहाँबाट आएको?" भन्ने प्रश्न सहजै सम्हाल्ने तरिका',
      },
      body: {
        en: 'In Germany, people often ask about origin out of simple curiosity, though the wording can feel clumsy. You control how much to share: anchor where you live now, name your roots if you like, and keep the mood light.',
        ne: 'जर्मनीमा धेरैले उत्सुकताले मूल थलो सोध्छन्, तर सोध्ने शैली कहिलेकाहीँ अप्ठ्यारो लाग्न सक्छ। कति बताउने भन्ने तपाईंको हातमा छ — अहिले बस्ने सहर र आफ्नो पहिचान दुवै सहजै भन्न सकिन्छ।',
      },
      examples: [
        {
          de: 'Ich wohne hier in Köln und komme ursprünglich aus Nepal.',
          en: 'I live here in Köln and I\'m originally from Nepal.',
          ne: 'म यहीँ कोलोनमा बस्छु र खासमा नेपालबाट आएकी हुँ।',
        },
        {
          de: 'Ein Akzent heißt ja nur, dass ich drei Sprachen spreche!',
          en: 'An accent just means I speak three languages!',
          ne: 'उच्चारण हुनुको मतलब त म तीन भाषा बोल्छु भन्ने हो नि!',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'Why German "Vereine" are the shortcut to adult friendships',
        ne: 'जर्मनीमा साथी बनाउन किन क्लब (Verein) सबैभन्दा सजिलो बाटो हो?',
      },
      body: {
        en: 'Germany runs on "Vereine" (clubs for running, choir, volunteering, board games, or hiking). Because Germans distinguish quick "Bekannte" (acquaintances) from deep "Freunde", showing up weekly to the same Verein is the #1 way to build real "Anschluss".',
        ne: 'जर्मनीमा दौडने, गाउने, हाइकिङ वा समाजसेवाका क्लब (Verein) निकै लोकप्रिय छन्। जर्मनहरू सामान्य चिनजान (Bekannte) र गहिरो साथी (Freunde) छुट्याउँछन्, त्यसैले हरेक हप्ता एउटै क्लबमा जाँदा छिट्टै घुलमिल भइन्छ।',
      },
      examples: [
        {
          de: 'Im Laufverein hab ich total schnell Anschluss gefunden.',
          en: 'I found my circle super quickly in the running club.',
          ne: 'दौडने क्लबमा मैले छिटै साथीहरू भेटेँ।',
        },
        {
          de: 'Am Anfang waren wir nur Bekannte, inzwischen sind wir echte Freunde.',
          en: 'At first we were just acquaintances, and by now we\'re real friends.',
          ne: 'सुरुमा हामी चिनजान मात्र थियौँ, अहिले त मिल्ने साथी भइसक्यौँ।',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Nepali "घरदेश र परदेश" vs. German "Heimat"',
        ne: 'नेपालीको "आफ्नोपन" र जर्मनको "Heimat"',
      },
      body: {
        en: 'German "Heimat" is deeper than "Land" (country) — it means the place, smells, language, and people that feel like home, just like Nepali "आफ्नोपन". Today many young people in Germany happily speak of having "zwei Heimaten".',
        ne: 'जर्मन शब्द "Heimat" ले केवल देश होइन, मनमा जोडिएको ठाउँ, भाषा र आफ्नोपन जनाउँछ। आजकल जर्मनीमा धेरै युवाले गर्वका साथ "मेरा दुईवटा Heimat छन्" भन्न थालेका छन्।',
      },
      examples: [
        {
          de: 'Kathmandu ist meine Heimat, aber Köln fühlt sich auch wie zu Hause an.',
          en: 'Kathmandu is my homeland, but Köln feels like home too.',
          ne: 'काठमाडौँ मेरो घरदेश हो, तर कोलोन पनि आफ्नै घरजस्तै लाग्छ।',
        },
        {
          de: 'In Köln sagt man liebevoll "Veedel" zum eigenen Stadtteil.',
          en: 'In Köln people affectionately call their own neighborhood "Veedel".',
          ne: 'कोलोनमा मान्छेले आफ्नो टोललाई मायाले "Veedel" भन्छन्।',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'Check in on the person, not the news headline',
        ne: 'समाचारको बहस होइन, मान्छेको हालखबर सोध्नुहोस्',
      },
      body: {
        en: 'When major news breaks in a friend\'s home country, don\'t turn them into a political analyst. Ask simply how their family is and always give an easy opt-out ("du musst gar nicht antworten").',
        ne: 'साथीको देशमा ठूलो घटना हुँदा राजनीतिक प्रश्नको वर्षा नगर्नुहोस्। सिधै परिवारको हालखबर सोध्नुहोस् र बोल्न मन नभए नबोल्दा पनि हुन्छ भन्ने सहज छुट दिनुहोस्।',
      },
      examples: [
        {
          de: 'Geht\'s deiner Familie gut? Wenn du nicht reden magst, völlig okay.',
          en: 'Is your family okay? If you don\'t want to talk, totally fine.',
          ne: 'परिवार ठिक छन् नि? अहिले कुरा गर्न मन छैन भने पनि केही छैन है।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Mein Akzent ist mir unangenehm.',
      spoken: 'Ein Akzent zeigt doch nur, dass man mehr als eine Sprache draufhat!',
      note: {
        en: 'Reframing an accent with quiet pride completely transforms how others respond to you.',
        ne: 'आफ्नो उच्चारणलाई लाज होइन, क्षमताको रूपमा देखाउँदा अरूको नजर नै बदलिन्छ।',
      },
    },
    {
      textbook: 'Es ist schwierig, soziale Kontakte zu knüpfen.',
      spoken: 'Am Anfang war\'s nicht so leicht, Anschluss zu finden — im Verein ging\'s dann mega schnell.',
      note: {
        en: '"Anschluss finden" (finding your circle/community) is the exact idiomatic German phrase.',
        ne: 'नयाँ ठाउँमा घुलमिल भएर साथी बनाउनुलाई बोलचालमा "Anschluss finden" भनिन्छ।',
      },
    },
    {
      textbook: 'Wie beurteilen Sie die aktuelle politische Lage in Ihrem Heimatland?',
      spoken: 'Ich wollt nur kurz fragen: Geht\'s deiner Familie gut? Wenn du nicht drüber reden magst, völlig okay!',
      note: {
        en: 'Checking in on the person with an opt-out beats quizzing them like a news analyst.',
        ne: 'समाचार विश्लेषकजस्तो सोध्नुभन्दा परिवारको हालखबर सोधेर दबाब नदिनु नै साँचो साथीपन हो।',
      },
    },
    {
      textbook: 'Ich stamme aus Nepal, habe jedoch meinen Wohnsitz in Köln.',
      spoken: 'Ich komm ursprünglich aus Kathmandu, aber Köln ist inzwischen echt mein Zuhause.',
      note: {
        en: 'Warm, grounded everyday phrasing instead of official form language.',
        ne: 'सरकारी फारमको जस्तो कडा भाषाभन्दा सरल र न्यानो बोलचालको शैली।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-41-v-1',
      de: 'Akzent',
      article: 'der',
      plural: 'die Akzente',
      pos: 'noun',
      en: 'accent',
      ne: 'उच्चारणको लय / लवज',
      example: {
        de: 'Ein leichter Akzent macht deine Stimme sympathisch.',
        en: 'A light accent makes your voice warm and relatable.',
        ne: 'हल्का उच्चारणले तिम्रो आवाजलाई झन् मिठो बनाउँछ।',
      },
    },
    {
      id: 'sf-41-v-2',
      de: 'Herkunft',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'origin / background',
      ne: 'मूल थलो / पृष्ठभूमि',
      example: {
        de: 'Ich bin stolz auf meine nepalesische Herkunft.',
        en: 'I\'m proud of my Nepali background.',
        ne: 'मलाई मेरो नेपाली पृष्ठभूमिमा गर्व छ।',
      },
    },
    {
      id: 'sf-41-v-3',
      de: 'Zugehörigkeit',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'sense of belonging',
      ne: 'आफ्नोपन / संलग्नता',
      example: {
        de: 'Im Verein spürt man schnell ein Gefühl von Zugehörigkeit.',
        en: 'In a club you quickly feel a sense of belonging.',
        ne: 'क्लबमा आबद्ध हुँदा छिट्टै आफ्नोपन महसुस हुन्छ।',
      },
    },
    {
      id: 'sf-41-v-4',
      de: 'Heimat',
      article: 'die',
      plural: 'die Heimaten',
      pos: 'noun',
      en: 'homeland / place that feels like home',
      ne: 'घरदेश / आफ्नै लाग्ने ठाउँ',
      example: {
        de: 'Für mich sind Kathmandu und Köln beide ein Stück Heimat.',
        en: 'For me, Kathmandu and Köln are both a piece of home.',
        ne: 'मेरो लागि काठमाडौँ र कोलोन दुवै आफ्नै घरजस्तै हुन्।',
      },
    },
    {
      id: 'sf-41-v-5',
      de: 'Anschluss',
      article: 'der',
      plural: 'die Anschlüsse',
      pos: 'noun',
      en: 'social connection / circle (in "Anschluss finden")',
      ne: 'घुलमिल / साथीभाइको सम्पर्क',
      example: {
        de: 'Über meinen Sportkurs habe ich schnell Anschluss gefunden.',
        en: 'I quickly found my circle through my sports class.',
        ne: 'खेलकुद क्लासबाट मैले छिटै साथीहरू बनाएँ।',
      },
    },
    {
      id: 'sf-41-v-6',
      de: 'Bürokratie',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'bureaucracy / paperwork',
      ne: 'कागजी प्रक्रिया / प्रशासनिक काम',
      example: {
        de: 'Nach dem ersten Jahr schreckt mich die Bürokratie kaum noch.',
        en: 'After the first year, the paperwork barely scares me anymore.',
        ne: 'पहिलो वर्षपछि अब यहाँको कागजी प्रक्रिया देखेर त्यति डर लाग्दैन।',
      },
    },
    {
      id: 'sf-41-v-7',
      de: 'Generation',
      article: 'die',
      plural: 'die Generationen',
      pos: 'noun',
      en: 'generation',
      ne: 'पुस्ता',
      example: {
        de: 'Jede Generation hat ihre eigenen Geschichten aus dem Alltag.',
        en: 'Every generation has its own everyday stories.',
        ne: 'हरेक पुस्तासँग आ-आफ्नै दैनिकीका रमाइला कथा हुन्छन्।',
      },
    },
    {
      id: 'sf-41-v-8',
      de: 'Gemeinschaft',
      article: 'die',
      plural: 'die Gemeinschaften',
      pos: 'noun',
      en: 'community',
      ne: 'समुदाय / सामूहिक साथ',
      example: {
        de: 'Eine gute Gemeinschaft macht das Ankommen viel leichter.',
        en: 'A good community makes settling in much easier.',
        ne: 'राम्रो समुदाय हुँदा नयाँ ठाउँमा घुलमिल हुन निकै सजिलो हुन्छ।',
      },
    },
    {
      id: 'sf-41-v-9',
      de: 'mehrsprachig',
      pos: 'adj',
      en: 'multilingual',
      ne: 'बहुभाषी (धेरै भाषा जान्ने)',
      example: {
        de: 'Viele junge Leute in Köln wachsen mehrsprachig auf.',
        en: 'Many young people in Köln grow up multilingual.',
        ne: 'कोलोनका धेरै युवा धेरै भाषा बोल्दै हुर्किन्छन्।',
      },
    },
    {
      id: 'sf-41-v-10',
      de: 'ursprünglich',
      pos: 'adv',
      en: 'originally',
      ne: 'खासमा / सुरुमा',
      example: {
        de: 'Ich komme ursprünglich aus Kathmandu.',
        en: 'I\'m originally from Kathmandu.',
        ne: 'म खासमा काठमाडौँबाट आएकी हुँ।',
      },
    },
    {
      id: 'sf-41-v-11',
      de: 'dazugehören',
      pos: 'verb',
      en: 'to belong / to be part of the group',
      ne: 'आफ्नै समूहको हुनु / घुलमिल हुनु',
      example: {
        de: 'Seit dem Sommerfest habe ich das Gefühl, richtig dazuzugehören.',
        en: 'Since the summer party, I feel like I truly belong.',
        ne: 'गर्मीको पार्टीपछि म साँच्चै यहीँकी हुँ जस्तो लाग्छ।',
      },
    },
    {
      id: 'sf-41-v-12',
      de: 'aufwachsen',
      pos: 'verb',
      en: 'to grow up',
      ne: 'हुर्किनु',
      example: {
        de: 'Ich bin mit zwei Sprachen gleichzeitig aufgewachsen.',
        en: 'I grew up with two languages at the same time.',
        ne: 'म एकैचोटि दुईवटा भाषा बोल्दै हुर्किएँ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Herr Schmidt compliments your German and asks where you are "actually" from. Reply warmly with poise using formal Sie.',
        ne: 'हेर श्मिटले तपाईंको जर्मनको प्रशंसा गर्दै मूल थलो सोध्छन्। शान्त र आत्मविश्वासी "Sie" मा जवाफ दिनुहोस्।',
      },
      cue: { de: 'Sie sprechen aber gut Deutsch! Wo kommen Sie eigentlich her?', speaker: 'schmidt' },
      model: { de: 'Danke! Ich lebe hier in Köln und komme ursprünglich aus Nepal.', speaker: 'lakshmi' },
      explain: {
        en: 'Anchoring both Köln and Nepal answers gracefully without shrinking or getting tense.',
        ne: 'कोलोन र नेपाल दुवैलाई जोडेर जवाफ दिँदा शान्त र सन्तुलित सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Herr Schmidt mentions hearing a slight accent. Reframe it with smiling confidence.',
        ne: 'हेर श्मिटले हल्का उच्चारण सुनियो भन्छन्। मुस्कुराउँदै गर्वका साथ जवाफ दिनुहोस्।',
      },
      cue: { de: 'Man hört bei Ihnen ja nur noch einen ganz leichten Akzent.', speaker: 'schmidt' },
      model: { de: 'Stimmt! Ich spreche drei Sprachen — da gehört der einfach dazu.', speaker: 'lakshmi' },
      explain: {
        en: 'Owning multilingualism turns an accent comment into a moment of quiet pride.',
        ne: 'धेरै भाषा बोल्ने कुरा सम्झाउँदा उच्चारण कमजोरी होइन, शक्ति बन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Frau Weber asks how you made friends after moving to Köln. Mention your running club.',
        ne: 'फ्राउ वेबरले कोलोनमा नयाँ साथी कसरी बनाउनुभयो भनेर सोध्छिन्। दौडने क्लबको कुरा गर्नुहोस्।',
      },
      cue: { de: 'Wie haben Sie am Anfang eigentlich Anschluss in Köln gefunden?', speaker: 'weber' },
      model: { de: 'Über einen Laufverein habe ich tatsächlich sehr schnell Anschluss gefunden.', speaker: 'lakshmi' },
      explain: {
        en: '"Anschluss finden" + naming a Verein sounds completely authentic in German.',
        ne: '"Anschluss finden" र क्लब (Verein) को उदाहरण एकदमै स्वाभाविक जर्मन हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah checks in softly after seeing news from Nepal. Thank her and reassure her.',
        ne: 'हान्नाले नेपालको खबर देखेर हालखबर सोध्छिन्। धन्यवाद दिँदै परिवार ठिक भएको बताउनुहोस्।',
      },
      cue: { de: 'Hey, ich hab die Nachrichten gesehen — geht\'s deiner Familie in Nepal gut?', speaker: 'hannah' },
      model: { de: 'Lieb, dass du fragst! Zum Glück geht\'s allen gut in Kathmandu.', speaker: 'lakshmi' },
      explain: {
        en: '"Lieb, dass du fragst!" warms the room right away.',
        ne: '"Lieb, dass du fragst!" ले साथीको चासोप्रति तुरुन्तै न्यानो धन्यवाद देखाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas says he saw tough news from his friend\'s hometown and isn\'t sure what to text. Give him a gentle, zero-pressure phrase.',
        ne: 'जोनासलाई साथीको सहरको नराम्रो खबर देखेर के म्यासेज गर्ने थाहा छैन। दबाबरहित म्यासेज सिकाउनुहोस्।',
      },
      cue: { de: 'Was schreib ich ihm denn, ohne dass es aufdringlich wirkt?', speaker: 'jonas' },
      model: { de: 'Schreib einfach: Ich denk an dich — du musst gar nicht groß antworten.', speaker: 'lakshmi' },
      explain: {
        en: 'Adding an opt-out ("du musst gar nicht groß antworten") takes all pressure off.',
        ne: '"लामो जवाफ दिनुपर्दैन" थप्दा साथीलाई हल्का र सुरक्षित महसुस हुन्छ।',
      },
    },
  ],

  mission: {
    en: 'Say your own two-sentence belonging intro aloud today: where you live now, where your roots are, and one proud line about speaking multiple languages.',
    ne: 'आजै मुखले आफ्नो दुई वाक्यको परिचय अभ्यास गर्नुहोस्: अहिले बस्ने ठाउँ, आफ्नो मूल थलो अनि बहुभाषी हुनुको गर्व बताउने एउटा वाक्य।',
  },
};
