// German Essential Grammar — Section 02: Gender, Articles, Plurals, Negation & First Cases (Chapters 013–025)
// German (de) is primary; everyday English (en) and natural Kathmandu spoken Nepali (ne) support every card.

export const chapters = [
  // =========================================================================
  // CHAPTER 013 — Genus: der, die, das erkennen
  // =========================================================================
  {
    id: '013',
    number: 13,
    sectionId: 2,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Genus: der, die, das erkennen',
    enTitle: 'Noun genders: der, die, das & reliable ending clues',
    neTitle: 'der, die, das चिन्ने सजिला ट्रिकहरू',
    enSubtitle: 'Learn every noun with its article and unlock the word endings that guarantee der, die, or das.',
    neSubtitle: 'हरेक नाउन आर्टिकलसँगै सिक्नुहोस् र अन्त्य हेरेरै der, die वा das चिन्नुहोस्।',
    patternPreview: 'der (-er, -ling) · die (-ung, -heit, -keit, -tion) · das (-chen, -lein)',
    sourceRef: 'A-Grammatik §2.1',
    thumbScene: 'classroom-campus',
    searchTerms: '013 13 a1 genus: der, die, das erkennen noun genders: der, die, das & reliable ending clues der, die, das चिन्ने सजिला ट्रिकहरू learn every noun with its article and unlock the word endings that guarantee der, die, or das. हरेक नाउन आर्टिकलसँगै सिक्नुहोस् र अन्त्य हेरेरै der, die वा das चिन्नुहोस्। der (-er, -ling) · die (-ung, -heit, -keit, -tion) · das (-chen, -lein) a-grammatik §2.1',
    colorKey: {
      aLabel: {
        en: 'Ending clues (-ung -> die, -chen -> das)',
        ne: 'अन्त्यको सिग्नल (-ung, -chen)',
      },
      bLabel: {
        en: 'Category clues (days -> der, colors -> das)',
        ne: 'समूहको सिग्नल (बार, रङ)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Jedes Nomen: groß + der, die oder das',
          en: 'Every noun has a capital letter and one fixed article',
          ne: 'हरेक नाउन क्यापिटल अक्षर र der, die वा das सँग आउँछ',
        },
        explain: {
          en: 'Always write German nouns with a capital first letter and learn each word together with its built-in gender: der, die, or das.',
          ne: 'जर्मनमा हरेक नाउनको पहिलो अक्षर सधैँ क्यापिटल हुन्छ, र हरेक शब्दलाई सुरुदेखि नै der, die वा das सँगै सिक्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Tisch', tone: 'a', arrow: { en: 'masculine (der)', ne: 'der समूह' }, align: 'right' },
              { text: ' ist neu, ' },
              { text: 'die Lampe', tone: 'b', arrow: { en: 'feminine (die)', ne: 'die समूह' }, pos: 'top', align: 'center' },
              { text: ' ist hell.' },
            ],
            gloss: {
              en: 'The table is new, the lamp is bright.',
              ne: 'टेबुल नयाँ छ, बत्ती उज्यालो छ।',
            },
          },
          {
            parts: [
              { text: 'Das Buch', tone: 'a', arrow: { en: 'neuter (das)', ne: 'das समूह' }, align: 'right' },
              { text: ' liegt auf dem Stuhl.' },
            ],
            gloss: {
              en: 'The book is lying on the chair.',
              ne: 'किताब कुर्सीमा राखिएको छ।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Three built-in noun articles (color-code them!)',
            ne: 'तीनवटा मुख्य आर्टिकल (रङ लगाएर सम्झिनुहोस्!)',
          },
          headers: [
            { label: { en: 'Article', ne: 'आर्टिकल' }, tone: 'a' },
            { label: { en: 'Group', ne: 'समूह' } },
            { label: { en: 'Everyday nouns', ne: 'दैनिक नाउनहरू' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'der', tone: 'a' }, { text: 'masculine (blue)' }, { text: 'der Tisch, der Stuhl, der Kaffee', tone: 'b' }],
            [{ text: 'die', tone: 'a' }, { text: 'feminine (red)' }, { text: 'die Lampe, die Tasche, die Tür', tone: 'b' }],
            [{ text: 'das', tone: 'a' }, { text: 'neuter (green)' }, { text: 'das Buch, das Handy, das Wasser', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Biggest new habit for Nepali speakers: Nepali has no gender on objects like tables or books. Always learn "der Tisch", never just "Tisch" — color-coding der (blue), die (red), and das (green) makes it stick fast!',
          ne: 'नेपालीमा टेबुल वा किताबमा जेन्डर हुँदैन, त्यसैले जर्मनमा हरेक शब्द आर्टिकलसँगै सिक्ने बानी बसाल्नुहोस्। एक्लै "Tisch" नलेख्नुहोस्, सधैँ "der Tisch" (नीलो), "die Lampe" (रातो), "das Buch" (हरियो) सँगै सम्झिनुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Der Kaffee', tone: 'a' }, { text: ' schmeckt richtig gut.' }],
            gloss: { en: 'The coffee tastes really good.', ne: 'कफी एकदम मीठो छ।' },
          },
          {
            parts: [{ text: 'Die Tasche', tone: 'b' }, { text: ' von Lakshmi ist grün.' }],
            gloss: { en: "Lakshmi's bag is green.", ne: 'लक्ष्मीको झोला हरियो छ।' },
          },
          {
            parts: [{ text: 'Das Handy', tone: 'a' }, { text: ' von Jonas klingelt schon wieder.' }],
            gloss: { en: "Jonas's phone is ringing again.", ne: 'जोनसको मोबाइल फेरि बजिरहेको छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Heißt es ' }, { text: 'der Stuhl', tone: 'a' }, { text: ' oder das Stuhl?' }],
            gloss: { en: 'Is it "der Stuhl" or "das Stuhl"?', ne: '"der Stuhl" हो कि "das Stuhl" हो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Der Stuhl', tone: 'a' }, { text: '! Und bei Buch heißt es ' }, { text: 'das Buch', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Der Stuhl! And for "Buch" it is "das Buch".', ne: 'Der Stuhl! अनि "Buch" को लागि "das Buch" हुन्छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Sichere Endungen: -ung, -heit, -chen, -ling',
          en: '100% reliable endings that tell you the article',
          ne: 'अन्त्य हेरेरै १००% der, die वा das चिन्ने नियम',
        },
        explain: {
          en: 'You do not have to guess every word — certain endings guarantee die, das, or der every single time.',
          ne: 'हरेक शब्द अन्दाज गर्नुपर्दैन — केही खास अन्त्य देख्नासाथ die, das वा der पक्का थाहा हुन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die Wohn' },
              { text: 'ung', tone: 'a', arrow: { en: '-ung = always die', ne: '-ung = सधैँ die' }, align: 'right' },
              { text: ' ist hell und ' },
              { text: 'das Bröt' },
              { text: 'chen', tone: 'a', arrow: { en: '-chen = always das', ne: '-chen = सधैँ das' }, pos: 'top', align: 'left' },
              { text: ' ist warm.' },
            ],
            gloss: {
              en: 'The apartment is bright and the bread roll is warm.',
              ne: 'फ्ल्याट उज्यालो छ र पाउरोटी तातो छ।',
            },
          },
          {
            parts: [
              { text: 'Die Krank' },
              { text: 'heit', tone: 'a', arrow: { en: '-heit = always die', ne: '-heit = सधैँ die' }, align: 'right' },
              { text: ' ist vorbei und der Früh' },
              { text: 'ling', tone: 'a', arrow: { en: '-ling = always der', ne: '-ling = सधैँ der' }, pos: 'top', align: 'left' },
              { text: ' ist endlich da!' },
            ],
            gloss: {
              en: 'The illness is over and spring is finally here!',
              ne: 'बिरामी ठीक भइसक्यो र वसन्त बल्ल आइपुग्यो!',
            },
          },
        ],
        scene: 'home-living',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Trust these endings — they unlock thousands of nouns',
            ne: 'यी अन्त्यमा ढुक्क हुनुहोस् — हजारौँ शब्द सजिलै चिनिन्छन्',
          },
          headers: [
            { label: { en: 'Article', ne: 'आर्टिकल' }, tone: 'a' },
            { label: { en: 'Reliable endings', ne: 'पक्का अन्त्यहरू' }, tone: 'a' },
            { label: { en: 'Examples', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'die', tone: 'a' }, { text: '-ung, -heit, -keit, -schaft, -tion, -tät', tone: 'a' }, { text: 'die Zeitung, die Freiheit, die Universität' }],
            [{ text: 'das', tone: 'a' }, { text: '-chen, -lein, (most) -ment, -um', tone: 'a' }, { text: 'das Mädchen, das Brötchen, das Dokument' }],
            [{ text: 'der', tone: 'a' }, { text: '-ling, -ismus, (many) -er, -or', tone: 'a' }, { text: 'der Frühling, der Tourismus, der Computer' }],
          ],
        },
        memo: {
          en: 'The ending ALWAYS wins over meaning: "das Mädchen" (the girl) is das because of -chen — never say "die Mädchen" for one girl!',
          ne: 'अन्त्यको नियम अर्थभन्दा बलियो हुन्छ: "das Mädchen" (केटी) मा -chen भएकाले सधैँ das लाग्छ — एउटी केटीको लागि "die Mädchen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Die Rechn' }, { text: 'ung', tone: 'a' }, { text: ' kommt sofort.' }],
            gloss: { en: 'The bill is coming right away.', ne: 'बिल तुरुन्तै आउँछ।' },
          },
          {
            parts: [{ text: 'Die Informa' }, { text: 'tion', tone: 'a' }, { text: ' ist sehr wichtig.' }],
            gloss: { en: 'The information is very important.', ne: 'यो जानकारी एकदम महत्त्वपूर्ण छ।' },
          },
          {
            parts: [{ text: 'Das Doku' }, { text: 'ment', tone: 'a' }, { text: ' liegt auf dem Schreibtisch.' }],
            gloss: { en: 'The document is on the desk.', ne: 'डकुमेन्ट डेस्कमा छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Heißt es der, die oder das Prüf' }, { text: 'ung', tone: 'a' }, { text: '?' }],
            gloss: { en: 'Is it der, die, or das Prüfung (exam)?', ne: '"Prüfung" मा der, die कि das लाग्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Immer ' }, { text: 'die', tone: 'a' }, { text: '! Wörter auf ' }, { text: '-ung', tone: 'a' }, { text: ' sind immer ' }, { text: 'die', tone: 'a' }, { text: ': die Prüfung, die Zeitung, die Übung.' }],
            gloss: { en: 'Always die! Words ending in -ung are always die: the exam, the newspaper, the exercise.', ne: 'सधैँ die! -ung मा सकिने शब्दहरू सधैँ die हुन्छन्: die Prüfung, die Zeitung, die Übung।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Bedeutungsgruppen: Tage, Wetter, Verben als Nomen',
          en: 'Quick meaning groups for der, die, and das',
          ne: 'समूह हेरेर चिन्ने: बार, मौसम र नाउन बनेका भर्ब',
        },
        explain: {
          en: 'Days, months, seasons, and weather are der; most nouns ending in -e are die; verbs used as nouns and colors are das.',
          ne: 'बार, महिना, ऋतु र मौसममा der; -e मा सकिने धेरैजसो शब्दमा die; अनि भर्बबाट बनेका नाउन र रङमा das लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Sommer', tone: 'b', arrow: { en: 'season -> der', ne: 'ऋतु -> der' }, align: 'right' },
              { text: ' ist warm, aber ' },
              { text: 'der Regen', tone: 'b', arrow: { en: 'weather -> der', ne: 'मौसम -> der' }, pos: 'top', align: 'left' },
              { text: ' kommt bald.' },
            ],
            gloss: {
              en: 'Summer is warm, but the rain is coming soon.',
              ne: 'गर्मी मौसम न्यानो छ, तर छिट्टै पानी पर्छ।',
            },
          },
          {
            parts: [
              { text: 'Das Essen', tone: 'b', arrow: { en: 'verb as noun -> das', ne: 'भर्बबाट नाउन -> das' }, align: 'right' },
              { text: ' hier ist toll und ' },
              { text: 'die Sonne', tone: 'a', arrow: { en: 'ends in -e -> die', ne: '-e अन्त्य -> die' }, pos: 'top', align: 'left' },
              { text: ' scheint.' },
            ],
            gloss: {
              en: 'The food here is great and the sun is shining.',
              ne: 'यहाँको खाना गजब छ र घाम लागिरहेको छ।',
            },
          },
        ],
        scene: 'weather-elements',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Fast category shortcuts',
            ne: 'छिटो चिन्ने समूह नियम',
          },
          headers: [
            { label: { en: 'Article', ne: 'आर्टिकल' }, tone: 'b' },
            { label: { en: 'Category', ne: 'समूह' } },
            { label: { en: 'Examples', ne: 'उदाहरण' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'der', tone: 'b' }, { text: 'days, months, seasons, weather' }, { text: 'der Montag, der Mai, der Winter, der Schnee', tone: 'b' }],
            [{ text: 'die', tone: 'a' }, { text: 'female people & most -e nouns' }, { text: 'die Ärztin, die Sonne, die Straße, die Blume', tone: 'a' }],
            [{ text: 'das', tone: 'b' }, { text: 'verbs as nouns & colors' }, { text: 'das Essen, das Lernen, das Blau, das Grün', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Most -e words are die, with a few famous exceptions to remember: der Käse (cheese), der Name (name), and das Gemüse (vegetables).',
          ne: '-e मा सकिने धेरै शब्द die हुन्छन्, तर यी ३ अपवाद याद राख्नुहोस्: der Käse (चिज), der Name (नाम) र das Gemüse (तरकारी)।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Der Montag', tone: 'b' }, { text: ' startet immer früh.' }],
            gloss: { en: 'Monday always starts early.', ne: 'सोमबार सधैँ छिटो सुरु हुन्छ।' },
          },
          {
            parts: [{ text: 'Das Lesen', tone: 'b' }, { text: ' macht Lena viel Spaß.' }],
            gloss: { en: 'Reading is a lot of fun for Lena.', ne: 'लेनालाई पढ्न एकदम रमाइलो लाग्छ।' },
          },
          {
            parts: [{ text: 'Die Blum' }, { text: 'e', tone: 'a' }, { text: ' auf dem Balkon ist schön.' }],
            gloss: { en: 'The flower on the balcony is pretty.', ne: 'बाल्कोनीको फूल सुन्दर छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Schau mal, ' }, { text: 'der Schnee', tone: 'b' }, { text: ' ist schon da!' }],
            gloss: { en: 'Look, the snow is already here!', ne: 'हेर त, हिउँ आइसक्यो!' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Toll! Und ' }, { text: 'das Kochen', tone: 'b' }, { text: ' macht bei kaltem Wetter noch mehr Spaß.' }],
            gloss: { en: 'Awesome! And cooking is even more fun in cold weather.', ne: 'गजब! अनि चिसो मौसममा खाना पकाउन झन् रमाइलो हुन्छ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Capitalize every German noun and learn it together with der, die, or das (der Tisch, die Lampe, das Buch).',
        'Trust 100% endings like -ung, -heit, -keit, -tion for die, -chen for das, and -ling for der (die Wohnung, das Brötchen, der Frühling).',
        'Use meaning groups for fast guesses: days and weather take der, most -e nouns take die, and verb-nouns take das (der Montag, die Sonne, das Essen).',
      ],
      ne: [
        'जर्मनमा हरेक नाउन क्यापिटल अक्षरबाट लेख्नुहोस् र der, die वा das सँगै सिक्नुहोस् (der Tisch, die Lampe, das Buch)।',
        '-ung, -heit, -keit, -tion मा सधैँ die, -chen मा सधैँ das र -ling मा सधैँ der लाग्छ (die Wohnung, das Brötchen, der Frühling)।',
        'बार र मौसममा der, धेरैजसो -e शब्दमा die र भर्बबाट बनेका नाउनमा das लाग्छ (der Montag, die Sonne, das Essen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right article', ne: 'सही आर्टिकल छान्नुहोस्' },
        instruction: { en: 'Tap der, die, or das for each everyday noun.', ne: 'हरेक दैनिक नाउनको लागि मिल्ने der, die वा das छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Der', 'Die', 'Das'],
          circled: 'Der',
          after: 'Tisch ist groß.',
        },
        slashItems: [
          { id: '013-s1', before: '', options: ['Der', 'Die', 'Das'], correct: 'Die', after: 'Lampe ist sehr hell.' },
          { id: '013-s2', before: '', options: ['Der', 'Die', 'Das'], correct: 'Das', after: 'Buch ist spannend.' },
          { id: '013-s3', before: '', options: ['Der', 'Die', 'Das'], correct: 'Der', after: 'Kaffee ist noch heiß.' },
          { id: '013-s4', before: '', options: ['Der', 'Die', 'Das'], correct: 'Das', after: 'Handy liegt hier.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Use the 100% ending clues', ne: 'पक्का अन्त्य हेरेर छान्नुहोस्' },
        instruction: { en: 'Look at the word ending and tap the guaranteed article.', ne: 'शब्दको अन्त्य हेरेर १००% पक्का आर्टिकल छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Der', 'Die', 'Das'],
          circled: 'Die',
          after: 'Wohnung ist hell.',
        },
        slashItems: [
          { id: '013-s5', before: '', options: ['Der', 'Die', 'Das'], correct: 'Die', after: 'Zeitung liegt auf dem Tisch.' },
          { id: '013-s6', before: '', options: ['Der', 'Die', 'Das'], correct: 'Das', after: 'Mädchen spricht gut Deutsch.' },
          { id: '013-s7', before: '', options: ['Der', 'Die', 'Das'], correct: 'Die', after: 'Gesundheit ist sehr wichtig.' },
          { id: '013-s8', before: '', options: ['Der', 'Die', 'Das'], correct: 'Der', after: 'Frühling beginnt im März.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Write the article + noun', ne: 'आर्टिकल र नाउन लेख्नुहोस्' },
        instruction: { en: 'Add der, die, or das using the ending or category clue.', ne: 'अन्त्य वा समूहको नियम हेरेर der, die वा das थप्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'Rechnung',
          answer: 'die Rechnung',
        },
        transformItems: [
          { id: '013-t1', cue: 'Montag', accepted: ['der Montag'], displayAnswer: 'der Montag' },
          { id: '013-t2', cue: 'Brötchen', accepted: ['das Brötchen', 'das Broetchen'], displayAnswer: 'das Brötchen' },
          { id: '013-t3', cue: 'Essen', accepted: ['das Essen'], displayAnswer: 'das Essen' },
          { id: '013-t4', cue: 'Übung', accepted: ['die Übung', 'die Uebung'], displayAnswer: 'die Übung' },
        ],
      },
    ],
    yourTurn: {
      id: '013-own',
      cue: {
        en: 'Write one short German sentence using der, die, or das with a capitalized noun.',
        ne: 'der, die वा das र क्यापिटल अक्षर भएको नाउन राखेर एउटा छोटो जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Die Wohnung ist hell und der Kaffee ist gut.',
      placeholder: {
        en: 'e.g. Der Montag ist lang, aber das Essen ist super.',
        ne: 'जस्तै: Der Montag ist lang, aber das Essen ist super.',
      },
      checkRule: {
        groups: [
          ['\\b(?:der|die|das)\\b'],
          ['\\b(?:ist|sind|liegt|steht|kommt|schmeckt|scheint|beginnt|macht|bringt|hat|haben|fährt|faehrt|geht|kostet|heißt|heisst|klingelt|fällt|faellt|startet|bleibt|gefällt|gefaellt|spricht|liest|trinkt|isst|schläft|schlaeft|arbeitet|wohnt|kauft|braucht|sucht|findet|sieht|hört|hoert|spielt|lernt|riecht|läuft|laeuft|gehört|gehoert|dauert|passt)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Include der, die, or das plus a noun and a verb like ist or liegt.',
          ne: 'वाक्यमा der, die वा das सँगै एउटा नाउन र ist वा liegt जस्तो भर्ब राख्नुहोस्।',
        },
        success: {
          en: 'Great! Saying the article aloud with the noun locks the gender in.',
          ne: 'एकदम राम्रो! नाउनसँगै आर्टिकल पनि मुखले भन्दा जेन्डर छिटो याद हुन्छ।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 014 — Plural der Nomen (5 Muster)
  // =========================================================================
  {
    id: '014',
    number: 14,
    sectionId: 2,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Plural der Nomen (5 Muster)',
    enTitle: 'Making nouns plural: the 5 German patterns',
    neTitle: 'एकभन्दा धेरै बनाउने (प्लुरलका ५ प्याटर्न)',
    enSubtitle: 'Notice how all plurals take die, and group nouns into 5 clear plural endings.',
    neSubtitle: 'सबै प्लुरलमा die लाग्छ, र ५ वटा मुख्य अन्त्य प्याटर्न हेरेर प्लुरल बनाउनुहोस्।',
    patternPreview: 'die Tische (-e) · die Häuser (-er) · die Frauen (-en) · die Autos (-s) · die Lehrer (—)',
    sourceRef: 'A-Grammatik §2.2',
    thumbScene: 'grocery-checkout',
    searchTerms: '014 14 a1 plural der nomen (5 muster) making nouns plural: the 5 german patterns एकभन्दा धेरै बनाउने (प्लुरलका ५ प्याटर्न) notice how all plurals take die, and group nouns into 5 clear plural endings. सबै प्लुरलमा die लाग्छ, र ५ वटा मुख्य अन्त्य प्याटर्न हेरेर प्लुरल बनाउनुहोस्। die tische (-e) · die häuser (-er) · die frauen (-en) · die autos (-s) · die lehrer (—) a-grammatik §2.2',
    colorKey: {
      aLabel: {
        en: 'Always die in plural',
        ne: 'प्लुरलमा सधैँ die',
      },
      bLabel: {
        en: '5 endings (-e, -er, -(e)n, -s, —)',
        ne: '५ अन्त्य (-e, -er, -(e)n, -s, —)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Im Plural immer: die!',
          en: 'All genders merge into die in the plural',
          ne: 'प्लुरलमा der, die, das सबै एउटै die बन्छन्',
        },
        explain: {
          en: 'Whether a noun is der, die, or das in the singular, its plural "the" article is ALWAYS die.',
          ne: 'एकवचनमा der, die वा das जे भए पनि, एकभन्दा धेरै (प्लुरल) बनाउँदा आर्टिकल सधैँ die मात्र हुन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die', tone: 'a', arrow: { en: 'always die', ne: 'सधैँ die' }, align: 'right' },
              { text: ' Tisch' },
              { text: 'e', tone: 'b', arrow: { en: 'plural ending', ne: 'प्लुरल अन्त्य' }, pos: 'top', align: 'center' },
              { text: ' und ' },
              { text: 'die', tone: 'a' },
              { text: ' Büch' },
              { text: 'er', tone: 'b' },
              { text: ' sind neu.' },
            ],
            gloss: {
              en: 'The tables and the books are new.',
              ne: 'टेबुलहरू र किताबहरू नयाँ छन्।',
            },
          },
        ],
        scene: 'grocery-checkout',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Three singular articles -> one plural article (die)',
            ne: 'तीन एकवचन आर्टिकल -> एउटै प्लुरल आर्टिकल (die)',
          },
          headers: [
            { label: { en: 'Singular (1)', ne: 'एकवचन (१)' } },
            { label: { en: 'Plural (2+)', ne: 'प्लुरल (२+)' }, tone: 'a' },
            { label: { en: 'Ending', ne: 'अन्त्य' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'der Tisch' }, { text: 'die Tische', tone: 'a' }, { text: '-e', tone: 'b' }],
            [{ text: 'das Buch' }, { text: 'die Bücher', tone: 'a' }, { text: '¨-er', tone: 'b' }],
            [{ text: 'die Lampe' }, { text: 'die Lampen', tone: 'a' }, { text: '-n', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali sticks -हरू onto almost any noun (किताबहरू). German uses 5 plural endings instead, so learn every noun with its plural right away: die Lampe -> die Lampen.',
          ne: 'नेपालीमा लगभग सबै शब्दमा -हरू जोडिन्छ (किताबहरू), तर जर्मनमा ५ वटा प्लुरल प्याटर्न छन्। त्यसैले हरेक नाउन सिक्दा आर्टिकल र प्लुरल दुवै सँगै सिक्नुहोस्: die Lampe -> die Lampen!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Die', tone: 'a' }, { text: ' Stühl' }, { text: 'e', tone: 'b' }, { text: ' im Café sind bequem.' }],
            gloss: { en: 'The chairs in the café are comfortable.', ne: 'क्याफेका कुर्सीहरू आरामदायी छन्।' },
          },
          {
            parts: [{ text: 'Die', tone: 'a' }, { text: ' Lamp' }, { text: 'en', tone: 'b' }, { text: ' sind schon an.' }],
            gloss: { en: 'The lamps are already on.', ne: 'बत्तीहरू बलिसकेका छन्।' },
          },
          {
            parts: [{ text: 'Die', tone: 'a' }, { text: ' Kind' }, { text: 'er', tone: 'b' }, { text: ' spielen im Park.' }],
            gloss: { en: 'The children are playing in the park.', ne: 'बच्चाहरू पार्कमा खेलिरहेका छन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo sind ' }, { text: 'die', tone: 'a' }, { text: ' Büch' }, { text: 'er', tone: 'b' }, { text: ' für den Kurs?' }],
            gloss: { en: 'Where are the books for the class?', ne: 'क्लासको किताबहरू कहाँ छन्?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Sie liegen auf dem Tisch — und ' }, { text: 'die', tone: 'a' }, { text: ' Tass' }, { text: 'en', tone: 'b' }, { text: ' stehen daneben.' }],
            gloss: { en: 'They are on the table — and the cups are right next to them.', ne: 'तिनीहरू टेबुलमा छन् — अनि कपहरू पनि त्यहीँ छेउमा छन्।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Die 5 Plural-Muster: -(e)n, -e, -er, -s, —',
          en: 'Spot the 5 German plural shapes',
          ne: 'जर्मन प्लुरलका ५ मुख्य प्याटर्न चिन्नुहोस्',
        },
        explain: {
          en: 'Most feminine nouns add -(e)n, many masculine nouns add -e, short neuter nouns often take ¨-er, foreign words take -s, and -er/-el/-en/-chen nouns add nothing.',
          ne: 'धेरैजसो die नाउनमा -(e)n, धेरै der नाउनमा -e, छोटा das नाउनमा ¨-er, विदेशी शब्दमा -s र -er/-el/-en/-chen शब्दमा केही नथपी प्लुरल बन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die', tone: 'a' },
              { text: ' Frau' },
              { text: 'en', tone: 'b', arrow: { en: 'die-nouns -> -(e)n', ne: 'die शब्द -> -(e)n' }, align: 'right' },
              { text: ' kaufen ' },
              { text: 'Äpfel', tone: 'b', arrow: { en: '-el -> Umlaut only', ne: '-el -> Umlaut मात्र' }, pos: 'top', align: 'center' },
              { text: ', und draußen stehen viele ' },
              { text: 'Auto' },
              { text: 's', tone: 'b', arrow: { en: 'vowel end -> -s', ne: 'स्वर अन्त्य -> -s' }, align: 'left' },
              { text: '.' },
            ],
            gloss: {
              en: 'The women buy apples, and many cars are parked outside.',
              ne: 'महिलाहरू स्याउ किन्छन्, र बाहिर धेरै गाडीहरू छन्।',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'The 5 plural patterns at a glance',
            ne: '५ वटा प्लुरल प्याटर्न एकै नजरमा',
          },
          headers: [
            { label: { en: 'Pattern', ne: 'प्याटर्न' }, tone: 'b' },
            { label: { en: 'Typical nouns', ne: 'कस्ता शब्द' } },
            { label: { en: 'Singular -> Plural', ne: 'एकवचन -> प्लुरल' }, tone: 'a' },
          ],
          rows: [
            [{ text: '-(e)n / -nen', tone: 'b' }, { text: 'almost all die-nouns' }, { text: 'die Tasse -> die Tassen · die Ärztin -> die Ärztinnen', tone: 'a' }],
            [{ text: '-e (+ ¨)', tone: 'b' }, { text: 'many der-nouns' }, { text: 'der Tag -> die Tage · der Stuhl -> die Stühle', tone: 'a' }],
            [{ text: '-er (+ ¨)', tone: 'b' }, { text: 'many short das-nouns' }, { text: 'das Kind -> die Kinder · das Haus -> die Häuser', tone: 'a' }],
            [{ text: '-s', tone: 'b' }, { text: 'vowels & loanwords' }, { text: 'das Auto -> die Autos · das Hobby -> die Hobbys', tone: 'a' }],
            [{ text: '— (+ ¨)', tone: 'b' }, { text: '-er, -el, -en, -chen' }, { text: 'der Lehrer -> die Lehrer · der Apfel -> die Äpfel', tone: 'a' }],
          ],
        },
        memo: {
          en: 'In German, write "die Hobbys" and "die Handys", never "die Hobbies" or "die Handies"! Also double the n on female job titles: die Studentin -> die Studentinnen.',
          ne: 'जर्मनमा "die Hobbys" र "die Handys" लेख्नुहोस्, अंग्रेजीजस्तो "die Hobbies" नलेख्नुहोस्! अनि -in पेसामा प्लुरल बनाउँदा दुइटा n आउँछ: die Studentin -> die Studentinnen।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Die', tone: 'a' }, { text: ' Häus' }, { text: 'er', tone: 'b' }, { text: ' in dieser Straße sind alt.' }],
            gloss: { en: 'The houses on this street are old.', ne: 'यो बाटोका घरहरू पुराना छन्।' },
          },
          {
            parts: [{ text: 'Meine ' }, { text: 'Hobby' }, { text: 's', tone: 'b' }, { text: ' sind Kochen und Wandern.' }],
            gloss: { en: 'My hobbies are cooking and hiking.', ne: 'मेरा सोखहरू खाना पकाउने र हाइकिङ गर्ने हुन्।' },
          },
          {
            parts: [{ text: 'Die', tone: 'a' }, { text: ' Student' }, { text: 'innen', tone: 'b' }, { text: ' lernen zusammen.' }],
            gloss: { en: 'The female students are studying together.', ne: 'विद्यार्थी बहिनीहरू सँगै पढिरहेका छन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Brauchen wir noch ' }, { text: 'Tass' }, { text: 'en', tone: 'b' }, { text: ' für den Tee?' }],
            gloss: { en: 'Do we still need cups for the tea?', ne: 'चियाको लागि हामीलाई अझै कपहरू चाहिन्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, bring bitte zwei ' }, { text: 'Tass' }, { text: 'en', tone: 'b' }, { text: ' und drei ' }, { text: 'Äpfel', tone: 'b' }, { text: ' mit!' }],
            gloss: { en: 'Yes, please bring two cups and three apples!', ne: 'अँ, कृपया दुइटा कप र तीनवटा स्याउ ल्याऊ न!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Nur Singular & nur Plural',
          en: 'Words with only singular or only plural',
          ne: 'एकवचन मात्र वा प्लुरल मात्र हुने शब्दहरू',
        },
        explain: {
          en: 'Uncounted stuff like das Obst and das Geld stays singular (ist), while group words like die Eltern, die Leute, and die Ferien are always plural (sind).',
          ne: 'das Obst र das Geld जस्ता नगनिन सक्ने शब्द सधैँ एकवचन (ist) हुन्छन्, तर die Eltern, die Leute र die Ferien सधैँ प्लुरल (sind) हुन्छन्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das Obst', tone: 'b', arrow: { en: 'singular only -> ist', ne: 'सधैँ एकवचन -> ist' }, align: 'right' },
              { text: ' ist frisch, und ' },
              { text: 'die Eltern', tone: 'a', arrow: { en: 'plural only -> sind', ne: 'सधैँ प्लुरल -> sind' }, pos: 'top', align: 'left' },
              { text: ' sind zu Hause.' },
            ],
            gloss: {
              en: 'The fruit is fresh, and the parents are at home.',
              ne: 'फलफूल ताजा छ, र आमाबुबा घरमा हुनुहुन्छ।',
            },
          },
        ],
        scene: 'kitchen-cooking',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Everyday singular-only vs. plural-only words',
            ne: 'दैनिक प्रयोग हुने एकवचन-मात्र र प्लुरल-मात्र शब्द',
          },
          headers: [
            { label: { en: 'Singular only (ist)', ne: 'एकवचन मात्र (ist)' }, tone: 'b' },
            { label: { en: 'Plural only (sind)', ne: 'प्लुरल मात्र (sind)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'das Obst (fruit)', tone: 'b' }, { text: 'die Eltern (parents)', tone: 'a' }],
            [{ text: 'das Gemüse (vegetables)', tone: 'b' }, { text: 'die Leute (people)', tone: 'a' }],
            [{ text: 'das Geld (money) · die Milch (milk)', tone: 'b' }, { text: 'die Ferien (holidays) · die Geschwister (siblings)', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Always match the verb: say "Die Leute sind sehr nett" and "Das Obst ist günstig", never "Die Leute ist nett" or "Die Obste sind günstig"!',
          ne: 'भर्ब मिलाउन नबिर्सिनुहोस्: "Die Leute sind sehr nett" र "Das Obst ist günstig" भन्नुहोस्, "Die Leute ist nett" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Das Gemüse', tone: 'b' }, { text: ' vom Markt schmeckt super.' }],
            gloss: { en: 'The vegetables from the market taste great.', ne: 'बजारको तरकारी एकदम मीठो छ।' },
          },
          {
            parts: [{ text: 'Die Leute', tone: 'a' }, { text: ' in meiner WG sind entspannt.' }],
            gloss: { en: 'The people in my shared flat are chill.', ne: 'मेरो सेयर्ड फ्ल्याटका मान्छेहरू एकदम सहज छन्।' },
          },
          {
            parts: [{ text: 'Die Ferien', tone: 'a' }, { text: ' beginnen nächste Woche.' }],
            gloss: { en: 'The school holidays start next week.', ne: 'बिदा अर्को हप्ता सुरु हुन्छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo wohnen deine ' }, { text: 'Eltern', tone: 'a' }, { text: '?' }],
            gloss: { en: 'Where do your parents live?', ne: 'तिम्रो आमाबुबा कहाँ बस्नुहुन्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Meine ' }, { text: 'Eltern', tone: 'a' }, { text: ' wohnen in Kathmandu, aber meine ' }, { text: 'Geschwister', tone: 'a' }, { text: ' studieren hier.' }],
            gloss: { en: 'My parents live in Kathmandu, but my siblings study here.', ne: 'मेरो आमाबुबा काठमाडौँमा बस्नुहुन्छ, तर मेरा भाइबहिनी यतै पढ्छन्।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'In the plural, der, die, and das all merge into one plural article die (die Tische, die Lampen, die Bücher).',
        'Group nouns into 5 plural shapes: -en/-n, -e, -er, -s, or zero ending (die Frauen, die Stühle, die Häuser, die Autos, die Lehrer).',
        'Keep uncounted words singular and group words plural (Das Obst ist frisch / Die Leute sind nett).',
      ],
      ne: [
        'प्लुरलमा der, die र das सबै मिलेर एउटै आर्टिकल die बन्छन् (die Tische, die Lampen, die Bücher)।',
        'प्लुरलका ५ प्याटर्न याद राख्नुहोस्: -en/-n, -e, -er, -s र केही नथप्ने (die Frauen, die Stühle, die Häuser, die Autos, die Lehrer)।',
        'नगनिन सक्ने शब्द सधैँ एकवचन र समूह शब्द सधैँ प्लुरल हुन्छन् (Das Obst ist frisch / Die Leute sind nett)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose the right plural form', ne: 'सही प्लुरल रूप छान्नुहोस्' },
        instruction: { en: 'Tap the correct German plural for each sentence.', ne: 'हरेक वाक्यमा मिल्ने सही जर्मन प्लुरल छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Hier stehen drei',
          options: ['Tische', 'Tischen', 'Tischs'],
          circled: 'Tische',
          after: '.',
        },
        slashItems: [
          { id: '014-s1', before: 'In der Küche sind vier', options: ['Tassen', 'Tasse', 'Tasses'], correct: 'Tassen', after: '.' },
          { id: '014-s2', before: 'Tobias hat zwei', options: ['Handys', 'Handies', 'Handyen'], correct: 'Handys', after: '.' },
          { id: '014-s3', before: 'Im Park spielen viele', options: ['Kinder', 'Kinde', 'Kinds'], correct: 'Kinder', after: '.' },
          { id: '014-s4', before: '', options: ['Die Bücher', 'Das Bücher', 'Der Bücher'], correct: 'Die Bücher', after: 'sind sehr interessant.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Turn singular into plural', ne: 'एकवचनलाई प्लुरल बनाउनुहोस्' },
        instruction: { en: 'Write the plural with die for each singular noun.', ne: 'दिइएको एकवचन नाउनलाई die राखेर प्लुरलमा लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'der Tisch',
          answer: 'die Tische',
        },
        transformItems: [
          { id: '014-t1', cue: 'die Lampe', accepted: ['die Lampen'], displayAnswer: 'die Lampen' },
          { id: '014-t2', cue: 'das Auto', accepted: ['die Autos'], displayAnswer: 'die Autos' },
          { id: '014-t3', cue: 'das Haus', accepted: ['die Häuser', 'die Haeuser'], displayAnswer: 'die Häuser' },
          { id: '014-t4', cue: 'der Apfel', accepted: ['die Äpfel', 'die Aepfel'], displayAnswer: 'die Äpfel' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Singular-only or plural-only?', ne: 'एकवचन मात्र कि प्लुरल मात्र?' },
        instruction: { en: 'Tap the verb that matches each special noun.', ne: 'विशेष नाउनसँग मिल्ने सही भर्ब छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Das Obst',
          options: ['ist', 'sind'],
          circled: 'ist',
          after: 'heute frisch.',
        },
        slashItems: [
          { id: '014-s5', before: 'Die Eltern', options: ['wohnen', 'wohnt'], correct: 'wohnen', after: 'in München.' },
          { id: '014-s6', before: 'Die Leute hier', options: ['sind', 'ist'], correct: 'sind', after: 'sehr freundlich.' },
          { id: '014-s7', before: 'Das Geld', options: ['liegt', 'liegen'], correct: 'liegt', after: 'auf dem Tisch.' },
          { id: '014-s8', before: 'Das Gemüse', options: ['kostet', 'kosten'], correct: 'kostet', after: 'nur drei Euro.' },
        ],
      },
    ],
    yourTurn: {
      id: '014-own',
      cue: {
        en: 'Write one short German sentence using die + a plural noun (like die Bücher, die Äpfel, die Tassen, die Autos, die Eltern).',
        ne: 'die र कुनै प्लुरल नाउन (जस्तै die Bücher, die Äpfel, die Tassen, die Autos, die Eltern) राखेर एउटा छोटो वाक्य लेख्नुहोस्।',
      },
      example: 'Die Bücher und die Tassen stehen auf dem Tisch.',
      placeholder: {
        en: 'e.g. Die Äpfel sind frisch und süß.',
        ne: 'जस्तै: Die Äpfel sind frisch und süß.',
      },
      checkRule: {
        groups: [
          ['\\bdie\\b'],
          ['\\b(?:sind|stehen|liegen|wohnen|spielen|fahren|kommen|lernen|kosten|schmecken|haben|machen|beginnen|starten|studieren|kaufen|essen|trinken|lesen|arbeiten|schlafen|gehen|helfen|sprechen|bleiben|tragen|suchen|brauchen|finden|hängen|haengen|fehlen|warten|lachen|tanzen|singen|fliegen|wachsen|gefallen|gehören|gehoeren|reisen|kochen|besuchen|schreiben|hören|hoeren|sehen|nehmen|geben|bringen)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Use die with a plural noun and a plural verb like sind, stehen, or wohnen.',
          ne: 'die सँग प्लुरल नाउन र sind, stehen वा wohnen जस्तो प्लुरल भर्ब राख्नुहोस्।',
        },
        success: {
          en: 'Spot on! Plural always takes die plus a plural verb.',
          ne: 'एकदम सही! प्लुरलमा सधैँ die र प्लुरल भर्ब नै लाग्छ।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 015 — Bestimmter, unbestimmter & Nullartikel
  // =========================================================================
  {
    id: '015',
    number: 15,
    sectionId: 2,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Bestimmter, unbestimmter & Nullartikel',
    enTitle: 'Choosing the (der/die/das), a (ein/eine), or no article',
    neTitle: 'der/die/das, ein/eine वा आर्टिकल बिना कहिले?',
    enSubtitle: 'Use ein/eine for a first mention, der/die/das for a known thing, and zero article for jobs and stuff.',
    neSubtitle: 'पहिलो पटक चिनाउँदा ein/eine, चिनिसकेको कुरामा der/die/das, र पेसा वा खानेकुरा/पेयमा आर्टिकल नराख्नुहोस्।',
    patternPreview: 'Das ist ein Kaffee. Der Kaffee ist heiß. · Ich bin Ärztin.',
    sourceRef: 'A-Grammatik §2.4',
    thumbScene: 'cafe-counter',
    searchTerms: '015 15 a1 bestimmter, unbestimmter & nullartikel choosing the (der/die/das), a (ein/eine), or no article der/die/das, ein/eine वा आर्टिकल बिना कहिले? use ein/eine for a first mention, der/die/das for a known thing, and zero article for jobs and stuff. पहिलो पटक चिनाउँदा ein/eine, चिनिसकेको कुरामा der/die/das, र पेसा वा खानेकुरा/पेयमा आर्टिकल नराख्नुहोस्। das ist ein kaffee. der kaffee ist heiß. · ich bin ärztin. a-grammatik §2.4',
    colorKey: {
      aLabel: {
        en: 'New vs. known (ein -> der)',
        ne: 'नयाँ (ein) र चिनिएको (der)',
      },
      bLabel: {
        en: 'Zero article (jobs, drinks, plurals)',
        ne: 'आर्टिकल नलाग्ने ठाउँ (पेसा, पेय)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Neu: ein/eine -> Bekannt: der/die/das',
          en: 'First mention takes ein/eine; next mention takes der/die/das',
          ne: 'पहिलो पटक भन्दा ein/eine; चिनिसकेपछि der/die/das',
        },
        explain: {
          en: 'Introduce a new thing with ein (for der/das) or eine (for die), then switch to der/die/das once both people know which one you mean.',
          ne: 'नयाँ कुरा पहिलो पटक चिनाउँदा ein वा eine राख्नुहोस्, र त्यही कुराको बारेमा फेरि बोल्दा der, die वा das मा बदल्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das ist ' },
              { text: 'ein', tone: 'a', arrow: { en: 'first mention', ne: 'पहिलो पटक' }, align: 'right' },
              { text: ' Kaffee. ' },
              { text: 'Der', tone: 'a', arrow: { en: 'now known!', ne: 'अब चिनिएको!' }, pos: 'top', align: 'center' },
              { text: ' Kaffee ist richtig heiß.' },
            ],
            gloss: {
              en: 'That is a coffee. The coffee is really hot.',
              ne: 'यो एउटा कफी हो। त्यो कफी एकदम तातो छ।',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'New thing (a) vs. known thing (the)',
            ne: 'नयाँ कुरा (एउटा) र चिनिएको कुरा (त्यो)',
          },
          headers: [
            { label: { en: 'Gender', ne: 'जेन्डर' } },
            { label: { en: 'New (a / an)', ne: 'नयाँ (ein/eine)' }, tone: 'a' },
            { label: { en: 'Known (the)', ne: 'चिनिएको (der/die/das)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'masculine' }, { text: 'ein Kaffee', tone: 'a' }, { text: 'der Kaffee', tone: 'a' }],
            [{ text: 'feminine' }, { text: 'eine Tasche', tone: 'a' }, { text: 'die Tasche', tone: 'a' }],
            [{ text: 'neuter' }, { text: 'ein Buch', tone: 'a' }, { text: 'das Buch', tone: 'a' }],
            [{ text: 'plural' }, { text: '— Bücher (no ein!)', tone: 'b' }, { text: 'die Bücher', tone: 'a' }],
          ],
        },
        memo: {
          en: 'There is NO plural of "ein"! For two or more new things, leave the article out completely: say "Das sind Bücher", never "Das sind eine Bücher"!',
          ne: '"ein" को प्लुरल रूप हुँदैन! धेरै नयाँ सामान चिनाउँदा आर्टिकल नराखी "Das sind Bücher" भन्नुहोस्, "Das sind eine Bücher" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Hier steht ' }, { text: 'eine', tone: 'a' }, { text: ' Lampe. ' }, { text: 'Die', tone: 'a' }, { text: ' Lampe ist sehr modern.' }],
            gloss: { en: 'Here is a lamp. The lamp is very modern.', ne: 'यहाँ एउटा बत्ती छ। त्यो बत्ती एकदम आधुनिक छ।' },
          },
          {
            parts: [{ text: 'Das ist ' }, { text: 'ein', tone: 'a' }, { text: ' Café. ' }, { text: 'Das', tone: 'a' }, { text: ' Café macht um acht auf.' }],
            gloss: { en: 'That is a café. The café opens at eight.', ne: 'त्यो एउटा क्याफे हो। त्यो क्याफे आठ बजे खुल्छ।' },
          },
          {
            parts: [{ text: 'Das sind ' }, { text: 'Freunde', tone: 'b' }, { text: ' aus Berlin.' }],
            gloss: { en: 'Those are friends from Berlin.', ne: 'उनीहरू बर्लिनका साथीहरू हुन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Schau mal, da drüben ist ' }, { text: 'ein', tone: 'a' }, { text: ' neuer Park.' }],
            gloss: { en: 'Look, over there is a new park.', ne: 'हेर त, उतातिर एउटा नयाँ पार्क छ।' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Stimmt! ' }, { text: 'Der', tone: 'a' }, { text: ' Park ist echt schön.' }],
            gloss: { en: 'True! The park is really nice.', ne: 'हो त! त्यो पार्क साँच्चै राम्रो छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Nullartikel: Berufe & Nationalitäten',
          en: 'Drop the article for jobs and nationalities',
          ne: 'पेसा र राष्ट्रियतामा आर्टिकल नराख्नुहोस्',
        },
        explain: {
          en: 'After sein and werden, German drops ein/eine completely before jobs, roles, and nationalities.',
          ne: 'sein र werden पछि पेसा, भूमिका वा राष्ट्रियता बताउँदा जर्मनमा ein वा eine राखिँदैन।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi ist ' },
              { text: 'Studentin', tone: 'b', arrow: { en: 'no article!', ne: 'आर्टिकल बिना!' }, align: 'right' },
              { text: ' und Jonas ist ' },
              { text: 'Ingenieur', tone: 'b', arrow: { en: 'job = zero article', ne: 'पेसा = खाली' }, pos: 'top', align: 'left' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi is a student and Jonas is an engineer.',
              ne: 'लक्ष्मी विद्यार्थी हुन् र जोनस इन्जिनियर हुन्।',
            },
          },
        ],
        scene: 'job-interview',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Zero article after sein / werden',
            ne: 'sein र werden पछि आर्टिकल नलाग्ने ठाउँ',
          },
          headers: [
            { label: { en: 'Category', ne: 'समूह' } },
            { label: { en: 'German (zero article!)', ne: 'जर्मन (आर्टिकल बिना!)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Job' }, { text: 'Sie ist Ärztin. / Er wird Lehrer.', tone: 'b' }],
            [{ text: 'Nationality' }, { text: 'Ich bin Nepalesin. / Er ist Deutscher.', tone: 'b' }],
            [{ text: 'Role' }, { text: 'Hannah ist Musikerin.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Great news for Nepali speakers: Nepali also drops the article for jobs (ऊ डाक्टर हो) — so say "Er ist Arzt", never "Er ist ein Arzt"! (You only add ein/eine if you add an adjective: "Sie ist eine gute Ärztin".)',
          ne: 'नेपाली बोल्नेलाई सजिलो: नेपालीमा जस्तै ("ऊ डाक्टर हो") जर्मनमा पनि पेसामा आर्टिकल लाग्दैन — "Er ist Arzt" भन्नुहोस्, अंग्रेजीजस्तो "Er ist ein Arzt" नभन्नुहोस्! (तर एड्जेक्टिभ थप्दा चाहिँ लाग्छ: "Sie ist eine gute Ärztin"।)',
        },
        moreExamples: [
          {
            parts: [{ text: 'Frau Weber ist ' }, { text: 'Lehrerin', tone: 'b' }, { text: ' an einer Sprachschule.' }],
            gloss: { en: 'Ms. Weber is a teacher at a language school.', ne: 'श्रीमती वेबर भाषा स्कुलमा शिक्षिका हुनुहुन्छ।' },
          },
          {
            parts: [{ text: 'Lukas wird nächstes Jahr ' }, { text: 'Arzt', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Lukas is becoming a doctor next year.', ne: 'लुकास अर्को वर्ष डाक्टर बन्दैछन्।' },
          },
          {
            parts: [{ text: 'Ich bin ' }, { text: 'Nepalesin', tone: 'b' }, { text: ' und studiere in München.' }],
            gloss: { en: 'I am Nepali and study in Munich.', ne: 'म नेपाली हुँ र म्युनिखमा पढ्छु।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was machst du beruflich, Tobias?' }],
            gloss: { en: 'What do you do for work, Tobias?', ne: 'तोबियास, तिमी के काम गर्छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich bin ' }, { text: 'Programmierer', tone: 'b' }, { text: '. Und meine Schwester ist ' }, { text: 'Architektin', tone: 'b' }, { text: '.' }],
            gloss: { en: 'I am a programmer. And my sister is an architect.', ne: 'म प्रोग्रामर हुँ। अनि मेरी दिदी आर्किटेक्ट हुन्।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Nullartikel: Getränke, Stoffe & allgemeine Plurale',
          en: 'No article for uncounted food, drinks, and general plurals',
          ne: 'पेय, खानेकुरा र सामान्य प्लुरलमा पनि आर्टिकल पर्दैन',
        },
        explain: {
          en: 'Leave the article out when talking about uncounted food, drinks, materials, or things in general.',
          ne: 'नगनिएका खानेकुरा, पेय पदार्थ, वस्तु वा सामान्य प्लुरल कुरा गर्दा अगाडि आर्टिकल नराख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Morgens trinke ich ' },
              { text: 'Tee', tone: 'b', arrow: { en: 'uncounted drink', ne: 'नगनिएको पेय' }, align: 'right' },
              { text: ' und esse ' },
              { text: 'Brot', tone: 'b', arrow: { en: 'uncounted food', ne: 'नगनिएको खाना' }, pos: 'top', align: 'left' },
              { text: '.' },
            ],
            gloss: {
              en: 'In the morning I drink tea and eat bread.',
              ne: 'बिहान म चिया पिउँछु र पाउरोटी खान्छु।',
            },
          },
          {
            parts: [
              { text: 'Kinder', tone: 'b', arrow: { en: 'general plural', ne: 'सामान्य प्लुरल' }, align: 'right' },
              { text: ' mögen ' },
              { text: 'Eis', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Children like ice cream.',
              ne: 'बच्चाहरूलाई आइसक्रिम मन पर्छ।',
            },
          },
        ],
        scene: 'restaurant-table',
        sceneTone: 'b',
        memo: {
          en: 'You also drop the article with uncounted words like Zeit (time), Hunger (hunger), and Lust (mood): say "Ich habe heute Zeit!" or "Ich habe Hunger!", never "Ich habe eine Zeit"!',
          ne: 'Zeit (समय), Hunger (भोक) र Lust (मन) सँग पनि आर्टिकल नराख्नुहोस्: "Ich habe heute Zeit!" र "Ich habe Hunger!" भन्नुहोस्, "Ich habe eine Zeit" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Wir trinken gern ' }, { text: 'Wasser', tone: 'b' }, { text: ' mit Zitrone.' }],
            gloss: { en: 'We like drinking water with lemon.', ne: 'हामी कागती हालेको पानी पिउन मन पराउँछौँ।' },
          },
          {
            parts: [{ text: 'Ich habe leider wenig ' }, { text: 'Zeit', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Unfortunately I have little time.', ne: 'दुःखको कुरा, मसँग थोरै मात्र समय छ।' },
          },
          {
            parts: [{ text: 'Bücher', tone: 'b' }, { text: ' sind oft ein schönes Geschenk.' }],
            gloss: { en: 'Books are often a nice gift.', ne: 'किताबहरू प्रायः राम्रो उपहार हुन्छन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Möchtest du ' }, { text: 'Kaffee', tone: 'b' }, { text: ' oder ' }, { text: 'Tee', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Would you like coffee or tea?', ne: 'तिमी कफी पिउँछौ कि चिया?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Gern ' }, { text: 'Tee', tone: 'b' }, { text: ' mit ' }, { text: 'Milch', tone: 'b' }, { text: ', danke!' }],
            gloss: { en: 'Tea with milk please, thanks!', ne: 'दूध हालेको चिया, धन्यवाद!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use ein or eine for a first mention, then switch to der, die, or das once known (Das ist ein Kaffee. Der Kaffee ist heiß.).',
        'Drop the article after sein and werden for jobs and nationalities (Ich bin Studentin und er ist Arzt.).',
        'Drop the article for uncounted food, drinks, and general plurals (Ich trinke Wasser und Kinder mögen Eis.).',
      ],
      ne: [
        'पहिलो पटक चिनाउँदा ein वा eine र चिनिसकेपछि der, die वा das लगाउनुहोस् (Das ist ein Kaffee. Der Kaffee ist heiß.)।',
        'sein र werden पछि पेसा र राष्ट्रियतामा आर्टिकल नराख्नुहोस् (Ich bin Studentin und er ist Arzt.)।',
        'नगनिएका खानेकुरा, पेय र सामान्य प्लुरलमा पनि आर्टिकल पर्दैन (Ich trinke Wasser und Kinder mögen Eis.)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'New or already known?', ne: 'नयाँ कि चिनिसकेको?' },
        instruction: { en: 'Tap ein/eine for a first mention or der/die/das when it is already known.', ne: 'पहिलो पटकमा ein/eine र चिनिसकेको कुरामा der/die/das छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Das ist ein Tisch.',
          options: ['Der', 'Ein'],
          circled: 'Der',
          after: 'Tisch ist aus Holz.',
        },
        slashItems: [
          { id: '015-s1', before: 'Dort steht', options: ['ein', 'eine'], correct: 'eine', after: 'Lampe. Die Lampe ist schön.' },
          { id: '015-s2', before: 'Ich habe ein Buch.', options: ['Das', 'Ein'], correct: 'Das', after: 'Buch ist sehr lustig.' },
          { id: '015-s3', before: 'Hier ist', options: ['ein', 'eine'], correct: 'ein', after: 'Café. Das Café ist gemütlich.' },
          { id: '015-s4', before: 'Das sind', options: ['—', 'eine'], correct: '—', after: 'Bücher aus der Bibliothek.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Article or zero article?', ne: 'आर्टिकल लाग्छ कि लाग्दैन?' },
        instruction: { en: 'Choose — when German drops the article.', ne: 'जर्मनमा आर्टिकल नलाग्ने ठाउँमा — छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Lakshmi ist',
          options: ['—', 'eine'],
          circled: '—',
          after: 'Studentin.',
        },
        slashItems: [
          { id: '015-s5', before: 'Jonas wird bald', options: ['—', 'ein'], correct: '—', after: 'Ingenieur.' },
          { id: '015-s6', before: 'Ich trinke morgens gern', options: ['—', 'eine'], correct: '—', after: 'Milch.' },
          { id: '015-s7', before: 'Frau Weber ist', options: ['—', 'eine'], correct: '—', after: 'Ärztin.' },
          { id: '015-s8', before: 'Schau, das ist', options: ['ein', '—'], correct: 'ein', after: 'tolles Foto.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Switch from ein/eine to der/die/das', ne: 'ein/eine बाट der/die/das मा बदल्नुहोस्' },
        instruction: { en: 'Complete the second sentence with der, die, or das + the noun.', ne: 'दोस्रो वाक्यमा der, die वा das सँग नाउन लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Das ist ein Kaffee.',
          cue: 'Kaffee',
          answer: 'Der Kaffee',
          after: 'ist heiß.',
        },
        transformItems: [
          { id: '015-t1', before: 'Das ist eine Tasche.', cue: 'Tasche', accepted: ['Die Tasche'], displayAnswer: 'Die Tasche', after: 'ist neu.' },
          { id: '015-t2', before: 'Hier steht ein Stuhl.', cue: 'Stuhl', accepted: ['Der Stuhl'], displayAnswer: 'Der Stuhl', after: 'ist bequem.' },
          { id: '015-t3', before: 'Das ist ein Handy.', cue: 'Handy', accepted: ['Das Handy'], displayAnswer: 'Das Handy', after: 'ist teuer.' },
          { id: '015-t4', before: 'Dort ist eine Bäckerei.', cue: 'Bäckerei', accepted: ['Die Bäckerei', 'Die Baeckerei'], displayAnswer: 'Die Bäckerei', after: 'ist offen.' },
        ],
      },
    ],
    yourTurn: {
      id: '015-own',
      cue: {
        en: 'Write two short sentences: introduce one thing with ein/eine, then describe it with der/die/das.',
        ne: 'दुईवटा छोटा वाक्य लेख्नुहोस्: पहिलोमा ein/eine ले चिनाउनुहोस्, दोस्रोमा der/die/das ले वर्णन गर्नुहोस्।',
      },
      example: 'Das ist ein Kaffee. Der Kaffee ist sehr gut.',
      placeholder: {
        en: 'e.g. Das ist eine Tasche. Die Tasche ist blau.',
        ne: 'जस्तै: Das ist eine Tasche. Die Tasche ist blau.',
      },
      checkRule: {
        groups: [
          ['\\b(?:ein|eine|einen)\\b'],
          ['\\b(?:der|die|das|den)\\b'],
        ],
        minWords: 5,
        hint: {
          en: 'Use ein or eine first, then refer back to the same noun with der, die, or das.',
          ne: 'पहिलो वाक्यमा ein वा eine र दोस्रोमा der, die वा das प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Nice flow! That ein -> der switch sounds completely natural.',
          ne: 'एकदम स्वाभाविक! ein बाट der मा जाने यो तरिका पूरै प्राकृतिक सुनिन्छ।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 016 — Negation: nicht vs. kein (Grundregeln)
  // =========================================================================
  {
    id: '016',
    number: 16,
    sectionId: 2,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Negation: nicht vs. kein (Grundregeln)',
    enTitle: "Saying 'not' with nicht vs. 'no' with kein",
    neTitle: 'होइन र छैन: nicht र kein बीचको फरक',
    enSubtitle: 'Use kein to cancel a noun with ein or no article; use nicht for verbs, adjectives, and specific nouns.',
    neSubtitle: "नाउनसँग 'छैन/कुनै होइन' भन्न kein, र भर्ब, एड्जेक्टिभ वा तोकिएको नाउनसँग nicht चलाउनुहोस्।",
    patternPreview: 'Ich habe kein Auto. · Ich wohne nicht in Berlin.',
    sourceRef: 'A-Grammatik §7.3.1, §2.4',
    thumbScene: 'excuse-vs-sorry',
    searchTerms: "016 16 a1 negation: nicht vs. kein (grundregeln) saying 'not' with nicht vs. 'no' with kein होइन र छैन: nicht र kein बीचको फरक use kein to cancel a noun with ein or no article; use nicht for verbs, adjectives, and specific nouns. नाउनसँग 'छैन/कुनै होइन' भन्न kein, र भर्ब, एड्जेक्टिभ वा तोकिएको नाउनसँग nicht चलाउनुहोस्। ich habe kein auto. · ich wohne nicht in berlin. a-grammatik §7.3.1, §2.4",
    colorKey: {
      aLabel: {
        en: 'kein (cancels nouns: no / not a)',
        ne: 'kein (नाउनसँग: छैन / कुनै होइन)',
      },
      bLabel: {
        en: 'nicht (cancels verbs & qualities)',
        ne: 'nicht (भर्ब र गुणसँग: होइन)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'kein / keine / keinen: Nomen verneinen',
          en: 'Use kein to cancel nouns with ein or no article',
          ne: 'ein वा आर्टिकल बिनाको नाउन काट्न kein लगाउनुहोस्',
        },
        explain: {
          en: 'Whenever a noun takes ein/eine or no article at all, replace it with kein, keine, or keinen — never write "nicht ein".',
          ne: 'जुन नाउनसँग ein/eine वा शून्य आर्टिकल आउँछ, त्यसलाई नेगेटिभ बनाउँदा सीधा kein, keine वा keinen लगाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich habe ' },
              { text: 'kein', tone: 'a', arrow: { en: 'replaces ein', ne: 'ein को सट्टा' }, align: 'right' },
              { text: ' Auto und ' },
              { text: 'keine', tone: 'a', arrow: { en: 'no article -> keine', ne: 'आर्टिकल बिना -> keine' }, pos: 'top', align: 'left' },
              { text: ' Zeit.' },
            ],
            gloss: {
              en: 'I have no car and no time.',
              ne: 'मसँग गाडी छैन र समय पनि छैन।',
            },
          },
        ],
        scene: 'grocery-checkout',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Positive noun -> negative with kein',
            ne: 'सकारात्मक नाउन -> kein सँग नकारात्मक',
          },
          headers: [
            { label: { en: 'Positive', ne: 'सकारात्मक' } },
            { label: { en: 'Negative (kein)', ne: 'नकारात्मक (kein)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Das ist ein Problem.' }, { text: 'Das ist kein Problem.', tone: 'a' }],
            [{ text: 'Ich habe eine Schwester.' }, { text: 'Ich habe keine Schwester.', tone: 'a' }],
            [{ text: 'Ich habe Zeit. (die Zeit)' }, { text: 'Ich habe keine Zeit.', tone: 'a' }],
            [{ text: 'Er trinkt Kaffee. (der Kaffee, Akk)' }, { text: 'Er trinkt keinen Kaffee.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Nepali puts negation right on the verb (मसँग गाडी छैन), so learners often accidentally say "nicht ein Auto". Remember: German ALWAYS fuses ein + nicht into kein — never say "nicht ein Auto"!',
          ne: 'नेपालीमा भर्बमै छैन जोडिन्छ (मसँग गाडी छैन), त्यसैले धेरैले गल्तीले "nicht ein Auto" भन्छन्। याद राख्नुहोस्: जर्मनमा ein + nicht मिलेर सधैँ kein बन्छ — "nicht ein Auto" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Das ist ' }, { text: 'kein', tone: 'a' }, { text: ' Problem!' }],
            gloss: { en: 'That is no problem!', ne: 'त्यो केही समस्या होइन!' },
          },
          {
            parts: [{ text: 'Lakshmi isst ' }, { text: 'kein', tone: 'a' }, { text: ' Fleisch.' }],
            gloss: { en: 'Lakshmi does not eat meat.', ne: 'लक्ष्मी मासु खाँदिनन्।' },
          },
          {
            parts: [{ text: 'Wir haben heute ' }, { text: 'keine', tone: 'a' }, { text: ' Hausaufgaben.' }],
            gloss: { en: 'We have no homework today.', ne: 'आज हाम्रो होमवर्क छैन।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du ein Fahrrad, Jonas?' }],
            gloss: { en: 'Do you have a bicycle, Jonas?', ne: 'जोनस, तिमीसँग साइकल छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Nein, ich habe ' }, { text: 'kein', tone: 'a' }, { text: ' Fahrrad. Ich fahre U-Bahn.' }],
            gloss: { en: 'No, I have no bicycle. I take the subway.', ne: 'अहँ, मसँग साइकल छैन। म मेट्रो चढ्छु।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'nicht: Verben, Adjektive & bestimmte Nomen',
          en: 'Use nicht for verbs, adjectives, places, and specific nouns',
          ne: 'भर्ब, एड्जेक्टिभ, ठाउँ र तोकिएको नाउनमा nicht लगाउनुहोस्',
        },
        explain: {
          en: 'Use nicht to negate an action, a describing word, a name, or a noun that already has der/die/das or mein/dein.',
          ne: 'काम (भर्ब), गुण (एड्जेक्टिभ), नाम, ठाउँ वा der/die/das/mein सँग आएको तोकिएको नाउन काट्न nicht प्रयोग गर्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich wohne ' },
              { text: 'nicht', tone: 'b', arrow: { en: 'before place', ne: 'ठाउँअघि' }, align: 'right' },
              { text: ' in Berlin.' },
            ],
            gloss: {
              en: 'I do not live in Berlin.',
              ne: 'म बर्लिनमा बस्दिनँ।',
            },
          },
          {
            parts: [
              { text: 'Das Wetter ist heute ' },
              { text: 'nicht', tone: 'b', arrow: { en: 'before adjective', ne: 'एड्जेक्टिभअघि' }, pos: 'top', align: 'left' },
              { text: ' kalt.' },
            ],
            gloss: {
              en: 'The weather is not cold today.',
              ne: 'आज मौसम चिसो छैन।',
            },
          },
        ],
        scene: 'excuse-vs-sorry',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Where nicht belongs in simple A1 sentences',
            ne: 'सरल A1 वाक्यमा nicht राख्ने ठाउँ',
          },
          headers: [
            { label: { en: 'What you cancel', ne: 'के काट्ने हो' } },
            { label: { en: 'German sentence', ne: 'जर्मन वाक्य' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'An adjective' }, { text: 'Der Film ist nicht langweilig.', tone: 'b' }],
            [{ text: 'A place / preposition' }, { text: 'Lena arbeitet nicht im Büro.', tone: 'b' }],
            [{ text: 'A noun with der / mein' }, { text: 'Das ist nicht mein Buch.', tone: 'b' }],
            [{ text: 'The whole verb' }, { text: 'Tobias kommt heute nicht.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Notice the word order: nicht sits right BEFORE adjectives, places, and mein/der nouns, and goes to the END when negating the whole verb ("Ich schlafe nicht").',
          ne: 'क्रम याद राख्नुहोस्: एड्जेक्टिभ, ठाउँ र mein/der नाउनभन्दा ठीक अगाडि nicht आउँछ, र पूरै भर्ब काट्दा अन्त्यतिर जान्छ ("Ich schlafe nicht")।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Das ist ' }, { text: 'nicht', tone: 'b' }, { text: ' meine Tasche.' }],
            gloss: { en: 'That is not my bag.', ne: 'त्यो मेरो झोला होइन।' },
          },
          {
            parts: [{ text: 'Hannah kommt heute ' }, { text: 'nicht', tone: 'b' }, { text: ' zur Party.' }],
            gloss: { en: 'Hannah is not coming to the party today.', ne: 'हन्ना आज पार्टीमा आउँदिनन्।' },
          },
          {
            parts: [{ text: 'Ich verstehe das Wort ' }, { text: 'nicht', tone: 'b' }, { text: '.' }],
            gloss: { en: 'I do not understand the word.', ne: 'मैले यो शब्द बुझिनँ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Ist das dein Schlüssel?' }],
            gloss: { en: 'Is that your key?', ne: 'यो तिम्रो चाबी हो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Nein, das ist ' }, { text: 'nicht', tone: 'b' }, { text: ' mein Schlüssel. Meiner ist rot.' }],
            gloss: { en: 'No, that is not my key. Mine is red.', ne: 'अहँ, त्यो मेरो चाबी होइन। मेरो रातो छ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Der 2-Sekunden-Test: kein oder nicht?',
          en: 'The 2-second test to never mix up kein and nicht',
          ne: 'kein कि nicht? २ सेकेन्डमा छुट्याउने तरिका',
        },
        explain: {
          en: 'Ask one quick question: does the positive version have ein/eine or zero article before a noun? Yes -> kein. Everything else -> nicht.',
          ne: 'एउटा छिटो प्रश्न सोध्नुहोस्: सकारात्मक वाक्यमा नाउनअघि ein/eine वा खाली ठाउँ छ? छ भने kein, बाँकी सबैमा nicht।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich habe ' },
              { text: 'keinen', tone: 'a', arrow: { en: 'no + noun', ne: 'नाउनसँग kein' }, align: 'right' },
              { text: ' Hunger und ich bin ' },
              { text: 'nicht', tone: 'b', arrow: { en: 'not + adjective', ne: 'एड्जेक्टिभसँग nicht' }, pos: 'top', align: 'left' },
              { text: ' müde.' },
            ],
            gloss: {
              en: 'I am not hungry and I am not tired.',
              ne: 'मलाई भोक लागेको छैन र म थाकेको पनि छैन।',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'a',
        memo: {
          en: 'Watch "Hunger haben" vs. "müde sein": Hunger is a noun (zero article -> keinen Hunger), while müde is an adjective (nicht müde)!',
          ne: '"Hunger haben" र "müde sein" को फरक हेर्नुहोस्: Hunger नाउन भएकाले "keinen Hunger", तर müde एड्जेक्टिभ भएकाले "nicht müde" हुन्छ!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Das ist ' }, { text: 'kein', tone: 'a' }, { text: ' Tee, das ist Kaffee.' }],
            gloss: { en: 'That is not tea, that is coffee.', ne: 'त्यो चिया होइन, कफी हो।' },
          },
          {
            parts: [{ text: 'Das ist ' }, { text: 'nicht', tone: 'b' }, { text: ' der Tee von Lena.' }],
            gloss: { en: "That is not Lena's tea.", ne: 'त्यो लेनाको चिया होइन।' },
          },
          {
            parts: [{ text: 'Wir haben ' }, { text: 'kein', tone: 'a' }, { text: ' Geld dabei, aber wir sind ' }, { text: 'nicht', tone: 'b' }, { text: ' gestresst.' }],
            gloss: { en: 'We have no cash on us, but we are not stressed.', ne: 'अहिले हामीसँग पैसा छैन, तर हामी तनावमा छैनौँ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Möchtest du noch Kuchen?' }],
            gloss: { en: 'Would you like more cake?', ne: 'तिमी अझै केक खान्छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Danke, ich habe ' }, { text: 'keinen', tone: 'a' }, { text: ' Hunger mehr. Der Kuchen ist ' }, { text: 'nicht', tone: 'b' }, { text: ' zu süß — echt lecker!' }],
            gloss: { en: 'Thanks, I am not hungry anymore. The cake is not too sweet — really tasty!', ne: 'धन्यवाद, मलाई अब भोक छैन। केक धेरै गुलियो छैन — एकदम मीठो छ!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use kein, keine, or keinen for nouns that take ein, eine, or no article (Ich habe kein Auto und keine Zeit.).',
        'Use nicht for verbs, adjectives, places, names, and nouns with der or mein (Ich wohne nicht in Berlin.).',
        'Never write nicht ein — German always fuses them into kein (Das ist kein Problem.).',
      ],
      ne: [
        'ein, eine वा आर्टिकल बिनाको नाउन काट्न kein, keine वा keinen प्रयोग गर्नुहोस् (Ich habe kein Auto und keine Zeit.)।',
        'भर्ब, एड्जेक्टिभ, ठाउँ, नाम र der वा mein भएका नाउनसँग nicht चलाउनुहोस् (Ich wohne nicht in Berlin.)।',
        'जर्मनमा कहिल्यै nicht ein नलेख्नुहोस् — सधैँ एउटै शब्द kein बन्छ (Das ist kein Problem.)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right form of kein', ne: 'kein को सही रूप छान्नुहोस्' },
        instruction: { en: 'Tap kein, keine, or keinen to match each noun.', ne: 'नाउनअनुसार मिल्ने kein, keine वा keinen छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich habe',
          options: ['kein', 'keine', 'keinen'],
          circled: 'keine',
          after: 'Zeit.',
        },
        slashItems: [
          { id: '016-s1', before: 'Das ist', options: ['kein', 'keine', 'keinen'], correct: 'kein', after: 'Problem.' },
          { id: '016-s2', before: 'Lakshmi trinkt', options: ['kein', 'keine', 'keinen'], correct: 'keinen', after: 'Kaffee.' },
          { id: '016-s3', before: 'Wir haben', options: ['kein', 'keine', 'keinen'], correct: 'keine', after: 'Geschwister.' },
          { id: '016-s4', before: 'Jonas hat', options: ['kein', 'keine', 'keinen'], correct: 'kein', after: 'Auto.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Choose nicht or kein', ne: 'nicht कि kein छान्नुहोस्' },
        instruction: { en: 'Decide whether each sentence needs nicht or a form of kein.', ne: 'हरेक वाक्यमा nicht लाग्छ कि kein को रूप लाग्छ छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Das Wetter ist',
          options: ['nicht', 'kein'],
          circled: 'nicht',
          after: 'warm.',
        },
        slashItems: [
          { id: '016-s5', before: 'Das ist', options: ['nicht', 'kein'], correct: 'nicht', after: 'mein Handy.' },
          { id: '016-s6', before: 'Ich esse', options: ['nicht', 'kein'], correct: 'kein', after: 'Fleisch.' },
          { id: '016-s7', before: 'Tobias wohnt', options: ['nicht', 'kein'], correct: 'nicht', after: 'in Hamburg.' },
          { id: '016-s8', before: 'Wir haben heute', options: ['nicht', 'keine'], correct: 'keine', after: 'Lust.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Make the sentence negative', ne: 'वाक्यलाई नकारात्मक बनाउनुहोस्' },
        instruction: { en: 'Rewrite the highlighted part with nicht or kein/keine.', ne: 'दिएको भागलाई nicht वा kein/keine राखेर नकारात्मक बनाउनुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich habe',
          cue: 'ein Fahrrad',
          answer: 'kein Fahrrad',
          after: '.',
        },
        transformItems: [
          { id: '016-t1', before: 'Das ist', cue: 'ein Problem', accepted: ['kein Problem'], displayAnswer: 'kein Problem', after: '.' },
          { id: '016-t2', before: 'Wir haben', cue: 'Zeit', accepted: ['keine Zeit'], displayAnswer: 'keine Zeit', after: '.' },
          { id: '016-t3', before: 'Der Tee ist', cue: 'heiß', accepted: ['nicht heiß', 'nicht heiss'], displayAnswer: 'nicht heiß', after: '.' },
          { id: '016-t4', before: 'Lena wohnt', cue: 'in Köln', accepted: ['nicht in Köln', 'nicht in Koeln'], displayAnswer: 'nicht in Köln', after: '.' },
        ],
      },
    ],
    yourTurn: {
      id: '016-own',
      cue: {
        en: 'Write one short negative sentence about yourself using kein/keine/keinen or nicht.',
        ne: 'आफ्नो बारेमा kein/keine/keinen वा nicht राखेर एउटा छोटो नकारात्मक वाक्य लेख्नुहोस्।',
      },
      example: 'Ich habe kein Auto und wohne nicht in Berlin.',
      placeholder: {
        en: 'e.g. Ich trinke keinen Kaffee und ich bin nicht müde.',
        ne: 'जस्तै: Ich trinke keinen Kaffee und ich bin nicht müde.',
      },
      checkRule: {
        groups: [
          ['\\b(?:kein|keine|keinen|nicht)\\b'],
          ['\\b(?:ich|du|er|sie|es|wir|ihr|das|der|die|mein|meine|dein|deine|sein|seine|unser|unsere|jonas|lena|lakshmi|tobias|hannah|lukas|mia|ben|bin|bist|ist|sind|habe|hast|hat|haben|wohne|wohnst|wohnt|wohnen|trinke|trinkst|trinkt|trinken|esse|isst|essen|komme|kommst|kommt|kommen|arbeite|arbeitet|verstehe|versteht|mag|möchte|moechte|brauche|braucht|schlafe|schläft|schlaeft|fahre|fährt|faehrt)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Use kein/keine/keinen before a noun or nicht for a verb, adjective, or place.',
          ne: 'नाउनअघि kein/keine/keinen वा भर्ब/एड्जेक्टिभ/ठाउँसँग nicht प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Clean negation! Saying it aloud helps the kein vs. nicht reflex.',
          ne: 'एकदम सफा नेगेटिभ वाक्य! मुखले भन्दा kein र nicht को बानी छिटो बस्छ।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 017 — Nominativ: Subjekt & sein / werden / bleiben
  // =========================================================================
  {
    id: '017',
    number: 17,
    sectionId: 2,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Nominativ: Subjekt & sein / werden / bleiben',
    enTitle: "Nominativ: the doer & the 'equals' case",
    neTitle: 'Nominativ: काम गर्ने सब्जेक्टको केस',
    enSubtitle: 'Recognize the default subject case (Wer oder was?) and the 3 verbs that keep both sides Nominativ.',
    neSubtitle: 'सब्जेक्ट चिन्नुहोस् (को वा के?) र sein, werden, bleiben पछि पनि Nominativ नै रहने नियम बुझ्नुहोस्।',
    patternPreview: 'Der Kurs ist super. · Das bleibt ein Geheimnis.',
    sourceRef: 'A-Grammatik §2.3',
    thumbScene: 'classroom-campus',
    searchTerms: "017 17 a1 nominativ: subjekt & sein / werden / bleiben nominativ: the doer & the 'equals' case nominativ: काम गर्ने सब्जेक्टको केस recognize the default subject case (wer oder was?) and the 3 verbs that keep both sides nominativ. सब्जेक्ट चिन्नुहोस् (को वा के?) र sein, werden, bleiben पछि पनि nominativ नै रहने नियम बुझ्नुहोस्। der kurs ist super. · das bleibt ein geheimnis. a-grammatik §2.3",
    colorKey: {
      aLabel: {
        en: 'Subject (Wer oder was?)',
        ne: 'सब्जेक्ट (को / के?)',
      },
      bLabel: {
        en: 'Equals verbs (sein, werden, bleiben)',
        ne: 'बराबरी भर्ब (sein, werden, bleiben)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Wer oder was? — Das Subjekt im Nominativ',
          en: 'Nominativ is the default dictionary form for the subject',
          ne: 'Nominativ भनेको काम गर्ने सब्जेक्टको सामान्य रूप हो',
        },
        explain: {
          en: 'Nominativ is the base form you already know (der, die, das, die / ein, eine, ein) — use it for whoever does or is the sentence.',
          ne: 'तपाईँले सिकिसकेको सामान्य रूप (der, die, das / ein, eine, ein) नै Nominativ हो — यो वाक्यमा काम गर्ने सब्जेक्टको लागि प्रयोग हुन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Kurs', tone: 'a', arrow: { en: 'subject (Wer/Was?)', ne: 'सब्जेक्ट (को/के?)' }, align: 'right' },
              { text: ' beginnt um neun Uhr.' },
            ],
            gloss: {
              en: 'The course starts at nine o’clock.',
              ne: 'कोर्स नौ बजे सुरु हुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Ein Freund', tone: 'a', arrow: { en: 'Nominativ doer', ne: 'Nominativ कर्ता' }, align: 'right' },
              { text: ' besucht uns heute.' },
            ],
            gloss: {
              en: 'A friend is visiting us today.',
              ne: 'एक जना साथी आज हामीलाई भेट्न आउँदैछ।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Nominativ articles (the dictionary form)',
            ne: 'Nominativ आर्टिकल (सामान्य रूप)',
          },
          headers: [
            { label: { en: 'Gender', ne: 'जेन्डर' } },
            { label: { en: 'Known (the)', ne: 'तोकिएको' }, tone: 'a' },
            { label: { en: 'New (a/an)', ne: 'नयाँ' }, tone: 'a' },
            { label: { en: 'Negative', ne: 'नकारात्मक' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'masculine' }, { text: 'der Lehrer', tone: 'a' }, { text: 'ein Lehrer', tone: 'a' }, { text: 'kein Lehrer', tone: 'a' }],
            [{ text: 'feminine' }, { text: 'die Lehrerin', tone: 'a' }, { text: 'eine Lehrerin', tone: 'a' }, { text: 'keine Lehrerin', tone: 'a' }],
            [{ text: 'neuter' }, { text: 'das Kind', tone: 'a' }, { text: 'ein Kind', tone: 'a' }, { text: 'kein Kind', tone: 'a' }],
            [{ text: 'plural' }, { text: 'die Kinder', tone: 'a' }, { text: '— Kinder', tone: 'a' }, { text: 'keine Kinder', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Think of Nominativ as the plain "zero-tag" subject in Nepali (no -लाई attached). The verb always agrees with the Nominativ subject!',
          ne: 'Nominativ लाई नेपालीको सामान्य सब्जेक्टजस्तै बुझ्नुहोस् — यसमा -लाई जोडिँदैन। वाक्यको भर्ब सधैँ यही Nominativ सब्जेक्टअनुसार बदलिन्छ।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Die Lehrerin', tone: 'a' }, { text: ' erklärt die Regel klar.' }],
            gloss: { en: 'The teacher explains the rule clearly.', ne: 'शिक्षिकाले नियम प्रस्टसँग बुझाउनुहुन्छ।' },
          },
          {
            parts: [{ text: 'Der Zug', tone: 'a' }, { text: ' fährt heute pünktlich ab.' }],
            gloss: { en: 'The train departs on time today.', ne: 'आज ट्रेन ठीक समयमा छुट्छ।' },
          },
          {
            parts: [{ text: 'Mein Bruder', tone: 'a' }, { text: ' kocht leckere Momos.' }],
            gloss: { en: 'My brother cooks tasty momos.', ne: 'मेरो भाइ मीठो म:म पकाउँछ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wer kommt heute zum Lernen?' }],
            gloss: { en: 'Who is coming to study today?', ne: 'आज पढ्न को आउँदैछ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ein Freund', tone: 'a' }, { text: ' aus meinem Kurs kommt um fünf.' }],
            gloss: { en: 'A friend from my course is coming at five.', ne: 'मेरो कोर्सको एक जना साथी पाँच बजे आउँदैछ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'sein, werden, bleiben = beide Seiten Nominativ!',
          en: 'Three "equals" verbs keep BOTH sides in Nominativ',
          ne: 'sein, werden र bleiben पछि पनि Nominativ नै रहन्छ!',
        },
        explain: {
          en: 'Treat sein (be), werden (become), and bleiben (stay) like an equals sign (=): the noun after them stays Nominativ, even when masculine!',
          ne: 'sein (हुनु), werden (बन्नु) र bleiben (रहनु) लाई बराबरी चिह्न (=) जस्तै मान्नुहोस् — यिनीहरू पछाडि आउने नाउन पनि Nominativ मै रहन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Tobias', tone: 'a' },
              { text: ' ' },
              { text: 'ist', tone: 'b', arrow: { en: 'equals verb (=)', ne: 'बराबरी भर्ब (=)' }, pos: 'top', align: 'center' },
              { text: ' ' },
              { text: 'mein bester Freund', tone: 'a', arrow: { en: 'still Nominativ!', ne: 'अझै Nominativ!' }, align: 'left' },
              { text: '.' },
            ],
            gloss: {
              en: 'Tobias is my best friend.',
              ne: 'तोबियास मेरो सबैभन्दा मिल्ने साथी हो।',
            },
          },
          {
            parts: [
              { text: 'Das', tone: 'a' },
              { text: ' ' },
              { text: 'bleibt', tone: 'b', arrow: { en: 'stays (=)', ne: 'रहन्छ (=)' }, align: 'right' },
              { text: ' ' },
              { text: 'ein Geheimnis', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'That stays a secret.',
              ne: 'यो कुरा गोप्य नै रहन्छ।',
            },
          },
        ],
        scene: 'compliment-smile',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Both sides of sein / werden / bleiben stay Nominativ',
            ne: 'sein / werden / bleiben को दुवैतिर Nominativ',
          },
          headers: [
            { label: { en: 'Left (Nominativ)', ne: 'बायाँ (Nominativ)' }, tone: 'a' },
            { label: { en: 'Equals verb', ne: 'बराबरी भर्ब' }, tone: 'b' },
            { label: { en: 'Right (still Nominativ!)', ne: 'दायाँ (अझै Nominativ!)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Er', tone: 'a' }, { text: 'ist', tone: 'b' }, { text: 'ein guter Koch.', tone: 'a' }],
            [{ text: 'Lukas', tone: 'a' }, { text: 'wird', tone: 'b' }, { text: 'ein toller Arzt.', tone: 'a' }],
            [{ text: 'Das', tone: 'a' }, { text: 'bleibt', tone: 'b' }, { text: 'der beste Plan.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Huge trap avoided: after sein, werden, and bleiben, masculine der/ein NEVER turns into den/einen — say "Er ist mein Freund", never "Er ist meinen Freund"!',
          ne: 'यो गल्तीबाट जोगिनुहोस्: sein, werden र bleiben पछि der/ein कहिल्यै den/einen बन्दैन — "Er ist mein Freund" भन्नुहोस्, "Er ist meinen Freund" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Das ' }, { text: 'ist', tone: 'b' }, { text: ' ' }, { text: 'ein super Tipp', tone: 'a' }, { text: '!' }],
            gloss: { en: 'That is a super tip!', ne: 'यो एकदम राम्रो टिप हो!' },
          },
          {
            parts: [{ text: 'Jonas ' }, { text: 'wird', tone: 'b' }, { text: ' ' }, { text: 'ein guter Lehrer', tone: 'a' }, { text: '.' }],
            gloss: { en: 'Jonas will become a good teacher.', ne: 'जोनस राम्रो शिक्षक बन्नेछ।' },
          },
          {
            parts: [{ text: 'Dieser Tag ' }, { text: 'bleibt', tone: 'b' }, { text: ' ' }, { text: 'ein echtes Highlight', tone: 'a' }, { text: '.' }],
            gloss: { en: 'This day remains a real highlight.', ne: 'यो दिन साँच्चै यादगार रहनेछ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wer ' }, { text: 'ist', tone: 'b' }, { text: ' ' }, { text: 'der Mann', tone: 'a' }, { text: ' neben Lena?' }],
            gloss: { en: 'Who is the man next to Lena?', ne: 'लेनाको छेउको मान्छे को हो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Das ' }, { text: 'ist', tone: 'b' }, { text: ' ' }, { text: 'mein Cousin', tone: 'a' }, { text: ' Ben.' }],
            gloss: { en: 'That is my cousin Ben.', ne: 'ऊ मेरो कजिन बेन हो।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Subjekt finden — auch nach dem Verb!',
          en: 'Spot the subject even when word order flips',
          ne: 'वाक्यको क्रम पल्टिँदा पनि सब्जेक्ट सजिलै चिन्नुहोस्',
        },
        explain: {
          en: 'When time or place moves into slot 1, the Nominativ subject sits right after the verb — ask "Wer oder was + verb?" to spot it every time.',
          ne: 'समय वा ठाउँ पहिलो ठाउँमा आउँदा सब्जेक्ट भर्बपछाडि सर्छ — "को वा के + भर्ब?" सोधेर तुरुन्तै सब्जेक्ट चिन्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Heute besucht ' },
              { text: 'der Arzt', tone: 'a', arrow: { en: 'subject after verb!', ne: 'भर्बपछिको सब्जेक्ट!' }, align: 'right' },
              { text: ' den Patienten.' },
            ],
            gloss: {
              en: 'Today the doctor is visiting the patient.',
              ne: 'आज डाक्टरले बिरामीलाई भेट्नुहुन्छ।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'a',
        memo: {
          en: 'Slot 1 is NOT always the subject in German! Look at the article: der marks the doer (Nominativ), while den marks the target (Akkusativ).',
          ne: 'जर्मनमा पहिलो शब्द सधैँ सब्जेक्ट हुँदैन! आर्टिकल हेर्नुहोस्: der ले काम गर्ने सब्जेक्ट जनाउँछ, र den ले असर पर्ने अब्जेक्ट जनाउँछ।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Morgens trinkt ' }, { text: 'mein Vater', tone: 'a' }, { text: ' immer schwarzen Tee.' }],
            gloss: { en: 'In the morning my father always drinks black tea.', ne: 'बिहान मेरो बुबा सधैँ कालो चिया पिउनुहुन्छ।' },
          },
          {
            parts: [{ text: 'Am Samstag kocht ' }, { text: 'der Nachbar', tone: 'a' }, { text: ' für alle.' }],
            gloss: { en: 'On Saturday the neighbor cooks for everyone.', ne: 'शनिबार छिमेकीले सबैको लागि खाना पकाउनुहुन्छ।' },
          },
          {
            parts: [{ text: 'Im Sommer scheint ' }, { text: 'die Sonne', tone: 'a' }, { text: ' bis spät abends.' }],
            gloss: { en: 'In summer the sun shines until late in the evening.', ne: 'गर्मीमा बेलुका अबेरसम्म घाम लाग्छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Müssen wir noch lange warten?' }],
            gloss: { en: 'Do we still have to wait long?', ne: 'हामीले अझै धेरै बेर कुर्नुपर्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Nein! In zwei Minuten kommt ' }, { text: 'der Bus', tone: 'a' }, { text: '.' }],
            gloss: { en: 'No! The bus is coming in two minutes.', ne: 'पर्दैन! दुई मिनेटमा बस आउँछ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use the dictionary Nominativ form der, die, das, ein, eine for the subject who does the action (Der Kurs beginnt um neun.).',
        'Keep BOTH sides Nominativ after the three equals verbs sein, werden, and bleiben (Tobias ist mein bester Freund.).',
        'Ask Wer oder was plus the verb to spot the subject even when time or place sits in slot 1 (Heute kommt der Bus pünktlich.).',
      ],
      ne: [
        'वाक्यमा काम गर्ने सब्जेक्टको लागि सामान्य Nominativ रूप der, die, das, ein, eine प्रयोग गर्नुहोस् (Der Kurs beginnt um neun.)।',
        'sein, werden र bleiben पछि पनि Nominativ नै रहन्छ, कहिल्यै den/einen हुँदैन (Tobias ist mein bester Freund.)।',
        'समय वा ठाउँ अगाडि आउँदा पनि "को/के + भर्ब?" सोधेर सब्जेक्ट चिन्नुहोस् (Heute kommt der Bus pünktlich.)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the Nominativ subject', ne: 'Nominativ सब्जेक्ट छान्नुहोस्' },
        instruction: { en: 'Tap the correct Nominativ form for each subject.', ne: 'हरेक सब्जेक्टको लागि सही Nominativ रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Der', 'Den'],
          circled: 'Der',
          after: 'Kurs macht Spaß.',
        },
        slashItems: [
          { id: '017-s1', before: '', options: ['Ein', 'Einen'], correct: 'Ein', after: 'Freund ruft mich gerade an.' },
          { id: '017-s2', before: 'Heute fährt', options: ['der', 'den'], correct: 'der', after: 'Zug pünktlich ab.' },
          { id: '017-s3', before: '', options: ['Mein', 'Meinen'], correct: 'Mein', after: 'Bruder wohnt in Bonn.' },
          { id: '017-s4', before: 'Hier liegt', options: ['kein', 'keinen'], correct: 'kein', after: 'Stift.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Keep Nominativ after sein, werden, bleiben', ne: 'sein, werden, bleiben पछि Nominativ नै राख्नुहोस्' },
        instruction: { en: 'Tap the Nominativ form after each equals verb.', ne: 'बराबरी भर्बपछाडि मिल्ने Nominativ रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Jonas ist',
          options: ['mein', 'meinen'],
          circled: 'mein',
          after: 'bester Freund.',
        },
        slashItems: [
          { id: '017-s5', before: 'Das bleibt', options: ['ein', 'einen'], correct: 'ein', after: 'guter Plan.' },
          { id: '017-s6', before: 'Lukas wird', options: ['ein', 'einen'], correct: 'ein', after: 'toller Lehrer.' },
          { id: '017-s7', before: 'Herr Klein ist', options: ['der', 'den'], correct: 'der', after: 'Chef hier.' },
          { id: '017-s8', before: 'Das ist', options: ['kein', 'keinen'], correct: 'kein', after: 'Fehler.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Move the time word to slot 1', ne: 'समयको शब्द पहिलो ठाउँमा सार्नुहोस्' },
        instruction: { en: 'Start with the cue word and keep the Nominativ subject right after the verb.', ne: 'संकेत शब्दबाट सुरु गरेर भर्बपछि Nominativ सब्जेक्ट राख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Der Kurs beginnt heute.',
          cue: 'Heute',
          answer: 'Heute beginnt der Kurs',
          after: '.',
        },
        transformItems: [
          { id: '017-t1', before: 'Der Zug kommt gleich.', cue: 'Gleich', accepted: ['Gleich kommt der Zug'], displayAnswer: 'Gleich kommt der Zug', after: '.' },
          { id: '017-t2', before: 'Mein Vater kocht sonntags.', cue: 'Sonntags', accepted: ['Sonntags kocht mein Vater'], displayAnswer: 'Sonntags kocht mein Vater', after: '.' },
          { id: '017-t3', before: 'Ein Freund kommt morgen.', cue: 'Morgen', accepted: ['Morgen kommt ein Freund'], displayAnswer: 'Morgen kommt ein Freund', after: '.' },
          { id: '017-t4', before: 'Der Film startet um acht.', cue: 'Um acht', accepted: ['Um acht startet der Film', 'Um 8 startet der Film'], displayAnswer: 'Um acht startet der Film', after: '.' },
        ],
      },
    ],
    yourTurn: {
      id: '017-own',
      cue: {
        en: 'Write one Nominativ sentence using ist, wird, or bleibt with der, ein, or mein.',
        ne: 'ist, wird वा bleibt र der, ein वा mein प्रयोग गरेर एउटा Nominativ वाक्य लेख्नुहोस्।',
      },
      example: 'Jonas ist mein bester Freund aus dem Deutschkurs.',
      placeholder: {
        en: 'e.g. Das bleibt ein guter Plan.',
        ne: 'जस्तै: Das bleibt ein guter Plan.',
      },
      checkRule: {
        groups: [
          ['\\b(?:bin|bist|ist|sind|seid|werde|wirst|wird|werden|werdet|bleibe|bleibst|bleibt|bleiben)\\b'],
          ['\\b(?:der|die|das|ein|eine|mein|meine|dein|deine|sein|seine|ihr|ihre|unser|unsere|euer|eure|kein|keine)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Use ist, wird, or bleibt and keep the noun in Nominativ (der, ein, mein).',
          ne: 'ist, wird वा bleibt सँगै Nominativ रूप (der, ein, mein) प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Exact Nominativ! Both sides of sein/werden/bleiben match cleanly.',
          ne: 'एकदम सही Nominativ! sein/werden/bleiben को दुवैतिर राम्रोसँग मिल्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 018 — Akkusativ: das direkte Objekt (der -> den)
  // =========================================================================
  {
    id: '018',
    number: 18,
    sectionId: 2,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Akkusativ: das direkte Objekt (der -> den)',
    enTitle: 'Akkusativ: the direct target — only der changes!',
    neTitle: 'Akkusativ: सीधा असर पर्ने अब्जेक्ट (der -> den मात्र!)',
    enSubtitle: 'Spot when a noun is the direct target (Wen oder was?) and switch masculine der -> den, ein -> einen.',
    neSubtitle: 'भर्बको सीधा असर पर्ने अब्जेक्टमा der -> den र ein -> einen मात्र बदलिन्छ, अरू उस्तै रहन्छ।',
    patternPreview: 'der -> den · ein -> einen · kein -> keinen (die/das/Plural stay!)',
    sourceRef: 'A-Grammatik §2.3, §1.6.1',
    thumbScene: 'restaurant-table',
    searchTerms: '018 18 a1 akkusativ: das direkte objekt (der -> den) akkusativ: the direct target — only der changes! akkusativ: सीधा असर पर्ने अब्जेक्ट (der -> den मात्र!) spot when a noun is the direct target (wen oder was?) and switch masculine der -> den, ein -> einen. भर्बको सीधा असर पर्ने अब्जेक्टमा der -> den र ein -> einen मात्र बदलिन्छ, अरू उस्तै रहन्छ। der -> den · ein -> einen · kein -> keinen (die/das/plural stay!) a-grammatik §2.3, §1.6.1',
    colorKey: {
      aLabel: {
        en: 'Nominativ (doer: der / ein)',
        ne: 'सब्जेक्ट (der / ein)',
      },
      bLabel: {
        en: 'Akkusativ (target: den / einen)',
        ne: 'अब्जेक्ट (den / einen)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Nur maskulin ändert sich: der -> den, ein -> einen',
          en: 'Easy relief: ONLY masculine changes in Akkusativ',
          ne: 'सजिलो नियम: Akkusativ मा der मात्र den बन्छ!',
        },
        explain: {
          en: 'When a noun is the direct target of an action (Wen oder was?), die, das, and plural die stay identical — ONLY masculine switches to -en.',
          ne: 'जब नाउनमा भर्बको सीधा असर पर्छ (कसलाई वा केलाई?), die, das र प्लुरल die पटक्कै बदलिँदैनन् — खाली der मात्र den (र ein -> einen) बन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich', tone: 'a', arrow: { en: 'doer (Nom)', ne: 'कर्ता (Nom)' }, align: 'right' },
              { text: ' bestelle ' },
              { text: 'einen Kaffee', tone: 'b', arrow: { en: 'der -> einen!', ne: 'der बाट einen!' }, pos: 'top', align: 'center' },
              { text: ' und ein Wasser.' },
            ],
            gloss: {
              en: 'I am ordering a coffee and a water.',
              ne: 'म एउटा कफी र एउटा पानी अर्डर गर्दैछु।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi', tone: 'a' },
              { text: ' sucht ' },
              { text: 'den Schlüssel', tone: 'b', arrow: { en: 'der -> den!', ne: 'der बाट den!' }, align: 'left' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi is looking for the key.',
              ne: 'लक्ष्मी चाबी खोजिरहेकी छिन्।',
            },
          },
        ],
        scene: 'restaurant-table',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Nominativ vs. Akkusativ — spot the ONE row that changes',
            ne: 'Nominativ र Akkusativ — बदलिने एउटै लाइन हेर्नुहोस्',
          },
          headers: [
            { label: { en: 'Gender', ne: 'जेन्डर' } },
            { label: { en: 'Nominativ (doer)', ne: 'Nominativ (कर्ता)' }, tone: 'a' },
            { label: { en: 'Akkusativ (target)', ne: 'Akkusativ (अब्जेक्ट)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'masculine (CHANGES!)' }, { text: 'der / ein / kein', tone: 'a' }, { text: 'den / einen / keinen', tone: 'b' }],
            [{ text: 'feminine (same)' }, { text: 'die / eine / keine', tone: 'a' }, { text: 'die / eine / keine', tone: 'b' }],
            [{ text: 'neuter (same)' }, { text: 'das / ein / kein', tone: 'a' }, { text: 'das / ein / kein', tone: 'b' }],
            [{ text: 'plural (same)' }, { text: 'die / — / keine', tone: 'a' }, { text: 'die / — / keine', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali marks human or specific direct targets with -लाई (मैले भाइलाई देखेँ). German does the exact same job on the article, and only masculine flips: "Ich sehe den Bruder", not "Ich sehe der Bruder"!',
          ne: 'नेपालीमा सीधा असर पर्ने मान्छे वा तोकिएको वस्तुमा -लाई लाग्छ (मैले भाइलाई देखेँ)। जर्मनमा त्यो काम आर्टिकलले गर्छ र der मात्र den बन्छ: "Ich sehe den Bruder" भन्नुहोस्, "Ich sehe der Bruder" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Wir brauchen ' }, { text: 'einen Tisch', tone: 'b' }, { text: ' für vier Personen.' }],
            gloss: { en: 'We need a table for four people.', ne: 'हामीलाई चार जनाको लागि एउटा टेबुल चाहिन्छ।' },
          },
          {
            parts: [{ text: 'Jonas hat ' }, { text: 'keinen Hund', tone: 'b' }, { text: ', aber eine Katze.' }],
            gloss: { en: 'Jonas has no dog, but a cat.', ne: 'जोनससँग कुकुर छैन, तर एउटा बिरालो छ।' },
          },
          {
            parts: [{ text: 'Lena liest ' }, { text: 'den Artikel', tone: 'b' }, { text: ' sehr schnell.' }],
            gloss: { en: 'Lena reads the article very fast.', ne: 'लेना यो लेख एकदम छिटो पढ्छिन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was möchtest du bestellen?' }],
            gloss: { en: 'What would you like to order?', ne: 'तिमी के अर्डर गर्छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich nehme ' }, { text: 'einen Apfelsaft', tone: 'b' }, { text: ' und ' }, { text: 'einen Salat', tone: 'b' }, { text: '.' }],
            gloss: { en: 'I will have an apple juice and a salad.', ne: 'म एउटा स्याउको जुस र एउटा सलाद लिन्छु।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Häufige Akkusativ-Verben & es gibt',
          en: 'Everyday action verbs and es gibt take Akkusativ',
          ne: 'दैनिक एक्सन भर्ब र es gibt ले Akkusativ लिन्छन्',
        },
        explain: {
          en: 'Almost all everyday action verbs (haben, kaufen, essen, trinken, brauchen, suchen, finden, sehen, besuchen) plus es gibt trigger Akkusativ.',
          ne: 'haben, kaufen, essen, trinken, brauchen, suchen, finden, sehen, besuchen जस्ता लगभग सबै एक्सन भर्ब र es gibt पछि Akkusativ आउँछ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Mann', tone: 'a', arrow: { en: 'subject (Nom)', ne: 'सब्जेक्ट (Nom)' }, align: 'right' },
              { text: ' kauft ' },
              { text: 'den Apfel', tone: 'b', arrow: { en: 'object (Akk)', ne: 'अब्जेक्ट (Akk)' }, pos: 'top', align: 'left' },
              { text: '.' },
            ],
            gloss: {
              en: 'The man buys the apple.',
              ne: 'ती मान्छेले स्याउ किन्छन्।',
            },
          },
          {
            parts: [
              { text: 'Hier gibt es ' },
              { text: 'einen Park', tone: 'b', arrow: { en: 'es gibt + Akk!', ne: 'es gibt पछि Akk!' }, align: 'left' },
              { text: '.' },
            ],
            gloss: {
              en: 'There is a park here.',
              ne: 'यहाँ एउटा पार्क छ।',
            },
          },
        ],
        scene: 'grocery-checkout',
        sceneTone: 'a',
        memo: {
          en: 'Watch out for "es gibt": es is already the subject, so the thing that exists is ALWAYS Akkusativ! Say "Hier gibt es einen Supermarkt", never "Hier gibt es ein Supermarkt"!',
          ne: '"es gibt" मा ध्यान दिनुहोस्: es पहिले नै सब्जेक्ट हो, त्यसैले त्यसपछि आउने शब्द सधैँ Akkusativ हुन्छ! "Hier gibt es einen Supermarkt" भन्नुहोस्, "Hier gibt es ein Supermarkt" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'In der Stadt gibt es ' }, { text: 'einen Markt', tone: 'b' }, { text: '.' }],
            gloss: { en: 'There is a market in town.', ne: 'सहरमा एउटा बजार छ।' },
          },
          {
            parts: [{ text: 'Tobias besucht am Wochenende ' }, { text: 'einen Freund', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Tobias is visiting a friend on the weekend.', ne: 'तोबियास विकेन्डमा एक जना साथीलाई भेट्दैछ।' },
          },
          {
            parts: [{ text: 'Ich finde ' }, { text: 'den Film', tone: 'b' }, { text: ' richtig spannend.' }],
            gloss: { en: 'I find the movie really exciting.', ne: 'मलाई यो फिल्म साँच्चै रमाइलो लाग्यो।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Gibt es hier in der Nähe ' }, { text: 'einen Bäcker', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Is there a bakery nearby?', ne: 'यहाँ नजिकै कुनै बेकरी छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, gleich um die Ecke gibt es ' }, { text: 'einen super Bäcker', tone: 'b' }, { text: '!' }],
            gloss: { en: 'Yes, right around the corner there is a great bakery!', ne: 'अँ, ठीक कुनापछाडि एउटा गजबको बेकरी छ!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Zeitangaben im Akkusativ: jeden Tag, diesen Monat',
          en: 'Time spans without a preposition take Akkusativ',
          ne: 'प्रिपोजिसन नभएको समय बताउँदा पनि Akkusativ लाग्छ',
        },
        explain: {
          en: 'Specific time phrases used without a preposition (every day, this month, next Monday, a whole day) also take the masculine -en ending.',
          ne: 'अगाडि प्रिपोजिसन नराखी समय बताउँदा (हरेक दिन, यो महिना, पूरै दिन) पनि der-शब्दमा -en लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich lerne ' },
              { text: 'jeden Tag', tone: 'b', arrow: { en: 'no prep -> Akk!', ne: 'प्रिपोजिसन छैन -> Akk!' }, align: 'right' },
              { text: ' eine Stunde Deutsch.' },
            ],
            gloss: {
              en: 'I study German for one hour every day.',
              ne: 'म हरेक दिन एक घण्टा जर्मन पढ्छु।',
            },
          },
        ],
        scene: 'afternoon-park',
        sceneTone: 'b',
        memo: {
          en: 'No preposition before Tag, Morgen, Abend, or Monat? Add -en: say "jeden Morgen" and "diesen Monat", not "jeder Morgen"!',
          ne: 'Tag, Morgen, Abend वा Monat अगाडि प्रिपोजिसन छैन भने -en जोड्नुहोस्: "jeden Morgen" र "diesen Monat" भन्नुहोस्, "jeder Morgen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Wir bleiben ' }, { text: 'einen ganzen Tag', tone: 'b' }, { text: ' in Dresden.' }],
            gloss: { en: 'We are staying a whole day in Dresden.', ne: 'हामी ड्रेस्डेनमा पूरै एक दिन बस्छौँ।' },
          },
          {
            parts: [{ text: 'Hannah joggt ' }, { text: 'jeden Morgen', tone: 'b' }, { text: ' im Park.' }],
            gloss: { en: 'Hannah jogs in the park every morning.', ne: 'हन्ना हरेक बिहान पार्कमा जगिङ गर्छिन्।' },
          },
          {
            parts: [{ text: 'Diesen Monat', tone: 'b' }, { text: ' habe ich viele Prüfungen.' }],
            gloss: { en: 'This month I have many exams.', ne: 'यो महिना मेरा धेरै परीक्षाहरू छन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Übst du wirklich ' }, { text: 'jeden Abend', tone: 'b' }, { text: ' Vokabeln?' }],
            gloss: { en: 'Do you really practice vocabulary every evening?', ne: 'तिमी साँच्चै हरेक बेलुका शब्दहरू अभ्यास गर्छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, ' }, { text: 'jeden Tag', tone: 'b' }, { text: ' zehn Minuten — das hilft echt viel!' }],
            gloss: { en: 'Yes, ten minutes every day — that helps a ton!', ne: 'अँ, हरेक दिन दस मिनेट — यसले धेरै मद्दत गर्छ!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'In Akkusativ, die, das, and plural die never change — ONLY masculine switches to -en (der -> den, ein -> einen, kein -> keinen).',
        'Everyday action verbs and es gibt always trigger Akkusativ (Ich kaufe einen Apfel und hier gibt es einen Park.).',
        'Time spans without a preposition also take Akkusativ (Ich lerne jeden Tag Deutsch.).',
      ],
      ne: [
        'Akkusativ मा die, das र प्लुरल die बदलिँदैनन् — खाली der मात्र den र ein -> einen बन्छ (der -> den, ein -> einen, kein -> keinen)।',
        'दैनिक एक्सन भर्ब र es gibt पछि सधैँ Akkusativ लाग्छ (Ich kaufe einen Apfel und hier gibt es einen Park.)।',
        'प्रिपोजिसन नभएको समय बताउँदा पनि Akkusativ नै लाग्छ (Ich lerne jeden Tag Deutsch.)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Nominativ or Akkusativ?', ne: 'Nominativ कि Akkusativ?' },
        instruction: { en: 'Tap the right article for each direct object.', ne: 'हरेक अब्जेक्टको लागि मिल्ने सही आर्टिकल छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich trinke',
          options: ['ein', 'einen'],
          circled: 'einen',
          after: 'Kaffee.',
        },
        slashItems: [
          { id: '018-s1', before: 'Lakshmi sucht', options: ['der', 'den'], correct: 'den', after: 'Schlüssel.' },
          { id: '018-s2', before: 'Hier gibt es', options: ['ein', 'einen'], correct: 'einen', after: 'Supermarkt.' },
          { id: '018-s3', before: 'Lena liest', options: ['das', 'den'], correct: 'das', after: 'Buch.' },
          { id: '018-s4', before: 'Wir haben', options: ['kein', 'keinen'], correct: 'keinen', after: 'Garten.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Put the noun into Akkusativ', ne: 'नाउनलाई Akkusativ मा बदल्नुहोस्' },
        instruction: { en: 'Rewrite each masculine noun in Akkusativ after the verb.', ne: 'भर्बपछाडि आउने der-नाउनलाई Akkusativ मा लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich kaufe',
          cue: 'der Apfel',
          answer: 'den Apfel',
          after: '.',
        },
        transformItems: [
          { id: '018-t1', before: 'Jonas trinkt', cue: 'ein Tee', accepted: ['einen Tee'], displayAnswer: 'einen Tee', after: '.' },
          { id: '018-t2', before: 'Wir brauchen', cue: 'ein Tisch', accepted: ['einen Tisch'], displayAnswer: 'einen Tisch', after: '.' },
          { id: '018-t3', before: 'Ich habe', cue: 'kein Hund', accepted: ['keinen Hund'], displayAnswer: 'keinen Hund', after: '.' },
          { id: '018-t4', before: 'Hannah besucht', cue: 'der Bruder', accepted: ['den Bruder'], displayAnswer: 'den Bruder', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Time phrases in Akkusativ', ne: 'Akkusativ मा समय बताउनुहोस्' },
        instruction: { en: 'Change the masculine time cue into Akkusativ.', ne: 'दिइएको समय संकेतलाई Akkusativ मा बदल्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich übe',
          cue: 'jeder Tag',
          answer: 'jeden Tag',
          after: '.',
        },
        transformItems: [
          { id: '018-t5', before: 'Lukas joggt', cue: 'jeder Morgen', accepted: ['jeden Morgen'], displayAnswer: 'jeden Morgen', after: '.' },
          { id: '018-t6', before: 'Wir bleiben', cue: 'ein Tag', accepted: ['einen Tag'], displayAnswer: 'einen Tag', after: 'in Wien.' },
          { id: '018-t7', before: 'Ich lese', cue: 'jeder Abend', accepted: ['jeden Abend'], displayAnswer: 'jeden Abend', after: 'ein Kapitel.' },
          { id: '018-t8', before: 'Sie arbeitet', cue: 'dieser Monat', accepted: ['diesen Monat'], displayAnswer: 'diesen Monat', after: 'viel.' },
        ],
      },
    ],
    yourTurn: {
      id: '018-own',
      cue: {
        en: 'Write one short sentence with an action verb (haben, kaufen, trinken, suchen, sehen) plus den, einen, or keinen.',
        ne: 'कुनै एक्सन भर्ब (haben, kaufen, trinken, suchen, sehen) र den, einen वा keinen राखेर एउटा छोटो वाक्य लेख्नुहोस्।',
      },
      example: 'Ich trinke morgens einen Kaffee und lese den Text.',
      placeholder: {
        en: 'e.g. Ich kaufe heute einen Apfel und suche den Schlüssel.',
        ne: 'जस्तै: Ich kaufe heute einen Apfel und suche den Schlüssel.',
      },
      checkRule: {
        groups: [
          ['\\b(?:den|einen|keinen|meinen|deinen|seinen|ihren|unseren|euren|jeden|diesen)\\b'],
          ['(?:^|[^a-zäöüß])(?:habe|hast|hat|haben|habt|kaufe|kaufst|kauft|kaufen|trinke|trinkst|trinkt|trinken|suche|suchst|sucht|suchen|sehe|siehst|sieht|sehen|brauche|brauchst|braucht|brauchen|esse|isst|essen|lese|liest|lesen|nehme|nimmst|nimmt|nehmen|finde|findest|findet|finden|bestelle|bestellst|bestellt|bestellen|besuche|besuchst|besucht|besuchen|gibt|lerne|lernst|lernt|lernen|jogge|joggt|bleibe|bleibst|bleibt|bleiben|übe|übst|übt|üben|uebe|uebst|uebt|ueben|mag|magst|mögen|moegen|möchte|möchtest|moechte|moechtest|kenne|kennst|kennt|kennen|liebe|liebst|liebt|lieben)(?=$|[^a-zäöüß])'],
        ],
        minWords: 4,
        hint: {
          en: 'Include an action verb and a masculine Akkusativ form like den, einen, or keinen.',
          ne: 'एउटा एक्सन भर्ब र den, einen वा keinen जस्तो Akkusativ रूप प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Awesome! That masculine -en ending is now working smoothly.',
          ne: 'गजब! der बाट den/einen बनाउने तरिका राम्रोसँग मिल्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 019 — Possessivartikel: mein, dein, sein, ihr, unser, euer, Ihr
  // =========================================================================
  {
    id: '019',
    number: 19,
    sectionId: 2,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Possessivartikel: mein, dein, sein, ihr, unser, euer, Ihr',
    enTitle: 'Saying who owns what: my, your, his, her, our, their',
    neTitle: 'कसको सामान हो? mein, dein, sein, ihr, unser',
    enSubtitle: 'Pick the base word from the owner, then add the exact same endings as ein / eine / einen.',
    neSubtitle: 'मालिक हेरेर mein/dein/sein छान्नुहोस्, अनि अगाडिको नाउनअनुसार ein/eine/einen जस्तै अन्त्य थप्नुहोस्।',
    patternPreview: 'mein Vater / meine Mutter / meinen Bruder · euer -> eure',
    sourceRef: 'A-Grammatik §2.5',
    thumbScene: 'home-living',
    searchTerms: '019 19 a1 possessivartikel: mein, dein, sein, ihr, unser, euer, ihr saying who owns what: my, your, his, her, our, their कसको सामान हो? mein, dein, sein, ihr, unser pick the base word from the owner, then add the exact same endings as ein / eine / einen. मालिक हेरेर mein/dein/sein छान्नुहोस्, अनि अगाडिको नाउनअनुसार ein/eine/einen जस्तै अन्त्य थप्नुहोस्। mein vater / meine mutter / meinen bruder · euer -> eure a-grammatik §2.5',
    colorKey: {
      aLabel: {
        en: 'Base = who owns it (sein / ihr)',
        ne: 'मालिक को हो (sein / ihr)',
      },
      bLabel: {
        en: 'Ending = gender & case of the thing',
        ne: 'अन्त्य = सामानको जेन्डर र केस',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Wer besitzt es? mein, dein, sein, ihr, unser, euer, Ihr',
          en: 'Step 1: pick the base word from the owner',
          ne: 'पहिलो कदम: मालिक को हो हेरेर मूल शब्द छान्नुहोस्',
        },
        explain: {
          en: 'Choose the stem purely from who owns the thing: ich -> mein, du -> dein, er/es -> sein, sie (she) -> ihr, wir -> unser, ihr -> euer, sie/Sie -> ihr/Ihr.',
          ne: 'सामानको मालिक को हो भनेर मूल शब्द छान्नुहोस्: ich -> mein, du -> dein, er/es -> sein, sie (उनी) -> ihr, wir -> unser, ihr -> euer, sie/Sie -> ihr/Ihr।',
        },
        heroes: [
          {
            parts: [
              { text: 'Jonas zeigt ' },
              { text: 'sein', tone: 'a', arrow: { en: 'his (Jonas)', ne: 'उसको (जोनस)' }, align: 'right' },
              { text: 'e', tone: 'b' },
              { text: ' Tasche und Lakshmi zeigt ' },
              { text: 'ihr', tone: 'a', arrow: { en: 'her (Lakshmi)', ne: 'उनको (लक्ष्मी)' }, pos: 'top', align: 'left' },
              { text: ' Foto.' },
            ],
            gloss: {
              en: 'Jonas shows his bag and Lakshmi shows her photo.',
              ne: 'जोनसले आफ्नो झोला देखाउँछ र लक्ष्मीले आफ्नो फोटो देखाउँछिन्।',
            },
          },
        ],
        scene: 'home-living',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Match every pronoun to its owner base word',
            ne: 'हरेक प्रोनाउनको मालिक शब्द',
          },
          headers: [
            { label: { en: 'Owner', ne: 'मालिक' } },
            { label: { en: 'Base word', ne: 'मूल शब्द' }, tone: 'a' },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'ich / du' }, { text: 'mein / dein', tone: 'a' }, { text: 'mein Handy, dein Buch' }],
            [{ text: 'er, es / sie (she)' }, { text: 'sein / ihr', tone: 'a' }, { text: 'sein Vater, ihr Bruder' }],
            [{ text: 'wir / ihr (you all)' }, { text: 'unser / euer', tone: 'a' }, { text: 'unser Haus, euer Kurs' }],
            [{ text: 'sie (they) / Sie (polite)' }, { text: 'ihr / Ihr', tone: 'a' }, { text: 'ihr Auto, Ihr Koffer' }],
          ],
        },
        memo: {
          en: 'Watch sein (his) vs. ihr (her): the base depends ONLY on the owner! So "Jonas\'s mother" is "seine Mutter" (his -> sein, mother -> -e), never "ihre Mutter"!',
          ne: 'sein र ihr नझुक्किनुहोस्: मूल शब्द मालिकअनुसार मात्र छानिन्छ! जोनसकी आमा भन्न "seine Mutter" हुन्छ (जोनस केटा -> sein, आमा -> -e), "ihre Mutter" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Das ist ' }, { text: 'mein', tone: 'a' }, { text: ' Vater und das ist ' }, { text: 'mein', tone: 'a' }, { text: 'e', tone: 'b' }, { text: ' Mutter.' }],
            gloss: { en: 'This is my father and this is my mother.', ne: 'उहाँ मेरो बुबा हुनुहुन्छ र उहाँ मेरी आमा हुनुहुन्छ।' },
          },
          {
            parts: [{ text: 'Lena liebt ' }, { text: 'ihr', tone: 'a' }, { text: ' Fahrrad.' }],
            gloss: { en: 'Lena loves her bicycle.', ne: 'लेनालाई आफ्नो साइकल धेरै मन पर्छ।' },
          },
          {
            parts: [{ text: 'Frau Weber, ist das ' }, { text: 'Ihr', tone: 'a' }, { text: ' Regenschirm?' }],
            gloss: { en: 'Ms. Weber, is that your umbrella?', ne: 'श्रीमती वेबर, यो तपाईँको छाता हो?' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Ist das ' }, { text: 'dein', tone: 'a' }, { text: ' Rucksack?' }],
            gloss: { en: 'Is that your backpack?', ne: 'यो तिम्रो ब्याग हो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Nein, das ist der Rucksack von Tobias — also ' }, { text: 'sein', tone: 'a' }, { text: ' Rucksack!' }],
            gloss: { en: "No, that is Tobias's backpack — so his backpack!", ne: 'अहँ, त्यो तोबियासको ब्याग हो — उसको ब्याग!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Endung wie ein: mein / meine / meinen',
          en: 'Step 2: add the exact ein-word endings for the owned noun',
          ne: 'दोस्रो कदम: सामानको जेन्डर र केसअनुसार -e वा -en थप्नुहोस्',
        },
        explain: {
          en: 'Once you pick the owner base, snap on the exact same ending as ein: nothing for der/das Nominativ, -e for die/plural, and -en for masculine Akkusativ.',
          ne: 'मूल शब्द छानेपछि अगाडिको सामानअनुसार ein जस्तै अन्त्य जोड्नुहोस्: die र प्लुरलमा -e, अनि der-अब्जेक्ट (Akkusativ) मा -en।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich besuche ' },
              { text: 'mein', tone: 'a' },
              { text: 'en', tone: 'b', arrow: { en: 'der + Akk -> -en', ne: 'der अब्जेक्टमा -en' }, align: 'right' },
              { text: ' Bruder und ' },
              { text: 'mein', tone: 'a' },
              { text: 'e', tone: 'b', arrow: { en: 'die -> -e', ne: 'die मा -e' }, pos: 'top', align: 'left' },
              { text: ' Schwester.' },
            ],
            gloss: {
              en: 'I am visiting my brother and my sister.',
              ne: 'म मेरो दाइ र मेरी बहिनीलाई भेट्न जाँदैछु।',
            },
          },
        ],
        scene: 'celebration-gift',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Endings follow the OWNED noun (same as ein/kein)',
            ne: 'अन्त्य सामानको नाउनअनुसार हुन्छ (ein/kein जस्तै)',
          },
          headers: [
            { label: { en: 'Owned noun', ne: 'सामान / नाउन' } },
            { label: { en: 'Nominativ', ne: 'Nominativ (कर्ता)' }, tone: 'a' },
            { label: { en: 'Akkusativ', ne: 'Akkusativ (अब्जेक्ट)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'der Bruder' }, { text: 'mein Bruder', tone: 'a' }, { text: 'meinen Bruder', tone: 'b' }],
            [{ text: 'die Schwester' }, { text: 'meine Schwester', tone: 'a' }, { text: 'meine Schwester', tone: 'b' }],
            [{ text: 'das Handy' }, { text: 'mein Handy', tone: 'a' }, { text: 'mein Handy', tone: 'b' }],
            [{ text: 'die Freunde (Pl.)' }, { text: 'meine Freunde', tone: 'a' }, { text: 'meine Freunde', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali changes मेरो/मेरी/मेरा to match the owned person too! German works the exact same way — just remember masculine Akkusativ adds -en: say "Ich suche meinen Schlüssel", not "Ich suche mein Schlüssel"!',
          ne: 'नेपालीमा पनि मेरो भाइ / मेरी बहिनी / मेरा साथी भनेर पछाडिको मान्छेअनुसार बदलिन्छ! जर्मनमा पनि त्यस्तै हो, खाली der-अब्जेक्टमा -en थप्न नबिर्सिनुहोस्: "Ich suche meinen Schlüssel" भन्नुहोस्, "Ich suche mein Schlüssel" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Lukas findet ' }, { text: 'sein', tone: 'a' }, { text: 'en', tone: 'b' }, { text: ' Pass nicht.' }],
            gloss: { en: 'Lukas cannot find his passport.', ne: 'लुकासले आफ्नो पासपोर्ट भेटाएन।' },
          },
          {
            parts: [{ text: 'Wir laden ' }, { text: 'unser', tone: 'a' }, { text: 'e', tone: 'b' }, { text: ' Nachbarn ein.' }],
            gloss: { en: 'We are inviting our neighbors.', ne: 'हामी आफ्ना छिमेकीहरूलाई बोलाउँदैछौँ।' },
          },
          {
            parts: [{ text: 'Hannah trägt ' }, { text: 'ihr', tone: 'a' }, { text: 'en', tone: 'b' }, { text: ' neuen Mantel.' }],
            gloss: { en: 'Hannah is wearing her new coat.', ne: 'हन्नाले आफ्नो नयाँ कोट लगाएकी छिन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wen besuchst du am Sonntag?' }],
            gloss: { en: 'Whom are you visiting on Sunday?', ne: 'आइतबार तिमी कसलाई भेट्न जान्छौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich besuche ' }, { text: 'mein', tone: 'a' }, { text: 'en', tone: 'b' }, { text: ' Onkel und ' }, { text: 'mein', tone: 'a' }, { text: 'e', tone: 'b' }, { text: ' Tante.' }],
            gloss: { en: 'I am visiting my uncle and my aunt.', ne: 'म मेरो काका र काकीलाई भेट्न जान्छु।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Achtung bei euer: euer -> eure / euren',
          en: 'The euer shortcut: drop the middle -e- with endings',
          ne: 'euer मा ध्यान दिनुहोस्: अन्त्य जोड्दा बीचको -e- हट्छ',
        },
        explain: {
          en: 'When euer (your, plural) takes an ending like -e or -en, drop the middle -e- so it stays smooth to say: eure, euren.',
          ne: 'euer (तिमीहरूको) मा -e वा -en अन्त्य जोडिँदा उच्चारण सजिलो बनाउन बीचको -e- हटेर eure र euren बन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ist das ' },
              { text: 'euer', tone: 'a', arrow: { en: 'no ending -> full euer', ne: 'अन्त्य छैन -> euer' }, align: 'right' },
              { text: ' Haus oder ' },
              { text: 'eur', tone: 'a' },
              { text: 'e', tone: 'b', arrow: { en: 'drops middle -e-!', ne: 'बीचको -e- हट्यो!' }, pos: 'top', align: 'left' },
              { text: ' Wohnung?' },
            ],
            gloss: {
              en: 'Is that your house or your apartment?',
              ne: 'त्यो तिमीहरूको घर हो कि फ्ल्याट हो?',
            },
          },
        ],
        scene: 'group-gathering',
        sceneTone: 'b',
        memo: {
          en: 'Say "eure Wohnung" and "euren Lehrer", never "euere Wohnung"! Meanwhile unser keeps its normal spelling: "unsere Wohnung" and "unseren Lehrer".',
          ne: '"eure Wohnung" र "euren Lehrer" भन्नुहोस्, "euere Wohnung" नलेख्नुहोस्! तर unser मा चाहिँ सामान्य नै रहन्छ: "unsere Wohnung" र "unseren Lehrer"।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Ich kenne ' }, { text: 'eur', tone: 'a' }, { text: 'en', tone: 'b' }, { text: ' Deutschlehrer.' }],
            gloss: { en: 'I know your German teacher.', ne: 'म तिमीहरूको जर्मन शिक्षकलाई चिन्छु।' },
          },
          {
            parts: [{ text: 'Kommen ' }, { text: 'eur', tone: 'a' }, { text: 'e', tone: 'b' }, { text: ' Freunde auch mit?' }],
            gloss: { en: 'Are your friends coming along too?', ne: 'तिमीहरूका साथीहरू पनि सँगै आउँछन्?' },
          },
          {
            parts: [{ text: 'Euer', tone: 'a' }, { text: ' Hund ist total süß!' }],
            gloss: { en: 'Your dog is totally cute!', ne: 'तिमीहरूको कुकुर एकदम क्युट छ!' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo liegt ' }, { text: 'eur', tone: 'a' }, { text: 'e', tone: 'b' }, { text: ' neue Wohnung?' }],
            gloss: { en: 'Where is your new apartment located?', ne: 'तिमीहरूको नयाँ फ्ल्याट कहाँ पर्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Direkt am Park! Wir zeigen euch morgen ' }, { text: 'unser', tone: 'a' }, { text: 'en', tone: 'b' }, { text: ' Balkon.' }],
            gloss: { en: 'Right by the park! Tomorrow we will show you our balcony.', ne: 'ठीक पार्कको छेउमा! भोलि तिमीहरूलाई हाम्रो बाल्कोनी देखाउँछौँ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Pick the base word strictly from the owner, like sein for his and ihr for her (Jonas zeigt seine Tasche; Lakshmi zeigt ihr Foto.).',
        'Add the same endings as ein to match the owned noun, including -en for masculine Akkusativ (Ich besuche meinen Bruder.).',
        'Drop the middle -e- in euer whenever an ending attaches (euer Haus -> eure Wohnung, euren Lehrer).',
      ],
      ne: [
        'सामानको मालिक हेरेर मूल शब्द छान्नुहोस्, जस्तै केटाको लागि sein र केटीको लागि ihr (Jonas zeigt seine Tasche; Lakshmi zeigt ihr Foto.)।',
        'अगाडिको नाउनको जेन्डर र केसअनुसार ein जस्तै अन्त्य जोड्नुहोस् (Ich besuche meinen Bruder.)।',
        'euer मा -e वा -en जोडिँदा बीचको -e- हटाउनुहोस् (euer Haus -> eure Wohnung, euren Lehrer)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Match the owner base word', ne: 'मालिकअनुसार मूल शब्द छान्नुहोस्' },
        instruction: { en: 'Tap the owner word that matches who owns it.', ne: 'सामानको मालिकसँग मिल्ने शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Tobias sucht',
          options: ['sein', 'ihr'],
          circled: 'sein',
          after: 'Handy.',
        },
        slashItems: [
          { id: '019-s1', before: 'Jonas hat eine kleine Schwester. Er liebt', options: ['seine', 'ihre'], correct: 'seine', after: 'Schwester sehr.' },
          { id: '019-s2', before: 'Lena wohnt in einer WG und zeigt uns', options: ['ihr', 'sein'], correct: 'ihr', after: 'Zimmer.' },
          { id: '019-s3', before: 'Ich habe mit Jonas eine Wohnung. Das ist', options: ['unsere', 'eure'], correct: 'unsere', after: 'Wohnung.' },
          { id: '019-s4', before: 'Guten Tag, Frau Weber!', options: ['Ihr', 'Dein'], correct: 'Ihr', after: 'Koffer steht hier.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Add the right gender & case ending', ne: 'सही जेन्डर र केस अन्त्य थप्नुहोस्' },
        instruction: { en: 'Combine the owner base and noun with the right ending.', ne: 'मालिक शब्द र नाउन मिलाएर सही अन्त्यसहित लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich besuche',
          cue: 'mein / Bruder',
          answer: 'meinen Bruder',
          after: '.',
        },
        transformItems: [
          { id: '019-t1', before: 'Das ist', cue: 'dein / Tasche', accepted: ['deine Tasche'], displayAnswer: 'deine Tasche', after: '.' },
          { id: '019-t2', before: 'Jonas sucht', cue: 'sein / Schlüssel', accepted: ['seinen Schlüssel', 'seinen Schluessel'], displayAnswer: 'seinen Schlüssel', after: '.' },
          { id: '019-t3', before: 'Wir lieben', cue: 'unser / Stadt', accepted: ['unsere Stadt'], displayAnswer: 'unsere Stadt', after: '.' },
          { id: '019-t4', before: 'Lakshmi ruft', cue: 'ihr / Vater', accepted: ['ihren Vater'], displayAnswer: 'ihren Vater', after: 'an.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Master euer -> eure / euren', ne: 'euer बाट eure / euren बनाउनुहोस्' },
        instruction: { en: 'Write the right form of euer + the noun.', ne: 'नाउनअनुसार euer को सही रूप लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Das ist',
          cue: 'euer / Haus',
          answer: 'euer Haus',
          after: '.',
        },
        transformItems: [
          { id: '019-t5', before: 'Wo ist', cue: 'euer / Wohnung', accepted: ['eure Wohnung'], displayAnswer: 'eure Wohnung', after: '?' },
          { id: '019-t6', before: 'Ich kenne', cue: 'euer / Lehrer', accepted: ['euren Lehrer'], displayAnswer: 'euren Lehrer', after: '.' },
          { id: '019-t7', before: 'Sind das', cue: 'euer / Freunde', accepted: ['eure Freunde'], displayAnswer: 'eure Freunde', after: '?' },
          { id: '019-t8', before: 'Wir suchen', cue: 'euer / Tisch', accepted: ['euren Tisch'], displayAnswer: 'euren Tisch', after: '.' },
        ],
      },
    ],
    yourTurn: {
      id: '019-own',
      cue: {
        en: 'Write one short sentence about a family member or object using mein, dein, sein, ihr, unser, or euer.',
        ne: 'mein, dein, sein, ihr, unser वा euer प्रयोग गरेर परिवार वा सामानको बारेमा एउटा छोटो वाक्य लेख्नुहोस्।',
      },
      example: 'Ich besuche am Sonntag meinen Bruder und meine Mutter.',
      placeholder: {
        en: 'e.g. Mein Vater wohnt in Nepal und meine Schwester studiert hier.',
        ne: 'जस्तै: Mein Vater wohnt in Nepal und meine Schwester studiert hier.',
      },
      checkRule: {
        groups: [
          ['\\b(?:mein|meine|meinen|dein|deine|deinen|sein|seine|seinen|ihr|ihre|ihren|unser|unsere|unseren|euer|eure|euren)\\b'],
          ['\\b(?:ich|du|wir|ihr|er|sie|es|das|ist|sind|wohnt|wohnen|besuche|besucht|liebe|liebt|suche|sucht|habe|hast|hat|haben|kenne|kennt|zeige|zeigt|finde|findet|rufe|ruft|trägt|traegt|laden|kommt|kommen|liegt|liegen|heißt|heisst|arbeitet|lernt|studiert|spielt|spielen|kocht|kochen|liest|lesen|trinkt|trinken|isst|essen|fährt|faehrt|fahren|geht|gehen|kauft|kaufen|nimmt|nehmen|braucht|brauchen|mag|mögen|moegen|sieht|sehen|hört|hoert|hören|hoeren|macht|machen|steht|stehen|schläft|schlaeft|schlafen|hilft|helfen|spricht|sprechen)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Include an owner word like mein/meine/meinen or sein/ihr/unser in a full sentence.',
          ne: 'पूरा वाक्यमा mein/meine/meinen वा sein/ihr/unser मध्ये कुनै शब्द राख्नुहोस्।',
        },
        success: {
          en: 'Great match! Owner stem + noun ending is crystal clear.',
          ne: 'एकदम मिल्यो! मालिक शब्द र नाउनको अन्त्य प्रस्टसँग मिल्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 020 — Personalpronomen im Akkusativ (mich, dich, ihn, sie, es)
  // =========================================================================
  {
    id: '020',
    number: 20,
    sectionId: 2,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Personalpronomen im Akkusativ (mich, dich, ihn, sie, es)',
    enTitle: 'Object pronouns: me, you, him, her, it, us, them',
    neTitle: 'अब्जेक्ट प्रोनाउन: mich, dich, ihn, sie, es, uns, euch',
    enSubtitle: 'Swap direct-object nouns for mich, dich, ihn, sie, es, uns, euch, sie, Sie.',
    neSubtitle: 'दोहोरिने नाउनको सट्टा mich, dich, ihn, sie, es, uns, euch प्रयोग गर्नुहोस्।',
    patternPreview: 'ich -> mich, du -> dich, er -> ihn, wir -> uns, ihr -> euch',
    sourceRef: 'A-Grammatik §3.1',
    thumbScene: 'phone-call',
    searchTerms: '020 20 a1 personalpronomen im akkusativ (mich, dich, ihn, sie, es) object pronouns: me, you, him, her, it, us, them अब्जेक्ट प्रोनाउन: mich, dich, ihn, sie, es, uns, euch swap direct-object nouns for mich, dich, ihn, sie, es, uns, euch, sie, sie. दोहोरिने नाउनको सट्टा mich, dich, ihn, sie, es, uns, euch प्रयोग गर्नुहोस्। ich -> mich, du -> dich, er -> ihn, wir -> uns, ihr -> euch a-grammatik §3.1',
    colorKey: {
      aLabel: {
        en: 'Subject pronoun (ich, er, wir)',
        ne: 'सब्जेक्ट प्रोनाउन (ich, er, wir)',
      },
      bLabel: {
        en: 'Akkusativ pronoun (mich, ihn, uns)',
        ne: 'अब्जेक्ट प्रोनाउन (mich, ihn, uns)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: '5 Formen ändern sich: mich, dich, ihn, uns, euch',
          en: 'Only 5 pronouns change in Akkusativ',
          ne: 'Akkusativ मा ५ वटा प्रोनाउन मात्र बदलिन्छन्',
        },
        explain: {
          en: 'When a person is the direct target of a verb, swap ich -> mich, du -> dich, er -> ihn, wir -> uns, and ihr -> euch.',
          ne: 'जब कुनै व्यक्तिमा भर्बको सीधा असर पर्छ, ich -> mich, du -> dich, er -> ihn, wir -> uns र ihr -> euch मा बदलिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Hörst ' },
              { text: 'du', tone: 'a', arrow: { en: 'subject (Nom)', ne: 'सब्जेक्ट (Nom)' }, pos: 'top', align: 'right' },
              { text: ' ' },
              { text: 'mich', tone: 'b', arrow: { en: 'ich -> mich', ne: 'ich बाट mich' }, align: 'center' },
              { text: '? ' },
              { text: 'Ich', tone: 'a' },
              { text: ' rufe ' },
              { text: 'dich', tone: 'b', arrow: { en: 'du -> dich', ne: 'du बाट dich' }, pos: 'top', align: 'left' },
              { text: ' gleich zurück!' },
            ],
            gloss: {
              en: 'Can you hear me? I will call you right back!',
              ne: 'तिमीले मलाई सुनिरहेका छौ? म तिमीलाई तुरुन्तै कल ब्याक गर्छु!',
            },
          },
        ],
        scene: 'phone-call',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'All 9 pronouns: Nominativ -> Akkusativ',
            ne: 'सबै ९ प्रोनाउन: Nominativ -> Akkusativ',
          },
          headers: [
            { label: { en: 'Nominativ (doer)', ne: 'Nominativ (कर्ता)' }, tone: 'a' },
            { label: { en: 'Akkusativ (target)', ne: 'Akkusativ (अब्जेक्ट)' }, tone: 'b' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'ich / du / er', tone: 'a' }, { text: 'mich / dich / ihn', tone: 'b' }, { text: 'me / you / him' }],
            [{ text: 'sie / es', tone: 'a' }, { text: 'sie / es (same!)', tone: 'b' }, { text: 'her / it' }],
            [{ text: 'wir / ihr', tone: 'a' }, { text: 'uns / euch', tone: 'b' }, { text: 'us / you all' }],
            [{ text: 'sie / Sie', tone: 'a' }, { text: 'sie / Sie (same!)', tone: 'b' }, { text: 'them / you (polite)' }],
          ],
        },
        memo: {
          en: 'Think of mich, dich, ihn, uns, euch just like Nepali मलाई, तिमीलाई, उसलाई, हामीलाई, तिमीहरूलाई: "Ich besuche dich" = म तिमीलाई भेट्छु!',
          ne: 'mich, dich, ihn, uns, euch लाई सीधा नेपालीको मलाई, तिमीलाई, उसलाई, हामीलाई, तिमीहरूलाई भनेर बुझ्नुहोस्: "Ich besuche dich" = म तिमीलाई भेट्छु!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Wir', tone: 'a' }, { text: ' besuchen ' }, { text: 'euch', tone: 'b' }, { text: ' am Wochenende.' }],
            gloss: { en: 'We are visiting you all on the weekend.', ne: 'हामी विकेन्डमा तिमीहरूलाई भेट्न आउँछौँ।' },
          },
          {
            parts: [{ text: 'Kennst ' }, { text: 'du', tone: 'a' }, { text: ' Jonas? Ja, ich kenne ' }, { text: 'ihn', tone: 'b' }, { text: ' aus dem Kurs.' }],
            gloss: { en: 'Do you know Jonas? Yes, I know him from the course.', ne: 'तिमी जोनसलाई चिन्छौ? अँ, म उसलाई कोर्सबाट चिन्छु।' },
          },
          {
            parts: [{ text: 'Lakshmi fragt ' }, { text: 'uns', tone: 'b' }, { text: ' nach dem Weg.' }],
            gloss: { en: 'Lakshmi asks us for directions.', ne: 'लक्ष्मीले हामीलाई बाटो सोध्छिन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Holst ' }, { text: 'du', tone: 'a' }, { text: ' ' }, { text: 'mich', tone: 'b' }, { text: ' um sechs am Bahnhof ab?' }],
            gloss: { en: 'Will you pick me up at the station at six?', ne: 'तिमी मलाई छ बजे स्टेसनमा लिन आउँछौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Klar! ' }, { text: 'Ich', tone: 'a' }, { text: ' sehe ' }, { text: 'dich', tone: 'b' }, { text: ' dann dort.' }],
            gloss: { en: 'Of course! I will see you there then.', ne: 'पक्का! म तिमीलाई त्यहीँ भेट्छु।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'sie, es, sie, Sie bleiben gleich!',
          en: 'Four pronouns stay completely unchanged',
          ne: 'चारवटा प्रोनाउन (sie, es, sie, Sie) पटक्कै बदलिँदैनन्',
        },
        explain: {
          en: 'Good news: sie (her), es (it), sie (them), and polite Sie (you) look identical in both Nominativ and Akkusativ.',
          ne: 'सजिलो कुरा: sie (उनलाई), es (यसलाई), sie (उनीहरूलाई) र औपचारिक Sie (तपाईँलाई) Nominativ र Akkusativ दुवैमा एउटै रहन्छन्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lena ist schon da — siehst ' },
              { text: 'du', tone: 'a' },
              { text: ' ' },
              { text: 'sie', tone: 'b', arrow: { en: 'her (unchanged)', ne: 'उनलाई (उस्तै)' }, align: 'left' },
              { text: '?' },
            ],
            gloss: {
              en: 'Lena is already here — do you see her?',
              ne: 'लेना आइसकिन् — तिमीले उनलाई देख्यौ?',
            },
          },
          {
            parts: [
              { text: 'Guten Tag, Herr Klein! ' },
              { text: 'Ich', tone: 'a' },
              { text: ' verstehe ' },
              { text: 'Sie', tone: 'b', arrow: { en: 'formal = capital S!', ne: 'तपाईँ = क्यापिटल S!' }, pos: 'top', align: 'left' },
              { text: ' sehr gut.' },
            ],
            gloss: {
              en: 'Good day, Mr. Klein! I understand you very well.',
              ne: 'नमस्ते श्रीमान् क्लाइन! मैले तपाईँको कुरा राम्रोसँग बुझेँ।',
            },
          },
        ],
        scene: 'reunion-hug',
        sceneTone: 'a',
        memo: {
          en: 'Always write formal Sie with a capital S, even in Akkusativ: write "Ich rufe Sie morgen an", never "Ich rufe sie morgen an" when addressing Ms. Weber!',
          ne: 'औपचारिक Sie सधैँ क्यापिटल S बाट लेख्नुहोस्, Akkusativ मा पनि: श्रीमती वेबरलाई "Ich rufe Sie morgen an" लेख्नुहोस्, सानो "sie" नलेख्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Meine Eltern kommen morgen — ' }, { text: 'ich', tone: 'a' }, { text: ' freue mich und treffe ' }, { text: 'sie', tone: 'b' }, { text: ' am Flughafen.' }],
            gloss: { en: 'My parents arrive tomorrow — I am happy and meeting them at the airport.', ne: 'मेरो आमाबुबा भोलि आउनुहुन्छ — म खुसी छु र उहाँहरूलाई एयरपोर्टमा भेट्छु।' },
          },
          {
            parts: [{ text: 'Frau Weber, darf ' }, { text: 'ich', tone: 'a' }, { text: ' ' }, { text: 'Sie', tone: 'b' }, { text: ' kurz etwas fragen?' }],
            gloss: { en: 'Ms. Weber, may I quickly ask you something?', ne: 'श्रीमती वेबर, के म तपाईँलाई एउटा सानो कुरा सोध्न सक्छु?' },
          },
          {
            parts: [{ text: 'Das Kind schläft — weck ' }, { text: 'es', tone: 'b' }, { text: ' bitte nicht!' }],
            gloss: { en: 'The child is sleeping — please do not wake it!', ne: 'बच्चा सुतिरहेको छ — कृपया उसलाई नउठाऊ है!' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo sind Mia und Ben? Hast du ' }, { text: 'sie', tone: 'b' }, { text: ' gesehen?' }],
            gloss: { en: 'Where are Mia and Ben? Have you seen them?', ne: 'मिया र बेन कहाँ छन्? तिमीले उनीहरूलाई देख्यौ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Noch nicht, aber ' }, { text: 'ich', tone: 'a' }, { text: ' treffe ' }, { text: 'sie', tone: 'b' }, { text: ' gleich vor dem Kino!' }],
            gloss: { en: 'Not yet, but I am meeting them right in front of the cinema soon!', ne: 'अहिलेसम्म देखिनँ, तर म उनीहरूलाई एकछिनमा सिनेमा हलअगाडि भेट्दैछु!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Sachen ersetzen: der -> ihn, die -> sie, das -> es',
          en: 'Refer back to objects by their der / die / das gender',
          ne: 'सामानको सट्टा पनि der -> ihn, die -> sie, das -> es लाग्छ',
        },
        explain: {
          en: 'In German, objects keep their grammatical gender when replaced by a pronoun: der -> ihn, die -> sie, das -> es, plural die -> sie.',
          ne: 'अंग्रेजीमा हरेक वस्तुलाई "it" भनिन्छ, तर जर्मनमा सामानको जेन्डरअनुसार der -> ihn, die -> sie र das -> es प्रयोग हुन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wo ist ' },
              { text: 'der Schlüssel', tone: 'a', arrow: { en: 'der-noun', ne: 'der नाउन' }, pos: 'top', align: 'right' },
              { text: '? Ich finde ' },
              { text: 'ihn', tone: 'b', arrow: { en: 'der -> ihn (not es!)', ne: 'der बाट ihn!' }, align: 'left' },
              { text: ' nicht!' },
            ],
            gloss: {
              en: 'Where is the key? I cannot find it!',
              ne: 'चाबी कहाँ छ? मैले यो भेटाउन सकिनँ!',
            },
          },
        ],
        scene: 'home-living',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Replacing objects in Akkusativ',
            ne: 'Akkusativ मा सामानको सट्टा आउने प्रोनाउन',
          },
          headers: [
            { label: { en: 'Noun', ne: 'नाउन' }, tone: 'a' },
            { label: { en: 'Akkusativ pronoun', ne: 'Akkusativ प्रोनाउन' }, tone: 'b' },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'der Kaffee', tone: 'a' }, { text: 'ihn', tone: 'b' }, { text: 'Ich trinke ihn gern.' }],
            [{ text: 'die Lampe', tone: 'a' }, { text: 'sie', tone: 'b' }, { text: 'Ich kaufe sie heute.' }],
            [{ text: 'das Buch', tone: 'a' }, { text: 'es', tone: 'b' }, { text: 'Ich lese es abends.' }],
            [{ text: 'die Äpfel (Pl.)', tone: 'a' }, { text: 'sie', tone: 'b' }, { text: 'Ich esse sie frisch.' }],
          ],
        },
        memo: {
          en: 'Huge English trap: for "der Kaffee" or "der Pullover", say "Ich trinke ihn" / "Ich kaufe ihn", NEVER "Ich trinke es"!',
          ne: 'अंग्रेजीको "it" बाट नझुक्किनुहोस्: "der Kaffee" वा "der Pullover" को सट्टा सधैँ "Ich trinke ihn" / "Ich kaufe ihn" भन्नुहोस्, "Ich trinke es" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Der Mantel', tone: 'a' }, { text: ' ist schick — ich nehme ' }, { text: 'ihn', tone: 'b' }, { text: '!' }],
            gloss: { en: 'The coat is stylish — I will take it!', ne: 'यो कोट दामी छ — म यो लिन्छु!' },
          },
          {
            parts: [{ text: 'Die Suppe', tone: 'a' }, { text: ' riecht gut — probier ' }, { text: 'sie', tone: 'b' }, { text: ' mal!' }],
            gloss: { en: 'The soup smells good — try it!', ne: 'सुपको बास्ना मीठो छ — एकचोटि चाख न!' },
          },
          {
            parts: [{ text: 'Das Foto', tone: 'a' }, { text: ' ist toll — ich schicke ' }, { text: 'es', tone: 'b' }, { text: ' dir sofort.' }],
            gloss: { en: 'The photo is great — I will send it to you right away.', ne: 'फोटो गजब छ — म तिमीलाई तुरुन्तै पठाउँछु।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Magst du ' }, { text: 'den Kuchen', tone: 'a' }, { text: '?' }],
            gloss: { en: 'Do you like the cake?', ne: 'तिमीलाई यो केक मन पर्‍यो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, ich finde ' }, { text: 'ihn', tone: 'b' }, { text: ' richtig lecker!' }],
            gloss: { en: 'Yes, I find it really delicious!', ne: 'अँ, मलाई यो एकदम मीठो लाग्यो!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Five personal pronouns shift in Akkusativ: mich, dich, ihn, uns, and euch (Hörst du mich? Ich rufe dich gleich zurück.).',
        'Four pronouns stay identical in Nominativ and Akkusativ: sie, es, plural sie, and formal Sie (Ich verstehe Sie sehr gut.).',
        'Replace objects by their gender article: der becomes ihn, die becomes sie, and das becomes es (Wo ist der Schlüssel? Ich finde ihn nicht.).',
      ],
      ne: [
        'Akkusativ मा ५ प्रोनाउन मात्र बदलिन्छन्: mich, dich, ihn, uns र euch (Hörst du mich? Ich rufe dich gleich zurück.)।',
        'sie, es, प्लुरल sie र औपचारिक Sie पटक्कै बदलिँदैनन् (Ich verstehe Sie sehr gut.)।',
        'सामानको सट्टा पनि जेन्डरअनुसार der -> ihn, die -> sie र das -> es राख्नुहोस् (Wo ist der Schlüssel? Ich finde ihn nicht.)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose the right object pronoun', ne: 'सही अब्जेक्ट प्रोनाउन छान्नुहोस्' },
        instruction: { en: 'Tap the Akkusativ pronoun for each person.', ne: 'हरेक व्यक्तिको लागि मिल्ने Akkusativ प्रोनाउन छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich sehe',
          options: ['dich', 'du'],
          circled: 'dich',
          after: 'morgen im Kurs.',
        },
        slashItems: [
          { id: '020-s1', before: 'Besuchst du', options: ['uns', 'wir'], correct: 'uns', after: 'am Samstag?' },
          { id: '020-s2', before: 'Lakshmi ruft', options: ['ihn', 'er'], correct: 'ihn', after: 'heute Abend an.' },
          { id: '020-s3', before: 'Hört ihr', options: ['mich', 'ich'], correct: 'mich', after: 'gut?' },
          { id: '020-s4', before: 'Wir laden', options: ['euch', 'ihr'], correct: 'euch', after: 'zum Essen ein.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Swap the noun for ihn, sie, or es', ne: 'नाउनको सट्टा ihn, sie वा es लेख्नुहोस्' },
        instruction: { en: 'Replace the underlined object noun with the matching pronoun.', ne: 'दिइएको अब्जेक्ट नाउनको सट्टा मिल्ने प्रोनाउन लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich trinke',
          cue: 'den Kaffee',
          answer: 'ihn',
          after: 'gern.',
        },
        transformItems: [
          { id: '020-t1', before: 'Jonas kauft', cue: 'den Pullover', accepted: ['ihn'], displayAnswer: 'ihn', after: '.' },
          { id: '020-t2', before: 'Wir suchen', cue: 'die Straße', accepted: ['sie'], displayAnswer: 'sie', after: '.' },
          { id: '020-t3', before: 'Lena liest', cue: 'das Buch', accepted: ['es'], displayAnswer: 'es', after: 'abends.' },
          { id: '020-t4', before: 'Hannah isst', cue: 'die Äpfel', accepted: ['sie'], displayAnswer: 'sie', after: 'gern.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'People and things mixed', ne: 'मान्छे र सामान दुवैको अभ्यास' },
        instruction: { en: 'Tap the exact Akkusativ pronoun that fits each context.', ne: 'सन्दर्भ हेरेर मिल्ने Akkusativ प्रोनाउन छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Wo ist mein Stift? Ich finde',
          options: ['ihn', 'es'],
          circled: 'ihn',
          after: 'nicht.',
        },
        slashItems: [
          { id: '020-s5', before: 'Frau Weber, ich sehe', options: ['Sie', 'sie'], correct: 'Sie', after: 'morgen im Büro!' },
          { id: '020-s6', before: 'Das Handy ist super — ich kaufe', options: ['es', 'ihn'], correct: 'es', after: 'sofort.' },
          { id: '020-s7', before: 'Der Film ist klasse — schau', options: ['ihn', 'es'], correct: 'ihn', after: 'dir an!' },
          { id: '020-s8', before: 'Meine Freunde warten — ich treffe', options: ['sie', 'ihn'], correct: 'sie', after: 'im Café.' },
        ],
      },
    ],
    yourTurn: {
      id: '020-own',
      cue: {
        en: 'Write one short sentence using mich, dich, ihn, uns, or euch as a direct object.',
        ne: 'mich, dich, ihn, uns वा euch लाई अब्जेक्ट बनाएर एउटा छोटो जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Wo ist mein Schlüssel? Ich finde ihn nicht!',
      placeholder: {
        en: 'e.g. Ich besuche dich morgen am Abend.',
        ne: 'जस्तै: Ich besuche dich morgen am Abend.',
      },
      checkRule: {
        groups: [
          ['\\b(?:mich|dich|ihn|uns|euch)\\b'],
          ['\\b(?:ich|du|er|sie|wir|ihr|man|mein|meine|der|die|das|jonas|lena|lakshmi|tobias|hannah|mia|ben|lukas|sehe|siehst|sieht|sehen|rufe|rufst|ruft|rufen|besuche|besuchst|besucht|besuchen|kenne|kennst|kennt|kennen|finde|findest|findet|finden|frage|fragst|fragt|fragen|treffe|triffst|trifft|treffen|höre|hörst|hört|hören|hoere|hoerst|hoert|hoeren|hole|holst|holt|holen|lade|lädst|lädt|laden|laedst|laedt|liebe|liebst|liebt|lieben|mag|magst|mögen|moegen|verstehe|verstehst|versteht|verstehen|kaufe|kaufst|kauft|kaufen|nehme|nimmst|nimmt|nehmen|brauche|brauchst|braucht|brauchen|suche|suchst|sucht|suchen|trinke|trinkst|trinkt|trinken|esse|isst|essen)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Include a subject plus mich, dich, ihn, uns, or euch.',
          ne: 'एउटा सब्जेक्ट र mich, dich, ihn, uns वा euch प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Natural phrasing! Pronouns make your German sound smooth and effortless.',
          ne: 'एकदम स्वाभाविक! प्रोनाउन प्रयोग गर्दा जर्मन बोली एकदम छरितो सुनिन्छ।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 021 — Demonstrativ- & Frageartikel: dieser, welcher
  // =========================================================================
  {
    id: '021',
    number: 21,
    sectionId: 2,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Demonstrativ- & Frageartikel: dieser, welcher',
    enTitle: 'Pointing & asking which: this one (dieser) & which one (welcher)',
    neTitle: 'औँल्याउने र कुन हो भनेर सोध्ने: dieser र welcher',
    enSubtitle: 'Put der/die/das/den endings straight onto dies- and welch- to point or choose.',
    neSubtitle: "dies- र welch- मा सीधा der/die/das/den को अन्त्य जोडेर 'यो' र 'कुन' भन्नुहोस्।",
    patternPreview: 'Welcher Pullover? Dieser Pullover! · Welchen Tisch? Diesen Tisch!',
    sourceRef: 'A-Grammatik §2.6',
    thumbScene: 'choice-coffee-tea',
    searchTerms: "021 21 a1 demonstrativ- & frageartikel: dieser, welcher pointing & asking which: this one (dieser) & which one (welcher) औँल्याउने र कुन हो भनेर सोध्ने: dieser र welcher put der/die/das/den endings straight onto dies- and welch- to point or choose. dies- र welch- मा सीधा der/die/das/den को अन्त्य जोडेर 'यो' र 'कुन' भन्नुहोस्। welcher pullover? dieser pullover! · welchen tisch? diesen tisch! a-grammatik §2.6",
    colorKey: {
      aLabel: {
        en: 'Asking which (welcher / welchen)',
        ne: 'कुन हो? सोध्ने (welcher / welchen)',
      },
      bLabel: {
        en: 'Pointing (dieser / diesen)',
        ne: 'यो देखाउने (dieser / diesen)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'der / die / das -> dieser / diese / dieses & welcher / welche / welches',
          en: 'Copy the ending of der / die / das onto dies- and welch-',
          ne: 'der / die / das को अन्त्य सीधा dies- र welch- मा जोड्नुहोस्',
        },
        explain: {
          en: 'To ask "which...?" (welch-) or point to "this..." (dies-), copy the exact tail of der, die, das, or plural die onto the stem.',
          ne: '"कुन?" (welch-) सोध्न वा "यो" (dies-) देखाउन der, die, das र प्लुरल die को पछाडिको अक्षर जस्ताको तस्तै जोड्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Welcher', tone: 'a', arrow: { en: 'der -> welcher', ne: 'der बाट welcher' }, align: 'right' },
              { text: ' Kuchen ist frisch? — ' },
              { text: 'Dieser', tone: 'b', arrow: { en: 'der -> dieser', ne: 'der बाट dieser' }, pos: 'top', align: 'left' },
              { text: ' Kuchen hier!' },
            ],
            gloss: {
              en: 'Which cake is fresh? — This cake here!',
              ne: 'कुन केक ताजा छ? — यहाँको यो केक!',
            },
          },
        ],
        scene: 'choice-coffee-tea',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Same tail letters as der / die / das / den',
            ne: 'der / die / das / den जस्तै अन्त्य अक्षर',
          },
          headers: [
            { label: { en: 'Article', ne: 'आर्टिकल' } },
            { label: { en: 'Which? (welch-)', ne: 'कुन? (welch-)' }, tone: 'a' },
            { label: { en: 'This (dies-)', ne: 'यो (dies-)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'der (Nom)' }, { text: 'welcher Pullover', tone: 'a' }, { text: 'dieser Pullover', tone: 'b' }],
            [{ text: 'den (Akk)' }, { text: 'welchen Pullover', tone: 'a' }, { text: 'diesen Pullover', tone: 'b' }],
            [{ text: 'die (fem / Pl.)' }, { text: 'welche Tasche / Schuhe', tone: 'a' }, { text: 'diese Tasche / Schuhe', tone: 'b' }],
            [{ text: 'das (neuter)' }, { text: 'welches Buch', tone: 'a' }, { text: 'dieses Buch', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali यो and कुन never change shape, whereas German dieser and welcher simply copy the tail of der/die/das/den — notice das gives -es: "dieses Buch", not "diesas Buch"!',
          ne: 'नेपालीमा यो र कुन बदलिँदैनन्, तर जर्मनमा dieser र welcher ले der/die/das/den को अन्त्य कपी गर्छन्। das बाट -es आउँछ: "dieses Buch" र "welches Buch" याद राख्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Welche', tone: 'a' }, { text: ' Bahn fährt zum Zentrum? — ' }, { text: 'Diese', tone: 'b' }, { text: ' Bahn hier.' }],
            gloss: { en: 'Which tram goes to the center? — This tram here.', ne: 'कुन ट्राम सेन्टरतिर जान्छ? — यहाँको यो ट्राम।' },
          },
          {
            parts: [{ text: 'Welches', tone: 'a' }, { text: ' Café ist am Sonntag offen? — ' }, { text: 'Dieses', tone: 'b' }, { text: ' Café!' }],
            gloss: { en: 'Which café is open on Sunday? — This café!', ne: 'आइतबार कुन क्याफे खुल्ला हुन्छ? — यो क्याफे!' },
          },
          {
            parts: [{ text: 'Diese', tone: 'b' }, { text: ' Schuhe sind super bequem.' }],
            gloss: { en: 'These shoes are super comfortable.', ne: 'यी जुत्ताहरू एकदम आरामदायी छन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Welcher', tone: 'a' }, { text: ' Tee schmeckt dir am besten?' }],
            gloss: { en: 'Which tea tastes best to you?', ne: 'तिमीलाई कुन चिया सबैभन्दा मीठो लाग्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Dieser', tone: 'b' }, { text: ' grüne Tee mit Ingwer ist mein Favorit!' }],
            gloss: { en: 'This green tea with ginger is my favorite!', ne: 'अदुवा हालेको यो ग्रिन टी मेरो फेभरेट हो!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Gleicher Kasus in Frage & Antwort: welchen -> diesen',
          en: 'Match the exact same case in question and answer',
          ne: 'प्रश्न र उत्तरमा एउटै केस मिलाउनुहोस्: welchen -> diesen',
        },
        explain: {
          en: 'When the verb takes Akkusativ (nehmen, kaufen, suchen, finden, möchten), masculine switches to welchen in the question and diesen in the answer!',
          ne: 'nehmen, kaufen, suchen, finden, möchten जस्ता Akkusativ भर्ब आउँदा der-शब्दमा प्रश्न welchen र उत्तर diesen हुन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Welchen', tone: 'a', arrow: { en: 'der + Akk -> -en', ne: 'der अब्जेक्टमा -en' }, align: 'right' },
              { text: ' Tisch nehmen wir? — Wir nehmen ' },
              { text: 'diesen', tone: 'b', arrow: { en: 'same -en ending!', ne: 'उस्तै -en अन्त्य!' }, pos: 'top', align: 'left' },
              { text: ' Tisch.' },
            ],
            gloss: {
              en: 'Which table are we taking? — We are taking this table.',
              ne: 'हामी कुन टेबुल लिने? — हामी यो टेबुल लिन्छौँ।',
            },
          },
        ],
        scene: 'thinking-choice',
        sceneTone: 'b',
        memo: {
          en: 'Always check the verb right after the noun: with kaufen, nehmen, or möchten, say "Welchen Pullover kaufst du?", never "Welcher Pullover kaufst du?"!',
          ne: 'भर्ब हेरेर केस पक्का गर्नुहोस्: kaufen, nehmen वा möchten सँग "Welchen Pullover kaufst du?" भन्नुहोस्, "Welcher Pullover kaufst du?" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Welchen', tone: 'a' }, { text: ' Film schauen wir heute? — ' }, { text: 'Diesen', tone: 'b' }, { text: ' Film!' }],
            gloss: { en: 'Which movie are we watching today? — This movie!', ne: 'आज हामी कुन फिल्म हेर्ने? — यो फिल्म!' },
          },
          {
            parts: [{ text: 'Welchen', tone: 'a' }, { text: ' Bus nimmst du morgens? — Ich nehme ' }, { text: 'diesen', tone: 'b' }, { text: ' Bus.' }],
            gloss: { en: 'Which bus do you take in the morning? — I take this bus.', ne: 'बिहान तिमी कुन बस चढ्छौ? — म यो बस चढ्छु।' },
          },
          {
            parts: [{ text: 'Ich finde ' }, { text: 'diesen', tone: 'b' }, { text: ' Rucksack sehr praktisch.' }],
            gloss: { en: 'I find this backpack very practical.', ne: 'मलाई यो ब्याग एकदम उपयोगी लाग्यो।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Welchen', tone: 'a' }, { text: ' Pullover findest du schöner, Lakshmi?' }],
            gloss: { en: 'Which sweater do you find nicer, Lakshmi?', ne: 'लक्ष्मी, तिमीलाई कुन स्वेटर अझ राम्रो लाग्यो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ich finde ' }, { text: 'diesen', tone: 'b' }, { text: ' blauen Pullover super!' }],
            gloss: { en: 'I think this blue sweater is super!', ne: 'मलाई यो नीलो स्वेटर गजब लाग्यो!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Gesprochener Shortcut: Der da! / Den da!',
          en: 'Casual spoken pointing: stressed der, die, das, or den alone',
          ne: 'बोलचालको छरितो तरिका: नाउन बिना Der da! / Den da!',
        },
        explain: {
          en: 'In everyday German shops and cafés, people often drop the noun and simply point with a stressed der, die, das, or den (+ hier / da).',
          ne: 'जर्मनीको पसल र क्याफेमा मान्छेहरू नाउन नदोहोर्‍याई सीधा der, die, das वा den मा जोड दिएर (+ hier / da) औँल्याउँछन्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Welchen', tone: 'a' },
              { text: ' Mantel magst du? — ' },
              { text: 'Den da', tone: 'b', arrow: { en: 'that one! (Akk)', ne: 'त्यो चाहिँ! (Akk)' }, align: 'left' },
              { text: ' nehme ich!' },
            ],
            gloss: {
              en: 'Which coat do you like? — I will take that one!',
              ne: 'तिमीलाई कुन कोट मन पर्छ? — म त्यो चाहिँ लिन्छु!',
            },
          },
        ],
        scene: 'grocery-checkout',
        sceneTone: 'b',
        memo: {
          en: 'In a bakery or café, "Den hier, bitte!" (for der Kuchen) or "Die da, bitte!" (for die Brezel) sounds 100% like a native German speaker.',
          ne: 'बेकरी वा क्याफेमा "Den hier, bitte!" (der Kuchen को लागि) वा "Die da, bitte!" (die Brezel को लागि) भन्दा ठ्याक्कै जर्मन लोकलजस्तै सुनिन्छ।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Der da', tone: 'b' }, { text: ' ist viel günstiger!' }],
            gloss: { en: 'That one over there is much cheaper!', ne: 'उताको त्यो चाहिँ धेरै सस्तो छ!' },
          },
          {
            parts: [{ text: 'Welche', tone: 'a' }, { text: ' Tasche meinst du? — ' }, { text: 'Die hier', tone: 'b' }, { text: '!' }],
            gloss: { en: 'Which bag do you mean? — This one here!', ne: 'तिमी कुन झोलाको कुरा गर्दैछौ? — यहाँको यो चाहिँ!' },
          },
          {
            parts: [{ text: 'Welches', tone: 'a' }, { text: ' Brötchen möchtest du? — ' }, { text: 'Das da', tone: 'b' }, { text: ', bitte!' }],
            gloss: { en: 'Which bread roll would you like? — That one there, please!', ne: 'तिमी कुन पाउरोटी लिन्छौ? — उताको त्यो चाहिँ, कृपया!' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Welchen', tone: 'a' }, { text: ' Apfel möchten Sie?' }],
            gloss: { en: 'Which apple would you like?', ne: 'तपाईँ कुन स्याउ लिन चाहनुहुन्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Den da', tone: 'b' }, { text: ' links, bitte! Und noch zwei Bananen.' }],
            gloss: { en: 'That one on the left, please! And two bananas as well.', ne: 'बायाँतिरको त्यो चाहिँ, कृपया! अनि दुइटा केरा पनि।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Copy the tail of der, die, das, or den directly onto welch- and dies- (welcher/dieser, welche/diese, welches/dieses).',
        'Keep question and answer in the exact same case, especially masculine Akkusativ -en (Welchen Tisch nehmen wir? Diesen Tisch!).',
        'In everyday speech, point quickly using stressed der, die, das, or den with hier or da (Den da nehme ich!).',
      ],
      ne: [
        'welch- र dies- मा सीधा der, die, das वा den को अन्त्य जोड्नुहोस् (welcher/dieser, welche/diese, welches/dieses)।',
        'प्रश्न र उत्तरमा एउटै केस मिलाउनुहोस्, विशेष गरी der-अब्जेक्टमा -en (Welchen Tisch nehmen wir? Diesen Tisch!)।',
        'बोलचालमा नाउन नदोहोर्‍याई सीधा der, die, das वा den सँग hier/da भनेर औँल्याउन सकिन्छ (Den da nehme ich!)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick welcher, welche, or welches', ne: 'welcher, welche वा welches छान्नुहोस्' },
        instruction: { en: 'Match the question word to the gender of each noun.', ne: 'नाउनको जेन्डरअनुसार सही प्रश्नवाचक शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Welcher', 'Welche', 'Welches'],
          circled: 'Welcher',
          after: 'Zug fährt nach Berlin?',
        },
        slashItems: [
          { id: '021-s1', before: '', options: ['Welcher', 'Welche', 'Welches'], correct: 'Welche', after: 'Stadt gefällt dir am besten?' },
          { id: '021-s2', before: '', options: ['Welcher', 'Welche', 'Welches'], correct: 'Welches', after: 'Zimmer ist frei?' },
          { id: '021-s3', before: '', options: ['Dieser', 'Diese', 'Dieses'], correct: 'Dieser', after: 'Kuchen schmeckt super!' },
          { id: '021-s4', before: '', options: ['Dieser', 'Diese', 'Dieses'], correct: 'Diese', after: 'Schuhe sind neu.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Answer with dies- in the exact same case', ne: 'उही केसमा dies- बाट उत्तर दिनुहोस्' },
        instruction: { en: 'Write the matching form of dieser + the noun.', ne: 'मिल्ने केसअनुसार dieser को रूप र नाउन लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Welchen Tisch nehmen wir?',
          cue: 'dies- / Tisch',
          answer: 'Diesen Tisch',
          after: '.',
        },
        transformItems: [
          { id: '021-t1', before: 'Welchen Film siehst du?', cue: 'dies- / Film', accepted: ['Diesen Film'], displayAnswer: 'Diesen Film', after: '.' },
          { id: '021-t2', before: 'Welche Tasche kaufst du?', cue: 'dies- / Tasche', accepted: ['Diese Tasche'], displayAnswer: 'Diese Tasche', after: '.' },
          { id: '021-t3', before: 'Welches Buch liest Jonas?', cue: 'dies- / Buch', accepted: ['Dieses Buch'], displayAnswer: 'Dieses Buch', after: '.' },
          { id: '021-t4', before: 'Welcher Bus kommt zuerst?', cue: 'dies- / Bus', accepted: ['Dieser Bus'], displayAnswer: 'Dieser Bus', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Nominativ vs. Akkusativ & casual pointing', ne: 'Nominativ कि Akkusativ र बोलचालको औँल्याइ' },
        instruction: { en: 'Tap the exact ending needed in each sentence.', ne: 'वाक्यको केसअनुसार सही रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Welchen', 'Welcher'],
          circled: 'Welchen',
          after: 'Tee trinkst du gern?',
        },
        slashItems: [
          { id: '021-s5', before: '', options: ['Diesen', 'Dieser'], correct: 'Diesen', after: 'Stuhl finde ich sehr bequem.' },
          { id: '021-s6', before: 'Welchen Mantel nimmst du? —', options: ['Den', 'Der'], correct: 'Den', after: 'da, bitte!' },
          { id: '021-s7', before: '', options: ['Welcher', 'Welchen'], correct: 'Welcher', after: 'Tag ist heute?' },
          { id: '021-s8', before: 'Ich kaufe', options: ['diesen', 'dieser'], correct: 'diesen', after: 'Rucksack.' },
        ],
      },
    ],
    yourTurn: {
      id: '021-own',
      cue: {
        en: 'Ask a Welcher/Welche/Welches/Welchen question OR point at something with dieser/diese/dieses/diesen.',
        ne: 'Welcher/Welche/Welches/Welchen बाट प्रश्न सोध्नुहोस् वा dieser/diese/dieses/diesen ले कुनै कुरा औँल्याउनुहोस्।',
      },
      example: 'Welchen Kaffee möchtest du? Ich nehme diesen Kaffee.',
      placeholder: {
        en: 'e.g. Welches Buch liest du? Ich lese dieses Buch.',
        ne: 'जस्तै: Welches Buch liest du? Ich lese dieses Buch.',
      },
      checkRule: {
        groups: [
          ['\\b(?:welcher|welche|welches|welchen|dieser|diese|dieses|diesen)\\b'],
          ['\\b(?:ist|sind|nimmt|nimmst|nehme|nehmen|kaufe|kaufst|kauft|kaufen|finde|findest|findet|finden|mag|magst|mögen|moegen|möchte|möchtest|möchten|moechte|moechtest|moechten|liest|lese|lesen|fährt|faehrt|fahre|fahren|kommt|kommen|trinkst|trinke|trinkt|trinken|schmeckt|schmecken|sehen|sieht|siehst|sehe|schaue|schaust|schaut|schauen|meinst|meint|gefällt|gefaellt|gefallen|kostet|kosten|passt|passen|trägt|traegt|trage|tragen|suche|suchst|sucht|suchen|brauche|brauchst|braucht|brauchen|habe|hast|hat|haben|besuche|besuchst|besucht|besuchen|kenne|kennst|kennt|kennen|esse|isst|essen)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Use welcher/welche/welches/welchen or dieser/diese/dieses/diesen with a noun and a verb.',
          ne: 'welcher/welche/welches/welchen वा dieser/diese/dieses/diesen सँगै नाउन र भर्ब लेख्नुहोस्।',
        },
        success: {
          en: 'Sharp choice! Your endings match der/die/das/den cleanly.',
          ne: 'एकदम मिल्यो! der/die/das/den अनुसार अन्त्य राम्रोसँग बस्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 022 — Präpositionen mit Akkusativ (für, durch, gegen, ohne, um)
  // =========================================================================
  {
    id: '022',
    number: 22,
    sectionId: 2,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Präpositionen mit Akkusativ (für, durch, gegen, ohne, um)',
    enTitle: 'Prepositions that ALWAYS trigger Akkusativ',
    neTitle: 'सधैँ Akkusativ लिने प्रिपोजिसन (für, durch, gegen, ohne, um)',
    enSubtitle: 'Lock in the 5 core Akkusativ prepositions plus bis and entlang.',
    neSubtitle: 'für, durch, gegen, ohne, um पछि जहिले पनि Akkusativ (den, einen, mich, ihn) आउँछ।',
    patternPreview: 'für dich · durch den Park · gegen den Plan · ohne Zucker · um die Ecke',
    sourceRef: 'A-Grammatik §5.2',
    thumbScene: 'celebration-gift',
    searchTerms: '022 22 a1 präpositionen mit akkusativ (für, durch, gegen, ohne, um) prepositions that always trigger akkusativ सधैँ akkusativ लिने प्रिपोजिसन (für, durch, gegen, ohne, um) lock in the 5 core akkusativ prepositions plus bis and entlang. für, durch, gegen, ohne, um पछि जहिले पनि akkusativ (den, einen, mich, ihn) आउँछ। für dich · durch den park · gegen den plan · ohne zucker · um die ecke a-grammatik §5.2',
    colorKey: {
      aLabel: {
        en: 'Akkusativ trigger (für, durch, gegen, ohne, um)',
        ne: 'Akkusativ ट्रिगर शब्द',
      },
      bLabel: {
        en: 'Noun or pronoun in Akkusativ',
        ne: 'Akkusativ मा नाउन वा प्रोनाउन',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Die großen Fünf: durch, für, gegen, ohne, um',
          en: 'Five prepositions that ALWAYS trigger Akkusativ',
          ne: 'यी ५ शब्दपछि सधैँ Akkusativ आउँछ: durch, für, gegen, ohne, um',
        },
        explain: {
          en: 'Memorize the five iron-clad Akkusativ prepositions: durch (through), für (for), gegen (against/around), ohne (without), and um (around/at clock time).',
          ne: 'यी ५ शब्द कण्ठ पार्नुहोस्: durch (हुँदै), für (लागि), gegen (विरुद्ध/करिब), ohne (बिना) र um (वरिपरि/बजे) — यिनीहरूपछि जहिले पनि Akkusativ लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das Geschenk ist ' },
              { text: 'für', tone: 'a', arrow: { en: 'always Akk!', ne: 'सधैँ Akk!' }, pos: 'top', align: 'right' },
              { text: ' ' },
              { text: 'meinen Bruder', tone: 'b', arrow: { en: 'der -> meinen', ne: 'der बाट meinen' }, align: 'left' },
              { text: '.' },
            ],
            gloss: {
              en: 'The gift is for my brother.',
              ne: 'यो उपहार मेरो भाइको लागि हो।',
            },
          },
          {
            parts: [
              { text: 'Wir laufen ' },
              { text: 'durch', tone: 'a', arrow: { en: 'through + Akk', ne: 'हुँदै + Akk' }, align: 'right' },
              { text: ' ' },
              { text: 'den Park', tone: 'b', arrow: { en: 'der -> den', ne: 'der बाट den' }, pos: 'top', align: 'left' },
              { text: '.' },
            ],
            gloss: {
              en: 'We are walking through the park.',
              ne: 'हामी पार्क हुँदै हिँडिरहेका छौँ।',
            },
          },
        ],
        scene: 'celebration-gift',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'The famous 5 Akkusativ triggers (d-f-g-o-u)',
            ne: 'मुख्य ५ Akkusativ प्रिपोजिसन (d-f-g-o-u)',
          },
          headers: [
            { label: { en: 'Preposition', ne: 'प्रिपोजिसन' }, tone: 'a' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Example in Akkusativ', ne: 'Akkusativ उदाहरण' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'durch', tone: 'a' }, { text: 'through' }, { text: 'durch den Park / durch die Stadt', tone: 'b' }],
            [{ text: 'für', tone: 'a' }, { text: 'for' }, { text: 'für meinen Freund / für dich', tone: 'b' }],
            [{ text: 'gegen', tone: 'a' }, { text: 'against / around (time)' }, { text: 'gegen den Baum / gegen 18 Uhr', tone: 'b' }],
            [{ text: 'ohne', tone: 'a' }, { text: 'without' }, { text: 'ohne einen Fehler / ohne Zucker', tone: 'b' }],
            [{ text: 'um', tone: 'a' }, { text: 'around / at (clock)' }, { text: 'um den Tisch / um 9 Uhr', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali puts postpositions AFTER the noun (पार्क हुँदै, दाइको लागि), whereas German puts these 5 BEFORE the noun and flips der -> den: "durch den Park", not "durch der Park"!',
          ne: 'नेपालीमा "पार्क हुँदै" वा "भाइको लागि" पछाडि आउँछ, तर जर्मनमा यी ५ शब्द नाउनभन्दा अगाडि आउँछन् र सधैँ der -> den बनाउँछन्: "durch den Park" भन्नुहोस्, "durch der Park" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Alle sitzen ' }, { text: 'um', tone: 'a' }, { text: ' ' }, { text: 'den großen Tisch', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Everyone is sitting around the big table.', ne: 'सबै जना ठूलो टेबुल वरिपरि बसेका छन्।' },
          },
          {
            parts: [{ text: 'Ich nehme eine Tablette ' }, { text: 'gegen', tone: 'a' }, { text: ' ' }, { text: 'meine Kopfschmerzen', tone: 'b' }, { text: '.' }],
            gloss: { en: 'I am taking a tablet for (against) my headache.', ne: 'म टाउको दुखाइको लागि एउटा चक्की खाँदैछु।' },
          },
          {
            parts: [{ text: 'Ich trinke meinen Tee ' }, { text: 'ohne', tone: 'a' }, { text: ' ' }, { text: 'Zucker', tone: 'b' }, { text: '.' }],
            gloss: { en: 'I drink my tea without sugar.', ne: 'म चिनी बिनाको चिया पिउँछु।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Für', tone: 'a' }, { text: ' wen sind die schönen Blumen?' }],
            gloss: { en: 'Who are the pretty flowers for?', ne: 'यी सुन्दर फूलहरू कसको लागि हुन्?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Sie sind ' }, { text: 'für', tone: 'a' }, { text: ' ' }, { text: 'meine Mutter', tone: 'b' }, { text: ' — sie hat heute Geburtstag!' }],
            gloss: { en: 'They are for my mother — today is her birthday!', ne: 'यी मेरी आमाको लागि हुन् — आज उहाँको जन्मदिन हो!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Auch mit Pronomen: für mich, ohne dich, für ihn',
          en: 'Automatically use mich, dich, ihn, uns, euch after these five',
          ne: 'प्रोनाउन आउँदा पनि सधैँ mich, dich, ihn, uns, euch लगाउनुहोस्',
        },
        explain: {
          en: 'Because these five words always trigger Akkusativ, follow them with mich, dich, ihn, sie, es, uns, euch, or Sie whenever you use a pronoun.',
          ne: 'यी ५ शब्दले सधैँ Akkusativ लिने भएकाले प्रोनाउन राख्दा जहिले पनि mich, dich, ihn, sie, es, uns, euch वा Sie आउँछ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich habe eine Überraschung ' },
              { text: 'für', tone: 'a', arrow: { en: 'triggers Akk', ne: 'Akk ट्रिगर' }, pos: 'top', align: 'right' },
              { text: ' ' },
              { text: 'dich', tone: 'b', arrow: { en: 'du -> dich!', ne: 'du बाट dich!' }, align: 'left' },
              { text: '!' },
            ],
            gloss: {
              en: 'I have a surprise for you!',
              ne: 'मसँग तिम्रो लागि एउटा सरप्राइज छ!',
            },
          },
          {
            parts: [
              { text: 'Geht ihr wirklich ' },
              { text: 'ohne', tone: 'a' },
              { text: ' ' },
              { text: 'mich', tone: 'b', arrow: { en: 'ich -> mich!', ne: 'ich बाट mich!' }, align: 'left' },
              { text: ' ins Kino?' },
            ],
            gloss: {
              en: 'Are you really going to the cinema without me?',
              ne: 'के तिमीहरू साँच्चै मबिना नै फिल्म हेर्न जान लागेका हौ?',
            },
          },
        ],
        scene: 'afternoon-park',
        sceneTone: 'b',
        memo: {
          en: 'Never say "für du" or "ohne ich"! Lock in the smooth pairs: für mich, für dich, für ihn, für uns, für euch, ohne dich — and note that "ohne" often drops ein for general stuff ("ohne Brille", "ohne Jacke").',
          ne: '"für du" वा "ohne ich" नभन्नुहोस्! सधैँ für mich, für dich, für ihn, für uns, ohne dich भन्नुहोस्। अनि सामान्य सामानसँग ohne पछि प्रायः आर्टिकल पर्दैन ("ohne Brille", "ohne Jacke")।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Kann ich etwas ' }, { text: 'für', tone: 'a' }, { text: ' ' }, { text: 'Sie', tone: 'b' }, { text: ' tun?' }],
            gloss: { en: 'Can I do anything for you?', ne: 'के म तपाईँको लागि केही गर्न सक्छु?' },
          },
          {
            parts: [{ text: 'Lakshmi kocht heute Abend ' }, { text: 'für', tone: 'a' }, { text: ' ' }, { text: 'uns', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Lakshmi is cooking for us tonight.', ne: 'आज बेलुका लक्ष्मीले हाम्रो लागि खाना पकाउँछिन्।' },
          },
          {
            parts: [{ text: 'Ohne', tone: 'a' }, { text: ' ' }, { text: 'ihn', tone: 'b' }, { text: ' macht der Ausflug nur halb so viel Spaß.' }],
            gloss: { en: 'Without him the trip is only half as much fun.', ne: 'ऊ बिना घुम्न जान आधा मात्र रमाइलो हुन्छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Ist dieser Kaffee ' }, { text: 'für', tone: 'a' }, { text: ' ' }, { text: 'mich', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Is this coffee for me?', ne: 'यो कफी मेरो लागि हो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, genau ' }, { text: 'für', tone: 'a' }, { text: ' ' }, { text: 'dich', tone: 'b' }, { text: ' — mit Hafermilch und ' }, { text: 'ohne', tone: 'a' }, { text: ' ' }, { text: 'Zucker', tone: 'b' }, { text: '!' }],
            gloss: { en: 'Yes, just for you — with oat milk and without sugar!', ne: 'अँ, ठीक तिम्रै लागि — ओट मिल्क हालेको र चिनी बिनाको!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Zwei Bonus-Helfer: bis & entlang',
          en: 'Two bonus Akkusativ helpers: bis (until) & entlang (along)',
          ne: 'दुईवटा बोनस शब्द: bis (सम्म) र entlang (छेउछेउ / हुँदै)',
        },
        explain: {
          en: 'Use bis (until / as far as) usually without an article (bis Montag, bis Berlin), and place entlang (along) AFTER the Akkusativ noun!',
          ne: 'bis (सम्म) प्रायः आर्टिकल बिना आउँछ (bis Montag, bis Berlin), र entlang (छेउछेउ) चाहिँ Akkusativ नाउनको पछाडि बस्छ!',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Zug fährt ' },
              { text: 'bis', tone: 'a', arrow: { en: 'usually no article', ne: 'प्रायः आर्टिकल बिना' }, align: 'right' },
              { text: ' ' },
              { text: 'München', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The train goes as far as Munich.',
              ne: 'यो ट्रेन म्युनिखसम्म जान्छ।',
            },
          },
          {
            parts: [
              { text: 'Wir gehen ' },
              { text: 'den Fluss', tone: 'b', arrow: { en: 'Akk noun first!', ne: 'पहिले Akk नाउन!' }, pos: 'top', align: 'right' },
              { text: ' ' },
              { text: 'entlang', tone: 'a', arrow: { en: 'sits AFTER noun!', ne: 'नाउनपछाडि बस्छ!' }, align: 'left' },
              { text: '.' },
            ],
            gloss: {
              en: 'We are walking along the river.',
              ne: 'हामी खोलाको किनारैकिनार हिँडिरहेका छौँ।',
            },
          },
        ],
        scene: 'directions-map',
        sceneTone: 'a',
        memo: {
          en: 'Fun Nepali match: "entlang" sits AFTER the noun just like a Nepali postposition ("die Straße entlang" = बाटो हुँदै), not "entlang die Straße"!',
          ne: 'नेपालीसँग ठ्याक्कै मिल्ने शब्द: "entlang" नेपालीको "बाटो हुँदै" जस्तै नाउनको पछाडि आउँछ — "die Straße entlang" भन्नुहोस्, "entlang die Straße" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Ich bleibe ' }, { text: 'bis', tone: 'a' }, { text: ' ' }, { text: 'Sonntag', tone: 'b' }, { text: ' bei meiner Tante.' }],
            gloss: { en: 'I am staying at my aunt’s place until Sunday.', ne: 'म आइतबारसम्म मेरी काकीको घरमा बस्छु।' },
          },
          {
            parts: [{ text: 'Gehen Sie einfach ' }, { text: 'die Straße', tone: 'b' }, { text: ' ' }, { text: 'entlang', tone: 'a' }, { text: '!' }],
            gloss: { en: 'Just walk along the street!', ne: 'सीधा यो बाटो हुँदै जानुहोस्!' },
          },
          {
            parts: [{ text: 'Bis', tone: 'a' }, { text: ' ' }, { text: 'morgen', tone: 'b' }, { text: ', Jonas!' }],
            gloss: { en: 'See you tomorrow, Jonas!', ne: 'भोलि भेटौँला, जोनस!' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Entschuldigung, wie komme ich zum Bahnhof?' }],
            gloss: { en: 'Excuse me, how do I get to the train station?', ne: 'माफ गर्नुहोला, ट्रेन स्टेसन कसरी जाने होला?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Gehen Sie zuerst ' }, { text: 'den Weg', tone: 'b' }, { text: ' ' }, { text: 'entlang', tone: 'a' }, { text: ' und dann ' }, { text: 'um', tone: 'a' }, { text: ' ' }, { text: 'die Ecke', tone: 'b' }, { text: '!' }],
            gloss: { en: 'First walk along the path and then around the corner!', ne: 'पहिले यो बाटो हुँदै जानुहोस् अनि कुनाबाट मोड्नुहोस्!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Lock in the 5 core Akkusativ prepositions: durch, für, gegen, ohne, and um (Wir laufen durch den Park.).',
        'Follow them automatically with den, einen, meinen, or mich, dich, ihn, uns, euch (Das Geschenk ist für meinen Bruder und für dich.).',
        'Use bis usually without an article and place entlang after the Akkusativ noun (Bis Montag! Wir gehen den Fluss entlang.).',
      ],
      ne: [
        'यी ५ प्रिपोजिसनपछि सधैँ Akkusativ आउँछ: durch, für, gegen, ohne र um (Wir laufen durch den Park.)।',
        'यिनीहरूपछि सधैँ den, einen, meinen वा mich, dich, ihn, uns, euch प्रयोग गर्नुहोस् (Das Geschenk ist für meinen Bruder und für dich.)।',
        'bis प्रायः आर्टिकल बिना आउँछ र entlang चाहिँ Akkusativ नाउनको पछाडि बस्छ (Bis Montag! Wir gehen den Fluss entlang.)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose the right Akkusativ preposition', ne: 'सही Akkusativ प्रिपोजिसन छान्नुहोस्' },
        instruction: { en: 'Tap the preposition that fits the meaning of each sentence.', ne: 'वाक्यको अर्थअनुसार मिल्ने प्रिपोजिसन छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Das Geschenk ist',
          options: ['für', 'ohne', 'gegen'],
          circled: 'für',
          after: 'dich.',
        },
        slashItems: [
          { id: '022-s1', before: 'Wir spazieren', options: ['durch', 'gegen', 'ohne'], correct: 'durch', after: 'den Park.' },
          { id: '022-s2', before: 'Tobias trinkt Kaffee', options: ['ohne', 'durch', 'gegen'], correct: 'ohne', after: 'Milch.' },
          { id: '022-s3', before: 'Der Kurs beginnt', options: ['um', 'für', 'ohne'], correct: 'um', after: '9 Uhr.' },
          { id: '022-s4', before: 'Ich trinke Tee', options: ['gegen', 'durch', 'um'], correct: 'gegen', after: 'meine Halsschmerzen.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Put the noun or pronoun into Akkusativ', ne: 'नाउन वा प्रोनाउनलाई Akkusativ मा लेख्नुहोस्' },
        instruction: { en: 'Change the cue into Akkusativ after the preposition.', ne: 'प्रिपोजिसनपछाडि आउने शब्दलाई Akkusativ मा बदल्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Das Buch ist für',
          cue: 'mein Bruder',
          answer: 'meinen Bruder',
          after: '.',
        },
        transformItems: [
          { id: '022-t1', before: 'Diese Blumen sind für', cue: 'du', accepted: ['dich'], displayAnswer: 'dich', after: '.' },
          { id: '022-t2', before: 'Wir gehen durch', cue: 'der Wald', accepted: ['den Wald'], displayAnswer: 'den Wald', after: '.' },
          { id: '022-t3', before: 'Lena kommt ohne', cue: 'ihr Bruder', accepted: ['ihren Bruder'], displayAnswer: 'ihren Bruder', after: '.' },
          { id: '022-t4', before: 'Alle sitzen um', cue: 'der Tisch', accepted: ['den Tisch'], displayAnswer: 'den Tisch', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build phrases with für, gegen, bis & entlang', ne: 'für, gegen, bis र entlang सँग वाक्य पूरा गर्नुहोस्' },
        instruction: { en: 'Combine the cue words in the right German order and case.', ne: 'संकेत शब्दहरूलाई सही क्रम र केसमा मिलाएर लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Wir gehen',
          cue: 'die Straße / entlang',
          answer: 'die Straße entlang',
          after: '.',
        },
        transformItems: [
          { id: '022-t5', before: 'Ich bleibe', cue: 'bis / Freitag', accepted: ['bis Freitag'], displayAnswer: 'bis Freitag', after: 'in Berlin.' },
          { id: '022-t6', before: 'Wir joggen', cue: 'der Fluss / entlang', accepted: ['den Fluss entlang'], displayAnswer: 'den Fluss entlang', after: '.' },
          { id: '022-t7', before: 'Jonas kocht heute', cue: 'für / wir', accepted: ['für uns', 'fuer uns'], displayAnswer: 'für uns', after: '.' },
          { id: '022-t8', before: 'Der Ball fliegt', cue: 'gegen / der Baum', accepted: ['gegen den Baum'], displayAnswer: 'gegen den Baum', after: '.' },
        ],
      },
    ],
    yourTurn: {
      id: '022-own',
      cue: {
        en: 'Write one short sentence using für, durch, gegen, ohne, or um plus den/einen/meinen or mich/dich/ihn/uns.',
        ne: 'für, durch, gegen, ohne वा um सँगै den/einen/meinen वा mich/dich/ihn/uns राखेर एउटा छोटो वाक्य लेख्नुहोस्।',
      },
      example: 'Ich kaufe heute ein Geschenk für meinen Bruder.',
      placeholder: {
        en: 'e.g. Wir laufen zusammen durch den Park.',
        ne: 'जस्तै: Wir laufen zusammen durch den Park.',
      },
      checkRule: {
        groups: [
          ['(?:^|[^a-zäöüß])(?:für|fuer|durch|gegen|ohne|um)(?:$|[^a-zäöüß])'],
          ['\\b(?:den|einen|keinen|diesen|welchen|meinen|deinen|seinen|ihren|unseren|euren|mich|dich|ihn|uns|euch)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Pair für, durch, gegen, ohne, or um with an Akkusativ noun (den/einen/meinen) or pronoun (mich/dich/ihn/uns).',
          ne: 'für, durch, gegen, ohne वा um पछाडि Akkusativ नाउन (den/einen/meinen) वा प्रोनाउन (mich/dich/ihn/uns) राख्नुहोस्।',
        },
        success: {
          en: 'Spot on! You triggered Akkusativ automatically right after the preposition.',
          ne: 'एकदम सही! प्रिपोजिसनपछाडि तुरुन्तै सही Akkusativ रूप मिल्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 023 — Indefinitpronomen: man, jemand, niemand, etwas, nichts, alle & irgend-
  // =========================================================================
  {
    id: '023',
    number: 23,
    sectionId: 2,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Indefinitpronomen: man, jemand, niemand, etwas, nichts, alle & irgend-',
    enTitle: 'General people & amounts: man, someone, no one, something, nothing',
    neTitle: 'सामान्य मान्छे र कुरा: man, jemand, niemand, etwas, nichts, irgend-',
    enSubtitle: "Talk about 'people in general' with man, use someone/no one/everything cleanly, and add irgend- for 'any-'.",
    neSubtitle: "'मान्छेहरू / सामान्यतया' भन्न man, र कोही, केही, सबै अनि irgend- (कोही न कोही / कतै) प्रयोग गर्नुहोस्।",
    patternPreview: 'Hier spricht man Deutsch. · Ist jemand da? · Alle sind hier. · irgendetwas / irgendwo',
    sourceRef: 'A-Grammatik §3.4.2, B-Grammatik §3.3, C-Grammatik §2.4.2',
    thumbScene: 'group-gathering',
    searchTerms: "023 23 a1 indefinitpronomen: man, jemand, niemand, etwas, nichts, alle & irgend- general people & amounts: man, someone, no one, something, nothing सामान्य मान्छे र कुरा: man, jemand, niemand, etwas, nichts, irgend- talk about 'people in general' with man, use someone/no one/everything cleanly, and add irgend- for 'any-'. 'मान्छेहरू / सामान्यतया' भन्न man, र कोही, केही, सबै अनि irgend- (कोही न कोही / कतै) प्रयोग गर्नुहोस्। hier spricht man deutsch. · ist jemand da? · alle sind hier. · irgendetwas / irgendwo a-grammatik §3.4.2, b-grammatik §3.3, c-grammatik §2.4.2",
    colorKey: {
      aLabel: {
        en: 'General people (man, jemand, niemand, alle)',
        ne: 'मान्छे (man, jemand, niemand, alle)',
      },
      bLabel: {
        en: "Things & 'any-' words (etwas, nichts, alles, irgend-)",
        ne: 'कुरा र irgend- शब्द (etwas, nichts, irgend-)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'man = Leute allgemein (+ er/sie/es-Verb)',
          en: 'Use lowercase man for "people / you in general"',
          ne: 'सामान्यतया मान्छेहरू भन्न सानो अक्षरमा man प्रयोग गर्नुहोस्',
        },
        explain: {
          en: 'Use man (always lowercase, one n) to say what people do in general — it ALWAYS takes the singular er/sie/es verb form.',
          ne: 'सामान्यतया मान्छेहरूले के गर्छन् भन्न man (सधैँ सानो अक्षर, एउटा n) चलाउनुहोस् — यसको भर्ब जहिले पनि er/sie/es को एकवचन रूप हुन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'In Deutschland isst ' },
              { text: 'man', tone: 'a', arrow: { en: 'people in general', ne: 'सामान्य मान्छे' }, align: 'right' },
              { text: ' viel Brot und ' },
              { text: 'man', tone: 'a' },
              { text: ' ' },
              { text: 'trinkt', tone: 'a', arrow: { en: 'er/sie/es verb!', ne: 'एकवचन भर्ब!' }, pos: 'top', align: 'left' },
              { text: ' gern Kaffee.' },
            ],
            gloss: {
              en: 'In Germany people eat a lot of bread and like drinking coffee.',
              ne: 'जर्मनीमा धेरै पाउरोटी खाइन्छ र कफी पनि खुब पिइन्छ।',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Never mix up man (one / people) and der Mann (the man)!',
            ne: 'man (सामान्य मान्छे) र der Mann (पुरुष) नझुक्किनुहोस्!',
          },
          headers: [
            { label: { en: 'Word', ne: 'शब्द' }, tone: 'a' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'man (lowercase, 1 n)', tone: 'a' }, { text: 'people / you in general' }, { text: 'Hier spricht man Deutsch.' }],
            [{ text: 'der Mann (capital, 2 n)', tone: 'b' }, { text: 'the man (adult male)' }, { text: 'Der Mann spricht Deutsch.' }],
          ],
        },
        memo: {
          en: 'Nepali bridge: German "man" matches everyday Nepali passive-style expressions like "खाइन्छ / बोलिन्छ"! Never write "Mann spricht hier Deutsch" when you mean people in general.',
          ne: 'नेपालीसँग मिल्दो भाव: जर्मन man हाम्रो बोलचालको "खाइन्छ / बोलिन्छ" जस्तै हो! सामान्य मान्छे भन्न सधैँ सानो "man" लेख्नुहोस्, "Mann spricht hier Deutsch" नलेख्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'In Nepal trinkt ' }, { text: 'man', tone: 'a' }, { text: ' gern Masala-Tee.' }],
            gloss: { en: 'In Nepal people love drinking masala tea.', ne: 'नेपालमा मसला चिया मिठो मानेर पिइन्छ।' },
          },
          {
            parts: [{ text: 'Wie sagt ' }, { text: 'man', tone: 'a' }, { text: ' das auf Deutsch?' }],
            gloss: { en: 'How do you say that in German?', ne: 'त्यसलाई जर्मनमा कसरी भनिन्छ?' },
          },
          {
            parts: [{ text: 'Hier darf ' }, { text: 'man', tone: 'a' }, { text: ' nicht laut telefonieren.' }],
            gloss: { en: 'You are not allowed to talk loudly on the phone here.', ne: 'यहाँ ठूलो स्वरमा फोनमा बोल्न पाइँदैन।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo kann ' }, { text: 'man', tone: 'a' }, { text: ' hier gut und günstig essen?' }],
            gloss: { en: 'Where can one eat well and cheaply around here?', ne: 'यहाँ नजिकै मीठो र सस्तो खाना कहाँ पाइन्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'In der Mensa isst ' }, { text: 'man', tone: 'a' }, { text: ' echt super!' }],
            gloss: { en: 'In the university cafeteria you eat really well!', ne: 'युनिभर्सिटीको क्यान्टिनमा एकदम राम्रो खाना पाइन्छ!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'jemand / niemand / alle vs. etwas / nichts / alles',
          en: 'People vs. things: someone, no one, everyone, something, nothing, everything',
          ne: 'मान्छे र कुरा: कोही, कोही छैन, सबै vs. केही, केही छैन, सबैथोक',
        },
        explain: {
          en: 'Use jemand/niemand for people and etwas/nichts/alles for things (all take a singular verb), while alle (everyone/all) ALWAYS takes a plural verb.',
          ne: 'मान्छेको लागि jemand/niemand र कुराको लागि etwas/nichts/alles (सबैमा एकवचन भर्ब) लाग्छ, तर alle (सबै जना) मा सधैँ प्लुरल भर्ब लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ist ' },
              { text: 'jemand', tone: 'a', arrow: { en: 'person -> singular ist', ne: 'मान्छे -> एकवचन ist' }, align: 'right' },
              { text: ' da? — Nein, ' },
              { text: 'niemand', tone: 'a' },
              { text: ' ist da, aber ' },
              { text: 'alles', tone: 'b', arrow: { en: 'everything -> ist', ne: 'सबैथोक -> ist' }, pos: 'top', align: 'left' },
              { text: ' ist fertig.' },
            ],
            gloss: {
              en: 'Is anyone there? — No, nobody is there, but everything is ready.',
              ne: 'कोही हुनुहुन्छ? — अहँ, कोही छैन, तर सबैथोक तयार छ।',
            },
          },
          {
            parts: [
              { text: 'Alle', tone: 'a', arrow: { en: 'always plural sind!', ne: 'सधैँ प्लुरल sind!' }, align: 'right' },
              { text: ' sind heute hier und ' },
              { text: 'nichts', tone: 'b', arrow: { en: 'nothing (no nicht!)', ne: 'केही छैन' }, pos: 'top', align: 'left' },
              { text: ' fehlt.' },
            ],
            gloss: {
              en: 'Everyone is here today and nothing is missing.',
              ne: 'आज सबै जना यहाँ छन् र केही पनि कम छैन।',
            },
          },
        ],
        scene: 'group-gathering',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'People vs. things + verb agreement',
            ne: 'मान्छे र कुरा + मिल्ने भर्ब',
          },
          headers: [
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'People', ne: 'मान्छे' }, tone: 'a' },
            { label: { en: 'Things', ne: 'कुरा / वस्तु' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'some-' }, { text: 'jemand (ist)', tone: 'a' }, { text: 'etwas (ist)', tone: 'b' }],
            [{ text: 'no- / none' }, { text: 'niemand (ist)', tone: 'a' }, { text: 'nichts (ist)', tone: 'b' }],
            [{ text: 'every- / all' }, { text: 'alle (sind — PLURAL!)', tone: 'a' }, { text: 'alles (ist — singular)', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Never double-negate with nichts or niemand! Say "Ich sehe nichts" and "Niemand kommt", NEVER "Ich sehe nicht nichts"! Also watch alle (plural: "Alle sind da") vs. alles (singular: "Alles ist klar").',
          ne: 'nichts र niemand सँग फेरि nicht नथप्नुहोस् — "Ich sehe nichts" भन्नुहोस्, "Ich sehe nicht nichts" नभन्नुहोस्! अनि alle (प्लुरल: "Alle sind da") र alles (एकवचन: "Alles ist klar") को फरक याद राख्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Alle', tone: 'a' }, { text: ' freuen sich auf das Wochenende.' }],
            gloss: { en: 'Everyone is looking forward to the weekend.', ne: 'सबै जना विकेन्डको लागि उत्साहित छन्।' },
          },
          {
            parts: [{ text: 'Möchtest du ' }, { text: 'etwas', tone: 'b' }, { text: ' trinken? — Nein, danke, ich brauche ' }, { text: 'nichts', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Would you like something to drink? — No thanks, I do not need anything.', ne: 'तिमी केही पिउँछौ? — धन्यवाद, मलाई केही पर्दैन।' },
          },
          {
            parts: [{ text: 'Ich suche ' }, { text: 'jemanden', tone: 'a' }, { text: ' für unser Projekt.' }],
            gloss: { en: 'I am looking for someone for our project.', ne: 'म हाम्रो प्रोजेक्टको लागि कोही खोजिरहेको छु।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Sind ' }, { text: 'alle', tone: 'a' }, { text: ' schon im Raum?' }],
            gloss: { en: 'Is everyone in the room already?', ne: 'के सबै जना कोठामा आइसके?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, ' }, { text: 'alle', tone: 'a' }, { text: ' sind da — ' }, { text: 'niemand', tone: 'a' }, { text: ' fehlt und ' }, { text: 'alles', tone: 'b' }, { text: ' ist bereit!' }],
            gloss: { en: 'Yes, everyone is here — nobody is missing and everything is ready!', ne: 'अँ, सबै जना आइसके — कोही बाँकी छैन र सबैथोक तयार छ!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'irgend- = irgendjemand, irgendetwas, irgendwo, irgendwann',
          en: 'Stick irgend- in front for "some / any — I do not know which"',
          ne: 'अगाडि irgend- जोडेर "कोही न कोही / कतै / कुनै बेला" भन्नुहोस्',
        },
        explain: {
          en: 'Add irgend- in front of jemand, etwas, wo, or wann whenever the exact person, thing, place, or time is unknown or does not matter.',
          ne: 'ठोस व्यक्ति, वस्तु, ठाउँ वा समय थाहा नहुँदा jemand, etwas, wo वा wann अगाडि irgend- जोडिदिनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Mein Schlüssel liegt ' },
              { text: 'irgendwo', tone: 'b', arrow: { en: 'somewhere', ne: 'कतै न कतै' }, align: 'right' },
              { text: ' im Zimmer.' },
            ],
            gloss: {
              en: 'My key is lying somewhere in the room.',
              ne: 'मेरो चाबी कोठामा कतै न कतै छ।',
            },
          },
          {
            parts: [
              { text: 'Wir treffen uns ' },
              { text: 'irgendwann', tone: 'b', arrow: { en: 'sometime', ne: 'कुनै बेला' }, pos: 'top', align: 'left' },
              { text: ' im Mai.' },
            ],
            gloss: {
              en: 'We will meet sometime in May.',
              ne: 'हामी मे महिनामा कुनै बेला भेट्छौँ।',
            },
          },
        ],
        scene: 'thinking-pause',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Four super-useful irgend- words',
            ne: 'दैनिक बोलीमा चल्ने ४ irgend- शब्द',
          },
          headers: [
            { label: { en: 'irgend- word', ne: 'irgend- शब्द' }, tone: 'b' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Spoken shortcut', ne: 'बोलचाल रूप' } },
          ],
          rows: [
            [{ text: 'irgendjemand', tone: 'b' }, { text: 'someone or other' }, { text: 'irgendwer' }],
            [{ text: 'irgendetwas', tone: 'b' }, { text: 'something or other' }, { text: 'irgendwas' }],
            [{ text: 'irgendwo', tone: 'b' }, { text: 'somewhere' }, { text: 'irgendwo' }],
            [{ text: 'irgendwann', tone: 'b' }, { text: 'sometime / someday' }, { text: 'irgendwann' }],
          ],
        },
        memo: {
          en: 'In real spoken German, almost everyone shortens "etwas" to "was" and "irgendetwas" to "irgendwas" ("Hast du irgendwas gehört?"). Both forms are great to know!',
          ne: 'जर्मनीको दैनिक बोलचालमा मान्छेहरू प्रायः "etwas" लाई "was" र "irgendetwas" लाई "irgendwas" भन्छन् ("Hast du irgendwas gehört?") — दुवै रूप चिन्नु एकदम उपयोगी हुन्छ।',
        },
        moreExamples: [
          {
            parts: [{ text: 'Irgendjemand', tone: 'b' }, { text: ' hat sein Handy hier vergessen.' }],
            gloss: { en: 'Someone or other forgot their phone here.', ne: 'कसैले यहाँ आफ्नो मोबाइल बिर्सेको छ।' },
          },
          {
            parts: [{ text: 'Hast du ' }, { text: 'irgendetwas', tone: 'b' }, { text: ' Neues gehört?' }],
            gloss: { en: 'Have you heard anything new?', ne: 'तिमीले केही नयाँ कुरा सुन्यौ?' },
          },
          {
            parts: [{ text: 'Irgendwann', tone: 'b' }, { text: ' möchte ich eine Reise durch Europa machen.' }],
            gloss: { en: 'Someday I would like to take a trip across Europe.', ne: 'कुनै दिन म युरोप घुम्न चाहन्छु।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo ist denn meine Brille?' }],
            gloss: { en: 'Where on earth are my glasses?', ne: 'मेरो चस्मा कहाँ गयो होला?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Keine Panik, sie liegt sicher ' }, { text: 'irgendwo', tone: 'b' }, { text: ' auf dem Sofa!' }],
            gloss: { en: 'No panic, they are surely lying somewhere on the sofa!', ne: 'नआत्तिऊ, पक्कै सोफामा कतै न कतै छ!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use lowercase man with a singular er/sie/es verb to talk about people in general (Hier spricht man Deutsch.).',
        'Keep jemand, niemand, etwas, nichts, and alles singular, and make alle plural (Alles ist fertig und alle sind da.).',
        'Add irgend- in front for an unknown person, thing, place, or time (Mein Schlüssel liegt irgendwo im Zimmer.).',
      ],
      ne: [
        'सामान्यतया मान्छेहरू भन्न सानो man र एकवचन भर्ब प्रयोग गर्नुहोस् (Hier spricht man Deutsch.)।',
        'jemand, niemand, etwas, nichts र alles सँग एकवचन भर्ब र alle सँग प्लुरल भर्ब लाग्छ (Alles ist fertig und alle sind da.)।',
        'थाहा नभएको मान्छे, कुरा, ठाउँ वा समय भन्न अगाडि irgend- जोड्नुहोस् (Mein Schlüssel liegt irgendwo im Zimmer.)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Use man correctly', ne: 'man सही तरिकाले छान्नुहोस्' },
        instruction: { en: 'Tap the right word or verb form in each sentence.', ne: 'हरेक वाक्यमा मिल्ने सही शब्द वा भर्ब छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'In Deutschland',
          options: ['trinkt', 'trinken'],
          circled: 'trinkt',
          after: 'man viel Wasser.',
        },
        slashItems: [
          { id: '023-s1', before: 'Hier', options: ['spricht', 'sprechen'], correct: 'spricht', after: 'man Deutsch und Englisch.' },
          { id: '023-s2', before: 'Wie', options: ['schreibt', 'schreiben'], correct: 'schreibt', after: 'man dieses Wort?' },
          { id: '023-s3', before: 'Im Sommer isst', options: ['man', 'Mann'], correct: 'man', after: 'gern Eis.' },
          { id: '023-s4', before: 'Der', options: ['Mann', 'man'], correct: 'Mann', after: 'dort ist mein Nachbar.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Choose jemand, niemand, alle, etwas, nichts, or alles', ne: 'jemand, niemand, alle, etwas, nichts वा alles छान्नुहोस्' },
        instruction: { en: 'Tap the word that matches both meaning and verb.', ne: 'अर्थ र भर्ब दुवै मिल्ने शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ist',
          options: ['jemand', 'etwas'],
          circled: 'jemand',
          after: 'im Büro?',
        },
        slashItems: [
          { id: '023-s5', before: '', options: ['Alle', 'Alles'], correct: 'Alle', after: 'sind heute pünktlich da.' },
          { id: '023-s6', before: 'Ich habe keinen Hunger — ich esse', options: ['nichts', 'niemand'], correct: 'nichts', after: '.' },
          { id: '023-s7', before: 'Keine Sorge,', options: ['alles', 'alle'], correct: 'alles', after: 'ist in Ordnung!' },
          { id: '023-s8', before: 'Im Raum ist es still —', options: ['niemand', 'nichts'], correct: 'niemand', after: 'ist hier.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build the irgend- word', ne: 'irgend- जोडेर शब्द बनाउनुहोस्' },
        instruction: { en: 'Add irgend- to the cue word to mean "some/any...".', ne: 'संकेत शब्दको अगाडि irgend- जोडेर पूरा शब्द लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Mein Stift liegt',
          cue: 'wo',
          answer: 'irgendwo',
          after: 'hier.',
        },
        transformItems: [
          { id: '023-t1', before: 'Wir besuchen München', cue: 'wann', accepted: ['irgendwann'], displayAnswer: 'irgendwann', after: 'im Sommer.' },
          { id: '023-t2', before: '', cue: 'jemand', accepted: ['Irgendjemand', 'irgendjemand', 'Irgendwer', 'irgendwer'], displayAnswer: 'Irgendjemand', after: 'klingelt an der Tür.' },
          { id: '023-t3', before: 'Hast du', cue: 'etwas', accepted: ['irgendetwas', 'irgendwas'], displayAnswer: 'irgendetwas', after: 'vergessen?' },
          { id: '023-t4', before: 'Die Tasche steht', cue: 'wo', accepted: ['irgendwo'], displayAnswer: 'irgendwo', after: 'im Flur.' },
        ],
      },
    ],
    yourTurn: {
      id: '023-own',
      cue: {
        en: 'Write one short sentence using man, jemand, niemand, alle, alles, etwas, nichts, or an irgend- word.',
        ne: 'man, jemand, niemand, alle, alles, etwas, nichts वा irgend- शब्द प्रयोग गरेर एउटा छोटो वाक्य लेख्नुहोस्।',
      },
      example: 'In diesem Café trinkt man guten Kaffee und alle sind nett.',
      placeholder: {
        en: 'e.g. In Nepal isst man gern Momo.',
        ne: 'जस्तै: In Nepal isst man gern Momo.',
      },
      checkRule: {
        groups: [
          ['\\b(?:man|jemand|jemanden|niemand|niemanden|alle|alles|etwas|nichts|irgendwo|irgendwann|irgendjemand|irgendwer|irgendetwas|irgendwas)\\b'],
          ['(?:^|[^a-zäöüß])(?:ist|sind|isst|trinkt|spricht|kann|darf|muss|will|möchte|moechte|liegt|steht|kommt|kommen|hat|haben|macht|machen|gibt|sieht|hört|hoert|lernt|bleibt|weiß|weiss|geht|gehen|fehlt|fehlen|schreibt|sagt|freuen|suche|sucht|klingelt|vergessen|gehört|gehoert|esse|trinke|sehe)(?=$|[^a-zäöüß])'],
        ],
        minWords: 4,
        hint: {
          en: 'Include man, jemand, niemand, alle, alles, etwas, nichts, or an irgend- word plus a verb.',
          ne: 'वाक्यमा man, jemand, niemand, alle, alles, etwas, nichts वा irgend- शब्द र एउटा भर्ब राख्नुहोस्।',
        },
        success: {
          en: 'Super natural! These little words make everyday German flow fast.',
          ne: 'एकदम स्वाभाविक! यस्ता साना शब्दले दैनिक जर्मन बोली एकदम छरितो बनाउँछन्।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 024 — Artikel ohne Nomen: meiner, keiner, einer
  // =========================================================================
  {
    id: '024',
    number: 24,
    sectionId: 2,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Artikel ohne Nomen: meiner, keiner, einer',
    enTitle: 'Using mine, one & none without repeating the noun',
    neTitle: 'नाउन नदोहोर्‍याई बोल्ने: meiner, keiner, einer',
    enSubtitle: 'Drop the repeated noun and put the clear gender signal straight onto mein-, dein-, ein-, and kein-.',
    neSubtitle: "सामानको नाम नदोहोर्‍याई mein/dein/ein/kein मै -er, -e, -s थपेर 'मेरो / एउटा / कुनै छैन' भन्नुहोस्।",
    patternPreview: 'Ist das dein Handy? — Ja, meins! · Brauchst du einen Stift? — Hier ist noch einer / keiner.',
    sourceRef: 'A-Grammatik §3.3, §3.4.1, B-Grammatik §3.2, §3.3, C-Grammatik §2.4',
    thumbScene: 'favor-empty-chair',
    searchTerms: "024 24 a1 artikel ohne nomen: meiner, keiner, einer using mine, one & none without repeating the noun नाउन नदोहोर्‍याई बोल्ने: meiner, keiner, einer drop the repeated noun and put the clear gender signal straight onto mein-, dein-, ein-, and kein-. सामानको नाम नदोहोर्‍याई mein/dein/ein/kein मै -er, -e, -s थपेर 'मेरो / एउटा / कुनै छैन' भन्नुहोस्। ist das dein handy? — ja, meins! · brauchst du einen stift? — hier ist noch einer / keiner. a-grammatik §3.3, §3.4.1, b-grammatik §3.2, §3.3, c-grammatik §2.4",
    colorKey: {
      aLabel: {
        en: 'Before a noun (mein Handy / ein Stift)',
        ne: 'नाउनअघि (mein / ein / kein)',
      },
      bLabel: {
        en: 'Without the noun (meins / einer / keiner)',
        ne: 'एक्लै आउँदा (meins / einer / keiner)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Ohne Nomen: der -> -er (meiner / einer), das -> -s (meins / eins)',
          en: 'Drop the noun and show the gender ending on mein-, ein-, and kein-',
          ne: 'नाउन हटाउँदा der मा -er र das मा -s थप्नुहोस्',
        },
        explain: {
          en: 'When everyone already knows the object, drop the noun and show its gender right on the article: der -> -er (meiner, einer, keiner) and das -> -s (meins, eins, keins).',
          ne: 'कुरा गरिरहेको सामान सबैलाई थाहा छ भने नाउन नदोहोर्‍याई mein-, dein-, ein- वा kein- मै जेन्डरको अन्त्य थप्नुहोस्: der मा -er (meiner, einer) र das मा -s (meins, eins)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ist das ' },
              { text: 'dein Handy', tone: 'a', arrow: { en: 'das + noun', ne: 'das + नाउन' }, pos: 'top', align: 'right' },
              { text: '? — Ja, das ist ' },
              { text: 'meins', tone: 'b', arrow: { en: 'das -> meins!', ne: 'das बाट meins!' }, align: 'left' },
              { text: '!' },
            ],
            gloss: {
              en: 'Is that your phone? — Yes, that is mine!',
              ne: 'यो तिम्रो मोबाइल हो? — अँ, त्यो मेरो हो!',
            },
          },
          {
            parts: [
              { text: 'Hier liegt noch ' },
              { text: 'ein Stift', tone: 'a' },
              { text: ' — ist das ' },
              { text: 'deiner', tone: 'b', arrow: { en: 'der -> deiner!', ne: 'der बाट deiner!' }, align: 'left' },
              { text: '?' },
            ],
            gloss: {
              en: 'There is still a pen lying here — is that yours?',
              ne: 'यहाँ एउटा कलम छ — त्यो तिम्रो हो?',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Before a noun vs. standing alone (Nominativ)',
            ne: 'नाउनअघि vs. एक्लै आउँदा (Nominativ)',
          },
          headers: [
            { label: { en: 'Gender', ne: 'जेन्डर' } },
            { label: { en: 'With noun', ne: 'नाउनसहित' }, tone: 'a' },
            { label: { en: 'Alone (no noun!)', ne: 'एक्लै (नाउन बिना!)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'der (masculine)' }, { text: 'mein / ein / kein Stift', tone: 'a' }, { text: 'meiner / einer / keiner', tone: 'b' }],
            [{ text: 'das (neuter)' }, { text: 'mein / ein / kein Handy', tone: 'a' }, { text: 'meins / eins / keins', tone: 'b' }],
            [{ text: 'die (feminine)' }, { text: 'meine / eine / keine Tasche', tone: 'a' }, { text: 'meine / eine / keine', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali simply says "मेरो हो" for any object, while German adds the missing badge (-er for der, -s for das) so listeners still hear the hidden noun! Say "Ja, das ist meins", never "Ja, das ist mein"!',
          ne: 'नेपालीमा जुनसुकै सामानको लागि "मेरो हो" भनिन्छ, तर जर्मनमा नाउन हटाउँदा der को लागि -er र das को लागि -s थप्नैपर्छ — "Ja, das ist meins" भन्नुहोस्, "Ja, das ist mein" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Ist im Kühlschrank noch ' }, { text: 'ein Ei', tone: 'a' }, { text: '? — Leider ist ' }, { text: 'keins', tone: 'b' }, { text: ' mehr da.' }],
            gloss: { en: 'Is there still an egg in the fridge? — Unfortunately there is none left.', ne: 'फ्रिजमा अझै अण्डा छ? — अहँ, अब एउटा पनि बाँकी छैन।' },
          },
          {
            parts: [{ text: 'Ist das ' }, { text: 'dein Schlüssel', tone: 'a' }, { text: '? — Nein, das ist ' }, { text: 'seiner', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Is that your key? — No, that is his.', ne: 'यो तिम्रो चाबी हो? — अहँ, त्यो उसको हो।' },
          },
          {
            parts: [{ text: 'Suchst du ' }, { text: 'einen Stuhl', tone: 'a' }, { text: '? — Hier steht noch ' }, { text: 'einer', tone: 'b' }, { text: '!' }],
            gloss: { en: 'Are you looking for a chair? — Here is another one!', ne: 'तिमी कुर्सी खोज्दैछौ? — यहाँ अझै एउटा छ!' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Gehört ' }, { text: 'das Buch', tone: 'a' }, { text: ' dir, Lakshmi?' }],
            gloss: { en: 'Does the book belong to you, Lakshmi?', ne: 'लक्ष्मी, यो किताब तिम्रो हो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, das ist ' }, { text: 'meins', tone: 'b' }, { text: '! Und der Stift dort ist ' }, { text: 'deiner', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Yes, that is mine! And the pen over there is yours.', ne: 'अँ, त्यो मेरो हो! अनि उताको कलम तिम्रो हो।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Feminin & Plural: meine / keine & Plural-Positiv welche',
          en: 'Feminine and plural keep -e — and positive plural uses welche',
          ne: 'die र प्लुरलमा -e नै रहन्छ, अनि सकारात्मक प्लुरलमा welche लाग्छ',
        },
        explain: {
          en: 'Feminine and negative plural simply stay -e (meine, eine, keine). Because ein has no plural, German uses welche for positive plural "some / ones"!',
          ne: 'die र नकारात्मक प्लुरलमा सधैँ -e (meine, eine, keine) रहन्छ। ein को प्लुरल नहुने भएकाले सकारात्मक प्लुरलमा "केही / छन्" भन्न welche प्रयोग हुन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Sind noch ' },
              { text: 'Äpfel', tone: 'a', arrow: { en: 'plural noun', ne: 'प्लुरल नाउन' }, pos: 'top', align: 'right' },
              { text: ' da? — Ja, hier sind noch ' },
              { text: 'welche', tone: 'b', arrow: { en: 'plural positive!', ne: 'प्लुरल सकारात्मक!' }, align: 'center' },
              { text: ', aber ' },
              { text: 'keine', tone: 'b', arrow: { en: 'plural negative', ne: 'प्लुरल नकारात्मक' }, pos: 'top', align: 'left' },
              { text: ' mehr im Korb.' },
            ],
            gloss: {
              en: 'Are there still apples? — Yes, here are still some, but none left in the basket.',
              ne: 'अझै स्याउ बाँकी छन्? — अँ, यहाँ केही छन्, तर टोकरीमा चाहिँ एउटा पनि छैनन्।',
            },
          },
        ],
        scene: 'favor-empty-chair',
        sceneTone: 'b',
        memo: {
          en: 'Super handy A1 secret: to say "Yes, there are some" for plural nouns, say "Ja, hier sind noch welche", NEVER "Ja, hier sind noch eine"!',
          ne: 'यो ट्रिक पक्का याद राख्नुहोस्: प्लुरल सामान अझै छन् भन्न "Ja, hier sind noch welche" भन्नुहोस्, "Ja, hier sind noch eine" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Ist das ' }, { text: 'deine Tasche', tone: 'a' }, { text: '? — Ja, das ist ' }, { text: 'meine', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Is that your bag? — Yes, that is mine.', ne: 'यो तिम्रो झोला हो? — अँ, त्यो मेरो हो।' },
          },
          {
            parts: [{ text: 'Hast du noch ' }, { text: 'Eier', tone: 'a' }, { text: '? — Nein, ich habe ' }, { text: 'keine', tone: 'b' }, { text: ' mehr.' }],
            gloss: { en: 'Do you still have eggs? — No, I have none left.', ne: 'तिमीसँग अझै अण्डा छन्? — अहँ, मसँग अब एउटा पनि छैनन्।' },
          },
          {
            parts: [{ text: 'Sind das ' }, { text: 'eure Tickets', tone: 'a' }, { text: '? — Ja, das sind ' }, { text: 'unsere', tone: 'b' }, { text: '!' }],
            gloss: { en: 'Are those your tickets? — Yes, those are ours!', ne: 'यी तिमीहरूका टिकट हुन्? — अँ, यी हाम्रा हुन्!' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Haben wir noch ' }, { text: 'Tassen', tone: 'a' }, { text: ' im Schrank?' }],
            gloss: { en: 'Do we still have cups in the cupboard?', ne: 'दराजमा अझै कपहरू छन्?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, oben stehen noch ' }, { text: 'welche', tone: 'b' }, { text: '!' }],
            gloss: { en: 'Yes, there are still some up top!', ne: 'अँ, माथितिर अझै केही छन्!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Auch im Akkusativ: meinen / einen / keinen',
          en: 'Switch masculine to -en when the hidden noun is an Akkusativ object',
          ne: 'लुकेको der-नाउन अब्जेक्ट हुँदा -en (meinen / einen / keinen) लगाउनुहोस्',
        },
        explain: {
          en: 'If the missing masculine noun is the direct target of a verb (haben, brauchen, suchen, nehmen), it still takes the Akkusativ -en ending!',
          ne: 'यदि नदोहोर्‍याएको der-नाउन भर्बको सीधा अब्जेक्ट (haben, brauchen, suchen, nehmen) हो भने अन्त्य -en नै हुन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich habe ' },
              { text: 'meinen Schlüssel', tone: 'a', arrow: { en: 'der + Akk', ne: 'der अब्जेक्ट' }, pos: 'top', align: 'right' },
              { text: ' vergessen — hast du ' },
              { text: 'deinen', tone: 'b', arrow: { en: 'still -en!', ne: 'अझै -en!' }, align: 'left' },
              { text: '?' },
            ],
            gloss: {
              en: 'I forgot my key — do you have yours?',
              ne: 'मैले मेरो चाबी बिर्सेँ — तिमीसँग तिम्रो छ?',
            },
          },
          {
            parts: [
              { text: 'Brauchst du ' },
              { text: 'einen Löffel', tone: 'a' },
              { text: '? — Ja, ich brauche noch ' },
              { text: 'einen', tone: 'b', arrow: { en: 'Akk masculine', ne: 'Akk der-रूप' }, align: 'left' },
              { text: '.' },
            ],
            gloss: {
              en: 'Do you need a spoon? — Yes, I still need one.',
              ne: 'तिमीलाई चम्चा चाहिन्छ? — अँ, मलाई एउटा चाहिन्छ।',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Standalone Nominativ vs. Akkusativ',
            ne: 'एक्लै आउँदा Nominativ र Akkusativ',
          },
          headers: [
            { label: { en: 'Hidden noun', ne: 'लुकेको नाउन' } },
            { label: { en: 'Nominativ (ist)', ne: 'Nominativ (ist सँग)' }, tone: 'a' },
            { label: { en: 'Akkusativ (habe)', ne: 'Akkusativ (habe सँग)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'der Stift' }, { text: 'meiner / einer / keiner', tone: 'a' }, { text: 'meinen / einen / keinen', tone: 'b' }],
            [{ text: 'das Glas' }, { text: 'meins / eins / keins', tone: 'a' }, { text: 'meins / eins / keins', tone: 'b' }],
            [{ text: 'die Tasse' }, { text: 'meine / eine / keine', tone: 'a' }, { text: 'meine / eine / keine', tone: 'b' }],
            [{ text: 'die Äpfel (Pl.)' }, { text: 'meine / welche / keine', tone: 'a' }, { text: 'meine / welche / keine', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Check the verb in your answer: after "ist / liegt / steht" (Nominativ), masculine is "einer / meiner"; after "habe / brauche / nehme" (Akkusativ), masculine is "einen / meinen"!',
          ne: 'आफ्नो उत्तरको भर्ब हेर्नुहोस्: "ist / liegt / steht" पछि "einer / meiner" आउँछ, तर "habe / brauche / nehme" पछि der-शब्द "einen / meinen" बन्छ!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Hast du ' }, { text: 'einen Stift', tone: 'a' }, { text: '? — Leider habe ich ' }, { text: 'keinen', tone: 'b' }, { text: ' dabei.' }],
            gloss: { en: 'Do you have a pen? — Unfortunately I do not have one with me.', ne: 'तिमीसँग कलम छ? — अहँ, अहिले मसँग एउटा पनि छैन।' },
          },
          {
            parts: [{ text: 'Jonas trinkt noch ' }, { text: 'einen Kaffee', tone: 'a' }, { text: ' und ich nehme auch ' }, { text: 'einen', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Jonas is having another coffee and I will have one too.', ne: 'जोनस अर्को कफी पिउँदैछ र म पनि एउटा लिन्छु।' },
          },
          {
            parts: [{ text: 'Ich brauche ' }, { text: 'ein Glas', tone: 'a' }, { text: ' — ich hole mir schnell ' }, { text: 'eins', tone: 'b' }, { text: '.' }],
            gloss: { en: 'I need a glass — I will quickly grab one.', ne: 'मलाई एउटा गिलास चाहिन्छ — म छिट्टै एउटा ल्याउँछु।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Ich habe ' }, { text: 'meinen Regenschirm', tone: 'a' }, { text: ' zu Hause gelassen. Hast du ' }, { text: 'einen', tone: 'b' }, { text: '?' }],
            gloss: { en: 'I left my umbrella at home. Do you have one?', ne: 'मैले मेरो छाता घरमै छोडेँ। तिमीसँग एउटा छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, ich habe ' }, { text: 'einen', tone: 'b' }, { text: ' im Rucksack — nimm ruhig ' }, { text: 'meinen', tone: 'b' }, { text: '!' }],
            gloss: { en: 'Yes, I have one in my backpack — feel free to take mine!', ne: 'अँ, मेरो ब्यागमा एउटा छ — ढुक्कले मेरो लैजाऊ!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Drop a repeated noun by showing the gender directly on mein-, ein-, and kein-: -er for masculine and -s for neuter (Ist das dein Handy? Ja, meins! Hier ist noch einer.).',
        'Keep -e for feminine and negative plural, and use welche for positive plural (Hast du Äpfel? Ja, hier sind noch welche / Nein, keine.).',
        'Match Akkusativ masculine -en when the hidden noun is the direct object (Brauchst du einen Stift? Ja, ich brauche noch einen.).',
      ],
      ne: [
        'नाउन नदोहोर्‍याई बोल्दा mein-, ein- र kein- मै जेन्डर अन्त्य थप्नुहोस्: der मा -er र das मा -s (Ist das dein Handy? Ja, meins! Hier ist noch einer.)।',
        'die र नकारात्मक प्लुरलमा -e राख्नुहोस्, र सकारात्मक प्लुरलमा welche प्रयोग गर्नुहोस् (Hast du Äpfel? Ja, hier sind noch welche / Nein, keine.)।',
        'लुकेको der-नाउन सीधा अब्जेक्ट हुँदा -en लगाउनुहोस् (Brauchst du einen Stift? Ja, ich brauche noch einen.)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose the right standalone form', ne: 'नाउन बिनाको सही रूप छान्नुहोस्' },
        instruction: { en: 'Check the gender in Speaker A and tap the matching pronoun.', ne: 'A ले भनेको नाउनको जेन्डर हेरेर मिल्ने प्रोनाउन छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Ist das dein Handy?',
          before: 'Ja, das ist',
          options: ['meins', 'meiner', 'meine'],
          circled: 'meins',
          after: '!',
        },
        slashItems: [
          { id: '024-s1', speakerA: 'Ist das dein Koffer?', before: 'Ja, das ist', options: ['meiner', 'meins', 'meine'], correct: 'meiner', after: '.' },
          { id: '024-s2', speakerA: 'Ist das deine Brille?', before: 'Ja, das ist', options: ['meine', 'meiner', 'meins'], correct: 'meine', after: '.' },
          { id: '024-s3', speakerA: 'Ist noch ein Apfel da?', before: 'Ja, hier liegt noch', options: ['einer', 'eins', 'eine'], correct: 'einer', after: '.' },
          { id: '024-s4', speakerA: 'Ist noch ein Brötchen da?', before: 'Nein, leider ist', options: ['keins', 'keiner', 'keine'], correct: 'keins', after: 'mehr da.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Reply without repeating the noun', ne: 'नाउन नदोहोर्‍याई उत्तर लेख्नुहोस्' },
        instruction: { en: 'Replace the cued noun phrase with one single standalone word.', ne: 'संकेत गरिएको भागलाई एउटै शब्दमा लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ist das dein Buch? — Ja, das ist',
          cue: 'mein Buch',
          answer: 'meins',
          after: '.',
        },
        transformItems: [
          { id: '024-t1', before: 'Ist das dein Kaffee? — Ja, das ist', cue: 'mein Kaffee', accepted: ['meiner'], displayAnswer: 'meiner', after: '.' },
          { id: '024-t2', before: 'Hast du noch eine Frage? — Nein, ich habe', cue: 'keine Frage', accepted: ['keine'], displayAnswer: 'keine', after: '.' },
          { id: '024-t3', before: 'Sind noch Tomaten da? — Ja, hier sind noch', cue: 'Tomaten (Pl.)', accepted: ['welche'], displayAnswer: 'welche', after: '.' },
          { id: '024-t4', before: 'Ist das euer Auto? — Ja, das ist', cue: 'unser Auto', accepted: ['unsers', 'unseres'], displayAnswer: 'unsers', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Watch Nominativ vs. Akkusativ standalone', ne: 'एक्लै आउँदा Nominativ कि Akkusativ?' },
        instruction: { en: 'Write the exact standalone pronoun in the right case.', ne: 'सही केसअनुसार एक्लै आउने प्रोनाउन लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich habe keinen Stift. Hast du',
          cue: 'ein Stift',
          answer: 'einen',
          after: '?',
        },
        transformItems: [
          { id: '024-t5', before: 'Ich finde meinen Schlüssel nicht. Hast du', cue: 'dein Schlüssel', accepted: ['deinen'], displayAnswer: 'deinen', after: '?' },
          { id: '024-t6', before: 'Hier ist kein Glas. Ich hole noch', cue: 'ein Glas', accepted: ['eins', 'eines'], displayAnswer: 'eins', after: '.' },
          { id: '024-t7', before: 'Gibt es noch Kuchen? — Nein, hier ist', cue: 'kein Kuchen', accepted: ['keiner'], displayAnswer: 'keiner', after: 'mehr.' },
          { id: '024-t8', before: 'Brauchst du einen Löffel? — Nein, ich habe schon', cue: 'ein Löffel', accepted: ['einen'], displayAnswer: 'einen', after: '.' },
        ],
      },
    ],
    yourTurn: {
      id: '024-own',
      cue: {
        en: 'Write a short Q&A or sentence using meiner, meine, meins, deiner, deins, einer, eins, keiner, keins, or welche without repeating the noun.',
        ne: 'नाउन नदोहोर्‍याई meiner, meine, meins, deiner, einer, eins, keiner, keins वा welche राखेर एउटा छोटो वाक्य वा प्रश्न-उत्तर लेख्नुहोस्।',
      },
      example: 'Ist das dein Handy? Ja, das ist meins!',
      placeholder: {
        en: 'e.g. Hast du einen Stift? Ja, hier ist noch einer.',
        ne: 'जस्तै: Hast du einen Stift? Ja, hier ist noch einer.',
      },
      checkRule: {
        groups: [
          ['\\b(?:meiner|meins|meines|deiner|deins|deines|seiner|seins|seines|ihrer|ihrs|ihres|unsers|unseres|eurer|euers|eures|einer|eins|eines|keiner|keins|keines|welche)\\b|\\b(?:meine|deine|seine|ihre|unsere|eure|eine|keine|meinen|deinen|seinen|ihren|unseren|euren|einen|keinen)(?=\\s*(?:$|[.!?,]|\\b(?:mehr|dabei|hier|dort|da)\\b))'],
          ['\\b(?:ist|sind|habe|hast|hat|haben|brauche|brauchst|braucht|brauchen|liegt|liegen|steht|stehen|nehme|nimmst|nimmt|nehmen|gibt|finde|findest|findet|finden|hole|holst|holt|holen|kaufe|kaufst|kauft|kaufen|trinke|trinkst|trinkt|trinken|esse|isst|essen|suche|suchst|sucht|suchen|gehört|gehoert|gehören|gehoeren)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Include a verb plus a standalone pronoun like meins, meiner, einer, eins, keiner, keins, or welche.',
          ne: 'वाक्यमा भर्बसँगै meins, meiner, einer, eins, keiner, keins वा welche राख्नुहोस्।',
        },
        success: {
          en: 'Smooth and concise! Dropping repeated nouns makes your German sound natural.',
          ne: 'एकदम छरितो र स्वाभाविक! दोहोरिने नाउन हटाउँदा जर्मन बोली झन् राम्रो सुनिन्छ।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 025 — Zusammengesetzte Nomen (Komposita)
  // =========================================================================
  {
    id: '025',
    number: 25,
    sectionId: 2,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Zusammengesetzte Nomen (Komposita)',
    enTitle: 'Building long German compound nouns (last word wins!)',
    neTitle: 'लामा जोडिएका जर्मन शब्द (अन्तिम शब्दले जेन्डर तोक्छ!)',
    enSubtitle: 'Crack scary-looking German mega-words by reading from the LAST noun backwards.',
    neSubtitle: 'जतिसुकै लामो जर्मन शब्द भए पनि अन्तिम शब्द हेरेर त्यसको अर्थ र der/die/das तुरुन्त चिन्नुहोस्।',
    patternPreview: 'Deutsch + der Kurs -> der Deutschkurs · das Haus + die Tür -> die Haustür',
    sourceRef: 'B-Grammatik §2.4, A-Grammatik §2.1',
    thumbScene: 'directions-map',
    searchTerms: '025 25 a1 zusammengesetzte nomen (komposita) building long german compound nouns (last word wins!) लामा जोडिएका जर्मन शब्द (अन्तिम शब्दले जेन्डर तोक्छ!) crack scary-looking german mega-words by reading from the last noun backwards. जतिसुकै लामो जर्मन शब्द भए पनि अन्तिम शब्द हेरेर त्यसको अर्थ र der/die/das तुरुन्त चिन्नुहोस्। deutsch + der kurs -> der deutschkurs · das haus + die tür -> die haustür b-grammatik §2.4, a-grammatik §2.1',
    colorKey: {
      aLabel: {
        en: 'Modifier (describes what kind)',
        ne: 'पहिलो भाग (कस्तो खालको)',
      },
      bLabel: {
        en: 'Head noun (gives gender & plural!)',
        ne: 'अन्तिम शब्द (जेन्डर र प्लुरल दिन्छ!)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Das letzte Wort gewinnt immer!',
          en: 'The LAST noun always decides gender and plural',
          ne: 'अन्तिम शब्दले सधैँ der/die/das र प्लुरल तोक्छ!',
        },
        explain: {
          en: 'German glues words together into one single noun — ignore the first part for grammar because the LAST word ALWAYS decides der/die/das and the plural.',
          ne: 'जर्मनमा दुई वा बढी शब्द जोडेर एउटै लामो नाउन बनाइन्छ — त्यसको जेन्डर (der/die/das) र प्लुरल जहिले पनि अन्तिम शब्दअनुसार मात्र हुन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die', tone: 'b', arrow: { en: 'from die Tür!', ne: 'die Tür बाट!' }, align: 'right' },
              { text: ' ' },
              { text: 'Haus', tone: 'a' },
              { text: 'tür', tone: 'b', arrow: { en: 'last word wins!', ne: 'अन्तिम शब्द मुख्य!' }, pos: 'top', align: 'left' },
              { text: ' ist offen.' },
            ],
            gloss: {
              en: 'The front door (house door) is open.',
              ne: 'घरको मुख्य ढोका खुल्ला छ।',
            },
          },
          {
            parts: [
              { text: 'Der', tone: 'b' },
              { text: ' ' },
              { text: 'Deutsch', tone: 'a', arrow: { en: 'what kind', ne: 'कस्तो खालको' }, pos: 'top', align: 'right' },
              { text: 'kurs', tone: 'b', arrow: { en: 'der Kurs -> der!', ne: 'der Kurs बाट der!' }, align: 'right' },
              { text: ' macht richtig Spaß.' },
            ],
            gloss: {
              en: 'The German course is really fun.',
              ne: 'जर्मन कोर्स एकदम रमाइलो छ।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Modifier + head noun = ONE German word (head noun wins!)',
            ne: 'पहिलो भाग + अन्तिम शब्द = एउटै शब्द (अन्तिम शब्द मुख्य!)',
          },
          headers: [
            { label: { en: 'First part (kind)', ne: 'पहिलो भाग' }, tone: 'a' },
            { label: { en: 'Last word (boss!)', ne: 'अन्तिम शब्द (मुख्य!)' }, tone: 'b' },
            { label: { en: 'Compound noun', ne: 'जोडिएको शब्द' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'das Haus', tone: 'a' }, { text: 'die Tür', tone: 'b' }, { text: 'die Haustür (die Haustüren)', tone: 'b' }],
            [{ text: 'der Kaffee', tone: 'a' }, { text: 'die Tasse', tone: 'b' }, { text: 'die Kaffeetasse', tone: 'b' }],
            [{ text: 'das Zimmer', tone: 'a' }, { text: 'der Schlüssel', tone: 'b' }, { text: 'der Zimmerschlüssel', tone: 'b' }],
            [{ text: 'das Hotel', tone: 'a' }, { text: 'das Zimmer', tone: 'b' }, { text: 'das Hotelzimmer', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali joins compounds the exact same way — main noun at the end (बसपार्क, खानेपानी)! Never guess from the first piece: say "die Haustür" (because of die Tür), NOT "das Haustür"!',
          ne: 'नेपालीमा पनि जोडिएका शब्दमा मुख्य शब्द अन्त्यमै हुन्छ (बसपार्क, खानेपानी)! त्यसैले पहिलो भाग हेरेर "das Haustür" नभन्नुहोस्, अन्तिम शब्द die Tür हेरेर "die Haustür" भन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Wo ist ' }, { text: 'der ', tone: 'b' }, { text: 'Zimmer', tone: 'a' }, { text: 'schlüssel', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Where is the room key?', ne: 'कोठाको चाबी कहाँ छ?' },
          },
          {
            parts: [{ text: 'Lakshmi trinkt ' }, { text: 'einen ', tone: 'b' }, { text: 'Apfel', tone: 'a' }, { text: 'saft', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Lakshmi is drinking an apple juice.', ne: 'लक्ष्मी स्याउको जुस पिउँदैछिन्।' },
          },
          {
            parts: [{ text: 'Das ', tone: 'b' }, { text: 'Hotel', tone: 'a' }, { text: 'zimmer', tone: 'b' }, { text: ' hat einen kleinen Balkon.' }],
            gloss: { en: 'The hotel room has a small balcony.', ne: 'होटलको कोठामा सानो बाल्कोनी छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Ist das ' }, { text: 'deine ', tone: 'b' }, { text: 'Kaffee', tone: 'a' }, { text: 'tasse', tone: 'b' }, { text: '?' }],
            gloss: { en: 'Is that your coffee cup?', ne: 'यो तिम्रो कफी कप हो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja! Und daneben steht ' }, { text: 'dein ', tone: 'b' }, { text: 'Tee', tone: 'a' }, { text: 'glas', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Yes! And next to it is your tea glass.', ne: 'अँ! अनि त्यसको छेउमा तिम्रो चियाको गिलास छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Lange Wörter von rechts nach links lesen',
          en: 'Decode mega-words instantly by reading right to left',
          ne: 'जतिसुकै लामो शब्द भए पनि दायाँबाट बायाँ पढेर अर्थ निकाल्नुहोस्',
        },
        explain: {
          en: 'Never panic at a 20-letter German word — chop it into familiar mini-words and read from the LAST piece backwards.',
          ne: 'लामो जर्मन शब्द देखेर नआत्तिनुहोस् — त्यसलाई चिनेका साना शब्दमा टुक्र्याएर अन्त्यबाट अगाडितिर पढ्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wo ist ' },
              { text: 'die ', tone: 'b' },
              { text: 'Bus', tone: 'a', arrow: { en: 'for buses', ne: 'बसको' }, align: 'right' },
              { text: 'haltestelle', tone: 'b', arrow: { en: 'stop (die)', ne: 'बिसौनी (die)' }, pos: 'top', align: 'center' },
              { text: ' am ' },
              { text: 'Haupt', tone: 'a' },
              { text: 'bahnhof', tone: 'b', arrow: { en: 'station (der)', ne: 'स्टेसन (der)' }, align: 'left' },
              { text: '?' },
            ],
            gloss: {
              en: 'Where is the bus stop at the main train station?',
              ne: 'मुख्य रेल स्टेसनको बस स्टप कहाँ छ?',
            },
          },
        ],
        scene: 'directions-map',
        sceneTone: 'a',
        memo: {
          en: 'Try decoding "die Sommerferienwohnung" from right to left: Wohnung (apartment) -> Ferien (holiday) -> Sommer (summer) = summer holiday apartment, always "die"!',
          ne: 'दायाँबाट बायाँ पढ्दै अभ्यास गर्नुहोस्: "die Sommerferienwohnung" -> Wohnung (फ्ल्याट) + Ferien (बिदा) + Sommer (गर्मी) = गर्मी बिदाको फ्ल्याट, र अन्त्यमा Wohnung भएकाले सधैँ die!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Die ', tone: 'b' }, { text: 'Sprach', tone: 'a' }, { text: 'schule', tone: 'b' }, { text: ' liegt direkt im Zentrum.' }],
            gloss: { en: 'The language school is right in the city center.', ne: 'भाषा स्कुल ठीक सहरको बीचमा छ।' },
          },
          {
            parts: [{ text: 'Der ', tone: 'b' }, { text: 'Kinder', tone: 'a' }, { text: 'arzt', tone: 'b' }, { text: ' ist sehr geduldig.' }],
            gloss: { en: 'The pediatrician (children’s doctor) is very patient.', ne: 'बच्चाको डाक्टर एकदम धैर्यशील हुनुहुन्छ।' },
          },
          {
            parts: [{ text: 'Jonas braucht ein neues ' }, { text: 'Wörter', tone: 'a' }, { text: 'buch', tone: 'b' }, { text: '.' }],
            gloss: { en: 'Jonas needs a new dictionary (word-book).', ne: 'जोनसलाई एउटा नयाँ डिक्सनरी (शब्द-किताब) चाहिन्छ।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was bedeutet "' }, { text: 'Hand', tone: 'a' }, { text: 'schuh', tone: 'b' }, { text: '"?' }],
            gloss: { en: 'What does "Handschuh" mean?', ne: '"Handschuh" को अर्थ के हो?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Wörtlich "Schuh für die Hand"! Und weil es ' }, { text: 'der Schuh', tone: 'b' }, { text: ' ist, heißt es ' }, { text: 'der Handschuh', tone: 'b' }, { text: '!' }],
            gloss: { en: 'Literally "shoe for the hand" (glove)! And because it is der Schuh, it is der Handschuh!', ne: 'सीधा अर्थमा "हातको जुत्ता" (पञ्जा)! अनि der Schuh भएकाले der Handschuh हुन्छ!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Kleine Klebebuchstaben: -s-, -n-, -er-',
          en: 'Spot tiny pronunciation glue letters (-s-, -n-, -er-) between pieces',
          ne: 'शब्द जोड्दा बीचमा आउने साना अक्षर (-s-, -n-, -er-) चिन्नुहोस्',
        },
        explain: {
          en: 'German often slips a tiny linking letter (-s-, -n-, -e-, or -er-) between pieces so long compounds roll off the tongue easily.',
          ne: 'दुइटा शब्द जोड्दा उच्चारण सजिलो होस् भनेर जर्मनमा कहिलेकाहीँ बीचमा सानो अक्षर (-s-, -n-, -er-) थपिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wir fahren mit der ' },
              { text: 'Straße', tone: 'a' },
              { text: 'n', tone: 'b', arrow: { en: 'glue -n-', ne: 'जोड्ने -n-' }, pos: 'top', align: 'right' },
              { text: 'bahn', tone: 'b' },
              { text: ' zum ' },
              { text: 'Geburt', tone: 'a' },
              { text: 's', tone: 'b', arrow: { en: 'glue -s-', ne: 'जोड्ने -s-' }, align: 'left' },
              { text: 'tag', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'We are taking the tram to the birthday party.',
              ne: 'हामी ट्राम चढेर जन्मदिनको पार्टीमा जाँदैछौँ।',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Common linking glue letters (Fugenlaute)',
            ne: 'बीचमा आउने सामान्य जोड्ने अक्षर',
          },
          headers: [
            { label: { en: 'Glue letter', ne: 'जोड्ने अक्षर' }, tone: 'b' },
            { label: { en: 'Parts', ne: 'टुक्राहरू' }, tone: 'a' },
            { label: { en: 'Real German word', ne: 'जर्मन शब्द' }, tone: 'b' },
          ],
          rows: [
            [{ text: '-s-', tone: 'b' }, { text: 'Geburt + Tag / Einkauf + Zettel', tone: 'a' }, { text: 'der Geburtstag · der Einkaufszettel', tone: 'b' }],
            [{ text: '-n-', tone: 'b' }, { text: 'Straße + Bahn / Sonne + Brille', tone: 'a' }, { text: 'die Straßenbahn · die Sonnenbrille', tone: 'b' }],
            [{ text: '-er-', tone: 'b' }, { text: 'Kind + Zimmer / Bild + Buch', tone: 'a' }, { text: 'das Kinderzimmer · das Bilderbuch', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Those little glue letters (-s-, -n-, -er-) are just for smooth sound — they NEVER change the article! Say "der Geburtstag" and "die Straßenbahn", not "der Geburttag" or "die Straßebahn"!',
          ne: 'बीचका साना अक्षर (-s-, -n-, -er-) उच्चारण सजिलो पार्न मात्र हुन् — यिनले आर्टिकल कहिल्यै बदल्दैनन्! "der Geburtstag" र "die Straßenbahn" भन्नुहोस्, "der Geburttag" नलेख्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [{ text: 'Vergiss deine ' }, { text: 'Sonne', tone: 'a' }, { text: 'n', tone: 'b' }, { text: 'brille', tone: 'b' }, { text: ' nicht!' }],
            gloss: { en: 'Do not forget your sunglasses!', ne: 'आफ्नो सनग्लास नबिर्सिनू है!' },
          },
          {
            parts: [{ text: 'Der ', tone: 'b' }, { text: 'Einkauf', tone: 'a' }, { text: 's', tone: 'b' }, { text: 'zettel', tone: 'b' }, { text: ' liegt in der Küche.' }],
            gloss: { en: 'The shopping list is lying in the kitchen.', ne: 'किनमेलको लिस्ट भान्सामा छ।' },
          },
          {
            parts: [{ text: 'Die Kinder spielen im ' }, { text: 'Kind', tone: 'a' }, { text: 'er', tone: 'b' }, { text: 'zimmer', tone: 'b' }, { text: '.' }],
            gloss: { en: 'The children are playing in the kids’ room.', ne: 'केटाकेटीहरू बच्चाको कोठामा खेलिरहेका छन्।' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du den ' }, { text: 'Einkauf', tone: 'a' }, { text: 's', tone: 'b' }, { text: 'zettel', tone: 'b' }, { text: ' dabei?' }],
            gloss: { en: 'Do you have the shopping list with you?', ne: 'तिमीसँग किनमेलको लिस्ट छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, und wir fahren mit der ' }, { text: 'Straße', tone: 'a' }, { text: 'n', tone: 'b' }, { text: 'bahn', tone: 'b' }, { text: ' direkt zum Markt!' }],
            gloss: { en: 'Yes, and we are taking the tram straight to the market!', ne: 'अँ, अनि हामी ट्राम चढेर सीधा बजार जान्छौँ!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'In any German compound noun, the LAST word always decides der, die, or das and the plural (das Haus + die Tür -> die Haustür).',
        'Decode long German words instantly by splitting them and reading from right to left (der Kinderarzt, die Bushaltestelle).',
        'Watch for smooth linking glue letters like -s-, -n-, and -er- between parts (der Geburtstag, die Straßenbahn, das Kinderzimmer).',
      ],
      ne: [
        'जुनसुकै जोडिएको जर्मन शब्दमा अन्तिम शब्दले सधैँ der, die वा das र प्लुरल तोक्छ (das Haus + die Tür -> die Haustür)।',
        'लामा शब्दलाई साना टुक्रामा बाँडेर दायाँबाट बायाँ पढ्दा तुरुन्त अर्थ निस्किन्छ (der Kinderarzt, die Bushaltestelle)।',
        'बीचमा उच्चारण सजिलो पार्ने -s-, -n- वा -er- अक्षर देखिन सक्छन् (der Geburtstag, die Straßenbahn, das Kinderzimmer)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Last word wins: pick the article', ne: 'अन्तिम शब्द हेरेर आर्टिकल छान्नुहोस्' },
        instruction: { en: 'Check the LAST piece of each compound and tap der, die, or das.', ne: 'हरेक लामो शब्दको अन्तिम भाग हेरेर der, die वा das छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Der', 'Die', 'Das'],
          circled: 'Die',
          after: 'Haustür ist zu.',
        },
        slashItems: [
          { id: '025-s1', before: '', options: ['Der', 'Die', 'Das'], correct: 'Der', after: 'Deutschkurs beginnt um neun.' },
          { id: '025-s2', before: '', options: ['Der', 'Die', 'Das'], correct: 'Die', after: 'Kaffeetasse ist heiß.' },
          { id: '025-s3', before: '', options: ['Der', 'Die', 'Das'], correct: 'Das', after: 'Hotelzimmer ist sehr sauber.' },
          { id: '025-s4', before: '', options: ['Der', 'Die', 'Das'], correct: 'Der', after: 'Zimmerschlüssel liegt hier.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Glue two nouns into one compound', ne: 'दुई नाउन जोडेर एउटै शब्द बनाउनुहोस्' },
        instruction: { en: 'Write the article (from the last word!) + the joined German compound.', ne: 'अन्तिम शब्दको आर्टिकलसहित जोडिएको एउटै जर्मन शब्द लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'das Haus + die Tür',
          answer: 'die Haustür',
        },
        transformItems: [
          { id: '025-t1', cue: 'der Kaffee + die Tasse', accepted: ['die Kaffeetasse'], displayAnswer: 'die Kaffeetasse' },
          { id: '025-t2', cue: 'der Apfel + der Saft', accepted: ['der Apfelsaft'], displayAnswer: 'der Apfelsaft' },
          { id: '025-t3', cue: 'die Sprache + die Schule', accepted: ['die Sprachschule'], displayAnswer: 'die Sprachschule' },
          { id: '025-t4', cue: 'das Hotel + das Zimmer', accepted: ['das Hotelzimmer'], displayAnswer: 'das Hotelzimmer' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Spot the natural glue letter', ne: 'सही जोड्ने अक्षर भएको शब्द छान्नुहोस्' },
        instruction: { en: 'Tap the real contemporary German compound word.', ne: 'सही र स्वाभाविक जर्मन जोडिएको शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Morgen ist mein',
          options: ['Geburtstag', 'Geburttag'],
          circled: 'Geburtstag',
          after: '!',
        },
        slashItems: [
          { id: '025-s5', before: 'Wir fahren mit der', options: ['Straßenbahn', 'Straßebahn'], correct: 'Straßenbahn', after: '.' },
          { id: '025-s6', before: 'Wo ist meine', options: ['Sonnenbrille', 'Sonnebrille'], correct: 'Sonnenbrille', after: '?' },
          { id: '025-s7', before: 'Der', options: ['Einkaufszettel', 'Einkaufzettel'], correct: 'Einkaufszettel', after: 'liegt auf dem Tisch.' },
          { id: '025-s8', before: 'Das', options: ['Kinderzimmer', 'Kindzimmer'], correct: 'Kinderzimmer', after: 'ist sehr hell.' },
        ],
      },
    ],
    yourTurn: {
      id: '025-own',
      cue: {
        en: 'Write one short German sentence using a compound noun (like Deutschkurs, Haustür, Kaffeetasse, Apfelsaft, Straßenbahn, Geburtstag, Hauptbahnhof, Kinderzimmer, Sonnenbrille).',
        ne: 'कुनै जोडिएको जर्मन शब्द (जस्तै Deutschkurs, Haustür, Kaffeetasse, Apfelsaft, Straßenbahn, Geburtstag, Hauptbahnhof, Kinderzimmer) राखेर एउटा छोटो वाक्य लेख्नुहोस्।',
      },
      example: 'Mein Deutschkurs ist in der Nähe vom Hauptbahnhof.',
      placeholder: {
        en: 'e.g. Die Straßenbahn fährt direkt zum Hauptbahnhof.',
        ne: 'जस्तै: Die Straßenbahn fährt direkt zum Hauptbahnhof.',
      },
      checkRule: {
        groups: [
          ['(?:deutschkurs|sprachkurs|sprachschule|haustür|haustuer|kaffeetasse|kaffeemaschine|apfelsaft|apfelkuchen|käsekuchen|kaesekuchen|straßenbahn|strassenbahn|geburtstag|geburtstagskuchen|geburtstagsfeier|geburtstagsgeschenk|hauptbahnhof|bahnhof|kinderzimmer|hotelzimmer|schlafzimmer|wohnzimmer|badezimmer|esszimmer|arbeitszimmer|zimmerschlüssel|zimmerschluessel|hausschlüssel|hausschluessel|autoschlüssel|autoschluessel|küchentisch|kuechentisch|sonnenbrille|einkaufszettel|wörterbuch|woerterbuch|bushaltestelle|kinderarzt|deutschlehrer|deutschlehrerin|handschuh|teeglas|bilderbuch|sommerferienwohnung|ferienwohnung|hausaufgaben|fahrrad|regenschirm|supermarkt|weihnachtsmarkt|wochenmarkt|flohmarkt|wochenende|handtuch|krankenhaus|flughafen|kühlschrank|kuehlschrank|schreibtisch|kopfschmerzen|halsschmerzen|arbeitsplatz|parkplatz|spielplatz|sportplatz|mittagessen|abendessen|frühstück|fruehstueck|mittagspause|arbeitstag|sommerurlaub|winterurlaub|obstsalat|wintermantel|regenjacke|reisepass|führerschein|fuehrerschein|hausnummer|telefonnummer|handynummer|stadtplan|fahrkarte|eintrittskarte|tageskarte|speisekarte|buchhandlung)'],
          ['\\b(?:der|die|das|den|dem|ein|eine|einen|einem|einer|kein|keine|keinen|keinem|keiner|mein|meine|meinen|meinem|meiner|dein|deine|deinen|deinem|deiner|sein|seine|seinen|seinem|seiner|ihr|ihre|ihren|ihrem|ihrer|unser|unsere|unseren|unserem|unserer|euer|eure|euren|eurem|eurer|dieser|diese|dieses|diesen|diesem|im|am|ins|zum|zur|vom|beim)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Include one German compound noun (like Deutschkurs, Haustür, Straßenbahn, Geburtstag, Apfelsaft) with its article.',
          ne: 'कुनै जोडिएको जर्मन नाउन (जस्तै Deutschkurs, Haustür, Straßenbahn, Geburtstag) लाई सही आर्टिकलसहित वाक्यमा राख्नुहोस्।',
        },
        success: {
          en: 'Awesome! Long German words are no longer scary once you read them from the end.',
          ne: 'गजब! अब अन्तिम शब्द हेरेर जतिसुकै लामो जर्मन शब्द पनि सजिलै बुझ्न सकिन्छ।',
        },
      },
    },
  },
];
