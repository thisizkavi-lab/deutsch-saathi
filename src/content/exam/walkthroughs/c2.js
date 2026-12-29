// Goethe-Zertifikat C2: Großes Deutsches Sprachdiplom (modular format)
// Full exam walkthrough: Hören (3 Teile) · Lesen (4 Teile) · Schreiben (2 Teile) · Sprechen (2 Teile)
// Original contemporary German exam items calibrated to official Goethe C2 GDS genres, timing, and distractors.

const hoeren = [
  {
    teil: 1,
    title: 'Fünf Radiobeiträge',
    plays: 1,
    preReadSec: 20,
    transferMin: 3,
    directionsDe:
      'Sie hören fünf Ausschnitte aus Radiosendungen. Sie hören jeden Ausschnitt nur einmal. Entscheiden Sie beim Hören, ob die Aussagen zutreffen (Ja) oder nicht zutreffen (Nein). Hier üben Sie exemplarisch an einem vollständigen Kulturradio-Beitrag.',
    scenario: {
      de: 'Kulturradio-Bericht: Neue Studie zur Rolle kommunaler Bibliotheken in deutschen Innenstädten.',
      en: 'Culture-radio report on a new study about municipal libraries in German city centers.',
      ne: 'जर्मन सहरका सार्वजनिक पुस्तकालयको बदलिँदो भूमिकाबारे कल्चर-रेडियो रिपोर्ट।',
    },
    turns: [
      {
        speaker: 'Moderatorin',
        gender: 'female',
        de: 'Während in vielen Innenstädten Kaufhäuser schließen, melden ausgerechnet die Stadtbibliotheken neue Besucherrekorde. Doch hinter den glänzenden Zahlen verbirgt sich eine angespannte Debatte. Martin Seidel hat den aktuellen Länderbericht gelesen.',
        marks: [
          ['neue Besucherrekorde', 'clue'],
          ['angespannte Debatte', 'clue'],
        ],
      },
      {
        speaker: 'Korrespondent',
        gender: 'male',
        de: 'Tatsächlich haben sich viele Büchereien längst von stillen Lesesälen zu sogenannten Dritten Orten gewandelt – also zu Räumen ohne Kaufzwang, in denen gelernt, diskutiert und sogar genäht wird. Entgegen landläufigen Kassandrarufen ist die klassische Buchausleihe dabei keineswegs eingebrochen; lediglich bei gedruckten Nachschlagewerken gehen die Zahlen seit Jahren stetig zurück.',
        marks: [
          ['Räumen ohne Kaufzwang', 'clue'],
          ['Entgegen landläufigen Kassandrarufen', 'trap'],
          ['klassische Buchausleihe dabei keineswegs eingebrochen', 'answer'],
          ['lediglich bei gedruckten Nachschlagewerken', 'trap'],
        ],
      },
      {
        speaker: 'Korrespondent',
        gender: 'male',
        de: 'Der eigentliche Engpass liegt woanders: Zwar fordern Politik und Verbände lautstark Sonntagsöffnungen und erweiterte Abendstunden, doch die klammen Stadtkassen lassen kaum Spielraum für zusätzliche Planstellen. Viele Häuser gehen personell längst auf dem Zahnfleisch und müssen neue Angebote zulasten der regulären Medienpflege stemmen.',
        marks: [
          ['fordern Politik und Verbände lautstark', 'clue'],
          ['die klammen Stadtkassen lassen kaum Spielraum für zusätzliche Planstellen', 'answer'],
          ['personell längst auf dem Zahnfleisch', 'answer'],
        ],
      },
    ],
    questions: [
      {
        num: 1,
        format: 'jn',
        prompt:
          'Durch den Wandel zu offenen Begegnungsorten ist die herkömmliche Ausleihe von Büchern stark zurückgegangen.',
        options: [
          { key: 'Ja', label: 'Ja', text: '' },
          { key: 'Nein', label: 'Nein', text: '' },
        ],
        answer: 'Nein',
        trapTag: {
          de: 'Teilmengen- & Verneinungs-Falle',
          en: 'Subset & negation trap',
          ne: 'आंशिक तथ्य र नकारको जाल',
        },
        whyOptions: {
          Ja: {
            en: 'Trap: you hear „gehen die Zahlen seit Jahren stetig zurück“, but that applies ONLY to printed reference books („lediglich bei gedruckten Nachschlagewerken“), not book borrowing as a whole.',
            ne: 'जाल: „gehen die Zahlen zurück“ सुन्दा सही जस्तो लाग्छ, तर त्यो छापिएका सन्दर्भ-पुस्तकमा मात्र लागू हुन्छ, समग्र पुस्तक लेनदेनमा होइन।',
          },
          Nein: {
            en: 'Correct: the reporter explicitly rejects that claim with „keineswegs eingebrochen“ — traditional book borrowing has held steady.',
            ne: 'सही: रिपोर्टरले „keineswegs eingebrochen“ भनेर स्पष्ट खण्डन गर्छन् — नियमित पुस्तक उधारो घटेको छैन।',
          },
        },
        evidence: 'ist die klassische Buchausleihe dabei keineswegs eingebrochen; lediglich bei gedruckten Nachschlagewerken',
        decodeNote: {
          en: 'At C2, watch concessive/limiting adverbs like „keineswegs“ and „lediglich“ — Goethe loves turning a narrow exception into a sweeping statement.',
          ne: 'C2 मा „keineswegs“ र „lediglich“ जस्ता सीमित गर्ने शब्दमा ध्यान दिनुहोस् — सानो अपवादलाई पूरै नियमजस्तो बनाएर झुक्याइन्छ।',
        },
      },
      {
        num: 2,
        format: 'jn',
        prompt:
          'Den Städten fehlt es oft am Geld, um das nötige Personal für längere Öffnungszeiten einzustellen.',
        options: [
          { key: 'Ja', label: 'Ja', text: '' },
          { key: 'Nein', label: 'Nein', text: '' },
        ],
        answer: 'Ja',
        trapTag: {
          de: 'Idiomatische Paraphrase-Falle',
          en: 'Idiom-to-plain paraphrase trap',
          ne: 'टुक्का र फरक शब्दको जाल',
        },
        whyOptions: {
          Ja: {
            en: 'Correct: „klamme Stadtkassen“ (= tight city budgets) and „kaum Spielraum für zusätzliche Planstellen“ (= no room to hire staff) directly match the statement.',
            ne: 'सही: „klamme Stadtkassen“ (नगरको कम बजेट) र „kaum Spielraum für zusätzliche Planstellen“ (थप कर्मचारी राख्न नसक्नु) ले ठ्याक्कै यही भन्छ।',
          },
          Nein: {
            en: 'Wrong: you might miss the match if you wait for „Geld“ or „einstellen“, because C2 broadcasts hide those ideas behind idioms like „klamme Kassen“ and „auf dem Zahnfleisch gehen“.',
            ne: 'गलत: „Geld“ वा „einstellen“ शब्द सीधा नआए पनि „klamme Stadtkassen“ र „auf dem Zahnfleisch gehen“ ले त्यही अर्थ दिन्छन्।',
          },
        },
        evidence: 'die klammen Stadtkassen lassen kaum Spielraum für zusätzliche Planstellen',
        decodeNote: {
          en: 'C2 Hören Teil 1 plays ONCE only: translate imagery on the fly („klamme Kassen“ = low funds, „Planstellen“ = budgeted staff posts).',
          ne: 'C2 Hören Teil 1 एक पटक मात्र बज्छ: सुन्दै जाँदा टुक्काको सीधा अर्थ मनमनै बुझ्ने बानी बसाल्नुहोस्।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Pre-read scope words', ne: '१. सीमित शब्द चिनौँ' },
        en: 'In the 20s pre-read, underline scope words like „stark“, „oft“, „nur“ — C2 Ja/Nein flips usually hinge on degree, not topic.',
        ne: '२० सेकेन्डमा „stark“, „oft“, „nur“ जस्ता मात्रा देखाउने शब्द चिन्ह लगाउनुहोस् — C2 को उत्तर अक्सर यिनैमा बदलिन्छ।',
      },
      {
        label: { en: '2. Decode idioms live', ne: '२. टुक्का तुरुन्त बुझौँ' },
        en: 'Never wait for exact wording from the sheet; map radio idioms („klamme Kassen“, „Kassandrarufe“) straight to their plain claim.',
        ne: 'प्रश्नकै शब्द आउँछ भनेर नकुर्नुहोस्; रेडियोका टुक्काको सीधा अर्थ तुरुन्त जोड्नुहोस्।',
      },
      {
        label: { en: '3. Mark fast (1× only)', ne: '३. तुरुन्त चिन्ह लगाऔँ' },
        en: 'Commit immediately on the booklet while audio runs; you only get 3 minutes at the very end to copy all 30 answers onto the Antwortbogen.',
        ne: 'अडियो चलिरहेकै बेला उत्तर चिन्ह लगाउनुहोस्; अन्त्यमा ३० प्रश्न सार्न जम्मा ३ मिनेट मात्र पाइन्छ।',
      },
    ],
  },
  {
    teil: 2,
    title: 'Gespräch',
    plays: 1,
    preReadSec: 25,
    transferMin: 3,
    directionsDe:
      'Sie hören ein Gespräch zwischen zwei Bekannten über die Vier-Tage-Woche. Sie hören das Gespräch nur einmal. Entscheiden Sie beim Hören, wer welche Meinung vertritt: a = Katrin (Person 1), b = Lukas (Person 2), c = beide.',
    scenario: {
      de: 'Katrin (Laborleiterin) und Lukas (Softwareentwickler) diskutieren im Café über die Einführung der Vier-Tage-Woche.',
      en: 'Katrin (lab manager) and Lukas (software engineer) debate the four-day workweek in a café.',
      ne: 'ल्याब म्यानेजर क्याट्रिन र सफ्टवेयर इन्जिनियर लुकास क्याफेमा चार-दिने काम हप्ताबारे बहस गर्दैछन्।',
    },
    turns: [
      {
        speaker: 'Lukas',
        gender: 'male',
        de: 'Unsere Agentur testet seit April tatsächlich die Vier-Tage-Woche bei vollem Gehalt – zweiunddreißig Stunden. Und ehrlich gesagt: Wir schaffen genauso viel wie vorher, weil diese ganzen endlosen Abstimmungsrunden endlich rausgeflogen sind.',
        marks: [
          ['Vier-Tage-Woche bei vollem Gehalt', 'clue'],
          ['endlosen Abstimmungsrunden endlich rausgeflogen', 'answer'],
        ],
      },
      {
        speaker: 'Katrin',
        gender: 'female',
        de: 'Klingt auf dem Papier verlockend, klar. Aber bei uns im Diagnostiklabor wäre das schlicht illusorisch. Du kannst eine Zellkultur nicht einfach effizienter durchtakten, nur weil du Meetings streichst – am Ende bleibt Arbeit liegen oder die Schichtpläne platzen.',
        marks: [
          ['Klingt auf dem Papier verlockend, klar.', 'trap'],
          ['wäre das schlicht illusorisch', 'clue'],
          ['Meetings streichst', 'trap'],
        ],
      },
      {
        speaker: 'Lukas',
        gender: 'male',
        de: 'Fairer Punkt, im Labor oder in der Pflege braucht es mehr Personal statt bloßer Kürzung. Aber in klassischen Bürojobs zwingt ein freier Tag die Teams eben dazu, überflüssige Routinen radikal zu entrümpeln.',
        marks: [
          ['zwingt ein freier Tag die Teams eben dazu, überflüssige Routinen radikal zu entrümpeln', 'answer'],
        ],
      },
      {
        speaker: 'Katrin',
        gender: 'female',
        de: 'Worauf ich allerdings wirklich allergisch reagiere, sind Firmen, die stolz eine Vier-Tage-Woche verkünden und dabei bloß vierzig Stunden auf vier Zehnstundentage pressen. Das ist pure Augenwischerei – nach acht Stunden bricht die Konzentration ohnehin weg.',
        marks: [
          ['vierzig Stunden auf vier Zehnstundentage pressen', 'answer'],
          ['pure Augenwischerei', 'answer'],
        ],
      },
      {
        speaker: 'Lukas',
        gender: 'male',
        de: 'Da bin ich hundertprozentig bei dir. Wer die Arbeitszeit nur zusammenquetscht, brennt die Leute aus und verkauft Erschöpfung als Fortschritt. Ohne echte Stundenreduktion ergibt das ganze Modell keinen Sinn.',
        marks: [
          ['Da bin ich hundertprozentig bei dir.', 'answer'],
          ['Ohne echte Stundenreduktion ergibt das ganze Modell keinen Sinn.', 'answer'],
        ],
      },
    ],
    questions: [
      {
        num: 1,
        format: 'match',
        prompt:
          'Eine kürzere Arbeitswoche sorgt dafür, dass Teams unnötige Besprechungen und Arbeitsabläufe konsequent abschaffen.',
        options: [
          { key: 'a', label: 'a', text: 'Katrin (Person 1)' },
          { key: 'b', label: 'b', text: 'Lukas (Person 2)' },
          { key: 'c', label: 'c', text: 'beide' },
        ],
        answer: 'b',
        trapTag: {
          de: 'Scheinzustimmung-Falle',
          en: 'Fake-agreement trap',
          ne: 'नक्कली सहमतिको जाल',
        },
        whyOptions: {
          a: {
            en: 'Wrong: Katrin mentions cutting meetings only to argue that it fails in lab work.',
            ne: 'गलत: क्याट्रिनले मिटिङ घटाउने कुरा ल्याबको काममा लागू हुँदैन भन्न मात्र उल्लेख गरेकी हुन्।',
          },
          b: {
            en: 'Correct: Lukas credits the 4-day model with eliminating endless meetings („Abstimmungsrunden rausgeflogen“) and unnecessary routines („überflüssige Routinen entrümpeln“).',
            ne: 'सही: लुकासले चार-दिने मोडलले अनावश्यक मिटिङ र रुटिन हटाउन बाध्य पार्छ भनेर स्पष्ट तर्क राख्छन्।',
          },
          c: {
            en: 'Trap: Katrin opens with „Klingt auf dem Papier verlockend, klar“, which sounds like agreement before she pivots sharply with „Aber“.',
            ne: 'जाल: क्याट्रिनको „Klingt auf dem Papier verlockend, klar“ सुन्दा सहमति जस्तो लाग्छ, तर तुरुन्तै „Aber“ भनेर अस्वीकार गर्छिन्।',
          },
        },
        evidence: 'zwingt ein freier Tag die Teams eben dazu, überflüssige Routinen radikal zu entrümpeln',
        decodeNote: {
          en: 'Polite C2 openers („Klingt verlockend“, „Mag sein“) are almost always followed by „aber/allerdings“ — never mark „beide“ until the speaker finishes the turn.',
          ne: 'सुरुमा शिष्ट शब्द („Klingt verlockend“) आएपछि लगत्तै „aber“ आउँछ — पूरै वाक्य नसकिएसम्म „beide“ नलगाउनुहोस्।',
        },
      },
      {
        num: 2,
        format: 'match',
        prompt:
          'Die volle Wochenarbeitszeit lediglich auf vier längere Tage zu verteilen, verfehlt den eigentlichen Zweck des Modells.',
        options: [
          { key: 'a', label: 'a', text: 'Katrin (Person 1)' },
          { key: 'b', label: 'b', text: 'Lukas (Person 2)' },
          { key: 'c', label: 'c', text: 'beide' },
        ],
        answer: 'c',
        trapTag: {
          de: 'Implizite-Einigkeit-Falle',
          en: 'Hidden-consensus trap',
          ne: 'लुकेको सहमतिको जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: Katrin raises the 10-hour-day critique first („pure Augenwischerei“), so fast test-takers stop listening and pick only a.',
            ne: 'जाल: क्याट्रिनले पहिले यो कुरा उठाउँछिन्, त्यसैले धेरैले लुकासको जवाफ नकुरी a मात्र छान्छन्।',
          },
          b: {
            en: 'Wrong: Lukas does not hold this view alone — he is backing up Katrin’s exact point.',
            ne: 'गलत: यो लुकासको मात्र विचार होइन, उनले क्याट्रिनकै कुरामा पूर्ण सहमति जनाएका हुन्।',
          },
          c: {
            en: 'Correct: Katrin condemns compressing 40 hours into four 10-hour days, and Lukas backs her fully („Da bin ich hundertprozentig bei dir… Ohne echte Stundenreduktion ergibt das ganze Modell keinen Sinn“).',
            ne: 'सही: क्याट्रिनले १० घण्टे दिनको विरोध गर्छिन् र लुकासले „Da bin ich hundertprozentig bei dir“ भन्दै पूरा साथ दिन्छन्।',
          },
        },
        evidence: 'Da bin ich hundertprozentig bei dir. … Ohne echte Stundenreduktion ergibt das ganze Modell keinen Sinn.',
        decodeNote: {
          en: 'In Teil 2, always wait ONE extra turn after a strong opinion — the other speaker’s short reaction („Da bin ich bei dir“, „Eben“) flips a/b into c!',
          ne: 'Teil 2 मा एउटा कडा भनाइपछि अर्को वक्ताको छोटो प्रतिक्रिया पक्कै सुन्नुहोस् — त्यसैले a/b लाई c बनाइदिन्छ।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Anchor both voices', ne: '१. दुवै स्वर चिनौँ' },
        en: 'Lock in voice = letter (a = female/Person 1, b = male/Person 2) in the first 5 seconds so you never mix speakers mid-argument.',
        ne: 'सुरुकै ५ सेकेन्डमा कसको स्वर a र कसको b हो पक्का गर्नुहोस्, नत्र छिटो बहस हुँदा झुक्किन्छ।',
      },
      {
        label: { en: '2. Wait out the echo turn', ne: '२. अर्को जवाफ कुरौँ' },
        en: 'After someone states a view, always listen to the next 3 seconds: genuine agreement flips a/b to c, while „Zwar…, aber…“ cancels agreement.',
        ne: 'कसैले विचार राखेपछि अर्को ३ सेकेन्डको प्रतिक्रिया सुन्नुहोस् — सहमति भए c बन्छ, „aber“ आए रद्द हुन्छ।',
      },
      {
        label: { en: '3. Track silent views', ne: '३. नबोलिएको बुझौँ' },
        en: 'If Person 2 stays silent or changes the subject, that is NOT „beide“ — both must actively support the statement.',
        ne: 'अर्को मान्छे चुप लाग्यो वा विषय मोडिदियो भने त्यो „beide“ हुँदैन; दुवैले स्पष्ट समर्थन गर्नुपर्छ।',
      },
    ],
  },
  {
    teil: 3,
    title: 'Experteninterview',
    plays: 2,
    preReadSec: 30,
    transferMin: 3,
    directionsDe:
      'Sie hören ein Radiointerview mit dem Chronobiologen Prof. Dr. Henning Lindner über Schlafforschung und moderne Arbeitszeiten. Sie hören das Interview zweimal. Wählen Sie für jede Aufgabe die richtige Lösung a, b oder c.',
    scenario: {
      de: 'Wissenschaftsradio-Interview mit Prof. Dr. Henning Lindner über innere Uhren, Schlafmythen und digitale Schlaftracker.',
      en: 'Science-radio interview with chronobiologist Prof. Dr. Henning Lindner on body clocks, sleep myths, and sleep trackers.',
      ne: 'निद्रा अनुसन्धानकर्ता प्रो. हेनिङ लिन्डनरसँग शरीरको जैविक घडी र स्लिप ट्र्याकरबारे रेडियो इन्टरभ्यू।',
    },
    turns: [
      {
        speaker: 'Moderatorin',
        gender: 'female',
        de: 'Herr Professor Lindner, kaum ein Gesundheitsratgeber kommt ohne die goldene Regel aus: acht Stunden Schlaf pro Nacht, möglichst vor Mitternacht. Wie haltbar ist diese Vorgabe aus Sicht der Chronobiologie?',
        marks: [
          ['acht Stunden Schlaf pro Nacht', 'trap'],
        ],
      },
      {
        speaker: 'Prof. Lindner',
        gender: 'male',
        de: 'Das ist ein hartnäckiger Mythos, der mehr Unruhe stiftet, als er nützt. Der individuelle Bedarf schwankt genetisch enorm – manche Menschen sind nach sechseinhalb Stunden glockenwach, andere brauchen neun. Entscheidend für die Gesundheit ist weit weniger eine starre Stundenzahl als vielmehr die Frage, ob unser gesellschaftlicher Takt – also Schulbeginn und Schichtdienste – mit dem eigenen Chronotyp halbwegs vereinbar ist.',
        marks: [
          ['ein hartnäckiger Mythos', 'clue'],
          ['weit weniger eine starre Stundenzahl', 'clue'],
          ['ob unser gesellschaftlicher Takt – also Schulbeginn und Schichtdienste – mit dem eigenen Chronotyp halbwegs vereinbar ist', 'answer'],
        ],
      },
      {
        speaker: 'Moderatorin',
        gender: 'female',
        de: 'Viele versuchen heute, ihr Schlafverhalten per Smartwatch oder Ring selbst zu vermessen. Begrüßen Sie diese Datensammelei als Forscher?',
        marks: [
          ['per Smartwatch oder Ring', 'clue'],
        ],
      },
      {
        speaker: 'Prof. Lindner',
        gender: 'male',
        de: 'Die Geräte liefern für groß angelegte Bevölkerungsstudien durchaus faszinierende Datensätze – ich würde digitale Hilfsmittel also keineswegs pauschal verteufeln. Im privaten Schlafzimmer beobachte ich jedoch eine seltsame Entwicklung: Wer morgens erst eine App befragen muss, ob er sich erholt fühlt, hat das Problem eher verlagert als gelöst. In den Schlafambulanzen sehen wir immer häufiger Patienten, die vor lauter Angst vor einem schlechten Schlaf-Score erst recht wach liegen.',
        marks: [
          ['durchaus faszinierende Datensätze', 'trap'],
          ['keineswegs pauschal verteufeln', 'trap'],
          ['Wer morgens erst eine App befragen muss, ob er sich erholt fühlt, hat das Problem eher verlagert als gelöst.', 'clue'],
          ['vor lauter Angst vor einem schlechten Schlaf-Score erst recht wach liegen', 'answer'],
        ],
      },
    ],
    questions: [
      {
        num: 1,
        format: 'mc3',
        prompt: 'Was ist laut Prof. Lindner für gesunden Schlaf am wichtigsten?',
        options: [
          {
            key: 'a',
            text: 'Eine feste Schlafdauer von rund acht Stunden pro Nacht einzuhalten.',
          },
          {
            key: 'b',
            text: 'Dass tägliche Pflichten möglichst gut zum eigenen biologischen Rhythmus passen.',
          },
          {
            key: 'c',
            text: 'Genetische Unterschiede durch einen früheren Arbeitsbeginn auszugleichen.',
          },
        ],
        answer: 'b',
        trapTag: {
          de: '1:1-Wort- & Widerlegungs-Falle',
          en: 'Word-echo & debunked-myth trap',
          ne: 'शब्द दोहोरिएको र खण्डन गरिएको जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: „acht Stunden Schlaf“ appears verbatim in the host’s question, only for Prof. Lindner to dismiss it as „ein hartnäckiger Mythos“.',
            ne: 'जाल: „acht Stunden Schlaf“ प्रश्नकर्ताले भनेकी हुन्, तर प्रोफेसरले यसलाई सीधा मिथक भनेर खारेज गर्छन्।',
          },
          b: {
            en: 'Correct: he stresses that matching social schedules („gesellschaftlicher Takt“) to one’s body clock („Chronotyp“) matters far more than a fixed hour count.',
            ne: 'सही: निश्चित घण्टाभन्दा दैनिक कामको तालिका आफ्नो जैविक घडी (Chronotyp) सँग मिल्नु मुख्य कुरा हो भन्छन्।',
          },
          c: {
            en: 'Wrong: he mentions genetic variation and school/shift times, but never claims starting work earlier compensates for genetics.',
            ne: 'गलत: उनले आनुवंशिक फरक त भन्छन्, तर बिहान चाँडो काम थालेर त्यो मिल्छ कतै भनेका छैनन्।',
          },
        },
        evidence: 'ob unser gesellschaftlicher Takt – also Schulbeginn und Schichtdienste – mit dem eigenen Chronotyp halbwegs vereinbar ist',
        decodeNote: {
          en: 'In Teil 3 interviews, watch for the host planting a popular misconception that the expert immediately dismantles.',
          ne: 'Teil 3 को इन्टरभ्यूमा प्रश्नकर्ताले चलनचल्तीको गलत धारणा राख्छिन् र विशेषज्ञले तुरुन्त त्यसको खण्डन गर्छन्।',
        },
      },
      {
        num: 2,
        format: 'mc3',
        prompt: 'Wie bewertet Prof. Lindner die private Nutzung von Schlaftrackern?',
        options: [
          {
            key: 'a',
            text: 'Er empfiehlt sie ausdrücklich, da sie zuverlässige persönliche Diagnosen liefern.',
          },
          {
            key: 'b',
            text: 'Er lehnt digitale Gesundheitsgeräte generell ab, weil sie medizinisch wertlos seien.',
          },
          {
            key: 'c',
            text: 'Er warnt davor, dass die ständige Bewertung des eigenen Schlafs neuen Stress erzeugt.',
          },
        ],
        answer: 'c',
        trapTag: {
          de: 'Konzessions- & Nuancen-Falle',
          en: 'Concession & nuance trap',
          ne: 'आंशिक स्वीकार र सूक्ष्म अर्थको जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: he praises the data only for large population studies („großangelegte Bevölkerungsstudien“), not as personal diagnostic recommendations.',
            ne: 'जाल: उनले डेटाको तारिफ ठूला अनुसन्धानका लागि मात्र गरेका हुन्, व्यक्तिगत निदानको सिफारिस गरेका होइनन्।',
          },
          b: {
            en: 'Trap: extreme distortion — he explicitly says „ich würde digitale Hilfsmittel also keineswegs pauschal verteufeln“.',
            ne: 'जाल: अतिरञ्जना — उनले डिजिटल उपकरणलाई पूरै अस्वीकार गर्दिनँ भनेर स्पष्ट भनेका छन्।',
          },
          c: {
            en: 'Correct: he notes dryly that checking an app to feel rested backfires, and patients lie awake out of fear of a bad sleep score.',
            ne: 'सही: राम्रो स्लिप-स्कोर नआउने डरले झन् निद्रा बिग्रने र नयाँ तनाव बढ्ने चेतावनी दिन्छन्।',
          },
        },
        evidence: 'die vor lauter Angst vor einem schlechten Schlaf-Score erst recht wach liegen',
        decodeNote: {
          en: 'C2 experts rarely speak in black-and-white extremes: eliminate options with „ausdrücklich“ or „generell“ when the speaker balances „zwar/durchaus“ against „jedoch“.',
          ne: 'C2 का विशेषज्ञ कहिल्यै एकतर्फी बोल्दैनन्: „durchaus … jedoch“ आएपछि „ausdrücklich“ वा „generell“ जस्ता कडा विकल्प तुरुन्त काट्नुहोस्।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Split Pass 1 vs. Pass 2', ne: '१. पहिलो र दोस्रो सुनुवाइ बाँडौँ' },
        en: 'Teil 3 plays TWICE: on Play 1 mark your tentative pick and catch the contrast word („jedoch“, „weit weniger“); on Play 2 verify why the other two options fail.',
        ne: 'Teil 3 दुई पटक बज्छ: पहिलो पटकमा मुख्य मोड्ने शब्द समातेर अनुमान लगाउनुहोस्, दोस्रो पटकमा बाँकी २ विकल्प किन गलत छन् पक्का गर्नुहोस्।',
      },
      {
        label: { en: '2. Reject extreme words', ne: '२. अतिरञ्जित शब्द काटौँ' },
        en: 'Experts hedge their claims — options using „generell“, „völlig“, or „ausdrücklich“ are almost always C2 distortions of a nuanced remark.',
        ne: 'विशेषज्ञले सन्तुलित कुरा गर्छन् — „generell“ वा „ausdrücklich“ भएका विकल्प प्रायः अर्थ बंग्याउने जाल हुन्छन्।',
      },
      {
        label: { en: '3. Guard the 3-min transfer', ne: '३. ३ मिनेट सार्ने समय जोगाऔँ' },
        en: 'Right after Teil 3 ends, the 3-minute Antwortbogen transfer begins — transfer all 30 Hören boxes cleanly before double-checking doubtful items.',
        ne: 'Teil 3 सकिनासाथ ३ मिनेटको उत्तर सार्ने समय सुरु हुन्छ — पहिले सबै ३० बक्स सफासँग भर्नुहोस्।',
      },
    ],
  },
]

