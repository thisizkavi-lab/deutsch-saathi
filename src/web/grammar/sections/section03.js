// German Essential Grammar — Section 03 (Chapters 026–033)
// Satzklammer, trennbare Verben, Modalverben & Imperativ (A1–A2)

export const chapters = [
  // ============================================================================
  // CHAPTER 026 — Trennbare Verben & die Satzklammer (A1)
  // ============================================================================
  {
    id: '026',
    number: 26,
    sectionId: 3,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Trennbare Verben & die Satzklammer (aufstehen, einkaufen, anrufen)',
    enTitle: 'Split verbs & the two-part German sentence bracket',
    neTitle: 'छुटिने भर्ब र वाक्यको फ्रेम (प्रिफिक्स अन्त्यमा उड्छ!)',
    enSubtitle:
      "Meet German's two-part verb frame: the main verb locks into slot 2 while stressed prefixes fly to the very end.",
    neSubtitle:
      'जर्मन वाक्यको दुई-भागे फ्रेम बुझ्नुहोस्: मुख्य भर्ब दोस्रो ठाउँमा बस्छ र ab-/an-/auf-/ein- प्रिफिक्स अन्त्यमा उड्छ।',
    patternPreview:
      'einkaufen -> Ich [kaufe] heute im Supermarkt [ein]. · Wann [stehst] du [auf]?',
    sourceRef: 'A-Grammatik §1.1.2, §7.1',
    thumbScene: 'morning-street',
    searchTerms:
      "026 26 a1 trennbare verben & die satzklammer (aufstehen, einkaufen, anrufen) split verbs & the two-part german sentence bracket छुटिने भर्ब र वाक्यको फ्रेम (प्रिफिक्स अन्त्यमा उड्छ!) meet german's two-part verb frame: the main verb locks into slot 2 while stressed prefixes fly to the very end. जर्मन वाक्यको दुई-भागे फ्रेम बुझ्नुहोस्: मुख्य भर्ब दोस्रो ठाउँमा बस्छ र ab-/an-/auf-/ein- प्रिफिक्स अन्त्यमा उड्छ। einkaufen -> ich [kaufe] heute im supermarkt [ein]. · wann [stehst] du [auf]? a-grammatik §1.1.2, §7.1",
    colorKey: {
      aLabel: {
        en: 'Left bracket: verb core in Slot 2',
        ne: 'बायाँ भाग: ठाउँ २ मा मुख्य भर्ब',
      },
      bLabel: {
        en: 'Right bracket: prefix (or whole verb) at end',
        ne: 'दायाँ भाग: अन्त्यमा जाने प्रिफिक्स (वा पूरै भर्ब)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Die Satzklammer: Verb vorne, Präfix ganz am Ende',
          en: 'The two-part verb frame: core in slot 2, prefix at the end',
          ne: 'वाक्यको फ्रेम: मुख्य भर्ब दोस्रो ठाउँमा, प्रिफिक्स अन्त्यमा',
        },
        explain: {
          en: 'With split verbs like einkaufen or aufstehen, the matching verb core locks into slot 2 while its stressed prefix flies to the very end.',
          ne: 'einkaufen वा aufstehen जस्ता छुटिने भर्बमा मुख्य भाग दोस्रो ठाउँमा बस्छ र अगाडिको प्रिफिक्स वाक्यको ठ्याक्कै अन्त्यमा जान्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'kaufe',
                tone: 'a',
                arrow: { en: 'verb core (slot 2)', ne: 'मुख्य भर्ब (ठाउँ २)' },
                align: 'right',
              },
              { text: ' heute im Supermarkt ' },
              {
                text: 'ein',
                tone: 'b',
                arrow: { en: 'prefix at end', ne: 'अन्त्यमा प्रिफिक्स' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I am shopping at the supermarket today.',
              ne: 'म आज सुपरमार्केटमा सामान किन्दै छु।',
            },
          },
          {
            parts: [
              { text: 'Morgens ' },
              {
                text: 'stehe',
                tone: 'a',
                arrow: { en: 'stays in slot 2', ne: 'दोस्रो ठाउँमै बस्छ' },
                align: 'right',
              },
              { text: ' ich um sieben Uhr ' },
              {
                text: 'auf',
                tone: 'b',
                arrow: { en: 'closes the frame', ne: 'फ्रेम बन्द गर्छ' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'In the morning I get up at seven o’clock.',
              ne: 'बिहान म सात बजे उठ्छु।',
            },
          },
        ],
        scene: 'morning-street',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'How the German sentence bracket holds everything inside',
            ne: 'जर्मन वाक्यको दुई-भागे फ्रेम कसरी बन्छ',
          },
          headers: [
            { label: { en: 'Slot 1', ne: 'ठाउँ १' } },
            { label: { en: 'Verb core (Slot 2)', ne: 'मुख्य भर्ब (ठाउँ २)' }, tone: 'a' },
            { label: { en: 'Middle info', ne: 'बीचको विवरण' } },
            { label: { en: 'Prefix (End)', ne: 'प्रिफिक्स (अन्त्य)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Ich' }, { text: 'kaufe', tone: 'a' }, { text: 'heute im Supermarkt' }, { text: 'ein.', tone: 'b' }],
            [{ text: 'Lakshmi' }, { text: 'ruft', tone: 'a' }, { text: 'ihre Schwester' }, { text: 'an.', tone: 'b' }],
            [{ text: 'Der Zug' }, { text: 'fährt', tone: 'a' }, { text: 'um 8:15 Uhr' }, { text: 'ab.', tone: 'b' }],
            [{ text: 'Wir' }, { text: 'kommen', tone: 'a' }, { text: 'gern zum Essen' }, { text: 'mit.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Common split prefixes are ab-, an-, auf-, aus-, ein-, fern-, mit-, vor-, weg-, zu-, zurück-. Just like waiting for the verb at the end in Nepali, keep listening until the final prefix closes the frame!',
          ne: 'धेरै चल्ने छुटिने प्रिफिक्स ab-, an-, auf-, aus-, ein-, fern-, mit-, vor-, weg-, zu-, zurück- हुन्। नेपालीमा वाक्यको अन्त्यसम्म भर्ब सुन्न पर्खेजस्तै, जर्मनमा पनि अन्त्यको प्रिफिक्स नसुनी अर्थ पूरा हुँदैन!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Jonas ' },
              { text: 'macht', tone: 'a' },
              { text: ' vor dem Schlafen das Licht ' },
              { text: 'aus', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas turns off the light before going to sleep.',
              ne: 'जोनस सुत्नुअघि बत्ती निभाउँछ।',
            },
          },
          {
            parts: [
              { text: 'Der Deutschkurs ' },
              { text: 'fängt', tone: 'a' },
              { text: ' um neun Uhr ' },
              { text: 'an', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The German course starts at nine o’clock.',
              ne: 'जर्मन क्लास नौ बजे सुरु हुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Lena ' },
              { text: 'sieht', tone: 'a' },
              { text: ' am Wochenende gern ' },
              { text: 'fern', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lena likes watching TV on the weekend.',
              ne: 'लेनालाई विकेन्डमा टिभी हेर्न मन पर्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wann ' },
              { text: 'fängt', tone: 'a' },
              { text: ' der Film heute ' },
              { text: 'an', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'When does the movie start today?',
              ne: 'आज फिल्म कति बजे सुरु हुन्छ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Er ' },
              { text: 'fängt', tone: 'a' },
              { text: ' um acht ' },
              { text: 'an', tone: 'b' },
              { text: '. Ich ' },
              { text: 'hole', tone: 'a' },
              { text: ' dich um halb acht ' },
              { text: 'ab', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'It starts at eight. I’ll pick you up at seven-thirty.',
              ne: 'आठ बजे सुरु हुन्छ। म तिमीलाई साढे सात बजे लिन आउँछु।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Super, dann ' },
              { text: 'kaufe', tone: 'a' },
              { text: ' ich noch Snacks ' },
              { text: 'ein', tone: 'b' },
              { text: '!' },
            ],
            gloss: {
              en: 'Great, then I’ll buy some snacks!',
              ne: 'दामी, त्यसो भए म खाजा किनेर राख्छु!',
            },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Auch in Fragen bleibt das Präfix hinten',
          en: 'In questions too, the prefix stays at the very end',
          ne: 'प्रश्नमा पनि प्रिफिक्स अन्त्यमै बस्छ',
        },
        explain: {
          en: 'Whether you ask a W-question or a Yes/No question, the split prefix never moves forward — it stays locked at the end.',
          ne: 'W-प्रश्न होस् वा हो/होइन प्रश्न, छुटिने प्रिफिक्स अगाडि आउँदैन — यो सधैँ वाक्यको अन्त्यमै रहन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wann ' },
              {
                text: 'stehst',
                tone: 'a',
                arrow: { en: 'verb in slot 2', ne: 'ठाउँ २ मा भर्ब' },
                align: 'right',
              },
              { text: ' du am Sonntag ' },
              {
                text: 'auf',
                tone: 'b',
                arrow: { en: 'prefix stays last', ne: 'प्रिफिक्स अन्त्यमै' },
                align: 'left',
                pos: 'top',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'When do you get up on Sunday?',
              ne: 'तिमी आइतबार कति बजे उठ्छौ?',
            },
          },
          {
            parts: [
              {
                text: 'Rufst',
                tone: 'a',
                arrow: { en: 'starts Yes/No', ne: 'हो/होइनमा सुरुमा' },
                align: 'right',
              },
              { text: ' du mich heute Abend ' },
              {
                text: 'an',
                tone: 'b',
                arrow: { en: 'still at the end', ne: 'अझै अन्त्यमै' },
                align: 'left',
                pos: 'top',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'Will you call me tonight?',
              ne: 'तिमी मलाई आज बेलुका फोन गर्छौ?',
            },
          },
        ],
        scene: 'phone-call',
        sceneTone: 'b',
        memo: {
          en: 'Wait for the last word before guessing the verb: "anrufen" means to call, while "zurückrufen" means to call back. Say "Rufst du mich an?", not "Anrufst du mich?"',
          ne: 'अन्तिम शब्द नसुनी भर्बको अर्थ नअड्कल गर्नुहोस्: anrufen भनेको फोन गर्नु हो, zurückrufen भनेको फर्काएर फोन गर्नु हो। "Rufst du mich an?" भन्नुहोस्, "Anrufst du mich?" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Kommst', tone: 'a' },
              { text: ' du heute Abend ' },
              { text: 'mit', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Are you coming along tonight?',
              ne: 'तिमी आज बेलुका सँगै आउँछौ?',
            },
          },
          {
            parts: [
              { text: 'Wann ' },
              { text: 'kommt', tone: 'a' },
              { text: ' dein Zug in München ' },
              { text: 'an', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'When does your train arrive in Munich?',
              ne: 'तिम्रो रेल म्युनिख कति बजे आइपुग्छ?',
            },
          },
          {
            parts: [
              { text: 'Machst', tone: 'a' },
              { text: ' du bitte das Fenster ' },
              { text: 'auf', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Could you please open the window?',
              ne: 'तिमी प्लिज झ्याल खोलिदिन्छौ?',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Hallo Tobias! ' },
              { text: 'Rufst', tone: 'a' },
              { text: ' du heute Abend Frau Weber ' },
              { text: 'an', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Hi Tobias! Are you calling Ms. Weber tonight?',
              ne: 'हाई तोबियास! आज बेलुका श्रीमती वेबरलाई फोन गर्दै छौ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, ich ' },
              { text: 'rufe', tone: 'a' },
              { text: ' sie nach dem Essen ' },
              { text: 'an', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Yes, I’ll call her after dinner.',
              ne: 'अँ, म खाना खाएपछि उहाँलाई फोन गर्छु।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Gut, und ' },
              { text: 'bringst', tone: 'a' },
              { text: ' du morgen die Notizen ' },
              { text: 'mit', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Good, and will you bring the notes tomorrow?',
              ne: 'राम्रो, अनि भोलि नोटहरू पनि सँगै ल्याउँछौ नि?',
            },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Mit einem zweiten Verb wieder zusammen',
          en: 'Snapping back together when a modal takes slot 2',
          ne: 'अर्को भर्ब हुँदा फेरि एउटै शब्द बन्छ',
        },
        explain: {
          en: 'Whenever a helper verb like muss, kann, or will takes slot 2, the split verb moves to the end and glues back into one word.',
          ne: 'जब muss, kann वा will जस्तो अर्को भर्ब दोस्रो ठाउँमा बस्छ, छुटिने भर्ब अन्त्यमा गएर फेरि एउटै शब्द बन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'muss',
                tone: 'a',
                arrow: { en: 'modal in slot 2', ne: 'ठाउँ २ मा modal' },
                align: 'right',
              },
              { text: ' morgen früh ' },
              {
                text: 'aufstehen',
                tone: 'b',
                arrow: { en: 'glued back together', ne: 'फेरि एउटै शब्द' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I have to get up early tomorrow.',
              ne: 'म भोलि बिहान छिट्टै उठ्नुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              {
                text: 'können',
                tone: 'a',
                arrow: { en: 'takes slot 2', ne: 'ठाउँ २ मा बस्छ' },
                align: 'right',
              },
              { text: ' später zusammen ' },
              {
                text: 'einkaufen',
                tone: 'b',
                arrow: { en: 'one word at end', ne: 'अन्त्यमा एउटै शब्द' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We can go shopping together later.',
              ne: 'हामी पछि सँगै किनमेल गर्न सक्छौँ।',
            },
          },
        ],
        scene: 'grocery-checkout',
        sceneTone: 'a',
        build: {
          caption: {
            en: '1 verb = split · 2 verbs = glued together at the end',
            ne: '१ भर्ब = छुटिन्छ · २ भर्ब = अन्त्यमा जोडिन्छ',
          },
          headers: [
            { label: { en: 'Sentence type', ne: 'वाक्यको प्रकार' } },
            { label: { en: 'Subject + Slot 2', ne: 'सब्जेक्ट + ठाउँ २' }, tone: 'a' },
            { label: { en: 'Middle', ne: 'बीचमा' } },
            { label: { en: 'End', ne: 'अन्त्यमा' }, tone: 'b' },
          ],
          rows: [
            [{ text: '1 verb (splits)' }, { text: 'Ich kaufe', tone: 'a' }, { text: 'Obst' }, { text: 'ein.', tone: 'b' }],
            [{ text: '2 verbs (whole)' }, { text: 'Ich muss', tone: 'a' }, { text: 'Obst' }, { text: 'einkaufen.', tone: 'b' }],
            [{ text: '1 verb (splits)' }, { text: 'Er ruft', tone: 'a' }, { text: 'dich' }, { text: 'an.', tone: 'b' }],
            [{ text: '2 verbs (whole)' }, { text: 'Er will', tone: 'a' }, { text: 'dich' }, { text: 'anrufen.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'One verb in the sentence -> split it! Two verbs in the sentence -> keep the split verb whole at the end: say "Ich will heute fernsehen", not "Ich will heute sehen fern."',
          ne: 'वाक्यमा एउटा मात्र भर्ब छ भने प्रिफिक्स छुटाउनुहोस्, दुइटा भर्ब छन् भने अन्त्यमा एउटै राख्नुहोस्: "Ich will heute fernsehen" भन्नुहोस्, "Ich will heute sehen fern" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Hannah ' },
              { text: 'möchte', tone: 'a' },
              { text: ' ihre Freundin ' },
              { text: 'einladen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Hannah would like to invite her friend.',
              ne: 'हाना आफ्नो साथीलाई निम्ता गर्न चाहन्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Kannst', tone: 'a' },
              { text: ' du mich um fünf ' },
              { text: 'abholen', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Can you pick me up at five?',
              ne: 'तिमी मलाई पाँच बजे लिन आउन सक्छौ?',
            },
          },
          {
            parts: [
              { text: 'Lukas ' },
              { text: 'will', tone: 'a' },
              { text: ' heute noch sein Zimmer ' },
              { text: 'aufräumen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lukas still wants to tidy up his room today.',
              ne: 'लुकास आजै आफ्नो कोठा मिलाउन चाहन्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Kannst', tone: 'a' },
              { text: ' du heute Abend ' },
              { text: 'mitkommen', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Can you come along tonight?',
              ne: 'तिमी आज बेलुका सँगै आउन सक्छौ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Leider nicht, ich ' },
              { text: 'muss', tone: 'a' },
              { text: ' meine Wohnung ' },
              { text: 'aufräumen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Sadly not, I have to tidy up my apartment.',
              ne: 'अहँ मिल्दैन, मैले आफ्नो अपार्टमेन्ट मिलाउनुपर्छ।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Kein Problem, ich ' },
              { text: 'rufe', tone: 'a' },
              { text: ' dich morgen ' },
              { text: 'an', tone: 'b' },
              { text: '!' },
            ],
            gloss: {
              en: 'No problem, I’ll call you tomorrow!',
              ne: 'केही छैन, म तिमीलाई भोलि फोन गर्छु!',
            },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Lock the main verb core in slot 2 and send the stressed prefix to the very end (Ich kaufe heute ein).',
        'Keep the prefix at the end in questions too, and listen until the last word (Wann stehst du auf?).',
        'Snap the split verb back into one whole word at the end after a modal verb (Ich muss früh aufstehen).',
      ],
      ne: [
        'मुख्य भर्ब दोस्रो ठाउँमा र जोडिएको प्रिफिक्स वाक्यको ठ्याक्कै अन्त्यमा राख्नुहोस् (Ich kaufe heute ein)।',
        'प्रश्नमा पनि प्रिफिक्स अन्त्यमै रहन्छ, त्यसैले अन्तिम शब्दसम्म ध्यान दिएर सुन्नुहोस् (Wann stehst du auf?)।',
        'अगाडि Modal भर्ब आयो भने छुटिने भर्ब अन्त्यमा फेरि एउटै शब्द बन्छ (Ich muss früh aufstehen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Close the sentence bracket', ne: 'वाक्यको फ्रेम पूरा गर्नुहोस्' },
        instruction: {
          en: 'Tap the right stressed prefix to finish each German sentence.',
          ne: 'हरेक जर्मन वाक्य पूरा गर्ने सही प्रिफिक्स छान्नुहोस्।',
        },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich kaufe heute im Supermarkt',
          options: ['ein', 'auf'],
          circled: 'ein',
          after: '.',
        },
        slashItems: [
          { id: '026-s1', before: 'Der Zug nach Berlin fährt um acht Uhr', options: ['ab', 'fern', 'zu'], correct: 'ab', after: '.' },
          { id: '026-s2', before: 'Lakshmi ruft ihre Mutter in Kathmandu', options: ['an', 'mit', 'fern'], correct: 'an', after: '.' },
          { id: '026-s3', before: 'Der Film fängt um zwanzig Uhr', options: ['an', 'aus', 'weg'], correct: 'an', after: '.' },
          { id: '026-s4', before: 'Vor dem Schlafen macht Jonas das Licht', options: ['aus', 'mit', 'zu'], correct: 'aus', after: '.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Split the verb in statements & questions', ne: 'वाक्य र प्रश्नमा भर्ब छुटाउनुहोस्' },
        instruction: {
          en: 'Build the sentence with the verb core in front and the prefix at the very end.',
          ne: 'मुख्य भर्ब अगाडि र प्रिफिक्स अन्त्यमा राखेर वाक्य बनाउनुहोस्।',
        },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich',
          cue: 'um 7 Uhr / aufstehen',
          answer: 'stehe um 7 Uhr auf',
          after: '.',
        },
        transformItems: [
          {
            id: '026-t1',
            before: 'Wann',
            cue: 'du / aufstehen',
            accepted: ['stehst du auf', 'stehst du auf?'],
            displayAnswer: 'stehst du auf',
            after: '?',
          },
          {
            id: '026-t2',
            before: 'Wir',
            cue: 'am Samstag / einkaufen',
            accepted: ['kaufen am Samstag ein', 'kaufen am Samstag ein.'],
            displayAnswer: 'kaufen am Samstag ein',
            after: '.',
          },
          {
            id: '026-t3',
            before: 'Er',
            cue: 'mich heute / anrufen',
            accepted: ['ruft mich heute an', 'ruft mich heute an.'],
            displayAnswer: 'ruft mich heute an',
            after: '.',
          },
          {
            id: '026-t4',
            cue: 'du / heute Abend / mitkommen',
            accepted: ['Kommst du heute Abend mit', 'Kommst du heute Abend mit?'],
            displayAnswer: 'Kommst du heute Abend mit',
            after: '?',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Snap it back together after a modal', ne: 'Modal पछि फेरि एउटै बनाउनुहोस्' },
        instruction: {
          en: 'Put the modal in slot 2 and keep the split verb whole at the end.',
          ne: 'Modal दोस्रो ठाउँमा र छुटिने भर्ब अन्त्यमा एउटै शब्द बनाएर लेख्नुहोस्।',
        },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich',
          cue: 'muss / früh / aufstehen',
          answer: 'muss früh aufstehen',
          after: '.',
        },
        transformItems: [
          {
            id: '026-t5',
            before: 'Wir',
            cue: 'wollen / heute / einkaufen',
            accepted: ['wollen heute einkaufen'],
            displayAnswer: 'wollen heute einkaufen',
            after: '.',
          },
          {
            id: '026-t6',
            before: 'Lakshmi',
            cue: 'kann / dich / abholen',
            accepted: ['kann dich abholen'],
            displayAnswer: 'kann dich abholen',
            after: '.',
          },
          {
            id: '026-t7',
            before: 'Jonas',
            cue: 'möchte / Freunde / einladen',
            accepted: ['möchte Freunde einladen', 'moechte Freunde einladen'],
            displayAnswer: 'möchte Freunde einladen',
            after: '.',
          },
          {
            id: '026-t8',
            before: 'Du',
            cue: 'musst / heute / aufräumen',
            accepted: ['musst heute aufräumen', 'musst heute aufraeumen'],
            displayAnswer: 'musst heute aufräumen',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '026-own',
      cue: {
        en: 'Write one short German sentence about your day with a split verb (aufstehen, einkaufen, anrufen, or mitkommen).',
        ne: 'आफ्नो दिनचर्याबारे छुटिने भर्ब (aufstehen, einkaufen, anrufen वा mitkommen) राखेर एउटा छोटो जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich stehe morgens um sieben Uhr auf.',
      placeholder: {
        en: 'e.g. Ich stehe um sieben Uhr auf.',
        ne: 'जस्तै: Ich stehe um sieben Uhr auf.',
      },
      checkRule: {
        groups: [
          ['\\b(?:ich|wir|du|er|sie|es|ihr|man|der|die|das|mein|meine|dein|deine|sein|seine|ihre|unser|unsere|wann|am|um|heute|morgen|morgens|abends|lakshmi|jonas|lena|tobias|hannah)\\b'],
          [
            '(?:^|\\s)(?:stehe|stehst|steht|stehen|kaufe|kaufst|kauft|kaufen|rufe|rufst|ruft|rufen|komme|kommst|kommt|kommen|mache|machst|macht|machen|hole|holst|holt|holen|fange|f(?:[aä]|ae)ngst|f(?:[aä]|ae)ngt|fangen|sehe|siehst|sieht|sehen|fahre|f(?:[aä]|ae)hrst|f(?:[aä]|ae)hrt|fahren|r(?:[aä]|ae)ume|r(?:[aä]|ae)umst|r(?:[aä]|ae)umt|r(?:[aä]|ae)umen|lade|l(?:[aä]|ae)dst|l(?:[aä]|ae)dt|laden|bringe|bringst|bringt|bringen|nehme|nimmst|nimmt|nehmen|steige|steigst|steigt|steigen|wache|wachst|wacht|wachen|schlafe|schl(?:[aä]|ae)fst|schl(?:[aä]|ae)ft|schlafen|stelle|stellst|stellt|stellen|schreibe|schreibst|schreibt|schreiben)(?:[.,!?;:\\s]|$).*?(?:^|\\s)(?:auf|ein|an|mit|aus|zu|ab|fern|weg|vor|um|zur(?:[uü]|ue)ck)(?:[.,!?;:]|\\s+(?:und|aber|oder|denn)\\b|\\s*$)',
            '(?:^|\\s)(?:kann|kannst|k(?:[oö]|oe)nnen|k(?:[oö]|oe)nnt|muss|musst|m(?:[uü]|ue)ssen|m(?:[uü]|ue)sst|will|willst|wollen|wollt|darf|darfst|d(?:[uü]|ue)rfen|d(?:[uü]|ue)rft|soll|sollst|sollen|sollt|m(?:[oö]|oe)chte(?:st|n|t)?|gehe|gehst|geht|gehen)(?:[.,!?;:\\s]|$).*?(?:^|\\s)(?:aufstehen|einkaufen|anrufen|mitkommen|aufmachen|zumachen|abholen|anfangen|fernsehen|abfahren|aufr(?:[aä]|ae)umen|einladen|mitbringen|mitnehmen|einsteigen|aussteigen|umsteigen|aufwachen|einschlafen|abstellen|abschlie(?:ß|ss)en|zur(?:[uü]|ue)ckkommen|zur(?:[uü]|ue)ckrufen|aufschreiben)(?:[.,!?;:]|\\s+(?:und|aber|oder|denn)\\b|\\s*$)',
          ],
        ],
        minWords: 4,
        hint: {
          en: 'Use a split verb like "Ich stehe ... auf" or "Ich kaufe ... ein" (or with a modal like "Ich muss ... aufstehen").',
          ne: '"Ich stehe ... auf" वा "Ich kaufe ... ein" जस्तो छुटिने भर्ब प्रयोग गर्नुहोस् (वा "Ich muss ... aufstehen")।',
        },
        success: {
          en: 'Clean German bracket! Say it aloud once to feel the pause before the end prefix.',
          ne: 'एकदम सफा जर्मन फ्रेम! अन्त्यको प्रिफिक्सको लय महसुस गर्न एकचोटि मुखले भन्नुहोस्।',
        },
      },
    },
  },

  // ============================================================================
  // CHAPTER 027 — Untrennbare Verben (A1)
  // ============================================================================
  {
    id: '027',
    number: 27,
    sectionId: 3,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Untrennbare Verben (be-, ver-, er-, ent-, ge-, zer-)',
    enTitle: 'Glued verbs: prefixes that NEVER split off',
    neTitle: 'नछुटिने भर्ब (be-, ver-, er-, ent-, ge-, zer-)',
    enSubtitle: 'Recognize the 8 unstressed prefixes that stay permanently glued to the verb.',
    neSubtitle: 'be-, emp-, ent-, er-, ge-, miss-, ver-, zer- कहिल्यै नछुटी भर्बमै टाँसिएर बस्छन्।',
    patternPreview: 'besuchen -> Ich besuche meine Tante. · verstehen -> Verstehst du das?',
    sourceRef: 'A-Grammatik §1.1.2',
    thumbScene: 'reunion-smile',
    searchTerms:
      '027 27 a1 untrennbare verben (be-, ver-, er-, ent-, ge-, zer-) glued verbs: prefixes that never split off नछुटिने भर्ब (be-, ver-, er-, ent-, ge-, zer-) recognize the 8 unstressed prefixes that stay permanently glued to the verb. be-, emp-, ent-, er-, ge-, miss-, ver-, zer- कहिल्यै नछुटी भर्बमै टाँसिएर बस्छन्। besuchen -> ich besuche meine tante. · verstehen -> verstehst du das? a-grammatik §1.1.2',
    colorKey: {
      aLabel: {
        en: 'Glued prefix (never splits)',
        ne: 'टाँसिएको प्रिफिक्स (छुटिँदैन)',
      },
      bLabel: {
        en: 'Contrast with split verbs',
        ne: 'छुटिने भर्बसँगको फरक',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Die 8 festen Präfixe: be-, emp-, ent-, er-, ge-, miss-, ver-, zer-',
          en: 'The unbreakable 8 prefixes that always stay glued',
          ne: 'कहिल्यै नछुटिने ८ वटा प्रिफिक्स',
        },
        explain: {
          en: 'Eight short German prefixes — be-, emp-, ent-, er-, ge-, miss-, ver-, and zer- — stay permanently glued to the front of the verb.',
          ne: 'be-, emp-, ent-, er-, ge-, miss-, ver- र zer- — यी ८ वटा प्रिफिक्स कहिल्यै छुट्टिँदैनन्, सधैँ भर्बमै टाँसिएर बस्छन्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'besuche',
                tone: 'a',
                arrow: { en: 'be- stays glued', ne: 'be- टाँसिएकै रहन्छ' },
                align: 'right',
              },
              { text: ' am Samstag meine Tante in Köln.' },
            ],
            gloss: {
              en: 'I am visiting my aunt in Cologne on Saturday.',
              ne: 'म शनिबार कोलोनमा मेरी काकीलाई भेट्न जाँदै छु।',
            },
          },
          {
            parts: [
              {
                text: 'Verstehst',
                tone: 'a',
                arrow: { en: 'ver- never splits', ne: 'ver- कहिल्यै छुटिँदैन' },
                align: 'right',
              },
              { text: ' du die Frage auf Deutsch?' },
            ],
            gloss: {
              en: 'Do you understand the question in German?',
              ne: 'के तिमी जर्मनमा यो प्रश्न बुझ्छौ?',
            },
          },
        ],
        scene: 'reunion-smile',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Meet the everyday glued-prefix verbs',
            ne: 'दैनिक बोलचालमा चल्ने नछुटिने भर्बहरू',
          },
          headers: [
            { label: { en: 'Prefix', ne: 'प्रिफिक्स' }, tone: 'a' },
            { label: { en: 'Common verbs', ne: 'चल्ने भर्ब' }, tone: 'a' },
            { label: { en: 'In a sentence', ne: 'वाक्यमा प्रयोग' } },
          ],
          rows: [
            [{ text: 'be-', tone: 'a' }, { text: 'besuchen · bezahlen · bestellen', tone: 'a' }, { text: 'Ich bezahle den Kaffee.' }],
            [{ text: 'ver-', tone: 'a' }, { text: 'verstehen · verkaufen · vergessen', tone: 'a' }, { text: 'Er versteht alles gut.' }],
            [{ text: 'er-', tone: 'a' }, { text: 'erzählen · erklären', tone: 'a' }, { text: 'Sie erklärt die Regel.' }],
            [{ text: 'ge- / emp- / ent-', tone: 'a' }, { text: 'gehören · empfehlen · entscheiden', tone: 'a' }, { text: 'Ich empfehle diesen Tee.' }],
          ],
        },
        memo: {
          en: 'Memorize the unbreakable 8 as a rhythm: be-, emp-, ent-, er-, ge-, miss-, ver-, zer-. Whenever a verb begins with one of these, it stays one solid piece.',
          ne: 'यी ८ वटा प्रिफिक्स एउटै लयमा याद राख्नुहोस्: be-, emp-, ent-, er-, ge-, miss-, ver-, zer-। यिनबाट सुरु हुने भर्ब कहिल्यै टुक्रिँदैनन्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Frau Weber ' },
              { text: 'erklärt', tone: 'a' },
              { text: ' die Grammatik sehr klar.' },
            ],
            gloss: {
              en: 'Ms. Weber explains the grammar very clearly.',
              ne: 'श्रीमती वेबरले ग्रामर एकदम स्पष्ट बुझाउनुहुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Das Handy ' },
              { text: 'gehört', tone: 'a' },
              { text: ' meinem Bruder.' },
            ],
            gloss: {
              en: 'The phone belongs to my brother.',
              ne: 'यो फोन मेरो भाइको हो।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              { text: 'bestellen', tone: 'a' },
              { text: ' zwei Tassen Tee.' },
            ],
            gloss: {
              en: 'We are ordering two cups of tea.',
              ne: 'हामी दुई कप चिया अर्डर गर्दै छौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Hallo Lakshmi! Wen ' },
              { text: 'besuchst', tone: 'a' },
              { text: ' du am Wochenende?' },
            ],
            gloss: {
              en: 'Hi Lakshmi! Who are you visiting on the weekend?',
              ne: 'हाई लक्ष्मी! विकेन्डमा कसलाई भेट्न जाँदै छौ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich ' },
              { text: 'besuche', tone: 'a' },
              { text: ' meine Freundin Lena in Hamburg.' },
            ],
            gloss: {
              en: 'I am visiting my friend Lena in Hamburg.',
              ne: 'म ह्याम्बर्गमा मेरी साथी लेनालाई भेट्न जाँदै छु।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Schön! Ich ' },
              { text: 'empfehle', tone: 'a' },
              { text: ' euch das kleine Café am Hafen.' },
            ],
            gloss: {
              en: 'Nice! I recommend the little café by the harbor to you two.',
              ne: 'रमाइलो! म तिमीहरूलाई बन्दरगाह छेउको सानो क्याफे सिफारिस गर्छु।',
            },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Hör-Trick: leise = fest, laut = trennbar',
          en: 'The sound clue: quiet prefix = glued, loud prefix = split',
          ne: 'सुनेरै चिन्ने ट्रिक: सुस्त = नछुटिने, चर्को = छुटिने',
        },
        explain: {
          en: 'Listen for the voice beat: glued prefixes sound soft and unstressed (ver-KAU-fen), while split prefixes sound loud (EIN-kaufen).',
          ne: 'उच्चारणको जोड सुन्नुहोस्: नछुटिने प्रिफिक्स सुस्त हुन्छ (ver-KAU-fen), तर छुटिने प्रिफिक्समा चर्को जोड पर्छ (EIN-kaufen)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'verkaufe',
                tone: 'a',
                arrow: { en: 'ver-KAU-fen (glued)', ne: 'ver-KAU-fen (नछुटिने)' },
                align: 'right',
              },
              { text: ' mein altes Fahrrad.' },
            ],
            gloss: {
              en: 'I am selling my old bicycle.',
              ne: 'म मेरो पुरानो साइकल बेच्दै छु।',
            },
          },
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'kaufe',
                tone: 'b',
                arrow: { en: 'EIN-kaufen (splits)', ne: 'EIN-kaufen (छुटिने)' },
                align: 'right',
              },
              { text: ' heute frisches Gemüse ' },
              {
                text: 'ein',
                tone: 'b',
                arrow: { en: 'loud prefix at end', ne: 'चर्को प्रिफिक्स अन्त्यमा' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I am buying fresh vegetables today.',
              ne: 'म आज ताजा तरकारी किन्दै छु।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Hear the stress beat to tell glued from split',
            ne: 'आवाजको जोड सुनेरै नछुटिने र छुटिने चिन्नुहोस्',
          },
          headers: [
            { label: { en: 'Voice beat', ne: 'उच्चारणको जोड' } },
            { label: { en: 'Type', ne: 'प्रकार' } },
            { label: { en: 'In a sentence', ne: 'वाक्यमा रूप' } },
          ],
          rows: [
            [{ text: 'be-ZAH-len', tone: 'a' }, { text: 'Quiet front -> glued', tone: 'a' }, { text: 'Ich bezahle die Rechnung.', tone: 'a' }],
            [{ text: 'ver-STE-hen', tone: 'a' }, { text: 'Quiet front -> glued', tone: 'a' }, { text: 'Ich verstehe den Text.', tone: 'a' }],
            [{ text: 'EIN-kaufen', tone: 'b' }, { text: 'Loud front -> splits', tone: 'b' }, { text: 'Ich kaufe heute ein.', tone: 'b' }],
            [{ text: 'AUF-stehen', tone: 'b' }, { text: 'Loud front -> splits', tone: 'b' }, { text: 'Ich stehe um sieben auf.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Listen for the voice beat! Loud front syllable (EIN-kaufen) = splits apart; quiet front syllable (be-ZAH-len, ver-KAU-fen) = stays glued forever.',
          ne: 'आवाजको ताल सुन्नुहोस्! अगाडिको भाग चर्को सुनिन्छ भने (EIN-kaufen) छुटिन्छ, र अगाडिको भाग सुस्त सुनिन्छ भने (be-ZAH-len, ver-KAU-fen) सधैँ टाँसिएर बस्छ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lukas ' },
              { text: 'beginnt', tone: 'a' },
              { text: ' morgen seinen neuen Job.' },
            ],
            gloss: {
              en: 'Lukas starts his new job tomorrow.',
              ne: 'लुकास भोलि आफ्नो नयाँ जागिर सुरु गर्छ।',
            },
          },
          {
            parts: [
              { text: 'Der Film ' },
              { text: 'fängt', tone: 'b' },
              { text: ' um halb neun ' },
              { text: 'an', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The movie starts at eight-thirty.',
              ne: 'फिल्म साढे आठ बजे सुरु हुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Hannah ' },
              { text: 'erzählt', tone: 'a' },
              { text: ' eine lustige Geschichte.' },
            ],
            gloss: {
              en: 'Hannah tells a funny story.',
              ne: 'हाना एउटा रमाइलो कथा सुनाउँछिन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Verstehst', tone: 'a' },
              { text: ' du das neue Wort schon?' },
            ],
            gloss: {
              en: 'Do you already understand the new word?',
              ne: 'के तिमीले यो नयाँ शब्द बुझिसक्यौ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, Frau Weber ' },
              { text: 'erklärt', tone: 'a' },
              { text: ' es gut. Danach ' },
              { text: 'schreibe', tone: 'b' },
              { text: ' ich es ' },
              { text: 'auf', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Yes, Ms. Weber explains it well. Afterwards I write it down.',
              ne: 'अँ, श्रीमती वेबरले राम्ररी बुझाउनुहुन्छ। अनि म त्यसलाई टिपेर राख्छु।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Gute Idee! So ' },
              { text: 'vergessen', tone: 'a' },
              { text: ' wir nichts.' },
            ],
            gloss: {
              en: 'Good idea! That way we don’t forget anything.',
              ne: 'राम्रो आइडिया! यसो गर्दा हामी केही बिर्सिँदैनौँ।',
            },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Im Satz immer ganz an Position 2',
          en: 'Never break a glued verb — keep it whole in slot 2',
          ne: 'नछुटिने भर्ब नतोड्नुहोस् — दोस्रो ठाउँमा पूरै राख्नुहोस्',
        },
        explain: {
          en: 'Treat glued verbs just like simple verbs: keep the whole word in slot 2 in statements, and in slot 1 for Yes/No questions.',
          ne: 'नछुटिने भर्ब सामान्य भर्बजस्तै चल्छन्: सामान्य वाक्यमा पूरै शब्द दोस्रो ठाउँमा र हो/होइन प्रश्नमा पहिलो ठाउँमा राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'bezahle',
                tone: 'a',
                arrow: { en: 'whole in slot 2', ne: 'ठाउँ २ मा पूरै' },
                align: 'right',
              },
              { text: ' heute die Rechnung im Café.' },
            ],
            gloss: {
              en: 'I am paying the bill at the café today.',
              ne: 'आज क्याफेको बिल म तिर्छु।',
            },
          },
          {
            parts: [
              {
                text: 'Bekommst',
                tone: 'a',
                arrow: { en: 'whole in slot 1', ne: 'ठाउँ १ मा पूरै' },
                align: 'right',
              },
              { text: ' du oft Nachrichten aus Nepal?' },
            ],
            gloss: {
              en: 'Do you often receive messages from Nepal?',
              ne: 'तिमी नेपालबाट प्रायः म्यासेज पाउँछौ?',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'a',
        memo: {
          en: 'Never rip off be-, ver-, or er-! Say "Ich bezahle die Rechnung", not "Ich zahle die Rechnung be." And say "Er vergisst den Schlüssel", not "Er gisst den Schlüssel ver."',
          ne: 'be-, ver-, er- कहिल्यै नटुक्र्याउनुहोस्! "Ich bezahle die Rechnung" भन्नुहोस्, "Ich zahle die Rechnung be" नभन्नुहोस्। त्यस्तै "Er vergisst den Schlüssel" भन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Heute ' },
              { text: 'entscheidet', tone: 'a' },
              { text: ' das Team über den Termin.' },
            ],
            gloss: {
              en: 'Today the team decides on the date.',
              ne: 'आज टिमले मितिको निर्णय गर्छ।',
            },
          },
          {
            parts: [
              { text: 'Das Wetter ' },
              { text: 'gefällt', tone: 'a' },
              { text: ' uns heute sehr.' },
            ],
            gloss: {
              en: 'We really like the weather today.',
              ne: 'आजको मौसम हामीलाई एकदम मन पर्‍यो।',
            },
          },
          {
            parts: [
              { text: 'Mein Bruder ' },
              { text: 'vergisst', tone: 'a' },
              { text: ' manchmal seinen Regenschirm.' },
            ],
            gloss: {
              en: 'My brother sometimes forgets his umbrella.',
              ne: 'मेरो भाइ कहिलेकाहीँ आफ्नो छाता बिर्सन्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Entschuldigung, ich ' },
              { text: 'bezahle', tone: 'a' },
              { text: ' heute für uns beide. ' },
              { text: 'Bekommen', tone: 'a' },
              { text: ' wir bitte einen Beleg?' },
            ],
            gloss: {
              en: 'Excuse me, I’m paying for both of us today. Could we please get a receipt?',
              ne: 'सुन्नुहोस् न, आज हामी दुवैको बिल म तिर्छु। हामीलाई एउटा रसिद दिनुहुन्छ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Natürlich, sehr gern! Hier ist Ihr Beleg.' },
            ],
            gloss: {
              en: 'Of course, gladly! Here is your receipt.',
              ne: 'हुन्छ नि! ल, यो लिनुहोस् रसिद।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Vielen Dank! Wir ' },
              { text: 'empfehlen', tone: 'a' },
              { text: ' das Café gern unseren Freunden!' },
            ],
            gloss: {
              en: 'Thank you very much! We’ll gladly recommend this café to our friends!',
              ne: 'धेरै धन्यवाद! हामी यो क्याफे हाम्रा साथीहरूलाई पनि सिफारिस गर्छौँ!',
            },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Eight prefixes never split off: be-, emp-, ent-, er-, ge-, miss-, ver-, and zer- (Ich besuche meine Tante).',
        'Hear the stress clue: glued prefixes sound quiet while split prefixes sound loud (ver-STE-hen vs. AUF-ste-hen).',
        'Keep every glued verb whole in slot 2 or slot 1 for questions (Verstehst du das?).',
      ],
      ne: [
        'be-, emp-, ent-, er-, ge-, miss-, ver- र zer- कहिल्यै भर्बबाट छुट्टिँदैनन् (Ich besuche meine Tante)।',
        'सुस्त सुरु हुने प्रिफिक्स टाँसिरहन्छन् र चर्को सुरु हुने प्रिफिक्स अन्त्यमा जान्छन् (ver-STE-hen vs. AUF-ste-hen)।',
        'नछुटिने भर्बलाई कहिल्यै नतोडी पूरै दोस्रो ठाउँ वा प्रश्नको सुरुमा राख्नुहोस् (Verstehst du das?)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Keep the glued verb whole', ne: 'नछुटिने भर्ब पूरै राख्नुहोस्' },
        instruction: {
          en: 'Tap the natural German form — never break a glued prefix off!',
          ne: 'सही जर्मन रूप छान्नुहोस् — नछुटिने प्रिफिक्स कहिल्यै नतोड्नुहोस्!',
        },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich',
          options: ['besuche meine Tante', 'suche meine Tante be'],
          circled: 'besuche meine Tante',
          after: '.',
        },
        slashItems: [
          {
            id: '027-s1',
            before: 'Jonas',
            options: ['bezahlt den Kaffee', 'zahlt den Kaffee be'],
            correct: 'bezahlt den Kaffee',
            after: '.',
          },
          {
            id: '027-s2',
            before: '',
            options: ['Verstehst du das', 'Stehst du das ver'],
            correct: 'Verstehst du das',
            after: '?',
          },
          {
            id: '027-s3',
            before: 'Lena',
            options: ['erzählt eine Geschichte', 'zählt eine Geschichte er'],
            correct: 'erzählt eine Geschichte',
            after: '.',
          },
          {
            id: '027-s4',
            before: 'Der Schlüssel',
            options: ['gehört mir', 'hört mir ge'],
            correct: 'gehört mir',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Split or glued? Spot the difference', ne: 'छुटिने कि नछुटिने? फरक चिन्नुहोस्' },
        instruction: {
          en: 'Choose the right pattern for each split or glued verb.',
          ne: 'छुटिने वा नछुटिने भर्बअनुसार सही रूप छान्नुहोस्।',
        },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich',
          options: ['kaufe Obst ein', 'einkaufe Obst'],
          circled: 'kaufe Obst ein',
          after: '.',
        },
        slashItems: [
          {
            id: '027-s5',
            before: 'Lakshmi',
            options: ['verkauft ihr Fahrrad', 'kauft ihr Fahrrad ver'],
            correct: 'verkauft ihr Fahrrad',
            after: '.',
          },
          {
            id: '027-s6',
            before: 'Der Kurs',
            options: ['beginnt um neun', 'ginnt um neun be'],
            correct: 'beginnt um neun',
            after: '.',
          },
          {
            id: '027-s7',
            before: 'Der Kurs',
            options: ['fängt um neun an', 'anfängt um neun'],
            correct: 'fängt um neun an',
            after: '.',
          },
          {
            id: '027-s8',
            before: 'Wir',
            options: ['bestellen zwei Tassen Tee', 'stellen zwei Tassen Tee be'],
            correct: 'bestellen zwei Tassen Tee',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build sentences with glued verbs', ne: 'नछुटिने भर्बबाट वाक्य बनाउनुहोस्' },
        instruction: {
          en: 'Conjugate the glued verb and keep it whole in slot 2.',
          ne: 'नछुटिने भर्बको रूप मिलाएर दोस्रो ठाउँमा पूरै लेख्नुहोस्।',
        },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich',
          cue: 'bezahlen / die Rechnung',
          answer: 'bezahle die Rechnung',
          after: '.',
        },
        transformItems: [
          {
            id: '027-t1',
            before: 'Du',
            cue: 'verstehen / alles',
            accepted: ['verstehst alles'],
            displayAnswer: 'verstehst alles',
            after: '.',
          },
          {
            id: '027-t2',
            before: 'Frau Weber',
            cue: 'erklären / die Aufgabe',
            accepted: ['erklärt die Aufgabe', 'erklaert die Aufgabe'],
            displayAnswer: 'erklärt die Aufgabe',
            after: '.',
          },
          {
            id: '027-t3',
            before: 'Wir',
            cue: 'besuchen / Jonas',
            accepted: ['besuchen Jonas'],
            displayAnswer: 'besuchen Jonas',
            after: '.',
          },
          {
            id: '027-t4',
            before: 'Er',
            cue: 'bekommen / eine E-Mail',
            accepted: ['bekommt eine E-Mail', 'bekommt eine Email'],
            displayAnswer: 'bekommt eine E-Mail',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '027-own',
      cue: {
        en: 'Write one short German sentence using a glued verb (besuchen, verstehen, bezahlen, bestellen, erklären, or bekommen).',
        ne: 'नछुटिने भर्ब (besuchen, verstehen, bezahlen, bestellen, erklären वा bekommen) प्रयोग गरेर एउटा छोटो जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich besuche am Sonntag meine Freundin Lena.',
      placeholder: {
        en: 'e.g. Ich besuche am Sonntag meine Freundin.',
        ne: 'जस्तै: Ich besuche am Sonntag meine Freundin.',
      },
      checkRule: {
        groups: [
          ['\\b(?:ich|wir|du|er|sie|es|ihr|man|mein|meine|der|die|das|frau|herr|heute|morgen|am|lakshmi|jonas|lena|tobias|hannah)\\b'],
          [
            '(?:^|\\s)(?:besuch|bezahl|bestell|bekomm|beginn|beschreib|benutz|beantwort|bedank|beeil|versteh|verkauf|vergess|vergiss|verlier|versuch|verdien|vereinbar|vermiss|versprech|versprich|verbring|erz(?:[aä]|ae)hl|erkl(?:[aä]|ae)r|erleb|erreich|erhol|erinner|erwart|entscheid|entschuldig|entdeck|entspann|empfehl|empfiehl|empfang|empf(?:[aä]|ae)ng|geh(?:[oö]|oe)r|gefall|gef(?:[aä]|ae)ll|gewinn|missversteh|zerst(?:[oö]|oe)r|zerbrech|zerbrich)(?:e|st|est|t|en|et|te|ten)?(?:[.,!?;:\\s]|$)',
          ],
        ],
        minWords: 4,
        hint: {
          en: 'Include one glued verb starting with be-, ver-, er-, ent-, emp-, ge-, miss-, or zer- (like besuche, verstehe, bezahle).',
          ne: 'be-, ver-, er-, ent-, emp-, ge-, miss- वा zer- बाट सुरु हुने एउटा भर्ब राख्नुहोस् (जस्तै: besuche, verstehe, bezahle)।',
        },
        success: {
          en: 'Spot on! You kept the glued prefix right where it belongs.',
          ne: 'एकदम सही! नछुटिने प्रिफिक्स ठ्याक्कै आफ्नै ठाउँमा बस्यो।',
        },
      },
    },
  },

  // ============================================================================
  // CHAPTER 028 — Modalverben I: können, müssen, dürfen (A1)
  // ============================================================================
  {
    id: '028',
    number: 28,
    sectionId: 3,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Modalverben I: können, müssen, dürfen',
    enTitle: 'Modals part 1: can, must, and may / must not',
    neTitle: 'Modalverben १: können (सक्नु), müssen (पर्नु), dürfen (पाउनु)',
    enSubtitle:
      'Put können, müssen, or dürfen in slot 2 with the second verb untouched at the end — and separate nicht müssen from nicht dürfen!',
    neSubtitle:
      'können, müssen, dürfen दोस्रो ठाउँमा र अर्को भर्ब अन्त्यमा राख्नुहोस्; nicht müssen र nicht dürfen नझुक्किनुहोस्।',
    patternPreview:
      'Ich kann gut kochen. · Du musst nicht zahlen. vs. Hier darf man nicht rauchen.',
    sourceRef: 'A-Grammatik §1.1.2',
    thumbScene: 'office-desk',
    searchTerms:
      '028 28 a1 modalverben i: können, müssen, dürfen modals part 1: can, must, and may / must not modalverben १: können (सक्नु), müssen (पर्नु), dürfen (पाउनु) put können, müssen, or dürfen in slot 2 with the second verb untouched at the end — and separate nicht müssen from nicht dürfen! können, müssen, dürfen दोस्रो ठाउँमा र अर्को भर्ब अन्त्यमा राख्नुहोस्; nicht müssen र nicht dürfen नझुक्किनुहोस्। ich kann gut kochen. · du musst nicht zahlen. vs. hier darf man nicht rauchen. a-grammatik §1.1.2',
    colorKey: {
      aLabel: {
        en: 'Modal in Slot 2 (ich = er/sie/es!)',
        ne: 'ठाउँ २ मा Modal (ich = er/sie/es!)',
      },
      bLabel: {
        en: 'Base verb at the end (no -zu)',
        ne: 'अन्त्यमा मूल भर्ब (zu बिना)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'können, müssen, dürfen: ich = er/sie/es!',
          en: 'The easy modal shape: ich and er/sie/es are identical',
          ne: 'सजिलो प्याटर्न: ich र er/sie/es ठ्याक्कै उस्तै',
        },
        explain: {
          en: 'In the singular, modal verbs change their vowel and have zero ending for both ich and er/sie/es — plural simply matches the base.',
          ne: 'एकवचनमा Modal भर्बको बीचको अक्षर बदलिन्छ र ich अनि er/sie/es दुवैमा अन्त्यमा केही थपिँदैन — बहुवचन भने सामान्य रहन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi ' },
              {
                text: 'kann',
                tone: 'a',
                arrow: { en: 'zero -t ending!', ne: '-t नथपिएको रूप!' },
                align: 'right',
              },
              { text: ' schon gut Deutsch ' },
              {
                text: 'sprechen',
                tone: 'b',
                arrow: { en: 'plain verb at end', ne: 'अन्त्यमा मूल भर्ब' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi can already speak German well.',
              ne: 'लक्ष्मी पहिले नै राम्ररी जर्मन बोल्न सक्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'muss',
                tone: 'a',
                arrow: { en: 'same as er/sie/es', ne: 'er/sie/es जस्तै रूप' },
                align: 'right',
              },
              { text: ' heute bis fünf Uhr ' },
              {
                text: 'arbeiten',
                tone: 'b',
                arrow: { en: 'untouched -en form', ne: 'नबदलिएको -en रूप' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I have to work until five o’clock today.',
              ne: 'मैले आज पाँच बजेसम्म काम गर्नुपर्छ।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Full present forms of können, müssen, and dürfen',
            ne: 'können, müssen र dürfen का सबै रूपहरू',
          },
          headers: [
            { label: { en: 'Subject', ne: 'सब्जेक्ट' } },
            { label: { en: 'können (can)', ne: 'können (सक्नु)' }, tone: 'a' },
            { label: { en: 'müssen (must)', ne: 'müssen (पर्नु)' }, tone: 'a' },
            { label: { en: 'dürfen (may)', ne: 'dürfen (पाउनु)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'ich / er / sie / es' }, { text: 'kann', tone: 'a' }, { text: 'muss', tone: 'a' }, { text: 'darf', tone: 'a' }],
            [{ text: 'du' }, { text: 'kannst', tone: 'a' }, { text: 'musst', tone: 'a' }, { text: 'darfst', tone: 'a' }],
            [{ text: 'wir / sie / Sie' }, { text: 'können', tone: 'a' }, { text: 'müssen', tone: 'a' }, { text: 'dürfen', tone: 'a' }],
            [{ text: 'ihr' }, { text: 'könnt', tone: 'a' }, { text: 'müsst', tone: 'a' }, { text: 'dürft', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Never add -t on er/sie/es with modals! Say "Er kann gut kochen" and "Sie darf rein", not "Er kannt" or "Sie darft."',
          ne: 'er/sie/es सँग Modal भर्बमा कहिल्यै -t नथप्नुहोस्! "Er kann gut kochen" र "Sie darf rein" भन्नुहोस्, "Er kannt" वा "Sie darft" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Jonas ' },
              { text: 'kann', tone: 'a' },
              { text: ' sehr gut Gitarre ' },
              { text: 'spielen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas can play the guitar very well.',
              ne: 'जोनस एकदम राम्रो गितार बजाउन सक्छ।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              { text: 'müssen', tone: 'a' },
              { text: ' morgen früh zum Bahnhof ' },
              { text: 'fahren', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'We have to go to the train station early tomorrow.',
              ne: 'हामी भोलि बिहान छिट्टै रेल स्टेसन जानुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Darf', tone: 'a' },
              { text: ' ich hier kurz mein Handy ' },
              { text: 'laden', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'May I charge my phone here for a bit?',
              ne: 'के म यहाँ एकछिन मेरो फोन चार्ज गर्न पाउँछु?',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Kannst', tone: 'a' },
              { text: ' du heute Abend ' },
              { text: 'mitkommen', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Can you come along tonight?',
              ne: 'तिमी आज बेलुका सँगै आउन सक्छौ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Leider nicht, ich ' },
              { text: 'muss', tone: 'a' },
              { text: ' noch für die Prüfung ' },
              { text: 'lernen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Sadly not, I still have to study for the exam.',
              ne: 'अहँ मिल्दैन, मैले अझै परीक्षाको लागि पढ्नुपर्छ।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Schade! Dann ' },
              { text: 'können', tone: 'a' },
              { text: ' wir am Samstag etwas ' },
              { text: 'machen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Too bad! Then we can do something on Saturday.',
              ne: 'ला! त्यसो भए शनिबार केही गरौँला नि।',
            },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Das zweite Verb steht ganz am Ende (ohne zu)',
          en: "Send the main action straight to the end — zero 'zu'",
          ne: 'अर्को मुख्य भर्ब सिधै अन्त्यमा राख्नुहोस् (zu बिना)',
        },
        explain: {
          en: 'Modals build the same two-part frame: the modal sits in slot 2 and the action verb sits untouched at the very end with no zu.',
          ne: 'Modal भर्बले पनि दुई-भागे फ्रेम बनाउँछ: Modal दोस्रो ठाउँमा बस्छ, अनि मुख्य काम जनाउने भर्ब zu बिना नै वाक्यको अन्त्यमा जान्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wir ' },
              {
                text: 'können',
                tone: 'a',
                arrow: { en: 'modal in slot 2', ne: 'ठाउँ २ मा modal' },
                align: 'right',
              },
              { text: ' heute Abend zusammen ' },
              {
                text: 'kochen',
                tone: 'b',
                arrow: { en: "no 'zu' here!", ne: 'यहाँ zu लाग्दैन!' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We can cook together tonight.',
              ne: 'हामी आज बेलुका सँगै खाना पकाउन सक्छौँ।',
            },
          },
          {
            parts: [
              {
                text: 'Darf',
                tone: 'a',
                arrow: { en: 'starts question', ne: 'प्रश्न सुरु गर्छ' },
                align: 'right',
              },
              { text: ' ich hier kurz ein Foto ' },
              {
                text: 'machen',
                tone: 'b',
                arrow: { en: 'base verb last', ne: 'अन्त्यमा मूल भर्ब' },
                align: 'left',
                pos: 'top',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'May I take a quick photo here?',
              ne: 'के म यहाँ एकछिन एउटा फोटो खिच्न पाउँछु?',
            },
          },
        ],
        scene: 'kitchen-cooking',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Clean two-part modal bracket',
            ne: 'सफा दुई-भागे Modal फ्रेम',
          },
          headers: [
            { label: { en: 'Slot 1', ne: 'ठाउँ १' } },
            { label: { en: 'Modal (Slot 2)', ne: 'Modal (ठाउँ २)' }, tone: 'a' },
            { label: { en: 'Middle', ne: 'बीचमा' } },
            { label: { en: 'Base verb (End)', ne: 'मूल भर्ब (अन्त्य)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Ich' }, { text: 'kann', tone: 'a' }, { text: 'gut Dal Bhat' }, { text: 'kochen.', tone: 'b' }],
            [{ text: 'Heute' }, { text: 'muss', tone: 'a' }, { text: 'Lena lange' }, { text: 'lernen.', tone: 'b' }],
            [{ text: 'Wann' }, { text: 'dürfen', tone: 'a' }, { text: 'wir das Zimmer' }, { text: 'sehen?', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Modals NEVER take "zu" before the final verb! Say "Ich muss heute lernen", not "Ich muss heute zu lernen."',
          ne: 'Modal भर्बसँग अन्त्यको भर्बअगाडि कहिल्यै zu लाग्दैन! "Ich muss heute lernen" भन्नुहोस्, "Ich muss heute zu lernen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Tobias ' },
              { text: 'muss', tone: 'a' },
              { text: ' heute noch seine Miete ' },
              { text: 'überweisen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Tobias still has to transfer his rent today.',
              ne: 'तोबियासले आजै आफ्नो कोठाभाडा पठाउनुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Im Park ' },
              { text: 'darf', tone: 'a' },
              { text: ' man auf dem Rasen ' },
              { text: 'sitzen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'In the park you are allowed to sit on the grass.',
              ne: 'पार्कको चौरमा बस्न पाइन्छ।',
            },
          },
          {
            parts: [
              { text: 'Hier ' },
              { text: 'kann', tone: 'a' },
              { text: ' man günstig zu Mittag ' },
              { text: 'essen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'You can eat lunch cheaply here.',
              ne: 'यहाँ सस्तोमा दिउँसोको खाना खान पाइन्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Können', tone: 'a' },
              { text: ' wir heute Abend Momos ' },
              { text: 'machen', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Can we make momos tonight?',
              ne: 'आज बेलुका हामी म:म बनाऔँ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, gern! Aber wir ' },
              { text: 'müssen', tone: 'a' },
              { text: ' erst noch Mehl und Gemüse ' },
              { text: 'kaufen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Yes, gladly! But first we have to buy flour and vegetables.',
              ne: 'हुन्छ नि! तर पहिले हामीले मैदा र तरकारी किन्नुपर्छ।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Kein Problem, ich ' },
              { text: 'kann', tone: 'a' },
              { text: ' gleich in den Supermarkt ' },
              { text: 'gehen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'No problem, I can go to the supermarket right now.',
              ne: 'केही छैन, म अहिल्यै सुपरमार्केट जान सक्छु।',
            },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Achtung Falle: nicht müssen vs. nicht dürfen!',
          en: "Avoid the #1 trap: don't have to vs. must not!",
          ne: 'मुख्य पासो: nicht müssen (पर्दैन) vs. nicht dürfen (पाइँदैन)!',
        },
        explain: {
          en: 'Use nicht müssen when something is optional (don’t have to), and nicht dürfen when something is forbidden (must not).',
          ne: 'गर्नुपर्दैन (ऐच्छिक) भन्न nicht müssen चलाउनुहोस्, र गर्न पाइँदैन (मनाही छ) भन्न nicht dürfen चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Du ' },
              {
                text: 'musst',
                tone: 'a',
                arrow: { en: "optional: don't have to", ne: 'गर्नुपर्दैन (ऐच्छिक)' },
                align: 'right',
              },
              { text: ' heute ' },
              {
                text: 'nicht zahlen',
                tone: 'b',
                arrow: { en: "it's on me!", ne: 'तिर्नुपर्दैन!' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: "You don't have to pay today.",
              ne: 'तिमीले आज पैसा तिर्नुपर्दैन।',
            },
          },
          {
            parts: [
              { text: 'Hier ' },
              {
                text: 'darf',
                tone: 'a',
                arrow: { en: 'forbidden: must not!', ne: 'गर्न पाइँदैन (मनाही!)' },
                align: 'right',
              },
              { text: ' man ' },
              {
                text: 'nicht rauchen',
                tone: 'b',
                arrow: { en: 'strictly forbidden', ne: 'पटक्कै पाइँदैन' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'You must not smoke here.',
              ne: 'यहाँ चुरोट पिउन पाइँदैन।',
            },
          },
        ],
        scene: 'pharmacy-wellness',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Opposite meanings — never swap these two!',
            ne: 'फरक अर्थ — यी दुवै कहिल्यै नझुक्किनुहोस्!',
          },
          headers: [
            { label: { en: 'German', ne: 'जर्मन' } },
            { label: { en: 'Meaning (EN)', ne: 'अङ्ग्रेजी अर्थ' } },
            { label: { en: 'Nepali', ne: 'नेपाली अर्थ' } },
          ],
          rows: [
            [{ text: 'Du musst nicht kommen.', tone: 'a' }, { text: "You don't have to come." }, { text: 'तिमी आउनुपर्दैन।' }],
            [{ text: 'Du darfst nicht kommen.', tone: 'b' }, { text: 'You are not allowed to come.' }, { text: 'तिमी आउन पाउँदैनौ।' }],
            [{ text: 'Ihr müsst nichts mitbringen.', tone: 'a' }, { text: "You don't need to bring anything." }, { text: 'तिमीहरूले केही ल्याउनुपर्दैन।' }],
            [{ text: 'Hier darf man nicht parken.', tone: 'b' }, { text: 'Parking is forbidden here.' }, { text: 'यहाँ पार्क गर्न पाइँदैन।' }],
          ],
        },
        memo: {
          en: 'English "must not" sounds like nicht müssen, but that is a trap! In German, forbidden is ALWAYS nicht dürfen (नेपालीमा "गर्न पाइँदैन"), while nicht müssen means optional ("गर्नुपर्दैन"). Say "Hier darf man nicht parken", not "Hier muss man nicht parken."',
          ne: 'अङ्ग्रेजीको "must not" सुन्दा nicht müssen जस्तो लाग्छ, तर यो ठूलो पासो हो! जर्मनमा "गर्न पाइँदैन" भन्न सधैँ nicht dürfen भन्नुहोस्, र "गर्नुपर्दैन" भन्न मात्र nicht müssen चलाउनुहोस्। "Hier darf man nicht parken" भन्नुहोस्, "Hier muss man nicht parken" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Im Krankenhaus ' },
              { text: 'darf', tone: 'a' },
              { text: ' man nicht laut ' },
              { text: 'telefonieren', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'In the hospital you must not talk loudly on the phone.',
              ne: 'अस्पतालमा ठूलो स्वरले फोनमा बोल्न पाइँदैन।',
            },
          },
          {
            parts: [
              { text: 'Am Sonntag ' },
              { text: 'muss', tone: 'a' },
              { text: ' Hannah nicht früh ' },
              { text: 'aufstehen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: "On Sunday Hannah doesn't have to get up early.",
              ne: 'आइतबार हाना बिहान छिट्टै उठ्नुपर्दैन।',
            },
          },
          {
            parts: [
              { text: 'Du ' },
              { text: 'musst', tone: 'a' },
              { text: ' heute kein Geld ' },
              { text: 'mitbringen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: "You don't need to bring any money today.",
              ne: 'तिमीले आज पैसा ल्याउनुपर्दैन।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Darf', tone: 'a' },
              { text: ' ich mein Fahrrad hier ' },
              { text: 'abstellen', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'May I park my bicycle here?',
              ne: 'के म मेरो साइकल यहाँ राख्न पाउँछु?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein, vor dem Eingang ' },
              { text: 'darf', tone: 'a' },
              { text: ' es nicht ' },
              { text: 'stehen', tone: 'b' },
              { text: '. Hinten im Hof ' },
              { text: 'kannst', tone: 'a' },
              { text: ' du es ' },
              { text: 'abstellen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'No, you must not leave it in front of the entrance. You can park it in the courtyard in back.',
              ne: 'अहँ, ढोकाअगाडि राख्न पाइँदैन। पछाडि आँगनमा राख्न सक्छौ।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Danke! Und ' },
              { text: 'muss', tone: 'a' },
              { text: ' ich es dort ' },
              { text: 'abschließen', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Thanks! And do I have to lock it there?',
              ne: 'धन्यवाद! अनि त्यहाँ ताल्चा लगाउनुपर्छ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Du ' },
              { text: 'musst', tone: 'a' },
              { text: ' nicht, aber es ist sicherer.' },
            ],
            gloss: {
              en: "You don't have to, but it's safer.",
              ne: 'पर्दैन, तर लगाउँदा सुरक्षित हुन्छ।',
            },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Drop the ending for both ich and er/sie/es on können, müssen, and dürfen (Er kann gut kochen).',
        'Put the modal in slot 2 and the second action verb plain at the end with no zu (Ich muss heute arbeiten).',
        'Use nicht müssen for optional things and nicht dürfen for forbidden rules (Hier darf man nicht rauchen).',
      ],
      ne: [
        'können, müssen र dürfen मा ich अनि er/sie/es को रूप ठ्याक्कै उस्तै हुन्छ र अन्त्यमा -t थपिँदैन (Er kann gut kochen)।',
        'Modal दोस्रो ठाउँमा र मुख्य भर्ब zu बिना वाक्यको अन्त्यमा राख्नुहोस् (Ich muss heute arbeiten)।',
        'गर्नुपर्दैन भन्न nicht müssen र गर्न पाइँदैन भन्न nicht dürfen प्रयोग गर्नुहोस् (Hier darf man nicht rauchen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Match the modal form', ne: 'सही Modal रूप छान्नुहोस्' },
        instruction: {
          en: 'Tap the right form of können, müssen, or dürfen.',
          ne: 'können, müssen वा dürfen को सही रूप छान्नुहोस्।',
        },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Lakshmi',
          options: ['kann', 'kannt'],
          circled: 'kann',
          after: 'sehr gut kochen.',
        },
        slashItems: [
          { id: '028-s1', before: 'Jonas', options: ['muss', 'musst'], correct: 'muss', after: 'morgen um acht arbeiten.' },
          { id: '028-s2', before: 'Wir', options: ['können', 'kann'], correct: 'können', after: 'heute zusammen lernen.' },
          { id: '028-s3', before: '', options: ['Darfst', 'Darft'], correct: 'Darfst', after: 'du heute länger bleiben?' },
          { id: '028-s4', before: 'Ihr', options: ['müsst', 'muss'], correct: 'müsst', after: 'den Pass mitbringen.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Build the modal frame', ne: 'Modal फ्रेम बनाउनुहोस्' },
        instruction: {
          en: 'Put the modal in slot 2 and send the plain verb straight to the end.',
          ne: 'Modal दोस्रो ठाउँमा र मूल भर्ब अन्त्यमा राखेर लेख्नुहोस्।',
        },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich',
          cue: 'können / Deutsch sprechen',
          answer: 'kann Deutsch sprechen',
          after: '.',
        },
        transformItems: [
          {
            id: '028-t1',
            before: 'Lena',
            cue: 'müssen / heute lange arbeiten',
            accepted: ['muss heute lange arbeiten'],
            displayAnswer: 'muss heute lange arbeiten',
            after: '.',
          },
          {
            id: '028-t2',
            before: 'Wir',
            cue: 'können / im Park sitzen',
            accepted: ['können im Park sitzen', 'koennen im Park sitzen'],
            displayAnswer: 'können im Park sitzen',
            after: '.',
          },
          {
            id: '028-t3',
            cue: 'dürfen / ich / hier sitzen',
            accepted: ['Darf ich hier sitzen', 'Darf ich hier sitzen?'],
            displayAnswer: 'Darf ich hier sitzen',
            after: '?',
          },
          {
            id: '028-t4',
            before: 'Tobias',
            cue: 'können / gut schwimmen',
            accepted: ['kann gut schwimmen'],
            displayAnswer: 'kann gut schwimmen',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Optional or forbidden? nicht müssen vs. nicht dürfen', ne: 'गर्नुपर्दैन कि पाइँदैन? छुट्याउनुहोस्' },
        instruction: {
          en: 'Pick müssen for optional things and dürfen for forbidden rules.',
          ne: 'गर्नुपर्दैन (ऐच्छिक) मा müssen र गर्न पाइँदैन (मनाही) मा dürfen छान्नुहोस्।',
        },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Im Museum',
          options: ['darf', 'muss'],
          circled: 'darf',
          after: 'man nicht fotografieren.',
        },
        slashItems: [
          {
            id: '028-s5',
            before: 'Du',
            options: ['musst', 'darfst'],
            correct: 'musst',
            after: 'heute nicht kochen — ich lade dich ein!',
          },
          {
            id: '028-s6',
            before: 'Hier im Bus',
            options: ['darf', 'muss'],
            correct: 'darf',
            after: 'man nicht rauchen.',
          },
          {
            id: '028-s7',
            before: 'Am Sonntag',
            options: ['müssen', 'dürfen'],
            correct: 'müssen',
            after: 'wir nicht früh aufstehen.',
          },
          {
            id: '028-s8',
            before: 'Kinder unter 16',
            options: ['dürfen', 'müssen'],
            correct: 'dürfen',
            after: 'diesen Film nicht sehen.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '028-own',
      cue: {
        en: 'Write one short German sentence about something you can do, have to do, or are not allowed to do.',
        ne: 'तपाईं गर्न सक्ने, गर्नुपर्ने वा गर्न नपाइने कुनै कुरामा एउटा छोटो जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich kann gut kochen und muss heute einkaufen.',
      placeholder: {
        en: 'e.g. Ich kann gut kochen.',
        ne: 'जस्तै: Ich kann gut kochen.',
      },
      checkRule: {
        groups: [
          ['\\b(?:ich|wir|du|er|sie|es|ihr|man|mein|meine|der|die|das|kinder|hier|heute|morgen|am|im|in|abends|morgens|lakshmi|jonas|lena|tobias|hannah)\\b'],
          ['(?:^|\\s)(?:kann|kannst|k(?:[oö]|oe)nnen|k(?:[oö]|oe)nnt|muss|musst|m(?:[uü]|ue)ssen|m(?:[uü]|ue)sst|darf|darfst|d(?:[uü]|ue)rfen|d(?:[uü]|ue)rft)(?:[.,!?;:\\s]|$)'],
          ['^(?!.*\\bzu\\s+[a-zäöüß]+(?:en|ern|eln)\\b).*?(?:^|\\s)(?!k(?:[oö]|oe)nnen\\b|m(?:[uü]|ue)ssen\\b|d(?:[uü]|ue)rfen\\b)(?:[a-zäöüß]{3,}(?:en|ern|eln)|(?:[uü]|ue)ben|sein|tun)(?:[.,!?;:]|\\s+(?:und|aber|oder|denn)\\b|\\s*$)'],
        ],
        minWords: 4,
        hint: {
          en: 'Pair kann/muss/darf in slot 2 with a base verb at the end (e.g. "Ich kann gut kochen").',
          ne: 'ठाउँ २ मा kann/muss/darf र अन्त्यमा मूल भर्ब राख्नुहोस् (जस्तै: "Ich kann gut kochen")।',
        },
        success: {
          en: 'Great modal frame! Say it aloud once so the two-part rhythm sticks.',
          ne: 'एकदम राम्रो Modal वाक्य! लय बसाउन एकचोटि मुखले पनि भन्नुहोस्।',
        },
      },
    },
  },

  // ============================================================================
  // CHAPTER 029 — Modalverben II: wollen, sollen, mögen & möchten (A1)
  // ============================================================================
  {
    id: '029',
    number: 29,
    sectionId: 3,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Modalverben II: wollen, sollen, mögen & möchten',
    enTitle: 'Modals part 2: want, should, like & polite would like',
    neTitle: 'Modalverben २: wollen, sollen, mögen र शिष्ट möchten',
    enSubtitle:
      'Express strong plans (wollen), advice or duties (sollen), liking things (mögen), and polite wishes (möchten).',
    neSubtitle:
      'आफ्नो इच्छा (wollen), सल्लाह/कर्तव्य (sollen), मनपर्ने कुरा (mögen) र शिष्ट अनुरोध (möchten) भन्नुहोस्।',
    patternPreview:
      'Ich will Deutsch lernen. · Du sollst viel trinken. · Ich möchte einen Tee.',
    sourceRef: 'A-Grammatik §1.1.2',
    thumbScene: 'cafe-counter',
    searchTerms:
      '029 29 a1 modalverben ii: wollen, sollen, mögen & möchten modals part 2: want, should, like & polite would like modalverben २: wollen, sollen, mögen र शिष्ट möchten express strong plans (wollen), advice or duties (sollen), liking things (mögen), and polite wishes (möchten). आफ्नो इच्छा (wollen), सल्लाह/कर्तव्य (sollen), मनपर्ने कुरा (mögen) र शिष्ट अनुरोध (möchten) भन्नुहोस्। ich will deutsch lernen. · du sollst viel trinken. · ich möchte einen tee. a-grammatik §1.1.2',
    colorKey: {
      aLabel: {
        en: 'Direct wish, duty & gern (wollen / sollen)',
        ne: 'इच्छा, कर्तव्य र कामसँग gern (wollen / sollen)',
      },
      bLabel: {
        en: 'Liking & polite order (mögen / möchten)',
        ne: 'मनपर्ने र शिष्ट अर्डर (mögen / möchten)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'wollen (fester Plan) vs. möchten (höflich)',
          en: 'Personal plans with wollen vs. warm polite wishes with möchten',
          ne: 'पक्का योजना (wollen) र शिष्ट अनुरोध (möchten)',
        },
        explain: {
          en: 'Use wollen for a clear personal plan or strong wish, and switch to möchten to sound warm and polite in cafés and shops.',
          ne: 'आफ्नो पक्का योजना वा बलियो इच्छा बताउन wollen चलाउनुहोस्, तर क्याफे वा पसलमा शिष्ट रूपमा माग्दा सधैँ möchten भन्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'will',
                tone: 'a',
                arrow: { en: 'clear personal plan', ne: 'आफ्नो पक्का योजना' },
                align: 'right',
              },
              { text: ' nächstes Jahr in Berlin ' },
              {
                text: 'studieren',
                tone: 'a',
                arrow: { en: 'plain verb at end', ne: 'अन्त्यमा मूल भर्ब' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I want to study in Berlin next year.',
              ne: 'म अर्को वर्ष बर्लिनमा पढ्न चाहन्छु।',
            },
          },
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'möchte',
                tone: 'b',
                arrow: { en: 'warm & polite order', ne: 'नरम र शिष्ट अर्डर' },
                align: 'right',
              },
              { text: ' bitte einen Tee mit Zitrone.' },
            ],
            gloss: {
              en: 'I would like a tea with lemon, please.',
              ne: 'मलाई कागती हालेको एउटा चिया दिनुहोस् न।',
            },
          },
        ],
        scene: 'cafe-counter',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Forms of wollen, sollen, and polite möchten (ich = er/sie/es!)',
            ne: 'wollen, sollen र शिष्ट möchten का रूपहरू (ich = er/sie/es!)',
          },
          headers: [
            { label: { en: 'Subject', ne: 'सब्जेक्ट' } },
            { label: { en: 'wollen (want)', ne: 'wollen (चाहनु)' }, tone: 'a' },
            { label: { en: 'sollen (should)', ne: 'sollen (गर्नुपर्ने)' }, tone: 'a' },
            { label: { en: 'möchten (would like)', ne: 'möchten (शिष्ट)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'ich / er / sie / es' }, { text: 'will', tone: 'a' }, { text: 'soll', tone: 'a' }, { text: 'möchte', tone: 'b' }],
            [{ text: 'du' }, { text: 'willst', tone: 'a' }, { text: 'sollst', tone: 'a' }, { text: 'möchtest', tone: 'b' }],
            [{ text: 'wir / sie / Sie' }, { text: 'wollen', tone: 'a' }, { text: 'sollen', tone: 'a' }, { text: 'möchten', tone: 'b' }],
            [{ text: 'ihr' }, { text: 'wollt', tone: 'a' }, { text: 'sollt', tone: 'a' }, { text: 'möchtet', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Never order in a German café with "Ich will einen Kaffee" — that sounds bossy! Say "Ich möchte bitte einen Kaffee", just like a warm polite request in Nepali.',
          ne: 'जर्मन क्याफेमा कहिल्यै "Ich will einen Kaffee" नभन्नुहोस् — त्यो अलि ठाडो सुनिन्छ! नेपालीमा शिष्ट तरिकाले "मलाई एउटा कफी दिनुहोस् न" भनेजस्तै, जर्मनमा "Ich möchte bitte einen Kaffee" भन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi ' },
              { text: 'will', tone: 'a' },
              { text: ' bald die B1-Prüfung ' },
              { text: 'machen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi wants to take the B1 exam soon.',
              ne: 'लक्ष्मी छिट्टै B1 परीक्षा दिन चाहन्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              { text: 'möchten', tone: 'b' },
              { text: ' bitte am Fenster ' },
              { text: 'sitzen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'We would like to sit by the window, please.',
              ne: 'हामी प्लिज झ्यालछेउमा बस्न चाहन्छौँ।',
            },
          },
          {
            parts: [
              { text: 'Möchtest', tone: 'b' },
              { text: ' du noch ein Stück Kuchen?' },
            ],
            gloss: {
              en: 'Would you like another piece of cake?',
              ne: 'तिमीलाई अझै एक टुक्रा केक चाहिन्छ?',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Guten Tag! Was ' },
              { text: 'möchten', tone: 'b' },
              { text: ' Sie gern?' },
            ],
            gloss: {
              en: 'Good day! What would you like?',
              ne: 'नमस्ते! तपाईंलाई के चाहिन्छ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich ' },
              { text: 'möchte', tone: 'b' },
              { text: ' bitte einen Cappuccino und ein Croissant.' },
            ],
            gloss: {
              en: 'I would like a cappuccino and a croissant, please.',
              ne: 'मलाई एउटा क्यापुचिनो र एउटा क्रोसाँ दिनुहोस् न।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Gern! ' },
              { text: 'Möchten', tone: 'b' },
              { text: ' Sie hier ' },
              { text: 'essen', tone: 'b' },
              { text: ' oder ' },
              { text: 'mitnehmen', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Gladly! Would you like to eat here or take it to go?',
              ne: 'हुन्छ! यतै खानुहुन्छ कि प्याक गरेर लानुहुन्छ?',
            },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'sollen: Tipps, Aufträge & Fragen',
          en: 'Using sollen for advice, duties, and helpful offers',
          ne: 'सल्लाह, कर्तव्य र सोधपुछमा sollen',
        },
        explain: {
          en: 'Use sollen when someone else advises, expects, or asks you to do something — or in questions to ask "Should I ...?"',
          ne: 'अरू कसैले दिएको सल्लाह वा अह्राएको काम बताउन, अनि "मैले ... गरूँ?" भनेर सोध्न sollen प्रयोग हुन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Arzt sagt, ich ' },
              {
                text: 'soll',
                tone: 'a',
                arrow: { en: "doctor's advice", ne: 'डाक्टरको सल्लाह' },
                align: 'right',
              },
              { text: ' viel Wasser ' },
              {
                text: 'trinken',
                tone: 'a',
                arrow: { en: 'action at end', ne: 'अन्त्यमा मूल भर्ब' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The doctor says I should drink plenty of water.',
              ne: 'डाक्टरले मलाई धेरै पानी पिउन भन्नुभएको छ।',
            },
          },
          {
            parts: [
              {
                text: 'Soll',
                tone: 'a',
                arrow: { en: 'Should I ...?', ne: 'म ... गरूँ?' },
                align: 'right',
              },
              { text: ' ich das Fenster kurz ' },
              {
                text: 'öffnen',
                tone: 'a',
                arrow: { en: 'base verb last', ne: 'अन्त्यमा मूल भर्ब' },
                align: 'left',
                pos: 'top',
              },
              { text: '?' },
            ],
            gloss: {
              en: 'Should I open the window for a moment?',
              ne: 'म एकछिन झ्याल खोलिदिऊँ?',
            },
          },
        ],
        scene: 'doctor-clinic',
        sceneTone: 'a',
        memo: {
          en: 'Compare müssen (your own strong need) with sollen (someone else’s advice, rule, or request). Remember: ich soll and er/sie/es soll have zero ending!',
          ne: 'müssen मा आफैँलाई नगरी नहुने बाध्यता हुन्छ, तर sollen मा अरूको सल्लाह वा अनुरोध हुन्छ। याद राख्नुहोस्: ich soll र er/sie/es soll मा अन्त्यमा केही थपिँदैन।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Du ' },
              { text: 'sollst', tone: 'a' },
              { text: ' heute Abend pünktlich zu Hause ' },
              { text: 'sein', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'You are supposed to be home on time tonight.',
              ne: 'तिमी आज बेलुका समयमै घर पुग्नुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Wann ' },
              { text: 'sollen', tone: 'a' },
              { text: ' wir morgen im Büro ' },
              { text: 'sein', tone: 'a' },
              { text: '?' },
            ],
            gloss: {
              en: 'When are we supposed to be at the office tomorrow?',
              ne: 'हामी भोलि अफिस कति बजे पुग्नुपर्ने हो?',
            },
          },
          {
            parts: [
              { text: 'Frau Weber sagt, Jonas ' },
              { text: 'soll', tone: 'a' },
              { text: ' sie später ' },
              { text: 'anrufen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Ms. Weber says Jonas should call her later.',
              ne: 'श्रीमती वेबरले जोनसलाई पछि फोन गर्न भन्नुभएको छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Mir ist ein bisschen kalt. ' },
              { text: 'Soll', tone: 'a' },
              { text: ' ich die Tür ' },
              { text: 'zumachen', tone: 'a' },
              { text: '?' },
            ],
            gloss: {
              en: 'I feel a bit cold. Should I close the door?',
              ne: 'मलाई अलिकति जाडो लाग्यो। ढोका बन्द गरूँ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, bitte! Und der Arzt sagt, du ' },
              { text: 'sollst', tone: 'a' },
              { text: ' heute viel warmen Tee ' },
              { text: 'trinken', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Yes please! And the doctor says you should drink lots of warm tea today.',
              ne: 'हुन्छ प्लिज! अनि डाक्टरले तिमीलाई आज धेरै तातो चिया पिउन भन्नुभएको छ।',
            },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Stimmt, ich mache uns gleich welchen!' }],
            gloss: {
              en: 'True, I’ll make some for us right away!',
              ne: 'हो त नि, म हामी दुवैलाई अहिल्यै बनाउँछु!',
            },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'mögen (Nomen) vs. gern (Verben)',
          en: 'Liking things with mögen — and saving gern for actions',
          ne: 'सामान मनपर्दा mögen, काम मनपर्दा gern',
        },
        explain: {
          en: 'Use mögen directly with nouns like food, music, or people — and use gern whenever you like doing an action.',
          ne: 'खानेकुरा, सङ्गीत वा मान्छे मन पर्छ भन्न सिधै mögen (ich mag) चलाउनुहोस्, तर कुनै काम गर्न मन पर्छ भन्न gern राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'mag',
                tone: 'b',
                arrow: { en: 'likes a noun', ne: 'नाउन मनपर्दा' },
                align: 'right',
              },
              { text: ' scharfes Essen und grünen Tee.' },
            ],
            gloss: {
              en: 'I like spicy food and green tea.',
              ne: 'मलाई पिरो खाना र ग्रिन टी मन पर्छ।',
            },
          },
          {
            parts: [
              { text: 'Jonas ' },
              {
                text: 'mag',
                tone: 'b',
                arrow: { en: 'no -t on er/sie/es', ne: 'er/sie/es मा -t छैन' },
                align: 'right',
              },
              { text: ' keinen Regen, aber er ' },
              {
                text: 'liest gern',
                tone: 'a',
                arrow: { en: 'action + gern', ne: 'काम + gern' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: "Jonas doesn't like rain, but he likes reading.",
              ne: 'जोनसलाई पानी परेको मन पर्दैन, तर उसलाई किताब पढ्न मन पर्छ।',
            },
          },
        ],
        scene: 'restaurant-table',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Forms of mögen (for nouns you like or dislike)',
            ne: 'mögen का रूपहरू (मनपर्ने वा मननपर्ने नाउनसँग)',
          },
          headers: [
            { label: { en: 'Subject', ne: 'सब्जेक्ट' } },
            { label: { en: 'mögen (like)', ne: 'mögen (मन पर्नु)' }, tone: 'b' },
            { label: { en: 'Natural example', ne: 'स्वाभाविक उदाहरण' } },
          ],
          rows: [
            [{ text: 'ich / er / sie / es' }, { text: 'mag', tone: 'b' }, { text: 'Ich mag Schokolade.' }],
            [{ text: 'du' }, { text: 'magst', tone: 'b' }, { text: 'Magst du Jazzmusik?' }],
            [{ text: 'wir / sie / Sie' }, { text: 'mögen', tone: 'b' }, { text: 'Wir mögen den Herbst.' }],
            [{ text: 'ihr' }, { text: 'mögt', tone: 'b' }, { text: 'Mögt ihr scharfes Essen?' }],
          ],
        },
        memo: {
          en: 'In everyday German, use gern for actions instead of mögen! Say "Ich schwimme gern", not "Ich mag schwimmen." Keep mögen for nouns: "Ich mag den Sommer."',
          ne: 'दैनिक बोलचालको जर्मनमा काम मन पर्छ भन्न mögen होइन, gern चलाउनुहोस्! "Ich schwimme gern" भन्नुहोस्, "Ich mag schwimmen" नभन्नुहोस्। नाउनसँग चाहिँ "Ich mag den Sommer" भन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Magst', tone: 'b' },
              { text: ' du eigentlich Kaffee oder lieber Tee?' },
            ],
            gloss: {
              en: 'Do you actually like coffee or do you prefer tea?',
              ne: 'तिमीलाई कफी मन पर्छ कि चिया अलि बढी मन पर्छ?',
            },
          },
          {
            parts: [
              { text: 'Hannah ' },
              { text: 'mag', tone: 'b' },
              { text: ' Hunde sehr, aber keine Spinnen.' },
            ],
            gloss: {
              en: 'Hannah really likes dogs, but not spiders.',
              ne: 'हानालाई कुकुर एकदम मन पर्छ, तर माकुरा मन पर्दैन।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              { text: 'mögen', tone: 'b' },
              { text: ' das kleine Restaurant neben der Uni.' },
            ],
            gloss: {
              en: 'We like the small restaurant next to the university.',
              ne: 'हामीलाई युनिभर्सिटी छेउको सानो रेस्टुरेन्ट मन पर्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Magst', tone: 'b' },
              { text: ' du italienisches Essen?' },
            ],
            gloss: {
              en: 'Do you like Italian food?',
              ne: 'तिमीलाई इटालियन खाना मन पर्छ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, ich ' },
              { text: 'mag', tone: 'b' },
              { text: ' Pasta sehr! Und ich koche auch gern.' },
            ],
            gloss: {
              en: 'Yes, I really like pasta! And I like cooking too.',
              ne: 'अँ, मलाई पास्ता एकदम मन पर्छ! अनि खाना पकाउन पनि मन पर्छ।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Super! ' },
              { text: 'Wollen', tone: 'a' },
              { text: ' wir am Freitag zusammen ' },
              { text: 'kochen', tone: 'a' },
              { text: '?' },
            ],
            gloss: {
              en: 'Great! Shall we cook together on Friday?',
              ne: 'दामी! शुक्रबार हामी सँगै पकाऔँ?',
            },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use wollen for clear personal plans and möchten to sound warm and polite in cafés or shops (Ich möchte bitte einen Tee).',
        'Use sollen for advice, duties, or asking what someone expects you to do (Soll ich das Fenster öffnen?).',
        'Pair mögen directly with nouns for things you like, and save gern for action verbs (Ich mag Schokolade).',
      ],
      ne: [
        'आफ्नो पक्का योजनामा wollen र क्याफे वा पसलमा शिष्ट अर्डर गर्दा möchten भन्नुहोस् (Ich möchte bitte einen Tee)।',
        'अरूको सल्लाह, कर्तव्य वा मैले के गरूँ भनेर सोध्न sollen प्रयोग गर्नुहोस् (Soll ich das Fenster öffnen?)।',
        'नाउन मन पर्दा सिधै mögen चलाउनुहोस् र काम गर्न मन पर्दा gern प्रयोग गर्नुहोस् (Ich mag Schokolade)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick wollen or polite möchten', ne: 'wollen वा शिष्ट möchten छान्नुहोस्' },
        instruction: {
          en: 'Choose the right form for each wish or polite café order.',
          ne: 'हरेक इच्छा वा शिष्ट अर्डरको लागि सही रूप छान्नुहोस्।',
        },
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Im Café:',
          before: 'Ich',
          options: ['möchte', 'willst'],
          circled: 'möchte',
          after: 'bitte einen Tee.',
        },
        slashItems: [
          {
            id: '029-s1',
            speakerA: 'Im Restaurant:',
            before: 'Wir',
            options: ['möchten', 'möchte'],
            correct: 'möchten',
            after: 'bitte bezahlen.',
          },
          {
            id: '029-s2',
            before: 'Lakshmi',
            options: ['will', 'willt'],
            correct: 'will',
            after: 'dieses Jahr gut Deutsch lernen.',
          },
          {
            id: '029-s3',
            before: 'Frau Weber,',
            options: ['möchten', 'möchtest'],
            correct: 'möchten',
            after: 'Sie einen Kaffee?',
          },
          {
            id: '029-s4',
            before: 'Tobias',
            options: ['möchte', 'möchtet'],
            correct: 'möchte',
            after: 'am Wochenende nach München fahren.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Advice (sollen) vs. liking (mögen)', ne: 'सल्लाह (sollen) र मनपर्ने (mögen)' },
        instruction: {
          en: 'Tap the right verb and ending for each situation.',
          ne: 'हरेक अवस्थाअनुसार सही भर्ब र रूप छान्नुहोस्।',
        },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Der Arzt sagt, ich',
          options: ['soll', 'mag'],
          circled: 'soll',
          after: 'viel schlafen.',
        },
        slashItems: [
          { id: '029-s5', before: '', options: ['Soll', 'Mag'], correct: 'Soll', after: 'ich dir die Tür aufmachen?' },
          { id: '029-s6', before: 'Jonas', options: ['mag', 'magt'], correct: 'mag', after: 'keinen Regen.' },
          { id: '029-s7', before: 'Du', options: ['sollst', 'soll'], correct: 'sollst', after: 'heute nicht so lange arbeiten.' },
          { id: '029-s8', before: 'Wir', options: ['mögen', 'mag'], correct: 'mögen', after: 'das neue Café am Bahnhof.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build your own wish or advice', ne: 'इच्छा वा सल्लाहका वाक्य बनाउनुहोस्' },
        instruction: {
          en: 'Complete each sentence with the right modal form.',
          ne: 'सही Modal रूप राखेर वाक्य पूरा गर्नुहोस्।',
        },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich',
          cue: 'möchten / einen Tee',
          answer: 'möchte einen Tee',
          after: '.',
        },
        transformItems: [
          {
            id: '029-t1',
            before: 'Lakshmi',
            cue: 'wollen / nach Berlin fahren',
            accepted: ['will nach Berlin fahren'],
            displayAnswer: 'will nach Berlin fahren',
            after: '.',
          },
          {
            id: '029-t2',
            before: 'Du',
            cue: 'sollen / viel Wasser trinken',
            accepted: ['sollst viel Wasser trinken'],
            displayAnswer: 'sollst viel Wasser trinken',
            after: '.',
          },
          {
            id: '029-t3',
            before: 'Ich',
            cue: 'mögen / grünen Tee',
            accepted: ['mag grünen Tee', 'mag gruenen Tee'],
            displayAnswer: 'mag grünen Tee',
            after: '.',
          },
          {
            id: '029-t4',
            before: 'Wir',
            cue: 'möchten / heute Pizza essen',
            accepted: ['möchten heute Pizza essen', 'moechten heute Pizza essen'],
            displayAnswer: 'möchten heute Pizza essen',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '029-own',
      cue: {
        en: 'Write one short German sentence using möchte, will, soll, or mag.',
        ne: 'möchte, will, soll वा mag प्रयोग गरेर एउटा छोटो जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich möchte bitte einen Tee und ein Brötchen.',
      placeholder: {
        en: 'e.g. Ich möchte bitte einen Tee.',
        ne: 'जस्तै: Ich möchte bitte einen Tee.',
      },
      checkRule: {
        groups: [
          ['\\b(?:ich|wir|du|er|sie|es|ihr|man|mein|meine|der|die|das|heute|morgen|am|frau|herr|lakshmi|jonas|lena|tobias|hannah)\\b'],
          [
            '(?:^|\\s)(?:m(?:[oö]|oe)chte|m(?:[oö]|oe)chtest|m(?:[oö]|oe)chten|m(?:[oö]|oe)chtet|will|willst|wollen|wollt|soll|sollst|sollen|sollt|mag|magst|m(?:[oö]|oe)gen|m(?:[oö]|oe)gt)(?:[.,!?;:\\s]|$)',
          ],
        ],
        minWords: 4,
        hint: {
          en: 'Use möchte, will, soll, or mag in slot 2 (e.g. "Ich möchte bitte einen Kaffee").',
          ne: 'ठाउँ २ मा möchte, will, soll वा mag राख्नुहोस् (जस्तै: "Ich möchte bitte einen Kaffee")।',
        },
        success: {
          en: 'Sounds super natural! Say it aloud once as if you are at a café.',
          ne: 'एकदम स्वाभाविक सुनियो! क्याफेमा बसेझैँ एकचोटि मुखले पनि भन्नुहोस्।',
        },
      },
    },
  },

  // ============================================================================
  // CHAPTER 030 — Imperativ: Bitten, Tipps & Aufforderungen (A1)
  // ============================================================================
  {
    id: '030',
    number: 30,
    sectionId: 3,
    stage: 1,
    cefr: 'A1',
    deTitle: 'Imperativ: Bitten, Tipps & Aufforderungen',
    enTitle: 'Giving friendly requests, tips & directions',
    neTitle: 'अनुरोध, सुझाव र बाटो देखाउने (Imperativ)',
    enSubtitle:
      'Give clear requests to one friend (du), several friends (ihr), formally (Sie), or together (wir).',
    neSubtitle:
      'एकजना साथी (du), धेरै साथी (ihr), तपाईं (Sie) र हामी (wir) सँग अनुरोध वा सुझाव दिनुहोस्।',
    patternPreview:
      'Komm bitte mit! · Lest den Text! · Sprechen Sie bitte langsam! · Gehen wir!',
    sourceRef: 'A-Grammatik §1.3',
    thumbScene: 'directions-map',
    searchTerms:
      '030 30 a1 imperativ: bitten, tipps & aufforderungen giving friendly requests, tips & directions अनुरोध, सुझाव र बाटो देखाउने (imperativ) give clear requests to one friend (du), several friends (ihr), formally (sie), or together (wir). एकजना साथी (du), धेरै साथी (ihr), तपाईं (sie) र हामी (wir) सँग अनुरोध वा सुझाव दिनुहोस्। komm bitte mit! · lest den text! · sprechen sie bitte langsam! · gehen wir! a-grammatik §1.3',
    colorKey: {
      aLabel: {
        en: 'Casual du / ihr (drop du & -st)',
        ne: 'साथीसँग du / ihr (du नराख्ने)',
      },
      bLabel: {
        en: "Formal Sie & let's wir (keep Sie/wir)",
        ne: 'तपाईं Sie र जाऔँ wir',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Höflich mit Sie: Verb + Sie',
          en: 'Formal requests: simply flip Verb + Sie',
          ne: 'औपचारिक अनुरोध (Sie): भर्ब अगाडि, Sie पछाडि',
        },
        explain: {
          en: 'Formal Sie requests are the easiest in German: put the plain verb first, keep Sie right after it, and add bitte to sound warm.',
          ne: 'तपाईं (Sie) सँग अनुरोध गर्न सबैभन्दा सजिलो छ: मूल भर्ब सुरुमा राख्नुहोस्, त्यसपछि Sie राख्नुहोस् र नरम बनाउन bitte थप्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Sprechen Sie',
                tone: 'b',
                arrow: { en: 'Verb + Sie first', ne: 'भर्ब + Sie सुरुमा' },
                align: 'right',
              },
              { text: ' bitte etwas langsamer!' },
            ],
            gloss: {
              en: 'Please speak a little more slowly!',
              ne: 'अलि बिस्तारै बोल्नुहोस् न!',
            },
          },
          {
            parts: [
              {
                text: 'Kommen Sie',
                tone: 'b',
                arrow: { en: 'split verbs too', ne: 'छुटिने भर्बमा पनि' },
                align: 'right',
              },
              { text: ' bitte ' },
              {
                text: 'herein',
                tone: 'b',
                arrow: { en: 'prefix stays last', ne: 'प्रिफिक्स अन्त्यमै' },
                align: 'left',
                pos: 'top',
              },
              { text: '!' },
            ],
            gloss: {
              en: 'Please come in!',
              ne: 'भित्र आउनुहोस् न!',
            },
          },
        ],
        scene: 'favor-empty-chair',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Formal Sie requests (plus the one exception: sein)',
            ne: 'औपचारिक Sie अनुरोध (र एउटै अपवाद: sein)',
          },
          headers: [
            { label: { en: 'Base verb', ne: 'मूल भर्ब' } },
            { label: { en: 'Formal Sie request', ne: 'तपाईं Sie अनुरोध' }, tone: 'b' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'reinkommen' }, { text: 'Kommen Sie bitte rein!', tone: 'b' }, { text: 'Please come in!' }],
            [{ text: 'nehmen' }, { text: 'Nehmen Sie bitte Platz!', tone: 'b' }, { text: 'Please take a seat!' }],
            [{ text: 'warten' }, { text: 'Warten Sie einen Moment!', tone: 'b' }, { text: 'Wait a moment, please!' }],
            [{ text: 'sein (special!)' }, { text: 'Seien Sie vorsichtig!', tone: 'b' }, { text: 'Be careful!' }],
          ],
        },
        memo: {
          en: 'Watch the one small exception with formal Sie: sein becomes "Seien Sie!" (e.g. Seien Sie bitte pünktlich!). Every other verb is simply the plain -en form + Sie.',
          ne: 'Sie अनुरोधमा एउटा मात्र अपवाद याद राख्नुहोस्: sein बाट "Seien Sie!" बन्छ (Seien Sie bitte pünktlich!)। बाँकी सबै भर्बमा मूल रूप + Sie मात्र राखे पुग्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Nehmen Sie', tone: 'b' },
              { text: ' bitte erst einmal Platz!' },
            ],
            gloss: {
              en: 'Please have a seat first!',
              ne: 'पहिले यता बस्नुहोस् न!',
            },
          },
          {
            parts: [
              { text: 'Füllen Sie', tone: 'b' },
              { text: ' bitte das Formular ' },
              { text: 'aus', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Please fill out the form.',
              ne: 'यो फारम भरिदिनुहोस् न।',
            },
          },
          {
            parts: [
              { text: 'Rufen Sie', tone: 'b' },
              { text: ' mich morgen gern ' },
              { text: 'an', tone: 'b' },
              { text: '!' },
            ],
            gloss: {
              en: 'Feel free to call me tomorrow!',
              ne: 'भोलि मलाई फोन गर्नुहोला है!',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Guten Tag, Herr Klein! ' },
              { text: 'Kommen Sie', tone: 'b' },
              { text: ' bitte rein und ' },
              { text: 'nehmen Sie', tone: 'b' },
              { text: ' Platz!' },
            ],
            gloss: {
              en: 'Good day, Mr. Klein! Please come in and have a seat!',
              ne: 'नमस्ते, श्री क्लाइन! भित्र आउनुहोस् र बस्नुहोस् न!',
            },
          },
          {
            speaker: 'B',
            parts: [{ text: 'Vielen Dank, Frau Weber!' }],
            gloss: {
              en: 'Thank you very much, Ms. Weber!',
              ne: 'धेरै धन्यवाद, श्रीमती वेबर!',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Warten Sie', tone: 'b' },
              { text: ' bitte einen Moment, ich bringe uns gleich Wasser.' },
            ],
            gloss: {
              en: 'Please wait a moment, I’ll bring us water right away.',
              ne: 'एकछिन पर्खनुहोस् है, म हामीलाई अहिल्यै पानी ल्याउँछु।',
            },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Mit einem Freund (du): du und -st weg!',
          en: "Talking to one friend (du): drop 'du' and '-st'",
          ne: 'एकजना साथी (du): du र -st हटाउनुहोस्!',
        },
        explain: {
          en: 'Start from the du present form, drop du and -st (Komm!, Iss!, Lies!), keep e -> i/ie shifts, and drop any ä-umlaut (Fahr!).',
          ne: 'du को सामान्य रूपबाट du र -st हटाउनुहोस् (Komm!, Iss!, Lies!)। e -> i/ie परिवर्तन रहिरहन्छ, तर ä को थोप्ला हट्छ (Fahr!)।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Komm',
                tone: 'a',
                arrow: { en: 'du kommst -> Komm!', ne: 'du र -st हट्यो!' },
                align: 'right',
              },
              { text: ' bitte kurz ' },
              {
                text: 'mit',
                tone: 'a',
                arrow: { en: 'prefix at end', ne: 'प्रिफिक्स अन्त्यमा' },
                align: 'left',
                pos: 'top',
              },
              { text: '!' },
            ],
            gloss: {
              en: 'Please come along for a second!',
              ne: 'एकछिन सँगै आऊ न!',
            },
          },
          {
            parts: [
              {
                text: 'Iss',
                tone: 'a',
                arrow: { en: 'keeps e->i shift', ne: 'e->i रहिरहन्छ' },
                align: 'right',
              },
              { text: ' mehr Obst und ' },
              {
                text: 'fahr',
                tone: 'a',
                arrow: { en: 'drops ä-umlaut!', ne: 'ä थोप्ला हट्छ!' },
                align: 'left',
                pos: 'top',
              },
              { text: ' vorsichtig!' },
            ],
            gloss: {
              en: 'Eat more fruit and drive carefully!',
              ne: 'धेरै फलफूल खाऊ र होसियारीले गाडी चलाऊ!',
            },
          },
        ],
        scene: 'directions-map',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'How to make every du request',
            ne: 'साथी (du) सँग अनुरोध बनाउने ४ नियम',
          },
          headers: [
            { label: { en: 'Verb', ne: 'भर्ब' } },
            { label: { en: 'du present', ne: 'du रूप' } },
            { label: { en: 'du Imperativ', ne: 'du अनुरोध' }, tone: 'a' },
            { label: { en: 'Clue', ne: 'नियम' } },
          ],
          rows: [
            [{ text: 'kommen' }, { text: 'du kommst' }, { text: 'Komm!', tone: 'a' }, { text: 'drop du & -st' }],
            [{ text: 'warten / arbeiten' }, { text: 'du wartest / arbeitest' }, { text: 'Warte! / Arbeite!', tone: 'a' }, { text: 'keep -e on -t/-d' }],
            [{ text: 'essen / lesen' }, { text: 'du isst / liest' }, { text: 'Iss! / Lies!', tone: 'a' }, { text: 'keep e -> i/ie' }],
            [{ text: 'fahren / sein' }, { text: 'du fährst / bist' }, { text: 'Fahr! / Sei!', tone: 'a' }, { text: 'drop ä / special Sei!' }],
          ],
        },
        memo: {
          en: 'Keep e -> i/ie (Nimm!, Lies!, Hilf!), but drop the umlaut from a -> ä! Say "Fahr langsam!" and "Schlaf gut!", not "Fähr langsam!" or "Schläf gut!"',
          ne: 'e -> i/ie परिवर्तन राख्नुहोस् (Nimm!, Lies!, Hilf!), तर a -> ä को थोप्ला हटाउनुहोस्! "Fahr langsam!" र "Schlaf gut!" भन्नुहोस्, "Fähr langsam!" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Warte', tone: 'a' },
              { text: ' bitte kurz auf mich!' },
            ],
            gloss: {
              en: 'Please wait a second for me!',
              ne: 'एकछिन मलाई पर्ख न!',
            },
          },
          {
            parts: [
              { text: 'Lies', tone: 'a' },
              { text: ' die Nachricht noch einmal in Ruhe.' },
            ],
            gloss: {
              en: 'Read the message calmly once more.',
              ne: 'यो म्यासेज शान्त भएर एकचोटि फेरि पढ।',
            },
          },
          {
            parts: [
              { text: 'Sei', tone: 'a' },
              { text: ' bitte nicht traurig, alles wird gut!' },
            ],
            gloss: {
              en: "Please don't be sad, everything will be fine!",
              ne: 'दुःखी नहोऊ है, सबै ठीक हुन्छ!',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Lakshmi, wie komme ich schnell zum Bahnhof?' }],
            gloss: {
              en: 'Lakshmi, how do I get to the train station quickly?',
              ne: 'लक्ष्मी, रेल स्टेसन छिट्टै कसरी पुग्ने?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Geh', tone: 'a' },
              { text: ' hier geradeaus und ' },
              { text: 'nimm', tone: 'a' },
              { text: ' an der Ampel die Straße links!' },
            ],
            gloss: {
              en: 'Go straight ahead here and take the street on the left at the traffic light!',
              ne: 'यहाँबाट सिधा जाऊ र ट्राफिक लाइटमा बायाँतिरको बाटो लेऊ!',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Alles klar, danke! ' },
              { text: 'Ruf', tone: 'a' },
              { text: ' mich nachher kurz ' },
              { text: 'an', tone: 'a' },
              { text: '!' },
            ],
            gloss: {
              en: 'Got it, thanks! Give me a quick call later!',
              ne: 'बुझेँ, धन्यवाद! पछि मलाई एकछिन फोन गर है!',
            },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Mehrere Freunde (ihr) & Zusammen (wir)',
          en: "Several friends (ihr) and 'Let's...' (wir)",
          ne: 'धेरै साथीहरू (ihr) र "जाऔँ" भन्न (wir)',
        },
        explain: {
          en: 'For several friends (ihr), simply drop the word ihr (Kommt! Lest!); for "Let’s...", flip Verb + wir (Gehen wir!).',
          ne: 'धेरै साथीहरू (ihr) सँग बोल्दा ihr शब्द मात्र हटाउनुहोस् (Kommt! Lest!), अनि "गरौँ / जाऔँ" भन्न भर्ब + wir राख्नुहोस् (Gehen wir!)।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Kommt',
                tone: 'a',
                arrow: { en: 'drop ihr only!', ne: 'ihr मात्र हटाउने!' },
                align: 'right',
              },
              { text: ' bitte rein und ' },
              {
                text: 'nehmt',
                tone: 'a',
                arrow: { en: 'several friends', ne: 'धेरै साथीहरूलाई' },
                align: 'left',
                pos: 'top',
              },
              { text: ' Platz!' },
            ],
            gloss: {
              en: 'Please come in and have a seat, everyone!',
              ne: 'सबैजना भित्र आओ र बस!',
            },
          },
          {
            parts: [
              {
                text: 'Gehen wir',
                tone: 'b',
                arrow: { en: "Let's go!", ne: 'हामी जाऔँ!' },
                align: 'right',
              },
              { text: ' heute Abend ins Kino!' },
            ],
            gloss: {
              en: "Let's go to the cinema tonight!",
              ne: 'आज बेलुका हामी सिनेमा हेर्न जाऔँ!',
            },
          },
        ],
        scene: 'group-gathering',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'All four Imperativ forms at a glance',
            ne: 'चारै Imperativ रूप एकै नजरमा',
          },
          headers: [
            { label: { en: 'Who', ne: 'कसलाई' } },
            { label: { en: 'Pattern', ne: 'नियम' } },
            { label: { en: 'Examples', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: '1 friend (du)' }, { text: 'stem (no du)' }, { text: 'Komm! · Lies! · Sei!', tone: 'a' }],
            [{ text: '2+ friends (ihr)' }, { text: 'ihr-form (no ihr)' }, { text: 'Kommt! · Lest! · Seid!', tone: 'a' }],
            [{ text: 'Formal (Sie)' }, { text: 'Verb + Sie' }, { text: 'Kommen Sie! · Seien Sie!', tone: 'b' }],
            [{ text: 'Together (wir)' }, { text: 'Verb + wir' }, { text: 'Gehen wir! · Essen wir!', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali naturally changes request endings for तिमी (आऊ), तिमीहरू (आओ), and तपाईं (आउनुहोस्) — German makes the exact same 3-way split with du, ihr, and Sie! Add bitte or mal ("Schau mal!") to sound friendly.',
          ne: 'नेपालीमा तिमी (आऊ), तिमीहरू (आओ) र तपाईं (आउनुहोस्) फरक भएजस्तै जर्मनमा पनि du (Komm!), ihr (Kommt!) र Sie (Kommen Sie!) छुट्टिन्छन्। आवाज नरम बनाउन bitte वा mal ("Schau mal!") थप्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lest', tone: 'a' },
              { text: ' bitte den Text auf Seite zehn!' },
            ],
            gloss: {
              en: 'Please read the text on page ten!',
              ne: 'सबैजना पाना दसको पाठ पढ त!',
            },
          },
          {
            parts: [
              { text: 'Seid', tone: 'a' },
              { text: ' morgen bitte pünktlich am Bahnhof!' },
            ],
            gloss: {
              en: 'Please be on time at the station tomorrow!',
              ne: 'भोलि स्टेसनमा समयमै आइपुग है!',
            },
          },
          {
            parts: [
              { text: 'Machen wir', tone: 'b' },
              { text: ' jetzt eine kurze Pause!' },
            ],
            gloss: {
              en: "Let's take a short break now!",
              ne: 'अब एकछिन छोटो ब्रेक लिऔँ!',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Hallo ihr zwei! ' },
              { text: 'Kommt', tone: 'a' },
              { text: ' schnell rein, es regnet!' },
            ],
            gloss: {
              en: 'Hi you two! Come inside quickly, it’s raining!',
              ne: 'हाई तिमीहरू दुवैजना! छिट्टै भित्र आओ, पानी पर्दै छ!',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Danke, Hannah! ' },
              { text: 'Trinken wir', tone: 'b' },
              { text: ' erst mal einen heißen Tee?' },
            ],
            gloss: {
              en: 'Thanks, Hannah! Shall we drink a hot tea first?',
              ne: 'धन्यवाद हाना! पहिले एक कप तातो चिया पिऔँ?',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Ja, super Idee — ' },
              { text: 'nehmt', tone: 'a' },
              { text: ' schon mal Platz!' },
            ],
            gloss: {
              en: 'Yes, great idea — go ahead and take a seat!',
              ne: 'एकदम राम्रो आइडिया — बसिराख है!',
            },
          },
        ],
      },
    ],
    recap: {
      en: [
        'For formal Sie, put the plain verb first and keep Sie right behind it (Sprechen Sie bitte langsam!).',
        'For one friend, drop du and -st, keep e -> i/ie shifts, and drop any ä-umlaut (Iss mehr Obst! Fahr vorsichtig!).',
        'For several friends, drop ihr, and use Verb + wir for suggesting things together (Kommt mit! Gehen wir!).',
      ],
      ne: [
        'तपाईं सँग अनुरोध गर्दा मूल भर्ब अगाडि र Sie पछाडि राख्नुहोस् (Sprechen Sie bitte langsam!)।',
        'एकजना साथीसँग du र -st हटाउनुहोस्, e -> i/ie राख्नुहोस् तर ä को थोप्ला हटाउनुहोस् (Iss mehr Obst! Fahr vorsichtig!)।',
        'धेरै साथीलाई ihr मात्र हटाउनुहोस्, र सँगै गरौँ भन्न भर्ब + wir राख्नुहोस् (Kommt mit! Gehen wir!)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Match the request to who you are talking to', ne: 'बोल्ने मान्छेअनुसार सही अनुरोध छान्नुहोस्' },
        instruction: {
          en: 'Tap the right Imperativ form for du, ihr, or Sie.',
          ne: 'du, ihr वा Sie अनुसार सही Imperativ रूप छान्नुहोस्।',
        },
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Zu Frau Weber (Sie):',
          before: '',
          options: ['Kommen Sie', 'Komm'],
          circled: 'Kommen Sie',
          after: 'bitte rein!',
        },
        slashItems: [
          {
            id: '030-s1',
            speakerA: 'Zu deinem Freund Jonas (du):',
            before: '',
            options: ['Fahr', 'Fähr'],
            correct: 'Fahr',
            after: 'bitte vorsichtig!',
          },
          {
            id: '030-s2',
            speakerA: 'Zu deiner Freundin Lena (du):',
            before: '',
            options: ['Lies', 'Les'],
            correct: 'Lies',
            after: 'mal diese Nachricht!',
          },
          {
            id: '030-s3',
            speakerA: 'Zu deinen Freunden (ihr):',
            before: '',
            options: ['Seid', 'Sei'],
            correct: 'Seid',
            after: 'morgen bitte pünktlich!',
          },
          {
            id: '030-s4',
            speakerA: 'Zu Herrn Klein (Sie):',
            before: '',
            options: ['Seien Sie', 'Sind Sie'],
            correct: 'Seien Sie',
            after: 'bitte vorsichtig!',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Friendly tips to one friend (du)', ne: 'एकजना साथी (du) लाई सुझाव दिनुहोस्' },
        instruction: {
          en: 'Turn each cue into a natural du request.',
          ne: 'हरेक संकेतलाई स्वाभाविक du अनुरोधमा बदल्नुहोस्।',
        },
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'kommen (du) / bitte mit',
          answer: 'Komm bitte mit',
          after: '!',
        },
        transformItems: [
          {
            id: '030-t1',
            cue: 'warten (du) / kurz',
            accepted: ['Warte kurz', 'Warte bitte kurz'],
            displayAnswer: 'Warte kurz',
            after: '!',
          },
          {
            id: '030-t2',
            cue: 'essen (du) / mehr Obst',
            accepted: ['Iss mehr Obst'],
            displayAnswer: 'Iss mehr Obst',
            after: '!',
          },
          {
            id: '030-t3',
            cue: 'mitnehmen (du) / eine Jacke',
            accepted: ['Nimm eine Jacke mit'],
            displayAnswer: 'Nimm eine Jacke mit',
            after: '!',
          },
          {
            id: '030-t4',
            cue: 'anrufen (du) / mich später',
            accepted: ['Ruf mich später an', 'Ruf mich spaeter an', 'Rufe mich später an', 'Rufe mich spaeter an'],
            displayAnswer: 'Ruf mich später an',
            after: '!',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Group (ihr), formal (Sie) & together (wir)', ne: 'ihr, Sie र wir अनुरोध बनाउनुहोस्' },
        instruction: {
          en: 'Rewrite each cue with the matching ihr, Sie, or wir Imperativ.',
          ne: 'दिएको संकेतअनुसार ihr, Sie वा wir रूप लेख्नुहोस्।',
        },
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'gehen (wir) / ins Kino',
          answer: 'Gehen wir ins Kino',
          after: '!',
        },
        transformItems: [
          {
            id: '030-t5',
            cue: 'sprechen (Sie) / bitte langsam',
            accepted: ['Sprechen Sie bitte langsam', 'Bitte sprechen Sie langsam'],
            displayAnswer: 'Sprechen Sie bitte langsam',
            after: '!',
          },
          {
            id: '030-t6',
            cue: 'lesen (ihr) / den Text',
            accepted: ['Lest den Text'],
            displayAnswer: 'Lest den Text',
            after: '!',
          },
          {
            id: '030-t7',
            cue: 'machen (wir) / eine Pause',
            accepted: ['Machen wir eine Pause'],
            displayAnswer: 'Machen wir eine Pause',
            after: '!',
          },
          {
            id: '030-t8',
            cue: 'nehmen (Sie) / bitte Platz',
            accepted: ['Nehmen Sie bitte Platz', 'Bitte nehmen Sie Platz'],
            displayAnswer: 'Nehmen Sie bitte Platz',
            after: '!',
          },
        ],
      },
    ],
    yourTurn: {
      id: '030-own',
      cue: {
        en: 'Write one friendly German request, tip, or "let’s..." suggestion (for du, ihr, Sie, or wir).',
        ne: 'du, ihr, Sie वा wir प्रयोग गरेर एउटा नरम जर्मन अनुरोध वा सुझाव लेख्नुहोस्।',
      },
      example: 'Komm bitte heute Abend mit ins Café!',
      placeholder: {
        en: 'e.g. Komm bitte mit! / Nehmen Sie bitte Platz!',
        ne: 'जस्तै: Komm bitte mit! / Nehmen Sie bitte Platz!',
      },
      checkRule: {
        groups: [
          [
            '^(?:bitte\\s+|(?:[a-zäöüß]+(?:\\s+[a-zäöüß]+)?,\\s+))?(?:(?:komm|geh|fahr|mach|ruf|trink|schau|bleib|bring|schreib|frag|sag|schlaf|lern|kauf|h(?:[oö]|oe)r|zeig|steh|setz|f(?:[uü]|ue)ll|lass|pass|spiel|koch|hol|probier|schlie(?:ß|ss)|r(?:[aä]|ae)um|pack|putz|such|lauf|sing|tanz)(?:e|t)?|sprich|sprecht|nimm|nehmt|lies|lest|iss|esst|vergiss|vergesst|warte(?:t)?|arbeite(?:t)?|antworte(?:t)?|rede(?:t)?|finde(?:t)?|(?:[oö]|oe)ffne(?:t)?|sei(?:d)?|hilf|helft|gib|gebt|(?:kommen|gehen|sprechen|nehmen|lesen|essen|fahren|warten|machen|rufen|trinken|schauen|seien|bleiben|helfen|geben|bringen|schreiben|fragen|sagen|schlafen|lernen|kaufen|h(?:[oö]|oe)ren|zeigen|stehen|setzen|f(?:[uü]|ue)llen|lassen|passen|arbeiten|(?:[oö]|oe)ffnen|spielen|kochen|holen|probieren|schlie(?:ß|ss)en|r(?:[aä]|ae)umen|packen|putzen|suchen|laufen|singen|tanzen|vergessen|antworten|reden|finden)\\s+(?:sie|wir))(?:[.,!?;:\\s]|$)',
          ],
        ],
        minWords: 3,
        hint: {
          en: 'Start directly with the Imperativ verb (e.g. "Komm bitte mit!", "Lest den Text!", "Nehmen Sie Platz!", or "Gehen wir essen!").',
          ne: 'वाक्य सिधै Imperativ भर्बबाट सुरु गर्नुहोस् (जस्तै: "Komm bitte mit!", "Nehmen Sie Platz!", "Gehen wir essen!")।',
        },
        success: {
          en: 'Warm and crystal clear! Say it aloud with a friendly tone.',
          ne: 'एकदम नरम र स्पष्ट! मीठो टोनमा एकचोटि मुखले पनि भन्नुहोस्।',
        },
      },
    },
  },

  // ============================================================================
  // CHAPTER 031 — Modalverbähnliche Verben (lassen, gehen, sehen, hören) (A2)
  // ============================================================================
  {
    id: '031',
    number: 31,
    sectionId: 3,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Modalverbähnliche Verben (lassen, gehen, sehen, hören)',
    enTitle: "Helper-style verbs with no 'zu' at the end",
    neTitle: 'Modal जस्तै चल्ने भर्ब: lassen, gehen, sehen, hören',
    enSubtitle:
      "Use lassen ('have something done' / 'let'), gehen, bleiben, sehen, hören, and lernen in clean verb brackets.",
    neSubtitle:
      'lassen (गराउनु / दिनु), gehen, bleiben, sehen, hören सँग अन्त्यमा zu बिना मूल भर्ब राख्नुहोस्।',
    patternPreview:
      'Ich lasse mein Fahrrad reparieren. · Wir gehen essen. · Bleib bitte sitzen!',
    sourceRef: 'B-Grammatik §1.2.3',
    thumbScene: 'home-repair',
    searchTerms:
      "031 31 a2 modalverbähnliche verben (lassen, gehen, sehen, hören) helper-style verbs with no 'zu' at the end modal जस्तै चल्ने भर्ब: lassen, gehen, sehen, hören use lassen ('have something done' / 'let'), gehen, bleiben, sehen, hören, and lernen in clean verb brackets. lassen (गराउनु / दिनु), gehen, bleiben, sehen, hören सँग अन्त्यमा zu बिना मूल भर्ब राख्नुहोस्। ich lasse mein fahrrad reparieren. · wir gehen essen. · bleib bitte sitzen! b-grammatik §1.2.3",
    colorKey: {
      aLabel: {
        en: 'lassen (let / have done / leave)',
        ne: 'lassen (गराउनु / छोड्नु / दिनु)',
      },
      bLabel: {
        en: 'Base verb (no zu) & gehen / sehen / hören',
        ne: 'अन्त्यको मूल भर्ब (zu बिना) र gehen / sehen / hören',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'lassen + Infinitiv: machen lassen & erlauben',
          en: "Using lassen to 'have something done' or 'let someone do'",
          ne: 'अरूबाट काम गराउँदा वा अनुमति दिँदा lassen',
        },
        explain: {
          en: 'Pair lassen with a plain verb at the end (no zu!) to say you let someone do something, leave something somewhere, or have a pro do a job for you.',
          ne: 'कसैलाई केही गर्न दिनु, सामान कतै छोड्नु, वा अरूबाट काम गराउनु भन्न lassen सँग अन्त्यमा zu बिना मूल भर्ब राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'lasse',
                tone: 'a',
                arrow: { en: 'have it repaired', ne: 'अरूबाट मर्मत गराउँछु' },
                align: 'right',
              },
              { text: ' heute mein Fahrrad ' },
              {
                text: 'reparieren',
                tone: 'b',
                arrow: { en: 'plain verb, no zu', ne: 'zu बिना मूल भर्ब' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I am having my bicycle repaired today.',
              ne: 'म आज मेरो साइकल मर्मत गराउँदै छु।',
            },
          },
          {
            parts: [
              {
                text: 'Lass',
                tone: 'a',
                arrow: { en: 'let me ...', ne: 'मलाई ... देऊ' },
                align: 'right',
              },
              { text: ' mich bitte noch kurz ' },
              {
                text: 'schlafen',
                tone: 'b',
                arrow: { en: 'action at end', ne: 'अन्त्यमा मूल भर्ब' },
                align: 'left',
                pos: 'top',
              },
              { text: '!' },
            ],
            gloss: {
              en: 'Please let me sleep a little longer!',
              ne: 'मलाई अलि बेर सुत्न देऊ न!',
            },
          },
        ],
        scene: 'home-repair',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Present forms of lassen (watch du/er/sie/es: ä!)',
            ne: 'lassen का रूपहरू (du र er/sie/es मा ä आउँछ!)',
          },
          headers: [
            { label: { en: 'Subject', ne: 'सब्जेक्ट' } },
            { label: { en: 'lassen', ne: 'lassen (रूप)' }, tone: 'a' },
            { label: { en: 'Middle', ne: 'बीचमा' } },
            { label: { en: 'Base verb (End)', ne: 'मूल भर्ब (अन्त्य)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'ich' }, { text: 'lasse', tone: 'a' }, { text: 'mir die Haare' }, { text: 'schneiden.', tone: 'b' }],
            [{ text: 'du' }, { text: 'lässt', tone: 'a' }, { text: 'dein Handy' }, { text: 'prüfen.', tone: 'b' }],
            [{ text: 'er / sie' }, { text: 'lässt', tone: 'a' }, { text: 'die Tasche hier' }, { text: 'stehen.', tone: 'b' }],
            [{ text: 'wir / Sie' }, { text: 'lassen', tone: 'a' }, { text: 'das Auto' }, { text: 'waschen.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Nepali has dedicated "have done" verbs (कपाल काट्नु -> कपाल कटाउनु; मर्मत गर्नु -> मर्मत गराउनु). German uses lassen + plain verb for that exact job: "Haare schneiden lassen"!',
          ne: 'नेपालीमा काट्नु -> कटाउनु, मर्मत गर्नु -> मर्मत गराउनु भएजस्तै जर्मनमा अरूबाट काम गराउँदा lassen + मूल भर्ब लाग्छ (Haare schneiden lassen)! du lässt र er/sie/es lässt मा a -> ä हुने याद राख्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi ' },
              { text: 'lässt', tone: 'a' },
              { text: ' heute ihre Brille ' },
              { text: 'reparieren', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi is having her glasses repaired today.',
              ne: 'लक्ष्मी आज आफ्नो चस्मा मर्मत गराउँदै छिन्।',
            },
          },
          {
            parts: [
              { text: 'Jonas ' },
              { text: 'lässt', tone: 'a' },
              { text: ' sein Buch auf dem Tisch ' },
              { text: 'liegen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas leaves his book lying on the table.',
              ne: 'जोनस आफ्नो किताब टेबलमै छोडिदिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Die Eltern ' },
              { text: 'lassen', tone: 'a' },
              { text: ' die Kinder im Garten ' },
              { text: 'spielen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The parents let the children play in the garden.',
              ne: 'आमाबुबाले केटाकेटीहरूलाई बगैँचामा खेल्न दिनुहुन्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Dein Fahrrad sieht super aus! Hast du es selbst repariert?' }],
            gloss: {
              en: 'Your bike looks great! Did you repair it yourself?',
              ne: 'तिम्रो साइकल त दामी देखियो! आफैँले मर्मत गरेको हो?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein, ich ' },
              { text: 'lasse', tone: 'a' },
              { text: ' es immer in der Werkstatt ' },
              { text: 'reparieren', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'No, I always have it repaired at the workshop.',
              ne: 'अहँ, म सधैँ वर्कसपमा मर्मत गराउँछु।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Clever! Ich ' },
              { text: 'lasse', tone: 'a' },
              { text: ' dort nächste Woche auch meine Bremsen ' },
              { text: 'prüfen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Smart! I’ll have my brakes checked there next week too.',
              ne: 'बढिया! म पनि अर्को हप्ता मेरो ब्रेक त्यहीँ जाँच गराउँछु।',
            },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'gehen, bleiben, sehen, hören, lernen (ohne zu)',
          en: "Other helper-style verbs that take a plain verb with zero 'zu'",
          ne: 'zu बिना नै मूल भर्ब लिने अरू भर्बहरू',
        },
        explain: {
          en: 'Movement verbs (gehen, fahren), bleiben, lernen, helfen, and sense verbs (sehen, hören) connect directly to a plain verb at the end — no zu!',
          ne: 'gehen, fahren, bleiben, lernen, helfen अनि sehen, hören सँग अन्त्यको भर्बअगाडि zu नलगाई सिधै मूल भर्ब राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wir ' },
              {
                text: 'gehen',
                tone: 'b',
                arrow: { en: 'helper-style verb', ne: 'Modal जस्तै भर्ब' },
                align: 'right',
              },
              { text: ' heute Abend zusammen ' },
              {
                text: 'essen',
                tone: 'b',
                arrow: { en: "zero 'zu' needed", ne: 'zu चाहिँदैन' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We are going out to eat together tonight.',
              ne: 'हामी आज बेलुका सँगै खाना खान जाँदै छौँ।',
            },
          },
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'höre',
                tone: 'b',
                arrow: { en: 'sense verb', ne: 'हेर्ने/सुन्ने भर्ब' },
                align: 'right',
              },
              { text: ' Lena im Nebenzimmer ' },
              {
                text: 'singen',
                tone: 'b',
                arrow: { en: 'plain verb at end', ne: 'अन्त्यमा मूल भर्ब' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I hear Lena singing in the next room.',
              ne: 'म अर्को कोठामा लेनाले गीत गाएको सुन्दै छु।',
            },
          },
        ],
        scene: 'restaurant-table',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Three everyday groups that skip "zu"',
            ne: 'zu नलाग्ने तीनवटा दैनिक समूह',
          },
          headers: [
            { label: { en: 'Group', ne: 'समूह' } },
            { label: { en: 'Verbs', ne: 'भर्बहरू' }, tone: 'b' },
            { label: { en: 'Natural example', ne: 'स्वाभाविक उदाहरण' } },
          ],
          rows: [
            [{ text: 'Go / stay' }, { text: 'gehen · fahren · bleiben', tone: 'b' }, { text: 'Bleib bitte sitzen!' }],
            [{ text: 'See / hear' }, { text: 'sehen · hören', tone: 'b' }, { text: 'Ich sehe den Bus kommen.' }],
            [{ text: 'Learn / help' }, { text: 'lernen · helfen', tone: 'b' }, { text: 'Sie lernt schwimmen.' }],
          ],
        },
        memo: {
          en: 'Skip "zu" with these verbs! Say "Wir gehen einkaufen" and "Bleib bitte sitzen!", not "Wir gehen zu einkaufen" or "Bleib zu sitzen!"',
          ne: 'यी भर्बहरूसँग zu नलगाउनुहोस्! "Wir gehen einkaufen" र "Bleib bitte sitzen!" भन्नुहोस्, "Wir gehen zu einkaufen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Tobias ' },
              { text: 'lernt', tone: 'b' },
              { text: ' gerade Auto ' },
              { text: 'fahren', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Tobias is learning to drive right now.',
              ne: 'तोबियास अहिले गाडी चलाउन सिक्दै छ।',
            },
          },
          {
            parts: [
              { text: 'Ich ' },
              { text: 'sehe', tone: 'b' },
              { text: ' den Bus schon ' },
              { text: 'kommen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'I can already see the bus coming.',
              ne: 'बस आइरहेको म देख्दै छु।',
            },
          },
          {
            parts: [
              { text: 'Hilfst', tone: 'b' },
              { text: ' du mir die Kisten ' },
              { text: 'tragen', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Will you help me carry the boxes?',
              ne: 'तिमी मलाई यी बाकस बोक्न सघाउँछौ?',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Hast du Lust? Wir ' },
              { text: 'gehen', tone: 'b' },
              { text: ' nach dem Kurs etwas ' },
              { text: 'essen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Feel like joining? We’re going out to eat after class.',
              ne: 'तिमीलाई मन छ? क्लासपछि हामी केही खान जाँदै छौँ।',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Gern! ' },
              { text: 'Bleib', tone: 'b' },
              { text: ' kurz ' },
              { text: 'sitzen', tone: 'b' },
              { text: ', ich hole nur meine Jacke.' },
            ],
            gloss: {
              en: 'Gladly! Stay seated a moment, I’ll just grab my jacket.',
              ne: 'हुन्छ नि! एकछिन बसिराख है, म ज्याकेट मात्र लिएर आउँछु।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Klar — ich ' },
              { text: 'sehe', tone: 'b' },
              { text: ' Jonas auch schon ' },
              { text: 'kommen', tone: 'b' },
              { text: '!' },
            ],
            gloss: {
              en: 'Sure — I can see Jonas coming already too!',
              ne: 'हुन्छ — जोनस पनि आइरहेको देख्दै छु!',
            },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Im Perfekt: doppelter Infinitiv bei lassen, sehen, hören',
          en: 'The spoken-past shortcut: two base verbs at the end',
          ne: 'बोलचालको विगत (Perfekt) मा अन्त्यमा दुइटा मूल भर्ब',
        },
        explain: {
          en: 'In the spoken past with another verb, lassen, sehen, and hören skip ge- and line up as two base verbs at the end — while lernen, gehen, and bleiben keep their normal past forms.',
          ne: 'बोलचालको विगत (Perfekt) मा अर्को भर्बसँग आउँदा lassen, sehen र hören मा ge- नलागी अन्त्यमा दुइटा मूल भर्ब बस्छन्, तर lernen, gehen र bleiben मा सामान्य ge- रूप आउँछ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich ' },
              {
                text: 'habe',
                tone: 'a',
                arrow: { en: 'uses haben', ne: 'haben लाग्छ' },
                align: 'right',
              },
              { text: ' mein Fahrrad ' },
              {
                text: 'reparieren lassen',
                tone: 'a',
                arrow: { en: 'two plain verbs!', ne: 'दुइटा मूल भर्ब!' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I had my bicycle repaired.',
              ne: 'मैले मेरो साइकल मर्मत गराएँ।',
            },
          },
          {
            parts: [
              { text: 'Hannah ' },
              {
                text: 'hat',
                tone: 'b',
                arrow: { en: 'normal past form', ne: 'सामान्य विगत रूप' },
                align: 'right',
              },
              { text: ' letztes Jahr ' },
              {
                text: 'schwimmen gelernt',
                tone: 'b',
                arrow: { en: 'lernen keeps ge-', ne: 'lernen मा ge- रहन्छ' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Hannah learned to swim last year.',
              ne: 'हानाले पोहोर पौडी खेल्न सिकिन्।',
            },
          },
        ],
        scene: 'afternoon-park',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Double infinitive (lassen/sehen/hören) vs. normal Perfekt',
            ne: 'दुइटा मूल भर्ब (lassen/sehen/hören) र सामान्य Perfekt',
          },
          headers: [
            { label: { en: 'Verb', ne: 'भर्ब' } },
            { label: { en: 'Present', ne: 'अहिले' } },
            { label: { en: 'Spoken past (Perfekt)', ne: 'विगत (Perfekt)' } },
          ],
          rows: [
            [{ text: 'lassen', tone: 'a' }, { text: 'Ich lasse es prüfen.' }, { text: 'Ich habe es prüfen lassen.', tone: 'a' }],
            [{ text: 'sehen / hören', tone: 'a' }, { text: 'Ich höre ihn singen.' }, { text: 'Ich habe ihn singen hören.', tone: 'a' }],
            [{ text: 'lernen', tone: 'b' }, { text: 'Sie lernt kochen.' }, { text: 'Sie hat kochen gelernt.', tone: 'b' }],
            [{ text: 'bleiben', tone: 'b' }, { text: 'Er bleibt sitzen.' }, { text: 'Er ist sitzen geblieben.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'With a second verb, say "Ich habe mir die Haare schneiden lassen", not "Ich habe mir die Haare schneiden gelassen." Only use gelassen when lassen stands alone.',
          ne: 'अर्को भर्ब सँगै छ भने "Ich habe mir die Haare schneiden lassen" भन्नुहोस्, "schneiden gelassen" नभन्नुहोस्। lassen एक्लै आउँदा मात्र gelassen हुन्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi ' },
              { text: 'hat', tone: 'a' },
              { text: ' gestern ihren Pass ' },
              { text: 'kopieren lassen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi had her passport copied yesterday.',
              ne: 'लक्ष्मीले हिजो आफ्नो पासपोर्ट फोटोकपी गराइन्।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              { text: 'haben', tone: 'a' },
              { text: ' ihn schon von Weitem ' },
              { text: 'kommen sehen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'We saw him coming from far away.',
              ne: 'हामीले ऊ टाढैबाट आइरहेको देख्यौँ।',
            },
          },
          {
            parts: [
              { text: 'Lukas ' },
              { text: 'ist', tone: 'b' },
              { text: ' am Sonntag lange im Bett ' },
              { text: 'liegen geblieben', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lukas stayed lying in bed late on Sunday.',
              ne: 'लुकास आइतबार अबेरसम्म ओछ्यानमै सुतिरह्यो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Oh, neue Frisur! Sieht richtig gut aus!' }],
            gloss: {
              en: 'Oh, new haircut! Looks really good!',
              ne: 'आहा, नयाँ हेयरकट! एकदम सुहायो!',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Danke! Ich ' },
              { text: 'habe', tone: 'a' },
              { text: ' mir gestern in der Stadt die Haare ' },
              { text: 'schneiden lassen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Thanks! I got my hair cut downtown yesterday.',
              ne: 'धन्यवाद! मैले हिजो सहरमा कपाल कटाएँ।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Cool! Bist du danach noch etwas ' },
              { text: 'essen gegangen', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Cool! Did you go grab something to eat afterwards?',
              ne: 'रमाइलो! अनि त्यसपछि केही खान पनि गयौ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, in einem kleinen Café! Ich bin dort noch lange ' },
              { text: 'sitzen geblieben', tone: 'b' },
              { text: ' und habe Tee getrunken.' },
            ],
            gloss: {
              en: 'Yes, at a little café! I stayed seated there for a long time and drank tea.',
              ne: 'अँ, एउटा सानो क्याफेमा! म त्यहाँ अझै धेरै बेर बसेर चिया खाएँ।',
            },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use lassen plus a plain verb at the end for letting someone act or having a pro do something (Ich lasse mein Fahrrad reparieren).',
        'Pair gehen, bleiben, sehen, hören, lernen, and helfen straight with a base verb and zero zu (Wir gehen essen).',
        'In spoken past with a second verb, lassen, sehen, and hören form a double base verb at the end (Ich habe das Auto waschen lassen).',
      ],
      ne: [
        'कसैलाई काम गर्न दिनु वा अरूबाट काम गराउनु भन्न lassen सँग अन्त्यमा मूल भर्ब राख्नुहोस् (Ich lasse mein Fahrrad reparieren)।',
        'gehen, bleiben, sehen, hören, lernen र helfen सँग अन्त्यमा zu बिना सिधै मूल भर्ब आउँछ (Wir gehen essen)।',
        'बोलचालको विगतमा अर्को भर्बसँग आउँदा lassen, sehen र hören मा अन्त्यमा दुइटा मूल भर्ब बस्छन् (Ich habe das Auto waschen lassen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Spot the right form & skip "zu"', ne: 'सही रूप छान्नुहोस् र zu नराख्नुहोस्' },
        instruction: {
          en: 'Tap the right verb form for each bracket.',
          ne: 'हरेक वाक्यमा मिल्ने सही रूप छान्नुहोस्।',
        },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Lakshmi',
          options: ['lässt', 'lasst'],
          circled: 'lässt',
          after: 'heute ihr Fahrrad reparieren.',
        },
        slashItems: [
          { id: '031-s1', before: 'Wir gehen heute Abend zusammen', options: ['essen', 'zu essen'], correct: 'essen', after: '.' },
          { id: '031-s2', before: 'Jonas', options: ['lässt', 'lasst'], correct: 'lässt', after: 'seine Brille im Laden prüfen.' },
          { id: '031-s3', before: 'Ich höre meine Nachbarin im Garten', options: ['singen', 'zu singen'], correct: 'singen', after: '.' },
          { id: '031-s4', before: 'Bleib bitte noch fünf Minuten', options: ['sitzen', 'zu sitzen'], correct: 'sitzen', after: '!' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Build clean no-zu brackets', ne: 'zu बिनाका सफा फ्रेम बनाउनुहोस्' },
        instruction: {
          en: 'Conjugate the helper-style verb in slot 2 and keep the second verb plain at the end.',
          ne: 'पहिलो भर्ब दोस्रो ठाउँमा र अर्को भर्ब अन्त्यमा मूल रूपमै लेख्नुहोस्।',
        },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich',
          cue: 'lassen / mein Handy prüfen',
          answer: 'lasse mein Handy prüfen',
          after: '.',
        },
        transformItems: [
          {
            id: '031-t1',
            before: 'Hannah',
            cue: 'lassen / ihr Fahrrad reparieren',
            accepted: ['lässt ihr Fahrrad reparieren', 'laesst ihr Fahrrad reparieren'],
            displayAnswer: 'lässt ihr Fahrrad reparieren',
            after: '.',
          },
          {
            id: '031-t2',
            before: 'Wir',
            cue: 'gehen / am Samstag einkaufen',
            accepted: ['gehen am Samstag einkaufen'],
            displayAnswer: 'gehen am Samstag einkaufen',
            after: '.',
          },
          {
            id: '031-t3',
            before: 'Lakshmi',
            cue: 'lernen / jetzt schwimmen',
            accepted: ['lernt jetzt schwimmen'],
            displayAnswer: 'lernt jetzt schwimmen',
            after: '.',
          },
          {
            id: '031-t4',
            before: 'Ich',
            cue: 'sehen / den Bus kommen',
            accepted: ['sehe den Bus kommen'],
            displayAnswer: 'sehe den Bus kommen',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Spoken past: double base verb or ge-?', ne: 'विगतमा दुइटा मूल भर्ब कि ge-?' },
        instruction: {
          en: 'Choose the right ending for each Perfekt sentence.',
          ne: 'हरेक Perfekt वाक्यको अन्त्यमा मिल्ने सही रूप छान्नुहोस्।',
        },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich habe mein Fahrrad reparieren',
          options: ['lassen', 'gelassen'],
          circled: 'lassen',
          after: '.',
        },
        slashItems: [
          {
            id: '031-s5',
            before: 'Lena hat sich gestern die Haare schneiden',
            options: ['lassen', 'gelassen'],
            correct: 'lassen',
            after: '.',
          },
          {
            id: '031-s6',
            before: 'Tobias hat schon als Kind schwimmen',
            options: ['gelernt', 'lernen'],
            correct: 'gelernt',
            after: '.',
          },
          {
            id: '031-s7',
            before: 'Hannah ist am Sonntag lange liegen',
            options: ['geblieben', 'bleiben'],
            correct: 'geblieben',
            after: '.',
          },
          {
            id: '031-s8',
            before: 'Wir haben das Auto gestern waschen',
            options: ['lassen', 'gelassen'],
            correct: 'lassen',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '031-own',
      cue: {
        en: 'Write one short German sentence with lassen, gehen, bleiben, lernen, sehen, or hören plus a plain verb at the end.',
        ne: 'lassen, gehen, bleiben, lernen, sehen वा hören सँग अन्त्यमा मूल भर्ब राखेर एउटा छोटो जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich lasse morgen mein Fahrrad reparieren.',
      placeholder: {
        en: 'e.g. Ich lasse mein Fahrrad reparieren. / Wir gehen essen.',
        ne: 'जस्तै: Ich lasse mein Fahrrad reparieren. / Wir gehen essen.',
      },
      checkRule: {
        groups: [
          [
            '(?:^|\\s)(?:lasse|l(?:[aä]|ae)sst|lassen|lasst|lass|gehe|gehst|geht|gehen|geh|bleibe|bleibst|bleibt|bleiben|bleib|lerne|lernst|lernt|lernen|sehe|siehst|sieht|sehen|h(?:[oö]|oe)re|h(?:[oö]|oe)rst|h(?:[oö]|oe)rt|h(?:[oö]|oe)ren|helfe|hilfst|hilft|helfen|fahre|f(?:[aä]|ae)hrst|f(?:[aä]|ae)hrt|fahren)(?:[.,!?;:\\s]|$)',
          ],
          [
            '^(?!.*\\bzu\\s+(?:essen|trinken|sitzen|stehen|liegen|schlafen|kommen|gehen|fahren|kaufen|einkaufen|schwimmen|singen|spielen|lernen|reparieren|waschen|schneiden|pr(?:[uü]|ue)fen|tragen|kochen|arbeiten|laufen|tanzen)\\b).*?(?:^|\\s)(?<!\\b(?:nach|in|im|am|zum|beim|vom|ins|ans|mit|bei|von|aus|zu|f(?:[uü]|ue)r|an|auf|vor|hinter|neben|unter|(?:[uü]|ue)ber|meinen|deinen|seinen|ihren|unseren|euren|den|einen|keinen|diesen|guten|neuen|alten)\\s)(?:[a-zäöüß]{3,}(?:en|ern|eln)|(?:[uü]|ue)ben|sein|tun)(?:[.,!?;:]|\\s+(?:und|aber|oder|denn)\\b|\\s*$)',
          ],
        ],
        minWords: 3,
        hint: {
          en: 'Use lassen, gehen, bleiben, lernen, sehen, or hören with a plain -en verb at the end (no zu!).',
          ne: 'lassen, gehen, bleiben, lernen, sehen वा hören सँग अन्त्यमा zu बिना मूल भर्ब राख्नुहोस्।',
        },
        success: {
          en: 'Smooth A2 German! That clean no-zu bracket sounds effortless.',
          ne: 'एकदम सलल बग्ने A2 जर्मन! zu बिनाको यो फ्रेम एकदम स्वाभाविक सुनियो।',
        },
      },
    },
  },

  // ============================================================================
  // CHAPTER 032 — Satznegation, Teilnegation & nicht ... sondern (A2)
  // ============================================================================
  {
    id: '032',
    number: 32,
    sectionId: 3,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Satznegation, Teilnegation & nicht ... sondern',
    enTitle: "Where 'nicht' sits — and correcting with 'sondern'",
    neTitle: 'वाक्यमा nicht कहाँ राख्ने? र nicht ... sondern को प्रयोग',
    enSubtitle:
      'Put nicht in the natural spot to cancel a whole sentence vs. one specific word, and correct with sondern.',
    neSubtitle:
      'पूरै वाक्य वा एउटा मात्र शब्द काट्न nicht सही ठाउँमा राख्नुहोस्, र सच्याउन sondern चलाउनुहोस्।',
    patternPreview:
      'Ich fahre morgen nicht nach Berlin. · Nicht heute, sondern morgen!',
    sourceRef: 'A-Grammatik §7.3.1, §7.3.2, B-Grammatik §7.4',
    thumbScene: 'thinking-pause',
    searchTerms:
      "032 32 a2 satznegation, teilnegation & nicht ... sondern where 'nicht' sits — and correcting with 'sondern' वाक्यमा nicht कहाँ राख्ने? र nicht ... sondern को प्रयोग put nicht in the natural spot to cancel a whole sentence vs. one specific word, and correct with sondern. पूरै वाक्य वा एउटा मात्र शब्द काट्न nicht सही ठाउँमा राख्नुहोस्, र सच्याउन sondern चलाउनुहोस्। ich fahre morgen nicht nach berlin. · nicht heute, sondern morgen! a-grammatik §7.3.1, §7.3.2, b-grammatik §7.4",
    colorKey: {
      aLabel: {
        en: 'Whole-sentence nicht (near the end)',
        ne: 'पूरै वाक्य काट्ने nicht (अन्त्यतिर)',
      },
      bLabel: {
        en: 'Spotlight nicht + sondern correction',
        ne: 'एउटा शब्द काट्ने nicht + sondern',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Satznegation: nicht vor dem Ende-Block',
          en: "Whole-sentence 'nicht' hugs the end block",
          ne: 'पूरै वाक्य काट्दा nicht अन्त्यको भागअगाडि बस्छ',
        },
        explain: {
          en: 'To negate a whole sentence, put nicht right BEFORE the right bracket (prefix or second verb), adjectives, or fixed places.',
          ne: 'पूरै वाक्य नेगेटिभ बनाउँदा nicht अन्त्यको प्रिफिक्स वा दोस्रो भर्ब, एड्जेक्टिभ, वा फिक्स ठाउँभन्दा ठ्याक्कै अगाडि बस्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich rufe dich heute Abend ' },
              {
                text: 'nicht',
                tone: 'a',
                arrow: { en: 'right before prefix', ne: 'प्रिफिक्सभन्दा अगाडि' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'an',
                tone: 'a',
                arrow: { en: 'right bracket', ne: 'अन्त्यको भाग' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I am not calling you tonight.',
              ne: 'म आज बेलुका तिमीलाई फोन गर्दिनँ।',
            },
          },
          {
            parts: [
              { text: 'Das Hotel ist ' },
              {
                text: 'nicht',
                tone: 'a',
                arrow: { en: 'before adjective', ne: 'एड्जेक्टिभअगाडि' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'teuer',
                tone: 'a',
                arrow: { en: 'describing word', ne: 'वर्णन गर्ने शब्द' },
                align: 'left',
                pos: 'top',
              },
              { text: ', aber es liegt ' },
              { text: 'nicht', tone: 'a' },
              { text: ' im Zentrum.' },
            ],
            gloss: {
              en: 'The hotel is not expensive, but it is not in the city center.',
              ne: 'यो होटल महँगो छैन, तर सहरको केन्द्रमा पर्दैन।',
            },
          },
        ],
        scene: 'thinking-pause',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Where whole-sentence nicht naturally lands',
            ne: 'पूरै वाक्य काट्दा nicht कहाँ बस्छ',
          },
          headers: [
            { label: { en: 'What follows nicht', ne: 'nicht पछि आउने कुरा' } },
            { label: { en: 'Natural German', ne: 'स्वाभाविक जर्मन' }, tone: 'a' },
            { label: { en: 'Rule', ne: 'नियम' } },
          ],
          rows: [
            [{ text: 'Prefix / 2nd verb' }, { text: 'Ich komme heute nicht mit.', tone: 'a' }, { text: 'BEFORE right bracket' }],
            [{ text: 'Adjective' }, { text: 'Der Kaffee ist nicht heiß.', tone: 'a' }, { text: 'BEFORE adjective' }],
            [{ text: 'Place / direction' }, { text: 'Wir fahren morgen nicht nach Bonn.', tone: 'a' }, { text: 'BEFORE place' }],
            [{ text: 'Simple verb only' }, { text: 'Jonas schläft noch nicht.', tone: 'a' }, { text: 'at the very end' }],
          ],
        },
        memo: {
          en: 'Picture a magnet pulling nicht toward the end of the sentence — it stops right in front of anything tightly linked to the verb (prefix, second verb, adjective, or place).',
          ne: 'nicht लाई वाक्यको अन्त्यतिर तानिने चुम्बकजस्तै सोच्नुहोस् — यो अन्त्यको प्रिफिक्स, दोस्रो भर्ब, एड्जेक्टिभ वा ठाउँभन्दा ठ्याक्कै अगाडि गएर अडिन्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi kann heute leider ' },
              { text: 'nicht', tone: 'a' },
              { text: ' ' },
              { text: 'kommen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi sadly cannot come today.',
              ne: 'लक्ष्मी आज आउन सक्दिनन्।',
            },
          },
          {
            parts: [
              { text: 'Wir wohnen ' },
              { text: 'nicht', tone: 'a' },
              { text: ' ' },
              { text: 'in Berlin', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'We do not live in Berlin.',
              ne: 'हामी बर्लिनमा बस्दैनौँ।',
            },
          },
          {
            parts: [
              { text: 'Das Wetter ist heute ' },
              { text: 'nicht', tone: 'a' },
              { text: ' ' },
              { text: 'kalt', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The weather is not cold today.',
              ne: 'आज मौसम चिसो छैन।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Kommst du heute Abend mit ins Kino?' }],
            gloss: {
              en: 'Are you coming to the cinema tonight?',
              ne: 'तिमी आज बेलुका सिनेमा हेर्न सँगै आउँछौ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Tut mir leid, ich habe noch Arbeit und kann ' },
              { text: 'nicht', tone: 'a' },
              { text: ' ' },
              { text: 'mitkommen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'I’m sorry, I still have work and cannot come along.',
              ne: 'माफ गर है, मेरो अझै काम बाँकी छ र सँगै आउन सक्दिनँ।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Kein Problem, das ist ' },
              { text: 'nicht', tone: 'a' },
              { text: ' ' },
              { text: 'schlimm', tone: 'a' },
              { text: '!' },
            ],
            gloss: {
              en: 'No problem, that’s not a big deal!',
              ne: 'केही छैन, त्यस्तो ठूलो कुरा होइन!',
            },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'nicht NACH Zeit und bekannten Objekten',
          en: "'nicht' sits AFTER time words and definite objects",
          ne: 'समय र चिनिसकेको अब्जेक्टभन्दा पछाडि nicht',
        },
        explain: {
          en: 'When there is no right bracket or place at the end, pronouns, definite objects (das Auto, die E-Mail), and time words (heute, morgen) go BEFORE nicht.',
          ne: 'प्रोनाउन (ihn, sie), तोकिएको अब्जेक्ट (das Auto, die E-Mail) र समय जनाउने शब्द (heute, morgen) पहिले आउँछन्, अनि बल्ल nicht आउँछ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich kaufe ' },
              {
                text: 'das Auto heute',
                tone: 'a',
                arrow: { en: 'object + time first', ne: 'अब्जेक्ट + समय पहिले' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'nicht',
                tone: 'a',
                arrow: { en: 'nicht goes last', ne: 'nicht अन्त्यमा' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I am not buying the car today.',
              ne: 'म आज त्यो गाडी किन्दिनँ।',
            },
          },
          {
            parts: [
              { text: 'Frau Weber beantwortet ' },
              {
                text: 'die E-Mail',
                tone: 'a',
                arrow: { en: 'definite object first', ne: 'तोकिएको नाउन पहिले' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'nicht',
                tone: 'a',
                arrow: { en: 'after the object', ne: 'अब्जेक्टपछि' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Ms. Weber is not answering the email.',
              ne: 'श्रीमती वेबर त्यो इमेलको जवाफ दिनुहुन्न।',
            },
          },
        ],
        scene: 'texting-email',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Definite objects, pronouns, and time come BEFORE nicht',
            ne: 'अब्जेक्ट, प्रोनाउन र समय पहिले, अनि nicht',
          },
          headers: [
            { label: { en: 'Subject + Verb', ne: 'सब्जेक्ट + भर्ब' } },
            { label: { en: 'Object / Pronoun', ne: 'अब्जेक्ट / प्रोनाउन' } },
            { label: { en: 'Time', ne: 'समय' } },
            { label: { en: 'nicht', ne: 'nicht (अन्त्यमा)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Ich kenne' }, { text: 'den Mann' }, { text: '—' }, { text: 'nicht.', tone: 'a' }],
            [{ text: 'Ich sehe' }, { text: 'ihn' }, { text: 'heute' }, { text: 'nicht.', tone: 'a' }],
            [{ text: 'Lena liest' }, { text: 'die Nachricht' }, { text: 'jetzt' }, { text: 'nicht.', tone: 'a' }],
            [{ text: 'Wir treffen' }, { text: 'uns' }, { text: 'morgen' }, { text: 'nicht.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Unlike English "I do not know him", German puts the object first! Say "Ich kenne ihn nicht" and "Ich kaufe das Auto heute nicht", not "Ich nicht kenne ihn."',
          ne: 'अङ्ग्रेजीजस्तो भर्बअगाडि nicht नराख्नुहोस्! "Ich kenne ihn nicht" र "Ich kaufe das Auto heute nicht" भन्नुहोस्, "Ich nicht kenne ihn" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ich verstehe ' },
              { text: 'dieses Wort', tone: 'a' },
              { text: ' ' },
              { text: 'nicht', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'I do not understand this word.',
              ne: 'म यो शब्द बुझ्दिनँ।',
            },
          },
          {
            parts: [
              { text: 'Tobias arbeitet ' },
              { text: 'am Montag', tone: 'a' },
              { text: ' ' },
              { text: 'nicht', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Tobias does not work on Monday.',
              ne: 'तोबियास सोमबार काम गर्दैन।',
            },
          },
          {
            parts: [
              { text: 'Wir besuchen ' },
              { text: 'ihn heute', tone: 'a' },
              { text: ' ' },
              { text: 'nicht', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'We are not visiting him today.',
              ne: 'हामी आज उसलाई भेट्न जाँदैनौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Kennst du den neuen Nachbarn schon?' }],
            gloss: {
              en: 'Do you already know the new neighbor?',
              ne: 'नयाँ छिमेकीलाई चिनिसक्यौ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein, ich kenne ' },
              { text: 'ihn', tone: 'a' },
              { text: ' noch ' },
              { text: 'nicht', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'No, I don’t know him yet.',
              ne: 'अहँ, मैले उहाँलाई अझै चिनेको छैन।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Ich sehe ' },
              { text: 'ihn heute', tone: 'a' },
              { text: ' auch ' },
              { text: 'nicht', tone: 'a' },
              { text: ' — vielleicht ist er verreist.' },
            ],
            gloss: {
              en: 'I don’t see him today either — maybe he’s out of town.',
              ne: 'आज मैले पनि देखेको छैन — कतै बाहिर जानुभएको होला।',
            },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Teilnegation: nicht ... sondern',
          en: "Spotlight one word with 'nicht', then correct with 'sondern'",
          ne: 'एउटा शब्द मात्र काट्ने (nicht) र सच्याउने (sondern)',
        },
        explain: {
          en: 'To negate ONE specific piece of a sentence, put nicht right before that exact piece and give the right replacement with sondern.',
          ne: 'पूरै वाक्य होइन, एउटा मात्र शब्द काट्न त्यो शब्दभन्दा ठ्याक्कै अगाडि nicht राख्नुहोस् र सही कुरा भन्न sondern चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich fahre ' },
              {
                text: 'nicht mit dem Bus',
                tone: 'b',
                arrow: { en: 'cancels just the bus', ne: 'बस मात्र काट्यो' },
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'sondern mit dem Zug',
                tone: 'b',
                arrow: { en: 'gives replacement', ne: 'सही विकल्प दियो' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I am not going by bus, but by train.',
              ne: 'म बसमा होइन, रेलमा जाँदै छु।',
            },
          },
          {
            parts: [
              { text: 'Wir fahren ' },
              {
                text: 'nicht heute',
                tone: 'b',
                arrow: { en: 'spotlights time', ne: 'समय मात्र काट्यो' },
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'sondern morgen',
                tone: 'b',
                arrow: { en: "never 'aber' here!", ne: 'यहाँ aber हुँदैन!' },
                align: 'left',
                pos: 'top',
              },
              { text: ' nach München.' },
            ],
            gloss: {
              en: 'We are not going to Munich today, but tomorrow.',
              ne: 'हामी म्युनिख आज होइन, भोलि जाँदै छौँ।',
            },
          },
        ],
        scene: 'apology-spill',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Reject one detail with nicht / kein-, replace it with sondern',
            ne: 'एउटा कुरा काट्ने (nicht / kein-) र सही विकल्प दिने (sondern)',
          },
          headers: [
            { label: { en: 'Rejected piece', ne: 'काटिएको भाग' }, tone: 'b' },
            { label: { en: 'Replacement with sondern', ne: 'sondern सहितको सही भाग' }, tone: 'b' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'nicht heute,', tone: 'b' }, { text: 'sondern morgen!', tone: 'b' }, { text: 'not today, rather tomorrow' }],
            [{ text: 'nicht mit dem Bus,', tone: 'b' }, { text: 'sondern mit dem Zug.', tone: 'b' }, { text: 'not by bus, rather by train' }],
            [{ text: 'nicht Jonas,', tone: 'b' }, { text: 'sondern Lakshmi.', tone: 'b' }, { text: 'not Jonas, rather Lakshmi' }],
            [{ text: 'keinen Kaffee,', tone: 'b' }, { text: 'sondern Tee.', tone: 'b' }, { text: 'no coffee, rather tea' }],
          ],
        },
        memo: {
          en: 'Nepali puts होइन right after the word you reject (आज होइन, भोलि!). German puts nicht right BEFORE that word and corrects with sondern — never aber! Say "Nicht heute, sondern morgen", not "Nicht heute, aber morgen."',
          ne: 'नेपालीमा काट्ने शब्दपछि होइन आउँछ (आज होइन, भोलि!), तर जर्मनमा त्यो शब्दभन्दा अगाडि nicht आउँछ र सच्याउन सधैँ sondern लाग्छ — aber होइन! "Nicht heute, sondern morgen" भन्नुहोस्, "Nicht heute, aber morgen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi wohnt ' },
              { text: 'nicht in Bonn', tone: 'b' },
              { text: ', ' },
              { text: 'sondern in Köln', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi does not live in Bonn, but in Cologne.',
              ne: 'लक्ष्मी बोनमा होइन, कोलोनमा बस्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Der Kurs beginnt ' },
              { text: 'nicht um acht', tone: 'b' },
              { text: ', ' },
              { text: 'sondern um neun', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The course starts not at eight, but at nine.',
              ne: 'क्लास आठ बजे होइन, नौ बजे सुरु हुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Ich habe ' },
              { text: 'keinen Hund', tone: 'b' },
              { text: ', ' },
              { text: 'sondern eine Katze', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: "I don't have a dog, but a cat.",
              ne: 'मसँग कुकुर होइन, बिरालो छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Fahrt ihr heute nach Hamburg?' }],
            gloss: {
              en: 'Are you going to Hamburg today?',
              ne: 'तिमीहरू आज ह्याम्बर्ग जाँदै छौ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein, wir fahren ' },
              { text: 'nicht heute', tone: 'b' },
              { text: ', ' },
              { text: 'sondern erst am Freitag', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'No, we’re not going today — not until Friday.',
              ne: 'अहँ, हामी आज होइन, शुक्रबार मात्र जाँदै छौँ।',
            },
          },
          {
            speaker: 'A',
            parts: [{ text: 'Aha! Und fahrt ihr mit dem Auto?' }],
            gloss: {
              en: 'Aha! And are you going by car?',
              ne: 'ए! अनि गाडीमा जान्छौ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein, ' },
              { text: 'nicht mit dem Auto', tone: 'b' },
              { text: ', ' },
              { text: 'sondern mit dem Zug', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'No, not by car, but by train.',
              ne: 'अहँ, गाडीमा होइन, रेलमा जान्छौँ।',
            },
          },
        ],
      },
    ],
    recap: {
      en: [
        'For whole-sentence negation, place nicht right before a split prefix, second verb, adjective, or fixed place (Ich rufe dich nicht an).',
        'Let definite objects, pronouns, and time words come before whole-sentence nicht (Ich kaufe das Auto heute nicht).',
        'To spotlight and correct one piece, put nicht right before it and follow with sondern instead of aber (Nicht heute, sondern morgen).',
      ],
      ne: [
        'पूरै वाक्य काट्दा nicht अन्त्यको प्रिफिक्स, दोस्रो भर्ब, एड्जेक्टिभ वा ठाउँभन्दा ठ्याक्कै अगाडि राख्नुहोस् (Ich rufe dich nicht an)।',
        'तोकिएको अब्जेक्ट, प्रोनाउन र समय जनाउने शब्द पहिले राखेर बल्ल nicht राख्नुहोस् (Ich kaufe das Auto heute nicht)।',
        'एउटा मात्र शब्द सच्याउँदा त्यसअगाडि nicht र सही विकल्पअगाडि aber होइन, sondern चलाउनुहोस् (Nicht heute, sondern morgen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Place nicht & choose sondern', ne: 'nicht को सही ठाउँ र sondern छान्नुहोस्' },
        instruction: {
          en: 'Tap the natural German word order or connector.',
          ne: 'स्वाभाविक जर्मन क्रम वा सही कनेक्टर छान्नुहोस्।',
        },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich rufe dich heute',
          options: ['nicht an', 'an nicht'],
          circled: 'nicht an',
          after: '.',
        },
        slashItems: [
          {
            id: '032-s1',
            before: 'Wir fahren morgen',
            options: ['nicht nach Berlin', 'nach Berlin nicht'],
            correct: 'nicht nach Berlin',
            after: '.',
          },
          {
            id: '032-s2',
            before: 'Ich kenne',
            options: ['ihn nicht', 'nicht ihn'],
            correct: 'ihn nicht',
            after: '.',
          },
          {
            id: '032-s3',
            before: 'Wir treffen uns nicht heute,',
            options: ['sondern', 'aber'],
            correct: 'sondern',
            after: 'morgen.',
          },
          {
            id: '032-s4',
            before: 'Lakshmi kann heute leider',
            options: ['nicht kommen', 'kommen nicht'],
            correct: 'nicht kommen',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Negate the whole sentence', ne: 'पूरै वाक्य नेगेटिभ बनाउनुहोस्' },
        instruction: {
          en: 'Rewrite each sentence with nicht in its natural German spot.',
          ne: 'nicht लाई सही ठाउँमा राखेर पूरै वाक्य फेरि लेख्नुहोस्।',
        },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Das ist schwer.',
          cue: 'nicht',
          answer: 'Das ist nicht schwer',
          after: '.',
        },
        transformItems: [
          {
            id: '032-t1',
            before: 'Ich kaufe das Auto heute.',
            cue: 'nicht',
            accepted: ['Ich kaufe das Auto heute nicht', 'Ich kaufe heute das Auto nicht'],
            displayAnswer: 'Ich kaufe das Auto heute nicht',
            after: '.',
          },
          {
            id: '032-t2',
            before: 'Jonas ruft mich an.',
            cue: 'nicht',
            accepted: ['Jonas ruft mich nicht an'],
            displayAnswer: 'Jonas ruft mich nicht an',
            after: '.',
          },
          {
            id: '032-t3',
            before: 'Ich komme aus Wien.',
            cue: 'nicht',
            accepted: ['Ich komme nicht aus Wien'],
            displayAnswer: 'Ich komme nicht aus Wien',
            after: '.',
          },
          {
            id: '032-t4',
            before: 'Wir können heute kommen.',
            cue: 'nicht',
            accepted: ['Wir können heute nicht kommen', 'Wir koennen heute nicht kommen'],
            displayAnswer: 'Wir können heute nicht kommen',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Correct one detail with nicht ... sondern', ne: 'nicht ... sondern बाट सच्याउनुहोस्' },
        instruction: {
          en: 'Reject the first detail and give the right one using nicht ..., sondern ...',
          ne: 'पहिलो कुरा काटेर sondern बाट सही विकल्प लेख्नुहोस्।',
        },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich fahre',
          cue: 'mit dem Bus -> mit dem Zug',
          answer: 'nicht mit dem Bus, sondern mit dem Zug',
          after: '.',
        },
        transformItems: [
          {
            id: '032-t5',
            before: 'Wir fahren',
            cue: 'heute -> morgen',
            accepted: ['nicht heute, sondern morgen'],
            displayAnswer: 'nicht heute, sondern morgen',
            after: '.',
          },
          {
            id: '032-t6',
            before: 'Lena wohnt',
            cue: 'in Bonn -> in Köln',
            accepted: ['nicht in Bonn, sondern in Köln', 'nicht in Bonn, sondern in Koeln'],
            displayAnswer: 'nicht in Bonn, sondern in Köln',
            after: '.',
          },
          {
            id: '032-t7',
            before: 'Der Kurs beginnt',
            cue: 'um acht -> um neun',
            accepted: ['nicht um acht, sondern um neun', 'nicht um 8, sondern um 9'],
            displayAnswer: 'nicht um acht, sondern um neun',
            after: '.',
          },
          {
            id: '032-t8',
            before: 'Das Geschenk ist',
            cue: 'für mich -> für dich',
            accepted: ['nicht für mich, sondern für dich', 'nicht fuer mich, sondern fuer dich'],
            displayAnswer: 'nicht für mich, sondern für dich',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '032-own',
      cue: {
        en: 'Write one short German sentence using nicht in its natural spot — or correct a detail with nicht ..., sondern ...',
        ne: 'सही ठाउँमा nicht राखेर वा nicht ..., sondern ... प्रयोग गरेर एउटा छोटो जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich fahre nicht heute, sondern morgen nach Berlin.',
      placeholder: {
        en: 'e.g. Ich fahre nicht heute, sondern morgen.',
        ne: 'जस्तै: Ich fahre nicht heute, sondern morgen.',
      },
      checkRule: {
        groups: [
          [
            '^(?!(?:ich|du|er|sie|es|wir|ihr|man)\\s+nicht\\s+(?:bin|bist|ist|sind|seid|habe|hast|hat|haben|habt|kann|kannst|muss|musst|darf|darfst|will|willst|soll|sollst|mag|magst|kenne|kennst|kennt|komme|kommst|kommt|kommen|gehe|gehst|geht|gehen|fahre|f(?:[aä]|ae)hrst|f(?:[aä]|ae)hrt|fahren|kaufe|kaufst|kauft|kaufen|wohne|wohnst|wohnt|wohnen|arbeite|arbeitest|arbeitet|arbeiten|verstehe|verstehst|versteht|verstehen|rufe|rufst|ruft|rufen|sehe|siehst|sieht|sehen|lese|liest|lesen|esse|isst|essen|trinke|trinkst|trinkt|trinken|schlafe|schl(?:[aä]|ae)fst|schl(?:[aä]|ae)ft|schlafen|mache|machst|macht|machen|lerne|lernst|lernt|lernen|spreche|sprichst|spricht|sprechen)\\b).*\\bnicht\\b',
          ],
          ['\\b(?:ich|wir|du|er|sie|es|ihr|man|das|der|die|mein|meine|heute|morgen|hier|sondern|am|in|aus|mit|lakshmi|jonas|lena|tobias|hannah)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Include nicht in a full German sentence (try "Ich fahre morgen nicht nach ..." or "Nicht ..., sondern ...").',
          ne: 'पूरा जर्मन वाक्यमा nicht प्रयोग गर्नुहोस् (जस्तै: "Ich fahre morgen nicht nach ..." वा "Nicht ..., sondern ...")।',
        },
        success: {
          en: 'Spot-on placement! Your German negation sounds natural and sharp.',
          ne: 'एकदम सही ठाउँ! तपाईंको जर्मन नेगेटिभ वाक्य निकै स्वाभाविक सुनियो।',
        },
      },
    },
  },

  // ============================================================================
  // CHAPTER 033 — Lokal- & Richtungsadverbien (A2)
  // ============================================================================
  {
    id: '033',
    number: 33,
    sectionId: 3,
    stage: 2,
    cefr: 'A2',
    deTitle: 'Lokal- & Richtungsadverbien (hier/dort, hin/her, oben/unten)',
    enTitle: 'Place & direction words: here/there & hin vs. her',
    neTitle: 'ठाउँ र दिशाका शब्द: hier/dort र hin (उता) vs. her (यता)',
    enSubtitle:
      'Point out exact spots (oben, unten, drinnen, draußen) and show motion away (hin-) vs. toward you (her-).',
    neSubtitle:
      'माथि/तल, भित्र/बाहिर बताउनुहोस् र आफूतिर आउने (her-) र टाढा जाने (hin-) को फरक बुझ्नुहोस्।',
    patternPreview: 'Komm herein! vs. Geh hinaus! · oben/unten, drinnen/draußen',
    sourceRef: 'A-Grammatik §6.2, B-Grammatik §6.2',
    thumbScene: 'goodbye-doorway-wave',
    searchTerms:
      '033 33 a2 lokal- & richtungsadverbien (hier/dort, hin/her, oben/unten) place & direction words: here/there & hin vs. her ठाउँ र दिशाका शब्द: hier/dort र hin (उता) vs. her (यता) point out exact spots (oben, unten, drinnen, draußen) and show motion away (hin-) vs. toward you (her-). माथि/तल, भित्र/बाहिर बताउनुहोस् र आफूतिर आउने (her-) र टाढा जाने (hin-) को फरक बुझ्नुहोस्। komm herein! vs. geh hinaus! · oben/unten, drinnen/draußen a-grammatik §6.2, b-grammatik §6.2',
    colorKey: {
      aLabel: {
        en: 'Toward speaker (her-) & spoken r- forms',
        ne: 'आफूतिर (her-) र बोलचालका r- रूप',
      },
      bLabel: {
        en: 'Away (hin-) & static place words',
        ne: 'टाढा जाने (hin-) र ठाउँका शब्द',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Wo? hier/dort, oben/unten, drinnen/draußen',
          en: 'Static place words: pointing to exact spots (Wo?)',
          ne: 'ठ्याक्कै ठाउँ देखाउने शब्द (कहाँ?)',
        },
        explain: {
          en: 'Use clean opposite pairs like hier/dort, oben/unten, vorne/hinten, links/rechts, and drinnen/draußen to say where something is — they never change endings.',
          ne: 'कुनै कुरा कहाँ छ भनेर बताउन hier/dort, oben/unten, vorne/hinten, links/rechts र drinnen/draußen जस्ता उल्टो अर्थ भएका जोडी प्रयोग गर्नुहोस् — यिनको रूप कहिल्यै बदलिँदैन।',
        },
        heroes: [
          {
            parts: [
              { text: 'Mein Zimmer ist ' },
              {
                text: 'oben',
                tone: 'b',
                arrow: { en: 'upstairs', ne: 'माथिपट्टि' },
                align: 'right',
              },
              { text: ', und die Küche ist ' },
              {
                text: 'unten',
                tone: 'b',
                arrow: { en: 'downstairs', ne: 'तलपट्टि' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'My room is upstairs, and the kitchen is downstairs.',
              ne: 'मेरो कोठा माथि छ, अनि भान्सा तल छ।',
            },
          },
          {
            parts: [
              { text: 'Heute sitzen wir lieber ' },
              {
                text: 'draußen',
                tone: 'b',
                arrow: { en: 'outside (spot)', ne: 'बाहिर (ठाउँ)' },
                align: 'right',
              },
              { text: ' als ' },
              {
                text: 'drinnen',
                tone: 'b',
                arrow: { en: 'inside (spot)', ne: 'भित्र (ठाउँ)' },
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Today we prefer sitting outside rather than inside.',
              ne: 'आज हामी भित्रभन्दा बाहिर बस्न मन पराउँछौँ।',
            },
          },
        ],
        scene: 'home-living',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Essential German place pairs (always answer Wo?)',
            ne: 'दैनिक चल्ने जर्मन ठाउँका जोडी (कहाँ?)',
          },
          headers: [
            { label: { en: 'German pair', ne: 'जर्मन जोडी' }, tone: 'b' },
            { label: { en: 'English', ne: 'अङ्ग्रेजी' } },
            { label: { en: 'Nepali', ne: 'नेपाली' } },
          ],
          rows: [
            [{ text: 'hier / da / dort', tone: 'b' }, { text: 'here / right there / over there' }, { text: 'यहाँ / त्यहाँ / उता' }],
            [{ text: 'oben / unten', tone: 'b' }, { text: 'upstairs / downstairs' }, { text: 'माथि / तल' }],
            [{ text: 'vorne / hinten', tone: 'b' }, { text: 'in front / in back' }, { text: 'अगाडि / पछाडि' }],
            [{ text: 'drinnen / draußen', tone: 'b' }, { text: 'inside / outside' }, { text: 'भित्र / बाहिर' }],
            [{ text: 'überall / nirgendwo', tone: 'b' }, { text: 'everywhere / nowhere' }, { text: 'जताततै / कतै पनि होइन' }],
          ],
        },
        memo: {
          en: 'Remember: drinnen and draußen answer Wo? (where something stays). Use them for static spots ("Es ist warm draußen"), and switch to rein/raus when someone moves!',
          ne: 'याद राख्नुहोस्: drinnen र draußen ले स्थिर ठाउँ ("कहाँ छ?") मात्र बताउँछन् ("Es ist warm draußen")। भित्र वा बाहिर हिँडेर जाने दिशा भन्न चाहिँ rein / raus लाग्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die Apotheke ist gleich ' },
              { text: 'dort', tone: 'b' },
              { text: ' ' },
              { text: 'links', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The pharmacy is right over there on the left.',
              ne: 'औषधि पसल ठ्याक्कै उता बायाँपट्टि छ।',
            },
          },
          {
            parts: [
              { text: 'Ich habe meinen Schlüssel ' },
              { text: 'überall', tone: 'b' },
              { text: ' gesucht, aber er ist ' },
              { text: 'nirgendwo', tone: 'b' },
              { text: '!' },
            ],
            gloss: {
              en: 'I looked for my key everywhere, but it is nowhere!',
              ne: 'मैले मेरो चाबी जताततै खोजेँ, तर कतै छैन!',
            },
          },
          {
            parts: [
              { text: 'Im Bus sitze ich gern ' },
              { text: 'vorne', tone: 'b' },
              { text: ', Jonas sitzt lieber ' },
              { text: 'hinten', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'On the bus I like sitting in front, Jonas prefers sitting in the back.',
              ne: 'बसमा मलाई अगाडि बस्न मन पर्छ, जोनस पछाडि बस्न रुचाउँछ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo ist denn dein Rucksack?' }],
            gloss: {
              en: 'Where is your backpack?',
              ne: 'तिम्रो झोला कहाँ छ नि?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Er steht noch ' },
              { text: 'unten', tone: 'b' },
              { text: ' im Flur, direkt ' },
              { text: 'rechts', tone: 'b' },
              { text: ' neben der Tür.' },
            ],
            gloss: {
              en: 'It’s still downstairs in the hallway, right next to the door on the right.',
              ne: 'तल करिडोरमै छ, ढोकाको ठ्याक्कै दायाँछेउमा।',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Ah, gefunden! Wollen wir unseren Kaffee ' },
              { text: 'draußen', tone: 'b' },
              { text: ' auf dem Balkon trinken?' },
            ],
            gloss: {
              en: 'Ah, found it! Shall we drink our coffee outside on the balcony?',
              ne: 'ए, भेटियो! हामी बाहिर बार्दलीमा बसेर कफी पिऔँ?',
            },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Richtung: her- (zu mir) vs. hin- (von mir weg)',
          en: 'Camera angle of movement: her- (toward me) vs. hin- (away)',
          ne: 'दिशाको फरक: her- (आफूतिर) र hin- (आफूबाट टाढा)',
        },
        explain: {
          en: 'Imagine a camera sitting on your eyes: her- always moves TOWARD you (Komm her!), while hin- always moves AWAY from you (Geh hin!).',
          ne: 'आफूलाई क्यामेराको केन्द्रमा राखेर सोच्नुहोस्: आफूतिर आउने चालमा सधैँ her- (यता) लाग्छ, र आफूबाट टाढा जाने चालमा hin- (उता) लाग्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Komm', tone: 'a' },
              { text: ' bitte kurz ' },
              {
                text: 'herein',
                tone: 'a',
                arrow: { en: 'toward me inside', ne: 'म भएतिर भित्र' },
                align: 'right',
              },
              { text: '!' },
            ],
            gloss: {
              en: 'Please come inside (where I am)!',
              ne: 'म भएतिर भित्र आऊ न!',
            },
          },
          {
            parts: [
              { text: 'Geh', tone: 'b' },
              { text: ' bitte kurz ' },
              {
                text: 'hinaus',
                tone: 'b',
                arrow: { en: 'away from me outside', ne: 'मबाट टाढा बाहिर' },
                align: 'left',
              },
              { text: ' in den Garten.' },
            ],
            gloss: {
              en: 'Please go outside into the garden (away from me).',
              ne: 'बाहिर बगैँचातिर जाऊ है।',
            },
          },
        ],
        scene: 'goodbye-doorway-wave',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'her- (toward speaker) vs. hin- (away from speaker)',
            ne: 'आफूतिर (her-) र आफूबाट टाढा (hin-)',
          },
          headers: [
            { label: { en: 'Direction', ne: 'दिशा' } },
            { label: { en: 'Toward me (her-)', ne: 'आफूतिर (her-)' }, tone: 'a' },
            { label: { en: 'Away from me (hin-)', ne: 'टाढा जाने (hin-)' }, tone: 'b' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
          ],
          rows: [
            [{ text: 'Here / there' }, { text: 'Komm mal her!', tone: 'a' }, { text: 'Geh mal hin!', tone: 'b' }, { text: 'come here / go there' }],
            [{ text: 'In' }, { text: 'herein', tone: 'a' }, { text: 'hinein', tone: 'b' }, { text: 'into' }],
            [{ text: 'Out' }, { text: 'heraus', tone: 'a' }, { text: 'hinaus', tone: 'b' }, { text: 'out of' }],
            [{ text: 'Up / down' }, { text: 'herauf / herunter', tone: 'a' }, { text: 'hinauf / hinunter', tone: 'b' }, { text: 'up / down' }],
          ],
        },
        memo: {
          en: 'Just like Nepali separates यता आऊ (come this way) from उता जाऊ (go that way), German bakes her- (toward you) and hin- (away) straight into verbs and questions: Woher? (from where) vs. Wohin? (to where)!',
          ne: 'नेपालीमा "यता आऊ" (herkommen) र "उता जाऊ" (hingehen) छुट्टिएजस्तै जर्मनले यही दिशा सिधै भर्ब र प्रश्नमा जोड्छ: Woher (कताबाट यता) र Wohin (कता उता)!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi ruft von oben: „Komm mal ' },
              { text: 'herauf', tone: 'a' },
              { text: '!“' },
            ],
            gloss: {
              en: 'Lakshmi calls from upstairs: “Come on up!”',
              ne: 'लक्ष्मी माथिबाट बोलाउँछिन्: "माथि आऊ त!"',
            },
          },
          {
            parts: [
              { text: 'Wo gehst du heute Abend noch ' },
              { text: 'hin', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Where else are you going tonight?',
              ne: 'आज बेलुका तिमी अझै कता जाँदै छौ?',
            },
          },
          {
            parts: [
              { text: 'Ich schaue aus dem Fenster ' },
              { text: 'hinaus', tone: 'b' },
              { text: ' auf die Straße.' },
            ],
            gloss: {
              en: 'I look out of the window onto the street.',
              ne: 'म झ्यालबाट बाहिर सडकतिर हेर्दै छु।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hallo Jonas! Bist du schon drin?' }],
            gloss: {
              en: 'Hi Jonas! Are you inside already?',
              ne: 'हाई जोनस! तिमी पहिले नै भित्र छौ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, komm ruhig ' },
              { text: 'herein', tone: 'a' },
              { text: ', die Tür ist offen!' },
            ],
            gloss: {
              en: 'Yes, go ahead and come in, the door is open!',
              ne: 'अँ, ढुक्कले भित्र आऊ, ढोका खुल्लै छ!',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Super! Wo gehst du später noch ' },
              { text: 'hin', tone: 'b' },
              { text: '?' },
            ],
            gloss: {
              en: 'Great! Where are you heading later?',
              ne: 'दामी! पछि तिमी कता जाने विचार छ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nach dem Lernen gehe ich noch kurz in den Hof ' },
              { text: 'hinunter', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'After studying I’ll head down into the courtyard for a bit.',
              ne: 'पढाइ सकेपछि एकछिन तल आँगनतिर जान्छु।',
            },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Alltagssprache: rein, raus, rauf, runter, rüber',
          en: 'Everyday spoken shortcuts: rein, raus, rauf, runter, rüber',
          ne: 'दैनिक बोलचालका छोटा रूप: rein, raus, rauf, runter, rüber',
        },
        explain: {
          en: 'In real everyday Germany, people almost always shorten herein/hinein -> rein, heraus/hinaus -> raus, herauf -> rauf, herunter -> runter, and herüber -> rüber!',
          ne: 'वास्तविक बोलचालको जर्मनमा मान्छेहरू लामो herein/hinein को सट्टा छोटो rein, raus, rauf, runter र rüber प्रयोग गर्छन्!',
        },
        heroes: [
          {
            parts: [
              { text: 'Komm', tone: 'a' },
              { text: ' schnell ' },
              {
                text: 'rein',
                tone: 'a',
                arrow: { en: 'short for herein', ne: 'herein को छोटो रूप' },
                align: 'right',
              },
              { text: ', es fängt an zu regnen!' },
            ],
            gloss: {
              en: 'Come inside quickly, it’s starting to rain!',
              ne: 'छिट्टै भित्र आऊ, पानी पर्न थाल्यो!',
            },
          },
          {
            parts: [
              { text: 'Wir gehen bei dem schönen Wetter ' },
              {
                text: 'raus',
                tone: 'a',
                arrow: { en: 'works both ways!', ne: 'बोल्दा दुवैतिर चल्छ!' },
                align: 'right',
              },
              { text: ' in den Park.' },
            ],
            gloss: {
              en: 'With this lovely weather, we are going out to the park.',
              ne: 'यस्तो राम्रो मौसममा हामी बाहिर पार्कमा जाँदै छौँ।',
            },
          },
        ],
        scene: 'afternoon-park',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Full written form -> crisp spoken r- shortcut',
            ne: 'लामो लेखाइ रूप -> बोलचालको छोटो r- रूप',
          },
          headers: [
            { label: { en: 'Full form', ne: 'पूरा रूप' } },
            { label: { en: 'Everyday spoken', ne: 'दैनिक बोलचाल' }, tone: 'a' },
            { label: { en: 'Real-life line', ne: 'दैनिक वाक्य' } },
          ],
          rows: [
            [{ text: 'herein / hinein' }, { text: 'rein', tone: 'a' }, { text: 'Komm rein! · Geh rein!' }],
            [{ text: 'heraus / hinaus' }, { text: 'raus', tone: 'a' }, { text: 'Gehen wir raus!' }],
            [{ text: 'herauf / hinauf' }, { text: 'rauf', tone: 'a' }, { text: 'Komm mal rauf!' }],
            [{ text: 'herunter / hinunter' }, { text: 'runter', tone: 'a' }, { text: 'Ich komme gleich runter!' }],
            [{ text: 'herüber / hinüber' }, { text: 'rüber', tone: 'a' }, { text: 'Komm rüber zu uns!' }],
          ],
        },
        memo: {
          en: 'Spoken r- forms (rein, raus, runter) work like split prefixes — they fly to the end! Say "Ich gehe kurz raus", not "Ich gehe kurz draußen."',
          ne: 'बोलचालका rein, raus, runter छुटिने प्रिफिक्सजस्तै वाक्यको अन्त्यमा जान्छन्! "Ich gehe kurz raus" भन्नुहोस्, "Ich gehe kurz draußen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Tobias steht unten am Eingang und ruft: „Kommst du ' },
              { text: 'runter', tone: 'a' },
              { text: '?“' },
            ],
            gloss: {
              en: 'Tobias is standing downstairs at the entrance calling: “Are you coming down?”',
              ne: 'तोबियास तल गेटमा उभिएर बोलाउँदै छ: "तल आउँछौ?"',
            },
          },
          {
            parts: [
              { text: 'Lakshmi holt ihr Handy aus der Tasche ' },
              { text: 'raus', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi pulls her phone out of her bag.',
              ne: 'लक्ष्मी झोलाबाट आफ्नो फोन बाहिर निकाल्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Kommst du später kurz zu uns ' },
              { text: 'rüber', tone: 'a' },
              { text: '?' },
            ],
            gloss: {
              en: 'Will you pop over to our place later?',
              ne: 'पछि एकछिन हाम्रोतिर यता आउँछौ?',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Hallo Lakshmi! Ich bin unten vor dem Haus. Kommst du ' },
              { text: 'runter', tone: 'a' },
              { text: '?' },
            ],
            gloss: {
              en: 'Hi Lakshmi! I’m downstairs in front of the house. Coming down?',
              ne: 'हाई लक्ष्मी! म घरअगाडि तल छु। तल आउँछौ?',
            },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, ich komme in zwei Minuten ' },
              { text: 'runter', tone: 'a' },
              { text: '! Es ist warm heute, oder?' },
            ],
            gloss: {
              en: 'Yes, I’ll come down in two minutes! It’s warm today, right?',
              ne: 'अँ, म दुई मिनेटमा तल झर्छु! आज न्यानो छ हैन?',
            },
          },
          {
            speaker: 'A',
            parts: [
              { text: 'Total! Perfektes Wetter — gehen wir ' },
              { text: 'raus', tone: 'a' },
              { text: ' an den Fluss!' },
            ],
            gloss: {
              en: 'Totally! Perfect weather — let’s head out to the river!',
              ne: 'एकदमै! गजबको मौसम छ — बाहिर खोलाछेउ जाऔँ!',
            },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use fixed place pairs like oben/unten, vorne/hinten, and drinnen/draußen to say where something stays (Wir sitzen draußen).',
        'Feel the speaker camera angle: her- moves toward you while hin- moves away from you (Komm herein vs. Geh hinaus).',
        'In everyday spoken German, use crisp r- shortcuts as separable prefixes at the end (Komm rein! Ich komme gleich runter).',
      ],
      ne: [
        'स्थिर ठाउँ बताउन oben/unten, vorne/hinten र drinnen/draußen जस्ता जोडी शब्द प्रयोग गर्नुहोस् (Wir sitzen draußen)।',
        'आफूतिर आउने दिशामा her- र आफूबाट टाढा जाने दिशामा hin- राख्नुहोस् (Komm herein vs. Geh hinaus)।',
        'दैनिक बोलचालमा rein, raus, rauf, runter र rüber जस्ता छोटा रूप वाक्यको अन्त्यमा प्रयोग गर्नुहोस् (Komm rein! Ich komme gleich runter)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the exact place word (Wo?)', ne: 'सही ठाउँ जनाउने शब्द छान्नुहोस्' },
        instruction: {
          en: 'Tap the place adverb that fits each situation.',
          ne: 'हरेक अवस्थाअनुसार मिल्ने ठाउँको शब्द छान्नुहोस्।',
        },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Es ist sonnig! Wollen wir',
          options: ['draußen', 'raus'],
          circled: 'draußen',
          after: 'auf dem Balkon sitzen?',
        },
        slashItems: [
          {
            id: '033-s1',
            before: 'Mein Zimmer ist im zweiten Stock',
            options: ['oben', 'unten'],
            correct: 'oben',
            after: ', die Küche ist im Erdgeschoss.',
          },
          {
            id: '033-s2',
            before: 'Ich kann meine Brille',
            options: ['nirgendwo', 'überall'],
            correct: 'nirgendwo',
            after: 'finden — wo ist sie nur?',
          },
          {
            id: '033-s3',
            before: 'Im Kino sitze ich lieber',
            options: ['hinten', 'unten'],
            correct: 'hinten',
            after: 'als ganz vorne.',
          },
          {
            id: '033-s4',
            before: 'Es regnet stark, deshalb bleiben wir heute',
            options: ['drinnen', 'rein'],
            correct: 'drinnen',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Toward me (her-) vs. away (hin-) & motion (raus)', ne: 'आफूतिर (her-) vs. टाढा (hin-)' },
        instruction: {
          en: 'Choose the right direction from the speaker’s point of view.',
          ne: 'बोल्ने मान्छेको दिशाअनुसार सही शब्द छान्नुहोस्।',
        },
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Lakshmi ist im Zimmer und öffnet die Tür:',
          before: 'Hallo Jonas! Komm bitte',
          options: ['herein', 'hinein'],
          circled: 'herein',
          after: '!',
        },
        slashItems: [
          {
            id: '033-s5',
            before: 'Wo fährst du am Wochenende',
            options: ['hin', 'her'],
            correct: 'hin',
            after: '?',
          },
          {
            id: '033-s6',
            speakerA: 'Du stehst unten auf der Straße:',
            before: 'Kommst du bitte kurz',
            options: ['herunter', 'hinunter'],
            correct: 'herunter',
            after: '?',
          },
          {
            id: '033-s7',
            before: 'Die Sonne scheint — gehen wir endlich',
            options: ['raus', 'draußen'],
            correct: 'raus',
            after: '!',
          },
          {
            id: '033-s8',
            before: 'Ich komme aus Nepal — und wo kommst du eigentlich',
            options: ['her', 'hin'],
            correct: 'her',
            after: '?',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Say it like everyday Germany (r- shortcuts)', ne: 'दैनिक बोलचालको छोटो रूप लेख्नुहोस्' },
        instruction: {
          en: 'Rewrite each line with the natural spoken shortcut (rein, raus, rauf, runter, rüber).',
          ne: 'हरेक वाक्यलाई बोलचालको छोटो रूप (rein, raus, rauf, runter, rüber) मा बदल्नुहोस्।',
        },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Komm bitte herein!',
          cue: 'Alltagssprache',
          answer: 'Komm bitte rein',
          after: '!',
        },
        transformItems: [
          {
            id: '033-t1',
            before: 'Ich komme gleich herunter.',
            cue: 'Alltagssprache',
            accepted: ['Ich komme gleich runter'],
            displayAnswer: 'Ich komme gleich runter',
            after: '.',
          },
          {
            id: '033-t2',
            before: 'Gehen wir heute hinaus!',
            cue: 'Alltagssprache',
            accepted: ['Gehen wir heute raus'],
            displayAnswer: 'Gehen wir heute raus',
            after: '!',
          },
          {
            id: '033-t3',
            before: 'Komm mal herauf!',
            cue: 'Alltagssprache',
            accepted: ['Komm mal rauf'],
            displayAnswer: 'Komm mal rauf',
            after: '!',
          },
          {
            id: '033-t4',
            before: 'Kommst du kurz herüber?',
            cue: 'Alltagssprache',
            accepted: ['Kommst du kurz rüber', 'Kommst du kurz rueber'],
            displayAnswer: 'Kommst du kurz rüber',
            after: '?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '033-own',
      cue: {
        en: 'Write one short German sentence using a place word (oben, unten, draußen, drinnen) or a direction word (herein, hinaus, rein, raus, runter, hin, her).',
        ne: 'ठाउँ (oben, unten, draußen, drinnen) वा दिशा (herein, hinaus, rein, raus, runter, hin, her) को शब्द राखेर एउटा छोटो जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Komm schnell rein, draußen ist es heute sehr kalt!',
      placeholder: {
        en: 'e.g. Komm schnell rein! / Wir sitzen draußen.',
        ne: 'जस्तै: Komm schnell rein! / Wir sitzen draußen.',
      },
      checkRule: {
        groups: [
          [
            '(?:^|\\s)(?:hier|da|dort|oben|unten|vorne|hinten|links|rechts|drin|drinnen|drau(?:ß|ss)en|(?:[uü]|ue)berall|nirgendwo|hin|her|herein|hinein|heraus|hinaus|herauf|hinauf|herunter|hinunter|her(?:[uü]|ue)ber|hin(?:[uü]|ue)ber|rein|raus|rauf|runter|r(?:[uü]|ue)ber)(?:[.,!?:;\\s]|$)',
          ],
          [
            '\\b(?:ich|du|er|sie|es|wir|ihr|ist|sind|bin|bist|war|komme|kommst|kommt|kommen|komm|gehe|gehst|geht|gehen|geh|fahre|f(?:[aä]|ae)hrst|f(?:[aä]|ae)hrt|fahren|bleibe|bleibst|bleibt|bleiben|sitze|sitzt|sitzen|stehe|stehst|steht|stehen|wohne|wohnt|liegen|liegt|schau|schaue|wo|wann|der|die|das|mein|meine|dein|deine|nicht|heute|morgen|schnell|bitte|gern|mal|ruhig)\\b',
          ],
        ],
        minWords: 3,
        hint: {
          en: 'Include a place or direction word like oben, unten, draußen, drinnen, rein, raus, runter, hin, or her.',
          ne: 'oben, unten, draußen, drinnen, rein, raus, runter, hin वा her मध्ये कम्तीमा एउटा शब्द राख्नुहोस्।',
        },
        success: {
          en: 'Crystal clear sense of direction! Say it aloud and picture the movement.',
          ne: 'दिशा एकदम स्पष्ट भयो! चाल सम्झिँदै एकचोटि मुखले पनि भन्नुहोस्।',
        },
      },
    },
  },
]
