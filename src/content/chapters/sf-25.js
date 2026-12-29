// Part III · Chapter 25 — Uni, Mensa, Ausbildung & im Seminar mitreden
export default {
  id: 'sf-25',
  level: 'III',
  unit: 'studium-ausbildung',
  status: 'ready',
  scene: 'classroom-campus',
  title: {
    de: 'Uni, Mensa, Ausbildung & im Seminar mitreden',
    en: 'University, Mensa, Ausbildung & Class Discussion',
    ne: 'युनिभर्सिटी, मेन्सा, तालिम र क्लासमा बोल्ने',
  },

  canDo: [
    {
      en: 'Chat naturally about German university life, Mensa lunch, duale Ausbildung, and campus lingo like "10 Uhr c.t.".',
      ne: 'युनिभर्सिटी जीवन, मेन्साको खाना, duale Ausbildung र "10 Uhr c.t." जस्ता बोलचाल सहजै बुझ्न र बोल्न सक्छु।',
    },
    {
      en: 'Jump politely into a German seminar discussion and ask focused questions about credits or attendance.',
      ne: 'जर्मन सेमिनार छलफलमा नम्रसँग आफ्नो कुरा थप्न अनि हाजिरी वा परीक्षाबारे स्पष्ट सोध्न सक्छु।',
    },
    {
      en: 'Recognize everyday German university customs like knocking on desks instead of clapping.',
      ne: 'क्लास सकिँदा तालीको सट्टा टेबुल ढकढक्याउने जस्ता जर्मन युनिभर्सिटीका चलन बुझ्न सक्छु।',
    },
  ],

  situation: {
    en: 'Between lectures in Köln, Lakshmi grabs lunch in the Uni-Mensa with Hannah and Jonas, comparing university life with Jonas\'s duale Ausbildung. In the afternoon seminar, she jumps smoothly into the discussion with Frau Weber and decodes campus customs with Lena.',
    ne: 'कोलोनको युनिभर्सिटीमा क्लासको बीचमा लक्ष्मी हान्ना र जोनाससँग मेन्सामा खाना खाँदै पढाइ र जोनासको duale Ausbildung बारे गफ गर्छिन्। दिउँसोको सेमिनारमा उनी फ्राउ वेबरसँग छलफलमा भाग लिन्छिन् र लेनासँग युनिभर्सिटीका चलन बुझ्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'In the Uni-Mensa: courses, Ausbildung & campus life',
        ne: 'युनिभर्सिटी मेन्सामा पढाइ र कोर्सका कुरा',
      },
      setting: {
        en: '12:30 p.m., grabbing lunch in the Uni-Mensa with Hannah and Jonas — casual "du".',
        ne: 'दिउँसो १२:३० बजे, मेन्सामा हान्ना र जोनाससँग खाना खाँदै — सहज "du"।',
      },
      register: 'informal',
      scene: 'cafe-counter',
      lines: [
        {
          id: 'd1-1',
          speaker: 'hannah',
          de: 'Was gibt\'s heut eigentlich Veganes in der Mensa? Ich hab mega Hunger!',
          en: 'What\'s vegan in the cafeteria today anyway? I\'m super hungry!',
          ne: 'आज मेन्सामा भेज/भिगन के पाकेको छ नि? मलाई त बेस्सरी भोक लाग्यो!',
          focus: ['in der Mensa'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Linsencurry! Sag mal, fängt unsere Vorlesung morgen um zehn c.t. an?',
          en: 'Lentil curry! Hey, does our lecture start at 10 c.t. tomorrow?',
          ne: 'दाल करी छ! अनि सुन् न, भोलिको लेक्चर १० बजे c.t. मा सुरु हुन्छ?',
          focus: ['zehn c.t.'],
        },
        {
          id: 'd1-3',
          speaker: 'jonas',
          de: 'Ja, c.t. heißt Viertel nach — gibt\'s bei mir in der Berufsschule nie!',
          en: 'Yeah, c.t. means quarter past — never happens at my vocational school!',
          ne: 'हो, c.t. भनेको सवा १० — मेरो तालिम स्कुलमा त कहिल्यै त्यस्तो हुँदैन!',
          focus: ['Viertel nach', 'Berufsschule'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Stimmt, du machst ja eine duale Ausbildung! Gefällt dir der Mix?',
          en: 'Right, you\'re doing a dual apprenticeship! Do you like the mix?',
          ne: 'हो त नि, तिमी त duale Ausbildung गर्दै छौ! पढाइ र कामको मेल कस्तो लाग्छ?',
          focus: ['duale Ausbildung'],
        },
        {
          id: 'd1-5',
          speaker: 'hannah',
          de: 'Stehst du eigentlich auch noch auf der Warteliste für das Seminar?',
          en: 'Are you still on the waiting list for the seminar too?',
          ne: 'तिमी पनि अझै त्यो सेमिनारको वेटिङ लिस्टमै छौ?',
          focus: ['Warteliste'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Leider ja — im dritten Semester will ich das Seminar unbedingt noch belegen!',
          en: 'Sadly yes — in my third semester I really still want to take this seminar!',
          ne: 'अँ नि, अझै छु — तेस्रो सेमेस्टरमा यो सेमिनार त जसरी नि लिनैपर्छ!',
          focus: ['dritten Semester', 'belegen'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Speaking up & clarifying in a seminar',
        ne: 'सेमिनारमा आफ्नो कुरा राख्ने र सोध्ने',
      },
      setting: {
        en: '2:15 p.m., seminar room with lecturer Frau Weber — formal "Sie".',
        ne: 'दिउँसो २:१५ बजे, सेमिनार कोठामा फ्राउ वेबरसँग — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'classroom-campus',
      lines: [
        {
          id: 'd2-1',
          speaker: 'weber',
          de: 'Gibt es noch Gedanken oder Fragen zu dem Text von heute?',
          en: 'Are there any more thoughts or questions on today\'s reading?',
          ne: 'आजको पाठबारे अरू कसैको विचार वा प्रश्न छ?',
          focus: ['Gedanken oder Fragen'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Darf ich da kurz was zu sagen? Ich fand das Beispiel spannend.',
          spoken: 'Darf ich da kurz einhaken? Das Beispiel fand ich echt spannend.',
          en: 'May I jump in briefly on that? I found that example really interesting.',
          ne: 'यसमा म एकछिन केही भन्न सक्छु? मलाई त्यो उदाहरण एकदम रोचक लाग्यो।',
          focus: ['Darf ich da kurz was zu sagen?'],
        },
        {
          id: 'd2-3',
          speaker: 'weber',
          de: 'Sehr gern, Frau Shrestha! Möchten Sie den Punkt noch kurz ergänzen?',
          en: 'Of course, Ms. Shrestha! Would you like to add to that point briefly?',
          ne: 'अवश्य, फ्राउ श्रेष्ठ! त्यो बुँदामा अझै केही थप्न चाहनुहुन्छ?',
          focus: ['ergänzen'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Ja, im Alltag sieht man das oft. Und kurz organisatorisch: Besteht hier Anwesenheitspflicht?',
          en: 'Yes, you see that a lot in daily life. And quick admin question: Is attendance mandatory here?',
          ne: 'हजुर, दैनिक जीवनमा यो धेरै देखिन्छ। अनि एउटा नियमबारे सोधूँ: यहाँ हाजिरी अनिवार्य छ?',
          focus: ['Anwesenheitspflicht'],
        },
        {
          id: 'd2-5',
          speaker: 'weber',
          de: 'Zweimal fehlen ist okay. Am Ende zählt das Referat als Prüfungsleistung.',
          en: 'Missing twice is okay. At the end, the presentation counts as your exam credit.',
          ne: 'दुईपटक नआए चल्छ। अन्त्यमा प्रेजेन्टेसन नै परीक्षा अंकको रूपमा गनिन्छ।',
          focus: ['Prüfungsleistung'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Verstanden, danke! Dann müssen wir keine extra Hausarbeit für das Modul schreiben?',
          en: 'Got it, thanks! So we don\'t have to write an extra term paper for this module?',
          ne: 'बुझेँ, धन्यवाद! त्यसो भए यो मोड्युलको लागि छुट्टै टर्म पेपर (Hausarbeit) लेख्नुपर्दैन?',
          focus: ['Hausarbeit', 'Modul'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Knocking on desks, exams & studying in the Bib',
        ne: 'टेबुल ढकढक्याउने चलन, परीक्षा र लाइब्रेरी',
      },
      setting: {
        en: 'Walking out of the lecture hall with Lena — casual "du".',
        ne: 'लेक्चर हलबाट निस्कँदै लेनासँग गफ — सहज "du"।',
      },
      register: 'informal',
      scene: 'listening-nod',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lakshmi',
          de: 'Wieso klopfen am Ende der Vorlesung eigentlich alle auf den Tisch?',
          en: 'Why does everyone knock on the table at the end of a lecture anyway?',
          ne: 'लेक्चर सकिँदा सबैले किन टेबुलमा ढकढक हान्छन् नि?',
          focus: ['klopfen', 'auf den Tisch'],
        },
        {
          id: 'd3-2',
          speaker: 'lena',
          de: 'Typisch deutsche Uni! Hier klopft man statt zu klatschen — voll süß, oder?',
          en: 'Classic German uni! Here you knock instead of clapping — pretty cute, right?',
          ne: 'जर्मन युनिभर्सिटीको खास चलन हो! यहाँ तालीको सट्टा ढकढक्याउँछन् — रमाइलो छ, हैन?',
          focus: ['statt zu klatschen'],
        },
        {
          id: 'd3-3',
          speaker: 'lakshmi',
          de: 'Total! Und hast du schon alle Credits für dieses Modul zusammen?',
          en: 'Totally! And do you already have all your credits for this module?',
          ne: 'एकदम! अनि तिम्रो यो मोड्युलको सबै क्रेडिट पूरा भइसक्यो?',
          focus: ['Credits'],
        },
        {
          id: 'd3-4',
          speaker: 'lena',
          de: 'Mir fehlt noch eine Klausur im Juli. Wie läuft\'s bei dir?',
          en: 'I still have one written exam in July. How\'s it going for you?',
          ne: 'मेरो जुलाईमा एउटा लिखित परीक्षा बाँकी छ। तिम्रो कस्तो चल्दै छ?',
          focus: ['Klausur'],
        },
        {
          id: 'd3-5',
          speaker: 'lakshmi',
          de: 'Ich muss mich nächste Woche noch fristgerecht im Portal anmelden.',
          spoken: 'Ich muss mich nächste Woche noch rechtzeitig anmelden.',
          en: 'I still have to register on time in the uni portal next week.',
          ne: 'मैले अर्को हप्ता पोर्टलमा समयमै परीक्षा दर्ता गर्न बाँकी छ।',
          focus: ['im Portal anmelden'],
        },
        {
          id: 'd3-6',
          speaker: 'lena',
          de: 'Bloß nicht vergessen! Lass uns morgen zusammen in der Bib lernen.',
          en: 'Definitely don\'t forget! Let\'s study together in the library tomorrow.',
          ne: 'बिर्सँदै नबिर्स है! भोलि लाइब्रेरी (Bib) मा सँगै पढौँला।',
          focus: ['in der Bib'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-25-p-1',
      de: 'Fängt die Vorlesung um zehn c.t. an — also Viertel nach?',
      register: 'informal',
      en: 'Does the lecture start at 10 c.t. — meaning quarter past?',
      ne: 'लेक्चर १० बजे c.t. मा सुरु हुन्छ — मतलब सवा १० मा?',
      note: {
        en: '"c.t." (cum tempore) = 15 minutes past the hour; "s.t." (sine tempore) = sharp on the dot.',
        ne: '"c.t." लेखेको भए १५ मिनेट पछि सुरु हुन्छ; "s.t." लेखेको भए ठ्याक्कै समयमै।',
      },
    },
    {
      id: 'sf-25-p-2',
      de: 'Was gibt\'s heute Veganes in der Mensa?',
      register: 'informal',
      en: 'What\'s vegan in the uni cafeteria today?',
      ne: 'आज मेन्सामा भिगन खाना के छ?',
      note: {
        en: 'German Mensen are affordable student cafeterias with daily vegetarian and vegan menus.',
        ne: 'जर्मन युनिभर्सिटीको मेन्सामा सस्तोमा दैनिक शाकाहारी र भिगन खाना पाइन्छ।',
      },
    },
    {
      id: 'sf-25-p-3',
      de: 'Stehst du auch noch auf der Warteliste für das Seminar?',
      register: 'informal',
      en: 'Are you still on the waiting list for the seminar too?',
      ne: 'तिमी पनि अझै त्यो सेमिनारको वेटिङ लिस्टमै छौ?',
      note: {
        en: 'Classic start-of-semester small talk — lots of students drop out in week two, so show up anyway!',
        ne: 'सेमेस्टरको सुरुमा वेटिङ लिस्टमा परे पनि पहिलो क्लासमा जाँदा प्रायः सिट मिलिहाल्छ।',
      },
    },
    {
      id: 'sf-25-p-4',
      de: 'Ich studier im dritten Semester.',
      register: 'informal',
      en: 'I\'m studying in my third semester.',
      ne: 'म तेस्रो सेमेस्टरमा पढ्दै छु।',
      note: {
        en: 'In Germany, people count uni progress by Semester rather than "freshman / sophomore".',
        ne: 'जर्मनीमा कुन वर्षभन्दा पनि कतिऔँ सेमेस्टर भनेर सोध्ने चलन छ।',
      },
    },
    {
      id: 'sf-25-p-5',
      de: 'Darf ich da kurz was zu sagen?',
      spoken: 'Darf ich da kurz einhaken?',
      register: 'neutral',
      en: 'May I briefly say something about that?',
      ne: 'यसमा म एकछिन केही भन्न सक्छु?',
      note: {
        en: 'Natural, low-pressure bridge to jump into a lively German seminar.',
        ne: 'छिटो चलिरहेको सेमिनार छलफलमा सहजै आफ्नो कुरा राख्न यही वाक्यांश उत्कृष्ट छ।',
      },
    },
    {
      id: 'sf-25-p-6',
      de: 'Ich würde da gern kurz anknüpfen.',
      spoken: 'Ich würd da gern kurz anknüpfen.',
      register: 'formal',
      en: 'I\'d like to briefly build on that point.',
      ne: 'अघिकै कुरामा म सानो बुँदा जोड्न चाहन्छु।',
      note: {
        en: 'Sounds super smart and collaborative when connecting to another student\'s point.',
        ne: 'अर्को साथीको कुरामा आफ्नो विचार जोड्दा यो एकदम सभ्य र मिठो सुनिन्छ।',
      },
    },
    {
      id: 'sf-25-p-7',
      de: 'Darf ich kurz was dazu ergänzen?',
      register: 'formal',
      en: 'May I briefly add something to that?',
      ne: 'यसमा म अलिकति थप्न सक्छु?',
      note: {
        en: '"ergänzen" (to add/supplement) is a favorite word in German seminars and meetings.',
        ne: 'सेमिनार र अफिस मिटिङ दुवैमा कुरा थप्न "ergänzen" धेरै प्रयोग हुन्छ।',
      },
    },
    {
      id: 'sf-25-p-8',
      de: 'Zählt das Referat schon als Prüfungsleistung?',
      register: 'formal',
      en: 'Does the presentation already count as the exam credit?',
      ne: 'के प्रेजेन्टेसन नै परीक्षा अंकको रूपमा गनिन्छ?',
      note: {
        en: 'Ask this in session one so you know whether a Klausur or Hausarbeit comes later.',
        ne: 'पहिलो क्लासमै यो बुझ्दा पछि लिखित परीक्षा वा लेख चाहिन्छ कि चाहिँदैन थाहा हुन्छ।',
      },
    },
    {
      id: 'sf-25-p-9',
      de: 'Besteht in diesem Seminar Anwesenheitspflicht?',
      register: 'formal',
      en: 'Is attendance mandatory in this seminar?',
      ne: 'यो सेमिनारमा हाजिरी अनिवार्य छ?',
      note: {
        en: 'Lectures rarely check attendance, while smaller seminars often allow 2 absences.',
        ne: 'ठूलो लेक्चरमा प्रायः हाजिरी हेर्दैनन्, तर सानो सेमिनारमा नियमित जानुपर्ने हुन सक्छ।',
      },
    },
    {
      id: 'sf-25-p-10',
      de: 'Er macht eine duale Ausbildung — halb im Betrieb, halb in der Berufsschule.',
      register: 'neutral',
      en: 'He\'s doing a dual apprenticeship — half at a company, half at vocational school.',
      ne: 'उनी duale Ausbildung गर्दै छन् — आधा कम्पनीमा काम, आधा तालिम स्कुलमा पढाइ।',
      note: {
        en: 'Germany\'s duale Ausbildung is paid, highly respected, and a huge path for careers in nursing, IT, trades, and business.',
        ne: 'जर्मनीको duale Ausbildung मा तलबसहित सीप सिकिन्छ र यसको निकै ठूलो सम्मान छ।',
      },
    },
    {
      id: 'sf-25-p-11',
      de: 'Ich hab die Klausur-Anmeldung fast verpasst!',
      register: 'informal',
      en: 'I almost missed exam registration!',
      ne: 'मैले परीक्षा दर्ता गर्ने म्याद झन्डै छुटाएँ!',
      note: {
        en: 'German uni exam deadlines are strict — set a calendar alarm a week early.',
        ne: 'जर्मन युनिभर्सिटीमा परीक्षा दर्ताको म्याद कडा हुन्छ, त्यसैले पहिल्यै अलार्म राख्नुहोस्।',
      },
    },
    {
      id: 'sf-25-p-12',
      de: 'Lass uns nachher zusammen in der Bib lernen!',
      register: 'informal',
      en: 'Let\'s study together in the library later!',
      ne: 'पछि लाइब्रेरीमा सँगै बसेर पढौँ न!',
      note: {
        en: 'Every student calls the Bibliothek simply "die Bib".',
        ne: 'सबै विद्यार्थीले Bibliothek लाई छोटकरीमा "die Bib" भन्छन्।',
      },
    },
  ],

  theory: [
    {
      kind: 'know',
      title: {
        en: 'German Uni decoded: c.t., Bib, Mensa & desk knocking',
        ne: 'जर्मन युनिभर्सिटीका खास चलन: c.t., Bib, Mensa र टेबुल ढकढक्याउने',
      },
      body: {
        en: 'If your timetable says "10 Uhr c.t." (cum tempore), the lecture starts at 10:15 so students can walk between buildings — "s.t." means sharp at 10:00. And at the end of a good lecture or student presentation, knock your knuckles on the wooden desk instead of clapping!',
        ne: 'रुटिनमा "10 Uhr c.t." लेखेको छ भने क्लास १०:१५ मा सुरु हुन्छ ("s.t." भनेको ठ्याक्कै १०:००)। अनि क्लास वा कसैको प्रेजेन्टेसन राम्रो लाग्दा ताली नबजाई टेबुलमा ढकढक हान्ने चलन छ।',
      },
      examples: [
        { de: 'Zehn Uhr c.t. heißt Viertel nach zehn.', en: '10 o\'clock c.t. means 10:15.', ne: '१० बजे c.t. भनेको सवा १० बजे हो।' },
        { de: 'Zehn Uhr s.t. heißt Punkt zehn Uhr.', en: '10 o\'clock s.t. means 10:00 sharp.', ne: '१० बजे s.t. भनेको ठ्याक्कै १० बजे हो।' },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Speaking up in a German seminar without waiting to be called on',
        ne: 'टिचरले नबोलाए पनि सेमिनारमा आफैँ हात उठाएर बोल्ने बानी',
      },
      body: {
        en: 'In Nepal, students often wait quietly for the teacher to call on them. In a German Seminar, active participation is expected and warmly welcomed! You don\'t need a perfect speech — even a two-sentence comment starting with "Darf ich da kurz was zu sagen?" makes a great impression.',
        ne: 'नेपालमा हामी प्रायः टिचरले नसोधेसम्म चुप लागेर सुन्छौँ। जर्मन सेमिनारमा भने विद्यार्थीले आफैँ हात उठाएर सानो टिप्पणी वा प्रश्न राख्नु राम्रो मानिन्छ। लामो भाषण चाहिँदैन — "Darf ich da kurz was zu sagen?" भनेर दुई वाक्य राखे पुग्छ।',
      },
      examples: [
        {
          de: 'Ich würde da gern kurz anknüpfen: Mir ist im Text aufgefallen, dass das Beispiel super passt.',
          en: 'I\'d like to briefly build on that: I noticed in the text that the example fits really well.',
          ne: 'म अघिकै कुरामा जोड्न चाहन्छु: पाठमा मैले त्यो उदाहरण एकदम मिल्ने रहेछ भन्ने याद गरेँ।',
        },
      ],
    },
    {
      kind: 'why',
      title: {
        en: 'Studium vs. duale Ausbildung — two equally respected paths',
        ne: 'Studium र duale Ausbildung — दुवै उत्तिकै सम्मानित बाटो',
      },
      body: {
        en: 'Unlike many countries where university is the only prized route, Germany\'s duale Ausbildung (2–3 years combining paid company work + Berufsschule) is huge and respected across nursing, IT, hospitality, and engineering. Knowing both vocabularies makes campus and friend chats effortless.',
        ne: 'जर्मनीमा युनिभर्सिटी डिग्री मात्र होइन, duale Ausbildung (कम्पनीमा तलबसहितको काम + तालिम स्कुल) को पनि उत्तिकै इज्जत छ। नर्सिङ, आईटी, होटल र प्राविधिक क्षेत्रमा धेरै युवा यही बाटो रोज्छन्।',
      },
      table: {
        caption: {
          en: 'Quick campus vs. Ausbildung cheat sheet',
          ne: 'युनिभर्सिटी र Ausbildung को छोटो तुलना',
        },
        head: ['Feature', 'Studium (Uni / FH)', 'Duale Ausbildung'],
        rows: [
          ['Main classes', 'Vorlesung und Seminar', 'Berufsschule und Betrieb'],
          ['Exams / credits', 'Modul, Klausur, Hausarbeit', 'Zwischen- und Abschlussprüfung'],
          ['Everyday spot', 'Mensa und Bib', 'Ausbildungsbetrieb'],
        ],
      },
    },
  ],

  realTalk: [
    {
      textbook: 'Entschuldigung, ich möchte einen Diskussionsbeitrag leisten.',
      spoken: 'Darf ich da kurz einhaken?',
      note: {
        en: 'Short, natural bridges (or "Darf ich da kurz was zu sagen?") let you enter German seminars smoothly without sounding stiff.',
        ne: 'छोटो र सहज वाक्य (वा "Darf ich da kurz was zu sagen?") ले सेमिनारमा अड्किएजस्तो नलागी कुरा राख्न सजिलो बनाउँछ।',
      },
    },
    {
      textbook: 'Die Vorlesung beginnt um 10:15 Uhr.',
      spoken: 'Zehn Uhr c.t. — also Viertel nach!',
      note: {
        en: 'In German universities, "c.t." means 15 minutes past the hour; "s.t." means sharp on the dot.',
        ne: 'जर्मन युनिभर्सिटीमा "c.t." भनेको १५ मिनेट पछि र "s.t." भनेको ठ्याक्कै समय हो।',
      },
    },
    {
      textbook: 'Wir applaudieren dem Dozenten.',
      spoken: 'Bei uns klopft man einfach auf den Tisch!',
      note: {
        en: 'At German universities, students knock on wooden desks instead of clapping at the end of a lecture.',
        ne: 'जर्मन युनिभर्सिटीमा क्लास सकिँदा तालीको सट्टा टेबुलमा ढकढक्याइन्छ।',
      },
    },
    {
      textbook: 'Ich gehe in die Universitätsbibliothek, um zu studieren.',
      spoken: 'Ich geh noch kurz in die Bib lernen.',
      note: {
        en: 'Everyone says "Bib" for library — and note "lernen" (study for an exam) vs. "studieren" (be enrolled in a degree).',
        ne: 'लाइब्रेरीलाई सबैले "Bib" भन्छन्, अनि परीक्षाको तयारी गर्न "lernen" भनिन्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-25-v-1',
      de: 'Vorlesung',
      article: 'die',
      plural: 'die Vorlesungen',
      pos: 'noun',
      en: 'university lecture',
      ne: 'युनिभर्सिटी लेक्चर',
      example: {
        de: 'Die Vorlesung am Montagmorgen beginnt um zehn Uhr c.t.',
        en: 'Monday morning\'s lecture starts at 10:15.',
        ne: 'सोमबार बिहानको लेक्चर सवा १० बजे सुरु हुन्छ।',
      },
    },
    {
      id: 'sf-25-v-2',
      de: 'Seminar',
      article: 'das',
      plural: 'die Seminare',
      pos: 'noun',
      en: 'small discussion class / seminar',
      ne: 'छलफल हुने सानो क्लास (सेमिनार)',
      example: {
        de: 'In diesem Seminar diskutieren wir jede Woche einen kurzen Text.',
        en: 'In this seminar we discuss a short text every week.',
        ne: 'यो सेमिनारमा हामी हरेक हप्ता एउटा सानो पाठमा छलफल गर्छौँ।',
      },
    },
    {
      id: 'sf-25-v-3',
      de: 'Mensa',
      article: 'die',
      plural: 'die Mensen',
      pos: 'noun',
      en: 'university cafeteria',
      ne: 'युनिभर्सिटी क्यान्टिन (मेन्सा)',
      example: {
        de: 'Mit dem Studierendenausweis ist das Essen in der Mensa richtig günstig.',
        en: 'With a student ID, food in the Mensa is really affordable.',
        ne: 'विद्यार्थी कार्ड हुँदा मेन्सामा खाना एकदम सस्तो पर्छ।',
      },
    },
    {
      id: 'sf-25-v-4',
      de: 'Ausbildung',
      article: 'die',
      plural: 'die Ausbildungen',
      pos: 'noun',
      en: 'vocational training / apprenticeship',
      ne: 'व्यावसायिक तालिम',
      example: {
        de: 'Nach der Schule hat Jonas eine duale Ausbildung angefangen.',
        en: 'After school, Jonas started a dual apprenticeship.',
        ne: 'स्कुलपछि जोनासले duale Ausbildung सुरु गरे।',
      },
    },
    {
      id: 'sf-25-v-5',
      de: 'Berufsschule',
      article: 'die',
      plural: 'die Berufsschulen',
      pos: 'noun',
      en: 'vocational school',
      ne: 'व्यावसायिक तालिम स्कुल',
      example: {
        de: 'Zweimal pro Woche geht er in die Berufsschule.',
        en: 'Twice a week he goes to vocational school.',
        ne: 'हप्तामा दुई दिन उनी तालिम स्कुल जान्छन्।',
      },
    },
    {
      id: 'sf-25-v-6',
      de: 'Immatrikulation',
      article: 'die',
      plural: 'die Immatrikulationen',
      pos: 'noun',
      en: 'university enrollment',
      ne: 'युनिभर्सिटी भर्ना',
      example: {
        de: 'Nach der Immatrikulation bekommst du dein Semesterticket.',
        en: 'After enrollment you receive your semester transit ticket.',
        ne: 'युनिभर्सिटी भर्ना भएपछि सेमेस्टर बस-रेल टिकट पाइन्छ।',
      },
    },
    {
      id: 'sf-25-v-7',
      de: 'Warteliste',
      article: 'die',
      plural: 'die Wartelisten',
      pos: 'noun',
      en: 'waiting list',
      ne: 'वेटिङ लिस्ट',
      example: {
        de: 'Ich stehe noch auf der Warteliste, aber es springen oft Leute ab.',
        en: 'I\'m still on the waiting list, though people often drop out.',
        ne: 'म अझै वेटिङ लिस्टमा छु, तर प्रायः अरूले सिट छोडिहाल्छन्।',
      },
    },
    {
      id: 'sf-25-v-8',
      de: 'Anwesenheit',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'attendance',
      ne: 'हाजिरी / उपस्थिति',
      example: {
        de: 'Im Sprachkurs ist regelmäßige Anwesenheit besonders wichtig.',
        en: 'Regular attendance is especially important in a language class.',
        ne: 'भाषा क्लासमा नियमित उपस्थिति एकदम महत्त्वपूर्ण हुन्छ।',
      },
    },
    {
      id: 'sf-25-v-9',
      de: 'Hausarbeit',
      article: 'die',
      plural: 'die Hausarbeiten',
      pos: 'noun',
      en: 'term paper (at university)',
      ne: 'सेमेस्टर अनुसन्धान लेख',
      example: {
        de: 'In den Semesterferien schreibe ich eine kurze Hausarbeit.',
        en: 'During the semester break I\'m writing a short term paper.',
        ne: 'सेमेस्टर बिदामा म एउटा सानो अनुसन्धान लेख लेख्दै छु।',
      },
    },
    {
      id: 'sf-25-v-10',
      de: 'Modul',
      article: 'das',
      plural: 'die Module',
      pos: 'noun',
      en: 'course module',
      ne: 'कोर्स मोड्युल',
      example: {
        de: 'Dieses Modul besteht aus einer Vorlesung und einem Seminar.',
        en: 'This module consists of one lecture and one seminar.',
        ne: 'यो मोड्युलमा एउटा लेक्चर र एउटा सेमिनार पर्छ।',
      },
    },
    {
      id: 'sf-25-v-11',
      de: 'belegen',
      pos: 'verb',
      en: 'to enroll in / take (a course)',
      ne: 'कोर्स छान्नु / लिनु',
      example: {
        de: 'Welches Seminar willst du nächstes Semester belegen?',
        en: 'Which seminar do you want to take next semester?',
        ne: 'अर्को सेमेस्टर तिमी कुन सेमिनार लिन चाहन्छौ?',
      },
    },
    {
      id: 'sf-25-v-12',
      de: 'ergänzen',
      pos: 'verb',
      en: 'to add / supplement',
      ne: 'थप्नु / पूरा गर्नु',
      example: {
        de: 'Darf ich zu diesem Punkt kurz noch etwas ergänzen?',
        en: 'May I briefly add something to this point?',
        ne: 'के म यो बुँदामा अलि केही थप्न सक्छु?',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Frau Weber asks if anyone has thoughts on the reading. Jump in politely and say you found the example interesting.',
        ne: 'फ्राउ वेबरले पाठबारे कसैको विचार छ भनेर सोध्छिन्। नम्र भएर उदाहरण रोचक लाग्यो भन्नुहोस्।',
      },
      cue: { de: 'Möchte noch jemand etwas zu dem Text heute sagen?', speaker: 'weber' },
      model: { de: 'Darf ich da kurz was zu sagen? Ich fand das Beispiel wirklich spannend.', speaker: 'lakshmi' },
      explain: {
        en: '"Darf ich da kurz was zu sagen?" is the most natural seminar entry line in Germany.',
        ne: 'सेमिनारमा सहजै बोल्न सुरु गर्न यही वाक्यांश सबैभन्दा राम्रो हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You want to check if the seminar presentation already counts as the exam credit. Ask Frau Weber.',
        ne: 'प्रेजेन्टेसन नै परीक्षा अंकमा गनिन्छ कि भनेर फ्राउ वेबरलाई सोध्नुहोस्।',
      },
      cue: { de: 'Haben Sie noch organisatorische Fragen zum Modul?', speaker: 'weber' },
      model: { de: 'Ja, zählt das Referat schon als Prüfungsleistung oder schreiben wir noch eine Klausur?', speaker: 'lakshmi' },
      explain: {
        en: 'Clear, focused, and saves surprises at the end of the semester.',
        ne: 'सुरुमै स्पष्ट सोध्दा सेमेस्टरको अन्त्यमा परीक्षाको अन्योल रहँदैन।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah tells you tomorrow\'s lecture is at 10 o\'clock. Double-check if that\'s 10 c.t. (10:15).',
        ne: 'हान्ना भोलि १० बजे लेक्चर छ भन्छिन्। १० c.t. मतलब सवा १० हो कि भनेर पक्का गर्नुहोस्।',
      },
      cue: { de: 'Vergiss morgen nicht die Vorlesung um zehn!', speaker: 'hannah' },
      model: { de: 'Meinst du zehn c.t. — also Viertel nach?', speaker: 'lakshmi' },
      explain: {
        en: 'Confirming c.t. vs. s.t. avoids sitting alone in an empty hall for 15 minutes!',
        ne: 'c.t. कि s.t. पक्का गर्दा १५ मिनेट खाली हलमा कुर्नुपर्दैन।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'A classmate asks what semester you are in and whether you got into the seminar. Answer naturally.',
        ne: 'साथीले कतिऔँ सेमेस्टर हो र सेमिनारमा नाम आयो कि सोध्छिन्। सहज जवाफ दिनुहोस्।',
      },
      cue: { de: 'In welchem Semester bist du eigentlich? Hast du einen Platz im Seminar?', speaker: 'lena' },
      model: { de: 'Ich studier im dritten Semester und steh leider noch auf der Warteliste.', speaker: 'lakshmi' },
      explain: {
        en: 'Classic everyday German student small talk.',
        ne: 'जर्मन विद्यार्थीहरूबीच दिनहुँ हुने यस्तै सहज कुराकानी हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You want to build on a classmate\'s point during a discussion. Use a warm connector.',
        ne: 'छलफलमा अर्को साथीको कुरामा आफ्नो बुँदा जोड्न मिठो सुरुवात गर्नुहोस्।',
      },
      cue: { de: 'Danke für den Beitrag! Noch weitere Meinungen dazu?', speaker: 'weber' },
      model: { de: 'Ich würde da gern kurz anknüpfen und noch ein Beispiel ergänzen.', speaker: 'lakshmi' },
      explain: {
        en: '"anknüpfen" (build on) + "ergänzen" (add) sound fluent and thoughtful in any seminar.',
        ne: '"anknüpfen" र "ergänzen" ले तपाईंको जर्मन स्तर एकदम परिपक्व देखाउँछ।',
      },
    },
  ],

  mission: {
    en: 'Practice saying two seminar entry bridges aloud three times ("Darf ich da kurz was zu sagen?" and "Ich würde da gern kurz anknüpfen.") until they roll off your tongue smoothly.',
    ne: 'सेमिनारमा बोल्न सुरु गर्ने दुइटा वाक्य ("Darf ich da kurz was zu sagen?" र "Ich würde da gern kurz anknüpfen.") तीनपटक ठूलो स्वरले खरर भन्न अभ्यास गर्नुहोस्।',
  },
};
