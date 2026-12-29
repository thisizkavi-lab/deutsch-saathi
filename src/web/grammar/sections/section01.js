// German Essential Grammar — Section 01: Erste Sätze, Verben, Fragen & Zeit (Chapters 001–012, A1)
// Target language: Contemporary German (DE) · Support languages: Everyday English (EN) & Kathmandu Nepali (NE)

export const chapters = [
  // ===========================================================================
  // CHAPTER 001 — Ich bin, ich heiße & Sie / du
  // ===========================================================================
  {
    id: '001',
    number: 1,
    sectionId: 1,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Ich bin, ich heiße & Sie / du',
    enTitle: 'Saying your name & choosing Sie or du',
    neTitle: 'आफ्नो नाम भन्ने र Sie / du छान्ने',
    enSubtitle: 'Introduce yourself with Ich bin / Ich heiße and match polite Sie or friendly du.',
    neSubtitle: 'Ich bin वा Ich heiße बाट परिचय दिनुहोस् र औपचारिक Sie वा साथीभाइको du मिलाउनुहोस्।',
    patternPreview: 'Ich bin ..., Ich heiße ..., Wie heißen Sie? / Wie heißt du?',
    sourceRef: 'A-Grammatik §1.1.2, §3.1',
    thumbScene: 'hello-wave',
    searchTerms:
      '001 1 a1 ich bin, ich heiße & sie / du saying your name & choosing sie or du आफ्नो नाम भन्ने र sie / du छान्ने introduce yourself with ich bin / ich heiße and match polite sie or friendly du. ich bin वा ich heiße बाट परिचय दिनुहोस् र औपचारिक sie वा साथीभाइको du मिलाउनुहोस्। ich bin ..., ich heiße ..., wie heißen sie? / wie heißt du? a-grammatik §1.1.2, §3.1',
    colorKey: {
      aLabel: { en: 'Introducing yourself (Ich bin / heiße)', ne: 'आफ्नो परिचय (Ich bin / heiße)' },
      bLabel: { en: 'Polite Sie vs. casual du', ne: 'तपाईं (Sie) र तिमी (du)' },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Ich heiße ..., Ich bin ..., Mein Name ist ...',
          en: 'Three natural ways to give your name',
          ne: 'आफ्नो नाम भन्न तीन सजिला तरिका',
        },
        explain: {
          en: 'Introduce yourself with Ich heiße, Ich bin, or the slightly more formal Mein Name ist — all three sound completely natural in Germany.',
          ne: 'आफ्नो नाम भन्न Ich heiße, Ich bin वा अलि औपचारिक रूपमा Mein Name ist प्रयोग गर्न सकिन्छ — तीनै तरिका जर्मनीमा एकदम स्वाभाविक सुनिन्छन्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Hallo! ' },
              {
                text: 'Ich heiße',
                tone: 'a',
                arrow: { en: 'I am called', ne: 'मेरो नाम ... हो' },
                align: 'right',
              },
              { text: ' Lakshmi.' },
            ],
            gloss: {
              en: 'Hi! My name is Lakshmi.',
              ne: 'हाई! मेरो नाम लक्ष्मी हो।',
            },
          },
          {
            parts: [
              { text: 'Guten Tag, ' },
              {
                text: 'ich bin',
                tone: 'a',
                arrow: { en: 'I am', ne: 'म ... हुँ' },
                align: 'right',
              },
              { text: ' Anna Weber.' },
            ],
            gloss: {
              en: 'Good day, I am Anna Weber.',
              ne: 'नमस्ते, म अन्ना वेबर हुँ।',
            },
          },
        ],
        scene: 'hello-wave',
        sceneTone: 'a',
        build: {
          caption: { en: 'Three ways to open', ne: 'परिचय सुरु गर्ने तीन तरिका' },
          headers: [
            { label: { en: 'Greeting', ne: 'नमस्ते / हाई-हेलो' } },
            { label: { en: 'Name opener', ne: 'नामको सुरुवात' }, tone: 'a' },
            { label: { en: 'Name', ne: 'नाम' } },
          ],
          rows: [
            [{ text: 'Hallo!' }, { text: 'Ich heiße', tone: 'a' }, { text: 'Lakshmi.' }],
            [{ text: 'Hi!' }, { text: 'Ich bin', tone: 'a' }, { text: 'Jonas.' }],
            [{ text: 'Guten Tag,' }, { text: 'mein Name ist', tone: 'a' }, { text: 'Tobias Klein.' }],
            [{ text: 'Guten Morgen,' }, { text: 'ich bin', tone: 'a' }, { text: 'Lena.' }],
          ],
        },
        memo: {
          en: 'Always write German nouns with a capital letter (Name, Tag, Morgen). For age, use sein: say "Ich bin 20 Jahre alt", not "Ich habe 20 Jahre."',
          ne: 'जर्मनमा हरेक नाउनको पहिलो अक्षर सधैँ क्यापिटल हुन्छ (Name, Tag, Morgen)। उमेर भन्न sein लाग्छ: "Ich bin 20 Jahre alt" भन्नुहोस्, "Ich habe 20 Jahre" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Guten Tag, ' }, { text: 'mein Name ist', tone: 'a' }, { text: ' Klein.' }],
            gloss: { en: 'Good day, my name is Klein.', ne: 'नमस्ते, मेरो नाम क्लाइन हो।' },
          },
          {
            parts: [{ text: 'Hallo, ' }, { text: 'ich bin', tone: 'a' }, { text: ' Lakshmi und komme aus Nepal.' }],
            gloss: { en: 'Hi, I am Lakshmi and I come from Nepal.', ne: 'हाई, म लक्ष्मी हुँ र नेपालबाट आएकी हुँ।' },
          },
          {
            parts: [{ text: 'Hi, ' }, { text: 'ich heiße', tone: 'a' }, { text: ' Hannah.' }],
            gloss: { en: 'Hi, my name is Hannah.', ne: 'हाई, मेरो नाम हन्ना हो।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hallo! ' }, { text: 'Ich bin', tone: 'a' }, { text: ' Jonas.' }],
            gloss: { en: 'Hi! I am Jonas.', ne: 'हाई! म जोनस हुँ।' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Hi Jonas! ' }, { text: 'Ich heiße', tone: 'a' }, { text: ' Lakshmi. Schön, dich kennenzulernen!' }],
            gloss: { en: 'Hi Jonas! My name is Lakshmi. Nice to meet you!', ne: 'हाई जोनस! मेरो नाम लक्ष्मी हो। चिनेर खुसी लाग्यो!' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Freut mich auch!' }],
            gloss: { en: 'Nice to meet you too!', ne: 'मलाई पनि खुसी लाग्यो!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Wie heißen Sie? vs. Wie heißt du?',
          en: 'Choosing polite Sie or friendly du',
          ne: 'तपाईं (Sie) र तिमी (du) छान्ने तरिका',
        },
        explain: {
          en: 'Use polite Sie (always capitalized) with strangers, teachers, and elders, and friendly du with classmates, friends, and kids.',
          ne: 'नचिनेको मान्छे, शिक्षक वा ठूला मान्छेलाई सधैँ क्यापिटल S भएको औपचारिक Sie भन्नुहोस्, र साथीभाइ वा उमेर मिल्नेलाई du चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Guten Tag! Wie ' },
              {
                text: 'heißen Sie',
                tone: 'b',
                arrow: { en: 'polite you (always big S)', ne: 'तपाईं (सधैँ ठूलो S)' },
                align: 'left',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'Good day! What is your name? (formal)',
              ne: 'नमस्ते! तपाईंको नाम के हो?',
            },
          },
          {
            parts: [
              { text: 'Hi! Wie ' },
              {
                text: 'heißt du',
                tone: 'b',
                arrow: { en: 'friendly you', ne: 'तिमी (साथीलाई)' },
                align: 'left',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'Hi! What is your name? (casual)',
              ne: 'हाई! तिम्रो नाम के हो?',
            },
          },
        ],
        scene: 'self-intro-handshake',
        sceneTone: 'b',
        build: {
          caption: { en: 'Match the verb to Sie or du', ne: 'Sie र du अनुसार भर्ब मिलाउनुहोस्' },
          headers: [
            { label: { en: 'Who you talk to', ne: 'कोसँग बोल्दै हुनुहुन्छ' } },
            { label: { en: 'Question', ne: 'प्रश्न' }, tone: 'b' },
            { label: { en: 'Answer', ne: 'उत्तर' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Stranger / office' }, { text: 'Wie heißen Sie?', tone: 'b' }, { text: 'Ich heiße Anna Weber.', tone: 'a' }],
            [{ text: 'Classmate / peer' }, { text: 'Wie heißt du?', tone: 'b' }, { text: 'Ich heiße Lakshmi.', tone: 'a' }],
            [{ text: 'Stranger / office' }, { text: 'Woher kommen Sie?', tone: 'b' }, { text: 'Ich komme aus Nepal.', tone: 'a' }],
            [{ text: 'Classmate / peer' }, { text: 'Woher kommst du?', tone: 'b' }, { text: 'Ich komme aus Bonn.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Nepali superpower: Nepali already separates तपाईं (formal Sie) and तिमी (casual du) naturally — use the exact same social radar in German! Always capitalize formal Sie even mid-sentence: write "Wie heißen Sie?", never "Wie heißen sie?" when speaking directly to someone.',
          ne: 'नेपाली बोल्नेलाई सजिलो फाइदा: नेपालीमा हामी पहिलेदेखि नै तपाईं (Sie) र तिमी (du) सजिलै छुट्याउँछौँ — जर्मनमा पनि त्यही बानी चलाउनुहोस्! वाक्यको बीचमा आउँदा पनि औपचारिक Sie सधैँ ठूलो S बाट लेखिन्छ: "Wie heißen Sie?" लेख्नुहोस्, "Wie heißen sie?" नलेख्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Entschuldigung, ' }, { text: 'sind Sie', tone: 'b' }, { text: ' Herr Klein?' }],
            gloss: { en: 'Excuse me, are you Mr. Klein?', ne: 'माफ गर्नुहोला, के तपाईं श्रीमान् क्लाइन हुनुहुन्छ?' },
          },
          {
            parts: [{ text: 'Hallo! ' }, { text: 'Bist du', tone: 'b' }, { text: ' auch neu im Kurs?' }],
            gloss: { en: 'Hi! Are you also new in the course?', ne: 'हाई! के तिमी पनि क्लासमा नयाँ हौ?' },
          },
          {
            parts: [{ text: 'Wie ' }, { text: 'geht es Ihnen', tone: 'b' }, { text: ', Frau Weber?' }],
            gloss: { en: 'How are you, Ms. Weber?', ne: 'तपाईंलाई कस्तो छ, श्रीमती वेबर?' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Guten Tag! ' }, { text: 'Mein Name ist', tone: 'a' }, { text: ' Weber. Und wie ' }, { text: 'heißen Sie', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Good day! My name is Weber. And what is your name?', ne: 'नमस्ते! मेरो नाम वेबर हो। अनि तपाईंको नाम के हो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Guten Tag, Frau Weber! ' }, { text: 'Ich heiße', tone: 'a' }, { text: ' Lakshmi Shrestha.' }],
            gloss: { en: 'Good day, Ms. Weber! My name is Lakshmi Shrestha.', ne: 'नमस्ते, श्रीमती वेबर! मेरो नाम लक्ष्मी श्रेष्ठ हो।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Woher ' }, { text: 'kommen Sie', tone: 'b' }, { text: ', Frau Shrestha?' }],
            gloss: { en: 'Where do you come from, Ms. Shrestha?', ne: 'तपाईं कहाँबाट आउनुभएको हो, सुश्री श्रेष्ठ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich komme aus Nepal, aus Kathmandu.' }],
            gloss: { en: 'I come from Nepal, from Kathmandu.', ne: 'म नेपाल, काठमाडौंबाट आएकी हुँ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Wie bitte? & Buchstabieren Sie bitte.',
          en: 'Asking someone to repeat or spell a name',
          ne: 'नाम दोहोर्‍याउन वा अक्षर भन्न लगाउने',
        },
        explain: {
          en: 'When a name goes by too fast, say Wie bitte? politely and ask them to spell it with Buchstabieren Sie bitte.',
          ne: 'कसैको नाम छिटो भएर नबुझ्दा शिष्ट तरिकाले Wie bitte? भन्नुहोस्, र अक्षर-अक्षर सोध्न Buchstabieren Sie bitte प्रयोग गर्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Wie bitte?',
                tone: 'b',
                arrow: { en: 'pardon me?', ne: 'हजुर, के भन्नुभयो?' },
                align: 'right',
                pos: 'top',
              },
              { text: ' ' },
              {
                text: 'Buchstabieren Sie',
                tone: 'b',
                arrow: { en: 'please spell (formal)', ne: 'अक्षर भन्नुस् न' },
                align: 'left',
              },
              { text: ' bitte.' },
            ],
            gloss: {
              en: 'Pardon me? Please spell that.',
              ne: 'हजुर, के भन्नुभयो? कृपया अक्षर-अक्षर भन्दिनुस् न।',
            },
          },
        ],
        scene: 'pardon-lean-in',
        sceneTone: 'b',
        memo: {
          en: 'In Germany, "Wie bitte?" is polite and warm — like "Sorry, could you say that again?". With strangers, say "Wie bitte?", never bare "Was?".',
          ne: 'जर्मनमा "Wie bitte?" एकदम शिष्ट सुनिन्छ — "हजुर, फेरि भन्नुस् न?" जस्तै। नचिनेको मान्छेलाई "Wie bitte?" भन्नुहोस्, ठाडो "Was?" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Entschuldigung, ' }, { text: 'wie bitte?', tone: 'b' }],
            gloss: { en: 'Excuse me, pardon?', ne: 'माफ गर्नुहोला, हजुर के भन्नुभयो?' },
          },
          {
            parts: [{ text: 'Kannst du', tone: 'b' }, { text: ' deinen Nachnamen buchstabieren?' }],
            gloss: { en: 'Can you spell your last name? (casual)', ne: 'तिमी आफ्नो थरको स्पेलिङ भन्न सक्छौ?' },
          },
          {
            parts: [{ text: 'Mein Nachname ' }, { text: 'ist', tone: 'a' }, { text: ' Klein: K-L-E-I-N.' }],
            gloss: { en: 'My last name is Klein: K-L-E-I-N.', ne: 'मेरो थर क्लाइन हो: K-L-E-I-N।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie ' }, { text: 'heißen Sie', tone: 'b' }, { text: ', bitte?' }],
            gloss: { en: 'What is your name, please?', ne: 'तपाईंको नाम के हो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich heiße', tone: 'a' }, { text: ' Lakshmi Shrestha.' }],
            gloss: { en: 'My name is Lakshmi Shrestha.', ne: 'मेरो नाम लक्ष्मी श्रेष्ठ हो।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Wie bitte? ' }, { text: 'Buchstabieren Sie', tone: 'b' }, { text: ' bitte Ihren Nachnamen.' }],
            gloss: { en: 'Pardon? Please spell your last name.', ne: 'हजुर? कृपया तपाईंको थर अक्षर-अक्षर भन्दिनुस् न।' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Gern: S-H-R-E-S-T-H-A.' }],
            gloss: { en: 'Gladly: S-H-R-E-S-T-H-A.', ne: 'हुन्छ: S-H-R-E-S-T-H-A।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use Ich heiße, Ich bin, or Mein Name ist to introduce yourself (Ich heiße Lakshmi).',
        'Choose formal Sie with strangers and casual du with peers and friends (Wie heißen Sie? / Wie heißt du?).',
        'Ask politely with Wie bitte? or Buchstabieren Sie bitte when a name is unclear (Wie bitte? Buchstabieren Sie bitte.).',
      ],
      ne: [
        'आफ्नो नाम भन्न Ich heiße, Ich bin वा Mein Name ist प्रयोग गर्नुहोस् (Ich heiße Lakshmi)।',
        'नचिनेको मान्छेलाई सधैँ ठूलो S भएको Sie र साथीलाई du प्रयोग गर्नुहोस् (Wie heißen Sie? / Wie heißt du?)।',
        'नाम नबुझ्दा शिष्ट रूपमा Wie bitte? वा Buchstabieren Sie bitte सोध्नुहोस् (Wie bitte? Buchstabieren Sie bitte.)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose the right opener', ne: 'सही रूप छान्नुहोस्' },
        instruction: { en: 'Tap the word that completes each introduction.', ne: 'परिचय पूरा गर्ने सही शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Hallo! Ich',
          options: ['heiße', 'heißt'],
          circled: 'heiße',
          after: 'Lakshmi.',
        },
        slashItems: [
          { id: '001-s1', before: 'Hi! Ich', options: ['bin', 'bist', 'ist'], correct: 'bin', after: 'Jonas.' },
          { id: '001-s2', before: 'Guten Tag, mein Name', options: ['bin', 'ist', 'heiße'], correct: 'ist', after: 'Tobias Klein.' },
          { id: '001-s3', before: 'Ich', options: ['komme', 'kommst', 'kommen'], correct: 'komme', after: 'aus Nepal.' },
          { id: '001-s4', before: 'Hallo, ich', options: ['heiße', 'heißt', 'heißen'], correct: 'heiße', after: 'Lena.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Polite Sie or casual du?', ne: 'औपचारिक Sie कि साथीभाइको du?' },
        instruction: { en: 'Pick the form that fits the person in each mini-chat.', ne: 'प्रत्येक कुराकानीमा मिल्ने Sie वा du रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Guten Tag, Frau Weber!',
          before: 'Woher kommen',
          options: ['Sie', 'du'],
          circled: 'Sie',
          after: '?',
        },
        slashItems: [
          {
            id: '001-s5',
            speakerA: 'Hi! Ich bin Mia.',
            before: 'Und wie',
            options: ['heißt du', 'heißen Sie'],
            correct: 'heißt du',
            after: '?',
          },
          {
            id: '001-s6',
            speakerA: 'Guten Tag, mein Name ist Klein.',
            before: 'Wie',
            options: ['heißt du', 'heißen Sie'],
            correct: 'heißen Sie',
            after: '?',
          },
          {
            id: '001-s7',
            speakerA: 'Hey, ich bin Ben! Bist du auch neu hier?',
            before: 'Ja! Woher',
            options: ['kommst du', 'kommen Sie'],
            correct: 'kommst du',
            after: '?',
          },
          {
            id: '001-s8',
            speakerA: 'Guten Morgen, Frau Weber!',
            before: 'Entschuldigung,',
            options: ['bist du', 'sind Sie'],
            correct: 'sind Sie',
            after: 'die Lehrerin?',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build the intro line', ne: 'परिचयको वाक्य बनाउनुहोस्' },
        instruction: { en: 'Fill in the matching German phrase from the cue.', ne: 'संकेत हेरेर मिल्ने जर्मन रूप लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Hallo, ich',
          cue: 'heißen / Lakshmi',
          answer: 'heiße Lakshmi',
          after: '.',
        },
        transformItems: [
          {
            id: '001-t1',
            before: 'Hi! Wie',
            cue: 'heißen / du',
            accepted: ['heißt du', 'heisst du'],
            displayAnswer: 'heißt du',
            after: '?',
          },
          {
            id: '001-t2',
            before: 'Guten Tag! Wie',
            cue: 'heißen / Sie',
            accepted: ['heißen Sie', 'heissen Sie'],
            displayAnswer: 'heißen Sie',
            after: '?',
          },
          {
            id: '001-t3',
            before: 'Ich',
            cue: 'kommen / aus Nepal',
            accepted: ['komme aus Nepal'],
            displayAnswer: 'komme aus Nepal',
            after: '.',
          },
          {
            id: '001-t4',
            before: 'Wie bitte?',
            cue: 'buchstabieren / Sie',
            accepted: ['Buchstabieren Sie', 'buchstabieren Sie'],
            displayAnswer: 'Buchstabieren Sie',
            after: 'bitte.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '001-own',
      cue: {
        en: 'Write one short German sentence introducing yourself (name + where you are from).',
        ne: 'आफ्नो नाम र ठाउँ बताउँदै एउटा छोटो जर्मन परिचय लेख्नुहोस्।',
      },
      example: 'Hallo, ich heiße Lakshmi und ich komme aus Nepal.',
      placeholder: {
        en: 'e.g. Hallo, ich heiße ... und ich komme aus ...',
        ne: 'जस्तै: Hallo, ich heiße ... und ich komme aus ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:ich|mein\\s+name)\\b'],
          ['\\b(?:bin|hei(?:ß|ss)e|ist|komme)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Start with Ich heiße, Ich bin, or Mein Name ist and add your name.',
          ne: 'Ich heiße, Ich bin वा Mein Name ist बाट सुरु गरेर आफ्नो नाम लेख्नुहोस्।',
        },
        success: {
          en: 'Great intro! Say it aloud once so it feels natural.',
          ne: 'एकदम राम्रो परिचय! एकचोटि मुखले पनि बोलेर अभ्यास गर्नुहोस्।',
        },
      },
    },
  },

  // ===========================================================================
  // CHAPTER 002 — Personalpronomen: ich, du, er, sie, es, wir, ihr, sie, Sie
  // ===========================================================================
  {
    id: '002',
    number: 2,
    sectionId: 1,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Personalpronomen: ich, du, er, sie, es, wir, ihr, sie, Sie',
    enTitle: 'People pronouns: I, you, he, she, it, we, they',
    neTitle: 'व्यक्ति जनाउने शब्द: ich, du, er, sie, es, wir, ihr',
    enSubtitle: "Match all nine German subject pronouns and tell the three 'sie' forms apart.",
    neSubtitle: 'जर्मनका सबै सब्जेक्ट प्रोनाउन चिन्नुहोस् र तीनवटा sie बीचको फरक बुझ्नुहोस्।',
    patternPreview: 'ich, du, er/sie/es, wir, ihr, sie, Sie',
    sourceRef: 'A-Grammatik §3.1',
    thumbScene: 'group-intro-three',
    searchTerms:
      "002 2 a1 personalpronomen: ich, du, er, sie, es, wir, ihr, sie, sie people pronouns: i, you, he, she, it, we, they व्यक्ति जनाउने शब्द: ich, du, er, sie, es, wir, ihr match all nine german subject pronouns and tell the three 'sie' forms apart. जर्मनका सबै सब्जेक्ट प्रोनाउन चिन्नुहोस् र तीनवटा sie बीचको फरक बुझ्नुहोस्। ich, du, er/sie/es, wir, ihr, sie, sie a-grammatik §3.1",
    colorKey: {
      aLabel: { en: 'One person (ich, du, er, sie, es)', ne: 'एकजना (ich, du, er, sie, es)' },
      bLabel: { en: 'Groups & formal (wir, ihr, sie, Sie)', ne: 'समूह र तपाईं (wir, ihr, sie, Sie)' },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'ich, du, er/sie/es · wir, ihr, sie, Sie',
          en: 'All nine German subject pronouns',
          ne: 'जर्मनका सबै नौवटा सब्जेक्ट प्रोनाउन',
        },
        explain: {
          en: 'German has one dedicated word for "you guys" when talking to two or more friends: ihr.',
          ne: 'जर्मनमा दुई वा बढी साथीलाई "तिमीहरू" भन्न छुट्टै शब्द छ: ihr।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Ich',
                tone: 'a',
                arrow: { en: 'I (1 person)', ne: 'म (एकजना)' },
                align: 'right',
                pos: 'top',
              },
              { text: ' wohne in Berlin, und ' },
              {
                text: 'ihr',
                tone: 'b',
                arrow: { en: 'you guys (2+ friends)', ne: 'तिमीहरू (साथीहरू)' },
                align: 'left',
              },
              { text: ' wohnt in Bonn.' },
            ],
            gloss: {
              en: 'I live in Berlin, and you guys live in Bonn.',
              ne: 'म बर्लिनमा बस्छु, अनि तिमीहरू बोनमा बस्छौ।',
            },
          },
          {
            parts: [
              {
                text: 'Wir',
                tone: 'b',
                arrow: { en: 'we', ne: 'हामी' },
                align: 'right',
              },
              { text: ' lernen zusammen Deutsch.' },
            ],
            gloss: {
              en: 'We are learning German together.',
              ne: 'हामी सँगै जर्मन सिक्दै छौँ।',
            },
          },
        ],
        scene: 'group-intro-three',
        sceneTone: 'a',
        build: {
          caption: { en: 'Singular vs. plural pronouns', ne: 'एकवचन र बहुवचन शब्द' },
          headers: [
            { label: { en: 'Singular', ne: 'एकजना' }, tone: 'a' },
            { label: { en: 'Plural / Group', ne: 'समूह' }, tone: 'b' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'ich', tone: 'a' }, { text: 'wir', tone: 'b' }, { text: 'I / we' }],
            [{ text: 'du', tone: 'a' }, { text: 'ihr', tone: 'b' }, { text: 'you (1 friend) / you guys' }],
            [{ text: 'er / sie / es', tone: 'a' }, { text: 'sie', tone: 'b' }, { text: 'he, she, it / they' }],
            [{ text: 'Sie (1 person)', tone: 'b' }, { text: 'Sie (group)', tone: 'b' }, { text: 'polite you (1 or more)' }],
          ],
        },
        memo: {
          en: 'Nepali bridge: Nepali already separates तिमीहरू (= ihr) and तपाईं (= Sie), so German feels super logical! Use ihr for 2+ friends ("Kommt ihr mit?"), never "Kommst du mit?" for a group.',
          ne: 'नेपालीसँग मिल्दो कुरा: नेपालीमा तिमीहरू (= ihr) र तपाईं (= Sie) पहिल्यै फरक छन्, त्यसैले जर्मनको ihr बुझ्न सजिलो हुन्छ! दुई वा बढी साथीलाई "Kommt ihr mit?" भन्नुहोस्, "Kommst du mit?" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Jonas und Lena, wo ' }, { text: 'wohnt ihr', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Jonas and Lena, where do you guys live?', ne: 'जोनस र लेना, तिमीहरू कहाँ बस्छौ?' },
          },
          {
            parts: [{ text: 'Tobias kommt aus München. ' }, { text: 'Er', tone: 'a' }, { text: ' studiert Informatik.' }],
            gloss: { en: 'Tobias comes from Munich. He studies computer science.', ne: 'तोबियास म्युनिखबाट आएको हो। ऊ कम्प्युटर साइन्स पढ्छ।' },
          },
          {
            parts: [{ text: 'Lakshmi und ich sind im Kurs. ' }, { text: 'Wir', tone: 'b' }, { text: ' üben jeden Tag.' }],
            gloss: { en: 'Lakshmi and I are in the course. We practice every day.', ne: 'लक्ष्मी र म एउटै क्लासमा छौँ। हामी दिनहुँ अभ्यास गर्छौँ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hey Ben, hey Mia! Woher ' }, { text: 'kommt ihr', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Hey Ben, hey Mia! Where are you two from?', ne: 'हे बेन, हे मिया! तिमीहरू कहाँबाट हौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Wir', tone: 'b' }, { text: ' kommen aus Hamburg. Und ' }, { text: 'du', tone: 'a' }, { text: '?' }],
            gloss: { en: 'We come from Hamburg. And you?', ne: 'हामी हाम्बुर्गबाट हौँ। अनि तिमी?' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Ich', tone: 'a' }, { text: ' komme aus Nepal!' }],
            gloss: { en: 'I come from Nepal!', ne: 'म नेपालबाट हुँ!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'sie (she) · sie (they) · Sie (polite you)',
          en: 'How to tell the three "sie" words apart',
          ne: 'तीनवटा sie बीचको फरक तुरुन्तै चिन्ने तरिका',
        },
        explain: {
          en: 'Look at two instant clues: a capital S mid-sentence always means polite you, while the verb ending separates she (-t / ist) from they (-en / sind).',
          ne: 'दुईवटा चिन्ह हेर्नुहोस्: वाक्यको बीचमा ठूलो S भए सधैँ तपाईं (Sie) हुन्छ, अनि भर्बमा -t / ist आए "ऊ (केटी)" र -en / sind आए "उनीहरू" हुन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Hannah ist hier. ' },
              {
                text: 'Sie studiert',
                tone: 'a',
                arrow: { en: 'she (-t verb)', ne: 'उनी (-t भर्ब)' },
                align: 'right',
              },
              { text: ' Medizin.' },
            ],
            gloss: {
              en: 'Hannah is here. She studies medicine.',
              ne: 'हन्ना यहाँ छिन्। उनी मेडिकल पढ्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Wo ' },
              {
                text: 'wohnen Sie',
                tone: 'b',
                arrow: { en: 'polite you (big S)', ne: 'तपाईं (ठूलो S)' },
                align: 'right',
                pos: 'top',
              },
              { text: '? Und wo ' },
              {
                text: 'wohnen sie',
                tone: 'b',
                arrow: { en: 'they (small s + -en)', ne: 'उनीहरू (सानो s + -en)' },
                align: 'left',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'Where do you live (formal)? And where do they live?',
              ne: 'तपाईं कहाँ बस्नुहुन्छ? अनि उनीहरू कहाँ बस्छन्?',
            },
          },
        ],
        scene: 'reunion-smile',
        sceneTone: 'b',
        build: {
          caption: { en: 'Spot the three "sie" forms', ne: 'तीनवटा sie चिन्ने तालिका' },
          headers: [
            { label: { en: 'Form', ne: 'रूप' } },
            { label: { en: 'Verb clue', ne: 'भर्बको संकेत' }, tone: 'b' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'sie', tone: 'a' }, { text: 'ist / kommt / wohnt', tone: 'a' }, { text: 'she (1 woman / girl)' }],
            [{ text: 'sie', tone: 'b' }, { text: 'sind / kommen / wohnen', tone: 'b' }, { text: 'they (2+ people / things)' }],
            [{ text: 'Sie (capital S!)', tone: 'b' }, { text: 'sind / kommen / wohnen', tone: 'b' }, { text: 'polite you (1 or more)' }],
          ],
        },
        memo: {
          en: 'At the start of a sentence, every word is capitalized, so check the verb! "Sie kommt" can only mean "She is coming", while "Sie kommen" means either "They are coming" or "You (formal) are coming" depending on context.',
          ne: 'वाक्यको सुरुमा सबै शब्द क्यापिटल हुन्छन्, त्यसैले भर्ब हेर्नुहोस्! "Sie kommt" को अर्थ सधैँ "ऊ आउँछे" हुन्छ, र "Sie kommen" सन्दर्भअनुसार "उनीहरू आउँछन्" वा "तपाईं आउनुहुन्छ" हुन्छ।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Das ist Lena. ' }, { text: 'Sie ist', tone: 'a' }, { text: ' meine Nachbarin.' }],
            gloss: { en: 'That is Lena. She is my neighbor.', ne: 'यी लेना हुन्। उनी मेरी छिमेकी हुन्।' },
          },
          {
            parts: [{ text: 'Ben und Lukas sind Freunde. ' }, { text: 'Sie spielen', tone: 'b' }, { text: ' gern Fußball.' }],
            gloss: { en: 'Ben and Lukas are friends. They like playing football.', ne: 'बेन र लुकास साथी हुन्। उनीहरू फुटबल खेल्न मन पराउँछन्।' },
          },
          {
            parts: [{ text: 'Frau Weber, ' }, { text: 'arbeiten Sie', tone: 'b' }, { text: ' heute lange?' }],
            gloss: { en: 'Ms. Weber, are you working late today?', ne: 'श्रीमती वेबर, के तपाईं आज धेरै बेर काम गर्नुहुन्छ?' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wer sind die zwei dort? ' }, { text: 'Kennen Sie', tone: 'b' }, { text: ' sie?' }],
            gloss: { en: 'Who are those two over there? Do you know them?', ne: 'उताका दुईजना को हुन्? तपाईंले उनीहरूलाई चिन्नुहुन्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja! Das sind Lena und Jonas. ' }, { text: 'Sie wohnen', tone: 'b' }, { text: ' hier im Haus.' }],
            gloss: { en: 'Yes! Those are Lena and Jonas. They live in this building.', ne: 'अँ! उनीहरू लेना र जोनस हुन्। उनीहरू यही घरमा बस्छन्।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Und Lena? ' }, { text: 'Arbeitet sie', tone: 'a' }, { text: ' in der Klinik?' }],
            gloss: { en: 'And Lena? Does she work at the clinic?', ne: 'अनि लेना? के ऊ क्लिनिकमा काम गर्छे?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Genau, ' }, { text: 'sie ist', tone: 'a' }, { text: ' Krankenschwester.' }],
            gloss: { en: 'Exactly, she is a nurse.', ne: 'हो, ऊ नर्स हो।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'der -> er · die -> sie · das -> es',
          en: 'Objects take er, sie, or es too',
          ne: 'सामानको लागि पनि er, sie वा es लाग्छ',
        },
        explain: {
          en: 'In German, every noun has a gender (der, die, or das), so you refer back to objects with er, sie, or es — not just es.',
          ne: 'जर्मनमा हरेक सामानको आर्टिकल (der, die वा das) हुन्छ, त्यसैले सामानलाई फेरि जनाउँदा सधैँ es होइन — der भए er, die भए sie र das भए es प्रयोग गरिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Kaffee ist frisch. ' },
              {
                text: 'Er',
                tone: 'a',
                arrow: { en: 'it (der Kaffee)', ne: 'त्यो (der शब्द)' },
                align: 'right',
              },
              { text: ' schmeckt super!' },
            ],
            gloss: {
              en: 'The coffee is fresh. It tastes awesome!',
              ne: 'कफी ताजा छ। त्यो एकदम मिठो छ!',
            },
          },
          {
            parts: [
              { text: 'Die Tasche ist neu. ' },
              {
                text: 'Sie',
                tone: 'a',
                arrow: { en: 'it (die Tasche)', ne: 'त्यो (die शब्द)' },
                align: 'right',
              },
              { text: ' kostet 35 Euro.' },
            ],
            gloss: {
              en: 'The bag is new. It costs 35 euros.',
              ne: 'झोला नयाँ छ। त्यसको मूल्य ३५ युरो हो।',
            },
          },
        ],
        scene: 'home-living',
        sceneTone: 'a',
        build: {
          caption: { en: 'Match the article to the pronoun', ne: 'आर्टिकलअनुसार प्रोनाउन मिलाउनुहोस्' },
          headers: [
            { label: { en: 'Noun + article', ne: 'नाउन र आर्टिकल' } },
            { label: { en: 'Pronoun', ne: 'प्रोनाउन' }, tone: 'a' },
            { label: { en: 'Next sentence', ne: 'अर्को वाक्य' } },
          ],
          rows: [
            [{ text: 'der Tisch' }, { text: 'er', tone: 'a' }, { text: 'Er ist groß.' }],
            [{ text: 'die Lampe' }, { text: 'sie', tone: 'a' }, { text: 'Sie ist hell.' }],
            [{ text: 'das Handy' }, { text: 'es', tone: 'a' }, { text: 'Es ist neu.' }],
            [{ text: 'die Schuhe (Pl.)' }, { text: 'sie', tone: 'b' }, { text: 'Sie sind bequem.' }],
          ],
        },
        memo: {
          en: 'Avoid English-style "it" for everything: for der Kaffee, say "Er ist heiß", not "Es ist heiß". Only das-nouns use es!',
          ne: 'अङ्ग्रेजीको "it" जस्तै सबै सामानमा es नलगाउनुहोस्: der Kaffee को लागि "Er ist heiß" भन्नुहोस्, "Es ist heiß" नभन्नुहोस्। das शब्दमा मात्र es लाग्छ!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Wo ist der Schlüssel? — ' }, { text: 'Er', tone: 'a' }, { text: ' liegt auf dem Tisch.' }],
            gloss: { en: 'Where is the key? — It is lying on the table.', ne: 'चाबी कहाँ छ? — त्यो टेबुलमाथि छ।' },
          },
          {
            parts: [{ text: 'Wie findest du das Buch? — ' }, { text: 'Es', tone: 'a' }, { text: ' ist sehr spannend.' }],
            gloss: { en: 'How do you like the book? — It is very exciting.', ne: 'तिमीलाई किताब कस्तो लाग्यो? — त्यो एकदम रोचक छ।' },
          },
          {
            parts: [{ text: 'Die Wohnung ist klein, aber ' }, { text: 'sie', tone: 'a' }, { text: ' ist sehr ruhig.' }],
            gloss: { en: 'The apartment is small, but it is very quiet.', ne: 'फ्ल्याट सानो छ, तर त्यो एकदम शान्त छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie ist dein neuer Stuhl?' }],
            gloss: { en: 'How is your new chair?', ne: 'तिम्रो नयाँ कुर्सी कस्तो छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Er', tone: 'a' }, { text: ' ist super bequem! Und meine Lampe? ' }, { text: 'Sie', tone: 'a' }, { text: ' ist auch neu.' }],
            gloss: { en: 'It is super comfortable! And my lamp? It is new too.', ne: 'त्यो एकदम आरामदायी छ! अनि मेरो बत्ती? त्यो पनि नयाँ हो।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Toll! Dein Zimmer sieht richtig gemütlich aus.' }],
            gloss: { en: 'Awesome! Your room looks really cozy.', ne: 'गजब! तिम्रो कोठा एकदम न्यानो र राम्रो देखिन्छ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use ihr when talking casually to two or more friends, and Sie for polite you (Woher kommt ihr?).',
        'Tell the three sie forms apart by the capital S and the verb ending (sie kommt / sie kommen / Sie kommen).',
        'Match pronouns for objects to their article der, die, or das (Der Kaffee ist heiß. Er schmeckt gut.).',
      ],
      ne: [
        'दुई वा बढी साथीलाई तिमीहरू भन्न ihr र औपचारिक तपाईं भन्न Sie प्रयोग गर्नुहोस् (Woher kommt ihr?)।',
        'तीनवटा sie लाई ठूलो S र भर्बको अन्त्य हेरेर छुट्याउनुहोस् (sie kommt / sie kommen / Sie kommen)।',
        'सामानलाई पनि der भए er, die भए sie र das भए es प्रयोग गर्नुहोस् (Der Kaffee ist heiß. Er schmeckt gut.)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the matching pronoun', ne: 'मिल्ने प्रोनाउन छान्नुहोस्' },
        instruction: { en: 'Choose the right subject pronoun for each person or group.', ne: 'व्यक्ति वा समूहअनुसार सही प्रोनाउन छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Jonas und ich sind Freunde.',
          options: ['Wir', 'Ihr'],
          circled: 'Wir',
          after: 'lernen zusammen.',
        },
        slashItems: [
          { id: '002-s1', before: 'Hey Mia, hey Ben! Woher kommt', options: ['du', 'ihr', 'wir'], correct: 'ihr', after: '?' },
          { id: '002-s2', before: 'Das ist Lukas.', options: ['Er', 'Sie', 'Es'], correct: 'Er', after: 'wohnt in Köln.' },
          { id: '002-s3', before: 'Hannah und ich arbeiten hier.', options: ['Ihr', 'Wir', 'Sie'], correct: 'Wir', after: 'trinken gerade Kaffee.' },
          { id: '002-s4', before: 'Frau Weber, woher kommen', options: ['du', 'ihr', 'Sie'], correct: 'Sie', after: '?' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Three "sie" detective', ne: 'तीनवटा sie छुट्याउनुहोस्' },
        instruction: { en: 'Match the verb or pronoun so the meaning fits the clue.', ne: 'अर्थअनुसार मिल्ने sie वा भर्ब छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Das ist Lena. Sie',
          options: ['kommt', 'kommen'],
          circled: 'kommt',
          after: 'aus Berlin.',
        },
        slashItems: [
          { id: '002-s5', before: 'Mia und Jonas sind im Park. Sie', options: ['spielt', 'spielen'], correct: 'spielen', after: 'Volleyball.' },
          { id: '002-s6', before: 'Entschuldigung, Herr Klein, arbeiten', options: ['sie', 'Sie'], correct: 'Sie', after: 'hier?' },
          { id: '002-s7', before: 'Meine Schwester heißt Sita. Sie', options: ['ist', 'sind'], correct: 'ist', after: '18 Jahre alt.' },
          { id: '002-s8', before: 'Wo sind meine Eltern? — Ich glaube, sie', options: ['ist', 'sind'], correct: 'sind', after: 'im Café.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Replace the noun with a pronoun', ne: 'नाउनको सट्टा प्रोनाउन लेख्नुहोस्' },
        instruction: { en: 'Swap the noun in the cue for Er, Sie, or Es.', ne: 'संकेतमा दिएको नाउनको सट्टा Er, Sie वा Es लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Der Tee ist warm.',
          cue: 'der Tee',
          answer: 'Er',
          after: 'schmeckt gut.',
        },
        transformItems: [
          {
            id: '002-t1',
            before: 'Die Jacke ist schön.',
            cue: 'die Jacke',
            accepted: ['Sie'],
            displayAnswer: 'Sie',
            after: 'passt perfekt.',
          },
          {
            id: '002-t2',
            before: 'Das Buch ist alt.',
            cue: 'das Buch',
            accepted: ['Es'],
            displayAnswer: 'Es',
            after: 'liegt auf dem Tisch.',
          },
          {
            id: '002-t3',
            before: 'Der Bus kommt gleich.',
            cue: 'der Bus',
            accepted: ['Er'],
            displayAnswer: 'Er',
            after: 'fährt zum Bahnhof.',
          },
          {
            id: '002-t4',
            before: 'Tobias und Lena lernen Deutsch.',
            cue: 'Tobias und Lena',
            accepted: ['Sie'],
            displayAnswer: 'Sie',
            after: 'üben sehr fleißig.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '002-own',
      cue: {
        en: 'Write one short German sentence using wir, ihr, or describing an object with er / sie / es.',
        ne: 'wir, ihr वा कुनै सामानलाई er / sie / es लगाएर एउटा छोटो जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Der Kaffee ist warm und er schmeckt sehr gut.',
      placeholder: {
        en: 'e.g. Wir wohnen in ... / Der Tee ist heiß und er ...',
        ne: 'जस्तै: Wir wohnen in ... / Der Tee ist heiß und er ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:wir|ihr|er|sie|es)\\b'],
          ['(?:^|[^a-zäöüß])(?:ist|sind|seid|wohnt|wohnen|lernt|lernen|kommt|kommen|schmeckt|schmecken|kostet|kosten|steht|stehen|liegt|liegen|hat|haben|habt|spielt|spielen|arbeitet|arbeiten|trinkt|trinken|übt|üben|uebt|ueben|passt|passen|fährt|faehrt|fahren|fahrt|geht|gehen|kocht|kochen|macht|machen|spricht|sprechen|sprecht|liest|lesen|lest|studiert|studieren|mag|mögen|moegen|bleibt|bleiben|findet|finden|kauft|kaufen|heißt|heisst|heißen|heissen|isst|esst|essen|schläft|schlaeft|schlafen|schlaft|hört|hoert|hören|hoeren|sieht|sehen|seht|läuft|laeuft|laufen|lauft|nimmt|nehmen|nehmt|hilft|helfen|helft|regnet|schneit|gibt|wird|werden|werdet)(?=$|[^a-zäöüß])'],
        ],
        minWords: 4,
        hint: {
          en: 'Include one pronoun like wir, ihr, er, sie, or es with a matching verb.',
          ne: 'wir, ihr, er, sie वा es मध्ये एउटा प्रोनाउन र मिल्ने भर्ब राख्नुहोस्।',
        },
        success: {
          en: 'Spot on! Matching pronouns to people and articles will soon feel automatic.',
          ne: 'एकदम सही! अब मान्छे र सामानअनुसार प्रोनाउन छान्न सजिलै बानी पर्छ।',
        },
      },
    },
  },

  // ===========================================================================
  // CHAPTER 003 — sein, haben & werden (Präsens)
  // ===========================================================================
  {
    id: '003',
    number: 3,
    sectionId: 1,
    stage: 1,
    cefr: 'A1',
    deTitle: 'sein, haben & werden (Präsens)',
    enTitle: 'The big three: sein (be), haben (have), werden (become)',
    neTitle: 'तीन मुख्य भर्ब: sein, haben र werden',
    enSubtitle: 'Build everyday facts about feelings, jobs, age, and things you own with sein, haben, and werden.',
    neSubtitle: 'भावना, काम, उमेर र आफूसँग भएको कुरा बताउन sein, haben र werden चलाउनुहोस्।',
    patternPreview: 'ich bin / du bist / er ist · habe / hast / hat · werde / wirst / wird',
    sourceRef: 'A-Grammatik §1.1.2',
    thumbScene: 'cafe-counter',
    searchTerms:
      '003 3 a1 sein, haben & werden (präsens) the big three: sein (be), haben (have), werden (become) तीन मुख्य भर्ब: sein, haben र werden build everyday facts about feelings, jobs, age, and things you own with sein, haben, and werden. भावना, काम, उमेर र आफूसँग भएको कुरा बताउन sein, haben र werden चलाउनुहोस्। ich bin / du bist / er ist · habe / hast / hat · werde / wirst / wird a-grammatik §1.1.2',
    colorKey: {
      aLabel: { en: 'sein (am/is/are) & werden (become)', ne: 'sein (हुनु) र werden (बन्नु)' },
      bLabel: { en: 'haben (have/has)', ne: 'haben (हुनु / आफूसँग हुनु)' },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'sein: bin, bist, ist, sind, seid, sind',
          en: 'Use sein for identity, age, jobs, and feelings',
          ne: 'परिचय, उमेर, काम र भावना बताउन sein',
        },
        explain: {
          en: 'sein is irregular in every form, so learn its six shapes by heart — you will use them in every German conversation.',
          ne: 'sein को रूप हरेक कर्ताअनुसार अलि फरक हुन्छ, त्यसैले यसका छवटै रूप याद राख्नुहोस् — हरेक जर्मन कुराकानीमा यही चाहिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'bin',
                tone: 'a',
                arrow: { en: 'am (job = no "a")', ne: 'हुँ (पेशामा ein चाहिन्न)' },
                align: 'right',
                pos: 'top',
              },
              { text: ' Studentin und ' },
              {
                text: 'bin',
                tone: 'a',
                arrow: { en: 'used for age too', ne: 'उमेरमा पनि sein' },
                align: 'left',
              },
              { text: ' 20 Jahre alt.' },
            ],
            gloss: {
              en: 'I am a student and I am 20 years old.',
              ne: 'म विद्यार्थी हुँ र २० वर्षकी भएँ।',
            },
          },
          {
            parts: [
              { text: 'Ihr ' },
              {
                text: 'seid',
                tone: 'a',
                arrow: { en: 'are (you guys, -d!)', ne: 'तिमीहरू हौ (-d!)' },
                align: 'right',
              },
              { text: ' heute sehr pünktlich!' },
            ],
            gloss: {
              en: 'You guys are very punctual today!',
              ne: 'तिमीहरू आज एकदम समयमै आएका छौ!',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'a',
        build: {
          caption: { en: 'All six forms of sein', ne: 'sein का छवटै रूप' },
          headers: [
            { label: { en: 'Person', ne: 'कर्ता' } },
            { label: { en: 'sein', ne: 'sein को रूप' }, tone: 'a' },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'ich' }, { text: 'bin', tone: 'a' }, { text: 'Ich bin müde.' }],
            [{ text: 'du' }, { text: 'bist', tone: 'a' }, { text: 'Du bist nett.' }],
            [{ text: 'er / sie / es' }, { text: 'ist', tone: 'a' }, { text: 'Er ist Arzt.' }],
            [{ text: 'wir' }, { text: 'sind', tone: 'a' }, { text: 'Wir sind in Berlin.' }],
            [{ text: 'ihr' }, { text: 'seid', tone: 'a' }, { text: 'Ihr seid super!' }],
            [{ text: 'sie / Sie' }, { text: 'sind', tone: 'a' }, { text: 'Sie sind neu hier.' }],
          ],
        },
        memo: {
          en: 'Notice two quick wins: jobs usually skip "a/an" ("Ich bin Studentin", "Er ist Arzt"), and spell ihr seid with a -d — never "ihr seit" (seit means "since"!).',
          ne: 'दुईवटा सजिलो कुरा: पेशा बताउँदा ein/eine चाहिँदैन ("Ich bin Studentin", "Er ist Arzt"), अनि ihr सँग "ihr seid" (-d) लेख्नुहोस्, "ihr seit" नलेख्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Lakshmi ' }, { text: 'ist', tone: 'a' }, { text: ' heute sehr glücklich.' }],
            gloss: { en: 'Lakshmi is very happy today.', ne: 'लक्ष्मी आज एकदम खुसी छिन्।' },
          },
          {
            parts: [{ text: 'Wir ' }, { text: 'sind', tone: 'a' }, { text: ' schon im Café.' }],
            gloss: { en: 'We are already at the café.', ne: 'हामी पहिल्यै क्याफेमा छौँ।' },
          },
          {
            parts: [{ text: 'Bist', tone: 'a' }, { text: ' du morgen in der Uni?' }],
            gloss: { en: 'Are you at university tomorrow?', ne: 'के तिमी भोलि युनिभर्सिटीमा हुन्छौ?' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hi Lena! ' }, { text: 'Seid', tone: 'a' }, { text: ' ihr schon fertig?' }],
            gloss: { en: 'Hi Lena! Are you guys ready already?', ne: 'हाई लेना! के तिमीहरू तयार भइसक्यौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, wir ' }, { text: 'sind', tone: 'a' }, { text: ' bereit! Nur Jonas ' }, { text: 'ist', tone: 'a' }, { text: ' noch etwas müde.' }],
            gloss: { en: 'Yes, we are ready! Only Jonas is still a bit tired.', ne: 'अँ, हामी तयार छौँ! जोनस मात्र अझै अलि थाकेको छ।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Kein Problem, der Kaffee ' }, { text: 'ist', tone: 'a' }, { text: ' gleich fertig.' }],
            gloss: { en: 'No problem, the coffee will be ready in a moment.', ne: 'केही छैन, कफी एकैछिनमा बनिहाल्छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'haben: habe, hast, hat, haben, habt, haben',
          en: 'Use haben for things you own — plus hunger, thirst, and time',
          ne: 'आफूसँग भएको सामान, भोक, तिर्खा र समयमा haben',
        },
        explain: {
          en: 'haben drops its "b" in du hast and er/sie/es hat, and it is also how German expresses hunger, thirst, fear, and time.',
          ne: 'haben मा du hast र er/sie/es hat हुँदा बीचको "b" हट्छ — र जर्मनमा भोक, तिर्खा, डर र समय बताउन पनि यही haben लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'habe',
                tone: 'b',
                arrow: { en: 'have (= am hungry)', ne: 'मलाई भोक लागेको छ' },
                align: 'right',
              },
              { text: ' großen Hunger!' },
            ],
            gloss: {
              en: 'I am really hungry!',
              ne: 'मलाई एकदम भोक लागेको छ!',
            },
          },
          {
            parts: [
              {
                text: 'Hast',
                tone: 'b',
                arrow: { en: 'no "b" in du/er!', ne: 'du/er मा b हट्छ!' },
                align: 'right',
              },
              { text: ' du heute Nachmittag Zeit?' },
            ],
            gloss: {
              en: 'Do you have time this afternoon?',
              ne: 'तिमीलाई आज दिउँसो फुर्सद छ?',
            },
          },
        ],
        scene: 'restaurant-table',
        sceneTone: 'b',
        build: {
          caption: { en: 'All six forms of haben', ne: 'haben का छवटै रूप' },
          headers: [
            { label: { en: 'Person', ne: 'कर्ता' } },
            { label: { en: 'haben', ne: 'haben को रूप' }, tone: 'b' },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'ich' }, { text: 'habe', tone: 'b' }, { text: 'Ich habe Durst.' }],
            [{ text: 'du' }, { text: 'hast', tone: 'b' }, { text: 'Du hast eine Idee.' }],
            [{ text: 'er / sie / es' }, { text: 'hat', tone: 'b' }, { text: 'Er hat ein Fahrrad.' }],
            [{ text: 'wir' }, { text: 'haben', tone: 'b' }, { text: 'Wir haben Zeit.' }],
            [{ text: 'ihr' }, { text: 'habt', tone: 'b' }, { text: 'Ihr habt Glück!' }],
            [{ text: 'sie / Sie' }, { text: 'haben', tone: 'b' }, { text: 'Sie haben recht.' }],
          ],
        },
        memo: {
          en: 'Nepali bridge: In Nepali we say मलाई भोक लाग्यो ("hunger hit me"), whereas German uses haben directly: Ich habe Hunger / Durst / Angst / Zeit. Say "Ich habe Hunger", not "Ich bin Hunger".',
          ne: 'नेपाली र जर्मनको फरक: नेपालीमा "मलाई भोक लाग्यो" भन्छौँ, तर जर्मनमा सिधै haben लाग्छ: Ich habe Hunger / Durst / Angst / Zeit। "Ich habe Hunger" भन्नुहोस्, "Ich bin Hunger" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Tobias ' }, { text: 'hat', tone: 'b' }, { text: ' zwei Schwestern.' }],
            gloss: { en: 'Tobias has two sisters.', ne: 'तोबियासका दुईजना दिदीबहिनी छन्।' },
          },
          {
            parts: [{ text: 'Habt', tone: 'b' }, { text: ' ihr morgen Deutschkurs?' }],
            gloss: { en: 'Do you guys have German class tomorrow?', ne: 'के तिमीहरूको भोलि जर्मन क्लास छ?' },
          },
          {
            parts: [{ text: 'Wir ' }, { text: 'haben', tone: 'b' }, { text: ' heute leider wenig Zeit.' }],
            gloss: { en: 'Unfortunately we have little time today.', ne: 'आज हामीसँग अलि कम समय छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast', tone: 'b' }, { text: ' du Hunger? Ich ' }, { text: 'habe', tone: 'b' }, { text: ' noch Momos!' }],
            gloss: { en: 'Are you hungry? I still have momos!', ne: 'तिमीलाई भोक लागेको छ? मसँग अझै म:म छ!' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Oh ja! Ich ' }, { text: 'habe', tone: 'b' }, { text: ' richtig Hunger und auch Durst.' }],
            gloss: { en: 'Oh yes! I am really hungry and thirsty too.', ne: 'अँ त! मलाई एकदम भोक र तिर्खा दुवै लागेको छ।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Super, ich ' }, { text: 'habe', tone: 'b' }, { text: ' auch kalten Eistee.' }],
            gloss: { en: 'Great, I have cold iced tea too.', ne: 'गजब, मसँग चिसो आइस-टी पनि छ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'werden: werde, wirst, wird, werden, werdet, werden',
          en: 'Use werden for becoming or changing',
          ne: 'बन्नु वा अवस्था बदलिनु भन्न werden',
        },
        explain: {
          en: 'werden means "to become / get / turn" — watch du wirst (no d) and er/sie/es wird (no extra -t).',
          ne: 'werden को अर्थ "बन्नु" वा "हुँदै जानु" हो — यसमा du wirst (d हुँदैन) र er/sie/es wird (अन्त्यमा अतिरिक्त -t हुँदैन) ध्यान दिनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi ' },
              {
                text: 'wird',
                tone: 'a',
                arrow: { en: 'becomes (no extra -t)', ne: 'बन्छिन् (अन्त्यमा -d मात्र)' },
                align: 'right',
              },
              { text: ' bald Ärztin.' },
            ],
            gloss: {
              en: 'Lakshmi is becoming a doctor soon.',
              ne: 'लक्ष्मी छिट्टै डाक्टर बन्दै छिन्।',
            },
          },
          {
            parts: [
              { text: 'Es ' },
              {
                text: 'wird',
                tone: 'a',
                arrow: { en: 'is getting', ne: 'हुँदै छ' },
                align: 'right',
              },
              { text: ' abends schnell kalt.' },
            ],
            gloss: {
              en: 'It gets cold quickly in the evening.',
              ne: 'साँझपख छिट्टै जाडो हुँदै जान्छ।',
            },
          },
        ],
        scene: 'doctor-clinic',
        sceneTone: 'a',
        build: {
          caption: { en: 'All six forms of werden', ne: 'werden का छवटै रूप' },
          headers: [
            { label: { en: 'Person', ne: 'कर्ता' } },
            { label: { en: 'werden', ne: 'werden को रूप' }, tone: 'a' },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'ich' }, { text: 'werde', tone: 'a' }, { text: 'Ich werde bald gesund.' }],
            [{ text: 'du' }, { text: 'wirst', tone: 'a' }, { text: 'Du wirst bald 21.' }],
            [{ text: 'er / sie / es' }, { text: 'wird', tone: 'a' }, { text: 'Es wird dunkel.' }],
            [{ text: 'wir' }, { text: 'werden', tone: 'a' }, { text: 'Wir werden immer besser.' }],
            [{ text: 'ihr' }, { text: 'werdet', tone: 'a' }, { text: 'Ihr werdet bestimmt müde.' }],
            [{ text: 'sie / Sie' }, { text: 'werden', tone: 'a' }, { text: 'Sie werden schnell fit.' }],
          ],
        },
        memo: {
          en: 'Check the two sneaky endings: say "du wirst" and "er wird", never "du wirdst" or "er wirdt". Later in B1, werden also helps build future and passive sentences — mastering it now pays off twice!',
          ne: 'दुईवटा झुक्याउने रूप याद राख्नुहोस्: "du wirst" र "er wird" भन्नुहोस्, "du wirdst" वा "er wirdt" नभन्नुहोस्। पछि B1 मा भविष्यकाल र प्यासिभ बनाउन पनि यही werden काम लाग्छ!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Mein Deutsch ' }, { text: 'wird', tone: 'a' }, { text: ' jede Woche besser.' }],
            gloss: { en: 'My German gets better every week.', ne: 'मेरो जर्मन हरेक हप्ता अझ राम्रो हुँदै छ।' },
          },
          {
            parts: [{ text: 'Wann ' }, { text: 'wirst', tone: 'a' }, { text: ' du 21 Jahre alt?' }],
            gloss: { en: 'When do you turn 21?', ne: 'तिमी कहिले २१ वर्ष पुग्छौ?' },
          },
          {
            parts: [{ text: 'Im Frühling ' }, { text: 'werden', tone: 'a' }, { text: ' die Tage länger.' }],
            gloss: { en: 'In spring the days get longer.', ne: 'वसन्तमा दिनहरू लामा हुँदै जान्छन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie geht es dir? ' }, { text: 'Wirst', tone: 'a' }, { text: ' du langsam wieder gesund?' }],
            gloss: { en: 'How are you? Are you slowly getting well again?', ne: 'कस्तो छ तिमीलाई? बिस्तारै निको हुँदै छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, danke! Ich ' }, { text: 'bin', tone: 'a' }, { text: ' fast wieder fit.' }],
            gloss: { en: 'Yes, thanks! I am almost fit again.', ne: 'अँ, धन्यवाद! म लगभग फेरि ठिक भइसकेँ।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Super! Und morgen ' }, { text: 'wird', tone: 'a' }, { text: ' das Wetter auch wieder schön.' }],
            gloss: { en: 'Awesome! And tomorrow the weather is getting nice again too.', ne: 'गजब! भोलि त मौसम पनि फेरि राम्रो हुँदै छ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use sein for identity, age, jobs without an article, and feelings (Ich bin 20 Jahre alt und Studentin).',
        'Use haben for possessions plus hunger, thirst, fear, and time, dropping b in du hast and er hat (Ich habe Hunger).',
        'Use werden for becoming or changing state, with du wirst and er wird (Mein Deutsch wird immer besser).',
      ],
      ne: [
        'परिचय, उमेर, पेशा र भावना बताउन sein प्रयोग गर्नुहोस् (Ich bin 20 Jahre alt und Studentin)।',
        'सामान, भोक, तिर्खा र समयमा haben लाग्छ र du hast / er hat मा b हट्छ (Ich habe Hunger)।',
        'बन्नु वा अवस्था बदलिनु भन्न werden प्रयोग गर्नुहोस् (Mein Deutsch wird immer besser)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Match the right form of sein', ne: 'sein को सही रूप छान्नुहोस्' },
        instruction: { en: 'Tap the form of sein that fits each subject.', ne: 'हरेक कर्तासँग मिल्ने sein को रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Lakshmi',
          options: ['bin', 'ist', 'sind'],
          circled: 'ist',
          after: '20 Jahre alt.',
        },
        slashItems: [
          { id: '003-s1', before: 'Wir', options: ['seid', 'sind', 'ist'], correct: 'sind', after: 'heute im Kurs.' },
          { id: '003-s2', before: 'Jonas und Mia,', options: ['sind', 'seid', 'bist'], correct: 'seid', after: 'ihr müde?' },
          { id: '003-s3', before: 'Wo', options: ['bin', 'bist', 'ist'], correct: 'bist', after: 'du gerade?' },
          { id: '003-s4', before: 'Guten Tag, Frau Weber! Ich', options: ['bin', 'bist', 'ist'], correct: 'bin', after: 'neu hier.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Fill in haben', ne: 'haben को सही रूप लेख्नुहोस्' },
        instruction: { en: 'Type the matching present form of haben.', ne: 'संकेतअनुसार haben को सही रूप लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich',
          cue: 'haben',
          answer: 'habe',
          after: 'großen Durst.',
        },
        transformItems: [
          { id: '003-t1', before: 'Tobias', cue: 'haben', accepted: ['hat'], displayAnswer: 'hat', after: 'ein neues Fahrrad.' },
          { id: '003-t2', before: '', cue: 'haben / du', accepted: ['Hast du', 'hast du'], displayAnswer: 'Hast du', after: 'heute Abend Zeit?' },
          { id: '003-t3', before: 'Lena und Ben,', cue: 'haben / ihr', accepted: ['habt ihr'], displayAnswer: 'habt ihr', after: 'Hunger?' },
          { id: '003-t4', before: 'Wir', cue: 'haben', accepted: ['haben'], displayAnswer: 'haben', after: 'morgen keine Schule.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'werden or sein / haben?', ne: 'werden कि sein / haben?' },
        instruction: { en: 'Choose the right form for becoming, being, or having.', ne: 'सन्दर्भअनुसार सही भर्ब छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Im Winter',
          options: ['werde', 'wirst', 'wird'],
          circled: 'wird',
          after: 'es früh dunkel.',
        },
        slashItems: [
          { id: '003-s5', before: 'Hannah', options: ['wird', 'wirst', 'werdet'], correct: 'wird', after: 'bald Ärztin.' },
          { id: '003-s6', before: 'Wann', options: ['wird', 'wirst', 'werde'], correct: 'wirst', after: 'du 21 Jahre alt?' },
          { id: '003-s7', before: 'Ich', options: ['bin', 'habe'], correct: 'habe', after: 'jetzt richtig Hunger.' },
          { id: '003-s8', before: 'Nach dem Sport', options: ['werdet', 'wird', 'werde'], correct: 'werdet', after: 'ihr bestimmt schnell müde.' },
        ],
      },
    ],
    yourTurn: {
      id: '003-own',
      cue: {
        en: 'Write one German sentence about yourself using bin, habe, or werde.',
        ne: 'bin, habe वा werde प्रयोग गरेर आफ्नो बारेमा एउटा छोटो जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich bin 20 Jahre alt und habe heute viel Zeit.',
      placeholder: {
        en: 'e.g. Ich bin ... und habe ...',
        ne: 'जस्तै: Ich bin ... und habe ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:ich|du|er|sie|wir|ihr|mein|meine|es)\\b'],
          ['\\b(?:bin|bist|ist|sind|seid|habe|hast|hat|haben|habt|werde|wirst|wird|werden|werdet)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Use a form of sein (bin/ist), haben (habe/hat), or werden (werde/wird).',
          ne: 'sein (bin/ist), haben (habe/hat) वा werden (werde/wird) मध्ये कुनै एक रूप प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Clean and solid! Those three verbs carry half of everyday German.',
          ne: 'एकदम राम्रो! यी तीन भर्ब आएपछि आधाजसो दैनिक जर्मन सहज भइहाल्छ।',
        },
      },
    },
  },

  // ===========================================================================
  // CHAPTER 004 — Regelmäßige Verben im Präsens
  // ===========================================================================
  {
    id: '004',
    number: 4,
    sectionId: 1,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Regelmäßige Verben im Präsens',
    enTitle: 'Everyday verbs in the present tense',
    neTitle: 'दैनिक भर्बहरू (अहिलेको समयमा)',
    enSubtitle: 'Drop -en and add -e, -st, -t, -en, -t, -en — plus three small spelling helpers.',
    neSubtitle: '-en हटाएर -e, -st, -t, -en, -t, -en थप्नुहोस्, र उच्चारण सजिलो बनाउने साना नियम सिक्नुहोस्।',
    patternPreview: 'ich wohne, du wohnst, er wohnt · du arbeitest, du tanzt',
    sourceRef: 'A-Grammatik §1.1.2',
    thumbScene: 'kitchen-cooking',
    searchTerms:
      '004 4 a1 regelmäßige verben im präsens everyday verbs in the present tense दैनिक भर्बहरू (अहिलेको समयमा) drop -en and add -e, -st, -t, -en, -t, -en — plus three small spelling helpers. -en हटाएर -e, -st, -t, -en, -t, -en थप्नुहोस्, र उच्चारण सजिलो बनाउने साना नियम सिक्नुहोस्। ich wohne, du wohnst, er wohnt · du arbeitest, du tanzt a-grammatik §1.1.2',
    colorKey: {
      aLabel: { en: 'Core endings (-e, -st, -t, -en)', ne: 'मुख्य अन्त्य (-e, -st, -t, -en)' },
      bLabel: { en: 'Easy-to-say helpers (-est/-et, -t)', ne: 'सजिलो उच्चारण (-est/-et, -t)' },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Stamm + -e, -st, -t, -en, -t, -en',
          en: 'Drop -en and snap on the six present endings',
          ne: '-en हटाएर छवटा नियमित अन्त्य जोड्नुहोस्',
        },
        explain: {
          en: 'Take off -en from the base verb to get the stem, then attach the matching ending — and the same present form covers both "I cook" and "I am cooking".',
          ne: 'मूल भर्बको अन्त्यबाट -en हटाएपछि बाँकी भागमा कर्ताअनुसार अन्त्य जोड्नुहोस् — र एउटै रूपले "पकाउँछु" र "पकाउँदै छु" दुवै अर्थ दिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'koche',
                tone: 'a',
                arrow: { en: 'koch + -e', ne: 'मूल + -e' },
                align: 'right',
                pos: 'top',
              },
              { text: ' gern, und Tobias ' },
              {
                text: 'kocht',
                tone: 'a',
                arrow: { en: 'koch + -t', ne: 'मूल + -t' },
                align: 'left',
              },
              { text: ' heute Pasta.' },
            ],
            gloss: {
              en: 'I like cooking, and Tobias is cooking pasta today.',
              ne: 'मलाई पकाउन मन पर्छ, अनि तोबियास आज पास्ता पकाउँदै छ।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              {
                text: 'wohnen',
                tone: 'a',
                arrow: { en: 'same as base verb', ne: 'मूल रूप जस्तै' },
                align: 'right',
              },
              { text: ' in einer WG.' },
            ],
            gloss: {
              en: 'We live in a shared apartment.',
              ne: 'हामी सेयर्ड फ्ल्याट (WG) मा बस्छौँ।',
            },
          },
        ],
        scene: 'kitchen-cooking',
        sceneTone: 'a',
        build: {
          caption: { en: 'How regular verbs work (wohnen -> wohn-)', ne: 'नियमित भर्ब बनाउने तरिका (wohnen -> wohn-)' },
          headers: [
            { label: { en: 'Person', ne: 'कर्ता' } },
            { label: { en: 'Ending', ne: 'अन्त्य' }, tone: 'a' },
            { label: { en: 'Full verb', ne: 'पूरा भर्ब' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'ich' }, { text: '-e', tone: 'a' }, { text: 'wohne', tone: 'a' }],
            [{ text: 'du' }, { text: '-st', tone: 'a' }, { text: 'wohnst', tone: 'a' }],
            [{ text: 'er / sie / es' }, { text: '-t', tone: 'a' }, { text: 'wohnt', tone: 'a' }],
            [{ text: 'wir' }, { text: '-en', tone: 'a' }, { text: 'wohnen', tone: 'a' }],
            [{ text: 'ihr' }, { text: '-t', tone: 'a' }, { text: 'wohnt', tone: 'a' }],
            [{ text: 'sie / Sie' }, { text: '-en', tone: 'a' }, { text: 'wohnen', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Nepali bridge: Just like Nepali changes verb tails for the speaker (म बस्छु / तिमी बस्छौ / ऊ बस्छ), German matches every ending to the subject! Also, German has no "am cooking" form: say "Ich koche gerade", never "Ich bin kochen".',
          ne: 'नेपालीसँग मिल्दो कुरा: नेपालीमा कर्ताअनुसार भर्बको अन्त्य बदलिए जस्तै (म बस्छु / तिमी बस्छौ / ऊ बस्छ), जर्मनमा पनि अन्त्य बदलिन्छ! अङ्ग्रेजीको "am cooking" जस्तो हुँदैन: "Ich koche gerade" भन्नुहोस्, "Ich bin kochen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Lakshmi ' }, { text: 'lernt', tone: 'a' }, { text: ' jeden Abend neue Wörter.' }],
            gloss: { en: 'Lakshmi learns new words every evening.', ne: 'लक्ष्मी हरेक बेलुका नयाँ शब्द सिक्छिन्।' },
          },
          {
            parts: [{ text: 'Wo ' }, { text: 'kauft', tone: 'a' }, { text: ' ihr euer Gemüse? — Wir ' }, { text: 'kaufen', tone: 'a' }, { text: ' es auf dem Markt.' }],
            gloss: { en: 'Where do you guys buy your vegetables? — We buy them at the market.', ne: 'तिमीहरू तरकारी कहाँ किन्छौ? — हामी बजारमा किन्छौँ।' },
          },
          {
            parts: [{ text: 'Hörst', tone: 'a' }, { text: ' du gern Podcasts auf Deutsch?' }],
            gloss: { en: 'Do you like listening to podcasts in German?', ne: 'तिमीलाई जर्मनमा पोडकास्ट सुन्न मन पर्छ?' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was ' }, { text: 'machst', tone: 'a' }, { text: ' du gerade, Lakshmi?' }],
            gloss: { en: 'What are you doing right now, Lakshmi?', ne: 'लक्ष्मी, तिमी अहिले के गर्दै छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich ' }, { text: 'koche', tone: 'a' }, { text: ' Dal Bhat und ' }, { text: 'höre', tone: 'a' }, { text: ' Musik.' }],
            gloss: { en: 'I am cooking dal bhat and listening to music.', ne: 'म दालभात पकाउँदै छु र गीत सुन्दै छु।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Lecker! Wann ' }, { text: 'kommt', tone: 'a' }, { text: ' Lena?' }],
            gloss: { en: 'Yum! When is Lena coming?', ne: 'मिठो! लेना कहिले आउँछे?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Sie ' }, { text: 'kommt', tone: 'a' }, { text: ' in zehn Minuten.' }],
            gloss: { en: 'She is coming in ten minutes.', ne: 'ऊ दश मिनेटमा आउँछे।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'arbeiten -> du arbeitest · öffnen -> er öffnet',
          en: 'Add a cushion -e- when the stem is hard to pronounce',
          ne: 'उच्चारण गाह्रो हुने शब्दमा सानो -e- थप्नुहोस्',
        },
        explain: {
          en: 'When a stem ends in -t or -d — or in a hard consonant cluster before -n/-m like öffn- or atm- — slip in a tiny -e- in du, er/sie/es, and ihr.',
          ne: 'मूल शब्द -t वा -d मा सकिए, वा öffn-/atm- जस्तो व्यञ्जन+n/m मा सकिए, बोल्न सजिलो बनाउन du, er/sie/es र ihr मा सानो -e- थपिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Du ' },
              {
                text: 'arbeitest',
                tone: 'b',
                arrow: { en: 'adds cushion -e-', ne: 't पछि सजिलो -e-' },
                align: 'right',
              },
              { text: ' heute im Büro.' },
            ],
            gloss: {
              en: 'You are working at the office today.',
              ne: 'तिमी आज अफिसमा काम गर्दै छौ।',
            },
          },
          {
            parts: [
              { text: 'Hannah ' },
              {
                text: 'öffnet',
                tone: 'b',
                arrow: { en: 'ffn + -et', ne: 'ffn पछि -et' },
                align: 'right',
              },
              { text: ' das Fenster.' },
            ],
            gloss: {
              en: 'Hannah opens the window.',
              ne: 'हन्ना झ्याल खोल्छिन्।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'b',
        build: {
          caption: { en: 'When to add -e- (and when NOT to)', ne: 'कहिले -e- थप्ने र कहिले नथप्ने' },
          headers: [
            { label: { en: 'Stem ending', ne: 'मूल शब्दको अन्त्य' } },
            { label: { en: 'du / er / ihr', ne: 'du / er / ihr रूप' }, tone: 'b' },
            { label: { en: 'Notice', ne: 'ध्यान दिनुहोस्' } },
          ],
          rows: [
            [{ text: '-t / -d (arbeiten, warten, finden)' }, { text: 'arbeitest, arbeitet, arbeitet', tone: 'b' }, { text: 'Always add cushion -e-' }],
            [{ text: 'consonant + -n/-m (öffnen, atmen)' }, { text: 'öffnest, öffnet, öffnet', tone: 'b' }, { text: 'Hard cluster needs -e-' }],
            [{ text: 'r / l / m / n + -n/-m (lernen, filmen, kommen)' }, { text: 'lernst, lernt, lernt', tone: 'a' }, { text: 'Flows easily — NO -e-!' }],
            [{ text: 'vowel (+ h) + -n/-m (wohnen, meinen)' }, { text: 'wohnst, wohnt, wohnt', tone: 'a' }, { text: 'Regular — NO -e-!' }],
          ],
        },
        memo: {
          en: 'Your tongue is the best guide! After -t/-d (du wartest, ihr redet) or consonant + -n/-m (er öffnet, es regnet), add -e-. After r, l, or a vowel, skip it: say "du lernst" and "du wohnst", not "du lernest" or "du wohnest".',
          ne: 'जिब्रोले नै भन्छ! -t/-d (du wartest) वा व्यञ्जन+n/m (er öffnet, es regnet) पछि -e- थप्नुहोस्। तर r, l वा स्वर अक्षर पछि सजिलै बोलिन्छ: "du lernst" र "du wohnst" भन्नुहोस्, "du lernest" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Lukas ' }, { text: 'wartet', tone: 'b' }, { text: ' schon am Bahnhof.' }],
            gloss: { en: 'Lukas is already waiting at the station.', ne: 'लुकास पहिल्यै स्टेसनमा पर्खँदै छ।' },
          },
          {
            parts: [{ text: 'Wie ' }, { text: 'findest', tone: 'b' }, { text: ' du das neue Café?' }],
            gloss: { en: 'How do you like the new café?', ne: 'तिमीलाई नयाँ क्याफे कस्तो लाग्यो?' },
          },
          {
            parts: [{ text: 'Ihr ' }, { text: 'antwortet', tone: 'b' }, { text: ' immer so schnell!' }],
            gloss: { en: 'You guys always reply so quickly!', ne: 'तिमीहरू सधैँ यति छिटो जवाफ दिन्छौ!' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Arbeitest', tone: 'b' }, { text: ' du morgen auch bis 17 Uhr?' }],
            gloss: { en: 'Are you working until 5 p.m. tomorrow too?', ne: 'के तिमी भोलि पनि ५ बजेसम्म काम गर्छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Nein, ich ' }, { text: 'arbeite', tone: 'a' }, { text: ' nur bis 14 Uhr. Und Jonas ' }, { text: 'wartet', tone: 'b' }, { text: ' danach auf mich.' }],
            gloss: { en: 'No, I only work until 2 p.m. And Jonas is waiting for me afterward.', ne: 'होइन, म २ बजेसम्म मात्र काम गर्छु। अनि त्यसपछि जोनसले मलाई पर्खन्छ।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Klingt super! Dann ' }, { text: 'findet', tone: 'b' }, { text: ' ihr bestimmt Zeit für einen Kaffee.' }],
            gloss: { en: 'Sounds great! Then you guys will surely find time for a coffee.', ne: 'गजब! त्यसो भए तिमीहरूले कफी खाने समय पक्कै निकाल्छौ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'tanzen -> du tanzt · heißen -> du heißt',
          en: 'Skip the extra -s after -s, -ss, -ß, or -z',
          ne: '-s, -ss, -ß वा -z मा सकिने शब्दमा अतिरिक्त s नथप्नुहोस्',
        },
        explain: {
          en: 'When a verb stem already ends in an s-sound (-s, -ss, -ß, -z, -x), du just adds -t, so du and er/sie/es look identical.',
          ne: 'भर्बको मूल भाग पहिले नै -s, -ss, -ß वा -z मा सकिएको छ भने du मा अर्को s नथपी सिधै -t मात्र लाग्छ — त्यसैले du र er/sie/es एउटै देखिन्छन्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Du ' },
              {
                text: 'tanzt',
                tone: 'b',
                arrow: { en: 'tanz + -t (no s)', ne: 'tanz + -t मात्र' },
                align: 'right',
              },
              { text: ' richtig gut!' },
            ],
            gloss: {
              en: 'You dance really well!',
              ne: 'तिमी एकदम राम्रो नाच्छौ!',
            },
          },
          {
            parts: [
              { text: 'Wie ' },
              {
                text: 'heißt',
                tone: 'b',
                arrow: { en: 'du = er/sie/es', ne: 'du र er उस्तै' },
                align: 'right',
              },
              { text: ' du? Und wie ' },
              { text: 'heißt', tone: 'a' },
              { text: ' dein Bruder?' },
            ],
            gloss: {
              en: 'What is your name? And what is your brother called?',
              ne: 'तिम्रो नाम के हो? अनि तिम्रो भाइको नाम के हो?',
            },
          },
        ],
        scene: 'celebration-gift',
        sceneTone: 'b',
        build: {
          caption: { en: 'Hissing stems: du takes plain -t', ne: '-s/-ß/-z शब्दमा du ले -t मात्र लिन्छ' },
          headers: [
            { label: { en: 'Base verb', ne: 'मूल भर्ब' } },
            { label: { en: 'du', ne: 'du को रूप' }, tone: 'b' },
            { label: { en: 'er / sie / es', ne: 'er / sie / es रूप' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'tanzen' }, { text: 'du tanzt', tone: 'b' }, { text: 'er tanzt', tone: 'a' }],
            [{ text: 'heißen' }, { text: 'du heißt', tone: 'b' }, { text: 'sie heißt', tone: 'a' }],
            [{ text: 'reisen' }, { text: 'du reist', tone: 'b' }, { text: 'er reist', tone: 'a' }],
            [{ text: 'sitzen' }, { text: 'du sitzt', tone: 'b' }, { text: 'sie sitzt', tone: 'a' }],
          ],
        },
        memo: {
          en: 'No double hiss needed! Say "du tanzt", "du heißt", and "du reist" — never "du tanzst" or "du heißst".',
          ne: 'दुईचोटि s को आवाज चाहिँदैन! "du tanzt", "du heißt" र "du reist" भन्नुहोस् — "du tanzst" वा "du heißst" नलेख्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Reist', tone: 'b' }, { text: ' du im Sommer nach Österreich?' }],
            gloss: { en: 'Are you traveling to Austria in summer?', ne: 'के तिमी गर्मीमा अस्ट्रिया घुम्न जान्छौ?' },
          },
          {
            parts: [{ text: 'Wo ' }, { text: 'sitzt', tone: 'b' }, { text: ' du im Zug? Am Fenster?' }],
            gloss: { en: 'Where are you sitting on the train? By the window?', ne: 'तिमी ट्रेनमा कहाँ बसिरहेकी छौ? झ्याल छेउमा?' },
          },
          {
            parts: [{ text: 'Du ' }, { text: 'putzt', tone: 'b' }, { text: ' heute das Bad und ich ' }, { text: 'koche', tone: 'a' }, { text: '.' }],
            gloss: { en: 'You clean the bathroom today and I cook.', ne: 'आज तिमी बाथरुम सफा गर्छौ अनि म पकाउँछु।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hey Mia, du ' }, { text: 'tanzt', tone: 'b' }, { text: ' ja super!' }],
            gloss: { en: 'Hey Mia, you dance amazingly!', ne: 'हे मिया, तिमी त गजब नाच्छ्यौ नि!' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Danke! Und du ' }, { text: 'sitzt', tone: 'b' }, { text: ' nur hier — komm, wir ' }, { text: 'tanzen', tone: 'a' }, { text: ' zusammen!' }],
            gloss: { en: 'Thanks! And you are just sitting here — come on, let us dance together!', ne: 'धन्यवाद! अनि तिमी यहाँ मात्र बसिरहेका छौ — आऊ, सँगै नाचौँ!' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Okay, ich ' }, { text: 'komme', tone: 'a' }, { text: ' schon!' }],
            gloss: { en: 'Okay, I am coming!', ne: 'ल, म आइहालेँ!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Drop -en and add -e, -st, -t, -en, -t, -en for both habits and right-now actions (Ich wohne in Berlin).',
        'Insert a cushion -e- after -t/-d or hard consonant + -n/-m stems, not after r/l + n (du arbeitest, er öffnet, du lernst).',
        'After -s, -ss, -ß, or -z, du simply adds -t with no extra s (du tanzt, du heißt).',
      ],
      ne: [
        'नियमित भर्बमा -en हटाएर -e, -st, -t, -en, -t, -en थप्नुहोस्, र यही रूपले सधैँको र अहिलेको दुवै काम जनाउँछ (Ich wohne in Berlin)।',
        '-t/-d वा व्यञ्जन+n/m पछि सजिलो -e- थप्नुहोस्, तर lernst जस्ता शब्दमा पर्दैन (du arbeitest, er öffnet, du lernst)।',
        '-s, -ss, -ß वा -z मा सकिने शब्दमा du ले अतिरिक्त s नलिई -t मात्र लिन्छ (du tanzt, du heißt)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Match the regular ending', ne: 'नियमित अन्त्य मिलाउनुहोस्' },
        instruction: { en: 'Tap the right present-tense verb form.', ne: 'सही भर्ब रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Jonas',
          options: ['koche', 'kochst', 'kocht'],
          circled: 'kocht',
          after: 'heute Pasta.',
        },
        slashItems: [
          { id: '004-s1', before: 'Wo', options: ['wohne', 'wohnst', 'wohnt'], correct: 'wohnst', after: 'du jetzt?' },
          { id: '004-s2', before: 'Wir', options: ['lernt', 'lernen', 'lerne'], correct: 'lernen', after: 'jeden Tag 20 Minuten.' },
          { id: '004-s3', before: 'Hannah und Ben,', options: ['kommt', 'kommen', 'kommst'], correct: 'kommt', after: 'ihr morgen auch?' },
          { id: '004-s4', before: 'Ich', options: ['hört', 'höre', 'hörst'], correct: 'höre', after: 'gern deutsche Musik.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Cushion -e- or regular?', ne: 'सजिलो -e- चाहिन्छ कि चाहिँदैन?' },
        instruction: { en: 'Write the matching present form for each cue.', ne: 'प्रत्येक कर्ताअनुसार भर्बको सही रूप लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Du',
          cue: 'arbeiten',
          answer: 'arbeitest',
          after: 'viel.',
        },
        transformItems: [
          { id: '004-t1', before: 'Lena', cue: 'warten', accepted: ['wartet'], displayAnswer: 'wartet', after: 'vor dem Kino.' },
          { id: '004-t2', before: 'Tobias', cue: 'öffnen', accepted: ['öffnet', 'oeffnet'], displayAnswer: 'öffnet', after: 'die Tür.' },
          { id: '004-t3', before: 'Wie', cue: 'finden / du', accepted: ['findest du'], displayAnswer: 'findest du', after: 'den Film?' },
          { id: '004-t4', before: 'Du', cue: 'lernen', accepted: ['lernst'], displayAnswer: 'lernst', after: 'sehr schnell!' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Hissing stems with du', ne: '-s/-ß/-z शब्दमा du सँग लेख्नुहोस्' },
        instruction: { en: 'Write the du form of each verb without adding an extra s.', ne: 'du सँग अतिरिक्त s नथपी सही रूप लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Du',
          cue: 'tanzen',
          answer: 'tanzt',
          after: 'toll!',
        },
        transformItems: [
          { id: '004-t5', before: 'Wie', cue: 'heißen', accepted: ['heißt', 'heisst'], displayAnswer: 'heißt', after: 'du?' },
          { id: '004-t6', before: 'Wohin', cue: 'reisen', accepted: ['reist'], displayAnswer: 'reist', after: 'du im Juli?' },
          { id: '004-t7', before: 'Wo', cue: 'sitzen', accepted: ['sitzt'], displayAnswer: 'sitzt', after: 'du im Bus?' },
          { id: '004-t8', before: 'Du', cue: 'putzen', accepted: ['putzt'], displayAnswer: 'putzt', after: 'die Küche blitzblank!' },
        ],
      },
    ],
    yourTurn: {
      id: '004-own',
      cue: {
        en: 'Write one German sentence about what you or a friend does every day.',
        ne: 'तपाईं वा साथीले दिनहुँ गर्ने कुनै कामको बारेमा एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich wohne in Berlin und arbeite im Büro.',
      placeholder: {
        en: 'e.g. Ich lerne jeden Tag ... / Mein Freund arbeitet ...',
        ne: 'जस्तै: Ich lerne jeden Tag ... / Mein Freund arbeitet ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:ich|du|er|sie|wir|ihr|mein|meine|der|die|das|ein|eine|lakshmi|jonas|lena|tobias|hannah|ben|mia|lukas)\\b'],
          ['(?:^|[^a-zäöüß])(?:wohne|wohnst|wohnt|wohnen|lerne|lernst|lernt|lernen|arbeite|arbeitest|arbeitet|arbeiten|koche|kochst|kocht|kochen|mache|machst|macht|machen|höre|hörst|hört|hören|hoere|hoerst|hoert|hoeren|spiele|spielst|spielt|spielen|tanze|tanzt|tanzen|komme|kommst|kommt|kommen|gehe|gehst|geht|gehen|kaufe|kaufst|kauft|kaufen|trinke|trinkst|trinkt|trinken|warte|wartest|wartet|warten|öffne|öffnest|öffnet|öffnen|oeffne|oeffnest|oeffnet|oeffnen|finde|findest|findet|finden|antworte|antwortest|antwortet|antworten|rede|redest|redet|reden|reise|reist|reisen|sitze|sitzt|sitzen|putze|putzt|putzen|bleibe|bleibst|bleibt|bleiben|schreibe|schreibst|schreibt|schreiben|frage|fragst|fragt|fragen|schaue|schaust|schaut|schauen|studiere|studierst|studiert|studieren|übe|übst|übt|üben|uebe|uebst|uebt|ueben|brauche|brauchst|braucht|brauchen|suche|suchst|sucht|suchen|besuche|besuchst|besucht|besuchen|schwimme|schwimmst|schwimmt|schwimmen|heiße|heisse|heißt|heisst|heißen|heissen|atme|atmest|atmet|atmen|beginnt|beginnen|startet|starten)(?=$|[^a-zäöüß])'],
        ],
        minWords: 4,
        hint: {
          en: 'Pair a subject (ich, er, wir...) with a regular present verb like wohne, lerne, koche, or arbeitet.',
          ne: 'कर्ता (ich, er, wir...) सँग wohne, lerne, koche वा arbeitet जस्तो नियमित भर्ब मिलाएर लेख्नुहोस्।',
        },
        success: {
          en: 'Nice rhythm! Say your sentence aloud once.',
          ne: 'एकदम राम्रो! वाक्यलाई एकचोटि मुखले पनि भन्नुहोस्।',
        },
      },
    },
  },

  // ===========================================================================
  // CHAPTER 005 — Verben mit Vokalwechsel & wissen
  // ===========================================================================
  {
    id: '005',
    number: 5,
    sectionId: 1,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Verben mit Vokalwechsel & wissen',
    enTitle: 'Present verbs whose middle vowel shifts',
    neTitle: 'बीचको अक्षर बदलिने भर्ब र wissen',
    enSubtitle: 'Spot the du and er/sie/es vowel shifts (e -> i/ie, a -> ä) plus special wissen.',
    neSubtitle: 'du र er/sie/es मा मात्र बीचको अक्षर बदलिने भर्ब (sprichst, fährst) र wissen सिक्नुहोस्।',
    patternPreview: 'sprechen -> sprichst, lesen -> liest, fahren -> fährt, ich weiß',
    sourceRef: 'A-Grammatik §1.1.2',
    thumbScene: 'transit-train',
    searchTerms:
      '005 5 a1 verben mit vokalwechsel & wissen present verbs whose middle vowel shifts बीचको अक्षर बदलिने भर्ब र wissen spot the du and er/sie/es vowel shifts (e -> i/ie, a -> ä) plus special wissen. du र er/sie/es मा मात्र बीचको अक्षर बदलिने भर्ब (sprichst, fährst) र wissen सिक्नुहोस्। sprechen -> sprichst, lesen -> liest, fahren -> fährt, ich weiß a-grammatik §1.1.2',
    colorKey: {
      aLabel: { en: 'e -> i / ie & kennen (spricht, kennt)', ne: 'e -> i / ie र kennen (spricht, kennt)' },
      bLabel: { en: 'a -> ä & wissen (fährt, weiß)', ne: 'a -> ä र wissen (fährt, weiß)' },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'e -> i: sprechen, essen, nehmen, helfen',
          en: 'Only du and er/sie/es shift e to i',
          ne: 'du र er/sie/es मा मात्र e बदलिएर i हुन्छ',
        },
        explain: {
          en: 'A handful of super-common verbs shift their middle e to i in du and er/sie/es, while ich and all plural forms stay totally regular.',
          ne: 'केही धेरै चल्ने भर्बमा du र er/sie/es मा मात्र बीचको e बदलिएर i हुन्छ — तर ich र बहुवचन (wir, ihr, sie, Sie) मा कहिल्यै बदलिँदैन।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi ' },
              {
                text: 'spricht',
                tone: 'a',
                arrow: { en: 'e -> i (she)', ne: 'e -> i बदल' },
                align: 'right',
              },
              { text: ' Nepali, Englisch und Deutsch.' },
            ],
            gloss: {
              en: 'Lakshmi speaks Nepali, English, and German.',
              ne: 'लक्ष्मी नेपाली, अङ्ग्रेजी र जर्मन बोल्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Was ' },
              {
                text: 'nimmst',
                tone: 'a',
                arrow: { en: 'double m!', ne: 'दुईवटा m!' },
                align: 'right',
                pos: 'top',
              },
              { text: ' du? — Ich ' },
              {
                text: 'nehme',
                tone: 'a',
                arrow: { en: 'ich stays normal', ne: 'ich मा बदलिन्न' },
                align: 'left',
              },
              { text: ' eine Suppe.' },
            ],
            gloss: {
              en: 'What are you having? — I will take a soup.',
              ne: 'तिमी के लिन्छौ? — म सुप लिन्छु।',
            },
          },
        ],
        scene: 'restaurant-table',
        sceneTone: 'a',
        build: {
          caption: { en: 'The e -> i vowel-shift verbs', ne: 'e बाट i बन्ने मुख्य भर्बहरू' },
          headers: [
            { label: { en: 'Verb', ne: 'भर्ब' } },
            { label: { en: 'ich / ihr', ne: 'ich / ihr (बदलिन्न)' } },
            { label: { en: 'du', ne: 'du (बदलिन्छ)' }, tone: 'a' },
            { label: { en: 'er / sie / es', ne: 'er / sie / es (बदलिन्छ)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'sprechen' }, { text: 'spreche / sprecht' }, { text: 'sprichst', tone: 'a' }, { text: 'spricht', tone: 'a' }],
            [{ text: 'essen' }, { text: 'esse / esst' }, { text: 'isst', tone: 'a' }, { text: 'isst', tone: 'a' }],
            [{ text: 'nehmen' }, { text: 'nehme / nehmt' }, { text: 'nimmst', tone: 'a' }, { text: 'nimmt', tone: 'a' }],
            [{ text: 'helfen' }, { text: 'helfe / helft' }, { text: 'hilfst', tone: 'a' }, { text: 'hilft', tone: 'a' }],
            [{ text: 'geben' }, { text: 'gebe / gebt' }, { text: 'gibst', tone: 'a' }, { text: 'gibt', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Good news for Nepali learners: wir, ihr, sie, and Sie NEVER shift their vowel ("ihr sprecht", "ihr nehmt", "ihr esst"). Watch nehmen and essen carefully: say "er nimmt" and "du isst", not "er nehmt" or "du essst".',
          ne: 'सजिलो ट्रिक: ich र बहुवचन (wir, ihr, sie, Sie) मा बीचको अक्षर कहिल्यै बदलिन्न ("ihr sprecht", "ihr nehmt", "ihr esst")! nehmen र essen मा ध्यान दिनुहोस्: "er nimmt" र "du isst" भन्नुहोस्, "er nehmt" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Tobias ' }, { text: 'hilft', tone: 'a' }, { text: ' mir heute beim Umzug.' }],
            gloss: { en: 'Tobias is helping me move today.', ne: 'तोबियासले आज मलाई कोठा सार्न मद्दत गर्दै छ।' },
          },
          {
            parts: [{ text: 'Isst', tone: 'a' }, { text: ' du gern scharfes Essen?' }],
            gloss: { en: 'Do you like eating spicy food?', ne: 'तिमीलाई पिरो खाना खान मन पर्छ?' },
          },
          {
            parts: [{ text: 'Er ' }, { text: 'trifft', tone: 'a' }, { text: ' heute Abend seine Freunde.' }],
            gloss: { en: 'He is meeting his friends tonight.', ne: 'ऊ आज बेलुका आफ्ना साथीहरूलाई भेट्दै छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was ' }, { text: 'isst', tone: 'a' }, { text: ' du heute zu Mittag?' }],
            gloss: { en: 'What are you eating for lunch today?', ne: 'तिमी आज दिउँसोको खाना के खाँदै छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich ' }, { text: 'nehme', tone: 'a' }, { text: ' Nudeln mit Gemüse. Und was ' }, { text: 'nimmt', tone: 'a' }, { text: ' Jonas?' }],
            gloss: { en: 'I am having noodles with vegetables. And what is Jonas having?', ne: 'म तरकारी हालेको नुडल्स लिन्छु। अनि जोनसले के लिन्छ?' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Er ' }, { text: 'isst', tone: 'a' }, { text: ' wieder Pizza!' }],
            gloss: { en: 'He is eating pizza again!', ne: 'ऊ फेरि पिज्जा खाँदै छ!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'e -> ie (liest, sieht) & a -> ä (fährt, schläft)',
          en: 'Long e shifts to ie, and a gets umlaut dots',
          ne: 'लामो e को ie हुन्छ, र a मा थोप्ला (ä) लाग्छ',
        },
        explain: {
          en: 'Still ONLY in du and er/sie/es: lesen and sehen turn e into ie, while verbs like fahren, schlafen, and laufen add umlaut dots (ä / äu).',
          ne: 'यसमा पनि du र er/sie/es मा मात्र बदलिन्छ: lesen र sehen मा e को ie हुन्छ, अनि fahren, schlafen र laufen मा माथि थोप्ला (ä / äu) थपिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Jonas ' },
              {
                text: 'liest',
                tone: 'a',
                arrow: { en: 'e -> ie (er/sie)', ne: 'e -> ie बदल' },
                align: 'right',
              },
              { text: ' im Zug ein Buch.' },
            ],
            gloss: {
              en: 'Jonas is reading a book on the train.',
              ne: 'जोनस ट्रेनमा किताब पढ्दै छ।',
            },
          },
          {
            parts: [
              { text: 'Der Zug ' },
              {
                text: 'fährt',
                tone: 'b',
                arrow: { en: 'a -> ä', ne: 'a -> ä बदल' },
                align: 'right',
                pos: 'top',
              },
              { text: ' um acht, und Mia ' },
              {
                text: 'läuft',
                tone: 'b',
                arrow: { en: 'au -> äu', ne: 'au -> äu बदल' },
                align: 'left',
              },
              { text: ' zum Gleis.' },
            ],
            gloss: {
              en: 'The train leaves at eight, and Mia runs to the platform.',
              ne: 'ट्रेन आठ बजे छुट्छ, अनि मिया प्लेटफर्मतिर दौडिन्छे।',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'b',
        build: {
          caption: { en: 'e -> ie and a -> ä / au -> äu shifts', ne: 'e -> ie र a -> ä / au -> äu बदल' },
          headers: [
            { label: { en: 'Shift', ne: 'बदल' } },
            { label: { en: 'Verb', ne: 'भर्ब' } },
            { label: { en: 'du', ne: 'du को रूप' }, tone: 'b' },
            { label: { en: 'er / sie / es', ne: 'er / sie / es रूप' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'e -> ie' }, { text: 'lesen' }, { text: 'liest', tone: 'a' }, { text: 'liest', tone: 'a' }],
            [{ text: 'e -> ie' }, { text: 'sehen' }, { text: 'siehst', tone: 'a' }, { text: 'sieht', tone: 'a' }],
            [{ text: 'a -> ä' }, { text: 'fahren' }, { text: 'fährst', tone: 'b' }, { text: 'fährt', tone: 'b' }],
            [{ text: 'a -> ä' }, { text: 'schlafen' }, { text: 'schläfst', tone: 'b' }, { text: 'schläft', tone: 'b' }],
            [{ text: 'au -> äu' }, { text: 'laufen' }, { text: 'läufst', tone: 'b' }, { text: 'läuft', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Keep plural clean: "ihr fahrt" and "wir schlafen" keep plain a, while "er fährt" and "du schläfst" get ä. Say "Sie fährt mit dem Bus", not "Sie fahrt mit dem Bus".',
          ne: 'बहुवचनमा थोप्ला हुँदैन: "ihr fahrt" र "wir schlafen" मा सादा a रहन्छ, तर "er fährt" र "du schläfst" मा ä लाग्छ। "Sie fährt mit dem Bus" भन्नुहोस्, "Sie fahrt mit dem Bus" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Siehst', tone: 'a' }, { text: ' du das Café dort links?' }],
            gloss: { en: 'Do you see the café over there on the left?', ne: 'तिमीले उता देब्रेतिरको क्याफे देख्यौ?' },
          },
          {
            parts: [{ text: 'Am Sonntag ' }, { text: 'schläft', tone: 'b' }, { text: ' Ben immer bis zehn Uhr.' }],
            gloss: { en: 'On Sunday Ben always sleeps until ten o’clock.', ne: 'आइतबार बेन सधैँ दश बजेसम्म सुत्छ।' },
          },
          {
            parts: [{ text: 'Hannah ' }, { text: 'trägt', tone: 'b' }, { text: ' heute eine rote Jacke.' }],
            gloss: { en: 'Hannah is wearing a red jacket today.', ne: 'हन्नाले आज रातो ज्याकेट लगाएकी छिन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Fährst', tone: 'b' }, { text: ' du mit dem Fahrrad zur Uni?' }],
            gloss: { en: 'Do you ride your bike to university?', ne: 'तिमी साइकलमा युनिभर्सिटी जान्छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Meistens ja! Nur wenn es regnet, ' }, { text: 'fahre', tone: 'b' }, { text: ' ich mit der U-Bahn und ' }, { text: 'lese', tone: 'a' }, { text: ' dabei.' }],
            gloss: { en: 'Usually yes! Only when it rains do I take the subway and read on the way.', ne: 'प्रायः हो! पानी पर्दा मात्र म मेट्रोमा जान्छु र बाटोमा पढ्छु।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Clever! Mein Mitbewohner ' }, { text: 'läuft', tone: 'b' }, { text: ' sogar jeden Morgen.' }],
            gloss: { en: 'Smart! My roommate even walks every morning.', ne: 'राम्रो आइडिया! मेरो रुममेट त हरेक बिहान हिँडेरै जान्छ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'wissen (ich weiß) vs. kennen (ich kenne)',
          en: 'Special verb wissen for facts, kennen for people & places',
          ne: 'तथ्य थाहा पाउन wissen, मान्छे वा ठाउँ चिन्न kennen',
        },
        explain: {
          en: 'wissen is irregular in the singular (ich weiß, du weißt, er weiß) and is used for facts — while kennen is regular and used for people, places, and songs.',
          ne: 'wissen एकवचनमा फरक हुन्छ (ich weiß, du weißt, er weiß) र तथ्य थाहा पाउन लाग्छ — अनि मान्छे, सहर वा गीत चिन्न नियमित भर्ब kennen लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'weiß',
                tone: 'b',
                arrow: { en: 'ich = er (no -e/-t)', ne: 'ich र er उस्तै' },
                align: 'right',
              },
              { text: ' die Uhrzeit leider nicht.' },
            ],
            gloss: {
              en: 'Unfortunately I do not know the time.',
              ne: 'अफसोस, मलाई समय थाहा छैन।',
            },
          },
          {
            parts: [
              {
                text: 'Kennst',
                tone: 'a',
                arrow: { en: 'know a person/city', ne: 'चिन्नु (मान्छे/सहर)' },
                align: 'right',
              },
              { text: ' du Frau Weber?' },
            ],
            gloss: {
              en: 'Do you know Ms. Weber?',
              ne: 'तिमीले श्रीमती वेबरलाई चिन्छौ?',
            },
          },
        ],
        scene: 'thinking-pause',
        sceneTone: 'b',
        build: {
          caption: { en: 'wissen (facts) vs. kennen (people & places)', ne: 'wissen (थाहा हुनु) र kennen (चिन्नु)' },
          headers: [
            { label: { en: 'Person', ne: 'कर्ता' } },
            { label: { en: 'wissen (facts)', ne: 'wissen (तथ्य)' }, tone: 'b' },
            { label: { en: 'kennen (people/places)', ne: 'kennen (मान्छे/ठाउँ)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'ich' }, { text: 'weiß', tone: 'b' }, { text: 'kenne', tone: 'a' }],
            [{ text: 'du' }, { text: 'weißt', tone: 'b' }, { text: 'kennst', tone: 'a' }],
            [{ text: 'er / sie / es' }, { text: 'weiß', tone: 'b' }, { text: 'kennt', tone: 'a' }],
            [{ text: 'wir' }, { text: 'wissen', tone: 'b' }, { text: 'kennen', tone: 'a' }],
            [{ text: 'ihr' }, { text: 'wisst', tone: 'b' }, { text: 'kennt', tone: 'a' }],
            [{ text: 'sie / Sie' }, { text: 'wissen', tone: 'b' }, { text: 'kennen', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Notice ich weiß = er weiß (zero ending!). And keep the pair sharp: for a person or city, say "Ich kenne Berlin" and "Ich kenne Jonas", never "Ich weiß Jonas".',
          ne: 'ich weiß र er weiß ठ्याक्कै उस्तै हुन्छन्! अनि मान्छे वा ठाउँको कुरा गर्दा "Ich kenne Berlin" र "Ich kenne Jonas" भन्नुहोस्, "Ich weiß Jonas" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Weißt', tone: 'b' }, { text: ' du, wann der Zug kommt?' }],
            gloss: { en: 'Do you know when the train arrives?', ne: 'तिमीलाई ट्रेन कहिले आउँछ थाहा छ?' },
          },
          {
            parts: [{ text: 'Lukas ' }, { text: 'kennt', tone: 'a' }, { text: ' ein super Café hier in der Nähe.' }],
            gloss: { en: 'Lukas knows an awesome café nearby.', ne: 'लुकासले यहाँ नजिकैको एउटा गजब क्याफे चिन्छ।' },
          },
          {
            parts: [{ text: 'Wisst', tone: 'b' }, { text: ' ihr schon die Adresse?' }],
            gloss: { en: 'Do you guys already know the address?', ne: 'तिमीहरूलाई ठेगाना पहिल्यै थाहा छ?' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Kennst', tone: 'a' }, { text: ' du das nepalesische Restaurant am Markt?' }],
            gloss: { en: 'Do you know the Nepali restaurant by the market?', ne: 'तिमीले बजार छेउको नेपाली रेस्टुरेन्ट चिन्छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja klar, ich ' }, { text: 'kenne', tone: 'a' }, { text: ' es gut! Das Essen ist super.' }],
            gloss: { en: 'Yes of course, I know it well! The food is great.', ne: 'अँ नि, राम्रोसँग चिन्छु! त्यहाँको खाना एकदम मिठो छ।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Weißt', tone: 'b' }, { text: ' du, ob es heute offen ist?' }],
            gloss: { en: 'Do you know if it is open today?', ne: 'आज त्यो खुलेको छ कि छैन, तिमीलाई थाहा छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Hmm, ich ' }, { text: 'weiß', tone: 'b' }, { text: ' es nicht genau — ich schaue kurz nach!' }],
            gloss: { en: 'Hmm, I do not know for sure — I will check quickly!', ne: 'हम्, ठ्याक्कै थाहा छैन — म एकछिन हेर्छु नि!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Vowel shifts like e -> i happen ONLY in du and er/sie/es, never in ich or plural forms (du sprichst, er nimmt, ihr sprecht).',
        'Long e turns into ie and a turns into ä in du and er/sie/es (sie liest, er fährt, du schläfst).',
        'Use irregular wissen for facts and regular kennen for people or places (Ich weiß die Zeit, aber ich kenne ihn nicht).',
      ],
      ne: [
        'e बाट i हुने बदल du र er/sie/es मा मात्र हुन्छ, ich र बहुवचनमा हुँदैन (du sprichst, er nimmt, ihr sprecht)।',
        'du र er/sie/es मा लामो e को ie र a को ä बन्छ (sie liest, er fährt, du schläfst)।',
        'तथ्य थाहा पाउन wissen र मान्छे वा ठाउँ चिन्न kennen प्रयोग गर्नुहोस् (Ich weiß die Zeit, aber ich kenne ihn nicht)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Spot the e -> i shift', ne: 'e -> i बदल छान्नुहोस्' },
        instruction: { en: 'Choose the form that matches the subject.', ne: 'कर्ताअनुसार मिल्ने रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Lakshmi',
          options: ['sprecht', 'spricht'],
          circled: 'spricht',
          after: 'drei Sprachen.',
        },
        slashItems: [
          { id: '005-s1', before: 'Was', options: ['nehmt', 'nimmt', 'nimmst'], correct: 'nimmt', after: 'Tobias zu trinken?' },
          { id: '005-s2', before: 'Lena und Ben,', options: ['isst', 'esst', 'essen'], correct: 'esst', after: 'ihr gern Salat?' },
          { id: '005-s3', before: 'Du', options: ['helfst', 'hilfst', 'hilft'], correct: 'hilfst', after: 'mir immer so nett!' },
          { id: '005-s4', before: 'Ich', options: ['spreche', 'spriche', 'sprichst'], correct: 'spreche', after: 'jeden Tag Deutsch.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Shift to ie or ä', ne: 'ie वा ä रूप लेख्नुहोस्' },
        instruction: { en: 'Match the verb in the cue to the subject.', ne: 'दिएको कर्ताअनुसार भर्बको सही रूप लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Jonas',
          cue: 'fahren',
          answer: 'fährt',
          after: 'mit dem Zug.',
        },
        transformItems: [
          { id: '005-t1', before: 'Mia', cue: 'lesen', accepted: ['liest'], displayAnswer: 'liest', after: 'ein spannendes Buch.' },
          { id: '005-t2', before: 'Was', cue: 'sehen / du', accepted: ['siehst du'], displayAnswer: 'siehst du', after: 'dort?' },
          { id: '005-t3', before: 'Am Samstag', cue: 'schlafen / Ben', accepted: ['schläft Ben', 'schlaeft Ben'], displayAnswer: 'schläft Ben', after: 'lange.' },
          { id: '005-t4', before: 'Hannah', cue: 'laufen', accepted: ['läuft', 'laeuft'], displayAnswer: 'läuft', after: 'jeden Morgen im Park.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'wissen or kennen?', ne: 'wissen कि kennen?' },
        instruction: { en: 'Pick wissen for facts and kennen for people or places.', ne: 'तथ्यमा wissen र मान्छे/ठाउँमा kennen छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich',
          options: ['weiß', 'kenne'],
          circled: 'kenne',
          after: 'München sehr gut.',
        },
        slashItems: [
          { id: '005-s5', before: 'Entschuldigung,', options: ['wissen', 'kennen'], correct: 'wissen', after: 'Sie, wie spät es ist?' },
          { id: '005-s6', before: 'Ich', options: ['weiß', 'weiße', 'kenne'], correct: 'weiß', after: 'leider nicht, wann der Zug kommt.' },
          { id: '005-s7', before: '', options: ['Weißt', 'Kennst'], correct: 'Kennst', after: 'du meine Freundin Lena?' },
          { id: '005-s8', before: 'Jonas und Mia,', options: ['weiß', 'wisst', 'wissen'], correct: 'wisst', after: 'ihr die Hausnummer?' },
        ],
      },
    ],
    yourTurn: {
      id: '005-own',
      cue: {
        en: 'Write one German sentence using a vowel-shift verb (spricht, liest, fährt, isst...) or weiß/kenne.',
        ne: 'spricht, liest, fährt, isst वा weiß/kenne मध्ये कुनै एक शब्द राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Meine Freundin spricht gut Deutsch und fährt gern Zug.',
      placeholder: {
        en: 'e.g. Mein Freund fährt ... / Ich weiß ...',
        ne: 'जस्तै: Mein Freund fährt ... / Ich weiß ...',
      },
      checkRule: {
        groups: [
          ['(?:^|\\s)(?:sprichst|spricht|isst|nimmst|nimmt|hilfst|hilft|gibst|gibt|triffst|trifft|liest|siehst|sieht|fährst|fährt|faehrst|faehrt|schläfst|schläft|schlaefst|schlaeft|läufst|läuft|laeufst|laeuft|trägst|trägt|traegst|traegt|gefällt|gefaellt|hältst|hält|haeltst|haelt|vergisst|wäschst|wäscht|waeschst|waescht|lädst|lädt|laedst|laedt|wei(?:ß|ss)t?|wisst|wissen|kenne|kennst|kennt|kennen)(?=$|\\s|[.,;!?])'],
        ],
        minWords: 4,
        hint: {
          en: 'Include a shifted form like spricht, liest, fährt, isst, or weiß / kenne.',
          ne: 'spricht, liest, fährt, isst वा weiß / kenne मध्ये एउटा रूप वाक्यमा राख्नुहोस्।',
        },
        success: {
          en: 'Awesome! Your vowel-shift instincts are getting sharp.',
          ne: 'गजब! अब बीचको अक्षर बदलिने भर्ब सजिलै हात बस्दै छ।',
        },
      },
    },
  },

  // ===========================================================================
  // CHAPTER 006 — Verb an Position 2 (Aussagesatz & Inversion)
  // ===========================================================================
  {
    id: '006',
    number: 6,
    sectionId: 1,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Verb an Position 2 (Aussagesatz & Inversion)',
    enTitle: 'The golden rule: verb always sits in slot 2',
    neTitle: 'गोल्डेन नियम: सामान्य वाक्यमा भर्ब सधैँ दोस्रो ठाउँमा',
    enSubtitle: 'Lock the matching verb into slot 2 — even when time or place moves to slot 1.',
    neSubtitle: 'समय वा ठाउँ अगाडि आउँदा पनि मुख्य भर्ब सधैँ दोस्रो ठाउँमै बस्छ।',
    patternPreview: '[Ich] [lerne] heute Deutsch. -> [Heute] [lerne] ich Deutsch.',
    sourceRef: 'A-Grammatik §7.1',
    thumbScene: 'morning-street',
    searchTerms:
      '006 6 a1 verb an position 2 (aussagesatz & inversion) the golden rule: verb always sits in slot 2 गोल्डेन नियम: सामान्य वाक्यमा भर्ब सधैँ दोस्रो ठाउँमा lock the matching verb into slot 2 — even when time or place moves to slot 1. समय वा ठाउँ अगाडि आउँदा पनि मुख्य भर्ब सधैँ दोस्रो ठाउँमै बस्छ। [ich] [lerne] heute deutsch. -> [heute] [lerne] ich deutsch. a-grammatik §7.1',
    colorKey: {
      aLabel: { en: 'Slot 1 (subject or time/place)', ne: 'ठाउँ १ (सब्जेक्ट वा समय/ठाउँ)' },
      bLabel: { en: 'Slot 2 (locked main verb)', ne: 'ठाउँ २ (फिक्स भर्ब)' },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Position 1 + Verb an Position 2',
          en: 'In every statement, the verb is glued to slot 2',
          ne: 'सामान्य वाक्यमा भर्ब सधैँ दोस्रो ठाउँमा बस्छ',
        },
        explain: {
          en: 'German counts idea chunks, not single words: put ONE chunk in slot 1, and lock the matching verb straight into slot 2.',
          ne: 'जर्मनले शब्द होइन, अर्थको समूह (chunk) गन्छ: ठाउँ १ मा एउटै समूह राख्नुहोस्, र तुरुन्तै ठाउँ २ मा मुख्य भर्ब लक गर्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Ich',
                tone: 'a',
                arrow: { en: 'slot 1', ne: 'ठाउँ १' },
                align: 'right',
                pos: 'top',
              },
              { text: ' ' },
              {
                text: 'lerne',
                tone: 'b',
                arrow: { en: 'verb in slot 2', ne: 'भर्ब ठाउँ २ मा' },
                align: 'left',
              },
              { text: ' heute Deutsch.' },
            ],
            gloss: {
              en: 'I am learning German today.',
              ne: 'म आज जर्मन सिक्दै छु।',
            },
          },
          {
            parts: [
              {
                text: 'Mein Bruder Jonas',
                tone: 'a',
                arrow: { en: '1 chunk = slot 1', ne: 'एक समूह = ठाउँ १' },
                align: 'right',
                pos: 'top',
              },
              { text: ' ' },
              {
                text: 'wohnt',
                tone: 'b',
                arrow: { en: 'still slot 2!', ne: 'तैपनि ठाउँ २!' },
                align: 'left',
              },
              { text: ' in Hamburg.' },
            ],
            gloss: {
              en: 'My brother Jonas lives in Hamburg.',
              ne: 'मेरो दाजु जोनस हाम्बुर्गमा बस्छन्।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'b',
        build: {
          caption: { en: 'One chunk in slot 1, verb in slot 2', ne: 'ठाउँ १ मा एक समूह, ठाउँ २ मा भर्ब' },
          headers: [
            { label: { en: 'Slot 1', ne: 'ठाउँ १' }, tone: 'a' },
            { label: { en: 'Slot 2 (Verb)', ne: 'ठाउँ २ (भर्ब)' }, tone: 'b' },
            { label: { en: 'Rest of sentence', ne: 'बाँकी वाक्य' } },
          ],
          rows: [
            [{ text: 'Ich', tone: 'a' }, { text: 'lerne', tone: 'b' }, { text: 'heute Deutsch.' }],
            [{ text: 'Meine Freundin Lena', tone: 'a' }, { text: 'arbeitet', tone: 'b' }, { text: 'im Café.' }],
            [{ text: 'Der Zug nach Köln', tone: 'a' }, { text: 'kommt', tone: 'b' }, { text: 'pünktlich.' }],
          ],
        },
        memo: {
          en: 'Position 2 does NOT mean "word 2"! "Der Zug nach Köln" is four words, yet it forms ONE single chunk in slot 1 — so "kommt" sits right behind it in Position 2.',
          ne: 'Position 2 भनेको "दोस्रो शब्द" होइन! "Der Zug nach Köln" मा चार शब्द छन्, तर ती मिलेर एउटै समूह (ठाउँ १) बन्छन् — त्यसैले भर्ब "kommt" ठीक पछाडि ठाउँ २ मा बस्छ।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Lakshmi', tone: 'a' }, { text: ' ' }, { text: 'trinkt', tone: 'b' }, { text: ' morgens gern Tee.' }],
            gloss: { en: 'Lakshmi likes drinking tea in the morning.', ne: 'लक्ष्मी बिहान चिया खान मन पराउँछिन्।' },
          },
          {
            parts: [{ text: 'Unser Deutschkurs', tone: 'a' }, { text: ' ' }, { text: 'beginnt', tone: 'b' }, { text: ' um neun Uhr.' }],
            gloss: { en: 'Our German course starts at nine o’clock.', ne: 'हाम्रो जर्मन क्लास नौ बजे सुरु हुन्छ।' },
          },
          {
            parts: [{ text: 'Ben und Mia', tone: 'a' }, { text: ' ' }, { text: 'spielen', tone: 'b' }, { text: ' im Park.' }],
            gloss: { en: 'Ben and Mia are playing in the park.', ne: 'बेन र मिया पार्कमा खेल्दै छन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo arbeitet dein Bruder?' }],
            gloss: { en: 'Where does your brother work?', ne: 'तिम्रो दाजु कहाँ काम गर्नुहुन्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Mein Bruder', tone: 'a' }, { text: ' ' }, { text: 'arbeitet', tone: 'b' }, { text: ' bei einer Firma in München.' }],
            gloss: { en: 'My brother works at a company in Munich.', ne: 'मेरो दाजु म्युनिखको एउटा कम्पनीमा काम गर्नुहुन्छ।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Toll! ' }, { text: 'Die Stadt', tone: 'a' }, { text: ' ' }, { text: 'ist', tone: 'b' }, { text: ' wirklich schön.' }],
            gloss: { en: 'Awesome! The city is really beautiful.', ne: 'गजब! त्यो सहर साँच्चै राम्रो छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Heute lerne ich Deutsch. (Inversion)',
          en: 'When time or place moves first, the subject steps behind the verb',
          ne: 'समय वा ठाउँ अगाडि आए कर्ता भर्बको पछाडि सर्छ',
        },
        explain: {
          en: 'Germans love starting sentences with time or place (Heute, Am Montag, In Berlin) — just keep the verb in slot 2 and slide the subject right after it.',
          ne: 'जर्मनमा समय वा ठाउँ (Heute, Am Montag, In Berlin) बाट वाक्य सुरु गर्ने धेरै चलन छ — त्यति बेला भर्ब ठाउँ २ मै रहन्छ र कर्ता भर्बको ठीक पछाडि सर्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Heute',
                tone: 'a',
                arrow: { en: 'time in slot 1', ne: 'समय ठाउँ १ मा' },
                align: 'right',
                pos: 'top',
              },
              { text: ' ' },
              {
                text: 'lerne',
                tone: 'b',
                arrow: { en: 'verb stays slot 2!', ne: 'भर्ब ठाउँ २ मै!' },
                align: 'left',
              },
              { text: ' ich Deutsch.' },
            ],
            gloss: {
              en: 'Today I am learning German.',
              ne: 'आज म जर्मन सिक्दै छु।',
            },
          },
          {
            parts: [
              {
                text: 'In München',
                tone: 'a',
                arrow: { en: 'place in slot 1', ne: 'ठाउँ पहिलो स्थानमा' },
                align: 'right',
                pos: 'top',
              },
              { text: ' ' },
              {
                text: 'wohnt',
                tone: 'b',
                arrow: { en: 'verb slot 2', ne: 'भर्ब ठाउँ २' },
                align: 'left',
              },
              { text: ' Tobias schon lange.' },
            ],
            gloss: {
              en: 'Tobias has lived in Munich for a long time.',
              ne: 'तोबियास म्युनिखमा धेरै समयदेखि बस्छ।',
            },
          },
        ],
        scene: 'morning-street',
        sceneTone: 'a',
        build: {
          caption: { en: 'Swap slot 1 without moving the verb', ne: 'ठाउँ १ बदल्दा पनि भर्ब हलचल हुँदैन' },
          headers: [
            { label: { en: 'Slot 1', ne: 'ठाउँ १' }, tone: 'a' },
            { label: { en: 'Slot 2 (Verb)', ne: 'ठाउँ २ (भर्ब)' }, tone: 'b' },
            { label: { en: 'Subject', ne: 'कर्ता' } },
            { label: { en: 'Rest', ne: 'बाँकी भाग' } },
          ],
          rows: [
            [{ text: 'Ich', tone: 'a' }, { text: 'trinke', tone: 'b' }, { text: '—' }, { text: 'morgens Kaffee.' }],
            [{ text: 'Morgens', tone: 'a' }, { text: 'trinke', tone: 'b' }, { text: 'ich' }, { text: 'Kaffee.' }],
            [{ text: 'Am Samstag', tone: 'a' }, { text: 'kochen', tone: 'b' }, { text: 'wir' }, { text: 'zusammen.' }],
            [{ text: 'Hier', tone: 'a' }, { text: 'gibt', tone: 'b' }, { text: 'es' }, { text: 'guten Tee.' }],
          ],
        },
        memo: {
          en: 'Biggest Nepali & English trap: Nepali puts the verb last (आज म जर्मन पढ्छु) and English puts both chunks before the verb ("Today I learn"). In German, NEVER put two chunks before the verb: say "Heute lerne ich Deutsch", never "Heute ich lerne Deutsch".',
          ne: 'नेपाली र अङ्ग्रेजी बोल्नेले सबैभन्दा धेरै गर्ने गल्ती: नेपालीमा भर्ब अन्त्यमा जान्छ (आज म जर्मन पढ्छु), तर जर्मनमा भर्बअगाडि एउटा मात्र समूह बस्छ: "Heute lerne ich Deutsch" भन्नुहोस्, "Heute ich lerne Deutsch" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Am Abend', tone: 'a' }, { text: ' ' }, { text: 'schaut', tone: 'b' }, { text: ' Lena gern eine Serie.' }],
            gloss: { en: 'In the evening Lena likes watching a series.', ne: 'बेलुका लेना सिरिज हेर्न मन पराउँछे।' },
          },
          {
            parts: [{ text: 'Morgen', tone: 'a' }, { text: ' ' }, { text: 'fahren', tone: 'b' }, { text: ' wir nach Dresden.' }],
            gloss: { en: 'Tomorrow we are going to Dresden.', ne: 'भोलि हामी ड्रेसडेन जाँदै छौँ।' },
          },
          {
            parts: [{ text: 'Im Sommer', tone: 'a' }, { text: ' ' }, { text: 'ist', tone: 'b' }, { text: ' es hier schön warm.' }],
            gloss: { en: 'In summer it is nicely warm here.', ne: 'गर्मीमा यहाँ रमाइलो न्यानो हुन्छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was machst du am Wochenende?' }],
            gloss: { en: 'What are you doing on the weekend?', ne: 'तिमी विकएन्डमा के गर्दै छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Am Samstag', tone: 'a' }, { text: ' ' }, { text: 'besuche', tone: 'b' }, { text: ' ich meine Cousine in Bonn.' }],
            gloss: { en: 'On Saturday I am visiting my cousin in Bonn.', ne: 'शनिबार म बोनमा मेरी दिदीलाई भेट्न जान्छु।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Und am Sonntag?' }],
            gloss: { en: 'And on Sunday?', ne: 'अनि आइतबार नि?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Am Sonntag', tone: 'a' }, { text: ' ' }, { text: 'bleibe', tone: 'b' }, { text: ' ich einfach zu Hause.' }],
            gloss: { en: 'On Sunday I am simply staying home.', ne: 'आइतबार म आरामले घरमै बस्छु।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'und, aber, oder = Position 0',
          en: 'Tiny link words und, aber, oder do not take slot 1',
          ne: 'und, aber, oder ले ठाउँ १ ओगट्दैनन्',
        },
        explain: {
          en: 'When you join two statements with und, aber, or oder, start counting slot 1 right AFTER the link word.',
          ne: 'दुईवटा वाक्यलाई und, aber वा oder ले जोड्दा ती शब्द ठाउँ ० मा बस्छन् — त्यसैले ठाउँ १ र ठाउँ २ तिनीहरूभन्दा पछाडि गनिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich komme aus Nepal, und ' },
              {
                text: 'jetzt',
                tone: 'a',
                arrow: { en: 'slot 1 after und', ne: 'und पछि ठाउँ १' },
                align: 'right',
                pos: 'top',
              },
              { text: ' ' },
              {
                text: 'wohne',
                tone: 'b',
                arrow: { en: 'verb in slot 2', ne: 'भर्ब ठाउँ २ मा' },
                align: 'left',
              },
              { text: ' ich in Bonn.' },
            ],
            gloss: {
              en: 'I come from Nepal, and now I live in Bonn.',
              ne: 'म नेपालबाट हुँ, अनि अहिले म बोनमा बस्छु।',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'b',
        build: {
          caption: { en: 'Link word = Position 0', ne: 'जोड्ने शब्द = ठाउँ ०' },
          headers: [
            { label: { en: 'Pos. 0', ne: 'ठाउँ ०' } },
            { label: { en: 'Slot 1', ne: 'ठाउँ १' }, tone: 'a' },
            { label: { en: 'Slot 2 (Verb)', ne: 'ठाउँ २ (भर्ब)' }, tone: 'b' },
            { label: { en: 'Rest', ne: 'बाँकी भाग' } },
          ],
          rows: [
            [{ text: 'und' }, { text: 'heute', tone: 'a' }, { text: 'gehe', tone: 'b' }, { text: 'ich ins Kino.' }],
            [{ text: 'aber' }, { text: 'morgen', tone: 'a' }, { text: 'habe', tone: 'b' }, { text: 'ich frei.' }],
            [{ text: 'oder' }, { text: 'wir', tone: 'a' }, { text: 'bleiben', tone: 'b' }, { text: 'hier.' }],
          ],
        },
        memo: {
          en: 'Always put a comma before aber; before und and oder, a comma is optional between two full clauses. Always count slots fresh after them: "aber heute habe ich Zeit", never "aber heute ich habe Zeit".',
          ne: 'aber अगाडि सधैँ कमा लाग्छ; दुई पूरा वाक्य जोड्ने und र oder अगाडि कमा राखे पनि नराखे पनि मिल्छ। र तिनीहरूपछि फेरि ठाउँ १ र २ गन्नुहोस्: "aber heute habe ich Zeit" भन्नुहोस्, "aber heute ich habe Zeit" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Jonas hat wenig Zeit, aber ' }, { text: 'er', tone: 'a' }, { text: ' ' }, { text: 'kommt', tone: 'b' }, { text: ' kurz vorbei.' }],
            gloss: { en: 'Jonas has little time, but he is stopping by briefly.', ne: 'जोनससँग समय कम छ, तर ऊ एकछिन आउँछ।' },
          },
          {
            parts: [{ text: 'Wir lernen zusammen, oder ' }, { text: 'wir', tone: 'a' }, { text: ' ' }, { text: 'gehen', tone: 'b' }, { text: ' spazieren.' }],
            gloss: { en: 'We study together, or we go for a walk.', ne: 'हामी सँगै पढ्छौँ, कि त घुम्न जान्छौँ।' },
          },
          {
            parts: [{ text: 'Es regnet, und ' }, { text: 'deshalb', tone: 'a' }, { text: ' ' }, { text: 'fahren', tone: 'b' }, { text: ' wir Bus.' }],
            gloss: { en: 'It is raining, and therefore we are taking the bus.', ne: 'पानी परिरहेको छ, त्यसैले हामी बसमा जान्छौँ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Kommst du heute mit ins Café?' }],
            gloss: { en: 'Are you coming along to the café today?', ne: 'के तिमी आज क्याफे सँगै जान्छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Heute ' }, { text: 'arbeite', tone: 'b' }, { text: ' ich lange, aber ' }, { text: 'morgen', tone: 'a' }, { text: ' ' }, { text: 'habe', tone: 'b' }, { text: ' ich Zeit!' }],
            gloss: { en: 'Today I am working late, but tomorrow I have time!', ne: 'आज म धेरै बेर काम गर्छु, तर भोलि मलाई फुर्सद छ!' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Perfekt, dann ' }, { text: 'gehen', tone: 'b' }, { text: ' wir morgen!' }],
            gloss: { en: 'Perfect, then let us go tomorrow!', ne: 'एकदम ठिक, त्यसो भए भोलि जाऔँ!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'In every normal statement, the matching verb stays locked in slot 2 after one idea chunk (Mein Bruder wohnt in Hamburg).',
        'When time or place moves to slot 1, slide the subject right behind the verb (Heute lerne ich Deutsch).',
        'Count slots fresh after Position 0 link words like und, aber, and oder (aber morgen habe ich frei).',
      ],
      ne: [
        'सामान्य वाक्यमा एक समूहपछि भर्ब सधैँ ठाउँ २ मा लक भएर बस्छ (Mein Bruder wohnt in Hamburg)।',
        'समय वा ठाउँ अगाडि आउँदा कर्ता भर्बको ठीक पछाडि सर्छ (Heute lerne ich Deutsch)।',
        'und, aber र oder ठाउँ ० मा बस्छन्, त्यसैले तिनीहरूपछि फेरि ठाउँ १ र २ गनिन्छ (aber morgen habe ich frei)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Lock the verb in slot 2', ne: 'भर्बलाई ठाउँ २ मा राख्नुहोस्' },
        instruction: { en: 'Tap the word order that keeps the verb in Position 2.', ne: 'भर्ब दोस्रो ठाउँमा बसेको सही क्रम छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Heute',
          options: ['lerne ich', 'ich lerne'],
          circled: 'lerne ich',
          after: 'Deutsch.',
        },
        slashItems: [
          { id: '006-s1', before: 'Am Montag', options: ['wir haben', 'haben wir'], correct: 'haben wir', after: 'einen Test.' },
          { id: '006-s2', before: 'In Berlin', options: ['wohnt Lakshmi', 'Lakshmi wohnt'], correct: 'wohnt Lakshmi', after: 'seit Mai.' },
          { id: '006-s3', before: 'Morgens', options: ['Jonas trinkt', 'trinkt Jonas'], correct: 'trinkt Jonas', after: 'immer Kaffee.' },
          { id: '006-s4', before: 'Ich habe Zeit, aber morgen', options: ['ich arbeite', 'arbeite ich'], correct: 'arbeite ich', after: 'lange.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Start with time or place', ne: 'समय वा ठाउँबाट वाक्य सुरु गर्नुहोस्' },
        instruction: { en: 'Start with the given time or place in slot 1 and keep the verb right behind it in slot 2.', ne: 'ठाउँ १ मा दिएको समय वा ठाउँपछि तुरुन्तै ठाउँ २ मा भर्ब राखेर वाक्य पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Heute',
          cue: 'ich / koche / Suppe',
          answer: 'koche ich Suppe',
          after: '.',
        },
        transformItems: [
          {
            id: '006-t1',
            before: 'Morgen',
            cue: 'wir / fahren / nach Bonn',
            accepted: ['fahren wir nach Bonn'],
            displayAnswer: 'fahren wir nach Bonn',
            after: '.',
          },
          {
            id: '006-t2',
            before: 'Am Abend',
            cue: 'Lena / liest / ein Buch',
            accepted: ['liest Lena ein Buch'],
            displayAnswer: 'liest Lena ein Buch',
            after: '.',
          },
          {
            id: '006-t3',
            before: 'In München',
            cue: 'Tobias / arbeitet / im Büro',
            accepted: ['arbeitet Tobias im Büro', 'arbeitet Tobias im Buero', 'arbeitet Tobias in dem Büro', 'arbeitet Tobias in dem Buero'],
            displayAnswer: 'arbeitet Tobias im Büro',
            after: '.',
          },
          {
            id: '006-t4',
            before: 'Am Wochenende',
            cue: 'ich / schlafe / lange',
            accepted: ['schlafe ich lange'],
            displayAnswer: 'schlafe ich lange',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Continue after und / aber', ne: 'und / aber पछि वाक्य पूरा गर्नुहोस्' },
        instruction: { en: 'Keep the verb in slot 2 right after the link word and slot 1.', ne: 'und वा aber पछि पनि भर्ब दोस्रो ठाउँमै राखेर लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich bin müde, aber',
          cue: 'heute / ich / lerne',
          answer: 'heute lerne ich',
          after: 'noch.',
        },
        transformItems: [
          {
            id: '006-t5',
            before: 'Ich komme aus Nepal, und',
            cue: 'jetzt / ich / wohne',
            accepted: ['jetzt wohne ich', 'ich wohne jetzt'],
            displayAnswer: 'jetzt wohne ich',
            after: 'in Berlin.',
          },
          {
            id: '006-t6',
            before: 'Ben hat Hunger, und',
            cue: 'gleich / er / kocht',
            accepted: ['gleich kocht er', 'er kocht gleich'],
            displayAnswer: 'gleich kocht er',
            after: 'Pasta.',
          },
          {
            id: '006-t7',
            before: 'Mia mag Kaffee, aber',
            cue: 'abends / sie / trinkt',
            accepted: ['abends trinkt sie', 'sie trinkt abends'],
            displayAnswer: 'abends trinkt sie',
            after: 'Tee.',
          },
          {
            id: '006-t8',
            before: 'Wir gehen ins Kino, oder',
            cue: 'wir / bleiben',
            accepted: ['wir bleiben'],
            displayAnswer: 'wir bleiben',
            after: 'zu Hause.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '006-own',
      cue: {
        en: 'Start a short German sentence with Heute, Morgen, or Am Wochenende — keeping the verb right in slot 2!',
        ne: 'Heute, Morgen वा Am Wochenende बाट वाक्य सुरु गरेर भर्ब ठीक दोस्रो ठाउँमा राखेर लेख्नुहोस्।',
      },
      example: 'Heute lerne ich mit Jonas Deutsch.',
      placeholder: {
        en: 'e.g. Heute lerne ich ... / Am Wochenende fahre ich ...',
        ne: 'जस्तै: Heute lerne ich ... / Am Wochenende fahre ich ...',
      },
      checkRule: {
        groups: [
          ['^(?:heute(?:\\s+(?:morgen|vormittag|mittag|nachmittag|abend|nacht))?|morgen(?:\\s+(?:früh|frueh|vormittag|mittag|nachmittag|abend))?|übermorgen|uebermorgen|morgens|mittags|nachmittags|abends|nachts|montags|dienstags|mittwochs|donnerstags|freitags|samstags|sonntags|jeden\\s+\\S+|manchmal|oft|meistens|immer|draußen|draussen|am\\s+\\S+|im\\s+\\S+|in\\s+(?:(?:der|dem|meiner|meinem)\\s+)?\\S+|zu\\s+hause|hier|dort|jetzt|dann)\\s+(?!ich\\b|du\\b|er\\b|sie\\b|es\\b|wir\\b|ihr\\b)[a-zäöüß]+\\s+(?:ich|du|er|sie|es|wir|ihr|mein|meine|der|die|das|ein|eine|jonas|lena|tobias|lakshmi|mia|ben|lukas|hannah)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Start with a time/place word like Heute or Morgen, then put the verb right before the subject (e.g. Heute lerne ich...).',
          ne: 'Heute वा Morgen बाट सुरु गर्नुहोस्, अनि भर्बलाई कर्ताभन्दा अगाडि दोस्रो ठाउँमा राख्नुहोस् (जस्तै: Heute lerne ich...)।',
        },
        success: {
          en: 'Golden rule nailed! Verb in slot 2 sounds instantly German.',
          ne: 'गोल्डेन नियम मिल्यो! भर्ब दोस्रो ठाउँमा राख्दा वाक्य तुरुन्तै असली जर्मन सुनिन्छ।',
        },
      },
    },
  },

  // ===========================================================================
  // CHAPTER 007 — W-Fragen (Wer, Was, Wo, Woher, Wohin, Wann, Wie, Warum)
  // ===========================================================================
  {
    id: '007',
    number: 7,
    sectionId: 1,
    stage: 1,
    cefr: 'A1',
    deTitle: 'W-Fragen (Wer, Was, Wo, Woher, Wohin, Wann, Wie, Warum)',
    enTitle: 'Open questions with W-words',
    neTitle: 'W-शब्दबाट सोधिने खुल्ला प्रश्न (Wo, Wann, Wie...)',
    enSubtitle: 'Put the W-word in slot 1, the verb in slot 2, and separate wo / woher / wohin cleanly.',
    neSubtitle: 'W-शब्द पहिलो ठाउँमा र भर्ब दोस्रो ठाउँमा राखेर स्पष्ट प्रश्न सोध्नुहोस्।',
    patternPreview: 'Wo wohnst du? · Woher kommen Sie? · Wohin fährst du?',
    sourceRef: 'A-Grammatik §6.1.1, §3.5, §7.1',
    thumbScene: 'pardon-lean-in',
    searchTerms:
      '007 7 a1 w-fragen (wer, was, wo, woher, wohin, wann, wie, warum) open questions with w-words w-शब्दबाट सोधिने खुल्ला प्रश्न (wo, wann, wie...) put the w-word in slot 1, the verb in slot 2, and separate wo / woher / wohin cleanly. w-शब्द पहिलो ठाउँमा र भर्ब दोस्रो ठाउँमा राखेर स्पष्ट प्रश्न सोध्नुहोस्। wo wohnst du? · woher kommen sie? · wohin fährst du? a-grammatik §6.1.1, §3.5, §7.1',
    colorKey: {
      aLabel: { en: 'Question word in Slot 1', ne: 'ठाउँ १ मा प्रश्न शब्द' },
      bLabel: { en: 'Verb right behind in Slot 2', ne: 'ठाउँ २ मा तुरुन्तै भर्ब' },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'W-Wort (Slot 1) + Verb (Slot 2)',
          en: 'Put the W-word first and the verb right behind it',
          ne: 'W-शब्द पहिलो ठाउँमा, भर्ब तुरुन्तै दोस्रो ठाउँमा',
        },
        explain: {
          en: 'Open German questions start with a W-word in slot 1, followed immediately by the verb in slot 2 — with zero "do/does" helper.',
          ne: 'जर्मनमा खुल्ला प्रश्न सोध्दा W-शब्द ठाउँ १ मा र तुरुन्तै मुख्य भर्ब ठाउँ २ मा राखिन्छ — अङ्ग्रेजीको "do/does" जस्तो अतिरिक्त शब्द चाहिँदैन।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Was',
                tone: 'a',
                arrow: { en: 'slot 1: W-word', ne: 'ठाउँ १: प्रश्न शब्द' },
                align: 'right',
                pos: 'top',
              },
              { text: ' ' },
              {
                text: 'machst',
                tone: 'b',
                arrow: { en: 'slot 2: verb', ne: 'ठाउँ २: सिधै भर्ब' },
                align: 'left',
              },
              { text: ' du am Wochenende?' },
            ],
            gloss: {
              en: 'What are you doing on the weekend?',
              ne: 'तिमी विकएन्डमा के गर्दै छौ?',
            },
          },
          {
            parts: [
              {
                text: 'Wann',
                tone: 'a',
                arrow: { en: 'when?', ne: 'कहिले?' },
                align: 'right',
                pos: 'top',
              },
              { text: ' ' },
              {
                text: 'beginnt',
                tone: 'b',
                arrow: { en: 'verb right behind', ne: 'तुरुन्तै भर्ब' },
                align: 'left',
              },
              { text: ' der Deutschkurs?' },
            ],
            gloss: {
              en: 'When does the German course start?',
              ne: 'जर्मन क्लास कहिले सुरु हुन्छ?',
            },
          },
        ],
        scene: 'pardon-lean-in',
        sceneTone: 'a',
        build: {
          caption: { en: 'Everyday W-question words', ne: 'दैनिक चल्ने W-प्रश्न शब्दहरू' },
          headers: [
            { label: { en: 'W-word (Slot 1)', ne: 'W-शब्द (ठाउँ १)' }, tone: 'a' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Verb (Slot 2) + Rest', ne: 'भर्ब (ठाउँ २) + बाँकी' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Wer', tone: 'a' }, { text: 'who?' }, { text: 'ist das?', tone: 'b' }],
            [{ text: 'Was', tone: 'a' }, { text: 'what?' }, { text: 'kochst du heute?', tone: 'b' }],
            [{ text: 'Wann', tone: 'a' }, { text: 'when?' }, { text: 'kommt der Zug?', tone: 'b' }],
            [{ text: 'Warum', tone: 'a' }, { text: 'why?' }, { text: 'lernst du Deutsch?', tone: 'b' }],
            [{ text: 'Wie', tone: 'a' }, { text: 'how?' }, { text: 'geht es dir?', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali bridge: Nepali keeps the question word in the middle (तिमी के गर्छौ?), while German pulls the W-word to slot 1 with the verb hugging right behind it. Say "Was machst du?", never "Was du machst?" or "Was tust du machen?".',
          ne: 'नेपाली र जर्मनको फरक: नेपालीमा प्रश्न शब्द बीचमा आउँछ (तिमी के गर्छौ?), तर जर्मनमा W-शब्द सुरुमा र भर्ब ठीक पछाडि आउँछ। "Was machst du?" भन्नुहोस्, "Was du machst?" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Wer', tone: 'a' }, { text: ' ' }, { text: 'hilft', tone: 'b' }, { text: ' uns morgen beim Umzug?' }],
            gloss: { en: 'Who is helping us move tomorrow?', ne: 'भोलि कोठा सार्न हामीलाई कसले मद्दत गर्छ?' },
          },
          {
            parts: [{ text: 'Warum', tone: 'a' }, { text: ' ' }, { text: 'bleibt', tone: 'b' }, { text: ' Jonas heute zu Hause?' }],
            gloss: { en: 'Why is Jonas staying home today?', ne: 'जोनस आज किन घरमै बस्दै छ?' },
          },
          {
            parts: [{ text: 'Wie', tone: 'a' }, { text: ' ' }, { text: 'findest', tone: 'b' }, { text: ' du deine neue Wohnung?' }],
            gloss: { en: 'How do you like your new apartment?', ne: 'तिमीलाई आफ्नो नयाँ फ्ल्याट कस्तो लाग्यो?' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wer', tone: 'a' }, { text: ' ' }, { text: 'kommt', tone: 'b' }, { text: ' heute alles zum Lernen?' }],
            gloss: { en: 'Who all is coming to study today?', ne: 'आज पढ्न को-को आउँदै छन्?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Lena, Tobias und Mia.' }],
            gloss: { en: 'Lena, Tobias, and Mia.', ne: 'लेना, तोबियास र मिया।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Super! ' }, { text: 'Wann', tone: 'a' }, { text: ' ' }, { text: 'fangen', tone: 'b' }, { text: ' wir an?' }],
            gloss: { en: 'Great! When do we start?', ne: 'गजब! हामी कहिले सुरु गर्छौँ?' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Wo? · Woher? · Wohin?',
          en: 'Keep the three "where" words crystal clear',
          ne: 'तीनवटा "कहाँ" शब्द: Wo, Woher र Wohin',
        },
        explain: {
          en: 'German splits "where" into three crisp words: Wo (at a place), Woher (coming from), and Wohin (going to).',
          ne: 'जर्मनले "कहाँ" लाई तीन स्पष्ट शब्दमा बाँड्छ: Wo (कहाँ छ/बस्छ), Woher (कहाँबाट आउँछ) र Wohin (कता जाँदै छ)।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Wo',
                tone: 'a',
                arrow: { en: 'at a place', ne: 'कहाँ (बस्ने ठाउँ)' },
                align: 'right',
                pos: 'top',
              },
              { text: ' ' },
              {
                text: 'wohnst',
                tone: 'b',
                arrow: { en: 'verb slot 2', ne: 'भर्ब ठाउँ २' },
                align: 'left',
              },
              { text: ' du? — In Bonn.' },
            ],
            gloss: {
              en: 'Where do you live? — In Bonn.',
              ne: 'तिमी कहाँ बस्छौ? — बोनमा।',
            },
          },
          {
            parts: [
              {
                text: 'Woher',
                tone: 'a',
                arrow: { en: 'from where?', ne: 'कहाँबाट?' },
                align: 'right',
                pos: 'top',
              },
              { text: ' ' },
              { text: 'kommst', tone: 'b' },
              { text: ' du, und ' },
              {
                text: 'wohin',
                tone: 'a',
                arrow: { en: 'going where?', ne: 'कता जाँदै?' },
                align: 'left',
              },
              { text: ' ' },
              { text: 'fährst', tone: 'b' },
              { text: ' du?' },
            ],
            gloss: {
              en: 'Where are you from, and where are you heading?',
              ne: 'तिमी कहाँबाट हौ, अनि कता जाँदै छौ?',
            },
          },
        ],
        scene: 'directions-map',
        sceneTone: 'b',
        build: {
          caption: { en: 'Three "where" words at a glance', ne: 'तीनवटा "कहाँ" शब्द एकै नजरमा' },
          headers: [
            { label: { en: 'Word', ne: 'शब्द' }, tone: 'a' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Question & Answer', ne: 'प्रश्न र उत्तर' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Wo?', tone: 'a' }, { text: 'where (staying / at)' }, { text: 'Wo bist du? — Im Café.', tone: 'b' }],
            [{ text: 'Woher?', tone: 'a' }, { text: 'where from (origin)' }, { text: 'Woher kommen Sie? — Aus Nepal.', tone: 'b' }],
            [{ text: 'Wohin?', tone: 'a' }, { text: 'where to (direction)' }, { text: 'Wohin gehst du? — Ins Kino.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Don’t use plain "Wo?" when there is movement! Ask "Wohin fährst du?" for a destination (never "Wo fährst du?") and "Woher kommst du?" for origin (never "Wo kommst du?").',
          ne: 'हिँडडुल वा यात्रा सोध्दा सादा "Wo?" नलगाउनुहोस्! जाने ठाउँ सोध्न "Wohin fährst du?" भन्नुहोस् ("Wo fährst du?" नभन्नुहोस्), अनि कहाँबाट आएको सोध्न "Woher kommst du?" भन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Wo', tone: 'a' }, { text: ' ' }, { text: 'ist', tone: 'b' }, { text: ' bitte der Bahnhof?' }],
            gloss: { en: 'Where is the train station, please?', ne: 'कृपया ट्रेन स्टेसन कहाँ छ?' },
          },
          {
            parts: [{ text: 'Woher', tone: 'a' }, { text: ' ' }, { text: 'kennst', tone: 'b' }, { text: ' du Hannah?' }],
            gloss: { en: 'Where do you know Hannah from?', ne: 'तिमीले हन्नालाई कहाँबाट चिनेकी हौ?' },
          },
          {
            parts: [{ text: 'Wohin', tone: 'a' }, { text: ' ' }, { text: 'reist', tone: 'b' }, { text: ' ihr im August?' }],
            gloss: { en: 'Where are you guys traveling to in August?', ne: 'तिमीहरू अगस्टमा कता घुम्न जाँदै छौ?' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hi Ben! ' }, { text: 'Wohin', tone: 'a' }, { text: ' ' }, { text: 'gehst', tone: 'b' }, { text: ' du so schnell?' }],
            gloss: { en: 'Hi Ben! Where are you heading so fast?', ne: 'हाई बेन! तिमी यति हतारमा कता जाँदै छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Zum Bahnhof! Meine Schwester kommt aus Hamburg.' }],
            gloss: { en: 'To the station! My sister is coming from Hamburg.', ne: 'स्टेसनतिर! मेरी बहिनी हाम्बुर्गबाट आउँदै छे।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Schön! Und ' }, { text: 'wo', tone: 'a' }, { text: ' ' }, { text: 'esst', tone: 'b' }, { text: ' ihr heute Abend?' }],
            gloss: { en: 'Nice! And where are you eating tonight?', ne: 'राम्रो! अनि तिमीहरू आज बेलुका कहाँ खान्छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Bei mir zu Hause — ich koche!' }],
            gloss: { en: 'At my place — I am cooking!', ne: 'मेरो घरमै — म पकाउँछु!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Wie alt? · Wie viel? · Wie lange? · Wie spät?',
          en: 'Everyday Wie + word combinations',
          ne: 'Wie सँग जोडिने दैनिक प्रश्नहरू',
        },
        explain: {
          en: 'Pair Wie with a short helper word to ask about age, price, duration, frequency, or time — the whole pair stays together in slot 1.',
          ne: 'उमेर, मूल्य, अवधि, कति पटक वा घडीको समय सोध्न Wie सँग अर्को शब्द जोडिन्छ — र त्यो पूरै जोडी एउटै समूह बनेर ठाउँ १ मा बस्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Wie viel',
                tone: 'a',
                arrow: { en: 'how much (1 chunk)', ne: 'कति (एकै समूह)' },
                align: 'right',
                pos: 'top',
              },
              { text: ' ' },
              {
                text: 'kostet',
                tone: 'b',
                arrow: { en: 'verb stays slot 2', ne: 'भर्ब ठाउँ २ मै' },
                align: 'left',
              },
              { text: ' der Cappuccino?' },
            ],
            gloss: {
              en: 'How much does the cappuccino cost?',
              ne: 'क्यापुचिनोको कति पर्छ?',
            },
          },
          {
            parts: [
              {
                text: 'Wie lange',
                tone: 'a',
                arrow: { en: 'how long?', ne: 'कति समय?' },
                align: 'right',
                pos: 'top',
              },
              { text: ' ' },
              {
                text: 'bleibst',
                tone: 'b',
                arrow: { en: 'slot 2', ne: 'ठाउँ २' },
                align: 'left',
              },
              { text: ' du in Deutschland?' },
            ],
            gloss: {
              en: 'How long are you staying in Germany?',
              ne: 'तिमी जर्मनीमा कति समय बस्छौ?',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'a',
        build: {
          caption: { en: 'Five high-frequency Wie combos', ne: 'पाँचवटा धेरै चल्ने Wie जोडी' },
          headers: [
            { label: { en: 'Combo (Slot 1)', ne: 'जोडी (ठाउँ १)' }, tone: 'a' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Everyday question', ne: 'दैनिक प्रश्न' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Wie alt', tone: 'a' }, { text: 'how old?' }, { text: 'Wie alt bist du?', tone: 'b' }],
            [{ text: 'Wie viel / Wie viele', tone: 'a' }, { text: 'how much / how many?' }, { text: 'Wie viel kostet das? / Wie viele Bücher?', tone: 'b' }],
            [{ text: 'Wie lange', tone: 'a' }, { text: 'how long?' }, { text: 'Wie lange dauert der Film?', tone: 'b' }],
            [{ text: 'Wie oft', tone: 'a' }, { text: 'how often?' }, { text: 'Wie oft machst du Sport?', tone: 'b' }],
            [{ text: 'Wie spät', tone: 'a' }, { text: 'what time?' }, { text: 'Wie spät ist es?', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Use "Wie viel" for amounts or money ("Wie viel kostet das?"), and "Wie viele" + plural noun for countable things ("Wie viele Geschwister hast du?", not "Wie viel Geschwister").',
          ne: 'रकम वा नगनिने कुरामा "Wie viel" ("Wie viel kostet das?") र गन्न मिल्ने बहुवचनमा "Wie viele" ("Wie viele Geschwister hast du?") प्रयोग गर्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Wie oft', tone: 'a' }, { text: ' ' }, { text: 'sprichst', tone: 'b' }, { text: ' du mit deiner Familie in Nepal?' }],
            gloss: { en: 'How often do you talk to your family in Nepal?', ne: 'तिमी नेपालमा परिवारसँग कति पटक कुरा गर्छौ?' },
          },
          {
            parts: [{ text: 'Wie spät', tone: 'a' }, { text: ' ' }, { text: 'ist', tone: 'b' }, { text: ' es jetzt?' }],
            gloss: { en: 'What time is it right now?', ne: 'अहिले कति बज्यो?' },
          },
          {
            parts: [{ text: 'Wie viele Stunden', tone: 'a' }, { text: ' ' }, { text: 'lernst', tone: 'b' }, { text: ' du pro Woche?' }],
            gloss: { en: 'How many hours do you study per week?', ne: 'तिमी हप्तामा कति घण्टा पढ्छौ?' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Entschuldigung, ' }, { text: 'wie viel', tone: 'a' }, { text: ' ' }, { text: 'kostet', tone: 'b' }, { text: ' ein Tagesticket?' }],
            gloss: { en: 'Excuse me, how much does a day ticket cost?', ne: 'माफ गर्नुहोला, डे-टिकटको कति पर्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Das Tagesticket kostet acht Euro achtzig.' }],
            gloss: { en: 'The day ticket costs eight euros eighty.', ne: 'डे-टिकटको आठ युरो असी सेन्ट पर्छ।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Danke! Und ' }, { text: 'wie lange', tone: 'a' }, { text: ' ' }, { text: 'fährt', tone: 'b' }, { text: ' die Bahn zum Zentrum?' }],
            gloss: { en: 'Thanks! And how long does the tram take to the center?', ne: 'धन्यवाद! अनि सेन्टरसम्म ट्रेन पुग्न कति समय लाग्छ?' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Put the W-word in slot 1 and the matching verb straight in slot 2 with no "do" helper (Was machst du heute?).',
        'Separate the three "where" words cleanly: Wo for location, Woher for origin, Wohin for direction (Woher kommen Sie? Wohin fährst du?).',
        'Keep Wie combos together as one chunk in slot 1 right before the verb (Wie viel kostet der Kaffee?).',
      ],
      ne: [
        'W-प्रश्नमा प्रश्न शब्द ठाउँ १ र भर्ब तुरुन्तै ठाउँ २ मा राख्नुहोस् (Was machst du heute?)।',
        'तीनवटा "कहाँ" स्पष्ट छुट्याउनुहोस्: ठाउँमा Wo, कहाँबाटमा Woher र कतामा Wohin (Woher kommen Sie? Wohin fährst du?)।',
        'Wie सँग जोडिने Wie viel, Wie lange, Wie alt जस्ता जोडी सँगै ठाउँ १ मा बस्छन् (Wie viel kostet der Kaffee?)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right W-word', ne: 'सही W-शब्द छान्नुहोस्' },
        instruction: { en: 'Match the question word to the answer.', ne: 'उत्तर हेरेर मिल्ने प्रश्न शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Wer', 'Was', 'Wann'],
          circled: 'Wann',
          after: 'beginnt der Kurs? — Um neun Uhr.',
        },
        slashItems: [
          { id: '007-s1', before: '', options: ['Wer', 'Was', 'Wann'], correct: 'Wer', after: 'ist die Lehrerin? — Frau Weber.' },
          { id: '007-s2', before: '', options: ['Warum', 'Wer', 'Wie'], correct: 'Warum', after: 'lernst du Deutsch? — Ich studiere bald in München.' },
          { id: '007-s3', before: '', options: ['Wann', 'Was', 'Wer'], correct: 'Was', after: 'trinkst du gern? — Grünen Tee.' },
          { id: '007-s4', before: '', options: ['Wie', 'Wer', 'Warum'], correct: 'Wie', after: 'geht es dir? — Sehr gut, danke!' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Wo, Woher, or Wohin?', ne: 'Wo, Woher कि Wohin?' },
        instruction: { en: 'Choose location (Wo), origin (Woher), or direction (Wohin).', ne: 'ठाउँ (Wo), कहाँबाट (Woher) वा कता (Wohin) छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Wo', 'Woher', 'Wohin'],
          circled: 'Woher',
          after: 'kommen Sie? — Aus Nepal.',
        },
        slashItems: [
          { id: '007-s5', before: '', options: ['Wo', 'Woher', 'Wohin'], correct: 'Wo', after: 'arbeitet Tobias? — In einer Apotheke.' },
          { id: '007-s6', before: '', options: ['Wo', 'Woher', 'Wohin'], correct: 'Wohin', after: 'fährst du im Urlaub? — Nach Italien.' },
          { id: '007-s7', before: '', options: ['Wo', 'Woher', 'Wohin'], correct: 'Woher', after: 'kommst du? — Aus Kathmandu.' },
          { id: '007-s8', before: '', options: ['Wo', 'Woher', 'Wohin'], correct: 'Wohin', after: 'geht ihr jetzt? — Ins Café.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build Wie + verb questions', ne: 'Wie जोडी प्रश्न बनाउनुहोस्' },
        instruction: { en: 'Write the Wie combo plus the matching verb in slot 2.', ne: 'Wie जोडी र ठाउँ २ मा मिल्ने भर्ब लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'wie alt / sein / du',
          answer: 'Wie alt bist du',
          after: '?',
        },
        transformItems: [
          { id: '007-t1', before: '', cue: 'wie viel / kosten', accepted: ['Wie viel kostet'], displayAnswer: 'Wie viel kostet', after: 'die Suppe?' },
          { id: '007-t2', before: '', cue: 'wie lange / dauern', accepted: ['Wie lange dauert'], displayAnswer: 'Wie lange dauert', after: 'der Film?' },
          { id: '007-t3', before: '', cue: 'wie spät / sein / es', accepted: ['Wie spät ist es', 'Wie spaet ist es'], displayAnswer: 'Wie spät ist es', after: '?' },
          { id: '007-t4', before: '', cue: 'wie oft / spielen / ihr', accepted: ['Wie oft spielt ihr'], displayAnswer: 'Wie oft spielt ihr', after: 'Tennis?' },
        ],
      },
    ],
    yourTurn: {
      id: '007-own',
      cue: {
        en: 'Write one open German question starting with Wo, Woher, Wohin, Wann, Was, or Wie.',
        ne: 'Wo, Woher, Wohin, Wann, Was वा Wie बाट सुरु हुने एउटा जर्मन प्रश्न लेख्नुहोस्।',
      },
      example: 'Wohin fährst du am Wochenende?',
      placeholder: {
        en: 'e.g. Wo wohnst du? / Wie lange lernst du ...?',
        ne: 'जस्तै: Wo wohnst du? / Wie lange lernst du ...?',
      },
      checkRule: {
        groups: [
          ['^(?:wer\\s+[a-zäöüß]+|(?:was|wo|woher|wohin|wann|warum)\\s+(?!ich\\b|du\\b|er\\b|sie\\b|es\\b|wir\\b|ihr\\b)[a-zäöüß]+|wie\\s+(?:(?:alt|viel|viele|lange|oft|spät|spaet)(?:\\s+[a-zäöüß]+)?\\s+)?(?!ich\\b|du\\b|er\\b|sie\\b|es\\b|wir\\b|ihr\\b)[a-zäöüß]+)'],
          ['\\b(?:ich|du|er|sie|es|wir|ihr|dir|ihnen|der|die|das|ein|eine|ist|sind|bist|seid|bin|hast|hat|haben|habt|wohnst|wohnt|wohnen|kommst|kommt|kommen|fährst|fährt|faehrst|faehrt|fahren|fahrt|gehst|geht|gehen|machst|macht|machen|lernst|lernt|lernen|arbeitest|arbeitet|arbeiten|kostet|kosten|dauert|dauern|beginnt|startet|heißt|heisst|heißen|heissen|sprichst|spricht|sprechen|trinkst|trinkt|trinken|isst|esst|essen|kochst|kocht|kochen|bleibst|bleibt|bleiben|spielst|spielt|spielen|kennst|kennt|kennen|findest|findet|finden|hilft|helfen|liest|lesen|siehst|sieht|sehen|schläfst|schläft|schlaefst|schlaeft|schlafen|reist|reisen|sitzt|sitzen|wartet|warten)\\b'],
          ['\\?\\s*$'],
        ],
        minWords: 3,
        hint: {
          en: 'Start with a W-word (Wo, Woher, Wohin, Was, Wann, Wie...), put the verb second, and end with "?".',
          ne: 'कुनै W-शब्दबाट सुरु गर्नुहोस्, दोस्रो ठाउँमा भर्ब राख्नुहोस्, र अन्त्यमा "?" दिनुहोस्।',
        },
        success: {
          en: 'Crisp W-question! Say it aloud with a falling-friendly tone.',
          ne: 'एकदम स्पष्ट W-प्रश्न! एकचोटि मुखले पनि सोधेर अभ्यास गर्नुहोस्।',
        },
      },
    },
  },

  // ===========================================================================
  // CHAPTER 008 — Ja/Nein-Fragen & Doch!
  // ===========================================================================
  {
    id: '008',
    number: 8,
    sectionId: 1,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Ja/Nein-Fragen & Doch!',
    enTitle: 'Yes/No questions & the magic word Doch!',
    neTitle: 'हो/होइन प्रश्न र जादुई शब्द Doch!',
    enSubtitle: "Move the verb to slot 1 for yes/no questions, and use Doch! to flip a 'not/no' question back to yes.",
    neSubtitle: "हो/होइन सोध्न भर्ब सुरुमा राख्नुहोस्, र नेगेटिभ प्रश्नमा 'हो त!' भन्न Doch प्रयोग गर्नुहोस्।",
    patternPreview: 'Kommst du mit? · Hast du keinen Hunger? -> Doch!',
    sourceRef: 'A-Grammatik §7.1, §7.3.3',
    thumbScene: 'choice-coffee-tea',
    searchTerms:
      "008 8 a1 ja/nein-fragen & doch! yes/no questions & the magic word doch! हो/होइन प्रश्न र जादुई शब्द doch! move the verb to slot 1 for yes/no questions, and use doch! to flip a 'not/no' question back to yes. हो/होइन सोध्न भर्ब सुरुमा राख्नुहोस्, र नेगेटिभ प्रश्नमा 'हो त!' भन्न doch प्रयोग गर्नुहोस्। kommst du mit? · hast du keinen hunger? -> doch! a-grammatik §7.1, §7.3.3",
    colorKey: {
      aLabel: { en: 'Question cue (Verb slot 1 / nicht, kein)', ne: 'प्रश्न संकेत (सुरुमै भर्ब / nicht, kein)' },
      bLabel: { en: 'Ja / Nein vs. Doch!', ne: 'Ja / Nein र Doch!' },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Verb an Position 1 = Ja/Nein-Frage',
          en: 'Start straight with the verb for a Yes/No question',
          ne: 'हो/होइन प्रश्नमा भर्ब सिधै पहिलो ठाउँमा आउँछ',
        },
        explain: {
          en: 'To turn any statement into a Yes/No question, simply slide the main verb to Position 1 — no "do/does" word needed.',
          ne: 'कुनै पनि सामान्य वाक्यलाई हो/होइन प्रश्न बनाउन मुख्य भर्बलाई सिधै पहिलो ठाउँमा सार्नुहोस् — "do/does" जस्तो अतिरिक्त शब्द चाहिँदैन।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Trinkst',
                tone: 'a',
                arrow: { en: 'verb in slot 1!', ne: 'भर्ब सुरुमै!' },
                align: 'right',
                pos: 'top',
              },
              { text: ' du gern Tee? — ' },
              {
                text: 'Ja',
                tone: 'b',
                arrow: { en: 'yes', ne: 'अँ / हो' },
                align: 'left',
              },
              { text: ', sehr gern!' },
            ],
            gloss: {
              en: 'Do you like drinking tea? — Yes, very much!',
              ne: 'तिमीलाई चिया खान मन पर्छ? — अँ, एकदम मन पर्छ!',
            },
          },
          {
            parts: [
              {
                text: 'Wohnen',
                tone: 'a',
                arrow: { en: 'verb first (no "do"!)', ne: 'सुरुमै भर्ब' },
                align: 'right',
              },
              { text: ' Sie schon lange in Berlin?' },
            ],
            gloss: {
              en: 'Have you lived in Berlin for a long time?',
              ne: 'के तपाईं बर्लिनमा धेरै समयदेखि बस्नुहुन्छ?',
            },
          },
        ],
        scene: 'choice-coffee-tea',
        sceneTone: 'a',
        build: {
          caption: { en: 'Statement -> Yes/No question', ne: 'सामान्य वाक्य -> हो/होइन प्रश्न' },
          headers: [
            { label: { en: 'Statement (Verb slot 2)', ne: 'वाक्य (भर्ब ठाउँ २)' } },
            { label: { en: 'Question (Verb slot 1)', ne: 'प्रश्न (भर्ब ठाउँ १)' }, tone: 'a' },
            { label: { en: 'Quick reply', ne: 'छोटो उत्तर' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Du kommst mit.' }, { text: 'Kommst du mit?', tone: 'a' }, { text: 'Ja, gern!', tone: 'b' }],
            [{ text: 'Ihr habt heute Zeit.' }, { text: 'Habt ihr heute Zeit?', tone: 'a' }, { text: 'Nein, leider nicht.', tone: 'b' }],
            [{ text: 'Jonas spricht Deutsch.' }, { text: 'Spricht Jonas Deutsch?', tone: 'a' }, { text: 'Ja, sehr gut.', tone: 'b' }],
            [{ text: 'Sie sind Frau Weber.' }, { text: 'Sind Sie Frau Weber?', tone: 'a' }, { text: 'Ja, genau.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Just swap slots 1 and 2! "Du lernst Deutsch." becomes "Lernst du Deutsch?" — and let your voice rise slightly at the end of a Yes/No question.',
          ne: 'ठाउँ १ र २ साट्ने मात्र हो! "Du lernst Deutsch." बाट सिधै "Lernst du Deutsch?" बन्छ — अनि बोल्दा अन्त्यमा स्वर अलि माथि उठाउनुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Kochst', tone: 'a' }, { text: ' du heute Abend für uns?' }],
            gloss: { en: 'Are you cooking for us tonight?', ne: 'के तिमी आज बेलुका हाम्रो लागि पकाउँछौ?' },
          },
          {
            parts: [{ text: 'Fahrt', tone: 'a' }, { text: ' ihr mit dem Zug nach München?' }],
            gloss: { en: 'Are you guys taking the train to Munich?', ne: 'के तिमीहरू ट्रेनमा म्युनिख जान्छौ?' },
          },
          {
            parts: [{ text: 'Ist', tone: 'a' }, { text: ' der Platz hier noch frei?' }],
            gloss: { en: 'Is this seat still free?', ne: 'के यो सिट अझै खाली छ?' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Entschuldigung, ' }, { text: 'ist', tone: 'a' }, { text: ' hier noch frei?' }],
            gloss: { en: 'Excuse me, is this seat still free?', ne: 'माफ गर्नुहोला, के यहाँ खाली छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja', tone: 'b' }, { text: ', bitte! Setzen Sie sich gern.' }],
            gloss: { en: 'Yes, please! Feel free to sit down.', ne: 'हजुर, बस्नुहोस् न!' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Danke! ' }, { text: 'Fährt', tone: 'a' }, { text: ' dieser Zug bis Bonn?' }],
            gloss: { en: 'Thanks! Does this train go all the way to Bonn?', ne: 'धन्यवाद! के यो ट्रेन बोनसम्म जान्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja', tone: 'b' }, { text: ', genau!' }],
            gloss: { en: 'Yes, exactly!', ne: 'अँ, ठ्याक्कै त्यही हो!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Ja, ... und Nein, ...',
          en: 'Answering normal questions with Ja or Nein',
          ne: 'सामान्य प्रश्नमा Ja वा Nein बाट उत्तर दिने',
        },
        explain: {
          en: 'For a normal (positive) question, answer with Ja for yes and Nein for no — and remember that Ja/Nein sit outside slot 1 before the comma.',
          ne: 'सामान्य (सकारात्मक) प्रश्नमा हो भन्न Ja र होइन भन्न Nein प्रयोग गर्नुहोस् — र Ja वा Nein पछि कमा आउँछ, त्यसैले त्यसपछिको वाक्यमा भर्ब ठाउँ २ मै बस्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Arbeitest',
                tone: 'a',
                arrow: { en: 'positive question', ne: 'सामान्य प्रश्न' },
                align: 'right',
                pos: 'top',
              },
              { text: ' du heute? — ' },
              {
                text: 'Nein',
                tone: 'b',
                arrow: { en: 'Position 0 + comma', ne: 'ठाउँ ० + कमा' },
                align: 'left',
              },
              { text: ', heute habe ich frei.' },
            ],
            gloss: {
              en: 'Are you working today? — No, today I have off.',
              ne: 'के तिमी आज काम गर्छौ? — होइन, आज मेरो छुट्टी छ।',
            },
          },
        ],
        scene: 'listening-nod',
        sceneTone: 'b',
        memo: {
          en: 'After "Ja," or "Nein,", count slots fresh! Say "Nein, heute habe ich frei" (verb in slot 2), never "Nein, heute ich habe frei".',
          ne: '"Ja," वा "Nein," पछि वाक्यको ठाउँ १ र २ फेरि गन्नुहोस्! "Nein, heute habe ich frei" भन्नुहोस्, "Nein, heute ich habe frei" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Hast', tone: 'a' }, { text: ' du ein Fahrrad? — ' }, { text: 'Ja', tone: 'b' }, { text: ', ich fahre jeden Tag.' }],
            gloss: { en: 'Do you have a bike? — Yes, I ride every day.', ne: 'तिमीसँग साइकल छ? — अँ, म दिनहुँ चलाउँछु।' },
          },
          {
            parts: [{ text: 'Spielst', tone: 'a' }, { text: ' du Gitarre? — ' }, { text: 'Nein', tone: 'b' }, { text: ', ich spiele Klavier.' }],
            gloss: { en: 'Do you play guitar? — No, I play piano.', ne: 'तिमी गिटार बजाउँछौ? — होइन, म पियानो बजाउँछु।' },
          },
          {
            parts: [{ text: 'Seid', tone: 'a' }, { text: ' ihr müde? — ' }, { text: 'Ja', tone: 'b' }, { text: ', ein bisschen!' }],
            gloss: { en: 'Are you guys tired? — Yes, a little!', ne: 'तिमीहरू थाकेका छौ? — अँ, अलिअलि!' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast', tone: 'a' }, { text: ' du am Freitag Zeit fürs Kino?' }],
            gloss: { en: 'Do you have time for the cinema on Friday?', ne: 'तिमीलाई शुक्रबार फिल्म हेर्ने फुर्सद छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Nein', tone: 'b' }, { text: ', am Freitag arbeite ich bis acht. Aber am Samstag habe ich Zeit!' }],
            gloss: { en: 'No, on Friday I work until eight. But on Saturday I have time!', ne: 'होइन, शुक्रबार म आठ बजेसम्म काम गर्छु। तर शनिबार फुर्सद छ!' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Passt', tone: 'a' }, { text: ' dir Samstagabend um sieben?' }],
            gloss: { en: 'Does Saturday evening at seven work for you?', ne: 'शनिबार बेलुका सात बजे मिल्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja', tone: 'b' }, { text: ', perfekt!' }],
            gloss: { en: 'Yes, perfect!', ne: 'अँ, एकदम मिल्छ!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Negative Frage -> Doch! (oder Nein)',
          en: 'Use Doch! to flip a negative question back to YES',
          ne: 'नेगेटिभ प्रश्नमा "हो त!" भन्न जादुई शब्द Doch!',
        },
        explain: {
          en: 'When someone asks a question with nicht or kein and your real answer is YES, use Doch! instead of Ja.',
          ne: 'कसैले nicht वा kein राखेर नेगेटिभ प्रश्न सोधेको बेला यदि तपाईंको वास्तविक उत्तर "हो / गर्छु / छ" हो भने Ja होइन, Doch! भन्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Hast du ' },
              {
                text: 'keinen',
                tone: 'a',
                arrow: { en: 'negative question', ne: 'नेगेटिभ प्रश्न' },
                align: 'right',
                pos: 'top',
              },
              { text: ' Hunger? — ' },
              {
                text: 'Doch!',
                tone: 'b',
                arrow: { en: 'yes I DO!', ne: 'लागेको छ नि!' },
                align: 'left',
              },
              { text: ' Ich habe großen Hunger.' },
            ],
            gloss: {
              en: 'Aren’t you hungry? — Yes I am! I am really hungry.',
              ne: 'तिमीलाई भोक लागेको छैन? — लागेको छ नि! मलाई एकदम भोक लागेको छ।',
            },
          },
          {
            parts: [
              { text: 'Kommst du ' },
              {
                text: 'nicht',
                tone: 'a',
                arrow: { en: '"not" in question', ne: 'प्रश्नमा nicht' },
                align: 'right',
                pos: 'top',
              },
              { text: ' mit? — ' },
              {
                text: 'Doch',
                tone: 'b',
                arrow: { en: 'actually YES!', ne: 'होइन, जान्छु नि!' },
                align: 'left',
              },
              { text: ', ich komme mit!' },
            ],
            gloss: {
              en: 'Aren’t you coming along? — Yes I am, I am coming!',
              ne: 'तिमी सँगै आउँदैनौ? — आउँछु नि, म आउँछु!',
            },
          },
        ],
        scene: 'opinion-table-chat',
        sceneTone: 'b',
        build: {
          caption: { en: 'Ja vs. Doch! vs. Nein', ne: 'Ja, Doch! र Nein कहिले भन्ने' },
          headers: [
            { label: { en: 'Question', ne: 'प्रश्न' } },
            { label: { en: 'Answer = YES', ne: 'उत्तर = हो / गर्छु' }, tone: 'b' },
            { label: { en: 'Answer = NO', ne: 'उत्तर = होइन / गर्दिनँ' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Kommst du mit? (positive)' }, { text: 'Ja, ich komme mit.', tone: 'b' }, { text: 'Nein, ich komme nicht mit.', tone: 'b' }],
            [{ text: 'Kommst du nicht mit? (negative)' }, { text: 'Doch, ich komme mit!', tone: 'b' }, { text: 'Nein, ich komme nicht mit.', tone: 'b' }],
            [{ text: 'Hast du kein Fahrrad? (negative)' }, { text: 'Doch, ich habe ein Fahrrad!', tone: 'b' }, { text: 'Nein, ich habe kein Fahrrad.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali superpower upgrade: In Nepali, replying "अँ" or "होइन" to "तिमी जाँदैनौ?" often causes confusion. German removes ALL doubt with Doch! (= "Yes, actually I am!"). To contradict a negative question, say "Doch!", never "Ja!".',
          ne: 'नेपाली बोल्नेलाई गजबको सुविधा: नेपालीमा "तिमी जाँदैनौ?" भन्दा "अँ" वा "होइन" भन्दा कहिलेकाहीँ झुक्किन्छ। जर्मनमा एउटै शब्द Doch! ले सबै शंका हटाउँछ — नेगेटिभ प्रश्नमा सकारात्मक उत्तर दिन "Doch!" भन्नुहोस्, "Ja!" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Trinkst du ' }, { text: 'keinen', tone: 'a' }, { text: ' Kaffee? — ' }, { text: 'Doch', tone: 'b' }, { text: ', morgens immer!' }],
            gloss: { en: 'Don’t you drink coffee? — Yes I do, every morning!', ne: 'तिमी कफी खाँदैनौ? — खान्छु नि, बिहान सधैँ!' },
          },
          {
            parts: [{ text: 'Wohnst du ' }, { text: 'nicht', tone: 'a' }, { text: ' in Köln? — ' }, { text: 'Nein', tone: 'b' }, { text: ', ich wohne in Bonn.' }],
            gloss: { en: 'Don’t you live in Cologne? — No, I live in Bonn.', ne: 'तिमी कोलोनमा बस्दैनौ? — होइन, म बोनमा बस्छु।' },
          },
          {
            parts: [{ text: 'Isst Lena ' }, { text: 'kein', tone: 'a' }, { text: ' Gemüse? — ' }, { text: 'Doch', tone: 'b' }, { text: ', sie liebt Gemüse!' }],
            gloss: { en: 'Doesn’t Lena eat vegetables? — Yes she does, she loves vegetables!', ne: 'लेना तरकारी खाँदिनन्? — खान्छिन् नि, उनलाई तरकारी एकदम मन पर्छ!' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du dein Handy ' }, { text: 'nicht', tone: 'a' }, { text: ' dabei?' }],
            gloss: { en: 'Don’t you have your phone with you?', ne: 'तिमीसँग मोबाइल छैन?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Doch', tone: 'b' }, { text: ', es ist in meiner Tasche!' }],
            gloss: { en: 'Yes I do, it is in my bag!', ne: 'छ नि, मेरो झोलामा छ!' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Und hast du ' }, { text: 'keine', tone: 'a' }, { text: ' Jacke mit? Es wird kalt!' }],
            gloss: { en: 'And don’t you have a jacket with you? It is getting cold!', ne: 'अनि ज्याकेट ल्याएका छैनौ? जाडो हुँदै छ है!' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Nein', tone: 'b' }, { text: ', die habe ich leider vergessen.' }],
            gloss: { en: 'No, I unfortunately forgot that.', ne: 'होइन, त्यो चाहिँ बिर्सिएँ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Start straight with the verb in Position 1 to form any Yes/No question (Trinkst du gern Tee?).',
        'Answer normal questions with Ja or Nein, and keep the verb in slot 2 after the comma (Nein, heute habe ich frei).',
        'Flip a negative question with nicht or kein back to YES using Doch! (Hast du keinen Hunger? Doch!).',
      ],
      ne: [
        'हो/होइन प्रश्न बनाउन मुख्य भर्ब सिधै पहिलो ठाउँमा राख्नुहोस् (Trinkst du gern Tee?)।',
        'सामान्य प्रश्नमा Ja वा Nein बाट उत्तर दिनुहोस् र कमापछि भर्ब ठाउँ २ मै राख्नुहोस् (Nein, heute habe ich frei)।',
        'nicht वा kein भएको नेगेटिभ प्रश्नमा सकारात्मक उत्तर दिन Doch! प्रयोग गर्नुहोस् (Hast du keinen Hunger? Doch!)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Turn statements into Yes/No questions', ne: 'वाक्यलाई हो/होइन प्रश्न बनाउनुहोस्' },
        instruction: { en: 'Move the verb straight to slot 1.', ne: 'भर्बलाई पहिलो ठाउँमा ल्याएर प्रश्न बनाउनुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'Du wohnst in Berlin.',
          answer: 'Wohnst du in Berlin',
          after: '?',
        },
        transformItems: [
          { id: '008-t1', before: '', cue: 'Du kommst mit.', accepted: ['Kommst du mit'], displayAnswer: 'Kommst du mit', after: '?' },
          { id: '008-t2', before: '', cue: 'Sie sprechen Deutsch.', accepted: ['Sprechen Sie Deutsch'], displayAnswer: 'Sprechen Sie Deutsch', after: '?' },
          { id: '008-t3', before: '', cue: 'Ihr habt Zeit.', accepted: ['Habt ihr Zeit'], displayAnswer: 'Habt ihr Zeit', after: '?' },
          { id: '008-t4', before: '', cue: 'Jonas trinkt Kaffee.', accepted: ['Trinkt Jonas Kaffee'], displayAnswer: 'Trinkt Jonas Kaffee', after: '?' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Pick the natural question & reply', ne: 'सही प्रश्न र उत्तर छान्नुहोस्' },
        instruction: { en: 'Choose the right Yes/No question order or answer.', ne: 'सही क्रम वा उत्तर छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Lernst du', 'Du lernst'],
          circled: 'Lernst du',
          after: 'jeden Tag Deutsch?',
        },
        slashItems: [
          { id: '008-s1', before: '', options: ['Fährt der Bus', 'Der Bus fährt'], correct: 'Fährt der Bus', after: 'zum Bahnhof?' },
          { id: '008-s2', before: '', options: ['Seid ihr', 'Ihr seid'], correct: 'Seid ihr', after: 'heute Abend zu Hause?' },
          {
            id: '008-s3',
            speakerA: 'Hast du heute Zeit?',
            before: '',
            options: ['Ja', 'Nein'],
            correct: 'Nein',
            after: ', ich arbeite bis 18 Uhr.',
          },
          {
            id: '008-s4',
            speakerA: 'Ist Lena im Kurs?',
            before: '',
            options: ['Ja', 'Nein'],
            correct: 'Ja',
            after: ', sie sitzt dort vorne.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Ja, Doch, or Nein?', ne: 'Ja, Doch कि Nein?' },
        instruction: { en: 'Watch closely for nicht / kein in speaker A’s question!', ne: 'प्रश्नमा nicht / kein छ कि छैन हेरेर Ja, Doch वा Nein छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Kommst du nicht mit?',
          before: '',
          options: ['Ja', 'Doch', 'Nein'],
          circled: 'Doch',
          after: ', ich komme gern mit!',
        },
        slashItems: [
          {
            id: '008-s5',
            speakerA: 'Hast du keinen Durst?',
            before: '',
            options: ['Ja', 'Doch', 'Nein'],
            correct: 'Doch',
            after: ', ich nehme gern ein Wasser!',
          },
          {
            id: '008-s6',
            speakerA: 'Wohnst du nicht in Berlin?',
            before: '',
            options: ['Ja', 'Doch', 'Nein'],
            correct: 'Nein',
            after: ', ich wohne in Hamburg.',
          },
          {
            id: '008-s7',
            speakerA: 'Trinkst du gern Chai?',
            before: '',
            options: ['Ja', 'Doch', 'Nein'],
            correct: 'Ja',
            after: ', ich liebe Chai!',
          },
          {
            id: '008-s8',
            speakerA: 'Spricht Tobias kein Englisch?',
            before: '',
            options: ['Ja', 'Doch', 'Nein'],
            correct: 'Doch',
            after: ', er spricht sehr gut Englisch!',
          },
        ],
      },
    ],
    yourTurn: {
      id: '008-own',
      cue: {
        en: 'Write one German Yes/No question (starting straight with the verb!) or a reply starting with Doch.',
        ne: 'भर्बबाट सुरु हुने एउटा हो/होइन प्रश्न वा Doch बाट सुरु हुने उत्तर लेख्नुहोस्।',
      },
      example: 'Trinkst du morgens gern Kaffee oder Tee?',
      placeholder: {
        en: 'e.g. Kommst du morgen mit? / Doch, ich habe ...',
        ne: 'जस्तै: Kommst du morgen mit? / Doch, ich habe ...',
      },
      checkRule: {
        groups: [
          ['^(?:(?:bist|ist|sind|seid|hast|hat|haben|habt|kommst|kommt|kommen|trinkst|trinkt|trinken|wohnst|wohnt|wohnen|lernst|lernt|lernen|kochst|kocht|kochen|sprichst|spricht|sprechen|sprecht|fährst|fährt|faehrst|faehrt|fahren|fahrt|arbeitest|arbeitet|arbeiten|machst|macht|machen|gehst|geht|gehen|isst|esst|essen|liest|lest|lesen|kennst|kennt|kennen|spielst|spielt|spielen|magst|mag|mögen|moegen|mögt|moegt|bleibst|bleibt|bleiben|hörst|hört|hören|hoerst|hoert|hoeren|kaufst|kauft|kaufen|brauchst|braucht|brauchen|suchst|sucht|suchen|findest|findet|finden|weißt|weisst|wisst|wissen|schläfst|schläft|schlaefst|schlaeft|schlafen|schlaft|nimmst|nimmt|nehmen|nehmt|hilfst|hilft|helfen|helft|reist|reisen|tanzt|tanzen|heißt|heisst|heißen|heissen|gibt|siehst|sieht|sehen|seht|läufst|läuft|laeufst|laeuft|laufen|lauft|passt|passen|kostet|kosten|dauert|dauern|beginnt|startet|regnet|schneit|wirst|wird|werden|werdet|fliegst|fliegt|fliegen|übst|übt|üben|uebst|uebt|ueben|wartest|wartet|warten|schreibst|schreibt|schreiben|liebst|liebt|lieben|kannst|kann|können|koennen|könnt|koennt|willst|will|wollen|wollt|musst|muss|müssen|muessen|müsst|muesst|darfst|darf|dürfen|duerfen|dürft|duerft)\\b.+\\?\\s*$|doch\\b)'],
        ],
        minWords: 4,
        hint: {
          en: 'Start directly with a verb and end with "?" (e.g. Trinkst du gern Tee?) or answer with Doch, ...',
          ne: 'सिधै भर्बबाट सुरु गरेर अन्त्यमा "?" राख्नुहोस् (जस्तै: Trinkst du gern Tee?) वा Doch, ... लेख्नुहोस्।',
        },
        success: {
          en: 'Spot on! Verb-first questions and Doch! make real German chats effortless.',
          ne: 'एकदम सही! सुरुमै भर्ब र Doch! प्रयोग गर्न आएपछि बोलचाल धेरै सहज हुन्छ।',
        },
      },
    },
  },

  // ===========================================================================
  // CHAPTER 009 — Zahlen & Uhrzeit (einundzwanzig, halb neun, um 8 Uhr)
  // ===========================================================================
  {
    id: '009',
    number: 9,
    sectionId: 1,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Zahlen & Uhrzeit (einundzwanzig, halb neun, um 8 Uhr)',
    enTitle: 'Numbers & telling the time',
    neTitle: 'नम्बर र घडीको समय (einundzwanzig, halb neun)',
    enSubtitle: 'Read reversed two-digit German numbers, tell official & casual clock times, and anchor hours with um.',
    neSubtitle: 'उल्टो पढिने जर्मन नम्बर (einundzwanzig), अफिसियल र बोलचालको घडीको समय र um को प्रयोग सिक्नुहोस्।',
    patternPreview: 'einundzwanzig · Es ist 14:30 (vierzehn Uhr dreißig) · halb neun (8:30) · um 8 Uhr',
    sourceRef: 'A-Grammatik §4.3, §5.4',
    thumbScene: 'airport-hotel',
    searchTerms:
      '009 9 a1 zahlen & uhrzeit (einundzwanzig, halb neun, um 8 uhr) numbers & telling the time नम्बर र घडीको समय (einundzwanzig, halb neun) read reversed two-digit german numbers, tell official & casual clock times, and anchor hours with um. उल्टो पढिने जर्मन नम्बर (einundzwanzig), अफिसियल र बोलचालको घडीको समय र um को प्रयोग सिक्नुहोस्। einundzwanzig · es ist 14:30 (vierzehn uhr dreißig) · halb neun (8:30) · um 8 uhr a-grammatik §4.3, §5.4',
    colorKey: {
      aLabel: { en: 'Numbers 21–99 (ones before tens)', ne: '२१–९९ नम्बर (पछाडिको अङ्क पहिले)' },
      bLabel: { en: 'Clock time (um 8 Uhr, halb neun = 8:30)', ne: 'घडीको समय (um 8 Uhr, halb neun = ८:३०)' },
    },
    points: [
      {
        number: 1,
        title: {
          de: '21 = einundzwanzig · 45 = fünfundvierzig',
          en: 'Read numbers 21–99 with the ones digit first',
          ne: '२१–९९ सम्मका नम्बरमा पछाडिको अङ्क पहिले पढिन्छ',
        },
        explain: {
          en: 'From 21 to 99, German reads the ones digit first, then "und", then the tens — all joined into a single word.',
          ne: '२१ देखि ९९ सम्म जर्मनमा पहिले पछाडिको अङ्क, बीचमा "und" र अन्त्यमा दहाइ (zwanzig, dreißig...) एउटै शब्दमा जोडेर भनिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Meine Schwester ist ' },
              {
                text: 'einundzwanzig',
                tone: 'a',
                arrow: { en: '1 + und + 20', ne: 'एक + und + बीस' },
                align: 'right',
              },
              { text: ' Jahre alt.' },
            ],
            gloss: {
              en: 'My sister is twenty-one years old.',
              ne: 'मेरी दिदी एक्काइस वर्षकी भइन्।',
            },
          },
          {
            parts: [
              { text: 'Das Buch kostet ' },
              {
                text: 'achtunddreißig',
                tone: 'a',
                arrow: { en: 'only 30 uses -ßig!', ne: '३० मा मात्र -ßig!' },
                align: 'right',
              },
              { text: ' Euro.' },
            ],
            gloss: {
              en: 'The book costs thirty-eight euros.',
              ne: 'यो किताबको अठतीस युरो पर्छ।',
            },
          },
        ],
        scene: 'grocery-checkout',
        sceneTone: 'a',
        build: {
          caption: { en: 'Key numbers & spelling helpers', ne: 'मुख्य नम्बर र स्पेलिङ नियम' },
          headers: [
            { label: { en: 'Digit', ne: 'अङ्क' } },
            { label: { en: 'German', ne: 'जर्मन शब्द' }, tone: 'a' },
            { label: { en: 'Quick tip', ne: 'छोटो ट्रिक' } },
          ],
          rows: [
            [{ text: '11 / 12' }, { text: 'elf / zwölf', tone: 'a' }, { text: 'special names' }],
            [{ text: '16 / 17' }, { text: 'sechzehn / siebzehn', tone: 'a' }, { text: 'drop -s and -en!' }],
            [{ text: '21' }, { text: 'einundzwanzig', tone: 'a' }, { text: 'ein- (no s!) + und + zwanzig' }],
            [{ text: '30 / 60 / 70' }, { text: 'dreißig / sechzig / siebzig', tone: 'a' }, { text: 'only 30 uses -ßig' }],
            [{ text: '150' }, { text: 'einhundertfünfzig', tone: 'a' }, { text: 'written as one word' }],
            [{ text: '2026' }, { text: 'zweitausendsechsundzwanzig', tone: 'a' }, { text: 'thousands -> hundreds -> ones+tens' }],
          ],
        },
        memo: {
          en: 'Nepali superpower: German ones-before-tens works just like Nepali एक्काइस (एक + बीस = 21) and पच्चीस (पाँच + बीस = 25)! Watch four short spellings: sechzehn, siebzehn, dreißig (with ß), and einundzwanzig — never "einsundzwanzig".',
          ne: 'नेपाली बोल्नेलाई गजबको सजिलो: नेपालीमा एक्काइस (एक + बीस) र पच्चीस (पाँच + बीस) भने जस्तै जर्मनमा पनि पछाडिको अङ्क पहिले आउँछ (einundzwanzig, fünfundzwanzig)! चार स्पेलिङ याद राख्नुहोस्: sechzehn, siebzehn, dreißig र einundzwanzig ("einsundzwanzig" नलेख्नुहोस्)।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Die Wohnung hat ' }, { text: 'fünfundvierzig', tone: 'a' }, { text: ' Quadratmeter.' }],
            gloss: { en: 'The apartment is 45 square meters.', ne: 'यो फ्ल्याट पैँतालीस वर्गमिटरको छ।' },
          },
          {
            parts: [{ text: 'Das macht zusammen ' }, { text: 'siebzehn', tone: 'a' }, { text: ' Euro fünfzig.' }],
            gloss: { en: 'That comes to 17 euros 50 altogether.', ne: 'जम्मा सत्र युरो पचास सेन्ट भयो।' },
          },
          {
            parts: [{ text: 'Im Kurs sind ' }, { text: 'sechzehn', tone: 'a' }, { text: ' Personen.' }],
            gloss: { en: 'There are sixteen people in the course.', ne: 'क्लासमा सोह्र जना छन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was kostet der Rucksack, bitte?' }],
            gloss: { en: 'How much is the backpack, please?', ne: 'यो ब्यागको कति पर्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Der kostet ' }, { text: 'neunundvierzig', tone: 'a' }, { text: ' Euro neunzig.' }],
            gloss: { en: 'It costs 49 euros 90.', ne: 'यसको उनन्चास युरो नब्बे सेन्ट पर्छ।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Super, den nehme ich!' }],
            gloss: { en: 'Great, I will take it!', ne: 'राम्रो, म यही लिन्छु!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: '14:30 = vierzehn Uhr dreißig · 8:30 = halb neun',
          en: 'Official 24-hour time vs. casual clock time',
          ne: 'अफिसियल २४-घण्टे समय र बोलचालको घडीको समय',
        },
        explain: {
          en: 'Train boards and offices use easy 24-hour numbers (vierzehn Uhr dreißig), while friends use casual 12-hour phrases where halb neun means 8:30 — halfway TO nine!',
          ne: 'ट्रेन, अफिस र समाचारमा २४-घण्टे समय (vierzehn Uhr dreißig) चल्छ, तर बोलचालमा १२-घण्टे शैली चल्छ जहाँ halb neun को अर्थ साढे आठ (८:३०) हुन्छ — नौ बज्न आधा बाँकी!',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Zug fährt um ' },
              {
                text: 'vierzehn Uhr dreißig',
                tone: 'b',
                arrow: { en: 'official 14:30', ne: 'अफिसियल १४:३०' },
                align: 'right',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The train leaves at 14:30 (2:30 p.m.).',
              ne: 'ट्रेन दिउँसो २:३० (१४:३०) बजे छुट्छ।',
            },
          },
          {
            parts: [
              { text: 'Es ist schon ' },
              {
                text: 'halb neun',
                tone: 'b',
                arrow: { en: '8:30 — NOT 9:30!', ne: '८:३० (साढे आठ!)' },
                align: 'right',
              },
              { text: '!' },
            ],
            gloss: {
              en: 'It is already 8:30!',
              ne: 'अहिल्यै साढे आठ बजिसक्यो!',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'b',
        build: {
          caption: { en: 'Two ways to say the exact same time', ne: 'एउटै समय भन्ने दुई तरिका' },
          headers: [
            { label: { en: 'Clock', ne: 'घडी' } },
            { label: { en: 'Official 24h', ne: 'अफिसियल २४-घण्टे' }, tone: 'b' },
            { label: { en: 'Everyday spoken', ne: 'दैनिक बोलचाल' }, tone: 'b' },
          ],
          rows: [
            [{ text: '8:00' }, { text: 'acht Uhr', tone: 'b' }, { text: 'acht (Uhr)', tone: 'b' }],
            [{ text: '8:15' }, { text: 'acht Uhr fünfzehn', tone: 'b' }, { text: 'Viertel nach acht', tone: 'b' }],
            [{ text: '8:30' }, { text: 'acht Uhr dreißig', tone: 'b' }, { text: 'halb neun (= 8:30!)', tone: 'b' }],
            [{ text: '8:45' }, { text: 'acht Uhr fünfundvierzig', tone: 'b' }, { text: 'Viertel vor neun', tone: 'b' }],
            [{ text: '14:05' }, { text: 'vierzehn Uhr fünf', tone: 'b' }, { text: 'fünf nach zwei', tone: 'b' }],
            [{ text: '19:50' }, { text: 'neunzehn Uhr fünfzig', tone: 'b' }, { text: 'zehn vor acht', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Biggest clock trap for every learner: halb neun means "halfway TO nine" = 8:30, NEVER 9:30! Think of the 9th hour as half full. So 7:30 is "halb acht", not "halb sieben". When buying tickets, 24h time ("sieben Uhr dreißig") is always crystal clear.',
          ne: 'सबैभन्दा ठूलो घडीको झुक्याइ: halb neun भनेको ९ बज्न आधा घण्टा बाँकी = ८:३० हो, ९:३० होइन! त्यसैले ७:३० लाई "halb acht" भन्नुहोस्, "halb sieben" नभन्नुहोस्। कन्फ्युज भए २४-घण्टे शैली ("sieben Uhr dreißig") सधैँ सुरक्षित हुन्छ।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Es ist ' }, { text: 'Viertel nach zehn', tone: 'b' }, { text: ' — Zeit für eine Pause!' }],
            gloss: { en: 'It is 10:15 — time for a break!', ne: 'सवा दश बज्यो — ब्रेक लिने बेला भयो!' },
          },
          {
            parts: [{ text: 'Unser Termin ist um ' }, { text: 'fünfzehn Uhr fünfundvierzig', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Our appointment is at 15:45 (3:45 p.m.).', ne: 'हाम्रो अपोइन्टमेन्ट दिउँसो ३:४५ (१५:४५) बजे छ।' },
          },
          {
            parts: [{ text: 'Der Film fängt um ' }, { text: 'Viertel vor acht', tone: 'b' }, { text: ' an.' }],
            gloss: { en: 'The movie starts at 7:45.', ne: 'फिल्म पौने आठ (७:४५) बजे सुरु हुन्छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie spät ist es jetzt?' }],
            gloss: { en: 'What time is it right now?', ne: 'अहिले कति बज्यो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Es ist ' }, { text: 'halb sieben', tone: 'b' }, { text: ' — also sechs Uhr dreißig.' }],
            gloss: { en: 'It is 6:30 — that is, six thirty.', ne: 'साढे छ बज्यो — अर्थात् ६:३०।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Oh, dann haben wir noch Zeit! Der Film beginnt erst um ' }, { text: 'sieben Uhr fünfzehn', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Oh, then we still have time! The movie only starts at 7:15.', ne: 'ए, त्यसो भए अझै समय छ! फिल्म ७:१५ मा मात्र सुरु हुन्छ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'um 8 Uhr · von 9 bis 17 Uhr',
          en: 'Anchor clock times with um and spans with von ... bis',
          ne: 'ठ्याक्कै समयमा um र अवधिमा von ... bis',
        },
        explain: {
          en: 'Always put um in front of an exact clock time, and wrap opening hours or work shifts with von ... bis ....',
          ne: 'ठ्याक्कै कति बजे भन्न समयअगाडि सधैँ um राख्नुहोस्, र सुरुदेखि अन्त्यसम्मको समय अवधि बताउन von ... bis ... प्रयोग गर्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Kurs beginnt ' },
              {
                text: 'um',
                tone: 'b',
                arrow: { en: 'at (exact clock time)', ne: 'बजे (ठ्याक्कै समय)' },
                align: 'right',
              },
              { text: ' neun Uhr.' },
            ],
            gloss: {
              en: 'The course starts at nine o’clock.',
              ne: 'क्लास नौ बजे सुरु हुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Das Café ist ' },
              {
                text: 'von',
                tone: 'b',
                arrow: { en: 'from', ne: 'देखि' },
                align: 'right',
                pos: 'top',
              },
              { text: ' 8 ' },
              {
                text: 'bis',
                tone: 'b',
                arrow: { en: 'until', ne: 'सम्म' },
                align: 'left',
              },
              { text: ' 20 Uhr geöffnet.' },
            ],
            gloss: {
              en: 'The café is open from 8 a.m. to 8 p.m.',
              ne: 'क्याफे बिहान ८ देखि बेलुका ८ बजेसम्म खुला हुन्छ।',
            },
          },
        ],
        scene: 'airport-hotel',
        sceneTone: 'b',
        memo: {
          en: 'Match the right little word: clock times ALWAYS take um ("um acht Uhr", "um halb zehn") — never say "am acht Uhr" or "in acht Uhr"! Ask "Um wie viel Uhr ...?" to find out "at what time?".',
          ne: 'घडीको समयमा सधैँ um लाग्छ ("um acht Uhr", "um halb zehn") — "am acht Uhr" वा "in acht Uhr" नभन्नुहोस्! अनि "कति बजे?" सोध्न "Um wie viel Uhr ...?" प्रयोग गर्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Um wie viel Uhr', tone: 'b' }, { text: ' treffen wir uns? — ' }, { text: 'Um', tone: 'b' }, { text: ' 18 Uhr am Markt.' }],
            gloss: { en: 'At what time are we meeting? — At 6 p.m. at the market.', ne: 'हामी कति बजे भेट्ने? — बेलुका ६ बजे बजारमा।' },
          },
          {
            parts: [{ text: 'Ich arbeite montags ' }, { text: 'von', tone: 'b' }, { text: ' 9 ' }, { text: 'bis', tone: 'b' }, { text: ' 17 Uhr.' }],
            gloss: { en: 'On Mondays I work from 9 to 5.', ne: 'सोमबार म ९ देखि ५ बजेसम्म काम गर्छु।' },
          },
          {
            parts: [{ text: 'Der Check-in ist ab 15 Uhr, das Frühstück ' }, { text: 'von', tone: 'b' }, { text: ' 7 ' }, { text: 'bis', tone: 'b' }, { text: ' 10 Uhr.' }],
            gloss: { en: 'Check-in is from 3 p.m., breakfast from 7 to 10 a.m.', ne: 'चेक-इन दिउँसो ३ बजेबाट र ब्रेकफास्ट ७ देखि १० बजेसम्म हो।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Um wie viel Uhr', tone: 'b' }, { text: ' öffnet die Bibliothek?' }],
            gloss: { en: 'At what time does the library open?', ne: 'लाइब्रेरी कति बजे खुल्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Sie öffnet ' }, { text: 'um', tone: 'b' }, { text: ' acht Uhr und bleibt ' }, { text: 'bis', tone: 'b' }, { text: ' 22 Uhr offen.' }],
            gloss: { en: 'It opens at eight and stays open until 10 p.m.', ne: 'यो बिहान आठ बजे खुल्छ र राति १० बजेसम्म खुला रहन्छ।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Super, dann gehe ich ' }, { text: 'um', tone: 'b' }, { text: ' halb zehn hin!' }],
            gloss: { en: 'Great, then I will go there at 9:30!', ne: 'गजब, त्यसो भए म साढे नौ बजे त्यहाँ जान्छु!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Read 21–99 ones-before-tens in one word and watch sechzehn, siebzehn, dreißig (einundzwanzig, fünfunddreißig).',
        'Use 24h style for schedules and remember halb neun means 8:30, half to nine (vierzehn Uhr dreißig / halb neun).',
        'Anchor exact clock times with um and spans with von ... bis (um 8 Uhr / von 9 bis 17 Uhr).',
      ],
      ne: [
        '२१–९९ सम्म पछाडिको अङ्क पहिले पढेर एउटै शब्दमा लेख्नुहोस् (einundzwanzig, fünfunddreißig)।',
        'अफिसियलमा २४-घण्टे समय चल्छ र बोलचालमा halb neun भनेको ८:३० हो, ९:३० होइन (vierzehn Uhr dreißig / halb neun)।',
        'ठ्याक्कै घडीको समयमा um र अवधिमा von ... bis लगाउनुहोस् (um 8 Uhr / von 9 bis 17 Uhr)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right German number', ne: 'सही जर्मन नम्बर छान्नुहोस्' },
        instruction: { en: 'Watch out for ones-before-tens and tricky spellings.', ne: 'सही स्पेलिङ र क्रम छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '21 =',
          options: ['einundzwanzig', 'einsundzwanzig'],
          circled: 'einundzwanzig',
          after: '',
        },
        slashItems: [
          { id: '009-s1', before: '16 =', options: ['sechszehn', 'sechzehn'], correct: 'sechzehn', after: '' },
          { id: '009-s2', before: '30 =', options: ['dreißig', 'dreizig'], correct: 'dreißig', after: '' },
          { id: '009-s3', before: '47 =', options: ['vierundsiebzig', 'siebenundvierzig'], correct: 'siebenundvierzig', after: '' },
          { id: '009-s4', before: '17 =', options: ['siebzehn', 'siebenzehn'], correct: 'siebzehn', after: '' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Write the German clock time', ne: 'घडीको समय जर्मनमा लेख्नुहोस्' },
        instruction: { en: 'Write the everyday spoken time (or 24h time for 14:30).', ne: 'दिएको समयलाई बोलचाल वा २४-घण्टे जर्मनमा लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Es ist',
          cue: '8:30 (spoken)',
          answer: 'halb neun',
          after: '.',
        },
        transformItems: [
          { id: '009-t1', before: 'Es ist', cue: '7:30 (spoken)', accepted: ['halb acht'], displayAnswer: 'halb acht', after: '.' },
          { id: '009-t2', before: 'Es ist', cue: '8:15 (spoken)', accepted: ['Viertel nach acht', 'viertel nach acht'], displayAnswer: 'Viertel nach acht', after: '.' },
          { id: '009-t3', before: 'Es ist', cue: '8:45 (spoken)', accepted: ['Viertel vor neun', 'viertel vor neun'], displayAnswer: 'Viertel vor neun', after: '.' },
          {
            id: '009-t4',
            before: 'Der Zug fährt um',
            cue: '14:30 (24h)',
            accepted: ['vierzehn Uhr dreißig', 'vierzehn Uhr dreissig'],
            displayAnswer: 'vierzehn Uhr dreißig',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Clock prepositions & meaning', ne: 'समयको प्रिपोजिसन र अर्थ छान्नुहोस्' },
        instruction: { en: 'Pick um, von/bis, or the matching time.', ne: 'सही शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Der Kurs beginnt',
          options: ['um', 'am', 'im'],
          circled: 'um',
          after: 'neun Uhr.',
        },
        slashItems: [
          { id: '009-s5', before: 'Wir treffen uns', options: ['am', 'um', 'im'], correct: 'um', after: 'halb acht.' },
          { id: '009-s6', before: 'Das Geschäft ist', options: ['um', 'von', 'am'], correct: 'von', after: '10 bis 19 Uhr offen.' },
          { id: '009-s7', before: 'Halb sieben bedeutet:', options: ['6:30', '7:30'], correct: '6:30', after: 'Uhr.' },
          { id: '009-s8', before: '', options: ['Wie spät', 'Wann spät'], correct: 'Wie spät', after: 'ist es jetzt?' },
        ],
      },
    ],
    yourTurn: {
      id: '009-own',
      cue: {
        en: 'Write one German sentence saying what time you wake up, study, or work using um or von ... bis.',
        ne: 'तपाईं कति बजे उठ्नुहुन्छ, पढ्नुहुन्छ वा काम गर्नुहुन्छ भनेर um वा von ... bis राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Mein Deutschkurs beginnt um halb neun.',
      placeholder: {
        en: 'e.g. Ich lerne von 18 bis 19 Uhr / Der Kurs beginnt um ...',
        ne: 'जस्तै: Ich lerne von 18 bis 19 Uhr / Der Kurs beginnt um ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:um|von)\\b'],
          ['\\b(?:uhr|halb|viertel|bis|eins|zwei|drei|vier|fünf|fuenf|sechs|sieben|acht|neun|zehn|elf|zwölf|zwoelf)\\b|\\d{1,2}[:.]\\d{2}|\\bum\\s+(?:[01]?\\d|2[0-4])\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Use um + a time (e.g. um 8 Uhr / um halb neun) or von ... bis ... Uhr.',
          ne: 'um + समय (जस्तै: um 8 Uhr / um halb neun) वा von ... bis ... Uhr लेख्नुहोस्।',
        },
        success: {
          en: 'Right on time! You can now read any German schedule with confidence.',
          ne: 'एकदम ठ्याक्कै समय मिल्यो! अब जर्मनीको ट्रेन वा अफिसको समय बुझ्न गाह्रो हुँदैन।',
        },
      },
    },
  },

  // ===========================================================================
  // CHAPTER 010 — Wochentage, Monate, Datum & Ordnungszahlen
  // ===========================================================================
  {
    id: '010',
    number: 10,
    sectionId: 1,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Wochentage, Monate, Datum & Ordnungszahlen',
    enTitle: 'Days, months, dates & order numbers (1st, 2nd, 3rd)',
    neTitle: 'बार, महिना, मिति र पहिलो-दोस्रो-तेस्रो (Ordnungszahlen)',
    enSubtitle: 'Pair days and dates with am, months with im, and say birthdays and dates cleanly with 1st–31st.',
    neSubtitle: 'बार र मितिमा am, महिनामा im लगाउनुहोस्, र जन्मदिन वा मिति भन्न पहिलो, दोस्रो, तेस्रो (erste, dritte) सिक्नुहोस्।',
    patternPreview: 'am Montag · im Mai · Heute ist der dritte Mai. · Mein Geburtstag ist am dritten Mai.',
    sourceRef: 'A-Grammatik §4.3, §5.4, B-Grammatik §4.6',
    thumbScene: 'celebration-gift',
    searchTerms:
      '010 10 a1 wochentage, monate, datum & ordnungszahlen days, months, dates & order numbers (1st, 2nd, 3rd) बार, महिना, मिति र पहिलो-दोस्रो-तेस्रो (ordnungszahlen) pair days and dates with am, months with im, and say birthdays and dates cleanly with 1st–31st. बार र मितिमा am, महिनामा im लगाउनुहोस्, र जन्मदिन वा मिति भन्न पहिलो, दोस्रो, तेस्रो (erste, dritte) सिक्नुहोस्। am montag · im mai · heute ist der dritte mai. · mein geburtstag ist am dritten mai. a-grammatik §4.3, §5.4, b-grammatik §4.6',
    colorKey: {
      aLabel: { en: 'Days & months (am Montag / im Mai / in der Nacht)', ne: 'बार र महिना (am Montag / im Mai)' },
      bLabel: { en: 'Dates & order numbers (der dritte Mai / am dritten Mai)', ne: 'मिति र क्रम नम्बर (der dritte / am dritten Mai)' },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'am Montag · im Mai · in der Nacht',
          en: 'Pair days with am, months and seasons with im',
          ne: 'बार र दिनको भागमा am, महिना र ऋतुमा im',
        },
        explain: {
          en: 'Use am for weekdays, the weekend, and parts of the day (except in der Nacht!), and use im for months and seasons.',
          ne: 'बार, विकएन्ड र दिनको भागमा am लाग्छ (तर रातमा मात्र in der Nacht!), अनि महिना र ऋतुमा सधैँ im लाग्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Am Montag',
                tone: 'a',
                arrow: { en: 'on + day = am', ne: 'बारमा am' },
                align: 'right',
                pos: 'top',
              },
              { text: ' habe ich frei, und ' },
              {
                text: 'im Mai',
                tone: 'a',
                arrow: { en: 'in + month = im', ne: 'महिनामा im' },
                align: 'left',
              },
              { text: ' fliege ich nach Nepal.' },
            ],
            gloss: {
              en: 'On Monday I am off, and in May I am flying to Nepal.',
              ne: 'सोमबार मेरो छुट्टी छ, अनि मे महिनामा म नेपाल उड्छु।',
            },
          },
          {
            parts: [
              {
                text: 'Am Abend',
                tone: 'a',
                arrow: { en: 'day part = am', ne: 'दिनको भाग = am' },
                align: 'right',
                pos: 'top',
              },
              { text: ' lerne ich, aber ' },
              {
                text: 'in der Nacht',
                tone: 'a',
                arrow: { en: 'only exception!', ne: 'एउटा अपवाद!' },
                align: 'left',
              },
              { text: ' schlafe ich.' },
            ],
            gloss: {
              en: 'In the evening I study, but at night I sleep.',
              ne: 'बेलुका म पढ्छु, तर राति सुत्छु।',
            },
          },
        ],
        scene: 'morning-street',
        sceneTone: 'a',
        build: {
          caption: { en: 'Which little word goes with days & months?', ne: 'बार, महिना र ऋतुमा के लगाउने?' },
          headers: [
            { label: { en: 'Word', ne: 'शब्द' }, tone: 'a' },
            { label: { en: 'Use with', ne: 'कहाँ लाग्छ' } },
            { label: { en: 'Examples', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'am', tone: 'a' }, { text: 'weekdays & weekend' }, { text: 'am Montag, am Mittwoch, am Wochenende' }],
            [{ text: 'am', tone: 'a' }, { text: 'parts of the day' }, { text: 'am Morgen, am Nachmittag, am Abend' }],
            [{ text: 'in der', tone: 'a' }, { text: 'ONLY night' }, { text: 'in der Nacht' }],
            [{ text: 'im', tone: 'a' }, { text: 'months & seasons' }, { text: 'im Januar, im Juli, im Sommer, im Winter' }],
          ],
        },
        memo: {
          en: 'Watch the one night exception: say "in der Nacht", never "am Nacht"! Also notice: "am Montag" (capital M) means one specific Monday, while "montags" (small m + -s) means "every Monday".',
          ne: 'रातको एउटा अपवाद याद राख्नुहोस्: "in der Nacht" भन्नुहोस्, "am Nacht" नभन्नुहोस्! अनि "am Montag" भनेको यो सोमबार, तर सानो m र -s भएको "montags" भनेको "हरेक सोमबार" हो।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Am Wochenende', tone: 'a' }, { text: ' fahren wir an den See.' }],
            gloss: { en: 'On the weekend we are going to the lake.', ne: 'विकएन्डमा हामी तालतिर जाँदै छौँ।' },
          },
          {
            parts: [{ text: 'Im Dezember', tone: 'a' }, { text: ' schneit es in den Bergen.' }],
            gloss: { en: 'In December it snows in the mountains.', ne: 'डिसेम्बरमा पहाडतिर हिउँ पर्छ।' },
          },
          {
            parts: [{ text: 'Im Frühling', tone: 'a' }, { text: ' blühen die Blumen im Park.' }],
            gloss: { en: 'In spring the flowers bloom in the park.', ne: 'वसन्तमा पार्कमा फूलहरू फुल्छन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wann beginnt dein Urlaub, Jonas?' }],
            gloss: { en: 'When does your vacation start, Jonas?', ne: 'जोनस, तिम्रो बिदा कहिले सुरु हुन्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Am Freitag', tone: 'a' }, { text: '! ' }, { text: 'Im August', tone: 'a' }, { text: ' ist es in Italien richtig warm.' }],
            gloss: { en: 'On Friday! In August it is really warm in Italy.', ne: 'शुक्रबार! अगस्टमा इटालीमा मज्जाले तातो हुन्छ।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Wie schön! Kommst du ' }, { text: 'am Abend', tone: 'a' }, { text: ' oder ' }, { text: 'in der Nacht', tone: 'a' }, { text: ' an?' }],
            gloss: { en: 'How nice! Do you arrive in the evening or at night?', ne: 'कति रमाइलो! बेलुका पुग्छौ कि राति?' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: '1.–19. (-te) · 20.+ (-ste) · der 3. Mai',
          en: 'Build order numbers (1st–31st) with -te and -ste',
          ne: 'पहिलो, दोस्रो, तेस्रो (Ordnungszahlen): -te र -ste',
        },
        explain: {
          en: 'For 1st through 19th add -te (watching four special shapes: erste, dritte, siebte, achte), and from 20th upward add -ste — in digits, a simple dot replaces "st/nd/rd".',
          ne: 'पहिलोदेखि १९औँ सम्म -te जोडिन्छ (चारवटा विशेष छन्: erste, dritte, siebte, achte) र २०औँ पछि सधैँ -ste जोडिन्छ — अङ्कमा लेख्दा पछाडि एउटा थोप्लो (3. Mai) राखिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Heute ist der ' },
              {
                text: 'erste',
                tone: 'b',
                arrow: { en: '1. = erste (special)', ne: '१. = erste (विशेष)' },
                align: 'right',
                pos: 'top',
              },
              { text: ' Mai, übermorgen der ' },
              {
                text: 'dritte',
                tone: 'b',
                arrow: { en: '3. = dritte (special)', ne: '३. = dritte (विशेष)' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Today is the first of May, the day after tomorrow the third.',
              ne: 'आज मे १ तारिख हो, पर्सि ३ तारिख।',
            },
          },
          {
            parts: [
              { text: 'Der Kurs endet am ' },
              {
                text: 'zwanzigsten',
                tone: 'b',
                arrow: { en: '20+ adds -ste(n)', ne: '२० पछि -ste(n)' },
                align: 'right',
              },
              { text: ' Juni.' },
            ],
            gloss: {
              en: 'The course ends on the twentieth of June.',
              ne: 'क्लास जुन २० तारिखमा सकिन्छ।',
            },
          },
        ],
        scene: 'airport-hotel',
        sceneTone: 'b',
        build: {
          caption: { en: 'How to form 1st to 31st', ne: 'पहिलोदेखि ३१औँ सम्म बनाउने तरिका' },
          headers: [
            { label: { en: 'Written', ne: 'अङ्कमा' } },
            { label: { en: 'Spoken (der ...)', ne: 'बोल्दा (der ...)' }, tone: 'b' },
            { label: { en: 'Rule', ne: 'नियम' } },
          ],
          rows: [
            [{ text: '1.' }, { text: 'der erste', tone: 'b' }, { text: 'irregular!' }],
            [{ text: '2. / 4. / 5.' }, { text: 'der zweite / vierte / fünfte', tone: 'b' }, { text: 'number + -te' }],
            [{ text: '3.' }, { text: 'der dritte', tone: 'b' }, { text: 'irregular!' }],
            [{ text: '7.' }, { text: 'der siebte', tone: 'b' }, { text: 'drop -en' }],
            [{ text: '8.' }, { text: 'der achte', tone: 'b' }, { text: 'one t only' }],
            [{ text: '19.' }, { text: 'der neunzehnte', tone: 'b' }, { text: '1–19 take -te' }],
            [{ text: '20. / 30. / 31.' }, { text: 'der zwanzigste / dreißigste / einunddreißigste', tone: 'b' }, { text: '20+ take -ste' }],
          ],
        },
        memo: {
          en: 'Only four forms below 20 are special: erste (1.), dritte (3.), siebte (7.), and achte (8.) — never say "dreite" or "achtte". And in German dates, ALWAYS put the dot after the number: "3. Mai".',
          ne: '२० मुनिका चारवटा मात्र विशेष छन्: erste (१.), dritte (३.), siebte (७.) र achte (८.) — "dreite" वा "achtte" नभन्नुहोस्। जर्मन मितिमा अङ्कपछि सधैँ थोप्लो (3. Mai) लेखिन्छ।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Ich wohne im ' }, { text: 'dritten', tone: 'b' }, { text: ' Stock.' }],
            gloss: { en: 'I live on the third floor.', ne: 'म तेस्रो तल्लामा बस्छु।' },
          },
          {
            parts: [{ text: 'Heute ist der ' }, { text: 'siebte', tone: 'b' }, { text: ' Oktober.' }],
            gloss: { en: 'Today is the seventh of October.', ne: 'आज अक्टोबर ७ तारिख हो।' },
          },
          {
            parts: [{ text: 'Das ist schon mein ' }, { text: 'zweiter', tone: 'b' }, { text: ' Kaffee heute!' }],
            gloss: { en: 'That is already my second coffee today!', ne: 'आज यो मेरो दोस्रो कफी भइसक्यो!' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'In welchem Stock ist das Zimmer?' }],
            gloss: { en: 'On which floor is the room?', ne: 'कोठा कतिऔँ तल्लामा छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Im ' }, { text: 'ersten', tone: 'b' }, { text: ' Stock, gleich links die ' }, { text: 'zweite', tone: 'b' }, { text: ' Tür.' }],
            gloss: { en: 'On the first floor, immediately on the left, the second door.', ne: 'पहिलो तल्लामा, देब्रेपट्टिको दोस्रो ढोका।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Vielen Dank!' }],
            gloss: { en: 'Thank you very much!', ne: 'धेरै धन्यवाद!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Heute ist der dritte Mai. vs. Am dritten Mai ...',
          en: 'Two everyday date frames: der ...-e vs. am ...-en',
          ne: 'मिति भन्ने दुई फ्रेम: der ...-e र am ...-en',
        },
        explain: {
          en: 'Say "Heute ist der dritte Mai" (-e) to name today’s date, and add -n after am to say ON a date ("Am dritten Mai habe ich Geburtstag").',
          ne: 'आजको मिति भन्न "Heute ist der dritte Mai" (-e) प्रयोग गर्नुहोस्, तर "कुन मितिमा" भन्न am पछाडि सधैँ -n थपिन्छ ("Am dritten Mai habe ich Geburtstag")।',
        },
        heroes: [
          {
            parts: [
              { text: 'Heute ist ' },
              {
                text: 'der dritte',
                tone: 'b',
                arrow: { en: 'today IS -> der ...-e', ne: 'आज हो -> der ...-e' },
                align: 'right',
              },
              { text: ' Mai.' },
            ],
            gloss: {
              en: 'Today is May 3rd.',
              ne: 'आज मे ३ तारिख हो।',
            },
          },
          {
            parts: [
              { text: 'Mein Geburtstag ist ' },
              {
                text: 'am dritten',
                tone: 'b',
                arrow: { en: 'ON date -> am ...-en!', ne: 'मितिमा -> am ...-en!' },
                align: 'right',
              },
              { text: ' Mai.' },
            ],
            gloss: {
              en: 'My birthday is on May 3rd.',
              ne: 'मेरो जन्मदिन मे ३ तारिखमा पर्छ।',
            },
          },
        ],
        scene: 'celebration-gift',
        sceneTone: 'b',
        build: {
          caption: { en: 'der ...-e vs. am ...-en', ne: 'der ...-e र am ...-en बीचको फरक' },
          headers: [
            { label: { en: 'Question', ne: 'प्रश्न' } },
            { label: { en: 'Date frame', ne: 'मिति फ्रेम' }, tone: 'b' },
            { label: { en: 'Ending', ne: 'अन्त्य' } },
          ],
          rows: [
            [{ text: 'Welches Datum ist heute?' }, { text: 'Heute ist der erste / dritte / zwanzigste Mai.', tone: 'b' }, { text: '-e (after der)' }],
            [{ text: 'Wann hast du Geburtstag?' }, { text: 'Am ersten / dritten / zwanzigsten Mai.', tone: 'b' }, { text: '-en (after am!)' }],
            [{ text: 'Von wann bis wann?' }, { text: 'Vom ersten bis zum zehnten Juli.', tone: 'b' }, { text: '-en (after vom / zum!)' }],
          ],
        },
        memo: {
          en: 'Super handy for Goethe A1 forms and birthdays! Whenever a date follows am, vom, or zum, it ALWAYS ends in -n: say "am dritten Mai" and "am zwanzigsten April", never "am dritte Mai".',
          ne: 'गोएथे A1 फारम र जन्मदिन भन्न एकदम काम लाग्ने नियम! am, vom वा zum पछि मिति आउँदा अन्त्यमा सधैँ -n लाग्छ: "am dritten Mai" र "am zwanzigsten April" भन्नुहोस्, "am dritte Mai" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Die Prüfung ist ' }, { text: 'am fünfzehnten', tone: 'b' }, { text: ' Juni.' }],
            gloss: { en: 'The exam is on June 15th.', ne: 'परीक्षा जुन १५ तारिखमा छ।' },
          },
          {
            parts: [{ text: 'Welches Datum ist heute? — Heute ist ' }, { text: 'der achte', tone: 'b' }, { text: ' März.' }],
            gloss: { en: 'What date is today? — Today is March 8th.', ne: 'आज कति तारिख हो? — आज मार्च ८ तारिख हो।' },
          },
          {
            parts: [{ text: 'Wir bleiben ' }, { text: 'vom ersten bis zum zehnten', tone: 'b' }, { text: ' August in München.' }],
            gloss: { en: 'We are staying in Munich from August 1st to 10th.', ne: 'हामी अगस्ट १ देखि १० सम्म म्युनिखमा बस्छौँ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wann hast du eigentlich Geburtstag, Lakshmi?' }],
            gloss: { en: 'When is your birthday actually, Lakshmi?', ne: 'लक्ष्मी, तिम्रो जन्मदिन कहिले हो नि?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Am vierzehnten', tone: 'b' }, { text: ' Oktober! Und du?' }],
            gloss: { en: 'On October 14th! And you?', ne: 'अक्टोबर १४ तारिखमा! अनि तिम्रो?' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Ich habe ' }, { text: 'am ersten', tone: 'b' }, { text: ' Mai Geburtstag — an einem Feiertag!' }],
            gloss: { en: 'My birthday is on May 1st — on a public holiday!', ne: 'मेरो जन्मदिन मे १ तारिखमा पर्छ — सार्वजनिक बिदाकै दिन!' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Wie cool! Da hast du jedes Jahr frei!' }],
            gloss: { en: 'How cool! You have the day off every year!', ne: 'कति रमाइलो! हरेक वर्ष छुट्टी मिल्ने रहेछ!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use am for weekdays, parts of the day, and weekends, im for months and seasons, and in der Nacht for night (am Montag, im Mai, in der Nacht).',
        'Build order numbers with -te for 1–19 and -ste for 20+, watching erste, dritte, siebte, achte (der dritte Mai, der zwanzigste Juni).',
        'Use der ...-e for today’s date, and always add -n after am for ON a date (Heute ist der dritte Mai. / Am dritten Mai.).',
      ],
      ne: [
        'बार र दिनको भागमा am, महिना र ऋतुमा im र रातमा मात्र in der Nacht लगाउनुहोस् (am Montag, im Mai, in der Nacht)।',
        '१–१९ मा -te र २० पछि -ste जोड्नुहोस्, अनि erste, dritte, siebte, achte याद राख्नुहोस् (der dritte Mai, der zwanzigste Juni)।',
        'आजको मितिमा der ...-e र "कुन मितिमा" भन्न am पछि सधैँ -n थप्नुहोस् (Heute ist der dritte Mai. / Am dritten Mai.)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'am, im, or in der?', ne: 'am, im कि in der?' },
        instruction: { en: 'Pick the right preposition for each day, part of day, month, or season.', ne: 'बार, महिना, ऋतु वा दिनको भागअनुसार सही शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Wir treffen uns',
          options: ['am', 'im', 'in der'],
          circled: 'am',
          after: 'Samstag.',
        },
        slashItems: [
          { id: '010-s1', before: 'Mein Kurs startet', options: ['am', 'im', 'in der'], correct: 'im', after: 'September.' },
          { id: '010-s2', before: 'Der Zug fährt', options: ['am', 'im', 'in der'], correct: 'in der', after: 'Nacht.' },
          { id: '010-s3', before: '', options: ['Am', 'Im', 'In der'], correct: 'Am', after: 'Wochenende schlafe ich lange.' },
          { id: '010-s4', before: '', options: ['Am', 'Im', 'In der'], correct: 'Im', after: 'Winter ist es in Deutschland kalt.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Say today’s date (der ...-e)', ne: 'आजको मिति लेख्नुहोस् (der ...-e)' },
        instruction: { en: 'Write the spoken ordinal word after der.', ne: 'der पछाडि मिल्ने क्रम नम्बर शब्दमा लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Heute ist der',
          cue: '2. Mai',
          answer: 'zweite Mai',
          after: '.',
        },
        transformItems: [
          { id: '010-t1', before: 'Heute ist der', cue: '1. April', accepted: ['erste April'], displayAnswer: 'erste April', after: '.' },
          { id: '010-t2', before: 'Heute ist der', cue: '3. Oktober', accepted: ['dritte Oktober'], displayAnswer: 'dritte Oktober', after: '.' },
          { id: '010-t3', before: 'Heute ist der', cue: '7. Juli', accepted: ['siebte Juli', 'siebente Juli'], displayAnswer: 'siebte Juli', after: '.' },
          { id: '010-t4', before: 'Heute ist der', cue: '20. Juni', accepted: ['zwanzigste Juni'], displayAnswer: 'zwanzigste Juni', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Say ON a date (am ...-en)', ne: 'कुन मितिमा (am ...-en) लेख्नुहोस्' },
        instruction: { en: 'Don’t forget the -n ending after am!', ne: 'am पछाडि -n थप्न नबिर्सनुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Der Test ist',
          cue: 'am 5. Mai',
          answer: 'am fünften Mai',
          after: '.',
        },
        transformItems: [
          { id: '010-t5', before: 'Mein Geburtstag ist', cue: 'am 1. Mai', accepted: ['am ersten Mai'], displayAnswer: 'am ersten Mai', after: '.' },
          { id: '010-t6', before: 'Die Party ist', cue: 'am 3. Juni', accepted: ['am dritten Juni'], displayAnswer: 'am dritten Juni', after: '.' },
          {
            id: '010-t7',
            before: 'Der Kurs beginnt',
            cue: 'am 8. März',
            accepted: ['am achten März', 'am achten Maerz'],
            displayAnswer: 'am achten März',
            after: '.',
          },
          {
            id: '010-t8',
            before: 'Wir fliegen',
            cue: 'am 21. Juli',
            accepted: ['am einundzwanzigsten Juli'],
            displayAnswer: 'am einundzwanzigsten Juli',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '010-own',
      cue: {
        en: 'Write one German sentence telling your birthday or a plan using am or im.',
        ne: 'आफ्नो जन्मदिन वा कुनै योजना बताउँदै am वा im राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Mein Geburtstag ist am zehnten Mai im Frühling.',
      placeholder: {
        en: 'e.g. Mein Geburtstag ist am ... / Am Samstag fahre ich ...',
        ne: 'जस्तै: Mein Geburtstag ist am ... / Am Samstag fahre ich ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:am|im|vom|zum|der|in\\s+der)\\b'],
          ['\\b(?:montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|wochenende|morgen|vormittag|mittag|nachmittag|abend|nacht|januar|februar|märz|maerz|april|mai|juni|juli|august|september|oktober|november|dezember|frühling|fruehling|sommer|herbst|winter)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Include am + a day/date or im + a month/season (e.g. Mein Geburtstag ist am dritten Mai).',
          ne: 'am + बार/मिति वा im + महिना/ऋतु राख्नुहोस् (जस्तै: Mein Geburtstag ist am dritten Mai)।',
        },
        success: {
          en: 'Perfect date German! Ready for any Goethe A1 form or birthday invite.',
          ne: 'एकदम सही मिति मिल्यो! अब गोएथे A1 फारम र जन्मदिन बताउन सजिलै सकिन्छ।',
        },
      },
    },
  },

  // ===========================================================================
  // CHAPTER 011 — Das Wort es: es ist, es gibt & Wetter
  // ===========================================================================
  {
    id: '011',
    number: 11,
    sectionId: 1,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Das Wort es: es ist, es gibt & Wetter',
    enTitle: "Using es for weather, feelings & 'there is'",
    neTitle: "मौसम, अनुभव र 'यहाँ छ' भन्न es को प्रयोग",
    enSubtitle: "Start weather, time, and 'there is/are' lines with es — and never drop it!",
    neSubtitle: "मौसम, समय र 'यहाँ छ' (es gibt) बताउँदा सधैँ es राखेर वाक्य सुरु गर्नुहोस्।",
    patternPreview: 'Es regnet. · Es ist kalt. · Hier gibt es einen Park.',
    sourceRef: 'A-Grammatik §3.7',
    thumbScene: 'weather-elements',
    searchTerms:
      "011 11 a1 das wort es: es ist, es gibt & wetter using es for weather, feelings & 'there is' मौसम, अनुभव र 'यहाँ छ' भन्न es को प्रयोग start weather, time, and 'there is/are' lines with es — and never drop it! मौसम, समय र 'यहाँ छ' (es gibt) बताउँदा सधैँ es राखेर वाक्य सुरु गर्नुहोस्। es regnet. · es ist kalt. · hier gibt es einen park. a-grammatik §3.7",
    colorKey: {
      aLabel: { en: 'Weather & states (Es regnet / ist)', ne: 'मौसम र अवस्था (Es regnet / ist)' },
      bLabel: { en: 'There is/are (es gibt + Akkusativ)', ne: 'यहाँ छ (es gibt + Akkusativ)' },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Es regnet. · Es ist kalt. · Wie geht es dir?',
          en: 'Use es for weather, clock time, and general states',
          ne: 'मौसम, समय र सामान्य अवस्था बताउन es चाहिन्छ',
        },
        explain: {
          en: 'German sentences always need a subject — so for weather, time, and "how are you?", German puts the little word es in charge.',
          ne: 'जर्मन वाक्यमा कर्ता अनिवार्य चाहिन्छ — त्यसैले मौसम, समय र सन्चो-बिसञ्चो बताउँदा सानो शब्द es कर्ता बनेर बस्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Es regnet',
                tone: 'a',
                arrow: { en: 'weather verb + es', ne: 'मौसममा es' },
                align: 'right',
                pos: 'top',
              },
              { text: ' heute, und ' },
              {
                text: 'es ist',
                tone: 'a',
                arrow: { en: 'es ist + weather', ne: 'es ist + अवस्था' },
                align: 'left',
              },
              { text: ' ziemlich kalt.' },
            ],
            gloss: {
              en: 'It is raining today, and it is pretty cold.',
              ne: 'आज पानी परिरहेको छ, र निकै जाडो छ।',
            },
          },
          {
            parts: [
              { text: 'Wie geht ' },
              {
                text: 'es',
                tone: 'a',
                arrow: { en: 'fixed in "how are you?"', ne: 'सन्चो-बिसञ्चोमा es' },
                align: 'right',
              },
              { text: ' dir? — Danke, mir geht ' },
              { text: 'es', tone: 'a' },
              { text: ' gut!' },
            ],
            gloss: {
              en: 'How are you? — Thanks, I am doing well!',
              ne: 'तिमीलाई कस्तो छ? — धन्यवाद, मलाई ठिक छ!',
            },
          },
        ],
        scene: 'weather-elements',
        sceneTone: 'a',
        build: {
          caption: { en: 'Everyday fixed es expressions', ne: 'दैनिक चल्ने es भएका वाक्यहरू' },
          headers: [
            { label: { en: 'Topic', ne: 'विषय' } },
            { label: { en: 'German with es', ne: 'es सहितको जर्मन' }, tone: 'a' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'Weather verbs' }, { text: 'Es regnet. / Es schneit. / Es donnert.', tone: 'a' }, { text: 'It rains / snows / thunders.' }],
            [{ text: 'Weather states' }, { text: 'Es ist sonnig / warm / windig / kalt.', tone: 'a' }, { text: 'It is sunny / warm / windy / cold.' }],
            [{ text: 'Clock time' }, { text: 'Es ist spät. / Es ist halb zehn.', tone: 'a' }, { text: 'It is late. / It is 9:30.' }],
            [{ text: 'Well-being' }, { text: 'Wie geht es Ihnen? — Es geht mir gut.', tone: 'a' }, { text: 'How are you? — I am fine.' }],
          ],
        },
        memo: {
          en: 'Nepali bridge: Nepali says पानी पर्दैछ or जाडो छ with zero "it". German ALWAYS needs es! Even when Heute jumps to slot 1, keep es right after the verb: say "Heute regnet es", never "Heute regnet".',
          ne: 'नेपाली र जर्मनको फरक: नेपालीमा "पानी पर्दैछ" वा "जाडो छ" भन्दा "यो" चाहिँदैन, तर जर्मनमा es अनिवार्य चाहिन्छ! Heute अगाडि आउँदा पनि "Heute regnet es" भन्नुहोस्, "Heute regnet" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Es schneit', tone: 'a' }, { text: ' in München schon im November.' }],
            gloss: { en: 'It already snows in Munich in November.', ne: 'म्युनिखमा नोभेम्बरमै हिउँ पर्छ।' },
          },
          {
            parts: [{ text: 'Es ist', tone: 'a' }, { text: ' heute zwanzig Grad warm und sehr sonnig.' }],
            gloss: { en: 'It is twenty degrees and very sunny today.', ne: 'आज बीस डिग्री छ र घाम राम्रो लागेको छ।' },
          },
          {
            parts: [{ text: 'Abends wird ' }, { text: 'es', tone: 'a' }, { text: ' schnell dunkel.' }],
            gloss: { en: 'In the evening it gets dark quickly.', ne: 'बेलुका छिट्टै अँध्यारो हुन्छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie ist das Wetter heute in Berlin?' }],
            gloss: { en: 'How is the weather in Berlin today?', ne: 'आज बर्लिनको मौसम कस्तो छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Es ist', tone: 'a' }, { text: ' windig und ' }, { text: 'es regnet', tone: 'a' }, { text: ' leicht.' }],
            gloss: { en: 'It is windy and raining lightly.', ne: 'हावा चलेको छ र हल्का पानी परिरहेको छ।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Schade! Hier in Kathmandu ' }, { text: 'ist es', tone: 'a' }, { text: ' total sonnig.' }],
            gloss: { en: 'Too bad! Here in Kathmandu it is totally sunny.', ne: 'अफसोस! यहाँ काठमाडौंमा त मज्जाले घाम लागेको छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Es gibt + Akkusativ (Singular & Plural)',
          en: 'One phrase es gibt covers both "there is" and "there are"',
          ne: 'एउटा होस् वा धेरै — "छ / छन्" भन्न सधैँ es gibt',
        },
        explain: {
          en: 'Use es gibt for both singular and plural "there is / there are": the verb ALWAYS stays gibt, and the noun after it takes Akkusativ.',
          ne: '"यहाँ छ" वा "यहाँ छन्" दुवैको लागि एउटै es gibt प्रयोग हुन्छ — भर्ब सधैँ gibt नै रहन्छ, र पछाडिको नाउन Akkusativ मा जान्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Es gibt',
                tone: 'b',
                arrow: { en: 'there is (always gibt)', ne: 'छ (सधैँ gibt)' },
                align: 'right',
                pos: 'top',
              },
              { text: ' hier ' },
              {
                text: 'einen',
                tone: 'b',
                arrow: { en: 'der -> einen (Akk.)', ne: 'der -> einen रूप' },
                align: 'left',
              },
              { text: ' großen Park.' },
            ],
            gloss: {
              en: 'There is a big park here.',
              ne: 'यहाँ एउटा ठूलो पार्क छ।',
            },
          },
          {
            parts: [
              { text: 'In Berlin ' },
              {
                text: 'gibt es',
                tone: 'b',
                arrow: { en: 'plural too — still gibt!', ne: 'धेरै भए पनि gibt!' },
                align: 'right',
              },
              { text: ' viele Cafés.' },
            ],
            gloss: {
              en: 'In Berlin there are many cafés.',
              ne: 'बर्लिनमा धेरै क्याफेहरू छन्।',
            },
          },
        ],
        scene: 'afternoon-park',
        sceneTone: 'b',
        build: {
          caption: { en: 'es gibt with singular & plural nouns', ne: 'एकवचन र बहुवचनमा es gibt' },
          headers: [
            { label: { en: 'Noun', ne: 'नाउन' } },
            { label: { en: 'es gibt + Akkusativ', ne: 'es gibt + Akkusativ रूप' }, tone: 'b' },
            { label: { en: 'Watch out', ne: 'ध्यान दिनुहोस्' } },
          ],
          rows: [
            [{ text: 'der Park (m.)' }, { text: 'Es gibt einen Park.', tone: 'b' }, { text: 'der -> einen (Akkusativ!)' }],
            [{ text: 'die Bäckerei (f.)' }, { text: 'Es gibt eine Bäckerei.', tone: 'b' }, { text: 'stays eine' }],
            [{ text: 'das Café (n.)' }, { text: 'Es gibt ein Café.', tone: 'b' }, { text: 'stays ein' }],
            [{ text: 'viele Museen (Pl.)' }, { text: 'Es gibt viele Museen.', tone: 'b' }, { text: 'still gibt — NEVER "geben"!' }],
          ],
        },
        memo: {
          en: 'Two golden es gibt habits: (1) Even for 100 things, the verb stays singular gibt — say "Es gibt viele Parks", never "Es geben viele Parks"; (2) Masculine nouns take einen / keinen: say "Es gibt einen Supermarkt", not "Es gibt ein Supermarkt".',
          ne: 'es gibt का दुई सुनौला नियम: (१) बहुवचनमा पनि भर्ब सधैँ gibt रहन्छ — "Es gibt viele Parks" भन्नुहोस्, "Es geben viele Parks" नभन्नुहोस्; (२) der शब्दमा einen लाग्छ: "Es gibt einen Supermarkt" भन्नुहोस्, "Es gibt ein Supermarkt" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Es gibt', tone: 'b' }, { text: ' in der Mensa heute leckeres Curry.' }],
            gloss: { en: 'There is tasty curry in the cafeteria today.', ne: 'आज क्यान्टिनमा मिठो करी छ।' },
          },
          {
            parts: [{ text: 'Gibt es', tone: 'b' }, { text: ' hier in der Nähe ' }, { text: 'einen', tone: 'b' }, { text: ' Geldautomaten?' }],
            gloss: { en: 'Is there an ATM nearby?', ne: 'के यहाँ नजिकै एटीएम छ?' },
          },
          {
            parts: [{ text: 'Es gibt', tone: 'b' }, { text: ' leider ' }, { text: 'keine', tone: 'b' }, { text: ' Tickets mehr.' }],
            gloss: { en: 'Unfortunately there are no tickets left.', ne: 'अफसोस, अब टिकट बाँकी छैनन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Entschuldigung, ' }, { text: 'gibt es', tone: 'b' }, { text: ' hier ' }, { text: 'eine', tone: 'b' }, { text: ' Apotheke?' }],
            gloss: { en: 'Excuse me, is there a pharmacy here?', ne: 'माफ गर्नुहोला, के यहाँ नजिकै फार्मेसी छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja! Gleich um die Ecke ' }, { text: 'gibt es', tone: 'b' }, { text: ' eine Apotheke und ' }, { text: 'einen', tone: 'b' }, { text: ' Supermarkt.' }],
            gloss: { en: 'Yes! Right around the corner there is a pharmacy and a supermarket.', ne: 'अँ! ठीक कुना घुम्नेबित्तिकै एउटा फार्मेसी र एउटा सुपरमार्केट छ।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Super, vielen Dank!' }],
            gloss: { en: 'Great, thank you very much!', ne: 'गजब, धेरै धन्यवाद!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Hier gibt es ... · Heute ist es ...',
          en: 'Never drop es when a place or time jumps to slot 1',
          ne: 'ठाउँ वा समय अगाडि आउँदा पनि es नहटाउनुहोस्',
        },
        explain: {
          en: 'When Hier, Heute, or In der Stadt moves to slot 1, es does not disappear — it simply steps right behind the verb.',
          ne: 'वाक्यको सुरुमा Hier, Heute वा In der Stadt राख्दा es हराउँदैन — त्यो भर्बको ठीक पछाडि बस्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Hier ' },
              {
                text: 'gibt es',
                tone: 'b',
                arrow: { en: 'keep es after gibt!', ne: 'gibt पछि es नछोड्नुहोस्!' },
                align: 'right',
              },
              { text: ' einen schönen Park.' },
            ],
            gloss: {
              en: 'Here there is a lovely park.',
              ne: 'यहाँ एउटा राम्रो पार्क छ।',
            },
          },
          {
            parts: [
              { text: 'Heute ' },
              {
                text: 'ist es',
                tone: 'a',
                arrow: { en: 'verb + es', ne: 'भर्ब + es' },
                align: 'right',
              },
              { text: ' endlich warm!' },
            ],
            gloss: {
              en: 'Today it is finally warm!',
              ne: 'आज बल्ल न्यानो भयो!',
            },
          },
        ],
        scene: 'directions-map',
        sceneTone: 'b',
        memo: {
          en: 'Very common beginner slip: dropping es after Hier or Heute! Always keep it glued right behind the verb: say "Hier gibt es ein Café" and "Heute ist es kalt", never "Hier gibt ein Café" or "Heute ist kalt".',
          ne: 'सुरुमा धेरैले गर्ने गल्ती: Hier वा Heute अगाडि आउँदा es छोडिदिने! es कहिल्यै नहटाउनुहोस्: "Hier gibt es ein Café" र "Heute ist es kalt" भन्नुहोस्, "Hier gibt ein Café" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'In meiner Straße ' }, { text: 'gibt es', tone: 'b' }, { text: ' zwei Bäckereien.' }],
            gloss: { en: 'On my street there are two bakeries.', ne: 'मेरो गल्लीमा दुईवटा बेकरी छन्।' },
          },
          {
            parts: [{ text: 'Am Nachmittag ' }, { text: 'regnet es', tone: 'a' }, { text: ' oft kurz.' }],
            gloss: { en: 'In the afternoon it often rains briefly.', ne: 'दिउँसो प्रायः एकछिन पानी पर्छ।' },
          },
          {
            parts: [{ text: 'Im Sommer ' }, { text: 'ist es', tone: 'a' }, { text: ' bis 21 Uhr hell.' }],
            gloss: { en: 'In summer it stays light until 9 p.m.', ne: 'गर्मीमा बेलुका ९ बजेसम्म उज्यालो रहन्छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was ' }, { text: 'gibt es', tone: 'b' }, { text: ' heute zum Abendessen?' }],
            gloss: { en: 'What is there for dinner today?', ne: 'आज बेलुकाको खानामा के छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Heute ' }, { text: 'gibt es', tone: 'b' }, { text: ' Gemüsesuppe und frisches Brot.' }],
            gloss: { en: 'Today there is vegetable soup and fresh bread.', ne: 'आज तरकारीको सुप र ताजा ब्रेड छ।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Perfekt! Draußen ' }, { text: 'ist es', tone: 'a' }, { text: ' ja richtig kalt.' }],
            gloss: { en: 'Perfect! Outside it is really cold after all.', ne: 'एकदम ठिक! बाहिर निकै जाडो छ नि।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use es as the fixed subject for weather, time, and well-being (Es regnet. / Wie geht es dir?).',
        'Use es gibt plus Akkusativ for both singular and plural "there is/are" — the verb always stays gibt (Es gibt einen Park und viele Cafés).',
        'Never drop es when a time or place starts the sentence (Hier gibt es ein Café. / Heute ist es warm.).',
      ],
      ne: [
        'मौसम, समय र सन्चो-बिसञ्चोमा es अनिवार्य कर्ता बन्छ (Es regnet. / Wie geht es dir?)।',
        'एकवचन र बहुवचन दुवैमा es gibt + Akkusativ लाग्छ र भर्ब सधैँ gibt रहन्छ (Es gibt einen Park und viele Cafés)।',
        'समय वा ठाउँ अगाडि आउँदा पनि es नहटाई भर्बपछि राख्नुहोस् (Hier gibt es ein Café. / Heute ist es warm.)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Weather & time with es', ne: 'मौसम र समयमा es छान्नुहोस्' },
        instruction: { en: 'Pick the natural German sentence with es.', ne: 'es सहितको सही रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Heute',
          options: ['regnet es', 'regnet'],
          circled: 'regnet es',
          after: 'stark.',
        },
        slashItems: [
          { id: '011-s1', before: 'Im Winter', options: ['ist kalt', 'ist es kalt'], correct: 'ist es kalt', after: 'in Berlin.' },
          { id: '011-s2', before: 'Hallo Jonas, wie geht', options: ['es dir', 'dir'], correct: 'es dir', after: '?' },
          { id: '011-s3', before: 'Draußen', options: ['schneit', 'schneit es'], correct: 'schneit es', after: 'schon wieder!' },
          { id: '011-s4', before: '', options: ['Es ist', 'Ist'], correct: 'Es ist', after: 'schon halb elf.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Move the place/time to slot 1', ne: 'ठाउँ वा समय अगाडि सारेर लेख्नुहोस्' },
        instruction: { en: 'Keep the verb in slot 2 and never drop es!', ne: 'भर्ब ठाउँ २ मा राख्नुहोस् र es नछोड्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Hier',
          cue: 'es gibt / ein Café',
          answer: 'gibt es ein Café',
          after: '.',
        },
        transformItems: [
          { id: '011-t1', before: 'In der Stadt', cue: 'es gibt / einen Park', accepted: ['gibt es einen Park'], displayAnswer: 'gibt es einen Park', after: '.' },
          { id: '011-t2', before: 'Heute', cue: 'es ist / sonnig', accepted: ['ist es sonnig'], displayAnswer: 'ist es sonnig', after: '.' },
          { id: '011-t3', before: 'In der Mensa', cue: 'es gibt / Suppe', accepted: ['gibt es Suppe'], displayAnswer: 'gibt es Suppe', after: '.' },
          { id: '011-t4', before: 'Am Abend', cue: 'es wird / kühl', accepted: ['wird es kühl', 'wird es kuehl'], displayAnswer: 'wird es kühl', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Master es gibt + Akkusativ', ne: 'es gibt + Akkusativ मिलाउनुहोस्' },
        instruction: { en: 'Watch out for singular gibt and masculine einen.', ne: 'सधैँ gibt र der शब्दमा einen ख्याल गर्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'In München',
          options: ['gibt es', 'geben es'],
          circled: 'gibt es',
          after: 'viele Parks.',
        },
        slashItems: [
          { id: '011-s5', before: 'Hier gibt es', options: ['ein', 'einen'], correct: 'einen', after: 'großen Supermarkt.' },
          { id: '011-s6', before: 'Im Viertel', options: ['gibt es', 'geben es', 'gibt'], correct: 'gibt es', after: 'drei tolle Cafés.' },
          { id: '011-s7', before: '', options: ['Gibt es', 'Gibt'], correct: 'Gibt es', after: 'hier eine U-Bahn-Station?' },
          { id: '011-s8', before: 'Es gibt leider', options: ['kein', 'keinen'], correct: 'keinen', after: 'Kaffee mehr.' },
        ],
      },
    ],
    yourTurn: {
      id: '011-own',
      cue: {
        en: 'Write one German sentence about today’s weather or something in your neighborhood using es (Es ist / Es regnet / Hier gibt es...).',
        ne: 'आजको मौसम वा आफ्नो टोलको बारेमा es (Es ist / Es regnet / Hier gibt es...) राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'In meiner Stadt gibt es einen schönen Park.',
      placeholder: {
        en: 'e.g. Heute ist es warm. / Hier gibt es ...',
        ne: 'जस्तै: Heute ist es warm. / Hier gibt es ...',
      },
      checkRule: {
        groups: [
          ['\\bes\\b'],
          ['\\b(?:ist|wird|regnet|schneit|donnert|blitzt|stürmt|stuermt|hagelt|gibt|geht)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Include es together with ist, regnet, schneit, wird, or gibt (e.g. Hier gibt es ein Café).',
          ne: 'es सँगै ist, regnet, schneit, wird वा gibt प्रयोग गर्नुहोस् (जस्तै: Hier gibt es ein Café)।',
        },
        success: {
          en: 'Great! You kept es right where German needs it.',
          ne: 'एकदम राम्रो! जर्मनले खोज्ने ठीक ठाउँमा es राख्नुभयो।',
        },
      },
    },
  },

  // ===========================================================================
  // CHAPTER 012 — gern, lieber, am liebsten & Häufigkeit
  // ===========================================================================
  {
    id: '012',
    number: 12,
    sectionId: 1,
    stage: 1,
    cefr: 'A1',
    deTitle: 'gern, lieber, am liebsten & Häufigkeit',
    enTitle: 'Saying what you like doing & how often',
    neTitle: 'मन पर्ने काम (gern) र कति पटक गर्नुहुन्छ',
    enSubtitle: "Add gern right after the action to say 'like doing', and place always/often/never cleanly.",
    neSubtitle: 'काम मन पर्छ भन्न gern जोड्नुहोस्, र immer, oft, manchmal, nie सही ठाउँमा राख्नुहोस्।',
    patternPreview: 'Ich koche gern · lieber Tee · immer, oft, manchmal, selten, nie',
    sourceRef: 'A-Grammatik §6.2, §4.2',
    thumbScene: 'gym-outdoors',
    searchTerms:
      "012 12 a1 gern, lieber, am liebsten & häufigkeit saying what you like doing & how often मन पर्ने काम (gern) र कति पटक गर्नुहुन्छ add gern right after the action to say 'like doing', and place always/often/never cleanly. काम मन पर्छ भन्न gern जोड्नुहोस्, र immer, oft, manchmal, nie सही ठाउँमा राख्नुहोस्। ich koche gern · lieber tee · immer, oft, manchmal, selten, nie a-grammatik §6.2, §4.2",
    colorKey: {
      aLabel: { en: 'Likes (gern / lieber / am liebsten)', ne: 'मन पर्ने क्रम (gern / lieber)' },
      bLabel: { en: 'Frequency (immer -> nie)', ne: 'कति पटक (immer देखि nie)' },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Verb + gern (= like doing)',
          en: 'Drop gern behind any verb to say you like doing it',
          ne: 'कुनै काम मन पर्छ भन्न भर्बपछि gern थप्नुहोस्',
        },
        explain: {
          en: 'Instead of saying "I like + verb", German keeps the action verb in slot 2 and simply adds gern (or gerne) right after it.',
          ne: 'कुनै काम गर्न मन पर्छ भन्न जर्मनमा मुख्य कामको भर्ब ठाउँ २ मा राखेर त्यसको पछाडि सानो शब्द gern (वा gerne) थपिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich koche ' },
              {
                text: 'gern',
                tone: 'a',
                arrow: { en: 'like cooking!', ne: 'पकाउन मन पर्छ!' },
                align: 'right',
              },
              { text: ' für meine Freunde.' },
            ],
            gloss: {
              en: 'I like cooking for my friends.',
              ne: 'मलाई साथीहरूको लागि पकाउन मन पर्छ।',
            },
          },
          {
            parts: [
              { text: 'Tobias wartet ' },
              {
                text: 'nicht gern',
                tone: 'a',
                arrow: { en: 'dislikes waiting', ne: 'पर्खिन मन पर्दैन' },
                align: 'right',
              },
              { text: ' im Regen.' },
            ],
            gloss: {
              en: 'Tobias does not like waiting in the rain.',
              ne: 'तोबियासलाई पानीमा पर्खिन मन पर्दैन।',
            },
          },
        ],
        scene: 'kitchen-cooking',
        sceneTone: 'a',
        build: {
          caption: { en: 'Action verb + gern / nicht gern', ne: 'भर्ब + gern / nicht gern' },
          headers: [
            { label: { en: 'Like doing', ne: 'मन पर्ने काम' }, tone: 'a' },
            { label: { en: 'Not a fan of', ne: 'मन नपर्ने काम' } },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'Ich koche gern.', tone: 'a' }, { text: 'Ich koche nicht gern.' }, { text: 'I (don’t) like cooking.' }],
            [{ text: 'Sie liest gern.', tone: 'a' }, { text: 'Sie liest nicht gern.' }, { text: 'She (doesn’t) like reading.' }],
            [{ text: 'Wir reisen gern.', tone: 'a' }, { text: 'Wir reisen nicht gern.' }, { text: 'We (don’t) like traveling.' }],
            [{ text: 'Er tanzt gern.', tone: 'a' }, { text: 'Er tanzt nicht gern.' }, { text: 'He (doesn’t) like dancing.' }],
          ],
        },
        memo: {
          en: 'Nepali bridge: Nepali uses मलाई ... मन पर्छ; German is even faster — just drop gern behind any action verb! Say "Ich tanze gern", never "Ich mag tanzen" (use mögen for things: "Ich mag Kaffee"). Both gern and gerne are 100% natural!',
          ne: 'नेपाली र जर्मन: नेपालीमा "मलाई ... मन पर्छ" भन्छौँ, तर जर्मन झन् छिटो छ — जुनसुकै कामको भर्बपछि gern राखिदिनुहोस्! "Ich tanze gern" भन्नुहोस्, "Ich mag tanzen" नभन्नुहोस् (mögen सामानमा लाग्छ: "Ich mag Kaffee")। gern र gerne दुवै बराबर चल्छन्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Lakshmi lernt ' }, { text: 'gern', tone: 'a' }, { text: ' neue Sprachen.' }],
            gloss: { en: 'Lakshmi likes learning new languages.', ne: 'लक्ष्मीलाई नयाँ भाषा सिक्न मन पर्छ।' },
          },
          {
            parts: [{ text: 'Spielst du ' }, { text: 'gern', tone: 'a' }, { text: ' Badminton?' }],
            gloss: { en: 'Do you like playing badminton?', ne: 'तिमीलाई ब्याडमिन्टन खेल्न मन पर्छ?' },
          },
          {
            parts: [{ text: 'Ich stehe morgens ' }, { text: 'nicht gern', tone: 'a' }, { text: ' früh auf.' }],
            gloss: { en: 'I do not like getting up early in the morning.', ne: 'मलाई बिहान सबेरै उठ्न मन पर्दैन।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was machst du ' }, { text: 'gern', tone: 'a' }, { text: ' in deiner Freizeit?' }],
            gloss: { en: 'What do you like doing in your free time?', ne: 'फुर्सदको समयमा तिमीलाई के गर्न मन पर्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich fotografiere ' }, { text: 'gern', tone: 'a' }, { text: ' und koche ' }, { text: 'gern', tone: 'a' }, { text: ' mit Freunden.' }],
            gloss: { en: 'I like taking photos and cooking with friends.', ne: 'मलाई फोटो खिच्न र साथीहरूसँग पकाउन मन पर्छ।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Cool! Ich koche auch sehr ' }, { text: 'gern', tone: 'a' }, { text: '!' }],
            gloss: { en: 'Cool! I really like cooking too!', ne: 'गजब! मलाई पनि पकाउन एकदम मन पर्छ!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'gern -> lieber -> am liebsten',
          en: 'Step up your likes: like, prefer, favorite',
          ne: 'मन पर्ने क्रम: gern -> lieber -> am liebsten',
        },
        explain: {
          en: 'Compare favorites cleanly with three irregular steps: gern (like), lieber (prefer), and am liebsten (like most of all).',
          ne: 'मन पर्ने कुरा तुलना गर्न तीन खुड्किला छन्: gern (मन पर्छ), lieber (अझ बढी मन पर्छ) र am liebsten (सबैभन्दा धेरै मन पर्छ)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich trinke ' },
              {
                text: 'gern',
                tone: 'a',
                arrow: { en: 'like', ne: 'मन पर्छ' },
                align: 'right',
                pos: 'top',
              },
              { text: ' Kaffee, aber ' },
              {
                text: 'lieber',
                tone: 'a',
                arrow: { en: 'prefer', ne: 'अझ मन पर्छ' },
                align: 'left',
              },
              { text: ' Chai.' },
            ],
            gloss: {
              en: 'I like drinking coffee, but I prefer chai.',
              ne: 'मलाई कफी खान मन पर्छ, तर चिया अझ बढी मन पर्छ।',
            },
          },
          {
            parts: [
              {
                text: 'Am liebsten',
                tone: 'a',
                arrow: { en: 'favorite (slot 1!)', ne: 'सबैभन्दा मन पर्ने!' },
                align: 'right',
              },
              { text: ' esse ich Momos!' },
            ],
            gloss: {
              en: 'Most of all I love eating momos!',
              ne: 'सबैभन्दा धेरै मलाई म:म खान मन पर्छ!',
            },
          },
        ],
        scene: 'choice-coffee-tea',
        sceneTone: 'a',
        build: {
          caption: { en: 'The three steps of liking', ne: 'मन पर्ने तीन खुड्किला' },
          headers: [
            { label: { en: 'Level', ne: 'तह' } },
            { label: { en: 'German', ne: 'जर्मन' }, tone: 'a' },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'Like' }, { text: 'gern', tone: 'a' }, { text: 'Ich fahre gern Fahrrad.' }],
            [{ text: 'Prefer' }, { text: 'lieber', tone: 'a' }, { text: 'Bei Regen fahre ich lieber Bus.' }],
            [{ text: 'Favorite' }, { text: 'am liebsten', tone: 'a' }, { text: 'Am liebsten gehe ich zu Fuß.' }],
          ],
        },
        memo: {
          en: 'Notice gern changes completely to lieber and am liebsten — never say "gerner" or "am gernsten"! And if you start with Am liebsten for extra punch, keep the verb in slot 2: "Am liebsten höre ich Musik."',
          ne: 'gern को तुलना गर्दा शब्द नै बदलिन्छ: gern -> lieber -> am liebsten — "gerner" वा "am gernsten" नभन्नुहोस्! अनि Am liebsten बाट वाक्य सुरु गर्दा भर्ब ठाउँ २ मै रहन्छ ("Am liebsten höre ich Musik.")।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Trinkst du ' }, { text: 'lieber', tone: 'a' }, { text: ' Tee oder Kaffee?' }],
            gloss: { en: 'Do you prefer drinking tea or coffee?', ne: 'तिमीलाई चिया बढी मन पर्छ कि कफी?' },
          },
          {
            parts: [{ text: 'Hannah schwimmt ' }, { text: 'gern', tone: 'a' }, { text: ', aber ' }, { text: 'am liebsten', tone: 'a' }, { text: ' wandert sie in den Bergen.' }],
            gloss: { en: 'Hannah likes swimming, but most of all she loves hiking in the mountains.', ne: 'हन्नालाई पौडी खेल्न मन पर्छ, तर सबैभन्दा धेरै पहाडमा हाइकिङ गर्न मन पर्छ।' },
          },
          {
            parts: [{ text: 'Heute bleibe ich ' }, { text: 'lieber', tone: 'a' }, { text: ' zu Hause.' }],
            gloss: { en: 'Today I would rather stay at home.', ne: 'आज चाहिँ म घरमै बस्न रुचाउँछु।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Gehen wir ins Kino oder essen wir ' }, { text: 'lieber', tone: 'a' }, { text: ' etwas?' }],
            gloss: { en: 'Should we go to the cinema or would you rather eat something?', ne: 'फिल्म हेर्न जाऔँ कि बरु केही खाऔँ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich habe Hunger — ich esse ' }, { text: 'lieber', tone: 'a' }, { text: ' erst etwas!' }],
            gloss: { en: 'I am hungry — I would rather eat something first!', ne: 'मलाई भोक लागेको छ — पहिले केही खान्छु नि!' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Okay, was isst du ' }, { text: 'am liebsten', tone: 'a' }, { text: '?' }],
            gloss: { en: 'Okay, what do you like eating most?', ne: 'हुन्छ, तिमीलाई सबैभन्दा धेरै के खान मन पर्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Am liebsten', tone: 'a' }, { text: ' Pasta oder Momos!' }],
            gloss: { en: 'Most of all pasta or momos!', ne: 'सबैभन्दा धेरै पास्ता वा म:म!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'immer · meistens · oft · manchmal · selten · nie',
          en: 'How often: from always (100%) down to never (0%)',
          ne: 'कति पटक: सधैँ (immer) देखि कहिल्यै होइन (nie) सम्म',
        },
        explain: {
          en: 'Place frequency words right after the verb (or right after the subject when inverted) — or put them in slot 1 for emphasis.',
          ne: 'कति पटक भन्ने शब्द (immer, oft, manchmal, nie...) सामान्यतया भर्बको ठीक पछाडि राखिन्छ, वा जोड दिन ठाउँ १ मा पनि राख्न सकिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich gehe ' },
              {
                text: 'oft',
                tone: 'b',
                arrow: { en: 'often (after verb)', ne: 'प्रायः (भर्बपछि)' },
                align: 'right',
                pos: 'top',
              },
              { text: ' joggen, aber ' },
              {
                text: 'nie',
                tone: 'b',
                arrow: { en: 'never (0%)', ne: 'कहिल्यै होइन' },
                align: 'left',
              },
              { text: ' im Regen.' },
            ],
            gloss: {
              en: 'I often go jogging, but never in the rain.',
              ne: 'म प्रायः जगिङ जान्छु, तर पानीमा कहिल्यै जान्नँ।',
            },
          },
          {
            parts: [
              {
                text: 'Manchmal',
                tone: 'b',
                arrow: { en: 'slot 1 (verb 2nd!)', ne: 'ठाउँ १ (भर्ब दोस्रो!)' },
                align: 'right',
              },
              { text: ' trainieren wir zusammen im Park.' },
            ],
            gloss: {
              en: 'Sometimes we work out together in the park.',
              ne: 'कहिलेकाहीँ हामी पार्कमा सँगै व्यायाम गर्छौँ।',
            },
          },
        ],
        scene: 'gym-outdoors',
        sceneTone: 'b',
        build: {
          caption: { en: 'Frequency ladder: 100% down to 0%', ne: 'कति पटकको सिँढी: १००% देखि ०% सम्म' },
          headers: [
            { label: { en: 'How often', ne: 'कति पटक' } },
            { label: { en: 'German', ne: 'जर्मन शब्द' }, tone: 'b' },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: '100% always' }, { text: 'immer', tone: 'b' }, { text: 'Ich frühstücke immer.' }],
            [{ text: '~80% mostly' }, { text: 'meistens', tone: 'b' }, { text: 'Meistens trinke ich Tee.' }],
            [{ text: '~60% often' }, { text: 'oft', tone: 'b' }, { text: 'Wir kochen oft zusammen.' }],
            [{ text: '~40% sometimes' }, { text: 'manchmal', tone: 'b' }, { text: 'Manchmal gehe ich ins Kino.' }],
            [{ text: '~15% rarely' }, { text: 'selten', tone: 'b' }, { text: 'Er fährt selten Auto.' }],
            [{ text: '0% never' }, { text: 'nie', tone: 'b' }, { text: 'Sie kommt nie zu spät.' }],
          ],
        },
        memo: {
          en: 'Never double-negate with nie! Because nie already means "never", say "Ich trinke nie Cola", never "Ich trinke nicht nie Cola".',
          ne: 'nie सँग कहिल्यै nicht नथप्नुहोस्! nie आफैँमा नेगेटिभ हो: "Ich trinke nie Cola" भन्नुहोस्, "Ich trinke nicht nie Cola" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Jonas ist ' }, { text: 'immer', tone: 'b' }, { text: ' pünktlich.' }],
            gloss: { en: 'Jonas is always on time.', ne: 'जोनस सधैँ समयमै आउँछ।' },
          },
          {
            parts: [{ text: 'Wir essen ' }, { text: 'selten', tone: 'b' }, { text: ' Fast Food.' }],
            gloss: { en: 'We rarely eat fast food.', ne: 'हामी फास्ट फुड बिरलै खान्छौँ।' },
          },
          {
            parts: [{ text: 'Meistens', tone: 'b' }, { text: ' fahre ich mit dem Fahrrad zur Uni.' }],
            gloss: { en: 'Mostly I ride my bike to university.', ne: 'प्रायः म साइकलमा युनिभर्सिटी जान्छु।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie oft machst du Sport, Ben?' }],
            gloss: { en: 'How often do you exercise, Ben?', ne: 'बेन, तिमी कति पटक एक्सरसाइज गर्छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich gehe ' }, { text: 'oft', tone: 'b' }, { text: ' laufen — dreimal pro Woche! Und ' }, { text: 'manchmal', tone: 'b' }, { text: ' schwimme ich.' }],
            gloss: { en: 'I often go running — three times a week! And sometimes I swim.', ne: 'म प्रायः दौडिन जान्छु — हप्तामा तीनचोटि! अनि कहिलेकाहीँ पौडी खेल्छु।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Wow, super! Ich bin nach der Arbeit ' }, { text: 'meistens', tone: 'b' }, { text: ' zu müde.' }],
            gloss: { en: 'Wow, awesome! I am mostly too tired after work.', ne: 'वाह, गजब! म त कामपछि प्रायः धेरै थाकेको हुन्छु।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Add gern right behind any action verb to say you like doing it, and nicht gern for dislikes (Ich koche gern).',
        'Step up preferences with the irregular trio gern, lieber, am liebsten (Ich trinke lieber Tee, aber am liebsten Chai).',
        'Place frequency words like immer, oft, manchmal, selten, nie right after the verb or in slot 1 (Manchmal gehe ich joggen).',
      ],
      ne: [
        'कुनै काम मन पर्छ भन्न भर्बपछि gern र मन पर्दैन भन्न nicht gern जोड्नुहोस् (Ich koche gern)।',
        'मन पर्ने क्रम बताउन gern, lieber र am liebsten प्रयोग गर्नुहोस् (Ich trinke lieber Tee, aber am liebsten Chai)।',
        'immer, oft, manchmal, selten, nie लाई भर्बपछि वा ठाउँ १ मा राख्नुहोस् (Manchmal gehe ich joggen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Say what you like doing', ne: 'मन पर्ने काम छान्नुहोस्' },
        instruction: { en: 'Pick the natural German phrase using gern, lieber, or am liebsten.', ne: 'gern, lieber वा am liebsten को सही प्रयोग छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich',
          options: ['koche gern', 'mag kochen'],
          circled: 'koche gern',
          after: 'für meine Freunde.',
        },
        slashItems: [
          { id: '012-s1', before: 'Lakshmi', options: ['tanzt gern', 'mag tanzen'], correct: 'tanzt gern', after: 'auf Partys.' },
          { id: '012-s2', before: 'Ich trinke Kaffee, aber Tee trinke ich noch', options: ['gerner', 'lieber'], correct: 'lieber', after: '.' },
          { id: '012-s3', before: '', options: ['Am liebsten', 'Am gernsten'], correct: 'Am liebsten', after: 'wandere ich in den Bergen.' },
          { id: '012-s4', before: 'Jonas putzt', options: ['nicht gern', 'kein gern'], correct: 'nicht gern', after: 'das Bad.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Build gern / lieber / am liebsten lines', ne: 'gern / lieber / am liebsten बाट वाक्य बनाउनुहोस्' },
        instruction: { en: 'Rewrite the cue using the right preference word.', ne: 'संकेतअनुसार मन पर्ने सही शब्द राखेर लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich',
          cue: 'lesen / gern',
          answer: 'lese gern',
          after: 'Romane.',
        },
        transformItems: [
          { id: '012-t1', before: 'Lena', cue: 'hören / gern', accepted: ['hört gern', 'hört gerne', 'hoert gern', 'hoert gerne'], displayAnswer: 'hört gern', after: 'Podcasts.' },
          { id: '012-t2', before: 'Ich trinke', cue: 'prefer -> Tee', accepted: ['lieber Tee'], displayAnswer: 'lieber Tee', after: 'als Kaffee.' },
          { id: '012-t3', before: '', cue: 'favorite -> ich / kochen', accepted: ['Am liebsten koche ich', 'am liebsten koche ich', 'Ich koche am liebsten'], displayAnswer: 'Am liebsten koche ich', after: 'Dal Bhat.' },
          { id: '012-t4', before: 'Tobias', cue: 'warten / nicht gern', accepted: ['wartet nicht gern', 'wartet nicht gerne'], displayAnswer: 'wartet nicht gern', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Choose the right frequency word', ne: 'सही कति पटक शब्द छान्नुहोस्' },
        instruction: { en: 'Match the percentage or situation to immer, meistens, oft, manchmal, selten, or nie.', ne: 'सन्दर्भ वा प्रतिशतअनुसार सही शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '(0%) Ich trinke',
          options: ['nie', 'nicht nie', 'immer'],
          circled: 'nie',
          after: 'Cola.',
        },
        slashItems: [
          { id: '012-s5', before: '(100%) Meine Oma ruft sonntags', options: ['immer', 'selten', 'nie'], correct: 'immer', after: 'an.' },
          { id: '012-s6', before: '(~40%)', options: ['Manchmal', 'Nie', 'Immer'], correct: 'Manchmal', after: 'gehen wir nach dem Kurs ins Café.' },
          { id: '012-s7', before: '(~15%) Mia fährt nur', options: ['oft', 'selten', 'meistens'], correct: 'selten', after: 'Taxi — sie nimmt das Fahrrad.' },
          { id: '012-s8', before: '(~80%)', options: ['Meistens', 'Nie', 'Selten'], correct: 'Meistens', after: 'koche ich abends selbst.' },
        ],
      },
    ],
    yourTurn: {
      id: '012-own',
      cue: {
        en: 'Write one German sentence about something you like doing (gern / lieber / am liebsten) or how often you do it (immer / oft / manchmal / nie).',
        ne: 'तपाईंलाई मन पर्ने काम (gern / lieber / am liebsten) वा कति पटक गर्नुहुन्छ (immer / oft / manchmal / nie) राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich koche sehr gern und gehe oft im Park spazieren.',
      placeholder: {
        en: 'e.g. Ich höre gern Musik und ... / Am liebsten ...',
        ne: 'जस्तै: Ich höre gern Musik und ... / Am liebsten ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:gern|gerne|lieber|am\\s+liebsten|immer|meistens|oft|manchmal|selten|nie)\\b'],
          ['\\b(?:ich|du|er|sie|es|wir|ihr|mein|meine|der|die|das|ein|eine|jonas|lena|tobias|lakshmi|mia|ben|hannah|lukas)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Include gern, lieber, am liebsten, or a frequency word (immer, oft, manchmal, nie) in your sentence.',
          ne: 'वाक्यमा gern, lieber, am liebsten वा immer, oft, manchmal, nie मध्ये कुनै शब्द राख्नुहोस्।',
        },
        success: {
          en: 'Section 01 complete! Say your sentence aloud — you are already speaking real German!',
          ne: 'सेक्सन ०१ पूरा भयो! आफ्नो वाक्य एकचोटि मुखले भन्नुहोस् — तपाईं साँच्चैको जर्मन बोल्न थालिसक्नुभयो!',
        },
      },
    },
  },
]
