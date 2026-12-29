// Part III · Chapter 32 — Direktes deutsches Feedback, 1:1 & Gehalt
export default {
  id: 'sf-32',
  level: 'III',
  unit: 'arbeitsalltag',
  status: 'ready',
  scene: 'opinion-table-chat',
  title: {
    de: 'Direktes deutsches Feedback, 1:1 & Gehalt',
    en: 'Direct German Feedback, 1-on-1s, Pay & Raises',
    ne: 'जर्मन सीधा फिडब्याक, १-अन-१ र तलब बढाउने कुरा',
  },

  canDo: [
    {
      en: 'Receive direct German workplace critique calmly on the task level without taking it personally.',
      ne: 'जर्मन अफिसको सीधा फिडब्याकलाई व्यक्तिगत रूपमा नलिई शान्त भएर काम सुधार्न सक्छु।',
    },
    {
      en: 'Give clear, collaborative edit suggestions and resolve small misunderstandings quickly.',
      ne: 'राम्रो सुझाव नम्र तर स्पष्टसँग राख्न र सानो गलतफहमी छिट्टै सुल्झाउन सक्छु।',
    },
    {
      en: 'Flag a payroll slip mistake neutrally and pitch a scope-backed raise in a 1-on-1 review.',
      ne: 'तलबको हिसाबमा गल्ती हुँदा शान्तसँग भन्न र बढेको जिम्मेवारीअनुसार तलब बढाउने कुरा राख्न सक्छु।',
    },
  ],

  situation: {
    en: 'In Köln, Tobias gives Lakshmi classic blunt German feedback on her draft without a sugar-coated opener, and Lakshmi learns to hear the helpful task focus underneath. Later, in her 1-on-1 with Frau Weber, she flags missing hours on her Lohnabrechnung and talks calmly about her growing role and pay.',
    ne: 'कोलोनमा तोबियासले लक्ष्मीको ड्राफ्टमा घुमाइफिराई नगरी सीधै जर्मन शैलीको फिडब्याक दिन्छन्, अनि लक्ष्मीले त्यसको पछाडिको काम सुधार्ने सकारात्मक नियत बुझ्न सिक्छिन्। पछि फ्राउ वेबरसँगको १-अन-१ भेटमा उनी तलब हिसाबको गल्ती औँल्याउँछिन् र बढेको जिम्मेवारीअनुसार तलबको कुरा राख्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Decoding direct German feedback & giving edits',
        ne: 'सीधा फिडब्याक बुझ्ने र राम्रो सुझाव दिने',
      },
      setting: {
        en: '10:30 a.m. reviewing a project draft with Tobias — casual workplace "du".',
        ne: 'बिहान १०:३० बजे तोबियाससँग प्रोजेक्ट ड्राफ्ट हेर्दै — सहज अफिसको "du"।',
      },
      register: 'informal',
      scene: 'opinion-table-chat',
      lines: [
        {
          id: 'd1-1',
          speaker: 'tobias',
          de: 'Hey Lakshmi, der erste Teil passt, aber Abschnitt zwei ist noch zu unklar.',
          en: 'Hey Lakshmi, the first part works, but section two is still too unclear.',
          ne: 'हे लक्ष्मी, पहिलो भाग ठिक छ, तर दोस्रो भाग अझै अलि प्रस्ट छैन है।',
          focus: ['noch zu unklar'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Danke für das offene Feedback! Meinst du die Zahlen oder den Ablauf?',
          en: 'Thanks for the honest feedback! Do you mean the numbers or the workflow?',
          ne: 'खुला फिडब्याकको लागि धन्यवाद! अंकहरू प्रस्ट भएनन् कि कामको क्रम?',
          focus: ['offene Feedback'],
        },
        {
          id: 'd1-3',
          speaker: 'tobias',
          de: 'Vor allem den Ablauf — da stimmt die Reihenfolge noch nicht ganz.',
          en: 'Mainly the workflow — the order there isn\'t quite right yet.',
          ne: 'खासगरी कामको क्रम — त्यहाँको सिलसिला अझै ठ्याक्कै मिलेको छैन।',
          focus: ['stimmt die Reihenfolge'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Guter Punkt, das hatte ich übersehen. Ich schärf den Abschnitt bis drei nach.',
          en: 'Good point, I\'d missed that. I\'ll sharpen that section by three.',
          ne: 'राम्रो कुरा औँल्यायौ, मेरो आँखा गएनछ। म तीन बजेसम्म त्यो भाग मिलाइहाल्छु।',
          focus: ['schärf den Abschnitt'],
        },
        {
          id: 'd1-5',
          speaker: 'tobias',
          de: 'Top, danke dir! Und wie findest du meinen Teil auf Seite drei?',
          en: 'Awesome, thanks! And what do you think of my part on page three?',
          ne: 'एकदम राम्रो, धन्यवाद! अनि पाना तीनको मेरो भाग कस्तो लाग्यो?',
          focus: ['meinen Teil'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Den Aufbau find ich super! Bei Punkt zwei hätte ich noch \'nen kleinen Vorschlag.',
          en: 'I think the structure is great! On point two I\'d have one small suggestion.',
          ne: 'संरचना एकदम राम्रो छ! तर बुँदा दुईमा मेरो एउटा सानो सुझाव छ।',
          focus: ['kleinen Vorschlag'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: '1-on-1 review & flagging a payroll slip error',
        ne: 'म्यानेजरसँगको १-अन-१ भेट र तलब हिसाब (Lohnabrechnung)',
      },
      setting: {
        en: '2:00 p.m. quarterly Mitarbeitergespräch with Frau Weber — formal "Sie".',
        ne: 'दिउँसो २ बजे फ्राउ वेबरसँग त्रैमासिक भेट — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'office-desk',
      lines: [
        {
          id: 'd2-1',
          speaker: 'weber',
          de: 'Schön, dass wir uns Zeit nehmen, Frau Shrestha. Wie liefen die letzten Monate?',
          en: 'Glad we\'re taking the time, Ms. Shrestha. How did the last few months go?',
          ne: 'हामीले समय निकाल्न पायौँ, खुसी लाग्यो फ्राउ श्रेष्ठ। पछिल्ला महिनाहरू कस्ता रहे?',
          focus: ['letzten Monate'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Sehr gut! Seit Herbst betreue ich zusätzlich das Onboarding für neue Werkstudierende.',
          en: 'Very well! Since fall I\'ve also been handling onboarding for new student hires.',
          ne: 'एकदम राम्रो! गएको शरददेखि मैले नयाँ विद्यार्थी सहकर्मीहरूको अनबोर्डिङ पनि थप सम्हालिरहेकी छु।',
          focus: ['zusätzlich'],
        },
        {
          id: 'd2-3',
          speaker: 'weber',
          de: 'Das habe ich gesehen — die neuen Kolleginnen waren super zufrieden mit Ihnen.',
          en: 'I saw that — the new colleagues were super happy with you.',
          ne: 'मैले त्यो देखेकी थिएँ — नयाँ सहकर्मीहरू तपाईंसँग एकदमै खुसी थिए।',
          focus: ['super zufrieden'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Danke, das freut mich! Noch etwas Organisatorisches: Auf meiner Lohnabrechnung fehlen vier Stunden.',
          spoken: 'Danke! Noch kurz zur Lohnabrechnung — da fehlen leider vier Stunden.',
          en: 'Thanks, I\'m glad! One admin thing: four hours are missing on my payslip.',
          ne: 'धन्यवाद, सुनेर खुसी लाग्यो! अनि एउटा हिसाबको कुरा: मेरो तलब स्लिपमा चार घण्टा कम आएको छ।',
          focus: ['Lohnabrechnung'],
        },
        {
          id: 'd2-5',
          speaker: 'weber',
          de: 'Oh, gut, dass Sie das sagen! Stimmen die Spesen aus Frankfurt denn?',
          en: 'Oh, good thing you mentioned that! Are the travel expenses from Frankfurt right at least?',
          ne: 'ए, भन्नुभएको राम्रो भयो! फ्र्याङ्कफर्टको यात्रा खर्च (Spesen) चाहिँ ठिक छ नि?',
          focus: ['Spesen'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Die Spesen passen genau! Ich schicke der Buchhaltung kurz meine Stundenübersicht.',
          en: 'The expenses match exactly! I\'ll send accounting my hours summary shortly.',
          ne: 'यात्रा खर्च ठ्याक्कै मिलेको छ! म लेखा शाखामा मेरो घण्टाको विवरण पठाइदिन्छु।',
          focus: ['Stundenübersicht'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Pitching a scope-backed raise & next milestones',
        ne: 'बढेको जिम्मेवारी र तलब बढाउने कुरा',
      },
      setting: {
        en: '2:20 p.m. wrapping up the 1-on-1 with Frau Weber — formal "Sie".',
        ne: 'दिउँसो २:२० बजे फ्राउ वेबरसँग १-अन-१ को अर्को भाग — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'job-interview',
      lines: [
        {
          id: 'd3-1',
          speaker: 'weber',
          de: 'Haben Sie für das kommende Halbjahr noch eigene Wünsche oder Themen?',
          en: 'Do you have any wishes or topics of your own for the coming six months?',
          ne: 'आउँदो छ महिनाको लागि तपाईंको आफ्नै कुनै चाहना वा विषय छ कि?',
          focus: ['eigene Wünsche'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Ja, gern! Mein Verantwortungsbereich ist gewachsen — ich würde gern übers Gehalt sprechen.',
          spoken: 'Ja! Ich würd gern mal über meine Entwicklung und das Gehalt sprechen.',
          en: 'Yes, gladly! My scope has grown — I\'d like to talk about pay.',
          ne: 'हजुर, अवश्य! मेरो जिम्मेवारी बढेको छ — त्यसैले म तलबबारे कुरा गर्न चाहन्छु।',
          focus: ['Verantwortungsbereich', 'Gehalt'],
        },
        {
          id: 'd3-3',
          speaker: 'weber',
          de: 'Verstehe ich gut. Welche Vorstellungen haben Sie denn bei der Gehaltserhöhung?',
          en: 'I understand well. What kind of raise do you have in mind?',
          ne: 'म राम्ररी बुझ्छु। तलब वृद्धिको बारेमा तपाईंको कस्तो अपेक्षा छ नि?',
          focus: ['Gehaltserhöhung'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Bei meinem aktuellen Aufgabenumfang fände ich etwa acht Prozent mehr fair.',
          en: 'Given my current scope, I\'d find around eight percent more fair.',
          ne: 'मेरो अहिलेको कामको दायरा हेर्दा करिब आठ प्रतिशत वृद्धि उचित लाग्छ।',
          focus: ['aktuellen Aufgabenumfang'],
        },
        {
          id: 'd3-5',
          speaker: 'weber',
          de: 'Lassen Sie mich das mit der Personalabteilung prüfen. Bis nächsten Monat klären wir das.',
          en: 'Let me check that with HR. We\'ll clarify it by next month.',
          ne: 'मलाई पर्सनल विभाग (HR) सँग एकपटक सल्लाह गर्न दिनुहोस्। अर्को महिनासम्म टुङ्ग्याउँछौँ।',
          focus: ['klären wir das'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Super, danke! Und welche Ziele wären für den nächsten Schritt noch wichtig?',
          en: 'Great, thanks! And what goals would still be important for the next step?',
          ne: 'एकदम राम्रो, धन्यवाद! अनि अर्को तहमा पुग्न अझै कुन-कुन लक्ष्य महत्त्वपूर्ण होलान्?',
          focus: ['welche Ziele'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-32-p-1',
      de: 'Danke für das ehrliche Feedback — ich schärf den Abschnitt gleich nach.',
      register: 'informal',
      en: 'Thanks for the honest feedback — I\'ll sharpen that section right away.',
      ne: 'इमानदार फिडब्याकको लागि धन्यवाद — म त्यो भाग अहिले नै अझ राम्रो बनाउँछु।',
      note: {
        en: 'Shows confidence and zero defensiveness when receiving blunt German critique.',
        ne: 'सीधा आलोचना सुन्दा नआत्तिई आत्मविश्वास देखाउने सबैभन्दा राम्रो वाक्य।',
      },
    },
    {
      id: 'sf-32-p-2',
      de: 'Guter Punkt, das hatte ich übersehen — ändere ich bis heute Nachmittag.',
      register: 'neutral',
      en: 'Good point, I\'d missed that — I\'ll update it by this afternoon.',
      ne: 'राम्रो कुरा भन्नुभयो, मेरो ध्यान गएनछ — आज दिउँसोसम्म सच्याइहाल्छु।',
      note: {
        en: 'Calm ownership + clear deadline beats anxious over-apologizing.',
        ne: 'धेरै माफी माग्नुभन्दा शान्तसँग जिम्मा लिएर समय तोक्नु धेरै प्रभावकारी हुन्छ।',
      },
    },
    {
      id: 'sf-32-p-3',
      de: 'Ich find den Aufbau super! Bei Punkt zwei hätte ich noch \'nen kleinen Vorschlag.',
      register: 'informal',
      en: 'I think the structure is great! On point two I\'d have one small suggestion.',
      ne: 'ढाँचा एकदम राम्रो छ! बुँदा दुईमा मेरो एउटा सानो सुझाव छ।',
      note: {
        en: '"Hätte ich noch \'nen Vorschlag" keeps peer edits warm and collaborative.',
        ne: '"Hätte ich noch \'nen Vorschlag" ले सहकर्मीलाई सुझाव दिँदा मिठो र सहयोगी बनाउँछ।',
      },
    },
    {
      id: 'sf-32-p-4',
      de: 'Mir ist wichtig, dass wir das kurz klären — wir haben wohl aneinander vorbeigeredet.',
      register: 'neutral',
      en: 'It\'s important to me that we clear this up — I think we talked past each other.',
      ne: 'हामीले यो कुरा छिट्टै प्रस्ट पार्नु जरुरी छ — सायद हाम्रो कुराकानीमा अलि बुझाइ फरक पर्यो।',
      note: {
        en: '"Aneinander vorbeireden" = to talk past each other (blames nobody!).',
        ne: '"Aneinander vorbeireden" भन्दा कसैलाई दोष नदिई गलतफहमी सुल्झाउन सकिन्छ।',
      },
    },
    {
      id: 'sf-32-p-5',
      de: 'Bleiben wir mal auf der Sachebene — was brauchen wir bis Freitag?',
      register: 'neutral',
      en: 'Let\'s stay on the factual level — what do we need by Friday?',
      ne: 'कामकै कुरामा केन्द्रित रहौँ न — शुक्रबारसम्म हामीलाई के-के चाहिन्छ?',
      note: {
        en: 'Brings a tense discussion smoothly back to concrete next steps.',
        ne: 'अलि तातेको बहसलाई फेरि शान्तसँग कामको बुँदामा फर्काउने तरिका।',
      },
    },
    {
      id: 'sf-32-p-6',
      de: 'Im letzten Quartal habe ich zusätzlich das Onboarding übernommen.',
      register: 'neutral',
      en: 'Last quarter I additionally took over the onboarding.',
      ne: 'पछिल्लो तीन महिनामा मैले थप रूपमा अनबोर्डिङको काम पनि सम्हालेँ।',
      note: {
        en: 'State wins factually with concrete examples — no bragging needed.',
        ne: 'धाक नलगाई ठोस उदाहरणसहित आफ्नो काम बताउने सरल जर्मन शैली।',
      },
    },
    {
      id: 'sf-32-p-7',
      de: 'Auf meiner Lohnabrechnung fehlen leider vier Stunden — könnten wir da kurz draufschauen?',
      register: 'formal',
      en: 'Unfortunately four hours are missing on my payslip — could we take a quick look?',
      ne: 'मेरो तलब स्लिपमा चार घण्टा कम आएको छ — एकचोटि सँगै हेर्न मिल्छ कि?',
      note: {
        en: 'Neutral and matter-of-fact; payroll typos happen all the time and HR fixes them routinely.',
        ne: 'शान्त र सीधा तरिकाले सोध्नुहोस्; तलब हिसाबको सानो त्रुटि HR ले सहजै सच्याइदिन्छ।',
      },
    },
    {
      id: 'sf-32-p-8',
      de: 'Wo kann ich meine Belege für die Spesen einreichen?',
      register: 'neutral',
      en: 'Where can I submit my receipts for work expenses?',
      ne: 'कामको यात्रा वा खर्च (Spesen) को बिल कहाँ बुझाउने हो?',
      note: {
        en: 'Always keep paper or PDF receipts ("Belege") for German expense reimbursement.',
        ne: 'जर्मनीमा अफिसको खर्च फिर्ता लिन बिल ("Belege") सधैं सुरक्षित राख्नुहोस्।',
      },
    },
    {
      id: 'sf-32-p-9',
      de: 'Da mein Verantwortungsbereich gewachsen ist, würde ich gern übers Gehalt sprechen.',
      spoken: 'Ich würd gern mal über meine Entwicklung und das Gehalt sprechen.',
      register: 'formal',
      en: 'Since my area of responsibility has grown, I\'d like to talk about pay.',
      ne: 'मेरो जिम्मेवारीको दायरा बढेकोले म तलबको बारेमा कुरा गर्न चाहन्छु।',
      note: {
        en: 'German managers respond best when pay talks are anchored to expanded scope.',
        ne: 'जर्मन म्यानेजरहरूलाई बढेको जिम्मेवारी र नतिजासँग जोडेर तलबको कुरा गर्दा सबैभन्दा राम्रो लाग्छ।',
      },
    },
    {
      id: 'sf-32-p-10',
      de: 'Welche konkreten Ziele führen zum nächsten Gehaltsschritt?',
      register: 'formal',
      en: 'Which concrete goals lead to the next pay band?',
      ne: 'अर्को तलब तहमा पुग्न के-कस्ता ठोस लक्ष्य पूरा गर्नुपर्छ?',
      note: {
        en: 'Even if the answer is "not yet", you walk out with a clear roadmap.',
        ne: 'अहिले तुरुन्त नबढे पनि भविष्यको स्पष्ट बाटो तय हुन्छ।',
      },
    },
    {
      id: 'sf-32-p-11',
      de: 'Können wir das nächste Mitarbeitergespräch schon im Kalender blocken?',
      register: 'formal',
      en: 'Can we already block our next 1-on-1 review on the calendar?',
      ne: 'अर्को १-अन-१ भेटको समय अहिल्यै क्यालेन्डरमा राखौँ कि?',
      note: {
        en: 'In Germany, if it\'s on the calendar, it happens.',
        ne: 'जर्मनीमा क्यालेन्डरमा मिति राखेपछि काम पक्का हुन्छ।',
      },
    },
    {
      id: 'sf-32-p-12',
      de: 'Danke für das konstruktive Gespräch — ich schicke gleich eine kurze Zusammenfassung.',
      register: 'formal',
      en: 'Thanks for the constructive conversation — I\'ll send a brief summary right away.',
      ne: 'सकारात्मक कुराकानीको लागि धन्यवाद — म तुरुन्तै छोटो सारांश इमेलमा पठाउँछु।',
      note: {
        en: 'Putting agreed milestones in a short follow-up email keeps both sides aligned.',
        ne: 'सहमति भएका कुरा छोटो इमेलमा पठाउँदा दुवै पक्षलाई पछि सजिलो हुन्छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'why',
      title: {
        en: 'Sachebene vs. Beziehungsebene: Blunt feedback ≠ anger',
        ne: 'कामको आलोचना (Sachebene) र व्यक्तिगत सम्बन्ध (Beziehungsebene) अलग हुन्',
      },
      body: {
        en: 'German work culture draws a sharp line between the task (Sachebene) and you as a person (Beziehungsebene). When Tobias says "Das stimmt so noch nicht" without a compliment first, he isn\'t annoyed with you — he respects you enough to skip the fluff and fix the draft fast. And right after, he\'ll happily grab coffee with you!',
        ne: 'जर्मन अफिस संस्कृतिमा कामको मूल्याङ्कन (Sachebene) र मान्छेसँगको सम्बन्ध (Beziehungsebene) पूरै फरक मानिन्छ। तोबियासले सुरुमा मिठो कुरा नजोडी सीधै "यो भाग अझै मिलेन" भन्दा उनी रिसाएका होइनन् — काम छिटो राम्रो बनाउने सोच मात्र हो। पाँच मिनेटपछि उनी हाँस्दै कफी खान बोलाउँछन्!',
      },
      table: {
        caption: {
          en: 'Decoding direct German feedback',
          ne: 'जर्मन सीधा फिडब्याकको वास्तविक अर्थ',
        },
        head: ['What they say', 'What it feels like at first', 'What they actually mean'],
        rows: [
          ['Das stimmt so nicht.', '"Oh no, they\'re mad at me!"', '"Let\'s fix this detail fast."'],
          ['Der Teil ist noch zu unklar.', '"My work is terrible!"', '"Clarify this paragraph, rest is fine."'],
          ['Passt so!', '"Wait, just okay?"', '"Great job — genuinely good!"'],
        ],
      },
    },
    {
      kind: 'nepali',
      title: {
        en: 'Finding your sweet spot between Nepali warmth and German clarity',
        ne: 'नेपाली मिठास र जर्मन स्पष्टताको सही सन्तुलन',
      },
      body: {
        en: 'In Kathmandu, we often wrap critique gently so nobody loses face. You don\'t have to turn robotic in Germany! Just keep your point clear and pair it with one warm softener like "Ich find den Aufbau super! Bei Punkt zwei hätte ich noch \'nen Vorschlag." Direct AND warm is a superpower.',
        ne: 'काठमाडौंमा हामी अरूको चित्त नदुखोस् भनेर कुरा अलि घुमाएर भन्छौँ। जर्मनीमा पनि रुखो बन्नुपर्दैन! बस आफ्नो मुख्य सुझाव प्रस्ट राख्नुहोस् र अगाडि अलिकति मिठास थप्नुहोस्: "ढाँचा एकदम राम्रो छ! बुँदा दुईमा मेरो सानो सुझाव छ।" स्पष्टता र मिठास दुवै मिलाउँदा सबैको मन जितिन्छ।',
      },
      examples: [
        {
          de: 'Gute Idee — ich hätte da noch einen kleinen Ergänzungsvorschlag.',
          en: 'Good idea — I\'d have one small addition to suggest.',
          ne: 'राम्रो आइडिया — यसमा मेरो एउटा सानो थप्ने सुझाव छ।',
        },
        {
          de: 'Lass uns kurz schauen, wie wir das noch klarer kriegen.',
          en: 'Let\'s quickly see how we can make this even clearer.',
          ne: 'यसलाई अझ प्रस्ट कसरी बनाउन सकिन्छ, सँगै हेरौँ न।',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'Money talks in Germany: Calm, factual & tied to scope',
        ne: 'तलब र हिसाबको कुरा: शान्त, तथ्यपरक र जिम्मेवारीसँग जोडिएको',
      },
      body: {
        en: 'Always check your monthly Lohnabrechnung (payslip) — flagging a missing shift or Spesen receipt neutrally is totally normal. When asking for a raise, prepare three concrete wins or new responsibilities rather than talking about personal expenses.',
        ne: 'हरेक महिनाको तलब स्लिप (Lohnabrechnung) अवश्य जाँच्नुहोस् — घण्टा वा यात्रा खर्च छुटेको भए शान्तसँग भन्नु सामान्य चलन हो। तलब बढाउन कुरा गर्दा आफ्नो खर्च होइन, पछिल्लो समय थपेका तीन ठोस काम र जिम्मेवारी बताउनुहोस्।',
      },
      examples: [
        {
          de: 'Auf meiner Abrechnung fehlt die Schicht vom 12. Mai.',
          en: 'My shift from May 12 is missing on my payslip.',
          ne: 'मेरो तलब हिसाबमा मे १२ को सिफ्ट छुटेको छ।',
        },
        {
          de: 'Seit sechs Monaten leite ich das wöchentliche Update mit.',
          en: 'For six months I\'ve been co-leading the weekly update.',
          ne: 'छ महिनादेखि म हप्ताको अपडेट मिटिङ पनि सँगै चलाउँदै छु।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Das ist leider nicht gut gelungen.',
      spoken: 'Das passt so noch nicht ganz — lass uns da noch mal drübergehen.',
      note: {
        en: 'German work culture separates task (Sachebene) from person (Beziehungsebene): blunt critique of work ≠ dislike of you!',
        ne: 'जर्मन कामको संस्कृतिमा कामको त्रुटि र मान्छेप्रतिको सम्मान अलग हुन्छ: सीधा फिडब्याकको अर्थ रिसाउनु वा मन नपराउनु होइन!',
      },
    },
    {
      textbook: 'Ich möchte mich für meine fehlerhafte Arbeit entschuldigen.',
      spoken: 'Guter Punkt, das hatte ich übersehen — ändere ich bis heute Nachmittag.',
      note: {
        en: 'No need for anxious self-blame; calm ownership sounds confident and senior.',
        ne: 'आत्तिएर आफैँलाई दोष दिनुपर्दैन; शान्तसँग सुधार्ने जिम्मा लिँदा अनुभवी सुनिन्छ।',
      },
    },
    {
      textbook: 'Ich wünsche eine Erhöhung meiner Vergütung.',
      spoken: 'Ich würd gern mal über meine Entwicklung und das Gehalt sprechen.',
      note: {
        en: 'Tie the conversation to concrete expanded scope and measurable outcomes.',
        ne: 'बढेको जिम्मेवारी र देखिने नतिजासँग जोडेर कुरा गर्दा तलब वृद्धिको बाटो सहज हुन्छ।',
      },
    },
    {
      textbook: 'Wir müssen ein Missverständnis ausräumen.',
      spoken: 'Ich glaub, wir haben kurz aneinander vorbeigeredet — lass uns das fix klären.',
      note: {
        en: 'Warm, blame-free way to clear the air before small friction grows.',
        ne: 'सानो गलतफहमी ठूलो हुनुअघि कसैलाई दोष नदिई कुरा मिलाउने मिठो तरिका।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-32-v-1',
      de: 'Feedback',
      article: 'das',
      plural: '—',
      pos: 'noun',
      en: 'feedback',
      ne: 'फिडब्याक / सुझाव',
      example: {
        de: 'Danke für dein schnelles und ehrliches Feedback!',
        en: 'Thanks for your quick and honest feedback!',
        ne: 'तिम्रो छिटो र इमानदार फिडब्याकको लागि धन्यवाद!',
      },
    },
    {
      id: 'sf-32-v-2',
      de: 'Kritik',
      article: 'die',
      plural: 'die Kritiken',
      pos: 'noun',
      en: 'critique / criticism',
      ne: 'आलोचना / सुधारको टिप्पणी',
      example: {
        de: 'Sachliche Kritik hilft mir, schneller besser zu werden.',
        en: 'Objective critique helps me improve faster.',
        ne: 'तथ्यमा आधारित आलोचनाले मलाई छिटो सुधार गर्न मद्दत गर्छ।',
      },
    },
    {
      id: 'sf-32-v-3',
      de: 'Sachebene',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'factual / task level',
      ne: 'काम वा तथ्यको तह',
      example: {
        de: 'Bleiben wir einfach entspannt auf der Sachebene.',
        en: 'Let\'s just stay relaxed on the factual level.',
        ne: 'सहज भएर कामकै मुख्य कुरामा केन्द्रित रहौँ न।',
      },
    },
    {
      id: 'sf-32-v-4',
      de: 'Vorschlag',
      article: 'der',
      plural: 'die Vorschläge',
      pos: 'noun',
      en: 'suggestion / proposal',
      ne: 'सुझाव / प्रस्ताव',
      example: {
        de: 'Ich hätte da noch einen kleinen Vorschlag für Seite zwei.',
        en: 'I\'d still have one small suggestion for page two.',
        ne: 'पाना दुईको लागि मेरो अझै एउटा सानो सुझाव छ।',
      },
    },
    {
      id: 'sf-32-v-5',
      de: 'Mitarbeitergespräch',
      article: 'das',
      plural: 'die Mitarbeitergespräche',
      pos: 'noun',
      en: '1-on-1 / performance review',
      ne: 'म्यानेजरसँगको १-अन-१ समीक्षा भेट',
      example: {
        de: 'Nächste Woche habe ich mein halbjährliches Mitarbeitergespräch.',
        en: 'Next week I have my semi-annual performance review.',
        ne: 'अर्को हप्ता मेरो छमासिक समीक्षा भेट छ।',
      },
    },
    {
      id: 'sf-32-v-6',
      de: 'Lohnabrechnung',
      article: 'die',
      plural: 'die Lohnabrechnungen',
      pos: 'noun',
      en: 'payslip / payroll statement',
      ne: 'तलब हिसाब स्लिप',
      example: {
        de: 'Ende des Monats liegt die Lohnabrechnung im Portal.',
        en: 'At the end of the month the payslip is in the portal.',
        ne: 'महिनाको अन्त्यमा तलब स्लिप पोर्टलमा आउँछ।',
      },
    },
    {
      id: 'sf-32-v-7',
      de: 'Spesen',
      article: 'die',
      plural: 'die Spesen',
      pos: 'noun',
      en: 'work travel expenses (plural)',
      ne: 'कामको यात्रा खर्च (भत्ता)',
      example: {
        de: 'Die Bahnfahrkarte reiche ich über die Spesen ein.',
        en: 'I\'ll submit the train ticket through work expenses.',
        ne: 'रेलको टिकट म अफिसको यात्रा खर्चमा बुझाउँछु।',
      },
    },
    {
      id: 'sf-32-v-8',
      de: 'Gehaltserhöhung',
      article: 'die',
      plural: 'die Gehaltserhöhungen',
      pos: 'noun',
      en: 'pay raise / salary increase',
      ne: 'तलब वृद्धि',
      example: {
        de: 'Für die Gehaltserhöhung habe ich meine Erfolge notiert.',
        en: 'For the pay raise talk I jotted down my wins.',
        ne: 'तलब वृद्धिको कुराकानीका लागि मैले आफ्ना उपलब्धिहरू टिपेकी छु।',
      },
    },
    {
      id: 'sf-32-v-9',
      de: 'Verantwortung',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'responsibility',
      ne: 'जिम्मेवारी',
      example: {
        de: 'Ich übernehme gern mehr Verantwortung im Team.',
        en: 'I\'m happy to take on more responsibility in the team.',
        ne: 'म टिममा अझ बढी जिम्मेवारी लिन खुसीसाथ तयार छु।',
      },
    },
    {
      id: 'sf-32-v-10',
      de: 'sachlich',
      pos: 'adj',
      en: 'objective / matter-of-fact',
      ne: 'तथ्यपरक / भावनामा नबगी',
      example: {
        de: 'Ihr Feedback war direkt, aber total sachlich und hilfreich.',
        en: 'Her feedback was direct, yet totally objective and helpful.',
        ne: 'उनको फिडब्याक सीधा थियो, तर एकदम तथ्यपरक र उपयोगी लाग्यो।',
      },
    },
    {
      id: 'sf-32-v-11',
      de: 'klären',
      pos: 'verb',
      en: 'to clarify / sort out',
      ne: 'प्रस्ट पार्नु / टुङ्ग्याउनु',
      example: {
        de: 'Lass uns die offene Frage gleich kurz klären.',
        en: 'Let\'s quickly sort out that open question right now.',
        ne: 'बाँकी रहेको प्रश्न अहिले नै छिट्टै प्रस्ट पारौँ न।',
      },
    },
    {
      id: 'sf-32-v-12',
      de: 'nachschärfen',
      pos: 'verb',
      en: 'to sharpen / refine (a draft or point)',
      ne: 'अझ तिखार्नु / सुधार गर्नु',
      example: {
        de: 'Ich schärfe die Einleitung bis morgen früh noch nach.',
        en: 'I\'ll refine the intro by tomorrow morning.',
        ne: 'म भोलि बिहानसम्म भूमिका अझ प्रस्ट बनाइदिन्छु।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Tobias gives blunt German feedback on your draft. Stay calm, thank him, and say you\'ll sharpen it by 3 p.m.',
        ne: 'तोबियासले तपाईंको ड्राफ्टमा सीधा फिडब्याक दिन्छन्। नआत्तिई धन्यवाद दिएर तीन बजेसम्म सुधार्छु भन्नुहोस्।',
      },
      cue: { de: 'Der zweite Absatz ist mir noch zu unklar, das passt so noch nicht.', speaker: 'tobias' },
      model: { de: 'Danke für das offene Feedback — ich schärf den Absatz bis drei nach.', speaker: 'lakshmi' },
      explain: {
        en: 'Thanking for directness + giving a concrete fix time sounds calm and senior.',
        ne: 'सीधा फिडब्याकको लागि धन्यवाद दिएर समय तोक्दा आत्मविश्वासी सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena asks for feedback on her slides. Praise the layout first, then offer one small suggestion on point two.',
        ne: 'लेनाले आफ्नो स्लाइड कस्तो छ भनेर सोध्छिन्। पहिले ढाँचा राम्रो छ भनेर बुँदा दुईमा सानो सुझाव दिनुहोस्।',
      },
      cue: { de: 'Hey, kannst du mal kurz über meine Folien schauen?', speaker: 'lena' },
      model: { de: 'Ich find den Aufbau super! Bei Punkt zwei hätte ich noch \'nen kleinen Vorschlag.', speaker: 'lakshmi' },
      explain: {
        en: 'Warm, clear, and collaborative — great German peer feedback.',
        ne: 'मिठास र स्पष्टता मिलेको, सहकर्मीलाई दिन मिल्ने एकदम राम्रो फिडब्याक।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You and Tobias had a minor misunderstanding about a deadline. Suggest clearing it up calmly.',
        ne: 'डेडलाइनको विषयमा तपाईं र तोबियासबीच सानो गलतफहमी भयो। शान्तसँग कुरा मिलाउन भन्नुहोस्।',
      },
      cue: { de: 'Hä, ich dachte, das sollte erst nächsten Montag raus?', speaker: 'tobias' },
      model: { de: 'Ich glaub, wir haben wohl aneinander vorbeigeredet — lass uns das kurz klären.', speaker: 'lakshmi' },
      explain: {
        en: '"Aneinander vorbeireden" removes blame so you can align immediately.',
        ne: '"Aneinander vorbeireden" भन्दा कसैलाई दोष नदिई तुरुन्त कुरा मिल्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Four hours are missing on your monthly payslip. Flag it neutrally to Frau Weber.',
        ne: 'महिनाको तलब स्लिपमा चार घण्टा कम आएको छ। फ्राउ वेबरलाई शान्त भएर भन्नुहोस्।',
      },
      cue: { de: 'Gibt es sonst noch etwas Organisatorisches, Frau Shrestha?', speaker: 'weber' },
      model: { de: 'Ja, auf meiner Lohnabrechnung fehlen leider vier Stunden — könnten wir da kurz draufschauen?', speaker: 'lakshmi' },
      explain: {
        en: 'Polite, factual, and zero awkwardness — completely normal in German offices.',
        ne: 'शान्त र तथ्यपरक तरिका — जर्मन अफिसमा यस्तो कुरा उठाउनु पूरै सामान्य हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'In your 1-on-1, Frau Weber asks what you want to discuss. Bring up your expanded scope and ask to talk about pay.',
        ne: '१-अन-१ भेटमा फ्राउ वेबरले अरू केही विषय छ कि सोध्छिन्। बढेको जिम्मेवारी बताउँदै तलबको कुरा राख्नुहोस्।',
      },
      cue: { de: 'Welches Thema möchten Sie heute gern noch ansprechen?', speaker: 'weber' },
      model: { de: 'Da mein Verantwortungsbereich gewachsen ist, würde ich gern übers Gehalt sprechen.', speaker: 'lakshmi' },
      explain: {
        en: 'Linking pay directly to expanded responsibility makes the request grounded and fair.',
        ne: 'बढेको जिम्मेवारीसँग जोडेर तलबको कुरा राख्दा ठिक र बलियो सुनिन्छ।',
      },
    },
  ],

  mission: {
    en: 'Write down two concrete wins you had recently (at work, uni, or life) and say aloud in German: "Seit [Monat] habe ich zusätzlich ... übernommen — ich würde gern über meine Entwicklung sprechen."',
    ne: 'हालै तपाईंले काम वा पढाइमा गरेको दुईवटा राम्रो उपलब्धि टिप्नुहोस् अनि जर्मनमा ठूलो स्वरले अभ्यास गर्नुहोस्: "Seit [महिना] habe ich zusätzlich ... übernommen — ich würde gern über meine Entwicklung sprechen."',
  },
};