const lesen = [
  {
    teil: 1,
    title: 'Kommentar (10 Items)',
    suggestedMin: 25,
    directionsDe:
      'Lesen Sie den folgenden Kommentar aus einer Wochenzeitung. Wählen Sie für jede Aufgabe die richtige Lösung a, b, c oder d. Achten Sie besonders auf Ironie, Haltung und indirekte Kritik des Autors.',
    document: {
      docType: 'article',
      header: 'Die große Müdigkeit der Optimierer',
      subhead: 'Feuilleton-Kommentar · Warum ausgerechnet unsere Pausen inzwischen wie Projekte gemanagt werden',
      paragraphs: [
        {
          de: 'Man muss die beeindruckende Disziplin unserer Gegenwart fast bewundern: Kaum klingelt der Wecker um fünf Uhr dreißig, wird nicht etwa schlicht gefrühstückt, sondern eine sorgfältig kuratierte Morgenroutine abgearbeitet. Kaltdusche, zwölf Minuten geführte Atemübung, danach ein kurzer Blick auf die App, die mit einem grünen Häkchen bestätigt, dass man auch heute wieder vorbildlich achtsam gewesen ist.',
          marks: [
            ['beeindruckende Disziplin unserer Gegenwart fast bewundern', 'trap'],
            ['sorgfältig kuratierte Morgenroutine abgearbeitet', 'clue'],
            ['mit einem grünen Häkchen bestätigt, dass man auch heute wieder vorbildlich achtsam gewesen ist', 'answer'],
          ],
        },
        {
          de: 'Was einst als Gegenbewegung zur durchgetakteten Leistungsgesellschaft begann, hat deren Grammatik längst verinnerlicht. Selbst der Müßiggang braucht heute eine Rechtfertigung: Wer einfach nur aus dem Fenster schaut, wirkt verdächtig; wer dasselbe Verhalten hingegen als „kognitive Regeneration zur Steigerung der Kreativität“ verbucht, erntet anerkennendes Nicken. Erholung gilt nicht mehr als Selbstzweck, sondern als Wartungsintervall für die eigene Einsatzfähigkeit.',
          marks: [
            ['als Gegenbewegung zur durchgetakteten Leistungsgesellschaft begann', 'clue'],
            ['deren Grammatik längst verinnerlicht', 'answer'],
            ['Erholung gilt nicht mehr als Selbstzweck, sondern als Wartungsintervall', 'answer'],
          ],
        },
        {
          de: 'Besonders deutlich zeigt sich dieses Paradoxon am boomenden Markt für sogenannte Digital-Detox-Retreats. Gegen stolze Tagessätze darf man dort das Smartphone am Empfang abgeben, in minimalistischen Holzsuiten schweigen und abends zertifizierten Achtsamkeitscoaches lauschen. Dass ausgerechnet der zeitweilige Ausstieg aus der ständigen Erreichbarkeit zu einem hochpreisigen Statussymbol geworden ist, scheint die Anbieter ebenso wenig zu irritieren wie ihre Kundschaft.',
          marks: [
            ['Gegen stolze Tagessätze', 'clue'],
            ['Ausstieg aus der ständigen Erreichbarkeit zu einem hochpreisigen Statussymbol geworden ist', 'answer'],
            ['scheint die Anbieter ebenso wenig zu irritieren', 'clue'],
          ],
        },
        {
          de: 'Dabei wäre echte Entlastung erstaunlich unspektakulär – und vor allem kostenlos. Sie begänne dort, wo ein freier Nachmittag nichts bewirken, nichts optimieren und niemandem gemeldet werden muss. Solange wir jedoch selbst unsere Erschöpfung noch in Diagrammen vermessen, verwechseln wir geschäftige Selbstverwaltung mit Freiheit.',
          marks: [
            ['wäre echte Entlastung erstaunlich unspektakulär', 'clue'],
            ['verwechseln wir geschäftige Selbstverwaltung mit Freiheit', 'clue'],
          ],
        },
      ],
    },
    questions: [
      {
        num: 1,
        format: 'mc4',
        prompt: 'Was kritisiert der Autor im ersten und zweiten Absatz vor allem?',
        options: [
          {
            key: 'a',
            text: 'Dass zu wenige Menschen die Disziplin für regelmäßige Atemübungen aufbringen.',
          },
          {
            key: 'b',
            text: 'Dass moderne Freizeitangebote körperliche Bewegung völlig verdrängt haben.',
          },
          {
            key: 'c',
            text: 'Dass Entspannung und Achtsamkeit selbst dem Leistungs- und Messzwang unterworfen wurden.',
          },
          {
            key: 'd',
            text: 'Dass Arbeitgeber ihre Beschäftigten per App zur frühen Morgenroutine verpflichten.',
          },
        ],
        answer: 'c',
        trapTag: {
          de: 'Ironie- & Tonfall-Falle',
          en: 'Irony & tone trap',
          ne: 'व्यङ्ग्य र भावको जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: misreads the ironic opener „beeindruckende Disziplin … fast bewundern“ as sincere praise.',
            ne: 'जाल: „beeindruckende Disziplin fast bewundern“ भन्ने व्यङ्ग्यलाई साँचो प्रशंसा ठानेर झुक्किने जाल।',
          },
          b: {
            en: 'Wrong: physical exercise is never discussed or claimed to be replaced.',
            ne: 'गलत: शारीरिक व्यायाम हराएको कुरा लेखमा कतै छैन।',
          },
          c: {
            en: 'Correct: mindfulness gets checked off with a green tick and rest turns into a maintenance window („Wartungsintervall“) serving performance.',
            ne: 'सही: आराम र ध्यानलाई पनि हरियो टिक र कार्यक्षमता बढाउने मापनको उपकरण बनाइएकोमा लेखकको मुख्य आलोचना छ।',
          },
          d: {
            en: 'Wrong: the text portrays voluntary self-monitoring („geschäftige Selbstverwaltung“), not employer mandates.',
            ne: 'गलत: यो हाकिमको दबाब होइन, मान्छे आफैँले गरेको आत्म-नियन्त्रण हो।',
          },
        },
        evidence: 'Erholung gilt nicht mehr als Selbstzweck, sondern als Wartungsintervall für die eigene Einsatzfähigkeit.',
        decodeNote: {
          en: 'In Goethe C2 Lesen Teil 1, „fast bewundern“ + „abgearbeitet“ + „grünes Häkchen“ signals biting irony — always test the author’s verbs before trusting polite adjectives.',
          ne: 'C2 Lesen Teil 1 मा „fast bewundern“ सँगै „abgearbeitet“ जस्ता चिसो क्रिया आएपछि त्यो सीधा व्यङ्ग्य हो भनेर चिनिहाल्नुहोस्।',
        },
      },
      {
        num: 2,
        format: 'mc4',
        prompt: 'Welchen Widerspruch arbeitet der Autor am Beispiel der Digital-Detox-Retreats heraus?',
        options: [
          {
            key: 'a',
            text: 'Gerade der bewusste Verzicht auf digitale Hektik wird als teures Luxusprodukt vermarktet.',
          },
          {
            key: 'b',
            text: 'Die meisten Gäste halten das Handyverbot in den Anlagen ohnehin nicht durch.',
          },
          {
            key: 'c',
            text: 'Die Kurse werden überwiegend von schlecht ausgebildeten Laien geleitet.',
          },
          {
            key: 'd',
            text: 'Durch den Rückzug aufs Land entsteht mehr ökologischer Schaden als im Alltag.',
          },
        ],
        answer: 'a',
        trapTag: {
          de: 'Nicht-gesagt- & Klischee-Falle',
          en: 'Not-stated & cliché trap',
          ne: 'लेखमा नभएको अनुमानको जाल',
        },
        whyOptions: {
          a: {
            en: 'Correct: paying „stolze Tagessätze“ turns stepping away from constant availability into a „hochpreisiges Statussymbol“ — reproducing the very market logic it claims to flee.',
            ne: 'सही: महँगो शुल्क तिरेर फोन बन्द गर्ने विश्राम नै उच्च वर्गको „Statussymbol“ बनेको विरोधाभास लेखकले देखाएका छन्।',
          },
          b: {
            en: 'Wrong: plausible real-world cliché, but the text never claims guests cheat on the phone ban.',
            ne: 'गलत: व्यवहारमा यस्तो हुनसक्छ जस्तो लागे पनि लेखमा अतिथिले नियम तोड्छन् भनिएको छैन।',
          },
          c: {
            en: 'Trap: the text mentions „zertifizierte Achtsamkeitscoaches“ with subtle irony, not a claim that they are untrained laypeople.',
            ne: 'जाल: लेखमा „zertifizierte Achtsamkeitscoaches“ भनिएको छ, तालिम नभएका व्यक्ति भनिएको होइन।',
          },
          d: {
            en: 'Wrong: environmental impact is never mentioned anywhere in the commentary.',
            ne: 'गलत: वातावरणीय असरबारे लेखमा कुनै चर्चा छैन।',
          },
        },
        evidence: 'Dass ausgerechnet der zeitweilige Ausstieg aus der ständigen Erreichbarkeit zu einem hochpreisigen Statussymbol geworden ist',
        decodeNote: {
          en: 'C2 MC4 always includes one tempting real-world cliché (option b here) that sounds true outside the text — verify every claim strictly inside the paragraph.',
          ne: 'C2 को ४ विकल्पमध्ये एउटा बाहिरी दुनियाँमा सत्यजस्तो लाग्ने जाल हुन्छ — अनुच्छेदमा प्रमाण नभई कहिल्यै नछान्नुहोस्।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Read for stance first', ne: '१. लेखकको भाव चिनौँ' },
        en: 'Skim the headline, subhead, and final paragraph first so you know whether the author is ironic, skeptical, or advocating.',
        ne: 'पहिले शीर्षक, उपशीर्षक र अन्तिम अनुच्छेद सरर पढेर लेखक व्यङ्ग्यात्मक छन् कि समर्थक पक्का गर्नुहोस्।',
      },
      {
        label: { en: '2. Spot irony signals', ne: '२. व्यङ्ग्य संकेत समातौँ' },
        en: 'Watch quotation marks, exaggerations („fast bewundern“, „vorbildlich“), and cold verbs („abgearbeitet“, „verbucht“) — they invert literal meaning.',
        ne: 'उद्धरण चिन्ह, „fast bewundern“ वा „abgearbeitet“ जस्ता शब्दले सीधा अर्थ उल्ट्याउँछन् — सावधान रहनुहोस्।',
      },
      {
        label: { en: '3. Audit all 4 options', ne: '३. चारै विकल्प जाँचौँ' },
        en: 'Cross out options that bring in outside knowledge or overstate one sarcastic side remark into the author’s main thesis.',
        ne: 'बाहिरी ज्ञान मिसिएका वा सानो टिप्पणीलाई मुख्य तर्क बनाउने विकल्प काट्दै सही उत्तरमा पुग्नुहोस्।',
      },
    ],
  },
  {
    teil: 2,
    title: 'Aussagen zuordnen',
    suggestedMin: 20,
    directionsDe:
      'Lesen Sie die vier Abschnitte eines Feature-Artikels über das Konzept der „Schwammstadt“. Ordnen Sie jede Aussage dem genau passenden Abschnitt (a, b, c oder d) zu.',
    document: {
      docType: 'opinions',
      header: 'Feature: Wie Städte das Wasser zurückholen – Vier Abschnitte zur „Schwammstadt“',
      cards: [
        {
          key: 'a',
          title: 'Abschnitt a · Das Erbe der Kanalisation',
          meta: 'Stadtgeschichte & Infrastruktur',
          de: 'Über mehr als ein Jahrhundert verfolgte der europäische Städtebau ein einziges hydraulisches Dogma: Regenwasser galt als Störfaktor, der über versiegelte Flächen und unterirdische Rohre möglichst rasch abgeleitet werden musste. Erst die gehäuften Starkregenereignisse der letzten Dekade machten schmerzhaft sichtbar, dass selbst modernisierte Kanalsysteme bei punktuellen Wolkenbrüchen binnen Minuten an ihre physikalische Belastungsgrenze geraten.',
          marks: [
            ['möglichst rasch abgeleitet', 'clue'],
            ['gehäuften Starkregenereignisse', 'trap'],
            ['physikalische Belastungsgrenze', 'clue'],
          ],
        },
        {
          key: 'b',
          title: 'Abschnitt b · Kosten des Aufschubs',
          meta: 'Kommunalfinanzen',
          de: 'In vielen Rathäusern scheiterten Entsiegelungspläne lange an der kurzfristigen Haushaltslogik: Ein neuer Straßenbelag mit Versickerungsmulden belastet den laufenden Bauetat sofort, während die vermiedenen Hochwasserschäden erst Jahre später zu Buche schlagen. Wer diese Investition vertagt, zahlt jedoch doppelt – denn nachträgliche Sanierungen unterspülter Leitungen verschlingen ein Vielfaches der ursprünglichen Umbaukosten.',
          marks: [
            ['kurzfristigen Haushaltslogik', 'trap'],
            ['nachträgliche Sanierungen unterspülter Leitungen verschlingen ein Vielfaches', 'clue'],
          ],
        },
        {
          key: 'c',
          title: 'Abschnitt c · Druck aus der Privatwirtschaft',
          meta: 'Versicherer & Neubau',
          de: 'Bewegung kam in die lange träge Baupraxis bemerkenswerterweise weniger durch Appelle aus der Umweltpolitik als durch neue Auflagen der Gebäudeversicherer. Seit Policen in gefährdeten Quartieren empfindliche Risikoaufschläge oder gar Deckungsausschlüsse vorsehen, verlangen selbst renditeorientierte Projektentwickler von ihren Architekten Rückhaltebecken, begrünte Dächer und durchlässige Innenhöfe.',
          marks: [
            ['weniger durch Appelle aus der Umweltpolitik', 'clue'],
            ['durch neue Auflagen der Gebäudeversicherer', 'answer'],
            ['verlangen selbst renditeorientierte Projektentwickler', 'answer'],
          ],
        },
        {
          key: 'd',
          title: 'Abschnitt d · Kühlung im Hitzesommer',
          meta: 'Stadtklima & Energie',
          de: 'Wer die Schwammstadt bloß als Schutzwall gegen Überflutungen begreift, übersieht ihren zweiten Trumpf in trockenen Hitzemonaten. Das in Zisternen und Wurzelräumen gespeicherte Regenwasser versorgt Stadtbäume auch während langer Dürrephasen und verdunstet über begrünte Fassaden. Messreihen belegen, dass dicht bebaute Wohnblocks dadurch nachts um bis zu vier Grad abkühlen – was wiederum den Strombedarf für Klimaanlagen spürbar dämpft.',
          marks: [
            ['bloß als Schutzwall gegen Überflutungen', 'trap'],
            ['in trockenen Hitzemonaten', 'clue'],
            ['nachts um bis zu vier Grad abkühlen – was wiederum den Strombedarf für Klimaanlagen spürbar dämpft', 'answer'],
          ],
        },
      ],
    },
    questions: [
      {
        num: 1,
        format: 'match',
        prompt:
          'Wirtschaftlicher Druck von Versicherungsunternehmen hat Bauinvestoren stärker zum Umdenken bewegt als politische Forderungen.',
        options: [
          { key: 'a', label: 'a', text: 'Abschnitt a – Das Erbe der Kanalisation' },
          { key: 'b', label: 'b', text: 'Abschnitt b – Kosten des Aufschubs' },
          { key: 'c', label: 'c', text: 'Abschnitt c – Druck aus der Privatwirtschaft' },
          { key: 'd', label: 'd', text: 'Abschnitt d – Kühlung im Hitzesommer' },
        ],
        answer: 'c',
        trapTag: {
          de: 'Themen-Überlappungs-Falle',
          en: 'Topic-overlap trap',
          ne: 'उस्तै विषयको जाल',
        },
        whyOptions: {
          a: {
            en: 'Wrong: section a only explains why old drainage systems fail physically during cloudbursts.',
            ne: 'गलत: खण्ड a ले पुरानो ढल प्रणाली किन भरियो भन्ने भौतिक कारण मात्र बताउँछ।',
          },
          b: {
            en: 'Trap: section b talks about money and city hall budgets, tempting keyword scanners, but says nothing about insurance companies or private developers.',
            ne: 'जाल: खण्ड b मा बजेट र पैसाको कुरा भएकाले झुक्किन सकिन्छ, तर त्यहाँ बीमा कम्पनी वा निजी निर्माणकर्ता छैनन्।',
          },
          c: {
            en: 'Correct: „weniger durch Appelle aus der Umweltpolitik als durch neue Auflagen der Gebäudeversicherer“ directly pushes profit-driven developers to change designs.',
            ne: 'सही: वातावरणीय अपिलभन्दा बीमा कम्पनीका नयाँ सर्तले निजी डेभलपरलाई बदल्न बाध्य पारेको खण्ड c मा स्पष्ट छ।',
          },
          d: {
            en: 'Wrong: section d focuses on heat cooling and electricity savings, not insurance.',
            ne: 'गलत: खण्ड d ले गर्मीमा चिस्यान र बिजुली बचतको कुरा गर्छ।',
          },
        },
        evidence: 'weniger durch Appelle aus der Umweltpolitik als durch neue Auflagen der Gebäudeversicherer',
        decodeNote: {
          en: 'In Teil 2, two sections always share a broad theme (money here in b & c). Match the exact AGENT („Versicherer“ → „Projektentwickler“), not just the topic.',
          ne: 'Teil 2 मा दुई खण्डमा उस्तै विषय (पैसा/खर्च) आउँछ; विषय होइन, ठ्याक्कै कुन पक्षले काम गर्‍यो त्यो मिलाउनुहोस्।',
        },
      },
      {
        num: 2,
        format: 'match',
        prompt:
          'Gespeichertes Regenwasser hilft in heißen Phasen nicht nur der Vegetation, sondern senkt indirekt auch den Energieverbrauch in Gebäuden.',
        options: [
          { key: 'a', label: 'a', text: 'Abschnitt a – Das Erbe der Kanalisation' },
          { key: 'b', label: 'b', text: 'Abschnitt b – Kosten des Aufschubs' },
          { key: 'c', label: 'c', text: 'Abschnitt c – Druck aus der Privatwirtschaft' },
          { key: 'd', label: 'd', text: 'Abschnitt d – Kühlung im Hitzesommer' },
        ],
        answer: 'd',
        trapTag: {
          de: 'Ursache-Wirkung-Falle',
          en: 'Cause-and-effect trap',
          ne: 'कारण र परिणामको जाल',
        },
        whyOptions: {
          a: {
            en: 'Wrong: section a discusses rapid drainage and cloudbursts, not dry heat or energy.',
            ne: 'गलत: खण्ड a मा भारी वर्षा र ढलको कुरा छ, गर्मी र ऊर्जाको होइन।',
          },
          b: {
            en: 'Wrong: section b discusses repair bills for washed-out pipes, not electricity use.',
            ne: 'गलत: खण्ड b ले पाइप मर्मत खर्चको कुरा गर्छ, बिजुली खपतको होइन।',
          },
          c: {
            en: 'Trap: section c mentions „begrünte Dächer“ and „Rückhaltebecken“, which echoes vegetation and water storage, but says nothing about cooling or energy savings.',
            ne: 'जाल: खण्ड c मा हरित छत र पानी जम्मा गर्ने ट्याङ्की उल्लेख भए पनि ऊर्जा बचतबारे केही भनिएको छैन।',
          },
          d: {
            en: 'Correct: stored water feeds street trees during droughts and cools apartment blocks by up to 4 °C at night, reducing AC power demand („Strombedarf für Klimaanlagen spürbar dämpft“).',
            ne: 'सही: जम्मा पानीले बोटबिरुवालाई बचाउँछ र रातमा तापक्रम घटाएर एसीको बिजुली खपत कम गर्छ भन्ने खण्ड d मा छ।',
          },
        },
        evidence: 'nachts um bis zu vier Grad abkühlen – was wiederum den Strombedarf für Klimaanlagen spürbar dämpft',
        decodeNote: {
          en: 'When a statement has a two-part structure („nicht nur X, sondern auch Y“), the distractor card usually covers X while ONLY the right card proves Y.',
          ne: 'भनाइमा „nicht nur X, sondern auch Y“ आएमा जाल कार्डमा X मात्र हुन्छ, सही कार्डमा दुवै X र Y प्रमाणित हुन्छ।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Tag each section’s core angle', ne: '१. हरेक खण्डको मूल कोण टिपौँ' },
        en: 'Write a 2-word margin label for sections a–d (e.g., a = pipes, b = budgets, c = insurers, d = heat/energy) before tackling statements.',
        ne: 'प्रश्न हेर्नुअघि नै खण्ड a–d को छेउमा २ शब्दको सार लेख्नुहोस् (a = ढल, b = बजेट, c = बीमा, d = गर्मी/बिजुली)।',
      },
      {
        label: { en: '2. Verify the second half', ne: '२. पछिल्लो भाग पक्का गरौँ' },
        en: 'For statements with „nicht nur… sondern auch“ or comparisons („stärker als“), always verify the second clause — distractors fake only the first half.',
        ne: 'तुलना वा दुई-अंश भएका भनाइमा सधैँ दोस्रो भाग प्रमाणित गर्नुहोस् — जालमा पहिलो भाग मात्र मिल्छ।',
      },
      {
        label: { en: '3. Watch reused letters', ne: '३. अक्षर दोहोरिन सक्छ' },
        en: 'In Goethe C2 Lesen Teil 2, one section letter can be the correct answer for more than one statement — never eliminate a letter just because you already used it.',
        ne: 'C2 Teil 2 मा एउटै खण्डको अक्षर एकभन्दा बढी प्रश्नको उत्तर हुनसक्छ — पहिले प्रयोग भयो भन्दै नकाट्नुहोस्।',
      },
    ],
  },
  {
    teil: 3,
    title: 'Textrekonstruktion',
    suggestedMin: 25,
    directionsDe:
      'Lesen Sie die folgende Reportage über ein historisches Schallarchiv. Zwei Textabschnitte wurden entfernt. Entscheiden Sie, welcher der vier vorgegebenen Abschnitte (a–d) jeweils in Lücke [1] und Lücke [2] passt. Zwei Abschnitte bleiben übrig.',
    document: {
      docType: 'article',
      header: 'Das Gedächtnis aus Wachs und Schellack',
      subhead: 'Reportage aus einem akustischen Archiv, in dem Stimmen des 19. Jahrhunderts vor dem Verstummen bewahrt werden',
      paragraphs: [
        {
          de: 'Im zweiten Untergeschoss des Backsteinbaus herrscht eine kühle, leicht harzige Stille. Hinter schweren Stahltüren lagern in grauen Kartons mehr als dreißigtausend Phonographenwalzen aus dunklem Wachs – Aufnahmen von vergessenen Dialekten, Straßengesängen und Ansprachen aus der Zeit vor dem Ersten Weltkrieg. Wer eine dieser zerbrechlichen Rollen aus ihrer Filzhülle hebt, hält buchstäblich akustische Weltgeschichte zwischen zwei Fingern.',
          marks: [
            ['Phonographenwalzen aus dunklem Wachs', 'clue'],
            ['dieser zerbrechlichen Rollen', 'clue'],
          ],
        },
        {
          de: 'Abschnitt [1]',
        },
        {
          de: 'Dieses berührungslose Verfahren hat die Arbeit der Restauratoren grundlegend verändert. Statt bei jedem Abspielvorgang winzige Spuren aus der weichen Rille zu fräsen, entsteht nun ein hochauflösendes digitales Relief, aus dem sich selbst brüchige oder gesprungene Exemplare wieder hörbar machen lassen. Doch die technische Rettung wirft sogleich eine zweite, weniger sichtbare Frage auf.',
          marks: [
            ['Dieses berührungslose Verfahren', 'answer'],
            ['Statt bei jedem Abspielvorgang winzige Spuren aus der weichen Rille zu fräsen', 'clue'],
            ['eine zweite, weniger sichtbare Frage', 'clue'],
          ],
        },
        {
          de: 'Abschnitt [2]',
        },
        {
          de: 'Aus genau diesem Grund koppelt das Institut seine Digitalisierung heute fest an historische Feldforschung. Zu jeder Datei gehören inzwischen akribische Dossiers über Herkunft, Aufnahmeort und mögliche Rückgaberechte – damit die geretteten Klänge nicht erneut in der Anonymität verschwinden, sondern wieder Teil lebendiger Erinnerungskultur werden.',
          marks: [
            ['Aus genau diesem Grund', 'answer'],
            ['akribische Dossiers über Herkunft, Aufnahmeort und mögliche Rückgaberechte', 'clue'],
            ['nicht erneut in der Anonymität verschwinden', 'clue'],
          ],
        },
      ],
    },
    questions: [
      {
        num: 1,
        format: 'match',
        prompt: 'Welcher Textabschnitt passt nahtlos in Lücke [1]?',
        options: [
          {
            key: 'a',
            text: 'Denn was nützt eine kristallklare Audiodatei auf modernen Servern, wenn niemand mehr weiß, wer da vor hundert Jahren gesungen hat, unter welchen Umständen die Aufnahme entstand und welchen Gemeinschaften dieses kulturelle Erbe eigentlich gehört?',
          },
          {
            key: 'b',
            text: 'Jahrzehntelang wagten es die Archivare kaum, diese kostbaren Walzen überhaupt abzuspielen, weil jede mechanische Nadel das Material unwiderruflich abnutzte. Erst optische Laserscanner erlauben es heute, die feinen Rillen allein mit Licht abzutasten.',
          },
          {
            key: 'c',
            text: 'Auch die Nachfolger der Wachswalze – frühe Schellackplatten und spätere Magnetbänder – litten unter ähnlichen Lagerungsproblemen, weshalb das Gebäude bereits in den Siebzigerjahren eine aufwendige Klimaanlage erhielt.',
          },
          {
            key: 'd',
            text: 'Zugleich verzeichnete das angeschlossene Museum im vergangenen Jahr einen unerwarteten Besucheransturm, seit eine interaktive Hörstation Kinder und Jugendliche zum eigenen Experimentieren mit historischen Mikrofonen einlädt.',
          },
        ],
        answer: 'b',
        trapTag: {
          de: 'Rückbezugs- & Pronomen-Falle',
          en: 'Back-reference & pronoun trap',
          ne: 'अगाडि-पछाडि सन्दर्भ जोड्ने जाल',
        },
        whyOptions: {
          a: {
            en: 'Wrong here: asks the ethical/provenance question („eine zweite, weniger sichtbare Frage“) that belongs AFTER paragraph 2, in gap [2].',
            ne: 'गलत: यसले ऐतिहासिक स्रोत र स्वामित्वको „दोस्रो प्रश्न“ उठाउँछ, जुन खाली ठाउँ [2] मा मिल्छ।',
          },
          b: {
            en: 'Correct: „diese kostbaren Walzen“ hooks back to paragraph 1, and „optische Laserscanner … allein mit Licht abzutasten“ is the exact referent of „Dieses berührungslose Verfahren“ right after gap [1]!',
            ne: 'सही: „diese kostbaren Walzen“ ले पहिलो अनुच्छेदसँग जोड्छ र „Laserscanner … allein mit Licht“ ले ठ्याक्कै पछाडिको „Dieses berührungslose Verfahren“ लाई अर्थ दिन्छ।',
          },
          c: {
            en: 'Trap: echoes „Wachswalze“ and the building’s cool basement, but never introduces any „berührungsloses Verfahren“ — leaving the sentence after [1] dangling!',
            ne: 'जाल: „Wachswalze“ शब्द मिल्छ, तर यसमा कुनै नछोई स्क्यान गर्ने प्रविधि छैन, त्यसैले [1] पछिको „Dieses berührungslose Verfahren“ बेवारिसे हुन्छ।',
          },
          d: {
            en: 'Wrong: switches abruptly to museum visitors and youth workshops, breaking both preceding and following cohesion.',
            ne: 'गलत: अचानक संग्रहालयका आगन्तुकतिर विषय मोडिन्छ र अगाडि-पछाडि दुवैसँग मिल्दैन।',
          },
        },
        evidence: 'Dieses berührungslose Verfahren hat die Arbeit der Restauratoren grundlegend verändert.',
        decodeNote: {
          en: 'In Teil 3, always inspect the FIRST noun phrase AFTER the gap: „Dieses berührungslose Verfahren“ is a hard lock — only a paragraph introducing a contactless method can sit before it.',
          ne: 'Teil 3 मा खाली ठाउँपछिको पहिलो शब्द-समूह हेर्नुहोस्: „Dieses berührungslose Verfahren“ ले नछोई गर्ने प्रविधि भएको अनुच्छेद मात्र स्वीकार्छ।',
        },
      },
      {
        num: 2,
        format: 'match',
        prompt: 'Welcher Textabschnitt passt nahtlos in Lücke [2]?',
        options: [
          {
            key: 'a',
            text: 'Denn was nützt eine kristallklare Audiodatei auf modernen Servern, wenn niemand mehr weiß, wer da vor hundert Jahren gesungen hat, unter welchen Umständen die Aufnahme entstand und welchen Gemeinschaften dieses kulturelle Erbe eigentlich gehört?',
          },
          {
            key: 'b',
            text: 'Jahrzehntelang wagten es die Archivare kaum, diese kostbaren Walzen überhaupt abzuspielen, weil jede mechanische Nadel das Material unwiderruflich abnutzte. Erst optische Laserscanner erlauben es heute, die feinen Rillen allein mit Licht abzutasten.',
          },
          {
            key: 'c',
            text: 'Auch die Nachfolger der Wachswalze – frühe Schellackplatten und spätere Magnetbänder – litten unter ähnlichen Lagerungsproblemen, weshalb das Gebäude bereits in den Siebzigerjahren eine aufwendige Klimaanlage erhielt.',
          },
          {
            key: 'd',
            text: 'Zugleich verzeichnete das angeschlossene Museum im vergangenen Jahr einen unerwarteten Besucheransturm, seit eine interaktive Hörstation Kinder und Jugendliche zum eigenen Experimentieren mit historischen Mikrofonen einlädt.',
          },
        ],
        answer: 'a',
        trapTag: {
          de: 'Themen-Drift-Falle',
          en: 'Topic-drift distractor trap',
          ne: 'विषय भड्काउने जाल',
        },
        whyOptions: {
          a: {
            en: 'Correct: directly unpacks „eine zweite, weniger sichtbare Frage“ with a rhetorical question about identity, context, and ownership — which directly triggers „Aus genau diesem Grund … Herkunft, Aufnahmeort und mögliche Rückgaberechte“ in the closing paragraph.',
            ne: 'सही: अघिल्लो अनुच्छेदको „eine zweite Frage“ लाई ठ्याक्कै प्रश्नले खोल्छ र अन्तिम अनुच्छेदको „Aus genau diesem Grund … Herkunft und Rückgaberechte“ सँग पूर्ण जोडिन्छ।',
          },
          b: {
            en: 'Wrong: already belongs in gap [1] and talks about scanning mechanics, not provenance or restitution.',
            ne: 'गलत: यो [1] को उत्तर हो; यसले प्रविधिको कुरा गर्छ, ऐतिहासिक स्रोत र फिर्ताको अधिकार होइन।',
          },
          c: {
            en: 'Wrong: mentions older media formats and air conditioning — neither poses a „second question“ nor explains why dossiers on origin and return rights are needed.',
            ne: 'गलत: यसले एसी र पुराना टेपको कुरा गर्छ; यसले कुनै „दोस्रो प्रश्न“ उठाउँदैन।',
          },
          d: {
            en: 'Trap: sounds pleasant and museum-related, but fails to answer „eine zweite, weniger sichtbare Frage“ or motivate „Aus genau diesem Grund“.',
            ne: 'जाल: संग्रहालयसँग मिल्दो सुनिए पनि „eine zweite Frage“ र „Aus genau diesem Grund“ दुवैसँग जोडिँदैन।',
          },
        },
        evidence: 'Doch die technische Rettung wirft sogleich eine zweite, weniger sichtbare Frage auf. … Aus genau diesem Grund',
        decodeNote: {
          en: 'Test BOTH seams of every gap: the last sentence before the gap must open a hook („eine zweite Frage“), and the first sentence after it must close that exact hook („Aus genau diesem Grund“).',
          ne: 'हरेक खाली ठाउँको दुवै छेउ जाँच्नुहोस्: अगाडिको वाक्यले खोलेको प्रश्न र पछाडिको वाक्यले दिएको कारण ठ्याक्कै मिल्नुपर्छ।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Lock the two-sided seam', ne: '१. दुवै छेउको जोड मिलाऔँ' },
        en: 'Underline demonstrative hooks („Dieses Verfahren“, „Aus genau diesem Grund“, „eine zweite Frage“) right before and after each gap.',
        ne: 'खाली ठाउँको ठ्याक्कै अगाडि र पछाडि रहेका „Dieses…“, „Aus genau diesem Grund“ जस्ता जोड्ने शब्द रेखांकित गर्नुहोस्।',
      },
      {
        label: { en: '2. Ignore keyword echoes', ne: '२. शब्द दोहोरिएमा नझुक्किऔँ' },
        en: 'Distractor paragraphs deliberately repeat topic nouns („Wachswalze“, „Museum“) while breaking pronoun references or time sequence.',
        ne: 'जाल अनुच्छेदमा विषयका शब्द जानीजानी दोहोरिन्छन्, तर सर्वनाम र समयको क्रम भङ्ग हुन्छ।',
      },
      {
        label: { en: '3. Verify leftover snippets', ne: '३. बाँकी अंश पनि जाँचौँ' },
        en: 'Always confirm WHY the unused paragraphs cannot fit anywhere — if a leftover snippet still feels tempting, re-check your seam pronouns.',
        ne: 'बाँकी छोडिएका अंश किन कतै मिल्दैनन् पक्का गर्नुहोस् — कुनै बाँकी अंश अझै मिल्छ जस्तो लागे पुनः जाँच्नुहोस्।',
      },
    ],
  },
  {
    teil: 4,
    title: 'Kurztexte zuordnen',
    suggestedMin: 10,
    directionsDe:
      'Lesen Sie die vier Stellen- und Stipendienangebote (a–d) aus dem Kultur- und Medienbereich. Ordnen Sie den folgenden Aussagen jeweils das genau passende Angebot zu. Sie haben im Examen für 8 Aussagen nur ca. 10 Minuten Zeit.',
    document: {
      docType: 'ads',
      header: 'Stellen- und Stipendienangebote · Kultur, Medien & Wissenschaft',
      cards: [
        {
          key: 'a',
          title: 'Volontariat Wissenschaftsjournalismus',
          meta: 'Köln · Vollzeit · 24 Monate · Tarifvergütung',
          de: 'Unser öffentlich-rechtliches Hörfunk- und Podcast-Ressort sucht zum Herbst engagierte Nachwuchsredakteure. Vorausgesetzt werden ein abgeschlossenes Hochschulstudium (Master oder gleichwertig) sowie mindestens zwei veröffentlichte Hörproben. Präsenz im Kölner Funkhaus ist an vier Tagen pro Woche verbindlich; eine Unterkunft kann leider nicht gestellt werden.',
          marks: [
            ['abgeschlossenes Hochschulstudium (Master oder gleichwertig)', 'trap'],
            ['Präsenz im Kölner Funkhaus ist an vier Tagen pro Woche verbindlich', 'trap'],
            ['eine Unterkunft kann leider nicht gestellt werden', 'trap'],
          ],
        },
        {
          key: 'b',
          title: 'Projektkoordination Literaturfestival',
          meta: 'Leipzig · Teilzeit 60 % · befristet · hybrid',
          de: 'Für die Planung unserer Herbsttage suchen wir eine organisatorisch starke Persönlichkeit für Ablaufpläne, Gästebetreuung und Budgetkontrolle. Ein einschlägiges Studium ist keine Bedingung – Quereinsteiger mit nachweisbarer Erfahrung im Kultur- oder Veranstaltungsmanagement sind ausdrücklich willkommen. Kenntnisse einer slawischen Sprache sind wünschenswert, jedoch nicht zwingend. Bereitschaft zu Abend- und Wochenendterminen wird erwartet.',
          marks: [
            ['Ein einschlägiges Studium ist keine Bedingung – Quereinsteiger', 'answer'],
            ['Erfahrung im Kultur- oder Veranstaltungsmanagement', 'answer'],
            ['Kenntnisse einer slawischen Sprache sind wünschenswert, jedoch nicht zwingend', 'clue'],
          ],
        },
        {
          key: 'c',
          title: 'Aufenthaltsstipendium Übersetzungskritik',
          meta: 'Marbach · 6 Monate · 1.800 € mtl. + Atelier',
          de: 'Die Stiftung vergibt halbjährliche Stipendien an promovierte Literaturwissenschaftler oder bereits publizierende literarische Übersetzer. Neben der monatlichen Förderung steht ein kostenfreies Wohnatelier auf dem Campus bereit. Die Bewilligung ist an eine durchgängige Residenzpflicht vor Ort gebunden; Bewerbungen im laufenden Bachelorstudium können nicht berücksichtigt werden.',
          marks: [
            ['Neben der monatlichen Förderung steht ein kostenfreies Wohnatelier auf dem Campus bereit', 'answer'],
            ['durchgängige Residenzpflicht vor Ort gebunden', 'answer'],
            ['laufenden Bachelorstudium können nicht berücksichtigt werden', 'clue'],
          ],
        },
        {
          key: 'd',
          title: 'Freie Redaktionsassistenz Kultur',
          meta: 'Ortsunabhängig · Honorarbasis · flexibel',
          de: 'Für unser digitales Feuilleton vergeben wir laufend Recherche-, Korrektorats- und Rezensionsaufträge an freie Mitarbeiter. Ein akademischer Abschluss wird nicht verlangt, wohl aber mindestens drei publizierte Kulturkritiken als Arbeitsproben. Es handelt sich ausdrücklich um kein Angestelltenverhältnis; Arbeitsort und Zeiteinteilung bleiben Ihnen völlig überlassen.',
          marks: [
            ['Ein akademischer Abschluss wird nicht verlangt', 'trap'],
            ['mindestens drei publizierte Kulturkritiken als Arbeitsproben', 'trap'],
            ['Arbeitsort und Zeiteinteilung bleiben Ihnen völlig überlassen', 'trap'],
          ],
        },
      ],
    },
    questions: [
      {
        num: 1,
        format: 'match',
        prompt:
          'Welches Angebot richtet sich ausdrücklich auch an Bewerber ohne fachspezifisches Studium, sofern sie Praxis in der Organisation von Veranstaltungen mitbringen?',
        options: [
          { key: 'a', label: 'a', text: 'a – Volontariat Wissenschaftsjournalismus' },
          { key: 'b', label: 'b', text: 'b – Projektkoordination Literaturfestival' },
          { key: 'c', label: 'c', text: 'c – Aufenthaltsstipendium Übersetzungskritik' },
          { key: 'd', label: 'd', text: 'd – Freie Redaktionsassistenz Kultur' },
        ],
        answer: 'b',
        trapTag: {
          de: 'Teiltreffer- & Bedingungs-Falle',
          en: 'Half-match & condition trap',
          ne: 'आधा मिल्ने र सर्तको जाल',
        },
        whyOptions: {
          a: {
            en: 'Wrong: strictly requires a completed Master’s degree („abgeschlossenes Hochschulstudium“).',
            ne: 'गलत: यसमा स्नातकोत्तर डिग्री अनिवार्य चाहिन्छ।',
          },
          b: {
            en: 'Correct: explicitly welcomes career changers without a specialist degree („kein einschlägiges Studium … Quereinsteiger“) who bring event-management experience.',
            ne: 'सही: सम्बन्धित विषयको डिग्री अनिवार्य छैन र कार्यक्रम व्यवस्थापनको अनुभव भएका „Quereinsteiger“ लाई स्वागत गरिएको छ।',
          },
          c: {
            en: 'Wrong: targets PhD holders or published literary translators, not event organizers.',
            ne: 'गलत: यसमा पीएचडी वा प्रकाशित साहित्यिक अनुवादक मात्र मागिएको छ।',
          },
          d: {
            en: 'Trap: card d also says „Ein akademischer Abschluss wird nicht verlangt“, but demands three published reviews instead of event-organization experience.',
            ne: 'जाल: कार्ड d मा पनि डिग्री चाहिँदैन भनिएको छ, तर त्यहाँ कार्यक्रम अनुभव होइन ३ प्रकाशित समीक्षा चाहिन्छ।',
          },
        },
        evidence: 'Ein einschlägiges Studium ist keine Bedingung – Quereinsteiger mit nachweisbarer Erfahrung im Kultur- oder Veranstaltungsmanagement',
        decodeNote: {
          en: 'In Teil 4’s 10-minute sprint, two cards almost always share Criterion 1 (no degree here in b & d) — check Criterion 2 immediately before bubbling!',
          ne: 'Teil 4 को १० मिनेटको दौडमा दुई कार्डमा पहिलो सर्त मिल्छ — बक्स भर्नुअघि दोस्रो सर्त तुरुन्त जाँच्नुहोस्।',
        },
      },
      {
        num: 2,
        format: 'match',
        prompt:
          'Bei welchem Angebot sind finanzielle Förderung und Wohnmöglichkeit direkt an die dauerhafte Anwesenheit am Standort geknüpft?',
        options: [
          { key: 'a', label: 'a', text: 'a – Volontariat Wissenschaftsjournalismus' },
          { key: 'b', label: 'b', text: 'b – Projektkoordination Literaturfestival' },
          { key: 'c', label: 'c', text: 'c – Aufenthaltsstipendium Übersetzungskritik' },
          { key: 'd', label: 'd', text: 'd – Freie Redaktionsassistenz Kultur' },
        ],
        answer: 'c',
        trapTag: {
          de: 'Gegenteil- & Verneinungs-Falle',
          en: 'Negation & opposite-rule trap',
          ne: 'नकार र उल्टो नियमको जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: mentions Cologne presence and pay, plus the word „Unterkunft“, but explicitly negates it („kann leider nicht gestellt werden“).',
            ne: 'जाल: „Unterkunft“ शब्द देखिए पनि „nicht gestellt werden“ भनेर बासस्थान नदिने स्पष्ट भनिएको छ।',
          },
          b: {
            en: 'Wrong: hybrid work in Leipzig with no housing or grant mentioned.',
            ne: 'गलत: हाइब्रिड काम हो र बासस्थान वा छात्रवृत्ति छैन।',
          },
          c: {
            en: 'Correct: combines a €1,800 monthly grant + free campus studio apartment („kostenfreies Wohnatelier“) strictly tied to continuous on-site residency („durchgängige Residenzpflicht“).',
            ne: 'सही: मासिक अनुदान र निःशुल्क „Wohnatelier“ दुवै स्थानमै बस्नुपर्ने „Residenzpflicht“ सर्तमा जोडिएको छ।',
          },
          d: {
            en: 'Wrong: completely location-independent („ortsunabhängig“) with freelance fees only.',
            ne: 'गलत: जहाँबाट पनि काम गर्न मिल्ने „ortsunabhängig“ हो र बासस्थान छैन।',
          },
        },
        evidence: 'Neben der monatlichen Förderung steht ein kostenfreies Wohnatelier auf dem Campus bereit. Die Bewilligung ist an eine durchgängige Residenzpflicht vor Ort gebunden',
        decodeNote: {
          en: 'Scanning only for the noun „Unterkunft“ lands straight in trap a — always check the final verb („nicht gestellt werden“) when scanning fast.',
          ne: 'छिटो स्क्यान गर्दा „Unterkunft“ शब्द मात्र हेरेर a नलगाउनुहोस् — वाक्यको अन्तिम क्रिया सकारात्मक छ कि नकारात्मक पक्का गर्नुहोस्।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Budget 10 min hard', ne: '१. ठीक १० मिनेट छुट्याऔँ' },
        en: 'Teil 4 is a speed-precision test (~75 seconds per item): read the statement first, extract its TWO hard conditions, then scan the cards.',
        ne: 'Teil 4 गति र सटीकताको जाँच हो: पहिले भनाइ पढेर दुई मुख्य सर्त टिप्नुहोस्, अनि कार्डमा खोज्नुहोस्।',
      },
      {
        label: { en: '2. Split „wünschenswert“ vs. „zwingend“', ne: '२. ऐच्छिक र अनिवार्य छुट्याऔँ' },
        en: 'Distinguish soft wishes („wünschenswert“, „von Vorteil“) from hard gates („verbindlich“, „vorausgesetzt“, „nicht berücksichtigt“).',
        ne: '„wünschenswert“ (भए राम्रो) र „verbindlich / vorausgesetzt“ (अनिवार्य) बीचको फरक सधैँ छुट्याउनुहोस्।',
      },
      {
        label: { en: '3. Check final negations', ne: '३. अन्त्यको नकार जाँचौँ' },
        en: 'Never stop at a matching noun („Unterkunft“, „Studium“) — glance at the verb at the end of the clause to be sure it is not negated.',
        ne: 'मिल्ने शब्द देख्नेबित्तिकै नरोकिनुहोस् — वाक्यको अन्त्यमा „nicht“ वा „kein“ छ कि हेरेर मात्र चिन्ह लगाउनुहोस्।',
      },
    ],
  },
]

