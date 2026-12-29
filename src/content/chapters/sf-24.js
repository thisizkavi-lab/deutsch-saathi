// Part II · Chapter 24 — Fundbüro, Betrug, Unfälle & 112 / 110
export default {
  id: 'sf-24',
  level: 'II',
  unit: 'wohnen-gesundheit-aemter',
  status: 'ready',
  scene: 'phone-call',
  title: {
    de: 'Fundbüro, Betrug, Unfälle & 112 / 110',
    en: 'Lost Items, Scams, Minor Accidents & 112 / 110',
    ne: 'हराएको सामान, ठगी र ११२/११० इमर्जेन्सी',
  },

  canDo: [
    {
      en: 'Report a lost item at the Fundbüro, file a police Anzeige if needed, and hang up fast on phone scams.',
      ne: 'Fundbüro मा हराएको सामान टिपाउन, चाहिएमा पुलिसमा रिपोर्ट गर्न र ठगी फोन तुरुन्त काट्न सक्छु।',
    },
    {
      en: 'Handle a minor bike bump calmly without admitting legal fault, and set firm street boundaries.',
      ne: 'साइकल ठोक्किँदा दोष नस्वीकारी बिमा विवरण साट्न र बाटोमा असहज मान्छेलाई स्पष्ट रोक्न सक्छु।',
    },
    {
      en: 'Make a clear 112 emergency call using Germany\'s 5 W-questions and follow NINA weather alerts.',
      ne: 'जर्मनीको ५ W प्रश्नअनुसार ११२ इमर्जेन्सी फोन गर्न र NINA मौसम अलर्ट बुझ्न सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi tracks down a black backpack she left on Köln\'s tram line 18, learns to shut down fake bank scams on the spot, and stays calm during a minor bike bump. During a heavy summer storm, she also knows how to lead a crisp 112 emergency call.',
    ne: 'लक्ष्मी कोलोनको लाइन १८ ट्राममा छुटेको कालो झोला Fundbüro मा खोज्छिन्, नक्कली बैंक ठगी फोन तुरुन्त काट्ने तरिका सिक्छिन् र सानो साइकल ठोक्काइ शान्तसँग मिलाउँछिन्। ठूलो हुरीबतासमा ११२ इमर्जेन्सी फोन गर्ने सही क्रम पनि उनलाई थाहा छ।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Lost & Found, police report & shutting down scams',
        ne: 'हराएको सामान खोज्ने र ठगी फोन काट्ने',
      },
      setting: {
        en: 'Calling the Köln Fundbüro after forgetting a backpack on tram line 18 — formal "Sie".',
        ne: 'लाइन १८ ट्राममा झोला छुटेपछि कोलोन Fundbüro मा फोन — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'phone-call',
      lines: [
        {
          id: 'd1-1',
          speaker: 'schmidt',
          de: 'Fundbüro Köln, Schmidt am Apparat. Worum geht es?',
          en: 'Cologne Lost & Found, Schmidt speaking. How can I help?',
          ne: 'कोलोन हराएको सामान कार्यालय, श्मिट बोल्दै छु। के सहयोग गरूँ?',
          focus: ['Fundbüro'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Ich hab heute Morgen meinen schwarzen Rucksack in der Linie 18 vergessen.',
          en: 'I left my black backpack on tram line 18 this morning.',
          ne: 'आज बिहान मैले मेरो कालो झोला लाइन १८ मा बिर्सेँ।',
          focus: ['Linie 18 vergessen'],
        },
        {
          id: 'd1-3',
          speaker: 'schmidt',
          de: 'War etwas Wichtiges drin? Für gestohlene Sachen brauchen Sie eine Anzeige.',
          en: 'Was anything important inside? For stolen items you need a police report.',
          ne: 'त्यसमा महत्त्वपूर्ण सामान थियो? चोरी भएको भए पुलिस रिपोर्ट चाहिन्छ।',
          focus: ['Anzeige'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Ja, meine Bankkarte war drin. Ich sperre sie und melde das der Polizei.',
          en: 'Yes, my bank card was inside. I\'ll block it and report it to the police.',
          ne: 'हजुर, मेरो बैंक कार्ड थियो। म कार्ड ब्लक गरेर पुलिसमा खबर गर्छु।',
          focus: ['melde das'],
        },
        {
          id: 'd1-5',
          speaker: 'schmidt',
          de: 'Gut! Und Achtung vor Betrugsanrufen — echte Banken fragen nie nach Passwörtern.',
          en: 'Good! And watch out for scam calls — real banks never ask for passwords.',
          ne: 'राम्रो! अनि ठगी फोनबाट जोगिनुहोस् — सक्कली बैंकले कहिल्यै पासवर्ड माग्दैन।',
          focus: ['Betrugsanrufen'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Klar! Bei so was gebe ich keine Daten raus und lege sofort auf.',
          spoken: 'Das klingt nach Betrug — da leg ich sofort auf!',
          en: 'Of course! I never give out details like that and hang up immediately.',
          ne: 'पक्का! त्यस्तोमा म कुनै विवरण दिन्न र तुरुन्त फोन काट्छु।',
          focus: ['keine Daten raus', 'lege sofort auf'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Minor bike bump & holding firm boundaries',
        ne: 'साइकल ठोक्किँदा र स्पष्ट सीमा राख्ने',
      },
      setting: {
        en: 'A minor bike bump at a Köln bike lane — calm, firm formal "Sie".',
        ne: 'कोलोनको साइकल लेनमा हल्का ठोक्काइ — शान्त र स्पष्ट औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'apology-spill',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lakshmi',
          de: 'Oh! Alles okay bei Ihnen? Haben Sie sich verletzt?',
          en: 'Oh! Are you okay? Did you get hurt?',
          ne: 'ओहो! तपाईं ठिक हुनुहुन्छ? चोटपटक त लागेन?',
          focus: ['Alles okay bei Ihnen?'],
        },
        {
          id: 'd2-2',
          speaker: 'schmidt',
          de: 'Mir geht\'s gut, aber Sie müssen sofort unterschreiben, dass Sie schuld sind!',
          en: 'I\'m fine, but you have to sign right now saying it\'s your fault!',
          ne: 'म ठिक छु, तर तपाईंले अहिले नै गल्ती आफ्नै हो भनेर सही गर्नुपर्छ!',
          focus: ['schuld sind'],
        },
        {
          id: 'd2-3',
          speaker: 'lakshmi',
          de: 'Moment, bleiben Sie bitte sachlich. Ich unterschreibe vor Ort nichts.',
          en: 'Hold on, please stay calm and factual. I\'m not signing anything on the spot.',
          ne: 'एकछिन, कृपया शान्त रहनुहोस्। म घटनास्थलमै कुनै कागजमा सही गर्दिन।',
          focus: ['bleiben Sie bitte sachlich'],
        },
        {
          id: 'd2-4',
          speaker: 'schmidt',
          de: 'Aber mein Vorderrad hat einen Kratzer! Wie regeln wir das?',
          en: 'But my front wheel has a scratch! How do we sort this out?',
          ne: 'तर मेरो अगाडिको चक्का कोतरियो नि! अब कसरी मिलाउने?',
          focus: ['regeln wir das'],
        },
        {
          id: 'd2-5',
          speaker: 'lakshmi',
          de: 'Lassen Sie uns Fotos machen und unsere Versicherungsdaten austauschen.',
          en: 'Let\'s take photos and exchange our insurance details.',
          ne: 'हामी फोटो खिचौँ अनि आ-आफ्नो बिमा विवरण साटासाट गरौँ।',
          focus: ['Versicherungsdaten austauschen'],
        },
        {
          id: 'd2-6',
          speaker: 'schmidt',
          de: 'Na gut, das ist fair. Hier sind mein Name und meine Nummer.',
          en: 'Alright, that\'s fair. Here are my name and number.',
          ne: 'ल ठिक छ, त्यो जायज हो। यहाँ मेरो नाम र फोन नम्बर छ।',
          focus: ['mein Name'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Calling 112 (the 5 W-questions) during a storm',
        ne: 'हुरीबतासमा ११२ इमर्जेन्सी फोन (५ W प्रश्न)',
      },
      setting: {
        en: 'After a NINA severe-weather alert, a cyclist slips on wet leaves — formal "Sie".',
        ne: 'NINA मौसम अलर्टपछि भिजेको सडकमा साइकल यात्री लड्दा — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'weather-elements',
      lines: [
        {
          id: 'd3-1',
          speaker: 'klein',
          de: 'Notruf 112, Feuerwehr und Rettungsdienst. Wo ist der Notfall?',
          en: 'Emergency 112, fire and ambulance service. Where is the emergency?',
          ne: 'इमर्जेन्सी ११२, दमकल तथा एम्बुलेन्स सेवा। घटना कहाँ भएको हो?',
          focus: ['Notruf 112', 'Wo ist der Notfall?'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'In Köln, Ecke Venloer Straße und Gürtel, ist ein Radfahrer im Unwetter gestürzt.',
          en: 'In Cologne, at the corner of Venloer Straße and Gürtel, a cyclist fell in the storm.',
          ne: 'कोलोनको Venloer Straße र Gürtel चोकमा हुरीबतासले एक साइकल यात्री लड्नुभयो।',
          focus: ['Ecke Venloer Straße', 'Unwetter'],
        },
        {
          id: 'd3-3',
          speaker: 'klein',
          de: 'Verstanden. Wie viele Verletzte? Ist die Person ansprechbar?',
          en: 'Got it. How many injured? Is the person responsive?',
          ne: 'बुझेँ। कति जना घाइते छन्? घाइते मान्छे बोल्न सक्ने अवस्थामा छन्?',
          focus: ['ansprechbar'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Eine Person. Er ist ansprechbar, aber sein Arm blutet ziemlich stark.',
          en: 'One person. He\'s responsive, but his arm is bleeding pretty heavily.',
          ne: 'एक जना। उहाँ होसमै हुनुहुन्छ, तर हातबाट निकै रगत बगिरहेको छ।',
          focus: ['blutet'],
        },
        {
          id: 'd3-5',
          speaker: 'klein',
          de: 'Der Krankenwagen fährt sofort los. Bitte bleiben Sie kurz für Rückfragen dran!',
          en: 'The ambulance is on its way right now. Please stay on the line for any follow-up questions!',
          ne: 'एम्बुलेन्स अहिले नै हिँड्यो। कृपया थप प्रश्नको लागि लाइन नकाट्नुहोस् है!',
          focus: ['Krankenwagen', 'für Rückfragen'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Alles klar, ich lege nicht auf und bleibe direkt bei ihm.',
          en: 'Understood, I won\'t hang up and I\'ll stay right with him.',
          ne: 'हस, म फोन काट्दिन अनि उहाँसँगै बसिरहन्छु।',
          focus: ['lege nicht auf'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-24-p-1',
      de: 'Ich hab heute Morgen meinen schwarzen Rucksack in der Linie 18 vergessen.',
      register: 'formal',
      en: 'I left my black backpack on line 18 this morning.',
      ne: 'आज बिहान मैले मेरो कालो झोला लाइन १८ मा बिर्सेँ।',
      note: {
        en: 'Give four quick facts: what, color, which line/place, and roughly what time.',
        ne: 'के हरायो, रङ कस्तो, कुन लाइन वा ठाउँ र कति बजे — यी चार कुरा स्पष्ट भन्नुहोस्।',
      },
    },
    {
      id: 'sf-24-p-2',
      de: 'Ich möchte eine Anzeige wegen Diebstahls erstatten.',
      register: 'formal',
      en: 'I\'d like to file a police report for theft.',
      ne: 'म चोरीको विषयमा पुलिस रिपोर्ट दर्ता गर्न चाहन्छु।',
      note: {
        en: 'You can often file a non-urgent Anzeige online via "Onlinewache" for insurance claims.',
        ne: 'बिमा दाबीको लागि धेरै राज्यमा "Onlinewache" बाट अनलाइन रिपोर्ट पनि गर्न मिल्छ।',
      },
    },
    {
      id: 'sf-24-p-3',
      de: 'Ich gebe am Telefon keine Daten raus. Auf Wiederhören!',
      spoken: 'Das klingt nach Betrug — ich leg auf!',
      register: 'formal',
      en: 'I don\'t give out personal data over the phone. Goodbye!',
      ne: 'म फोनमा कुनै निजी विवरण दिन्न। बिदा!',
      note: {
        en: 'Classic German scams pretend to be your bank, DHL, WhatsApp family, or fake police ("Enkeltrick"). Hang up instantly!',
        ne: 'नक्कली बैंक, DHL वा पुलिस बनेर आउने ठगी फोनमा नअल्झी तुरुन्त फोन काट्नुहोस्।',
      },
    },
    {
      id: 'sf-24-p-4',
      de: 'Lassen Sie mich bitte in Ruhe — ich möchte nicht reden!',
      spoken: 'Nein, danke — ich geh weiter!',
      register: 'formal',
      en: 'Please leave me alone — I don\'t want to talk!',
      ne: 'कृपया मलाई शान्तिले छोडिदिनुहोस् — म कुरा गर्न चाहन्न!',
      note: {
        en: 'Speak loudly and use formal "Sie" — it signals clearly to bystanders that you don\'t know the person!',
        ne: 'ठूलो स्वरमा "Sie" प्रयोग गरेर बोल्दा वरपरका मान्छेले पनि अपरिचित हो भनेर तुरुन्त बुझ्छन्।',
      },
    },
    {
      id: 'sf-24-p-5',
      de: 'Alles in Ordnung bei Ihnen? Sollen wir kurz die Daten austauschen?',
      register: 'formal',
      en: 'Are you alright? Shall we quickly exchange details?',
      ne: 'तपाईं ठिक हुनुहुन्छ? के हामी एकछिन विवरण साटासाट गरौँ?',
      note: {
        en: 'Check safety first, then calmly swap names, phone numbers, and insurance info.',
        ne: 'पहिले चोटपटक सोध्नुहोस्, त्यसपछि शान्तसँग नाम, फोन र बिमा विवरण साट्नुहोस्।',
      },
    },
    {
      id: 'sf-24-p-6',
      de: 'Ich unterschreibe vor Ort nichts — das klärt meine Versicherung.',
      register: 'formal',
      en: 'I\'m not signing anything on the spot — my insurance will sort it out.',
      ne: 'म घटनास्थलमा सही गर्दिन — बाँकी मेरो बिमाले हेर्छ।',
      note: {
        en: 'Never admit legal fault on the street; a private Haftpflichtversicherung handles damage claims.',
        ne: 'सडकमा कहिल्यै कानुनी दोष नस्वीकार्नुहोस्, त्यो काम बिमा कम्पनीले हेर्छ।',
      },
    },
    {
      id: 'sf-24-p-7',
      de: 'Notruf 112: Hier ist ein Unfall, Ecke Venloer Straße und Gürtel.',
      register: 'formal',
      en: 'Emergency 112: There\'s an accident at the corner of Venloer Straße and Gürtel.',
      ne: 'इमर्जेन्सी ११२: Venloer Straße र Gürtel चोकमा दुर्घटना भयो।',
      note: {
        en: 'Always lead a 112 call with "Wo?" (exact street + cross street or landmark).',
        ne: '११२ मा फोन गर्दा सधैं पहिले ठ्याक्कै ठाउँ ("Wo?") भन्नुहोस्।',
      },
    },
    {
      id: 'sf-24-p-8',
      de: 'Die Person ist ansprechbar und atmet normal.',
      register: 'formal',
      en: 'The person is responsive and breathing normally.',
      ne: 'घाइते मान्छे होसमा छन् र सामान्य रूपमा सास फेरिरहेका छन्।',
      note: {
        en: 'Dispatchers always ask if the injured person is conscious ("ansprechbar") and breathing.',
        ne: 'इमर्जेन्सी अपरेटरले सधैं घाइते होसमा छन् कि छैनन् भनेर सोध्छन्।',
      },
    },
    {
      id: 'sf-24-p-9',
      de: 'Ich bleibe dran für Rückfragen.',
      register: 'formal',
      en: 'I\'ll stay on the line for follow-up questions.',
      ne: 'थप प्रश्नको लागि म फोनमै बसिरहन्छु।',
      note: {
        en: 'The 5th W-question: "Warten auf Rückfragen!" Never hang up before the dispatcher ends the call.',
        ne: 'पाँचौँ नियम: अपरेटरले नभन्दासम्म फोन नकाट्नुहोस्! ("Warten auf Rückfragen!")',
      },
    },
    {
      id: 'sf-24-p-10',
      de: 'Für die Polizei wählt man in Deutschland die 110.',
      register: 'neutral',
      en: 'For the police in Germany you dial 110.',
      ne: 'जर्मनीमा पुलिस बोलाउन ११० डायल गरिन्छ।',
      note: {
        en: '110 = Police; 112 = Ambulance & Fire (works EU-wide, free even without credit).',
        ne: '११० = पुलिस; ११२ = एम्बुलेन्स र दमकल (युरोपभरि निःशुल्क चल्छ)।',
      },
    },
    {
      id: 'sf-24-p-11',
      de: 'Laut NINA-App gibt es heute Abend eine Unwetterwarnung.',
      register: 'informal',
      en: 'According to the NINA app, there\'s a severe weather warning tonight.',
      ne: 'NINA एपअनुसार आज बेलुका ठूलो हुरीबतास-वर्षाको चेतावनी छ।',
      note: {
        en: 'Install Germany\'s official NINA warning app for storm, flood, and rail disruption alerts.',
        ne: 'हुरीबतास, बाढी र स्थानीय अलर्टको लागि जर्मनीको आधिकारिक NINA एप राख्नु राम्रो।',
      },
    },
    {
      id: 'sf-24-p-12',
      de: 'Ich hab meine Bankkarte schon über die 116 116 sperren lassen.',
      register: 'neutral',
      en: 'I\'ve already blocked my bank card via 116 116.',
      ne: 'मैले ११६ ११६ मा फोन गरेर आफ्नो बैंक कार्ड ब्लक गरिसकेँ।',
      note: {
        en: '116 116 is Germany\'s free 24/7 central card-blocking hotline (Sperr-Notruf).',
        ne: 'बैंक कार्ड हरायो भने २४ सै घण्टा चल्ने ११६ ११६ नम्बरबाट तुरुन्त ब्लक गर्न मिल्छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'say',
      title: {
        en: 'The 5 W-Fragen for every 112 call in Germany',
        ne: '११२ इमर्जेन्सी फोनका ५ W नियम',
      },
      body: {
        en: 'Every schoolkid in Germany learns the 5 W-questions for calling 112. Even if your German feels shaky in a stressful moment, giving the exact location ("Wo?") first and staying on the line ("Warten") is what matters most — dispatchers will guide you step by step.',
        ne: 'जर्मनीमा सबैले ११२ को लागि ५ वटा W नियम सिक्छन्। आत्तिएको बेला जर्मन अड्किए पनि पहिले ठ्याक्कै ठाउँ ("Wo?") भन्नु र अपरेटरले नभन्दासम्म फोन नकाट्नु ("Warten") सबैभन्दा महत्त्वपूर्ण हो।',
      },
      table: {
        caption: {
          en: 'Die 5 W-Fragen beim Notruf 112',
          ne: '११२ फोन गर्दा सम्झिने ५ कुरा',
        },
        head: ['W-Frage', 'Meaning', 'Short example'],
        rows: [
          ['Wo?', 'Where?', 'Köln, Ecke Venloer Straße und Gürtel'],
          ['Was?', 'What happened?', 'Ein Fahrradunfall, jemand ist gestürzt'],
          ['Wie viele?', 'How many injured?', 'Eine Person ist verletzt'],
          ['Welche?', 'What kind of injury?', 'Der Arm blutet, Person ist ansprechbar'],
          ['Warten!', 'Wait for questions!', 'Never hang up until the dispatcher says so'],
        ],
      },
    },
    {
      kind: 'watch',
      title: {
        en: 'Use loud "Sie" to signal a boundary in public',
        ne: 'सडकमा असहज हुँदा ठूलो स्वरमा "Sie" किन भन्ने?',
      },
      body: {
        en: 'If a stranger makes you uncomfortable on the street or train, switch straight to loud, firm "Sie": "Lassen Sie mich bitte in Ruhe!" Using "Sie" immediately tells everyone nearby that you do NOT know this person, so bystanders step in much faster.',
        ne: 'बाटो वा रेलमा अपरिचित मान्छेले जिस्क्याए वा असहज बनाएमा तुरुन्त ठूलो स्वरमा "Sie" प्रयोग गरेर "Lassen Sie mich bitte in Ruhe!" भन्नुहोस्। "Sie" सुन्नेबित्तिकै वरपरका मान्छेले तपाईंले उसलाई चिन्नुहुन्न भनेर बुझ्छन् र मद्दत गर्न अगाडि आउँछन्।',
      },
      examples: [
        {
          de: 'Lassen Sie mich bitte in Ruhe!',
          en: 'Please leave me alone!',
          ne: 'कृपया मलाई शान्तिले छोडिदिनुहोस्!',
        },
        {
          de: 'Entschuldigung, können Sie mir kurz helfen?',
          en: 'Excuse me, could you quickly help me?',
          ne: 'माफ गर्नुहोस्, मलाई एकछिन सहयोग गर्नुहुन्छ?',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Polite apologizing vs. legal fault in Germany',
        ne: 'नेपाली बानीको "सरी" र जर्मनीमा बिमाको नियम',
      },
      body: {
        en: 'In Nepali culture we often blurt "मेरो गल्ती भयो, सरी!" just to calm tension after a bump. In Germany, a calm "Alles okay bei Ihnen?" shows real care without admitting legal fault. Let photos and your Haftpflichtversicherung sort out the cost fairly.',
        ne: 'हामी झगडा नहोस् भनेर तुरुन्त "मेरो गल्ती भयो" भनिदिने बानी हुन्छ। जर्मनीमा दुर्घटना वा ठोक्काइपछि पहिले चोटपटक सोध्नुहोस् ("Alles okay bei Ihnen?"), तर कागजमा दोष नस्वीकार्नुहोस् — त्यो काम बिमाले मिलाउँछ।',
      },
      examples: [
        {
          de: 'Alles okay bei Ihnen? Lassen Sie uns die Versicherungsdaten tauschen.',
          en: 'Are you okay? Let\'s swap insurance details.',
          ne: 'तपाईं ठिक हुनुहुन्छ? बिमा विवरण साटासाट गरौँ।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Bitte entfernen Sie sich unverzüglich von mir.',
      spoken: 'Lassen Sie mich bitte in Ruhe!',
      note: {
        en: 'Clear, loud, and firm — in public safety moments, directness protects you (or simply: "Nein, danke — ich geh weiter!").',
        ne: 'सडकमा सुरक्षाको कुरा आउँदा छोटो, स्पष्ट र ठूलो स्वर नै सबैभन्दा सुरक्षित हुन्छ (वा सहज रूपमा: "Nein, danke — ich geh weiter!")।',
      },
    },
    {
      textbook: 'Es tut mir furchtbar leid, das war meine Schuld.',
      spoken: 'Alles okay bei Ihnen? Lassen Sie uns kurz Fotos machen und die Versicherungsdaten tauschen.',
      note: {
        en: 'After any traffic bump, check safety first and let insurance decide fault — don\'t blurt legal admissions.',
        ne: 'साइकल वा गाडी ठोक्किँदा पहिले चोटपटक हेर्नुहोस् अनि दोषको निर्णय बिमालाई छोडिदिनुहोस्।',
      },
    },
    {
      textbook: 'Bitte wenden Sie sich an den medizinischen oder polizeilichen Notdienst.',
      spoken: 'Bei echten Notfällen immer 112 für Krankenwagen und Feuerwehr, 110 für die Polizei!',
      note: {
        en: '112 works EU-wide for ambulance & fire, 110 for police — on 112, ALWAYS say "Wo?" first and never hang up until the dispatcher says so.',
        ne: '११२ युरोपभरि एम्बुलेन्स र दमकलको लागि, ११० पुलिसको लागि — ११२ मा सधैं पहिले ठाउँ ("Wo?") भन्नुहोस् र अपरेटरले नभन्दासम्म फोन नकाट्नुहोस्।',
      },
    },
    {
      textbook: 'Ich vermute einen Betrugsversuch und beende das Gespräch.',
      spoken: 'Ich geb am Telefon keine Daten raus — auf Wiederhören!',
      note: {
        en: 'Don\'t debate with scammers — state one firm line and hang up immediately.',
        ne: 'ठगी फोनमा बहस नगर्नुहोस् — एउटै स्पष्ट वाक्य भनेर तुरुन्त फोन काट्नुहोस्।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-24-v-1',
      de: 'Fundbüro',
      article: 'das',
      plural: 'die Fundbüros',
      pos: 'noun',
      en: 'Lost & Found office',
      ne: 'हराएको सामान कार्यालय',
      example: {
        de: 'Viele verlorene Schlüssel landen am nächsten Tag im Fundbüro.',
        en: 'Many lost keys end up at the Lost & Found the next day.',
        ne: 'हराएका धेरै साँचो भोलिपल्ट Fundbüro मा पुग्छन्।',
      },
    },
    {
      id: 'sf-24-v-2',
      de: 'Betrug',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'scam / fraud',
      ne: 'ठगी',
      example: {
        de: 'SMS mit dubiosen DHL-Links sind fast immer Betrug.',
        en: 'Texts with shady DHL links are almost always a scam.',
        ne: 'शंकास्पद DHL लिङ्क भएका मेसेज प्रायः सधैं ठगी हुन्छन्।',
      },
    },
    {
      id: 'sf-24-v-3',
      de: 'Anzeige',
      article: 'die',
      plural: 'die Anzeigen',
      pos: 'noun',
      en: 'police report / complaint',
      ne: 'पुलिस रिपोर्ट / उजुरी',
      example: {
        de: 'Für die Versicherung musste ich eine Anzeige erstatten.',
        en: 'I had to file a police report for the insurance company.',
        ne: 'बिमाको लागि मैले पुलिस रिपोर्ट दर्ता गर्नुपर्यो।',
      },
    },
    {
      id: 'sf-24-v-4',
      de: 'Polizei',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'police',
      ne: 'प्रहरी / पुलिस',
      example: {
        de: 'Bei einem Einbruch ruft man sofort die Polizei unter 110.',
        en: 'In case of a break-in, call the police immediately on 110.',
        ne: 'चोरी वा तोडफोड हुँदा तुरुन्त ११० मा पुलिस बोलाइन्छ।',
      },
    },
    {
      id: 'sf-24-v-5',
      de: 'Notruf',
      article: 'der',
      plural: 'die Notrufe',
      pos: 'noun',
      en: 'emergency call',
      ne: 'इमर्जेन्सी फोन',
      example: {
        de: 'Der Notruf 112 funktioniert in ganz Europa kostenlos.',
        en: 'Emergency number 112 works free of charge across Europe.',
        ne: '११२ इमर्जेन्सी नम्बर युरोपभरि निःशुल्क चल्छ।',
      },
    },
    {
      id: 'sf-24-v-6',
      de: 'Krankenwagen',
      article: 'der',
      plural: 'die Krankenwagen',
      pos: 'noun',
      en: 'ambulance',
      ne: 'एम्बुलेन्स',
      example: {
        de: 'Der Krankenwagen ist in fünf Minuten da.',
        en: 'The ambulance will be here in five minutes.',
        ne: 'एम्बुलेन्स पाँच मिनेटमा आइपुग्छ।',
      },
    },
    {
      id: 'sf-24-v-7',
      de: 'Unfall',
      article: 'der',
      plural: 'die Unfälle',
      pos: 'noun',
      en: 'accident',
      ne: 'दुर्घटना',
      example: {
        de: 'Zum Glück wurde bei dem kleinen Unfall niemand verletzt.',
        en: 'Luckily nobody was hurt in the minor accident.',
        ne: 'भाग्यवश त्यो सानो दुर्घटनामा कसैलाई चोट लागेन।',
      },
    },
    {
      id: 'sf-24-v-8',
      de: 'Versicherung',
      article: 'die',
      plural: 'die Versicherungen',
      pos: 'noun',
      en: 'insurance',
      ne: 'बिमा',
      example: {
        de: 'Zum Glück übernimmt meine Versicherung den Schaden am Fahrrad.',
        en: 'Luckily my insurance covers the damage to the bike.',
        ne: 'भाग्यले मेरो बिमाले साइकलको क्षति बेहोर्छ।',
      },
    },
    {
      id: 'sf-24-v-9',
      de: 'Unwetterwarnung',
      article: 'die',
      plural: 'die Unwetterwarnungen',
      pos: 'noun',
      en: 'severe weather warning',
      ne: 'हुरीबतास-वर्षाको चेतावनी',
      example: {
        de: 'Bei einer Unwetterwarnung meidet man Parks besser.',
        en: 'During a severe weather warning it\'s best to avoid parks.',
        ne: 'हुरीबतासको चेतावनी हुँदा पार्कतिर नजानू नै सुरक्षित हुन्छ।',
      },
    },
    {
      id: 'sf-24-v-10',
      de: 'ansprechbar',
      pos: 'adj',
      en: 'conscious / responsive',
      ne: 'होसमा भएको / बोल्न सक्ने',
      example: {
        de: 'Der gestürzte Radfahrer ist wach und ansprechbar.',
        en: 'The fallen cyclist is awake and responsive.',
        ne: 'लडेका साइकल यात्री होसमा छन् र कुरा बुझिरहेका छन्।',
      },
    },
    {
      id: 'sf-24-v-11',
      de: 'melden',
      pos: 'verb',
      en: 'to report',
      ne: 'खबर गर्नु / टिपाउनु',
      example: {
        de: 'Ich möchte einen verlorenen Rucksack melden.',
        en: 'I\'d like to report a lost backpack.',
        ne: 'म हराएको झोलाको विवरण टिपाउन चाहन्छु।',
      },
    },
    {
      id: 'sf-24-v-12',
      de: 'auflegen',
      pos: 'verb',
      en: 'to hang up (the phone)',
      ne: 'फोन काट्नु',
      example: {
        de: 'Bei einem Betrugsanruf sollte man sofort auflegen.',
        en: 'On a scam call you should hang up right away.',
        ne: 'ठगी फोन आयो भने तुरुन्त फोन काटिहाल्नुपर्छ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'A fake "bank" caller pressures you for your TAN/PIN. Shut the call down immediately.',
        ne: 'नक्कली बैंकबाट फोन गरेर तुरुन्त PIN माग्छन्। कडा भएर फोन काट्नुहोस्।',
      },
      cue: { de: 'Guten Tag, Ihre Bank hier — nennen Sie mir sofort Ihre PIN zur Sperrung!', speaker: 'schmidt' },
      model: { de: 'Ich gebe am Telefon keine Daten raus. Auf Wiederhören!', speaker: 'lakshmi' },
      explain: {
        en: 'Zero hesitation, zero arguing — state your boundary and hang up.',
        ne: 'अलमल नगरी एउटै स्पष्ट वाक्य भनेर फोन काटिहाल्नुहोस्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Someone won\'t stop bothering you at the tram stop. Set a loud, firm boundary with "Sie".',
        ne: 'ट्राम स्टपमा अपरिचित मान्छेले जिस्क्याइरहन्छ। ठूलो स्वरमा "Sie" प्रयोग गरी रोक्नुहोस्।',
      },
      cue: { de: 'Hey, komm schon, warum läufst du weg? Red doch kurz mit mir!', speaker: 'schmidt' },
      model: { de: 'Lassen Sie mich bitte in Ruhe — ich möchte nicht reden!', speaker: 'lakshmi' },
      explain: {
        en: 'Formal "Sie" + clear volume alerts everyone nearby that this is unwanted.',
        ne: '"Sie" र स्पष्ट स्वरले वरपरका मान्छेलाई पनि तुरुन्त संकेत दिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You call 112 after a cyclist falls. Answer the dispatcher\'s first question with the exact location.',
        ne: 'साइकल यात्री लडेपछि ११२ मा फोन गर्नुभयो। अपरेटरको पहिलो प्रश्नमा ठ्याक्कै ठाउँ र घटना भन्नुहोस्।',
      },
      cue: { de: 'Notruf 112, wo ist der Notfall?', speaker: 'klein' },
      model: { de: 'In Köln, Ecke Venloer Straße und Gürtel — ein Radfahrer ist gestürzt.', speaker: 'lakshmi' },
      explain: {
        en: 'Street + cross street first ("Wo?"), then a one-phrase summary of what happened ("Was?").',
        ne: 'पहिले चोक/सडकको नाम ("Wo?"), अनि छोटकरीमा के भयो ("Was?")।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'After a minor bike bump, the other cyclist demands you sign a fault note. Stay calm and suggest insurance exchange.',
        ne: 'सानो साइकल ठोक्काइपछि अर्को मान्छेले दोष स्वीकारेर सही गर भन्छ। शान्तसँग अस्वीकार गरी बिमा विवरण साट्ने प्रस्ताव राख्नुहोस्।',
      },
      cue: { de: 'Schreiben Sie mir jetzt auf, dass das Ihre Schuld war!', speaker: 'schmidt' },
      model: { de: 'Ich unterschreibe vor Ort nichts. Lassen Sie uns Fotos machen und Versicherungsdaten tauschen.', speaker: 'lakshmi' },
      explain: {
        en: 'Calm, fair, and protects you legally in Germany.',
        ne: 'शान्त र जायज तरिकाले आफ्नो कानुनी सुरक्षा गर्ने उत्तम जवाफ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You forgot your black backpack on tram line 18. Report it cleanly to the Fundbüro.',
        ne: 'लाइन १८ ट्राममा कालो झोला छुट्यो। Fundbüro मा स्पष्ट विवरण टिपाउनुहोस्।',
      },
      cue: { de: 'Fundbüro Köln, wie kann ich Ihnen helfen?', speaker: 'schmidt' },
      model: { de: 'Ich hab heute Morgen meinen schwarzen Rucksack in der Linie 18 vergessen.', speaker: 'lakshmi' },
      explain: {
        en: 'Includes time, color, item, and line number in a single crisp sentence.',
        ne: 'समय, रङ, सामान र लाइन नम्बर एउटै छोटो वाक्यमा अटाउँछ।',
      },
    },
  ],

  mission: {
    en: 'Save three emergency numbers in your phone — 112 (Ambulance/Fire), 110 (Police), and 116 116 (Block Bank Card) — and practice saying your own street address aloud clearly for a 112 "Wo?" answer.',
    ne: 'फोनमा तीन नम्बर सेभ गर्नुहोस् — ११२ (एम्बुलेन्स/दमकल), ११० (पुलिस), ११६ ११६ (बैंक कार्ड ब्लक) — अनि ११२ को "Wo?" प्रश्नको लागि आफ्नो घरको ठेगाना स्पष्ट ठूलो स्वरले बोलेर अभ्यास गर्नुहोस्।',
  },
};
