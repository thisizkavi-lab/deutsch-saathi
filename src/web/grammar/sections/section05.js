// German Essential Grammar — Section 05 (Chapters 046–056)
// Nebensätze, Konnektoren, Vergleiche & Konjunktiv II

export const chapters = [
  // =========================================================================
  // CHAPTER 046 — Hauptsatz-Konnektoren: und, oder, aber, denn, sondern
  // =========================================================================
  {
    id: '046',
    number: 46,
    sectionId: 5,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Hauptsatz-Konnektoren: und, oder, aber, denn, sondern',
    enTitle: 'Position-0 linkers that keep normal word order',
    neTitle: 'वाक्यक्रम नबदली जोड्ने ५ शब्द: und, oder, aber, denn, sondern',
    enSubtitle: 'Link two full sentences with ADUSO (aber, denn, und, sondern, oder) without moving the verb at all.',
    neSubtitle: 'und, oder, aber, denn, sondern ले दुई वाक्य जोड्दा भर्बको क्रम पटक्कै बदलिँदैन।',
    patternPreview: 'Ich bleibe zu Hause, denn ich bin müde. · Nicht Tee, sondern Kaffee.',
    sourceRef: 'A-Grammatik §8.1.1, B-Grammatik §8.1.1',
    thumbScene: 'opinion-table-chat',
    searchTerms: '046 46 a2 hauptsatz-konnektoren: und, oder, aber, denn, sondern position-0 linkers that keep normal word order वाक्यक्रम नबदली जोड्ने ५ शब्द: und, oder, aber, denn, sondern link two full sentences with aduso (aber, denn, und, sondern, oder) without moving the verb at all. und, oder, aber, denn, sondern ले दुई वाक्य जोड्दा भर्बको क्रम पटक्कै बदलिँदैन। ich bleibe zu hause, denn ich bin müde. · nicht tee, sondern kaffee. a-grammatik §8.1.1, b-grammatik §8.1.1',
    colorKey: {
      aLabel: {
        en: "Position-0 linker (doesn't count as Slot 1!)",
        ne: 'पोजिसन ० कनेक्टर (ठाउँ १ ओगट्दैन)',
      },
      bLabel: {
        en: 'Normal Slot 1 + Slot 2 right after',
        ne: 'त्यसपछि सामान्य ठाउँ १ + ठाउँ २',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'ADUSO: aber, denn, und, sondern, oder',
          en: 'Five Position-0 linkers that leave word order untouched',
          ne: 'वाक्यक्रम नछुने ५ शब्द: ADUSO (Position 0)',
        },
        explain: {
          en: 'The five ADUSO linkers sit in Position 0 between two full sentences, so the next subject stays in Slot 1 and the verb stays right in Slot 2.',
          ne: 'ADUSO का पाँचै शब्द (aber, denn, und, sondern, oder) पोजिसन ० मा बस्छन्, त्यसैले त्यसपछि सब्जेक्ट ठाउँ १ मा र भर्ब ठाउँ २ मै रहन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich bleibe heute zu Hause, ' },
              {
                text: 'denn',
                tone: 'a',
                arrow: { en: 'Pos 0: because', ne: 'ठाउँ ०: किनभने' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'ich bin',
                tone: 'b',
                arrow: { en: 'normal Slot 1 + 2', ne: 'सामान्य ठाउँ १ + २' },
                align: 'left',
              },
              { text: ' total müde.' },
            ],
            gloss: {
              en: "I'm staying home today, because I'm totally tired.",
              ne: 'म आज घरमै बस्छु, किनभने म एकदमै थाकेकी छु।',
            },
          },
          {
            parts: [
              { text: 'Wir kochen Nudeln ' },
              {
                text: 'und',
                tone: 'a',
                arrow: { en: 'Pos 0: and', ne: 'ठाउँ ०: र' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'Tobias macht',
                tone: 'b',
                arrow: { en: 'verb stays Slot 2', ne: 'भर्ब ठाउँ २ मै' },
                pos: 'top',
                align: 'left',
              },
              { text: ' einen Salat.' },
            ],
            gloss: {
              en: 'We are cooking pasta and Tobias is making a salad.',
              ne: 'हामी पास्ता पकाउँदै छौँ र टोबियास सलाद बनाउँदै छ।',
            },
          },
        ],
        scene: 'opinion-table-chat',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'ADUSO sits in Position 0 — normal sentence right after',
            ne: 'ADUSO पोजिसन ० मा — त्यसपछि सामान्य वाक्य',
          },
          headers: [
            { label: { en: 'Pos 0', ne: 'ठाउँ ०' }, tone: 'a' },
            { label: { en: 'Slot 1 (Subject)', ne: 'ठाउँ १ (सब्जेक्ट)' }, tone: 'b' },
            { label: { en: 'Slot 2 (Verb)', ne: 'ठाउँ २ (भर्ब)' }, tone: 'b' },
            { label: { en: 'Rest', ne: 'बाँकी भाग' } },
          ],
          rows: [
            [{ text: 'und', tone: 'a' }, { text: 'Lakshmi', tone: 'b' }, { text: 'kocht', tone: 'b' }, { text: 'einen Chai.' }],
            [{ text: 'oder', tone: 'a' }, { text: 'wir', tone: 'b' }, { text: 'bestellen', tone: 'b' }, { text: 'eine Pizza.' }],
            [{ text: ', aber', tone: 'a' }, { text: 'er', tone: 'b' }, { text: 'hat', tone: 'b' }, { text: 'keine Zeit.' }],
            [{ text: ', denn', tone: 'a' }, { text: 'der Zug', tone: 'b' }, { text: 'hat', tone: 'b' }, { text: 'Verspätung.' }],
            [{ text: ', sondern', tone: 'a' }, { text: 'sie', tone: 'b' }, { text: 'nimmt', tone: 'b' }, { text: 'den Bus.' }],
          ],
        },
        memo: {
          en: 'Nepali र (und), वा (oder), तर (aber), and किनभने (denn) work the exact same way — zero word-order flip! Say "denn ich bin müde", never say "denn bin ich müde".',
          ne: 'नेपालीको र (und), वा (oder), तर (aber) र किनभने (denn) जस्तै सजिलो छ — क्रम बदल्नै पर्दैन! "denn ich bin müde" भन्नुहोस्, "denn bin ich müde" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Jonas lernt Spanisch ' },
              { text: 'und', tone: 'a' },
              { text: ' ' },
              { text: 'Hannah lernt', tone: 'b' },
              { text: ' Japanisch.' },
            ],
            gloss: {
              en: 'Jonas is learning Spanish and Hannah is learning Japanese.',
              ne: 'जोनस स्पेनिस सिक्दै छ र हाना जापानी सिक्दै छिन्।',
            },
          },
          {
            parts: [
              { text: 'Wir gehen spazieren ' },
              { text: 'oder', tone: 'a' },
              { text: ' ' },
              { text: 'wir bleiben', tone: 'b' },
              { text: ' auf dem Balkon.' },
            ],
            gloss: {
              en: "We'll go for a walk or we'll stay on the balcony.",
              ne: 'हामी घुम्न जान्छौँ वा बाल्कोनीमै बस्छौँ।',
            },
          },
          {
            parts: [
              { text: 'Lena nimmt heute das Fahrrad' },
              { text: ', denn', tone: 'a' },
              { text: ' ' },
              { text: 'die Sonne scheint', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lena is taking her bike today, because the sun is shining.',
              ne: 'लेना आज साइकल लिएर जान्छिन्, किनभने घाम लागिरहेको छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Kommst du heute Abend mit ins Kino?' }],
            gloss: { en: 'Are you coming to the cinema tonight?', ne: 'आज बेलुका फिल्म हेर्न जान्छौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich würde gern' },
              { text: ', aber', tone: 'a' },
              { text: ' ' },
              { text: 'ich muss', tone: 'b' },
              { text: ' morgen früh raus.' },
            ],
            gloss: { en: "I'd love to, but I have to get up early tomorrow.", ne: 'मन त थियो, तर भोलि बिहान छिट्टै उठ्नुपर्छ।' },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Kein Problem! Wir gehen am Freitag ' },
              { text: 'oder', tone: 'a' },
              { text: ' ' },
              { text: 'wir treffen', tone: 'b' },
              { text: ' uns am Samstag.' },
            ],
            gloss: { en: "No problem! We'll go Friday or we'll meet on Saturday.", ne: 'केही छैन! शुक्रबार जाऔँला वा शनिबार भेटौँला।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Komma vor aber, denn & sondern',
          en: 'Always put a comma before aber, denn, and sondern',
          ne: 'aber, denn र sondern अघि सधैँ कमा राख्नुहोस्',
        },
        explain: {
          en: 'Always write a comma before aber, denn, and sondern, while und and oder usually need no comma at all.',
          ne: 'aber, denn र sondern अगाडि सधैँ कमा अनिवार्य हुन्छ, तर छोटो und वा oder अगाडि सामान्यतया कमा चाहिँदैन।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Deutschkurs ist intensiv' },
              {
                text: ', aber',
                tone: 'a',
                arrow: { en: 'mandatory comma', ne: 'अनिवार्य कमा' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'er macht',
                tone: 'b',
                arrow: { en: 'Slot 1 + 2', ne: 'ठाउँ १ + २' },
                pos: 'top',
                align: 'left',
              },
              { text: ' mir richtig Spaß.' },
            ],
            gloss: {
              en: 'The German course is intense, but I really enjoy it.',
              ne: 'जर्मन कोर्स अलि कडा छ, तर मलाई एकदमै रमाइलो लाग्छ।',
            },
          },
          {
            parts: [
              { text: 'Morgens trinke ich Kaffee ' },
              {
                text: 'oder',
                tone: 'a',
                arrow: { en: 'no comma needed', ne: 'कमा नचाहिने' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'ich mache',
                tone: 'b',
                arrow: { en: 'normal order', ne: 'सामान्य क्रम' },
                pos: 'top',
                align: 'left',
              },
              { text: ' mir grünen Tee.' },
            ],
            gloss: {
              en: 'In the morning I drink coffee or I make myself green tea.',
              ne: 'बिहान म कफी खान्छु वा ग्रिन टी बनाउँछु।',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'a',
        memo: {
          en: 'When both halves share the same subject, you can skip repeating it after und, oder, aber, or sondern: "Ich kaufe Brot und mache Frühstück." With denn, always keep the subject: "..., denn ich habe Hunger."',
          ne: 'दुवै भागमा एउटै सब्जेक्ट छ भने und, oder, aber वा sondern पछि दोहोर्‍याउन पर्दैन ("Ich kaufe Brot und mache Frühstück")। तर denn पछि सब्जेक्ट सधैँ राख्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lukas sucht eine Wohnung' },
              { text: ', aber', tone: 'a' },
              { text: ' ' },
              { text: 'die Mieten sind', tone: 'b' },
              { text: ' sehr hoch.' },
            ],
            gloss: {
              en: 'Lukas is looking for a flat, but rents are very high.',
              ne: 'लुकास कोठा खोज्दै छ, तर भाडा एकदम महँगो छ।',
            },
          },
          {
            parts: [
              { text: 'Wir beeilen uns' },
              { text: ', denn', tone: 'a' },
              { text: ' ' },
              { text: 'der Film beginnt', tone: 'b' },
              { text: ' in zehn Minuten.' },
            ],
            gloss: {
              en: "We're hurrying, because the movie starts in ten minutes.",
              ne: 'हामी हतार गर्दै छौँ, किनभने फिल्म दस मिनेटमा सुरु हुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Ich lese abends im Bett ' },
              { text: 'und', tone: 'a' },
              { text: ' ' },
              { text: 'höre', tone: 'b' },
              { text: ' leise Musik.' },
            ],
            gloss: {
              en: 'In the evening I read in bed and listen to quiet music.',
              ne: 'बेलुका म ओछ्यानमा पढ्छु र मधुरो गीत सुन्छु।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Warum nimmst du heute keinen Kaffee?' }],
            gloss: { en: "Why aren't you having coffee today?", ne: 'आज किन कफी नलिएको?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich trinke heute Wasser' },
              { text: ', denn', tone: 'a' },
              { text: ' ' },
              { text: 'ich hatte', tone: 'b' },
              { text: ' schon zwei Espressos.' },
            ],
            gloss: { en: "I'm drinking water today, because I already had two espressos.", ne: 'म आज पानी पिउँदै छु, किनभने दुई कप एस्प्रेसो खाइसकेँ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'aber vs. sondern',
          en: 'Contrast with aber vs. correcting a negation with sondern',
          ne: 'aber (तर) र sondern (बरु / त्यो होइन, यो)',
        },
        explain: {
          en: 'Use sondern ("rather / instead") ONLY right after a negation (nicht or kein) to replace it with the true fact; use aber for any contrast that does not replace the first part.',
          ne: 'अगाडिको nicht वा kein लाई सच्याएर सही कुरा भन्न मात्र sondern ("बरु") चलाउनुहोस्; अरू सबै उल्टो वा फरक कुरामा aber ("तर") चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi trinkt keinen Tee' },
              {
                text: ', sondern',
                tone: 'a',
                arrow: { en: 'replaces "keinen"', ne: '"keinen" सच्याउँछ' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'sie trinkt',
                tone: 'b',
                arrow: { en: 'normal Slot 1 + 2', ne: 'सामान्य ठाउँ १ + २' },
                pos: 'top',
                align: 'left',
              },
              { text: ' lieber Filterkaffee.' },
            ],
            gloss: {
              en: "Lakshmi doesn't drink tea; instead she prefers filter coffee.",
              ne: 'लक्ष्मी चिया होइन, बरु फिल्टर कफी खान मन पराउँछिन्।',
            },
          },
          {
            parts: [
              { text: 'Das Café ist nicht groß' },
              {
                text: ', aber',
                tone: 'a',
                arrow: { en: 'contrast, not swap', ne: 'फरक कुरा, बदल्ने होइन' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'der Kuchen ist',
                tone: 'b',
              },
              { text: ' fantastisch.' },
            ],
            gloss: {
              en: "The café isn't big, but the cake is fantastic.",
              ne: 'क्याफे ठूलो छैन, तर केक चाहिँ गज्जबको छ।',
            },
          },
        ],
        scene: 'choice-coffee-tea',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Spot the difference between sondern and aber',
            ne: 'sondern र aber बीचको स्पष्ट फरक',
          },
          headers: [
            { label: { en: 'First part', ne: 'पहिलो भाग' } },
            { label: { en: 'Linker', ne: 'कनेक्टर' }, tone: 'a' },
            { label: { en: 'Why?', ne: 'किन?' } },
          ],
          rows: [
            [{ text: 'Ich wohne nicht in Bonn' }, { text: ', sondern in Köln.', tone: 'a' }, { text: 'A -> B replacement' }],
            [{ text: 'Er hat kein Auto' }, { text: ', sondern ein E-Bike.', tone: 'a' }, { text: 'A -> B replacement' }],
            [{ text: 'Sie hat kein Auto' }, { text: ', aber sie fährt gern Zug.', tone: 'a' }, { text: 'Contrast (both true)' }],
          ],
        },
        memo: {
          en: 'Test it with "not A, but rather B"! Say "Ich wohne nicht in München, sondern in Berlin", not "Ich wohne nicht in München, aber in Berlin".',
          ne: '"यो होइन, बरु त्यो" भन्ने अर्थ आउँदा सधैँ sondern लाग्छ! "Ich wohne nicht in München, sondern in Berlin" भन्नुहोस्, "Ich wohne nicht in München, aber in Berlin" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wir fliegen nicht nach Wien' },
              { text: ', sondern', tone: 'a' },
              { text: ' ' },
              { text: 'wir fahren', tone: 'b' },
              { text: ' mit dem Nachtzug.' },
            ],
            gloss: {
              en: "We're not flying to Vienna; instead we're taking the night train.",
              ne: 'हामी भियना प्लेनमा होइन, बरु नाइट ट्रेनमा जान्छौँ।',
            },
          },
          {
            parts: [
              { text: 'Frau Weber kommt nicht aus Österreich' },
              { text: ', sondern', tone: 'a' },
              { text: ' aus der Schweiz.' },
            ],
            gloss: {
              en: "Ms. Weber isn't from Austria, but from Switzerland.",
              ne: 'श्रीमती वेबर अस्ट्रियाबाट होइन, बरु स्विट्जरल्यान्डबाट हुन्।',
            },
          },
          {
            parts: [
              { text: 'Mein Zimmer ist nicht sehr ruhig' },
              { text: ', aber', tone: 'a' },
              { text: ' ' },
              { text: 'ich schlafe', tone: 'b' },
              { text: ' trotzdem gut.' },
            ],
            gloss: {
              en: "My room isn't very quiet, but I still sleep well.",
              ne: 'मेरो कोठा त्यति शान्त छैन, तर म राम्रै सुत्छु।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wohnt Ben noch in Hamburg?' }],
            gloss: { en: 'Does Ben still live in Hamburg?', ne: 'बेन अझै ह्याम्बर्गमै बस्छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein, er wohnt nicht mehr in Hamburg' },
              { text: ', sondern', tone: 'a' },
              { text: ' ' },
              { text: 'er wohnt', tone: 'b' },
              { text: ' jetzt in Leipzig.' },
            ],
            gloss: { en: "No, he doesn't live in Hamburg anymore; he lives in Leipzig now.", ne: 'अहँ, ऊ अब ह्याम्बर्गमा होइन, बरु अहिले लाइपजिगमा बस्छ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'ADUSO linkers sit in Position 0 and never change normal Subject + Verb order (Ich bleibe zu Hause, denn ich bin müde).',
        'Put a mandatory comma before aber, denn, and sondern, while und and oder usually take none (Der Kurs ist schwer, aber er macht Spaß).',
        'Use sondern ONLY after a negation to replace A with B, and aber for everyday contrasts (Nicht Tee, sondern Kaffee).',
      ],
      ne: [
        'ADUSO का पाँचै शब्द पोजिसन ० मा बस्छन् र सामान्य सब्जेक्ट + भर्ब क्रम बदल्दैनन् (Ich bleibe zu Hause, denn ich bin müde)।',
        'aber, denn र sondern अगाडि सधैँ कमा राख्नुहोस्, तर und र oder अघि सामान्यतया कमा पर्दैन (Der Kurs ist schwer, aber er macht Spaß)।',
        'नेगेटिभलाई सच्याएर अर्को कुरा राख्दा मात्र sondern, नत्र अरू फरक कुरामा aber चलाउनुहोस् (Nicht Tee, sondern Kaffee)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right ADUSO linker', ne: 'मिल्ने ADUSO कनेक्टर छान्नुहोस्' },
        instruction: { en: 'Tap the linker that matches the meaning of each sentence.', ne: 'वाक्यको अर्थअनुसार मिल्ने शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich gehe früh ins Bett,',
          options: ['denn', 'aber'],
          circled: 'denn',
          after: 'ich bin sehr müde.',
        },
        slashItems: [
          { id: '046-s1', before: 'Im Sommer scheint die Sonne', options: ['und', 'oder'], correct: 'und', after: 'die Tage sind lang.' },
          { id: '046-s2', before: 'Wir bleiben heute zu Hause,', options: ['denn', 'aber'], correct: 'denn', after: 'es regnet draußen stark.' },
          { id: '046-s3', before: 'Bleibst du heute zu Hause', options: ['oder', 'und'], correct: 'oder', after: 'fährst du nach München?' },
          { id: '046-s4', before: 'Der Kurs ist ziemlich schwer,', options: ['aber', 'denn'], correct: 'aber', after: 'er macht mir viel Spaß.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Choose aber or sondern — and check word order', ne: 'aber कि sondern छान्नुहोस् — र क्रम जाँच्नुहोस्' },
        instruction: { en: 'Decide if the second half replaces a negation (sondern) or just adds contrast (aber).', ne: 'दोस्रो भागले अघिल्लो नकार सच्याउँछ (sondern) कि सामान्य फरक देखाउँछ (aber) छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich komme nicht aus Indien,',
          options: ['aber', 'sondern'],
          circled: 'sondern',
          after: 'aus Nepal.',
        },
        slashItems: [
          { id: '046-s5', before: 'Mia bestellt keinen Kaffee,', options: ['aber', 'sondern'], correct: 'sondern', after: 'eine heiße Schokolade.' },
          { id: '046-s6', before: 'Das Wetter ist nicht warm,', options: ['aber', 'sondern'], correct: 'aber', after: 'die Sonne scheint wenigstens.' },
          { id: '046-s7', before: 'Wir fahren nicht am Montag,', options: ['aber', 'sondern'], correct: 'sondern', after: 'erst am Dienstag.' },
          { id: '046-s8', before: 'Er nimmt den Bus, denn', options: ['sein Fahrrad ist kaputt', 'ist sein Fahrrad kaputt'], correct: 'sein Fahrrad ist kaputt', after: '.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Link the two ideas cleanly', ne: 'दुई वाक्यलाई सही तरिकाले जोड्नुहोस्' },
        instruction: { en: 'Type the connector + second clause keeping normal Subject + Verb order (include the comma when needed).', ne: 'कनेक्टर र दोस्रो भागलाई सामान्य सब्जेक्ट + भर्ब क्रममा लेख्नुहोस् (चाहिने ठाउँमा कमासहित)।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich lerne Deutsch',
          cue: 'denn / ich / brauche / es für den Job',
          answer: ', denn ich brauche es für den Job',
          after: '.',
        },
        transformItems: [
          {
            id: '046-t1',
            before: 'Tobias bleibt heute im Bett',
            cue: 'denn / er / ist / krank',
            accepted: [', denn er ist krank', 'denn er ist krank'],
            displayAnswer: ', denn er ist krank',
            after: '.',
          },
          {
            id: '046-t2',
            before: 'Ich habe nicht viel Zeit',
            cue: 'aber / ich / helfe / dir gern',
            accepted: [', aber ich helfe dir gern', 'aber ich helfe dir gern', ', aber ich helfe dir gerne', 'aber ich helfe dir gerne'],
            displayAnswer: ', aber ich helfe dir gern',
            after: '.',
          },
          {
            id: '046-t3',
            before: 'Lena kauft keinen Mantel',
            cue: 'sondern / eine Jacke',
            accepted: [', sondern eine Jacke', 'sondern eine Jacke'],
            displayAnswer: ', sondern eine Jacke',
            after: '.',
          },
          {
            id: '046-t4',
            before: 'Wir essen im Park',
            cue: 'oder / wir / gehen / ins Café',
            accepted: ['oder wir gehen ins Café', 'oder wir gehen ins Cafe', ', oder wir gehen ins Café', ', oder wir gehen ins Cafe', 'oder wir gehen in das Café', 'oder wir gehen in das Cafe'],
            displayAnswer: 'oder wir gehen ins Café',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '046-own',
      cue: {
        en: 'Write one German sentence joining two ideas with denn, aber, or sondern.',
        ne: 'denn, aber वा sondern प्रयोग गरेर दुईवटा कुरा जोड्ने एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich bleibe heute zu Hause, denn ich muss für die Prüfung lernen.',
      placeholder: {
        en: 'e.g. Ich lerne heute Deutsch, denn ...',
        ne: 'जस्तै: Ich lerne heute Deutsch, denn ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:denn|aber|sondern)\\b'],
          ['\\S+[,\\s]+(?:denn|aber|sondern)\\s+\\S+'],
        ],
        minWords: 6,
        hint: {
          en: 'Join two short ideas with ", denn ...", ", aber ...", or ", sondern ..." and keep Subject + Verb normal.',
          ne: '", denn ...", ", aber ..." वा ", sondern ..." बाट दुई भाग जोड्नुहोस् र सब्जेक्ट + भर्ब सामान्य क्रममै राख्नुहोस्।',
        },
        success: {
          en: 'Smooth Position-0 link! Notice how easy normal word order feels.',
          ne: 'एकदम मिलेको छ! पोजिसन ० कनेक्टरमा वाक्यक्रम कति सजिलो छ है।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 047 — Nebensätze: weil & dass (Verb am Ende!)
  // =========================================================================
  {
    id: '047',
    number: 47,
    sectionId: 5,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Nebensätze: weil & dass (Verb am Ende!)',
    enTitle: 'Because & that clauses: sending the verb to the end!',
    neTitle: 'weil (किनभने) र dass (कि) वाक्य: भर्ब सिधै अन्त्यमा!',
    enSubtitle: "Master German's Nebensatz rule: after weil or dass, the matching verb jumps to the very end.",
    neSubtitle: 'weil वा dass बाट सुरु भएको भागमा मुख्य भर्ब सिधै अन्त्यमा जान्छ — ठ्याक्कै नेपाली जस्तै!',
    patternPreview: 'Ich lerne Deutsch, weil ich in Berlin arbeiten möchte. · Ich weiß, dass es spät ist.',
    sourceRef: 'A-Grammatik §8.2, §8.3',
    thumbScene: 'classroom-campus',
    searchTerms: '047 47 a2 nebensätze: weil & dass (verb am ende!) because & that clauses: sending the verb to the end! weil (किनभने) र dass (कि) वाक्य: भर्ब सिधै अन्त्यमा! master german\'s nebensatz rule: after weil or dass, the matching verb jumps to the very end. weil वा dass बाट सुरु भएको भागमा मुख्य भर्ब सिधै अन्त्यमा जान्छ — ठ्याक्कै नेपाली जस्तै! ich lerne deutsch, weil ich in berlin arbeiten möchte. · ich weiß, dass es spät ist. a-grammatik §8.2, §8.3',
    colorKey: {
      aLabel: {
        en: 'Comma + weil / dass opener',
        ne: 'कमा + weil / dass सुरुवात',
      },
      bLabel: {
        en: 'Matching verb kicked to the very end',
        ne: 'अन्त्यमा जाने मुख्य भर्ब',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: '..., weil / dass + Verb ganz am Ende',
          en: 'Send the matching verb to the very end — and glue split verbs back!',
          ne: 'मुख्य भर्ब सिधै अन्त्यमा पठाउनुहोस् (र छुटिने भर्ब जोडिन्छ!)',
        },
        explain: {
          en: 'After weil or dass, the conjugated verb jumps straight to the very last spot — and separable prefixes glue back onto the verb.',
          ne: 'weil वा dass पछि सब्जेक्टअनुसार बदलिने मुख्य भर्ब सिधै सबैभन्दा अन्त्यमा जान्छ, र छुटिने भर्ब फेरि एकै ठाउँमा जोडिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi lernt Deutsch' },
              {
                text: ', weil',
                tone: 'a',
                arrow: { en: 'opens Nebensatz', ne: 'क्लज सुरु गर्छ' },
                align: 'right',
              },
              { text: ' sie in Berlin arbeiten ' },
              {
                text: 'möchte',
                tone: 'b',
                arrow: { en: 'matching verb last!', ne: 'मुख्य भर्ब अन्त्यमा!' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi is learning German because she wants to work in Berlin.',
              ne: 'लक्ष्मी जर्मन सिक्दै छिन्, किनभने उनी बर्लिनमा काम गर्न चाहन्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Jonas ist müde' },
              { text: ', weil', tone: 'a' },
              { text: ' er morgens um sechs ' },
              {
                text: 'aufsteht',
                tone: 'b',
                arrow: { en: 'split verb glues!', ne: 'छुटिएको भर्ब जोडिन्छ!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas is tired because he gets up at six in the morning.',
              ne: 'जोनस थाकेको छ, किनभने ऊ बिहान ६ बजे उठ्छ।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Watch which verb jumps to the very end',
            ne: 'कुन भर्ब सबैभन्दा अन्त्यमा जान्छ हेर्नुहोस्',
          },
          headers: [
            { label: { en: 'Comma + Linker', ne: 'कमा + कनेक्टर' }, tone: 'a' },
            { label: { en: 'Subject + Middle', ne: 'सब्जेक्ट + बीचको भाग' } },
            { label: { en: 'Verb at the end', ne: 'अन्त्यको भर्ब' }, tone: 'b' },
          ],
          rows: [
            [{ text: ', weil', tone: 'a' }, { text: 'ich heute keine Zeit' }, { text: 'habe.', tone: 'b' }],
            [{ text: ', weil', tone: 'a' }, { text: 'wir früh' }, { text: 'aufstehen.', tone: 'b' }],
            [{ text: ', weil', tone: 'a' }, { text: 'er gut Deutsch sprechen' }, { text: 'kann.', tone: 'b' }],
            [{ text: ', weil', tone: 'a' }, { text: 'sie den Bus verpasst' }, { text: 'hat.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Ultimate Nepali superpower! "..., weil ich müde bin" = "...किनभने म थाकेकी छु" — every word is already in exact Nepali order! Say "..., weil ich müde bin", never say "..., weil ich bin müde".',
          ne: 'यो नेपाली बोल्नेहरूका लागि सुपरपावर हो! "..., weil ich müde bin" = "...किनभने म थाकेकी छु" — शब्दक्रम ठ्याक्कै नेपाली जस्तै छ! "..., weil ich müde bin" भन्नुहोस्, "..., weil ich bin müde" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wir bleiben drinnen' },
              { text: ', weil', tone: 'a' },
              { text: ' es draußen kalt ' },
              { text: 'ist', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: "We're staying inside because it's cold outside.",
              ne: 'हामी भित्रै बस्छौँ, किनभने बाहिर जाडो छ।',
            },
          },
          {
            parts: [
              { text: 'Hannah lacht' },
              { text: ', weil', tone: 'a' },
              { text: ' sie die Prüfung bestanden ' },
              { text: 'hat', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Hannah is laughing because she passed the exam.',
              ne: 'हाना हाँस्दै छिन्, किनभने उनले परीक्षा पास गरिन्।',
            },
          },
          {
            parts: [
              { text: 'Ben kauft schnell ein' },
              { text: ', weil', tone: 'a' },
              { text: ' gleich seine Freunde ' },
              { text: 'vorbeikommen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Ben is quickly shopping because his friends are coming over soon.',
              ne: 'बेन छिटो किनमेल गर्दै छ, किनभने एकैछिनमा उसका साथीहरू आउँदै छन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Warum gehst du heute zu Fuß zur Uni?' }],
            gloss: { en: 'Why are you walking to uni today?', ne: 'आज किन हिँडेर युनिभर्सिटी जान लागेको?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich gehe zu Fuß' },
              { text: ', weil', tone: 'a' },
              { text: ' mein Fahrrad einen Platten ' },
              { text: 'hat', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: "I'm walking because my bike has a flat tire.", ne: 'म हिँडेर जाँदै छु, किनभने मेरो साइकलको टायर पन्चर भएको छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Nebensatz vorne -> „Verb, Verb!“',
          en: 'Start with weil -> main verb rushes right behind the comma',
          ne: 'weil सुरुमा आए कमापछि तुरुन्तै मुख्य भर्ब (Verb, Verb!)',
        },
        explain: {
          en: 'When the weil-clause comes first, the whole clause fills Slot 1, so the main sentence verb jumps immediately after the comma — creating a "Verb, Verb" pair.',
          ne: 'weil बाट वाक्य सुरु हुँदा पूरै पहिलो भागले ठाउँ १ ओगट्छ, त्यसैले कमापछि तुरुन्तै मुख्य वाक्यको भर्ब आउँछ ("Verb, Verb!")।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Weil',
                tone: 'a',
              },
              { text: ' ich heute spät fertig ' },
              {
                text: 'bin,',
                tone: 'b',
                arrow: { en: 'Verb 1 ends clause', ne: 'पहिलो भर्ब अन्त्यमा' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'nehme',
                tone: 'b',
                arrow: { en: 'Verb 2 right after!', ne: 'अर्को भर्ब तुरुन्तै!' },
                align: 'left',
              },
              { text: ' ich die U-Bahn.' },
            ],
            gloss: {
              en: "Because I'm finishing late today, I'm taking the subway.",
              ne: 'आज मेरो काम ढिलो सकिने भएकाले म यु-बान चढ्छु।',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Look at the two verbs touching across the comma',
            ne: 'कमाको दायाँबायाँ दुवै भर्ब सँगै बसेको हेर्नुहोस्',
          },
          headers: [
            { label: { en: 'Slot 1 (Nebensatz)', ne: 'ठाउँ १ (पहिलो क्लज)' }, tone: 'a' },
            { label: { en: 'Slot 2 (Main Verb!)', ne: 'ठाउँ २ (मुख्य भर्ब!)' }, tone: 'b' },
            { label: { en: 'Subject + Rest', ne: 'सब्जेक्ट + बाँकी' } },
          ],
          rows: [
            [{ text: 'Weil es regnet,', tone: 'a' }, { text: 'nehme', tone: 'b' }, { text: 'ich einen Schirm.' }],
            [{ text: 'Weil der Bus nicht kommt,', tone: 'a' }, { text: 'gehen', tone: 'b' }, { text: 'wir zu Fuß.' }],
            [{ text: 'Weil Lena krank ist,', tone: 'a' }, { text: 'bleibt', tone: 'b' }, { text: 'sie heute im Bett.' }],
          ],
        },
        memo: {
          en: 'Spot the "Verb, Verb" bridge across the comma! Say "Weil es regnet, bleibe ich zu Hause", never say "Weil es regnet, ich bleibe zu Hause".',
          ne: 'कमाको दुवै छेउमा भर्ब जोडिन्छ ("Verb, Verb")! "Weil es regnet, bleibe ich zu Hause" भन्नुहोस्, "Weil es regnet, ich bleibe zu Hause" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Weil', tone: 'a' },
              { text: ' das Restaurant voll ' },
              { text: 'ist,', tone: 'b' },
              { text: ' ' },
              { text: 'kochen', tone: 'b' },
              { text: ' wir einfach zu Hause.' },
            ],
            gloss: {
              en: 'Because the restaurant is full, we are just cooking at home.',
              ne: 'रेस्टुरेन्ट भरिएको हुनाले हामी घरमै पकाउँछौँ।',
            },
          },
          {
            parts: [
              { text: 'Weil', tone: 'a' },
              { text: ' ich keinen Kaffee mehr ' },
              { text: 'habe,', tone: 'b' },
              { text: ' ' },
              { text: 'gehe', tone: 'b' },
              { text: ' ich kurz zum Supermarkt.' },
            ],
            gloss: {
              en: "Because I'm out of coffee, I'm quickly going to the supermarket.",
              ne: 'कफी सकिएकाले म एकछिन सुपरमार्केट जाँदै छु।',
            },
          },
          {
            parts: [
              { text: 'Weil', tone: 'a' },
              { text: ' Lukas viel geübt ' },
              { text: 'hat,', tone: 'b' },
              { text: ' ' },
              { text: 'spricht', tone: 'b' },
              { text: ' er schon sehr flüssig.' },
            ],
            gloss: {
              en: 'Because Lukas practiced a lot, he already speaks very fluently.',
              ne: 'लुकासले धेरै अभ्यास गरेकाले ऊ अहिले निकै प्रस्ट बोल्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Kommst du pünktlich zum Treffen?' }],
            gloss: { en: 'Will you make it to the meeting on time?', ne: 'मिटिङमा समयमै पुग्छौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Weil', tone: 'a' },
              { text: ' die S-Bahn Verspätung ' },
              { text: 'hat,', tone: 'b' },
              { text: ' ' },
              { text: 'komme', tone: 'b' },
              { text: ' ich fünf Minuten später.' },
            ],
            gloss: { en: 'Because the S-Bahn is delayed, I will be five minutes late.', ne: 'एस-बान ढिलो भएकोले म पाँच मिनेट ढिलो पुग्छु।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'dass: immer mit Komma — nie weglassen!',
          en: 'Share thoughts and facts with dass (never drop it like English "that")',
          ne: 'विचार र कुरा बताउन dass (कमासहित, कहिल्यै नछोड्नुहोस्!)',
        },
        explain: {
          en: 'Use ", dass ..." after verbs like wissen, glauben, hoffen, denken, or finden to report thoughts and facts — always with a comma and verb at the end.',
          ne: 'wissen, glauben, hoffen, denken वा finden पछि कुरा वा विचार बताउन ", dass ..." राख्नुहोस् — कमा अनिवार्य हुन्छ र भर्ब अन्त्यमा जान्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich glaube' },
              {
                text: ', dass',
                tone: 'a',
                arrow: { en: 'never drop dass!', ne: 'dass कहिल्यै नछोड्ने!' },
                align: 'right',
              },
              { text: ' der neue Film richtig gut ' },
              {
                text: 'ist',
                tone: 'b',
                arrow: { en: 'verb at the end', ne: 'भर्ब अन्त्यमा' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I think (that) the new movie is really good.',
              ne: 'मलाई लाग्छ कि नयाँ फिल्म एकदम राम्रो छ।',
            },
          },
          {
            parts: [
              { text: 'Mia weiß' },
              { text: ', dass', tone: 'a' },
              { text: ' wir morgen frei ' },
              {
                text: 'haben',
                tone: 'b',
                arrow: { en: 'verb at the end', ne: 'भर्ब अन्त्यमा' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Mia knows that we have tomorrow off.',
              ne: 'मियालाई थाहा छ कि भोलि हाम्रो बिदा छ।',
            },
          },
        ],
        scene: 'opinion-table-chat',
        sceneTone: 'a',
        memo: {
          en: 'Watch the spelling twin: "das" (1 s) is an article/pronoun ("das Buch"), while "dass" (2 s) connects a clause ("Ich hoffe, dass..."). Never drop the comma or use "das" for the linker: say "Ich weiß, dass er kommt", not "Ich weiß das er kommt".',
          ne: 'हिज्जेमा ध्यान दिनुहोस्: "das" (एउटा s) आर्टिकल वा "त्यो" हो, तर "dass" (दुईवटा s) वाक्य जोड्ने "कि" हो! "Ich weiß, dass er kommt" भन्नुहोस्, "Ich weiß das er kommt" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ich hoffe' },
              { text: ', dass', tone: 'a' },
              { text: ' du dich in München ' },
              { text: 'wohlfühlst', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'I hope that you feel comfortable in Munich.',
              ne: 'आशा छ तिमीलाई म्युनिखमा रमाइलो र सहज लागिरहेको छ।',
            },
          },
          {
            parts: [
              { text: 'Es ist toll' },
              { text: ', dass', tone: 'a' },
              { text: ' ihr uns am Wochenende ' },
              { text: 'besucht', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: "It's great that you're visiting us this weekend.",
              ne: 'तिमीहरू यो विकेन्डमा हामीलाई भेट्न आउने कुरा एकदम रमाइलो छ।',
            },
          },
          {
            parts: [
              { text: 'Frau Weber findet' },
              { text: ', dass', tone: 'a' },
              { text: ' die Idee sehr praktisch ' },
              { text: 'ist', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Ms. Weber thinks that the idea is very practical.',
              ne: 'श्रीमती वेबरलाई यो आइडिया एकदम व्यावहारिक लाग्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Glaubst du' },
              { text: ', dass', tone: 'a' },
              { text: ' wir heute noch einen Tisch ' },
              { text: 'bekommen', tone: 'b' },
              { text: '?' },
            ],
            gloss: { en: 'Do you think we will still get a table today?', ne: 'तिमीलाई लाग्छ कि आज हामीले टेबल पाउँछौँ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, ich bin sicher' },
              { text: ', dass', tone: 'a' },
              { text: ' draußen noch etwas frei ' },
              { text: 'ist', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: "Yes, I'm sure that something is still free outside.", ne: 'हो, म पक्का छु कि बाहिर अझै ठाउँ खाली छ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'After weil or dass, kick the matching verb to the very end and glue separable prefixes back together (..., weil ich früh aufstehe).',
        'When a weil-clause leads the sentence, put the main verb right after the comma in a Verb-Verb bridge (Weil es regnet, nehme ich den Bus).',
        'Always write a comma before dass with double s, and keep it in the sentence (Ich hoffe, dass du bald kommst).',
      ],
      ne: [
        'weil वा dass पछि मुख्य भर्ब सिधै अन्त्यमा जान्छ र छुटिने भर्ब फेरि जोडिन्छ (..., weil ich früh aufstehe)।',
        'weil वाक्यको सुरुमै आए कमापछि तुरुन्तै मुख्य भर्ब आउँछ (Weil es regnet, nehme ich den Bus)।',
        'dass सधैँ कमा र दोहोरो s सहित लेख्नुहोस् र कहिल्यै नहटाउनुहोस् (Ich hoffe, dass du bald kommst)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Check verb placement and das vs. dass', ne: 'भर्बको ठाउँ र das / dass जाँच्नुहोस्' },
        instruction: { en: 'Tap the grammatically correct form for each Nebensatz.', ne: 'हरेक वाक्यमा मिल्ने सही रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich lerne Deutsch, weil ich in Hamburg',
          options: ['möchte studieren', 'studieren möchte'],
          circled: 'studieren möchte',
          after: '.',
        },
        slashItems: [
          { id: '047-s1', before: 'Lakshmi ist froh, weil sie heute frei', options: ['hat', 'haben'], correct: 'hat', after: '.' },
          { id: '047-s2', before: 'Jonas bleibt wach, weil der Film erst um 22 Uhr', options: ['fängt an', 'anfängt'], correct: 'anfängt', after: '.' },
          { id: '047-s3', before: 'Ich hoffe,', options: ['das', 'dass'], correct: 'dass', after: 'das Wetter morgen schön wird.' },
          { id: '047-s4', before: 'Weil die U-Bahn ausfällt,', options: ['nehmen wir', 'wir nehmen'], correct: 'nehmen wir', after: 'heute den Bus.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Send the verb to the end with weil / dass', ne: 'weil / dass सँग भर्ब अन्त्यमा पठाउनुहोस्' },
        instruction: { en: 'Rewrite the cue as a correct Nebensatz with the verb at the very end.', ne: 'दिएको संकेतलाई भर्ब अन्त्यमा राखेर सही वाक्य बनाउनुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich trinke Tee,',
          cue: 'weil / ich / bin / erkältet',
          answer: 'weil ich erkältet bin',
          after: '.',
        },
        transformItems: [
          {
            id: '047-t1',
            before: 'Lena geht ins Bett,',
            cue: 'weil / sie / ist / sehr müde',
            accepted: ['weil sie sehr müde ist'],
            displayAnswer: 'weil sie sehr müde ist',
            after: '.',
          },
          {
            id: '047-t2',
            before: 'Ich weiß,',
            cue: 'dass / der Kurs / fängt / um 9 Uhr / an',
            accepted: ['dass der Kurs um 9 Uhr anfängt', 'dass der Kurs um neun Uhr anfängt'],
            displayAnswer: 'dass der Kurs um 9 Uhr anfängt',
            after: '.',
          },
          {
            id: '047-t3',
            before: 'Ben lernt viel,',
            cue: 'weil / er / will / die Prüfung bestehen',
            accepted: ['weil er die Prüfung bestehen will'],
            displayAnswer: 'weil er die Prüfung bestehen will',
            after: '.',
          },
          {
            id: '047-t4',
            before: 'Wir freuen uns,',
            cue: 'dass / du / hast / Zeit',
            accepted: ['dass du Zeit hast'],
            displayAnswer: 'dass du Zeit hast',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Start with Weil... (Verb, Verb!)', ne: 'Weil... बाट सुरु गर्नुहोस् (Verb, Verb!)' },
        instruction: { en: 'Finish the main clause right after the comma with Verb + Subject.', ne: 'कमापछि तुरुन्तै भर्ब + सब्जेक्ट राखेर मुख्य वाक्य पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Weil ich Hunger habe,',
          cue: 'ich / koche / jetzt Pasta',
          answer: 'koche ich jetzt Pasta',
          after: '.',
        },
        transformItems: [
          {
            id: '047-t5',
            before: 'Weil es draußen regnet,',
            cue: 'wir / bleiben / zu Hause',
            accepted: ['bleiben wir zu Hause', 'bleiben wir zuhause'],
            displayAnswer: 'bleiben wir zu Hause',
            after: '.',
          },
          {
            id: '047-t6',
            before: 'Weil der Kaffee kalt ist,',
            cue: 'ich / mache / einen neuen',
            accepted: ['mache ich einen neuen'],
            displayAnswer: 'mache ich einen neuen',
            after: '.',
          },
          {
            id: '047-t7',
            before: 'Weil Tobias krank ist,',
            cue: 'er / kommt / heute nicht',
            accepted: ['kommt er heute nicht'],
            displayAnswer: 'kommt er heute nicht',
            after: '.',
          },
          {
            id: '047-t8',
            before: 'Weil der Zug Verspätung hat,',
            cue: 'Lakshmi / ruft / ihre Freundin an',
            accepted: ['ruft Lakshmi ihre Freundin an'],
            displayAnswer: 'ruft Lakshmi ihre Freundin an',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '047-own',
      cue: {
        en: 'Write one German sentence explaining why you learn German (using weil) or what you hope (using dass).',
        ne: 'तपाईं किन जर्मन सिक्दै हुनुहुन्छ (weil) वा के आशा गर्नुहुन्छ (dass) भनेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich lerne Deutsch, weil ich bald in Deutschland arbeiten möchte.',
      placeholder: {
        en: 'e.g. Ich lerne Deutsch, weil ich ...',
        ne: 'जस्तै: Ich lerne Deutsch, weil ich ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:weil|dass)\\s+\\S+\\s+\\S+'],
          [','],
        ],
        minWords: 5,
        hint: {
          en: 'Include weil or dass with a comma, and put the conjugated verb at the very end of that clause.',
          ne: 'कमासहित weil वा dass राख्नुहोस् र त्यो भागको मुख्य भर्ब अन्त्यमा राख्नुहोस्।',
        },
        success: {
          en: 'Spot-on Nebensatz! Feel how naturally Nepali word order helps here.',
          ne: 'एकदम सही Nebensatz! नेपाली शब्दक्रमले यहाँ कति मद्दत गर्छ है।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 048 — Zeit-Nebensätze: wenn vs. als (und wann)
  // =========================================================================
  {
    id: '048',
    number: 48,
    sectionId: 5,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Zeit-Nebensätze: wenn vs. als (und wann)',
    enTitle: "Choosing wenn, als, and wann for 'when' and 'if'",
    neTitle: 'कहिले wenn, कहिले als र कहिले wann?',
    enSubtitle: 'Separate single past events (als), repeated or present/future times and \'if\' (wenn), and questions (wann).',
    neSubtitle: 'विगतको एकपटकको घटनामा als, दोहोरिने वा अहिले/भविष्य/यदि मा wenn, र प्रश्नमा wann प्रयोग गर्नुहोस्।',
    patternPreview: 'Als ich Kind war, ... · Immer wenn es regnet, ... · Wann kommst du?',
    sourceRef: 'A-Grammatik §8.2, B-Grammatik §8.2',
    thumbScene: 'reunion-smile',
    searchTerms: '048 48 a2 zeit-nebensätze: wenn vs. als (und wann) choosing wenn, als, and wann for \'when\' and \'if\' कहिले wenn, कहिले als र कहिले wann? separate single past events (als), repeated or present/future times and \'if\' (wenn), and questions (wann). विगतको एकपटकको घटनामा als, दोहोरिने वा अहिले/भविष्य/यदि मा wenn, र प्रश्नमा wann प्रयोग गर्नुहोस्। als ich kind war, ... · immer wenn es regnet, ... · wann kommst du? a-grammatik §8.2, b-grammatik §8.2',
    colorKey: {
      aLabel: {
        en: 'als (one single time in the past)',
        ne: 'als (विगतमा एकपटक मात्र)',
      },
      bLabel: {
        en: 'wenn (if / whenever) vs. wann (question)',
        ne: 'wenn (जब/यदि) र wann (कहिले?)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'als: genau einmal in der Vergangenheit',
          en: 'Use als ONLY for one single event or period in the past',
          ne: 'als: विगतको एकपटकको घटना वा एउटा समयका लागि मात्र',
        },
        explain: {
          en: 'Pick als whenever you look back at ONE specific moment or one life phase in the past — and send the verb to the end.',
          ne: 'विगतमा एकपटक मात्र भएको घटना वा एउटा जीवनकाल (जस्तै बाल्यकाल) सम्झँदा मात्र als प्रयोग गर्नुहोस्, र भर्ब अन्त्यमा पठाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Als',
                tone: 'a',
                arrow: { en: '1 single past event', ne: 'विगतमा एकपटक मात्र' },
                align: 'right',
              },
              { text: ' Lakshmi 2023 nach München ' },
              {
                text: 'kam,',
                tone: 'a',
                arrow: { en: 'verb at end', ne: 'भर्ब अन्त्यमा' },
                pos: 'top',
                align: 'left',
              },
              { text: ' sprach sie erst wenig Deutsch.' },
            ],
            gloss: {
              en: 'When Lakshmi came to Munich in 2023, she spoke only a little German.',
              ne: 'लक्ष्मी २०२३ मा म्युनिख आउँदा थोरै मात्र जर्मन बोल्थिन्।',
            },
          },
          {
            parts: [
              {
                text: 'Als',
                tone: 'a',
                arrow: { en: 'one past phase', ne: 'विगतको एउटा समय' },
                align: 'right',
              },
              { text: ' ich ein Kind ' },
              { text: 'war,', tone: 'a' },
              { text: ' wohnten wir in Pokhara.' },
            ],
            gloss: {
              en: 'When I was a child, we lived in Pokhara.',
              ne: 'म सानो छँदा हामी पोखरामा बस्थ्यौँ।',
            },
          },
        ],
        scene: 'reunion-smile',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Three German words for English "when"',
            ne: 'अङ्ग्रेजी "when" का तीन फरक जर्मन शब्द',
          },
          headers: [
            { label: { en: 'Word', ne: 'शब्द' }, tone: 'a' },
            { label: { en: 'When to use it', ne: 'कहिले चलाउने?' } },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'als', tone: 'a' }, { text: '1x in the past' }, { text: 'Als ich 18 war, zog ich um.' }],
            [{ text: 'wenn', tone: 'b' }, { text: 'Now / future / if / repeated past' }, { text: 'Immer wenn es regnet, lese ich.' }],
            [{ text: 'wann', tone: 'b' }, { text: 'Direct or indirect question' }, { text: 'Wann fährt der Zug?' }],
          ],
        },
        memo: {
          en: 'Think of als like a single photo in your past album (first day of school, childhood, arriving in Germany). Never use als for today or tomorrow: say "Wenn ich morgen ankomme", not "Als ich morgen ankomme".',
          ne: 'als लाई विगतको एउटा फोटो जस्तो सम्झनुहोस् (पहिलो दिन, बाल्यकाल, जर्मनी पुगेको दिन)। अहिले वा भविष्यमा als कहिल्यै नचलाउनुहोस्: "Wenn ich morgen ankomme" भन्नुहोस्, "Als ich morgen ankomme" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Als', tone: 'a' },
              { text: ' wir uns zum ersten Mal ' },
              { text: 'trafen,', tone: 'a' },
              { text: ' regnete es in Strömen.' },
            ],
            gloss: {
              en: 'When we met for the first time, it was pouring rain.',
              ne: 'हामी पहिलो पटक भेट्दा मुसलधारे पानी परिरहेको थियो।',
            },
          },
          {
            parts: [
              { text: 'Jonas hat sich sehr gefreut, ' },
              { text: 'als', tone: 'a' },
              { text: ' er die Zusage ' },
              { text: 'bekam', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas was very happy when he got the offer.',
              ne: 'जोनसले अफर पाउँदा ऊ एकदम खुसी भयो।',
            },
          },
          {
            parts: [
              { text: 'Als', tone: 'a' },
              { text: ' mein Bruder geboren ' },
              { text: 'wurde,', tone: 'a' },
              { text: ' war ich fünf Jahre alt.' },
            ],
            gloss: {
              en: 'When my brother was born, I was five years old.',
              ne: 'मेरो भाइ जन्मिँदा म पाँच वर्षकी थिएँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Seit wann wohnst du schon in Berlin?' }],
            gloss: { en: 'How long have you been living in Berlin?', ne: 'तिमी बर्लिनमा कहिलेदेखि बस्दै छौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Seit zwei Jahren! ' },
              { text: 'Als', tone: 'a' },
              { text: ' ich hier ' },
              { text: 'ankam,', tone: 'a' },
              { text: ' kannte ich noch niemanden.' },
            ],
            gloss: { en: 'For two years! When I arrived here, I did not know anyone yet.', ne: 'दुई वर्ष भयो! यहाँ आइपुग्दा म कसैलाई पनि चिन्दैनथेँ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'wenn: Gegenwart, Zukunft, Bedingung & „immer wenn“',
          en: 'Use wenn for "if", present/future "when", and repeated past habits',
          ne: 'wenn: यदि, अहिले/भविष्यमा जब, र विगतमा दोहोरिने बानी',
        },
        explain: {
          en: 'Use wenn for every "if" condition, every present or future "when", AND anything that happened over and over in the past (often with immer / jedes Mal).',
          ne: 'सबै "यदि" शर्तमा, अहिले वा भविष्यको "जब" मा, र विगतमा पटकपटक दोहोरिने कुरामा (immer wenn) सधैँ wenn प्रयोग गर्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Wenn',
                tone: 'b',
                arrow: { en: 'present / if', ne: 'अहिले / यदि' },
                align: 'right',
              },
              { text: ' es morgens regnet, ' },
              {
                text: 'nehme',
                tone: 'b',
                arrow: { en: 'Verb, Verb!', ne: 'कमापछि भर्ब!' },
                pos: 'top',
                align: 'left',
              },
              { text: ' ich den Bus.' },
            ],
            gloss: {
              en: 'When/If it rains in the morning, I take the bus.',
              ne: 'बिहान पानी पर्दा म बस चढ्छु।',
            },
          },
          {
            parts: [
              {
                text: 'Immer wenn',
                tone: 'b',
                arrow: { en: 'repeated in past!', ne: 'विगतमा दोहोरिने!' },
                align: 'right',
              },
              { text: ' wir Oma besuchten, ' },
              { text: 'backte', tone: 'b' },
              { text: ' sie frischen Kuchen.' },
            ],
            gloss: {
              en: 'Whenever we visited Grandma, she baked fresh cake.',
              ne: 'हामी हजुरआमालाई भेट्न जाँदा जहिले पनि उहाँ ताजा केक बनाउनुहुन्थ्यो।',
            },
          },
        ],
        scene: 'weather-elements',
        sceneTone: 'b',
        memo: {
          en: 'Quick test for past sentences: can you put "immer" (whenever) in front? If yes, pick wenn! Say "Immer wenn ich frei hatte, ging ich schwimmen", never say "Immer als ich frei hatte".',
          ne: 'विगतको वाक्यमा जाँच्ने ट्रिक: के अगाडि "जहिले पनि (immer)" थप्न मिल्छ? मिल्छ भने wenn राख्नुहोस्! "Immer wenn ich frei hatte" भन्नुहोस्, "Immer als ich frei hatte" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wenn', tone: 'b' },
              { text: ' du Zeit ' },
              { text: 'hast,', tone: 'b' },
              { text: ' können wir zusammen kochen.' },
            ],
            gloss: {
              en: 'If you have time, we can cook together.',
              ne: 'तिमीसँग समय छ भने हामी सँगै पकाउन सक्छौँ।',
            },
          },
          {
            parts: [
              { text: 'Ich rufe dich an, ' },
              { text: 'wenn', tone: 'b' },
              { text: ' mein Zug in Frankfurt ' },
              { text: 'ankommt', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: "I'll call you when my train arrives in Frankfurt.",
              ne: 'मेरो ट्रेन फ्र्याङ्कफर्ट पुगेपछि म तिमीलाई फोन गर्छु।',
            },
          },
          {
            parts: [
              { text: 'Jedes Mal, ' },
              { text: 'wenn', tone: 'b' },
              { text: ' Lena Urlaub ' },
              { text: 'hatte,', tone: 'b' },
              { text: ' fuhr sie in die Berge.' },
            ],
            gloss: {
              en: 'Every time Lena had vacation, she went to the mountains.',
              ne: 'लेनाको बिदा हुँदा हरेक पटक उनी पहाडतिर घुम्न जान्थिन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was machst du am Wochenende?' }],
            gloss: { en: 'What are you doing on the weekend?', ne: 'विकेन्डमा के गर्ने प्लान छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Wenn', tone: 'b' },
              { text: ' die Sonne ' },
              { text: 'scheint,', tone: 'b' },
              { text: ' fahre ich an den See.' },
            ],
            gloss: { en: "If the sun is shining, I'm going to the lake.", ne: 'घाम लाग्यो भने म तालतिर जान्छु।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'wann: nur für direkte & indirekte Fragen',
          en: 'Save wann strictly for time questions (direct or indirect)',
          ne: 'wann: सीधा वा घुमाउरो "कहिले?" प्रश्नमा मात्र',
        },
        explain: {
          en: 'Use wann ONLY when asking about a clock time, day, or date — either as a direct question or inside an indirect question.',
          ne: 'घडीको समय, बार वा मिति सोध्दा मात्र wann ("कहिले") चलाउनुहोस् — चाहे सीधा प्रश्न होस् वा घुमाउरो प्रश्न।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Wann',
                tone: 'b',
                arrow: { en: 'direct question', ne: 'सीधा प्रश्न' },
                align: 'right',
              },
              { text: ' ' },
              { text: 'fährt', tone: 'b' },
              { text: ' der nächste ICE nach Hamburg?' },
            ],
            gloss: {
              en: 'When does the next ICE train to Hamburg leave?',
              ne: 'ह्याम्बर्ग जाने अर्को ICE ट्रेन कहिले छुट्छ?',
            },
          },
          {
            parts: [
              { text: 'Weißt du, ' },
              {
                text: 'wann',
                tone: 'b',
                arrow: { en: 'indirect question', ne: 'घुमाउरो प्रश्न' },
                align: 'right',
              },
              { text: ' das Konzert heute Abend ' },
              {
                text: 'anfängt',
                tone: 'b',
                arrow: { en: 'verb at end!', ne: 'भर्ब अन्त्यमा!' },
                pos: 'top',
                align: 'left',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'Do you know when the concert starts tonight?',
              ne: 'आज बेलुका कन्सर्ट कहिले सुरु हुन्छ, तिमीलाई थाहा छ?',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'b',
        memo: {
          en: 'English confuses learners by using "when" for all three! Nepali already keeps कहिले (wann), यदि (wenn), and जब (wenn/als) apart — just remember never to use wann for conditions! Say "Wenn ich Zeit habe, komme ich", never say "Wann ich Zeit habe, komme ich".',
          ne: 'अङ्ग्रेजीमा तीनै कुरामा "when" आउँछ, तर नेपालीमा पहिलेदेखि नै कहिले (wann), यदि (wenn) र जब (wenn/als) छुट्टै छन्! "Wenn ich Zeit habe, komme ich" भन्नुहोस्, "Wann ich Zeit habe, komme ich" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wann', tone: 'b' },
              { text: ' hast du eigentlich Geburtstag?' },
            ],
            gloss: {
              en: 'When is your birthday, by the way?',
              ne: 'तिम्रो जन्मदिन कहिले पर्छ नि?',
            },
          },
          {
            parts: [
              { text: 'Ich weiß nicht genau, ' },
              { text: 'wann', tone: 'b' },
              { text: ' Frau Weber aus dem Urlaub ' },
              { text: 'zurückkommt', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: "I don't know exactly when Ms. Weber is coming back from vacation.",
              ne: 'श्रीमती वेबर बिदाबाट कहिले फर्किनुहुन्छ मलाई ठ्याक्कै थाहा छैन।',
            },
          },
          {
            parts: [
              { text: 'Sag mir bitte, ' },
              { text: 'wann', tone: 'b' },
              { text: ' es dir am besten ' },
              { text: 'passt', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Please tell me when suits you best.',
              ne: 'तिमीलाई कहिले सबैभन्दा सजिलो हुन्छ मलाई भन है।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wann', tone: 'b' },
              { text: ' beginnt morgen unsere Vorlesung?' },
            ],
            gloss: { en: 'When does our lecture start tomorrow?', ne: 'भोलि हाम्रो लेक्चर कहिले सुरु हुन्छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Um zehn! ' },
              { text: 'Wenn', tone: 'b' },
              { text: ' du willst, gehen wir vorher noch einen Kaffee trinken.' },
            ],
            gloss: { en: "At ten! If you want, we'll grab a coffee beforehand.", ne: 'दस बजे! तिमी चाहन्छौ भने त्यसअघि कफी खान जाऔँला।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use als ONLY for a single completed event or life phase in the past (Als ich Kind war, wohnten wir in Pokhara).',
        'Use wenn for all if-conditions, present/future times, and repeated past habits (Immer wenn es regnet, nehme ich den Bus).',
        'Keep wann strictly for direct and indirect time questions (Ich weiß nicht, wann der Zug fährt).',
      ],
      ne: [
        'विगतमा एकपटक मात्र भएको घटना वा एउटा समयका लागि मात्र als चलाउनुहोस् (Als ich Kind war, wohnten wir in Pokhara)।',
        'यदि, अहिले/भविष्यको जब र विगतमा दोहोरिने बानीमा सधैँ wenn चलाउनुहोस् (Immer wenn es regnet, nehme ich den Bus)।',
        'कहिले? भनेर सोधिने सीधा वा घुमाउरो प्रश्नमा मात्र wann चलाउनुहोस् (Ich weiß nicht, wann der Zug fährt)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Single past (als) vs. present/repeated/if (wenn)', ne: 'एकपटकको विगत (als) कि wenn?' },
        instruction: { en: 'Tap als or wenn for each sentence.', ne: 'हरेक वाक्यमा als वा wenn छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Als', 'Wenn'],
          circled: 'Als',
          after: 'ich 18 Jahre alt war, machte ich meinen Führerschein.',
        },
        slashItems: [
          { id: '048-s1', before: '', options: ['Als', 'Wenn'], correct: 'Als', after: 'Lakshmi zum ersten Mal Schnee sah, war sie begeistert.' },
          { id: '048-s2', before: 'Immer', options: ['als', 'wenn'], correct: 'wenn', after: 'wir am Meer waren, schwammen wir morgens.' },
          { id: '048-s3', before: '', options: ['Als', 'Wenn'], correct: 'Wenn', after: 'du Hilfe brauchst, ruf mich einfach an.' },
          { id: '048-s4', before: '', options: ['Als', 'Wenn'], correct: 'Als', after: 'Tobias 2021 nach Köln zog, fand er schnell Freunde.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Separate wenn, als, and wann', ne: 'wenn, als र wann छुट्याउनुहोस्' },
        instruction: { en: 'Choose the only word that fits each context.', ne: 'हरेक प्रसंगमा मिल्ने एउटा मात्र सही शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Weißt du,',
          options: ['wenn', 'als', 'wann'],
          circled: 'wann',
          after: 'der Supermarkt schließt?',
        },
        slashItems: [
          { id: '048-s5', before: 'Können Sie mir sagen,', options: ['wenn', 'wann'], correct: 'wann', after: 'der nächste Bus fährt?' },
          { id: '048-s6', before: '', options: ['Wann', 'Wenn'], correct: 'Wenn', after: 'der Kurs zu Ende ist, gehen wir etwas essen.' },
          { id: '048-s7', before: 'Gestern Abend,', options: ['als', 'wann'], correct: 'als', after: 'ich nach Hause kam, schliefen alle schon.' },
          { id: '048-s8', before: '', options: ['Wann', 'Als'], correct: 'Wann', after: 'beginnen dieses Jahr die Sommerferien?' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Build the time clause (verb at the end!)', ne: 'समय देखाउने क्लज बनाउनुहोस् (भर्ब अन्त्यमा!)' },
        instruction: { en: 'Turn each cue into a complete als, wenn, or wann clause.', ne: 'दिएको संकेतलाई als, wenn वा wann प्रयोग गरेर सही क्लज बनाउनुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'als / ich / war / ein Kind',
          answer: 'Als ich ein Kind war',
          after: ', liebte ich Comics.',
        },
        transformItems: [
          {
            id: '048-t1',
            before: '',
            cue: 'als / ich / kam / nach Berlin',
            accepted: ['Als ich nach Berlin kam'],
            displayAnswer: 'Als ich nach Berlin kam',
            after: ', war es sehr kalt.',
          },
          {
            id: '048-t2',
            before: '',
            cue: 'wenn / es / regnet / morgen',
            accepted: ['Wenn es morgen regnet'],
            displayAnswer: 'Wenn es morgen regnet',
            after: ', bleiben wir drinnen.',
          },
          {
            id: '048-t3',
            before: 'Immer',
            cue: 'wenn / Jonas / hat / frei',
            accepted: ['wenn Jonas frei hat'],
            displayAnswer: 'wenn Jonas frei hat',
            after: ', spielt er Gitarre.',
          },
          {
            id: '048-t4',
            before: 'Ich weiß nicht,',
            cue: 'wann / der Film / fängt / an',
            accepted: ['wann der Film anfängt'],
            displayAnswer: 'wann der Film anfängt',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '048-own',
      cue: {
        en: 'Write one German sentence using Als (about a single past memory) OR Wenn (about a habit or "if").',
        ne: 'विगतको एकपटकको सम्झनामा Als वा बानी/शर्तमा Wenn प्रयोग गरेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Als ich ein Kind war, habe ich jeden Sommer bei meiner Oma gewohnt.',
      placeholder: {
        en: 'e.g. Als ich Kind war, ... / Wenn es regnet, ...',
        ne: 'जस्तै: Als ich Kind war, ... / Wenn es regnet, ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:als|wenn)\\s+\\S+\\s+\\S+'],
          [','],
        ],
        minWords: 6,
        hint: {
          en: 'Start with Als (for one past event) or Wenn (for present/future/if), include the comma, and put the verb at the end of that clause.',
          ne: 'Als (विगतमा एकपटक) वा Wenn (यदि/जब) बाट सुरु गरेर कमासहित पहिलो भागको भर्ब अन्त्यमा राख्नुहोस्।',
        },
        success: {
          en: 'Crystal-clear timing! You nailed the German when-split.',
          ne: 'एकदम प्रस्ट समय! als र wenn को फरक गज्जबले मिलाउनुभयो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 049 — Indirekte Fragen: ob & W-Fragen als Nebensatz
  // =========================================================================
  {
    id: '049',
    number: 49,
    sectionId: 5,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Indirekte Fragen: ob & W-Fragen als Nebensatz',
    enTitle: "Polite indirect questions with ob ('whether') & W-words",
    neTitle: 'घुमाउरो शिष्ट प्रश्न: ob र W-शब्द (भर्ब अन्त्यमा)',
    enSubtitle: 'Turn blunt questions into polite German using Können Sie mir sagen, ob / wann / wo ... + verb at the end.',
    neSubtitle: 'सीधा प्रश्नलाई शिष्ट बनाउन ob (कि/हो कि होइन) वा W-शब्दपछि भर्ब अन्त्यमा राख्नुहोस्।',
    patternPreview: 'Wissen Sie, ob der Zug pünktlich kommt? · Ich weiß nicht, wo der Ausgang ist.',
    sourceRef: 'A-Grammatik §8.5, B-Grammatik §8.6',
    thumbScene: 'pardon-lean-in',
    searchTerms: '049 49 a2 indirekte fragen: ob & w-fragen als nebensatz polite indirect questions with ob (\'whether\') & w-words घुमाउरो शिष्ट प्रश्न: ob र w-शब्द (भर्ब अन्त्यमा) turn blunt questions into polite german using können sie mir sagen, ob / wann / wo ... + verb at the end. सीधा प्रश्नलाई शिष्ट बनाउन ob (कि/हो कि होइन) वा w-शब्दपछि भर्ब अन्त्यमा राख्नुहोस्। wissen sie, ob der zug pünktlich kommt? · ich weiß nicht, wo der ausgang ist. a-grammatik §8.5, b-grammatik §8.6',
    colorKey: {
      aLabel: {
        en: 'Yes/No question -> ob + verb at end',
        ne: 'हो/होइन प्रश्न -> ob + अन्त्यमा भर्ब',
      },
      bLabel: {
        en: 'W-question -> W-word + verb at end',
        ne: 'W-प्रश्न -> W-शब्द + अन्त्यमा भर्ब',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Indirekte W-Fragen (wo, wann, wie viel ...)',
          en: 'Wrap any W-question in a polite opener + verb at the end',
          ne: 'W-प्रश्नलाई शिष्ट सुरुवातभित्र राख्नुहोस् र भर्ब अन्त्यमा पठाउनुहोस्',
        },
        explain: {
          en: 'To soften a direct W-question, add an opener like "Können Sie mir sagen," keep the W-word, and send the matching verb to the very end.',
          ne: 'सीधा W-प्रश्नलाई शिष्ट बनाउन "Können Sie mir sagen," जस्तो सुरुवात थप्नुहोस्, W-शब्द उस्तै राख्नुहोस् र मुख्य भर्ब अन्त्यमा पठाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Können Sie mir sagen, ' },
              {
                text: 'wo',
                tone: 'b',
                arrow: { en: 'keep the W-word', ne: 'W-शब्द यस्तै' },
                align: 'right',
              },
              { text: ' die nächste Apotheke ' },
              {
                text: 'ist',
                tone: 'b',
                arrow: { en: 'verb at end!', ne: 'भर्ब अन्त्यमा!' },
                pos: 'top',
                align: 'left',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'Can you tell me where the nearest pharmacy is?',
              ne: 'के तपाईं मलाई नजिकको औषधि पसल कहाँ छ भन्न सक्नुहुन्छ?',
            },
          },
          {
            parts: [
              { text: 'Ich weiß leider nicht, ' },
              {
                text: 'wann',
                tone: 'b',
                arrow: { en: 'W-word links', ne: 'W-शब्द जोड्छ' },
                align: 'right',
              },
              { text: ' das Geschäft heute ' },
              {
                text: 'schließt',
                tone: 'b',
                arrow: { en: 'verb goes last', ne: 'भर्ब अन्त्यमा' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: "Unfortunately I don't know when the shop closes today.",
              ne: 'आज पसल कति बजे बन्द हुन्छ मलाई थाहा छैन।',
            },
          },
        ],
        scene: 'pardon-lean-in',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Direct W-question -> Polite indirect W-question',
            ne: 'सीधा W-प्रश्न -> शिष्ट घुमाउरो W-प्रश्न',
          },
          headers: [
            { label: { en: 'Polite opener', ne: 'शिष्ट सुरुवात' } },
            { label: { en: 'W-word', ne: 'W-शब्द' }, tone: 'b' },
            { label: { en: 'Middle', ne: 'बीचको भाग' } },
            { label: { en: 'Verb at end', ne: 'अन्त्यमा भर्ब' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Können Sie mir sagen,' }, { text: 'wo', tone: 'b' }, { text: 'der Ausgang' }, { text: 'ist?', tone: 'b' }],
            [{ text: 'Wissen Sie,' }, { text: 'wie viel', tone: 'b' }, { text: 'das Ticket' }, { text: 'kostet?', tone: 'b' }],
            [{ text: 'Ich frage mich,' }, { text: 'warum', tone: 'b' }, { text: 'der Bus nicht' }, { text: 'kommt.', tone: 'b' }],
            [{ text: 'Sag mir bitte,' }, { text: 'um wie viel Uhr', tone: 'b' }, { text: 'du morgen' }, { text: 'ankommst.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'In Germany, walking up to a stranger and asking "Wo ist der Bahnhof?" sounds abrupt. Adding "Entschuldigung, können Sie mir sagen, wo der Bahnhof ist?" immediately earns a warm smile!',
          ne: 'जर्मनीमा अपरिचितलाई सीधै "Wo ist der Bahnhof?" भन्नु अलि रूखो सुनिन्छ। अगाडि "Entschuldigung, können Sie mir sagen, ..." थप्दा एकदम मिजासिलो सुनिन्छ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Entschuldigung, wissen Sie, ' },
              { text: 'wie lange', tone: 'b' },
              { text: ' die Fahrt zum Flughafen ' },
              { text: 'dauert', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Excuse me, do you know how long the ride to the airport takes?',
              ne: 'माफ गर्नुहोला, एयरपोर्ट पुग्न कति समय लाग्छ तपाईंलाई थाहा छ?',
            },
          },
          {
            parts: [
              { text: 'Lakshmi möchte wissen, ' },
              { text: 'wer', tone: 'b' },
              { text: ' heute das Seminar ' },
              { text: 'leitet', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi would like to know who is leading the seminar today.',
              ne: 'आज सेमिनार कसले चलाउँदै हुनुहुन्छ भनेर लक्ष्मी जान्न चाहन्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Kannst du mir erklären, ' },
              { text: 'wie', tone: 'b' },
              { text: ' diese App ' },
              { text: 'funktioniert', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Can you explain to me how this app works?',
              ne: 'यो एप कसरी चल्छ मलाई बुझाइदिन सक्छौ?',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Entschuldigung, können Sie mir sagen, ' },
              { text: 'von welchem Gleis', tone: 'b' },
              { text: ' der Zug nach Bonn ' },
              { text: 'abfährt', tone: 'b' },
              { text: '?' },
            ],
            gloss: { en: 'Excuse me, can you tell me which platform the train to Bonn leaves from?', ne: 'माफ गर्नुहोला, बोन जाने ट्रेन कुन प्लेटफर्मबाट छुट्छ भन्न सक्नुहुन्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Ja, gern! Der fährt von Gleis 7 ab.' }],
            gloss: { en: 'Yes, gladly! It leaves from platform 7.', ne: 'हुन्छ नि! प्लेटफर्म ७ बाट छुट्छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Ja/Nein-Fragen -> immer mit ob!',
          en: 'Turn Yes/No questions into indirect questions with ob (NEVER wenn!)',
          ne: 'हो/होइन प्रश्नलाई घुमाउरो बनाउँदा सधैँ ob (wenn कहिल्यै होइन!)',
        },
        explain: {
          en: 'When there is no W-word (a Yes/No question), link it with ob ("whether / if") and send the verb to the end — never use wenn.',
          ne: 'प्रश्नमा W-शब्द छैन (हो/होइन प्रश्न छ) भने ob ("कि / हो कि होइन") ले जोडेर भर्ब अन्त्यमा राख्नुहोस् — यहाँ wenn कहिल्यै नचलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wissen Sie, ' },
              {
                text: 'ob',
                tone: 'a',
                arrow: { en: 'Yes/No -> ob!', ne: 'हो/होइन -> ob!' },
                align: 'right',
              },
              { text: ' die Apotheke noch offen ' },
              {
                text: 'hat',
                tone: 'a',
                arrow: { en: 'verb at end', ne: 'भर्ब अन्त्यमा' },
                pos: 'top',
                align: 'left',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'Do you know whether the pharmacy is still open?',
              ne: 'औषधि पसल अझै खुला छ कि छैन तपाईंलाई थाहा छ?',
            },
          },
          {
            parts: [
              { text: 'Jonas fragt, ' },
              {
                text: 'ob',
                tone: 'a',
                arrow: { en: 'never "wenn"!', ne: '"wenn" नभन्नुहोस्!' },
                align: 'right',
              },
              { text: ' wir heute Abend zusammen ' },
              { text: 'kochen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: "Jonas is asking whether we're cooking together tonight.",
              ne: 'आज बेलुका सँगै पकाउने हो कि होइन भनेर जोनस सोध्दै छ।',
            },
          },
        ],
        scene: 'otc-aisle-consult',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Yes/No question -> Indirect ob-clause',
            ne: 'हो/होइन प्रश्न -> ob भएको घुमाउरो प्रश्न',
          },
          headers: [
            { label: { en: 'Direct Yes/No', ne: 'सीधा हो/होइन' } },
            { label: { en: 'Indirect with ob', ne: 'ob सँग घुमाउरो' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Kommt der Zug pünktlich?' }, { text: 'Wissen Sie, ob der Zug pünktlich kommt?', tone: 'a' }],
            [{ text: 'Kann man hier mit Karte zahlen?' }, { text: 'Darf ich fragen, ob man hier mit Karte zahlen kann?', tone: 'a' }],
            [{ text: 'Hast du morgen Zeit?' }, { text: 'Ich möchte wissen, ob du morgen Zeit hast.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Watch the #1 English trap! English uses "if" for both conditions and doubt, but German splits them strictly: wenn = condition ("यदि"), ob = yes/no doubt ("हो कि होइन"). Say "Ich weiß nicht, ob er kommt", never say "Ich weiß nicht, wenn er kommt".',
          ne: 'सबैभन्दा ठूलो ट्र्यापबाट बच्नुहोस्: अङ्ग्रेजीमा दुवैमा "if" चल्छ, तर जर्मनमा शर्तमा wenn ("यदि") र हो/होइन शंकामा ob ("हो कि होइन") लाग्छ! "Ich weiß nicht, ob er kommt" भन्नुहोस्, "Ich weiß nicht, wenn er kommt" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Können Sie mir sagen, ' },
              { text: 'ob', tone: 'a' },
              { text: ' ich dieses Medikament ohne Rezept ' },
              { text: 'bekomme', tone: 'a' },
              { text: '?' },
            ],
            gloss: {
              en: 'Can you tell me if I can get this medicine without a prescription?',
              ne: 'यो औषधि प्रेस्क्रिप्सनबिना पाइन्छ कि पाइँदैन भन्न सक्नुहुन्छ?',
            },
          },
          {
            parts: [
              { text: 'Wir wissen noch nicht, ' },
              { text: 'ob', tone: 'a' },
              { text: ' das Konzert draußen ' },
              { text: 'stattfindet', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: "We don't know yet whether the concert takes place outside.",
              ne: 'कन्सर्ट बाहिर हुन्छ कि हुँदैन हामीलाई अझै थाहा छैन।',
            },
          },
          {
            parts: [
              { text: 'Herr Klein fragt, ' },
              { text: 'ob', tone: 'a' },
              { text: ' alle Unterlagen schon ' },
              { text: 'angekommen sind', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Mr. Klein is asking whether all the documents have arrived yet.',
              ne: 'सबै कागजात आइपुगे कि आइपुगेनन् भनेर श्रीमान् क्लाइन सोध्दै हुनुहुन्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Entschuldigung, wissen Sie, ' },
              { text: 'ob', tone: 'a' },
              { text: ' dieser Bus zum Hauptbahnhof ' },
              { text: 'fährt', tone: 'a' },
              { text: '?' },
            ],
            gloss: { en: 'Excuse me, do you know if this bus goes to the main station?', ne: 'माफ गर्नुहोला, यो बस मेन स्टेसन जान्छ कि जाँदैन थाहा छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, genau! Steigen Sie einfach ein.' },
            ],
            gloss: { en: 'Yes, exactly! Just hop on.', ne: 'हो, ठ्याक्कै जान्छ! ढुक्कले चढ्नुहोस्।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Punkt oder Fragezeichen? Der Hauptsatz entscheidet!',
          en: 'Match the end punctuation to the outer main sentence',
          ne: 'पूर्णविराम कि प्रश्नचिह्न? पहिलो भाग हेरेर निर्णय गर्नुहोस्!',
        },
        explain: {
          en: 'Look at the opener to choose your punctuation: a statement opener ends with a period, while a question opener ends with a question mark.',
          ne: 'वाक्यको सुरुवात सामान्य भनाइ छ (जस्तै Ich weiß nicht) भने अन्त्यमा पूर्णविराम (.) राख्नुहोस्, र सुरुवात नै प्रश्न छ (जस्तै Wissen Sie) भने प्रश्नचिह्न (?) राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Ich möchte gern wissen',
                tone: 'a',
                arrow: { en: 'statement opener', ne: 'सामान्य सुरुवात' },
                align: 'right',
              },
              { text: ', ' },
              { text: 'ob', tone: 'a' },
              { text: ' hier noch ein Platz frei ' },
              {
                text: 'ist.',
                tone: 'a',
                arrow: { en: 'ends with period!', ne: 'अन्त्यमा पूर्णविराम!' },
                pos: 'top',
                align: 'left',
              },
            ],
            gloss: {
              en: 'I would like to know whether a seat is still free here.',
              ne: 'यहाँ अझै एउटा सिट खाली छ कि छैन म जान्न चाहन्छु।',
            },
          },
          {
            parts: [
              {
                text: 'Kannst du mir sagen',
                tone: 'b',
                arrow: { en: 'question opener', ne: 'प्रश्न सुरुवात' },
                align: 'right',
              },
              { text: ', ' },
              { text: 'wie lange', tone: 'b' },
              { text: ' das Museum heute geöffnet ' },
              {
                text: 'ist?',
                tone: 'b',
                arrow: { en: 'ends with ?!', ne: 'अन्त्यमा प्रश्नचिह्न!' },
                pos: 'top',
                align: 'left',
              },
            ],
            gloss: {
              en: 'Can you tell me how long the museum is open today?',
              ne: 'आज म्युजियम कतिबेरसम्म खुला रहन्छ तिमी भन्न सक्छौ?',
            },
          },
        ],
        scene: 'directions-map',
        sceneTone: 'b',
        memo: {
          en: 'Goethe exam bonus tip: "Ich weiß nicht, wo er wohnt." and "Ich frage mich, ob es regnet." end with a period — even though they contain a question inside!',
          ne: 'गोएथे परीक्षाको सजिलो टिप: "Ich weiß nicht, wo er wohnt." र "Ich frage mich, ob es regnet." भित्र प्रश्न भए पनि सुरुवात सामान्य वाक्य भएकाले अन्त्यमा पूर्णविराम (.) नै लाग्छ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ich habe keine Ahnung, ' },
              { text: 'wann', tone: 'b' },
              { text: ' Ben wieder zurück ' },
              { text: 'ist.', tone: 'b' },
            ],
            gloss: {
              en: 'I have no idea when Ben will be back.',
              ne: 'बेन कहिले फर्किन्छ मलाई पटक्कै थाहा छैन।',
            },
          },
          {
            parts: [
              { text: 'Darf ich fragen, ' },
              { text: 'ob', tone: 'a' },
              { text: ' Sie schon reserviert ' },
              { text: 'haben?', tone: 'a' },
            ],
            gloss: {
              en: 'May I ask whether you already have a reservation?',
              ne: 'तपाईंले पहिले नै रिजर्भ गरिसक्नुभएको छ कि छैन सोध्न मिल्छ?',
            },
          },
          {
            parts: [
              { text: 'Es ist noch unklar, ' },
              { text: 'ob', tone: 'a' },
              { text: ' wir am Freitag frei ' },
              { text: 'bekommen.', tone: 'a' },
            ],
            gloss: {
              en: "It's still unclear whether we'll get Friday off.",
              ne: 'शुक्रबार हामीले बिदा पाउँछौँ कि पाउँदैनौँ अझै टुंगो छैन।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Weißt du, ' },
              { text: 'ob', tone: 'a' },
              { text: ' Lena heute zur Party ' },
              { text: 'kommt?', tone: 'a' },
            ],
            gloss: { en: 'Do you know if Lena is coming to the party today?', ne: 'लेना आज पार्टीमा आउँछिन् कि आउँदिनन् तिमीलाई थाहा छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich weiß es nicht, ' },
              { text: 'aber sie hat gesagt, sie schreibt mir gleich.' },
            ],
            gloss: { en: "I don't know, but she said she'll text me right away.", ne: 'मलाई थाहा छैन, तर उनले एकैछिनमा म्यासेज गर्छु भनेकी थिइन्।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Wrap any W-question after a polite opener and move the verb to the end (Können Sie mir sagen, wo der Ausgang ist?).',
        'Turn any Yes/No question into an ob-clause — never use wenn for indirect questions (Wissen Sie, ob die Apotheke noch offen hat?).',
        'Match the end punctuation to the outer main clause: statement takes a period, question takes a question mark (Ich weiß nicht, wann er kommt.).',
      ],
      ne: [
        'शिष्ट सुरुवातपछि W-शब्द उस्तै राखेर भर्ब अन्त्यमा पठाउनुहोस् (Können Sie mir sagen, wo der Ausgang ist?)।',
        'हो/होइन प्रश्नलाई घुमाउरो बनाउँदा सधैँ ob प्रयोग गर्नुहोस्, wenn कहिल्यै होइन (Wissen Sie, ob die Apotheke noch offen hat?)।',
        'अन्त्यमा पूर्णविराम कि प्रश्नचिह्न भन्ने कुरा पहिलो मुख्य भागअनुसार तोकिन्छ (Ich weiß nicht, wann er kommt.)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 2,
        heading: { en: 'Choose ob, wenn, or the right W-word', ne: 'ob, wenn वा मिल्ने W-शब्द छान्नुहोस्' },
        instruction: { en: 'Tap the correct connector and verb form for each indirect question.', ne: 'हरेक घुमाउरो प्रश्नमा मिल्ने शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Wissen Sie,',
          options: ['ob', 'wenn'],
          circled: 'ob',
          after: 'hier ein Geldautomat ist?',
        },
        slashItems: [
          { id: '049-s1', before: 'Können Sie mir sagen,', options: ['ob', 'wenn'], correct: 'ob', after: 'man hier bar zahlen muss?' },
          { id: '049-s2', before: 'Ich weiß nicht, wo Lukas jetzt', options: ['wohnt', 'wohnen'], correct: 'wohnt', after: '.' },
          { id: '049-s3', before: 'Lakshmi fragt,', options: ['ob', 'wie viel'], correct: 'wie viel', after: 'das Monatsticket kostet.' },
          { id: '049-s4', before: 'Sag mir bitte,', options: ['ob', 'wenn'], correct: 'ob', after: 'du meine Nachricht bekommen hast.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Make W-questions polite', ne: 'W-प्रश्नलाई शिष्ट बनाउनुहोस्' },
        instruction: { en: 'Turn each direct W-question into an indirect clause with the verb at the end.', ne: 'सीधा W-प्रश्नलाई भर्ब अन्त्यमा राखेर घुमाउरो बनाउनुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Können Sie mir sagen,',
          cue: 'Wo ist die U-Bahn?',
          answer: 'wo die U-Bahn ist',
          after: '?',
        },
        transformItems: [
          {
            id: '049-t1',
            before: 'Können Sie mir sagen,',
            cue: 'Wo ist der Bahnhof?',
            accepted: ['wo der Bahnhof ist'],
            displayAnswer: 'wo der Bahnhof ist',
            after: '?',
          },
          {
            id: '049-t2',
            before: 'Wissen Sie,',
            cue: 'Wie viel kostet das Ticket?',
            accepted: ['wie viel das Ticket kostet', 'wieviel das Ticket kostet'],
            displayAnswer: 'wie viel das Ticket kostet',
            after: '?',
          },
          {
            id: '049-t3',
            before: 'Ich weiß nicht,',
            cue: 'Wann fängt der Kurs an?',
            accepted: ['wann der Kurs anfängt'],
            displayAnswer: 'wann der Kurs anfängt',
            after: '.',
          },
          {
            id: '049-t4',
            before: 'Kannst du mir sagen,',
            cue: 'Wie lange dauert der Film?',
            accepted: ['wie lange der Film dauert'],
            displayAnswer: 'wie lange der Film dauert',
            after: '?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Turn Yes/No questions into ob-clauses', ne: 'हो/होइन प्रश्नलाई ob क्लज बनाउनुहोस्' },
        instruction: { en: 'Rewrite each Yes/No question starting with ob and ending with the verb.', ne: 'हरेक हो/होइन प्रश्नलाई ob बाट सुरु गरी भर्ब अन्त्यमा राखेर लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Wissen Sie,',
          cue: 'Ist das Museum geöffnet?',
          answer: 'ob das Museum geöffnet ist',
          after: '?',
        },
        transformItems: [
          {
            id: '049-t5',
            before: 'Wissen Sie,',
            cue: 'Kommt der Zug pünktlich?',
            accepted: ['ob der Zug pünktlich kommt'],
            displayAnswer: 'ob der Zug pünktlich kommt',
            after: '?',
          },
          {
            id: '049-t6',
            before: 'Ich möchte wissen,',
            cue: 'Hat die Apotheke noch offen?',
            accepted: ['ob die Apotheke noch offen hat'],
            displayAnswer: 'ob die Apotheke noch offen hat',
            after: '.',
          },
          {
            id: '049-t7',
            before: 'Darf ich fragen,',
            cue: 'Kann man hier mit Karte zahlen?',
            accepted: ['ob man hier mit Karte zahlen kann'],
            displayAnswer: 'ob man hier mit Karte zahlen kann',
            after: '?',
          },
          {
            id: '049-t8',
            before: 'Hannah fragt,',
            cue: 'Hast du morgen Zeit?',
            accepted: ['ob du morgen Zeit hast'],
            displayAnswer: 'ob du morgen Zeit hast',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '049-own',
      cue: {
        en: 'Write one polite indirect question using "Können Sie mir sagen, ..." or "Wissen Sie, ob / wo / wann ...?"',
        ne: '"Können Sie mir sagen, ..." वा "Wissen Sie, ob / wo / wann ...?" बाट एउटा शिष्ट घुमाउरो प्रश्न लेख्नुहोस्।',
      },
      example: 'Können Sie mir sagen, ob die Apotheke heute noch geöffnet ist?',
      placeholder: {
        en: 'e.g. Wissen Sie, ob / wo ...?',
        ne: 'जस्तै: Wissen Sie, ob / wo ...?',
      },
      checkRule: {
        groups: [
          ['\\b(?:ob|wo|wann|wie|wer|was|warum|woher|wohin)\\b'],
          ['\\b(?:sagen|sag|wissen|weiss|weisst|fragen|frage|fragst|fragt|ahnung|unklar|kannst|darf)\\b|(?:können|könnten|möchte|weiß|weißt|erklären)'],
          [','],
        ],
        minWords: 6,
        hint: {
          en: 'Start with a polite opener like "Können Sie mir sagen," or "Wissen Sie,", add ob or a W-word, and send the verb to the end.',
          ne: '"Können Sie mir sagen," वा "Wissen Sie," बाट सुरु गरी ob वा W-शब्द राख्नुहोस् र भर्ब अन्त्यमा पठाउनुहोस्।',
        },
        success: {
          en: 'Super polite German! You sound right at home in Germany.',
          ne: 'एकदम शिष्ट र स्वाभाविक जर्मन! गज्जब सुनियो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 050 — Komparativ & Superlativ (so ... wie, -er als, am -sten)
  // =========================================================================
  {
    id: '050',
    number: 50,
    sectionId: 5,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Komparativ & Superlativ (so ... wie, -er als, am -sten)',
    enTitle: 'Comparing things: as ... as, -er than & the -est',
    neTitle: 'तुलना गर्ने तरिका: उस्तै (wie), बढी (-er als) र सबैभन्दा (am -sten)',
    enSubtitle: 'Compare equal things with so ... wie, unequal things with -er als, and top winners with am -sten / der -ste.',
    neSubtitle: 'बराबरमा so ... wie, फरकमा -er als र सबैभन्दा बढी/राम्रो देखाउन am -sten चलाउनुहोस्।',
    patternPreview: 'so groß wie · größer als · am größten · gut -> besser -> am besten',
    sourceRef: 'A-Grammatik §4.2, B-Grammatik §4.2',
    thumbScene: 'choice-coffee-tea',
    searchTerms: '050 50 a2 komparativ & superlativ (so ... wie, -er als, am -sten) comparing things: as ... as, -er than & the -est तुलना गर्ने तरिका: उस्तै (wie), बढी (-er als) र सबैभन्दा (am -sten) compare equal things with so ... wie, unequal things with -er als, and top winners with am -sten / der -ste. बराबरमा so ... wie, फरकमा -er als र सबैभन्दा बढी/राम्रो देखाउन am -sten चलाउनुहोस्। so groß wie · größer als · am größten · gut -> besser -> am besten a-grammatik §4.2, b-grammatik §4.2',
    colorKey: {
      aLabel: {
        en: 'Equal (so ... wie) vs. More (-er als)',
        ne: 'बराबर (so ... wie) र बढी (-er als)',
      },
      bLabel: {
        en: 'Top #1 (am -sten) & irregulars (besser/mehr/lieber)',
        ne: 'सबैभन्दा (am -sten) र विशेष रूप (besser/mehr)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'so ... wie vs. -er als & am -sten',
          en: 'Equal things use wie; unequal things use -er + als',
          ne: 'बराबरमा so ... wie, बढीमा -er als र सबैभन्दामा am -sten',
        },
        explain: {
          en: 'Compare equal things with (genau)so + plain adjective + wie, unequal things with -er + als, and the #1 winner with am + -sten.',
          ne: 'दुई कुरा बराबर हुँदा (genau)so + एड्जेक्टिभ + wie, एउटा अर्कोभन्दा बढी हुँदा -er + als र सबैभन्दा अगाडि हुँदा am + -sten प्रयोग गर्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Zug ist ' },
              {
                text: 'genauso schnell wie',
                tone: 'a',
                arrow: { en: 'equal: so ... wie', ne: 'बराबर: so ... wie' },
                align: 'right',
              },
              { text: ' das Auto.' },
            ],
            gloss: {
              en: 'The train is just as fast as the car.',
              ne: 'ट्रेन गाडीजत्तिकै छिटो छ।',
            },
          },
          {
            parts: [
              { text: 'München ist ' },
              {
                text: 'größer als',
                tone: 'a',
                arrow: { en: 'more: -er + als', ne: 'बढी: -er + als' },
                align: 'right',
              },
              { text: ' Freiburg, aber Berlin ist ' },
              {
                text: 'am größten',
                tone: 'b',
                arrow: { en: '#1: am -sten', ne: 'सबैभन्दा: am -sten' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Munich is bigger than Freiburg, but Berlin is the biggest.',
              ne: 'म्युनिख फ्राइबर्गभन्दा ठूलो छ, तर बर्लिन सबैभन्दा ठूलो छ।',
            },
          },
        ],
        scene: 'choice-coffee-tea',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Three comparison steps in German',
            ne: 'जर्मन तुलनाका तीन तह',
          },
          headers: [
            { label: { en: 'Equal (so ... wie)', ne: 'बराबर (so ... wie)' }, tone: 'a' },
            { label: { en: 'More (-er als)', ne: 'बढी (-er als)' }, tone: 'a' },
            { label: { en: 'Top #1 (am -sten)', ne: 'सबैभन्दा (am -sten)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'so schnell wie', tone: 'a' }, { text: 'schneller als', tone: 'a' }, { text: 'am schnellsten', tone: 'b' }],
            [{ text: 'so billig wie', tone: 'a' }, { text: 'billiger als', tone: 'a' }, { text: 'am billigsten', tone: 'b' }],
            [{ text: 'so teuer wie', tone: 'a' }, { text: 'teurer als', tone: 'a' }, { text: 'am teuersten', tone: 'b' }],
            [{ text: 'so dunkel wie', tone: 'a' }, { text: 'dunkler als', tone: 'a' }, { text: 'am dunkelsten', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali bridge: als = "भन्दा" (...भन्दा छिटो = schneller als) and genauso ... wie = "जत्तिकै" (...जत्तिकै छिटो = genauso schnell wie)! Never mix wie after -er: say "schneller als", not "schneller wie". Also watch teuer -> teurer and dunkel -> dunkler (they drop the inner e).',
          ne: 'नेपालीसँग ठ्याक्कै मिल्छ: als भनेको "भन्दा" र genauso ... wie भनेको "जत्तिकै"! -er पछि कहिल्यै wie नराख्नुहोस्: "schneller als" भन्नुहोस्, "schneller wie" नभन्नुहोस्। teuer -> teurer र dunkel -> dunkler मा बीचको e हट्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Das neue Café ist ' },
              { text: 'gemütlicher als', tone: 'a' },
              { text: ' die Mensa.' },
            ],
            gloss: {
              en: 'The new café is cozier than the campus cafeteria.',
              ne: 'नयाँ क्याफे कलेजको क्यान्टिनभन्दा आरामदायी छ।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi spricht Deutsch schon ' },
              { text: 'so flüssig wie', tone: 'a' },
              { text: ' Englisch.' },
            ],
            gloss: {
              en: 'Lakshmi already speaks German as fluently as English.',
              ne: 'लक्ष्मी अङ्ग्रेजीजत्तिकै प्रस्ट जर्मन बोल्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Mit dem Fahrrad bin ich morgens ' },
              { text: 'am schnellsten', tone: 'b' },
              { text: ' in der Stadt.' },
            ],
            gloss: {
              en: 'By bike I get downtown the fastest in the morning.',
              ne: 'साइकलमा म बिहान सहरमा सबैभन्दा छिटो पुग्छु।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Nehmen wir den Bus oder die U-Bahn?' }],
            gloss: { en: 'Should we take the bus or the subway?', ne: 'हामी बस चढ्ने कि यु-बान?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Die U-Bahn ist viel ' },
              { text: 'schneller als', tone: 'a' },
              { text: ' der Bus — und morgens ' },
              { text: 'am zuverlässigsten', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: 'The subway is much faster than the bus — and the most reliable in the morning.', ne: 'यु-बान बसभन्दा धेरै छिटो छ — र बिहान सबैभन्दा भरपर्दो पनि।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Umlaut & -esten (alt -> älter -> am ältesten)',
          en: 'Short adjectives with Umlaut and the extra -e- in -esten',
          ne: 'छोटा शब्दमा उम्लाउट (ä/ö/ü) र -t/-d/-z पछि -esten',
        },
        explain: {
          en: 'Many short one-syllable adjectives with a, o, or u get an Umlaut (alt -> älter), and stems ending in -t, -d, -s, -ß, or -z add -e- before -sten (except groß -> am größten).',
          ne: 'a, o, u भएका धेरैजसो छोटा शब्दमा उम्लाउट (ä/ö/ü) लाग्छ, र -t, -d, -s, -ß, -z मा टुंगिने शब्दमा उच्चारण सजिलो पार्न -esten थपिन्छ (तर groß मा am größten मात्र हुन्छ)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Im Januar ist es ' },
              {
                text: 'kälter als',
                tone: 'a',
                arrow: { en: 'a -> ä + -er', ne: 'a -> ä उम्लाउट' },
                align: 'right',
              },
              { text: ' im November, und im Februar ist es oft ' },
              {
                text: 'am kältesten',
                tone: 'b',
                arrow: { en: '-t adds -esten', ne: '-t पछि -esten' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: "In January it's colder than in November, and in February it's often the coldest.",
              ne: 'नोभेम्बरभन्दा जनवरीमा जाडो बढी हुन्छ, र फेब्रुअरीमा प्रायः सबैभन्दा जाडो हुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Mein Bruder ist ' },
              {
                text: 'jünger als',
                tone: 'a',
                arrow: { en: 'u -> ü + -er', ne: 'u -> ü उम्लाउट' },
                align: 'right',
              },
              { text: ' ich, aber er ist schon ' },
              { text: 'größer', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: "My brother is younger than me, but he's already taller.",
              ne: 'मेरो भाइ मभन्दा कान्छो छ, तर ऊ अहिले नै मभन्दा अग्लो छ।',
            },
          },
        ],
        scene: 'weather-elements',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'High-frequency Umlaut & -esten adjectives',
            ne: 'धेरै आउने उम्लाउट र -esten शब्दहरू',
          },
          headers: [
            { label: { en: 'Base', ne: 'मूल रूप' } },
            { label: { en: 'Komparativ', ne: 'बढी (-er)' }, tone: 'a' },
            { label: { en: 'Superlativ', ne: 'सबैभन्दा (am -sten)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'alt' }, { text: 'älter', tone: 'a' }, { text: 'am ältesten', tone: 'b' }],
            [{ text: 'kalt' }, { text: 'kälter', tone: 'a' }, { text: 'am kältesten', tone: 'b' }],
            [{ text: 'warm' }, { text: 'wärmer', tone: 'a' }, { text: 'am wärmsten', tone: 'b' }],
            [{ text: 'jung' }, { text: 'jünger', tone: 'a' }, { text: 'am jüngsten', tone: 'b' }],
            [{ text: 'kurz' }, { text: 'kürzer', tone: 'a' }, { text: 'am kürzesten', tone: 'b' }],
            [{ text: 'groß' }, { text: 'größer', tone: 'a' }, { text: 'am größten', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Careful with groß: it skips the extra e! Say "am größten", never say "am größesten". Also notice lang -> länger -> am längsten and stark -> stärker -> am stärksten.',
          ne: 'groß मा चाहिँ अतिरिक्त e राखिँदैन! "am größten" भन्नुहोस्, "am größesten" नभन्नुहोस्। त्यस्तै lang -> länger -> am längsten र stark -> stärker -> am stärksten पनि सम्झनुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Der Weg durch den Park ist ' },
              { text: 'kürzer als', tone: 'a' },
              { text: ' der Weg durch die Stadt.' },
            ],
            gloss: {
              en: 'The path through the park is shorter than the way through town.',
              ne: 'पार्क हुँदै जाने बाटो सहर हुँदै जाने बाटोभन्दा छोटो छ।',
            },
          },
          {
            parts: [
              { text: 'Im Sommer sind die Tage im Norden ' },
              { text: 'am längsten', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'In summer the days are longest in the north.',
              ne: 'गर्मीमा उत्तरतिर दिन सबैभन्दा लामा हुन्छन्।',
            },
          },
          {
            parts: [
              { text: 'Heute ist es viel ' },
              { text: 'wärmer als', tone: 'a' },
              { text: ' gestern.' },
            ],
            gloss: {
              en: 'Today it is much warmer than yesterday.',
              ne: 'हिजोभन्दा आज धेरै न्यानो छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wer ist in deiner Familie eigentlich am ältesten?' }],
            gloss: { en: 'Who is actually the oldest in your family?', ne: 'तिम्रो परिवारमा सबैभन्दा जेठो को हो नि?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Mein Opa ist ' },
              { text: 'am ältesten', tone: 'b' },
              { text: ', und meine Cousine Mia ist ' },
              { text: 'am jüngsten', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: 'My grandpa is the oldest, and my cousin Mia is the youngest.', ne: 'मेरो हजुरबुबा सबैभन्दा जेठो हुनुहुन्छ र मेरी कजिन मिया सबैभन्दा कान्छी छे।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Die 5 unregelmäßigen Stars: gut, viel, gern, hoch, nah',
          en: 'Lock in the five superstar irregular comparisons',
          ne: 'दैनिक चल्ने ५ विशेष रूप: gut, viel, gern, hoch, nah',
        },
        explain: {
          en: 'Five everyday words change shape when comparing — gut/besser, viel/mehr, gern/lieber, hoch/höher, and nah/näher — and you can also place a superlative right before a noun (der höchste Berg).',
          ne: 'gut, viel, gern, hoch र nah को तुलना रूप अलि फरक हुन्छ, र नाउनअगाडि आउँदा am को सट्टा der/die/das + -ste रूप प्रयोग हुन्छ (जस्तै der höchste Berg)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Tee schmeckt gut, Kaffee schmeckt ' },
              {
                text: 'besser',
                tone: 'b',
                arrow: { en: 'gut -> besser', ne: 'gut को विशेष रूप' },
                align: 'right',
              },
              { text: ', aber Chai trinke ich ' },
              {
                text: 'am liebsten',
                tone: 'b',
                arrow: { en: 'gern -> am liebsten', ne: 'gern को सबैभन्दा' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Tea tastes good, coffee tastes better, but I like drinking chai best.',
              ne: 'चिया मिठो छ, कफी अझै मिठो छ, तर मलाई सबैभन्दा बढी मसला चिया मन पर्छ।',
            },
          },
          {
            parts: [
              { text: 'Der Mount Everest ist ' },
              {
                text: 'höher als',
                tone: 'b',
                arrow: { en: 'hoch -> höher', ne: 'hoch को विशेष रूप' },
                align: 'right',
              },
              { text: ' die Zugspitze — er ist der ' },
              {
                text: 'höchste',
                tone: 'b',
                arrow: { en: 'before a noun', ne: 'नाउनअगाडि' },
                pos: 'top',
                align: 'left',
              },
              { text: ' Berg der Welt.' },
            ],
            gloss: {
              en: 'Mount Everest is higher than the Zugspitze — it is the highest mountain in the world.',
              ne: 'सगरमाथा चुगस्पित्जेभन्दा अग्लो छ — यो संसारको सबैभन्दा अग्लो हिमाल हो।',
            },
          },
        ],
        scene: 'gym-outdoors',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Memorize these 5 daily irregulars once and for all',
            ne: 'यी ५ विशेष रूप एकैपटक कण्ठ पार्नुहोस्',
          },
          headers: [
            { label: { en: 'Base', ne: 'मूल' } },
            { label: { en: 'Komparativ', ne: 'बढी' }, tone: 'b' },
            { label: { en: 'Superlativ', ne: 'सबैभन्दा' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'gut' }, { text: 'besser', tone: 'b' }, { text: 'am besten / der beste', tone: 'b' }],
            [{ text: 'viel' }, { text: 'mehr', tone: 'b' }, { text: 'am meisten / die meisten', tone: 'b' }],
            [{ text: 'gern' }, { text: 'lieber', tone: 'b' }, { text: 'am liebsten', tone: 'b' }],
            [{ text: 'hoch' }, { text: 'höher', tone: 'b' }, { text: 'am höchsten / der höchste', tone: 'b' }],
            [{ text: 'nah' }, { text: 'näher', tone: 'b' }, { text: 'am nächsten / der nächste', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Notice the sneaky letter swap: hoch loses its c in höher, while nah gains a c in am nächsten! Say "Ich trinke lieber Tee", never say "Ich trinke gerner Tee" or "guter".',
          ne: 'अक्षरको सानो चलाखी हेर्नुहोस्: hoch बाट höher बन्दा c हट्छ, तर nah बाट am nächsten बन्दा c थपिन्छ! "Ich trinke lieber Tee" भन्नुहोस्, "Ich trinke gerner Tee" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Heute habe ich ' },
              { text: 'mehr', tone: 'b' },
              { text: ' Zeit als gestern.' },
            ],
            gloss: {
              en: 'Today I have more time than yesterday.',
              ne: 'हिजोभन्दा आज मसँग धेरै समय छ।',
            },
          },
          {
            parts: [
              { text: 'Die Bäckerei an der Ecke ist ' },
              { text: 'am nächsten', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The bakery on the corner is the closest.',
              ne: 'कुनाको बेकरी सबैभन्दा नजिक छ।',
            },
          },
          {
            parts: [
              { text: 'Lukas spielt ' },
              { text: 'am liebsten', tone: 'b' },
              { text: ' Badminton im Park.' },
            ],
            gloss: {
              en: 'Lukas loves playing badminton in the park most of all.',
              ne: 'लुकासलाई पार्कमा ब्याडमिन्टन खेल्न सबैभन्दा बढी मन पर्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Lernst du lieber morgens oder abends?' }],
            gloss: { en: 'Do you prefer studying in the morning or evening?', ne: 'तिमीलाई बिहान पढ्न मन पर्छ कि बेलुका?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Morgens kann ich mich viel ' },
              { text: 'besser', tone: 'b' },
              { text: ' konzentrieren — da lerne ich ' },
              { text: 'am liebsten', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: 'In the morning I can focus much better — that is when I like studying best.', ne: 'बिहान मेरो ध्यान अझै राम्रो लाग्छ — मलाई त्यतिबेला नै पढ्न सबैभन्दा मन पर्छ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Compare equal things with so ... wie and unequal things with -er + als, never mixing wie into -er (Der Zug ist schneller als der Bus).',
        'Add an Umlaut on short a/o/u adjectives and -esten after -t/-d/-s/-z, except groß -> am größten (Im Februar ist es am kältesten).',
        'Lock in the five irregular stars: gut/besser, viel/mehr, gern/lieber, hoch/höher, nah/näher (Chai trinke ich am liebsten).',
      ],
      ne: [
        'बराबर तुलनामा so ... wie र बढी देखाउँदा -er + als चलाउनुहोस् (Der Zug ist schneller als der Bus)।',
        'छोटा शब्दमा उम्लाउट र -t/-d/-s/-z पछि -esten लाग्छ, तर groß मा am größten मात्र हुन्छ (Im Februar ist es am kältesten)।',
        'पाँच विशेष रूप कण्ठ पार्नुहोस्: gut/besser, viel/mehr, gern/lieber, hoch/höher र nah/näher (Chai trinke ich am liebsten)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose wie, als, or the right irregular form', ne: 'wie, als वा सही विशेष रूप छान्नुहोस्' },
        instruction: { en: 'Tap the exact word that completes each comparison.', ne: 'हरेक तुलना पूरा गर्ने सही शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Lena läuft schneller',
          options: ['wie', 'als'],
          circled: 'als',
          after: 'Tobias.',
        },
        slashItems: [
          { id: '050-s1', before: 'Dieses Buch ist genauso spannend', options: ['wie', 'als'], correct: 'wie', after: 'der Film.' },
          { id: '050-s2', before: 'Ein Zimmer im Zentrum ist teurer', options: ['wie', 'als'], correct: 'als', after: 'am Stadtrand.' },
          { id: '050-s3', before: 'Lakshmi trinkt', options: ['gerner', 'lieber'], correct: 'lieber', after: 'Tee als Cola.' },
          { id: '050-s4', before: 'Der Fernsehturm ist', options: ['hoher', 'höher'], correct: 'höher', after: 'als das Rathaus.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Build the Komparativ + als', ne: 'Komparativ (-er) + als बनाउनुहोस्' },
        instruction: { en: 'Turn each adjective cue into Komparativ + als (watch Umlauts and irregulars!).', ne: 'दिएको शब्दबाट Komparativ + als बनाउनुहोस् (उम्लाउट र विशेष रूप ध्यान दिनुहोस्!)।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Hamburg ist',
          cue: 'groß',
          answer: 'größer als',
          after: 'Bremen.',
        },
        transformItems: [
          {
            id: '050-t1',
            before: 'Im Winter ist es',
            cue: 'kalt',
            accepted: ['kälter als'],
            displayAnswer: 'kälter als',
            after: 'im Herbst.',
          },
          {
            id: '050-t2',
            before: 'Mein neues Handy ist',
            cue: 'gut',
            accepted: ['besser als'],
            displayAnswer: 'besser als',
            after: 'das alte.',
          },
          {
            id: '050-t3',
            before: 'Die Bahn ist heute',
            cue: 'teuer',
            accepted: ['teurer als'],
            displayAnswer: 'teurer als',
            after: 'letztes Jahr.',
          },
          {
            id: '050-t4',
            before: 'Jonas ist zwei Jahre',
            cue: 'jung',
            accepted: ['jünger als'],
            displayAnswer: 'jünger als',
            after: 'seine Schwester.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build the Superlativ (am -sten)', ne: 'Superlativ (am -sten) बनाउनुहोस्' },
        instruction: { en: 'Write the am -sten form for each adjective cue.', ne: 'हरेक शब्दको am -sten रूप लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Im Juli ist es hier',
          cue: 'warm',
          answer: 'am wärmsten',
          after: '.',
        },
        transformItems: [
          {
            id: '050-t5',
            before: 'Dieses Café gefällt mir',
            cue: 'gut',
            accepted: ['am besten'],
            displayAnswer: 'am besten',
            after: '.',
          },
          {
            id: '050-t6',
            before: 'Von allen deutschen Städten ist Berlin',
            cue: 'groß',
            accepted: ['am größten', 'am grössten'],
            displayAnswer: 'am größten',
            after: '.',
          },
          {
            id: '050-t7',
            before: 'Im Sommer esse ich',
            cue: 'gern',
            accepted: ['am liebsten'],
            displayAnswer: 'am liebsten',
            after: 'frische Mangos.',
          },
          {
            id: '050-t8',
            before: 'Der Weg durch den Park ist',
            cue: 'kurz',
            accepted: ['am kürzesten'],
            displayAnswer: 'am kürzesten',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '050-own',
      cue: {
        en: 'Compare two cities, drinks, or hobbies in German using -er als, so ... wie, or am -sten.',
        ne: 'दुईवटा सहर, पेय वा सोखलाई -er als, so ... wie वा am -sten बाट तुलना गर्दै एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Kathmandu ist wärmer als Berlin, aber ich mag beide Städte.',
      placeholder: {
        en: 'e.g. Tee ist besser als ... / ... ist am schönsten.',
        ne: 'जस्तै: Tee ist besser als ... / ... ist am schönsten.',
      },
      checkRule: {
        groups: [
          ['\\b(?:als|wie|am)\\b'],
          ['\\b(?:besser|mehr|lieber|schneller|teurer|billiger|interessanter|einfacher|besten|meisten|liebsten|schnellsten)\\b|(?:[a-zäöüß]+er\\s+als|am\\s+[a-zäöüß]+(?:s|ß)ten|so\\s+[a-zäöüß]+\\s+wie)'],
        ],
        minWords: 5,
        hint: {
          en: 'Use either "so ... wie", "...-er als" (or besser/lieber/mehr als), or "am ...-sten".',
          ne: '"so ... wie", "...-er als" (वा besser/lieber/mehr als) वा "am ...-sten" मध्ये एउटा प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Crisp comparison! You compared like a natural German speaker.',
          ne: 'एकदम सफा तुलना! स्वाभाविक जर्मन जस्तै सुनियो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 051 — Konjunktiv II: höfliche Bitten & Wünsche
  // =========================================================================
  {
    id: '051',
    number: 51,
    sectionId: 5,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Konjunktiv II: höfliche Bitten & Wünsche',
    enTitle: 'Sounding polite & warm: könnten, hätten, wären, würden',
    neTitle: 'शिष्ट र नरम अनुरोध: könnten, hätten, wären, würden',
    enSubtitle: 'Upgrade blunt requests into natural polite German for cafés, offices, clinics, and everyday favors.',
    neSubtitle: 'क्याफे, अफिस र दैनिक कुराकानीमा अनुरोधलाई नरम र शिष्ट बनाउन könnten, hätten, würden चलाउनुहोस्।',
    patternPreview: 'Könnten Sie mir bitte helfen? · Ich hätte gern einen Kaffee. · Würden Sie kurz warten?',
    sourceRef: 'A-Grammatik §1.4.1, B-Grammatik §1.6.2',
    thumbScene: 'cafe-counter',
    searchTerms: '051 51 a2 konjunktiv ii: höfliche bitten & wünsche sounding polite & warm: könnten, hätten, wären, würden शिष्ट र नरम अनुरोध: könnten, hätten, wären, würden upgrade blunt requests into natural polite german for cafés, offices, clinics, and everyday favors. क्याफे, अफिस र दैनिक कुराकानीमा अनुरोधलाई नरम र शिष्ट बनाउन könnten, hätten, würden चलाउनुहोस्। könnten sie mir bitte helfen? · ich hätte gern einen kaffee. · würden sie kurz warten? a-grammatik §1.4.1, b-grammatik §1.6.2',
    colorKey: {
      aLabel: {
        en: 'Polite modals (könnten, dürften, hätten gern)',
        ne: 'शिष्ट रूप (könnten, hätten gern)',
      },
      bLabel: {
        en: 'Polite würden + base verb at end',
        ne: 'शिष्ट würden + अन्त्यमा भर्ब',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Ich hätte gern ... / Könnten Sie ...? / Dürfte ich ...?',
          en: 'Order warmly and ask polite favors with umlauted verbs',
          ne: 'होटेल, क्याफे र अफिसमा नरम अनुरोध: hätte gern, könnten, dürfte',
        },
        explain: {
          en: 'Add an umlaut to haben, können, or dürfen (hätte, könnte, dürfte) to turn blunt orders into warm, polite German.',
          ne: 'haben, können र dürfen मा उम्लाउट थपेर (hätte, könnte, dürfte) सीधो मागलाई एकदम शिष्ट र नरम अनुरोध बनाउन सकिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Hallo! ' },
              {
                text: 'Ich hätte gern',
                tone: 'a',
                arrow: { en: "I'd like (polite)", ne: 'मलाई ... चाहियो (शिष्ट)' },
                align: 'right',
              },
              { text: ' einen Cappuccino und ein Croissant, bitte.' },
            ],
            gloss: {
              en: "Hi! I'd like a cappuccino and a croissant, please.",
              ne: 'नमस्ते! मलाई एउटा क्यापुचिनो र एउटा क्रोसाँ दिनुहोस् न।',
            },
          },
          {
            parts: [
              { text: 'Entschuldigung, ' },
              {
                text: 'könnten Sie',
                tone: 'a',
                arrow: { en: 'Could you...?', ne: 'के तपाईं ... सक्नुहुन्छ?' },
                align: 'right',
              },
              { text: ' mir bitte kurz ' },
              {
                text: 'helfen',
                tone: 'b',
                arrow: { en: 'base verb last', ne: 'मूल भर्ब अन्त्यमा' },
                pos: 'top',
                align: 'left',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'Excuse me, could you please help me for a second?',
              ne: 'माफ गर्नुहोला, के तपाईं मलाई एकछिन मद्दत गर्न सक्नुहुन्छ?',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Instant politeness upgrade for daily Germany',
            ne: 'दैनिक जर्मनलाई तुरुन्त शिष्ट बनाउने तालिका',
          },
          headers: [
            { label: { en: 'Direct (blunt)', ne: 'सीधा रूप' } },
            { label: { en: 'Polite Konjunktiv II', ne: 'शिष्ट Konjunktiv II' }, tone: 'a' },
            { label: { en: 'When to use', ne: 'कहाँ चलाउने?' } },
          ],
          rows: [
            [{ text: 'Ich will einen Tee.' }, { text: 'Ich hätte gern einen Tee.', tone: 'a' }, { text: 'Cafés, shops, bakeries' }],
            [{ text: 'Können Sie warten?' }, { text: 'Könnten Sie kurz warten?', tone: 'a' }, { text: 'Strangers, offices' }],
            [{ text: 'Kannst du mir helfen?' }, { text: 'Könntest du mir helfen?', tone: 'a' }, { text: 'Friends, classmates' }],
            [{ text: 'Darf ich das Fenster öffnen?' }, { text: 'Dürfte ich das Fenster öffnen?', tone: 'a' }, { text: 'Extra polite permission' }],
          ],
        },
        memo: {
          en: 'Nepali softens requests with "गरिदिनुहुन्छ कि?" or "पाइन्छ होला?". German creates that exact warmth with umlauts: können -> könnten, haben -> hätten, dürfen -> dürften! At a bakery, say "Ich hätte gern zwei Brötchen", never say "Ich will zwei Brötchen".',
          ne: 'नेपालीमा "गरिदिनुहुन्छ कि?" वा "पाइन्छ होला?" भनेर नरम पारिएजस्तै जर्मनमा उम्लाउट थपिन्छ: können -> könnten, haben -> hätten! बेकरीमा "Ich hätte gern zwei Brötchen" भन्नुहोस्, "Ich will zwei Brötchen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Dürfte ich', tone: 'a' },
              { text: ' Sie kurz etwas ' },
              { text: 'fragen', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Might I ask you something quickly?',
              ne: 'के म तपाईंलाई एकछिन एउटा कुरा सोध्न सक्छु?',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              { text: 'hätten gern', tone: 'a' },
              { text: ' die Rechnung, bitte.' },
            ],
            gloss: {
              en: "We'd like the bill, please.",
              ne: 'हामीलाई बिल ल्याइदिनुहोस् न।',
            },
          },
          {
            parts: [
              { text: 'Könntest du', tone: 'a' },
              { text: ' mir heute Abend deine Notizen ' },
              { text: 'schicken', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Could you send me your notes tonight?',
              ne: 'के तिमी मलाई आज बेलुका तिम्रो नोट पठाइदिन सक्छौ?',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Guten Tag! Was darf es sein?' }],
            gloss: { en: 'Good day! What can I get you?', ne: 'नमस्ते! के लिने हुनुहुन्छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Hallo! ' },
              { text: 'Ich hätte gern', tone: 'a' },
              { text: ' eine Brezel und einen Hafer-Cappuccino, bitte.' },
            ],
            gloss: { en: "Hi! I'd like a pretzel and an oat cappuccino, please.", ne: 'नमस्ते! मलाई एउटा ब्रेत्सेल र एउटा ओट क्यापुचिनो दिनुहोस् न।' },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Gern! Für hier oder zum Mitnehmen?' }],
            gloss: { en: 'Gladly! For here or to go?', ne: 'हुन्छ नि! यहीँ खाने कि लिएर जाने?' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Würden Sie bitte ... + Infinitiv?',
          en: 'Use würden + base verb at the end for any everyday action',
          ne: 'जुनसुकै काम अनुरोध गर्न würden + अन्त्यमा मूल भर्ब',
        },
        explain: {
          en: 'For any regular action like closing a window, repeating a word, or watching your bag, put würden in front and the plain verb at the very end.',
          ne: 'झ्याल बन्द गर्ने, दोहोर्‍याएर भन्ने वा एकछिन कुर्ने जस्ता जुनसुकै काम शिष्ट रूपले अनुरोध गर्न würden अगाडि र मूल भर्ब अन्त्यमा राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Würden Sie',
                tone: 'b',
                arrow: { en: 'Would you...?', ne: 'के तपाईं गरिदिनुहुन्छ?' },
                align: 'right',
              },
              { text: ' bitte das Fenster ' },
              {
                text: 'schließen',
                tone: 'b',
                arrow: { en: 'base verb at end', ne: 'मूल भर्ब अन्त्यमा' },
                pos: 'top',
                align: 'left',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'Would you please close the window?',
              ne: 'के तपाईं झ्याल बन्द गरिदिनुहुन्छ कि?',
            },
          },
          {
            parts: [
              {
                text: 'Würdest du',
                tone: 'b',
                arrow: { en: 'friendly du form', ne: 'साथीभाइको du रूप' },
                align: 'right',
              },
              { text: ' kurz auf meinen Rucksack ' },
              { text: 'aufpassen', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Would you watch my backpack for a second?',
              ne: 'एकछिन मेरो ब्याग हेरिदिन्छौ?',
            },
          },
        ],
        scene: 'favor-empty-chair',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Forms of würden + plain verb at the end',
            ne: 'würden का रूप + अन्त्यमा मूल भर्ब',
          },
          headers: [
            { label: { en: 'Person', ne: 'व्यक्ति' } },
            { label: { en: 'würden form', ne: 'würden रूप' }, tone: 'b' },
            { label: { en: 'Example', ne: 'उदाहरण' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'ich / er / sie / es' }, { text: 'würde', tone: 'b' }, { text: 'Ich würde gern mitkommen.', tone: 'b' }],
            [{ text: 'du' }, { text: 'würdest', tone: 'b' }, { text: 'Würdest du kurz warten?', tone: 'b' }],
            [{ text: 'wir / sie / Sie' }, { text: 'würden', tone: 'b' }, { text: 'Würden Sie das wiederholen?', tone: 'b' }],
            [{ text: 'ihr' }, { text: 'würdet', tone: 'b' }, { text: 'Würdet ihr mir helfen?', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Keep it sleek: never stack würden with haben, sein, or modals! Say "Könnten Sie langsamer sprechen?", not "Würden Sie langsamer sprechen können?".',
          ne: 'वाक्यलाई छरितो राख्नुहोस्: haben, sein वा Modalverben सँग würden नजोड्नुहोस्! "Könnten Sie langsamer sprechen?" भन्नुहोस्, "Würden Sie langsamer sprechen können?" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Würden Sie', tone: 'b' },
              { text: ' Ihren Nachnamen bitte ' },
              { text: 'buchstabieren', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Would you please spell your last name?',
              ne: 'के तपाईं आफ्नो थर स्पेल गरिदिनुहुन्छ?',
            },
          },
          {
            parts: [
              { text: 'Würdest du', tone: 'b' },
              { text: ' mir das Salz ' },
              { text: 'reichen', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Would you pass me the salt?',
              ne: 'तिमी मलाई नुन यता पास गरिदिन्छौ?',
            },
          },
          {
            parts: [
              { text: 'Würdet ihr', tone: 'b' },
              { text: ' die Musik ein bisschen leiser ' },
              { text: 'machen', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Would you all turn the music down a little?',
              ne: 'के तिमीहरू गीत अलि सानो बनाइदिन्छौ?',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Entschuldigung, ' },
              { text: 'würden Sie', tone: 'b' },
              { text: ' bitte ein Foto von uns ' },
              { text: 'machen', tone: 'b' },
              { text: '?' },
            ],
            gloss: { en: 'Excuse me, would you please take a photo of us?', ne: 'माफ गर्नुहोला, के तपाईं हाम्रो एउटा फोटो खिचिदिनुहुन्छ?' },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Klar, sehr gern! Geben Sie mir einfach Ihr Handy.' }],
            gloss: { en: 'Sure, gladly! Just hand me your phone.', ne: 'हुन्छ नि, खुसीसाथ! मोबाइल यता दिनुहोस्।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Wünsche mit wäre gern & freundliche Weichmacher',
          en: 'Share gentle wishes with wäre gern and warm softeners',
          ne: 'रहर बताउन wäre gern र वाक्य नरम पार्ने शब्द (mal, vielleicht)',
        },
        explain: {
          en: 'Express cozy wishes with wäre gern ("would love to be") or hätte gern, and sprinkle in bitte, mal, kurz, or vielleicht to sound genuinely warm.',
          ne: 'रहर वा कल्पना बताउन wäre gern वा hätte gern चलाउनुहोस्, र अनुरोधमा bitte, mal, kurz वा vielleicht थप्दा बोली झनै मिठो सुनिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'wäre',
                tone: 'a',
                arrow: { en: 'I would be', ne: 'म हुन्थेँ' },
                align: 'right',
              },
              { text: ' jetzt so gern am Meer!' },
            ],
            gloss: {
              en: "I'd so love to be at the sea right now!",
              ne: 'अहिले समुद्रको किनारमा हुन पाए कस्तो मज्जा हुन्थ्यो!',
            },
          },
          {
            parts: [
              { text: 'Könntest du', tone: 'a' },
              { text: ' ' },
              {
                text: 'vielleicht mal',
                tone: 'b',
                arrow: { en: 'warm softeners', ne: 'नरम बनाउने शब्द' },
                align: 'right',
              },
              { text: ' meinen Text ' },
              {
                text: 'lesen',
                tone: 'b',
                arrow: { en: 'verb at end', ne: 'भर्ब अन्त्यमा' },
                pos: 'top',
                align: 'left',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'Could you maybe take a quick look at my text?',
              ne: 'के तिमी एकचोटि मेरो लेख हेरिदिन सक्छौ?',
            },
          },
        ],
        scene: 'thinking-pause',
        sceneTone: 'a',
        memo: {
          en: 'Tiny words like kurz ("briefly"), mal ("just once"), and vielleicht ("maybe") do huge social work in Germany — just like adding "एकछिन" or "न" in Kathmandu Nepali!',
          ne: 'जर्मनमा kurz ("एकछिन"), mal ("एकचोटि") र vielleicht ("सायद/मिल्छ भने") थप्दा कुराकानी एकदम आत्मीय हुन्छ — ठ्याक्कै नेपालीमा "एकछिन हेरिदेऊ न" भनेजस्तै!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ich ' },
              { text: 'hätte', tone: 'a' },
              { text: ' gern mehr Zeit zum Reisen.' },
            ],
            gloss: {
              en: "I'd love to have more time for traveling.",
              ne: 'मसँग घुम्नका लागि अझै धेरै समय भइदिए हुन्थ्यो।',
            },
          },
          {
            parts: [
              { text: 'Das ' },
              { text: 'wäre', tone: 'a' },
              { text: ' wirklich super lieb von dir!' },
            ],
            gloss: {
              en: 'That would be really super kind of you!',
              ne: 'त्यसो गरिदियौ भने तिम्रो ठूलो गुन लाग्ने थियो!',
            },
          },
          {
            parts: [
              { text: 'Könnten Sie', tone: 'a' },
              { text: ' das ' },
              { text: 'vielleicht noch mal', tone: 'b' },
              { text: ' langsam ' },
              { text: 'wiederholen', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Could you maybe repeat that slowly one more time?',
              ne: 'के तपाईं त्यो फेरि एकचोटि बिस्तारै दोहोर्‍याइदिनुहुन्छ?',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Könntest du', tone: 'a' },
              { text: ' mir morgen ' },
              { text: 'kurz', tone: 'b' },
              { text: ' beim Umzug ' },
              { text: 'helfen', tone: 'b' },
              { text: '?' },
            ],
            gloss: { en: 'Could you quickly help me with moving tomorrow?', ne: 'भोलि सामान सार्न एकछिन मद्दत गर्न सक्छौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Klar! Um wie viel Uhr ' },
              { text: 'wäre', tone: 'a' },
              { text: ' es für dich gut?' },
            ],
            gloss: { en: 'Sure! What time would work well for you?', ne: 'पक्का! तिमीलाई कति बजे ठिक होला?' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use hätte gern, könnten, and dürfte to sound warm and polite in cafés, shops, and offices (Ich hätte gern einen Kaffee).',
        'Use würden + base verb at the end for polite everyday favors with regular verbs (Würden Sie bitte das Fenster schließen?).',
        'Express wishes with wäre gern and soften requests with bitte, kurz, mal, or vielleicht (Das wäre super lieb von dir!).',
      ],
      ne: [
        'क्याफे, पसल र अफिसमा शिष्ट बोल्न hätte gern, könnten र dürfte चलाउनुहोस् (Ich hätte gern einen Kaffee)।',
        'सामान्य भर्बसँग शिष्ट अनुरोध गर्न würden + अन्त्यमा मूल भर्ब राख्नुहोस् (Würden Sie bitte das Fenster schließen?)।',
        'रहर बताउन wäre gern चलाउनुहोस् र अनुरोध नरम पार्न bitte, kurz, mal वा vielleicht थप्नुहोस् (Das wäre super lieb von dir!)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right polite Konjunktiv II verb', ne: 'मिल्ने शिष्ट Konjunktiv II भर्ब छान्नुहोस्' },
        instruction: { en: 'Tap the polite form that matches the sentence.', ne: 'हरेक वाक्यमा मिल्ने शिष्ट रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Guten Tag, ich',
          options: ['hätte', 'wäre'],
          circled: 'hätte',
          after: 'gern zwei Brötchen.',
        },
        slashItems: [
          { id: '051-s1', before: 'Entschuldigung,', options: ['könnten', 'hätten'], correct: 'könnten', after: 'Sie mir kurz helfen?' },
          { id: '051-s2', before: '', options: ['Dürfte', 'Wäre'], correct: 'Dürfte', after: 'ich hier kurz mein Handy laden?' },
          { id: '051-s3', before: 'Ich', options: ['hätte', 'wäre'], correct: 'wäre', after: 'jetzt wirklich gern im Urlaub!' },
          { id: '051-s4', before: '', options: ['Würden', 'Hätten'], correct: 'Würden', after: 'Sie bitte etwas lauter sprechen?' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Upgrade direct orders into polite requests', ne: 'सीधा आदेशलाई शिष्ट अनुरोध बनाउनुहोस्' },
        instruction: { en: 'Rewrite each blunt cue using the polite Konjunktiv II pattern.', ne: 'सीधा वाक्यलाई शिष्ट Konjunktiv II मा बदल्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'Ich will einen Tee. (hätte gern)',
          answer: 'Ich hätte gern einen Tee',
          after: '.',
        },
        transformItems: [
          {
            id: '051-t1',
            before: '',
            cue: 'Ich will einen Kaffee. (hätte gern)',
            accepted: ['Ich hätte gern einen Kaffee', 'Ich hätte gerne einen Kaffee'],
            displayAnswer: 'Ich hätte gern einen Kaffee',
            after: '.',
          },
          {
            id: '051-t2',
            before: '',
            cue: 'Öffnen Sie bitte die Tür! (Würden Sie)',
            accepted: ['Würden Sie bitte die Tür öffnen', 'Würden Sie die Tür bitte öffnen'],
            displayAnswer: 'Würden Sie bitte die Tür öffnen',
            after: '?',
          },
          {
            id: '051-t3',
            before: '',
            cue: 'Kannst du mir helfen? (Könntest du)',
            accepted: ['Könntest du mir helfen', 'Könntest du mir bitte helfen'],
            displayAnswer: 'Könntest du mir helfen',
            after: '?',
          },
          {
            id: '051-t4',
            before: '',
            cue: 'Warten Sie kurz! (Könnten Sie)',
            accepted: ['Könnten Sie kurz warten', 'Könnten Sie bitte kurz warten'],
            displayAnswer: 'Könnten Sie kurz warten',
            after: '?',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Choose the natural everyday form', ne: 'स्वाभाविक दैनिक शिष्ट रूप छान्नुहोस्' },
        instruction: { en: 'Pick the sentence part that sounds natural in modern Germany.', ne: 'आजको जर्मनीमा स्वाभाविक सुनिने भाग छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Im Restaurant: Wir',
          options: ['wollen', 'hätten gern'],
          circled: 'hätten gern',
          after: 'die Speisekarte, bitte.',
        },
        slashItems: [
          { id: '051-s5', before: 'Zu einer Freundin:', options: ['Würdest du', 'Würden Sie'], correct: 'Würdest du', after: 'mal kurz auf meine Tasche aufpassen?' },
          { id: '051-s6', before: 'Am Telefon: Das', options: ['würde sein', 'wäre'], correct: 'wäre', after: 'sehr nett von Ihnen.' },
          { id: '051-s7', before: 'Im Büro:', options: ['Könnten Sie', 'Würden Sie können'], correct: 'Könnten Sie', after: 'mir die Datei noch einmal schicken?' },
          { id: '051-s8', before: 'Beim Arzt: Ich', options: ['hätte gern', 'habe gern'], correct: 'hätte gern', after: 'einen Termin am Nachmittag.' },
        ],
      },
    ],
    yourTurn: {
      id: '051-own',
      cue: {
        en: 'Write one polite German request or café order using könnten, würden, dürfte, or hätte gern.',
        ne: 'könnten, würden, dürfte वा hätte gern प्रयोग गरेर एउटा शिष्ट जर्मन अनुरोध वा क्याफे अर्डर लेख्नुहोस्।',
      },
      example: 'Könnten Sie mir bitte sagen, wo der nächste Bahnhof ist?',
      placeholder: {
        en: 'e.g. Ich hätte gern ... / Könnten Sie bitte ...?',
        ne: 'जस्तै: Ich hätte gern ... / Könnten Sie bitte ...?',
      },
      checkRule: {
        groups: [
          ['(?:^|[^a-zäöüß])(?:hätte|hättest|hättet|hätten|könnte|könntest|könntet|könnten|würde|würdest|würdet|würden|dürfte|dürftest|dürftet|dürften|wäre|wärst|wärest|wärt|wäret|wären)(?=[^a-zäöüß]|$)'],
        ],
        minWords: 4,
        hint: {
          en: 'Use a polite Konjunktiv II verb like hätte gern, könnten, könntest, würden, dürften, or wäre.',
          ne: 'hätte gern, könnten, könntest, würden, dürften वा wäre जस्तो शिष्ट Konjunktiv II भर्ब प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'So polite and warm! Every café and office in Germany will love that.',
          ne: 'एकदम शिष्ट र मिठो! जर्मनीको जुनसुकै क्याफे वा अफिसमा गज्जब सुनिन्छ।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 052 — Konjunktiv II: Ratschläge & irreale Bedingungen
  // =========================================================================
  {
    id: '052',
    number: 52,
    sectionId: 5,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Konjunktiv II: Ratschläge & irreale Bedingungen',
    enTitle: "Giving advice (solltest) & imagining unreal 'what ifs'",
    neTitle: "सल्लाह दिने (solltest) र काल्पनिक 'यदि ... भए' वाक्य",
    enSubtitle: 'Recommend ideas gently with solltest and imagine present unreal worlds with Wenn ..., würde/hätte/wäre ....',
    neSubtitle: 'सल्लाह दिन solltest, र अहिलेको काल्पनिक अवस्था बताउन Wenn ... hätte/wäre/würde प्रयोग गर्नुहोस्।',
    patternPreview: 'Du solltest mehr schlafen. · Wenn ich mehr Zeit hätte, würde ich öfter reisen.',
    sourceRef: 'A-Grammatik §1.4.2, B-Grammatik §1.6.2',
    thumbScene: 'support-comfort',
    searchTerms: '052 52 b1 konjunktiv ii: ratschläge & irreale bedingungen giving advice (solltest) & imagining unreal \'what ifs\' सल्लाह दिने (solltest) र काल्पनिक \'यदि ... भए\' वाक्य recommend ideas gently with solltest and imagine present unreal worlds with wenn ..., würde/hätte/wäre .... सल्लाह दिन solltest, र अहिलेको काल्पनिक अवस्था बताउन wenn ... hätte/wäre/würde प्रयोग गर्नुहोस्। du solltest mehr schlafen. · wenn ich mehr zeit hätte, würde ich öfter reisen. a-grammatik §1.4.2, b-grammatik §1.6.2',
    colorKey: {
      aLabel: {
        en: 'Friendly advice (du solltest / an deiner Stelle)',
        ne: 'सल्लाह (du solltest / तिम्रो ठाउँमा भए)',
      },
      bLabel: {
        en: 'Unreal if-clause (hätte / wäre / würde)',
        ne: 'काल्पनिक शर्त (hätte / wäre / würde)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Ratschläge: Du solltest ... / An deiner Stelle würde ich ...',
          en: 'Give warm, zero-pressure advice with solltest or an deiner Stelle',
          ne: 'साथीलाई नरम सल्लाह दिन du solltest वा An deiner Stelle würde ich ...',
        },
        explain: {
          en: 'Use solltest ("should") or "An deiner Stelle würde ich ..." ("If I were you, I would...") to recommend helpful ideas without sounding bossy.',
          ne: 'आदेश नदिई मिठो तरिकाले सल्लाह दिन du solltest ("...गर्नुपर्छ/गर्दा राम्रो") वा An deiner Stelle würde ich ... ("म तिम्रो ठाउँमा भएको भए ...") चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Du ' },
              {
                text: 'solltest',
                tone: 'a',
                arrow: { en: 'friendly "should"', ne: 'नरम सल्लाह' },
                align: 'right',
              },
              { text: ' heute früher ins Bett ' },
              {
                text: 'gehen',
                tone: 'a',
                arrow: { en: 'verb at end', ne: 'भर्ब अन्त्यमा' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'You should go to bed earlier today.',
              ne: 'तिमी आज अलि छिटै सुत्न जाँदा राम्रो हुन्छ।',
            },
          },
          {
            parts: [
              {
                text: 'An deiner Stelle',
                tone: 'a',
                arrow: { en: 'in your shoes', ne: 'तिम्रो ठाउँमा भए' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'würde',
                tone: 'b',
                arrow: { en: 'verb in Slot 2', ne: 'भर्ब ठाउँ २ मा' },
                pos: 'top',
                align: 'center',
              },
              { text: ' ich direkt mit dem Arzt ' },
              { text: 'sprechen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'If I were you, I would talk directly to the doctor.',
              ne: 'म तिम्रो ठाउँमा भएको भए सिधै डाक्टरसँग कुरा गर्थेँ।',
            },
          },
        ],
        scene: 'support-comfort',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Ready-to-use advice frames for everyday chat & Goethe B1',
            ne: 'दैनिक कुराकानी र B1 परीक्षाका सल्लाह फ्रेमहरू',
          },
          headers: [
            { label: { en: 'Advice starter', ne: 'सल्लाह सुरुवात' }, tone: 'a' },
            { label: { en: 'Rest + Verb at end', ne: 'बाँकी + अन्त्यमा भर्ब' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Du solltest', tone: 'a' }, { text: 'mehr Wasser trinken.', tone: 'b' }],
            [{ text: 'Ihr solltet', tone: 'a' }, { text: 'eine kurze Pause machen.', tone: 'b' }],
            [{ text: 'Sie sollten', tone: 'a' }, { text: 'den Vertrag genau lesen.', tone: 'b' }],
            [{ text: 'An deiner Stelle würde ich', tone: 'a' }, { text: 'die Stelle annehmen.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Notice that sollen and wollen NEVER take an umlaut in Konjunktiv II: du solltest, wir sollten, ich wollte! Compare "Du musst lernen" (strict) vs. "Du solltest lernen" (helpful friend).',
          ne: 'ध्यान दिनुहोस्: sollen र wollen मा Konjunktiv II हुँदा उम्लाउट लाग्दैन (solltest, sollten)! "Du musst schlafen" कडा आदेश हो भने "Du solltest schlafen" आत्मीय सल्लाह हो।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Du ' },
              { text: 'solltest', tone: 'a' },
              { text: ' dir das neue Museum unbedingt ' },
              { text: 'anschauen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'You should definitely check out the new museum.',
              ne: 'तिमीले त्यो नयाँ म्युजियम पक्कै हेर्नुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'An deiner Stelle', tone: 'a' },
              { text: ' ' },
              { text: 'würde', tone: 'b' },
              { text: ' ich heute Abend nicht mehr ' },
              { text: 'arbeiten', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: "In your place, I wouldn't work anymore tonight.",
              ne: 'म तिम्रो ठाउँमा भएको भए आज बेलुका अब काम गर्दिनथेँ।',
            },
          },
          {
            parts: [
              { text: 'Sie ' },
              { text: 'sollten', tone: 'a' },
              { text: ' eine warme Jacke ' },
              { text: 'mitnehmen', tone: 'a' },
              { text: ', es wird abends kühl.' },
            ],
            gloss: {
              en: 'You should bring a warm jacket; it gets chilly in the evening.',
              ne: 'तपाईंले न्यानो ज्याकेट लिएर जाँदा राम्रो हुन्छ, बेलुका चिसो हुन्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Ich habe seit zwei Tagen starke Kopfschmerzen.' }],
            gloss: { en: "I've had a bad headache for two days.", ne: 'दुई दिनदेखि मेरो टाउको एकदमै दुखिरहेको छ।' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Oh je! Du ' },
              { text: 'solltest', tone: 'a' },
              { text: ' heute das Handy weglegen und zum Arzt ' },
              { text: 'gehen', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: 'Oh no! You should put your phone away today and go to the doctor.', ne: 'ओहो! आज मोबाइल पर राखेर डाक्टरकहाँ जाँदा राम्रो हुन्छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Irreale Bedingungen: Wenn ..., würde / hätte / wäre ...',
          en: 'Imagine unreal present "what ifs" with a two-part Konjunktiv II frame',
          ne: 'काल्पनिक "यदि ... भएको भए" वाक्य: Wenn ... hätte/wäre, würde ...',
        },
        explain: {
          en: 'To dream about something that is not true right now, put Konjunktiv II at the end of the Wenn-clause and another Konjunktiv II verb right after the comma.',
          ne: 'अहिले वास्तविक नभएको काल्पनिक कुरा गर्न Wenn भागको अन्त्यमा Konjunktiv II राख्नुहोस् र कमापछि तुरुन्तै अर्को Konjunktiv II भर्ब राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wenn ich mehr Zeit ' },
              {
                text: 'hätte,',
                tone: 'b',
                arrow: { en: 'if I had (unreal)', ne: 'भएको भए (काल्पनिक)' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'würde',
                tone: 'b',
                arrow: { en: 'would (Slot 2)', ne: 'गर्थेँ (ठाउँ २)' },
                pos: 'top',
                align: 'left',
              },
              { text: ' ich öfter nach Nepal fliegen.' },
            ],
            gloss: {
              en: 'If I had more time, I would fly to Nepal more often.',
              ne: 'मसँग अझ धेरै समय भएको भए म झन् धेरै नेपाल उड्थेँ।',
            },
          },
          {
            parts: [
              { text: 'Wenn das Wetter besser ' },
              {
                text: 'wäre,',
                tone: 'b',
                arrow: { en: 'if it were', ne: 'राम्रो भएको भए' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'könnten',
                tone: 'b',
                arrow: { en: 'we could', ne: 'हामी सक्थ्यौँ' },
                pos: 'top',
                align: 'left',
              },
              { text: ' wir im Park picknicken.' },
            ],
            gloss: {
              en: 'If the weather were better, we could have a picnic in the park.',
              ne: 'मौसम अलि राम्रो भएको भए हामी पार्कमा पिकनिक गर्न सक्थ्यौँ।',
            },
          },
        ],
        scene: 'personality-trip-plan',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Real condition vs. Unreal daydream',
            ne: 'वास्तविक शर्त र काल्पनिक सपना बीचको फरक',
          },
          headers: [
            { label: { en: 'Real (possible now)', ne: 'वास्तविक (सम्भव)' } },
            { label: { en: 'Unreal (Konjunktiv II)', ne: 'काल्पनिक (Konjunktiv II)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Wenn ich Zeit habe, komme ich mit.' }, { text: 'Wenn ich Zeit hätte, würde ich mitkommen.', tone: 'b' }],
            [{ text: 'Wenn es warm ist, gehen wir schwimmen.' }, { text: 'Wenn es warm wäre, würden wir schwimmen gehen.', tone: 'b' }],
            [{ text: 'Wenn ich Geld habe, kaufe ich ein Rad.' }, { text: 'Wenn ich Geld hätte, könnte ich ein Rad kaufen.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali bridge: "मसँग समय भएको भए म घुम्न जान्थेँ" matches "Wenn ich mehr Zeit hätte, würde ich reisen" step for step! Bonus B1 style: you can even drop wenn and open with the verb ("Hätte ich mehr Zeit, würde ich öfter reisen.").',
          ne: 'नेपालीको "मसँग समय भएको भए म घुम्न जान्थेँ" ठ्याक्कै "Wenn ich mehr Zeit hätte, würde ich reisen" सँग मिल्छ! झन् स्मार्ट B1 शैली: wenn हटाएर सीधै भर्बबाट पनि सुरु गर्न मिल्छ ("Hätte ich mehr Zeit, würde ich öfter reisen.")।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wenn Jonas im Lotto gewinnen ' },
              { text: 'würde,', tone: 'b' },
              { text: ' ' },
              { text: 'könnte', tone: 'b' },
              { text: ' er ein kleines Café eröffnen.' },
            ],
            gloss: {
              en: 'If Jonas won the lottery, he could open a small café.',
              ne: 'जोनसले लटरी जितेको भए ऊ एउटा सानो क्याफे खोल्न सक्थ्यो।',
            },
          },
          {
            parts: [
              { text: 'Ich ' },
              { text: 'wäre', tone: 'b' },
              { text: ' viel entspannter, wenn die Prüfung schon vorbei ' },
              { text: 'wäre', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'I would be much more relaxed if the exam were already over.',
              ne: 'परीक्षा सकिसकेको भए म अझै ढुक्क हुन्थेँ।',
            },
          },
          {
            parts: [
              { text: 'Hätte', tone: 'b' },
              { text: ' ich ein Auto, ' },
              { text: 'müsste', tone: 'b' },
              { text: ' ich nicht auf den Nachtbus warten.' },
            ],
            gloss: {
              en: "If I had a car, I wouldn't have to wait for the night bus.",
              ne: 'मसँग गाडी भएको भए रातिको बस कुर्नुपर्दैनथ्यो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Was ' },
              { text: 'würdest', tone: 'b' },
              { text: ' du tun, wenn du ein Jahr frei ' },
              { text: 'hättest', tone: 'b' },
              { text: '?' },
            ],
            gloss: { en: 'What would you do if you had a whole year off?', ne: 'एक वर्ष पूरै बिदा पाएको भए तिमी के गर्थ्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich ' },
              { text: 'würde', tone: 'b' },
              { text: ' mit dem Zug durch Europa reisen und ein Buch schreiben!' },
            ],
            gloss: { en: 'I would travel around Europe by train and write a book!', ne: 'म ट्रेनमा युरोप घुम्थेँ र एउटा किताब लेख्थेँ!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Kein würde bei hätte, wäre & Modalverben!',
          en: 'Use direct hätte, wäre, and modals — save würde for normal verbs',
          ne: 'hätte, wäre र Modalverben सँग würde नजोड्नुहोस्!',
        },
        explain: {
          en: 'Always use the short direct forms hätte, wäre, könnte, müsste, dürfte, and sollte on their own, and save würde + base verb for all other everyday verbs.',
          ne: 'haben (hätte), sein (wäre) र Modalverben (könnte, müsste, dürfte, sollte) को आफ्नै छोटो रूप प्रयोग गर्नुहोस् — würde चाहिँ अरू सामान्य भर्बका लागि मात्र राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wenn ich ein Auto ' },
              {
                text: 'hätte,',
                tone: 'b',
                arrow: { en: 'direct hätte!', ne: 'सिधै hätte!' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'müsste',
                tone: 'b',
                arrow: { en: 'direct modal!', ne: 'सिधै müsste!' },
                pos: 'top',
                align: 'left',
              },
              { text: ' ich nicht so früh losgehen.' },
            ],
            gloss: {
              en: "If I had a car, I wouldn't have to leave so early.",
              ne: 'मसँग गाडी भएको भए यति छिटै निस्किनुपर्दैनथ्यो।',
            },
          },
          {
            parts: [
              { text: 'Wenn Lena näher ' },
              {
                text: 'wohnen würde,',
                tone: 'b',
                arrow: { en: 'normal verb -> würde', ne: 'सामान्य भर्बमा würde' },
                align: 'right',
              },
              { text: ' ' },
              { text: 'könnten', tone: 'b' },
              { text: ' wir uns fast jeden Tag sehen.' },
            ],
            gloss: {
              en: 'If Lena lived closer, we could see each other almost every day.',
              ne: 'लेना अलि नजिक बसेकी भए हामी झन्डै दिनदिनै भेट्न सक्थ्यौँ।',
            },
          },
        ],
        scene: 'thinking-choice',
        sceneTone: 'b',
        memo: {
          en: 'Classic B1 red-flag mistake: never add würde to sein or haben! Say "Wenn ich reich wäre, ...", never say "Wenn ich reich sein würde". Say "Wenn ich Zeit hätte", never say "Wenn ich Zeit haben würde".',
          ne: 'B1 मा धेरैले गर्ने गल्तीबाट बच्नुहोस्: sein र haben सँग würde कहिल्यै नथप्नुहोस्! "Wenn ich reich wäre" भन्नुहोस्, "Wenn ich reich sein würde" नभन्नुहोस्। त्यस्तै "Wenn ich Zeit hätte" भन्नुहोस्, "Wenn ich Zeit haben würde" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wenn die Wohnung größer ' },
              { text: 'wäre,', tone: 'b' },
              { text: ' ' },
              { text: 'könnten', tone: 'b' },
              { text: ' wir ein Gästezimmer einrichten.' },
            ],
            gloss: {
              en: 'If the flat were bigger, we could set up a guest room.',
              ne: 'फ्ल्याट अलि ठूलो भएको भए हामी पाहुनाको कोठा राख्न सक्थ्यौँ।',
            },
          },
          {
            parts: [
              { text: 'Wenn du nicht so weit weg ' },
              { text: 'arbeiten würdest,', tone: 'b' },
              { text: ' ' },
              { text: 'hättest', tone: 'b' },
              { text: ' du abends mehr Freizeit.' },
            ],
            gloss: {
              en: "If you didn't work so far away, you'd have more free time in the evening.",
              ne: 'तिम्रो काम यति टाढा नभएको भए बेलुका अझै फुर्सद हुन्थ्यो।',
            },
          },
          {
            parts: [
              { text: 'Wenn ich besser kochen ' },
              { text: 'könnte,', tone: 'b' },
              { text: ' ' },
              { text: 'würde', tone: 'b' },
              { text: ' ich heute alle zum Essen einladen.' },
            ],
            gloss: {
              en: 'If I could cook better, I would invite everyone for dinner today.',
              ne: 'मलाई झन् राम्रो पकाउन आएको भए आज सबैलाई खानामा बोलाउँथेँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Kommt Mia heute Abend mit ins Theater?' }],
            gloss: { en: 'Is Mia coming to the theater tonight?', ne: 'मिया आज बेलुका नाटक हेर्न आउँछिन्?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Leider nein. Wenn sie keine Spätschicht ' },
              { text: 'hätte,', tone: 'b' },
              { text: ' ' },
              { text: 'wäre', tone: 'b' },
              { text: ' sie sofort dabei.' },
            ],
            gloss: { en: "Sadly no. If she didn't have a late shift, she'd be there right away.", ne: 'अहँ। उनको बेलुकाको ड्युटी नभएको भए उनी तुरुन्तै आउँथिन्।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Give gentle advice with solltest or An deiner Stelle würde ich ... (Du solltest heute früher schlafen gehen).',
        'Build unreal present what-ifs with Wenn + Konjunktiv II at the end, then Konjunktiv II right after the comma (Wenn ich Zeit hätte, würde ich öfter reisen).',
        'Use direct hätte, wäre, könnte, and müsste directly and keep würde for regular verbs (Wenn ich reich wäre, könnte ich viel reisen).',
      ],
      ne: [
        'नरम सल्लाह दिन solltest वा An deiner Stelle würde ich ... प्रयोग गर्नुहोस् (Du solltest heute früher schlafen gehen)।',
        'अहिलेको काल्पनिक शर्तमा Wenn भाग र मुख्य भाग दुवैतिर Konjunktiv II राख्नुहोस् (Wenn ich Zeit hätte, würde ich öfter reisen)।',
        'hätte, wäre, könnte र müsste सीधै चलाउनुहोस् र würde अरू सामान्य भर्बका लागि मात्र राख्नुहोस् (Wenn ich reich wäre, könnte ich viel reisen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose the clean Konjunktiv II form', ne: 'सही Konjunktiv II रूप छान्नुहोस्' },
        instruction: { en: 'Pick the natural form for advice and unreal if-clauses.', ne: 'सल्लाह र काल्पनिक शर्तका लागि स्वाभाविक रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Du siehst müde aus — du',
          options: ['solltest', 'sölltest'],
          circled: 'solltest',
          after: 'eine Pause machen.',
        },
        slashItems: [
          { id: '052-s1', before: 'Wenn ich mehr Geld', options: ['hätte', 'haben würde'], correct: 'hätte', after: ', würde ich eine Weltreise machen.' },
          { id: '052-s2', before: 'Wenn heute Sonntag', options: ['sein würde', 'wäre'], correct: 'wäre', after: ', könnten wir ausschlafen.' },
          { id: '052-s3', before: 'An deiner Stelle', options: ['würde', 'werde'], correct: 'würde', after: 'ich das Angebot sofort annehmen.' },
          { id: '052-s4', before: 'Wenn Tobias näher wohnen würde,', options: ['müsste', 'muss'], correct: 'müsste', after: 'er nicht so lange pendeln.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Give friendly advice', ne: 'साथीलाई नरम सल्लाह दिनुहोस्' },
        instruction: { en: 'Turn each cue into a gentle advice sentence using solltest or An deiner Stelle.', ne: 'दिएको संकेतलाई solltest वा An deiner Stelle बाट नरम सल्लाह बनाउनुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Du bist erkältet.',
          cue: 'du / sollen / viel Tee trinken',
          answer: 'Du solltest viel Tee trinken',
          after: '.',
        },
        transformItems: [
          {
            id: '052-t1',
            before: 'Du bist total erschöpft.',
            cue: 'du / sollen / mehr schlafen',
            accepted: ['Du solltest mehr schlafen'],
            displayAnswer: 'Du solltest mehr schlafen',
            after: '.',
          },
          {
            id: '052-t2',
            before: 'Dein Rücken tut weh.',
            cue: 'du / sollen / zum Arzt gehen',
            accepted: ['Du solltest zum Arzt gehen', 'Du solltest zu dem Arzt gehen'],
            displayAnswer: 'Du solltest zum Arzt gehen',
            after: '.',
          },
          {
            id: '052-t3',
            before: 'Die Aufgabe ist unklar.',
            cue: 'an deiner Stelle / ich / die Lehrerin fragen',
            accepted: ['An deiner Stelle würde ich die Lehrerin fragen'],
            displayAnswer: 'An deiner Stelle würde ich die Lehrerin fragen',
            after: '.',
          },
          {
            id: '052-t4',
            before: 'Ihr habt bald die B1-Prüfung.',
            cue: 'ihr / sollen / jeden Tag üben',
            accepted: ['Ihr solltet jeden Tag üben'],
            displayAnswer: 'Ihr solltet jeden Tag üben',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Complete the unreal "what if" sentence', ne: 'काल्पनिक "यदि ... भए" वाक्य पूरा गर्नुहोस्' },
        instruction: { en: 'Put the cue into natural Konjunktiv II (avoid würde with haben/sein/modals!).', ne: 'दिएको संकेतलाई स्वाभाविक Konjunktiv II मा बदल्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'wenn / ich / haben / mehr Zeit',
          answer: 'Wenn ich mehr Zeit hätte',
          after: ', würde ich Klavier lernen.',
        },
        transformItems: [
          {
            id: '052-t5',
            before: '',
            cue: 'wenn / ich / sein / in Nepal',
            accepted: ['Wenn ich in Nepal wäre'],
            displayAnswer: 'Wenn ich in Nepal wäre',
            after: ', würde ich meine Familie besuchen.',
          },
          {
            id: '052-t6',
            before: 'Wenn wir ein größeres Auto hätten,',
            cue: 'wir / können / alle mitnehmen',
            accepted: ['könnten wir alle mitnehmen'],
            displayAnswer: 'könnten wir alle mitnehmen',
            after: '.',
          },
          {
            id: '052-t7',
            before: 'Wenn es nicht so kalt wäre,',
            cue: 'ich / gehen / jetzt joggen',
            accepted: ['würde ich jetzt joggen gehen', 'ginge ich jetzt joggen'],
            displayAnswer: 'würde ich jetzt joggen gehen',
            after: '.',
          },
          {
            id: '052-t8',
            before: '',
            cue: 'wenn / Lakshmi / haben / einen Hund',
            accepted: ['Wenn Lakshmi einen Hund hätte'],
            displayAnswer: 'Wenn Lakshmi einen Hund hätte',
            after: ', wäre sie jeden Tag im Park.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '052-own',
      cue: {
        en: 'Write one German sentence giving advice (Du solltest ...) OR imagining an unreal dream (Wenn ich ..., würde/hätte/wäre ...).',
        ne: 'सल्लाह दिने (Du solltest ...) वा काल्पनिक सपना (Wenn ich ..., würde/hätte/wäre ...) को एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Wenn ich mehr Zeit hätte, würde ich jeden Morgen Yoga machen.',
      placeholder: {
        en: 'e.g. Wenn ich mehr Zeit hätte, würde ich ...',
        ne: 'जस्तै: Wenn ich mehr Zeit hätte, würde ich ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:solltest|solltet|sollten|sollte)\\b|(?:^|[^a-zäöüß])(?:hätte|hättest|hättet|hätten|wäre|wärst|wärest|wärt|wäret|wären|würde|würdest|würdet|würden|könnte|könntest|könntet|könnten|müsste|müsstest|müsstet|müssten|dürfte|dürftest|dürftet|dürften)(?=[^a-zäöüß]|$)'],
        ],
        minWords: 5,
        hint: {
          en: 'Include solltest for advice, or build a Wenn ... hätte/wäre/würde ... sentence.',
          ne: 'सल्लाहका लागि solltest वा काल्पनिक शर्तका लागि Wenn ... hätte/wäre/würde ... राख्नुहोस्।',
        },
        success: {
          en: 'Awesome B1 Konjunktiv II! Natural, clear, and expressive.',
          ne: 'गज्जबको B1 Konjunktiv II! एकदम प्रस्ट र स्वाभाविक बन्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 053 — Konnektoren Position 1: deshalb, trotzdem, dann, sonst
  // =========================================================================
  {
    id: '053',
    number: 53,
    sectionId: 5,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Konnektoren Position 1: deshalb, trotzdem, dann, sonst',
    enTitle: 'Position-1 linkers that pull the verb right next to them',
    neTitle: 'ठाउँ १ ओगट्ने कनेक्टर: deshalb, trotzdem, dann, sonst',
    enSubtitle: 'Link cause, surprise, sequence, and warnings smoothly with adverb linkers in slot 1 + verb in slot 2.',
    neSubtitle: 'deshalb (त्यसैले), trotzdem (तैपनि), sonst (नत्र) सुरुमा आउँदा तुरुन्तै भर्ब आउँछ।',
    patternPreview: 'Es regnet, deshalb bleibe ich zu Hause. · Es regnet, trotzdem gehe ich spazieren.',
    sourceRef: 'A-Grammatik §8.1.2, B-Grammatik §8.1.2',
    thumbScene: 'weather-elements',
    searchTerms: '053 53 b1 konnektoren position 1: deshalb, trotzdem, dann, sonst position-1 linkers that pull the verb right next to them ठाउँ १ ओगट्ने कनेक्टर: deshalb, trotzdem, dann, sonst link cause, surprise, sequence, and warnings smoothly with adverb linkers in slot 1 + verb in slot 2. deshalb (त्यसैले), trotzdem (तैपनि), sonst (नत्र) सुरुमा आउँदा तुरुन्तै भर्ब आउँछ। es regnet, deshalb bleibe ich zu hause. · es regnet, trotzdem gehe ich spazieren. a-grammatik §8.1.2, b-grammatik §8.1.2',
    colorKey: {
      aLabel: {
        en: 'Slot 1 linker (deshalb, trotzdem, dann, sonst)',
        ne: 'ठाउँ १ मा कनेक्टर (deshalb, trotzdem)',
      },
      bLabel: {
        en: 'Verb immediately in Slot 2 (+ subject after)',
        ne: 'तुरुन्तै ठाउँ २ मा भर्ब (+ सब्जेक्ट)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Position 1 zieht das Verb sofort an!',
          en: 'Position-1 linkers act like verb magnets (Verb + Subject!)',
          ne: 'ठाउँ १ ओगट्ने कनेक्टरले भर्बलाई तुरुन्तै छेउमा तान्छ!',
        },
        explain: {
          en: 'Unlike ADUSO (Position 0), adverb linkers like deshalb and trotzdem TAKE Slot 1 themselves — so the verb MUST jump right into Slot 2, followed by the subject.',
          ne: 'ADUSO भन्दा फरक, deshalb र trotzdem जस्ता कनेक्टरले ठाउँ १ आफैँ ओगट्छन् — त्यसैले यिनीहरूको ठीक पछाडि ठाउँ २ मा भर्ब र त्यसपछि सब्जेक्ट आउँछ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Es regnet stark, ' },
              {
                text: 'deshalb',
                tone: 'a',
                arrow: { en: 'takes Slot 1!', ne: 'ठाउँ १ ओगट्छ!' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'bleibe ich',
                tone: 'b',
                arrow: { en: 'Verb + Subject!', ne: 'भर्ब + सब्जेक्ट!' },
                pos: 'top',
                align: 'left',
              },
              { text: ' heute zu Hause.' },
            ],
            gloss: {
              en: "It's raining heavily, so I'm staying home today.",
              ne: 'ठूलो पानी परिरहेको छ, त्यसैले म आज घरमै बस्छु।',
            },
          },
          {
            parts: [
              { text: 'Es regnet stark, ' },
              {
                text: 'trotzdem',
                tone: 'a',
                arrow: { en: 'Slot 1: anyway', ne: 'ठाउँ १: तैपनि' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'geht Jonas',
                tone: 'b',
                arrow: { en: 'verb hugs Slot 2', ne: 'भर्ब ठाउँ २ मा' },
                pos: 'top',
                align: 'left',
              },
              { text: ' im Park joggen.' },
            ],
            gloss: {
              en: "It's raining heavily; nevertheless Jonas goes jogging in the park.",
              ne: 'ठूलो पानी परिरहेको छ, तैपनि जोनस पार्कमा दौडिन जान्छ।',
            },
          },
        ],
        scene: 'weather-elements',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Slot 1 (Linker) + Slot 2 (Verb!) + Slot 3 (Subject)',
            ne: 'ठाउँ १ (कनेक्टर) + ठाउँ २ (भर्ब!) + ठाउँ ३ (सब्जेक्ट)',
          },
          headers: [
            { label: { en: 'Slot 1 (Linker)', ne: 'ठाउँ १ (कनेक्टर)' }, tone: 'a' },
            { label: { en: 'Slot 2 (Verb!)', ne: 'ठाउँ २ (भर्ब!)' }, tone: 'b' },
            { label: { en: 'Subject + Rest', ne: 'सब्जेक्ट + बाँकी' } },
          ],
          rows: [
            [{ text: 'Deshalb', tone: 'a' }, { text: 'nehme', tone: 'b' }, { text: 'ich heute die U-Bahn.' }],
            [{ text: 'Trotzdem', tone: 'a' }, { text: 'hat', tone: 'b' }, { text: 'sie gute Laune.' }],
            [{ text: 'Dann', tone: 'a' }, { text: 'kochen', tone: 'b' }, { text: 'wir zusammen.' }],
            [{ text: 'Sonst', tone: 'a' }, { text: 'verpassen', tone: 'b' }, { text: 'wir den Zug.' }],
          ],
        },
        memo: {
          en: 'Biggest B1 word-order slip: never put the subject right after deshalb or trotzdem! Say "Es ist spät, deshalb gehe ich jetzt", never say "Es ist spät, deshalb ich gehe jetzt".',
          ne: 'B1 मा धेरैले गर्ने गल्ती: deshalb वा trotzdem पछि सीधै सब्जेक्ट नराख्नुहोस्! "Es ist spät, deshalb gehe ich jetzt" भन्नुहोस्, "Es ist spät, deshalb ich gehe jetzt" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi hat morgen eine Prüfung, ' },
              { text: 'deshalb', tone: 'a' },
              { text: ' ' },
              { text: 'lernt sie', tone: 'b' },
              { text: ' heute Abend in der Bibliothek.' },
            ],
            gloss: {
              en: 'Lakshmi has an exam tomorrow, so she is studying in the library tonight.',
              ne: 'लक्ष्मीको भोलि परीक्षा छ, त्यसैले उनी आज बेलुका लाइब्रेरीमा पढ्दै छिन्।',
            },
          },
          {
            parts: [
              { text: 'Der Kurs ist sehr früh, ' },
              { text: 'trotzdem', tone: 'a' },
              { text: ' ' },
              { text: 'kommt Ben', tone: 'b' },
              { text: ' immer pünktlich.' },
            ],
            gloss: {
              en: 'The course is very early; still, Ben always arrives on time.',
              ne: 'क्लास एकदम बिहानै हुन्छ, तैपनि बेन सधैँ समयमै आइपुग्छ।',
            },
          },
          {
            parts: [
              { text: 'Zuerst frühstücken wir, ' },
              { text: 'danach', tone: 'a' },
              { text: ' ' },
              { text: 'fahren wir', tone: 'b' },
              { text: ' an den See.' },
            ],
            gloss: {
              en: 'First we have breakfast, after that we drive to the lake.',
              ne: 'पहिले हामी नास्ता गर्छौँ, त्यसपछि तालतिर जान्छौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Kommst du heute mit zum Sport?' }],
            gloss: { en: 'Are you coming to work out today?', ne: 'आज व्यायाम गर्न सँगै जान्छौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Mein Knie tut ein bisschen weh, ' },
              { text: 'deshalb', tone: 'a' },
              { text: ' ' },
              { text: 'mache ich', tone: 'b' },
              { text: ' heute lieber Pause.' },
            ],
            gloss: { en: "My knee hurts a little, so I'd rather take a rest day today.", ne: 'मेरो घुँडा अलि दुखिरहेको छ, त्यसैले आज बरु आराम गर्छु।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Die wichtigsten B1-Konnektoren (deshalb, trotzdem, sonst, außerdem)',
          en: 'Six everyday Slot-1 families for smooth B1 flow',
          ne: 'B1 मा चाहिने ६ मुख्य कनेक्टर परिवार',
        },
        explain: {
          en: 'Use deshalb/darum/deswegen for results, trotzdem/dennoch for surprises, dann/danach for steps, sonst for warnings, außerdem to add a point, and allerdings for a gentle "however".',
          ne: 'नतिजामा deshalb/darum, उल्टो कुरामा trotzdem/dennoch, क्रममा dann/danach, चेतावनीमा sonst, थप कुरामा außerdem र अलि फरक पक्षमा allerdings चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wir müssen jetzt losgehen, ' },
              {
                text: 'sonst',
                tone: 'a',
                arrow: { en: 'Slot 1: otherwise', ne: 'ठाउँ १: नत्र' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'verpassen wir',
                tone: 'b',
                arrow: { en: 'Verb + Subject', ne: 'भर्ब + सब्जेक्ट' },
                pos: 'top',
                align: 'left',
              },
              { text: ' die S-Bahn.' },
            ],
            gloss: {
              en: "We have to leave now, otherwise we'll miss the S-Bahn.",
              ne: 'हामी अहिले नै निस्किनुपर्छ, नत्र एस-बान छुट्छ।',
            },
          },
          {
            parts: [
              { text: 'Die Wohnung ist hell. ' },
              {
                text: 'Außerdem',
                tone: 'a',
                arrow: { en: 'Slot 1: besides', ne: 'ठाउँ १: साथै' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'liegt sie',
                tone: 'b',
                arrow: { en: 'verb right next!', ne: 'भर्ब तुरुन्तै!' },
                pos: 'top',
                align: 'left',
              },
              { text: ' ganz nah an der Uni.' },
            ],
            gloss: {
              en: 'The flat is bright. Besides, it is right near the university.',
              ne: 'कोठा उज्यालो छ। साथै यो युनिभर्सिटीको एकदमै नजिक पर्छ।',
            },
          },
        ],
        scene: 'thinking-choice',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Your 6 core Slot-1 connector families',
            ne: 'ठाउँ १ मा बस्ने ६ मुख्य कनेक्टर परिवार',
          },
          headers: [
            { label: { en: 'Slot-1 Linkers', ne: 'ठाउँ १ कनेक्टर' }, tone: 'a' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'deshalb / deswegen / darum', tone: 'a' }, { text: 'so / therefore (त्यसैले)' }],
            [{ text: 'trotzdem / dennoch', tone: 'a' }, { text: 'still / anyway (तैपनि)' }],
            [{ text: 'dann / danach', tone: 'a' }, { text: 'then / after that (त्यसपछि)' }],
            [{ text: 'sonst', tone: 'a' }, { text: 'otherwise (नत्र)' }],
            [{ text: 'außerdem', tone: 'a' }, { text: 'besides / also (साथै)' }],
            [{ text: 'allerdings', tone: 'a' }, { text: 'however / though (तर / यत्ति हो कि)' }],
          ],
        },
        memo: {
          en: 'Nepali bridge: त्यसैले (deshalb), तैपनि (trotzdem), नत्र (sonst), त्यसपछि (danach) feel super familiar! Punctuation tip: you can put either a period (". Deshalb ...") or a comma (", deshalb ...") — starting a new sentence with a period looks super clean in B1 writing.',
          ne: 'नेपालीको त्यसैले (deshalb), तैपनि (trotzdem), नत्र (sonst), त्यसपछि (danach) जस्तै सजिला छन् — बस भर्बलाई तुरुन्तै ठाउँ २ मा तान्नुहोस्! B1 लेखाइमा पूर्णविराम राखेर ". Deshalb ..." लेख्दा अझ सफा देखिन्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Nimm einen Schirm mit, ' },
              { text: 'sonst', tone: 'a' },
              { text: ' ' },
              { text: 'wirst du', tone: 'b' },
              { text: ' komplett nass!' },
            ],
            gloss: {
              en: "Take an umbrella with you, otherwise you'll get completely soaked!",
              ne: 'छाता बोकेर जाऊ, नत्र निथ्रुक्क भिज्छौ!',
            },
          },
          {
            parts: [
              { text: 'Das Jobangebot ist super. ' },
              { text: 'Allerdings', tone: 'a' },
              { text: ' ' },
              { text: 'müsste ich', tone: 'b' },
              { text: ' nach Frankfurt umziehen.' },
            ],
            gloss: {
              en: 'The job offer is great. However, I would have to move to Frankfurt.',
              ne: 'जागिरको अफर एकदम राम्रो छ। तर म फ्र्याङ्कफर्ट सर्नुपर्ने हुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Das Café hat tollen Kaffee, ' },
              { text: 'außerdem', tone: 'a' },
              { text: ' ' },
              { text: 'gibt es', tone: 'b' },
              { text: ' dort kostenloses WLAN.' },
            ],
            gloss: {
              en: 'The café has great coffee; besides, there is free Wi-Fi there.',
              ne: 'त्यो क्याफेको कफी गज्जब छ, साथै त्यहाँ फ्रि वाइफाइ पनि छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du dich schon für den Sprachkurs angemeldet?' }],
            gloss: { en: 'Have you registered for the language course yet?', ne: 'भाषा कोर्सको लागि नाम दर्ता गरिसक्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Noch nicht — ich mache das heute Abend, ' },
              { text: 'sonst', tone: 'a' },
              { text: ' ' },
              { text: 'sind', tone: 'b' },
              { text: ' alle Plätze weg!' },
            ],
            gloss: { en: "Not yet — I'll do it tonight, otherwise all the spots will be gone!", ne: 'अझै छैन — आज बेलुका गर्छु, नत्र सबै सिट भरिसक्छन्!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Der 3er-Vergleich: denn (Pos 0) vs. deshalb (Pos 1) vs. weil (Ende)',
          en: 'See all three German word-order families side-by-side',
          ne: 'तीनवटै वाक्यक्रम एकै ठाउँमा: denn (०), deshalb (१) र weil (अन्त्य)',
        },
        explain: {
          en: 'German has exactly three linker blueprints: Pos 0 keeps normal order (denn), Pos 1 pulls the verb right next (deshalb), and Nebensatz sends the verb to the end (weil).',
          ne: 'जर्मन जोड्ने शब्दका तीनवटा मात्र नियम छन्: पोजिसन ० मा क्रम उस्तै (denn), पोजिसन १ मा तुरुन्तै भर्ब (deshalb), र Nebensatz मा भर्ब अन्त्यमा (weil)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich lerne viel, ' },
              {
                text: 'denn',
                tone: 'a',
                arrow: { en: 'Pos 0: because', ne: 'ठाउँ ०: किनभने' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'ich habe',
                tone: 'b',
                arrow: { en: 'Subj + Verb', ne: 'सब्जेक्ट + भर्ब' },
                pos: 'top',
                align: 'left',
              },
              { text: ' bald eine Prüfung.' },
            ],
            gloss: {
              en: 'I am studying a lot, because I have an exam soon.',
              ne: 'म धेरै पढ्दै छु, किनभने मेरो छिट्टै परीक्षा छ।',
            },
          },
          {
            parts: [
              { text: 'Ich habe bald eine Prüfung, ' },
              {
                text: 'deshalb',
                tone: 'a',
                arrow: { en: 'Pos 1: therefore', ne: 'ठाउँ १: त्यसैले' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'lerne ich',
                tone: 'b',
                arrow: { en: 'Verb + Subj', ne: 'भर्ब + सब्जेक्ट' },
                pos: 'top',
                align: 'left',
              },
              { text: ' viel.' },
            ],
            gloss: {
              en: 'I have an exam soon, therefore I am studying a lot.',
              ne: 'मेरो छिट्टै परीक्षा छ, त्यसैले म धेरै पढ्दै छु।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Master this 3-row map and German word order clicks forever!',
            ne: 'यी ३ लाइन बुझे जर्मन वाक्यक्रम सधैँका लागि क्लियर हुन्छ!',
          },
          headers: [
            { label: { en: 'Family', ne: 'प्रकार' }, tone: 'a' },
            { label: { en: 'Verb spot', ne: 'भर्बको ठाउँ' }, tone: 'b' },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'Pos 0: denn / aber', tone: 'a' }, { text: 'Subject + Verb', tone: 'b' }, { text: '..., denn ich bin müde.' }],
            [{ text: 'Pos 1: deshalb / trotzdem', tone: 'a' }, { text: 'Verb + Subject', tone: 'b' }, { text: '..., deshalb gehe ich ins Bett.' }],
            [{ text: 'Nebensatz: weil / obwohl', tone: 'a' }, { text: 'Verb at the end', tone: 'b' }, { text: '..., weil ich müde bin.' }],
          ],
        },
        memo: {
          en: 'Notice the cause-effect flip too! "weil" and "denn" point to the REASON (किनभने), whereas "deshalb" points to the RESULT (त्यसैले). You can also tuck deshalb/trotzdem inside the middle: "Ich bleibe deshalb zu Hause."',
          ne: 'दिशा पनि ख्याल गर्नुहोस्: weil र denn ले कारण ("किनभने") देखाउँछन् भने deshalb ले नतिजा ("त्यसैले") देखाउँछ! तपाईं deshalb वा trotzdem लाई वाक्यको बीचमा पनि राख्न सक्नुहुन्छ ("Ich bleibe deshalb zu Hause.")।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Der Film war langweilig, ' },
              { text: 'deswegen', tone: 'a' },
              { text: ' ' },
              { text: 'sind wir', tone: 'b' },
              { text: ' früher gegangen.' },
            ],
            gloss: {
              en: 'The movie was boring, so we left earlier.',
              ne: 'फिल्म अल्छीलाग्दो थियो, त्यसैले हामी छिटै निस्कियौँ।',
            },
          },
          {
            parts: [
              { text: 'Wir sind früher gegangen, ' },
              { text: 'weil', tone: 'a' },
              { text: ' der Film langweilig ' },
              { text: 'war', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'We left earlier because the movie was boring.',
              ne: 'फिल्म अल्छीलाग्दो भएकाले हामी छिटै निस्कियौँ।',
            },
          },
          {
            parts: [
              { text: 'Lena hatte wenig geschlafen, ' },
              { text: 'dennoch', tone: 'a' },
              { text: ' ' },
              { text: 'war sie', tone: 'b' },
              { text: ' topfit im Meeting.' },
            ],
            gloss: {
              en: 'Lena had slept little; nevertheless she was sharp in the meeting.',
              ne: 'लेना कम सुतेकी थिइन्, तैपनि मिटिङमा एकदम फुर्तिली थिइन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Warum hast du deinen Laptop nicht dabei?' }],
            gloss: { en: "Why don't you have your laptop with you?", ne: 'तिम्रो ल्यापटप किन नल्याएको?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Der Akku ist kaputt, ' },
              { text: 'darum', tone: 'a' },
              { text: ' ' },
              { text: 'ist er', tone: 'b' },
              { text: ' gerade in der Reparatur.' },
            ],
            gloss: { en: 'The battery is broken, so it is in repair right now.', ne: 'ब्याट्री बिग्रिएको छ, त्यसैले अहिले मर्मतमा छ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Position-1 linkers fill Slot 1 themselves, pulling the verb straight into Slot 2 before the subject (Es regnet, deshalb bleibe ich zu Hause).',
        'Use deshalb for results, trotzdem for surprises, dann for steps, sonst for warnings, and außerdem for additions (Beeil dich, sonst verpasst du den Bus).',
        'Keep the three linker families apart: denn Pos 0, deshalb Pos 1 + verb, and weil verb at the end (Ich bin müde, deshalb gehe ich schlafen).',
      ],
      ne: [
        'ठाउँ १ का कनेक्टरले पहिलो ठाउँ आफैँ ओगट्छन् र भर्बलाई तुरुन्तै दोस्रो ठाउँमा तान्छन् (Es regnet, deshalb bleibe ich zu Hause)।',
        'नतिजामा deshalb, उल्टो कुरामा trotzdem, क्रममा dann, चेतावनीमा sonst र थप कुरामा außerdem चलाउनुहोस् (Beeil dich, sonst verpasst du den Bus)।',
        'तीन परिवार सधैँ छुट्टै सम्झनुहोस्: denn ठाउँ ०, deshalb ठाउँ १ + भर्ब, र weil मा भर्ब अन्त्यमा (Ich bin müde, deshalb gehe ich schlafen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 2,
        heading: { en: 'Choose the right Position-1 linker', ne: 'मिल्ने ठाउँ-१ कनेक्टर छान्नुहोस्' },
        instruction: { en: 'Pick the linker that fits the logic of the sentence.', ne: 'वाक्यको तर्कअनुसार मिल्ने शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Es schneit stark,',
          options: ['deshalb', 'trotzdem'],
          circled: 'deshalb',
          after: 'fährt der Bus langsamer.',
        },
        slashItems: [
          { id: '053-s1', before: 'Jonas war erkältet,', options: ['deshalb', 'trotzdem'], correct: 'trotzdem', after: 'ging er zum Konzert.' },
          { id: '053-s2', before: 'Zieh eine Mütze an,', options: ['sonst', 'außerdem'], correct: 'sonst', after: 'bekommst du kalte Ohren!' },
          { id: '053-s3', before: 'Lakshmi hat bald Urlaub,', options: ['deshalb', 'sonst'], correct: 'deshalb', after: 'plant sie schon ihre Reise.' },
          { id: '053-s4', before: 'Das Hotel ist günstig,', options: ['sonst', 'außerdem'], correct: 'außerdem', after: 'liegt es direkt am Strand.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Put the verb right into Slot 2!', ne: 'भर्बलाई तुरुन्तै ठाउँ २ मा राख्नुहोस्!' },
        instruction: { en: 'Start with the Slot-1 linker and invert Verb + Subject.', ne: 'कनेक्टरबाट सुरु गरी तुरुन्तै भर्ब + सब्जेक्ट राख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich habe Hunger,',
          cue: 'deshalb / ich / koche / jetzt Reis',
          answer: 'deshalb koche ich jetzt Reis',
          after: '.',
        },
        transformItems: [
          {
            id: '053-t1',
            before: 'Der Zug hat Verspätung,',
            cue: 'deshalb / ich / komme / später',
            accepted: ['deshalb komme ich später'],
            displayAnswer: 'deshalb komme ich später',
            after: '.',
          },
          {
            id: '053-t2',
            before: 'Die Schuhe sind teuer,',
            cue: 'trotzdem / Lena / kauft / sie',
            accepted: ['trotzdem kauft Lena sie'],
            displayAnswer: 'trotzdem kauft Lena sie',
            after: '.',
          },
          {
            id: '053-t3',
            before: 'Stell dir den Wecker,',
            cue: 'sonst / du / verschläfst / morgen',
            accepted: ['sonst verschläfst du morgen'],
            displayAnswer: 'sonst verschläfst du morgen',
            after: '.',
          },
          {
            id: '053-t4',
            before: 'Zuerst lernen wir Vokabeln,',
            cue: 'danach / wir / machen / eine Pause',
            accepted: ['danach machen wir eine Pause'],
            displayAnswer: 'danach machen wir eine Pause',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build deshalb/trotzdem sentences (Verb in Slot 2!)', ne: 'deshalb/trotzdem वाक्य बनाउनुहोस् (भर्ब ठाउँ २ मा!)' },
        instruction: { en: 'Rewrite the second clause starting with deshalb or trotzdem + Verb + Subject.', ne: 'दोस्रो भागलाई deshalb वा trotzdem + भर्ब + सब्जेक्ट बाट लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich bin müde,',
          cue: 'deshalb / ins Bett gehen (ich)',
          answer: 'deshalb gehe ich ins Bett',
          after: '.',
        },
        transformItems: [
          {
            id: '053-t5',
            before: 'Es ist kalt,',
            cue: 'deshalb / einen Mantel anziehen (ich)',
            accepted: ['deshalb ziehe ich einen Mantel an', 'deshalb ziehe ich mir einen Mantel an'],
            displayAnswer: 'deshalb ziehe ich einen Mantel an',
            after: '.',
          },
          {
            id: '053-t6',
            before: 'Es ist kalt,',
            cue: 'trotzdem / ein Eis essen (wir)',
            accepted: ['trotzdem essen wir ein Eis'],
            displayAnswer: 'trotzdem essen wir ein Eis',
            after: '.',
          },
          {
            id: '053-t7',
            before: 'Mia hat kein Geld dabei,',
            cue: 'deswegen / mit Karte zahlen (sie)',
            accepted: ['deswegen zahlt sie mit Karte', 'deswegen bezahlt sie mit Karte'],
            displayAnswer: 'deswegen zahlt sie mit Karte',
            after: '.',
          },
          {
            id: '053-t8',
            before: 'Das Wetter ist grau,',
            cue: 'trotzdem / gute Laune haben (Tobias)',
            accepted: ['trotzdem hat Tobias gute Laune'],
            displayAnswer: 'trotzdem hat Tobias gute Laune',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '053-own',
      cue: {
        en: 'Write one German sentence using deshalb, trotzdem, sonst, or außerdem with the verb right after it!',
        ne: 'deshalb, trotzdem, sonst वा außerdem पछि तुरुन्तै भर्ब राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Es regnet heute stark, trotzdem gehe ich mit dem Regenschirm spazieren.',
      placeholder: {
        en: 'e.g. Es ist spät, deshalb gehe ich ...',
        ne: 'जस्तै: Es ist spät, deshalb gehe ich ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:deshalb|deswegen|darum|trotzdem|dennoch|sonst|dann|danach|allerdings|außerdem|ausserdem)\\s+(?!(?:ich|du|er|sie|es|wir|ihr|man)\\b)[a-zäöüß]{2,}'],
        ],
        minWords: 6,
        hint: {
          en: 'Use deshalb, trotzdem, sonst, danach, or außerdem, and make sure the verb comes right before the subject!',
          ne: 'deshalb, trotzdem, sonst, danach वा außerdem राख्नुहोस् र त्यसपछि तुरुन्तै भर्ब अनि सब्जेक्ट राख्नुहोस्।',
        },
        success: {
          en: 'Spot-on Slot-1 magnet! That verb-second rhythm sounds super fluent.',
          ne: 'ठ्याक्कै मिल्यो! ठाउँ १ कनेक्टरपछिको भर्ब-क्रम एकदम स्वाभाविक सुनियो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 054 — Nebensätze: obwohl, während, bevor, seit(dem), bis, sobald
  // =========================================================================
  {
    id: '054',
    number: 54,
    sectionId: 5,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Nebensätze: obwohl, während, bevor, seit(dem), bis, sobald',
    enTitle: 'Key B1 verb-end clauses: although, while, before, until, as soon as',
    neTitle: 'B1 का मुख्य भर्ब-अन्त्य क्लज: obwohl, während, bevor, bis',
    enSubtitle: 'Express contrast and clear timelines using verb-at-the-end clauses — and contrast obwohl vs. trotzdem.',
    neSubtitle: 'भए पनि (obwohl), भइरहँदा (während), अघि (bevor), सम्म (bis) सँग भर्ब अन्त्यमा जान्छ।',
    patternPreview: 'Obwohl es regnet, gehen wir raus. · Bevor ich schlafe, lese ich noch kurz.',
    sourceRef: 'B-Grammatik §8.2',
    thumbScene: 'morning-street',
    searchTerms: '054 54 b1 nebensätze: obwohl, während, bevor, seit(dem), bis, sobald key b1 verb-end clauses: although, while, before, until, as soon as b1 का मुख्य भर्ब-अन्त्य क्लज: obwohl, während, bevor, bis express contrast and clear timelines using verb-at-the-end clauses — and contrast obwohl vs. trotzdem. भए पनि (obwohl), भइरहँदा (während), अघि (bevor), सम्म (bis) सँग भर्ब अन्त्यमा जान्छ। obwohl es regnet, gehen wir raus. · bevor ich schlafe, lese ich noch kurz. b-grammatik §8.2',
    colorKey: {
      aLabel: {
        en: 'Contrast (obwohl vs. trotzdem)',
        ne: 'उल्टो कुरा (obwohl र trotzdem)',
      },
      bLabel: {
        en: 'Timeline (während, bevor, seitdem, bis, sobald)',
        ne: 'समय देखाउने (während, bevor, bis)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'obwohl (Verb am Ende) vs. trotzdem (Position 1)',
          en: 'Express "although" with obwohl — the verb-end twin of trotzdem',
          ne: '"भए पनि" भन्न obwohl (अन्त्यमा भर्ब) र trotzdem (ठाउँ १) को फरक',
        },
        explain: {
          en: 'Both obwohl ("although") and trotzdem ("nevertheless") show a surprising contrast, but obwohl starts a Nebensatz with the verb at the end.',
          ne: 'obwohl ("भए पनि") र trotzdem ("तैपनि") दुवैले उल्टो नतिजा देखाउँछन्, तर obwohl ले Nebensatz बनाउँछ जसमा भर्ब सिधै अन्त्यमा जान्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Obwohl',
                tone: 'a',
                arrow: { en: 'although -> verb end', ne: 'भए पनि -> भर्ब अन्त्य' },
                align: 'right',
              },
              { text: ' es in Strömen ' },
              { text: 'regnet,', tone: 'a' },
              { text: ' ' },
              {
                text: 'gehen',
                tone: 'a',
                arrow: { en: 'Verb, Verb!', ne: 'कमापछि भर्ब!' },
                pos: 'top',
                align: 'left',
              },
              { text: ' Lakshmi und Lena spazieren.' },
            ],
            gloss: {
              en: 'Although it is pouring rain, Lakshmi and Lena are going for a walk.',
              ne: 'मुसलधारे पानी परिरहे पनि लक्ष्मी र लेना घुम्न जाँदै छन्।',
            },
          },
          {
            parts: [
              { text: 'Tobias geht ins Büro, ' },
              {
                text: 'obwohl',
                tone: 'a',
                arrow: { en: 'even though', ne: 'भए पनि' },
                align: 'right',
              },
              { text: ' er noch ziemlich müde ' },
              {
                text: 'ist',
                tone: 'a',
                arrow: { en: 'verb at end', ne: 'भर्ब अन्त्यमा' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Tobias goes to the office even though he is still pretty tired.',
              ne: 'अझै निकै थाकेको भए पनि टोबियास अफिस जान्छ।',
            },
          },
        ],
        scene: 'morning-street',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Same surprise, two different German blueprints',
            ne: 'एउटै उल्टो कुरा, दुई फरक जर्मन ढाँचा',
          },
          headers: [
            { label: { en: 'obwohl (verb at end)', ne: 'obwohl (अन्त्यमा भर्ब)' }, tone: 'a' },
            { label: { en: 'trotzdem (Pos 1 + verb)', ne: 'trotzdem (ठाउँ १ + भर्ब)' } },
          ],
          rows: [
            [{ text: 'Obwohl es kalt ist, gehe ich raus.', tone: 'a' }, { text: 'Es ist kalt, trotzdem gehe ich raus.' }],
            [{ text: 'Er kauft das Rad, obwohl es teuer ist.', tone: 'a' }, { text: 'Das Rad ist teuer, trotzdem kauft er es.' }],
            [{ text: 'Obwohl sie wenig Zeit hat, hilft sie mir.', tone: 'a' }, { text: 'Sie hat wenig Zeit, trotzdem hilft sie mir.' }],
          ],
        },
        memo: {
          en: 'Nepali superpower again! "पानी परे पनि हामी बाहिर जान्छौँ" maps directly onto "Obwohl es regnet, gehen wir raus" — verb at the end of the first chunk! Never double up both words: say "Obwohl es kalt ist, gehen wir raus", never say "Obwohl es kalt ist, trotzdem gehen wir raus".',
          ne: 'नेपाली शब्दक्रम फेरि काम लाग्यो! "पानी परे पनि हामी बाहिर जान्छौँ" = "Obwohl es regnet, gehen wir raus" — पहिलो भागको अन्त्यमै भर्ब! तर दुवै शब्द सँगै कहिल्यै नराख्नुहोस्: "Obwohl es kalt ist, trotzdem gehen wir raus" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Obwohl', tone: 'a' },
              { text: ' das Restaurant klein ' },
              { text: 'ist,', tone: 'a' },
              { text: ' ' },
              { text: 'finden', tone: 'a' },
              { text: ' wir fast immer einen Tisch.' },
            ],
            gloss: {
              en: 'Although the restaurant is small, we almost always find a table.',
              ne: 'रेस्टुरेन्ट सानो भए पनि हामी प्रायः जहिले टेबल पाउँछौँ।',
            },
          },
          {
            parts: [
              { text: 'Hannah lacht viel, ' },
              { text: 'obwohl', tone: 'a' },
              { text: ' der Tag sehr stressig ' },
              { text: 'war', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Hannah laughs a lot even though the day was very stressful.',
              ne: 'दिन एकदम तनावपूर्ण भए पनि हाना खूब हाँस्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Obwohl', tone: 'a' },
              { text: ' Lukas erst kurz Deutsch ' },
              { text: 'lernt,', tone: 'a' },
              { text: ' ' },
              { text: 'versteht', tone: 'a' },
              { text: ' er schon fast alles.' },
            ],
            gloss: {
              en: 'Even though Lukas has only been learning German briefly, he already understands almost everything.',
              ne: 'लुकासले जर्मन सिकेको थोरै मात्र भए पनि ऊ झन्डै सबै बुझ्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Fährst du bei diesem Wind wirklich mit dem Fahrrad?' }],
            gloss: { en: 'Are you really riding your bike in this wind?', ne: 'यस्तो हावामा पनि साँच्चै साइकलमा जान लागेको?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja! ' },
              { text: 'Obwohl', tone: 'a' },
              { text: ' es windig ' },
              { text: 'ist,', tone: 'a' },
              { text: ' ' },
              { text: 'bin', tone: 'a' },
              { text: ' ich damit doppelt so schnell.' },
            ],
            gloss: { en: "Yes! Even though it's windy, I'm twice as fast with it.", ne: 'हो नि! हावा चले पनि साइकलमा म दोब्बर छिटो पुग्छु।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Zeit-Nebensätze: während, bevor, seit(dem), bis, sobald, solange',
          en: 'Six timeline linkers that all send the verb to the end',
          ne: 'समयको क्रम देखाउने ६ शब्द: während, bevor, seitdem, bis, sobald, solange',
        },
        explain: {
          en: 'Connect timelines cleanly with während (while/whereas), bevor (before), seit/seitdem (ever since), bis (until), sobald (as soon as), and solange (as long as) — every single one kicks the verb to the end.',
          ne: 'समयको ठ्याक्कै सम्बन्ध देखाउन während (भइरहँदा), bevor (अघि), seit/seitdem (देखि), bis (सम्म), sobald (बित्तिकै) र solange (जबसम्म) चलाउनुहोस् — सबैमा भर्ब अन्त्यमा जान्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Bevor',
                tone: 'b',
                arrow: { en: 'before -> verb end', ne: 'अघि -> भर्ब अन्त्य' },
                align: 'right',
              },
              { text: ' ich schlafen ' },
              {
                text: 'gehe,',
                tone: 'b',
                arrow: { en: 'verb at end', ne: 'भर्ब अन्त्यमा' },
                pos: 'top',
                align: 'left',
              },
              { text: ' lese ich noch zehn Seiten.' },
            ],
            gloss: {
              en: 'Before I go to sleep, I still read ten pages.',
              ne: 'सुत्नुअघि म अझै दस पाना पढ्छु।',
            },
          },
          {
            parts: [
              {
                text: 'Seitdem',
                tone: 'b',
                arrow: { en: 'ever since', ne: 'त्यसबेलादेखि' },
                align: 'right',
              },
              { text: ' Hannah in Berlin ' },
              { text: 'wohnt,', tone: 'b' },
              { text: ' fährt sie jeden Tag Fahrrad.' },
            ],
            gloss: {
              en: 'Ever since Hannah has been living in Berlin, she rides her bike every day.',
              ne: 'हाना बर्लिनमा बस्न थालेदेखि दिनदिनै साइकल चलाउँछिन्।',
            },
          },
        ],
        scene: 'evening-night',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Timeline Nebensätze at a glance (all send verb to the end!)',
            ne: 'समय देखाउने Nebensätze एकै नजरमा (सबैमा भर्ब अन्त्यमा!)',
          },
          headers: [
            { label: { en: 'Linker', ne: 'कनेक्टर' }, tone: 'b' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'während', tone: 'b' }, { text: 'while / whereas (भइरहँदा)' }, { text: 'Während ich koche, höre ich Musik.' }],
            [{ text: 'bevor', tone: 'b' }, { text: 'before (अघि)' }, { text: 'Bevor du gehst, mach das Licht aus.' }],
            [{ text: 'seit / seitdem', tone: 'b' }, { text: 'ever since (देखि)' }, { text: 'Seit ich hier bin, lerne ich viel.' }],
            [{ text: 'bis', tone: 'b' }, { text: 'until (नभएसम्म / सम्म)' }, { text: 'Ich warte, bis der Regen aufhört.' }],
            [{ text: 'sobald', tone: 'b' }, { text: 'as soon as (बित्तिकै)' }, { text: 'Sobald ich da bin, schreibe ich.' }],
            [{ text: 'solange', tone: 'b' }, { text: 'as long as (जबसम्म)' }, { text: 'Solange es warm ist, sitzen wir draußen.' }],
          ],
        },
        memo: {
          en: 'Do not mix up the preposition "vor" (before + noun: "vor dem Essen") with the clause linker "bevor" (before + full clause)! Say "Bevor der Kurs beginnt", never say "Vor der Kurs beginnt".',
          ne: 'नाउनअघि लाग्ने "vor" ("vor dem Essen") र पूरै वाक्य जोड्ने "bevor" नझुक्किनुहोस्! "Bevor der Kurs beginnt" भन्नुहोस्, "Vor der Kurs beginnt" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wir warten im Café, ' },
              { text: 'bis', tone: 'b' },
              { text: ' der starke Regen ' },
              { text: 'aufhört', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: "We're waiting in the café until the heavy rain stops.",
              ne: 'ठूलो पानी नरोकिएसम्म हामी क्याफेमै पर्खन्छौँ।',
            },
          },
          {
            parts: [
              { text: 'Seit', tone: 'b' },
              { text: ' ich regelmäßig Sport ' },
              { text: 'mache,', tone: 'b' },
              { text: ' schlafe ich viel besser.' },
            ],
            gloss: {
              en: 'Ever since I started working out regularly, I sleep much better.',
              ne: 'नियमित व्यायाम गर्न थालेदेखि म धेरै राम्रो निदाउँछु।',
            },
          },
          {
            parts: [
              { text: 'Solange', tone: 'b' },
              { text: ' die Sonne ' },
              { text: 'scheint,', tone: 'b' },
              { text: ' bleiben wir auf der Wiese sitzen.' },
            ],
            gloss: {
              en: 'As long as the sun is shining, we will stay sitting on the lawn.',
              ne: 'घाम लागिरहेसम्म हामी चौरमै बसिरहन्छौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Bleibst du heute lange in der Bibliothek?' }],
            gloss: { en: 'Are you staying long in the library today?', ne: 'आज लाइब्रेरीमा लामो समय बस्छौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nur ' },
              { text: 'bis', tone: 'b' },
              { text: ' ich mein Referat fertig ' },
              { text: 'habe', tone: 'b' },
              { text: ' — hoffentlich gegen sechs!' },
            ],
            gloss: { en: 'Only until I finish my presentation — hopefully around six!', ne: 'मेरो प्रेजेन्टेसन नसकिन्जेल मात्र — सायद ६ बजेतिर सकिन्छ!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: '„Verb, Verb!“ wenn der Nebensatz vorne steht',
          en: 'Lead with any timeline clause and let the two verbs meet at the comma',
          ne: 'समय-क्लज सुरुमा आए कमाको दुवै छेउमा भर्ब जोडिन्छ (Verb, Verb!)',
        },
        explain: {
          en: 'Putting the Nebensatz first makes your German sound vivid and fluent — just glue separable prefixes inside the Nebensatz and put the main verb right after the comma.',
          ne: 'पहिलो भागमै Nebensatz राख्दा जर्मन झनै प्रभावशाली सुनिन्छ — पहिलो भागमा छुटिने भर्ब जोडिन्छ, र कमापछि तुरुन्तै मुख्य वाक्यको भर्ब आउँछ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Sobald',
                tone: 'b',
              },
              { text: ' der Zug ' },
              {
                text: 'ankommt,',
                tone: 'b',
                arrow: { en: 'split verb glues', ne: 'छुटिने भर्ब जोडिन्छ' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'rufe',
                tone: 'b',
                arrow: { en: 'main verb right here!', ne: 'मुख्य भर्ब तुरुन्तै!' },
                align: 'left',
              },
              { text: ' ich dich an.' },
            ],
            gloss: {
              en: 'As soon as the train arrives, I will call you.',
              ne: 'ट्रेन आइपुग्नेबित्तिकै म तिमीलाई फोन गर्छु।',
            },
          },
          {
            parts: [
              {
                text: 'Während',
                tone: 'b',
                arrow: { en: 'while -> verb end', ne: 'भइरहँदा' },
                align: 'right',
              },
              { text: ' das Wasser ' },
              { text: 'kocht,', tone: 'b' },
              { text: ' ' },
              {
                text: 'schneidet',
                tone: 'b',
                arrow: { en: 'Verb, Verb!', ne: 'कमापछि भर्ब!' },
                pos: 'top',
                align: 'left',
              },
              { text: ' Ben schon das Gemüse.' },
            ],
            gloss: {
              en: 'While the water is boiling, Ben is already chopping the vegetables.',
              ne: 'पानी उम्लिँदै गर्दा बेन तरकारी काट्दै छ।',
            },
          },
        ],
        scene: 'kitchen-cooking',
        sceneTone: 'b',
        memo: {
          en: 'Watch separable verbs in BOTH halves: inside the Nebensatz "ankommt" stays glued together, while in the main clause "rufe ... an" opens the two-part frame!',
          ne: 'दुवै भागमा छुटिने भर्ब हेर्नुहोस्: पहिलो Nebensatz मा "ankommt" एउटै शब्द भएर जोडिन्छ, तर दोस्रो मुख्य वाक्यमा "rufe ... an" छुट्टिएर फ्रेम बनाउँछ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Bevor', tone: 'b' },
              { text: ' wir die Wohnung ' },
              { text: 'verlassen,', tone: 'b' },
              { text: ' ' },
              { text: 'machen', tone: 'b' },
              { text: ' wir alle Fenster zu.' },
            ],
            gloss: {
              en: 'Before we leave the apartment, we close all the windows.',
              ne: 'कोठाबाट निस्किनुअघि हामी सबै झ्याल बन्द गर्छौँ।',
            },
          },
          {
            parts: [
              { text: 'Sobald', tone: 'b' },
              { text: ' die Prüfung vorbei ' },
              { text: 'ist,', tone: 'b' },
              { text: ' ' },
              { text: 'feiern', tone: 'b' },
              { text: ' wir im Park!' },
            ],
            gloss: {
              en: 'As soon as the exam is over, we will celebrate in the park!',
              ne: 'परीक्षा सकिनेबित्तिकै हामी पार्कमा सेलिब्रेट गर्छौँ!',
            },
          },
          {
            parts: [
              { text: 'Während', tone: 'b' },
              { text: ' Mia lieber Kaffee ' },
              { text: 'trinkt,', tone: 'b' },
              { text: ' ' },
              { text: 'bestellt', tone: 'b' },
              { text: ' Lakshmi meistens Chai.' },
            ],
            gloss: {
              en: 'Whereas Mia prefers coffee, Lakshmi usually orders chai.',
              ne: 'मियालाई कफी मन पर्दा लक्ष्मी प्रायः मसला चिया अर्डर गर्छिन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Gibst du mir Bescheid, wenn du gelandet bist?' }],
            gloss: { en: "Will you let me know once you've landed?", ne: 'ल्यान्ड भएपछि खबर गर्छौ नि?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Klar! ' },
              { text: 'Sobald', tone: 'b' },
              { text: ' ich mein Gepäck ' },
              { text: 'habe,', tone: 'b' },
              { text: ' ' },
              { text: 'schicke', tone: 'b' },
              { text: ' ich dir sofort eine Nachricht.' },
            ],
            gloss: { en: 'Of course! As soon as I have my luggage, I will text you right away.', ne: 'पक्का! सामान हातमा पर्नेबित्तिकै तुरुन्तै म्यासेज पठाउँछु।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use obwohl for although with the verb at the end, and never combine obwohl + trotzdem in the same sentence (Obwohl es kalt ist, gehen wir raus).',
        'Build clear timelines with während, bevor, seitdem, bis, sobald, and solange — all kick the verb to the end (Bevor ich schlafe, lese ich kurz).',
        'Whenever any Nebensatz leads the sentence, put the main verb right after the comma in a Verb-Verb bridge (Sobald der Zug ankommt, rufe ich dich an).',
      ],
      ne: [
        'भए पनि भन्न obwohl सँग भर्ब अन्त्यमा राख्नुहोस् र एउटै वाक्यमा obwohl र trotzdem सँगै नराख्नुहोस् (Obwohl es kalt ist, gehen wir raus)।',
        'während, bevor, seitdem, bis, sobald र solange सबैले भर्बलाई अन्त्यमा पठाउँछन् (Bevor ich schlafe, lese ich kurz)।',
        'कुनै पनि Nebensatz सुरुमा आउँदा कमापछि तुरुन्तै मुख्य भर्ब आउँछ (Sobald der Zug ankommt, rufe ich dich an)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 2,
        heading: { en: 'Pick the right B1 Nebensatz linker', ne: 'मिल्ने B1 Nebensatz कनेक्टर छान्नुहोस्' },
        instruction: { en: 'Tap the connector that matches the contrast or timeline.', ne: 'उल्टो कुरा वा समयअनुसार मिल्ने शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Obwohl', 'Bevor'],
          circled: 'Bevor',
          after: 'ich zur Arbeit gehe, trinke ich einen Kaffee.',
        },
        slashItems: [
          { id: '054-s1', before: '', options: ['Obwohl', 'Sobald'], correct: 'Obwohl', after: 'es regnet, fahren wir mit dem Fahrrad.' },
          { id: '054-s2', before: 'Wir bleiben hier sitzen,', options: ['bis', 'seitdem'], correct: 'bis', after: 'der Regen aufhört.' },
          { id: '054-s3', before: '', options: ['Seitdem', 'Bevor'], correct: 'Seitdem', after: 'Jonas in München lebt, spricht er ein bisschen Bairisch.' },
          { id: '054-s4', before: '', options: ['Während', 'Bis'], correct: 'Während', after: 'ich dusche, kocht schon das Wasser für den Tee.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Rewrite trotzdem into obwohl', ne: 'trotzdem लाई obwohl मा बदल्नुहोस्' },
        instruction: { en: 'Turn the first idea into an Obwohl-clause (verb at the end!).', ne: 'पहिलो भागलाई Obwohl क्लज बनाउनुहोस् (भर्ब अन्त्यमा!)।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'Es ist spät, trotzdem lerne ich weiter.',
          answer: 'Obwohl es spät ist',
          after: ', lerne ich weiter.',
        },
        transformItems: [
          {
            id: '054-t1',
            before: '',
            cue: 'Es ist sehr kalt, trotzdem gehe ich joggen.',
            accepted: ['Obwohl es sehr kalt ist'],
            displayAnswer: 'Obwohl es sehr kalt ist',
            after: ', gehe ich joggen.',
          },
          {
            id: '054-t2',
            before: '',
            cue: 'Lena ist müde, trotzdem hilft sie uns.',
            accepted: ['Obwohl Lena müde ist'],
            displayAnswer: 'Obwohl Lena müde ist',
            after: ', hilft sie uns.',
          },
          {
            id: '054-t3',
            before: 'Tobias kauft die Jacke,',
            cue: 'obwohl / sie / ist / ziemlich teuer',
            accepted: ['obwohl sie ziemlich teuer ist'],
            displayAnswer: 'obwohl sie ziemlich teuer ist',
            after: '.',
          },
          {
            id: '054-t4',
            before: '',
            cue: 'Er hat wenig Zeit, trotzdem kocht er frisch.',
            accepted: ['Obwohl er wenig Zeit hat'],
            displayAnswer: 'Obwohl er wenig Zeit hat',
            after: ', kocht er frisch.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build the timeline clause + Verb-Verb bridge', ne: 'समय क्लज र कमापछिको भर्ब मिलाउनुहोस्' },
        instruction: { en: 'Form the timeline clause (or main clause after the comma) cleanly.', ne: 'समय क्लज वा कमापछिको मुख्य वाक्य सही क्रममा लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Sobald der Zug ankommt,',
          cue: 'ich / rufe / dich an',
          answer: 'rufe ich dich an',
          after: '.',
        },
        transformItems: [
          {
            id: '054-t5',
            before: '',
            cue: 'bevor / ich / gehe / ins Bett',
            accepted: ['Bevor ich ins Bett gehe', 'Bevor ich in das Bett gehe'],
            displayAnswer: 'Bevor ich ins Bett gehe',
            after: ', putze ich mir die Zähne.',
          },
          {
            id: '054-t6',
            before: 'Sobald ich in Berlin ankomme,',
            cue: 'ich / schreibe / dir sofort',
            accepted: ['schreibe ich dir sofort'],
            displayAnswer: 'schreibe ich dir sofort',
            after: '.',
          },
          {
            id: '054-t7',
            before: 'Ich warte hier,',
            cue: 'bis / du / bist / fertig',
            accepted: ['bis du fertig bist'],
            displayAnswer: 'bis du fertig bist',
            after: '.',
          },
          {
            id: '054-t8',
            before: 'Während Lakshmi kocht,',
            cue: 'Ben / deckt / den Tisch',
            accepted: ['deckt Ben den Tisch'],
            displayAnswer: 'deckt Ben den Tisch',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '054-own',
      cue: {
        en: 'Write one B1 German sentence starting with Obwohl, Bevor, Während, Seitdem, or Sobald.',
        ne: 'Obwohl, Bevor, Während, Seitdem वा Sobald बाट सुरु हुने एउटा B1 जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Bevor ich morgens zur Uni fahre, trinke ich immer eine Tasse Chai.',
      placeholder: {
        en: 'e.g. Obwohl es regnet, ... / Bevor ich schlafe, ...',
        ne: 'जस्तै: Obwohl es regnet, ... / Bevor ich schlafe, ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:obwohl|bevor|seitdem|seit|bis|sobald|solange|während|waehrend)\\s+\\S+\\s+\\S+'],
          [','],
        ],
        minWords: 6,
        hint: {
          en: 'Use obwohl, während, bevor, seit(dem), bis, or sobald with a comma, and remember: verb at the end of the Nebensatz!',
          ne: 'कमासहित obwohl, während, bevor, seit(dem), bis वा sobald राख्नुहोस् र Nebensatz को भर्ब अन्त्यमा पठाउनुहोस्।',
        },
        success: {
          en: 'Real B1 flow! Your clause timing and word order look super sharp.',
          ne: 'एकदम परिपक्व B1 वाक्य! समय र वाक्यक्रम गज्जबले मिल्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 055 — Verben mit festen Präpositionen (warten auf, denken an)
  // =========================================================================
  {
    id: '055',
    number: 55,
    sectionId: 5,
    stage: 3,
    cefr: 'B1',
    deTitle: 'Verben mit festen Präpositionen (warten auf, denken an)',
    enTitle: 'Verbs with fixed prepositions & built-in cases',
    neTitle: 'फिक्स प्रिपोजिसन भएका भर्ब (warten auf, denken an)',
    enSubtitle: 'Learn high-frequency verb + preposition + case chunks together instead of translating prepositions from English.',
    neSubtitle: 'warten auf (+Akk), denken an (+Akk), träumen von (+Dat) जस्ता जोडी एकैचोटि सिक्नुहोस्।',
    patternPreview: 'Ich warte auf den Bus (+Akk). · Ich freue mich auf den Urlaub vs. über das Geschenk.',
    sourceRef: 'A-Grammatik §1.6.2, B-Grammatik §1.4.2',
    thumbScene: 'transit-train',
    searchTerms: '055 55 b1 verben mit festen präpositionen (warten auf, denken an) verbs with fixed prepositions & built-in cases फिक्स प्रिपोजिसन भएका भर्ब (warten auf, denken an) learn high-frequency verb + preposition + case chunks together instead of translating prepositions from english. warten auf (+akk), denken an (+akk), träumen von (+dat) जस्ता जोडी एकैचोटि सिक्नुहोस्। ich warte auf den bus (+akk). · ich freue mich auf den urlaub vs. über das geschenk. a-grammatik §1.6.2, b-grammatik §1.4.2',
    colorKey: {
      aLabel: {
        en: 'Verb + fixed Akkusativ prep (auf, an, über, für)',
        ne: 'फिक्स Akkusativ जोडी (warten auf, denken an)',
      },
      bLabel: {
        en: 'Verb + fixed Dativ prep (mit, von, nach, bei, zu)',
        ne: 'फिक्स Dativ जोडी (sprechen mit, träumen von)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Feste Paare mit Akkusativ (warten auf, denken an, sich interessieren für)',
          en: 'Lock in the verb + preposition + Akkusativ as one chunk',
          ne: 'भर्ब + फिक्स प्रिपोजिसन + Akkusativ लाई एउटै जोडीको रूपमा सिक्नुहोस्',
        },
        explain: {
          en: 'Never guess prepositions from English: high-frequency German verbs lock in their own fixed preposition AND case (warten auf + Akk, denken an + Akk, sich interessieren für + Akk).',
          ne: 'अङ्ग्रेजीबाट अनुमान नलगाउनुहोस्: धेरै जर्मन भर्बसँग आफ्नै फिक्स प्रिपोजिसन र केस बाँधिएको हुन्छ — तीनै कुरा एउटै जोडीमा सिक्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi ' },
              {
                text: 'wartet auf den',
                tone: 'a',
                arrow: { en: 'warten auf + Akk', ne: 'auf + Akk जोडी' },
                align: 'right',
              },
              { text: ' Bus nach Hause.' },
            ],
            gloss: {
              en: 'Lakshmi is waiting for the bus home.',
              ne: 'लक्ष्मी घर जाने बस पर्खिरहेकी छिन्।',
            },
          },
          {
            parts: [
              { text: 'Ich ' },
              { text: 'denke', tone: 'a' },
              { text: ' oft ' },
              {
                text: 'an meine',
                tone: 'a',
                arrow: { en: 'denken an + Akk', ne: 'an + Akk जोडी' },
                align: 'right',
              },
              { text: ' Familie in Kathmandu.' },
            ],
            gloss: {
              en: 'I often think about my family in Kathmandu.',
              ne: 'म प्रायः काठमाडौँमा रहेको मेरो परिवारलाई सम्झिन्छु।',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Top Akkusativ verb + preposition chunks',
            ne: 'सबैभन्दा बढी आउने Akkusativ जोडीहरू',
          },
          headers: [
            { label: { en: 'Verb + Prep + Case', ne: 'भर्ब + प्रिपोजिसन + केस' }, tone: 'a' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'warten auf + Akk', tone: 'a' }, { text: 'wait for' }, { text: 'Ich warte auf den Zug.' }],
            [{ text: 'denken an + Akk', tone: 'a' }, { text: 'think of / about' }, { text: 'Denk an deinen Pass!' }],
            [{ text: 'sich interessieren für + Akk', tone: 'a' }, { text: 'be interested in' }, { text: 'Sie interessiert sich für Kunst.' }],
            [{ text: 'sich kümmern um + Akk', tone: 'a' }, { text: 'take care of' }, { text: 'Ich kümmere mich um den Hund.' }],
            [{ text: 'bitten um + Akk', tone: 'a' }, { text: 'ask for' }, { text: 'Er bittet um einen Termin.' }],
            [{ text: 'achten auf + Akk', tone: 'a' }, { text: 'pay attention to' }, { text: 'Achte auf die Aussprache!' }],
          ],
        },
        memo: {
          en: 'Don\'t translate word-by-word from English or Nepali! Memorize each verb like a 3-word mini-song ("warten-auf-Akk", "denken-an-Akk"). Say "Ich warte auf den Bus", never say "Ich warte für den Bus".',
          ne: 'अङ्ग्रेजी ("wait for") वा नेपालीबाट सिधै अनुवाद नगर्नुहोस्! हरेक भर्बलाई ३-शब्दको सानो धुनजस्तै कण्ठ पार्नुहोस् ("warten auf + Akk")। "Ich warte auf den Bus" भन्नुहोस्, "Ich warte für den Bus" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Jonas ' },
              { text: 'interessiert sich für einen', tone: 'a' },
              { text: ' Fotokurs.' },
            ],
            gloss: {
              en: 'Jonas is interested in a photography course.',
              ne: 'जोनसलाई फोटोग्राफी कोर्समा रुचि छ।',
            },
          },
          {
            parts: [
              { text: 'Lena ' },
              { text: 'kümmert sich um die', tone: 'a' },
              { text: ' Blumen, während wir weg sind.' },
            ],
            gloss: {
              en: 'Lena is taking care of the flowers while we are away.',
              ne: 'हामी बाहिर हुँदा लेनाले फूलहरूको स्याहार गर्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Darf ich Sie ' },
              { text: 'um einen', tone: 'a' },
              { text: ' kleinen Gefallen ' },
              { text: 'bitten', tone: 'a' },
              { text: '?' },
            ],
            gloss: {
              en: 'May I ask you for a small favor?',
              ne: 'के म तपाईंलाई एउटा सानो सहयोग माग्न सक्छु?',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du an das Ladegerät gedacht?' }],
            gloss: { en: 'Did you remember the charger?', ne: 'चार्जर सम्झिएर राख्यौ नि?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Oh nein! Danke, ich ' },
              { text: 'denke', tone: 'a' },
              { text: ' sonst nie ' },
              { text: 'an das', tone: 'a' },
              { text: ' Kabel.' },
            ],
            gloss: { en: 'Oh no! Thanks, otherwise I never remember the cable.', ne: 'ओहो! धन्यवाद, नत्र म केबल कहिल्यै सम्झिन्नथेँ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'sich freuen auf (Zukunft) vs. sich freuen über (jetzt/Vergangenheit)',
          en: 'Master the famous pair: freuen auf (future) vs. freuen über (now/past)',
          ne: 'प्रसिद्ध जोडी: freuen auf (आउने कुरामा) र freuen über (अहिले/पाइसकेकोमा)',
        },
        explain: {
          en: 'Use sich freuen auf + Akk when looking forward to something in the FUTURE, and sich freuen über + Akk when happy about something happening NOW or already in the PAST.',
          ne: 'भविष्यमा आउने रमाइलो कुरा पर्खँदा sich freuen auf + Akk, र अहिले भइरहेको वा पाइसकेको कुरामा खुसी हुँदा sich freuen über + Akk चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wir ' },
              {
                text: 'freuen uns auf den',
                tone: 'a',
                arrow: { en: 'future: look forward', ne: 'भविष्यको पर्खाइ' },
                align: 'right',
              },
              { text: ' Urlaub im Sommer!' },
            ],
            gloss: {
              en: "We're looking forward to the summer vacation!",
              ne: 'हामी गर्मीको बिदा कहिले आउँछ भनेर उत्साहित छौँ!',
            },
          },
          {
            parts: [
              { text: 'Mia ' },
              {
                text: 'freut sich über das',
                tone: 'a',
                arrow: { en: 'now/past: happy about', ne: 'अहिले/पाएकोमा खुसी' },
                align: 'right',
              },
              { text: ' tolle Geburtstagsgeschenk.' },
            ],
            gloss: {
              en: 'Mia is happy about the great birthday gift.',
              ne: 'मिया त्यो गज्जबको जन्मदिनको उपहार पाएर खुसी छिन्।',
            },
          },
        ],
        scene: 'celebration-gift',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Group emotions with über + Akk — and separate auf vs. über',
            ne: 'über + Akk सँग भावनाहरू, र auf बनाम über को फरक',
          },
          headers: [
            { label: { en: 'Verb + Prep + Akk', ne: 'भर्ब + प्रिपोजिसन + Akk' }, tone: 'a' },
            { label: { en: 'Feeling / Time', ne: 'भाव / समय' } },
          ],
          rows: [
            [{ text: 'sich freuen auf + Akk', tone: 'a' }, { text: 'Looking forward (FUTURE)' }],
            [{ text: 'sich freuen über + Akk', tone: 'a' }, { text: 'Happy about (NOW / PAST)' }],
            [{ text: 'sich ärgern über + Akk', tone: 'a' }, { text: 'Annoyed about' }],
            [{ text: 'lachen über + Akk', tone: 'a' }, { text: 'Laugh about / at' }],
            [{ text: 'sprechen / reden über + Akk', tone: 'a' }, { text: 'Talk about a topic' }],
            [{ text: 'nachdenken über + Akk', tone: 'a' }, { text: 'Think deeply about' }],
          ],
        },
        memo: {
          en: 'Easy visual trick: "auf" looks ahead on your calendar (weekend, trip, seeing you next week), while "über" celebrates something already in your hands (a gift, good news, sunny weather today)!',
          ne: 'सजिलो ट्रिक: "auf" ले क्यालेन्डरमा अगाडि आउने कुरा (विकेन्ड, घुमघाम, भेट) देखाउँछ भने "über" ले हातमा आइसकेको वा अहिलेको कुरा (उपहार, राम्रो खबर) देखाउँछ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ich ' },
              { text: 'freue mich', tone: 'a' },
              { text: ' schon riesig ' },
              { text: 'auf das', tone: 'a' },
              { text: ' Wochenende!' },
            ],
            gloss: {
              en: "I'm already really looking forward to the weekend!",
              ne: 'म विकेन्ड कहिले आउँछ भनेर एकदमै उत्साहित छु!',
            },
          },
          {
            parts: [
              { text: 'Tobias ' },
              { text: 'ärgert sich über die', tone: 'a' },
              { text: ' ständigen Verspätungen.' },
            ],
            gloss: {
              en: 'Tobias is annoyed about the constant delays.',
              ne: 'टोबियास बारम्बारको ढिलाइ देखेर दिक्क भएको छ।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              { text: 'haben', tone: 'a' },
              { text: ' lange ' },
              { text: 'über deinen', tone: 'a' },
              { text: ' Vorschlag ' },
              { text: 'gesprochen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'We talked for a long time about your suggestion.',
              ne: 'हामीले तिम्रो सुझावबारे लामो समय कुरा गर्‍यौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Danke für deinen Tipp gestern! Ich ' },
              { text: 'habe mich', tone: 'a' },
              { text: ' echt ' },
              { text: 'über deine', tone: 'a' },
              { text: ' Nachricht ' },
              { text: 'gefreut', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: 'Thanks for your tip yesterday! I was really happy about your message.', ne: 'हिजोको सुझावका लागि धन्यवाद! तिम्रो म्यासेज देखेर म एकदम खुसी भएँ।' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sehr gern! Und ich ' },
              { text: 'freue mich', tone: 'a' },
              { text: ' schon ' },
              { text: 'auf unseren', tone: 'a' },
              { text: ' Kaffee am Freitag.' },
            ],
            gloss: { en: "Very gladly! And I'm already looking forward to our coffee on Friday.", ne: 'केही छैन! म त शुक्रबारको कफी भेटको लागि उत्साहित छु।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Feste Paare mit Dativ (sprechen mit, träumen von, fragen nach, teilnehmen an)',
          en: 'Everyday verbs locked to Dativ prepositions',
          ne: 'सधैँ Dativ लिने मुख्य भर्ब जोडीहरू',
        },
        explain: {
          en: 'Many talking, dreaming, asking, and event verbs always take Dativ — especially with mit, von, nach, bei, zu, and teilnehmen an + Dat.',
          ne: 'कुराकानी गर्ने, सपना देख्ने, सोध्ने र सहभागी हुने धेरै भर्बसँग सधैँ Dativ आउँछ — जस्तै mit, von, nach, bei, zu र teilnehmen an + Dat।',
        },
        heroes: [
          {
            parts: [
              { text: 'Jonas ' },
              {
                text: 'träumt von einem',
                tone: 'b',
                arrow: { en: 'träumen von + Dat', ne: 'von + Dat जोडी' },
                align: 'right',
              },
              { text: ' kleinen Café am See.' },
            ],
            gloss: {
              en: 'Jonas dreams of a small café by the lake.',
              ne: 'जोनस तालको किनारमा एउटा सानो क्याफे खोल्ने सपना देख्छ।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi ' },
              {
                text: 'nimmt am',
                tone: 'b',
                arrow: { en: 'am = an+dem (Dat)', ne: 'am = Dativ रूप' },
                align: 'right',
              },
              { text: ' B1-Kurs in Berlin ' },
              { text: 'teil', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi is taking part in the B1 course in Berlin.',
              ne: 'लक्ष्मी बर्लिनमा B1 कोर्समा सहभागी हुँदै छिन्।',
            },
          },
        ],
        scene: 'phone-call',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Top Dativ verb + preposition chunks',
            ne: 'धेरै चल्ने Dativ भर्ब जोडीहरू',
          },
          headers: [
            { label: { en: 'Verb + Prep + Dat', ne: 'भर्ब + प्रिपोजिसन + Dat' }, tone: 'b' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'sprechen mit + Dat', tone: 'b' }, { text: 'speak with' }, { text: 'Ich spreche mit dem Chef.' }],
            [{ text: 'fragen nach + Dat', tone: 'b' }, { text: 'ask about / for' }, { text: 'Sie fragt nach dem Weg.' }],
            [{ text: 'träumen von + Dat', tone: 'b' }, { text: 'dream of' }, { text: 'Er träumt von einer Reise.' }],
            [{ text: 'erzählen von + Dat', tone: 'b' }, { text: 'tell about' }, { text: 'Erzähl von deinem Urlaub!' }],
            [{ text: 'teilnehmen an + Dat', tone: 'b' }, { text: 'take part in' }, { text: 'Wir nehmen am Treffen teil.' }],
            [{ text: 'helfen bei + Dat', tone: 'b' }, { text: 'help with' }, { text: 'Kannst du mir beim Umzug helfen?' }],
            [{ text: 'abhängen von + Dat', tone: 'b' }, { text: 'depend on' }, { text: 'Das hängt vom Wetter ab.' }],
          ],
        },
        memo: {
          en: 'Notice how two-way "an" switches case by verb: "denken an + Akk" (Ich denke an den Termin) vs. "teilnehmen an + Dat" (Ich nehme an dem / am Termin teil). Learning the case with the verb saves tons of guesswork!',
          ne: 'एउटै "an" भर्बअनुसार फरक केस लिन्छ: "denken an + Akk" (an den Termin) तर "teilnehmen an + Dat" (an dem / am Termin)! त्यसैले भर्बसँगै केस पनि एकैचोटि याद गर्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Eine Touristin ' },
              { text: 'fragt nach dem', tone: 'b' },
              { text: ' Weg zum Rathaus.' },
            ],
            gloss: {
              en: 'A tourist is asking for the way to city hall.',
              ne: 'एउटी पर्यटक नगरपालिका जाने बाटो सोध्दै छिन्।',
            },
          },
          {
            parts: [
              { text: 'Ob wir grillen, ' },
              { text: 'hängt vom', tone: 'b' },
              { text: ' Wetter ' },
              { text: 'ab', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Whether we have a barbecue depends on the weather.',
              ne: 'हामी बार्बेक्यु गर्ने कि नगर्ने भन्ने कुरा मौसममा भर पर्छ।',
            },
          },
          {
            parts: [
              { text: 'Ben ' },
              { text: 'entschuldigt sich bei seiner', tone: 'b' },
              { text: ' Chefin für die Verspätung.' },
            ],
            gloss: {
              en: 'Ben apologizes to his boss for being late.',
              ne: 'बेन ढिलो भएकोमा आफ्नो बोससँग माफी माग्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Nimmst du nächste Woche ' },
              { text: 'am', tone: 'b' },
              { text: ' Workshop ' },
              { text: 'teil', tone: 'b' },
              { text: '?' },
            ],
            gloss: { en: 'Are you taking part in the workshop next week?', ne: 'अर्को हप्ताको वर्कसपमा सहभागी हुँदै छौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, ich ' },
              { text: 'spreche', tone: 'b' },
              { text: ' morgen noch kurz ' },
              { text: 'mit Frau Weber', tone: 'b' },
              { text: ' wegen der Uhrzeit.' },
            ],
            gloss: { en: "Yes, I'll briefly speak with Ms. Weber tomorrow about the time.", ne: 'हो, समयको बारेमा भोलि श्रीमती वेबरसँग एकछिन कुरा गर्छु।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Learn every verb with its fixed preposition and case as one 3-piece chunk (Ich warte auf den Bus).',
        'Split sich freuen auf for the future and sich freuen über for now or the past (Ich freue mich auf den Urlaub und über das Geschenk).',
        'Lock in high-frequency Dativ pairs like sprechen mit, fragen nach, träumen von, and teilnehmen an (Sie nimmt am Kurs teil).',
      ],
      ne: [
        'हरेक भर्बलाई त्यसको फिक्स प्रिपोजिसन र केससहित एउटै जोडीमा सिक्नुहोस् (Ich warte auf den Bus)।',
        'भविष्यको पर्खाइमा sich freuen auf र अहिले/पाएको कुरामा sich freuen über चलाउनुहोस् (Ich freue mich auf den Urlaub und über das Geschenk)।',
        'sprechen mit, fragen nach, träumen von र teilnehmen an जस्ता Dativ जोडी याद राख्नुहोस् (Sie nimmt am Kurs teil)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right fixed preposition', ne: 'मिल्ने फिक्स प्रिपोजिसन छान्नुहोस्' },
        instruction: { en: 'Tap the exact preposition locked to each German verb.', ne: 'हरेक जर्मन भर्बसँग मिल्ने फिक्स प्रिपोजिसन छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich warte schon zehn Minuten',
          options: ['auf', 'für'],
          circled: 'auf',
          after: 'die Straßenbahn.',
        },
        slashItems: [
          { id: '055-s1', before: 'Lakshmi denkt oft', options: ['an', 'über'], correct: 'an', after: 'ihre Freunde in Kathmandu.' },
          { id: '055-s2', before: 'Jonas interessiert sich sehr', options: ['in', 'für'], correct: 'für', after: 'moderne Architektur.' },
          { id: '055-s3', before: 'Ein Mann fragt', options: ['über', 'nach'], correct: 'nach', after: 'dem Weg zur Post.' },
          { id: '055-s4', before: 'Lukas träumt', options: ['von', 'über'], correct: 'von', after: 'einer Reise durch Japan.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Check auf vs. über AND the built-in case!', ne: 'auf / über र सही केस छान्नुहोस्!' },
        instruction: { en: 'Choose the right preposition and Akkusativ or Dativ article.', ne: 'सही प्रिपोजिसन र Akkusativ वा Dativ आर्टिकल छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Wir freuen uns schon sehr',
          options: ['auf den', 'über den'],
          circled: 'auf den',
          after: 'Sommerurlaub nächste Woche!',
        },
        slashItems: [
          { id: '055-s5', before: 'Hannah freut sich riesig', options: ['auf das', 'über das'], correct: 'über das', after: 'schöne Geschenk, das sie gerade bekommen hat.' },
          { id: '055-s6', before: 'Nimmst du nächste Woche', options: ['an den', 'am'], correct: 'am', after: 'Sprachkurs teil?' },
          { id: '055-s7', before: 'Unser Ausflug hängt', options: ['vom', 'über das'], correct: 'vom', after: 'Wetter ab.' },
          { id: '055-s8', before: 'Tobias ärgert sich', options: ['über den', 'auf dem'], correct: 'über den', after: 'langen Stau auf der Autobahn.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Fill in preposition + right article', ne: 'प्रिपोजिसन र सही आर्टिकल भर्नुहोस्' },
        instruction: { en: 'Combine the verb\'s fixed preposition with the correct Akkusativ or Dativ article.', ne: 'भर्बको फिक्स प्रिपोजिसन र मिल्ने केसको आर्टिकल जोडेर लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich warte',
          cue: 'auf + der Bus',
          answer: 'auf den Bus',
          after: '.',
        },
        transformItems: [
          {
            id: '055-t1',
            before: 'Ich denke oft',
            cue: 'an + der Urlaub',
            accepted: ['an den Urlaub'],
            displayAnswer: 'an den Urlaub',
            after: '.',
          },
          {
            id: '055-t2',
            before: 'Mia spricht gerade',
            cue: 'mit + der Arzt',
            accepted: ['mit dem Arzt'],
            displayAnswer: 'mit dem Arzt',
            after: '.',
          },
          {
            id: '055-t3',
            before: 'Wir freuen uns schon',
            cue: 'auf + das Konzert',
            accepted: ['auf das Konzert', 'aufs Konzert'],
            displayAnswer: 'auf das Konzert',
            after: '.',
          },
          {
            id: '055-t4',
            before: 'Kannst du mir',
            cue: 'bei + der Umzug',
            accepted: ['beim Umzug', 'bei dem Umzug'],
            displayAnswer: 'beim Umzug',
            after: 'helfen?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '055-own',
      cue: {
        en: 'Write one German sentence using a verb + fixed preposition (warten auf, denken an, sich freuen auf/über, träumen von, or sich interessieren für).',
        ne: 'warten auf, denken an, sich freuen auf/über, träumen von वा sich interessieren für प्रयोग गरेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich freue mich schon sehr auf das Wochenende mit meinen Freunden.',
      placeholder: {
        en: 'e.g. Ich freue mich auf ... / Ich interessiere mich für ...',
        ne: 'जस्तै: Ich freue mich auf ... / Ich interessiere mich für ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:warte|wartest|wartet|warten|wartete|gewartet|denke|denkst|denkt|denken|dachte|gedacht|freue|freust|freut|freuen|freute|gefreut|interessiere|interessierst|interessiert|interessieren|spreche|sprichst|spricht|sprechen|sprach|gesprochen|rede|redest|redet|reden|geredet|lache|lachst|lacht|lachen|gelacht|frage|fragst|fragt|fragen|fragte|gefragt|bitte|bittest|bittet|bitten|bat|gebeten|achte|achtest|achtet|achten|helfe|hilfst|hilft|helfen|half|geholfen|nehme|nimmst|nimmt|nehmen|nahm|teilgenommen|entschuldige|entschuldigst|entschuldigt|entschuldigen|bedanke|bedankst|bedankt|bedanken|telefoniere|telefonierst|telefoniert|telefonieren)\\b|(?:träume|träumst|träumt|träumen|träumte|geträumt|kümmere|kümmerst|kümmert|kümmern|gekümmert|ärgere|ärgerst|ärgert|ärgern|geärgert|erzähle|erzählst|erzählt|erzählen|hängt|hängen)'],
          ['\\b(?:auf|aufs|an|ans|am|mit|von|vom|nach|bei|beim|um|ums|zu|zum|zur|in|ins)\\b|(?:über|für)'],
        ],
        minWords: 5,
        hint: {
          en: 'Pair a verb like warten, denken, sich freuen, träumen, or sich interessieren with its exact fixed preposition.',
          ne: 'warten, denken, sich freuen, träumen वा sich interessieren सँग त्यसको फिक्स प्रिपोजिसन राख्नुहोस्।',
        },
        success: {
          en: 'Nailed the verb-prep chunk! Learning them as pairs pays off huge at B1.',
          ne: 'भर्ब-प्रिपोजिसन जोडी ठ्याक्कै मिल्यो! यसरी सिक्दा B1 एकदम सजिलो हुन्छ।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 056 — da(r)- und wo(r)-Wörter (darauf, worüber vs. auf wen)
  // =========================================================================
  {
    id: '056',
    number: 56,
    sectionId: 5,
    stage: 3,
    cefr: 'B1',
    deTitle: 'da(r)- und wo(r)-Wörter (darauf, worüber vs. auf wen)',
    enTitle: 'Shortcut words for things (darauf / worüber) vs. people (auf wen)',
    neTitle: 'कुरा र सामानका लागि darauf / worüber र मान्छेका लागि auf wen',
    enSubtitle: 'Use da(r)- and wo(r)- compounds to ask about or refer back to things and whole ideas — never people!',
    neSubtitle: 'कुरा वा सामानबारे सोध्न/बताउन wo(r)- / da(r)- जोड्नुहोस्, तर मान्छेका लागि कहिल्यै प्रयोग नगर्नुहोस्।',
    patternPreview: 'Worauf wartest du? — Auf den Bus / Darauf! · Auf wen wartest du? — Auf meine Freundin!',
    sourceRef: 'A-Grammatik §6.1.2, B-Grammatik §1.4.2',
    thumbScene: 'opinion-table-chat',
    searchTerms: '056 56 b1 da(r)- und wo(r)-wörter (darauf, worüber vs. auf wen) shortcut words for things (darauf / worüber) vs. people (auf wen) कुरा र सामानका लागि darauf / worüber र मान्छेका लागि auf wen use da(r)- and wo(r)- compounds to ask about or refer back to things and whole ideas — never people! कुरा वा सामानबारे सोध्न/बताउन wo(r)- / da(r)- जोड्नुहोस्, तर मान्छेका लागि कहिल्यै प्रयोग नगर्नुहोस्। worauf wartest du? — auf den bus / darauf! · auf wen wartest du? — auf meine freundin! a-grammatik §6.1.2, b-grammatik §1.4.2',
    colorKey: {
      aLabel: {
        en: 'Things & ideas -> wo(r)- / da(r)- (worauf, darauf)',
        ne: 'सामान र कुरा -> wo(r)- / da(r)-',
      },
      bLabel: {
        en: 'People -> prep + wen/wem / ihn/ihm (auf wen)',
        ne: 'मान्छे -> प्रिपोजिसन + wen/wem',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Sachen & Themen: wo(r)- fragen, da(r)- antworten',
          en: 'Fuse wo + prep and da + prep for things — add -r- before vowels!',
          ne: 'सामान र कुराका लागि wo(r)- बाट सोध्नुहोस् र da(r)- बाट जनाउनुहोस्',
        },
        explain: {
          en: 'To ask about or point back to a THING or idea, fuse wo- or da- directly onto the verb\'s preposition — and tuck an -r- in between whenever the preposition starts with a vowel (a, e, i, o, u, ü).',
          ne: 'कुनै सामान, विषय वा कुराबारे सोध्न wo + प्रिपोजिसन र जवाफमा da + प्रिपोजिसन जोड्नुहोस् — प्रिपोजिसन स्वर (a, e, i, o, u, ü) बाट सुरु भए बीचमा -r- थप्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Worauf',
                tone: 'a',
                arrow: { en: 'wo-r-auf (thing)', ne: 'के कुरामा? (सामान)' },
                align: 'right',
              },
              { text: ' wartest du? — Auf den Bus! Ich warte schon zehn Minuten ' },
              {
                text: 'darauf',
                tone: 'a',
                arrow: { en: 'da-r-auf (on it)', ne: 'त्यसमा (सामान)' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: "What are you waiting for? — The bus! I've been waiting for it for ten minutes.",
              ne: 'के पर्खिरहेका छौ? — बस! म दस मिनेटदेखि त्यही पर्खिरहेको छु।',
            },
          },
          {
            parts: [
              {
                text: 'Wofür',
                tone: 'a',
                arrow: { en: 'no -r- before f', ne: 'व्यञ्जनअघि -r- पर्दैन' },
                align: 'right',
              },
              { text: ' interessierst du dich? — Für Musik, ' },
              {
                text: 'dafür',
                tone: 'a',
                arrow: { en: 'da-für (in it)', ne: 'त्यसमा (सामान)' },
                pos: 'top',
                align: 'left',
              },
              { text: ' habe ich immer Zeit.' },
            ],
            gloss: {
              en: 'What are you interested in? — Music, I always have time for it.',
              ne: 'तिमीलाई केमा रुचि छ? — संगीतमा, त्यसको लागि मसँग सधैँ समय हुन्छ।',
            },
          },
        ],
        scene: 'opinion-table-chat',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Consonant preps (no -r-) vs. Vowel preps (+ -r-)',
            ne: 'व्यञ्जनअघि (-r- बिना) र स्वरअघि (-r- सहित)',
          },
          headers: [
            { label: { en: 'Preposition', ne: 'प्रिपोजिसन' } },
            { label: { en: 'Question (thing)', ne: 'प्रश्न (सामान)' }, tone: 'a' },
            { label: { en: 'Answer (it/that)', ne: 'जवाफ (त्यो)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'für / mit / von / nach' }, { text: 'wofür / womit / wovon / wonach', tone: 'a' }, { text: 'dafür / damit / davon / danach', tone: 'a' }],
            [{ text: 'auf / an / über / um / in' }, { text: 'worauf / woran / worüber / worum / worin', tone: 'a' }, { text: 'darauf / daran / darüber / darum / darin', tone: 'a' }],
          ],
        },
        memo: {
          en: 'The tiny -r- is pure pronunciation oil so two vowels never crash ("wo-r-auf", "da-r-über")! Best perk: da(r)- words save you from worrying about der/die/das at all!',
          ne: 'बीचको -r- केवल उच्चारण सजिलो पार्न हो ("wo-r-auf", "da-r-über")! सबैभन्दा राम्रो फाइदा: darauf वा damit चलाउँदा der/die/das को टेन्सनै हुँदैन!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Worüber', tone: 'a' },
              { text: ' lacht ihr gerade? — Über ein lustiges Video, wir lachen schon ewig ' },
              { text: 'darüber', tone: 'a' },
              { text: '!' },
            ],
            gloss: {
              en: "What are you all laughing about? — A funny video, we've been laughing about it forever!",
              ne: 'तिमीहरू के कुरामा हाँस्दै छौ? — एउटा रमाइलो भिडियोमा, हामी निकैबेरदेखि त्यसमै हाँस्दै छौँ!',
            },
          },
          {
            parts: [
              { text: 'Woran', tone: 'a' },
              { text: ' denkst du gerade? — An meinen Urlaub, ich denke dauernd ' },
              { text: 'daran', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'What are you thinking about right now? — My vacation, I think about it constantly.',
              ne: 'अहिले के सोच्दै छौ? — मेरो बिदाको बारेमा, म लगातार त्यही सोच्दै छु।',
            },
          },
          {
            parts: [
              { text: 'Wovon', tone: 'a' },
              { text: ' träumst du? — Von einem Haus am Meer, ich träume schon lange ' },
              { text: 'davon', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: "What do you dream of? — A house by the sea, I've dreamed of it for a long time.",
              ne: 'के सपना देख्छौ? — समुद्र किनारको घर, म लामो समयदेखि त्यही सपना देख्दै छु।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Worauf', tone: 'a' },
              { text: ' freust du dich am Wochenende am meisten?' },
            ],
            gloss: { en: 'What are you looking forward to most on the weekend?', ne: 'विकेन्डमा तिमीलाई सबैभन्दा बढी केको पर्खाइ छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Auf langes Ausschlafen! ' },
              { text: 'Darauf', tone: 'a' },
              { text: ' freue ich mich schon die ganze Woche.' },
            ],
            gloss: { en: "Sleeping in late! I've been looking forward to that all week.", ne: 'ढिलोसम्म सुत्ने कुरा! हप्ताभरि नै म त्यही पर्खिरहेको थिएँ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Personen: NIEMALS da-/wo- -> Präposition + wen/wem!',
          en: 'For PEOPLE, keep the preposition separate (auf wen / mit wem / auf ihn)',
          ne: 'मान्छेका लागि कहिल्यै da-/wo- होइन — प्रिपोजिसन + wen/wem राख्नुहोस्!',
        },
        explain: {
          en: 'NEVER use wo(r)- or da(r)- for people! Keep the preposition separate and add wen (Akk) or wem (Dat) to ask, and ihn/sie/ihm/ihr to answer.',
          ne: 'मान्छेबारे सोध्दा वा भन्दा कहिल्यै wo(r)- वा da(r)- नचलाउनुहोस्! प्रिपोजिसन छुट्टै राखेर Akkusativ मा wen (ihn/sie) र Dativ मा wem (ihm/ihr) प्रयोग गर्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Auf wen',
                tone: 'b',
                arrow: { en: 'person (+Akk)', ne: 'मान्छे (+Akk)' },
                align: 'right',
              },
              { text: ' wartest du? — ' },
              { text: 'Auf meine beste Freundin', tone: 'b' },
              { text: '! Ich warte ' },
              {
                text: 'auf sie',
                tone: 'b',
                arrow: { en: 'never "darauf"!', ne: '"darauf" नभन्नुहोस्!' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: "Who are you waiting for? — My best friend! I'm waiting for her.",
              ne: 'कसलाई पर्खिरहेका छौ? — मेरी मिल्ने साथीलाई! म उनलाई पर्खिरहेको छु।',
            },
          },
          {
            parts: [
              {
                text: 'Mit wem',
                tone: 'b',
                arrow: { en: 'person (+Dat)', ne: 'मान्छे (+Dat)' },
                align: 'right',
              },
              { text: ' telefonierst du? — ' },
              { text: 'Mit Jonas', tone: 'b' },
              { text: ', ich spreche gerade ' },
              { text: 'mit ihm', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: "Who are you on the phone with? — Jonas, I'm talking with him right now.",
              ne: 'कोसँग फोनमा कुरा गर्दै छौ? — जोनससँग, म अहिले ऊसँग बोल्दै छु।',
            },
          },
        ],
        scene: 'phone-call',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Thing vs. Person side-by-side (never mix them!)',
            ne: 'सामान र मान्छे सँगसँगै तुलना (कहिल्यै नमिसाउनुहोस्!)',
          },
          headers: [
            { label: { en: 'Thing (wo-/da-)', ne: 'सामान (wo-/da-)' }, tone: 'a' },
            { label: { en: 'Person (prep + wen/wem)', ne: 'मान्छे (prep + wen/wem)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Worauf wartest du? — Darauf.', tone: 'a' }, { text: 'Auf wen wartest du? — Auf ihn.', tone: 'b' }],
            [{ text: 'Womit fährst du? — Damit.', tone: 'a' }, { text: 'Mit wem fährst du? — Mit ihr.', tone: 'b' }],
            [{ text: 'Worüber sprecht ihr? — Darüber.', tone: 'a' }, { text: 'Über wen sprecht ihr? — Über ihn.', tone: 'b' }],
            [{ text: 'Woran denkst du? — Daran.', tone: 'a' }, { text: 'An wen denkst du? — An sie.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Classic funny mistake to avoid: saying "Ich warte darauf" about your best friend turns them into a bus or suitcase! For a person, say "Ich warte auf ihn", never say "Ich warte darauf".',
          ne: 'रमाइलो गल्तीबाट बच्नुहोस्: आफ्नो साथीबारे "Ich warte darauf" भन्दा साथीलाई बस वा झोला जस्तो सामान बनाइन्छ! मान्छेका लागि "Ich warte auf ihn" भन्नुहोस्, "Ich warte darauf" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Über wen', tone: 'b' },
              { text: ' sprecht ihr? — ' },
              { text: 'Über unseren', tone: 'b' },
              { text: ' neuen Lehrer!' },
            ],
            gloss: {
              en: 'Who are you talking about? — About our new teacher!',
              ne: 'तिमीहरू कसको बारेमा कुरा गर्दै छौ? — हाम्रो नयाँ शिक्षकको बारेमा!',
            },
          },
          {
            parts: [
              { text: 'An wen', tone: 'b' },
              { text: ' denkst du? — ' },
              { text: 'An meine', tone: 'b' },
              { text: ' Schwester in Pokhara, ich denke oft ' },
              { text: 'an sie', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Who are you thinking of? — My sister in Pokhara, I think of her often.',
              ne: 'कसलाई सम्झिँदै छौ? — पोखराकी मेरी बहिनीलाई, म उनलाई प्रायः सम्झिन्छु।',
            },
          },
          {
            parts: [
              { text: 'Bei wem', tone: 'b' },
              { text: ' bedankst du dich? — ' },
              { text: 'Bei Herrn Klein', tone: 'b' },
              { text: ', er hat mir sehr geholfen.' },
            ],
            gloss: {
              en: 'Who are you thanking? — Mr. Klein, he helped me a lot.',
              ne: 'कसलाई धन्यवाद दिँदै छौ? — श्रीमान् क्लाइनलाई, उहाँले मलाई धेरै सहयोग गर्नुभयो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Auf wen', tone: 'b' },
              { text: ' wartest du hier vor dem Kino?' },
            ],
            gloss: { en: 'Who are you waiting for here in front of the cinema?', ne: 'सिनेमा हलअगाडि कसलाई पर्खिरहेका छौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Auf Lena', tone: 'b' },
              { text: '! Ihre Bahn hatte Verspätung, aber sie kommt gleich.' },
            ],
            gloss: { en: 'For Lena! Her train was delayed, but she is arriving any second.', ne: 'लेनालाई! उनको ट्रेन ढिलो भयो, तर एकैछिनमा आइपुग्छिन्।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'da(r)- als Sprungbrett für dass- und zu-Sätze',
          en: 'Use da(r)- as a springboard into a dass-clause or zu-phrase',
          ne: 'dass वा zu वाक्य जोड्नुअघि da(r)- को पुल बनाउनुहोस्',
        },
        explain: {
          en: 'When a verb with a fixed preposition leads into a whole dass-clause or zu-infinitive, place its da(r)- word right before the comma as a springboard!',
          ne: 'फिक्स प्रिपोजिसन भएको भर्बपछि पूरा dass वा zu वाक्य जोड्दा कमाअगाडि त्यसको da(r)- शब्द पुलको रूपमा राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich freue mich ' },
              {
                text: 'darauf,',
                tone: 'a',
                arrow: { en: 'points to dass-clause', ne: 'dass वाक्यतर्फ संकेत' },
                align: 'right',
              },
              { text: ' dass du am Samstag ' },
              {
                text: 'kommst',
                tone: 'a',
                arrow: { en: 'verb at end', ne: 'भर्ब अन्त्यमा' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: "I'm looking forward to you coming on Saturday.",
              ne: 'शनिबार तिमी आउने कुरामा म एकदम उत्साहित छु।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi träumt ' },
              {
                text: 'davon,',
                tone: 'a',
                arrow: { en: 'points to zu-clause', ne: 'zu वाक्यतर्फ संकेत' },
                align: 'right',
              },
              { text: ' bald fließend Deutsch ' },
              { text: 'zu sprechen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi dreams of speaking German fluently soon.',
              ne: 'लक्ष्मी छिट्टै प्रस्ट जर्मन बोल्ने सपना देख्छिन्।',
            },
          },
        ],
        scene: 'texting-email',
        sceneTone: 'a',
        memo: {
          en: 'A German preposition can NEVER stand naked right before ", dass"! Always plug in da(r)- first: say "Ich denke daran, dass wir morgen frei haben", never say "Ich denke an, dass wir morgen frei haben".',
          ne: 'जर्मनमा ", dass" भन्दा ठीक अगाडि प्रिपोजिसन एक्लै कहिल्यै बस्न पाउँदैन! सधैँ da(r)- जोड्नुहोस्: "Ich denke daran, dass wir morgen frei haben" भन्नुहोस्, "Ich denke an, dass wir morgen frei haben" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Tobias ärgert sich ' },
              { text: 'darüber,', tone: 'a' },
              { text: ' dass er seinen Schirm vergessen hat.' },
            ],
            gloss: {
              en: 'Tobias is annoyed that he forgot his umbrella.',
              ne: 'छाता बिर्सेकोमा टोबियासलाई रिस उठिरहेको छ।',
            },
          },
          {
            parts: [
              { text: 'Ich danke dir ' },
              { text: 'dafür,', tone: 'a' },
              { text: ' dass du mir beim Umzug geholfen hast.' },
            ],
            gloss: {
              en: 'I thank you for helping me with moving.',
              ne: 'सामान सार्न मद्दत गरिदिएकोमा तिमीलाई धन्यवाद।',
            },
          },
          {
            parts: [
              { text: 'Achte bitte ' },
              { text: 'darauf,', tone: 'a' },
              { text: ' die Tür gut abzuschließen.' },
            ],
            gloss: {
              en: 'Please make sure to lock the door properly.',
              ne: 'ढोका राम्ररी ताल्चा लगाउन ध्यान देऊ है।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Kommst du wirklich zu meiner Abschlussfeier?' }],
            gloss: { en: 'Are you really coming to my graduation party?', ne: 'मेरो ग्राजुएसन पार्टीमा साँच्चै आउँछौ नि?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Auf jeden Fall! Ich freue mich schon ' },
              { text: 'darauf,', tone: 'a' },
              { text: ' euch alle wiederzusehen.' },
            ],
            gloss: { en: "Definitely! I'm already looking forward to seeing you all again.", ne: 'पक्का आउँछु! तिमीहरू सबैलाई फेरि भेट्न पाउने कुरामा म उत्साहित छु।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'For things and ideas, fuse wo-/wor- to ask and da-/dar- to answer, adding -r- before vowel prepositions (Worauf wartest du? — Darauf!).',
        'For people, NEVER use wo-/da-; keep the preposition separate + wen/wem or ihn/sie/ihm/ihr (Auf wen wartest du? — Auf ihn!).',
        'Use da-/dar- right before a comma as a springboard into a dass-clause or zu-phrase (Ich freue mich darauf, dass du kommst).',
      ],
      ne: [
        'सामान र कुराका लागि wo-/wor- बाट सोध्नुहोस् र da-/dar- बाट जनाउनुहोस् — स्वरअघि -r- थप्नुहोस् (Worauf wartest du? — Darauf!)।',
        'मान्छेका लागि कहिल्यै wo-/da- नराख्नुहोस्; प्रिपोजिसन + wen/wem वा ihn/sie/ihm/ihr चलाउनुहोस् (Auf wen wartest du? — Auf ihn!)।',
        'dass वा zu वाक्य जोड्नुअघि कमाको ठीक अगाडि da-/dar- राख्नुहोस् (Ich freue mich darauf, dass du kommst)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 2,
        heading: { en: 'Thing (wo-/da-) vs. Person (prep + wen/wem)', ne: 'सामान (wo-/da-) कि मान्छे (prep + wen/wem)?' },
        instruction: { en: 'Check whether the sentence refers to a thing or a person and pick the right form.', ne: 'वाक्य सामानको बारेमा हो कि मान्छेको बारेमा हेरेर सही रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Worauf', 'Auf wen'],
          circled: 'Auf wen',
          after: 'wartest du? — Auf meine Schwester!',
        },
        slashItems: [
          { id: '056-s1', before: '', options: ['Worauf', 'Auf wen'], correct: 'Worauf', after: 'wartest du? — Auf das Paket von der Post.' },
          { id: '056-s2', before: '', options: ['Womit', 'Mit wem'], correct: 'Mit wem', after: 'gehst du ins Konzert? — Mit Jonas!' },
          { id: '056-s3', before: 'Das ist meine Freundin Lena. Ich warte gerade', options: ['darauf', 'auf sie'], correct: 'auf sie', after: '.' },
          { id: '056-s4', before: 'Ich freue mich sehr', options: ['auf', 'darauf'], correct: 'darauf', after: ', dass wir bald nach Nepal fliegen.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Build the exact question word (wo(r)- vs. prep + wen/wem)', ne: 'सही प्रश्नशब्द बनाउनुहोस् (wo(r)- कि prep + wen/wem)' },
        instruction: { en: 'Turn each cue into the right question opener for a thing or person.', ne: 'सामान वा मान्छे हेरेर सही प्रश्न सुरुवात लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'über + Sache (lachen)',
          answer: 'Worüber',
          after: 'lachst du?',
        },
        transformItems: [
          {
            id: '056-t1',
            before: '',
            cue: 'für + Sache (sich interessieren)',
            accepted: ['Wofür'],
            displayAnswer: 'Wofür',
            after: 'interessierst du dich?',
          },
          {
            id: '056-t2',
            before: '',
            cue: 'an + Sache (denken)',
            accepted: ['Woran'],
            displayAnswer: 'Woran',
            after: 'denkst du gerade?',
          },
          {
            id: '056-t3',
            before: '',
            cue: 'auf + Person (warten)',
            accepted: ['Auf wen'],
            displayAnswer: 'Auf wen',
            after: 'wartet ihr hier?',
          },
          {
            id: '056-t4',
            before: '',
            cue: 'mit + Person (sprechen)',
            accepted: ['Mit wem'],
            displayAnswer: 'Mit wem',
            after: 'hast du telefoniert?',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Replace with da(r)- or prep + pronoun', ne: 'da(r)- वा प्रिपोजिसन + प्रोनाउन राख्नुहोस्' },
        instruction: { en: 'Shorten each cue cleanly (use da(r)- for things/clauses, prep + pronoun for people).', ne: 'सामान वा वाक्यमा da(r)- र मान्छेमा प्रिपोजिसन + प्रोनाउन लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Kommt der Bus bald? Ich warte schon lange',
          cue: 'auf den Bus',
          answer: 'darauf',
          after: '.',
        },
        transformItems: [
          {
            id: '056-t5',
            before: 'Ich liebe Fotografie — ich interessiere mich sehr',
            cue: 'für Fotografie',
            accepted: ['dafür'],
            displayAnswer: 'dafür',
            after: '.',
          },
          {
            id: '056-t6',
            before: 'Lukas ist ein guter Freund. Ich spreche oft',
            cue: 'mit Lukas',
            accepted: ['mit ihm'],
            displayAnswer: 'mit ihm',
            after: '.',
          },
          {
            id: '056-t7',
            before: 'Hannah hat die Prüfung bestanden! Sie freut sich riesig',
            cue: 'über das Ergebnis',
            accepted: ['darüber'],
            displayAnswer: 'darüber',
            after: '.',
          },
          {
            id: '056-t8',
            before: 'Ich träume schon lange',
            cue: 'von + zu-Satz',
            accepted: ['davon'],
            displayAnswer: 'davon',
            after: ', einmal die Alpen zu sehen.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '056-own',
      cue: {
        en: 'Write one German sentence using a da(r)- or wo(r)- word (darauf, dafür, darüber, davon, worauf, wofür) OR a person question (Auf wen / Mit wem).',
        ne: 'darauf, dafür, darüber, davon, worauf, wofür वा मान्छेका लागि Auf wen / Mit wem प्रयोग गरेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich freue mich schon sehr darauf, bald meine Freunde in Berlin zu treffen.',
      placeholder: {
        en: 'e.g. Ich freue mich darauf, dass ... / Worauf wartest du?',
        ne: 'जस्तै: Ich freue mich darauf, dass ... / Worauf wartest du?',
      },
      checkRule: {
        groups: [
          ['\\b(?:darauf|daran|damit|davon|danach|darum|darin|dabei|dazu|daraus|davor|dagegen|worauf|woran|womit|wovon|wonach|worum|worin|wobei|wozu|woraus|wovor|wogegen)\\b|(?:dafür|darüber|wofür|worüber)|\\b(?:auf\\s+wen|mit\\s+wem|an\\s+wen|von\\s+wem|bei\\s+wem|nach\\s+wem|zu\\s+wem|um\\s+wen)\\b|(?:über\\s+wen|für\\s+wen)'],
        ],
        minWords: 4,
        hint: {
          en: 'Include a da(r)-/wo(r)- word (like darauf, dafür, darüber, davon, worauf) or a person question (Auf wen / Mit wem).',
          ne: 'darauf, dafür, darüber, davon, worauf जस्तो शब्द वा मान्छेका लागि Auf wen / Mit wem प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Brilliant B1 shortcut! You kept things and people cleanly apart.',
          ne: 'एकदम स्मार्ट B1 सर्टकट! सामान र मान्छे ठ्याक्कै छुट्याउनुभयो।',
        },
      },
    },
  },
]
