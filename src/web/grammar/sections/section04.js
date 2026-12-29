// German Essential Grammar — Section 04: Dativ, Reflexivverben, Präpositionen & Vergangenheit (Chapters 034–045)
// Target language: contemporary German (A2). Supporting languages: everyday English & natural Kathmandu Nepali.

export const chapters = [
  // =========================================================================
  // CHAPTER 034 — Dativ: Wem? (dem, der, dem, den + -n)
  // =========================================================================
  {
    id: '034',
    number: 34,
    sectionId: 4,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Dativ: Wem? (dem, der, dem, den + -n)',
    enTitle: "Dativ: the 'to whom / for whom' receiver case",
    neTitle: 'Dativ केस: कसलाई? (dem, der, dem, den + -n)',
    enSubtitle: 'Switch all four articles in Dativ (dem, der, dem, den) and add -n to plural nouns.',
    neSubtitle: 'Dativ मा चारै आर्टिकल बदलिन्छन् (dem, der, dem, den) र प्लुरल नाउनमा -n थपिन्छ।',
    patternPreview: 'der/das -> dem · die -> der · Plural -> den (+ -n: den Kindern)',
    sourceRef: 'A-Grammatik §2.3, B-Grammatik §2.3',
    thumbScene: 'celebration-gift',
    searchTerms:
      "034 34 a2 dativ: wem? (dem, der, dem, den + -n) dativ: the 'to whom / for whom' receiver case dativ केस: कसलाई? (dem, der, dem, den + -n) switch all four articles in dativ (dem, der, dem, den) and add -n to plural nouns. dativ मा चारै आर्टिकल बदलिन्छन् (dem, der, dem, den) र प्लुरल नाउनमा -n थपिन्छ। der/das -> dem · die -> der · plural -> den (+ -n: den kindern) a-grammatik §2.3, b-grammatik §2.3",
    colorKey: {
      aLabel: {
        en: 'Singular Dativ (dem / der / einem / einer)',
        ne: 'सिंगुलर Dativ (dem / der / einem / einer)',
      },
      bLabel: {
        en: 'Plural Dativ (den + noun-n)',
        ne: 'प्लुरल Dativ (den + नाउनमा -n)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'der/das -> dem · die -> der',
          en: 'The singular Dativ chime: dem, der, dem',
          ne: 'सिंगुलर Dativ को ताल: dem, der, dem',
        },
        explain: {
          en: 'When a person or thing answers "to whom?" (Wem?), der and das both become dem, and die becomes der.',
          ne: '"कसलाई?" (Wem?) भन्ने जवाफ आउँदा der र das दुवै dem बन्छन्, अनि die चाहिँ der बन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi bringt ' },
              {
                text: 'dem Gast',
                tone: 'a',
                arrow: { en: 'der -> dem', ne: 'der बाट dem' },
                align: 'right',
              },
              { text: ' einen Tee.' },
            ],
            gloss: {
              en: 'Lakshmi brings the guest a tea.',
              ne: 'लक्ष्मीले पाहुनालाई चिया ल्याइदिन्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Jonas hilft ' },
              {
                text: 'der Frau',
                tone: 'a',
                arrow: { en: 'die -> der', ne: 'die बाट der' },
                align: 'right',
              },
              { text: ' und ' },
              {
                text: 'dem Kind',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'das -> dem', ne: 'das बाट dem' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas helps the woman and the child.',
              ne: 'जोनसले महिलालाई र बच्चालाई मद्दत गर्छन्।',
            },
          },
        ],
        scene: 'celebration-gift',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Memorize the 4-letter Dativ chime: m-r-m-n',
            ne: 'Dativ को ४-अक्षरे ताल याद राख्नुहोस्: m-r-m-n',
          },
          headers: [
            { label: { en: 'Gender', ne: 'जेन्डर' } },
            { label: { en: 'Nominativ', ne: 'Nominativ रूप' } },
            { label: { en: 'Dativ (the)', ne: 'Dativ (निश्चित)' }, tone: 'a' },
            { label: { en: 'Dativ (ein- / mein-)', ne: 'Dativ (एउटा / mein-)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'der (m)' }, { text: 'der Mann' }, { text: 'dem Mann', tone: 'a' }, { text: 'einem Mann', tone: 'a' }],
            [{ text: 'die (f)' }, { text: 'die Frau' }, { text: 'der Frau', tone: 'a' }, { text: 'einer Frau', tone: 'a' }],
            [{ text: 'das (n)' }, { text: 'das Kind' }, { text: 'dem Kind', tone: 'a' }, { text: 'einem Kind', tone: 'a' }],
            [{ text: 'die (Pl.)' }, { text: 'die Kinder' }, { text: 'den Kindern', tone: 'b' }, { text: 'meinen Kindern', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali superpower: Dativ answers "to whom?" — almost everywhere Nepali attaches -lai to a receiver, German uses Dativ. Watch feminine die -> der! Say "Ich helfe der Frau", not "Ich helfe die Frau."',
          ne: 'नेपाली बोल्नेलाई ठूलो फाइदा: जहाँ नेपालीमा "-लाई" लाग्छ (साथीलाई, आमालाई, बच्चालाई), त्यहाँ जर्मनमा प्रायः Dativ आउँछ! स्त्रीलिङ्ग die चाहिँ der बन्छ: "Ich helfe der Frau" भन्नुहोस्, "Ich helfe die Frau" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Der Kellner bringt ' }, { text: 'dem Mann', tone: 'a' }, { text: ' die Speisekarte.' }],
            gloss: { en: 'The waiter brings the man the menu.', ne: 'वेटरले ती मान्छेलाई मेनु ल्याइदिन्छन्।' },
          },
          {
            parts: [{ text: 'Lena schenkt ' }, { text: 'einer Freundin', tone: 'a' }, { text: ' Blumen.' }],
            gloss: { en: 'Lena gives a friend flowers.', ne: 'लेनाले एक जना साथीलाई फूल उपहार दिन्छिन्।' },
          },
          {
            parts: [{ text: 'Der Hund gehört ' }, { text: 'einem Mädchen', tone: 'a' }, { text: ' aus dem Kurs.' }],
            gloss: { en: 'The dog belongs to a girl from the course.', ne: 'यो कुकुर कोर्सकी एउटी केटीको हो।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wem schenkst du das Buch?' }],
            gloss: { en: 'Who are you giving the book to?', ne: 'तिमी यो किताब कसलाई उपहार दिँदैछौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich schenke es ' }, { text: 'einer Freundin', tone: 'a' }, { text: ' aus dem Deutschkurs.' }],
            gloss: { en: 'I am giving it to a friend from the German course.', ne: 'म जर्मन कोर्सकी एक जना साथीलाई दिँदैछु।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Plural im Dativ: den + -n',
          en: 'Plural Dativ adds -n to the noun too',
          ne: 'प्लुरल Dativ मा नाउनको अन्त्यमा पनि -n थपिन्छ',
        },
        explain: {
          en: 'In plural Dativ, die becomes den and the noun itself gets an extra -n — unless it already ends in -n or -s.',
          ne: 'प्लुरल Dativ मा die बदलिएर den हुन्छ र नाउनमा पनि -n थपिन्छ — तर पहिले नै -n वा -s मा टुङ्गिने शब्दमा थप्नु पर्दैन।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi spricht mit ' },
              {
                text: 'den Gästen',
                tone: 'b',
                arrow: { en: 'den + -n', ne: 'den + नाउनमा -n' },
                align: 'right',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi is talking with the guests.',
              ne: 'लक्ष्मी पाहुनाहरूसँग कुरा गर्दैछिन्।',
            },
          },
          {
            parts: [
              { text: 'Wir spielen mit ' },
              {
                text: 'den Kindern',
                tone: 'b',
                arrow: { en: 'Kinder + -n', ne: 'Kinder मा -n' },
                align: 'right',
              },
              { text: ' und ' },
              {
                text: 'den Autos',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'no -n after -s', ne: '-s पछि -n लाग्दैन' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We play with the children and the toy cars.',
              ne: 'हामी बच्चाहरू र खेलौना गाडीहरूसँग खेल्छौं।',
            },
          },
        ],
        scene: 'group-gathering',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'When to add -n to plural nouns',
            ne: 'प्लुरल नाउनमा कहिले -n थप्ने',
          },
          headers: [
            { label: { en: 'Plural (Nominativ)', ne: 'प्लुरल (Nominativ)' } },
            { label: { en: 'Plural (Dativ)', ne: 'प्लुरल (Dativ)' }, tone: 'b' },
            { label: { en: 'Why?', ne: 'किन?' } },
          ],
          rows: [
            [{ text: 'die Freunde' }, { text: 'den Freunden', tone: 'b' }, { text: 'add -n' }],
            [{ text: 'die Kinder' }, { text: 'den Kindern', tone: 'b' }, { text: 'add -n' }],
            [{ text: 'die Frauen' }, { text: 'den Frauen', tone: 'b' }, { text: 'already ends in -n' }],
            [{ text: 'die Autos' }, { text: 'den Autos', tone: 'b' }, { text: 'ends in -s -> no -n' }],
          ],
        },
        memo: {
          en: 'Don\'t forget the double signal in plural Dativ: den on the article AND -n on the noun! Say "mit den Kindern", not "mit den Kinder."',
          ne: 'प्लुरल Dativ मा दुवै ठाउँमा ध्यान दिनुहोस्: आर्टिकलमा den र नाउनमा -n! "mit den Kindern" भन्नुहोस्, "mit den Kinder" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Die Suppe schmeckt ' }, { text: 'den Leuten', tone: 'b' }, { text: ' sehr gut.' }],
            gloss: { en: 'The people really like the soup.', ne: 'मान्छेहरूलाई सुप एकदम मिठो लाग्छ।' },
          },
          {
            parts: [{ text: 'Tobias spricht mit ' }, { text: 'den Nachbarn', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Tobias is talking with the neighbors.', ne: 'तोबियस छिमेकीहरूसँग कुरा गर्दैछन्।' },
          },
          {
            parts: [{ text: 'Wir treffen uns nach ' }, { text: 'den Kursen', tone: 'b' }, { text: ' im Café.' }],
            gloss: { en: 'We meet in the café after the classes.', ne: 'हामी क्लासहरू सकिएपछि क्याफेमा भेट्छौं।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Gehst du heute mit ' }, { text: 'den Kollegen', tone: 'b' }, { text: ' essen?' }],
            gloss: { en: 'Are you going out to eat with the colleagues today?', ne: 'के तिमी आज सहकर्मीहरूसँग खाना खान जाँदैछौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, und später helfe ich ' }, { text: 'den Kindern', tone: 'b' }, { text: ' bei Mathe.' }],
            gloss: { en: 'Yes, and later I am helping the kids with math.', ne: 'हो, अनि पछि म बच्चाहरूलाई गणितमा सघाउँछु।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'meinem, meiner, diesem, welcher',
          en: 'The same endings work on possessives & dieser',
          ne: 'मेरो/तिम्रो र dieser/welcher मा पनि उही अन्त्य',
        },
        explain: {
          en: 'Put the exact same -em, -er, -em, -en endings onto mein, dein, kein, dies-, and welch-.',
          ne: 'mein, dein, kein, dies- र welch- सबैमा ठ्याक्कै उही -em, -er, -em, -en अन्त्य जोडिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich danke ' },
              {
                text: 'meinem Bruder',
                tone: 'a',
                arrow: { en: 'mein + -em', ne: 'mein मा -em' },
                align: 'right',
              },
              { text: ' und ' },
              {
                text: 'meiner Schwester',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'mein + -er', ne: 'mein मा -er' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I thank my brother and my sister.',
              ne: 'म मेरो भाइ र बहिनीलाई धन्यवाद दिन्छु।',
            },
          },
          {
            parts: [
              { text: 'Mit ' },
              {
                text: 'diesen Freunden',
                tone: 'b',
                arrow: { en: 'dies- + -en, + -n', ne: 'dies- मा -en र -n' },
                align: 'right',
              },
              { text: ' lache ich immer.' },
            ],
            gloss: {
              en: 'With these friends I always laugh.',
              ne: 'यी साथीहरूसँग म सधैँ हाँसिरहन्छु।',
            },
          },
        ],
        scene: 'thank-you-cup',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'One Dativ ending pattern for all article words',
            ne: 'सबै आर्टिकल शब्दका लागि एउटै Dativ प्याटर्न',
          },
          headers: [
            { label: { en: 'Base', ne: 'मूल शब्द' } },
            { label: { en: 'der / das (-em)', ne: 'der / das मा -em' }, tone: 'a' },
            { label: { en: 'die (-er)', ne: 'die मा -er' }, tone: 'a' },
            { label: { en: 'Plural (-en)', ne: 'प्लुरल (-en)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'ein / kein' }, { text: 'einem / keinem', tone: 'a' }, { text: 'einer / keiner', tone: 'a' }, { text: 'keinen', tone: 'b' }],
            [{ text: 'mein / dein' }, { text: 'meinem / deinem', tone: 'a' }, { text: 'meiner / deiner', tone: 'a' }, { text: 'meinen / deinen', tone: 'b' }],
            [{ text: 'dies- / welch-' }, { text: 'diesem / welchem', tone: 'a' }, { text: 'dieser / welcher', tone: 'a' }, { text: 'diesen / welchen', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Notice how euer drops its inner -e- before Dativ endings (eurem / eurer / euren), while unser simply adds them (unserem / unserer / unseren).',
          ne: 'ध्यान दिनुहोस्: euer मा अन्त्य थपिँदा भित्रको -e- हराउँछ — eurem, eurer, euren बन्छ। बाँकी सबैमा सीधा -em, -er, -en जोडे पुग्छ।',
        },
        moreExamples: [
          {
            parts: [{ text: 'In ' }, { text: 'diesem Café', tone: 'a' }, { text: ' gibt es tollen Kaffee.' }],
            gloss: { en: 'In this café there is great coffee.', ne: 'यो क्याफेमा एकदम राम्रो कफी पाइन्छ।' },
          },
          {
            parts: [{ text: 'Zu ' }, { text: 'welcher Ärztin', tone: 'a' }, { text: ' gehst du?' }],
            gloss: { en: 'Which doctor are you going to?', ne: 'तिमी कुन डाक्टरकहाँ जान्छौ?' },
          },
          {
            parts: [{ text: 'Hannah wohnt bei ' }, { text: 'ihren Großeltern', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Hannah lives with her grandparents.', ne: 'हाना आफ्नो हजुरबुबा-हजुरआमासँग बस्छिन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Mit ' }, { text: 'welchem Bus', tone: 'a' }, { text: ' fährst du zur Uni?' }],
            gloss: { en: 'Which bus do you take to university?', ne: 'तिमी कुन बसमा युनिभर्सिटी जान्छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Mit ' }, { text: 'diesem Bus', tone: 'a' }, { text: ' hier, Linie 12.' }],
            gloss: { en: 'With this bus here, line 12.', ne: 'यही १२ नम्बरको बसमा।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use the Dativ m-r-m-n chime for "to whom" nouns (dem Mann, der Frau, dem Kind, den Kindern).',
        'Add -n to plural nouns in Dativ unless they already end in -n or -s (mit den Freunden / mit den Autos).',
        'Attach the exact same -em, -er, -en endings to possessives and dieser/welcher (meinem Bruder, dieser Frau).',
      ],
      ne: [
        '"कसलाई?" बुझाउने Dativ मा m-r-m-n ताल लगाउनुहोस् (dem Mann, der Frau, dem Kind, den Kindern)।',
        'प्लुरल Dativ मा नाउनको अन्त्यमा -n थप्नुहोस्, तर -n वा -s बाट टुङ्गिनेमा नथप्नुहोस् (mit den Freunden / mit den Autos)।',
        'mein, dein, dies- र welch- सबैमा उही -em, -er, -en अन्त्य जोड्नुहोस् (meinem Bruder, dieser Frau)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right singular Dativ article', ne: 'सही सिंगुलर Dativ आर्टिकल छान्नुहोस्' },
        instruction: { en: 'Tap the article that matches the noun gender in Dativ.', ne: 'नाउनको जेन्डरअनुसार सही Dativ आर्टिकल छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich helfe',
          options: ['der', 'die'],
          circled: 'der',
          after: 'Frau.',
        },
        slashItems: [
          { id: '034-s1', before: 'Lakshmi zeigt', options: ['dem', 'den'], correct: 'dem', after: 'Gast das Zimmer.' },
          { id: '034-s2', before: 'Der Kaffee gehört', options: ['eine', 'einer'], correct: 'einer', after: 'Kollegin.' },
          { id: '034-s3', before: 'Jonas hilft', options: ['das', 'dem'], correct: 'dem', after: 'Kind beim Lesen.' },
          { id: '034-s4', before: 'Wir danken', options: ['einem', 'einen'], correct: 'einem', after: 'Nachbarn für die Hilfe.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Turn plurals into Dativ', ne: 'प्लुरललाई Dativ मा बदल्नुहोस्' },
        instruction: { en: 'Write den + the plural noun (add -n only when needed!).', ne: 'den + प्लुरल नाउन लेख्नुहोस् (चाहिने ठाउँमा मात्र -n थप्नुहोस्!)।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Wir spielen mit',
          cue: 'die Kinder',
          answer: 'den Kindern',
          after: '.',
        },
        transformItems: [
          { id: '034-t1', before: 'Ich koche mit', cue: 'die Freunde', accepted: ['den Freunden'], displayAnswer: 'den Freunden', after: '.' },
          { id: '034-t2', before: 'Die Musik gefällt', cue: 'die Gäste', accepted: ['den Gästen', 'den Gaesten'], displayAnswer: 'den Gästen', after: '.' },
          { id: '034-t3', before: 'Lena spricht mit', cue: 'die Frauen', accepted: ['den Frauen'], displayAnswer: 'den Frauen', after: '.' },
          { id: '034-t4', before: 'Die Kinder spielen gern mit', cue: 'die Autos', accepted: ['den Autos'], displayAnswer: 'den Autos', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Add Dativ endings to mein & dieser', ne: 'mein र dieser मा Dativ अन्त्य थप्नुहोस्' },
        instruction: { en: 'Put the possessive or dieser phrase into Dativ.', ne: 'दिएको वाक्यांशलाई Dativ रूप बनाएर लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich danke',
          cue: 'mein Vater',
          answer: 'meinem Vater',
          after: '.',
        },
        transformItems: [
          { id: '034-t5', before: 'Ich helfe', cue: 'meine Mutter', accepted: ['meiner Mutter'], displayAnswer: 'meiner Mutter', after: '.' },
          { id: '034-t6', before: 'Wir fahren mit', cue: 'dieser Zug', accepted: ['diesem Zug'], displayAnswer: 'diesem Zug', after: '.' },
          { id: '034-t7', before: 'Das Buch gehört', cue: 'dieses Kind', accepted: ['diesem Kind'], displayAnswer: 'diesem Kind', after: '.' },
          { id: '034-t8', before: 'Ich telefoniere mit', cue: 'meine Eltern', accepted: ['meinen Eltern'], displayAnswer: 'meinen Eltern', after: '.' },
        ],
      },
    ],
    yourTurn: {
      id: '034-own',
      cue: {
        en: 'Write one German sentence using a Dativ noun (dem, der, einem, einer, meinem, meiner, or den + -n).',
        ne: 'dem, der, einem, einer, meinem, meiner वा den + -n प्रयोग गरेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich helfe meiner Schwester beim Kochen.',
      placeholder: {
        en: 'e.g. Ich helfe meiner Schwester ...',
        ne: 'जस्तै: Ich helfe meiner Schwester ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:dem|der|den|einem|einer|keinem|keiner|keinen|meinem|meiner|meinen|deinem|deiner|deinen|seinem|seiner|seinen|ihrem|ihrer|ihren|unserem|unserer|unseren|eurem|eurer|euren|diesem|dieser|diesen|welchem|welcher|welchen)\\b'],
          ['\\b(?:helfe|hilfst|hilft|helfen|helft|danke|dankst|dankt|danken|gebe|gibst|gibt|geben|bringe|bringst|bringt|bringen|schenke|schenkst|schenkt|schenken|kaufe|kaufst|kauft|kaufen|zeige|zeigst|zeigt|zeigen|schicke|schickst|schickt|schicken|schreibe|schreibst|schreibt|schreiben|leihe|leihst|leiht|leihen|empfehle|empfiehlst|empfiehlt|empfehlen|erkl(?:[aä]|ae)re|erkl(?:[aä]|ae)rst|erkl(?:[aä]|ae)rt|erkl(?:[aä]|ae)ren|antworte|antwortest|antwortet|antworten|glaube|glaubst|glaubt|glauben|gratuliere|gratulierst|gratuliert|gratulieren|folge|folgst|folgt|folgen|mit|bei|zu|aus|von|nach|seit|gegen(?:[uü]|ue)ber|in|an|auf|vor|neben|hinter|unter|zwischen|im|am|beim|vom|zum|zur|geh(?:[oö]|oe)rt|geh(?:[oö]|oe)ren|gef(?:[aä]|ae)llt|gefallen|schmeckt|schmecken|passt|passen|steht|stehen|geht|tut)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Use a Dativ article like dem, der, meinem, meiner, or den + -n with a verb or preposition.',
          ne: 'dem, der, meinem, meiner वा den + -n सँग मिल्ने भर्ब वा प्रिपोजिसन जोडेर पूरा वाक्य लेख्नुहोस्।',
        },
        success: {
          en: 'Spot-on Dativ! Say the m-r-m-n ending aloud once.',
          ne: 'एकदम सही Dativ! एकचोटि मुखले पनि भन्नुहोस्।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 035 — Personalpronomen im Dativ & Dativverben
  // =========================================================================
  {
    id: '035',
    number: 35,
    sectionId: 4,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Personalpronomen im Dativ & Dativverben',
    enTitle: 'Dativ pronouns (mir, dir, ihm, ihr) & must-know Dativ verbs',
    neTitle: 'Dativ प्रोनाउन (mir, dir, ihm, ihr) र Dativ लिने भर्ब',
    enSubtitle: 'Use mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen with high-frequency Dativ verbs like helfen, danken, and gefallen.',
    neSubtitle: 'helfen, danken, gefallen, gehören, schmecken जस्ता भर्बसँग सधैँ mir, dir, ihm, ihr चलाउनुहोस्।',
    patternPreview: 'Ich helfe dir. · Das gefällt mir! · Wie geht es Ihnen?',
    sourceRef: 'A-Grammatik §1.6.1, §3.1',
    thumbScene: 'offer-carry-box',
    searchTerms:
      '035 35 a2 personalpronomen im dativ & dativverben dativ pronouns (mir, dir, ihm, ihr) & must-know dativ verbs dativ प्रोनाउन (mir, dir, ihm, ihr) र dativ लिने भर्ब use mir, dir, ihm, ihr, uns, euch, ihnen, ihnen with high-frequency dativ verbs like helfen, danken, and gefallen. helfen, danken, gefallen, gehören, schmecken जस्ता भर्बसँग सधैँ mir, dir, ihm, ihr चलाउनुहोस्। ich helfe dir. · das gefällt mir! · wie geht es ihnen? a-grammatik §1.6.1, §3.1',
    colorKey: {
      aLabel: {
        en: 'Dativ pronouns (mir, dir, ihm, ihr, ihnen)',
        ne: 'Dativ प्रोनाउन (mir, dir, ihm, ihr, ihnen)',
      },
      bLabel: {
        en: 'Pure Dativ verbs (helfen, gefallen, schmecken)',
        ne: 'Dativ लिने भर्ब (helfen, gefallen, schmecken)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen',
          en: 'All Dativ pronouns (plus general man -> einem)',
          ne: 'सबै Dativ प्रोनाउन (र सामान्य man -> einem)',
        },
        explain: {
          en: 'Replace a Dativ person with mir, dir, ihm, ihr, uns, euch, ihnen, or polite Ihnen — and general man becomes einem.',
          ne: 'Dativ मा मान्छेको सट्टा mir, dir, ihm, ihr, uns, euch, ihnen वा औपचारिक Ihnen आउँछ — अनि सामान्य man चाहिँ einem बन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Kannst du ' },
              {
                text: 'mir',
                tone: 'a',
                arrow: { en: 'to me', ne: 'मलाई' },
                align: 'right',
              },
              { text: ' kurz ' },
              {
                text: 'helfen',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'Dativ verb', ne: 'Dativ भर्ब' },
                align: 'left',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'Can you help me for a second?',
              ne: 'के तिमी मलाई एकछिन मद्दत गर्न सक्छौ?',
            },
          },
          {
            parts: [
              { text: 'Wie geht es ' },
              {
                text: 'Ihnen',
                tone: 'a',
                arrow: { en: 'polite You', ne: 'तपाईंलाई' },
                align: 'right',
              },
              { text: ' heute, Frau Weber?' },
            ],
            gloss: {
              en: 'How are you doing today, Ms. Weber?',
              ne: 'आज तपाईंलाई कस्तो छ, श्रीमती वेबर?',
            },
          },
        ],
        scene: 'offer-carry-box',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Nominativ -> Dativ pronoun map',
            ne: 'Nominativ बाट Dativ प्रोनाउन तालिका',
          },
          headers: [
            { label: { en: 'Subject', ne: 'सब्जेक्ट' } },
            { label: { en: 'Dativ', ne: 'Dativ रूप' }, tone: 'a' },
            { label: { en: 'Everyday example', ne: 'दैनिक उदाहरण' } },
          ],
          rows: [
            [{ text: 'ich / du' }, { text: 'mir / dir', tone: 'a' }, { text: 'Ich danke dir! / Hilfst du mir?' }],
            [{ text: 'er / es' }, { text: 'ihm', tone: 'a' }, { text: 'Ich antworte ihm gleich.' }],
            [{ text: 'sie (she)' }, { text: 'ihr', tone: 'a' }, { text: 'Das Buch gehört ihr.' }],
            [{ text: 'wir / ihr' }, { text: 'uns / euch', tone: 'a' }, { text: 'Es geht uns super.' }],
            [{ text: 'sie / Sie' }, { text: 'ihnen / Ihnen', tone: 'a' }, { text: 'Wie geht es Ihnen?' }],
            [{ text: 'man (one)' }, { text: 'einem', tone: 'a' }, { text: 'Das hilft einem sehr!' }],
          ],
        },
        memo: {
          en: 'Notice how mir/dir/ihr end in -r (like der), and ihm ends in -m (like dem)! Say "Ich helfe dir", not "Ich helfe dich."',
          ne: 'सजिलो ट्रिक: er/es -> ihm (dem जस्तै -m), sie (उनी) -> ihr (der जस्तै -r), अनि सामान्य "मान्छेलाई" भन्न einem लाग्छ। "Ich helfe dir" भन्नुहोस्, "Ich helfe dich" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Es tut ' }, { text: 'mir', tone: 'a' }, { text: ' leid!' }],
            gloss: { en: 'I am sorry!', ne: 'मलाई माफ गर्नुहोस्!' },
          },
          {
            parts: [{ text: 'Viel Schlaf ' }, { text: 'hilft', tone: 'b' }, { text: ' ' }, { text: 'einem', tone: 'a' }, { text: ' immer.' }],
            gloss: { en: 'Plenty of sleep always helps a person.', ne: 'राम्रो निद्राले मान्छेलाई सधैँ फाइदा गर्छ।' },
          },
          {
            parts: [{ text: 'Geht es ' }, { text: 'euch', tone: 'a' }, { text: ' gut?' }],
            gloss: { en: 'Are you all doing well?', ne: 'तिमीहरू सबैलाई सन्चै छ?' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Die Kiste ist schwer. Soll ich ' }, { text: 'dir', tone: 'a' }, { text: ' ' }, { text: 'helfen', tone: 'b' }, { text: '?' }],
            gloss: { en: 'The box is heavy. Should I help you?', ne: 'बक्स गह्रौँ छ। म तिमीलाई सघाऊँ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Oh ja, danke! Das ' }, { text: 'hilft', tone: 'b' }, { text: ' ' }, { text: 'mir', tone: 'a' }, { text: ' sehr.' }],
            gloss: { en: 'Oh yes, thanks! That helps me a lot.', ne: 'अँ, धन्यवाद! त्यसले मलाई धेरै सजिलो हुन्छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'helfen, danken, antworten, glauben, gehören',
          en: 'Must-know verbs that ALWAYS take Dativ',
          ne: 'सधैँ Dativ मात्र लिने मुख्य भर्बहरू',
        },
        explain: {
          en: 'A small core group of everyday German verbs locks its object to Dativ — never Akkusativ.',
          ne: 'केही दैनिक जर्मन भर्बहरूले सधैँ Dativ मात्र लिन्छन् — यिनीहरूसँग Akkusativ कहिल्यै लाग्दैन।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi ' },
              {
                text: 'hilft',
                tone: 'b',
                arrow: { en: 'always Dativ', ne: 'सधैँ Dativ' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'ihrer Freundin',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'Dativ person', ne: 'Dativ मान्छे' },
                align: 'left',
              },
              { text: ' beim Umzug.' },
            ],
            gloss: {
              en: 'Lakshmi helps her friend with the move.',
              ne: 'लक्ष्मी आफ्नो साथीलाई कोठा सर्न मद्दत गर्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              {
                text: 'gratulieren',
                tone: 'b',
                arrow: { en: 'Dativ verb', ne: 'Dativ भर्ब' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'dir',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'to you', ne: 'तिमीलाई' },
                align: 'left',
              },
              { text: ' zum Geburtstag!' },
            ],
            gloss: {
              en: 'We congratulate you on your birthday!',
              ne: 'हामी तिमीलाई जन्मदिनको शुभकामना दिन्छौं!',
            },
          },
        ],
        scene: 'support-comfort',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Top 8 pure Dativ verbs to memorize',
            ne: 'याद राख्नैपर्ने ८ वटा Dativ भर्ब',
          },
          headers: [
            { label: { en: 'Dativ verb', ne: 'Dativ भर्ब' }, tone: 'b' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'helfen / danken', tone: 'b' }, { text: 'help / thank' }, { text: 'Ich helfe ihm. / Ich danke Ihnen.' }],
            [{ text: 'antworten / glauben', tone: 'b' }, { text: 'reply to / believe' }, { text: 'Antwortest du mir? / Ich glaube dir.' }],
            [{ text: 'gratulieren / gehören', tone: 'b' }, { text: 'congratulate / belong to' }, { text: 'Wir gratulieren ihr. / Das gehört mir.' }],
            [{ text: 'folgen / zuhören', tone: 'b' }, { text: 'follow / listen to' }, { text: 'Folgen Sie mir! / Hörst du mir zu?' }],
          ],
        },
        memo: {
          en: 'Even though English says "thank you" or "believe him" directly, German treats the person as a Dativ receiver. Say "Ich glaube ihm", not "Ich glaube ihn."',
          ne: 'अङ्ग्रेजीमा सीधा "believe him" भने पनि जर्मनमा यी ८ भर्बले जहिले पनि Dativ लिन्छन्। "Ich glaube ihm" भन्नुहोस्, "Ich glaube ihn" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Jonas ' }, { text: 'antwortet', tone: 'b' }, { text: ' ' }, { text: 'ihr', tone: 'a' }, { text: ' direkt im Chat.' }],
            gloss: { en: 'Jonas replies to her right away in the chat.', ne: 'जोनसले उनलाई च्याटमा तुरुन्तै जवाफ दिन्छन्।' },
          },
          {
            parts: [{ text: 'Die Tasche ' }, { text: 'gehört', tone: 'b' }, { text: ' ' }, { text: 'mir', tone: 'a' }, { text: '.' }],
            gloss: { en: 'The bag belongs to me.', ne: 'यो झोला मेरो हो।' },
          },
          {
            parts: [{ text: 'Alle ' }, { text: 'hören', tone: 'b' }, { text: ' ' }, { text: 'dem Lehrer', tone: 'a' }, { text: ' aufmerksam ' }, { text: 'zu', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Everyone listens carefully to the teacher.', ne: 'सबै जना शिक्षकको कुरा ध्यान दिएर सुन्छन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wem ' }, { text: 'gehört', tone: 'b' }, { text: ' der Regenschirm hier?' }],
            gloss: { en: 'Whose umbrella is this here?', ne: 'यहाँको यो छाता कसको हो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Der ' }, { text: 'gehört', tone: 'b' }, { text: ' ' }, { text: 'mir', tone: 'a' }, { text: '! Ich ' }, { text: 'danke', tone: 'b' }, { text: ' ' }, { text: 'dir', tone: 'a' }, { text: '.' }],
            gloss: { en: 'That belongs to me! Thank you.', ne: 'यो मेरो हो! तिमीलाई धन्यवाद।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Das gefällt mir! · Das schmeckt mir!',
          en: 'Flip perspective: thing = subject, person = Dativ',
          ne: 'सामान सब्जेक्ट, मान्छे Dativ (gefallen, schmecken, passen)',
        },
        explain: {
          en: 'With gefallen, schmecken, and passen, the THING is the subject (so the verb matches the thing!) and the person is Dativ.',
          ne: 'gefallen, schmecken र passen मा सामान सब्जेक्ट हुन्छ (भर्ब सामानअनुसार चल्छ) र मान्छे चाहिँ Dativ मा बस्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die Suppe ' },
              {
                text: 'schmeckt',
                tone: 'b',
                arrow: { en: 'matches die Suppe', ne: 'die Suppe सँग मिल्छ' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'mir',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'to me', ne: 'मलाई' },
                align: 'left',
              },
              { text: ' super!' },
            ],
            gloss: {
              en: 'The soup tastes great to me!',
              ne: 'मलाई सुप एकदम मिठो लाग्यो!',
            },
          },
          {
            parts: [
              { text: 'Die Schuhe ' },
              {
                text: 'passen',
                tone: 'b',
                arrow: { en: 'plural verb!', ne: 'प्लुरल भर्ब!' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'dir',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'to you', ne: 'तिमीलाई' },
                align: 'left',
              },
              { text: ' perfekt.' },
            ],
            gloss: {
              en: 'The shoes fit you perfectly.',
              ne: 'यी जुत्ता तिमीलाई ठ्याक्कै मिल्छन्।',
            },
          },
        ],
        scene: 'restaurant-table',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Match the verb to the thing, not the person!',
            ne: 'भर्ब मान्छे होइन, सामानअनुसार बदल्नुहोस्!',
          },
          headers: [
            { label: { en: 'Thing (Subject)', ne: 'सामान (सब्जेक्ट)' } },
            { label: { en: 'Verb', ne: 'भर्ब' }, tone: 'b' },
            { label: { en: 'Person (Dativ)', ne: 'मान्छे (Dativ)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Der Film' }, { text: 'gefällt', tone: 'b' }, { text: 'mir.', tone: 'a' }],
            [{ text: 'Die Filme' }, { text: 'gefallen', tone: 'b' }, { text: 'uns.', tone: 'a' }],
            [{ text: 'Die Jacke' }, { text: 'passt / steht', tone: 'b' }, { text: 'dir.', tone: 'a' }],
            [{ text: 'Die Momos' }, { text: 'schmecken', tone: 'b' }, { text: 'ihnen.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Huge Nepali bridge! Nepali says "to me this is pleasing / tasty" — German Das gefällt mir and Das schmeckt mir mirror Nepali word for word! Say "Die Schuhe gefallen mir", not "Ich gefalle die Schuhe."',
          ne: 'नेपालीसँग ठ्याक्कै मिल्छ! नेपालीमा "मलाई यो मन पर्छ" र "मलाई यो मिठो लाग्छ" भनेजस्तै जर्मनमा Das gefällt mir र Das schmeckt mir हुन्छ। "Die Schuhe gefallen mir" भन्नुहोस्, "Ich gefalle die Schuhe" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Der neue Film ' }, { text: 'gefällt', tone: 'b' }, { text: ' ' }, { text: 'uns', tone: 'a' }, { text: ' sehr.' }],
            gloss: { en: 'We really like the new movie.', ne: 'हामीलाई नयाँ फिल्म एकदम मन पर्‍यो।' },
          },
          {
            parts: [{ text: 'Grün ' }, { text: 'steht', tone: 'b' }, { text: ' ' }, { text: 'dir', tone: 'a' }, { text: ' richtig gut!' }],
            gloss: { en: 'Green really suits you!', ne: 'हरियो रङ तिमीलाई एकदम सुहाउँछ!' },
          },
          {
            parts: [{ text: 'Die Nudeln ' }, { text: 'schmecken', tone: 'b' }, { text: ' ' }, { text: 'ihm', tone: 'a' }, { text: ' fantastisch.' }],
            gloss: { en: 'He thinks the noodles taste fantastic.', ne: 'उनलाई नुडल्स एकदम मिठो लाग्छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie ' }, { text: 'gefällt', tone: 'b' }, { text: ' ' }, { text: 'dir', tone: 'a' }, { text: ' meine neue Wohnung?' }],
            gloss: { en: 'How do you like my new apartment?', ne: 'तिमीलाई मेरो नयाँ अपार्टमेन्ट कस्तो लाग्यो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Sie ' }, { text: 'gefällt', tone: 'b' }, { text: ' ' }, { text: 'mir', tone: 'a' }, { text: ' total! Vor allem der Balkon.' }],
            gloss: { en: 'I love it! Especially the balcony.', ne: 'मलाई एकदम मन पर्‍यो! खास गरी बाल्कोनी।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use Dativ pronouns mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen, and einem for receivers (Wie geht es Ihnen?).',
        'Lock pure Dativ verbs like helfen, danken, antworten, glauben, and gehören to Dativ (Ich helfe dir).',
        'With gefallen, schmecken, and passen, match the verb to the thing and put the person in Dativ (Die Schuhe passen mir).',
      ],
      ne: [
        'मान्छेलाई Dativ मा भन्न mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen र einem प्रयोग गर्नुहोस् (Wie geht es Ihnen?)।',
        'helfen, danken, antworten, glauben र gehören सँग सधैँ Dativ मात्र चलाउनुहोस् (Ich helfe dir)।',
        'gefallen, schmecken र passen मा भर्ब सामानअनुसार र मान्छे Dativ मा राख्नुहोस् (Die Schuhe passen mir)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Dativ or Akkusativ pronoun?', ne: 'Dativ कि Akkusativ प्रोनाउन?' },
        instruction: { en: 'Tap the Dativ pronoun that fits each verb.', ne: 'हरेक भर्बसँग मिल्ने Dativ प्रोनाउन छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Kannst du',
          options: ['mich', 'mir'],
          circled: 'mir',
          after: 'helfen?',
        },
        slashItems: [
          { id: '035-s1', before: 'Ich danke', options: ['dich', 'dir'], correct: 'dir', after: 'für die Hilfe!' },
          { id: '035-s2', before: 'Lakshmi glaubt', options: ['ihn', 'ihm'], correct: 'ihm', after: 'jedes Wort.' },
          { id: '035-s3', before: 'Die Jacke gehört', options: ['sie', 'ihr'], correct: 'ihr', after: '.' },
          { id: '035-s4', before: 'Wie geht es', options: ['Ihnen', 'Sie'], correct: 'Ihnen', after: ', Herr Klein?' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Switch the cue into a Dativ pronoun', ne: 'दिएको शब्दलाई Dativ प्रोनाउन बनाउनुहोस्' },
        instruction: { en: 'Write the matching Dativ pronoun for each cue.', ne: 'दिएको प्रोनाउनको सही Dativ रूप लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich antworte',
          cue: 'er',
          answer: 'ihm',
          after: 'morgen.',
        },
        transformItems: [
          { id: '035-t1', before: 'Wir gratulieren', cue: 'du', accepted: ['dir'], displayAnswer: 'dir', after: 'herzlich!' },
          { id: '035-t2', before: 'Hörst du', cue: 'ich', accepted: ['mir'], displayAnswer: 'mir', after: 'bitte zu?' },
          { id: '035-t3', before: 'Wir helfen', cue: 'sie (Plural)', accepted: ['ihnen'], displayAnswer: 'ihnen', after: 'gern.' },
          { id: '035-t4', before: 'Frische Luft hilft', cue: 'man', accepted: ['einem'], displayAnswer: 'einem', after: 'immer.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Match the verb to the thing!', ne: 'सामानअनुसार सही भर्ब छान्नुहोस्!' },
        instruction: { en: 'Choose the verb form that agrees with the singular or plural thing.', ne: 'सिंगुलर वा प्लुरल सामानसँग मिल्ने भर्ब छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Die Schuhe',
          options: ['passt', 'passen'],
          circled: 'passen',
          after: 'mir perfekt.',
        },
        slashItems: [
          { id: '035-s5', before: 'Das neue Café', options: ['gefällt', 'gefallen'], correct: 'gefällt', after: 'uns sehr.' },
          { id: '035-s6', before: 'Die Momos', options: ['schmeckt', 'schmecken'], correct: 'schmecken', after: 'allen Freunden.' },
          { id: '035-s7', before: 'Der rote Pullover', options: ['steht', 'stehen'], correct: 'steht', after: 'dir super!' },
          { id: '035-s8', before: 'Die beiden Filme', options: ['gefällt', 'gefallen'], correct: 'gefallen', after: 'ihm nicht.' },
        ],
      },
    ],
    yourTurn: {
      id: '035-own',
      cue: {
        en: 'Write one German sentence using a Dativ verb (helfen, danken, gefallen, schmecken, passen, or gehören) + a Dativ pronoun.',
        ne: 'helfen, danken, gefallen, schmecken, passen वा gehören र एउटा Dativ प्रोनाउन प्रयोग गरेर वाक्य लेख्नुहोस्।',
      },
      example: 'Die neue Wohnung gefällt mir richtig gut.',
      placeholder: {
        en: 'e.g. Das Essen schmeckt mir ...',
        ne: 'जस्तै: Das Essen schmeckt mir ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:mir|dir|ihm|ihr|uns|euch|ihnen|einem)\\b'],
          ['\\b(?:helfe|hilfst|hilft|helfen|helft|danke|dankst|dankt|danken|gef(?:[aä]|ae)llt|gefallen|schmeckt|schmecken|passt|passen|steht|stehen|geh(?:[oö]|oe)rt|geh(?:[oö]|oe)ren|antworte|antwortest|antwortet|antworten|glaube|glaubst|glaubt|glauben|gratuliere|gratulierst|gratuliert|gratulieren|folge|folgst|folgt|folgen|h(?:[oö]|oe)re|h(?:[oö]|oe)rst|h(?:[oö]|oe)rt|h(?:[oö]|oe)ren|geht|tut)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Combine a Dativ verb (like gefällt, schmeckt, helfe, danke) with mir, dir, ihm, ihr, uns, euch, or ihnen.',
          ne: 'gefallen, schmecken, helfen वा danken सँग mir, dir, ihm, ihr, uns, euch वा ihnen जोडेर लेख्नुहोस्।',
        },
        success: {
          en: 'Natural Dativ! Notice how smoothly that flows.',
          ne: 'एकदम स्वाभाविक Dativ! सुन्दा पनि कति मीठो सुनिन्छ।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 036 — Verben mit Dativ + Akkusativ (Wem? Was?)
  // =========================================================================
  {
    id: '036',
    number: 36,
    sectionId: 4,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Verben mit Dativ + Akkusativ (Wem? Was?)',
    enTitle: 'Two-object verbs: giving someone something',
    neTitle: 'दुई अब्जेक्ट भएका भर्ब: कसलाई (Dativ) र के (Akkusativ)?',
    enSubtitle: 'Combine a Dativ person and an Akkusativ thing — and learn the easy order swap when pronouns step in.',
    neSubtitle: 'मान्छेलाई Dativ र सामान/कुरालाई Akkusativ मा राख्नुहोस्, र प्रोनाउन आउँदा क्रम कसरी फेरिन्छ सिक्नुहोस्।',
    patternPreview: 'Ich schenke meiner Mutter ein Buch. -> Ich schenke es ihr.',
    sourceRef: 'A-Grammatik §1.6.1, §7.2.1',
    thumbScene: 'celebration-gift',
    searchTerms:
      '036 36 a2 verben mit dativ + akkusativ (wem? was?) two-object verbs: giving someone something दुई अब्जेक्ट भएका भर्ब: कसलाई (dativ) र के (akkusativ)? combine a dativ person and an akkusativ thing — and learn the easy order swap when pronouns step in. मान्छेलाई dativ र सामान/कुरालाई akkusativ मा राख्नुहोस्, र प्रोनाउन आउँदा क्रम कसरी फेरिन्छ सिक्नुहोस्। ich schenke meiner mutter ein buch. -> ich schenke es ihr. a-grammatik §1.6.1, §7.2.1',
    colorKey: {
      aLabel: {
        en: 'Person (Dativ) + Thing (Akkusativ)',
        ne: 'मान्छे (Dativ) + सामान/कुरा (Akkusativ)',
      },
      bLabel: {
        en: 'Pronoun order (pronoun first · Akk before Dat)',
        ne: 'प्रोनाउन क्रम (प्रोनाउन पहिले · दुई हुँदा Akk पहिले)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Person (Dativ) + Sache (Akkusativ)',
          en: 'Two nouns: Dativ person FIRST, Akkusativ thing SECOND',
          ne: 'दुई नाउन हुँदा: पहिले मान्छे (Dativ), अनि सामान (Akkusativ)',
        },
        explain: {
          en: 'With giving and telling verbs (geben, schenken, zeigen, erklären, schicken), put the Dativ person before the Akkusativ thing.',
          ne: 'दिने, देखाउने वा बताउने भर्ब (geben, schenken, zeigen, erklären, schicken) सँग पहिले मान्छे (Dativ) र त्यसपछि सामान (Akkusativ) राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi schenkt ' },
              {
                text: 'ihrer Mutter',
                tone: 'a',
                arrow: { en: 'person = Dativ', ne: 'मान्छे = Dativ' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'ein Buch',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'thing = Akkusativ', ne: 'सामान = Akkusativ' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi gives her mother a book.',
              ne: 'लक्ष्मीले आफ्नो आमालाई एउटा किताब उपहार दिन्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Jonas erklärt ' },
              {
                text: 'einem Freund',
                tone: 'a',
                arrow: { en: 'Dativ 1st', ne: 'पहिले Dativ' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'den Weg',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'Akkusativ 2nd', ne: 'पछि Akkusativ' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas explains the way to a friend.',
              ne: 'जोनसले एक जना साथीलाई बाटो बुझाइदिन्छन्।',
            },
          },
        ],
        scene: 'celebration-gift',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Default two-noun order: Wem? -> Was?',
            ne: 'सामान्य दुई-नाउन क्रम: कसलाई? -> के?',
          },
          headers: [
            { label: { en: 'Subject + Verb', ne: 'कर्ता + भर्ब' } },
            { label: { en: 'Person (Dativ)', ne: 'मान्छे (Dativ)' }, tone: 'a' },
            { label: { en: 'Thing (Akkusativ)', ne: 'सामान (Akkusativ)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Ich gebe' }, { text: 'dem Lehrer', tone: 'a' }, { text: 'den Text.', tone: 'a' }],
            [{ text: 'Lena kauft' }, { text: 'ihrer Schwester', tone: 'a' }, { text: 'eine Tasche.', tone: 'a' }],
            [{ text: 'Wir schicken' }, { text: 'unseren Eltern', tone: 'a' }, { text: 'ein Foto.', tone: 'a' }],
            [{ text: 'Sie empfiehlt' }, { text: 'dem Gast', tone: 'a' }, { text: 'die Suppe.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Nepali bridge! Default German noun order matches Nepali 100%: "I give to-my-mother (Dativ) a-book (Akkusativ)" = Ich gebe meiner Mutter ein Buch.',
          ne: 'जर्मनको सामान्य क्रम नेपालीसँग १००% मिल्छ: "म आमालाई (Dativ) एउटा किताब (Akkusativ) दिन्छु" = Ich gebe meiner Mutter ein Buch!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Der Kellner bringt ' }, { text: 'der Frau', tone: 'a' }, { text: ' ' }, { text: 'einen Espresso', tone: 'a' }, { text: '.' }],
            gloss: { en: 'The waiter brings the woman an espresso.', ne: 'वेटरले महिलालाई एस्प्रेसो ल्याइदिन्छन्।' },
          },
          {
            parts: [{ text: 'Herr Klein zeigt ' }, { text: 'dem neuen Kollegen', tone: 'a' }, { text: ' ' }, { text: 'das Büro', tone: 'a' }, { text: '.' }],
            gloss: { en: 'Mr. Klein shows the new colleague the office.', ne: 'श्री क्लाइनले नयाँ सहकर्मीलाई अफिस देखाउनुहुन्छ।' },
          },
          {
            parts: [{ text: 'Tobias leiht ' }, { text: 'seinem Bruder', tone: 'a' }, { text: ' ' }, { text: 'das Fahrrad', tone: 'a' }, { text: '.' }],
            gloss: { en: 'Tobias lends his brother the bike.', ne: 'तोबियसले आफ्नो भाइलाई साइकल सापटी दिन्छन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was schenkst du ' }, { text: 'deinem Vater', tone: 'a' }, { text: '?' }],
            gloss: { en: 'What are you giving your dad?', ne: 'तिमी बुबालाई के उपहार दिँदैछौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich schenke ' }, { text: 'meinem Vater', tone: 'a' }, { text: ' ' }, { text: 'eine warme Jacke', tone: 'a' }, { text: '.' }],
            gloss: { en: 'I am giving my dad a warm jacket.', ne: 'म बुबालाई एउटा न्यानो ज्याकेट उपहार दिँदैछु।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Ein Pronomen springt nach vorn',
          en: 'One pronoun always rushes ahead of a noun',
          ne: 'एउटा प्रोनाउन सधैँ नाउनभन्दा अगाडि आउँछ',
        },
        explain: {
          en: 'If ONE of the two objects becomes a short pronoun (es, ihn, mir, ihr), that pronoun jumps in front of the noun.',
          ne: 'दुईमध्ये कुनै एउटा मात्र छोटो प्रोनाउन (es, ihn, mir, ihr) बन्यो भने, त्यो प्रोनाउन सधैँ नाउनभन्दा अगाडि बस्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Sie zeigt ' },
              {
                text: 'es',
                tone: 'b',
                arrow: { en: 'pronoun jumps 1st', ne: 'प्रोनाउन अगाडि' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'dem Gast',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'noun stays 2nd', ne: 'नाउन पछाडि' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'She shows it to the guest.',
              ne: 'उनी त्यो पाहुनालाई देखाउँछिन्।',
            },
          },
          {
            parts: [
              { text: 'Tobias schickt ' },
              {
                text: 'ihr',
                tone: 'b',
                arrow: { en: 'pronoun 1st', ne: 'प्रोनाउन पहिले' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'die Adresse',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'noun 2nd', ne: 'नाउन पछि' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Tobias sends her the address.',
              ne: 'तोबियस उनलाई ठेगाना पठाउँछन्।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Pronoun beats noun — whichever case it is!',
            ne: 'जुन केस भए पनि प्रोनाउन नाउनभन्दा अगाडि!',
          },
          headers: [
            { label: { en: 'Two nouns', ne: 'दुई नाउन' } },
            { label: { en: 'One pronoun + one noun', ne: 'एउटा प्रोनाउन + नाउन' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Sie zeigt dem Gast das Zimmer.' }, { text: 'Sie zeigt es dem Gast.', tone: 'b' }],
            [{ text: 'Sie zeigt dem Gast das Zimmer.' }, { text: 'Sie zeigt ihm das Zimmer.', tone: 'b' }],
            [{ text: 'Ich gebe meinem Freund den Schlüssel.' }, { text: 'Ich gebe ihn meinem Freund.', tone: 'b' }],
            [{ text: 'Ich gebe meinem Freund den Schlüssel.' }, { text: 'Ich gebe ihm den Schlüssel.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Short pronouns love staying close to the verb. Say "Sie zeigt es dem Gast", not "Sie zeigt dem Gast es."',
          ne: 'छोटा प्रोनाउन जहिले पनि भर्बको नजिकै बस्न रुचाउँछन्। "Sie zeigt es dem Gast" भन्नुहोस्, "Sie zeigt dem Gast es" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Kannst du ' }, { text: 'mir', tone: 'b' }, { text: ' bitte ' }, { text: 'das Salz', tone: 'a' }, { text: ' geben?' }],
            gloss: { en: 'Can you pass me the salt please?', ne: 'मलाई एकछिन नुन दिन सक्छौ?' },
          },
          {
            parts: [{ text: 'Lakshmi kauft ' }, { text: 'es', tone: 'b' }, { text: ' ' }, { text: 'ihrer Schwester', tone: 'a' }, { text: ' zum Geburtstag.' }],
            gloss: { en: 'Lakshmi buys it for her sister for her birthday.', ne: 'लक्ष्मीले त्यो आफ्नो बहिनीको जन्मदिनमा किनिदिन्छिन्।' },
          },
          {
            parts: [{ text: 'Wir erklären ' }, { text: 'euch', tone: 'b' }, { text: ' gleich ' }, { text: 'die Regel', tone: 'a' }, { text: '.' }],
            gloss: { en: 'We will explain the rule to you all right away.', ne: 'हामी तिमीहरूलाई अहिले नै नियम बुझाइदिन्छौं।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo ist der Vertrag? Zeigst du ' }, { text: 'ihn', tone: 'b' }, { text: ' ' }, { text: 'dem Chef', tone: 'a' }, { text: '?' }],
            gloss: { en: 'Where is the contract? Are you showing it to the boss?', ne: 'कन्ट्र्याक्ट कहाँ छ? तिमी त्यो बोसलाई देखाउँदैछौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, ich bringe ' }, { text: 'ihm', tone: 'b' }, { text: ' ' }, { text: 'die Mappe', tone: 'a' }, { text: ' sofort.' }],
            gloss: { en: 'Yes, I am bringing him the folder right away.', ne: 'हो, म उहाँलाई तुरुन्तै फाइल लगिदिँदैछु।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Zwei Pronomen: Akkusativ vor Dativ!',
          en: 'Two pronouns: put the Akkusativ thing FIRST',
          ne: 'दुवै प्रोनाउन हुँदा: पहिले Akkusativ (सामान), अनि Dativ (मान्छे)',
        },
        explain: {
          en: 'When BOTH objects turn into pronouns, the order flips: Akkusativ pronoun first, Dativ pronoun second (es ihr, ihn ihm).',
          ne: 'दुवै शब्द प्रोनाउन बन्दा क्रम उल्टिन्छ: पहिले Akkusativ प्रोनाउन (सामान), अनि Dativ प्रोनाउन (मान्छे) आउँछ (es ihr, ihn ihm)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Hier ist das Buch für meine Mutter. Ich schenke ' },
              {
                text: 'es ihr',
                tone: 'b',
                arrow: { en: 'Akk 1st, Dat 2nd', ne: 'पहिले Akk, अनि Dat' },
                align: 'left',
              },
              { text: ' morgen.' },
            ],
            gloss: {
              en: 'Here is the book for my mom. I am giving it to her tomorrow.',
              ne: 'यो मेरो आमाका लागि किताब हो। म त्यो उहाँलाई भोलि उपहार दिँदैछु।',
            },
          },
          {
            parts: [
              { text: 'Jonas braucht den Schlüssel. Ich gebe ' },
              {
                text: 'ihn ihm',
                tone: 'b',
                arrow: { en: 'thing -> person', ne: 'सामान -> मान्छे' },
                align: 'left',
              },
              { text: ' gleich.' },
            ],
            gloss: {
              en: 'Jonas needs the key. I will give it to him right away.',
              ne: 'जोनसलाई चाबी चाहिएको छ। म त्यो उनलाई अहिले नै दिन्छु।',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Two nouns (Dat -> Akk) vs. Two pronouns (Akk -> Dat)',
            ne: 'दुई नाउन (Dat -> Akk) vs. दुई प्रोनाउन (Akk -> Dat)',
          },
          headers: [
            { label: { en: 'Two nouns (Dat + Akk)', ne: 'दुई नाउन (Dat + Akk)' }, tone: 'a' },
            { label: { en: 'Two pronouns (Akk + Dat)', ne: 'दुई प्रोनाउन (Akk + Dat)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'dem Freund den Kaffee', tone: 'a' }, { text: 'ihn ihm', tone: 'b' }],
            [{ text: 'der Frau die Karte', tone: 'a' }, { text: 'sie ihr', tone: 'b' }],
            [{ text: 'dem Kind das Buch', tone: 'a' }, { text: 'es ihm', tone: 'b' }],
            [{ text: 'den Eltern die Fotos', tone: 'a' }, { text: 'sie ihnen', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Think of the English rhythm "give it to him" -> es ihm! Say "Ich gebe es ihm", not "Ich gebe ihm es."',
          ne: 'अङ्ग्रेजीको "give it to him" जस्तै सम्झिनुहोस् — पहिले it (es/ihn/sie), अनि him/her (ihm/ihr)! "Ich gebe es ihm" भन्नुहोस्, "Ich gebe ihm es" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Brauchst du mein Handy? Ich leihe ' }, { text: 'es dir', tone: 'b' }, { text: ' gern.' }],
            gloss: { en: 'Do you need my phone? I will gladly lend it to you.', ne: 'तिमीलाई मेरो फोन चाहिन्छ? म त्यो तिमीलाई खुसीसाथ सापटी दिन्छु।' },
          },
          {
            parts: [{ text: 'Ich habe unsere Fotos schon sortiert. Ich schicke ' }, { text: 'sie dir', tone: 'b' }, { text: ' heute Abend.' }],
            gloss: { en: 'I have already sorted our photos. I will send them to you tonight.', ne: 'मैले हाम्रा फोटोहरू छुट्याइसकेँ। म ती आज बेलुका तिमीलाई पठाउँछु।' },
          },
          {
            parts: [{ text: 'Die Gäste fragen nach der Suppe. Ich empfehle ' }, { text: 'sie ihnen', tone: 'b' }, { text: ' gern.' }],
            gloss: { en: 'The guests are asking about the soup. I gladly recommend it to them.', ne: 'पाहुनाहरूले सुपबारे सोधिरहेका छन्। म उहाँहरूलाई त्यो खुसीसाथ सिफारिस गर्छु।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Bringst du Hannah den Kuchen mit?' }],
            gloss: { en: 'Are you bringing the cake along for Hannah?', ne: 'के तिमी हानाका लागि केक ल्याउँदैछौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Na klar, ich bringe ' }, { text: 'ihn ihr', tone: 'b' }, { text: ' um sechs vorbei.' }],
            gloss: { en: 'Of course, I will drop it off to her at six.', ne: 'पक्का, म त्यो उनलाई ६ बजेतिर पुर्‍याइदिन्छु।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'With two nouns, put the Dativ person first and the Akkusativ thing second (Ich schenke meiner Mutter ein Buch).',
        'Whenever one object becomes a pronoun, it jumps ahead of the noun (Sie zeigt es dem Gast).',
        'When both objects are pronouns, flip to Akkusativ first and Dativ second (Ich gebe es ihr).',
      ],
      ne: [
        'दुई नाउन हुँदा पहिले मान्छेलाई Dativ मा र त्यसपछि सामानलाई Akkusativ मा राख्नुहोस् (Ich schenke meiner Mutter ein Buch)।',
        'कुनै एउटा मात्र प्रोनाउन बन्यो भने त्यो नाउनभन्दा अगाडि जान्छ (Sie zeigt es dem Gast)।',
        'दुवै प्रोनाउन हुँदा क्रम उल्टेर पहिले Akkusativ अनि Dativ आउँछ (Ich gebe es ihr)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose the right object order & case', ne: 'सही क्रम र केस छान्नुहोस्' },
        instruction: { en: 'Tap the natural German phrase for each sentence.', ne: 'हरेक वाक्यमा स्वाभाविक जर्मन वाक्यांश छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich schenke',
          options: ['meiner Mutter ein Buch', 'ein Buch meiner Mutter'],
          circled: 'meiner Mutter ein Buch',
          after: '.',
        },
        slashItems: [
          { id: '036-s1', before: 'Jonas erklärt', options: ['dem Gast den Weg', 'den Gast dem Weg'], correct: 'dem Gast den Weg', after: '.' },
          { id: '036-s2', before: 'Sie zeigt', options: ['dem Gast es', 'es dem Gast'], correct: 'es dem Gast', after: '.' },
          { id: '036-s3', before: 'Lakshmi schickt', options: ['ihm es', 'es ihm'], correct: 'es ihm', after: 'per E-Mail.' },
          { id: '036-s4', before: 'Gibst du', options: ['mir den Schlüssel', 'den Schlüssel mir'], correct: 'mir den Schlüssel', after: '?' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Build Dativ (person) + Akkusativ (thing)', ne: 'मान्छे (Dativ) + सामान (Akkusativ) मिलाउनुहोस्' },
        instruction: { en: 'Put the person in Dativ and the thing in Akkusativ.', ne: 'मान्छेलाई Dativ मा र सामानलाई Akkusativ मा राखेर लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich kaufe',
          cue: 'meine Schwester / ein Eis',
          answer: 'meiner Schwester ein Eis',
          after: '.',
        },
        transformItems: [
          { id: '036-t1', before: 'Ich gebe', cue: 'mein Bruder / der Schlüssel', accepted: ['meinem Bruder den Schlüssel', 'meinem Bruder den Schluessel'], displayAnswer: 'meinem Bruder den Schlüssel', after: '.' },
          { id: '036-t2', before: 'Lena schenkt', cue: 'die Freundin / eine Tasche', accepted: ['der Freundin eine Tasche'], displayAnswer: 'der Freundin eine Tasche', after: '.' },
          { id: '036-t3', before: 'Wir schicken', cue: 'die Eltern / ein Foto', accepted: ['den Eltern ein Foto'], displayAnswer: 'den Eltern ein Foto', after: '.' },
          { id: '036-t4', before: 'Er bringt', cue: 'das Kind / ein Glas Wasser', accepted: ['dem Kind ein Glas Wasser'], displayAnswer: 'dem Kind ein Glas Wasser', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Swap BOTH nouns into two pronouns', ne: 'दुवै नाउनलाई दुई प्रोनाउनमा बदल्नुहोस्' },
        instruction: { en: 'Put the Akkusativ pronoun first, then the Dativ pronoun!', ne: 'पहिले Akkusativ प्रोनाउन र त्यसपछि Dativ प्रोनाउन लेख्नुहोस्!' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich schenke',
          cue: 'meiner Mutter das Buch',
          answer: 'es ihr',
          after: '.',
        },
        transformItems: [
          { id: '036-t5', before: 'Tobias gibt', cue: 'dem Chef den Bericht', accepted: ['ihn ihm'], displayAnswer: 'ihn ihm', after: '.' },
          { id: '036-t6', before: 'Lakshmi zeigt', cue: 'der Freundin die Wohnung', accepted: ['sie ihr'], displayAnswer: 'sie ihr', after: '.' },
          { id: '036-t7', before: 'Wir schicken', cue: 'den Eltern das Foto', accepted: ['es ihnen'], displayAnswer: 'es ihnen', after: '.' },
          { id: '036-t8', before: 'Ich kaufe', cue: 'dem Kind einen Ball', accepted: ['ihn ihm'], displayAnswer: 'ihn ihm', after: '.' },
        ],
      },
    ],
    yourTurn: {
      id: '036-own',
      cue: {
        en: 'Write one sentence giving, showing, sending, or buying something for someone (with two objects!).',
        ne: 'कसैलाई केही दिने, देखाउने, पठाउने वा किनिदिने दुई-अब्जेक्ट भएको एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich schicke meiner Schwester ein Foto aus München.',
      placeholder: {
        en: 'e.g. Ich gebe meinem Freund ...',
        ne: 'जस्तै: Ich gebe meinem Freund ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:gebe|gibst|gibt|geben|gebt|schenke|schenkst|schenkt|schenken|zeige|zeigst|zeigt|zeigen|schicke|schickst|schickt|schicken|kaufe|kaufst|kauft|kaufen|bringe|bringst|bringt|bringen|erkl(?:[aä]|ae)re|erkl(?:[aä]|ae)rst|erkl(?:[aä]|ae)rt|erkl(?:[aä]|ae)ren|leihe|leihst|leiht|leihen|empfehle|empfiehlst|empfiehlt|empfehlen|schreibe|schreibst|schreibt|schreiben|erz(?:[aä]|ae)hle|erz(?:[aä]|ae)hlst|erz(?:[aä]|ae)hlt|erz(?:[aä]|ae)hlen|w(?:[uü]|ue)nsche|w(?:[uü]|ue)nschst|w(?:[uü]|ue)nscht|w(?:[uü]|ue)nschen|koche|kochst|kocht|kochen|mache|machst|macht|machen)\\b'],
          ['\\b(?:dem|der|den|einem|einer|keinem|keiner|keinen|meinem|meiner|meinen|deinem|deiner|deinen|seinem|seiner|seinen|ihrem|ihrer|ihren|unserem|unserer|unseren|eurem|eurer|euren|diesem|dieser|diesen|mir|dir|ihm|ihr|uns|euch|ihnen)\\b'],
        ],
        minWords: 5,
        hint: {
          en: 'Use a two-object verb (gebe, schenke, zeige, schicke, kaufe) with a Dativ person and an Akkusativ thing.',
          ne: 'geben, schenken, zeigen, schicken वा kaufen सँग Dativ मान्छे र Akkusativ सामान दुवै लेख्नुहोस्।',
        },
        success: {
          en: 'Smooth two-object sentence! Now try saying it with two pronouns too.',
          ne: 'एकदम मिलेको दुई-अब्जेक्ट वाक्य! अब दुई प्रोनाउन राखेर पनि मनमनै भन्नुहोस्।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 037 — Reflexive Verben: Akkusativ (mich/dich), Dativ (mir/dir) & einander
  // =========================================================================
  {
    id: '037',
    number: 37,
    sectionId: 4,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Reflexive Verben: Akkusativ (mich/dich), Dativ (mir/dir) & einander',
    enTitle: "Self-verbs with sich: mich vs. mir & 'each other'",
    neTitle: "आफैँमा फर्किने भर्ब: mich/dich, mir/dir र 'एकअर्का'",
    enSubtitle: 'Use mich, dich, sich, uns, euch for everyday German self-verbs — and switch mich->mir, dich->dir when a second object appears.',
    neSubtitle: 'sich freuen, sich beeilen जस्ता दैनिक भर्बमा mich/dich/sich जोड्नुहोस्, र अर्को वस्तु आउँदा mir/dir मा बदल्नुहोस्।',
    patternPreview: 'Ich freue mich. · Ich wasche mir die Hände. · Wir treffen uns / helfen einander.',
    sourceRef: 'A-Grammatik §1.2, §3.2, B-Grammatik §1.3, C-Grammatik §1.3',
    thumbScene: 'reunion-smile',
    searchTerms:
      "037 37 a2 reflexive verben: akkusativ (mich/dich), dativ (mir/dir) & einander self-verbs with sich: mich vs. mir & 'each other' आफैँमा फर्किने भर्ब: mich/dich, mir/dir र 'एकअर्का' use mich, dich, sich, uns, euch for everyday german self-verbs — and switch mich->mir, dich->dir when a second object appears. sich freuen, sich beeilen जस्ता दैनिक भर्बमा mich/dich/sich जोड्नुहोस्, र अर्को वस्तु आउँदा mir/dir मा बदल्नुहोस्। ich freue mich. · ich wasche mir die hände. · wir treffen uns / helfen einander. a-grammatik §1.2, §3.2, b-grammatik §1.3, c-grammatik §1.3",
    colorKey: {
      aLabel: {
        en: 'No extra object -> mich / dich / sich',
        ne: 'अर्को वस्तु नहुँदा -> mich / dich / sich',
      },
      bLabel: {
        en: 'Extra object -> mir / dir (+ mutual einander)',
        ne: 'अर्को वस्तु हुँदा -> mir / dir (र एकअर्का einander)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'sich freuen, sich beeilen, sich interessieren',
          en: 'Everyday German self-verbs with mich, dich, sich',
          ne: 'दैनिक sich भर्बहरू: mich, dich, sich, uns, euch',
        },
        explain: {
          en: 'Many everyday German verbs always carry a self-pronoun (mich, dich, sich, uns, euch) right behind the verb.',
          ne: 'जर्मनका धेरै दैनिक भर्बहरूसँग भर्बको ठीक पछाडि mich, dich, sich, uns वा euch जोडिएरै आउँछ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich freue ' },
              {
                text: 'mich',
                tone: 'a',
                arrow: { en: 'right after verb', ne: 'भर्बको ठीक पछि' },
                align: 'right',
              },
              { text: ' riesig auf den Urlaub!' },
            ],
            gloss: {
              en: 'I am really looking forward to the vacation!',
              ne: 'म बिदाका लागि एकदम उत्साहित छु!',
            },
          },
          {
            parts: [
              { text: 'Hannah beeilt ' },
              {
                text: 'sich',
                tone: 'a',
                arrow: { en: 'always sich (er/sie/es)', ne: 'er/sie/es मा सधैँ sich' },
                align: 'right',
              },
              { text: ', denn der Zug kommt gleich.' },
            ],
            gloss: {
              en: 'Hannah hurries, because the train is coming soon.',
              ne: 'हाना हतार गर्छिन्, किनभने ट्रेन छिट्टै आउँदैछ।',
            },
          },
        ],
        scene: 'reunion-smile',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Match the self-pronoun to the subject',
            ne: 'कर्ताअनुसार sich को रूप मिलाउनुहोस्',
          },
          headers: [
            { label: { en: 'Subject', ne: 'कर्ता' } },
            { label: { en: 'Reflexive', ne: 'आफैँ बुझाउने शब्द' }, tone: 'a' },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'ich / du' }, { text: 'mich / dich', tone: 'a' }, { text: 'Ich beeile mich. / Freust du dich?' }],
            [{ text: 'er / sie / es' }, { text: 'sich', tone: 'a' }, { text: 'Er interessiert sich für Sport.' }],
            [{ text: 'wir / ihr' }, { text: 'uns / euch', tone: 'a' }, { text: 'Wir erholen uns am See.' }],
            [{ text: 'sie / Sie' }, { text: 'sich', tone: 'a' }, { text: 'Setzen Sie sich bitte!' }],
          ],
        },
        memo: {
          en: 'Nepali bridge: Nepali doesn\'t add "myself" to "I am happy", so learn sich freuen, sich beeilen, and sich erholen as one fixed chunk! And for er/sie/es/sie/Sie, ALWAYS use sich — say "Er freut sich", not "Er freut ihn."',
          ne: 'नेपालीमा "म खुसी छु" भन्दा "आफैँलाई" थपिँदैन, त्यसैले sich freuen, sich beeilen र sich erholen लाई एउटै शब्दजस्तै सिक्नुहोस्! अनि er/sie/es/Sie मा सधैँ sich लाग्छ — "Er freut sich" भन्नुहोस्, "Er freut ihn" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Lakshmi interessiert ' }, { text: 'sich', tone: 'a' }, { text: ' für Architektur.' }],
            gloss: { en: 'Lakshmi is interested in architecture.', ne: 'लक्ष्मीलाई आर्किटेक्चरमा रुचि छ।' },
          },
          {
            parts: [{ text: 'Beeilst du ' }, { text: 'dich', tone: 'a' }, { text: ' bitte? Es ist schon spät.' }],
            gloss: { en: 'Will you hurry up please? It is already late.', ne: 'तिमी अलि छिटो गर्छौ? ढिलो भइसक्यो।' },
          },
          {
            parts: [{ text: 'Am Sonntag ruhen wir ' }, { text: 'uns', tone: 'a' }, { text: ' einfach aus.' }],
            gloss: { en: 'On Sunday we just relax.', ne: 'आइतबार हामी यत्तिकै आराम गर्छौं।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Freust du ' }, { text: 'dich', tone: 'a' }, { text: ' schon auf die Party?' }],
            gloss: { en: 'Are you already looking forward to the party?', ne: 'तिमी पार्टीको लागि उत्साहित छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, total! Ich ziehe ' }, { text: 'mich', tone: 'a' }, { text: ' gerade um.' }],
            gloss: { en: 'Yes, totally! I am changing clothes right now.', ne: 'अँ, एकदम! म अहिल्यै लुगा फेर्दैछु।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'mich -> mir · dich -> dir (mit zweitem Objekt)',
          en: 'Switch mich -> mir & dich -> dir when a second object appears',
          ne: 'अर्को सामान/अङ्ग आउँदा mich -> mir र dich -> dir बन्छ',
        },
        explain: {
          en: 'Whenever a second direct object enters the sentence (hands, teeth, coffee, jacket), ich uses mir and du uses dir — all other pronouns stay unchanged!',
          ne: 'वाक्यमा अर्को सीधा वस्तु (हात, दाँत, कफी, ज्याकेट) आउनेबित्तिकै ich मा mir र du मा dir हुन्छ — अरू सबै प्रोनाउन उस्तै रहन्छन्!',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich wasche ' },
              {
                text: 'mich',
                tone: 'a',
                arrow: { en: 'no 2nd object', ne: 'अर्को वस्तु छैन' },
                align: 'right',
              },
              { text: '. Ich wasche ' },
              {
                text: 'mir',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'Dativ mir', ne: 'Dativ मा mir' },
                align: 'center',
              },
              { text: ' ' },
              {
                text: 'die Hände',
                tone: 'b',
                arrow: { en: '2nd object!', ne: 'अर्को वस्तु!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I wash myself. I wash my hands.',
              ne: 'म जीउ धुन्छु। म हात धुन्छु।',
            },
          },
          {
            parts: [
              { text: 'Kaufst du ' },
              {
                text: 'dir',
                tone: 'b',
                arrow: { en: 'for yourself', ne: 'आफ्नो लागि' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'einen Kaffee',
                tone: 'b',
                pos: 'top',
                arrow: { en: '2nd object', ne: 'अर्को वस्तु' },
                align: 'left',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'Are you buying yourself a coffee?',
              ne: 'तिमी आफ्नो लागि कफी किन्दैछौ?',
            },
          },
        ],
        scene: 'kitchen-cooking',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Only ich and du ever change!',
            ne: 'खाली ich र du मात्र बदलिन्छन्!',
          },
          headers: [
            { label: { en: 'Subject', ne: 'कर्ता' } },
            { label: { en: 'No extra object (Akk)', ne: 'वस्तु नहुँदा (Akk)' }, tone: 'a' },
            { label: { en: 'With extra object (Dat)', ne: 'वस्तु हुँदा (Dat)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'ich' }, { text: 'Ich wasche mich.', tone: 'a' }, { text: 'Ich wasche mir die Hände.', tone: 'b' }],
            [{ text: 'du' }, { text: 'Du ziehst dich an.', tone: 'a' }, { text: 'Du ziehst dir eine Jacke an.', tone: 'b' }],
            [{ text: 'er / sie / es' }, { text: 'Er kämmt sich.', tone: 'a' }, { text: 'Er putzt sich die Zähne.', tone: 'b' }],
            [{ text: 'wir / ihr' }, { text: 'Wir treffen uns.', tone: 'a' }, { text: 'Wir kaufen uns ein Eis.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Also use Dativ mir/dir with mental self-verbs that take a thing: sich etwas vorstellen (imagine) and sich etwas merken (remember). Say "Ich putze mir die Zähne", not "Ich putze mich die Zähne."',
          ne: 'हात, दाँत वा कफी जस्तो अर्को वस्तु आउँदा mich पन्छेर mir बन्छ — अनि sich etwas vorstellen (कल्पना गर्नु) र sich etwas merken (याद राख्नु) मा पनि सधैँ mir/dir लाग्छ! "Ich putze mir die Zähne" भन्नुहोस्, "Ich putze mich die Zähne" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Ich merke ' }, { text: 'mir', tone: 'b' }, { text: ' ' }, { text: 'deine Telefonnummer', tone: 'b' }, { text: '.' }],
            gloss: { en: 'I am memorizing your phone number.', ne: 'म तिम्रो फोन नम्बर याद राख्दैछु।' },
          },
          {
            parts: [{ text: 'Kannst du ' }, { text: 'dir', tone: 'b' }, { text: ' ' }, { text: 'ein Leben in Berlin', tone: 'b' }, { text: ' vorstellen?' }],
            gloss: { en: 'Can you imagine a life in Berlin?', ne: 'के तिमी बर्लिनको जीवन कल्पना गर्न सक्छौ?' },
          },
          {
            parts: [{ text: 'Jonas macht ' }, { text: 'sich', tone: 'b' }, { text: ' morgens ' }, { text: 'einen Tee', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Jonas makes himself a tea in the morning.', ne: 'जोनस बिहान आफ्नो लागि चिया बनाउँछन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Ziehst du ' }, { text: 'dir', tone: 'b' }, { text: ' ' }, { text: 'eine Jacke', tone: 'b' }, { text: ' an? Draußen ist es kalt.' }],
            gloss: { en: 'Are you putting on a jacket? It is cold outside.', ne: 'तिमी ज्याकेट लगाउँदैछौ? बाहिर जाडो छ।' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Gute Idee! Ich hole ' }, { text: 'mir', tone: 'b' }, { text: ' schnell ' }, { text: 'meine Mütze', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Good idea! I will quickly grab my beanie.', ne: 'राम्रो कुरा! म छिट्टै मेरो टोपी ल्याउँछु।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'uns / euch / sich & einander (gegenseitig)',
          en: 'Saying "each other" clearly with uns/sich or einander',
          ne: '"एकअर्का" भन्न uns/euch/sich वा स्पष्ट einander',
        },
        explain: {
          en: 'Plural uns, euch, sich often mean "each other" — use einander (or miteinander, füreinander) whenever you want zero doubt.',
          ne: 'प्लुरलमा uns, euch र sich ले प्रायः "एकअर्का" बुझाउँछन् — तर अझै स्पष्ट पार्न einander (वा miteinander, füreinander) प्रयोग गर्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi und Lena kennen ' },
              {
                text: 'sich',
                tone: 'b',
                arrow: { en: 'each other', ne: 'एकअर्कालाई' },
                align: 'right',
              },
              { text: ' seit drei Jahren.' },
            ],
            gloss: {
              en: 'Lakshmi and Lena have known each other for three years.',
              ne: 'लक्ष्मी र लेनाले एकअर्कालाई तीन वर्षदेखि चिन्छन्।',
            },
          },
          {
            parts: [
              { text: 'Wir helfen ' },
              {
                text: 'einander',
                tone: 'b',
                arrow: { en: '100% mutual', ne: 'ठ्याक्कै एकअर्कालाई' },
                align: 'right',
              },
              { text: ' und sprechen oft ' },
              {
                text: 'miteinander',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'with each other', ne: 'एकअर्कासँग' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We help each other and often talk with each other.',
              ne: 'हामी एकअर्कालाई मद्दत गर्छौं र धेरैजसो आपसमा कुरा गर्छौं।',
            },
          },
        ],
        scene: 'support-comfort',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Mutual "each other" patterns',
            ne: '"एकअर्का" बुझाउने सजिला प्याटर्न',
          },
          headers: [
            { label: { en: 'Form', ne: 'रूप' }, tone: 'b' },
            { label: { en: 'Example', ne: 'उदाहरण' } },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'uns / euch / sich', tone: 'b' }, { text: 'Wir treffen uns um sechs.' }, { text: 'We meet (each other) at six.' }],
            [{ text: 'einander', tone: 'b' }, { text: 'Sie verstehen einander gut.' }, { text: 'They understand each other well.' }],
            [{ text: 'miteinander', tone: 'b' }, { text: 'Wir reden miteinander.' }, { text: 'We talk with each other.' }],
            [{ text: 'füreinander / voneinander', tone: 'b' }, { text: 'Wir lernen voneinander.' }, { text: 'We learn from each other.' }],
          ],
        },
        memo: {
          en: 'Prepositions fuse into one single word with einander: miteinander (with each other), füreinander (for each other), voneinander (from each other) — and einander never changes endings!',
          ne: 'प्रिपोजिसन र einander मिलेर एउटै शब्द बन्छन्: miteinander (एकअर्कासँग), füreinander (एकअर्काका लागि), voneinander (एकअर्काबाट) — अनि einander को रूप कहिल्यै बदलिँदैन!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Wann trefft ihr ' }, { text: 'euch', tone: 'b' }, { text: ' am Wochenende?' }],
            gloss: { en: 'When are you all meeting up on the weekend?', ne: 'तिमीहरू विकेन्डमा कहिले भेट्छौ?' },
          },
          {
            parts: [{ text: 'Gute Freunde sind immer ' }, { text: 'füreinander', tone: 'b' }, { text: ' da.' }],
            gloss: { en: 'Good friends are always there for each other.', ne: 'असल साथीहरू सधैँ एकअर्काको साथमा हुन्छन्।' },
          },
          {
            parts: [{ text: 'Die Gäste konnten ' }, { text: 'einander', tone: 'b' }, { text: ' wegen der Musik kaum hören.' }],
            gloss: { en: 'The guests could barely hear each other because of the music.', ne: 'म्युजिकले गर्दा पाहुनाहरूले एकअर्काको आवाज बल्लतल्ल सुन्न सके।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Woher kennt ihr ' }, { text: 'euch', tone: 'b' }, { text: ' eigentlich?' }],
            gloss: { en: 'How do you two actually know each other?', ne: 'तिमीहरूले एकअर्कालाई कसरी चिन्यौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Aus dem Sprachkurs! Wir lernen viel ' }, { text: 'voneinander', tone: 'b' }, { text: '.' }],
            gloss: { en: 'From the language course! We learn a lot from each other.', ne: 'भाषा कोर्सबाट! हामी एकअर्काबाट धेरै कुरा सिक्छौं।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Keep mich, dich, sich, uns, euch right after the verb in everyday self-verbs (Ich freue mich / Er beeilt sich).',
        'Switch only ich to mir and du to dir whenever a second direct object appears (Ich wasche mir die Hände).',
        'Express mutual "each other" with uns/euch/sich or unmistakable einander (Wir helfen einander / sprechen miteinander).',
      ],
      ne: [
        'दैनिक sich भर्बमा भर्बको ठीक पछाडि mich, dich, sich, uns, euch राख्नुहोस् (Ich freue mich / Er beeilt sich)।',
        'अर्को सीधा वस्तु आउँदा खाली ich लाई mir र du लाई dir बनाउनुहोस् (Ich wasche mir die Hände)।',
        '"एकअर्का" भन्न uns/euch/sich वा स्पष्ट einander प्रयोग गर्नुहोस् (Wir helfen einander / sprechen miteinander)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the matching self-pronoun', ne: 'मिल्ने sich प्रोनाउन छान्नुहोस्' },
        instruction: { en: 'Tap the reflexive pronoun that matches the subject.', ne: 'कर्ताअनुसार मिल्ने प्रोनाउन छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Hannah beeilt',
          options: ['ihr', 'sich'],
          circled: 'sich',
          after: '.',
        },
        slashItems: [
          { id: '037-s1', before: 'Ich freue', options: ['mich', 'sich'], correct: 'mich', after: 'auf das Konzert.' },
          { id: '037-s2', before: 'Interessierst du', options: ['dich', 'dir'], correct: 'dich', after: 'für Fotografie?' },
          { id: '037-s3', before: 'Jonas erholt', options: ['ihn', 'sich'], correct: 'sich', after: 'am Wochenende.' },
          { id: '037-s4', before: 'Setzen Sie', options: ['Sie', 'sich'], correct: 'sich', after: 'bitte hin!' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Akkusativ (mich/dich) or Dativ (mir/dir)?', ne: 'mich/dich कि mir/dir?' },
        instruction: { en: 'Write the verb + right reflexive pronoun (+ extra object if given).', ne: 'दिएको संकेतलाई सही भर्ब र mich/mir/dich/dir सँग लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich',
          cue: 'sich die Hände waschen',
          answer: 'wasche mir die Hände',
          after: '.',
        },
        transformItems: [
          { id: '037-t1', before: 'Ich', cue: 'sich die Zähne putzen', accepted: ['putze mir die Zähne', 'putze mir die Zaehne'], displayAnswer: 'putze mir die Zähne', after: '.' },
          { id: '037-t2', before: 'Du', cue: 'sich eine Jacke kaufen', accepted: ['kaufst dir eine Jacke'], displayAnswer: 'kaufst dir eine Jacke', after: '.' },
          { id: '037-t3', before: 'Ich', cue: 'sich die Nummer merken', accepted: ['merke mir die Nummer'], displayAnswer: 'merke mir die Nummer', after: '.' },
          { id: '037-t4', before: 'Ich', cue: 'sich beeilen', accepted: ['beeile mich'], displayAnswer: 'beeile mich', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Spot mir vs. mich & mutual einander', ne: 'mir/mich र einander छान्नुहोस्' },
        instruction: { en: 'Choose the clearest form for each everyday line.', ne: 'हरेक दैनिक वाक्यमा सबैभन्दा मिल्ने रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Wir sprechen oft',
          options: ['miteinander', 'mit uns'],
          circled: 'miteinander',
          after: 'Deutsch.',
        },
        slashItems: [
          { id: '037-s5', before: 'Ich mache', options: ['mich', 'mir'], correct: 'mir', after: 'morgens einen Kaffee.' },
          { id: '037-s6', before: 'Kannst du', options: ['dich', 'dir'], correct: 'dir', after: 'das vorstellen?' },
          { id: '037-s7', before: 'Lakshmi und Jonas treffen', options: ['sich', 'ihnen'], correct: 'sich', after: 'im Park.' },
          { id: '037-s8', before: 'Wir helfen', options: ['einander', 'sich'], correct: 'einander', after: 'beim Lernen.' },
        ],
      },
    ],
    yourTurn: {
      id: '037-own',
      cue: {
        en: 'Write one German sentence with a reflexive verb (like sich freuen, sich beeilen, sich etwas kaufen, or miteinander).',
        ne: 'sich freuen, sich beeilen, sich etwas kaufen वा miteinander प्रयोग गरेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich freue mich auf das Wochenende und kaufe mir ein neues Buch.',
      placeholder: {
        en: 'e.g. Ich freue mich auf ...',
        ne: 'जस्तै: Ich freue mich auf ...',
      },
      checkRule: {
        groups: [
          [
            '\\bich\\b.*\\b(?:mich|mir)\\b|\\b(?:mich|mir)\\b.*\\bich\\b',
            '\\bdu\\b.*\\b(?:dich|dir)\\b|\\b(?:dich|dir)\\b.*\\bdu\\b',
            '\\bwir\\b.*\\buns\\b|\\buns\\b.*\\bwir\\b',
            '\\bihr\\b.*\\beuch\\b|\\beuch\\b.*\\bihr\\b',
            '\\bsich\\b',
            '\\b(?:einander|miteinander|voneinander|f(?:[uü]|ue)reinander|nebeneinander|gegeneinander)\\b',
            '\\b(?:setz|beeil|freu|zieh|wasch|putz|ruh|erhol|merk|kauf|mach|k(?:[aä]|ae)mm)(?:e|t)?\\b.*\\b(?:dich|dir|euch)\\b',
          ],
        ],
        minWords: 4,
        hint: {
          en: 'Include a subject and a reflexive pronoun (mich, dich, sich, uns, mir, dir) or einander.',
          ne: 'कर्ता र mich, dich, sich, uns, mir, dir वा einander मध्ये एउटा राखेर पूरा वाक्य लेख्नुहोस्।',
        },
        success: {
          en: 'Awesome self-verb sentence! That sounds completely natural.',
          ne: 'एकदम मिलेको sich भर्ब वाक्य! सुन्दा पनि स्वाभाविक लाग्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 038 — Präpositionen mit Dativ (aus, bei, mit, nach, seit, von, zu)
  // =========================================================================
  {
    id: '038',
    number: 38,
    sectionId: 4,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Präpositionen mit Dativ (aus, bei, mit, nach, seit, von, zu)',
    enTitle: 'Prepositions that ALWAYS trigger Dativ',
    neTitle: 'सधैँ Dativ लिने प्रिपोजिसन (aus, bei, mit, nach, seit, von, zu)',
    enSubtitle: 'Lock in the famous 7 Dativ prepositions (+ außer, gegenüber) and their smooth contractions.',
    neSubtitle: 'aus, bei, mit, nach, seit, von, zu पछि सधैँ Dativ आउँछ; beim, vom, zum, zur छोटो रूप सिक्नुहोस्।',
    patternPreview: 'mit dem Bus · zum Arzt · zur Arbeit · seit einem Jahr · bei meiner Oma',
    sourceRef: 'A-Grammatik §5.1',
    thumbScene: 'transit-train',
    searchTerms:
      '038 38 a2 präpositionen mit dativ (aus, bei, mit, nach, seit, von, zu) prepositions that always trigger dativ सधैँ dativ लिने प्रिपोजिसन (aus, bei, mit, nach, seit, von, zu) lock in the famous 7 dativ prepositions (+ außer, gegenüber) and their smooth contractions. aus, bei, mit, nach, seit, von, zu पछि सधैँ dativ आउँछ; beim, vom, zum, zur छोटो रूप सिक्नुहोस्। mit dem bus · zum arzt · zur arbeit · seit einem jahr · bei meiner oma a-grammatik §5.1',
    colorKey: {
      aLabel: {
        en: 'Dativ triggers (aus, bei, mit, nach, seit, von, zu)',
        ne: 'Dativ ट्रिगर शब्द (aus, bei, mit, nach, seit, von, zu)',
      },
      bLabel: {
        en: 'Natural fusions (beim, vom, zum, zur)',
        ne: 'जोडिने छोटो रूप (beim, vom, zum, zur)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'aus, außer, bei, gegenüber, mit, nach, seit, von, zu',
          en: 'The famous Dativ preposition crew',
          ne: 'सधैँ Dativ लिने ९ प्रिपोजिसन',
        },
        explain: {
          en: 'After aus, außer, bei, gegenüber, mit, nach, seit, von, or zu, every noun or pronoun MUST switch to Dativ.',
          ne: 'aus, außer, bei, gegenüber, mit, nach, seit, von वा zu पछि आउने हरेक नाउन र प्रोनाउन सधैँ Dativ मै हुन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi fährt ' },
              {
                text: 'mit dem Bus',
                tone: 'a',
                arrow: { en: 'mit + Dativ', ne: 'mit पछि Dativ' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'zu ihrer Oma',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'zu + Dativ', ne: 'zu पछि Dativ' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi goes by bus to her grandma.',
              ne: 'लक्ष्मी बसमा आफ्नो हजुरआमाकहाँ जान्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Die Apotheke liegt ' },
              {
                text: 'gegenüber dem Bahnhof',
                tone: 'a',
                arrow: { en: 'gegenüber + Dativ', ne: 'gegenüber पछि Dativ' },
                align: 'right',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The pharmacy is across from the train station.',
              ne: 'फार्मेसी रेल स्टेसनको ठीक पारिपट्टि छ।',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Chant: aus, bei, mit, nach, seit, von, zu (+ außer, gegenüber)',
            ne: 'लयमा याद राख्नुहोस्: aus, bei, mit, nach, seit, von, zu',
          },
          headers: [
            { label: { en: 'Preposition', ne: 'प्रिपोजिसन' }, tone: 'a' },
            { label: { en: 'Everyday meaning', ne: 'अर्थ' } },
            { label: { en: 'Dativ example', ne: 'Dativ उदाहरण' } },
          ],
          rows: [
            [{ text: 'aus / von', tone: 'a' }, { text: 'out of / from' }, { text: 'aus dem Haus · von meiner Freundin' }],
            [{ text: 'bei / zu', tone: 'a' }, { text: 'at / to (person/spot)' }, { text: 'bei meiner Oma · zu dir' }],
            [{ text: 'mit / nach', tone: 'a' }, { text: 'with, by / after, to city' }, { text: 'mit dem Zug · nach dem Kurs' }],
            [{ text: 'seit', tone: 'a' }, { text: 'since / for (ongoing)' }, { text: 'seit einem Monat' }],
            [{ text: 'außer / gegenüber', tone: 'a' }, { text: 'except / across from' }, { text: 'außer mir · gegenüber der Post' }],
          ],
        },
        memo: {
          en: 'No guessing needed — whenever you hear one of these 9 words, automatically fire Dativ! Say "mit dem Zug", not "mit den Zug."',
          ne: 'यी ९ शब्दमध्ये कुनै पनि आएपछि सोचिरहनै पर्दैन — सिधै Dativ लगाउनुहोस्! "mit dem Zug" भन्नुहोस्, "mit den Zug" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Kommst du ' }, { text: 'mit mir', tone: 'a' }, { text: ' ins Kino?' }],
            gloss: { en: 'Are you coming to the cinema with me?', ne: 'तिमी मसँग सिनेमा हेर्न आउँछौ?' },
          },
          {
            parts: [{ text: 'Alle waren da, ' }, { text: 'außer meinem Bruder', tone: 'a' }, { text: '.' }],
            gloss: { en: 'Everyone was there, except my brother.', ne: 'मेरो भाइबाहेक अरू सबै आएका थिए।' },
          },
          {
            parts: [{ text: 'Nach ' }, { text: 'der Arbeit', tone: 'a' }, { text: ' gehe ich gern joggen.' }],
            gloss: { en: 'After work I like to go jogging.', ne: 'काम सकिएपछि म जगिङ जान मन पराउँछु।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo wohnst du gerade? Allein?' }],
            gloss: { en: 'Where are you living right now? Alone?', ne: 'तिमी अहिले कहाँ बस्छौ? एक्लै?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Nein, ich wohne noch ' }, { text: 'bei meinen Eltern', tone: 'a' }, { text: '.' }],
            gloss: { en: 'No, I still live with my parents.', ne: 'होइन, म अझै आमाबुबासँगै बस्छु।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'beim, vom, zum, zur',
          en: 'The 4 natural everyday contractions',
          ne: 'दैनिक बोलचालका ४ छोटा रूप: beim, vom, zum, zur',
        },
        explain: {
          en: 'Blend bei + dem -> beim, von + dem -> vom, zu + dem -> zum, and zu + der -> zur for smooth everyday German.',
          ne: 'सामान्य जर्मनमा bei + dem = beim, von + dem = vom, zu + dem = zum र zu + der = zur जोडेर भनिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Jonas geht erst ' },
              {
                text: 'zum Arzt',
                tone: 'b',
                arrow: { en: 'zu + dem', ne: 'zu र dem जोडेर' },
                align: 'right',
              },
              { text: ' und dann ' },
              {
                text: 'zur Arbeit',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'zu + der', ne: 'zu र der जोडेर' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas goes to the doctor first and then to work.',
              ne: 'जोनस पहिले डाक्टरकहाँ जान्छन् र त्यसपछि काममा जान्छन्।',
            },
          },
          {
            parts: [
              { text: 'Wir kommen gerade ' },
              {
                text: 'vom Bahnhof',
                tone: 'b',
                arrow: { en: 'von + dem', ne: 'von र dem जोडेर' },
                align: 'right',
              },
              { text: ' und holen noch Brötchen ' },
              {
                text: 'beim Bäcker',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'bei + dem', ne: 'bei र dem जोडेर' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We are just coming from the station and grabbing bread rolls at the bakery.',
              ne: 'हामी भर्खर रेल स्टेसनबाट आउँदैछौं र बेकरीबाट पाउरोटी पनि लिँदैछौं।',
            },
          },
        ],
        scene: 'doctor-clinic',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'The 4 contractions you hear every single day',
            ne: 'हरेक दिन सुनिने ४ वटा जोडिएका रूप',
          },
          headers: [
            { label: { en: 'Full words', ne: 'पूरा रूप' } },
            { label: { en: 'Natural fusion', ne: 'छोटो रूप' }, tone: 'b' },
            { label: { en: 'Everyday examples', ne: 'दैनिक उदाहरण' } },
          ],
          rows: [
            [{ text: 'bei + dem' }, { text: 'beim', tone: 'b' }, { text: 'beim Arzt · beim Sport · beim Essen' }],
            [{ text: 'von + dem' }, { text: 'vom', tone: 'b' }, { text: 'vom Bahnhof · vom Kurs · vom Chef' }],
            [{ text: 'zu + dem' }, { text: 'zum', tone: 'b' }, { text: 'zum Bahnhof · zum Frühstück · zum Glück' }],
            [{ text: 'zu + der' }, { text: 'zur', tone: 'b' }, { text: 'zur Arbeit · zur Uni · zur Bank' }],
          ],
        },
        memo: {
          en: 'Only split zum or beim when you strongly point at one specific thing ("zu DEM Arzt, nicht zu dem anderen"). Otherwise always blend them!',
          ne: 'कुनै एउटा खास मान्छे वा ठाउँ औँल्याउँदा मात्र छुट्टाएर भनिन्छ — नत्र दैनिक कुराकानीमा सधैँ beim, vom, zum, zur नै चलाउनुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Lakshmi ist gerade ' }, { text: 'beim Zahnarzt', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Lakshmi is at the dentist right now.', ne: 'लक्ष्मी अहिले दाँतको डाक्टरकहाँ छिन्।' },
          },
          {
            parts: [{ text: 'Gehen wir zu Fuß ' }, { text: 'zur Uni', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Shall we walk to university?', ne: 'के हामी हिँडेर युनिभर्सिटी जाने?' },
          },
          {
            parts: [{ text: 'Ich komme direkt ' }, { text: 'vom Training', tone: 'b' }, { text: '.' }],
            gloss: { en: 'I am coming straight from training.', ne: 'म सिधै ट्रेनिङबाट आउँदैछु।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Woher kommst du denn gerade?' }],
            gloss: { en: 'Where are you just coming from?', ne: 'तिमी भर्खर कहाँबाट आउँदैछौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich komme ' }, { text: 'vom Bahnhof', tone: 'b' }, { text: ' und muss jetzt ' }, { text: 'zur Arbeit', tone: 'b' }, { text: '.' }],
            gloss: { en: 'I am coming from the station and have to go to work now.', ne: 'म रेल स्टेसनबाट आउँदैछु र अब काममा जानुपर्छ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'seit + Dativ + Präsens',
          en: 'Use PRESENT tense with seit for things still going on',
          ne: 'अझै चलिरहेको काममा seit सँग Präsens (वर्तमान काल)',
        },
        explain: {
          en: 'For something that started in the past and is STILL true right now, pair seit + Dativ with the present tense — not past tense!',
          ne: 'पहिले सुरु भएर अझै चलिरहेको काम बताउँदा seit + Dativ सँग वर्तमान काल (Präsens) चलाउनुहोस् — विगत होइन!',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'lerne',
                tone: 'a',
                arrow: { en: 'present tense!', ne: 'वर्तमान काल!' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'seit sechs Monaten',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'Dativ plural -n', ne: 'प्लुरल Dativ -n' },
                align: 'left',
              },
              { text: ' Deutsch.' },
            ],
            gloss: {
              en: 'I have been learning German for six months.',
              ne: 'म ६ महिनादेखि जर्मन सिक्दैछु।',
            },
          },
          {
            parts: [
              { text: 'Lena ' },
              {
                text: 'wohnt',
                tone: 'a',
                arrow: { en: 'still lives here', ne: 'अझै यहीँ बस्छिन्' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'seit einem Jahr',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'seit + Dativ', ne: 'seit पछि Dativ' },
                align: 'left',
              },
              { text: ' in Hamburg.' },
            ],
            gloss: {
              en: 'Lena has been living in Hamburg for a year.',
              ne: 'लेना एक वर्षदेखि ह्यामबर्गमा बस्दैछिन्।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'seit + Dativ + present tense',
            ne: 'seit + Dativ + वर्तमान काल',
          },
          headers: [
            { label: { en: 'Present verb', ne: 'वर्तमान भर्ब' } },
            { label: { en: 'seit + Dativ', ne: 'seit पछि Dativ' }, tone: 'a' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'Ich lerne' }, { text: 'seit einer Woche', tone: 'a' }, { text: 'for a week (still now)' }],
            [{ text: 'Er arbeitet' }, { text: 'seit einem Monat', tone: 'a' }, { text: 'for a month (still now)' }],
            [{ text: 'Wir wohnen' }, { text: 'seit zwei Jahren', tone: 'a' }, { text: 'for two years (still now)' }],
            [{ text: 'Sie ist hier' }, { text: 'seit Montag', tone: 'a' }, { text: 'since Monday (still now)' }],
          ],
        },
        memo: {
          en: 'Nepali bridge! Nepali also uses present tense with "since" (I am learning since 6 months) — German seit works the exact same way! Say "Ich wohne seit einem Jahr hier", not "Ich habe seit einem Jahr hier gewohnt."',
          ne: 'नेपालीसँग ठ्याक्कै मिल्छ! नेपालीमा पनि "देखि" सँग वर्तमान काल आउँछ ("म ६ महिनादेखि जर्मन सिक्दैछु") — जर्मन seit पनि उस्तै हो! "Ich wohne seit einem Jahr hier" भन्नुहोस्, "Ich habe seit einem Jahr hier gewohnt" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Ben spielt ' }, { text: 'seit drei Jahren', tone: 'a' }, { text: ' Gitarre.' }],
            gloss: { en: 'Ben has been playing guitar for three years.', ne: 'बेन तीन वर्षदेखि गितार बजाउँदैछन्।' },
          },
          {
            parts: [{ text: 'Ich warte ' }, { text: 'seit zwanzig Minuten', tone: 'a' }, { text: ' auf die Bahn.' }],
            gloss: { en: 'I have been waiting for the train for twenty minutes.', ne: 'म २० मिनेटदेखि ट्रेन कुरिरहेको छु।' },
          },
          {
            parts: [{ text: 'Wir kennen uns ' }, { text: 'seit dem Sommer', tone: 'a' }, { text: '.' }],
            gloss: { en: 'We have known each other since the summer.', ne: 'हामीले गर्मीदेखि एकअर्कालाई चिनेका हौं।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Seit wann wohnst du in München?' }],
            gloss: { en: 'Since when have you been living in Munich?', ne: 'तिमी कहिलेदेखि म्युनिखमा बस्दैछौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich wohne ' }, { text: 'seit acht Monaten', tone: 'a' }, { text: ' hier.' }],
            gloss: { en: 'I have been living here for eight months.', ne: 'म आठ महिनादेखि यहाँ बस्दैछु।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Always trigger Dativ after aus, außer, bei, gegenüber, mit, nach, seit, von, and zu (mit dem Bus, bei meiner Oma).',
        'Use the natural contractions beim, vom, zum, and zur in everyday speech (zum Arzt, zur Arbeit).',
        'Pair seit + Dativ with the present tense for actions still going on today (Ich lerne seit sechs Monaten Deutsch).',
      ],
      ne: [
        'aus, außer, bei, gegenüber, mit, nach, seit, von र zu पछि सधैँ Dativ लगाउनुहोस् (mit dem Bus, bei meiner Oma)।',
        'दैनिक कुराकानीमा beim, vom, zum र zur छोटो रूप चलाउनुहोस् (zum Arzt, zur Arbeit)।',
        'अझै चलिरहेको काममा seit + Dativ सँग वर्तमान काल प्रयोग गर्नुहोस् (Ich lerne seit sechs Monaten Deutsch)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the Dativ form after each trigger', ne: 'प्रिपोजिसनपछि सही Dativ रूप छान्नुहोस्' },
        instruction: { en: 'Tap the Dativ form that matches each preposition.', ne: 'प्रिपोजिसनसँग मिल्ने Dativ रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich fahre mit',
          options: ['dem', 'den'],
          circled: 'dem',
          after: 'Bus.',
        },
        slashItems: [
          { id: '038-s1', before: 'Lakshmi wohnt bei', options: ['ihre', 'ihrer'], correct: 'ihrer', after: 'Tante.' },
          { id: '038-s2', before: 'Nach', options: ['dem', 'den'], correct: 'dem', after: 'Kurs trinken wir Kaffee.' },
          { id: '038-s3', before: 'Der Brief kommt von', options: ['meinem', 'meinen'], correct: 'meinem', after: 'Bruder.' },
          { id: '038-s4', before: 'Die Bank liegt gegenüber', options: ['das', 'dem'], correct: 'dem', after: 'Hotel.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Build natural Dativ contractions & plurals', ne: 'छोटो रूप र Dativ प्लुरल बनाउनुहोस्' },
        instruction: { en: 'Combine the preposition and noun cleanly (use beim, vom, zum, zur!).', ne: 'प्रिपोजिसन र नाउन जोडेर लेख्नुहोस् (beim, vom, zum, zur प्रयोग गर्नुहोस्!)।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich gehe heute',
          cue: 'zu + der Arzt',
          answer: 'zum Arzt',
          after: '.',
        },
        transformItems: [
          { id: '038-t1', before: 'Hannah fährt früh', cue: 'zu + die Arbeit', accepted: ['zur Arbeit'], displayAnswer: 'zur Arbeit', after: '.' },
          { id: '038-t2', before: 'Jonas ist gerade', cue: 'bei + der Bäcker', accepted: ['beim Bäcker', 'beim Baecker'], displayAnswer: 'beim Bäcker', after: '.' },
          { id: '038-t3', before: 'Wir kommen direkt', cue: 'von + der Bahnhof', accepted: ['vom Bahnhof'], displayAnswer: 'vom Bahnhof', after: '.' },
          { id: '038-t4', before: 'Ich treffe mich', cue: 'mit + die Freunde', accepted: ['mit den Freunden'], displayAnswer: 'mit den Freunden', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Check tense & Dativ with seit', ne: 'seit सँग सही काल र Dativ छान्नुहोस्' },
        instruction: { en: 'Tap the correct German form in each sentence.', ne: 'हरेक वाक्यमा सही जर्मन रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich',
          options: ['lerne', 'lernte'],
          circled: 'lerne',
          after: 'seit einem Jahr Deutsch.',
        },
        slashItems: [
          { id: '038-s5', before: 'Wir wohnen seit', options: ['zwei Jahre', 'zwei Jahren'], correct: 'zwei Jahren', after: 'in Köln.' },
          { id: '038-s6', before: 'Tobias', options: ['arbeitet', 'hat gearbeitet'], correct: 'arbeitet', after: 'seit Mai in dieser Firma.' },
          { id: '038-s7', before: 'Alle kommen außer', options: ['mich', 'mir'], correct: 'mir', after: 'mit dem Auto.' },
          { id: '038-s8', before: 'Seit', options: ['einer', 'eine'], correct: 'einer', after: 'Woche scheint die Sonne.' },
        ],
      },
    ],
    yourTurn: {
      id: '038-own',
      cue: {
        en: 'Write one German sentence using a Dativ preposition (mit, bei, seit, aus, von, zum, or zur).',
        ne: 'mit, bei, seit, aus, von, zum वा zur प्रयोग गरेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich fahre jeden Morgen mit dem Bus zur Uni.',
      placeholder: {
        en: 'e.g. Ich lerne seit sechs Monaten Deutsch ...',
        ne: 'जस्तै: Ich lerne seit sechs Monaten Deutsch ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:aus|außer|ausser|bei|beim|gegen(?:[uü]|ue)ber|mit|nach|seit|von|vom|zu|zum|zur)\\b'],
          ['(?:^|\\s)(?:dem|der|den|einem|einer|keinem|keiner|keinen|meinem|meiner|meinen|deinem|deiner|deinen|seinem|seiner|seinen|ihrem|ihrer|ihren|unserem|unserer|unseren|eurem|eurer|euren|diesem|dieser|diesen|mir|dir|ihm|ihr|uns|euch|ihnen|beim|vom|zum|zur|freunden|kindern|eltern|kollegen|leuten|g(?:[aä]|ae)sten|monaten|jahren|wochen|tagen|stunden|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|januar|februar|m(?:[aä]|ae)rz|april|mai|juni|juli|august|september|oktober|november|dezember|hause|nepal|deutschland|(?:[oö]|oe)sterreich|indien|japan|berlin|m(?:[uü]|ue)nchen|hamburg|k(?:[oö]|oe)ln|wien|z(?:[uü]|ue)rich|kathmandu|pokhara|lena|jonas|lakshmi|tobias|hannah)(?:[.,!?;:\\s]|$)'],
        ],
        minWords: 4,
        hint: {
          en: 'Use a Dativ preposition (mit, bei, seit, von, zu) followed by a Dativ article or contraction (dem, der, beim, zum, zur).',
          ne: 'mit, bei, seit, von वा zu पछि सही Dativ रूप (dem, der, beim, zum, zur) लेख्नुहोस्।',
        },
        success: {
          en: 'Clean Dativ trigger! Say it aloud at normal speed.',
          ne: 'एकदम सही Dativ प्रिपोजिसन! एकचोटि स्वाभाविक गतिमा भन्नुहोस्।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 039 — Wechselpräpositionen: Wo? (Dativ) vs. Wohin? (Akkusativ)
  // =========================================================================
  {
    id: '039',
    number: 39,
    sectionId: 4,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Wechselpräpositionen: Wo? (Dativ) vs. Wohin? (Akkusativ)',
    enTitle: 'Two-way prepositions: still spot (Dativ) vs. moving into (Akkusativ)',
    neTitle: 'दोहोरो प्रिपोजिसन: कहाँ? (Dativ) vs. कता? (Akkusativ)',
    enSubtitle: 'Master the 9 space prepositions: static location = Dativ, movement to a new spot = Akkusativ.',
    neSubtitle: 'स्थिर ठाउँ (कहाँ?) मा Dativ, र अर्को ठाउँतिर सर्दा (कता?) Akkusativ लगाउनुहोस्।',
    patternPreview: 'Ich bin im Kino (Wo? -> Dativ). vs. Ich gehe ins Kino (Wohin? -> Akkusativ).',
    sourceRef: 'A-Grammatik §5.3, B-Grammatik §5.3',
    thumbScene: 'afternoon-park',
    searchTerms:
      '039 39 a2 wechselpräpositionen: wo? (dativ) vs. wohin? (akkusativ) two-way prepositions: still spot (dativ) vs. moving into (akkusativ) दोहोरो प्रिपोजिसन: कहाँ? (dativ) vs. कता? (akkusativ) master the 9 space prepositions: static location = dativ, movement to a new spot = akkusativ. स्थिर ठाउँ (कहाँ?) मा dativ, र अर्को ठाउँतिर सर्दा (कता?) akkusativ लगाउनुहोस्। ich bin im kino (wo? -> dativ). vs. ich gehe ins kino (wohin? -> akkusativ). a-grammatik §5.3, b-grammatik §5.3',
    colorKey: {
      aLabel: {
        en: 'Wo? Still location -> Dativ (im, am, auf dem)',
        ne: 'कहाँ? स्थिर ठाउँ -> Dativ (im, am, auf dem)',
      },
      bLabel: {
        en: 'Wohin? Direction -> Akkusativ (ins, ans, auf den)',
        ne: 'कता? दिशा/गति -> Akkusativ (ins, ans, auf den)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Die 9 Wechselpräpositionen im Raum',
          en: 'Picture the 9 spatial prepositions around a box',
          ne: 'ठाउँ बताउने ९ वटा दोहोरो प्रिपोजिसन',
        },
        explain: {
          en: 'Only 9 spatial prepositions switch between Dativ and Akkusativ: in, an, auf, über, unter, vor, hinter, neben, and zwischen.',
          ne: 'जम्मा ९ वटा ठाउँ बताउने प्रिपोजिसन मात्र Dativ र Akkusativ मा बदलिन्छन्: in, an, auf, über, unter, vor, hinter, neben र zwischen।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Laptop liegt ' },
              {
                text: 'auf dem Tisch',
                tone: 'a',
                arrow: { en: 'Wo? -> Dativ', ne: 'कहाँ? -> Dativ' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'neben der Lampe',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'still spot', ne: 'स्थिर ठाउँ' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The laptop is on the table next to the lamp.',
              ne: 'ल्यापटप टेबलमा बत्तीको छेउमा छ।',
            },
          },
          {
            parts: [
              { text: 'Das Café liegt ' },
              {
                text: 'zwischen dem Kino',
                tone: 'a',
                arrow: { en: 'between A', ne: 'सिनेमा र...' },
                align: 'right',
              },
              { text: ' und ' },
              {
                text: 'der Bank',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'and B (Dativ)', ne: 'बैंकको बीचमा' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The café is between the cinema and the bank.',
              ne: 'क्याफे सिनेमा हल र बैंकको बीचमा छ।',
            },
          },
        ],
        scene: 'home-living',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'All 9 two-way prepositions at a glance',
            ne: 'सबै ९ दोहोरो प्रिपोजिसन एकै नजरमा',
          },
          headers: [
            { label: { en: 'Preposition', ne: 'प्रिपोजिसन' }, tone: 'a' },
            { label: { en: 'Spatial meaning', ne: 'अर्थ' } },
            { label: { en: 'Still location (Wo? Dativ)', ne: 'कहाँ? (Dativ)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'in / an / auf', tone: 'a' }, { text: 'inside / on edge / on top' }, { text: 'in der Tasche · an der Wand · auf dem Tisch', tone: 'a' }],
            [{ text: 'über / unter', tone: 'a' }, { text: 'above / under' }, { text: 'über dem Sofa · unter dem Bett', tone: 'a' }],
            [{ text: 'vor / hinter', tone: 'a' }, { text: 'in front of / behind' }, { text: 'vor der Tür · hinter dem Haus', tone: 'a' }],
            [{ text: 'neben / zwischen', tone: 'a' }, { text: 'next to / between' }, { text: 'neben dem Stuhl · zwischen den Häusern', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Notice auf vs. an: auf means resting on top of a flat surface (auf dem Tisch), while an means touching a vertical surface or edge (an der Wand, am Fenster, am Meer).',
          ne: 'auf र an को फरक सजिलो छ: माथि समतल सतहमा हुँदा auf (auf dem Tisch), अनि भित्ता वा छेउमा टाँसिएर हुँदा an (an der Wand, am Fenster, am Meer)।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Meine Schuhe stehen ' }, { text: 'unter dem Bett', tone: 'a' }, { text: '.' }],
            gloss: { en: 'My shoes are under the bed.', ne: 'मेरा जुत्ता खाटमुनि छन्।' },
          },
          {
            parts: [{ text: 'Die Lampe hängt ' }, { text: 'über dem Esstisch', tone: 'a' }, { text: '.' }],
            gloss: { en: 'The lamp hangs above the dining table.', ne: 'बत्ती डाइनिङ टेबलमाथि झुण्डिएको छ।' },
          },
          {
            parts: [{ text: 'Jonas wartet ' }, { text: 'vor dem Eingang', tone: 'a' }, { text: '.' }],
            gloss: { en: 'Jonas is waiting in front of the entrance.', ne: 'जोनस गेटअगाडि पर्खिरहेका छन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo ist mein Rucksack? Ich finde ihn nicht!' }],
            gloss: { en: 'Where is my backpack? I cannot find it!', ne: 'मेरो झोला कहाँ छ? मैले भेटिनँ!' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Er steht ' }, { text: 'hinter der Tür', tone: 'a' }, { text: ', direkt ' }, { text: 'neben dem Schrank', tone: 'a' }, { text: '.' }],
            gloss: { en: 'It is behind the door, right next to the closet.', ne: 'त्यो ढोकापछाडि, दराजको ठीक छेउमा छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Wo? (Dativ) vs. Wohin? (Akkusativ)',
          en: 'Same space = Wo? (Dativ) · New destination = Wohin? (Akkusativ)',
          ne: 'कहाँ? (एउटै ठाउँ) = Dativ · कता? (नयाँ ठाउँतिर) = Akkusativ',
        },
        explain: {
          en: 'Ask Wo? for a location (even if you walk around INSIDE the same place!) -> Dativ; ask Wohin? when crossing into a destination -> Akkusativ.',
          ne: 'एउटै ठाउँभित्र रहँदा वा हिँड्दा पनि प्रश्न "कहाँ?" (Wo?) हुन्छ -> Dativ; अर्को ठाउँतिर पस्दा वा जाँदा "कता?" (Wohin?) हुन्छ -> Akkusativ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wir gehen heute ' },
              {
                text: 'in den Park',
                tone: 'b',
                arrow: { en: 'Wohin? -> Akkusativ', ne: 'कता? -> Akkusativ' },
                align: 'right',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Today we are going into the park.',
              ne: 'आज हामी पार्कतिर जाँदैछौं।',
            },
          },
          {
            parts: [
              { text: 'Wir joggen oft ' },
              {
                text: 'im Park',
                tone: 'a',
                arrow: { en: 'Wo? inside same spot', ne: 'कहाँ? पार्कभित्रै' },
                align: 'right',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We often jog in the park.',
              ne: 'हामी प्रायः पार्कमा जगिङ गर्छौं।',
            },
          },
        ],
        scene: 'afternoon-park',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'The Wo? vs. Wohin? test',
            ne: 'Wo? र Wohin? छुट्याउने सजिलो जाँच',
          },
          headers: [
            { label: { en: 'Question', ne: 'प्रश्न' } },
            { label: { en: 'Case', ne: 'केस' } },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'Wo? (no new place)' }, { text: 'Dativ', tone: 'a' }, { text: 'Ich bin im Park. / Ich jogge im Park.', tone: 'a' }],
            [{ text: 'Wohin? (crossing into)' }, { text: 'Akkusativ', tone: 'b' }, { text: 'Ich gehe in den Park.', tone: 'b' }],
            [{ text: 'Wo? (still on top)' }, { text: 'Dativ', tone: 'a' }, { text: 'Die Katze schläft auf dem Sofa.', tone: 'a' }],
            [{ text: 'Wohin? (jumping onto)' }, { text: 'Akkusativ', tone: 'b' }, { text: 'Die Katze springt auf das Sofa.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Big Nepali bridge! Nepali uses the same ending for "in the park" (location) and "to the park" (direction), while German separates them sharply! Even with motion verbs like joggen or tanzen, staying inside the same place takes Dativ! Say "Ich gehe in den Park", not "Ich gehe im Park."',
          ne: 'नेपाली बोल्नेले धेरै झुक्किने ठाउँ! नेपालीमा "पार्कमा छु" र "पार्कमा जान्छु" दुवैमा "-मा" लाग्छ, तर जर्मनले स्पष्ट छुट्याउँछ: पार्कभित्रै हुँदा वा दगुर्दा im Park (Dativ), अनि बाहिरबाट पार्कतिर जाँदा in den Park (Akkusativ)! "Ich gehe in den Park" भन्नुहोस्, "Ich gehe im Park" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Lakshmi geht nach dem Kurs ' }, { text: 'in die Bibliothek', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Lakshmi goes to the library after class.', ne: 'लक्ष्मी क्लासपछि लाइब्रेरी जान्छिन्।' },
          },
          {
            parts: [{ text: 'Sie lernt drei Stunden ' }, { text: 'in der Bibliothek', tone: 'a' }, { text: '.' }],
            gloss: { en: 'She studies for three hours in the library.', ne: 'उनी लाइब्रेरीमा तीन घण्टा पढ्छिन्।' },
          },
          {
            parts: [{ text: 'Im Sommer fahren wir ' }, { text: 'an den See', tone: 'b' }, { text: ' und schwimmen ' }, { text: 'im See', tone: 'a' }, { text: '.' }],
            gloss: { en: 'In summer we drive to the lake and swim in the lake.', ne: 'गर्मीमा हामी तालतिर जान्छौं र तालमा पौडी खेल्छौं।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wohin gehst du? ' }, { text: 'In die Stadt', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Where are you heading? Into town?', ne: 'तिमी कता जाँदैछौ? सहरतिर?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja! Ich treffe Lena ' }, { text: 'in der Stadt', tone: 'a' }, { text: ' zum Kaffee.' }],
            gloss: { en: 'Yes! I am meeting Lena in town for coffee.', ne: 'हो! म सहरमा लेनालाई कफी खान भेट्दैछु।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'im vs. ins · am vs. ans · aufs',
          en: 'Spot Dativ (-m) vs. Akkusativ (-s) contractions fast',
          ne: 'छोटो रूपको सजिलो ट्रिक: -m (Dativ) vs. -s (Akkusativ)',
        },
        explain: {
          en: 'Contractions ending in -m (im, am) always mean Wo? + Dativ, while contractions ending in -s (ins, ans, aufs) always mean Wohin? + neuter Akkusativ.',
          ne: 'अन्त्यमा -m हुने छोटा रूप (im, am) सधैँ Wo? (Dativ) हुन्छन्, अनि -s हुने (ins, ans, aufs) सधैँ Wohin? (Akkusativ) हुन्छन्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi sitzt ' },
              {
                text: 'am Fenster',
                tone: 'a',
                arrow: { en: 'an + dem (Wo?)', ne: 'an + dem (कहाँ?)' },
                align: 'right',
              },
              { text: ', und Ben setzt sich ' },
              {
                text: 'ans Fenster',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'an + das (Wohin?)', ne: 'an + das (कता?)' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi sits by the window, and Ben sits down by the window.',
              ne: 'लक्ष्मी झ्यालछेउ बसेकी छिन्, र बेन झ्यालछेउ गएर बस्छन्।',
            },
          },
          {
            parts: [
              { text: 'Abends gehen wir ' },
              {
                text: 'ins Kino',
                tone: 'b',
                arrow: { en: 'in + das (Wohin?)', ne: 'in + das (कता?)' },
                align: 'right',
              },
              { text: ', aber jetzt sind wir noch ' },
              {
                text: 'im Büro',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'in + dem (Wo?)', ne: 'in + dem (कहाँ?)' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'In the evening we are going to the cinema, but right now we are still at the office.',
              ne: 'बेलुका हामी सिनेमा जान्छौं, तर अहिले हामी अफिसमै छौं।',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'b',
        build: {
          caption: {
            en: '-m = Wo? (dem) · -s = Wohin? (das)',
            ne: '-m = कहाँ? (dem) · -s = कता? (das)',
          },
          headers: [
            { label: { en: 'Wo? (Dativ fusion)', ne: 'कहाँ? (Dativ)' }, tone: 'a' },
            { label: { en: 'Wohin? (Akkusativ fusion)', ne: 'कता? (Akkusativ)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'in + dem = im (im Kino)', tone: 'a' }, { text: 'in + das = ins (ins Kino)', tone: 'b' }],
            [{ text: 'an + dem = am (am Meer)', tone: 'a' }, { text: 'an + das = ans (ans Meer)', tone: 'b' }],
            [{ text: 'auf dem (no fusion)', tone: 'a' }, { text: 'auf + das = aufs (aufs Sofa)', tone: 'b' }],
          ],
        },
        memo: {
          en: 'One-second check: -m matches dem (Dativ = still spot), -s matches das (Akkusativ = heading there)! Say "Ich gehe ins Bett", not "Ich gehe im Bett."',
          ne: 'एक सेकेन्डमै चिन्ने तरिका: -m भनेको dem (स्थिर ठाउँ), -s भनेको das (त्यता जाँदै)! "Ich gehe ins Bett" भन्नुहोस्, "Ich gehe im Bett" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Wir fahren im August ' }, { text: 'ans Meer', tone: 'b' }, { text: '.' }],
            gloss: { en: 'We are going to the sea in August.', ne: 'हामी अगस्टमा समुद्रकिनार जाँदैछौं।' },
          },
          {
            parts: [{ text: 'Die Kinder spielen gern ' }, { text: 'am Strand', tone: 'a' }, { text: '.' }],
            gloss: { en: 'The kids like playing at the beach.', ne: 'बच्चाहरू समुद्रकिनारमा खेल्न मन पराउँछन्।' },
          },
          {
            parts: [{ text: 'Nach der Arbeit falle ich müde ' }, { text: 'aufs Sofa', tone: 'b' }, { text: '.' }],
            gloss: { en: 'After work I flop tiredly onto the sofa.', ne: 'कामपछि म थाकेर सोफामा पल्टिन्छु।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Bist du noch ' }, { text: 'im Bett', tone: 'a' }, { text: '?' }],
            gloss: { en: 'Are you still in bed?', ne: 'तिमी अझै ओछ्यानमै छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Nein, ich gehe gerade ' }, { text: 'ins Bad', tone: 'b' }, { text: '!' }],
            gloss: { en: 'No, I am heading into the bathroom right now!', ne: 'होइन, म अहिल्यै बाथरुम जाँदैछु!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Only 9 spatial prepositions switch cases: in, an, auf, über, unter, vor, hinter, neben, zwischen (auf dem Tisch).',
        'Ask Wo? for a static location or movement inside the same space, and Wohin? for entering a new place (im Park vs. in den Park).',
        'Use -m contractions for Dativ location and -s contractions for neuter Akkusativ direction (im Kino vs. ins Kino).',
      ],
      ne: [
        'in, an, auf, über, unter, vor, hinter, neben र zwischen मात्र दोहोरो प्रिपोजिसन हुन् (auf dem Tisch)।',
        'स्थिर ठाउँ वा एउटै ठाउँभित्रको गतिमा Dativ, र नयाँ ठाउँतिर जाँदा Akkusativ लगाउनुहोस् (im Park vs. in den Park)।',
        '-m जोडिएको रूप कहाँ अर्थात् Dativ र -s जोडिएको रूप कता अर्थात् Akkusativ का लागि चलाउनुहोस् (im Kino vs. ins Kino)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Wo? (Dativ) or Wohin? (Akkusativ)?', ne: 'कहाँ? (Dativ) कि कता? (Akkusativ)?' },
        instruction: { en: 'Tap the article or contraction that matches location vs. direction.', ne: 'स्थिर ठाउँ कि दिशा हेरेर सही रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Abends gehen wir',
          options: ['im', 'ins'],
          circled: 'ins',
          after: 'Kino.',
        },
        slashItems: [
          { id: '039-s1', before: 'Das Handy liegt auf', options: ['dem', 'den'], correct: 'dem', after: 'Tisch.' },
          { id: '039-s2', before: 'Jonas hängt das Foto an', options: ['der', 'die'], correct: 'die', after: 'Wand.' },
          { id: '039-s3', before: 'Lakshmi wartet vor', options: ['dem', 'den'], correct: 'dem', after: 'Bahnhof.' },
          { id: '039-s4', before: 'Wir fahren am Wochenende', options: ['am', 'ans'], correct: 'ans', after: 'Meer.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Spot movement inside the same space!', ne: 'एउटै ठाउँभित्रको गति चिन्नुहोस्!' },
        instruction: { en: 'Decide whether the action stays in one spot (Dativ) or enters a new one (Akkusativ).', ne: 'काम एउटै ठाउँभित्र छ (Dativ) कि नयाँ ठाउँतिर गइरहेको छ (Akkusativ) छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Wir joggen oft',
          options: ['im Park', 'in den Park'],
          circled: 'im Park',
          after: '.',
        },
        slashItems: [
          { id: '039-s5', before: 'Lakshmi geht nach dem Kurs direkt', options: ['in der Bibliothek', 'in die Bibliothek'], correct: 'in die Bibliothek', after: '.' },
          { id: '039-s6', before: 'Die Kinder spielen draußen', options: ['im Garten', 'in den Garten'], correct: 'im Garten', after: '.' },
          { id: '039-s7', before: 'Ich bin müde und gehe', options: ['im Bett', 'ins Bett'], correct: 'ins Bett', after: '.' },
          { id: '039-s8', before: 'Wir schwimmen im Sommer gern', options: ['im See', 'in den See'], correct: 'im See', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build the preposition + article/contraction', ne: 'प्रिपोजिसन र आर्टिकल/छोटो रूप जोड्नुहोस्' },
        instruction: { en: 'Write the right Dativ or Akkusativ phrase (use im, ins, am, ans when natural).', ne: 'सही Dativ वा Akkusativ रूप लेख्नुहोस् (मिल्ने ठाउँमा im, ins, am, ans लेख्नुहोस्)।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Wir gehen',
          cue: 'in + das Kino',
          answer: 'ins Kino',
          after: '.',
        },
        transformItems: [
          { id: '039-t1', before: 'Der Schlüssel liegt', cue: 'auf + der Tisch (Wo?)', accepted: ['auf dem Tisch'], displayAnswer: 'auf dem Tisch', after: '.' },
          { id: '039-t2', before: 'Wir setzen uns', cue: 'an + das Fenster (Wohin?)', accepted: ['ans Fenster', 'an das Fenster'], displayAnswer: 'ans Fenster', after: '.' },
          { id: '039-t3', before: 'Die Katze schläft', cue: 'unter + das Bett (Wo?)', accepted: ['unter dem Bett', 'unterm Bett'], displayAnswer: 'unter dem Bett', after: '.' },
          { id: '039-t4', before: 'Tobias läuft schnell', cue: 'in + der Park (Wohin?)', accepted: ['in den Park'], displayAnswer: 'in den Park', after: '.' },
        ],
      },
    ],
    yourTurn: {
      id: '039-own',
      cue: {
        en: 'Write one German sentence with a two-way preposition showing either Wo? (Dativ) or Wohin? (Akkusativ).',
        ne: 'कहाँ? (Dativ) वा कता? (Akkusativ) देखाउँदै दोहोरो प्रिपोजिसन भएको एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Am Samstag gehen wir ins Kino und essen im Restaurant.',
      placeholder: {
        en: 'e.g. Ich gehe heute in den Park ...',
        ne: 'जस्तै: Ich gehe heute in den Park ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:im|ins|am|ans|aufs|unterm|unters|vorm|vors|hintern|hinters|uebers|ueberm|in|an|auf|unter|neben|vor|hinter|zwischen|ueber)\\b|(?:^|\\s)über[sm]?\\b'],
          ['\\b(?:im|ins|am|ans|aufs|unterm|unters|vorm|vors|hintern|hinters|uebers|ueberm|dem|der|den|das|die|ein|eine|einem|einer|einen|keinem|keiner|keinen|mein|meine|meinem|meiner|meinen|dein|deine|deinem|deiner|deinen|seinem|seiner|seinen|ihrem|ihrer|ihren|unserem|unserer|unseren|eurem|eurer|euren|diesem|dieser|diesen)\\b|(?:^|\\s)über[sm]\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Use one of the 9 spatial prepositions (in, an, auf, neben...) with a Dativ or Akkusativ article/contraction.',
          ne: 'in, an, auf, neben जस्ता प्रिपोजिसनसँग सही Dativ वा Akkusativ आर्टिकल/छोटो रूप जोडेर लेख्नुहोस्।',
        },
        success: {
          en: 'Sharp Wo?/Wohin? control! You nailed the case.',
          ne: 'एकदम गज्जब Wo?/Wohin? छुट्याउनुभयो!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 040 — Positionsverben: liegen/legen, stehen/stellen, sitzen/setzen
  // =========================================================================
  {
    id: '040',
    number: 40,
    sectionId: 4,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Positionsverben: liegen/legen, stehen/stellen, sitzen/setzen',
    enTitle: 'Location vs. action verb pairs (lie/lay, stand/put, sit/seat)',
    neTitle: 'अवस्था र राख्ने भर्बका जोडी (liegen/legen, stehen/stellen)',
    enSubtitle: 'Pair static verbs (liegen, stehen, sitzen, hängen) with Dativ and active placement verbs (legen, stellen, setzen) with Akkusativ.',
    neSubtitle: 'आफैँ रहेको (liegen/stehen/sitzen) मा Dativ, र कसैले राखेको (legen/stellen/setzen) मा Akkusativ मिलाउनुहोस्।',
    patternPreview: 'Die Tasse steht auf dem Tisch. vs. Ich stelle die Tasse auf den Tisch.',
    sourceRef: 'A-Grammatik §1.6.3, B-Grammatik §1.4.3',
    thumbScene: 'home-living',
    searchTerms:
      '040 40 a2 positionsverben: liegen/legen, stehen/stellen, sitzen/setzen location vs. action verb pairs (lie/lay, stand/put, sit/seat) अवस्था र राख्ने भर्बका जोडी (liegen/legen, stehen/stellen) pair static verbs (liegen, stehen, sitzen, hängen) with dativ and active placement verbs (legen, stellen, setzen) with akkusativ. आफैँ रहेको (liegen/stehen/sitzen) मा dativ, र कसैले राखेको (legen/stellen/setzen) मा akkusativ मिलाउनुहोस्। die tasse steht auf dem tisch. vs. ich stelle die tasse auf den tisch. a-grammatik §1.6.3, b-grammatik §1.4.3',
    colorKey: {
      aLabel: {
        en: 'Static state (Wo? + Dativ: liegt, steht, sitzt)',
        ne: 'रहेको अवस्था (Wo? + Dativ: liegt, steht, sitzt)',
      },
      bLabel: {
        en: 'Placing action (Wohin? + Akkusativ: legt, stellt, setzt)',
        ne: 'राख्ने काम (Wohin? + Akkusativ: legt, stellt, setzt)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'liegen/legen · stehen/stellen · sitzen/setzen',
          en: 'The 5 twin verb pairs: static state vs. placing action',
          ne: '५ वटा जुम्ल्याहा भर्ब: रहेको अवस्था vs. राख्ने काम',
        },
        explain: {
          en: 'German uses one verb when something already IS somewhere (Wo? + Dativ) and its twin when someone PUTS it there (Wohin? + Akkusativ).',
          ne: 'कुनै सामान पहिलेदेखि नै कतै रहेको छ भने अवस्थाको भर्ब (Wo? + Dativ) र कसैले त्यहाँ राख्दैछ भने राख्ने भर्ब (Wohin? + Akkusativ) लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die Tasse ' },
              {
                text: 'steht auf dem Tisch',
                tone: 'a',
                arrow: { en: 'Wo? upright + Dativ', ne: 'कहाँ? ठाडो + Dativ' },
                align: 'right',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The mug is standing on the table.',
              ne: 'कप टेबलमाथि राखिएको छ।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi ' },
              {
                text: 'stellt',
                tone: 'b',
                arrow: { en: 'placing action', ne: 'राख्ने काम' },
                align: 'right',
              },
              { text: ' die Tasse ' },
              {
                text: 'auf den Tisch',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'Wohin? + Akkusativ', ne: 'कता? + Akkusativ' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi puts the mug on the table.',
              ne: 'लक्ष्मीले कप टेबलमाथि राख्छिन्।',
            },
          },
        ],
        scene: 'kitchen-cooking',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Meet all 5 position twins',
            ne: 'सबै ५ जोडी भर्ब चिन्नुहोस्',
          },
          headers: [
            { label: { en: 'Static (Wo? Dativ)', ne: 'अवस्था (Dativ)' }, tone: 'a' },
            { label: { en: 'Action (Wohin? Akk)', ne: 'राख्ने काम (Akk)' }, tone: 'b' },
            { label: { en: 'Position clue', ne: 'आकार/अवस्था' } },
          ],
          rows: [
            [{ text: 'liegen', tone: 'a' }, { text: 'legen', tone: 'b' }, { text: 'flat / lying down' }],
            [{ text: 'stehen', tone: 'a' }, { text: 'stellen', tone: 'b' }, { text: 'upright / standing' }],
            [{ text: 'sitzen', tone: 'a' }, { text: 'setzen', tone: 'b' }, { text: 'seated' }],
            [{ text: 'hängen', tone: 'a' }, { text: 'hängen', tone: 'b' }, { text: 'hanging' }],
            [{ text: 'stecken', tone: 'a' }, { text: 'stecken', tone: 'b' }, { text: 'tucked inside' }],
          ],
        },
        memo: {
          en: 'Nepali bridge! Nepali pairs verbs the exact same way — sit vs. seat, lie vs. lay, stand vs. stand-up! Notice the German sound clue: flat/upright/seated actions all take -e- (legen, stellen, setzen).',
          ne: 'नेपालीमा पनि यस्तै जोडी हुन्छन् — बस्नु vs. बसाउनु, सुत्नु vs. सुताउनु, उभिनु vs. उभ्याउनु! जर्मनमा याद राख्न सजिलो छ: राख्ने कामका भर्बमा -e- आउँछ (legen, stellen, setzen)।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Der Schlüssel ' }, { text: 'steckt', tone: 'a' }, { text: ' ' }, { text: 'im Schloss', tone: 'a' }, { text: '.' }],
            gloss: { en: 'The key is in the lock.', ne: 'चाबी ताल्चामै छ।' },
          },
          {
            parts: [{ text: 'Jonas ' }, { text: 'steckt', tone: 'b' }, { text: ' das Handy ' }, { text: 'in die Tasche', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Jonas puts the phone into his pocket.', ne: 'जोनस फोन खल्तीमा हाल्छन्।' },
          },
          {
            parts: [{ text: 'Mia ' }, { text: 'setzt', tone: 'b' }, { text: ' sich ' }, { text: 'auf den Stuhl', tone: 'b' }, { text: ' und ' }, { text: 'sitzt', tone: 'a' }, { text: ' jetzt bequem.' }],
            gloss: { en: 'Mia sits down on the chair and is now sitting comfortably.', ne: 'मिया कुर्सीमा बस्छिन् र अहिले आरामले बसिरहेकी छिन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo ' }, { text: 'liegt', tone: 'a' }, { text: ' denn meine Brille?' }],
            gloss: { en: 'Where are my glasses?', ne: 'मेरो चस्मा कहाँ राखिएको छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich habe sie eben ' }, { text: 'auf das Regal gelegt', tone: 'b' }, { text: '.' }],
            gloss: { en: 'I just laid them on the shelf.', ne: 'मैले भर्खरै त्यो र्‍याकमाथि राखिदिएँ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Zustand: liegt, steht, sitzt, hängt (unregelmäßig)',
          en: 'Static twins take Wo? + Dativ and are irregular in the past',
          ne: 'अवस्थाका भर्ब: Wo? + Dativ र विगतमा रूप बदलिन्छन्',
        },
        explain: {
          en: 'Static position verbs have no direct object (the thing itself is the subject) and use irregular past forms: lag/gelegen, stand/gestanden, saß/gesessen, hing/gehangen.',
          ne: 'अवस्था बताउने भर्बमा सामान आफैँ सब्जेक्ट हुन्छ, Dativ लाग्छ, र विगतमा रूप बदलिन्छ: lag/gelegen, stand/gestanden, saß/gesessen, hing/gehangen।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das Handy ' },
              {
                text: 'liegt',
                tone: 'a',
                arrow: { en: 'flat state', ne: 'पल्टिएको अवस्था' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'auf dem Sofa',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'Wo? Dativ', ne: 'कहाँ? Dativ' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The phone is lying on the sofa.',
              ne: 'फोन सोफामाथि छ।',
            },
          },
          {
            parts: [
              { text: 'Das Poster hat früher ' },
              {
                text: 'an der Wand gehangen',
                tone: 'a',
                arrow: { en: 'irregular: gehangen', ne: 'विगत: gehangen' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The poster used to hang on the wall.',
              ne: 'पोस्टर पहिले भित्तामा झुण्डिएको थियो।',
            },
          },
        ],
        scene: 'home-living',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Static twins in Present, Präteritum & Perfekt',
            ne: 'अवस्थाका भर्ब: अहिले र विगतमा',
          },
          headers: [
            { label: { en: 'Static verb', ne: 'अवस्थाको भर्ब' }, tone: 'a' },
            { label: { en: 'Present', ne: 'अहिले' } },
            { label: { en: 'Past (irregular!)', ne: 'विगत (रूप बदलिन्छ)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'liegen', tone: 'a' }, { text: 'liegt' }, { text: 'lag / hat gelegen', tone: 'a' }],
            [{ text: 'stehen', tone: 'a' }, { text: 'steht' }, { text: 'stand / hat gestanden', tone: 'a' }],
            [{ text: 'sitzen', tone: 'a' }, { text: 'sitzt' }, { text: 'saß / hat gesessen', tone: 'a' }],
            [{ text: 'hängen', tone: 'a' }, { text: 'hängt' }, { text: 'hing / hat gehangen', tone: 'a' }],
            [{ text: 'stecken', tone: 'a' }, { text: 'steckt' }, { text: 'steckte / hat gesteckt', tone: 'a' }],
          ],
        },
        memo: {
          en: 'In Germany, people say "Die Flasche steht im Kühlschrank" (upright) and "Die Zeitung liegt auf dem Tisch" (flat) instead of just "ist" — it immediately makes your German sound native!',
          ne: 'जर्मनमा हरेक सामानलाई "ist" मात्र नभनी ठाडो छ भने steht (बोतल, कप, दराज) र चेप्टो/तेर्सो छ भने liegt (किताब, फोन, चाबी) भनिन्छ — यसले तपाईंको जर्मन एकदम स्वाभाविक सुनिन्छ!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Gestern hat dein Brief noch ' }, { text: 'auf dem Schreibtisch gelegen', tone: 'a' }, { text: '.' }],
            gloss: { en: 'Yesterday your letter was still lying on the desk.', ne: 'हिजो तिम्रो चिठी अझै डेस्कमाथि थियो।' },
          },
          {
            parts: [{ text: 'Wir haben zwei Stunden ' }, { text: 'im Café gesessen', tone: 'a' }, { text: '.' }],
            gloss: { en: 'We sat in the café for two hours.', ne: 'हामी दुई घण्टा क्याफेमा बस्यौं।' },
          },
          {
            parts: [{ text: 'Das Fahrrad hat vor ' }, { text: 'dem Haus gestanden', tone: 'a' }, { text: '.' }],
            gloss: { en: 'The bicycle stood in front of the house.', ne: 'साइकल घरअगाडि राखिएको थियो।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo ' }, { text: 'steht', tone: 'a' }, { text: ' die Milch?' }],
            gloss: { en: 'Where is the milk?', ne: 'दूध कहाँ छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Sie ' }, { text: 'steht', tone: 'a' }, { text: ' ganz hinten ' }, { text: 'im Kühlschrank', tone: 'a' }, { text: '.' }],
            gloss: { en: 'It is way in the back of the fridge.', ne: 'त्यो फ्रिजको एकदम पछाडिपट्टि छ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Aktion: legt, stellt, setzt, hängt (immer regelmäßig!)',
          en: 'Action twins take Wohin? + Akkusativ and stay 100% regular!',
          ne: 'राख्ने भर्ब: Wohin? + Akkusativ र विगतमा १००% सामान्य!',
        },
        explain: {
          en: 'Whenever someone puts or moves an object somewhere, use legen, stellen, setzen, hängen, or stecken + Akkusativ — and ALL of them are regular in the past!',
          ne: 'कसैले सामान राख्दा legen, stellen, setzen, hängen वा stecken + Akkusativ आउँछ — र यिनीहरू सबै विगतमा एकदम सामान्य (-te / ge-...-t) हुन्छन्!',
        },
        heroes: [
          {
            parts: [
              { text: 'Jonas ' },
              {
                text: 'legt',
                tone: 'b',
                arrow: { en: 'places flat', ne: 'तेर्सो राख्छन्' },
                align: 'right',
              },
              { text: ' den Schlüssel ' },
              {
                text: 'in die Schublade',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'Wohin? Akkusativ', ne: 'कता? Akkusativ' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas puts the key into the drawer.',
              ne: 'जोनस चाबी दराजको घर्रामा राख्छन्।',
            },
          },
          {
            parts: [
              { text: 'Ich habe die Blumen ' },
              {
                text: 'auf den Tisch gestellt',
                tone: 'b',
                arrow: { en: 'regular: gestellt!', ne: 'सामान्य: gestellt!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I put the flowers on the table.',
              ne: 'मैले फूलहरू टेबलमाथि राखेँ।',
            },
          },
        ],
        scene: 'home-repair',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Easy bonus: ALL placing verbs are regular in the past!',
            ne: 'सजिलो ट्रिक: सबै राख्ने भर्ब विगतमा सामान्य हुन्छन्!',
          },
          headers: [
            { label: { en: 'Action verb', ne: 'राख्ने भर्ब' }, tone: 'b' },
            { label: { en: 'Present', ne: 'अहिले' } },
            { label: { en: 'Regular past!', ne: 'सामान्य विगत!' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'legen', tone: 'b' }, { text: 'legt' }, { text: 'legte / hat gelegt', tone: 'b' }],
            [{ text: 'stellen', tone: 'b' }, { text: 'stellt' }, { text: 'stellte / hat gestellt', tone: 'b' }],
            [{ text: 'setzen', tone: 'b' }, { text: 'setzt' }, { text: 'setzte / hat gesetzt', tone: 'b' }],
            [{ text: 'hängen', tone: 'b' }, { text: 'hängt' }, { text: 'hängte / hat gehängt', tone: 'b' }],
            [{ text: 'stecken', tone: 'b' }, { text: 'steckt' }, { text: 'steckte / hat gesteckt', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Best memory trick: static twins are irregular (lag, stand, saß, hing), while active placing twins stay completely regular (legte, stellte, setzte, hängte)! Say "Ich stelle die Flasche auf den Tisch", not "Ich stehe die Flasche auf den Tisch."',
          ne: 'याद राख्ने गज्जबको ट्रिक: अवस्थाका भर्ब विगतमा बदलिन्छन् (lag, stand, saß, hing), तर राख्ने भर्ब सधैँ सामान्य रहन्छन् (legte, stellte, setzte, hängte)! "Ich stelle die Flasche auf den Tisch" भन्नुहोस्, "Ich stehe die Flasche auf den Tisch" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Lakshmi hat das Bild ' }, { text: 'über das Sofa gehängt', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Lakshmi hung the picture above the sofa.', ne: 'लक्ष्मीले तस्बिर सोफामाथि झुण्ड्याइन्।' },
          },
          {
            parts: [{ text: 'Die Mutter ' }, { text: 'setzt', tone: 'b' }, { text: ' das Baby ' }, { text: 'auf den Teppich', tone: 'b' }, { text: '.' }],
            gloss: { en: 'The mother sets the baby onto the rug.', ne: 'आमाले बच्चालाई कार्पेटमा बसाउनुहुन्छ।' },
          },
          {
            parts: [{ text: 'Stell bitte die Schuhe ' }, { text: 'neben die Tür', tone: 'b' }, { text: '!' }],
            gloss: { en: 'Please put the shoes next to the door!', ne: 'जुत्ता ढोकाको छेउमा राखिदेऊ न!' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wohin hast du meinen Mantel ' }, { text: 'gehängt', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Where did you hang my coat?', ne: 'तिमीले मेरो कोट कहाँ झुण्ड्यायौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich habe ihn ' }, { text: 'in den Schrank gehängt', tone: 'b' }, { text: '.' }],
            gloss: { en: 'I hung it in the closet.', ne: 'मैले त्यो दराजभित्र झुण्ड्याइदिएँ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Pair static verbs liegen, stehen, sitzen, hängen with Wo? + Dativ (Die Tasse steht auf dem Tisch).',
        'Pair placing verbs legen, stellen, setzen, hängen with a direct object + Wohin? + Akkusativ (Ich stelle die Tasse auf den Tisch).',
        'Static twins are irregular in the past while active placing twins stay regular (gestanden vs. gestellt).',
      ],
      ne: [
        'अवस्था बताउने liegen, stehen, sitzen, hängen सँग Wo? + Dativ लगाउनुहोस् (Die Tasse steht auf dem Tisch)।',
        'सामान राख्ने legen, stellen, setzen, hängen सँग Wohin? + Akkusativ लगाउनुहोस् (Ich stelle die Tasse auf den Tisch)।',
        'अवस्थाका भर्ब विगतमा बदलिन्छन् तर राख्ने भर्ब सधैँ सामान्य रहन्छन् (gestanden vs. gestellt)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Static verb or placing verb?', ne: 'अवस्थाको भर्ब कि राख्ने भर्ब?' },
        instruction: { en: 'Tap the verb that matches whether the thing is already there or being placed.', ne: 'सामान पहिलेदेखि नै त्यहाँ छ कि कसैले राख्दैछ हेरेर सही भर्ब छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Die Tasse',
          options: ['steht', 'stellt'],
          circled: 'steht',
          after: 'auf dem Tisch.',
        },
        slashItems: [
          { id: '040-s1', before: 'Lakshmi', options: ['liegt', 'legt'], correct: 'legt', after: 'das Handy auf den Tisch.' },
          { id: '040-s2', before: 'Die Bücher', options: ['liegen', 'legen'], correct: 'liegen', after: 'im Regal.' },
          { id: '040-s3', before: 'Jonas', options: ['sitzt', 'setzt'], correct: 'setzt', after: 'sich neben mich.' },
          { id: '040-s4', before: 'Wir', options: ['sitzen', 'setzen'], correct: 'sitzen', after: 'am Fenster.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Match the verb AND the case!', ne: 'भर्ब र केस दुवै मिलाउनुहोस्!' },
        instruction: { en: 'Combine the verb and preposition with Dativ (Wo?) or Akkusativ (Wohin?).', ne: 'Wo? (Dativ) वा Wohin? (Akkusativ) हेरेर भर्ब र प्रिपोजिसन मिलाएर लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Die Flasche',
          cue: 'stehen / auf + der Tisch',
          answer: 'steht auf dem Tisch',
          after: '.',
        },
        transformItems: [
          { id: '040-t1', before: 'Das Buch', cue: 'liegen / unter + das Bett', accepted: ['liegt unter dem Bett', 'liegt unterm Bett'], displayAnswer: 'liegt unter dem Bett', after: '.' },
          { id: '040-t2', before: 'Ich', cue: 'stellen / die Tasse / auf + der Tisch', accepted: ['stelle die Tasse auf den Tisch'], displayAnswer: 'stelle die Tasse auf den Tisch', after: '.' },
          { id: '040-t3', before: 'Das Bild', cue: 'hängen / an + die Wand', accepted: ['hängt an der Wand', 'haengt an der Wand'], displayAnswer: 'hängt an der Wand', after: '.' },
          { id: '040-t4', before: 'Lena', cue: 'legen / den Brief / auf + der Schreibtisch', accepted: ['legt den Brief auf den Schreibtisch'], displayAnswer: 'legt den Brief auf den Schreibtisch', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Past tense: irregular static vs. regular placing', ne: 'विगत रूप: अवस्था (बदलिने) vs. राख्ने (सामान्य)' },
        instruction: { en: 'Write the right Partizip II for each sentence.', ne: 'हरेक वाक्यमा सही Partizip II लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Die Tasse hat auf dem Tisch',
          cue: 'stehen',
          answer: 'gestanden',
          after: '.',
        },
        transformItems: [
          { id: '040-t5', before: 'Ich habe die Blumen auf den Tisch', cue: 'stellen', accepted: ['gestellt'], displayAnswer: 'gestellt', after: '.' },
          { id: '040-t6', before: 'Der Brief hat im Flur', cue: 'liegen', accepted: ['gelegen'], displayAnswer: 'gelegen', after: '.' },
          { id: '040-t7', before: 'Jonas hat das Buch ins Regal', cue: 'legen', accepted: ['gelegt'], displayAnswer: 'gelegt', after: '.' },
          { id: '040-t8', before: 'Wir haben lange am See', cue: 'sitzen', accepted: ['gesessen'], displayAnswer: 'gesessen', after: '.' },
        ],
      },
    ],
    yourTurn: {
      id: '040-own',
      cue: {
        en: 'Write one German sentence with liegen/legen, stehen/stellen, sitzen/setzen, or hängen + a place.',
        ne: 'liegen/legen, stehen/stellen, sitzen/setzen वा hängen र ठाउँ जोडेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich stelle meinen Kaffee auf den Schreibtisch.',
      placeholder: {
        en: 'e.g. Mein Handy liegt auf dem Tisch ...',
        ne: 'जस्तै: Mein Handy liegt auf dem Tisch ...',
      },
      checkRule: {
        groups: [
          ['(?:^|\\s)(?:liege|liegst|liegt|liegen|lag|lagen|gelegen|lege|legst|legt|legen|leg|legte|legten|gelegt|stehe|stehst|steht|stehen|stand|standen|gestanden|stelle|stellst|stellt|stellen|stell|stellte|stellten|gestellt|sitze|sitzt|sitzen|sa(?:ß|ss)(?:en)?|gesessen|setze|setzt|setzen|setz|setzte|setzten|gesetzt|h(?:[aä]|ae)nge|h(?:[aä]|ae)ngst|h(?:[aä]|ae)ngt|h(?:[aä]|ae)ngen|h(?:[aä]|ae)ng|hing|hingen|h(?:[aä]|ae)ngte|gehangen|geh(?:[aä]|ae)ngt|stecke|steckst|steckt|stecken|steckte|gesteckt)(?:[.,!?;:\\s]|$)'],
          ['\\b(?:im|ins|am|ans|aufs|unterm|unters|vorm|vors|hintern|hinters|uebers|ueberm|in|an|auf|unter|neben|vor|hinter|zwischen|ueber)\\b|(?:^|\\s)über[sm]?\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Use one position verb (liegt, legt, steht, stellt, sitzt, setzt, hängt) plus a preposition and place.',
          ne: 'liegt, legt, steht, stellt, sitzt, setzt वा hängt सँग ठाउँ बताउने प्रिपोजिसन जोडेर लेख्नुहोस्।',
        },
        success: {
          en: 'Native-level precision! Both the verb and the spot fit together.',
          ne: 'एकदम नेटिभ जस्तै! भर्ब र ठाउँ दुवै मिलेका छन्।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 041 — Lokale & temporale Präpositionen im Alltag
  // =========================================================================
  {
    id: '041',
    number: 41,
    sectionId: 4,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Lokale & temporale Präpositionen im Alltag',
    enTitle: 'Picking the right preposition for places & time',
    neTitle: 'ठाउँ र समयका लागि सही प्रिपोजिसन छान्ने',
    enSubtitle: 'Know when to say nach vs. in vs. zu for destinations, aus vs. von for origins, and seit vs. vor vs. ab for time.',
    neSubtitle: 'सहर/देश/मान्छेकहाँ जाँदा nach, in कि zu? र समयमा seit, vor, ab, bis कसरी छान्ने सिक्नुहोस्।',
    patternPreview: 'nach Nepal · in die Schweiz · zum Arzt · zu Hause vs. nach Hause · vor 2 Jahren',
    sourceRef: 'A-Grammatik §5.4, B-Grammatik §5.5',
    thumbScene: 'airport-hotel',
    searchTerms:
      '041 41 a2 lokale & temporale präpositionen im alltag picking the right preposition for places & time ठाउँ र समयका लागि सही प्रिपोजिसन छान्ने know when to say nach vs. in vs. zu for destinations, aus vs. von for origins, and seit vs. vor vs. ab for time. सहर/देश/मान्छेकहाँ जाँदा nach, in कि zu? र समयमा seit, vor, ab, bis कसरी छान्ने सिक्नुहोस्। nach nepal · in die schweiz · zum arzt · zu hause vs. nach hause · vor 2 jahren a-grammatik §5.4, b-grammatik §5.5',
    colorKey: {
      aLabel: {
        en: 'Places (nach / in / zu / bei / aus / von)',
        ne: 'ठाउँका लागि (nach / in / zu / bei / aus / von)',
      },
      bLabel: {
        en: 'Time (am / im / um / seit / vor / ab / bis)',
        ne: 'समयका लागि (am / im / um / seit / vor / ab / bis)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Wohin? nach, in oder zu?',
          en: 'Destinations: nach (cities/countries), in (with article), zu (people/shops)',
          ne: 'कता जाने? सहर/देशमा nach, आर्टिकल भएको देशमा in, मान्छे/पसलमा zu',
        },
        explain: {
          en: 'Use nach for cities and article-free countries, in + Akkusativ for countries WITH articles and buildings, and zu + Dativ for people and shops.',
          ne: 'सहर र आर्टिकल नहुने देशमा nach, आर्टिकल हुने देश र भित्र पस्ने ठाउँमा in + Akkusativ, अनि मान्छे र पसलमा zu + Dativ लगाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi fliegt ' },
              {
                text: 'nach Nepal',
                tone: 'a',
                arrow: { en: 'no article -> nach', ne: 'आर्टिकल छैन -> nach' },
                align: 'right',
              },
              { text: ', und Jonas fährt ' },
              {
                text: 'in die Schweiz',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'has article -> in', ne: 'आर्टिकल छ -> in' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi flies to Nepal, and Jonas travels to Switzerland.',
              ne: 'लक्ष्मी नेपाल उड्दैछिन्, र जोनस स्विट्जरल्याण्ड जाँदैछन्।',
            },
          },
          {
            parts: [
              { text: 'Danach gehe ich ' },
              {
                text: 'zum Bäcker',
                tone: 'a',
                arrow: { en: 'shop -> zu', ne: 'पसल -> zu' },
                align: 'right',
              },
              { text: ' und ' },
              {
                text: 'zu Lena',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'person -> zu', ne: 'मान्छे -> zu' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'After that I am going to the bakery and to Lena\'s place.',
              ne: 'त्यसपछि म बेकरीमा र लेनाकहाँ जाँदैछु।',
            },
          },
        ],
        scene: 'airport-hotel',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Destination map: pick nach, in, or zu in 1 second',
            ne: 'गन्तव्य तालिका: nach, in कि zu तुरुन्त छान्नुहोस्',
          },
          headers: [
            { label: { en: 'Destination type', ne: 'ठाउँको किसिम' } },
            { label: { en: 'Preposition', ne: 'प्रिपोजिसन' }, tone: 'a' },
            { label: { en: 'Examples', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'Cities & article-free countries' }, { text: 'nach', tone: 'a' }, { text: 'nach Berlin · nach Nepal · nach Japan' }],
            [{ text: 'Countries WITH an article' }, { text: 'in + Akk', tone: 'a' }, { text: 'in die Schweiz · in die Türkei · in die USA' }],
            [{ text: 'People, shops & services' }, { text: 'zu + Dat', tone: 'a' }, { text: 'zu Hannah · zum Arzt · zur Post' }],
            [{ text: 'Buildings you step inside' }, { text: 'in + Akk', tone: 'a' }, { text: 'ins Kino · in den Supermarkt' }],
          ],
        },
        memo: {
          en: 'Memorize the top countries that carry an article: die Schweiz, die Türkei, die USA (Pl.), die Niederlande (Pl.), der Iran — they take in + Akkusativ! Say "Ich fahre in die Schweiz", not "Ich fahre nach Schweiz."',
          ne: 'आर्टिकल लाग्ने मुख्य देशहरू याद राख्नुहोस्: die Schweiz, die Türkei, die USA, die Niederlande, der Iran — यिनीहरूमा nach होइन in + Akkusativ लाग्छ! "Ich fahre in die Schweiz" भन्नुहोस्, "Ich fahre nach Schweiz" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Nächste Woche fahren wir ' }, { text: 'nach Wien', tone: 'a' }, { text: '.' }],
            gloss: { en: 'Next week we are going to Vienna.', ne: 'अर्को हप्ता हामी भियना जाँदैछौं।' },
          },
          {
            parts: [{ text: 'Tobias fliegt im Herbst ' }, { text: 'in die USA', tone: 'a' }, { text: '.' }],
            gloss: { en: 'Tobias is flying to the USA in autumn.', ne: 'तोबियस शरद याममा अमेरिका उड्दैछन्।' },
          },
          {
            parts: [{ text: 'Ich muss noch schnell ' }, { text: 'zur Apotheke', tone: 'a' }, { text: '.' }],
            gloss: { en: 'I still have to run to the pharmacy quickly.', ne: 'म एकछिन छिट्टै फार्मेसी जानुपर्ने छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wohin fährst du in den Ferien?' }],
            gloss: { en: 'Where are you going during the holidays?', ne: 'बिदामा तिमी कता जाँदैछौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Zuerst ' }, { text: 'zu meiner Familie', tone: 'a' }, { text: ' ' }, { text: 'nach Kathmandu', tone: 'a' }, { text: '!' }],
            gloss: { en: 'First to my family in Kathmandu!', ne: 'पहिले काठमाडौँ मेरो परिवारकहाँ!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'zu Hause vs. nach Hause · aus vs. von',
          en: 'At home vs. going home — and coming back (aus vs. von)',
          ne: 'घरमा (zu Hause) vs. घरतिर (nach Hause) अनि फर्किँदा aus vs. von',
        },
        explain: {
          en: 'Say zu Hause for being AT home, nach Hause for GOING home, aus for coming out of countries/buildings, and von for coming back from people or activities.',
          ne: 'घरमा हुँदा zu Hause र घर जाँदा nach Hause भनिन्छ; देश वा भवनभित्रबाट आउँदा aus अनि मान्छे वा कामबाट फर्किँदा von लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich gehe jetzt ' },
              {
                text: 'nach Hause',
                tone: 'a',
                arrow: { en: 'Wohin? going home', ne: 'कता? घरतिर' },
                align: 'right',
              },
              { text: ' und bleibe heute Abend ' },
              {
                text: 'zu Hause',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'Wo? at home', ne: 'कहाँ? घरमै' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I am heading home now and staying at home tonight.',
              ne: 'म अहिले घर जाँदैछु र आज बेलुका घरमै बस्छु।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi kommt ' },
              {
                text: 'aus Nepal',
                tone: 'a',
                arrow: { en: 'origin/inside -> aus', ne: 'देश/भित्रबाट -> aus' },
                align: 'right',
              },
              { text: ', und Jonas kommt gerade ' },
              {
                text: 'vom Arzt',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'person/spot -> von', ne: 'मान्छे/कामबाट -> von' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi comes from Nepal, and Jonas is just coming back from the doctor.',
              ne: 'लक्ष्मी नेपालबाट आएकी हुन्, र जोनस भर्खर डाक्टरकहाँबाट आउँदैछन्।',
            },
          },
        ],
        scene: 'directions-map',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Match going there -> being there -> coming back!',
            ne: 'जाँदा -> त्यहाँ हुँदा -> फर्किँदाको मिल्ने जोडी!',
          },
          headers: [
            { label: { en: 'Wohin? (going)', ne: 'कता? (जाँदा)' }, tone: 'a' },
            { label: { en: 'Wo? (being)', ne: 'कहाँ? (हुँदा)' } },
            { label: { en: 'Woher? (coming back)', ne: 'कहाँबाट? (फर्किँदा)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'nach Hause', tone: 'a' }, { text: 'zu Hause' }, { text: 'von zu Hause', tone: 'a' }],
            [{ text: 'nach Nepal / in die Schweiz', tone: 'a' }, { text: 'in Nepal / in der Schweiz' }, { text: 'aus Nepal / aus der Schweiz', tone: 'a' }],
            [{ text: 'ins Büro / ins Kino', tone: 'a' }, { text: 'im Büro / im Kino' }, { text: 'aus dem Büro / aus dem Kino', tone: 'a' }],
            [{ text: 'zum Arzt / zu Lena', tone: 'a' }, { text: 'beim Arzt / bei Lena' }, { text: 'vom Arzt / von Lena', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Lock in the pairs: zu <-> bei <-> von (for people/work/events), and in <-> aus (for buildings/countries)! Say "Ich gehe nach Hause", not "Ich gehe zu Hause."',
          ne: 'जोडी बनाएर सम्झिनुहोस्: मान्छे र अफिस/काममा zu <-> bei <-> von, अनि देश र कोठा/भवनमा in <-> aus! "Ich gehe nach Hause" भन्नुहोस्, "Ich gehe zu Hause" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Kommst du gerade ' }, { text: 'von der Arbeit', tone: 'a' }, { text: '?' }],
            gloss: { en: 'Are you just coming from work?', ne: 'तिमी भर्खरै कामबाट आउँदैछौ?' },
          },
          {
            parts: [{ text: 'Unser Käse kommt ' }, { text: 'aus der Schweiz', tone: 'a' }, { text: '.' }],
            gloss: { en: 'Our cheese comes from Switzerland.', ne: 'हाम्रो चिज स्विट्जरल्याण्डबाट आउँछ।' },
          },
          {
            parts: [{ text: 'Abends sind wir meistens ' }, { text: 'zu Hause', tone: 'a' }, { text: '.' }],
            gloss: { en: 'In the evenings we are usually at home.', ne: 'बेलुका हामी प्रायः घरमै हुन्छौं।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Bist du schon ' }, { text: 'zu Hause', tone: 'a' }, { text: '?' }],
            gloss: { en: 'Are you already at home?', ne: 'तिमी घर पुगिसक्यौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Noch nicht, ich komme gerade ' }, { text: 'von Lena', tone: 'a' }, { text: ' und fahre jetzt ' }, { text: 'nach Hause', tone: 'a' }, { text: '.' }],
            gloss: { en: 'Not yet, I am just coming from Lena\'s and heading home now.', ne: 'अझै छैन, म भर्खर लेनाकहाँबाट निस्केर घरतिर जाँदैछु।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Zeit: um, am, im, vor, in, seit, ab, bis',
          en: 'Your complete everyday time-preposition map',
          ne: 'समय बताउने मुख्य प्रिपोजिसन: um, am, im, vor, in, seit, ab, bis',
        },
        explain: {
          en: 'Use um for clock times, am for days/dates, im for months/seasons, vor + Dativ for "ago", in + Dativ for "from now", and ab/bis for start/end.',
          ne: 'घडीको समयमा um, बार/मितिमा am, महिना/ऋतुमा im, बितेको समयमा vor, भविष्यमा in, र सुरु/अन्त्यमा ab र bis चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Kurs startet ' },
              {
                text: 'am Montag',
                tone: 'b',
                arrow: { en: 'day -> am', ne: 'बार -> am' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'um 9 Uhr',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'clock -> um', ne: 'घडी -> um' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The course starts on Monday at 9 o\'clock.',
              ne: 'कोर्स सोमबार ९ बजे सुरु हुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Wir waren ' },
              {
                text: 'vor zwei Jahren',
                tone: 'b',
                arrow: { en: '2 years ago', ne: '२ वर्षअघि' },
                align: 'right',
              },
              { text: ' in Berlin und fahren ' },
              {
                text: 'in zwei Tagen',
                tone: 'b',
                pos: 'top',
                arrow: { en: '2 days from now', ne: '२ दिनपछि' },
                align: 'left',
              },
              { text: ' wieder hin.' },
            ],
            gloss: {
              en: 'We were in Berlin two years ago and are going back in two days.',
              ne: 'हामी दुई वर्षअघि बर्लिन गएका थियौं र दुई दिनपछि फेरि जाँदैछौं।',
            },
          },
        ],
        scene: 'morning-street',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'All 8 everyday time prepositions',
            ne: 'दैनिक चल्ने ८ वटा समयका प्रिपोजिसन',
          },
          headers: [
            { label: { en: 'Preposition', ne: 'प्रिपोजिसन' }, tone: 'b' },
            { label: { en: 'When to use', ne: 'कहिले चलाउने' } },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'um / am / im', tone: 'b' }, { text: 'clock / day & date / month & season' }, { text: 'um 8 Uhr · am Montag · im Juli' }],
            [{ text: 'vor + Dat', tone: 'b' }, { text: 'ago (past)' }, { text: 'vor zwei Jahren · vor einer Woche' }],
            [{ text: 'in + Dat', tone: 'b' }, { text: 'from now (future)' }, { text: 'in drei Tagen · in einer Stunde' }],
            [{ text: 'seit + Dat', tone: 'b' }, { text: 'since / for (still going on)' }, { text: 'seit zwei Tagen · seit Mai' }],
            [{ text: 'ab / bis', tone: 'b' }, { text: 'starting from / until' }, { text: 'ab morgen · bis Freitag' }],
          ],
        },
        memo: {
          en: 'Keep the tricky trio separate: in zwei Tagen = 2 days from now (future), vor zwei Tagen = 2 days ago (past), seit zwei Tagen = for 2 days (still now)! And remember "at night" is special: in der Nacht!',
          ne: 'यी तीनवटा झुक्किन्छन्, राम्रोसँग छुट्याउनुहोस्: in zwei Tagen = "२ दिनपछि (भविष्य)", vor zwei Tagen = "२ दिनअघि (विगत)", seit zwei Tagen = "२ दिनदेखि (अझै चलिरहेको)"! अनि राति भन्न am होइन, in der Nacht हुन्छ।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Ab dem ersten Mai', tone: 'b' }, { text: ' arbeite ich in Berlin.' }],
            gloss: { en: 'From May 1st I am working in Berlin.', ne: 'मे १ देखि म बर्लिनमा काम गर्छु।' },
          },
          {
            parts: [{ text: 'Der Zug fährt ' }, { text: 'in zehn Minuten', tone: 'b' }, { text: ' ab.' }],
            gloss: { en: 'The train leaves in ten minutes.', ne: 'ट्रेन १० मिनेटपछि छुट्छ।' },
          },
          {
            parts: [{ text: 'Wir bleiben ' }, { text: 'bis Sonntag', tone: 'b' }, { text: ' in den Bergen.' }],
            gloss: { en: 'We are staying in the mountains until Sunday.', ne: 'हामी आइतबारसम्म पहाडमै बस्छौं।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wann schreibst du die Prüfung?' }],
            gloss: { en: 'When are you taking the exam?', ne: 'तिम्रो परीक्षा कहिले छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Schon ' }, { text: 'in zwei Wochen', tone: 'b' }, { text: ', ' }, { text: 'am Freitag', tone: 'b' }, { text: ' ' }, { text: 'um 10 Uhr', tone: 'b' }, { text: '!' }],
            gloss: { en: 'Already in two weeks, on Friday at 10 o\'clock!', ne: 'अहिलेदेखि दुई हप्तापछि, शुक्रबार बिहान १० बजे!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use nach for cities and article-free countries, in + Akkusativ for countries with articles, and zu for people and shops (nach Nepal, in die Schweiz, zum Arzt).',
        'Separate static zu Hause from directional nach Hause, and pair aus with countries/buildings vs. von with people/work (zu Hause vs. nach Hause).',
        'Separate vor for ago, in for future from now, and seit for ongoing time (vor zwei Jahren, in zwei Tagen, seit Mai).',
      ],
      ne: [
        'सहर र आर्टिकल नहुने देशमा nach, आर्टिकल हुने देशमा in + Akkusativ, र मान्छे/पसलमा zu चलाउनुहोस् (nach Nepal, in die Schweiz, zum Arzt)।',
        'घरमा हुँदा zu Hause र घर जाँदा nach Hause छुट्याउनुहोस्, र फर्किँदा देश/भवनमा aus अनि मान्छे/काममा von लगाउनुहोस् (zu Hause vs. nach Hause)।',
        'समयमा vor अघि, in पछि भविष्यका लागि, र seit अझै चलिरहेको समयका लागि प्रयोग गर्नुहोस् (vor zwei Jahren, in zwei Tagen, seit Mai)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right place preposition', ne: 'ठाउँका लागि सही प्रिपोजिसन छान्नुहोस्' },
        instruction: { en: 'Choose nach, in, zu, aus, or von for each place.', ne: 'हरेक ठाउँका लागि nach, in, zu, aus वा von छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Lakshmi fliegt im Juli',
          options: ['nach', 'in'],
          circled: 'nach',
          after: 'Nepal.',
        },
        slashItems: [
          { id: '041-s1', before: 'Jonas fährt im Winter', options: ['nach', 'in die'], correct: 'in die', after: 'Schweiz.' },
          { id: '041-s2', before: 'Es ist spät, ich gehe jetzt', options: ['zu', 'nach'], correct: 'nach', after: 'Hause.' },
          { id: '041-s3', before: 'Hannah geht heute Nachmittag', options: ['nach', 'zum'], correct: 'zum', after: 'Arzt.' },
          { id: '041-s4', before: 'Tobias kommt gerade', options: ['aus', 'von'], correct: 'von', after: 'seiner Ärztin.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Pick the right time preposition', ne: 'समयका लागि सही प्रिपोजिसन छान्नुहोस्' },
        instruction: { en: 'Tap the preposition that fits each time expression.', ne: 'हरेक समय बुझाउने वाक्यमा मिल्ने प्रिपोजिसन छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Der Bus kommt',
          options: ['in', 'vor'],
          circled: 'in',
          after: 'fünf Minuten.',
        },
        slashItems: [
          { id: '041-s5', before: 'Ich bin', options: ['vor', 'in'], correct: 'vor', after: 'zwei Jahren nach Deutschland gekommen.' },
          { id: '041-s6', before: 'Der Film beginnt', options: ['am', 'um'], correct: 'um', after: '20 Uhr.' },
          { id: '041-s7', before: 'Im Kurs lernen wir', options: ['ab', 'im'], correct: 'ab', after: 'Montag B1.' },
          { id: '041-s8', before: 'Wir fahren', options: ['am', 'im'], correct: 'im', after: 'August ans Meer.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build the full place or time phrase', ne: 'ठाउँ वा समयको पूरा वाक्यांश बनाउनुहोस्' },
        instruction: { en: 'Combine the preposition and noun with the right case.', ne: 'प्रिपोजिसन र नाउनलाई सही केसमा जोडेर लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Lakshmi bleibt heute',
          cue: 'at home',
          answer: 'zu Hause',
          after: '.',
        },
        transformItems: [
          { id: '041-t1', before: 'Wir fliegen im Herbst', cue: 'in + die Türkei', accepted: ['in die Türkei', 'in die Tuerkei'], displayAnswer: 'in die Türkei', after: '.' },
          { id: '041-t2', before: 'Ich habe den Kurs', cue: 'vor + ein Jahr', accepted: ['vor einem Jahr'], displayAnswer: 'vor einem Jahr', after: 'gemacht.' },
          { id: '041-t3', before: 'Mein Bruder kommt', cue: 'in + zwei Wochen', accepted: ['in zwei Wochen'], displayAnswer: 'in zwei Wochen', after: 'zu Besuch.' },
          { id: '041-t4', before: 'Nach dem Treffen fahren wir', cue: 'going home', accepted: ['nach Hause', 'nachhause'], displayAnswer: 'nach Hause', after: '.' },
        ],
      },
    ],
    yourTurn: {
      id: '041-own',
      cue: {
        en: 'Write one German sentence using a place or time preposition (nach, in die, zu Hause, nach Hause, vor, in, ab, or bis).',
        ne: 'nach, in die, zu Hause, nach Hause, vor, in, ab वा bis प्रयोग गरेर ठाउँ वा समय बताउने वाक्य लेख्नुहोस्।',
      },
      example: 'Ich fliege im August nach Nepal und bleibe bis September.',
      placeholder: {
        en: 'e.g. Am Montag gehe ich um 9 Uhr ...',
        ne: 'जस्तै: Am Montag gehe ich um 9 Uhr ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:nach|zum|zur|zu|aus|von|vom|in|im|ins|am|um|vor|seit|ab|bis)\\b'],
          ['(?:^|\\s)(?:hause|zuhause|nachhause|uhr|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|januar|februar|m(?:[aä]|ae)rz|april|mai|juni|juli|august|september|oktober|november|dezember|jahr|jahren|tag|tagen|woche|wochen|monat|monaten|stunde|stunden|minute|minuten|wochenende|ferien|urlaub|sommer|winter|herbst|fr(?:[uü]|ue)hling|nacht|morgen|abend|heute|gestern|nepal|deutschland|(?:[oö]|oe)sterreich|schweiz|japan|indien|frankreich|italien|spanien|niederlande|t(?:[uü]|ue)rkei|usa|wien|berlin|m(?:[uü]|ue)nchen|k(?:[oö]|oe)ln|hamburg|z(?:[uü]|ue)rich|frankfurt|leipzig|bonn|kathmandu|pokhara|arzt|(?:[aä]|ae)rztin|b(?:[aä]|ae)cker|post|arbeit|uni|stadt|kino|b(?:[uü]|ue)ro|apotheke|bahnhof|supermarkt|bibliothek|schule|kurs|restaurant|caf(?:[eé]|e)|hotel|park|meer|strand|see|bergen|familie|eltern|oma|opa|bruder|schwester|mutter|vater|chef|lena|jonas|lakshmi|hannah|freund|freundin)(?:[.,!?;:\\s]|$)'],
        ],
        minWords: 4,
        hint: {
          en: 'Include a place or time preposition (nach, am, im, um, vor, in, bis) with a destination, day, month, or duration.',
          ne: 'nach, am, im, um, vor, in वा bis सँग ठाउँ, बार, महिना वा समय जोडेर पूरा वाक्य लेख्नुहोस्।',
        },
        success: {
          en: 'Crystal-clear place and time preposition! Great job.',
          ne: 'ठाउँ र समयको प्रिपोजिसन एकदम स्पष्ट मिल्यो!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 042 — Perfekt mit haben (gesprochene Vergangenheit)
  // =========================================================================
  {
    id: '042',
    number: 42,
    sectionId: 4,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Perfekt mit haben (gesprochene Vergangenheit)',
    enTitle: 'Spoken past tense with haben (Partizip II)',
    neTitle: 'बोलचालको विगत: haben सँग Perfekt बनाउने',
    enSubtitle: 'Talk about yesterday and last weekend using haben in slot 2 + ge-...-t or ge-...-en at the end.',
    neSubtitle: 'हिजो वा अस्ति गरेको काम बताउन दोस्रो ठाउँमा haben र अन्त्यमा Partizip II राख्नुहोस्।',
    patternPreview: 'Ich habe gekocht (ge-...-t). · Ich habe ein Buch gelesen (ge-...-en).',
    sourceRef: 'A-Grammatik §1.1.3',
    thumbScene: 'kitchen-cooking',
    searchTerms:
      '042 42 a2 perfekt mit haben (gesprochene vergangenheit) spoken past tense with haben (partizip ii) बोलचालको विगत: haben सँग perfekt बनाउने talk about yesterday and last weekend using haben in slot 2 + ge-...-t or ge-...-en at the end. हिजो वा अस्ति गरेको काम बताउन दोस्रो ठाउँमा haben र अन्त्यमा partizip ii राख्नुहोस्। ich habe gekocht (ge-...-t). · ich habe ein buch gelesen (ge-...-en). a-grammatik §1.1.3',
    colorKey: {
      aLabel: {
        en: 'haben in Slot 2',
        ne: 'ठाउँ २ मा haben',
      },
      bLabel: {
        en: 'Partizip II at the end (ge-...-t / -en)',
        ne: 'अन्त्यमा Partizip II (ge-...-t / -en)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Regelmäßiges Perfekt: haben + ge-...-t',
          en: 'Everyday spoken past for regular verbs: ge- + stem + -(e)t',
          ne: 'सामान्य भर्बको बोलचालको विगत: haben + ge-...-t',
        },
        explain: {
          en: 'In 90% of everyday German speech and chats, talk about the past with haben in slot 2 and ge- + verb stem + -(e)t at the very end.',
          ne: 'जर्मन बोलचाल र म्यासेजको ९०% विगत कुरामा दोस्रो ठाउँमा haben र वाक्यको अन्त्यमा ge- + मूल भर्ब + -(e)t राखिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi ' },
              {
                text: 'hat',
                tone: 'a',
                arrow: { en: 'haben in slot 2', ne: 'दोस्रो ठाउँमा haben' },
                align: 'right',
              },
              { text: ' gestern leckere Momos ' },
              {
                text: 'gekocht',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'ge- + koch + -t', ne: 'ge- र -t जोडेर' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi cooked delicious momos yesterday.',
              ne: 'लक्ष्मीले हिजो मिठो म:म पकाइन्।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              {
                text: 'haben',
                tone: 'a',
                arrow: { en: 'matches wir', ne: 'wir सँग मिल्ने' },
                align: 'right',
              },
              { text: ' bis spät abends ' },
              {
                text: 'gearbeitet',
                tone: 'b',
                pos: 'top',
                arrow: { en: '-t stem -> -et', ne: '-t पछि -et' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We worked until late in the evening.',
              ne: 'हामीले अबेर बेलुकासम्म काम गर्‍यौं।',
            },
          },
        ],
        scene: 'kitchen-cooking',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Regular Partizip II = ge- + stem + -(e)t',
            ne: 'सामान्य Partizip II बनाउने तरिका',
          },
          headers: [
            { label: { en: 'Infinitive', ne: 'मूल भर्ब' } },
            { label: { en: 'Partizip II', ne: 'Partizip II रूप' }, tone: 'b' },
            { label: { en: 'Spoken past sentence', ne: 'बोलचालको विगत वाक्य' } },
          ],
          rows: [
            [{ text: 'machen' }, { text: 'gemacht', tone: 'b' }, { text: 'Ich habe Sport gemacht.' }],
            [{ text: 'kaufen' }, { text: 'gekauft', tone: 'b' }, { text: 'Du hast frisches Brot gekauft.' }],
            [{ text: 'lernen' }, { text: 'gelernt', tone: 'b' }, { text: 'Sie hat zwei Stunden gelernt.' }],
            [{ text: 'arbeiten / warten' }, { text: 'gearbeitet / gewartet', tone: 'b' }, { text: 'Wir haben kurz gewartet.' }],
          ],
        },
        memo: {
          en: 'Nepali bridge! Think of Perfekt like "I cooked / I have cooked" — except German ALWAYS splits it into a two-piece frame: Ich [habe] gestern Momos [gekocht]. Stems ending in -t or -d add -et so you can pronounce it cleanly (gearbeitet, geantwortet).',
          ne: 'नेपालीमा "मैले खाना पकाएँ / पकाएको छु" भनेजस्तै जर्मनमा बोलचालको विगत Perfekt हो — खाली जर्मनमा यो दुई टुक्रामा छुट्टिन्छ: Ich [habe] gestern Momos [gekocht]। मूल शब्द -t वा -d मा टुङ्गिए -et थपिन्छ (gearbeitet, gewartet)।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Jonas ' }, { text: 'hat', tone: 'a' }, { text: ' eine neue Wohnung ' }, { text: 'gesucht', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Jonas looked for a new apartment.', ne: 'जोनसले नयाँ अपार्टमेन्ट खोजे।' },
          },
          {
            parts: [{ text: 'Habt', tone: 'a' }, { text: ' ihr den ganzen Nachmittag Fußball ' }, { text: 'gespielt', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Did you all play soccer all afternoon?', ne: 'तिमीहरूले दिउँसोभरि फुटबल खेल्यौ?' },
          },
          {
            parts: [{ text: 'Ich ' }, { text: 'habe', tone: 'a' }, { text: ' gestern Abend schöne Musik ' }, { text: 'gehört', tone: 'b' }, { text: '.' }],
            gloss: { en: 'I listened to nice music yesterday evening.', ne: 'मैले हिजो बेलुका राम्रो म्युजिक सुनेँ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was ' }, { text: 'hast', tone: 'a' }, { text: ' du am Wochenende ' }, { text: 'gemacht', tone: 'b' }, { text: '?' }],
            gloss: { en: 'What did you do on the weekend?', ne: 'तिमीले विकेन्डमा के गर्‍यौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich ' }, { text: 'habe', tone: 'a' }, { text: ' für Freunde ' }, { text: 'gekocht', tone: 'b' }, { text: ' und viel ' }, { text: 'gelacht', tone: 'b' }, { text: '.' }],
            gloss: { en: 'I cooked for friends and laughed a lot.', ne: 'मैले साथीहरूका लागि खाना पकाएँ र धेरै हाँसेँ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Unregelmäßiges Perfekt: haben + ge-...-en',
          en: 'Irregular Partizip II: ge- + (vowel shift) + -en',
          ne: 'रूप बदलिने भर्बको Partizip II: ge-...-en',
        },
        explain: {
          en: 'Strong everyday verbs end in -en in Partizip II and often shift their middle vowel (geschrieben, getrunken, gesprochen, gegessen).',
          ne: 'धेरै चल्तीका अनियमित भर्बको Partizip II अन्त्यमा -en हुन्छ र बीचको स्वर अक्षर पनि बदलिन्छ (geschrieben, getrunken, gesprochen, gegessen)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Jonas ' },
              {
                text: 'hat',
                tone: 'a',
                arrow: { en: 'slot 2', ne: 'दोस्रो ठाउँ' },
                align: 'right',
              },
              { text: ' mir eine lange Mail ' },
              {
                text: 'geschrieben',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'ei -> ie + -en', ne: 'ei बाट ie र -en' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas wrote me a long email.',
              ne: 'जोनसले मलाई लामो इमेल लेखे।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              {
                text: 'haben',
                tone: 'a',
                arrow: { en: 'slot 2', ne: 'दोस्रो ठाउँ' },
                align: 'right',
              },
              { text: ' zusammen Kaffee ' },
              {
                text: 'getrunken',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'i -> u + -en', ne: 'i बाट u र -en' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We drank coffee together.',
              ne: 'हामीले सँगै कफी पियौं।',
            },
          },
        ],
        scene: 'texting-email',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Group high-frequency irregular verbs by sound!',
            ne: 'आवाजको समूह बनाएर सजिलै याद राख्नुहोस्!',
          },
          headers: [
            { label: { en: 'Sound group', ne: 'आवाजको समूह' } },
            { label: { en: 'Infinitive', ne: 'मूल भर्ब' } },
            { label: { en: 'Partizip II', ne: 'Partizip II रूप' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'same vowel + -en' }, { text: 'lesen · sehen · schlafen' }, { text: 'gelesen · gesehen · geschlafen', tone: 'b' }],
            [{ text: 'ei -> ie + -en' }, { text: 'schreiben · leihen' }, { text: 'geschrieben · geliehen', tone: 'b' }],
            [{ text: 'i -> u + -en' }, { text: 'trinken · finden · singen' }, { text: 'getrunken · gefunden · gesungen', tone: 'b' }],
            [{ text: 'e -> o + -en' }, { text: 'sprechen · helfen · nehmen' }, { text: 'gesprochen · geholfen · genommen', tone: 'b' }],
            [{ text: 'must-know specials' }, { text: 'essen · bringen · denken' }, { text: 'gegessen · gebracht · gedacht', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Watch the extra -g- in essen -> gegessen, and remember mixed verbs like bringen -> gebracht and denken -> gedacht (vowel changes AND -t at the end)! Say "Ich habe gut gegessen", not "Ich habe gut geessen."',
          ne: 'essen मा बीचमा एउटा अतिरिक्त g थपिन्छ -> gegessen! अनि bringen -> gebracht र denken -> gedacht मा स्वर पनि बदलिन्छ र अन्त्यमा -t पनि लाग्छ। "Ich habe gut gegessen" भन्नुहोस्, "Ich habe gut geessen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Lakshmi ' }, { text: 'hat', tone: 'a' }, { text: ' das Buch in zwei Tagen ' }, { text: 'gelesen', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Lakshmi read the book in two days.', ne: 'लक्ष्मीले त्यो किताब दुई दिनमै पढिन्।' },
          },
          {
            parts: [{ text: 'Hast', tone: 'a' }, { text: ' du meinen Schlüssel irgendwo ' }, { text: 'gefunden', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Did you find my key anywhere?', ne: 'तिमीले मेरो चाबी कतै भेट्यौ?' },
          },
          {
            parts: [{ text: 'Hannah ' }, { text: 'hat', tone: 'a' }, { text: ' uns Kuchen ' }, { text: 'gebracht', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Hannah brought us cake.', ne: 'हानाले हाम्रो लागि केक ल्याइदिइन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast', tone: 'a' }, { text: ' du gestern schon mit Tobias ' }, { text: 'gesprochen', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Did you already speak with Tobias yesterday?', ne: 'तिमीले हिजो तोबियससँग कुरा गर्‍यौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, wir ' }, { text: 'haben', tone: 'a' }, { text: ' zusammen zu Mittag ' }, { text: 'gegessen', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Yes, we had lunch together.', ne: 'हो, हामीले सँगै दिउँसोको खाना खायौं।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Die Satzklammer im Perfekt',
          en: 'Lock haben in Slot 2 and Partizip II at the very end',
          ne: 'Perfekt को फ्रेम: haben ठाउँ २ मा, Partizip II सधैँ अन्त्यमा',
        },
        explain: {
          en: 'No matter what opens the sentence (Gestern, Am Samstag, Im Café), haben stays glued to Slot 2 and the Partizip II stays locked at the very end.',
          ne: 'वाक्यको सुरुमा जे आए पनि (Gestern, Am Samstag, Im Café) haben सधैँ दोस्रो ठाउँमै र Partizip II सधैँ वाक्यको अन्त्यमै बस्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Gestern ' },
              {
                text: 'habe',
                tone: 'a',
                arrow: { en: 'still slot 2!', ne: 'अझै दोस्रो ठाउँ!' },
                align: 'right',
              },
              { text: ' ich im Café ein gutes Buch ' },
              {
                text: 'gelesen',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'locked at end!', ne: 'सधैँ अन्त्यमा!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Yesterday I read a good book in the café.',
              ne: 'हिजो मैले क्याफेमा एउटा राम्रो किताब पढेँ।',
            },
          },
          {
            parts: [
              {
                text: 'Hast',
                tone: 'a',
                arrow: { en: 'slot 1 (yes/no)', ne: 'प्रश्नमा सुरुमा' },
                align: 'right',
              },
              { text: ' du heute schon ' },
              {
                text: 'gefrühstückt',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'still last!', ne: 'अझै अन्त्यमा!' },
                align: 'left',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'Have you already had breakfast today?',
              ne: 'तिमीले आज बिहानको खाजा खाइसक्यौ?',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'The unbreakable Perfekt bracket',
            ne: 'नटुट्ने Perfekt वाक्य फ्रेम',
          },
          headers: [
            { label: { en: 'Slot 1', ne: 'ठाउँ १' } },
            { label: { en: 'Slot 2 (haben)', ne: 'ठाउँ २ (haben)' }, tone: 'a' },
            { label: { en: 'Middle', ne: 'बीचको भाग' } },
            { label: { en: 'End (Partizip II)', ne: 'अन्त्य (Partizip II)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Ich' }, { text: 'habe', tone: 'a' }, { text: 'gestern Deutsch' }, { text: 'gelernt.', tone: 'b' }],
            [{ text: 'Gestern' }, { text: 'habe', tone: 'a' }, { text: 'ich Deutsch' }, { text: 'gelernt.', tone: 'b' }],
            [{ text: 'Was' }, { text: 'hast', tone: 'a' }, { text: 'du gestern' }, { text: 'gemacht?', tone: 'b' }],
            [{ text: '—' }, { text: 'Hast', tone: 'a' }, { text: 'du den Film' }, { text: 'gesehen?', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Never let the subject push haben out of Slot 2 when a time word starts the sentence! Say "Gestern habe ich gekocht", not "Gestern ich habe gekocht."',
          ne: 'समय बताउने शब्द अगाडि आउँदा पनि haben लाई दोस्रो ठाउँबाट नहटाउनुहोस्! "Gestern habe ich gekocht" भन्नुहोस्, "Gestern ich habe gekocht" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Am Sonntag ' }, { text: 'haben', tone: 'a' }, { text: ' wir bis zehn Uhr ' }, { text: 'geschlafen', tone: 'b' }, { text: '.' }],
            gloss: { en: 'On Sunday we slept until ten o\'clock.', ne: 'आइतबार हामी १० बजेसम्म सुत्यौं।' },
          },
          {
            parts: [{ text: 'Wann ' }, { text: 'hast', tone: 'a' }, { text: ' du das letzte Mal deine Familie ' }, { text: 'gesehen', tone: 'b' }, { text: '?' }],
            gloss: { en: 'When did you last see your family?', ne: 'तिमीले पछिल्लो पटक आफ्नो परिवारलाई कहिले भेट्यौ?' },
          },
          {
            parts: [{ text: 'Im Urlaub ' }, { text: 'hat', tone: 'a' }, { text: ' Lena viele Fotos ' }, { text: 'gemacht', tone: 'b' }, { text: '.' }],
            gloss: { en: 'On vacation Lena took lots of photos.', ne: 'बिदामा लेनाले धेरै फोटो खिचिन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo ' }, { text: 'hast', tone: 'a' }, { text: ' du diese schöne Tasche ' }, { text: 'gekauft', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Where did you buy this nice bag?', ne: 'तिमीले यो राम्रो झोला कहाँ किनेकी?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Letzte Woche ' }, { text: 'habe', tone: 'a' }, { text: ' ich sie auf dem Flohmarkt ' }, { text: 'gefunden', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Last week I found it at the flea market.', ne: 'अघिल्लो हप्ता मैले यो फ्ली मार्केटमा भेटेँ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use Perfekt with haben for 90% of everyday spoken past actions (Ich habe gestern gekocht).',
        'Build regular Partizip II with ge-...-t and learn key irregular ge-...-en forms (gemacht, gearbeitet, geschrieben, gegessen).',
        'Keep haben locked in Slot 2 and the Partizip II at the very end even after time words (Gestern habe ich ein Buch gelesen).',
      ],
      ne: [
        'दैनिक बोलचालको विगतमा haben सँग Perfekt प्रयोग गर्नुहोस् (Ich habe gestern gekocht)।',
        'सामान्य भर्बमा ge-...-t र अनियमित भर्बमा ge-...-en रूप सिक्नुहोस् (gemacht, gearbeitet, geschrieben, gegessen)।',
        'समय अगाडि आए पनि haben लाई दोस्रो ठाउँमा र Partizip II लाई सधैँ अन्त्यमा राख्नुहोस् (Gestern habe ich ein Buch gelesen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right Partizip II', ne: 'सही Partizip II छान्नुहोस्' },
        instruction: { en: 'Tap the correct German past participle for each sentence.', ne: 'हरेक वाक्यमा सही Partizip II छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Lakshmi hat gestern Momos',
          options: ['gekocht', 'gekochen'],
          circled: 'gekocht',
          after: '.',
        },
        slashItems: [
          { id: '042-s1', before: 'Wir haben den ganzen Tag', options: ['gearbeit', 'gearbeitet'], correct: 'gearbeitet', after: '.' },
          { id: '042-s2', before: 'Ich habe gestern Pizza', options: ['geessen', 'gegessen'], correct: 'gegessen', after: '.' },
          { id: '042-s3', before: 'Jonas hat drei Tassen Tee', options: ['getrinkt', 'getrunken'], correct: 'getrunken', after: '.' },
          { id: '042-s4', before: 'Hast du die E-Mail schon', options: ['geschrieben', 'geschreibt'], correct: 'geschrieben', after: '?' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Build Partizip II from the infinitive', ne: 'मूल भर्बबाट Partizip II बनाउनुहोस्' },
        instruction: { en: 'Type the Partizip II (ge-...-t or ge-...-en) for each verb.', ne: 'दिएको भर्बको सही Partizip II लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich habe das Buch',
          cue: 'lesen',
          answer: 'gelesen',
          after: '.',
        },
        transformItems: [
          { id: '042-t1', before: 'Lena hat frisches Obst', cue: 'kaufen', accepted: ['gekauft'], displayAnswer: 'gekauft', after: '.' },
          { id: '042-t2', before: 'Wir haben lange Deutsch', cue: 'sprechen', accepted: ['gesprochen'], displayAnswer: 'gesprochen', after: '.' },
          { id: '042-t3', before: 'Tobias hat seinen Schlüssel', cue: 'finden', accepted: ['gefunden'], displayAnswer: 'gefunden', after: '.' },
          { id: '042-t4', before: 'Hannah hat uns Blumen', cue: 'bringen', accepted: ['gebracht'], displayAnswer: 'gebracht', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build the full Perfekt bracket', ne: 'पूरा Perfekt फ्रेम बनाउनुहोस्' },
        instruction: { en: 'Put the sentence into Perfekt — watch Slot 2 when a time word starts!', ne: 'वाक्यलाई Perfekt मा बदल्नुहोस् — समय अगाडि आउँदा दोस्रो ठाउँमा ध्यान दिनुहोस्!' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Gestern',
          cue: 'ich / kochen',
          answer: 'habe ich gekocht',
          after: '.',
        },
        transformItems: [
          { id: '042-t5', before: 'Gestern', cue: 'ich / viel arbeiten', accepted: ['habe ich viel gearbeitet'], displayAnswer: 'habe ich viel gearbeitet', after: '.' },
          { id: '042-t6', before: 'Am Samstag', cue: 'wir / einen Film sehen', accepted: ['haben wir einen Film gesehen'], displayAnswer: 'haben wir einen Film gesehen', after: '.' },
          { id: '042-t7', before: 'Abends', cue: 'Jonas / Musik hören', accepted: ['hat Jonas Musik gehört', 'hat Jonas Musik gehoert'], displayAnswer: 'hat Jonas Musik gehört', after: '.' },
          { id: '042-t8', before: 'Im Café', cue: 'du / Kaffee trinken', accepted: ['hast du Kaffee getrunken'], displayAnswer: 'hast du Kaffee getrunken', after: '.' },
        ],
      },
    ],
    yourTurn: {
      id: '042-own',
      cue: {
        en: 'Write one German sentence about what you did yesterday using haben + Partizip II.',
        ne: 'हिजो तपाईंले के गर्नुभयो भनेर haben + Partizip II प्रयोग गरी एउटा वाक्य लेख्नुहोस्।',
      },
      example: 'Gestern habe ich mit Freunden gekocht und einen Film gesehen.',
      placeholder: {
        en: 'e.g. Gestern habe ich ...',
        ne: 'जस्तै: Gestern habe ich ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:habe|hast|hat|haben|habt)\\b'],
          ['(?:^|\\s)(?:(?:ab|an|auf|aus|ein|mit|vor|zu)?ge(?!richt\\b|sch[aä]ft\\b|sicht\\b|r[aä]t\\b|biet\\b|bet\\b|wicht\\b|dicht\\b|burt\\b|sundheit\\b|legenheit\\b|sellschaft\\b|meinschaft\\b|danken\\b|schichten\\b|schenken\\b|spr[aä]chen\\b|b[aä]uden\\b|tr[aä]nken\\b)[a-zäöüß]{2,}(?:t|en)|besucht|bezahlt|bestellt|verstanden|vergessen|bekommen|verkauft|erz(?:[aä]|ae)hlt|erkl(?:[aä]|ae)rt|[a-zäöüß]{2,}iert)(?:[.,!?;:\\s]|$)'],
        ],
        minWords: 4,
        hint: {
          en: 'Use a form of haben in slot 2 and a Partizip II (ge-...-t or ge-...-en) at the end.',
          ne: 'दोस्रो ठाउँमा haben को रूप र अन्त्यमा ge-...-t वा ge-...-en (Partizip II) राखेर लेख्नुहोस्।',
        },
        success: {
          en: 'Great spoken past! That Perfekt frame is rock solid.',
          ne: 'बोलचालको विगत एकदम गज्जब बन्यो!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 043 — Perfekt mit sein & Verben mit Präfix
  // =========================================================================
  {
    id: '043',
    number: 43,
    sectionId: 4,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Perfekt mit sein & Verben mit Präfix',
    enTitle: 'Spoken past with sein & tricky prefixes (-ieren, auf-, be-)',
    neTitle: 'कहिले sein लाग्ने? र प्रिफिक्स भएका भर्बको Perfekt',
    enSubtitle: 'Choose sein for A->B movement and state changes, and build Partizip II cleanly for split, glued, and -ieren verbs.',
    neSubtitle: 'ठाउँ वा अवस्था बदलिँदा sein चलाउनुहोस्, र छुटिने, नछुटिने र -ieren भर्बको Partizip II बनाउनुहोस्।',
    patternPreview: 'Ich bin gefahren. · aufgestanden · besucht · studiert',
    sourceRef: 'A-Grammatik §1.1.3, B-Grammatik §1.1.3',
    thumbScene: 'transit-train',
    searchTerms:
      '043 43 a2 perfekt mit sein & verben mit präfix spoken past with sein & tricky prefixes (-ieren, auf-, be-) कहिले sein लाग्ने? र प्रिफिक्स भएका भर्बको perfekt choose sein for a->b movement and state changes, and build partizip ii cleanly for split, glued, and -ieren verbs. ठाउँ वा अवस्था बदलिँदा sein चलाउनुहोस्, र छुटिने, नछुटिने र -ieren भर्बको partizip ii बनाउनुहोस्। ich bin gefahren. · aufgestanden · besucht · studiert a-grammatik §1.1.3, b-grammatik §1.1.3',
    colorKey: {
      aLabel: {
        en: 'Perfekt with sein (motion & change)',
        ne: 'sein लाग्ने भर्ब (हिँडडुल र अवस्था बदल)',
      },
      bLabel: {
        en: 'Prefix rules (aufgestanden, besucht, studiert)',
        ne: 'प्रिफिक्स नियम (aufgestanden, besucht, studiert)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Perfekt mit sein: Bewegung & Zustandswechsel',
          en: 'Choose sein for A -> B movement, state changes & 3 specials',
          ne: 'ठाउँ सर्ने, अवस्था बदलिने र ३ खास भर्बमा sein लगाउनुहोस्',
        },
        explain: {
          en: 'Switch from haben to sein for A -> B movement (gehen, fahren, fliegen, kommen), changes of state (aufwachen, einschlafen, werden), plus sein, bleiben, and passieren.',
          ne: 'ठाउँ बदलिने काम (gehen, fahren, fliegen, kommen), अवस्था बदलिने काम (aufwachen, einschlafen, werden), अनि sein, bleiben र passieren मा haben होइन sein लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi ' },
              {
                text: 'ist',
                tone: 'a',
                arrow: { en: 'motion -> sein', ne: 'हिँडडुल -> sein' },
                align: 'right',
              },
              { text: ' gestern mit dem Zug nach München ' },
              {
                text: 'gefahren',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'A -> B travel', ne: 'A बाट B तिर' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi traveled to Munich by train yesterday.',
              ne: 'लक्ष्मी हिजो ट्रेनमा म्युनिख गइन्।',
            },
          },
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'bin',
                tone: 'a',
                arrow: { en: 'state change -> sein', ne: 'अवस्था बदल -> sein' },
                align: 'right',
              },
              { text: ' im Bus kurz ' },
              {
                text: 'eingeschlafen',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'awake -> asleep', ne: 'जागेको -> निदाएको' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I briefly fell asleep on the bus.',
              ne: 'म बसमा एकछिन निदाएँ।',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'The 3 clear triggers for sein in Perfekt',
            ne: 'Perfekt मा sein लाग्ने ३ स्पष्ट अवस्था',
          },
          headers: [
            { label: { en: 'Group', ne: 'समूह' }, tone: 'a' },
            { label: { en: 'Key verbs', ne: 'मुख्य भर्ब' } },
            { label: { en: 'Example', ne: 'उदाहरण' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Movement A -> B', tone: 'a' }, { text: 'gehen · fahren · fliegen · kommen · laufen' }, { text: 'Wir sind nach Köln gefahren.', tone: 'a' }],
            [{ text: 'Change of state', tone: 'a' }, { text: 'aufwachen · einschlafen · werden · sterben' }, { text: 'Er ist spät aufgewacht.', tone: 'a' }],
            [{ text: '3 must-know specials', tone: 'a' }, { text: 'sein (gewesen) · bleiben (geblieben) · passieren' }, { text: 'Ich bin zu Hause geblieben.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Nepali bridge! Learners often translate "I went" with haben — remember German uses sein for travel and state changes! Say "Ich bin nach Berlin gefahren", not "Ich habe nach Berlin gefahren."',
          ne: 'नेपालीबाट सिधै अनुवाद गर्दा धेरैले haben भन्छन् — तर यात्रा, ठाउँ सर्ने र अवस्था बदलिने भर्बमा सधैँ sein लाग्छ! "Ich bin nach Berlin gefahren" भन्नुहोस्, "Ich habe nach Berlin gefahren" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Wann ' }, { text: 'seid', tone: 'a' }, { text: ' ihr gestern nach Hause ' }, { text: 'gekommen', tone: 'a' }, { text: '?' }],
            gloss: { en: 'When did you all get home yesterday?', ne: 'तिमीहरू हिजो कहिले घर आइपुग्यौ?' },
          },
          {
            parts: [{ text: 'Jonas ' }, { text: 'ist', tone: 'a' }, { text: ' letztes Jahr nach Japan ' }, { text: 'geflogen', tone: 'a' }, { text: '.' }],
            gloss: { en: 'Jonas flew to Japan last year.', ne: 'जोनस पोहोर जापान उडेका थिए।' },
          },
          {
            parts: [{ text: 'Oh nein, was ' }, { text: 'ist', tone: 'a' }, { text: ' denn ' }, { text: 'passiert', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Oh no, what happened?', ne: 'ओहो, के भयो र?' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Bist', tone: 'a' }, { text: ' du am Sonntag ' }, { text: 'weggefahren', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Did you go out of town on Sunday?', ne: 'तिमी आइतबार कतै बाहिर गएका थियौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Nein, ich ' }, { text: 'bin', tone: 'a' }, { text: ' entspannt zu Hause ' }, { text: 'geblieben', tone: 'a' }, { text: '.' }],
            gloss: { en: 'No, I stayed relaxed at home.', ne: 'होइन, म आरामले घरमै बसेँ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Trennbare Verben: Präfix + ge- + Stamm',
          en: 'Separable verbs tuck -ge- right in the middle!',
          ne: 'छुटिने प्रिफिक्समा -ge- ठीक बीचमा घुस्छ!',
        },
        explain: {
          en: 'For split verbs (aufstehen, einkaufen, anrufen), put -ge- right between the stressed prefix and the verb stem — written as ONE word.',
          ne: 'छुटिने प्रिफिक्स भएका भर्ब (aufstehen, einkaufen, anrufen) मा -ge- प्रिफिक्स र भर्बको ठीक बीचमा राखिन्छ र एउटै शब्द जोडेर लेखिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Heute ' },
              {
                text: 'bin',
                tone: 'a',
                arrow: { en: 'aufstehen -> sein', ne: 'aufstehen मा sein' },
                align: 'right',
              },
              { text: ' ich schon um sechs ' },
              {
                text: 'aufgestanden',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'auf + ge + standen', ne: 'बीचमा -ge- जोडेर' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Today I already got up at six.',
              ne: 'आज म बिहान ६ बजे नै उठेँ।',
            },
          },
          {
            parts: [
              { text: 'Jonas hat im Supermarkt ' },
              {
                text: 'eingekauft',
                tone: 'b',
                arrow: { en: 'ein + ge + kauft', ne: 'ein र kauft बीच -ge-' },
                align: 'right',
              },
              { text: ' und mich ' },
              {
                text: 'angerufen',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'an + ge + rufen', ne: 'an र rufen बीच -ge-' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas went grocery shopping and called me.',
              ne: 'जोनसले सुपरमार्केटमा किनमेल गरे र मलाई फोन गरे।',
            },
          },
        ],
        scene: 'morning-street',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Sandwich rule: prefix + ge + verb',
            ne: 'स्यान्डविच नियम: प्रिफिक्स + ge + भर्ब',
          },
          headers: [
            { label: { en: 'Separable verb', ne: 'छुटिने भर्ब' } },
            { label: { en: 'Partizip II', ne: 'Partizip II रूप' }, tone: 'b' },
            { label: { en: 'Helper', ne: 'सहायक भर्ब' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'einkaufen' }, { text: 'eingekauft', tone: 'b' }, { text: 'haben' }],
            [{ text: 'anrufen' }, { text: 'angerufen', tone: 'b' }, { text: 'haben' }],
            [{ text: 'mitbringen' }, { text: 'mitgebracht', tone: 'b' }, { text: 'haben' }],
            [{ text: 'aufstehen' }, { text: 'aufgestanden', tone: 'b' }, { text: 'sein', tone: 'a' }],
            [{ text: 'ankommen' }, { text: 'angekommen', tone: 'b' }, { text: 'sein', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Picture -ge- as the filling of a sandwich between the stressed prefix and the main verb! Say "Ich bin früh aufgestanden", not "Ich bin früh geaufstanden."',
          ne: '-ge- लाई स्यान्डविचको बीचको भागजस्तै सम्झिनुहोस् — अगाडि होइन, ठीक बीचमा! "Ich bin früh aufgestanden" भन्नुहोस्, "Ich bin früh geaufstanden" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Der Zug ' }, { text: 'ist', tone: 'a' }, { text: ' pünktlich in Berlin ' }, { text: 'angekommen', tone: 'b' }, { text: '.' }],
            gloss: { en: 'The train arrived in Berlin on time.', ne: 'ट्रेन समयमै बर्लिन आइपुग्यो।' },
          },
          {
            parts: [{ text: 'Lakshmi hat leckeren Tee ' }, { text: 'mitgebracht', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Lakshmi brought delicious tea along.', ne: 'लक्ष्मीले मिठो चिया लिएर आइन्।' },
          },
          {
            parts: [{ text: 'Wann habt ihr gestern mit dem Lernen ' }, { text: 'angefangen', tone: 'b' }, { text: '?' }],
            gloss: { en: 'When did you all start studying yesterday?', ne: 'तिमीहरूले हिजो पढ्न कहिले सुरु गर्‍यौ?' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wann ' }, { text: 'bist', tone: 'a' }, { text: ' du heute ' }, { text: 'aufgestanden', tone: 'b' }, { text: '?' }],
            gloss: { en: 'When did you get up today?', ne: 'तिमी आज कति बजे उठ्यौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Erst um acht! Und ich habe schon ' }, { text: 'eingekauft', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Only at eight! And I already did the grocery shopping.', ne: 'आठ बजे बल्ल! अनि मैले किनमेल पनि गरिसकेँ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Kein ge-! (be-, ver-, er-... & -ieren)',
          en: 'Zero ge- for glued prefixes & all -ieren verbs',
          ne: 'नछुटिने प्रिफिक्स र -ieren भर्बमा ge- कहिल्यै लाग्दैन!',
        },
        explain: {
          en: 'Glued prefixes (be-, ge-, er-, ver-, zer-, ent-, emp-, miss-) and EVERY verb ending in -ieren NEVER take ge- in Partizip II.',
          ne: 'नछुटिने प्रिफिक्स (be-, ge-, er-, ver-, zer-, ent-, emp-, miss-) र -ieren मा टुङ्गिने सबै भर्बको Partizip II मा ge- कहिल्यै थपिँदैन।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wir haben am Wochenende unsere Freunde ' },
              {
                text: 'besucht',
                tone: 'b',
                arrow: { en: 'be- -> NO ge-!', ne: 'be- -> ge- लाग्दैन!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'On the weekend we visited our friends.',
              ne: 'विकेन्डमा हामीले हाम्रा साथीहरूलाई भेट्यौं।',
            },
          },
          {
            parts: [
              { text: 'Hannah hat in Wien ' },
              {
                text: 'studiert',
                tone: 'b',
                arrow: { en: '-ieren -> -iert!', ne: '-ieren बाट -iert!' },
                align: 'right',
              },
              { text: ' und dort ein Konzert ' },
              {
                text: 'organisiert',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'NO ge-!', ne: 'ge- लाग्दैन!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Hannah studied in Vienna and organized a concert there.',
              ne: 'हानाले भियनामा पढिन् र त्यहाँ एउटा कन्सर्ट अर्गनाइज गरिन्।',
            },
          },
        ],
        scene: 'airport-hotel',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Two zero-ge- zones in Partizip II',
            ne: 'Partizip II मा ge- नलाग्ने २ ठाउँ',
          },
          headers: [
            { label: { en: 'No-ge- group', ne: 'ge- नलाग्ने समूह' }, tone: 'b' },
            { label: { en: 'Infinitive', ne: 'मूल भर्ब' } },
            { label: { en: 'Partizip II', ne: 'Partizip II रूप' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'be-, er-, ver- (regular)', tone: 'b' }, { text: 'besuchen · erzählen · verkaufen' }, { text: 'besucht · erzählt · verkauft', tone: 'b' }],
            [{ text: 'be-, ver- (irregular)', tone: 'b' }, { text: 'verstehen · bekommen · vergessen' }, { text: 'verstanden · bekommen · vergessen', tone: 'b' }],
            [{ text: '-ieren (always -iert!)', tone: 'b' }, { text: 'studieren · telefonieren · reservieren' }, { text: 'studiert · telefoniert · reserviert', tone: 'b' }],
            [{ text: '-ieren + sein', tone: 'b' }, { text: 'passieren' }, { text: 'ist passiert', tone: 'a' }],
          ],
        },
        memo: {
          en: 'All -ieren verbs are regular and NEVER take ge- (studiert, organisiert, repariert). Say "Ich habe alles verstanden", not "Ich habe alles geverstanden."',
          ne: 'सबै -ieren भर्ब सधैँ -iert बन्छन् र ge- कहिल्यै आउँदैन (studiert, organisiert, reserviert)। "Ich habe alles verstanden" भन्नुहोस्, "Ich habe alles geverstanden" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Ich habe ein Zimmer im Hotel ' }, { text: 'reserviert', tone: 'b' }, { text: '.' }],
            gloss: { en: 'I reserved a room at the hotel.', ne: 'मैले होटेलमा एउटा कोठा रिजर्भ गरेँ।' },
          },
          {
            parts: [{ text: 'Lakshmi hat heute ein Paket aus Nepal ' }, { text: 'bekommen', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Lakshmi received a package from Nepal today.', ne: 'लक्ष्मीले आज नेपालबाट एउटा पार्सल पाइन्।' },
          },
          {
            parts: [{ text: 'Hast du den neuen Text gut ' }, { text: 'verstanden', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Did you understand the new text well?', ne: 'तिमीले नयाँ पाठ राम्रोसँग बुझ्यौ?' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du den Tisch im Restaurant schon ' }, { text: 'reserviert', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Did you already reserve the table at the restaurant?', ne: 'तिमीले रेस्टुरेन्टमा टेबल रिजर्भ गरिसक्यौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Oh nein, ich habe es total ' }, { text: 'vergessen', tone: 'b' }, { text: '! Ich rufe gleich an.' }],
            gloss: { en: 'Oh no, I totally forgot! I will call right away.', ne: 'ओहो, मैले त पूरै बिर्सेँ! म अहिले नै फोन गर्छु।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use sein in Perfekt for A-to-B movement, state changes, plus sein, bleiben, and passieren (Ich bin nach München gefahren).',
        'Tuck -ge- right into the middle of separable verbs (aufgestanden, eingekauft, angerufen).',
        'Skip ge- completely on inseparable prefixes and all -ieren verbs (besucht, verstanden, studiert).',
      ],
      ne: [
        'ठाउँ सर्ने, अवस्था बदलिने र sein, bleiben, passieren मा Perfekt बनाउँदा sein लगाउनुहोस् (Ich bin nach München gefahren)।',
        'छुटिने प्रिफिक्स भएका भर्बमा -ge- लाई ठीक बीचमा राख्नुहोस् (aufgestanden, eingekauft, angerufen)।',
        'नछुटिने प्रिफिक्स र सबै -ieren भर्बमा ge- पटक्कै नथप्नुहोस् (besucht, verstanden, studiert)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'haben or sein in Perfekt?', ne: 'Perfekt मा haben कि sein?' },
        instruction: { en: 'Choose the right helper verb for each past action.', ne: 'हरेक विगतको कामका लागि haben वा sein छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Lakshmi',
          options: ['hat', 'ist'],
          circled: 'ist',
          after: 'nach München gefahren.',
        },
        slashItems: [
          { id: '043-s1', before: 'Wir', options: ['haben', 'sind'], correct: 'sind', after: 'am Sonntag zu Hause geblieben.' },
          { id: '043-s2', before: 'Jonas', options: ['hat', 'ist'], correct: 'hat', after: 'gestern eine Suppe gekocht.' },
          { id: '043-s3', before: 'Das Flugzeug', options: ['hat', 'ist'], correct: 'ist', after: 'pünktlich nach Wien geflogen.' },
          { id: '043-s4', before: 'Ich', options: ['habe', 'bin'], correct: 'bin', after: 'im Zug eingeschlafen.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Tuck -ge- into separable verbs', ne: 'छुटिने भर्बको बीचमा -ge- राख्नुहोस्' },
        instruction: { en: 'Write the one-word Partizip II for each separable verb.', ne: 'हरेक छुटिने भर्बको एउटै शब्दमा Partizip II लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich bin heute früh',
          cue: 'aufstehen',
          answer: 'aufgestanden',
          after: '.',
        },
        transformItems: [
          { id: '043-t1', before: 'Lena hat auf dem Markt', cue: 'einkaufen', accepted: ['eingekauft'], displayAnswer: 'eingekauft', after: '.' },
          { id: '043-t2', before: 'Tobias hat mich abends', cue: 'anrufen', accepted: ['angerufen'], displayAnswer: 'angerufen', after: '.' },
          { id: '043-t3', before: 'Der Bus ist spät', cue: 'ankommen', accepted: ['angekommen'], displayAnswer: 'angekommen', after: '.' },
          { id: '043-t4', before: 'Hannah hat Kuchen', cue: 'mitbringen', accepted: ['mitgebracht'], displayAnswer: 'mitgebracht', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Zero-ge- Partizip II (glued & -ieren)', ne: 'ge- नलाग्ने Partizip II बनाउनुहोस्' },
        instruction: { en: 'Form Partizip II WITHOUT ge- for each verb.', ne: 'ge- नथपी हरेक भर्बको सही Partizip II लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Wir haben unsere Freunde',
          cue: 'besuchen',
          answer: 'besucht',
          after: '.',
        },
        transformItems: [
          { id: '043-t5', before: 'Ich habe die Aufgabe gut', cue: 'verstehen', accepted: ['verstanden'], displayAnswer: 'verstanden', after: '.' },
          { id: '043-t6', before: 'Lakshmi hat in Berlin', cue: 'studieren', accepted: ['studiert'], displayAnswer: 'studiert', after: '.' },
          { id: '043-t7', before: 'Wir haben zwei Zimmer', cue: 'reservieren', accepted: ['reserviert'], displayAnswer: 'reserviert', after: '.' },
          { id: '043-t8', before: 'Ben hat mir eine Geschichte', cue: 'erzählen', accepted: ['erzählt', 'erzaehlt'], displayAnswer: 'erzählt', after: '.' },
        ],
      },
    ],
    yourTurn: {
      id: '043-own',
      cue: {
        en: 'Write one German Perfekt sentence using sein (travel/change) OR a prefix / -ieren verb.',
        ne: 'sein लाग्ने भर्ब वा प्रिफिक्स/-ieren भएको भर्ब प्रयोग गरेर एउटा Perfekt वाक्य लेख्नुहोस्।',
      },
      example: 'Am Samstag bin ich früh aufgestanden und habe meine Freundin besucht.',
      placeholder: {
        en: 'e.g. Gestern bin ich mit dem Zug gefahren ...',
        ne: 'जस्तै: Gestern bin ich mit dem Zug gefahren ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:bin|bist|ist|sind|seid|habe|hast|hat|haben|habt)\\b'],
          ['(?:^|\\s)(?:gefahren|gegangen|geflogen|gekommen|geblieben|gewesen|gelaufen|geschwommen|geworden|gereist|gestorben|gewachsen|gerannt|gesprungen|geschehen|umgezogen|abgefahren|losgefahren|weggefahren|abgeflogen|mitgekommen|eingestiegen|ausgestiegen|eingezogen|ausgezogen|angezogen|zur(?:[uü]|ue)ckgekommen|aufgestanden|eingekauft|angerufen|angekommen|eingeschlafen|aufgewacht|mitgebracht|mitgenommen|mitgemacht|angefangen|aufgeh(?:[oö]|oe)rt|aufgemacht|zugemacht|abgeholt|aufger(?:[aä]|ae)umt|eingeladen|ferngesehen|vorgestellt|kennengelernt|besucht|bezahlt|bestellt|verkauft|verstanden|bekommen|vergessen|verloren|verbracht|gewonnen|erlebt|erreicht|versucht|erz(?:[aä]|ae)hlt|erkl(?:[aä]|ae)rt|begonnen|entschieden|empfohlen|geh(?:[oö]|oe)rt|gefallen|passiert|[a-zäöüß]{2,}iert)(?:[.,!?;:\\s]|$)'],
        ],
        minWords: 4,
        hint: {
          en: 'Pair sein or haben with a movement/change Partizip II (gefahren, geblieben, aufgestanden) or a no-ge- verb (besucht, studiert).',
          ne: 'sein वा haben सँग gefahren, geblieben, aufgestanden, besucht वा studiert जस्तो Partizip II जोडेर लेख्नुहोस्।',
        },
        success: {
          en: 'Flawless Perfekt choice! Helper and prefix both match.',
          ne: 'सहायक भर्ब र प्रिफिक्स दुवै एकदम सही मिल्यो!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 044 — Präteritum im Gespräch: war, hatte, konnte, musste
  // =========================================================================
  {
    id: '044',
    number: 44,
    sectionId: 4,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Präteritum im Gespräch: war, hatte, konnte, musste',
    enTitle: 'Spoken simple past: war, hatte, wurde & past modals',
    neTitle: 'कुराकानीमै चल्ने सरल विगत: war, hatte र Modalverben',
    enSubtitle: 'Use short, natural Präteritum for sein, haben, werden, wissen, and all 6 modal verbs even in casual chat.',
    neSubtitle: 'बोलचालमा पनि sein, haben र Modalverben का छोटा Präteritum रूप (war, hatte, konnte) चलाउनुहोस्।',
    patternPreview: 'Ich war krank. · Wir hatten keine Zeit. · Ich konnte nicht kommen.',
    sourceRef: 'A-Grammatik §1.1.4',
    thumbScene: 'doctor-clinic',
    searchTerms:
      '044 44 a2 präteritum im gespräch: war, hatte, konnte, musste spoken simple past: war, hatte, wurde & past modals कुराकानीमै चल्ने सरल विगत: war, hatte र modalverben use short, natural präteritum for sein, haben, werden, wissen, and all 6 modal verbs even in casual chat. बोलचालमा पनि sein, haben र modalverben का छोटा präteritum रूप (war, hatte, konnte) चलाउनुहोस्। ich war krank. · wir hatten keine zeit. · ich konnte nicht kommen. a-grammatik §1.1.4',
    colorKey: {
      aLabel: {
        en: 'war / hatte / wurde / wusste',
        ne: 'बोलचालका रूप (war / hatte / wurde / wusste)',
      },
      bLabel: {
        en: 'Past modals (konnte, musste, wollte, sollte, durfte, mochte)',
        ne: 'विगतका Modal (konnte, musste, wollte, sollte, durfte, mochte)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'war, hatte, wurde, wusste',
          en: 'Four everyday verbs Germans keep short in simple past',
          ne: 'बोलचालमै छोटा Präteritum चल्ने ४ मुख्य भर्ब',
        },
        explain: {
          en: 'Even in relaxed daily chat, Germans almost always say war (was), hatte (had), wurde (became), and wusste (knew) instead of long Perfekt forms.',
          ne: 'सामान्य गफगाफमा पनि जर्मनहरूले लामो Perfekt नबनाई सीधा war (थिएँ), hatte (थियो), wurde (भयो) र wusste (थाहा थियो) भन्छन्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Gestern ' },
              {
                text: 'war',
                tone: 'a',
                arrow: { en: 'sein -> war', ne: 'sein को विगत' },
                align: 'right',
              },
              { text: ' ich krank und ' },
              {
                text: 'hatte',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'haben -> hatte', ne: 'haben को विगत' },
                align: 'left',
              },
              { text: ' Fieber.' },
            ],
            gloss: {
              en: 'Yesterday I was sick and had a fever.',
              ne: 'हिजो म बिरामी थिएँ र मलाई ज्वरो आएको थियो।',
            },
          },
          {
            parts: [
              { text: 'Plötzlich ' },
              {
                text: 'wurde',
                tone: 'a',
                arrow: { en: 'werden -> wurde', ne: 'werden को विगत' },
                align: 'right',
              },
              { text: ' es dunkel, und ich ' },
              {
                text: 'wusste',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'wissen -> wusste', ne: 'wissen को विगत' },
                align: 'left',
              },
              { text: ' den Weg nicht mehr.' },
            ],
            gloss: {
              en: 'Suddenly it got dark, and I did not know the way anymore.',
              ne: 'अचानक अँध्यारो भयो, र मलाई बाटो नै थाहा भएन।',
            },
          },
        ],
        scene: 'doctor-clinic',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Spot the shortcut: ich = er/sie/es in ALL four!',
            ne: 'सजिलो नियम: चारै भर्बमा ich र er/sie/es एउटै हुन्छन्!',
          },
          headers: [
            { label: { en: 'Person', ne: 'कर्ता' } },
            { label: { en: 'sein', ne: 'sein रूप' }, tone: 'a' },
            { label: { en: 'haben', ne: 'haben रूप' }, tone: 'a' },
            { label: { en: 'werden / wissen', ne: 'werden र wissen' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'ich / er, sie, es' }, { text: 'war', tone: 'a' }, { text: 'hatte', tone: 'a' }, { text: 'wurde / wusste', tone: 'a' }],
            [{ text: 'du' }, { text: 'warst', tone: 'a' }, { text: 'hattest', tone: 'a' }, { text: 'wurdest / wusstest', tone: 'a' }],
            [{ text: 'wir / sie, Sie' }, { text: 'waren', tone: 'a' }, { text: 'hatten', tone: 'a' }, { text: 'wurden / wussten', tone: 'a' }],
            [{ text: 'ihr' }, { text: 'wart', tone: 'a' }, { text: 'hattet', tone: 'a' }, { text: 'wurdet / wusstet', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Notice that wir/sie/Sie always end in -en (waren, hatten, wurden, wussten), and ich and er/sie/es always share the exact same form (no -t on er/sie/es!). Saying "Ich war im Kino" sounds far crisper than "Ich bin im Kino gewesen."',
          ne: 'दैनिक कुराकानीमा "Ich bin im Kino gewesen" भन्नुभन्दा छोटो र मीठो "Ich war im Kino" नै सबैले चलाउँछन्। अनि ich र er/sie/es को रूप सधैँ उस्तै हुन्छ!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Wir ' }, { text: 'hatten', tone: 'a' }, { text: ' am Wochenende leider keine Zeit.' }],
            gloss: { en: 'Unfortunately we had no time on the weekend.', ne: 'विकेन्डमा हाम्रो समय नै भएन।' },
          },
          {
            parts: [{ text: 'Wie ' }, { text: 'war', tone: 'a' }, { text: ' das Konzert gestern Abend?' }],
            gloss: { en: 'How was the concert last night?', ne: 'हिजो बेलुकाको कन्सर्ट कस्तो भयो?' },
          },
          {
            parts: [{ text: 'Lakshmi ' }, { text: 'wusste', tone: 'a' }, { text: ' die Antwort sofort.' }],
            gloss: { en: 'Lakshmi knew the answer right away.', ne: 'लक्ष्मीलाई जवाफ तुरुन्तै थाहा थियो।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo ' }, { text: 'warst', tone: 'a' }, { text: ' du gestern im Kurs?' }],
            gloss: { en: 'Where were you at class yesterday?', ne: 'तिमी हिजो क्लासमा कहाँ थियौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich ' }, { text: 'war', tone: 'a' }, { text: ' beim Arzt, weil ich starke Kopfschmerzen ' }, { text: 'hatte', tone: 'a' }, { text: '.' }],
            gloss: { en: 'I was at the doctor because I had a bad headache.', ne: 'म डाक्टरकहाँ थिएँ, किनभने मेरो टाउको बेस्सरी दुखेको थियो।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Modalverben im Präteritum: Umlaut weg!',
          en: 'Drop the umlauts to put all 6 modals in the past',
          ne: 'Modalverben विगतमा बनाउँदा Umlaut हटाएर -te थप्नुहोस्!',
        },
        explain: {
          en: 'Take off the dots (ö -> o, ü -> u) and add -te endings: konnte, musste, durfte, wollte, sollte, mochte — and ich equals er/sie/es again!',
          ne: 'माथिको दुई थोप्ला (ö -> o, ü -> u) हटाएर -te जोड्नुहोस्: konnte, musste, durfte, wollte, sollte, mochte — यहाँ पनि ich र er/sie/es एउटै हुन्छन्!',
        },
        heroes: [
          {
            parts: [
              { text: 'Tut mir leid, ich ' },
              {
                text: 'konnte',
                tone: 'b',
                arrow: { en: 'können -> konnte', ne: 'können को विगत' },
                align: 'right',
              },
              { text: ' gestern nicht kommen.' },
            ],
            gloss: {
              en: 'Sorry, I could not come yesterday.',
              ne: 'माफ गर है, म हिजो आउन सकिनँ।',
            },
          },
          {
            parts: [
              { text: 'Tobias ' },
              {
                text: 'musste',
                tone: 'b',
                arrow: { en: 'müssen -> musste', ne: 'müssen को विगत' },
                align: 'right',
              },
              { text: ' lange arbeiten und ' },
              {
                text: 'wollte',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'wollen -> wollte', ne: 'wollen को विगत' },
                align: 'left',
              },
              { text: ' früh schlafen.' },
            ],
            gloss: {
              en: 'Tobias had to work late and wanted to sleep early.',
              ne: 'तोबियसले अबेरसम्म काम गर्नुपर्‍यो र छिट्टै सुत्न चाहे।',
            },
          },
        ],
        scene: 'apology-spill',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'All 6 past modals (zero umlauts!)',
            ne: 'सबै ६ वटा विगतका Modalverben (Umlaut बिना!)',
          },
          headers: [
            { label: { en: 'Modal', ne: 'Modal भर्ब' } },
            { label: { en: 'ich / er, sie, es', ne: 'ich / er, sie, es मा' }, tone: 'b' },
            { label: { en: 'du', ne: 'du को रूप' } },
            { label: { en: 'wir / sie, Sie', ne: 'wir / sie, Sie मा' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'können' }, { text: 'konnte', tone: 'b' }, { text: 'konntest' }, { text: 'konnten', tone: 'b' }],
            [{ text: 'müssen' }, { text: 'musste', tone: 'b' }, { text: 'musstest' }, { text: 'mussten', tone: 'b' }],
            [{ text: 'dürfen' }, { text: 'durfte', tone: 'b' }, { text: 'durftest' }, { text: 'durften', tone: 'b' }],
            [{ text: 'wollen / sollen' }, { text: 'wollte / sollte', tone: 'b' }, { text: 'wolltest / solltest' }, { text: 'wollten / sollten', tone: 'b' }],
            [{ text: 'mögen' }, { text: 'mochte', tone: 'b' }, { text: 'mochtest' }, { text: 'mochten', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Huge relief for learners: dropping umlauts turns every modal into plain past tense (konnte, musste, durfte, mochte), because umlauts (könnte, müsste) mean "could/would" (Konjunktiv II)! Say "Ich musste lernen", not "Ich müsste lernen" for yesterday.',
          ne: 'सिक्नेहरूका लागि एकदम सजिलो कुरा: Umlaut हटाउनेबित्तिकै Modal विगत बन्छ (können -> konnte, müssen -> musste, dürfen -> durfte)! Umlaut सहितको könnte/müsste को अर्थ अर्कै ("हुन्थ्यो होला") हुन्छ। हिजोको कुरामा "Ich musste lernen" भन्नुहोस्, "Ich müsste lernen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Als Kind ' }, { text: 'mochte', tone: 'b' }, { text: ' ich keinen Spinat.' }],
            gloss: { en: 'As a child I did not like spinach.', ne: 'सानो छँदा मलाई पालुङ्गोको साग मन पर्दैनथ्यो।' },
          },
          {
            parts: [{ text: 'Wir ' }, { text: 'durften', tone: 'b' }, { text: ' im Museum keine Fotos machen.' }],
            gloss: { en: 'We were not allowed to take photos in the museum.', ne: 'हामीलाई म्युजियममा फोटो खिच्न अनुमति थिएन।' },
          },
          {
            parts: [{ text: 'Ich ' }, { text: 'sollte', tone: 'b' }, { text: ' gestern meine Oma anrufen.' }],
            gloss: { en: 'I was supposed to call my grandma yesterday.', ne: 'मैले हिजो हजुरआमालाई फोन गर्नुपर्ने थियो।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Warum ' }, { text: 'wolltest', tone: 'b' }, { text: ' du unser Treffen absagen?' }],
            gloss: { en: 'Why did you want to cancel our meetup?', ne: 'तिमीले हाम्रो भेट किन रद्द गर्न खोजेका थियौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich ' }, { text: 'musste', tone: 'b' }, { text: ' für die Prüfung lernen, aber jetzt habe ich Zeit!' }],
            gloss: { en: 'I had to study for the exam, but now I have time!', ne: 'मैले परीक्षाका लागि पढ्नुपरेको थियो, तर अब समय छ!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Modal-Klammer in der Vergangenheit',
          en: 'Keep the past modal in Slot 2 and the plain verb at the end',
          ne: 'विगतमा पनि Modal फ्रेम उस्तै: Modal ठाउँ २ मा, मूल भर्ब अन्त्यमा',
        },
        explain: {
          en: 'Even in the past tense, a modal verb holds Slot 2 and sends the second verb to the very end in its plain -en base form — never Partizip II.',
          ne: 'विगतमा पनि Modal भर्ब दोस्रो ठाउँमा बस्छ र अर्को मुख्य भर्ब सधैँ वाक्यको अन्त्यमा मूल (-en) रूपमै जान्छ — Partizip II बन्दैन।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi ' },
              {
                text: 'konnte',
                tone: 'b',
                arrow: { en: 'past modal slot 2', ne: 'विगत Modal ठाउँ २' },
                align: 'right',
              },
              { text: ' gestern leider nicht ' },
              {
                text: 'mitkommen',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'plain -en at end!', ne: 'अन्त्यमा मूल रूप!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Unfortunately Lakshmi could not come along yesterday.',
              ne: 'लक्ष्मी हिजो सँगै आउन सकिनन्।',
            },
          },
          {
            parts: [
              { text: 'Früher ' },
              {
                text: 'durfte',
                tone: 'b',
                arrow: { en: 'slot 2', ne: 'दोस्रो ठाउँ' },
                align: 'right',
              },
              { text: ' man im Zug ' },
              {
                text: 'rauchen',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'infinitive at end', ne: 'मूल भर्ब अन्त्यमा' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'In the past you were allowed to smoke on the train.',
              ne: 'पहिले ट्रेनमा चुरोट पिउन पाइन्थ्यो।',
            },
          },
        ],
        scene: 'phone-call',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Same modal bracket in the past!',
            ne: 'विगतमा पनि उही Modal फ्रेम!',
          },
          headers: [
            { label: { en: 'Slot 1', ne: 'ठाउँ १' } },
            { label: { en: 'Slot 2 (Past modal)', ne: 'ठाउँ २ (विगत Modal)' }, tone: 'b' },
            { label: { en: 'Middle', ne: 'बीचको भाग' } },
            { label: { en: 'End (Infinitive)', ne: 'अन्त्य (मूल रूप)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Ich' }, { text: 'wollte', tone: 'b' }, { text: 'gestern einen Film' }, { text: 'sehen.', tone: 'b' }],
            [{ text: 'Gestern' }, { text: 'musste', tone: 'b' }, { text: 'ich bis 20 Uhr' }, { text: 'arbeiten.', tone: 'b' }],
            [{ text: 'Wir' }, { text: 'konnten', tone: 'b' }, { text: 'den Zug nicht' }, { text: 'erreichen.', tone: 'b' }],
            [{ text: '—' }, { text: 'Durftest', tone: 'b' }, { text: 'du als Kind lange' }, { text: 'aufbleiben?', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Because the modal already shows the past tense (konnte, musste, wollte), leave the end verb in its plain base form! Say "Ich konnte nicht schlafen", not "Ich konnte nicht geschlafen."',
          ne: 'Modal भर्ब (konnte, musste, wollte) आफैँले विगत जनाइसक्यो, त्यसैले अन्त्यको भर्बलाई ge- नबनाई मूल रूपमै राख्नुहोस्! "Ich konnte nicht schlafen" भन्नुहोस्, "Ich konnte nicht geschlafen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Jonas ' }, { text: 'wollte', tone: 'b' }, { text: ' dir eigentlich eine Nachricht ' }, { text: 'schreiben', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Jonas actually wanted to write you a message.', ne: 'जोनस तिमीलाई म्यासेज लेख्न चाहन्थे।' },
          },
          {
            parts: [{ text: 'Am Montag ' }, { text: 'mussten', tone: 'b' }, { text: ' wir eine Stunde auf den Bus ' }, { text: 'warten', tone: 'b' }, { text: '.' }],
            gloss: { en: 'On Monday we had to wait an hour for the bus.', ne: 'सोमबार हामीले बसका लागि एक घण्टा कुर्नुपर्‍यो।' },
          },
          {
            parts: [{ text: 'Ich ' }, { text: 'konnte', tone: 'b' }, { text: ' die Aufgabe allein ' }, { text: 'lösen', tone: 'b' }, { text: '.' }],
            gloss: { en: 'I could solve the exercise on my own.', ne: 'मैले यो प्रश्न एक्लै हल गर्न सकेँ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Warum ' }, { text: 'konntest', tone: 'b' }, { text: ' du vorhin nicht ans Telefon ' }, { text: 'gehen', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Why could you not answer the phone earlier?', ne: 'तिमीले अघि किन फोन उठाउन सकेनौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Sorry! Ich ' }, { text: 'war', tone: 'a' }, { text: ' in der U-Bahn und ' }, { text: 'hatte', tone: 'a' }, { text: ' kein Netz.' }],
            gloss: { en: 'Sorry! I was in the subway and had no signal.', ne: 'सरी है! म मेट्रोभित्र थिएँ र नेटवर्क थिएन।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use short Präteritum forms war, hatte, wurde, and wusste even in casual spoken German (Ich war krank und hatte Fieber).',
        'Drop all umlauts to form past modals, with ich matching er/sie/es (konnte, musste, durfte, wollte, sollte, mochte).',
        'Keep the past modal in Slot 2 and the second verb in its plain base form at the end (Ich konnte gestern nicht kommen).',
      ],
      ne: [
        'बोलचालमै पनि sein, haben, werden र wissen का छोटा Präteritum रूप चलाउनुहोस् (Ich war krank und hatte Fieber)।',
        'सबै Modalverben मा Umlaut हटाएर विगत बनाउनुहोस्, जहाँ ich र er/sie/es एउटै हुन्छन् (konnte, musste, durfte, wollte, sollte, mochte)।',
        'विगतको Modal दोस्रो ठाउँमा र दोस्रो भर्ब मूल रूपमा अन्त्यमा राख्नुहोस् (Ich konnte gestern nicht kommen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose the right form of war, hatte, wurde, wusste', ne: 'war, hatte, wurde, wusste को सही रूप छान्नुहोस्' },
        instruction: { en: 'Tap the form that matches the subject.', ne: 'कर्ताअनुसार मिल्ने रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Gestern',
          options: ['war', 'waren'],
          circled: 'war',
          after: 'ich den ganzen Tag müde.',
        },
        slashItems: [
          { id: '044-s1', before: 'Wir', options: ['hatte', 'hatten'], correct: 'hatten', after: 'letzte Woche Urlaub.' },
          { id: '044-s2', before: 'Wo', options: ['war', 'warst'], correct: 'warst', after: 'du gestern Abend?' },
          { id: '044-s3', before: 'Plötzlich', options: ['wurde', 'wurden'], correct: 'wurde', after: 'es sehr dunkel.' },
          { id: '044-s4', before: 'Lakshmi', options: ['wusste', 'wussten'], correct: 'wusste', after: 'den Weg zum Bahnhof.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Put the modal verb into Präteritum', ne: 'Modal भर्बलाई Präteritum बनाउनुहोस्' },
        instruction: { en: 'Write the matching past modal (remember: no umlauts!).', ne: 'मिल्ने विगतको Modal लेख्नुहोस् (याद राख्नुहोस्: Umlaut हुँदैन!)।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich',
          cue: 'können',
          answer: 'konnte',
          after: 'gestern nicht kommen.',
        },
        transformItems: [
          { id: '044-t1', before: 'Wir', cue: 'müssen', accepted: ['mussten'], displayAnswer: 'mussten', after: 'lange warten.' },
          { id: '044-t2', before: 'Jonas', cue: 'wollen', accepted: ['wollte'], displayAnswer: 'wollte', after: 'ein neues Fahrrad kaufen.' },
          { id: '044-t3', before: 'Als Kind', cue: 'du / dürfen', accepted: ['durftest du'], displayAnswer: 'durftest du', after: 'nicht allein fahren.' },
          { id: '044-t4', before: 'Hannah', cue: 'mögen', accepted: ['mochte'], displayAnswer: 'mochte', after: 'früher keinen Kaffee.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Check the past modal bracket!', ne: 'विगत Modal को फ्रेम जाँच्नुहोस्!' },
        instruction: { en: 'Tap the grammatically clean German choice.', ne: 'व्याकरणअनुसार शुद्ध रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich konnte gestern nicht',
          options: ['kommen', 'gekommen'],
          circled: 'kommen',
          after: '.',
        },
        slashItems: [
          { id: '044-s5', before: 'Tobias', options: ['musste', 'müsste'], correct: 'musste', after: 'gestern bis 21 Uhr arbeiten.' },
          { id: '044-s6', before: 'Wir wollten am Sonntag früh', options: ['aufstehen', 'aufgestanden'], correct: 'aufstehen', after: '.' },
          { id: '044-s7', before: 'Am Samstag', options: ['war', 'waren'], correct: 'waren', after: 'wir alle am See.' },
          { id: '044-s8', before: 'Ich', options: ['konnte', 'könnte'], correct: 'konnte', after: 'letzte Nacht super schlafen.' },
        ],
      },
    ],
    yourTurn: {
      id: '044-own',
      cue: {
        en: 'Write a short past excuse or memory using war, hatte, konnte, musste, or wollte.',
        ne: 'war, hatte, konnte, musste वा wollte प्रयोग गरेर विगतको एउटा छोटो कारण वा सम्झना लेख्नुहोस्।',
      },
      example: 'Gestern war ich sehr müde und konnte leider nicht zum Kurs kommen.',
      placeholder: {
        en: 'e.g. Gestern hatte ich keine Zeit und musste ...',
        ne: 'जस्तै: Gestern hatte ich keine Zeit und musste ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:war|warst|waren|wart|hatte|hattest|hatten|hattet|wurde|wurdest|wurden|wurdet|wusste|wusstest|wussten|wusstet|konnte|konntest|konnten|konntet|musste|musstest|mussten|musstet|wollte|wolltest|wollten|wolltet|sollte|solltest|sollten|solltet|durfte|durftest|durften|durftet|mochte|mochtest|mochten|mochtet)\\b'],
          ['\\b(?:ich|du|er|sie|es|wir|ihr|man|alle|viele|der|die|das|ein|eine|kein|keine|mein|meine|nicht|sehr|lange|viel|schnell|leider|gut|schlecht|krank|m(?:[uü]|ue)de|gestern|vorhin|heute|abends|morgens|fr(?:[uü]|ue)her|am|im|letzte|letzten|als|lakshmi|jonas|lena|tobias|hannah)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Use war, hatte, konnte, musste, wollte, or durfte in a full sentence about the past.',
          ne: 'विगतको कुरा बताउन war, hatte, konnte, musste, wollte वा durfte राखेर पूरा वाक्य लेख्नुहोस्।',
        },
        success: {
          en: 'Super natural spoken Präteritum! Just like real German chat.',
          ne: 'एकदम स्वाभाविक बोलचालको Präteritum! ठ्याक्कै असली जर्मन गफजस्तै सुनियो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 045 — Präteritum in Texten: regelmäßige & unregelmäßige Verben
  // =========================================================================
  {
    id: '045',
    number: 45,
    sectionId: 4,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Präteritum in Texten: regelmäßige & unregelmäßige Verben',
    enTitle: 'Story & news past: regular -te vs. irregular stem changes',
    neTitle: 'कथा र समाचारको विगत: -te र रूप बदलिने भर्ब',
    enSubtitle: 'Read and write stories, emails, and news reports using regular -te endings and common irregular stems.',
    neSubtitle: 'कथा, रिपोर्ट र समाचारमा आउने सामान्य (-te) र रूप बदलिने (ging, kam, gab) विगत रूप सिक्नुहोस्।',
    patternPreview: 'Sie arbeitete lange. · Er ging nach Hause und schrieb eine Mail. · brach ein',
    sourceRef: 'A-Grammatik §1.1.4, B-Grammatik §1.1.4',
    thumbScene: 'texting-email',
    searchTerms:
      '045 45 a2 präteritum in texten: regelmäßige & unregelmäßige verben story & news past: regular -te vs. irregular stem changes कथा र समाचारको विगत: -te र रूप बदलिने भर्ब read and write stories, emails, and news reports using regular -te endings and common irregular stems. कथा, रिपोर्ट र समाचारमा आउने सामान्य (-te) र रूप बदलिने (ging, kam, gab) विगत रूप सिक्नुहोस्। sie arbeitete lange. · er ging nach hause und schrieb eine mail. · brach ein a-grammatik §1.1.4, b-grammatik §1.1.4',
    colorKey: {
      aLabel: {
        en: 'Regular Präteritum (-te, -test, -te, -ten)',
        ne: 'सामान्य Präteritum (-te, -test, -te, -ten)',
      },
      bLabel: {
        en: 'Irregular stems (ging, kam, sah, gab)',
        ne: 'रूप बदलिने भर्ब (ging, kam, sah, gab)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Regelmäßige Verben: Stamm + -(e)te',
          en: 'Regular written past: stem + -te, -test, -te, -ten',
          ne: 'सामान्य भर्बको कथा/समाचार विगत: मूल रूप + -(e)te',
        },
        explain: {
          en: 'In books, articles, and formal reports, regular verbs form the past by adding -te, -test, -te, -ten, -tet, -ten (or -ete after -t/-d stems).',
          ne: 'कथा, लेख र समाचारमा सामान्य भर्बको विगत बनाउन -te, -test, -te, -ten, -tet, -ten (-t/-d पछि -ete) थपिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Sie ' },
              {
                text: 'arbeitete',
                tone: 'a',
                arrow: { en: '-t stem -> -ete', ne: '-t पछि -ete' },
                align: 'right',
              },
              { text: ' lange im Büro und ' },
              {
                text: 'kaufte',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'stem + -te', ne: 'मूल रूप + -te' },
                align: 'left',
              },
              { text: ' abends Brot.' },
            ],
            gloss: {
              en: 'She worked late at the office and bought bread in the evening.',
              ne: 'उनले अफिसमा अबेरसम्म काम गरिन् र बेलुका पाउरोटी किनिन्।',
            },
          },
          {
            parts: [
              { text: 'Die Gäste ' },
              {
                text: 'lachten',
                tone: 'a',
                arrow: { en: 'plural -> -ten', ne: 'प्लुरल -> -ten' },
                align: 'right',
              },
              { text: ' und ' },
              {
                text: 'tanzten',
                tone: 'a',
                pos: 'top',
                arrow: { en: 'story past', ne: 'कथाको विगत' },
                align: 'left',
              },
              { text: ' bis Mitternacht.' },
            ],
            gloss: {
              en: 'The guests laughed and danced until midnight.',
              ne: 'पाहुनाहरू मध्यरातसम्म हाँसे र नाचे।',
            },
          },
        ],
        scene: 'texting-email',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Regular Präteritum endings (ich = er/sie/es!)',
            ne: 'सामान्य Präteritum अन्त्य (ich = er/sie/es!)',
          },
          headers: [
            { label: { en: 'Person', ne: 'कर्ता' } },
            { label: { en: 'Ending', ne: 'अन्त्य' }, tone: 'a' },
            { label: { en: 'machen', ne: 'machen को रूप' }, tone: 'a' },
            { label: { en: 'arbeiten (-t/-d)', ne: 'arbeiten (-t/-d पछि)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'ich / er, sie, es' }, { text: '-te / -ete', tone: 'a' }, { text: 'machte', tone: 'a' }, { text: 'arbeitete', tone: 'a' }],
            [{ text: 'du' }, { text: '-test / -etest', tone: 'a' }, { text: 'machtest', tone: 'a' }, { text: 'arbeitetest', tone: 'a' }],
            [{ text: 'wir / sie, Sie' }, { text: '-ten / -eten', tone: 'a' }, { text: 'machten', tone: 'a' }, { text: 'arbeiteten', tone: 'a' }],
            [{ text: 'ihr' }, { text: '-tet / -etet', tone: 'a' }, { text: 'machtet', tone: 'a' }, { text: 'arbeitetet', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Good news: Don\'t stress about speaking with two past systems — use Perfekt in conversation (Sie hat gearbeitet), and recognize/write Präteritum (Sie arbeitete) in books, news, and formal reports!',
          ne: 'कुराकानीमा दुईवटा विगत सिक्ने तनाव नलिनुहोस्: बोलचालमा Perfekt (Sie hat gearbeitet) नै चलाउनुहोस्, र किताब, समाचार र औपचारिक रिपोर्ट पढ्दा-लेख्दा Präteritum (Sie arbeitete) चिन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Die Ministerin ' }, { text: 'besuchte', tone: 'a' }, { text: ' gestern eine Schule in Berlin.' }],
            gloss: { en: 'Yesterday the minister visited a school in Berlin.', ne: 'मन्त्रीले हिजो बर्लिनको एउटा स्कुल भ्रमण गरिन्।' },
          },
          {
            parts: [{ text: 'Viele Menschen ' }, { text: 'warteten', tone: 'a' }, { text: ' gespannt vor dem Theater.' }],
            gloss: { en: 'Many people waited excitedly in front of the theater.', ne: 'धेरै मान्छे थियटरअगाडि उत्सुकतासाथ कुरिरहेका थिए।' },
          },
          {
            parts: [{ text: 'Lakshmi ' }, { text: 'wohnte', tone: 'a' }, { text: ' früher zwei Jahre in Leipzig.' }],
            gloss: { en: 'Lakshmi previously lived in Leipzig for two years.', ne: 'लक्ष्मी पहिले दुई वर्ष लाइपजिगमा बसिन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was steht heute in der Zeitung?' }],
            gloss: { en: 'What is in the newspaper today?', ne: 'आज पत्रिकामा के समाचार छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Der Bürgermeister ' }, { text: 'eröffnete', tone: 'a' }, { text: ' die neue Bibliothek und ' }, { text: 'dankte', tone: 'a' }, { text: ' allen Helfern.' }],
            gloss: { en: 'The mayor opened the new library and thanked all volunteers.', ne: 'मेयरले नयाँ लाइब्रेरी उद्घाटन गरे र सबै स्वयंसेवकलाई धन्यवाद दिए।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Unregelmäßige Verben: Vokalwechsel, keine Endung',
          en: 'Irregular stems change their vowel & take NO ending on ich/er/sie/es',
          ne: 'रूप बदलिने भर्ब: बीचको अक्षर बदलिन्छ, ich/er/sie/es मा अन्त्य हुँदैन',
        },
        explain: {
          en: 'Strong irregular verbs shift their stem vowel and add ZERO ending for ich and er/sie/es (ging, kam, sah, gab, schrieb, fuhr, aß).',
          ne: 'अनियमित भर्बमा बीचको स्वर बदलिन्छ र ich अनि er/sie/es मा कुनै अन्त्य थपिँदैन (ging, kam, sah, gab, schrieb, fuhr, aß)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Er ' },
              {
                text: 'ging',
                tone: 'b',
                arrow: { en: 'gehen -> ging', ne: 'gehen को विगत' },
                align: 'right',
              },
              { text: ' nach Hause und ' },
              {
                text: 'schrieb',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'schreiben -> schrieb', ne: 'schreiben को विगत' },
                align: 'left',
              },
              { text: ' eine Mail.' },
            ],
            gloss: {
              en: 'He went home and wrote an email.',
              ne: 'उनी घर गए र एउटा इमेल लेखे।',
            },
          },
          {
            parts: [
              { text: 'Am Morgen ' },
              {
                text: 'kam',
                tone: 'b',
                arrow: { en: 'kommen -> kam', ne: 'kommen को विगत' },
                align: 'right',
              },
              { text: ' er ins Café, und wir ' },
              {
                text: 'sahen',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'wir -> + -en', ne: 'wir मा -en' },
                align: 'left',
              },
              { text: ' ihn sofort.' },
            ],
            gloss: {
              en: 'In the morning he came into the café, and we saw him right away.',
              ne: 'बिहान उनी क्याफेमा आए, र हामीले उनलाई तुरुन्तै देख्यौं।',
            },
          },
        ],
        scene: 'evening-night',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'High-frequency irregular Präteritum stems',
            ne: 'धेरै आउने अनियमित Präteritum रूपहरू',
          },
          headers: [
            { label: { en: 'Infinitive', ne: 'मूल भर्ब' } },
            { label: { en: 'ich / er, sie, es', ne: 'ich / er, sie, es मा' }, tone: 'b' },
            { label: { en: 'wir / sie, Sie', ne: 'wir / sie, Sie मा' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'gehen · kommen' }, { text: 'ging · kam', tone: 'b' }, { text: 'gingen · kamen', tone: 'b' }],
            [{ text: 'sehen · geben · essen' }, { text: 'sah · gab · aß', tone: 'b' }, { text: 'sahen · gaben · aßen', tone: 'b' }],
            [{ text: 'schreiben · bleiben' }, { text: 'schrieb · blieb', tone: 'b' }, { text: 'schrieben · blieben', tone: 'b' }],
            [{ text: 'fahren · schlafen' }, { text: 'fuhr · schlief', tone: 'b' }, { text: 'fuhren · schliefen', tone: 'b' }],
            [{ text: 'bringen · denken (mixed!)' }, { text: 'brachte · dachte', tone: 'b' }, { text: 'brachten · dachten', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Irregular stems NEVER add -te on ich/er/sie/es! Only the small mixed group (brachte, dachte, kannte, rannte) mixes a vowel shift with -te. Say "Er ging nach Hause", not "Er gingte nach Hause."',
          ne: 'अनियमित भर्बमा ich र er/sie/es सँग कहिल्यै -te थपिँदैन! खाली थोरै मिश्रित भर्ब (brachte, dachte, kannte) मा मात्र स्वर पनि बदलिन्छ र -te पनि आउँछ। "Er ging nach Hause" भन्नुहोस्, "Er gingte nach Hause" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Der Minister ' }, { text: 'gab', tone: 'b' }, { text: ' am Abend ein kurzes Interview.' }],
            gloss: { en: 'In the evening the minister gave a short interview.', ne: 'मन्त्रीले बेलुका एउटा छोटो इन्टरभ्यू दिए।' },
          },
          {
            parts: [{ text: 'Wir ' }, { text: 'blieben', tone: 'b' }, { text: ' drei Tage am See und ' }, { text: 'lasen', tone: 'b' }, { text: ' viel.' }],
            gloss: { en: 'We stayed three days by the lake and read a lot.', ne: 'हामी तीन दिन तालछेउ बस्यौं र धेरै पढ्यौं।' },
          },
          {
            parts: [{ text: 'Sie ' }, { text: 'dachte', tone: 'b' }, { text: ' lange nach und ' }, { text: 'fand', tone: 'b' }, { text: ' eine Lösung.' }],
            gloss: { en: 'She thought for a long time and found a solution.', ne: 'उनले धेरैबेर सोचिन् र एउटा उपाय निकालिन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie endet der Roman eigentlich?' }],
            gloss: { en: 'How does the novel actually end?', ne: 'उपन्यास कसरी टुङ्गिन्छ र?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Am Ende ' }, { text: 'fuhr', tone: 'b' }, { text: ' sie ans Meer und ' }, { text: 'schrieb', tone: 'b' }, { text: ' ihr eigenes Buch.' }],
            gloss: { en: 'In the end she drove to the sea and wrote her own book.', ne: 'अन्त्यमा उनी समुद्रकिनार गइन् र आफ्नै किताब लेखिन्।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Trennbare Verben im Präteritum',
          en: 'Separable verbs still split cleanly in Präteritum!',
          ne: 'छुटिने भर्ब Präteritum मा पनि दुई टुक्रा भएर अन्त्यमा जान्छन्!',
        },
        explain: {
          en: 'Just like in the present tense, a split verb puts its Präteritum form in Slot 2 and kicks the prefix all the way to the end.',
          ne: 'वर्तमान कालमा जस्तै Präteritum मा पनि छुटिने भर्बको विगत रूप दोस्रो ठाउँमा बस्छ र प्रिफिक्स वाक्यको अन्त्यमा पुग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Zug ' },
              {
                text: 'fuhr',
                tone: 'b',
                arrow: { en: 'past verb slot 2', ne: 'विगत भर्ब ठाउँ २' },
                align: 'right',
              },
              { text: ' pünktlich um acht Uhr ' },
              {
                text: 'ab',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'prefix at end!', ne: 'प्रिफिक्स अन्त्यमा!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The train departed on time at eight o\'clock.',
              ne: 'ट्रेन ठीक आठ बजे छुट्यो।',
            },
          },
          {
            parts: [
              { text: 'In der Nacht ' },
              {
                text: 'brach',
                tone: 'b',
                arrow: { en: 'brechen -> brach', ne: 'brechen को विगत' },
                align: 'right',
              },
              { text: ' ein Dieb ins Museum ' },
              {
                text: 'ein',
                tone: 'b',
                pos: 'top',
                arrow: { en: 'einbrechen splits!', ne: 'ein अन्त्यमा!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'During the night a thief broke into the museum.',
              ne: 'राति एक जना चोर म्युजियममा पस्यो।',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Separable verbs stay split in Präteritum',
            ne: 'Präteritum मा छुटिने भर्बको फ्रेम',
          },
          headers: [
            { label: { en: 'Separable verb', ne: 'छुटिने भर्ब' } },
            { label: { en: 'Präteritum sentence', ne: 'Präteritum वाक्य' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'abfahren' }, { text: 'Der Zug fuhr pünktlich ab.', tone: 'b' }],
            [{ text: 'ankommen' }, { text: 'Das Flugzeug kam um 10 Uhr an.', tone: 'b' }],
            [{ text: 'einkaufen' }, { text: 'Lena kaufte auf dem Markt ein.', tone: 'a' }],
            [{ text: 'aufmachen' }, { text: 'Er machte schnell das Fenster auf.', tone: 'a' }],
            [{ text: 'einbrechen' }, { text: 'Ein Dieb brach nachts ins Museum ein.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Don\'t glue the prefix back on in a normal sentence! In Präteritum it splits just like in Präsens. Say "Der Zug kam pünktlich an", not "Der Zug ankam pünktlich."',
          ne: 'मुख्य वाक्यमा प्रिफिक्सलाई अगाडि नटाँस्नुहोस् — Präteritum मा पनि प्रिफिक्स सधैँ वाक्यको अन्त्यमै जान्छ! "Der Zug kam pünktlich an" भन्नुहोस्, "Der Zug ankam pünktlich" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Die Sonne ' }, { text: 'ging', tone: 'b' }, { text: ' langsam hinter den Bergen ' }, { text: 'unter', tone: 'b' }, { text: '.' }],
            gloss: { en: 'The sun slowly went down behind the mountains.', ne: 'घाम बिस्तारै पहाडपछाडि अस्तायो।' },
          },
          {
            parts: [{ text: 'Der Kurs ' }, { text: 'fing', tone: 'b' }, { text: ' letzten Montag ' }, { text: 'an', tone: 'b' }, { text: '.' }],
            gloss: { en: 'The course started last Monday.', ne: 'कोर्स अघिल्लो सोमबार सुरु भयो।' },
          },
          {
            parts: [{ text: 'Sie ' }, { text: 'machte', tone: 'a' }, { text: ' die Tür ' }, { text: 'auf', tone: 'a' }, { text: ' und ' }, { text: 'lächelte', tone: 'a' }, { text: '.' }],
            gloss: { en: 'She opened the door and smiled.', ne: 'उनले ढोका खोलिन् र मुस्कुराइन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was stand in der Lokalzeitung über das Museum?' }],
            gloss: { en: 'What was in the local newspaper about the museum?', ne: 'स्थानीय पत्रिकामा म्युजियमबारे के लेखेको थियो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ein Dieb ' }, { text: 'brach', tone: 'b' }, { text: ' nachts ' }, { text: 'ein', tone: 'b' }, { text: ', aber der Alarm ' }, { text: 'ging', tone: 'b' }, { text: ' sofort ' }, { text: 'los', tone: 'b' }, { text: '.' }],
            gloss: { en: 'A thief broke in at night, but the alarm went off right away.', ne: 'राति चोर पस्यो, तर अलार्म तुरुन्तै बज्यो।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Form regular written Präteritum with -te, -test, -te, -ten, adding -e- after -t or -d stems (Sie arbeitete und kaufte Brot).',
        'Irregular Präteritum verbs change their middle vowel and take no ending on ich and er/sie/es (Er ging, kam, sah, gab, schrieb).',
        'Keep separable verbs split in Präteritum with the prefix at the end (Der Zug fuhr pünktlich ab).',
      ],
      ne: [
        'सामान्य भर्बको लिखित Präteritum मा -te, -test, -te, -ten थप्नुहोस् र -t/-d पछि -ete लगाउनुहोस् (Sie arbeitete und kaufte Brot)।',
        'अनियमित Präteritum मा बीचको स्वर बदलिन्छ र ich अनि er/sie/es मा अन्त्य थपिँदैन (Er ging, kam, sah, gab, schrieb)।',
        'Präteritum मा पनि छुटिने भर्बको प्रिफिक्स वाक्यको अन्त्यमै राख्नुहोस् (Der Zug fuhr pünktlich ab)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Regular -te or irregular stem?', ne: 'सामान्य -te कि रूप बदलिने भर्ब?' },
        instruction: { en: 'Tap the correct Präteritum form for each story sentence.', ne: 'हरेक कथा वा समाचारको वाक्यमा सही Präteritum रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Er',
          options: ['ging', 'gingte'],
          circled: 'ging',
          after: 'langsam nach Hause.',
        },
        slashItems: [
          { id: '045-s1', before: 'Lakshmi', options: ['arbeitete', 'arbeitte'], correct: 'arbeitete', after: 'bis spät in die Nacht.' },
          { id: '045-s2', before: 'Jonas', options: ['schrieb', 'schreibte'], correct: 'schrieb', after: 'einen kurzen Bericht.' },
          { id: '045-s3', before: 'Die Gäste', options: ['lachten', 'lachte'], correct: 'lachten', after: 'über die Geschichte.' },
          { id: '045-s4', before: 'Der Minister', options: ['gab', 'gebte'], correct: 'gab', after: 'ein langes Interview.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Write the Präteritum form', ne: 'सही Präteritum रूप लेख्नुहोस्' },
        instruction: { en: 'Change each verb into Präteritum matching the subject.', ne: 'कर्ताअनुसार हरेक भर्बलाई Präteritum मा बदल्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Lena',
          cue: 'kaufen',
          answer: 'kaufte',
          after: 'ein Ticket.',
        },
        transformItems: [
          { id: '045-t1', before: 'Lakshmi', cue: 'wohnen', accepted: ['wohnte'], displayAnswer: 'wohnte', after: 'früher in Bonn.' },
          { id: '045-t2', before: 'Am Abend', cue: 'kommen', accepted: ['kam'], displayAnswer: 'kam', after: 'Tobias vorbei.' },
          { id: '045-t3', before: 'Wir', cue: 'fahren', accepted: ['fuhren'], displayAnswer: 'fuhren', after: 'mit dem Nachtzug.' },
          { id: '045-t4', before: 'Ich', cue: 'sehen', accepted: ['sah'], displayAnswer: 'sah', after: 'die schneebedeckten Berge.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Split separable verbs in Präteritum', ne: 'Präteritum मा छुटिने भर्ब मिलाउनुहोस्' },
        instruction: { en: 'Put the Präteritum verb first and kick the prefix to the very end!', ne: 'विगत भर्ब अगाडि र छुटिने प्रिफिक्स अन्त्यमा राखेर लेख्नुहोस्!' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Der Zug',
          cue: 'abfahren / pünktlich',
          answer: 'fuhr pünktlich ab',
          after: '.',
        },
        transformItems: [
          { id: '045-t5', before: 'Lena', cue: 'einkaufen / auf dem Markt', accepted: ['kaufte auf dem Markt ein'], displayAnswer: 'kaufte auf dem Markt ein', after: '.' },
          { id: '045-t6', before: 'Der Gast', cue: 'ankommen / spät', accepted: ['kam spät an', 'kam spaet an'], displayAnswer: 'kam spät an', after: '.' },
          { id: '045-t7', before: 'Er', cue: 'aufmachen / das Fenster', accepted: ['machte das Fenster auf'], displayAnswer: 'machte das Fenster auf', after: '.' },
          { id: '045-t8', before: 'Ein Dieb', cue: 'einbrechen / nachts', accepted: ['brach nachts ein'], displayAnswer: 'brach nachts ein', after: '.' },
        ],
      },
    ],
    yourTurn: {
      id: '045-own',
      cue: {
        en: 'Write one short story or news sentence in Präteritum (regular -te or irregular ging, kam, sah, gab, schrieb, fuhr).',
        ne: 'सामान्य -te वा अनियमित (ging, kam, sah, gab, schrieb, fuhr) Präteritum प्रयोग गरी कथा वा समाचारको एउटा वाक्य लेख्नुहोस्।',
      },
      example: 'Am Abend ging Jonas nach Hause und schrieb eine kurze Nachricht.',
      placeholder: {
        en: 'e.g. Gestern fuhr der Zug pünktlich ab ...',
        ne: 'जस्तै: Gestern fuhr der Zug pünktlich ab ...',
      },
      checkRule: {
        groups: [
          ['(?:^|\\s)(?:(?:machte|kaufte|arbeitete|wohnte|lernte|spielte|wartete|lachte|besuchte|tanzte|kochte|h(?:[oö]|oe)rte|sagte|fragte|zeigte|dankte|suchte|lebte|liebte|reiste|(?:[oö]|oe)ffnete|er(?:[oö]|oe)ffnete|l(?:[aä]|ae)chelte|erz(?:[aä]|ae)hlte|erkl(?:[aä]|ae)rte|erlebte|erreichte|versuchte|endete|startete|klingelte|regnete|schneite|bezahlte|bestellte|studierte|telefonierte|reservierte|passierte|antwortete|brauchte|glaubte|schenkte|schickte|holte|stellte|legte|setzte|brachte|dachte|kannte|rannte)(?:st|n|t)?|(?:ging|kam|bekam|sah|gab|schrieb|fuhr|blieb|las|fand|brach|fing|schlief|trank|sprach|nahm|half|stand|verstand|lag|rief|lief|flog|trug|zog|begann|schien|fiel|hielt)(?:st|en|t)?|(?:a|sa|verga|lie|hie)(?:ß|ss)(?:en)?)(?:[.,!?;:\\s]|$)'],
          ['\\b(?:ich|du|er|sie|es|wir|ihr|der|die|das|ein|eine|mein|meine|am|im|heute|gestern|nachts|morgens|abends|fr(?:[uü]|ue)her|lakshmi|jonas|lena|tobias|hannah)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Use a regular -te past verb (arbeitete, kaufte, wohnte) or an irregular stem (ging, kam, sah, gab, schrieb, fuhr).',
          ne: 'arbeitete, kaufte जस्तो -te रूप वा ging, kam, sah, gab, schrieb, fuhr जस्तो अनियमित Präteritum राखेर लेख्नुहोस्।',
        },
        success: {
          en: 'Reads like a real German book or newspaper! Well done.',
          ne: 'ठ्याक्कै असली जर्मन किताब वा पत्रिकाजस्तै लाग्यो! स्याबास।',
        },
      },
    },
  },
]
