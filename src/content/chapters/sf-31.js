// Part III · Chapter 31 — Besprechungen, Video-Calls & Präsentieren
export default {
  id: 'sf-31',
  level: 'III',
  unit: 'arbeitsalltag',
  status: 'ready',
  scene: 'video-call',
  title: {
    de: 'Besprechungen, Video-Calls & Präsentieren',
    en: 'In-Person & Video Meetings, Presenting & Q&A',
    ne: 'मिटिङ, भिडियो कल र प्रेजेन्टेसन',
  },

  canDo: [
    {
      en: 'Handle Zoom and Teams audio glitches and screen sharing calmly in everyday German.',
      ne: 'जूम वा टिम्स कलमा माइक अड्किँदा र स्क्रिन सेयर गर्दा सहज जर्मनमा कुरा मिलाउन सक्छु।',
    },
    {
      en: 'Jump into fast meetings politely, park tangents, and keep calls ending on time.',
      ne: 'छिटो चलिरहेको मिटिङमा नम्र भएर आफ्नो कुरा राख्न, अनावश्यक विषय पछि सार्न र समयमै मिटिङ सक्न सक्छु।',
    },
    {
      en: 'Walk colleagues through slides, pass the floor smoothly, and answer tough Q&A without bluffing.',
      ne: 'स्लाइड प्रस्टसँग बुझाउन, अर्को साथीलाई पालो दिन र थाहा नभएको प्रश्नको इमानदार जवाफ दिन सक्छु।',
    },
  ],

  situation: {
    en: 'At her office in Köln, Lakshmi runs a morning Teams sync with Tobias and Lena before presenting fresh numbers to Frau Weber and Herr Schmidt. She learns how German teams handle muted mics, brisk interruptions, punctual wrap-ups, and honest Q&A.',
    ne: 'कोलोनको अफिसमा लक्ष्मीले बिहान तोबियास र लेनासँग टिम्स कल गर्छिन्, अनि फ्राउ वेबर र हेर श्मिटअगाडि स्लाइड देखाउँछिन्। यसबाट उनी माइक म्युट हुँदा सम्झाउन, बीचमा पालो माग्न, समयमै मिटिङ सक्न र थाहा नभएको कुरा नढाँटी भन्न सिक्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Video call tech smoothness & jumping in',
        ne: 'भिडियो कलमा माइक, स्क्रिन सेयर र बोल्ने पालो',
      },
      setting: {
        en: '9:30 a.m. team Teams call with Tobias and Lena — casual workplace "du".',
        ne: 'बिहान ९:३० बजे तोबियास र लेनासँग टिम्स कल — सहज अफिसको "du"।',
      },
      register: 'informal',
      scene: 'video-call',
      lines: [
        {
          id: 'd1-1',
          speaker: 'tobias',
          de: 'Morgen zusammen! Oh, Lakshmi — kurzer Hinweis, du bist noch stumm!',
          spoken: 'Morgen! Lakshmi, du bist noch gemutet!',
          en: 'Morning everyone! Oh, Lakshmi — quick heads-up, you\'re still muted!',
          ne: 'सबैलाई गुड मर्निङ! ए लक्ष्मी — तिम्रो माइक अझै म्युट छ है!',
          focus: ['du bist noch stumm'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Haha, Klassiker! Jetzt hört ihr mich, oder? Sieht man meinen Bildschirm?',
          en: 'Haha, classic! You can hear me now, right? Can you see my screen?',
          ne: 'हाहा, सधैं यस्तै हुन्छ! अहिले आवाज सुनियो, हैन? मेरो स्क्रिन देखियो?',
          focus: ['Sieht man meinen Bildschirm?'],
        },
        {
          id: 'd1-3',
          speaker: 'lena',
          de: 'Ja, perfekt! Ach, bei der Gelegenheit müssen wir noch kurz übers Logo reden.',
          en: 'Yes, perfect! Oh, while we\'re at it, we still need to talk briefly about the logo.',
          ne: 'अँ, ठ्याक्कै देखियो! ए, यही मौकामा हामीले लोगोबारे पनि एकछिन कुरा गर्नुपर्छ।',
          focus: ['bei der Gelegenheit'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Darf ich da kurz einhaken? Lass uns das Logo für nachher parken.',
          en: 'May I jump in briefly there? Let\'s park the logo for later.',
          ne: 'यहाँ एकछिन बीचमा बोलूँ है? लोगोको कुरा अहिलेलाई पछि सारौँ न।',
          focus: ['kurz einhaken', 'parken'],
        },
        {
          id: 'd1-5',
          speaker: 'tobias',
          de: 'Gute Idee! Mit Blick auf die Uhr haben wir noch fünf Minuten.',
          en: 'Good idea! Keeping an eye on the clock, we still have five minutes.',
          ne: 'राम्रो आइडिया! घडी हेर्दा हामीसँग अब पाँच मिनेट मात्र बाँकी छ।',
          focus: ['Mit Blick auf die Uhr'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Schaffen wir locker! Ich zeig schnell den letzten Punkt, dann sind wir durch.',
          en: 'We\'ll manage that easily! I\'ll show the last point quickly, then we\'re done.',
          ne: 'सजिलै भ्याउँछौँ! म छिट्टै अन्तिम बुँदा देखाउँछु, अनि हाम्रो मिटिङ सकियो।',
          focus: ['dann sind wir durch'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Presenting slides & handling tough Q&A',
        ne: 'स्लाइड प्रेजेन्टेसन र गाह्रो प्रश्नको जवाफ',
      },
      setting: {
        en: '11:00 a.m. client presentation with Frau Weber and Herr Schmidt — formal "Sie".',
        ne: 'बिहान ११ बजे फ्राउ वेबर र हेर श्मिटसँग प्रेजेन्टेसन — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'meeting-board',
      lines: [
        {
          id: 'd2-1',
          speaker: 'weber',
          de: 'Danke für die Einführung, Frau Shrestha. Haben Sie einen kurzen Überblick für uns?',
          en: 'Thanks for the intro, Ms. Shrestha. Do you have a quick overview for us?',
          ne: 'परिचयको लागि धन्यवाद, फ्राउ श्रेष्ठ। के तपाईंसँग हाम्रो लागि छोटो सारांश छ?',
          focus: ['kurzen Überblick'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Sehr gern! Auf der nächsten Folie sehen Sie die drei wichtigsten Schritte.',
          en: 'Gladly! On the next slide you\'ll see the three most important steps.',
          ne: 'अवश्य! अर्को स्लाइडमा तपाईंले तीनवटा मुख्य चरणहरू देख्नुहुनेछ।',
          focus: ['Auf der nächsten Folie'],
        },
        {
          id: 'd2-3',
          speaker: 'schmidt',
          de: 'Kurze Rückfrage: Wie hoch waren die genauen Versandkosten im April?',
          en: 'Quick follow-up question: how high were the exact shipping costs in April?',
          ne: 'एउटा सानो प्रश्न: अप्रिल महिनामा ठ्याक्कै ढुवानी खर्च कति परेको थियो?',
          focus: ['Kurze Rückfrage'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Gute Frage — die genaue Zahl habe ich gerade nicht im Kopf.',
          spoken: 'Gute Frage — die Zahl hab ich grad nicht parat, ich prüf das kurz!',
          en: 'Good question — I don\'t have the exact number in my head right now.',
          ne: 'राम्रो प्रश्न — ठ्याक्कै अंक अहिले मेरो दिमागमा छैन।',
          focus: ['nicht im Kopf'],
        },
        {
          id: 'd2-5',
          speaker: 'weber',
          de: 'Kein Problem! Reichen Sie uns die Zahl einfach im Anschluss nach?',
          en: 'No problem! Could you just follow up with the number right after?',
          ne: 'केही छैन! मिटिङ सकिएलगत्तै त्यो अंक पठाइदिनुहुन्छ नि?',
          focus: ['im Anschluss'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Sehr gern, direkt per Mail! Damit übergebe ich an Tobias für den Zeitplan.',
          en: 'Gladly, right away by email! With that I\'ll hand over to Tobias for the timeline.',
          ne: 'पक्कै, तुरुन्तै इमेलमा पठाइदिन्छु! अब समयतालिकाको लागि म तोबियासलाई पालो दिन्छु।',
          focus: ['Damit übergebe ich'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Quick wrap-up & action notes at the desk',
        ne: 'मिटिङपछिको छोटो समीक्षा र नोट (Protokoll)',
      },
      setting: {
        en: '12:05 p.m. back at the office desks with Tobias — casual workplace "du".',
        ne: 'दिउँसो १२:०५ बजे अफिसको डेस्कमा तोबियाससँग — सहज अफिसको "du"।',
      },
      register: 'informal',
      scene: 'office-desk',
      lines: [
        {
          id: 'd3-1',
          speaker: 'tobias',
          de: 'Das lief richtig rund, Lakshmi! Hast du die Rückfrage von Herrn Schmidt notiert?',
          en: 'That went really smoothly, Lakshmi! Did you jot down Herr Schmidt\'s follow-up question?',
          ne: 'आजको प्रेजेन्टेसन एकदम राम्रो भयो, लक्ष्मी! हेर श्मिटको प्रश्न टिप्यौ नि?',
          focus: ['richtig rund'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Ja, klar! Ich prüf die Zahl gleich und schick sie direkt raus.',
          en: 'Yes, of course! I\'ll check the figure right away and send it straight out.',
          ne: 'अँ, टिपेँ नि! म अहिले नै त्यो अंक हेरेर तुरुन्तै पठाइदिन्छु।',
          focus: ['direkt raus'],
        },
        {
          id: 'd3-3',
          speaker: 'tobias',
          de: 'Super! Wer schreibt eigentlich das kurze Protokoll für die ganze Runde?',
          en: 'Great! Actually, who\'s writing the short meeting notes for the whole group?',
          ne: 'एकदम राम्रो! अनि सबैको लागि मिटिङको छोटो नोट (Protokoll) चाहिँ कसले लेख्ने हो?',
          focus: ['das kurze Protokoll'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Das übernehm ich gern — drei knappe Punkte mit den nächsten Schritten reichen, oder?',
          en: 'I\'ll gladly take that — three crisp points with next steps are enough, right?',
          ne: 'म लेखिदिन्छु नि — अर्को कामका तीनवटा छोटा बुँदा भए पुग्छ, हैन?',
          focus: ['nächsten Schritten'],
        },
        {
          id: 'd3-5',
          speaker: 'tobias',
          de: 'Absolut, kurz und knackig! Magst du die Folien auch direkt mit anhängen?',
          en: 'Absolutely, short and snappy! Would you like to attach the slides right away too?',
          ne: 'पक्कै, छोटो र छरितो! अनि स्लाइड पनि सँगै जोडेर पठाइदिन्छ्यौ?',
          focus: ['kurz und knackig'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Mach ich! In zehn Minuten liegt alles bei euch im Postfach.',
          en: 'Will do! In ten minutes everything will be sitting in your inbox.',
          ne: 'हस, गरिहाल्छु! दस मिनेटमा सबै कुरा तिमीहरूको इमेलमा आइपुग्छ।',
          focus: ['im Postfach'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-31-p-1',
      de: 'Kurzer Hinweis — du bist noch auf stumm!',
      spoken: 'Du bist noch gemutet!',
      register: 'informal',
      en: 'Quick heads-up — you\'re still on mute!',
      ne: 'सानो जानकारी — तिम्रो माइक अझै म्युट छ!',
      note: {
        en: 'Use "Sie sind noch stumm" in formal calls; "gemutet" is super common among young teams.',
        ne: 'औपचारिक कलमा "Sie sind noch stumm" भन्नुहोस्; युवा टिममा "gemutet" धेरै चल्छ।',
      },
    },
    {
      id: 'sf-31-p-2',
      de: 'Könnt ihr meinen Bildschirm sehen? Super, dann starte ich.',
      spoken: 'Sieht man meinen Bildschirm? Perfekt, los geht\'s!',
      register: 'informal',
      en: 'Can you all see my screen? Great, then I\'ll get started.',
      ne: 'मेरो स्क्रिन देखियो सबैलाई? ल ठिक छ, म सुरु गर्छु।',
      note: {
        en: 'In formal meetings, switch to "Können Sie meinen Bildschirm sehen?"',
        ne: 'औपचारिक मिटिङमा "Können Sie meinen Bildschirm sehen?" भन्नुहोस्।',
      },
    },
    {
      id: 'sf-31-p-3',
      de: 'Sorry, du bist grad abgehackt — kannst du den letzten Satz wiederholen?',
      register: 'informal',
      en: 'Sorry, you\'re breaking up right now — can you repeat that last sentence?',
      ne: 'सरी, तिम्रो आवाज अलिकति काटियो — अन्तिम वाक्य फेरि भनिदिन्छौ?',
      note: {
        en: '"Du bist grad abgehackt" or "Die Verbindung hängt grad" sounds natural when Wi-Fi glitches.',
        ne: 'इन्टरनेट अड्किँदा "Du bist grad abgehackt" वा "Die Verbindung hängt grad" भन्दा प्राकृतिक सुनिन्छ।',
      },
    },
    {
      id: 'sf-31-p-4',
      de: 'Darf ich an der Stelle kurz einhaken?',
      spoken: 'Darf ich da ganz kurz reingrätschen?',
      register: 'neutral',
      en: 'May I jump in briefly at this point?',
      ne: 'के म यहाँ एकछिन बीचमा आफ्नो कुरा राख्न सक्छु?',
      note: {
        en: 'Polite, confident way to take the floor without talking over colleagues ("reingrätschen" is casual with teammates).',
        ne: 'अरूको कुरा नकाटी नम्र तर आत्मविश्वासका साथ बोल्ने पालो लिने तरिका ("reingrätschen" साथीभाइसँगको सहज टिममा मात्र बोल्नुहोस्)।',
      },
    },
    {
      id: 'sf-31-p-5',
      de: 'Lass uns das kurz parken, damit wir in der Zeit bleiben.',
      register: 'informal',
      en: 'Let\'s park that for a moment so we stay on schedule.',
      ne: 'यो कुरा एकछिन पछि सारौँ, ताकि हाम्रो मिटिङ समयमै सकियोस्।',
      note: {
        en: '"Etwas parken" is everyday German office slang for saving a side topic for later.',
        ne: 'अफिसको बोलचालमा "parken" भनेको साइडको विषयलाई अहिले रोकेर पछि छलफल गर्नु हो।',
      },
    },
    {
      id: 'sf-31-p-6',
      de: 'Auf der nächsten Folie sehen Sie die wichtigsten Zahlen.',
      register: 'formal',
      en: 'On the next slide you\'ll see the key figures.',
      ne: 'अर्को स्लाइडमा तपाईंले मुख्य अंकहरू देख्नुहुनेछ।',
      note: {
        en: 'Slide = "die Folie" in German (not "das Slide", though tech teams sometimes say both).',
        ne: 'जर्मनमा प्रेजेन्टेसन स्लाइडलाई "die Folie" भनिन्छ।',
      },
    },
    {
      id: 'sf-31-p-7',
      de: 'Damit übergebe ich an Tobias für die Zahlen.',
      spoken: 'Damit übergeb ich mal an Tobias — du bist dran!',
      register: 'neutral',
      en: 'With that I\'ll hand over to Tobias for the numbers.',
      ne: 'अब हिसाबकिताबको भागको लागि म तोबियासलाई पालो दिन्छु।',
      note: {
        en: 'Clean verbal baton pass during co-presentations.',
        ne: 'सँगै प्रेजेन्टेसन दिँदा अर्को साथीलाई सहजै पालो दिने वाक्य।',
      },
    },
    {
      id: 'sf-31-p-8',
      de: 'Sehr gute Frage — die genaue Zahl hab ich grad nicht im Kopf.',
      register: 'neutral',
      en: 'Very good question — I don\'t have the exact number in my head right now.',
      ne: 'एकदम राम्रो प्रश्न — ठ्याक्कै अंक अहिले मेरो दिमागमा छैन।',
      note: {
        en: 'Calm honesty earns far more respect in Germany than guessing.',
        ne: 'जर्मनीमा अन्दाज गरेर बोल्नुभन्दा थाहा छैन भन्नुले बढी विश्वास जित्छ।',
      },
    },
    {
      id: 'sf-31-p-9',
      de: 'Ich prüfe das gleich und reiche es direkt im Anschluss nach.',
      spoken: 'Prüf ich kurz und schick\'s gleich per Mail!',
      register: 'neutral',
      en: 'I\'ll look it up right away and send it right after.',
      ne: 'म अहिले नै हेरेर मिटिङलगत्तै पठाइदिन्छु।',
      note: {
        en: '"Nachreichen" = to submit or send a missing piece later.',
        ne: '"Nachreichen" भनेको छुटेको जानकारी पछि पठाउनु हो।',
      },
    },
    {
      id: 'sf-31-p-10',
      de: 'Mit Blick auf die Uhr: Schaffen wir noch den letzten Punkt?',
      register: 'neutral',
      en: 'With an eye on the clock: can we still fit in the last point?',
      ne: 'समय हेर्दा: हामी अन्तिम बुँदा भ्याउन सक्छौँ होला?',
      note: {
        en: 'Classic German way to keep meetings punctual down to the minute.',
        ne: 'जर्मनीमा मिटिङ ठ्याक्कै समयमै सक्न यो वाक्य धेरै प्रयोग हुन्छ।',
      },
    },
    {
      id: 'sf-31-p-11',
      de: 'Ich fasse kurz zusammen, was wir vereinbart haben.',
      spoken: 'Ich fass mal kurz zusammen, was jetzt steht.',
      register: 'neutral',
      en: 'Let me briefly summarize what we agreed on.',
      ne: 'हामीले जे-जे निधो गर्यौँ, म छोटकरीमा दोहोर्याउँछु है।',
      note: {
        en: 'A two-sentence recap at the end makes you sound super organized.',
        ne: 'अन्त्यमा दुई वाक्यमा सारांश भनिदिँदा तपाईंको काम एकदम व्यवस्थित देखिन्छ।',
      },
    },
    {
      id: 'sf-31-p-12',
      de: 'Wer schreibt heute kurz das Protokoll mit?',
      register: 'informal',
      en: 'Who\'s jotting down the quick meeting notes today?',
      ne: 'आजको मिटिङको छोटो नोट (Protokoll) कसले टिप्ने हो?',
      note: {
        en: 'German teams love short bullet-point action notes ("das Protokoll") sent right after.',
        ne: 'जर्मन टिमहरू मिटिङलगत्तै छोटो बुँदागत नोट पठाउने बानी मन पराउँछन्।',
      },
    },
  ],

  theory: [
    {
      kind: 'know',
      title: {
        en: 'German meetings run on the clock ("Mit Blick auf die Uhr")',
        ne: 'जर्मन मिटिङ ठ्याक्कै घडीअनुसार चल्छ',
      },
      body: {
        en: 'In German workplaces, starting and ending on the minute shows respect for everyone\'s calendar. If a discussion wanders off track, nobody is offended when someone gently says "Lass uns das kurz parken" or "Mit Blick auf die Uhr..." — in fact, colleagues are usually relieved!',
        ne: 'जर्मन अफिसमा मिटिङ ठ्याक्कै समयमै सुरु गरेर समयमै सक्नुलाई सबैको समयको कदर मानिन्छ। कुरा अन्तै मोडियो भने "Lass uns das kurz parken" भन्दा कोही रिसाउँदैनन्, बरु समय बच्यो भनेर खुसी हुन्छन्।',
      },
      examples: [
        {
          de: 'Lass uns das Thema kurz parken und morgen klären.',
          en: 'Let\'s park that topic for now and clarify it tomorrow.',
          ne: 'यो विषय अहिलेलाई पछि सारौँ र भोलि टुङ्ग्याऔँ।',
        },
        {
          de: 'Mit Blick auf die Uhr kommen wir zum letzten Punkt.',
          en: 'Keeping an eye on the clock, let\'s move to the last point.',
          ne: 'समय हेर्दै अब हामी अन्तिम बुँदातिर लागौँ।',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'Never bluff in Q&A — verify and follow up ("nachreichen")',
        ne: 'थाहा नभएको प्रश्नमा अन्दाज नगर्नुहोस् — पछि पठाइदिन्छु भन्नुहोस्',
      },
      body: {
        en: 'If a client or manager asks for a number you do not know, resist the urge to guess. In Germany, saying calmly "Die genaue Zahl hab ich grad nicht im Kopf — ich prüf das und reiche es nach" signals competence and reliability far more than improvising.',
        ne: 'क्लाइन्ट वा म्यानेजरले सोधेको अंक ठ्याक्कै थाहा छैन भने अन्दाज गरेर नबोल्नुहोस्। शान्तसँग "अहिले दिमागमा छैन, हेरेर तुरुन्त इमेलमा पठाइदिन्छु" भन्दा तपाईं अझ भरपर्दो र जिम्मेवार देखिनुहुन्छ।',
      },
      examples: [
        {
          de: 'Will ich jetzt nicht raten — ich schau\'s gleich nach!',
          en: 'I don\'t want to guess right now — I\'ll check it right away!',
          ne: 'म अहिले अन्दाज गर्दिनँ — तुरुन्तै जाँचेर भन्छु है!',
        },
        {
          de: 'Ich reiche Ihnen die Zahl heute Nachmittag per Mail nach.',
          en: 'I\'ll follow up with the number by email this afternoon.',
          ne: 'म आज दिउँसो इमेलमार्फत त्यो अंक पठाइदिन्छु।',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Jumping into a fast German meeting without feeling rude',
        ne: 'नरिसाई र अभद्र नलागी छिटो मिटिङमा आफ्नो पालो लिने तरिका',
      },
      body: {
        en: 'In Nepali conversations, we often wait patiently for a long pause before speaking. In fast German meetings, that pause may never come! A tiny polite opener like "Darf ich da kurz einhaken?" signals respect while claiming your turn cleanly.',
        ne: 'नेपाली कुराकानीमा हामी अर्को मान्छे पूर्ण रूपमा चुप लागेपछि मात्र बोल्ने गर्छौँ। तर जर्मन मिटिङ अलि छिटो चल्छ र लामो सन्नाटा नआउन सक्छ! त्यसैले "Darf ich da kurz einhaken?" जस्तो सानो नम्र वाक्यले सम्मान पनि देखाउँछ र तपाईंको पालो पनि सुरक्षित गर्छ।',
      },
      table: {
        caption: {
          en: 'Quick meeting signals for every moment',
          ne: 'मिटिङको हरेक अवस्थामा काम लाग्ने छोटा वाक्य',
        },
        head: ['Moment', 'Casual (du)', 'Formal (Sie)'],
        rows: [
          ['Muted mic', 'Du bist noch stumm!', 'Sie sind noch stumm!'],
          ['Jump in', 'Darf ich kurz einhaken?', 'Darf ich hier kurz einhaken?'],
          ['Park tangent', 'Lass uns das kurz parken.', 'Lassen Sie uns das kurz parken.'],
          ['Pass floor', 'Ich übergebe an Tobias.', 'Damit übergebe ich an Herrn Schmidt.'],
        ],
      },
    },
  ],

  realTalk: [
    {
      textbook: 'Ihr Mikrofon ist noch deaktiviert.',
      spoken: 'Du bist noch gemutet!',
      note: {
        en: '"Du bist noch stumm!" or "Du bist noch gemutet!" — probably the single most spoken German sentence since 2020.',
        ne: '"Du bist noch stumm!" वा "Du bist noch gemutet!" — सन् २०२० यता जर्मनीमा सायद सबैभन्दा धेरै बोलिएको वाक्य यही हो।',
      },
    },
    {
      textbook: 'Wir sollten dieses Nebenthema vertagen.',
      spoken: 'Lass uns das kurz parken, damit wir in der Zeit bleiben.',
      note: {
        en: 'Germans genuinely appreciate meetings that wrap up punctually on the minute.',
        ne: 'जर्मन सहकर्मीहरू ठ्याक्कै समयमै सकिने मिटिङलाई एकदमै मन पराउँछन्।',
      },
    },
    {
      textbook: 'Das entzieht sich meiner Kenntnis.',
      spoken: 'Will ich jetzt nicht raten — ich schau\'s gleich nach und meld mich!',
      note: {
        en: 'Admitting you\'ll double-check beats bluffing every single time in Germany.',
        ne: 'अन्दाज लगाउनुभन्दा "हेरेर खबर गर्छु" भन्नु सधैं बढी विश्वसनीय मानिन्छ।',
      },
    },
    {
      textbook: 'Ich übergebe nun das Wort an meinen Kollegen.',
      spoken: 'Damit übergeb ich mal an Tobias — du übernimmst, oder?',
      note: {
        en: 'Warm, relaxed hand-off when co-presenting with a teammate.',
        ne: 'सहकर्मीसँग मिलेर प्रेजेन्टेसन दिँदा सहज र मिलनसार तरिकाले पालो दिने वाक्य।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-31-v-1',
      de: 'Besprechung',
      article: 'die',
      plural: 'die Besprechungen',
      pos: 'noun',
      en: 'meeting / briefing',
      ne: 'मिटिङ / बैठक',
      example: {
        de: 'Um zehn Uhr beginnt unsere kurze Besprechung.',
        en: 'Our quick meeting starts at ten o\'clock.',
        ne: 'बिहान दस बजे हाम्रो छोटो मिटिङ सुरु हुन्छ।',
      },
    },
    {
      id: 'sf-31-v-2',
      de: 'Bildschirm',
      article: 'der',
      plural: 'die Bildschirme',
      pos: 'noun',
      en: 'screen / monitor',
      ne: 'स्क्रिन',
      example: {
        de: 'Ich teile mal kurz meinen Bildschirm mit euch.',
        en: 'Let me share my screen with you all for a second.',
        ne: 'म एकछिन तिमीहरूसँग मेरो स्क्रिन सेयर गर्छु है।',
      },
    },
    {
      id: 'sf-31-v-3',
      de: 'Folie',
      article: 'die',
      plural: 'die Folien',
      pos: 'noun',
      en: 'presentation slide',
      ne: 'स्लाइड',
      example: {
        de: 'Auf Folie drei siehst du den neuen Zeitplan.',
        en: 'On slide three you can see the new schedule.',
        ne: 'तेस्रो स्लाइडमा तिमीले नयाँ समयतालिका देख्न सक्छौ।',
      },
    },
    {
      id: 'sf-31-v-4',
      de: 'Punkt',
      article: 'der',
      plural: 'die Punkte',
      pos: 'noun',
      en: 'point / agenda item',
      ne: 'बुँदा / विषय',
      example: {
        de: 'Wir haben heute noch zwei offene Punkte.',
        en: 'We still have two open items today.',
        ne: 'आज हाम्रो अझै दुईवटा बुँदा बाँकी छन्।',
      },
    },
    {
      id: 'sf-31-v-5',
      de: 'Überblick',
      article: 'der',
      plural: 'die Überblicke',
      pos: 'noun',
      en: 'overview / summary',
      ne: 'छोटो सारांश / समग्र झलक',
      example: {
        de: 'Ich gebe erst einen kurzen Überblick über das Projekt.',
        en: 'First I\'ll give a quick overview of the project.',
        ne: 'पहिले म प्रोजेक्टको छोटो सारांश बताउँछु।',
      },
    },
    {
      id: 'sf-31-v-6',
      de: 'Rückfrage',
      article: 'die',
      plural: 'die Rückfragen',
      pos: 'noun',
      en: 'follow-up question',
      ne: 'थप प्रश्न',
      example: {
        de: 'Gibt es zu diesem Punkt noch Rückfragen?',
        en: 'Are there any follow-up questions on this point?',
        ne: 'यो बुँदामा अझै केही थप प्रश्न छन् कि?',
      },
    },
    {
      id: 'sf-31-v-7',
      de: 'Protokoll',
      article: 'das',
      plural: 'die Protokolle',
      pos: 'noun',
      en: 'meeting minutes / notes',
      ne: 'मिटिङको टिपोट (नोट)',
      example: {
        de: 'Lakshmi schickt nach dem Call das kurze Protokoll rum.',
        en: 'Lakshmi sends around the short meeting notes after the call.',
        ne: 'कल सकिएपछि लक्ष्मीले छोटो टिपोट सबैलाई पठाउँछिन्।',
      },
    },
    {
      id: 'sf-31-v-8',
      de: 'stumm',
      pos: 'adj',
      en: 'muted / silent',
      ne: 'म्युट / आवाज बन्द',
      example: {
        de: 'Du bist noch auf stumm — wir hören dich nicht!',
        en: 'You\'re still on mute — we can\'t hear you!',
        ne: 'तिम्रो माइक अझै म्युट छ — आवाज सुनिएन!',
      },
    },
    {
      id: 'sf-31-v-9',
      de: 'teilen',
      pos: 'verb',
      en: 'to share (e.g. a screen)',
      ne: 'सेयर गर्नु',
      example: {
        de: 'Kannst du die Datei kurz im Chat teilen?',
        en: 'Can you share the file in the chat quickly?',
        ne: 'त्यो फाइल एकछिन च्याटमा सेयर गरिदिन सक्छौ?',
      },
    },
    {
      id: 'sf-31-v-10',
      de: 'einhaken',
      pos: 'verb',
      en: 'to jump in / interject politely',
      ne: 'बीचमा कुरा जोड्नु / बोल्ने पालो लिनु',
      example: {
        de: 'Darf ich da ganz kurz einhaken?',
        en: 'May I jump in really quickly there?',
        ne: 'के म यहाँ एकछिन बीचमा बोलूँ?',
      },
    },
    {
      id: 'sf-31-v-11',
      de: 'übergeben',
      pos: 'verb',
      en: 'to hand over (the floor / a task)',
      ne: 'पालो दिनु / जिम्मा दिनु',
      example: {
        de: 'Damit übergebe ich an Lena für die nächsten Folien.',
        en: 'With that I\'ll hand over to Lena for the next slides.',
        ne: 'अब अर्को स्लाइडको लागि म लेनालाई पालो दिन्छु।',
      },
    },
    {
      id: 'sf-31-v-12',
      de: 'nachreichen',
      pos: 'verb',
      en: 'to follow up with / send later',
      ne: 'पछि पठाउनु / थप बुझाउनु',
      example: {
        de: 'Die fehlende Zahl reiche ich heute Nachmittag nach.',
        en: 'I\'ll follow up with the missing figure this afternoon.',
        ne: 'छुटेको अंक म आज दिउँसो पठाइदिन्छु।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Tobias is talking on Zoom, but his mic is muted and Lena can\'t hear him either. Give Tobias a friendly heads-up.',
        ne: 'जूम कलमा तोबियास बोलिरहेका छन् तर माइक म्युट छ र लेनाले पनि सुनेकी छैनन्। तोबियासलाई सहजै सम्झाइदिनुहोस्।',
      },
      cue: { de: 'Hörst du Tobias? Bei mir kommt leider gar kein Ton an!', speaker: 'lena' },
      model: { de: 'Kurzer Hinweis, Tobias — du bist noch auf stumm!', speaker: 'lakshmi' },
      explain: {
        en: 'Warm and crisp — "du bist noch auf stumm" or "noch gemutet" is how everyone says it.',
        ne: '"du bist noch auf stumm" वा "noch gemutet" सबैभन्दा स्वाभाविक सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena starts drifting onto an off-topic logo question. Jump in politely and suggest parking it.',
        ne: 'लेना मुख्य विषय छोडेर अर्कै कुरातिर लागिन्। नम्र भएर बीचमा बोल्दै पछि सार्न भन्नुहोस्।',
      },
      cue: { de: 'Und beim Logo müssten wir vielleicht auch noch mal die Farben ändern.', speaker: 'lena' },
      model: { de: 'Darf ich kurz einhaken? Lass uns das Logo für nachher parken.', speaker: 'lakshmi' },
      explain: {
        en: 'Pairing "Darf ich kurz einhaken?" with "parken" keeps the meeting focused without tension.',
        ne: '"einhaken" र "parken" सँगै बोल्दा कसैलाई नराम्रो नलागी मिटिङ समयमै चल्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Herr Schmidt asks for an exact figure you don\'t remember. Answer honestly and promise to send it right after.',
        ne: 'हेर श्मिटले तपाईंलाई याद नभएको ठ्याक्कै अंक सोध्छन्। नढाँटी इमानदार जवाफ दिनुहोस्।',
      },
      cue: { de: 'Wissen Sie spontan, wie viele Bestellungen im März offen waren?', speaker: 'schmidt' },
      model: { de: 'Gute Frage — die Zahl habe ich nicht im Kopf, ich reiche sie gleich nach.', speaker: 'lakshmi' },
      explain: {
        en: 'Calmly promising "ich reiche sie gleich nach" sounds far more professional than guessing.',
        ne: 'अन्दाज नगरी "तुरुन्त हेरेर पठाइदिन्छु" भन्दा व्यावसायिक र भरपर्दो देखिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You just finished your slides. Hand the floor cleanly to Tobias for the numbers.',
        ne: 'तपाईंको स्लाइड सकियो। अब हिसाबकिताबको भागको लागि तोबियासलाई पालो दिनुहोस्।',
      },
      cue: { de: 'Vielen Dank für den Überblick, Frau Shrestha! Wie geht es weiter?', speaker: 'weber' },
      model: { de: 'Sehr gern! Damit übergebe ich an Tobias für die Zahlen.', speaker: 'lakshmi' },
      explain: {
        en: '"Damit übergebe ich an [Name]" is the cleanest verbal hand-off in German presentations.',
        ne: '"Damit übergebe ich an [नाम]" प्रेजेन्टेसनमा पालो दिने सबैभन्दा सफा तरिका हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Only three minutes remain before the next call. Point to the clock and suggest wrapping up.',
        ne: 'अर्को मिटिङ सुरु हुन तीन मिनेट मात्र बाँकी छ। समय सम्झाउँदै सक्न प्रस्ताव गर्नुहोस्।',
      },
      cue: { de: 'Sollen wir noch schnell ein weiteres Thema aufmachen?', speaker: 'tobias' },
      model: { de: 'Mit Blick auf die Uhr würde ich das lieber kurz parken.', speaker: 'lakshmi' },
      explain: {
        en: '"Mit Blick auf die Uhr" gently reminds the room to end punctually.',
        ne: '"Mit Blick auf die Uhr" ले सबैलाई समयको ख्याल राख्न मिठोसँग सम्झाउँछ।',
      },
    },
  ],

  mission: {
    en: 'Before your next video call or study group, say these three lines aloud once: "Sieht man meinen Bildschirm?", "Darf ich kurz einhaken?", and "Ich schau\'s gleich nach und reiche es nach."',
    ne: 'अर्को भिडियो कल वा ग्रुप मिटिङअघि यी तीन वाक्य ठूलो स्वरमा एकपटक अभ्यास गर्नुहोस्: "Sieht man meinen Bildschirm?", "Darf ich kurz einhaken?" र "Ich schau\'s gleich nach und reiche es nach."',
  },
};
