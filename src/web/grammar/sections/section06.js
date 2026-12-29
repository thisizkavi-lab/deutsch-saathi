// German Essential Grammar — Section 06 (Chapters 057–066)
// Adjektive, Relativsätze, Genitiv & n-Deklination

export const chapters = [
  // =========================================================================
  // CHAPTER 057 — Adjektivdeklination I: nach der / die / das
  // =========================================================================
  {
    id: '057',
    number: 57,
    sectionId: 6,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Adjektivdeklination I: nach der / die / das',
    enTitle: 'Adjective endings after der, die, das, dieser & jeder',
    neTitle: 'der / die / das पछि एड्जेक्टिभका अन्त्य (-e वा -en मात्र!)',
    enSubtitle: "See how easy endings are after definite articles: just five -e spots in the 'frying pan', and -en everywhere else!",
    neSubtitle: 'der/die/das पछि जम्मा ५ ठाउँमा -e र बाँकी सबै ११ ठाउँमा -en मात्र लाग्छ!',
    patternPreview: 'der neue Mantel · die neue Tasche · das neue Handy · den neuen Mantel · die neuen Schuhe',
    sourceRef: 'A-Grammatik §4.1, B-Grammatik §4.1',
    thumbScene: 'grocery-checkout',
    searchTerms: "057 57 b1 adjektivdeklination i: nach der / die / das adjective endings after der, die, das, dieser & jeder der / die / das पछि एड्जेक्टिभका अन्त्य (-e वा -en मात्र!) see how easy endings are after definite articles: just five -e spots in the 'frying pan', and -en everywhere else! der/die/das पछि जम्मा ५ ठाउँमा -e र बाँकी सबै ११ ठाउँमा -en मात्र लाग्छ! der neue mantel · die neue tasche · das neue handy · den neuen mantel · die neuen schuhe a-grammatik §4.1, b-grammatik §4.1",
    colorKey: {
      aLabel: {
        en: "The 5 '-e' spots (Nom sg + die/das Akk)",
        ne: '५ वटा -e ठाउँ (सिंगुलर Nom र die/das Akk)',
      },
      bLabel: {
        en: "Everywhere else -> always '-en'!",
        ne: 'बाँकी सबै ठाउँ -> सधैँ -en!',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Vor dem Nomen: die 5 „-e“-Plätze',
          en: 'Only 5 spots take -e after der, die, das — and zero ending after ist',
          ne: 'नाउनअघि मात्र अन्त्य: der, die, das पछि जम्मा ५ ठाउँमा -e',
        },
        explain: {
          en: 'Adjectives after ist/sind stay bare, while right before a noun after der/die/das they take -e in only five spots: Nominativ singular (der/die/das) plus Akkusativ die and das.',
          ne: 'ist/sind पछि एड्जेक्टिभमा कुनै अन्त्य लाग्दैन, तर नाउनअघि der/die/das छ भने जम्मा ५ ठाउँमा (सिंगुलर Nominativ der/die/das र Akkusativ die/das मा) मात्र -e लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der ' },
              {
                text: 'neue',
                tone: 'a',
                arrow: { en: 'Nom der -> -e', ne: 'Nom der मा -e' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Mantel passt perfekt, und ich kaufe auch die ' },
              {
                text: 'schwarze',
                tone: 'a',
                arrow: { en: 'Akk die -> -e', ne: 'Akk die मा -e' },
                align: 'left',
              },
              { text: ' Tasche.' },
            ],
            gloss: {
              en: 'The new coat fits perfectly, and I am also buying the black bag.',
              ne: 'नयाँ कोट एकदमै मिल्यो, अनि म कालो झोला पनि किन्दै छु।',
            },
          },
          {
            parts: [
              { text: 'Das ' },
              {
                text: 'kleine',
                tone: 'a',
                arrow: { en: 'before noun -> -e', ne: 'नाउनअघि -> -e' },
                align: 'right',
              },
              { text: ' Café ist sehr gemütlich.' },
            ],
            gloss: {
              en: 'The small café is very cozy.',
              ne: 'त्यो सानो क्याफे एकदमै आरामदायी छ।',
            },
          },
        ],
        scene: 'grocery-checkout',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'The 5 "-e" spots (the famous "frying pan" shape)',
            ne: 'जम्मा ५ वटा -e ठाउँ (सजिलो चित्र)',
          },
          headers: [
            { label: { en: 'Case', ne: 'केस' } },
            { label: { en: 'der (m)', ne: 'der (पु.)' }, tone: 'a' },
            { label: { en: 'die (f)', ne: 'die (स्त्री.)' }, tone: 'a' },
            { label: { en: 'das (n)', ne: 'das (नपु.)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Nominativ' }, { text: 'der neue Mantel', tone: 'a' }, { text: 'die neue Tasche', tone: 'a' }, { text: 'das neue Handy', tone: 'a' }],
            [{ text: 'Akkusativ' }, { text: 'den neuen Mantel', tone: 'b' }, { text: 'die neue Tasche', tone: 'a' }, { text: 'das neue Handy', tone: 'a' }],
          ],
        },
        memo: {
          en: 'After ist, sind, wird, or bleibt, never add an ending! Say "Der Mantel ist neu", not "Der Mantel ist neue." Endings only turn on when the adjective stands right in front of the noun.',
          ne: 'नेपालीमा एड्जेक्टिभ प्रायः बदलिँदैन (नयाँ कोट / नयाँ झोला)। जर्मनमा पनि ist/sind पछि अन्त्य लाग्दैन — "Der Mantel ist neu" भन्नुहोस्, "Der Mantel ist neue" नभन्नुहोस्! नाउनअगाडि आउँदा मात्र -e वा -en लाग्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Das ' },
              { text: 'neue', tone: 'a' },
              { text: ' Handy hat eine richtig gute Kamera.' },
            ],
            gloss: {
              en: 'The new phone has a really good camera.',
              ne: 'त्यो नयाँ फोनको क्यामेरा एकदमै राम्रो छ।',
            },
          },
          {
            parts: [
              { text: 'Diese ' },
              { text: 'warme', tone: 'a' },
              { text: ' Suppe schmeckt im Winter wunderbar.' },
            ],
            gloss: {
              en: 'This warm soup tastes wonderful in winter.',
              ne: 'यो तातो सुप जाडोमा गज्जब मिठो लाग्छ।',
            },
          },
          {
            parts: [
              { text: 'Jonas liest gerade das ' },
              { text: 'spannende', tone: 'a' },
              { text: ' Buch von Frau Weber.' },
            ],
            gloss: {
              en: 'Jonas is reading the exciting book by Ms. Weber right now.',
              ne: 'जोनस अहिले श्रीमती वेबरको रोचक किताब पढ्दै छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Gefällt dir die ' },
              { text: 'grüne', tone: 'a' },
              { text: ' Jacke dort?' },
            ],
            gloss: { en: 'Do you like the green jacket over there?', ne: 'तिमीलाई उताको हरियो ज्याकेट मन पर्‍यो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, aber der ' },
              { text: 'blaue', tone: 'a' },
              { text: ' Mantel ist noch wärmer.' },
            ],
            gloss: { en: 'Yes, but the blue coat is even warmer.', ne: 'अँ, तर निलो कोट अझ न्यानो छ।' },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Stimmt! Und das ' },
              { text: 'leichte', tone: 'a' },
              { text: ' Material ist super praktisch.' },
            ],
            gloss: { en: 'True! And the light fabric is super practical.', ne: 'हो त! अनि हल्का कपडा पनि एकदम सजिलो छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Überall sonst: immer „-en“!',
          en: 'Everywhere else — masculine Akk, ALL Dativ, Genitiv & Plural — is -en!',
          ne: 'बाँकी सबै ११ ठाउँमा आँखा चिम्लेर -en लगाउनुहोस्!',
        },
        explain: {
          en: 'Outside those five -e spots, every single form after der/die/das — plus dieser, jeder, welcher, and alle — simply ends in -en.',
          ne: 'ती ५ वटा -e ठाउँबाहेक masculine Akkusativ (den), सबै Dativ, सबै Genitiv र सबै प्लुरलमा — अनि dieser, jeder, welcher, alle पछि पनि — सधैँ -en लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi kauft den ' },
              {
                text: 'warmen',
                tone: 'b',
                arrow: { en: 'Akk den -> -en', ne: 'Akk den मा -en' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Schal für die ' },
              {
                text: 'kalten',
                tone: 'b',
                arrow: { en: 'ALL plurals -> -en', ne: 'सबै प्लुरल -> -en' },
                align: 'left',
              },
              { text: ' Tage.' },
            ],
            gloss: {
              en: 'Lakshmi buys the warm scarf for the cold days.',
              ne: 'लक्ष्मी जाडो दिनहरूका लागि न्यानो मफलर किन्दै छिन्।',
            },
          },
          {
            parts: [
              { text: 'Mit dem ' },
              {
                text: 'schnellen',
                tone: 'b',
                arrow: { en: 'ALL Dativ -> -en', ne: 'सबै Dativ -> -en' },
                align: 'right',
              },
              { text: ' Zug sind wir in einer Stunde in München.' },
            ],
            gloss: {
              en: 'With the fast train we are in Munich in one hour.',
              ne: 'फास्ट ट्रेनमा हामी एक घण्टामै म्युनिख पुग्छौँ।',
            },
          },
        ],
        scene: 'compliment-smile',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Outside the 5 spots -> 100% "-en"!',
            ne: 'ती ५ ठाउँबाहेक -> १००% "-en"!',
          },
          headers: [
            { label: { en: 'Slot', ne: 'ठाउँ' } },
            { label: { en: 'Example', ne: 'उदाहरण' }, tone: 'b' },
            { label: { en: 'Why?', ne: 'किन?' } },
          ],
          rows: [
            [{ text: 'Akkusativ der' }, { text: 'Ich nehme den großen Kaffee.', tone: 'b' }, { text: 'den -> -en' }],
            [{ text: 'Dativ (all)' }, { text: 'mit dem neuen Laptop / in der kleinen Küche', tone: 'b' }, { text: 'Dativ -> always -en' }],
            [{ text: 'Genitiv (all)' }, { text: 'die Farbe des alten Autos', tone: 'b' }, { text: 'Genitiv -> always -en' }],
            [{ text: 'Plural (all)' }, { text: 'die neuen Schuhe / alle lieben Freunde', tone: 'b' }, { text: 'Plural -> always -en' }],
          ],
        },
        memo: {
          en: 'Notice how dieser (this), jeder (every), welcher (which), and alle (all) act just like der/die/das! When in doubt in Dativ or Plural, -en is 100% right. Say "die neuen Schuhe", not "die neue Schuhe."',
          ne: 'dieser, jeder, welcher र alle ले पनि ठ्याक्कै der/die/das जस्तै काम गर्छन्। Dativ वा प्लुरलमा शङ्का लाग्दा -en १००% सही हुन्छ! "die neuen Schuhe" भन्नुहोस्, "die neue Schuhe" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'In dieser ' },
              { text: 'ruhigen', tone: 'b' },
              { text: ' Straße wohnt Lena schon seit drei Jahren.' },
            ],
            gloss: {
              en: 'Lena has been living on this quiet street for three years already.',
              ne: 'लेना यो शान्त गल्लीमा तीन वर्षदेखि बसिरहेकी छिन्।',
            },
          },
          {
            parts: [
              { text: 'Tobias trägt heute die ' },
              { text: 'bequemen', tone: 'b' },
              { text: ' Laufschuhe.' },
            ],
            gloss: {
              en: 'Tobias is wearing the comfortable running shoes today.',
              ne: 'टोबियासले आज आरामदायी रनिङ सुज लगाएको छ।',
            },
          },
          {
            parts: [
              { text: 'Jeden ' },
              { text: 'freien', tone: 'b' },
              { text: ' Samstag treffen wir uns im Park.' },
            ],
            gloss: {
              en: 'Every free Saturday we meet in the park.',
              ne: 'हरेक फुर्सदको शनिबार हामी पार्कमा भेट्छौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Kennst du schon den ' },
              { text: 'neuen', tone: 'b' },
              { text: ' Kollegen aus Hamburg?' },
            ],
            gloss: { en: 'Do you already know the new colleague from Hamburg?', ne: 'तिमीले ह्याम्बर्गबाट आएका नयाँ सहकर्मीलाई चिन्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja! Ich habe vorhin mit ihm und dem ' },
              { text: 'netten', tone: 'b' },
              { text: ' Team gesprochen.' },
            ],
            gloss: { en: 'Yes! I spoke with him and the nice team earlier.', ne: 'अँ! मैले अघिनै उहाँ र त्यो मिलनसार टिमसँग कुरा गरेँ।' },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Super, alle ' },
              { text: 'neuen', tone: 'b' },
              { text: ' Leute hier sind total hilfsbereit.' },
            ],
            gloss: { en: 'Great, all the new people here are really helpful.', ne: 'राम्रो, यहाँका सबै नयाँ मान्छे एकदम सहयोगी छन्।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Kleine Extras: teuer, dunkel, hoch & lila',
          en: 'Three quick spelling trims (teure, dunkle, hohe) & colors that never change',
          ne: 'तीन साना स्पेलिङ नियम (teure, dunkle, hohe) र नबदलिने शब्दहरू',
        },
        explain: {
          en: 'Drop the inner -e in -el/-er adjectives (dunkel -> dunkle, teuer -> teure), drop the -c- in hoch (hohe), and leave rosa, lila, super, prima, and city -er adjectives untouched.',
          ne: 'dunkel र teuer जस्ता शब्दमा भित्रको e हट्छ (dunkle, teure), hoch को c हटेर hohe बन्छ, र rosa, lila, super, prima अनि सहरका नाम (Berliner) मा अन्त्य थपिँदैन।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das ' },
              {
                text: 'teure',
                tone: 'a',
                arrow: { en: 'teuer -> teure', ne: 'e हटेर teure' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Restaurant liegt neben dem ' },
              {
                text: 'hohen',
                tone: 'b',
                arrow: { en: 'hoch -> hohen', ne: 'c हटेर hohen' },
                align: 'left',
              },
              { text: ' Turm.' },
            ],
            gloss: {
              en: 'The expensive restaurant is next to the tall tower.',
              ne: 'त्यो महँगो रेस्टुरेन्ट अग्लो टावरको छेउमा छ।',
            },
          },
          {
            parts: [
              { text: 'Mia mag die ' },
              {
                text: 'lila',
                tone: 'a',
                arrow: { en: 'never changes!', ne: 'कहिल्यै बदलिँदैन!' },
                align: 'right',
              },
              { text: ' Tasche und den ' },
              {
                text: 'dunklen',
                tone: 'b',
                arrow: { en: 'dunkel -> dunklen', ne: 'e हटेर dunklen' },
                pos: 'top',
                align: 'left',
              },
              { text: ' Pullover.' },
            ],
            gloss: {
              en: 'Mia likes the purple bag and the dark sweater.',
              ne: 'मियालाई बैजनी झोला र गाढा रङको स्वेटर मन पर्छ।',
            },
          },
        ],
        scene: 'home-living',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Quick spelling trims & zero-change adjectives',
            ne: 'छोटो स्पेलिङ नियम र नबदलिने शब्दहरू',
          },
          headers: [
            { label: { en: 'Base word', ne: 'मूल शब्द' } },
            { label: { en: 'Before a noun', ne: 'नाउनअगाडि' }, tone: 'a' },
            { label: { en: 'Pattern', ne: 'नियम' } },
          ],
          rows: [
            [{ text: 'teuer / sauer' }, { text: 'der teure Laptop', tone: 'a' }, { text: 'drop -e- before r' }],
            [{ text: 'dunkel / flexibel' }, { text: 'das dunkle Zimmer', tone: 'a' }, { text: 'drop -e- before l' }],
            [{ text: 'hoch' }, { text: 'der hohe Berg', tone: 'a' }, { text: 'hoch -> hoh- + ending' }],
            [{ text: 'rosa / lila / Berliner' }, { text: 'das rosa Kleid / der Berliner Dom', tone: 'a' }, { text: 'no ending added' }],
          ],
        },
        memo: {
          en: 'When two adjectives describe the same noun, both take the exact same ending: "der große, ruhige Park" or "mit den lieben, alten Freunden". Say "das dunkle Zimmer", not "das dunkele Zimmer."',
          ne: 'एउटै नाउनअगाडि दुईवटा एड्जेक्टिभ आए दुवैमा उस्तै अन्त्य लाग्छ ("der große, ruhige Park")। "das dunkle Zimmer" भन्नुहोस्, "das dunkele Zimmer" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wir mögen die ' },
              { text: 'hohen', tone: 'b' },
              { text: ' Berge in Nepal.' },
            ],
            gloss: {
              en: 'We like the high mountains in Nepal.',
              ne: 'हामीलाई नेपालका अग्ला हिमालहरू मन पर्छन्।',
            },
          },
          {
            parts: [
              { text: 'Der ' },
              { text: 'Hamburger', tone: 'a' },
              { text: ' Hafen ist abends wunderschön.' },
            ],
            gloss: {
              en: 'The Hamburg harbor is gorgeous in the evening.',
              ne: 'ह्याम्बर्गको बन्दरगाह बेलुका एकदम सुन्दर देखिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Hannah trägt das ' },
              { text: 'rosa', tone: 'a' },
              { text: ' Kleid zur Party.' },
            ],
            gloss: {
              en: 'Hannah is wearing the pink dress to the party.',
              ne: 'हाना पार्टीमा गुलाबी ड्रेस लगाउँदै छिन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Findest du den ' },
              { text: 'teuren', tone: 'b' },
              { text: ' Rucksack wirklich besser?' },
            ],
            gloss: { en: 'Do you really think the expensive backpack is better?', ne: 'तिमीलाई त्यो महँगो ब्याग साँच्चै राम्रो लाग्यो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ehrlich gesagt gefällt mir der ' },
              { text: 'dunkle', tone: 'a' },
              { text: ' Rucksack links viel besser.' },
            ],
            gloss: { en: 'Honestly, I like the dark backpack on the left much better.', ne: 'साँचो भन्नुपर्दा मलाई देब्रेतिरको गाढा रङको ब्याग धेरै मन पर्‍यो।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'After der/die/das, dieser, jeder, welcher, and alle, use -e in just five spots: Nom singular and Akk die/das (der neue Mantel, die neue Tasche).',
        'Every other spot — masculine Akkusativ, all Dativ, all Genitiv, and all plurals — always takes -en (den neuen Mantel, mit den neuen Freunden).',
        'Adjectives after ist/sind stay bare, and trim teuer -> teure, dunkel -> dunkle, hoch -> hohe before nouns (das dunkle Zimmer).',
      ],
      ne: [
        'der/die/das र dieser/jeder/welcher/alle पछि जम्मा ५ ठाउँमा मात्र -e लाग्छ: सिंगुलर Nominativ र die/das Akkusativ (der neue Mantel, die neue Tasche)।',
        'बाँकी सबै ठाउँ — masculine Akkusativ, सबै Dativ, सबै Genitiv र सबै प्लुरलमा — सधैँ -en लाग्छ (den neuen Mantel, mit den neuen Freunden)।',
        'ist/sind पछि अन्त्य लाग्दैन, र नाउनअघि teuer -> teure, dunkel -> dunkle, hoch -> hohe हुन्छ (das dunkle Zimmer)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick -e or -en after der/die/das', ne: 'der/die/das पछि -e कि -en छान्नुहोस्' },
        instruction: { en: 'Check whether the noun sits inside the 5 "-e" spots or outside them.', ne: 'नाउन ती ५ वटा -e ठाउँमा छ कि बाहिर छ हेरेर सही रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Der',
          options: ['neue', 'neuen'],
          circled: 'neue',
          after: 'Mantel ist sehr warm.',
        },
        slashItems: [
          { id: '057-s1', before: 'Lakshmi kauft die', options: ['schwarze', 'schwarzen'], correct: 'schwarze', after: 'Tasche.' },
          { id: '057-s2', before: 'Ich nehme den', options: ['große', 'großen'], correct: 'großen', after: 'Kaffee zum Mitnehmen.' },
          { id: '057-s3', before: 'Das', options: ['kleine', 'kleinen'], correct: 'kleine', after: 'Café um die Ecke hat richtig guten Kuchen.' },
          { id: '057-s4', before: 'Die', options: ['neue', 'neuen'], correct: 'neuen', after: 'Schuhe sind super bequem.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Add the right adjective ending', ne: 'सही एड्जेक्टिभ अन्त्य थप्नुहोस्' },
        instruction: { en: 'Type the adjective with the matching -e or -en ending (watch spelling trims!).', ne: 'मिल्ने -e वा -en अन्त्यसहित एड्जेक्टिभ लेख्नुहोस् (स्पेलिङमा ध्यान दिनुहोस्!)।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Wir fahren mit dem',
          cue: 'schnell',
          answer: 'schnellen',
          after: 'Zug.',
        },
        transformItems: [
          {
            id: '057-t1',
            before: 'Ich spreche gerade mit der',
            cue: 'nett',
            accepted: ['netten'],
            displayAnswer: 'netten',
            after: 'Nachbarin.',
          },
          {
            id: '057-t2',
            before: 'Diese',
            cue: 'warm',
            accepted: ['warme'],
            displayAnswer: 'warme',
            after: 'Suppe tut richtig gut.',
          },
          {
            id: '057-t3',
            before: 'Mir gefällt das',
            cue: 'dunkel',
            accepted: ['dunkle'],
            displayAnswer: 'dunkle',
            after: 'Holz im Wohnzimmer.',
          },
          {
            id: '057-t4',
            before: 'Jonas mag den',
            cue: 'hoch',
            accepted: ['hohen'],
            displayAnswer: 'hohen',
            after: 'Turm im Zentrum.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Check bare adjectives after ist vs. before nouns', ne: 'नाउनअगाडि र ist पछाडिको फरक जाँच्नुहोस्' },
        instruction: { en: 'Pick the natural German form in each sentence.', ne: 'हरेक वाक्यमा मिल्ने स्वाभाविक जर्मन रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Der Pullover ist sehr',
          options: ['warm', 'warme', 'warmen'],
          circled: 'warm',
          after: '.',
        },
        slashItems: [
          { id: '057-s5', before: 'Die Wohnung im dritten Stock ist richtig', options: ['hell', 'helle', 'hellen'], correct: 'hell', after: '.' },
          { id: '057-s6', before: 'Alle', options: ['junge', 'jungen'], correct: 'jungen', after: 'Leute sitzen heute im Park.' },
          { id: '057-s7', before: 'Ben kauft das', options: ['teuer', 'teure', 'teuren'], correct: 'teure', after: 'Ticket doch nicht.' },
          { id: '057-s8', before: 'Lena trägt gern die', options: ['lila', 'lilae', 'lilaen'], correct: 'lila', after: 'Jacke.' },
        ],
      },
    ],
    yourTurn: {
      id: '057-own',
      cue: {
        en: 'Write one German sentence describing something using der/die/das/den/dem + an adjective with -e or -en.',
        ne: 'der/die/das/den/dem पछि -e वा -en अन्त्य भएको एड्जेक्टिभ प्रयोग गरी एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich kaufe heute den warmen Mantel für den Winter.',
      placeholder: {
        en: 'e.g. Der neue Film ... / Ich nehme den großen ...',
        ne: 'जस्तै: Der neue Film ... / Ich nehme den großen ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:der|die|das|den|dem|des|dieser|diese|dieses|diesen|diesem|jeder|jede|jedes|jeden|jedem|alle|allen|welcher|welche|welches|welchen|welchem)\\s+(?:sehr\\s+|ganz\\s+|richtig\\s+)?(?!leute\\b|straße\\b|schule\\b|tasche\\b|lampe\\b|katze\\b|suppe\\b|sonne\\b|pause\\b|frage\\b|karte\\b|jacke\\b|woche\\b|stunde\\b|minute\\b|familie\\b|küche\\b|blume\\b|name\\b|kollege\\b|kunde\\b|junge\\b|experte\\b)[a-zäöüß]{2,}(?:e|en)\\s+(?!ist\\b|sind\\b|war\\b|waren\\b|hat\\b|haben\\b|wird\\b|werden\\b|kann\\b|können\\b|muss\\b|müssen\\b|will\\b|wollen\\b|soll\\b|darf\\b|kommt\\b|kommen\\b|geht\\b|gehen\\b|wohnt\\b|wohnen\\b|arbeitet\\b|arbeiten\\b|spricht\\b|sprechen\\b|lernt\\b|lernen\\b|spielt\\b|spielen\\b|liest\\b|lesen\\b|kocht\\b|kochen\\b|steht\\b|stehen\\b|liegt\\b|liegen\\b|sitzt\\b|sitzen\\b|bleibt\\b|bleiben\\b|macht\\b|machen\\b|heißt\\b|heißen\\b|und\\b|oder\\b|aber\\b|in\\b|im\\b|am\\b|an\\b|auf\\b|mit\\b|für\\b|von\\b|zu\\b|zum\\b|zur\\b|bei\\b|aus\\b|nach\\b)[a-zäöüß]{2,}'],
        ],
        minWords: 5,
        hint: {
          en: 'Use der/die/das/den/dem (or dieser/alle) followed by an adjective ending in -e or -en right before a capitalized noun.',
          ne: 'der/die/das/den/dem पछि -e वा -en भएको एड्जेक्टिभ र त्यसपछि क्यापिटल अक्षरको नाउन राख्नुहोस्।',
        },
        success: {
          en: 'Clean definite-article ending! That sounds natural.',
          ne: 'एकदम मिल्यो! der/die/das पछिको अन्त्य ठ्याक्कै बस्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 058 — Adjektivdeklination II: nach ein / kein / mein
  // =========================================================================
  {
    id: '058',
    number: 58,
    sectionId: 6,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Adjektivdeklination II: nach ein / kein / mein',
    enTitle: 'Adjective endings after ein, kein & mein',
    neTitle: 'ein / kein / mein पछि एड्जेक्टिभका अन्त्य',
    enSubtitle: "Add the missing gender signal (-er, -e, -es) in the three bare spots where ein doesn't show it.",
    neSubtitle: 'जहाँ ein ले जेन्डर देखाउँदैन (der र das मा), त्यहाँ एड्जेक्टिभले नै -er वा -es देखाउँछ।',
    patternPreview: 'ein neuer Tisch · eine neue Lampe · ein neues Bett · einen neuen Tisch',
    sourceRef: 'A-Grammatik §4.1, B-Grammatik §4.1',
    thumbScene: 'home-living',
    searchTerms: "058 58 b1 adjektivdeklination ii: nach ein / kein / mein adjective endings after ein, kein & mein ein / kein / mein पछि एड्जेक्टिभका अन्त्य add the missing gender signal (-er, -e, -es) in the three bare spots where ein doesn't show it. जहाँ ein ले जेन्डर देखाउँदैन (der र das मा), त्यहाँ एड्जेक्टिभले नै -er वा -es देखाउँछ। ein neuer tisch · eine neue lampe · ein neues bett · einen neuen tisch a-grammatik §4.1, b-grammatik §4.1",
    colorKey: {
      aLabel: {
        en: 'Bare ein -> adj shows -er / -es',
        ne: 'खाली ein -> एड्जेक्टिभमा -er / -es',
      },
      bLabel: {
        en: 'Already marked -> -e or -en',
        ne: 'अन्त्य भएको ein -> -e वा -en',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Lückenfüller: ein guter Kaffee, ein kaltes Wasser',
          en: 'In the 3 bare "ein" spots, the adjective adds -er or -es',
          ne: 'तीन खाली ein ठाउँमा एड्जेक्टिभले नै -er वा -es देखाउँछ',
        },
        explain: {
          en: 'When ein, kein, or mein has no ending (Nom der, Nom das, Akk das), the adjective steps up and carries the missing -er (for der) or -es (for das).',
          ne: 'जब ein, kein वा mein मा कुनै अन्त्य हुँदैन (Nom der, Nom das, Akk das मा), तब एड्जेक्टिभले नै -er (der को लागि) वा -es (das को लागि) थपिदिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Im Wohnzimmer steht ' },
              {
                text: 'ein neuer',
                tone: 'a',
                arrow: { en: 'bare ein -> -er', ne: 'खाली ein -> -er' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Tisch, und ich brauche noch ' },
              {
                text: 'ein kleines',
                tone: 'a',
                arrow: { en: 'bare ein -> -es', ne: 'खाली ein -> -es' },
                align: 'left',
              },
              { text: ' Regal.' },
            ],
            gloss: {
              en: 'There is a new table in the living room, and I still need a small shelf.',
              ne: 'लिभिङ रुममा एउटा नयाँ टेबल छ, अनि मलाई अझै एउटा सानो र्‍याक चाहिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Das ist ' },
              {
                text: 'mein bester',
                tone: 'a',
                arrow: { en: 'mein works like ein', ne: 'mein पनि ein जस्तै' },
                align: 'right',
              },
              { text: ' Freund Jonas.' },
            ],
            gloss: {
              en: 'This is my best friend Jonas.',
              ne: 'यिनी मेरा सबैभन्दा मिल्ने साथी जोनस हुन्।',
            },
          },
        ],
        scene: 'home-living',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'The 3 bare-article spots where the adjective steps up',
            ne: 'आर्टिकल खाली हुने ३ ठाउँ — एड्जेक्टिभले जेन्डर देखाउँछ',
          },
          headers: [
            { label: { en: 'Spot', ne: 'ठाउँ' } },
            { label: { en: 'Bare article', ne: 'खाली आर्टिकल' } },
            { label: { en: 'Adjective takes', ne: 'एड्जेक्टिभ अन्त्य' }, tone: 'a' },
            { label: { en: 'Example', ne: 'उदाहरण' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Nom der (m)' }, { text: 'ein / kein / mein' }, { text: '-er', tone: 'a' }, { text: 'ein neuer Tisch', tone: 'a' }],
            [{ text: 'Nom das (n)' }, { text: 'ein / kein / mein' }, { text: '-es', tone: 'a' }, { text: 'ein neues Bett', tone: 'a' }],
            [{ text: 'Akk das (n)' }, { text: 'ein / kein / mein' }, { text: '-es', tone: 'a' }, { text: 'Ich kaufe ein neues Bett.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'All possessives (mein, dein, sein, ihr, unser, euer, Ihr) and kein follow this exact ein-pattern! Say "Das ist ein guter Kaffee", not "Das ist ein gute Kaffee."',
          ne: 'सबै mein, dein, sein, ihr, unser, euer र kein मा यही ein को नियम लाग्छ! "Das ist ein guter Kaffee" भन्नुहोस्, "Das ist ein gute Kaffee" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Tobias hat ' },
              { text: 'ein schnelles', tone: 'a' },
              { text: ' Fahrrad gekauft.' },
            ],
            gloss: {
              en: 'Tobias bought a fast bicycle.',
              ne: 'टोबियासले एउटा छिटो चल्ने साइकल किन्यो।',
            },
          },
          {
            parts: [
              { text: 'Hier gibt es ' },
              { text: 'kein freies', tone: 'a' },
              { text: ' Zimmer mehr.' },
            ],
            gloss: {
              en: 'There is no free room left here.',
              ne: 'यहाँ अब कुनै खाली कोठा बाँकी छैन।',
            },
          },
          {
            parts: [
              { text: 'Unser ' },
              { text: 'neuer', tone: 'a' },
              { text: ' Kursleiter erklärt alles super ruhig.' },
            ],
            gloss: {
              en: 'Our new course instructor explains everything super calmly.',
              ne: 'हाम्रो नयाँ कोर्स टिचरले सबै कुरा एकदम शान्त भएर बुझाउनुहुन्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wow, ist das ' },
              { text: 'ein neues', tone: 'a' },
              { text: ' Sofa?' },
            ],
            gloss: { en: 'Wow, is that a new sofa?', ne: 'वाउ, यो नयाँ सोफा हो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, und dort drüben steht auch ' },
              { text: 'mein alter', tone: 'a' },
              { text: ' Sessel aus München.' },
            ],
            gloss: { en: 'Yes, and over there is also my old armchair from Munich.', ne: 'अँ, अनि उता म्युनिखबाट ल्याएको मेरो पुरानो आरामकुर्सी पनि छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Wenn der Artikel schon eine Endung hat: -e oder -en',
          en: 'Once ein/kein/mein has an ending, relax into -e (fem) or -en (everything else!)',
          ne: 'ein मा अन्त्य लागिसकेपछि सजिलो: die मा -e र अरू सबैमा -en!',
        },
        explain: {
          en: 'Feminine eine/keine/meine takes -e in Nominativ and Akkusativ, while masculine Akkusativ (einen), every Dativ (einem/einer), every Genitiv, and all keine/meine plurals take -en.',
          ne: 'स्त्रीलिङ्ग eine/keine/meine मा Nom/Akk दुवैमा -e लाग्छ; अनि einen, सबै Dativ (einem/einer), सबै Genitiv र keine/meine प्लुरलमा सधैँ -en लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich möchte ' },
              {
                text: 'einen heißen',
                tone: 'b',
                arrow: { en: 'einen -> -en', ne: 'einen पछि -en' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Tee und ' },
              {
                text: 'eine frische',
                tone: 'b',
                arrow: { en: 'eine -> -e', ne: 'eine पछि -e' },
                align: 'left',
              },
              { text: ' Brezel, bitte.' },
            ],
            gloss: {
              en: 'I would like a hot tea and a fresh pretzel, please.',
              ne: 'मलाई एउटा तातो चिया र एउटा ताजा ब्रेट्जेल दिनुहोस् न।',
            },
          },
          {
            parts: [
              { text: 'Am Wochenende treffe ich ' },
              {
                text: 'meine neuen',
                tone: 'b',
                arrow: { en: 'meine Plural -> -en', ne: 'meine प्लुरल -> -en' },
                align: 'right',
              },
              { text: ' Kolleginnen in einem ' },
              {
                text: 'gemütlichen',
                tone: 'b',
                arrow: { en: 'Dativ einem -> -en', ne: 'Dativ einem पछि -en' },
                pos: 'top',
                align: 'left',
              },
              { text: ' Café.' },
            ],
            gloss: {
              en: 'On the weekend I am meeting my new colleagues in a cozy café.',
              ne: 'विकेन्डमा म मेरा नयाँ सहकर्मीहरूलाई एउटा आरामदायी क्याफेमा भेट्दै छु।',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Already marked article -> back to the simple -e / -en rule',
            ne: 'आर्टिकलमा अन्त्य भएपछि -> सजिलो -e / -en नियम',
          },
          headers: [
            { label: { en: 'Form', ne: 'रूप' } },
            { label: { en: 'Pattern', ne: 'प्याटर्न' }, tone: 'b' },
            { label: { en: 'Ending', ne: 'अन्त्य' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Fem Nom / Akk' }, { text: 'eine gute Idee / meine neue Lampe', tone: 'b' }, { text: '-e', tone: 'b' }],
            [{ text: 'Masc Akk' }, { text: 'einen netten Freund / keinen großen Tisch', tone: 'b' }, { text: '-en', tone: 'b' }],
            [{ text: 'All Dativ' }, { text: 'mit einem guten Freund / in einer kleinen Stadt', tone: 'b' }, { text: '-en', tone: 'b' }],
            [{ text: 'Plural (keine / meine)' }, { text: 'meine alten Bücher / keine schweren Fragen', tone: 'b' }, { text: '-en', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Watch out for keine/meine in the plural: because keine/meine behaves like die (Pl.), the adjective ALWAYS takes -en! Say "Ich habe keine neuen Nachrichten", not "keine neue Nachrichten."',
          ne: 'प्लुरलमा keine वा meine आउँदा झुक्किनु हुँदैन — सधैँ -en लाग्छ! "Ich habe keine neuen Nachrichten" भन्नुहोस्, "keine neue Nachrichten" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi hat ' },
              { text: 'eine tolle', tone: 'b' },
              { text: ' Wohnung in Köln gefunden.' },
            ],
            gloss: {
              en: 'Lakshmi found a great apartment in Cologne.',
              ne: 'लक्ष्मीले कोलोनमा एउटा गज्जबको फ्ल्याट भेट्टाइन्।',
            },
          },
          {
            parts: [
              { text: 'Wir sprechen mit ' },
              { text: 'einer erfahrenen', tone: 'b' },
              { text: ' Ärztin.' },
            ],
            gloss: {
              en: 'We are speaking with an experienced doctor.',
              ne: 'हामी एक अनुभवी डाक्टरसँग कुरा गर्दै छौँ।',
            },
          },
          {
            parts: [
              { text: 'Hast du ' },
              { text: 'einen guten', tone: 'b' },
              { text: ' Tipp für das Wochenende?' },
            ],
            gloss: {
              en: 'Do you have a good tip for the weekend?',
              ne: 'तिमीसँग विकेन्डको लागि कुनै राम्रो सुझाव छ?',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Was darf es sein?' },
            ],
            gloss: { en: 'What can I get you?', ne: 'हजुरलाई के दिऊँ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich nehme ' },
              { text: 'einen großen', tone: 'b' },
              { text: ' Cappuccino und ' },
              { text: 'ein kleines', tone: 'a' },
              { text: ' Stück Käsekuchen.' },
            ],
            gloss: { en: "I'll have a large cappuccino and a small slice of cheesecake.", ne: 'म एउटा ठूलो क्यापुचिनो र एक सानो टुक्रा चिजकेक लिन्छु।' },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Gern! Mit normaler Milch oder mit ' },
              { text: 'einer pflanzlichen', tone: 'b' },
              { text: ' Alternative?' },
            ],
            gloss: { en: 'Sure! With regular milk or a plant-based alternative?', ne: 'हस्! सामान्य दूध कि प्लान्ट-बेस्ड दूध राख्ने?' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Die „Ein-Signal-Regel“: Artikel ODER Adjektiv!',
          en: 'The One-Signal Rule: show gender once — never zero times, never twice',
          ne: 'एउटै सिग्नलको नियम: आर्टिकल वा एड्जेक्टिभ — एकपटक मात्र जेन्डर देखाउनुहोस्!',
        },
        explain: {
          en: 'German wants the gender/case signal (-r, -e, -s, -n, -m) shown clearly ONCE: if ein is bare, the adjective wears -er/-es; once the article already wears an ending, the adjective stays soft (-e/-en).',
          ne: 'जर्मनमा जेन्डर वा केसको चिन्ह एकपटक मात्र स्पष्ट देखिनुपर्छ: ein खाली हुँदा एड्जेक्टिभले -er/-es लगाउँछ, र आर्टिकलमै अन्त्य भएपछि एड्जेक्टिभ नरम (-e/-en) बन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Dort steht ' },
              {
                text: 'ein großer',
                tone: 'a',
                arrow: { en: 'adj carries -er', ne: 'एड्जेक्टिभमा -er' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Schrank. Ich meine ' },
              {
                text: 'den großen',
                tone: 'b',
                arrow: { en: 'article carries -en', ne: 'आर्टिकलमै -en' },
                align: 'left',
              },
              { text: ' Schrank links.' },
            ],
            gloss: {
              en: 'There is a big wardrobe there. I mean the big wardrobe on the left.',
              ne: 'उता एउटा ठूलो दराज छ। मेरो मतलब देब्रेपट्टिको त्यो ठूलो दराज।',
            },
          },
          {
            parts: [
              { text: 'Lukas sucht ' },
              {
                text: 'ein ruhiges',
                tone: 'a',
                arrow: { en: 'ein is bare -> -es', ne: 'खाली ein -> -es' },
                align: 'right',
              },
              { text: ' Büro, aber ' },
              {
                text: 'das ruhige',
                tone: 'b',
                arrow: { en: 'das already has -s!', ne: 'das मा -s छँदै छ!' },
                pos: 'top',
                align: 'left',
              },
              { text: ' Büro oben ist schon besetzt.' },
            ],
            gloss: {
              en: 'Lukas is looking for a quiet office, but the quiet office upstairs is already taken.',
              ne: 'लुकास एउटा शान्त अफिस खोज्दै छ, तर माथिको त्यो शान्त अफिस पहिले नै बुक छ।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Teamwork check: der/die/das vs. ein/kein/mein',
            ne: 'टिमवर्क तुलना: der/die/das र ein/kein/mein',
          },
          headers: [
            { label: { en: 'Definite (article carries badge)', ne: 'निश्चित (आर्टिकलमै चिन्ह)' }, tone: 'b' },
            { label: { en: 'Indefinite (check if bare!)', ne: 'अनिश्चित (खाली छ कि हेर्ने)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'der gute Plan', tone: 'b' }, { text: 'ein guter Plan', tone: 'a' }],
            [{ text: 'das gute Buch', tone: 'b' }, { text: 'ein gutes Buch', tone: 'a' }],
            [{ text: 'die gute Idee', tone: 'b' }, { text: 'eine gute Idee', tone: 'b' }],
            [{ text: 'den guten Plan', tone: 'b' }, { text: 'einen guten Plan', tone: 'b' }],
            [{ text: 'mit dem guten Plan', tone: 'b' }, { text: 'mit einem guten Plan', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Think of it like teamwork: if ein wears no badge, the adjective puts on the badge (-er for der, -es for das). Once the article wears -en, -em, or -er, the adjective relaxes into -en!',
          ne: 'यसलाई टिमवर्क जस्तै सम्झिनुहोस्: ein खाली छ भने एड्जेक्टिभले ब्याच (-er वा -es) लगाउँछ। आर्टिकलमै -en/-em/-er आएपछि एड्जेक्टिभ आरामले -en मा बस्छ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Das war ' },
              { text: 'ein langer', tone: 'a' },
              { text: ' Tag, aber ' },
              { text: 'der lange', tone: 'b' },
              { text: ' Spaziergang hat gutgetan.' },
            ],
            gloss: {
              en: 'That was a long day, but the long walk did me good.',
              ne: 'आज लामो दिन थियो, तर त्यो लामो हिँडाइले ताजा बनायो।',
            },
          },
          {
            parts: [
              { text: 'Wir haben ' },
              { text: 'ein kleines', tone: 'a' },
              { text: ' Problem mit ' },
              { text: 'unserem neuen', tone: 'b' },
              { text: ' Drucker.' },
            ],
            gloss: {
              en: 'We have a small problem with our new printer.',
              ne: 'हाम्रो नयाँ प्रिन्टरमा एउटा सानो समस्या आएको छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Hast du ' },
              { text: 'ein neues', tone: 'a' },
              { text: ' Fahrrad?' },
            ],
            gloss: { en: 'Do you have a new bike?', ne: 'तिमीले नयाँ साइकल लिएको हो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein, das ist ' },
              { text: 'das alte', tone: 'b' },
              { text: ' Fahrrad von ' },
              { text: 'meinem großen', tone: 'b' },
              { text: ' Bruder.' },
            ],
            gloss: { en: "No, that's the old bike from my older brother.", ne: 'होइन, यो मेरो दाइको पुरानो साइकल हो।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'In the 3 bare ein/kein/mein spots — Nom der, Nom das, and Akk das — the adjective adds -er or -es (ein neuer Tisch, ein neues Bett).',
        'Feminine eine/keine/meine takes -e in Nom/Akk, and every einen, Dativ, Genitiv, and keine/meine plural takes -en (mit einem guten Freund, meine neuen Kollegen).',
        'Follow the one-signal rule: show the gender badge once — either on the article or on the adjective (der gute Plan vs. ein guter Plan).',
      ],
      ne: [
        'ein/kein/mein खाली हुने ३ ठाउँ — Nom der र Nom/Akk das — मा एड्जेक्टिभले -er वा -es लिन्छ (ein neuer Tisch, ein neues Bett)।',
        'स्त्रीलिङ्ग eine/keine/meine मा -e र अरू सबै einen, Dativ, Genitiv अनि keine/meine प्लुरलमा -en लाग्छ (mit einem guten Freund, meine neuen Kollegen)।',
        'एउटै सिग्नलको नियम सम्झिनुहोस्: आर्टिकल वा एड्जेक्टिभ — एक ठाउँमा मात्र जेन्डरको चिन्ह देखिन्छ (der gute Plan vs. ein guter Plan)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right ending after ein / kein / mein', ne: 'ein / kein / mein पछि सही अन्त्य छान्नुहोस्' },
        instruction: { en: 'Check if the article is bare (needs -er/-es) or already marked (-e/-en).', ne: 'आर्टिकल खाली छ (-er/-es) कि अन्त्य भइसकेको छ (-e/-en) हेरेर छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Das ist ein',
          options: ['gute', 'guter', 'guten'],
          circled: 'guter',
          after: 'Plan!',
        },
        slashItems: [
          { id: '058-s1', before: 'Lakshmi kauft ein', options: ['neue', 'neues', 'neuen'], correct: 'neues', after: 'Notizbuch.' },
          { id: '058-s2', before: 'Ich habe eine', options: ['toller', 'tolle', 'tollen'], correct: 'tolle', after: 'Nachricht für dich!' },
          { id: '058-s3', before: 'Ben trinkt gern einen', options: ['starker', 'starke', 'starken'], correct: 'starken', after: 'Kaffee am Morgen.' },
          { id: '058-s4', before: 'Das sind meine', options: ['alte', 'alten'], correct: 'alten', after: 'Schulfreunde aus Kathmandu.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Fill in the adjective after ein / kein / mein', ne: 'ein / kein / mein पछि एड्जेक्टिभ भर्नुहोस्' },
        instruction: { en: 'Type the adjective with the exact ending required by the article and gender.', ne: 'आर्टिकल र जेन्डरअनुसार मिल्ने अन्त्य जोडेर एड्जेक्टिभ लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Im Flur steht ein',
          cue: 'klein (der Tisch)',
          answer: 'kleiner',
          after: 'Tisch.',
        },
        transformItems: [
          {
            id: '058-t1',
            before: 'Ich wohne in einer',
            cue: 'ruhig (die Straße)',
            accepted: ['ruhigen'],
            displayAnswer: 'ruhigen',
            after: 'Straße.',
          },
          {
            id: '058-t2',
            before: 'Hier gibt es kein',
            cue: 'kalt (das Wasser)',
            accepted: ['kaltes'],
            displayAnswer: 'kaltes',
            after: 'Wasser mehr.',
          },
          {
            id: '058-t3',
            before: 'Mia trifft sich mit einem',
            cue: 'nett (der Kollege)',
            accepted: ['netten'],
            displayAnswer: 'netten',
            after: 'Kollegen.',
          },
          {
            id: '058-t4',
            before: 'Unser',
            cue: 'neu (der Nachbar)',
            accepted: ['neuer'],
            displayAnswer: 'neuer',
            after: 'Nachbar spielt Gitarre.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Switch from der/die/das to ein/mein', ne: 'der/die/das बाट ein/mein मा बदल्नुहोस्' },
        instruction: { en: 'Rewrite the article + adjective pair using the cue word.', ne: 'दिएको संकेतअनुसार आर्टिकल र एड्जेक्टिभ दुवै मिलाएर लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Das ist',
          cue: 'der gute Film -> ein',
          answer: 'ein guter Film',
          after: '.',
        },
        transformItems: [
          {
            id: '058-t5',
            before: 'Ich suche',
            cue: 'das ruhige Zimmer -> ein',
            accepted: ['ein ruhiges Zimmer'],
            displayAnswer: 'ein ruhiges Zimmer',
            after: '.',
          },
          {
            id: '058-t6',
            before: 'Wir brauchen',
            cue: 'den großen Tisch -> einen',
            accepted: ['einen großen Tisch', 'einen grossen Tisch'],
            displayAnswer: 'einen großen Tisch',
            after: '.',
          },
          {
            id: '058-t7',
            before: 'Das ist',
            cue: 'die neue Lampe -> meine',
            accepted: ['meine neue Lampe'],
            displayAnswer: 'meine neue Lampe',
            after: '.',
          },
          {
            id: '058-t8',
            before: 'Sie hat leider',
            cue: 'die warmen Handschuhe -> keine',
            accepted: ['keine warmen Handschuhe'],
            displayAnswer: 'keine warmen Handschuhe',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '058-own',
      cue: {
        en: 'Write one German sentence using ein, eine, einen, mein, or kein + an adjective + a noun.',
        ne: 'ein, eine, einen, mein वा kein पछि एड्जेक्टिभ र नाउन राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich möchte einen heißen Tee und ein kleines Stück Kuchen.',
      placeholder: {
        en: 'e.g. Das ist ein guter ... / Ich habe ein neues ...',
        ne: 'जस्तै: Das ist ein guter ... / Ich habe ein neues ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:ein|eine|einen|einem|einer|eines|kein|keine|keinen|keinem|keiner|keines|mein|meine|meinen|meinem|meiner|meines|dein|deine|deinen|deinem|deiner|sein|seine|seinen|seinem|seiner|ihr|ihre|ihren|ihrem|ihrer|unser|unsere|unseren|unserem|unserer|euer|eure|euren|eurem|eurer)\\s+(?:sehr\\s+|ganz\\s+|richtig\\s+)?(?!bruder\\b|vater\\b|mutter\\b|schwester\\b|lehrer\\b|zimmer\\b|wasser\\b|wetter\\b|fenster\\b|koffer\\b|computer\\b|drucker\\b|partner\\b|sommer\\b|winter\\b|tasche\\b|lampe\\b|katze\\b|schule\\b|straße\\b|familie\\b|küche\\b|frage\\b|pause\\b|jacke\\b|woche\\b|stunde\\b|kollege\\b|kunde\\b|junge\\b|name\\b)[a-zäöüß]{2,}(?:er|es|e|en)\\s+(?!ist\\b|sind\\b|war\\b|waren\\b|hat\\b|haben\\b|wird\\b|werden\\b|kann\\b|können\\b|muss\\b|müssen\\b|will\\b|wollen\\b|soll\\b|darf\\b|kommt\\b|kommen\\b|geht\\b|gehen\\b|wohnt\\b|wohnen\\b|arbeitet\\b|arbeiten\\b|spricht\\b|sprechen\\b|lernt\\b|lernen\\b|spielt\\b|spielen\\b|liest\\b|lesen\\b|kocht\\b|kochen\\b|steht\\b|stehen\\b|liegt\\b|liegen\\b|sitzt\\b|sitzen\\b|bleibt\\b|bleiben\\b|macht\\b|machen\\b|heißt\\b|heißen\\b|und\\b|oder\\b|aber\\b|in\\b|im\\b|am\\b|an\\b|auf\\b|mit\\b|für\\b|von\\b|zu\\b|zum\\b|zur\\b|bei\\b|aus\\b|nach\\b)[a-zäöüß]{2,}'],
        ],
        minWords: 5,
        hint: {
          en: 'Include ein/eine/einen/mein/kein + an adjective (-er, -es, -e, or -en) + a capitalized noun.',
          ne: 'ein/eine/einen/mein/kein पछि -er/-es/-e/-en भएको एड्जेक्टिभ र क्यापिटल अक्षरको नाउन राख्नुहोस्।',
        },
        success: {
          en: 'Spot-on teamwork between article and adjective!',
          ne: 'गज्जब! आर्टिकल र एड्जेक्टिभको जोडी ठ्याक्कै मिल्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 059 — Adjektivdeklination III: ohne Artikel (Nullartikel)
  // =========================================================================
  {
    id: '059',
    number: 59,
    sectionId: 6,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Adjektivdeklination III: ohne Artikel (Nullartikel)',
    enTitle: 'Adjective endings with NO article at all',
    neTitle: 'आर्टिकल नहुँदा एड्जेक्टिभका अन्त्य (frisches Brot, guter Wein)',
    enSubtitle: 'When there is no article in front, copy the der/die/das ending straight onto the adjective.',
    neSubtitle: 'अगाडि आर्टिकल नै नहुँदा der/die/das को अन्त्य सीधा एड्जेक्टिभमै जोडिन्छ।',
    patternPreview: 'kaltes Wasser · frische Milch · heißer Kaffee · mit frischem Obst · gute Freunde',
    sourceRef: 'B-Grammatik §4.1',
    thumbScene: 'kitchen-cooking',
    searchTerms: '059 59 b1 adjektivdeklination iii: ohne artikel (nullartikel) adjective endings with no article at all आर्टिकल नहुँदा एड्जेक्टिभका अन्त्य (frisches brot, guter wein) when there is no article in front, copy the der/die/das ending straight onto the adjective. अगाडि आर्टिकल नै नहुँदा der/die/das को अन्त्य सीधा एड्जेक्टिभमै जोडिन्छ। kaltes wasser · frische milch · heißer kaffee · mit frischem obst · gute freunde b-grammatik §4.1',
    colorKey: {
      aLabel: {
        en: 'Copy der/die/das tail (-er, -e, -es, -em)',
        ne: 'आर्टिकलकै अन्त्य (-er, -e, -es, -em)',
      },
      bLabel: {
        en: 'After viel/etwas/numbers/viele',
        ne: 'viel, etwas र नम्बरपछि',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Ohne Artikel: der/die/das-Endung direkt ans Adjektiv!',
          en: 'With zero article, the adjective wears the full der/die/das ending',
          ne: 'अगाडि आर्टिकल नहुँदा der/die/das कै अन्त्य सीधा एड्जेक्टिभमा जोडिन्छ',
        },
        explain: {
          en: 'For drinks, food, materials, indefinite plurals, and greetings with no article, copy the last letters of der/die/das/den straight onto the adjective: guter Kaffee, frische Milch, kaltes Wasser, gute Freunde.',
          ne: 'खानेकुरा, पिउने कुरा, अनिश्चित प्लुरल वा नमस्ते/शुभकामना दिँदा आर्टिकल हुँदैन — त्यसैले der/die/das/den को अन्तिम अक्षर (-er, -e, -es, -en) सीधा एड्जेक्टिभमै जोडिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Morgens brauche ich ' },
              {
                text: 'heißen',
                tone: 'a',
                arrow: { en: 'Akk den -> -en', ne: 'Akk den मा -en' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Kaffee und ' },
              {
                text: 'frisches',
                tone: 'a',
                arrow: { en: 'Akk das -> -es', ne: 'Akk das मा -es' },
                align: 'left',
              },
              { text: ' Brot.' },
            ],
            gloss: {
              en: 'In the morning I need hot coffee and fresh bread.',
              ne: 'बिहान मलाई तातो कफी र ताजा पाउरोटी चाहिन्छ।',
            },
          },
          {
            parts: [
              {
                text: 'Liebe',
                tone: 'a',
                arrow: { en: 'Plural die -> -e', ne: 'प्लुरल die -> -e' },
                align: 'right',
              },
              { text: ' Freunde, hier gibt es ' },
              {
                text: 'kalte',
                tone: 'a',
                arrow: { en: 'Akk die -> -e', ne: 'Akk die मा -e' },
                pos: 'top',
                align: 'left',
              },
              { text: ' Limonade!' },
            ],
            gloss: {
              en: 'Dear friends, there is cold lemonade here!',
              ne: 'प्यारा साथीहरू, यहाँ चिसो कागती पानी छ!',
            },
          },
        ],
        scene: 'kitchen-cooking',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Zero article (Nom & Akk): just copy the article tail!',
            ne: 'आर्टिकल नहुँदा (Nom र Akk): आर्टिकलको पुच्छर सार्नुहोस्!',
          },
          headers: [
            { label: { en: 'Article hint', ne: 'आर्टिकल संकेत' } },
            { label: { en: 'Nominativ', ne: 'Nominativ रूप' }, tone: 'a' },
            { label: { en: 'Akkusativ', ne: 'Akkusativ रूप' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'der / den (m)' }, { text: 'heißer Kaffee', tone: 'a' }, { text: 'heißen Kaffee', tone: 'a' }],
            [{ text: 'die (f)' }, { text: 'frische Milch', tone: 'a' }, { text: 'frische Milch', tone: 'a' }],
            [{ text: 'das (n)' }, { text: 'kaltes Wasser', tone: 'a' }, { text: 'kaltes Wasser', tone: 'a' }],
            [{ text: 'die (Pl.)' }, { text: 'gute Freunde', tone: 'a' }, { text: 'gute Freunde', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Remember the one-signal rule: nobody is standing in front of the adjective, so the adjective wears the full article ending itself! Say "Ich trinke gern kaltes Wasser", not "Ich trinke gern kalte Wasser."',
          ne: 'एउटै सिग्नलको नियम यहाँ पनि ठ्याक्कै मिल्छ: अगाडि कोही छैन, त्यसैले एड्जेक्टिभले नै पूरा अन्त्य लगाउँछ (kaltes Wasser = das, heißer Tee = der)! "kaltes Wasser" भन्नुहोस्, "kalte Wasser" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Auf dem Markt kaufen wir ' },
              { text: 'frisches', tone: 'a' },
              { text: ' Gemüse und ' },
              { text: 'reife', tone: 'a' },
              { text: ' Tomaten.' },
            ],
            gloss: {
              en: 'At the market we buy fresh vegetables and ripe tomatoes.',
              ne: 'बजारमा हामी ताजा तरकारी र पाकेका गोलभेँडा किन्छौँ।',
            },
          },
          {
            parts: [
              { text: 'Guter', tone: 'a' },
              { text: ' Schlaf ist vor der Prüfung am wichtigsten.' },
            ],
            gloss: {
              en: 'Good sleep is most important before the exam.',
              ne: 'परीक्षाअघि राम्रो निद्रा सबैभन्दा जरुरी हुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Lieber', tone: 'a' },
              { text: ' Jonas, vielen Dank für deine schnelle Hilfe!' },
            ],
            gloss: {
              en: 'Dear Jonas, many thanks for your quick help!',
              ne: 'प्यारो जोनस, तिम्रो छिटो सहयोगको लागि धेरै धन्यवाद!',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Was kochen wir heute Abend?' },
            ],
            gloss: { en: 'What are we cooking tonight?', ne: 'आज बेलुका के पकाउने?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich mache Curry mit Kokosmilch, und wir haben noch ' },
              { text: 'frischen', tone: 'a' },
              { text: ' Koriander.' },
            ],
            gloss: { en: 'I am making curry with coconut milk, and we still have fresh coriander.', ne: 'म कोकोनट मिल्क हालेर करी बनाउँछु, अनि हामीसँग अझै ताजा धनियाँ छ।' },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Perfekt! Ich bringe ' },
              { text: 'kaltes', tone: 'a' },
              { text: ' Mineralwasser mit.' },
            ],
            gloss: { en: "Perfect! I'll bring cold mineral water.", ne: 'एकदम ठिक! म चिसो मिनरल वाटर लिएर आउँछु।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Dativ (-em, -er, -en) & Genitiv ohne Artikel',
          en: 'Dativ takes -em/-er/-en; bare Genitiv masc/neut uses -en',
          ne: 'आर्टिकलबिना Dativ मा -em/-er/-en र Genitiv der/das मा -en',
        },
        explain: {
          en: 'In Dativ without an article, copy dem -> -em, der -> -er, and den (Pl.) -> -en; in Genitiv masculine/neuter, use -en because the noun already ends in -(e)s.',
          ne: 'आर्टिकल नभएको Dativ मा dem -> -em, der -> -er र प्लुरल den -> -en हुन्छ; अनि Genitiv को der/das मा नाउनमै -(e)s हुने भएकाले एड्जेक्टिभमा -en मात्र लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi trinkt ihren Tee mit ' },
              {
                text: 'frischem',
                tone: 'a',
                arrow: { en: 'Dativ dem -> -em', ne: 'Dativ dem मा -em' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Ingwer und ' },
              {
                text: 'heißer',
                tone: 'a',
                arrow: { en: 'Dativ der -> -er', ne: 'Dativ der मा -er' },
                align: 'left',
              },
              { text: ' Milch.' },
            ],
            gloss: {
              en: 'Lakshmi drinks her tea with fresh ginger and hot milk.',
              ne: 'लक्ष्मी ताजा अदुवा र तातो दूध हालेर चिया पिउँछिन्।',
            },
          },
          {
            parts: [
              { text: 'Wegen ' },
              {
                text: 'starken',
                tone: 'a',
                arrow: { en: 'Gen masc -> -en!', ne: 'Gen der मा -en!' },
                align: 'right',
              },
              { text: ' Regens bleiben wir heute drinnen im Restaurant.' },
            ],
            gloss: {
              en: 'Because of heavy rain we are staying inside the restaurant today.',
              ne: 'ठूलो पानी परेकाले हामी आज रेस्टुरेन्टभित्रै बस्छौँ।',
            },
          },
        ],
        scene: 'restaurant-table',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Zero article in Dativ and Genitiv',
            ne: 'आर्टिकल नहुँदा Dativ र Genitiv',
          },
          headers: [
            { label: { en: 'Gender', ne: 'जेन्डर' } },
            { label: { en: 'Dativ (copy dem/der/den)', ne: 'Dativ रूप (dem/der/den)' }, tone: 'a' },
            { label: { en: 'Genitiv', ne: 'Genitiv रूप' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'der (m)' }, { text: 'mit gutem Wein', tone: 'a' }, { text: 'wegen starken Regens', tone: 'a' }],
            [{ text: 'das (n)' }, { text: 'mit frischem Obst', tone: 'a' }, { text: 'ein Glas kühlen Wassers', tone: 'a' }],
            [{ text: 'die (f)' }, { text: 'mit kalter Milch', tone: 'a' }, { text: 'trotz großer Hitze', tone: 'a' }],
            [{ text: 'die (Pl.)' }, { text: 'mit guten Freunden', tone: 'a' }, { text: 'trotz starker Schmerzen', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Why "wegen starken Regens" instead of "starkes Regens"? Because "Regens" already shows the -s! So German avoids double -s and smooths the adjective to -en.',
          ne: '"wegen starkes Regens" होइन, "wegen starken Regens" हुन्छ — किनभने Regens मै -s छँदै छ, त्यसैले एड्जेक्टिभ नरम भएर -en बन्छ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die Kette ist aus ' },
              { text: 'reinem', tone: 'a' },
              { text: ' Silber.' },
            ],
            gloss: {
              en: 'The necklace is made of pure silver.',
              ne: 'यो सिक्री शुद्ध चाँदीको हो।',
            },
          },
          {
            parts: [
              { text: 'Am Sonntag essen wir gern mit ' },
              { text: 'guten', tone: 'a' },
              { text: ' Freunden zusammen.' },
            ],
            gloss: {
              en: 'On Sunday we love eating together with good friends.',
              ne: 'आइतबार हामी मिल्ने साथीहरूसँग सँगै खान मन पराउँछौँ।',
            },
          },
          {
            parts: [
              { text: 'Mit ' },
              { text: 'großer', tone: 'a' },
              { text: ' Freude komme ich zu deiner Feier!' },
            ],
            gloss: {
              en: 'With great joy I am coming to your celebration!',
              ne: 'धेरै खुसीका साथ म तिम्रो पार्टीमा आउँदै छु!',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Möchtest du deinen Salat mit ' },
              { text: 'frischem', tone: 'a' },
              { text: ' Zitronensaft?' },
            ],
            gloss: { en: 'Would you like your salad with fresh lemon juice?', ne: 'सलादमा ताजा कागतीको रस हालूँ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, gern, und auch mit ' },
              { text: 'gutem', tone: 'a' },
              { text: ' Olivenöl!' },
            ],
            gloss: { en: 'Yes please, and also with good olive oil!', ne: 'अँ हाल न, अनि राम्रो ओलिभ आयल पनि!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Nach Zahlen, viel/etwas & viele/einige/mehrere',
          en: 'Same zero-article rule after numbers, viel/etwas & viele/einige/mehrere',
          ne: 'नम्बर (zwei, drei), viel/etwas र viele/einige/mehrere पछि पनि यही नियम!',
        },
        explain: {
          en: 'Numbers (zwei, drei), uninflected viel/wenig/etwas, and plural quantifiers viele/einige/mehrere do not count as articles, so the adjective right after them keeps the exact zero-article ending.',
          ne: 'नम्बर (zwei, drei), viel/wenig/etwas र प्लुरल viele/einige/mehrere आर्टिकल होइनन् — त्यसैले यिनीहरू पछाडिको एड्जेक्टिभमा पनि आर्टिकल नभएकै अन्त्य लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Im Kurs habe ich ' },
              {
                text: 'viele nette',
                tone: 'b',
                arrow: { en: 'viele + -e (NOT -en!)', ne: 'viele पछि -e!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Leute getroffen und ' },
              {
                text: 'zwei neue',
                tone: 'b',
                arrow: { en: 'number + -e', ne: 'नम्बरपछि -e' },
                align: 'left',
              },
              { text: ' Bücher gekauft.' },
            ],
            gloss: {
              en: 'In the course I met many nice people and bought two new books.',
              ne: 'कोर्समा मैले धेरै असल मान्छेहरू भेटेँ अनि दुईवटा नयाँ किताब किनेँ।',
            },
          },
          {
            parts: [
              { text: 'Wir brauchen noch ' },
              {
                text: 'etwas kaltes',
                tone: 'b',
                arrow: { en: 'etwas + das -> -es', ne: 'etwas पछि -es' },
                align: 'right',
              },
              { text: ' Wasser und ' },
              {
                text: 'viel frisches',
                tone: 'b',
                arrow: { en: 'viel + das -> -es', ne: 'viel पछि -es' },
                pos: 'top',
                align: 'left',
              },
              { text: ' Obst.' },
            ],
            gloss: {
              en: 'We still need some cold water and lots of fresh fruit.',
              ne: 'हामीलाई अझै अलिकति चिसो पानी र धेरै ताजा फलफूल चाहिन्छ।',
            },
          },
        ],
        scene: 'grocery-checkout',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Compare: viele / einige / mehrere / zwei (-e) vs. alle / keine (-en)!',
            ne: 'फरक हेर्नुहोस्: viele / einige / zwei (-e) र alle / keine (-en)!',
          },
          headers: [
            { label: { en: 'Word in front', ne: 'अगाडिको शब्द' }, tone: 'b' },
            { label: { en: 'Nom / Akk Plural', ne: 'Nom / Akk प्लुरल' }, tone: 'a' },
            { label: { en: 'Dativ Plural', ne: 'Dativ प्लुरल' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'zwei / drei', tone: 'b' }, { text: 'zwei neue Bücher', tone: 'a' }, { text: 'mit zwei neuen Büchern', tone: 'a' }],
            [{ text: 'viele / einige / mehrere', tone: 'b' }, { text: 'viele nette Leute', tone: 'a' }, { text: 'mit vielen netten Leuten', tone: 'a' }],
            [{ text: 'alle / keine / meine (article!)', tone: 'b' }, { text: 'alle netten Leute', tone: 'a' }, { text: 'mit allen netten Leuten', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Top B1 exam trap: say "viele nette Leute" (-e) and "einige gute Ideen" (-e), NOT "viele netten Leute"! Only alle/keine/meine/die force -en in Nom/Akk plural.',
          ne: 'B1 परीक्षामा धेरै सोधिने कुरा: "viele nette Leute" (-e) र "einige gute Ideen" (-e) भन्नुहोस्, "viele netten Leute" नभन्नुहोस्! alle, keine, meine वा die पछि मात्र Nom/Akk प्लुरलमा -en लाग्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Hannah hat ' },
              { text: 'mehrere interessante', tone: 'b' },
              { text: ' Stellenangebote bekommen.' },
            ],
            gloss: {
              en: 'Hannah received several interesting job offers.',
              ne: 'हानाले धेरैवटा राम्रा जागिरका अफर पाइन्।',
            },
          },
          {
            parts: [
              { text: 'Nach dem Sport trinke ich ' },
              { text: 'viel stilles', tone: 'b' },
              { text: ' Wasser.' },
            ],
            gloss: {
              en: 'After sports I drink lots of still water.',
              ne: 'एक्सरसाइजपछि म धेरै सादा पानी पिउँछु।',
            },
          },
          {
            parts: [
              { text: 'Drei ' },
              { text: 'große', tone: 'b' },
              { text: ' Koffer passen kaum in den Kofferraum.' },
            ],
            gloss: {
              en: 'Three big suitcases barely fit in the trunk.',
              ne: 'तीनवटा ठूला सुटकेस डिकीमा बल्लतल्ल अट्छन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wie war dein erster Tag an der Uni?' },
            ],
            gloss: { en: 'How was your first day at university?', ne: 'युनिभर्सिटीमा तिम्रो पहिलो दिन कस्तो रह्यो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Super! Ich habe ' },
              { text: 'viele nette', tone: 'b' },
              { text: ' Leute kennengelernt und ' },
              { text: 'einige gute', tone: 'b' },
              { text: ' Tipps bekommen.' },
            ],
            gloss: { en: 'Great! I met many nice people and got several good tips.', ne: 'एकदम राम्रो! धेरै मिलनसार मान्छेहरू भेटेँ अनि केही राम्रा टिप्स पनि पाएँ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'With zero article, copy the der/die/das/den ending directly onto the adjective (heißer Kaffee, frische Milch, kaltes Wasser, gute Freunde).',
        'Zero-article Dativ takes -em/-er/-en, while bare Genitiv masc/neut takes -en (mit frischem Obst, mit kalter Milch, wegen starken Regens).',
        'Use the exact same zero-article endings after numbers, viel/etwas, and viele/einige/mehrere (zwei neue Bücher, viele nette Leute).',
      ],
      ne: [
        'आर्टिकल नहुँदा der/die/das/den कै अन्त्य सीधा एड्जेक्टिभमा जोडिन्छ (heißer Kaffee, frische Milch, kaltes Wasser, gute Freunde)।',
        'आर्टिकल नभएको Dativ मा -em/-er/-en र Genitiv der/das मा -en लाग्छ (mit frischem Obst, mit kalter Milch, wegen starken Regens)।',
        'नम्बर, viel/etwas र viele/einige/mehrere पछि पनि यही नियम लाग्छ (zwei neue Bücher, viele nette Leute)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the zero-article adjective ending', ne: 'आर्टिकल नहुँदा मिल्ने अन्त्य छान्नुहोस्' },
        instruction: { en: 'Copy the hidden der/die/das/den ending onto the adjective.', ne: 'लुकेको der/die/das/den को अन्त्य एड्जेक्टिभमा मिलाएर छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Morgens trinke ich gern',
          options: ['heißer', 'heißen', 'heiße'],
          circled: 'heißen',
          after: 'Tee.',
        },
        slashItems: [
          { id: '059-s1', before: 'Im Sommer tut', options: ['kaltes', 'kalte', 'kalten'], correct: 'kaltes', after: 'Wasser richtig gut.' },
          { id: '059-s2', before: 'Auf dem Markt gibt es heute', options: ['frischer', 'frische', 'frischen'], correct: 'frische', after: 'Erdbeeren.' },
          { id: '059-s3', before: 'Ich esse mein Müsli gern mit', options: ['kalte', 'kalter', 'kaltem'], correct: 'kalter', after: 'Milch.' },
          { id: '059-s4', before: 'In Berlin wohnen viele', options: ['junge', 'jungen'], correct: 'junge', after: 'Künstler.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Complete the food & drink orders (no article)', ne: 'खानेकुरा र पिउने कुरामा सही अन्त्य भर्नुहोस्' },
        instruction: { en: 'Add the exact zero-article ending to the cue adjective.', ne: 'दिएको एड्जेक्टिभमा आर्टिकल नहुँदा लाग्ने सही अन्त्य थप्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Wir kaufen',
          cue: 'frisch (das Brot)',
          answer: 'frisches',
          after: 'Brot.',
        },
        transformItems: [
          {
            id: '059-t1',
            before: 'Ich koche Curry mit',
            cue: 'frisch (das Gemüse)',
            accepted: ['frischem'],
            displayAnswer: 'frischem',
            after: 'Gemüse.',
          },
          {
            id: '059-t2',
            before: 'Zum Frühstück gibt es',
            cue: 'schwarz (der Kaffee)',
            accepted: ['schwarzen'],
            displayAnswer: 'schwarzen',
            after: 'Kaffee.',
          },
          {
            id: '059-t3',
            before: 'Sie backt einen Kuchen mit',
            cue: 'dunkel (die Schokolade)',
            accepted: ['dunkler'],
            displayAnswer: 'dunkler',
            after: 'Schokolade.',
          },
          {
            id: '059-t4',
            before: 'Wegen',
            cue: 'stark (der Wind, Genitiv)',
            accepted: ['starken'],
            displayAnswer: 'starken',
            after: 'Windes fällt die Fähre aus.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build phrases with numbers, viel & viele', ne: 'नम्बर, viel र viele सँग सही वाक्यांश बनाउनुहोस्' },
        instruction: { en: 'Type the adjective with the right ending after the quantity word.', ne: 'सङ्ख्या जनाउने शब्दपछि मिल्ने अन्त्यसहित एड्जेक्टिभ लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich habe zwei',
          cue: 'gut (Pl. Freunde)',
          answer: 'gute',
          after: 'Freunde in Bonn.',
        },
        transformItems: [
          {
            id: '059-t5',
            before: 'Im Supermarkt brauchen wir viel',
            cue: 'frisch (das Obst)',
            accepted: ['frisches'],
            displayAnswer: 'frisches',
            after: 'Obst.',
          },
          {
            id: '059-t6',
            before: 'Lakshmi hat einige',
            cue: 'spannend (Pl. Ideen)',
            accepted: ['spannende'],
            displayAnswer: 'spannende',
            after: 'Ideen für das Projekt.',
          },
          {
            id: '059-t7',
            before: 'Wir feiern heute mit vielen',
            cue: 'alt (Pl. Freunden, Dativ)',
            accepted: ['alten'],
            displayAnswer: 'alten',
            after: 'Freunden.',
          },
          {
            id: '059-t8',
            before: 'Drei',
            cue: 'klein (Pl. Tassen)',
            accepted: ['kleine'],
            displayAnswer: 'kleine',
            after: 'Tassen stehen auf dem Tisch.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '059-own',
      cue: {
        en: 'Write one German sentence about food, drinks, or friends using an adjective with NO article (or after a number / viele).',
        ne: 'आर्टिकल नराखी (वा नम्बर / viele पछि) खानेकुरा, पिउने कुरा वा साथीको बारेमा एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Morgens trinke ich gern heißen Kaffee mit frischer Milch.',
      placeholder: {
        en: 'e.g. Ich mag kaltes Wasser und ... / Viele nette Leute ...',
        ne: 'जस्तै: Ich mag kaltes Wasser und ... / Viele nette Leute ...',
      },
      checkRule: {
        groups: [
          ['(?<!\\b(?:der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|kein|keine|keinen|keinem|keiner|mein|meine|meinen|meinem|meiner|dein|deine|sein|seine|ihr|ihre|unser|unsere|dieser|diese|dieses|diesen|diesem|jeder|jede|jedes|jeden|alle|allen)\\s+)\\b(?!habe|haben|hatte|hatten|trinke|trinken|esse|essen|kaufe|kaufen|gehe|gehen|komme|kommen|mache|machen|brauche|brauchen|möchte|möchten|liebe|lieben|koche|kochen|sehe|sehen|treffe|treffen|wohne|wohnen|lerne|lernen|spreche|sprechen|bleibe|bleiben|spiele|spielen|lese|lesen|nehme|nehmen|gebe|geben|bringe|bringen|finde|finden|kenne|kennen|heute|morgen|immer|gerne|oder|aber|viele|einige|mehrere|diese|meine|keine|seine|ihre|unsere|andere|beide|einem|einer|einen|eines|meinem|meiner|meinen|diesem|dieser|diesen|alle|allen|unter|über|neben|hinter|gegen|wegen|ohne)[a-zäöüß]{3,}(?:er|es|em|e|en)\\s+(?!ist\\b|sind\\b|war\\b|waren\\b|hat\\b|haben\\b|wird\\b|werden\\b|kann\\b|können\\b|muss\\b|müssen\\b|will\\b|wollen\\b|soll\\b|darf\\b|schmeckt\\b|schmecken\\b|passt\\b|passen\\b|gefällt\\b|gefallen\\b|kommt\\b|kommen\\b|geht\\b|gehen\\b|wohnt\\b|wohnen\\b|arbeitet\\b|arbeiten\\b|spricht\\b|sprechen\\b|lernt\\b|lernen\\b|spielt\\b|spielen\\b|liest\\b|lesen\\b|kocht\\b|kochen\\b|steht\\b|stehen\\b|liegt\\b|liegen\\b|sitzt\\b|sitzen\\b|bleibt\\b|bleiben\\b|macht\\b|machen\\b|heißt\\b|heißen\\b|und\\b|oder\\b|aber\\b|in\\b|im\\b|am\\b|an\\b|auf\\b|mit\\b|für\\b|von\\b|zu\\b|zum\\b|zur\\b|bei\\b|aus\\b|nach\\b|ich\\b|du\\b|er\\b|sie\\b|es\\b|wir\\b|ihr\\b|mir\\b|dir\\b|uns\\b|mich\\b|dich\\b|gern\\b|gerne\\b|heute\\b|hier\\b|dort\\b|sehr\\b|auch\\b|noch\\b|schon\\b|immer\\b|oft\\b|nicht\\b|ein\\b|eine\\b|einen\\b|der\\b|die\\b|das\\b|den\\b|dem\\b)[a-zäöüß]{2,}'],
          ['\\b(?:ich|wir|du|er|sie|es|man|viele|einige|mehrere|zwei|drei|vier|fünf|mit|aus|wegen|trotz|viel|wenig|etwas|morgens|abends|gern|gerne|ist|sind|gibt|liegt|steht|schmeckt|auf|in|im|am|an|für|bei|zum|zur|vom|nach|vor|mir|dir|uns|hilft|macht|tut|bringt|kauft|trinkt|isst|hat|haben|wohnen|kommen|gehen|lieber|liebe)\\b'],
        ],
        minWords: 5,
        hint: {
          en: 'Use an adjective directly before a capitalized noun with no der/ein (e.g. kaltes Wasser, heißer Tee, mit frischer Milch, viele nette Leute).',
          ne: 'der/ein नराखी नाउनअगाडि सीधा एड्जेक्टिभ राख्नुहोस् (जस्तै: kaltes Wasser, heißer Tee, mit frischer Milch, viele nette Leute)।',
        },
        success: {
          en: 'Crisp zero-article ending — sounds just like a native menu order!',
          ne: 'एकदम सही! आर्टिकल नहुँदाको अन्त्य ठ्याक्कै मिल्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 060 — Nominalisierte Adjektive & Partizipien
  // =========================================================================
  {
    id: '060',
    number: 60,
    sectionId: 6,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Nominalisierte Adjektive & Partizipien (der Bekannte, die Studierenden, etwas Gutes)',
    enTitle: 'Using describing words as nouns for people & things',
    neTitle: 'एड्जेक्टिभ र पार्टिसिपलबाट बनेका नाउन (der Bekannte, etwas Gutes)',
    enSubtitle: 'Capitalize describing words for people (ein Bekannter, die Studierenden) and neutral ideas (etwas Neues, alles Gute) while keeping normal adjective endings.',
    neSubtitle: 'मान्छे र कुरा जनाउने एड्जेक्टिभ ठूलो अक्षरमा लेख्नुहोस् (der Bekannte, die Studierenden, etwas Gutes) र सामान्य एड्जेक्टिभ अन्त्य नै राख्नुहोस्।',
    patternPreview: 'der Bekannte / ein Bekannter · die Studierenden / Angestellten · etwas Neues · alles Gute',
    sourceRef: 'B-Grammatik §4.4, C-Grammatik §3.3',
    thumbScene: 'reunion-smile',
    searchTerms: '060 60 b1 nominalisierte adjektive & partizipien (der bekannte, die studierenden, etwas gutes) using describing words as nouns for people & things एड्जेक्टिभ र पार्टिसिपलबाट बनेका नाउन (der bekannte, etwas gutes) capitalize describing words for people (ein bekannter, die studierenden) and neutral ideas (etwas neues, alles gute) while keeping normal adjective endings. मान्छे र कुरा जनाउने एड्जेक्टिभ ठूलो अक्षरमा लेख्नुहोस् (der bekannte, die studierenden, etwas gutes) र सामान्य एड्जेक्टिभ अन्त्य नै राख्नुहोस्। der bekannte / ein bekannter · die studierenden / angestellten · etwas neues · alles gute b-grammatik §4.4, c-grammatik §3.3',
    colorKey: {
      aLabel: {
        en: 'People nouns (der Bekannte / ein Bekannter / die Studierenden)',
        ne: 'मान्छे जनाउने (der Bekannte / ein Bekannter)',
      },
      bLabel: {
        en: 'Ideas after etwas/nichts (-es) vs. alles (-e!)',
        ne: 'etwas/nichts पछि -es र alles पछि -e!',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Personen: der Bekannte / ein Bekannter',
          en: 'Capitalize describing words for people — and keep normal adjective endings!',
          ne: 'मान्छे जनाउने एड्जेक्टिभ क्यापिटल लेख्नुहोस् — अन्त्यचाहिँ पुरानै नियमअनुसार!',
        },
        explain: {
          en: 'Words like der/die Bekannte (acquaintance), der/die Jugendliche (teenager), der/die Deutsche (German), and der/die Fremde (stranger) are capitalized as nouns, yet their endings still change just like normal adjectives.',
          ne: 'der/die Bekannte, der/die Jugendliche, der/die Deutsche र der/die Fremde जस्ता शब्द नाउन बनेर क्यापिटल लेखिन्छन्, तर यिनको अन्त्य चाहिँ अगाडिको आर्टिकलअनुसार सामान्य एड्जेक्टिभ जस्तै बदलिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Auf der Party hat Lakshmi ' },
              {
                text: 'einen Bekannten',
                tone: 'a',
                arrow: { en: 'Akk einen -> -en', ne: 'Akk einen पछि -en' },
                pos: 'top',
                align: 'right',
              },
              { text: ' aus Nepal getroffen, und ' },
              {
                text: 'ein Bekannter',
                tone: 'a',
                arrow: { en: 'Nom ein -> -er!', ne: 'Nom ein पछि -er!' },
                align: 'left',
              },
              { text: ' von Jonas war auch da.' },
            ],
            gloss: {
              en: 'At the party Lakshmi met an acquaintance from Nepal, and an acquaintance of Jonas was there too.',
              ne: 'पार्टीमा लक्ष्मीले नेपालको एक चिनजानको मान्छे भेटिन्, अनि जोनसको एक चिनजानको मान्छे पनि त्यहाँ थियो।',
            },
          },
          {
            parts: [
              { text: 'Der ' },
              {
                text: 'Deutsche',
                tone: 'a',
                arrow: { en: 'der -> -e', ne: 'der पछि -e' },
                align: 'right',
              },
              { text: ' neben mir spricht fließend Nepali!' },
            ],
            gloss: {
              en: 'The German man next to me speaks fluent Nepali!',
              ne: 'मेरो छेउका जर्मन व्यक्ति फरर्र नेपाली बोल्नुहुन्छ!',
            },
          },
        ],
        scene: 'reunion-smile',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Same word, normal adjective endings based on the article',
            ne: 'एउटै शब्दमा आर्टिकलअनुसार सामान्य एड्जेक्टिभ अन्त्य',
          },
          headers: [
            { label: { en: 'With der / die', ne: 'der / die सँग' }, tone: 'a' },
            { label: { en: 'With ein / eine', ne: 'ein / eine सँग' }, tone: 'a' },
            { label: { en: 'Plural', ne: 'प्लुरल' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'der Bekannte (m)', tone: 'a' }, { text: 'ein Bekannter (m)', tone: 'a' }, { text: 'die Bekannten / viele Bekannte', tone: 'a' }],
            [{ text: 'die Bekannte (f)', tone: 'a' }, { text: 'eine Bekannte (f)', tone: 'a' }, { text: 'mit vielen Bekannten (Dat)', tone: 'a' }],
            [{ text: 'der Jugendliche (m)', tone: 'a' }, { text: 'ein Jugendlicher (m)', tone: 'a' }, { text: 'die Jugendlichen / viele Jugendliche', tone: 'a' }],
            [{ text: 'der Deutsche (m)', tone: 'a' }, { text: 'ein Deutscher (m)', tone: 'a' }, { text: 'die Deutschen / zwei Deutsche', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Notice how easy this is: pretend "Mann" or "Frau" is invisible after the word ("ein bekannter [Mann]" -> "ein Bekannter")! Say "Er ist ein Bekannter von mir", not "Er ist ein Bekannte von mir."',
          ne: 'सजिलो ट्रिक: मनमनै पछाडि Mann वा Frau लुकेको छ भनेर सोच्नुहोस् ("ein bekannter [Mann]" -> "ein Bekannter")! "Er ist ein Bekannter" भन्नुहोस्, "ein Bekannte" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Tobias hat im Zug mit ' },
              { text: 'einem Fremden', tone: 'a' },
              { text: ' über Fußball geredet.' },
            ],
            gloss: {
              en: 'Tobias chatted on the train with a stranger about football.',
              ne: 'टोबियासले ट्रेनमा एक अपरिचित मान्छेसँग फुटबलबारे गफ गर्‍यो।',
            },
          },
          {
            parts: [
              { text: 'Der Kurs ist speziell für ' },
              { text: 'Jugendliche', tone: 'a' },
              { text: ' und junge ' },
              { text: 'Erwachsene', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The course is specifically for teenagers and young adults.',
              ne: 'यो कोर्स खासगरी किशोरकिशोरी र युवाहरूका लागि हो।',
            },
          },
          {
            parts: [
              { text: 'Am Wochenende besuchen wir ' },
              { text: 'unsere Verwandten', tone: 'a' },
              { text: ' in Hamburg.' },
            ],
            gloss: {
              en: 'On the weekend we are visiting our relatives in Hamburg.',
              ne: 'विकेन्डमा हामी ह्याम्बर्गमा हाम्रा आफन्तहरूलाई भेट्न जाँदै छौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wer ist denn der nette Mann am Fenster?' },
            ],
            gloss: { en: 'Who is the nice man by the window?', ne: 'झ्यालछेउका ती असल मान्छे को हुन्?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Das ist ' },
              { text: 'ein Bekannter', tone: 'a' },
              { text: ' aus meinem Sportverein.' },
            ],
            gloss: { en: 'That is an acquaintance from my sports club.', ne: 'उनी मेरो स्पोर्ट्स क्लबका एक चिनजानका साथी हुन्।' },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Ach so! Ich habe hier heute schon ' },
              { text: 'viele Bekannte', tone: 'a' },
              { text: ' wiedergesehen.' },
            ],
            gloss: { en: 'Oh right! I have already run into lots of acquaintances here today.', ne: 'ए हो र! मैले पनि आज यहाँ धेरै चिनजानका मान्छेहरू भेटेँ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Abstrakta: etwas Neues / nichts Gutes vs. alles Gute!',
          en: 'Capitalize neutral ideas: -es after etwas/nichts/viel, -e after alles/das',
          ne: 'कुरा वा भाव जनाउँदा: etwas/nichts/viel पछि -es, तर alles/das पछि -e!',
        },
        explain: {
          en: 'After etwas, nichts, viel, and wenig, capitalize the adjective and add -es (etwas Neues, nichts Besonderes); after alles or das, capitalize it and add -e (alles Gute!, das Beste).',
          ne: 'etwas, nichts, viel र wenig पछि आउने एड्जेक्टिभ क्यापिटल लेखेर -es थप्नुहोस् (etwas Neues, nichts Besonderes); तर alles वा das पछि चाहिँ -e लाग्छ (alles Gute!, das Beste)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Gibt es heute ' },
              {
                text: 'etwas Neues',
                tone: 'b',
                arrow: { en: 'etwas -> Big + -es', ne: 'etwas -> ठूलो + -es' },
                pos: 'top',
                align: 'right',
              },
              { text: ', oder ist ' },
              {
                text: 'nichts Besonderes',
                tone: 'b',
                arrow: { en: 'nichts -> Big + -es', ne: 'nichts -> ठूलो + -es' },
                align: 'left',
              },
              { text: ' passiert?' },
            ],
            gloss: {
              en: 'Is there anything new today, or has nothing special happened?',
              ne: 'आज केही नयाँ खबर छ, कि खासै केही भएको छैन?',
            },
          },
          {
            parts: [
              {
                text: 'Alles Gute',
                tone: 'b',
                arrow: { en: 'alles -> Big + -e!', ne: 'alles -> ठूलो + -e!' },
                align: 'right',
              },
              { text: ' zum Geburtstag! Wir wünschen dir ' },
              {
                text: 'das Beste',
                tone: 'b',
                arrow: { en: 'das -> Big + -e!', ne: 'das -> ठूलो + -e!' },
                pos: 'top',
                align: 'left',
              },
              { text: '!' },
            ],
            gloss: {
              en: 'All the best for your birthday! We wish you the very best!',
              ne: 'जन्मदिनको धेरै शुभकामना! हामी तिम्रो सधैँ भलो चाहन्छौँ!',
            },
          },
        ],
        scene: 'celebration-gift',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Two crystal-clear endings for capitalized neutral ideas',
            ne: 'क्यापिटल एड्जेक्टिभका दुई स्पष्ट अन्त्य',
          },
          headers: [
            { label: { en: 'Trigger word', ne: 'अगाडिको शब्द' } },
            { label: { en: 'Ending', ne: 'अन्त्य' }, tone: 'b' },
            { label: { en: 'Everyday phrases', ne: 'दैनिक वाक्यांश' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'etwas / nichts' }, { text: 'Big + -es', tone: 'b' }, { text: 'etwas Schönes · nichts Neues · nichts Schlechtes', tone: 'b' }],
            [{ text: 'viel / wenig' }, { text: 'Big + -es', tone: 'b' }, { text: 'viel Gutes · wenig Interessantes', tone: 'b' }],
            [{ text: 'alles / das' }, { text: 'Big + -e', tone: 'b' }, { text: 'alles Gute · alles Liebe · das Beste · das Wichtige', tone: 'b' }],
          ],
        },
        memo: {
          en: 'You already say "Alles Gute zum Geburtstag!" — now you see why Gute has a capital G and -e (after alles), while "etwas Gutes / nichts Neues" takes -es! Never write "alles Gutes".',
          ne: 'तपाईँ पहिले नै "Alles Gute zum Geburtstag!" भन्नुहुन्छ — अब कारण प्रस्ट भयो! alles पछि -e (Alles Gute) लाग्छ, तर etwas र nichts पछि -es (etwas Gutes, nichts Neues)। कहिल्यै "alles Gutes" नलेख्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ich habe heute ' },
              { text: 'etwas Tolles', tone: 'b' },
              { text: ' erlebt!' },
            ],
            gloss: {
              en: 'I experienced something awesome today!',
              ne: 'मैले आज एकदमै रमाइलो कुरा अनुभव गरेँ!',
            },
          },
          {
            parts: [
              { text: 'Lena hat uns ' },
              { text: 'viel Gutes', tone: 'b' },
              { text: ' über das neue Restaurant erzählt.' },
            ],
            gloss: {
              en: 'Lena told us lots of good things about the new restaurant.',
              ne: 'लेनाले हामीलाई नयाँ रेस्टुरेन्टबारे धेरै राम्रा कुरा सुनाइन्।',
            },
          },
          {
            parts: [
              { text: 'Das ' },
              { text: 'Wichtigste', tone: 'b' },
              { text: ' ist, dass du gesund bleibst.' },
            ],
            gloss: {
              en: 'The most important thing is that you stay healthy.',
              ne: 'सबैभन्दा महत्त्वपूर्ण कुरा तिमी स्वस्थ रहनु हो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Na, gibt es bei dir ' },
              { text: 'etwas Neues', tone: 'b' },
              { text: '?' },
            ],
            gloss: { en: "So, is there anything new with you?", ne: 'अनि, तिम्रोतिर केही नयाँ कुरा छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, ich habe endlich die Zusage fürs Praktikum! ' },
              { text: 'Das Beste', tone: 'b' },
              { text: ' ist: Das Büro liegt direkt am Rhein.' },
            ],
            gloss: { en: 'Yes, I finally got the internship offer! The best part is: the office is right on the Rhine.', ne: 'अँ, बल्ल इन्टर्नसिपको कन्फर्मेसन आयो! सबैभन्दा राम्रो कुरा के भने अफिस राइन नदीकै छेउमा छ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Moderne Partizip-Nomen: die Studierenden & Angestellten',
          en: 'Modern gender-neutral nouns from Partizip I & II',
          ne: 'पार्टिसिपलबाट बनेका आधुनिक नामहरू (die Studierenden, die Angestellten)',
        },
        explain: {
          en: 'Modern German loves participle nouns like die Studierenden (students), die Mitarbeitenden (staff), die Angestellten (employees), and die Reisenden (travelers) because their plural naturally includes everyone — and they use exact adjective endings!',
          ne: 'आधुनिक जर्मनमा die Studierenden, die Mitarbeitenden, die Angestellten र die Reisenden जस्ता पार्टिसिपल नाउन धेरै चल्छन् किनकि यिनको प्लुरलले महिला-पुरुष सबैलाई समेट्छ — र यिनमा पनि सामान्य एड्जेक्टिभ अन्त्य नै लाग्छ!',
        },
        heroes: [
          {
            parts: [
              { text: 'Alle ' },
              {
                text: 'Studierenden',
                tone: 'a',
                arrow: { en: 'alle -> -en', ne: 'alle पछि -en' },
                pos: 'top',
                align: 'right',
              },
              { text: ' bekommen ein Semesterticket, und viele ' },
              {
                text: 'Reisende',
                tone: 'a',
                arrow: { en: 'viele -> -e!', ne: 'viele पछि -e!' },
                align: 'left',
              },
              { text: ' nutzen den Expressbus.' },
            ],
            gloss: {
              en: 'All students get a semester ticket, and many travelers use the express bus.',
              ne: 'सबै विद्यार्थीले सेमेस्टर टिकट पाउँछन्, अनि धेरै यात्रुहरूले एक्सप्रेस बस चलाउँछन्।',
            },
          },
          {
            parts: [
              { text: 'Ein ' },
              {
                text: 'Angestellter',
                tone: 'a',
                arrow: { en: 'ein (m) -> -er', ne: 'ein (पु.) -> -er' },
                align: 'right',
              },
              { text: ' der Bank hat der Kundin sofort geholfen.' },
            ],
            gloss: {
              en: 'A bank employee helped the customer right away.',
              ne: 'बैंकका एक कर्मचारीले ग्राहकलाई तुरुन्तै मद्दत गरे।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Common B1/B2 participle nouns (gender-neutral in plural!)',
            ne: 'धेरै चल्ने पार्टिसिपल नाउनहरू',
          },
          headers: [
            { label: { en: 'From verb', ne: 'मूल भर्ब' } },
            { label: { en: 'With der / die (Sg.)', ne: 'सिंगुलर (der / die)' }, tone: 'a' },
            { label: { en: 'Plural (die / viele)', ne: 'प्लुरल (die / viele)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'studieren' }, { text: 'der / die Studierende', tone: 'a' }, { text: 'die Studierenden / viele Studierende', tone: 'a' }],
            [{ text: 'mitarbeiten' }, { text: 'der / die Mitarbeitende', tone: 'a' }, { text: 'die Mitarbeitenden / viele Mitarbeitende', tone: 'a' }],
            [{ text: 'anstellen' }, { text: 'der / die Angestellte', tone: 'a' }, { text: 'die Angestellten / viele Angestellte', tone: 'a' }],
            [{ text: 'reisen' }, { text: 'der / die Reisende', tone: 'a' }, { text: 'die Reisenden / viele Reisende', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Spot this everyday detail on German university signs: "Info für Studierende" (no article -> -e) vs. "Info für alle Studierenden" (after alle -> -en). Both follow Chapter 57 & 59!',
          ne: 'जर्मन युनिभर्सिटीका बोर्डहरूमा ध्यान दिनुहोस्: आर्टिकल नहुँदा "für Studierende" (-e) र alle/die हुँदा "für die Studierenden" (-en) लेखिन्छ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die ' },
              { text: 'Mitarbeitenden', tone: 'a' },
              { text: ' treffen sich montags um neun Uhr.' },
            ],
            gloss: {
              en: 'The staff members meet on Mondays at nine o’clock.',
              ne: 'कर्मचारीहरू हरेक सोमबार बिहान नौ बजे भेट्छन्।',
            },
          },
          {
            parts: [
              { text: 'In der Stadt gibt es ein Beratungszentrum für ' },
              { text: 'Geflüchtete', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'In the city there is an advice center for refugees.',
              ne: 'सहरमा शरणार्थीहरूका लागि एउटा परामर्श केन्द्र छ।',
            },
          },
          {
            parts: [
              { text: 'Eine ' },
              { text: 'Studierende', tone: 'a' },
              { text: ' aus unserer Gruppe hält morgen das Referat.' },
            ],
            gloss: {
              en: 'A student from our group is giving the presentation tomorrow.',
              ne: 'हाम्रो समूहकी एक विद्यार्थीले भोलि प्रेजेन्टेसन दिँदै छिन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Ist der Workshop heute für alle ' },
              { text: 'Studierenden', tone: 'a' },
              { text: ' kostenlos?' },
            ],
            gloss: { en: 'Is the workshop today free for all students?', ne: 'आजको वर्कसप सबै विद्यार्थीका लागि फ्री हो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja! Und auch für ' },
              { text: 'Angestellte', tone: 'a' },
              { text: ' der Universität.' },
            ],
            gloss: { en: 'Yes! And also for university employees.', ne: 'अँ! अनि युनिभर्सिटीका कर्मचारीहरूका लागि पनि।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Capitalize describing words used for people and decline them like normal adjectives based on the article (der Bekannte, ein Bekannter, mit vielen Bekannten).',
        'Capitalize neutral ideas with -es after etwas/nichts/viel/wenig, and with -e after alles/das (etwas Neues, nichts Besonderes, alles Gute!).',
        'Modern participle nouns like die Studierenden, die Mitarbeitenden, and die Angestellten follow the exact same -e/-en adjective rule (viele Studierende vs. alle Studierenden).',
      ],
      ne: [
        'मान्छे जनाउने एड्जेक्टिभ ठूलो अक्षरमा लेखिन्छ र आर्टिकलअनुसार सामान्य एड्जेक्टिभकै अन्त्य लाग्छ (der Bekannte, ein Bekannter, mit vielen Bekannten)।',
        'etwas/nichts/viel/wenig पछि क्यापिटल + -es र alles/das पछि क्यापिटल + -e लाग्छ (etwas Neues, nichts Besonderes, alles Gute!)।',
        'die Studierenden, die Mitarbeitenden र die Angestellten जस्ता पार्टिसिपल नाउनमा पनि यही -e/-en नियम लाग्छ (viele Studierende vs. alle Studierenden)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose the right capitalized adjective/participle', ne: 'सही क्यापिटल एड्जेक्टिभ वा पार्टिसिपल छान्नुहोस्' },
        instruction: { en: 'Check the article or trigger word right before the gap.', ne: 'खाली ठाउँभन्दा अगाडिको शब्द हेरेर मिल्ने रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich wünsche dir alles',
          options: ['Gute', 'Gutes', 'Guten'],
          circled: 'Gute',
          after: 'zum Geburtstag!',
        },
        slashItems: [
          { id: '060-s1', before: 'Hast du heute etwas', options: ['Neue', 'Neues', 'Neuen'], correct: 'Neues', after: 'gehört?' },
          { id: '060-s2', before: 'Tobias ist ein', options: ['Bekannte', 'Bekannter', 'Bekannten'], correct: 'Bekannter', after: 'aus meinem Deutschkurs.' },
          { id: '060-s3', before: 'Der Rabatt gilt für alle', options: ['Studierende', 'Studierenden'], correct: 'Studierenden', after: '.' },
          { id: '060-s4', before: 'Am Bahnhof warten viele', options: ['Reisende', 'Reisenden'], correct: 'Reisende', after: 'auf den ICE.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Turn describing words into people nouns', ne: 'एड्जेक्टिभलाई मान्छे जनाउने नाउन बनाउनुहोस्' },
        instruction: { en: 'Capitalize the cue word and add the right adjective ending.', ne: 'दिएको शब्दलाई क्यापिटल लेखेर मिल्ने अन्त्य थप्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Auf der Feier sprach ich mit einem',
          cue: 'bekannt (m)',
          answer: 'Bekannten',
          after: '.',
        },
        transformItems: [
          {
            id: '060-t1',
            before: 'Hier arbeitet ein',
            cue: 'angestellt (m, Nom)',
            accepted: ['Angestellter'],
            displayAnswer: 'Angestellter',
            after: 'aus Nepal.',
          },
          {
            id: '060-t2',
            before: 'Am Tisch sitzen zwei',
            cue: 'deutsch (Pl.)',
            accepted: ['Deutsche'],
            displayAnswer: 'Deutsche',
            after: 'und eine Studentin aus Wien.',
          },
          {
            id: '060-t3',
            before: 'Der Verein organisiert Ausflüge für die',
            cue: 'jugendlich (Pl.)',
            accepted: ['Jugendlichen'],
            displayAnswer: 'Jugendlichen',
            after: '.',
          },
          {
            id: '060-t4',
            before: 'Wir haben uns mit vielen',
            cue: 'mitarbeitend (Dativ Pl.)',
            accepted: ['Mitarbeitenden'],
            displayAnswer: 'Mitarbeitenden',
            after: 'unterhalten.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Capitalize neutral ideas: -es vs. -e', ne: 'कुरा जनाउने क्यापिटल शब्द बनाउनुहोस् (-es कि -e)' },
        instruction: { en: 'Watch whether etwas/nichts/viel (-es) or alles/das (-e) stands in front.', ne: 'अगाडि etwas/nichts/viel (-es) छ कि alles/das (-e) छ ध्यान दिएर लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Es gibt leider nichts',
          cue: 'neu',
          answer: 'Neues',
          after: '.',
        },
        transformItems: [
          {
            id: '060-t5',
            before: 'Lakshmi möchte heute etwas',
            cue: 'schön',
            accepted: ['Schönes', 'Schoenes'],
            displayAnswer: 'Schönes',
            after: 'unternehmen.',
          },
          {
            id: '060-t6',
            before: 'Im Urlaub habe ich viel',
            cue: 'interessant',
            accepted: ['Interessantes'],
            displayAnswer: 'Interessantes',
            after: 'gesehen.',
          },
          {
            id: '060-t7',
            before: 'Zum Abschied wünschen wir euch alles',
            cue: 'lieb',
            accepted: ['Liebe'],
            displayAnswer: 'Liebe',
            after: '!',
          },
          {
            id: '060-t8',
            before: 'Für mich ist das',
            cue: 'wichtig (Superlativ: wichtigst-)',
            accepted: ['Wichtigste'],
            displayAnswer: 'Wichtigste',
            after: ', dass wir zusammenhalten.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '060-own',
      cue: {
        en: 'Write one German sentence using a capitalized describing word (e.g. etwas Neues, alles Gute, ein Bekannter, or die Studierenden).',
        ne: 'क्यापिटल एड्जेक्टिभ वा पार्टिसिपल (जस्तै etwas Neues, alles Gute, ein Bekannter वा die Studierenden) प्रयोग गरी एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich habe heute auf der Party viele Bekannte getroffen und etwas Neues erfahren.',
      placeholder: {
        en: 'e.g. Ich wünsche dir alles Gute ... / Gibt es etwas Neues ...',
        ne: 'जस्तै: Ich wünsche dir alles Gute ... / Gibt es etwas Neues ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:etwas|nichts|alles|viel|wenig|das)\\s+(?:Gute|Gutes|Neues|Neue|Beste|Schönes|Schöne|Schönste|Tolles|Leckeres|Spannendes|Schlechtes|Besonderes|Wichtigste|Wichtige|Wichtiges|Liebe|Interessantes|Schlimmes|Lustiges|Kaltes|Warmes|Süßes|Suesses|Anderes|Positives|Negatives|Großes|Grosses|Kleines|Richtiges|Falsches)\\b|\\b(?:der|die|das|den|dem|ein|eine|einen|einem|einer|meine|meinen|meinem|unsere|unseren|viele|vielen|alle|allen|zwei|drei|mit|für)\\s+(?:Bekannte|Bekannter|Bekannten|Studierende|Studierender|Studierenden|Angestellte|Angestellter|Angestellten|Mitarbeitende|Mitarbeitender|Mitarbeitenden|Reisende|Reisender|Reisenden|Jugendliche|Jugendlicher|Jugendlichen|Deutsche|Deutscher|Deutschen|Fremde|Fremder|Fremden|Verwandte|Verwandter|Verwandten|Erwachsene|Erwachsener|Erwachsenen|Geflüchtete|Geflüchteten|Kranke|Kranker|Kranken|Arbeitslose|Arbeitsloser|Arbeitslosen|Verletzte|Verletzter|Verletzten|Beamte|Beamter|Beamten|Vorgesetzte|Vorgesetzter|Vorgesetzten)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Include a capitalized adjective/participle noun like "etwas Neues", "alles Gute", "ein Bekannter", or "die Studierenden".',
          ne: '"etwas Neues", "alles Gute", "ein Bekannter" वा "die Studierenden" जस्तो क्यापिटल शब्द प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Great nominalized adjective! Notice how crisp and natural it reads.',
          ne: 'एकदम राम्रो! क्यापिटल एड्जेक्टिभ नाउन ठ्याक्कै मिलाउनुभयो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 061 — Relativsätze I: Nominativ & Akkusativ
  // =========================================================================
  {
    id: '061',
    number: 61,
    sectionId: 6,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Relativsätze I: Nominativ & Akkusativ',
    enTitle: 'Who/which clauses (Nominativ & Akkusativ) — verb at the end!',
    neTitle: 'जुन / जसले जोड्ने वाक्य (Nominativ र Akkusativ)',
    enSubtitle: 'Describe a person or thing with der/die/das/den right after a comma, sending the verb to the end.',
    neSubtitle: 'नाउनपछि कमा राखेर der/die/das/den बाट विवरण थप्नुहोस्, र भर्ब अन्त्यमा पठाउनुहोस्।',
    patternPreview: 'Das ist der Kollege, der aus Nepal kommt. · Das ist das Buch, das ich gerade lese.',
    sourceRef: 'A-Grammatik §3.6, §8.6, B-Grammatik §8.7',
    thumbScene: 'group-intro-three',
    searchTerms: '061 61 b1 relativsätze i: nominativ & akkusativ who/which clauses (nominativ & akkusativ) — verb at the end! जुन / जसले जोड्ने वाक्य (nominativ र akkusativ) describe a person or thing with der/die/das/den right after a comma, sending the verb to the end. नाउनपछि कमा राखेर der/die/das/den बाट विवरण थप्नुहोस्, र भर्ब अन्त्यमा पठाउनुहोस्। das ist der kollege, der aus nepal kommt. · das ist das buch, das ich gerade lese. a-grammatik §3.6, §8.6, b-grammatik §8.7',
    colorKey: {
      aLabel: {
        en: 'Gender & number from the noun before',
        ne: 'जेन्डर र सङ्ख्या -> अगाडिको नाउनबाट',
      },
      bLabel: {
        en: 'Case from the verb inside (verb at end!)',
        ne: 'केस -> भित्रको भर्बबाट (भर्ब अन्त्यमा!)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Relativsatz im Nominativ: der / die / das / die',
          en: 'Describe who/which does the action — wrap in commas, verb at the end!',
          ne: 'Nominativ Relativsatz: कमाभित्र राख्नुहोस् र भर्ब सिधै अन्त्यमा पठाउनुहोस्!',
        },
        explain: {
          en: 'Put a comma right after the noun, open with der/die/das/die matching that noun, and send the clause’s conjugated verb straight to the end.',
          ne: 'नाउनपछि कमा राखेर त्यसैको जेन्डर र सङ्ख्याअनुसार der/die/das/die बाट विवरण सुरु गर्नुहोस्, र भित्रको मुख्य भर्ब सिधै अन्त्यमा पठाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das ist ' },
              {
                text: 'der Kollege',
                tone: 'a',
                arrow: { en: 'der (masc sg)', ne: 'der (पु. सिंगुलर)' },
                pos: 'top',
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'der',
                tone: 'b',
              },
              { text: ' aus Nepal ' },
              {
                text: 'kommt',
                tone: 'b',
                arrow: { en: 'verb at end!', ne: 'भर्ब अन्त्यमा!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'That is the colleague who comes from Nepal.',
              ne: 'उनी नेपालबाट आउनुभएका सहकर्मी हुन्।',
            },
          },
          {
            parts: [
              {
                text: 'Die Wohnung',
                tone: 'a',
                arrow: { en: 'die (fem sg)', ne: 'die (स्त्री. सिंगुलर)' },
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'die',
                tone: 'b',
              },
              { text: ' einen großen Balkon ' },
              {
                text: 'hat',
                tone: 'b',
                arrow: { en: 'commas both sides', ne: 'दुवैतिर कमा' },
                pos: 'top',
                align: 'left',
              },
              { text: ', gefällt uns am besten.' },
            ],
            gloss: {
              en: 'The apartment that has a big balcony is our favorite.',
              ne: 'ठूलो बाल्कोनी भएको फ्ल्याट हामीलाई सबैभन्दा मन पर्‍यो।',
            },
          },
        ],
        scene: 'group-intro-three',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Nominativ relative pronouns (same as der / die / das / die)',
            ne: 'Nominativ Relativpronomen (der / die / das / die जस्तै)',
          },
          headers: [
            { label: { en: 'Noun before comma', ne: 'कमाअघिको नाउन' }, tone: 'a' },
            { label: { en: 'Pronoun (Nom)', ne: 'जोड्ने शब्द (Nom)' }, tone: 'b' },
            { label: { en: 'Rest + Verb at end', ne: 'बाँकी + भर्ब अन्त्यमा' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'der Freund', tone: 'a' }, { text: ', der', tone: 'b' }, { text: 'in Berlin studiert.', tone: 'b' }],
            [{ text: 'die Kollegin', tone: 'a' }, { text: ', die', tone: 'b' }, { text: 'sehr gut kocht.', tone: 'b' }],
            [{ text: 'das Café', tone: 'a' }, { text: ', das', tone: 'b' }, { text: 'bis 22 Uhr geöffnet ist.', tone: 'b' }],
            [{ text: 'die Leute (Pl.)', tone: 'a' }, { text: ', die', tone: 'b' }, { text: 'nebenan wohnen.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali puts the description BEFORE the noun ("नेपालबाट आएका सहकर्मी"), while German puts it right AFTER the noun between commas — and just like Nepali, the verb sits neatly at the end!',
          ne: 'नेपालीमा विवरण नाउनअगाडि आउँछ ("नेपालबाट आएका सहकर्मी"), तर जर्मनमा नाउनपछाडि कमाभित्र आउँछ — अनि नेपालीजस्तै भर्ब सिधै अन्त्यमा बस्छ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ich suche ' },
              { text: 'einen Kurs', tone: 'a' },
              { text: ', ' },
              { text: 'der', tone: 'b' },
              { text: ' abends ' },
              { text: 'stattfindet', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'I am looking for a course that takes place in the evening.',
              ne: 'म बेलुका चल्ने एउटा कोर्स खोज्दै छु।',
            },
          },
          {
            parts: [
              { text: 'Kennst du ' },
              { text: 'das Restaurant', tone: 'a' },
              { text: ', ' },
              { text: 'das', tone: 'b' },
              { text: ' letzte Woche neu ' },
              { text: 'eröffnet hat', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Do you know the restaurant that newly opened last week?',
              ne: 'तिमीले गत हप्ता नयाँ खुलेको रेस्टुरेन्ट चिन्छौ?',
            },
          },
          {
            parts: [
              { text: 'Das sind ' },
              { text: 'die Nachbarn', tone: 'a' },
              { text: ', ' },
              { text: 'die', tone: 'b' },
              { text: ' uns gestern ' },
              { text: 'geholfen haben', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Those are the neighbors who helped us yesterday.',
              ne: 'उनीहरू हिजो हामीलाई सहयोग गर्ने छिमेकीहरू हुन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wer ist denn Frau Weber?' },
            ],
            gloss: { en: 'Who is Ms. Weber?', ne: 'श्रीमती वेबर को हुन् नि?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Das ist ' },
              { text: 'die neue Kollegin', tone: 'a' },
              { text: ', ' },
              { text: 'die', tone: 'b' },
              { text: ' unser Projekt ' },
              { text: 'leitet', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: 'She is the new colleague who leads our project.', ne: 'उनी हाम्रो प्रोजेक्टको नेतृत्व गर्ने नयाँ सहकर्मी हुन्।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Relativsatz im Akkusativ: den / die / das / die',
          en: 'When someone else is the subject inside: watch masculine der -> den!',
          ne: 'Akkusativ Relativsatz: भित्र अर्कै सब्जेक्ट छ भने der -> den हुन्छ!',
        },
        explain: {
          en: 'When the noun is the direct object inside the relative clause, feminine (die), neuter (das), and plural (die) look unchanged — only masculine flips to den — and German NEVER drops the pronoun!',
          ne: 'यदि त्यो नाउन भित्रको वाक्यमा कर्म (Akkusativ) हो भने die, das र प्लुरल die उस्तै रहन्छन्, तर masculine चाहिँ den बन्छ — अनि जर्मनमा अङ्ग्रेजीजस्तै त्यो शब्द कहिल्यै छोड्न मिल्दैन!',
        },
        heroes: [
          {
            parts: [
              { text: 'Das ist ' },
              {
                text: 'der Film',
                tone: 'a',
                arrow: { en: 'der (masc sg)', ne: 'der (पु. सिंगुलर)' },
                pos: 'top',
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'den',
                tone: 'b',
                arrow: { en: 'Akk object -> den!', ne: 'Akk कर्म -> den!' },
                align: 'left',
              },
              { text: ' ich dir empfohlen ' },
              {
                text: 'habe',
                tone: 'b',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'That is the movie (that) I recommended to you.',
              ne: 'यो त्यही फिल्म हो जुन मैले तिमीलाई हेर्न सुझाएकी थिएँ।',
            },
          },
          {
            parts: [
              { text: 'Hier ist ' },
              {
                text: 'das Buch',
                tone: 'a',
              },
              { text: ', ' },
              {
                text: 'das',
                tone: 'b',
                arrow: { en: 'never drop "das"!', ne: '"das" कहिल्यै नछोड्ने!' },
                align: 'right',
              },
              { text: ' ich gerade ' },
              {
                text: 'lese',
                tone: 'b',
                arrow: { en: 'verb at end!', ne: 'भर्ब अन्त्यमा!' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Here is the book (that) I am reading right now.',
              ne: 'मैले अहिले पढिरहेको किताब यही हो।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Akkusativ relative pronouns — spot the masculine "den" switch!',
            ne: 'Akkusativ Relativpronomen — masculine मा "den" बन्छ!',
          },
          headers: [
            { label: { en: 'Noun before', ne: 'अगाडिको नाउन' }, tone: 'a' },
            { label: { en: 'Pronoun (Akk)', ne: 'जोड्ने शब्द (Akk)' }, tone: 'b' },
            { label: { en: 'Subject + Rest + Verb', ne: 'सब्जेक्ट + बाँकी + भर्ब' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'der Mantel (m)', tone: 'a' }, { text: ', den', tone: 'b' }, { text: 'Lakshmi gekauft hat.', tone: 'b' }],
            [{ text: 'die E-Mail (f)', tone: 'a' }, { text: ', die', tone: 'b' }, { text: 'du gestern geschickt hast.', tone: 'b' }],
            [{ text: 'das Foto (n)', tone: 'a' }, { text: ', das', tone: 'b' }, { text: 'wir in Pokhara gemacht haben.', tone: 'b' }],
            [{ text: 'die Kekse (Pl.)', tone: 'a' }, { text: ', die', tone: 'b' }, { text: 'Tobias gebacken hat.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'English loves dropping "that/which" ("the book I read"), but German ALWAYS requires the comma and relative pronoun! Say "das Buch, das ich lese", never "das Buch ich lese."',
          ne: 'अङ्ग्रेजीमा "the book I read" भनेर that छोड्न मिल्छ, तर जर्मनमा कमा र Relativpronomen अनिवार्य हुन्छ! "das Buch, das ich lese" भन्नुहोस्, "das Buch ich lese" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Der ' },
              { text: 'Kuchen', tone: 'a' },
              { text: ', ' },
              { text: 'den', tone: 'b' },
              { text: ' Hannah ' },
              { text: 'mitgebracht hat', tone: 'b' },
              { text: ', schmeckt himmlisch!' },
            ],
            gloss: {
              en: 'The cake Hannah brought tastes heavenly!',
              ne: 'हानाले ल्याएको केक गज्जब मिठो छ!',
            },
          },
          {
            parts: [
              { text: 'Wo ist ' },
              { text: 'die Datei', tone: 'a' },
              { text: ', ' },
              { text: 'die', tone: 'b' },
              { text: ' wir heute ' },
              { text: 'brauchen', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Where is the file we need today?',
              ne: 'हामीलाई आज चाहिने फाइल कहाँ छ?',
            },
          },
          {
            parts: [
              { text: 'Ich mag ' },
              { text: 'die Lieder', tone: 'a' },
              { text: ', ' },
              { text: 'die', tone: 'b' },
              { text: ' du in deine Playlist ' },
              { text: 'gepackt hast', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'I like the songs you put into your playlist.',
              ne: 'तिमीले आफ्नो प्लेलिस्टमा राखेका गीतहरू मलाई मन पर्छन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wie findest du ' },
              { text: 'den Schreibtisch', tone: 'a' },
              { text: ', ' },
              { text: 'den', tone: 'b' },
              { text: ' ich gebraucht ' },
              { text: 'gekauft habe', tone: 'b' },
              { text: '?' },
            ],
            gloss: { en: 'What do you think of the desk I bought secondhand?', ne: 'मैले सेकेन्डह्यान्ड किनेको स्टडी टेबल कस्तो लाग्यो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Richtig schick! Und ' },
              { text: 'die Lampe', tone: 'a' },
              { text: ', ' },
              { text: 'die', tone: 'b' },
              { text: ' darauf ' },
              { text: 'steht', tone: 'b' },
              { text: ', passt perfekt dazu.' },
            ],
            gloss: { en: 'Really stylish! And the lamp standing on it matches perfectly.', ne: 'एकदम आकर्षक! अनि त्यसमाथि राखेको बत्ती पनि ठ्याक्कै सुहाएको छ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Der 2-Schritte-Check: der Mann, der ... vs. der Mann, den ...',
          en: 'The 2-step formula: Gender from outside, Case from inside!',
          ne: 'दुई चरणको फर्मुला: जेन्डर बाहिरबाट, केस भित्रबाट!',
        },
        explain: {
          en: 'Never copy the case of the main sentence! Step 1: grab gender and singular/plural from the noun before the comma; Step 2: check if it is the subject (Nom) or object (Akk) inside the relative clause.',
          ne: 'अगाडिको वाक्यको केस नहेर्नुहोस्! चरण १: कमाअघिको नाउनबाट जेन्डर र सङ्ख्या लिनुहोस्; चरण २: भित्रको वाक्यमा त्यो कर्ता (Nom) हो कि कर्म (Akk) हो हेरेर der वा den छान्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich kenne ' },
              {
                text: 'den Mann',
                tone: 'a',
                arrow: { en: 'Akk outside — ignore!', ne: 'बाहिरको केस नहेर्ने!' },
                pos: 'top',
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'der',
                tone: 'b',
                arrow: { en: 'Nom inside -> der!', ne: 'भित्र कर्ता -> der!' },
                align: 'left',
              },
              { text: ' dort vorne ' },
              { text: 'spricht', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'I know the man who is speaking up front.',
              ne: 'अगाडि बोलिरहनुभएका ती मान्छेलाई म चिन्छु।',
            },
          },
          {
            parts: [
              { text: 'Dort steht ' },
              {
                text: 'der Mann',
                tone: 'a',
                arrow: { en: 'Nom outside — ignore!', ne: 'बाहिरको केस नहेर्ने!' },
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'den',
                tone: 'b',
                arrow: { en: 'Akk inside -> den!', ne: 'भित्र कर्म -> den!' },
                pos: 'top',
                align: 'left',
              },
              { text: ' ich seit Jahren ' },
              { text: 'kenne', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Over there stands the man whom I have known for years.',
              ne: 'मैले वर्षौँदेखि चिनेको मान्छे उता उभिनुभएको छ।',
            },
          },
        ],
        scene: 'opinion-table-chat',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Outside case and inside case are completely independent!',
            ne: 'बाहिरको केस र भित्रको केस अलगअलग हुन्छन्!',
          },
          headers: [
            { label: { en: 'Main sentence', ne: 'मुख्य वाक्य' }, tone: 'a' },
            { label: { en: 'Inside check', ne: 'भित्रको जाँच' }, tone: 'b' },
            { label: { en: 'Relative clause', ne: 'Relativsatz भाग' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Ich suche den Schlüssel (Akk)', tone: 'a' }, { text: 'Der Schlüssel liegt hier (Nom)', tone: 'b' }, { text: ', der gestern hier lag.', tone: 'b' }],
            [{ text: 'Hier liegt der Schlüssel (Nom)', tone: 'a' }, { text: 'Ich suche den Schlüssel (Akk)', tone: 'b' }, { text: ', den ich gesucht habe.', tone: 'b' }],
            [{ text: 'Mit dem Zug (Dat)', tone: 'a' }, { text: 'Der Zug fährt direkt (Nom)', tone: 'b' }, { text: ', der direkt fährt, ...', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Quick test for masculine nouns: look inside the relative clause — is there ALREADY a subject (ich, du, wir, Lena...)? If YES, use "den"! If NO, use "der"!',
          ne: 'सजिलो सर्टकट: masculine नाउनपछिको भागमा पहिले नै अर्को सब्जेक्ट (ich, du, wir, Lena...) छ? छ भने "den", छैन भने "der" लगाउनुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi trifft heute ' },
              { text: 'einen Freund', tone: 'a' },
              { text: ', ' },
              { text: 'der', tone: 'b' },
              { text: ' gerade aus München ' },
              { text: 'zurückgekommen ist', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi is meeting a friend today who just came back from Munich.',
              ne: 'लक्ष्मी आज म्युनिखबाट भर्खर फर्किएका एक साथीलाई भेट्दै छिन्।',
            },
          },
          {
            parts: [
              { text: 'Der ' },
              { text: 'Koffer', tone: 'a' },
              { text: ', ' },
              { text: 'den', tone: 'b' },
              { text: ' Jonas ' },
              { text: 'trägt', tone: 'b' },
              { text: ', wiegt zwanzig Kilo.' },
            ],
            gloss: {
              en: 'The suitcase Jonas is carrying weighs twenty kilos.',
              ne: 'जोनसले बोकेको सुटकेस बीस किलोको छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Hast du ' },
              { text: 'den Laptop', tone: 'a' },
              { text: ' gefunden, ' },
              { text: 'der', tone: 'b' },
              { text: ' gestern im Seminarraum ' },
              { text: 'lag', tone: 'b' },
              { text: '?' },
            ],
            gloss: { en: 'Did you find the laptop that was lying in the seminar room yesterday?', ne: 'हिजो सेमिनार रुममा छुटेको ल्यापटप भेटियो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, das war ' },
              { text: 'der Laptop', tone: 'a' },
              { text: ', ' },
              { text: 'den', tone: 'b' },
              { text: ' Ben ' },
              { text: 'vergessen hatte', tone: 'b' },
              { text: '!' },
            ],
            gloss: { en: 'Yes, that was the laptop Ben had forgotten!', ne: 'अँ, त्यो बेनले बिर्सेको ल्यापटप रहेछ!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Wrap every relative clause in commas and send its conjugated verb straight to the end (Das ist der Kollege, der aus Nepal kommt).',
        'Steal gender & number from the noun before the comma, then pick Nominativ or Akkusativ from its role inside the clause (Der Film, den ich gesehen habe, war toll).',
        'Never drop the relative pronoun in German the way English does (das Buch, das ich lese).',
      ],
      ne: [
        'हरेक Relativsatz कमाभित्र राख्नुहोस् र भित्रको मुख्य भर्ब सिधै अन्त्यमा पठाउनुहोस् (Das ist der Kollege, der aus Nepal kommt)।',
        'जेन्डर र सङ्ख्या कमाअघिको नाउनबाट लिनुहोस्, अनि Nominativ वा Akkusativ केस भित्रको वाक्यको कामअनुसार छान्नुहोस् (Der Film, den ich gesehen habe, war toll)।',
        'जर्मनमा अङ्ग्रेजीजस्तै Relativpronomen कहिल्यै छोड्न मिल्दैन (das Buch, das ich lese)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right relative pronoun (Nom / Akk)', ne: 'सही Relativpronomen छान्नुहोस् (Nom / Akk)' },
        instruction: { en: 'Check the noun’s gender outside and whether there is already another subject inside.', ne: 'बाहिरको नाउनको जेन्डर र भित्र अर्कै सब्जेक्ट छ कि छैन हेरेर छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Das ist der Kollege,',
          options: ['der', 'den', 'die'],
          circled: 'der',
          after: 'mir immer hilft.',
        },
        slashItems: [
          { id: '061-s1', before: 'Das ist der Mantel,', options: ['der', 'den', 'das'], correct: 'den', after: 'ich gestern gekauft habe.' },
          { id: '061-s2', before: 'Ich suche die Tasche,', options: ['der', 'die', 'das'], correct: 'die', after: 'hier auf dem Stuhl lag.' },
          { id: '061-s3', before: 'Kennst du das Café,', options: ['der', 'die', 'das'], correct: 'das', after: 'Tobias empfohlen hat?' },
          { id: '061-s4', before: 'Ich rufe den Arzt an,', options: ['der', 'den', 'die'], correct: 'der', after: 'auch samstags arbeitet.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Build the relative clause (verb at the end!)', ne: 'Relativsatz बनाउनुहोस् (भर्ब अन्त्यमा!)' },
        instruction: { en: 'Start with the right relative pronoun and kick the verb to the end.', ne: 'सही Relativpronomen बाट सुरु गरेर भर्ब अन्त्यमा राख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Das ist das Buch,',
          cue: 'ich / lese / es gerade',
          answer: 'das ich gerade lese',
          after: '.',
        },
        transformItems: [
          {
            id: '061-t1',
            before: 'Hier wohnt der Freund,',
            cue: 'er / kommt / aus Pokhara',
            accepted: ['der aus Pokhara kommt'],
            displayAnswer: 'der aus Pokhara kommt',
            after: '.',
          },
          {
            id: '061-t2',
            before: 'Wie heißt der Film,',
            cue: 'wir / haben / ihn gestern gesehen',
            accepted: ['den wir gestern gesehen haben'],
            displayAnswer: 'den wir gestern gesehen haben',
            after: '?',
          },
          {
            id: '061-t3',
            before: 'Das sind die Leute,',
            cue: 'sie / wohnen / über uns',
            accepted: ['die über uns wohnen'],
            displayAnswer: 'die über uns wohnen',
            after: '.',
          },
          {
            id: '061-t4',
            before: 'Ich mag die Musik,',
            cue: 'du / hörst / sie oft',
            accepted: ['die du oft hörst', 'die du oft hoerst'],
            displayAnswer: 'die du oft hörst',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Insert the embedded relative clause cleanly', ne: 'वाक्यको बीचमा Relativsatz जोड्नुहोस्' },
        instruction: { en: 'Complete the clause between commas with the right pronoun and verb-end order.', ne: 'दुई कमाको बीचमा सही Relativpronomen र अन्त्यमा भर्ब राखेर वाक्य पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Der Kaffee,',
          cue: 'ich / trinke / ihn gern',
          answer: 'den ich gern trinke',
          after: ', kommt aus Äthiopien.',
        },
        transformItems: [
          {
            id: '061-t5',
            before: 'Der Kurs,',
            cue: 'er / beginnt / am Montag',
            accepted: ['der am Montag beginnt'],
            displayAnswer: 'der am Montag beginnt',
            after: ', ist schon fast voll.',
          },
          {
            id: '061-t6',
            before: 'Der Pullover,',
            cue: 'Mia / trägt / ihn heute',
            accepted: ['den Mia heute trägt', 'den Mia heute traegt'],
            displayAnswer: 'den Mia heute trägt',
            after: ', steht ihr super.',
          },
          {
            id: '061-t7',
            before: 'Die Nachricht,',
            cue: 'Jonas / hat / sie geschrieben',
            accepted: ['die Jonas geschrieben hat'],
            displayAnswer: 'die Jonas geschrieben hat',
            after: ', hat mich sehr gefreut.',
          },
          {
            id: '061-t8',
            before: 'Das Rezept,',
            cue: 'es / steht / auf Seite zehn',
            accepted: ['das auf Seite zehn steht', 'das auf Seite 10 steht'],
            displayAnswer: 'das auf Seite zehn steht',
            after: ', probieren wir morgen aus.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '061-own',
      cue: {
        en: 'Write one German sentence describing a person or thing with a Nominativ or Akkusativ relative clause (comma + der/die/das/den + verb at the end).',
        ne: 'कमा + der/die/das/den र अन्त्यमा भर्ब राखेर कुनै मान्छे वा वस्तुको वर्णन गर्ने एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Das ist der Freund, den ich in meinem Deutschkurs kennengelernt habe.',
      placeholder: {
        en: 'e.g. Das ist das Buch, das ich ... / Ich kenne eine Person, die ...',
        ne: 'जस्तै: Das ist das Buch, das ich ... / Ich kenne eine Person, die ...',
      },
      checkRule: {
        groups: [
          [',\\s*(?:der|die|das|den)\\b'],
          ['\\b(?:bin|bist|ist|sind|hast|hat|haben|hatte|hatten|war|waren|wird|werden|kann|will|muss|kommt|komme|wohnt|wohne|lebe|lebst|lebt|liest|lese|kenne|kennt|mag|liebe|liebt|suche|suchst|sucht|brauche|braucht|trinke|trinkt|esse|isst|koche|kocht|sehe|sieht|kaufe|kaufst|kauft|finde|findet|besuche|besucht|schreibe|schreibst|schreibt|spiele|spielt|fahre|hilft|helfe|gehe|geht|bleibt|bleibe|beginnt|gebe|gibst|gibt|nehme|nimmst|nimmt|trage|bringe|bringst|bringt|treffe|triffst|trifft|bekomme|bekommt|bekommen|studiere|studierst|studiert|gekauft|gesehen|gelesen|gemacht|kennengelernt|empfohlen|geschrieben|mitgebracht|vergessen|gekocht|getrunken|gegessen|getroffen|gefunden|gefahren|geschenkt|gezeigt|gewohnt|gearbeitet|gelernt|gesprochen|arbeitet|arbeite|lernt|lerne|spricht|spreche|gefällt|steht|liegt|trägt|trägst|macht|machst|mache)\\b|(?:möchte|fährt|lädt|läuft|höre|hörst|hört|gehört)'],
        ],
        minWords: 6,
        hint: {
          en: 'Put a comma after the noun, add der/die/das/den, and place the verb at the end of the clause.',
          ne: 'नाउनपछि कमा राखेर der/die/das/den थप्नुहोस् र भित्रको भर्ब अन्त्यमा राख्नुहोस्।',
        },
        success: {
          en: 'Spot-on relative clause! Comma, pronoun, and verb-at-end all clicked.',
          ne: 'एकदम गज्जब! कमा, Relativpronomen र अन्त्यको भर्ब सबै मिल्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 062 — Relativsätze II: Dativ & mit Präpositionen
  // =========================================================================
  {
    id: '062',
    number: 62,
    sectionId: 6,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Relativsätze II: Dativ & mit Präpositionen',
    enTitle: 'Who/which clauses with Dativ (dem/der/denen) & prepositions',
    neTitle: 'Dativ (dem/der/denen) र प्रिपोजिसन भएका Relativsätze',
    enSubtitle: 'Use dem, der, denen — and place any preposition right in front of the relative pronoun.',
    neSubtitle: 'Dativ मा dem, der, denen चलाउनुहोस्, र प्रिपोजिसन जहिले पनि Relativpronomen भन्दा ठ्याक्कै अघि राख्नुहोस्।',
    patternPreview: 'Die Freunde, denen ich helfe, ... · Die Kollegin, mit der ich arbeite, ...',
    sourceRef: 'B-Grammatik §8.7',
    thumbScene: 'meeting-board',
    searchTerms: '062 62 b1 relativsätze ii: dativ & mit präpositionen who/which clauses with dativ (dem/der/denen) & prepositions dativ (dem/der/denen) र प्रिपोजिसन भएका relativsätze use dem, der, denen — and place any preposition right in front of the relative pronoun. dativ मा dem, der, denen चलाउनुहोस्, र प्रिपोजिसन जहिले पनि relativpronomen भन्दा ठ्याक्कै अघि राख्नुहोस्। die freunde, denen ich helfe, ... · die kollegin, mit der ich arbeite, ... b-grammatik §8.7',
    colorKey: {
      aLabel: {
        en: 'Dativ plural switch (die -> denen!)',
        ne: 'Dativ प्लुरलमा ध्यान (die -> denen!)',
      },
      bLabel: {
        en: 'Preposition right before pronoun (mit der / auf den)',
        ne: 'अगाडि नै प्रिपोजिसन (mit der / auf den)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Relativsatz im Dativ: dem / der / dem / denen!',
          en: 'Dativ relative pronouns — spotlight on plural "denen" (never "den"!)',
          ne: 'Dativ Relativpronomen: खासगरी प्लुरलमा "denen" याद राख्नुहोस्!',
        },
        explain: {
          en: 'When the verb inside the relative clause needs Dativ (helfen, danken, gehören, gefallen, vertrauen), use dem (m/n), der (f), and the brand-new plural form denen.',
          ne: 'भित्रको भर्बले Dativ माग्दा (जस्तै helfen, danken, gehören, gefallen, vertrauen), पुल्लिङ्ग/नपुंसकलिङ्गमा dem, स्त्रीलिङ्गमा der र प्लुरलमा नयाँ रूप denen लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das sind die Freunde, ' },
              {
                text: 'denen',
                tone: 'a',
                arrow: { en: 'Dativ Plural = denen!', ne: 'Dativ प्लुरल = denen!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ich beim Umzug ' },
              {
                text: 'geholfen habe',
                tone: 'b',
                arrow: { en: 'helfen + Dativ', ne: 'helfen सँग Dativ' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Those are the friends whom I helped with moving.',
              ne: 'मैले सामान सार्न सघाएका साथीहरू यिनीहरू हुन्।',
            },
          },
          {
            parts: [
              { text: 'Dort sitzt die Nachbarin, ' },
              {
                text: 'der',
                tone: 'a',
                arrow: { en: 'fem Dativ = der', ne: 'स्त्री. Dativ = der' },
                align: 'right',
              },
              { text: ' die kleine Katze ' },
              {
                text: 'gehört',
                tone: 'b',
                arrow: { en: 'verb at end!', ne: 'भर्ब अन्त्यमा!' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Over there sits the neighbor to whom the little cat belongs.',
              ne: 'सानो बिरालो पाल्ने छिमेकी दिदी उता बस्नुभएको छ।',
            },
          },
        ],
        scene: 'support-comfort',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Dativ relative pronouns — only plural "denen" is brand new!',
            ne: 'Dativ Relativpronomen — प्लुरल "denen" मात्र नयाँ हो!',
          },
          headers: [
            { label: { en: 'Noun before', ne: 'अगाडिको नाउन' } },
            { label: { en: 'Dativ pronoun', ne: 'Dativ जोड्ने शब्द' }, tone: 'a' },
            { label: { en: 'Full example', ne: 'पूरा उदाहरण' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'der Kollege (m)' }, { text: ', dem', tone: 'a' }, { text: 'der Kollege, dem ich danke.', tone: 'b' }],
            [{ text: 'das Kind (n)' }, { text: ', dem', tone: 'a' }, { text: 'das Kind, dem das Spiel gefällt.', tone: 'b' }],
            [{ text: 'die Freundin (f)' }, { text: ', der', tone: 'a' }, { text: 'die Freundin, der ich vertraue.', tone: 'b' }],
            [{ text: 'die Leute (Pl.)' }, { text: ', denen', tone: 'a' }, { text: 'die Leute, denen wir geholfen haben.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Biggest B1 mistake: writing "die Freunde, den ich helfe." Plural Dativ relative pronoun is ALWAYS "denen"! Say "die Freunde, denen ich helfe", never "den ich helfe."',
          ne: 'धेरैजसोले गर्ने गल्ती: प्लुरल Dativ मा "den" लेख्नु! प्लुरल Dativ Relativpronomen सधैँ "denen" हुन्छ — "die Freunde, denen ich helfe" भन्नुहोस्, "den ich helfe" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi besucht die Tante, ' },
              { text: 'der', tone: 'a' },
              { text: ' sie oft ' },
              { text: 'schreibt', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi visits the aunt to whom she often writes.',
              ne: 'लक्ष्मी आफूले प्रायः चिठी वा मेसेज लेख्ने काकीलाई भेट्न जाँदै छिन्।',
            },
          },
          {
            parts: [
              { text: 'Das ist der Lehrer, ' },
              { text: 'dem', tone: 'a' },
              { text: ' wir unsere guten Noten ' },
              { text: 'verdanken', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'That is the teacher to whom we owe our good grades.',
              ne: 'हाम्रो राम्रो नम्बरको श्रेय जाने सर वहाँ नै हुनुहुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Die Kinder, ' },
              { text: 'denen', tone: 'a' },
              { text: ' Jonas eine Geschichte ' },
              { text: 'vorliest', tone: 'b' },
              { text: ', hören gespannt zu.' },
            ],
            gloss: {
              en: 'The children to whom Jonas is reading a story listen eagerly.',
              ne: 'जोनसले कथा सुनाइरहेका बच्चाहरू ध्यान दिएर सुनिरहेका छन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Welche Kollegen meinst du genau?' },
            ],
            gloss: { en: 'Which colleagues do you mean exactly?', ne: 'तिमीले ठ्याक्कै कुन सहकर्मीहरूको कुरा गरेकी?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Die beiden aus dem Marketing, ' },
              { text: 'denen', tone: 'a' },
              { text: ' wir gestern das Büro ' },
              { text: 'gezeigt haben', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: 'The two from marketing to whom we showed the office yesterday.', ne: 'हिजो हामीले अफिस देखाएका मार्केटिङका दुईजना साथी।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Präposition direkt vor dem Relativpronomen!',
          en: 'Park the preposition right after the comma — never dangle it at the end!',
          ne: 'प्रिपोजिसन ठ्याक्कै कमापछि र Relativpronomen भन्दा अघि राख्नुहोस्!',
        },
        explain: {
          en: 'Whenever the verb inside needs a preposition (arbeiten mit, warten auf, sprechen über), place that preposition right after the comma before the relative pronoun and match the pronoun to the preposition’s case.',
          ne: 'भित्रको भर्बलाई प्रिपोजिसन चाहिन्छ भने (जस्तै arbeiten mit, warten auf, sprechen über), त्यो प्रिपोजिसन कमाको ठ्याक्कै पछाडि राख्नुहोस् र त्यसैको केसअनुसार Relativpronomen छान्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das ist die Kollegin, ' },
              {
                text: 'mit der',
                tone: 'b',
                arrow: { en: 'mit + Dativ (fem)', ne: 'mit + Dativ (स्त्री.)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ich an dem Projekt ' },
              {
                text: 'arbeite',
                tone: 'b',
                arrow: { en: 'verb at end!', ne: 'भर्ब अन्त्यमा!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'That is the colleague I am working with on the project.',
              ne: 'म प्रोजेक्टमा सँगै काम गर्ने सहकर्मी वहाँ नै हुनुहुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Da kommt endlich der Bus, ' },
              {
                text: 'auf den',
                tone: 'b',
                arrow: { en: 'warten auf + Akk!', ne: 'warten auf सँग Akk!' },
                align: 'right',
              },
              { text: ' wir seit zwanzig Minuten ' },
              { text: 'warten', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'There finally comes the bus we have been waiting for for twenty minutes.',
              ne: 'हामी बीस मिनेटदेखि कुरिरहेको बस बल्ल आयो।',
            },
          },
        ],
        scene: 'meeting-board',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Preposition sits RIGHT after the comma and picks the case',
            ne: 'प्रिपोजिसन कमाको ठ्याक्कै पछि बस्छ र केस तोक्छ',
          },
          headers: [
            { label: { en: 'Verb + Prep', ne: 'भर्ब + प्रिपोजिसन' } },
            { label: { en: 'Case', ne: 'केस' } },
            { label: { en: 'Relative clause', ne: 'Relativsatz भाग' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'arbeiten mit' }, { text: 'Dativ' }, { text: 'die Kollegin, mit der ich arbeite', tone: 'b' }],
            [{ text: 'sprechen von' }, { text: 'Dativ' }, { text: 'die Freunde, von denen ich erzählt habe', tone: 'b' }],
            [{ text: 'warten auf' }, { text: 'Akkusativ' }, { text: 'der Zug, auf den wir warten', tone: 'b' }],
            [{ text: 'sich interessieren für' }, { text: 'Akkusativ' }, { text: 'das Thema, für das er sich interessiert', tone: 'b' }],
          ],
        },
        memo: {
          en: 'English lets prepositions dangle at the end ("the friend I work with"), but German pulls the preposition right next to the comma! Say "der Freund, mit dem ich arbeite", never "der Freund, den ich arbeite mit."',
          ne: 'अङ्ग्रेजीमा "the friend I work with" भनेर mit पछाडि छोडिन्छ, तर जर्मनमा प्रिपोजिसन तानेर कमाको छेउमै ल्याइन्छ: "der Freund, mit dem ich arbeite" भन्नुहोस्, अन्त्यमा नछोड्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Der Film, ' },
              { text: 'über den', tone: 'b' },
              { text: ' alle ' },
              { text: 'sprechen', tone: 'b' },
              { text: ', läuft jetzt im Kino.' },
            ],
            gloss: {
              en: 'The movie everyone is talking about is showing in theaters now.',
              ne: 'सबैले चर्चा गरिरहेको फिल्म अहिले हलमा लागिरहेको छ।',
            },
          },
          {
            parts: [
              { text: 'Das sind die Leute, ' },
              { text: 'mit denen', tone: 'a' },
              { text: ' ich nach Wien ' },
              { text: 'gefahren bin', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Those are the people with whom I traveled to Vienna.',
              ne: 'म सँगै भियना गएका मान्छेहरू यिनीहरू हुन्।',
            },
          },
          {
            parts: [
              { text: 'Hast du das Geschenk, ' },
              { text: 'über das', tone: 'b' },
              { text: ' sich Lena so ' },
              { text: 'gefreut hat', tone: 'b' },
              { text: ', selbst gemacht?' },
            ],
            gloss: {
              en: 'Did you make the gift that Lena was so happy about yourself?',
              ne: 'लेना यति धेरै खुसी भएको उपहार तिमीले आफैँ बनाएको हो?',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wo ist denn das Praktikum, ' },
              { text: 'für das', tone: 'b' },
              { text: ' du dich ' },
              { text: 'beworben hast', tone: 'b' },
              { text: '?' },
            ],
            gloss: { en: 'Where is the internship you applied for?', ne: 'तिमीले एप्लाई गरेको इन्टर्नसिप कुन ठाउँमा हो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Es ist bei der Firma, ' },
              { text: 'von der', tone: 'b' },
              { text: ' Tobias letzte Woche ' },
              { text: 'erzählt hat', tone: 'b' },
              { text: '!' },
            ],
            gloss: { en: 'It is at the company Tobias told us about last week!', ne: 'गत हप्ता टोबियासले कुरा गरेको त्यही कम्पनीमा हो!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Wechselpräpositionen: in dem / auf dem vs. in das / auf den',
          en: 'Two-way prepositions inside relative clauses: Where (Dativ) vs. Where to (Akkusativ)',
          ne: 'दुईतर्फी प्रिपोजिसन (in, auf, an): ठाउँ (Dativ) कि दिशा (Akkusativ)?',
        },
        explain: {
          en: 'With two-way prepositions (in, auf, an, neben, unter), ask the usual question inside the clause: static location (Wo?) takes Dativ (in dem / in der), while movement into (Wohin?) takes Akkusativ (in das / in die).',
          ne: 'in, auf, an जस्ता दुईतर्फी प्रिपोजिसनमा पुरानै नियम चल्छ: भित्र स्थिर ठाउँ (Wo?) छ भने Dativ (in dem / in der) र त्यता जाने दिशा (Wohin?) छ भने Akkusativ (in das / in die) लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das ist das Café, ' },
              {
                text: 'in dem',
                tone: 'b',
                arrow: { en: 'Wo? -> Dativ', ne: 'कहाँ? -> Dativ' },
                pos: 'top',
                align: 'right',
              },
              { text: ' wir jeden Sonntag ' },
              { text: 'frühstücken', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'That is the café in which we have breakfast every Sunday.',
              ne: 'हामी हरेक आइतबार बिहान खाजा खाने क्याफे यही हो।',
            },
          },
          {
            parts: [
              { text: 'Das ist der Stuhl, ' },
              {
                text: 'auf den',
                tone: 'b',
                arrow: { en: 'Wohin? -> Akk', ne: 'कतातर्फ? -> Akk' },
                align: 'right',
              },
              { text: ' ich meine Jacke ' },
              {
                text: 'gelegt habe',
                tone: 'b',
                arrow: { en: 'legen = motion', ne: 'legen = राख्ने गति' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'That is the chair onto which I put my jacket.',
              ne: 'मैले आफ्नो ज्याकेट राखेको कुर्सी यही हो।',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Location (Wo? = Dativ) vs. Direction (Wohin? = Akkusativ)',
            ne: 'ठाउँ (Wo? = Dativ) र दिशा (Wohin? = Akkusativ)',
          },
          headers: [
            { label: { en: 'Question inside', ne: 'भित्रको प्रश्न' } },
            { label: { en: 'Pronoun pair', ne: 'प्रिपोजिसन + शब्द' }, tone: 'b' },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'Wo sitzen wir?' }, { text: ', in dem', tone: 'b' }, { text: 'das Café, in dem wir sitzen' }],
            [{ text: 'Wohin gehen wir?' }, { text: ', in das', tone: 'b' }, { text: 'das Café, in das wir gehen' }],
            [{ text: 'Wo wohnst du?' }, { text: ', in der', tone: 'b' }, { text: 'die Stadt, in der ich wohne' }],
            [{ text: 'Wohin ziehst du?' }, { text: ', in die', tone: 'b' }, { text: 'die Stadt, in die ich ziehe' }],
          ],
        },
        memo: {
          en: 'Never merge preposition + relative pronoun into "im" or "ins"! You can write "im Café", NOT "das Café, im wir sitzen" — always keep two separate words: "das Café, in dem wir sitzen."',
          ne: 'Relativsatz मा प्रिपोजिसन र Relativpronomen कहिल्यै जोडेर "im" वा "ins" नबनाउनुहोस्! सधैँ छुट्टाछुट्टै लेख्नुहोस्: "das Café, in dem wir sitzen" भन्नुहोस्, "im wir sitzen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die Straße, ' },
              { text: 'in der', tone: 'b' },
              { text: ' Lukas ' },
              { text: 'wohnt', tone: 'b' },
              { text: ', ist voller Bäume.' },
            ],
            gloss: {
              en: 'The street Lukas lives on is full of trees.',
              ne: 'लुकास बस्ने सडकभरि रूखै रूख छन्।',
            },
          },
          {
            parts: [
              { text: 'Der Platz, ' },
              { text: 'an dem', tone: 'b' },
              { text: ' wir uns ' },
              { text: 'getroffen haben', tone: 'b' },
              { text: ', heißt Marienplatz.' },
            ],
            gloss: {
              en: 'The square where we met is called Marienplatz.',
              ne: 'हामी भेटेको चोकको नाम मारियनप्लात्ज हो।',
            },
          },
          {
            parts: [
              { text: 'Die Wohnung, ' },
              { text: 'in die', tone: 'b' },
              { text: ' Hannah nächsten Monat ' },
              { text: 'einzieht', tone: 'b' },
              { text: ', hat eine Dachterrasse.' },
            ],
            gloss: {
              en: 'The apartment Hannah is moving into next month has a roof terrace.',
              ne: 'हाना अर्को महिना सर्ने फ्ल्याटमा रूफ टेरेस छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Ist das der Tisch, ' },
              { text: 'an dem', tone: 'b' },
              { text: ' wir letztes Mal ' },
              { text: 'saßen', tone: 'b' },
              { text: '?' },
            ],
            gloss: { en: 'Is that the table we sat at last time?', ne: 'अस्ति हामी बसेको टेबल यही हो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, genau, direkt neben dem Fenster, ' },
              { text: 'aus dem', tone: 'b' },
              { text: ' man den Fluss ' },
              { text: 'sieht', tone: 'b' },
              { text: '!' },
            ],
            gloss: { en: 'Yes exactly, right next to the window from which you can see the river!', ne: 'अँ ठ्याक्कै, खोला देखिने झ्यालको छेउमै!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'In Dativ relative clauses, use dem for masc/neut, der for fem, and the special plural form denen — never "den" (Die Freunde, denen ich helfe, wohnen hier).',
        'Put any preposition right after the comma in front of the relative pronoun and match the case to it (Die Kollegin, mit der ich arbeite).',
        'Never contract preposition + relative pronoun into im/ins/zum, and check Wo? Dativ vs. Wohin? Akkusativ (Das Café, in dem wir sitzen).',
      ],
      ne: [
        'Dativ Relativsatz मा पुल्लिङ्ग/नपुंसकलिङ्गमा dem, स्त्रीलिङ्गमा der र प्लुरलमा सधैँ denen लाग्छ (Die Freunde, denen ich helfe, wohnen hier)।',
        'प्रिपोजिसन जहिले पनि कमाको ठ्याक्कै पछाडि Relativpronomen भन्दा अघि बस्छ र त्यसैको केस लिन्छ (Die Kollegin, mit der ich arbeite)।',
        'प्रिपोजिसन र Relativpronomen लाई im/ins बनाएर नजोड्नुहोस्, अनि Wo? मा Dativ र Wohin? मा Akkusativ छुट्याउनुहोस् (Das Café, in dem wir sitzen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose the right Dativ or preposition + pronoun', ne: 'सही Dativ वा प्रिपोजिसन + Relativpronomen छान्नुहोस्' },
        instruction: { en: 'Watch Dativ plural "denen" and match the preposition’s case.', ne: 'प्लुरल Dativ मा "denen" र प्रिपोजिसनको केस ध्यान दिएर छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Das sind die Nachbarn,',
          options: ['den', 'denen', 'dem'],
          circled: 'denen',
          after: 'wir unsere Schlüssel geben.',
        },
        slashItems: [
          { id: '062-s1', before: 'Das ist die Freundin,', options: ['die', 'der', 'dem'], correct: 'der', after: 'ich mein Fahrrad geliehen habe.' },
          { id: '062-s2', before: 'Hier kommt der Zug,', options: ['auf den', 'auf dem', 'auf der'], correct: 'auf den', after: 'alle gewartet haben.' },
          { id: '062-s3', before: 'Die Leute,', options: ['mit den', 'mit denen', 'mit dem'], correct: 'mit denen', after: 'ich Deutsch lerne, sind super nett.' },
          { id: '062-s4', before: 'Das Hotel,', options: ['im', 'in dem', 'in das'], correct: 'in dem', after: 'wir übernachtet haben, war ruhig.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Connect with Dativ relative pronouns', ne: 'Dativ Relativpronomen प्रयोग गरी जोड्नुहोस्' },
        instruction: { en: 'Type the relative pronoun + rest of the clause with the verb at the end.', ne: 'सही Dativ Relativpronomen र अन्त्यमा भर्ब राखेर वाक्य पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Das ist der Student,',
          cue: 'ich / helfe / ihm',
          answer: 'dem ich helfe',
          after: '.',
        },
        transformItems: [
          {
            id: '062-t1',
            before: 'Das sind die Kinder,',
            cue: 'der Film / gefällt / ihnen',
            accepted: ['denen der Film gefällt', 'denen der Film gefaellt'],
            displayAnswer: 'denen der Film gefällt',
            after: '.',
          },
          {
            id: '062-t2',
            before: 'Hier sitzt die Ärztin,',
            cue: 'ich / vertraue / ihr',
            accepted: ['der ich vertraue'],
            displayAnswer: 'der ich vertraue',
            after: '.',
          },
          {
            id: '062-t3',
            before: 'Kennst du das Kind,',
            cue: 'der Rucksack / gehört / ihm',
            accepted: ['dem der Rucksack gehört', 'dem der Rucksack gehoert'],
            displayAnswer: 'dem der Rucksack gehört',
            after: '?',
          },
          {
            id: '062-t4',
            before: 'Das sind die Kollegen,',
            cue: 'wir / haben / ihnen gedankt',
            accepted: ['denen wir gedankt haben'],
            displayAnswer: 'denen wir gedankt haben',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Put the preposition right after the comma', ne: 'कमापछि तुरुन्तै प्रिपोजिसन राखेर वाक्य बनाउनुहोस्' },
        instruction: { en: 'Rewrite the cue as a prepositional relative clause (preposition + pronoun ... verb).', ne: 'प्रिपोजिसन + Relativpronomen र अन्त्यमा भर्ब राखेर वाक्य बनाउनुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Das ist der Freund,',
          cue: 'ich / fahre / mit ihm in den Urlaub',
          answer: 'mit dem ich in den Urlaub fahre',
          after: '.',
        },
        transformItems: [
          {
            id: '062-t5',
            before: 'Das ist die Stadt,',
            cue: 'Lakshmi / wohnt / in dieser Stadt',
            accepted: ['in der Lakshmi wohnt'],
            displayAnswer: 'in der Lakshmi wohnt',
            after: '.',
          },
          {
            id: '062-t6',
            before: 'Hier ist das Thema,',
            cue: 'wir / sprechen / über das Thema',
            accepted: ['über das wir sprechen', 'ueber das wir sprechen'],
            displayAnswer: 'über das wir sprechen',
            after: '.',
          },
          {
            id: '062-t7',
            before: 'Das sind die Freunde,',
            cue: 'Tobias / spielt / mit ihnen Fußball',
            accepted: ['mit denen Tobias Fußball spielt', 'mit denen Tobias Fussball spielt'],
            displayAnswer: 'mit denen Tobias Fußball spielt',
            after: '.',
          },
          {
            id: '062-t8',
            before: 'Das ist der Stuhl,',
            cue: 'ich / sitze / auf dem Stuhl',
            accepted: ['auf dem ich sitze'],
            displayAnswer: 'auf dem ich sitze',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '062-own',
      cue: {
        en: 'Write one German sentence with a Dativ relative clause (dem/der/denen) or a preposition + relative pronoun (mit der, auf den, in dem, etc.).',
        ne: 'Dativ (dem/der/denen) वा प्रिपोजिसन + Relativpronomen (mit der, auf den, in dem आदि) प्रयोग गरी एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Das ist die Kollegin, mit der ich jeden Morgen Kaffee trinke.',
      placeholder: {
        en: 'e.g. Das sind die Freunde, mit denen ich ... / Das Café, in dem wir ...',
        ne: 'जस्तै: Das sind die Freunde, mit denen ich ... / Das Café, in dem wir ...',
      },
      checkRule: {
        groups: [
          [',\\s*(?:dem|denen)\\b|,\\s*(?:mit|von|bei|zu|aus|nach|in|auf|an|für|fuer|über|ueber|vor|neben|unter|durch|ohne|um|gegen|hinter|zwischen)\\s+(?:dem|der|denen|den|die|das)\\b|,\\s*der\\b.*\\b(?:helfe|hilfst|hilft|helfen|geholfen|danke|dankst|dankt|danken|gedankt|gehört|gehoert|gehören|gehoeren|gefällt|gefaellt|gefallen|vertraue|vertraust|vertraut|vertrauen|verdanke|verdanken|leihe|leihst|leiht|geliehen|schenke|schenkst|schenkt|geschenkt|zeige|zeigst|zeigt|gezeigt|gebe|gibst|gibt|gegeben|schreibe|schreibst|schreibt|geschrieben|vorlese|vorliest|vorgelesen|antworte|antwortet|geantwortet|glaube|glaubst|glaubt|gratuliere|gratuliert)\\b'],
        ],
        minWords: 6,
        hint: {
          en: 'Use a comma followed by dem/der/denen OR a preposition + relative pronoun (e.g. ", mit der ich ..." or ", denen wir ...") with the verb at the end.',
          ne: 'कमापछि dem/der/denen वा प्रिपोजिसन + Relativpronomen (जस्तै ", mit der ich ..." वा ", denen wir ...") राख्नुहोस् र भर्ब अन्त्यमा पठाउनुहोस्।',
        },
        success: {
          en: 'Awesome! Preposition right after the comma and clean case matching.',
          ne: 'एकदम राम्रो! प्रिपोजिसन र Dativ/Akkusativ केस ठ्याक्कै मिल्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 063 — Relativsätze III: was, wo(hin/her) & wer
  // =========================================================================
  {
    id: '063',
    number: 63,
    sectionId: 6,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Relativsätze III: was, wo(hin/her) & wer',
    enTitle: 'Relative clauses with was, wo, wohin, woher & wer',
    neTitle: 'was, wo(hin/her) र wer बाट बन्ने Relativsätze',
    enSubtitle: "Use was after alles/nichts/whole sentences, wo/wohin/woher for places, and wer for 'whoever'.",
    neSubtitle: "alles/nichts र पूरै वाक्यपछि was, ठाउँमा wo/wohin/woher, र 'जोसुकै' भन्न wer प्रयोग गर्नुहोस्।",
    patternPreview: 'Alles, was du sagst, stimmt. · Er kam pünktlich, was mich freute. · Die Stadt, wo ich wohne',
    sourceRef: 'B-Grammatik §8.7, C-Grammatik §6.7.2',
    thumbScene: 'directions-map',
    searchTerms: "063 63 b1 relativsätze iii: was, wo(hin/her) & wer relative clauses with was, wo, wohin, woher & wer was, wo(hin/her) र wer बाट बन्ने relativsätze use was after alles/nichts/whole sentences, wo/wohin/woher for places, and wer for 'whoever'. alles/nichts र पूरै वाक्यपछि was, ठाउँमा wo/wohin/woher, र 'जोसुकै' भन्न wer प्रयोग गर्नुहोस्। alles, was du sagst, stimmt. · er kam pünktlich, was mich freute. · die stadt, wo ich wohne b-grammatik §8.7, c-grammatik §6.7.2",
    colorKey: {
      aLabel: {
        en: 'was (after alles/nichts/das Beste/whole sentence)',
        ne: 'was (alles/nichts र पूरै वाक्यपछि)',
      },
      bLabel: {
        en: 'wo/wohin/woher (places) & wer (whoever)',
        ne: 'wo/wohin/woher (ठाउँ) र wer (जोसुकै)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'was nach alles / nichts / das Beste & nach einem ganzen Satz',
          en: 'Use "was" (NEVER "das"!) after alles/nichts/das Beste or a whole sentence',
          ne: 'alles, nichts, das Beste वा पूरै वाक्यपछि सधैँ "was" चलाउनुहोस् (das होइन!)',
        },
        explain: {
          en: 'After indefinite words (alles, nichts, etwas, viel, das) and capitalized superlatives (das Beste, das Schönste) — or when commenting on the entire sentence before — always use ", was ...".',
          ne: 'alles, nichts, etwas, viel, das वा das Beste जस्ता शब्दपछि — अनि अघिल्लो पूरै वाक्यमाथि प्रतिक्रिया दिँदा — सधैँ ", was ..." लाग्छ, "das" कहिल्यै लाग्दैन।',
        },
        heroes: [
          {
            parts: [
              { text: 'Alles, ' },
              {
                text: 'was',
                tone: 'a',
                arrow: { en: 'after alles -> was!', ne: 'alles पछि -> was!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' du über Berlin ' },
              { text: 'gesagt hast', tone: 'a' },
              { text: ', stimmt genau!' },
            ],
            gloss: {
              en: 'Everything you said about Berlin is completely true!',
              ne: 'तिमीले बर्लिनबारे भनेका सबै कुरा ठ्याक्कै सत्य रहेछन्!',
            },
          },
          {
            parts: [
              { text: 'Lakshmi hat die B1-Prüfung bestanden, ' },
              {
                text: 'was',
                tone: 'a',
                arrow: { en: 'whole sentence -> was', ne: 'पूरै वाक्यपछि -> was' },
                align: 'right',
              },
              { text: ' uns alle riesig ' },
              {
                text: 'freut',
                tone: 'a',
                arrow: { en: 'verb at end!', ne: 'भर्ब अन्त्यमा!' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi passed the B1 exam, which makes all of us hugely happy.',
              ne: 'लक्ष्मीले B1 परीक्षा पास गरिन्, जुन कुराले हामी सबैलाई एकदम खुसी बनायो।',
            },
          },
        ],
        scene: 'opinion-table-chat',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Three places where German MUST use ", was" instead of ", das"',
            ne: 'यी तीन ठाउँमा जर्मनमा सधैँ ", was" लाग्छ (", das" होइन!)',
          },
          headers: [
            { label: { en: 'Before the comma', ne: 'कमाअगाडि' } },
            { label: { en: 'Pronoun', ne: 'जोड्ने शब्द' }, tone: 'a' },
            { label: { en: 'Example', ne: 'उदाहरण' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'alles / nichts / etwas / viel / das' }, { text: ', was', tone: 'a' }, { text: 'Nichts, was er versprach, hat geklappt.', tone: 'a' }],
            [{ text: 'das Beste / das Schönste' }, { text: ', was', tone: 'a' }, { text: 'Das ist das Beste, was mir passiert ist.', tone: 'a' }],
            [{ text: 'A whole previous sentence' }, { text: ', was', tone: 'a' }, { text: 'Er kam pünktlich, was mich freute.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Compare: after a concrete neuter noun, use "das" ("das Buch, das ich lese"). After alles/nichts/das Beste/a whole clause, switch to "was"! Say "Alles, was ich brauche", never "Alles, das ich brauche."',
          ne: 'फरक बुझ्नुहोस्: निश्चित नाउनपछि "das" लाग्छ ("das Buch, das ich lese"), तर alles, nichts, das Beste वा पूरै वाक्यपछि सधैँ "was" लाग्छ! "Alles, was ich brauche" भन्नुहोस्, "Alles, das ich brauche" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Gibt es etwas, ' },
              { text: 'was', tone: 'a' },
              { text: ' ich für dich ' },
              { text: 'mitbringen kann', tone: 'a' },
              { text: '?' },
            ],
            gloss: {
              en: 'Is there anything I can bring along for you?',
              ne: 'मैले तिम्रो लागि ल्याइदिनुपर्ने केही छ?',
            },
          },
          {
            parts: [
              { text: 'Der Zug hatte heute keine Verspätung, ' },
              { text: 'was', tone: 'a' },
              { text: ' mich wirklich ' },
              { text: 'überrascht hat', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The train had no delay today, which really surprised me.',
              ne: 'आज ट्रेन ढिला भएन, जुन कुराले मलाई साँच्चै अचम्म लाग्यो।',
            },
          },
          {
            parts: [
              { text: 'Das war das Schönste, ' },
              { text: 'was', tone: 'a' },
              { text: ' wir in den Bergen ' },
              { text: 'gesehen haben', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'That was the most beautiful thing we saw in the mountains.',
              ne: 'हामीले पहाडमा देखेको सबैभन्दा सुन्दर दृश्य त्यही थियो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Jonas hat seinen Vortrag ganz ohne Notizen gehalten, ' },
              { text: 'was', tone: 'a' },
              { text: ' alle ' },
              { text: 'beeindruckt hat', tone: 'a' },
              { text: '!' },
            ],
            gloss: { en: 'Jonas gave his talk completely without notes, which impressed everyone!', ne: 'जोनसले नोट नै नहेरी प्रस्तुति दियो, जुन कुराले सबैलाई प्रभावित पार्‍यो!' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Echt? Ich glaube, das ist das Mutigste, ' },
              { text: 'was', tone: 'a' },
              { text: ' er bisher ' },
              { text: 'gemacht hat', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: 'Really? I think that is the bravest thing he has done so far.', ne: 'साँच्चै? उसले अहिलेसम्म गरेको सबैभन्दा आँटिलो काम त्यही होला।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Orte beschreiben: wo, wohin & woher',
          en: 'Use wo, wohin & woher for cities, countries & everyday places',
          ne: 'ठाउँ, सहर र देश जोड्दा: wo (जहाँ), wohin (जतातर्फ), woher (जहाँबाट)',
        },
        explain: {
          en: 'After city and country names, you MUST use wo (where), wohin (where to), or woher (where from); after everyday place nouns like Stadt or Haus, wo/wohin/woher are a smooth, natural alternative to in der / aus der.',
          ne: 'सहर र देशको नामपछि wo, wohin वा woher अनिवार्य हुन्छ (जस्तै Kathmandu, woher ich komme); अनि Stadt वा Haus जस्ता ठाउँ जनाउने नाउनपछि पनि in der/aus der को सट्टा सहजै चल्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Kathmandu, ' },
              {
                text: 'woher',
                tone: 'b',
                arrow: { en: 'city -> must use woher!', ne: 'सहरपछि woher अनिवार्य!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ich ' },
              { text: 'komme', tone: 'b' },
              { text: ', liegt in einem Tal zwischen hohen Bergen.' },
            ],
            gloss: {
              en: 'Kathmandu, where I come from, lies in a valley between high mountains.',
              ne: 'म आएको सहर काठमाडौं अग्ला पहाडहरूबीचको उपत्यकामा पर्छ।',
            },
          },
          {
            parts: [
              { text: 'Das ist die Stadt, ' },
              {
                text: 'wohin',
                tone: 'b',
                arrow: { en: 'direction -> wohin', ne: 'जाने दिशा -> wohin' },
                align: 'right',
              },
              { text: ' wir nächsten Sommer ' },
              {
                text: 'ziehen',
                tone: 'b',
                arrow: { en: 'verb at end!', ne: 'भर्ब अन्त्यमा!' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'That is the city we are moving to next summer.',
              ne: 'हामी अर्को गर्मीयाममा सर्ने सहर यही हो।',
            },
          },
        ],
        scene: 'directions-map',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Three location linkers: wo (location), wohin (to), woher (from)',
            ne: 'ठाउँ जोड्ने ३ शब्द: wo (जहाँ), wohin (जता), woher (जहाँबाट)',
          },
          headers: [
            { label: { en: 'Linker', ne: 'शब्द' }, tone: 'b' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Example', ne: 'उदाहरण' }, tone: 'b' },
          ],
          rows: [
            [{ text: ', wo', tone: 'b' }, { text: 'where (at / in)' }, { text: 'Berlin, wo ich jetzt wohne, ist sehr lebendig.', tone: 'b' }],
            [{ text: ', wohin', tone: 'b' }, { text: 'where to (into)' }, { text: 'Hamburg, wohin Lena umzieht, liegt am Wasser.', tone: 'b' }],
            [{ text: ', woher', tone: 'b' }, { text: 'where from (out of)' }, { text: 'Nepal, woher meine Familie kommt, ist wunderschön.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Good exam tip: after a proper city/country name ("Leipzig, wo ich studiere"), ALWAYS use wo/wohin/woher. After a regular noun ("die Stadt, in der ich studiere" or "wo ich studiere"), both work — "in der" sounds slightly crisper in formal essays.',
          ne: 'परीक्षा टिप: सहर वा देशको नामपछि सधैँ wo/wohin/woher लगाउनुहोस् ("Berlin, wo ich wohne")। सामान्य नाउनपछि (die Stadt) "in der" र "wo" दुवै मिल्छन् — औपचारिक लेखाइमा "in der" अलि झन् सफा सुनिन्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Kennst du ein gutes Lokal in der Nähe, ' },
              { text: 'wo', tone: 'b' },
              { text: ' man draußen ' },
              { text: 'sitzen kann', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Do you know a good place nearby where you can sit outside?',
              ne: 'नजिकै बाहिर बसेर खान मिल्ने कुनै राम्रो रेस्टुरेन्ट तिमीलाई थाहा छ?',
            },
          },
          {
            parts: [
              { text: 'München, ' },
              { text: 'wo', tone: 'b' },
              { text: ' Tobias seine Ausbildung ' },
              { text: 'macht', tone: 'b' },
              { text: ', ist nicht weit von den Alpen.' },
            ],
            gloss: {
              en: 'Munich, where Tobias is doing his apprenticeship, is not far from the Alps.',
              ne: 'टोबियासले तालिम गरिरहेको म्युनिख आल्प्स पर्वतबाट टाढा छैन।',
            },
          },
          {
            parts: [
              { text: 'Das Dorf, ' },
              { text: 'woher', tone: 'b' },
              { text: ' dieser Tee ' },
              { text: 'stammt', tone: 'b' },
              { text: ', liegt in Ilam.' },
            ],
            gloss: {
              en: 'The village this tea comes from is in Ilam.',
              ne: 'यो चिया आउने गाउँ इलाममा पर्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wohin fahrt ihr im August in den Urlaub?' },
            ],
            gloss: { en: 'Where are you going on vacation in August?', ne: 'अगस्टमा छुट्टी मनाउन कता जाँदै छौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nach Freiburg, ' },
              { text: 'wo', tone: 'b' },
              { text: ' meine Schwester ' },
              { text: 'studiert', tone: 'b' },
              { text: '!' },
            ],
            gloss: { en: 'To Freiburg, where my sister studies!', ne: 'मेरी बहिनी पढ्ने फ्राईबर्ग जाँदै छौँ!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Wer ..., (der) ... („jeder, der ...“)',
          en: 'Start general sayings with "Wer ..., (der) ..." ("Whoever ...")',
          ne: 'सामान्य नियम वा भनाइ: Wer ..., (der) ... ("जसले ..., ऊ ...")',
        },
        explain: {
          en: 'Use Wer ... (whoever) or Wem ... (to whomever) at the start of a sentence for general rules and proverbs; the second half starts with the verb right after the comma (or optional "der" + verb).',
          ne: 'कुनै सामान्य नियम वा उखान भन्न वाक्यको सुरुमै Wer ... (जसले/जोसुकै) वा Wem ... राख्नुहोस्; कमापछिको दोस्रो भाग भर्बबाट (वा ऐच्छिक der + भर्बबाट) सुरु हुन्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Wer',
                tone: 'b',
                arrow: { en: 'Whoever (verb at end)', ne: 'जसले (भर्ब अन्त्यमा)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' jeden Tag ein bisschen ' },
              { text: 'übt', tone: 'b' },
              { text: ', ' },
              {
                text: 'spricht',
                tone: 'b',
                arrow: { en: 'main verb right after!', ne: 'कमापछि मुख्य भर्ब!' },
                align: 'left',
              },
              { text: ' bald fließend Deutsch.' },
            ],
            gloss: {
              en: 'Whoever practices a little every day will soon speak fluent German.',
              ne: 'जसले हरेक दिन अलिकति अभ्यास गर्छ, ऊ चाँडै फरर्र जर्मन बोल्छ।',
            },
          },
          {
            parts: [
              {
                text: 'Wer',
                tone: 'b',
                arrow: { en: 'Wer = Whoever', ne: 'Wer = जसलाई' },
                align: 'right',
              },
              { text: ' Lust ' },
              { text: 'hat', tone: 'b' },
              { text: ', ' },
              {
                text: 'der kann',
                tone: 'b',
                arrow: { en: 'optional der + verb', ne: 'ऐच्छिक der + भर्ब' },
                pos: 'top',
                align: 'left',
              },
              { text: ' gern mitkommen!' },
            ],
            gloss: {
              en: 'Whoever feels like it is welcome to come along!',
              ne: 'जसलाई मन छ, ऊ सँगै आउन सक्छ!',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Two natural ways to finish a "Wer ..." sentence',
            ne: '"Wer ..." वाक्य टुङ्ग्याउने दुई सजिला तरिका',
          },
          headers: [
            { label: { en: 'Wer / Wem clause (verb at end)', ne: 'Wer / Wem भाग (भर्ब अन्त्यमा)' }, tone: 'b' },
            { label: { en: 'Main clause', ne: 'मुख्य भाग' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Wer zuerst kommt,', tone: 'b' }, { text: 'mahlt zuerst.', tone: 'b' }],
            [{ text: 'Wer Fragen hat,', tone: 'b' }, { text: '(der) kann sich jederzeit melden.', tone: 'b' }],
            [{ text: 'Wem es hier zu laut ist,', tone: 'b' }, { text: 'der kann im Lernraum arbeiten.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali superpower: Nepali "जसले ... ऊ ..." ("जसले धेरै अभ्यास गर्छ, ऊ चाँडै सिक्छ") matches German "Wer ..., der ..." almost word for word! Only note that when the two cases differ ("Wem das nicht gefällt, der ..."), keeping "der" is required.',
          ne: 'नेपाली र जर्मनको गज्जबको समानता! नेपालीको "जसले ..., ऊ ..." ("जसले धेरै अभ्यास गर्छ, ऊ चाँडै सिक्छ") ठ्याक्कै जर्मनको "Wer ..., (der) ..." जस्तै हुन्छ! केस फरक हुँदा (जस्तै Wem ..., der ...) "der" राख्नैपर्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wer', tone: 'b' },
              { text: ' früh ' },
              { text: 'bucht', tone: 'b' },
              { text: ', ' },
              { text: 'spart', tone: 'b' },
              { text: ' bei der Bahn oft viel Geld.' },
            ],
            gloss: {
              en: 'Whoever books early often saves a lot of money on train tickets.',
              ne: 'जसले छिट्टै टिकट बुक गर्छ, उसको ट्रेनमा धेरै पैसा बच्छ।',
            },
          },
          {
            parts: [
              { text: 'Wem', tone: 'b' },
              { text: ' der Kurs zu schnell ' },
              { text: 'geht', tone: 'b' },
              { text: ', ' },
              { text: 'der soll', tone: 'b' },
              { text: ' bitte sofort Bescheid sagen.' },
            ],
            gloss: {
              en: 'Anyone who finds the course moving too fast should please let me know right away.',
              ne: 'जसलाई कोर्स अलि छिटो लाग्छ, उसले तुरुन्तै भन्नुहोला।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wollen wir nach dem Kurs zusammen in der Mensa essen?' },
            ],
            gloss: { en: 'Shall we eat together in the cafeteria after class?', ne: 'क्लासपछि हामी सँगै क्यान्टिनमा खाना खान जाने?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Klar! ' },
              { text: 'Wer', tone: 'b' },
              { text: ' Hunger ' },
              { text: 'hat', tone: 'b' },
              { text: ', ' },
              { text: 'kommt', tone: 'b' },
              { text: ' einfach um zwölf mit.' },
            ],
            gloss: { en: 'Of course! Whoever is hungry just comes along at twelve.', ne: 'पक्का! जसलाई भोक लागेको छ, बाह्र बजे सँगै जाऔँला।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use ", was" — never ", das" — after alles, nichts, etwas, viel, das Beste, or to comment on a whole previous sentence (Alles, was du sagst, stimmt).',
        'Use wo for where, wohin for where to, and woher for where from after city/country names and everyday places (Kathmandu, woher ich komme).',
        'Start general sayings with Wer ..., der ... for "whoever" — keep the verb at the end of the wer-clause (Wer viel übt, spricht bald fließend).',
      ],
      ne: [
        'alles, nichts, etwas, viel, das Beste वा पूरै वाक्यपछि सधैँ ", was" चलाउनुहोस्, ", das" होइन (Alles, was du sagst, stimmt)।',
        'सहर र देशको नाम वा ठाउँ जोड्दा जहाँको लागि wo, जतातर्फको लागि wohin र जहाँबाटको लागि woher लगाउनुहोस् (Kathmandu, woher ich komme)।',
        'सामान्य नियम वा उखानमा "जसले ..., ऊ ..." भन्न Wer ... बाट वाक्य सुरु गर्नुहोस् (Wer viel übt, spricht bald fließend)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick was or das (and watch the trigger!)', ne: 'was कि das छान्नुहोस् (अगाडिको शब्द हेर्नुहोस्!)' },
        instruction: { en: 'Use "was" after alles/nichts/superlatives/whole sentences, and "das" after concrete neuter nouns.', ne: 'alles/nichts/das Beste र पूरै वाक्यपछि was, तर निश्चित das नाउनपछि das छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Das ist alles,',
          options: ['das', 'was'],
          circled: 'was',
          after: 'ich heute wissen muss.',
        },
        slashItems: [
          { id: '063-s1', before: 'Mia hat ihr Praktikum bekommen,', options: ['das', 'was'], correct: 'was', after: 'uns alle sehr freut.' },
          { id: '063-s2', before: 'Hier liegt das Buch,', options: ['das', 'was'], correct: 'das', after: 'du gestern gesucht hast.' },
          { id: '063-s3', before: 'Es gibt nichts,', options: ['das', 'was'], correct: 'was', after: 'mir hier nicht gefällt.' },
          { id: '063-s4', before: 'Das ist das Beste,', options: ['das', 'was'], correct: 'was', after: 'wir jetzt tun können.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Choose wo, wohin, woher, or wer', ne: 'wo, wohin, woher वा wer छान्नुहोस्' },
        instruction: { en: 'Check whether the sentence talks about a location, direction, origin, or "whoever".', ne: 'ठाउँ, दिशा, मूल थलो वा "जसले" मध्ये कुन अर्थ हो हेरेर छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Pokhara,',
          options: ['wo', 'wohin', 'woher'],
          circled: 'woher',
          after: 'meine beste Freundin kommt, ist sehr schön.',
        },
        slashItems: [
          { id: '063-s5', before: 'Berlin,', options: ['wo', 'wohin', 'woher'], correct: 'wo', after: 'Lakshmi jetzt wohnt, hat tolle Parks.' },
          { id: '063-s6', before: 'Die Stadt,', options: ['wo', 'wohin', 'woher'], correct: 'wohin', after: 'Jonas bald umzieht, liegt am Rhein.' },
          { id: '063-s7', before: '', options: ['Wer', 'Was', 'Wo'], correct: 'Wer', after: 'zu spät kommt, verpasst den Anfang.' },
          { id: '063-s8', before: 'Das Land,', options: ['wo', 'wohin', 'woher'], correct: 'woher', after: 'dieser Kaffee stammt, liegt in Südamerika.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build clauses with was, wo(hin/her) & wer', ne: 'was, wo(hin/her) र wer बाट वाक्य पूरा गर्नुहोस्' },
        instruction: { en: 'Complete each sentence with the right linker and verb-at-end word order.', ne: 'सही जोड्ने शब्द र अन्त्यमा भर्ब राखेर वाक्य पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Alles,',
          cue: 'was / ich / brauche',
          answer: 'was ich brauche',
          after: ', passt in diesen Rucksack.',
        },
        transformItems: [
          {
            id: '063-t1',
            before: 'Er hat mir sofort geholfen,',
            cue: 'was / mich / sehr gefreut hat',
            accepted: ['was mich sehr gefreut hat'],
            displayAnswer: 'was mich sehr gefreut hat',
            after: '.',
          },
          {
            id: '063-t2',
            before: 'Köln,',
            cue: 'wo / Hannah / studiert',
            accepted: ['wo Hannah studiert'],
            displayAnswer: 'wo Hannah studiert',
            after: ', hat einen berühmten Dom.',
          },
          {
            id: '063-t3',
            before: '',
            cue: 'Wer / viel liest',
            accepted: ['Wer viel liest'],
            displayAnswer: 'Wer viel liest',
            after: ', lernt automatisch viele neue Wörter.',
          },
          {
            id: '063-t4',
            before: 'Nepal,',
            cue: 'wohin / wir / im Herbst fliegen',
            accepted: ['wohin wir im Herbst fliegen'],
            displayAnswer: 'wohin wir im Herbst fliegen',
            after: ', hat die höchsten Berge der Welt.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '063-own',
      cue: {
        en: 'Write one German sentence using ", was ...", ", wo/wohin/woher ...", or "Wer ..., ...".',
        ne: '", was ...", ", wo/wohin/woher ..." वा "Wer ..., ..." प्रयोग गरेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Kathmandu, woher ich komme, ist eine sehr lebendige Stadt.',
      placeholder: {
        en: 'e.g. Alles, was ich ... / Berlin, wo ich ... / Wer viel übt, ...',
        ne: 'जस्तै: Alles, was ich ... / Berlin, wo ich ... / Wer viel übt, ...',
      },
      checkRule: {
        groups: [
          [',\\s*(?:was|wo|wohin|woher)\\b|^\\s*(?:Wer|Wem)\\b'],
          ['\\b(?:bin|bist|ist|sind|hast|hat|haben|hatte|war|waren|kommt|kommst|komme|wohnt|wohnst|wohne|lebe|lebst|lebt|sagt|sagst|brauche|braucht|freue|freuen|freut|gefreut|macht|mache|lernt|lerne|spricht|spreche|fliegt|fliege|fährt|fahre|arbeitet|arbeite|studiert|studiere|gefällt|stimmt|kann|kannst|will|willst|muss|musst|wird|bleibt|spart|bucht|liest|lese|schreibt|kocht|trinke|trinkt|esse|isst|sieht|kennt|kenne|mag|magst|liebe|hilft|helfe|zieht|stammt|gewinnt|passiert|versprach|kaufe|kauft|finde|findet|suche|sucht|beeindruckt|gesagt|gemacht|gesehen|geholfen|bestanden|gewonnen|gehe|gehst|geht)\\b|(?:übt|übe|üben|überrascht|höre|hörst|hört|gehört)'],
        ],
        minWords: 5,
        hint: {
          en: 'Include ", was ...", ", wo/wohin/woher ...", or start with "Wer ..." and keep the verb at the end of the relative clause.',
          ne: '", was ...", ", wo/wohin/woher ..." वा सुरुमा "Wer ..." राखेर भित्रको भर्ब अन्त्यमा राख्नुहोस्।',
        },
        success: {
          en: 'Super smooth! That sounds just like natural B1/B2 German.',
          ne: 'एकदम स्वाभाविक! B1/B2 स्तरको सफा जर्मन वाक्य बन्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 064 — Genitiv: Wessen? (des / der + -(e)s)
  // =========================================================================
  {
    id: '064',
    number: 64,
    sectionId: 6,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Genitiv: Wessen? (des / der + -(e)s)',
    enTitle: "Genitiv: showing 'of / belonging to' (des / der)",
    neTitle: 'Genitiv केस: कसको? (des / der र -(e)s)',
    enSubtitle: 'Link two nouns cleanly with des (+ -(e)s) or der, add -s to names, and know when spoken German uses von + Dativ.',
    neSubtitle: "दुई नाउनलाई 'को/की/का' अर्थमा जोड्न des (+ -(e)s) र der चलाउनुहोस्; बोलचालमा von + Dativ पनि सिक्नुहोस्।",
    patternPreview: 'das Auto meines Bruders · die Farbe der Tasche · Lakshmis Buch · ein Freund von mir',
    sourceRef: 'B-Grammatik §2.3',
    thumbScene: 'home-living',
    searchTerms: "064 64 b1 genitiv: wessen? (des / der + -(e)s) genitiv: showing 'of / belonging to' (des / der) genitiv केस: कसको? (des / der र -(e)s) link two nouns cleanly with des (+ -(e)s) or der, add -s to names, and know when spoken german uses von + dativ. दुई नाउनलाई 'को/की/का' अर्थमा जोड्न des (+ -(e)s) र der चलाउनुहोस्; बोलचालमा von + dativ पनि सिक्नुहोस्। das auto meines bruders · die farbe der tasche · lakshmis buch · ein freund von mir b-grammatik §2.3",
    colorKey: {
      aLabel: {
        en: 'Masc/Neut -> des + noun-(e)s',
        ne: 'der/das -> des र नाउनमा -(e)s',
      },
      bLabel: {
        en: 'Fem/Plural -> der · Spoken von + Dativ',
        ne: 'die/प्लुरल -> der · बोलचालमा von',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Wessen? — des / meines + -(e)s vs. der / meiner',
          en: 'Masc & Neut take des + -(e)s on the noun; Fem & Plural just take der',
          ne: 'der/das मा des + नाउनमा -(e)s; अनि die र प्लुरलमा केवल der (अन्त्य छैन!)',
        },
        explain: {
          en: 'Genitiv answers Wessen? ("Whose?") by linking two nouns: masculine and neuter take des/eines/meines AND add -(e)s to the noun, while feminine and plural simply take der/einer/meiner with no noun ending.',
          ne: 'Genitiv ले Wessen? ("कसको?") को उत्तर दिन्छ: der/das नाउनमा des/eines/meines सँगै नाउनको अन्त्यमा -(e)s थपिन्छ, तर die (स्त्रीलिङ्ग र प्लुरल) मा केवल der/einer/meiner लाग्छ, नाउन बदलिँदैन।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das ist das Auto ' },
              {
                text: 'meines Bruders',
                tone: 'a',
                arrow: { en: 'der -> meines + -s', ne: 'der मा meines + -s' },
                pos: 'top',
                align: 'right',
              },
              { text: ', und hier ist die Tasche ' },
              {
                text: 'meiner Schwester',
                tone: 'b',
                arrow: { en: 'die -> meiner (no -s!)', ne: 'die -> meiner (-s छैन!)' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'That is my brother’s car, and here is my sister’s bag.',
              ne: 'त्यो मेरो दाइको गाडी हो, अनि यो मेरी बहिनीको झोला हो।',
            },
          },
          {
            parts: [
              { text: 'Die Öffnungszeiten ' },
              {
                text: 'des Museums',
                tone: 'a',
                arrow: { en: 'das -> des + -s', ne: 'das मा des + -s' },
                align: 'right',
              },
              { text: ' stehen auf der Webseite ' },
              {
                text: 'der Stadt',
                tone: 'b',
                arrow: { en: 'die -> der', ne: 'die मा der मात्र' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The opening hours of the museum are on the city’s website.',
              ne: 'म्युजियम खुल्ने समय सहरको वेबसाइटमा लेखिएको छ।',
            },
          },
        ],
        scene: 'home-living',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Genitiv article + noun ending at a glance',
            ne: 'Genitiv को आर्टिकल र नाउनको अन्त्य एकै नजरमा',
          },
          headers: [
            { label: { en: 'Gender', ne: 'जेन्डर' } },
            { label: { en: 'Definite', ne: 'निश्चित' } },
            { label: { en: 'Indefinite / Possessive', ne: 'अनिश्चित / मेरो' } },
          ],
          rows: [
            [{ text: 'der (m)' }, { text: 'des Lehrers', tone: 'a' }, { text: 'meines Bruders', tone: 'a' }],
            [{ text: 'das (n)' }, { text: 'des Kindes', tone: 'a' }, { text: 'eines Tickets', tone: 'a' }],
            [{ text: 'die (f)' }, { text: 'der Tasche', tone: 'b' }, { text: 'meiner Mutter', tone: 'b' }],
            [{ text: 'die (Pl.)' }, { text: 'der Kinder', tone: 'b' }, { text: 'meiner Eltern', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali superpower: Genitiv is literally Nepali -को / -की / -का, just placed AFTER the first noun ("मेरो भाइको गाडी" -> "das Auto meines Bruders")! Never add -s to feminine nouns: say "die Farbe der Tasche", not "der Tasches."',
          ne: 'नेपाली र जर्मनको सजिलो पुल: Genitiv भनेको ठ्याक्कै नेपालीको -को/-की/-का हो, बस पहिलो नाउनपछाडि राखिन्छ ("मेरो भाइको गाडी" -> "das Auto meines Bruders")! स्त्रीलिङ्ग नाउनमा कहिल्यै -s नथप्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Der Preis ' },
              { text: 'des Tickets', tone: 'a' },
              { text: ' war überraschend günstig.' },
            ],
            gloss: {
              en: 'The price of the ticket was surprisingly cheap.',
              ne: 'टिकटको मूल्य अचम्मै सस्तो थियो।',
            },
          },
          {
            parts: [
              { text: 'Die Namen ' },
              { text: 'der Teilnehmer', tone: 'b' },
              { text: ' stehen auf der Liste.' },
            ],
            gloss: {
              en: 'The names of the participants are on the list.',
              ne: 'सहभागीहरूको नाम लिस्टमा छ।',
            },
          },
          {
            parts: [
              { text: 'Hier ist die neue Adresse ' },
              { text: 'unserer Firma', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Here is our company’s new address.',
              ne: 'हाम्रो कम्पनीको नयाँ ठेगाना यही हो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wessen Fahrrad steht denn vor der Tür?' },
            ],
            gloss: { en: 'Whose bicycle is standing in front of the door?', ne: 'ढोकाअगाडि कसको साइकल राखेको छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Das ist das Fahrrad ' },
              { text: 'meines Mitbewohners', tone: 'a' },
              { text: '. Er kommt gleich runter.' },
            ],
            gloss: { en: 'That is my roommate’s bike. He’s coming right down.', ne: 'त्यो मेरो रुममेटको साइकल हो। ऊ अहिले तल आउँदै छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Wann „-es“ und wann nur „-s“? (des Hauses vs. des Computers)',
          en: 'When to add -es vs. -s on masculine & neuter nouns',
          ne: 'कहिले -es र कहिले -s मात्र थप्ने? (des Hauses vs. des Computers)',
        },
        explain: {
          en: 'Always add -es when a masc/neut noun ends in -s, -ß, -x, -z (or -sch/-tz) so you can pronounce it, and usually on short one-syllable words; longer multi-syllable words simply add -s.',
          ne: 'पुल्लिङ्ग वा नपुंसकलिङ्ग शब्द -s, -ß, -x, -z मा टुङ्गिएमा उच्चारण सहज बनाउन सधैँ -es लाग्छ, अनि छोटा एक-अक्षरे शब्दमा पनि प्रायः -es लाग्छ; लामा शब्दमा चाहिँ सिधै -s मात्र जोडिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Am Ende ' },
              {
                text: 'des Tages',
                tone: 'a',
                arrow: { en: '1-syllable -> -es', ne: 'छोटो शब्द -> -es' },
                pos: 'top',
                align: 'right',
              },
              { text: ' sitzen wir im Garten ' },
              {
                text: 'des Hauses',
                tone: 'a',
                arrow: { en: 'ends in -s -> -es!', ne: '-s अन्त्य -> -es!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'At the end of the day we sit in the garden of the house.',
              ne: 'दिनको अन्त्यमा हामी घरको बगैँचामा बस्छौँ।',
            },
          },
          {
            parts: [
              { text: 'Der Akku ' },
              {
                text: 'des Laptops',
                tone: 'a',
                arrow: { en: 'longer noun -> -s', ne: 'लामो शब्द -> -s' },
                align: 'right',
              },
              { text: ' und der Bildschirm ' },
              {
                text: 'des Handys',
                tone: 'a',
                arrow: { en: 'ends in vowel -> -s', ne: 'स्वर अन्त्य -> -s' },
                pos: 'top',
                align: 'left',
              },
              { text: ' sind noch wie neu.' },
            ],
            gloss: {
              en: 'The laptop’s battery and the phone’s screen are still like new.',
              ne: 'ल्यापटपको ब्याट्री र फोनको स्क्रिन अझै नयाँजस्तै छन्।',
            },
          },
        ],
        scene: 'bank-post-desk',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Easy pronunciation rule: -es vs. -s',
            ne: 'उच्चारणबाटै चिनिने नियम: -es र -s',
          },
          headers: [
            { label: { en: 'Noun type', ne: 'नाउनको प्रकार' } },
            { label: { en: 'Ending', ne: 'अन्त्य' }, tone: 'a' },
            { label: { en: 'Examples', ne: 'उदाहरणहरू' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Ends in -s, -ß, -x, -z' }, { text: 'ALWAYS -es', tone: 'a' }, { text: 'des Hauses · des Flusses · des Platzes', tone: 'a' }],
            [{ text: 'Short 1-syllable word' }, { text: 'usually -es', tone: 'a' }, { text: 'des Tages · des Mannes · des Kindes · des Jahres', tone: 'a' }],
            [{ text: 'Longer word / ends in vowel' }, { text: 'just -s', tone: 'a' }, { text: 'des Lehrers · des Computers · des Autos · des Kinos', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Let your ear guide you! Try saying "des Hauss" — impossible to hear, so German inserts an -e-: "des Hauses". With "des Computers" or "des Kurses" (ends in -s!), your ear immediately hears what flows.',
          ne: 'आफैँ उच्चारण गरेर हेर्नुहोस्: "des Hauss" भन्नै गाह्रो हुन्छ, त्यसैले "des Hauses" बन्छ! त्यस्तै der Kurs -> des Kurses, das Auto -> des Autos। कानले नै सजिलो रूप चिनिहाल्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'In der Nähe ' },
              { text: 'des Platzes', tone: 'a' },
              { text: ' ist jeden Samstag ein Wochenmarkt.' },
            ],
            gloss: {
              en: 'Near the square there is a weekly market every Saturday.',
              ne: 'चोक नजिकै हरेक शनिबार साप्ताहिक बजार लाग्छ।',
            },
          },
          {
            parts: [
              { text: 'Die Ergebnisse ' },
              { text: 'des Tests', tone: 'a' },
              { text: ' kommen am Freitag per E-Mail.' },
            ],
            gloss: {
              en: 'The results of the test will arrive on Friday by email.',
              ne: 'टेस्टको नतिजा शुक्रबार इमेलमा आउँछ।',
            },
          },
          {
            parts: [
              { text: 'Während ' },
              { text: 'des Sommers', tone: 'a' },
              { text: ' sind die Abende in Deutschland sehr lang.' },
            ],
            gloss: {
              en: 'During the summer the evenings in Germany are very long.',
              ne: 'गर्मीयाममा जर्मनीमा साँझहरू धेरै लामा हुन्छन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wie hoch ist die Gebühr für die Verlängerung ' },
              { text: 'des Passes', tone: 'a' },
              { text: '?' },
            ],
            gloss: { en: 'How much is the fee for renewing the passport?', ne: 'पासपोर्ट नवीकरणको शुल्क कति हो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Das steht direkt am Eingang ' },
              { text: 'des Gebäudes', tone: 'a' },
              { text: ' auf der Infotafel.' },
            ],
            gloss: { en: 'That is listed right at the entrance of the building on the info board.', ne: 'त्यो बिल्डिङको मूल ढोकामै सूचना बोर्डमा लेखिएको छ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Namen ohne Apostroph (Lakshmis Buch) & von + Dativ',
          en: 'Add -s straight to names (no apostrophe!) & use von + Dativ in everyday chat',
          ne: 'नाममा एपोस्ट्रोफीबिनै -s (Lakshmis Buch) र बोलचालमा von + Dativ',
        },
        explain: {
          en: 'Attach -s directly onto names and cities with NO apostrophe (Lakshmis Buch, Berlins Parks) — use an apostrophe ONLY after -s/-ß/-x/-z (Tobias’ Fahrrad) — and use von + Dativ in casual speech or with pronouns and bare nouns.',
          ne: 'मान्छे वा सहरको नाममा अङ्ग्रेजीजस्तो एपोस्ट्रोफी नराखी सिधै -s जोड्नुहोस् (Lakshmis Buch, Berlins Parks); नाम -s/-ß/-x/-z मा टुङ्गिए मात्र एपोस्ट्रोफी राख्नुहोस् (Tobias’ Fahrrad)। बोलचालमा र आर्टिकल नहुँदा von + Dativ चलाइन्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Lakshmis',
                tone: 'b',
                arrow: { en: 'NO apostrophe!', ne: 'एपोस्ट्रोफी नराख्ने!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Laptop liegt neben ' },
              {
                text: "Jonas'",
                tone: 'b',
                arrow: { en: 'ends in -s -> apostrophe', ne: '-s अन्त्य -> एपोस्ट्रोफी' },
                align: 'left',
              },
              { text: ' Tasche.' },
            ],
            gloss: {
              en: 'Lakshmi’s laptop is lying next to Jonas’s bag.',
              ne: 'लक्ष्मीको ल्यापटप जोनसको झोलाछेउमा छ।',
            },
          },
          {
            parts: [
              { text: 'Ein guter Freund ' },
              {
                text: 'von mir',
                tone: 'b',
                arrow: { en: 'pronoun -> von + Dativ', ne: 'सर्वनाम -> von + Dativ' },
                align: 'right',
              },
              { text: ' liebt den Duft ' },
              {
                text: 'von Kaffee',
                tone: 'b',
                arrow: { en: 'bare noun -> von', ne: 'आर्टिकलबिना -> von' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'A good friend of mine loves the smell of coffee.',
              ne: 'मेरो एक मिल्ने साथीलाई कफीको बास्ना एकदम मन पर्छ।',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Names & when to choose von + Dativ over Genitiv',
            ne: 'नाममा -s र von + Dativ कहिले चलाउने',
          },
          headers: [
            { label: { en: 'Situation', ne: 'अवस्था' } },
            { label: { en: 'Natural German', ne: 'सही जर्मन' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Normal name / city' }, { text: 'Lakshmis Buch · Lenas Idee · Berlins Museen (no apostrophe!)', tone: 'b' }],
            [{ text: 'Name ending in -s/-x/-z' }, { text: "Tobias' Fahrrad · Felix' Handy · das Handy von Tobias", tone: 'b' }],
            [{ text: 'With pronouns (mir/dir/ihm)' }, { text: 'ein Freund von mir · eine Kollegin von ihm', tone: 'b' }],
            [{ text: 'Bare noun (no article)' }, { text: 'der Geruch von Kaffee · der Preis von Benzin', tone: 'b' }],
          ],
        },
        memo: {
          en: 'English puts an apostrophe in "Lakshmi’s book", so learners accidentally write "Lakshmi’s Buch" in German — skip the apostrophe in German! Write "Lakshmis Buch", and use "von + Dativ" whenever there is no article.',
          ne: 'अङ्ग्रेजीको बानीले "Lakshmi’s Buch" नलेख्नुहोस् — जर्मनमा नामपछि एपोस्ट्रोफी लाग्दैन, सिधै "Lakshmis Buch" लेखिन्छ! अनि बोलचालमा "das Auto von meinem Bruder" भन्नु पनि एकदमै स्वाभाविक हुन्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Mias', tone: 'b' },
              { text: ' Wohnung liegt nur fünf Minuten vom Bahnhof entfernt.' },
            ],
            gloss: {
              en: 'Mia’s apartment is only five minutes away from the train station.',
              ne: 'मियाको फ्ल्याट स्टेसनबाट पाँच मिनेट मात्र टाढा छ।',
            },
          },
          {
            parts: [
              { text: 'Ich liebe den Geschmack ' },
              { text: 'von frischem Brot', tone: 'b' },
              { text: ' zum Frühstück.' },
            ],
            gloss: {
              en: 'I love the taste of fresh bread for breakfast.',
              ne: 'मलाई बिहानको खाजामा ताजा पाउरोटीको स्वाद एकदम मन पर्छ।',
            },
          },
          {
            parts: [
              { text: 'Das ist die neue Nummer ' },
              { text: 'von Frau Weber', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'That is Ms. Weber’s new phone number.',
              ne: 'यो श्रीमती वेबरको नयाँ फोन नम्बर हो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Ist das ' },
              { text: 'Lenas', tone: 'b' },
              { text: ' Regenschirm?' },
            ],
            gloss: { en: 'Is that Lena’s umbrella?', ne: 'यो लेनाको छाता हो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein, das ist der Schirm ' },
              { text: 'von einem Freund', tone: 'b' },
              { text: ' aus dem Kurs.' },
            ],
            gloss: { en: 'No, that is the umbrella of a friend from class.', ne: 'होइन, यो क्लासको एउटा साथीको छाता हो।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'For Genitiv possession, masculine & neuter take des/eines/meines + -s/-es on the noun, while feminine & plural take der/einer/meiner with no noun ending (das Auto meines Bruders, die Farbe der Tasche).',
        'Add -es on nouns ending in -s/-ß/-x/-z and short one-syllable words; add simple -s on longer nouns (des Hauses, des Tages, des Computers).',
        'Attach -s directly to names with NO apostrophe, and use von + Dativ for bare nouns, pronouns, and casual speech (Lakshmis Buch, ein Freund von mir).',
      ],
      ne: [
        'Genitiv "-को/-की/-का" मा der/das सँग des/eines/meines + नाउनमा -s/-es लाग्छ, तर die र प्लुरलमा केवल der/einer/meiner लाग्छ (das Auto meines Bruders, die Farbe der Tasche)।',
        '-s/-ß/-x/-z अन्त्य हुने र छोटा शब्दमा -es, अनि लामा शब्दमा केवल -s थप्नुहोस् (des Hauses, des Tages, des Computers)।',
        'नाममा एपोस्ट्रोफीबिनै -s जोड्नुहोस्, अनि सर्वनाम, आर्टिकल नभएको नाउन र बोलचालमा von + Dativ चलाउनुहोस् (Lakshmis Buch, ein Freund von mir)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose the right Genitiv form', ne: 'सही Genitiv रूप छान्नुहोस्' },
        instruction: { en: 'Match des + -(e)s for masc/neut and der (no -s!) for fem/plural.', ne: 'der/das मा des + -(e)s र die/प्लुरलमा der (-s बिना!) छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Das ist die Jacke',
          options: ['meines Bruders', 'meiner Bruder', 'meines Bruder'],
          circled: 'meines Bruders',
          after: '.',
        },
        slashItems: [
          { id: '064-s1', before: 'Mir gefällt die Farbe', options: ['des Tasche', 'der Tasche', 'der Tasches'], correct: 'der Tasche', after: '.' },
          { id: '064-s2', before: 'Die Fenster', options: ['des Haus', 'des Hauses', 'der Hauses'], correct: 'des Hauses', after: 'sind sehr groß.' },
          { id: '064-s3', before: 'Wir kennen die Eltern', options: ['der Kinder', 'des Kinder', 'der Kinders'], correct: 'der Kinder', after: 'sehr gut.' },
          { id: '064-s4', before: 'Wo liegt', options: ["Lakshmi's", 'Lakshmis', 'Lakshmi'], correct: 'Lakshmis', after: 'Wörterbuch?' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Form the Genitiv (des/der + noun ending)', ne: 'Genitiv रूप बनाउनुहोस् (des/der + अन्त्य)' },
        instruction: { en: 'Turn the noun in brackets into Genitiv — remember -es vs. -s!', ne: 'कोष्ठकको नाउनलाई Genitiv मा बदल्नुहोस् (-es र -s मा ध्यान दिनुहोस्!)।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Das ist der Schlüssel',
          cue: 'das Auto',
          answer: 'des Autos',
          after: '.',
        },
        transformItems: [
          {
            id: '064-t1',
            before: 'Am Ende',
            cue: 'der Tag',
            accepted: ['des Tages', 'des Tags'],
            displayAnswer: 'des Tages',
            after: 'bin ich oft müde.',
          },
          {
            id: '064-t2',
            before: 'Hier ist das Büro',
            cue: 'die Chefin',
            accepted: ['der Chefin'],
            displayAnswer: 'der Chefin',
            after: '.',
          },
          {
            id: '064-t3',
            before: 'Die Qualität',
            cue: 'das Essen',
            accepted: ['des Essens'],
            displayAnswer: 'des Essens',
            after: 'in der Mensa ist super.',
          },
          {
            id: '064-t4',
            before: 'Das ist der Anfang',
            cue: 'der Kurs',
            accepted: ['des Kurses'],
            displayAnswer: 'des Kurses',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Link with possessives, names, or von + Dativ', ne: 'mein/ein, नाम वा von + Dativ प्रयोग गरी जोड्नुहोस्' },
        instruction: { en: 'Rewrite each cue naturally using Genitiv or von + Dativ where needed.', ne: 'दिएको संकेतलाई Genitiv वा चाहिने ठाउँमा von + Dativ मा लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Das ist das Zimmer',
          cue: 'meine Schwester',
          answer: 'meiner Schwester',
          after: '.',
        },
        transformItems: [
          {
            id: '064-t5',
            before: 'Ich mag den Stil',
            cue: 'ein guter Freund -> Genitiv',
            accepted: ['eines guten Freundes', 'eines guten Freunds'],
            displayAnswer: 'eines guten Freundes',
            after: '.',
          },
          {
            id: '064-t6',
            before: 'Sie ist eine gute Freundin',
            cue: 'von + ich',
            accepted: ['von mir'],
            displayAnswer: 'von mir',
            after: '.',
          },
          {
            id: '064-t7',
            before: 'Das ist',
            cue: 'Hannah / Laptop',
            accepted: ['Hannahs Laptop'],
            displayAnswer: 'Hannahs Laptop',
            after: '.',
          },
          {
            id: '064-t8',
            before: 'Der Preis',
            cue: 'von + frisches Obst',
            accepted: ['von frischem Obst'],
            displayAnswer: 'von frischem Obst',
            after: 'steigt im Winter.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '064-own',
      cue: {
        en: 'Write one German sentence showing ownership or "of" using Genitiv (des/eines/meines ...s, der/meiner ..., or Name+s).',
        ne: 'Genitiv (des/eines/meines ...s, der/meiner ... वा नाम+s) प्रयोग गरेर "कसको" देखाउने एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Das ist das neue Fahrrad meines Bruders.',
      placeholder: {
        en: 'e.g. Das ist die Tasche meiner ... / Die Farbe des ...',
        ne: 'जस्तै: Das ist die Tasche meiner ... / Die Farbe des ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:des|eines|keines|meines|deines|seines|ihres|unseres|eures|dieses)\\s+(?:[a-zäöüß]+en\\s+)?[a-zäöüß]{2,}s\\b|\\b(?:der|die|das|den|dem|ein|eine|einen|mein|meine|hier|dort|wessen|am|im|auf|in|vor|neben|mit)\\s+(?:[a-zäöüß]+e\\s+|[a-zäöüß]+en\\s+|[a-zäöüß]+er\\s+|[a-zäöüß]+es\\s+)?[a-zäöüß]{3,}\\s+(?:der|einer|keiner|meiner|deiner|seiner|ihrer|unserer|eurer|dieser)\\s+(?:[a-zäöüß]+en\\s+)?[a-zäöüß]{3,}\\b|\\b[a-zäöüß]{3,}\'\\s+[a-zäöüß]{2,}|(?:\\b(?:ist|war|liegt|steht|sind|waren|liegen|stehen|kenne|mag|suche|sehe|nehme|brauche|gefällt)\\s+|^)(?!das\\b|es\\b|was\\b|als\\b|bis\\b|aus\\b|uns\\b|ins\\b|ans\\b|ums\\b|des\\b|eines\\b|meines\\b|deines\\b|seines\\b|ihres\\b|unseres\\b|dieses\\b|alles\\b|nichts\\b|etwas\\b|morgens\\b|abends\\b|mittags\\b|nachts\\b|montags\\b|dienstags\\b|mittwochs\\b|donnerstags\\b|freitags\\b|samstags\\b|sonntags\\b|meistens\\b|besonders\\b|anders\\b|bereits\\b|unterwegs\\b|rechts\\b|links\\b|preis\\b|kurs\\b|haus\\b|bus\\b|pass\\b|eis\\b|reis\\b)[a-zäöüß]{2,}[a-df-zäöüß]s\\s+(?!ist\\b|sind\\b|war\\b|hat\\b|haben\\b|kann\\b|muss\\b|will\\b|kommt\\b|geht\\b|gibt\\b|sehr\\b|nicht\\b|noch\\b|schon\\b|auch\\b|immer\\b|hier\\b|dort\\b|in\\b|im\\b|an\\b|am\\b|auf\\b|mit\\b|für\\b|von\\b|zu\\b|bei\\b|aus\\b)[a-zäöüß]{3,}|\\bvon\\s+(?:mir|dir|ihm|ihr|uns|euch|ihnen|meinem|meiner|einem|einer|dem|der|frau|herrn)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Link two nouns with des/meines + noun-(e)s (e.g. "meines Bruders"), der/meiner + noun (e.g. "der Tasche"), or Name+s (e.g. "Lakshmis Buch").',
          ne: 'des/meines + नाउन-(e)s (जस्तै "meines Bruders"), der/meiner + नाउन ("der Tasche") वा नाम+s ("Lakshmis Buch") प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Crisp Genitiv link! Clean, elegant German.',
          ne: 'एकदम सफा Genitiv वाक्य! कति राम्रो सुनियो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 065 — Präpositionen mit Genitiv & dessen / deren
  // =========================================================================
  {
    id: '065',
    number: 65,
    sectionId: 6,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Präpositionen mit Genitiv & dessen / deren',
    enTitle: "Genitiv prepositions (wegen, trotz, während, statt) & 'whose'",
    neTitle: 'Genitiv प्रिपोजिसन (wegen, trotz, während, statt) र dessen / deren',
    enSubtitle: "Pair because of, despite, during, and instead of with Genitiv — and say 'whose' in relative clauses.",
    neSubtitle: 'wegen (कारणले), trotz (भए पनि), während (बेलामा), statt (सट्टामा) सँग Genitiv चलाउनुहोस्।',
    patternPreview: 'wegen des Regens · trotz der Kälte · während des Kurses · der Mann, dessen Auto ...',
    sourceRef: 'B-Grammatik §5.4, §8.7',
    thumbScene: 'weather-elements',
    searchTerms: "065 65 b1 präpositionen mit genitiv & dessen / deren genitiv prepositions (wegen, trotz, während, statt) & 'whose' genitiv प्रिपोजिसन (wegen, trotz, während, statt) र dessen / deren pair because of, despite, during, and instead of with genitiv — and say 'whose' in relative clauses. wegen (कारणले), trotz (भए पनि), während (बेलामा), statt (सट्टामा) सँग genitiv चलाउनुहोस्। wegen des regens · trotz der kälte · während des kurses · der mann, dessen auto ... b-grammatik §5.4, §8.7",
    colorKey: {
      aLabel: {
        en: 'Genitiv preps (wegen, trotz, während, statt)',
        ne: 'Genitiv प्रिपोजिसन (wegen, trotz, während)',
      },
      bLabel: {
        en: "Relative 'whose' (dessen / deren)",
        ne: "'जसको' जोड्ने शब्द (dessen / deren)",
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Die 6 wichtigsten Genitiv-Präpositionen',
          en: 'Master the big 6: wegen, trotz, während, (an)statt, innerhalb & außerhalb',
          ne: 'B1 का मुख्य ६ Genitiv प्रिपोजिसन: wegen, trotz, während, statt, innerhalb, außerhalb',
        },
        explain: {
          en: 'These six high-frequency prepositions take Genitiv right after them: wegen (because of), trotz (despite), während (during), (an)statt (instead of), innerhalb (within), and außerhalb (outside).',
          ne: 'यी छवटा धेरै चल्ने प्रिपोजिसनपछि सधैँ Genitiv लाग्छ: wegen (कारणले), trotz (भए पनि), während (बेलामा), (an)statt (सट्टामा), innerhalb (भित्र) र außerhalb (बाहिर)।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Wegen des Regens',
                tone: 'a',
                arrow: { en: 'because of + Genitiv', ne: 'कारणले + Genitiv' },
                pos: 'top',
                align: 'right',
              },
              { text: ' bleiben wir drinnen, aber ' },
              {
                text: 'trotz der Kälte',
                tone: 'a',
                arrow: { en: 'despite + Genitiv', ne: 'भए पनि + Genitiv' },
                align: 'left',
              },
              { text: ' gehen wir später kurz raus.' },
            ],
            gloss: {
              en: 'Because of the rain we are staying inside, but despite the cold we will step out briefly later.',
              ne: 'पानी परेकाले हामी भित्रै बस्छौँ, तर जाडो भए पनि पछि एकछिन बाहिर निस्कन्छौँ।',
            },
          },
          {
            parts: [
              {
                text: 'Während des Kurses',
                tone: 'a',
                arrow: { en: 'during + Genitiv', ne: 'बेलामा + Genitiv' },
                align: 'right',
              },
              { text: ' schalten alle das Handy stumm.' },
            ],
            gloss: {
              en: 'During the course everyone puts their phone on silent.',
              ne: 'कोर्स चलिरहेको बेलामा सबैले फोन साइलेन्ट राख्छन्।',
            },
          },
        ],
        scene: 'weather-elements',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'The big 6 B1 Genitiv prepositions in action',
            ne: 'दैनिक र परीक्षामा चाहिने ६ Genitiv प्रिपोजिसन',
          },
          headers: [
            { label: { en: 'Preposition', ne: 'प्रिपोजिसन' }, tone: 'a' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Example', ne: 'उदाहरण' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'wegen', tone: 'a' }, { text: 'because of' }, { text: 'wegen des Staus / wegen der Arbeit', tone: 'a' }],
            [{ text: 'trotz', tone: 'a' }, { text: 'in spite of / despite' }, { text: 'trotz des schlechten Wetters', tone: 'a' }],
            [{ text: 'während', tone: 'a' }, { text: 'during' }, { text: 'während der Pause / während des Essens', tone: 'a' }],
            [{ text: '(an)statt', tone: 'a' }, { text: 'instead of' }, { text: 'statt eines Kaffees trinke ich Tee', tone: 'a' }],
            [{ text: 'innerhalb / außerhalb', tone: 'a' }, { text: 'within / outside' }, { text: 'innerhalb einer Woche · außerhalb der Stadt', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Notice that when a Genitiv phrase starts the sentence, it fills Slot 1 as ONE block — so the verb stays right in Slot 2: "Wegen des Regens nehme ich den Bus", not "Wegen des Regens ich nehme den Bus."',
          ne: 'वाक्यको सुरुमा Genitiv भाग आउँदा त्यसले ठाउँ १ लिन्छ, त्यसैले भर्ब सिधै ठाउँ २ मा बस्छ: "Wegen des Regens nehme ich den Bus" भन्नुहोस्, "Wegen des Regens ich nehme..." नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Statt eines Autos', tone: 'a' },
              { text: ' nutzt Lakshmi in Berlin das Deutschlandticket.' },
            ],
            gloss: {
              en: 'Instead of a car, Lakshmi uses the Deutschlandticket in Berlin.',
              ne: 'गाडीको सट्टा लक्ष्मी बर्लिनमा डोइचल्यान्ड-टिकट चलाउँछिन्।',
            },
          },
          {
            parts: [
              { text: 'Die Firma liegt ' },
              { text: 'außerhalb des Zentrums', tone: 'a' },
              { text: ', aber man erreicht sie gut mit der S-Bahn.' },
            ],
            gloss: {
              en: 'The company is outside the center, but you can reach it easily by S-Bahn.',
              ne: 'कम्पनी सहरको मुख्य केन्द्रभन्दा बाहिर छ, तर एस-बानमा सजिलै पुगिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Wir müssen das Formular ' },
              { text: 'innerhalb eines Monats', tone: 'a' },
              { text: ' abgeben.' },
            ],
            gloss: {
              en: 'We have to submit the form within one month.',
              ne: 'हामीले एक महिनाभित्र फाराम बुझाउनुपर्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Kommt Tobias heute mit wandern?' },
            ],
            gloss: { en: 'Is Tobias coming hiking today?', ne: 'टोबियास आज सँगै हाइकिङ जान्छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Leider nicht. ' },
              { text: 'Wegen seiner Erkältung', tone: 'a' },
              { text: ' bleibt er lieber im Bett.' },
            ],
            gloss: { en: 'Unfortunately not. Because of his cold he prefers to stay in bed.', ne: 'अहँ, रुघाखोकीको कारणले ऊ ओछ्यानमै आराम गर्दै छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Alltag vs. Prüfung: wann Dativ (oder „von“) einspringt',
          en: 'Everyday Dativ fallbacks for pronouns, bare plurals & innerhalb von',
          ne: 'व्यावहारिक नियम: सर्वनाम, आर्टिकलबिनाको प्लुरल र innerhalb von मा Dativ',
        },
        explain: {
          en: 'Keep crisp Genitiv whenever an article stands in front (especially in Goethe exams!), but switch cleanly to Dativ with personal pronouns (wegen dir), bare plurals (wegen Kindern), or innerhalb von + numbers.',
          ne: 'आर्टिकल हुँदा परीक्षा र लेखाइमा सधैँ शुद्ध Genitiv नै लेख्नुहोस् (wegen des Wetters); तर सर्वनाम (wegen dir), आर्टिकल नभएको प्लुरल (trotz Problemen) वा सङ्ख्या (innerhalb von zwei Tagen) मा Dativ चलाइन्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Wegen dir',
                tone: 'a',
                arrow: { en: 'pronoun -> Dativ!', ne: 'सर्वनाम -> Dativ!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' bin ich extra länger in München geblieben!' },
            ],
            gloss: {
              en: 'Because of you I stayed longer in Munich especially!',
              ne: 'तिम्रै कारणले म म्युनिखमा अझै केही दिन बसेकी हुँ!',
            },
          },
          {
            parts: [
              { text: 'Das Paket kommt ' },
              {
                text: 'innerhalb von drei Tagen',
                tone: 'a',
                arrow: { en: 'von + Dativ Plural', ne: 'von + Dativ प्लुरल' },
                align: 'right',
              },
              { text: ' an.' },
            ],
            gloss: {
              en: 'The parcel arrives within three days.',
              ne: 'पार्सल तीन दिनभित्र आइपुग्छ।',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'When to stick with Genitiv vs. when Dativ / von steps in',
            ne: 'कहिले शुद्ध Genitiv र कहिले Dativ / von चल्छ',
          },
          headers: [
            { label: { en: 'Case', ne: 'अवस्था' } },
            { label: { en: 'Natural German', ne: 'स्वाभाविक रूप' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Article + noun (exams & writing)' }, { text: 'wegen des Unfalls · trotz der Verspätung', tone: 'a' }],
            [{ text: 'Personal pronoun' }, { text: 'wegen mir / wegen dir / wegen ihm', tone: 'a' }],
            [{ text: 'Bare plural noun (no article)' }, { text: 'trotz Kindern · wegen Problemen · wegen technischer Probleme (Gen)', tone: 'a' }],
            [{ text: 'Number + time unit' }, { text: 'innerhalb von zwei Wochen · innerhalb von zehn Minuten', tone: 'a' }],
          ],
        },
        memo: {
          en: 'In casual spoken German you will often hear "wegen dem Regen" (Dativ), and Germans understand it fine — yet in B1/B2/C1 exams, ALWAYS write "wegen des Regens" and "trotz des Wetters" for full points!',
          ne: 'बोलचालमा जर्मनहरूले कहिलेकाहीँ "wegen dem Regen" पनि भन्छन्, तर B1/B2 परीक्षा र इमेलमा पूरै अङ्क पाउन सधैँ "wegen des Regens" र "trotz des Wetters" नै लेख्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Trotz starker Müdigkeit', tone: 'a' },
              { text: ' hat Jonas die Präsentation fertig gemacht.' },
            ],
            gloss: {
              en: 'Despite strong tiredness, Jonas finished the presentation.',
              ne: 'एकदम थाकेको भए पनि जोनसले प्रेजेन्टेसन पूरा गर्‍यो।',
            },
          },
          {
            parts: [
              { text: 'Wir können das Zimmer ' },
              { text: 'innerhalb von fünf Minuten', tone: 'a' },
              { text: ' aufräumen.' },
            ],
            gloss: {
              en: 'We can tidy up the room within five minutes.',
              ne: 'हामी पाँच मिनेटभित्र कोठा मिलाउन सक्छौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Warum hat der ICE schon wieder Verspätung?' },
            ],
            gloss: { en: 'Why is the ICE train delayed again?', ne: 'आइसीइ ट्रेन फेरि किन ढिला भयो नि?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Laut Durchsage ' },
              { text: 'wegen einer Baustelle', tone: 'a' },
              { text: ', aber wir fahren ' },
              { text: 'innerhalb von zehn Minuten', tone: 'a' },
              { text: ' weiter.' },
            ],
            gloss: { en: 'According to the announcement because of construction work, but we will move on within ten minutes.', ne: 'सूचनाअनुसार निर्माण कामले गर्दा हो रे, तर दस मिनेटभित्र अगाडि बढ्छ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Relativsatz im Genitiv: dessen & deren („wessen?“)',
          en: 'Say "whose" in relative clauses with dessen (m/n) & deren (f/Pl.)',
          ne: 'Relativsatz मा "जसको/जसकी": der/das मा dessen र die/प्लुरल मा deren!',
        },
        explain: {
          en: 'Match dessen to a masculine or neuter owner before the comma, and deren to a feminine or plural owner — drop any article right after dessen/deren, and send the verb to the end!',
          ne: 'कमाअगाडिको मालिक der वा das हो भने dessen, र die वा प्लुरल हो भने deren लगाउनुहोस् — dessen/deren पछाडि अर्को आर्टिकल नराख्नुहोस् र भर्ब सिधै अन्त्यमा पठाउनुहोस्!',
        },
        heroes: [
          {
            parts: [
              { text: 'Das ist der Kollege, ' },
              {
                text: 'dessen',
                tone: 'b',
                arrow: { en: 'der owner -> dessen', ne: 'der मालिक -> dessen' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Auto vor der Tür ' },
              {
                text: 'steht',
                tone: 'b',
                arrow: { en: 'verb at end!', ne: 'भर्ब अन्त्यमा!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'That is the colleague whose car is parked in front of the door.',
              ne: 'ढोकाअगाडि गाडी राखेका सहकर्मी वहाँ नै हुनुहुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Ich kenne die Frau, ' },
              {
                text: 'deren',
                tone: 'b',
                arrow: { en: 'die owner -> deren', ne: 'die मालिक -> deren' },
                align: 'right',
              },
              { text: ' Tochter in Bonn ' },
              { text: 'studiert', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'I know the woman whose daughter studies in Bonn.',
              ne: 'जसकी छोरी बोनमा पढ्छिन्, म ती महिलालाई चिन्छु।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Look ONLY at the owner before the comma to pick dessen vs. deren!',
            ne: 'dessen कि deren छान्न कमाअगाडिको मालिक मात्र हेर्नुहोस्!',
          },
          headers: [
            { label: { en: 'Owner before comma', ne: 'कमाअघिको मालिक' } },
            { label: { en: 'Whose', ne: 'जसको / जसकी' }, tone: 'b' },
            { label: { en: 'Example (no article after!)', ne: 'उदाहरण (आर्टिकल छैन!)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'der Mann (m)' }, { text: ', dessen', tone: 'b' }, { text: 'der Mann, dessen Tochter Ärztin ist.', tone: 'b' }],
            [{ text: 'das Kind (n)' }, { text: ', dessen', tone: 'b' }, { text: 'das Kind, dessen Fahrrad neu ist.', tone: 'b' }],
            [{ text: 'die Frau (f)' }, { text: ', deren', tone: 'b' }, { text: 'die Frau, deren Mann aus Nepal kommt.', tone: 'b' }],
            [{ text: 'die Nachbarn (Pl.)' }, { text: ', deren', tone: 'b' }, { text: 'die Nachbarn, deren Hund so lieb ist.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Think of dessen/deren as Nepali "जसको / जसकी"! Crucial trick: the noun AFTER dessen/deren does NOT pick the form — only the owner BEFORE the comma does! Say "der Mann, dessen Tochter...", NOT "deren Tochter."',
          ne: 'dessen र deren ठ्याक्कै नेपालीको "जसको / जसकी" हो! मुख्य ट्रिक: पछाडिको नाउन होइन, कमाअगाडिको मालिक हेर्नुहोस् — der Mann पुल्लिङ्ग भएकाले "der Mann, dessen Tochter..." हुन्छ, "deren Tochter" होइन!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Das sind die Freunde, ' },
              { text: 'deren', tone: 'b' },
              { text: ' Wohnung wir letztes Wochenende ' },
              { text: 'gestrichen haben', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Those are the friends whose apartment we painted last weekend.',
              ne: 'अस्ति विकेन्डमा हामीले रङ लगाइदिएको फ्ल्याटका साथीहरू यिनीहरू हुन्।',
            },
          },
          {
            parts: [
              { text: 'Frau Weber, ' },
              { text: 'deren', tone: 'b' },
              { text: ' Kurse immer ausgebucht ' },
              { text: 'sind', tone: 'b' },
              { text: ', unterrichtet auch B2.' },
            ],
            gloss: {
              en: 'Ms. Weber, whose courses are always booked out, also teaches B2.',
              ne: 'जसको कोर्स सधैँ भरिभराउ हुन्छ, ती श्रीमती वेबरले B2 पनि पढाउनुहुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Das ist das Restaurant, ' },
              { text: 'dessen', tone: 'b' },
              { text: ' Küche alle ' },
              { text: 'loben', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'That is the restaurant whose kitchen everyone praises.',
              ne: 'सबैले खानाको तारिफ गर्ने रेस्टुरेन्ट यही हो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Kennst du Herrn Klein aus dem dritten Stock?' },
            ],
            gloss: { en: 'Do you know Mr. Klein from the third floor?', ne: 'तिमीले तेस्रो तलाका श्री क्लाइनलाई चिन्छौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja! Das ist doch der Nachbar, ' },
              { text: 'dessen', tone: 'b' },
              { text: ' Balkon immer voller Blumen ' },
              { text: 'ist', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: 'Yes! That’s the neighbor whose balcony is always full of flowers.', ne: 'अँ! जसको बाल्कोनी सधैँ फूलै फूलले भरिएको हुन्छ, तिनै छिमेकी हुन् नि।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Pair the big 6 prepositions wegen, trotz, während, statt/anstatt, innerhalb, and außerhalb with Genitiv (wegen des Regens, trotz der Kälte, während des Kurses).',
        'Keep Genitiv with articles in exams, and switch cleanly to Dativ with personal pronouns or innerhalb von + numbers (wegen dir, innerhalb von drei Tagen).',
        'Build "whose" relative clauses with dessen for der/das owners and deren for die/plural owners with NO article after them (die Frau, deren Tochter Ärztin ist).',
      ],
      ne: [
        'wegen, trotz, während, statt/anstatt, innerhalb र außerhalb सँग Genitiv चलाउनुहोस् (wegen des Regens, trotz der Kälte, während des Kurses)।',
        'परीक्षामा आर्टिकल हुँदा शुद्ध Genitiv नै लेख्नुहोस्, अनि सर्वनाम वा सङ्ख्यासँग सजिलै Dativ चलाउनुहोस् (wegen dir, innerhalb von drei Tagen)।',
        '"जसको" भन्न der/das मालिकमा dessen र die/प्लुरल मालिकमा deren लगाउनुहोस्, र पछि आर्टिकल नराख्नुहोस् (die Frau, deren Tochter Ärztin ist)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose the right Genitiv phrase or dessen/deren', ne: 'सही Genitiv वा dessen/deren छान्नुहोस्' },
        instruction: { en: 'Check the gender of the noun (or the owner before the comma).', ne: 'नाउनको जेन्डर (वा कमाअघिको मालिक) हेरेर सही रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Wegen',
          options: ['des Wetters', 'der Wetters', 'das Wetter'],
          circled: 'des Wetters',
          after: 'fällt das Picknick aus.',
        },
        slashItems: [
          { id: '065-s1', before: 'Trotz', options: ['des Kälte', 'der Kälte', 'die Kälte'], correct: 'der Kälte', after: 'gehen wir spazieren.' },
          { id: '065-s2', before: 'Während', options: ['des Films', 'der Films', 'das Film'], correct: 'des Films', after: 'spricht niemand im Kino.' },
          { id: '065-s3', before: 'Das ist der Kollege,', options: ['dessen', 'deren'], correct: 'dessen', after: 'Schwester in Zürich lebt.' },
          { id: '065-s4', before: 'Das sind die Nachbarn,', options: ['dessen', 'deren'], correct: 'deren', after: 'Kinder im Hof spielen.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Complete the Genitiv preposition phrases', ne: 'Genitiv प्रिपोजिसनपछिको भाग पूरा गर्नुहोस्' },
        instruction: { en: 'Put the noun in brackets into crisp Genitiv after the preposition.', ne: 'प्रिपोजिसनपछिको शब्दलाई शुद्ध Genitiv मा लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Wegen',
          cue: 'der Stau',
          answer: 'des Staus',
          after: 'kommen wir zehn Minuten später.',
        },
        transformItems: [
          {
            id: '065-t1',
            before: 'Trotz',
            cue: 'der Regen',
            accepted: ['des Regens'],
            displayAnswer: 'des Regens',
            after: 'fährt Lena mit dem Fahrrad.',
          },
          {
            id: '065-t2',
            before: 'Während',
            cue: 'die Pause',
            accepted: ['der Pause'],
            displayAnswer: 'der Pause',
            after: 'trinken wir zusammen einen Tee.',
          },
          {
            id: '065-t3',
            before: 'Statt',
            cue: 'ein Kaffee',
            accepted: ['eines Kaffees'],
            displayAnswer: 'eines Kaffees',
            after: 'bestellt Mia heute ein Wasser.',
          },
          {
            id: '065-t4',
            before: 'Sie wohnen außerhalb',
            cue: 'die Stadt',
            accepted: ['der Stadt'],
            displayAnswer: 'der Stadt',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build "whose" clauses with dessen & deren', ne: 'dessen र deren बाट "जसको" वाक्य बनाउनुहोस्' },
        instruction: { en: 'Connect with dessen or deren (no article after!) and send the verb to the end.', ne: 'dessen वा deren राख्नुहोस् (पछि आर्टिकल नराखी!) र भर्ब अन्त्यमा पठाउनुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Das ist der Lehrer,',
          cue: 'sein Unterricht / ist / sehr spannend',
          answer: 'dessen Unterricht sehr spannend ist',
          after: '.',
        },
        transformItems: [
          {
            id: '065-t5',
            before: 'Hier wohnt die Ärztin,',
            cue: 'ihre Praxis / liegt / am Marktplatz',
            accepted: ['deren Praxis am Marktplatz liegt'],
            displayAnswer: 'deren Praxis am Marktplatz liegt',
            after: '.',
          },
          {
            id: '065-t6',
            before: 'Das ist der Freund,',
            cue: 'sein Bruder / arbeitet / in Hamburg',
            accepted: ['dessen Bruder in Hamburg arbeitet'],
            displayAnswer: 'dessen Bruder in Hamburg arbeitet',
            after: '.',
          },
          {
            id: '065-t7',
            before: 'Das ist das Kind,',
            cue: 'sein Ball / liegt / im Garten',
            accepted: ['dessen Ball im Garten liegt'],
            displayAnswer: 'dessen Ball im Garten liegt',
            after: '.',
          },
          {
            id: '065-t8',
            before: 'Ich kenne die Studierenden,',
            cue: 'ihr Projekt / hat / einen Preis gewonnen',
            accepted: ['deren Projekt einen Preis gewonnen hat'],
            displayAnswer: 'deren Projekt einen Preis gewonnen hat',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '065-own',
      cue: {
        en: 'Write one German sentence using a Genitiv preposition (wegen, trotz, während, statt, innerhalb, außerhalb) OR a "whose" clause with dessen/deren.',
        ne: 'Genitiv प्रिपोजिसन (wegen, trotz, während, statt, innerhalb, außerhalb) वा dessen/deren प्रयोग गरी एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Wegen des starken Regens bleiben wir heute Abend zu Hause.',
      placeholder: {
        en: 'e.g. Trotz des Wetters ... / Das ist der Freund, dessen ...',
        ne: 'जस्तै: Trotz des Wetters ... / Das ist der Freund, dessen ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:wegen|trotz|statt|anstatt|innerhalb|außerhalb|ausserhalb|dessen|deren|waehrend)\\b|während'],
          ['\\b(?:des|der|eines|einer|keines|keiner|meines|meiner|deines|deiner|seines|seiner|ihres|ihrer|unseres|unserer|eures|eurer|dieses|dieser|mir|dir|ihm|ihr|uns|von|bin|bist|ist|sind|hat|haben|hatte|hatten|war|waren|liegt|steht|arbeitet|wohnt|kommt|studiert|lebt|spielt|fährt|fahre|macht|bleibe|bleibt|lernt|spricht|trinke|trinkt|esse|isst|gehe|geht|nehme|nimmt|kaufe|kauft|lese|liest|schreibe|schreibt|helfe|hilft|kenne|kennt|mag|liebt|liebe|lobt|loben|gefällt|gehört|gewonnen|gestrichen|ausgebucht)\\b|schläft'],
        ],
        minWords: 5,
        hint: {
          en: 'Use wegen/trotz/während/statt/innerhalb/außerhalb + Genitiv (des/der/eines/einer) OR ", dessen/deren ..." with the verb at the end.',
          ne: 'wegen/trotz/während/statt/innerhalb/außerhalb पछि Genitiv (des/der/eines/einer) वा ", dessen/deren ..." प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Sharp B1/B2 grammar! Both case and structure look rock-solid.',
          ne: 'कस्तो सफा B1/B2 व्याकरण! केस र वाक्य संरचना दुवै मिल्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 066 — n-Deklination maskuliner Nomen
  // =========================================================================
  {
    id: '066',
    number: 66,
    sectionId: 6,
    stage: 3,
    cefr: 'B1',
    deTitle: 'n-Deklination maskuliner Nomen',
    enTitle: 'Masculine nouns that add -(e)n everywhere except Nominativ',
    neTitle: '-n थपिने विशेष शब्दहरू (der Kollege -> den Kollegen)',
    enSubtitle: 'Spot the fixed group of masculine living-being nouns (der Kollege, der Mensch, der Kunde) that add -(e)n in Akk/Dat/Gen.',
    neSubtitle: 'der Kollege, der Mensch, der Nachbar जस्ता शब्दमा Nominativ सिंगुलर बाहेक सबै केसमा -(e)n थपिन्छ।',
    patternPreview: 'der Kollege -> den/dem/des Kollegen · der Name -> des Namens · das Herz',
    sourceRef: 'B-Grammatik §2.3, C-Grammatik §2.1.3',
    thumbScene: 'office-desk',
    searchTerms: '066 66 b1 n-deklination maskuliner nomen masculine nouns that add -(e)n everywhere except nominativ -n थपिने विशेष शब्दहरू (der kollege -> den kollegen) spot the fixed group of masculine living-being nouns (der kollege, der mensch, der kunde) that add -(e)n in akk/dat/gen. der kollege, der mensch, der nachbar जस्ता शब्दमा nominativ सिंगुलर बाहेक सबै केसमा -(e)n थपिन्छ। der kollege -> den/dem/des kollegen · der name -> des namens · das herz b-grammatik §2.3, c-grammatik §2.1.3',
    colorKey: {
      aLabel: {
        en: 'Living-being masc endings (-e, -ent, -ist, -oge)',
        ne: 'चिन्ने ट्रिक (-e, -ent, -ist, -oge)',
      },
      bLabel: {
        en: 'Add -(e)n in Akk, Dat & Gen (and special -ns)',
        ne: 'Akk, Dat र Gen मा -(e)n थप्ने',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Wer gehört zur n-Deklination? (Erkennungstrick!)',
          en: 'How to spot the n-Deklination club: masculine living-being endings',
          ne: 'n-Deklination शब्द चिन्ने सजिलो ट्रिक (-e, -ent, -ist, -oge र केही खास शब्द)',
        },
        explain: {
          en: 'Almost every n-Deklination noun is a MASCULINE living being (person or animal) ending in -e (der Kollege, der Kunde, der Junge, der Löwe) or in international endings like -ent, -ant, -ist, -oge (der Student, der Patient, der Polizist, der Biologe) — plus der Mensch, der Herr, der Nachbar, and der Architekt.',
          ne: 'यो समूहका प्रायः सबै शब्द सजीव प्राणी (मान्छे वा जनावर) जनाउने पुल्लिङ्ग नाउन हुन्: -e मा टुङ्गिने (der Kollege, der Kunde, der Junge), -ent/-ant/-ist/-oge मा टुङ्गिने (der Student, der Patient, der Polizist, der Biologe) अनि der Mensch, der Herr, der Nachbar र der Architekt।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der ' },
              {
                text: 'Kollege',
                tone: 'a',
                arrow: { en: 'masc person in -e', ne: '-e पुल्लिङ्ग व्यक्ति' },
                pos: 'top',
                align: 'right',
              },
              { text: ' spricht mit dem ' },
              {
                text: 'Kunden',
                tone: 'b',
                arrow: { en: 'Dativ -> +n!', ne: 'Dativ मा +n!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The colleague is speaking with the customer.',
              ne: 'सहकर्मी ग्राहकसँग कुरा गर्दै हुनुहुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Ein ' },
              {
                text: 'Journalist',
                tone: 'a',
                arrow: { en: '-ist ending', ne: '-ist अन्त्य' },
                align: 'right',
              },
              { text: ' interviewt einen ' },
              {
                text: 'Biologen',
                tone: 'b',
                arrow: { en: 'Akk -> +n!', ne: 'Akk मा +n!' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'A journalist is interviewing a biologist.',
              ne: 'एक पत्रकारले बायोलोजिस्टको इन्टरभ्यू लिँदै छन्।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Four easy groups to recognize n-Deklination nouns',
            ne: 'n-Deklination चिन्ने ४ सजिला समूह',
          },
          headers: [
            { label: { en: 'Ending / Group', ne: 'अन्त्य / समूह' }, tone: 'a' },
            { label: { en: 'High-frequency examples', ne: 'धेरै चल्ने उदाहरणहरू' } },
          ],
          rows: [
            [{ text: 'Masc people/animals in -e', tone: 'a' }, { text: 'der Kollege · der Kunde · der Junge · der Experte · der Franzose · der Löwe' }],
            [{ text: 'Ends in -ent / -ant / -and', tone: 'a' }, { text: 'der Student · der Patient · der Präsident · der Praktikant · der Doktorand' }],
            [{ text: 'Ends in -ist / -oge / -at / -graf', tone: 'a' }, { text: 'der Polizist · der Journalist · der Tourist · der Biologe · der Fotograf · der Automat' }],
            [{ text: 'Essential short list', tone: 'a' }, { text: 'der Mensch · der Herr · der Nachbar · der Bauer · der Architekt · der Held' }],
          ],
        },
        memo: {
          en: 'Important check: feminine nouns NEVER belong to n-Deklination (die Kollegin, die Studentin stay untouched in singular)! And ordinary masculine nouns like der Lehrer, der Arzt, or der Freund do NOT take -(e)n either.',
          ne: 'ध्यान दिनुहोस्: स्त्रीलिङ्ग नाउनमा (die Kollegin, die Studentin) कहिल्यै n-Deklination लाग्दैन! अनि der Lehrer, der Arzt वा der Freund जस्ता सामान्य पुल्लिङ्ग नाउनमा पनि -n थपिँदैन।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi kennt einen ' },
              { text: 'Franzosen', tone: 'b' },
              { text: ', der super Gitarre spielt.' },
            ],
            gloss: {
              en: 'Lakshmi knows a Frenchman who plays guitar brilliantly.',
              ne: 'लक्ष्मीले गज्जब गितार बजाउने एक फ्रेन्च साथीलाई चिन्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Der ' },
              { text: 'Polizist', tone: 'a' },
              { text: ' zeigt dem ' },
              { text: 'Touristen', tone: 'b' },
              { text: ' den Weg.' },
            ],
            gloss: {
              en: 'The police officer shows the tourist the way.',
              ne: 'प्रहरीले पर्यटकलाई बाटो देखाइदिँदै छन्।',
            },
          },
          {
            parts: [
              { text: 'Am Bahnhof kaufe ich mein Ticket am ' },
              { text: 'Automaten', tone: 'b' },
              { text: ' mit Karte.' },
            ],
            gloss: {
              en: 'At the station I buy my ticket at the machine by card.',
              ne: 'स्टेसनमा म टिकट मेसिनबाट कार्डले टिकट किन्छु।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Hast du heute schon mit dem neuen ' },
              { text: 'Praktikanten', tone: 'b' },
              { text: ' gesprochen?' },
            ],
            gloss: { en: 'Have you spoken with the new intern today already?', ne: 'आज नयाँ इन्टर्नसँग कुरा गर्‍यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja! Und ich habe ihn auch schon unserem ' },
              { text: 'Kollegen', tone: 'b' },
              { text: ' Jonas vorgestellt.' },
            ],
            gloss: { en: 'Yes! And I already introduced him to our colleague Jonas too.', ne: 'अँ! अनि मैले उनलाई हाम्रो सहकर्मी जोनससँग पनि चिनाइसकेँ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Nur Nominativ Singular bleibt normal — sonst immer -(e)n!',
          en: 'Stay bare ONLY in Nominativ singular; add -(e)n in Akk, Dat & Gen!',
          ne: 'Nominativ सिंगुलरमा मात्र साधारण — Akk, Dat र Gen सबैमा -(e)n थप्नुहोस्!',
        },
        explain: {
          en: 'Keep the base noun ONLY in Nominativ singular (der Kollege, der Student); in Akkusativ, Dativ, AND Genitiv singular, attach -n (after -e/-r) or -en directly to the noun — with NO -s in Genitiv!',
          ne: 'Nominativ सिंगुलरमा मात्र मूल शब्द रहन्छ (der Kollege, der Student); अरू सबै केस (Akkusativ, Dativ र Genitiv सिंगुलर) मा नाउनमै सीधा -n वा -en जोडिन्छ — Genitiv मा -s लाग्दैन!',
        },
        heroes: [
          {
            parts: [
              { text: 'Die Ärztin untersucht den ' },
              {
                text: 'Patienten',
                tone: 'b',
                arrow: { en: 'Akk sg -> +en!', ne: 'Akk सिंगुलर -> +en!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' und spricht mit ' },
              {
                text: 'Herrn Klein',
                tone: 'b',
                arrow: { en: 'Herr -> Herrn!', ne: 'एकवचनमा Herrn!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The doctor examines the patient and speaks with Mr. Klein.',
              ne: 'डाक्टरले बिरामीको जाँच गर्छिन् अनि श्री क्लाइनसँग कुरा गर्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Hier ist die E-Mail ' },
              {
                text: 'des Experten',
                tone: 'b',
                arrow: { en: 'Gen -> -n (no -s!)', ne: 'Gen -> -n (-s छैन!)' },
                align: 'right',
              },
              { text: ', und hier ist die Nummer ' },
              {
                text: 'meines Nachbarn',
                tone: 'b',
                arrow: { en: 'Nachbar -> Nachbarn', ne: 'अन्त्यमा -n थपिन्छ' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Here is the expert’s email, and here is my neighbor’s number.',
              ne: 'यो विज्ञको इमेल हो, अनि यो मेरो छिमेकीको नम्बर हो।',
            },
          },
        ],
        scene: 'doctor-clinic',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Full singular pattern — notice NO "-s" in Genitiv!',
            ne: 'सिंगुलरका चारै केस — Genitiv मा "-s" नथप्नुहोस्!',
          },
          headers: [
            { label: { en: 'Case', ne: 'केस' } },
            { label: { en: 'der Kollege (-n)', ne: 'der Kollege (-n रूप)' }, tone: 'b' },
            { label: { en: 'der Student (-en)', ne: 'der Student (-en रूप)' }, tone: 'b' },
            { label: { en: 'der Herr / Nachbar', ne: 'der Herr / Nachbar रूप' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Nominativ' }, { text: 'der Kollege' }, { text: 'der Student' }, { text: 'der Herr / der Nachbar' }],
            [{ text: 'Akkusativ' }, { text: 'den Kollegen', tone: 'b' }, { text: 'den Studenten', tone: 'b' }, { text: 'den Herrn / den Nachbarn', tone: 'b' }],
            [{ text: 'Dativ' }, { text: 'dem Kollegen', tone: 'b' }, { text: 'dem Studenten', tone: 'b' }, { text: 'dem Herrn / dem Nachbarn', tone: 'b' }],
            [{ text: 'Genitiv' }, { text: 'des Kollegen', tone: 'b' }, { text: 'des Studenten', tone: 'b' }, { text: 'des Herrn / des Nachbarn', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Email essential! When addressing a man in Akkusativ or Dativ ("Ich schreibe Herrn Weber" / "Grüße an Herrn Klein"), ALWAYS use "Herrn" (1 n) in singular — "Herren" is plural ("Sehr geehrte Damen und Herren")!',
          ne: 'इमेल र अफिसको लागि अति जरुरी! एकजना पुरुषलाई Akkusativ वा Dativ मा लेख्दा सधैँ "Herrn" हुन्छ ("Ich frage Herrn Klein") — "Herren" चाहिँ प्लुरल हो ("Sehr geehrte Damen und Herren")!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wir helfen unserem ' },
              { text: 'Nachbarn', tone: 'b' },
              { text: ' beim Tragen der Kisten.' },
            ],
            gloss: {
              en: 'We are helping our neighbor carry the boxes.',
              ne: 'हामी हाम्रो छिमेकीलाई बाकस बोक्न सघाउँदै छौँ।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi hat ' },
              { text: 'einen netten Menschen', tone: 'b' },
              { text: ' im Zug kennengelernt.' },
            ],
            gloss: {
              en: 'Lakshmi met a nice person on the train.',
              ne: 'लक्ष्मीले ट्रेनमा एकजना असल मान्छे चिनिन्।',
            },
          },
          {
            parts: [
              { text: 'Das ist der Ausweis ' },
              { text: 'des Studenten', tone: 'b' },
              { text: ' aus Nepal.' },
            ],
            gloss: {
              en: 'That is the ID card of the student from Nepal.',
              ne: 'यो नेपालबाट आएका विद्यार्थीको परिचयपत्र हो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Kann ich kurz ' },
              { text: 'Herrn', tone: 'b' },
              { text: ' Bauer sprechen?' },
            ],
            gloss: { en: 'Can I briefly speak with Mr. Bauer?', ne: 'म एकछिन श्री बाउरसँग कुरा गर्न सक्छु?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Einen Moment, er hat gerade noch einen ' },
              { text: 'Patienten', tone: 'b' },
              { text: ' im Behandlungszimmer.' },
            ],
            gloss: { en: 'One moment, he still has a patient in the examination room right now.', ne: 'एकैछिन है, वहाँको जाँच कोठामा अहिले एकजना बिरामी हुनुहुन्छ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Bonusgruppe mit „-ns“ im Genitiv (Name, Gedanke, Herz) & Singular vs. Plural',
          en: 'Tiny -ns Genitiv group (des Namens, des Herzens) & spotting singular vs. plural',
          ne: 'Genitiv मा -ns लाग्ने साना अपवाद (des Namens, des Herzens) र सिंगुलर चिन्ने तरिका',
        },
        explain: {
          en: 'A tiny group of non-living nouns (der Name, der Gedanke, der Buchstabe, and neuter das Herz) takes -ns in Genitiv — and with any n-Deklination noun, check the ARTICLE (einem vs. den) to tell singular from plural!',
          ne: 'der Name, der Gedanke, der Buchstabe र नपुंसकलिङ्ग das Herz को Genitiv मा -ns लाग्छ (des Namens, des Herzens); अनि "mit einem Kollegen" एकजना हो कि धेरैजना भनेर अगाडिको आर्टिकलबाट चिनिन्छ!',
        },
        heroes: [
          {
            parts: [
              { text: 'Die Schreibweise ' },
              {
                text: 'des Namens',
                tone: 'b',
                arrow: { en: 'Name -> des Namens!', ne: 'Name मा des Namens!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' und der Klang ' },
              {
                text: 'des Buchstabens',
                tone: 'b',
                arrow: { en: 'special -ns Genitiv', ne: 'विशेष -ns Genitiv' },
                align: 'left',
              },
              { text: ' sind ganz einfach.' },
            ],
            gloss: {
              en: 'The spelling of the name and the sound of the letter are very simple.',
              ne: 'नामको हिज्जे र अक्षरको उच्चारण एकदम सजिलो छ।',
            },
          },
          {
            parts: [
              { text: 'Ich spreche mit ' },
              {
                text: 'einem Kollegen',
                tone: 'b',
                arrow: { en: 'einem = 1 person!', ne: 'einem = एकजना मात्र!' },
                align: 'right',
              },
              { text: ', nicht mit ' },
              {
                text: 'allen Kollegen',
                tone: 'a',
                arrow: { en: 'allen = plural', ne: 'allen = धेरैजना' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I am speaking with one colleague, not with all colleagues.',
              ne: 'म एकजना सहकर्मीसँग कुरा गर्दै छु, सबै सहकर्मीसँग होइन।',
            },
          },
        ],
        scene: 'meeting-board',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'The tiny -ns Genitiv bonus group (memorize these 4!)',
            ne: 'Genitiv मा -ns थपिने ४ विशेष शब्दहरू',
          },
          headers: [
            { label: { en: 'Nominativ', ne: 'Nominativ रूप' } },
            { label: { en: 'Akkusativ / Dativ', ne: 'Akkusativ / Dativ रूप' }, tone: 'b' },
            { label: { en: 'Genitiv (-ns!)', ne: 'Genitiv रूप (-ns!)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'der Name' }, { text: 'den Namen / dem Namen', tone: 'b' }, { text: 'des Namens', tone: 'b' }],
            [{ text: 'der Gedanke' }, { text: 'den Gedanken / dem Gedanken', tone: 'b' }, { text: 'des Gedankens', tone: 'b' }],
            [{ text: 'der Buchstabe' }, { text: 'den Buchstaben / dem Buchstaben', tone: 'b' }, { text: 'des Buchstabens', tone: 'b' }],
            [{ text: 'das Herz (neuter!)' }, { text: 'das Herz / dem Herzen', tone: 'b' }, { text: 'des Herzens', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Why does German say "mit einem Kollegen" for ONE colleague? Because it is an n-Deklination noun! Always check the article (einem/dem = singular, den/vielen = plural) to know if it is one person or many.',
          ne: 'धेरैजना झुक्किन्छन्: "एकजना सहकर्मीसँग" भन्दा पनि किन "mit einem Kollegen" हुन्छ? किनकि Kollege n-Deklination शब्द हो! अगाडिको आर्टिकल हेर्नुहोस्: einem/dem = एकजना, den/vielen = धेरैजना।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Danke von ganzem ' },
              { text: 'Herzen', tone: 'b' },
              { text: ' für deine tolle Unterstützung!' },
            ],
            gloss: {
              en: 'Thank you from the bottom of my heart for your wonderful support!',
              ne: 'तिम्रो अमूल्य सहयोगको लागि मनैदेखि धन्यवाद!',
            },
          },
          {
            parts: [
              { text: 'Entschuldigung, ich habe deinen ' },
              { text: 'Namen', tone: 'b' },
              { text: ' gerade vergessen.' },
            ],
            gloss: {
              en: 'Sorry, I just forgot your name.',
              ne: 'सरी है, मैले भर्खरै तिम्रो नाम बिर्सेँ।',
            },
          },
          {
            parts: [
              { text: 'Tobias hatte gestern einen wirklich guten ' },
              { text: 'Gedanken', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Tobias had a really good thought yesterday.',
              ne: 'टोबियासको दिमागमा हिजो एउटा एकदमै राम्रो विचार आयो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Soll ich meinen ' },
              { text: 'Namen', tone: 'b' },
              { text: ' noch einmal buchstabieren?' },
            ],
            gloss: { en: 'Should I spell my name once more?', ne: 'मेरो नाम फेरि एकचोटि स्पेलिङ गरिदिऊँ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Gern, vor allem den letzten ' },
              { text: 'Buchstaben', tone: 'b' },
              { text: ', bitte!' },
            ],
            gloss: { en: 'Please do, especially the last letter!', ne: 'अँ भन्नुस् न, खासगरी अन्तिम अक्षर!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Spot n-Deklination nouns by their masculine living-being endings -e, -ent, -ant, -ist, -oge, plus der Mensch, der Herr, and der Nachbar (der Kollege, der Student, der Patient).',
        'Add -n or -en directly onto the noun in Akkusativ, Dativ, AND Genitiv singular — with no extra -s in Genitiv (den Kollegen, mit dem Nachbarn, des Studenten).',
        'Memorize the tiny -ns Genitiv group — Name, Gedanke, Buchstabe, Herz — and check the article for singular vs. plural (des Namens, mit einem Kollegen).',
      ],
      ne: [
        '-e, -ent, -ant, -ist, -oge मा टुङ्गिने सजीव पुल्लिङ्ग नाउन र der Mensch, der Herr, der Nachbar लाई n-Deklination भनिन्छ (der Kollege, der Student, der Patient)।',
        'यिनमा Nominativ सिंगुलर बाहेक Akkusativ, Dativ र Genitiv सबैमा सीधा -n वा -en थपिन्छ, Genitiv मा -s लाग्दैन (den Kollegen, mit dem Nachbarn, des Studenten)।',
        'Name -> des Namens, Gedanke -> des Gedankens र das Herz -> des Herzens याद राख्नुहोस्, र सिंगुलर/प्लुरल आर्टिकलबाट चिन्नुहोस् (mit einem Kollegen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right n-Deklination form', ne: 'सही n-Deklination रूप छान्नुहोस्' },
        instruction: { en: 'Check whether the noun is Nominativ singular (base form) or Akk/Dat/Gen (add -(e)n!).', ne: 'नाउन Nominativ सिंगुलर (मूल रूप) हो कि Akk/Dat/Gen (-(e)n थप्ने) हो हेरेर छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich frage meinen',
          options: ['Kollege', 'Kollegen'],
          circled: 'Kollegen',
          after: 'aus der IT-Abteilung.',
        },
        slashItems: [
          { id: '066-s1', before: 'Der neue', options: ['Student', 'Studenten'], correct: 'Student', after: 'kommt aus Kathmandu.' },
          { id: '066-s2', before: 'Die Ärztin ruft den nächsten', options: ['Patient', 'Patienten'], correct: 'Patienten', after: 'auf.' },
          { id: '066-s3', before: 'Ich habe eine Frage an', options: ['Herr', 'Herrn', 'Herren'], correct: 'Herrn', after: 'Klein.' },
          { id: '066-s4', before: 'Das ist die Telefonnummer des', options: ['Kundes', 'Kunden', 'Kundens'], correct: 'Kunden', after: '.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Add -(e)n (or -ns) in Akk, Dat & Gen', ne: 'Akk, Dat र Gen मा -(e)n (वा -ns) थप्नुहोस्' },
        instruction: { en: 'Type the correctly declined singular noun from the cue.', ne: 'दिएको नाउनको सही सिंगुलर रूप लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Wir sprechen mit dem',
          cue: 'der Nachbar',
          answer: 'Nachbarn',
          after: '.',
        },
        transformItems: [
          {
            id: '066-t1',
            before: 'Lakshmi kennt einen sehr netten',
            cue: 'der Mensch',
            accepted: ['Menschen'],
            displayAnswer: 'Menschen',
            after: 'aus Köln.',
          },
          {
            id: '066-t2',
            before: 'Ich schicke dem',
            cue: 'der Experte',
            accepted: ['Experten'],
            displayAnswer: 'Experten',
            after: 'heute noch die Daten.',
          },
          {
            id: '066-t3',
            before: 'Kennst du die Bedeutung dieses',
            cue: 'der Name (Genitiv)',
            accepted: ['Namens'],
            displayAnswer: 'Namens',
            after: '?',
          },
          {
            id: '066-t4',
            before: 'Ich danke dir von ganzem',
            cue: 'das Herz (Dativ)',
            accepted: ['Herzen'],
            displayAnswer: 'Herzen',
            after: '!',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Spot real n-Deklination vs. normal nouns', ne: 'n-Deklination र सामान्य नाउन छुट्याउनुहोस्' },
        instruction: { en: 'Be careful: feminine nouns and regular nouns like Lehrer/Freund do NOT add -(e)n!', ne: 'होसियार: स्त्रीलिङ्ग नाउन र Lehrer/Freund जस्ता सामान्य शब्दमा -(e)n थपिँदैन!' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich helfe meiner',
          options: ['Kollegin', 'Kolleginnen'],
          circled: 'Kollegin',
          after: 'bei der Präsentation.',
        },
        slashItems: [
          { id: '066-s5', before: 'Jonas besucht heute seinen', options: ['Freund', 'Freunden'], correct: 'Freund', after: 'in Bonn.' },
          { id: '066-s6', before: 'Wir haben einen bekannten', options: ['Journalist', 'Journalisten'], correct: 'Journalisten', after: 'eingeladen.' },
          { id: '066-s7', before: 'Im Zoo beobachten die Kinder den', options: ['Löwe', 'Löwen'], correct: 'Löwen', after: '.' },
          { id: '066-s8', before: 'Ich habe den', options: ['Name', 'Namen', 'Namens'], correct: 'Namen', after: 'des Restaurants leider vergessen.' },
        ],
      },
    ],
    yourTurn: {
      id: '066-own',
      cue: {
        en: 'Write one German sentence using an n-Deklination noun in Akkusativ, Dativ, or Genitiv (e.g. den/dem/einen/einem Kollegen, Studenten, Nachbarn, Patienten, Kunden, Menschen, Herrn, or Namen).',
        ne: 'Akkusativ, Dativ वा Genitiv मा कुनै n-Deklination नाउन (जस्तै Kollegen, Studenten, Nachbarn, Patienten, Kunden, Menschen, Herrn वा Namen) राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich spreche heute Nachmittag mit meinem Kollegen über das neue Projekt.',
      placeholder: {
        en: 'e.g. Ich helfe meinem Nachbarn ... / Ich frage den Kollegen ...',
        ne: 'जस्तै: Ich helfe meinem Nachbarn ... / Ich frage den Kollegen ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:Kollegen|Studenten|Patienten|Kunden|Nachbarn|Menschen|Herrn|Experten|Jungen|Praktikanten|Journalisten|Polizisten|Biologen|Touristen|Architekten|Präsidenten|Doktoranden|Fotografen|Automaten|Franzosen|Löwen|Bauern|Helden|Namen|Namens|Gedanken|Gedankens|Buchstaben|Buchstabens|Herzen|Herzens|Bären|Elefanten|Affen|Piloten|Spezialisten|Kandidaten|Assistenten|Psychologen|Kommilitonen)\\b'],
          ['\\b(?:den|dem|des|einen|einem|eines|keinen|keinem|keines|meinen|meinem|meines|deinen|deinem|deines|unseren|unserem|seinen|seinem|ihren|ihrem|euren|eurem|diesen|diesem|dieses|am|beim|zum|vom|mit|von|bei|an|für|ganzem|herrn)\\b'],
        ],
        minWords: 5,
        hint: {
          en: 'Pair an Akkusativ, Dativ, or Genitiv article (den/dem/einen/einem/meinem) with an n-Deklination noun ending in -(e)n (like Kollegen, Nachbarn, Studenten, Herrn, Namen).',
          ne: 'den/dem/einen/einem/meinem पछि -(e)n थपिएको शब्द (जस्तै Kollegen, Nachbarn, Studenten, Herrn वा Namen) राख्नुहोस्।',
        },
        success: {
          en: 'Flawless n-Deklination! Most learners forget that -n — you nailed it.',
          ne: 'ठ्याक्कै मिल्यो! धेरैले बिर्सिने -n अन्त्य तपाईँले सफासँग मिलाउनुभयो।',
        },
      },
    },
  },
]
