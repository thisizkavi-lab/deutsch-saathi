// German Essential Grammar — Section 09 (Chapters 085–092)
// Indirekte Rede, doppelte Präfixe & Nominalstil (C1)

export const chapters = [
  // =========================================================================
  // CHAPTER 085 — Konjunktiv I: Indirekte Rede in Nachrichten & Berichten
  // =========================================================================
  {
    id: '085',
    number: 85,
    sectionId: 9,
    stage: 4,
    cefr: 'C1',
    deTitle: 'Konjunktiv I: Indirekte Rede in Nachrichten & Berichten',
    enTitle: 'Reporting news & opinions neutrally with Konjunktiv I',
    neTitle: 'समाचार र रिपोर्टमा अरूको भनाइ सुनाउने (Konjunktiv I)',
    enSubtitle: 'Form clean Konjunktiv I (sei, habe, komme, werde) so German news and essays stay 100% neutral.',
    neSubtitle: 'समाचार र लेखमा अरूले भनेको कुरामा कुनै पक्ष नलिई जस्ताको तस्तै सुनाउन Konjunktiv I चलाउनुहोस्।',
    patternPreview: 'Die Ministerin erklärte, sie plane neue Gesetze. · Er sagte, er sei zufrieden.',
    sourceRef: 'B-Grammatik §1.6.3, C-Grammatik §1.6.3',
    thumbScene: 'meeting-board',
    searchTerms: '085 85 c1 konjunktiv i: indirekte rede in nachrichten & berichten reporting news & opinions neutrally with konjunktiv i समाचार र रिपोर्टमा अरूको भनाइ सुनाउने (konjunktiv i) form clean konjunktiv i (sei, habe, komme, werde) so german news and essays stay 100% neutral. समाचार र लेखमा अरूले भनेको कुरामा कुनै पक्ष नलिई जस्ताको तस्तै सुनाउन konjunktiv i चलाउनुहोस्। die ministerin erklärte, sie plane neue gesetze. · er sagte, er sei zufrieden. b-grammatik §1.6.3, c-grammatik §1.6.3',
    colorKey: {
      aLabel: {
        en: 'Konjunktiv I form (sei, habe, komme, plane)',
        ne: 'Konjunktiv I रूप (sei, habe, komme, plane)',
      },
      bLabel: {
        en: 'Dropping dass & shifting pronouns',
        ne: 'dass हटाउने र प्रोनाउन बदल्ने',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Infinitiv-Stamm + -e (und sein -> sei)',
          en: 'Build Konjunktiv I cleanly from the plain stem + -e',
          ne: 'Konjunktiv I बनाउने सजिलो तरिका: मूल रूप + -e (र sein -> sei)',
        },
        explain: {
          en: 'For er/sie/es, take the plain Infinitiv stem and simply add -e with zero vowel change (fahren -> fahre, können -> könne) — only sein is totally unique (sei / seien).',
          ne: 'er/sie/es का लागि भर्बको Infinitiv मूल भागमा सिधै -e थप्नुहोस्, बीचको स्वर नबदल्नुहोस् (fahren -> fahre, können -> könne) — केवल sein मात्र फरक हुन्छ (sei / seien)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die Ministerin erklärte, ' },
              {
                text: 'sie',
                tone: 'b',
                arrow: { en: 'shifted "ich"', ne: '"ich" बाट "sie"' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'plane',
                tone: 'a',
                arrow: { en: 'stem + -e (no -t!)', ne: 'मूल + -e (-t हुँदैन)' },
                align: 'left',
              },
              { text: ' neue Gesetze.' },
            ],
            gloss: {
              en: 'The minister stated that she is planning new laws.',
              ne: 'मन्त्रीले नयाँ कानुन बनाउने योजना रहेको बताइन्।',
            },
          },
          {
            parts: [
              { text: 'Der Sprecher betonte, die Lage ' },
              {
                text: 'sei',
                tone: 'a',
                arrow: { en: 'sein -> sei', ne: 'sein बाट sei' },
                align: 'right',
              },
              { text: ' derzeit stabil.' },
            ],
            gloss: {
              en: 'The spokesperson stressed that the situation is currently stable.',
              ne: 'प्रवक्ताले अहिले अवस्था स्थिर रहेकोमा जोड दिए।',
            },
          },
        ],
        scene: 'meeting-board',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Konjunktiv I for er / sie / es — zero vowel shifts!',
            ne: 'er / sie / es मा Konjunktiv I — स्वर कहिल्यै बदलिँदैन!',
          },
          headers: [
            { label: { en: 'Infinitiv', ne: 'मूल रूप (Infinitiv)' } },
            { label: { en: 'Normal Präsens', ne: 'सामान्य Präsens' } },
            { label: { en: 'Konjunktiv I (er/sie)', ne: 'Konjunktiv I रूप (er/sie)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'sein' }, { text: 'er ist' }, { text: 'er sei (wir seien)', tone: 'a' }],
            [{ text: 'haben' }, { text: 'er hat' }, { text: 'er habe', tone: 'a' }],
            [{ text: 'werden' }, { text: 'er wird' }, { text: 'er werde', tone: 'a' }],
            [{ text: 'fahren / geben' }, { text: 'er fährt / gibt' }, { text: 'er fahre / gebe', tone: 'a' }],
            [{ text: 'können / müssen' }, { text: 'er kann / muss' }, { text: 'er könne / müsse', tone: 'a' }],
            [{ text: 'wissen / wollen' }, { text: 'er weiß / will' }, { text: 'er wisse / wolle', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Notice how regular Konjunktiv I is! Even irregular verbs drop their stem change and drop -t. Say "Er sagte, er gebe sein Bestes", not "Er sagte, er gibt sein Bestes" in formal German reports.',
          ne: 'Konjunktiv I कति नियममा चल्छ हेर्नुहोस्: स्वर बदलिने भर्बले पनि यहाँ स्वर बदल्दैनन् र -t लाग्दैन। औपचारिक रिपोर्टमा "Er sagte, er gebe sein Bestes" भन्नुहोस्, "Er sagte, er gibt sein Bestes" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Herr Klein meinte, er ' },
              { text: 'habe', tone: 'a' },
              { text: ' morgen leider keine Zeit.' },
            ],
            gloss: {
              en: 'Mr. Klein said he unfortunately has no time tomorrow.',
              ne: 'श्री क्लाइनले भोलि आफूलाई फुर्सद नभएको बताए।',
            },
          },
          {
            parts: [
              { text: 'Die Ärztin erklärte, das Medikament ' },
              { text: 'wirke', tone: 'a' },
              { text: ' schon nach einer Stunde.' },
            ],
            gloss: {
              en: 'The doctor explained that the medicine works after just one hour.',
              ne: 'डाक्टरले औषधिले एक घण्टामै काम गर्ने बताइन्।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi erzählte, ihr Kurs ' },
              { text: 'werde', tone: 'a' },
              { text: ' ab Mai spannender.' },
            ],
            gloss: {
              en: 'Lakshmi said her course is going to get more exciting from May.',
              ne: 'लक्ष्मीले मे महिनादेखि आफ्नो कोर्स झन् रोचक हुने बताइन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was hat Frau Weber im Meeting zum Zeitplan gesagt?' }],
            gloss: { en: 'What did Ms. Weber say about the schedule in the meeting?', ne: 'श्रीमती वेबरले मिटिङमा टाइमटेबलबारे के भनिन्?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sie sagte, der Plan ' },
              { text: 'sei', tone: 'a' },
              { text: ' realistisch und das Team ' },
              { text: 'könne', tone: 'a' },
              { text: ' pünktlich starten.' },
            ],
            gloss: { en: 'She said the plan is realistic and the team can start on time.', ne: 'उनले योजना व्यावहारिक भएको र टिमले समयमै सुरु गर्न सक्ने बताइन्।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Neutral berichten: "Das sagt die Quelle!"',
          en: 'Staying 100% neutral in German news and C1 essays',
          ne: 'समाचार र निबन्धमा तटस्थ रहने तरिका',
        },
        explain: {
          en: 'In journalism and academic essays, Konjunktiv I tells the reader "I am only quoting someone else\'s claim — I am not taking sides on whether it is true or false."',
          ne: 'समाचार र C1 लेखमा Konjunktiv I ले पाठकलाई प्रस्ट सन्देश दिन्छ: "यो अरूको भनाइ मात्र हो — म यसको पक्ष वा विपक्षमा छैन!"',
        },
        heroes: [
          {
            parts: [
              { text: 'Laut der Studie ' },
              {
                text: 'steige',
                tone: 'a',
                arrow: { en: 'neutral report', ne: 'तटस्थ रिपोर्ट' },
                align: 'right',
              },
              { text: ' die Zahl der Bahnreisenden weiter an.' },
            ],
            gloss: {
              en: 'According to the study, the number of rail passengers continues to rise.',
              ne: 'अध्ययनअनुसार रेल यात्रुको संख्या अझै बढिरहेको छ।',
            },
          },
          {
            parts: [
              { text: 'Die Firma behauptete, sie ' },
              {
                text: 'mache',
                tone: 'a',
                arrow: { en: 'quoting their claim', ne: 'उनीहरूको दाबी मात्र' },
                align: 'right',
              },
              { text: ' keine falschen Versprechen.' },
            ],
            gloss: {
              en: 'The company claimed that it makes no false promises.',
              ne: 'कम्पनीले आफूले झुटो वाचा नगर्ने दाबी गर्‍यो।',
            },
          },
        ],
        scene: 'video-call',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Direct quote -> neutral German news style',
            ne: 'सीधा भनाइ -> तटस्थ जर्मन समाचार शैली',
          },
          headers: [
            { label: { en: 'Direct quote', ne: 'सीधा भनाइ' } },
            { label: { en: 'Konjunktiv I report', ne: 'Konjunktiv I रिपोर्ट' }, tone: 'a' },
            { label: { en: 'What it signals', ne: 'यसले के जनाउँछ?' } },
          ],
          rows: [
            [{ text: '"Die Miete ist fair."' }, { text: 'Er sagt, die Miete sei fair.', tone: 'a' }, { text: 'Neutral quote' }],
            [{ text: '"Der Zug fährt pünktlich."' }, { text: 'Es heißt, der Zug fahre pünktlich.', tone: 'a' }, { text: 'No opinion taken' }],
            [{ text: '"Ich weiß die Antwort."' }, { text: 'Sie betont, sie wisse die Antwort.', tone: 'a' }, { text: 'Reported claim' }],
          ],
        },
        memo: {
          en: 'Nepali bridge: in Nepali you finish reported claims with "...भने / ...भनिन्" or "...रे" to keep distance. German builds that exact "reported-by-someone-else" signal straight into the verb (sei, habe, steige)!',
          ne: 'नेपालीमा अरूको भनाइ सुनाउँदा अन्त्यमा "...भने / ...भनिन्" वा "...रे" राखेर दूरी बनाइन्छ। जर्मनमा चाहिँ त्यही तटस्थ भाव सिधै भर्बभित्र (sei, habe, steige) राखिन्छ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Der Bürgermeister versicherte, die Stadt ' },
              { text: 'investiere', tone: 'a' },
              { text: ' mehr in Radwege.' },
            ],
            gloss: {
              en: 'The mayor assured everyone that the city is investing more in bike lanes.',
              ne: 'मेयरले सहरले साइकल लेनमा अझ धेरै लगानी गरिरहेको आश्वासन दिए।',
            },
          },
          {
            parts: [
              { text: 'Die Expertin warnte, der Sommer ' },
              { text: 'werde', tone: 'a' },
              { text: ' extrem trocken.' },
            ],
            gloss: {
              en: 'The expert warned that the summer will be extremely dry.',
              ne: 'विज्ञले यो गर्मी निकै सुख्खा हुने चेतावनी दिइन्।',
            },
          },
          {
            parts: [
              { text: 'Die Leitung erklärte, ein Streik ' },
              { text: 'sei', tone: 'a' },
              { text: ' momentan unnötig.' },
            ],
            gloss: {
              en: 'Management stated that a strike is currently unnecessary.',
              ne: 'व्यवस्थापनले अहिले हडताल अनावश्यक रहेको बतायो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Stimmt es, dass die Mensa nächste Woche schließt?' }],
            gloss: { en: 'Is it true that the campus cafeteria is closing next week?', ne: 'अर्को हप्ता क्यान्टिन बन्द हुन्छ भन्ने साँचो हो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'In der Mail stand nur, sie ' },
              { text: 'bleibe', tone: 'a' },
              { text: ' am Montag geschlossen.' },
            ],
            gloss: { en: 'The email only said it will remain closed on Monday.', ne: 'इमेलमा सोमबार मात्र बन्द रहन्छ भन्ने लेखिएको थियो।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Ohne dass (Verb auf Platz 2) & Pronomen anpassen',
          en: 'Drop dass for crisp Verb-2 order and shift pronouns cleanly',
          ne: 'dass हटाएर भर्ब ठाउँ २ मा राख्ने र प्रोनाउन मिलाउने',
        },
        explain: {
          en: 'Drop dass after the comma so the Konjunktiv I verb stays cleanly in Slot 2, and shift pronouns and time words to match the reporter\'s viewpoint (ich -> er/sie, heute -> an jenem Tag).',
          ne: 'कमापछि dass हटाएर Konjunktiv I भर्बलाई ठाउँ २ मै राख्नुहोस्, र बोल्ने मान्छेको दृष्टिअनुसार प्रोनाउन र समय बदल्नुहोस् (ich -> er/sie, mein -> sein/ihr, heute -> an jenem Tag)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi schrieb, ' },
              {
                text: 'sie',
                tone: 'b',
                arrow: { en: 'ich -> sie', ne: 'ich बाट sie' },
                pos: 'top',
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'komme',
                tone: 'a',
                arrow: { en: 'Slot 2 without dass', ne: 'dass बिना ठाउँ २' },
                align: 'left',
              },
              { text: ' erst am Abend an.' },
            ],
            gloss: {
              en: 'Lakshmi wrote that she won\'t arrive until the evening.',
              ne: 'लक्ष्मीले आफू बेलुका मात्र आइपुग्ने लेखिन्।',
            },
          },
          {
            parts: [
              { text: 'Jonas betonte, ' },
              {
                text: 'dass',
                tone: 'b',
                arrow: { en: 'with dass -> verb end', ne: 'dass राखे भर्ब अन्त्यमा' },
                align: 'right',
              },
              { text: ' sein Projekt fast fertig ' },
              {
                text: 'sei',
                tone: 'a',
                arrow: { en: 'Konj I at end', ne: 'अन्त्यमा Konj I' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Jonas stressed that his project is almost finished.',
              ne: 'जोनसले आफ्नो प्रोजेक्ट झन्डै सकिएको बताए।',
            },
          },
        ],
        scene: 'texting-email',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Adjust pronouns and time/place words to the reporter\'s view',
            ne: 'सुनाउने मान्छेअनुसार प्रोनाउन र समय/ठाउँ मिलाउनुहोस्',
          },
          headers: [
            { label: { en: 'Direct speech ("...")', ne: 'सीधा भनाइ ("...")' } },
            { label: { en: 'Shift', ne: 'परिवर्तन' }, tone: 'b' },
            { label: { en: 'Indirect speech (V2)', ne: 'अप्रत्यक्ष भनाइ (ठाउँ २)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Lena: "Ich brauche meinen Pass."' }, { text: 'ich -> sie, mein -> ihr', tone: 'b' }, { text: 'Lena sagte, sie brauche ihren Pass.', tone: 'a' }],
            [{ text: 'Ben: "Mein Zug fährt heute."' }, { text: 'mein -> sein, heute -> an jenem Tag', tone: 'b' }, { text: 'Ben sagte, sein Zug fahre an jenem Tag.', tone: 'a' }],
            [{ text: 'Mia: "Es ist hier sehr ruhig."' }, { text: 'hier -> dort', tone: 'b' }, { text: 'Mia meinte, es sei dort sehr ruhig.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Both versions are right, but dropping dass feels much lighter in longer C1 reports! If you drop dass, keep the verb in Slot 2 — say "Er sagte, er sei müde", not "Er sagte, er müde sei".',
          ne: 'दुवै तरिका सही हुन्, तर लामा C1 रिपोर्टमा dass हटाउँदा वाक्य छरितो सुनिन्छ! dass हटाउँदा भर्ब ठाउँ २ मै राख्नुहोस् — "Er sagte, er sei müde" भन्नुहोस्, "Er sagte, er müde sei" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Tobias meldete, ' },
              { text: 'sein', tone: 'b' },
              { text: ' Laptop ' },
              { text: 'funktioniere', tone: 'a' },
              { text: ' wieder einwandfrei.' },
            ],
            gloss: {
              en: 'Tobias reported that his laptop is working smoothly again.',
              ne: 'टोबियासले आफ्नो ल्यापटप फेरि राम्ररी चल्न थालेको खबर दिए।',
            },
          },
          {
            parts: [
              { text: 'Hannah schrieb mir, ' },
              { text: 'sie', tone: 'b' },
              { text: ' ' },
              { text: 'müsse', tone: 'a' },
              { text: ' noch für die Klausur lernen.' },
            ],
            gloss: {
              en: 'Hannah wrote to me that she still has to study for the exam.',
              ne: 'हानाले आफूले अझै परीक्षाको तयारी गर्नुपर्ने मलाई लेखिन्।',
            },
          },
          {
            parts: [
              { text: 'Die Trainerin erklärte, ' },
              { text: 'dass', tone: 'b' },
              { text: ' das Training heute ' },
              { text: 'ausfalle', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The coach explained that practice is canceled today.',
              ne: 'कोचले आजको ट्रेनिङ रद्द भएको बताइन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Kommt Lukas heute Abend mit ins Restaurant?' }],
            gloss: { en: 'Is Lukas coming to the restaurant tonight?', ne: 'लुकास आज बेलुका रेस्टुरेन्ट आउँछ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Er schrieb gerade, ' },
              { text: 'er', tone: 'b' },
              { text: ' ' },
              { text: 'schaffe', tone: 'a' },
              { text: ' es heute leider nicht.' },
            ],
            gloss: { en: 'He just texted that he unfortunately won\'t make it today.', ne: 'उसले भर्खरै म्यासेज गर्‍यो, आज भ्याउँदिनँ रे।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Form Konjunktiv I from the plain Infinitiv stem + -e with no vowel change, and learn sein -> sei / seien (Er sagte, er gebe alles und sei bereit).',
        'Use Konjunktiv I in news and essays to report claims neutrally without judging them (Laut dem Bericht steige die Nachfrage).',
        'Drop dass to keep crisp Verb-2 order and shift pronouns to match the reporter (Sie schrieb, sie komme bald).',
      ],
      ne: [
        'Infinitiv को मूल भागमा स्वर नबदली -e थपेर Konjunktiv I बनाउनुहोस्, र sein -> sei / seien याद राख्नुहोस् (Er sagte, er gebe alles und sei bereit)।',
        'समाचार र निबन्धमा कुनै पक्ष नलिई अरूको दाबी सुनाउन Konjunktiv I चलाउनुहोस् (Laut dem Bericht steige die Nachfrage)।',
        'वाक्य छरितो राख्न dass हटाएर भर्ब ठाउँ २ मै राख्नुहोस् र प्रोनाउन मिलाउनुहोस् (Sie schrieb, sie komme bald)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the clean Konjunktiv I form', ne: 'सही Konjunktiv I रूप छान्नुहोस्' },
        instruction: { en: 'Tap the exact Konjunktiv I form for each news-style report.', ne: 'हरेक रिपोर्ट वाक्यमा मिल्ने Konjunktiv I रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Der Sprecher betonte, der Plan',
          options: ['ist', 'sei'],
          circled: 'sei',
          after: 'realistisch.',
        },
        slashItems: [
          { id: '085-s1', before: 'Die Ärztin erklärte, der Patient', options: ['sei', 'ist'], correct: 'sei', after: 'auf dem Weg der Besserung.' },
          { id: '085-s2', before: 'Herr Klein meinte, er', options: ['hat', 'habe'], correct: 'habe', after: 'noch keine Antwort erhalten.' },
          { id: '085-s3', before: 'Die Bahn teilte mit, der Zug', options: ['fährt', 'fahre'], correct: 'fahre', after: 'heute von Gleis 4 ab.' },
          { id: '085-s4', before: 'Die Leiterin sagte, das Team', options: ['kann', 'könne'], correct: 'könne', after: 'das Ziel erreichen.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Turn quotes into neutral news reports', ne: 'सीधा भनाइलाई तटस्थ समाचार बनाउनुहोस्' },
        instruction: { en: 'Rewrite each direct quote into Konjunktiv I without dass.', ne: 'प्रत्येक सीधा भनाइलाई dass नराखी Konjunktiv I मा बदल्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Die Ministerin erklärte,',
          cue: '"Ich plane neue Gesetze."',
          answer: 'sie plane neue Gesetze',
          after: '.',
        },
        transformItems: [
          {
            id: '085-t1',
            before: 'Der Experte betonte,',
            cue: '"Die Lage ist stabil."',
            accepted: ['die Lage sei stabil'],
            displayAnswer: 'die Lage sei stabil',
            after: '.',
          },
          {
            id: '085-t2',
            before: 'Die Firma erklärte,',
            cue: '"Der Preis bleibt gleich."',
            accepted: ['der Preis bleibe gleich'],
            displayAnswer: 'der Preis bleibe gleich',
            after: '.',
          },
          {
            id: '085-t3',
            before: 'Jonas sagte,',
            cue: '"Ich habe genug Zeit."',
            accepted: ['er habe genug Zeit'],
            displayAnswer: 'er habe genug Zeit',
            after: '.',
          },
          {
            id: '085-t4',
            before: 'Frau Weber versicherte,',
            cue: '"Ich weiß die Lösung."',
            accepted: ['sie wisse die Lösung', 'sie wisse die Loesung'],
            displayAnswer: 'sie wisse die Lösung',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Shift pronouns & keep Verb-2 order', ne: 'प्रोनाउन बदल्नुहोस् र भर्ब ठाउँ २ मा राख्नुहोस्' },
        instruction: { en: 'Report what each person said using Konjunktiv I and shifted pronouns (no dass).', ne: 'प्रोनाउन मिलाएर र dass हटाएर Konjunktiv I मा लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Lakshmi schrieb,',
          cue: '"Ich komme morgen an."',
          answer: 'sie komme morgen an',
          after: '.',
        },
        transformItems: [
          {
            id: '085-t5',
            before: 'Tobias meinte,',
            cue: '"Ich muss noch arbeiten."',
            accepted: ['er müsse noch arbeiten', 'er muesse noch arbeiten'],
            displayAnswer: 'er müsse noch arbeiten',
            after: '.',
          },
          {
            id: '085-t6',
            before: 'Lena berichtete,',
            cue: '"Mein Kurs wird leichter."',
            accepted: ['ihr Kurs werde leichter'],
            displayAnswer: 'ihr Kurs werde leichter',
            after: '.',
          },
          {
            id: '085-t7',
            before: 'Ben erzählte,',
            cue: '"Ich gebe dir das Buch bald zurück." (to Mia)',
            accepted: ['er gebe ihr das Buch bald zurück', 'er gebe ihr das Buch bald zurueck', 'er gebe ihr bald das Buch zurück', 'er gebe ihr bald das Buch zurueck'],
            displayAnswer: 'er gebe ihr das Buch bald zurück',
            after: '.',
          },
          {
            id: '085-t8',
            before: 'Hannah sagte,',
            cue: '"Ich will in Berlin studieren."',
            accepted: ['sie wolle in Berlin studieren'],
            displayAnswer: 'sie wolle in Berlin studieren',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '085-own',
      cue: {
        en: 'Write one news-style reported sentence using a reporting verb + Konjunktiv I (e.g. sei, habe, plane, komme, werde, könne).',
        ne: 'समाचार शैलीमा एउटा अप्रत्यक्ष वाक्य लेख्नुहोस् (जस्तै: sei, habe, plane, komme, werde, könne प्रयोग गरेर)।',
      },
      example: 'Die Bürgermeisterin erklärte, die Stadt plane neue Radwege.',
      placeholder: {
        en: 'e.g. Die Ministerin erklärte, das Projekt sei ...',
        ne: 'जस्तै: Die Ministerin erklärte, das Projekt sei ...',
      },
      checkRule: {
        groups: [
          ['(?<![a-zäöüß])(?:sagt|sagte|erkl(?:ä|ae)rt|erkl(?:ä|ae)rte|betont|betonte|meint|meinte|berichtet|berichtete|schreibt|schrieb|versichert|versicherte|behauptet|behauptete|teilt|teilte|erz(?:ä|ae)hlt|erz(?:ä|ae)hlte|warnt|warnte|meldet|meldete|antwortet|antwortete|k(?:ü|ue)ndigt|k(?:ü|ue)ndigte|best(?:ä|ae)tigt|best(?:ä|ae)tigte|informiert|informierte|glaubt|glaubte|hofft|hoffte|denkt|dachte|hei(?:ß|ss)t|hie(?:ß|ss)|laut)(?![a-zäöüß])'],
          ['(?<![a-zäöüß])(?:sei|seien|habe|werde|komme|plane|gebe|fahre|bleibe|steige|arbeite|wisse|wolle|m(?:ü|ue)sse|k(?:ö|oe)nne|d(?:ü|ue)rfe|solle|m(?:ö|oe)ge|mache|brauche|sinke|wachse|wirke|investiere|schaffe|gehe|sehe|spreche|nehme|finde|lerne|lebe|wohne|studiere|helfe|lese|schreibe|spiele|starte|beginne|ende|laufe|liege|stehe|stelle|halte|lasse|bringe|trage|ziehe|senke|erh(?:ö|oe)he|schlie(?:ß|ss)e|(?:ö|oe)ffne|ausfalle|ankomme|funktioniere|bestehe|koste|dauere|gelte|biete|zeige|fehle|stimme|reiche|verbessere|entwickle|baue|kaufe|reise|fliege|ver(?:ä|ae)ndere)(?![a-zäöüß])'],
        ],
        minWords: 5,
        hint: {
          en: 'Start with a reporting verb (erklärte, sagte, betonte) and use a Konjunktiv I verb (sei, habe, plane, könne, werde...).',
          ne: 'erklärte, sagte वा betonte बाट सुरु गरेर Konjunktiv I भर्ब (sei, habe, plane, könne, werde...) राख्नुहोस्।',
        },
        success: {
          en: 'Crisp news-room German! Your sentence sounds completely neutral and C1-ready.',
          ne: 'एकदम समाचार शैलीको मिठो जर्मन! पूरै तटस्थ र C1 स्तरको बन्यो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 086 — Indirekte Rede komplett & formeller Konjunktiv II (ohne würde)
  // =========================================================================
  {
    id: '086',
    number: 86,
    sectionId: 9,
    stage: 4,
    cefr: 'C1',
    deTitle: 'Indirekte Rede komplett & formeller Konjunktiv II (ohne würde)',
    enTitle: 'Full indirect speech, fallback rules & formal Konjunktiv II without würde',
    neTitle: 'अरूको भनाइ सुनाउने सबै नियम र औपचारिक Konjunktiv II (würde बिना)',
    enSubtitle: 'Use classic short Konjunktiv II (käme, ginge, wüsste, gäbe) in formal prose and whenever Konjunktiv I looks normal — plus past, passive & orders.',
    neSubtitle: 'विगतको भनाइ (habe gesagt), आदेश (solle/möge), प्यासिभ रिपोर्टिङ र औपचारिक छोटा Konjunktiv II रूप (käme, ginge, wüsste) सिक्नुहोस्।',
    patternPreview: 'Sie sagten, sie hätten/kämen ... · Er wüsste / gäbe / bräuchte · Es wäre gelöst worden.',
    sourceRef: 'C-Grammatik §1.6.2, §1.6.3',
    thumbScene: 'classroom-campus',
    searchTerms: '086 86 c1 indirekte rede komplett & formeller konjunktiv ii (ohne würde) full indirect speech, fallback rules & formal konjunktiv ii without würde अरूको भनाइ सुनाउने सबै नियम र औपचारिक konjunktiv ii (würde बिना) use classic short konjunktiv ii (käme, ginge, wüsste, gäbe) in formal prose and whenever konjunktiv i looks normal — plus past, passive & orders. विगतको भनाइ (habe gesagt), आदेश (solle/möge), प्यासिभ रिपोर्टिङ र औपचारिक छोटा konjunktiv ii रूप (käme, ginge, wüsste) सिक्नुहोस्। sie sagten, sie hätten/kämen ... · er wüsste / gäbe / bräuchte · es wäre gelöst worden. c-grammatik §1.6.2, §1.6.3',
    colorKey: {
      aLabel: {
        en: 'Fallback & classic Konj II (käme, ginge, wüsste, gäbe)',
        ne: 'विकल्प र छोटा Konj II रूप (käme, ginge, wüsste)',
      },
      bLabel: {
        en: 'Past (habe/sei + P.II), passive & requests (solle/möge)',
        ne: 'विगत, प्यासिभ र अनुरोध/आदेशको रिपोर्टिङ',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Ersatzregel & formeller Konjunktiv II ohne würde',
          en: 'Switch to crisp Konjunktiv II whenever Konjunktiv I looks normal',
          ne: 'Konjunktiv I सामान्य जस्तै देखिएमा छोटा Konjunktiv II चलाउने',
        },
        explain: {
          en: 'Whenever Konjunktiv I matches normal Präsens (ich habe, sie kommen), switch to Konjunktiv II (sie hätten, sie kämen) — and in formal C1 prose, use sleek short forms (käme, ginge, gäbe, wüsste, bliebe, fände, ließe, bräuchte) instead of heavy würde.',
          ne: 'जहाँ Konjunktiv I सामान्य वर्तमान जस्तै देखिन्छ (ich habe, sie kommen), त्यहाँ Konjunktiv II (sie hätten, sie kämen) प्रयोग गर्नुहोस् — र औपचारिक C1 लेखमा लामो würde भन्दा छोटा रूप (käme, ginge, gäbe, wüsste, bräuchte) छान्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die Gäste sagten, sie ' },
              {
                text: 'kämen',
                tone: 'a',
                arrow: { en: 'fallback for "kommen"', ne: '"kommen" को विकल्प' },
                align: 'right',
              },
              { text: ' später und ' },
              {
                text: 'hätten',
                tone: 'a',
                arrow: { en: 'fallback for "haben"', ne: '"haben" को विकल्प' },
                pos: 'top',
                align: 'left',
              },
              { text: ' schon gegessen.' },
            ],
            gloss: {
              en: 'The guests said they would come later and had already eaten.',
              ne: 'पाहुनाहरूले आफू पछि आउने र खाना खाइसकेको बताए।',
            },
          },
          {
            parts: [
              { text: 'Ohne diese Studie ' },
              {
                text: 'wüsste',
                tone: 'a',
                arrow: { en: 'crisper than würde wissen', ne: 'würde भन्दा छरितो' },
                align: 'right',
              },
              { text: ' niemand, ob es eine Lösung ' },
              {
                text: 'gäbe',
                tone: 'a',
                arrow: { en: 'classic short Konj II', ne: 'औपचारिक छोटो रूप' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Without this study nobody would know whether there were a solution.',
              ne: 'यो अध्ययनबिना समाधान छ कि छैन कसैलाई थाहा हुँदैनथ्यो।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Top C1 short Konjunktiv II forms (no würde needed!)',
            ne: 'सबैभन्दा चल्ने छोटा C1 Konjunktiv II रूप (würde बिना)',
          },
          headers: [
            { label: { en: 'Infinitiv', ne: 'मूल रूप (Infinitiv)' } },
            { label: { en: 'Präteritum', ne: 'विगत (Präteritum)' } },
            { label: { en: 'Crisp Konjunktiv II', ne: 'छोटो Konjunktiv II' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'haben / sein' }, { text: 'hatte / war' }, { text: 'hätte / wäre', tone: 'a' }],
            [{ text: 'kommen / gehen' }, { text: 'kam / ging' }, { text: 'käme / ginge', tone: 'a' }],
            [{ text: 'geben / wissen' }, { text: 'gab / wusste' }, { text: 'gäbe / wüsste', tone: 'a' }],
            [{ text: 'bleiben / finden' }, { text: 'blieb / fand' }, { text: 'bliebe / fände', tone: 'a' }],
            [{ text: 'lassen / brauchen' }, { text: 'ließ / brauchte' }, { text: 'ließe / bräuchte', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Only fall back to würde + Infinitiv when Konjunktiv II ALSO matches normal Präteritum (regular verbs: sie sagten -> sie würden sagen) or sounds archaic. Say "Sie sagten, sie hätten Zeit", not "Sie sagten, sie haben Zeit" in formal writing.',
          ne: 'Konjunktiv II पनि सामान्य Präteritum जस्तै देखिने (नियमित भर्ब: sie sagten -> sie würden sagen) बेलामा मात्र würde + Infinitiv चलाउनुहोस्। औपचारिक लेखमा "Sie sagten, sie hätten Zeit" भन्नुहोस्, "Sie sagten, sie haben Zeit" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die Nachbarn meinten, sie ' },
              { text: 'fänden', tone: 'a' },
              { text: ' die neue Parkregel fair.' },
            ],
            gloss: {
              en: 'The neighbors said they find the new parking rule fair.',
              ne: 'छिमेकीहरूले नयाँ पार्किङ नियम उचित लागेको बताए।',
            },
          },
          {
            parts: [
              { text: 'Das ' },
              { text: 'ließe', tone: 'a' },
              { text: ' sich mit wenig Aufwand verbessern.' },
            ],
            gloss: {
              en: 'That could be improved with very little effort.',
              ne: 'त्यो थोरै मिहिनेतमै सुधार्न सकिन्थ्यो।',
            },
          },
          {
            parts: [
              { text: 'Die Studierenden erklärten, sie ' },
              { text: 'bräuchten', tone: 'a' },
              { text: ' längere Öffnungszeiten.' },
            ],
            gloss: {
              en: 'The students stated that they need longer opening hours.',
              ne: 'विद्यार्थीहरूले खुल्ने समय अझ लामो हुनुपर्ने बताए।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was haben die Vermieter wegen der Heizung geantwortet?' }],
            gloss: { en: 'What did the landlords reply about the heating?', ne: 'घरबेटीले हिटरबारे के जवाफ दिए?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sie schrieben, sie ' },
              { text: 'würden', tone: 'a' },
              { text: ' morgen eine Firma schicken und ' },
              { text: 'bäten', tone: 'a' },
              { text: ' um Geduld.' },
            ],
            gloss: { en: 'They wrote that they would send a repair company tomorrow and asked for patience.', ne: 'उनीहरूले भोलि मर्मत गर्ने कम्पनी पठाउने र अलि धैर्य गर्न अनुरोध गरेको लेखे।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Vergangenheit & Passiv in der indirekten Rede',
          en: 'One clean past form (habe/sei + P.II) plus reported passive',
          ne: 'सबै विगतका लागि एउटै रूप (habe/sei + P.II) र प्यासिभ रिपोर्टिङ',
        },
        explain: {
          en: 'Report ANY past tense (Perfekt, Präteritum, or Plusquamperfekt) with ONE single pattern: habe/sei (or hätte/wäre) + Partizip II — and report passive with werde (now) or sei ... worden (past).',
          ne: 'Perfekt, Präteritum र Plusquamperfekt — जुनसुकै विगतको भनाइ सुनाउन एउटै रूप पुग्छ: habe/sei (वा hätte/wäre) + Partizip II — र प्यासिभमा werde (अहिले) वा sei ... worden (विगत) लगाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Tobias berichtete, er ' },
              {
                text: 'sei',
                tone: 'b',
                arrow: { en: 'ONE past helper!', ne: 'एउटै विगत रूप!' },
                align: 'right',
              },
              { text: ' 2021 nach Köln ' },
              {
                text: 'umgezogen',
                tone: 'b',
                arrow: { en: 'Partizip II at end', ne: 'अन्त्यमा Partizip II' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Tobias reported that he had moved to Cologne in 2021.',
              ne: 'टोबियासले आफू २०२१ मा कोलोन सरेको बताए।',
            },
          },
          {
            parts: [
              { text: 'Es hieß, der Fehler ' },
              {
                text: 'sei',
                tone: 'b',
                arrow: { en: 'past passive', ne: 'विगतको प्यासिभ' },
                align: 'right',
              },
              { text: ' längst ' },
              {
                text: 'behoben worden',
                tone: 'b',
                arrow: { en: 'P.II + worden', ne: 'अन्त्यमा P.II + worden' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Word was that the error had long since been fixed.',
              ne: 'त्यो गल्ती उहिल्यै सच्याइसकिएको भन्ने खबर आयो।',
            },
          },
        ],
        scene: 'meeting-board',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Past & Passive funnel cleanly into indirect speech',
            ne: 'विगत र प्यासिभको अप्रत्यक्ष रूप',
          },
          headers: [
            { label: { en: 'Direct speech', ne: 'सीधा भनाइ' } },
            { label: { en: 'Tense / Voice', ne: 'काल / प्यासिभ' } },
            { label: { en: 'Indirect speech (C1)', ne: 'अप्रत्यक्ष भनाइ (C1)' }, tone: 'b' },
          ],
          rows: [
            [{ text: '"Ich las / habe gelesen."' }, { text: 'Prät. / Perfekt' }, { text: 'Er sagte, er habe es gelesen.', tone: 'b' }],
            [{ text: '"Wir waren abgereist."' }, { text: 'Plusquamperfekt' }, { text: 'Sie sagten, sie seien abgereist.', tone: 'b' }],
            [{ text: '"Die Brücke wird saniert."' }, { text: 'Präsens Passiv' }, { text: 'Die Brücke werde saniert.', tone: 'b' }],
            [{ text: '"Das Gesetz wurde verabschiedet."' }, { text: 'Vergangenheit Passiv' }, { text: 'Das Gesetz sei verabschiedet worden.', tone: 'b' }],
            [{ text: '(Unreal past passive)' }, { text: 'Konjunktiv II Passiv' }, { text: 'Es wäre fast vergessen worden.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Huge relief: you NEVER juggle three past tenses in indirect speech! Perfekt, Präteritum, and Plusquamperfekt all funnel into habe/sei + Partizip II. Say "Er sagte, er sei gestern gegangen", not "Er sagte, er ginge gestern".',
          ne: 'ठूलो राहत: अप्रत्यक्ष भनाइमा तीनवटा विगत मिलाउन झन्झट गर्नै पर्दैन! Perfekt, Präteritum र Plusquamperfekt सबै habe/sei + Partizip II मै जान्छन्। "Er sagte, er sei gestern gegangen" भन्नुहोस्, "Er sagte, er ginge gestern" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Die Zeugin sagte aus, sie ' },
              { text: 'habe', tone: 'b' },
              { text: ' gegen 22 Uhr ein Geräusch ' },
              { text: 'gehört', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The witness testified that she had heard a noise around 10 p.m.',
              ne: 'साक्षीले राति करिब १० बजे आवाज सुनेको बयान दिइन्।',
            },
          },
          {
            parts: [
              { text: 'Die Presse meldete, die Preise ' },
              { text: 'würden', tone: 'a' },
              { text: ' bald ' },
              { text: 'gesenkt', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The press reported that prices would soon be lowered.',
              ne: 'पत्रिकाले छिट्टै मूल्य घटाइने खबर छाप्यो।',
            },
          },
          {
            parts: [
              { text: 'Ohne deinen Anruf ' },
              { text: 'wäre', tone: 'a' },
              { text: ' der Termin sicher ' },
              { text: 'verpasst worden', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'Without your call, the appointment would surely have been missed.',
              ne: 'तिम्रो फोन नआएको भए पक्कै अपोइन्टमेन्ट छुट्थ्यो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Weißt du, ob das Stipendium schon vergeben wurde?' }],
            gloss: { en: 'Do you know if the scholarship has already been awarded?', ne: 'छात्रवृत्ति दिइसकियो कि थाहा छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Lakshmi meinte, die Entscheidung ' },
              { text: 'sei', tone: 'b' },
              { text: ' gestern ' },
              { text: 'getroffen worden', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: 'Lakshmi said the decision was made yesterday.', ne: 'लक्ष्मीले हिजो निर्णय भइसकेको बताइन्।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Indirekte Aufforderungen (solle / möge) & Fragen (ob / W-Wort)',
          en: 'Report commands with solle/möge and questions with ob / W-words',
          ne: 'आदेशमा solle/möge र प्रश्नमा ob वा W-शब्द चलाउने',
        },
        explain: {
          en: 'Report firm orders or advice with solle and polite requests with möge (+ Infinitiv at the end), and turn yes/no questions into ob or W-questions into a W-word with the Konjunktiv verb at the end.',
          ne: 'कडाइ वा सल्लाह सुनाउन solle र शिष्ट अनुरोधमा möge (+ अन्त्यमा मूल भर्ब) चलाउनुहोस्; हो/होइन प्रश्नमा ob र W-प्रश्नमा W-शब्द राखेर Konjunktiv भर्ब अन्त्यमा पठाउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die Ärztin empfahl, ich ' },
              {
                text: 'solle',
                tone: 'b',
                arrow: { en: 'reported advice', ne: 'सल्लाह / निर्देशन' },
                align: 'right',
              },
              { text: ' mich drei Tage ' },
              {
                text: 'ausruhen',
                tone: 'b',
                arrow: { en: 'plain verb at end', ne: 'अन्त्यमा मूल भर्ब' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The doctor recommended that I rest for three days.',
              ne: 'डाक्टरले मलाई तीन दिन आराम गर्न सल्लाह दिइन्।',
            },
          },
          {
            parts: [
              { text: 'Herr Klein fragte, ' },
              {
                text: 'ob',
                tone: 'b',
                arrow: { en: 'yes/no question', ne: 'हो/होइन प्रश्न' },
                align: 'right',
              },
              { text: ' alle Unterlagen vollständig ' },
              {
                text: 'seien',
                tone: 'b',
                arrow: { en: 'Konj I at end', ne: 'अन्त्यमा Konj I' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Mr. Klein asked whether all documents were complete.',
              ne: 'श्री क्लाइनले सबै कागजात पूरा छन् कि छैनन् भनेर सोधे।',
            },
          },
        ],
        scene: 'job-interview',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Commands, requests & questions in indirect speech',
            ne: 'आदेश, अनुरोध र प्रश्नको अप्रत्यक्ष रूप',
          },
          headers: [
            { label: { en: 'Direct quote', ne: 'सीधा भनाइ' } },
            { label: { en: 'Pattern', ne: 'नियम' }, tone: 'b' },
            { label: { en: 'Indirect speech', ne: 'अप्रत्यक्ष रूप' }, tone: 'b' },
          ],
          rows: [
            [{ text: '"Komm pünktlich!"' }, { text: 'firm -> solle', tone: 'b' }, { text: 'Sie sagte, ich solle pünktlich kommen.', tone: 'b' }],
            [{ text: '"Rufen Sie bitte zurück."' }, { text: 'polite -> möge', tone: 'b' }, { text: 'Er bat, sie möge zurückrufen.', tone: 'b' }],
            [{ text: '"Hast du Zeit?"' }, { text: 'Ja/Nein -> ob', tone: 'b' }, { text: 'Sie fragte, ob er Zeit habe.', tone: 'b' }],
            [{ text: '"Wann startet der Kurs?"' }, { text: 'W-Frage -> wann', tone: 'b' }, { text: 'Er fragte, wann der Kurs starte.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Notice the tone difference: solle = instruction/advice ("do this"), möge = courteous formal request ("kindly do this"). And never put a question mark at the end of a statement containing an indirect question!',
          ne: 'भावको फरक बुझ्नुहोस्: solle ले सल्लाह वा निर्देशन दिन्छ, möge ले चाहिँ औपचारिक शिष्ट अनुरोध। र सामान्य वाक्यभित्रको अप्रत्यक्ष प्रश्नको अन्त्यमा प्रश्नचिह्न (?) नराखी पूर्णविराम (.) राख्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Der Prüfer bat die Teilnehmenden, sie ' },
              { text: 'möchten', tone: 'a' },
              { text: ' bitte ihre Handys ' },
              { text: 'ausschalten', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The examiner asked the participants to please switch off their phones.',
              ne: 'परीक्षकले सहभागीहरूलाई फोन बन्द गरिदिन अनुरोध गरे।',
            },
          },
          {
            parts: [
              { text: 'Die Kollegin fragte, ' },
              { text: 'wann', tone: 'b' },
              { text: ' der nächste Workshop ' },
              { text: 'beginne', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The colleague asked when the next workshop starts.',
              ne: 'सहकर्मीले अर्को वर्कसप कहिले सुरु हुन्छ भनेर सोधिन्।',
            },
          },
          {
            parts: [
              { text: 'Der Chef wies ihn an, er ' },
              { text: 'solle', tone: 'b' },
              { text: ' den Bericht bis Freitag ' },
              { text: 'abgeben', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The boss instructed him to hand in the report by Friday.',
              ne: 'हाकिमले उनलाई शुक्रबारसम्म रिपोर्ट बुझाउन निर्देशन दिए।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was wollte die Sachbearbeiterin am Telefon von dir?' }],
            gloss: { en: 'What did the case officer want from you on the phone?', ne: 'कर्मचारीले फोनमा तिमीसँग के कुरा गरिन्?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sie fragte, ' },
              { text: 'ob', tone: 'b' },
              { text: ' meine Adresse noch aktuell ' },
              { text: 'sei', tone: 'b' },
              { text: ', und bat mich, ich ' },
              { text: 'möge', tone: 'b' },
              { text: ' eine Kopie mailen.' },
            ],
            gloss: { en: 'She asked whether my address is still current and asked me to email a copy.', ne: 'उनले मेरो ठेगाना अझै त्यही हो कि भनेर सोधिन् र एउटा कपी इमेल गर्न भनिन्।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Switch to Konjunktiv II whenever Konjunktiv I matches Präsens, and prefer sleek short forms over würde in formal C1 prose (Sie sagten, sie kämen bald / Ich wüsste die Antwort).',
        'Funnel all three past tenses into ONE form — habe/sei + Partizip II — and form past passive with sei ... worden (Er sagte, das Problem sei gelöst worden).',
        'Report commands with solle/möge + Infinitiv and indirect questions with ob or a W-word + verb at the end (Sie fragte, ob wir bereit seien).',
      ],
      ne: [
        'Konjunktiv I सामान्य जस्तै देखिएमा Konjunktiv II चलाउनुहोस्, र औपचारिक लेखमा würde भन्दा छोटा रूप छान्नुहोस् (Sie sagten, sie kämen bald / Ich wüsste die Antwort)।',
        'तीनै विगतलाई एउटै रूप — habe/sei + Partizip II — मा बदल्नुहोस् र विगतको प्यासिभमा sei ... worden लगाउनुहोस् (Er sagte, das Problem sei gelöst worden)।',
        'आदेश/अनुरोधमा solle/möge + मूल भर्ब र अप्रत्यक्ष प्रश्नमा ob वा W-शब्द + अन्त्यमा भर्ब राख्नुहोस् (Sie fragte, ob wir bereit seien)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the crisp Konjunktiv II form', ne: 'छरितो Konjunktiv II रूप छान्नुहोस्' },
        instruction: { en: 'Choose the right fallback or formal short Konjunktiv II verb.', ne: 'सही विकल्प वा औपचारिक छोटो Konjunktiv II रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Die Gäste sagten, sie',
          options: ['haben', 'hätten'],
          circled: 'hätten',
          after: 'keine Zeit mehr.',
        },
        slashItems: [
          { id: '086-s1', before: 'Die Nachbarn meinten, sie', options: ['kommen', 'kämen'], correct: 'kämen', after: 'gern zur Feier.' },
          { id: '086-s2', before: 'Ohne deine Hilfe', options: ['wüsste', 'wusste'], correct: 'wüsste', after: 'ich heute nicht weiter.' },
          { id: '086-s3', before: 'Ohne diese Förderung', options: ['gäbe', 'gab'], correct: 'gäbe', after: 'es das Projekt heute nicht.' },
          { id: '086-s4', before: 'Die Studierenden erklärten, sie', options: ['brauchen', 'bräuchten'], correct: 'bräuchten', after: 'mehr ruhige Arbeitsplätze.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Report past events & passive cleanly', ne: 'विगत र प्यासिभको अप्रत्यक्ष रूप लेख्नुहोस्' },
        instruction: { en: 'Convert each direct past or passive sentence into C1 indirect speech (no dass).', ne: 'विगत वा प्यासिभ वाक्यलाई dass नराखी C1 अप्रत्यक्ष भनाइमा बदल्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Tobias berichtete,',
          cue: '"Ich zog 2021 nach Köln um."',
          answer: 'er sei 2021 nach Köln umgezogen',
          after: '.',
        },
        transformItems: [
          {
            id: '086-t1',
            before: 'Lena erzählte,',
            cue: '"Ich las das ganze Buch."',
            accepted: ['sie habe das ganze Buch gelesen'],
            displayAnswer: 'sie habe das ganze Buch gelesen',
            after: '.',
          },
          {
            id: '086-t2',
            before: 'Lukas sagte,',
            cue: '"Ich war nach Wien gefahren."',
            accepted: ['er sei nach Wien gefahren'],
            displayAnswer: 'er sei nach Wien gefahren',
            after: '.',
          },
          {
            id: '086-t3',
            before: 'Die Firma teilte mit,',
            cue: '"Der Vertrag wird geprüft."',
            accepted: ['der Vertrag werde geprüft', 'der Vertrag werde geprueft'],
            displayAnswer: 'der Vertrag werde geprüft',
            after: '.',
          },
          {
            id: '086-t4',
            before: 'Die Zeitung meldete,',
            cue: '"Das Problem wurde gelöst."',
            accepted: ['das Problem sei gelöst worden', 'das Problem sei geloest worden'],
            displayAnswer: 'das Problem sei gelöst worden',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Report requests & indirect questions', ne: 'अनुरोध र प्रश्नको अप्रत्यक्ष रूप बनाउनुहोस्' },
        instruction: { en: 'Turn each command or question into smooth C1 indirect speech.', ne: 'प्रत्येक आदेश वा प्रश्नलाई अप्रत्यक्ष भनाइमा लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Die Ärztin empfahl,',
          cue: '"Ruh dich aus!" (ich / solle)',
          answer: 'ich solle mich ausruhen',
          after: '.',
        },
        transformItems: [
          {
            id: '086-t5',
            before: 'Der Chef sagte,',
            cue: '"Ruf den Kunden sofort an!" (er / solle)',
            accepted: ['er solle den Kunden sofort anrufen', 'er solle sofort den Kunden anrufen'],
            displayAnswer: 'er solle den Kunden sofort anrufen',
            after: '.',
          },
          {
            id: '086-t6',
            before: 'Das Amt bat,',
            cue: '"Bitte füllen Sie das Formular aus." (sie / möge)',
            accepted: ['sie möge das Formular ausfüllen', 'sie moege das Formular ausfuellen', 'sie möge bitte das Formular ausfüllen', 'sie moege bitte das Formular ausfuellen', 'sie möge das Formular bitte ausfüllen', 'sie moege das Formular bitte ausfuellen'],
            displayAnswer: 'sie möge das Formular ausfüllen',
            after: '.',
          },
          {
            id: '086-t7',
            before: 'Mia fragte,',
            cue: '"Ist der Zug pünktlich?" (ob)',
            accepted: ['ob der Zug pünktlich sei', 'ob der Zug puenktlich sei'],
            displayAnswer: 'ob der Zug pünktlich sei',
            after: '.',
          },
          {
            id: '086-t8',
            before: 'Jonas fragte,',
            cue: '"Wann beginnt die Prüfung?"',
            accepted: ['wann die Prüfung beginne', 'wann die Pruefung beginne'],
            displayAnswer: 'wann die Prüfung beginne',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '086-own',
      cue: {
        en: 'Write one C1 sentence reporting a past event (habe/sei + P.II), a request (solle/möge), a question (ob), or using a crisp Konjunktiv II (käme, wüsste, gäbe, hätte).',
        ne: 'विगतको रिपोर्ट (habe/sei + P.II), अनुरोध (solle/möge), प्रश्न (ob) वा छोटो Konjunktiv II (käme, wüsste, gäbe, hätte) राखेर एउटा C1 वाक्य लेख्नुहोस्।',
      },
      example: 'Die Ärztin empfahl, ich solle viel trinken und mich ausruhen.',
      placeholder: {
        en: 'e.g. Sie sagten, sie kämen später ... / Die Ärztin empfahl, ich solle ...',
        ne: 'जस्तै: Sie sagten, sie kämen später ... / Die Ärztin empfahl, ich solle ...',
      },
      checkRule: {
        groups: [
          ['(?:(?<![a-zäöüß])(?:h(?:ä|ae)tte|h(?:ä|ae)tten|w(?:ä|ae)re|w(?:ä|ae)ren|k(?:ä|ae)me|k(?:ä|ae)men|ginge|gingen|g(?:ä|ae)be|g(?:ä|ae)ben|w(?:ü|ue)sste|w(?:ü|ue)ssten|bliebe|blieben|f(?:ä|ae)nde|f(?:ä|ae)nden|lie(?:ß|ss)e|lie(?:ß|ss)en|br(?:ä|ae)uchte|br(?:ä|ae)uchten|b(?:ä|ae)te|b(?:ä|ae)ten|solle|m(?:ö|oe)ge|m(?:ö|oe)chten|worden)(?![a-zäöüß])|(?<![a-zäöüß])(?:er|sie|es|man|dass|sagte|berichtete|meinte|erz(?:ä|ae)hlte|erkl(?:ä|ae)rte|betonte|schrieb|hie(?:ß|ss))(?![a-zäöüß]).{1,40}(?<![a-zäöüß])(?:habe|sei|seien)(?![a-zäöüß]).{1,50}(?<![a-zäöüß])(?:ge[a-zäöüß]{2,}(?:t|en)|[a-zäöüß]{2,}ge[a-zäöüß]{2,}(?:t|en)|(?:be|ver|ent|er|zer|miss)[a-zäöüß]{2,}(?:t|en)|[a-zäöüß]{2,}iert)(?![a-zäöüß])|(?<![a-zäöüß])(?:ob|wann|wo|warum|wie)(?![a-zäöüß]).{1,50}(?<![a-zäöüß])(?:sei|seien|habe|werde|komme|beginne|starte|k(?:ö|oe)nne|m(?:ü|ue)sse|h(?:ä|ae)tte|w(?:ä|ae)re|g(?:ä|ae)be|gebe|k(?:ä|ae)me|gehe|bleibe|wohne|arbeite|fahre|abfahre|ankomme)(?![a-zäöüß]))'],
          ['\\b(?:ich|du|er|sie|es|wir|ihr|man|der|die|das|ein|eine)\\b'],
        ],
        minWords: 5,
        hint: {
          en: 'Include a fallback/short Konjunktiv II (käme, hätte, wüsste, gäbe), past passive (worden), solle/möge, or ob.',
          ne: 'käme, hätte, wüsste, gäbe, worden, solle/möge वा ob मध्ये कुनै एक प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Polished C1 indirect speech! Crisp and effortless.',
          ne: 'एकदम सफा र परिपक्व C1 अप्रत्यक्ष भनाइ!',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 087 — Verben mit doppelten Präfixen (durch-, über-, unter-, um-, wieder-, wider-)
  // =========================================================================
  {
    id: '087',
    number: 87,
    sectionId: 9,
    stage: 4,
    cefr: 'C1',
    deTitle: 'Verben mit doppelten Präfixen (durch-, über-, unter-, um-, wieder-, wider-)',
    enTitle: 'Dual-prefix verbs: split = direct physical vs. glued = new meaning',
    neTitle: 'दोहोरो प्रिफिक्स भएका भर्ब: छुटिँदा सीधा अर्थ, नछुटिँदा अर्कै अर्थ!',
    enSubtitle: 'Tell twin verbs apart by voice stress: stressed & split usually means a direct physical action; unstressed & glued means a new/abstract meaning!',
    neSubtitle: 'प्रिफिक्समा जोड दिएर छुट्याउँदा सीधा अर्थ र नछुट्याउँदा अर्कै अर्थ लाग्ने umfahren, übersetzen जस्ता भर्ब चिन्नुहोस्।',
    patternPreview: 'umfahren: fährt das Schild UM (knock over) vs. umfährt die Stadt (drive around)',
    sourceRef: 'C-Grammatik §1.1.1',
    thumbScene: 'directions-map',
    searchTerms: '087 87 c1 verben mit doppelten präfixen (durch-, über-, unter-, um-, wieder-, wider-) dual-prefix verbs: split = direct physical vs. glued = new meaning दोहोरो प्रिफिक्स भएका भर्ब: छुटिँदा सीधा अर्थ, नछुटिँदा अर्कै अर्थ! tell twin verbs apart by voice stress: stressed & split usually means a direct physical action; unstressed & glued means a new/abstract meaning! प्रिफिक्समा जोड दिएर छुट्याउँदा सीधा अर्थ र नछुट्याउँदा अर्कै अर्थ लाग्ने umfahren, übersetzen जस्ता भर्ब चिन्नुहोस्। umfahren: fährt das schild um (knock over) vs. umfährt die stadt (drive around) c-grammatik §1.1.1',
    colorKey: {
      aLabel: {
        en: 'Stressed & split = direct physical (UM-fahren, ÜBER-setzen)',
        ne: 'जोड + छुटिने = सीधा अर्थ (UM-fahren)',
      },
      bLabel: {
        en: 'Unstressed & glued = new meaning (um-FAH-ren, über-SET-zen)',
        ne: 'जोड बिना + नछुटिने = अर्कै अर्थ (über-SET-zen)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Zwillingsverben: Betonung ändert die ganze Bedeutung!',
          en: 'Twin verbs where splitting flips the entire meaning',
          ne: 'जुम्ल्याहा भर्ब: छुट्याउँदा र जोड्दा अर्थ पूरै बदलिन्छ!',
        },
        explain: {
          en: 'Some German verbs look identical on paper, yet stressing and splitting the prefix gives a direct physical action (fährt das Schild um = knocks it down), while gluing it creates a new meaning (umfährt den Stau = bypasses it).',
          ne: 'हेर्दा उस्तै देखिने केही जर्मन भर्बमा प्रिफिक्समा जोड दिएर छुट्याउँदा सीधा भौतिक अर्थ लाग्छ (fährt das Schild um = ठक्कर दिएर लडाउनु), तर जोडेर राख्दा अर्कै अर्थ बन्छ (umfährt den Stau = छलेर जानु)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der Fahrer ' },
              {
                text: 'fährt',
                tone: 'a',
                arrow: { en: 'splits = knocks over!', ne: 'छुटियो = लडाउनु!' },
                align: 'right',
              },
              { text: ' das Schild fast ' },
              {
                text: 'um',
                tone: 'a',
                arrow: { en: 'stressed prefix', ne: 'जोड परेको प्रिफिक्स' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The driver almost knocks over the sign.',
              ne: 'चालकले झन्डै साइनबोर्ड ठक्कर दिएर लडाउन लाग्यो।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              {
                text: 'umfahren',
                tone: 'b',
                arrow: { en: 'glued = drive around', ne: 'जोडियो = छलेर जानु' },
                align: 'right',
              },
              { text: ' die Baustelle über die Nebenstraße.' },
            ],
            gloss: {
              en: 'We drive around the roadworks via the side street.',
              ne: 'हामी साइडको बाटो हुँदै निर्माणस्थल छलेर जान्छौँ।',
            },
          },
        ],
        scene: 'directions-map',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Five famous C1 twin verbs side by side',
            ne: 'पाँचवटा प्रख्यात C1 जुम्ल्याहा भर्ब सँगसँगै',
          },
          headers: [
            { label: { en: 'Verb', ne: 'भर्ब' } },
            { label: { en: 'Stressed & split (physical)', ne: 'छुटिने (सीधा अर्थ)' }, tone: 'a' },
            { label: { en: 'Unstressed & glued (new)', ne: 'नछुटिने (अर्कै अर्थ)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'umfahren' }, { text: 'fährt das Schild um (knock down)', tone: 'a' }, { text: 'umfährt den Stau (bypass)', tone: 'b' }],
            [{ text: 'übersetzen' }, { text: 'setzt zur Insel über (ferry across)', tone: 'a' }, { text: 'übersetzt den Text (translate)', tone: 'b' }],
            [{ text: 'umschreiben' }, { text: 'schreibt den Brief um (rewrite)', tone: 'a' }, { text: 'umschreibt ein Wort (paraphrase)', tone: 'b' }],
            [{ text: 'unterstellen' }, { text: 'stellt das Rad unter (shelter)', tone: 'a' }, { text: 'unterstellt ihm eine Lüge (accuse)', tone: 'b' }],
            [{ text: 'durchbrechen' }, { text: 'bricht den Stock durch (snap)', tone: 'a' }, { text: 'durchbricht die Grenze (break through)', tone: 'b' }],
          ],
        },
        memo: {
          en: 'One beat of stress flips the entire story: "Er hat den Mann UMgefahren" (ran him over!) vs. "Er hat den Mann umFAHren" (drove safely around him!). Always listen for which syllable gets the stress.',
          ne: 'एउटै शब्दमा जोड पर्ने ठाउँ फरक पर्दा पूरै कथा बदलिन्छ: "Er hat den Mann UMgefahren" (गाडीले हान्यो!) बनाम "Er hat den Mann umFAHren" (छेउबाट जोगाएर लग्यो!)।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lakshmi ' },
              { text: 'übersetzt', tone: 'b' },
              { text: ' den Artikel ins Deutsche.' },
            ],
            gloss: {
              en: 'Lakshmi translates the article into German.',
              ne: 'लक्ष्मी त्यो लेखलाई जर्मनमा अनुवाद गर्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Die kleine Fähre ' },
              { text: 'setzt', tone: 'a' },
              { text: ' alle zwanzig Minuten ans andere Ufer ' },
              { text: 'über', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The little ferry crosses to the other shore every twenty minutes.',
              ne: 'सानो डुङ्गा हरेक बीस मिनेटमा अर्को किनारमा तर्छ।',
            },
          },
          {
            parts: [
              { text: 'Jonas ' },
              { text: 'umgeht', tone: 'b' },
              { text: ' den Konflikt, statt offen zu reden.' },
            ],
            gloss: {
              en: 'Jonas avoids the conflict instead of talking openly.',
              ne: 'जोनस खुलेर कुरा गर्नुको सट्टा विवाद छल्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Was bedeutet "umschreiben" in diesem Absatz?' },
            ],
            gloss: { en: 'What does "umschreiben" mean in this paragraph?', ne: 'यो अनुच्छेदमा "umschreiben" को अर्थ के हो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: '"Er ' },
              { text: 'schreibt', tone: 'a' },
              { text: ' den Text ' },
              { text: 'um', tone: 'a' },
              { text: '" bedeutet neu schreiben — und "er ' },
              { text: 'umschreibt', tone: 'b' },
              { text: ' ein Wort" bedeutet, es mit anderen Worten zu erklären.' },
            ],
            gloss: { en: 'Splitting it means rewriting the text; keeping it glued means paraphrasing a word.', ne: 'छुट्याउँदा फेरि लेख्नु हुन्छ — जोडेर राख्दा अर्कै शब्दमा बुझाउनु हुन्छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Die 8 doppelten Präfixe: Welche trennen meistens?',
          en: 'Spot the big trend across all 8 dual prefixes',
          ne: '८ वटै दोहोरो प्रिफिक्सको सामान्य नियम चिन्ने',
        },
        explain: {
          en: 'Good news: durch-, um-, and wieder- usually split (except wiederholen, durchqueren, umarmen), while hinter-, über-, unter-, voll-, and wider- usually stay glued (except überkochen, unterbringen, volltanken, widerspiegeln).',
          ne: 'सजिलो नियम: durch-, um- र wieder- धेरैजसो छुटिन्छन् (अपवाद: wiederholen, durchqueren, umarmen); तर hinter-, über-, unter-, voll- र wider- धेरैजसो जोडिन्छन् (अपवाद: überkochen, unterbringen, volltanken, widerspiegeln)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Lakshmi ' },
              {
                text: 'wiederholt',
                tone: 'b',
                arrow: { en: 'glued: repeat', ne: 'नछुटिने: दोहोर्‍याउनु' },
                align: 'right',
              },
              { text: ' die schwierige Regel noch einmal.' },
            ],
            gloss: {
              en: 'Lakshmi repeats the tricky rule one more time.',
              ne: 'लक्ष्मी गाह्रो नियमलाई फेरि एकचोटि दोहोर्‍याउँछिन्।',
            },
          },
          {
            parts: [
              { text: 'Pass auf, die Milch ' },
              {
                text: 'kocht',
                tone: 'a',
                arrow: { en: 'split exception!', ne: 'छुटिने अपवाद!' },
                align: 'right',
              },
              { text: ' gleich ' },
              {
                text: 'über',
                tone: 'a',
                arrow: { en: 'physical: boils over', ne: 'सीधा: उम्लेर पोखिनु' },
                pos: 'top',
                align: 'left',
              },
              { text: '!' },
            ],
            gloss: {
              en: 'Watch out, the milk is about to boil over!',
              ne: 'हेर त, दूध उम्लेर पोखिन लाग्यो!',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Fast mental map of the 8 dual prefixes',
            ne: '८ वटै दोहोरो प्रिफिक्सको छरितो नक्सा',
          },
          headers: [
            { label: { en: 'Prefixes', ne: 'प्रिफिक्स' } },
            { label: { en: 'Default behavior', ne: 'सामान्यतया' } },
            { label: { en: 'High-frequency exceptions', ne: 'धेरै चल्ने अपवाद' } },
          ],
          rows: [
            [{ text: 'durch-, um-, wieder-' }, { text: 'Usually SPLIT (durchlesen, umziehen, wiedersehen)', tone: 'a' }, { text: 'GLUED: wiederholen, durchqueren, umarmen, umgeben', tone: 'b' }],
            [{ text: 'über-, unter-, wider-' }, { text: 'Usually GLUED (überraschen, unterschreiben, widersprechen)', tone: 'b' }, { text: 'SPLIT: überkochen, unterbringen, untergehen, widerspiegeln', tone: 'a' }],
            [{ text: 'hinter-, voll-' }, { text: 'Usually GLUED (hinterlassen, vollenden)', tone: 'b' }, { text: 'SPLIT: volltanken, vollmachen', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Quick gut check: if you can literally picture the physical movement ("boil OVER", "fill UP the tank", "read THROUGH"), stress and split it! If the meaning is abstract ("surprise", "contradict", "repeat"), glue it.',
          ne: 'सजिलो ट्रिक: आँखाअगाडि सीधा भौतिक दृश्य देखिन्छ ("दूध उम्लेर पोखिनु", "ट्याङ्की भरिभराउ पार्नु") भने छुटाउनुहोस्! भाववाचक अर्थ ("छक्क पार्नु", "विरोध गर्नु", "दोहोर्‍याउनु") भए जोडेर राख्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Dieser Film ' },
              { text: 'spiegelt', tone: 'a' },
              { text: ' den Alltag in Berlin genau ' },
              { text: 'wider', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'This film reflects everyday life in Berlin accurately.',
              ne: 'यो फिल्मले बर्लिनको दैनिक जीवनलाई ठ्याक्कै झल्काउँछ।',
            },
          },
          {
            parts: [
              { text: 'Frau Weber ' },
              { text: 'widerspricht', tone: 'b' },
              { text: ' diesem Vorschlag entschieden.' },
            ],
            gloss: {
              en: 'Ms. Weber firmly contradicts this proposal.',
              ne: 'श्रीमती वेबर यो प्रस्तावको कडा विरोध गर्छिन्।',
            },
          },
          {
            parts: [
              { text: 'Wir ' },
              { text: 'bringen', tone: 'a' },
              { text: ' unsere Gäste im Gästezimmer ' },
              { text: 'unter', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'We are putting our guests up in the guest room.',
              ne: 'हामी हाम्रा पाहुनाहरूलाई पाहुना कोठामा राख्छौँ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du den langen Vertrag schon durchgelesen?' }],
            gloss: { en: 'Have you already read through the long contract?', ne: 'तिमीले त्यो लामो सम्झौता पढिसक्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, aber ich ' },
              { text: 'unterschreibe', tone: 'b' },
              { text: ' ihn erst morgen nach dem Gespräch.' },
            ],
            gloss: { en: 'Yes, but I won\'t sign it until tomorrow after the talk.', ne: 'अँ, तर म भोलि कुराकानी भएपछि मात्र सही गर्छु।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Partizip II & zu-Infinitiv: ge-/zu innen oder vorn?',
          en: 'Split verbs tuck -ge- and -zu- inside; glued verbs never add ge-',
          ne: 'छुटिनेमा -ge- र -zu- बीचमा; नछुटिनेमा ge- लाग्दैन!',
        },
        explain: {
          en: 'Splitting also controls Perfekt and zu-clauses: stressed split verbs put -ge- and -zu- inside (umgefahren, umzufahren), while unstressed glued verbs drop ge- completely and put zu in front (umfahren, zu umfahren).',
          ne: 'छुटिने कि नछुटिने कुराले Perfekt र zu-वाक्य पनि तय गर्छ: छुटिने भर्बमा -ge- र -zu- बीचमा बस्छन् (umgefahren, umzufahren), तर नछुटिनेमा ge- पटक्कै लाग्दैन र zu अगाडि बस्छ (umfahren, zu umfahren)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die Fähre hat uns sicher ' },
              {
                text: 'übergesetzt',
                tone: 'a',
                arrow: { en: 'split -> -ge- inside', ne: 'छुटिने -> बीचमा -ge-' },
                align: 'right',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The ferry carried us safely across.',
              ne: 'डुङ्गाले हामीलाई सुरक्षित पारि तार्‍यो।',
            },
          },
          {
            parts: [
              { text: 'Hannah hat den Text ' },
              {
                text: 'übersetzt',
                tone: 'b',
                arrow: { en: 'glued -> NO ge-!', ne: 'नछुटिने -> ge- हुँदैन' },
                align: 'right',
              },
              { text: ', ohne ein Detail ' },
              {
                text: 'zu übersehen',
                tone: 'b',
                arrow: { en: 'glued -> zu in front', ne: 'नछुटिने -> zu अगाडि' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'Hannah translated the text without overlooking a single detail.',
              ne: 'हानाले एउटा पनि विवरण नछुटाई पाठ अनुवाद गरिन्।',
            },
          },
        ],
        scene: 'texting-email',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Compare Partizip II & zu-Infinitiv for twin pairs',
            ne: 'जुम्ल्याहा भर्बका Partizip II र zu-Infinitiv तुलना',
          },
          headers: [
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Perfekt (Partizip II)', ne: 'Perfekt रूप (Partizip II)' } },
            { label: { en: 'With zu', ne: 'zu सहित' } },
          ],
          rows: [
            [{ text: 'UMfahren (knock down)' }, { text: 'hat umgefahren', tone: 'a' }, { text: 'umzufahren', tone: 'a' }],
            [{ text: 'umFAHren (bypass)' }, { text: 'hat umfahren', tone: 'b' }, { text: 'zu umfahren', tone: 'b' }],
            [{ text: 'UMschreiben (rewrite)' }, { text: 'hat umgeschrieben', tone: 'a' }, { text: 'umzuschreiben', tone: 'a' }],
            [{ text: 'umSCHREIben (paraphrase)' }, { text: 'hat umschrieben', tone: 'b' }, { text: 'zu umschreiben', tone: 'b' }],
            [{ text: 'wiederHOLen (repeat)' }, { text: 'hat wiederholt', tone: 'b' }, { text: 'zu wiederholen', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Super common exam mistake: never put ge- into a glued verb! Say "Ich habe den Text übersetzt" and "Wir haben die Vokabeln wiederholt", not "übergesetzt" (that means ferried across!) or "wiedergeholt" (that means fetched a ball back!).',
          ne: 'परीक्षामा हुने ठुलो गल्ती: नछुटिने भर्बमा कहिल्यै ge- नहाल्नुहोस्! अनुवाद गर्दा "Ich habe den Text übersetzt" भन्नुहोस्, "übergesetzt" नभन्नुहोस् (त्यो त नदी तार्नु हुन्छ!)।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wir haben versucht, den Stau auf der A9 ' },
              { text: 'zu umfahren', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'We tried to bypass the traffic jam on the A9.',
              ne: 'हामीले A9 को जाम छलेर जाने कोसिस गर्‍यौँ।',
            },
          },
          {
            parts: [
              { text: 'Lena hat ihr ganzes Kapitel noch einmal ' },
              { text: 'umgeschrieben', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'Lena rewrote her entire chapter one more time.',
              ne: 'लेनाले आफ्नो पूरै च्याप्टर फेरि एकचोटि लेखिन्।',
            },
          },
          {
            parts: [
              { text: 'Es ist wichtig, die neuen Wörter regelmäßig ' },
              { text: 'zu wiederholen', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'It is important to review the new words regularly.',
              ne: 'नयाँ शब्दहरू नियमित दोहोर्‍याउनु महत्त्वपूर्ण छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Hast du das Auto schon ' },
              { text: 'vollgetankt', tone: 'a' },
              { text: '?' },
            ],
            gloss: { en: 'Have you already filled up the car?', ne: 'कारमा तेल फुल गरिसक्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, und ich habe die Route genau ' },
              { text: 'durchdacht', tone: 'b' },
              { text: ', um jede Baustelle ' },
              { text: 'zu umfahren', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: 'Yes, and I thought the route through carefully to bypass every roadwork site.', ne: 'अँ, अनि बाटोमा पर्ने सबै निर्माणस्थल छलेर जान रुट पनि राम्ररी सोचेर राखेको छु।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Stress and splitting flip twin verbs from direct physical to abstract/new meanings (fährt das Schild um vs. umfährt die Stadt).',
        'durch-, um-, and wieder- usually split, while über-, unter-, and wider- usually glue — watch key exceptions (wiederholen, umarmen · überkochen, widerspiegeln).',
        'Split verbs tuck -ge-/-zu- inside, whereas glued verbs take no ge- and place zu in front (umgeschrieben / umzuschreiben vs. übersetzt / zu übersetzen).',
      ],
      ne: [
        'प्रिफिक्स छुटिँदा सीधा भौतिक अर्थ र नछुटिँदा अर्कै वा भाववाचक अर्थ बन्छ (fährt das Schild um बनाम umfährt die Stadt)।',
        'durch-, um-, wieder- धेरैजसो छुटिन्छन् र über-, unter-, wider- धेरैजसो जोडिन्छन् — खास अपवाद याद राख्नुहोस् (wiederholen, umarmen · überkochen, widerspiegeln)।',
        'छुटिनेमा -ge-/-zu- बीचमा बस्छ, नछुटिनेमा ge- लाग्दैन र zu अगाडि आउँछ (umgeschrieben / umzuschreiben बनाम übersetzt / zu übersetzen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Split or glued? Match the meaning!', ne: 'छुटिने कि नछुटिने? अर्थअनुसार छान्नुहोस्!' },
        instruction: { en: 'Tap the form that matches the exact meaning in context.', ne: 'सन्दर्भअनुसार मिल्ने रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Wegen der Baustelle',
          options: ['umfahren wir die Stadt', 'fahren wir die Stadt um'],
          circled: 'umfahren wir die Stadt',
          after: '.',
        },
        slashItems: [
          { id: '087-s1', before: 'Achtung! Der Lkw', options: ['fährt den Poller fast um', 'umfährt den Poller fast'], correct: 'fährt den Poller fast um', after: '!' },
          { id: '087-s2', before: 'Lakshmi', options: ['übersetzt den Brief', 'setzt den Brief über'], correct: 'übersetzt den Brief', after: 'ins Englische.' },
          { id: '087-s3', before: 'Bei Regen', options: ['stellen wir die Räder unter', 'unterstellen wir die Räder'], correct: 'stellen wir die Räder unter', after: '.' },
          { id: '087-s4', before: 'Das Flugzeug', options: ['durchbricht die Schallmauer', 'bricht die Schallmauer durch'], correct: 'durchbricht die Schallmauer', after: '.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Spot the high-frequency exceptions', ne: 'धेरै चल्ने अपवादहरू चिन्नुहोस्' },
        instruction: { en: 'Choose whether each common C1 verb splits or stays glued.', ne: 'प्रत्येक C1 भर्ब छुटिन्छ कि जोडिन्छ छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Der Dozent',
          options: ['wiederholt die Frage', 'holt die Frage wieder'],
          circled: 'wiederholt die Frage',
          after: '.',
        },
        slashItems: [
          { id: '087-s5', before: 'Nimm den Topf vom Herd, die Suppe', options: ['kocht über', 'überkocht'], correct: 'kocht über', after: '!' },
          { id: '087-s6', before: 'Die Expertin', options: ['widerspricht diesem Vorschlag', 'spricht diesem Vorschlag wider'], correct: 'widerspricht diesem Vorschlag', after: '.' },
          { id: '087-s7', before: 'Bei der Begrüßung', options: ['umarmt sie ihre Freundin herzlich', 'armt sie ihre Freundin herzlich um'], correct: 'umarmt sie ihre Freundin herzlich', after: '.' },
          { id: '087-s8', before: 'Wir', options: ['bringen die Gäste im Hotel unter', 'unterbringen die Gäste im Hotel'], correct: 'bringen die Gäste im Hotel unter', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build Partizip II & zu-Infinitiv', ne: 'Partizip II र zu-Infinitiv बनाउनुहोस्' },
        instruction: { en: 'Type the exact Partizip II or zu-Infinitiv matching the meaning in parentheses.', ne: 'कोष्ठकको अर्थअनुसार सही Partizip II वा zu-Infinitiv लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Hannah hat das Gedicht',
          cue: 'übersetzen (translate -> Partizip II)',
          answer: 'übersetzt',
          after: '.',
        },
        transformItems: [
          {
            id: '087-t1',
            before: 'Der Fahrer hat aus Versehen zwei Schilder',
            cue: 'umfahren (knock down -> Partizip II)',
            accepted: ['umgefahren'],
            displayAnswer: 'umgefahren',
            after: '.',
          },
          {
            id: '087-t2',
            before: 'Wir versuchen, den Stau',
            cue: 'umfahren (bypass -> mit zu)',
            accepted: ['zu umfahren'],
            displayAnswer: 'zu umfahren',
            after: '.',
          },
          {
            id: '087-t3',
            before: 'Lukas hat den Entwurf komplett',
            cue: 'umschreiben (rewrite -> Partizip II)',
            accepted: ['umgeschrieben'],
            displayAnswer: 'umgeschrieben',
            after: '.',
          },
          {
            id: '087-t4',
            before: 'Wir haben alle Kapitel für die Prüfung',
            cue: 'wiederholen (repeat -> Partizip II)',
            accepted: ['wiederholt'],
            displayAnswer: 'wiederholt',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '087-own',
      cue: {
        en: 'Write one German sentence using a dual-prefix verb cleanly (e.g. umfahren, übersetzen, wiederholen, umschreiben, überkochen, widerspiegeln, widersprechen).',
        ne: 'दोहोरो प्रिफिक्स भएको एउटा भर्ब (umfahren, übersetzen, wiederholen, umschreiben, überkochen, widerspiegeln) राखेर जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Wir umfahren die Baustelle, um pünktlich anzukommen.',
      placeholder: {
        en: 'e.g. Ich übersetze den Text ... / Wir umfahren den Stau ...',
        ne: 'जस्तै: Ich übersetze den Text ... / Wir umfahren den Stau ...',
      },
      checkRule: {
        groups: [
          ['(?:(?<![a-zäöüß])(?:umfahr|umf(?:ä|ae)hr|umfuhr|umgefahr|umzufahr|(?:ü|ue)bersetz|(?:ü|ue)bergesetzt|(?:ü|ue)berzusetz|wiederhol|umschreib|umschrieb|umgeschrieb|umzuschreib|widerspr|widergespiegelt|unterbring|untergebracht|untergegang|unterstell|umarm|umgeh|umging|durchbr|durchgebroch|durchles|durchgeles|durchquer|durchdenk|durchdach|umzieh|umgezog|wiederseh|(?:ü|ue)berrasch|(?:ü|ue)berse|unterschreib|unterschrieb|hinterlass|hinterlie(?:ß|ss)|(?:ü|ue)bergekocht|vollgetank|vollgemach)[a-zäöüß]*(?![a-zäöüß])|(?<![a-zäöüß])(?:f(?:ä|ae)hr|fahr|fuhr)[a-zäöüß]*(?![a-zäöüß]).{1,35}(?<![a-zäöüß])um(?=[.!?,;\\s]*$|[.!?,;]|\\s+und\\b)|(?<![a-zäöüß])setz[a-zäöüß]*(?![a-zäöüß]).{1,35}(?<![a-zäöüß])(?:ü|ue)ber(?=[.!?,;\\s]*$|[.!?,;]|\\s+und\\b)|(?<![a-zäöüß])(?:schreib|schrieb)[a-zäöüß]*(?![a-zäöüß]).{1,35}(?<![a-zäöüß])um(?=[.!?,;\\s]*$|[.!?,;]|\\s+und\\b)|(?<![a-zäöüß])koch[a-zäöüß]*(?![a-zäöüß]).{1,25}(?<![a-zäöüß])(?:ü|ue)ber(?=[.!?,;\\s]*$|[.!?,;]|\\s+und\\b)|(?<![a-zäöüß])spiegel[a-zäöüß]*(?![a-zäöüß]).{1,35}(?<![a-zäöüß])wider(?=[.!?,;\\s]*$|[.!?,;]|\\s+und\\b)|(?<![a-zäöüß])(?:bring|brach|geh|ging)[a-zäöüß]*(?![a-zäöüß]).{1,35}(?<![a-zäöüß])unter(?=[.!?,;\\s]*$|[.!?,;]|\\s+und\\b)|(?<![a-zäöüß])stell[a-zäöüß]*(?![a-zäöüß]).{1,35}(?<![a-zäöüß])unter(?=[.!?,;\\s]*$|[.!?,;]|\\s+und\\b)|(?<![a-zäöüß])(?:tank|mach)[a-zäöüß]*(?![a-zäöüß]).{1,25}(?<![a-zäöüß])voll(?=[.!?,;\\s]*$|[.!?,;]|\\s+und\\b))'],
          ['\\b(?:ich|du|er|sie|es|wir|ihr|man|der|die|das|den|ein|eine)\\b'],
        ],
        minWords: 4,
        hint: {
          en: 'Use a dual-prefix verb like umfahren, übersetzen, wiederholen, umschreiben, überkochen, or widerspiegeln.',
          ne: 'umfahren, übersetzen, wiederholen, umschreiben, überkochen वा widerspiegeln जस्तो भर्ब प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Spot on! You nailed both the prefix split and the meaning.',
          ne: 'ठ्याक्कै मिल्यो! प्रिफिक्स र अर्थ दुवै प्रस्ट आयो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 088 — Erweiterte Partizipialattribute & Gerundivum (zu + Partizip I)
  // =========================================================================
  {
    id: '088',
    number: 88,
    sectionId: 9,
    stage: 4,
    cefr: 'C1',
    deTitle: 'Erweiterte Partizipialattribute & Gerundivum (zu + Partizip I)',
    enTitle: "Long pre-noun descriptions & 'must/can be done' (zu + -end)",
    neTitle: "नाउनअघिको लामो वर्णन र zu + -end ('गर्नुपर्ने / गर्न सकिने')",
    enSubtitle: "Unpack dense newspaper/academic noun blocks into relative clauses (and back!) plus 'das zu lösende Problem'.",
    neSubtitle: 'नाउनअघिको लामो वर्णन (der gestern gekaufte Mantel) र zu + -end सजिलै पढ्नुहोस् र बनाउनुहोस्।',
    patternPreview: 'die gestern von allen beschlossene Regel <-> die Regel, die gestern von allen beschlossen wurde · das zu lösende Problem',
    sourceRef: 'C-Grammatik §3.2',
    thumbScene: 'classroom-campus',
    searchTerms: '088 88 c1 erweiterte partizipialattribute & gerundivum (zu + partizip i) long pre-noun descriptions & \'must/can be done\' (zu + -end) नाउनअघिको लामो वर्णन र zu + -end (\'गर्नुपर्ने / गर्न सकिने\') unpack dense newspaper/academic noun blocks into relative clauses (and back!) plus \'das zu lösende problem\'. नाउनअघिको लामो वर्णन (der gestern gekaufte mantel) र zu + -end सजिलै पढ्नुहोस् र बनाउनुहोस्। die gestern von allen beschlossene regel <-> die regel, die gestern von allen beschlossen wurde · das zu lösende problem c-grammatik §3.2',
    colorKey: {
      aLabel: {
        en: 'Extended Partizip I/II block before the noun',
        ne: 'नाउनअघि लामो पार्टिसिपल ब्लक',
      },
      bLabel: {
        en: 'zu + Partizip I ("must / can be done")',
        ne: 'zu + -end = गर्नुपर्ने / गर्न सकिने',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Relativsatz -> Erweitertes Partizipialattribut',
          en: 'Pack a whole relative clause right between the article and noun',
          ne: 'पूरा Relativsatz लाई आर्टिकल र नाउनको बीचमा अटाउने',
        },
        explain: {
          en: 'Put time, place, and agent details directly in front of Partizip I (active, ongoing) or Partizip II (passive/finished), and give the participle the normal adjective ending right before the noun.',
          ne: 'समय, ठाउँ वा कर्ताका विवरणलाई Partizip I (चलिरहेको) वा Partizip II (सकिएको/प्यासिभ) अगाडि राख्नुहोस्, र नाउनअनुसार पार्टिसिपलमा सामान्य एड्जेक्टिभ अन्त्य थप्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Der ' },
              {
                text: 'seit Jahren in Berlin lebende',
                tone: 'a',
                arrow: { en: 'active (-end) + -e', ne: 'चलिरहेको (-end) + -e' },
                align: 'right',
              },
              { text: ' Arzt spricht vier Sprachen.' },
            ],
            gloss: {
              en: 'The doctor who has been living in Berlin for years speaks four languages.',
              ne: 'वर्षौँदेखि बर्लिनमा बसिरहेका डाक्टर चारवटा भाषा बोल्छन्।',
            },
          },
          {
            parts: [
              { text: 'Die ' },
              {
                text: 'gestern von allen beschlossene',
                tone: 'a',
                arrow: { en: 'passive (P.II) + -e', ne: 'प्यासिभ (P.II) + -e' },
                align: 'right',
              },
              { text: ' Regel gilt ab Montag.' },
            ],
            gloss: {
              en: 'The rule decided by everyone yesterday applies from Monday.',
              ne: 'हिजो सबैले पारित गरेको नियम सोमबारदेखि लागू हुन्छ।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Relative clause <-> Extended participle block',
            ne: 'Relativsatz <-> नाउनअघिको लामो वर्णन',
          },
          headers: [
            { label: { en: 'Relative clause (everyday)', ne: 'सामान्य Relativsatz' } },
            { label: { en: 'Pre-noun block (C1)', ne: 'नाउनअघिको ब्लक (C1)' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'der Zug, der pünktlich in Wien ankommt' }, { text: 'der pünktlich in Wien ankommende Zug', tone: 'a' }],
            [{ text: 'der Mantel, den ich gestern gekauft habe' }, { text: 'der gestern von mir gekaufte Mantel', tone: 'a' }],
            [{ text: 'Menschen, die sich für Kunst interessieren' }, { text: 'sich für Kunst interessierende Menschen', tone: 'a' }],
          ],
        },
        memo: {
          en: 'MIND-BLOWING NEPALI SUPERPOWER! English speakers panic at "der gestern von mir gekaufte Mantel", yet Nepali uses the EXACT SAME ORDER word for word: "हिजो मैले किनेको कोट"! You already think this way — just add the right German adjective ending.',
          ne: 'नेपाली बोल्नेहरूको गज्जबको फाइदा! अङ्ग्रेजी बोल्नेहरूलाई "der gestern von mir gekaufte Mantel" उल्टो लाग्छ, तर नेपालीमा ठ्याक्कै यही क्रम हुन्छ: "हिजो मैले किनेको कोट"! खाली अन्त्यमा सही एड्जेक्टिभ अन्त्य (-e/-en/-er/-es) मिलाउनुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Das ' },
              { text: 'erst letzte Woche eröffnete', tone: 'a' },
              { text: ' Café ist schon jetzt immer voll.' },
            ],
            gloss: {
              en: 'The café that only opened last week is already always full.',
              ne: 'गत हप्ता मात्र खुलेको क्याफे अहिले नै सधैँ भरिभराउ हुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Lakshmi sprach mit einer ' },
              { text: 'aus Nepal stammenden', tone: 'a' },
              { text: ' Forscherin.' },
            ],
            gloss: {
              en: 'Lakshmi spoke with a researcher who comes from Nepal.',
              ne: 'लक्ष्मीले नेपालबाट आएकी एक अनुसन्धानकर्तासँग कुरा गरिन्।',
            },
          },
          {
            parts: [
              { text: 'Die ' },
              { text: 'am Bahnsteig auf den ICE wartenden', tone: 'a' },
              { text: ' Reisenden schauten auf die Uhr.' },
            ],
            gloss: {
              en: 'The travelers waiting on the platform for the ICE looked at their watches.',
              ne: 'प्लेटफर्ममा ICE कुर्दै गरेका यात्रुहरूले घडी हेरे।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Welchen Artikel meinst du für das Referat?' }],
            gloss: { en: 'Which article do you mean for the presentation?', ne: 'प्रस्तुतिका लागि कुन लेखको कुरा गरेको?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Den ' },
              { text: 'gestern im Spiegel veröffentlichten', tone: 'a' },
              { text: ' Beitrag über Solarenergie.' },
            ],
            gloss: { en: 'The piece about solar energy published yesterday in Der Spiegel.', ne: 'हिजो स्पिगलमा छापिएको सौर्य ऊर्जासम्बन्धी लेख।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Lesestrategie: Artikel -> Nomen -> Partizip -> Details!',
          en: 'Decode dense C1 newspaper blocks in three fast eye jumps',
          ne: 'अखबार र युनिभर्सिटीका लामा ब्लक सजिलै पढ्ने ट्रिक',
        },
        explain: {
          en: 'Never get trapped inside a 10-word noun block: spot the article, jump straight to the capitalized NOUN at the end, read the participle right next to it, and only then read the details.',
          ne: 'लामो नाउन ब्लक देखेर नआत्तिनुहोस्: आर्टिकल हेर्नेबित्तिकै सिधै अन्त्यको नाउनमा जानुहोस्, त्यसको ठ्याक्कै अघिको पार्टिसिपल पढ्नुहोस्, अनि मात्र बीचका विवरण जोड्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Die ' },
              {
                text: 'von unserem Team monatelang geprüfte',
                tone: 'a',
                arrow: { en: '2. details + P.II', ne: '२. अनि विवरण + P.II' },
                align: 'right',
              },
              { text: ' ' },
              {
                text: 'Studie',
                arrow: { en: '1. jump to noun!', ne: '१. पहिले नाउन हेर्नुहोस्!' },
                pos: 'top',
                align: 'left',
              },
              { text: ' erscheint morgen.' },
            ],
            gloss: {
              en: 'The study reviewed by our team for months comes out tomorrow.',
              ne: 'हाम्रो टिमले महिनौँसम्म जाँचेको अध्ययन भोलि प्रकाशित हुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Die Studie, ' },
              {
                text: 'die von unserem Team monatelang geprüft wurde',
                tone: 'a',
                arrow: { en: '= unpacked relative clause', ne: '= खोलेको Relativsatz' },
                align: 'right',
              },
              { text: ', erscheint morgen.' },
            ],
            gloss: {
              en: 'Same meaning: The study that was reviewed by our team for months comes out tomorrow.',
              ne: 'उही अर्थ: जुन अध्ययन हाम्रो टिमले महिनौँसम्म जाँचेको थियो, त्यो भोलि प्रकाशित हुन्छ।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'How to unpack "die gestern in München eröffnete Ausstellung"',
            ne: '"die gestern in München eröffnete Ausstellung" लाई सजिलै खोल्ने ३ स्टेप',
          },
          headers: [
            { label: { en: 'Eye step', ne: 'पढ्ने क्रम' } },
            { label: { en: 'What you grab', ne: 'के समाउने' }, tone: 'a' },
            { label: { en: 'Plain meaning', ne: 'सिधा अर्थ' } },
          ],
          rows: [
            [{ text: 'Step 1' }, { text: 'die ... Ausstellung', tone: 'a' }, { text: 'the exhibition' }],
            [{ text: 'Step 2' }, { text: '... eröffnete Ausstellung', tone: 'a' }, { text: 'the opened exhibition' }],
            [{ text: 'Step 3' }, { text: 'gestern in München eröffnete', tone: 'a' }, { text: 'opened yesterday in Munich' }],
          ],
        },
        memo: {
          en: 'Watch the adjective ending on the participle! After ein/eine/kein or zero article, the participle carries the gender signal: say "ein in Berlin lebender Arzt", not "ein in Berlin lebende Arzt".',
          ne: 'पार्टिसिपलको अन्त्य सामान्य एड्जेक्टिभ जस्तै चल्छ! ein/eine पछि जेन्डर देखाउनुपर्छ: "ein in Berlin lebender Arzt" भन्नुहोस्, "ein in Berlin lebende Arzt" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ein ' },
              { text: 'von vielen Studierenden gelobter', tone: 'a' },
              { text: ' Kurs beginnt im Oktober.' },
            ],
            gloss: {
              en: 'A course praised by many students begins in October.',
              ne: 'धेरै विद्यार्थीले प्रशंसा गरेको कोर्स अक्टोबरमा सुरु हुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Wir diskutierten über das ' },
              { text: 'im Bericht deutlich kritisierte', tone: 'a' },
              { text: ' Gesetz.' },
            ],
            gloss: {
              en: 'We discussed the law sharply criticized in the report.',
              ne: 'हामीले रिपोर्टमा कडा आलोचना गरिएको कानुनबारे छलफल गर्‍यौँ।',
            },
          },
          {
            parts: [
              { text: 'Für ' },
              { text: 'im Ausland arbeitende', tone: 'a' },
              { text: ' Fachkräfte gibt es neue Regeln.' },
            ],
            gloss: {
              en: 'For skilled workers working abroad, there are new rules.',
              ne: 'विदेशमा काम गरिरहेका दक्ष जनशक्तिका लागि नयाँ नियम छन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie liest du diese endlosen Sätze in der Zeitung so schnell?' }],
            gloss: { en: 'How do you read these endless newspaper sentences so fast?', ne: 'अखबारका यी नसकिने जस्ता लामा वाक्य तिमी कसरी यति छिटो पढ्छ्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ich springe immer direkt zum Nomen — bei "der ' },
              { text: 'kürzlich vom Rat verabschiedete', tone: 'a' },
              { text: ' Plan" lese ich zuerst "der Plan"!' },
            ],
            gloss: { en: 'I always jump straight to the noun — in "the plan recently passed by the council" I read "the plan" first!', ne: 'म सधैँ सिधै नाउनमा जान्छु — पहिले "der Plan" पढ्छु अनि मात्र बीचको भाग!' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Gerundivum: zu + Partizip I ("muss / kann gemacht werden")',
          en: 'The C1 secret weapon: zu + Partizip I for "must/can be done"',
          ne: 'C1 को खास हतियार: zu + -end ("गर्नुपर्ने / गर्न सकिने")',
        },
        explain: {
          en: 'Place zu right in front of Partizip I + adjective ending (for verbs with a direct object) to pack "that must/can be done" directly before the noun — with separable verbs, tuck -zu- inside (einzureichende Unterlagen).',
          ne: 'सीधा अब्जेक्ट लिने भर्बको Partizip I अगाडि zu राखेर नाउनअघि "गर्नुपर्ने / गर्न सकिने" अर्थ दिनुहोस् — छुटिने भर्बमा -zu- बीचमा बस्छ (einzureichende Unterlagen)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Das ist ein kaum ' },
              {
                text: 'zu lösendes',
                tone: 'b',
                arrow: { en: '= kann gelöst werden', ne: '= हल गर्न सकिने' },
                align: 'right',
              },
              { text: ' Problem.' },
            ],
            gloss: {
              en: 'That is a problem that can hardly be solved.',
              ne: 'त्यो बल्लतल्ल हल गर्न सकिने समस्या हो।',
            },
          },
          {
            parts: [
              { text: 'Bitte prüfen Sie alle bis Freitag ' },
              {
                text: 'einzureichenden',
                tone: 'b',
                arrow: { en: '= müssen eingereicht werden', ne: '= बुझाउनुपर्ने' },
                align: 'right',
              },
              { text: ' Unterlagen.' },
            ],
            gloss: {
              en: 'Please check all documents that have to be submitted by Friday.',
              ne: 'कृपया शुक्रबारसम्म बुझाउनुपर्ने सबै कागजात जाँच्नुहोस्।',
            },
          },
        ],
        scene: 'meeting-board',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Passive modal clause -> compact Gerundivum (zu + Partizip I)',
            ne: 'प्यासिभ + Modal वाक्य -> छोटो Gerundivum (zu + Partizip I)',
          },
          headers: [
            { label: { en: 'Relative clause (kann / muss + Passiv)', ne: 'Relativsatz रूप (kann / muss + Passiv)' } },
            { label: { en: 'Gerundivum (zu + Partizip I)', ne: 'Gerundivum रूप (zu + Partizip I)' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'das Problem, das leicht gelöst werden kann' }, { text: 'das leicht zu lösende Problem', tone: 'b' }],
            [{ text: 'die Aufgabe, die sofort erledigt werden muss' }, { text: 'die sofort zu erledigende Aufgabe', tone: 'b' }],
            [{ text: 'Maßnahmen, die bald umgesetzt werden müssen' }, { text: 'bald umzusetzende Maßnahmen', tone: 'b' }],
            [{ text: 'ein Risiko, das nicht unterschätzt werden darf' }, { text: 'ein nicht zu unterschätzendes Risiko', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Gerundivum ONLY works with verbs that can form a passive (direct-object verbs like lösen, einreichen, prüfen). Never build it with ankommen or schlafen: say "der bald ankommende Zug", not "der bald anzukommende Zug".',
          ne: 'Gerundivum प्यासिभ बन्न सक्ने (अब्जेक्ट लिने) भर्बमा मात्र बन्छ। ankommen वा schlafen मा कहिल्यै नलगाउनुहोस् — "der bald ankommende Zug" भन्नुहोस्, "der bald anzukommende Zug" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Hier liegt die bis Montag ' },
              { text: 'abzugebende', tone: 'b' },
              { text: ' Hausarbeit.' },
            ],
            gloss: {
              en: 'Here is the term paper that has to be handed in by Monday.',
              ne: 'सोमबारसम्म बुझाउनुपर्ने असाइनमेन्ट यहाँ छ।',
            },
          },
          {
            parts: [
              { text: 'Klimaschutz ist eine weltweit ' },
              { text: 'zu bewältigende', tone: 'b' },
              { text: ' Aufgabe.' },
            ],
            gloss: {
              en: 'Climate protection is a task that has to be tackled worldwide.',
              ne: 'जलवायु संरक्षण विश्वभरि मिलेर सामना गर्नुपर्ने काम हो।',
            },
          },
          {
            parts: [
              { text: 'Das ist ein nicht ' },
              { text: 'zu übersehender', tone: 'b' },
              { text: ' Vorteil.' },
            ],
            gloss: {
              en: 'That is an advantage that cannot be overlooked.',
              ne: 'त्यो नजरअन्दाज गर्न नसकिने फाइदा हो।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hast du die Checkliste für die Bewerbung gesehen?' }],
            gloss: { en: 'Did you see the checklist for the application?', ne: 'आवेदनको चेकलिस्ट हेर्‍यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, alle ' },
              { text: 'beizufügenden', tone: 'b' },
              { text: ' Zeugnisse habe ich schon als PDF gespeichert.' },
            ],
            gloss: { en: 'Yes, I already saved all the certificates to be attached as PDFs.', ne: 'अँ, सँगै पठाउनुपर्ने सबै प्रमाणपत्र PDF बनाएर राखिसकेँ।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Pack a full relative clause between article and noun using active Partizip I or passive Partizip II + normal adjective ending (die gestern beschlossene Regel).',
        'Decode long pre-noun blocks effortlessly by jumping from article -> NOUN -> participle -> details (die von uns geprüfte Studie).',
        'Use the Gerundivum — zu + Partizip I — with direct-object verbs for "must/can be done", tucking -zu- inside separable verbs (die bis Freitag einzureichenden Unterlagen).',
      ],
      ne: [
        'आर्टिकल र नाउनको बीचमा सक्रिय Partizip I वा प्यासिभ Partizip II + एड्जेक्टिभ अन्त्य राखेर लामो वर्णन बनाउनुहोस् (die gestern beschlossene Regel)।',
        'लामो ब्लक पढ्दा पहिले आर्टिकल -> नाउन -> पार्टिसिपल -> अनि बीचका विवरण पढ्नुहोस् (die von uns geprüfte Studie)।',
        'सीधा अब्जेक्ट लिने भर्बमा "गर्नुपर्ने/गर्न सकिने" भन्न zu + Partizip I चलाउनुहोस्, र छुटिने भर्बमा -zu- बीचमा राख्नुहोस् (die bis Freitag einzureichenden Unterlagen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Choose the right participle & ending', ne: 'सही पार्टिसिपल र अन्त्य छान्नुहोस्' },
        instruction: { en: 'Pick Partizip I, Partizip II, or Gerundivum with the matching adjective ending.', ne: 'अर्थ र केसअनुसार सही पार्टिसिपल रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Der seit Jahren in München',
          options: ['lebende', 'gelebte'],
          circled: 'lebende',
          after: 'Arzt kommt aus Nepal.',
        },
        slashItems: [
          { id: '088-s1', before: 'Die am Gleis', options: ['wartenden', 'gewarteten'], correct: 'wartenden', after: 'Fahrgäste hörten die Durchsage.' },
          { id: '088-s2', before: 'Die gestern vom Team', options: ['beschlossene', 'beschließende'], correct: 'beschlossene', after: 'Lösung spart viel Zeit.' },
          { id: '088-s3', before: 'Das ist ein leicht', options: ['zu lösendes', 'gelöstes'], correct: 'zu lösendes', after: 'Problem (= kann leicht gelöst werden).' },
          { id: '088-s4', before: 'Alle bis Montag', options: ['einzureichenden', 'zu einreichenden'], correct: 'einzureichenden', after: 'Formulare liegen bereit.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Pack relative clauses before the noun', ne: 'Relativsatz लाई नाउनअघिको ब्लक बनाउनुहोस्' },
        instruction: { en: 'Turn each relative clause into an extended participle block before the noun.', ne: 'हरेक Relativsatz लाई नाउनअघिको पार्टिसिपल ब्लकमा बदल्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'die Regel, die gestern beschlossen wurde',
          answer: 'die gestern beschlossene Regel',
          after: '',
        },
        transformItems: [
          {
            id: '088-t1',
            before: '',
            cue: 'der Brief, der gestern geschrieben wurde',
            accepted: ['der gestern geschriebene Brief'],
            displayAnswer: 'der gestern geschriebene Brief',
            after: '',
          },
          {
            id: '088-t2',
            before: '',
            cue: 'die Kinder, die laut im Park lachen',
            accepted: ['die laut im Park lachenden Kinder', 'die im Park laut lachenden Kinder'],
            displayAnswer: 'die laut im Park lachenden Kinder',
            after: '',
          },
          {
            id: '088-t3',
            before: '',
            cue: 'ein Ingenieur, der seit zwei Jahren in Köln arbeitet',
            accepted: ['ein seit zwei Jahren in Köln arbeitender Ingenieur', 'ein seit zwei Jahren in Koeln arbeitender Ingenieur'],
            displayAnswer: 'ein seit zwei Jahren in Köln arbeitender Ingenieur',
            after: '',
          },
          {
            id: '088-t4',
            before: '',
            cue: 'die App, die von unserem Team entwickelt wurde',
            accepted: ['die von unserem Team entwickelte App'],
            displayAnswer: 'die von unserem Team entwickelte App',
            after: '',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Build crisp Gerundivum blocks (zu + -end)', ne: 'छरितो Gerundivum (zu + -end) बनाउनुहोस्' },
        instruction: { en: 'Compress each "kann / muss ... werden" relative clause into zu + Partizip I.', ne: 'प्रत्येक "kann / muss ... werden" वाक्यलाई zu + Partizip I मा छोट्याउनुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'das Problem, das kaum gelöst werden kann',
          answer: 'das kaum zu lösende Problem',
          after: '',
        },
        transformItems: [
          {
            id: '088-t5',
            before: '',
            cue: 'das Rätsel, das leicht gelöst werden kann',
            accepted: ['das leicht zu lösende Rätsel', 'das leicht zu loesende Raetsel'],
            displayAnswer: 'das leicht zu lösende Rätsel',
            after: '',
          },
          {
            id: '088-t6',
            before: '',
            cue: 'die Arbeit, die bis Montag abgegeben werden muss',
            accepted: ['die bis Montag abzugebende Arbeit'],
            displayAnswer: 'die bis Montag abzugebende Arbeit',
            after: '',
          },
          {
            id: '088-t7',
            before: '',
            cue: 'ein Risiko, das nicht unterschätzt werden darf',
            accepted: ['ein nicht zu unterschätzendes Risiko', 'ein nicht zu unterschaetzendes Risiko'],
            displayAnswer: 'ein nicht zu unterschätzendes Risiko',
            after: '',
          },
          {
            id: '088-t8',
            before: '',
            cue: 'die Regel, die sofort umgesetzt werden muss',
            accepted: ['die sofort umzusetzende Regel'],
            displayAnswer: 'die sofort umzusetzende Regel',
            after: '',
          },
        ],
      },
    ],
    yourTurn: {
      id: '088-own',
      cue: {
        en: 'Write one German sentence with either a pre-noun participle block (e.g. der gestern gekaufte ...) OR a Gerundivum (zu + Partizip I).',
        ne: 'नाउनअघिको पार्टिसिपल ब्लक वा Gerundivum (zu + Partizip I) प्रयोग गरेर एउटा जर्मन वाक्य लेख्नुहोस्।',
      },
      example: 'Die bis Freitag einzureichenden Unterlagen liegen auf meinem Schreibtisch.',
      placeholder: {
        en: 'e.g. Das leicht zu lösende Problem ... / Der gestern geschriebene Brief ...',
        ne: 'जस्तै: Das leicht zu lösende Problem ... / Der gestern geschriebene Brief ...',
      },
      checkRule: {
        groups: [
          ['\\b(?:der|die|das|den|dem|ein|eine|einen|einem|einer|alle|viele)\\b'],
          ['(?:(?<![a-zäöüß])zu\\s+[a-zäöüß]{2,}(?:end|elnd|ernd)(?:e|en|er|es|em)(?![a-zäöüß])|(?<![a-zäöüß])[a-zäöüß]{2,}zu[a-zäöüß]{2,}(?:end|elnd|ernd)(?:e|en|er|es|em)(?![a-zäöüß])|(?<![a-zäöüß])(?!(?:wochen)?enden?(?![a-zäöüß])|abenden?(?![a-zäöüß])|legenden?(?![a-zäöüß])|spenden?(?![a-zäöüß])|gegenden?(?![a-zäöüß]))[a-zäöüß]{3,}(?:end|elnd|ernd)(?:e|en|er|es|em)(?![a-zäöüß])|(?:(?<![a-zäöüß])|[a-zäöüß]+)ge[a-zäöüß]{2,}(?:t|en)(?:e|en|er|es|em)(?![a-zäöüß])|(?<![a-zäöüß])[a-zäöüß]{3,}iert(?:e|en|er|es|em)(?![a-zäöüß])|(?<![a-zäöüß])(?:beschlossen|ver(?:ö|oe)ffentlicht|er(?:ö|oe)ffnet|entwickelt|erledigt|verabschiedet|kritisiert|besprochen|vorgeschlagen|bestellt|bezahlt|besucht|benutzt|erw(?:ä|ae)hnt|erkl(?:ä|ae)rt|erreicht|erstellt|erwartet|untersucht|unterschrieben|(?:ü|ue)bersetzt|verfasst|verwendet|verbessert|ver(?:ä|ae)ndert|vergessen|verloren|verboten|verkauft|empfohlen|entdeckt)(?:e|en|er|es|em)(?![a-zäöüß]))'],
        ],
        minWords: 5,
        hint: {
          en: 'Place an extended participle (ending in -ende/-enden/-te/-ten) or zu + Partizip I right before a noun.',
          ne: 'नाउनभन्दा ठ्याक्कै अगाडि एड्जेक्टिभ अन्त्यसहितको पार्टिसिपल वा zu + Partizip I राख्नुहोस्।',
        },
        success: {
          en: 'Dense, crystal-clear C1 German! Notice how natural the Nepali word order feels here.',
          ne: 'गज्जबको C1 जर्मन! नेपालीकै जस्तो क्रम भएकाले कति स्वाभाविक लाग्यो है।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 089 — Partizipialsätze (Aus dem Urlaub zurückgekehrt, ...)
  // =========================================================================
  {
    id: '089',
    number: 89,
    sectionId: 9,
    stage: 4,
    cefr: 'C1',
    deTitle: 'Partizipialsätze (Aus dem Urlaub zurückgekehrt, ...)',
    enTitle: 'Short -ing / done opening phrases for crisp C1 writing',
    neTitle: 'छोटो र छरितो पार्टिसिपल वाक्य (बिदाबाट फर्केर, ...)',
    enSubtitle: 'Trim long als/nachdem/weil/obwohl clauses into short comma phrases right at the start of a sentence.',
    neSubtitle: 'लामो Nebensatz लाई छोट्याएर सुरुमै पार्टिसिपल भाग (Aus dem Urlaub zurückgekehrt, ...) बनाउनुहोस्।',
    patternPreview: 'Aus dem Urlaub zurückgekehrt, rief sie sofort an. · Laut lachend betrat er den Raum.',
    sourceRef: 'C-Grammatik §6.8',
    thumbScene: 'airport-hotel',
    searchTerms: '089 89 c1 partizipialsätze (aus dem urlaub zurückgekehrt, ...) short -ing / done opening phrases for crisp c1 writing छोटो र छरितो पार्टिसिपल वाक्य (बिदाबाट फर्केर, ...) trim long als/nachdem/weil/obwohl clauses into short comma phrases right at the start of a sentence. लामो nebensatz लाई छोट्याएर सुरुमै पार्टिसिपल भाग (aus dem urlaub zurückgekehrt, ...) बनाउनुहोस्। aus dem urlaub zurückgekehrt, rief sie sofort an. · laut lachend betrat er den raum. c-grammatik §6.8',
    colorKey: {
      aLabel: {
        en: 'Partizip II phrase = earlier / passive (Zurückgekehrt, ...)',
        ne: 'Partizip II क्लज = पहिले भएको / प्यासिभ',
      },
      bLabel: {
        en: 'Partizip I phrase = happening at same time (Lachend, ...)',
        ne: 'Partizip I क्लज = सँगसँगै भइरहेको',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Partizip II am Anfang: vorher passiert oder Passiv',
          en: 'Trim earlier-time or passive clauses into a Partizip II opener',
          ne: 'पहिले भएको काम वा प्यासिभलाई Partizip II बाट छोट्याउने',
        },
        explain: {
          en: 'Drop the linker (nachdem, weil, obwohl), the repeated subject, and the helper verb, place Partizip II right before the comma, and start the main clause immediately with its verb.',
          ne: 'nachdem, weil वा obwohl अनि दोहोरिने सब्जेक्ट र सहायक भर्ब हटाएर Partizip II लाई कमाभन्दा ठीक अघि राख्नुहोस्, अनि कमापछि मुख्य भर्ब तुरुन्तै ल्याउनुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Aus dem Urlaub ' },
              {
                text: 'zurückgekehrt',
                tone: 'a',
                arrow: { en: 'earlier action (P.II)', ne: 'पहिले सकिएको काम' },
                align: 'right',
              },
              { text: ', ' },
              {
                text: 'rief',
                arrow: { en: 'main verb right after!', ne: 'कमापछि सिधै भर्ब!' },
                pos: 'top',
                align: 'left',
              },
              { text: ' Lakshmi sofort ihre Familie an.' },
            ],
            gloss: {
              en: 'Having returned from vacation, Lakshmi called her family right away.',
              ne: 'बिदाबाट फर्केर लक्ष्मीले तुरुन्तै घरमा फोन गरिन्।',
            },
          },
          {
            parts: [
              { text: 'Von der langen Reise ' },
              {
                text: 'erschöpft',
                tone: 'a',
                arrow: { en: 'reason / passive state', ne: 'कारण / अवस्था' },
                align: 'right',
              },
              { text: ', legte sich Jonas gleich hin.' },
            ],
            gloss: {
              en: 'Exhausted from the long journey, Jonas lay down immediately.',
              ne: 'लामो यात्राबाट थाकेर जोनस तुरुन्तै पल्टियो।',
            },
          },
        ],
        scene: 'airport-hotel',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Long Nebensatz -> Crisp Partizip II opener (Slot 1!)',
            ne: 'लामो Nebensatz -> छोटो Partizip II सुरुवात (ठाउँ १!)',
          },
          headers: [
            { label: { en: 'Full Nebensatz', ne: 'पूरा Nebensatz' } },
            { label: { en: 'Partizip II phrase', ne: 'Partizip II क्लज' }, tone: 'a' },
            { label: { en: 'Main clause (Verb first!)', ne: 'मुख्य भाग (भर्ब पहिले!)' } },
          ],
          rows: [
            [{ text: 'Nachdem sie in Berlin angekommen war,' }, { text: 'In Berlin angekommen,', tone: 'a' }, { text: 'kaufte sie eine Fahrkarte.' }],
            [{ text: 'Weil er gut vorbereitet war,' }, { text: 'Gut vorbereitet,', tone: 'a' }, { text: 'bestand er die C1-Prüfung.' }],
            [{ text: 'Obwohl das Haus 1920 gebaut wurde,' }, { text: '1920 gebaut,', tone: 'a' }, { text: 'ist das Haus bestens isoliert.' }],
          ],
        },
        memo: {
          en: 'Nepali bridge: Nepali uses "-एर" openers all the time ("लामो यात्राबाट थाकेर उनी सुते"). German Partizip II openers pack the exact same punch — just remember the comma and put the main verb right behind it!',
          ne: 'नेपालीमा हामी सधैँ "-एर" जोडेर बोल्छौँ ("लामो यात्राबाट थाकेर ऊ तुरुन्तै सुत्यो")। जर्मनको Partizip II वाक्यले ठ्याक्कै त्यही छरितो स्वाद दिन्छ — खाली कमापछि मुख्य भर्ब तुरुन्तै राख्नुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Am Flughafen ' },
              { text: 'gelandet', tone: 'a' },
              { text: ', schickte Lena direkt eine Nachricht.' },
            ],
            gloss: {
              en: 'Having landed at the airport, Lena sent a message straight away.',
              ne: 'एयरपोर्टमा ल्यान्ड भएर लेनाले तुरुन्तै म्यासेज पठाइन्।',
            },
          },
          {
            parts: [
              { text: 'Vom lauten Wecker ' },
              { text: 'geweckt', tone: 'a' },
              { text: ', sprang Ben aus dem Bett.' },
            ],
            gloss: {
              en: 'Woken by the loud alarm clock, Ben jumped out of bed.',
              ne: 'अलार्मको चर्को आवाजले ब्युँझिएर बेन ओछ्यानबाट जुरुक्क उठ्यो।',
            },
          },
          {
            parts: [
              { text: 'Zu spät ' },
              { text: 'eingereicht', tone: 'a' },
              { text: ', kann der Antrag leider nicht geprüft werden.' },
            ],
            gloss: {
              en: 'Submitted too late, the application unfortunately cannot be reviewed.',
              ne: 'ढिलो बुझाइएको हुँदा यो निवेदन जाँच्न सकिँदैन।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie war deine Ankunft in Frankfurt gestern?' }],
            gloss: { en: 'How was your arrival in Frankfurt yesterday?', ne: 'हिजो फ्र्याङ्कफर्ट पुग्दा कस्तो भयो?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nach zehn Stunden Flug völlig ' },
              { text: 'übermüdet', tone: 'a' },
              { text: ', bin ich im Zug sofort eingeschlafen.' },
            ],
            gloss: { en: 'Completely exhausted after a ten-hour flight, I fell asleep right away on the train.', ne: 'दस घण्टाको उडानपछि पूरै थाकेर म ट्रेनमै तुरुन्तै निदाएँ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Partizip I: zwei Dinge passieren gleichzeitig',
          en: 'Use Partizip I (-d) when both actions happen at the same time',
          ne: 'दुई काम सँगसँगै भइरहेको देखाउन Partizip I (-d)',
        },
        explain: {
          en: 'Form Partizip I (Infinitiv + -d) with zero adjective ending to show an active action happening at the exact same moment as the main clause — put a comma after expanded phrases.',
          ne: 'मुख्य कामसँगै चलिरहेको सक्रिय काम देखाउन मूल भर्बमा -d थपेर Partizip I बनाउनुहोस् (एड्जेक्टिभ अन्त्य नलगाउनुहोस्) — लामो भागपछि कमा राख्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Laut ' },
              {
                text: 'lachend',
                tone: 'b',
                arrow: { en: 'at the same time (-d)', ne: 'सँगसँगै भइरहेको (-d)' },
                align: 'right',
              },
              { text: ' betrat Tobias den Seminarraum.' },
            ],
            gloss: {
              en: 'Laughing loudly, Tobias entered the seminar room.',
              ne: 'ठूलो स्वरले हाँस्दै टोबियास सेमिनार कोठामा पस्यो।',
            },
          },
          {
            parts: [
              { text: 'Auf den Nachtzug ' },
              {
                text: 'wartend',
                tone: 'b',
                arrow: { en: 'expanded -> comma', ne: 'लामो भाग -> कमा' },
                align: 'right',
              },
              { text: ', las Hannah noch zwei Kapitel.' },
            ],
            gloss: {
              en: 'Waiting for the night train, Hannah read two more chapters.',
              ne: 'नाइट ट्रेन कुर्दै हानाले अरू दुई च्याप्टर पढिन्।',
            },
          },
        ],
        scene: 'texting-email',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Simultaneous active clauses -> Partizip I (-d)',
            ne: 'सँगसँगै हुने काम -> Partizip I (-d)',
          },
          headers: [
            { label: { en: 'Full Nebensatz (während / indem)', ne: 'पूरा Nebensatz' } },
            { label: { en: 'Partizip I phrase', ne: 'Partizip I क्लज' }, tone: 'b' },
            { label: { en: 'Main clause', ne: 'मुख्य भाग' } },
          ],
          rows: [
            [{ text: 'Während er laut lachte,' }, { text: 'Laut lachend', tone: 'b' }, { text: 'betrat er den Raum.' }],
            [{ text: 'Während sie auf den Bus wartete,' }, { text: 'Auf den Bus wartend,', tone: 'b' }, { text: 'schrieb sie eine E-Mail.' }],
            [{ text: 'Indem sie tief durchatmete,' }, { text: 'Tief durchatmend,', tone: 'b' }, { text: 'begann sie den Vortrag.' }],
          ],
        },
        memo: {
          en: 'Never add an adjective ending in a Partizipialsatz! It always ends in plain -d (lachend, wartend, lächelnd). Say "Lächelnd öffnete sie die Tür", not "Lächelnde öffnete sie die Tür".',
          ne: 'Partizipialsatz मा एड्जेक्टिभ अन्त्य कहिल्यै थप्नुहुँदैन! सधैँ सादा -d मा टुङ्गिन्छ (lachend, wartend, lächelnd)। "Lächelnd öffnete sie die Tür" भन्नुहोस्, "Lächelnde öffnete sie die Tür" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Leise Musik ' },
              { text: 'hörend', tone: 'b' },
              { text: ', bereitete Mia das Abendessen vor.' },
            ],
            gloss: {
              en: 'Listening to soft music, Mia prepared dinner.',
              ne: 'हल्का म्युजिक सुन्दै मियाले बेलुकाको खाना तयार पारिन्।',
            },
          },
          {
            parts: [
              { text: 'Immer wieder auf die Uhr ' },
              { text: 'blickend', tone: 'b' },
              { text: ', wartete Lukas auf die Antwort.' },
            ],
            gloss: {
              en: 'Glancing at the clock again and again, Lukas waited for the reply.',
              ne: 'छिनछिनमा घडी हेर्दै लुकास जवाफ पर्खिरह्यो।',
            },
          },
          {
            parts: [
              { text: 'Freundlich ' },
              { text: 'winkend', tone: 'b' },
              { text: ' verabschiedete sich Frau Weber am Bahnhof.' },
            ],
            gloss: {
              en: 'Waving warmly, Ms. Weber said goodbye at the station.',
              ne: 'मिठो गरी हात हल्लाउँदै श्रीमती वेबर स्टेसनबाट बिदा भइन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'War Lakshmi vor ihrer Präsentation nervös?' }],
            gloss: { en: 'Was Lakshmi nervous before her presentation?', ne: 'लक्ष्मी आफ्नो प्रस्तुतिअघि नर्भस थिइन्?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nur kurz! Ruhig ' },
              { text: 'lächelnd', tone: 'b' },
              { text: ' begrüßte sie das Publikum und sprach völlig frei.' },
            ],
            gloss: { en: 'Only briefly! Smiling calmly, she greeted the audience and spoke completely freely.', ne: 'एकछिन मात्र! शान्त भएर मुस्कुराउँदै दर्शकलाई नमस्ते गरिन् र एकदम सहजै बोलिन्।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Die goldene Regel: Gleiches Subjekt in beiden Teilen!',
          en: 'The same-subject guardrail: never dangle a participle!',
          ne: 'सुनौलो नियम: दुवै भागको सब्जेक्ट एउटै हुनैपर्छ!',
        },
        explain: {
          en: 'You can ONLY build a Partizipialsatz when the hidden actor in the participle phrase is the EXACT same person or thing as the subject of the main clause — if the subjects differ, keep a full Nebensatz!',
          ne: 'पार्टिसिपल भाग र मुख्य वाक्यको सब्जेक्ट ठ्याक्कै एउटै मान्छे वा चिज हुँदा मात्र Partizipialsatz बनाउनुहोस् — सब्जेक्ट फरक छ भने पूरै Nebensatz नै राख्नुहोस्!',
        },
        heroes: [
          {
            parts: [
              { text: 'Am Bahnhof ' },
              {
                text: 'angekommen',
                tone: 'a',
                arrow: { en: 'who arrived? -> wir!', ne: 'को आइपुग्यो? -> wir!' },
                align: 'right',
              },
              { text: ', nahmen ' },
              {
                text: 'wir',
                tone: 'a',
                arrow: { en: 'same subject!', ne: 'एउटै सब्जेक्ट!' },
                pos: 'top',
                align: 'left',
              },
              { text: ' sofort die U-Bahn.' },
            ],
            gloss: {
              en: 'Having arrived at the station, we took the subway right away.',
              ne: 'स्टेसनमा आइपुगेर हामीले तुरुन्तै मेट्रो समात्यौँ।',
            },
          },
          {
            parts: [
              { text: 'Aufmerksam ' },
              {
                text: 'zuhörend',
                tone: 'b',
                arrow: { en: 'who listens? -> sie!', ne: 'कसले सुन्दै छ? -> sie!' },
                align: 'right',
              },
              { text: ', machte ' },
              {
                text: 'sie',
                tone: 'b',
                arrow: { en: 'same subject!', ne: 'एउटै सब्जेक्ट!' },
                pos: 'top',
                align: 'left',
              },
              { text: ' sich Notizen.' },
            ],
            gloss: {
              en: 'Listening attentively, she took notes.',
              ne: 'ध्यान दिएर सुन्दै उनले नोट लेखिन्।',
            },
          },
        ],
        scene: 'transit-train',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Quick subject check — spot the funny dangling error!',
            ne: 'सब्जेक्ट जाँच्नुहोस् — मिल्ने र नमिल्ने वाक्य छुट्याउनुहोस्',
          },
          headers: [
            { label: { en: 'Status', ne: 'अवस्था' } },
            { label: { en: 'German sentence', ne: 'जर्मन वाक्य' }, tone: 'a' },
            { label: { en: 'Why?', ne: 'किन?' } },
          ],
          rows: [
            [{ text: 'Right' }, { text: 'Am Bahnhof angekommen, suchten wir ein Taxi.', tone: 'a' }, { text: 'wir arrived + wir looked' }],
            [{ text: 'Wrong!' }, { text: 'Am Bahnhof angekommen, regnete es stark.' }, { text: 'Rain did NOT arrive!' }],
            [{ text: 'Fix' }, { text: 'Als wir am Bahnhof ankamen, regnete es stark.', tone: 'a' }, { text: 'Different subjects -> Nebensatz' }],
          ],
        },
        memo: {
          en: 'Always ask "Who did the participle?" right after the comma! Say "Als wir am Bahnhof ankamen, regnete es", not "Am Bahnhof angekommen, regnete es" — rain cannot step off a train!',
          ne: 'कमापछि तुरुन्तै आफैँलाई सोध्नुहोस्: "त्यो काम कसले गर्‍यो?" फरक सब्जेक्ट भए "Als wir am Bahnhof ankamen, regnete es" भन्नुहोस्, "Am Bahnhof angekommen, regnete es" नभन्नुहोस् — पानी ट्रेनबाट झर्दैन!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Im Café ' },
              { text: 'sitzend', tone: 'b' },
              { text: ', hörte ' },
              { text: 'Lakshmi', tone: 'b' },
              { text: ' plötzlich ihr Handy klingeln.' },
            ],
            gloss: {
              en: 'Sitting in the café, Lakshmi suddenly heard her phone ring.',
              ne: 'क्याफेमा बसिरहँदा लक्ष्मीले अचानक आफ्नो फोन बजेको सुनिन्।',
            },
          },
          {
            parts: [
              { text: 'Nach dem Kurs ' },
              { text: 'erschöpft', tone: 'a' },
              { text: ', ging ' },
              { text: 'Jonas', tone: 'a' },
              { text: ' direkt nach Hause.' },
            ],
            gloss: {
              en: 'Exhausted after class, Jonas went straight home.',
              ne: 'क्लासपछि थाकेर जोनस सिधै घर गयो।',
            },
          },
          {
            parts: [
              { text: 'Als ich das Fenster öffnete, wehte ' },
              { text: 'kalte Luft', tone: 'a' },
              { text: ' herein.' },
            ],
            gloss: {
              en: 'When I opened the window, cold air blew in (different subjects -> Nebensatz!).',
              ne: 'मैले झ्याल खोल्दा चिसो हावा भित्र आयो (सब्जेक्ट फरक भएकाले पूरा Nebensatz!)।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Kann ich schreiben: "In der Wohnung angekommen, klingelte das Telefon"?' }],
            gloss: { en: 'Can I write: "Having arrived in the apartment, the phone rang"?', ne: '"कोठामा आइपुगेर फोन बज्यो" लेख्न मिल्छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein, das Telefon ist ja nicht angekommen! Schreib lieber: "In der Wohnung ' },
              { text: 'angekommen', tone: 'a' },
              { text: ', hörte ' },
              { text: 'ich', tone: 'a' },
              { text: ' das Telefon klingeln."' },
            ],
            gloss: { en: 'No, the phone did not arrive! Write instead: "Having arrived in the apartment, I heard the phone ring."', ne: 'अहँ, फोन आइपुगेको होइन नि! बरू लेख: "कोठामा आइपुगेर मैले फोन बजेको सुनेँ।"' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use Partizip II openers for earlier or passive actions, placing the main verb right after the comma (Aus dem Urlaub zurückgekehrt, rief sie sofort an).',
        'Use plain Partizip I ending in -d with no adjective ending for simultaneous active actions (Auf den Zug wartend, las sie ein Buch).',
        'Keep the EXACT same subject in both halves — if the subjects differ, use a full Nebensatz instead (Am Bahnhof angekommen, nahmen wir ein Taxi).',
      ],
      ne: [
        'पहिले भएको काम वा प्यासिभका लागि Partizip II सुरुमा राखेर कमापछि सिधै मुख्य भर्ब ल्याउनुहोस् (Aus dem Urlaub zurückgekehrt, rief sie sofort an)।',
        'सँगसँगै भइरहेको सक्रिय काममा एड्जेक्टिभ अन्त्य नलगाई सादा Partizip I चलाउनुहोस् (Auf den Zug wartend, las sie ein Buch)।',
        'दुवै भागको सब्जेक्ट एउटै हुनैपर्छ — फरक भए पूरा Nebensatz नै राख्नुहोस् (Am Bahnhof angekommen, nahmen wir ein Taxi)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick Partizip I, Partizip II, or the right subject', ne: 'Partizip I, Partizip II वा सही सब्जेक्ट छान्नुहोस्' },
        instruction: { en: 'Choose the form that matches timing (earlier vs. simultaneous) and keeps the same subject.', ne: 'समय (पहिले कि सँगसँगै) र सब्जेक्ट मिल्ने सही रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Aus dem Urlaub',
          options: ['zurückgekehrt', 'zurückkehrend'],
          circled: 'zurückgekehrt',
          after: ', erzählte er von der Reise.',
        },
        slashItems: [
          { id: '089-s1', before: 'Auf den Bus', options: ['wartend', 'gewartet'], correct: 'wartend', after: ', hörte Lakshmi einen Podcast.' },
          { id: '089-s2', before: 'Von der langen Wanderung', options: ['erschöpft', 'erschöpfend'], correct: 'erschöpft', after: ', machten wir eine Pause.' },
          { id: '089-s3', before: 'Freundlich', options: ['lächelnd', 'lächelnde'], correct: 'lächelnd', after: 'begrüßte Herr Klein die Gäste.' },
          { id: '089-s4', before: 'Am Bahnhof angekommen,', options: ['suchten wir ein Taxi', 'begann der Regen'], correct: 'suchten wir ein Taxi', after: '.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Shorten earlier/passive clauses (Partizip II)', ne: 'पहिलेका वाक्यलाई Partizip II बाट छोट्याउनुहोस्' },
        instruction: { en: 'Turn each Nebensatz into a crisp Partizip II opening phrase (no comma needed at the end — it is already placed).', ne: 'प्रत्येक Nebensatz लाई छोटो Partizip II सुरुवातमा बदल्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'Nachdem sie aus dem Urlaub zurückgekehrt war',
          answer: 'Aus dem Urlaub zurückgekehrt',
          after: ', rief sie sofort an.',
        },
        transformItems: [
          {
            id: '089-t1',
            before: '',
            cue: 'Weil er gut vorbereitet war',
            accepted: ['Gut vorbereitet'],
            displayAnswer: 'Gut vorbereitet',
            after: ', ging Jonas ruhig in die Prüfung.',
          },
          {
            id: '089-t2',
            before: '',
            cue: 'Nachdem sie in München angekommen war',
            accepted: ['In München angekommen', 'In Muenchen angekommen'],
            displayAnswer: 'In München angekommen',
            after: ', kaufte Lena ein Ticket.',
          },
          {
            id: '089-t3',
            before: '',
            cue: 'Weil er vom Lärm geweckt wurde',
            accepted: ['Vom Lärm geweckt', 'Vom Laerm geweckt'],
            displayAnswer: 'Vom Lärm geweckt',
            after: ', schloss Ben das Fenster.',
          },
          {
            id: '089-t4',
            before: '',
            cue: 'Obwohl das Gebäude 1910 gebaut wurde',
            accepted: ['1910 gebaut', 'Im Jahr 1910 gebaut'],
            displayAnswer: '1910 gebaut',
            after: ', wirkt das Gebäude sehr modern.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Shorten simultaneous actions (Partizip I)', ne: 'सँगसँगैका कामलाई Partizip I बाट छोट्याउनुहोस्' },
        instruction: { en: 'Convert each während/indem clause into a clean Partizip I phrase.', ne: 'प्रत्येक während/indem वाक्यलाई Partizip I क्लजमा बदल्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'Während er laut lachte',
          answer: 'Laut lachend',
          after: ', betrat er den Raum.',
        },
        transformItems: [
          {
            id: '089-t5',
            before: '',
            cue: 'Während sie auf den Zug wartete',
            accepted: ['Auf den Zug wartend'],
            displayAnswer: 'Auf den Zug wartend',
            after: ', trank Hannah einen Tee.',
          },
          {
            id: '089-t6',
            before: '',
            cue: 'Während er leise Musik hörte',
            accepted: ['Leise Musik hörend', 'Leise Musik hoerend'],
            displayAnswer: 'Leise Musik hörend',
            after: ', kochte Tobias eine Suppe.',
          },
          {
            id: '089-t7',
            before: '',
            cue: 'Indem sie tief durchatmete',
            accepted: ['Tief durchatmend'],
            displayAnswer: 'Tief durchatmend',
            after: ', öffnete Mia den Brief.',
          },
          {
            id: '089-t8',
            before: '',
            cue: 'Während er freundlich winkte',
            accepted: ['Freundlich winkend'],
            displayAnswer: 'Freundlich winkend',
            after: ', stieg Lukas in den Zug ein.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '089-own',
      cue: {
        en: 'Write one crisp C1 sentence starting with a Partizip I (-d) or Partizip II phrase, followed by the main verb and the same subject.',
        ne: 'Partizip I (-d) वा Partizip II बाट सुरु गरेर, त्यसपछि मुख्य भर्ब र एउटै सब्जेक्ट राखेर एउटा C1 वाक्य लेख्नुहोस्।',
      },
      example: 'Aus dem Urlaub zurückgekehrt, rief ich sofort meine Freunde an.',
      placeholder: {
        en: 'e.g. Gut vorbereitet, ging ich ... / Auf den Bus wartend, las ich ...',
        ne: 'जस्तै: Gut vorbereitet, ging ich ... / Auf den Bus wartend, las ich ...',
      },
      checkRule: {
        groups: [
          ['(?:(?<![a-zäöüß])(?!(?:abend|gegend|jugend|tausend|irgend|tugend|dutzend|elend|abendbrot)(?![a-zäöüß]))[a-zäöüß]{3,}(?:end|elnd|ernd)(?![a-zäöüß])|^\\s*(?!(?:weil|als|wenn|obwohl|nachdem|bevor|w(?:ä|ae)hrend|indem|dass|da)(?![a-zäöüß]))[^,]{0,65}(?<![a-zäöüß])(?:[a-zäöüß]*ge[a-zäöüß]{2,}(?:t|en)|(?:vorbereitet|ersch(?:ö|oe)pft|begeistert|(?:ü|ue)berrascht|entt(?:ä|ae)uscht|(?:ü|ue)berm(?:ü|ue)det|entspannt|beendet|erm(?:ü|ue)det|verwirrt|erstaunt|erleichtert|besorgt|motiviert|inspiriert|verletzt|ver(?:ä|ae)rgert|durchn(?:ä|ae)sst|entlassen))\\s*,)'],
          ['\\b(?:ich|du|er|sie|es|wir|ihr|man|der|die|das)\\b'],
        ],
        minWords: 5,
        hint: {
          en: 'Start with a Partizip I (e.g. wartend, lachend) or Partizip II (e.g. zurückgekehrt, angekommen, erschöpft), then main verb + matching subject.',
          ne: 'सुरुमा Partizip I (wartend, lachend) वा Partizip II (zurückgekehrt, angekommen, erschöpft) राखेर त्यसपछि मुख्य भर्ब + मिल्दो सब्जेक्ट लेख्नुहोस्।',
        },
        success: {
          en: 'Sleek C1 style! Compact, vivid, and grammatically airtight.',
          ne: 'गज्जबको छरितो C1 शैली! छोटो, सफा र व्याकरणमा एकदम पक्का।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 090 — Nominalstil <-> Verbalstil (Nebensatz <-> Präposition + Nomen)
  // =========================================================================
  {
    id: '090',
    number: 90,
    sectionId: 9,
    stage: 4,
    cefr: 'C1',
    deTitle: 'Nominalstil <-> Verbalstil (Nebensatz <-> Präposition + Nomen)',
    enTitle: 'Formal noun style vs. everyday verb style',
    neTitle: 'औपचारिक नाउन शैली र सरल भर्ब शैली आपसमा बदल्ने',
    enSubtitle: 'Transform any because-, when-, although-, if-, or purpose-clause into a compact academic noun phrase and back.',
    neSubtitle: 'weil/obwohl/wenn/nachdem का लामा वाक्यलाई छोटो औपचारिक नाउन रूपमा र उल्टो बदल्न सिक्नुहोस्।',
    patternPreview: 'Obwohl die Preise steigen -> Trotz steigender Preise · Weil es regnet -> Wegen des Regens',
    sourceRef: 'C-Grammatik §2.2.2, §6.4',
    thumbScene: 'classroom-campus',
    searchTerms: '090 90 c1 nominalstil <-> verbalstil (nebensatz <-> präposition + nomen) formal noun style vs. everyday verb style औपचारिक नाउन शैली र सरल भर्ब शैली आपसमा बदल्ने transform any because-, when-, although-, if-, or purpose-clause into a compact academic noun phrase and back. weil/obwohl/wenn/nachdem का लामा वाक्यलाई छोटो औपचारिक नाउन रूपमा र उल्टो बदल्न सिक्नुहोस्। obwohl die preise steigen -> trotz steigender preise · weil es regnet -> wegen des regens c-grammatik §2.2.2, §6.4',
    colorKey: {
      aLabel: {
        en: 'Everyday verb style (weil, obwohl, nachdem, wenn)',
        ne: 'सरल भर्ब शैली (weil, obwohl, nachdem, wenn)',
      },
      bLabel: {
        en: 'Formal noun style (wegen, trotz, nach, bei, zur)',
        ne: 'औपचारिक नाउन शैली (wegen, trotz, nach, bei, zur)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Die 6 großen Brücken: Nebensatz <-> Präposition + Nomen',
          en: 'Master the 6 core bridges between verb clauses and noun phrases',
          ne: 'वाक्य र नाउन जोड्ने ६ वटा मुख्य पुलहरू',
        },
        explain: {
          en: 'Almost every German Nebensatz maps straight onto a formal preposition + noun phrase: weil <-> wegen/aufgrund, obwohl <-> trotz, wenn/falls <-> bei, nachdem <-> nach, bevor <-> vor, and damit/um...zu <-> zu/zwecks.',
          ne: 'लगभग हरेक जर्मन Nebensatz को औपचारिक नाउन जोडी हुन्छ: weil <-> wegen/aufgrund, obwohl <-> trotz, wenn/falls <-> bei, nachdem <-> nach, bevor <-> vor र damit/um...zu <-> zu/zwecks।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Obwohl die Preise steigen,',
                tone: 'a',
                arrow: { en: 'everyday verb style', ne: 'सरल भर्ब शैली' },
                align: 'right',
              },
              { text: ' wächst die Nachfrage weiter.' },
            ],
            gloss: {
              en: 'Although prices are rising, demand keeps growing.',
              ne: 'मूल्य बढिरहेको भए पनि माग अझै बढिरहेको छ।',
            },
          },
          {
            parts: [
              {
                text: 'Trotz steigender Preise',
                tone: 'b',
                arrow: { en: 'formal noun style', ne: 'औपचारिक नाउन शैली' },
                align: 'right',
              },
              { text: ' wächst die Nachfrage weiter.' },
            ],
            gloss: {
              en: 'Despite rising prices, demand keeps growing.',
              ne: 'बढ्दो मूल्यका बाबजुद माग अझै बढिरहेको छ।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'The 6 essential C1 Verbalstil <-> Nominalstil bridges',
            ne: 'C1 का ६ वटा मुख्य भर्ब शैली <-> नाउन शैली पुल',
          },
          headers: [
            { label: { en: 'Meaning', ne: 'अर्थ' } },
            { label: { en: 'Verbalstil (Nebensatz)', ne: 'सरल भर्ब शैली' }, tone: 'a' },
            { label: { en: 'Nominalstil (Präp. + Nomen)', ne: 'औपचारिक नाउन शैली' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'Reason' }, { text: 'weil / da es regnet', tone: 'a' }, { text: 'wegen / aufgrund des Regens (+Gen)', tone: 'b' }],
            [{ text: 'Contrast' }, { text: 'obwohl es kalt ist', tone: 'a' }, { text: 'trotz der Kälte (+Gen)', tone: 'b' }],
            [{ text: 'Condition' }, { text: 'wenn / falls es regnet', tone: 'a' }, { text: 'bei Regen (+Dat)', tone: 'b' }],
            [{ text: 'After' }, { text: 'nachdem der Zug ankam', tone: 'a' }, { text: 'nach der Ankunft des Zuges (+Dat)', tone: 'b' }],
            [{ text: 'Before' }, { text: 'bevor die Prüfung beginnt', tone: 'a' }, { text: 'vor Beginn der Prüfung (+Dat)', tone: 'b' }],
            [{ text: 'Purpose' }, { text: 'um die Luft zu verbessern', tone: 'a' }, { text: 'zur Verbesserung der Luft (+Dat)', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Core C1/TestDaF/Goethe exam engine! Nepali makes the exact same register shift between "पानी परेकोले" (verb style) and "वर्षाका कारण" (noun style). Lock in these 6 bridges and both directions feel automatic!',
          ne: 'C1 र Goethe परीक्षाको मुटु यही हो! नेपालीमा पनि हामी "पानी परेकोले" (भर्ब शैली) र "वर्षाका कारण" (नाउन शैली) बीच बदल्छौँ — यी ६ वटा जोडी पक्का गरेपछि दुवै दिशामा लेख्न एकदम सजिलो हुन्छ!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wegen des starken Regens', tone: 'b' },
              { text: ' findet das Konzert heute in der Halle statt.' },
            ],
            gloss: {
              en: 'Because of the heavy rain, the concert takes place indoors today.',
              ne: 'ठूलो पानी परेकाले आज कन्सर्ट हलभित्र हुँदै छ।',
            },
          },
          {
            parts: [
              { text: 'Bei Fragen', tone: 'b' },
              { text: ' können Sie mir jederzeit schreiben.' },
            ],
            gloss: {
              en: 'If you have questions, you can write to me anytime.',
              ne: 'कुनै प्रश्न भए मलाई जुनसुकै बेला लेख्न सक्नुहुन्छ।',
            },
          },
          {
            parts: [
              { text: 'Zur Verbesserung des Services', tone: 'b' },
              { text: ' führt die Bahn eine Umfrage durch.' },
            ],
            gloss: {
              en: 'To improve the service, the railway is running a survey.',
              ne: 'सेवा सुधारका लागि रेल्वेले सर्वेक्षण गर्दै छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wie formuliere ich "Weil der Strom ausfiel, stoppte die Produktion" formeller?' },
            ],
            gloss: { en: 'How do I phrase "Because the power failed, production stopped" more formally?', ne: '"बत्ती गएकोले उत्पादन रोकियो" लाई अझ औपचारिक कसरी लेख्ने?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ganz kompakt: "' },
              { text: 'Wegen des Stromausfalls', tone: 'b' },
              { text: ' stoppte die Produktion."' },
            ],
            gloss: { en: 'Super compact: "Due to the power outage, production stopped."', ne: 'एकदम छोटो: "बत्ती गएका कारण उत्पादन रोकियो।"' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Verben & Adjektive zu Nomen machen (-ung, das + Infinitiv, -heit)',
          en: 'Pack verbs & adjectives into nouns — and place the partner in Genitiv',
          ne: 'भर्ब र एड्जेक्टिभबाट नाउन बनाउने र अर्को भागलाई Genitiv मा राख्ने',
        },
        explain: {
          en: 'Turn verbs into -ung nouns (verbessern -> die Verbesserung), capitalized Infinitiv nouns (warten -> das Warten), or stem nouns (ankommen -> die Ankunft), and adjectives into -heit/-keit — then link the original subject or object in Genitiv.',
          ne: 'भर्बलाई -ung (die Verbesserung), क्यापिटल Infinitiv (das Warten) वा मूल नाउन (die Ankunft) बनाउनुहोस्, र एड्जेक्टिभलाई -heit/-keit — अनि अघिल्लो सब्जेक्ट वा अब्जेक्टलाई Genitiv मा जोड्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Bevor wir das System ' },
              {
                text: 'prüfen',
                tone: 'a',
                arrow: { en: 'verb + object', ne: 'भर्ब + अब्जेक्ट' },
                align: 'right',
              },
              { text: ', sichern wir alle Daten.' },
            ],
            gloss: {
              en: 'Before we check the system, we back up all data.',
              ne: 'सिस्टम जाँच्नुअघि हामी सबै डेटा सुरक्षित राख्छौँ।',
            },
          },
          {
            parts: [
              { text: 'Vor ' },
              {
                text: 'der Prüfung des Systems',
                tone: 'b',
                arrow: { en: '-ung noun + Genitiv', ne: '-ung नाउन + Genitiv' },
                align: 'right',
              },
              { text: ' sichern wir alle Daten.' },
            ],
            gloss: {
              en: 'Before checking the system, we back up all data.',
              ne: 'सिस्टमको जाँचअघि हामी सबै डेटा सुरक्षित राख्छौँ।',
            },
          },
        ],
        scene: 'bank-post-desk',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Three quick ways to turn verbs & adjectives into formal nouns',
            ne: 'भर्ब र एड्जेक्टिभबाट औपचारिक नाउन बनाउने ३ सजिला बाटा',
          },
          headers: [
            { label: { en: 'Word', ne: 'शब्द' }, tone: 'a' },
            { label: { en: 'Noun form', ne: 'नाउन रूप' }, tone: 'b' },
            { label: { en: 'Full Nominalstil phrase', ne: 'पूरा नाउन शैली' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'verbessern / prüfen', tone: 'a' }, { text: 'die Verbesserung / Prüfung (-ung)', tone: 'b' }, { text: 'zur Prüfung der Unterlagen', tone: 'b' }],
            [{ text: 'warten / lesen', tone: 'a' }, { text: 'das Warten / Lesen (Infinitiv)', tone: 'b' }, { text: 'trotz langen Wartens', tone: 'b' }],
            [{ text: 'ankommen / beginnen', tone: 'a' }, { text: 'die Ankunft / der Beginn', tone: 'b' }, { text: 'nach der Ankunft des Zuges', tone: 'b' }],
            [{ text: 'sicher / pünktlich', tone: 'a' }, { text: 'die Sicherheit / Pünktlichkeit', tone: 'b' }, { text: 'wegen der höheren Sicherheit', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Notice there is NO comma after a Nominalstil phrase at the start of a sentence (it is just Slot 1, not a separate clause!). Say "Wegen des Regens bleiben wir hier", not "Wegen des Regens, bleiben wir hier".',
          ne: 'सुरुमा आएको Nominalstil भागपछि कमा राख्नुहुँदैन (त्यो ठाउँ १ मात्र हो, छुट्टै वाक्य होइन!)। "Wegen des Regens bleiben wir hier" भन्नुहोस्, "Wegen des Regens, bleiben wir hier" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Nach dem Abschluss des Studiums', tone: 'b' },
              { text: ' zog Lakshmi nach München.' },
            ],
            gloss: {
              en: 'After completing her studies, Lakshmi moved to Munich.',
              ne: 'पढाइ पूरा गरेपछि लक्ष्मी म्युनिख सरिन्।',
            },
          },
          {
            parts: [
              { text: 'Trotz der großen Müdigkeit', tone: 'b' },
              { text: ' schrieb Jonas seinen Aufsatz fertig.' },
            ],
            gloss: {
              en: 'Despite strong fatigue, Jonas finished writing his essay.',
              ne: 'धेरै थकाइका बाबजुद जोनसले आफ्नो निबन्ध लेखेर सक्यो।',
            },
          },
          {
            parts: [
              { text: 'Durch die Entwicklung neuer Akkus', tone: 'b' },
              { text: ' fahren E-Autos heute viel weiter.' },
            ],
            gloss: {
              en: 'Through the development of new batteries, EVs drive much farther today.',
              ne: 'नयाँ ब्याट्रीको विकासले गर्दा आजकल इलेक्ट्रिक गाडी धेरै टाढासम्म चल्छन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Brauche ich nach "Vor Beginn der Klausur" ein Komma?' }],
            gloss: { en: 'Do I need a comma after "Before the start of the exam"?', ne: '"Vor Beginn der Klausur" पछि कमा चाहिन्छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein! Da ist kein Verb drin, also brauchst du kein Komma. Erst wenn du ' },
              { text: '"Bevor die Klausur beginnt"', tone: 'a' },
              { text: ' schreibst, kommt ein Komma.' },
            ],
            gloss: { en: 'No! There is no verb inside, so you do not need a comma. Only when you write "Before the exam starts" do you add a comma.', ne: 'अहँ! भित्र भर्ब छैन, त्यसैले कमा चाहिँदैन। "Bevor die Klausur beginnt" लेखे मात्र कमा आउँछ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Wann welcher Stil? Alltag vs. Uni & Vertrag',
          en: 'Choose the right register: warm Verbalstil vs. crisp Nominalstil',
          ne: 'कुन शैली कहाँ सुहाउँछ? बोलचाल बनाम अफिस र युनिभर्सिटी',
        },
        explain: {
          en: 'Use Nominalstil for headlines, contracts, official notices, and dense academic passages, and unpack it back into Verbalstil whenever you want emails, talks, or explanations to feel warm and effortless.',
          ne: 'हेडलाइन, सम्झौता, सूचना र युनिभर्सिटी लेखमा Nominalstil छरितो र दमदार सुनिन्छ; तर इमेल, भाषण र साथीभाइसँगको कुरामा Verbalstil सरल र आत्मीय हुन्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Bei Verspätung des Zuges',
                tone: 'b',
                arrow: { en: 'official notice', ne: 'औपचारिक सूचना' },
                align: 'right',
              },
              { text: ' bleibt Ihre Fahrkarte gültig.' },
            ],
            gloss: {
              en: 'In case of train delay, your ticket remains valid.',
              ne: 'रेल ढिला भएको अवस्थामा तपाईंको टिकट मान्य रहनेछ।',
            },
          },
          {
            parts: [
              {
                text: 'Wenn der Zug Verspätung hat,',
                tone: 'a',
                arrow: { en: 'warm spoken style', ne: 'सरल बोलचाल शैली' },
                align: 'right',
              },
              { text: ' bleibt Ihr Ticket gültig.' },
            ],
            gloss: {
              en: 'If the train is delayed, your ticket stays valid.',
              ne: 'यदि रेल ढिलो भयो भने तपाईंको टिकट चलिरहन्छ।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Match the style to the real-life situation',
            ne: 'अवस्थाअनुसार सही शैली छान्नुहोस्',
          },
          headers: [
            { label: { en: 'Situation', ne: 'अवस्था' } },
            { label: { en: 'Best fit', ne: 'उत्तम शैली' } },
            { label: { en: 'Natural German example', ne: 'स्वाभाविक उदाहरण' } },
          ],
          rows: [
            [{ text: 'Contract / Sign' }, { text: 'Nominalstil' }, { text: 'Bei Verlust der Karte melden Sie sich sofort.', tone: 'b' }],
            [{ text: 'Friendly chat / Mail' }, { text: 'Verbalstil' }, { text: 'Wenn du die Karte verlierst, melde dich kurz.', tone: 'a' }],
            [{ text: 'C1 Essay (Balanced)' }, { text: 'Mix both!' }, { text: 'Aufgrund der Kosten wurde geprüft, ob man sparen kann.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'Pro C1 writing tip: never pile up four Genitiv nouns in one breath — German editors joke about "Nominitis"! Mix crisp Nominalstil openers with lively verbs so your writing stays razor-sharp and readable.',
          ne: 'C1 लेखनको सुनौलो टिप: एउटै वाक्यमा चारवटा Genitiv नाउन नखाँद्नुहोस्! छरितो नाउन सुरुवात र जीवन्त भर्बको सन्तुलन मिलाए तपाईंको लेख सफा र पढ्न रमाइलो हुन्छ।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Nach telefonischer Rücksprache', tone: 'b' },
              { text: ' schicke ich Ihnen heute die Unterlagen.' },
            ],
            gloss: {
              en: 'Following our phone consultation, I am sending you the documents today.',
              ne: 'फोनमा भएको सल्लाहपछि म आज तपाईंलाई कागजात पठाउँदै छु।',
            },
          },
          {
            parts: [
              { text: 'Nachdem wir kurz telefoniert haben,', tone: 'a' },
              { text: ' schicke ich dir gleich die Dateien.' },
            ],
            gloss: {
              en: 'Now that we\'ve had a quick call, I\'ll send you the files right away.',
              ne: 'हाम्रो फोनमा छोटो कुरा भइसक्यो, अब म तुरुन्तै फाइल पठाउँछु।',
            },
          },
          {
            parts: [
              { text: 'Während der Bauarbeiten', tone: 'b' },
              { text: ' fährt ein Ersatzbus zum Hauptbahnhof.' },
            ],
            gloss: {
              en: 'During the construction work, a replacement bus runs to the main station.',
              ne: 'निर्माण कार्य चलिरहँदा मुख्य स्टेसनसम्म वैकल्पिक बस चल्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Verstehst du diesen Behördensatz: "Bei Nichterscheinen entfällt der Anspruch"?' }],
            gloss: { en: 'Do you understand this official sentence: "Upon non-appearance, the entitlement lapses"?', ne: 'यो सरकारी वाक्य बुझ्यौ: "Bei Nichterscheinen entfällt der Anspruch"?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Klar! Im Alltag heißt das einfach: "' },
              { text: 'Wenn man nicht kommt,', tone: 'a' },
              { text: ' hat man keinen Anspruch mehr."' },
            ],
            gloss: { en: 'Sure! In everyday German that just means: "If you don\'t show up, you no longer have a claim to it."', ne: 'सजिलै! दैनिक भाषामा यसको अर्थ हो: "यदि कोही आएन भने उसको अधिकार रहँदैन।"' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Swap the 6 big C1 pairs smoothly: weil <-> wegen, obwohl <-> trotz, wenn <-> bei, nachdem <-> nach, bevor <-> vor, damit <-> zu (Obwohl es regnet <-> Trotz des Regens).',
        'Turn verbs into -ung, capitalized Infinitiv, or stem nouns and link the subject/object in Genitiv — with NO comma after a Nominalstil opener (Vor der Prüfung des Systems sichern wir Daten).',
        'Use Nominalstil for formal notices and essays, and unpack it to Verbalstil for warm, natural speech (Bei Fragen <-> Wenn Sie Fragen haben).',
      ],
      ne: [
        '६ वटा मुख्य जोडी पक्का गर्नुहोस्: weil <-> wegen, obwohl <-> trotz, wenn <-> bei, nachdem <-> nach, bevor <-> vor, damit <-> zu (Obwohl es regnet <-> Trotz des Regens)।',
        'भर्बलाई -ung, क्यापिटल Infinitiv वा मूल नाउन बनाई अर्को भाग Genitiv मा राख्नुहोस् — सुरुको नाउन ब्लकपछि कमा पर्दैन (Vor der Prüfung des Systems sichern wir Daten)।',
        'सूचना र निबन्धमा Nominalstil, तर सहज बोलचाल र इमेलमा Verbalstil चलाउनुहोस् (Bei Fragen <-> Wenn Sie Fragen haben)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Pick the matching Nominalstil preposition', ne: 'मिल्ने Nominalstil प्रिपोजिसन छान्नुहोस्' },
        instruction: { en: 'Choose the preposition that replaces the everyday clause in brackets.', ne: 'कोष्ठकको अर्थ मिल्ने औपचारिक प्रिपोजिसन छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Trotz', 'Wegen'],
          circled: 'Trotz',
          after: 'des Regens (= Obwohl es regnet) gingen wir spazieren.',
        },
        slashItems: [
          { id: '090-s1', before: '', options: ['Wegen', 'Trotz'], correct: 'Wegen', after: 'der Baustelle (= Weil dort gebaut wird) gibt es Stau.' },
          { id: '090-s2', before: '', options: ['Bei', 'Nach'], correct: 'Bei', after: 'Schnee (= Wenn es schneit) fahren die Busse langsamer.' },
          { id: '090-s3', before: '', options: ['Nach', 'Vor'], correct: 'Nach', after: 'der Landung (= Nachdem das Flugzeug gelandet war) rief sie an.' },
          { id: '090-s4', before: '', options: ['Zur', 'Trotz'], correct: 'Zur', after: 'Verbesserung der Luft (= Um die Luft zu verbessern) pflanzt man Bäume.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Verbalstil -> Nominalstil', ne: 'भर्ब शैलीबाट औपचारिक नाउन शैली बनाउनुहोस्' },
        instruction: { en: 'Compress each Nebensatz into a formal preposition + noun phrase (no comma!).', ne: 'प्रत्येक Nebensatz लाई औपचारिक प्रिपोजिसन + नाउनमा बदल्नुहोस् (कमा नराख्नुहोस्!)।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'Weil es stark regnet -> Wegen ...',
          answer: 'Wegen des starken Regens',
          after: 'bleiben wir drinnen.',
        },
        transformItems: [
          {
            id: '090-t1',
            before: '',
            cue: 'Obwohl es kalt ist -> Trotz ... (die Kälte)',
            accepted: ['Trotz der Kälte', 'Trotz der Kaelte', 'Trotz der großen Kälte', 'Trotz der grossen Kälte', 'Trotz der grossen Kaelte', 'Trotz großer Kälte', 'Trotz grosser Kälte', 'Trotz grosser Kaelte', 'Trotz der starken Kälte', 'Trotz der starken Kaelte', 'Trotz starker Kälte', 'Trotz starker Kaelte'],
            displayAnswer: 'Trotz der Kälte',
            after: 'fahren viele mit dem Fahrrad.',
          },
          {
            id: '090-t2',
            before: '',
            cue: 'Nachdem der Zug angekommen war -> Nach ... (die Ankunft)',
            accepted: ['Nach der Ankunft des Zuges', 'Nach der Ankunft des Zugs'],
            displayAnswer: 'Nach der Ankunft des Zuges',
            after: 'gingen wir ins Café.',
          },
          {
            id: '090-t3',
            before: '',
            cue: 'Bevor die Prüfung beginnt -> Vor ... (der Beginn)',
            accepted: ['Vor Beginn der Prüfung', 'Vor dem Beginn der Prüfung', 'Vor Beginn der Pruefung', 'Vor dem Beginn der Pruefung'],
            displayAnswer: 'Vor Beginn der Prüfung',
            after: 'sind alle sehr still.',
          },
          {
            id: '090-t4',
            before: '',
            cue: 'Obwohl die Preise steigen -> Trotz ... (steigend / Plural)',
            accepted: ['Trotz steigender Preise', 'Trotz der steigenden Preise'],
            displayAnswer: 'Trotz steigender Preise',
            after: 'bleibt das Café gut besucht.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Nominalstil -> Verbalstil (unpack it!)', ne: 'औपचारिक नाउन शैलीलाई सरल भर्ब शैली बनाउनुहोस्' },
        instruction: { en: 'Turn each dense official noun phrase back into a clear everyday Nebensatz.', ne: 'प्रत्येक औपचारिक नाउन भागलाई सरल Nebensatz मा खोल्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'Bei Verspätung des Zuges -> Wenn ...',
          answer: 'Wenn der Zug Verspätung hat',
          after: ', gilt das Ticket weiter.',
        },
        transformItems: [
          {
            id: '090-t5',
            before: '',
            cue: 'Wegen des starken Regens -> Weil ... (es)',
            accepted: ['Weil es stark regnet'],
            displayAnswer: 'Weil es stark regnet',
            after: ', fällt das Picknick aus.',
          },
          {
            id: '090-t6',
            before: '',
            cue: 'Trotz der hohen Preise -> Obwohl ... (die Preise)',
            accepted: ['Obwohl die Preise hoch sind'],
            displayAnswer: 'Obwohl die Preise hoch sind',
            after: ', kaufen viele Bio-Obst.',
          },
          {
            id: '090-t7',
            before: '',
            cue: 'Bei Ausfall des Zuges -> Wenn ... (ausfallen)',
            accepted: ['Wenn der Zug ausfällt', 'Wenn der Zug ausfaellt'],
            displayAnswer: 'Wenn der Zug ausfällt',
            after: ', dürfen Sie den ICE nehmen.',
          },
          {
            id: '090-t8',
            before: '',
            cue: 'Nach dem Ende des Films -> Nachdem ... (enden / Plusquamperfekt)',
            accepted: ['Nachdem der Film geendet hatte', 'Nachdem der Film zu Ende war', 'Nachdem der Film zu Ende gegangen war', 'Nachdem der Film endete'],
            displayAnswer: 'Nachdem der Film geendet hatte',
            after: ', gingen wir noch essen.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '090-own',
      cue: {
        en: 'Write one crisp Nominalstil sentence opening with Wegen, Trotz, Bei, Nach, Vor, or Zur + noun phrase.',
        ne: 'Wegen, Trotz, Bei, Nach, Vor वा Zur + नाउन बाट सुरु हुने एउटा Nominalstil वाक्य लेख्नुहोस्।',
      },
      example: 'Trotz des starken Regens fuhren wir mit dem Fahrrad zur Uni.',
      placeholder: {
        en: 'e.g. Wegen des Staus ... / Trotz der Kälte ... / Nach der Prüfung ...',
        ne: 'जस्तै: Wegen des Staus ... / Trotz der Kälte ... / Nach der Prüfung ...',
      },
      checkRule: {
        groups: [
          ['(?:\\b(?:wegen|trotz|aufgrund|infolge|angesichts|anhand|zwecks|w(?:ä|ae)hrend)\\b|\\b(?:bei|nach|vor)\\s+(?:der|dem|den|einem|einer|[a-zäöüß]{2,}(?:em|er)|fragen|regen|schnee|beginn|ankunft|verlust|abschluss|ende|versp(?:ä|ae)tung|ausfall|nichterscheinen|[a-zäöüß]{3,}(?:ung|heit|keit|schaft|tion))\\b|\\b(?:zur|zum)\\s+[a-zäöüß]{3,}(?:ung|heit|keit|schaft|tion|en)\\b)'],
          ['(?:\\b(?:des|der|dem|den|eines|einer|steigender|hoher|hohen|hohem|starker|starken|starkem|gro(?:ß|ss)er|gro(?:ß|ss)en|gro(?:ß|ss)em|gutem|schlechtem|sch(?:ö|oe)nem|kaltem|warmem|fragen|regens?|schnees?|beginns?|ankunft|verlusts?|staus?|wetters?|bauarbeiten|verkehrs?|k(?:ä|ae)lte|arbeit|studiums?|essen|ende)\\b|[a-zäöüß]{3,}(?:ung|heit|keit|schaft|tion|ment|t(?:ä|ae)t)\\b)'],
        ],
        minWords: 5,
        hint: {
          en: 'Start with a Nominalstil preposition (Wegen, Trotz, Bei, Nach, Vor, Zur) + noun phrase, then verb in Slot 2.',
          ne: 'Wegen, Trotz, Bei, Nach, Vor वा Zur + नाउन राखेर तुरुन्तै ठाउँ २ मा भर्ब लेख्नुहोस्।',
        },
        success: {
          en: 'Authoritative C1 Nominalstil! Notice how tight and clean that reads.',
          ne: 'एकदम दमदार C1 Nominalstil! कति छोटो र औपचारिक सुनियो।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 091 — Akademische Präpositionen, Genitiv-Verben & Funktionsverbgefüge
  // =========================================================================
  {
    id: '091',
    number: 91,
    sectionId: 9,
    stage: 4,
    cefr: 'C1',
    deTitle: 'Akademische Präpositionen, Genitiv-Verben & Funktionsverbgefüge',
    enTitle: 'Formal C1 prepositions, Genitiv verbs & official noun-verb pairs',
    neTitle: 'उच्च औपचारिक प्रिपोजिसन, Genitiv भर्ब र नाउन-भर्ब जोडी (C1)',
    enSubtitle: 'Upgrade C1 essays and official letters with aufgrund, anhand, angesichts, rare Genitiv verbs (bedürfen), and official verb pairs.',
    neSubtitle: 'aufgrund, anhand, angesichts, Genitiv लिने औपचारिक भर्ब (bedürfen) र in Betracht ziehen जस्ता C1 जोडी चलाउनुहोस्।',
    patternPreview: 'aufgrund der Daten · dem Bericht zufolge · einer Klärung bedürfen · in Betracht ziehen · in Kraft treten',
    sourceRef: 'C-Grammatik §4.1, §1.4.1, §1.7',
    thumbScene: 'meeting-board',
    searchTerms: '091 91 c1 akademische präpositionen, genitiv-verben & funktionsverbgefüge formal c1 prepositions, genitiv verbs & official noun-verb pairs उच्च औपचारिक प्रिपोजिसन, genitiv भर्ब र नाउन-भर्ब जोडी (c1) upgrade c1 essays and official letters with aufgrund, anhand, angesichts, rare genitiv verbs (bedürfen), and official verb pairs. aufgrund, anhand, angesichts, genitiv लिने औपचारिक भर्ब (bedürfen) र in betracht ziehen जस्ता c1 जोडी चलाउनुहोस्। aufgrund der daten · dem bericht zufolge · einer klärung bedürfen · in betracht ziehen · in kraft treten c-grammatik §4.1, §1.4.1, §1.7',
    colorKey: {
      aLabel: {
        en: 'C1 prepositions & Genitiv verbs (aufgrund, zufolge, bedürfen)',
        ne: 'C1 प्रिपोजिसन र Genitiv भर्ब (aufgrund, bedürfen)',
      },
      bLabel: {
        en: 'Official noun-verb pairs (in Betracht ziehen, in Kraft treten)',
        ne: 'औपचारिक नाउन-भर्ब जोडी (in Betracht ziehen)',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'C1-Präpositionen: aufgrund, anhand, angesichts & zufolge',
          en: 'Academic Genitiv prepositions plus post-placed Dativ zufolge',
          ne: 'औपचारिक Genitiv प्रिपोजिसन र नाउनपछि बस्ने zufolge',
        },
        explain: {
          en: 'Elevate C1 essays with Genitiv prepositions placed in front (aufgrund, infolge, anhand, mittels, angesichts, zwecks) — and place zufolge AFTER a Dativ noun (dem Bericht zufolge).',
          ne: 'C1 लेखलाई स्तरीय बनाउन अगाडि बस्ने Genitiv प्रिपोजिसन (aufgrund, infolge, anhand, mittels, angesichts, zwecks) चलाउनुहोस् — र zufolge लाई सधैँ Dativ नाउनभन्दा पछाडि राख्नुहोस् (dem Bericht zufolge)।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Aufgrund der neuen Daten',
                tone: 'a',
                arrow: { en: 'aufgrund + Genitiv', ne: 'aufgrund सँग Genitiv' },
                align: 'right',
              },
              { text: ' änderte das Team den Plan.' },
            ],
            gloss: {
              en: 'Based on / Due to the new data, the team changed the plan.',
              ne: 'नयाँ डेटाका कारण टिमले योजना बदल्यो।',
            },
          },
          {
            parts: [
              {
                text: 'Dem Bericht zufolge',
                tone: 'a',
                arrow: { en: 'Dativ + zufolge AFTER', ne: 'Dativ + पछि zufolge' },
                align: 'right',
              },
              { text: ' sinken die Energiekosten weiter.' },
            ],
            gloss: {
              en: 'According to the report, energy costs continue to fall.',
              ne: 'रिपोर्टअनुसार ऊर्जाको लागत अझै घटिरहेको छ।',
            },
          },
        ],
        scene: 'meeting-board',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Top C1 academic prepositions and their exact case',
            ne: 'मुख्य C1 औपचारिक प्रिपोजिसन र तिनको केस',
          },
          headers: [
            { label: { en: 'Preposition', ne: 'प्रिपोजिसन' }, tone: 'a' },
            { label: { en: 'Case & spot', ne: 'केस र ठाउँ' } },
            { label: { en: 'Meaning & example', ne: 'अर्थ र उदाहरण' } },
          ],
          rows: [
            [{ text: 'aufgrund / infolge', tone: 'a' }, { text: '+ Genitiv (front)' }, { text: 'due to / as a result of: infolge des Sturms' }],
            [{ text: 'anhand / mittels', tone: 'a' }, { text: '+ Genitiv (front)' }, { text: 'based on / by means of: anhand eines Beispiels' }],
            [{ text: 'angesichts', tone: 'a' }, { text: '+ Genitiv (front)' }, { text: 'in view of: angesichts der hohen Kosten' }],
            [{ text: 'zwecks', tone: 'a' }, { text: '+ Genitiv (front)' }, { text: 'for the purpose of: zwecks besserer Planung' }],
            [{ text: 'zufolge', tone: 'a' }, { text: '+ Dativ (AFTER!)' }, { text: 'according to: einer Studie zufolge' }],
            [{ text: 'gemäß', tone: 'a' }, { text: '+ Dativ (front/after)' }, { text: 'in accordance with: gemäß dem Vertrag' }],
          ],
        },
        memo: {
          en: 'Classic C1 exam trap: placed AFTER the noun, zufolge ALWAYS takes Dativ! Say "dem Bericht zufolge" and "den Experten zufolge", not "des Berichts zufolge".',
          ne: 'C1 परीक्षाको खास ट्र्याप: नाउनपछाडि बस्ने zufolge ले जहिले पनि Dativ लिन्छ! "dem Bericht zufolge" र "den Experten zufolge" भन्नुहोस्, "des Berichts zufolge" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Anhand dieser Grafik', tone: 'a' },
              { text: ' erkennt man den Trend sofort.' },
            ],
            gloss: {
              en: 'Based on this chart, you can spot the trend right away.',
              ne: 'यो ग्राफको आधारमा ट्रेन्ड तुरुन्तै चिनिन्छ।',
            },
          },
          {
            parts: [
              { text: 'Angesichts der steigenden Mieten', tone: 'a' },
              { text: ' ziehen viele ins Umland.' },
            ],
            gloss: {
              en: 'In view of rising rents, many people are moving to the suburbs.',
              ne: 'बढ्दो भाडालाई मध्यनजर गर्दै धेरै जना सहरबाहिर सरिरहेका छन्।',
            },
          },
          {
            parts: [
              { text: 'Einer aktuellen Umfrage zufolge', tone: 'a' },
              { text: ' arbeiten 40 Prozent gern hybrid.' },
            ],
            gloss: {
              en: 'According to a recent survey, 40% like working hybrid.',
              ne: 'हालैको सर्वेक्षणअनुसार ४०% मान्छे हाइब्रिड काम गर्न रुचाउँछन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie leite ich meine Grafikbeschreibung in der C1-Prüfung elegant ein?' }],
            gloss: { en: 'How do I introduce my chart description elegantly in the C1 exam?', ne: 'C1 परीक्षामा ग्राफको व्याख्या सुरु गर्न कुन वाक्य राम्रो होला?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Starte zum Beispiel mit: "' },
              { text: 'Anhand der vorliegenden Statistik', tone: 'a' },
              { text: ' lässt sich deutlich erkennen, dass der Verbrauch sinkt."' },
            ],
            gloss: { en: 'Start with: "Based on the statistics at hand, it can clearly be seen that consumption is falling."', ne: 'यसरी सुरु गर: "उपलब्ध तथ्याङ्कका आधारमा खपत घटिरहेको प्रस्ट देखिन्छ।"' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Gehobene Genitiv-Verben (bedürfen, gedenken, beschuldigen)',
          en: 'Recognize and use formal C1 verbs that take a Genitiv object',
          ne: 'सीधा Genitiv अब्जेक्ट लिने औपचारिक C1 भर्बहरू',
        },
        explain: {
          en: 'A small elite group of formal German verbs — common in news, law, and university essays — takes a Genitiv object directly (bedürfen, gedenken, sich erfreuen, sich schämen, jemanden einer Sache beschuldigen/verdächtigen).',
          ne: 'समाचार, कानुन र उच्च लेखनमा चल्ने केही खास जर्मन भर्बले सिधै Genitiv अब्जेक्ट लिन्छन् (bedürfen, gedenken, sich erfreuen, sich schämen, beschuldigen, verdächtigen)।',
        },
        heroes: [
          {
            parts: [
              { text: 'Diese komplexe Frage ' },
              {
                text: 'bedarf einer genauen Klärung',
                tone: 'a',
                arrow: { en: 'bedürfen + Genitiv', ne: 'bedürfen सँग Genitiv' },
                align: 'right',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'This complex question requires careful clarification.',
              ne: 'यो जटिल प्रश्नमा स्पष्ट व्याख्या आवश्यक छ।',
            },
          },
          {
            parts: [
              { text: 'Die Polizei ' },
              {
                text: 'verdächtigte',
                tone: 'a',
                arrow: { en: 'Akk person + Gen crime', ne: 'Akk व्यक्ति + Gen आरोप' },
                align: 'right',
              },
              { text: ' den Mann ' },
              {
                text: 'des Diebstahls',
                tone: 'a',
                arrow: { en: 'Genitiv object', ne: 'Genitiv अब्जेक्ट' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The police suspected the man of theft.',
              ne: 'प्रहरीले त्यो व्यक्तिमाथि चोरीको शङ्का गर्‍यो।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Key formal Genitiv verbs you meet in C1/C2 reading & writing',
            ne: 'C1/C2 पढाइ र लेखाइमा बारम्बार भेटिने Genitiv भर्ब',
          },
          headers: [
            { label: { en: 'Verb', ne: 'भर्ब' }, tone: 'a' },
            { label: { en: 'Plain meaning', ne: 'सरल अर्थ' } },
            { label: { en: 'C1 example', ne: 'C1 उदाहरण' } },
          ],
          rows: [
            [{ text: 'bedürfen + Gen', tone: 'a' }, { text: 'need / require' }, { text: 'Das Projekt bedarf keiner Hilfe.' }],
            [{ text: 'gedenken + Gen', tone: 'a' }, { text: 'commemorate' }, { text: 'Wir gedenken der Opfer.' }],
            [{ text: 'sich erfreuen + Gen', tone: 'a' }, { text: 'enjoy (good health/fame)' }, { text: 'Die App erfreut sich großer Beliebtheit.' }],
            [{ text: 'sich schämen + Gen', tone: 'a' }, { text: 'be ashamed of' }, { text: 'Er schämte sich seines Fehlers.' }],
            [{ text: 'jmdn. + Gen beschuldigen / anklagen', tone: 'a' }, { text: 'accuse / charge with' }, { text: 'Man klagte ihn des Betrugs an.' }],
          ],
        },
        memo: {
          en: 'Watch the conjugation of bedürfen! It conjugates exactly like dürfen: ich bedarf, er/es bedarf, wir bedürfen. Say "Das bedarf einer Erklärung", not "Das bedürft eine Erklärung".',
          ne: 'bedürfen को रूप dürfen जस्तै चल्छ: er/es bedarf! "Das bedarf einer Erklärung" भन्नुहोस्, "Das bedürft eine Erklärung" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Das Festival ' },
              { text: 'erfreut sich jedes Jahr großer Beliebtheit', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'The festival enjoys great popularity every year.',
              ne: 'यो महोत्सव हरेक वर्ष निकै लोकप्रिय बन्ने गर्छ।',
            },
          },
          {
            parts: [
              { text: 'Am Gedenktag ' },
              { text: 'gedachte', tone: 'a' },
              { text: ' die Stadt ' },
              { text: 'der Opfer des Erdbebens', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'On Memorial Day, the city commemorated the victims of the earthquake.',
              ne: 'स्मृति दिवसमा सहरले भूकम्प पीडितहरूको सम्झना गर्‍यो।',
            },
          },
          {
            parts: [
              { text: 'Dieser Vorschlag ' },
              { text: 'bedarf noch einer gründlichen Prüfung', tone: 'a' },
              { text: '.' },
            ],
            gloss: {
              en: 'This proposal still requires a thorough review.',
              ne: 'यो प्रस्तावमा अझै गहिरो जाँचबुझ आवश्यक छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Braucht der Entwurf noch weitere Änderungen?' }],
            gloss: { en: 'Does the draft still need more changes?', ne: 'मस्यौदामा अझै अरू सुधार चाहिन्छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nein, er ' },
              { text: 'bedarf keiner weiteren Korrektur', tone: 'a' },
              { text: ' — wir können ihn abschicken.' },
            ],
            gloss: { en: 'No, it requires no further correction — we can send it off.', ne: 'अहँ, अब अरू सच्याउनु पर्दैन — हामी पठाउन सक्छौँ।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'C1-Funktionsverbgefüge (in Betracht ziehen, in Kraft treten)',
          en: 'Official noun-verb pairs that give essays crisp C1 authority',
          ne: 'C1 लेखमा दम थप्ने औपचारिक नाउन-भर्ब जोडी (Funktionsverbgefüge)',
        },
        explain: {
          en: 'In official German noun-verb pairs, the noun holds the core meaning while a fixed partner verb supplies active, passive, or "start/change" flavor — keep both the verb AND its preposition/case locked together.',
          ne: 'औपचारिक नाउन-भर्ब जोडीमा मुख्य अर्थ नाउनमा हुन्छ र साथमा बस्ने फिक्स भर्बले सक्रिय, प्यासिभ वा सुरुवातको भाव दिन्छ — भर्ब र प्रिपोजिसन कहिल्यै नसाट्नुहोस्।',
        },
        heroes: [
          {
            parts: [
              { text: 'Wir sollten auch diese Option ' },
              {
                text: 'in Betracht ziehen',
                tone: 'b',
                arrow: { en: '= erwägen (consider)', ne: '= विचार गर्नु' },
                align: 'right',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'We should also take this option into consideration.',
              ne: 'हामीले यो विकल्पमाथि पनि विचार गर्नुपर्छ।',
            },
          },
          {
            parts: [
              { text: 'Das neue Gesetz ' },
              {
                text: 'tritt',
                tone: 'b',
                arrow: { en: 'fixed start verb', ne: 'सुरु हुने फिक्स भर्ब' },
                align: 'right',
              },
              { text: ' am 1. Januar ' },
              {
                text: 'in Kraft',
                tone: 'b',
                arrow: { en: 'comes into force', ne: 'लागू हुन्छ' },
                pos: 'top',
                align: 'left',
              },
              { text: '.' },
            ],
            gloss: {
              en: 'The new law comes into force on January 1.',
              ne: 'नयाँ कानुन जनवरी १ बाट लागू हुन्छ।',
            },
          },
        ],
        scene: 'job-interview',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Essential C1 Funktionsverbgefüge (active & passive feel)',
            ne: 'सबैभन्दा काम लाग्ने C1 औपचारिक नाउन-भर्ब जोडी',
          },
          headers: [
            { label: { en: 'C1 pair (keep exact verb!)', ne: 'C1 जोडी (भर्ब नसाट्नुहोस्!)' }, tone: 'b' },
            { label: { en: 'Simple verb meaning', ne: 'सरल अर्थ' } },
            { label: { en: 'Voice / nuance', ne: 'भाव' } },
          ],
          rows: [
            [{ text: 'etwas in Betracht ziehen', tone: 'b' }, { text: 'erwägen (consider)' }, { text: 'Active' }],
            [{ text: 'etwas zur Diskussion stellen', tone: 'b' }, { text: 'diskutieren lassen' }, { text: 'Active' }],
            [{ text: 'Einfluss nehmen auf + Akk', tone: 'b' }, { text: 'beeinflussen (influence)' }, { text: 'Active' }],
            [{ text: 'Rücksicht nehmen auf + Akk', tone: 'b' }, { text: 'beachten (be considerate of)' }, { text: 'Active' }],
            [{ text: 'in Kraft treten', tone: 'b' }, { text: 'gültig werden (take effect)' }, { text: 'Passive / start' }],
            [{ text: 'auf Kritik stoßen', tone: 'b' }, { text: 'kritisiert werden (face criticism)' }, { text: 'Passive feel' }],
          ],
        },
        memo: {
          en: 'Nepali bridge: just like formal Nepali news upgrades to "लागू हुनु / विचारमा लिनु / आलोचना खेप्नु", German locks exact partners together! Say "in Betracht ziehen" and "in Kraft treten", never "in Betracht nehmen" or "in Kraft gehen".',
          ne: 'औपचारिक नेपाली समाचारमा "लागू हुनु / मध्यनजर गर्नु / आलोचना खेप्नु" भनेझैँ जर्मनमा पनि जोडी फिक्स हुन्छन्! "in Betracht ziehen" र "in Kraft treten" भन्नुहोस्, "in Betracht nehmen" वा "in Kraft gehen" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Der neue Entwurf ' },
              { text: 'stieß', tone: 'b' },
              { text: ' im Parlament ' },
              { text: 'auf heftige Kritik', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'The new draft met with sharp criticism in parliament.',
              ne: 'संसदमा नयाँ मस्यौदामाथि कडा आलोचना भयो।',
            },
          },
          {
            parts: [
              { text: 'Im Seminar ' },
              { text: 'stellte', tone: 'b' },
              { text: ' Lakshmi ihre These ' },
              { text: 'zur Diskussion', tone: 'b' },
              { text: '.' },
            ],
            gloss: {
              en: 'In the seminar, Lakshmi put her thesis up for discussion.',
              ne: 'सेमिनारमा लक्ष्मीले आफ्नो तर्क छलफलका लागि प्रस्तुत गरिन्।',
            },
          },
          {
            parts: [
              { text: 'Die Medien ' },
              { text: 'nehmen', tone: 'b' },
              { text: ' großen ' },
              { text: 'Einfluss auf', tone: 'b' },
              { text: ' die öffentliche Meinung.' },
            ],
            gloss: {
              en: 'The media have a strong influence on public opinion.',
              ne: 'मिडियाले जनमतमा ठूलो प्रभाव पार्छ।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wie lange wird die Reparatur der Heizung ungefähr dauern?' }],
            gloss: { en: 'Roughly how long will repairing the heating take?', ne: 'हिटर मर्मत गर्न करिब कति समय लाग्छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Der Techniker meinte, sie ' },
              { text: 'nehme', tone: 'b' },
              { text: ' etwa zwei Stunden ' },
              { text: 'in Anspruch', tone: 'b' },
              { text: '.' },
            ],
            gloss: { en: 'The technician said it would take up about two hours.', ne: 'प्राविधिकले करिब दुई घण्टा समय लाग्ने बताए।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Use formal Genitiv prepositions like aufgrund, anhand, angesichts, and infolge in front, and place zufolge AFTER a Dativ noun (aufgrund der Daten · dem Bericht zufolge).',
        'Spot high-register Genitiv verbs like bedürfen, gedenken, sich erfreuen, and beschuldigen (Diese Frage bedarf einer Klärung).',
        'Lock in C1 Funktionsverbgefüge with their exact partner verbs and cases (in Betracht ziehen · in Kraft treten · Einfluss nehmen auf + Akk).',
      ],
      ne: [
        'अगाडि बस्ने औपचारिक Genitiv प्रिपोजिसन aufgrund, anhand, angesichts, infolge र Dativ पछाडि बस्ने zufolge छुट्याउनुहोस् (aufgrund der Daten · dem Bericht zufolge)।',
        'bedürfen, gedenken, sich erfreuen र beschuldigen जस्ता Genitiv भर्ब चिन्नुहोस् (Diese Frage bedarf einer Klärung)।',
        'C1 नाउन-भर्ब जोडीमा सही भर्ब र केस सँगै याद राख्नुहोस् (in Betracht ziehen · in Kraft treten · Einfluss nehmen auf + Akk)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Check case & formal prepositions / Genitiv verbs', ne: 'केस, प्रिपोजिसन र Genitiv भर्ब मिलाउनुहोस्' },
        instruction: { en: 'Tap the grammatically exact C1 form.', ne: 'व्याकरणअनुसार ठ्याक्कै मिल्ने C1 रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Aufgrund',
          options: ['der neuen Daten', 'den neuen Daten'],
          circled: 'der neuen Daten',
          after: 'überarbeiten wir den Plan.',
        },
        slashItems: [
          { id: '091-s1', before: '', options: ['Dem Bericht zufolge', 'Des Berichts zufolge'], correct: 'Dem Bericht zufolge', after: 'steigen die Fahrgastzahlen.' },
          { id: '091-s2', before: 'Dieser komplizierte Fall bedarf', options: ['einer genauen Klärung', 'eine genaue Klärung'], correct: 'einer genauen Klärung', after: '.' },
          { id: '091-s3', before: 'Angesichts', options: ['des Fachkräftemangels', 'dem Fachkräftemangel'], correct: 'des Fachkräftemangels', after: 'bieten Firmen bessere Arbeitszeiten.' },
          { id: '091-s4', before: 'Man beschuldigte den Manager', options: ['des Betrugs', 'dem Betrug'], correct: 'des Betrugs', after: '.' },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Pair the right official partner verb', ne: 'नाउन-भर्ब जोडीको सही भर्ब छान्नुहोस्' },
        instruction: { en: 'Choose the exact verb that belongs to each C1 Funktionsverbgefüge.', ne: 'प्रत्येक C1 जोडीमा मिल्ने फिक्स भर्ब छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Wir sollten diese Alternative in Betracht',
          options: ['ziehen', 'nehmen'],
          circled: 'ziehen',
          after: '.',
        },
        slashItems: [
          { id: '091-s5', before: 'Die neue Regelung', options: ['tritt', 'geht'], correct: 'tritt', after: 'ab nächstem Monat in Kraft.' },
          { id: '091-s6', before: 'Bitte', options: ['nehmen', 'machen'], correct: 'nehmen', after: 'Sie Rücksicht auf die anderen Fahrgäste.' },
          { id: '091-s7', before: 'Der Vorschlag', options: ['stieß', 'ging'], correct: 'stieß', after: 'bei den Studierenden auf große Kritik.' },
          { id: '091-s8', before: 'Die Professorin', options: ['stellte', 'machte'], correct: 'stellte', after: 'die neue Studie zur Diskussion.' },
        ],
      },
      {
        pointNumber: 2,
        heading: { en: 'Upgrade to crisp C1 style', ne: 'सामान्य वाक्यलाई औपचारिक C1 शैलीमा बदल्नुहोस्' },
        instruction: { en: 'Rewrite each cue using the exact C1 preposition, Genitiv verb, or Funktionsverbgefüge.', ne: 'दिएको संकेतअनुसार औपचारिक C1 रूप लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'Laut dem Bericht -> ... zufolge',
          answer: 'Dem Bericht zufolge',
          after: 'wird die Strecke erneuert.',
        },
        transformItems: [
          {
            id: '091-t1',
            before: 'Diese Frage',
            cue: 'braucht eine Erklärung -> bedürfen',
            accepted: ['bedarf einer Erklärung', 'bedarf einer Erklaerung'],
            displayAnswer: 'bedarf einer Erklärung',
            after: '.',
          },
          {
            id: '091-t2',
            before: 'Wir müssen diese Lösung',
            cue: 'erwägen -> in Betracht ...',
            accepted: ['in Betracht ziehen'],
            displayAnswer: 'in Betracht ziehen',
            after: '.',
          },
          {
            id: '091-t3',
            before: 'Das Gesetz',
            cue: 'wird morgen gültig -> ... in Kraft',
            accepted: ['tritt morgen in Kraft'],
            displayAnswer: 'tritt morgen in Kraft',
            after: '.',
          },
          {
            id: '091-t4',
            before: 'Die Prüfung',
            cue: 'dauert drei Stunden -> nimmt ... in Anspruch',
            accepted: ['nimmt drei Stunden in Anspruch'],
            displayAnswer: 'nimmt drei Stunden in Anspruch',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '091-own',
      cue: {
        en: 'Write one C1 sentence using a formal preposition (aufgrund, anhand, angesichts, zufolge), a Genitiv verb (bedarf, gedenken), or an official pair (in Betracht ziehen, in Kraft treten, auf Kritik stoßen, Einfluss nehmen).',
        ne: 'aufgrund, anhand, angesichts, zufolge, bedarf वा in Betracht ziehen / in Kraft treten मध्ये कुनै एक प्रयोग गरेर एउटा C1 वाक्य लेख्नुहोस्।',
      },
      example: 'Aufgrund der neuen Studie ziehen wir eine andere Lösung in Betracht.',
      placeholder: {
        en: 'e.g. Dem Bericht zufolge ... / Wir ziehen diese Lösung in Betracht.',
        ne: 'जस्तै: Dem Bericht zufolge ... / Wir ziehen diese Lösung in Betracht.',
      },
      checkRule: {
        groups: [
          ['(?:(?<![a-zäöüß])(?:aufgrund|infolge|anhand|mittels|angesichts|zwecks|zufolge|gem(?:ä|ae)(?:ß|ss)|bedarf|bed(?:ü|ue)rfen|gedenk[a-zäöüß]*|gedacht[a-zäöüß]*|erfreu[a-zäöüß]*|sch(?:ä|ae)m[a-zäöüß]*|beschuldig[a-zäöüß]*|verd(?:ä|ae)chtig[a-zäöüß]*|anklag[a-zäöüß]*|klagt[a-zäöüß]*)(?![a-zäöüß])|(?<![a-zäöüß])in\\s+betracht(?![a-zäöüß])|(?<![a-zäöüß])in\\s+kraft(?![a-zäöüß])|(?<![a-zäöüß])zur\\s+diskussion(?![a-zäöüß])|(?<![a-zäöüß])in\\s+anspruch(?![a-zäöüß])|(?<![a-zäöüß])auf\\s+(?:[a-zäöüß]+\\s+){0,2}kritik(?![a-zäöüß])|(?<![a-zäöüß])einfluss\\s+auf(?![a-zäöüß])|(?<![a-zäöüß])r(?:ü|ue)cksicht\\s+auf(?![a-zäöüß]))'],
          ['\\b(?:der|die|das|des|dem|den|ein|eine|einer|eines|wir|ich|sie|er|man|es|in|zur|auf)\\b'],
        ],
        minWords: 5,
        hint: {
          en: 'Include a C1 preposition (aufgrund, anhand, angesichts, zufolge), bedarf, or a noun-verb pair (in Betracht ziehen, in Kraft treten).',
          ne: 'aufgrund, anhand, angesichts, zufolge, bedarf वा in Betracht ziehen / in Kraft treten मध्ये कुनै एक राख्नुहोस्।',
        },
        success: {
          en: 'Executive-level C1 German! Ready for Goethe C1 essays and formal reports.',
          ne: 'उच्चस्तरीय C1 जर्मन! Goethe C1 निबन्ध र औपचारिक रिपोर्टका लागि पूरै तयार।',
        },
      },
    },
  },

  // =========================================================================
  // CHAPTER 092 — Das Wort es als Korrelat & Platzhalter
  // =========================================================================
  {
    id: '092',
    number: 92,
    sectionId: 9,
    stage: 4,
    cefr: 'C1',
    deTitle: 'Das Wort es als Korrelat & Platzhalter',
    enTitle: 'Stand-in es: knowing exactly when es stays vs. disappears',
    neTitle: 'कहिले es राख्ने र कहिले हटाउने? (Korrelat र Platzhalter)',
    enSubtitle: 'Tell vanishing Position-1 placeholder es apart from object stand-in es and unbreakable weather/impersonal es.',
    neSubtitle: 'अर्को शब्द सुरुमा सार्दा कुन es हराउँछ र कुन es सधैँ रहिरहन्छ भन्ने C1 नियम प्रस्टसँग सिक्नुहोस्।',
    patternPreview: 'Es freut mich, dass du kommst -> Dass du kommst, freut mich. · Ich halte es für wichtig, dass ...',
    sourceRef: 'B-Grammatik §3.6, C-Grammatik §2.4.1, §6.5',
    thumbScene: 'office-desk',
    searchTerms: '092 92 c1 das wort es als korrelat & platzhalter stand-in es: knowing exactly when es stays vs. disappears कहिले es राख्ने र कहिले हटाउने? (korrelat र platzhalter) tell vanishing position-1 placeholder es apart from object stand-in es and unbreakable weather/impersonal es. अर्को शब्द सुरुमा सार्दा कुन es हराउँछ र कुन es सधैँ रहिरहन्छ भन्ने c1 नियम प्रस्टसँग सिक्नुहोस्। es freut mich, dass du kommst -> dass du kommst, freut mich. · ich halte es für wichtig, dass ... b-grammatik §3.6, c-grammatik §2.4.1, §6.5',
    colorKey: {
      aLabel: {
        en: 'Slot-1 stand-in es -> disappears when fronted!',
        ne: 'सुरुको es -> अरू शब्द अगाडि आए हराउँछ!',
      },
      bLabel: {
        en: 'Object & fixed es -> always stays!',
        ne: 'अब्जेक्ट र फिक्स es -> सधैँ रहिरहन्छ!',
      },
    },
    points: [
      {
        number: 1,
        title: {
          de: 'Vorfeld-es & Subjekt-Korrelat: Platz 1 besetzt -> es weg!',
          en: 'Slot-1 placeholder es disappears the moment something else moves first',
          ne: 'ठाउँ १ ओगट्ने es: अर्को शब्द सुरुमा आउनेबित्तिकै es गायब हुन्छ!',
        },
        explain: {
          en: 'Whenever es only keeps Position 1 warm — in "Es wird getanzt", "Es kamen Gäste", or before a subject clause ("Es freut mich, dass...") — drop es completely the second you move another word or the dass-clause to Slot 1.',
          ne: 'जुन es ले केवल ठाउँ १ खाली नराख्न मात्र काम गर्छ (Es wird getanzt, Es freut mich, dass...), त्यो es अरू कुनै शब्द वा dass-वाक्य सुरुमा आउनेबित्तिकै पूरै हट्छ।',
        },
        heroes: [
          {
            parts: [
              {
                text: 'Es',
                tone: 'a',
                arrow: { en: 'just holds Slot 1', ne: 'ठाउँ १ मात्र समाएको' },
                align: 'right',
              },
              { text: ' freut mich sehr, dass du mitkommst.' },
            ],
            gloss: {
              en: 'It makes me very happy that you are coming along.',
              ne: 'तिमी सँगै आउने भयौ भनेर मलाई एकदम खुसी लाग्यो।',
            },
          },
          {
            parts: [
              { text: 'Dass du mitkommst, ' },
              {
                text: 'freut mich',
                tone: 'a',
                arrow: { en: 'es vanished!', ne: 'es गायब भयो!' },
                align: 'right',
              },
              { text: ' sehr.' },
            ],
            gloss: {
              en: 'That you are coming along makes me very happy.',
              ne: 'तिमी सँगै आउने कुराले मलाई एकदम खुसी लाग्यो।',
            },
          },
        ],
        scene: 'office-desk',
        sceneTone: 'a',
        build: {
          caption: {
            en: 'Fill Slot 1 -> placeholder es leaves the room!',
            ne: 'ठाउँ १ भरिएपछि -> सुरुको es हट्छ!',
          },
          headers: [
            { label: { en: 'With es in Slot 1', ne: 'सुरुमा es हुँदा' }, tone: 'a' },
            { label: { en: 'Fronted -> NO es!', ne: 'अर्को भाग सुरुमा -> es हुँदैन!' }, tone: 'a' },
          ],
          rows: [
            [{ text: 'Es wird heute Abend viel gelacht.', tone: 'a' }, { text: 'Heute Abend wird viel gelacht.', tone: 'a' }],
            [{ text: 'Es kamen über 200 Gäste zur Feier.', tone: 'a' }, { text: 'Über 200 Gäste kamen zur Feier.', tone: 'a' }],
            [{ text: 'Es freut mich, dass es geklappt hat.', tone: 'a' }, { text: 'Dass es geklappt hat, freut mich.', tone: 'a' }],
            [{ text: 'Es ist wunderbar, hier zu wohnen.', tone: 'a' }, { text: 'Hier zu wohnen, ist wunderbar.', tone: 'a' }],
          ],
        },
        memo: {
          en: 'Classic C1 trap! Think of Slot-1 es like a friend saving your chair in a café — once another phrase sits in Slot 1, es leaves! Say "Dass du kommst, freut mich" and "Heute wird getanzt", not "Dass du kommst, es freut mich" or "Heute wird es getanzt".',
          ne: 'C1 को प्रख्यात गल्ती! सुरुको es लाई क्याफेमा कुर्सी रोकिदिने साथी ठान्नुहोस् — अर्को शब्द ठाउँ १ मा बस्नेबित्तिकै es उठेर जान्छ! "Heute wird getanzt" भन्नुहोस्, "Heute wird es getanzt" नभन्नुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'In diesem Kurs ' },
              { text: 'wird', tone: 'a' },
              { text: ' von Anfang an viel gesprochen.' },
            ],
            gloss: {
              en: 'In this course, a lot of speaking happens right from the start (no es!).',
              ne: 'यो कोर्समा सुरुदेखि नै धेरै बोल्ने अभ्यास गरिन्छ (es हुँदैन!)।',
            },
          },
          {
            parts: [
              { text: 'Dass der Zug pünktlich war, ' },
              { text: 'überraschte', tone: 'a' },
              { text: ' alle Fahrgäste.' },
            ],
            gloss: {
              en: 'That the train was on time surprised all passengers (no es!).',
              ne: 'रेल समयमै आएको देखेर सबै यात्रु छक्क परे (es हुँदैन!)।',
            },
          },
          {
            parts: [
              { text: 'Am Freitag ' },
              { text: 'wurde', tone: 'a' },
              { text: ' bis Mitternacht gefeiert.' },
            ],
            gloss: {
              en: 'On Friday, people celebrated until midnight (no es!).',
              ne: 'शुक्रबार मध्यरातसम्म रमाइलो गरियो (es हुँदैन!)।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Stimmt der Satz: "Auf der Party wurde es viel getanzt"?' }],
            gloss: { en: 'Is the sentence "At the party there was lots of dancing" with es right?', ne: '"Auf der Party wurde es viel getanzt" भन्ने वाक्य ठीक छ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Fast — lass das "es" weg! Es heißt "Auf der Party ' },
              { text: 'wurde viel getanzt', tone: 'a' },
              { text: '", weil "Auf der Party" schon Platz 1 besetzt.' },
            ],
            gloss: { en: 'Almost — drop the "es"! It is "Auf der Party wurde viel getanzt", because "Auf der Party" already fills Slot 1.', ne: 'झन्डै — "es" हटाऊ! "Auf der Party" ले ठाउँ १ ओगटिसकेकाले "Auf der Party wurde viel getanzt" हुन्छ।' },
          },
        ],
      },
      {
        number: 2,
        title: {
          de: 'Objekt-Korrelat es & da(r)-: bleibt beim Umstellen!',
          en: 'Object stand-in es (and da(r)-) stays right inside the sentence',
          ne: 'अब्जेक्टको es र da(r)- सार्दा पनि रहिरहन्छ!',
        },
        explain: {
          en: 'When es stands in for an object dass- or zu-clause (Ich halte es für sinnvoll, dass...; Sie schafft es, pünktlich zu sein), it stays put even when you move time or place to Slot 1 — just like prepositional da(r)- (Ich achte darauf, dass...).',
          ne: 'जब es ले पछाडिको अब्जेक्ट वाक्यको प्रतिनिधित्व गर्छ (Ich halte es für sinnvoll, dass...; Sie schafft es, ... zu), अरू शब्द अगाडि सार्दा पनि त्यो es बीचमै बसिरहन्छ — ठ्याक्कै darauf, daran जस्तै।',
        },
        heroes: [
          {
            parts: [
              { text: 'Persönlich halte ich ' },
              {
                text: 'es',
                tone: 'b',
                arrow: { en: 'object stand-in stays!', ne: 'अब्जेक्ट es रहिरहन्छ!' },
                align: 'right',
              },
              { text: ' für sinnvoll, früh zu planen.' },
            ],
            gloss: {
              en: 'Personally, I consider it sensible to plan early.',
              ne: 'व्यक्तिगत रूपमा म पहिल्यै योजना बनाउनु उचित ठान्छु।',
            },
          },
          {
            parts: [
              { text: 'Im Labor achtet man ' },
              {
                text: 'darauf',
                tone: 'b',
                arrow: { en: 'da(r)- partner stays!', ne: 'da(r)- पनि रहिरहन्छ!' },
                align: 'right',
              },
              { text: ', dass alle Daten stimmen.' },
            ],
            gloss: {
              en: 'In the lab, people make sure that all data is accurate.',
              ne: 'ल्याबमा सबै डेटा सही छ कि छैन भन्नेमा ध्यान दिइन्छ।',
            },
          },
        ],
        scene: 'classroom-campus',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'Common C1 object es & da(r)- patterns that STAY after fronting',
            ne: 'अगाडि अरू शब्द सार्दा पनि नहट्ने अब्जेक्ट es र da(r)- ढाँचा',
          },
          headers: [
            { label: { en: 'Pattern', ne: 'ढाँचा' } },
            { label: { en: 'Fronted sentence (es / da(r)- stays!)', ne: 'सुरुमा अरू शब्द हुँदा पनि रहिरहन्छ' }, tone: 'b' },
          ],
          rows: [
            [{ text: 'etw. für + Adj halten' }, { text: 'Ehrlich gesagt halte ich es für wichtig, dass wir reden.', tone: 'b' }],
            [{ text: 'es schaffen, ... zu' }, { text: 'Trotz des Staus schafft Lakshmi es, pünktlich da zu sein.', tone: 'b' }],
            [{ text: 'es genießen, ... zu' }, { text: 'Am Sonntag genieße ich es, lange zu schlafen.', tone: 'b' }],
            [{ text: 'achten auf -> darauf' }, { text: 'Beim Schreiben achte ich darauf, klar zu bleiben.', tone: 'b' }],
          ],
        },
        memo: {
          en: 'With halten für + adjective, object es is mandatory! Say "Ich halte es für richtig, dass wir helfen", never "Ich halte für richtig, dass wir helfen". And with preposition verbs (achten auf, sich freuen über), use darauf / darüber, never plain es!',
          ne: 'halten für + एड्जेक्टिभसँग es अनिवार्य हुन्छ! "Ich halte es für richtig, dass wir helfen" भन्नुहोस्, "Ich halte für richtig, dass wir helfen" नभन्नुहोस्। प्रिपोजिसन भएका भर्बमा es होइन, darauf / darüber चलाउनुहोस्।',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Nach dem Examen genoss Jonas ' },
              { text: 'es', tone: 'b' },
              { text: ', endlich wieder Romane zu lesen.' },
            ],
            gloss: {
              en: 'After the exam, Jonas enjoyed finally reading novels again.',
              ne: 'परीक्षापछि जोनसले बल्ल फेरि उपन्यास पढ्न पाउँदा मज्जा लियो।',
            },
          },
          {
            parts: [
              { text: 'Aus diesem Grund finde ich ' },
              { text: 'es', tone: 'b' },
              { text: ' fair, alle Meinungen anzuhören.' },
            ],
            gloss: {
              en: 'For this reason, I find it fair to listen to all opinions.',
              ne: 'यही कारणले म सबैको विचार सुन्नु उचित ठान्छु।',
            },
          },
          {
            parts: [
              { text: 'Viele Bewerber verlassen sich ' },
              { text: 'darauf', tone: 'b' },
              { text: ', bald eine Antwort zu bekommen.' },
            ],
            gloss: {
              en: 'Many applicants count on getting a reply soon.',
              ne: 'धेरै आवेदकहरू छिट्टै जवाफ आउने कुरामा भर पर्छन्।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hältst du eine Pause vor dem letzten Kapitel für nötig?' }],
            gloss: { en: 'Do you think a break before the last chapter is necessary?', ne: 'अन्तिम च्याप्टरअघि अलि ब्रेक लिनु जरुरी ठान्छ्यौ?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ja, ich halte ' },
              { text: 'es', tone: 'b' },
              { text: ' für sehr sinnvoll, kurz frische Luft zu schnappen.' },
            ],
            gloss: { en: 'Yes, I consider it very sensible to grab some fresh air briefly.', ne: 'अँ, एकछिन ताजा हावा खानु एकदम उचित ठान्छु।' },
          },
        ],
      },
      {
        number: 3,
        title: {
          de: 'Wetter-, Zeit- & festes es bleiben — Dativ-Passiv ohne es!',
          en: 'Unbreakable impersonal es always stays, while subjectless passive drops es',
          ne: 'मौसम र फिक्स es कहिल्यै हट्दैन — तर Dativ प्यासिभमा es हट्छ!',
        },
        explain: {
          en: 'Never drop true impersonal es in weather (regnet es), time, or fixed idioms (es gibt, es geht um, es handelt sich um) — contrast that with subjectless passive (Mir wurde geholfen), where Slot-1 es vanishes!',
          ne: 'मौसम (regnet es), समय र फिक्स अभिव्यक्ति (es gibt, es geht um, es handelt sich um) मा es कहिल्यै नहटाउनुहोस् — तर सब्जेक्ट नभएको प्यासिभ (Mir wurde geholfen) मा चाहिँ सुरुको es हट्छ!',
        },
        heroes: [
          {
            parts: [
              { text: 'Am Wochenende ' },
              {
                text: 'regnet es',
                tone: 'b',
                arrow: { en: 'weather es stays!', ne: 'मौसमको es रहिरहन्छ!' },
                align: 'right',
              },
              { text: ', aber im Museum ' },
              {
                text: 'gibt es',
                tone: 'b',
                arrow: { en: 'es gibt always stays', ne: 'es gibt सधैँ रहन्छ' },
                pos: 'top',
                align: 'left',
              },
              { text: ' viel zu sehen.' },
            ],
            gloss: {
              en: 'On the weekend it\'s raining, but in the museum there is plenty to see.',
              ne: 'शनिबार-आइतबार पानी पर्छ, तर म्युजियममा हेर्ने कुरा धेरै छन्।',
            },
          },
          {
            parts: [
              { text: 'Bei diesem Betrag ' },
              {
                text: 'handelt es sich',
                tone: 'b',
                arrow: { en: 'fixed idiom -> stays!', ne: 'फिक्स जोडी -> रहन्छ!' },
                align: 'right',
              },
              { text: ' um einen Fehler — ' },
              {
                text: 'mir wurde',
                tone: 'a',
                arrow: { en: 'Dativ passive -> no es!', ne: 'Dativ प्यासिभ -> es हुँदैन!' },
                pos: 'top',
                align: 'left',
              },
              { text: ' sofort geholfen.' },
            ],
            gloss: {
              en: 'This amount turns out to be a mistake — I was helped immediately.',
              ne: 'यो रकममा गल्ती परेको रहेछ — मलाई तुरुन्तै सहयोग गरियो।',
            },
          },
        ],
        scene: 'weather-elements',
        sceneTone: 'b',
        build: {
          caption: {
            en: 'The 2-second C1 decision test: does es stay or vanish?',
            ne: '२ सेकेन्डमै थाहा पाउनुहोस्: es रहन्छ कि हट्छ?',
          },
          headers: [
            { label: { en: 'Type of es', ne: 'es को प्रकार' } },
            { label: { en: 'Fronted sentence', ne: 'अर्को शब्द सुरुमा राख्दा' } },
            { label: { en: 'Rule', ne: 'नियम' } },
          ],
          rows: [
            [{ text: 'Weather / time' }, { text: 'Heute schneit es stark.', tone: 'b' }, { text: 'STAYS (fixed subject)' }],
            [{ text: 'Fixed idioms' }, { text: 'Hier gibt es WLAN. / Dabei handelt es sich um...', tone: 'b' }, { text: 'STAYS (belongs to verb)' }],
            [{ text: 'Object stand-in' }, { text: 'Natürlich halte ich es für richtig, dass...', tone: 'b' }, { text: 'STAYS (object slot)' }],
            [{ text: 'Slot-1 passive / subject' }, { text: 'Mir wurde geholfen. / Dass du kommst, freut mich.', tone: 'a' }, { text: 'VANISHES (only Slot 1)' }],
          ],
        },
        memo: {
          en: 'The 2-second C1 test: ask "Does es belong to the verb itself (regnet es, gibt es, geht es um, handelt es sich um)?" If YES, keep es! If es only kept Slot 1 warm (Es wurde mir geholfen -> Mir wurde geholfen), drop it!',
          ne: '२ सेकेन्डको सजिलो जाँच: "के es भर्बकै अभिन्न अङ्ग हो (regnet es, gibt es, geht es um, handelt es sich um)?" हो भने सधैँ राख्नुहोस्! होइन, खाली ठाउँ १ मात्र भरेको हो (Es wurde mir geholfen -> Mir wurde geholfen) भने हटाउनुहोस्!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'In diesem Text ' },
              { text: 'geht es', tone: 'b' },
              { text: ' um nachhaltige Mobilität.' },
            ],
            gloss: {
              en: 'This text is about sustainable mobility (es stays!).',
              ne: 'यो पाठ दिगो यातायातको बारेमा हो (es रहिरहन्छ!)।',
            },
          },
          {
            parts: [
              { text: 'Im Lesesaal ' },
              { text: 'darf', tone: 'a' },
              { text: ' nicht laut telefoniert werden.' },
            ],
            gloss: {
              en: 'People may not talk loudly on the phone in the reading room (subjectless passive -> no es!).',
              ne: 'पढ्ने हलमा ठूलो स्वरमा फोनमा कुरा गर्न पाइँदैन (es हुँदैन!)।',
            },
          },
          {
            parts: [
              { text: 'Nach dem langen Spaziergang ' },
              { text: 'ging es', tone: 'b' },
              { text: ' uns allen wieder richtig gut.' },
            ],
            gloss: {
              en: 'After the long walk, all of us felt really good again (es geht + Dat -> es stays!).',
              ne: 'लामो हिँडाइपछि हामी सबैलाई फेरि एकदमै सन्चो लाग्यो (es रहिरहन्छ!)।',
            },
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was für ein Schreiben hat Frau Weber in der Gruppe geteilt?' }],
            gloss: { en: 'What kind of letter did Ms. Weber share in the group?', ne: 'श्रीमती वेबरले ग्रुपमा कस्तो चिठी सेयर गरिन्?' },
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Dabei ' },
              { text: 'handelt es sich', tone: 'b' },
              { text: ' um ein neues Förderprogramm — und im Amt ' },
              { text: 'wurde mir', tone: 'a' },
              { text: ' gestern schon geholfen.' },
            ],
            gloss: { en: 'It is a new funding program — and I was already helped at the office yesterday.', ne: 'त्यो एउटा नयाँ अनुदान कार्यक्रमको सूचना रहेछ — अनि हिजो अफिसमा मलाई सहयोग पनि गरियो।' },
          },
        ],
      },
    ],
    recap: {
      en: [
        'Drop Slot-1 placeholder and subject stand-in es the moment anything else moves to Position 1 (Heute wird getanzt · Dass du kommst, freut mich).',
        'Keep object stand-in es and prepositional da-/dar- right inside the sentence when fronting (Persönlich halte ich es für sinnvoll, dass...).',
        'Never drop weather, time, or fixed idiom es, while subjectless passive always drops Slot-1 es (Heute regnet es · Hier gibt es Kaffee · Mir wurde geholfen).',
      ],
      ne: [
        'अरू शब्द वा dass-वाक्य सुरुमा आउनेबित्तिकै ठाउँ १ को es हटाउनुहोस् (Heute wird getanzt · Dass du kommst, freut mich)।',
        'अब्जेक्ट es र da-/dar- चाहिँ अगाडि अरू शब्द सार्दा पनि वाक्यभित्रै रहिरहन्छ (Persönlich halte ich es für sinnvoll, dass...)।',
        'मौसम, समय र फिक्स अभिव्यक्तिको es कहिल्यै हट्दैन, तर सब्जेक्ट नभएको प्यासिभमा सुरुको es हट्छ (Heute regnet es · Hier gibt es Kaffee · Mir wurde geholfen)।',
      ],
    },
    worksheetSections: [
      {
        pointNumber: 1,
        heading: { en: 'Does es stay or disappear?', ne: 'es राख्ने कि हटाउने?' },
        instruction: { en: 'Tap the grammatically right German version in each fronted sentence.', ne: 'प्रत्येक वाक्यमा es चाहिने कि नचाहिने सही रूप छान्नुहोस्।' },
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Dass du pünktlich kommst,',
          options: ['freut mich', 'es freut mich'],
          circled: 'freut mich',
          after: 'sehr.',
        },
        slashItems: [
          { id: '092-s1', before: 'Auf der Feier', options: ['wurde viel gelacht', 'wurde es viel gelacht'], correct: 'wurde viel gelacht', after: '.' },
          { id: '092-s2', before: 'In dieser Straße', options: ['gibt es', 'gibt'], correct: 'gibt es', after: 'zwei tolle Bäckereien.' },
          { id: '092-s3', before: 'Persönlich', options: ['halte ich es für wichtig', 'halte ich für wichtig'], correct: 'halte ich es für wichtig', after: ', offen zu sprechen.' },
          { id: '092-s4', before: 'In der Klinik', options: ['wurde mir sofort geholfen', 'wurde es mir sofort geholfen'], correct: 'wurde mir sofort geholfen', after: '.' },
        ],
      },
      {
        pointNumber: 1,
        heading: { en: 'Move a phrase to Slot 1 — and drop placeholder es!', ne: 'अरू भाग ठाउँ १ मा सार्नुहोस् र सुरुको es हटाउनुहोस्!' },
        instruction: { en: 'Start each sentence with the cue and leave out the vanishing Slot-1 es.', ne: 'संकेतबाट वाक्य सुरु गर्नुहोस् र हराउने es नराखी लेख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'Es wird heute im Park getanzt. -> Heute ...',
          answer: 'Heute wird im Park getanzt',
          after: '.',
        },
        transformItems: [
          {
            id: '092-t1',
            before: '',
            cue: 'Es freut mich, dass du gekommen bist. -> Dass du gekommen bist, ...',
            accepted: ['Dass du gekommen bist, freut mich'],
            displayAnswer: 'Dass du gekommen bist, freut mich',
            after: '.',
          },
          {
            id: '092-t2',
            before: '',
            cue: 'Es wurde mir sofort geholfen. -> Mir ...',
            accepted: ['Mir wurde sofort geholfen'],
            displayAnswer: 'Mir wurde sofort geholfen',
            after: '.',
          },
          {
            id: '092-t3',
            before: '',
            cue: 'Es kamen viele neue Gäste zur Feier. -> Viele neue Gäste ...',
            accepted: ['Viele neue Gäste kamen zur Feier', 'Viele neue Gaeste kamen zur Feier'],
            displayAnswer: 'Viele neue Gäste kamen zur Feier',
            after: '.',
          },
          {
            id: '092-t4',
            before: '',
            cue: 'Es darf hier nicht geraucht werden. -> Hier ...',
            accepted: ['Hier darf nicht geraucht werden'],
            displayAnswer: 'Hier darf nicht geraucht werden',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: { en: 'Front the cue — and KEEP fixed / object es!', ne: 'अगाडि सार्नुहोस् — तर फिक्स / अब्जेक्ट es नहटाउनुहोस्!' },
        instruction: { en: 'Start each sentence with the cue and keep the mandatory es in the right spot.', ne: 'संकेतबाट सुरु गर्नुहोस् र अनिवार्य es सही ठाउँमा राख्नुहोस्।' },
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'Es regnet am Wochenende oft. -> Am Wochenende ...',
          answer: 'Am Wochenende regnet es oft',
          after: '.',
        },
        transformItems: [
          {
            id: '092-t5',
            before: '',
            cue: 'Ich halte es persönlich für wichtig ... -> Persönlich ...',
            accepted: ['Persönlich halte ich es für wichtig', 'Persoenlich halte ich es fuer wichtig'],
            displayAnswer: 'Persönlich halte ich es für wichtig',
            after: ', pünktlich zu sein.',
          },
          {
            id: '092-t6',
            before: '',
            cue: 'Es gibt hier keine Parkplätze. -> Hier ...',
            accepted: ['Hier gibt es keine Parkplätze', 'Hier gibt es keine Parkplaetze'],
            displayAnswer: 'Hier gibt es keine Parkplätze',
            after: '.',
          },
          {
            id: '092-t7',
            before: '',
            cue: 'Es handelt sich dabei um ein Missverständnis. -> Dabei ...',
            accepted: ['Dabei handelt es sich um ein Missverständnis', 'Dabei handelt es sich um ein Missverstaendnis'],
            displayAnswer: 'Dabei handelt es sich um ein Missverständnis',
            after: '.',
          },
          {
            id: '092-t8',
            before: '',
            cue: 'Es geht in dem Buch um Freundschaft. -> In dem Buch ...',
            accepted: ['In dem Buch geht es um Freundschaft', 'Im Buch geht es um Freundschaft'],
            displayAnswer: 'In dem Buch geht es um Freundschaft',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '092-own',
      cue: {
        en: 'Write one C1 sentence either dropping Slot-1 es (e.g. "Dass..., freut mich" / "Heute wird...") OR keeping object/fixed es (e.g. "Ich halte es für..." / "Dabei handelt es sich um...").',
        ne: 'ठाउँ १ को es हटाउने (Dass..., freut mich / Heute wird...) वा अब्जेक्ट/फिक्स es राख्ने (Ich halte es für... / Dabei handelt es sich um...) एउटा C1 वाक्य लेख्नुहोस्।',
      },
      example: 'Persönlich halte ich es für wichtig, dass wir offen sprechen.',
      placeholder: {
        en: 'e.g. Persönlich halte ich es für wichtig, dass ... / Dass du kommst, freut mich.',
        ne: 'जस्तै: Persönlich halte ich es für wichtig, dass ... / Dass du kommst, freut mich.',
      },
      checkRule: {
        groups: [
          ['(?:(?<![a-zäöüß])(?:halte|h(?:ä|ae)lt|finde|findet|fand|schaff[a-zäöüß]*|genie(?:ß|ss)[a-zäöüß]*|genoss)(?![a-zäöüß])[^.!?]{0,20}(?<![a-zäöüß])es(?![a-zäöüß])|(?<![a-zäöüß])(?:gibt|gab|regnet|regnete|schneit|schneite|handelt|handelte)\\s+es(?![a-zäöüß])|(?<![a-zäöüß])(?:geht|ging)\\s+es\\s+um(?![a-zäöüß])|(?<![a-zäöüß])(?:heute|gestern|morgen|hier|drau(?:ß|ss)en|nach|im|am)(?![a-zäöüß]).{0,30}(?<![a-zäöüß])(?:(?:geht|ging)\\s+es|(?:ist|war|wird)\\s+es\\s+(?:[a-zäöüß]+\\s+){0,2}(?:kalt|warm|hei(?:ß|ss)|k(?:ü|ue)hl|windig|sonnig|neblig|dunkel|hell|sp(?:ä|ae)t|fr(?:ü|ue)h|glatt|trocken|nass))(?![a-zäöüß])|(?<![a-zäöüß])(?:darauf|daran|davon|dar(?:ü|ue)ber)\\s*,|^\\s*dass\\s+[^,]+,\\s*(?:freut|(?:ü|ue)berrascht|(?:ä|ae)rgert|gef(?:ä|ae)llt|hilft|zeigt|stimmt|ist|war)|(?<![a-zäöüß])(?:wird|wurde|darf)\\s+(?!es(?![a-zäöüß]))[^.!?]*(?:geholfen|getanzt|gelacht|gesprochen|gefeiert|geraucht|gearbeitet|telefoniert|gelesen|gekocht|gespielt|gesungen|gelernt|diskutiert|gefragt|geantwortet|gewartet|gegessen|getrunken))'],
          ['\\b(?:ich|du|er|sie|es|wir|ihr|man|mir|dir|uns|der|die|das|heute|hier|dabei|darin|pers(?:ö|oe)nlich|am|im|auf)\\b'],
        ],
        minWords: 5,
        hint: {
          en: 'Use a clear es-stay pattern (halte es für..., gibt es, handelt es sich um, regnet es) or an es-drop pattern (Dass..., freut mich / Heute wird...).',
          ne: 'es रहने ढाँचा (halte es für..., gibt es, handelt es sich um) वा es हट्ने ढाँचा (Dass..., freut mich / Heute wird...) प्रयोग गर्नुहोस्।',
        },
        success: {
          en: 'Masterful es control! You know exactly when it stays and when it steps aside.',
          ne: 'es माथि पूरा नियन्त्रण! कहिले राख्ने र कहिले हटाउने ठ्याक्कै मिलाउनुभयो।',
        },
      },
    },
  },
];
