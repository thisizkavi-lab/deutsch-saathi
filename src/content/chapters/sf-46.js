// Part V · Chapter 46 — Pro & Contra, Nachfragen & Meinung ändern
export default {
  id: 'sf-46',
  level: 'V',
  unit: 'ausdruck',
  status: 'ready',
  scene: 'opinion-table-chat',
  title: {
    de: 'Pro & Contra, Nachfragen & Meinung ändern',
    en: 'Weighing Trade-Offs, Clarifying & Conceding Gracefully',
    ne: 'राम्रो–नराम्रो पाटो हेर्ने र विचार बदल्ने तरिका',
  },

  canDo: [
    {
      en: 'Weigh pros and cons cleanly with one clear main reason and a real example.',
      ne: 'एउटा मुख्य कारण र ठोस उदाहरण दिएर राम्रो–नराम्रो दुवै पाटो स्पष्ट राख्न सक्छु।',
    },
    {
      en: 'Clarify broad claims first and highlight shared ground before pushing back.',
      ne: 'फरक मत राख्नुअघि कुरा ठ्याक्कै बुझ्न र मिलेका कुरा पहिले देखाउन सक्छु।',
    },
    {
      en: 'Play devil\'s advocate lightly, concede strong points openly, and cool down circular debates.',
      ne: 'उल्टो पाटोबाट तर्क जाँच्न, बलियो कुरा खुलेर मान्न र घुमिरहने बहस शान्तसँग टुङ्ग्याउन सक्छु।',
    },
  ],

  situation: {
    en: 'In a Köln seminar with Frau Weber, a café debate with Tobias, and an intense WG chat with Hannah, Lakshmi weighs trade-offs clearly without getting defensive. She checks what people really mean first, credits strong counterpoints aloud, and knows how to pause a conversation going in circles.',
    ne: 'कोलोनको सेमिनारमा फ्राउ वेबरसँग, क्याफेमा तोबियाससँग अनि WG मा हान्नासँग गफिँदा लक्ष्मी राम्रो–नराम्रो दुवै पाटो शान्तसँग तौलन्छिन्। उनी पहिले अर्काको कुरा राम्ररी बुझ्छिन्, बलियो तर्क खुलेर मान्छिन् र बहस घुमिरहँदा सहजै विराम लगाउँछिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Weighing trade-offs & clarifying before pushback',
        ne: 'दुवै पाटो हेर्ने र पहिले बुझेर मात्र फरक मत राख्ने',
      },
      setting: {
        en: 'Afternoon seminar room with Frau Weber — formal "Sie" debate on remote work.',
        ne: 'दिउँसो सेमिनार कोठामा फ्राउ वेबरसँग — घरबाट काम गर्ने विषयमा औपचारिक "Sie" छलफल।',
      },
      register: 'formal',
      scene: 'meeting-board',
      lines: [
        {
          id: 'd1-1',
          speaker: 'weber',
          de: 'Frau Shrestha, manche sagen, Homeoffice zerstört den Teamgeist komplett. Wie sehen Sie das?',
          en: 'Ms. Shrestha, some say working from home completely ruins team spirit. How do you see it?',
          ne: 'फ्राउ श्रेष्ठ, कतिपय भन्छन् घरबाट काम गर्दा टिमको भावना पूरै हराउँछ। तपाईंलाई के लाग्छ?',
          focus: ['Teamgeist'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Nur damit ich Sie richtig verstehe: Meinen Sie Vollzeit-Homeoffice oder hybride Modelle?',
          en: 'Just so I understand you right: do you mean full-time remote or hybrid setups?',
          ne: 'तपाईंको कुरा ठ्याक्कै बुझ्नलाई: पूरा समय घरबाटै काम कि हाइब्रिड तरिका भन्न खोज्नुभएको हो?',
          focus: ['Nur damit ich Sie richtig verstehe'],
        },
        {
          id: 'd1-3',
          speaker: 'weber',
          de: 'Eher reine Remote-Arbeit, bei der man sich kaum noch persönlich trifft.',
          en: 'More purely remote work, where people barely meet in person anymore.',
          ne: 'अलि पूरै रिमोट कामको कुरा, जहाँ मान्छे प्रत्यक्ष भेट्नै पाउँदैनन्।',
          focus: ['persönlich'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Einerseits spart man viel Pendelzeit, andererseits fehlt im Alltag der spontane Austausch.',
          en: 'On one hand you save tons of commute time; on the other, everyday spontaneous chats go missing.',
          ne: 'एकातिर आउने–जाने समय धेरै बच्छ, अर्कातिर दैनिक भेटघाट र सहज कुराकानी कम हुन्छ।',
          focus: ['Einerseits', 'andererseits'],
        },
        {
          id: 'd1-5',
          speaker: 'weber',
          de: 'Das stimmt. Und was überwiegt für Sie persönlich bei dieser Abwägung?',
          en: 'True. And what tips the balance for you personally when weighing that up?',
          ne: 'त्यो त हो। अनि दुवै पाटो तौलँदा तपाईंलाई व्यक्तिगत रूपमा कुन भारी लाग्छ?',
          focus: ['Abwägung'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Mein Hauptgrund fürs hybride Modell ist Fokus. Unterm Strich sind zwei Bürotage ideal.',
          spoken: 'Mir geht\'s vor allem um Fokus — unterm Strich find ich zwei Bürotage ideal.',
          en: 'My main reason for hybrid is focus. Bottom line, two office days are ideal.',
          ne: 'हाइब्रिड रोज्नुको मेरो मुख्य कारण फोकस हो। समग्रमा हप्तामा दुई दिन अफिस जानु सबैभन्दा ठिक लाग्छ।',
          focus: ['Mein Hauptgrund', 'Unterm Strich'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Devil\'s advocate & conceding a strong point',
        ne: 'उल्टो पाटो जाँच्ने र बलियो तर्क खुलेर मान्ने',
      },
      setting: {
        en: 'Over coffee with Tobias in Köln — lively casual "du" debate about cashless cafés and shops.',
        ne: 'कोलोनको क्याफेमा तोबियाससँग — कार्ड मात्र चल्ने पसल र क्याफेबारे सहज "du" छलफल।',
      },
      register: 'informal',
      scene: 'opinion-table-chat',
      lines: [
        {
          id: 'd2-1',
          speaker: 'tobias',
          de: 'Komplett bargeldlose Cafés find ich super — da gibt\'s kaum echte Nachteile, oder?',
          en: 'I think completely cashless cafés are awesome — there are barely any real downsides, right?',
          ne: 'नगद नलिने क्याफे मलाई गजब लाग्छ — खासै बेफाइदा त छैन होला, हैन?',
          focus: ['Nachteile'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Beim Grundgedanken bin ich voll bei dir, die Umsetzung seh ich aber kritisch.',
          spoken: 'Beim Grundgedanken bin ich bei dir — nur beim Wie seh ich\'s anders.',
          en: 'I\'m totally with you on the core idea, just skeptical about how it gets done.',
          ne: 'मूल विचारमा म तिमीसँग पूरै सहमत छु, तर कसरी लागु गर्ने भन्नेमा अलि शङ्का छ।',
          focus: ['bin ich voll bei dir'],
        },
        {
          id: 'd2-3',
          speaker: 'tobias',
          de: 'Mal ganz ketzerisch gefragt: Was wäre denn konkret der Worst Case für dich?',
          en: 'Playing devil\'s advocate here: what would the concrete worst case be for you?',
          ne: 'अलि उल्टो कोणबाट सोधूँ है: तिम्रो विचारमा सबैभन्दा नराम्रो अवस्था के हुन सक्छ?',
          focus: ['Mal ganz ketzerisch gefragt'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Ältere Leute oder Kinder mit Taschengeld stehen ohne Karte vor verschlossenen Türen.',
          en: 'Older folks or kids with pocket money are stuck at the door without a card.',
          ne: 'बुढापाका वा खल्तीखर्च बोकेका बच्चाहरू कार्ड नभए पसलमै पस्न नपाउने अवस्था हुन्छ।',
          focus: ['ohne Karte'],
        },
        {
          id: 'd2-5',
          speaker: 'tobias',
          de: 'Okay, fair — da hast du echt \'nen Punkt! Bargeld braucht man wohl weiterhin.',
          en: 'Okay, fair — you\'ve really got a point there! People would probably still need cash.',
          ne: 'ल, ठिक भन्यौ — तिम्रो कुरामा साँच्चै दम छ! नगद विकल्प त पक्कै चाहिन्छ होला।',
          focus: ['da hast du echt \'nen Punkt'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Und umgekehrt räum ich ein: „Nur Barzahlung“ in der Bäckerei nervt mittlerweile echt.',
          spoken: 'Stimmt auch wieder: „Nur Barzahlung“ beim Bäcker nervt mich auch.',
          en: 'And flipping it around, I\'ll admit: "cash only" at the bakery is honestly annoying by now.',
          ne: 'अनि अर्को पाटो पनि मान्छु: बेकरीमा अझै "नगद मात्र" भन्दा चाहिँ आजकल दिक्क लाग्छ।',
          focus: ['räum ich ein'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Cooling down a circular debate warmly',
        ne: 'घुमिरहने बहसलाई शान्तसँग टुङ्ग्याउने',
      },
      setting: {
        en: 'Evening at the WG table with Hannah — weighing an unpaid internship vs. a paid job ("du").',
        ne: 'बेलुका WG को टेबुलमा हान्नासँग — बिना तलबको इन्टर्नसिप र जागिरबारे दोधारको गफ ("du")।',
      },
      register: 'informal',
      scene: 'thinking-pause',
      lines: [
        {
          id: 'd3-1',
          speaker: 'hannah',
          de: 'Ich weiß nicht — das Praktikum klingt toll, aber ohne Gehalt wird\'s echt knapp.',
          en: 'I don\'t know — the internship sounds great, but without pay things get really tight.',
          ne: 'खै के गरूँ — इन्टर्नसिप सुन्दा त राम्रो छ, तर तलब नभए खर्च चलाउनै गाह्रो हुन्छ।',
          focus: ['echt knapp'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Das mit den Kontakten ist schon stichhaltig, nur deine Miete läuft halt weiter.',
          en: 'The networking argument is solid, it\'s just that your rent keeps running either way.',
          ne: 'चिनजान बढ्छ भन्ने तर्क बलियो छ, तर तिम्रो कोठाभाडा त रोकिँदैन नि।',
          focus: ['stichhaltig'],
        },
        {
          id: 'd3-3',
          speaker: 'hannah',
          de: 'Ja, genau — aber was, wenn ich die Absage später total bereue?',
          en: 'Yeah, exactly — yet what if I totally regret passing up this chance later?',
          ne: 'हो त नि — तर पछि यो मौका छोडेकोमा पछुतो लाग्यो भने के गर्ने?',
          focus: ['bereue'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Du, ich glaub, wir drehen uns grad im Kreis. Lassen wir\'s kurz sacken!',
          en: 'Hey, I think we\'re going in circles right now. Let\'s let it sink in for a bit!',
          ne: 'सुन् न, हामी अहिले एउटै कुरामा घुमिरहेका छौँ जस्तो छ। एकछिन यत्तिकै थन्काएर सोच्न दिऊँ!',
          focus: ['wir drehen uns grad im Kreis', 'sacken'],
        },
        {
          id: 'd3-5',
          speaker: 'hannah',
          de: 'Hast recht, mein Kopf raucht schon. Schlafen wir mal \'ne Nacht drüber.',
          spoken: 'Hast recht — schlafen wir mal \'ne Nacht drüber.',
          en: 'You\'re right, my head\'s already spinning. Let\'s sleep on it overnight.',
          ne: 'ठिक भन्यौ, मेरो त टाउकै तातिसक्यो। आज रातभरि सुतेर शान्तसँग सोचौँला।',
          focus: ['\'ne Nacht drüber'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Genau! Morgen beim Kaffee schauen wir in Ruhe noch mal drauf, versprochen.',
          en: 'Exactly! Tomorrow over coffee we\'ll look at it calmly again, promise.',
          ne: 'ठ्याक्कै! भोलि कफी पिउँदै फेरि आरामले हेरौँला, पक्का।',
          focus: ['in Ruhe'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-46-p-1',
      de: 'Für mich spricht vor allem ein Punkt dafür: Ich spare im Alltag enorm viel Zeit.',
      spoken: 'Mein Hauptgrund ist einfach die gewonnene Zeit.',
      register: 'neutral',
      en: 'For me there\'s one main point in favor: I save a huge amount of time every day.',
      ne: 'मेरो लागि यसको एउटा मुख्य कारण छ: दैनिक जीवनमा मेरो धेरै समय बच्छ।',
      note: {
        en: 'Leading with one crisp reason ("Mein Hauptgrund ist einfach ...") + one concrete detail immediately anchors any opinion.',
        ne: 'एउटा मुख्य कारण ("Mein Hauptgrund ist einfach ...") र एउटा ठोस उदाहरणबाट सुरु गर्दा तपाईंको कुरा तुरुन्त स्पष्ट हुन्छ।',
      },
    },
    {
      id: 'sf-46-p-2',
      de: 'Einerseits klingt das echt gut, andererseits ist es leider ziemlich teuer.',
      spoken: 'Einerseits klingt das super, andererseits ist es mir echt zu teuer.',
      register: 'neutral',
      en: 'On the one hand that sounds really good; on the other, it\'s unfortunately pretty expensive.',
      ne: 'एकातिर यो सुन्दा एकदम राम्रो लाग्छ, अर्कातिर यो अलि महँगो छ।',
      note: {
        en: '"Einerseits ..., andererseits ..." is the cleanest way to show you see both sides before giving your own take.',
        ne: '"Einerseits ..., andererseits ..." आफ्नो अन्तिम धारणा राख्नुअघि दुवै पाटो बुझेको देखाउने सबैभन्दा सजिलो ढाँचा हो।',
      },
    },
    {
      id: 'sf-46-p-3',
      de: 'Unterm Strich überwiegen für mich klar die Vorteile.',
      spoken: 'Unterm Strich find ich die Lösung echt gut.',
      register: 'neutral',
      en: 'All things considered, the advantages clearly win out for me.',
      ne: 'समग्रमा हेर्दा मेरो लागि यसका फाइदाहरू नै भारी पर्छन्।',
      note: {
        en: 'Literally "under the bottom line" — plug any takeaway after "Unterm Strich überwiegt für mich ..." or "Unterm Strich find ich ...".',
        ne: 'अन्तिम निष्कर्ष सुनाउँदा "Unterm Strich ..." सेमिनार र क्याफे दुवैतिर एकदम स्वाभाविक सुनिन्छ।',
      },
    },
    {
      id: 'sf-46-p-4',
      de: 'Nur damit ich dich richtig verstehe: Meinst du damit das gesamte Team?',
      spoken: 'Nur damit ich\'s richtig versteh: Meinst du das fürs ganze Team?',
      register: 'informal',
      en: 'Just so I understand you right: do you mean the whole team?',
      ne: 'तिम्रो कुरा ठ्याक्कै बुझ्नलाई: तिमीले पूरै टिमको कुरा गरेको हो?',
      note: {
        en: 'Clarifying before disagreeing prevents 80% of pointless arguments. Formal Sie: "Nur damit ich Sie richtig verstehe: Meinen Sie damit ...?"',
        ne: 'फरक मत राख्नुअघि अर्थ प्रस्ट पार्दा धेरैजसो बेकारको विवाद नै हुँदैन। औपचारिक Sie मा: "Nur damit ich Sie richtig verstehe: Meinen Sie damit ...?"',
      },
    },
    {
      id: 'sf-46-p-5',
      de: 'Meinst du, dass das immer gilt oder eher im Einzelfall?',
      register: 'informal',
      en: 'Do you think that applies always, or more case by case?',
      ne: 'यो सधैं लागु हुन्छ जस्तो लाग्छ कि खास घटनामा मात्र?',
      note: {
        en: 'Gently narrows down big sweeping claims without attacking the person.',
        ne: 'कसैले सबै कुरा एउटै डालोमा हालेर बोल्दा नरिसाई कुरा सच्याउन मद्दत गर्छ।',
      },
    },
    {
      id: 'sf-46-p-6',
      de: 'Bei dem Grundgedanken bin ich voll bei dir — nur beim Wie seh ich\'s ein bisschen anders.',
      register: 'informal',
      en: 'I\'m completely with you on the core idea — I just see the how a bit differently.',
      ne: 'मूल विचारमा म पूरै साथमा छु — तर गर्ने तरिकामा चाहिँ अलि फरक सोच्छु।',
      note: {
        en: 'Highlighting shared ground first keeps the other person open to hearing your pushback.',
        ne: 'पहिले मिलेको कुरा देखाउँदा अर्को मान्छे तपाईंको फरक मत सुन्न तयार हुन्छ।',
      },
    },
    {
      id: 'sf-46-p-7',
      de: 'Mal ganz ketzerisch gefragt: Was wäre denn der Worst Case?',
      register: 'informal',
      en: 'Playing devil\'s advocate for a second: what would the worst case be?',
      ne: 'अलि उल्टो प्रश्न सोधूँ है: सबैभन्दा नराम्रो भयो भने के होला?',
      note: {
        en: '"Ketzerisch gefragt" signals playfully that you\'re stress-testing the idea, not starting a fight.',
        ne: 'झगडा गर्न होइन, विचार कति बलियो छ भनेर जाँच्न मात्र सोधेको हुँ भन्ने सङ्केत दिन्छ।',
      },
    },
    {
      id: 'sf-46-p-8',
      de: 'Nur mal, um die Gegenposition durchzuspielen: Was spricht eigentlich dagegen?',
      register: 'neutral',
      en: 'Just to test out the opposite view for a moment: what actually speaks against it?',
      ne: 'एकछिन अर्को पाटोको तर्क जाँचौँ न: यसको विपक्षमा के कुरा छ नि?',
      note: {
        en: 'Works smoothly in university seminars, work meetings, and friend chats.',
        ne: 'युनिभर्सिटी सेमिनार, अफिस मिटिङ र साथीहरूको गफ सबैमा सजिलै चल्छ।',
      },
    },
    {
      id: 'sf-46-p-9',
      de: 'Okay, fair — da hast du echt \'nen starken Punkt!',
      spoken: 'Fair, da hast du echt \'nen Punkt!',
      register: 'informal',
      en: 'Okay, fair — you\'ve really got a strong point there!',
      ne: 'ल, ठिक भन्यौ — तिम्रो यो कुरामा साँच्चै दम छ!',
      note: {
        en: 'Conceding a sharp point openly earns huge respect in German conversation.',
        ne: 'अर्काको बलियो तर्क खुलेर मान्दा जर्मन समाजमा झन् सम्मान बढ्छ।',
      },
    },
    {
      id: 'sf-46-p-10',
      de: 'Stimmt, das hab ich unterschätzt — da muss ich noch mal drüber nachdenken.',
      register: 'informal',
      en: 'True, I underestimated that — I\'ll have to think that over again.',
      ne: 'हो रहेछ, मैले त्यो पाटो कम आँकेछु — यसबारे फेरि एकचोटि सोच्नुपर्यो।',
      note: {
        en: 'Lets you update your opinion gracefully without feeling awkward.',
        ne: 'लाज नमानी सहज तरिकाले आफ्नो विचार बदल्न सघाउँछ।',
      },
    },
    {
      id: 'sf-46-p-11',
      de: 'Das räume ich gern ein — das Argument ist wirklich stichhaltig.',
      register: 'formal',
      en: 'I\'ll gladly concede that — that argument really holds up.',
      ne: 'त्यो कुरा म खुलेर मान्छु — त्यो तर्क साँच्चै बलियो छ।',
      note: {
        en: 'Polished formal way to acknowledge a convincing counterpoint.',
        ne: 'औपचारिक छलफलमा अर्काको बलियो कुरा स्वीकार्ने शिष्ट तरिका।',
      },
    },
    {
      id: 'sf-46-p-12',
      de: 'Ich glaub, wir drehen uns grad im Kreis — lassen wir\'s erst mal sacken!',
      register: 'informal',
      en: 'I think we\'re going in circles right now — let\'s let it sink in for now!',
      ne: 'हामी अहिले एउटै कुरामा घुमिरहेका छौँ जस्तो छ — एकछिन यत्तिकै राखेर सोचौँला!',
      note: {
        en: '"Sacken lassen" (let it settle) cools down any looped debate warmly.',
        ne: 'तनाव नबढाई घुमिरहेको बहसलाई मीठो पाराले विराम लगाउँछ।',
      },
    },
  ],

  theory: [
    {
      kind: 'say',
      title: {
        en: 'Clarify first, share common ground, then weigh in',
        ne: 'पहिले बुझ्नुहोस्, मिलेको कुरा देखाउनुहोस्, अनि आफ्नो पाटो राख्नुहोस्',
      },
      body: {
        en: 'When someone drops a huge claim ("Homeoffice ruins everything!"), jumping straight to "Nein, das stimmt nicht!" puts everyone on the defensive. Ask one calm clarifying question first, name what you agree on, and then bring one concrete example.',
        ne: 'कसैले ठूलो दाबी गर्दा सिधै "होइन, गलत!" भन्यो भने कुरा झगडातिर जान्छ। पहिले एकपटक प्रस्ट सोध्नुहोस्, मिलेको कुरा भन्नुहोस्, अनि एउटा ठोस उदाहरणसहित आफ्नो विचार राख्नुहोस्।',
      },
      examples: [
        {
          de: 'Nur damit ich dich richtig verstehe: Meinst du das generell?',
          en: 'Just so I get you right: do you mean that in general?',
          ne: 'ठ्याक्कै बुझूँ है: यो सबैको हकमा भन्न खोजेको हो?',
        },
        {
          de: 'Beim Ziel sind wir uns einig — nur beim Weg seh ich\'s anders.',
          en: 'We agree on the goal — I just see the path differently.',
          ne: 'लक्ष्यमा त हामी एउटै छौँ — तर बाटोमा मेरो विचार अलि फरक छ।',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Changing your mind aloud is a strength in Germany',
        ne: 'जर्मनीमा खुलेर विचार बदल्नु हार होइन, परिपक्वता हो',
      },
      body: {
        en: 'In Nepal, we often avoid contradicting friends directly to protect harmony, and changing your stance mid-talk can feel like losing face. In German discussion culture, debating ideas hard while staying warm with the person is normal — and saying "Fair, da hast du echt \'nen Punkt!" signals confidence and sharp thinking, never weakness.',
        ne: 'नेपालमा हामी सम्बन्ध नबिग्रियोस् भनेर सिधै फरक मत नराख्ने र बीचैमा आफ्नो कुरा बदल्न अलि अप्ठ्यारो मान्ने बानी हुन्छ। जर्मन छलफलमा चाहिँ विचारमा खुलस्त बहस गरिन्छ तर मान्छेसँग मिजास न्यानो रहन्छ — अनि "Fair, da hast du echt \'nen Punkt!" भन्दा कमजोरी होइन, झन् फराकिलो सोचाइ देखिन्छ।',
      },
      examples: [
        {
          de: 'Stimmt, so hab ich\'s noch gar nicht gesehen!',
          en: 'True, I hadn\'t even looked at it that way!',
          ne: 'हो त नि, मैले त त्यतातिर सोचेकै थिइनँ!',
        },
        {
          de: 'Okay, überzeugt — da lenk ich gern ein.',
          en: 'Okay, convinced — I\'m happy to come around on that.',
          ne: 'ल, मानें — यसमा म तिम्रो कुरा मान्छु।',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'Label devil\'s advocate clearly — and know when to pause',
        ne: 'उल्टो पाटो जाँच्दा पहिले भनिहाल्नुहोस् — अनि रोक्ने बेला पनि चिन्नुहोस्',
      },
      body: {
        en: 'If you want to stress-test an idea, flag it openly with "Mal ganz ketzerisch gefragt..." or "Nur um die Gegenposition durchzuspielen...". And if both sides keep repeating the same point, "Wir drehen uns grad im Kreis — lassen wir\'s sacken" ends the loop with zero bad blood.',
        ne: 'कुनै विचार जाँच्न उल्टो प्रश्न सोध्नु छ भने सुरुमै "Mal ganz ketzerisch gefragt..." भन्नुहोस्, ताकि अर्को मान्छे नझस्कियोस्। अनि एउटै कुरा दोहोरिन थाले "Wir drehen uns grad im Kreis" भनेर आरामले रोक्नुहोस्।',
      },
      examples: [
        {
          de: 'Nur mal zum Durchspielen: Was spricht eigentlich dagegen?',
          en: 'Just to test it out: what actually speaks against it?',
          ne: 'एकछिन जाँचौँ न: यसको विपक्षमा के तर्क हुन सक्छ?',
        },
        {
          de: 'Lassen wir\'s mal sacken und reden morgen weiter!',
          en: 'Let\'s let it settle and pick it up tomorrow!',
          ne: 'एकछिन यत्तिकै सोच्न दिऊँ र भोलि फेरि कुरा गरौँला!',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Ich muss eingestehen, dass Ihr Argument zutreffend ist.',
      spoken: 'Fair, da hast du echt \'nen Punkt! Das überzeugt mich.',
      note: {
        en: 'Changing your mind aloud in Germany signals intellectual strength, never weakness.',
        ne: 'जर्मनीमा खुलेर अर्काको बलियो तर्क मान्नु कमजोरी होइन, आत्मविश्वासको चिनारी हो।',
      },
    },
    {
      textbook: 'Unsere Diskussion führt derzeit zu keinem Ergebnis.',
      spoken: 'Ich glaub, wir drehen uns grad ein bisschen im Kreis — lassen wir\'s erst mal sacken!',
      note: {
        en: '"Sacken lassen" (let it sink in) cools any intense chat cleanly.',
        ne: '"Sacken lassen" (मनमा बस्न दिनु) ले तातेको बहसलाई तुरुन्त शान्त बनाउँछ।',
      },
    },
    {
      textbook: 'Zusammenfassend lässt sich festhalten, dass hybrides Arbeiten sinnvoll ist.',
      spoken: 'Unterm Strich find ich hybrides Arbeiten einfach am besten.',
      note: {
        en: '"Unterm Strich" ("under the bottom line") is crisp, natural, high-fluency spoken German.',
        ne: '"Unterm Strich" छोटो, प्रस्ट र वास्तविक बोलचालको उच्च स्तरको जर्मन हो।',
      },
    },
    {
      textbook: 'Ich teile Ihre Grundannahme, sehe jedoch die Umsetzung kritisch.',
      spoken: 'Beim Grundgedanken bin ich voll bei dir — nur beim Wie seh ich\'s ein bisschen anders.',
      note: {
        en: 'Splits agreement and pushback smoothly without sounding stiff or legalistic.',
        ne: 'किताबी जस्तो नसुनिई सहमत भएको र फरक परेको भाग सहजै छुट्ट्याउँछ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-46-v-1',
      de: 'Hauptgrund',
      article: 'der',
      plural: 'die Hauptgründe',
      pos: 'noun',
      en: 'main reason',
      ne: 'मुख्य कारण',
      example: {
        de: 'Mein Hauptgrund für die WG ist die tolle Lage.',
        en: 'My main reason for choosing this WG is the great location.',
        ne: 'यो WG रोज्नुको मेरो मुख्य कारण यसको राम्रो ठाउँ हो।',
      },
    },
    {
      id: 'sf-46-v-2',
      de: 'Vorteil',
      article: 'der',
      plural: 'die Vorteile',
      pos: 'noun',
      en: 'advantage / pro',
      ne: 'फाइदा / राम्रो पाटो',
      example: {
        de: 'Ein großer Vorteil vom Zug ist, dass man unterwegs lesen kann.',
        en: 'A big advantage of the train is that you can read on the way.',
        ne: 'रेलको एउटा ठूलो फाइदा के हो भने बाटोमा पढ्न मिल्छ।',
      },
    },
    {
      id: 'sf-46-v-3',
      de: 'Nachteil',
      article: 'der',
      plural: 'die Nachteile',
      pos: 'noun',
      en: 'disadvantage / con',
      ne: 'बेफाइदा / नराम्रो पाटो',
      example: {
        de: 'Der einzige Nachteil sind die häufigen Verspätungen.',
        en: 'The only downside is the frequent delays.',
        ne: 'एउटै बेफाइदा भनेको बारम्बार हुने ढिलाइ हो।',
      },
    },
    {
      id: 'sf-46-v-4',
      de: 'Abwägung',
      article: 'die',
      plural: 'die Abwägungen',
      pos: 'noun',
      en: 'weighing up / trade-off assessment',
      ne: 'दुवै पाटो तौलने काम',
      example: {
        de: 'Am Ende ist jeder Jobwechsel eine persönliche Abwägung.',
        en: 'In the end, every job change comes down to a personal trade-off.',
        ne: 'अन्त्यमा हरेक जागिर परिवर्तन व्यक्तिगत रूपमा फाइदा–बेफाइदा तौलने कुरा हो।',
      },
    },
    {
      id: 'sf-46-v-5',
      de: 'Gegenposition',
      article: 'die',
      plural: 'die Gegenpositionen',
      pos: 'noun',
      en: 'opposing stance / counterposition',
      ne: 'अर्को पाटोको धारणा',
      example: {
        de: 'Lass uns kurz mal die Gegenposition durchspielen.',
        en: 'Let\'s test out the opposing view for a second.',
        ne: 'एकछिन अर्को पाटोको धारणा पनि जाँचेर हेरौँ।',
      },
    },
    {
      id: 'sf-46-v-6',
      de: 'Gemeinsamkeit',
      article: 'die',
      plural: 'die Gemeinsamkeiten',
      pos: 'noun',
      en: 'common ground / similarity',
      ne: 'मिल्ने कुरा / साझा पाटो',
      example: {
        de: 'Trotz der Debatte haben wir viele Gemeinsamkeiten entdeckt.',
        en: 'Despite the debate, we discovered a lot of common ground.',
        ne: 'बहस भए पनि हामीबीच धेरै साझा कुरा भेटिए।',
      },
    },
    {
      id: 'sf-46-v-7',
      de: 'Beispiel',
      article: 'das',
      plural: 'die Beispiele',
      pos: 'noun',
      en: 'example',
      ne: 'उदाहरण',
      example: {
        de: 'Ein konkretes Beispiel macht jedes Argument sofort greifbar.',
        en: 'One concrete example makes any argument click right away.',
        ne: 'एउटा ठोस उदाहरणले जुनसुकै तर्कलाई तुरुन्त प्रस्ट बनाउँछ।',
      },
    },
    {
      id: 'sf-46-v-8',
      de: 'unterm Strich',
      pos: 'phrase',
      en: 'bottom line / all things considered',
      ne: 'समग्रमा / निचोडमा',
      example: {
        de: 'Unterm Strich war das Semester echt ein voller Erfolg.',
        en: 'All things considered, the semester was a real success.',
        ne: 'समग्रमा यो सेमेस्टर साँच्चै एकदम सफल रह्यो।',
      },
    },
    {
      id: 'sf-46-v-9',
      de: 'einlenken',
      pos: 'verb',
      en: 'to come around / give in gracefully',
      ne: 'कुरा मान्नु / नरम हुनु',
      example: {
        de: 'Nach dem guten Beispiel hat Tobias sofort eingelenkt.',
        en: 'After that good example, Tobias came around right away.',
        ne: 'त्यो राम्रो उदाहरण सुनेपछि तोबियासले तुरुन्तै कुरा माने।',
      },
    },
    {
      id: 'sf-46-v-10',
      de: 'einräumen',
      pos: 'verb',
      en: 'to acknowledge / concede a point',
      ne: 'स्विकार्नु / मान्नु',
      example: {
        de: 'Ich räume gern ein, dass ich diesen Punkt übersehen habe.',
        en: 'I\'ll gladly admit that I overlooked that point.',
        ne: 'मैले त्यो बुँदा नदेखेको कुरा म खुलेर स्विकार्छु।',
      },
    },
    {
      id: 'sf-46-v-11',
      de: 'stichhaltig',
      pos: 'adj',
      en: 'valid / solid / holding water (argument)',
      ne: 'बलियो / ठोस (तर्क)',
      example: {
        de: 'Dein Einwand gegen den alten Plan war absolut stichhaltig.',
        en: 'Your objection to the old plan was completely solid.',
        ne: 'पुरानो योजनाबारे तिम्रो प्रश्न एकदम बलियो थियो।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Frau Weber repeats a sweeping claim about AI ruining university essays. Clarify what she means before replying.',
        ne: 'फ्राउ वेबरले AI ले युनिभर्सिटीको लेखन पूरै बिगार्छ भन्ने ठूलो दाबी सुनाउँछिन्। फरक मत राख्नुअघि कुरा प्रस्ट सोध्नुहोस्।',
      },
      cue: { de: 'Viele meinen, KI macht eigenständiges Denken im Studium kaputt. Stimmen Sie zu?', speaker: 'weber' },
      model: { de: 'Nur damit ich Sie richtig verstehe: Meinen Sie komplette Texte oder KI als Lernhilfe?', speaker: 'lakshmi' },
      explain: {
        en: 'Asking "Nur damit ich Sie richtig verstehe..." narrows the debate calmly and sounds sharp.',
        ne: '"Nur damit ich Sie richtig verstehe..." ले बहसलाई शान्तसँग सही ट्र्याकमा ल्याउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Tobias thinks every team should switch to a 4-day week immediately. Highlight shared ground first, then add one caveat.',
        ne: 'तोबियास सबै टिमले तुरुन्तै हप्तामा ४ दिन मात्र काम गर्नुपर्छ भन्छन्। पहिले मिलेको कुरा देखाएर अनि आफ्नो फरक पाटो राख्नुहोस्।',
      },
      cue: { de: 'Die Vier-Tage-Woche wäre für alle Jobs die perfekte Lösung, oder?', speaker: 'tobias' },
      model: { de: 'Beim Grundgedanken bin ich voll bei dir — nur in der Pflege sehe ich\'s anders.', speaker: 'lakshmi' },
      explain: {
        en: 'Agreeing with the core idea before naming one concrete exception keeps the tone warm.',
        ne: 'मूल विचारमा सहमति जनाएर एउटा ठोस उदाहरण दिँदा कुराकानी एकदम मिठो र शान्त रहन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas makes a sharp counterpoint you hadn\'t thought of. Concede it openly without getting defensive.',
        ne: 'जोनासले तपाईंले नसोचेको बलियो तर्क दिन्छन्। नहिच्किचाई खुलेर मान्नुहोस्।',
      },
      cue: { de: 'Ohne Nachtbusse kommen Leute im Schichtdienst am Stadtrand halt gar nicht heim.', speaker: 'jonas' },
      model: { de: 'Okay, fair — da hast du echt \'nen Punkt! Das hab ich unterschätzt.', speaker: 'lakshmi' },
      explain: {
        en: '"Okay, fair — da hast du echt \'nen Punkt!" sounds confident, natural, and genuinely engaged.',
        ne: '"Okay, fair — da hast du echt \'nen Punkt!" भन्दा आत्मविश्वास र खुलस्तपन दुवै देखिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena wants to stress-test a WG budget plan. Play devil\'s advocate lightly to check the worst case.',
        ne: 'लेना WG को बजेट योजनाबारे सल्लाह लिँदै छिन्। हल्का उल्टो पाटोबाट सबैभन्दा गाह्रो अवस्था सोध्नुहोस्।',
      },
      cue: { de: 'Wenn wir alle fünfzig Euro mehr einzahlen, reicht die WG-Kasse locker für alles!', speaker: 'lena' },
      model: { de: 'Mal ganz ketzerisch gefragt: Was machen wir, wenn die Nachzahlung noch höher ausfällt?', speaker: 'lakshmi' },
      explain: {
        en: 'Flagging "Mal ganz ketzerisch gefragt" shows you\'re testing the plan together, not criticizing Lena.',
        ne: '"Mal ganz ketzerisch gefragt" ले लेनालाई होइन, योजनालाई मात्र जाँच्दै छु भन्ने प्रस्ट पार्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You and Hannah have been debating the same decision for 40 minutes. Cool down the loop warmly.',
        ne: 'तपाईं र हान्ना एउटै निर्णयमा ४० मिनेटदेखि घुमिरहनुभएको छ। कुराकानीलाई मीठो पाराले विराम लगाउनुहोस्।',
      },
      cue: { de: 'Aber wenn ich absage, krieg ich so eine Stelle vielleicht nie wieder.', speaker: 'hannah' },
      model: { de: 'Ich glaub, wir drehen uns grad im Kreis — lassen wir\'s erst mal sacken!', speaker: 'lakshmi' },
      explain: {
        en: '"Wir drehen uns im Kreis" + "sacken lassen" gives both of you breathing room.',
        ne: '"Wir drehen uns im Kreis" र "sacken lassen" ले दुवैलाई शान्त भएर सोच्ने समय दिन्छ।',
      },
    },
  ],

  mission: {
    en: 'Pick one everyday topic today (like coffee vs. tea, or big city vs. small town) and speak aloud a 3-step mini take: "Einerseits..., andererseits... Unterm Strich überwiegt für mich..." — then add one playful "Okay, fair — da hast du echt \'nen Punkt!"',
    ne: 'आजै एउटा दैनिक विषय (जस्तै ठूलो सहर कि सानो ठाउँ) छानेर मुखले ३ वाक्यमा बोल्नुहोस्: "Einerseits..., andererseits... Unterm Strich überwiegt für mich..." — अनि अन्त्यमा "Okay, fair — da hast du echt \'nen Punkt!" पनि अभ्यास गर्नुहोस्।',
  },
};
