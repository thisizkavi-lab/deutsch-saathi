// Goethe-Zertifikat B1 — Complete Official-Length Examination (Übungssatz 06 · Lernen & Zukunft).
// 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen — 100% original exam-calibrated B1 German.

export const MOCK_B1_06 = {
  id: 'b1-06',
  level: 'b1',
  title: 'Übungssatz 06 · Lernen & Zukunft',

  // ===========================================================================
  // MODUL 1 · HÖREN (40 Minuten + 5 Minuten Übertragungszeit · 30 Aufgaben)
  // ===========================================================================
  hoeren: {
    minutes: 40,
    transferMin: 5,
    parts: [
      // -----------------------------------------------------------------------
      // HÖREN TEIL 1 · Fünf kurze Texte (2× · Aufgaben 1–10)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Fünf kurze Texte',
        plays: 2,
        preReadSec: 15,
        directionsDe:
          'Sie hören nun fünf kurze Alltags- und Ansagetexte. Jeder Text wird zweimal abgespielt. Lösen Sie zu jedem Text zwei Aufgaben: Entscheiden Sie zuerst, ob die Aussage richtig oder falsch ist, und wählen Sie danach die passende Lösung (a, b oder c).',
        beispiel: [
          {
            num: '0',
            format: 'rf',
            prompt: 'Die Sprachbibliothek hat heute bis zwanzig Uhr geöffnet.',
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Warum schließt die Sprachbibliothek heute früher?',
            options: [
              { key: 'a', text: 'Wegen einer internen Schulung.' },
              { key: 'b', text: 'Wegen einer Lesung im Lesesaal.' },
              { key: 'c', text: 'Wegen einer Baustelle im Gebäude.' },
            ],
            answer: 'a',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Reuter (VHS)',
                gender: 'female',
                de: 'Guten Tag, Herr Sommer, hier spricht Sabine Reuter von der Volkshochschule Augsburg. Sie haben sich ja für unseren Abendkurs „Spanisch für den Beruf“ angemeldet, der eigentlich am kommenden Montag beginnen sollte.',
                marks: [
                  ['eigentlich am kommenden Montag beginnen sollte', 'trap'],
                ],
              },
              {
                speaker: 'Frau Reuter (VHS)',
                gender: 'female',
                de: 'Weil unser Kursleiter kurzfristig auf einer Fortbildung in Madrid ist, verschieben wir den Start um drei Tage auf Donnerstag, den siebzehnten Oktober, um achtzehn Uhr dreißig. Wir treffen uns außerdem nicht in Raum einhundertacht, sondern im Raum zweihundertvier im zweiten Stock.',
                marks: [
                  ['verschieben wir den Start', 'clue'],
                  ['auf Donnerstag, den siebzehnten Oktober', 'answer'],
                  ['nicht in Raum einhundertacht', 'trap'],
                  ['im Raum zweihundertvier', 'clue'],
                ],
              },
              {
                speaker: 'Frau Reuter (VHS)',
                gender: 'female',
                de: 'Noch ein kurzer Hinweis zum Lehrbuch: Sie müssen es nicht extra in einer Buchhandlung besorgen. Wir haben alle Exemplare gesammelt bestellt und teilen die Bücher direkt am ersten Kursabend aus. Die dazugehörigen Hördateien laden Sie sich später einfach kostenfrei herunter. Bis Donnerstag!',
                marks: [
                  ['nicht extra in einer Buchhandlung besorgen', 'trap'],
                  ['teilen die Bücher direkt am ersten Kursabend aus', 'answer'],
                  ['Hördateien laden Sie sich später einfach kostenfrei herunter', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Der Spanischkurs von Herrn Sommer startet am kommenden Montag.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Terminverschiebungs-Falle',
                  en: 'Rescheduled-Date Trap',
                  ne: 'मिति सरेको जाल',
                },
                evidence: 'verschieben wir den Start um drei Tage auf Donnerstag, den siebzehnten Oktober',
                explain: {
                  en: 'Monday was only the original plan ("eigentlich … beginnen sollte"). Because the teacher is at a training in Madrid, the course starts on Thursday instead.',
                  ne: 'सोमबार त पहिलेको योजना मात्र थियो ("eigentlich … beginnen sollte")। शिक्षक म्याड्रिडको तालिममा भएकाले कक्षा बिहीबार सरेको छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wie bekommt Herr Sommer das Lehrbuch für den Kurs?',
                options: [
                  { key: 'a', label: 'a', text: 'Er kauft es vor Kursbeginn in einer Buchhandlung.' },
                  { key: 'b', label: 'b', text: 'Er erhält es beim ersten Treffen von der Volkshochschule.' },
                  { key: 'c', label: 'c', text: 'Er lädt das komplette Buch im Internet herunter.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Buch-vs.-Audio-Falle',
                  en: 'Book vs. Audio Trap',
                  ne: 'किताब र अडियो मिसाउने जाल',
                },
                evidence: 'teilen die Bücher direkt am ersten Kursabend aus',
                explain: {
                  en: 'Option b wins: the VHS hands out the printed books on the first evening. Buying it at a bookstore is ruled out, and only the audio files are downloaded online.',
                  ne: 'b सही छ: VHS ले पहिलो कक्षाकै साँझ किताब बाँड्छ। पसलबाट किन्नु पर्दैन, अनि अनलाइनबाट त अडियो फाइल मात्र डाउनलोड गर्ने हो।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Hier noch ein Tipp für alle, die nach der Schule eine praktische Ausbildung suchen: Am Samstag findet im Bremer Messezentrum wieder der „Tag der dualen Berufe“ statt – über achtzig Handwerksbetriebe, Kliniken und Technikfirmen stellen sich dort vor.',
                marks: [
                  ['Tag der dualen Berufe', 'clue'],
                  ['über achtzig Handwerksbetriebe', 'clue'],
                ],
              },
              {
                speaker: 'Redakteurin',
                gender: 'female',
                de: 'Genau, und das Beste daran: Der Eintritt in die Messehallen ist für alle Besucherinnen und Besucher komplett frei, man braucht nicht einmal ein Ticket zu reservieren. Nur wer am kostenlosen Lebenslauf-Check teilnehmen will, sollte sich heute noch auf der Webseite eintragen.',
                marks: [
                  ['Der Eintritt in die Messehallen ist für alle Besucherinnen und Besucher komplett frei', 'answer'],
                  ['Lebenslauf-Check', 'clue'],
                  ['auf der Webseite eintragen', 'trap'],
                ],
              },
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Und vergesst nicht: Für den Lebenslauf-Check müsst ihr eure eigenen Bewerbungsunterlagen ausgedruckt mitbringen – Laptops gibt es dort zwar auch, aber die Berater markieren Tipps am liebsten direkt auf Papier. Auch Eltern sind herzlich willkommen, eine schriftliche Erlaubnis ist natürlich nicht nötig.',
                marks: [
                  ['eure eigenen Bewerbungsunterlagen ausgedruckt mitbringen', 'answer'],
                  ['Laptops gibt es dort zwar auch', 'trap'],
                  ['schriftliche Erlaubnis ist natürlich nicht nötig', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Wer die Ausbildungsmesse besuchen möchte, muss ein Eintrittsticket bezahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Kostenlos-vs.-Anmelde-Falle',
                  en: 'Free-Entry Trap',
                  ne: 'निःशुल्क प्रवेशको जाल',
                },
                evidence: 'Der Eintritt in die Messehallen ist für alle Besucherinnen und Besucher komplett frei',
                explain: {
                  en: 'Admission is completely free and needs no ticket. Registration is only for the optional CV check, which is also free.',
                  ne: 'मेलामा प्रवेश पूरै निःशुल्क छ र टिकट पनि चाहिँदैन। नाम दर्ता त CV चेक गराउन चाहनेका लागि मात्र हो।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was soll man zum Lebenslauf-Check mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ausgedruckte Bewerbungsunterlagen.' },
                  { key: 'b', label: 'b', text: 'Einen eigenen Laptop.' },
                  { key: 'c', label: 'c', text: 'Eine schriftliche Erlaubnis der Eltern.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Wort-Echo-Falle',
                  en: 'Echoed-Noun Trap',
                  ne: 'सुनेको शब्दको जाल',
                },
                evidence: 'Für den Lebenslauf-Check müsst ihr eure eigenen Bewerbungsunterlagen ausgedruckt mitbringen',
                explain: {
                  en: 'The hosts explicitly ask visitors to bring printed application papers. Laptops are already there on site, and parents’ permission is explicitly not needed.',
                  ne: 'प्रिन्ट गरेको आवेदन कागजात ल्याउन स्पष्ट भनिएको छ। ल्यापटप त्यहीँ हुन्छ र आमाबुबाको अनुमति चाहिँदैन भनिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Hey Tarek, du wolltest doch mal in das neue Sprachcafé in der Südvorstadt gehen. Hast du es letzte Woche geschafft?',
                marks: [
                  ['neue Sprachcafé', 'clue'],
                  ['letzte Woche geschafft', 'clue'],
                ],
              },
              {
                speaker: 'Tarek',
                gender: 'male',
                de: 'Ja, ich war am Mittwoch tatsächlich dort! Ich saß am Deutsch-Französisch-Tisch und habe zwei Stunden lang fast ohne Pause geredet. Es war super locker, nur leider extrem voll, weil wir erst kurz nach sechs gekommen sind.',
                marks: [
                  ['ich war am Mittwoch tatsächlich dort', 'answer'],
                  ['leider extrem voll', 'clue'],
                  ['kurz nach sechs', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Oh, das klingt richtig gut! Ich möchte mein Italienisch vor dem Praktikum in Mailand auffrischen. Kommst du diesen Mittwoch noch mal mit? Offiziell geht es um achtzehn Uhr los, oder?',
                marks: [
                  ['um achtzehn Uhr los', 'trap'],
                ],
              },
              {
                speaker: 'Tarek',
                gender: 'male',
                de: 'Genau, die erste Gesprächsrunde startet um achtzehn Uhr. Lass uns aber lieber schon eine halbe Stunde vorher am Eingang treffen, also um halb sechs, dann bekommen wir noch gute Plätze am Fenster.',
                marks: [
                  ['erste Gesprächsrunde startet um achtzehn Uhr', 'trap'],
                  ['lieber schon eine halbe Stunde vorher am Eingang treffen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Tarek hat das Sprachcafé bereits letzte Woche ausprobiert.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Bestätigungs-Falle',
                  en: 'Direct-Confirmation Check',
                  ne: 'सीधा पुष्टि जाँच',
                },
                evidence: 'Ja, ich war am Mittwoch tatsächlich dort!',
                explain: {
                  en: 'Tarek confirms straight away that he went last Wednesday and spent two hours chatting at the German-French table.',
                  ne: 'तारेकले अघिल्लो बुधबार साँच्चै त्यहाँ गएको र दुई घण्टा कुरा गरेको सिधै पुष्टि गर्छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Wann wollen sich Miriam und Tarek am Mittwoch treffen?',
                options: [
                  { key: 'a', label: 'a', text: 'Um 17:30 Uhr, noch vor dem Start.' },
                  { key: 'b', label: 'b', text: 'Genau um 18:00 Uhr zum Beginn.' },
                  { key: 'c', label: 'c', text: 'Erst kurz nach 18:00 Uhr.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Uhrzeit-Rechen-Falle',
                  en: 'Time-Math Trap',
                  ne: 'समय हिसाबको जाल',
                },
                evidence: 'eine halbe Stunde vorher am Eingang treffen, also um halb sechs',
                explain: {
                  en: 'The event begins at 18:00, and last week he arrived just after six when it was packed. This time he suggests meeting half an hour early at 17:30 ("halb sechs").',
                  ne: 'कार्यक्रम ६ बजे सुरु हुन्छ, अनि अघिल्लो हप्ता ६ बजेपछि जाँदा भिड थियो। त्यसैले यो पटक आधा घण्टाअगाडि ५:३० ("halb sechs") मा भेट्ने सल्लाह गर्छन्।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Ansage (Auslandsbüro)',
                gender: 'female',
                de: 'Sie sind verbunden mit der automatischen Ansage des Büros für Auslandsstudium der Hochschule Konstanz. Die Bewerbungsfrist für das kommende Austauschsemester endet am dreißigsten April.',
                marks: [
                  ['Bewerbungsfrist', 'clue'],
                  ['dreißigsten April', 'clue'],
                ],
              },
              {
                speaker: 'Ansage (Auslandsbüro)',
                gender: 'female',
                de: 'Bitte beachten Sie eine wichtige Neuerung: Anders als im letzten Jahr nehmen wir in diesem Semester keine Papiermappen mehr persönlich im Büro entgegen. Alle Anträge müssen vollständig über unser Online-Portal hochgeladen werden.',
                marks: [
                  ['Anders als im letzten Jahr', 'clue'],
                  ['keine Papiermappen mehr persönlich im Büro entgegen', 'answer'],
                  ['über unser Online-Portal hochgeladen', 'clue'],
                ],
              },
              {
                speaker: 'Ansage (Auslandsbüro)',
                gender: 'female',
                de: 'Falls Ihnen bis Ende April noch das offizielle Sprachzertifikat fehlt, ist das kein Grund zur Sorge: Ihr Antrag wird nicht abgelehnt. Sie können den Nachweis einfach bis zum einunddreißigsten Mai nachreichen. Eine eigene Sprachprüfung bieten wir im Büro leider nicht an.',
                marks: [
                  ['Sprachzertifikat fehlt', 'clue'],
                  ['nicht abgelehnt', 'trap'],
                  ['bis zum einunddreißigsten Mai nachreichen', 'answer'],
                  ['eigene Sprachprüfung bieten wir im Büro leider nicht an', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Studierende können ihre Bewerbung für das Auslandssemester persönlich im Büro abgeben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Früher-vs.-Jetzt-Falle',
                  en: 'Old-Rule vs. New-Rule Trap',
                  ne: 'पुरानो र नयाँ नियमको जाल',
                },
                evidence: 'nehmen wir in diesem Semester keine Papiermappen mehr persönlich im Büro entgegen',
                explain: {
                  en: 'In-person paper folders are no longer accepted this semester ("keine Papiermappen mehr"); everything has to go through the online portal.',
                  ne: 'अघिल्लो वर्षजस्तो यो सेमेस्टरमा अफिसमा कागज बुझाउन मिल्दैन ("keine Papiermappen mehr"); सबै अनलाइन पोर्टलमा अपलोड गर्नुपर्छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Was gilt, wenn man das Sprachzertifikat bis zum 30. April noch nicht hat?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Bewerbung wird automatisch abgelehnt.' },
                  { key: 'b', label: 'b', text: 'Man darf das Zertifikat bis Ende Mai nachsenden.' },
                  { key: 'c', label: 'c', text: 'Man legt im Auslandsbüro einen eigenen Sprachtest ab.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinungs-Falle',
                  en: 'Negated-Distractor Trap',
                  ne: 'नकारात्मक शब्दको जाल',
                },
                evidence: 'Sie können den Nachweis einfach bis zum einunddreißigsten Mai nachreichen.',
                explain: {
                  en: 'Option b matches "bis zum einunddreißigsten Mai nachreichen" (submit later by the end of May). Both a ("nicht abgelehnt") and c ("bieten wir … nicht an") are directly ruled out.',
                  ne: 'b सही छ: मे ३१ सम्म प्रमाणपत्र पछि बुझाउन मिल्छ ("nachreichen")। a र c दुवै अडियोमा हुँदैन भनेर सिधै काटिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Veranstaltungsansage',
                gender: 'male',
                de: 'Liebe Teilnehmende des Wochenend-Workshops „Reisefotografie für Einsteiger“ im Bildungszentrum Nord! Wegen des kräftigen Regens ändern wir unser Programm für heute Vormittag leicht ab.',
                marks: [
                  ['Wegen des kräftigen Regens', 'clue'],
                  ['ändern wir unser Programm', 'clue'],
                ],
              },
              {
                speaker: 'Veranstaltungsansage',
                gender: 'male',
                de: 'Statt wie geplant den ganzen Tag draußen im Stadtpark zu fotografieren, bleiben wir zunächst im hellen Glasatelier im Erdgeschoss und üben dort Porträtlicht und Bildaufbau. Nur wenn der Regen am späten Nachmittag aufhört, machen wir noch einen kurzen Rundgang draußen.',
                marks: [
                  ['Statt wie geplant den ganzen Tag draußen im Stadtpark', 'trap'],
                  ['bleiben wir zunächst im hellen Glasatelier', 'answer'],
                ],
              },
              {
                speaker: 'Veranstaltungsansage',
                gender: 'male',
                de: 'Eine kleine Erinnerung zu den Kosten: Ein warmes Mittagessen sowie Kaffee und Kaltgetränke sind bereits im Kurspreis enthalten. Wer keine eigene Kamera dabeihat, kann am Empfang gegen zehn Euro Leihgebühr eine Spiegelreflexkamera bekommen. Fahrkarten für den Bus zahlen alle selbst.',
                marks: [
                  ['Ein warmes Mittagessen sowie Kaffee und Kaltgetränke sind bereits im Kurspreis enthalten', 'answer'],
                  ['gegen zehn Euro Leihgebühr', 'trap'],
                  ['Fahrkarten für den Bus zahlen alle selbst', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Der Fotokurs findet heute komplett draußen im Stadtpark statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Stattdessen-Falle',
                  en: 'Weather-Change Trap',
                  ne: 'मौसमले योजना बदलिएको जाल',
                },
                evidence: 'Statt wie geplant den ganzen Tag draußen im Stadtpark zu fotografieren, bleiben wir zunächst im hellen Glasatelier',
                explain: {
                  en: 'Because of heavy rain, the workshop stays indoors in the glass studio first; they will only step outside briefly if the rain stops later.',
                  ne: 'ठूलो पानी परेका कारण कोर्स पूरै बाहिर हुँदैन, पहिले भित्रको ग्लास स्टुडियोमा हुन्छ। साँझ पानी रोकिए मात्र छोटो बाहिर निस्किने हो।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was ist im Preis für den Fotoworkshop schon inbegriffen?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine Leihkamera für das ganze Wochenende.' },
                  { key: 'b', label: 'b', text: 'Die Busfahrkarten für den Ausflug.' },
                  { key: 'c', label: 'c', text: 'Essen und Getränke zur Mittagspause.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Inklusive-vs.-Extra-Falle',
                  en: 'Included vs. Extra-Fee Trap',
                  ne: 'शुल्क भित्र र बाहिरको जाल',
                },
                evidence: 'Ein warmes Mittagessen sowie Kaffee und Kaltgetränke sind bereits im Kurspreis enthalten.',
                explain: {
                  en: 'A warm lunch plus coffee and cold drinks are included in the fee ("im Kurspreis enthalten"). Cameras cost 10 Euro extra and bus tickets are paid separately.',
                  ne: 'तातो लन्च र चिया-कफी कोर्स शुल्कभित्रै पर्छ ("im Kurspreis enthalten")। क्यामेरा भाडामा १० युरो लाग्छ र बस टिकट आफैँ तिर्नुपर्छ।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Information / Führung (1× EINMAL · Aufgaben 11–15)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Information / Führung',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören nun eine Begrüßung und Einführung in einem städtischen Lernzentrum. Dieser Text wird nur EINMAL abgespielt. Lesen Sie zuerst die Aufgaben 11 bis 15 und kreuzen Sie danach jeweils die richtige Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange dauert die Führung durch das Lernzentrum?',
          options: [
            { key: 'a', text: 'Ungefähr zwanzig Minuten.' },
            { key: 'b', text: 'Ungefähr fünfundvierzig Minuten.' },
            { key: 'c', text: 'Über anderthalb Stunden.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Führung / Durchsage',
            turns: [
              {
                speaker: 'Herr Lindemann',
                gender: 'male',
                de: 'Schönen guten Tag und herzlich willkommen im neuen Wissenshaus Hannover! Mein Name ist Martin Lindemann und ich zeige Ihnen in den nächsten fünfundvierzig Minuten, wie Sie unser städtisches Lernzentrum für Schule, Ausbildung, Studium oder berufliche Weiterbildung nutzen können.',
                marks: [
                  ['Wissenshaus Hannover', 'clue'],
                  ['fünfundvierzig Minuten', 'clue'],
                ],
              },
              {
                speaker: 'Herr Lindemann',
                gender: 'male',
                de: 'Beginnen wir gleich mit einem wichtigen Bereich: Oben im zweiten Stock befinden sich unsere stillen Lernräume mit vierzig Arbeitsplätzen. Alle Personen mit gültigem Ausweis – nicht nur Studierende – dürfen dort lernen. Bitte denken Sie aber daran, dass man die Plätze vorab online reservieren muss. Offene Kaffeebecher sind dort verboten, nur verschließbare Wasserflaschen sind erlaubt.',
                marks: [
                  ['stillen Lernräume', 'clue'],
                  ['nicht nur Studierende', 'trap'],
                  ['die Plätze vorab online reservieren muss', 'answer'],
                  ['Offene Kaffeebecher sind dort verboten', 'trap'],
                ],
              },
              {
                speaker: 'Herr Lindemann',
                gender: 'male',
                de: 'Im Erdgeschoss geht es deutlich lebhafter zu, denn dort laufen unsere wöchentlichen Mitmach-Angebote. Jeden Dienstagabend um achtzehn Uhr findet hier unser offener Sprachtreff statt, bei dem Menschen aus aller Welt ganz ohne Anmeldung Fremdsprachen üben können.',
                marks: [
                  ['Jeden Dienstagabend um achtzehn Uhr', 'clue'],
                  ['offener Sprachtreff', 'answer'],
                  ['Fremdsprachen üben können', 'answer'],
                ],
              },
              {
                speaker: 'Herr Lindemann',
                gender: 'male',
                de: 'Falls Sie sich für ein Praktikum im Ausland interessieren, kommen Sie am besten am Donnerstag zur Einzelberatung. Und für Computerkurse rund um Tabellen und Präsentationen haben wir immer samstags unser Medienlabor geöffnet.',
                marks: [
                  ['Donnerstag zur Einzelberatung', 'trap'],
                  ['samstags unser Medienlabor', 'trap'],
                ],
              },
              {
                speaker: 'Herr Lindemann',
                gender: 'male',
                de: 'Auch bei der Medienausleihe gibt es seit diesem Monat eine erfreuliche Änderung: Prüfungs- und Lehrbücher können Sie jetzt vier Wochen lang mit nach Hause nehmen – bisher waren es nur zwei Wochen. Verlängern lässt sich jedes Buch zweimal vollkommen kostenlos, solange es niemand anders vorgemerkt hat.',
                marks: [
                  ['Prüfungs- und Lehrbücher', 'clue'],
                  ['jetzt vier Wochen lang mit nach Hause nehmen', 'answer'],
                  ['bisher waren es nur zwei Wochen', 'clue'],
                  ['zweimal vollkommen kostenlos', 'trap'],
                ],
              },
              {
                speaker: 'Herr Lindemann',
                gender: 'male',
                de: 'Eigentlich wollten wir unsere Runde oben auf der Dachterrasse beenden. Die bleibt heute leider abgesperrt, weil Handwerker dort neue Arbeitstische und wetterfeste Steckdosen anbringen. Der Aufzug fährt aber normal bis in den dritten Stock, und die kleine Eröffnungsfeier auf dem Dach holen wir nächsten Freitag nach.',
                marks: [
                  ['Dachterrasse', 'clue'],
                  ['weil Handwerker dort neue Arbeitstische und wetterfeste Steckdosen anbringen', 'answer'],
                  ['Der Aufzug fährt aber normal', 'trap'],
                  ['Eröffnungsfeier auf dem Dach holen wir nächsten Freitag nach', 'trap'],
                ],
              },
              {
                speaker: 'Herr Lindemann',
                gender: 'male',
                de: 'Zum Schluss noch die Frage nach dem Bibliotheksausweis: Sie müssen weder ein Formular per Post schicken noch einen extra Termin für nächste Woche vereinbaren. Direkt im Anschluss an unsere Führung stellen meine Kolleginnen am Informationsschalter den Ausweis in fünf Minuten für Sie aus – für Auszubildende und Studierende sogar ganz ohne Jahresgebühr. Dann folgen Sie mir bitte in den ersten Stock!',
                marks: [
                  ['weder ein Formular per Post schicken', 'trap'],
                  ['noch einen extra Termin für nächste Woche', 'trap'],
                  ['Direkt im Anschluss an unsere Führung stellen meine Kolleginnen am Informationsschalter den Ausweis in fünf Minuten für Sie aus', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was gilt für die stillen Lernräume im zweiten Stock?',
                options: [
                  { key: 'a', label: 'a', text: 'Man muss seinen Platz vorher über das Internet reservieren.' },
                  { key: 'b', label: 'b', text: 'Sie dürfen ausschließlich von Studierenden genutzt werden.' },
                  { key: 'c', label: 'c', text: 'Man darf offene Kaffeebecher an den Schreibtisch mitnehmen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Regel-Verdrehungs-Falle',
                  en: 'Rule-Flip Trap',
                  ne: 'नियम उल्ट्याउने जाल',
                },
                evidence: 'dass man die Plätze vorab online reservieren muss',
                explain: {
                  en: 'Seats must be booked online ahead of time. They are open to everyone with a card (not only university students), and open coffee cups are forbidden.',
                  ne: 'सिट पहिल्यै अनलाइन बुक गर्नुपर्छ। त्यो कार्ड भएका सबैका लागि खुला छ (विद्यार्थी मात्र होइन), अनि खुला कफी कप लैजान मनाही छ।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Welches Angebot gibt es immer am Dienstagabend?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine persönliche Beratung für Auslandspraktika.' },
                  { key: 'b', label: 'b', text: 'Ein offenes Treffen zum Sprachenüben.' },
                  { key: 'c', label: 'c', text: 'Einen Computerkurs im Medienlabor.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Wochentag-Misch-Falle',
                  en: 'Weekday-Swap Trap',
                  ne: 'बार साट्ने जाल',
                },
                evidence: 'Jeden Dienstagabend um achtzehn Uhr findet hier unser offener Sprachtreff statt',
                explain: {
                  en: 'Tuesday evening is the open language meetup ("offener Sprachtreff"). Internship advice is on Thursday and computer courses are on Saturday.',
                  ne: 'मङ्गलबार साँझ खुला भाषा अभ्यास भेटघाट ("Sprachtreff") हुन्छ। इन्टर्नशिप सल्लाह बिहीबार र कम्प्युटर कोर्स शनिबार हुन्छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was ist neu bei der Ausleihe von Lehrbüchern?',
                options: [
                  { key: 'a', label: 'a', text: 'Man darf sie doppelt so lange behalten wie früher.' },
                  { key: 'b', label: 'b', text: 'Man darf sie nur noch im Gebäude lesen.' },
                  { key: 'c', label: 'c', text: 'Jede Verlängerung kostet eine kleine Gebühr.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zahlen-Paraphrase-Falle',
                  en: 'Number-Paraphrase Trap',
                  ne: 'संख्याको अर्थ बदल्ने जाल',
                },
                evidence: 'Prüfungs- und Lehrbücher können Sie jetzt vier Wochen lang mit nach Hause nehmen – bisher waren es nur zwei Wochen.',
                explain: {
                  en: 'Four weeks instead of two weeks means twice as long ("doppelt so lange"). You can still take them home and renew twice for free.',
                  ne: 'पहिले २ हप्ता थियो, अहिले ४ हप्ता भयो — अर्थात् पहिलेभन्दा दोब्बर समय ("doppelt so lange") राख्न पाइन्छ। नवीकरण पनि निःशुल्क छ।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Warum kann die Gruppe heute nicht auf die Dachterrasse gehen?',
                options: [
                  { key: 'a', label: 'a', text: 'Dort findet heute eine Eröffnungsfeier statt.' },
                  { key: 'b', label: 'b', text: 'Dort werden gerade Tische und Steckdosen eingebaut.' },
                  { key: 'c', label: 'c', text: 'Der Aufzug in den obersten Stock ist defekt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zeit-und-Grund-Falle',
                  en: 'Date-vs.-Reason Trap',
                  ne: 'मिति र कारण मिसाउने जाल',
                },
                evidence: 'weil Handwerker dort neue Arbeitstische und wetterfeste Steckdosen anbringen',
                explain: {
                  en: 'Workers are mounting new desks and power sockets today. The rooftop celebration is next Friday, and the elevator works normally.',
                  ne: 'आज त्यहाँ कामदारले नयाँ टेबल र प्लग जडान गर्दै छन्। उद्घाटन कार्यक्रम अर्को शुक्रबार हो र लिफ्ट ठीकै चलिरहेको छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wie erhalten die Teilnehmenden am schnellsten einen Ausweis?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit einem schriftlichen Antrag per Post.' },
                  { key: 'b', label: 'b', text: 'Gleich nach der Führung am Informationsschalter.' },
                  { key: 'c', label: 'c', text: 'Bei einem persönlichen Termin in der kommenden Woche.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Weder-Noch-Falle',
                  en: 'Neither-Nor Trap',
                  ne: 'न यो न त्यो जाल',
                },
                evidence: 'Direkt im Anschluss an unsere Führung stellen meine Kolleginnen am Informationsschalter den Ausweis in fünf Minuten für Sie aus',
                explain: {
                  en: 'The desk staff issue the card in five minutes right after the tour ("Direkt im Anschluss"). Sending mail or booking next week are both ruled out with "weder … noch".',
                  ne: 'भ्रमण सकिनेबित्तिकै सूचना काउन्टरमा ५ मिनेटमै कार्ड बन्छ। हुलाकबाट पठाउन वा अर्को हप्ताको समय लिन पर्दैन भनेर "weder … noch" ले काटिएको छ।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Alltagsgespräch (1× EINMAL · Aufgaben 16–22)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Alltagsgespräch',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Gespräch zwischen zwei jungen Erwachsenen, die sich in einem Café an einer Sprachschule unterhalten. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 22 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Lakshmi und Jonas treffen sich zufällig im Café neben der Sprachschule.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Hallo Lakshmi! Was für ein Zufall, dich hier im Café neben der Volkshochschule zu treffen. Hast du gerade Deutschkurs gehabt?',
                marks: [
                  ['im Café neben der Volkshochschule', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Hi Jonas! Ja, mein B1-Intensivkurs ist vor zehn Minuten zu Ende gegangen. Und was machst du hier? Ich dachte, du steckst noch mitten im Wirtschaftsstudium!',
                marks: [
                  ['mitten im Wirtschaftsstudium', 'trap'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Das war mal! Ich habe Wirtschaft nach drei Semestern abgebrochen, weil mir die vielen trockenen Vorlesungen überhaupt keinen Spaß mehr gemacht haben. Seit Herbst mache ich stattdessen eine duale Ausbildung zum Mechatroniker.',
                marks: [
                  ['Wirtschaft nach drei Semestern abgebrochen', 'answer'],
                  ['duale Ausbildung zum Mechatroniker', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Echt? Erzähl mal, wie läuft so eine duale Ausbildung eigentlich ab? Bist du jeden Tag in der Firma?',
                marks: [
                  ['wie läuft so eine duale Ausbildung eigentlich ab', 'clue'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Nein, das wechselt sich ab: Drei Wochen arbeite ich praktisch in unserem Betrieb an Maschinen und Elektronik, und danach gehe ich immer eine ganze Woche in die Berufsschule für die Theorie. Diese Mischung liegt mir total.',
                marks: [
                  ['Drei Wochen arbeite ich praktisch in unserem Betrieb', 'answer'],
                  ['eine ganze Woche in die Berufsschule', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Klingt echt sinnvoll – und du verdienst dabei ja sogar schon eigenes Geld! Wie haben deine Eltern reagiert, als du das Studium hingeschmissen hast?',
                marks: [
                  ['Wie haben deine Eltern reagiert', 'clue'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Ganz ehrlich? Am Anfang waren beide ziemlich skeptisch, besonders mein Vater. Er fand es schade um die drei Semester und hatte Sorge wegen meiner Zukunft. Erst als er gesehen hat, wie motiviert ich bin und was für gute Noten ich in der Berufsschule schreibe, hat er seine Meinung geändert.',
                marks: [
                  ['Am Anfang waren beide ziemlich skeptisch', 'answer'],
                  ['Erst als er gesehen hat', 'clue'],
                  ['seine Meinung geändert', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das kann ich gut verstehen, meine Familie in Kathmandu macht sich auch manchmal Gedanken. Ich bin ja extra nach München gekommen, um nach dem Sprachkurs zuerst das Studienkolleg zu besuchen und danach hier Architektur zu studieren.',
                marks: [
                  ['nach dem Sprachkurs', 'clue'],
                  ['hier Architektur zu studieren', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Architektur in München, wie cool! Und wie kommst du mit Deutsch voran? Du sprichst doch schon richtig flüssig.',
                marks: [
                  ['wie kommst du mit Deutsch voran', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Danke dir, aber mir fehlt oft noch die Routine. Zeitungsartikel lesen und Grammatikaufgaben lösen klappt inzwischen erstaunlich gut. Am meisten Mühe habe ich damit, ganz spontan zu sprechen und schnelle Alltagsgespräche im Zug oder im Laden sofort zu verstehen.',
                marks: [
                  ['Zeitungsartikel lesen', 'trap'],
                  ['klappt inzwischen erstaunlich gut', 'clue'],
                  ['Am meisten Mühe habe ich damit, ganz spontan zu sprechen', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Das kenne ich aus meinem eigenen Kurs hier an der Volkshochschule! Ich besuche nämlich zweimal pro Woche einen Abendkurs für technisches Englisch, weil unsere Firma viele Kunden in Asien und den USA hat. Meine Schwester macht parallel Spanisch, aber für mich ist Englisch beruflich wichtiger.',
                marks: [
                  ['Abendkurs für technisches Englisch', 'answer'],
                  ['Meine Schwester macht parallel Spanisch', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Super Idee! Sag mal, nächste Woche muss ich im Kurs eine fünfminütige Präsentation halten und bin schon ein bisschen nervös. Hättest du vielleicht am Samstag Lust, mir einmal zuzuhören und Feedback zu geben?',
                marks: [
                  ['am Samstag Lust, mir einmal zuzuhören', 'clue'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Klar, sehr gern! Samstag um vierzehn Uhr im Lesecafé der Stadtbibliothek? Dann gehen wir deine Folien zusammen durch und ich stelle dir danach ein paar typische Fragen.',
                marks: [
                  ['Samstag um vierzehn Uhr im Lesecafé', 'answer'],
                  ['gehen wir deine Folien zusammen durch', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Abgemacht! Als Dankeschön bringe ich eine Thermoskanne nepalesischen Gewürztee mit. Bis Samstag, Jonas!',
                marks: [
                  ['Abgemacht', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Jonas hat sein Wirtschaftsstudium mit einem Abschluss beendet.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Abbruch-vs.-Abschluss-Falle',
                  en: 'Quit vs. Graduated Trap',
                  ne: 'छोडेको र पास भएको जाल',
                },
                evidence: 'Ich habe Wirtschaft nach drei Semestern abgebrochen',
                explain: {
                  en: 'Jonas dropped out ("abgebrochen") after three semesters because the lectures felt too dry — he did not finish the degree.',
                  ne: 'योनासले तीन सेमेस्टरपछि पढाइ छोडे ("abgebrochen"), डिग्री पूरा गरेनन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'In seiner Ausbildung wechselt Jonas zwischen Betrieb und Berufsschule.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Sinngemäße-Übereinstimmung',
                  en: 'Exact Meaning Match',
                  ne: 'सही अर्थ मिलान',
                },
                evidence: 'Drei Wochen arbeite ich praktisch in unserem Betrieb … und danach gehe ich immer eine ganze Woche in die Berufsschule',
                explain: {
                  en: 'He alternates between three weeks of practical work at his company and one week at vocational school ("wechselt sich ab").',
                  ne: 'तीन हप्ता कम्पनीमा प्रयोगात्मक काम र एक हप्ता व्यावसायिक स्कुलमा पढाइ आलोपालो ("wechselt sich ab") हुन्छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Jonas’ Eltern fanden seine Entscheidung für die Ausbildung von Anfang an großartig.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Anfang-vs.-Später-Falle',
                  en: 'At-First vs. Later Trap',
                  ne: 'सुरुमा र पछि बीचको जाल',
                },
                evidence: 'Am Anfang waren beide ziemlich skeptisch, besonders mein Vater.',
                explain: {
                  en: 'Watch the time phrase "von Anfang an": at first both parents were skeptical, and his father only warmed up later after seeing Jonas’s good grades.',
                  ne: '"von Anfang an" (सुरुदेखि नै) मा ध्यान दिनुहोस्: सुरुमा दुवैजना शङ्कालु थिए, पछि राम्रो नतिजा देखेपछि मात्र बुबाको विचार बदलियो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Lakshmi plant, nach dem Deutschkurs ein Studium in München zu beginnen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zukunftsplan-Prüfung',
                  en: 'Future-Plan Check',
                  ne: 'भविष्यको योजना जाँच',
                },
                evidence: 'nach dem Sprachkurs zuerst das Studienkolleg zu besuchen und danach hier Architektur zu studieren',
                explain: {
                  en: 'Lakshmi explicitly explains that she came to Munich to attend the Studienkolleg after her language course and then study architecture there.',
                  ne: 'लक्ष्मीले भाषा कोर्सपछि Studienkolleg गरेर म्युनिखमै आर्किटेक्चर पढ्ने योजना स्पष्ट बताएकी छन्।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Für Lakshmi ist das Lesen deutscher Zeitungsartikel die größte Schwierigkeit.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Flipped-Skill Trap',
                  ne: 'कौशल उल्ट्याउने जाल',
                },
                evidence: 'Zeitungsartikel lesen … klappt inzwischen erstaunlich gut. Am meisten Mühe habe ich damit, ganz spontan zu sprechen',
                explain: {
                  en: 'Reading newspaper articles already goes surprisingly well for her. Her biggest hurdle is speaking spontaneously and catching fast everyday speech.',
                  ne: 'पत्रिका पढ्न त उनलाई अहिले राम्रो आइसक्यो। सबैभन्दा गाह्रोचाहिँ तुरुन्तै बोल्न र छिटो बोलिएको कुरा बुझ्न हुन्छ।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Jonas lernt zurzeit abends an der Volkshochschule Spanisch.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Personen-Verwechslungs-Falle',
                  en: 'Wrong-Person Trap',
                  ne: 'व्यक्ति साट्ने जाल',
                },
                evidence: 'Abendkurs für technisches Englisch … Meine Schwester macht parallel Spanisch',
                explain: {
                  en: 'Jonas takes technical English for work; it is his sister who is taking Spanish at the same time.',
                  ne: 'योनासले कामको लागि प्राविधिक अङ्ग्रेजी पढिरहेका छन्; स्पेनिस पढ्ने त उनकी बहिनी हुन्।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Am Samstag wollen die beiden gemeinsam Lakshmis Vortrag üben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Synonym-Bestätigung',
                  en: 'Synonym Match (Präsentation = Vortrag)',
                  ne: 'समानार्थी मिलान (Präsentation = Vortrag)',
                },
                evidence: 'Samstag um vierzehn Uhr im Lesecafé … Dann gehen wir deine Folien zusammen durch',
                explain: {
                  en: 'Jonas agrees right away to meet Saturday at 14:00 at the library café to practice her slides and ask follow-up questions ("Präsentation" = "Vortrag").',
                  ne: 'शनिबार दिउँसो २ बजे लाइब्रेरी क्याफेमा भेटेर स्लाइड अभ्यास गर्ने र प्रश्न सोध्ने पक्का हुन्छ ("Präsentation" = "Vortrag")।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 4 · Radiodiskussion (2× · Aufgaben 23–30)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Radiodiskussion',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören nun eine Gesprächsrunde im Radio zum Thema „Lebenslanges Lernen: Kurse vor Ort oder selbstständig mit Apps?“. Sie hören die Sendung zweimal. Entscheiden Sie für jede Aussage (23 bis 30), wer sie äußert: die Moderatorin (a), Herr Krämer (b) oder Frau Yilmaz (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Immer mehr Erwachsene bilden sich neben dem Beruf regelmäßig weiter.',
          options: [
            { key: 'a', text: 'Moderatorin Katrin Blum' },
            { key: 'b', text: 'Stefan Krämer' },
            { key: 'c', text: 'Nadia Yilmaz' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderatorin (Katrin Blum)',
                gender: 'female',
                de: 'Willkommen bei „Wissen aktuell“! Immer mehr Erwachsene bilden sich heute neben dem Beruf weiter – ob für eine neue Sprache, für Computerkenntnisse oder einen beruflichen Neustart. Doch wie lernt man am erfolgreichsten: im klassischen Abendkurs oder flexibel per Lern-App? Darüber spreche ich heute mit Stefan Krämer, dem Leiter einer großen Volkshochschule, und mit Nadia Yilmaz, Webentwicklerin und Gründerin einer Lernplattform. Schön, dass Sie beide da sind!',
                marks: [
                  ['Immer mehr Erwachsene bilden sich heute neben dem Beruf weiter', 'clue'],
                  ['im klassischen Abendkurs oder flexibel per Lern-App', 'clue'],
                ],
              },
              {
                speaker: 'Stefan Krämer',
                gender: 'male',
                de: 'Guten Tag! Ich sehe natürlich, dass Lern-Apps in den ersten zwei Wochen eine enorme Begeisterung auslösen. Aber unsere Erfahrung zeigt ganz deutlich: Sobald der Alltag stressig wird, fehlen der persönliche Kontakt und die feste Gruppe – und sehr viele brechen dann einfach ab.',
                marks: [
                  ['in den ersten zwei Wochen eine enorme Begeisterung', 'answer'],
                  ['fehlen der persönliche Kontakt und die feste Gruppe – und sehr viele brechen dann einfach ab', 'answer'],
                ],
              },
              {
                speaker: 'Nadia Yilmaz',
                gender: 'female',
                de: 'Das stimmt teilweise, Herr Krämer, aber man darf die Lebensrealität vieler Berufstätiger nicht vergessen. Wer im Krankenhaus im Schichtdienst arbeitet oder abends kleine Kinder ins Bett bringen muss, schafft es schlicht nicht, jeden Dienstag pünktlich um neunzehn Uhr in einem Kursraum zu sitzen.',
                marks: [
                  ['Wer im Krankenhaus im Schichtdienst arbeitet oder abends kleine Kinder ins Bett bringen muss', 'answer'],
                  ['schafft es schlicht nicht, jeden Dienstag pünktlich um neunzehn Uhr in einem Kursraum zu sitzen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Katrin Blum)',
                gender: 'female',
                de: 'Da sprechen Sie genau das an, was uns auch viele Hörerinnen und Hörer vor der Sendung geschrieben haben. Auffällig war dabei allerdings: Etliche haben uns ehrlich erzählt, dass sie schon drei oder vier Lern-Apps heruntergeladen und nach wenigen Monaten frustriert wieder vom Handy gelöscht haben.',
                marks: [
                  ['viele Hörerinnen und Hörer vor der Sendung geschrieben', 'clue'],
                  ['schon drei oder vier Lern-Apps heruntergeladen und nach wenigen Monaten frustriert wieder vom Handy gelöscht haben', 'answer'],
                ],
              },
              {
                speaker: 'Nadia Yilmaz',
                gender: 'female',
                de: 'Genau deshalb entwickeln wir heute ganz andere Programme als vor fünf Jahren. Moderne Lernsoftware merkt sich automatisch, bei welchen Aufgaben jemand wiederholt Fehler macht, und stellt daraufhin genau passende Wiederholungen zusammen – so wie ein geduldiger Nachhilfelehrer.',
                marks: [
                  ['Moderne Lernsoftware merkt sich automatisch', 'answer'],
                  ['bei welchen Aufgaben jemand wiederholt Fehler macht, und stellt daraufhin genau passende Wiederholungen zusammen', 'answer'],
                ],
              },
              {
                speaker: 'Stefan Krämer',
                gender: 'male',
                de: 'Für Vokabeln oder reine Fachbegriffe funktioniert so ein System sicher prima. Aber gerade beim Sprachenlernen reicht bloßes Anklicken auf dem Bildschirm nicht aus. Man lernt erst richtig zu kommunizieren, wenn man echten Menschen gegenübersitzt, nachfragen muss und gemeinsam über Missverständnisse lacht.',
                marks: [
                  ['beim Sprachenlernen reicht bloßes Anklicken auf dem Bildschirm nicht aus', 'answer'],
                  ['wenn man echten Menschen gegenübersitzt', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Katrin Blum)',
                gender: 'female',
                de: 'Herr Krämer, manche denken ja, digitale Angebote seien ohnehin nur etwas für junge Leute. Wie erleben Sie das bei älteren Kursteilnehmenden an Ihrer Volkshochschule?',
                marks: [
                  ['nur etwas für junge Leute', 'trap'],
                ],
              },
              {
                speaker: 'Stefan Krämer',
                gender: 'male',
                de: 'Da erlebe ich jedes Semester positive Überraschungen! Auch Menschen über sechzig nutzen unsere Online-Übungen und Videokurse mit großer Freude – entscheidend ist nur, dass wir ihnen in der ersten Woche beim Einrichten der Technik ruhig helfen.',
                marks: [
                  ['Auch Menschen über sechzig nutzen unsere Online-Übungen und Videokurse mit großer Freude', 'answer'],
                  ['in der ersten Woche beim Einrichten der Technik ruhig helfen', 'answer'],
                ],
              },
              {
                speaker: 'Nadia Yilmaz',
                gender: 'female',
                de: 'Das freut mich total zu hören! Meiner Meinung nach liegt das Hauptproblem gar nicht bei der Wahl zwischen App und Kurs, sondern bei der fehlenden Zeit. Arbeitgeber sollten ihren Mitarbeiterinnen und Mitarbeitern endlich feste bezahlte Stunden während der regulären Arbeitszeit zum Weiterlernen einräumen.',
                marks: [
                  ['Arbeitgeber sollten ihren Mitarbeiterinnen und Mitarbeitern', 'answer'],
                  ['feste bezahlte Stunden während der regulären Arbeitszeit zum Weiterlernen einräumen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Katrin Blum)',
                gender: 'female',
                de: 'Ein wichtiger Punkt! Dabei wissen überraschend viele Angestellte in Deutschland gar nicht, dass sie in den meisten Bundesländern ohnehin schon einen gesetzlichen Anspruch auf bezahlten Bildungsurlaub haben – oft fünf Tage im Jahr.',
                marks: [
                  ['überraschend viele Angestellte in Deutschland gar nicht', 'answer'],
                  ['gesetzlichen Anspruch auf bezahlten Bildungsurlaub haben', 'answer'],
                ],
              },
              {
                speaker: 'Stefan Krämer',
                gender: 'male',
                de: 'Absolut richtig! Und wenn Betriebe diesen Bildungsurlaub aktiv unterstützen, profitieren am Ende beide Seiten: Die Beschäftigten bleiben neugierig und die Firmen behalten gut ausgebildete Fachkräfte.',
                marks: [
                  ['profitieren am Ende beide Seiten', 'clue'],
                ],
              },
              {
                speaker: 'Nadia Yilmaz',
                gender: 'female',
                de: 'Dem kann ich nur zustimmen. Am stärksten ist wahrscheinlich die Kombination: unter der Woche zwanzig Minuten flexibel mit der App trainieren und einmal pro Woche gemeinsam in der Gruppe diskutieren.',
                marks: [
                  ['Kombination', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Katrin Blum)',
                gender: 'female',
                de: 'Das ist ein wunderbares Schlusswort! Herzlichen Dank an Frau Yilmaz und Herrn Krämer für diese anregende Diskussion. Informationen zum Bildungsurlaub finden Sie wie immer auf unserer Internetseite.',
                marks: [
                  ['Informationen zum Bildungsurlaub', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Wer nur mit einer App lernt, verliert ohne feste Gruppe oft schnell die Ausdauer.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katrin Blum' },
                  { key: 'b', label: 'b', text: 'Stefan Krämer' },
                  { key: 'c', label: 'c', text: 'Nadia Yilmaz' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Sprecher-Zuordnung',
                  en: 'Speaker Attribution',
                  ne: 'बोल्ने व्यक्ति पहिचान',
                },
                evidence: 'fehlen der persönliche Kontakt und die feste Gruppe – und sehr viele brechen dann einfach ab',
                explain: {
                  en: 'Stefan Krämer (VHS director) argues right at the start that apps excite people for two weeks, then many quit without a fixed group.',
                  ne: 'स्टेफान क्रेमरले सुरुमै भन्छन् कि एपले सुरुको २ हप्ता मात्र उत्साह दिन्छ, समूह नभएपछि धेरैले बीचमै छोड्छन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Für Menschen mit unregelmäßigen Arbeitszeiten oder Kindern passen starre Abendkurse oft nicht.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katrin Blum' },
                  { key: 'b', label: 'b', text: 'Stefan Krämer' },
                  { key: 'c', label: 'c', text: 'Nadia Yilmaz' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Beispiel-Paraphrase',
                  en: 'Example Paraphrase',
                  ne: 'उदाहरणको समानार्थी रूप',
                },
                evidence: 'Wer im Krankenhaus im Schichtdienst arbeitet oder abends kleine Kinder ins Bett bringen muss, schafft es schlicht nicht',
                explain: {
                  en: 'Nadia Yilmaz points to hospital shift workers ("Schichtdienst" = unregelmäßige Arbeitszeiten) and parents of young kids who cannot make a fixed 19:00 class.',
                  ne: 'नादिया यिलमाजले अस्पतालको सिफ्ट काम र साना बच्चा भएका मान्छेलाई निश्चित साँझको कक्षा भ्याउन गाह्रो हुन्छ भन्छिन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Etliche Zuhörerinnen und Zuhörer haben mehrere Lern-Apps enttäuscht wieder entfernt.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katrin Blum' },
                  { key: 'b', label: 'b', text: 'Stefan Krämer' },
                  { key: 'c', label: 'c', text: 'Nadia Yilmaz' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Aussage-Falle',
                  en: 'Host-Quote Trap',
                  ne: 'सञ्चालकको भनाइ पहिचान',
                },
                evidence: 'dass sie schon drei oder vier Lern-Apps heruntergeladen und nach wenigen Monaten frustriert wieder vom Handy gelöscht haben',
                explain: {
                  en: 'Don’t forget the host! Moderatorin Katrin Blum reports what listeners wrote in before the show ("frustriert … gelöscht" = enttäuscht entfernt).',
                  ne: 'सञ्चालकलाई नबिर्सनुहोस्! क्याट्रिन ब्लुमले नै श्रोताहरूले निराश भएर ३-४ वटा एप डिलिट गरेको कुरा सुनाएकी छन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Gute Lernprogramme passen ihre Übungen automatisch an typische Fehler der Lernenden an.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katrin Blum' },
                  { key: 'b', label: 'b', text: 'Stefan Krämer' },
                  { key: 'c', label: 'c', text: 'Nadia Yilmaz' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Fachmeinungs-Zuordnung',
                  en: 'Expert Viewpoint Match',
                  ne: 'विशेषज्ञको तर्क पहिचान',
                },
                evidence: 'Moderne Lernsoftware merkt sich automatisch, bei welchen Aufgaben jemand wiederholt Fehler macht, und stellt daraufhin genau passende Wiederholungen zusammen',
                explain: {
                  en: 'Nadia Yilmaz explains how modern learning software tracks repeated mistakes and builds custom reviews like a patient tutor.',
                  ne: 'नादिया यिलमाजले आधुनिक सफ्टवेयरले बारम्बार हुने गल्ती सम्झेर मिल्दो अभ्यास बनाउँछ भनेर बताउँछिन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Eine Fremdsprache lernt man nicht allein durch Klicken, sondern vor allem im persönlichen Gespräch.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katrin Blum' },
                  { key: 'b', label: 'b', text: 'Stefan Krämer' },
                  { key: 'c', label: 'c', text: 'Nadia Yilmaz' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gegenargument-Zuordnung',
                  en: 'Counter-Argument Match',
                  ne: 'प्रतिवाद पहिचान',
                },
                evidence: 'beim Sprachenlernen reicht bloßes Anklicken auf dem Bildschirm nicht aus. Man lernt erst richtig zu kommunizieren, wenn man echten Menschen gegenübersitzt',
                explain: {
                  en: 'Stefan Krämer pushes back: clicking on a screen is fine for vocabulary, but real language communication needs face-to-face talk.',
                  ne: 'स्टेफान क्रेमरले शब्दार्थका लागि ठीकै भए पनि भाषा सिक्न स्क्रिन थिचेर मात्र पुग्दैन, वास्तविक मान्छेसँग कुरा गर्नुपर्छ भन्छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Mit etwas Hilfe beim Start kommen auch ältere Lernende mit Online-Kursen sehr gut zurecht.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katrin Blum' },
                  { key: 'b', label: 'b', text: 'Stefan Krämer' },
                  { key: 'c', label: 'c', text: 'Nadia Yilmaz' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Frage-vs.-Antwort-Falle',
                  en: 'Question vs. Answer Trap',
                  ne: 'प्रश्न र उत्तरको जाल',
                },
                evidence: 'Auch Menschen über sechzig nutzen unsere Online-Übungen und Videokurse mit großer Freude – entscheidend ist nur, dass wir ihnen in der ersten Woche beim Einrichten der Technik ruhig helfen.',
                explain: {
                  en: 'The host asks about older learners, but it is Stefan Krämer who gives this positive observation about people over sixty.',
                  ne: 'सञ्चालकले प्रश्न मात्र सोधेकी हुन्; साठी वर्षमाथिका मान्छेले सुरुको प्राविधिक सहयोग पाए अनलाइन कोर्स रमाएर गर्छन् भन्ने भनाइ स्टेफान क्रेमरको हो।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Firmen sollten ihren Beschäftigten bezahlte Weiterbildungszeit innerhalb der Arbeitswoche gewähren.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katrin Blum' },
                  { key: 'b', label: 'b', text: 'Stefan Krämer' },
                  { key: 'c', label: 'c', text: 'Nadia Yilmaz' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Forderungs-Zuordnung',
                  en: 'Proposal Attribution',
                  ne: 'माग वा सुझाव पहिचान',
                },
                evidence: 'Arbeitgeber sollten ihren Mitarbeiterinnen und Mitarbeitern endlich feste bezahlte Stunden während der regulären Arbeitszeit zum Weiterlernen einräumen.',
                explain: {
                  en: 'Nadia Yilmaz makes this demand: employers ("Arbeitgeber" = Firmen) should give staff paid learning hours during regular work time.',
                  ne: 'नादिया यिलमाजले कम्पनीहरूले कामकै समयभित्र तलबसहित सिक्ने घण्टा दिनुपर्छ भनेर सुझाव राख्छिन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Viele Arbeitnehmende kennen ihr gesetzliches Recht auf Bildungsurlaub überhaupt nicht.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katrin Blum' },
                  { key: 'b', label: 'b', text: 'Stefan Krämer' },
                  { key: 'c', label: 'c', text: 'Nadia Yilmaz' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Fakt-Falle',
                  en: 'Host-Fact Trap',
                  ne: 'सञ्चालकको तथ्य पहिचान',
                },
                evidence: 'Dabei wissen überraschend viele Angestellte in Deutschland gar nicht, dass sie in den meisten Bundesländern ohnehin schon einen gesetzlichen Anspruch auf bezahlten Bildungsurlaub haben',
                explain: {
                  en: 'Moderatorin Katrin Blum brings up this fact ("wissen … gar nicht" = kennen … überhaupt nicht), and Stefan Krämer only agrees afterward.',
                  ne: 'जर्मनीका धेरै कर्मचारीलाई तलबसहितको शैक्षिक बिदाको कानुनी अधिकार थाहा छैन भन्ने तथ्य सञ्चालक क्याट्रिन ब्लुमले नै राखेकी हुन्।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 2 · LESEN (65 Minuten · 30 Aufgaben)
  // ===========================================================================
  lesen: {
    minutes: 65,
    parts: [
      // -----------------------------------------------------------------------
      // LESEN TEIL 1 · Blog / Tagebuch (ca. 10 Min. · Aufgaben 1–6 · R/F)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Blog / Tagebuch',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie den folgenden Blogbeitrag über ein Auslandssemester in Frankreich. Entscheiden Sie anschließend, ob die Aussagen 1 bis 6 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Felix verbringt gerade ein Semester an einer Hochschule in Lyon.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'mein-auslandsjahr.de/felix-in-lyon',
            subhead: 'Von Felix Neumann · 18. November · Kategorie: Studium & Sprachen',
            paragraphs: [
              {
                de: 'Hallo zusammen! Heute bin ich genau zehn Wochen in Lyon und möchte endlich erzählen, wie mein Auslandssemester bisher läuft. Ehrlich gesagt hatte ich vor der Abreise riesige Zweifel. In der Schule hatte ich zwar zwei Jahre Französisch, aber das ist ewig her – vor dem Abflug konnte ich kaum drei fehlerfreie Sätze am Stück sprechen.',
                marks: [
                  ['zwei Jahre Französisch', 'answer'],
                  ['konnte ich kaum drei fehlerfreie Sätze am Stück sprechen', 'answer'],
                ],
              },
              {
                de: 'Auch der Start war erst einmal ziemlich chaotisch. Da ich von Deutschland aus kein bezahlbares WG-Zimmer gefunden hatte, verbrachte ich meine ersten vierzehn Tage in einer lauten Jugendherberge nahe dem Bahnhof. Zum Glück meldete sich dann das Studierendenwerk und bot mir ein kleines, helles Zimmer in einem Wohnheim am Fluss an – seitdem fühle ich mich richtig angekommen.',
                marks: [
                  ['kein bezahlbares WG-Zimmer gefunden hatte', 'clue'],
                  ['verbrachte ich meine ersten vierzehn Tage in einer lauten Jugendherberge', 'answer'],
                  ['Zimmer in einem Wohnheim', 'trap'],
                ],
              },
              {
                de: 'Meine größte Rettung für die Sprache war das Tandemprogramm der Universität. Schon in der zweiten Woche lernte ich Camille kennen. Während ich hier Umwelttechnik studiere, macht sie ihren Master in Geschichte und möchte nächstes Jahr ein Praktikum in Berlin absolvieren. Zweimal pro Woche trinken wir zusammen Kaffee – eine Stunde reden wir nur Französisch, eine Stunde nur Deutsch.',
                marks: [
                  ['Umwelttechnik studiere', 'clue'],
                  ['macht sie ihren Master in Geschichte', 'answer'],
                ],
              },
              {
                de: 'An der Uni selbst war die erste Zeit allerdings deutlich anstrengender als erwartet. Die Dozentinnen und Dozenten sprechen im Hörsaal unglaublich schnell und benutzen unzählige Fachwörter, sodass ich am Anfang höchstens die Hälfte verstand. Erst nachdem mir französische Kommilitonen ihre Mitschriften geliehen hatten und ich jeden Abend Zusammenfassungen durchging, kam ich gut mit.',
                marks: [
                  ['sprechen im Hörsaal unglaublich schnell', 'clue'],
                  ['sodass ich am Anfang höchstens die Hälfte verstand', 'answer'],
                  ['kam ich gut mit', 'trap'],
                ],
              },
              {
                de: 'Weil das Leben in einer französischen Großstadt nicht gerade billig ist, habe ich mir im Oktober noch einen kleinen Nebenjob gesucht. Zweimal nachmittags helfe ich zwei Jugendlichen aus der Nachbarschaft bei ihren Deutsch-Hausaufgaben. Reich werde ich davon natürlich nicht, aber das Geld deckt locker meine wöchentlichen Einkäufe auf dem Markt.',
                marks: [
                  ['kleinen Nebenjob gesucht', 'clue'],
                  ['helfe ich zwei Jugendlichen aus der Nachbarschaft bei ihren Deutsch-Hausaufgaben', 'answer'],
                  ['deckt locker meine wöchentlichen Einkäufe', 'answer'],
                ],
              },
              {
                de: 'Mein Fazit nach gut zwei Monaten? Viele Studierende schieben ein Auslandssemester immer weiter hinaus, weil sie glauben, sie müssten die Landessprache erst perfekt beherrschen. Genau das halte ich für einen Fehler! Gerade im echten Alltag verliert man die Angst vor Fehlern am schnellsten – traut euch einfach und bewerbt euch!',
                marks: [
                  ['glauben, sie müssten die Landessprache erst perfekt beherrschen', 'trap'],
                  ['Genau das halte ich für einen Fehler!', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Felix sprach schon vor seiner Reise nach Lyon fließend Französisch.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Übertreibungs-Falle',
              en: 'Skill-Exaggeration Trap',
              ne: 'क्षमता बढाइचढाइ गर्ने जाल',
            },
            evidence: 'vor dem Abflug konnte ich kaum drei fehlerfreie Sätze am Stück sprechen',
            explain: {
              en: 'He only had two years of school French long ago and could barely say three error-free sentences before flying — far from fluent.',
              ne: 'उनले स्कुलमा जम्मा दुई वर्ष फ्रेन्च पढेका थिए र उड्नुअघि तीनवटा शुद्ध वाक्य पनि बोल्न सक्दैनथे — धाराप्रवाह त छँदै थिएन।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'In den ersten beiden Wochen wohnte Felix in einer Jugendherberge.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Zeitangaben-Synonym',
              en: 'Time-Unit Synonym (14 Tage = 2 Wochen)',
              ne: 'समय एकाइ मिलान (१४ दिन = २ हप्ता)',
            },
            evidence: 'verbrachte ich meine ersten vierzehn Tage in einer lauten Jugendherberge',
            explain: {
              en: 'Fourteen days ("vierzehn Tage") equals the first two weeks ("den ersten beiden Wochen"), before he moved into a dorm room.',
              ne: '"vierzehn Tage" (चौध दिन) भनेकै सुरुका दुई हप्ता ("den ersten beiden Wochen") हो — होस्टेलपछि मात्र उनलाई डर्म कोठा मिल्यो।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Felix’ Tandempartnerin Camille studiert dasselbe Fach wie er.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Fächer-Kontrast-Falle',
              en: 'Different-Major Trap',
              ne: 'विषय फरक भएको जाल',
            },
            evidence: 'Während ich hier Umwelttechnik studiere, macht sie ihren Master in Geschichte',
            explain: {
              en: 'The connector "Während" sets up a contrast: Felix studies environmental engineering ("Umwelttechnik"), whereas Camille does her Master’s in history ("Geschichte").',
              ne: '"Während" ले फरक देखाउँछ: फेलिक्सले वातावरण इन्जिनियरिङ पढ्छन्, तर कामिल इतिहासमा मास्टर्स गर्दै छिन्।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Bei seinen ersten Vorlesungen an der Hochschule verstand Felix problemlos fast alles.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Anfang-vs.-Fortschritt-Falle',
              en: 'Beginning vs. Later Trap',
              ne: 'सुरुको र पछिको अवस्था साट्ने जाल',
            },
            evidence: 'sodass ich am Anfang höchstens die Hälfte verstand',
            explain: {
              en: 'At the start he understood at most half ("höchstens die Hälfte") because of fast speech and technical terms; keeping up only came later.',
              ne: 'सुरुमा उनले मुस्किलले आधा कुरा ("höchstens die Hälfte") मात्र बुझ्थे; साथीहरूको नोट पढेपछि मात्र पछि सहज भएको हो।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Mit Nachhilfeunterricht verdient Felix Geld für seine Lebensmitteleinkäufe.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Alltags-Paraphrase',
              en: 'Paraphrase Match',
              ne: 'समानार्थी मिलान',
            },
            evidence: 'helfe ich zwei Jugendlichen aus der Nachbarschaft bei ihren Deutsch-Hausaufgaben. … das Geld deckt locker meine wöchentlichen Einkäufe auf dem Markt.',
            explain: {
              en: 'Helping two neighborhood teens with German homework is tutoring ("Nachhilfeunterricht"), and the pay easily covers his weekly market groceries.',
              ne: 'छिमेकका दुई विद्यार्थीलाई जर्मन गृहकार्यमा सघाउनु नै ट्युसन ("Nachhilfe") हो र त्यसले उनको साप्ताहिक बजार खर्च राम्ररी धान्छ।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Felix empfiehlt, erst dann ins Ausland zu gehen, wenn man die Sprache fehlerfrei spricht.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Meinungs-Umkehr-Falle',
              en: 'Reversed-Advice Trap',
              ne: 'सल्लाह उल्ट्याउने जाल',
            },
            evidence: 'glauben, sie müssten die Landessprache erst perfekt beherrschen. Genau das halte ich für einen Fehler!',
            explain: {
              en: 'Felix quotes the belief that you need perfect language skills first, then flatly calls that a mistake ("halte ich für einen Fehler") and tells readers to apply anyway.',
              ne: 'पहिले भाषा पूरै जान्नुपर्छ भन्ने सोचलाई फेलिक्सले सीधै गल्ती ("einen Fehler") भन्छन् र डराएर नरोक्न सुझाव दिन्छन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Zwei Pressetexte (ca. 20 Min. · Aufgaben 7–12 · MC3)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Zwei Pressetexte',
        suggestedMin: 20,
        directionsDe:
          'Lesen Sie die beiden kurzen Zeitungsartikel aus der Presse. Lösen Sie zu Text 1 die Aufgaben 7 bis 9 und zu Text 2 die Aufgaben 10 bis 12. Kreuzen Sie jeweils die zutreffende Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wo hat Sabine Köhler ihren Abendkurs absolviert?',
          options: [
            { key: 'a', text: 'An einer privaten Fernuniversität.' },
            { key: 'b', text: 'An einem Bildungszentrum in Nürnberg.' },
            { key: 'c', text: 'Direkt in der Kantine ihrer alten Firma.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Zurück auf die Schulbank – Weiterbildung neben dem Beruf',
            subhead: 'Süddeutsche Bildungsrundschau · Beruf & Zukunft',
            paragraphs: [
              {
                de: 'Wer früher mit zwanzig Jahren einen Beruf erlernt hatte, blieb meist bis zur Rente in derselben Branche. Heute sieht der Arbeitsmarkt völlig anders aus: Immer mehr Erwachsene zwischen dreißig und fünfzig entscheiden sich dafür, neben ihrem regulären Job noch einmal eine neue Qualifikation oder einen Abschluss nachzuholen.',
                marks: [
                  ['Immer mehr Erwachsene zwischen dreißig und fünfzig', 'answer'],
                  ['neben ihrem regulären Job noch einmal eine neue Qualifikation oder einen Abschluss nachzuholen', 'answer'],
                ],
              },
              {
                de: 'Ein typisches Beispiel ist Sabine Köhler aus Nürnberg. Nach fünfzehn Jahren im Einzelhandel spürte die zweiundvierzigjährige Verkäuferin, dass sie beruflich etwas Neues wagen wollte. Zwei Jahre lang besuchte sie dreimal pro Woche nach Feierabend einen Lehrgang für Buchhaltung und digitale Verwaltung an einem städtischen Bildungszentrum – und bestand im Sommer mit Auszeichnung.',
                marks: [
                  ['dreimal pro Woche nach Feierabend einen Lehrgang', 'clue'],
                  ['städtischen Bildungszentrum', 'clue'],
                ],
              },
              {
                de: 'Erfreulich für Lernwillige: Auch viele Unternehmen haben inzwischen umgedacht. Weil auf dem Arbeitsmarkt überall qualifizierte Kräfte fehlen, übernehmen immer mehr Betriebe die Hälfte oder sogar die gesamten Kurskosten – nicht aus gesetzlichem Zwang, sondern weil sie zuverlässige, erfahrene Mitarbeitende dauerhaft an die Firma binden möchten.',
                marks: [
                  ['nicht aus gesetzlichem Zwang', 'trap'],
                  ['weil sie zuverlässige, erfahrene Mitarbeitende dauerhaft an die Firma binden möchten', 'answer'],
                ],
              },
              {
                de: 'Trotzdem warnt Sabine Köhler davor, den Aufwand zu unterschätzen. „Die Lehrer waren wunderbar und die Bücher wurden von meiner Firma bezahlt“, erzählt sie. „Am härtesten war es, über vierundzwanzig Monate hinweg kaum noch freie Abende für meine Kinder und zum Ausruhen zu haben. Ohne die Hilfe meines Mannes hätte ich das nicht geschafft.“',
                marks: [
                  ['Die Lehrer waren wunderbar', 'trap'],
                  ['Bücher wurden von meiner Firma bezahlt', 'trap'],
                  ['Am härtesten war es, über vierundzwanzig Monate hinweg kaum noch freie Abende für meine Kinder und zum Ausruhen zu haben', 'answer'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Handwerk im Wandel – Wie eine Tischlerei junge Talente gewinnt',
            subhead: 'Regionalreport Wirtschaft & Ausbildung',
            paragraphs: [
              {
                de: 'Noch vor fünf Jahren blickte Schreinermeister Lukas Berg aus Freiburg besorgt in die Zukunft. Obwohl sein Familienbetrieb voller Aufträge für maßgefertigte Holzmöbel war und er die Werkstatt frisch modernisiert hatte, blieben gleich zwei Ausbildungsplätze zwei Jahre hintereinander unbesetzt – schlicht weil sich fast keine Jugendlichen mehr bewarben.',
                marks: [
                  ['voller Aufträge', 'trap'],
                  ['Werkstatt frisch modernisiert', 'trap'],
                  ['blieben gleich zwei Ausbildungsplätze zwei Jahre hintereinander unbesetzt', 'answer'],
                ],
              },
              {
                de: 'Statt nur über den Fachkräftemangel zu klagen, stellte Berg sein gesamtes Bewerbungskonzept um. Wer Interesse hat, muss heute keine lange schriftliche Mappe mehr einschicken, sondern darf drei Tage lang bezahlt in der Werkstatt mitarbeiten und echte Möbelstücke mitbauen. So merken beide Seiten sofort, ob der Beruf wirklich passt.',
                marks: [
                  ['drei Tage lang bezahlt in der Werkstatt mitarbeiten und echte Möbelstücke mitbauen', 'answer'],
                ],
              },
              {
                de: 'Außerdem kombinierte der Betrieb klassisches Handwerk mit moderner Technik: Auszubildende entwerfen Schränke am Computer in 3D, bedienen präzise Fräsmaschinen und können auf Wunsch eine Vier-Tage-Woche wählen. Der reguläre Besuch der Berufsschule bleibt selbstverständlich fester Bestandteil der Ausbildung, genau wie die praktische Arbeit vor Ort.',
                marks: [
                  ['Der reguläre Besuch der Berufsschule bleibt selbstverständlich fester Bestandteil', 'trap'],
                ],
              },
              {
                de: 'Der Erfolg gibt der Freiburger Werkstatt recht: Für den kommenden Herbst gingen bereits neunzehn Bewerbungen auf drei freie Plätze ein. Besonders überrascht hat Lukas Berg, wie vielfältig die Gruppe geworden ist – neben Realschülerinnen melden sich mittlerweile auch zahlreiche junge Erwachsene, die nach einigen Semestern an der Hochschule lieber etwas Handfestes lernen möchten.',
                marks: [
                  ['neben Realschülerinnen', 'trap'],
                  ['zahlreiche junge Erwachsene, die nach einigen Semestern an der Hochschule lieber etwas Handfestes lernen möchten', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: 'Worum geht es in Text 1 vor allem?',
            options: [
              { key: 'a', label: 'a', text: 'Um strengere Abschlussprüfungen für junge Auszubildende.' },
              { key: 'b', label: 'b', text: 'Um Berufstätige, die sich neben der Arbeit weiterbilden und neu qualifizieren.' },
              { key: 'c', label: 'c', text: 'Um den Mangel an Arbeitsplätzen im Einzelhandel.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Globalverstehen-Thema',
              en: 'Main-Idea Check',
              ne: 'मुख्य विषय पहिचान',
            },
            evidence: 'Immer mehr Erwachsene zwischen dreißig und fünfzig entscheiden sich dafür, neben ihrem regulären Job noch einmal eine neue Qualifikation oder einen Abschluss nachzuholen.',
            explain: {
              en: 'Text 1 focuses on working adults who go back to evening classes to earn new qualifications alongside their job.',
              ne: 'पाठ १ को मुख्य विषय नै जागिरसँगै थप तालिम वा नयाँ योग्यता हासिल गर्न साँझको कक्षा पढ्ने वयस्कहरू हुन्।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Warum bezahlen viele Firmen heute einen Teil der Weiterbildungskosten?',
            options: [
              { key: 'a', label: 'a', text: 'Weil neue Gesetze sie dazu verpflichten.' },
              { key: 'b', label: 'b', text: 'Weil sie erfahrene Mitarbeiter langfristig behalten wollen.' },
              { key: 'c', label: 'c', text: 'Weil die Kurse ausschließlich am Wochenende stattfinden.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Nicht-Sondern-Falle',
              en: 'Not-A-But-B Trap',
              ne: 'यो होइन बरु त्यो जाल',
            },
            evidence: 'nicht aus gesetzlichem Zwang, sondern weil sie zuverlässige, erfahrene Mitarbeitende dauerhaft an die Firma binden möchten',
            explain: {
              en: 'The text explicitly rejects legal obligation ("nicht aus gesetzlichem Zwang") and states companies want to keep experienced staff long-term ("dauerhaft an die Firma binden").',
              ne: 'कानुनी बाध्यताले होइन ("nicht aus gesetzlichem Zwang"), अनुभवी कर्मचारीलाई लामो समय कम्पनीमै टिकाइराख्न खर्च व्यहोर्ने गरिएको हो।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Was fand Sabine Köhler während ihres zweijährigen Lehrgangs am schwierigsten?',
            options: [
              { key: 'a', label: 'a', text: 'Die teuren Bücher selbst bezahlen zu müssen.' },
              { key: 'b', label: 'b', text: 'Zu wenig Hilfe von den Kursleiterinnen zu bekommen.' },
              { key: 'c', label: 'c', text: 'Wenig freie Zeit für Familie und Erholung zu haben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Gegenteil-Auswahl-Falle',
              en: 'Positive-Detail Distractor Trap',
              ne: 'सकारात्मक कुराबाट झुक्क्याउने जाल',
            },
            evidence: 'Am härtesten war es, über vierundzwanzig Monate hinweg kaum noch freie Abende für meine Kinder und zum Ausruhen zu haben.',
            explain: {
              en: 'Her hardest hurdle was having almost no free evenings for her kids and rest. Both teachers ("wunderbar") and books ("von meiner Firma bezahlt") were positives, not problems.',
              ne: 'सबैभन्दा गाह्रो कुरा छोराछोरी र आरामका लागि बेलुका फुर्सद नहुनु थियो। शिक्षक राम्रा थिए र किताबको पैसा कम्पनीले नै तिरेको थियो।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Welche Schwierigkeit hatte die Tischlerei Berg vor fünf Jahren?',
            options: [
              { key: 'a', label: 'a', text: 'Es gab zu wenige Kundenaufträge für Holzmöbel.' },
              { key: 'b', label: 'b', text: 'Die offenen Ausbildungsstellen blieben ohne Bewerber.' },
              { key: 'c', label: 'c', text: 'Die Werkstatt war veraltet und brauchte dringend Geld.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Obwohl-Falle',
              en: 'Although-Contrast Trap',
              ne: '"Obwohl" विरोधाभासको जाल',
            },
            evidence: 'Obwohl sein Familienbetrieb voller Aufträge … war und er die Werkstatt frisch modernisiert hatte, blieben gleich zwei Ausbildungsplätze zwei Jahre hintereinander unbesetzt',
            explain: {
              en: 'Orders were full and the workshop was freshly modernized — the actual problem was finding trainees for two vacant apprenticeship spots.',
              ne: 'अर्डर प्रशस्त थिए र कार्यशाला नयाँ बनाइसकिएको थियो — खास समस्या त दुईवटा तालिम सिटमा निवेदक नपाउनु थियो।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Was bietet die Tischlerei interessierten Bewerberinnen und Bewerbern neu an?',
            options: [
              { key: 'a', label: 'a', text: 'Ein kurzes, bezahltes Ausprobieren direkt in der Werkstatt.' },
              { key: 'b', label: 'b', text: 'Eine Ausbildung ganz ohne Berufsschulunterricht.' },
              { key: 'c', label: 'c', text: 'Die Möglichkeit, die gesamte Ausbildung online zu machen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Detail-Präzision',
              en: 'Exact-Detail Check',
              ne: 'सटीक विवरण जाँच',
            },
            evidence: 'darf drei Tage lang bezahlt in der Werkstatt mitarbeiten und echte Möbelstücke mitbauen',
            explain: {
              en: 'Applicants can work three paid trial days right in the workshop ("bezahlt in der Werkstatt mitarbeiten"). Vocational school and in-person work remain mandatory.',
              ne: 'निवेदकहरूले ३ दिन तलबसहित कार्यशालामा प्रत्यक्ष काम गरेर हेर्न पाउँछन्। व्यावसायिक स्कुल र प्रत्यक्ष काम त अनिवार्य नै छ।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Wer gehört inzwischen auch zu den Bewerbern der Tischlerei?',
            options: [
              { key: 'a', label: 'a', text: 'Nur Jugendliche mit einem sehr guten Abitur.' },
              { key: 'b', label: 'b', text: 'Studierende, die sich gegen ein Weiterstudieren entschieden haben.' },
              { key: 'c', label: 'c', text: 'Ausschließlich erfahrene Schreiner aus anderen Städten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Exklusivitäts-Falle',
              en: 'Only/Exclusively Trap',
              ne: '"मात्र / केवल" शब्दको जाल',
            },
            evidence: 'zahlreiche junge Erwachsene, die nach einigen Semestern an der Hochschule lieber etwas Handfestes lernen möchten',
            explain: {
              en: 'Options a ("Nur") and c ("Ausschließlich") are classic traps. The text mentions both secondary schoolers and many university dropouts who want practical hands-on skills.',
              ne: '"Nur" र "Ausschließlich" जस्ता शब्द प्रायः जाल हुन्छन्। पाठमा स्कुल विद्यार्थीसँगै कलेज केही सेमेस्टर पढेपछि व्यावहारिक सीप सिक्न चाहनेहरू पनि आउँछन् भनिएको छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Anzeigen zuordnen (ca. 10 Min. · Aufgaben 13–19 · 1× '0')
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Anzeigen zuordnen',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie zuerst die Situationen 13 bis 19 und danach die zehn Anzeigen (a bis j). Finden Sie für jede Person die passende Anzeige. Wenn es für eine Situation keine geeignete Anzeige gibt, wählen Sie „0“. Jede Anzeige darf nur einmal verwendet werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Der vierzehnjährige Sohn Ihrer Nachbarin braucht nachmittags Hilfe in Mathematik.',
          answer: 'c',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Lernen, Kurse & Weiterbildung',
            cards: [
              {
                key: 'a',
                title: 'Sprachschule „Dialog“ – Deutsch B2 Intensiv',
                de: 'Sie möchten sicher die B2-Prüfung bestehen? Unser Präsenzkurs läuft Montag bis Freitag von 9:00 bis 12:30 Uhr im Stadtzentrum. Kleine Gruppen, erfahrene Lehrkräfte, Kursgebühr 340 € pro Monat. Keine Abendtermine.',
                marks: [
                  ['B2-Prüfung', 'trap'],
                  ['9:00 bis 12:30 Uhr', 'trap'],
                  ['Kursgebühr 340 €', 'trap'],
                  ['Keine Abendtermine.', 'trap'],
                ],
              },
              {
                key: 'b',
                title: 'VHS Abendakademie – Frei & sicher präsentieren',
                de: 'Herzklopfen vor Vorträgen? An sechs Donnerstagabenden (18:30–20:30 Uhr) trainieren Sie in einer kleinen Gruppe mit maximal zehn Personen, klar zu sprechen, Folien gut aufzubauen und Lampenfieber abzubauen.',
                marks: [
                  ['sechs Donnerstagabenden', 'answer'],
                  ['klar zu sprechen, Folien gut aufzubauen und Lampenfieber abzubauen', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Lernstudio Nord – Nachhilfe Mathe & Physik',
                de: 'Schwierigkeiten in der Schule? Wir unterstützen Schülerinnen und Schüler der Klassen 7 bis 10 jeden Nachmittag bei Hausaufgaben und Klassenarbeiten. Einzel- oder Zweierunterricht.',
                marks: [
                  ['Klassen 7 bis 10 jeden Nachmittag', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'CodeStart Online – Programmieren für Einsteiger',
                de: 'Lernen Sie Python und Webdesign flexibel neben dem Job! Live-Workshops abends ab 19:00 Uhr oder am Wochenende plus Video-Aufzeichnungen. Vorkenntnisse sind nicht nötig – inklusive Abschlusszertifikat.',
                marks: [
                  ['flexibel neben dem Job', 'answer'],
                  ['abends ab 19:00 Uhr oder am Wochenende', 'answer'],
                  ['Vorkenntnisse sind nicht nötig', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Campus-Bücherbörse – Fachbücher aus zweiter Hand',
                de: 'Warum neu zahlen? Jeden ersten Samstag im Monat verkaufen und tauschen Lernende und Studierende gebrauchte Wörterbücher, Grammatiktrainer und Fachliteratur zu fairen Preisen in der Mensa-Halle.',
                marks: [
                  ['gebrauchte Wörterbücher, Grammatiktrainer', 'answer'],
                  ['zu fairen Preisen', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Kulturbrücke e. V. – Offenes Sprachtandem',
                de: 'Sprachen kostenlos im echten Gespräch üben! Wir vermitteln Tandempartner für Deutsch, Englisch, Spanisch und viele weitere Sprachen. Treffen nach eigener Absprache im Café. Achtung: kein Unterricht und keine Zertifikate.',
                marks: [
                  ['Sprachen kostenlos', 'trap'],
                  ['kein Unterricht und keine Zertifikate.', 'trap'],
                ],
              },
              {
                key: 'g',
                title: 'Handwerkskammer – Praxistag zum Ausprobieren',
                de: 'Noch unsicher, welcher Beruf passt? Junge Menschen zwischen 15 und 22 Jahren können am Samstag kostenlos vier echte Werkstätten testen: Holz, Elektro, Bäckerei und Metall. Werkzeuge und Mittagessen sind frei!',
                marks: [
                  ['zwischen 15 und 22 Jahren', 'clue'],
                  ['am Samstag kostenlos vier echte Werkstätten testen', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Beratung „Wegweiser“ – Master im Ausland',
                de: 'Individuelles Coaching für Bewerbungen an Hochschulen in Großbritannien und den USA (Motivationsschreiben & Stipendien). Nur für Master-Bewerber mit Englischkenntnissen ab Niveau C1. Honorar auf Anfrage.',
                marks: [
                  ['Nur für Master-Bewerber', 'trap'],
                ],
              },
              {
                key: 'i',
                title: 'Bürgerhaus West – Techniktreff ab 60',
                de: 'Sie haben ein neues Smartphone oder Tablet und wünschen sich geduldige Hilfe? Jeden Mittwoch von 10:00 bis 11:30 Uhr erklären Ehrenamtliche ganz kostenlos E-Mails, Fotos und Videotelefonate – ohne Voranmeldung.',
                marks: [
                  ['Smartphone oder Tablet', 'answer'],
                  ['ganz kostenlos E-Mails, Fotos und Videotelefonate', 'answer'],
                ],
              },
              {
                key: 'j',
                title: 'Musikschule Klangwerk – Spätkurse für Berufstätige',
                de: 'Endlich ein Instrument lernen! Wir bieten Einzelunterricht für Gitarre und Klavier flexibel nach 19:00 Uhr an. Sie haben noch kein eigenes Instrument? Kein Problem – in den ersten drei Monaten leihen wir Ihnen gern eines aus.',
                marks: [
                  ['Gitarre und Klavier flexibel nach 19:00 Uhr', 'answer'],
                  ['in den ersten drei Monaten leihen wir Ihnen gern eines aus', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Ihre Kollegin arbeitet Vollzeit und möchte abends oder am Wochenende ganz ohne Vorkenntnisse Programmieren lernen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Kriterien-Volltreffer',
              en: 'Full-Criteria Match',
              ne: 'सबै शर्त मिलान',
            },
            evidence: 'Lernen Sie Python und Webdesign flexibel neben dem Job! Live-Workshops abends ab 19:00 Uhr oder am Wochenende … Vorkenntnisse sind nicht nötig',
            explain: {
              en: 'Ad d checks every single box: coding for beginners without prior knowledge, scheduled evenings or weekends so it fits a full-time job.',
              ne: 'विज्ञापन d मा सबै कुरा मिल्छ: सुरुवाती तहको प्रोग्रामिङ, कुनै पूर्वज्ञान नचाहिने, अनि जागिरसँगै बेलुका वा शनिबार-आइतबार गर्न मिल्ने।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Ihr 68-jähriger Onkel hat ein neues Tablet bekommen und sucht kostenlose Hilfe für E-Mails und Videogespräche.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'i',
            trapTag: {
              de: 'Zielgruppen-Treffer',
              en: 'Target-Group Match',
              ne: 'लक्षित समूह मिलान',
            },
            evidence: 'Techniktreff ab 60 … Smartphone oder Tablet … ganz kostenlos E-Mails, Fotos und Videotelefonate',
            explain: {
              en: 'Ad i is tailored to adults over 60 who want free, patient help with tablets, email, and video calls.',
              ne: 'विज्ञापन i ६० वर्षमाथिका लागि ट्याब्लेट, इमेल र भिडियो कल निःशुल्क सिकाउने कार्यक्रम हो।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Ein Mitschüler aus Ihrem Kurs möchte preiswert gebrauchte Wörterbücher und Grammatikbücher kaufen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Schlüsselwort-Match',
              en: 'Direct Keyword Match',
              ne: 'सीधा शब्द मिलान',
            },
            evidence: 'gebrauchte Wörterbücher, Grammatiktrainer und Fachliteratur zu fairen Preisen',
            explain: {
              en: 'Ad e (Campus-Bücherbörse) sells second-hand dictionaries and grammar books at fair prices ("preiswert" = "zu fairen Preisen").',
              ne: 'विज्ञापन e मा सस्तो दाममा ("zu fairen Preisen") पुराना शब्दकोश र व्याकरणका किताब किन्न पाइन्छ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Ihre achtzehnjährige Nichte weiß noch nicht, welcher Handwerksberuf zu ihr passt, und möchte am Wochenende praktisch schnuppern.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Alters-und-Zeit-Match',
              en: 'Age & Weekend Match',
              ne: 'उमेर र समय मिलान',
            },
            evidence: 'Junge Menschen zwischen 15 und 22 Jahren können am Samstag kostenlos vier echte Werkstätten testen',
            explain: {
              en: 'Ad g lets 15–22-year-olds try out four real craft workshops (wood, electrical, bakery, metal) on Saturday for free.',
              ne: 'विज्ञापन g मा १५–२२ वर्षका युवाले शनिबार चारवटा सीपमूलक कार्यशाला निःशुल्क परीक्षण गर्न पाउँछन्।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Ihre Freundin hat oft Nervosität vor Vorträgen und sucht einen Abendkurs, um frei zu präsentieren.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Synonym-Match',
              en: 'Synonym Match (Nervosität = Lampenfieber)',
              ne: 'समानार्थी मिलान (Nervosität = Lampenfieber)',
            },
            evidence: 'An sechs Donnerstagabenden (18:30–20:30 Uhr) trainieren Sie … klar zu sprechen, Folien gut aufzubauen und Lampenfieber abzubauen.',
            explain: {
              en: 'Ad b runs on Thursday evenings and specifically trains clear speaking, slide structure, and overcoming stage fright ("Lampenfieber" = Nervosität).',
              ne: 'विज्ञापन b बिहीबार साँझ चल्छ र मञ्चको डर ("Lampenfieber") हटाएर स्पष्ट प्रस्तुति दिन सिकाउँछ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Sie suchen einen kostenlosen Deutsch-Abendkurs auf Niveau B1, der mit einem offiziellen Zertifikat endet.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: '0',
            trapTag: {
              de: 'Null-Falle (Keine passende Anzeige)',
              en: 'Zero-Match Trap (a & f both fail)',
              ne: 'शून्य उत्तरको जाल (कुनै विज्ञापन मिल्दैन)',
            },
            evidence: 'Keine Abendtermine. / Achtung: kein Unterricht und keine Zertifikate.',
            explain: {
              en: 'This is the mandatory "0" (no match)! Ad a is B2, morning-only, and costs 340 €; ad f is free, but has no lessons and gives no certificate.',
              ne: 'यही हो अनिवार्य "0" (कुनै मिल्दैन) प्रश्न! विज्ञापन a बिहान मात्र चल्छ, B2 हो र ३४० युरो लाग्छ; अनि f निःशुल्क भए पनि न कक्षा छ न प्रमाणपत्र।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ihr Bekannter möchte nach der Arbeit abends Gitarre lernen, hat aber selbst noch keine Gitarre.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'j',
            trapTag: {
              de: 'Zusatzbedingungs-Match',
              en: 'Extra-Need Match (Loan Instrument)',
              ne: 'थप शर्त मिलान (सापटीको बाजा)',
            },
            evidence: 'Gitarre und Klavier flexibel nach 19:00 Uhr … in den ersten drei Monaten leihen wir Ihnen gern eines aus.',
            explain: {
              en: 'Ad j offers evening guitar lessons after 19:00 and explicitly lends out an instrument for the first three months.',
              ne: 'विज्ञापन j मा बेलुका ७ बजेपछि गिटार कक्षा छ र सुरुको तीन महिना बाजा सापटी पनि दिइन्छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Leserbriefe (ca. 15 Min. · Aufgaben 20–26 · Ja/Nein)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Leserbriefe',
        suggestedMin: 15,
        directionsDe:
          'In einer Zeitschrift für Bildung und Gesellschaft wird die Frage diskutiert: „Sollte ein Auslandssemester für alle Studierenden Pflicht sein?“ Lesen Sie die sieben Lesermeinungen (20 bis 26) und entscheiden Sie jeweils: Ist diese Person für ein verpflichtendes Auslandssemester? Wählen Sie „Ja“ oder „Nein“.',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Petra für ein verpflichtendes Auslandssemester im Studium?',
          answer: 'Nein',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Pflicht-Auslandssemester für alle?',
            cards: [
              {
                key: '20',
                title: 'Hannah, 24, Göttingen',
                de: 'Ich habe mein eigenes Austauschsemester in Valencia geliebt und würde die tollen Erfahrungen niemals missen wollen. Trotzdem halte ich eine Pflicht für völlig ungerecht: Viele Studierende müssen nebenbei arbeiten oder Angehörige pflegen und können nicht einfach ein halbes Jahr wegziehen. Wer will, soll gut gefördert werden – aber zwingen darf man niemanden.',
                marks: [
                  ['Austauschsemester in Valencia geliebt', 'trap'],
                  ['Trotzdem halte ich eine Pflicht für völlig ungerecht', 'answer'],
                  ['zwingen darf man niemanden.', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Tobias, 31, Stuttgart',
                de: 'In meinem Ingenieursteam arbeiten täglich Kolleginnen aus sechs Ländern zusammen. Wer nie längere Zeit im Ausland gelebt hat, merkt oft erst im Beruf, wie unsicher er in einer Fremdsprache oder in einer anderen Arbeitskultur ist. Deshalb sollte mindestens ein Semester im Ausland fest zu jedem Studium gehören – natürlich begleitet von fairen Stipendien.',
                marks: [
                  ['Deshalb sollte mindestens ein Semester im Ausland fest zu jedem Studium gehören', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Miriam, 27, Rostock',
                de: 'In der Theorie klingt das großartig, aber in der Praxis gibt es noch viel zu viele Hürden. Oft werden Prüfungen aus dem Ausland zu Hause gar nicht anerkannt, sodass sich das Studium unnötig verlängert. Solange die Hochschulen das nicht sauber lösen, sollte ein Auslandsaufenthalt unbedingt freiwillig bleiben.',
                marks: [
                  ['In der Theorie klingt das großartig', 'trap'],
                  ['sollte ein Auslandsaufenthalt unbedingt freiwillig bleiben.', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Lakshmi Shrestha, 20, München',
                de: 'Seit ich selbst zum Lernen von Kathmandu nach Deutschland gekommen bin, spüre ich jeden Tag, wie sehr ein Perspektivwechsel den eigenen Horizont erweitert. Man baut Vorurteile ab, wird viel selbstständiger und lernt fürs ganze Leben. Wenn es genug finanzielle Unterstützung gibt, bin ich klar dafür, ein Auslandssemester verpflichtend einzuführen.',
                marks: [
                  ['Perspektivwechsel den eigenen Horizont erweitert', 'clue'],
                  ['bin ich klar dafür, ein Auslandssemester verpflichtend einzuführen.', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Bernd, 56, Kiel',
                de: 'Nicht jeder Beruf hat einen internationalen Schwerpunkt. Eine angehende Grundschullehrerin oder ein Steuerberater lernt meiner Ansicht nach deutlich mehr durch ein halbes Jahr Praxis in einem Betrieb vor Ort als durch ein erzwungenes Semester in einem anderen Land. Bildungspolitik sollte individuelle Wege ermöglichen statt Einheitspflichten.',
                marks: [
                  ['Nicht jeder Beruf hat einen internationalen Schwerpunkt.', 'clue'],
                  ['statt Einheitspflichten.', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Svenja, 22, Marburg',
                de: 'Ganz ehrlich: Wenn es freiwillig bleibt, trauen sich genau die schüchternen Studierenden oft nicht, den Schritt zu wagen – dabei würden sie am meisten davon profitieren! Als fester Bestandteil des Studienplans wäre der Schritt normal, die Unis müssten genügend Partnerplätze schaffen und alle könnten echte Spracherfahrung sammeln.',
                marks: [
                  ['Wenn es freiwillig bleibt', 'clue'],
                  ['Als fester Bestandteil des Studienplans wäre der Schritt normal', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Daniel, 39, Erfurt',
                de: 'Wir reden ständig über Klimaschutz und Wohnungsmangel – und dann sollen hunderttausende junge Menschen jedes Jahr gezwungen werden, quer über Kontinente zu fliegen und kurzfristig Zimmer zu suchen? Internationale Zusammenarbeit lässt sich heute wunderbar über digitale gemeinsame Projekte pflegen, ganz ohne Reisezwang.',
                marks: [
                  ['gezwungen werden, quer über Kontinente zu fliegen', 'clue'],
                  ['ganz ohne Reisezwang.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Hannah für ein verpflichtendes Auslandssemester?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Persönlich-Ja-Pflicht-Nein-Falle',
              en: 'Loved-It-But-No-Mandate Trap',
              ne: 'आफूलाई मन परे पनि अनिवार्य हुँदैन भन्ने जाल',
            },
            evidence: 'Trotzdem halte ich eine Pflicht für völlig ungerecht … zwingen darf man niemanden.',
            explain: {
              en: 'Classic Teil 4 trap: Hannah loved her own semester in Valencia, but pivots with "Trotzdem" — making it mandatory is unfair ("zwingen darf man niemanden").',
              ne: 'क्लासिक Teil 4 जाल: हानालाई आफ्नो स्पेनको अनुभव त धेरै मन पर्‍यो, तर "Trotzdem" पछि उनी अनिवार्य बनाउनु अन्याय हो भन्छिन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Tobias für ein verpflichtendes Auslandssemester?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Klare-Zustimmung',
              en: 'Clear-Yes Stance',
              ne: 'स्पष्ट समर्थन',
            },
            evidence: 'Deshalb sollte mindestens ein Semester im Ausland fest zu jedem Studium gehören',
            explain: {
              en: 'Tobias says at least one semester abroad should firmly belong to every degree ("fest zu jedem Studium gehören") to prepare graduates for international teams.',
              ne: 'टोबियासले कम्तीमा एक सेमेस्टर विदेश पढाइ हरेक डिग्रीमा अनिवार्य रूपमा जोडिनुपर्छ भन्छन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Miriam für ein verpflichtendes Auslandssemester?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Theorie-vs.-Praxis-Falle',
              en: 'Theory vs. Practice Trap',
              ne: 'सिद्धान्त र व्यवहारको जाल',
            },
            evidence: 'sollte ein Auslandsaufenthalt unbedingt freiwillig bleiben.',
            explain: {
              en: 'Even though she says it sounds great in theory, credit recognition problems lead her to conclude it must stay voluntary ("freiwillig bleiben").',
              ne: 'सिद्धान्तमा राम्रो सुनिए पनि क्रेडिट नजोडिने झन्झटले गर्दा यो ऐच्छिक ("freiwillig") नै रहनुपर्छ भन्छिन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Lakshmi für ein verpflichtendes Auslandssemester?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Bedingte-Zustimmung',
              en: 'Clear Support with Funding Note',
              ne: 'छात्रवृत्तिसहितको समर्थन',
            },
            evidence: 'bin ich klar dafür, ein Auslandssemester verpflichtend einzuführen.',
            explain: {
              en: 'Lakshmi clearly supports introducing a mandatory semester abroad ("klar dafür … verpflichtend einzuführen"), as long as enough financial aid is offered.',
              ne: 'आर्थिक सहयोग पर्याप्त भएमा विदेशको एक सेमेस्टर अनिवार्य गर्नुपर्छ भनेर लक्ष्मी स्पष्ट समर्थन गर्छिन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Bernd für ein verpflichtendes Auslandssemester?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Alternativvorschlag-Falle',
              en: 'Local-Alternative Rejection',
              ne: 'स्थानीय विकल्प देखाएर अस्वीकार',
            },
            evidence: 'statt Einheitspflichten.',
            explain: {
              en: 'Bernd rejects uniform mandates ("statt Einheitspflichten") and thinks many local professions gain more from domestic internships.',
              ne: 'बर्न्ड सबैमा एउटै बाध्यता थोपर्नुहुँदैन ("statt Einheitspflichten") र आफ्नै देशको इन्टर्नशिप बढी उपयोगी हुन्छ भन्छन्।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Svenja für ein verpflichtendes Auslandssemester?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Indirekte-Zustimmung',
              en: 'Implicit-Yes Phrasing',
              ne: 'अप्रत्यक्ष तर स्पष्ट समर्थन',
            },
            evidence: 'Als fester Bestandteil des Studienplans wäre der Schritt normal',
            explain: {
              en: 'Svenja argues making it a fixed part of the curriculum ("fester Bestandteil") helps shy students take the leap and forces universities to provide enough spots.',
              ne: 'स्वेन्जाले पाठ्यक्रमको अनिवार्य भाग बनाएमा लजालु विद्यार्थीले पनि आँट गर्छन् र सबैले अनुभव पाउँछन् भनी समर्थन गर्छिन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Daniel für ein verpflichtendes Auslandssemester?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Rhetorische-Frage-Falle',
              en: 'Rhetorical-Question Rejection',
              ne: 'व्यङ्ग्यात्मक प्रश्नबाट अस्वीकार',
            },
            evidence: 'über digitale gemeinsame Projekte pflegen, ganz ohne Reisezwang.',
            explain: {
              en: 'Daniel objects on climate and housing grounds and prefers joint online projects without any travel mandate ("ohne Reisezwang").',
              ne: 'डेनियलले वातावरण र कोठा अभावको कारण देखाउँदै यात्रा बाध्यता नराखी अनलाइन सहकार्य गर्नुपर्छ भन्छन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 5 · Regeln & Hinweise (ca. 10 Min. · Aufgaben 27–30 · MC3)
      // -----------------------------------------------------------------------
      {
        teil: 5,
        title: 'Regeln & Hinweise',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie die folgenden Teilnahmebedingungen einer Sprachakademie. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Teilnahmebedingungen & Prüfungsordnung',
            subhead: 'Volkshochschule & Sprachakademie Bergstadt · Gültig ab Oktober',
            paragraphs: [
              {
                de: '1. Anmeldung und Ermäßigung: Die Anmeldung zu einem Kurs ist über unser Online-Portal oder persönlich im Sekretariat verbindlich. Die Kursgebühr muss spätestens sieben Tage vor Kursbeginn überwiesen werden. Studierende, Auszubildende und Arbeitssuchende erhalten eine Ermäßigung von 25 Prozent – allerdings ausschließlich dann, wenn der gültige Nachweis bereits vor der Bezahlung eingereicht wird. Eine nachträgliche Erstattung ist nicht möglich.',
                marks: [
                  ['Ermäßigung von 25 Prozent', 'clue'],
                  ['ausschließlich dann, wenn der gültige Nachweis bereits vor der Bezahlung eingereicht wird', 'answer'],
                  ['Eine nachträgliche Erstattung ist nicht möglich.', 'trap'],
                ],
              },
              {
                de: '2. Rücktritt und Stufenwechsel: Ein kostenfreier Rücktritt ist bis spätestens zehn Tage vor dem ersten Unterrichtstermin schriftlich möglich. Bei einer Abmeldung zwischen dem neunten und zweiten Tag vor Kursstart wird die Hälfte der Gebühr berechnet; danach erfolgt keine Rückzahlung mehr. Sollte sich ein Kurs als zu leicht oder zu schwer erweisen, können Teilnehmende innerhalb der ersten zwei Kurswochen jedoch einmalig ohne Zusatzkosten in ein anderes Niveau wechseln.',
                marks: [
                  ['kostenfreier Rücktritt ist bis spätestens zehn Tage vor dem ersten Unterrichtstermin', 'trap'],
                  ['innerhalb der ersten zwei Kurswochen jedoch einmalig ohne Zusatzkosten in ein anderes Niveau wechseln', 'answer'],
                ],
              },
              {
                de: '3. Anwesenheit und Teilnahmebescheinigung: Eine offizielle Teilnahmebescheinigung stellen wir am Kursende automatisch aus, sofern mindestens 80 Prozent der Unterrichtsstunden besucht wurden. Fehltage wegen Krankheit können die Anwesenheitsquote auch mit ärztlichem Attest nicht erhöhen; verpasste Arbeitsblätter stehen aber jederzeit im Online-Lernraum zum Herunterladen bereit.',
                marks: [
                  ['mindestens 80 Prozent der Unterrichtsstunden', 'clue'],
                  ['verpasste Arbeitsblätter stehen aber jederzeit im Online-Lernraum', 'trap'],
                ],
              },
              {
                de: '4. Prüfungstag und Ausweispflicht: Bitte erscheinen Sie am Prüfungstag mindestens zwanzig Minuten vor Beginn. Zur Identitätskontrolle werden ausschließlich ein gültiger Reisepass oder ein amtlicher Personalausweis akzeptiert – Studierendenausweise, Krankenkassenkarten oder Führerscheine reichen nicht aus. Mobiltelefone und Smartwatches müssen vor dem Betreten des Prüfungsraums vollständig ausgeschaltet und im abschließbaren Flurschrank abgelegt werden.',
                marks: [
                  ['ausschließlich ein gültiger Reisepass oder ein amtlicher Personalausweis akzeptiert', 'answer'],
                  ['Studierendenausweise, Krankenkassenkarten oder Führerscheine reichen nicht aus', 'trap'],
                ],
              },
              {
                de: '5. Krankheit am Prüfungstag und Zertifikate: Wer am Prüfungstag plötzlich erkrankt, muss innerhalb von drei Werktagen ein ärztliches Attest im Sekretariat vorlegen. In diesem Fall kann der Termin gegen eine Verwaltungsgebühr von 15 Euro auf das nächste Prüfungsdatum umgebucht werden; ohne Attest verfällt die gesamte Prüfungsgebühr. Die Ergebnisse erhalten Sie nach rund drei Wochen digital; gedruckte Zertifikate liegen zur persönlichen Abholung bereit oder werden auf Wunsch für 5 Euro per Einschreiben zugesandt.',
                marks: [
                  ['innerhalb von drei Werktagen ein ärztliches Attest', 'answer'],
                  ['gegen eine Verwaltungsgebühr von 15 Euro auf das nächste Prüfungsdatum umgebucht werden', 'answer'],
                  ['ohne Attest verfällt die gesamte Prüfungsgebühr', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Wann bekommt man bei der Anmeldung 25 Prozent Rabatt?',
            options: [
              { key: 'a', label: 'a', text: 'Auch noch nach der Überweisung, wenn man den Ausweis später vorlegt.' },
              { key: 'b', label: 'b', text: 'Nur wenn man die Bescheinigung schon vor dem Bezahlen abgibt.' },
              { key: 'c', label: 'c', text: 'Automatisch für alle Teilnehmenden, die sich online anmelden.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zeitbedingungs-Falle',
              en: 'Timing-Condition Trap',
              ne: 'समय शर्तको जाल',
            },
            evidence: 'ausschließlich dann, wenn der gültige Nachweis bereits vor der Bezahlung eingereicht wird. Eine nachträgliche Erstattung ist nicht möglich.',
            explain: {
              en: 'The 25% discount applies strictly if proof is submitted before payment ("vor der Bezahlung"); retroactive refunds are explicitly ruled out.',
              ne: '२५% छुट पैसा तिर्नुअगाडि नै प्रमाणपत्र बुझाए मात्र पाइन्छ ("vor der Bezahlung"); पछि पैसा फिर्ता हुँदैन।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Was dürfen Kursteilnehmende in den ersten zwei Wochen nach Kursbeginn kostenlos tun?',
            options: [
              { key: 'a', label: 'a', text: 'Sich wieder abmelden und das gesamte Geld zurückerhalten.' },
              { key: 'b', label: 'b', text: 'Einmal in eine höhere oder niedrigere Kursstufe wechseln.' },
              { key: 'c', label: 'c', text: 'Einzelne verpasste Stunden privat mit der Lehrkraft nachholen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Frist-vs.-Ausnahme-Falle',
              en: 'Deadline vs. Exception Trap',
              ne: 'समयसीमा र अपवादको जाल',
            },
            evidence: 'innerhalb der ersten zwei Kurswochen jedoch einmalig ohne Zusatzkosten in ein anderes Niveau wechseln',
            explain: {
              en: 'Free cancellation ends 10 days before the course starts, not after. Within the first two weeks of class, learners can switch once to another level for free.',
              ne: 'निःशुल्क रद्द त कोर्स सुरु हुनुभन्दा १० दिनअगाडि मात्र हुन्छ। कोर्स सुरु भएको पहिलो २ हप्ताभित्र भने एकपटक निःशुल्क लेभल बदल्न मिल्छ।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Welches Dokument akzeptiert die Sprachakademie am Prüfungstag?',
            options: [
              { key: 'a', label: 'a', text: 'Einen gültigen Reisepass oder Personalausweis.' },
              { key: 'b', label: 'b', text: 'Einen Studierendenausweis mit aktuellem Foto.' },
              { key: 'c', label: 'c', text: 'Einen gültigen Führerschein.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ausschlusslisten-Falle',
              en: 'Exclusion-List Trap',
              ne: 'अमान्य कागजातको जाल',
            },
            evidence: 'ausschließlich ein gültiger Reisepass oder ein amtlicher Personalausweis akzeptiert – Studierendenausweise, Krankenkassenkarten oder Führerscheine reichen nicht aus',
            explain: {
              en: 'Only ("ausschließlich") a valid passport or official national ID is accepted; student cards and driver’s licenses are explicitly rejected.',
              ne: 'वैध पासपोर्ट वा सरकारी परिचयपत्र मात्र चल्छ ("ausschließlich"); विद्यार्थी कार्ड र ड्राइभिङ लाइसेन्स चल्दैन भनिएको छ।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Was gilt, wenn man am Prüfungstag wegen Krankheit nicht teilnehmen kann?',
            options: [
              { key: 'a', label: 'a', text: 'Man verliert die Prüfungsgebühr nur, wenn man nicht rechtzeitig ein Attest vorlegt.' },
              { key: 'b', label: 'b', text: 'Man erhält den gesamten Betrag automatisch ohne Nachweis erstattet.' },
              { key: 'c', label: 'c', text: 'Man darf die Prüfung kostenlos am übernächsten Tag schreiben.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bedingungs-Umformulierung',
              en: 'Condition-Rephrasing Trap',
              ne: 'शर्तको अर्को रूप बुझ्ने जाल',
            },
            evidence: 'muss innerhalb von drei Werktagen ein ärztliches Attest … vorlegen. In diesem Fall kann der Termin gegen eine Verwaltungsgebühr von 15 Euro … umgebucht werden; ohne Attest verfällt die gesamte Prüfungsgebühr.',
            explain: {
              en: 'With a doctor’s note within 3 working days, you can rebook for 15 €; only without the medical note ("ohne Attest") do you lose the full exam fee.',
              ne: '३ कार्यदिनभित्र डाक्टरको प्रमाणपत्र बुझाए १५ युरो तिरेर अर्को मिति सार्न मिल्छ; प्रमाणपत्र नबुझाए मात्र पूरै शुल्क डुब्छ।',
            },
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 3 · SCHREIBEN (60 Minuten · 3 Aufgaben)
  // ===========================================================================
  schreiben: {
    minutes: 60,
    parts: [
      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 1 · Persönliche E-Mail (~80 Wörter · 40 Punkte · du)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        taskType: 'email',
        title: 'Persönliche E-Mail',
        suggestedMin: 20,
        targetWords: 80,
        minWordsKillSwitch: 40,
        pointsLabel: '40 Punkte',
        register: 'du',
        directionsDe:
          'Sie besuchen seit letzter Woche einen neuen Abendkurs für Webdesign an der Volkshochschule. Schreiben Sie Ihrer Freundin Nina eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Beschreiben Sie, was Sie in dem Kurs lernen und wie die Gruppe ist.',
            en: 'Describe what you are learning in the course and what the group is like.',
            ne: 'कोर्समा के सिक्दै हुनुहुन्छ र समूह कस्तो छ वर्णन गर्नुहोस्।',
          },
          {
            de: 'Begründen Sie, warum dieser Kurs für Ihre berufliche Zukunft wichtig ist.',
            en: 'Explain why this course matters for your future career.',
            ne: 'तपाईंको भविष्यको कामका लागि यो कोर्स किन महत्त्वपूर्ण छ कारण दिनुहोस्।',
          },
          {
            de: 'Schlagen Sie Nina vor, nächste Woche einmal zu einer Probestunde mitzukommen.',
            en: 'Suggest that Nina come along to a trial class next week.',
            ne: 'अर्को हप्ता एउटा ट्रायल कक्षामा सँगै आउन निनालाई प्रस्ताव गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets answered clearly, warm du-greeting and closing, ~80 words (under 40 words = 0 points).',
            ne: 'तीनै बुँदा स्पष्ट पूरा, साथीलाई मिल्ने सुरुवात र अन्त्य, करिब ८० शब्द (४० शब्दभन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clear paragraph split with natural B1 links (weil, obwohl, außerdem, deshalb).',
            ne: 'स्पष्ट अनुच्छेद र स्वाभाविक B1 जोड्ने शब्द (weil, obwohl, außerdem, deshalb) को प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Specific learning and career words (Grundlagen, Gestalten, Berufschancen, Probestunde) instead of repeating "gut".',
            ne: '"gut" दोहोर्‍याउनुको सट्टा सान्दर्भिक शब्द (Grundlagen, Gestalten, Berufschancen, Probestunde)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Clean verb-final Nebensätze, accurate Perfekt/Präsens, and polite Konjunktiv II ("könntest du").',
            ne: 'सहायक वाक्यको अन्त्यमा क्रिया, शुद्ध काल र विनम्र Konjunktiv II ("könntest du")।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Liebe Nina,

ich wollte dir unbedingt von meinem neuen Abendkurs für Webdesign an der Volkshochschule erzählen! In den ersten zwei Terminen haben wir gelernt, wie man eine übersichtliche Internetseite plant und Fotos richtig einbindet. Unsere Gruppe ist total bunt gemischt und alle helfen sich gegenseitig.

Für meine berufliche Zukunft finde ich den Kurs besonders wichtig, weil heute fast jede Firma digitale Kenntnisse erwartet. Außerdem möchte ich mich später für ein Praktikum im Medienbereich bewerben.

Hast du nächsten Dienstag um 18:30 Uhr Zeit? Dann könntest du kostenlos zu einer Probestunde mitkommen!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Liebe Nina,', 'clue'],
            ['wie man eine übersichtliche Internetseite plant und Fotos richtig einbindet. Unsere Gruppe ist total bunt gemischt', 'answer'],
            ['weil heute fast jede Firma digitale Kenntnisse erwartet.', 'answer'],
            ['Hast du nächsten Dienstag um 18:30 Uhr Zeit? Dann könntest du kostenlos zu einer Probestunde mitkommen!', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 93 words: hits every bullet with vivid details, keeps warm du-register throughout, uses clean verb-final word order ("wie man … plant", "weil … erwartet"), and makes a concrete day/time invitation with Konjunktiv II.',
            ne: '९३ शब्दमा पूरा ४०/४० अंक: तीनै बुँदा स्पष्ट उदाहरणसहित समेटिएको छ, साथीसँगको शैली मिलेको छ, "wie" र "weil" पछि क्रिया ठ्याक्कै अन्त्यमा छ र मिति-समयसहितको निमन्त्रणा छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Nina,

wie geht es dir? Ich mache jetzt einen Kurs an der VHS. Der Kurs heißt Webdesign und ist sehr gut. Die Leute sind auch nett. Ich finde den Kurs wichtig, weil ich brauche das für die Arbeit.

Willst du nächste Woche mitkommen? Es macht Spaß.

Tschüss
Lakshmi`,
          marks: [
            ['ist sehr gut. Die Leute sind auch nett.', 'trap'],
            ['weil ich brauche das für die Arbeit.', 'trap'],
            ['Willst du nächste Woche mitkommen?', 'clue'],
          ],
          why: {
            en: 'Drops to 26/40: never says WHAT you learn in the course (bullet 1 half-empty), repeats flat A1 words ("sehr gut", "nett"), puts the verb in position 2 after "weil" ("weil ich brauche"), and stays vague about the trial session.',
            ne: 'कोर्समा के सिकाइन्छ भन्ने नै छुटेको छ, A1 स्तरका हल्का शब्द दोहोरिएका छन्, "weil ich brauche" मा क्रिया अन्त्यमा नगएको गल्ती छ र ट्रायल कक्षाको खास समय खुलाइएको छैन।',
          },
        },
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Forumsbeitrag / Meinung (~80 Wörter · 40 Punkte)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        taskType: 'forum',
        title: 'Forumsbeitrag (Meinung)',
        suggestedMin: 25,
        targetWords: 80,
        minWordsKillSwitch: 40,
        pointsLabel: '40 Punkte',
        register: 'neutral',
        directionsDe:
          'In einem Online-Bildungsforum diskutieren junge Leute über das Thema „Ausbildung oder Studium – was bietet die besseren Chancen?“. Sie lesen folgenden Beitrag von Klara: „Ein Studium an der Hochschule lohnt sich immer noch am meisten, weil man später mehr Geld verdient und bessere Aufstiegschancen hat.“ Schreiben Sie nun Ihre eigene Meinung ins Forum (circa 80 Wörter):',
        bullets: [
          {
            de: 'Gehen Sie kurz auf Klaras Aussage ein.',
            en: 'Briefly react to Klara’s statement.',
            ne: 'क्लाराको भनाइमा छोटो प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Sagen Sie klar Ihre eigene Meinung zu Ausbildung und Studium.',
            en: 'State your own clear view on apprenticeships vs. university study.',
            ne: 'व्यावसायिक तालिम र कलेज पढाइबारे आफ्नो स्पष्ट विचार राख्नुहोस्।',
          },
          {
            de: 'Begründen Sie Ihre Sicht mit einem Beispiel aus dem Alltag oder Arbeitsmarkt.',
            en: 'Support your point with a concrete job-market or everyday example.',
            ne: 'दैनिक जीवन वा श्रम बजारको ठोस उदाहरणसहित आफ्नो तर्क पुष्टि गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Direct response to Klara, clear stance, concrete example, ~80 words, no letter greeting needed.',
            ne: 'क्लाराको विचारमा प्रतिक्रिया, स्पष्ट मत, ठोस उदाहरण र करिब ८० शब्द (चिठीको सुरुवात चाहिँदैन)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Balanced contrast connectors (zwar … aber, Meiner Meinung nach, außerdem, deshalb) for smooth reasoning.',
            ne: '"zwar … aber", "Meiner Meinung nach", "außerdem" बाट सुसंगत तर्क प्रवाह।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Accurate B1 career vocabulary (Fachkräfte, Berufserfahrung, Handwerk, gleichwertig) without copying Klara word for word.',
            ne: 'क्लाराको वाक्य नक्कल नगरी सान्दर्भिक B1 शब्द (Fachkräfte, Berufserfahrung, gleichwertig)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Error-free subordinate clauses, passive or comparative forms, and clear verb placement.',
            ne: 'शुद्ध सहायक वाक्य, तुलनात्मक रूप र सही क्रिया स्थान।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Klara hat zwar recht, dass ein Studium in manchen Berufen höhere Einstiegsgehälter bringt. Trotzdem halte ich eine duale Ausbildung heute für genauso wertvoll.

Meiner Meinung nach hängt der beste Weg stark von den eigenen Stärken ab. Wer lieber praktisch arbeitet, sammelt in einer Ausbildung schon früh echte Berufserfahrung und verdient vom ersten Monat an eigenes Geld.

In Handwerks- oder Pflegeberufen werden gut ausgebildete Fachkräfte außerdem dringend gesucht. Deshalb sollten Ausbildung und Studium in unserer Gesellschaft endlich als völlig gleichwertig angesehen werden.`,
          marks: [
            ['Klara hat zwar recht, dass', 'answer'],
            ['Trotzdem halte ich eine duale Ausbildung heute für genauso wertvoll.', 'answer'],
            ['Meiner Meinung nach hängt der beste Weg stark von den eigenen Stärken ab.', 'clue'],
            ['sammelt in einer Ausbildung schon früh echte Berufserfahrung und verdient vom ersten Monat an eigenes Geld.', 'answer'],
            ['werden gut ausgebildete Fachkräfte außerdem dringend gesucht.', 'clue'],
          ],
          why: {
            en: 'Top-mark 81-word forum entry: opens directly on Klara using "zwar … Trotzdem", argues clearly with concrete examples (early pay, hands-on trades/care demand), and closes cleanly with Passiv ("werden … gesucht", "sollten … angesehen werden").',
            ne: '८१ शब्दको उत्कृष्ट फोरम उत्तर: क्लाराको कुरामा "zwar … Trotzdem" बाट सिधै प्रतिक्रिया दिई स्पष्ट मत, तलब र व्यावहारिक अनुभवको ठोस उदाहरण अनि शुद्ध Passiv प्रयोग गरिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo zusammen,

ich habe das Thema gelesen. Es ist sehr wichtig für junge Leute. Ein Studium ist gut, aber eine Ausbildung ist auch gut. Man muss selbst wissen, was man möchte. Ich finde Ausbildung gut, weil man kriegt Geld und lernt arbeiten. Aber Studium ist auch schwer. Beides hat Vor- und Nachteile.

Viele Grüße`,
          marks: [
            ['Hallo zusammen,', 'trap'],
            ['Ein Studium ist gut, aber eine Ausbildung ist auch gut.', 'trap'],
            ['weil man kriegt Geld', 'trap'],
            ['Beides hat Vor- und Nachteile.', 'trap'],
          ],
          why: {
            en: 'Only 26/40: skips Klara completely, adds an unnecessary email greeting/closing, stays on the fence with generic filler ("ist gut", "Vor- und Nachteile"), and has a verb-position error ("weil man kriegt").',
            ne: 'क्लाराको भनाइमा प्रतिक्रिया छैन, अनावश्यक चिठीको सुरुवात-अन्त्य राखिएको छ, ठोस उदाहरणबिना सामान्य कुरा मात्र छ र "weil man kriegt" मा क्रियाको स्थान गलत छ।',
          },
        },
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 3 · Formelle E-Mail (~40 Wörter · 20 Punkte · Sie)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        taskType: 'email',
        title: 'Formelle E-Mail',
        suggestedMin: 15,
        targetWords: 40,
        minWordsKillSwitch: 20,
        pointsLabel: '20 Punkte',
        register: 'Sie',
        directionsDe:
          'Sie haben sich am Sprachinstitut Nord für einen Vormittags-Vorbereitungskurs zur B1-Prüfung bei Herrn Dr. Hartmann angemeldet. Wegen neuer Arbeitszeiten in Ihrem Praktikum können Sie vormittags leider nicht mehr teilnehmen. Schreiben Sie eine kurze formelle E-Mail an Herrn Dr. Hartmann (circa 40 Wörter):',
        bullets: [
          {
            de: 'Entschuldigen Sie sich höflich und erklären Sie kurz den Grund.',
            en: 'Apologize politely and briefly give the reason.',
            ne: 'शिष्ट माफी मागेर कारण छोटकरीमा बताउनुहोस्।',
          },
          {
            de: 'Fragen Sie, ob ein Wechsel in den Abendkurs möglich ist.',
            en: 'Ask whether switching to the evening course is possible.',
            ne: 'साँझको कक्षामा सर्न मिल्छ कि मिल्दैन भनेर सोध्नुहोस्।',
          },
          {
            de: 'Bitten Sie freundlich um eine kurze Rückmeldung.',
            en: 'Politely ask for a brief reply.',
            ne: 'छोटो जवाफका लागि विनम्र अनुरोध गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 points covered clearly with exact formal greeting ("Sehr geehrter Herr Dr. …") and closing ("Mit freundlichen Grüßen" + full name).',
            ne: 'तीनै बुँदा स्पष्ट पूरा र सही औपचारिक सुरुवात-अन्त्य तथा पूरा नाम।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Tight, polite two-paragraph flow staying right around 45–55 words.',
            ne: '४५–५५ शब्दभित्र छरितो र स्पष्ट दुई अनुच्छेदको प्रवाह।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Proper formal wording (mich entschuldigen, umbuchen / wechseln, kurze Rückmeldung) with zero casual slang.',
            ne: 'उपयुक्त औपचारिक शब्द (mich entschuldigen, wechseln, kurze Rückmeldung)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate "da/weil" clause, indirect "ob"-question with verb at the end, and capitalized "Sie / Ihnen".',
            ne: 'सही "da/weil" वाक्य, अन्त्यमा क्रिया भएको "ob"-प्रश्न र ठूलो अक्षरको "Sie / Ihnen"।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrter Herr Dr. Hartmann,

leider kann ich Ihren B1-Vormittagskurs nicht besuchen, da sich meine Arbeitszeiten im Praktikum geändert haben. Für die Umstände möchte ich mich höflich bei Ihnen entschuldigen.

Wäre es möglich, dass ich stattdessen in Ihren Abendkurs wechsle? Über eine kurze Rückmeldung würde ich mich sehr freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrter Herr Dr. Hartmann,', 'clue'],
            ['da sich meine Arbeitszeiten im Praktikum geändert haben.', 'answer'],
            ['möchte ich mich höflich bei Ihnen entschuldigen.', 'answer'],
            ['Wäre es möglich, dass ich stattdessen in Ihren Abendkurs wechsle?', 'answer'],
            ['Über eine kurze Rückmeldung würde ich mich sehr freuen.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Spotless 20/20 (54 words): formal title handled correctly ("Sehr geehrter Herr Dr. Hartmann,"), polite apology + reason with "da", soft Konjunktiv II request ("Wäre es möglich…"), and formal closing with full name.',
            ne: '५४ शब्दमा पूरा २०/२० अंक: पदसहितको सही औपचारिक सुरुवात, "da" सहित कारण र माफी, "Wäre es möglich…?" को विनम्र अनुरोध र पूरा नामसहितको अन्त्य छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Herr Hartmann,

ich kann nicht am Vormittag kommen, weil ich arbeite jetzt im Praktikum. Bitte geben Sie mir einen Platz im Abendkurs und antworten Sie schnell!

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Herr Hartmann,', 'trap'],
            ['weil ich arbeite jetzt', 'trap'],
            ['Bitte geben Sie mir einen Platz', 'trap'],
            ['antworten Sie schnell!', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 13/20: "Hallo" and "Viele Grüße" break formal Sie-register, omits the apology completely, uses pushy imperatives ("antworten Sie schnell!"), and gets verb order wrong after "weil".',
            ne: '"Hallo" र "Viele Grüße" औपचारिक शैलीमा मिल्दैन, माफी माग्ने बुँदा पूरै छुटेको छ, आदेशजस्तो शैली छ र "weil ich arbeite" मा क्रियाको क्रम गलत छ।',
          },
        },
      },
    ],
  },

  // ===========================================================================
  // MODUL 4 · SPRECHEN (15 Min. Vorbereitung · 3 Teile)
  // ===========================================================================
  sprechen: {
    prepMin: 15,
    parts: [
      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 1 · Gemeinsam planen (15 Min. Prep · ~3 Min.)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Gemeinsam planen',
        prepMin: 15,
        speakMin: 3,
        modeLabel: {
          en: 'Pair planning',
          ne: 'जोडी योजना',
        },
        cardType: 'cards',
        promptTitle: 'Eine Lerngruppe für die B1-Prüfung organisieren',
        directionsDe:
          'In drei Wochen schreiben Sie und Ihr Kurskollege / Ihre Kurskollegin die Goethe-Prüfung B1. Sie möchten für vier bis fünf Leute aus Ihrem Kurs eine gemeinsame Lerngruppe organisieren. Planen Sie zusammen alle vier Punkte und treffen Sie klare Absprachen:',
        cards: [
          {
            head: 'Wann & wie oft?',
            prompt: 'An welchen Tagen und zu welcher Uhrzeit passt es für die Gruppe am besten?',
            cue: 'Stichwort: zweimal pro Woche, Mi & Sa nachmittags',
          },
          {
            head: 'Wo lernen?',
            prompt: 'In der Stadtbibliothek, in einem freien VHS-Raum oder bei jemandem zu Hause?',
            cue: 'Stichwort: Gruppenraum Stadtbibliothek (ruhig + gratis)',
          },
          {
            head: 'Was genau üben?',
            prompt: 'Auf welche Prüfungsteile sollte sich die Gruppe besonders konzentrieren?',
            cue: 'Stichwort: Sprechen zu zweit + Hören mit Timer',
          },
          {
            head: 'Material & Pausen?',
            prompt: 'Wer bringt Übungsbögen, Stoppuhr und etwas für die Pause mit?',
            cue: 'Stichwort: Kopien teilen · Tee & Obst für 10-Min-Pause',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super Idee mit der Lerngruppe vor der B1-Prüfung. Ich könnte jeden Tag abends ab neunzehn Uhr. Wollen wir uns bei mir in der WG treffen?',
            en: 'Hi Lakshmi! Great idea to start a study group before the B1 exam. I’m free every evening from 19:00. Should we meet at my shared flat?',
            ne: 'हाई लक्ष्मी! B1 परीक्षाअघि अध्ययन समूह बनाउने गजबको विचार हो। म हरेक साँझ ७ बजेपछि फुर्सद छु। मेरै फ्ल्याटमा भेट्ने हो?',
          },
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Stimmt, ein Gruppenraum in der Bibliothek ist viel ruhiger! Und was sollten wir hauptsächlich trainieren? Ich dachte, wir könnten einfach alte Lesetexte durcharbeiten.',
            en: 'True, a group room at the library is much quieter! And what should we mostly practice? I thought we could just go through old reading texts.',
            ne: 'हो त, लाइब्रेरीको समूह कोठा धेरै शान्त हुन्छ! अनि मुख्य रूपमा के अभ्यास गर्ने? पुराना पढाइका पाठहरू गरौँ कि भन्ने सोचेको थिएँ।',
          },
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Guter Punkt – Sprechen übt man allein echt schlecht. Wie teilen wir die Materialien und die Pausen auf, damit wir gut vorbereitet sind?',
            en: 'Good point — speaking is really hard to practice alone. How should we split up materials and breaks so we’re well prepared?',
            ne: 'ठीक भन्यौ — बोल्ने अभ्यास एक्लै गर्न गाह्रो हुन्छ। सामग्री र ब्रेकको व्यवस्था कसरी बाँड्ने त?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super Idee mit der Lerngruppe vor der B1-Prüfung. Ich könnte jeden Tag abends ab neunzehn Uhr. Wollen wir uns bei mir in der WG treffen?',
            marks: [
              ['abends ab neunzehn Uhr', 'trap'],
              ['bei mir in der WG', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo David! Jeden Abend wäre für einige im Kurs bestimmt zu anstrengend, weil manche Kinder haben oder spät arbeiten. Wie wäre es, wenn wir uns zweimal pro Woche treffen – zum Beispiel am Mittwoch um achtzehn Uhr und am Samstag um vierzehn Uhr? Und statt in der WG könnten wir einen kostenlosen Gruppenraum in der Stadtbibliothek reservieren, dort lenkt uns nichts ab.',
            marks: [
              ['Wie wäre es, wenn wir uns zweimal pro Woche treffen', 'clue'],
              ['am Mittwoch um achtzehn Uhr und am Samstag um vierzehn Uhr', 'answer'],
              ['kostenlosen Gruppenraum in der Stadtbibliothek reservieren', 'answer'],
            ],
          },
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Das stimmt, die Bibliothek ist perfekt und zweimal pro Woche klingt realistisch. Sollen wir in den Treffen vor allem alte Lesetexte zusammen lösen?',
            marks: [
              ['vor allem alte Lesetexte', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Lesetexte kann eigentlich jeder ganz gut allein zu Hause üben. Ich fände es sinnvoller, wenn wir die gemeinsame Zeit für Sprechen und Hören nutzen: Wir könnten die Fünf-Folien-Präsentation mit Stoppuhr proben und uns danach direkt ehrliches Feedback geben. Zum Abschluss korrigieren wir gemeinsam unsere kurzen E-Mails aus Teil drei.',
            marks: [
              ['Ich fände es sinnvoller, wenn', 'clue'],
              ['für Sprechen und Hören nutzen', 'answer'],
              ['Fünf-Folien-Präsentation mit Stoppuhr proben', 'answer'],
            ],
          },
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Du hast völlig recht, das bringt uns viel mehr! Wer kümmert sich um die Übungsblätter und um Snacks für zwischendurch?',
            marks: [
              ['Übungsblätter und um Snacks', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich kann morgen den Raum in der Bibliothek buchen und Modelltests für alle ausdrucken. Könntest du die anderen drei aus dem Kurs anschreiben und eine Stoppuhr mitbringen? Nach sechzig Minuten machen wir eine zehnminütige Pause, und jeder steuert abwechselnd Tee oder Obst bei. Sind wir uns einig?',
            marks: [
              ['Raum in der Bibliothek buchen und Modelltests für alle ausdrucken', 'answer'],
              ['Könntest du die anderen drei aus dem Kurs anschreiben', 'clue'],
              ['zehnminütige Pause', 'answer'],
              ['Sind wir uns einig?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Examiners reward genuine negotiation: gently counter at least two partner ideas ("Jeden Abend wäre … zu anstrengend", "Lesetexte kann jeder allein üben"), give reasons, and end by splitting exact tasks ("Ich buche …, könntest du …?").',
          ne: 'परीक्षकले साँचो आपसी सल्लाहमा उच्च अंक दिन्छन्: साथीका कम्तीमा दुई प्रस्तावमा शिष्ट तर्कसहित विकल्प दिनुहोस् र अन्त्यमा काम स्पष्ट बाँडफाँड गर्नुहोस्।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Ein Thema präsentieren (5 Folien · 15 Min. Prep · ~3 Min.)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Ein Thema präsentieren',
        prepMin: 15,
        speakMin: 3,
        modeLabel: {
          en: '5-slide presentation',
          ne: '५-स्लाइड प्रस्तुति',
        },
        cardType: 'slides5',
        promptTitle: 'Fremdsprachen mit Apps oder in der Sprachschule lernen?',
        directionsDe:
          'Bereiten Sie in 15 Minuten eine kurze Präsentation (ca. 3 Minuten) mithilfe der fünf Folien vor. Notieren Sie nur Stichwörter und sprechen Sie im Prüfungsgespräch möglichst frei zu Ihrem Partner und den Prüfenden.',
        cards: [
          {
            head: 'Thema & Struktur',
            prompt: 'Stellen Sie Ihr Thema vor und nennen Sie kurz die vier Schritte Ihres Vortrags.',
            cue: 'Begrüßung · Apps vs. Sprachschule · Ablauf',
          },
          {
            head: 'Persönliche Erfahrung',
            prompt: 'Wie lernen Sie selbst Deutsch oder andere Fremdsprachen im Alltag?',
            cue: 'Morgens App für Vokabeln · nachmittags B1-Kurs für Sprechen',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Wie lernen junge Menschen in Nepal meistens Fremdsprachen?',
            cue: 'Kathmandu: Sprachinstitute & Kurse · kleinere Orte: Apps & Videos',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Welche wichtigen Vor- und Nachteile haben Apps im Vergleich zur Sprachschule?',
            cue: 'Apps: günstig & flexibel · Kurs: echtes Gespräch & Korrektur',
          },
          {
            head: 'Meinung & Abschluss',
            prompt: 'Fassen Sie Ihre Meinung zusammen, danken Sie den Zuhörern und laden Sie zu Fragen ein.',
            cue: 'Kombination gewinnt · Dank · „Haben Sie noch Fragen?“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Wir beginnen nun mit Teil zwei. Bitte präsentieren Sie Ihr Thema. Sie haben ungefähr drei Minuten Zeit.',
            en: 'We will now begin Part 2. Please present your topic. You have about three minutes.',
            ne: 'अब हामी भाग २ सुरु गर्छौँ। कृपया आफ्नो विषय प्रस्तुत गर्नुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Schauen Sie gern ab und zu auf Ihre Stichwörter, aber versuchen Sie bitte, frei zu sprechen. Bitte schön!',
            en: 'Feel free to glance at your notes now and then, but please try to speak freely. Go right ahead!',
            ne: 'बीचबीचमा आफ्नो नोट हेर्न सक्नुहुन्छ, तर सकेसम्म खुलेर बोल्ने प्रयास गर्नुहोस्। सुरु गर्नुहोस्!',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Ich möchte heute über das Thema „Fremdsprachen mit Apps oder in der Sprachschule lernen?“ sprechen. Zuerst erzähle ich kurz von meinen eigenen Erfahrungen. Danach berichte ich über die Situation in meinem Heimatland Nepal, nenne wichtige Vor- und Nachteile und komme zum Schluss zu meiner persönlichen Meinung.',
            marks: [
              ['Ich möchte heute über das Thema', 'clue'],
              ['Zuerst erzähle ich', 'clue'],
              ['Situation in meinem Heimatland Nepal', 'answer'],
              ['zum Schluss zu meiner persönlichen Meinung.', 'clue'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Was meine eigenen Erfahrungen betrifft, kombiniere ich beides schon seit fast einem Jahr. Morgens in der U-Bahn wiederhole ich fünfzehn Minuten lang neue Wörter und Artikel mit einer App auf dem Handy. Nachmittags besuche ich aber bewusst eine Sprachschule, weil ich dort Fragen stellen und frei mit anderen Kursteilnehmenden sprechen kann.',
            marks: [
              ['Was meine eigenen Erfahrungen betrifft,', 'clue'],
              ['wiederhole ich fünfzehn Minuten lang neue Wörter und Artikel mit einer App', 'answer'],
              ['besuche ich aber bewusst eine Sprachschule, weil ich dort Fragen stellen und frei', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal spielen Fremdsprachen eine riesige Rolle, vor allem Englisch, aber immer häufiger auch Deutsch oder Japanisch für Ausbildung und Studium. In größeren Städten wie Kathmandu oder Pokhara besuchen sehr viele junge Menschen klassische Sprachinstitute mit täglichem Präsenzunterricht. In ländlicheren Regionen ohne gute Schulen nutzen Lernende dagegen deutlich öfter kostenlose Apps und Lernvideos auf dem Smartphone.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['In größeren Städten wie Kathmandu oder Pokhara besuchen sehr viele junge Menschen klassische Sprachinstitute', 'answer'],
              ['In ländlicheren Regionen ohne gute Schulen nutzen Lernende dagegen deutlich öfter kostenlose Apps', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Beide Lernwege haben klare Vor- und Nachteile. Ein großer Vorteil von Lern-Apps ist, dass sie günstig sind und man jederzeit flexibel üben kann – sogar im Bus oder abends spät. Andererseits korrigiert eine App selten die Aussprache in einem echten Gespräch, und man verliert allein schnell die Motivation. In einer Sprachschule bekommt man sofort professionelle Hilfe und eine feste Routine, allerdings kosten die Kurse deutlich mehr Geld und man ist an feste Zeiten gebunden.',
            marks: [
              ['Ein großer Vorteil von Lern-Apps ist,', 'clue'],
              ['günstig sind und man jederzeit flexibel üben kann', 'answer'],
              ['Andererseits korrigiert eine App selten die Aussprache in einem echten Gespräch', 'answer'],
              ['sofort professionelle Hilfe und eine feste Routine', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach ersetzt keine App eine gute Lehrkraft und echte Gespräche, aber als tägliche Ergänzung sind digitale Programme wirklich hilfreich. Am effektivsten lernt man deshalb mit einer klugen Mischung aus beidem. Damit bin ich am Ende meiner Präsentation. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
            marks: [
              ['Meiner Meinung nach ersetzt keine App eine gute Lehrkraft', 'answer'],
              ['mit einer klugen Mischung aus beidem.', 'answer'],
              ['Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Pace yourself to ~35 seconds per slide (never ramble 2 minutes on Slide 2 and rush the ending). Use clear signposts ("Zuerst…", "Was meine eigenen Erfahrungen betrifft…", "Andererseits…") and make eye contact with both your partner and the examiners.',
          ne: 'हरेक स्लाइडमा करिब ३५ सेकेन्डको सन्तुलन राख्नुहोस्। स्लाइड बदल्दा स्पष्ट जोड्ने वाक्य ("Zuerst…", "Andererseits…") प्रयोग गर्नुहोस् र साथी तथा परीक्षक दुवैतिर हेरेर बोल्नुहोस्।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 3 · Über ein Thema sprechen (Feedback & Fragen · ~2 Min.)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Über ein Thema sprechen (Feedback & Fragen)',
        prepMin: 0,
        speakMin: 2,
        modeLabel: {
          en: 'Feedback & Q&A',
          ne: 'प्रतिक्रिया र प्रश्नोत्तर',
        },
        cardType: 'cards',
        promptTitle: 'Rückmeldung geben, nachfragen und spontan antworten',
        directionsDe:
          'Nach Ihrer Präsentation reagieren Sie spontan auf Rückfragen Ihres Partners und der Prüfenden. Danach geben Sie eine kurze, freundliche Rückmeldung zum Vortrag Ihres Partners (Thema: „Duale Ausbildung nach der Schule“) und stellen eine passende Frage.',
        cards: [
          {
            head: '1. Spontan auf Fragen antworten',
            prompt: 'Beantworten Sie eine konkrete Frage zu Ihrer Präsentation mit einem kurzen Beispiel.',
            cue: '„Das ist eine interessante Frage! Bei mir hilft …“',
          },
          {
            head: '2. Feedback & Rückfrage geben',
            prompt: 'Loben Sie ein konkretes Detail aus dem Partnervortrag und stellen Sie eine interessierte Frage.',
            cue: '„Dein Vortrag hat mir gut gefallen, besonders … Mich würde noch interessieren, …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Vielen Dank für deinen interessanten Vortrag, Lakshmi! Besonders spannend fand ich den Vergleich zwischen Kathmandu und kleineren Orten. Wie viele Minuten pro Tag lernst du persönlich am liebsten mit der App?',
            en: 'Thanks for your interesting talk, Lakshmi! I really liked the comparison between Kathmandu and smaller towns. How many minutes a day do you personally prefer studying with an app?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद लक्ष्मी! काठमाडौँ र साना ठाउँबीचको तुलना एकदम मन पर्‍यो। तिमी आफैँ दिनमा कति मिनेट एपबाट पढ्न रुचाउँछ्यौ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Danke schön! Frau Shrestha, glauben Sie, dass klassische Sprachschulen in zehn Jahren wegen künstlicher Intelligenz verschwinden werden?',
            en: 'Thank you! Ms. Shrestha, do you think traditional language schools will disappear in ten years because of artificial intelligence?',
            ne: 'धन्यवाद! श्रेष्ठजी, के तपाईंलाई लाग्छ कि १० वर्षपछि एआईका कारण परम्परागत भाषा स्कुलहरू हराउनेछन्?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Vielen Dank für deinen interessanten Vortrag, Lakshmi! Besonders spannend fand ich den Vergleich zwischen Kathmandu und kleineren Orten. Wie viele Minuten pro Tag lernst du persönlich am liebsten mit der App?',
            marks: [
              ['Wie viele Minuten pro Tag', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Danke für dein nettes Feedback, David! Ich nutze die App meistens fünfzehn bis zwanzig Minuten am Stück – am liebsten morgens auf dem Weg zum Kurs. Wenn ich länger am Bildschirm sitze, lasse ich mich zu leicht ablenken, deshalb reichen kurze, regelmäßige Einheiten für mich völlig aus.',
            marks: [
              ['Danke für dein nettes Feedback', 'clue'],
              ['fünfzehn bis zwanzig Minuten am Stück', 'answer'],
              ['kurze, regelmäßige Einheiten', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Danke schön! Frau Shrestha, glauben Sie, dass klassische Sprachschulen in zehn Jahren wegen künstlicher Intelligenz verschwinden werden?',
            marks: [
              ['wegen künstlicher Intelligenz verschwinden werden?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Vielen Dank für Ihre Frage! Ich glaube nicht, dass Sprachschulen verschwinden werden. Programme mit künstlicher Intelligenz werden zwar immer besser beim Üben, aber eine Sprache lernt man schließlich, um echte Menschen zu verstehen. Der persönliche Austausch, das gemeinsame Lachen und die Ermutigung in einer Gruppe bleiben meiner Meinung nach unersetzlich.',
            marks: [
              ['Ich glaube nicht, dass Sprachschulen verschwinden werden.', 'answer'],
              ['zwar immer besser', 'clue'],
              ['Der persönliche Austausch, das gemeinsame Lachen und die Ermutigung in einer Gruppe bleiben', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'David, deine Präsentation über die duale Ausbildung fand ich übrigens sehr klar gegliedert! Besonders gut hat mir dein Beispiel aus dem Handwerk gefallen, weil man sich den Alltag sofort vorstellen konnte. Mich würde noch interessieren: Findest du, dass Schülerinnen und Schüler schon früher ein Praktikum in einem Betrieb machen sollten?',
            marks: [
              ['sehr klar gegliedert', 'clue'],
              ['Besonders gut hat mir dein Beispiel aus dem Handwerk gefallen', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['schon früher ein Praktikum in einem Betrieb machen sollten?', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Avoid one-line praise like "Dein Vortrag war gut." Name ONE specific thing you liked ("dein Beispiel aus dem Handwerk"), then ask a real open or opinion question ("Mich würde noch interessieren, …").',
          ne: '"Dein Vortrag war gut" जस्तो छोटो तारिफ मात्र नगर्नुहोस्। साथीको प्रस्तुतिबाट मन परेको एउटा ठोस बुँदा नाम लिएर प्रशंसा गर्नुहोस् र लगत्तै खुला प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_06
