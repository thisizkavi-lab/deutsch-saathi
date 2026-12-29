// German Essential Grammar — Section 07 (Chapters 067–075)
// Passiv, Plusquamperfekt & Infinitivsätze

export const chapters = [
  // =========================================================================
  // CHAPTER 067 — Plusquamperfekt & nachdem / bevor (Vorzeitigkeit)
  // =========================================================================
  {
    id: '067',
    number: 67,
    sectionId: 7,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Plusquamperfekt & nachdem / bevor (Vorzeitigkeit)',
    enTitle: 'The earlier past: had done (Plusquamperfekt) + nachdem',
    neTitle: 'विगतभन्दा पहिलेको काम (Plusquamperfekt र nachdem)',
    enSubtitle: 'Show which of two past events happened FIRST using hatte/war + Partizip II, especially with nachdem.',
    neSubtitle: 'विगतका दुई घटनामध्ये कुन पहिले भयो देखाउन hatte/war + Partizip II र nachdem चलाउनुहोस्।',
    patternPreview: 'Nachdem ich geduscht hatte, frühstückte ich. · Als ich ankam, war der Zug schon abgefahren.',
    sourceRef: 'B-Grammatik §1.1.5, §8.2',
    thumbScene: 'transit-train',
    searchTerms: '067 67 b1 plusquamperfekt & nachdem / bevor (vorzeitigkeit) the earlier past: had done (plusquamperfekt) + nachdem विगतभन्दा पहिलेको काम (plusquamperfekt र nachdem) show which of two past events happened first using hatte/war + partizip ii, especially with nachdem. विगतका दुई घटनामध्ये कुन पहिले भयो देखाउन hatte/war + partizip ii र nachdem चलाउनुहोस्। nachdem ich geduscht hatte, frühstückte ich. · als ich ankam, war der zug schon abgefahren. b-grammatik §1.1.5, §8.2',
    colorKey: {
      aLabel: {
        en: 'Earlier past (hatte / war + Partizip II)',
        ne: 'पहिले भएको काम (hatte / war + Partizip II)',
      },
      bLabel: {
        en: 'Later past (Präteritum / Perfekt)',
        ne: 'त्यसपछिको काम (Präteritum / Perfekt)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Plusquamperfekt: hatte / war + Partizip II',
          en: 'Build the earlier past by swapping habe -> hatte and bin -> war',
          ne: 'Perfekt बाटै सजिलै बन्छ: habe -> hatte र bin -> war',
        },
        explain: {
          en: 'To show that one past event happened BEFORE another past event, take your normal Perfekt sentence and swap habe/bin into hatte/war.',
          ne: 'विगतका दुई काममध्ये एउटा अझ पहिले नै भइसकेको देखाउन सामान्य Perfekt को habe/bin लाई hatte/war मा बदल्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Als ich am Bahnhof ' },
              {
                text: 'ankam',
                tone: 'b',
                arrow: { en: 'later past', ne: 'पछिको घटना' },
                pos: 'top',
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'war',
                tone: 'a',
                arrow: { en: 'earlier helper', ne: 'पहिलेको हेल्पर' },
                align: 'right',
              },
              { text: ' der Zug schon ' },
              {
                text: 'abgefahren',
                tone: 'a',
                arrow: { en: 'Partizip II at end', ne: 'अन्त्यमा Partizip II' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'When I arrived at the station, the train had already departed.',
              ne: 'म स्टेसन पुग्दा ट्रेन पहिले नै छुटिसकेको थियो।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi ' },
              {
                text: 'hatte',
                tone: 'a',
                arrow: { en: 'had (hatte)', ne: 'पहिले नै (hatte)' },
                align: 'right',
              },
              { text: ' das Zimmer schon ' },
              {
                text: 'aufgeräumt',
                tone: 'a',
              },
              { text: ', als Jonas ' },
              {
                text: 'klingelte',
                tone: 'b',
                arrow: { en: 'happened second', ne: 'दोस्रो घटना' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi had already tidied the room when Jonas rang the bell.',
              ne: 'जोनसले घण्टी बजाउँदा लक्ष्मीले कोठा पहिले नै मिलाइसकेकी थिइन्।',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Perfekt -> Plusquamperfekt: keep the exact same haben/sein choice!',
            ne: 'Perfekt -> Plusquamperfekt: haben र sein को छनोट उही रहन्छ!',
          },
          headers: [
            { label: { en: 'Perfekt (now-past)', ne: 'Perfekt (सामान्य विगत)' }, tone: 'b' },
            { label: { en: 'Plusquamperfekt (earlier past)', ne: 'Plusquamperfekt (पहिलेको विगत)' }, tone: 'a' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'Ich habe gegessen.', tone: 'b' }, { text: 'Ich hatte gegessen.', tone: 'a' }, { text: 'I had eaten.' }],
            [{ text: 'Du hast angerufen.', tone: 'b' }, { text: 'Du hattest angerufen.', tone: 'a' }, { text: 'You had called.' }],
            [{ text: 'Er ist angekommen.', tone: 'b' }, { text: 'Er war angekommen.', tone: 'a' }, { text: 'He had arrived.' }],
            [{ text: 'Wir sind geblieben.', tone: 'b' }, { text: 'Wir waren geblieben.', tone: 'a' }, { text: 'We had stayed.' }],
          ],
        },
        memo: {
          en: 'Movement and change-of-state verbs still use sein (war) in Plusquamperfekt! Say "Der Zug war schon abgefahren", not "Der Zug hatte schon abgefahren".',
          ne: 'हिँड्डुल र अवस्था बदलिने भर्बमा Plusquamperfekt मा पनि war नै लाग्छ! "Der Zug war schon abgefahren" भन्नुहोस्, "Der Zug hatte schon abgefahren" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Als wir im Kino ' },
              { text: 'ankamen', tone: 'b' },
              { text: ', ' },
              { text: 'hatte', tone: 'a' },
              { text: ' der Film schon ' },
              { text: 'begonnen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'When we arrived at the cinema, the movie had already started.',
              ne: 'हामी हलमा पुग्दा फिल्म पहिले नै सुरु भइसकेको थियो।',
            },
          },
          {
            parts: [
              { text: 'Tobias ' },
              { text: 'war', tone: 'a' },
              { text: ' gerade ' },
              { text: 'eingeschlafen', tone: 'a' },
              { text: ', als sein Handy ' },
              { text: 'vibrierte', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Tobias had just fallen asleep when his phone vibrated.',
              ne: 'टोबियास भर्खरै निदाएको थियो, त्यत्तिकैमा उसको फोन भाइब्रेट भयो।',
            },
          },
          {
            parts: [
              { text: 'Ich ' },
              { text: 'kannte', tone: 'b' },
              { text: ' die Stadt gut, weil ich dort ' },
              { text: 'studiert hatte', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'I knew the city well because I had studied there.',
              ne: 'मलाई त्यो सहर राम्ररी थाहा थियो, किनभने मैले त्यहाँ पढेको थिएँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du Lena gestern Abend auf der Party noch getroffen?' }],
            gloss: { en: 'Did you still catch Lena at the party last night?', ne: 'हिजो बेलुका पार्टीमा लेनालाई भेट्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Leider nicht! Als ich ' },
              { text: 'kam', tone: 'b' },
              { text: ', ' },
              { text: 'war', tone: 'a' },
              { text: ' sie schon nach Hause ' },
              { text: 'gegangen', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: 'Sadly not! When I got there, she had already gone home.', ne: 'अहँ भेटिनँ! म पुग्दा ऊ पहिले नै घर गइसकेकी थिई।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'nachdem: Immer eine Zeitstufe zurück!',
          en: 'Pair nachdem cleanly: one step earlier in the nachdem-clause',
          ne: 'nachdem सँगको जोडी: सधैँ एक कदम अघिल्लो टेन्स!',
        },
        explain: {
          en: 'Because nachdem means "after", the nachdem-clause always sits one tense further back: Plusquamperfekt with past, or Perfekt with present.',
          ne: 'nachdem ("पछि") ले पहिले सकिएको काम जनाउँछ, त्यसैले विगतमा nachdem-भागमा Plusquamperfekt र मुख्य भागमा Präteritum/Perfekt बस्छ (वर्तमानमा चाहिँ Perfekt + Präsens)।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Nachdem',
                tone: 'a',
                arrow: { en: 'after (verb at end)', ne: 'पछि (भर्ब अन्त्यमा)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ich ' },
              {
                text: 'geduscht hatte',
                tone: 'a',
                arrow: { en: 'step 1: Plusquamperfekt', ne: 'काम १: पहिलेको विगत' },
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'frühstückte',
                tone: 'b',
                arrow: { en: 'step 2: Präteritum', ne: 'काम २: त्यसपछि' },
                pos: 'top',
                align: 'left',
              },
              { text: ' ich.' },
            ],
            gloss: {
              en: 'After I had showered, I had breakfast.',
              ne: 'नुहाइसकेपछि मैले खाजा खाएँ।',
            },
          },
          {
            parts: [
              {
                text: 'Nachdem',
                tone: 'a',
              },
              { text: ' ich ' },
              {
                text: 'gegessen',
                tone: 'a',
              },
              { text: ' ' },
              {
                text: 'habe',
                tone: 'a',
                arrow: { en: 'Perfekt for now-habit', ne: 'अहिलेको बानीमा Perfekt' },
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'gehe',
                tone: 'b',
                arrow: { en: 'Präsens main clause', ne: 'मुख्य भाग Präsens' },
                pos: 'top',
                align: 'left',
              },
              { text: ' ich kurz spazieren.' },
            ],
            gloss: {
              en: 'After I have eaten, I go for a short walk.',
              ne: 'खाना खाइसकेपछि म एकछिन घुम्न जान्छु।',
            },
          },
        ],
        scene: 'morning-street',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'The golden nachdem tense ladder (always step one level back!)',
            ne: 'nachdem को सुनौलो नियम (सधैँ एक तह पछाडिको टेन्स!)',
          },
          headers: [
            { label: { en: 'Timeline', ne: 'समय' } },
            { label: { en: 'nachdem-clause (earlier)', ne: 'nachdem-भाग (पहिले)' }, tone: 'a' },
            { label: { en: 'Main clause (later)', ne: 'मुख्य भाग (पछि)' }, tone: 'b' },
          ],
          rows: [
            [
              { text: 'Past story' },
              { text: 'Nachdem er gepackt hatte,', tone: 'a' },
              { text: 'fuhr er zum Flughafen.', tone: 'b' },
            ],
            [
              { text: 'Spoken past' },
              { text: 'Nachdem er gepackt hatte,', tone: 'a' },
              { text: 'ist er losgefahren.', tone: 'b' },
            ],
            [
              { text: 'Present / Future' },
              { text: 'Nachdem ich gelernt habe,', tone: 'a' },
              { text: 'treffe ich meine Freunde.', tone: 'b' },
            ],
          ],
        },
        memo: {
          en: 'Nepali does this naturally with "-सकेपछि" ("नुहाइसकेपछि मैले खाजा खाएँ"). In German, nachdem ALWAYS steps one tense back — say "Nachdem ich geduscht hatte, aß ich", not "Nachdem ich duschte, aß ich".',
          ne: 'नेपालीको "-सकेपछि" ("नुहाइसकेपछि मैले खाजा खाएँ") ठ्याक्कै यही हो! जर्मनमा nachdem सँग सधैँ एक कदम अघिल्लो टेन्स राख्नुहोस् — "Nachdem ich geduscht hatte, aß ich" भन्नुहोस्, "Nachdem ich duschte, aß ich" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Nachdem', tone: 'a' },
              { text: ' Hannah die Prüfung ' },
              { text: 'bestanden hatte', tone: 'a' },
              { text: ', ' },
              { text: 'feierten', tone: 'b' },
              { text: ' wir alle zusammen.' },
            ],
            gloss: {
              en: 'After Hannah had passed the exam, we all celebrated together.',
              ne: 'हानाले परीक्षा पास गरिसकेपछि हामी सबैले सँगै सेलिब्रेट गर्‍यौँ।',
            },
          },
          {
            parts: [
              { text: 'Jonas ' },
              { text: 'schickte', tone: 'b' },
              { text: ' die Bewerbung ab, ' },
              { text: 'nachdem', tone: 'a' },
              { text: ' er sie zweimal ' },
              { text: 'geprüft hatte', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas sent off the application after he had checked it twice.',
              ne: 'जोनसले दुईचोटि जाँचिसकेपछि आवेदन पठायो।',
            },
          },
          {
            parts: [
              { text: 'Nachdem', tone: 'a' },
              { text: ' der Regen ' },
              { text: 'aufgehört hatte', tone: 'a' },
              { text: ', ' },
              { text: 'sind', tone: 'b' },
              { text: ' wir in den Park ' },
              { text: 'gegangen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'After the rain had stopped, we went to the park.',
              ne: 'पानी रोकिसकेपछि हामी पार्क गयौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was hast du am Sonntag gemacht?' }],
            gloss: { en: 'What did you do on Sunday?', ne: 'आइतबार के गर्‍यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nachdem', tone: 'a' },
              { text: ' ich ' },
              { text: 'ausgeschlafen hatte', tone: 'a' },
              { text: ', ' },
              { text: 'habe', tone: 'b' },
              { text: ' ich mit Mia ' },
              { text: 'gefrühstückt', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: 'After I had slept in, I had breakfast with Mia.', ne: 'मज्जाले सुतिसकेपछि मैले मियासँग खाजा खाएँ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'bevor: Die umgekehrte Reihenfolge',
          en: 'Use bevor ("before") without stressing over Plusquamperfekt',
          ne: 'bevor ("अघि"): समय प्रस्ट छ भने सामान्य विगत नै चल्छ',
        },
        explain: {
          en: 'With bevor, the main clause happens FIRST and the bevor-clause happens SECOND — so using the same past tense in both halves is completely natural.',
          ne: 'bevor ("अघि") मा मुख्य भाग पहिले र bevor-भाग पछि हुन्छ, त्यसैले दुवै भागमा सामान्य विगत राख्दा पनि हुन्छ, वा पहिलेको काममा जोड दिन Plusquamperfekt चलाउन सकिन्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Bevor',
                tone: 'b',
                arrow: { en: 'happens 2nd', ne: 'दोस्रो काम' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ich ins Büro ' },
              {
                text: 'fuhr',
                tone: 'b',
              },
              { text: ', ' },
              {
                text: 'trank',
                tone: 'a',
                arrow: { en: '1st (same tense OK)', ne: 'पहिलो (उही टेन्स)' },
                align: 'left',
              },
              { text: ' ich einen starken Kaffee.' },
            ],
            gloss: {
              en: 'Before I drove to the office, I drank a strong coffee.',
              ne: 'अफिस जानुअघि मैले एउटा कडा कफी खाएँ।',
            },
          },
          {
            parts: [
              {
                text: 'Bevor',
                tone: 'b',
              },
              { text: ' die Gäste ' },
              {
                text: 'kamen',
                tone: 'b',
                arrow: { en: 'arrived 2nd', ne: 'पछि आए' },
                pos: 'top',
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'hatte',
                tone: 'a',
                arrow: { en: 'already done (emphasis)', ne: 'पहिले नै सकिएको जोड' },
                align: 'left',
              },
              { text: ' Ben alles ' },
              { text: 'vorbereitet', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Before the guests arrived, Ben had already prepared everything.',
              ne: 'पाहुना आउनुअघि नै बेनले सबै तयारी गरिसकेको थियो।',
            },
          },
        ],
        scene: 'kitchen-cooking',
        sceneTone: 'b',
        memo: {
          en: 'Watch the Verb-Comma-Verb rule when nachdem or bevor starts the sentence! Say "Bevor ich gehe, rufe ich dich an", not "Bevor ich gehe, ich rufe dich an".',
          ne: 'वाक्य nachdem वा bevor बाट सुरु हुँदा कमापछि तुरुन्तै भर्ब आउँछ! "Bevor ich gehe, rufe ich dich an" भन्नुहोस्, "Bevor ich gehe, ich rufe dich an" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi ' },
              { text: 'schloss', tone: 'a' },
              { text: ' alle Fenster, ' },
              { text: 'bevor', tone: 'b' },
              { text: ' sie die Wohnung ' },
              { text: 'verließ', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi closed all the windows before she left the apartment.',
              ne: 'लक्ष्मीले कोठाबाट निस्कनुअघि सबै झ्याल बन्द गरिन्।',
            },
          },
          {
            parts: [
              { text: 'Bevor', tone: 'b' },
              { text: ' Frau Weber nach München ' },
              { text: 'zog', tone: 'b' },
              { text: ', ' },
              { text: 'hatte', tone: 'a' },
              { text: ' sie zehn Jahre in Köln ' },
              { text: 'gelebt', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Before Ms. Weber moved to Munich, she had lived in Cologne for ten years.',
              ne: 'श्रीमती वेबर म्युनिख सर्नुअघि दस वर्ष कोलोनमा बसेकी थिइन्।',
            },
          },
          {
            parts: [
              { text: 'Bevor', tone: 'b' },
              { text: ' du das Formular ' },
              { text: 'abschickst', tone: 'b' },
              { text: ', ' },
              { text: 'lies', tone: 'a' },
              { text: ' es bitte noch einmal ' },
              { text: 'durch', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Before you send off the form, please read it through once more.',
              ne: 'फारम पठाउनुअघि एकचोटि फेरि राम्ररी पढ है।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Warst du gestern pünktlich am Flughafen?' }],
            gloss: { en: 'Were you at the airport on time yesterday?', ne: 'हिजो एअरपोर्टमा समयमै पुग्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Zum Glück ja! ' },
              { text: 'Bevor', tone: 'b' },
              { text: ' der Stau ' },
              { text: 'begann', tone: 'b' },
              { text: ', ' },
              { text: 'hatte', tone: 'a' },
              { text: ' mein Taxi die Autobahn schon ' },
              { text: 'verlassen', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: 'Luckily yes! Before the traffic jam started, my taxi had already left the highway.', ne: 'धन्न पुगेँ! जाम सुरु हुनुअघि नै मेरो ट्याक्सी हाइवेबाट निस्किसकेको थियो।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Form Plusquamperfekt straight from Perfekt by changing habe -> hatte and bin -> war (Der Zug war schon abgefahren).',
        'After nachdem, always step one tense further back: Plusquamperfekt + Präteritum/Perfekt in the past, or Perfekt + Präsens in the present (Nachdem ich geduscht hatte, frühstückte ich).',
        'With bevor, the main clause comes first in time, so Plusquamperfekt is optional when the order is already clear (Bevor ich fuhr, trank ich Kaffee).',
      ],
      ne: [
        'Perfekt को habe -> hatte र bin -> war बनाउनेबित्तिकै Plusquamperfekt बन्छ (Der Zug war schon abgefahren)।',
        'nachdem पछि सधैँ एक कदम अघिल्लो टेन्स राख्नुहोस्: विगतमा Plusquamperfekt + Präteritum/Perfekt (Nachdem ich geduscht hatte, frühstückte ich)।',
        'bevor मा मुख्य भाग पहिलेको काम हो, त्यसैले समय प्रस्ट हुँदा Plusquamperfekt अनिवार्य हुँदैन (Bevor ich fuhr, trank ich Kaffee)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick hatte or war for Plusquamperfekt', ne: 'Plusquamperfekt मा hatte कि war छान्नुहोस्' },
        instruction: { en: 'Tap the right past helper verb to match the Partizip II at the end.', ne: 'अन्त्यको Partizip II सँग मिल्ने hatte वा war छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Als ich ankam,',
          options: ['hatte', 'war'],
          circled: 'war',
          after: 'der Bus schon weggefahren.',
        },
        slashItems: [
          { id: '067-s1', before: 'Nachdem Lakshmi alles', options: ['gekocht hatte', 'gekocht war'], correct: 'gekocht hatte', after: ', deckte sie den Tisch.' },
          { id: '067-s2', before: 'Als Tobias aufwachte,', options: ['hatte', 'war'], correct: 'war', after: 'die Sonne längst aufgegangen.' },
          { id: '067-s3', before: 'Wir gingen erst los, nachdem der Regen', options: ['aufgehört hatte', 'aufgehört war'], correct: 'aufgehört hatte', after: '.' },
          { id: '067-s4', before: 'Bevor Lena nach Berlin zog,', options: ['hatte', 'war'], correct: 'war', after: 'sie ein Jahr in Wien geblieben.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Build the nachdem-clause in Plusquamperfekt', ne: 'Plusquamperfekt मा nachdem वाक्य बनाउनुहोस्' },
        instruction: { en: 'Turn the Perfekt cue into Plusquamperfekt at the end of the nachdem-clause.', ne: 'दिएको Perfekt संकेतलाई nachdem-भागको अन्त्यमा Plusquamperfekt बनाउनुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Nachdem ich',
          cue: 'habe geduscht',
          answer: 'geduscht hatte',
          after: ', frühstückte ich.',
        },
        transformItems: [
          {
            id: '067-t1',
            before: 'Nachdem Jonas die E-Mail',
            cue: 'hat geschrieben',
            accepted: ['geschrieben hatte'],
            displayAnswer: 'geschrieben hatte',
            after: ', schickte er sie ab.',
          },
          {
            id: '067-t2',
            before: 'Nachdem wir in Zürich',
            cue: 'sind angekommen',
            accepted: ['angekommen waren'],
            displayAnswer: 'angekommen waren',
            after: ', gingen wir sofort ins Hotel.',
          },
          {
            id: '067-t3',
            before: 'Nachdem Mia den Schlüssel',
            cue: 'hat gefunden',
            accepted: ['gefunden hatte'],
            displayAnswer: 'gefunden hatte',
            after: ', schloss sie die Tür auf.',
          },
          {
            id: '067-t4',
            before: 'Nachdem die Gäste',
            cue: 'sind gegangen',
            accepted: ['gegangen waren'],
            displayAnswer: 'gegangen waren',
            after: ', räumte Ben die Küche auf.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Join two past events with nachdem or bevor', ne: 'nachdem वा bevor बाट दुई घटना जोड्नुहोस्' },
        instruction: { en: 'Complete the second half cleanly, watching Verb-Comma-Verb order.', ne: 'कमापछि भर्बको क्रम मिलाउँदै वाक्य पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Nachdem ich bezahlt hatte,',
          cue: 'ich / ging / aus dem Laden',
          answer: 'ging ich aus dem Laden',
          after: '.',
        },
        transformItems: [
          {
            id: '067-t5',
            before: 'Nachdem wir gegessen hatten,',
            cue: 'wir / tranken / noch einen Tee',
            accepted: ['tranken wir noch einen Tee', 'haben wir noch einen Tee getrunken'],
            displayAnswer: 'tranken wir noch einen Tee',
            after: '.',
          },
          {
            id: '067-t6',
            before: 'Bevor Hannah das Haus verließ,',
            cue: 'sie / machte / das Licht aus',
            accepted: ['machte sie das Licht aus', 'hatte sie das Licht ausgemacht', 'hat sie das Licht ausgemacht'],
            displayAnswer: 'machte sie das Licht aus',
            after: '.',
          },
          {
            id: '067-t7',
            before: 'Als ich am Gleis ankam,',
            cue: 'der Zug / war / schon abgefahren',
            accepted: ['war der Zug schon abgefahren'],
            displayAnswer: 'war der Zug schon abgefahren',
            after: '.',
          },
          {
            id: '067-t8',
            before: 'Nachdem er geduscht hatte,',
            cue: 'er / fühlte / sich viel besser',
            accepted: ['fühlte er sich viel besser', 'fuehlte er sich viel besser'],
            displayAnswer: 'fühlte er sich viel besser',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '067-own',
      cue: {
        en: 'Write one German sentence with nachdem (or als) showing what you had already done before something else happened.',
        ne: 'एउटा काम भइसक्नुअघि अर्को काम के गरिसकेको थियौ भनेर nachdem (वा als) प्रयोग गरी एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Nachdem ich meine Hausaufgaben gemacht hatte, ging ich mit Freunden spazieren.',
      placeholder: {
        en: 'e.g. Nachdem ich gegessen hatte, ...',
        ne: 'जस्तै: Nachdem ich gegessen hatte, ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:nachdem|als|bevor)\\b'],
          ['\\b(?:hatte|hattest|hatten|hattet|war|warst|waren|wart)\\b'],
          ['(?:^|[\\s,(])(?:[a-zäöüß]*ge[a-zäöüß]{2,}(?:t|en|an)|[a-zäöüß]*getan|[a-zäöüß]+iert|(?:ver|be|er|ent|zer|emp|miss|über|ueber|unter)[a-zäöüß]+(?:t|en))(?=$|[\\s.,!?;:)])'],
        ],
        minWords: 6,
        hint: {
          en: 'Include nachdem (or als/bevor) plus hatte or war + Partizip II for the earlier action.',
          ne: 'nachdem (वा als/bevor) सँग पहिलेको काम देखाउन hatte वा war + Partizip II राख्नुहोस्।',
        },
        success: {
          en: 'Crisp timeline! Both past events sit in exact order.',
          ne: 'एकदम मिलेको छ! दुवै विगतका घटना स्पष्ट क्रममा बसेका छन्।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 068 — Futur I: Pläne, Versprechen & Vermutungen
  // =========================================================================
  {
    id: '068',
    number: 68,
    sectionId: 7,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Futur I: Pläne, Versprechen & Vermutungen',
    enTitle: 'Future with werden: promises, forecasts & present guesses',
    neTitle: 'भविष्य र अनुमान: werden + मूल भर्ब (Futur I)',
    enSubtitle: 'Know when everyday Präsens is enough for plans vs. when werden + base verb adds promise, forecast, or a guess.',
    neSubtitle: 'सामान्य योजनामा Präsens नै चल्छ, तर बाचा, आउने कुराको अनुमान वा अहिलेको अन्दाजमा werden + मूल भर्ब राख्नुहोस्।',
    patternPreview: 'Ich werde dir sicher helfen! · Wo ist Tom? Er wird wohl noch im Stau stehen.',
    sourceRef: 'B-Grammatik §1.1.6',
    thumbScene: 'personality-trip-plan',
    searchTerms: '068 68 b1 futur i: pläne, versprechen & vermutungen future with werden: promises, forecasts & present guesses भविष्य र अनुमान: werden + मूल भर्ब (futur i) know when everyday präsens is enough for plans vs. when werden + base verb adds promise, forecast, or a guess. सामान्य योजनामा präsens नै चल्छ, तर बाचा, आउने कुराको अनुमान वा अहिलेको अन्दाजमा werden + मूल भर्ब राख्नुहोस्। ich werde dir sicher helfen! · wo ist tom? er wird wohl noch im stau stehen. b-grammatik §1.1.6',
    colorKey: {
      aLabel: {
        en: 'Promises & forecasts (werden + verb)',
        ne: 'बाचा र आउने कुराको अनुमान (werden + भर्ब)',
      },
      bLabel: {
        en: 'Present guesses (wird wohl ... sein)',
        ne: 'अहिलेको अनुमान (wird wohl ...)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Präsens für feste Pläne vs. Futur I für Versprechen & Prognosen',
          en: 'Keep Präsens for calendar plans — save werden for promises & forecasts',
          ne: 'तय योजनामा Präsens, बाचा र पूर्वानुमानमा Futur I (werden)',
        },
        explain: {
          en: 'Everyday German uses plain Präsens plus a time word for scheduled plans, and pulls out werden + base verb at the end for promises, strong intentions, and forecasts.',
          ne: 'समय तोकिएको सामान्य योजनामा जर्मनले Präsens नै चलाउँछ, तर पक्का बाचा, दृढ इच्छा र भविष्यवाणीमा werden (ठाउँ २) + मूल भर्ब (अन्त्यमा) राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Keine Sorge, ich ' },
              {
                text: 'werde',
                tone: 'a',
                arrow: { en: 'Slot 2: werden', ne: 'ठाउँ २: werden' },
                pos: 'top',
                align: 'right',
              },
              { text: ' dir morgen sicher ' },
              {
                text: 'helfen',
                tone: 'a',
                arrow: { en: 'base verb at end', ne: 'अन्त्यमा मूल भर्ब' },
                align: 'left',
              },
              { text: '!' },
            ],
            gloss: {
              en: "Don't worry, I will definitely help you tomorrow!",
              ne: 'चिन्ता नगर, म भोलि तिमीलाई पक्का मद्दत गर्नेछु!',
            },
          },
          {
            parts: [
              { text: 'Am Wochenende ' },
              {
                text: 'wird',
                tone: 'a',
                arrow: { en: 'weather forecast', ne: 'मौसमको पूर्वानुमान' },
                align: 'right',
              },
              { text: ' es in den Bergen kräftig ' },
              {
                text: 'schneien',
                tone: 'a',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'At the weekend it is going to snow heavily in the mountains.',
              ne: 'विकएन्डमा पहाडतिर मज्जाले हिउँ पर्नेछ।',
            },
          },
        ],
        scene: 'personality-trip-plan',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Conjugate werden in Slot 2 — send the plain verb straight to the end',
            ne: 'ठाउँ २ मा werden बदलिन्छ — अन्त्यमा मूल भर्ब जस्ताको तस्तै',
          },
          headers: [
            { label: { en: 'Person', ne: 'कर्ता' } },
            { label: { en: 'werden (Slot 2)', ne: 'werden (ठाउँ २)' }, tone: 'a' },
            { label: { en: 'Middle + Base verb (End)', ne: 'बीचको भाग + मूल भर्ब (अन्त्य)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'ich' }, { text: 'werde', tone: 'a' }, { text: 'dich bald anrufen.', tone: 'a' }],
            [{ text: 'du' }, { text: 'wirst', tone: 'a' }, { text: 'die Prüfung schaffen!', tone: 'a' }],
            [{ text: 'er / sie / es' }, { text: 'wird', tone: 'a' }, { text: 'sicher pünktlich ankommen.', tone: 'a' }],
            [{ text: 'wir / sie / Sie' }, { text: 'werden', tone: 'a' }, { text: 'nächstes Jahr umziehen.', tone: 'a' }],
            [{ text: 'ihr' }, { text: 'werdet', tone: 'a' }, { text: 'euch sicher gut verstehen.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Notice du wirst and er/sie/es wird (no extra "d" on du, no "-t" on er!). And for fixed plans with a time word, Präsens sounds way more natural: "Morgen fahre ich nach Hamburg" (no werden needed!).',
          ne: 'du wirst र er/sie/es wird को हिज्जे याद राख्नुहोस् (du मा d हुँदैन, er मा t थपिँदैन)। अनि तय भएको योजनामा Präsens नै स्वाभाविक हुन्छ: "Morgen fahre ich nach Hamburg"!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ich verspreche es: Ich ' },
              { text: 'werde', tone: 'a' },
              { text: ' ab jetzt pünktlich ' },
              { text: 'sein', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'I promise: from now on I will be on time.',
              ne: 'म बाचा गर्छु: अबदेखि म समयमै आउनेछु।',
            },
          },
          {
            parts: [
              { text: 'Die Mieten in der Innenstadt ' },
              { text: 'werden', tone: 'a' },
              { text: ' wohl weiter ' },
              { text: 'steigen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Rents in the city center will probably keep rising.',
              ne: 'सहरको बीचतिर घरभाडा अझै बढ्ला जस्तो छ।',
            },
          },
          {
            parts: [
              { text: 'Nächsten Monat ' },
              { text: 'werde', tone: 'a' },
              { text: ' ich endlich meinen Führerschein ' },
              { text: 'machen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: "Next month I'm finally going to get my driver's license.",
              ne: 'अर्को महिना म बल्ल ड्राइभिङ लाइसेन्स निकाल्नेछु।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Ich bin total nervös wegen des Vorstellungsgesprächs morgen!' }],
            gloss: { en: "I'm super nervous about the job interview tomorrow!", ne: 'भोलिको इन्टरभ्यू सम्झेर म एकदम नर्भस छु!' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Du bist super vorbereitet — du ' },
              { text: 'wirst', tone: 'a' },
              { text: ' das locker ' },
              { text: 'schaffen', tone: 'a' },
              { text: '!' },
            ],
            gloss: { en: "You're really well prepared — you'll ace it easily!", ne: 'तिम्रो तयारी गज्जब छ — तिमीले मज्जाले निकाल्छौ!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Vermutung über JETZT: wird wohl ... sein',
          en: 'Make an educated guess about RIGHT NOW with werden + wohl',
          ne: 'अहिलेको अवस्था अनुमान गर्न: wird wohl / wahrscheinlich ...',
        },
        explain: {
          en: 'Surprise: Germans very often use Futur I to guess what is happening RIGHT NOW, usually adding wohl, wahrscheinlich, or sicher.',
          ne: 'जर्मनमा अहिले के भइरहेको होला भनेर अनुमान लगाउन पनि Futur I चलाइन्छ — प्रायः wohl, wahrscheinlich वा sicher सँग।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wo ist Jonas? Er ' },
              {
                text: 'wird wohl',
                tone: 'b',
                arrow: { en: 'present guess ("probably")', ne: 'अहिलेको अनुमान ("होला")' },
                pos: 'top',
                align: 'right',
              },
              { text: ' noch im Stau ' },
              {
                text: 'stehen',
                tone: 'b',
                arrow: { en: 'base verb at end', ne: 'अन्त्यमा मूल भर्ब' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: "Where is Jonas? He's probably still stuck in traffic.",
              ne: 'जोनस खोइ त? ऊ सायद अझै जाममा अड्किएको होला।',
            },
          },
          {
            parts: [
              { text: 'Frau Weber geht nicht ans Telefon — sie ' },
              {
                text: 'wird',
                tone: 'b',
                arrow: { en: 'guess about now', ne: 'अहिलेकै अन्दाज' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'wahrscheinlich',
                tone: 'b',
              },
              { text: ' in einer Besprechung ' },
              {
                text: 'sein',
                tone: 'b',
              },
              { text: '.' },
            ],
            gloss: {
              en: "Ms. Weber isn't answering — she's probably in a meeting.",
              ne: 'श्रीमती वेबरले फोन उठाउनुभएन — उहाँ सायद मिटिङमा हुनुहुन्छ होला।',
            },
          },
        ],
        scene: 'thinking-pause',
        sceneTone: 'b',
        memo: {
          en: 'Nepali uses "-होला" for present guesses ("ऊ अफिसमै होला") — German uses Futur I + wohl the exact same way! "Er wird wohl im Büro sein" is about RIGHT NOW, not tomorrow.',
          ne: 'नेपालीमा हामी अहिलेको अनुमान गर्दा "-होला" भन्छौँ ("ऊ अफिसमै होला") — जर्मनमा Futur I + wohl ठ्याक्कै त्यही हो! "Er wird wohl im Büro sein" ले भोलि होइन, अहिलेको कुरा गर्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Das Licht bei Lena ist aus — sie ' },
              { text: 'wird schon', tone: 'b' },
              { text: ' ' },
              { text: 'schlafen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: "Lena's light is off — she's probably already asleep.",
              ne: 'लेनाको कोठाको बत्ती निभेको छ — ऊ सायद सुतिसकी होली।',
            },
          },
          {
            parts: [
              { text: 'Warum antwortet Lukas nicht? Er ' },
              { text: 'wird wohl', tone: 'b' },
              { text: ' noch im Zug ' },
              { text: 'sitzen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: "Why isn't Lukas replying? He's probably still sitting on the train.",
              ne: 'लुकासले किन रिप्लाई दिएन? ऊ सायद अझै ट्रेनमै बसेको होला।',
            },
          },
          {
            parts: [
              { text: 'Keine Panik, der Schlüssel ' },
              { text: 'wird sicher', tone: 'b' },
              { text: ' irgendwo in deiner Tasche ' },
              { text: 'liegen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: "Don't panic, the key is surely lying somewhere in your bag.",
              ne: 'नआत्तिऊ, साँचो पक्कै तिम्रो झोलामा कतै होला।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Es klingelt an der Tür! Wer ist das denn?' }],
            gloss: { en: 'Someone is ringing the doorbell! Who is that?', ne: 'ढोकामा घण्टी बज्यो! को होला?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Das ' },
              { text: 'wird wohl', tone: 'b' },
              { text: ' der Paketbote ' },
              { text: 'sein', tone: 'b' },
              { text: '. Ich mache kurz auf!' },
            ],
            gloss: { en: "That'll probably be the parcel courier. I'll open it real quick!", ne: 'पार्सल ल्याउने मान्छे होला। म एकछिन ढोका खोलिदिन्छु!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Die drei Rollen von werden',
          en: "Spot werden's three hats so you never mix them up",
          ne: 'werden का तीन रूप चिन्नुहोस् — कहिल्यै नझुक्किनुहोस्',
        },
        explain: {
          en: 'Look at what sits at the end of the sentence to decode werden instantly: a noun/adjective means "become", a base verb means Future, and a Partizip II means Passive.',
          ne: 'वाक्यको अन्त्यमा के छ हेरेर werden तुरुन्तै चिनिन्छ: नाउन/विशेषण भए "बन्नु", मूल भर्ब भए Futur I, र Partizip II भए प्यासिभ!',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi ' },
              {
                text: 'wird',
                tone: 'b',
                arrow: { en: '+ noun = become', ne: '+ नाउन = बन्नु' },
                pos: 'top',
                align: 'right',
              },
              { text: ' bald ' },
              {
                text: 'Ärztin',
                tone: 'b',
              },
              { text: ' — sie ' },
              {
                text: 'wird',
                tone: 'a',
                arrow: { en: '+ Infinitiv = future', ne: '+ मूल भर्ब = भविष्य' },
                align: 'right',
              },
              { text: ' vielen Menschen ' },
              {
                text: 'helfen',
                tone: 'a',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi is becoming a doctor soon — she will help many people.',
              ne: 'लक्ष्मी छिट्टै डाक्टर बन्दै छिन् — उनले धेरै मान्छेलाई मद्दत गर्नेछिन्।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Check the ending of the sentence to read werden immediately',
            ne: 'वाक्यको अन्त्य हेरेर werden को अर्थ एकै सेकेन्डमा छुट्याउनुहोस्',
          },
          headers: [
            { label: { en: 'Pattern', ne: 'ढाँचा' } },
            { label: { en: 'Example', ne: 'उदाहरण' } },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'werden + Noun / Adj.', tone: 'b' }, { text: 'Es wird langsam kalt.', tone: 'b' }, { text: 'become ("is getting cold")' }],
            [{ text: 'werden + Infinitiv', tone: 'a' }, { text: 'Ich werde dir schreiben.', tone: 'a' }, { text: 'Futur I ("will write")' }],
            [{ text: 'werden + Partizip II', tone: 'b' }, { text: 'Die Straße wird repariert.', tone: 'b' }, { text: 'Passive ("is being repaired")' }],
          ],
        },
        memo: {
          en: 'Never translate English "will" automatically into werden for simple plans! Say "Morgen gehe ich ins Fitnessstudio" for a normal plan, and save "Ich werde mehr trainieren" for a real resolution.',
          ne: 'अङ्ग्रेजीको हरेक "will" मा werden हाल्नुपर्दैन! सामान्य योजनामा "Morgen gehe ich ins Fitnessstudio" भन्नुहोस्, तर पक्का अठोट वा बाचामा मात्र "Ich werde mehr trainieren" भन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Im November ' },
              { text: 'wird', tone: 'b' },
              { text: ' es schon um 17 Uhr ' },
              { text: 'dunkel', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'In November it already gets dark at 5 p.m.',
              ne: 'नोभेम्बरमा त ५ बजे नै अँध्यारो भइहाल्छ।',
            },
          },
          {
            parts: [
              { text: 'Morgen ' },
              { text: 'werden', tone: 'a' },
              { text: ' wir bestimmt eine gute Lösung ' },
              { text: 'finden', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Tomorrow we will definitely find a good solution.',
              ne: 'भोलि हामी पक्कै राम्रो उपाय निकाल्नेछौँ।',
            },
          },
          {
            parts: [
              { text: 'Der neue Bahnhof ' },
              { text: 'wird', tone: 'b' },
              { text: ' gerade ' },
              { text: 'gebaut', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The new train station is currently being built.',
              ne: 'नयाँ रेल स्टेसन अहिले बन्दै छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wird das Wetter morgen besser?' }],
            gloss: { en: 'Is the weather getting better tomorrow?', ne: 'भोलि मौसम अलि राम्रो होला?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, im Wetterbericht steht, die Sonne ' },
              { text: 'wird', tone: 'a' },
              { text: ' den ganzen Tag ' },
              { text: 'scheinen', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: 'Yes, the forecast says the sun will shine all day.', ne: 'हो, मौसम रिपोर्टमा दिनभरि घाम लाग्नेछ भनेको छ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use Präsens for normal dated plans, and save Futur I — werden + base verb at the end — for promises, strong intentions, and forecasts (Ich werde dir sicher helfen).',
        'Add wohl, wahrscheinlich, or sicher to Futur I to make an educated guess about RIGHT NOW (Er wird wohl noch im Stau stehen).',
        'Check the sentence ending to tell werden apart: noun/adjective = become, Infinitiv = future, Partizip II = passive (Es wird kalt / Ich werde anrufen / Es wird gebaut).',
      ],
      ne: [
        'तय भएको योजनामा Präsens नै चल्छ, तर बाचा, दृढ इच्छा र भविष्यवाणीमा Futur I — werden + मूल भर्ब — चलाउनुहोस् (Ich werde dir sicher helfen)।',
        'अहिले के भइरहेको होला भनेर अनुमान गर्न Futur I + wohl/wahrscheinlich प्रयोग गर्नुहोस् (Er wird wohl noch im Stau stehen)।',
        'वाक्यको अन्त्य हेरेर werden चिनिन्छ: नाउन/विशेषण = बन्नु, मूल भर्ब = भविष्य, Partizip II = प्यासिभ (Es wird kalt / Ich werde anrufen / Es wird gebaut)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Match the right form of werden', ne: 'मिल्ने werden को रूप छान्नुहोस्' },
        instruction: { en: 'Tap the correct conjugation of werden for each Futur I sentence.', ne: 'हरेक Futur I वाक्यमा सब्जेक्टअनुसार मिल्ने werden छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Du',
          options: ['wirst', 'wirdst'],
          circled: 'wirst',
          after: 'die Prüfung sicher bestehen!',
        },
        slashItems: [
          { id: '068-s1', before: 'Keine Sorge, ich', options: ['werde', 'wird'], correct: 'werde', after: 'dir sofort Bescheid sagen.' },
          { id: '068-s2', before: 'Am Samstag', options: ['wirst', 'wird'], correct: 'wird', after: 'es laut Prognose sehr warm bleiben.' },
          { id: '068-s3', before: 'Ihr', options: ['werden', 'werdet'], correct: 'werdet', after: 'euch in München sicher wohlfühlen.' },
          { id: '068-s4', before: 'Wo ist Hannah? Sie', options: ['wird', 'wirst'], correct: 'wird', after: 'wohl noch in der Bibliothek lernen.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Spot what werden is doing', ne: 'werden को सही अर्थ चिन्नुहोस्' },
        instruction: { en: 'Pick the sentence ending that fits the intended meaning (future, present guess, or passive).', ne: 'अर्थअनुसार वाक्यको अन्त्यमा मिल्ने शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Er wird wohl noch zu Hause',
          options: ['sein', 'ist'],
          circled: 'sein',
          after: '.',
        },
        slashItems: [
          { id: '068-s5', before: 'Ich verspreche dir, ich werde dich heute Abend', options: ['anrufen', 'angerufen'], correct: 'anrufen', after: '.' },
          { id: '068-s6', before: 'Auf der Hauptstraße wird gerade eine neue Brücke', options: ['gebaut', 'bauen'], correct: 'gebaut', after: '.' },
          { id: '068-s7', before: 'Mia antwortet nicht. Sie wird wahrscheinlich noch', options: ['schlafen', 'geschlafen'], correct: 'schlafen', after: '.' },
          { id: '068-s8', before: 'Wir werden das Problem gemeinsam', options: ['lösen', 'löst'], correct: 'lösen', after: '.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Turn into a Futur I promise or present guess', ne: 'Futur I बाचा वा अहिलेको अनुमानमा बदल्नुहोस्' },
        instruction: { en: 'Rewrite each cue using werden in Slot 2 and the base verb at the end.', ne: 'ठाउँ २ मा werden र अन्त्यमा मूल भर्ब राखेर वाक्य बनाउनुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich',
          cue: 'dir / sicher / helfen',
          answer: 'werde dir sicher helfen',
          after: '!',
        },
        transformItems: [
          {
            id: '068-t1',
            before: 'Wo ist Jonas? Er',
            cue: 'wohl / noch im Büro / sein',
            accepted: ['wird wohl noch im Büro sein', 'wird wohl noch im Buero sein', 'wird wohl noch in dem Büro sein', 'wird wohl noch in dem Buero sein'],
            displayAnswer: 'wird wohl noch im Büro sein',
            after: '.',
          },
          {
            id: '068-t2',
            before: 'Morgen',
            cue: 'es / den ganzen Tag / regnen',
            accepted: ['wird es den ganzen Tag regnen'],
            displayAnswer: 'wird es den ganzen Tag regnen',
            after: '.',
          },
          {
            id: '068-t3',
            before: 'Keine Angst, du',
            cue: 'das / bestimmt / schaffen',
            accepted: ['wirst das bestimmt schaffen'],
            displayAnswer: 'wirst das bestimmt schaffen',
            after: '!',
          },
          {
            id: '068-t4',
            before: 'Sie geht nicht ans Handy. Sie',
            cue: 'wahrscheinlich / gerade / duschen',
            accepted: ['wird wahrscheinlich gerade duschen'],
            displayAnswer: 'wird wahrscheinlich gerade duschen',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '068-own',
      cue: {
        en: 'Write one German Futur I sentence — either a promise/resolution OR a guess about where a friend is right now (with wohl/wahrscheinlich).',
        ne: 'एउटा बाचा वा अहिले साथी कहाँ होला भनेर अनुमान (wohl/wahrscheinlich सहित) गर्ने एउटा Futur I वाक्य लेख्नुहोस्।',
      },
      example: 'Ich werde dieses Jahr jeden Tag zwanzig Minuten Deutsch üben.',
      placeholder: {
        en: 'e.g. Ich werde ... / Er wird wohl ...',
        ne: 'जस्तै: Ich werde ... / Er wird wohl ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:werde|wirst|wird|werden|werdet)\\b'],
          ['(?:^|\\s)(?!werden\\b|morgen\\b|gestern\\b)[a-zäöüß]{2,}(?:en|eln|ern)(?=$|\\s*[.,!?;:—]|\\s+(?:werde|wirst|wird|werden|werdet)\\b)|\\b(?:sein|tun)(?=$|\\s*[.,!?;:—]|\\s+(?:werde|wirst|wird|werden|werdet)\\b)'],
        ],
        minWords: 4,
        hint: {
          en: 'Put werden (werde/wirst/wird/werden) in Slot 2 and the base verb at the very end.',
          ne: 'ठाउँ २ मा werden (werde/wirst/wird/werden) र वाक्यको अन्त्यमा मूल भर्ब राख्नुहोस्।',
        },
        success: {
          en: 'Spot-on Futur I! Sounds clear and confident.',
          ne: 'एकदम मिल्ने Futur I वाक्य! स्पष्ट र स्वाभाविक सुनियो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 069 — Infinitiv mit zu (vorhaben, hoffen, nicht brauchen ... zu)
  // =========================================================================
  {
    id: '069',
    number: 69,
    sectionId: 7,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Infinitiv mit zu (vorhaben, hoffen, nicht brauchen ... zu)',
    enTitle: "Building 'to do' clauses with zu + verb at the end",
    neTitle: 'zu + भर्ब जोड्ने वाक्य (गर्ने योजना छ / गर्न जरुरी छ)',
    enSubtitle: "Link planning verbs, es ist + adjective, and 'don't need to' (nicht brauchen) to a zu + base verb — and tuck zu inside split verbs!",
    neSubtitle: "vorhaben, hoffen, es ist wichtig र 'गर्नुपर्दैन' (nicht brauchen) पछि अन्त्यमा zu + मूल भर्ब राख्नुहोस्।",
    patternPreview: 'Ich habe vor, bald nach Wien zu fahren. · Du brauchst heute nicht zu kommen. · auszumachen',
    sourceRef: 'A-Grammatik §8.4, B-Grammatik §1.2.3, §8.5.2',
    thumbScene: 'office-desk',
    searchTerms: "069 69 b1 infinitiv mit zu (vorhaben, hoffen, nicht brauchen ... zu) building 'to do' clauses with zu + verb at the end zu + भर्ब जोड्ने वाक्य (गर्ने योजना छ / गर्न जरुरी छ) link planning verbs, es ist + adjective, and 'don't need to' (nicht brauchen) to a zu + base verb — and tuck zu inside split verbs! vorhaben, hoffen, es ist wichtig र 'गर्नुपर्दैन' (nicht brauchen) पछि अन्त्यमा zu + मूल भर्ब राख्नुहोस्। ich habe vor, bald nach wien zu fahren. · du brauchst heute nicht zu kommen. · auszumachen a-grammatik §8.4, b-grammatik §1.2.3, §8.5.2",
    colorKey: {
      aLabel: {
        en: 'Trigger + comma + ... zu + verb',
        ne: 'सुरुवात + कमा + ... zu + भर्ब',
      },
      bLabel: {
        en: 'Separable tuck (aufzumachen) & no-zu verbs',
        ne: 'छुटिनेमा बीचमा zu (aufzumachen)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Satzanfang + Komma + ... zu + Infinitiv',
          en: 'Attach "to do" clauses after planning verbs, es ist + adj., and haben + noun',
          ne: 'योजना, es ist + विशेषण र haben + नाउनपछि अन्त्यमा zu + मूल भर्ब',
        },
        explain: {
          en: 'After verbs like hoffen, versuchen, planen, vorhaben, vergessen — or es ist wichtig / Zeit haben — add a comma and place zu + base verb at the very end.',
          ne: 'hoffen, versuchen, planen, vorhaben, vergessen जस्ता भर्ब, वा es ist wichtig / Zeit haben पछि कमा राखेर अन्त्यमा zu + मूल भर्ब राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Ich habe vor,',
                tone: 'a',
                arrow: { en: 'plan trigger + comma', ne: 'योजना + कमा' },
                pos: 'top',
                align: 'right',
              },
              { text: ' bald nach Wien ' },
              {
                text: 'zu fahren',
                tone: 'a',
                arrow: { en: 'zu + verb at end', ne: 'अन्त्यमा zu + भर्ब' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I plan to travel to Vienna soon.',
              ne: 'मेरो छिट्टै भियना जाने योजना छ।',
            },
          },
          {
            parts: [
              {
                text: 'Es ist wichtig,',
                tone: 'a',
                arrow: { en: 'es ist + adjective', ne: 'es ist + विशेषण' },
                align: 'right',
              },
              { text: ' vor der Prüfung genug ' },
              {
                text: 'zu schlafen',
                tone: 'a',
                arrow: { en: 'to sleep', ne: 'सुत्नु' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'It is important to sleep enough before the exam.',
              ne: 'परीक्षाअघि पर्याप्त सुत्नु जरुरी छ।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Three everyday starters that trigger ", ... zu + verb"',
            ne: '", ... zu + भर्ब" तान्ने तीन दैनिक सुरुवातहरू',
          },
          headers: [
            { label: { en: 'Starter type', ne: 'सुरुवातको प्रकार' } },
            { label: { en: 'Main clause + comma', ne: 'मुख्य भाग + कमा' }, tone: 'a' },
            { label: { en: 'Rest + zu + base verb', ne: 'बाँकी + zu + मूल भर्ब' }, tone: 'a' },
          ],
          rows: [
            [
              { text: 'Planning / thinking verb' },
              { text: 'Ich versuche,', tone: 'a' },
              { text: 'jeden Tag Deutsch zu sprechen.', tone: 'a' },
            ],
            [
              { text: 'es ist + Adjective' },
              { text: 'Es ist nicht leicht,', tone: 'a' },
              { text: 'in München ein Zimmer zu finden.', tone: 'a' },
            ],
            [
              { text: 'haben + Noun' },
              { text: 'Hast du Lust,', tone: 'a' },
              { text: 'heute Abend ins Kino zu gehen?', tone: 'a' },
            ],
          ],
        },
        memo: {
          en: 'Notice the word order! English puts "to" near the front ("to speak German every day"), while German drops "zu + verb" at the VERY END ("jeden Tag Deutsch zu sprechen") — just like Nepali!',
          ne: 'अङ्ग्रेजीमा "to speak" सुरुतिर आउँछ, तर जर्मनमा "zu sprechen" सिधै अन्त्यमा जान्छ — ठ्याक्कै नेपालीको "हरेक दिन जर्मन बोल्न" जस्तै!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Tobias hat ' },
              { text: 'vergessen,', tone: 'a' },
              { text: ' das Fenster ' },
              { text: 'zu schließen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Tobias forgot to close the window.',
              ne: 'टोबियासले झ्याल बन्द गर्न बिर्स्यो।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi hat heute ' },
              { text: 'keine Zeit,', tone: 'a' },
              { text: ' lange ' },
              { text: 'zu kochen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: "Lakshmi doesn't have time to cook for long today.",
              ne: 'लक्ष्मीसँग आज लामो समय लगाएर पकाउने फुर्सद छैन।',
            },
          },
          {
            parts: [
              { text: 'Wir haben ' },
              { text: 'beschlossen,', tone: 'a' },
              { text: ' am Sonntag an den See ' },
              { text: 'zu fahren', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'We decided to go to the lake on Sunday.',
              ne: 'हामीले आइतबार तालतिर जाने निर्णय गर्‍यौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Hast du ' },
              { text: 'Lust,', tone: 'a' },
              { text: ' nach dem Kurs einen Kaffee ' },
              { text: 'zu trinken', tone: 'a' },
              { text: '?' },
            ],
            gloss: { en: 'Do you feel like grabbing a coffee after class?', ne: 'क्लासपछि कफी खान जाने मन छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, super gern! Ich ' },
              { text: 'hoffe,', tone: 'a' },
              { text: ' noch einen Platz draußen ' },
              { text: 'zu bekommen', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: "Yes, I'd love to! I hope to still get a seat outside.", ne: 'अँ, एकदम जान्छु! बाहिर बस्ने ठाउँ पाइएला भन्ने आशा छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'nicht brauchen ... zu & trennbare Verben (auszumachen)',
          en: "Say 'don't have to' with nicht brauchen ... zu & tuck -zu- inside split verbs",
          ne: 'nicht brauchen ... zu ("गर्नुपर्दैन") र छुटिने भर्बको बीचमा -zu-',
        },
        explain: {
          en: 'Use nicht/nur/kein + brauchen + zu for everyday "don\'t have to / only need to", and tuck -zu- right between the prefix and stem of separable verbs as ONE word.',
          ne: '"गर्नुपर्दैन" भन्न nicht/kein brauchen + zu चलाउनुहोस्, अनि aufmachen जस्ता छुटिने भर्बमा चाहिँ प्रिफिक्स र भर्बको ठीक बीचमा -zu- टाँसेर एउटै शब्द (aufzumachen) बनाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Du ' },
              {
                text: 'brauchst',
                tone: 'a',
                arrow: { en: "don't have to", ne: 'गर्नुपर्दैन' },
                pos: 'top',
                align: 'right',
              },
              { text: ' heute ' },
              {
                text: 'nicht',
                tone: 'a',
              },
              { text: ' ins Büro ' },
              {
                text: 'zu kommen',
                tone: 'a',
                arrow: { en: 'always needs zu!', ne: 'zu नछुटाउनुहोस्!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: "You don't have to come to the office today.",
              ne: 'तिमी आज अफिस आउनुपर्दैन।',
            },
          },
          {
            parts: [
              { text: 'Vergiss bitte nicht, das Licht ' },
              {
                text: 'auszumachen',
                tone: 'b',
                arrow: { en: 'aus+zu+machen (1 word)', ne: 'बीचमा -zu- (१ शब्द)' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: "Please don't forget to turn off the light.",
              ne: 'कृपया बत्ती निभाउन नबिर्स है।',
            },
          },
        ],
        scene: 'home-living',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Separable verbs tuck -zu- right inside as one single word',
            ne: 'छुटिने भर्बमा -zu- ठीक बीचमा पसेर एउटै शब्द बन्छ',
          },
          headers: [
            { label: { en: 'Base separable verb', ne: 'छुटिने भर्ब' } },
            { label: { en: 'With -zu- (1 word!)', ne: '-zu- सहित (एउटै शब्द!)' }, tone: 'b' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'auf|stehen' }, { text: 'aufzustehen', tone: 'b' }, { text: 'to get up' }],
            [{ text: 'ein|kaufen' }, { text: 'einzukaufen', tone: 'b' }, { text: 'to go shopping' }],
            [{ text: 'an|rufen' }, { text: 'anzurufen', tone: 'b' }, { text: 'to call' }],
            [{ text: 'mit|bringen' }, { text: 'mitzubringen', tone: 'b' }, { text: 'to bring along' }],
          ],
        },
        memo: {
          en: 'Two classic B1 checks: 1) Always put zu with nicht brauchen ("Du brauchst nicht zu zahlen", not "Du brauchst nicht zahlen"). 2) Write separable verbs with zu as ONE word: "anzurufen", never "zu anrufen"!',
          ne: 'दुईवटा मुख्य टिप्स: १) nicht brauchen सँग सधैँ zu राख्नुहोस् ("Du brauchst nicht zu zahlen", "Du brauchst nicht zahlen" नभन्नुहोस्)। २) छुटिने भर्बमा बीचमा -zu- राख्नुहोस्: "anzurufen", "zu anrufen" कहिल्यै नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Du ' },
              { text: 'brauchst', tone: 'a' },
              { text: ' heute ' },
              { text: 'nicht', tone: 'a' },
              { text: ' ' },
              { text: 'einzukaufen', tone: 'b' },
              { text: ' — der Kühlschrank ist voll.' },
            ],
            gloss: {
              en: "You don't need to go grocery shopping today — the fridge is full.",
              ne: 'तिमीले आज किनमेल गर्नुपर्दैन — फ्रिज टन्नै भरिएको छ।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              { text: 'brauchen', tone: 'a' },
              { text: ' ' },
              { text: 'nur', tone: 'a' },
              { text: ' noch den Vertrag ' },
              { text: 'auszudrucken', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'We only still need to print out the contract.',
              ne: 'हामीले अब करारपत्र प्रिन्ट गर्न मात्र बाँकी छ।',
            },
          },
          {
            parts: [
              { text: 'Ich versuche, morgen früh um sechs ' },
              { text: 'aufzustehen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'I am trying to get up at six tomorrow morning.',
              ne: 'म भोलि बिहान ६ बजे उठ्ने कोसिस गर्दै छु।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Soll ich morgen etwas zum Essen mitbringen?' }],
            gloss: { en: 'Should I bring some food along tomorrow?', ne: 'भोलि खानेकुरा केही लिएर आऊँ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein, du ' },
              { text: 'brauchst', tone: 'a' },
              { text: ' ' },
              { text: 'nichts', tone: 'a' },
              { text: ' ' },
              { text: 'mitzubringen', tone: 'b' },
              { text: ' — ich koche für alle!' },
            ],
            gloss: { en: "No, you don't need to bring anything — I'm cooking for everyone!", ne: 'अहँ, तिमीले केही ल्याउनुपर्दैन — म सबैको लागि पकाउँछु!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Ohne zu vs. dass bei zwei Personen',
          en: 'Know which verbs drop zu — and when to switch to dass',
          ne: 'कहिले zu लाग्दैन र कहिले dass चाहिन्छ?',
        },
        explain: {
          en: 'Never use zu after modal verbs, gehen, bleiben, lassen, sehen, or hören — and switch to a dass-clause whenever the two halves have two DIFFERENT subjects.',
          ne: 'Modalverben अनि gehen, bleiben, lassen, sehen, hören पछि zu लाग्दैन — अनि वाक्यका दुई भागमा सब्जेक्ट फरक छन् भने zu होइन, dass चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wir ' },
              {
                text: 'gehen',
                tone: 'b',
                arrow: { en: 'no-zu verb', ne: 'zu नलिने भर्ब' },
                pos: 'top',
                align: 'right',
              },
              { text: ' heute Abend ' },
              {
                text: 'schwimmen',
                tone: 'b',
                arrow: { en: 'plain verb (no zu!)', ne: 'सादा भर्ब (zu हुँदैन!)' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We are going swimming tonight.',
              ne: 'हामी आज बेलुका पौडी खेल्न जाँदै छौँ।',
            },
          },
          {
            parts: [
              {
                text: 'Ich',
                tone: 'a',
                arrow: { en: 'person 1', ne: 'व्यक्ति १' },
                pos: 'top',
                align: 'right',
              },
              { text: ' hoffe, ' },
              {
                text: 'dass du',
                tone: 'b',
                arrow: { en: 'new subject -> dass', ne: 'फरक कर्ता -> dass' },
                align: 'left',
              },
              { text: ' bald wieder gesund bist.' },
            ],
            gloss: {
              en: 'I hope that you are healthy again soon.',
              ne: 'तिमी छिट्टै निको हुन्छौ भन्ने मेरो आशा छ।',
            },
          },
        ],
        scene: 'phone-call',
        sceneTone: 'b',
        memo: {
          en: 'Easy visual check: same doer on both sides -> clean zu-clause ("Ich hoffe, dich bald zu sehen"); two different doers -> dass-clause ("Ich hoffe, dass du bald kommst"). Never say "Ich kann zu schwimmen"!',
          ne: 'सजिलो जाँच: दुवै भागमा एउटै मान्छे -> zu वाक्य ("Ich hoffe, dich bald zu sehen"); दुई फरक मान्छे -> dass वाक्य ("Ich hoffe, dass du bald kommst")। अनि "Ich kann zu schwimmen" कहिल्यै नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Jonas ' },
              { text: 'lässt', tone: 'b' },
              { text: ' sein Fahrrad in der Werkstatt ' },
              { text: 'reparieren', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas is having his bike repaired at the workshop.',
              ne: 'जोनसले वर्कसपमा आफ्नो साइकल मर्मत गराउँदै छ।',
            },
          },
          {
            parts: [
              { text: 'Ich ' },
              { text: 'höre', tone: 'b' },
              { text: ' Lena im Nebenzimmer Gitarre ' },
              { text: 'spielen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'I hear Lena playing guitar in the next room.',
              ne: 'म अर्को कोठामा लेनाले गिटार बजाएको सुन्दै छु।',
            },
          },
          {
            parts: [
              { text: 'Ich habe vor,', tone: 'a' },
              { text: ' bald nach Berlin ' },
              { text: 'zu fahren', tone: 'a' },
              { text: ', und ich hoffe, ' },
              { text: 'dass du dann Zeit hast', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'I plan to go to Berlin soon, and I hope that you have time then.',
              ne: 'मेरो छिट्टै बर्लिन जाने योजना छ, अनि त्यतिबेला तिमीसँग फुर्सद हुन्छ भन्ने आशा छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Bleibst du heute im Zug sitzen oder steigst du um?' }],
            gloss: { en: 'Are you staying seated on the train today or transferring?', ne: 'आज ट्रेनमा बसिरहन्छौ कि अर्को ट्रेन फेर्छौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich ' },
              { text: 'bleibe', tone: 'b' },
              { text: ' einfach ' },
              { text: 'sitzen', tone: 'b' },
              { text: ' — der Zug fährt direkt nach Frankfurt!' },
            ],
            gloss: { en: 'I just stay seated — the train goes straight to Frankfurt!', ne: 'म यत्तिकै बसिरहन्छु — ट्रेन सिधै फ्र्याङ्कफर्ट जान्छ!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use a comma + ... zu + base verb after planning/thinking verbs, es ist + adjective, and haben + noun (Ich habe vor, bald nach Wien zu fahren).',
        'Express "don\'t have to" with nicht/kein brauchen ... zu, and tuck -zu- inside separable verbs as one word (Du brauchst nichts mitzubringen).',
        'Drop zu after modal verbs, gehen, bleiben, lassen, sehen, and hören — and switch to dass when subjects differ (Ich hoffe, dass du bald kommst).',
      ],
      ne: [
        'योजना जनाउने भर्ब, es ist + विशेषण र haben + नाउनपछि कमा र अन्त्यमा zu + मूल भर्ब राख्नुहोस् (Ich habe vor, bald nach Wien zu fahren)।',
        '"गर्नुपर्दैन" भन्न nicht brauchen ... zu चलाउनुहोस् र छुटिने भर्बको बीचमा -zu- टाँस्नुहोस् (Du brauchst nichts mitzubringen)।',
        'Modal, gehen, bleiben, lassen, sehen, hören पछि zu लाग्दैन — अनि फरक सब्जेक्ट भए dass चलाउनुहोस् (Ich hoffe, dass du bald kommst)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 3,
        heading: { en: 'With zu or without zu?', ne: 'zu लाग्छ कि लाग्दैन छान्नुहोस्' },
        instruction: { en: 'Tap the correct ending — watch out for modal verbs, gehen/lassen, and separable verbs!', ne: 'मिल्ने अन्त्य छान्नुहोस् — Modal, gehen/lassen र छुटिने भर्बमा ध्यान दिनुहोस्!' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Es ist gesund, viel Wasser',
          options: ['trinken', 'zu trinken'],
          circled: 'zu trinken',
          after: '.',
        },
        slashItems: [
          { id: '069-s1', before: 'Wir gehen am Samstag im See', options: ['schwimmen', 'zu schwimmen'], correct: 'schwimmen', after: '.' },
          { id: '069-s2', before: 'Du brauchst die Rechnung heute nicht', options: ['bezahlen', 'zu bezahlen'], correct: 'zu bezahlen', after: '.' },
          { id: '069-s3', before: 'Ich habe vergessen, meine Mutter', options: ['zu anrufen', 'anzurufen'], correct: 'anzurufen', after: '.' },
          { id: '069-s4', before: 'Hannah lässt sich morgen die Haare', options: ['schneiden', 'zu schneiden'], correct: 'schneiden', after: '.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Finish the zu-clause', ne: 'zu भएको वाक्य पूरा गर्नुहोस्' },
        instruction: { en: 'Build the zu-clause at the end, tucking -zu- inside any separable verb.', ne: 'अन्त्यमा zu + मूल भर्ब राखेर वाक्य पूरा गर्नुहोस् (छुटिने भर्बमा बीचमा -zu-)।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich habe vor,',
          cue: 'bald / nach Wien / fahren',
          answer: 'bald nach Wien zu fahren',
          after: '.',
        },
        transformItems: [
          {
            id: '069-t1',
            before: 'Es ist wichtig,',
            cue: 'genug Wasser / trinken',
            accepted: ['genug Wasser zu trinken'],
            displayAnswer: 'genug Wasser zu trinken',
            after: '.',
          },
          {
            id: '069-t2',
            before: 'Lakshmi hat vergessen,',
            cue: 'die Tür / abschließen',
            accepted: ['die Tür abzuschließen', 'die Tür abzuschliessen', 'die Tuer abzuschließen', 'die Tuer abzuschliessen'],
            displayAnswer: 'die Tür abzuschließen',
            after: '.',
          },
          {
            id: '069-t3',
            before: 'Hast du Lust,',
            cue: 'heute Abend / Pizza / bestellen',
            accepted: ['heute Abend Pizza zu bestellen'],
            displayAnswer: 'heute Abend Pizza zu bestellen',
            after: '?',
          },
          {
            id: '069-t4',
            before: 'Jonas versucht,',
            cue: 'morgen früh / aufstehen',
            accepted: ['morgen früh aufzustehen', 'morgen frueh aufzustehen'],
            displayAnswer: 'morgen früh aufzustehen',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Rewrite with nicht brauchen ... zu', ne: 'nicht brauchen ... zu मा बदल्नुहोस्' },
        instruction: { en: 'Replace "nicht müssen" with the natural German "nicht brauchen ... zu" pattern.', ne: '"nicht müssen" लाई स्वाभाविक जर्मन "nicht brauchen ... zu" मा बदल्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Du',
          cue: 'musst heute nicht kommen',
          answer: 'brauchst heute nicht zu kommen',
          after: '.',
        },
        transformItems: [
          {
            id: '069-t5',
            before: 'Du',
            cue: 'musst nicht warten',
            accepted: ['brauchst nicht zu warten'],
            displayAnswer: 'brauchst nicht zu warten',
            after: '.',
          },
          {
            id: '069-t6',
            before: 'Ihr',
            cue: 'müsst keine Angst haben',
            accepted: ['braucht keine Angst zu haben'],
            displayAnswer: 'braucht keine Angst zu haben',
            after: '.',
          },
          {
            id: '069-t7',
            before: 'Wir',
            cue: 'müssen heute nicht einkaufen',
            accepted: ['brauchen heute nicht einzukaufen'],
            displayAnswer: 'brauchen heute nicht einzukaufen',
            after: '.',
          },
          {
            id: '069-t8',
            before: 'Lena',
            cue: 'muss das Formular nicht ausfüllen',
            accepted: ['braucht das Formular nicht auszufüllen', 'braucht das Formular nicht auszufuellen'],
            displayAnswer: 'braucht das Formular nicht auszufüllen',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '069-own',
      cue: {
        en: 'Write one German sentence with a zu-clause (e.g. Ich habe vor, ... / Es ist wichtig, ... / Du brauchst nicht ... zu ...).',
        ne: 'Ich habe vor, ..., Es ist wichtig, ... वा nicht brauchen ... zu प्रयोग गरेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich habe vor, nächstes Jahr besser Deutsch zu sprechen.',
      placeholder: {
        en: 'e.g. Ich habe vor, ... zu ...',
        ne: 'जस्तै: Ich habe vor, ... zu ...',
      },
      checkRule: {
        groups: [
          ['(?:\\bzu\\s+(?!meinen\\b|deinen\\b|seinen\\b|ihren\\b|unseren\\b|euren\\b|den\\b|allen\\b|vielen\\b|neuen\\b|guten\\b|alten\\b|diesen\\b|welchen\\b)[a-zäöüß]{2,}(?:en|eln|ern)(?=$|[.,!?;:]|\\s+(?:und|oder|aber|weil|dass|wenn|als|ob|denn|—|-))|(?:^|\\s)[a-zäöüß]{2,}zu[a-zäöüß]{2,}(?:en|eln|ern)(?=$|[.,!?;:]|\\s+(?:und|oder|aber|weil|dass|wenn|als|ob|denn|—|-))|\\bzu\\s+(?:sein|tun)(?=$|[.,!?;:]|\\s+(?:und|oder|aber|weil|dass|wenn|als|ob|denn|—|-)))'],
          ['\\b(?:ich|du|er|sie|es|wir|ihr|man|brauche|brauchst|braucht|brauchen|wichtig|leicht|schwer|lust|zeit|vor|hoffe|hofft|versuche|versucht|plane|plant|vergiss|vergisst|vergessen|nicht|kein|keine|nichts|nur|habe|hast|hat|haben|ist|war)\\b'],
        ],
        minWords: 5,
        hint: {
          en: 'Start with a trigger like Ich habe vor / Es ist wichtig / Du brauchst nicht and end with zu + base verb (or e.g. einzukaufen).',
          ne: 'Ich habe vor / Es ist wichtig / Du brauchst nicht बाट सुरु गरेर अन्त्यमा zu + मूल भर्ब (वा einzukaufen) राख्नुहोस्।',
        },
        success: {
          en: 'Clean zu-clause! Notice how smoothly the verb lands at the end.',
          ne: 'एकदम राम्रो zu वाक्य! अन्त्यमा भर्ब कति मज्जाले बस्यो हेर्नुहोस्।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 070 — um ... zu, ohne ... zu, (an)statt ... zu vs. damit
  // =========================================================================
  {
    id: '070',
    number: 70,
    sectionId: 7,
    stage: 3,
    cefr: 'B1',
    deTitle: 'um ... zu, ohne ... zu, (an)statt ... zu vs. damit',
    enTitle: "Purpose ('in order to'), 'without doing' & 'instead of doing'",
    neTitle: 'उद्देश्य (um ... zu), नगरी (ohne ... zu) र सट्टामा (statt ... zu)',
    enSubtitle: 'Use um/ohne/statt ... zu when both halves share one subject — and switch to damit / ohne dass / statt dass when subjects differ.',
    neSubtitle: 'दुवै भागमा एउटै सब्जेक्ट हुँदा um/ohne/statt ... zu, र फरक सब्जेक्ट हुँदा damit / ohne dass चलाउनुहोस्।',
    patternPreview: 'Ich lerne Deutsch, um in Zürich zu arbeiten. vs. Ich spreche langsam, damit du mich verstehst.',
    sourceRef: 'B-Grammatik §8.3, C-Grammatik §6.3',
    thumbScene: 'classroom-campus',
    searchTerms: "070 70 b1 um ... zu, ohne ... zu, (an)statt ... zu vs. damit purpose ('in order to'), 'without doing' & 'instead of doing' उद्देश्य (um ... zu), नगरी (ohne ... zu) र सट्टामा (statt ... zu) use um/ohne/statt ... zu when both halves share one subject — and switch to damit / ohne dass / statt dass when subjects differ. दुवै भागमा एउटै सब्जेक्ट हुँदा um/ohne/statt ... zu, र फरक सब्जेक्ट हुँदा damit / ohne dass चलाउनुहोस्। ich lerne deutsch, um in zürich zu arbeiten. vs. ich spreche langsam, damit du mich verstehst. b-grammatik §8.3, c-grammatik §6.3",
    colorKey: {
      aLabel: {
        en: 'Same subject -> um / ohne / statt ... zu',
        ne: 'एउटै सब्जेक्ट -> um / ohne / statt ... zu',
      },
      bLabel: {
        en: 'Different subjects -> damit / ohne dass / statt dass',
        ne: 'फरक सब्जेक्ट -> damit / ohne dass',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Ziel & Zweck: um ... zu vs. damit',
          en: 'Express purpose ("in order to"): same person -> um ... zu, two people -> damit',
          ne: 'उद्देश्य ("-को लागि"): एउटै मान्छे -> um ... zu, फरक मान्छे -> damit',
        },
        explain: {
          en: 'When both halves share the SAME subject, use um ... zu + base verb; when the second half has a DIFFERENT subject, switch to damit + conjugated verb at the end.',
          ne: 'दुवै भागमा काम गर्ने मान्छे एउटै छ भने um ... zu + मूल भर्ब राख्नुहोस्; तर अर्को मान्छेको लागि उद्देश्य देखाउँदा damit + अन्त्यमा बदलिने भर्ब चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich lerne Deutsch, ' },
              {
                text: 'um',
                tone: 'a',
                arrow: { en: 'same person (ich)', ne: 'उही मान्छे (ich)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' später in Zürich ' },
              {
                text: 'zu arbeiten',
                tone: 'a',
                arrow: { en: 'zu + base verb', ne: 'zu + मूल भर्ब' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I am learning German in order to work in Zurich later.',
              ne: 'म पछि ज्युरिचमा काम गर्नको लागि जर्मन सिक्दै छु।',
            },
          },
          {
            parts: [
              { text: 'Ich spreche langsam, ' },
              {
                text: 'damit du',
                tone: 'b',
                arrow: { en: 'new person (du)', ne: 'अर्को मान्छे (du)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' mich gut ' },
              {
                text: 'verstehst',
                tone: 'b',
                arrow: { en: 'conjugated verb at end', ne: 'अन्त्यमा बदलिने भर्ब' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I am speaking slowly so that you understand me well.',
              ne: 'तिमीले मलाई राम्ररी बुझ भनेर म बिस्तारै बोल्दै छु।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'One-second subject check: same doer vs. different doers',
            ne: 'एक सेकेन्डको जाँच: एउटै मान्छे कि दुई फरक मान्छे?',
          },
          headers: [
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Same subject (... zu)', ne: 'एउटै सब्जेक्ट (... zu)' }, tone: 'a' },
            { label: { en: 'Different subjects (dass / damit)', ne: 'फरक सब्जेक्ट (dass / damit)' }, tone: 'b' },
          ],
          rows: [
            [
              { text: 'In order to / so that' },
              { text: 'um ... zu + Infinitiv', tone: 'a' },
              { text: 'damit + Subjekt ... Verb', tone: 'b' },
            ],
            [
              { text: 'Without doing' },
              { text: 'ohne ... zu + Infinitiv', tone: 'a' },
              { text: 'ohne dass + Subjekt ... Verb', tone: 'b' },
            ],
            [
              { text: 'Instead of doing' },
              { text: '(an)statt ... zu + Infinitiv', tone: 'a' },
              { text: '(an)statt dass + Subjekt ... Verb', tone: 'b' },
            ],
          ],
        },
        memo: {
          en: 'Nepali uses "-को लागि" for purpose ("जर्मन बोल्नको लागि"). In German, NEVER drop "um" when you mean "in order to" — say "Ich spare Geld, um ein Auto zu kaufen", not "Ich spare Geld, ein Auto zu kaufen".',
          ne: 'नेपालीको "-को लागि" ("किन्नको लागि") देखाउन जर्मनमा um कहिल्यै नछुटाउनुहोस् — "Ich spare Geld, um ein Auto zu kaufen" भन्नुहोस्, "Ich spare Geld, ein Auto zu kaufen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Jonas spart jeden Monat Geld, ' },
              { text: 'um', tone: 'a' },
              { text: ' sich ein E-Bike ' },
              { text: 'zu kaufen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas saves money every month in order to buy himself an e-bike.',
              ne: 'जोनस इ-बाइक किन्नको लागि हरेक महिना पैसा जोगाउँछ।',
            },
          },
          {
            parts: [
              { text: 'Lena schickt mir den Standort, ' },
              { text: 'damit', tone: 'b' },
              { text: ' ich das Café schneller ' },
              { text: 'finde', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lena sends me the location pin so that I find the café faster.',
              ne: 'मैले क्याफे छिट्टै भेट्टाऊँ भनेर लेनाले मलाई लोकेसन पठाउँछिन्।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi steht früh auf, ' },
              { text: 'um', tone: 'a' },
              { text: ' den ersten Zug ' },
              { text: 'zu bekommen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi gets up early in order to catch the first train.',
              ne: 'लक्ष्मी पहिलो ट्रेन भेट्टाउनको लागि बिहान छिट्टै उठ्छिन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Warum machst du die Musik leiser?' }],
            gloss: { en: 'Why are you turning the music down?', ne: 'गीतको आवाज किन सानो बनाएको?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Damit', tone: 'b' },
              { text: ' du in Ruhe für deine Prüfung lernen ' },
              { text: 'kannst', tone: 'b' },
              { text: '!' },
            ],
            gloss: { en: 'So that you can study for your exam in peace!', ne: 'तिमी शान्तिसँग आफ्नो परीक्षाको तयारी गर्न सक भनेर!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'ohne ... zu vs. ohne dass',
          en: 'Say "without doing" cleanly with ohne ... zu or ohne dass',
          ne: '"नगरीकन" भन्न: एउटै मान्छेमा ohne ... zu, फरकमा ohne dass',
        },
        explain: {
          en: 'Use ohne ... zu when the same person leaves something undone ("without saying goodbye"), and switch to ohne dass when someone ELSE doesn\'t do or notice it.',
          ne: 'आफैँले कुनै काम नगरीकन अर्को काम गर्दा ohne ... zu राख्नुहोस्, तर अर्को मान्छेले थाहा नपाइकन वा नगरीकन हुँदा ohne dass चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Er ging einfach weg, ' },
              {
                text: 'ohne',
                tone: 'a',
                arrow: { en: 'without (same person)', ne: 'नगरीकन (उही मान्छे)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Tschüss ' },
              {
                text: 'zu sagen',
                tone: 'a',
                arrow: { en: 'zu + base verb', ne: 'zu + मूल भर्ब' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'He just walked away without saying goodbye.',
              ne: 'ऊ बाई पनि नभनीकन यत्तिकै हिँड्यो।',
            },
          },
          {
            parts: [
              { text: 'Tobias nahm meinen Regenschirm, ' },
              {
                text: 'ohne dass',
                tone: 'b',
                arrow: { en: 'different subject!', ne: 'फरक सब्जेक्ट!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ich es ' },
              {
                text: 'bemerkte',
                tone: 'b',
                arrow: { en: 'verb at end', ne: 'भर्ब अन्त्यमा' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Tobias took my umbrella without me noticing.',
              ne: 'मैले थाहा नपाइकन टोबियासले मेरो छाता लिएर गयो।',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'a',
        memo: {
          en: 'Nepali translates ohne ... zu straight as "न-...-ईकन" ("बाई नभनीकन"). Remember to tuck -zu- inside separable verbs here too: "ohne anzuklopfen" (without knocking), not "ohne zu anklopfen"!',
          ne: 'नेपालीको "न-...-ईकन" ("ढोका नढकढक्याईकन") ठ्याक्कै ohne ... zu हो। छुटिने भर्बमा यहाँ पनि बीचमा -zu- राख्नुहोस्: "ohne anzuklopfen" भन्नुहोस्, "ohne zu anklopfen" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ben verließ die Wohnung, ' },
              { text: 'ohne', tone: 'a' },
              { text: ' seine Jacke ' },
              { text: 'mitzunehmen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Ben left the apartment without taking his jacket along.',
              ne: 'बेन ज्याकेट नलिईकन कोठाबाट निस्क्यो।',
            },
          },
          {
            parts: [
              { text: 'Der Zug fuhr ab, ' },
              { text: 'ohne dass', tone: 'b' },
              { text: ' wir noch einsteigen ' },
              { text: 'konnten', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The train departed without us being able to get on.',
              ne: 'हामी चढ्न नपाउँदै ट्रेन छुट्यो।',
            },
          },
          {
            parts: [
              { text: 'Hannah bezahlte den Kaffee, ' },
              { text: 'ohne', tone: 'a' },
              { text: ' ein Wort ' },
              { text: 'zu sagen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Hannah paid for the coffee without saying a word.',
              ne: 'हानाले एक शब्द पनि नबोलीकन कफीको पैसा तिरिन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du heute Morgen gefrühstückt?' }],
            gloss: { en: 'Did you have breakfast this morning?', ne: 'आज बिहान खाजा खायौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein, ich bin losgerannt, ' },
              { text: 'ohne', tone: 'a' },
              { text: ' etwas ' },
              { text: 'zu essen', tone: 'a' },
              { text: ' — ich habe riesigen Hunger!' },
            ],
            gloss: { en: 'No, I ran out without eating anything — I am starving!', ne: 'अहँ, केही नखाईकन दगुर्दै निस्केँ — मलाई साह्रै भोक लागेको छ!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: '(an)statt ... zu vs. (an)statt dass',
          en: 'Contrast choices with "instead of doing" ((an)statt ... zu)',
          ne: '"सट्टामा" भन्न: (an)statt ... zu र (an)statt dass',
        },
        explain: {
          en: 'Use (an)statt ... zu for one person swapping one action for another, and (an)statt dass when two different people are contrasted — statt and anstatt mean the exact same thing.',
          ne: 'एउटै मान्छेले एउटा कामको सट्टा अर्को गर्दा (an)statt ... zu र दुई फरक सब्जेक्ट हुँदा (an)statt dass राख्नुहोस् — statt र anstatt को अर्थ एउटै हो।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Statt',
                tone: 'a',
                arrow: { en: 'instead of (Slot 1!)', ne: 'सट्टामा (ठाउँ १!)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' für die Prüfung ' },
              {
                text: 'zu lernen',
                tone: 'a',
              },
              { text: ', ' },
              {
                text: 'schaute',
                tone: 'a',
                arrow: { en: 'verb right after comma', ne: 'कमापछि तुरुन्तै भर्ब' },
                align: 'left',
              },
              { text: ' Ben den ganzen Abend Videos.' },
            ],
            gloss: {
              en: 'Instead of studying for the exam, Ben watched videos all evening.',
              ne: 'परीक्षाको लागि पढ्नुको सट्टा बेनले बेलुकाभरि भिडियो हेरेर बस्यो।',
            },
          },
          {
            parts: [
              {
                text: 'Anstatt dass',
                tone: 'b',
                arrow: { en: 'two different subjects', ne: 'फरक सब्जेक्ट' },
                pos: 'top',
                align: 'right',
              },
              { text: ' du allein ' },
              { text: 'arbeitest', tone: 'b' },
              { text: ', ' },
              {
                text: 'helfe',
                tone: 'b',
                arrow: { en: 'verb after comma', ne: 'कमापछि भर्ब' },
                align: 'left',
              },
              { text: ' ich dir gern.' },
            ],
            gloss: {
              en: 'Instead of you working alone, I will gladly help you.',
              ne: 'तिमी एक्लैले काम गर्नुको सट्टा म तिमीलाई सघाइदिन्छु नि।',
            },
          },
        ],
        scene: 'thinking-choice',
        sceneTone: 'b',
        memo: {
          en: 'Watch the comma flip! When "Statt ... zu" or "Um ... zu" starts the sentence, it fills Slot 1, so the main verb comes immediately after the comma: "Statt zu klagen, handeln wir", not "Statt zu klagen, wir handeln".',
          ne: 'वाक्य "Statt ... zu" वा "Um ... zu" बाट सुरु हुँदा त्यसले पूरै ठाउँ १ ओगट्छ, त्यसैले कमापछि सिधै मुख्य भर्ब आउँछ: "Statt zu klagen, handeln wir" भन्नुहोस्, "Statt zu klagen, wir handeln" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wir sind zu Fuß gegangen, ' },
              { text: 'anstatt', tone: 'a' },
              { text: ' auf den Bus ' },
              { text: 'zu warten', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'We walked instead of waiting for the bus.',
              ne: 'हामी बस कुर्नुको सट्टा हिँडेरै गयौँ।',
            },
          },
          {
            parts: [
              { text: 'Statt', tone: 'a' },
              { text: ' das alte Handy ' },
              { text: 'wegzuwerfen', tone: 'a' },
              { text: ', ' },
              { text: 'ließ', tone: 'a' },
              { text: ' Mia es reparieren.' },
            ],
            gloss: {
              en: 'Instead of throwing the old phone away, Mia had it repaired.',
              ne: 'पुरानो फोन फ्याँक्नुको सट्टा मियाले त्यसलाई मर्मत गराइन्।',
            },
          },
          {
            parts: [
              { text: 'Jonas saß den ganzen Abend nur am Handy, ' },
              { text: 'statt dass', tone: 'b' },
              { text: ' wir zusammen ' },
              { text: 'kochten', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas just sat on his phone all evening instead of us cooking together.',
              ne: 'हामी सँगै खाना पकाउनुको सट्टा जोनस बेलुकाभरि फोन चलाएर बस्यो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Sollen wir heute Abend Essen bestellen?' }],
            gloss: { en: 'Should we order food tonight?', ne: 'आज बेलुका खाना अर्डर गरौँ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Komm, ' },
              { text: 'statt', tone: 'a' },
              { text: ' wieder Pizza ' },
              { text: 'zu bestellen', tone: 'a' },
              { text: ', machen wir heute selbst Momos!' },
            ],
            gloss: { en: "Come on, instead of ordering pizza again, let's make momos ourselves today!", ne: 'लौ न, फेरि पिज्जा अर्डर गर्नुको सट्टा आज हामी आफैँ म:म बनाऔँ!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use um ... zu for purpose with ONE subject, and switch to damit when the two halves have different subjects (Ich lerne Deutsch, um in Zürich zu arbeiten / damit du mich verstehst).',
        'Express "without doing" with ohne ... zu for the same subject, or ohne dass when subjects differ (Er ging weg, ohne Tschüss zu sagen).',
        'Express "instead of doing" with statt / anstatt ... zu for one subject or statt / anstatt dass for two, putting the main verb right after the comma if fronted (Statt zu warten, gingen wir zu Fuß).',
      ],
      ne: [
        'उद्देश्य देखाउन एउटै सब्जेक्ट हुँदा um ... zu र फरक सब्जेक्ट हुँदा damit चलाउनुहोस् (Ich lerne Deutsch, um in Zürich zu arbeiten / damit du mich verstehst)।',
        '"नगरीकन" भन्न एउटै सब्जेक्टमा ohne ... zu र फरक सब्जेक्टमा ohne dass राख्नुहोस् (Er ging weg, ohne Tschüss zu sagen)।',
        '"सट्टामा" भन्न statt / anstatt ... zu वा statt / anstatt dass चलाउनुहोस् — अगाडि राख्दा कमापछि तुरुन्तै भर्ब आउँछ (Statt zu warten, gingen wir zu Fuß)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Same subject or different subjects?', ne: 'एउटै सब्जेक्ट कि फरक सब्जेक्ट छान्नुहोस्' },
        instruction: { en: 'Tap the connector that matches whether both halves share one subject or two.', ne: 'दुवै भागमा सब्जेक्ट उही छ कि फरक छ हेरेर मिल्ने शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich schreibe dir die Nummer auf,',
          options: ['um', 'damit'],
          circled: 'damit',
          after: 'du sie nicht vergisst.',
        },
        slashItems: [
          { id: '070-s1', before: 'Lakshmi macht einen Kurs,', options: ['um', 'damit'], correct: 'um', after: 'bald die B2-Prüfung zu bestehen.' },
          { id: '070-s2', before: 'Wir sprechen lauter,', options: ['um', 'damit'], correct: 'damit', after: 'alle hinten im Raum uns hören.' },
          { id: '070-s3', before: 'Jonas verließ das Büro,', options: ['ohne', 'ohne dass'], correct: 'ohne', after: 'den Computer auszuschalten.' },
          { id: '070-s4', before: 'Sie half mir heimlich,', options: ['ohne', 'ohne dass'], correct: 'ohne dass', after: 'ich sie darum gebeten hatte.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Build um ... zu, ohne ... zu & statt ... zu clauses', ne: 'um ... zu, ohne ... zu र statt ... zu वाक्य बनाउनुहोस्' },
        instruction: { en: 'Combine the cue into a crisp ... zu clause (remember separable verbs!).', ne: 'दिएको संकेतलाई मिल्ने ... zu वाक्यमा बदल्नुहोस् (छुटिने भर्बमा ध्यान दिनुहोस्!)।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich fahre früh los,',
          cue: 'um / pünktlich / ankommen',
          answer: 'um pünktlich anzukommen',
          after: '.',
        },
        transformItems: [
          {
            id: '070-t1',
            before: 'Lukas geht ins Fitnessstudio,',
            cue: 'um / fit / bleiben',
            accepted: ['um fit zu bleiben'],
            displayAnswer: 'um fit zu bleiben',
            after: '.',
          },
          {
            id: '070-t2',
            before: 'Er ging aus dem Haus,',
            cue: 'ohne / die Tür / abschließen',
            accepted: ['ohne die Tür abzuschließen', 'ohne die Tür abzuschliessen', 'ohne die Tuer abzuschließen', 'ohne die Tuer abzuschliessen'],
            displayAnswer: 'ohne die Tür abzuschließen',
            after: '.',
          },
          {
            id: '070-t3',
            before: 'Wir gingen spazieren,',
            cue: 'statt / fernsehen',
            accepted: ['statt fernzusehen', 'anstatt fernzusehen'],
            displayAnswer: 'statt fernzusehen',
            after: '.',
          },
          {
            id: '070-t4',
            before: 'Mia nahm das Fahrrad,',
            cue: 'um / im Stau / nicht / stehen',
            accepted: ['um nicht im Stau zu stehen', 'um im Stau nicht zu stehen'],
            displayAnswer: 'um nicht im Stau zu stehen',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Switch to damit / ohne dass / statt dass', ne: 'फरक सब्जेक्टमा damit / ohne dass / statt dass बनाउनुहोस्' },
        instruction: { en: 'Because the subjects differ, write a full Nebensatz with the conjugated verb at the end.', ne: 'सब्जेक्ट फरक भएकोले अन्त्यमा बदलिने भर्ब राखेर पूरै Nebensatz लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich gebe dir meine Jacke,',
          cue: 'damit / du / nicht / frieren',
          answer: 'damit du nicht frierst',
          after: '.',
        },
        transformItems: [
          {
            id: '070-t5',
            before: 'Ich wiederhole den Satz,',
            cue: 'damit / alle / mich / verstehen',
            accepted: ['damit alle mich verstehen', 'damit mich alle verstehen'],
            displayAnswer: 'damit alle mich verstehen',
            after: '.',
          },
          {
            id: '070-t6',
            before: 'Lena ging leise raus,',
            cue: 'ohne dass / das Baby / aufwachen (Präteritum)',
            accepted: ['ohne dass das Baby aufwachte'],
            displayAnswer: 'ohne dass das Baby aufwachte',
            after: '.',
          },
          {
            id: '070-t7',
            before: 'Ich kaufe ein Ticket für dich,',
            cue: 'damit / wir / zusammen / fahren können',
            accepted: ['damit wir zusammen fahren können', 'damit wir zusammen fahren koennen'],
            displayAnswer: 'damit wir zusammen fahren können',
            after: '.',
          },
          {
            id: '070-t8',
            before: 'Tobias schickte das Paket ab,',
            cue: 'ohne dass / ich / es / wissen (Präteritum)',
            accepted: ['ohne dass ich es wusste'],
            displayAnswer: 'ohne dass ich es wusste',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '070-own',
      cue: {
        en: 'Write one German sentence using um ... zu, ohne ... zu, statt ... zu, or damit.',
        ne: 'um ... zu, ohne ... zu, statt ... zu वा damit प्रयोग गरेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich lerne jeden Abend Deutsch, um bald fließend sprechen zu können.',
      placeholder: {
        en: 'e.g. Ich lerne Deutsch, um ... zu ...',
        ne: 'जस्तै: Ich lerne Deutsch, um ... zu ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:um|ohne|statt|anstatt|damit)\\b'],
          ['(?:\\bzu\\s+[a-zäöüß]{2,}(?:en|eln|ern)(?=$|[\\s.,!?])|(?:^|\\s)[a-zäöüß]{2,}zu[a-zäöüß]{2,}(?:en|eln|ern)(?=$|[\\s.,!?])|\\bzu\\s+(?:sein|tun)\\b|\\b(?:damit|dass)\\s+[a-zäöüß]+\\s+[a-zäöüß]+)'],
        ],
        minWords: 6,
        hint: {
          en: 'Pair um / ohne / statt with ... zu + verb (same subject), OR use damit / ohne dass / statt dass with a verb at the end.',
          ne: 'एउटै सब्जेक्टमा um / ohne / statt सँग अन्त्यमा ... zu + भर्ब राख्नुहोस्, वा फरक सब्जेक्टमा damit / ohne dass चलाउनुहोस्।',
        },
        success: {
          en: 'Super natural B1 sentence! Your subject check worked like a charm.',
          ne: 'एकदम स्वाभाविक B1 वाक्य! सब्जेक्टअनुसार ठ्याक्कै मिलाउनुभयो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 071 — Vorgangspassiv: Präsens, Präteritum & Perfekt
  // =========================================================================
  {
    id: '071',
    number: 71,
    sectionId: 7,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Vorgangspassiv: Präsens, Präteritum & Perfekt',
    enTitle: 'Action passive voice: focusing on what happens (werden + Partizip II)',
    neTitle: 'काममा जोड दिने प्यासिभ (wird / wurde / ist ... worden)',
    enSubtitle: 'Put the action in the spotlight across present, simple past, and spoken past — plus von vs. durch.',
    neSubtitle: 'काम कसले गर्‍यो भन्दा पनि के काम भइरहेको छ देखाउन werden + Partizip II प्रयोग गर्नुहोस्।',
    patternPreview: 'Das Haus wird gebaut · wurde gebaut · ist gebaut worden · von + Person / durch + Mittel',
    sourceRef: 'B-Grammatik §1.5.1, C-Grammatik §1.5.1',
    thumbScene: 'home-repair',
    searchTerms: '071 71 b1 vorgangspassiv: präsens, präteritum & perfekt action passive voice: focusing on what happens (werden + partizip ii) काममा जोड दिने प्यासिभ (wird / wurde / ist ... worden) put the action in the spotlight across present, simple past, and spoken past — plus von vs. durch. काम कसले गर्‍यो भन्दा पनि के काम भइरहेको छ देखाउन werden + partizip ii प्रयोग गर्नुहोस्। das haus wird gebaut · wurde gebaut · ist gebaut worden · von + person / durch + mittel b-grammatik §1.5.1, c-grammatik §1.5.1',
    colorKey: {
      aLabel: {
        en: 'Action passive (wird / wurde / ist ... worden)',
        ne: 'प्यासिभ रूप (wird / wurde / worden)',
      },
      bLabel: {
        en: 'Doer (von + Dat) vs. Means (durch + Akk) & no-subject',
        ne: 'काम गर्ने मान्छे (von) र माध्यम (durch)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Präsens, Präteritum & Perfekt: wird / wurde / ist ... worden',
          en: 'Flip Active to Passive across all three everyday tenses',
          ne: 'प्यासिभका तीनै काल: wird (अहिले), wurde (विगत), ist ... worden (Perfekt)',
        },
        explain: {
          en: 'To spotlight WHAT happens instead of WHO does it, turn the Akkusativ object into the new Nominativ subject and pair werden with Partizip II.',
          ne: 'काम कसले गर्‍यो भन्दा के काम भयो देखाउन Akkusativ अबजेक्टलाई नयाँ Nominativ सब्जेक्ट बनाउनुहोस् र werden + Partizip II राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die alte Brücke ' },
              {
                text: 'wird',
                tone: 'a',
                arrow: { en: 'Präsens passive', ne: 'अहिलेको प्यासिभ' },
                pos: 'top',
                align: 'right',
              },
              { text: ' gerade ' },
              {
                text: 'repariert',
                tone: 'a',
                arrow: { en: 'Partizip II at end', ne: 'अन्त्यमा Partizip II' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The old bridge is currently being repaired.',
              ne: 'पुरानो पुल अहिले मर्मत गरिँदै छ।',
            },
          },
          {
            parts: [
              { text: 'Das Haus ' },
              {
                text: 'ist',
                tone: 'a',
                arrow: { en: 'Perfekt helper', ne: 'Perfekt हेल्पर' },
                pos: 'top',
                align: 'right',
              },
              { text: ' letztes Jahr ' },
              {
                text: 'gebaut worden',
                tone: 'a',
                arrow: { en: 'worden (NO ge-!)', ne: 'worden (ge- नथप्ने!)' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The house was built last year.',
              ne: 'यो घर पोहोर साल बनाइएको हो।',
            },
          },
        ],
        scene: 'home-repair',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'One active sentence -> all three action-passive tenses',
            ne: 'एउटै एक्टिभ वाक्य -> तीनै कालका प्यासिभ रूप',
          },
          headers: [
            { label: { en: 'Tense', ne: 'काल' } },
            { label: { en: 'Helper (Slot 2)', ne: 'हेल्पर (ठाउँ २)' }, tone: 'a' },
            { label: { en: 'End of sentence', ne: 'वाक्यको अन्त्य' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Präsens (now)' }, { text: 'Das Zimmer wird', tone: 'a' }, { text: 'renoviert.', tone: 'a' }],
            [{ text: 'Präteritum (past)' }, { text: 'Das Zimmer wurde', tone: 'a' }, { text: 'renoviert.', tone: 'a' }],
            [{ text: 'Perfekt (spoken past)' }, { text: 'Das Zimmer ist', tone: 'a' }, { text: 'renoviert worden.', tone: 'a' }],
            [{ text: 'Plural Präsens' }, { text: 'Die Zimmer werden', tone: 'a' }, { text: 'renoviert.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Huge B1 rule: in Passive Perfekt, ALWAYS drop "ge-" and use "worden"! Say "Das Auto ist repariert worden", NEVER "Das Auto ist repariert geworden". (And notice the Akkusativ "den Tisch" becomes Nominativ "der Tisch"!)',
          ne: 'महत्त्वपूर्ण B1 नियम: प्यासिभ Perfekt मा सधैँ "worden" हुन्छ, "geworden" कहिल्यै हुँदैन! "Das Auto ist repariert worden" भन्नुहोस्, "Das Auto ist repariert geworden" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'In dieser Bäckerei ' },
              { text: 'werden', tone: 'a' },
              { text: ' jeden Morgen frische Brezeln ' },
              { text: 'gebacken', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Fresh pretzels are baked every morning in this bakery.',
              ne: 'यो बेकरीमा हरेक बिहान ताजा ब्रेट्जेल बेक गरिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Der Termin ' },
              { text: 'wurde', tone: 'a' },
              { text: ' leider auf nächste Woche ' },
              { text: 'verschoben', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The appointment was unfortunately postponed to next week.',
              ne: 'अपोइन्टमेन्ट अर्को हप्ताको लागि सारियो।',
            },
          },
          {
            parts: [
              { text: 'Mein Fahrrad ' },
              { text: 'ist', tone: 'a' },
              { text: ' gestern am Bahnhof ' },
              { text: 'gestohlen worden', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'My bike was stolen at the train station yesterday.',
              ne: 'मेरो साइकल हिजो स्टेसनबाट चोरी भयो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Weißt du, wann unsere neue Küche geliefert wird?' }],
            gloss: { en: 'Do you know when our new kitchen is being delivered?', ne: 'हाम्रो नयाँ किचन कहिले डेलिभरी हुन्छ थाहा छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sie ' },
              { text: 'wird', tone: 'a' },
              { text: ' am Donnerstag ' },
              { text: 'geliefert', tone: 'a' },
              { text: ' und am Freitag ' },
              { text: 'aufgebaut', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: 'It is being delivered on Thursday and assembled on Friday.', ne: 'बिहीबार डेलिभरी हुन्छ अनि शुक्रबार फिट गरिन्छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Wer oder wodurch? von (+ Dativ) vs. durch (+ Akkusativ)',
          en: 'Name the person with von (+ Dativ) and the cause/means with durch (+ Akkusativ)',
          ne: 'काम गर्ने मान्छेमा von (+ Dativ) र माध्यम/कारणमा durch (+ Akkusativ)',
        },
        explain: {
          en: 'If you still want to mention who or what caused the action, use von + Dativ for a person or institution, and durch + Akkusativ for a cause, tool, or channel.',
          ne: 'प्यासिभमा पनि काम कसले वा केले गर्‍यो भन्नुपरेमा मान्छे/संस्थाको लागि von + Dativ र कारण/साधन/माध्यमको लागि durch + Akkusativ चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Patient ' },
              { text: 'wird', tone: 'a' },
              { text: ' ' },
              {
                text: 'von einer Ärztin',
                tone: 'b',
                arrow: { en: 'person: von + Dativ', ne: 'व्यक्ति: von + Dativ' },
                pos: 'top',
                align: 'right',
              },
              { text: ' gründlich ' },
              {
                text: 'untersucht',
                tone: 'a',
                arrow: { en: 'action', ne: 'काम' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The patient is being thoroughly examined by a doctor.',
              ne: 'बिरामीलाई एकजना डाक्टरले राम्ररी जाँच्दै हुनुहुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Das Dach ' },
              { text: 'wurde', tone: 'a' },
              { text: ' ' },
              {
                text: 'durch den Sturm',
                tone: 'b',
                arrow: { en: 'cause: durch + Akk', ne: 'कारण: durch + Akk' },
                align: 'right',
              },
              { text: ' stark ' },
              {
                text: 'beschädigt',
                tone: 'a',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The roof was badly damaged by the storm.',
              ne: 'हुरीले गर्दा छतमा ठूलो क्षति पुग्यो।',
            },
          },
        ],
        scene: 'doctor-clinic',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'von (who did it?) vs. durch (by what means / cause?)',
            ne: 'von (कसले गर्‍यो?) vs. durch (के कारण / माध्यमले?)',
          },
          headers: [
            { label: { en: 'Preposition + Case', ne: 'Preposition + केस' }, tone: 'b' },
            { label: { en: 'Use for...', ne: 'कहिले चलाउने?' } },
            { label: { en: 'Example', ne: 'उदाहरण' }, tone: 'a' },
          ],
          rows: [
            [
              { text: 'von + Dativ (vom / von der)', tone: 'b' },
              { text: 'Person, team, organization' },
              { text: 'Der Vertrag wurde vom Chef unterschrieben.', tone: 'a' },
            ],
            [
              { text: 'durch + Akkusativ (durch den)', tone: 'b' },
              { text: 'Cause, tool, or channel' },
              { text: 'Ich wurde durch eine SMS informiert.', tone: 'a' },
            ],
          ],
        },
        memo: {
          en: 'Watch the case! von ALWAYS takes Dativ ("vom Arzt", "von der Chefin", "von den Nachbarn"), while durch ALWAYS takes Akkusativ ("durch den Wind", "durch einen Fehler").',
          ne: 'केस नझुक्किनुहोस्! von पछि सधैँ Dativ आउँछ ("vom Arzt", "von der Chefin"), तर durch पछि सधैँ Akkusativ आउँछ ("durch den Wind", "durch einen Fehler")।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die Wohnung ' },
              { text: 'ist', tone: 'a' },
              { text: ' ' },
              { text: 'von den neuen Mietern', tone: 'b' },
              { text: ' frisch ' },
              { text: 'gestrichen worden', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The apartment was freshly painted by the new tenants.',
              ne: 'नयाँ भाडावालहरूले फ्ल्याटमा ताजा रङ लगाइसकेका छन्।',
            },
          },
          {
            parts: [
              { text: 'Das Software-Problem ' },
              { text: 'wurde', tone: 'a' },
              { text: ' ' },
              { text: 'durch ein kurzes Update', tone: 'b' },
              { text: ' ' },
              { text: 'gelöst', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The software problem was solved through a quick update.',
              ne: 'एउटा सानो अपडेटबाट सफ्टवेयरको समस्या समाधान भयो।',
            },
          },
          {
            parts: [
              { text: 'Alle Gäste ' },
              { text: 'wurden', tone: 'a' },
              { text: ' ' },
              { text: 'von Lakshmi', tone: 'b' },
              { text: ' herzlich ' },
              { text: 'begrüßt', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'All guests were warmly greeted by Lakshmi.',
              ne: 'सबै पाहुनाहरूलाई लक्ष्मीले न्यानो स्वागत गरिन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie hast du von dem Konzert erfahren?' }],
            gloss: { en: 'How did you find out about the concert?', ne: 'कन्सर्टको बारेमा कसरी थाहा पायौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich ' },
              { text: 'wurde', tone: 'a' },
              { text: ' ' },
              { text: 'durch einen Newsletter', tone: 'b' },
              { text: ' ' },
              { text: 'informiert', tone: 'a' },
              { text: ', und Jonas hat mich noch daran erinnert.' },
            ],
            gloss: { en: 'I was informed via a newsletter, and Jonas reminded me about it too.', ne: 'मलाई न्युजलेटरबाट थाहा भयो, अनि जोनसले पनि सम्झाइदियो।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Subjektloses Passiv & Dativverben (Hier wird nicht geraucht / Mir wird geholfen)',
          en: 'Make subjectless rules and keep Dativ objects in Dativ!',
          ne: 'सब्जेक्ट नभएको प्यासिभ र Dativ कहिल्यै नबदल्ने नियम',
        },
        explain: {
          en: 'When a verb has no Akkusativ object, German uses singular "wird/wurde" — dropping placeholder "Es" as soon as another word moves to Slot 1 — and Dativ objects stay in Dativ!',
          ne: 'कुनै भर्बमा Akkusativ अबजेक्ट छैन भने सधैँ एकवचन wird/wurde लाग्छ — ठाउँ १ मा अर्को शब्द राखेपछि Es हराउँछ, र Dativ शब्द जस्ताको तस्तै Dativ मै रहन्छ!',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Hier',
                tone: 'b',
                arrow: { en: 'Slot 1 (no "es")', ne: 'ठाउँ १ ("es" हट्छ)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'wird',
                tone: 'a',
                arrow: { en: 'always singular wird', ne: 'सधैँ एकवचन wird' },
                align: 'right',
              },
              { text: ' nicht ' },
              {
                text: 'geraucht',
                tone: 'a',
              },
              { text: '!' },
            ],
            gloss: {
              en: 'No smoking here! (lit. Here is not smoked!)',
              ne: 'यहाँ धूम्रपान गरिँदैन!',
            },
          },
          {
            parts: [
              {
                text: 'Mir',
                tone: 'b',
                arrow: { en: 'Dativ stays Dativ!', ne: 'Dativ कहिल्यै बदलिँदैन!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'wurde',
                tone: 'a',
                arrow: { en: '3rd person singular', ne: 'एकवचन wurde' },
                align: 'left',
              },
              { text: ' im Bürgeramt sofort ' },
              {
                text: 'geholfen',
                tone: 'a',
              },
              { text: '.' },
            ],
            gloss: {
              en: "I was helped immediately at the citizens' office.",
              ne: 'नागरिक कार्यालयमा मलाई तुरुन्तै सहयोग गरियो।',
            },
          },
        ],
        scene: 'meeting-board',
        sceneTone: 'b',
        memo: {
          en: 'Nepali matches German here! "मलाई सहयोग गरियो" = "Mir wurde geholfen" (Dativ stays mir!). NEVER say "Ich wurde geholfen" — and drop "es" when Slot 1 is full ("Heute wird gefeiert", not "Heute wird es gefeiert").',
          ne: 'यहाँ नेपाली र जर्मन ठ्याक्कै मिल्छ! "मलाई सहयोग गरियो" = "Mir wurde geholfen" (mir नै रहन्छ!)। "Ich wurde geholfen" कहिल्यै नभन्नुहोस् — अनि ठाउँ १ मा अर्को शब्द भए es हटाउनुहोस् ("Heute wird gefeiert", "Heute wird es gefeiert" नभन्नुहोस्)।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Es', tone: 'b' },
              { text: ' ' },
              { text: 'wird', tone: 'a' },
              { text: ' auf der Hochzeit viel ' },
              { text: 'getanzt', tone: 'a' },
              { text: ' und ' },
              { text: 'gelacht', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'There is a lot of dancing and laughing at the wedding.',
              ne: 'बिहेमा खूब नाचगान र हाँसोठट्टा भइरहेको छ।',
            },
          },
          {
            parts: [
              { text: 'Heute Abend', tone: 'b' },
              { text: ' ' },
              { text: 'wird', tone: 'a' },
              { text: ' endlich ' },
              { text: 'gefeiert', tone: 'a' },
              { text: '!' },
            ],
            gloss: {
              en: 'Tonight we are finally celebrating!',
              ne: 'आज बेलुका चाहिँ धुमधाम सेलिब्रेट गरिन्छ!',
            },
          },
          {
            parts: [
              { text: 'Den Gästen', tone: 'b' },
              { text: ' ' },
              { text: 'wurde', tone: 'a' },
              { text: ' herzlich ' },
              { text: 'gedankt', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The guests were warmly thanked.',
              ne: 'पाहुनाहरूलाई हार्दिक धन्यवाद दिइयो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie war dein erster Tag in der neuen Firma?' }],
            gloss: { en: 'How was your first day at the new company?', ne: 'नयाँ कम्पनीमा तिम्रो पहिलो दिन कस्तो रह्यो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Super! ' },
              { text: 'Mir', tone: 'b' },
              { text: ' ' },
              { text: 'wurde', tone: 'a' },
              { text: ' bei allem ' },
              { text: 'geholfen', tone: 'a' },
              { text: ', und im Team ' },
              { text: 'wird', tone: 'a' },
              { text: ' sehr freundlich miteinander ' },
              { text: 'gesprochen', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: 'Great! I was helped with everything, and people speak very kindly to one another on the team.', ne: 'एकदम राम्रो! मलाई सबै कुरामा सहयोग गरियो, अनि टिममा सबैजना आपसमा एकदमै मिलनसार भएर बोल्छन्।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Build action passive with werden + Partizip II across Präsens wird, Präteritum wurde, and Perfekt ist ... worden — never geworden! (Das Haus ist gebaut worden).',
        'Name a person/group with von + Dativ and a cause or tool with durch + Akkusativ (vom Arzt untersucht / durch den Sturm zerstört).',
        'Drop placeholder "es" whenever Slot 1 is filled, and NEVER change a Dativ object into Nominativ (Hier wird nicht geraucht / Mir wurde geholfen).',
      ],
      ne: [
        'प्यासिभका तीन काल: अहिले wird + Partizip II, विगतमा wurde + Partizip II, र Perfekt मा ist + Partizip II + worden — geworden कहिल्यै होइन! (Das Haus ist gebaut worden)।',
        'मान्छे/संस्थाको लागि von + Dativ र कारण/माध्यमको लागि durch + Akkusativ चलाउनुहोस् (vom Arzt untersucht / durch den Sturm zerstört)।',
        'ठाउँ १ मा अर्को शब्द राखेपछि es हट्छ, र Dativ कहिल्यै Nominativ मा बदलिँदैन (Hier wird nicht geraucht / Mir wurde geholfen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 2,
        heading: { en: 'Choose the right passive form, von/durch, or Dativ', ne: 'मिल्ने प्यासिभ रूप, von/durch वा Dativ छान्नुहोस्' },
        instruction: { en: 'Tap the option that makes each German passive sentence 100% accurate.', ne: 'हरेक प्यासिभ वाक्य शुद्ध बनाउन मिल्ने विकल्प छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Die E-Mail ist gestern',
          options: ['geschickt worden', 'geschickt geworden'],
          circled: 'geschickt worden',
          after: '.',
        },
        slashItems: [
          { id: '071-s1', before: 'Der Vertrag wurde', options: ['vom', 'durch den'], correct: 'vom', after: 'Chef persönlich unterschrieben.' },
          { id: '071-s2', before: 'Das Problem wurde', options: ['von einem', 'durch ein'], correct: 'durch ein', after: 'Update gelöst.' },
          { id: '071-s3', before: 'In der Praxis wurde', options: ['ich', 'mir'], correct: 'mir', after: 'sofort geholfen.' },
          { id: '071-s4', before: 'Hier', options: ['wird', 'wird es'], correct: 'wird', after: 'ab 22 Uhr nicht mehr laut gefeiert.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Flip Active into Action Passive', ne: 'एक्टिभ वाक्यलाई प्यासिभमा बदल्नुहोस्' },
        instruction: { en: 'Complete the passive sentence in the tense shown in the cue.', ne: 'संकेतमा दिएको कालअनुसार प्यासिभ वाक्य पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Der Mechaniker repariert das Auto. -> Das Auto',
          cue: 'Präsens Passiv',
          answer: 'wird repariert',
          after: '.',
        },
        transformItems: [
          {
            id: '071-t1',
            before: 'Man baut hier eine neue Schule. -> Hier',
            cue: 'Präsens Passiv: eine neue Schule',
            accepted: ['wird eine neue Schule gebaut'],
            displayAnswer: 'wird eine neue Schule gebaut',
            after: '.',
          },
          {
            id: '071-t2',
            before: 'Die Firma verschob das Treffen. -> Das Treffen',
            cue: 'Präteritum Passiv',
            accepted: ['wurde verschoben'],
            displayAnswer: 'wurde verschoben',
            after: '.',
          },
          {
            id: '071-t3',
            before: 'Jemand hat mein Handy gefunden. -> Mein Handy',
            cue: 'Perfekt Passiv',
            accepted: ['ist gefunden worden'],
            displayAnswer: 'ist gefunden worden',
            after: '.',
          },
          {
            id: '071-t4',
            before: 'Wir beantworten alle Fragen. -> Alle Fragen',
            cue: 'Präsens Passiv',
            accepted: ['werden beantwortet'],
            displayAnswer: 'werden beantwortet',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Add von/durch & subjectless passive', ne: 'von/durch र सब्जेक्ट नभएको प्यासिभ बनाउनुहोस्' },
        instruction: { en: 'Complete each sentence cleanly, keeping Dativ objects in Dativ.', ne: 'Dativ नबदली र सही preposition राखेर वाक्य पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Der Arzt untersucht den Patienten. -> Der Patient wird',
          cue: 'von + der Arzt + untersuchen',
          answer: 'vom Arzt untersucht',
          after: '.',
        },
        transformItems: [
          {
            id: '071-t5',
            before: 'Die Chefin unterschrieb den Vertrag. -> Der Vertrag wurde',
            cue: 'von + die Chefin + unterschreiben',
            accepted: ['von der Chefin unterschrieben'],
            displayAnswer: 'von der Chefin unterschrieben',
            after: '.',
          },
          {
            id: '071-t6',
            before: 'Ein Sturm zerstörte das Dach. -> Das Dach wurde',
            cue: 'durch + ein Sturm + zerstören',
            accepted: ['durch einen Sturm zerstört', 'durch einen Sturm zerstoert'],
            displayAnswer: 'durch einen Sturm zerstört',
            after: '.',
          },
          {
            id: '071-t7',
            before: 'Man hilft ihm sofort. ->',
            cue: 'Passiv ohne "es" (start with Ihm)',
            accepted: ['Ihm wird sofort geholfen'],
            displayAnswer: 'Ihm wird sofort geholfen',
            after: '.',
          },
          {
            id: '071-t8',
            before: 'Am Samstag feiert man im Hof. -> Am Samstag',
            cue: 'Passiv (feiern / im Hof)',
            accepted: ['wird im Hof gefeiert', 'wird in dem Hof gefeiert'],
            displayAnswer: 'wird im Hof gefeiert',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '071-own',
      cue: {
        en: 'Write one German action-passive sentence in Präsens, Präteritum, or Perfekt (with wird, wurde, or ist ... worden).',
        ne: 'wird, wurde वा ist ... worden प्रयोग गरेर एउटा जर्मन प्यासिभ वाक्य लेख्नुहोस्।',
      },
      example: 'In meiner Stadt wird gerade eine neue U-Bahn gebaut.',
      placeholder: {
        en: 'e.g. Das Haus wird ... / Mir wurde ...',
        ne: 'जस्तै: Das Haus wird ... / Mir wurde ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:wird|werden|wurde|wurden|worden)\\b'],
          ['(?:^|[\\s,(])(?!(?:bestimmt|bereit|besser|bekannt|beliebt|besonders|berühmt|bequem|verrückt|vernünftig)\\s+(?!worden|wird|wurde|werden|wurden|ist|sind))(?:[a-zäöüß]*ge[a-zäöüß]{2,}(?:t|en|an)|[a-zäöüß]+iert|(?:ver|be|er|ent|zer|emp|miss|über|ueber|unter)[a-zäöüß]+(?:t|en))(?=$|[\\s.,!?;:)])'],
        ],
        minWords: 4,
        hint: {
          en: 'Include wird/werden, wurde/wurden, or ist/sind ... worden plus a Partizip II at the end.',
          ne: 'वाक्यमा wird/werden, wurde/wurden वा ist/sind ... worden अनि अन्त्यमा Partizip II राख्नुहोस्।',
        },
        success: {
          en: 'Great action passive! The focus lands squarely on what happens.',
          ne: 'एकदम राम्रो प्यासिभ वाक्य! काममा स्पष्ट जोड परेको छ।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 072 — Passiv mit Modalverben (muss / musste gemacht werden)
  // =========================================================================
  {
    id: '072',
    number: 72,
    sectionId: 7,
    stage: 3,
    cefr: 'B2',
    deTitle: 'Passiv mit Modalverben (muss / musste gemacht werden)',
    enTitle: 'Passive with modals: must be done, can be solved',
    neTitle: 'Modalverben सँग प्यासिभ (गर्नुपर्छ / गर्न सकिन्छ)',
    enSubtitle: 'Combine können, müssen, dürfen, sollen with passive — keeping Partizip II + werden neatly at the end.',
    neSubtitle: 'कुनै काम गरिनुपर्छ वा गर्न सकिन्छ भन्न Modal दोस्रो ठाउँमा र Partizip II + werden अन्त्यमा राख्नुहोस्।',
    patternPreview: 'Das Problem muss schnell gelöst werden. · Der Vertrag konnte unterschrieben werden.',
    sourceRef: 'B-Grammatik §1.5.1, C-Grammatik §1.5.1',
    thumbScene: 'office-desk',
    searchTerms: '072 72 b2 passiv mit modalverben (muss / musste gemacht werden) passive with modals: must be done, can be solved modalverben सँग प्यासिभ (गर्नुपर्छ / गर्न सकिन्छ) combine können, müssen, dürfen, sollen with passive — keeping partizip ii + werden neatly at the end. कुनै काम गरिनुपर्छ वा गर्न सकिन्छ भन्न modal दोस्रो ठाउँमा र partizip ii + werden अन्त्यमा राख्नुहोस्। das problem muss schnell gelöst werden. · der vertrag konnte unterschrieben werden. b-grammatik §1.5.1, c-grammatik §1.5.1',
    colorKey: {
      aLabel: {
        en: 'Modal in Slot 2 (muss / kann / darf)',
        ne: 'ठाउँ २ मा Modal (muss / kann)',
      },
      bLabel: {
        en: 'Partizip II + werden locked at the end',
        ne: 'अन्त्यमा Partizip II + werden',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Modalverb (Position 2) + ... + Partizip II + werden',
          en: 'Put the modal in Slot 2 and lock "Partizip II + werden" at the end',
          ne: 'ठाउँ २ मा Modal र अन्त्यमा सधैँ "Partizip II + werden"',
        },
        explain: {
          en: 'To say something must, can, may, or should be done, conjugate ONLY the modal verb in Slot 2 and place the fixed pair "Partizip II + werden" at the very end.',
          ne: 'कुनै काम गरिनुपर्छ, गर्न सकिन्छ वा गर्न मिल्छ भन्न ठाउँ २ मा Modal मात्र बदल्नुहोस् र अन्त्यमा "Partizip II + werden" जोडी जस्ताको तस्तै राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das Problem ' },
              {
                text: 'muss',
                tone: 'a',
                arrow: { en: 'modal in Slot 2', ne: 'ठाउँ २ मा Modal' },
                pos: 'top',
                align: 'right',
              },
              { text: ' noch heute ' },
              {
                text: 'gelöst werden',
                tone: 'b',
                arrow: { en: 'Partizip II + werden', ne: 'अन्त्यमा + werden' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The problem must still be solved today.',
              ne: 'यो समस्या आजै समाधान गरिनुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Die Tickets ' },
              {
                text: 'können',
                tone: 'a',
                arrow: { en: 'matches plural Tickets', ne: 'प्लुरलअनुसार können' },
                align: 'right',
              },
              { text: ' bequem online ' },
              {
                text: 'gebucht werden',
                tone: 'b',
                arrow: { en: 'always base werden', ne: 'सधैँ मूल werden' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The tickets can easily be booked online.',
              ne: 'टिकटहरू सजिलै अनलाइन बुक गर्न सकिन्छ।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Modal + Passive frame: only Slot 2 changes for person or tense!',
            ne: 'Modal + प्यासिभ ढाँचा: व्यक्ति वा कालअनुसार ठाउँ २ मात्र बदलिन्छ!',
          },
          headers: [
            { label: { en: 'Subject (Slot 1)', ne: 'सब्जेक्ट (ठाउँ १)' } },
            { label: { en: 'Modal (Slot 2)', ne: 'Modal (ठाउँ २)' }, tone: 'a' },
            { label: { en: 'Middle', ne: 'बीचको भाग' } },
            { label: { en: 'Partizip II + werden (End)', ne: 'Partizip II + werden (अन्त्य)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Die Tür' }, { text: 'muss', tone: 'a' }, { text: 'abends' }, { text: 'abgeschlossen werden.', tone: 'b' }],
            [{ text: 'Die Tür' }, { text: 'musste', tone: 'a' }, { text: 'gestern' }, { text: 'repariert werden.', tone: 'b' }],
            [{ text: 'Hier' }, { text: 'darf', tone: 'a' }, { text: 'nicht' }, { text: 'geparkt werden.', tone: 'b' }],
            [{ text: 'Der Vertrag' }, { text: 'konnte', tone: 'a' }, { text: 'sofort' }, { text: 'unterschrieben werden.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Super practical for German workplaces, signs, and B2 exams: "यो फारम भर्नुपर्छ" -> "Dieses Formular muss ausgefüllt werden". Always keep "werden" at the very end — never say "muss werden ausgefüllt"!',
          ne: 'जर्मन अफिस, साइनबोर्ड र B2 परीक्षाको लागि एकदम उपयोगी: "यो फारम भर्नुपर्छ" -> "Dieses Formular muss ausgefüllt werden"। अन्त्यमा सधैँ Partizip II पछि werden राख्नुहोस् — "muss werden ausgefüllt" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Der Antrag ' },
              { text: 'soll', tone: 'a' },
              { text: ' bis Freitag per Post ' },
              { text: 'eingereicht werden', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The application is supposed to be submitted by mail by Friday.',
              ne: 'निवेदन शुक्रबारसम्म हुलाकबाट बुझाइनुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Im Museum ' },
              { text: 'darf', tone: 'a' },
              { text: ' nicht mit Blitz ' },
              { text: 'fotografiert werden', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Taking photos with flash is not allowed in the museum.',
              ne: 'म्युजियमभित्र फ्ल्यास बालेर फोटो खिच्न पाइँदैन।',
            },
          },
          {
            parts: [
              { text: 'Das Zimmer ' },
              { text: 'kann', tone: 'a' },
              { text: ' ab 14 Uhr ' },
              { text: 'bezogen werden', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The room can be checked into starting at 2 p.m.',
              ne: 'दिउँसो २ बजेदेखि कोठामा चेक-इन गर्न सकिन्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Entschuldigung, kann man hier mit Karte zahlen?' }],
            gloss: { en: 'Excuse me, can you pay by card here?', ne: 'माफ गर्नुहोस्, यहाँ कार्डले तिर्न मिल्छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja klar, ab fünf Euro ' },
              { text: 'kann', tone: 'a' },
              { text: ' alles mit Karte ' },
              { text: 'bezahlt werden', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: 'Of course, anything from five euros up can be paid by card.', ne: 'मिल्छ नि, ५ युरोभन्दा माथिको सबै कुरा कार्डले तिर्न सकिन्छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Im Nebensatz: ... Partizip II + werden + Modalverb!',
          en: 'In a Nebensatz, the modal jumps to the VERY LAST spot',
          ne: 'Nebensatz मा तीन भर्बको क्रम: Partizip II + werden + Modal',
        },
        explain: {
          en: 'After weil, dass, ob, or wenn, the conjugated modal leaves Slot 2 and lands right AFTER "Partizip II + werden" at the very end.',
          ne: 'weil, dass, ob वा wenn बाट सुरु भएको Nebensatz मा Modal ठाउँ २ बाट उफ्रिएर "Partizip II + werden" को पनि पछाडि सबैभन्दा अन्त्यमा बस्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi bleibt länger, weil das Formular heute ' },
              {
                text: 'ausgefüllt werden',
                tone: 'b',
                arrow: { en: 'Partizip II + werden', ne: 'अन्त्यमा Partizip + werden' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'muss',
                tone: 'a',
                arrow: { en: 'modal sits LAST!', ne: 'Modal सबैभन्दा अन्त्यमा!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi is staying longer because the form has to be filled out today.',
              ne: 'फारम आजै भर्नुपर्ने भएकोले लक्ष्मी अलि बेर अफिसमै बस्दै छिन्।',
            },
          },
          {
            parts: [
              { text: 'Jonas fragt, ob sein Paket noch heute ' },
              {
                text: 'abgeholt werden',
                tone: 'b',
                arrow: { en: 'passive pair', ne: 'प्यासिभ जोडी' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'kann',
                tone: 'a',
                arrow: { en: 'modal at very end', ne: 'अन्त्यमा Modal' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas asks whether his parcel can still be picked up today.',
              ne: 'पार्सल आजै लिन मिल्छ कि मिल्दैन भनेर जोनस सोध्दै छ।',
            },
          },
        ],
        scene: 'bank-post-desk',
        sceneTone: 'b',
        memo: {
          en: 'Lock in the 3-word rhythm for Nebensatz: [Partizip II] + [werden] + [Modal]! Say "weil das gemacht werden muss", NEVER "weil das muss gemacht werden".',
          ne: 'Nebensatz को तीन-शब्द लय याद राख्नुहोस्: [Partizip II] + [werden] + [Modal]! "weil das gemacht werden muss" भन्नुहोस्, "weil das muss gemacht werden" कहिल्यै नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ich finde es super, dass der alte Park bald ' },
              { text: 'renoviert werden', tone: 'b' },
              { text: ' ' },
              { text: 'soll', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'I think it is great that the old park is supposed to be renovated soon.',
              ne: 'पुरानो पार्क छिट्टै मर्मत हुन लागेको कुरा मलाई एकदम राम्रो लाग्यो।',
            },
          },
          {
            parts: [
              { text: 'Wir wissen nicht, warum die Straße ' },
              { text: 'gesperrt werden', tone: 'b' },
              { text: ' ' },
              { text: 'musste', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'We do not know why the street had to be closed.',
              ne: 'बाटो किन बन्द गर्नुपर्‍यो हामीलाई थाहा छैन।',
            },
          },
          {
            parts: [
              { text: 'Vergessen Sie nicht, dass alle Dokumente bis Freitag ' },
              { text: 'hochgeladen werden', tone: 'b' },
              { text: ' ' },
              { text: 'müssen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: "Don't forget that all documents must be uploaded by Friday.",
              ne: 'सबै कागजात शुक्रबारसम्म अपलोड गरिसक्नुपर्छ भन्ने नबिर्सनुहोला।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Warum fährst du heute mit der Bahn statt mit dem Auto?' }],
            gloss: { en: 'Why are you taking the train today instead of the car?', ne: 'आज गाडीको सट्टा ट्रेनमा किन हिँडेको?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Weil meine Bremsen dringend ' },
              { text: 'geprüft werden', tone: 'b' },
              { text: ' ' },
              { text: 'müssen', tone: 'a' },
              { text: '!' },
            ],
            gloss: { en: 'Because my brakes urgently have to be checked!', ne: 'किनभने मेरो गाडीको ब्रेक तुरुन्तै जाँच गराउनुपर्ने छ!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Vergangenheit mit Präteritum (musste / konnte ... werden) & Dativ',
          en: 'Use sleek Präteritum in the past — and keep Dativ intact!',
          ne: 'विगतमा सजिलो Präteritum (musste/konnte) चलाउनुहोस् र Dativ नबदल्नुहोस्',
        },
        explain: {
          en: 'For the past of modal passive, native speakers almost always use clean Präteritum (musste/konnte ... werden) instead of the heavy Perfekt — and Dativ objects still stay in Dativ.',
          ne: 'विगतमा बोल्दा र लेख्दा दुवैतिर जटिल Perfekt को सट्टा सफा Präteritum (musste/konnte ... werden) नै चलाउनुहोस्, र Dativ शब्दलाई Dativ मै राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Fehler ' },
              {
                text: 'konnte',
                tone: 'a',
                arrow: { en: 'clean Präteritum past', ne: 'सजिलो Präteritum विगत' },
                pos: 'top',
                align: 'right',
              },
              { text: ' zum Glück schnell ' },
              {
                text: 'behoben werden',
                tone: 'b',
                arrow: { en: 'Partizip II + werden', ne: 'अन्त्यमा + werden' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Luckily the bug could be fixed quickly.',
              ne: 'धन्न त्यो गल्ती छिट्टै सच्याउन सकियो।',
            },
          },
          {
            parts: [
              {
                text: 'Dem Verletzten',
                tone: 'b',
                arrow: { en: 'Dativ stays Dem!', ne: 'Dativ जस्ताको तस्तै!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'musste',
                tone: 'a',
                arrow: { en: 'always singular', ne: 'सधैँ एकवचन' },
                align: 'right',
              },
              { text: ' sofort ' },
              {
                text: 'geholfen werden',
                tone: 'b',
                arrow: { en: 'Partizip II + werden', ne: 'अन्त्यमा + werden' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The injured person had to be helped immediately.',
              ne: 'घाइतेलाई तुरुन्तै मद्दत गर्नुपर्‍यो।',
            },
          },
        ],
        scene: 'meeting-board',
        sceneTone: 'a',
        memo: {
          en: 'Even in casual speech, skip the clunky double-infinitive Perfekt ("hat gemacht werden müssen") and say "Das musste gestern gemacht werden" — every German speaker will thank you!',
          ne: 'बोलचालमा पनि लामो "hat gemacht werden müssen" नचलाई सीधा "Das musste gestern gemacht werden" भन्नुहोस् — जर्मनहरू सबैले यही सजिलो रूप बोल्छन्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Das Konzert ' },
              { text: 'musste', tone: 'a' },
              { text: ' wegen des Gewitters ' },
              { text: 'abgesagt werden', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The concert had to be canceled because of the thunderstorm.',
              ne: 'आँधीहुरीले गर्दा कन्सर्ट रद्द गर्नुपर्‍यो।',
            },
          },
          {
            parts: [
              { text: 'Die Gäste ' },
              { text: 'durften', tone: 'a' },
              { text: ' erst ab 19 Uhr ' },
              { text: 'eingelassen werden', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The guests were only allowed to be let in starting at 7 p.m.',
              ne: 'बेलुका ७ बजेपछि मात्र पाहुनाहरूलाई भित्र पस्न दिइयो।',
            },
          },
          {
            parts: [
              { text: 'Den Bewerbern ' },
              { text: 'konnte', tone: 'a' },
              { text: ' leider noch nicht ' },
              { text: 'geantwortet werden', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Unfortunately the applicants could not be answered yet.',
              ne: 'आवेदकहरूलाई अझै जवाफ दिन सकिएको थिएन।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Habt ihr das alte Sofa noch in den dritten Stock bekommen?' }],
            gloss: { en: 'Did you still manage to get the old sofa up to the third floor?', ne: 'पुरानो सोफा तेस्रो तलामा पुर्‍याउन सक्यौ त?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, aber es ' },
              { text: 'musste', tone: 'a' },
              { text: ' vorher komplett ' },
              { text: 'auseinandergenommen werden', tone: 'b' },
              { text: '!' },
            ],
            gloss: { en: 'Yes, but it had to be completely taken apart beforehand!', ne: 'सक्यौँ, तर पहिले त्यसको सबै भाग खोल्नुपर्‍यो!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Build modal passive with the Modal in Slot 2 and Partizip II + werden locked at the end (Das Problem muss schnell gelöst werden).',
        'In a Nebensatz, move the conjugated modal to the very last spot after Partizip II + werden (..., weil das Formular heute ausgefüllt werden muss).',
        'Prefer crisp Präteritum — musste or konnte ... werden — over clunky Perfekt for the past, and keep Dativ objects in Dativ (Ihm musste sofort geholfen werden).',
      ],
      ne: [
        'Modal सँग प्यासिभ बनाउँदा ठाउँ २ मा Modal र अन्त्यमा सधैँ Partizip II + werden राख्नुहोस् (Das Problem muss schnell gelöst werden)।',
        'Nebensatz मा बदलिने Modal सबैभन्दा अन्त्यमा Partizip II + werden पछि जान्छ (..., weil das Formular heute ausgefüllt werden muss)।',
        'विगतमा सफा Präteritum — musste वा konnte ... werden — नै चलाउनुहोस् र Dativ शब्द कहिल्यै नबदल्नुहोस् (Ihm musste sofort geholfen werden)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right modal passive word order', ne: 'मिल्ने Modal प्यासिभ क्रम छान्नुहोस्' },
        instruction: { en: 'Tap the option that places the modal, Partizip II, and werden in the exact right spots.', ne: 'Modal, Partizip II र werden को सही क्रम भएको विकल्प छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Das Zimmer muss heute',
          options: ['aufgeräumt werden', 'werden aufgeräumt'],
          circled: 'aufgeräumt werden',
          after: '.',
        },
        slashItems: [
          { id: '072-s1', before: 'Die Rechnung kann per Überweisung', options: ['bezahlt werden', 'bezahlen werden'], correct: 'bezahlt werden', after: '.' },
          { id: '072-s2', before: 'Ich rufe an, weil der Termin', options: ['muss verschoben werden', 'verschoben werden muss'], correct: 'verschoben werden muss', after: '.' },
          { id: '072-s3', before: 'Gestern Abend', options: ['musste', 'muss'], correct: 'musste', after: 'der Flug wegen Nebels gestrichen werden.' },
          { id: '072-s4', before: 'Den Kunden', options: ['konnte', 'konnten'], correct: 'konnte', after: 'leider kein Rabatt gegeben werden.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Turn Active + Modal into Passive + Modal', ne: 'एक्टिभ + Modal लाई प्यासिभ + Modal मा बदल्नुहोस्' },
        instruction: { en: 'Keep the same modal tense (Präsens or Präteritum) and finish with Partizip II + werden.', ne: 'उही कालमा Modal राखेर अन्त्यमा Partizip II + werden ले वाक्य पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Man muss das Fenster schließen. -> Das Fenster',
          cue: 'müssen / schließen',
          answer: 'muss geschlossen werden',
          after: '.',
        },
        transformItems: [
          {
            id: '072-t1',
            before: 'Man kann das Problem lösen. -> Das Problem',
            cue: 'können / lösen',
            accepted: ['kann gelöst werden', 'kann geloest werden'],
            displayAnswer: 'kann gelöst werden',
            after: '.',
          },
          {
            id: '072-t2',
            before: 'Man darf hier nicht fotografieren. -> Hier',
            cue: 'dürfen / nicht / fotografieren',
            accepted: ['darf nicht fotografiert werden'],
            displayAnswer: 'darf nicht fotografiert werden',
            after: '.',
          },
          {
            id: '072-t3',
            before: 'Wir mussten den Vertrag unterschreiben. -> Der Vertrag',
            cue: 'musste / unterschreiben',
            accepted: ['musste unterschrieben werden', 'musste von uns unterschrieben werden'],
            displayAnswer: 'musste unterschrieben werden',
            after: '.',
          },
          {
            id: '072-t4',
            before: 'Man konnte die Dateien retten. -> Die Dateien',
            cue: 'konnten / retten',
            accepted: ['konnten gerettet werden'],
            displayAnswer: 'konnten gerettet werden',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Put the modal passive inside a Nebensatz', ne: 'Nebensatz भित्र Modal प्यासिभ राख्नुहोस्' },
        instruction: { en: 'Send the conjugated modal to the very end after Partizip II + werden.', ne: 'Partizip II + werden को पछाडि सबैभन्दा अन्त्यमा Modal राखेर वाक्य पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Es ist wichtig, dass der Text heute',
          cue: 'muss / korrigiert werden',
          answer: 'korrigiert werden muss',
          after: '.',
        },
        transformItems: [
          {
            id: '072-t5',
            before: 'Ich bleibe hier, weil das Paket noch',
            cue: 'muss / abgeholt werden',
            accepted: ['abgeholt werden muss'],
            displayAnswer: 'abgeholt werden muss',
            after: '.',
          },
          {
            id: '072-t6',
            before: 'Lena fragt, ob das Ticket noch',
            cue: 'kann / umgetauscht werden',
            accepted: ['umgetauscht werden kann'],
            displayAnswer: 'umgetauscht werden kann',
            after: '.',
          },
          {
            id: '072-t7',
            before: 'Schade, dass das Fest wegen Regens',
            cue: 'musste / abgesagt werden',
            accepted: ['abgesagt werden musste'],
            displayAnswer: 'abgesagt werden musste',
            after: '.',
          },
          {
            id: '072-t8',
            before: 'Auf dem Schild steht, dass hier nicht',
            cue: 'darf / geparkt werden',
            accepted: ['geparkt werden darf'],
            displayAnswer: 'geparkt werden darf',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '072-own',
      cue: {
        en: 'Write one German sentence using a modal verb + passive (e.g. muss/kann/darf/musste ... Partizip II + werden).',
        ne: 'muss, kann, darf वा musste सँग Partizip II + werden राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Dieses Formular muss bis morgen früh online ausgefüllt werden.',
      placeholder: {
        en: 'e.g. Das Problem muss ... werden.',
        ne: 'जस्तै: Das Problem muss ... werden.',
      },
      checkRule: {
        groups: [
          ['\\b(?:muss|müssen|muessen|musste|mussten|müsste|muesste|müssten|muessten|kann|können|koennen|konnte|konnten|könnte|koennte|könnten|koennten|darf|dürfen|duerfen|durfte|durften|dürfte|duerfte|soll|sollen|sollte|sollten|will|wollen|wollte|wollten|möchte|moechte|möchten|moechten)\\b'],
          ['\\bwerden\\b'],
          ['(?:^|[\\s,(])(?:[a-zäöüß]*ge[a-zäöüß]{2,}(?:t|en|an)|[a-zäöüß]*getan|[a-zäöüß]+iert|(?:ver|be|er|ent|zer|emp|miss|über|ueber|unter)[a-zäöüß]+(?:t|en))(?=$|[\\s.,!?;:)])'],
        ],
        minWords: 4,
        hint: {
          en: 'Pair a modal verb (muss/kann/darf/soll or musste/konnte) with Partizip II + werden at the end.',
          ne: 'ठाउँ २ मा Modal (muss/kann/darf/musste) र अन्त्यमा Partizip II + werden राख्नुहोस्।',
        },
        success: {
          en: 'Rock-solid B2 modal passive! Sounds straight out of a German office.',
          ne: 'एकदम पक्का B2 Modal प्यासिभ! साँच्चिकै जर्मन अफिसमा बोलेजस्तै सुनियो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 073 — Zustandspassiv (sein + Partizip II: Aktion vs. Ergebnis)
  // =========================================================================
  {
    id: '073',
    number: 73,
    sectionId: 7,
    stage: 3,
    cefr: 'B2',
    deTitle: 'Zustandspassiv (sein + Partizip II: Aktion vs. Ergebnis)',
    enTitle: 'State passive: what is already done vs. happening right now',
    neTitle: 'भइरहेको काम (wird) vs. भइसकेको अवस्था (ist)',
    enSubtitle: 'Contrast action in progress (Das Fenster wird geöffnet) with the finished result (Das Fenster ist geöffnet).',
    neSubtitle: 'काम हुँदैछ भन्न wird + Partizip II र काम सकिएर बनेको अवस्था देखाउन ist + Partizip II चलाउनुहोस्।',
    patternPreview: 'Das Geschäft wird um 9 Uhr geöffnet (action) -> Ab 9 Uhr ist es geöffnet (state).',
    sourceRef: 'B-Grammatik §1.5.2, C-Grammatik §1.5.2',
    thumbScene: 'cafe-counter',
    searchTerms: '073 73 b2 zustandspassiv (sein + partizip ii: aktion vs. ergebnis) state passive: what is already done vs. happening right now भइरहेको काम (wird) vs. भइसकेको अवस्था (ist) contrast action in progress (das fenster wird geöffnet) with the finished result (das fenster ist geöffnet). काम हुँदैछ भन्न wird + partizip ii र काम सकिएर बनेको अवस्था देखाउन ist + partizip ii चलाउनुहोस्। das geschäft wird um 9 uhr geöffnet (action) -> ab 9 uhr ist es geöffnet (state). b-grammatik §1.5.2, c-grammatik §1.5.2',
    colorKey: {
      aLabel: {
        en: 'Process (wird / wurde geöffnet)',
        ne: 'प्रक्रिया / काम हुँदै (wird geöffnet)',
      },
      bLabel: {
        en: 'Finished state (ist / war geöffnet)',
        ne: 'सकिएको अवस्था (ist geöffnet)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Film vs. Foto: werden (Vorgang) vs. sein (Zustand)',
          en: 'Think movie vs. photograph: werden = action, sein = finished result',
          ne: 'भिडियो vs. फोटो: werden = काम भइरहेको, sein = काम सकिएर बनेको अवस्था',
        },
        explain: {
          en: 'Use Vorgangspassiv (werden + Partizip II) when someone is actively doing the action right before your eyes, and Zustandspassiv (sein + Partizip II) when the action is OVER and you look at the finished state.',
          ne: 'कुनै काम अहिले हुँदै गरेको देखाउन werden + Partizip II र काम सकिएर तयार भइसकेको नतिजा देखाउन sein + Partizip II चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das Café ' },
              {
                text: 'wird',
                tone: 'a',
                arrow: { en: 'action in motion', ne: 'खोलिँदैछ (प्रक्रिया)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' um 9 Uhr ' },
              {
                text: 'geöffnet',
                tone: 'a',
              },
              { text: ' — ab 9 Uhr ' },
              {
                text: 'ist',
                tone: 'b',
                arrow: { en: 'finished state!', ne: 'खुलेको छ (अवस्था)' },
                align: 'left',
              },
              { text: ' es ' },
              {
                text: 'geöffnet',
                tone: 'b',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The café is opened at 9 a.m. — from 9 a.m. on it is open.',
              ne: 'क्याफे ९ बजे खोलिन्छ — ९ बजेदेखि त्यो खुलेको हुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Gestern ' },
              {
                text: 'wurde',
                tone: 'a',
                arrow: { en: 'repair process', ne: 'मर्मत हुँदै थियो' },
                pos: 'top',
                align: 'right',
              },
              { text: ' mein Fahrrad ' },
              {
                text: 'repariert',
                tone: 'a',
              },
              { text: '. Heute ' },
              {
                text: 'ist',
                tone: 'b',
                arrow: { en: 'ready result!', ne: 'तयार अवस्था!' },
                align: 'left',
              },
              { text: ' es endlich ' },
              {
                text: 'repariert',
                tone: 'b',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Yesterday my bike was being repaired. Today it is finally repaired.',
              ne: 'हिजो मेरो साइकल मर्मत गरिँदै थियो। आज चाहिँ मर्मत भइसकेको छ।',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Movie (Vorgangspassiv) -> Photograph (Zustandspassiv)',
            ne: 'भिडियो (काम भइरहेको) -> फोटो (सकिएको अवस्था)',
          },
          headers: [
            { label: { en: 'Action happening (werden)', ne: 'काम हुँदै (werden)' }, tone: 'a' },
            { label: { en: 'Result afterward (sein)', ne: 'त्यसपछिको अवस्था (sein)' }, tone: 'b' },
            { label: { en: 'Picture in your head', ne: 'दिमागमा आउने दृश्य' } },
          ],
          rows: [
            [{ text: 'Die Suppe wird gekocht.', tone: 'a' }, { text: 'Die Suppe ist fertig gekocht.', tone: 'b' }, { text: 'Stirring pot -> Ready in bowl' }],
            [{ text: 'Die Tür wird abgeschlossen.', tone: 'a' }, { text: 'Die Tür ist abgeschlossen.', tone: 'b' }, { text: 'Turning key -> Locked door' }],
            [{ text: 'Der Tisch wird reserviert.', tone: 'a' }, { text: 'Der Tisch ist reserviert.', tone: 'b' }, { text: 'Phone booking -> Sign on table' }],
            [{ text: 'Die Wand wird gestrichen.', tone: 'a' }, { text: 'Die Wand ist frisch gestrichen.', tone: 'b' }, { text: 'Painting brush -> Fresh white wall' }],
          ],
        },
        memo: {
          en: 'Nepali separates these cleanly too: "पसल खोलिन्छ / खोलिँदैछ" (wird geöffnet) vs. "पसल खुलेको छ" (ist geöffnet). Visual test: movie = werden, photograph = sein!',
          ne: 'नेपालीमा पनि यिनको फरक एकदम स्पष्ट छ: "पसल खोलिन्छ / खोलिँदैछ" (wird geöffnet) vs. "पसल खुलेको छ" (ist geöffnet)। सजिलो सूत्र: भिडियो = werden, फोटो = sein!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die Straße ' },
              { text: 'wird', tone: 'a' },
              { text: ' gerade ' },
              { text: 'gesperrt', tone: 'a' },
              { text: ' — in fünf Minuten ' },
              { text: 'ist', tone: 'b' },
              { text: ' sie komplett ' },
              { text: 'gesperrt', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The street is being closed right now — in five minutes it will be completely closed.',
              ne: 'अहिले बाटो बन्द गरिँदै छ — पाँच मिनेटमा पूरै बन्द हुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi ruft aus der Küche: Der Tisch ' },
              { text: 'ist', tone: 'b' },
              { text: ' schon ' },
              { text: 'gedeckt', tone: 'b' },
              { text: ', wir können sofort essen!' },
            ],
            gloss: {
              en: 'Lakshmi calls from the kitchen: the table is already set, we can eat right away!',
              ne: 'लक्ष्मी भान्साबाट बोलाउँछिन्: टेबल तयार पारिसकिएको छ, हामी तुरुन्तै खान सक्छौँ!',
            },
          },
          {
            parts: [
              { text: 'Im Moment ' },
              { text: 'werden', tone: 'a' },
              { text: ' die Fenster ' },
              { text: 'geputzt', tone: 'a' },
              { text: ', aber bis Mittag ' },
              { text: 'sind', tone: 'b' },
              { text: ' alle ' },
              { text: 'geputzt', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Right now the windows are being cleaned, but by noon they are all clean.',
              ne: 'अहिले झ्यालहरू पुछिँदै छन्, तर दिउँसोसम्म सबै सफा भइसकेका हुन्छन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Kann ich mein Fahrrad schon abholen?' }],
            gloss: { en: 'Can I pick up my bike already?', ne: 'मेरो साइकल अहिले नै लिन आऊँ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Noch nicht — die Kette ' },
              { text: 'wird', tone: 'a' },
              { text: ' gerade ' },
              { text: 'gewechselt', tone: 'a' },
              { text: '. Um 16 Uhr ' },
              { text: 'ist', tone: 'b' },
              { text: ' alles ' },
              { text: 'erledigt', tone: 'b' },
              { text: '!' },
            ],
            gloss: { en: 'Not yet — the chain is being changed right now. At 4 p.m. everything is done!', ne: 'अलि पख्नुहोस् — अहिले चेन फेरिँदै छ। ४ बजेसम्म सबै तयार भइसकेको हुन्छ!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Zustandspassiv im Alltag: Präsens (ist) & Präteritum (war)',
          en: 'Use Zustandspassiv in Präsens and Präteritum for everyday signs & states',
          ne: 'दैनिक जीवनको अवस्था: अहिले (ist/sind) र विगतमा (war/waren)',
        },
        explain: {
          en: 'In real life, Zustandspassiv appears almost exclusively in Präsens (ist/sind + Partizip II) and Präteritum (war/waren + Partizip II), acting very much like an adjective.',
          ne: 'दैनिक बोलीचालीमा Zustandspassiv प्रायः Präsens (ist/sind) र Präteritum (war/waren) मा मात्र आउँछ — अनि Partizip II विशेषण जस्तै सुनिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Tut mir leid, der Tisch am Fenster ' },
              {
                text: 'ist',
                tone: 'b',
                arrow: { en: 'present state', ne: 'अहिलेको अवस्था' },
                pos: 'top',
                align: 'right',
              },
              { text: ' leider schon ' },
              {
                text: 'reserviert',
                tone: 'b',
                arrow: { en: 'acts like an adj.', ne: 'विशेषण जस्तै' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I am sorry, the table by the window is unfortunately already reserved.',
              ne: 'माफ गर्नुहोस्, झ्यालछेउको टेबल पहिले नै रिजर्भ भइसकेको छ।',
            },
          },
          {
            parts: [
              { text: 'Als wir ankamen, ' },
              {
                text: 'war',
                tone: 'b',
                arrow: { en: 'past state', ne: 'विगतको अवस्था' },
                pos: 'top',
                align: 'right',
              },
              { text: ' das Museum leider schon ' },
              {
                text: 'geschlossen',
                tone: 'b',
                arrow: { en: 'already shut', ne: 'बन्द भइसकेको' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'When we arrived, the museum was unfortunately already closed.',
              ne: 'हामी पुग्दा म्युजियम पहिले नै बन्द भइसकेको थियो।',
            },
          },
        ],
        scene: 'restaurant-table',
        sceneTone: 'b',
        memo: {
          en: 'Super common everyday Zustandspassiv phrases to know by heart: "ist geöffnet / geschlossen", "ist besetzt / reserviert", "ist verletzt", "ist aufgeladen", "ist erledigt", "war ausgebucht"!',
          ne: 'दैनिक काम लाग्ने Zustandspassiv हरू याद राख्नुहोस्: "ist geöffnet / geschlossen" (खुलेको/बन्द छ), "ist reserviert", "ist aufgeladen" (चार्ज भएको छ), "ist erledigt", "war ausgebucht"!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Mein Handy ' },
              { text: 'ist', tone: 'b' },
              { text: ' jetzt endlich zu hundert Prozent ' },
              { text: 'aufgeladen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'My phone is finally charged to one hundred percent now.',
              ne: 'मेरो फोन अहिले बल्ल १०० प्रतिशत चार्ज भएको छ।',
            },
          },
          {
            parts: [
              { text: 'Alle Hotels am See ' },
              { text: 'waren', tone: 'b' },
              { text: ' für das Wochenende schon ' },
              { text: 'ausgebucht', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'All hotels by the lake were already fully booked for the weekend.',
              ne: 'तालछेउका सबै होटल विकएन्डको लागि पहिले नै बुक भइसकेका थिए।',
            },
          },
          {
            parts: [
              { text: 'Bist du sicher, dass der Herd ' },
              { text: 'ausgeschaltet', tone: 'b' },
              { text: ' ' },
              { text: 'ist', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Are you sure that the stove is turned off?',
              ne: 'चुलो बन्द छ भन्ने पक्का छ?' },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Habt ihr die Wohnung in der Mozartstraße bekommen?' }],
            gloss: { en: 'Did you get the apartment on Mozartstraße?', ne: 'मोजार्टस्ट्रासेको फ्ल्याट पायौ त?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Leider nein — sie ' },
              { text: 'war', tone: 'b' },
              { text: ' gestern Abend schon ' },
              { text: 'vermietet', tone: 'b' },
              { text: '!' },
            ],
            gloss: { en: 'Sadly no — it was already rented out yesterday evening!', ne: 'अहँ पाइएन — हिजो बेलुका नै भाडामा लागिसकेको थियो!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Vorsicht vor der B2-Falle: ist geöffnet vs. ist geöffnet worden',
          en: 'Tell Zustandspassiv apart from Perfekt passive — and spot which verbs allow it',
          ne: 'B2 परीक्षाको झुक्याउने कुरा: ist geöffnet vs. ist geöffnet worden',
        },
        explain: {
          en: 'Compare "ist geöffnet" (state RIGHT NOW, rarely mentions a doer) with "ist geöffnet worden" (a completed PAST action, often with von/durch) — and remember only result-creating verbs form Zustandspassiv.',
          ne: '"ist geöffnet" अहिलेको अवस्था हो (प्रायः काम गर्ने मान्छे राखिँदैन), तर "ist geöffnet worden" विगतमा कसैले खोलेको काम (Perfekt प्यासिभ) हो — अनि नतिजा देखिने भर्बमा मात्र Zustandspassiv बन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das Paket ' },
              {
                text: 'ist',
                tone: 'b',
                arrow: { en: 'state now (open)', ne: 'अहिले खुलेको छ' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'geöffnet',
                tone: 'b',
              },
              { text: '. — Das Paket ' },
              {
                text: 'ist',
                tone: 'a',
                arrow: { en: 'past action!', ne: 'कसैले खोल्यो!' },
                align: 'right',
              },
              { text: ' vom Zoll ' },
              {
                text: 'geöffnet worden',
                tone: 'a',
                arrow: { en: 'worden = action', ne: 'worden = काम' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The parcel is open (now). — The parcel was opened by customs (action).',
              ne: 'पार्सल खुलेको छ (अवस्था) — तर भन्सारले पार्सल खोलेको थियो (काम)।',
            },
          },
        ],
        scene: 'home-repair',
        sceneTone: 'a',
        memo: {
          en: 'If there is a time of action or a doer ("um 8 Uhr", "vom Mechaniker"), pick Vorgangspassiv! Say "Das Auto ist vom Mechaniker repariert worden" (action), and "Das Auto ist repariert" (state now). And verbs with no visible result like sehen, hören, or loben NEVER take Zustandspassiv!',
          ne: 'काम भएको समय वा काम गर्ने मान्छे ("um 8 Uhr", "vom Mechaniker") आउँदा Vorgangspassiv राख्नुहोस्! "Das Auto ist vom Mechaniker repariert worden" (काम), र "Das Auto ist repariert" (अहिलेको अवस्था)। अनि sehen, hören, loben जस्ता नतिजा नछोड्ने भर्बमा Zustandspassiv बन्दैन!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Der Brief ' },
              { text: 'ist', tone: 'b' },
              { text: ' fertig ' },
              { text: 'geschrieben', tone: 'b' },
              { text: ' — er liegt auf deinem Schreibtisch.' },
            ],
            gloss: {
              en: 'The letter is finished being written — it is lying on your desk.',
              ne: 'चिठी लेखिएर तयार छ — तिम्रो टेबलमाथि राखिएको छ।',
            },
          },
          {
            parts: [
              { text: 'Der Brief ' },
              { text: 'ist', tone: 'a' },
              { text: ' gestern von Frau Weber ' },
              { text: 'geschrieben worden', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The letter was written yesterday by Ms. Weber.',
              ne: 'यो चिठी हिजो श्रीमती वेबरले लेख्नुभएको हो।',
            },
          },
          {
            parts: [
              { text: 'Jonas hatte einen kleinen Unfall, aber zum Glück ' },
              { text: 'ist', tone: 'b' },
              { text: ' er nicht schwer ' },
              { text: 'verletzt', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas had a small accident, but luckily he is not badly injured.',
              ne: 'जोनसको सानो दुर्घटना भयो, तर धन्न उसलाई गम्भीर चोट लागेको छैन।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wird die Heizung noch repariert oder funktioniert sie schon?' }],
            gloss: { en: 'Is the heating still being repaired or is it already working?', ne: 'हिटर अझै मर्मत हुँदै छ कि चलिसक्यो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sie ' },
              { text: 'ist', tone: 'a' },
              { text: ' heute Morgen ' },
              { text: 'repariert worden', tone: 'a' },
              { text: ' — jetzt ' },
              { text: 'ist', tone: 'b' },
              { text: ' die Wohnung wieder schön ' },
              { text: 'geheizt', tone: 'b' },
              { text: '!' },
            ],
            gloss: { en: 'It was repaired this morning — now the apartment is nicely heated again!', ne: 'आज बिहानै मर्मत गरियो — अहिले त कोठा फेरि मज्जाले तातेको छ!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use Vorgangspassiv — werden + Partizip II — for an action in motion, and Zustandspassiv — sein + Partizip II — for the finished result (Das Geschäft wird um 9 Uhr geöffnet -> Ab 9 Uhr ist es geöffnet).',
        'Zustandspassiv appears mainly in Präsens with ist/sind and Präteritum with war/waren to describe signs and states (Der Tisch ist reserviert / Das Museum war geschlossen).',
        'Watch the difference between a state now like "ist geöffnet" and a completed past action like "ist vom Zoll geöffnet worden" — and use Zustandspassiv only with result-leaving verbs (Das Auto ist repariert).',
      ],
      ne: [
        'काम हुँदै गरेको देखाउन werden + Partizip II "भिडियो" र सकिएर बनेको अवस्था देखाउन sein + Partizip II "फोटो" चलाउनुहोस् (Das Geschäft wird um 9 Uhr geöffnet -> Ab 9 Uhr ist es geöffnet)।',
        'Zustandspassiv प्रायः Präsens मा ist/sind र Präteritum मा war/waren सँग आउँछ (Der Tisch ist reserviert / Das Museum war geschlossen)।',
        'अहिलेको अवस्था "ist geöffnet" र विगतको काम "ist geöffnet worden" नझुक्किनुहोस् — अनि नतिजा देखिने भर्बमा मात्र Zustandspassiv बन्छ (Das Auto ist repariert)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Process (werden) or finished state (sein)?', ne: 'प्रक्रिया (werden) कि अवस्था (sein) छान्नुहोस्' },
        instruction: { en: 'Decide whether each sentence describes an active process or an already-finished result.', ne: 'वाक्यले भइरहेको काम देखाउँछ कि भइसकेको अवस्था, हेरेर मिल्ने विकल्प छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Komm rein! Das Essen',
          options: ['wird', 'ist'],
          circled: 'ist',
          after: 'schon fertig gekocht.',
        },
        slashItems: [
          { id: '073-s1', before: 'Bitte nicht stören — die Wohnung', options: ['wird', 'ist'], correct: 'wird', after: 'gerade von der Firma geputzt.' },
          { id: '073-s2', before: 'Wir können nicht rein; die Tür', options: ['wird', 'ist'], correct: 'ist', after: 'leider abgeschlossen.' },
          { id: '073-s3', before: 'Jeden Morgen um 7 Uhr', options: ['wird', 'ist'], correct: 'wird', after: 'die Bäckerei vom Bäcker geöffnet.' },
          { id: '073-s4', before: 'Als wir um 21 Uhr ankamen,', options: ['wurde', 'war'], correct: 'war', after: 'die Küche im Restaurant schon geschlossen.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'State now vs. Past action (worden)', ne: 'अहिलेको अवस्था vs. विगतको काम (worden)' },
        instruction: { en: 'Tap the form that fits the clues (time, doer, or current result).', ne: 'समय, कर्ता वा अहिलेको नतिजाको संकेत हेरेर सही रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Das Bild ist letztes Jahr von einem Künstler',
          options: ['gemalt', 'gemalt worden'],
          circled: 'gemalt worden',
          after: '.',
        },
        slashItems: [
          { id: '073-s5', before: 'Mein Handy ist schon seit einer Stunde komplett', options: ['aufgeladen', 'aufgeladen worden'], correct: 'aufgeladen', after: '!' },
          { id: '073-s6', before: 'Das Fenster ist gestern vom Handwerker', options: ['repariert', 'repariert worden'], correct: 'repariert worden', after: '.' },
          { id: '073-s7', before: 'Das Geschäft ist heute leider den ganzen Tag', options: ['geschlossen', 'geschlossen worden'], correct: 'geschlossen', after: '.' },
          { id: '073-s8', before: 'Der Patient ist sofort vom Notarzt', options: ['untersucht', 'untersucht worden'], correct: 'untersucht worden', after: '.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Describe the finished result in Zustandspassiv', ne: 'सकिएको अवस्थालाई Zustandspassiv मा लेख्नुहोस्' },
        instruction: { en: 'Turn the finished action into a crisp Zustandspassiv sentence (ist/sind or war/waren + Partizip II).', ne: 'काम सकिएपछिको अवस्थालाई ist/sind वा war/waren + Partizip II मा लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Jonas hat die Koffer gepackt. -> Jetzt',
          cue: 'die Koffer / packen (Präsens)',
          answer: 'sind die Koffer gepackt',
          after: '.',
        },
        transformItems: [
          {
            id: '073-t1',
            before: 'Lena hat den Tisch gedeckt. -> Der Tisch',
            cue: 'decken (Präsens)',
            accepted: ['ist gedeckt', 'ist schon gedeckt', 'ist jetzt gedeckt', 'ist fertig gedeckt'],
            displayAnswer: 'ist gedeckt',
            after: '.',
          },
          {
            id: '073-t2',
            before: 'Man hat das Geschäft geschlossen. -> Das Geschäft',
            cue: 'schließen (Präsens)',
            accepted: ['ist geschlossen', 'ist jetzt geschlossen', 'ist schon geschlossen'],
            displayAnswer: 'ist geschlossen',
            after: '.',
          },
          {
            id: '073-t3',
            before: 'Alle Plätze wurden vorher gebucht. -> Gestern',
            cue: 'alle Plätze / ausbuchen (Präteritum)',
            accepted: ['waren alle Plätze ausgebucht', 'waren alle Plaetze ausgebucht'],
            displayAnswer: 'waren alle Plätze ausgebucht',
            after: '.',
          },
          {
            id: '073-t4',
            before: 'Ich habe mein Handy geladen. -> Mein Handy',
            cue: 'aufladen (Präsens)',
            accepted: ['ist aufgeladen', 'ist geladen', 'ist schon aufgeladen', 'ist jetzt aufgeladen'],
            displayAnswer: 'ist aufgeladen',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '073-own',
      cue: {
        en: 'Write one German Zustandspassiv sentence describing the finished state of something (with ist/sind/war/waren + Partizip II).',
        ne: 'कुनै कुराको बनिसकेको अवस्था देखाउने एउटा Zustandspassiv वाक्य (ist/sind/war/waren + Partizip II) लेख्नुहोस्।',
      },
      example: 'Die Wohnung ist frisch renoviert und alle Zimmer sind geputzt.',
      placeholder: {
        en: 'e.g. Das Fenster ist geöffnet. / Der Tisch ist reserviert.',
        ne: 'जस्तै: Das Fenster ist geöffnet. / Der Tisch ist reserviert.',
      },
      checkRule: {
        groups: [
          ['^(?!.*\\bworden\\b).*\\b(?:ist|sind|war|waren)\\b'],
          ['(?:^|[\\s,(])(?:[a-zäöüß]*ge[a-zäöüß]{2,}(?:t|en)|[a-zäöüß]+iert|(?:ver|be|er|ent|zer|emp|vorbe|über|ueber|unter|durch|um)[a-zäöüß]+(?:t|en))(?=$|[\\s.,!?;:)])'],
        ],
        minWords: 4,
        hint: {
          en: 'Pair ist/sind or war/waren with a Partizip II describing a state (e.g. geöffnet, geschlossen, reserviert, repariert, aufgeräumt).',
          ne: 'ist/sind वा war/waren सँग अवस्था जनाउने Partizip II (जस्तै geöffnet, geschlossen, reserviert, repariert) राख्नुहोस्।',
        },
        success: {
          en: 'Crystal-clear state passive! Pure photograph energy.',
          ne: 'एकदम सफा Zustandspassiv! अवस्था ठ्याक्कै आँखाअगाडि देखियो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 074 — Passiv-Ersatzformen (lässt sich, ist zu, -bar, bekommen)
  // =========================================================================
  {
    id: '074',
    number: 74,
    sectionId: 7,
    stage: 3,
    cefr: 'B2',
    deTitle: 'Passiv-Ersatzformen (lässt sich, ist zu, -bar, bekommen)',
    enTitle: "Natural passive shortcuts without using 'werden'",
    neTitle: 'werden बिना नै प्यासिभ जस्तै बोल्ने स्मार्ट तरिका',
    enSubtitle: 'Replace heavy passive sentences with crisp native alternatives: sich lassen, sein + zu, -bar/-lich, and bekommen.',
    neSubtitle: 'सधैँ werden नचलाई lässt sich, ist zu + भर्ब, -bar र bekommen बाट प्राकृतिक जर्मन बोल्नुहोस्।',
    patternPreview: 'Das lässt sich leicht lösen. · Das ist kaum zu glauben. · essbar · Sie bekommt ein Buch geschenkt.',
    sourceRef: 'B-Grammatik §1.5.3, C-Grammatik §1.5.3',
    thumbScene: 'office-desk',
    searchTerms: "074 74 b2 passiv-ersatzformen (lässt sich, ist zu, -bar, bekommen) natural passive shortcuts without using 'werden' werden बिना नै प्यासिभ जस्तै बोल्ने स्मार्ट तरिका replace heavy passive sentences with crisp native alternatives: sich lassen, sein + zu, -bar/-lich, and bekommen. सधैँ werden नचलाई lässt sich, ist zu + भर्ब, -bar र bekommen बाट प्राकृतिक जर्मन बोल्नुहोस्। das lässt sich leicht lösen. · das ist kaum zu glauben. · essbar · sie bekommt ein buch geschenkt. b-grammatik §1.5.3, c-grammatik §1.5.3",
    colorKey: {
      aLabel: {
        en: 'Can be done (lässt sich, -bar/-lich, ist zu)',
        ne: 'सकिन्छ (lässt sich, -bar, ist zu)',
      },
      bLabel: {
        en: 'Must be done (ist zu) & getting done (bekommen)',
        ne: 'गर्नुपर्छ (ist zu) र पाउने (bekommen)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: '"kann ... werden" elegant ersetzen: sich lassen, -bar/-lich & sein + zu',
          en: 'Say "can be done" three sleek ways without ever touching werden',
          ne: '"गर्न सकिन्छ" भन्न तीन स्मार्ट सर्टकट: lässt sich, ist zu र -bar/-lich',
        },
        explain: {
          en: 'Instead of repeating "kann ... werden", native Germans smoothly rotate three shortcuts: sich lassen + Infinitiv, sein + zu + Infinitiv (with leicht/kaum/gut), and adjectives ending in -bar or -lich.',
          ne: 'बारम्बार "kann ... werden" दोहोर्‍याउनुको सट्टा जर्मनहरूले तीनवटा छरितो विकल्प चलाउँछन्: lässt sich + मूल भर्ब, ist + (leicht/kaum) + zu + भर्ब, र -bar/-lich विशेषण।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das Problem ' },
              {
                text: 'lässt sich',
                tone: 'a',
                arrow: { en: '= kann ... werden', ne: '= गर्न सकिन्छ' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ziemlich leicht ' },
              {
                text: 'lösen',
                tone: 'a',
                arrow: { en: 'base verb at end', ne: 'अन्त्यमा मूल भर्ब' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The problem can be solved pretty easily.',
              ne: 'यो समस्या एकदम सजिलै समाधान गर्न सकिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Das ' },
              {
                text: 'ist',
                tone: 'a',
                arrow: { en: 'sein + zu (can)', ne: 'sein + zu (सकिन्छ)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' kaum ' },
              {
                text: 'zu glauben',
                tone: 'a',
              },
              { text: ' — das Wasser hier ist sogar ' },
              {
                text: 'trinkbar',
                tone: 'a',
                arrow: { en: '-bar = drinkable', ne: '-bar = पिउन मिल्ने' },
                align: 'left',
              },
              { text: '!' },
            ],
            gloss: {
              en: 'That is hard to believe — the water here is even drinkable!',
              ne: 'पत्याउनै गाह्रो छ — यहाँको पानी त पिउन पनि मिल्ने रहेछ!',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Four ways to say "The task can be solved" — pick the crisper ones!',
            ne: '"यो काम गर्न सकिन्छ" भन्ने ४ तरिका — B2/C1 मा तलका तीन एकदमै चम्किन्छन्!',
          },
          headers: [
            { label: { en: 'Style', ne: 'शैली' } },
            { label: { en: 'German sentence', ne: 'जर्मन वाक्य' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Standard modal passive' }, { text: 'Die Aufgabe kann leicht gelöst werden.', tone: 'a' }],
            [{ text: 'sich lassen + Infinitiv' }, { text: 'Die Aufgabe lässt sich leicht lösen.', tone: 'a' }],
            [{ text: 'sein + zu + Infinitiv' }, { text: 'Die Aufgabe ist leicht zu lösen.', tone: 'a' }],
            [{ text: 'Adjective on -bar / -lich' }, { text: 'Die Aufgabe ist leicht lösbar.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'B2/C1 exam gold! Instead of repeating "kann ... werden" five times in an essay, mix in "lässt sich + verb" and "-bar" adjectives (essbar, bezahlbar, machbar, erklärbar, verständlich)! Watch plural: "Die Fehler lassen sich vermeiden."',
          ne: 'B2/C1 परीक्षाको लागि सुनौलो टिप! निबन्धमा पाँचैचोटि "kann ... werden" नलेखेर "lässt sich + भर्ब" र -bar/-lich (essbar, machbar, verständlich) मिलाएर लेख्नुहोस्। प्लुरलमा "lassen sich" हुन्छ है!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die klemmende Tür ' },
              { text: 'lässt sich', tone: 'a' },
              { text: ' leider nicht mehr ' },
              { text: 'öffnen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The jammed door unfortunately cannot be opened anymore.',
              ne: 'अड्किएको ढोका अब खुल्दै खुल्दैन।',
            },
          },
          {
            parts: [
              { text: 'Lakshmis Handschrift ' },
              { text: 'ist', tone: 'a' },
              { text: ' super gut ' },
              { text: 'zu lesen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: "Lakshmi's handwriting is super easy to read.",
              ne: 'लक्ष्मीको अक्षर एकदम मज्जाले बुझिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Die Miete für das kleine Zimmer ' },
              { text: 'ist', tone: 'a' },
              { text: ' für Studierende noch ' },
              { text: 'bezahlbar', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The rent for the small room is still affordable for students.',
              ne: 'सानो कोठाको भाडा विद्यार्थीहरूले तिर्न सक्ने खालकै छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Kann man diesen Fleck aus dem weißen Hemd noch rausbekommen?' }],
            gloss: { en: 'Can you still get this stain out of the white shirt?', ne: 'सेतो सर्टको यो दाग अझै जान्छ होला?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Klar, mit ein bisschen Gallseife ' },
              { text: 'lässt', tone: 'a' },
              { text: ' er ' },
              { text: 'sich', tone: 'a' },
              { text: ' locker ' },
              { text: 'entfernen', tone: 'a' },
              { text: '!' },
            ],
            gloss: { en: 'Sure, with a bit of stain soap that can easily be removed!', ne: 'जान्छ नि, अलिकति साबुन लगाए मज्जाले हटाउन सकिन्छ!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Formelles "muss ... werden": sein + zu + Infinitiv',
          en: 'Read and write official rules ("must be done") with sein + zu + Infinitiv',
          ne: 'औपचारिक नियम ("गर्नुपर्छ"): sein + zu + मूल भर्ब',
        },
        explain: {
          en: 'In notices, contracts, and formal German, sein + zu + Infinitiv often means "must be done" (or "must not be done") — and separable verbs tuck -zu- right inside!',
          ne: 'सूचना, करारपत्र र औपचारिक जर्मनमा sein + zu + मूल भर्बले "अनिवार्य गर्नुपर्छ" भन्ने अर्थ दिन्छ — अनि छुटिने भर्बमा बीचमा -zu- (einzuhalten, auszufüllen) पस्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die Hausregeln ' },
              {
                text: 'sind',
                tone: 'b',
                arrow: { en: 'official "must"', ne: 'औपचारिक "पर्छ"' },
                pos: 'top',
                align: 'right',
              },
              { text: ' von allen Mietern ' },
              {
                text: 'einzuhalten',
                tone: 'b',
                arrow: { en: '= must be obeyed', ne: '= पालना गर्नुपर्छ' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The house rules must be observed by all tenants.',
              ne: 'सबै भाडावालहरूले घरका नियमहरू पालना गर्नुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Die Rechnung ' },
              {
                text: 'ist',
                tone: 'b',
                arrow: { en: 'formal obligation', ne: 'अनिवार्य नियम' },
                align: 'right',
              },
              { text: ' innerhalb von 14 Tagen ' },
              {
                text: 'zu bezahlen',
                tone: 'b',
                arrow: { en: '= muss bezahlt werden', ne: '= तिर्नुपर्छ' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The invoice must be paid within 14 days.',
              ne: 'बिल १४ दिनभित्र तिर्नुपर्छ।',
            },
          },
        ],
        scene: 'bank-post-desk',
        sceneTone: 'b',
        memo: {
          en: 'How do you know if "sein + zu" means CAN or MUST? Context clues! Words like leicht, schwer, gut, kaum signal CAN ("ist leicht zu lesen"); deadlines, rules, and official signs signal MUST ("ist bis Freitag abzugeben")!',
          ne: '"sein + zu" ले "सकिन्छ" भन्यो कि "पर्छ" कसरी चिन्ने? सन्दर्भ हेर्नुहोस्! leicht, schwer, gut, kaum सँग "सकिन्छ" ("ist leicht zu lesen"); तर नियम, समयसीमा र सूचनामा "पर्छ" ("ist bis Freitag abzugeben")!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Das Anmeldeformular ' },
              { text: 'ist', tone: 'b' },
              { text: ' vollständig ' },
              { text: 'auszufüllen', tone: 'b' },
              { text: ' und ' },
              { text: 'zu unterschreiben', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The registration form must be filled out completely and signed.',
              ne: 'दर्ता फारम पूरा भरेर हस्ताक्षर गर्नुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Im Lesesaal der Bibliothek ' },
              { text: 'ist', tone: 'b' },
              { text: ' absolute Ruhe ' },
              { text: 'zu bewahren', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Absolute quiet must be kept in the library reading room.',
              ne: 'लाइब्रेरीको पढ्ने कोठामा पूर्ण शान्ति कायम राख्नुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Die Bücher ' },
              { text: 'sind', tone: 'b' },
              { text: ' spätestens am Montag ' },
              { text: 'zurückzugeben', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The books must be returned on Monday at the latest.',
              ne: 'किताबहरू ढिलोमा सोमबारसम्म फिर्ता गरिसक्नुपर्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was bedeutet dieser Satz in meinem Mietvertrag: "Die Kaution ist vor Einzug zu überweisen"?' }],
            gloss: { en: 'What does this sentence in my lease mean: "The deposit is to be transferred before move-in"?', ne: 'मेरो घरभाडा करारमा लेखेको यो वाक्यको अर्थ के हो: "Die Kaution ist vor Einzug zu überweisen"?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ganz einfach: Die Kaution ' },
              { text: 'muss', tone: 'b' },
              { text: ' vor dem Einzug überwiesen werden — "' },
              { text: 'ist zu', tone: 'b' },
              { text: '" klingt nur offizieller!' },
            ],
            gloss: { en: 'Super simple: the deposit must be transferred before move-in — "ist zu" just sounds more official!', ne: 'सजिलो छ: सर्नुअघि नै धरौटी पठाइसक्नुपर्छ — "ist zu" अलिकति औपचारिक शैली मात्र हो!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Alltags-Dativpassiv: bekommen / kriegen + Partizip II',
          en: 'Focus on the person RECEIVING an action with bekommen + Partizip II',
          ne: 'कुनै कामको फाइदा पाउने मान्छेमा जोड: bekommen / kriegen + Partizip II',
        },
        explain: {
          en: 'When someone receives a gift, service, or payment (a Dativ person in active!), native speakers love turning that person into the subject with bekommen (or spoken kriegen) + Partizip II.',
          ne: 'एक्टिभमा Dativ भएको मान्छेले उपहार, सेवा वा सहयोग पाउँदा जर्मनमा त्यो मान्छेलाई सब्जेक्ट बनाएर bekommen (बोलचालमा kriegen) + Partizip II राख्नु एकदम प्राकृतिक सुनिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'bekomme',
                tone: 'b',
                arrow: { en: 'receiver = subject!', ne: 'पाउने मान्छे = सब्जेक्ट!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' den neuen Laptop von der Firma ' },
              {
                text: 'bezahlt',
                tone: 'b',
                arrow: { en: 'Partizip II at end', ne: 'अन्त्यमा Partizip II' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I get the new laptop paid for by the company.',
              ne: 'मलाई कम्पनीले नयाँ ल्यापटपको पैसा तिरिदिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Hannah ' },
              {
                text: 'bekam',
                tone: 'b',
                arrow: { en: 'past: bekam', ne: 'विगत: bekam' },
                align: 'right',
              },
              { text: ' zum Geburtstag ein Fahrrad ' },
              {
                text: 'geschenkt',
                tone: 'b',
                arrow: { en: 'gifted to her', ne: 'उपहार पाइन्' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Hannah got gifted a bicycle for her birthday.',
              ne: 'हानाले जन्मदिनमा साइकल उपहार पाइन्।',
            },
          },
        ],
        scene: 'celebration-gift',
        sceneTone: 'b',
        memo: {
          en: 'Compare: Active "Sie schenken ihr Blumen" -> Standard passive "Ihr werden Blumen geschenkt" -> Natural spoken German "Sie bekommt Blumen geschenkt"! In casual speech, kriegen works the same way ("Ich kriege das Geld überwiesen").',
          ne: 'तुलना गर्नुहोस्: "Ihr werden Blumen geschenkt" भन्दा बोलचालमा "Sie bekommt Blumen geschenkt" हजार गुणा स्वाभाविक सुनिन्छ! अनौपचारिक बोलीमा kriegen पनि चल्छ ("Ich kriege das Geld überwiesen")।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Jonas ' },
              { text: 'bekommt', tone: 'b' },
              { text: ' morgen endlich die neue Waschmaschine ' },
              { text: 'geliefert', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas is finally getting the new washing machine delivered tomorrow.',
              ne: 'जोनसले भोलि बल्ल नयाँ वासिङ मेसिन डेलिभरी पाउँदै छ।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              { text: 'haben', tone: 'b' },
              { text: ' die Grammatik sehr klar ' },
              { text: 'erklärt bekommen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'We had the grammar explained to us very clearly.',
              ne: 'हामीलाई व्याकरण एकदम प्रस्टसँग बुझाइयो।',
            },
          },
          {
            parts: [
              { text: 'Mia ' },
              { text: 'kriegt', tone: 'b' },
              { text: ' nächste Woche ihr kaputtes Display kostenlos ' },
              { text: 'ersetzt', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Mia is getting her broken screen replaced for free next week.',
              ne: 'मियाले अर्को हप्ता आफ्नो फुटेको स्क्रिन सित्तैमा फेर्न पाउँछिन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Tolles Buch! Hast du dir das selbst gekauft?' }],
            gloss: { en: 'Great book! Did you buy that for yourself?', ne: 'गज्जबको किताब रहेछ! आफैँ किनेको हो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein, ich habe es von Lakshmi zum Abschied ' },
              { text: 'geschenkt bekommen', tone: 'b' },
              { text: '!' },
            ],
            gloss: { en: 'No, I got it gifted from Lakshmi as a farewell present!', ne: 'अहँ, मलाई लक्ष्मीले बिदाइ उपहार दिएकी हुन्!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Replace "kann ... werden" smoothly with sich lassen + Infinitiv, sein + leicht/kaum + zu + Infinitiv, or -bar/-lich adjectives (Das Problem lässt sich lösen / ist lösbar).',
        'Use formal sein + zu + Infinitiv for official rules and "muss ... werden" obligations, tucking -zu- inside separable verbs (Die Regeln sind einzuhalten).',
        'Put a Dativ receiver in the spotlight with spoken bekommen/kriegen + Partizip II (Ich bekomme den Laptop von der Firma bezahlt).',
      ],
      ne: [
        '"kann ... werden" को सट्टा स्मार्ट तरिकाले sich lassen + भर्ब, ist + leicht/kaum + zu वा -bar/-lich चलाउनुहोस् (Das Problem lässt sich lösen / ist lösbar)।',
        'औपचारिक नियम र "muss ... werden" अनिवार्यतामा sein + zu + भर्ब चलाउनुहोस् र छुटिने भर्बमा बीचमा -zu- राख्नुहोस् (Die Regeln sind einzuhalten)।',
        'सेवा वा उपहार पाउने मान्छेलाई अगाडि ल्याउन bekommen/kriegen + Partizip II प्रयोग गर्नुहोस् (Ich bekomme den Laptop von der Firma bezahlt)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the natural passive shortcut', ne: 'मिल्ने प्यासिभ सर्टकट छान्नुहोस्' },
        instruction: { en: 'Tap the form that replaces the passive cleanly and grammatically.', ne: 'प्यासिभको सट्टा मिल्ने शुद्ध विकल्प छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Diese App',
          options: ['lässt sich', 'lässt'],
          circled: 'lässt sich',
          after: 'kinderleicht bedienen.',
        },
        slashItems: [
          { id: '074-s1', before: 'Solche Missverständnisse', options: ['lässt sich', 'lassen sich'], correct: 'lassen sich', after: 'leicht vermeiden.' },
          { id: '074-s2', before: 'Das Formular ist bis Freitag', options: ['auszufüllen', 'zu ausfüllen'], correct: 'auszufüllen', after: '.' },
          { id: '074-s3', before: 'Die kleine Schrift war kaum', options: ['lesen', 'zu lesen'], correct: 'zu lesen', after: '.' },
          { id: '074-s4', before: 'Lakshmi bekommt die Fahrtkosten von der Firma', options: ['erstatten', 'erstattet'], correct: 'erstattet', after: '.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Rewrite "kann ... werden" with sich lassen or -bar', ne: '"kann ... werden" लाई sich lassen वा -bar मा बदल्नुहोस्' },
        instruction: { en: 'Convert each heavy modal passive sentence into the sleek shortcut asked for in the cue.', ne: 'संकेतअनुसार लामो प्यासिभलाई छरितो सर्टकटमा बदल्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Das Problem kann leicht gelöst werden. -> Das Problem',
          cue: 'sich lassen',
          answer: 'lässt sich leicht lösen',
          after: '.',
        },
        transformItems: [
          {
            id: '074-t1',
            before: 'Die Tür kann nicht geöffnet werden. -> Die Tür',
            cue: 'sich lassen',
            accepted: ['lässt sich nicht öffnen', 'laesst sich nicht oeffnen', 'laesst sich nicht öffnen', 'lässt sich nicht oeffnen'],
            displayAnswer: 'lässt sich nicht öffnen',
            after: '.',
          },
          {
            id: '074-t2',
            before: 'Der Plan kann gut umgesetzt werden. -> Der Plan',
            cue: 'sich lassen',
            accepted: ['lässt sich gut umsetzen', 'laesst sich gut umsetzen'],
            displayAnswer: 'lässt sich gut umsetzen',
            after: '.',
          },
          {
            id: '074-t3',
            before: 'Das Wasser kann getrunken werden. -> Das Wasser',
            cue: 'sein + -bar',
            accepted: ['ist trinkbar'],
            displayAnswer: 'ist trinkbar',
            after: '.',
          },
          {
            id: '074-t4',
            before: 'Der Text kann kaum gelesen werden. -> Der Text',
            cue: 'sein + zu',
            accepted: ['ist kaum zu lesen'],
            displayAnswer: 'ist kaum zu lesen',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Switch to formal sein + zu or spoken bekommen', ne: 'औपचारिक sein + zu वा बोलचालको bekommen बनाउनुहोस्' },
        instruction: { en: 'Rewrite each cue cleanly using sein + zu + Infinitiv (rules) or bekommen + Partizip II (receiving).', ne: 'नियममा sein + zu र पाउने अर्थमा bekommen + Partizip II प्रयोग गरी बदल्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Die Regeln müssen eingehalten werden. -> Die Regeln',
          cue: 'sein + zu',
          answer: 'sind einzuhalten',
          after: '.',
        },
        transformItems: [
          {
            id: '074-t5',
            before: 'Die Rechnung muss sofort bezahlt werden. -> Die Rechnung',
            cue: 'sein + zu',
            accepted: ['ist sofort zu bezahlen'],
            displayAnswer: 'ist sofort zu bezahlen',
            after: '.',
          },
          {
            id: '074-t6',
            before: 'Der Ausweis muss am Eingang vorgezeigt werden. -> Der Ausweis',
            cue: 'sein + zu',
            accepted: ['ist am Eingang vorzuzeigen', 'ist an dem Eingang vorzuzeigen', 'ist vorzuzeigen'],
            displayAnswer: 'ist am Eingang vorzuzeigen',
            after: '.',
          },
          {
            id: '074-t7',
            before: 'Man schenkte ihr Blumen. -> Sie',
            cue: 'bekommen (Präteritum)',
            accepted: ['bekam Blumen geschenkt'],
            displayAnswer: 'bekam Blumen geschenkt',
            after: '.',
          },
          {
            id: '074-t8',
            before: 'Die Werkstatt repariert mir das Rad. -> Ich',
            cue: 'bekommen (Präsens)',
            accepted: ['bekomme das Rad repariert', 'bekomme mein Rad repariert', 'bekomme das Rad von der Werkstatt repariert', 'bekomme mein Rad von der Werkstatt repariert'],
            displayAnswer: 'bekomme das Rad repariert',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '074-own',
      cue: {
        en: 'Write one German sentence using a passive shortcut: lässt sich + verb, ist ... zu + verb, a -bar adjective, or bekommen + Partizip II.',
        ne: 'lässt sich + भर्ब, ist ... zu + भर्ब, -bar विशेषण वा bekommen + Partizip II प्रयोग गरेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Mit etwas Übung lässt sich deutsche Grammatik wirklich gut verstehen.',
      placeholder: {
        en: 'e.g. Das lässt sich leicht ... / Ich bekomme ...',
        ne: 'जस्तै: Das lässt sich leicht ... / Ich bekomme ...',
      },
      checkRule: {
        groups: [
          ['(?:\\b(?:lässt|laesst|lassen|ließ|liess|ließen|liessen)\\s+(?:sich|[a-zäöüß]+\\s+sich)\\b.*(?:[a-zäöüß]{2,}(?:en|eln|ern)|sein|tun)(?=$|[.,!?;:]|\\s)|\\bsich\\b.*[a-zäöüß]{2,}(?:en|eln|ern)\\s+(?:lässt|laesst|lassen|ließ|liess|ließen|liessen)\\b|\\b(?:ist|sind|war|waren)\\b.*(?:^|\\s)(?:zu\\s+(?!meinen\\b|deinen\\b|seinen\\b|ihren\\b|unseren\\b|euren\\b|den\\b|allen\\b|vielen\\b)[a-zäöüß]{2,}(?:en|eln|ern)|[a-zäöüß]{2,}zu[a-zäöüß]{2,}(?:en|eln|ern)|(?!wunderbar|dankbar|nachbar|furchtbar|kostbar|fruchtbar|offenbar)[a-zäöüß]{2,}bar(?:e|er|es|en)?|(?:un)?(?:verständlich|verstaendlich|erklärlich|erklaerlich|leserlich|erhältlich|erhaeltlich|verkäuflich|verkaeuflich|zugänglich|zugaenglich|zerbrechlich|beweglich|vergesslich|entbehrlich|erträglich|ertraeglich)(?:e|er|es|en)?)(?=$|[\\s.,!?;:])|\\b(?:bekomme|bekommst|bekommt|bekommen|bekam|bekamst|bekamen|kriege|kriegst|kriegt|kriegen|kriegte|kriegten)\\b.*(?:^|[\\s,(])(?:[a-zäöüß]*ge[a-zäöüß]{2,}(?:t|en)|[a-zäöüß]*getan|[a-zäöüß]+iert|(?:ver|be|er|ent|zer|emp|über|ueber|unter|durch|um)[a-zäöüß]+(?:t|en))(?=$|[\\s.,!?;:])|(?:^|[\\s,(])(?:[a-zäöüß]*ge[a-zäöüß]{2,}(?:t|en)|[a-zäöüß]*getan|[a-zäöüß]+iert|(?:ver|be|er|ent|zer|emp|über|ueber|unter|durch|um)[a-zäöüß]+(?:t|en))\\s+(?:bekommen|gekriegt)\\b)'],
          ['\\b(?:das|der|die|ein|eine|ich|du|er|sie|es|wir|ihr|mein|meine|sein|seine|ihre|unser|unsere|diese|dieser|dieses|mit|hier|alle|viele|man|heute|morgen|leicht|gut|kaum|nicht|sofort)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Use lässt/lassen sich + verb, ist/sind + ... zu + verb, an adjective ending in -bar, or bekommen + Partizip II.',
          ne: 'lässt/lassen sich + भर्ब, ist/sind + ... zu + भर्ब, -bar विशेषण वा bekommen + Partizip II समावेश गर्नुहोस्।',
        },
        success: {
          en: 'Sleek B2/C1 phrasing! Sounds effortlessly native.',
          ne: 'एकदम स्मार्ट B2/C1 शैली! ठ्याक्कै स्थानीय जर्मनले बोलेजस्तै सुनियो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 075 — Konjunktiv II der Vergangenheit (hätte / wäre + Partizip II)
  // =========================================================================
  {
    id: '075',
    number: 75,
    sectionId: 7,
    stage: 3,
    cefr: 'B2',
    deTitle: 'Konjunktiv II der Vergangenheit (hätte / wäre + Partizip II)',
    enTitle: "Past regrets, missed chances & 'if only I had...'",
    neTitle: "विगतको पछुतो र 'गरेको भए हुन्थ्यो' (hätte / wäre + Partizip II)",
    enSubtitle: "Talk about what could/should have happened in the past — and drop 'wenn' for dramatic punch.",
    neSubtitle: "बितिसकेको कुरामा पछुतो वा 'अलि छिटो हिँडेको भए...' भन्न hätte/wäre + Partizip II प्रयोग गर्नुहोस्।",
    patternPreview: 'Wenn ich früher losgegangen wäre, hätte ich den Zug erreicht. · Hätte ich das gewusst!',
    sourceRef: 'B-Grammatik §1.6.2, C-Grammatik §1.6.2',
    thumbScene: 'apology-spill',
    searchTerms: "075 75 b2 konjunktiv ii der vergangenheit (hätte / wäre + partizip ii) past regrets, missed chances & 'if only i had...' विगतको पछुतो र 'गरेको भए हुन्थ्यो' (hätte / wäre + partizip ii) talk about what could/should have happened in the past — and drop 'wenn' for dramatic punch. बितिसकेको कुरामा पछुतो वा 'अलि छिटो हिँडेको भए...' भन्न hätte/wäre + partizip ii प्रयोग गर्नुहोस्। wenn ich früher losgegangen wäre, hätte ich den zug erreicht. · hätte ich das gewusst! b-grammatik §1.6.2, c-grammatik §1.6.2",
    colorKey: {
      aLabel: {
        en: 'Past unreal (hätte / wäre + Partizip II)',
        ne: 'विगतको कल्पना (hätte / wäre + Partizip II)',
      },
      bLabel: {
        en: 'Past modal regrets (hätte ... sollen/können) & no-wenn flip',
        ne: 'पछुतो (hätte ... sollen) र wenn हटाउने',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Perfekt -> Vergangenheit im Konjunktiv II: hätte / wäre + Partizip II',
          en: 'Build past "would have" straight from Perfekt: swap habe -> hätte, bin -> wäre',
          ne: 'Perfekt बाटै बन्छ विगतको कल्पना: habe -> hätte, bin -> wäre + Partizip II',
        },
        explain: {
          en: 'To talk about an unreal past ("if I had ..., I would have ..."), simply take your normal Perfekt sentence and swap habe/bin into hätte/wäre — keeping the exact same haben/sein choice.',
          ne: 'विगतमा "यस्तो गरेको भए उस्तो हुन्थ्यो" भन्न सामान्य Perfekt को habe/bin लाई hätte/wäre बनाइदिनुहोस् — Partizip II अन्त्यमै रहन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wenn ich früher ' },
              {
                text: 'losgegangen wäre',
                tone: 'a',
                arrow: { en: 'bin -> wäre', ne: 'bin -> wäre रूप' },
                pos: 'top',
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'hätte',
                tone: 'a',
                arrow: { en: 'would have', ne: 'हुन्थ्यो (hätte)' },
                align: 'right',
              },
              { text: ' ich den Zug noch ' },
              {
                text: 'erreicht',
                tone: 'a',
                arrow: { en: 'Partizip II at end', ne: 'अन्त्यमा Partizip II' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'If I had left earlier, I would still have caught the train.',
              ne: 'म अलि छिटो निस्केको भए ट्रेन भेट्टाउँथेँ।',
            },
          },
          {
            parts: [
              { text: 'Wenn es gestern nicht ' },
              {
                text: 'geregnet hätte',
                tone: 'a',
                arrow: { en: 'had not rained', ne: 'पानी नपरेको भए' },
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'wären',
                tone: 'a',
                arrow: { en: 'movement -> wären', ne: 'जान-आउन -> wären' },
                pos: 'top',
                align: 'left',
              },
              { text: ' wir an den See ' },
              {
                text: 'gefahren',
                tone: 'a',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'If it had not rained yesterday, we would have gone to the lake.',
              ne: 'हिजो पानी नपरेको भए हामी तालतिर जान्थ्यौँ।',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Perfekt -> Past Konjunktiv II: zero new participles to memorize!',
            ne: 'Perfekt -> विगतको Konjunktiv II: कुनै नयाँ Partizip रट्नुपर्दैन!',
          },
          headers: [
            { label: { en: 'Real past (Perfekt)', ne: 'साँच्चै भएको (Perfekt)' } },
            { label: { en: 'Unreal past (Konjunktiv II)', ne: 'कल्पनाको विगत (Konjunktiv II)' }, tone: 'a' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'Ich habe es gemacht.' }, { text: 'Ich hätte es gemacht.', tone: 'a' }, { text: 'I would have done it.' }],
            [{ text: 'Du hast angerufen.' }, { text: 'Du hättest angerufen.', tone: 'a' }, { text: 'You would have called.' }],
            [{ text: 'Wir sind gekommen.' }, { text: 'Wir wären gekommen.', tone: 'a' }, { text: 'We would have come.' }],
            [{ text: 'Es ist passiert.' }, { text: 'Es wäre passiert.', tone: 'a' }, { text: 'It would have happened.' }],
          ],
        },
        memo: {
          en: 'Never use "würde" in the past! Say "Ich hätte dir geholfen" and "Ich wäre gekommen", NEVER "Ich würde dir geholfen haben" or "Ich würde gekommen sein".',
          ne: 'विगतको Konjunktiv II मा कहिल्यै würde नचलाउनुहोस्! सीधा "Ich hätte dir geholfen" र "Ich wäre gekommen" भन्नुहोस्, "Ich würde geholfen haben" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ohne deine Hilfe ' },
              { text: 'hätte', tone: 'a' },
              { text: ' ich den Umzug nie allein ' },
              { text: 'geschafft', tone: 'a' },
              { text: '!' },
            ],
            gloss: {
              en: 'Without your help I would never have managed the move alone!',
              ne: 'तिम्रो सहयोगबिना मैले एक्लै कोठा सार्न कहिल्यै सक्दैनथेँ!',
            },
          },
          {
            parts: [
              { text: 'Lakshmi ' },
              { text: 'wäre', tone: 'a' },
              { text: ' gern länger auf dem Fest ' },
              { text: 'geblieben', tone: 'a' },
              { text: ', aber ihr letzter Zug fuhr um elf.' },
            ],
            gloss: {
              en: 'Lakshmi would have liked to stay longer at the party, but her last train left at eleven.',
              ne: 'लक्ष्मी पार्टीमा अझै बेर बस्न चाहन्थिन्, तर उनको अन्तिम ट्रेन ११ बजे थियो।',
            },
          },
          {
            parts: [
              { text: 'Fast ' },
              { text: 'hätte', tone: 'a' },
              { text: ' Jonas seinen Reisepass zu Hause ' },
              { text: 'vergessen', tone: 'a' },
              { text: '!' },
            ],
            gloss: {
              en: 'Jonas almost forgot (lit. would almost have forgotten) his passport at home!',
              ne: 'जोनसले झन्डै आफ्नो पासपोर्ट घरमै बिर्सेको थियो!',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Schade, dass du gestern nicht beim Konzert warst!' }],
            gloss: { en: 'Too bad you were not at the concert yesterday!', ne: 'हिजो तिमी कन्सर्टमा नआएकोमा साह्रै खल्लो लाग्यो!' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich ' },
              { text: 'wäre', tone: 'a' },
              { text: ' so gern ' },
              { text: 'mitgekommen', tone: 'a' },
              { text: ', aber ich hatte leider Fieber!' },
            ],
            gloss: { en: 'I would have loved to come along, but sadly I had a fever!', ne: 'म त एकदम आउन चाहन्थेँ नि, तर मलाई ज्वरो आयो!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Vorwürfe & verpasste Chancen: hätte + Infinitiv + sollen / können',
          en: 'Express "should have" & "could have" with hätte + verb + modal at the end',
          ne: 'पछुतो र सल्लाह: hätte + मूल भर्ब + sollen / können / müssen',
        },
        explain: {
          en: 'To say "should have", "could have", or "would have had to", ALWAYS use hätte (never wäre!) in Slot 2 and pair two plain verbs at the end: [main verb] + [modal].',
          ne: '"गर्नुपर्थ्यो" वा "गर्न सकिन्थ्यो" भन्न ठाउँ २ मा सधैँ hätte (wäre कहिल्यै होइन!) र अन्त्यमा दुईवटा मूल भर्ब [मुख्य भर्ब + Modal] राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Du ' },
              {
                text: 'hättest',
                tone: 'b',
                arrow: { en: 'ALWAYS hätte!', ne: 'सधैँ hätte!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' mich doch kurz ' },
              {
                text: 'anrufen sollen',
                tone: 'b',
                arrow: { en: '2 base verbs!', ne: 'दुई मूल भर्ब!' },
                align: 'left',
              },
              { text: '!' },
            ],
            gloss: {
              en: 'You really should have given me a quick call!',
              ne: 'तिमीले मलाई एकचोटि फोन गरेको भए हुन्थ्यो नि!',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              {
                text: 'hätten',
                tone: 'b',
                arrow: { en: 'modals always hätte', ne: 'Modal मा hätte नै' },
                pos: 'top',
                align: 'right',
              },
              { text: ' das Spiel eigentlich ' },
              {
                text: 'gewinnen können',
                tone: 'b',
                arrow: { en: 'could have won', ne: 'जित्न सक्थ्यौँ' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We actually could have won the game.',
              ne: 'हामीले खासमा त्यो खेल जित्न सक्थ्यौँ।',
            },
          },
        ],
        scene: 'apology-spill',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Past modal regrets: Slot 2 = hätte, End = [Main verb] + [Modal]',
            ne: 'विगतको पछुतो ढाँचा: ठाउँ २ = hätte, अन्त्य = [मुख्य भर्ब] + [Modal]',
          },
          headers: [
            { label: { en: 'Slot 1 + hätte', ne: 'ठाउँ १ + hätte' }, tone: 'b' },
            { label: { en: 'Middle', ne: 'बीचको भाग' } },
            { label: { en: 'Double Infinitiv (End)', ne: 'दुई मूल भर्ब (अन्त्य)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Du hättest', tone: 'b' }, { text: 'mich früher' }, { text: 'fragen sollen!', tone: 'b' }],
            [{ text: 'Wir hätten', tone: 'b' }, { text: 'das leicht' }, { text: 'schaffen können.', tone: 'b' }],
            [{ text: 'Ich hätte', tone: 'b' }, { text: 'um sieben' }, { text: 'losfahren müssen.', tone: 'b' }],
            [{ text: 'Er hätte', tone: 'b' }, { text: 'das nicht' }, { text: 'sagen dürfen.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali says "तिमीले मलाई फोन गरेको भए हुन्थ्यो नि!" — German puts that exact sting of regret into "Du hättest mich doch anrufen sollen!". Even with movement verbs like gehen/fahren, modals ALWAYS take hätte ("Ich hätte früher losfahren müssen", NEVER "wäre losfahren müssen")!',
          ne: 'नेपालीको "तिमीले मलाई फोन गरेको भए हुन्थ्यो नि!" ठ्याक्कै "Du hättest mich doch anrufen sollen!" हो। अनि gehen/fahren जस्ता भर्ब भए पनि Modal सँग सधैँ hätte नै लाग्छ ("Ich hätte früher losfahren müssen", "wäre losfahren müssen" कहिल्यै नभन्नुहोस्)!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ich ' },
              { text: 'hätte', tone: 'b' },
              { text: ' gestern Abend früher ins Bett ' },
              { text: 'gehen sollen', tone: 'b' },
              { text: ' — ich bin total müde.' },
            ],
            gloss: {
              en: 'I should have gone to bed earlier last night — I am totally tired.',
              ne: 'हिजो राति म अलि चाँडै सुत्नुपर्थ्यो — आज एकदम निद्रा लागेको छ।',
            },
          },
          {
            parts: [
              { text: 'Lena ' },
              { text: 'hätte', tone: 'b' },
              { text: ' fast die ganze Präsentation neu ' },
              { text: 'machen müssen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lena almost would have had to redo the entire presentation.',
              ne: 'लेनाले झन्डै पूरै प्रेजेन्टेसन फेरि नयाँ बनाउनुपरेको थियो।',
            },
          },
          {
            parts: [
              { text: 'Das ' },
              { text: 'hätte', tone: 'b' },
              { text: ' wirklich jedem ' },
              { text: 'passieren können', tone: 'b' },
              { text: ' — mach dir keine Vorwürfe!' },
            ],
            gloss: {
              en: 'That really could have happened to anyone — do not beat yourself up!',
              ne: 'यस्तो त जोकसैलाई हुन सक्थ्यो — धेरै चिन्ता नगर न!',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Oh nein, mein Akku ist komplett leer und ich habe mein Ladekabel vergessen!' }],
            gloss: { en: 'Oh no, my battery is completely dead and I forgot my charging cable!', ne: 'ए बर्बाद, मेरो ब्याट्री पूरै सकियो अनि चार्जर केबल पनि बिर्सेँ!' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Du ' },
              { text: 'hättest', tone: 'b' },
              { text: ' ihn gestern Abend ' },
              { text: 'aufladen sollen', tone: 'b' },
              { text: '! Aber kein Problem, nimm mein Kabel!' },
            ],
            gloss: { en: 'You should have charged it last night! No problem though, take my cable!', ne: 'तिमीले हिजो बेलुका नै चार्ज गर्नुपर्थ्यो नि! तर केही छैन, मेरो केबल चलाऊ!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Ohne "wenn": Hätte ich doch ...! / Wäre er früher gekommen, ...',
          en: 'Drop "wenn" for punchy wishes & conditions (verb jumps to Slot 1!)',
          ne: '"wenn" हटाएर दमदार पछुतो र सर्त: Hätte / Wäre सिधै ठाउँ १ मा!',
        },
        explain: {
          en: 'Just like English "Had I known...", German lets you drop "wenn" and start right with Hätte or Wäre — adding doch, nur, or bloß turns it into a heartfelt past wish!',
          ne: '"wenn" हटाएर सीधा Hätte वा Wäre बाट वाक्य सुरु गर्दा कुरा झन् दमदार सुनिन्छ — अनि doch, nur वा bloß थपेपछि मनैदेखिको पछुतो ("अलि अगाडि थाहा पाएको भए हुन्थ्यो!") बन्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Hätte',
                tone: 'b',
                arrow: { en: 'no wenn (Slot 1)', ne: 'wenn हट्यो (ठाउँ १)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ich ' },
              {
                text: 'doch',
                tone: 'b',
                arrow: { en: 'adds regret punch', ne: 'पछुतोको भाव' },
                align: 'right',
              },
              { text: ' einen Regenschirm ' },
              {
                text: 'mitgenommen',
                tone: 'a',
                arrow: { en: 'Partizip II at end', ne: 'अन्त्यमा Partizip II' },
                pos: 'top',
                align: 'left',
              },
              { text: '!' },
            ],
            gloss: {
              en: 'If only I had brought an umbrella along!',
              ne: 'मैले छाता बोकेर आएको भए कस्तो हुन्थ्यो!',
            },
          },
          {
            parts: [
              {
                text: 'Wäre',
                tone: 'b',
                arrow: { en: 'if he had come', ne: 'ऊ आएको भए' },
                pos: 'top',
                align: 'right',
              },
              { text: ' er fünf Minuten früher ' },
              {
                text: 'gekommen',
                tone: 'a',
              },
              { text: ', ' },
              {
                text: 'hätten',
                tone: 'a',
                arrow: { en: 'Verb-Comma-Verb!', ne: 'कमापछि भर्ब!' },
                align: 'left',
              },
              { text: ' wir ihn noch ' },
              {
                text: 'getroffen',
                tone: 'a',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Had he come five minutes earlier, we would still have met him.',
              ne: 'ऊ पाँच मिनेट छिटो आएको भए हामीले उसलाई भेट्थ्यौँ।',
            },
          },
        ],
        scene: 'weather-elements',
        sceneTone: 'b',
        memo: {
          en: 'Notice the magic: "Wenn ich das gewusst hätte!" becomes sleek "Hätte ich das bloß gewusst!" — just delete wenn and slide hätte/wäre straight to Position 1! Keep an exclamation mark for wishes.',
          ne: 'कति सजिलो छ हेर्नुहोस्: "Wenn ich das gewusst hätte!" बाट wenn हटाएर hätte लाई ठाउँ १ मा सार्नुहोस् -> "Hätte ich das bloß gewusst!" (अन्त्यमा ! राख्न नबिर्सनुहोस्)।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Hätte', tone: 'b' },
              { text: ' ich das ' },
              { text: 'nur', tone: 'b' },
              { text: ' vorher ' },
              { text: 'gewusst', tone: 'a' },
              { text: '!' },
            ],
            gloss: {
              en: 'If only I had known that beforehand!',
              ne: 'मैले त्यो कुरा पहिले नै थाहा पाएको भए नि!',
            },
          },
          {
            parts: [
              { text: 'Wäre', tone: 'b' },
              { text: ' ich heute Morgen ' },
              { text: 'bloß', tone: 'b' },
              { text: ' früher ' },
              { text: 'aufgestanden', tone: 'a' },
              { text: '!' },
            ],
            gloss: {
              en: 'If only I had gotten up earlier this morning!',
              ne: 'आज बिहान म अलि चाँडै उठेको भए कस्तो हुन्थ्यो!',
            },
          },
          {
            parts: [
              { text: 'Hätte', tone: 'b' },
              { text: ' Tobias mehr ' },
              { text: 'geübt', tone: 'a' },
              { text: ', ' },
              { text: 'hätte', tone: 'a' },
              { text: ' er die praktische Prüfung beim ersten Mal ' },
              { text: 'bestanden', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Had Tobias practiced more, he would have passed the practical exam on the first try.',
              ne: 'टोबियासले अलि धेरै अभ्यास गरेको भए पहिलोचोटिमै प्र्याक्टिकल एक्जाम पास गर्थ्यो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Bist du auf dem Heimweg komplett nass geworden?' }],
            gloss: { en: 'Did you get completely soaked on the way home?', ne: 'घर आउँदा बाटोमा पूरै भिज्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Total! ' },
              { text: 'Wäre', tone: 'b' },
              { text: ' ich ' },
              { text: 'doch', tone: 'b' },
              { text: ' einfach zehn Minuten länger im Café ' },
              { text: 'geblieben', tone: 'a' },
              { text: '!' },
            ],
            gloss: { en: 'Totally! If only I had just stayed ten minutes longer in the café!', ne: 'निथ्रुक्कै भिजेँ! क्याफेमा दस मिनेट अझै बसेको भए हुन्थ्यो!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Build past Konjunktiv II straight from Perfekt by swapping habe -> hätte and bin -> wäre + Partizip II — never use würde in the past (Wenn ich früher losgegangen wäre, hätte ich den Zug erreicht).',
        'Express past regrets with modals using ALWAYS hätte + [main verb] + [modal] as two plain verbs at the end (Du hättest mich anrufen sollen).',
        'Drop "wenn" and jump Hätte/Wäre to Slot 1 for punchy conditions and wishes with doch/nur/bloß (Hätte ich doch einen Regenschirm mitgenommen!).',
      ],
      ne: [
        'Perfekt को habe -> hätte र bin -> wäre + Partizip II बनाएर विगतको Konjunktiv II बनाउनुहोस् — विगतमा würde नचलाउनुहोस् (Wenn ich früher losgegangen wäre, hätte ich den Zug erreicht)।',
        'Modal सँग पछुतो देखाउँदा सधैँ hätte र अन्त्यमा दुईवटा मूल भर्ब [मुख्य भर्ब + Modal] राख्नुहोस् (Du hättest mich anrufen sollen)।',
        'wenn हटाएर Hätte/Wäre लाई ठाउँ १ मा राख्नुहोस् र पछुतोको इच्छामा doch/nur/bloß थप्नुहोस् (Hätte ich doch einen Regenschirm mitgenommen!)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose hätte or wäre in the past', ne: 'विगतको कल्पनामा hätte कि wäre छान्नुहोस्' },
        instruction: { en: 'Tap the right Konjunktiv II helper — remember modals ALWAYS take hätte!', ne: 'सही Konjunktiv II हेल्पर छान्नुहोस् — Modal सँग सधैँ hätte लाग्छ है!' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ohne den Stau',
          options: ['hätten', 'wären'],
          circled: 'wären',
          after: 'wir pünktlich angekommen.',
        },
        slashItems: [
          { id: '075-s1', before: 'Wenn Lakshmi mehr Zeit gehabt hätte,', options: ['hätte', 'wäre'], correct: 'hätte', after: 'sie noch einen Kuchen gebacken.' },
          { id: '075-s2', before: 'Ich', options: ['hätte', 'wäre'], correct: 'wäre', after: 'gestern so gern mit ins Kino gegangen!' },
          { id: '075-s3', before: 'Du', options: ['hättest', 'wärst'], correct: 'hättest', after: 'früher zum Bahnhof fahren müssen!' },
          { id: '075-s4', before: 'Fast', options: ['hätte', 'wäre'], correct: 'wäre', after: 'mir die Tasse aus der Hand gefallen!' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Express past regrets with hätte ... sollen / können', ne: 'hätte ... sollen / können बाट पछुतो लेख्नुहोस्' },
        instruction: { en: 'Combine hätte with the two base verbs [main verb + modal] at the end.', ne: 'ठाउँ २ मा hätte र अन्त्यमा [मुख्य भर्ब + Modal] राखेर वाक्य पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Du',
          cue: 'mich / anrufen / sollen',
          answer: 'hättest mich anrufen sollen',
          after: '!',
        },
        transformItems: [
          {
            id: '075-t1',
            before: 'Ich',
            cue: 'mehr / lernen / sollen',
            accepted: ['hätte mehr lernen sollen', 'haette mehr lernen sollen'],
            displayAnswer: 'hätte mehr lernen sollen',
            after: '.',
          },
          {
            id: '075-t2',
            before: 'Wir',
            cue: 'das Problem / früher / lösen / können',
            accepted: ['hätten das Problem früher lösen können', 'haetten das Problem frueher loesen koennen', 'hätten früher das Problem lösen können', 'haetten frueher das Problem loesen koennen'],
            displayAnswer: 'hätten das Problem früher lösen können',
            after: '.',
          },
          {
            id: '075-t3',
            before: 'Jonas',
            cue: 'früher / losgehen / müssen',
            accepted: ['hätte früher losgehen müssen', 'haette frueher losgehen muessen'],
            displayAnswer: 'hätte früher losgehen müssen',
            after: '.',
          },
          {
            id: '075-t4',
            before: 'Das',
            cue: 'nicht / passieren / dürfen',
            accepted: ['hätte nicht passieren dürfen', 'haette nicht passieren duerfen'],
            displayAnswer: 'hätte nicht passieren dürfen',
            after: '!',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Drop "wenn" for punchy wishes & conditions', ne: '"wenn" हटाएर दमदार वाक्य बनाउनुहोस्' },
        instruction: { en: 'Delete wenn and move hätte/wäre straight to Position 1.', ne: 'wenn हटाएर hätte वा wäre लाई सिधै ठाउँ १ मा राख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Wenn ich das gewusst hätte! ->',
          cue: 'ohne wenn (+ doch)',
          answer: 'Hätte ich das doch gewusst',
          after: '!',
        },
        transformItems: [
          {
            id: '075-t5',
            before: 'Wenn ich früher aufgestanden wäre! ->',
            cue: 'ohne wenn (+ doch)',
            accepted: ['Wäre ich doch früher aufgestanden', 'Waere ich doch frueher aufgestanden', 'Wäre ich früher doch aufgestanden', 'Waere ich frueher doch aufgestanden'],
            displayAnswer: 'Wäre ich doch früher aufgestanden',
            after: '!',
          },
          {
            id: '075-t6',
            before: 'Wenn wir einen Schirm mitgenommen hätten! ->',
            cue: 'ohne wenn (+ bloß)',
            accepted: ['Hätten wir bloß einen Schirm mitgenommen', 'Haetten wir bloss einen Schirm mitgenommen', 'Hätten wir bloss einen Schirm mitgenommen', 'Haetten wir bloß einen Schirm mitgenommen'],
            displayAnswer: 'Hätten wir bloß einen Schirm mitgenommen',
            after: '!',
          },
          {
            id: '075-t7',
            before: 'Wenn er pünktlich gekommen wäre, hätten wir ihn getroffen. ->',
            cue: 'ohne wenn (first clause only)',
            accepted: ['Wäre er pünktlich gekommen', 'Waere er puenktlich gekommen'],
            displayAnswer: 'Wäre er pünktlich gekommen',
            after: ', hätten wir ihn getroffen.',
          },
          {
            id: '075-t8',
            before: 'Wenn ich dein Geschenk vergessen hätte, wäre es mir peinlich gewesen. ->',
            cue: 'ohne wenn (first clause only)',
            accepted: ['Hätte ich dein Geschenk vergessen', 'Haette ich dein Geschenk vergessen'],
            displayAnswer: 'Hätte ich dein Geschenk vergessen',
            after: ', wäre es mir peinlich gewesen.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '075-own',
      cue: {
        en: 'Write one German past-regret or past what-if sentence using hätte/wäre + Partizip II (or hätte ... sollen/können).',
        ne: 'hätte/wäre + Partizip II (वा hätte ... sollen/können) प्रयोग गरेर विगतको पछुतो वा कल्पनाको एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Hätte ich gestern doch meinen Regenschirm mitgenommen, dann wäre ich nicht nass geworden!',
      placeholder: {
        en: 'e.g. Wenn ich früher ..., hätte ich ... / Hätte ich doch ...!',
        ne: 'जस्तै: Wenn ich früher ..., hätte ich ... / Hätte ich doch ...!',
      },
      checkRule: {
        groups: [
          ['\\b(?:hätte|hättest|hätten|hättet|haette|haettest|haetten|haettet|wäre|wärst|wärest|wären|wärt|waere|waerst|waerest|waeren|waert)\\b'],
          ['(?:^|[\\s,(])(?:[a-zäöüß]*ge[a-zäöüß]{2,}(?:t|en|an)|[a-zäöüß]*getan|[a-zäöüß]+iert|(?:ver|be|er|ent|zer|emp|miss|über|ueber|unter)[a-zäöüß]+(?:t|en)|sollen|können|koennen|müssen|muessen|dürfen|duerfen|wollen)(?=$|[\\s.,!?;:)])'],
        ],
        minWords: 4,
        hint: {
          en: 'Include hätte/wäre (or hättest/hätten/wärst/wären) plus a Partizip II or double infinitive (e.g. anrufen sollen).',
          ne: 'वाक्यमा hätte/wäre (वा hättest/hätten/wärst/wären) सँग Partizip II वा दुई मूल भर्ब (जस्तै anrufen sollen) राख्नुहोस्।',
        },
        success: {
          en: 'Expressive B2 German! That past Konjunktiv II hits with real emotion.',
          ne: 'गज्जबको B2 जर्मन! विगतको पछुतो एकदम जीवन्त सुनियो।',
        },
      },
    },
  },
]
