// Part I · Chapter 04 — Ähm, wie bitte? Nachfragen & Zeit gewinnen
export default {
  id: 'sf-04',
  level: 'I',
  unit: 'kontakte',
  status: 'ready',
  scene: 'listening-nod',
  title: {
    de: 'Ähm, wie bitte? Nachfragen & Zeit gewinnen',
    en: 'Active Listening, Buying Time & Clarifying',
    ne: 'ध्यानले सुन्ने, सोच्न समय लिने र फेरि सोध्ने',
  },

  canDo: [
    {
      en: 'Keep conversations warm and flowing with real German listening cues like "Ach so!", "Echt?", and "Genau".',
      ne: 'Ach so!, Echt? र Genau जस्ता स्वाभाविक रिएक्सन दिएर कुराकानी जीवन्त राख्न सक्छु।',
    },
    {
      en: 'Buy two calm seconds to think using natural German fillers instead of freezing.',
      ne: 'नअकमकिई सोच्न दुई सेकेन्ड समय लिन जर्मन फिलर शब्दहरू प्रयोग गर्न सक्छु।',
    },
    {
      en: 'Ask someone to repeat, slow down, or explain a German word politely and confidently.',
      ne: 'नबुझेको कुरा दोहोर्याउन, बिस्तारै बोल्न वा शब्दको अर्थ बुझाउन शिष्टतापूर्वक भन्न सक्छु।',
    },
  ],

  situation: {
    en: 'When Lena talks at native speed in a noisy Köln café, Lakshmi stays right in the flow with warm German listening cues. In class and with Jonas, she buys calm thinking seconds and clarifies missed words without freezing.',
    ne: 'हल्लाखल्ला भएको कोलोनको क्याफेमा लेना छिटो जर्मन बोल्दा लक्ष्मी स्वाभाविक रिएक्सन दिँदै गफ अगाडि बढाउँछिन्। क्लासमा र जोनाससँग पनि उनी नअकमकिई सोच्न समय लिन्छिन् र नबुझेको शब्द मजाले फेरि सोध्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Active listening at a café',
        ne: 'क्याफेमा साथीको कुरा ध्यानले सुन्दै',
      },
      setting: {
        en: 'Noisy afternoon café in Ehrenfeld — casual "du" with Lena.',
        ne: 'दिउँसो एरेनफेल्डको व्यस्त क्याफेमा — लेनासँग सहज "du"।',
      },
      register: 'informal',
      scene: 'listening-nod',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lena',
          de: 'Stell dir vor, meine Bahn hatte vierzig Minuten Verspätung!',
          en: 'Imagine this — my train was forty minutes late!',
          ne: 'सोच न, आज मेरो रेल चालीस मिनेट ढिला भयो!',
          focus: ['Stell dir vor'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Echt jetzt? Krass! Und wie bist du hergekommen?',
          en: 'Seriously? Wild! So how did you get here?',
          ne: 'हो र?! बाफरे! अनि यहाँ कसरी आयौ त?',
          focus: ['Echt jetzt?', 'Krass!'],
        },
        {
          id: 'd1-3',
          speaker: 'lena',
          de: 'Ich bin einfach gelaufen — war eigentlich ganz schön.',
          en: 'I just walked — it was actually pretty nice.',
          ne: 'म सिधै हिँडेर आएँ — खासमा रमाइलै भयो।',
          focus: ['eigentlich'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Ach so! Bei dem Wetter macht das sogar Sinn.',
          en: 'Oh, I see! In this weather that actually makes sense.',
          ne: 'ए, त्यसो पो! यस्तो राम्रो मौसममा त हिँड्नै मज्जा हुन्छ।',
          focus: ['Ach so!'],
        },
        {
          id: 'd1-5',
          speaker: 'lena',
          de: 'Genau! Wann wollen wir nächste Woche mal zusammen kochen?',
          en: 'Exactly! When shall we cook together next week?',
          ne: 'हो त! अर्को हप्ता कहिले सँगै खाना पकाउने?',
          focus: ['Genau!'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Gute Frage — lass mich kurz überlegen. Dienstag passt super!',
          en: 'Good question — let me think for a sec. Tuesday works great!',
          ne: 'राम्रो प्रश्न — एकछिन सोच्न देऊ है। मंगलबार एकदम मिल्छ!',
          focus: ['Gute Frage', 'lass mich kurz überlegen'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Catching missed words calmly',
        ne: 'नबुझेको शब्द शान्तसँग फेरि सोध्ने',
      },
      setting: {
        en: 'During German class — polite "Sie" with Frau Weber.',
        ne: 'जर्मन क्लासमा — फ्राउ वेबरसँग शिष्ट "Sie"।',
      },
      register: 'formal',
      scene: 'pardon-lean-in',
      lines: [
        {
          id: 'd2-1',
          speaker: 'weber',
          de: 'Denken Sie bitte daran: Auf dieser Flasche ist Pfand.',
          en: 'Please remember: there\'s a bottle deposit on this bottle.',
          ne: 'याद राख्नुहोला: यो बोतलमा Pfand लाग्छ।',
          focus: ['Pfand'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Entschuldigung, wie bitte? Könnten Sie das kurz wiederholen?',
          en: 'Excuse me, pardon? Could you quickly repeat that?',
          ne: 'माफ गर्नुहोला, के भन्नुभयो? एकचोटि दोहोर्याइदिनुहुन्छ कि?',
          focus: ['wie bitte?', 'wiederholen'],
        },
        {
          id: 'd2-3',
          speaker: 'weber',
          de: 'Na klar! Auf Plastikflaschen zahlt man in Deutschland Pfand.',
          en: 'Of course! In Germany you pay a deposit on plastic bottles.',
          ne: 'भइहाल्छ नि! जर्मनीमा प्लास्टिक बोतलमा Pfand तिर्नुपर्छ।',
          focus: ['Na klar!'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Was bedeutet „Pfand“ genau? Könnten Sie das kurz erklären?',
          en: 'What does "Pfand" mean exactly? Could you quickly explain it?',
          ne: '"Pfand" को ठ्याक्कै अर्थ के हो? अलि बुझाइदिनुहुन्छ कि?',
          focus: ['Was bedeutet', 'erklären'],
        },
        {
          id: 'd2-5',
          speaker: 'weber',
          de: 'Das ist ein kleiner Betrag, den Sie am Automaten zurückbekommen.',
          en: 'It\'s a small amount that you get back at the return machine.',
          ne: 'यो सानो रकम हो, जुन मेसिनमा बोतल फिर्ता गर्दा फिर्ता पाइन्छ।',
          focus: ['zurückbekommen'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Ach so, jetzt verstehe ich! Vielen Dank, Frau Weber!',
          spoken: 'Ach so, jetzt versteh\' ich! Danke, Frau Weber!',
          en: 'Oh, now I get it! Thank you very much, Frau Weber!',
          ne: 'ए, अब बुझेँ! धेरै धन्यवाद, फ्राउ वेबर!',
          focus: ['Ach so', 'verstehe ich'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Pausing smoothly instead of freezing',
        ne: 'अकमकिने सट्टा सोच्न दुई सेकेन्ड लिने',
      },
      setting: {
        en: 'Evening walk along the Rhine — relaxed "du" with Jonas.',
        ne: 'बेलुका राइन नदी किनारमा हिँड्दै — जोनाससँग सहज "du"।',
      },
      register: 'informal',
      scene: 'thinking-pause',
      lines: [
        {
          id: 'd3-1',
          speaker: 'jonas',
          de: 'Sag mal, was gefällt dir an Köln am besten?',
          en: 'Tell me, what do you like best about Köln?',
          ne: 'भन न, तिमीलाई कोलोनको कुन कुरा सबैभन्दा मन पर्छ?',
          focus: ['Sag mal'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Ähm, Moment mal — also, das ist eine gute Frage.',
          en: 'Um, hang on — well, that\'s a good question.',
          ne: 'अँ, एकछिन है — खासमा यो राम्रो प्रश्न हो।',
          focus: ['Ähm', 'Moment mal', 'also'],
        },
        {
          id: 'd3-3',
          speaker: 'jonas',
          de: 'Kein Stress, lass dir ruhig Zeit!',
          en: 'No rush, take your time!',
          ne: 'हतार छैन, आरामले सोच न!',
          focus: ['Kein Stress'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Na ja, kommt drauf an. Im Sommer definitiv der Rhein!',
          en: 'Well, it depends. In summer, definitely the Rhine!',
          ne: 'अँ, समयअनुसार फरक पर्छ। गर्मीमा त पक्का राइन नदी किनार!',
          focus: ['Na ja', 'kommt drauf an'],
        },
        {
          id: 'd3-5',
          speaker: 'jonas',
          de: 'Stimmt! Und wie heißt dein Lieblingsessen aus Nepal auf Deutsch?',
          en: 'True! And what\'s your favorite food from Nepal called in German?',
          ne: 'हो नि! अनि नेपालको तिम्रो सबैभन्दा मन पर्ने खानालाई जर्मनमा के भन्छन्?',
          focus: ['Stimmt!', 'auf Deutsch'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Hm, wie sagt man das? Teigtaschen — wir sagen einfach Momos!',
          en: 'Hmm, how do you say it? Dumplings — we just say momos!',
          ne: 'हम्, के भन्छन् रे? Teigtaschen — हामी त सिधै म:म भन्छौँ!',
          focus: ['wie sagt man das'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-04-p-1',
      de: 'Ach so, jetzt versteh\' ich!',
      register: 'neutral',
      en: 'Oh I see, now I get it!',
      ne: 'ए, त्यसो पो! अब बुझेँ!',
      note: {
        en: 'The classic German "lightbulb moment" cue.',
        ne: 'कुरा झट्ट बुझियो भनेर देखाउने सबैभन्दा स्वाभाविक जर्मन रिएक्सन।',
      },
    },
    {
      id: 'sf-04-p-2',
      de: 'Genau!',
      spoken: 'Stimmt!',
      register: 'neutral',
      en: 'Exactly! / True!',
      ne: 'ठ्याक्कै! / हो त!',
      note: {
        en: 'Drop these in while listening so your friend knows you\'re right there with them.',
        ne: 'अरूले बोलिरहँदा बीचमा यस्ता छोटा शब्द थप्दा ध्यानले सुनिरहेको देखिन्छ।',
      },
    },
    {
      id: 'sf-04-p-3',
      de: 'Echt? Krass!',
      spoken: 'Echt jetzt?',
      register: 'informal',
      en: 'Really? Wild!',
      ne: 'हो र? बाफरे!',
      note: {
        en: 'Shows genuine surprise and keeps your friend\'s story rolling.',
        ne: 'अचम्म लागेको देखाएर साथीलाई अझै कथा सुनाउन हौसला दिन्छ।',
      },
    },
    {
      id: 'sf-04-p-4',
      de: 'Ähm, Moment mal, ich überlege kurz.',
      spoken: 'Ähm, Moment mal!',
      register: 'neutral',
      en: 'Um, hold on a sec, let me think.',
      ne: 'अँ, एकछिन है, म यसो सोच्छु।',
      note: {
        en: 'Buys two calm seconds while you grab the word you want — works smoothly in both du and Sie.',
        ne: 'आफूले खोजेको शब्द सम्झन दुई सेकेन्ड समय दिन्छ — du र Sie दुवैमा मजाले चल्छ।',
      },
    },
    {
      id: 'sf-04-p-5',
      de: 'Also, gute Frage — lass mich kurz überlegen.',
      spoken: 'Ähm, lass mich kurz überlegen.',
      register: 'informal',
      en: 'Well, good question — let me think for a second.',
      ne: 'राम्रो प्रश्न — एकछिन सोच्न देऊ न।',
      note: {
        en: 'Sounds poised and fluent; swap "lass" to "lassen Sie" in formal Sie rooms.',
        ne: 'शान्त र आत्मविश्वासी सुनिन्छ; औपचारिक Sie मा "lassen Sie mich kurz überlegen" भन्नुहोस्।',
      },
    },
    {
      id: 'sf-04-p-6',
      de: 'Na ja, kommt drauf an.',
      register: 'informal',
      en: 'Well, it depends.',
      ne: 'अँ, अवस्थाअनुसार फरक पर्छ।',
      note: {
        en: 'Super natural German bridge when a question isn\'t just yes or no.',
        ne: 'सिधै हो वा होइन भन्न नमिल्ने प्रश्नमा बडो मजाले काम लाग्छ।',
      },
    },
    {
      id: 'sf-04-p-7',
      de: 'Wie bitte?',
      register: 'neutral',
      en: 'Pardon? / Sorry, come again?',
      ne: 'के भन्नुभयो? (शिष्ट)',
      note: {
        en: 'Polite, warm, and works everywhere — always choose this over blunt "Was?".',
        ne: 'जहाँ पनि मिल्ने शिष्ट तरिका — ठाडो "Was?" को सट्टा सधैं यही भन्नुहोस्।',
      },
    },
    {
      id: 'sf-04-p-8',
      de: 'Sorry, hab\' ich grad nicht mitbekommen.',
      spoken: 'Sorry, noch mal kurz?',
      register: 'informal',
      en: 'Sorry, I missed that just now.',
      ne: 'सरी है, मैले भर्खरै ठ्याक्कै सुनिनँ।',
      note: {
        en: 'Everyday café phrase when background noise swallows a sentence.',
        ne: 'हल्लाखल्लामा कसैको कुरा छुट्दा साथीसँग भनिने स्वाभाविक वाक्य।',
      },
    },
    {
      id: 'sf-04-p-9',
      de: 'Könnten Sie das kurz wiederholen?',
      register: 'formal',
      en: 'Could you quickly repeat that?',
      ne: 'एकचोटि दोहोर्याइदिनुहुन्छ कि?',
      note: {
        en: 'Adding "kurz" makes polite clarification feel light and effortless.',
        ne: '"kurz" थप्दा दोहोर्याउन मागेको कुरा हल्का र सहज सुनिन्छ।',
      },
    },
    {
      id: 'sf-04-p-10',
      de: 'Könnten Sie bitte etwas langsamer sprechen?',
      spoken: 'Geht es vielleicht ein bisschen langsamer?',
      register: 'formal',
      en: 'Could you please speak a bit slower?',
      ne: 'कृपया अलि बिस्तारै बोलिदिनुहुन्छ कि?',
      note: {
        en: 'Clear and polite — people in Germany appreciate when you just ask directly (with friends: "Kannst du ein bisschen langsamer reden?").',
        ne: 'स्पष्ट र शिष्ट — जर्मनीमा सिधै यसरी भन्दा मान्छेले खुसीसाथ बिस्तारै बोल्छन् (साथीसँग: "Kannst du ein bisschen langsamer reden?")।',
      },
    },
    {
      id: 'sf-04-p-11',
      de: 'Was heißt das auf Deutsch?',
      spoken: 'Wie sagt man das auf Deutsch?',
      register: 'neutral',
      en: 'What\'s that called in German?',
      ne: 'यसलाई जर्मनमा के भन्छन्?',
      note: {
        en: 'The quickest way to turn any daily chat into a vocabulary boost.',
        ne: 'दैनिक गफगाफमै नयाँ शब्द सिक्ने सबैभन्दा छिटो तरिका।',
      },
    },
    {
      id: 'sf-04-p-12',
      de: 'Wie meinst du das?',
      spoken: 'Wie meinst du das genau?',
      register: 'informal',
      en: 'What do you mean by that?',
      ne: 'तिम्रो भन्नुको मतलब के हो?',
      note: {
        en: 'Great when you heard every word, but want to clarify the idea behind it (formal: "Wie meinen Sie das?").',
        ne: 'शब्द सुने पनि भन्न खोजेको कुरा प्रस्ट बुझ्नुपर्दा एकदम काम लाग्छ (औपचारिक: "Wie meinen Sie das?")।',
      },
    },
  ],

  theory: [
    {
      kind: 'nepali',
      title: {
        en: '"Ach so!" and "Echt?" work just like "ए, त्यसो पो!" and "हो र?!"',
        ne: '"Ach so!" र "Echt?" ठ्याक्कै "ए, त्यसो पो!" र "हो र?!" जस्तै हुन्',
      },
      body: {
        en: 'Good listeners in Germany don\'t sit silent — they keep dropping warm mini-signals like "Genau", "Stimmt", "Ach so!", and "Echt?". Just like nodding with "ए हो र!" and "हो त!" in Kathmandu, these tiny cues prove you\'re engaged even before you form a full sentence.',
        ne: 'जर्मनीमा कुरा सुन्दा कोही चुपचाप मात्र बस्दैन — बीचबीचमा "Genau", "Stimmt", "Ach so!", "Echt?" जस्ता छोटा रिएक्सन दिइरहन्छन्। काठमाडौंमा कुरा सुन्दा "ए हो र!" वा "हो त!" भनेजस्तै यिनले तपाईं कुरामा मजाले जोडिनुभएको देखाउँछन्।',
      },
      examples: [
        {
          de: 'Ach so, das wusste ich gar nicht!',
          en: 'Oh I see, I didn\'t know that at all!',
          ne: 'ए त्यसो पो, मलाई त थाहै थिएन!',
        },
        {
          de: 'Echt? Erzähl mal!',
          en: 'Really? Tell me more!',
          ne: 'हो र? ल भन त!',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'Skip blunt "Was?" — reach for "Wie bitte?" instead',
        ne: 'ठाडो "Was?" नचलाउनुहोस् — "Wie bitte?" भन्नुहोस्',
      },
      body: {
        en: 'Saying a bare "Was?" when you miss something sounds sharp or annoyed in German, almost like snapping "के रे?!" in Nepali. Use "Wie bitte?" in any room, or "Sorry, noch mal kurz?" with friends.',
        ne: 'कुरा नसुन्दा सिधै "Was?" भन्नु जर्मनमा रुखो सुनिन्छ, नेपालीमा "के रे?!" भनेजस्तै। जस्तोसुकै ठाउँमा "Wie bitte?" भन्नुहोस्, र साथीहरूसँग "Sorry, noch mal kurz?" भन्दा मिठो सुनिन्छ।',
      },
      examples: [
        {
          de: 'Wie bitte? Ich hab\' das grad nicht verstanden.',
          en: 'Pardon? I didn\'t quite catch that just now.',
          ne: 'के भन्नुभयो? मैले भर्खरै ठ्याक्कै सुनिनँ।',
        },
        {
          de: 'Sorry, noch mal kurz?',
          en: 'Sorry, one more time quickly? (friends)',
          ne: 'सरी, एकचोटि फेरि भन न? (साथीहरूसँग)',
        },
      ],
    },
    {
      kind: 'say',
      title: {
        en: 'German fillers stop your brain from freezing',
        ne: 'जर्मन फिलर शब्दहरूले बोल्दा अड्किन दिँदैनन्',
      },
      body: {
        en: 'Native speakers say "ähm", "also", "na ja", and "Moment mal" constantly. Using German thinking words — instead of freezing in silence or jumping back to English — keeps your mouth in German mode while your brain catches up.',
        ne: 'जर्मनहरू आफैँ पनि "ähm", "also", "na ja", "Moment mal" लगातार बोलिरहन्छन्। सोच्दा चुप लागेर अड्किनु वा अङ्ग्रेजीमा हामफाल्नुभन्दा यिनै जर्मन शब्द प्रयोग गर्दा कुराको लय कहिल्यै टुट्दैन।',
      },
      examples: [
        {
          de: 'Also, lass mich kurz überlegen.',
          en: 'Well, let me think for a second.',
          ne: 'अँ, एकछिन सोच्न देऊ न।',
        },
        {
          de: 'Na ja, das kommt drauf an.',
          en: 'Well, that depends.',
          ne: 'खै, त्यो त अवस्थाअनुसार फरक पर्छ।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Entschuldigung, ich habe das akustisch nicht verstanden.',
      spoken: 'Sorry, hab\' ich grad nicht mitbekommen.',
      note: {
        en: 'Avoid blunt "Was?" — use "Wie bitte?" anywhere, or "Sorry, noch mal kurz?" with friends.',
        ne: 'ठाडो "Was?" कहिल्यै नभन्नुहोस् — "Wie bitte?" वा साथीसँग "Sorry, noch mal kurz?" धेरै सहज र शिष्ट सुनिन्छ।',
      },
    },
    {
      textbook: 'Einen Moment bitte, ich überlege.',
      spoken: 'Also, gute Frage — lass mich kurz überlegen.',
      note: {
        en: 'Germans use "ähm", "also", "Moment mal", and "na ja" constantly to bridge thoughts without awkward silence.',
        ne: 'विचार जुटाउँदा असहज सन्नाटा नहोस् भनेर जर्मनहरू "ähm", "also", "Moment mal" र "na ja" मजाले प्रयोग गर्छन्।',
      },
    },
    {
      textbook: 'Das ist sehr interessant.',
      spoken: 'Ach so! Echt spannend!',
      note: {
        en: '"Ach so!" signals a real lightbulb moment; "Echt?" and "Spannend!" keep your friend talking.',
        ne: '"Ach so!" ले कुरा बुझिएको देखाउँछ अनि "Echt?" र "Spannend!" ले साथीको कुरा अझ अगाडि बढाउँछ।',
      },
    },
    {
      textbook: 'Könnten Sie mir bitte die Bedeutung dieses Wortes erklären?',
      spoken: 'Was heißt das genau?',
      note: {
        en: 'Short, direct questions feel friendly and keep the conversation moving (with friends, also "Wie meinst du das?").',
        ne: 'छोटो र सिधा प्रश्नले कुराकानी नरोकी तुरुन्तै अर्थ स्पष्ट पार्छ (साथीसँग "Wie meinst du das?" पनि चल्छ)।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-04-v-1',
      de: 'Frage',
      article: 'die',
      plural: 'die Fragen',
      pos: 'noun',
      en: 'question',
      ne: 'प्रश्न',
      example: {
        de: 'Das ist echt eine gute Frage!',
        en: 'That really is a good question!',
        ne: 'यो साँच्चै राम्रो प्रश्न हो!',
      },
    },
    {
      id: 'sf-04-v-2',
      de: 'Wort',
      article: 'das',
      plural: 'die Wörter',
      pos: 'noun',
      en: 'word',
      ne: 'शब्द',
      example: {
        de: 'Ich kenne dieses neue Wort noch nicht.',
        en: 'I don\'t know this new word yet.',
        ne: 'मलाई यो नयाँ शब्द अझै थाहा छैन।',
      },
    },
    {
      id: 'sf-04-v-3',
      de: 'Bedeutung',
      article: 'die',
      plural: 'die Bedeutungen',
      pos: 'noun',
      en: 'meaning',
      ne: 'अर्थ',
      example: {
        de: 'Was ist die genaue Bedeutung von „Pfand“?',
        en: 'What is the exact meaning of "Pfand"?',
        ne: '"Pfand" को ठ्याक्कै अर्थ के हो?',
      },
    },
    {
      id: 'sf-04-v-4',
      de: 'genau',
      pos: 'adv',
      en: 'exactly / right',
      ne: 'ठ्याक्कै / एकदम सही',
      example: {
        de: 'Genau, das meinte ich!',
        en: 'Exactly, that\'s what I meant!',
        ne: 'ठ्याक्कै, मैले भन्न खोजेको त्यही हो!',
      },
    },
    {
      id: 'sf-04-v-5',
      de: 'langsam',
      pos: 'adj',
      en: 'slow / slowly',
      ne: 'बिस्तारै / सुस्त',
      example: {
        de: 'Bitte sprechen Sie langsam und deutlich.',
        en: 'Please speak slowly and clearly.',
        ne: 'कृपया बिस्तारै र स्पष्ट बोल्नुहोस्।',
      },
    },
    {
      id: 'sf-04-v-6',
      de: 'deutlich',
      pos: 'adj',
      en: 'clear / distinct',
      ne: 'स्पष्ट',
      example: {
        de: 'Frau Weber spricht immer sehr deutlich.',
        en: 'Frau Weber always speaks very clearly.',
        ne: 'फ्राउ वेबर सधैं एकदम स्पष्ट बोल्छिन्।',
      },
    },
    {
      id: 'sf-04-v-7',
      de: 'wiederholen',
      pos: 'verb',
      en: 'to repeat',
      ne: 'दोहोर्याउनु',
      example: {
        de: 'Könnten Sie den letzten Satz kurz wiederholen?',
        en: 'Could you quickly repeat the last sentence?',
        ne: 'अन्तिम वाक्य एकचोटि दोहोर्याइदिनुहुन्छ कि?',
      },
    },
    {
      id: 'sf-04-v-8',
      de: 'verstehen',
      pos: 'verb',
      en: 'to understand',
      ne: 'बुझ्नु',
      example: {
        de: 'Ich kann dich hier im Café gut verstehen.',
        en: 'I can understand you well here in the café.',
        ne: 'म यहाँ क्याफेमा तिम्रो कुरा राम्ररी बुझ्न सक्छु।',
      },
    },
    {
      id: 'sf-04-v-9',
      de: 'überlegen',
      pos: 'verb',
      en: 'to think over / consider',
      ne: 'सोच्नु / विचार गर्नु',
      example: {
        de: 'Lass mich kurz überlegen!',
        en: 'Let me think for a second!',
        ne: 'मलाई एकछिन सोच्न देऊ है!',
      },
    },
    {
      id: 'sf-04-v-10',
      de: 'erklären',
      pos: 'verb',
      en: 'to explain',
      ne: 'बुझाउनु / व्याख्या गर्नु',
      example: {
        de: 'Kannst du mir das Wort kurz erklären?',
        en: 'Can you quickly explain that word to me?',
        ne: 'यो शब्द मलाई एकछिन बुझाइदिन्छौ?',
      },
    },
    {
      id: 'sf-04-v-11',
      de: 'meinen',
      pos: 'verb',
      en: 'to mean',
      ne: 'भन्न खोज्नु / अर्थ लाग्नु',
      example: {
        de: 'Wie meinen Sie das genau?',
        en: 'What do you mean by that exactly?',
        ne: 'तपाईंको ठ्याक्कै भन्नुको मतलब के हो?',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Lena drops surprising news at the café. React with genuine German energy and ask why.',
        ne: 'क्याफेमा लेनाले अचम्मको खबर सुनाउँछिन्। स्वाभाविक जर्मन रिएक्सन दिएर कारण सोध्नुहोस्।',
      },
      cue: { de: 'Stell dir vor, ich ziehe nächsten Monat nach Berlin!', speaker: 'lena' },
      model: { de: 'Echt jetzt? Krass! Warum denn so plötzlich?', speaker: 'lakshmi' },
      explain: {
        en: '"Echt jetzt? Krass!" immediately sounds warm, engaged, and contemporary.',
        ne: '"Echt jetzt? Krass!" ले तुरुन्तै रमाइलो र साँचो चासो देखाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Frau Weber explains what "Feierabend" means, and it clicks. Show your lightbulb moment.',
        ne: 'फ्राउ वेबरले "Feierabend" को अर्थ बुझाइदिन्छिन् र तपाईंले झट्ट बुझ्नुभयो। धन्यवादसहित रिएक्सन दिनुहोस्।',
      },
      cue: { de: '„Feierabend“ bedeutet einfach: Die Arbeit für heute ist vorbei.', speaker: 'weber' },
      model: { de: 'Ach so, jetzt verstehe ich! Vielen Dank!', speaker: 'lakshmi' },
      explain: {
        en: '"Ach so!" is the unmistakable German "aha, now it makes sense!" cue.',
        ne: '"Ach so!" ले कुरा छर्लङ्ग बुझियो भन्ने सन्देश दिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Herr Schmidt speaks quickly at the counter and you miss the price. Ask politely for a repeat.',
        ne: 'काउन्टरमा हेर श्मिट छिटो बोल्छन् र तपाईंले भाउ सुन्नुभएन। शिष्ट तरिकाले फेरि सोध्नुहोस्।',
      },
      cue: { de: 'Das macht dann sieben achtzig inklusive Pfand.', speaker: 'schmidt' },
      model: { de: 'Entschuldigung, wie bitte? Könnten Sie das kurz wiederholen?', speaker: 'lakshmi' },
      explain: {
        en: '"Wie bitte?" plus "kurz wiederholen" stays calm and respectful at any counter.',
        ne: '"Wie bitte?" र "kurz wiederholen" हरेक पसल र अफिसमा शिष्ट र सहज सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas asks an unexpected question. Buy two calm seconds with German fillers.',
        ne: 'जोनास अचानक एउटा प्रश्न सोध्छन्। नअकमकिई जर्मन फिलर प्रयोग गरेर सोच्ने समय लिनुहोस्।',
      },
      cue: { de: 'Wo würdest du in Deutschland am liebsten Urlaub machen?', speaker: 'jonas' },
      model: { de: 'Also, gute Frage — lass mich kurz überlegen.', speaker: 'lakshmi' },
      explain: {
        en: 'Bridging with "Also, gute Frage..." lets you think comfortably without awkward silence.',
        ne: '"Also, gute Frage..." ले बिना तनाव आरामले सोच्ने समय दिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah uses a casual German word ("Kuli") you haven\'t heard yet. Ask what it means.',
        ne: 'हान्नाले तपाईंले नसुनेको शब्द ("Kuli") बोल्छिन्। यसको अर्थ सहजै सोध्नुहोस्।',
      },
      cue: { de: 'Hast du zufällig einen Kuli für mich?', speaker: 'hannah' },
      model: { de: 'Sorry, was heißt „Kuli“ genau? Das Wort kenn\' ich noch nicht.', speaker: 'lakshmi' },
      explain: {
        en: 'Asking "Was heißt ... genau?" turns unknown slang into a quick friendly explanation (Kuli = pen!).',
        ne: '"Was heißt ... genau?" भनेर सोध्दा अपरिचित बोलचालको शब्द तुरुन्तै सिक्न पाइन्छ (Kuli = कलम!)।',
      },
    },
  ],

  mission: {
    en: 'Pick two German thinking fillers ("Also..." and "Gute Frage...") and use them aloud the next time you pause while forming a German sentence instead of switching to English.',
    ne: 'दुइटा जर्मन फिलर ("Also..." र "Gute Frage...") छान्नुहोस्, अनि अर्कोपटक जर्मन वाक्य सोच्दा अड्किनुको सट्टा मुखले यिनै शब्द प्रयोग गर्नुहोस्।',
  },
};