const schreiben = [
  {
    teil: 1,
    title: 'Textüberarbeitung',
    taskType: 'paraphrase',
    suggestedMin: 20,
    pointsLabel: '20 / 100 Pkt.',
    directionsDe:
      'In der Prüfung überarbeiten Sie 10 markierte Textstellen eines vorgegebenen Artikels mithilfe fester Vorgabewörter, ohne den Sinn zu verändern (20 Punkte, ca. 20 Minuten). Trainieren Sie hier 4 typische C2-Umformungen rund um die städtische Verkehrswende.',
    passages: [
      {
        num: 1,
        original:
          'Weil die Mieten in den Innenstädten seit Jahren unaufhörlich steigen, ziehen immer mehr junge Familien an den Stadtrand.',
        marks: [
          ['Weil', 'clue'],
          ['die Mieten in den Innenstädten seit Jahren unaufhörlich steigen', 'answer'],
          ['immer mehr junge Familien', 'trap'],
        ],
        cueWord: 'angesichts',
        model:
          'Angesichts der seit Jahren unaufhörlich steigenden Mieten in den Innenstädten ziehen immer mehr junge Familien an den Stadtrand.',
        why: {
          en: 'Turns the „weil“-clause into a high-register prepositional phrase: „angesichts“ takes the Genitiv plural („der … steigenden Mieten“), and the adverbs „seit Jahren unaufhörlich“ must stay intact as part of the participle modifier.',
          ne: '„Weil“ वाक्यलाई „angesichts + Genitiv“ मा बदलिन्छ; „seit Jahren unaufhörlich“ जस्तो विवरण नछुटाई „der … steigenden Mieten“ सँग मिलाएर राख्नुपर्छ।',
        },
      },
      {
        num: 2,
        original:
          'Der deutliche Rückgang der Unfallzahlen ist vor allem dadurch entstanden, dass das Tempo im gesamten Viertel auf dreißig Stundenkilometer begrenzt wurde.',
        marks: [
          ['vor allem', 'clue'],
          ['dadurch entstanden, dass', 'trap'],
          ['das Tempo im gesamten Viertel auf dreißig Stundenkilometer begrenzt wurde', 'answer'],
        ],
        cueWord: 'zurückzuführen',
        model:
          'Der deutliche Rückgang der Unfallzahlen ist vor allem auf die Begrenzung des Tempos auf dreißig Stundenkilometer im gesamten Viertel zurückzuführen.',
        why: {
          en: 'Replaces „dadurch entstanden, dass“ with the fixed academic frame „auf (+ Akk.) … zurückzuführen sein“, turning the passive verb „begrenzt wurde“ into „die Begrenzung des Tempos“ without losing „vor allem“ or „30 km/h“.',
          ne: '„dadurch entstanden, dass“ लाई „auf + Akkusativ … zurückzuführen sein“ ढाँचामा लगिन्छ र „begrenzt wurde“ लाई „die Begrenzung des Tempos“ बनाउँदा „vor allem“ र „30 km/h“ जस्ता सबै विवरण सुरक्षित रहन्छन्।',
        },
      },
      {
        num: 3,
        original:
          'Obwohl der Einzelhandel zunächst heftige Umsatzeinbußen befürchtet hatte, belebte die verkehrsberuhigte Zone das Geschäft spürbar.',
        marks: [
          ['Obwohl', 'clue'],
          ['zunächst heftige Umsatzeinbußen befürchtet hatte', 'answer'],
          ['belebte die verkehrsberuhigte Zone das Geschäft spürbar', 'trap'],
        ],
        cueWord: 'entgegen',
        model:
          'Entgegen den anfänglichen Befürchtungen des Einzelhandels vor heftigen Umsatzeinbußen belebte die verkehrsberuhigte Zone das Geschäft spürbar.',
        why: {
          en: 'Converts the concessive „obwohl“-clause into „entgegen“ + Dativ („den anfänglichen Befürchtungen des Einzelhandels“), keeping the time cue („zunächst“ → „anfänglichen“) and the object („vor heftigen Umsatzeinbußen“).',
          ne: '„Obwohl“ वाक्यलाई „entgegen + Dativ“ मा बदल्दा „zunächst“ लाई „anfänglichen“ बनाएर „den anfänglichen Befürchtungen des Einzelhandels vor heftigen Umsatzeinbußen“ लेख्दा पूरा अर्थ जोगिन्छ।',
        },
      },
      {
        num: 4,
        original:
          'Zwar profitieren Pendler von dichteren Takten, doch längere Umsteigezeiten am Stadtrand lassen sich vorerst nicht vermeiden.',
        marks: [
          ['Zwar profitieren Pendler', 'clue'],
          ['längere Umsteigezeiten am Stadtrand', 'clue'],
          ['lassen sich vorerst nicht vermeiden', 'answer'],
        ],
        cueWord: 'in Kauf nehmen',
        model:
          'Zwar profitieren Pendler von dichteren Takten, doch müssen sie vorerst längere Umsteigezeiten am Stadtrand in Kauf nehmen.',
        why: {
          en: 'Shifts from the passive-like „lassen sich nicht vermeiden“ to an active subject („sie“ = Pendler) + „müssen … in Kauf nehmen“, keeping the exact „zwar … doch“ contrast and the time limit „vorerst“.',
          ne: 'निष्क्रिय „lassen sich nicht vermeiden“ लाई सक्रिय „müssen sie … in Kauf nehmen“ मा लग्दा „Zwar … doch“ को तुलना र „vorerst“ भन्ने समय-सीमा ठ्याक्कै कायम रहन्छ।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Keep 100% of nuances', ne: '१. एउटै विवरण नछुटाऔँ' },
        en: 'Before writing, circle every modifier („vor allem“, „zunächst“, „vorerst“) — dropping a single hedge word costs half the points on a C2 paraphrase.',
        ne: 'लेख्नुअघि „vor allem“, „zunächst“, „vorerst“ जस्ता सूक्ष्म शब्दमा गोलो लगाउनुहोस् — एक शब्द छुटे पनि आधा अंक काटिन्छ।',
      },
      {
        label: { en: '2. Lock case & preposition', ne: '२. कारक र प्रीपोजिसन जाँचौँ' },
        en: 'Check the exact case required by the cue word („angesichts“ + Gen., „entgegen“ + Dat., „zurückzuführen auf“ + Akk.) before rebuilding the sentence.',
        ne: 'दिइएको शब्दले कुन कारक लिन्छ („angesichts“ + Gen., „entgegen“ + Dat.) पहिले पक्का गरेर मात्र वाक्य बनाउनुहोस्।',
      },
      {
        label: { en: '3. Stop at 20 minutes', ne: '३. २० मिनेटमा रोकिऔँ' },
        en: 'Teil 1 is worth 20 points while Teil 2 carries 80 points — never burn Teil 2’s 60-minute essay budget polishing a single tricky paraphrase.',
        ne: 'Teil 1 जम्मा २० अंकको हो र Teil 2 ८० अंकको — एउटा गाह्रो वाक्यमा अल्झिएर निबन्धको ६० मिनेट नघटाउनुहोस्।',
      },
    ],
  },
  {
    teil: 2,
    title: 'Aufsatz / Literatur',
    taskType: 'free',
    suggestedMin: 60,
    targetWords: 350,
    minWordsKillSwitch: 175,
    pointsLabel: '80 / 100 Pkt.',
    register: 'neutral',
    directionsDe:
      'Im Modul Schreiben Teil 2 wählen Sie zwischen zwei allgemeinen Aufsatzthemen oder zwei literarischen Themen (zu den jährlich mit der LMU München festgelegten Werken). Schreiben Sie einen klar gegliederten, stilistisch anspruchsvollen Aufsatz von etwa 350 Wörtern zum Thema: „Ehrenamt: Gesellschaftlicher Kitt oder bequemer Ersatz für staatliche Verantwortung?“',
    bullets: [
      {
        de: 'Erläutern Sie, welche Rolle bürgerschaftliches Engagement heute in sozialen, kulturellen oder ökologischen Bereichen spielt.',
        en: 'Explain what role voluntary civic engagement plays today in social, cultural, or ecological areas.',
        ne: 'आज सामाजिक, सांस्कृतिक वा वातावरणीय क्षेत्रमा स्वयंसेवाको भूमिका कस्तो छ स्पष्ट पार्नुहोस्।',
      },
      {
        de: 'Wägen Sie ab, wo das Ehrenamt staatliche Strukturen sinnvoll ergänzt und wo es problematisch wird, weil Kernaufgaben ausgelagert werden.',
        en: 'Weigh where volunteering usefully complements state structures and where it becomes problematic because core public duties are offloaded.',
        ne: 'स्वयंसेवाले राज्यको कामलाई कहाँ राम्रोसँग सघाउँछ र कहाँ राज्यको मुख्य दायित्व पन्छाउने समस्या बन्छ तुलना गर्नुहोस्।',
      },
      {
        de: 'Gehen Sie auf die Rahmenbedingungen ein, die Engagierte brauchen (z. B. Zeit, Anerkennung, Verlässlichkeit), und benennen Sie Risiken der Überlastung.',
        en: 'Address the conditions volunteers need (e.g., time, recognition, reliability) and point out risks of burnout or overload.',
        ne: 'स्वयंसेवकलाई चाहिने अनुकूल वातावरण (समय, सम्मान, स्थायित्व) र अत्यधिक भारको जोखिमबारे लेख्नुहोस्।',
      },
      {
        de: 'Formulieren Sie eine differenzierte eigene Position zur künftigen Arbeitsteilung zwischen Staat und Zivilgesellschaft.',
        en: 'Formulate a nuanced personal position on the future division of labor between the state and civil society.',
        ne: 'भविष्यमा राज्य र नागरिक समाजबीचको जिम्मेवारी बाँडफाँडबारे आफ्नो सन्तुलित धारणा राख्नुहोस्।',
      },
    ],
    rubric: [
      {
        criterion: 'Aufgabenerfüllung & Inhalt',
        en: 'All 4 prompt dimensions developed with depth, concrete examples, and an independent, nuanced argument (~350 words).',
        ne: 'चारै बुँदामा गहिरो विश्लेषण, ठोस उदाहरण र आफ्नै सन्तुलित तर्क (~३५० शब्द)।',
      },
      {
        criterion: 'Textaufbau & Kohärenz',
        en: 'Seamless paragraph transitions, sharp thesis progression, and clear balance between concession and counterpoint.',
        ne: 'अनुच्छेदबीच स्वाभाविक प्रवाह, स्पष्ट तर्क-क्रम र पक्ष–विपक्षको सन्तुलन।',
      },
      {
        criterion: 'Ausdruck & Stil',
        en: 'Exact high-register vocabulary, varied sentence rhythm, idiom precision, and zero informal filler.',
        ne: 'सटीक उच्च-स्तरीय शब्दभण्डार, विविध वाक्य संरचना र अनौपचारिक शब्दको पूर्ण अभाव।',
      },
      {
        criterion: 'Korrektheit',
        en: 'Near-error-free grammar, punctuation, case control, and smooth use of complex clauses and passive alternatives.',
        ne: 'व्याकरण, विरामचिन्ह, कारक र जटिल वाक्य संरचनामा लगभग त्रुटिरहित शुद्धता।',
      },
    ],
    model100: {
      score: '100 / 100',
      text: `Ohne die Millionen Menschen, die sich abends bei der freiwilligen Feuerwehr bereithalten, in Sportvereinen Jugendmannschaften trainieren, lokale Reparaturcafés betreiben oder Geflüchtete bei Behördengängen begleiten, verlöre das gesellschaftliche Gefüge in Deutschland rasch an Zusammenhalt. Das Ehrenamt stiftet nicht nur unmittelbare praktische Hilfe, sondern schafft jene alltägliche Vertrautheit zwischen unterschiedlichen Generationen und Lebenswelten, die kein noch so gut ausgestatteter Verwaltungsapparat allein hervorbringen könnte. Gerade in Zeiten politischer Polarisierung wirken Vereine, Umweltinitiativen und Nachbarschaftsprojekte zudem als unverzichtbare Schulen demokratischer Verständigung, in denen Kompromisse im Kleinen eingeübt werden.

Gleichwohl darf das berechtigte Lob für bürgerschaftliches Engagement nicht darüber hinwegtäuschen, dass die Grenze zwischen sinnvoller Ergänzung und schleichender Ersatzfunktion zunehmend verschwimmt. Unproblematisch, ja unverzichtbar bleibt freiwilliger Einsatz dort, wo er kulturelle Vielfalt, ökologische Initiativen, Nachbarschaftshilfe oder demokratische Teilhabe bereichert. Bedenklich wird er hingegen, sobald Kommunen und Länder eine chronische Sparpolitik mit dem stillschweigenden Hinweis auf engagierte Bürger abfedern. Wenn Lebensmittelausgaben faktisch Lücken der Grundsicherung schließen, ehrenamtliche Lesepaten den akuten Lehrkräftemangel kaschieren oder marode Schulbibliotheken allein von Elternvereinen am Leben gehalten werden, verkommt das Ehrenamt zum kostengünstigen Lückenbüßer für versäumte Daseinsvorsorge.

Hinzu kommt, dass freiwilliges Engagement keineswegs voraussetzungslos gedeiht. Wer über Jahre hinweg verlässlich Verantwortung übernehmen soll, benötigt planbare Zeitfenster, einen unbürokratischen Versicherungsschutz, transparente Förderverfahren und vor allem ernsthafte Wertschätzung, die über wohlfeile Sonntagsreden hinausgeht. Gerade in kleineren Vereinen und ländlichen Initiativen lasten Kassenführung, Datenschutzauflagen, Förderanträge und persönliche Haftungsfragen immer häufiger auf denselben wenigen Schultern. Zugleich fehlt vielen Berufstätigen und jungen Familien im verdichteten Arbeitsalltag schlicht der zeitliche Spielraum für langfristige Bindungen. Bleibt diese strukturelle Überforderung unbeantwortet, droht ein schleichender Rückzug genau jener Aktiven, auf deren Verlässlichkeit ganze Stadtteile bauen.

Für die Zukunft bedarf es daher einer klaren, redlichen Arbeitsteilung zwischen Staat und Zivilgesellschaft. Aufgaben der elementaren Grundversorgung – von der Pflege über die schulische Bildung bis zur Armutsbekämpfung – gehören unmissverständlich in professionelle, auskömmlich finanzierte öffentliche Hände. Flankierend sollte der Staat Engagierte durch bezahlte Freistellungen, professionelle Beratungsstellen und vereinfachte Abrechnungsregeln entlasten. Nur wenn das öffentliche Fundament verlässlich gesichert bleibt, behält das Ehrenamt seine eigentliche Stärke: nicht als Notnagel einer überforderten Verwaltung, sondern als freier, kreativer Raum gelebter Solidarität.`,
      marks: [
        ['verlöre das gesellschaftliche Gefüge in Deutschland rasch an Zusammenhalt', 'clue'],
        ['Gleichwohl darf das berechtigte Lob', 'answer'],
        ['Grenze zwischen sinnvoller Ergänzung und schleichender Ersatzfunktion zunehmend verschwimmt', 'answer'],
        ['kostengünstigen Lückenbüßer für versäumte Daseinsvorsorge', 'answer'],
        ['über wohlfeile Sonntagsreden hinausgeht', 'clue'],
        ['Für die Zukunft bedarf es daher einer klaren, redlichen Arbeitsteilung', 'answer'],
        ['nicht als Notnagel einer überforderten Verwaltung, sondern als freier, kreativer Raum gelebter Solidarität', 'clue'],
      ],
      why: {
        en: 'Hits ~350 words with razor-sharp structure: opens with concrete examples + Konjunktiv II („verlöre“), pivots cleanly with „Gleichwohl“, nails the core tension („Ergänzung vs. Ersatzfunktion“), explores structural burnout and realistic remedies, and closes with a memorable, balanced thesis.',
        ne: 'ठ्याक्कै ~३५० शब्दमा बलियो संरचना: ठोस उदाहरण र Konjunktiv II („verlöre“) बाट सुरु गरी „Gleichwohl“ ले सूक्ष्म आलोचना खोल्छ, संरचनागत भार र समाधान जोडेर दमदार निष्कर्षमा टुङ्गिन्छ।',
      },
    },
    model65: {
      score: '65 / 100',
      text: `In unserer heutigen Gesellschaft ist das Ehrenamt wirklich sehr wichtig. Viele Menschen arbeiten in ihrer Freizeit umsonst, zum Beispiel bei der Feuerwehr, im Sportverein oder in der Nachbarschaft. Dadurch helfen sie anderen Leuten und das ist natürlich eine super Sache für den Zusammenhalt.

Aber es gibt auch Probleme mit diesem Thema. Manchmal hat man das Gefühl, dass der Staat einfach Geld sparen will und hofft, dass freiwillige Helfer die Arbeit schon irgendwie machen. Das finde ich nicht richtig, weil der Staat eigentlich für Bildung und soziale Hilfe zuständig ist. Außerdem haben viele Leute heute gar nicht mehr so viel Zeit, weil sie im Beruf viel Stress haben und sich auch um ihre Familie kümmern müssen. Wenn zu wenige mitmachen, bekommen die wenigen Aktiven zu viel Druck und hören am Ende ganz auf. Deshalb muss man ihnen besser danken und sie unterstützen.

Meiner Meinung nach sollte es auch in Zukunft viele Ehrenämter geben, weil man dadurch neue Menschen kennenlernt und etwas Gutes tut. Trotzdem muss die Regierung ihre eigenen Aufgaben selber bezahlen und darf nicht alles auf die Bürger abwälzen. Wenn beide Seiten gut zusammenarbeiten, dann klappt es am besten für alle.`,
      marks: [
        ['wirklich sehr wichtig', 'trap'],
        ['eine super Sache', 'trap'],
        ['Aber es gibt auch Probleme mit diesem Thema.', 'trap'],
        ['dass der Staat einfach Geld sparen will', 'clue'],
        ['bekommen die wenigen Aktiven zu viel Druck', 'clue'],
        ['Deshalb muss man ihnen besser danken', 'trap'],
        ['dann klappt es am besten für alle.', 'trap'],
      ],
      why: {
        en: 'Covers the main ideas (passes ~65%), but drops major points at C2: only ~190 words (far short of ~350w), B1-level informal phrasing („super Sache“, „klappt es“), repetitive simple connectors („Aber“, „Außerdem“, „Deshalb“), and shallow closing without analytical precision.',
        ne: 'मुख्य विचार समेटेकाले करिब ६५% मा पास त हुन्छ, तर C2 मा धेरै अंक काटिन्छ: शब्द संख्या कम (~१९०), अनौपचारिक भाषा („super Sache“, „klappt es“), सामान्य जोड्ने शब्द र सतही निष्कर्ष।',
      },
    },
    protocol: [
      {
        label: { en: '1. Spend 8 min on a 4-block outline', ne: '१. ८ मिनेटमा ४ खण्डको खाका' },
        en: 'Pick your topic fast (essay vs. set book) and map 4 clear paragraphs (~85–90 words each) so your argument stays sharp and hits ~350 words effortlessly.',
        ne: 'सुरुमै निबन्ध वा पुस्तक छानेर ४ अनुच्छेद (~८५–९० शब्द प्रत्येक) को खाका बनाउनुहोस् — यसले तर्क तिखो र शब्द ~३५० पुर्‍याउँछ।',
      },
      {
        label: { en: '2. Upgrade verbs & pivots', ne: '२. क्रिया र जोड्ने शब्द उकासौँ' },
        en: 'Replace B1 pivots („Aber“, „Außerdem“) with C2 discourse pivots („Gleichwohl“, „Demgegenüber“, „Hinzu kommt“) and keep register consistently formal-editorial.',
        ne: '„Aber“, „Außerdem“ को साटो „Gleichwohl“, „Demgegenüber“, „Hinzu kommt“ प्रयोग गरी लेखनको स्तर एकनास राख्नुहोस्।',
      },
      {
        label: { en: '3. Reserve 7 min for error sweep', ne: '३. अन्तिम ७ मिनेट शुद्धि जाँच' },
        en: 'Check comma rules (every subordinate clause and extended „zu“-infinitive), verb endings, and article cases — never hand in unedited prose at C2.',
        ne: 'अन्तिम ७ मिनेटमा अल्पविराम, क्रियाको रूप र कारक जाँच्नुहोस् — C2 मा साना गल्तीले अंक घटाउँछ।',
      },
    ],
  },
]

