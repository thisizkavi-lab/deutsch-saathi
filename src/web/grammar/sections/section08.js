// German Essential Grammar — Section 08 (Chapters 076–084)
// Nuancen, subjektive Modalverben, Partizipien & TeKaMoLo

export const chapters = [
  // =========================================================================
  // CHAPTER 076 — Zweiteilige Konnektoren (sowohl ... als auch, weder ... noch, je ... desto)
  // =========================================================================
  {
    id: '076',
    number: 76,
    sectionId: 8,
    stage: 3,
    cefr: 'B2',
    deTitle: 'Zweiteilige Konnektoren (sowohl ... als auch, weder ... noch, je ... desto)',
    enTitle: 'Two-part connectors for balanced essays & discussions',
    neTitle: 'जोडी कनेक्टर: दुवै, न यो न त्यो, जति...त्यति',
    enSubtitle: 'Weigh pros and cons cleanly with both/and, neither/nor, not only/but also, either/or, and the more/the more.',
    neSubtitle: 'निबन्ध र बहसमा पक्ष–विपक्ष राख्न sowohl...als auch, weder...noch र je...desto चलाउनुहोस्।',
    patternPreview: 'sowohl ... als auch · weder ... noch · zwar ..., aber · je mehr ..., desto besser ...',
    sourceRef: 'B-Grammatik §8.1.1, §8.1.2, §8.2, C-Grammatik §6.4',
    thumbScene: 'opinion-table-chat',
    searchTerms: '076 76 b2 zweiteilige konnektoren (sowohl ... als auch, weder ... noch, je ... desto) two-part connectors for balanced essays & discussions जोडी कनेक्टर: दुवै, न यो न त्यो, जति...त्यति weigh pros and cons cleanly with both/and, neither/nor, not only/but also, either/or, and the more/the more. निबन्ध र बहसमा पक्ष–विपक्ष राख्न sowohl...als auch, weder...noch र je...desto चलाउनुहोस्। sowohl ... als auch · weder ... noch · zwar ..., aber · je mehr ..., desto besser ... b-grammatik §8.1.1, §8.1.2, §8.2, c-grammatik §6.4',
    colorKey: {
      aLabel: {
        en: 'Balanced pairs (sowohl/weder/entweder/zwar)',
        ne: 'जोडी शब्द (sowohl, weder, zwar...aber)',
      },
      bLabel: {
        en: "'The more ... the more' pair (je + verb end, desto + verb 2)",
        ne: 'जति...त्यति (je ... अन्त्यमा, desto ... दोस्रोमा)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'sowohl ... als auch, weder ... noch, entweder ... oder',
          en: 'Pair two options cleanly: both/and, neither/nor, not only/but also, either/or',
          ne: 'दुई कुरालाई सन्तुलनमा राख्ने जोडी शब्दहरू',
        },
        explain: {
          en: 'Use two-part pairs to connect matching pieces of a sentence — and remember weder ... noch is already negative, so never add nicht or kein.',
          ne: 'वाक्यका दुई समान भाग जोड्न यी जोडी शब्द चलाउनुहोस् — तर याद राख्नुहोस्, weder ... noch आफैँ नेगेटिभ हो, त्यसैले सँगै nicht वा kein नथप्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi spricht ' },
              {
                text: 'sowohl',
                tone: 'a',
                arrow: { en: 'both ...', ne: 'दुवै ...' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Deutsch ' },
              {
                text: 'als auch',
                tone: 'a',
                arrow: { en: '... and (no comma)', ne: '... र (कमा पर्दैन)' },
                align: 'left',
              },
              { text: ' Englisch fließend.' },
            ],
            gloss: {
              en: 'Lakshmi speaks both German and English fluently.',
              ne: 'लक्ष्मी जर्मन र अङ्ग्रेजी दुवै खर्रर बोल्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Jonas trinkt ' },
              {
                text: 'weder',
                tone: 'a',
                arrow: { en: 'already negative!', ne: 'आफैँ नेगेटिभ!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Kaffee ' },
              {
                text: 'noch',
                tone: 'a',
                arrow: { en: 'no extra "nicht"', ne: 'अर्को nicht चाहिँदैन' },
                align: 'left',
              },
              { text: ' schwarzen Tee.' },
            ],
            gloss: {
              en: 'Jonas drinks neither coffee nor black tea.',
              ne: 'जोनस न कफी पिउँछ, न कालो चिया।',
            },
          },
        ],
        scene: 'opinion-table-chat',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Four essential balanced pairs',
            ne: 'चारवटा मुख्य जोडी कनेक्टर',
          },
          headers: [
            { label: { en: 'German pair', ne: 'जर्मन जोडी' }, tone: 'a' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Comma rule', ne: 'कमा नियम' } },
          ],
          rows: [
            [{ text: 'sowohl ... als auch', tone: 'a' }, { text: 'both ... and' }, { text: 'No comma' }],
            [{ text: 'nicht nur ..., sondern auch', tone: 'a' }, { text: 'not only ..., but also' }, { text: 'Comma before sondern' }],
            [{ text: 'weder ... noch', tone: 'a' }, { text: 'neither ... nor' }, { text: 'No comma (no nicht!)' }],
            [{ text: 'entweder ... oder', tone: 'a' }, { text: 'either ... or' }, { text: 'Optional between clauses' }],
          ],
        },
        memo: {
          en: 'Nepali न ... न matches weder ... noch directly! Say "Ich habe weder Zeit noch Geld", not "Ich habe weder keine Zeit noch kein Geld". Put a comma before sondern auch, never before als auch.',
          ne: 'नेपालीको "न ... न" ठ्याक्कै weder ... noch जस्तै हो! "Ich habe weder Zeit noch Geld" भन्नुहोस्, "Ich habe weder keine Zeit noch kein Geld" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Der Kurs ist ' },
              { text: 'nicht nur', tone: 'a' },
              { text: ' spannend' },
              { text: ', sondern auch', tone: 'a' },
              { text: ' sehr praxisnah.' },
            ],
            gloss: {
              en: 'The course is not only exciting, but also very practical.',
              ne: 'यो कोर्स रमाइलो मात्र होइन, एकदमै व्यावहारिक पनि छ।',
            },
          },
          {
            parts: [
              { text: 'Wir fahren ' },
              { text: 'entweder', tone: 'a' },
              { text: ' mit dem ICE ' },
              { text: 'oder', tone: 'a' },
              { text: ' mit dem Nachtbus.' },
            ],
            gloss: {
              en: 'We are going either by ICE train or by night bus.',
              ne: 'हामी या त ICE ट्रेनमा जान्छौँ, या नाइट बसमा।',
            },
          },
          {
            parts: [
              { text: 'Sowohl', tone: 'a' },
              { text: ' Frau Weber ' },
              { text: 'als auch', tone: 'a' },
              { text: ' Herr Klein unterstützen das Projekt.' },
            ],
            gloss: {
              en: 'Both Ms. Weber and Mr. Klein support the project.',
              ne: 'श्रीमती वेबर र श्री क्लाइन दुवैले यो प्रोजेक्टलाई समर्थन गर्छन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Mag Lena eher Berge oder das Meer?' }],
            gloss: { en: 'Does Lena prefer mountains or the sea?', ne: 'लेनालाई पहाड मन पर्छ कि समुद्र?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sie liebt ' },
              { text: 'sowohl', tone: 'a' },
              { text: ' die Alpen ' },
              { text: 'als auch', tone: 'a' },
              { text: ' die Ostsee!' },
            ],
            gloss: { en: 'She loves both the Alps and the Baltic Sea!', ne: 'उनलाई आल्प्स पहाड र बाल्टिक समुद्र दुवै मन पर्छ!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'zwar ..., aber ... & einerseits ..., andererseits ...',
          en: 'Admit one side before countering with the other',
          ne: 'एक पक्ष मानेर अर्को पक्ष राख्ने तरिका',
        },
        explain: {
          en: 'Use zwar ..., aber ... to admit a point before giving a contrast, and einerseits ..., andererseits ... to weigh two balanced sides in an essay or discussion.',
          ne: 'पहिलो कुरा हो भनेर मान्दै उल्टो कुरा राख्न zwar ..., aber ... चलाउनुहोस्, र निबन्ध वा बहसमा "एकातिर ..., अर्कोतिर ..." भन्न einerseits ..., andererseits ... चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die Wohnung ist ' },
              {
                text: 'zwar',
                tone: 'a',
                arrow: { en: 'admittedly ...', ne: 'हुन त ...' },
                pos: 'top',
                align: 'right',
              },
              { text: ' klein' },
              {
                text: ', aber',
                tone: 'a',
                arrow: { en: 'comma + contrast', ne: 'कमा + तर' },
                align: 'left',
              },
              { text: ' sie liegt direkt im Zentrum.' },
            ],
            gloss: {
              en: 'The apartment is admittedly small, but it is right in the city center.',
              ne: 'अपार्टमेन्ट सानो त छ, तर ठ्याक्कै सहरको बीचमा छ।',
            },
          },
          {
            parts: [
              {
                text: 'Einerseits',
                tone: 'a',
                arrow: { en: 'Pos 1 -> verb next', ne: 'ठाउँ १ -> भर्ब लगत्तै' },
                pos: 'top',
                align: 'right',
              },
              { text: ' spart Homeoffice Zeit, ' },
              {
                text: 'andererseits',
                tone: 'a',
                arrow: { en: 'Pos 1 -> verb next', ne: 'ठाउँ १ -> भर्ब लगत्तै' },
                align: 'left',
              },
              { text: ' fehlen mir die Kollegen.' },
            ],
            gloss: {
              en: 'On the one hand working from home saves time, on the other hand I miss my colleagues.',
              ne: 'एकातिर होम अफिसले समय बचाउँछ, अर्कोतिर मलाई सहकर्मीहरूको याद आउँछ।',
            },
          },
        ],
        scene: 'meeting-board',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Watch verb position with zwar vs. einerseits',
            ne: 'zwar र einerseits मा भर्बको स्थान',
          },
          headers: [
            { label: { en: 'First half', ne: 'पहिलो भाग' }, tone: 'a' },
            { label: { en: 'Second half', ne: 'दोस्रो भाग' }, tone: 'a' },
            { label: { en: 'Word order tip', ne: 'क्रमको नियम' } },
          ],
          rows: [
            [{ text: 'Der Job ist zwar stressig', tone: 'a' }, { text: ', aber er macht Spaß.', tone: 'a' }, { text: 'aber = Pos 0 (Subject + Verb)' }],
            [{ text: 'Zwar ist der Job stressig', tone: 'a' }, { text: ', aber ich lerne viel.', tone: 'a' }, { text: 'Zwar in Pos 1 -> Verb next' }],
            [{ text: 'Einerseits ist es teuer', tone: 'a' }, { text: ', andererseits hält es lange.', tone: 'a' }, { text: 'Both in Pos 1 -> Verb next!' }],
          ],
        },
        memo: {
          en: 'Nepali एकातिर ... अर्कोतिर maps 1-to-1 to einerseits ... andererseits! Watch the verb: say "andererseits ist es teuer", not "andererseits es ist teuer".',
          ne: 'नेपालीको "एकातिर ... अर्कोतिर" ठ्याक्कै einerseits ... andererseits हो! तर andererseits पछि सिधै भर्ब आउँछ: "andererseits ist es teuer" भन्नुहोस्, "andererseits es ist teuer" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Tobias hat ' },
              { text: 'zwar', tone: 'a' },
              { text: ' wenig geschlafen' },
              { text: ', aber', tone: 'a' },
              { text: ' er wirkt heute überraschend wach.' },
            ],
            gloss: {
              en: 'Tobias admittedly slept little, but he seems surprisingly awake today.',
              ne: 'टोबियास थोरै सुतेको त हो, तर आज अचम्मसँग फ्रेस देखिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Einerseits', tone: 'a' },
              { text: ' möchte Hannah in München bleiben, ' },
              { text: 'andererseits', tone: 'a' },
              { text: ' reizt sie das Angebot aus Hamburg.' },
            ],
            gloss: {
              en: 'On the one hand Hannah wants to stay in Munich, on the other hand the offer from Hamburg tempts her.',
              ne: 'एकातिर हाना म्युनिखमै बस्न चाहन्छिन्, अर्कोतिर ह्याम्बर्गको अफरले उनलाई तानिरहेको छ।',
            },
          },
          {
            parts: [
              { text: 'Das Buch ist ' },
              { text: 'zwar', tone: 'a' },
              { text: ' ziemlich dick' },
              { text: ', aber', tone: 'a' },
              { text: ' es liest sich sehr flüssig.' },
            ],
            gloss: {
              en: 'The book is admittedly quite thick, but it reads very smoothly.',
              ne: 'किताब निकै बाक्लो त छ, तर पढ्न एकदमै सजिलो छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie findest du das neue Café am Bahnhof?' }],
            gloss: { en: 'What do you think of the new café by the station?', ne: 'स्टेसननजिकको नयाँ क्याफे कस्तो लाग्यो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Der Kaffee ist ' },
              { text: 'zwar', tone: 'a' },
              { text: ' etwas teuer' },
              { text: ', aber', tone: 'a' },
              { text: ' die Atmosphäre ist unschlagbar.' },
            ],
            gloss: { en: 'The coffee is admittedly a bit pricey, but the atmosphere is unbeatable.', ne: 'कफी अलि महँगो त छ, तर वातावरणको तुलना नै छैन।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'je + Komparativ ... (Verb am Ende), desto/umso + Komparativ + Verb',
          en: "'The more ..., the more ...' — watch the two opposite verb slots!",
          ne: 'जति ... त्यति: je मा भर्ब अन्त्यमा, desto मा भर्ब लगत्तै!',
        },
        explain: {
          en: 'In je ... desto (or umso), the je-clause sends its verb to the very end like a Nebensatz, while the desto-clause pulls its verb right next to the comparative.',
          ne: 'je ... desto (वा umso) वाक्यमा je भएको भागमा भर्ब सिधै अन्त्यमा जान्छ, अनि desto/umso + तुलना शब्दको ठ्याक्कै पछाडि भर्ब आइहाल्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Je mehr',
                tone: 'b',
                arrow: { en: 'je + comparative', ne: 'जति धेरै' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ich Deutsch ' },
              {
                text: 'spreche',
                tone: 'b',
                arrow: { en: 'verb at END', ne: 'भर्ब अन्त्यमा' },
                align: 'left',
              },
              { text: ', ' },
              {
                text: 'desto sicherer fühle',
                tone: 'b',
                arrow: { en: 'desto + comp + VERB!', ne: 'त्यति + भर्ब लगत्तै!' },
                pos: 'top',
                align: 'left',
              },
              { text: ' ich mich.' },
            ],
            gloss: {
              en: 'The more I speak German, the more confident I feel.',
              ne: 'म जति धेरै जर्मन बोल्छु, त्यति नै ढुक्क महसुस गर्छु।',
            },
          },
          {
            parts: [
              {
                text: 'Je früher',
                tone: 'b',
                arrow: { en: 'the earlier ...', ne: 'जति छिटो ...' },
                align: 'right',
              },
              { text: ' wir ' },
              { text: 'losfahren', tone: 'b' },
              { text: ', ' },
              {
                text: 'umso entspannter kommen',
                tone: 'b',
                arrow: { en: 'umso = same as desto', ne: 'umso = desto जस्तै' },
                pos: 'top',
                align: 'left',
              },
              { text: ' wir an.' },
            ],
            gloss: {
              en: 'The earlier we leave, the more relaxed we arrive.',
              ne: 'हामी जति छिटो निस्कन्छौँ, त्यति नै आरामसँग पुग्छौँ।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Mirror-image verb slots in je ... desto',
            ne: 'je ... desto को भर्ब ढाँचा',
          },
          headers: [
            { label: { en: 'je + Comp + ... + Verb (END)', ne: 'je + तुलना + ... + भर्ब (अन्त्य)' }, tone: 'b' },
            { label: { en: 'desto/umso + Comp + Verb (NEXT)', ne: 'desto/umso + तुलना + भर्ब (लगत्तै)' }, tone: 'b' },
            { label: { en: 'Subject + Rest', ne: 'सब्जेक्ट + बाँकी' } },
          ],
          rows: [
            [{ text: 'Je mehr ich übe,', tone: 'b' }, { text: 'desto besser verstehe', tone: 'b' }, { text: 'ich die Nachrichten.' }],
            [{ text: 'Je länger der Winter dauert,', tone: 'b' }, { text: 'umso mehr freue', tone: 'b' }, { text: 'ich mich auf den Frühling.' }],
            [{ text: 'Je ruhiger das Café ist,', tone: 'b' }, { text: 'desto leichter kann', tone: 'b' }, { text: 'ich lernen.' }],
          ],
        },
        memo: {
          en: 'Nepali loves जति ... त्यति too! Just glue the verb right behind desto + comparative: say "desto besser spreche ich", not "desto besser ich spreche". And never write "desto mehr besser"!',
          ne: 'नेपालीको "जति ... त्यति" सँग यो ठ्याक्कै मिल्छ! तर desto + तुलना शब्दको लगत्तै भर्ब राख्नुहोस्: "desto besser spreche ich" भन्नुहोस्, "desto besser ich spreche" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Je öfter', tone: 'b' },
              { text: ' man laut ' },
              { text: 'liest', tone: 'b' },
              { text: ', ' },
              { text: 'desto natürlicher klingt', tone: 'b' },
              { text: ' die Aussprache.' },
            ],
            gloss: {
              en: 'The more often you read aloud, the more natural your pronunciation sounds.',
              ne: 'जति धेरै स्वर निकालेर पढिन्छ, उच्चारण त्यति नै स्वाभाविक सुनिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Je näher', tone: 'b' },
              { text: ' der Prüfungstermin ' },
              { text: 'rückt', tone: 'b' },
              { text: ', ' },
              { text: 'umso nervöser wird', tone: 'b' },
              { text: ' Lukas.' },
            ],
            gloss: {
              en: 'The closer the exam date gets, the more nervous Lukas becomes.',
              ne: 'परीक्षाको मिति जति नजिक आउँछ, लुकास त्यति नै आत्तिँदै जान्छ।',
            },
          },
          {
            parts: [
              { text: 'Je weniger', tone: 'b' },
              { text: ' Gepäck wir ' },
              { text: 'mitnehmen', tone: 'b' },
              { text: ', ' },
              { text: 'desto schneller sind', tone: 'b' },
              { text: ' wir am Gleis.' },
            ],
            gloss: {
              en: 'The less luggage we take along, the faster we reach the platform.',
              ne: 'हामी जति थोरै सामान बोक्छौँ, प्लेटफर्ममा त्यति नै छिटो पुग्छौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du einen Tipp für die B2-Prüfung?' }],
            gloss: { en: 'Do you have a tip for the B2 exam?', ne: 'B2 परीक्षाको लागि कुनै टिप्स छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja: ' },
              { text: 'Je früher', tone: 'b' },
              { text: ' du mit echten Texten ' },
              { text: 'anfängst', tone: 'b' },
              { text: ', ' },
              { text: 'desto leichter fällt', tone: 'b' },
              { text: ' dir der Leseteil!' },
            ],
            gloss: { en: 'Yes: the earlier you start with real texts, the easier the reading part feels!', ne: 'अँ: जति छिटो वास्तविक लेखहरू पढ्न थाल्छौ, रिडिङ भाग त्यति नै सजिलो लाग्छ!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use sowohl ... als auch for both/and, nicht nur ..., sondern auch for not only/but also, and weder ... noch for neither/nor with no extra nicht (Ich trinke weder Kaffee noch Tee).',
        'Balance pros and cons with zwar ..., aber ... and einerseits ..., andererseits ... (Einerseits spart es Zeit, andererseits fehlt der Kontakt).',
        'In je ... desto/umso, send the verb to the end after je, and put the verb right after desto/umso + comparative (Je mehr ich übe, desto sicherer spreche ich).',
      ],
      ne: [
        'दुई कुरा जोड्न sowohl...als auch, nicht nur..., sondern auch र weder...noch चलाउनुहोस् — weder...noch सँग अर्को nicht नराख्नुहोस् (Ich trinke weder Kaffee noch Tee)।',
        'पक्ष–विपक्ष राख्न zwar..., aber... र einerseits..., andererseits... चलाउनुहोस् (Einerseits spart es Zeit, andererseits fehlt der Kontakt)।',
        'je...desto/umso मा je पछि भर्ब अन्त्यमा जान्छ, अनि desto/umso + तुलना शब्दको लगत्तै भर्ब आउँछ (Je mehr ich übe, desto sicherer spreche ich)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Complete the right two-part pair', ne: 'मिल्ने जोडी कनेक्टर छान्नुहोस्' },
        instruction: { en: 'Tap the second half that matches each paired connector.', ne: 'प्रत्येक जोडी कनेक्टरको मिल्ने दोस्रो भाग छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Lakshmi spricht sowohl Deutsch',
          options: ['als auch', 'noch'],
          circled: 'als auch',
          after: 'Englisch.',
        },
        slashItems: [
          { id: '076-s1', before: 'Tobias isst weder Fleisch', options: ['noch', 'oder', 'als auch'], correct: 'noch', after: 'Fisch.' },
          { id: '076-s2', before: 'Die Stadt ist nicht nur schön,', options: ['sondern auch', 'als auch', 'oder auch'], correct: 'sondern auch', after: 'sehr grün.' },
          { id: '076-s3', before: 'Entweder wir nehmen die Bahn', options: ['oder', 'noch', 'desto'], correct: 'oder', after: 'wir fahren mit dem Bus.' },
          { id: '076-s4', before: 'Das Zimmer ist zwar klein,', options: ['aber', 'noch', 'desto'], correct: 'aber', after: 'es ist wunderbar hell.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Balance two sides with zwar / einerseits', ne: 'zwar वा einerseits ले दुई पक्ष जोड्नुहोस्' },
        instruction: { en: 'Complete each balanced sentence with the right connector and verb order.', ne: 'सही कनेक्टर र भर्ब क्रम राखेर वाक्य पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Einerseits liebe ich Berlin,',
          cue: 'andererseits / die Mieten / sein / hoch',
          answer: 'andererseits sind die Mieten hoch',
          after: '.',
        },
        transformItems: [
          {
            id: '076-t1',
            before: 'Einerseits ist der Kurs anstrengend,',
            cue: 'andererseits / ich / lernen / sehr viel',
            accepted: ['andererseits lerne ich sehr viel', 'andererseits lerne ich viel'],
            displayAnswer: 'andererseits lerne ich sehr viel',
            after: '.',
          },
          {
            id: '076-t2',
            before: 'Der Weg ist zwar weit,',
            cue: 'aber / die Aussicht / sein / fantastisch',
            accepted: ['aber die Aussicht ist fantastisch'],
            displayAnswer: 'aber die Aussicht ist fantastisch',
            after: '.',
          },
          {
            id: '076-t3',
            before: 'Ich habe leider',
            cue: 'weder / Zeit / noch / Geld',
            accepted: ['weder Zeit noch Geld'],
            displayAnswer: 'weder Zeit noch Geld',
            after: '.',
          },
          {
            id: '076-t4',
            before: 'Lena spricht',
            cue: 'nicht nur / Deutsch / sondern auch / Französisch',
            accepted: ['nicht nur Deutsch, sondern auch Französisch', 'nicht nur Deutsch, sondern auch Franzoesisch'],
            displayAnswer: 'nicht nur Deutsch, sondern auch Französisch',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build je ... desto sentences', ne: 'je ... desto वाक्य बनाउनुहोस्' },
        instruction: { en: 'Put the verb right behind desto + comparative in the second clause.', ne: 'दोस्रो भागमा desto + तुलना शब्दको लगत्तै भर्ब राखेर पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Je mehr ich übe,',
          cue: 'desto / gut / sprechen / ich',
          answer: 'desto besser spreche ich',
          after: '.',
        },
        transformItems: [
          {
            id: '076-t5',
            before: 'Je früher wir anfangen,',
            cue: 'desto / schnell / sein / wir fertig',
            accepted: ['desto schneller sind wir fertig', 'umso schneller sind wir fertig'],
            displayAnswer: 'desto schneller sind wir fertig',
            after: '.',
          },
          {
            id: '076-t6',
            before: 'Je mehr ich lese,',
            cue: 'desto / groß / werden / mein Wortschatz',
            accepted: ['desto größer wird mein Wortschatz', 'desto groesser wird mein Wortschatz', 'desto grösser wird mein Wortschatz', 'umso größer wird mein Wortschatz', 'umso groesser wird mein Wortschatz', 'umso grösser wird mein Wortschatz'],
            displayAnswer: 'desto größer wird mein Wortschatz',
            after: '.',
          },
          {
            id: '076-t7',
            before: 'Je länger Jonas wartet,',
            cue: 'desto / nervös / werden / er',
            accepted: ['desto nervöser wird er', 'desto nervoeser wird er', 'umso nervöser wird er', 'umso nervoeser wird er'],
            displayAnswer: 'desto nervöser wird er',
            after: '.',
          },
          {
            id: '076-t8',
            before: 'Je wärmer das Wetter ist,',
            cue: 'umso / gern / gehen / wir in den Park',
            accepted: ['umso lieber gehen wir in den Park', 'desto lieber gehen wir in den Park'],
            displayAnswer: 'umso lieber gehen wir in den Park',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '076-own',
      cue: {
        en: 'Write one German sentence using a two-part connector (sowohl ... als auch, weder ... noch, zwar ..., aber, or je ... desto).',
        ne: 'sowohl ... als auch, weder ... noch, zwar ..., aber वा je ... desto मध्ये कुनै एक जोडी राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Je mehr ich auf Deutsch spreche, desto sicherer fühle ich mich.',
      placeholder: {
        en: 'e.g. Je mehr ich übe, desto ...',
        ne: 'जस्तै: Je mehr ich übe, desto ...',
      },
      checkRule: {
        groups: [
          [
            '\\bsowohl\\b.+\\bals\\s+auch\\b',
            '\\bweder\\b.+\\bnoch\\b',
            '\\bentweder\\b.+\\boder\\b',
            '\\bzwar\\b.+\\baber\\b',
            '\\beinerseits\\b.+\\bandererseits\\b',
            '\\bje\\b.+\\b(?:desto|umso)\\b',
            '\\bnicht\\s+nur\\b.+\\bsondern\\s+auch\\b',
          ],
        ],
        minWords: 6,
        hint: {
          en: 'Include BOTH halves of a pair — like sowohl ... als auch, weder ... noch, zwar ..., aber, or je ... desto.',
          ne: 'जोडी कनेक्टरका दुवै भाग राख्नुहोस् — जस्तै sowohl...als auch, weder...noch, zwar..., aber वा je...desto।',
        },
        success: {
          en: 'Balanced and sharp — pure B2 style!',
          ne: 'एकदम सन्तुलित र प्रस्ट — शुद्ध B2 स्तरको वाक्य!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 077 — Weitere Nebensätze: indem, sodass, falls, sofern, als ob
  // =========================================================================
  {
    id: '077',
    number: 77,
    sectionId: 8,
    stage: 3,
    cefr: 'B2',
    deTitle: 'Weitere Nebensätze: indem, sodass, falls, sofern, als ob',
    enTitle: 'Precision B2 clauses: by doing, so that, in case & as if',
    neTitle: 'B2 का खास क्लज: indem (गरेर), sodass (त्यसैले गर्दा), falls, als ob',
    enSubtitle: 'Explain methods (indem), results (sodass), strict conditions (falls/sofern), and unreal comparisons (als ob).',
    neSubtitle: 'तरिका (indem), नतिजा (sodass), शर्त (falls/sofern) र \'जस्तै गरी\' (als ob) प्रस्टसँग भन्नुहोस्।',
    patternPreview: 'Man lernt, indem man viel spricht. · Es war so laut, dass ... · Er tut so, als ob er nichts wüsste.',
    sourceRef: 'B-Grammatik §8.2, §8.4, C-Grammatik §6.2',
    thumbScene: 'classroom-campus',
    searchTerms: '077 77 b2 weitere nebensätze: indem, sodass, falls, sofern, als ob precision b2 clauses: by doing, so that, in case & as if b2 का खास क्लज: indem (गरेर), sodass (त्यसैले गर्दा), falls, als ob explain methods (indem), results (sodass), strict conditions (falls/sofern), and unreal comparisons (als ob). तरिका (indem), नतिजा (sodass), शर्त (falls/sofern) र \'जस्तै गरी\' (als ob) प्रस्टसँग भन्नुहोस्। man lernt, indem man viel spricht. · es war so laut, dass ... · er tut so, als ob er nichts wüsste. b-grammatik §8.2, §8.4, c-grammatik §6.2',
    colorKey: {
      aLabel: {
        en: 'Method & result (indem, sodass / so ... dass)',
        ne: 'तरिका र नतिजा (indem, sodass)',
      },
      bLabel: {
        en: 'Condition & unreal comparison (falls, sofern, als ob)',
        ne: 'शर्त र तुलना (falls, als ob + Konj. II)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'indem + Verb am Ende (Wie? / Wodurch?)',
          en: 'Explain HOW you achieve something with indem + verb at the end',
          ne: 'कुनै काम "कसरी / के गरेर" गरिन्छ भन्न indem चलाउनुहोस्',
        },
        explain: {
          en: 'Use indem ("by -ing") to explain the method behind an action; it opens a Nebensatz, so the matching verb jumps to the very end.',
          ne: 'कुनै काम के गरेर वा कुन तरिकाले हुन्छ भनेर बताउन indem चलाउनुहोस्; यो Nebensatz भएकाले यसको मुख्य भर्ब सिधै अन्त्यमा जान्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Man lernt eine Sprache am besten, ' },
              {
                text: 'indem',
                tone: 'a',
                arrow: { en: 'by -ing (method)', ne: 'तरिका (...गरेर)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' man jeden Tag ' },
              {
                text: 'spricht',
                tone: 'a',
                arrow: { en: 'verb at END', ne: 'भर्ब अन्त्यमा' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'You learn a language best by speaking every day.',
              ne: 'हरेक दिन बोलेर नै भाषा सबैभन्दा राम्रो सिकिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Wir sparen Strom, ' },
              {
                text: 'indem',
                tone: 'a',
                arrow: { en: 'how we save it', ne: 'बचाउने तरिका' },
                align: 'right',
              },
              { text: ' wir das Licht ' },
              {
                text: 'ausschalten',
                tone: 'a',
                arrow: { en: 'prefix glues back!', ne: 'प्रिफिक्स जोडिन्छ!' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We save electricity by turning off the lights.',
              ne: 'हामी बत्ती निभाएर बिजुली बचाउँछौँ।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Building an indem-clause (Goal + Method)',
            ne: 'indem क्लज बनाउने ढाँचा (लक्ष्य + तरिका)',
          },
          headers: [
            { label: { en: 'Result / Goal', ne: 'लक्ष्य / काम' } },
            { label: { en: ', indem', ne: ', indem (गरेर)' }, tone: 'a' },
            { label: { en: 'Subject + Rest + Verb (END)', ne: 'सब्जेक्ट + बाँकी + भर्ब (अन्त्य)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Lakshmi merkt sich Wörter' }, { text: ', indem', tone: 'a' }, { text: 'sie kleine Sätze schreibt.', tone: 'a' }],
            [{ text: 'Du bleibst fit' }, { text: ', indem', tone: 'a' }, { text: 'du regelmäßig Fahrrad fährst.', tone: 'a' }],
            [{ text: 'Man hilft dem Klima' }, { text: ', indem', tone: 'a' }, { text: 'man öfter Bahn fährt.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Nepali superpower! Nepali "-एर" ("धेरै बोलेर भाषा सिकिन्छ") translates directly into German ", indem man viel spricht". Never translate English "by speaking" literally as "bei sprechen"!',
          ne: 'नेपालीको "-एर" ("धेरै बोलेर भाषा सिकिन्छ") को ठ्याक्कै जर्मन रूप नै indem हो! "Man lernt, indem man viel spricht" भन्नुहोस्, "bei sprechen" कहिल्यै नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Jonas spart jeden Monat Geld, ' },
              { text: 'indem', tone: 'a' },
              { text: ' er selbst ' },
              { text: 'kocht', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas saves money every month by cooking himself.',
              ne: 'जोनस आफैँ खाना पकाएर हरेक महिना पैसा बचाउँछ।',
            },
          },
          {
            parts: [
              { text: 'Indem', tone: 'a' },
              { text: ' wir früh ' },
              { text: 'buchen', tone: 'a' },
              { text: ', bekommen wir günstigere Tickets.' },
            ],
            gloss: {
              en: 'By booking early, we get cheaper tickets.',
              ne: 'छिट्टै बुकिङ गरेर हामी सस्तो टिकट पाउँछौँ।',
            },
          },
          {
            parts: [
              { text: 'Lena verbessert ihr Hörverstehen, ' },
              { text: 'indem', tone: 'a' },
              { text: ' sie deutsche Podcasts ' },
              { text: 'hört', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lena improves her listening skills by listening to German podcasts.',
              ne: 'लेना जर्मन पडकास्ट सुनेर आफ्नो सुन्ने सीप सुधार्छिन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie schaffst du es, vor Prüfungen so ruhig zu bleiben?' }],
            gloss: { en: 'How do you manage to stay so calm before exams?', ne: 'परीक्षाअघि यति शान्त रहन कसरी सक्छौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich bereite mich gut vor, ' },
              { text: 'indem', tone: 'a' },
              { text: ' ich jeden Abend dreißig Minuten den Stoff ' },
              { text: 'wiederhole', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: 'I prepare well by reviewing the material for thirty minutes every evening.', ne: 'म हरेक बेलुका तीस मिनेट पाठ दोहोर्‍याएर राम्ररी तयारी गर्छु।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'sodass & so + Adjektiv ..., dass ...',
          en: 'Show a result cleanly with sodass or so ... dass',
          ne: 'नतिजा देखाउने तरिका: sodass र so ... dass',
        },
        explain: {
          en: 'Use sodass after a full clause to show the natural result, or put so right before an adjective/adverb followed by , dass ... to emphasize "so [much] that ...".',
          ne: 'कुनै कुराको नतिजा देखाउन कमापछि sodass चलाउनुहोस्, अनि "यति ... कि" भनेर जोड दिन एड्जेक्टिभअगाडि so राखेर पछाडि , dass ... जोड्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Film war ' },
              {
                text: 'so spannend',
                tone: 'a',
                arrow: { en: 'so + adjective', ne: 'यति रोचक ...' },
                pos: 'top',
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'dass',
                tone: 'a',
                arrow: { en: 'that ... (verb END)', ne: 'कि ... (भर्ब अन्त्य)' },
                align: 'left',
              },
              { text: ' ich nicht einschlafen ' },
              { text: 'konnte', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The movie was so exciting that I could not fall asleep.',
              ne: 'फिल्म यति रोचक थियो कि म निदाउनै सकिनँ।',
            },
          },
          {
            parts: [
              { text: 'Der Zug hatte Verspätung, ' },
              {
                text: 'sodass',
                tone: 'a',
                arrow: { en: 'so that (result)', ne: 'जसले गर्दा (नतिजा)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' wir den Anschluss ' },
              {
                text: 'verpasst haben',
                tone: 'a',
                arrow: { en: 'verb at END', ne: 'भर्ब अन्त्यमा' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The train was delayed, so we missed our connection.',
              ne: 'ट्रेन ढिलो आयो, जसले गर्दा हाम्रो अर्को ट्रेन छुट्यो।',
            },
          },
        ],
        scene: 'weather-elements',
        sceneTone: 'a',
        memo: {
          en: 'Do NOT confuse sodass (result: "so that as a consequence") with damit (purpose: "in order that"). And remember: a sodass-clause ALWAYS comes AFTER the main clause, never at the start!',
          ne: 'sodass (नतिजा) र damit (उद्देश्य) नझुक्किनुहोस्! साथै sodass बाट सुरु भएको भाग सधैँ मुख्य वाक्यको पछाडि मात्र आउँछ, अगाडि आउँदैन।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Es hat die ganze Nacht geregnet, ' },
              { text: 'sodass', tone: 'a' },
              { text: ' die Straßen heute Morgen noch nass ' },
              { text: 'sind', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'It rained all night, so the streets are still wet this morning.',
              ne: 'रातभरि पानी पर्‍यो, त्यसैले गर्दा आज बिहान बाटो अझै भिजेको छ।',
            },
          },
          {
            parts: [
              { text: 'Lukas sprach ' },
              { text: 'so', tone: 'a' },
              { text: ' leise, ' },
              { text: 'dass', tone: 'a' },
              { text: ' ihn hinten niemand verstehen ' },
              { text: 'konnte', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lukas spoke so quietly that nobody in the back could understand him.',
              ne: 'लुकास यति बिस्तारै बोल्यो कि पछाडि बस्ने कसैले बुझ्न सकेनन्।',
            },
          },
          {
            parts: [
              { text: 'Frau Weber erklärte die Grafik klar, ' },
              { text: 'sodass', tone: 'a' },
              { text: ' alle sofort ' },
              { text: 'mitkamen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Ms. Weber explained the chart clearly, so everyone followed right away.',
              ne: 'श्रीमती वेबरले ग्राफ प्रस्ट बुझाइन्, जसले गर्दा सबैले तुरुन्तै बुझे।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie war das Konzert gestern Abend?' }],
            gloss: { en: 'How was the concert last night?', ne: 'हिजो बेलुकाको कन्सर्ट कस्तो रह्यो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Es war ' },
              { text: 'so', tone: 'a' },
              { text: ' voll, ' },
              { text: 'dass', tone: 'a' },
              { text: ' wir die Bühne kaum sehen ' },
              { text: 'konnten', tone: 'a' },
              { text: '!' },
            ],
            gloss: { en: 'It was so crowded that we could barely see the stage!', ne: 'यति भिड थियो कि हामीले स्टेज नै राम्ररी देख्न सकेनौँ!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'falls / sofern / es sei denn & als ob + Konjunktiv II',
          en: 'Sharper conditions (in case, unless) & unreal "as if" clauses',
          ne: 'खास शर्त (falls, sofern, es sei denn) र "जस्तै गरी" (als ob)',
        },
        explain: {
          en: 'Use falls or sofern for "in case / provided that", es sei denn for "unless", and als ob + Konjunktiv II for an unreal "as if" comparison.',
          ne: 'अलि अनिश्चित वा औपचारिक शर्तमा falls/sofern ("यदि"), "नभएसम्म" भन्न es sei denn, अनि नभएको कुरा "जस्तै गरी" देखाउन als ob + Konjunktiv II चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Er tut so, ' },
              {
                text: 'als ob',
                tone: 'b',
                arrow: { en: 'as if (unreal)', ne: 'जस्तै गरी' },
                pos: 'top',
                align: 'right',
              },
              { text: ' er nichts davon ' },
              {
                text: 'wüsste',
                tone: 'b',
                arrow: { en: 'Konj. II at END', ne: 'Konj. II अन्त्यमा' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'He acts as if he knew nothing about it.',
              ne: 'ऊ आफूलाई केही थाहा नभएजस्तै गरी नाटक गर्छ।',
            },
          },
          {
            parts: [
              {
                text: 'Falls',
                tone: 'b',
                arrow: { en: 'in case (verb END)', ne: 'यदि (भर्ब अन्त्यमा)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' du Fragen ' },
              { text: 'hast', tone: 'b' },
              { text: ', ' },
              {
                text: 'ruf',
                tone: 'b',
                arrow: { en: 'verb right after comma', ne: 'कमापछि लगत्तै भर्ब' },
                align: 'left',
              },
              { text: ' mich einfach an!' },
            ],
            gloss: {
              en: 'In case you have questions, just give me a call!',
              ne: 'यदि तिमीलाई कुनै प्रश्न छ भने मलाई फोन गरिहाल है!',
            },
          },
        ],
        scene: 'thinking-pause',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Two ways to say "as if" — with or without ob',
            ne: '"जस्तै गरी" भन्ने दुई तरिका',
          },
          headers: [
            { label: { en: 'Pattern', ne: 'ढाँचा' }, tone: 'b' },
            { label: { en: 'Example', ne: 'उदाहरण' } },
            { label: { en: 'Verb spot', ne: 'भर्बको ठाउँ' } },
          ],
          rows: [
            [{ text: 'als ob + ... + Konj. II', tone: 'b' }, { text: 'Sie sieht aus, als ob sie müde wäre.' }, { text: 'Verb at the END' }],
            [{ text: 'als + Konj. II (no ob!)', tone: 'b' }, { text: 'Sie sieht aus, als wäre sie müde.' }, { text: 'Verb RIGHT after als' }],
            [{ text: ', es sei denn, + normal', tone: 'b' }, { text: 'Wir grillen, es sei denn, es regnet.' }, { text: 'Normal Slot 2 order' }],
          ],
        },
        memo: {
          en: 'Short & elegant B2 trick: drop "ob" in als ob and pull the Konjunktiv II verb straight after als! Both "als ob sie müde wäre" and "als wäre sie müde" are 100% natural.',
          ne: 'छोटो र स्मार्ट B2 तरिका: als ob बाट ob हटाउँदा Konjunktiv II भर्ब सिधै als पछाडि आउँछ ("als ob sie müde wäre" = "als wäre sie müde")।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Sofern', tone: 'b' },
              { text: ' alle einverstanden ' },
              { text: 'sind', tone: 'b' },
              { text: ', verschieben wir den Termin auf Freitag.' },
            ],
            gloss: {
              en: 'Provided everyone agrees, we will move the appointment to Friday.',
              ne: 'सबैजना सहमत भएमा हामी भेटघाट शुक्रबार सारौँला।',
            },
          },
          {
            parts: [
              { text: 'Wir treffen uns im Park, ' },
              { text: 'es sei denn', tone: 'b' },
              { text: ', es fängt an zu regnen.' },
            ],
            gloss: {
              en: 'We are meeting in the park, unless it starts to rain.',
              ne: 'पानी पर्न नथालेमा हामी पार्कमै भेट्छौँ।',
            },
          },
          {
            parts: [
              { text: 'Ben redet über Wien, ' },
              { text: 'als hätte', tone: 'b' },
              { text: ' er dort zehn Jahre gelebt.' },
            ],
            gloss: {
              en: 'Ben talks about Vienna as if he had lived there for ten years.',
              ne: 'बेन भियनाबारे त्यहाँ दस वर्ष बसेको मान्छेजस्तै गरी कुरा गर्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Fahren wir morgen an den See?' },
            ],
            gloss: { en: 'Are we going to the lake tomorrow?', ne: 'भोलि तालतिर जाने हो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja klar — ' },
              { text: 'es sei denn', tone: 'b' },
              { text: ', es gibt ein Gewitter. ' },
              { text: 'Falls', tone: 'b' },
              { text: ' es ' },
              { text: 'regnet', tone: 'b' },
              { text: ', gehen wir ins Museum.' },
            ],
            gloss: { en: 'Sure — unless there is a storm. In case it rains, we will go to the museum.', ne: 'अँ पक्का — आँधीहुरी नआएसम्म। यदि पानी पर्‍यो भने म्युजियम जाऔँला।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use indem — "by -ing" — with the verb at the end to explain HOW something is done (Wir sparen Strom, indem wir das Licht ausschalten).',
        'Express results with sodass or so + adjective ..., dass ... (Der Film war so spannend, dass ich nicht schlafen konnte).',
        'Use falls/sofern for "in case/provided", es sei denn for "unless", and als ob + Konjunktiv II for "as if" with sharp B2 precision (Er tut so, als ob er nichts wüsste).',
      ],
      ne: [
        'कुनै काम "के गरेर" गरिन्छ भन्न indem + अन्त्यमा भर्ब चलाउनुहोस् (Wir sparen Strom, indem wir das Licht ausschalten)।',
        'नतिजा देखाउन sodass वा so + एड्जेक्टिभ ..., dass ... चलाउनुहोस् (Der Film war so spannend, dass ich nicht schlafen konnte)।',
        'शर्तमा falls/sofern/es sei denn र "जस्तै गरी" भन्न als ob + Konjunktiv II चलाउनुहोस् (Er tut so, als ob er nichts wüsste)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right B2 clause opener', ne: 'मिल्ने B2 क्लज शब्द छान्नुहोस्' },
        instruction: { en: 'Tap the connector that fits the exact meaning (method, result, condition, or unreal comparison).', ne: 'तरिका, नतिजा, शर्त वा तुलनाअनुसार मिल्ने शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Man lernt viele Wörter,',
          options: ['indem', 'falls'],
          circled: 'indem',
          after: 'man regelmäßig liest.',
        },
        slashItems: [
          { id: '077-s1', before: 'Es gab einen Stau,', options: ['sodass', 'indem', 'falls'], correct: 'sodass', after: 'wir zu spät ankamen.' },
          { id: '077-s2', before: 'Du bleibst gesund,', options: ['indem', 'sodass', 'als ob'], correct: 'indem', after: 'du genug schläfst und dich bewegst.' },
          { id: '077-s3', before: 'Sag mir bitte Bescheid,', options: ['falls', 'indem', 'sodass'], correct: 'falls', after: 'sich deine Pläne ändern.' },
          { id: '077-s4', before: 'Mia tut so,', options: ['als ob', 'sodass', 'sofern'], correct: 'als ob', after: 'sie mich gar nicht kennen würde.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Build indem and so ... dass clauses', ne: 'indem र so ... dass क्लज बनाउनुहोस्' },
        instruction: { en: 'Finish each sentence sending the conjugated verb to the very end.', ne: 'मुख्य भर्बलाई अन्त्यमा पठाएर प्रत्येक वाक्य पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Wir sparen Zeit,',
          cue: 'indem / wir / das Ticket online kaufen',
          answer: 'indem wir das Ticket online kaufen',
          after: '.',
        },
        transformItems: [
          {
            id: '077-t1',
            before: 'Lakshmi übt Aussprache,',
            cue: 'indem / sie / laut vorlesen',
            accepted: ['indem sie laut vorliest'],
            displayAnswer: 'indem sie laut vorliest',
            after: '.',
          },
          {
            id: '077-t2',
            before: 'Die Musik war so laut,',
            cue: 'dass / wir / nichts verstehen können (Prät.)',
            accepted: ['dass wir nichts verstehen konnten'],
            displayAnswer: 'dass wir nichts verstehen konnten',
            after: '.',
          },
          {
            id: '077-t3',
            before: 'Tobias hat das Fenster aufgelassen,',
            cue: 'sodass / es im Zimmer kalt werden (Perfekt)',
            accepted: ['sodass es im Zimmer kalt geworden ist', 'so dass es im Zimmer kalt geworden ist'],
            displayAnswer: 'sodass es im Zimmer kalt geworden ist',
            after: '.',
          },
          {
            id: '077-t4',
            before: 'Hannah findet schnell Anschluss,',
            cue: 'indem / sie / einem Sportverein beitreten',
            accepted: ['indem sie einem Sportverein beitritt'],
            displayAnswer: 'indem sie einem Sportverein beitritt',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Rewrite with falls, sofern, or als ob + Konj. II', ne: 'falls, sofern वा als ob + Konj. II मा लेख्नुहोस्' },
        instruction: { en: 'Use the exact cue and remember Konjunktiv II after als ob / als.', ne: 'सही संकेत प्रयोग गर्नुहोस् र als ob / als पछि Konjunktiv II राख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Sie sieht aus,',
          cue: 'als ob / sie / sehr müde sein',
          answer: 'als ob sie sehr müde wäre',
          after: '.',
        },
        transformItems: [
          {
            id: '077-t5',
            before: 'Er tut so,',
            cue: 'als ob / er / alles wissen',
            accepted: ['als ob er alles wüsste', 'als ob er alles wuesste', 'als ob er alles wissen würde', 'als ob er alles wissen wuerde'],
            displayAnswer: 'als ob er alles wüsste',
            after: '.',
          },
          {
            id: '077-t6',
            before: 'Sie lächelt,',
            cue: 'als (no ob!) / sie / ein Geheimnis haben',
            accepted: ['als hätte sie ein Geheimnis', 'als haette sie ein Geheimnis'],
            displayAnswer: 'als hätte sie ein Geheimnis',
            after: '.',
          },
          {
            id: '077-t7',
            before: 'Wir starten um zehn,',
            cue: 'sofern / alle pünktlich da sein',
            accepted: ['sofern alle pünktlich da sind', 'sofern alle puenktlich da sind'],
            displayAnswer: 'sofern alle pünktlich da sind',
            after: '.',
          },
          {
            id: '077-t8',
            before: 'Ich gehe heute joggen,',
            cue: 'es sei denn / es regnen',
            accepted: ['es sei denn, es regnet', 'es sei denn es regnet'],
            displayAnswer: 'es sei denn, es regnet',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '077-own',
      cue: {
        en: 'Write one German sentence explaining how you learn or live better using indem, or a result using sodass / so ... dass.',
        ne: 'indem, sodass वा so ... dass प्रयोग गरेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich verbessere mein Deutsch, indem ich jeden Tag zehn Minuten laut lese.',
      placeholder: {
        en: 'e.g. Ich lerne Deutsch, indem ich ...',
        ne: 'जस्तै: Ich lerne Deutsch, indem ich ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:indem|sodass|so\\s+dass|falls|sofern|als\\s+ob|es\\s+sei\\s+denn)\\b|\\bso\\b.+\\bdass\\b|\\bals\\s+(?:wäre|waere|hätte|haette|könnte|koennte|würde|wuerde|wüsste|wuesste|ginge|käme|kaeme|sähe|saehe|bliebe|täte|taete|spräche|spraeche|müsste|muesste|dürfte|duerfte|sollte|wollte)\\b'],
          ['\\b(?:ich|wir|man|er|sie|es|du|ihr|alle|der|die|das|ein|eine|mein|meine|unser|unsere)\\b'],
        ],
        minWords: 6,
        hint: {
          en: 'Include indem, sodass, so ... dass, falls, sofern, or als ob and send the clause verb to the end.',
          ne: 'indem, sodass, so ... dass, falls, sofern वा als ob राख्नुहोस् र क्लजको भर्ब अन्त्यमा पठाउनुहोस्।',
        },
        success: {
          en: 'Crisp B2 clause! That flows like a native speaker.',
          ne: 'एकदम प्रस्ट B2 क्लज! एकदम स्वाभाविक सुनियो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 078 — Subjektive Modalverben I: Vermutungen (muss, dürfte, könnte, mag)
  // =========================================================================
  {
    id: '078',
    number: 78,
    sectionId: 8,
    stage: 3,
    cefr: 'B2',
    deTitle: 'Subjektive Modalverben I: Vermutungen (muss, dürfte, könnte, mag)',
    enTitle: 'Modal verbs for guessing: how sure are you?',
    neTitle: 'अन्दाज लगाउने Modalverben: कति पक्का हुनुहुन्छ?',
    enSubtitle: 'Rank your certainty from 95% (muss) down to 50% (könnte/mag) and 0% (kann nicht) — for now AND the past!',
    neSubtitle: 'muss (पक्का), dürfte (धेरैजसो), könnte (हुन सक्छ) र kann nicht (हुनै सक्दैन) बाट अनुमानको स्तर देखाउनुहोस्।',
    patternPreview: 'Er muss im Büro sein (95%) · dürfte da sein (75%) · könnte da sein (50%) · muss es vergessen haben',
    sourceRef: 'B-Grammatik §1.2.2, C-Grammatik §1.2.2',
    thumbScene: 'thinking-pause',
    searchTerms: '078 78 b2 subjektive modalverben i: vermutungen (muss, dürfte, könnte, mag) modal verbs for guessing: how sure are you? अन्दाज लगाउने modalverben: कति पक्का हुनुहुन्छ? rank your certainty from 95% (muss) down to 50% (könnte/mag) and 0% (kann nicht) — for now and the past! muss (पक्का), dürfte (धेरैजसो), könnte (हुन सक्छ) र kann nicht (हुनै सक्दैन) बाट अनुमानको स्तर देखाउनुहोस्। er muss im büro sein (95%) · dürfte da sein (75%) · könnte da sein (50%) · muss es vergessen haben b-grammatik §1.2.2, c-grammatik §1.2.2',
    colorKey: {
      aLabel: {
        en: 'Certainty ladder (muss -> dürfte -> könnte -> kann nicht)',
        ne: 'पक्कापक्कीको स्तर (muss -> dürfte -> könnte)',
      },
      bLabel: {
        en: 'Past guesses (modal + Partizip II + haben/sein)',
        ne: 'विगतको अनुमान (muss ... gemacht haben)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Wie sicher bist du? muss · müsste · dürfte · könnte · kann nicht',
          en: 'Climb the modal certainty ladder from 95% down to 0%',
          ne: 'कति पक्का छ? ९५% (muss) देखि ०% (kann nicht) सम्मको स्तर',
        },
        explain: {
          en: 'Modal verbs do double duty in German: besides rules and wishes, they show how sure you feel about a guess — from muss (95% sure) to dürfte (75%), könnte/mag (50%), and kann nicht (0%).',
          ne: 'जर्मनमा Modalverben ले अनुमति वा रहर मात्र होइन, तपाईं कति पक्का हुनुहुन्छ भन्ने अनुमानको स्तर पनि देखाउँछन् — muss (पक्कै होला) देखि dürfte, könnte हुँदै kann nicht (हुनै सक्दैन) सम्म।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das Licht brennt — Jonas ' },
              {
                text: 'muss',
                tone: 'a',
                arrow: { en: '~95% almost sure', ne: '~९५% पक्कै होला' },
                pos: 'top',
                align: 'right',
              },
              { text: ' noch im Büro ' },
              {
                text: 'sein',
                tone: 'a',
                arrow: { en: 'plain verb at end', ne: 'सादा भर्ब अन्त्यमा' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The light is on — Jonas must still be in the office.',
              ne: 'बत्ती बलिरहेको छ — जोनस पक्कै अझै अफिसमै होला।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi antwortet nicht; sie ' },
              {
                text: 'könnte',
                tone: 'a',
                arrow: { en: '~50% maybe', ne: '~५०% हुन सक्छ' },
                pos: 'top',
                align: 'right',
              },
              { text: ' gerade im Kurs ' },
              { text: 'sein', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi is not replying; she might be in class right now.',
              ne: 'लक्ष्मीले रिप्लाई गरिनन्; उनी अहिले क्लासमा हुन सक्छिन्।',
            },
          },
        ],
        scene: 'thinking-pause',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'The German certainty ladder (present guesses)',
            ne: 'वर्तमान अनुमानको स्तर तालिका',
          },
          headers: [
            { label: { en: 'Modal', ne: 'मोडल भर्ब' }, tone: 'a' },
            { label: { en: 'Certainty', ne: 'पक्कापक्की' } },
            { label: { en: 'Everyday meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'muss ... sein', tone: 'a' }, { text: '~95%' }, { text: 'must be (almost sure)' }],
            [{ text: 'müsste ... sein', tone: 'a' }, { text: '~85%' }, { text: 'should logically be' }],
            [{ text: 'dürfte ... sein', tone: 'a' }, { text: '~75%' }, { text: 'is probably / very likely' }],
            [{ text: 'kann / könnte / mag ... sein', tone: 'a' }, { text: '~50%' }, { text: 'might / may be possible' }],
            [{ text: 'kann nicht ... sein', tone: 'a' }, { text: '~0%' }, { text: 'cannot possibly be!' }],
          ],
        },
        memo: {
          en: 'To guess "impossible!", use kann nicht (never muss nicht!): say "Das kann nicht stimmen!" ("That can\'t be right!"). In Nepali: पक्कै होला = muss, सायद होला = dürfte/könnte, हुनै सक्दैन = kann nicht!',
          ne: '"हुनै सक्दैन!" भन्न kann nicht चलाउनुहोस् (muss nicht होइन!): "Das kann nicht stimmen!" भन्नुहोस्। नेपालीमा पक्कै होला = muss, सायद होला = dürfte/könnte, हुनै सक्दैन = kann nicht!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die neue Kollegin ' },
              { text: 'mag', tone: 'a' },
              { text: ' ungefähr dreißig Jahre alt ' },
              { text: 'sein', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The new colleague may be around thirty years old.',
              ne: 'नयाँ सहकर्मी सायद तीस वर्षजतिकी होलिन्।',
            },
          },
          {
            parts: [
              { text: 'Das ' },
              { text: 'kann', tone: 'a' },
              { text: ' doch ' },
              { text: 'nicht', tone: 'a' },
              { text: ' wahr ' },
              { text: 'sein', tone: 'a' },
              { text: '!' },
            ],
            gloss: {
              en: 'That cannot possibly be true!',
              ne: 'त्यो त साँचो हुनै सक्दैन!',
            },
          },
          {
            parts: [
              { text: 'Nach dem langen Flug ' },
              { text: 'muss', tone: 'a' },
              { text: ' Frau Weber total erschöpft ' },
              { text: 'sein', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'After the long flight Ms. Weber must be completely exhausted.',
              ne: 'लामो फ्लाइटपछि श्रीमती वेबर पक्कै एकदमै थाकेकी होलिन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo bleibt denn Tobias? Es ist schon halb neun.' }],
            gloss: { en: 'Where is Tobias? It is already 8:30.', ne: 'टोबियास कहाँ अड्कियो? साढे आठ बजिसक्यो।' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Er ' },
              { text: 'könnte', tone: 'a' },
              { text: ' im Stau ' },
              { text: 'stehen', tone: 'a' },
              { text: ' — oder die S-Bahn hat mal wieder Verspätung.' },
            ],
            gloss: { en: 'He might be stuck in traffic — or the S-Bahn is delayed again.', ne: 'ऊ जाममा फसेको हुन सक्छ — वा S-Bahn फेरि ढिलो भयो होला।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'dürfte & müsste (immer im Konjunktiv II!)',
          en: 'Watch dürfte ("very likely") — it does NOT mean "allowed to" here!',
          ne: 'dürfte र müsste: सधैँ Konjunktiv II रूपमै आउँछन्!',
        },
        explain: {
          en: 'When guessing about today or the future, dürfte (~75% likely) and müsste (~85% logically expected) ALWAYS keep their Konjunktiv II form with an umlaut.',
          ne: 'आज वा भोलिको अनुमान लगाउँदा dürfte ("धेरैजसो होला") र müsste ("हुनुपर्ने हो") सधैँ Konjunktiv II (umlaut भएको) रूपमै प्रयोग हुन्छन्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Mit deinem guten Deutsch ' },
              {
                text: 'dürfte',
                tone: 'a',
                arrow: { en: 'likely (NOT allowed!)', ne: 'सायद होला (अनुमति होइन!)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' die Prüfung kein Problem ' },
              {
                text: 'sein',
                tone: 'a',
                arrow: { en: 'plain verb at end', ne: 'सादा भर्ब अन्त्यमा' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'With your good German, the exam should probably be no problem.',
              ne: 'तिम्रो राम्रो जर्मनले गर्दा परीक्षामा खासै समस्या नहोला।',
            },
          },
          {
            parts: [
              { text: 'Der ICE aus Köln ' },
              {
                text: 'müsste',
                tone: 'a',
                arrow: { en: '~85% logically due', ne: '~८५% आउनुपर्ने हो' },
                align: 'right',
              },
              { text: ' eigentlich gleich ' },
              { text: 'einfahren', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The ICE from Cologne should really be pulling in any moment.',
              ne: 'कोलोनबाट आउने ICE त अब ठ्याक्कै आउनुपर्ने हो।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'a',
        memo: {
          en: 'Huge B2 ear-opener: "Er darf kommen" = he is allowed to come (rule). "Er dürfte gleich kommen" = he is probably coming soon (75% guess!). Never drop the umlaut when guessing!',
          ne: 'याद राख्नुहोस्: "Er darf kommen" = उसलाई आउन अनुमति छ। तर "Er dürfte gleich kommen" = ऊ सायद अब आउने बेला भयो (अनुमान)! अनुमानमा सधैँ dürfte (उम्लाउटसहित) चलाउनुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die Reparatur ' },
              { text: 'dürfte', tone: 'a' },
              { text: ' nicht länger als eine Stunde ' },
              { text: 'dauern', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The repair should probably not take longer than an hour.',
              ne: 'मर्मत गर्न सायद एक घण्टाभन्दा बढी नलाग्ला।',
            },
          },
          {
            parts: [
              { text: 'Hannah ' },
              { text: 'müsste', tone: 'a' },
              { text: ' den Termin eigentlich schon ' },
              { text: 'kennen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Hannah should really already know the date.',
              ne: 'हानालाई त्यो मिति त पहिले नै थाहा हुनुपर्ने हो।',
            },
          },
          {
            parts: [
              { text: 'Am Wochenende ' },
              { text: 'dürfte', tone: 'a' },
              { text: ' es im Park ziemlich voll ' },
              { text: 'werden', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'On the weekend it will probably get quite crowded in the park.',
              ne: 'विकएन्डमा पार्कमा निकै भिड लाग्ला जस्तो छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie viel kostet ein gutes gebrauchtes Fahrrad hier?' }],
            gloss: { en: 'How much does a good used bike cost here?', ne: 'यहाँ राम्रो सेकेन्ड-ह्यान्ड साइकललाई कति पर्छ होला?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'So um die 200 Euro ' },
              { text: 'dürfte', tone: 'a' },
              { text: ' realistisch ' },
              { text: 'sein', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: 'Around 200 euros should probably be realistic.', ne: 'लगभग २०० युरोजति ठीकै होला।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Vermutungen über die Vergangenheit (Modal + Partizip II + haben/sein)',
          en: 'Guess about the PAST: Modal in Slot 2 + Partizip II + haben/sein at the end',
          ne: 'बितिसकेको कुराको अनुमान: Modal + Partizip II + haben/sein',
        },
        explain: {
          en: 'To guess about something that already happened, keep the modal in present/Konjunktiv II in Slot 2 and put Partizip II + haben/sein at the very end.',
          ne: 'पहिले नै भइसकेको कुराको अनुमान लगाउँदा दोस्रो ठाउँमा मोडल भर्ब (muss/dürfte/könnte) राख्नुहोस् अनि अन्त्यमा Partizip II + haben/sein राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ben ist nicht im Zug — er ' },
              {
                text: 'muss',
                tone: 'b',
                arrow: { en: 'modal stays present!', ne: 'मोडल वर्तमानमै!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' den Bus ' },
              {
                text: 'verpasst haben',
                tone: 'b',
                arrow: { en: 'Partizip II + haben', ne: 'विगत: Partizip II + haben' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Ben is not on the train — he must have missed the bus.',
              ne: 'बेन ट्रेनमा छैन — उसको बस पक्कै छुटेको हुनुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Der Schreibtisch ist leer — Lena ' },
              {
                text: 'dürfte',
                tone: 'b',
                arrow: { en: 'probably (75%)', ne: 'धेरैजसो होला' },
                pos: 'top',
                align: 'right',
              },
              { text: ' schon nach Hause ' },
              {
                text: 'gegangen sein',
                tone: 'b',
                arrow: { en: 'motion -> sein!', ne: 'हिँडडुल -> sein!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The desk is empty — Lena has probably already gone home.',
              ne: 'डेस्क खाली छ — लेना सायद घर गइसकेकी होलिन्।',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Present guess vs. Past guess',
            ne: 'वर्तमान अनुमान र विगतको अनुमान',
          },
          headers: [
            { label: { en: 'Time', ne: 'समय' } },
            { label: { en: 'Slot 2 (Modal)', ne: 'ठाउँ २ (मोडल)' }, tone: 'a' },
            { label: { en: 'End of sentence', ne: 'वाक्यको अन्त्य' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Now' }, { text: 'Er muss / dürfte / könnte', tone: 'a' }, { text: '... es wissen.', tone: 'a' }],
            [{ text: 'Past (haben)' }, { text: 'Er muss / dürfte / könnte', tone: 'a' }, { text: '... es vergessen haben.', tone: 'b' }],
            [{ text: 'Past (sein)' }, { text: 'Sie muss / dürfte / könnte', tone: 'a' }, { text: '... schon abgereist sein.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Never say "Er musste den Bus verpassen" when guessing! "musste" means he was forced to. For a past guess, ALWAYS say "Er muss den Bus verpasst haben."',
          ne: 'अनुमान लगाउँदा "Er musste den Bus verpassen" नभन्नुहोस् (त्यो त बाध्यता हुन्छ)। विगतको अनुमानमा सधैँ "Er muss den Bus verpasst haben" भन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die Straße ist ganz weiß — es ' },
              { text: 'muss', tone: 'b' },
              { text: ' in der Nacht ' },
              { text: 'geschneit haben', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The street is completely white — it must have snowed during the night.',
              ne: 'सडक पूरै सेतो छ — राति पक्कै हिउँ परेको हुनुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Ich finde mein Ladegerät nicht; ich ' },
              { text: 'könnte', tone: 'b' },
              { text: ' es im Café ' },
              { text: 'liegen gelassen haben', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'I cannot find my charger; I might have left it at the café.',
              ne: 'मेरो चार्जर भेटिएन; सायद क्याफेमै छुटाएको हुन सक्छु।',
            },
          },
          {
            parts: [
              { text: 'Das ' },
              { text: 'kann', tone: 'b' },
              { text: ' unmöglich ein Zufall ' },
              { text: 'gewesen sein', tone: 'b' },
              { text: '!' },
            ],
            gloss: {
              en: 'That cannot possibly have been a coincidence!',
              ne: 'त्यो संयोग मात्र त हुनै सक्दैन!',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Warum steht die Haustür offen?' }],
            gloss: { en: 'Why is the front door standing open?', ne: 'मुख्य ढोका किन खुला छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Lukas ' },
              { text: 'muss', tone: 'b' },
              { text: ' ' },
              { text: 'vergessen haben', tone: 'b' },
              { text: ', sie richtig zuzuziehen.' },
            ],
            gloss: { en: 'Lukas must have forgotten to pull it shut properly.', ne: 'लुकासले राम्ररी ढोका लगाउन पक्कै बिर्सेको हुनुपर्छ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use modal verbs to rate how sure you are: muss ~95%, müsste ~85%, dürfte ~75%, könnte/mag ~50%, kann nicht ~0% (Er muss noch im Büro sein).',
        'Keep dürfte and müsste in Konjunktiv II when guessing — dürfte means "probably", not "allowed to" (Das dürfte kein Problem sein).',
        'For past guesses, keep the modal in Slot 2 and put Partizip II + haben/sein at the end (Er muss den Bus verpasst haben).',
      ],
      ne: [
        'अनुमानको स्तर देखाउन muss ~९५%, müsste ~८५%, dürfte ~७५%, könnte/mag ~५०% र kann nicht ~०% चलाउनुहोस् (Er muss noch im Büro sein)।',
        'अनुमानमा dürfte र müsste सधैँ Konjunktiv II रूपमै रहन्छन् — यहाँ dürfte को अर्थ "धेरैजसो होला" हो (Das dürfte kein Problem sein)।',
        'विगतको अनुमानमा दोस्रो ठाउँमा मोडल र अन्त्यमा Partizip II + haben/sein राख्नुहोस् (Er muss den Bus verpasst haben)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Match the certainty level', ne: 'अनुमानको स्तरअनुसार मोडल छान्नुहोस्' },
        instruction: { en: 'Tap the modal verb that matches the certainty hint in brackets.', ne: 'कोष्ठकमा दिएको पक्कापक्कीको स्तरअनुसार मिल्ने मोडल छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Jonas ist sicher da (~95%): Er',
          options: ['muss', 'könnte'],
          circled: 'muss',
          after: 'im Büro sein.',
        },
        slashItems: [
          { id: '078-s1', before: 'Sehr wahrscheinlich (~75%): Das', options: ['dürfte', 'darf', 'kann nicht'], correct: 'dürfte', after: 'kein Problem sein.' },
          { id: '078-s2', before: 'Vielleicht (~50%): Mia', options: ['könnte', 'muss', 'dürfte'], correct: 'könnte', after: 'noch schlafen.' },
          { id: '078-s3', before: 'Unmöglich (~0%): Das', options: ['kann nicht', 'muss nicht', 'dürfte'], correct: 'kann nicht', after: 'wahr sein!' },
          { id: '078-s4', before: 'Ziemlich sicher (~85%): Der Brief', options: ['müsste', 'mag', 'kann nicht'], correct: 'müsste', after: 'heute ankommen.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Turn adverbs into subjective modals (present)', ne: 'अनुमानलाई मोडल भर्बमा बदल्नुहोस् (वर्तमान)' },
        instruction: { en: 'Rewrite each guess using the modal verb in the cue.', ne: 'संकेतको मोडल भर्ब प्रयोग गरेर वर्तमान अनुमान लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Wahrscheinlich ist Lena krank. -> Lena',
          cue: 'dürfen / krank sein',
          answer: 'dürfte krank sein',
          after: '.',
        },
        transformItems: [
          {
            id: '078-t1',
            before: 'Bestimmt ist er zu Hause. -> Er',
            cue: 'müssen / zu Hause sein',
            accepted: ['muss zu Hause sein', 'muss zuhause sein'],
            displayAnswer: 'muss zu Hause sein',
            after: '.',
          },
          {
            id: '078-t2',
            before: 'Vermutlich dauert das nicht lange. -> Das',
            cue: 'dürfen / nicht lange dauern',
            accepted: ['dürfte nicht lange dauern', 'duerfte nicht lange dauern', 'dürfte nicht lang dauern', 'duerfte nicht lang dauern'],
            displayAnswer: 'dürfte nicht lange dauern',
            after: '.',
          },
          {
            id: '078-t3',
            before: 'Vielleicht stimmt die Adresse. -> Die Adresse',
            cue: 'können (Konj. II) / stimmen',
            accepted: ['könnte stimmen', 'koennte stimmen'],
            displayAnswer: 'könnte stimmen',
            after: '.',
          },
          {
            id: '078-t4',
            before: 'Das ist unmöglich richtig! -> Das',
            cue: 'können + nicht / richtig sein',
            accepted: ['kann nicht richtig sein'],
            displayAnswer: 'kann nicht richtig sein',
            after: '!',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build past guesses (Partizip II + haben/sein)', ne: 'विगतको अनुमान बनाउनुहोस् (Partizip II + haben/sein)' },
        instruction: { en: 'Complete each past guess with modal + Partizip II + haben or sein.', ne: 'मोडल + Partizip II + haben वा sein राखेर विगतको अनुमान लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Er',
          cue: 'müssen / den Bus verpassen',
          answer: 'muss den Bus verpasst haben',
          after: '.',
        },
        transformItems: [
          {
            id: '078-t5',
            before: 'Lakshmi',
            cue: 'dürfen / schon ankommen (Vergangenheit)',
            accepted: ['dürfte schon angekommen sein', 'duerfte schon angekommen sein'],
            displayAnswer: 'dürfte schon angekommen sein',
            after: '.',
          },
          {
            id: '078-t6',
            before: 'Jonas',
            cue: 'können (Konj. II) / seinen Schlüssel vergessen',
            accepted: ['könnte seinen Schlüssel vergessen haben', 'koennte seinen Schluessel vergessen haben'],
            displayAnswer: 'könnte seinen Schlüssel vergessen haben',
            after: '.',
          },
          {
            id: '078-t7',
            before: 'Es',
            cue: 'müssen / in der Nacht regnen',
            accepted: ['muss in der Nacht geregnet haben'],
            displayAnswer: 'muss in der Nacht geregnet haben',
            after: '.',
          },
          {
            id: '078-t8',
            before: 'Tobias',
            cue: 'müssen (Konj. II) / den Zug noch erreichen',
            accepted: ['müsste den Zug noch erreicht haben', 'muesste den Zug noch erreicht haben'],
            displayAnswer: 'müsste den Zug noch erreicht haben',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '078-own',
      cue: {
        en: 'Write one German guess about where a friend is right now or what happened earlier using muss, dürfte, könnte, or müsste.',
        ne: 'muss, dürfte, könnte वा müsste प्रयोग गरेर कुनै साथी अहिले कहाँ छ वा अघि के भयो होला भनेर एउटा अनुमान लेख्नुहोस्।',
      },
      example: 'Jonas antwortet nicht — er dürfte noch im Meeting sein.',
      placeholder: {
        en: 'e.g. Mein Freund dürfte schon ...',
        ne: 'जस्तै: Mein Freund dürfte schon ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:muss|musst|müssen|muessen|müsste|muesste|müsstest|muesstest|müssten|muessten|dürfte|duerfte|dürftest|duerftest|dürften|duerften|könnte|koennte|könntest|koenntest|könnten|koennten|mag|magst|mögen|moegen|kann\\s+nicht|kannst\\s+nicht|können\\s+nicht|koennen\\s+nicht)\\b'],
          ['(?:^|\\s)(?!müssen|muessen|müssten|muessten|dürften|duerften|könnten|koennten|können|koennen|mögen|moegen|morgen|gestern)[a-zäöüß]{2,}(?:en|eln|ern)(?=$|\\s*[.,!?;:—]|\\s+(?:muss|musst|müssen|muessen|müsste|muesste|dürfte|duerfte|könnte|koennte|mag|kann|können|mit|von|bei|für|fuer|in|an|auf|zu|als|wie)\\b)|\\b(?:sein|tun)(?=$|\\s*[.,!?;:—]|\\s+(?:muss|musst|müssen|muessen|müsste|muesste|dürfte|duerfte|könnte|koennte|mag|kann|können|mit|von|bei|für|fuer|in|an|auf|zu|als|wie)\\b)'],
        ],
        minWords: 5,
        hint: {
          en: 'Use muss, müsste, dürfte, könnte, mag, or kann nicht with a verb (or Partizip II + haben/sein) at the end.',
          ne: 'muss, müsste, dürfte, könnte, mag वा kann nicht राखेर अन्त्यमा सादा भर्ब (वा Partizip II + haben/sein) राख्नुहोस्।',
        },
        success: {
          en: 'Spot-on German guess! You nailed the nuance.',
          ne: 'एकदम मिल्दो अनुमान! भाव ठ्याक्कै समात्नुभयो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 079 — Subjektive Modalverben II: Weitergabe von Infos (sollen & wollen)
  // =========================================================================
  {
    id: '079',
    number: 79,
    sectionId: 8,
    stage: 3,
    cefr: 'B2',
    deTitle: 'Subjektive Modalverben II: Weitergabe von Infos (sollen & wollen)',
    enTitle: 'Reporting hearsay (sollen) vs. skeptical self-claims (wollen)',
    neTitle: 'सुनेको कुरा (sollen = रे!) र कसैको आफ्नै दाबी (wollen)',
    enSubtitle: 'Use sollen for \'people say...\' and wollen when someone claims something about themselves that you doubt.',
    neSubtitle: 'अरूबाट सुनेको कुरामा sollen (\'...छ रे\') र कसैले आफैँबारे गरेको पत्याउन गाह्रो दाबीमा wollen चलाउनुहोस्।',
    patternPreview: 'Das Restaurant soll fantastisch sein. · Er will das Buch selbst geschrieben haben.',
    sourceRef: 'B-Grammatik §1.2.2, C-Grammatik §1.2.2',
    thumbScene: 'opinion-table-chat',
    searchTerms: '079 79 b2 subjektive modalverben ii: weitergabe von infos (sollen & wollen) reporting hearsay (sollen) vs. skeptical self-claims (wollen) सुनेको कुरा (sollen = रे!) र कसैको आफ्नै दाबी (wollen) use sollen for \'people say...\' and wollen when someone claims something about themselves that you doubt. अरूबाट सुनेको कुरामा sollen (\'...छ रे\') र कसैले आफैँबारे गरेको पत्याउन गाह्रो दाबीमा wollen चलाउनुहोस्। das restaurant soll fantastisch sein. · er will das buch selbst geschrieben haben. b-grammatik §1.2.2, c-grammatik §1.2.2',
    colorKey: {
      aLabel: {
        en: "sollen = others say ('supposedly')",
        ne: "sollen = अरू भन्छन् ('...रे!')",
      },
      bLabel: {
        en: 'wollen = person claims (with doubt!)',
        ne: 'wollen = ऊ आफैँ भन्छ (पत्याउन गाह्रो!)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'sollen = Man sagt, dass ... (Hörensagen)',
          en: 'Pass on news or rumors without promising they are true using sollen',
          ne: 'अरूबाट सुनेको वा पढेको कुरा सुनाउन sollen ("... रे!") चलाउनुहोस्',
        },
        explain: {
          en: 'Use sollen + plain verb (or Partizip II + haben/sein for the past) to report something you heard or read from others without guaranteeing it yourself.',
          ne: 'अरूले भनेको वा समाचारमा पढेको कुरा आफ्नो जिम्मा नलिई सुनाउन sollen + सादा भर्ब (अनि बितेको कुरामा Partizip II + haben/sein) चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das neue nepalesische Restaurant ' },
              {
                text: 'soll',
                tone: 'a',
                arrow: { en: 'people say (hearsay)', ne: 'अरू भन्छन् ("रे!")' },
                pos: 'top',
                align: 'right',
              },
              { text: ' fantastisch ' },
              {
                text: 'sein',
                tone: 'a',
                arrow: { en: 'plain verb at end', ne: 'सादा भर्ब अन्त्यमा' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'People say the new Nepali restaurant is fantastic.',
              ne: 'त्यो नयाँ नेपाली रेस्टुरेन्ट दामी छ रे!',
            },
          },
          {
            parts: [
              { text: 'Lukas ' },
              {
                text: 'soll',
                tone: 'a',
                arrow: { en: 'I heard that ...', ne: 'सुनेअनुसार ...' },
                pos: 'top',
                align: 'right',
              },
              { text: ' die Prüfung mit Bestnote ' },
              {
                text: 'bestanden haben',
                tone: 'a',
                arrow: { en: 'past hearsay', ne: 'विगतको सुनेको कुरा' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Word is that Lukas passed the exam with top marks.',
              ne: 'लुकासले एकदम राम्रो अङ्क ल्याएर परीक्षा पास गर्‍यो रे।',
            },
          },
        ],
        scene: 'restaurant-table',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Hearsay with sollen — present & past',
            ne: 'sollen बाट सुनेको कुरा — वर्तमान र विगत',
          },
          headers: [
            { label: { en: 'Time', ne: 'समय' } },
            { label: { en: 'Pattern', ne: 'ढाँचा' }, tone: 'a' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'Now' }, { text: 'Der Film soll super sein.', tone: 'a' }, { text: 'People say the movie is great.' }],
            [{ text: 'Past (haben)' }, { text: 'Er soll gekündigt haben.', tone: 'a' }, { text: 'People say he quit his job.' }],
            [{ text: 'Past (sein)' }, { text: 'Sie soll nach Wien gezogen sein.', tone: 'a' }, { text: 'People say she moved to Vienna.' }],
          ],
        },
        memo: {
          en: 'Pure Nepali magic! Nepali has the exact 1-syllable hearsay word "रे" ("त्यो रेस्टुरेन्ट दामी छ रे!"). German subjective sollen IS literally Nepali "रे": "Das Restaurant soll toll sein!"',
          ne: 'नेपाली र जर्मनको अचम्मको मिलन! नेपालीमा सुनेको कुरामा राख्ने "रे" ("त्यो रेस्टुरेन्ट दामी छ रे!") नै जर्मनको sollen हो: "Das Restaurant soll toll sein!"',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Der Sommer in diesem Jahr ' },
              { text: 'soll', tone: 'a' },
              { text: ' besonders heiß ' },
              { text: 'werden', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'This year\'s summer is supposedly going to be especially hot.',
              ne: 'यसपालिको गर्मी विशेष चर्को हुन्छ रे।',
            },
          },
          {
            parts: [
              { text: 'In der Altstadt ' },
              { text: 'soll', tone: 'a' },
              { text: ' ein neues Kino ' },
              { text: 'eröffnet haben', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'They say a new cinema has opened in the old town.',
              ne: 'पुरानो सहरतिर नयाँ सिनेमा हल खुलेको छ रे।',
            },
          },
          {
            parts: [
              { text: 'Die Mieten in Leipzig ' },
              { text: 'sollen', tone: 'a' },
              { text: ' stark ' },
              { text: 'gestiegen sein', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Rents in Leipzig are said to have risen sharply.',
              ne: 'लाइपजिगमा कोठाभाडा ह्वात्तै बढेको छ रे।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Warst du schon in der neuen Ausstellung im Stadtmuseum?' }],
            gloss: { en: 'Have you been to the new exhibition at the city museum yet?', ne: 'सिटी म्युजियमको नयाँ प्रदर्शनीमा गइसक्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Noch nicht, aber sie ' },
              { text: 'soll', tone: 'a' },
              { text: ' sich wirklich ' },
              { text: 'lohnen', tone: 'a' },
              { text: '!' },
            ],
            gloss: { en: 'Not yet, but people say it is really worth seeing!', ne: 'अझै छैन, तर हेर्न लायकको छ रे!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'wollen = Er/Sie behauptet selbst ... (mit Zweifel!)',
          en: 'Report a sketchy self-claim with wollen ("claims to ...")',
          ne: 'कसैले आफैँबारे गरेको पत्याउन गाह्रो दाबीमा wollen',
        },
        explain: {
          en: 'Use wollen + plain verb (often past: Partizip II + haben/sein) when the subject claims something about THEMSELVES — and you strongly doubt it.',
          ne: 'वाक्यको कर्ताले आफैँबारे केही ठूलो दाबी गर्छ तर तपाईंलाई पत्यार लाग्दैन भने wollen (+ सादा भर्ब वा Partizip II + haben/sein) चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Zeuge ' },
              {
                text: 'will',
                tone: 'b',
                arrow: { en: 'he claims (doubt!)', ne: 'ऊ दाबी गर्छ (शङ्का!)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' den Einbrecher genau ' },
              {
                text: 'gesehen haben',
                tone: 'b',
                arrow: { en: 'past self-claim', ne: 'विगतको दाबी' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The witness claims to have seen the burglar clearly (though I doubt it).',
              ne: 'साक्षीले चोरलाई प्रस्ट देखेँ भनेर दाबी गर्छ (तर पत्याउन गाह्रो छ)।',
            },
          },
          {
            parts: [
              { text: 'Er ' },
              {
                text: 'will',
                tone: 'b',
                arrow: { en: 'says about himself', ne: 'आफैँबारे भन्छ' },
                pos: 'top',
                align: 'right',
              },
              { text: ' das ganze Buch allein ' },
              {
                text: 'geschrieben haben',
                tone: 'b',
                arrow: { en: 'Partizip II + haben', ne: 'विगत: Partizip II + haben' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'He claims he wrote the entire book by himself.',
              ne: 'उसले पूरै किताब आफैँले एक्लै लेखेँ भन्छ (पत्यार लाग्दैन)।',
            },
          },
        ],
        scene: 'opinion-table-chat',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'sollen vs. wollen — who is the source?',
            ne: 'sollen र wollen — कुरा कसले भन्यो?',
          },
          headers: [
            { label: { en: 'Modal', ne: 'मोडल' } },
            { label: { en: 'Who said it?', ne: 'कसले भन्यो?' } },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'sollen', tone: 'a' }, { text: 'Other people / press' }, { text: 'Er soll sehr reich sein.' }],
            [{ text: 'wollen', tone: 'b' }, { text: 'He himself (you doubt it!)' }, { text: 'Er will sehr reich sein.' }],
          ],
        },
        memo: {
          en: 'Spot the difference in one glance: "Er soll in Paris gelebt haben" = people say he lived in Paris. "Er will in Paris gelebt haben" = HE claims he lived in Paris, and you raise an eyebrow!',
          ne: 'फरक एकै नजरमा चिन्नुहोस्: "Er soll in Paris gelebt haben" = ऊ पेरिसमा बस्यो रे (अरू भन्छन्)। "Er will in Paris gelebt haben" = ऊ आफैँ पेरिसमा बसेँ भन्छ (तर तपाईंलाई पत्यार छैन)!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Der Politiker ' },
              { text: 'will', tone: 'b' },
              { text: ' von dem Skandal nichts ' },
              { text: 'gewusst haben', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The politician claims to have known nothing about the scandal.',
              ne: 'नेताले आफूलाई त्यो काण्डबारे केही थाहा नभएको दाबी गर्छन्।',
            },
          },
          {
            parts: [
              { text: 'Tobias ' },
              { text: 'will', tone: 'b' },
              { text: ' gestern einen Marathon ' },
              { text: 'gelaufen sein', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Tobias claims he ran a marathon yesterday.',
              ne: 'टोबियास हिजो म्याराथन दौडिएँ भन्छ (खोइ के हो!)।',
            },
          },
          {
            parts: [
              { text: 'Die Nachbarin ' },
              { text: 'will', tone: 'b' },
              { text: ' nachts seltsame Geräusche ' },
              { text: 'gehört haben', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The neighbor claims to have heard strange noises at night.',
              ne: 'छिमेकीले राति अनौठो आवाज सुनेँ भनेर दाबी गर्छिन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du gehört, was Ben erzählt?' }],
            gloss: { en: 'Did you hear what Ben is telling everyone?', ne: 'बेनले के गफ दिँदै छ सुन्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, er ' },
              { text: 'will', tone: 'b' },
              { text: ' Deutsch in drei Wochen ' },
              { text: 'gelernt haben', tone: 'b' },
              { text: " — wer's glaubt!" },
            ],
            gloss: { en: 'Yes, he claims he learned German in three weeks — yeah right!', ne: 'अँ, उसले तीन हप्तामै जर्मन सिकेँ भन्छ — कसले पत्याउँछ!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Grundbedeutung vs. subjektive Bedeutung erkennen',
          en: 'Tell normal sollen/wollen apart from hearsay/claims in seconds',
          ne: 'सामान्य अर्थ र सुनेको/दाबीको अर्थ कसरी छुट्याउने?',
        },
        explain: {
          en: 'Two quick clues tell you instantly: context (nobody orders you to be rich!) and past form (Partizip II + haben/sein at the end is ALWAYS hearsay or a claim).',
          ne: 'दुईवटा सजिलो सङ्केतले तुरुन्तै छुट्टिन्छ: सन्दर्भ (कसैले धनी होऊ भनेर आदेश दिँदैन!) अनि अन्त्यमा Partizip II + haben/sein आएमा त्यो सधैँ सुनेको कुरा वा दाबी नै हुन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Herr Klein ' },
              {
                text: 'soll',
                tone: 'a',
                arrow: { en: 'context = rumor', ne: 'सन्दर्भ = सुनेको कुरा' },
                pos: 'top',
                align: 'right',
              },
              { text: ' fünf Sprachen fließend ' },
              {
                text: 'sprechen',
                tone: 'a',
                arrow: { en: 'ability, not an order!', ne: 'क्षमता, आदेश होइन!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'People say Mr. Klein speaks five languages fluently.',
              ne: 'श्री क्लाइन पाँचवटा भाषा खर्रर बोल्छन् रे।',
            },
          },
          {
            parts: [
              { text: 'Sie ' },
              {
                text: 'will',
                tone: 'b',
                arrow: { en: 'claims (doubt)', ne: 'दाबी (शङ्का)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' die E-Mail schon ' },
              {
                text: 'geschickt haben',
                tone: 'b',
                arrow: { en: 'past verb = 100% claim!', ne: 'पक्का दाबीको चिन्ह!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'She claims she already sent the email.',
              ne: 'उनले इमेल पठाइसकेँ भनेर दाबी गर्छिन्।',
            },
          },
        ],
        scene: 'phone-call',
        sceneTone: 'a',
        memo: {
          en: 'Whenever you see "soll / will + ... + Partizip II + haben/sein", it is 100% subjective (hearsay or self-claim)! Normal wishes/orders never take Partizip II + haben/sein at the end.',
          ne: 'वाक्यको अन्त्यमा "Partizip II + haben/sein" देख्नेबित्तिकै बुझिहाल्नुहोस् — त्यो १००% सुनेको कुरा (soll) वा आफ्नै दाबी (will) नै हो, सामान्य आदेश वा इच्छा होइन!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Hannah ' },
              { text: 'soll', tone: 'a' },
              { text: ' morgen früh pünktlich um acht im Büro ' },
              { text: 'sein', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Hannah is supposed to be in the office right at eight tomorrow morning. (instruction)',
              ne: 'हाना भोलि बिहान ठ्याक्कै आठ बजे अफिसमा पुग्नुपर्छ। (आदेश)',
            },
          },
          {
            parts: [
              { text: 'Hannah ' },
              { text: 'soll', tone: 'a' },
              { text: ' heute Morgen schon um sieben ' },
              { text: 'angekommen sein', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'People say Hannah already arrived at seven this morning. (hearsay)',
              ne: 'हाना आज बिहान सातै बजे आइपुगिन् रे। (सुनेको कुरा)',
            },
          },
          {
            parts: [
              { text: 'Der neue Chef ' },
              { text: 'soll', tone: 'a' },
              { text: ' sehr fair und geduldig ' },
              { text: 'sein', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'People say the new boss is very fair and patient.',
              ne: 'नयाँ बोस एकदमै निष्पक्ष र धैर्यवान् छन् रे।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Stimmt es, dass die Firma nach München umzieht?' },
            ],
            gloss: { en: 'Is it true that the company is moving to Munich?', ne: 'कम्पनी म्युनिख सर्दै छ रे, साँचो हो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Offiziell weiß noch niemand etwas, aber der Vorstand ' },
              { text: 'soll', tone: 'a' },
              { text: ' schon Büros ' },
              { text: 'besichtigt haben', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: 'Nobody knows officially yet, but the board is said to have already viewed offices.', ne: 'आधिकारिक त कसैलाई थाहा छैन, तर बोर्डले अफिसहरू हेरिसक्यो रे।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use sollen to report hearsay or news from other people without guaranteeing it — just like Nepali "रे" (Das Restaurant soll fantastisch sein).',
        'Use wollen when someone makes a doubtful claim about themselves (Der Zeuge will den Einbrecher gesehen haben).',
        'For past rumors or claims, put Partizip II + haben/sein at the end — a 100% signal of subjective meaning (Er soll gekündigt haben).',
      ],
      ne: [
        'अरूबाट सुनेको वा पढेको कुरा सुनाउन sollen चलाउनुहोस् — ठ्याक्कै नेपालीको "रे" जस्तै (Das Restaurant soll fantastisch sein)।',
        'कसैले आफैँबारे गरेको पत्याउन गाह्रो दाबीमा wollen चलाउनुहोस् (Der Zeuge will den Einbrecher gesehen haben)।',
        'विगतको सुनेको कुरा वा दाबीमा अन्त्यमा Partizip II + haben/sein राख्नुहोस् (Er soll gekündigt haben)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Hearsay (sollen) or self-claim (wollen)?', ne: 'सुनेको कुरा (sollen) कि आफ्नै दाबी (wollen)?' },
        instruction: { en: 'Choose sollen for what others say and wollen for a person\'s own doubtful claim.', ne: 'अरूले भनेको कुरामा sollen र कसैको आफ्नै शङ्कास्पद दाबीमा wollen छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Alle sagen es: Der neue Film',
          options: ['soll', 'will'],
          circled: 'soll',
          after: 'großartig sein.',
        },
        slashItems: [
          { id: '079-s1', before: 'In der Zeitung steht: Das Konzert', options: ['soll', 'will'], correct: 'soll', after: 'ausverkauft sein.' },
          { id: '079-s2', before: 'Er behauptet es selbst: Er', options: ['will', 'soll'], correct: 'will', after: 'früher Profi-Fußballer gewesen sein.' },
          { id: '079-s3', before: 'Kollegen erzählen: Die neue Chefin', options: ['soll', 'will'], correct: 'soll', after: 'sehr freundlich sein.' },
          { id: '079-s4', before: 'Der Verdächtige behauptet: Er', options: ['will', 'soll'], correct: 'will', after: 'zur Tatzeit zu Hause gewesen sein.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Basic meaning or subjective meaning?', ne: 'सामान्य अर्थ हो कि सुनेको/दाबीको अर्थ?' },
        instruction: { en: 'Decide what each sentence really means from context and verb form.', ne: 'सन्दर्भ र भर्ब रूप हेरेर प्रत्येक वाक्यको सही अर्थ छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '"Er soll sehr reich sein." ->',
          options: ['Gerücht (man sagt)', 'Auftrag (er muss)'],
          circled: 'Gerücht (man sagt)',
          after: '',
        },
        slashItems: [
          { id: '079-s5', before: '"Sie will den Minister getroffen haben." ->', options: ['eigene Behauptung (Zweifel)', 'ihr Wunsch'], correct: 'eigene Behauptung (Zweifel)', after: '' },
          { id: '079-s6', before: '"Du sollst das Paket heute abholen." ->', options: ['Auftrag / Bitte', 'Gerücht'], correct: 'Auftrag / Bitte', after: '' },
          { id: '079-s7', before: '"Das Café soll letzte Woche geschlossen haben." ->', options: ['Gerücht (man sagt)', 'Auftrag'], correct: 'Gerücht (man sagt)', after: '' },
          { id: '079-s8', before: '"Lakshmi will nächstes Jahr in Wien studieren." ->', options: ['Plan / Wunsch', 'Zweifel an ihrer Aussage'], correct: 'Plan / Wunsch', after: '' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Rewrite rumors & claims with sollen / wollen', ne: 'sollen र wollen राखेर वाक्य बदल्नुहोस्' },
        instruction: { en: 'Transform each cue into a crisp German sentence (watch past Partizip II + haben/sein!).', ne: 'संकेतलाई sollen वा wollen प्रयोग गरेर जर्मन वाक्यमा बदल्नुहोस् (विगतमा Partizip II + haben/sein नबिर्सनुहोस्)।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Man sagt, das Buch ist spannend. -> Das Buch',
          cue: 'sollen / spannend sein',
          answer: 'soll spannend sein',
          after: '.',
        },
        transformItems: [
          {
            id: '079-t1',
            before: 'Man sagt, das Wetter wird schön. -> Das Wetter',
            cue: 'sollen / schön werden',
            accepted: ['soll schön werden', 'soll schoen werden'],
            displayAnswer: 'soll schön werden',
            after: '.',
          },
          {
            id: '079-t2',
            before: 'Man hört, Jonas hat einen neuen Job gefunden. -> Jonas',
            cue: 'sollen / einen neuen Job finden (Vergangenheit)',
            accepted: ['soll einen neuen Job gefunden haben'],
            displayAnswer: 'soll einen neuen Job gefunden haben',
            after: '.',
          },
          {
            id: '079-t3',
            before: 'Er behauptet, er hat das selbst gebaut. -> Er',
            cue: 'wollen / das selbst bauen (Vergangenheit)',
            accepted: ['will das selbst gebaut haben'],
            displayAnswer: 'will das selbst gebaut haben',
            after: '.',
          },
          {
            id: '079-t4',
            before: 'Sie behauptet, sie ist nie dort gewesen. -> Sie',
            cue: 'wollen / nie dort sein (Vergangenheit)',
            accepted: ['will nie dort gewesen sein'],
            displayAnswer: 'will nie dort gewesen sein',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '079-own',
      cue: {
        en: 'Write one German sentence passing on something you heard about a place, movie, or person using sollen (or a doubtful claim with wollen).',
        ne: 'कुनै ठाउँ, फिल्म वा मान्छेबारे सुनेको कुरा sollen (वा दाबी wollen) प्रयोग गरेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Das neue Café in der Innenstadt soll richtig guten Kuchen haben.',
      placeholder: {
        en: 'e.g. Der neue Film soll ...',
        ne: 'जस्तै: Der neue Film soll ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:soll|sollst|sollen|sollt|will|willst|wollen|wollt)\\b'],
          ['(?:^|\\s)(?!sollen|wollen|morgen|gestern)[a-zäöüß]{2,}(?:en|eln|ern)(?=$|\\s*[.,!?;:—]|\\s+(?:soll|sollen|will|wollen)\\b)|\\b(?:sein|tun)(?=$|\\s*[.,!?;:—]|\\s+(?:soll|sollen|will|wollen)\\b)'],
        ],
        minWords: 5,
        hint: {
          en: 'Use soll/sollen (hearsay) or will/wollen (self-claim) plus a verb (or Partizip II + haben/sein) at the end.',
          ne: 'soll/sollen वा will/wollen राखेर अन्त्यमा सादा भर्ब (वा Partizip II + haben/sein) राख्नुहोस्।',
        },
        success: {
          en: 'Natural hearsay! You just used German "रे" like a pro.',
          ne: 'एकदम स्वाभाविक! जर्मन "रे" एकदम मज्जाले चलाउनुभयो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 080 — Partizip I & Partizip II als Adjektive
  // =========================================================================
  {
    id: '080',
    number: 80,
    sectionId: 8,
    stage: 3,
    cefr: 'B2',
    deTitle: 'Partizip I & Partizip II als Adjektive',
    enTitle: 'Turning verbs into active (-end) & finished describing words',
    neTitle: 'भर्बबाट एड्जेक्टिभ: चलिरहेको (-end) vs. सकिएको (Partizip II)',
    enSubtitle: 'Put active, ongoing actions (-end) or completed/passive results (Partizip II) right before a noun with normal adjective endings.',
    neSubtitle: 'भइरहेको काम देखाउन भर्बमा -end (schlafende) र सकिएको काममा Partizip II (gelesene) नाउनअघि राख्नुहोस्।',
    patternPreview: 'das schlafende Kind (active, now) vs. das gelesene Buch (passive, done)',
    sourceRef: 'B-Grammatik §4.3, C-Grammatik §3.2',
    thumbScene: 'transit-train',
    searchTerms: '080 80 b2 partizip i & partizip ii als adjektive turning verbs into active (-end) & finished describing words भर्बबाट एड्जेक्टिभ: चलिरहेको (-end) vs. सकिएको (partizip ii) put active, ongoing actions (-end) or completed/passive results (partizip ii) right before a noun with normal adjective endings. भइरहेको काम देखाउन भर्बमा -end (schlafende) र सकिएको काममा partizip ii (gelesene) नाउनअघि राख्नुहोस्। das schlafende kind (active, now) vs. das gelesene buch (passive, done) b-grammatik §4.3, c-grammatik §3.2',
    colorKey: {
      aLabel: {
        en: 'Partizip I: verb + -d (+ ending) = active/ongoing',
        ne: 'Partizip I (-end) = भइरहेको काम',
      },
      bLabel: {
        en: 'Partizip II (+ ending) = finished/passive',
        ne: 'Partizip II = सकिएको / प्यासिभ',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Partizip I = Infinitiv + -d (+ Adjektivendung)',
          en: 'Build an active "-ing" adjective in one second: Infinitiv + -d + ending',
          ne: 'भइरहेको काम देखाउने एड्जेक्टिभ: Infinitiv + -d + अन्त्य',
        },
        explain: {
          en: 'To build Partizip I, just stick -d onto the full Infinitiv (lachen -> lachend, kochen -> kochend) and add normal German adjective endings before the noun.',
          ne: 'Partizip I बनाउन पूरै Infinitiv को पछाडि -d थप्नुहोस् (lachen -> lachend, kochen -> kochend) अनि नाउनअनुसार सामान्य एड्जेक्टिभ अन्त्य (-e, -en, -es...) जोड्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Im Park spielt ein ' },
              {
                text: 'lachendes',
                tone: 'a',
                arrow: { en: 'lachen + d + es', ne: 'हाँसिरहेको' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Kind mit einem ' },
              {
                text: 'bellenden',
                tone: 'a',
                arrow: { en: 'Dativ ending -en', ne: 'Dativ अन्त्य -en' },
                align: 'left',
              },
              { text: ' Hund.' },
            ],
            gloss: {
              en: 'In the park a laughing child is playing with a barking dog.',
              ne: 'पार्कमा एउटा हाँसिरहेको बच्चा भुकिरहेको कुकुरसँग खेल्दै छ।',
            },
          },
          {
            parts: [
              { text: 'Bitte gieße ' },
              {
                text: 'kochendes',
                tone: 'a',
                arrow: { en: 'boiling right now', ne: 'अहिले उम्लिरहेको' },
                align: 'right',
              },
              { text: ' Wasser über den Tee.' },
            ],
            gloss: {
              en: 'Please pour boiling water over the tea.',
              ne: 'चियामा उम्लिरहेको पानी खन्याइदेऊ न।',
            },
          },
        ],
        scene: 'afternoon-park',
        sceneTone: 'a',
        build: {
          caption: {
            en: '1-second Partizip I recipe (only 2 tiny exceptions!)',
            ne: 'Partizip I बनाउने सजिलो सूत्र (मात्र २ अपवाद!)',
          },
          headers: [
            { label: { en: 'Infinitiv', ne: 'मूल भर्ब' } },
            { label: { en: 'Partizip I', ne: 'Partizip I (-end रूप)' }, tone: 'a' },
            { label: { en: 'Before a noun', ne: 'नाउनअगाडि' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'schlafen' }, { text: 'schlafend', tone: 'a' }, { text: 'das schlafende Kind', tone: 'a' }],
            [{ text: 'ankommen' }, { text: 'ankommend', tone: 'a' }, { text: 'der ankommende Zug', tone: 'a' }],
            [{ text: 'lächeln' }, { text: 'lächelnd', tone: 'a' }, { text: 'eine lächelnde Frau', tone: 'a' }],
            [{ text: 'sein / tun (exceptions)' }, { text: 'seiend / tuend', tone: 'a' }, { text: 'ein Gutes tuender Mensch', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Nepali superpower! Nepali turns verbs into pre-noun adjectives effortlessly: "हाँसिरहेको बच्चा" = das lachende Kind (Partizip I), "उमालिएको पानी" = das abgekochte Wasser (Partizip II)!',
          ne: 'नेपाली र जर्मनको अर्को गज्जबको समानता! "हाँसिरहेको बच्चा" = das lachende Kind (Partizip I) र "उमालिएको पानी" = das abgekochte Wasser (Partizip II) — ठ्याक्कै मिल्छ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi beobachtet die ' },
              { text: 'fallenden', tone: 'a' },
              { text: ' Schneeflocken vor dem Fenster.' },
            ],
            gloss: {
              en: 'Lakshmi watches the falling snowflakes outside the window.',
              ne: 'लक्ष्मी झ्यालबाहिर झरिरहेका हिउँका कणहरू हेर्दै छिन्।',
            },
          },
          {
            parts: [
              { text: 'Wir suchen eine ' },
              { text: 'passende', tone: 'a' },
              { text: ' Wohnung in der Nähe der Uni.' },
            ],
            gloss: {
              en: 'We are looking for a suitable apartment near the university.',
              ne: 'हामी युनिभर्सिटीनजिक मिल्दो कोठा खोज्दै छौँ।',
            },
          },
          {
            parts: [
              { text: 'Ein ' },
              { text: 'wartender', tone: 'a' },
              { text: ' Fahrgast fragt nach dem richtigen Gleis.' },
            ],
            gloss: {
              en: 'A waiting passenger asks for the right platform.',
              ne: 'पर्खिरहेको एक यात्रुले सही प्लेटफर्म सोध्दै छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du das weinende Baby im Abteil nebenan gehört?' }],
            gloss: { en: 'Did you hear the crying baby in the compartment next door?', ne: 'छेउको डिब्बामा रोइरहेको बच्चा सुन्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, aber jetzt ist es ruhig — das ' },
              { text: 'schlafende', tone: 'a' },
              { text: ' Kind sieht total friedlich aus.' },
            ],
            gloss: { en: 'Yes, but now it is quiet — the sleeping child looks totally peaceful.', ne: 'अँ, तर अहिले शान्त छ — सुतिरहेको बच्चा एकदमै शान्त देखिन्छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Partizip I (läuft noch) vs. Partizip II (fertig / Passiv)',
          en: 'Compare ongoing (-end) vs. finished or passive (Partizip II)',
          ne: 'भइरहेको (-end) र सकिएको / प्यासिभ (Partizip II) बीचको फरक',
        },
        explain: {
          en: 'Partizip I describes an action happening right now (active), while Partizip II describes a finished result or passive state — both take normal adjective endings.',
          ne: 'Partizip I ले अहिले चलिरहेको काम देखाउँछ, तर Partizip II ले सकिइसकेको अवस्था वा प्यासिभ नतिजा देखाउँछ — दुवैमा सामान्य एड्जेक्टिभ अन्त्य लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der ' },
              {
                text: 'einfahrende',
                tone: 'a',
                arrow: { en: 'arriving RIGHT NOW', ne: 'अहिले आइरहेको' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Zug bremst langsam ab, während der eben ' },
              {
                text: 'eingefahrene',
                tone: 'b',
                arrow: { en: 'ALREADY arrived', ne: 'आइसकेको' },
                align: 'left',
              },
              { text: ' ICE schon an Gleis 3 steht.' },
            ],
            gloss: {
              en: 'The arriving train slows down, while the ICE that just pulled in is already standing at platform 3.',
              ne: 'अहिले आइरहेको ट्रेन बिस्तारै रोकिँदै छ, अनि भर्खरै आइसकेको ICE प्लेटफर्म ३ मा उभिसकेको छ।',
            },
          },
          {
            parts: [
              { text: 'Jonas trinkt gern abgekühltes, ' },
              {
                text: 'abgekochtes',
                tone: 'b',
                arrow: { en: 'boiled (done, passive)', ne: 'उमालिएको (सकियो)' },
                align: 'right',
              },
              { text: ' Wasser.' },
            ],
            gloss: {
              en: 'Jonas likes to drink cooled, boiled water.',
              ne: 'जोनस चिस्याएको, उमालिएको पानी पिउन मन पराउँछ।',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Same verb, two totally different moments',
            ne: 'एउटै भर्ब, तर समय पूरै फरक',
          },
          headers: [
            { label: { en: 'Partizip I (ongoing)', ne: 'Partizip I (चलिरहेको)' }, tone: 'a' },
            { label: { en: 'Partizip II (finished / passive)', ne: 'Partizip II (सकिएको / प्यासिभ)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'der ankommende Zug (arriving now)', tone: 'a' }, { text: 'der angekommene Zug (already arrived)', tone: 'b' }],
            [{ text: 'das kochende Wasser (boiling now)', tone: 'a' }, { text: 'das abgekochte Wasser (boiled water)', tone: 'b' }],
            [{ text: 'die schließende Tür (closing now)', tone: 'a' }, { text: 'die geschlossene Tür (closed door)', tone: 'b' }],
            [{ text: 'ein lesender Student (student reading)', tone: 'a' }, { text: 'ein gelesenes Buch (a read book)', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Quick meaning test: ask "is the noun DOING the action right now?" -> Partizip I (der kochende Topf / der lesende Mann). "Was it DONE to the noun or already finished?" -> Partizip II (die gekochte Suppe / das gelesene Buch).',
          ne: 'छिटो जाँच्ने तरिका: नाउन आफैँ अहिले काम गर्दै छ? -> Partizip I। काम अरूले गरिदिएको वा सकिइसकेको छ? -> Partizip II।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Hannah kauft ein ' },
              { text: 'gebrauchtes', tone: 'b' },
              { text: ' Fahrrad von ihrer Nachbarin.' },
            ],
            gloss: {
              en: 'Hannah buys a used bicycle from her neighbor.',
              ne: 'हानाले छिमेकीबाट चलाइसकेको (सेकेन्ड-ह्यान्ड) साइकल किन्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Alle ' },
              { text: 'eingeladenen', tone: 'b' },
              { text: ' Gäste kamen pünktlich zur Feier.' },
            ],
            gloss: {
              en: 'All invited guests arrived on time for the celebration.',
              ne: 'निम्त्याइएका सबै पाहुनाहरू समयमै पार्टीमा आए।',
            },
          },
          {
            parts: [
              { text: 'Wir sitzen bei ' },
              { text: 'geöffnetem', tone: 'b' },
              { text: ' Fenster und genießen die Brise.' },
            ],
            gloss: {
              en: 'We sit by the open window and enjoy the breeze.',
              ne: 'हामी खुला झ्यालनेर बसेर हावाको मज्जा लिइरहेका छौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Soll ich die frisch gebackenen Brötchen schon auf den Tisch stellen?' }],
            gloss: { en: 'Should I put the freshly baked rolls on the table already?', ne: 'ताजा बेक गरिएका पाउरोटी टेबुलमा राखूँ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja bitte! Und pass auf das ' },
              { text: 'kochende', tone: 'a' },
              { text: ' Teewasser auf — das ist noch richtig heiß!' },
            ],
            gloss: { en: 'Yes please! And watch out for the boiling tea water — it is still piping hot!', ne: 'हुन्छ नि! अनि उम्लिरहेको चियाको पानीसँग होसियार होऊ है — अझै एकदमै तातो छ!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Wann geht Partizip II aktiv? (sein-Verben vs. haben-Verben)',
          en: 'Which verbs can use Partizip II actively — and which cannot!',
          ne: 'कुन भर्बको Partizip II एक्टिभ बन्छ, कुनको बन्दैन?',
        },
        explain: {
          en: 'Verbs of motion or change that take sein in Perfekt (fallen, einschlafen, ankommen) form active Partizip II adjectives — but haben-verbs with no direct object (schlafen, lachen) never do.',
          ne: 'Perfekt मा sein लिने परिवर्तन वा हिँडडुलका भर्ब (fallen, einschlafen, ankommen) बाट एक्टिभ Partizip II एड्जेक्टिभ बन्छ — तर अब्जेक्ट नलिने haben-भर्ब (schlafen, arbeiten) बाट कहिल्यै बन्दैन।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die ' },
              {
                text: 'gefallenen',
                tone: 'b',
                arrow: { en: 'sind gefallen -> OK!', ne: 'sein-भर्ब -> मिल्छ!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Blätter liegen überall, und der ' },
              {
                text: 'eingeschlafene',
                tone: 'b',
                arrow: { en: 'ist eingeschlafen!', ne: 'निदाइसकेको!' },
                align: 'left',
              },
              { text: ' Hund schnarcht leise.' },
            ],
            gloss: {
              en: 'The fallen leaves lie everywhere, and the dog that fell asleep snores softly.',
              ne: 'झरेका पातहरू जताततै छन्, र निदाइसकेको कुकुर बिस्तारै घुर्दै छ।',
            },
          },
        ],
        scene: 'kitchen-cooking',
        sceneTone: 'b',
        memo: {
          en: 'Watch this classic B2 trap! Say "der eingeschlafene Hund" (ist eingeschlafen) or "der schlafende Hund" (Partizip I), NEVER "der geschlafene Hund" — because schlafen takes haben and has no direct object.',
          ne: 'B2 को खास सावधानी: "der eingeschlafene Hund" (निदाइसकेको) वा "der schlafende Hund" (सुतिरहेको) भन्नुहोस्, "der geschlafene Hund" कहिल्यै नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die ' },
              { text: 'aufgegangene', tone: 'b' },
              { text: ' Sonne färbt die Wolken rosa.' },
            ],
            gloss: {
              en: 'The risen sun colors the clouds pink.',
              ne: 'उदाइसकेको घामले बादललाई गुलाबी बनाइदिएको छ।',
            },
          },
          {
            parts: [
              { text: 'Die ' },
              { text: 'vergangene', tone: 'b' },
              { text: ' Woche war unglaublich produktiv.' },
            ],
            gloss: {
              en: 'The past week was incredibly productive.',
              ne: 'बितेको हप्ता अचम्मै उपयोगी रह्यो।',
            },
          },
          {
            parts: [
              { text: 'Unser gerade ' },
              { text: 'angekommener', tone: 'b' },
              { text: ' Besuch aus Kathmandu freut sich auf den Tee.' },
            ],
            gloss: {
              en: 'Our guests who just arrived from Kathmandu are looking forward to tea.',
              ne: 'काठमाडौंबाट भर्खरै आइपुगेका हाम्रा पाहुना चिया खान उत्साहित छन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Ist die Suppe schon fertig?' }],
            gloss: { en: 'Is the soup ready yet?', ne: 'सुप पाकिसक्यो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Fast! Die ' },
              { text: 'geschnittenen', tone: 'b' },
              { text: ' Karotten sind schon drin und der ' },
              { text: 'gekochte', tone: 'b' },
              { text: ' Reis ist auch warm.' },
            ],
            gloss: { en: 'Almost! The chopped carrots are already in and the cooked rice is warm too.', ne: 'लगभग! काटिएका गाजर हालिसकेँ र पकाएको भात पनि तातै छ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Build Partizip I from Infinitiv + -d + adjective ending for active, ongoing actions (das schlafende Kind, der ankommende Zug).',
        'Use Partizip II + adjective ending for finished or passive results (das gelesene Buch, die geschlossene Tür).',
        'sein-verbs of change or motion can form active Partizip II adjectives, while haben-verbs with no direct object cannot (die gefallenen Blätter, der eingeschlafene Hund).',
      ],
      ne: [
        'अहिले भइरहेको काम देखाउन Partizip I अर्थात् Infinitiv + -d + एड्जेक्टिभ अन्त्य चलाउनुहोस् (das schlafende Kind, der ankommende Zug)।',
        'सकिएको वा प्यासिभ नतिजामा Partizip II + एड्जेक्टिभ अन्त्य चलाउनुहोस् (das gelesene Buch, die geschlossene Tür)।',
        'sein लिने परिवर्तन वा हिँडडुल भर्बको एक्टिभ Partizip II बन्छ, तर अब्जेक्ट नलिने haben भर्बको बन्दैन (die gefallenen Blätter, der eingeschlafene Hund)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 2,
        heading: { en: 'Ongoing (Partizip I) or finished (Partizip II)?', ne: 'चलिरहेको (Partizip I) कि सकिएको (Partizip II)?' },
        instruction: { en: 'Tap the participle adjective that matches the meaning of each sentence.', ne: 'वाक्यको अर्थअनुसार मिल्ने पार्टिसिपल एड्जेक्टिभ छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Der Zug fährt gerade ein: der',
          options: ['einfahrende', 'eingefahrene'],
          circled: 'einfahrende',
          after: 'Zug.',
        },
        slashItems: [
          { id: '080-s1', before: 'Das Buch wurde schon gelesen: das', options: ['gelesene', 'lesende'], correct: 'gelesene', after: 'Buch.' },
          { id: '080-s2', before: 'Das Kind lacht gerade: ein', options: ['lachendes', 'gelachtes'], correct: 'lachendes', after: 'Kind.' },
          { id: '080-s3', before: 'Die Blätter sind schon gefallen: die', options: ['gefallenen', 'fallenden'], correct: 'gefallenen', after: 'Blätter.' },
          { id: '080-s4', before: 'Das Fenster wurde geschlossen: ein', options: ['geschlossenes', 'schließendes'], correct: 'geschlossenes', after: 'Fenster.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Turn verbs into Partizip I adjectives', ne: 'भर्बलाई Partizip I एड्जेक्टिभ बनाउनुहोस्' },
        instruction: { en: 'Add -d plus the matching adjective ending before each noun.', ne: 'नाउनअनुसार -d र मिल्ने एड्जेक्टिभ अन्त्य जोड्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'das',
          cue: 'schlafen',
          answer: 'schlafende',
          after: 'Baby',
        },
        transformItems: [
          {
            id: '080-t1',
            before: 'der',
            cue: 'ankommen',
            accepted: ['ankommende'],
            displayAnswer: 'ankommende',
            after: 'Zug',
          },
          {
            id: '080-t2',
            before: 'ein',
            cue: 'weinen',
            accepted: ['weinendes'],
            displayAnswer: 'weinendes',
            after: 'Kind',
          },
          {
            id: '080-t3',
            before: 'eine',
            cue: 'lächeln',
            accepted: ['lächelnde', 'laechelnde'],
            displayAnswer: 'lächelnde',
            after: 'Verkäuferin',
          },
          {
            id: '080-t4',
            before: 'mit',
            cue: 'kochen',
            accepted: ['kochendem'],
            displayAnswer: 'kochendem',
            after: 'Wasser',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Turn verbs into Partizip II adjectives', ne: 'भर्बलाई Partizip II एड्जेक्टिभ बनाउनुहोस्' },
        instruction: { en: 'Build the Partizip II plus the right adjective ending.', ne: 'सही Partizip II र एड्जेक्टिभ अन्त्य लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'ein',
          cue: 'gebrauchen',
          answer: 'gebrauchtes',
          after: 'Fahrrad',
        },
        transformItems: [
          {
            id: '080-t5',
            before: 'die',
            cue: 'öffnen',
            accepted: ['geöffnete', 'geoeffnete'],
            displayAnswer: 'geöffnete',
            after: 'Tür',
          },
          {
            id: '080-t6',
            before: 'der',
            cue: 'einschlafen',
            accepted: ['eingeschlafene'],
            displayAnswer: 'eingeschlafene',
            after: 'Hund',
          },
          {
            id: '080-t7',
            before: 'alle',
            cue: 'einladen',
            accepted: ['eingeladenen'],
            displayAnswer: 'eingeladenen',
            after: 'Gäste',
          },
          {
            id: '080-t8',
            before: 'ein gut',
            cue: 'schreiben',
            accepted: ['geschriebener'],
            displayAnswer: 'geschriebener',
            after: 'Artikel',
          },
        ],
      },
    ],
    yourTurn: {
      id: '080-own',
      cue: {
        en: 'Write one German sentence using a Partizip I (-ende/-endes/-enden) or Partizip II adjective right before a noun.',
        ne: 'नाउनअगाडि Partizip I (-end) वा Partizip II एड्जेक्टिभ राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich höre dem lachenden Kind im Park gern zu.',
      placeholder: {
        en: 'e.g. Der ankommende Zug ... / Das gelesene Buch ...',
        ne: 'जस्तै: Der ankommende Zug ... / Das gelesene Buch ...',
      },
      checkRule: {
        groups: [
          ['(?:^|[\\s,(])(?:[a-zäöüß]{2,}(?:en|eln|ern)d(?:e|en|er|es|em)|[a-zäöüß]*ge[a-zäöüß]{2,}(?:te|ten|ter|tes|tem|ene|enen|ener|enes|enem)|[a-zäöüß]{2,}iert(?:e|en|er|es|em)|(?:ver|be|er|ent|zer|emp|vorbe|über|ueber|unter)[a-zäöüß]{2,}(?:te|ten|ter|tes|tem|ene|enen|ener|enes|enem))(?=$|[\\s.,!?;:)])'],
          ['\\b(?:der|die|das|ein|eine|einen|einem|einer|dem|den|des|alle|viele|einige|zwei|drei|mein|meine|meinen|meinem|dein|deine|deinen|deinem|sein|seine|seinen|seinem|ihr|ihre|ihren|ihrem|unser|unsere|unseren|unserem|diese|dieser|dieses|diesen|diesem|kein|keine|keinen|keinem|keiner|frisch|gut|kalt|warm|heiss|neue|neuen|schöne|schoene|mit|bei)\\b|(?:^|\\s)heiß(?=$|[\\s.,!?])'],
        ],
        minWords: 5,
        hint: {
          en: 'Place a participle with an adjective ending right between an article and a noun (e.g. der ankommende Zug, das gelesene Buch).',
          ne: 'आर्टिकल र नाउनको बीचमा एड्जेक्टिभ अन्त्यसहितको पार्टिसिपल राख्नुहोस् (जस्तै der ankommende Zug वा das gelesene Buch)।',
        },
        success: {
          en: 'Compact and crisp — that sounds like real B2 German!',
          ne: 'एकदम छरितो र प्रस्ट — असली B2 जर्मन सुनियो!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 081 — Nomen-Verb-Verbindungen (Alltag & Beruf)
  // =========================================================================
  {
    id: '081',
    number: 81,
    sectionId: 8,
    stage: 3,
    cefr: 'B2',
    deTitle: 'Nomen-Verb-Verbindungen (Alltag & Beruf)',
    enTitle: 'Fixed noun + verb combos that make you sound natural',
    neTitle: 'दैनिक र अफिसका फिक्स नाउन-भर्ब जोडी (Entscheidung treffen)',
    enSubtitle: 'Stop saying \'eine Entscheidung machen\' — pair key German nouns with their true partner verbs.',
    neSubtitle: 'जतासुकै machen नलगाई सही जोडी सिक्नुहोस्: eine Entscheidung treffen, eine Frage stellen।',
    patternPreview: 'eine Entscheidung treffen · eine Frage stellen · eine Rolle spielen · zur Verfügung stehen',
    sourceRef: 'B-Grammatik §1.7',
    thumbScene: 'meeting-board',
    searchTerms: '081 81 b2 nomen-verb-verbindungen (alltag & beruf) fixed noun + verb combos that make you sound natural दैनिक र अफिसका फिक्स नाउन-भर्ब जोडी (entscheidung treffen) stop saying \'eine entscheidung machen\' — pair key german nouns with their true partner verbs. जतासुकै machen नलगाई सही जोडी सिक्नुहोस्: eine entscheidung treffen, eine frage stellen। eine entscheidung treffen · eine frage stellen · eine rolle spielen · zur verfügung stehen b-grammatik §1.7',
    colorKey: {
      aLabel: {
        en: 'Action combos (treffen, stellen, führen, leisten)',
        ne: 'काम गर्ने जोडी (treffen, stellen, führen)',
      },
      bLabel: {
        en: 'Preposition + noun combos (zur Verfügung stehen, in Frage kommen)',
        ne: 'प्रिपोजिसन जोडी (zur Verfügung stehen)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Aktiv-Paare: Entscheidung treffen, Frage stellen, Gespräch führen',
          en: 'Match key abstract nouns with their true partner verb (not machen!)',
          ne: 'जतासुकै machen नलगाई नाउनको असली जोडी भर्ब सिक्नुहोस्',
        },
        explain: {
          en: 'German pairs everyday and office nouns with fixed partner verbs where the noun carries the meaning — so you "hit" a decision (treffen), "place" a question (stellen), and "lead" a talk (führen).',
          ne: 'जर्मनमा हरेक मुख्य नाउनको आफ्नै पक्का जोडी भर्ब हुन्छ — जस्तै निर्णय गर्न treffen, प्रश्न सोध्न stellen, अनि कुराकानी गर्न führen लाग्छ (machen होइन!)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wir müssen heute eine wichtige ' },
              {
                text: 'Entscheidung treffen',
                tone: 'a',
                arrow: { en: 'decide (not machen!)', ne: 'निर्णय (machen होइन!)' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We have to make an important decision today.',
              ne: 'आज हामीले एउटा महत्त्वपूर्ण निर्णय गर्नुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Darf ich Ihnen dazu noch eine kurze ' },
              {
                text: 'Frage stellen',
                tone: 'a',
                arrow: { en: 'ask a question', ne: 'प्रश्न सोध्नु' },
                align: 'left',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'May I ask you one more quick question about that?',
              ne: 'के म तपाईंलाई त्यसबारे अर्को एउटा सानो प्रश्न सोध्न सक्छु?',
            },
          },
        ],
        scene: 'meeting-board',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Top 6 active Nomen-Verb pairs for work & daily life',
            ne: 'अफिस र दैनिक जीवनका ६ प्रमुख नाउन-भर्ब जोडी',
          },
          headers: [
            { label: { en: 'Fixed pair', ne: 'फिक्स जोडी' }, tone: 'a' },
            { label: { en: 'Plain verb', ne: 'सरल अर्थ' } },
            { label: { en: 'English', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'eine Entscheidung treffen', tone: 'a' }, { text: 'sich entscheiden' }, { text: 'make a decision' }],
            [{ text: 'eine Frage stellen', tone: 'a' }, { text: 'fragen' }, { text: 'ask a question' }],
            [{ text: 'ein Gespräch führen', tone: 'a' }, { text: 'sprechen' }, { text: 'hold a conversation' }],
            [{ text: 'Hilfe leisten', tone: 'a' }, { text: 'helfen' }, { text: 'give assistance' }],
            [{ text: 'Kritik (an + Dat) üben', tone: 'a' }, { text: 'kritisieren' }, { text: 'criticize' }],
            [{ text: 'eine Rolle spielen', tone: 'a' }, { text: 'wichtig sein' }, { text: 'play a role / matter' }],
          ],
        },
        memo: {
          en: 'Nepali works the exact same way! We pair nouns with fixed light verbs (निर्णय गर्नु, ध्यान दिनु, भूमिका खेल्नु = eine Rolle spielen). Say "eine Entscheidung treffen", not "eine Entscheidung machen".',
          ne: 'नेपालीमा पनि ठीक यस्तै हुन्छ — हामी "निर्णय बनाउनु" भन्दैनौँ, बरु "निर्णय गर्नु, ध्यान दिनु, भूमिका खेल्नु (= eine Rolle spielen)" भन्छौँ! जर्मनमा "eine Entscheidung treffen" भन्नुहोस्, "eine Entscheidung machen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Frau Weber ' },
              { text: 'führt', tone: 'a' },
              { text: ' heute Nachmittag ein ' },
              { text: 'Gespräch', tone: 'a' },
              { text: ' mit den Bewerbern.' },
            ],
            gloss: {
              en: 'Ms. Weber is holding a conversation with the applicants this afternoon.',
              ne: 'श्रीमती वेबर आज दिउँसो आवेदकहरूसँग कुराकानी गर्दै छिन्।',
            },
          },
          {
            parts: [
              { text: 'Bei diesem Job ' },
              { text: 'spielt', tone: 'a' },
              { text: ' Teamarbeit eine große ' },
              { text: 'Rolle', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'In this job, teamwork plays a big role.',
              ne: 'यो काममा टिमवर्कले ठूलो भूमिका खेल्छ।',
            },
          },
          {
            parts: [
              { text: 'Die Anwohner ' },
              { text: 'üben', tone: 'a' },
              { text: ' deutliche ' },
              { text: 'Kritik', tone: 'a' },
              { text: ' an den neuen Parkgebühren.' },
            ],
            gloss: {
              en: 'The residents voice clear criticism of the new parking fees.',
              ne: 'स्थानीय बासिन्दाहरूले नयाँ पार्किङ शुल्कको कडा आलोचना गरिरहेका छन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Habt ihr euch schon für einen Termin entschieden?' }],
            gloss: { en: 'Have you already decided on a date?', ne: 'तिमीहरूले मिति तय गरिसक्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Noch nicht — wir ' },
              { text: 'treffen', tone: 'a' },
              { text: ' die ' },
              { text: 'Entscheidung', tone: 'a' },
              { text: ' morgen im Team-Meeting.' },
            ],
            gloss: { en: 'Not yet — we are making the decision tomorrow in the team meeting.', ne: 'अझै छैन — भोलि टिम मिटिङमा निर्णय गर्छौँ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Präposition + Nomen: zur Verfügung stehen, zur Sprache kommen',
          en: 'Spot fixed preposition + noun combos with passive-like flow',
          ne: 'प्रिपोजिसन जोडिएका खास जोडी: zur Verfügung stehen, in Frage kommen',
        },
        explain: {
          en: 'Many formal and workplace expressions pair a short preposition + noun with stehen, kommen, finden, or stoßen to sound polished and often passive without needing werden.',
          ne: 'अफिस, इमेल र समाचारमा धेरै चल्ने zur Verfügung stehen (उपलब्ध हुनु), zur Sprache kommen (चर्चामा आउनु) र in Frage kommen (सम्भव हुनु) जस्ता जोडीले वाक्यलाई मिठो र स्तरीय बनाउँछन्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Bei Rückfragen ' },
              {
                text: 'stehe',
                tone: 'b',
                arrow: { en: 'conjugated verb', ne: 'मुख्य भर्ब' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ich Ihnen jederzeit gern ' },
              {
                text: 'zur Verfügung',
                tone: 'b',
                arrow: { en: 'at your disposal', ne: 'उपलब्ध छु' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'If you have any follow-up questions, I am gladly available to you anytime.',
              ne: 'थप प्रश्न भएमा म जतिबेला पनि उपलब्ध छु।',
            },
          },
          {
            parts: [
              { text: 'Im Meeting ' },
              {
                text: 'kam',
                tone: 'b',
                arrow: { en: 'passive feel!', ne: 'प्यासिभ भाव!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' auch das neue Gehaltsmodell ' },
              {
                text: 'zur Sprache',
                tone: 'b',
                arrow: { en: 'came up for talk', ne: 'चर्चामा आयो' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The new salary model also came up in the meeting.',
              ne: 'मिटिङमा नयाँ तलब ढाँचाको कुरा पनि उठ्यो।',
            },
          },
        ],
        scene: 'job-interview',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Active partner vs. Passive-feeling partner',
            ne: 'एक्टिभ जोडी र प्यासिभ भाव दिने जोडी',
          },
          headers: [
            { label: { en: 'Active combo', ne: 'एक्टिभ जोडी' }, tone: 'a' },
            { label: { en: 'Passive-like combo', ne: 'प्यासिभ भाव' }, tone: 'b' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'zur Verfügung stellen', tone: 'a' }, { text: 'zur Verfügung stehen', tone: 'b' }, { text: 'provide / be available' }],
            [{ text: 'zur Sprache bringen', tone: 'a' }, { text: 'zur Sprache kommen', tone: 'b' }, { text: 'bring up / come up' }],
            [{ text: 'Kritik üben', tone: 'a' }, { text: 'auf Kritik stoßen', tone: 'b' }, { text: 'criticize / meet criticism' }],
            [{ text: 'etwas anwenden', tone: 'a' }, { text: 'Anwendung finden', tone: 'b' }, { text: 'apply / be applied' }],
          ],
        },
        memo: {
          en: 'Email gold! Closing a German work email with "Für Rückfragen stehe ich Ihnen gern zur Verfügung" sounds 100% natural and earns instant B2/C1 points.',
          ne: 'अफिस इमेलको सुनौलो वाक्य: "Für Rückfragen stehe ich Ihnen gern zur Verfügung" — यो वाक्य जर्मन कार्यस्थलमा एकदमै चल्तीको र स्तरीय मानिन्छ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die Firma ' },
              { text: 'stellt', tone: 'a' },
              { text: ' allen Mitarbeitenden ein Deutschlandticket ' },
              { text: 'zur Verfügung', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The company provides all employees with a Deutschlandticket.',
              ne: 'कम्पनीले सबै कर्मचारीलाई Deutschlandticket उपलब्ध गराउँछ।',
            },
          },
          {
            parts: [
              { text: 'Der neue Sparplan ' },
              { text: 'stößt', tone: 'b' },
              { text: ' bei den Studierenden ' },
              { text: 'auf Kritik', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The new budget plan is meeting criticism from students.',
              ne: 'नयाँ बचत योजनाको विद्यार्थीहरूबाट आलोचना भइरहेको छ।',
            },
          },
          {
            parts: [
              { text: 'Diese Methode ' },
              { text: 'findet', tone: 'b' },
              { text: ' heute in vielen Kliniken ' },
              { text: 'Anwendung', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'This method is used in many clinics today.',
              ne: 'यो तरिका आज धेरै क्लिनिकहरूमा प्रयोग गरिन्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wann könnten Sie frühestens bei uns anfangen?' }],
            gloss: { en: 'When is the earliest you could start with us?', ne: 'तपाईं हामीकहाँ छिटोमा कहिलेबाट काम सुरु गर्न सक्नुहुन्छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ab dem ersten Oktober ' },
              { text: 'stehe', tone: 'b' },
              { text: ' ich Ihnen voll ' },
              { text: 'zur Verfügung', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: 'From October first I am fully available to you.', ne: 'अक्टोबर एक तारिखदेखि म पूर्ण रूपमा उपलब्ध छु।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Verneinung: keine Rolle spielen vs. nicht in Frage kommen',
          en: 'Negate with kein for indefinite nouns & nicht before prepositions',
          ne: 'नेगेटिभ बनाउँदा: नाउनअघि kein, प्रिपोजिसनअघि nicht',
        },
        explain: {
          en: 'Use kein to negate combos with ein/eine (keine Rolle spielen, keine Entscheidung treffen), and put nicht right in front of fixed prepositional phrases (nicht in Frage kommen).',
          ne: 'ein/eine भएका जोडीलाई नेगेटिभ बनाउँदा kein चलाउनुहोस् (keine Rolle spielen), अनि प्रिपोजिसन भएका फिक्स जोडीअगाडि सिधै nicht राख्नुहोस् (nicht in Frage kommen)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Dein Alter ' },
              { text: 'spielt', tone: 'a' },
              { text: ' bei dieser Bewerbung ' },
              {
                text: 'keine Rolle',
                tone: 'a',
                arrow: { en: 'eine -> keine!', ne: 'eine बाट keine!' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Your age plays no role in this application.',
              ne: 'यो आवेदनमा तिम्रो उमेरले कुनै फरक पार्दैन।',
            },
          },
          {
            parts: [
              { text: 'Ein Umzug im Winter ' },
              { text: 'kommt', tone: 'b' },
              { text: ' für uns ' },
              {
                text: 'nicht in Frage',
                tone: 'b',
                arrow: { en: 'nicht before prep!', ne: 'प्रिपोजिसनअघि nicht!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Moving house in winter is out of the question for us.',
              ne: 'जाडोमा कोठा सर्ने कुरा हाम्रो लागि सम्भव नै छैन।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'b',
        memo: {
          en: 'Notice how the fixed noun or prepositional piece sits at the VERY END of the sentence, forming a bracket with the verb in Slot 2! Say "Das kommt nicht in Frage", not "Das kommt in keine Frage".',
          ne: 'फिक्स नाउन वा प्रिपोजिसन भाग सधैँ वाक्यको अन्त्यमा बस्छ! "Das kommt nicht in Frage" भन्नुहोस्, "Das kommt in keine Frage" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Herr Klein ' },
              { text: 'steht', tone: 'b' },
              { text: ' heute Nachmittag leider ' },
              { text: 'nicht zur Verfügung', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Unfortunately Mr. Klein is not available this afternoon.',
              ne: 'श्री क्लाइन आज दिउँसो उपलब्ध हुनुहुन्न।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi hat zu diesem Punkt ' },
              { text: 'keine Frage', tone: 'a' },
              { text: ' mehr ' },
              { text: 'gestellt', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi did not ask any more questions on this point.',
              ne: 'लक्ष्मीले यस विषयमा थप कुनै प्रश्न सोधिनन्।',
            },
          },
          {
            parts: [
              { text: 'Echte Freunde ' },
              { text: 'lassen', tone: 'b' },
              { text: ' dich ' },
              { text: 'nicht im Stich', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'True friends do not let you down.',
              ne: 'असली साथीहरूले तिमीलाई बिचल्लीमा छोड्दैनन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wollen wir die Präsentation einfach auf nächste Woche verschieben?' }],
            gloss: { en: 'Shall we just push the presentation to next week?', ne: 'प्रिजेन्टेसन अर्को हप्तामा सारिदिऊँ कि?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Das ' },
              { text: 'kommt nicht in Frage', tone: 'b' },
              { text: ' — die Kunden reisen extra morgen an!' },
            ],
            gloss: { en: 'That is out of the question — the clients are traveling here specially tomorrow!', ne: 'त्यो त हुनै सक्दैन — ग्राहकहरू भोलि यसैको लागि आउँदै छन्!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Pair key abstract nouns with their true partner verbs instead of overusing machen (eine Entscheidung treffen, eine Frage stellen, ein Gespräch führen).',
        'Use fixed preposition + noun combos like zur Verfügung stehen, zur Sprache kommen, and auf Kritik stoßen for crisp workplace German (Das Thema kam zur Sprache).',
        'Negate indefinite noun combos with kein and prepositional combos with nicht right before the preposition (Das spielt keine Rolle / Das kommt nicht in Frage).',
      ],
      ne: [
        'जतासुकै machen नलगाई सही नाउन-भर्ब जोडी चलाउनुहोस् (eine Entscheidung treffen, eine Frage stellen, ein Gespräch führen)।',
        'अफिस र स्तरीय जर्मनका लागि zur Verfügung stehen, zur Sprache kommen र auf Kritik stoßen जस्ता जोडी सिक्नुहोस् (Das Thema kam zur Sprache)।',
        'ein/eine भएका जोडीमा kein र प्रिपोजिसन भएका जोडीअगाडि nicht राख्नुहोस् (Das spielt keine Rolle / Das kommt nicht in Frage)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the true partner verb', ne: 'सही जोडी भर्ब छान्नुहोस्' },
        instruction: { en: 'Tap the partner verb that belongs with each German noun.', ne: 'प्रत्येक नाउनसँग मिल्ने असली जोडी भर्ब छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Wir müssen eine Entscheidung',
          options: ['treffen', 'machen'],
          circled: 'treffen',
          after: '.',
        },
        slashItems: [
          { id: '081-s1', before: 'Darf ich Ihnen eine Frage', options: ['stellen', 'machen', 'führen'], correct: 'stellen', after: '?' },
          { id: '081-s2', before: 'Die Chefin', options: ['führt', 'macht', 'stellt'], correct: 'führt', after: 'heute ein langes Gespräch mit dem Team.' },
          { id: '081-s3', before: 'Erfahrung spielt bei diesem Job eine große', options: ['Rolle', 'Frage', 'Sprache'], correct: 'Rolle', after: '.' },
          { id: '081-s4', before: 'Nach dem Unfall konnten die Nachbarn sofort Hilfe', options: ['leisten', 'stellen', 'treffen'], correct: 'leisten', after: '.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Pick the right preposition + verb combo', ne: 'सही प्रिपोजिसन र भर्ब जोडी छान्नुहोस्' },
        instruction: { en: 'Choose the fixed expression that fits each workplace sentence.', ne: 'अफिसको वाक्यमा ठ्याक्कै मिल्ने फिक्स जोडी छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich stehe Ihnen jederzeit gern',
          options: ['zur Verfügung', 'in Frage'],
          circled: 'zur Verfügung',
          after: '.',
        },
        slashItems: [
          { id: '081-s5', before: 'Im Meeting kam das neue Projekt', options: ['zur Sprache', 'in Stich', 'auf Kritik'], correct: 'zur Sprache', after: '.' },
          { id: '081-s6', before: 'Die hohen Preise stießen bei vielen Kunden', options: ['auf Kritik', 'zur Verfügung', 'in Frage'], correct: 'auf Kritik', after: '.' },
          { id: '081-s7', before: 'Diese Lösung kommt für mich', options: ['nicht in Frage', 'keine Frage', 'in keine Frage'], correct: 'nicht in Frage', after: '.' },
          { id: '081-s8', before: 'Ein guter Kollege lässt dich nie', options: ['im Stich', 'zur Verfügung', 'in Frage'], correct: 'im Stich', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Upgrade plain verbs to Nomen-Verb combos', ne: 'सादा भर्बलाई नाउन-भर्ब जोडीमा बदल्नुहोस्' },
        instruction: { en: 'Rewrite the underlined idea using the fixed noun-verb pair in the cue.', ne: 'संकेतको नाउन-भर्ब जोडी प्रयोग गरेर वाक्य पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Wir entscheiden uns bald. -> Wir',
          cue: 'eine Entscheidung treffen (bald)',
          answer: 'treffen bald eine Entscheidung',
          after: '.',
        },
        transformItems: [
          {
            id: '081-t1',
            before: 'Ich frage dich etwas. -> Ich',
            cue: 'dir / eine Frage stellen',
            accepted: ['stelle dir eine Frage'],
            displayAnswer: 'stelle dir eine Frage',
            after: '.',
          },
          {
            id: '081-t2',
            before: 'Das ist nicht wichtig. -> Das',
            cue: 'keine Rolle spielen',
            accepted: ['spielt keine Rolle'],
            displayAnswer: 'spielt keine Rolle',
            after: '.',
          },
          {
            id: '081-t3',
            before: 'Ich bin morgen für Sie da. -> Ich',
            cue: 'Ihnen morgen / zur Verfügung stehen',
            accepted: ['stehe Ihnen morgen zur Verfügung', 'stehe Ihnen morgen zur Verfuegung'],
            displayAnswer: 'stehe Ihnen morgen zur Verfügung',
            after: '.',
          },
          {
            id: '081-t4',
            before: 'Er spricht heute mit Frau Weber. -> Er',
            cue: 'heute / ein Gespräch mit Frau Weber führen',
            accepted: ['führt heute ein Gespräch mit Frau Weber', 'fuehrt heute ein Gespraech mit Frau Weber', 'führt heute mit Frau Weber ein Gespräch', 'fuehrt heute mit Frau Weber ein Gespraech'],
            displayAnswer: 'führt heute ein Gespräch mit Frau Weber',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '081-own',
      cue: {
        en: 'Write one German sentence using a fixed noun-verb pair (e.g. eine Entscheidung treffen, eine Frage stellen, eine Rolle spielen, or zur Verfügung stehen).',
        ne: 'कुनै एक फिक्स नाउन-भर्ब जोडी (जस्तै eine Entscheidung treffen, eine Frage stellen, eine Rolle spielen वा zur Verfügung stehen) राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Bei der Jobsuche spielt gutes Deutsch eine sehr große Rolle.',
      placeholder: {
        en: 'e.g. Ich muss heute eine Entscheidung treffen ...',
        ne: 'जस्तै: Ich muss heute eine Entscheidung treffen ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:entscheidung|entscheidungen|frage|fragen|gespräch|gespraech|gespräche|gespraeche|rolle|kritik|hilfe|verfügung|verfuegung|sprache|stich|anwendung)\\b'],
          ['\\b(?:treffe|triffst|trifft|treffen|traf|trafen|getroffen|stelle|stellst|stellt|stellen|stellte|stellten|gestellt|führe|fuehre|führst|fuehrst|führt|fuehrt|führen|fuehren|führte|fuehrte|geführt|gefuehrt|spiele|spielst|spielt|spielen|spielte|spielten|gespielt|uebe|uebst|uebt|ueben|uebte|geübt|geuebt|leiste|leistest|leistet|leisten|leistete|geleistet|stehe|stehst|steht|stehen|stand|standen|gestanden|komme|kommst|kommt|kommen|kam|kamen|gekommen|stoße|stosse|stößt|stoesst|stoßen|stossen|stiess|stießen|stiessen|gestoßen|gestossen|lasse|lässt|laesst|lassen|liess|gelassen|finde|findest|findet|finden|fand|fanden|gefunden|bringe|bringst|bringt|bringen|brachte|gebracht)\\b|(?:^|\\s)(?:übe|übst|übt|üben|übte|übten)\\b|(?:^|\\s)(?:stieß|ließ)(?=$|[\\s.,!?])'],
        ],
        minWords: 5,
        hint: {
          en: 'Pair a key noun (Entscheidung, Frage, Rolle, Verfügung, Sprache...) with its exact partner verb (treffen, stellen, spielen, stehen, kommen...).',
          ne: 'मुख्य नाउन (Entscheidung, Frage, Rolle, Verfügung...) लाई त्यसको सही जोडी भर्ब (treffen, stellen, spielen, stehen...) सँग जोडेर लेख्नुहोस्।',
        },
        success: {
          en: 'Polished workplace German! Zero clunky "machen" in sight.',
          ne: 'एकदम स्तरीय र स्वाभाविक जर्मन! गज्जब भयो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 082 — Adjektive mit Präpositionen & direktem Kasus
  // =========================================================================
  {
    id: '082',
    number: 82,
    sectionId: 8,
    stage: 3,
    cefr: 'B2',
    deTitle: 'Adjektive mit Präpositionen & direktem Kasus',
    enTitle: 'Adjectives tied to fixed prepositions & Dativ/Genitiv',
    neTitle: 'फिक्स प्रिपोजिसन र केस लिने एड्जेक्टिभ (stolz auf, mir ist wichtig)',
    enSubtitle: 'Pair everyday adjectives cleanly with their preposition + case (stolz auf, zufrieden mit) or direct Dativ (mir ist kalt).',
    neSubtitle: 'stolz auf (+Akk), interessiert an (+Dat), र mir ist wichtig/angenehm जस्ता एड्जेक्टिभ जोडी सिक्नुहोस्।',
    patternPreview: 'stolz auf dich (+Akk) · zufrieden mit dem Ergebnis (+Dat) · Das ist mir sehr wichtig.',
    sourceRef: 'B-Grammatik §4.5, C-Grammatik §3.4',
    thumbScene: 'compliment-smile',
    searchTerms: '082 82 b2 adjektive mit präpositionen & direktem kasus adjectives tied to fixed prepositions & dativ/genitiv फिक्स प्रिपोजिसन र केस लिने एड्जेक्टिभ (stolz auf, mir ist wichtig) pair everyday adjectives cleanly with their preposition + case (stolz auf, zufrieden mit) or direct dativ (mir ist kalt). stolz auf (+akk), interessiert an (+dat), र mir ist wichtig/angenehm जस्ता एड्जेक्टिभ जोडी सिक्नुहोस्। stolz auf dich (+akk) · zufrieden mit dem ergebnis (+dat) · das ist mir sehr wichtig. b-grammatik §4.5, c-grammatik §3.4',
    colorKey: {
      aLabel: {
        en: 'Adjective + fixed prep (stolz auf, zufrieden mit)',
        ne: 'एड्जेक्टिभ + प्रिपोजिसन (stolz auf)',
      },
      bLabel: {
        en: 'Adjective + Dativ / Genitiv (mir peinlich, sich bewusst)',
        ne: 'एड्जेक्टिभ + Dativ / Genitiv',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Adjektiv + feste Präposition (+ Akkusativ oder Dativ)',
          en: 'Learn each everyday adjective together with its preposition and case',
          ne: 'हरेक खास एड्जेक्टिभलाई त्यसको फिक्स प्रिपोजिसन र केससँगै सिक्नुहोस्',
        },
        explain: {
          en: 'Just like verbs, many German adjectives demand one exact preposition and case — memorize them as chunks: stolz auf + Akk, zufrieden mit + Dat, interessiert an + Dat.',
          ne: 'भर्बजस्तै धेरै जर्मन एड्जेक्टिभले पनि निश्चित प्रिपोजिसन र केस माग्छन् — यिनलाई एउटै प्याकमा सिक्नुहोस्: stolz auf (+Akk), zufrieden mit (+Dat), interessiert an (+Dat)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich bin richtig ' },
              {
                text: 'stolz auf dich',
                tone: 'a',
                arrow: { en: 'stolz auf + Akk', ne: 'auf + Akk रूप' },
                pos: 'top',
                align: 'right',
              },
              { text: ' und sehr ' },
              {
                text: 'zufrieden mit dem Ergebnis',
                tone: 'a',
                arrow: { en: 'zufrieden mit + Dat', ne: 'mit + Dat रूप' },
                align: 'left',
              },
              { text: '!' },
            ],
            gloss: {
              en: 'I am really proud of you and very satisfied with the result!',
              ne: 'मलाई तिमीमाथि एकदमै गर्व छ र नतिजासँग एकदम खुसी छु!',
            },
          },
          {
            parts: [
              { text: 'Lakshmi ist sehr ' },
              {
                text: 'interessiert an',
                tone: 'a',
                arrow: { en: 'an + Dativ', ne: 'an + Dativ रूप' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'diesem Projekt',
                tone: 'a',
                arrow: { en: 'dem -> diesem', ne: 'Dativ रूप' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi is very interested in this project.',
              ne: 'लक्ष्मीलाई यो प्रोजेक्टमा एकदमै चासो छ।',
            },
          },
        ],
        scene: 'compliment-smile',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Top B2 adjective + preposition chunks',
            ne: 'B2 का मुख्य एड्जेक्टिभ + प्रिपोजिसन जोडी',
          },
          headers: [
            { label: { en: '+ Akkusativ', ne: '+ Akkusativ लिने' }, tone: 'a' },
            { label: { en: '+ Dativ', ne: '+ Dativ लिने' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'stolz auf (proud of)', tone: 'a' }, { text: 'interessiert an (interested in)', tone: 'a' }],
            [{ text: 'neidisch auf (jealous of)', tone: 'a' }, { text: 'zufrieden mit (satisfied with)', tone: 'a' }],
            [{ text: 'typisch für (typical of)', tone: 'a' }, { text: 'abhängig von (dependent on)', tone: 'a' }],
            [{ text: 'bekannt für (known for)', tone: 'a' }, { text: 'freundlich zu (friendly to)', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Before a dass-clause or referring back to a thing, glue da(r)- onto the preposition: "Ich bin froh darüber, dass du kommst." Watch out: say "stolz auf dich", never "stolz von dir"!',
          ne: 'पछाडि dass-क्लज आउँदा वा निर्जीव कुरा जनाउँदा प्रिपोजिसनमा da(r)- जोड्नुहोस् ("Ich bin froh darüber, dass...")। सधैँ "stolz auf dich" भन्नुहोस्, "stolz von dir" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Köln ist ' },
              { text: 'bekannt für seinen', tone: 'a' },
              { text: ' berühmten Dom.' },
            ],
            gloss: {
              en: 'Cologne is famous for its well-known cathedral.',
              ne: 'कोलोन आफ्नो प्रसिद्ध क्याथेड्रलको लागि चिनिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Der Ausflug ist ' },
              { text: 'abhängig vom', tone: 'a' },
              { text: ' Wetter am Sonntag.' },
            ],
            gloss: {
              en: 'The trip depends on the weather on Sunday.',
              ne: 'घुम्न जाने कुरा आइतबारको मौसममा भर पर्छ।',
            },
          },
          {
            parts: [
              { text: 'Alle Kolleginnen waren sofort sehr ' },
              { text: 'freundlich zu mir', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'All colleagues were very friendly to me right away.',
              ne: 'सबै सहकर्मीहरू सुरुदेखि नै मसँग एकदमै मिलनसार थिए।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Bist du zufrieden mit deiner neuen WG?' }],
            gloss: { en: 'Are you happy with your new shared flat?', ne: 'तिम्रो नयाँ WG सँग सन्तुष्ट छौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Total! Und ich bin echt ' },
              { text: 'froh über', tone: 'a' },
              { text: ' die kurze Fahrt zur Uni.' },
            ],
            gloss: { en: 'Totally! And I am really glad about the short ride to university.', ne: 'एकदमै! अनि युनिभर्सिटी पुग्न छोटो बाटो भएकोमा झन् खुसी छु।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Adjektive mit direktem Dativ (mir ist wichtig / peinlich / kalt)',
          en: 'Express personal feelings & relations with direct Dativ',
          ne: 'आफ्नो अनुभूति र सम्बन्ध देखाउने Dativ एड्जेक्टिभ',
        },
        explain: {
          en: 'No preposition needed for many personal-feeling adjectives: simply put the person experiencing it in Dativ (mir, dir, ihm, ihr, meinem Vater).',
          ne: 'आफ्नो अनुभूति वा कसैप्रतिको भाव बताउन प्रिपोजिसन चाहिँदैन — अनुभव गर्ने मान्छेलाई सिधै Dativ (mir, dir, ihm, ihr...) मा राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ehrliche Kommunikation ist ' },
              {
                text: 'mir',
                tone: 'b',
                arrow: { en: 'to me (Dativ)', ne: 'मलाई (Dativ)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' im Team besonders ' },
              {
                text: 'wichtig',
                tone: 'b',
                arrow: { en: 'no prep needed!', ne: 'प्रिपोजिसन पर्दैन!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Honest communication in the team is especially important to me.',
              ne: 'टिममा इमानदार संवाद मलाई विशेष महत्त्वपूर्ण लाग्छ।',
            },
          },
          {
            parts: [
              { text: 'Ich bin ' },
              {
                text: 'dir',
                tone: 'b',
                arrow: { en: 'person in Dativ', ne: 'मान्छे Dativ मा' },
                pos: 'top',
                align: 'right',
              },
              { text: ' wirklich sehr ' },
              {
                text: 'dankbar',
                tone: 'b',
                arrow: { en: 'grateful to you', ne: 'तिमीप्रति आभारी' },
                align: 'left',
              },
              { text: ' für deine Hilfe!' },
            ],
            gloss: {
              en: 'I am really very grateful to you for your help!',
              ne: 'तिम्रो सहयोगको लागि म तिमीप्रति साँच्चै आभारी छु!',
            },
          },
        ],
        scene: 'support-comfort',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Everyday Dativ adjectives (person = Dativ!)',
            ne: 'दैनिक चल्ने Dativ एड्जेक्टिभहरू',
          },
          headers: [
            { label: { en: 'Pattern', ne: 'ढाँचा' }, tone: 'b' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'Das ist mir wichtig / egal / recht.', tone: 'b' }, { text: 'important / doesn\'t matter / fine with me' }],
            [{ text: 'Das ist mir peinlich / unangenehm.', tone: 'b' }, { text: 'embarrassing / uncomfortable for me' }],
            [{ text: 'Mir ist kalt / warm / schlecht.', tone: 'b' }, { text: 'I feel cold / warm / sick' }],
            [{ text: 'Sie ist ihrer Mutter sehr ähnlich.', tone: 'b' }, { text: 'She looks / acts very similar to her mother' }],
          ],
        },
        memo: {
          en: 'Notice how "Das ist mir wichtig / peinlich" matches Nepali "मलाई यो महत्त्वपूर्ण छ / लाज लाग्यो"! The person feeling it sits cleanly in Dativ (mir). Say "Mir ist kalt", not "Ich bin kalt"!',
          ne: 'नेपालीको "मलाई यो महत्त्वपूर्ण छ / लाज लाग्यो / जाडो भयो" ठ्याक्कै यही Dativ हो! अनुभव गर्ने मान्छे सधैँ mir मा बस्छ: "Mir ist kalt" भन्नुहोस्, "Ich bin kalt" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Tobias ist ' },
              { text: 'seinem älteren Bruder', tone: 'b' },
              { text: ' unglaublich ' },
              { text: 'ähnlich', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Tobias is incredibly similar to his older brother.',
              ne: 'टोबियास आफ्नो दाइसँग अचम्मै मिल्दोजुल्दो छ।',
            },
          },
          {
            parts: [
              { text: 'Es war ' },
              { text: 'mir', tone: 'b' },
              { text: ' furchtbar ' },
              { text: 'peinlich', tone: 'b' },
              { text: ', als ich seinen Namen vergessen habe.' },
            ],
            gloss: {
              en: 'I was terribly embarrassed when I forgot his name.',
              ne: 'उसको नाम बिर्सिँदा मलाई साह्रै लाज लाग्यो।',
            },
          },
          {
            parts: [
              { text: 'Ist ' },
              { text: 'Ihnen', tone: 'b' },
              { text: ' diese Adresse ' },
              { text: 'bekannt', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Is this address familiar to you?',
              ne: 'तपाईंलाई यो ठेगाना थाहा छ?',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wollen wir lieber drinnen sitzen oder draußen auf der Terrasse?' }],
            gloss: { en: 'Shall we sit inside or outside on the terrace?', ne: 'भित्र बसौँ कि बाहिर टेरेसमा?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Das ist ' },
              { text: 'mir', tone: 'b' },
              { text: ' völlig ' },
              { text: 'egal', tone: 'b' },
              { text: ' — such du gern aus!' },
            ],
            gloss: { en: 'I do not mind at all — you choose!', ne: 'मलाई जता बसे नि हुन्छ — तिमी नै छान!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Gehobene Adjektive mit Genitiv (sich einer Sache bewusst sein)',
          en: 'Spot high-level Genitiv adjectives in articles & essays',
          ne: 'लेख र निबन्धमा आउने खास Genitiv एड्जेक्टिभहरू',
        },
        explain: {
          en: 'A handful of crisp B2/C1 adjectives take a direct Genitiv object — especially sich einer Sache bewusst sein (aware of) and sich einer Sache sicher sein (sure of).',
          ne: 'अलि औपचारिक लेख, समाचार र B2/C1 निबन्धमा केही एड्जेक्टिभले सिधै Genitiv लिन्छन् — खासगरी sich einer Sache bewusst sein (सचेत हुनु) र sicher sein (ढुक्क हुनु)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wir sind uns ' },
              {
                text: 'dieser großen Verantwortung',
                tone: 'b',
                arrow: { en: 'Genitiv (die -> dieser)', ne: 'Genitiv रूप' },
                pos: 'top',
                align: 'right',
              },
              { text: ' voll ' },
              {
                text: 'bewusst',
                tone: 'b',
                arrow: { en: 'aware of', ne: 'पूर्ण सचेत' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We are fully aware of this great responsibility.',
              ne: 'हामी यो ठूलो जिम्मेवारीप्रति पूर्ण रूपमा सचेत छौँ।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'b',
        memo: {
          en: 'With bewusst sein and sicher sein, include the little reflexive Dativ pronoun (Ich bin mir des Risikos bewusst / Sie ist sich ihres Erfolgs sicher). Even recognizing these gives your B2/C1 reading a huge boost!',
          ne: 'bewusst sein र sicher sein सँग सानो रिफ्लेक्सिभ Dativ शब्द (mir/uns/sich) पनि आउँछ: "Ich bin mir des Risikos bewusst" (म यो जोखिमप्रति सचेत छु)।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Jonas ist sich ' },
              { text: 'seiner Sache', tone: 'b' },
              { text: ' absolut ' },
              { text: 'sicher', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas is absolutely sure of his case.',
              ne: 'जोनस आफ्नो कुरामा शतप्रतिशत ढुक्क छ।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi ist bereits ' },
              { text: 'dreier Sprachen', tone: 'b' },
              { text: ' ' },
              { text: 'mächtig', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi already has command of three languages.',
              ne: 'लक्ष्मीलाई पहिले नै तीनवटा भाषामा राम्रो दखल छ।',
            },
          },
          {
            parts: [
              { text: 'Ich bin mir ' },
              { text: 'des Risikos', tone: 'b' },
              { text: ' ' },
              { text: 'bewusst', tone: 'b' },
              { text: ', aber ich wage den Schritt.' },
            ],
            gloss: {
              en: 'I am aware of the risk, but I am taking the step.',
              ne: 'म जोखिमबारे सचेत छु, तर म यो कदम चाल्छु।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Weißt du eigentlich, wie viel Arbeit eine eigene Firma macht?' }],
            gloss: { en: 'Do you actually know how much work your own company takes?', ne: 'आफ्नै कम्पनी चलाउन कति मेहनत लाग्छ थाहा छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, ich bin mir ' },
              { text: 'der Risiken', tone: 'b' },
              { text: ' völlig ' },
              { text: 'bewusst', tone: 'b' },
              { text: ' — genau deshalb plane ich gründlich.' },
            ],
            gloss: { en: 'Yes, I am completely aware of the risks — that is exactly why I plan thoroughly.', ne: 'अँ, म जोखिमहरूबारे पूर्ण सचेत छु — त्यही भएर त गहिरो योजना बनाउँदै छु।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Learn adjective + preposition + case as one chunk: stolz auf + Akk, typisch für + Akk, interessiert an + Dat, zufrieden mit + Dat (Ich bin stolz auf dich).',
        'Put the person in direct Dativ for personal-feeling adjectives without a preposition (Das ist mir wichtig / Mir ist kalt / Ich bin dir dankbar).',
        'Recognize formal Genitiv adjectives like sich einer Sache bewusst sein and sich einer Sache sicher sein for B2/C1 reading & essays (Ich bin mir des Risikos bewusst).',
      ],
      ne: [
        'एड्जेक्टिभ, प्रिपोजिसन र केस एउटै जोडीमा सिक्नुहोस्: stolz auf + Akk, typisch für + Akk, interessiert an + Dat, zufrieden mit + Dat (Ich bin stolz auf dich)।',
        'आफ्नो अनुभूति देखाउन प्रिपोजिसनबिनै सिधै Dativ चलाउनुहोस् (Das ist mir wichtig / Mir ist kalt / Ich bin dir dankbar)।',
        'औपचारिक लेखन र पढाइमा sich einer Sache bewusst sein र sicher sein जस्ता Genitiv जोडी चिन्नुहोस् (Ich bin mir des Risikos bewusst)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose the right preposition', ne: 'सही प्रिपोजिसन छान्नुहोस्' },
        instruction: { en: 'Tap the fixed preposition that goes with each adjective.', ne: 'प्रत्येक एड्जेक्टिभसँग मिल्ने फिक्स प्रिपोजिसन छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Meine Eltern sind stolz',
          options: ['auf', 'von'],
          circled: 'auf',
          after: 'mich.',
        },
        slashItems: [
          { id: '082-s1', before: 'Hannah ist sehr interessiert', options: ['an', 'für', 'mit'], correct: 'an', after: 'moderner Architektur.' },
          { id: '082-s2', before: 'Seid ihr zufrieden', options: ['mit', 'über', 'auf'], correct: 'mit', after: 'dem neuen Kursbuch?' },
          { id: '082-s3', before: 'Das Wetter hier ist typisch', options: ['für', 'an', 'von'], correct: 'für', after: 'den April.' },
          { id: '082-s4', before: 'Viele Studierende sind finanziell abhängig', options: ['von', 'mit', 'auf'], correct: 'von', after: 'einem Nebenjob.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Fill in the right preposition + case or direct Dativ', ne: 'प्रिपोजिसन + केस वा सिधा Dativ भर्नुहोस्' },
        instruction: { en: 'Write the missing chunk with the exact case ending.', ne: 'सही केस अन्त्यसहित छुटेको भाग लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Das ist',
          cue: 'ich (Dat) / sehr wichtig',
          answer: 'mir sehr wichtig',
          after: '.',
        },
        transformItems: [
          {
            id: '082-t1',
            before: 'Ich bin',
            cue: 'du (Dat) / wirklich dankbar',
            accepted: ['dir wirklich dankbar'],
            displayAnswer: 'dir wirklich dankbar',
            after: '.',
          },
          {
            id: '082-t2',
            before: 'Lena ist',
            cue: 'ihre Schwester (Dat) / sehr ähnlich',
            accepted: ['ihrer Schwester sehr ähnlich', 'ihrer Schwester sehr aehnlich'],
            displayAnswer: 'ihrer Schwester sehr ähnlich',
            after: '.',
          },
          {
            id: '082-t3',
            before: 'Wir sind stolz',
            cue: 'auf + unser Team (Akk)',
            accepted: ['auf unser Team'],
            displayAnswer: 'auf unser Team',
            after: '.',
          },
          {
            id: '082-t4',
            before: 'Ben ist enttäuscht',
            cue: 'von + das Ergebnis (Dat)',
            accepted: ['von dem Ergebnis', 'vom Ergebnis'],
            displayAnswer: 'vom Ergebnis',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Pick the right case (Dativ or Genitiv)', ne: 'सही केस (Dativ वा Genitiv) छान्नुहोस्' },
        instruction: { en: 'Tap the form that fits each direct-case adjective.', ne: 'एड्जेक्टिभअनुसार मिल्ने Dativ वा Genitiv रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich bin mir',
          options: ['des Risikos', 'dem Risiko'],
          circled: 'des Risikos',
          after: 'bewusst.',
        },
        slashItems: [
          { id: '082-s5', before: 'Die Panne war', options: ['mir', 'mich'], correct: 'mir', after: 'wirklich peinlich.' },
          { id: '082-s6', before: 'Wir sind uns', options: ['der Verantwortung', 'die Verantwortung'], correct: 'der Verantwortung', after: 'bewusst.' },
          { id: '082-s7', before: 'Ist', options: ['dir', 'dich'], correct: 'dir', after: 'heute nicht kalt ohne Jacke?' },
          { id: '082-s8', before: 'Sie ist sich', options: ['ihres Erfolgs', 'ihrem Erfolg'], correct: 'ihres Erfolgs', after: 'ganz sicher.' },
        ],
      },
    ],
    yourTurn: {
      id: '082-own',
      cue: {
        en: 'Write one German sentence using an adjective + preposition (stolz auf, zufrieden mit, interessiert an) or a direct Dativ adjective (Das ist mir wichtig / peinlich / egal).',
        ne: 'एड्जेक्टिभ + प्रिपोजिसन (stolz auf, zufrieden mit, interessiert an) वा सिधा Dativ एड्जेक्टिभ (mir wichtig/egal) राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich bin sehr zufrieden mit meinen Fortschritten in Deutsch.',
      placeholder: {
        en: 'e.g. Ich bin stolz auf ... / Das ist mir sehr wichtig ...',
        ne: 'जस्तै: Ich bin stolz auf ... / Das ist mir sehr wichtig ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:stolz|zufrieden|interessiert|abhängig|abhaengig|typisch|bekannt|freundlich|enttäuscht|enttaeuscht|froh|wichtig|egal|peinlich|dankbar|aehnlich|bewusst|sicher|kalt|warm|neidisch|unangenehm|angenehm|schlecht|recht|mächtig|maechtig|böse|boese|wütend|wuetend|glücklich|gluecklich|traurig|gespannt|neugierig|bereit|fertig|verantwortlich|verliebt|verheiratet|befreundet|zuständig|zustaendig|geeignet|eifersüchtig|eifersuechtig|aergerlich|ueberrascht|ueberzeugt)\\b|(?:^|\\s)(?:ähnlich|ärgerlich|überrascht|überzeugt)\\b'],
          ['\\b(?:auf|mit|an|am|im|von|vom|für|fuer|zu|zum|zur|ueber|darauf|damit|daran|davon|dafür|dafuer|darüber|darueber|dazu|mir|dir|ihm|ihr|uns|euch|ihnen|dem|den|des|der|einem|einer|eines|meinem|meiner|meines|deinem|deiner|deines|seinem|seiner|seines|ihrem|ihrer|ihres|unserem|unserer|diesem|dieser|dieses)\\b|(?:^|\\s)über\\b'],
        ],
        minWords: 5,
        hint: {
          en: 'Include an adjective like stolz auf, zufrieden mit, interessiert an, or mir ist wichtig/dankbar with the right case.',
          ne: 'stolz auf, zufrieden mit, interessiert an वा mir ist wichtig/dankbar जस्तो जोडी सही केससहित लेख्नुहोस्।',
        },
        success: {
          en: 'Clean pairing and exact case — great B2 accuracy!',
          ne: 'जोडी र केस दुवै मिलेको छ — गज्जबको सटीकता!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 083 — Modalpartikeln / Redepartikeln (doch, mal, ja, denn, halt, eben)
  // =========================================================================
  {
    id: '083',
    number: 83,
    sectionId: 8,
    stage: 3,
    cefr: 'B2',
    deTitle: 'Modalpartikeln / Redepartikeln (doch, mal, ja, denn, halt, eben)',
    enTitle: 'Spoken flavor words that give German warmth & attitude',
    neTitle: 'जर्मन बोलचालमा भाव र मिठास थप्ने छोटा शब्द (doch, mal, ja, halt)',
    enSubtitle: 'Hear and use doch, mal, ja, denn, halt/eben, eigentlich, and ruhig — and park them in the right middle slot.',
    neSubtitle: 'बोलचाललाई रूखो हुनबाट जोगाउन र भाव देखाउन doch, mal, ja, denn, halt सही ठाउँमा प्रयोग गर्नुहोस्।',
    patternPreview: 'Komm mal her! · Das ist ja super! · Was ist denn los? · Das weißt du doch!',
    sourceRef: 'A-Grammatik §6.3, B-Grammatik §6.3, C-Grammatik §4.3',
    thumbScene: 'cafe-counter',
    searchTerms: '083 83 b2 modalpartikeln / redepartikeln (doch, mal, ja, denn, halt, eben) spoken flavor words that give german warmth & attitude जर्मन बोलचालमा भाव र मिठास थप्ने छोटा शब्द (doch, mal, ja, halt) hear and use doch, mal, ja, denn, halt/eben, eigentlich, and ruhig — and park them in the right middle slot. बोलचाललाई रूखो हुनबाट जोगाउन र भाव देखाउन doch, mal, ja, denn, halt सही ठाउँमा प्रयोग गर्नुहोस्। komm mal her! · das ist ja super! · was ist denn los? · das weißt du doch! a-grammatik §6.3, b-grammatik §6.3, c-grammatik §4.3',
    colorKey: {
      aLabel: {
        en: 'Warmth & surprise (mal, ruhig, ja, denn)',
        ne: 'नरम र अचम्म भाव (mal, ruhig, ja, denn)',
      },
      bLabel: {
        en: 'Shared knowledge & acceptance (doch, eben, halt, eigentlich)',
        ne: 'सहमति र वास्तविकता (doch, eben, halt)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Freundlicher klingen: mal, ruhig, denn, eigentlich',
          en: 'Soften requests, offer warm permission, and ask curious questions',
          ne: 'अनुरोध नरम बनाउने र मिठो प्रश्न सोध्ने शब्द: mal, ruhig, denn',
        },
        explain: {
          en: 'Without flavor words, German requests and questions can sound abrupt: mal makes requests friendly, ruhig gives warm permission, denn adds genuine curiosity, and eigentlich asks casually "by the way".',
          ne: 'यी छोटा शब्दविना जर्मन अनुरोध र प्रश्न रूखो सुनिन सक्छन्: mal ले अनुरोध नरम बनाउँछ ("...न"), ruhig ले खुलस्त अनुमति दिन्छ, denn ले चासो देखाउँछ, अनि eigentlich ले "अँ साँच्ची" जस्तो भाव दिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Kannst du mir ' },
              {
                text: 'mal',
                tone: 'a',
                arrow: { en: 'friendly softener', ne: 'नरम अनुरोध ("न")' },
                pos: 'top',
                align: 'right',
              },
              { text: ' kurz helfen? Und nimm ' },
              {
                text: 'ruhig',
                tone: 'a',
                arrow: { en: 'feel free!', ne: 'धक नमानी लेऊ!' },
                align: 'left',
              },
              { text: ' noch einen Keks!' },
            ],
            gloss: {
              en: 'Could you just give me a quick hand? And feel free to take another cookie!',
              ne: 'मलाई एकछिन सघाइदिन सक्छौ? अनि धक नमानी अर्को बिस्कुट पनि लेऊ है!',
            },
          },
          {
            parts: [
              { text: 'Was machst du ' },
              {
                text: 'denn',
                tone: 'a',
                arrow: { en: 'warm curiosity', ne: 'साँचो चासो ("त")' },
                pos: 'top',
                align: 'right',
              },
              { text: ' hier? Wohnst du ' },
              {
                text: 'eigentlich',
                tone: 'b',
                arrow: { en: 'by the way ...', ne: 'अँ साँच्ची ...' },
                align: 'left',
              },
              { text: ' hier in der Nähe?' },
            ],
            gloss: {
              en: 'What are you doing here? By the way, do you actually live nearby?',
              ne: 'यहाँ के गर्दै छौ त? अँ साँच्ची, तिमी यतै नजिक बस्छौ र?',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Four tone-softeners for friendly conversation',
            ne: 'बोलचाललाई मिठो बनाउने ४ शब्द',
          },
          headers: [
            { label: { en: 'Particle', ne: 'शब्द' }, tone: 'a' },
            { label: { en: 'Used in', ne: 'कुन वाक्यमा' } },
            { label: { en: 'Vibe', ne: 'भाव' } },
          ],
          rows: [
            [{ text: 'mal', tone: 'a' }, { text: 'Requests & imperatives' }, { text: 'Warm, casual ("just")' }],
            [{ text: 'ruhig', tone: 'a' }, { text: 'Imperatives & können' }, { text: 'Warm permission ("feel free!")' }],
            [{ text: 'denn', tone: 'a' }, { text: 'Questions ONLY' }, { text: 'Friendly interest (not interrogation)' }],
            [{ text: 'eigentlich', tone: 'b' }, { text: 'Questions / statements' }, { text: 'Casual "by the way / actually"' }],
          ],
        },
        memo: {
          en: 'Compare "Was machst du hier?" (sounds like a security guard!) with "Was machst du denn hier?" (warm, curious friend!). One tiny word transforms the whole mood.',
          ne: '"Was machst du hier?" रूखो वा सोधपुछजस्तो सुनिन्छ, तर "Was machst du denn hier?" ("यहाँ के गर्दै छौ त?") एकदमै आत्मीय र न्यानो सुनिन्छ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Komm ' },
              { text: 'mal', tone: 'a' },
              { text: ' her und schau dir das an!' },
            ],
            gloss: {
              en: 'Come over here for a sec and look at this!',
              ne: 'यता आऊ न अनि यो हेर त!',
            },
          },
          {
            parts: [
              { text: 'Du kannst das Fenster ' },
              { text: 'ruhig', tone: 'a' },
              { text: ' auflassen, mir ist nicht kalt.' },
            ],
            gloss: {
              en: 'You can go ahead and leave the window open, I am not cold.',
              ne: 'तिमी झ्याल खुला राख्दा हुन्छ, मलाई जाडो भएको छैन।',
            },
          },
          {
            parts: [
              { text: 'Wie spät ist es ' },
              { text: 'denn', tone: 'a' },
              { text: ' schon?' },
            ],
            gloss: {
              en: 'What time is it already?',
              ne: 'अहिले कति बज्यो त?',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Darf ich hier kurz mein Handy laden?' },
            ],
            gloss: { en: 'May I quickly charge my phone here?', ne: 'यहाँ एकछिन मेरो फोन चार्ज गरूँ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Klar, steck es ' },
              { text: 'ruhig', tone: 'a' },
              { text: ' da drüben ein! Möchtest du ' },
              { text: 'eigentlich', tone: 'b' },
              { text: ' auch einen Tee?' },
            ],
            gloss: { en: 'Sure, feel free to plug it in over there! By the way, would you like a tea too?', ne: 'हुन्छ नि, उतातिर धक नमानी जोड! अँ साँच्ची, चिया पनि खान्छौ?' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Gefühl & Haltung: ja, doch, eben / halt',
          en: 'Show surprise (ja), remind gently (doch), and shrug warmly (halt/eben)',
          ne: 'अचम्म (ja), सम्झना (doch) र "यस्तै त हो" (halt/eben)',
        },
        explain: {
          en: 'Use ja for pleasant or shocked surprise, doch to remind someone of something they already know (or to encourage), and halt/eben to accept something you cannot change.',
          ne: 'अचम्म वा खुसीमा ja, "तिमीलाई थाहै छ नि!" भन्न doch, अनि बदल्न नसकिने यथार्थ मान्न halt वा eben ("यस्तै त हो") चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Du sprichst ' },
              {
                text: 'ja',
                tone: 'a',
                arrow: { en: 'pleasant surprise!', ne: 'अचम्म / प्रशंसा ("त")' },
                pos: 'top',
                align: 'right',
              },
              { text: ' richtig gut Deutsch! Du lernst ' },
              {
                text: 'doch',
                tone: 'b',
                arrow: { en: 'shared fact (you know)', ne: 'थाहै छ नि ("नि")' },
                align: 'left',
              },
              { text: ' erst seit einem Jahr!' },
            ],
            gloss: {
              en: 'Wow, you speak really good German! After all, you have only been learning for a year!',
              ne: 'तिमी त कस्तो राम्रो जर्मन बोल्छौ! सिकेको एक वर्ष मात्र त भयो नि!',
            },
          },
          {
            parts: [
              { text: 'Der Zug ist weg — dann nehmen wir ' },
              {
                text: 'halt',
                tone: 'b',
                arrow: { en: 'can\'t change it', ne: 'अरू उपाय छैन' },
                align: 'right',
              },
              { text: ' den nächsten.' },
            ],
            gloss: {
              en: 'The train is gone — well, we will just take the next one then.',
              ne: 'ट्रेन छुट्यो — अब अर्को नै लिने त हो नि।',
            },
          },
        ],
        scene: 'reunion-hug',
        sceneTone: 'b',
        memo: {
          en: 'Huge Nepali superpower! Nepali uses these EXACT tone-particles every single sentence: नि (= doch!), त (= ja / denn!), न (= mal!), यस्तै त हो (= halt / eben!). Without them, German sounds robotic!',
          ne: 'नेपाली र जर्मनको सबैभन्दा मिठो मिलन! नेपालीमा हामी हरेक वाक्यमा बोल्ने नि (= doch), त (= ja / denn), न (= mal) र "यस्तै त हो" (= halt / eben) नै जर्मनका Modalpartikeln हुन्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Es schneit ' },
              { text: 'ja', tone: 'a' },
              { text: ' draußen! Schau ' },
              { text: 'mal', tone: 'a' },
              { text: ' raus!' },
            ],
            gloss: {
              en: 'Oh, it is snowing outside! Just look out!',
              ne: 'बाहिर त हिउँ परिरहेको छ! हेर न बाहिर!',
            },
          },
          {
            parts: [
              { text: 'Ich habe dir ' },
              { text: 'doch', tone: 'b' },
              { text: ' gestern die neue Adresse geschickt!' },
            ],
            gloss: {
              en: 'Come on, I sent you the new address yesterday!',
              ne: 'मैले हिजो तिमीलाई नयाँ ठेगाना पठाएको थिएँ नि!',
            },
          },
          {
            parts: [
              { text: 'Eine Sprache lernt man ' },
              { text: 'eben', tone: 'b' },
              { text: ' nicht über Nacht.' },
            ],
            gloss: {
              en: 'You simply do not learn a language overnight.',
              ne: 'भाषा त रातारात सिकिँदैन नि, यस्तै हो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Oh nein, mein Lieblingsbäcker hat heute schon zu!' },
            ],
            gloss: { en: 'Oh no, my favorite bakery is already closed today!', ne: 'ओहो, मेरो मनपर्ने बेकरी आज बन्द भइसकेछ!' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Heute ist ' },
              { text: 'doch', tone: 'b' },
              { text: ' Feiertag! Da backen wir ' },
              { text: 'halt', tone: 'b' },
              { text: ' schnell Pfannkuchen.' },
            ],
            gloss: { en: 'Today is a public holiday, remember! So we will just make pancakes quickly.', ne: 'आज बिदा हो नि! अब घरमै छिट्टै प्यानकेक बनाउने त हो।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Position: nie auf Platz 1, immer im Mittelfeld vor "nicht"',
          en: 'Park modal particles right after pronouns and BEFORE nicht!',
          ne: 'सही ठाउँ: कहिल्यै पहिलो ठाउँमा होइन, सधैँ बीचमा र nicht अगाडि',
        },
        explain: {
          en: 'Modal particles NEVER stand in Position 1, NEVER carry heavy stress, and sit in the middle field right after pronouns (ich, es, mir, dir) and right before nicht.',
          ne: 'Modalpartikeln कहिल्यै वाक्यको पहिलो ठाउँमा आउँदैनन् र तिनमा जोड दिइँदैन — यी सधैँ बीचको भागमा सर्वनाम (es, mir, dir) पछाडि र nicht अगाडि बस्छन्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das ist ' },
              {
                text: 'ja',
                tone: 'a',
                arrow: { en: 'BEFORE nicht!', ne: 'nicht भन्दा अगाडि!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'nicht',
                tone: 'b',
                arrow: { en: 'negation comes after', ne: 'nicht पछाडि' },
                align: 'left',
              },
              { text: ' schwer!' },
            ],
            gloss: {
              en: 'Hey, that isn\'t hard at all!',
              ne: 'यो त गाह्रो रहेनछ नि!',
            },
          },
          {
            parts: [
              { text: 'Ich habe es dir ' },
              {
                text: 'doch',
                tone: 'b',
                arrow: { en: 'AFTER pronouns es dir!', ne: 'es dir पछाडि!' },
                align: 'right',
              },
              { text: ' schon erklärt!' },
            ],
            gloss: {
              en: 'I already explained it to you, remember!',
              ne: 'मैले तिमीलाई यो पहिले नै बुझाएको थिएँ नि!',
            },
          },
        ],
        scene: 'home-living',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'The exact middle-field slot for modal particles',
            ne: 'Modalpartikeln को पक्का स्थान',
          },
          headers: [
            { label: { en: 'Slot 1 + Verb', ne: 'ठाउँ १ + भर्ब' } },
            { label: { en: 'Pronouns', ne: 'सर्वनाम' } },
            { label: { en: 'Particle', ne: 'पार्टिकल' }, tone: 'a' },
            { label: { en: 'nicht / New info', ne: 'nicht / नयाँ कुरा' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Das ist' }, { text: '—' }, { text: 'ja', tone: 'a' }, { text: 'nicht weit!', tone: 'b' }],
            [{ text: 'Kannst du' }, { text: 'es mir' }, { text: 'mal', tone: 'a' }, { text: 'zeigen?', tone: 'b' }],
            [{ text: 'Ich habe' }, { text: 'es ihm' }, { text: 'doch', tone: 'b' }, { text: 'nicht versprochen!', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Golden rule: pronouns first -> particle -> nicht -> rest! Say "Das ist ja nicht schwer", not "Das ist nicht ja schwer". And you can even stack two warmly: "Komm doch mal vorbei!"',
          ne: 'सुनौलो क्रम: सर्वनाम -> पार्टिकल -> nicht -> बाँकी! "Das ist ja nicht schwer" भन्नुहोस्, "Das ist nicht ja schwer" नभन्नुहोस्। कहिलेकाहीँ दुइटा सँगै पनि आउँछन्: "Komm doch mal vorbei!"',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Kannst du es mir ' },
              { text: 'mal', tone: 'a' },
              { text: ' kurz schicken?' },
            ],
            gloss: {
              en: 'Could you quickly send it to me?',
              ne: 'तिमी मलाई त्यो एकछिन पठाइदेऊ न?',
            },
          },
          {
            parts: [
              { text: 'Das war ' },
              { text: 'doch', tone: 'b' },
              { text: ' gar nicht so kompliziert!' },
            ],
            gloss: {
              en: 'That really wasn\'t so complicated after all!',
              ne: 'त्यो त त्यति झन्झटिलो रहेनछ नि!',
            },
          },
          {
            parts: [
              { text: 'Komm ' },
              { text: 'doch mal', tone: 'b' },
              { text: ' am Wochenende bei uns vorbei!' },
            ],
            gloss: {
              en: 'Hey, do drop by our place sometime on the weekend!',
              ne: 'विकएन्डमा एकचोटि हाम्रो घरतिर आऊ न है!',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Entschuldige, ich finde das Dokument einfach nicht.' }],
            gloss: { en: 'Sorry, I just cannot find the document.', ne: 'माफ गर, मैले त्यो डकुमेन्ट भेट्नै सकिनँ।' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Kein Stress — es liegt ' },
              { text: 'ja', tone: 'a' },
              { text: ' noch im geteilten Ordner. Ich schicke es dir ' },
              { text: 'mal', tone: 'a' },
              { text: ' eben!' },
            ],
            gloss: { en: 'No stress — it is still in the shared folder after all. Let me just send it to you quick!', ne: 'चिन्ता नगर — सेयर फोल्डरमै छ त। म अहिले नै पठाइदिन्छु नि!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Soften requests with mal, give warm permission with ruhig, and make questions genuinely curious with denn or eigentlich (Kannst du mir mal helfen? / Was ist denn los?).',
        'Express surprise with ja, remind of shared facts with doch, and shrug warmly at unchangeable facts with halt or eben (Du sprichst ja toll Deutsch! / So ist das halt).',
        'Never put a modal particle in Position 1 — park it unstressed in the middle field right after pronouns and before nicht (Das ist ja nicht schwer!).',
      ],
      ne: [
        'अनुरोध नरम बनाउन mal, खुलस्त अनुमति दिन ruhig अनि न्यानो प्रश्नमा denn वा eigentlich चलाउनुहोस् (Kannst du mir mal helfen? / Was ist denn los?)।',
        'अचम्ममा ja, "थाहै छ नि" मा doch अनि "यस्तै त हो" भन्न halt वा eben चलाउनुहोस् (Du sprichst ja toll Deutsch! / So ist das halt)।',
        'Modalpartikeln कहिल्यै पहिलो ठाउँमा आउँदैनन् — बीचमा सर्वनामपछाडि र nicht अगाडि राख्नुहोस् (Das ist ja nicht schwer!)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right spoken flavor word', ne: 'भावअनुसार सही शब्द छान्नुहोस्' },
        instruction: { en: 'Tap the modal particle that creates the right tone for each situation.', ne: 'प्रत्येक परिस्थितिमा मिल्ने भाव थप्ने शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Freundliche Bitte: Kannst du mir',
          options: ['mal', 'denn'],
          circled: 'mal',
          after: 'das Salz geben?',
        },
        slashItems: [
          { id: '083-s1', before: 'Neugierige Frage: Wie heißt dein Hund', options: ['denn', 'ruhig', 'halt'], correct: 'denn', after: '?' },
          { id: '083-s2', before: 'Freundliche Erlaubnis: Nimm', options: ['ruhig', 'denn', 'doch nicht'], correct: 'ruhig', after: 'noch ein Stück Kuchen!' },
          { id: '083-s3', before: 'Überraschung: Oh, es regnet', options: ['ja', 'denn', 'ruhig'], correct: 'ja', after: 'schon wieder!' },
          { id: '083-s4', before: 'Erinnerung ("Du weißt es!"): Ich habe dir das', options: ['doch', 'denn', 'ruhig'], correct: 'doch', after: 'gestern gesagt!' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Spot the exact word order', ne: 'सही ठाउँ छान्नुहोस्' },
        instruction: { en: 'Choose the version with the natural German middle-field word order.', ne: 'स्वाभाविक जर्मन वाक्यक्रम भएको विकल्प छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Überrascht:',
          options: ['Das ist ja nicht teuer!', 'Das ist nicht ja teuer!'],
          circled: 'Das ist ja nicht teuer!',
          after: '',
        },
        slashItems: [
          { id: '083-s5', before: 'Erinnerung:', options: ['Das weißt du doch!', 'Doch weißt du das!'], correct: 'Das weißt du doch!', after: '' },
          { id: '083-s6', before: 'Bitte mit Pronomen:', options: ['Gib es mir mal kurz!', 'Gib mal es mir kurz!'], correct: 'Gib es mir mal kurz!', after: '' },
          { id: '083-s7', before: 'Akzeptanz:', options: ['Dann warten wir halt noch kurz.', 'Halt warten wir dann noch kurz.'], correct: 'Dann warten wir halt noch kurz.', after: '' },
          { id: '083-s8', before: 'Vor "nicht":', options: ['Das war doch gar nicht schwer!', 'Das war gar nicht doch schwer!'], correct: 'Das war doch gar nicht schwer!', after: '' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Add the right particle in the middle slot', ne: 'सही ठाउँमा पार्टिकल थप्नुहोस्' },
        instruction: { en: 'Rewrite the phrase adding the modal particle from the cue in the right slot.', ne: 'संकेतको पार्टिकललाई ठीक बीचको ठाउँमा राखेर लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Komm her! ->',
          cue: '+ mal',
          answer: 'Komm mal her',
          after: '!',
        },
        transformItems: [
          {
            id: '083-t1',
            before: 'Was ist los? ->',
            cue: '+ denn',
            accepted: ['Was ist denn los'],
            displayAnswer: 'Was ist denn los',
            after: '?',
          },
          {
            id: '083-t2',
            before: 'Das ist nicht weit! ->',
            cue: '+ ja',
            accepted: ['Das ist ja nicht weit'],
            displayAnswer: 'Das ist ja nicht weit',
            after: '!',
          },
          {
            id: '083-t3',
            before: 'Du kannst das Buch behalten. ->',
            cue: '+ ruhig',
            accepted: ['Du kannst das Buch ruhig behalten', 'Du kannst ruhig das Buch behalten'],
            displayAnswer: 'Du kannst das Buch ruhig behalten',
            after: '.',
          },
          {
            id: '083-t4',
            before: 'So ist das. ->',
            cue: '+ halt',
            accepted: ['So ist das halt'],
            displayAnswer: 'So ist das halt',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '083-own',
      cue: {
        en: 'Write one natural spoken German line using mal, doch, ja, denn, ruhig, or halt in the right middle-field slot.',
        ne: 'mal, doch, ja, denn, ruhig वा halt मध्ये कुनै शब्द सही ठाउँमा राखेर एउटा स्वाभाविक बोलचालको जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Kannst du mir mal kurz helfen? Das ist ja nicht schwer!',
      placeholder: {
        en: 'e.g. Komm mal her! / Das ist ja super!',
        ne: 'जस्तै: Komm mal her! / Das ist ja super!',
      },
      checkRule: {
        groups: [
          ['[a-zäöüß0-9]\\s+(?:mal|doch|ja|denn|ruhig|halt|eben|eigentlich)(?=$|[\\s.,!?;])'],
          ['\\b(?:ich|du|er|sie|es|wir|ihr|das|der|die|den|dem|des|ein|eine|einen|einem|einer|was|wie|wo|woher|wohin|wer|wann|warum|wieso|komm|nimm|schau|gib|sag|mach|hilf|bleib|geh|fahr|trink|iss|lies|warte|zeig|frag|hör|hoer|lass|setz|hol|bring|probier|versuch|kann|kannst|können|koennen|musst|darfst|möchtest|moechtest|ist|sind|war|bin|bist|seid|wird|werden|wurde|hast|hat|haben|habt|nicht|kein|keine|schon|noch|sehr|ganz|gut|super|toll|so|heute|hier|dort)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Put one particle (mal, doch, ja, denn, ruhig, halt, eben, or eigentlich) inside the sentence — never in Position 1!',
          ne: 'mal, doch, ja, denn, ruhig, halt वा eben लाई वाक्यको बीचतिर सही ठाउँमा राख्नुहोस्।',
        },
        success: {
          en: 'So warm and authentic — you sound like a local in Berlin!',
          ne: 'एकदमै न्यानो र स्वाभाविक — ठ्याक्कै स्थानीय जर्मनजस्तै सुनियो!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 084 — Wortstellung: Vorfeld, Mittelfeld (TeKaMoLo) & Nachfeld
  // =========================================================================
  {
    id: '084',
    number: 84,
    sectionId: 8,
    stage: 3,
    cefr: 'B2',
    deTitle: 'Wortstellung: Vorfeld, Mittelfeld (TeKaMoLo) & Nachfeld',
    enTitle: 'Sentence fields & the TeKaMoLo middle-field order',
    neTitle: 'वाक्यका तीन भाग र TeKaMoLo क्रम (कहिले -> किन -> कसरी -> कहाँ)',
    enSubtitle: 'Organize busy German sentences effortlessly with TeKaMoLo inside the middle field and light overflow into the Nachfeld.',
    neSubtitle: 'लामो वाक्यमा समय -> कारण -> तरिका -> ठाउँ (TeKaMoLo) मिलाउनुहोस् र तुलना वा लामो भाग पछाडि राख्नुहोस्।',
    patternPreview: 'Ich fahre [morgen] [wegen der Arbeit] [mit dem Zug] [nach Berlin]. · ... besser als letztes Jahr.',
    sourceRef: 'B-Grammatik §7.2.1, §7.2.2, C-Grammatik §5.2',
    thumbScene: 'transit-train',
    searchTerms: '084 84 b2 wortstellung: vorfeld, mittelfeld (tekamolo) & nachfeld sentence fields & the tekamolo middle-field order वाक्यका तीन भाग र tekamolo क्रम (कहिले -> किन -> कसरी -> कहाँ) organize busy german sentences effortlessly with tekamolo inside the middle field and light overflow into the nachfeld. लामो वाक्यमा समय -> कारण -> तरिका -> ठाउँ (tekamolo) मिलाउनुहोस् र तुलना वा लामो भाग पछाडि राख्नुहोस्। ich fahre [morgen] [wegen der arbeit] [mit dem zug] [nach berlin]. · ... besser als letztes jahr. b-grammatik §7.2.1, §7.2.2, c-grammatik §5.2',
    colorKey: {
      aLabel: {
        en: 'Mittelfeld order (TeKaMoLo: Time -> Cause -> Manner -> Place)',
        ne: 'बीचको क्रम (TeKaMoLo: समय-कारण-तरिका-ठाउँ)',
      },
      bLabel: {
        en: 'Nachfeld (comparisons & heavy tails after right bracket)',
        ne: 'अन्त्यपछिको भाग (तुलना र लामो कुरा)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Das Mittelfeld: Te-Ka-Mo-Lo (Wann -> Warum -> Wie -> Wohin)',
          en: 'Stack extra details inside the middle field in TeKaMoLo order',
          ne: 'वाक्यको बीचमा समय -> कारण -> तरिका -> ठाउँ (TeKaMoLo) क्रममा राख्नुहोस्',
        },
        explain: {
          en: 'Inside the Mittelfeld (between your Slot-2 verb and the closing verb at the end), organize adverb details in TeKaMoLo order: Temporal (when) -> Kausal (why) -> Modal (how) -> Lokal (where).',
          ne: 'वाक्यको बीचको भाग (Mittelfeld) मा धेरै जानकारी राख्दा सधैँ TeKaMoLo क्रम मिलाउनुहोस्: समय (कहिले) -> कारण (किन) -> तरिका (कसरी) -> ठाउँ (कहाँ)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich fahre ' },
              {
                text: 'morgen',
                tone: 'a',
                arrow: { en: 'Te: when', ne: 'Te: कहिले' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'wegen der Arbeit',
                tone: 'a',
                arrow: { en: 'Ka: why', ne: 'Ka: किन' },
                align: 'center',
              },
              { text: ' ' },
              {
                text: 'mit dem Zug',
                tone: 'a',
                arrow: { en: 'Mo: how', ne: 'Mo: कसरी' },
                pos: 'top',
                align: 'center',
              },
              { text: ' ' },
              {
                text: 'nach Berlin',
                tone: 'a',
                arrow: { en: 'Lo: where', ne: 'Lo: कहाँ' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I am going to Berlin by train tomorrow because of work.',
              ne: 'म भोलि कामको कारणले रेलमा बर्लिन जाँदै छु।',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'The TeKaMoLo blueprint inside the Mittelfeld',
            ne: 'Mittelfeld भित्र TeKaMoLo को ढाँचा',
          },
          headers: [
            { label: { en: 'Vorfeld + Verb', ne: 'पहिलो भाग + भर्ब' } },
            { label: { en: 'Te (When)', ne: 'समय' }, tone: 'a' },
            { label: { en: 'Ka (Why)', ne: 'कारण' }, tone: 'a' },
            { label: { en: 'Mo (How)', ne: 'तरिका' }, tone: 'a' },
            { label: { en: 'Lo (Where)', ne: 'ठाउँ' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Lakshmi fliegt' }, { text: 'im Mai', tone: 'a' }, { text: 'wegen einer Hochzeit', tone: 'a' }, { text: 'mit ihrer Familie', tone: 'a' }, { text: 'nach Nepal.', tone: 'a' }],
            [{ text: 'Jonas blieb' }, { text: 'gestern', tone: 'a' }, { text: 'wegen einer Erkältung', tone: 'a' }, { text: 'ganz ruhig', tone: 'a' }, { text: 'im Bett.', tone: 'a' }],
            [{ text: 'Morgen fahren wir' }, { text: '(in Vorfeld!)' }, { text: 'aus Spaß', tone: 'a' }, { text: 'mit dem Rad', tone: 'a' }, { text: 'an den See.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Nepali mirrors TeKaMoLo naturally! "म भोलि कामले रेलमा बर्लिन जान्छु" goes Time -> Cause -> Manner -> Place too — unlike English, which puts Place before Time. And you can pull ANY one chunk into the Vorfeld (Slot 1) for focus!',
          ne: 'नेपाली र जर्मनको क्रम गज्जब मिल्छ! "म भोलि (Te) कामले (Ka) रेलमा (Mo) बर्लिन (Lo) जान्छु" — अङ्ग्रेजीमा ठाउँ पहिले आए पनि जर्मनमा ठ्याक्कै नेपालीजस्तै समय पहिले र ठाउँ अन्त्यमा आउँछ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lena geht ' },
              { text: 'heute Morgen', tone: 'a' },
              { text: ' ' },
              { text: 'trotz des Regens', tone: 'a' },
              { text: ' ' },
              { text: 'zu Fuß', tone: 'a' },
              { text: ' ' },
              { text: 'zur Arbeit', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lena is walking to work this morning despite the rain.',
              ne: 'लेना पानी परे पनि आज बिहान हिँडेर अफिस जाँदै छिन्।',
            },
          },
          {
            parts: [
              { text: 'Wegen des Streiks', tone: 'a' },
              { text: ' fährt Tobias ' },
              { text: 'heute', tone: 'a' },
              { text: ' ' },
              { text: 'mit dem Fahrrad', tone: 'a' },
              { text: ' ' },
              { text: 'in die Uni', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Because of the strike, Tobias is cycling to university today.',
              ne: 'हडतालको कारणले टोबियास आज साइकलमा युनिभर्सिटी जाँदै छ।',
            },
          },
          {
            parts: [
              { text: 'Wir haben ' },
              { text: 'am Samstag', tone: 'a' },
              { text: ' ' },
              { text: 'sehr gemütlich', tone: 'a' },
              { text: ' ' },
              { text: 'im Garten', tone: 'a' },
              { text: ' gefrühstückt.' },
            ],
            gloss: {
              en: 'On Saturday we had a very cozy breakfast in the garden.',
              ne: 'शनिबार हामीले बगैँचामा एकदमै आरामसँग नास्ता गर्‍यौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wann und wie kommst du nächste Woche nach Hamburg?' }],
            gloss: { en: 'When and how are you coming to Hamburg next week?', ne: 'अर्को हप्ता ह्याम्बर्ग कहिले र कसरी आउँदै छौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich komme ' },
              { text: 'am Donnerstag', tone: 'a' },
              { text: ' ' },
              { text: 'mit dem ICE', tone: 'a' },
              { text: ' ' },
              { text: 'zum Hauptbahnhof', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: 'I am coming on Thursday by ICE to the main station.', ne: 'म बिहीबार ICE ट्रेनमा मुख्य स्टेसन आइपुग्छु।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Pronomen vorn, neue Nomen weiter hinten im Mittelfeld',
          en: 'Put short pronouns up front & new indefinite nouns near the end',
          ne: 'छोटा सर्वनाम अगाडि, नयाँ अनिश्चित नाउन पछाडि',
        },
        explain: {
          en: 'In the Mittelfeld, light known pronouns (es, ihm, mir) jump straight behind the Slot-2 verb (even before Time!), while new indefinite nouns (ein Buch, einen Brief) drift near the closing verb.',
          ne: 'Mittelfeld मा छोटा सर्वनाम (es, ihm, mir) भर्बको लगत्तै अगाडि आउँछन् (समयभन्दा पनि पहिले!), तर नयाँ अनिश्चित नाउन (ein Buch, eine Freundin) वाक्यको पछाडितिर बस्छन्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich habe ' },
              {
                text: 'es ihm',
                tone: 'a',
                arrow: { en: 'pronouns FIRST!', ne: 'सर्वनाम पहिले!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'gestern im Büro',
                tone: 'a',
                arrow: { en: 'then Te -> Lo', ne: 'अनि समय -> ठाउँ' },
                align: 'left',
              },
              { text: ' genau erklärt.' },
            ],
            gloss: {
              en: 'I explained it to him carefully yesterday in the office.',
              ne: 'मैले उसलाई यो हिजो अफिसमा राम्ररी बुझाएको थिएँ।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi hat ' },
              {
                text: 'gestern im Café',
                tone: 'a',
                arrow: { en: 'Te -> Lo first', ne: 'समय र ठाउँ पहिले' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'eine alte Freundin',
                tone: 'a',
                arrow: { en: 'new info near END', ne: 'नयाँ कुरा अन्त्यतिर' },
                align: 'left',
              },
              { text: ' getroffen.' },
            ],
            gloss: {
              en: 'Lakshmi ran into an old friend at the café yesterday.',
              ne: 'लक्ष्मीले हिजो क्याफेमा एउटी पुरानी साथीलाई भेटिन्।',
            },
          },
        ],
        scene: 'directions-map',
        sceneTone: 'a',
        memo: {
          en: 'Two tiny object rules to keep in your pocket: (1) Two full nouns -> Dativ before Akkusativ ("Ich schicke meiner Schwester ein Paket"); (2) Two pronouns -> Akkusativ before Dativ ("Ich schicke es ihr").',
          ne: 'अब्जेक्टको दुइटा सानो नियम: (१) दुवै पूरा नाउन हुँदा Dativ पहिले ("meiner Schwester ein Paket"); (२) दुवै सर्वनाम हुँदा Akkusativ पहिले ("es ihr")!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Jonas hat ' },
              { text: 'es mir', tone: 'a' },
              { text: ' ' },
              { text: 'heute Morgen am Telefon', tone: 'a' },
              { text: ' erzählt.' },
            ],
            gloss: {
              en: 'Jonas told it to me on the phone this morning.',
              ne: 'जोनसले मलाई यो आज बिहान फोनमा सुनायो।',
            },
          },
          {
            parts: [
              { text: 'Wir schicken ' },
              { text: 'morgen', tone: 'a' },
              { text: ' ' },
              { text: 'unseren Freunden', tone: 'a' },
              { text: ' ' },
              { text: 'ein Paket nach München', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Tomorrow we are sending our friends a package to Munich.',
              ne: 'भोलि हामी साथीहरूलाई म्युनिखमा एउटा पार्सल पठाउँदै छौँ।',
            },
          },
          {
            parts: [
              { text: 'Frau Weber hat ' },
              { text: 'den Studenten', tone: 'a' },
              { text: ' ' },
              { text: 'heute', tone: 'a' },
              { text: ' ' },
              { text: 'eine wichtige Aufgabe', tone: 'a' },
              { text: ' gegeben.' },
            ],
            gloss: {
              en: 'Ms. Weber gave the students an important task today.',
              ne: 'श्रीमती वेबरले आज विद्यार्थीहरूलाई एउटा महत्त्वपूर्ण काम दिइन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du Hannah schon das neue Passwort gegeben?' }],
            gloss: { en: 'Did you already give Hannah the new password?', ne: 'हानालाई नयाँ पासवर्ड दिइसक्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, ich habe ' },
              { text: 'es ihr', tone: 'a' },
              { text: ' ' },
              { text: 'gerade eben im Büro', tone: 'a' },
              { text: ' aufgeschrieben.' },
            ],
            gloss: { en: 'Yes, I just wrote it down for her in the office.', ne: 'अँ, भर्खरै अफिसमा उनलाई लेखेर दिएँ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Das Nachfeld: Vergleiche & lange Zusätze nach der Satzklammer',
          en: 'Let comparisons (als/wie) & heavy tails breathe AFTER the final verb',
          ne: 'अन्त्यको भर्बपछाडि (Nachfeld): तुलना र लामा भाग',
        },
        explain: {
          en: 'German sentences do not always have to stop dead at the final verb: put als/wie comparisons, Nebensätze, and long prepositional tails naturally into the Nachfeld right after the closing verb.',
          ne: 'जर्मन वाक्य सधैँ अन्तिम भर्बमै टुङ्गिनु पर्दैन — als/wie वाला तुलना, Nebensatz र लामा प्रिपोजिसन भागलाई अन्तिम भर्बपछाडि (Nachfeld) राख्दा बोलचाल झन् सहज र सफा सुनिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Jonas hat dieses Jahr viel mehr gearbeitet ' },
              {
                text: 'als letztes Jahr',
                tone: 'b',
                arrow: { en: 'Nachfeld comparison!', ne: 'भर्बपछि तुलना!' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas worked much more this year than last year.',
              ne: 'जोनसले यो वर्ष पोहोरभन्दा धेरै काम गर्‍यो।',
            },
          },
          {
            parts: [
              { text: 'Ich habe mich riesig gefreut ' },
              {
                text: 'über deinen langen Brief aus Kathmandu',
                tone: 'b',
                arrow: { en: 'long tail after verb', ne: 'लामो भाग भर्बपछि' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I was hugely happy about your long letter from Kathmandu.',
              ne: 'काठमाडौंबाट आएको तिम्रो लामो चिठी देखेर म औधी खुसी भएँ।',
            },
          },
        ],
        scene: 'airport-hotel',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'All five sentence fields in one view',
            ne: 'जर्मन वाक्यका सबै भाग एकै नजरमा',
          },
          headers: [
            { label: { en: 'Vorfeld', ne: 'पहिले' } },
            { label: { en: 'Verb 1', ne: 'भर्ब १' } },
            { label: { en: 'Mittelfeld', ne: 'बीच (TeKaMoLo)' }, tone: 'a' },
            { label: { en: 'Verb 2', ne: 'भर्ब २' } },
            { label: { en: 'Nachfeld', ne: 'पछाडि' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Der Flug' }, { text: 'hat' }, { text: 'heute viel länger', tone: 'a' }, { text: 'gedauert' }, { text: 'als geplant.', tone: 'b' }],
            [{ text: 'Mia' }, { text: 'ist' }, { text: 'genauso schnell', tone: 'a' }, { text: 'gelaufen' }, { text: 'wie Lukas.', tone: 'b' }],
            [{ text: 'Wir' }, { text: 'haben' }, { text: 'lange', tone: 'a' }, { text: 'gesprochen' }, { text: 'über unsere Pläne.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Keep the Nachfeld for comparisons (als/wie), Nebensätze, and long prepositional tails — NEVER park short basic words like "heute", "es", or "nicht" after the final verb!',
          ne: 'Nachfeld मा तुलना (als/wie), Nebensatz वा लामा प्रिपोजिसन भाग मात्र राख्नुहोस् — आज (heute), es वा nicht जस्ता छोटा मूल शब्द कहिल्यै अन्तिम भर्बपछाडि नराख्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi hat den Text schneller übersetzt ' },
              { text: 'als alle anderen im Kurs', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi translated the text faster than everyone else in the course.',
              ne: 'लक्ष्मीले क्लासका अरू सबैभन्दा छिटो पाठ अनुवाद गरिन्।',
            },
          },
          {
            parts: [
              { text: 'Der Flug ist doppelt so teuer geworden ' },
              { text: 'wie im letzten Sommer', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The flight has become twice as expensive as last summer.',
              ne: 'फ्लाइट पोहोरको गर्मीभन्दा दोब्बर महँगो भएको छ।',
            },
          },
          {
            parts: [
              { text: 'Viele Gäste waren begeistert ' },
              { text: 'von dem Blick über die ganze Stadt', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Many guests were thrilled by the view over the entire city.',
              ne: 'धेरै पाहुनाहरू पूरै सहर देखिने दृश्यबाट दङ्ग परे।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie war die Fahrt zurück aus den Alpen?' }],
            gloss: { en: 'How was the drive back from the Alps?', ne: 'आल्प्सबाट फर्किँदाको यात्रा कस्तो रह्यो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Wegen des Schnees haben wir ' },
              { text: 'zwei Stunden länger', tone: 'a' },
              { text: ' gebraucht ' },
              { text: 'als auf dem Hinweg', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: 'Because of the snow we needed two hours longer than on the way there.', ne: 'हिउँको कारणले हामीलाई जाँदाभन्दा दुई घण्टा बढी लाग्यो।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Organize adverb details inside the Mittelfeld in TeKaMoLo order: Temporal -> Kausal -> Modal -> Lokal (Ich fahre morgen wegen der Arbeit mit dem Zug nach Berlin).',
        'Put short known pronouns right after the Slot-2 verb, while new indefinite nouns sit near the end of the Mittelfeld (Ich habe es ihm gestern im Büro erklärt).',
        'Use the Nachfeld after the final verb naturally for als/wie comparisons and long prepositional tails (Er hat mehr gearbeitet als letztes Jahr).',
      ],
      ne: [
        'वाक्यको बीचको भाग Mittelfeld मा सधैँ TeKaMoLo क्रम मिलाउनुहोस्: समय -> कारण -> तरिका -> ठाउँ (Ich fahre morgen wegen der Arbeit mit dem Zug nach Berlin)।',
        'छोटा सर्वनाम भर्बको लगत्तै अगाडि आउँछन्, र नयाँ अनिश्चित नाउन पछाडितिर बस्छन् (Ich habe es ihm gestern im Büro erklärt)।',
        'अन्तिम भर्बपछाडि Nachfeld मा als/wie तुलना र लामा प्रिपोजिसन भाग सहजै राख्न सकिन्छ (Er hat mehr gearbeitet als letztes Jahr)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose the natural TeKaMoLo order', ne: 'सही TeKaMoLo क्रम छान्नुहोस्' },
        instruction: { en: 'Tap the sentence that follows Time -> Cause -> Manner -> Place.', ne: 'समय -> कारण -> तरिका -> ठाउँ (TeKaMoLo) मिलेको वाक्य छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Lakshmi fährt',
          options: ['morgen mit dem Zug nach Köln', 'nach Köln morgen mit dem Zug'],
          circled: 'morgen mit dem Zug nach Köln',
          after: '.',
        },
        slashItems: [
          { id: '084-s1', before: 'Jonas bleibt', options: ['heute wegen der Kälte zu Hause', 'zu Hause wegen der Kälte heute'], correct: 'heute wegen der Kälte zu Hause', after: '.' },
          { id: '084-s2', before: 'Wir fliegen', options: ['im Juli mit Freunden nach Italien', 'nach Italien im Juli mit Freunden'], correct: 'im Juli mit Freunden nach Italien', after: '.' },
          { id: '084-s3', before: 'Ich habe', options: ['es ihm gestern geschickt', 'gestern es ihm geschickt'], correct: 'es ihm gestern geschickt', after: '.' },
          { id: '084-s4', before: 'Der Kuchen hat heute', options: ['mehr gekostet als letztes Jahr', 'als letztes Jahr gekostet mehr'], correct: 'mehr gekostet als letztes Jahr', after: '.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Arrange the Mittelfeld in TeKaMoLo order', ne: 'Mittelfeld लाई TeKaMoLo क्रममा मिलाउनुहोस्' },
        instruction: { en: 'Put the jumbled phrases into clean Te -> Ka -> Mo -> Lo order.', ne: 'छरिएका शब्दहरूलाई Te -> Ka -> Mo -> Lo क्रममा मिलाएर लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich fahre',
          cue: 'nach Berlin / morgen / mit dem ICE',
          answer: 'morgen mit dem ICE nach Berlin',
          after: '.',
        },
        transformItems: [
          {
            id: '084-t1',
            before: 'Lena geht',
            cue: 'ins Büro / zu Fuß / jeden Tag',
            accepted: ['jeden Tag zu Fuß ins Büro', 'jeden Tag zu Fuss ins Buero', 'jeden Tag zu Fuß ins Buero', 'jeden Tag zu Fuss ins Büro'],
            displayAnswer: 'jeden Tag zu Fuß ins Büro',
            after: '.',
          },
          {
            id: '084-t2',
            before: 'Tobias fährt',
            cue: 'wegen eines Termins / nach München / am Freitag / mit der Bahn',
            accepted: ['am Freitag wegen eines Termins mit der Bahn nach München', 'am Freitag wegen eines Termins mit der Bahn nach Muenchen'],
            displayAnswer: 'am Freitag wegen eines Termins mit der Bahn nach München',
            after: '.',
          },
          {
            id: '084-t3',
            before: 'Ich habe',
            cue: 'gestern / es / ihr / gegeben',
            accepted: ['es ihr gestern gegeben'],
            displayAnswer: 'es ihr gestern gegeben',
            after: '.',
          },
          {
            id: '084-t4',
            before: 'Wir haben',
            cue: 'im Café / am Sonntag / eine alte Freundin / getroffen',
            accepted: ['am Sonntag im Café eine alte Freundin getroffen', 'am Sonntag im Cafe eine alte Freundin getroffen'],
            displayAnswer: 'am Sonntag im Café eine alte Freundin getroffen',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Move the comparison or tail into the Nachfeld', ne: 'तुलना वा लामो भागलाई Nachfeld मा सार्नुहोस्' },
        instruction: { en: 'Finish each sentence with the closing verb first and the comparison/tail in the Nachfeld.', ne: 'अन्तिम भर्ब पहिले र तुलना/लामो भाग भर्बपछाडि (Nachfeld) राखेर वाक्य पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Der Flug hat viel länger',
          cue: 'dauern (Perf.) + als erwartet',
          answer: 'gedauert als erwartet',
          after: '.',
        },
        transformItems: [
          {
            id: '084-t5',
            before: 'Hannah hat dieses Semester mehr',
            cue: 'lernen (Perf.) + als letztes Jahr',
            accepted: ['gelernt als letztes Jahr'],
            displayAnswer: 'gelernt als letztes Jahr',
            after: '.',
          },
          {
            id: '084-t6',
            before: 'Lukas ist heute genauso schnell',
            cue: 'laufen (Perf.) + wie Ben',
            accepted: ['gelaufen wie Ben'],
            displayAnswer: 'gelaufen wie Ben',
            after: '.',
          },
          {
            id: '084-t7',
            before: 'Ich habe mich sehr',
            cue: 'freuen (Perf.) + über deine Nachricht',
            accepted: ['gefreut über deine Nachricht', 'gefreut ueber deine Nachricht'],
            displayAnswer: 'gefreut über deine Nachricht',
            after: '.',
          },
          {
            id: '084-t8',
            before: 'Die Tickets haben doppelt so viel',
            cue: 'kosten (Perf.) + wie im Mai',
            accepted: ['gekostet wie im Mai'],
            displayAnswer: 'gekostet wie im Mai',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '084-own',
      cue: {
        en: 'Write one German sentence describing a trip or plan with at least Time + Manner/Cause + Place in TeKaMoLo order (or a comparison in the Nachfeld).',
        ne: 'कुनै यात्रा वा योजनाबारे समय + तरिका/कारण + ठाउँ (TeKaMoLo क्रममा) राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich fahre am Samstag mit dem Zug nach München.',
      placeholder: {
        en: 'e.g. Ich fahre morgen mit dem Zug nach ...',
        ne: 'जस्तै: Ich fahre morgen mit dem Zug nach ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:heute|morgen|gestern|uebermorgen|vorgestern|bald|später|spaeter|jetzt|gerade|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|wochenende|januar|februar|märz|maerz|april|mai|juni|juli|august|september|oktober|november|dezember|frühling|fruehling|sommer|herbst|winter|jahr|monat|woche|tag|semester|mittag|nachmittag|abend|nacht|uhr|früh|morgens|mittags|nachmittags|abends|nachts|immer|oft|manchmal|täglich|taeglich|jeden|jedes|jeder|letzte|letzten|letztes|nächste|naechste|nächsten|naechsten|dieses|diesen|mehr|besser|schneller|länger|laenger|teurer|höher|hoeher|früher|frueher|oefter|weiter|kürzer|kuerzer|genauso|gefreut|gesprochen|begeistert|gewartet|gedacht|geträumt|getraeumt)\\b|(?:^|\\s)(?:übermorgen|öfter)\\b'],
          ['\\b(?:mit|wegen|aus|trotz|zu\\s+fuss|gern|schnell|ruhig|allein|nach|in|ins|im|an|ans|auf|aufs|zur|zum|zu|bei|durch|für|fuer|ueber|von|als|wie)\\b|(?:^|\\s)über\\b|\\bzu\\s+fuß(?=$|[\\s.,!?])'],
        ],
        minWords: 6,
        hint: {
          en: 'Put Time early (heute, morgen, am Samstag...), then Manner/Cause (mit dem Zug, wegen...), and Place near the end (nach Berlin, ins Büro...).',
          ne: 'समय (heute, morgen, am Samstag...) अगाडि, अनि तरिका/कारण (mit dem Zug, wegen...) र ठाउँ (nach Berlin...) पछाडि राख्नुहोस्।',
        },
        success: {
          en: 'Effortless German flow! Your TeKaMoLo sounds super natural.',
          ne: 'एकदमै सहज र स्वाभाविक प्रवाह! TeKaMoLo क्रम ठ्याक्कै मिल्यो।',
        },
      },
    },
  },
]
