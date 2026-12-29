// Part II · Chapter 16 — Bank, Karte, IBAN & Verträge kündigen
export default {
  id: 'sf-16',
  level: 'II',
  unit: 'alltag-unterwegs',
  status: 'ready',
  scene: 'bank-post-desk',
  title: {
    de: 'Bank, Karte, IBAN & Verträge kündigen',
    en: 'Banking, Girocard, PayPal & Canceling Contracts',
    ne: 'बैंक खाता, कार्ड, IBAN र सम्झौता रद्द',
  },

  canDo: [
    {
      en: 'Open a student bank account and ask clearly about fees, Girocard, and standing orders.',
      ne: 'विद्यार्थी बैंक खाता खोल्दा शुल्क, Girocard र नियमित भाडा भुक्तानीबारे स्पष्ट सोध्न सक्छु।',
    },
    {
      en: 'Split everyday costs smoothly with friends using PayPal or IBAN.',
      ne: 'साथीहरूसँग PayPal वा IBAN बाट सजिलै खर्च बाँड्न र पैसा पठाउन सक्छु।',
    },
    {
      en: 'Flag a double bank charge calmly and cancel contracts before the German deadline.',
      ne: 'खाताबाट दोहोरो पैसा काटिँदा शान्तसँग कुरा गर्न र म्यादअघि नै सम्झौता रद्द गर्न सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi opens a free student Girokonto in Köln, splits concert tickets with Jonas on PayPal, and handles a gym double charge calmly on the phone. In Germany, cash still pops up at small shops, and canceling any contract on time always needs written proof.',
    ne: 'लक्ष्मी कोलोनमा निःशुल्क विद्यार्थी Girokonto खोल्छिन्, जोनाससँग PayPal मा कन्सर्ट टिकटको पैसा बाँड्छिन् र जिमबाट दोहोरो पैसा काटिँदा फोनमा शान्तसँग मिलाउँछिन्। जर्मनीका साना पसलमा अझै नगद चाहिन सक्छ र कुनै पनि सम्झौता समयमै रद्द गर्दा लिखित पुष्टि माग्नुपर्छ।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'At the bank: opening a Girokonto',
        ne: 'बैंकमा विद्यार्थी खाता खोल्ने',
      },
      setting: {
        en: 'At a local bank branch in Köln — formal "Sie" with bank advisor Herr Schmidt.',
        ne: 'कोलोनको बैंक शाखामा — बैंक कर्मचारी हेर श्मिटसँग औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'bank-post-desk',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lakshmi',
          de: 'Guten Tag! Ich möchte gern ein Girokonto für Studierende eröffnen.',
          en: 'Hello! I would like to open a student checking account.',
          ne: 'नमस्ते! म एउटा विद्यार्थी Girokonto खोल्न चाहन्छु।',
          focus: ['Girokonto'],
        },
        {
          id: 'd1-2',
          speaker: 'schmidt',
          de: 'Sehr gern! Für Studierende fallen bei uns keine Kontoführungsgebühren an.',
          spoken: 'Sehr gern! Für Studierende ist das Konto bei uns komplett kostenlos.',
          en: 'Gladly! For students, we charge no account maintenance fees.',
          ne: 'हजुर, पक्कै! विद्यार्थीका लागि हाम्रोमा खाता शुल्क लाग्दैन।',
          focus: ['Kontoführungsgebühren'],
        },
        {
          id: 'd1-3',
          speaker: 'lakshmi',
          de: 'Super! Bekomme ich eine Girocard oder eine Visa-Debitkarte dazu?',
          en: 'Great! Do I get a Girocard or a Visa debit card with it?',
          ne: 'बढिया! यससँगै Girocard कि Visa डेबिट कार्ड पाइन्छ?',
          focus: ['Girocard'],
        },
        {
          id: 'd1-4',
          speaker: 'schmidt',
          de: 'Beides ist möglich. Für kleine Läden ist die Girocard sehr praktisch.',
          en: 'Both are possible. For small shops, the Girocard is very handy.',
          ne: 'दुवै मिल्छ। साना पसलहरूमा चाहिँ Girocard एकदमै काम लाग्छ।',
          focus: ['Girocard'],
        },
        {
          id: 'd1-5',
          speaker: 'lakshmi',
          de: 'Gut zu wissen! Kann ich gleich einen Dauerauftrag für die Miete einrichten?',
          en: 'Good to know! Can I set up a standing order for rent right away?',
          ne: 'जान्नु राम्रो भयो! भाडाको लागि अहिल्यै Dauerauftrag मिलाउन मिल्छ?',
          focus: ['Dauerauftrag'],
        },
        {
          id: 'd1-6',
          speaker: 'schmidt',
          de: 'Klar, sobald Ihre IBAN aktiv ist, geht das ganz einfach online.',
          en: 'Sure, as soon as your IBAN is active, you can do it easily online.',
          ne: 'मिल्छ, तपाईंको IBAN सुरु हुनेबित्तिकै अनलाइनबाटै सजिलै गर्न सकिन्छ।',
          focus: ['IBAN'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Disputing a double charge & canceling a contract',
        ne: 'दोहोरो पैसा काटिँदा र जिम सदस्यता रद्द गर्दा',
      },
      setting: {
        en: 'Calling the gym hotline about an accidental double debit — calm, clear "Sie".',
        ne: 'जिमको हेल्पलाइनमा दोहोरो पैसा काटिएको कुरा मिलाउँदै — शान्त र स्पष्ट "Sie"।',
      },
      register: 'formal',
      scene: 'phone-call',
      lines: [
        {
          id: 'd2-1',
          speaker: 'weber',
          de: 'FitKöln Kundenservice, Weber am Apparat. Wie kann ich Ihnen helfen?',
          en: 'FitKöln customer service, Weber speaking. How can I help you?',
          ne: 'FitKöln कस्टमर सर्भिस, म वेबर बोल्दै छु। के सहयोग गरौँ?',
          focus: ['am Apparat'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Guten Tag! Mein Beitrag wurde diesen Monat leider doppelt abgebucht.',
          spoken: 'Hallo! Bei mir wurde der Betrag diesen Monat leider doppelt abgebucht.',
          en: 'Hello! Unfortunately, my membership fee was debited twice this month.',
          ne: 'नमस्ते! यो महिना मेरो शुल्क दुई पटक काटिएछ।',
          focus: ['doppelt abgebucht'],
        },
        {
          id: 'd2-3',
          speaker: 'weber',
          de: 'Oh, entschuldigen Sie! Ich prüfe das sofort und buche die doppelte Lastschrift zurück.',
          en: 'Oh, my apologies! I will check right away and reverse the duplicate direct debit.',
          ne: 'ओहो, माफ गर्नुहोला! म अहिले नै हेरेर दोहोरो काटिएको रकम फिर्ता गरिदिन्छु।',
          focus: ['Lastschrift'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Danke! Und ich möchte meinen Vertrag bitte fristgerecht zum Monatsende kündigen.',
          en: 'Thanks! And I would like to cancel my contract on time for month-end.',
          ne: 'धन्यवाद! अनि म मेरो सम्झौता म्यादभित्रै महिनाको अन्त्यमा रद्द गर्न चाहन्छु।',
          focus: ['fristgerecht', 'kündigen'],
        },
        {
          id: 'd2-5',
          speaker: 'weber',
          de: 'Kein Problem, ich trage die Kündigung ein. Brauchen Sie noch etwas?',
          en: 'No problem, I am entering the cancellation. Do you need anything else?',
          ne: 'केही छैन, मैले रद्दको विवरण चढाइदिएँ। अरू केही चाहिन्छ?',
          focus: ['Kündigung'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Ja, schicken Sie mir bitte eine schriftliche Kündigungsbestätigung per E-Mail?',
          spoken: 'Ja, schicken Sie mir das bitte kurz schriftlich per Mail als Bestätigung?',
          en: 'Yes, could you please email me a written cancellation confirmation?',
          ne: 'हजुर, इमेलमा लिखित रद्द पुष्टि (Kündigungsbestätigung) पठाइदिनुहुन्छ?',
          focus: ['Kündigungsbestätigung'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Splitting group costs via PayPal',
        ne: 'साथीहरूसँग PayPal मा खर्च बाँड्ने',
      },
      setting: {
        en: 'Chatting with Jonas after he bought group concert tickets — casual "du".',
        ne: 'जोनासले सबैको कन्सर्ट टिकट किनिदिएपछि कुराकानी — सहज "du"।',
      },
      register: 'informal',
      scene: 'texting-email',
      lines: [
        {
          id: 'd3-1',
          speaker: 'jonas',
          de: 'Hey Lakshmi, ich hab die Konzerttickets für uns alle vorgestreckt.',
          en: 'Hey Lakshmi, I fronted the money for all our concert tickets.',
          ne: 'हे लक्ष्मी, हामी सबैको कन्सर्ट टिकटको पैसा मैले तिरिदिएको छु।',
          focus: ['vorgestreckt'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Mega, danke dir! Wie viel bekommst du noch von mir?',
          spoken: 'Mega, danke! Was kriegst du noch von mir?',
          en: 'Awesome, thanks! How much do I owe you?',
          ne: 'बबाल, धन्यवाद है! मैले तिमीलाई कति दिनुपर्ने भयो?',
          focus: ['Wie viel bekommst du'],
        },
        {
          id: 'd3-3',
          speaker: 'jonas',
          de: 'Genau achtundzwanzig Euro fünfzig. Kein Stress, irgendwann diese Woche reicht.',
          en: 'Exactly twenty-eight euros fifty. No rush, anytime this week is fine.',
          ne: 'ठ्याक्कै अट्ठाइस युरो पचास सेन्ट। हतार छैन, यो हप्ता जहिले दिए नि हुन्छ।',
          focus: ['Kein Stress'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Schick mir kurz dein PayPal, ich schick\'s dir gleich rüber!',
          spoken: 'Schick mal dein PayPal, ich paypal dir das gleich!',
          en: 'Send me your PayPal real quick, I will send it right over!',
          ne: 'तिम्रो PayPal पठाऊ न, म अहिले नै पठाइदिन्छु!',
          focus: ['ich schick\'s dir gleich rüber'],
        },
        {
          id: 'd3-5',
          speaker: 'jonas',
          de: 'Klar, ist meine normale Mailadresse. Oder lieber meine IBAN?',
          en: 'Sure, it is my regular email address. Or would you rather have my IBAN?',
          ne: 'हुन्छ, मेरो उही इमेल हो। कि मेरो IBAN नै पठाऊँ?',
          focus: ['IBAN'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'PayPal ist super, schon raus! Sag Bescheid, wenn\'s angekommen ist.',
          en: 'PayPal is great, already sent! Let me know once it arrives.',
          ne: 'PayPal नै सजिलो, पठाइसकेँ! आयो भने खबर गर है।',
          focus: ['schon raus'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-16-p-1',
      de: 'Kann man hier mit Karte zahlen oder nur bar?',
      spoken: 'Geht hier Karte oder nur bar?',
      register: 'neutral',
      en: 'Can I pay by card here or is it cash only?',
      ne: 'यहाँ कार्ड चल्छ कि नगद मात्र?',
      note: {
        en: 'Ask this before ordering at small bakeries, Döner shops, or kiosks.',
        ne: 'साना बेकरी, डोनर पसल वा किओस्कमा अर्डर गर्नुअघि यो सोध्नु बुद्धिमानी हुन्छ।',
      },
    },
    {
      id: 'sf-16-p-2',
      de: 'Kann man auch unter zehn Euro mit Karte zahlen?',
      spoken: 'Geht Karte auch unter zehn Euro?',
      register: 'neutral',
      en: 'Can I pay by card under ten euros too?',
      ne: 'दस युरोभन्दा कममा पनि कार्ड चल्छ?',
      note: {
        en: 'Many small German shops set a 5 € or 10 € card minimum.',
        ne: 'जर्मनीका धेरै साना पसलमा ५ वा १० युरोभन्दा माथि मात्र कार्ड लिने चलन छ।',
      },
    },
    {
      id: 'sf-16-p-3',
      de: 'Ist das Girokonto für Studierende kostenlos?',
      register: 'formal',
      en: 'Is the checking account free for students?',
      ne: 'विद्यार्थीका लागि यो बैंक खाता निःशुल्क छ?',
      note: {
        en: 'Most German banks waive monthly fees if you show your student ID.',
        ne: 'विद्यार्थी परिचयपत्र देखाउँदा धेरैजसो जर्मन बैंकमा मासिक शुल्क लाग्दैन।',
      },
    },
    {
      id: 'sf-16-p-4',
      de: 'Schick mir einfach dein PayPal, ich schick\'s dir gleich rüber!',
      spoken: 'Ich paypal dir das gleich!',
      register: 'informal',
      en: 'Just send me your PayPal, I will shoot it right over!',
      ne: 'तिम्रो PayPal पठाऊ न, म अहिले नै पठाइदिन्छु!',
      note: {
        en: 'Germans constantly use "paypalen" as an everyday verb among friends.',
        ne: 'साथीभाइबीच जर्मनीमा PayPal बाट पैसा पठाउने चलन एकदमै सामान्य छ।',
      },
    },
    {
      id: 'sf-16-p-5',
      de: 'Schickst du mir deine IBAN? Ich überweise dir das sofort.',
      spoken: 'Schick mal deine IBAN, ich überweis dir das gleich.',
      register: 'informal',
      en: 'Can you send me your IBAN? I will transfer it to you right away.',
      ne: 'तिम्रो IBAN पठाउँछौ? म तुरुन्तै ट्रान्सफर गरिदिन्छु।',
      note: {
        en: 'Standard way to split rent, WG utilities, or shared groceries.',
        ne: 'कोठा भाडा, WG खर्च वा साझा किनमेलको पैसा तिर्न यो धेरै प्रयोग हुन्छ।',
      },
    },
    {
      id: 'sf-16-p-6',
      de: 'Bei mir wurde der Betrag leider doppelt abgebucht.',
      spoken: 'Da stimmt was nicht — das wurde doppelt abgebucht.',
      register: 'formal',
      en: 'Unfortunately, the amount was charged twice on my account.',
      ne: 'मेरो खाताबाट यो रकम दुई पटक काटिएछ।',
      note: {
        en: 'Calm and factual — works on hotlines, in emails, or at bank counters.',
        ne: 'नरिसाई सीधा तथ्य राख्दा कस्टमर केयरले छिटो काम गरिदिन्छ।',
      },
    },
    {
      id: 'sf-16-p-7',
      de: 'Können Sie das bitte kurz prüfen?',
      register: 'formal',
      en: 'Could you please check that briefly?',
      ne: 'यो एकचोटि हेरिदिनुहुन्छ?',
      note: {
        en: 'Polite, firm phrase when a bill or debit looks wrong.',
        ne: 'बिल वा बैंक कटौतीमा गल्ती देखिँदा विनम्र तर स्पष्ट भएर सोध्ने तरिका।',
      },
    },
    {
      id: 'sf-16-p-8',
      de: 'Ich möchte meinen Vertrag fristgerecht kündigen.',
      register: 'formal',
      en: 'I would like to cancel my contract before the deadline.',
      ne: 'म मेरो सम्झौता म्यादभित्रै रद्द गर्न चाहन्छु।',
      note: {
        en: 'Key phrase for gyms, mobile plans, transit passes, and streaming.',
        ne: 'जिम, सिम कार्ड, इन्टरनेट वा अन्य सदस्यता रद्द गर्दा यही वाक्य काम लाग्छ।',
      },
    },
    {
      id: 'sf-16-p-9',
      de: 'Schicken Sie mir bitte eine schriftliche Bestätigung?',
      spoken: 'Krieg ich das bitte kurz schriftlich per Mail?',
      register: 'formal',
      en: 'Could you please send me a written confirmation?',
      ne: 'मलाई यसको लिखित पुष्टि पठाइदिनुहुन्छ?',
      note: {
        en: 'Never rely on a verbal "Okay, canceled" — always get email proof.',
        ne: 'मुखले "रद्द भयो" भनेको भर नपर्नुहोस् — सधैँ इमेलमा प्रमाण माग्नुहोस्।',
      },
    },
    {
      id: 'sf-16-p-10',
      de: 'Wie lang ist hier die Kündigungsfrist?',
      register: 'formal',
      en: 'How long is the notice period here?',
      ne: 'यहाँ सम्झौता रद्द गर्ने म्याद कति समयअघि हुन्छ?',
      note: {
        en: 'Always ask BEFORE signing a phone, gym, or internet contract.',
        ne: 'फोन, जिम वा इन्टरनेटमा सही गर्नुअघि नै यो सोधेर पक्का गर्नुहोस्।',
      },
    },
    {
      id: 'sf-16-p-11',
      de: 'Was bekommst du noch von mir?',
      spoken: 'Was kriegst du von mir?',
      register: 'informal',
      en: 'How much do I owe you?',
      ne: 'मैले तिमीलाई कति दिनुपर्ने भयो?',
      note: {
        en: 'Warm, natural way to settle up after a friend pays for drinks or tickets.',
        ne: 'साथीले टिकट वा खाजाको पैसा तिरिदिएपछि हिसाब माग्ने मीठो तरिका।',
      },
    },
  ],

  theory: [
    {
      kind: 'nepali',
      title: {
        en: 'Why Germany still loves cash (even when Nepal has QR everywhere)',
        ne: 'नेपालमा जता नि QR चल्दा जर्मनीमा अझै नगद किन चाहिन्छ?',
      },
      body: {
        en: 'Coming from Kathmandu where Fonepay and eSewa QR codes work even at tiny tea stalls, Germany can surprise you! Big supermarkets take Visa/Apple Pay smoothly, but small bakeries, Döner places, and local cafés still often say "Nur bar!" (cash only) or only accept the German Girocard (EC-Karte).\n\nCarry a 20 € note in your wallet as backup, and use PayPal ("Freunde & Familie") for splitting bills with friends.',
        ne: 'काठमाडौंमा सानो चिया पसलमा समेत Fonepay र eSewa चल्ने बानी परेकालाई जर्मनी अचम्म लाग्न सक्छ! ठूला सुपरमार्केटमा कार्ड र Apple Pay सजिलै चल्छ, तर साना बेकरी, डोनर पसल र स्थानीय पसलमा अझै "Nur bar!" (नगद मात्र) वा जर्मन Girocard मात्र चल्ने हुन सक्छ।\n\nत्यसैले पर्समा सधैँ २० युरो जति नगद राख्नुहोस्, अनि साथीहरूसँग खर्च बाँड्न PayPal प्रयोग गर्नुहोस्।',
      },
      examples: [
        {
          de: 'Geht hier Karte oder nur bar?',
          en: 'Do you take card here or cash only?',
          ne: 'यहाँ कार्ड चल्छ कि नगद मात्र?',
        },
        {
          de: 'Leider erst ab zehn Euro mit Karte.',
          en: 'Sorry, card only from ten euros up.',
          ne: 'माफ गर्नुहोला, दस युरोभन्दा माथि मात्र कार्ड चल्छ।',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'Respect the Kündigungsfrist — and get written proof',
        ne: 'सम्झौता रद्द गर्ने म्याद (Kündigungsfrist) र लिखित प्रमाण कहिल्यै नबिर्सनुहोस्',
      },
      body: {
        en: 'German contracts (gym, mobile SIM, BahnCard, Wi-Fi) often renew automatically if you miss the notice period (Kündigungsfrist). Most online subscriptions now have a mandatory "Kündigungsbutton" on their website or accept email (Textform). Even if someone on the phone says "Everything is canceled!", always get a written Kündigungsbestätigung by email and save it.',
        ne: 'जर्मनीमा जिम, मोबाइल सिम, BahnCard वा इन्टरनेटका सम्झौता म्यादभित्र रद्द नगरे आफैँ नवीकरण हुन्छन्। आजकल धेरैजसो अनलाइन सेवामा वेबसाइटमै अनिवार्य "Kündigungsbutton" वा इमेल (Textform) बाट रद्द गर्न मिल्छ। फोनमा कर्मचारीले "रद्द भयो" भने पनि इमेलमा लिखित Kündigungsbestätigung नआएसम्म ढुक्क नहुनुहोस् र त्यो इमेल सुरक्षित राख्नुहोस्।',
      },
      examples: [
        {
          de: 'Ich möchte meinen Vertrag fristgerecht kündigen.',
          en: 'I would like to cancel my contract before the deadline.',
          ne: 'म मेरो सम्झौता म्यादभित्रै रद्द गर्न चाहन्छु।',
        },
        {
          de: 'Bitte bestätigen Sie mir die Kündigung schriftlich.',
          en: 'Please confirm the cancellation in writing.',
          ne: 'रद्द भएको कुरा लिखित रूपमा पुष्टि गरिदिनुहोस् है।',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'Four everyday German banking words to master fast',
        ne: 'जर्मन बैंकमा हरेक हप्ता सुनिने चार मुख्य शब्द',
      },
      body: {
        en: 'German banking is built around four simple terms instead of checks or cash deposits. Knowing the difference between a transfer you send (Überweisung) and an automatic pull (Lastschrift) saves huge headaches.',
        ne: 'जर्मनीमा चेक वा बैंक लाइनमा बसेर पैसा जम्मा गर्ने चलन कम छ। आफैँ पैसा पठाउने (Überweisung) र कम्पनीले आफैँ काट्ने (Lastschrift) बीचको फरक बुझ्नुभयो भने धेरै झन्झट टर्छ।',
      },
      table: {
        caption: {
          en: 'Your four core banking actions',
          ne: 'चार मुख्य बैंकिङ शब्द',
        },
        head: ['Wort', 'Meaning', 'Real-life use'],
        rows: [
          ['Überweisung', 'One-time bank transfer', 'Paying a deposit or friend via IBAN'],
          ['Dauerauftrag', 'Automatic monthly transfer', 'Monthly WG rent on the 1st'],
          ['Lastschrift', 'Direct debit (company pulls)', 'Gym, health insurance, mobile bill'],
          ['Girocard', 'German debit bank card', 'Accepted almost everywhere cards work'],
        ],
      },
    },
  ],

  realTalk: [
    {
      textbook: 'Akzeptieren Sie elektronische Zahlungsmittel?',
      spoken: 'Geht hier Karte? Auch unter zehn Euro?',
      note: {
        en: 'Nobody says "elektronische Zahlungsmittel" at a counter — "Geht hier Karte?" is short and natural.',
        ne: 'काउन्टरमा लामो किताबी वाक्य कोही बोल्दैनन् — "Geht hier Karte?" छोटो र स्वाभाविक हुन्छ।',
      },
    },
    {
      textbook: 'Ich werde Ihnen das Geld umgehend überweisen.',
      spoken: 'Ich paypal dir das gleich — oder ich überweis es dir sofort.',
      note: {
        en: 'Students casually turn PayPal into a German verb ("paypalen") and drop the final -e on "überweis".',
        ne: 'विद्यार्थीहरू PayPal लाई नै क्रिया बनाएर "Ich paypal dir das" भन्छन्।',
      },
    },
    {
      textbook: 'Hiermit widerspreche ich der Abbuchung.',
      spoken: 'Können Sie das bitte kurz prüfen? Da stimmt was nicht mit der Abbuchung.',
      note: {
        en: 'Save formal legal phrasing for letters — a calm, factual tone gets faster fixes on German hotlines.',
        ne: 'कानुनी जस्तो भाषा चिठीका लागि मात्र हो — फोनमा शान्त र स्पष्ट बोल्दा छिटो काम बन्छ।',
      },
    },
    {
      textbook: 'Ich bitte um eine schriftliche Bestätigung meiner Kündigung.',
      spoken: 'Schicken Sie mir das bitte kurz per Mail als Bestätigung?',
      note: {
        en: 'Friendly and crystal clear at the end of a cancellation call.',
        ne: 'रद्द गर्ने कलको अन्त्यमा इमेल पुष्टि माग्ने सहज र स्पष्ट तरिका।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-16-v-1',
      de: 'Girokonto',
      article: 'das',
      plural: 'die Girokonten',
      pos: 'noun',
      en: 'checking / current account',
      ne: 'दैनिक कारोबारको बैंक खाता',
      example: {
        de: 'Ich möchte ein kostenloses Girokonto für Studierende eröffnen.',
        en: 'I want to open a free checking account for students.',
        ne: 'म विद्यार्थीका लागि निःशुल्क Girokonto खोल्न चाहन्छु।',
      },
    },
    {
      id: 'sf-16-v-2',
      de: 'Bargeld',
      article: 'das',
      plural: '—',
      pos: 'noun',
      en: 'cash',
      ne: 'नगद पैसा',
      example: {
        de: 'Hast du ein bisschen Bargeld für die Bäckerei dabei?',
        en: 'Do you have a bit of cash on you for the bakery?',
        ne: 'बेकरीका लागि तिमीसँग अलिअलि नगद छ?',
      },
    },
    {
      id: 'sf-16-v-3',
      de: 'Girocard',
      article: 'die',
      plural: 'die Girocards',
      pos: 'noun',
      en: 'German bank debit card',
      ne: 'जर्मन बैंकको डेबिट कार्ड (Girocard)',
      example: {
        de: 'In diesem kleinen Laden funktioniert nur die Girocard.',
        en: 'Only the Girocard works in this small shop.',
        ne: 'यो सानो पसलमा Girocard मात्र चल्छ।',
      },
    },
    {
      id: 'sf-16-v-4',
      de: 'Überweisung',
      article: 'die',
      plural: 'die Überweisungen',
      pos: 'noun',
      en: 'bank transfer',
      ne: 'बैंक ट्रान्सफर',
      example: {
        de: 'Die Überweisung per IBAN dauert meistens einen Tag.',
        en: 'A bank transfer via IBAN usually takes one day.',
        ne: 'IBAN बाट बैंक ट्रान्सफर हुन प्रायः एक दिन लाग्छ।',
      },
    },
    {
      id: 'sf-16-v-5',
      de: 'Lastschrift',
      article: 'die',
      plural: 'die Lastschriften',
      pos: 'noun',
      en: 'direct debit',
      ne: 'खाताबाट स्वतः पैसा कट्ने प्रणाली',
      example: {
        de: 'Mein Handyvertrag wird jeden Monat per Lastschrift bezahlt.',
        en: 'My phone plan is paid every month by direct debit.',
        ne: 'मेरो मोबाइल बिल हरेक महिना Lastschrift बाट आफैँ काटिन्छ।',
      },
    },
    {
      id: 'sf-16-v-6',
      de: 'Gebühr',
      article: 'die',
      plural: 'die Gebühren',
      pos: 'noun',
      en: 'fee / charge',
      ne: 'शुल्क',
      example: {
        de: 'Muss ich für die Karte eine monatliche Gebühr zahlen?',
        en: 'Do I have to pay a monthly fee for the card?',
        ne: 'के मैले कार्डको मासिक शुल्क तिर्नुपर्छ?',
      },
    },
    {
      id: 'sf-16-v-7',
      de: 'Vertrag',
      article: 'der',
      plural: 'die Verträge',
      pos: 'noun',
      en: 'contract',
      ne: 'सम्झौता',
      example: {
        de: 'Lies den Vertrag vor der Unterschrift genau durch.',
        en: 'Read the contract carefully before signing.',
        ne: 'सही गर्नुअघि सम्झौता राम्ररी पढ।',
      },
    },
    {
      id: 'sf-16-v-8',
      de: 'Kündigung',
      article: 'die',
      plural: 'die Kündigungen',
      pos: 'noun',
      en: 'cancellation / notice',
      ne: 'सम्झौता रद्द',
      example: {
        de: 'Ich schicke die Kündigung heute noch per E-Mail raus.',
        en: 'I am sending out the cancellation by email today.',
        ne: 'म आजै इमेलबाट रद्दको निवेदन पठाउँदै छु।',
      },
    },
    {
      id: 'sf-16-v-9',
      de: 'Frist',
      article: 'die',
      plural: 'die Fristen',
      pos: 'noun',
      en: 'deadline / notice period',
      ne: 'अन्तिम म्याद',
      example: {
        de: 'Die Frist für die Kündigung endet am Freitag.',
        en: 'The deadline for canceling ends on Friday.',
        ne: 'सम्झौता रद्द गर्ने म्याद शुक्रबार सकिन्छ।',
      },
    },
    {
      id: 'sf-16-v-10',
      de: 'Bestätigung',
      article: 'die',
      plural: 'die Bestätigungen',
      pos: 'noun',
      en: 'confirmation',
      ne: 'पुष्टि / प्रमाण',
      example: {
        de: 'Hast du schon eine Bestätigung per Mail bekommen?',
        en: 'Have you already received a confirmation by email?',
        ne: 'तिमीले इमेलमा पुष्टि पाइसक्यौ?',
      },
    },
    {
      id: 'sf-16-v-11',
      de: 'abbuchen',
      pos: 'verb',
      en: 'to debit / deduct from an account',
      ne: 'खाताबाट पैसा काट्नु',
      example: {
        de: 'Die Krankenkasse darf den Beitrag jeden Monat abbuchen.',
        en: 'The health insurance may debit the contribution every month.',
        ne: 'स्वास्थ्य बिमाले हरेक महिना शुल्क खाताबाट काट्न सक्छ।',
      },
    },
    {
      id: 'sf-16-v-12',
      de: 'überweisen',
      pos: 'verb',
      en: 'to transfer (money)',
      ne: 'बैंकबाट पैसा पठाउनु',
      example: {
        de: 'Ich muss heute noch die Miete überweisen.',
        en: 'I still need to transfer the rent today.',
        ne: 'मैले आजै कोठा भाडा ट्रान्सफर गर्न बाँकी छ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'The cashier gives you your total at a small bakery. Ask smoothly if card works.',
        ne: 'सानो बेकरीमा पसलेले रकम भन्छन्। कार्ड चल्छ कि नगद मात्र भनेर सहजै सोध्नुहोस्।',
      },
      cue: { de: 'Das macht sechs Euro vierzig, bitte.', speaker: 'schmidt' },
      model: { de: 'Geht hier Karte oder nur bar?', speaker: 'lakshmi' },
      explain: {
        en: '"Geht hier Karte oder nur bar?" is the quickest, most natural question at any counter.',
        ne: '"Geht hier Karte oder nur bar?" कुनै पनि पसलमा सोध्ने सबैभन्दा छोटो र स्वाभाविक प्रश्न हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'A bank clerk asks what kind of account you need. Ask for a free student Girokonto.',
        ne: 'बैंक कर्मचारीले कस्तो खाता चाहिन्छ भनेर सोध्छन्। विद्यार्थीको निःशुल्क खाता सोध्नुहोस्।',
      },
      cue: { de: 'Guten Tag! Wie kann ich Ihnen heute helfen?', speaker: 'schmidt' },
      model: { de: 'Guten Tag! Ist das Girokonto für Studierende kostenlos?', speaker: 'lakshmi' },
      explain: {
        en: 'Asking directly about fees ("kostenlos") right away is completely normal in Germany.',
        ne: 'जर्मनीमा सुरुमै शुल्कबारे सीधा सोध्नु एकदम सामान्य मानिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas tells you your share for the pizza order. Offer to send it right away via PayPal.',
        ne: 'जोनासले पिज्जाको तिम्रो भाग कति भयो भनेर भन्छन्। तुरुन्तै PayPal मा पठाइदिन्छु भन्नुहोस्।',
      },
      cue: { de: 'Für die Pizza krieg ich noch zwölf Euro von dir.', speaker: 'jonas' },
      model: { de: 'Schick mir kurz dein PayPal, ich schick\'s dir gleich rüber!', speaker: 'lakshmi' },
      explain: {
        en: '"Ich schick\'s dir gleich rüber!" sounds warm, quick, and genuinely everyday German.',
        ne: '"Ich schick\'s dir gleich rüber!" साथीसँग बोल्दा एकदमै छरितो र स्वाभाविक सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You notice your gym charged you twice. Tell the hotline agent calmly.',
        ne: 'जिमले दुई पटक पैसा काटेको देख्नुभयो। हेल्पलाइनमा शान्तसँग जानकारी दिनुहोस्।',
      },
      cue: { de: 'Kundenservice, Weber am Apparat. Worum geht es?', speaker: 'weber' },
      model: { de: 'Guten Tag! Bei mir wurde der Betrag leider doppelt abgebucht.', speaker: 'lakshmi' },
      explain: {
        en: 'Leading with "leider doppelt abgebucht" explains the issue immediately without sounding hostile.',
        ne: '"leider doppelt abgebucht" भन्दा कुरा तुरुन्तै स्पष्ट हुन्छ र टोन पनि शान्त रहन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'The agent says your cancellation is logged. Make sure you ask for written email proof.',
        ne: 'कर्मचारीले सम्झौता रद्द भयो भन्छन्। इमेलमा लिखित पुष्टि माग्नुहोस्।',
      },
      cue: { de: 'Alles klar, Ihr Vertrag endet am Dreißigsten. Noch etwas?', speaker: 'weber' },
      model: { de: 'Ja, schicken Sie mir bitte eine schriftliche Bestätigung per E-Mail?', speaker: 'lakshmi' },
      explain: {
        en: 'Always ask for "eine schriftliche Bestätigung" so you have proof if anything is charged later.',
        ne: 'पछि फेरि पैसा काटिने समस्या नआओस् भनेर सधैँ लिखित पुष्टि माग्नुहोस्।',
      },
    },
  ],

  mission: {
    en: 'Say aloud three times: "Geht hier Karte oder nur bar?" and "Schicken Sie mir bitte eine schriftliche Bestätigung?" — then check one subscription on your phone so you know its notice period.',
    ne: 'आज ठुलो स्वरमा तीन पटक भन्नुहोस्: "Geht hier Karte oder nur bar?" र "Schicken Sie mir bitte eine schriftliche Bestätigung?" — अनि आफ्नो फोनको कुनै एउटा सदस्यताको रद्द म्याद हेर्नुहोस्।',
  },
};