const sprechen = [
  {
    teil: 1,
    title: 'Vortrag (ca. 5 Min.)',
    cardType: 'cards',
    prepMin: 15,
    speakMin: 5,
    modeLabel: {
      en: 'Solo · 2 examiners',
      ne: 'एकल · २ परीक्षक',
    },
    directionsDe:
      'Einzelprüfung mit zwei Prüfenden (15 Minuten gemeinsame Vorbereitungszeit für Teil 1 und Teil 2). Wählen Sie eines von zwei Themen und halten Sie einen klar strukturierten, flüssigen Vortrag von ca. 5 Minuten. Anschließend stellen die Prüfenden vertiefende, teils kritische Nachfragen.',
    promptTitle: 'Schulnoten abschaffen oder reformieren? Über Leistungsdruck und Chancengerechtigkeit',
    cards: [
      {
        head: '1 · Problemaufriss & Relevanz',
        prompt: 'Stellen Sie dar, warum Ziffernnoten in der aktuellen Bildungsdebatte so umstritten sind.',
        cue: 'Vergleichbarkeit vs. Lernfreude · Selektionsdruck',
      },
      {
        head: '2 · Gegenüberstellung der Modelle',
        prompt: 'Vergleichen Sie klassische Notenskalen mit verbalen Lernentwicklungsberichten und Kompetenzrastern.',
        cue: 'Objektivität-Mythos · Zeitaufwand für Lehrkräfte',
      },
      {
        head: '3 · Gesellschaftliche & berufliche Folgen',
        prompt: 'Beleuchten Sie, welche Auswirkungen der Wegfall von Noten auf Übergänge (Studium, Ausbildung) hätte.',
        cue: 'Aufnahmeprüfungen · soziale Herkunft',
      },
      {
        head: '4 · Differenzierte Position & Nachfragen',
        prompt: 'Vertreten Sie ein schlüssiges eigenes Modell und reagieren Sie souverän auf kritische Einwände der Prüfenden.',
        cue: 'Stufenmodell (Grundschule vs. Oberstufe)',
      },
    ],
    partnerCues: [
      {
        speaker: 'Prüferin 1',
        gender: 'female',
        de: 'Sie plädieren für mehr verbale Rückmeldungen. Aber mal ehrlich: Führen ausführliche Wortgutachten nicht erst recht dazu, dass Kinder aus bildungsnahen Haushalten bevorzugt werden, weil deren Eltern den verklausulierten Code viel besser lesen können?',
        en: 'You argue for more written feedback. Honestly, don’t long written reports favor kids from academic families even more, since their parents decode subtle wording far better?',
        ne: 'तपाईं शब्दमा मूल्याङ्कन गर्ने पक्षमा बोल्नुभयो। तर पढेलेखेका परिवारका अभिभावकले मात्र ती घुमाउरा टिप्पणी बुझेर झन् असमानता बढ्दैन र?',
      },
      {
        speaker: 'Prüfer 2',
        gender: 'male',
        de: 'Und was entgegnen Sie Ausbildungsbetrieben, die bei dreihundert Bewerbungen schlicht ein schnelles, vergleichbares Auswahlkriterium brauchen?',
        en: 'And how do you answer companies receiving 300 applications that simply need a fast, comparable screening standard?',
        ne: 'अनि तीन सय आवेदन आउँदा छिटो तुलना गर्ने आधार चाहिने कम्पनीहरूलाई के जवाफ दिनुहुन्छ?',
      },
    ],
    modelTurns: [
      {
        speaker: 'Kandidat/in',
        gender: 'female',
        de: 'Kaum ein Instrument des Schulalltags genießt gleichzeitig so viel Gewohnheitsmacht und so viel berechtigte Kritik wie die klassische Ziffernnote. Auf den ersten Blick verspricht eine Zahl zwischen eins und sechs Eindeutigkeit und Vergleichbarkeit; bei genauerem Hinsehen entpuppt sich diese Objektivität jedoch oft als Illusion, da dieselbe Leistung je nach Bundesland, Schulform oder Korrekturstrenge völlig unterschiedlich bewertet wird.',
        marks: [
          ['Gewohnheitsmacht und so viel berechtigte Kritik', 'clue'],
          ['bei genauerem Hinsehen entpuppt sich diese Objektivität jedoch oft als Illusion', 'answer'],
        ],
      },
      {
        speaker: 'Kandidat/in',
        gender: 'female',
        de: 'Gleichwohl greift der pauschale Ruf nach einer vollständigen Abschaffung meines Erachtens zu kurz. Sinnvoller erscheint mir ein gestuftes Modell: In der Grundschule und den frühen Jahrgängen fördern klar strukturierte Kompetenzraster das Lernen weit nachhaltiger als beschämende Zensuren, während in den Abschlussklassen transparente Leistungsnachweise als Orientierung für Übergänge durchaus ihren Platz behalten sollten.',
        marks: [
          ['Gleichwohl greift der pauschale Ruf nach einer vollständigen Abschaffung meines Erachtens zu kurz.', 'answer'],
          ['ein gestuftes Modell', 'clue'],
        ],
      },
      {
        speaker: 'Prüferin 1',
        gender: 'female',
        de: 'Schaffen verbale Gutachten nicht erst recht neue Intransparenz für Familien, denen die Bildungssprache weniger vertraut ist?',
        marks: [
          ['neue Intransparenz für Familien', 'trap'],
        ],
      },
      {
        speaker: 'Kandidat/in',
        gender: 'female',
        de: 'Diesen Einwand halte ich für absolut zentral – genau dort liegt die Schwachstelle schlecht gemachter Wortzeugnisse. Wenn Berichte wie verschlüsselte Arbeitszeugnisse klingen, verstärken sie soziale Ungleichheit statt sie abzubauen. Deshalb plädiere ich ausdrücklich nicht für blumige Aufsätze, sondern für standardisierte, alltagssprachliche Kriterienraster, die durch regelmäßige persönliche Rückmeldegespräche mit Eltern und Schülern ergänzt werden.',
        marks: [
          ['Diesen Einwand halte ich für absolut zentral', 'answer'],
          ['wie verschlüsselte Arbeitszeugnisse klingen', 'clue'],
          ['Deshalb plädiere ich ausdrücklich nicht für blumige Aufsätze, sondern für standardisierte, alltagssprachliche Kriterienraster', 'answer'],
        ],
      },
    ],
    examinerWatch: {
      en: 'In C2 Sprechen Teil 1, the 2 examiners test two things: (1) free, structured 5-minute speaking from keywords (never reading pre-written sentences aloud), and (2) staying calm and precise when a probing follow-up attacks a weak spot in your own proposal.',
      ne: 'C2 Sprechen Teil 1 मा २ परीक्षकले दुई कुरा हेर्छन्: (१) टिपोट मात्र हेरेर ५ मिनेट धाराप्रवाह र संरचित प्रस्तुति, र (२) तपाईंको प्रस्तावको कमजोरीमा कडा प्रश्न आउँदा नआत्तिई सटीक जवाफ दिन सक्ने क्षमता।',
    },
    protocol: [
      {
        label: { en: '1. Split your 15m prep wisely', ne: '१. १५ मिनेट तयारी बुद्धिमानीपूर्वक बाँडौँ' },
        en: 'Use 8 minutes to outline Teil 1 (4 keyword blocks) and 7 minutes to prepare Teil 2’s debate arguments — both parts share the same 15-minute prep room.',
        ne: 'एउटै १५ मिनेटमा दुवै भाग तयार गर्नुपर्छ: ८ मिनेट Teil 1 का बुँदा र ७ मिनेट Teil 2 का बहस तर्कमा बाँड्नुहोस्।',
      },
      {
        label: { en: '2. Avoid extreme theses', ne: '२. एकतर्फी अडान नलिऔँ' },
        en: 'A balanced model („gestuftes Modell“) gives you rich C2 nuance and makes examiner counter-questions much easier to absorb cleanly.',
        ne: 'सन्तुलित प्रस्ताव („gestuftes Modell“) राख्दा C2 स्तरको गहिराइ देखिन्छ र परीक्षकको प्रतिप्रश्न सामना गर्न सजिलो हुन्छ।',
      },
      {
        label: { en: '3. Validate, then sharpen', ne: '३. प्रश्न स्वीकारेर तर्क तिखारौँ' },
        en: 'When an examiner challenges you, acknowledge the valid core („Diesen Einwand halte ich für zentral“) before refining your proposal with a concrete fix.',
        ne: 'परीक्षकले कडा प्रश्न सोध्दा पहिले त्यसको सही पक्ष स्वीकार्नुहोस्, अनि ठोस समाधानसहित आफ्नो तर्क बलियो बनाउनुहोस्।',
      },
    ],
  },
  {
    teil: 2,
    title: 'Debatte (ca. 5 Min.)',
    cardType: 'cards',
    prepMin: 15,
    speakMin: 5,
    modeLabel: {
      en: 'Solo · live debate with 2 examiners',
      ne: 'एकल · २ परीक्षकसँग प्रत्यक्ष बहस',
    },
    directionsDe:
      'Einzelprüfung: Sie führen eine lebhafte, kontroverse Debatte (ca. 5 Minuten) direkt mit einem der beiden Prüfenden. Sie vertreten die Ihnen zugewiesene Position überzeugend, greifen Einwände spontan auf und steuern das Gespräch aktiv mit.',
    promptTitle: 'Sollte ein allgemeines gesellschaftliches Pflichtjahr nach der Schule eingeführt werden?',
    cards: [
      {
        head: 'Ihre Rolle · Kontra-Position',
        prompt: 'Sie sprechen sich gegen eine allgemeine Dienstpflicht aus und plädieren stattdessen für attraktivere Freiwilligendienste.',
        cue: 'Freiheitsrecht · Verdrängung regulärer Jobs · Kosten',
      },
      {
        head: 'Rolle des Prüfenden · Pro-Position',
        prompt: 'Der Prüfende vertritt offensiv das Pflichtjahr als Mittel gegen gesellschaftliche Spaltung und Fachkräftemangel.',
        cue: 'Begegnung der Milieus · Entlastung in Pflege & Katastrophenschutz',
      },
      {
        head: 'Debatten-Ziel · C2 Interaktion',
        prompt: 'Nicht nur Monologe aneinanderreihen: aktiv unterbrechen, nachhaken, Schwächen der Gegenseite benennen und tragfähige Alternativen skizzieren.',
        cue: '„Darf ich da kurz einhaken?“ · „Das greift mir zu kurz“',
      },
    ],
    partnerCues: [
      {
        speaker: 'Prüfer (Pro)',
        gender: 'male',
        de: 'Seien wir doch realistisch: Freiwillige Angebote erreichen am Ende fast immer dieselbe engagierte Mittelschicht. Nur ein verbindliches Jahr für alle bricht endlich diese sozialen Blasen auf!',
        en: 'Let’s be realistic: voluntary programs almost always reach the same engaged middle class. Only a mandatory year for everyone finally breaks those social bubbles!',
        ne: 'व्यावहारिक बनौँ: स्वैच्छिक कार्यक्रममा सधैँ उही मध्यम वर्ग मात्र आउँछ। सबैलाई अनिवार्य वर्ष लगाए मात्र सामाजिक विभाजन तोडिन्छ!',
      },
      {
        speaker: 'Prüfer (Pro)',
        gender: 'male',
        de: 'Und schauen Sie sich die Pflegeheime und den Katastrophenschutz an – ohne zusätzliche junge Kräfte kollabieren diese Bereiche doch in den nächsten Jahren!',
        en: 'And look at nursing homes and civil defense — without extra young workers, those sectors are going to collapse in the next few years!',
        ne: 'अनि वृद्धाश्रम र विपद् व्यवस्थापन हेर्नुहोस् — थप युवा शक्तिबिना यी क्षेत्र आउँदा वर्षमा ढल्छन्!',
      },
    ],
    modelTurns: [
      {
        speaker: 'Prüfer (Pro)',
        gender: 'male',
        de: 'Freiwillige Dienste allein reichen schlicht nicht mehr aus – nur ein allgemeines Pflichtjahr bringt junge Menschen aus allen Schichten wirklich zusammen.',
        marks: [
          ['nur ein allgemeines Pflichtjahr', 'trap'],
        ],
      },
      {
        speaker: 'Kandidat/in (Kontra)',
        gender: 'male',
        de: 'Das Bedürfnis nach mehr gesellschaftlichem Zusammenhalt teile ich uneingeschränkt – allerdings bezweifle ich stark, dass sich Solidarität per Zwangsverpflichtung verordnen lässt. Ein ganzer Jahrgang umfasst rund siebenhunderttausend junge Menschen: Wer soll die alle sinnvoll anleiten, betreuen und finanzieren, ohne eine gigantische neue Bürokratie zu schaffen?',
        marks: [
          ['teile ich uneingeschränkt – allerdings bezweifle ich stark, dass sich Solidarität per Zwangsverpflichtung verordnen lässt', 'answer'],
          ['ohne eine gigantische neue Bürokratie zu schaffen', 'clue'],
        ],
      },
      {
        speaker: 'Prüfer (Pro)',
        gender: 'male',
        de: 'Aber in der Pflege fehlen doch schon heute unzählige Hände! Ein Pflichtjahr würde das System sofort entlasten.',
        marks: [
          ['das System sofort entlasten', 'trap'],
        ],
      },
      {
        speaker: 'Kandidat/in (Kontra)',
        gender: 'male',
        de: 'Wenn ich an dieser Stelle kurz einhaken darf: Genau dieses Argument halte ich sogar für gefährlich. Pflege ist ein hochqualifizierter Beruf, den man nicht durch kurzfristig angelernte Dienstpflichtige auffangen kann – im Gegenteil, das Fachpersonal müsste zusätzlich Zeit für deren Einarbeitung aufwenden. Und schlimmer noch: Ein solches Pflichtjahr gäbe der Politik ein bequemes Alibi, überfällige Lohn- und Arbeitszeitreformen weiter aufzuschieben.',
        marks: [
          ['Wenn ich an dieser Stelle kurz einhaken darf:', 'clue'],
          ['das Fachpersonal müsste zusätzlich Zeit für deren Einarbeitung aufwenden', 'answer'],
          ['ein bequemes Alibi, überfällige Lohn- und Arbeitszeitreformen weiter aufzuschieben', 'answer'],
        ],
      },
      {
        speaker: 'Kandidat/in (Kontra)',
        gender: 'male',
        de: 'Wenn wir tatsächlich mehr junge Menschen aus allen Milieus erreichen wollen, sollten wir das bestehende Freiwillige Soziale Jahr finanziell massiv aufwerten – mit existenzsicherndem Taschengeld, kostenlosem Nahverkehr und echten Bonuspunkten für Studium oder Ausbildung. Dann entsteht Engagement aus Überzeugung, nicht aus Zwang.',
        marks: [
          ['das bestehende Freiwillige Soziale Jahr finanziell massiv aufwerten', 'answer'],
          ['aus Überzeugung, nicht aus Zwang', 'clue'],
        ],
      },
    ],
    examinerWatch: {
      en: 'Examiners deliberately push hard in C2 Teil 2 to test whether you lose your fluency or your stance. Never cave in out of politeness — stay firmly in your assigned role, interrupt naturally, dismantle the examiner’s logic directly, and offer a concrete alternative.',
      ne: 'C2 Teil 2 मा परीक्षकले जानाजान कडा दबाब दिन्छन्। शिष्टताको नाममा आफ्नो तोकिएको पक्ष कहिल्यै नछोड्नुहोस् — स्वाभाविक रूपमा बीचमा कुरा काट्दै, उनको तर्क सीधा खण्डन गरी ठोस विकल्प प्रस्तुत गर्नुहोस्।',
    },
    protocol: [
      {
        label: { en: '1. Defend the assigned side', ne: '१. तोकिएको पक्षमा अडिग रहौँ' },
        en: 'Even if you personally agree with the examiner, stay 100% committed to your assigned role — role fidelity is directly graded in C2 Teil 2.',
        ne: 'व्यक्तिगत रूपमा परीक्षकको कुरा मन परे पनि तपाईंलाई तोकिएको भूमिकामा १००% अडिग रहनुहोस्।',
      },
      {
        label: { en: '2. Rebut the exact point', ne: '२. ठ्याक्कै त्यही तर्क काटौँ' },
        en: 'Don’t just recite your next prepared card; pick up the examiner’s exact word („Entlastung“ → „zusätzliche Einarbeitung“) to show true live interaction.',
        ne: 'आफूले रटेको अर्को बुँदा मात्र नपढ्नुहोस्; परीक्षककै शब्द समातेर तत्काल खण्डन गर्दा साँचो C2 संवाद देखिन्छ।',
      },
      {
        label: { en: '3. Pair critique with a fix', ne: '३. विरोधसँगै विकल्प दिऔँ' },
        en: 'After dismantling the opposing argument, steer the debate with a realistic counter-proposal (e.g., better-funded voluntary service) so you sound constructive, not stubborn.',
        ne: 'विपक्षी तर्क काटेपछि व्यावहारिक विकल्प पनि राख्नुहोस् — यसले बहसलाई जिद्दी होइन, परिपक्व बनाउँछ।',
      },
    ],
  },
]

export const WALKTHROUGH_C2 = {
  hoeren,
  lesen,
  schreiben,
  sprechen,
}
