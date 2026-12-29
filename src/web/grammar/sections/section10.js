// German Essential Grammar — Section 10 (Chapters 093–100)
// C2-Meisterklasse: Nuancen, Wortbildung, Stil & Kommas

export const chapters = [
  // =========================================================================
  // CHAPTER 093 — Futur II, Tempusnuancen & knifflige Verben (haben/sein, hing/hängte)
  // =========================================================================
  {
    id: '093',
    number: 93,
    sectionId: 10,
    stage: 4,
    cefr: 'C2',
    deTitle: 'Futur II, Tempusnuancen & knifflige Verben (haben/sein, hing/hängte)',
    enTitle: 'Futur II past guesses, vivid present & tricky twin verbs',
    neTitle: 'Futur II बाट विगतको अनुमान, कथाको वर्तमान र खास भर्बहरू',
    enSubtitle: 'Use Futur II for strong past guesses, dramatic present in summaries, and master C2 past-tense traps like hing/hängte and ist/hat gefahren.',
    neSubtitle: 'विगतको बलियो अनुमान (Er wird den Zug verpasst haben), कथाको वर्तमान रूप र haben/sein फेरिने भर्ब सिक्नुहोस्।',
    patternPreview: 'Er wird den Zug verpasst haben. · Das Eis ist geschmolzen vs. Sie hat Gold geschmolzen. · hing vs. hängte',
    sourceRef: 'C-Grammatik §1.1, §1.1.2, §1.1.3, §1.1.5',
    thumbScene: 'transit-train',
    searchTerms: '093 93 c2 futur ii, tempusnuancen & knifflige verben (haben/sein, hing/hängte) futur ii past guesses, vivid present & tricky twin verbs futur ii बाट विगतको अनुमान, कथाको वर्तमान र खास भर्बहरू use futur ii for strong past guesses, dramatic present in summaries, and master c2 past-tense traps like hing/hängte and ist/hat gefahren. विगतको बलियो अनुमान (er wird den zug verpasst haben), कथाको वर्तमान रूप र haben/sein फेरिने भर्ब सिक्नुहोस्। er wird den zug verpasst haben. · das eis ist geschmolzen vs. sie hat gold geschmolzen. · hing vs. hängte c-grammatik §1.1, §1.1.2, §1.1.3, §1.1.5',
    colorKey: {
      aLabel: {
        en: 'Futur II (past guess / finished future) & vivid present',
        ne: 'Futur II = विगतको अनुमान / कथाको वर्तमान',
      },
      bLabel: {
        en: 'Tricky C2 past traps (ist/hat gefahren, hing/hängte)',
        ne: 'खास भर्ब जोडी (ist/hat gefahren, hing/hängte)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Futur II: werden + Partizip II + haben/sein',
          en: 'Strong guesses about the past — and finished future milestones',
          ne: 'विगतको बलियो अनुमान ("...गर्‍यो होला") र भविष्यमा सकिने काम',
        },
        explain: {
          en: 'Despite its name, Germans mostly use Futur II (werden + ... + Partizip II + haben/sein) to make a strong guess about something that already happened — often adding wohl or sicher.',
          ne: 'नाम Futur II भए पनि जर्मनमा यो रूप प्रायः बितिसकेको कुरामा बलियो अनुमान गर्न ("पक्कै ... गर्‍यो होला") चलाइन्छ — साथै भविष्यको कुनै समयसम्म सकिने काममा पनि प्रयोग हुन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Jonas ' },
              {
                text: 'wird',
                tone: 'a',
                arrow: { en: 'Slot 2: guess helper', ne: 'ठाउँ २: अनुमान भर्ब' },
                pos: 'top',
                align: 'right',
              },
              { text: ' den Zug wohl ' },
              {
                text: 'verpasst haben',
                tone: 'a',
                arrow: { en: 'Partizip II + haben', ne: 'पार्टिसिपल + haben' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas has probably missed the train.',
              ne: 'जोनसले सायद ट्रेन छुटायो होला।',
            },
          },
          {
            parts: [
              { text: 'Bis 2030 ' },
              {
                text: 'wird',
                tone: 'a',
                arrow: { en: 'Slot 2: future helper', ne: 'ठाउँ २: भविष्य भर्ब' },
                pos: 'top',
                align: 'right',
              },
              { text: ' sich im Verkehr viel ' },
              {
                text: 'verändert haben',
                tone: 'a',
                arrow: { en: 'will have changed', ne: 'बदलिसकेको हुनेछ' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'By 2030, a lot will have changed in transport.',
              ne: '२०३० सम्ममा यातायातमा धेरै कुरा बदलिसकेको हुनेछ।',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Build Futur II: werden in Slot 2, Partizip II + haben/sein at the end',
            ne: 'Futur II बनाउने तरिका: ठाउँ २ मा werden, अन्त्यमा Partizip II + haben/sein',
          },
          headers: [
            { label: { en: 'Slot 1', ne: 'ठाउँ १' } },
            { label: { en: 'werden (Slot 2)', ne: 'werden (ठाउँ २)' }, tone: 'a' },
            { label: { en: 'Middle (+ wohl)', ne: 'बीचको भाग (+ wohl)' } },
            { label: { en: 'End (PII + haben/sein)', ne: 'अन्त्य (PII + haben/sein)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Sie' }, { text: 'wird', tone: 'a' }, { text: 'den Termin wohl' }, { text: 'vergessen haben.', tone: 'a' }],
            [{ text: 'Die Gäste' }, { text: 'werden', tone: 'a' }, { text: 'schon' }, { text: 'angekommen sein.', tone: 'a' }],
            [{ text: 'Bis morgen' }, { text: 'werde', tone: 'a' }, { text: 'ich den Text' }, { text: 'geschrieben haben.', tone: 'a' }],
            [{ text: 'Ihr' }, { text: 'werdet', tone: 'a' }, { text: 'sicher müde' }, { text: 'gewesen sein.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Nepali does this exact past-guess trick with "-होला"! Think of "Er wird den Zug verpasst haben" as "उसले ट्रेन छुटायो होला!". For a future deadline you feel SURE about, Germans often use plain Perfekt instead: "Bis morgen habe ich das erledigt."',
          ne: 'नेपालीमा हामी बितेको कुराको अनुमान गर्न "-होला" जोड्छौँ ("उसले ट्रेन छुटायो होला!") — जर्मनको Futur II ठ्याक्कै त्यही "विगतको होला" हो! भविष्यमा पक्का सकिने काममा चाहिँ सीधा Perfekt ("Bis morgen habe ich das erledigt") पनि धेरै चल्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi ' },
              { text: 'wird', tone: 'a' },
              { text: ' meine Nachricht wohl noch nicht ' },
              { text: 'gelesen haben', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi has probably not read my message yet.',
              ne: 'लक्ष्मीले मेरो मेसेज अझै पढेकी छैनन् होला।',
            },
          },
          {
            parts: [
              { text: 'Die Kinder ' },
              { text: 'werden', tone: 'a' },
              { text: ' inzwischen schon ' },
              { text: 'eingeschlafen sein', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The kids must have fallen asleep by now.',
              ne: 'बच्चाहरू यतिबेलासम्म त सुतिसके होलान्।',
            },
          },
          {
            parts: [
              { text: 'Bis Ende des Monats ' },
              { text: 'werden', tone: 'a' },
              { text: ' wir alle Proben ' },
              { text: 'ausgewertet haben', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'By the end of the month, we will have evaluated all samples.',
              ne: 'महिनाको अन्त्यसम्ममा हामीले सबै नमुना जाँचिसकेका हुनेछौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wo bleibt Tobias? Das Meeting hat schon angefangen.' }],
            gloss: { en: 'Where is Tobias? The meeting has already started.', ne: 'टोबियास खै त? मिटिङ सुरु भइसक्यो।' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Er ' },
              { text: 'wird', tone: 'a' },
              { text: ' im Stau ' },
              { text: 'gestanden haben', tone: 'a' },
              { text: ' — die Autobahn war vorhin komplett dicht.' },
            ],
            gloss: { en: 'He must have been stuck in traffic — the highway was completely jammed earlier.', ne: 'ऊ जाममा फस्यो होला — अघि हाइवे पूरै बन्द थियो।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Historisches Präsens: lebendig zusammenfassen',
          en: 'Vivid present tense for summaries, history & dramatic moments',
          ne: 'पुस्तक, फिल्म र इतिहासको कथा सुनाउँदा वर्तमान रूप',
        },
        explain: {
          en: 'In German book reports, film plots, timelines, and vivid stories, use normal present tense (Präsens) for past events to bring the scene right in front of the listener.',
          ne: 'जर्मनमा किताब वा फिल्मको कथा छोटकरीमा सुनाउँदा र इतिहासका मुख्य घटना बताउँदा विगतको सट्टा वर्तमान रूप (Präsens) चलाइन्छ — यसले कथा आँखैअघि घटेजस्तो जीवन्त बनाउँछ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Im zweiten Kapitel ' },
              {
                text: 'begegnet',
                tone: 'a',
                arrow: { en: 'vivid present', ne: 'कथाको वर्तमान' },
                pos: 'top',
                align: 'right',
              },
              { text: ' der Held seinem Bruder und ' },
              {
                text: 'erfährt',
                tone: 'a',
                arrow: { en: 'keeps scene live', ne: 'दृश्य जीवन्त पार्छ' },
                align: 'left',
              },
              { text: ' die Wahrheit.' },
            ],
            gloss: {
              en: 'In the second chapter, the hero meets his brother and learns the truth.',
              ne: 'दोस्रो अध्यायमा नायकले आफ्नो दाइलाई भेट्छ र सत्य थाहा पाउँछ।',
            },
          },
          {
            parts: [
              { text: '1989 ' },
              {
                text: 'fällt',
                tone: 'a',
                arrow: { en: 'historical present', ne: 'इतिहासको वर्तमान' },
                align: 'right',
              },
              { text: ' die Berliner Mauer, und Millionen Menschen ' },
              {
                text: 'feiern',
                tone: 'a',
                arrow: { en: 'dramatic present', ne: 'जीवन्त वर्णन' },
                pos: 'top',
                align: 'left',
              },
              { text: ' auf den Straßen.' },
            ],
            gloss: {
              en: 'In 1989 the Berlin Wall falls, and millions of people celebrate in the streets.',
              ne: '१९८९ मा बर्लिनको पर्खाल ढल्छ र लाखौँ मान्छे सडकमा खुसी मनाउँछन्।',
            },
          },
        ],
        scene: 'evening-night',
        sceneTone: 'a',
        memo: {
          en: 'In Goethe C2 book and film summaries, stick to Präsens for the main plot — and use Perfekt only for things that happened BEFORE that scene ("Sie erzählt, was sie erlebt hat"). Do not randomly mix Präteritum into a plot summary.',
          ne: 'किताब वा फिल्मको सारांश लेख्दा पूरै कथा Präsens मै राख्नुहोस्, अनि त्यो दृश्यभन्दा अघिको घटना मात्र Perfekt मा लेख्नुहोस्। बीचमा यत्तिकै Präteritum नमिसाउनुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Am Ende des Films ' },
              { text: 'verlässt', tone: 'a' },
              { text: ' die Hauptfigur die Stadt und ' },
              { text: 'beginnt', tone: 'a' },
              { text: ' ein neues Leben.' },
            ],
            gloss: {
              en: 'At the end of the film, the main character leaves the city and starts a new life.',
              ne: 'फिल्मको अन्त्यमा मुख्य पात्र सहर छोडेर नयाँ जीवन सुरु गर्छ।',
            },
          },
          {
            parts: [
              { text: 'Gestern ' },
              { text: 'stehe', tone: 'a' },
              { text: ' ich an der Kasse — plötzlich ' },
              { text: 'klingelt', tone: 'a' },
              { text: ' mein Handy und mein Chef ' },
              { text: 'ruft', tone: 'a' },
              { text: ' an!' },
            ],
            gloss: {
              en: 'Yesterday I am standing at the checkout — suddenly my phone rings and my boss calls!',
              ne: 'हिजो म काउन्टरमा उभिरहेकी हुन्छु — एक्कासि मेरो फोन बज्छ र हाकिमले फोन गर्नुहुन्छ!',
            },
          },
          {
            parts: [
              { text: '1905 ' },
              { text: 'veröffentlicht', tone: 'a' },
              { text: ' Albert Einstein seine Relativitätstheorie.' },
            ],
            gloss: {
              en: 'In 1905 Albert Einstein publishes his theory of relativity.',
              ne: '१९०५ मा अल्बर्ट आइन्स्टाइनले आफ्नो सापेक्षतावादको सिद्धान्त प्रकाशित गर्छन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Worum geht es in dem neuen Roman eigentlich?' }],
            gloss: { en: 'What is that new novel actually about?', ne: 'त्यो नयाँ उपन्यास खास केको बारेमा हो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Eine junge Ärztin ' },
              { text: 'zieht', tone: 'a' },
              { text: ' auf eine kleine Insel und ' },
              { text: 'entdeckt', tone: 'a' },
              { text: ' dort ein altes Tagebuch.' },
            ],
            gloss: { en: 'A young doctor moves to a small island and discovers an old diary there.', ne: 'एउटी युवा डाक्टर सानो टापुमा सरेर जान्छिन् र त्यहाँ एउटा पुरानो डायरी भेट्टाउँछिन्।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'sein vs. haben & starke vs. schwache Zwillingsverben',
          en: 'Two C2 past-tense traps: sein/haben flips & twin verb pairs',
          ne: 'C2 का दुई खास भर्ब पासो: sein/haben फेरिने र जोडी भर्बहरू',
        },
        explain: {
          en: 'Movement/change verbs switch from sein to haben the moment they take a direct object (Akkusativ) — and twin pairs like hing/hängte or erschrak/erschreckte change form depending on whether something happens on its own or someone causes it.',
          ne: 'जब चलायमान वा परिवर्तन हुने भर्बसँग सीधा अब्जेक्ट (Akkusativ) आउँछ, तब sein होइन haben लाग्छ — अनि hing/hängte वा erschrak/erschreckte जस्ता जोडीमा आफैँ भएको कि कसैले गराएको भन्नेमा रूप बदलिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das Eis ' },
              {
                text: 'ist geschmolzen',
                tone: 'b',
                arrow: { en: 'on its own -> sein', ne: 'आफैँ पग्लियो -> sein' },
                pos: 'top',
                align: 'right',
              },
              { text: ', aber sie ' },
              {
                text: 'hat',
                tone: 'b',
                arrow: { en: 'direct object -> haben', ne: 'अब्जेक्ट छ -> haben' },
                align: 'left',
              },
              { text: ' Gold ' },
              { text: 'geschmolzen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The ice melted, but she melted gold.',
              ne: 'बरफ आफैँ पग्लियो, तर उनले सुन पगालिन्।',
            },
          },
          {
            parts: [
              { text: 'Das Foto ' },
              {
                text: 'hing',
                tone: 'b',
                arrow: { en: 'state (irregular)', ne: 'अवस्था (hing)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' im Flur, nachdem Lena es dort ' },
              {
                text: 'aufgehängt hatte',
                tone: 'b',
                arrow: { en: 'action (regular)', ne: 'काम (gehängt)' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The photo hung in the hallway after Lena had hung it up there.',
              ne: 'लेनाले झुन्ड्याइसकेपछि फोटो करिडोरमा झुन्डिरहेको थियो।',
            },
          },
        ],
        scene: 'home-living',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'C2 twin verbs: no direct object (left) vs. doing it to something (right)',
            ne: 'C2 जोडी भर्ब: आफैँ हुने/अवस्था (बायाँ) बनाम कसैले गर्ने काम (दायाँ)',
          },
          headers: [
            { label: { en: 'Base verb', ne: 'मूल भर्ब' } },
            { label: { en: 'On its own / state', ne: 'आफैँ हुने / अवस्था' } },
            { label: { en: 'Action on an object / other meaning', ne: 'अब्जेक्टमा काम / अर्को अर्थ' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'landen / fahren' }, { text: 'ist gelandet / ist gefahren' }, { text: 'hat das Flugzeug gelandet / das Auto gefahren', tone: 'b' }],
            [{ text: 'hängen' }, { text: 'hing / hat gehangen (hung)' }, { text: 'hängte / hat gehängt (hung sth up)', tone: 'b' }],
            [{ text: 'erschrecken' }, { text: 'erschrak / ist erschrocken (got scared)' }, { text: 'erschreckte / hat erschreckt (scared sb)', tone: 'b' }],
            [{ text: 'schaffen' }, { text: 'schuf / hat geschaffen (created)' }, { text: 'schaffte / hat geschafft (managed)', tone: 'b' }],
            [{ text: 'bewegen' }, { text: 'bewog / hat bewogen (persuaded)' }, { text: 'bewegte / hat bewegt (moved / touched)', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Quick mental check: ask "Who did it to WHOM/WHAT?" Say "Der Pilot hat das Flugzeug gelandet" (not "ist das Flugzeug gelandet") and "Ich erschrak bei dem Knall" (not "Ich erschreckte bei dem Knall").',
          ne: 'छोटो ट्रिक: "केलाई/कसलाई?" भन्ने प्रश्नको उत्तर आयो भने haben र रेगुलर रूप (hängte, erschreckte) तर्फ जानुहोस्! "Der Pilot hat das Flugzeug gelandet" भन्नुहोस्, "ist das Flugzeug gelandet" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die Pilotin ' },
              { text: 'hat', tone: 'b' },
              { text: ' die Maschine trotz Nebel sicher ' },
              { text: 'gelandet', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The pilot landed the aircraft safely despite the fog.',
              ne: 'पाइलटले कुहिरो हुँदाहुँदै पनि जहाज सुरक्षित रूपमा ल्यान्ड गरिन्।',
            },
          },
          {
            parts: [
              { text: 'Als die Tür zuknallte, ' },
              { text: 'erschrak', tone: 'b' },
              { text: ' Hannah kurz, aber niemand ' },
              { text: 'hatte', tone: 'b' },
              { text: ' sie absichtlich ' },
              { text: 'erschreckt', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'When the door slammed shut, Hannah got startled for a moment, but nobody had scared her on purpose.',
              ne: 'ढोका ड्याम्म लाग्दा हाना एकछिन तर्सिइन्, तर कसैले उनलाई जानीजानी तर्साएको थिएन।',
            },
          },
          {
            parts: [
              { text: 'Was ' },
              { text: 'bewog', tone: 'b' },
              { text: ' Frau Weber dazu, ihre Stelle zu kündigen?' },
            ],
            gloss: {
              en: 'What prompted Ms. Weber to quit her job?',
              ne: 'श्रीमती वेबरलाई जागिर छोड्न कुन कुराले प्रेरित गर्‍यो?',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Hast du das neue Bild schon an die Wand ' },
              { text: 'gehängt', tone: 'b' },
              { text: '?' },
            ],
            gloss: { en: 'Have you already hung the new picture on the wall?', ne: 'नयाँ तस्बिर भित्तामा झुन्ड्याइसक्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, es hängt genau da, wo früher der Kalender ' },
              { text: 'gehangen hat', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: 'Yes, it is hanging right where the calendar used to hang.', ne: 'अँ, पहिले क्यालेन्डर झुन्डिएकै ठ्याक्कै ठाउँमा झुन्डिएको छ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use Futur II — werden + Partizip II + haben/sein — mostly for strong guesses about the past (Er wird den Zug wohl verpasst haben).',
        'Tell book plots, film summaries, and timeline milestones in vivid present tense (Im zweiten Kapitel begegnet er seinem Bruder).',
        'Flip sein to haben whenever a movement/change verb takes a direct object, and separate twin pairs like hing/hängte and erschrak/erschreckte (Der Pilot hat das Flugzeug gelandet).',
      ],
      ne: [
        'Futur II — werden + Partizip II + haben/sein — प्रायः विगतको बलियो अनुमान जनाउन चलाइन्छ (Er wird den Zug wohl verpasst haben)।',
        'किताब, फिल्म र इतिहासको कथा जीवन्त बनाउन वर्तमान रूप Präsens चलाउनुहोस् (Im zweiten Kapitel begegnet er seinem Bruder)।',
        'सीधा अब्जेक्ट आउँदा sein होइन haben लाग्छ, र hing/hängte, erschrak/erschreckte जस्ता जोडीको फरक छुट्याउनुहोस् (Der Pilot hat das Flugzeug gelandet)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 3,
        heading: { en: 'Spot the C2 past-tense twin', ne: 'सही C2 विगत रूप छान्नुहोस्' },
        instruction: { en: 'Tap the exact verb form or helper that matches the sentence meaning.', ne: 'वाक्यको अर्थसँग मिल्ने सही भर्ब वा सहायक भर्ब छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Der Mantel',
          options: ['hing', 'hängte'],
          circled: 'hing',
          after: 'die ganze Nacht an der Garderobe.',
        },
        slashItems: [
          { id: '093-s1', before: 'Jonas', options: ['ist', 'hat'], correct: 'hat', after: 'das Auto vorsichtig in die enge Garage gefahren.' },
          { id: '093-s2', before: 'Beim lauten Donner', options: ['erschrak', 'erschreckte'], correct: 'erschrak', after: 'der kleine Hund sofort.' },
          { id: '093-s3', before: 'Die neue Reform', options: ['schuf', 'schaffte'], correct: 'schuf', after: 'zahlreiche neue Arbeitsplätze.' },
          { id: '093-s4', before: 'Nach dem warmen Regen', options: ['ist', 'hat'], correct: 'ist', after: 'der letzte Schnee endlich geschmolzen.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Turn clues into Futur II guesses', ne: 'संकेतबाट Futur II अनुमान बनाउनुहोस्' },
        instruction: { en: 'Rewrite each past guess in Futur II (werden + ... + Partizip II + haben/sein).', ne: 'दिएको संकेतलाई Futur II मा लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Lakshmi',
          cue: 'den Schlüssel / vergessen',
          answer: 'wird den Schlüssel vergessen haben',
          after: '.',
        },
        transformItems: [
          {
            id: '093-t1',
            before: 'Er',
            cue: 'den Bus / verpassen',
            accepted: ['wird den Bus verpasst haben', 'wird wohl den Bus verpasst haben', 'wird den Bus wohl verpasst haben'],
            displayAnswer: 'wird den Bus verpasst haben',
            after: '.',
          },
          {
            id: '093-t2',
            before: 'Die Gäste',
            cue: 'schon / abreisen',
            accepted: ['werden schon abgereist sein', 'werden wohl schon abgereist sein'],
            displayAnswer: 'werden schon abgereist sein',
            after: '.',
          },
          {
            id: '093-t3',
            before: 'Bis Freitag',
            cue: 'wir / den Bericht / fertigstellen',
            accepted: ['werden wir den Bericht fertiggestellt haben'],
            displayAnswer: 'werden wir den Bericht fertiggestellt haben',
            after: '.',
          },
          {
            id: '093-t4',
            before: 'Sie',
            cue: 'wohl / im Stau / stehen',
            accepted: ['wird wohl im Stau gestanden haben', 'werden wohl im Stau gestanden haben'],
            displayAnswer: 'wird wohl im Stau gestanden haben',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Fix the tricky twin verb', ne: 'खास जोडी भर्बको सही रूप लेख्नुहोस्' },
        instruction: { en: 'Write the exact Präteritum or Perfekt verb form that fits the cue.', ne: 'अर्थअनुसार मिल्ने Präteritum वा Perfekt रूप लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Lena',
          cue: 'hängen (Präteritum) / das Poster / an die Wand',
          answer: 'hängte das Poster an die Wand',
          after: '.',
        },
        transformItems: [
          {
            id: '093-t5',
            before: 'Lakshmi',
            cue: 'schaffen (Präteritum: managed) / die C2-Prüfung',
            accepted: ['schaffte die C2-Prüfung', 'schaffte die C2 Prüfung', 'schaffte die C2-Pruefung', 'schaffte die C2 Pruefung'],
            displayAnswer: 'schaffte die C2-Prüfung',
            after: '.',
          },
          {
            id: '093-t6',
            before: 'Die Rede',
            cue: 'bewegen (Präteritum: touched emotionally) / das Publikum',
            accepted: ['bewegte das Publikum'],
            displayAnswer: 'bewegte das Publikum',
            after: '.',
          },
          {
            id: '093-t7',
            before: 'Der Pilot',
            cue: 'landen (Perfekt) / das Flugzeug / sicher',
            accepted: ['hat das Flugzeug sicher gelandet'],
            displayAnswer: 'hat das Flugzeug sicher gelandet',
            after: '.',
          },
          {
            id: '093-t8',
            before: 'Was',
            cue: 'bewegen (Präteritum: persuaded) / ihn / zu diesem Schritt',
            accepted: ['bewog ihn zu diesem Schritt'],
            displayAnswer: 'bewog ihn zu diesem Schritt',
            after: '?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '093-own',
      cue: {
        en: 'Write one German sentence making a Futur II guess about something someone probably did (use werden + Partizip II + haben/sein).',
        ne: 'कसैले अघि के गर्‍यो होला भनेर Futur II मा एउटा जर्मन वाक्य लेख्नुहोस् (werden + Partizip II + haben/sein)।',
      },
      example: 'Jonas wird den Brief wohl schon abgeschickt haben.',
      placeholder: {
        en: 'e.g. Sie wird den Zug wohl ... haben.',
        ne: 'जस्तै: Sie wird den Zug wohl ... haben.',
      },
      checkRule: {
        groups: [
          ['\\b(?:werde|wirst|wird|werden|werdet)\\b'],
          ['\\b(?:ge[a-zäöüß]{2,}|[a-zäöüß]{2,}ge[a-zäöüß]{2,}|(?:ab|an|auf|aus|bei|ein|fern|fest|fort|her|hin|los|mit|nach|vor|weg|weiter|zu|zur(?:ü|ue)ck|zusammen)?(?:be|ver|ent|er|zer|miss|emp|(?:ü|ue)ber|unter|um|durch|wieder)[a-zäöüß]{2,}(?:t|en)|[a-zäöüß]{2,}iert)\\s+(?:haben|sein)\\b'],
        ],
        minWords: 5,
        hint: {
          en: 'Use a form of werden in Slot 2 and end with Partizip II + haben or sein (e.g. "Er wird es vergessen haben.").',
          ne: 'ठाउँ २ मा werden र वाक्यको अन्त्यमा Partizip II + haben वा sein राख्नुहोस् (जस्तै: "Er wird es vergessen haben.")।',
        },
        success: {
          en: 'Spot-on C2 Futur II guess! Sounds completely natural.',
          ne: 'एकदम प्राकृतिक C2 Futur II अनुमान भयो!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 094 — Modalisierung, Bewertungsadverbien & Verben mit zu (scheinen, drohen, pflegen)
  // =========================================================================
  {
    id: '094',
    number: 94,
    sectionId: 10,
    stage: 4,
    cefr: 'C2',
    deTitle: 'Modalisierung, Bewertungsadverbien & Verben mit zu (scheinen, drohen, pflegen)',
    enTitle: 'Sounding balanced & C2-ready: careful wording & zu-verbs',
    neTitle: 'सन्तुलित र नरम तर्क, भाव देखाउने शब्द र scheinen / drohen + zu',
    enSubtitle: 'Balance C2 arguments with scheinen/drohen/pflegen + zu, haben/sein + zu, passive guesses, and sharp evaluation adverbs.',
    neSubtitle: 'बढाइचढाइ नगरी मिठो र सन्तुलित तर्क राख्न scheinen, drohen, haben/sein + zu र नरम शब्द चलाउनुहोस्।',
    patternPreview: 'Der Plan scheint zu klappen. · Das Projekt droht zu scheitern. · Er könnte verraten worden sein. · vorsichtshalber',
    sourceRef: 'C-Grammatik §1.2.3, §1.5.1, §1.5.3, §4.2',
    thumbScene: 'meeting-board',
    searchTerms: '094 94 c2 modalisierung, bewertungsadverbien & verben mit zu (scheinen, drohen, pflegen) sounding balanced & c2-ready: careful wording & zu-verbs सन्तुलित र नरम तर्क, भाव देखाउने शब्द र scheinen / drohen + zu balance c2 arguments with scheinen/drohen/pflegen + zu, haben/sein + zu, passive guesses, and sharp evaluation adverbs. बढाइचढाइ नगरी मिठो र सन्तुलित तर्क राख्न scheinen, drohen, haben/sein + zu र नरम शब्द चलाउनुहोस्। der plan scheint zu klappen. · das projekt droht zu scheitern. · er könnte verraten worden sein. · vorsichtshalber c-grammatik §1.2.3, §1.5.1, §1.5.3, §4.2',
    colorKey: {
      aLabel: {
        en: 'scheinen / drohen / pflegen + zu & passive guesses',
        ne: 'scheinen, drohen, pflegen + zu र प्यासिभ अनुमान',
      },
      bLabel: {
        en: 'haben/sein + zu & careful stance adverbs',
        ne: 'haben/sein + zu र सन्तुलित एड्भर्ब',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Modalverbähnliche Verben + zu: scheinen, drohen, pflegen, vermögen',
          en: 'Subtle zu-verbs that act like upgraded modal verbs',
          ne: 'मोडलजस्तै काम गर्ने खास zu-भर्बहरू',
        },
        explain: {
          en: 'Verbs like scheinen (seems to), drohen (risks/threatens to), versprechen (promises to), pflegen (habitually tends to), and vermögen (is able to) pair with zu + base verb to add crisp C2 nuance.',
          ne: 'scheinen (जस्तो देखिन्छ), drohen (जोखिममा छ), versprechen (राम्रो हुने देखिन्छ), pflegen (गर्ने बानी छ) र vermögen (सक्छ) सँग zu + मूल भर्ब जोडेर एकदमै निखारिएको C2 टोन आउँछ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der neue Plan ' },
              {
                text: 'scheint',
                tone: 'a',
                arrow: { en: 'seems to', ne: 'जस्तो देखिन्छ' },
                pos: 'top',
                align: 'right',
              },
              { text: ' tatsächlich ' },
              {
                text: 'zu klappen',
                tone: 'a',
                arrow: { en: 'zu + base verb', ne: 'zu + मूल भर्ब' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The new plan actually seems to be working.',
              ne: 'नयाँ योजना साँच्चै सफल हुने जस्तो देखिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Ohne Fördergelder ' },
              {
                text: 'droht',
                tone: 'a',
                arrow: { en: 'risks / threatens', ne: 'जोखिममा छ' },
                pos: 'top',
                align: 'right',
              },
              { text: ' das Projekt ' },
              {
                text: 'zu scheitern',
                tone: 'a',
                arrow: { en: 'no comma needed', ne: 'कमा चाहिँदैन' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Without funding, the project risks failing.',
              ne: 'आर्थिक सहयोगबिना यो प्रोजेक्ट असफल हुने जोखिममा छ।',
            },
          },
        ],
        scene: 'meeting-board',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Five C2 zu-verbs and their exact nuance',
            ne: '५ वटा C2 zu-भर्ब र तिनको ठ्याक्कै भाव',
          },
          headers: [
            { label: { en: 'Verb + zu', ne: 'भर्ब + zu' }, tone: 'a' },
            { label: { en: 'Plain meaning', ne: 'सरल अर्थ' } },
            { label: { en: 'Natural C2 example', ne: 'स्वाभाविक C2 उदाहरण' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'scheinen + zu', tone: 'a' }, { text: 'seems to (impression)' }, { text: 'Sie scheint müde zu sein.', tone: 'a' }],
            [{ text: 'drohen + zu', tone: 'a' }, { text: 'risks / threatens to (bad)' }, { text: 'Das Dach droht einzustürzen.', tone: 'a' }],
            [{ text: 'versprechen + zu', tone: 'a' }, { text: 'promises to (good)' }, { text: 'Der Abend verspricht spannend zu werden.', tone: 'a' }],
            [{ text: 'pflegen + zu', tone: 'a' }, { text: 'usually tends to (formal habit)' }, { text: 'Er pflegt früh aufzustehen.', tone: 'a' }],
            [{ text: 'vermögen + zu', tone: 'a' }, { text: 'is able to (elevated können)' }, { text: 'Nichts vermag ihn zu überzeugen.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Notice separable prefixes: zu slips right inside the verb (einzustürzen, aufzustehen)! And because these verbs act like modals, you normally do NOT put a comma before the zu-group.',
          ne: 'टुक्रिने प्रिफिक्स हुँदा zu बीचमा पस्छ (einzustürzen, aufzustehen)! यी भर्ब मोडलजस्तै भएकाले सामान्यतया zu अगाडि कमा राख्नु पर्दैन।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die Diskussion ' },
              { text: 'droht', tone: 'a' },
              { text: ' aus dem Ruder ' },
              { text: 'zu laufen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The discussion threatens to get out of hand.',
              ne: 'छलफल नियन्त्रणबाहिर जाने जोखिममा छ।',
            },
          },
          {
            parts: [
              { text: 'Mein Großvater ' },
              { text: 'pflegte', tone: 'a' },
              { text: ' nach dem Essen einen kurzen Spaziergang ' },
              { text: 'zu machen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'My grandfather used to take a short walk after meals.',
              ne: 'मेरो हजुरबुबाको खानापछि एकछिन टहलिने बानी थियो।',
            },
          },
          {
            parts: [
              { text: 'Diese kurzen Hinweise ' },
              { text: 'vermögen', tone: 'a' },
              { text: ' das Problem allein nicht ' },
              { text: 'zu lösen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'These brief hints alone cannot solve the problem.',
              ne: 'यी छोटा संकेतहरूले मात्र समस्या समाधान गर्न सक्दैनन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie läuft die Zusammenarbeit mit dem neuen Team?' }],
            gloss: { en: 'How is the collaboration with the new team going?', ne: 'नयाँ टिमसँग काम कस्तो चलिरहेको छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sehr gut — die Lösung ' },
              { text: 'verspricht', tone: 'a' },
              { text: ' wirklich hilfreich ' },
              { text: 'zu werden', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: 'Very well — the solution promises to be really helpful.', ne: 'एकदम राम्रो — यो उपाय साँच्चै काम लाग्ने जस्तो देखिन्छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'haben + zu, sein + zu & subjektives Passiv der Vergangenheit',
          en: 'Active must-do (haben + zu), passive must-be-done (sein + zu) & past passive guesses',
          ne: 'सक्रिय कर्तव्य (haben + zu), प्यासिभ नियम (sein + zu) र विगतको प्यासिभ अनुमान',
        },
        explain: {
          en: 'Use haben + zu when the subject MUST do something (active), sein + zu when something MUST/CAN be done (passive), and modal + Partizip II + worden sein to guess about a past passive event.',
          ne: 'कर्ताले नै गर्नैपर्ने काममा haben + zu (सक्रिय), कुनै काम गरिनुपर्ने वा गर्न सकिनेमा sein + zu (प्यासिभ), अनि विगतमा कसैद्वारा गरिएको हुन सक्छ भन्न modal + Partizip II + worden sein चलाइन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wir ' },
              {
                text: 'haben',
                tone: 'b',
                arrow: { en: 'active: we must', ne: 'सक्रिय: हामीले गर्नैपर्छ' },
                pos: 'top',
                align: 'right',
              },
              { text: ' diese Regeln ' },
              {
                text: 'zu beachten',
                tone: 'b',
                arrow: { en: '= müssen beachten', ne: 'müssen जस्तै अर्थ' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We have to observe these rules.',
              ne: 'हामीले यी नियमहरू पालना गर्नैपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Der Informant ' },
              {
                text: 'könnte',
                tone: 'a',
                arrow: { en: 'cautious guess', ne: 'सचेत अनुमान' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'verraten worden sein',
                tone: 'a',
                arrow: { en: 'past passive end', ne: 'विगत प्यासिभ अन्त्य' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The informant might have been betrayed.',
              ne: 'त्यो सुराकीलाई कसैले धोका दिएको हुन सक्छ।',
            },
          },
        ],
        scene: 'job-interview',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Compare active haben + zu, passive sein + zu, and past passive guesses',
            ne: 'haben + zu, sein + zu र विगतको प्यासिभ अनुमानको तुलना',
          },
          headers: [
            { label: { en: 'Pattern', ne: 'प्याटर्न' } },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'haben + zu + Verb', tone: 'b' }, { text: 'Active obligation (müssen)' }, { text: 'Sie haben den Vertrag zu prüfen.', tone: 'b' }],
            [{ text: 'sein + zu + Verb', tone: 'b' }, { text: 'Passive must / can be done' }, { text: 'Der Vertrag ist genau zu prüfen.', tone: 'b' }],
            [{ text: 'muss/könnte/dürfte + PII + worden sein', tone: 'a' }, { text: 'Guess about past passive' }, { text: 'Die Akte muss vertauscht worden sein.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Notice the exact ending for past passive guesses: ALWAYS "worden sein" (never "geworden sein"!). Say "Der Fehler dürfte längst behoben worden sein", not "geworden sein".',
          ne: 'विगतको प्यासिभ अनुमानमा अन्त्य सधैँ "worden sein" हुन्छ ("geworden sein" कहिल्यै होइन!)। "Der Fehler dürfte behoben worden sein" भन्नुहोस्, "geworden sein" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die Sicherheitsvorschriften ' },
              { text: 'sind', tone: 'b' },
              { text: ' von allen Gästen ' },
              { text: 'einzuhalten', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The safety rules must be followed by all guests.',
              ne: 'सबै पाहुनाले सुरक्षाका नियमहरू पालना गर्नुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Diese Einstellung ' },
              { text: 'ist', tone: 'b' },
              { text: ' im Menü ganz leicht ' },
              { text: 'zu ändern', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'This setting can be changed very easily in the menu.',
              ne: 'यो सेटिङ मेनुमा सजिलै बदल्न सकिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Das Passwort ' },
              { text: 'muss', tone: 'a' },
              { text: ' unbemerkt ' },
              { text: 'geändert worden sein', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The password must have been changed unnoticed.',
              ne: 'पासवर्ड थाहा नपाई कसैले बदलेको हुनुपर्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Warum fehlt dieser Abschnitt plötzlich im Protokoll?' }],
            gloss: { en: 'Why is this section suddenly missing from the minutes?', ne: 'मिटिङको टिपोटबाट यो भाग एक्कासि किन हरायो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Er ' },
              { text: 'dürfte', tone: 'a' },
              { text: ' beim Speichern versehentlich ' },
              { text: 'gelöscht worden sein', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: 'It was probably accidentally deleted while saving.', ne: 'सेभ गर्ने बेला झुक्किएर डिलिट भएको हुनुपर्छ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Bewertungs- & Einschränkungsadverbien',
          en: 'Trading loud extremes for balanced C2 stance adverbs',
          ne: 'ठाडो "सधैँ/कहिल्यै" को सट्टा सन्तुलित C2 एड्भर्बहरू',
        },
        explain: {
          en: 'Instead of black-and-white words like immer, nie, or schlecht, C2 speakers add compact evaluation and hedging adverbs like glücklicherweise, vorsichtshalber, weitgehend, durchaus, and keinesfalls.',
          ne: 'ठाडो "immer / nie / schlecht" भन्नुको साटो glücklicherweise (धन्न), vorsichtshalber (सावधानीका लागि), weitgehend (धेरै हदसम्म), durchaus (पक्कै पनि) र keinesfalls (कुनै हालतमा होइन) जस्ता एड्भर्बले कुरा सन्तुलित र परिपक्व सुनिन्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Vorsichtshalber',
                tone: 'b',
                arrow: { en: 'Slot 1: just in case', ne: 'ठाउँ १: सावधानीका लागि' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'sollten wir',
                arrow: { en: 'verb right in Slot 2', ne: 'भर्ब ठाउँ २ मै' },
                align: 'left',
              },
              { text: ' eine Kopie anfertigen.' },
            ],
            gloss: {
              en: 'Just to be safe, we should make a copy.',
              ne: 'सावधानीका लागि हामीले एउटा कपी बनाएर राख्नुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Der Vorschlag ist ' },
              {
                text: 'durchaus',
                tone: 'b',
                arrow: { en: 'quite / indeed', ne: 'राम्रै / पक्कै' },
                pos: 'top',
                align: 'right',
              },
              { text: ' sinnvoll, aber nur ' },
              {
                text: 'bedingt',
                tone: 'b',
                arrow: { en: 'only partly', ne: 'आंशिक रूपमा मात्र' },
                align: 'left',
              },
              { text: ' umsetzbar.' },
            ],
            gloss: {
              en: 'The proposal is quite sensible, yet only partly doable.',
              ne: 'यो प्रस्ताव राम्रै छ, तर आंशिक रूपमा मात्र लागू गर्न सकिन्छ।',
            },
          },
        ],
        scene: 'opinion-table-chat',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'C2 stance adverbs: attitude, caution & careful degree',
            ne: 'भाव, सावधानी र सन्तुलन देखाउने C2 एड्भर्बहरू',
          },
          headers: [
            { label: { en: 'Adverb', ne: 'एड्भर्ब' }, tone: 'b' },
            { label: { en: 'Everyday meaning', ne: 'सरल अर्थ' } },
            { label: { en: 'Quick example', ne: 'छोटो उदाहरण' } },
          ],
          rows: [
            [{ text: 'glücklicherweise / dummerweise', tone: 'b' }, { text: 'luckily / foolishly' }, { text: 'Glücklicherweise kam Hilfe.' }],
            [{ text: 'vorsichtshalber / schlimmstenfalls', tone: 'b' }, { text: 'as a precaution / at worst' }, { text: 'Schlimmstenfalls warten wir.' }],
            [{ text: 'weitgehend / bedingt / kaum', tone: 'b' }, { text: 'largely / partly / hardly' }, { text: 'Das stimmt weitgehend.' }],
            [{ text: 'durchaus / keinesfalls', tone: 'b' }, { text: 'quite indeed / by no means' }, { text: 'Das ist keinesfalls sicher.' }],
            [{ text: 'meines Erachtens', tone: 'b' }, { text: 'in my view (formal)' }, { text: 'Meines Erachtens reicht das.' }],
          ],
        },
        memo: {
          en: 'Goethe C2 essays reward careful, measured arguments over loud extremes! Swapping flat "Das ist schlecht" for "Meines Erachtens scheint dieser Ansatz kaum tragfähig zu sein" immediately unlocks C2 tone.',
          ne: 'Goethe C2 लेखनमा ठाडो र चर्को कुरा भन्दा सन्तुलित र नरम तर्कलाई धेरै नम्बर आउँछ! सीधा "Das ist schlecht" को सट्टा "Das scheint kaum sinnvoll zu sein" वा "Meines Erachtens..." चलाउनुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Dummerweise', tone: 'b' },
              { text: ' habe ich meinen Ausweis im Büro liegen lassen.' },
            ],
            gloss: {
              en: 'Foolishly, I left my ID card at the office.',
              ne: 'आफ्नै गल्तीले मैले मेरो परिचयपत्र अफिसमै छोडेछु।',
            },
          },
          {
            parts: [
              { text: 'Meines Erachtens', tone: 'b' },
              { text: ' ist dieses Problem ' },
              { text: 'keinesfalls', tone: 'b' },
              { text: ' unlösbar.' },
            ],
            gloss: {
              en: 'In my view, this problem is by no means unsolvable.',
              ne: 'मेरो विचारमा यो समस्या कुनै हालतमा समाधान नहुने खालको होइन।',
            },
          },
          {
            parts: [
              { text: 'Die Ergebnisse stimmen ' },
              { text: 'weitgehend', tone: 'b' },
              { text: ' mit unserer Prognose überein.' },
            ],
            gloss: {
              en: 'The results largely agree with our forecast.',
              ne: 'नतिजाहरू धेरै हदसम्म हाम्रो अनुमानसँग मिल्छन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Glaubst du, dass die neue Regelung alle Probleme löst?' }],
            gloss: { en: 'Do you think the new rule solves all the problems?', ne: 'के नयाँ नियमले सबै समस्या समाधान गर्छ जस्तो लाग्छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sie hilft ' },
              { text: 'durchaus', tone: 'b' },
              { text: ', aber ' },
              { text: 'meines Erachtens', tone: 'b' },
              { text: ' reicht sie allein ' },
              { text: 'kaum', tone: 'b' },
              { text: ' aus.' },
            ],
            gloss: { en: 'It certainly helps, yet in my view it is hardly enough on its own.', ne: 'यसले राम्रै मद्दत त गर्छ, तर मेरो विचारमा यो एक्लै त्यति पर्याप्त हुँदैन।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Add subtle C2 attitude with scheinen, drohen, versprechen, pflegen, or vermögen + zu (Das Projekt droht zu scheitern).',
        'Use haben + zu for active duty, sein + zu for passive duty/possibility, and modal + Partizip II + worden sein for past passive guesses (Die Akte könnte vertauscht worden sein).',
        'Replace flat absolutes with sharp stance adverbs like vorsichtshalber, weitgehend, durchaus, keinesfalls, and meines Erachtens (Vorsichtshalber prüfen wir alles noch einmal).',
      ],
      ne: [
        'scheinen, drohen, versprechen, pflegen वा vermögen + zu ले वाक्यमा सूक्ष्म C2 भाव थप्छ (Das Projekt droht zu scheitern)।',
        'सक्रिय कर्तव्यमा haben + zu, प्यासिभमा sein + zu र विगत प्यासिभ अनुमानमा modal + Partizip II + worden sein चलाउनुहोस् (Die Akte könnte vertauscht worden sein)।',
        'ठाडो शब्दको सट्टा vorsichtshalber, weitgehend, durchaus, keinesfalls र meines Erachtens जस्ता सन्तुलित शब्द राख्नुहोस् (Vorsichtshalber prüfen wir alles noch einmal)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the exact C2 shade of meaning', ne: 'सही C2 भाव भएको शब्द छान्नुहोस्' },
        instruction: { en: 'Choose the verb or stance adverb that fits the context.', ne: 'प्रसङ्गसँग मिल्ने भर्ब वा एड्भर्ब छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Wegen der hohen Kosten',
          options: ['droht', 'verspricht'],
          circled: 'droht',
          after: 'die Firma insolvent zu werden.',
        },
        slashItems: [
          { id: '094-s1', before: 'Die neue Methode', options: ['verspricht', 'droht'], correct: 'verspricht', after: 'ein großer Erfolg zu werden.' },
          { id: '094-s2', before: 'Alle Unterlagen', options: ['haben', 'sind'], correct: 'sind', after: 'bis Montag digital einzureichen.' },
          { id: '094-s3', before: '', options: ['Vorsichtshalber', 'Dummerweise'], correct: 'Vorsichtshalber', after: 'speichere ich die Datei zusätzlich in der Cloud.' },
          { id: '094-s4', before: 'Das Ergebnis ist', options: ['keinesfalls', 'weitgehend'], correct: 'keinesfalls', after: 'endgültig — wir brauchen noch mehr Daten.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Upgrade to C2 zu-verbs', ne: 'C2 zu-भर्बमा बदल्नुहोस्' },
        instruction: { en: 'Rewrite each plain sentence using the verb in parentheses + zu.', ne: 'कोष्ठकको भर्ब + zu प्रयोग गरेर वाक्य बदल्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Man befürchtet, dass die Brücke einstürzt. -> Die Brücke',
          cue: 'drohen / einstürzen',
          answer: 'droht einzustürzen',
          after: '.',
        },
        transformItems: [
          {
            id: '094-t1',
            before: 'Es hat den Anschein, dass der Plan funktioniert. -> Der Plan',
            cue: 'scheinen / funktionieren',
            accepted: ['scheint zu funktionieren'],
            displayAnswer: 'scheint zu funktionieren',
            after: '.',
          },
          {
            id: '094-t2',
            before: 'Er trinkt normalerweise morgens Tee. -> Er',
            cue: 'pflegen / morgens Tee / trinken',
            accepted: ['pflegt morgens Tee zu trinken'],
            displayAnswer: 'pflegt morgens Tee zu trinken',
            after: '.',
          },
          {
            id: '094-t3',
            before: 'Wir müssen diese Frist einhalten. -> Wir',
            cue: 'haben / diese Frist / einhalten',
            accepted: ['haben diese Frist einzuhalten'],
            displayAnswer: 'haben diese Frist einzuhalten',
            after: '.',
          },
          {
            id: '094-t4',
            before: 'Niemand konnte sie überzeugen. -> Niemand',
            cue: 'vermögen (Präteritum) / sie / überzeugen',
            accepted: ['vermochte sie zu überzeugen', 'vermochte sie zu ueberzeugen'],
            displayAnswer: 'vermochte sie zu überzeugen',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Build past passive guesses & sein + zu', ne: 'प्यासिभ अनुमान र sein + zu बनाउनुहोस्' },
        instruction: { en: 'Complete each sentence using sein + zu or modal + Partizip II + worden sein.', ne: 'sein + zu वा modal + Partizip II + worden sein प्रयोग गरेर पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Der Brief (müssen / übersehen / Passiv Vergangenheit) -> Der Brief',
          cue: 'muss / übersehen worden sein',
          answer: 'muss übersehen worden sein',
          after: '.',
        },
        transformItems: [
          {
            id: '094-t5',
            before: 'Die Tür muss immer abgeschlossen werden. -> Die Tür',
            cue: 'sein / immer / abschließen',
            accepted: ['ist immer abzuschließen', 'ist immer abzuschliessen'],
            displayAnswer: 'ist immer abzuschließen',
            after: '.',
          },
          {
            id: '094-t6',
            before: 'Vielleicht wurde der Termin verschoben. -> Der Termin',
            cue: 'könnte / verschieben / Passiv Vergangenheit',
            accepted: ['könnte verschoben worden sein', 'koennte verschoben worden sein'],
            displayAnswer: 'könnte verschoben worden sein',
            after: '.',
          },
          {
            id: '094-t7',
            before: 'Wahrscheinlich wurde das Paket schon geliefert. -> Das Paket',
            cue: 'dürfte / schon / liefern / Passiv Vergangenheit',
            accepted: ['dürfte schon geliefert worden sein', 'duerfte schon geliefert worden sein'],
            displayAnswer: 'dürfte schon geliefert worden sein',
            after: '.',
          },
          {
            id: '094-t8',
            before: 'Die Lösung kann leicht gefunden werden. -> Die Lösung',
            cue: 'sein / leicht / finden',
            accepted: ['ist leicht zu finden'],
            displayAnswer: 'ist leicht zu finden',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '094-own',
      cue: {
        en: 'Write one balanced C2 opinion using scheinen/drohen + zu OR a stance adverb like meines Erachtens, durchaus, or vorsichtshalber.',
        ne: 'scheinen/drohen + zu वा meines Erachtens, durchaus, vorsichtshalber प्रयोग गरेर एउटा सन्तुलित C2 वाक्य लेख्नुहोस्।',
      },
      example: 'Meines Erachtens scheint der neue Plan durchaus zu funktionieren.',
      placeholder: {
        en: 'e.g. Meines Erachtens scheint ... zu ...',
        ne: 'जस्तै: Meines Erachtens scheint ... zu ...',
      },
      checkRule: {
        groups: [
          ['(?:\\b(?:scheine|scheinst|scheint|scheinen|schienen?|drohe|drohst|droht|drohen|drohten?|verspreche|versprichst|verspricht|versprechen|versprachen?|pflege|pflegst|pflegt|pflegen|pflegten?|vermag|vermagst|verm(?:ö|oe)gen|vermochten?)\\b.{1,55}zu|\\b(?:meines\\s+erachtens|durchaus|vorsichtshalber|schlimmstenfalls|weitgehend|keinesfalls|gl(?:ü|ue)cklicherweise|dummerweise|bedingt)\\b|\\bworden\\s+sein\\b|\\b(?:habe|hast|hat|haben|bin|bist|ist|sind)\\b.{1,45}(?:\\bzu\\s+[a-zäöüß]+|[a-zäöüß]+zu[a-zäöüß]+en\\b))'],
          ['\\b(?:der|die|das|ein|eine|ich|wir|uns|er|sie|es|man|dieser|diese|dieses|alle|viele|mein|meine|unser|unsere)\\b'],
        ],
        minWords: 5,
        hint: {
          en: 'Include scheinen/drohen + zu or a C2 adverb like meines Erachtens, durchaus, or vorsichtshalber.',
          ne: 'वाक्यमा scheinen/drohen + zu वा meines Erachtens, durchaus, vorsichtshalber मध्ये कुनै शब्द राख्नुहोस्।',
        },
        success: {
          en: 'Super balanced and natural C2 wording!',
          ne: 'एकदम सन्तुलित र मिठो C2 वाक्य भयो!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 095 — Wortbildung I: Verbpräfixe, Doppel-Genus & Doppelplural
  // =========================================================================
  {
    id: '095',
    number: 95,
    sectionId: 10,
    stage: 4,
    cefr: 'C2',
    deTitle: 'Wortbildung I: Verbpräfixe, Doppel-Genus & Doppelplural',
    enTitle: 'Word building part 1: verb prefixes, twin-gender & twin-plural nouns',
    neTitle: 'शब्द बनाउने कला १: भर्बका प्रिफिक्स, दोहोरो जेन्डर र दोहोरो प्लुरल',
    enSubtitle: 'Decode new C2 verbs by prefix logic (be-, ver-, ent-, er-, zer-, miss-) and master nouns whose article or plural flips the meaning.',
    neSubtitle: 'प्रिफिक्स हेरेरै नयाँ C2 भर्बको अर्थ निकाल्नुहोस् (ver-, ent-, zer-) र आर्टिकल वा प्लुरल बदलिँदा अर्थ फेरिने शब्द चिन्नुहोस्।',
    patternPreview: 'ver- / ent- / zer- · der See (lake) vs. die See (sea) · die Bänke (benches) vs. die Banken (banks)',
    sourceRef: 'C-Grammatik §2.1.1, §2.1.2',
    thumbScene: 'classroom-campus',
    searchTerms: '095 95 c2 wortbildung i: verbpräfixe, doppel-genus & doppelplural word building part 1: verb prefixes, twin-gender & twin-plural nouns शब्द बनाउने कला १: भर्बका प्रिफिक्स, दोहोरो जेन्डर र दोहोरो प्लुरल decode new c2 verbs by prefix logic (be-, ver-, ent-, er-, zer-, miss-) and master nouns whose article or plural flips the meaning. प्रिफिक्स हेरेरै नयाँ c2 भर्बको अर्थ निकाल्नुहोस् (ver-, ent-, zer-) र आर्टिकल वा प्लुरल बदलिँदा अर्थ फेरिने शब्द चिन्नुहोस्। ver- / ent- / zer- · der see (lake) vs. die see (sea) · die bänke (benches) vs. die banken (banks) c-grammatik §2.1.1, §2.1.2',
    colorKey: {
      aLabel: {
        en: 'Verb prefix meanings (be-, ver-, ent-, er-, zer-, miss-)',
        ne: 'भर्ब प्रिफिक्सको अर्थ (be-, ver-, ent-, zer-)',
      },
      bLabel: {
        en: 'Twin-gender (der/die See) & twin-plural (Bänke/Banken)',
        ne: 'दोहोरो जेन्डर (der/die See) र प्लुरल (Bänke/Banken)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Untrennbare Verbpräfixe knacken: be-, ver-, ent-, er-, zer-, miss-',
          en: 'Six verb prefixes that decode hundreds of unfamiliar C2 verbs',
          ne: 'प्रिफिक्स हेरेरै नयाँ C2 भर्बको अर्थ बुझ्ने ६ साँचो',
        },
        explain: {
          en: 'German inseparable prefixes carry clear core meanings: be- adds a direct object, ver- signals a mistake or using up, ent- means away/uncover, er- means achieving a goal, zer- means breaking to pieces, and miss- means going wrong.',
          ne: 'नटुक्रिने ६ प्रिफिक्सको स्पष्ट अर्थ हुन्छ: be- ले सीधा अब्जेक्ट जोड्छ, ver- ले गल्ती वा सकिनु, ent- ले हटाउनु/पत्ता लगाउनु, er- ले हासिल गर्नु, zer- ले टुक्राटुक्रा पार्नु र miss- ले बिग्रिनु/नकारात्मक अर्थ दिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi ' },
              {
                text: 'beantwortet',
                tone: 'a',
                arrow: { en: 'be- + direct object', ne: 'be- + सीधा अब्जेक्ट' },
                pos: 'top',
                align: 'right',
              },
              { text: ' die Frage, ohne sich dabei zu ' },
              {
                text: 'versprechen',
                tone: 'a',
                arrow: { en: 'ver- = slip/mistake', ne: 'ver- = बोल्दा गल्ती' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi answers the question without stumbling over her words.',
              ne: 'लक्ष्मी जिब्रो नचिप्ल्याई प्रश्नको उत्तर दिन्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              {
                text: 'entsorgen',
                tone: 'a',
                arrow: { en: 'ent- = get rid of', ne: 'ent- = हटाउनु/फाल्नु' },
                pos: 'top',
                align: 'right',
              },
              { text: ' die ' },
              {
                text: 'zerbrochenen',
                tone: 'a',
                arrow: { en: 'zer- = into pieces', ne: 'zer- = टुक्राटुक्रा' },
                align: 'left',
              },
              { text: ' Gläser sofort.' },
            ],
            gloss: {
              en: 'We dispose of the shattered glasses right away.',
              ne: 'हामी फुटेका गिलासहरू तुरुन्तै तह लगाउँछौँ।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Six C2 prefix keys — never separable, never take ge- in Partizip II',
            ne: '६ वटा C2 प्रिफिक्स — कहिल्यै टुक्रिँदैनन् र Partizip II मा ge- लिँदैनन्',
          },
          headers: [
            { label: { en: 'Prefix', ne: 'प्रिफिक्स' }, tone: 'a' },
            { label: { en: 'Core clue', ne: 'मुख्य संकेत' } },
            { label: { en: 'Examples', ne: 'उदाहरण' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'be-', tone: 'a' }, { text: 'Direct object (no preposition)' }, { text: 'beantworten, besprechen, besuchen', tone: 'a' }],
            [{ text: 'ver-', tone: 'a' }, { text: 'Mistake / use up / change' }, { text: 'sich verlaufen, verbrauchen, verbessern', tone: 'a' }],
            [{ text: 'ent-', tone: 'a' }, { text: 'Remove / uncover / start' }, { text: 'entsorgen, entdecken, entstehen', tone: 'a' }],
            [{ text: 'er-', tone: 'a' }, { text: 'Reach a goal / achieve' }, { text: 'erreichen, erlernen, erarbeiten', tone: 'a' }],
            [{ text: 'zer-', tone: 'a' }, { text: 'Smash / break into pieces' }, { text: 'zerbrechen, zerstören, zerreißen', tone: 'a' }],
            [{ text: 'miss-', tone: 'a' }, { text: 'Fail / bad / opposite' }, { text: 'misslingen, misstrauen, missverstehen', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Instead of memorizing thousands of isolated C2 words, decode prefix + root! Even if you have never seen "entkalken" or "zerschneiden", ent- (remove) + Kalk (limescale) = descale, and zer- (to pieces) + schneiden = cut to pieces.',
          ne: 'हजारौँ C2 शब्द छुट्टाछुट्टै रट्नुको सट्टा प्रिफिक्स + मूल शब्द जोडेर अर्थ निकाल्नुहोस्! नदेखेको शब्द "zerschneiden" आए पनि zer- (टुक्रा) + schneiden (काट्नु) = टुक्राटुक्रा काट्नु भनेर तुरुन्तै चिनिन्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Unser erster Versuch ist leider ' },
              { text: 'misslungen', tone: 'a' },
              { text: ', aber wir haben viel daraus gelernt.' },
            ],
            gloss: {
              en: 'Our first attempt failed, unfortunately, yet we learned a lot from it.',
              ne: 'हाम्रो पहिलो प्रयास असफल भयो, तर त्यसबाट धेरै सिक्यौँ।',
            },
          },
          {
            parts: [
              { text: 'In wenigen Jahren hat sich das Stadtbild völlig ' },
              { text: 'verändert', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Within a few years, the cityscape has completely changed.',
              ne: 'केही वर्षमै सहरको रूप पूरै फेरिएको छ।',
            },
          },
          {
            parts: [
              { text: 'Durch gezieltes Training konnte Tobias ein hohes Niveau ' },
              { text: 'erreichen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Through focused training, Tobias managed to reach a high level.',
              ne: 'निरन्तर अभ्यासबाट टोबियासले उच्च स्तर हासिल गर्न सक्यो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du dich auf dem Weg hierher wieder verlaufen?' }],
            gloss: { en: 'Did you get lost on the way here again?', ne: 'यहाँ आउने बाटोमा फेरि बाटो बिरायौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein, diesmal habe ich sogar eine tolle Abkürzung ' },
              { text: 'entdeckt', tone: 'a' },
              { text: '!' },
            ],
            gloss: { en: 'No, this time I even discovered a great shortcut!', ne: 'अहँ, यसपालि त मैले गज्जबको छोटो बाटो पो पत्ता लगाएँ!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Doppel-Genus: anderer Artikel, andere Bedeutung',
          en: 'Nouns whose meaning flips completely with der, die, or das',
          ne: 'आर्टिकल बदलिँदै अर्थ पूरै फेरिने चर्चित नाउनहरू',
        },
        explain: {
          en: 'Some high-frequency German nouns share the exact same spelling but mean completely different things depending on whether they take der, die, or das.',
          ne: 'केही जर्मन शब्दको हिज्जे एउटै हुन्छ, तर अगाडि der, die कि das लाग्छ भन्नेमा तिनको अर्थ पूरै बदलिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Am Wochenende schwimmen wir ' },
              {
                text: 'im See',
                tone: 'b',
                arrow: { en: 'der See = lake', ne: 'der See = ताल' },
                pos: 'top',
                align: 'right',
              },
              { text: ', im Sommer fahren wir an ' },
              {
                text: 'die See',
                tone: 'b',
                arrow: { en: 'die See = sea', ne: 'die See = समुद्र' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'On the weekend we swim in the lake; in summer we go to the sea.',
              ne: 'विकएन्डमा हामी तालमा पौडिन्छौँ, गर्मीमा समुद्रतिर जान्छौँ।',
            },
          },
          {
            parts: [
              {
                text: 'Der Leiter',
                tone: 'b',
                arrow: { en: 'der = manager', ne: 'der = प्रमुख' },
                pos: 'top',
                align: 'right',
              },
              { text: ' der Werkstatt holt schnell ' },
              {
                text: 'die Leiter',
                tone: 'b',
                arrow: { en: 'die = ladder', ne: 'die = भर्‍याङ' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The workshop manager quickly fetches the ladder.',
              ne: 'वर्कसपका प्रमुखले छिट्टै भर्‍याङ ल्याउँछन्।',
            },
          },
        ],
        scene: 'thinking-pause',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Five must-know double-gender pairs for C2 reading & writing',
            ne: 'C2 का लागि जान्नैपर्ने ५ दोहोरो जेन्डर जोडी',
          },
          headers: [
            { label: { en: 'Word', ne: 'शब्द' } },
            { label: { en: 'Article A + meaning', ne: 'आर्टिकल A + अर्थ' } },
            { label: { en: 'Article B (+ C) + meaning', ne: 'आर्टिकल B (+ C) + अर्थ' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'See' }, { text: 'der See (lake)' }, { text: 'die See (sea / ocean)', tone: 'b' }],
            [{ text: 'Leiter' }, { text: 'der Leiter (leader / manager)' }, { text: 'die Leiter (ladder)', tone: 'b' }],
            [{ text: 'Band' }, { text: 'der Band (book volume)' }, { text: 'das Band (ribbon) · die Band (music band)', tone: 'b' }],
            [{ text: 'Gehalt' }, { text: 'das Gehalt (salary)' }, { text: 'der Gehalt (content / percentage)', tone: 'b' }],
            [{ text: 'Teil' }, { text: 'der Teil (part of a whole)' }, { text: 'das Teil (single piece / component)', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Watch out for "das Gehalt" (salary, plural: die Gehälter) vs. "der Gehalt" (content, e.g. der Fettgehalt). Say "Sie bekommt ein gutes Gehalt", not "einen guten Gehalt"!',
          ne: 'तलबलाई सधैँ "das Gehalt" भनिन्छ (जस्तै: ein gutes Gehalt), अनि कुनै वस्तुभित्रको मात्रालाई "der Gehalt" (जस्तै: der Zuckergehalt)। "einen guten Gehalt" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ich habe ' },
              { text: 'den ersten Band', tone: 'b' },
              { text: ' der Trilogie gelesen und ' },
              { text: 'das rote Band', tone: 'b' },
              { text: ' als Lesezeichen genutzt.' },
            ],
            gloss: {
              en: 'I read the first volume of the trilogy and used the red ribbon as a bookmark.',
              ne: 'मैले तीन भागको किताबको पहिलो भाग पढेँ र रातो रिबनलाई बुकमार्क बनाएँ।',
            },
          },
          {
            parts: [
              { text: 'Der zweite Teil', tone: 'b' },
              { text: ' des Films war noch spannender als der erste.' },
            ],
            gloss: {
              en: 'The second part of the movie was even more exciting than the first.',
              ne: 'फिल्मको दोस्रो भाग पहिलोभन्दा अझ रोचक थियो।',
            },
          },
          {
            parts: [
              { text: 'Beim Zusammenbauen des Regals fehlte ' },
              { text: 'ein kleines Teil', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'While assembling the shelf, one small piece was missing.',
              ne: 'दराज जोड्दा एउटा सानो टुक्रा हराएको थियो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wie hoch ist eigentlich ' },
              { text: 'der Fettgehalt', tone: 'b' },
              { text: ' in diesem Bio-Joghurt?' },
            ],
            gloss: { en: 'How high is the fat content in this organic yogurt, actually?', ne: 'यो अर्ग्यानिक दहीमा फ्याटको मात्रा कति छ नि?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nur 1,5 Prozent — teuer ist er zwar, aber dafür reicht ' },
              { text: 'das Gehalt', tone: 'b' },
              { text: ' zum Glück noch!' },
            ],
            gloss: { en: 'Only 1.5 percent — it is pricey, sure, but luckily my salary still covers it!', ne: '१.५ प्रतिशत मात्र — महँगो त छ, तर धन्न तलबले अझै भ्याउँछ!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Doppelplural: Bänke vs. Banken, Wörter vs. Worte',
          en: 'Double-plural nouns where the ending changes the meaning',
          ne: 'प्लुरल रूप फरक पर्दा अर्थ बदलिने नाउनहरू',
        },
        explain: {
          en: 'A handful of common German nouns have two distinct plural forms — choosing Bänke vs. Banken or Wörter vs. Worte tells your listener immediately which meaning you want.',
          ne: 'केही चल्तीका जर्मन नाउनका दुईवटा फरक प्लुरल हुन्छन् — Bänke कि Banken, Wörter कि Worte भनेर छान्नेबित्तिकै सुन्ने मान्छेले ठ्याक्कै अर्थ बुझ्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Im Park stehen neue ' },
              {
                text: 'Bänke',
                tone: 'b',
                arrow: { en: 'park benches', ne: 'पार्कका बेन्चहरू' },
                pos: 'top',
                align: 'right',
              },
              { text: ', aber in der Altstadt schließen zwei ' },
              {
                text: 'Banken',
                tone: 'b',
                arrow: { en: 'money banks', ne: 'पैसाका बैंकहरू' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'There are new benches in the park, yet two banks are closing in the old town.',
              ne: 'पार्कमा नयाँ बेन्चहरू राखिएका छन्, तर पुरानो सहरमा दुईवटा बैंक बन्द हुँदै छन्।',
            },
          },
          {
            parts: [
              { text: 'Dieser Satz hat zehn ' },
              {
                text: 'Wörter',
                tone: 'b',
                arrow: { en: 'counted words', ne: 'गनिने छुट्टा शब्द' },
                pos: 'top',
                align: 'right',
              },
              { text: ', aber seine ' },
              {
                text: 'Worte',
                tone: 'b',
                arrow: { en: 'spoken message', ne: 'बोलेका भनाइहरू' },
                align: 'left',
              },
              { text: ' werde ich nie vergessen.' },
            ],
            gloss: {
              en: 'This sentence has ten words, yet I will never forget his words.',
              ne: 'यो वाक्यमा दस शब्द छन्, तर उनको भनाइ म कहिल्यै बिर्सन्नँ।',
            },
          },
        ],
        scene: 'bank-post-desk',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Classic German double-plural pairs',
            ne: 'जर्मनका चर्चित दोहोरो प्लुरल जोडीहरू',
          },
          headers: [
            { label: { en: 'Singular', ne: 'एकवचन' } },
            { label: { en: 'Plural 1 + meaning', ne: 'प्लुरल १ + अर्थ' } },
            { label: { en: 'Plural 2 + meaning', ne: 'प्लुरल २ + अर्थ' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'die Bank' }, { text: 'die Bänke (benches)' }, { text: 'die Banken (financial banks)', tone: 'b' }],
            [{ text: 'das Wort' }, { text: 'die Wörter (single / counted words)' }, { text: 'die Worte (connected remarks / quotes)', tone: 'b' }],
            [{ text: 'das/der Schild' }, { text: 'die Schilder (street / shop signs)' }, { text: 'die Schilde (shields)', tone: 'b' }],
            [{ text: 'der/das Band' }, { text: 'die Bände (book volumes)' }, { text: 'die Bänder (ribbons / tapes)', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Easy rule for Wörter vs. Worte: if you can COUNT them on a page or look them up in a dictionary, use Wörter ("Ich lerne 20 neue Wörter"). If they form a meaningful message or quote, use Worte ("Danke für deine lieben Worte!").',
          ne: 'Wörter र Worte छुट्याउने सजिलो तरिका: शब्दकोशमा खोजिने वा गनिने शब्द भए Wörter ("२० वटा नयाँ शब्द"), अनि कसैको भावपूर्ण भनाइ वा सन्देश भए Worte ("तिम्रो मिठो बोलीका लागि धन्यवाद")!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Auf der Autobahn waren alle ' },
              { text: 'Schilder', tone: 'b' },
              { text: ' wegen des Nebels kaum lesbar.' },
            ],
            gloss: {
              en: 'On the highway, all signs were barely readable because of the fog.',
              ne: 'कुहिरोले गर्दा हाइवेका सबै साइनबोर्ड बल्लतल्ल पढिन्थे।',
            },
          },
          {
            parts: [
              { text: 'Im Museum sahen wir mittelalterliche Schwerter und ' },
              { text: 'Schilde', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'In the museum we saw medieval swords and shields.',
              ne: 'म्युजियममा हामीले मध्यकालीन तरबार र ढालहरू देख्यौँ।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi notiert sich jeden Abend zehn neue ' },
              { text: 'Wörter', tone: 'b' },
              { text: ' aus der Zeitung.' },
            ],
            gloss: {
              en: 'Every evening Lakshmi writes down ten new words from the newspaper.',
              ne: 'लक्ष्मी हरेक बेलुका पत्रिकाबाट दस वटा नयाँ शब्द टिप्छिन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Hast du wirklich alle drei ' },
              { text: 'Bände', tone: 'b' },
              { text: ' an einem Wochenende gelesen?' },
            ],
            gloss: { en: 'Did you really read all three volumes in one weekend?', ne: 'साँच्चै एउटै विकएन्डमा तीनै भाग पढेर सक्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, ich war so gefesselt — dafür fehlen mir echt die ' },
              { text: 'Worte', tone: 'b' },
              { text: '!' },
            ],
            gloss: { en: 'Yes, I was so hooked — I really have no words for it!', ne: 'अँ, यति रमाइलो लाग्यो कि बयान गर्ने शब्दै छैन!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Decode unfamiliar C2 verbs with six core inseparable prefixes: be-, ver-, ent-, er-, zer-, miss- (entsorgen, zerbrechen, misslingen).',
        'Watch the article on double-gender nouns because der/die/das flips the meaning (der See = lake vs. die See = sea; das Gehalt = salary).',
        'Pick the exact plural when meaning splits: Bänke vs. Banken, Wörter vs. Worte, Schilder vs. Schilde (Danke für deine lieben Worte!).',
      ],
      ne: [
        'नयाँ C2 भर्बको अर्थ ६ मुख्य प्रिफिक्स be-, ver-, ent-, er-, zer-, miss- बाट सजिलै खुल्छ (entsorgen, zerbrechen, misslingen)।',
        'आर्टिकल बदलिँदा अर्थ फेरिने शब्दमा होस गर्नुहोस् (der See = ताल, die See = समुद्र; das Gehalt = तलब)।',
        'दोहोरो प्लुरलमा सही रूप छान्नुहोस्: Bänke/Banken, Wörter/Worte, Schilder/Schilde (Danke für deine lieben Worte!)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the prefix that matches the meaning', ne: 'अर्थसँग मिल्ने प्रिफिक्स छान्नुहोस्' },
        instruction: { en: 'Choose the right prefixed verb for each sentence.', ne: 'हरेक वाक्यमा मिल्ने प्रिफिक्ससहितको भर्ब छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Bitte',
          options: ['beantworten', 'verantworten'],
          circled: 'beantworten',
          after: 'Sie meine E-Mail bis Freitag.',
        },
        slashItems: [
          { id: '095-s1', before: 'Die Tasse fiel hin und', options: ['zerbrach', 'erbrach'], correct: 'zerbrach', after: 'in tausend Stücke.' },
          { id: '095-s2', before: 'Wir müssen den alten Elektroschrott fachgerecht', options: ['entsorgen', 'besorgen'], correct: 'entsorgen', after: '.' },
          { id: '095-s3', before: 'Leider ist der erste Test völlig', options: ['misslungen', 'gelungen'], correct: 'misslungen', after: '.' },
          { id: '095-s4', before: 'Ohne Stadtplan habe ich mich im Zentrum total', options: ['verlaufen', 'erlaufen'], correct: 'verlaufen', after: '.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Match the double-gender article & double plural', ne: 'सही आर्टिकल र सही प्लुरल छान्नुहोस्' },
        instruction: { en: 'Tap the article or plural form that gives the right meaning.', ne: 'सही अर्थ दिने आर्टिकल वा प्लुरल छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Nach dem Regen glitzert',
          options: ['der See', 'die See'],
          circled: 'der See',
          after: 'mitten im Tal.',
        },
        slashItems: [
          { id: '095-s5', before: 'Um die Glühbirne zu wechseln, brauche ich', options: ['die Leiter', 'den Leiter'], correct: 'die Leiter', after: '.' },
          { id: '095-s6', before: 'Für diese Stelle bietet die Firma', options: ['ein faires Gehalt', 'einen fairen Gehalt'], correct: 'ein faires Gehalt', after: '.' },
          { id: '095-s7', before: 'Im Stadtpark wurden alle hölzernen', options: ['Bänke', 'Banken'], correct: 'Bänke', after: 'neu gestrichen.' },
          { id: '095-s8', before: 'Vielen Dank für deine tröstenden', options: ['Worte', 'Wörter'], correct: 'Worte', after: '!' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Build the exact prefixed verb or plural', ne: 'प्रिफिक्स भर्ब वा सही प्लुरल लेख्नुहोस्' },
        instruction: { en: 'Write the matching German word from the cue.', ne: 'संकेतअनुसार सही जर्मन शब्द लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'auf eine Frage antworten -> eine Frage',
          cue: 'be- + antworten',
          answer: 'beantworten',
          after: '.',
        },
        transformItems: [
          {
            id: '095-t1',
            before: 'in Stücke reißen -> den alten Brief',
            cue: 'zer- + reißen',
            accepted: ['zerreißen', 'zerreissen'],
            displayAnswer: 'zerreißen',
            after: '.',
          },
          {
            id: '095-t2',
            before: 'falsch verstehen -> meinen Kommentar',
            cue: 'miss- + verstehen',
            accepted: ['missverstehen'],
            displayAnswer: 'missverstehen',
            after: '.',
          },
          {
            id: '095-t3',
            before: 'Zwei große Geldinstitute fusionieren -> Zwei große',
            cue: 'die Bank (Plural: money banks)',
            accepted: ['Banken'],
            displayAnswer: 'Banken',
            after: 'fusionieren.',
          },
          {
            id: '095-t4',
            before: 'Ich kenne diese Vokabeln noch nicht -> Ich kenne diese',
            cue: 'das Wort (Plural: individual words)',
            accepted: ['Wörter', 'Woerter'],
            displayAnswer: 'Wörter',
            after: 'noch nicht.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '095-own',
      cue: {
        en: 'Write one German sentence using a prefixed verb (be-, ver-, ent-, er-, zer-, miss-) OR a twin noun (der/die See, Bänke/Banken, Wörter/Worte).',
        ne: 'कुनै प्रिफिक्स भर्ब (be-, ver-, ent-, er-, zer-, miss-) वा जोडी नाउन (See, Bänke/Banken, Wörter/Worte) राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich habe heute zehn neue Wörter gelernt und alle Fragen beantwortet.',
      placeholder: {
        en: 'e.g. Ich habe heute ... entdeckt / gelernt.',
        ne: 'जस्तै: Ich habe heute ... entdeckt / gelernt.',
      },
      checkRule: {
        groups: [
          ['(?:\\b(?:be(?:antwort|sprech|such|schreib|komm|zahl|nutz|merk|handl|arbeit|steh|richt|teilig|ginn|gann|gonn|schlie(?:ß|ss)|acht|zieh|weis|wert|halt|hielt|sch(?:ä|ae)ftig)|ver(?:sprech|sprach|lauf|lief|brauch|besser|(?:ä|ae)nder|steh|stand|lier|lor|gess|gass|meid|mied|kauf|such|trau|dien|s(?:ä|ae)um|einbar|pass|rat|tausch|schwind|schwand|z(?:ö|oe)ger|miss|lass|lie(?:ß|ss)|bring|brach|steck)|ent(?:sorg|deck|steh|stand|scheid|schied|wickel|fern|halt|hielt|lass|lie(?:ß|ss)|kalk|spann|t(?:ä|ae)usch|schuldig|geh|ging)|er(?:reich|lern|arbeit|kl(?:ä|ae)r|fahr|fuhr|z(?:ä|ae)hl|leb|kenn|kannt|wart|h(?:ö|oe)h|halt|hielt|laub|inner|ledig|find|fand|fund|schein|schien|m(?:ö|oe)g|hoff)|zer(?:brech|brach|broch|st(?:ö|oe)r|rei(?:ß|ss)|riss|schneid|schnitt|fall|fiel|leg|setz|kleiner)|miss(?:ling|lang|lung|trau|versteh|verstand|brauch|acht|billig|gl(?:ü|ue)ck))[a-zäöüß]*\\b|\\b(?:banken|worte|schilder|schilde|b(?:ä|ae)nke|w(?:ö|oe)rter|b(?:ä|ae)nde|b(?:ä|ae)nder)\\b|\\b(?:der|die|das|den|dem|im|am|ans|ins|ein|eine|einen|einem|eines)\\s+(?:[a-zäöüß]+\\s+)?(?:see|leiter|band|gehalt|teil)\\b)'],
          ['\\b(?:ich|wir|er|sie|es|man|der|die|das|ein|eine|im|am|heute|mein|meine|dein|deine|sein|seine|ihr|ihre|unser|unsere|diese|dieser|dieses|alle|viele|vielen|zwei|drei)\\b'],
        ],
        minWords: 5,
        hint: {
          en: 'Include a verb with be-/ver-/ent-/er-/zer-/miss- or a twin noun like Wörter, Worte, Bänke, Banken, or See.',
          ne: 'be-/ver-/ent-/er-/zer-/miss- भएको भर्ब वा Wörter, Worte, Bänke, Banken, See मध्ये कुनै शब्द राख्नुहोस्।',
        },
        success: {
          en: 'Awesome word-building mastery!',
          ne: 'शब्द बनाउने कला गज्जबले चलाउनुभयो!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 096 — Wortbildung II: Nomen- & Adjektiv-Bausteine (-heit, -tum, -los, -haft, -mäßig)
  // =========================================================================
  {
    id: '096',
    number: 96,
    sectionId: 10,
    stage: 4,
    cefr: 'C2',
    deTitle: 'Wortbildung II: Nomen- & Adjektiv-Bausteine (-heit, -tum, -los, -haft, -mäßig)',
    enTitle: 'Word building part 2: noun & adjective endings that unlock C2 vocabulary',
    neTitle: 'शब्द बनाउने कला २: नाउन र एड्जेक्टिभका अन्त्य (-heit, -los, -haft)',
    enSubtitle: 'Build and decode abstract C2 nouns (-schaft, -tum, Ge-...-e) and razor-sharp adjectives (-bar, -los, -haft, -mäßig, -fähig, un-).',
    neSubtitle: '-schaft, -tum, Ge-...-e बाट बन्ने C2 नाउन र -bar, -los, -haft, -mäßig ले बन्ने छरिता एड्जेक्टिभ चिन्नुहोस् र बनाउनुहोस्।',
    patternPreview: 'das Eigentum · das Gerede · fehlerfrei / fehlerlos · glaubhaft · regelmäßig · teamfähig · kindlich vs. kindisch',
    sourceRef: 'B-Grammatik §2.4, §4.7, C-Grammatik §2.2.1',
    thumbScene: 'classroom-campus',
    searchTerms: '096 96 c2 wortbildung ii: nomen- & adjektiv-bausteine (-heit, -tum, -los, -haft, -mäßig) word building part 2: noun & adjective endings that unlock c2 vocabulary शब्द बनाउने कला २: नाउन र एड्जेक्टिभका अन्त्य (-heit, -los, -haft) build and decode abstract c2 nouns (-schaft, -tum, ge-...-e) and razor-sharp adjectives (-bar, -los, -haft, -mäßig, -fähig, un-). -schaft, -tum, ge-...-e बाट बन्ने c2 नाउन र -bar, -los, -haft, -mäßig ले बन्ने छरिता एड्जेक्टिभ चिन्नुहोस् र बनाउनुहोस्। das eigentum · das gerede · fehlerfrei / fehlerlos · glaubhaft · regelmäßig · teamfähig · kindlich vs. kindisch b-grammatik §2.4, §4.7, c-grammatik §2.2.1',
    colorKey: {
      aLabel: {
        en: 'Noun builders (-heit/-keit, -schaft, -tum, Ge-...-e)',
        ne: 'नाउन बनाउने अन्त्य (-heit, -schaft, -tum, Ge-...-e)',
      },
      bLabel: {
        en: 'Adjective builders (-bar, -los, -haft, -mäßig) & opposites',
        ne: 'एड्जेक्टिभ अन्त्य (-bar, -los, -haft) र उल्टो (un-, miss-)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Nomen-Bausteine: -heit/-keit, -schaft, -tum, Ge-...-e & Fugenlaute',
          en: 'Noun endings that tell you BOTH meaning and article at a glance',
          ne: 'अर्थ र आर्टिकल दुवै एकैचोटि देखाउने नाउन अन्त्यहरू',
        },
        explain: {
          en: 'Abstract C2 nouns follow reliable recipes: -heit/-keit/-igkeit and -schaft are ALWAYS die, while -tum (almost always) and Ge-...-e are das — and compound nouns often link cleanly with glue letters like -s-, -n-, or -er-.',
          ne: 'C2 नाउन चिन्न अन्त्य हेर्नुहोस्: -heit/-keit/-igkeit र -schaft सधैँ die हुन्छन्, -tum (प्रायः) र Ge-...-e चाहिँ das हुन्छन् — अनि दुई नाउन जोड्दा बीचमा -s-, -n-, -er- जस्ता जोड्ने अक्षर आउँछन्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die ' },
              {
                text: 'Gesellschaft',
                tone: 'a',
                arrow: { en: '-schaft = always die', ne: '-schaft = सधैँ die' },
                pos: 'top',
                align: 'right',
              },
              { text: ' schützt das geistige ' },
              {
                text: 'Eigentum',
                tone: 'a',
                arrow: { en: '-tum = usually das', ne: '-tum = प्रायः das' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Society protects intellectual property.',
              ne: 'समाजले बौद्धिक सम्पत्तिको रक्षा गर्छ।',
            },
          },
          {
            parts: [
              { text: 'Das ständige ' },
              {
                text: 'Gerede',
                tone: 'a',
                arrow: { en: 'Ge-...-e = annoyed tone', ne: 'Ge-...-e = दिक्क पार्ने काम' },
                pos: 'top',
                align: 'right',
              },
              { text: ' während der ' },
              {
                text: 'Arbeitszeit',
                tone: 'a',
                arrow: { en: '-s- glue letter', ne: '-s- जोड्ने अक्षर' },
                align: 'left',
              },
              { text: ' nervt alle.' },
            ],
            gloss: {
              en: 'The constant chatter during working hours annoys everyone.',
              ne: 'कामको समयमा लगातार गफ गरिरहने बानीले सबैलाई दिक्क पार्छ।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'C2 noun-building blocks with built-in gender',
            ne: 'आर्टिकलसहित आउने C2 नाउन बनाउने अन्त्यहरू',
          },
          headers: [
            { label: { en: 'Ending / Frame', ne: 'अन्त्य / फ्रेम' }, tone: 'a' },
            { label: { en: 'Article', ne: 'आर्टिकल' } },
            { label: { en: 'Examples', ne: 'उदाहरण' }, tone: 'a' },
          ],
          rows: [
            [{ text: '-heit / -keit / -igkeit', tone: 'a' }, { text: 'die (100%)' }, { text: 'die Sicherheit, die Freundlichkeit, die Schnelligkeit', tone: 'a' }],
            [{ text: '-schaft', tone: 'a' }, { text: 'die (100%)' }, { text: 'die Freundschaft, die Wissenschaft', tone: 'a' }],
            [{ text: '-tum', tone: 'a' }, { text: 'das (exc: der Reichtum, der Irrtum)' }, { text: 'das Eigentum, das Wachstum', tone: 'a' }],
            [{ text: 'Ge-...-e', tone: 'a' }, { text: 'das (almost all)' }, { text: 'das Gebäude, das Gerede, das Gehupe', tone: 'a' }],
            [{ text: 'Glue letters (-s-, -n-, -er-)', tone: 'a' }, { text: 'last noun decides' }, { text: 'die Arbeitszeit, die Sonnenbrille, der Kindergarten', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Only TWO common -tum nouns are masculine: der Reichtum (wealth) and der Irrtum (error). Every other -tum word you meet (das Eigentum, das Wachstum, das Brauchtum) is das! And words ending in -heit, -keit, -ung, or -schaft always add glue "-s-" inside compounds (Sicherheitsgurt, Freundschaftspreis).',
          ne: '-tum मध्ये दुईवटा मात्र der हुन्छन्: der Reichtum (सम्पन्नता) र der Irrtum (भुल), बाँकी सबै das! अनि -heit, -keit, -ung, -schaft पछि अर्को नाउन जोड्दा सधैँ बीचमा "-s-" आउँछ (Sicherheitsgurt, Bildungsweg)।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Nachhaltiges ' },
              { text: 'Wachstum', tone: 'a' },
              { text: ' braucht Mut zur ' },
              { text: 'Veränderung', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Sustainable growth needs courage for change.',
              ne: 'दिगो वृद्धिका लागि परिवर्तनको आँट चाहिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Das historische ' },
              { text: 'Gebäude', tone: 'a' },
              { text: ' wurde mit viel Sorgfalt renoviert.' },
            ],
            gloss: {
              en: 'The historic building was renovated with great care.',
              ne: 'त्यो ऐतिहासिक भवन एकदम सावधानीका साथ मर्मत गरियो।',
            },
          },
          {
            parts: [
              { text: 'Zum Glück war das Ganze nur ein harmloser ' },
              { text: 'Irrtum', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Luckily, the whole thing was just a harmless mistake.',
              ne: 'धन्न त्यो सबै एउटा सामान्य भुल मात्र रहेछ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du das laute Gehupe auf der Straße gehört?' }],
            gloss: { en: 'Did you hear that loud honking on the street?', ne: 'सडकको त्यो चर्को हर्न बजिरहेको सुन्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, dieses ständige ' },
              { text: 'Gehupe', tone: 'a' },
              { text: ' stört meine ' },
              { text: 'Konzentrationsfähigkeit', tone: 'a' },
              { text: ' total!' },
            ],
            gloss: { en: 'Yes, this constant honking completely ruins my focus!', ne: 'अँ, त्यो लगातारको हर्नले मेरो ध्यान पूरै बिगारिरहेको छ!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Adjektiv-Bausteine: -bar, -los/-frei, -voll/-reich, -haft, -mäßig, -fähig',
          en: 'Compact adjective endings that pack a whole phrase into one word',
          ne: 'पूरै वाक्यांशलाई एउटै छरितो शब्दमा समेट्ने एड्जेक्टिभ अन्त्य',
        },
        explain: {
          en: 'German loves compressing whole English phrases into single razor-sharp adjectives: -bar (can be done), -los/-frei (without), -voll/-reich (full of), -haft (like/carrying), -mäßig (in terms of), and -fähig (capable of).',
          ne: 'जर्मनले लामो कुरालाई एउटै एड्जेक्टिभमा समेट्छ: -bar (गर्न सकिने), -los/-frei (बिना/रहित), -voll/-reich (भरिपूर्ण), -haft (जस्तो/युक्त), -mäßig (अनुसार/दृष्टिले) र -fähig (सक्षम)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi schreibt fast ' },
              {
                text: 'fehlerfrei',
                tone: 'b',
                arrow: { en: '-frei = free of', ne: '-frei = रहित' },
                pos: 'top',
                align: 'right',
              },
              { text: ' und ist im Büro extrem ' },
              {
                text: 'teamfähig',
                tone: 'b',
                arrow: { en: '-fähig = capable of', ne: '-fähig = सक्षम' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi writes almost without mistakes and is a great team player at the office.',
              ne: 'लक्ष्मी झन्डै गल्तीरहित लेख्छिन् र अफिसमा टिमसँग मिलेर काम गर्न एकदम सक्षम छिन्।',
            },
          },
          {
            parts: [
              { text: 'Sein Bericht klang wenig ' },
              {
                text: 'glaubhaft',
                tone: 'b',
                arrow: { en: '-haft = believable', ne: '-haft = पत्यारिलो' },
                pos: 'top',
                align: 'right',
              },
              { text: ', deshalb blieb das Ergebnis ' },
              {
                text: 'zweifelhaft',
                tone: 'b',
                arrow: { en: '-haft = full of doubt', ne: '-haft = शंकास्पद' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'His report sounded hardly believable, so the result remained doubtful.',
              ne: 'उसको रिपोर्ट खासै पत्यारिलो लागेन, त्यसैले नतिजा शंकास्पद रह्यो।',
            },
          },
        ],
        scene: 'opinion-table-chat',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Six powerhouse C2 adjective endings',
            ne: '६ वटा शक्तिशाली C2 एड्जेक्टिभ अन्त्य',
          },
          headers: [
            { label: { en: 'Ending', ne: 'अन्त्य' }, tone: 'b' },
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Everyday C2 words', ne: 'चल्तीका C2 शब्द' }, tone: 'b' },
          ],
          rows: [
            [{ text: '-bar / -lich', tone: 'b' }, { text: 'can be done (passive!)' }, { text: 'erreichbar, lösbar, verständlich', tone: 'b' }],
            [{ text: '-los / -frei', tone: 'b' }, { text: 'without / free of' }, { text: 'problemlos, fehlerfrei, zuckerfrei', tone: 'b' }],
            [{ text: '-voll / -reich', tone: 'b' }, { text: 'full of / rich in' }, { text: 'sinnvoll, erfolgreich, lehrreich', tone: 'b' }],
            [{ text: '-haft', tone: 'b' }, { text: 'like / characterized by' }, { text: 'glaubhaft, märchenhaft, dauerhaft', tone: 'b' }],
            [{ text: '-mäßig', tone: 'b' }, { text: 'regularly / in terms of' }, { text: 'regelmäßig, berufsmäßig, planmäßig', tone: 'b' }],
            [{ text: '-fähig', tone: 'b' }, { text: 'capable of' }, { text: 'teamfähig, lernfähig, leistungsfähig', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Notice how German turns a whole English phrase into one clean word: "easy to reach" -> gut erreichbar; "good at working in a team" -> teamfähig; "without mistakes" -> fehlerfrei. Use these in C2 writing to cut wordy clauses!',
          ne: 'अङ्ग्रेजीको लामो वाक्यांश जर्मनमा एउटै शब्द बन्छ: "easy to understand" -> leicht verständlich, "without mistakes" -> fehlerfrei, "good in a team" -> teamfähig! C2 लेखनमा यसले वाक्य एकदम छरितो बनाउँछ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Der Zug fuhr heute völlig ' },
              { text: 'planmäßig', tone: 'b' },
              { text: ' ab.' },
            ],
            gloss: {
              en: 'The train departed completely on schedule today.',
              ne: 'आज ट्रेन पूरै समयतालिकाअनुसार छुट्यो।',
            },
          },
          {
            parts: [
              { text: 'Das Seminar war zwar anstrengend, aber unglaublich ' },
              { text: 'lehrreich', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The seminar was tiring, yet incredibly instructive.',
              ne: 'सेमिनार अलि थकाउने भए पनि धेरै कुरा सिकाउने खालको थियो।',
            },
          },
          {
            parts: [
              { text: 'Die Anmeldung hat online ' },
              { text: 'problemlos', tone: 'b' },
              { text: ' geklappt.' },
            ],
            gloss: {
              en: 'The online registration worked without a hitch.',
              ne: 'अनलाइन दर्ता बिना कुनै समस्या मज्जाले भयो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Bist du morgen telefonisch gut erreichbar?' }],
            gloss: { en: 'Will you be easy to reach by phone tomorrow?', ne: 'भोलि फोनमा सजिलै सम्पर्क हुन्छ नि?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, am Vormittag klappt es ' },
              { text: 'problemlos', tone: 'b' },
              { text: ' — ruf einfach an!' },
            ],
            gloss: { en: 'Yes, in the morning it works without any problem — just call!', ne: 'अँ, बिहानतिर बिना समस्या कुरा हुन्छ — सिधै फोन गर!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Gegenteile (un-, miss-, -arm, -fest) & feine Paare (kindlich vs. kindisch)',
          en: 'Clean opposites and C2 nuance traps like kindlich vs. kindisch',
          ne: 'सफा उल्टो शब्द र kindlich बनाम kindisch जस्ता सूक्ष्म जोडी',
        },
        explain: {
          en: 'Flip adjectives cleanly with un-, miss-, -arm (low in), and -fest (resistant to) — and watch look-alike pairs where a single suffix changes warm praise into sharp criticism.',
          ne: 'un-, miss-, -arm (कम भएको) र -fest (थाम्न सक्ने) बाट सजिलै नयाँ एड्जेक्टिभ बन्छन् — अनि उस्तै देखिने जोडीमा एउटा अन्त्य बदलिँदा प्रशंसा सिधै आलोचनामा बदलिन सक्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ihre ' },
              {
                text: 'kindliche',
                tone: 'b',
                arrow: { en: 'childlike (warm)', ne: 'बच्चाजस्तै निश्छल' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Freude war süß, aber sein ' },
              {
                text: 'kindisches',
                tone: 'b',
                arrow: { en: 'childish (immature)', ne: 'केटाकेटीपन (नकारात्मक)' },
                align: 'left',
              },
              { text: ' Verhalten nervte.' },
            ],
            gloss: {
              en: 'Her childlike joy was sweet, but his childish behavior was annoying.',
              ne: 'उनको निश्छल खुसी प्यारो थियो, तर उसको केटाकेटी व्यवहार दिक्क लाग्दो थियो।',
            },
          },
          {
            parts: [
              { text: 'Dieses Zelt ist ' },
              {
                text: 'wetterfest',
                tone: 'b',
                arrow: { en: '-fest = resistant to', ne: '-fest = थाम्न सक्ने' },
                pos: 'top',
                align: 'right',
              },
              { text: ', aber die Anleitung ist leider ' },
              {
                text: 'missverständlich',
                tone: 'b',
                arrow: { en: 'miss- = misleading', ne: 'miss- = भ्रम पार्ने' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'This tent is weatherproof, but the instructions are unfortunately misleading.',
              ne: 'यो टेन्ट मौसम थाम्ने खालको छ, तर यसको निर्देशन चाहिँ अलिकति भ्रम पार्ने खालको छ।',
            },
          },
        ],
        scene: 'thinking-choice',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Opposite builders & C2 look-alike traps',
            ne: 'उल्टो बनाउने टुक्रा र उस्तै देखिने C2 जोडीहरू',
          },
          headers: [
            { label: { en: 'Word A', ne: 'शब्द A' } },
            { label: { en: 'Word B', ne: 'शब्द B' }, tone: 'b' },
            { label: { en: 'Difference', ne: 'फरक' } },
          ],
          rows: [
            [{ text: 'kindlich' }, { text: 'kindisch', tone: 'b' }, { text: 'childlike (innocent) vs. childish (immature)' }],
            [{ text: 'verständlich' }, { text: 'verständig', tone: 'b' }, { text: 'clear to understand vs. sensible / wise' }],
            [{ text: 'fettarm / salzarm' }, { text: 'fettfrei / salzfrei', tone: 'b' }, { text: 'low in (-arm) vs. completely without (-frei)' }],
            [{ text: 'wasserfest / krisenfest' }, { text: 'unmöglich / missverständlich', tone: 'b' }, { text: '-fest (resistant) vs. un-/miss- (negative)' }],
          ],
        },
        memo: {
          en: 'Careful! "-isch" often carries a critical or mocking edge (kindisch, neidisch, egoistisch), whereas "-lich" sounds warm or neutral (kindlich, freundlich, sachlich). Never call a child\'s laughter "kindisch"!',
          ne: 'ध्यान दिनुहोस्: "-isch" अन्त्यमा प्रायः नकारात्मक वा खिस्याउने टोन हुन्छ (kindisch, egoistisch), तर "-lich" सामान्य वा सकारात्मक हुन्छ (kindlich, freundlich)। बच्चाको निश्छल हाँसोलाई कहिल्यै "kindisch" नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Mein Arzt hat mir eine ' },
              { text: 'salzarme', tone: 'b' },
              { text: ' Ernährung empfohlen.' },
            ],
            gloss: {
              en: 'My doctor recommended a low-salt diet to me.',
              ne: 'मेरो डाक्टरले मलाई कम नुन भएको खाना खान सल्लाह दिनुभयो।',
            },
          },
          {
            parts: [
              { text: 'Die Formulierung im Vertrag war ziemlich ' },
              { text: 'missverständlich', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The wording in the contract was rather ambiguous.',
              ne: 'सम्झौताको त्यो भाषा निकै भ्रम पार्ने खालको थियो।',
            },
          },
          {
            parts: [
              { text: 'Für die Wanderung brauchst du unbedingt ' },
              { text: 'wasserfeste', tone: 'b' },
              { text: ' Schuhe.' },
            ],
            gloss: {
              en: 'For the hike you definitely need waterproof shoes.',
              ne: 'हाइकिङको लागि तिमीलाई पक्कै वाटरप्रुफ जुत्ता चाहिन्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'War mein Kommentar gestern irgendwie missverständlich?' }],
            gloss: { en: 'Was my comment yesterday somehow misleading?', ne: 'हिजोको मेरो कुरा कतै गलत अर्थ लाग्ने खालको थियो र?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Überhaupt nicht — er war super klar und ' },
              { text: 'verständlich', tone: 'b' },
              { text: '!' },
            ],
            gloss: { en: 'Not at all — it was super clear and easy to understand!', ne: 'पटक्कै होइन — एकदम सफा र बुझ्न सजिलो थियो!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Noun endings reveal gender automatically: -heit/-keit/-schaft are always die, while -tum — except Reichtum and Irrtum — and Ge-...-e are das (die Gesellschaft, das Eigentum, das Gerede).',
        'Compress whole phrases into crisp adjectives with -bar, -los/-frei, -voll/-reich, -haft, -mäßig, and -fähig (fehlerfrei, glaubhaft, teamfähig).',
        'Flip meanings cleanly with un-, miss-, -arm, -fest, and separate traps like kindlich vs. kindisch (eine wasserfeste Jacke; kindisches Verhalten).',
      ],
      ne: [
        'नाउन अन्त्यबाटै आर्टिकल थाहा हुन्छ: -heit/-keit/-schaft सधैँ die, अनि Reichtum र Irrtum बाहेक -tum र Ge-...-e चाहिँ das हुन्छन् (die Gesellschaft, das Eigentum, das Gerede)।',
        '-bar, -los/-frei, -voll/-reich, -haft, -mäßig र -fähig ले लामो कुरालाई एउटै छरितो शब्द बनाउँछ (fehlerfrei, glaubhaft, teamfähig)।',
        'un-, miss-, -arm, -fest बाट उल्टो/खास अर्थ बन्छ र kindlich बनाम kindisch को फरक छुट्टिन्छ (eine wasserfeste Jacke; kindisches Verhalten)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the right article or noun builder', ne: 'सही आर्टिकल वा नाउन छान्नुहोस्' },
        instruction: { en: 'Tap the correct article or compound noun.', ne: 'सही आर्टिकल वा जोडिएको नाउन छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Der Staat schützt',
          options: ['das geistige Eigentum', 'die geistige Eigentum'],
          circled: 'das geistige Eigentum',
          after: '.',
        },
        slashItems: [
          { id: '096-s1', before: 'In der Stadt gibt es ein starkes wirtschaftliches', options: ['Wachstum', 'Wachsheit'], correct: 'Wachstum', after: '.' },
          { id: '096-s2', before: 'Zum Glück war der Alarm nur', options: ['ein Irrtum', 'eine Irrtum'], correct: 'ein Irrtum', after: '.' },
          { id: '096-s3', before: 'Bitte legen Sie im Auto immer den', options: ['Sicherheitsgurt', 'Sicherheitgurt'], correct: 'Sicherheitsgurt', after: 'an.' },
          { id: '096-s4', before: 'Dieses ewige', options: ['Gerede', 'Redung'], correct: 'Gerede', after: 'bringt uns nicht weiter.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Shrink the phrase into one C2 adjective', ne: 'वाक्यांशलाई एउटै C2 एड्जेक्टिभ बनाउनुहोस्' },
        instruction: { en: 'Turn each description into a single German adjective.', ne: 'दिएको विवरणलाई एउटै जर्मन एड्जेक्टिभमा लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'ohne Fehler ->',
          cue: 'Fehler + -frei / -los',
          answer: 'fehlerfrei',
          after: '',
        },
        transformItems: [
          {
            id: '096-t1',
            before: 'fähig, im Team zu arbeiten ->',
            cue: 'Team + -fähig',
            accepted: ['teamfähig', 'teamfaehig'],
            displayAnswer: 'teamfähig',
            after: '',
          },
          {
            id: '096-t2',
            before: 'ohne Zucker ->',
            cue: 'Zucker + -frei',
            accepted: ['zuckerfrei'],
            displayAnswer: 'zuckerfrei',
            after: '',
          },
          {
            id: '096-t3',
            before: 'kann leicht erreicht werden -> gut',
            cue: 'erreichen + -bar',
            accepted: ['erreichbar'],
            displayAnswer: 'erreichbar',
            after: '',
          },
          {
            id: '096-t4',
            before: 'nach einem festen Plan ->',
            cue: 'Plan + -mäßig',
            accepted: ['planmäßig', 'planmässig', 'planmaessig'],
            displayAnswer: 'planmäßig',
            after: '',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Dodge C2 look-alike & opposite traps', ne: 'उस्तै देखिने शब्द र उल्टो रूप छुट्याउनुहोस्' },
        instruction: { en: 'Choose the exact adjective that fits the tone of each sentence.', ne: 'वाक्यको भावअनुसार ठ्याक्कै मिल्ने एड्जेक्टिभ छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Bei dem Streit verhielt er sich ziemlich',
          options: ['kindisch', 'kindlich'],
          circled: 'kindisch',
          after: '.',
        },
        slashItems: [
          { id: '096-s5', before: 'Die Uhr ist bis 50 Meter', options: ['wasserfest', 'wasserlos'], correct: 'wasserfest', after: '.' },
          { id: '096-s6', before: 'Ich kaufe lieber', options: ['fettarme', 'fettvolle'], correct: 'fettarme', after: 'Milch.' },
          { id: '096-s7', before: 'Die Erklärung war kurz und leicht', options: ['verständlich', 'verständig'], correct: 'verständlich', after: '.' },
          { id: '096-s8', before: 'Mit einer', options: ['kindlichen', 'kindischen'], correct: 'kindlichen', after: 'Begeisterung bestaunte sie den ersten Schnee.' },
        ],
      },
    ],
    yourTurn: {
      id: '096-own',
      cue: {
        en: 'Write one German sentence using a C2 noun or adjective builder (-heit/-keit, -schaft, -tum, -bar, -frei/-los, -haft, -mäßig, or -fähig).',
        ne: '-heit/-keit, -schaft, -tum, -bar, -frei/-los, -haft, -mäßig वा -fähig भएको शब्द राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Unsere Arbeit im Büro läuft regelmäßig und problemlos, weil alle sehr teamfähig sind.',
      placeholder: {
        en: 'e.g. Der Kurs ist sinnvoll und ...',
        ne: 'जस्तै: Der Kurs ist sinnvoll und ...',
      },
      checkRule: {
        groups: [
          ['(?:\\b[a-zäöüß]{2,}(?:heit|keit|schaft|t(?:u|ü|ue)m|frei|los|bar|haft|m(?:ä|ae)(?:ß|ss)ig|f(?:ä|ae)hig|voll|reich|fest|arm|lich|isch)(?:e|en|er|es|em)?\\b|\\b(?:geb(?:ä|ae)ude|gerede|gehupe|geschrei|gem(?:ü|ue)se|getr(?:ä|ae)nk)s?\\b)'],
          ['\\b(?:ich|wir|er|sie|es|man|der|die|das|ein|eine|unser|unsere|mein|meine|dein|deine|sein|seine|ihr|ihre|dieser|diese|dieses|alle|viele|im|am|mit)\\b'],
        ],
        minWords: 5,
        hint: {
          en: 'Include at least one word ending in -heit/-keit, -schaft, -tum, -frei, -los, -bar, -haft, -mäßig, or -fähig.',
          ne: '-heit/-keit, -schaft, -tum, -frei, -los, -bar, -haft, -mäßig वा -fähig ले अन्त्य हुने कम्तीमा एउटा शब्द राख्नुहोस्।',
        },
        success: {
          en: 'Crisp C2 word building — compact and expressive!',
          ne: 'छरितो र प्रभावशाली C2 शब्द प्रयोग भयो!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 097 — Topikalisierung, Informationsstruktur & Textkohärenz
  // =========================================================================
  {
    id: '097',
    number: 97,
    sectionId: 10,
    stage: 4,
    cefr: 'C2',
    deTitle: 'Topikalisierung, Informationsstruktur & Textkohärenz',
    enTitle: 'Putting key ideas first (Vorfeld) & linking C2 paragraphs smoothly',
    neTitle: 'सुरुमै जोड दिने कला (Vorfeld) र प्याराग्राफ मिलाउने शब्द',
    enSubtitle: 'Shift emphasis smoothly by moving the key piece to slot 1 and connect ideas cleanly with C2 link words.',
    neSubtitle: 'सुरुको ठाउँ (Vorfeld) मा कुन कुरा राख्ने छान्नुहोस् र dieser/jener, darüber hinaus बाट कुरा मज्जाले जोड्नुहोस्।',
    patternPreview: 'Gerade dieses Argument überzeugt. · Ersteres ... Letzteres · Darüber hinaus / Demzufolge / Nichtsdestotrotz',
    sourceRef: 'B-Grammatik §3.5, C-Grammatik §2.3, §2.4, §5.2.1, §6.1.2',
    thumbScene: 'meeting-board',
    searchTerms: '097 97 c2 topikalisierung, informationsstruktur & textkohärenz putting key ideas first (vorfeld) & linking c2 paragraphs smoothly सुरुमै जोड दिने कला (vorfeld) र प्याराग्राफ मिलाउने शब्द shift emphasis smoothly by moving the key piece to slot 1 and connect ideas cleanly with c2 link words. सुरुको ठाउँ (vorfeld) मा कुन कुरा राख्ने छान्नुहोस् र dieser/jener, darüber hinaus बाट कुरा मज्जाले जोड्नुहोस्। gerade dieses argument überzeugt. · ersteres ... letzteres · darüber hinaus / demzufolge / nichtsdestotrotz b-grammatik §3.5, c-grammatik §2.3, §2.4, §5.2.1, §6.1.2',
    colorKey: {
      aLabel: {
        en: 'Putting key ideas first (Vorfeld spotlight & old -> new flow)',
        ne: 'सुरुको जोड (Vorfeld) र पुरानो -> नयाँ प्रवाह',
      },
      bLabel: {
        en: 'Paragraph links (dieser/jener, derselbe, darüber hinaus)',
        ne: 'प्याराग्राफ जोड्ने C2 लिंक शब्द',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Das Vorfeld als Scheinwerfer: Bekanntes zuerst, Neues ans Ende',
          en: 'Using Slot 1 (Vorfeld) as a spotlight and flowing from old to new info',
          ne: 'ठाउँ १ (Vorfeld) मा मुख्य कुरा राखेर जोड दिने र सहज प्रवाह बनाउने',
        },
        explain: {
          en: 'In German, Slot 1 before the verb does not have to be the subject! Put familiar context first and save new surprise info for the end — or pull an object or base verb straight to Slot 1 for punchy contrast.',
          ne: 'जर्मनमा भर्बअघिको ठाउँ १ (Vorfeld) मा सधैँ सब्जेक्ट नै बस्नुपर्छ भन्ने छैन! चिनिएको पुरानो कुरा सुरुमा र नयाँ मुख्य कुरा अन्त्यतिर राख्नुहोस् — वा खास जोड दिन अब्जेक्ट वा मूल भर्ब नै सीधै ठाउँ १ मा तान्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Diesen Fehler',
                tone: 'a',
                arrow: { en: 'object in Slot 1!', ne: 'अब्जेक्ट ठाउँ १ मा!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'darf',
                arrow: { en: 'verb stays Slot 2', ne: 'भर्ब ठाउँ २ मै' },
                align: 'left',
              },
              { text: ' man auf keinen Fall wiederholen.' },
            ],
            gloss: {
              en: 'This mistake must under no circumstances be repeated.',
              ne: 'यो गल्ती कुनै हालतमा दोहोर्‍याउन हुँदैन।',
            },
          },
          {
            parts: [
              {
                text: 'Aufgeben',
                tone: 'a',
                arrow: { en: 'base verb spotlight', ne: 'मूल भर्बमा जोड' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'kommt',
                arrow: { en: 'Slot 2 right after', ne: 'लगत्तै ठाउँ २' },
                align: 'left',
              },
              { text: ' für uns nicht in Frage!' },
            ],
            gloss: {
              en: 'Giving up is out of the question for us!',
              ne: 'हार मान्ने कुरा त हाम्रो लागि प्रश्नै उठ्दैन!',
            },
          },
        ],
        scene: 'meeting-board',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Anything can enter Slot 1 — the verb locks into Slot 2 every time',
            ne: 'ठाउँ १ मा जे राखे पनि भर्ब सधैँ ठाउँ २ मै लक हुन्छ',
          },
          headers: [
            { label: { en: 'Slot 1 (Spotlight / Topic)', ne: 'ठाउँ १ (जोड / विषय)' }, tone: 'a' },
            { label: { en: 'Slot 2 (Verb)', ne: 'ठाउँ २ (भर्ब)' } },
            { label: { en: 'Middle + New info at end', ne: 'बीच + अन्त्यमा नयाँ कुरा' } },
          ],
          rows: [
            [{ text: 'Gerade dieses Argument', tone: 'a' }, { text: 'überzeugt' }, { text: 'die Jury am meisten.' }],
            [{ text: 'Den Kaffee', tone: 'a' }, { text: 'habe' }, { text: 'ICH gestern bezahlt!' }],
            [{ text: 'Auf seine Hilfe', tone: 'a' }, { text: 'kann' }, { text: 'man sich immer verlassen.' }],
            [{ text: 'Gelohnt', tone: 'a' }, { text: 'hat' }, { text: 'sich der ganze Aufwand auf jeden Fall.' }],
          ],
        },
        memo: {
          en: 'Because German marks subject and object with der/den/dem, you can boldly move the object right to Slot 1 for drama ("Den Kaffee habe ICH bezahlt!") — zero confusion about who paid! Just never put TWO pieces before the Slot-2 verb.',
          ne: 'जर्मनमा der/den/dem ले कर्ता र कर्म प्रस्ट छुट्याउने हुनाले तपाईं निस्फिक्री अब्जेक्टलाई ठाउँ १ मा राख्न सक्नुहुन्छ ("Den Kaffee habe ICH bezahlt!") — कसले तिर्‍यो भन्ने पटक्कै अलमल हुँदैन! तर ठाउँ २ को भर्बअगाडि एउटै मात्र भाग राख्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Mit dieser Entscheidung', tone: 'a' },
              { text: ' hatte im Team wirklich niemand gerechnet.' },
            ],
            gloss: {
              en: 'Nobody on the team had really expected this decision.',
              ne: 'यो निर्णयको अपेक्षा टिममा साँच्चै कसैले गरेको थिएन।',
            },
          },
          {
            parts: [
              { text: 'Verstanden', tone: 'a' },
              { text: ' hat er die Regel, aber er wendet sie noch nicht an.' },
            ],
            gloss: {
              en: 'He HAS understood the rule, yet he is not applying it yet.',
              ne: 'नियम त उसले बुझेको छ, तर अझै व्यवहारमा लागू गरेको छैन।',
            },
          },
          {
            parts: [
              { text: 'Seinen alten Laptop', tone: 'a' },
              { text: ' schenkte Jonas seiner jüngeren Schwester.' },
            ],
            gloss: {
              en: 'Jonas gave his old laptop to his younger sister.',
              ne: 'जोनसले आफ्नो पुरानो ल्यापटप बहिनीलाई उपहार दियो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hat Lena eigentlich den neuen Bericht schon gelesen?' }],
            gloss: { en: 'Has Lena actually read the new report already?', ne: 'लेनाले नयाँ रिपोर्ट पढिसकिन् त?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Gelesen', tone: 'a' },
              { text: ' hat sie ihn schon, aber ihre Anmerkungen kommen erst morgen.' },
            ],
            gloss: { en: 'She HAS read it already, yet her comments are only coming tomorrow.', ne: 'पढ्न त पढिसकिन्, तर उनको प्रतिक्रिया चाहिँ भोलि मात्र आउँछ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Verweiswörter: dieser vs. jener, Ersteres vs. Letzteres, derselbe vs. der gleiche',
          en: 'Reference words that keep C2 texts smooth without repeating nouns',
          ne: 'नाउन नदोहोर्‍याई सफासित जोड्ने शब्द: dieser/jener, derselbe/der gleiche',
        },
        explain: {
          en: 'Avoid clunky repetition with exact pointers: dieser means the closer/last-mentioned item while jener means the earlier/farther one; Ersteres/Letzteres mean the former/the latter; derselbe means the exact same single item while der gleiche means an identical copy.',
          ne: 'एउटै शब्द बारम्बार दोहोर्‍याउनुको सट्टा dieser (पछिल्लो/नजिकको) र jener (अघिल्लो/टाढाको), Ersteres/Letzteres (पहिलो/दोस्रो कुरा), अनि derselbe (ठ्याक्कै एउटै चिज) र der gleiche (उस्तै अर्को चिज) प्रयोग गर्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich schwanke zwischen Zug und Flug: ' },
              {
                text: 'Ersteres',
                tone: 'b',
                arrow: { en: 'the former (train)', ne: 'पहिलो कुरा (ट्रेन)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ist entspannter, ' },
              {
                text: 'Letzteres',
                tone: 'b',
                arrow: { en: 'the latter (flight)', ne: 'पछिल्लो कुरा (प्लेन)' },
                align: 'left',
              },
              { text: ' schneller.' },
            ],
            gloss: {
              en: 'I am weighing train vs. flight: the former is more relaxed, the latter is faster.',
              ne: 'म ट्रेन कि प्लेन भनेर सोच्दै छु: पहिलो बढी आरामदायी छ, दोस्रो चाहिँ छिटो छ।',
            },
          },
          {
            parts: [
              { text: 'Wir sitzen jeden Morgen in ' },
              {
                text: 'demselben',
                tone: 'b',
                arrow: { en: 'exact same train', ne: 'ठ्याक्कै एउटै ट्रेन' },
                pos: 'top',
                align: 'right',
              },
              { text: ' Zug und tragen oft ' },
              {
                text: 'die gleiche',
                tone: 'b',
                arrow: { en: 'two identical jackets', ne: 'उस्तै देखिने अर्को' },
                align: 'left',
              },
              { text: ' Jacke.' },
            ],
            gloss: {
              en: 'Every morning we sit on the exact same train and often wear the same kind of jacket.',
              ne: 'हरेक बिहान हामी ठ्याक्कै एउटै ट्रेनमा बस्छौँ र प्रायः उस्तै खालको ज्याकेट लगाउँछौँ।',
            },
          },
        ],
        scene: 'job-interview',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Four sharp C2 pointer pairs',
            ne: '४ वटा छरिता C2 संकेत शब्द जोडी',
          },
          headers: [
            { label: { en: 'Pair', ne: 'जोडी' }, tone: 'b' },
            { label: { en: 'Exact difference', ne: 'ठ्याक्कै फरक' } },
            { label: { en: 'Example', ne: 'उदाहरण' } },
          ],
          rows: [
            [{ text: 'dieser vs. jener', tone: 'b' }, { text: 'the latter (closer) vs. the former (farther)' }, { text: 'Jener Plan war teuer, dieser passt.' }],
            [{ text: 'Ersteres vs. Letzteres', tone: 'b' }, { text: 'the first option vs. the second option' }, { text: 'Letzteres überzeugt mich mehr.' }],
            [{ text: 'derselbe vs. der gleiche', tone: 'b' }, { text: 'one exact item vs. an identical copy' }, { text: 'dasselbe Auto vs. das gleiche Modell' }],
            [{ text: 'derjenige, der ...', tone: 'b' }, { text: 'the specific one who ... (+ relative clause)' }, { text: 'Diejenigen, die früh buchen, sparen.' }],
          ],
        },
        memo: {
          en: 'Notice the spelling too: derselbe / dieselbe / dasselbe is ALWAYS written as ONE word, while der gleiche / die gleiche / das gleiche is ALWAYS TWO words! And derjenige almost always sets up a relative clause right after.',
          ne: 'हिज्जे पनि याद राख्नुहोस्: derselbe / dieselbe / dasselbe सधैँ एउटै शब्द जोडेर लेखिन्छ, तर der gleiche / die gleiche / das gleiche चाहिँ दुई शब्द छुट्याएर लेखिन्छ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi sprach mit Frau Weber und Herrn Klein; ' },
              { text: 'dieser', tone: 'b' },
              { text: ' leitete das Projekt, ' },
              { text: 'jene', tone: 'b' },
              { text: ' prüfte die Zahlen.' },
            ],
            gloss: {
              en: 'Lakshmi spoke with Ms. Weber and Mr. Klein; the latter led the project, while the former checked the figures.',
              ne: 'लक्ष्मीले श्रीमती वेबर र श्रीमान् क्लाइनसँग कुरा गरिन्; पछिल्लाले प्रोजेक्ट चलाए, अघिल्लीले हिसाब जाँचिन्।',
            },
          },
          {
            parts: [
              { text: 'Wir danken all ' },
              { text: 'denjenigen', tone: 'b' },
              { text: ', die dieses Treffen möglich gemacht haben.' },
            ],
            gloss: {
              en: 'We thank all those who made this meeting possible.',
              ne: 'यो भेटघाट सम्भव बनाउने सबैजनालाई हामी धन्यवाद दिन्छौँ।',
            },
          },
          {
            parts: [
              { text: 'Ben und Mia haben ' },
              { text: 'das gleiche', tone: 'b' },
              { text: ' Handy, aber natürlich nicht ' },
              { text: 'dasselbe', tone: 'b' },
              { text: '!' },
            ],
            gloss: {
              en: 'Ben and Mia have the same phone model, but of course not the exact same single phone!',
              ne: 'बेन र मियासँग उस्तै मोडलको फोन छ, तर पक्कै एउटै फोन त होइन नि!',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Sollen wir das Budget kürzen oder die Frist verlängern?' }],
            gloss: { en: 'Should we cut the budget or extend the deadline?', ne: 'बजेट घटाउने कि म्याद थप्ने?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Meines Erachtens ist ' },
              { text: 'Letzteres', tone: 'b' },
              { text: ' deutlich sinnvoller.' },
            ],
            gloss: { en: 'In my view, the latter makes much more sense.', ne: 'मेरो विचारमा पछिल्लो विकल्प अझ धेरै उपयुक्त छ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'C2-Konnektoren für flüssige Texte: darüber hinaus, demzufolge, hingegen, nichtsdestotrotz',
          en: 'High-register linking words that glue C2 paragraphs seamlessly',
          ne: 'C2 प्याराग्राफलाई सललल जोड्ने उच्च स्तरका लिंक शब्द',
        },
        explain: {
          en: 'Swap everyday und, also, aber, and trotzdem in essays for crisp C2 link adverbs: darüber hinaus (moreover), demzufolge / infolgedessen (as a result), hingegen / demgegenüber (by contrast), nichtsdestotrotz (nonetheless), and insofern (in that respect).',
          ne: 'निबन्ध वा औपचारिक लेखमा साधारण und, also, aber, trotzdem को सट्टा darüber hinaus (यसबाहेक), demzufolge / infolgedessen (फलस्वरूप), hingegen / demgegenüber (यसको विपरीत), nichtsdestotrotz (त्यो हुँदाहुँदै पनि) र insofern (त्यो अर्थमा) चलाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Darüber hinaus',
                tone: 'b',
                arrow: { en: 'Slot 1: moreover', ne: 'ठाउँ १: यसबाहेक' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'bietet',
                arrow: { en: 'verb right in Slot 2', ne: 'भर्ब ठाउँ २ मै' },
                align: 'left',
              },
              { text: ' das Programm eine persönliche Beratung.' },
            ],
            gloss: {
              en: 'Moreover, the program offers personal advising.',
              ne: 'यसबाहेक, यो कार्यक्रमले व्यक्तिगत परामर्श पनि दिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Die Zeit war knapp; ' },
              {
                text: 'nichtsdestotrotz',
                tone: 'b',
                arrow: { en: 'nonetheless (Slot 1)', ne: 'त्यसका बाबजुद (ठाउँ १)' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'gelang',
                arrow: { en: 'Slot 2 verb', ne: 'ठाउँ २ भर्ब' },
                align: 'left',
              },
              { text: ' uns ein überzeugender Vortrag.' },
            ],
            gloss: {
              en: 'Time was tight; nonetheless, we pulled off a convincing presentation.',
              ne: 'समय थोरै थियो; त्यो हुँदाहुँदै पनि हामीले दमदार प्रस्तुति दियौँ।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Upgrading everyday linkers to C2 paragraph connectors (all take Slot 1 + Verb in Slot 2!)',
            ne: 'साधारण कनेक्टरलाई C2 स्तरमा लैजाने तरिका (सबैपछि ठाउँ २ मा भर्ब!)',
          },
          headers: [
            { label: { en: 'Everyday', ne: 'साधारण' } },
            { label: { en: 'C2 upgrade (Slot 1)', ne: 'C2 स्तर (ठाउँ १)' }, tone: 'b' },
            { label: { en: 'Role', ne: 'काम' } },
          ],
          rows: [
            [{ text: 'außerdem' }, { text: 'darüber hinaus / ferner', tone: 'b' }, { text: 'Adding another strong point' }],
            [{ text: 'deshalb / also' }, { text: 'demzufolge / infolgedessen', tone: 'b' }, { text: 'Logical result' }],
            [{ text: 'aber / dagegen' }, { text: 'hingegen / demgegenüber', tone: 'b' }, { text: 'Sharp contrast' }],
            [{ text: 'trotzdem' }, { text: 'nichtsdestotrotz / dennoch', tone: 'b' }, { text: 'Concession ("even so")' }],
            [{ text: 'in diesem Sinn' }, { text: 'insofern', tone: 'b' }, { text: 'In that respect / to that extent' }],
          ],
        },
        memo: {
          en: 'All of these C2 linkers count as Slot 1 — never put a comma right after them! Say "Demzufolge stiegen die Kosten", NOT "Demzufolge, die Kosten stiegen". Bonus tip: "hingegen" also sounds super idiomatic right after the subject ("Die Kosten hingegen sanken").',
          ne: 'यी सबै C2 लिंक शब्दले ठाउँ १ ओगट्छन्, त्यसैले यिनको तुरुन्तै पछि कमा नराखी सीधा भर्ब राख्नुहोस्! "Demzufolge stiegen die Kosten" भन्नुहोस्, "Demzufolge, die Kosten stiegen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die Nachfrage stieg stark an; ' },
              { text: 'infolgedessen', tone: 'b' },
              { text: ' verlängerten sich die Lieferzeiten.' },
            ],
            gloss: {
              en: 'Demand rose sharply; as a result, delivery times got longer.',
              ne: 'माग ह्वात्तै बढ्यो; फलस्वरूप डेलिभरीको समय लम्बियो।',
            },
          },
          {
            parts: [
              { text: 'Im Sommer reisen viele ans Meer. ' },
              { text: 'Demgegenüber', tone: 'b' },
              { text: ' bevorzugen andere die ruhigen Berge.' },
            ],
            gloss: {
              en: 'In summer many travel to the sea. By contrast, others prefer the quiet mountains.',
              ne: 'गर्मीमा धेरैजसो समुद्रतिर जान्छन्। यसको विपरीत, अरू चाहिँ शान्त पहाड मन पराउँछन्।',
            },
          },
          {
            parts: [
              { text: 'Die Kritik ist berechtigt; ' },
              { text: 'insofern', tone: 'b' },
              { text: ' müssen wir das Konzept nachbessern.' },
            ],
            gloss: {
              en: 'The criticism is justified; in that respect, we need to refine the concept.',
              ne: 'आलोचना जायज छ; त्यो हिसाबले हामीले योजना सुधार्नै पर्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hat sich die Umstellung auf Homeoffice für eure Firma gelohnt?' }],
            gloss: { en: 'Did switching to working from home pay off for your company?', ne: 'होमअफिसमा सरेर तिमीहरूको कम्पनीलाई फाइदा भयो त?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, die Zufriedenheit stieg deutlich. ' },
              { text: 'Darüber hinaus', tone: 'b' },
              { text: ' sanken die Bürokosten erheblich.' },
            ],
            gloss: { en: 'Yes, satisfaction rose clearly. Moreover, office costs dropped significantly.', ne: 'अँ, सन्तुष्टि प्रस्टै बढ्यो। यसबाहेक, अफिस खर्च पनि निकै घट्यो।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use Slot 1 — the Vorfeld — as a spotlight for known context, objects, or base verbs, always keeping the verb locked in Slot 2 (Diesen Fehler darf man nicht wiederholen).',
        'Avoid clunky noun repetition with dieser/jener, Ersteres/Letzteres, derselbe vs. der gleiche, and derjenige, der (Wir nehmen denselben Zug).',
        'Connect C2 paragraphs smoothly with darüber hinaus, demzufolge, demgegenüber, nichtsdestotrotz, and insofern — verb right in Slot 2 (Darüber hinaus sanken die Kosten).',
      ],
      ne: [
        'चिनिएको सन्दर्भ, अब्जेक्ट वा मूल भर्बलाई ठाउँ १ मा राखेर जोड दिनुहोस् — भर्ब सधैँ ठाउँ २ मै रहन्छ (Diesen Fehler darf man nicht wiederholen)।',
        'शब्द दोहोर्‍याउनबाट बच्न dieser/jener, Ersteres/Letzteres, derselbe बनाम der gleiche र derjenige, der चलाउनुहोस् (Wir nehmen denselben Zug)।',
        'C2 प्याराग्राफ जोड्न darüber hinaus, demzufolge, demgegenüber, nichtsdestotrotz र insofern प्रयोग गर्नुहोस् — लगत्तै ठाउँ २ मा भर्ब (Darüber hinaus sanken die Kosten)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 2,
        heading: { en: 'Pick the exact pointer or C2 linker', ne: 'सही संकेत शब्द वा C2 कनेक्टर छान्नुहोस्' },
        instruction: { en: 'Tap the word that matches the exact meaning.', ne: 'वाक्यको ठ्याक्कै अर्थसँग मिल्ने शब्द छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Hannah und Lukas teilen sich eine Wohnung; sie wohnen in',
          options: ['derselben', 'der gleichen'],
          circled: 'derselben',
          after: 'Straße.',
        },
        slashItems: [
          { id: '097-s1', before: 'Mia und ich haben zufällig', options: ['das gleiche', 'dasselbe'], correct: 'das gleiche', after: 'Kleid gekauft — jede hat ihr eigenes.' },
          { id: '097-s2', before: 'Die Preise sind gestiegen;', options: ['infolgedessen', 'demgegenüber'], correct: 'infolgedessen', after: 'kaufen viele bewusster ein.' },
          { id: '097-s3', before: 'Das Wetter war schlecht;', options: ['nichtsdestotrotz', 'demzufolge'], correct: 'nichtsdestotrotz', after: 'wanderten wir bis zum Gipfel.' },
          { id: '097-s4', before: 'Ich schwanke zwischen Zug und Flugzeug, aber', options: ['Letzteres', 'Ersteres'], correct: 'Letzteres', after: 'ist deutlich schneller.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Put the spotlight piece into Slot 1', ne: 'जोड दिनुपर्ने भागलाई ठाउँ १ मा तान्नुहोस्' },
        instruction: { en: 'Move the bolded focus to Slot 1 and keep the verb immediately in Slot 2.', ne: 'संकेत गरिएको भागलाई ठाउँ १ मा राखेर लगत्तै ठाउँ २ मा भर्ब लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Man darf diesen Fehler nicht machen. ->',
          cue: 'Diesen Fehler / ...',
          answer: 'Diesen Fehler darf man nicht machen',
          after: '.',
        },
        transformItems: [
          {
            id: '097-t1',
            before: 'Ich habe den Kaffee bezahlt. ->',
            cue: 'Den Kaffee / ...',
            accepted: ['Den Kaffee habe ich bezahlt'],
            displayAnswer: 'Den Kaffee habe ich bezahlt',
            after: '.',
          },
          {
            id: '097-t2',
            before: 'Man kann sich auf seine Hilfe verlassen. ->',
            cue: 'Auf seine Hilfe / ...',
            accepted: ['Auf seine Hilfe kann man sich verlassen'],
            displayAnswer: 'Auf seine Hilfe kann man sich verlassen',
            after: '.',
          },
          {
            id: '097-t3',
            before: 'Ich kann dieses Buch wirklich empfehlen. ->',
            cue: 'Dieses Buch / ...',
            accepted: ['Dieses Buch kann ich wirklich empfehlen', 'Dieses Buch kann ich empfehlen'],
            displayAnswer: 'Dieses Buch kann ich wirklich empfehlen',
            after: '.',
          },
          {
            id: '097-t4',
            before: 'Niemand hatte mit diesem Erfolg gerechnet. ->',
            cue: 'Mit diesem Erfolg / ...',
            accepted: ['Mit diesem Erfolg hatte niemand gerechnet'],
            displayAnswer: 'Mit diesem Erfolg hatte niemand gerechnet',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Link sentences with C2 paragraph adverbs', ne: 'C2 लिंक शब्दले वाक्य जोड्नुहोस्' },
        instruction: { en: 'Start the second sentence with the given C2 linker + Verb in Slot 2.', ne: 'दिएको C2 लिंक शब्दबाट सुरु गरी ठाउँ २ मा भर्ब राखेर लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Das Angebot ist günstig. (darüber hinaus / es / ist / flexibel) ->',
          cue: 'Darüber hinaus / ...',
          answer: 'Darüber hinaus ist es flexibel',
          after: '.',
        },
        transformItems: [
          {
            id: '097-t5',
            before: 'Der Zug fiel aus. (demzufolge / wir / kamen / zu spät) ->',
            cue: 'Demzufolge / ...',
            accepted: ['Demzufolge kamen wir zu spät', 'Demzufolge kamen wir zu spaet'],
            displayAnswer: 'Demzufolge kamen wir zu spät',
            after: '.',
          },
          {
            id: '097-t6',
            before: 'Die Aufgabe war schwer. (nichtsdestotrotz / Lakshmi / löste / sie) ->',
            cue: 'Nichtsdestotrotz / ...',
            accepted: ['Nichtsdestotrotz löste Lakshmi sie', 'Nichtsdestotrotz loeste Lakshmi sie'],
            displayAnswer: 'Nichtsdestotrotz löste Lakshmi sie',
            after: '.',
          },
          {
            id: '097-t7',
            before: 'Im Norden regnet es. (demgegenüber / im Süden / scheint / die Sonne) ->',
            cue: 'Demgegenüber / scheint / im Süden / die Sonne',
            accepted: ['Demgegenüber scheint im Süden die Sonne', 'Demgegenüber scheint die Sonne im Süden', 'Demgegenueber scheint im Sueden die Sonne', 'Demgegenueber scheint die Sonne im Sueden'],
            displayAnswer: 'Demgegenüber scheint im Süden die Sonne',
            after: '.',
          },
          {
            id: '097-t8',
            before: 'Die Analyse trifft zu. (insofern / wir / stimmen / zu) ->',
            cue: 'Insofern / ...',
            accepted: ['Insofern stimmen wir zu'],
            displayAnswer: 'Insofern stimmen wir zu',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '097-own',
      cue: {
        en: 'Write a short two-part German thought using a C2 linker (darüber hinaus, demzufolge, infolgedessen, demgegenüber, nichtsdestotrotz, or insofern) with the verb right in Slot 2.',
        ne: 'darüber hinaus, demzufolge, infolgedessen, demgegenüber, nichtsdestotrotz वा insofern राखेर (लगत्तै ठाउँ २ मा भर्बसहित) एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Die Prüfung war anspruchsvoll; nichtsdestotrotz habe ich sie bestanden.',
      placeholder: {
        en: 'e.g. Das Projekt dauerte lang; nichtsdestotrotz ...',
        ne: 'जस्तै: Das Projekt dauerte lang; nichtsdestotrotz ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:dar(?:ü|ue)ber\\s+hinaus|ferner|demzufolge|infolgedessen|hingegen|demgegen(?:ü|ue)ber|nichtsdestotrotz|dennoch|insofern)\\b'],
          ['\\b(?:ich|wir|er|sie|es|man|der|die|das|ein|eine|mein|meine|unser|unsere|dieser|diese|dieses|alle|viele|im|am)\\b'],
        ],
        minWords: 6,
        hint: {
          en: 'Use one C2 linker (darüber hinaus, demzufolge, infolgedessen, demgegenüber, nichtsdestotrotz, or insofern) and put the verb right after it.',
          ne: 'darüber hinaus, demzufolge, infolgedessen, demgegenüber, nichtsdestotrotz वा insofern मध्ये एउटा शब्द राखेर लगत्तै भर्ब लेख्नुहोस्।',
        },
        success: {
          en: 'Seamless C2 text flow!',
          ne: 'एकदम सललल बग्ने C2 प्रवाह भयो!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 098 — Komplexe Satzgefüge & Verbcluster (3-Verb-Ketten & Schachtelsätze)
  // =========================================================================
  {
    id: '098',
    number: 98,
    sectionId: 10,
    stage: 4,
    cefr: 'C2',
    deTitle: 'Komplexe Satzgefüge & Verbcluster (3-Verb-Ketten & Schachtelsätze)',
    enTitle: 'Untangling long German sentences & 3-verb stacks at the end',
    neTitle: 'लामा जोडिएका वाक्य र अन्त्यमा आउने ३-भर्बको सही क्रम',
    enSubtitle: 'Put 3-verb endings in the right order inside Nebensätze and read or write nested German sentences without losing track.',
    neSubtitle: 'Nebensatz को अन्त्यमा ३ वटा भर्ब एकैचोटि आउँदा क्रम कसरी मिलाउने र भित्रभित्रै जोडिएका लामा वाक्य सजिलै बुझ्ने तरिका सिक्नुहोस्।',
    patternPreview: '..., weil er nicht hat kommen können. · ..., dass sie das Haus hat streichen lassen. · ..., weil es geprüft werden musste.',
    sourceRef: 'C-Grammatik §1.2.1, §5.1, §6.5',
    thumbScene: 'classroom-campus',
    searchTerms: '098 98 c2 komplexe satzgefüge & verbcluster (3-verb-ketten & schachtelsätze) untangling long german sentences & 3-verb stacks at the end लामा जोडिएका वाक्य र अन्त्यमा आउने ३-भर्बको सही क्रम put 3-verb endings in the right order inside nebensätze and read or write nested german sentences without losing track. nebensatz को अन्त्यमा ३ वटा भर्ब एकैचोटि आउँदा क्रम कसरी मिलाउने र भित्रभित्रै जोडिएका लामा वाक्य सजिलै बुझ्ने तरिका सिक्नुहोस्। ..., weil er nicht hat kommen können. · ..., dass sie das haus hat streichen lassen. · ..., weil es geprüft werden musste. c-grammatik §1.2.1, §5.1, §6.5',
    colorKey: {
      aLabel: {
        en: '3-verb order with haben + 2 base verbs (hat kommen können)',
        ne: 'haben + २ मूल भर्बको क्रम (hat kommen können)',
      },
      bLabel: {
        en: 'Passive-modal stacks & reading tucked-in clauses',
        ne: 'प्यासिभ-मोडल क्रम र भित्रपट्टिका क्लज',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Ersatzinfinitiv im Nebensatz: haben springt nach vorn!',
          en: 'The golden 3-verb twist: haben jumps IN FRONT of two base verbs',
          ne: 'Nebensatz मा ३ भर्ब आउँदा haben दुई मूल भर्बको अगाडि उफ्रिन्छ!',
        },
        explain: {
          en: 'Normally a Nebensatz kicks the matching verb to the very end — EXCEPT when Perfekt or Plusquamperfekt has TWO plain base verbs (modal or lassen): then haben/hätte jumps right IN FRONT of both base verbs!',
          ne: 'सामान्यतया Nebensatz मा मुख्य भर्ब सबैभन्दा अन्त्यमा जान्छ — तर जब मोडल भर्ब वा lassen सँग Perfekt मा दुईवटा मूल भर्ब एकैचोटि आउँछन्, तब haben/hätte ती दुई भर्बको ठ्याक्कै अगाडि बस्छ!',
        },
        heroes: [
          {
            parts: [
              { text: 'Er sagte ab, weil er gestern nicht ' },
              {
                text: 'hat',
                tone: 'a',
                arrow: { en: 'jumps IN FRONT!', ne: 'अगाडि उफ्रिन्छ!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'kommen können',
                tone: 'a',
                arrow: { en: '2 base verbs stay last', ne: '२ मूल भर्ब अन्त्यमा' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'He canceled because he could not come yesterday.',
              ne: 'हिजो आउन नसकेकाले उसले रद्द गर्‍यो।',
            },
          },
          {
            parts: [
              { text: 'Ich freue mich, dass sie das Haus endlich ' },
              {
                text: 'hat',
                tone: 'a',
                arrow: { en: 'haben first!', ne: 'haben अगाडि!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'streichen lassen',
                tone: 'a',
                arrow: { en: 'base verb + lassen', ne: 'मूल भर्ब + lassen' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I am glad that she finally had the house painted.',
              ne: 'उनले बल्ल घरमा रङ लगाउन लगाएकोमा मलाई खुसी लाग्यो।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Double-infinitive order inside a Nebensatz: haben/hätte + Verb 1 + Modal/lassen',
            ne: 'Nebensatz भित्र डबल इन्फिनिटिभ क्रम: haben/hätte + भर्ब १ + मोडल/lassen',
          },
          headers: [
            { label: { en: 'Nebensatz start', ne: 'Nebensatz सुरुवात' } },
            { label: { en: 'Helper (Jumps forward!)', ne: 'सहायक (अगाडि आउँछ!)' }, tone: 'a' },
            { label: { en: '2 Base verbs (End)', ne: '२ मूल भर्ब (अन्त्य)' }, tone: 'a' },
          ],
          rows: [
            [{ text: '..., weil ich das Buch nicht' }, { text: 'habe', tone: 'a' }, { text: 'finden können.', tone: 'a' }],
            [{ text: '..., dass wir lange' }, { text: 'haben', tone: 'a' }, { text: 'warten müssen.', tone: 'a' }],
            [{ text: '..., obwohl sie das Auto' }, { text: 'hat', tone: 'a' }, { text: 'reparieren lassen.', tone: 'a' }],
            [{ text: '..., wenn er früher' }, { text: 'hätte', tone: 'a' }, { text: 'abreisen wollen.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Every learner expects haben at the very end of a weil-clause — here is the one C2 rule that overrides it: with TWO plain verbs (kommen können / reparieren lassen), say "weil er nicht hat kommen können", NEVER "weil er nicht kommen können hat"!',
          ne: 'हामी सबैले weil-क्लजको अन्त्यमा haben राख्ने बानी पारेका हुन्छौँ — तर दुई मूल भर्ब (kommen können / reparieren lassen) आउँदा यो नियम उल्टिन्छ: "weil er nicht hat kommen können" भन्नुहोस्, "kommen können hat" कहिल्यै नभन्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi ärgerte sich, weil sie den Flug nicht mehr ' },
              { text: 'hatte umbuchen können', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lakshmi was annoyed because she had no longer been able to rebook the flight.',
              ne: 'फ्लाइट फेरि सार्न नपाएकोमा लक्ष्मीलाई नरमाइलो लाग्यो।',
            },
          },
          {
            parts: [
              { text: 'Tobias erzählte, dass er sich die Haare ' },
              { text: 'hat schneiden lassen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Tobias mentioned that he had his hair cut.',
              ne: 'टोबियासले कपाल काट्न लगाएको कुरा सुनायो।',
            },
          },
          {
            parts: [
              { text: 'Es tut mir leid, dass du so lange ' },
              { text: 'hast warten müssen', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'I am sorry that you had to wait so long.',
              ne: 'तिमीले यति धेरै बेर कुर्नुपरेकोमा मलाई दुःख लाग्यो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Warum warst du gestern nicht auf Lenas Feier?' }],
            gloss: { en: 'Why were you not at Lena\'s party yesterday?', ne: 'हिजो लेनाको पार्टीमा किन आएनौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Weil ich leider bis 22 Uhr ' },
              { text: 'habe arbeiten müssen', tone: 'a' },
              { text: '!' },
            ],
            gloss: { en: 'Because I unfortunately had to work until 10 p.m.!', ne: 'किनभने के गर्नु, मैले राति १० बजेसम्म काम गर्नुपर्‍यो नि!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Passiv + Modalverb im Nebensatz & 4-Verb-Ketten',
          en: 'Contrast: passive + modal keeps the matching verb LAST (except 4-verb hätte!)',
          ne: 'प्यासिभ + मोडलमा भर्ब अन्त्यमै — तर ४-भर्बको hätte चाहिँ अगाडि!',
        },
        explain: {
          en: 'Do not move the verb forward when there is only ONE base verb (like Partizip II + werden + musste): the conjugated modal stays at the very end! Only when a 4-verb stack has TWO base verbs (werden müssen) does hätte/hat jump in front.',
          ne: 'जब Partizip II + werden + musste (एउटा मात्र मूल भर्ब) हुन्छ, तब मोडल भर्ब सधैँ सबैभन्दा अन्त्यमै बस्छ! तर ४-भर्ब चेनमा दुई मूल भर्ब (werden müssen) आउँदा चाहिँ hätte/hat फेरि अगाडि उफ्रिन्छ।',
        },
        heroes: [
          {
            parts: [
              { text: 'Es gab Verzögerungen, weil das Formular neu ' },
              {
                text: 'ausgefüllt werden',
                tone: 'b',
                arrow: { en: 'PII + werden', ne: 'पार्टिसिपल + werden' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'musste',
                tone: 'b',
                arrow: { en: 'stays at VERY end!', ne: 'सबैभन्दा अन्त्यमै!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'There were delays because the form had to be filled out again.',
              ne: 'फारम फेरि भर्नुपरेकाले ढिलाइ भयो।',
            },
          },
          {
            parts: [
              { text: 'Kritiker meinen, dass der Plan längst ' },
              {
                text: 'hätte',
                tone: 'a',
                arrow: { en: '4-verb: hätte first!', ne: '४-भर्ब: hätte अगाडि!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'geändert werden müssen',
                tone: 'b',
                arrow: { en: 'PII + werden + modal', ne: 'PII + werden + मोडल' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Critics say that the plan should have been changed long ago.',
              ne: 'आलोचकहरू भन्छन् कि त्यो योजना धेरै अघि नै बदलिनुपर्थ्यो।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Spot the exact Nebensatz verb order: 1 base verb vs. 2 base verbs',
            ne: 'Nebensatz भर्ब क्रमको सीधा तुलना: १ मूल भर्ब बनाम २ मूल भर्ब',
          },
          headers: [
            { label: { en: 'Structure', ne: 'संरचना' } },
            { label: { en: 'Correct Nebensatz ending', ne: 'सही Nebensatz अन्त्य' }, tone: 'b' },
            { label: { en: 'Where is the conjugated verb?', ne: 'मुख्य भर्ब कहाँ?' } },
          ],
          rows: [
            [{ text: 'Passive + modal (Präsens)' }, { text: '..., weil es geprüft werden muss.', tone: 'b' }, { text: 'Very end (only 1 base verb)' }],
            [{ text: 'Passive + modal (Präteritum)' }, { text: '..., weil es geprüft werden musste.', tone: 'b' }, { text: 'Very end (only 1 base verb)' }],
            [{ text: 'Futur I + modal' }, { text: '..., weil er wird helfen können.', tone: 'a' }, { text: 'Front (2 base verbs!)' }],
            [{ text: '4-verb Konjunktiv II passive' }, { text: '..., dass es hätte geprüft werden müssen.', tone: 'b' }, { text: 'Front (2 base verbs: werden müssen!)' }],
          ],
        },
        memo: {
          en: 'One tiny rule explains BOTH 3-verb and 4-verb stacks: count the plain infinitives at the end. TWO plain infinitives (kommen können, werden müssen) -> conjugated helper jumps in front! Only ONE plain infinitive (geprüft werden musste) -> conjugated verb stays last!',
          ne: 'एउटै सानो नियमले ३ र ४ दुवै भर्ब क्रम मिल्छ: अन्त्यमा दुईवटा मूल भर्ब (kommen können, werden müssen) छन् भने मुख्य सहायक अगाडि उफ्रिन्छ; एउटा मात्र मूल भर्ब (geprüft werden musste) भए मुख्य भर्ब अन्त्यमै बस्छ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ich weiß, dass der Vertrag bis morgen ' },
              { text: 'unterschrieben werden muss', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'I know that the contract has to be signed by tomorrow.',
              ne: 'मलाई थाहा छ कि भोलिसम्म सम्झौतामा हस्ताक्षर गरिनुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Viele fragen sich, ob der Unfall ' },
              { text: 'hätte verhindert werden können', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Many wonder whether the accident could have been prevented.',
              ne: 'के त्यो दुर्घटना रोक्न सकिन्थ्यो होला भनेर धेरैजना सोच्छन्।',
            },
          },
          {
            parts: [
              { text: 'Wir blieben im Bahnhof, weil die Strecke erst ' },
              { text: 'freigegeben werden musste', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'We stayed in the station because the track first had to be cleared.',
              ne: 'लिक पहिले खुलाउनुपरेकाले हामी स्टेसनमै बस्यौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'War die Datenpanne wirklich unvermeidbar?' }],
            gloss: { en: 'Was the data breach really unavoidable?', ne: 'त्यो डाटा लिक साँच्चै रोक्नै नसकिने थियो र?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein, Experten betonen, dass die Lücke längst ' },
              { text: 'hätte geschlossen werden müssen', tone: 'a' },
              { text: '.' },
            ],
            gloss: { en: 'No, experts stress that the gap should have been closed long ago.', ne: 'अहँ, विज्ञहरू भन्छन् कि त्यो कमजोरी धेरै अघि नै बन्द गरिनुपर्थ्यो।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Schachtelsätze knacken: Kommapaare finden & elegant entknoten',
          en: 'Reading tucked-in clauses (Schachtelsätze) like a pro — and keeping your own writing clear',
          ne: 'भित्रभित्रै गाँसिएका लामा वाक्य सजिलै बुझ्ने र सफा लेख्ने कला',
        },
        explain: {
          en: 'Academic and newspaper German often tucks a relative or subordinate clause inside another clause (Schachtelsatz). Decode them instantly by pairing each opening comma with its closing comma and connecting the outer subject straight to its closing verb!',
          ne: 'जर्मन समाचार र एकेडेमिक लेखमा एउटा वाक्यभित्र अर्को क्लज घुसाइएको हुन्छ (Schachtelsatz)। तिनलाई सजिलै बुझ्न प्रत्येक सुरु र बन्द कमाको जोडी छुट्याउनुहोस् र बाहिरी कर्तालाई सिधै अन्त्यको भर्बसँग जोड्नुहोस्!',
        },
        heroes: [
          {
            parts: [
              { text: 'Die Studie, ' },
              {
                text: 'die das Team, das in Berlin forscht, vorgelegt hat',
                tone: 'b',
                arrow: { en: 'tucked-in clause', ne: 'भित्र घुसाइएको भाग' },
                align: 'center',
              },
              { text: ', ' },
              {
                text: 'zeigt',
                arrow: { en: 'outer verb for Studie!', ne: 'Studie को बाहिरी भर्ब!' },
                pos: 'top',
                align: 'left',
              },
              { text: ' klare Trends.' },
            ],
            gloss: {
              en: 'The study that the team conducting research in Berlin presented shows clear trends.',
              ne: 'बर्लिनमा रिसर्च गर्ने टिमले पेस गरेको अध्ययनले स्पष्ट ट्रेन्ड देखाउँछ।',
            },
          },
        ],
        scene: 'thinking-pause',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'How to unpack a dense Schachtelsatz into crystal-clear C2 prose',
            ne: 'गान्जगोल लामो वाक्यलाई सफा C2 शैलीमा फुकाउने तरिका',
          },
          headers: [
            { label: { en: 'Step', ne: 'चरण' } },
            { label: { en: 'What you do', ne: 'तपाईं के गर्नुहुन्छ' } },
            { label: { en: 'Result', ne: 'नतिजा' }, tone: 'b' },
          ],
          rows: [
            [{ text: '1. Find outer spine' }, { text: 'Jump over the inner comma pair' }, { text: 'Die Studie ... zeigt klare Trends.', tone: 'b' }],
            [{ text: '2. Read inner insert' }, { text: 'Check what the relative clause describes' }, { text: 'das Team, das in Berlin forscht', tone: 'b' }],
            [{ text: '3. Write cleaner!' }, { text: 'Turn the inner clause into a short phrase' }, { text: 'Die Studie des Berliner Forschungsteams zeigt klare Trends.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Reading tip: when three verbs pile up near the end of a C2 exam text, match commas like parentheses `( ... ( ... ) ... )`! Writing tip: NEVER nest more than one clause deep in your own essays — replace the inner clause with a short noun phrase or a second crisp sentence.',
          ne: 'पढ्ने ट्रिक: कमाहरूलाई गणितको ब्र्याकेट `( ... ( ... ) ... )` जस्तै जोडी बनाउनुहोस् — बाहिरी वाक्य तुरुन्तै छर्लङ्ग हुन्छ! अनि आफैँ लेख्दा चाहिँ दुई तहभन्दा गहिरो नगाँसी छोटो वाक्यमा फुकाएर लेख्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Der Vorschlag, ' },
              { text: 'über den wir gestern, obwohl die Zeit knapp war, diskutiert haben', tone: 'b' },
              { text: ', wurde heute angenommen.' },
            ],
            gloss: {
              en: 'The proposal that we discussed yesterday, although time was tight, was accepted today.',
              ne: 'समय थोरै भए पनि हिजो हामीले छलफल गरेको प्रस्ताव आज स्वीकृत भयो।',
            },
          },
          {
            parts: [
              { text: 'Die Nachricht, ' },
              { text: 'dass der Zug, auf den alle warteten, ausfiel', tone: 'b' },
              { text: ', sorgte für Unruhe.' },
            ],
            gloss: {
              en: 'The news that the train everyone was waiting for was canceled caused unrest.',
              ne: 'सबैले कुरिरहेको ट्रेन रद्द भयो भन्ने खबरले हलचल मच्चायो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie schaffst du es, diese ewig langen Sätze in der Zeitung sofort zu verstehen?' }],
            gloss: { en: 'How do you manage to understand these endlessly long newspaper sentences right away?', ne: 'पत्रिकाका यी लामा-लामा वाक्य तिमी कसरी तुरुन्तै बुझ्छ्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich suche zuerst Subjekt und Verb außen und lese den ' },
              { text: 'Einschub zwischen den Kommas', tone: 'b' },
              { text: ' erst danach!' },
            ],
            gloss: { en: 'First I find the outer subject and verb, and only then do I read the insert between the commas!', ne: 'म पहिले बाहिरको कर्ता र भर्ब खोज्छु, अनि कमाभित्रको भाग त्यसपछि मात्र पढ्छु!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Inside a Nebensatz with two plain base verbs — a modal or lassen in Perfekt — haben/hätte jumps IN FRONT of them (..., weil er nicht hat kommen können).',
        'In passive + modal stacks with only one base verb, the conjugated modal stays at the very end — while 4-verb hätte jumps in front (..., weil es geprüft werden musste / ..., dass es hätte geprüft werden müssen).',
        'Decode nested Schachtelsätze by matching comma pairs like brackets and linking the outer subject straight to its closing verb (Die Studie, die ..., zeigt klare Trends).',
      ],
      ne: [
        'Nebensatz मा मोडल वा lassen को Perfekt का दुई मूल भर्ब आउँदा haben/hätte ती दुईको अगाडि उफ्रिन्छ (..., weil er nicht hat kommen können)।',
        'एउटा मात्र मूल भर्ब हुने प्यासिभ-मोडलमा मुख्य भर्ब अन्त्यमै बस्छ, तर ४-भर्बको hätte अगाडि आउँछ (..., weil es geprüft werden musste / ..., dass es hätte geprüft werden müssen)।',
        'लामा Schachtelsatz बुझ्न कमाका जोडी ब्र्याकेटजस्तै मिलाउनुहोस् र बाहिरी कर्तालाई अन्त्यको भर्बसँग जोड्नुहोस् (Die Studie, die ..., zeigt klare Trends)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the exact Nebensatz verb order', ne: 'Nebensatz को सही भर्ब क्रम छान्नुहोस्' },
        instruction: { en: 'Tap the grammatically flawless verb stack.', ne: 'व्याकरणअनुसार ठ्याक्कै मिल्ने भर्ब क्रम छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Er kam zu spät, weil er den Bus nicht mehr',
          options: ['hat erreichen können', 'erreichen können hat'],
          circled: 'hat erreichen können',
          after: '.',
        },
        slashItems: [
          { id: '098-s1', before: 'Sie erzählt, dass sie ihr Fahrrad gestern', options: ['hat reparieren lassen', 'reparieren lassen hat'], correct: 'hat reparieren lassen', after: '.' },
          { id: '098-s2', before: 'Wir mussten warten, weil der Saal noch', options: ['gereinigt werden musste', 'musste gereinigt werden'], correct: 'gereinigt werden musste', after: '.' },
          { id: '098-s3', before: 'Viele sagen, dass dieser Fehler', options: ['hätte vermieden werden können', 'vermieden werden können hätte'], correct: 'hätte vermieden werden können', after: '.' },
          { id: '098-s4', before: 'Es stimmt, dass der Bericht bis heute Abend', options: ['abgegeben werden muss', 'muss abgegeben werden'], correct: 'abgegeben werden muss', after: '.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Turn main clauses into 3-verb Nebensätze', ne: 'मुख्य वाक्यलाई ३-भर्बको Nebensatz मा बदल्नुहोस्' },
        instruction: { en: 'Put haben/hätte right in front of the two base verbs.', ne: 'दुई मूल भर्बको ठ्याक्कै अगाडि haben/hätte राखेर लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich habe nicht kommen können. -> Tut mir leid, dass ich nicht',
          cue: 'haben / kommen / können',
          answer: 'habe kommen können',
          after: '.',
        },
        transformItems: [
          {
            id: '098-t1',
            before: 'Er hat lange warten müssen. -> Er ist müde, weil er lange',
            cue: 'haben / warten / müssen',
            accepted: ['hat warten müssen', 'hat warten muessen'],
            displayAnswer: 'hat warten müssen',
            after: '.',
          },
          {
            id: '098-t2',
            before: 'Lena hat das Kleid kürzen lassen. -> Ich weiß, dass Lena das Kleid',
            cue: 'haben / kürzen / lassen',
            accepted: ['hat kürzen lassen', 'hat kuerzen lassen'],
            displayAnswer: 'hat kürzen lassen',
            after: '.',
          },
          {
            id: '098-t3',
            before: 'Wir haben ihn nicht erreichen können. -> Schade, dass wir ihn nicht',
            cue: 'haben / erreichen / können',
            accepted: ['haben erreichen können', 'haben erreichen koennen'],
            displayAnswer: 'haben erreichen können',
            after: '.',
          },
          {
            id: '098-t4',
            before: 'Sie hat das Fenster nicht öffnen können. -> Es war warm, weil sie das Fenster nicht',
            cue: 'haben / öffnen / können',
            accepted: ['hat öffnen können', 'hat oeffnen koennen'],
            displayAnswer: 'hat öffnen können',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Master passive-modal & 4-verb stacks', ne: 'प्यासिभ-मोडल र ४-भर्ब क्रम मिलाउनुहोस्' },
        instruction: { en: 'Write the exact verb cluster at the end of each Nebensatz.', ne: 'हरेक Nebensatz को अन्त्यमा सही भर्ब क्रम लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Das Gesetz hätte geändert werden müssen. -> Sie meint, dass das Gesetz',
          cue: 'hätte / ändern / werden / müssen',
          answer: 'hätte geändert werden müssen',
          after: '.',
        },
        transformItems: [
          {
            id: '098-t5',
            before: 'Die Daten mussten geprüft werden. -> Wir warteten, weil die Daten',
            cue: 'prüfen / werden / müssen (Präteritum)',
            accepted: ['geprüft werden mussten', 'geprueft werden mussten'],
            displayAnswer: 'geprüft werden mussten',
            after: '.',
          },
          {
            id: '098-t6',
            before: 'Der Plan hätte früher besprochen werden sollen. -> Er findet, dass der Plan früher',
            cue: 'hätte / besprechen / werden / sollen',
            accepted: ['hätte besprochen werden sollen', 'haette besprochen werden sollen'],
            displayAnswer: 'hätte besprochen werden sollen',
            after: '.',
          },
          {
            id: '098-t7',
            before: 'Das Problem kann schnell gelöst werden. -> Ich hoffe, dass das Problem schnell',
            cue: 'lösen / werden / können (Präsens)',
            accepted: ['gelöst werden kann', 'geloest werden kann'],
            displayAnswer: 'gelöst werden kann',
            after: '.',
          },
          {
            id: '098-t8',
            before: 'Die Kosten hätten gesenkt werden können. -> Die Studie zeigt, dass die Kosten',
            cue: 'hätten / senken / werden / können',
            accepted: ['hätten gesenkt werden können', 'haetten gesenkt werden koennen'],
            displayAnswer: 'hätten gesenkt werden können',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '098-own',
      cue: {
        en: 'Write one German sentence with a Nebensatz (weil, dass, or obwohl) that ends in a 3-verb stack like "... hat kommen können" or "... geprüft werden musste".',
        ne: 'weil, dass वा obwohl भएको एउटा जर्मन वाक्य लेख्नुहोस् जसको अन्त्यमा ३-भर्ब क्रम ("... hat kommen können" वा "... geprüft werden musste") होस्।',
      },
      example: 'Ich bin froh, dass wir das Problem rechtzeitig haben lösen können.',
      placeholder: {
        en: 'e.g. Es tut mir leid, dass ich nicht habe ... können.',
        ne: 'जस्तै: Es tut mir leid, dass ich nicht habe ... können.',
      },
      checkRule: {
        groups: [
          ['\\b(?:weil|dass|obwohl|wenn|da|ob|falls|w(?:ä|ae)hrend|bevor|nachdem)\\b'],
          ['(?:\\b(?:habe|hast|hat|haben|habt|hatte|hattest|hatten|h(?:ä|ae)tte|h(?:ä|ae)ttest|h(?:ä|ae)tten|h(?:ä|ae)ttet|werde|wirst|wird|werden|werdet)\\s+[a-zäöüß]+\\s+(?:k(?:ö|oe)nnen|m(?:ü|ue)ssen|wollen|d(?:ü|ue)rfen|sollen|lassen|h(?:ö|oe)ren|sehen)\\b|\\b(?:h(?:ä|ae)tte|h(?:ä|ae)tten|hat|haben)\\s+[a-zäöüß]+\\s+werden\\s+(?:k(?:ö|oe)nnen|m(?:ü|ue)ssen|sollen|d(?:ü|ue)rfen|wollen)\\b|\\bwerden\\s+(?:muss|musste|m(?:ü|ue)sste|kann|konnte|k(?:ö|oe)nnte|soll|sollte|darf|durfte|d(?:ü|ue)rfte|will|wollte|m(?:ü|ue)ssen|mussten|m(?:ü|ue)ssten|k(?:ö|oe)nnen|konnten|k(?:ö|oe)nnten|sollen|sollten|d(?:ü|ue)rfen|durften|d(?:ü|ue)rften|wollen|wollten)\\b)'],
        ],
        minWords: 7,
        hint: {
          en: 'Use weil/dass/obwohl + either "habe/hat/haben ... können/müssen/lassen" or "... werden muss/musste".',
          ne: 'weil/dass/obwohl सँग "habe/hat/haben ... können/müssen/lassen" वा "... werden muss/musste" प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Flawless C2 3-verb stack!',
          ne: 'एकदम त्रुटिरहित C2 ३-भर्ब क्रम भयो!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 099 — Kommaregeln, Appositionen & Rechtschreibfallen
  // =========================================================================
  {
    id: '099',
    number: 99,
    sectionId: 10,
    stage: 4,
    cefr: 'C2',
    deTitle: 'Kommaregeln, Appositionen & Rechtschreibfallen',
    enTitle: 'Must-have German commas, side-note labels & spelling traps',
    neTitle: 'जर्मन कमा (,) का पक्का नियम, थप परिचय र हिज्जेका ध्यान दिनुपर्ने कुरा',
    enSubtitle: 'Place every mandatory German comma by rule (never by breathing pause!), match side-note label cases, and dodge common spelling traps.',
    neSubtitle: 'जर्मनमा अनिवार्य कमा कहाँ लाग्छ पक्का गर्नुहोस्, कमाभित्रको थप परिचयको केस मिलाउनुहोस् र जोडेर/छुट्याएर लेख्ने नियम सिक्नुहोस्।',
    patternPreview: 'Ich sprach mit Frau Klein, der neuen Leiterin. · Ich bitte Sie darum, pünktlich zu kommen. · Auto fahren vs. teilnehmen',
    sourceRef: 'B-Grammatik §7.3, §9.1, C-Grammatik §5.3, §6.5',
    thumbScene: 'texting-email',
    searchTerms: '099 99 c2 kommaregeln, appositionen & rechtschreibfallen must-have german commas, side-note labels & spelling traps जर्मन कमा (,) का पक्का नियम, थप परिचय र हिज्जेका ध्यान दिनुपर्ने कुरा place every mandatory german comma by rule (never by breathing pause!), match side-note label cases, and dodge common spelling traps. जर्मनमा अनिवार्य कमा कहाँ लाग्छ पक्का गर्नुहोस्, कमाभित्रको थप परिचयको केस मिलाउनुहोस् र जोडेर/छुट्याएर लेख्ने नियम सिक्नुहोस्। ich sprach mit frau klein, der neuen leiterin. · ich bitte sie darum, pünktlich zu kommen. · auto fahren vs. teilnehmen b-grammatik §7.3, §9.1, c-grammatik §5.3, §6.5',
    colorKey: {
      aLabel: {
        en: 'Must-have commas (Nebensatz, zu-groups, aber/sondern)',
        ne: 'अनिवार्य कमा (Nebensatz, zu-भाग, aber/sondern)',
      },
      bLabel: {
        en: 'Side-note labels in commas (Appositionen) & spelling rules',
        ne: 'कमाभित्रको थप परिचय (उही केस!) र हिज्जे नियम',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Vier eiserne Kommaregeln (Grammatik, nicht Atemholen!)',
          en: 'The four ironclad German comma rules — grammar fences, never breath pauses',
          ne: 'जर्मन कमा (,) का ४ पक्का नियम — सास फेर्न होइन, व्याकरण सीमानाका लागि!',
        },
        explain: {
          en: 'German commas are strict grammar fences: ALWAYS fence off every Nebensatz and relative clause, ALWAYS put a comma before um/ohne/statt...zu and announced zu-groups (noun or es/da-word), ALWAYS put one before aber/sondern/denn, and skip it before plain und/oder.',
          ne: 'जर्मनमा कमा सास फेर्न होइन, क्लजको सीमाना देखाउन लाग्छ: (१) हरेक Nebensatz/रिलेटिभ क्लजको दुवै छेउमा, (२) um/ohne/statt...zu र नाउन वा es/da-शब्दले संकेत गरेको zu-भागअगाडि, (३) aber/sondern/denn अगाडि अनिवार्य, र (४) साधारण und/oder अघि चाहिँ पर्दैन।',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich bitte Sie ' },
              {
                text: 'darum,',
                tone: 'a',
                arrow: { en: 'da-word -> comma!', ne: 'da-शब्द -> कमा अनिवार्य!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' das Formular ' },
              {
                text: 'vollständig auszufüllen',
                tone: 'a',
                arrow: { en: 'announced zu-group', ne: 'संकेत गरिएको zu-भाग' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I ask you to fill out the form completely.',
              ne: 'फारम पूरा भरिदिन म तपाईंलाई अनुरोध गर्दछु।',
            },
          },
          {
            parts: [
              { text: 'Der Zug' },
              {
                text: ', der um acht abfährt,',
                tone: 'a',
                arrow: { en: 'BOTH commas needed!', ne: 'दुवैतिर कमा अनिवार्य!' },
                pos: 'top',
                align: 'center',
              },
              { text: ' ist pünktlich und hat freie Plätze.' },
            ],
            gloss: {
              en: 'The train that departs at eight is on time and has free seats.',
              ne: 'आठ बजे छुट्ने ट्रेन समयमै छ र सिट पनि खाली छ।',
            },
          },
        ],
        scene: 'texting-email',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Mandatory comma checklist vs. no-comma traps',
            ne: 'अनिवार्य कमा लाग्ने ठाउँ बनाम कमा नलाग्ने ठाउँ',
          },
          headers: [
            { label: { en: 'Rule', ne: 'नियम' }, tone: 'a' },
            { label: { en: 'Comma?', ne: 'कमा?' } },
            { label: { en: 'Clean example', ne: 'सफा उदाहरण' } },
          ],
          rows: [
            [{ text: 'Nebensatz & relative clause', tone: 'a' }, { text: 'ALWAYS (both edges!)' }, { text: 'Ich weiß, dass er kommt, und warte.' }],
            [{ text: 'um / ohne / statt ... zu', tone: 'a' }, { text: 'ALWAYS' }, { text: 'Sie lernt viel, um C2 zu bestehen.' }],
            [{ text: 'zu-group after noun or es/da-word', tone: 'a' }, { text: 'ALWAYS' }, { text: 'Ich habe die Absicht, bald umzuziehen.' }],
            [{ text: 'aber / sondern / denn', tone: 'a' }, { text: 'ALWAYS' }, { text: 'Es regnet, aber wir gehen los.' }],
            [{ text: 'Plain und / oder (no inserted clause)', tone: 'a' }, { text: 'NO comma' }, { text: 'Jonas kocht und hört dabei Musik.' }],
          ],
        },
        memo: {
          en: 'In English and Nepali, commas often follow breathing pauses — never do that in German! Watch the #1 C2 comma mistake: forgetting the CLOSING comma of a mid-sentence relative clause ("Der Film, den wir sahen, war toll" — never drop that second comma!).',
          ne: 'अङ्ग्रेजी र नेपालीमा सास फेर्ने ठाउँमा कमा राखिन्छ, तर जर्मनमा कहिल्यै त्यसो नगर्नुहोस्! बीचमा आएको रिलेटिभ क्लजको दोस्रो (बन्द गर्ने) कमा छुटाउनु सबैभन्दा ठूलो गल्ती हो — "Der Film, den wir sahen, war toll" मा दुवै कमा राख्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Es ist mir wichtig' },
              { text: ',', tone: 'a' },
              { text: ' diese Frage offen anzusprechen.' },
            ],
            gloss: {
              en: 'It is important to me to address this question openly.',
              ne: 'यो प्रश्न खुला रूपमा उठाउनु मेरो लागि महत्त्वपूर्ण छ।',
            },
          },
          {
            parts: [
              { text: 'Sie verließ den Raum' },
              { text: ',', tone: 'a' },
              { text: ' ohne ein einziges Wort zu sagen.' },
            ],
            gloss: {
              en: 'She left the room without saying a single word.',
              ne: 'उनले एक शब्द पनि नबोली कोठा छोडिन्।',
            },
          },
          {
            parts: [
              { text: 'Ich hoffe' },
              { text: ',', tone: 'a' },
              { text: ' dass du gut ankommst' },
              { text: ',', tone: 'a' },
              { text: ' und wünsche dir eine schöne Reise!' },
            ],
            gloss: {
              en: 'I hope that you arrive safely and wish you a lovely trip!',
              ne: 'तिमी सकुशल पुग्छौ भन्ने आशा छ र तिम्रो यात्रा रमाइलो होस्!',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Kommt vor „und“ im letzten Satz wirklich ein Komma?' }],
            gloss: { en: 'Does a comma really go before "und" in the last sentence?', ne: 'अन्तिम वाक्यमा "und" अगाडि साँच्चै कमा लाग्छ र?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, aber nicht wegen „und“' },
              { text: ',', tone: 'a' },
              { text: ' sondern weil dort der dass-Satz zu Ende ist!' },
            ],
            gloss: { en: 'Yes, not because of "und", but because the dass-clause ends right there!', ne: 'अँ, "und" को कारणले होइन, बरु त्यहाँ dass-क्लज सकिएको हुनाले हो!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Appositionen: Zusatz-Etiketten in Kommas — immer im gleichen Kasus!',
          en: 'Side-note labels in commas (Appositionen) must match the EXACT same case',
          ne: 'कमाभित्रको थप परिचय (Apposition) — सधैँ उही केसमा हुनुपर्छ!',
        },
        explain: {
          en: 'When you tuck an extra identifying label after a name or noun (an Apposition), put commas around it and lock it into the EXACT same case (Nom, Akk, Dat, or Gen) as the noun it renames!',
          ne: 'कुनै नाम वा नाउनपछि त्यसको थप परिचय दिँदा दुवैतिर कमा राख्नुहोस् र त्यो परिचयलाई मूल नाउन जुन केसमा छ (Nom/Akk/Dat/Gen) ठ्याक्कै त्यही केसमा राख्नुहोस्!',
        },
        heroes: [
          {
            parts: [
              { text: 'Ich sprach mit ' },
              {
                text: 'Frau Klein',
                arrow: { en: 'mit -> Dativ', ne: 'mit पछि Dativ' },
                pos: 'top',
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'der neuen Leiterin',
                tone: 'b',
                arrow: { en: 'matches Dativ!', ne: 'ठ्याक्कै Dativ नै!' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'I spoke with Ms. Klein, the new director.',
              ne: 'मैले नयाँ निर्देशक श्रीमती क्लाइनसँग कुरा गरेँ।',
            },
          },
          {
            parts: [
              { text: 'Auf ' },
              {
                text: 'der Zugspitze',
                arrow: { en: 'auf -> Dativ', ne: 'auf पछि Dativ' },
                pos: 'top',
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'dem höchsten Berg Deutschlands',
                tone: 'b',
                arrow: { en: 'Dativ + 2 commas!', ne: 'Dativ + दुवै कमा!' },
                align: 'left',
              },
              { text: ', liegt noch Schnee.' },
            ],
            gloss: {
              en: 'On the Zugspitze, the highest mountain in Germany, there is still snow.',
              ne: 'जर्मनीको सबैभन्दा अग्लो हिमाल जुगस्पित्जेमा अझै हिउँ छ।',
            },
          },
        ],
        scene: 'bank-post-desk',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Apposition case mirror — never default to Nominativ!',
            ne: 'थप परिचयले मूल नाउनको केस ठ्याक्कै ऐनाजस्तै कपी गर्छ',
          },
          headers: [
            { label: { en: 'Case', ne: 'केस' } },
            { label: { en: 'Main noun', ne: 'मूल नाउन' } },
            { label: { en: 'Matching Apposition (in commas)', ne: 'उही केसको थप परिचय' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Nominativ' }, { text: 'Herr Weber' }, { text: ', der neue Abteilungsleiter, kommt.', tone: 'b' }],
            [{ text: 'Akkusativ' }, { text: 'Ich kenne Herrn Weber' }, { text: ', den neuen Abteilungsleiter.', tone: 'b' }],
            [{ text: 'Dativ' }, { text: 'Ich helfe Herrn Weber' }, { text: ', dem neuen Abteilungsleiter.', tone: 'b' }],
            [{ text: 'Genitiv' }, { text: 'das Büro Herrn Webers' }, { text: ', des neuen Abteilungsleiters', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Huge C2 exam saver: learners often slip back to Nominativ inside commas ("mit Frau Klein, die neue Leiterin"). ALWAYS mirror the case: "mit Frau Klein, der neuen Leiterin"! Also note: role labels with "als" take NO comma ("Sie arbeitet als Ärztin in Köln").',
          ne: 'धेरैजसोले कमापछि झुक्किएर Nominativ लेख्छन् — त्यस्तो नगर्नुहोस्! "mit Frau Klein, der neuen Leiterin" (Dativ + Dativ) भन्नुहोस्, "die neue Leiterin" नभन्नुहोस्। अनि "als" बाट जोडिएको पदमा कमा लाग्दैन ("als Ärztin")।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wir besuchen am Wochenende Lakshmi, ' },
              { text: 'meine engste Freundin aus Kathmandu', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'On the weekend we are visiting Lakshmi, my closest friend from Kathmandu.',
              ne: 'विकएन्डमा हामी काठमाडौंकी मेरी मिल्ने साथी लक्ष्मीलाई भेट्न जाँदै छौँ।',
            },
          },
          {
            parts: [
              { text: 'In Leipzig, ' },
              { text: 'einer lebendigen Universitätsstadt', tone: 'b' },
              { text: ', gibt es viele tolle Cafés.' },
            ],
            gloss: {
              en: 'In Leipzig, a lively university city, there are many great cafés.',
              ne: 'चहलपहल भएको युनिभर्सिटी सहर लाइपजिगमा धेरै राम्रा क्याफेहरू छन्।',
            },
          },
          {
            parts: [
              { text: 'Jonas gratulierte Tobias, ' },
              { text: 'seinem langjährigen Kollegen', tone: 'b' },
              { text: ', zur Beförderung.' },
            ],
            gloss: {
              en: 'Jonas congratulated Tobias, his longtime colleague, on the promotion.',
              ne: 'जोनसले आफ्नो लामो समयदेखिको सहकर्मी टोबियासलाई प्रमोसनको बधाई दियो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wen hast du gestern im Zug getroffen?' }],
            gloss: { en: 'Whom did you run into on the train yesterday?', ne: 'हिजो ट्रेनमा कसलाई भेट्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Stell dir vor: Herrn Becker, ' },
              { text: 'unseren ehemaligen Deutschlehrer', tone: 'b' },
              { text: '!' },
            ],
            gloss: { en: 'Imagine: Mr. Becker, our former German teacher!', ne: 'कल्पना गर त: हाम्रा पूर्व जर्मन शिक्षक श्रीमान् बेकरलाई!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Rechtschreibfallen: Getrennt/Zusammen, Großschreibung & höfliches Sie',
          en: 'Dodging classic C2 spelling traps: spacing, hidden nouns & formal Sie',
          ne: 'C2 हिज्जेका खास ध्यान दिनुपर्ने कुरा: जोडेर/छुट्याएर, क्यापिटल र औपचारिक Sie',
        },
        explain: {
          en: 'Make your C2 writing publication-ready by mastering three spelling hotspots: noun+verb pairs stay two words (Auto fahren) while real separable verbs stay one word (teilnehmen, leidtun), verbs/adjectives acting as nouns take a CAPITAL letter (beim Lesen, etwas Neues), and formal Sie/Ihnen/Ihr is always capitalized.',
          ne: 'लेखनलाई प्रकाशनयोग्य बनाउन तीन नियम पक्का गर्नुहोस्: नाउन+भर्ब छुट्याएर (Auto fahren) तर साँचो प्रिफिक्स भर्ब जोडेर (teilnehmen, leidtun), नाउन बनेका भर्ब/एड्जेक्टिभ क्यापिटलमा (beim Lesen, etwas Neues), र औपचारिक Sie/Ihnen/Ihr सधैँ क्यापिटलमा लेख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi hat ' },
              {
                text: 'beim Lesen',
                tone: 'b',
                arrow: { en: 'verb -> Capital noun!', ne: 'भर्ब -> क्यापिटल नाउन!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' wieder ' },
              {
                text: 'etwas Neues',
                tone: 'b',
                arrow: { en: 'etwas + Capital!', ne: 'etwas + क्यापिटल!' },
                align: 'left',
              },
              { text: ' gelernt.' },
            ],
            gloss: {
              en: 'While reading, Lakshmi learned something new again.',
              ne: 'पढ्दापढ्दै लक्ष्मीले फेरि एउटा नयाँ कुरा सिकिन्।',
            },
          },
          {
            parts: [
              { text: 'Wir wollen erst ' },
              {
                text: 'spazieren gehen',
                tone: 'b',
                arrow: { en: '2 words: separate', ne: '२ शब्द: छुट्याएर' },
                pos: 'top',
                align: 'right',
              },
              { text: ' und danach am Kurs ' },
              {
                text: 'teilnehmen',
                tone: 'b',
                arrow: { en: '1 word: together', ne: '१ शब्द: जोडेर' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'First we want to go for a walk, and afterward take part in the course.',
              ne: 'हामी पहिले घुम्न जान चाहन्छौँ र त्यसपछि कोर्समा सहभागी हुन चाहन्छौँ।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'High-frequency C2 spelling & capitalization cheatsheet',
            ne: 'C2 का मुख्य हिज्जे र क्यापिटल अक्षर चार्ट',
          },
          headers: [
            { label: { en: 'Category', ne: 'वर्ग' } },
            { label: { en: 'Write it like THIS', ne: 'यसरी लेख्नुहोस्' }, tone: 'b' },
            { label: { en: 'Common trap', ne: 'सामान्य गल्ती' } },
          ],
          rows: [
            [{ text: 'Two words (separate)' }, { text: 'Auto fahren, Rad fahren, spazieren gehen', tone: 'b' }, { text: 'not: autofahren / spazierengehen' }],
            [{ text: 'One word (together)' }, { text: 'teilnehmen, stattfinden, leidtun, fernsehen, irgendetwas', tone: 'b' }, { text: 'not: teil nehmen / irgend etwas' }],
            [{ text: 'Hidden nouns (Capital!)' }, { text: 'beim Lesen, zum Lernen, etwas Neues, nichts Gutes, im Allgemeinen', tone: 'b' }, { text: 'not: beim lesen / etwas neues' }],
            [{ text: 'Formal vs. informal you' }, { text: 'Sie, Ihnen, Ihr (ALWAYS capital) vs. du, dich, dir (lowercase)', tone: 'b' }, { text: 'not: ich danke ihnen (formal!)' }],
          ],
        },
        memo: {
          en: 'Quick clue for capitalization: words like beim, zum, etwas, nichts, viel, alles, and im turn the very next verb or adjective into a noun — so give it a big first letter! Say "Ich wünsche Ihnen alles Gute", not "ich wünsche ihnen alles gute".',
          ne: 'क्यापिटल अक्षरको सजिलो संकेत: beim, zum, etwas, nichts, viel, alles र im पछि आउने भर्ब वा एड्जेक्टिभ नाउन बन्छ, त्यसैले पहिलो अक्षर क्यापिटल लेख्नुहोस्! "Ich wünsche Ihnen alles Gute" भन्नुहोस्, "alles gute" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Im Allgemeinen', tone: 'b' },
              { text: ' fährt sie lieber Bahn, aber im Sommer möchte sie endlich ' },
              { text: 'Auto fahren', tone: 'b' },
              { text: ' lernen.' },
            ],
            gloss: {
              en: 'In general she prefers taking the train, yet in the summer she finally wants to learn to drive.',
              ne: 'सामान्यतया उनी ट्रेन चढ्न रुचाउँछिन्, तर गर्मीमा बल्ल गाडी चलाउन सिक्न चाहन्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Ich möchte mich herzlich bei ' },
              { text: 'Ihnen', tone: 'b' },
              { text: ' für ' },
              { text: 'Ihre', tone: 'b' },
              { text: ' Hilfe bedanken.' },
            ],
            gloss: {
              en: 'I would like to thank you warmly for your help.',
              ne: 'तपाईंको सहयोगको लागि म तपाईंलाई हृदयदेखि धन्यवाद दिन चाहन्छु।',
            },
          },
          {
            parts: [
              { text: 'Es wird mir wirklich ' },
              { text: 'leidtun', tone: 'b' },
              { text: ', wenn du nicht am Abschiedsfest ' },
              { text: 'teilnehmen', tone: 'b' },
              { text: ' kannst.' },
            ],
            gloss: {
              en: 'I will really be sorry if you cannot attend the farewell party.',
              ne: 'तिमी बिदाइ पार्टीमा सहभागी हुन सकेनौ भने मलाई साँच्चै नरमाइलो लाग्नेछ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du in letzter Zeit irgendetwas Interessantes gelesen?' }],
            gloss: { en: 'Have you read anything interesting lately?', ne: 'हालसालै कुनै रोचक कुरा पढ्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, einen spannenden Essay — ' },
              { text: 'beim Lesen', tone: 'b' },
              { text: ' habe ich ' },
              { text: 'viel Neues', tone: 'b' },
              { text: ' über Sprachgeschichte entdeckt!' },
            ],
            gloss: { en: 'Yes, a fascinating essay — while reading I discovered lots of new things about language history!', ne: 'अँ, एउटा गज्जबको निबन्ध — पढ्दापढ्दै भाषाको इतिहासबारे धेरै नयाँ कुरा थाहा पाएँ!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Place German commas strictly by grammar rule: both sides of every Nebensatz/relative clause, before um/ohne/statt...zu and announced zu-groups, and before aber/sondern/denn (Ich bitte Sie darum, pünktlich zu kommen).',
        'Set off side-note Apposition labels with commas and match the exact case of the noun they rename (Ich sprach mit Frau Klein, der neuen Leiterin).',
        'Master C2 spelling traps: write Auto fahren and spazieren gehen separately, teilnehmen together, capitalize hidden nouns like beim Lesen and etwas Neues, and capitalize formal Sie/Ihnen (Ich wünsche Ihnen alles Gute).',
      ],
      ne: [
        'जर्मन कमा सधैँ व्याकरणअनुसार राख्नुहोस्: हरेक Nebensatz/रिलेटिभ क्लजको दुवैतिर, um/ohne/statt...zu वा es/da-शब्दपछिको zu-भागअगाडि र aber/sondern/denn अघि (Ich bitte Sie darum, pünktlich zu kommen)।',
        'कमाभित्रको थप परिचय सधैँ मूल नाउनकै केसमा राख्नुहोस् (Ich sprach mit Frau Klein, der neuen Leiterin)।',
        'हिज्जे नियम याद राख्नुहोस्: Auto fahren / spazieren gehen छुट्याएर, teilnehmen / leidtun जोडेर, beim Lesen / etwas Neues क्यापिटलमा, र औपचारिक Sie/Ihnen सधैँ क्यापिटलमा (Ich wünsche Ihnen alles Gute)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 3,
        heading: { en: 'Catch the comma, case & spelling traps', ne: 'कमा, केस र हिज्जेको सही रूप छान्नुहोस्' },
        instruction: { en: 'Tap the publication-ready German form.', ne: 'व्याकरण र हिज्जे दुवैमा सही रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ich habe heute',
          options: ['etwas Neues', 'etwas neues'],
          circled: 'etwas Neues',
          after: 'gelernt.',
        },
        slashItems: [
          { id: '099-s1', before: 'Wir bedanken uns herzlich bei', options: ['Ihnen', 'ihnen'], correct: 'Ihnen', after: 'für die schnelle Rückmeldung, Frau Weber.' },
          { id: '099-s2', before: 'Lakshmi will am Sonntag am Stadtlauf', options: ['teilnehmen', 'teil nehmen'], correct: 'teilnehmen', after: '.' },
          { id: '099-s3', before: 'In der Stadt lerne ich gerade', options: ['Auto fahren', 'autofahren'], correct: 'Auto fahren', after: '.' },
          { id: '099-s4', before: '', options: ['Beim Kochen', 'Beim kochen'], correct: 'Beim Kochen', after: 'höre ich am liebsten Podcasts.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Match the Apposition to the exact case', ne: 'कमाभित्रको थप परिचयको केस मिलाउनुहोस्' },
        instruction: { en: 'Put the side-note label in the exact same case as the noun before it.', ne: 'अगाडिको नाउनकै केसमा थप परिचय लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich sprach mit Frau Klein,',
          cue: 'die neue Leiterin (Dativ)',
          answer: 'der neuen Leiterin',
          after: '.',
        },
        transformItems: [
          {
            id: '099-t1',
            before: 'Wir trafen Herrn Weber,',
            cue: 'der ehemalige Direktor (Akkusativ)',
            accepted: ['den ehemaligen Direktor'],
            displayAnswer: 'den ehemaligen Direktor',
            after: ', am Bahnhof.',
          },
          {
            id: '099-t2',
            before: 'Auf der Zugspitze,',
            cue: 'der höchste Berg Deutschlands (Dativ)',
            accepted: ['dem höchsten Berg Deutschlands', 'dem hoechsten Berg Deutschlands'],
            displayAnswer: 'dem höchsten Berg Deutschlands',
            after: ', war es eisig kalt.',
          },
          {
            id: '099-t3',
            before: 'Ich gratulierte Jonas,',
            cue: 'mein bester Freund (Dativ)',
            accepted: ['meinem besten Freund'],
            displayAnswer: 'meinem besten Freund',
            after: ', zum Geburtstag.',
          },
          {
            id: '099-t4',
            before: 'Ich danke Lena,',
            cue: 'unsere neue Kollegin (Dativ)',
            accepted: ['unserer neuen Kollegin'],
            displayAnswer: 'unserer neuen Kollegin',
            after: ', für ihre schnelle Hilfe.',
          },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Insert the mandatory commas', ne: 'अनिवार्य कमा राखेर वाक्य सच्याउनुहोस्' },
        instruction: { en: 'Rewrite the missing middle piece with every required German comma.', ne: 'अनिवार्य कमा राखेर बीचको भाग सही तरिकाले लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ich bitte Sie',
          cue: 'darum / pünktlich zu kommen',
          answer: 'darum, pünktlich zu kommen',
          after: '.',
        },
        transformItems: [
          {
            id: '099-t5',
            before: 'Der',
            cue: 'Bus / der um 9 Uhr fährt / ist ausgefallen',
            accepted: ['Bus, der um 9 Uhr fährt, ist ausgefallen', 'Bus, der um 9 Uhr faehrt, ist ausgefallen', 'Bus, der um neun Uhr fährt, ist ausgefallen', 'Bus, der um neun Uhr faehrt, ist ausgefallen'],
            displayAnswer: 'Bus, der um 9 Uhr fährt, ist ausgefallen',
            after: '.',
          },
          {
            id: '099-t6',
            before: 'Ich habe die',
            cue: 'Absicht / im Herbst nach Berlin zu ziehen',
            accepted: ['Absicht, im Herbst nach Berlin zu ziehen'],
            displayAnswer: 'Absicht, im Herbst nach Berlin zu ziehen',
            after: '.',
          },
          {
            id: '099-t7',
            before: 'Er ging',
            cue: 'weg / ohne sich zu verabschieden',
            accepted: ['weg, ohne sich zu verabschieden'],
            displayAnswer: 'weg, ohne sich zu verabschieden',
            after: '.',
          },
          {
            id: '099-t8',
            before: 'Es ist mir',
            cue: 'wichtig / diese Frage offen zu klären',
            accepted: ['wichtig, diese Frage offen zu klären', 'wichtig, diese Frage offen zu klaeren'],
            displayAnswer: 'wichtig, diese Frage offen zu klären',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '099-own',
      cue: {
        en: 'Write one German sentence with a properly punctuated Apposition in commas OR a capitalized hidden noun (beim Lesen, etwas Neues, im Allgemeinen).',
        ne: 'कमाभित्रको सही केस भएको थप परिचय (Apposition) वा क्यापिटल नाउन (beim Lesen, etwas Neues, im Allgemeinen) राखेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Ich sprach gestern mit Frau Weber, unserer neuen Chefin, und lernte beim Zuhören etwas Neues.',
      placeholder: {
        en: 'e.g. Ich traf gestern Lukas, meinen ..., im Café.',
        ne: 'जस्तै: Ich traf gestern Lukas, meinen ..., im Café.',
      },
      checkRule: {
        groups: [
          ['(?:,\\s*(?:der|die|das|den|dem|des|ein|eine|einen|einem|einer|mein|meine|meinen|meinem|meiner|unser|unsere|unseren|unserem|unserer|sein|seine|seinen|seinem|seiner|ihr|ihre|ihren|ihrem|ihrer)\\s+[a-zäöüß]{2,}|\\b(?:beim|zum)\\s+[a-zäöüß]{3,}en\\b|\\b(?:etwas|nichts|viel|alles|wenig|irgendetwas)\\s+[a-zäöüß]{3,}e[sn]?\\b|\\bim\\s+allgemeinen\\b)'],
          ['\\b(?:ich|wir|er|sie|es|man|der|die|das|ein|eine|mit|in|auf|bei)\\b'],
        ],
        minWords: 6,
        hint: {
          en: 'Include a comma-set Apposition (matching case!) or a capitalized hidden noun like beim Lesen, etwas Neues, or Im Allgemeinen.',
          ne: 'कमाभित्रको थप परिचय (सही केससहित) वा beim Lesen, etwas Neues, Im Allgemeinen मध्ये कुनै रूप राख्नुहोस्।',
        },
        success: {
          en: 'Publication-grade German punctuation and spelling!',
          ne: 'प्रकाशनयोग्य सफा जर्मन कमा र हिज्जे भयो!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 100 — Stilistische Umformung & Registerwechsel (C2-Meisterklasse)
  // =========================================================================
  {
    id: '100',
    number: 100,
    sectionId: 10,
    stage: 4,
    cefr: 'C2',
    deTitle: 'Stilistische Umformung & Registerwechsel (C2-Meisterklasse)',
    enTitle: 'C2 mastery: rewriting any idea cleanly across everyday & formal styles',
    neTitle: 'C2 मास्टरक्लास: एउटै कुरालाई फरक शैली र स्तरमा लेख्ने कला',
    enSubtitle: 'Bring all 99 chapters together to rewrite passages smoothly across everyday verb, formal noun, passive, modal, and indirect styles (Goethe C2 Schreiben Teil 1).',
    neSubtitle: '१ देखि ९९ सम्म सिकेका सबै नियम मिलाएर कुनै पनि वाक्यलाई सरल, औपचारिक, प्यासिभ वा नाउन शैलीमा सहजै बदल्नुहोस्।',
    patternPreview: 'Aktiv <-> Passiv <-> Ersatzform · Nebensatz <-> Nominalstil <-> Partizipialattribut · Direkt <-> Konjunktiv I',
    sourceRef: 'C-Grammatik §1.5.3, §2.2.2, §6.4',
    thumbScene: 'job-interview',
    searchTerms: '100 100 c2 stilistische umformung & registerwechsel (c2-meisterklasse) c2 mastery: rewriting any idea cleanly across everyday & formal styles c2 मास्टरक्लास: एउटै कुरालाई फरक शैली र स्तरमा लेख्ने कला bring all 99 chapters together to rewrite passages smoothly across everyday verb, formal noun, passive, modal, and indirect styles (goethe c2 schreiben teil 1). १ देखि ९९ सम्म सिकेका सबै नियम मिलाएर कुनै पनि वाक्यलाई सरल, औपचारिक, प्यासिभ वा नाउन शैलीमा सहजै बदल्नुहोस्। aktiv <-> passiv <-> ersatzform · nebensatz <-> nominalstil <-> partizipialattribut · direkt <-> konjunktiv i c-grammatik §1.5.3, §2.2.2, §6.4',
    colorKey: {
      aLabel: {
        en: 'Switching between clause, noun, participle & passive styles',
        ne: 'क्लज <-> नाउन / पार्टिसिपल / प्यासिभ बदल्ने',
      },
      bLabel: {
        en: 'Keeping exact meaning, time & tone (Goethe C2 Teil 1)',
        ne: 'ठ्याक्कै अर्थ, समय र टोन जोगाउने सीप (C2 Teil 1)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Das 5-Wege-Umformungsrad: eine Aussage, fünf C2-Register',
          en: 'The 5-way C2 paraphrase wheel: expressing one message in five registers',
          ne: 'एउटै कुरालाई ५ फरक C2 शैलीमा बदल्ने जादुई चक्र',
        },
        explain: {
          en: 'True C2 mastery means you can reshape ANY German sentence smoothly across five gears: active clause, passive or passive shortcut, formal noun phrase, extended participle, and Konjunktiv I or subjective modal.',
          ne: 'साँचो C2 दक्षता भनेको एउटै सन्देशलाई ५ वटै शैलीमा सहजै बदल्न सक्नु हो: सक्रिय क्लज, प्यासिभ वा त्यसको छोटो रूप, औपचारिक नाउन शैली, विस्तारित पार्टिसिपल र Konjunktiv I वा अनुमान मोडल।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Weil die Kosten rasant steigen,',
                tone: 'a',
                arrow: { en: 'everyday verb clause', ne: 'सरल भर्ब क्लज' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'muss das Budget geprüft werden',
                tone: 'b',
                arrow: { en: 'passive + modal', ne: 'प्यासिभ + मोडल' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Because costs are rising rapidly, the budget must be reviewed.',
              ne: 'खर्च तीव्र रूपमा बढिरहेको हुनाले बजेट जाँच्नुपर्छ।',
            },
          },
          {
            parts: [
              {
                text: 'Aufgrund der rasant steigenden Kosten',
                tone: 'a',
                arrow: { en: 'noun + participle!', ne: 'नाउन + पार्टिसिपल!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'ist das Budget zu prüfen',
                tone: 'b',
                arrow: { en: 'sein + zu shortcut', ne: 'sein + zu छोटो रूप' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Due to the rapidly rising costs, the budget is to be reviewed.',
              ne: 'तीव्र रूपमा बढ्दो खर्चका कारण बजेट जाँच गरिनुपर्छ।',
            },
          },
        ],
        scene: 'job-interview',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Five ways to say the exact same C2 idea — pick the register your reader expects!',
            ne: 'एउटै कुरालाई ५ फरक स्तरमा लेख्ने तरिका — पाठकअनुसार शैली छान्नुहोस्!',
          },
          headers: [
            { label: { en: 'Style gear', ne: 'शैली' }, tone: 'a' },
            { label: { en: 'German sentence', ne: 'जर्मन वाक्य' }, tone: 'b' },
            { label: { en: 'Best used in', ne: 'कहाँ उपयुक्त?' } },
          ],
          rows: [
            [{ text: '1. Active Nebensatz', tone: 'a' }, { text: 'Weil die Kosten steigen, prüfen wir das Budget.', tone: 'b' }, { text: 'Everyday talk & clear blogs' }],
            [{ text: '2. Passive / shortcut', tone: 'a' }, { text: 'Das Budget ist genau zu prüfen / muss geprüft werden.', tone: 'b' }, { text: 'Policies & formal reports' }],
            [{ text: '3. Nominal style', tone: 'a' }, { text: 'Aufgrund des Kostenanstiegs erfolgt eine Prüfung.', tone: 'b' }, { text: 'Academic & legal writing' }],
            [{ text: '4. Participle attribute', tone: 'a' }, { text: 'Die rasant steigenden Kosten erfordern eine Prüfung.', tone: 'b' }, { text: 'Quality press & C2 essays' }],
            [{ text: '5. Konjunktiv I / modal', tone: 'a' }, { text: 'Laut Bericht seien die Kosten gestiegen / dürften sie weiter steigen.', tone: 'b' }, { text: 'Neutral news & careful claims' }],
          ],
        },
        memo: {
          en: 'You now command ALL five gears! In Goethe C2 Schreiben Teil 1, the prompt gives you a short opening or keyword that picks the gear for you (e.g., "Aufgrund..." -> noun style; "Laut..." -> Konjunktiv I; "lässt sich..." -> passive shortcut).',
          ne: 'अब तपाईंसँग पाँचै गियरको साँचो छ! Goethe C2 Schreiben Teil 1 मा दिइएको संकेत शब्दले नै कुन शैली चलाउने भनेर बताउँछ (जस्तै: "Aufgrund..." आए नाउन शैली, "Laut..." आए Konjunktiv I, "lässt sich..." आए प्यासिभ छोटो रूप)।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Obwohl Tobias wenig geschlafen hatte, blieb er konzentriert', tone: 'a' },
              { text: ' → ' },
              { text: 'Trotz seines Schlafmangels', tone: 'b' },
              { text: ' blieb Tobias hochkonzentriert.' },
            ],
            gloss: {
              en: 'Although Tobias had slept little, he stayed focused → Despite his lack of sleep, Tobias stayed sharply focused.',
              ne: 'थोरै मात्र सुतेको भए पनि टोबियास एकाग्र रह्यो → निद्राको कमीका बाबजुद टोबियास पूरै एकाग्र रह्यो।',
            },
          },
          {
            parts: [
              { text: 'Man kann das Gerät leicht bedienen', tone: 'a' },
              { text: ' → Das Gerät ' },
              { text: 'lässt sich mühelos bedienen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'One can operate the device easily → The device can be operated effortlessly.',
              ne: 'यो उपकरण सजिलै चलाउन सकिन्छ → यो उपकरण सहजै चल्छ।',
            },
          },
          {
            parts: [
              { text: '„Wir haben neue Spuren entdeckt“, sagte die Forscherin → Sie erklärte, sie ' },
              { text: 'hätten neue Spuren entdeckt', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: '"We discovered new traces," said the researcher → She explained that they had discovered new traces.',
              ne: '"हामीले नयाँ संकेत भेट्टायौँ," अनुसन्धानकर्ताले भनिन् → उनले नयाँ संकेत भेट्टाएको बताइन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Klingt „Weil das Projekt sehr erfolgreich war“ für den Abschlussbericht nicht etwas zu locker?' }],
            gloss: { en: 'Does "Because the project was very successful" not sound a bit too casual for the final report?', ne: 'अन्तिम रिपोर्टका लागि "Weil das Projekt sehr erfolgreich war" अलि सामान्य सुनिएन र?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Stimmt! Schreib lieber: ' },
              { text: '„Angesichts des großen Projekterfolgs …“', tone: 'b' },
              { text: ' — das klingt sofort nach C2!' },
            ],
            gloss: { en: 'True! Better write "In view of the great project success..." — that immediately sounds like C2!', ne: 'हो त! बरु "Angesichts des großen Projekterfolgs …" लेख — तुरुन्तै C2 स्तरको सुनिन्छ!' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Bedeutung, Zeit & Gewissheit exakt bewahren',
          en: 'Never silently change certainty, negation, or time when rewriting',
          ne: 'शैली बदल्दा मूल अर्थ, निश्चितता र समय पटक्कै नबदल्ने कला',
        },
        explain: {
          en: 'The #1 mistake in C2 rewriting is accidentally shifting the meaning: never turn a 75% guess (dürfte) into a 95% certainty (muss), never drop a quiet negation like kaum, and always keep past vs. present time intact.',
          ne: 'C2 रूपान्तरणमा हुने सबैभन्दा ठूलो गल्ती भनेको अन्जानमै अर्थ बदल्नु हो: ७५% अनुमान (dürfte) लाई ९५% पक्का (muss) नबनाउनुहोस्, kaum वा nicht नछुटाउनुहोस् र विगत/वर्तमानको समय जस्ताको तस्तै जोगाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Es ist ' },
              {
                text: 'wahrscheinlich',
                tone: 'a',
                arrow: { en: '~75% likely', ne: 'करिब ७५% सम्भावना' },
                pos: 'top',
                align: 'right',
              },
              { text: ', dass er kommt → Er ' },
              {
                text: 'dürfte',
                tone: 'b',
                arrow: { en: 'exact match (~75%)!', ne: 'ठ्याक्कै मिल्दो (dürfte)!' },
                align: 'left',
              },
              { text: ' kommen.' },
            ],
            gloss: {
              en: 'It is probable that he will come → He will likely come.',
              ne: 'ऊ आउने सम्भावना छ → ऊ आउला जस्तो छ।',
            },
          },
          {
            parts: [
              { text: 'Das Problem ließ sich ' },
              {
                text: 'kaum',
                tone: 'b',
                arrow: { en: 'keep "hardly"!', ne: '"kaum" नछुटाउनुहोस्!' },
                pos: 'top',
                align: 'right',
              },
              { text: ' lösen → Das Problem ' },
              {
                text: 'war kaum lösbar',
                tone: 'b',
                arrow: { en: 'keeps past + kaum', ne: 'विगत + kaum दुवै सुरक्षित' },
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The problem could hardly be solved → The problem was barely solvable.',
              ne: 'समस्या बल्लतल्ल समाधान गर्न सकियो → समस्या बल्लतल्ल समाधान हुने खालको थियो।',
            },
          },
        ],
        scene: 'meeting-board',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Exact certainty & nuance matches — never upgrade or downgrade!',
            ne: 'निश्चितता र भावको ठ्याक्कै जोडी — न बढाउनुहोस्, न घटाउनुहोस्!',
          },
          headers: [
            { label: { en: 'Original clue', ne: 'मूल संकेत' }, tone: 'a' },
            { label: { en: 'Exact C2 equivalent', ne: 'ठ्याक्कै मिल्ने C2 रूप' }, tone: 'b' },
            { label: { en: 'Do NOT write', ne: 'यो नलेख्नुहोस्' } },
          ],
          rows: [
            [{ text: 'sicher / zweifellos (~95%)', tone: 'a' }, { text: 'muss ... sein / gewesen sein', tone: 'b' }, { text: 'könnte (too weak!)' }],
            [{ text: 'wahrscheinlich / vermutlich (~75%)', tone: 'a' }, { text: 'dürfte ... sein / gewesen sein', tone: 'b' }, { text: 'muss (too strong!)' }],
            [{ text: 'vielleicht / möglicherweise (~40%)', tone: 'a' }, { text: 'könnte / mag ... sein', tone: 'b' }, { text: 'dürfte (too strong!)' }],
            [{ text: 'angeblich / wie man hört (rumor)', tone: 'a' }, { text: 'soll ... sein / gewesen sein', tone: 'b' }, { text: 'will (means self-claim!)' }],
          ],
        },
        memo: {
          en: 'Double-check past time in rewrites too! "Es war wahrscheinlich ein Fehler" -> "Es dürfte ein Fehler gewesen sein" (NOT "Es dürfte ein Fehler sein", which loses the past!). And keep "soll" (others claim) strictly apart from "will" (the person claims about themselves).',
          ne: 'समय नछुटाउनुहोस्! विगतको वाक्य "Es war wahrscheinlich ein Fehler" लाई "Es dürfte ein Fehler gewesen sein" लेख्नुहोस् ("dürfte ... sein" मात्र लेखे विगत हराउँछ)। साथै अरूको दाबीमा "soll" र आफ्नै दाबीमा "will" सधैँ अलग राख्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Man behauptet, der Künstler habe das Bild selbst zerstört → Der Künstler ' },
              { text: 'soll', tone: 'b' },
              { text: ' das Bild selbst ' },
              { text: 'zerstört haben', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'People claim the artist destroyed the painting himself → The artist is said to have destroyed the painting himself.',
              ne: 'कलाकारले आफैँ तस्बिर नष्ट गरे भन्ने दाबी छ → कलाकारले आफैँ तस्बिर नष्ट गरे रे।',
            },
          },
          {
            parts: [
              { text: 'Er behauptet, den Zeugen nie gesehen zu haben → Er ' },
              { text: 'will', tone: 'b' },
              { text: ' den Zeugen nie ' },
              { text: 'gesehen haben', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'He claims never to have seen the witness → He insists he has never seen the witness.',
              ne: 'ऊ साक्षीलाई कहिल्यै नदेखेको दाबी गर्छ → उसले साक्षीलाई कहिल्यै नदेखेको जिकिर गर्छ।',
            },
          },
          {
            parts: [
              { text: 'Es wäre nötig gewesen, sofort zu handeln → Man ' },
              { text: 'hätte sofort handeln müssen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'It would have been necessary to act immediately → One should have acted immediately.',
              ne: 'तुरुन्तै कदम चाल्न आवश्यक हुन्थ्यो → तुरुन्तै कदम चाल्नुपर्थ्यो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Kann ich „wahrscheinlich“ einfach mit „muss“ umschreiben?' }],
            gloss: { en: 'Can I simply rewrite "probably" with "muss"?', ne: 'के म "wahrscheinlich" लाई सीधै "muss" ले बदल्न सक्छु?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Lieber nicht — „muss“ ist fast 100 Prozent sicher! Für „wahrscheinlich“ passt ' },
              { text: '„dürfte“', tone: 'b' },
              { text: ' haargenau.' },
            ],
            gloss: { en: 'Better not — "muss" is almost 100 percent certain! For "probably", "dürfte" fits to a hair.', ne: 'बरु त्यसो नगर — "muss" झन्डै सय प्रतिशत पक्का हुन्छ! "wahrscheinlich" को लागि ठ्याक्कै "dürfte" मिल्छ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Goethe-C2-Checkliste & dein großer Meilenstein (001 → 100)',
          en: 'The 4-step Goethe C2 Schreiben Teil 1 checklist — and Lakshmi\'s victory lap!',
          ne: 'Goethe C2 Schreiben Teil 1 को ४-चरण जाँच — र १०० अध्यायको शानदार समापन!',
        },
        explain: {
          en: 'Before submitting any C2 rewrite, run this fast 4-step audit: (1) check the prompt word\'s exact case/preposition, (2) verify verb position (Slot 2, end, or 3-verb jump), (3) check every comma fence, and (4) read it aloud in your head for natural German rhythm!',
          ne: 'कुनै पनि C2 रूपान्तरण बुझाउनुअघि ४ छिटो जाँच गर्नुहोस्: (१) संकेत शब्दको केस र प्रिपोजिसन, (२) भर्बको ठाउँ (ठाउँ २, अन्त्य वा ३-भर्ब क्रम), (३) सबै अनिवार्य कमा, र (४) मनमनै पढेर स्वाभाविक जर्मन लय जाँच्नुहोस्!',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Trotz anfänglicher Zweifel',
                tone: 'a',
                arrow: { en: '1. trotz + Genitiv', ne: '१. trotz + Genitiv' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'hat Lakshmi',
                tone: 'b',
                arrow: { en: '2. verb Slot 2!', ne: '२. भर्ब ठाउँ २!' },
                align: 'left',
              },
              { text: ' alle 100 Kapitel souverän gemeistert!' },
            ],
            gloss: {
              en: 'Despite initial doubts, Lakshmi has confidently mastered all 100 chapters!',
              ne: 'सुरुवाती शंकाका बाबजुद लक्ष्मीले सबै १०० अध्याय आत्मविश्वासका साथ पूरा गरिन्!',
            },
          },
        ],
        scene: 'celebration-gift',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'The 4-step C2 final polish before you hand in any essay or rewrite',
            ne: 'परीक्षा वा निबन्ध बुझाउनुअघिको ४-चरण अन्तिम जाँच',
          },
          headers: [
            { label: { en: 'Check', ne: 'जाँच' }, tone: 'a' },
            { label: { en: 'Question to ask yourself', ne: 'आफैँलाई सोध्ने प्रश्न' } },
            { label: { en: 'Quick example', ne: 'छोटो उदाहरण' }, tone: 'b' },
          ],
          rows: [
            [{ text: '1. Case & preposition', tone: 'a' }, { text: 'Does my noun match trotz/aufgrund/bei/mit?' }, { text: 'aufgrund des starken Regens (Genitiv!)', tone: 'b' }],
            [{ text: '2. Verb slot', tone: 'a' }, { text: 'Slot 2 in main clause? 3-verb jump in Nebensatz?' }, { text: '..., weil sie es hat lösen können.', tone: 'b' }],
            [{ text: '3. Comma fences', tone: 'a' }, { text: 'Did I close every relative clause & Apposition?' }, { text: 'Der Kurs, den ich besuche, lohnt sich.', tone: 'b' }],
            [{ text: '4. Natural rhythm', tone: 'a' }, { text: 'Is the exact time, tone & certainty preserved?' }, { text: 'dürfte (75%) · soll (rumor) · kaum (hardly)', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Final victory lap for Lakshmi! From "Hallo, ich heiße Lakshmi" in Chapter 001 to effortless C2 style rewriting in Chapter 100, every Nepali structural bridge you built — verb-at-end, Sie/du, past-guess -होला, and calm precision — now works on autopilot. Herzlichen Glückwunsch!',
          ne: 'लक्ष्मीको शानदार जितको घडी! अध्याय 001 को "Hallo, ich heiße Lakshmi" बाट अध्याय 100 को निखारिएको C2 रूपान्तरणसम्म आइपुग्दा तपाईंले बनाउनुभएका हरेक नेपाली-जर्मन पुलहरू अब स्वाभाविक रूपमा काम गर्छन्। धेरै-धेरै बधाई — Herzlichen Glückwunsch!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Durch tägliches Üben', tone: 'a' },
              { text: ' ' },
              { text: 'lässt sich', tone: 'b' },
              { text: ' selbst komplexe Grammatik sicher verankern.' },
            ],
            gloss: {
              en: 'Through daily practice, even complex grammar can be firmly anchored.',
              ne: 'दैनिक अभ्यासबाट जटिल व्याकरण पनि दह्रो गरी दिमागमा बस्छ।',
            },
          },
          {
            parts: [
              { text: 'Wie die Prüferin betonte, ' },
              { text: 'habe', tone: 'b' },
              { text: ' der Aufsatz durch seinen präzisen Stil überzeugt.' },
            ],
            gloss: {
              en: 'As the examiner emphasized, the essay impressed with its precise style.',
              ne: 'परीक्षकले जोड दिएअनुसार निबन्धले आफ्नो प्रस्ट र निखारिएको शैलीले प्रभावित पार्‍यो।',
            },
          },
          {
            parts: [
              { text: 'Nicht nur die Grammatik', tone: 'a' },
              { text: ', sondern auch das Sprachgefühl ' },
              { text: 'hat sich spürbar verbessert', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Not only the grammar, but also the feel for the language has noticeably improved.',
              ne: 'व्याकरण मात्र होइन, भाषाको प्राकृतिक अनुभूति पनि स्पष्ट रूपमा सुधारिएको छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Unglaublich — wir sind tatsächlich bei Kapitel 100 angekommen! Wie fühlst du dich?' }],
            gloss: { en: 'Unbelievable — we have actually reached Chapter 100! How do you feel?', ne: 'पत्याउनै गाह्रो — हामी साँच्चै अध्याय १०० मा आइपुग्यौँ! कस्तो लागिरहेको छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Richtig stolz! ' },
              { text: 'Angesichts des langen Weges', tone: 'a' },
              { text: ' ' },
              { text: 'dürfte', tone: 'b' },
              { text: ' der Goethe-C2-Prüfung jetzt nichts mehr im Weg stehen!' },
            ],
            gloss: { en: 'Really proud! Given how far we have come, nothing should stand in the way of the Goethe C2 exam now!', ne: 'एकदमै गर्व लागिरहेको छ! यति लामो यात्रा पार गरिसकेपछि अब Goethe C2 परीक्षामा केहीले रोक्न सक्दैन जस्तो लाग्छ!' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Reshape any message across all five C2 gears: active clause, passive/shortcut, nominal style, extended participle, and Konjunktiv I or subjective modal (Aufgrund steigender Kosten ist das Budget zu prüfen).',
        'Keep exact certainty, negation, and time untouched during every rewrite — match dürfte for ~75% likelihood, soll for rumors, and will for self-claims (Es dürfte ein Fehler gewesen sein).',
        'Run the 4-step Goethe C2 final audit on every rewrite: prompt case/preposition, verb slot, comma fences, and natural rhythm (Trotz anfänglicher Zweifel hat alles geklappt).',
      ],
      ne: [
        'कुनै पनि कुरालाई ५ वटै C2 शैलीमा बदल्नुहोस्: सक्रिय क्लज, प्यासिभ/छोटो रूप, नाउन शैली, पार्टिसिपल र Konjunktiv I वा अनुमान मोडल (Aufgrund steigender Kosten ist das Budget zu prüfen)।',
        'शैली बदल्दा निश्चितता, नकार र समय कहिल्यै नबिगार्नुहोस् — अनुमानमा dürfte, अरूको भनाइमा soll र आफ्नै दाबीमा will ठ्याक्कै मिलाउनुहोस् (Es dürfte ein Fehler gewesen sein)।',
        'हरेक C2 रूपान्तरणमा ४-चरण जाँच गर्नुहोस्: केस/प्रिपोजिसन, भर्बको ठाउँ, कमा र स्वाभाविक लय (Trotz anfänglicher Zweifel hat alles geklappt)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 2,
        heading: { en: 'Pick the rewrite that keeps the EXACT meaning', ne: 'ठ्याक्कै अर्थ जोगाउने सही रूपान्तरण छान्नुहोस्' },
        instruction: { en: 'Choose the C2 rewrite that preserves certainty, time, and tone.', ne: 'निश्चितता, समय र टोन नबिगारी मिल्ने C2 रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Wahrscheinlich hat er den Brief übersehen. -> Er',
          options: ['dürfte', 'muss'],
          circled: 'dürfte',
          after: 'den Brief übersehen haben.',
        },
        slashItems: [
          { id: '100-s1', before: 'Man erzählt sich, die Firma ziehe bald um. -> Die Firma', options: ['soll', 'will'], correct: 'soll', after: 'bald umziehen.' },
          { id: '100-s2', before: 'Er behauptet, damals in Wien gewesen zu sein. -> Er', options: ['will', 'soll'], correct: 'will', after: 'damals in Wien gewesen sein.' },
          { id: '100-s3', before: 'Das Problem lässt sich kaum lösen. -> Das Problem ist', options: ['kaum lösbar', 'leicht lösbar'], correct: 'kaum lösbar', after: '.' },
          { id: '100-s4', before: 'Obwohl es stark regnete, liefen wir weiter. ->', options: ['Trotz des starken Regens', 'Wegen des starken Regens'], correct: 'Trotz des starken Regens', after: 'liefen wir weiter.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Goethe C2 Teil 1: Switch to nominal & passive-shortcut style', ne: 'Goethe C2 Teil 1: नाउन शैली र प्यासिभ छोटो रूपमा बदल्नुहोस्' },
        instruction: { en: 'Rewrite each everyday clause into crisp formal C2 style using the cue.', ne: 'दिएको संकेत प्रयोग गरेर साधारण वाक्यलाई औपचारिक C2 शैलीमा लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Weil die Kosten steigen, sparen wir. ->',
          cue: 'Aufgrund / der steigenden Kosten',
          answer: 'Aufgrund der steigenden Kosten sparen wir',
          after: '.',
        },
        transformItems: [
          {
            id: '100-t1',
            before: 'Man muss alle Daten sofort sichern. -> Alle Daten',
            cue: 'sein + zu / sofort / sichern',
            accepted: ['sind sofort zu sichern'],
            displayAnswer: 'sind sofort zu sichern',
            after: '.',
          },
          {
            id: '100-t2',
            before: 'Man kann diese App intuitiv bedienen. -> Diese App',
            cue: 'sich lassen / intuitiv / bedienen',
            accepted: ['lässt sich intuitiv bedienen', 'laesst sich intuitiv bedienen'],
            displayAnswer: 'lässt sich intuitiv bedienen',
            after: '.',
          },
          {
            id: '100-t3',
            before: 'Obwohl wir Zeitdruck hatten, blieben wir ruhig. ->',
            cue: 'Trotz / des Zeitdrucks / blieben wir ruhig',
            accepted: ['Trotz des Zeitdrucks blieben wir ruhig', 'Trotz Zeitdrucks blieben wir ruhig', 'Trotz des Zeitdruckes blieben wir ruhig'],
            displayAnswer: 'Trotz des Zeitdrucks blieben wir ruhig',
            after: '.',
          },
          {
            id: '100-t4',
            before: 'Die Lösung, die gestern vorgeschlagen wurde, überzeugt. -> Die',
            cue: 'Partizipialattribut: gestern / vorschlagen / Lösung',
            accepted: ['gestern vorgeschlagene Lösung überzeugt', 'gestern vorgeschlagene Loesung ueberzeugt'],
            displayAnswer: 'gestern vorgeschlagene Lösung überzeugt',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Goethe C2 Teil 1: Indirect speech, subjective modals & 3-verb stacks', ne: 'Goethe C2 Teil 1: अप्रत्यक्ष भनाइ, अनुमान मोडल र ३-भर्ब क्रम' },
        instruction: { en: 'Complete each final C2 mastery transformation accurately.', ne: 'अन्तिम C2 मास्टरक्लास रूपान्तरणहरू सही तरिकाले पूरा गर्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Sie sagte: „Ich habe die Prüfung bestanden.“ -> Sie berichtete, sie',
          cue: 'Konjunktiv I / bestehen',
          answer: 'habe die Prüfung bestanden',
          after: '.',
        },
        transformItems: [
          {
            id: '100-t5',
            before: 'Der Minister sagte: „Wir senken die Steuern.“ -> Der Minister erklärte, man',
            cue: 'Konjunktiv I / die Steuern / senken',
            accepted: ['senke die Steuern'],
            displayAnswer: 'senke die Steuern',
            after: '.',
          },
          {
            id: '100-t6',
            before: 'Wahrscheinlich war der Zug verspätet. -> Der Zug',
            cue: 'dürfte / verspätet / Vergangenheit',
            accepted: ['dürfte verspätet gewesen sein', 'duerfte verspaetet gewesen sein'],
            displayAnswer: 'dürfte verspätet gewesen sein',
            after: '.',
          },
          {
            id: '100-t7',
            before: 'Man hätte den Fehler früher merken können. -> Sie betont, dass man den Fehler früher',
            cue: 'Nebensatz 3-Verb: hätte / merken / können',
            accepted: ['hätte merken können', 'haette merken koennen'],
            displayAnswer: 'hätte merken können',
            after: '.',
          },
          {
            id: '100-t8',
            before: 'Nachdem die Bauarbeiten beendet worden waren, öffnete die Brücke. ->',
            cue: 'Nach Abschluss / der Bauarbeiten / öffnete die Brücke',
            accepted: ['Nach Abschluss der Bauarbeiten öffnete die Brücke', 'Nach Abschluss der Bauarbeiten oeffnete die Bruecke', 'Nach dem Abschluss der Bauarbeiten öffnete die Brücke', 'Nach dem Abschluss der Bauarbeiten oeffnete die Bruecke'],
            displayAnswer: 'Nach Abschluss der Bauarbeiten öffnete die Brücke',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '100-own',
      cue: {
        en: 'Chapter 100 victory sentence! Write one polished C2 German sentence celebrating your progress using a formal tool (trotz/aufgrund + Genitiv, lässt sich / ist zu, dürfte, or darüber hinaus).',
        ne: 'अध्याय १०० को विजय वाक्य! trotz/aufgrund + Genitiv, lässt sich / ist zu, dürfte वा darüber hinaus प्रयोग गरेर आफ्नो प्रगतिको खुसी मनाउने एउटा शानदार C2 जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Trotz mancher Hürden lässt sich Deutsch bis C2 Schritt für Schritt meistern, und darüber hinaus macht es richtig Spaß!',
      placeholder: {
        en: 'e.g. Trotz ... lässt sich ... / Aufgrund ... dürfte ...',
        ne: 'जस्तै: Trotz ... lässt sich ... / Aufgrund ... dürfte ...',
      },
      checkRule: {
        groups: [
          ['(?:\\b(?:trotz|aufgrund|angesichts|dar(?:ü|ue)ber\\s+hinaus|nichtsdestotrotz|demzufolge|infolgedessen|demgegen(?:ü|ue)ber|zufolge)\\b|\\bwegen\\s+(?:des|der|eines|einer|meines|meiner|seines|seiner|ihres|ihrer|unseres|unserer|dieses|dieser)\\b|(?:l(?:ä|ae)sst|lassen|lie(?:ß|ss)(?:en)?)\\s+sich|\\b(?:ist|sind|war|waren)\\s+[^.!?]*(?:\\bzu\\s+[a-zäöüß]+|[a-zäöüß]+zu[a-zäöüß]+en\\b)|\\bd(?:ü|ue)rften?\\b|\\bin\\s+(?:betracht|kraft)\\b)'],
          ['\\b(?:ich|wir|man|es|der|die|das|deutsch|alle|ein|eine)\\b'],
        ],
        minWords: 7,
        hint: {
          en: 'Use at least one C2 tool like trotz/aufgrund/angesichts, lässt sich, ist ... zu, dürfte, or darüber hinaus.',
          ne: 'trotz/aufgrund/angesichts, lässt sich, ist ... zu, dürfte वा darüber hinaus मध्ये कम्तीमा एउटा C2 शैली प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Herzlichen Glückwunsch — you conquered all 100 chapters of German Essential Grammar!',
          ne: 'धेरै-धेरै बधाई (Herzlichen Glückwunsch) — तपाईंले जर्मन व्याकरणका सबै १०० अध्याय शानदार रूपमा पूरा गर्नुभयो!',
        },
      },
    },
  },
];
