// Goethe-Zertifikat A2 — Übungssatz 04 · Wohnen & Medien
// 100% original Goethe-calibrated A2 examination: 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_04 = {
  id: 'a2-04',
  level: 'a2',
  title: 'Übungssatz 04 · Wohnen & Medien',

  // ═══════════════════════════════════════════════════════════════════════════
  // HÖREN — 4 Teile · 20 Aufgaben (30 min + 3 min Übertragungszeit)
  // ═══════════════════════════════════════════════════════════════════════════
  hoeren: {
    minutes: 30,
    transferMin: 3,
    parts: [
      // ───────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 1 · Radio & Durchsagen (2×, Aufgaben 1–5)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Radio & Durchsagen',
        plays: 2,
        preReadSec: 15,
        directionsDe:
          'Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Wählen Sie für die Aufgaben 1 bis 5 die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie wird das Wetter heute Nachmittag?',
          options: [
            { key: 'a', label: 'a', text: 'Es regnet stark.' },
            { key: 'b', label: 'b', text: 'Es scheint die Sonne.' },
            { key: 'c', label: 'c', text: 'Es schneit.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Guten Morgen bei Radio Stadtklang! Ein kurzer Hinweis für alle Fans unserer Kochsendung „Schnell & Lecker“: Normalerweise hören Sie die Sendung am Sonntag um 10 Uhr. Weil wir heute live vom Stadtlauf berichten, startet die Kochsendung erst um 11 Uhr 30. Danach können Sie noch bis 12 Uhr 30 im Studio anrufen und Fragen zu den Rezepten stellen.',
                marks: [
                  ['um 10 Uhr', 'trap'],
                  ['startet die Kochsendung erst um 11 Uhr 30', 'answer'],
                  ['bis 12 Uhr 30', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Wann beginnt die Kochsendung heute im Radio?',
                options: [
                  { key: 'a', label: 'a', text: 'Um 10 Uhr.' },
                  { key: 'b', label: 'b', text: 'Um 11 Uhr 30.' },
                  { key: 'c', label: 'c', text: 'Um 12 Uhr 30.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zeitverschiebungs-Falle',
                  en: 'Moved start-time trap',
                  ne: 'समय सरेको जाल',
                },
                evidence: 'startet die Kochsendung erst um 11 Uhr 30.',
                explain: {
                  en: '10:00 is the usual time ("Normalerweise"), and 12:30 is the end of the call-in window. Today the cooking show starts at 11:30 ("erst um 11 Uhr 30").',
                  ne: '१० बजे सामान्य समय हो ("Normalerweise") र १२:३० फोन गर्ने अन्तिम समय हो। आज कुकिङ सो ११:३० मा सुरु हुन्छ ("erst um 11 Uhr 30")।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Weber (Elektro-Markt)',
                gender: 'male',
                de: 'Guten Tag, Frau Shrestha, hier ist der Elektro-Markt Weber. Ihr Laptop ist fertig! Zuerst dachten wir, der Bildschirm ist kaputt und es kostet 115 Euro. Zum Glück mussten wir nur den Akku tauschen, deshalb bezahlen Sie für die Reparatur nur 65 Euro. Wenn Sie möchten, haben wir auch passende Taschen ab 25 Euro im Angebot.',
                marks: [
                  ['115 Euro', 'trap'],
                  ['für die Reparatur nur 65 Euro', 'answer'],
                  ['ab 25 Euro', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wie viel kostet die Reparatur vom Laptop?',
                options: [
                  { key: 'a', label: 'a', text: '25 Euro.' },
                  { key: 'b', label: 'b', text: '115 Euro.' },
                  { key: 'c', label: 'c', text: '65 Euro.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Preis-Korrektur-Falle',
                  en: 'Changed-price & extra-item trap',
                  ne: 'मूल्य सच्याउने र अर्को सामानको जाल',
                },
                evidence: 'deshalb bezahlen Sie für die Reparatur nur 65 Euro.',
                explain: {
                  en: '115 € was only the first guess ("Zuerst dachten wir"), and 25 € is for a laptop bag. The actual repair costs 65 €.',
                  ne: '११५ युरो सुरुको अनुमान मात्र थियो ("Zuerst dachten wir") र २५ युरो झोलाको दाम हो। ल्यापटप मर्मतको खास खर्च ६५ युरो हो।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Kaufhaus-Durchsage',
                gender: 'female',
                de: 'Liebe Kundinnen und Kunden, willkommen in der Technik-Welt! Im Erdgeschoss finden Sie ab morgen neue Laptops mit einer gratis Maus. Nur heute gibt es im zweiten Stock alle Kopfhörer zwanzig Prozent günstiger! Smartphones und Ladegeräte erhalten Sie wie immer im ersten Stock.',
                marks: [
                  ['ab morgen neue Laptops', 'trap'],
                  ['Nur heute gibt es im zweiten Stock alle Kopfhörer zwanzig Prozent günstiger!', 'answer'],
                  ['Smartphones und Ladegeräte erhalten Sie wie immer im ersten Stock', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Was ist heute im 2. Stock besonders günstig?',
                options: [
                  { key: 'a', label: 'a', text: 'Kopfhörer.' },
                  { key: 'b', label: 'b', text: 'Smartphones.' },
                  { key: 'c', label: 'c', text: 'Laptops.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Etagen- & Tages-Falle',
                  en: 'Floor & day mismatch trap',
                  ne: 'तला र दिन मिसाउने जाल',
                },
                evidence: 'Nur heute gibt es im zweiten Stock alle Kopfhörer zwanzig Prozent günstiger!',
                explain: {
                  en: 'Laptops are on the ground floor starting tomorrow, and smartphones are on the 1st floor at normal prices. Today’s 2nd-floor discount is on headphones ("Kopfhörer").',
                  ne: 'ल्यापटपको अफर भोलिदेखि भुइँतलामा छ र स्मार्टफोन पहिलो तलामा सामान्य मूल्यमै छन्। आज दोस्रो तलामा हेडफोन ("Kopfhörer") २० प्रतिशत सस्तो छ।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Frau Lindner (Hausverwaltung)',
                gender: 'female',
                de: 'Guten Tag, hier ist Frau Lindner von der Hausverwaltung. Ich rufe wegen des Internet-Anschlusses in Ihrer WG an. Der Techniker wollte eigentlich am Dienstagvormittag kommen, hat aber leider einen Notfall in einem anderen Haus. Er kommt stattdessen am Mittwochnachmittag zwischen 14 und 16 Uhr. Am Donnerstag ist ja Feiertag.',
                marks: [
                  ['wollte eigentlich am Dienstagvormittag kommen', 'trap'],
                  ['stattdessen am Mittwochnachmittag zwischen 14 und 16 Uhr', 'answer'],
                  ['Am Donnerstag ist ja Feiertag', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wann kommt der Techniker in die Wohnung?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Dienstagvormittag.' },
                  { key: 'b', label: 'b', text: 'Am Mittwochnachmittag.' },
                  { key: 'c', label: 'c', text: 'Am Donnerstagvormittag.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Terminwechsel-Falle (eigentlich … stattdessen)',
                  en: 'Rescheduled-day trap ("eigentlich ... stattdessen")',
                  ne: 'मिति सरेको जाल (eigentlich … stattdessen)',
                },
                evidence: 'Er kommt stattdessen am Mittwochnachmittag zwischen 14 und 16 Uhr.',
                explain: {
                  en: 'Tuesday morning ("eigentlich") was cancelled due to another emergency, and Thursday is a public holiday. The technician comes on Wednesday afternoon ("Mittwochnachmittag").',
                  ne: 'मंगलबार बिहान ("eigentlich") अर्को घरको कामले रद्द भयो र बिहीबार सार्वजनिक बिदा छ। टेक्निसियन बुधबार दिउँसो ("Mittwochnachmittag") आउँछन्।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Anrufbeantworter (Bibliothek)',
                gender: 'female',
                de: 'Sie sind verbunden mit der Stadtbibliothek Süd. Normalerweise sind wir bis 19 Uhr für Sie da. Wegen unseres Filmabends schließt der Lesesaal heute aber schon um 17 Uhr. Morgen früh öffnen wir wieder ganz normal um 9 Uhr 30. Bücher können Sie jederzeit draußen am Automaten zurückgeben.',
                marks: [
                  ['Normalerweise sind wir bis 19 Uhr', 'trap'],
                  ['schließt der Lesesaal heute aber schon um 17 Uhr', 'answer'],
                  ['Morgen früh öffnen wir wieder ganz normal um 9 Uhr 30', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Bis wann ist der Lesesaal der Bibliothek heute geöffnet?',
                options: [
                  { key: 'a', label: 'a', text: 'Bis 19 Uhr.' },
                  { key: 'b', label: 'b', text: 'Bis 9 Uhr 30.' },
                  { key: 'c', label: 'c', text: 'Bis 17 Uhr.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausnahmezeit-Falle (Normalerweise … heute aber)',
                  en: 'Exception-hours trap ("Normalerweise ... heute aber")',
                  ne: 'सामान्य र आजको विशेष समयको जाल',
                },
                evidence: 'Wegen unseres Filmabends schließt der Lesesaal heute aber schon um 17 Uhr.',
                explain: {
                  en: '19:00 is the usual closing time, and 9:30 is tomorrow’s opening time. Because of today’s film night, the reading room closes early at 17:00.',
                  ne: '१९ बजे सामान्य बन्द हुने समय हो र ९:३० भोलि खुल्ने समय हो। आज फिल्म कार्यक्रम भएकाले रिडिङ रुम १७ बजे नै बन्द हुन्छ।',
                },
              },
            ],
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 2 · Zusammenhängendes Gespräch (1×, Aufgaben 6–10)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Zusammenhängendes Gespräch',
        plays: 1,
        preReadSec: 45,
        directionsDe:
          'Sie hören ein Gespräch. Sie hören den Text einmal. Wer macht am Samstag was in der neuen WG? Wählen Sie für die Aufgaben 6 bis 10 die passende Aktivität a bis h.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Was macht Lakshmi am Samstag?',
          options: [
            { key: 'a', label: 'a', text: 'WLAN einrichten' },
            { key: 'b', label: 'b', text: 'Wände streichen' },
            { key: 'c', label: 'c', text: 'Sofa abholen' },
            { key: 'd', label: 'd', text: 'Küche putzen' },
            { key: 'e', label: 'e', text: 'Lampen aufhängen' },
            { key: 'f', label: 'f', text: 'Pizza und Getränke holen' },
            { key: 'g', label: 'g', text: 'Umzugskisten auspacken' },
            { key: 'h', label: 'h', text: 'Regale aufbauen' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Hi Lakshmi! Unser Einzug in die neue WG ist ja schon am Samstag. Hast du den Plan für alle Helfer fertig?',
                marks: [['Einzug in die neue WG', 'clue']],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ja, schau mal! Ich richte am Samstag früh zuerst das WLAN ein, damit das Internet gleich funktioniert. Die Wände im Flur haben wir ja schon gestrichen.',
                marks: [
                  ['am Samstag früh zuerst das WLAN ein', 'clue'],
                  ['Die Wände im Flur haben wir ja schon gestrichen', 'trap'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Perfekt! Und was macht Miriam am Samstag? Wollte sie nicht die Wände im Wohnzimmer streichen?',
                marks: [
                  ['was macht Miriam', 'clue'],
                  ['die Wände im Wohnzimmer streichen?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, das Wohnzimmer ist schon weiß. Miriam bringt Putzmittel mit und putzt die ganze Küche, damit wir abends dort kochen können.',
                marks: [
                  ['putzt die ganze Küche', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Super, die Küche braucht das wirklich! Und Samira? Packt sie mit uns die Umzugskisten aus?',
                marks: [
                  ['Und Samira?', 'clue'],
                  ['die Umzugskisten aus?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Die Kisten lassen wir lieber bis Sonntag stehen. Samira hat ihr Fahrrad mit Anhänger und holt mittags für alle Pizza und Getränke aus der Stadt.',
                marks: [
                  ['Kisten lassen wir lieber bis Sonntag stehen', 'trap'],
                  ['holt mittags für alle Pizza und Getränke', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Oh, das ist eine tolle Idee! Und wer kümmert sich um die Lampen? Macht Kevin das?',
                marks: [
                  ['um die Lampen? Macht Kevin das?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, Kevin hat den großen Bus von seinem Onkel geliehen. Er fährt am Vormittag los und holt unser gebrauchtes Sofa ab.',
                marks: [
                  ['holt unser gebrauchtes Sofa ab', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Ah, klar! Dann bleibt Tim für die Regale, oder? Er baut doch gern Möbel zusammen.',
                marks: [
                  ['Tim für die Regale', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Fast! Tim macht eine Ausbildung als Elektriker, deshalb hängt er lieber alle Lampen im Flur und in der Küche auf. Und Paul bringt seine Bohrmaschine mit und baut die neuen Bücherregale auf.',
                marks: [
                  ['Tim', 'clue'],
                  ['hängt er lieber alle Lampen im Flur und in der Küche auf', 'answer'],
                  ['Paul', 'clue'],
                  ['baut die neuen Bücherregale auf', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Was macht Miriam am Samstag?',
                options: [
                  { key: 'a', label: 'a', text: 'WLAN einrichten' },
                  { key: 'b', label: 'b', text: 'Wände streichen' },
                  { key: 'c', label: 'c', text: 'Sofa abholen' },
                  { key: 'd', label: 'd', text: 'Küche putzen' },
                  { key: 'e', label: 'e', text: 'Lampen aufhängen' },
                  { key: 'f', label: 'f', text: 'Pizza und Getränke holen' },
                  { key: 'g', label: 'g', text: 'Umzugskisten auspacken' },
                  { key: 'h', label: 'h', text: 'Regale aufbauen' },
                ],
                answer: 'd',
                trapTag: {
                  de: 'Erledigte-Aufgabe-Falle',
                  en: 'Already-finished task trap',
                  ne: 'पहिल्यै सकिएको कामको जाल',
                },
                evidence: 'Miriam bringt Putzmittel mit und putzt die ganze Küche',
                explain: {
                  en: 'Jonas asks if Miriam is painting the living room walls (b), but Lakshmi says the walls are already white and Miriam is cleaning the kitchen (d).',
                  ne: 'जोनासले मिरियमले भित्तामा रङ लगाउँछिन् कि (b) भनेर सोध्छन्, तर लक्ष्मी भित्ता पहिल्यै सेतो भइसकेको र मिरियमले भान्सा सफा गर्ने (d) बताउँछिन्।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Was macht Samira am Samstag?',
                options: [
                  { key: 'a', label: 'a', text: 'WLAN einrichten' },
                  { key: 'b', label: 'b', text: 'Wände streichen' },
                  { key: 'c', label: 'c', text: 'Sofa abholen' },
                  { key: 'd', label: 'd', text: 'Küche putzen' },
                  { key: 'e', label: 'e', text: 'Lampen aufhängen' },
                  { key: 'f', label: 'f', text: 'Pizza und Getränke holen' },
                  { key: 'g', label: 'g', text: 'Umzugskisten auspacken' },
                  { key: 'h', label: 'h', text: 'Regale aufbauen' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Verschobene-Aufgabe-Falle',
                  en: 'Postponed-task trap',
                  ne: 'पछि सारिएको कामको जाल',
                },
                evidence: 'Samira hat ihr Fahrrad mit Anhänger und holt mittags für alle Pizza und Getränke aus der Stadt.',
                explain: {
                  en: 'Unpacking boxes (g) is postponed until Sunday. Samira uses her bike trailer to fetch pizza and drinks for everyone (f).',
                  ne: 'बाकस खोल्ने काम (g) आइतबारसम्म सारिएको छ। समिराले साइकलको ट्रेलरमा सबैको लागि पिज्जा र ड्रिङ्क्स ल्याउँछिन् (f)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Was macht Kevin am Samstag?',
                options: [
                  { key: 'a', label: 'a', text: 'WLAN einrichten' },
                  { key: 'b', label: 'b', text: 'Wände streichen' },
                  { key: 'c', label: 'c', text: 'Sofa abholen' },
                  { key: 'd', label: 'd', text: 'Küche putzen' },
                  { key: 'e', label: 'e', text: 'Lampen aufhängen' },
                  { key: 'f', label: 'f', text: 'Pizza und Getränke holen' },
                  { key: 'g', label: 'g', text: 'Umzugskisten auspacken' },
                  { key: 'h', label: 'h', text: 'Regale aufbauen' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Personen-Tausch-Falle',
                  en: 'Swapped-person trap',
                  ne: 'मान्छेको काम साटिने जाल',
                },
                evidence: 'Er fährt am Vormittag los und holt unser gebrauchtes Sofa ab.',
                explain: {
                  en: 'Jonas guesses Kevin will handle the lamps (e), but Lakshmi rejects that ("Nein") — Kevin borrowed his uncle’s van to pick up the second-hand sofa (c).',
                  ne: 'जोनासले केभिनले बत्ती झुन्ड्याउँछन् (e) भनी अनुमान गर्छन्, तर लक्ष्मी "Nein" भन्छिन् — केभिनले काकाको भ्यान लिएर पुरानो सोफा ल्याउँछन् (c)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Was macht Tim am Samstag?',
                options: [
                  { key: 'a', label: 'a', text: 'WLAN einrichten' },
                  { key: 'b', label: 'b', text: 'Wände streichen' },
                  { key: 'c', label: 'c', text: 'Sofa abholen' },
                  { key: 'd', label: 'd', text: 'Küche putzen' },
                  { key: 'e', label: 'e', text: 'Lampen aufhängen' },
                  { key: 'f', label: 'f', text: 'Pizza und Getränke holen' },
                  { key: 'g', label: 'g', text: 'Umzugskisten auspacken' },
                  { key: 'h', label: 'h', text: 'Regale aufbauen' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Falscher-Tipp-Falle („Fast!“)',
                  en: 'Almost-right guess trap ("Fast!")',
                  ne: 'गलत अनुमानको जाल ("Fast!")',
                },
                evidence: 'Tim macht eine Ausbildung als Elektriker, deshalb hängt er lieber alle Lampen im Flur und in der Küche auf.',
                explain: {
                  en: 'Jonas thinks Tim is building shelves (h), but Lakshmi corrects him ("Fast!"): because Tim is training as an electrician, he hangs the lamps (e).',
                  ne: 'जोनासले टिमले सेल्फ बनाउँछन् (h) भन्ठान्छन्, तर लक्ष्मी सच्याउँछिन्: टिम इलेक्ट्रीसियनको तालिममा भएकाले उनले सबै बत्ती झुन्ड्याउँछन् (e)।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Was macht Paul am Samstag?',
                options: [
                  { key: 'a', label: 'a', text: 'WLAN einrichten' },
                  { key: 'b', label: 'b', text: 'Wände streichen' },
                  { key: 'c', label: 'c', text: 'Sofa abholen' },
                  { key: 'd', label: 'd', text: 'Küche putzen' },
                  { key: 'e', label: 'e', text: 'Lampen aufhängen' },
                  { key: 'f', label: 'f', text: 'Pizza und Getränke holen' },
                  { key: 'g', label: 'g', text: 'Umzugskisten auspacken' },
                  { key: 'h', label: 'h', text: 'Regale aufbauen' },
                ],
                answer: 'h',
                trapTag: {
                  de: 'Schluss-Zusatz-Falle',
                  en: 'Final-sentence pair trap',
                  ne: 'अन्तिम वाक्यमा जोडिने कामको जाल',
                },
                evidence: 'Und Paul bringt seine Bohrmaschine mit und baut die neuen Bücherregale auf.',
                explain: {
                  en: 'In the final sentence, Lakshmi adds that Paul brings his drill and builds the new bookshelves (h).',
                  ne: 'अन्तिम वाक्यमा लक्ष्मीले पलले ड्रिल मेसिन ल्याएर नयाँ बुकसेल्फ बनाउने (h) कुरा बताउँछिन्।',
                },
              },
            ],
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 3 · Fünf Einzelgespräche (1×, Aufgaben 11–15)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'Fünf Einzelgespräche',
        plays: 1,
        preReadSec: 15,
        directionsDe:
          'Sie hören fünf kurze Gespräche. Sie hören jeden Text einmal. Wählen Sie für die Aufgaben 11 bis 15 die richtige Lösung: a, b oder c.',
        clips: [
          {
            label: 'Gespräch 1',
            turns: [
              {
                speaker: 'Verkäufer',
                gender: 'male',
                de: 'Guten Tag! Kann ich Ihnen helfen?',
                marks: [],
              },
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Ja, gern. Ich suche ein Gerät für meinen Deutschkurs. Vielleicht diesen großen Bildschirm hier?',
                marks: [['großen Bildschirm', 'trap']],
              },
              {
                speaker: 'Verkäufer',
                gender: 'male',
                de: 'Der Bildschirm ist toll, braucht aber viel Platz auf dem Schreibtisch. Schauen Sie mal: Dieser Laptop hier ist sehr schnell.',
                marks: [
                  ['braucht aber viel Platz', 'clue'],
                  ['Dieser Laptop', 'trap'],
                ],
              },
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Oh, 700 Euro sind mir leider zu teuer, und mein Tisch in der WG ist wirklich klein. Haben Sie auch ein einfaches Tablet?',
                marks: [
                  ['700 Euro sind mir leider zu teuer', 'clue'],
                  ['ein einfaches Tablet', 'clue'],
                ],
              },
              {
                speaker: 'Verkäufer',
                gender: 'male',
                de: 'Ja, dieses Tablet kostet 240 Euro und passt in jede Tasche.',
                marks: [['dieses Tablet kostet 240 Euro', 'clue']],
              },
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Das ist genau richtig! Dann nehme ich das Tablet.',
                marks: [['nehme ich das Tablet', 'answer']],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was kauft die Kundin im Elektronikgeschäft?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Tablet.' },
                  { key: 'b', label: 'b', text: 'Einen Laptop.' },
                  { key: 'c', label: 'c', text: 'Einen großen Bildschirm.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Entscheidung-Falle',
                  en: 'Final-decision trap (all 3 named)',
                  ne: 'अन्तिम निर्णयको जाल (तीनवटै बोलिने)',
                },
                evidence: 'Das ist genau richtig! Dann nehme ich das Tablet.',
                explain: {
                  en: 'The large monitor takes too much desk space and the laptop costs too much (700 €). In the last turn, she chooses the tablet ("nehme ich das Tablet").',
                  ne: 'ठूलो मोनिटरलाई धेरै ठाउँ चाहिन्छ र ल्यापटप महँगो छ (७०० युरो)। अन्त्यमा उनले ट्याब्लेट किन्ने पक्का गर्छिन् ("nehme ich das Tablet")।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Lakshmi, wohin stellen wir eigentlich unseren Fernseher? Vielleicht in die Küche? Dann können wir beim Kochen Nachrichten schauen.',
                marks: [['in die Küche', 'trap']],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Hm, in der Küche ist es oft zu laut und es gibt dort kaum Platz auf dem Tisch. Was denkst du über den Flur?',
                marks: [
                  ['in der Küche ist es oft zu laut', 'clue'],
                  ['über den Flur?', 'trap'],
                ],
              },
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Im Flur haben wir gar keine Steckdose und kein Sofa. Im Wohnzimmer neben dem Fenster haben wir doch eine freie Wand!',
                marks: [
                  ['Im Flur haben wir gar keine Steckdose', 'clue'],
                  ['Im Wohnzimmer neben dem Fenster', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Stimmt, das ist viel gemütlicher. Stellen wir ihn ins Wohnzimmer!',
                marks: [['Stellen wir ihn ins Wohnzimmer!', 'answer']],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wo stellen sie den Fernseher hin?',
                options: [
                  { key: 'a', label: 'a', text: 'In die Küche.' },
                  { key: 'b', label: 'b', text: 'In den Flur.' },
                  { key: 'c', label: 'c', text: 'Ins Wohnzimmer.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Drei-Orte-Ausschluss-Falle',
                  en: 'Elimination across 3 rooms trap',
                  ne: 'तीन कोठाबीच काट्दै जाने जाल',
                },
                evidence: 'Stellen wir ihn ins Wohnzimmer!',
                explain: {
                  en: 'The kitchen is too noisy with little room, and the hallway has no socket or sofa. Both agree on the living room ("ins Wohnzimmer").',
                  ne: 'भान्सामा हल्ला र ठाउँ कम छ, अनि करिडोरमा प्लग र सोफा छैन। दुवै जना लिभिङ रुम ("ins Wohnzimmer") मा राख्न सहमत हुन्छन्।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Tarek',
                gender: 'male',
                de: 'Und Nora, hast du hier in der Bibliothek etwas Schönes fürs Wochenende gefunden?',
                marks: [],
              },
              {
                speaker: 'Nora',
                gender: 'female',
                de: 'Ich wollte erst diesen deutschen Krimi ausleihen, aber den habe ich letztes Jahr schon gelesen.',
                marks: [
                  ['diesen deutschen Krimi', 'trap'],
                  ['letztes Jahr schon gelesen', 'clue'],
                ],
              },
              {
                speaker: 'Tarek',
                gender: 'male',
                de: 'Schau mal dort im Regal – eine Koch-DVD mit schnellen Rezepten!',
                marks: [['eine Koch-DVD', 'trap']],
              },
              {
                speaker: 'Nora',
                gender: 'female',
                de: 'Gute Idee, aber mein Laptop hat gar kein DVD-Laufwerk mehr. Ich nehme lieber dieses Hörbuch mit, dann kann ich es am Montag im Bus hören.',
                marks: [
                  ['Gute Idee, aber mein Laptop hat gar kein DVD-Laufwerk mehr', 'clue'],
                  ['nehme lieber dieses Hörbuch mit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was leiht Nora heute in der Bibliothek aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen Krimi.' },
                  { key: 'b', label: 'b', text: 'Ein Hörbuch.' },
                  { key: 'c', label: 'c', text: 'Eine Koch-DVD.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Scheinzustimmungs-Falle („Gute Idee, aber …“)',
                  en: 'Fake-agreement trap ("Gute Idee, aber ...")',
                  ne: 'झुटो सहमतिको जाल ("Gute Idee, aber …")',
                },
                evidence: 'Ich nehme lieber dieses Hörbuch mit, dann kann ich es am Montag im Bus hören.',
                explain: {
                  en: 'She already read the crime novel and has no DVD drive ("Gute Idee, aber ..."). She borrows the audiobook ("Hörbuch") to listen to on the bus.',
                  ne: 'क्राइम उपन्यास उनले पहिल्यै पढिसकिन् र उनको ल्यापटपमा DVD चल्दैन ("Gute Idee, aber ...")। त्यसैले उनले अडियोबुक ("Hörbuch") लिन्छिन्।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Marco',
                gender: 'male',
                de: 'Lena, ich habe Hunger! Sollen wir heute Abend Fisch mit Reis kochen?',
                marks: [['Fisch mit Reis', 'trap']],
              },
              {
                speaker: 'Lena',
                gender: 'female',
                de: 'Ach Marco, du weißt doch, ich esse keinen Fisch. Sollen wir nicht einfach eine Pizza bestellen?',
                marks: [
                  ['ich esse keinen Fisch', 'clue'],
                  ['eine Pizza bestellen?', 'trap'],
                ],
              },
              {
                speaker: 'Marco',
                gender: 'male',
                de: 'Pizza vom Lieferdienst ist diesen Monat zu teuer für unsere WG-Kasse. Wir haben doch Karotten, Kartoffeln und frisches Brot da.',
                marks: [
                  ['zu teuer für unsere WG-Kasse', 'clue'],
                  ['Karotten, Kartoffeln und frisches Brot', 'clue'],
                ],
              },
              {
                speaker: 'Lena',
                gender: 'female',
                de: 'Stimmt! Aus dem Radio kenne ich ein schnelles Rezept für Gemüsesuppe. Die machen wir zusammen mit dem Brot!',
                marks: [['Gemüsesuppe. Die machen wir zusammen mit dem Brot!', 'answer']],
              },
              {
                speaker: 'Marco',
                gender: 'male',
                de: 'Perfekt, ich schneide schon mal das Gemüse!',
                marks: [],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Was essen Lena und Marco heute Abend?',
                options: [
                  { key: 'a', label: 'a', text: 'Gemüsesuppe mit Brot.' },
                  { key: 'b', label: 'b', text: 'Fisch mit Reis.' },
                  { key: 'c', label: 'c', text: 'Pizza vom Lieferdienst.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Vorschlag-Ablehnung-Falle',
                  en: 'Rejected-suggestions trap',
                  ne: 'पहिलाका प्रस्ताव काटिने जाल',
                },
                evidence: 'Aus dem Radio kenne ich ein schnelles Rezept für Gemüsesuppe. Die machen wir zusammen mit dem Brot!',
                explain: {
                  en: 'Lena does not eat fish (b), and delivery pizza is too expensive for their flat budget (c). They decide to cook vegetable soup with bread (a).',
                  ne: 'लेना माछा खान्नन् (b), र अर्डर गर्ने पिज्जा WG बजेटको लागि महँगो पर्छ (c)। दुवै जना तरकारीको सुप र रोटी (a) बनाउन सहमत हुन्छन्।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Frau Klein',
                gender: 'female',
                de: 'Herr Bauer, Sie haben doch das neue Programm der Volkshochschule gelesen. Melden Sie sich für den Fotokurs am Samstag an?',
                marks: [['Fotokurs am Samstag', 'trap']],
              },
              {
                speaker: 'Herr Bauer',
                gender: 'male',
                de: 'Das wollte ich eigentlich, aber es waren leider schon alle Plätze weg. Dann habe ich den Schreibkurs am Montag gesehen.',
                marks: [
                  ['schon alle Plätze weg', 'clue'],
                  ['Schreibkurs am Montag', 'trap'],
                ],
              },
              {
                speaker: 'Frau Klein',
                gender: 'female',
                de: 'Und? Gehen Sie am Montag dorthin?',
                marks: [],
              },
              {
                speaker: 'Herr Bauer',
                gender: 'male',
                de: 'Nein, montags arbeite ich bis 19 Uhr, das schaffe ich nicht. Ich habe mich jetzt für den Smartphone-Kurs am Donnerstagabend angemeldet – da lerne ich endlich, wie ich meine Fotos gut sortiere.',
                marks: [
                  ['das schaffe ich nicht', 'clue'],
                  ['für den Smartphone-Kurs am Donnerstagabend angemeldet', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welchen Kurs besucht Herr Bauer?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen Fotokurs am Samstag.' },
                  { key: 'b', label: 'b', text: 'Einen Schreibkurs am Montag.' },
                  { key: 'c', label: 'c', text: 'Einen Smartphone-Kurs am Donnerstag.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgebucht- & Zeitkonflikt-Falle',
                  en: 'Sold-out & work-clash trap',
                  ne: 'सिट भरिएको र समय नमिलेको जाल',
                },
                evidence: 'Ich habe mich jetzt für den Smartphone-Kurs am Donnerstagabend angemeldet',
                explain: {
                  en: 'The Saturday photo course is full ("alle Plätze weg") and he works late on Monday. He signed up for the Thursday evening smartphone course (c).',
                  ne: 'शनिबारको फोटो कोर्समा सबै सिट भरिसके ("alle Plätze weg") र सोमबार उनी अबेरसम्म काम गर्छन्। उनले बिहीबार बेलुकाको स्मार्टफोन कोर्स (c) मा नाम लेखाए।',
                },
              },
            ],
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 4 · Radiointerview (2×, Aufgaben 16–20)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Radiointerview',
        plays: 2,
        preReadSec: 45,
        directionsDe:
          'Sie hören ein Radiointerview. Sie hören den Text zweimal. Entscheiden Sie bei den Aufgaben 16 bis 20: Richtig oder Falsch?',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Maren Vogel macht eine Radiosendung über das Kochen.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Radiointerview',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Willkommen bei Radio Geschmack! Heute ist Maren Vogel bei uns. Frau Vogel, Sie moderieren jeden Sonntag unsere Kochsendung „Kochen mit wenig Geld“. Haben Sie früher eigentlich in einem großen Hotel gekocht?',
                marks: [
                  ['in einem großen Hotel gekocht?', 'trap'],
                ],
              },
              {
                speaker: 'Maren Vogel',
                gender: 'female',
                de: 'Hallo zusammen! Nein, das war mein Bruder, der arbeitet als Koch in einem Hotel in München. Ich habe früher viele Jahre in einer kleinen Schulkantine gekocht – dort habe ich gelernt, schnell und einfach zu arbeiten.',
                marks: [
                  ['Nein, das war mein Bruder', 'clue'],
                  ['in einer kleinen Schulkantine gekocht', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Das passt ja super zu Ihrer Sendung! Viele junge Leute in WGs hören Ihnen gern zu. Warum ist das Thema Geld beim Kochen für Sie so wichtig?',
                marks: [['junge Leute in WGs', 'clue']],
              },
              {
                speaker: 'Maren Vogel',
                gender: 'female',
                de: 'Weil Studierende und Auszubildende am Ende des Monats oft wenig Geld haben. Deshalb plane ich jedes Gericht so, dass eine Portion weniger als vier Euro kostet. Gutes, warmes Essen muss für junge Menschen bezahlbar bleiben.',
                marks: [
                  ['eine Portion weniger als vier Euro kostet', 'answer'],
                  ['für junge Menschen bezahlbar bleiben', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Unsere Hörerinnen und Hörer sind ja sehr aktiv. Können sie Ihnen noch ihre eigenen Lieblingsrezepte per Post ins Studio schicken?',
                marks: [['per Post ins Studio schicken?', 'trap']],
              },
              {
                speaker: 'Maren Vogel',
                gender: 'female',
                de: 'Früher haben wir tatsächlich jede Woche viele Briefe und Postkarten bekommen. Heute nehmen wir aber keine Briefe mehr an – alle Rezepte kommen einfach über unsere Radio-App oder per E-Mail zu uns. Das geht viel schneller.',
                marks: [
                  ['Früher haben wir tatsächlich jede Woche viele Briefe', 'trap'],
                  ['nehmen wir aber keine Briefe mehr an', 'answer'],
                  ['über unsere Radio-App oder per E-Mail', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Und wie läuft die Sendung im Studio ab? Stehen Sie dort immer ganz allein am Herd?',
                marks: [['immer ganz allein am Herd?', 'trap']],
              },
              {
                speaker: 'Maren Vogel',
                gender: 'female',
                de: 'Nein, das wäre mir viel zu langweilig! Nur einmal im Monat mache ich eine kurze Spezialfolge allein. Sonst lade ich jede Woche eine Hörerin oder einen Studenten zu mir in die Studioküche ein, und wir kochen zusammen.',
                marks: [
                  ['Nein, das wäre mir viel zu langweilig!', 'answer'],
                  ['Nur einmal im Monat', 'trap'],
                  ['lade ich jede Woche eine Hörerin oder einen Studenten zu mir in die Studioküche ein', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Viele Hörer fragen noch: Wo bekommen sie die genauen Zutaten, wenn sie beim Zuhören nicht mitschreiben können? Muss man dafür ein Kochbuch kaufen?',
                marks: [['ein Kochbuch kaufen?', 'trap']],
              },
              {
                speaker: 'Maren Vogel',
                gender: 'female',
                de: 'Auf keinen Fall! Direkt nach der Sendung stellen wir alle Rezepte und kompletten Einkaufslisten kostenlos auf unsere Webseite. Man braucht kein Konto und bezahlt keinen Cent.',
                marks: [
                  ['stellen wir alle Rezepte und kompletten Einkaufslisten kostenlos auf unsere Webseite', 'answer'],
                  ['bezahlt keinen Cent', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Maren Vogel hat früher in einem großen Hotel gekocht.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Personen-Verwechslungs-Falle (Bruder vs. Maren)',
                  en: 'Person-swap trap (brother vs. Maren)',
                  ne: 'मान्छे सटासट जाल (दाइ कि मारेन)',
                },
                evidence: 'Nein, das war mein Bruder, der arbeitet als Koch in einem Hotel in München. Ich habe früher viele Jahre in einer kleinen Schulkantine gekocht',
                explain: {
                  en: 'Her brother is the one who works in a hotel. Maren herself cooked in a small school cafeteria ("Schulkantine").',
                  ne: 'होटलमा काम गर्ने त उनका दाइ हुन्। मारेन आफैँले चाहिँ पहिला एउटा सानो स्कुल क्यान्टिन ("Schulkantine") मा खाना पकाउँथिन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Die Gerichte in der Sendung sollen für junge Leute nicht zu teuer sein.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Synonym-Bestätigung (bezahlbar = nicht zu teuer)',
                  en: 'Paraphrase match ("bezahlbar" = affordable)',
                  ne: 'समानार्थी मिलान (सस्तो र किन्न सकिने)',
                },
                evidence: 'Deshalb plane ich jedes Gericht so, dass eine Portion weniger als vier Euro kostet. Gutes, warmes Essen muss für junge Menschen bezahlbar bleiben.',
                explain: {
                  en: 'She keeps every serving under 4 € so good warm food stays affordable ("bezahlbar" = not too expensive) for young people.',
                  ne: 'उनले एक भाग खाना ४ युरोभन्दा कममा बन्ने गरी योजना बनाउँछिन् ताकि युवाहरूले सजिलै किन्न सकून् ("bezahlbar")। त्यसैले Richtig हो।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Die Hörer können ihre Rezepte heute noch per Brief schicken.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Früher-vs.-Heute-Falle',
                  en: 'Past vs. present trap ("Früher ... Heute aber")',
                  ne: 'पहिला र अहिलेको फरक जाल',
                },
                evidence: 'Heute nehmen wir aber keine Briefe mehr an – alle Rezepte kommen einfach über unsere Radio-App oder per E-Mail zu uns.',
                explain: {
                  en: 'They used to accept letters ("Früher"), but today they no longer accept mail ("keine Briefe mehr") — only the app or email.',
                  ne: 'पहिला चिठी लिने गर्थे ("Früher"), तर आजकल चिठी लिइँदैन ("keine Briefe mehr") — रेडियो एप वा इमेलबाट मात्र पठाउन मिल्छ।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Frau Vogel kocht in jeder Sendung allein im Studio.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Extremwort-Falle („in jeder“ vs. „einmal im Monat“)',
                  en: 'Extreme-word trap ("every" vs. "once a month")',
                  ne: 'कडा शब्द जाल ("हरेक" बनाम "महिनामा एक पटक")',
                },
                evidence: 'Nur einmal im Monat mache ich eine kurze Spezialfolge allein. Sonst lade ich jede Woche eine Hörerin oder einen Studenten zu mir in die Studioküche ein',
                explain: {
                  en: 'She only cooks alone once a month; on most shows she invites a listener or student to cook with her in the studio.',
                  ne: 'उनी महिनामा एक पटक मात्र एक्लै पकाउँछिन्; अरू बेला हरेक हप्ता एक श्रोता वा विद्यार्थीलाई स्टुडियोमै बोलाएर सँगै पकाउँछिन्।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Nach der Sendung findet man die Einkaufslisten gratis im Internet.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Synonym-Falle (kostenlos = gratis)',
                  en: 'Synonym check ("kostenlos" = free)',
                  ne: 'समानार्थी जाँच ("kostenlos" = निःशुल्क)',
                },
                evidence: 'Direkt nach der Sendung stellen wir alle Rezepte und kompletten Einkaufslisten kostenlos auf unsere Webseite.',
                explain: {
                  en: 'Right after the show, all recipes and shopping lists are posted free of charge ("kostenlos" = "gratis") on their website.',
                  ne: 'कार्यक्रम सकिनेबित्तिकै सबै रेसिपी र सामानको सूची वेबसाइटमा निःशुल्क ("kostenlos" = "gratis") राखिन्छ। त्यसैले Richtig सही छ।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LESEN — 4 Teile · 20 Aufgaben (30 min)
  // ═══════════════════════════════════════════════════════════════════════════
  lesen: {
    minutes: 30,
    parts: [
      // ───────────────────────────────────────────────────────────────────────
      // LESEN TEIL 1 · Medientext / Blog (Aufgaben 1–5)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Medientext / Blog',
        suggestedMin: 8,
        directionsDe:
          'Lesen Sie den Blog-Text und die Aufgaben 1 bis 5. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Worüber schreibt Lakshmi in diesem Blog?',
          options: [
            { key: 'a', label: 'a', text: 'Über ihren neuen Job.' },
            { key: 'b', label: 'b', text: 'Über ihr Leben in einer WG.' },
            { key: 'c', label: 'c', text: 'Über einen Urlaub am Meer.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'WG-Alltag in Leipzig: Vier Zimmer, eine Küche und ein Putzplan',
            subhead: 'Stadtblog „Jung & Unterwegs“ · Beitrag von Lakshmi Shrestha · 14. Oktober',
            paragraphs: [
              {
                de: 'Seit sechs Monaten wohne ich in einer Vierer-WG in Leipzig. Vorher hatte ich ein kleines Zimmer in einem Studentenwohnheim. Die Miete dort war zwar günstig, aber das Haus war mir einfach zu still – kaum jemand hat im Flur miteinander geredet. Jetzt teile ich mir eine helle Altbauwohnung direkt an der Straßenbahn mit Jonas, Amira und Lukas.',
                marks: [
                  ['Miete dort war zwar günstig', 'trap'],
                  ['das Haus war mir einfach zu still', 'answer'],
                  ['direkt an der Straßenbahn', 'clue'],
                ],
              },
              {
                de: 'Am Anfang gab es bei uns allerdings oft Streit wegen der Hausarbeit. Im ersten Monat wollte niemand das Bad putzen, und das schmutzige Geschirr stand manchmal drei Tage in der Küche. Deshalb haben wir am Kühlschrank einen festen Putzplan aufgehängt: Jede Woche tauschen wir die Aufgaben – Bad, Küche, Flur und Müll. Seitdem funktioniert alles ohne Ärger.',
                marks: [
                  ['am Kühlschrank einen festen Putzplan aufgehängt: Jede Woche tauschen wir die Aufgaben', 'answer'],
                  ['funktioniert alles ohne Ärger', 'clue'],
                ],
              },
              {
                de: 'Auch beim Geld sparen wir zusammen viel. Statt vier einzelne Internetverträge und vier kleine Packungen Kaffee zu kaufen, zahlt jeder von uns 25 Euro im Monat in unsere WG-Kasse. Davon bezahlen wir das WLAN, Toilettenpapier, Gewürze und Öl für die gemeinsame Küche. Nur eigene Süßigkeiten oder Shampoo kauft jede Person selbst.',
                marks: [
                  ['zahlt jeder von uns 25 Euro im Monat in unsere WG-Kasse', 'clue'],
                  ['Davon bezahlen wir das WLAN, Toilettenpapier, Gewürze und Öl für die gemeinsame Küche', 'answer'],
                  ['Nur eigene Süßigkeiten oder Shampoo kauft jede Person selbst', 'trap'],
                ],
              },
              {
                de: 'Mein Lieblingstag ist der Mittwochabend, denn dann ist unser WG-Kochabend. Wir hören dabei oft eine Kochsendung im Radio und probieren Rezepte aus verschiedenen Ländern aus. Letzte Woche habe ich nepalesische Momos gemacht, und alle haben beim Falten geholfen. Wer gerade für eine wichtige Prüfung lernen muss, braucht natürlich nicht zu kochen, sondern darf sich einfach an den Tisch setzen und mitessen.',
                marks: [
                  ['braucht natürlich nicht zu kochen', 'clue'],
                  ['darf sich einfach an den Tisch setzen und mitessen', 'answer'],
                ],
              },
              {
                de: 'Natürlich ist es in einer WG nicht immer ruhig – vor allem am Nachmittag, wenn Lukas in seinem Zimmer Gitarre übt. Trotzdem möchte ich so schnell nicht mehr allein wohnen. Durch die vielen Gespräche am Küchentisch ist mein Deutsch viel besser geworden, und aus Mitbewohnern sind echte Freunde geworden.',
                marks: [
                  ['nicht immer ruhig', 'trap'],
                  ['Trotzdem möchte ich so schnell nicht mehr allein wohnen', 'answer'],
                  ['aus Mitbewohnern sind echte Freunde geworden', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Warum ist Lakshmi aus dem Wohnheim in eine WG gezogen?',
            options: [
              { key: 'a', label: 'a', text: 'Das Zimmer im Wohnheim war zu teuer.' },
              { key: 'b', label: 'b', text: 'Im Wohnheim war es ihr zu ruhig.' },
              { key: 'c', label: 'c', text: 'Das Wohnheim war zu weit von der Straßenbahn weg.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kontrast- & Synonym-Falle (still = ruhig)',
              en: 'Contrast & synonym trap ("still" = quiet)',
              ne: 'विपरीत र समानार्थी जाल (still = शान्त)',
            },
            evidence: 'Die Miete dort war zwar günstig, aber das Haus war mir einfach zu still',
            explain: {
              en: 'Rent at the dorm was cheap ("zwar günstig", ruling out a). She moved out because the dorm felt too quiet ("zu still" = "zu ruhig", b).',
              ne: 'होस्टेलको भाडा सस्तो थियो ("zwar günstig", त्यसैले a गलत)। त्यहाँ धेरै शान्त ("zu still" = "zu ruhig") भएकाले उनी WG मा सरिन् (b सही)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Wie hat die WG das Problem mit dem Putzen gelöst?',
            options: [
              { key: 'a', label: 'a', text: 'Sie haben einen Plan gemacht, der jede Woche wechselt.' },
              { key: 'b', label: 'b', text: 'Jede Person putzt jetzt nur noch das eigene Zimmer.' },
              { key: 'c', label: 'c', text: 'Sie bezahlen einmal im Monat eine Putzhilfe.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Paraphrase-Erkennung (tauschen = wechseln)',
              en: 'Verb-paraphrase match ("tauschen" = rotate)',
              ne: 'समानार्थी क्रिया मिलान (tauschen = पालैपालो फेर्नु)',
            },
            evidence: 'Deshalb haben wir am Kühlschrank einen festen Putzplan aufgehängt: Jede Woche tauschen wir die Aufgaben',
            explain: {
              en: 'They put a fixed cleaning schedule on the fridge and swap chores every week ("Jede Woche tauschen wir die Aufgaben" = "wechselt", a).',
              ne: 'उनीहरूले फ्रिजमा सफाइ तालिका टाँसेर हरेक हप्ता काम साटासाट गर्छन् ("tauschen" = "wechselt"), त्यसैले (a) सही हो।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Wofür benutzen die Mitbewohner das Geld aus der WG-Kasse?',
            options: [
              { key: 'a', label: 'a', text: 'Für Shampoo und eigene Süßigkeiten.' },
              { key: 'b', label: 'b', text: 'Für vier einzelne Internetverträge.' },
              { key: 'c', label: 'c', text: 'Für das WLAN und gemeinsame Dinge im Haushalt.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ausnahme-Falle („Statt … / Nur … selbst“)',
              en: 'Exclusion trap ("Statt ... / Nur ... selbst")',
              ne: 'छुट्याइएका कुराको जाल ("Statt … / Nur … selbst")',
            },
            evidence: 'Davon bezahlen wir das WLAN, Toilettenpapier, Gewürze und Öl für die gemeinsame Küche.',
            explain: {
              en: 'Everyone buys shampoo and snacks themselves ("kauft jede Person selbst", ruling out a) and they avoid four separate internet plans (ruling out b). The shared box pays for Wi-Fi and shared kitchen/household items (c).',
              ne: 'स्याम्पु र आफ्ना खानेकुरा सबैले आफैँ किन्छन् (a गलत) र चारवटा अलग इन्टरनेट लिँदैनन् (b गलत)। WG-Kasse बाट वाइफाइ र सबैले चलाउने घरायसी सामान किनिन्छ (c सही)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Was passiert am Mittwochabend, wenn jemand für eine Prüfung lernen muss?',
            options: [
              { key: 'a', label: 'a', text: 'Der Kochabend fällt für die ganze WG aus.' },
              { key: 'b', label: 'b', text: 'Die Person muss nicht kochen, darf aber trotzdem mitessen.' },
              { key: 'c', label: 'c', text: 'Die Person kocht erst am nächsten Tag für alle.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Verneinungs- & Erlaubnis-Falle (braucht nicht … darf)',
              en: 'No-obligation + permission trap',
              ne: 'नपकाए पनि खान मिल्ने नियमको जाल',
            },
            evidence: 'Wer gerade für eine wichtige Prüfung lernen muss, braucht natürlich nicht zu kochen, sondern darf sich einfach an den Tisch setzen und mitessen.',
            explain: {
              en: 'Anyone studying for an exam does not have to cook ("braucht nicht zu kochen"), and can still sit down and eat with the rest of the flat ("darf ... mitessen", b).',
              ne: 'परीक्षाको तयारी गर्नेले पकाउनुपर्दैन ("braucht nicht zu kochen"), तर टेबलमा बसेर सँगै खान ("mitessen") पाउँछन्, त्यसैले (b) सही छ।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Wie findet Lakshmi das Leben in ihrer WG heute?',
            options: [
              { key: 'a', label: 'a', text: 'Es ist ihr wegen der Gitarre zu laut, deshalb sucht sie ein eigenes Zimmer.' },
              { key: 'b', label: 'b', text: 'Sie möchte bald wieder zurück ins Wohnheim ziehen.' },
              { key: 'c', label: 'c', text: 'Auch wenn es manchmal laut ist, fühlt sie sich dort sehr wohl.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Trotzdem-Wende-Falle',
              en: 'Concession pivot trap ("Trotzdem")',
              ne: '"तापनि" (Trotzdem) मोडको जाल',
            },
            evidence: 'Trotzdem möchte ich so schnell nicht mehr allein wohnen. Durch die vielen Gespräche am Küchentisch ist mein Deutsch viel besser geworden, und aus Mitbewohnern sind echte Freunde geworden.',
            explain: {
              en: 'She mentions Lukas’s guitar practice, then pivots with "Trotzdem" — she does not want to live alone again because her German grew stronger and her flatmates became real friends (c).',
              ne: 'लुकासले गिटार बजाउँदा कहिलेकाहीँ हल्ला भए पनि ("Trotzdem") उनी एक्लै बस्न चाहन्नन् र साथीहरूसँग खुसी छिन्, त्यसैले (c) सही उत्तर हो।',
            },
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // LESEN TEIL 2 · Informationstafel (Aufgaben 6–10)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Informationstafel',
        suggestedMin: 7,
        directionsDe:
          'Lesen Sie die Informationstafel der Stadtbibliothek und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wo bekommt man einen neuen Bibliotheksausweis?',
          options: [
            { key: 'a', label: 'a', text: 'Im Erdgeschoss.' },
            { key: 'b', label: 'b', text: 'Im 2. Stock.' },
            { key: 'c', label: 'c', text: 'Im 4. Stock.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Stadtbibliothek & Medienzentrum am Markt – Wegweiser & Wochenplan',
            subhead:
              'Öffnungszeiten: Di–Fr 10:00–19:00 Uhr · Sa 10:00–16:00 Uhr · Mo & So geschlossen (Rückgabe-Automat draußen am Haupteingang 24 Stunden offen)',
            paragraphs: [
              {
                de: 'Erdgeschoss (EG) – Service & Ausleihe: Information, Anmeldung und Bibliotheksausweis (für Schüler, Studierende und Auszubildende kostenlos; Erwachsene 18 Euro pro Jahr), Ausleihe und Rückgabe, Schließfächer für Taschen (1-Euro-Münze als Pfand – Sie bekommen die Münze zurück). Große Rucksäcke dürfen nicht mit nach oben.',
                marks: [
                  ['für Schüler, Studierende und Auszubildende kostenlos', 'answer'],
                  ['Erwachsene 18 Euro pro Jahr', 'trap'],
                  ['1-Euro-Münze als Pfand', 'trap'],
                ],
              },
              {
                de: '1. Stock – Lesen & Sprachen: Romane, Comics, Tageszeitungen und Zeitschriften, Lernmaterial für Deutsch (A1 bis C1) mit Übungsbüchern und Audio-CDs. Jeden Dienstag von 16:00 bis 17:30 Uhr: Offenes Sprachcafé Deutsch (kostenlos, ohne Anmeldung).',
                marks: [
                  ['Lernmaterial für Deutsch (A1 bis C1)', 'clue'],
                  ['Jeden Dienstag von 16:00 bis 17:30 Uhr: Offenes Sprachcafé Deutsch', 'clue'],
                ],
              },
              {
                de: '2. Stock – Medien, Musik & Spiele: Filme auf DVD, Hörbücher, Gesellschaftsspiele und E-Book-Reader zum Ausleihen. Ausleihzeit: Bücher 4 Wochen, Filme und Spiele nur 2 Wochen. Gemütliche Hörplätze mit Kopfhörern direkt am Fenster.',
                marks: [
                  ['Bücher 4 Wochen', 'trap'],
                  ['Filme und Spiele nur 2 Wochen', 'answer'],
                ],
              },
              {
                de: '3. Stock – Ruhige Lernzone & Technik: 40 Arbeitsplätze mit Strom und kostenlosem WLAN, zwei kleine Gruppenräume (nur mit Reservierung an der Information im EG). Kopieren und Drucken: 10 Cent pro Seite (Schwarz-Weiß) oder 30 Cent (Farbe) – Bezahlung nur mit EC-Karte, kein Bargeld!',
                marks: [
                  ['zwei kleine Gruppenräume (nur mit Reservierung an der Information im EG)', 'answer'],
                  ['10 Cent pro Seite (Schwarz-Weiß)', 'trap'],
                  ['Bezahlung nur mit EC-Karte, kein Bargeld!', 'answer'],
                ],
              },
              {
                de: '4. Stock – Veranstaltungsraum (Wochenprogramm): Mittwoch 18:00 Uhr: Lesung mit Autorin Katja Brandt (Eintritt 5 Euro, Karten im EG). Donnerstag 15:00–17:00 Uhr: Handy- und Tablet-Hilfe für Anfänger (gratis, eigenes Gerät mitbringen). Samstag 11:00 Uhr: Bilderbuchkino für Kinder von 4 bis 8 Jahren.',
                marks: [
                  ['Mittwoch 18:00 Uhr: Lesung', 'clue'],
                  ['Donnerstag 15:00–17:00 Uhr: Handy- und Tablet-Hilfe', 'trap'],
                ],
              },
              {
                de: 'Wichtige Hausregeln: Bitte stellen Sie Ihr Handy im ganzen Haus auf lautlos. Wasser in geschlossenen Flaschen ist in allen Etagen erlaubt; Kaffee und Snacks gibt es nur im Lesecafé im EG. Bei verspäteter Rückgabe kostet jedes Buch 50 Cent pro Tag.',
                marks: [
                  ['Wasser in geschlossenen Flaschen ist in allen Etagen erlaubt', 'clue'],
                  ['nur im Lesecafé im EG', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie möchten am Montag ein geliehenes Buch zurückgeben. Was können Sie tun?',
            options: [
              { key: 'a', label: 'a', text: 'Sie geben es ab 10 Uhr an der Information im Erdgeschoss ab.' },
              { key: 'b', label: 'b', text: 'Sie werfen das Buch draußen in den Rückgabe-Automaten.' },
              { key: 'c', label: 'c', text: 'Sie müssen bis Dienstag warten, weil montags keine Rückgabe möglich ist.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kopfzeilen- & Klammer-Falle',
              en: 'Header-parenthesis rule trap',
              ne: 'शीर्षकको कोष्ठकभित्र लुकेको नियम',
            },
            evidence: 'Mo & So geschlossen (Rückgabe-Automat draußen am Haupteingang 24 Stunden offen)',
            explain: {
              en: 'The building is closed on Monday ("Mo & So geschlossen", ruling out a), but the note in brackets right next to it explains that the outdoor return machine is open 24 hours (b).',
              ne: 'सोमबार पुस्तकालय भित्र बन्द छ ("Mo & So geschlossen", a गलत), तर कोष्ठकभित्र मुख्य ढोकाबाहिरको फिर्ता मेसिन २४ घण्टा खुला हुन्छ लेखिएको छ (b सही)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie studieren und möchten zum ersten Mal einen Bibliotheksausweis haben. Wie viel kostet der Ausweis?',
            options: [
              { key: 'a', label: 'a', text: 'Nichts.' },
              { key: 'b', label: 'b', text: '18 Euro im Jahr.' },
              { key: 'c', label: 'c', text: '1 Euro im Jahr.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Gruppen-Tarif- & Pfand-Falle',
              en: 'Student-free vs. adult fee & locker deposit trap',
              ne: 'विद्यार्थी छुट र लकर धरौटीको जाल',
            },
            evidence: 'für Schüler, Studierende und Auszubildende kostenlos; Erwachsene 18 Euro pro Jahr',
            explain: {
              en: '18 € is for regular adults and 1 € is just a refundable coin deposit for lockers ("Pfand"). For students ("Studierende"), the library card is free ("kostenlos" = "Nichts", a).',
              ne: '१८ युरो सामान्य वयस्कका लागि हो र १ युरो त झोला राख्ने लकरको फिर्ता पाइने धरौटी ("Pfand") मात्र हो। विद्यार्थी ("Studierende") का लागि कार्ड निःशुल्क ("Nichts") छ (a)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Sie möchten im 3. Stock drei Seiten in Schwarz-Weiß drucken. Wie können Sie bezahlen?',
            options: [
              { key: 'a', label: 'a', text: 'Mit 30 Cent in Münzen.' },
              { key: 'b', label: 'b', text: 'Bar an der Information im Erdgeschoss.' },
              { key: 'c', label: 'c', text: 'Nur mit einer Bankkarte.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zahlungsart-Falle („kein Bargeld!“)',
              en: 'Card-only payment trap ("kein Bargeld!")',
              ne: 'नगद नचल्ने नियमको जाल ("kein Bargeld!")',
            },
            evidence: 'Bezahlung nur mit EC-Karte, kein Bargeld!',
            explain: {
              en: 'Even though 3 pages cost 30 cents, cash and coins are not accepted ("kein Bargeld!") — you can only pay with a bank/debit card ("nur mit EC-Karte", c).',
              ne: '३ पानाको ३० सेन्ट परे पनि सिक्का वा नगद चल्दैन ("kein Bargeld!") — बैंक कार्ड ("EC-Karte") बाट मात्र तिर्न मिल्छ (c)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Sie möchten mit zwei Freunden in einem Gruppenraum lernen. Was müssen Sie zuerst machen?',
            options: [
              { key: 'a', label: 'a', text: 'Im 3. Stock einfach einen leeren Raum nehmen.' },
              { key: 'b', label: 'b', text: 'Den Raum an der Information im Erdgeschoss reservieren.' },
              { key: 'c', label: 'c', text: 'Am Donnerstag zur Handy-Hilfe im 4. Stock gehen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Klammer-Bedingung-Falle (nur mit Reservierung)',
              en: 'Bracketed booking condition trap',
              ne: 'कोष्ठकभित्रको बुकिङ सर्त जाल',
            },
            evidence: 'zwei kleine Gruppenräume (nur mit Reservierung an der Information im EG).',
            explain: {
              en: 'You cannot just walk into a group room (a) — the brackets state they require a reservation at the ground-floor info desk ("an der Information im EG", b).',
              ne: 'सीधै खाली कोठामा बस्न मिल्दैन (a गलत) — कोष्ठकमा भुइँतलाको सूचना डेस्क ("an der Information im EG") मा पहिला बुकिङ गर्नुपर्छ लेखिएको छ (b सही)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Wie lange dürfen Sie ein Gesellschaftsspiel aus dem 2. Stock ausleihen?',
            options: [
              { key: 'a', label: 'a', text: 'Zwei Wochen.' },
              { key: 'b', label: 'b', text: 'Vier Wochen.' },
              { key: 'c', label: 'c', text: 'Nur bis zum nächsten Samstag.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Medienart-Frist-Falle (Bücher vs. Spiele)',
              en: 'Loan-period split trap (books vs. games)',
              ne: 'किताब र खेलको म्याद फरक जाल',
            },
            evidence: 'Ausleihzeit: Bücher 4 Wochen, Filme und Spiele nur 2 Wochen.',
            explain: {
              en: '4 weeks applies only to books ("Bücher 4 Wochen"). Board games ("Spiele") and films can only be borrowed for 2 weeks (a).',
              ne: '४ हप्ता किताबको लागि मात्र हो ("Bücher 4 Wochen")। फिल्म र बोर्ड गेम ("Spiele") २ हप्ताको लागि मात्र लैजान पाइन्छ (a)।',
            },
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // LESEN TEIL 3 · E-Mail (Aufgaben 11–15)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'E-Mail',
        suggestedMin: 8,
        directionsDe:
          'Lesen Sie die E-Mail und die Aufgaben 11 bis 15. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer schreibt diese E-Mail?',
          options: [
            { key: 'a', label: 'a', text: 'Ein Mitarbeiter von einem Elektronikgeschäft.' },
            { key: 'b', label: 'b', text: 'Ein Mitbewohner aus der WG.' },
            { key: 'c', label: 'c', text: 'Ein Vermieter.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'email',
            header: 'Ihre Bestellung Nr. 4821 – Neue Waschmaschine & Lieferung',
            subhead: 'Von: service@elektro-nord.de · An: lakshmi.shrestha@postbox.de · Datum: 18. November',
            paragraphs: [
              {
                de: 'Sehr geehrte Frau Shrestha, vielen Dank für Ihren Einkauf in unserem Elektronikmarkt am letzten Samstag! Wir schreiben Ihnen wegen der neuen Waschmaschine für Ihre WG. Ursprünglich hatten wir die Lieferung für Donnerstagvormittag geplant, aber leider steht unser Lieferwagen gerade in der Werkstatt. Deshalb bringen wir die Maschine erst am Freitag zwischen 13:00 und 16:00 Uhr zu Ihnen.',
                marks: [
                  ['Ursprünglich hatten wir die Lieferung für Donnerstagvormittag geplant', 'trap'],
                  ['bringen wir die Maschine erst am Freitag zwischen 13:00 und 16:00 Uhr zu Ihnen', 'answer'],
                ],
              },
              {
                de: 'Unsere zwei Mitarbeiter tragen die Waschmaschine direkt in Ihre Wohnung im dritten Stock und schließen sie auch gleich an. Dieser Service kostet nichts extra, weil Sie das Gerät bei uns im Geschäft gekauft haben. Wenn wir Ihre alte, kaputte Waschmaschine mitnehmen sollen, sagen Sie uns bitte kurz Bescheid – dafür berechnen wir 15 Euro.',
                marks: [
                  ['Dieser Service kostet nichts extra', 'trap'],
                  ['Wenn wir Ihre alte, kaputte Waschmaschine mitnehmen sollen', 'answer'],
                  ['dafür berechnen wir 15 Euro', 'answer'],
                ],
              },
              {
                de: 'Bitte sorgen Sie dafür, dass am Freitag eine Person in der Wohnung ist. Falls Sie selbst an diesem Nachmittag im Deutschkurs sind, kann natürlich auch ein Mitbewohner oder eine Nachbarin die Tür öffnen und den Lieferschein unterschreiben. Wichtig ist nur, dass im Flur und im Bad keine Kisten oder Schuhe im Weg stehen.',
                marks: [
                  ['kann natürlich auch ein Mitbewohner oder eine Nachbarin die Tür öffnen und den Lieferschein unterschreiben', 'answer'],
                  ['im Flur und im Bad keine Kisten oder Schuhe im Weg stehen', 'answer'],
                ],
              },
              {
                de: 'Sie haben die Maschine ja schon am Samstag im Laden mit Ihrer Karte bezahlt. Falls der neue Termin am Freitag nicht passt, rufen Sie uns bitte bis Mittwoch um 18:00 Uhr unter 0341-558290 an oder antworten Sie einfach auf diese E-Mail. Mit freundlichen Grüßen, Ihr Team von Elektro-Nord (Tobias Kraft)',
                marks: [
                  ['schon am Samstag im Laden mit Ihrer Karte bezahlt', 'trap'],
                  ['rufen Sie uns bitte bis Mittwoch um 18:00 Uhr unter 0341-558290 an oder antworten Sie einfach auf diese E-Mail', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Warum schreibt Herr Kraft an Frau Shrestha?',
            options: [
              { key: 'a', label: 'a', text: 'Die Waschmaschine ist nicht mehr im Geschäft.' },
              { key: 'b', label: 'b', text: 'Die Lieferung kommt an einem anderen Tag.' },
              { key: 'c', label: 'c', text: 'Die Zahlung mit der Karte hat nicht geklappt.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Planwechsel-Falle (Ursprünglich … erst am)',
              en: 'Changed-delivery-date trap',
              ne: 'डेलिभरी दिन सरेको जाल',
            },
            evidence: 'Ursprünglich hatten wir die Lieferung für Donnerstagvormittag geplant ... Deshalb bringen wir die Maschine erst am Freitag zwischen 13:00 und 16:00 Uhr zu Ihnen.',
            explain: {
              en: 'The delivery van is in the repair shop, so delivery moved from Thursday morning to Friday afternoon ("an einem anderen Tag", b). Payment already succeeded on Saturday.',
              ne: 'डेलिभरी गाडी मर्मतमा भएकाले बिहीबारको सट्टा शुक्रबार दिउँसो ल्याउने खबर दिन इमेल लेखिएको हो (b)। कार्डबाट पैसा पहिल्यै तिरिसकेको छ।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Wofür muss die WG vielleicht noch 15 Euro bezahlen?',
            options: [
              { key: 'a', label: 'a', text: 'Für das Tragen in den dritten Stock.' },
              { key: 'b', label: 'b', text: 'Für das Anschließen der neuen Waschmaschine.' },
              { key: 'c', label: 'c', text: 'Für die Mitnahme der alten Waschmaschine.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Gratis-vs.-Extra-Kosten-Falle',
              en: 'Free service vs. optional 15 € fee trap',
              ne: 'निःशुल्क सेवा र १५ युरो शुल्क छुट्याउने जाल',
            },
            evidence: 'Wenn wir Ihre alte, kaputte Waschmaschine mitnehmen sollen, sagen Sie uns bitte kurz Bescheid – dafür berechnen wir 15 Euro.',
            explain: {
              en: 'Carrying the new machine to the 3rd floor and connecting it are both free ("kostet nichts extra", killing a and b). The 15 € charge is only if they take away the old broken machine (c).',
              ne: 'तेस्रो तलामा बोकेर जडान गर्ने काम निःशुल्क छ ("kostet nichts extra", a र b गलत)। पुरानो बिग्रिएको मेसिन लगिदिनुपरे मात्र १५ युरो लाग्छ (c सही)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Was gilt, wenn Frau Shrestha am Freitagnachmittag im Deutschkurs ist?',
            options: [
              { key: 'a', label: 'a', text: 'Ein Mitbewohner oder eine Nachbarin darf die Maschine annehmen.' },
              { key: 'b', label: 'b', text: 'Die Mitarbeiter kommen erst nächste Woche wieder.' },
              { key: 'c', label: 'c', text: 'Frau Shrestha muss den Lieferschein vorher im Laden unterschreiben.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Vertretungs-Regel-Falle',
              en: 'Substitute-recipient rule check',
              ne: 'अर्को मान्छेले बुझ्न मिल्ने नियम',
            },
            evidence: 'Falls Sie selbst an diesem Nachmittag im Deutschkurs sind, kann natürlich auch ein Mitbewohner oder eine Nachbarin die Tür öffnen und den Lieferschein unterschreiben.',
            explain: {
              en: 'If she is in German class, a flatmate ("Mitbewohner") or neighbor ("Nachbarin") can open the door and sign the delivery slip (a).',
              ne: 'उनी जर्मन क्लासमा भए पनि रुममेट ("Mitbewohner") वा छिमेकी ("Nachbarin") ले ढोका खोलेर कागजमा हस्ताक्षर गरिदिन मिल्छ (a)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Was muss vor der Lieferung in der Wohnung vorbereitet sein?',
            options: [
              { key: 'a', label: 'a', text: 'Das Geld für die Maschine muss bar bereitliegen.' },
              { key: 'b', label: 'b', text: 'Im Flur und im Bad darf nichts im Weg stehen.' },
              { key: 'c', label: 'c', text: 'Die alte Maschine muss schon unten vor dem Haus stehen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Wichtig-Hinweis-Prüfung',
              en: 'Preparation requirement check',
              ne: 'तयारीको मुख्य सर्त जाँच',
            },
            evidence: 'Wichtig ist nur, dass im Flur und im Bad keine Kisten oder Schuhe im Weg stehen.',
            explain: {
              en: 'The machine is already paid for by card (killing a), and staff pick up the old machine inside if requested (killing c). The hallway and bathroom simply must be clear of boxes and shoes (b).',
              ne: 'पैसा कार्डबाट तिरिसकिएको छ (a गलत) र पुरानो मेसिन तल राख्नुपर्दैन (c गलत)। करिडोर र बाथरुममा बाकस वा जुत्ता बाटो छेक्ने गरी नराख्न भनिएको छ (b सही)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Was soll Frau Shrestha tun, wenn der Termin am Freitag nicht passt?',
            options: [
              { key: 'a', label: 'a', text: 'Am Donnerstag noch einmal ins Elektronikgeschäft gehen.' },
              { key: 'b', label: 'b', text: 'Am Freitagvormittag die Fahrer anrufen.' },
              { key: 'c', label: 'c', text: 'Bis Mittwochabend anrufen oder eine E-Mail schreiben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Frist- & Kontaktweg-Falle',
              en: 'Deadline & contact-method check',
              ne: 'समयसीमा र सम्पर्क माध्यम जाँच',
            },
            evidence: 'Falls der neue Termin am Freitag nicht passt, rufen Sie uns bitte bis Mittwoch um 18:00 Uhr unter 0341-558290 an oder antworten Sie einfach auf diese E-Mail.',
            explain: {
              en: 'If Friday does not work, she should phone by Wednesday at 18:00 ("bis Mittwochabend") or reply to the email ("eine E-Mail schreiben", c).',
              ne: 'शुक्रबार समय नमिलेमा बुधबार बेलुका १८ बजेभित्र फोन गर्न वा यही इमेलमा जवाफ पठाउन भनिएको छ, त्यसैले (c) सही हो।',
            },
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // LESEN TEIL 4 · Anzeigen zuordnen (Aufgaben 16–20)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Anzeigen zuordnen',
        suggestedMin: 7,
        directionsDe:
          'Lesen Sie die sechs Kursanzeigen a bis f und die Aufgaben 16 bis 20. Welche Anzeige passt zu welcher Person? Wählen Sie a bis f. Wenn keine Anzeige passt, wählen Sie 0.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Herr Patel möchte abends besser Deutsch für Gespräche mit Nachbarn und Vermietern lernen.',
          options: [
            { key: 'a', label: 'a', text: 'Smartphone & Fotos einfach nutzen' },
            { key: 'b', label: 'b', text: 'Schnelle WG-Küche für Studierende' },
            { key: 'c', label: 'c', text: 'Profi-Videokurs für YouTube & Social Media' },
            { key: 'd', label: 'd', text: 'Möbel selbst bauen & reparieren' },
            { key: 'e', label: 'e', text: 'Deutsch für den Alltag – Abendkurs A2' },
            { key: 'f', label: 'f', text: 'Radio machen – Workshop für Jugendliche' },
            { key: '0', label: '0', text: 'Keine Anzeige passt' },
          ],
          answer: 'e',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–f',
            cards: [
              {
                key: 'a',
                title: 'Smartphone & Fotos einfach nutzen',
                meta: 'Volkshochschule Nord · Do 17:30–19:30 Uhr',
                de: 'Sie haben ein neues Handy, wissen aber nicht, wie man Fotos ordnet, sicher speichert oder an die Familie verschickt? In diesem Kurs für Anfänger üben wir Schritt für Schritt am eigenen Smartphone. 4 Abende, nur 32 Euro. Anmeldung online.',
                marks: [
                  ['Fotos ordnet, sicher speichert oder an die Familie verschickt', 'answer'],
                  ['Kurs für Anfänger', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Schnelle WG-Küche für Studierende',
                meta: 'Kochstudio Mitte · Di 18:30–20:30 Uhr',
                de: 'Keine Lust mehr auf Fertigpizza? Wir kochen günstige, schnelle Gerichte mit wenig Zeit – ideal für kleine Küchen! Alle Rezepte sind auch ohne Fleisch möglich. Kosten: 25 Euro inklusive aller Zutaten. Maximal 10 Personen.',
                marks: [
                  ['günstige, schnelle Gerichte', 'answer'],
                  ['auch ohne Fleisch möglich', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Profi-Videokurs für YouTube & Social Media',
                meta: 'Medienakademie · Sa & So 10:00–17:00 Uhr',
                de: 'Sie drehen schon eigene Videos und möchten Ihre Filme professionell schneiden? Wochenend-Intensivkurs für Fortgeschrittene mit eigener Kamera und eigenem Laptop. Preis: 185 Euro.',
                marks: [
                  ['Wochenend-Intensivkurs für Fortgeschrittene', 'trap'],
                  ['mit eigener Kamera', 'trap'],
                  ['Preis: 185 Euro', 'trap'],
                ],
              },
              {
                key: 'd',
                title: 'Möbel selbst bauen & reparieren',
                meta: 'Offene Werkstatt Ost · Sa 13:00–17:00 Uhr',
                de: 'Ein einfaches Bücherregal bauen oder einen wackeligen Stuhl reparieren? Bei uns lernen Sie den sicheren Umgang mit Säge und Bohrmaschine. Werkzeug und Holz stellen wir bereit – Teilnahme für 20 Euro (Material inklusive). Keine Vorkenntnisse nötig!',
                marks: [
                  ['Ein einfaches Bücherregal bauen', 'answer'],
                  ['Werkzeug und Holz stellen wir bereit', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Deutsch für den Alltag – Abendkurs A2',
                meta: 'Sprachzentrum Süd · Mo & Mi 19:00–20:30 Uhr',
                de: 'Sie wohnen neu in der Stadt und möchten sicher mit Vermietern, Nachbarn und im Geschäft sprechen? Kleingruppe mit maximal 8 Teilnehmenden. Einstufungstest am Freitag um 16 Uhr kostenlos.',
                marks: [
                  ['sicher mit Vermietern, Nachbarn und im Geschäft sprechen', 'clue'],
                ],
              },
              {
                key: 'f',
                title: 'Radio machen – Workshop für Jugendliche',
                meta: 'Bürgerradio 98,4 · Fr 15:00–18:00 Uhr',
                de: 'Du bist zwischen 14 und 18 Jahre alt und möchtest eine eigene Radiosendung planen, Interviews führen und im Studio sprechen? Der Kurs ist kostenlos! Bitte schreib uns eine kurze E-Mail bis Montag.',
                marks: [
                  ['zwischen 14 und 18 Jahre alt', 'clue'],
                  ['Interviews führen und im Studio sprechen', 'answer'],
                  ['Der Kurs ist kostenlos!', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt:
              'Frau Becker (62) hat ein neues Smartphone bekommen und möchte lernen, wie sie Fotos speichert und an ihre Kinder schickt.',
            options: [
              { key: 'a', label: 'a', text: 'Smartphone & Fotos einfach nutzen' },
              { key: 'b', label: 'b', text: 'Schnelle WG-Küche für Studierende' },
              { key: 'c', label: 'c', text: 'Profi-Videokurs für YouTube & Social Media' },
              { key: 'd', label: 'd', text: 'Möbel selbst bauen & reparieren' },
              { key: 'e', label: 'e', text: 'Deutsch für den Alltag – Abendkurs A2' },
              { key: 'f', label: 'f', text: 'Radio machen – Workshop für Jugendliche' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Direkt-Bedarf-Prüfung',
              en: 'Exact beginner-need match',
              ne: 'ठ्याक्कै मिल्ने सुरुवाती आवश्यकता',
            },
            evidence: 'wie man Fotos ordnet, sicher speichert oder an die Familie verschickt? In diesem Kurs für Anfänger üben wir Schritt für Schritt am eigenen Smartphone.',
            explain: {
              en: 'Ad (a) directly teaches beginners how to save, sort, and send photos to family on their own smartphone.',
              ne: 'विज्ञापन (a) मा नयाँ मान्छेलाई आफ्नै स्मार्टफोनमा फोटो सेभ गर्न र परिवारलाई पठाउन सिकाइन्छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt:
              'Lukas ist neu in eine WG gezogen und möchte am Samstag ein kleines Regal für seine Bücher bauen. Er hat kein eigenes Werkzeug.',
            options: [
              { key: 'a', label: 'a', text: 'Smartphone & Fotos einfach nutzen' },
              { key: 'b', label: 'b', text: 'Schnelle WG-Küche für Studierende' },
              { key: 'c', label: 'c', text: 'Profi-Videokurs für YouTube & Social Media' },
              { key: 'd', label: 'd', text: 'Möbel selbst bauen & reparieren' },
              { key: 'e', label: 'e', text: 'Deutsch für den Alltag – Abendkurs A2' },
              { key: 'f', label: 'f', text: 'Radio machen – Workshop für Jugendliche' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Ausrüstungs- & Tages-Prüfung (Werkzeug bereitgestellt)',
              en: 'Tools-provided & Saturday match',
              ne: 'औजार उपलब्ध हुने र शनिबारको मिलान',
            },
            evidence: 'Sa 13:00–17:00 Uhr ... Ein einfaches Bücherregal bauen ... Werkzeug und Holz stellen wir bereit',
            explain: {
              en: 'Ad (d) runs on Saturday afternoon, covers building a bookshelf ("Bücherregal bauen"), and provides all tools and wood ("Werkzeug und Holz stellen wir bereit").',
              ne: 'विज्ञापन (d) शनिबार दिउँसो चल्छ, बुकसेल्फ बनाउन सिकाउँछ र औजार तथा काठ उतैबाट उपलब्ध गराउँछ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt:
              'Lakshmi (Studentin) wohnt in einer WG und sucht für einen Abend unter der Woche einen günstigen Kochkurs für schnelle Gerichte ohne Fleisch.',
            options: [
              { key: 'a', label: 'a', text: 'Smartphone & Fotos einfach nutzen' },
              { key: 'b', label: 'b', text: 'Schnelle WG-Küche für Studierende' },
              { key: 'c', label: 'c', text: 'Profi-Videokurs für YouTube & Social Media' },
              { key: 'd', label: 'd', text: 'Möbel selbst bauen & reparieren' },
              { key: 'e', label: 'e', text: 'Deutsch für den Alltag – Abendkurs A2' },
              { key: 'f', label: 'f', text: 'Radio machen – Workshop für Jugendliche' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Vier-Filter-Treffer (Tag, Preis, Zeit, ohne Fleisch)',
              en: '4-filter match (weekday, cheap, fast, meat-free)',
              ne: 'चारवटै सर्त मिलान (बार, सस्तो, छिटो, शाकाहारी)',
            },
            evidence: 'Di 18:30–20:30 Uhr ... Wir kochen günstige, schnelle Gerichte mit wenig Zeit ... Alle Rezepte sind auch ohne Fleisch möglich. Kosten: 25 Euro',
            explain: {
              en: 'Ad (b) matches all four needs: weekday evening (Tuesday 18:30), cheap (25 € incl. ingredients), fast dishes, and meat-free options ("auch ohne Fleisch möglich").',
              ne: 'विज्ञापन (b) मा चारवटै सर्त मिल्छन्: हप्ताको बीचको साँझ (मंगलबार १८:३०), सस्तो (२५ युरो), छिटो बन्ने र मासुबिनाको खाना ("ohne Fleisch")।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt:
              'Tobias hat noch nie gefilmt und besitzt keine eigene Kamera. Er sucht einen kostenlosen Kurs am Mittwochabend, um einfache Videos für sein Studium zu drehen.',
            options: [
              { key: 'a', label: 'a', text: 'Smartphone & Fotos einfach nutzen' },
              { key: 'b', label: 'b', text: 'Schnelle WG-Küche für Studierende' },
              { key: 'c', label: 'c', text: 'Profi-Videokurs für YouTube & Social Media' },
              { key: 'd', label: 'd', text: 'Möbel selbst bauen & reparieren' },
              { key: 'e', label: 'e', text: 'Deutsch für den Alltag – Abendkurs A2' },
              { key: 'f', label: 'f', text: 'Radio machen – Workshop für Jugendliche' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: '0',
            trapTag: {
              de: 'Null-Lösung-Falle (Anzeige c passt vierfach nicht)',
              en: 'No-match "0" trap (Ad c fails 4 filters)',
              ne: 'कुनै नमिलेको "0" जाल (विज्ञापन c चारै सर्तमा फेल)',
            },
            evidence: 'Sa & So 10:00–17:00 Uhr ... Wochenend-Intensivkurs für Fortgeschrittene mit eigener Kamera und eigenem Laptop. Preis: 185 Euro.',
            explain: {
              en: 'Ad (c) mentions video, but fails all four of Tobias’s needs: it is weekend-only (not Wednesday), for advanced learners (not beginners), requires your own camera, and costs 185 € (not free). No ad fits -> 0.',
              ne: 'विज्ञापन (c) भिडियोसम्बन्धी भए पनि चारवटै सर्त मिल्दैनन्: यो शनिबार–आइतबार मात्र छ, अनुभवीको लागि हो, आफ्नै क्यामेरा चाहिन्छ र १८५ युरो पर्छ। कुनै विज्ञापन नमिलेकाले उत्तर 0 हुन्छ।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt:
              'Die 16-jährige Hannah interessiert sich für Medien und möchte am Freitagnachmittag kostenlos lernen, wie man Interviews für das Radio macht.',
            options: [
              { key: 'a', label: 'a', text: 'Smartphone & Fotos einfach nutzen' },
              { key: 'b', label: 'b', text: 'Schnelle WG-Küche für Studierende' },
              { key: 'c', label: 'c', text: 'Profi-Videokurs für YouTube & Social Media' },
              { key: 'd', label: 'd', text: 'Möbel selbst bauen & reparieren' },
              { key: 'e', label: 'e', text: 'Deutsch für den Alltag – Abendkurs A2' },
              { key: 'f', label: 'f', text: 'Radio machen – Workshop für Jugendliche' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Alters-, Zeit- & Gratis-Check',
              en: 'Age, day & free-course check',
              ne: 'उमेर, बार र निःशुल्क कोर्स मिलान',
            },
            evidence: 'Fr 15:00–18:00 Uhr ... Du bist zwischen 14 und 18 Jahre alt und möchtest eine eigene Radiosendung planen, Interviews führen ... Der Kurs ist kostenlos!',
            explain: {
              en: 'Ad (f) fits Hannah completely: age 14–18 (she is 16), Friday afternoon (15:00–18:00), free ("kostenlos"), and focused on planning radio shows and interviews.',
              ne: 'विज्ञापन (f) हानासँग पूरै मिल्छ: उमेर १४–१८ वर्ष (उनी १६ वर्षकी हुन्), शुक्रबार दिउँसो (१५:००–१८:००), निःशुल्क ("kostenlos") र रेडियो कुराकानी सिकाउने कार्यक्रम।',
            },
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SCHREIBEN — 2 Teile (30 min · T1: SMS/Kurznachricht · T2: Halbformelle E-Mail)
  // ═══════════════════════════════════════════════════════════════════════════
  schreiben: {
    minutes: 30,
    parts: [
      {
        teil: 1,
        taskType: 'message',
        title: 'SMS / Kurznachricht',
        suggestedMin: 12,
        targetWords: 25,
        minWordsKillSwitch: 13,
        pointsLabel: '10 Punkte',
        register: 'du',
        directionsDe:
          'Sie wohnen mit Ihrem Freund Jonas in einer WG. Sie sind gerade im Elektronikgeschäft, weil Ihr Router kaputt ist, und kommen später zum gemeinsamen Abendessen. Schreiben Sie Jonas eine SMS (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Sagen Sie, warum Sie heute später nach Hause kommen.',
            en: 'Say why you are coming home later today.',
            ne: 'आज किन ढिलो घर आउँदै हुनुहुन्छ भनेर कारण लेख्नुहोस्।',
          },
          {
            de: 'Fragen Sie ihn, ob er schon mit dem Kochen anfangen kann.',
            en: 'Ask him if he can already start cooking.',
            ne: 'उनी अहिल्यै खाना पकाउन सुरु गर्न सक्छन् कि भनेर सोध्नुहोस्।',
          },
          {
            de: 'Sagen Sie, wann Sie ungefähr wieder in der WG sind.',
            en: 'Say roughly what time you will be back at the flat.',
            ne: 'करिब कति बजे WG मा आइपुग्नुहुन्छ भनेर लेख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover all three bullets clearly: reason for being late, question about starting dinner, and a real return time (not just "later").',
            ne: 'तीनै बुँदा स्पष्ट लेख्नुहोस्: ढिलो हुनुको कारण, खाना पकाउन सुरु गर्ने प्रश्न, र फर्किने ठोस समय ("पछि" मात्र होइन)।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Ton',
            en: 'Match a relaxed SMS to a flatmate ("Hi Jonas," ... "Bis gleich!" + first name). Never mix in formal "Sie".',
            ne: 'रुममेटलाई मिल्ने अनौपचारिक SMS शैली ("Hi Jonas," ... "Bis gleich!" + पहिलो नाम) राख्नुहोस्; औपचारिक "Sie" नमिसाउनुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau (~25 Wörter)',
            en: 'Use short, clear A2 sentences with verb-final order after "weil", capitalized nouns, and 20–30 words total.',
            ne: 'छोटा र सफा A2 वाक्य लेख्नुहोस्, "weil" पछि क्रिया अन्त्यमा राख्नुहोस्, नाम ठूलो अक्षरमा लेख्नुहोस् र २०–३० शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hi Jonas,\nich komme später, weil ich noch einen neuen Router kaufe. Kannst du schon mit dem Kochen anfangen? Ich bin gegen 19:30 Uhr da.\nBis gleich!\nLakshmi',
          marks: [
            ['Hi Jonas,', 'clue'],
            ['weil ich noch einen neuen Router kaufe.', 'answer'],
            ['Kannst du schon mit dem Kochen anfangen?', 'answer'],
            ['gegen 19:30 Uhr da.', 'answer'],
            ['Bis gleich!', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10: 28 words (right in the 20–30 range), natural flatmate "du" tone, clean "weil"-clause with verb-final "kaufe", clear yes/no cooking question, and a concrete return time ("19:30 Uhr").',
            ne: 'पूरा १०/१०: २८ शब्द (२०–३० को ठ्याक्कै सीमामा), रुममेटलाई मिल्ने "du" शैली, "weil" पछि क्रिया अन्त्यमा ("kaufe"), खाना पकाउने स्पष्ट प्रश्न र ठोस समय ("19:30 Uhr") सबै पूरा छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Jonas,\nich bin spät, weil ich kaufe einen Router. Ich habe Hunger und komme bald.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrter Jonas,', 'trap'],
            ['weil ich kaufe einen Router.', 'trap'],
            ['komme bald.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10: Formal greeting and closing do not fit a flatmate, puts "kaufe" in position 2 after "weil", completely skips bullet 2 (asking him to start cooking), writes vague "bald" instead of a time, and forgets to sign a name.',
            ne: '६,५/१० मा झर्छ: रुममेटलाई औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि क्रिया अन्त्यमा राखेन, बुँदा २ (खाना पकाउन सोध्ने) पूरै छुट्यो, समयको सट्टा "bald" मात्र लेख्यो र नाम लेखेन।',
          },
        },
      },
      {
        teil: 2,
        taskType: 'email',
        title: 'Halbformelle E-Mail',
        suggestedMin: 18,
        targetWords: 35,
        minWordsKillSwitch: 18,
        pointsLabel: '10 Punkte',
        register: 'Sie',
        directionsDe:
          'In Ihrer WG funktionieren das WLAN und die Heizung im Wohnzimmer seit gestern Abend nicht mehr. Schreiben Sie eine E-Mail an Ihren Vermieter, Herrn Lindner (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Erklären Sie kurz, was in der Wohnung nicht funktioniert.',
            en: 'Briefly explain what is not working in the flat.',
            ne: 'फ्ल्याटमा के-के चलिरहेको छैन भनेर छोटकरीमा लेख्नुहोस्।',
          },
          {
            de: 'Fragen Sie, wann ein Techniker vorbeikommen kann.',
            en: 'Ask when a technician can come by.',
            ne: 'टेक्निसियन कहिले आउन सक्छन् भनेर सोध्नुहोस्।',
          },
          {
            de: 'Schreiben Sie, wann jemand aus der WG zu Hause ist.',
            en: 'Write when someone from the flat is at home.',
            ne: 'WG बाट कोही कति बेला घरमा हुन्छ भनेर लेख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Include all three points clearly: exact problem (Wi-Fi + living room heater), polite question about a technician visit, and clear availability hours.',
            ne: 'तीनै बुँदा स्पष्ट समेट्नुहोस्: समस्या (वाइफाइ + लिभिङ रुमको हिटर), टेक्निसियन कहिले आउने प्रश्न, र घरमा कोही हुने समय।',
          },
          {
            criterion: 'Anrede, Gruß & Sie-Form',
            en: 'Keep polite "Sie" from start to finish ("Sehr geehrter Herr Lindner," ... capital "Sie" ... "Mit freundlichen Grüßen" + full name).',
            ne: 'सुरुदेखि अन्त्यसम्म विनम्र "Sie" शैली ("Sehr geehrter Herr Lindner," ... ठूलो "Sie" ... "Mit freundlichen Grüßen" + पूरा नाम) राख्नुहोस्।',
          },
          {
            criterion: 'Korrektheit & Umfang (30–40 Wörter)',
            en: 'Aim for 30–40 words, check plural verb agreement ("funktionieren"), verb-final order in indirect questions ("wann ... kommen kann"), and clean spelling.',
            ne: '३०–४० शब्द पुर्‍याउनुहोस्, बहुवचन क्रिया ("funktionieren"), अप्रत्यक्ष प्रश्नको अन्त्यमा क्रिया ("wann ... kommen kann") र शुद्ध हिज्जे जाँच्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrter Herr Lindner,\n\nseit gestern funktionieren das WLAN und die Heizung im Wohnzimmer nicht mehr. Könnten Sie mir sagen, wann ein Techniker kommen kann? Morgen ab 15 Uhr ist jemand in der WG.\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrter Herr Lindner,', 'clue'],
            ['seit gestern funktionieren das WLAN und die Heizung im Wohnzimmer nicht mehr.', 'answer'],
            ['Könnten Sie mir sagen, wann ein Techniker kommen kann?', 'answer'],
            ['Morgen ab 15 Uhr ist jemand in der WG.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10: 39 words (ideal 30–40 range), hits all 3 bullets smoothly, uses polite "Könnten Sie mir sagen, wann ... kann?" with correct verb-final order, and stays 100% in formal "Sie" register with full name.',
            ne: 'पूरा १०/१०: ३९ शब्द (३०–४० को उत्कृष्ट सीमामा), तीनवटै बुँदा स्पष्ट पूरा, विनम्र "Könnten Sie mir sagen, wann ... kann?" मा क्रिया क्रम शुद्ध र पूरा नामसहित औपचारिक "Sie" शैली छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Herr Lindner,\n\nWLAN und Heizung funktioniert nicht. Kannst du schicken einen Techniker schnell? Danke sehr!\nTschüss\nLakshmi',
          marks: [
            ['Hallo Herr Lindner,', 'trap'],
            ['funktioniert nicht.', 'trap'],
            ['Kannst du schicken einen Techniker schnell?', 'trap'],
            ['Tschüss', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10: Only 18 words (too short), clashes landlord "Herr Lindner" with informal "Kannst du" and "Tschüss", uses singular "funktioniert" for two items, puts "schicken" in the wrong spot, and completely misses bullet 3 (when someone is home).',
            ne: '६,५/१० मा झर्छ: १८ शब्द मात्र भयो (धेरै छोटो), घरबेटी "Herr Lindner" सँग अनौपचारिक "Kannst du" र "Tschüss" मिसायो, दुई चिजमा एकवचन क्रिया लेख्यो र बुँदा ३ (घरमा कोही हुने समय) पूरै छुट्यो।',
          },
        },
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SPRECHEN — 3 Teile (prepMin: 0 · T1: Fragen · T2: Monolog · T3: Kalender)
  // ═══════════════════════════════════════════════════════════════════════════
  sprechen: {
    prepMin: 0,
    parts: [
      {
        teil: 1,
        title: 'Fragen zur Person',
        cardType: 'word-cards',
        prepMin: 0,
        speakMin: 4,
        modeLabel: {
          en: '4 topic cards',
          ne: '४ विषय कार्ड',
        },
        directionsDe:
          'Sie bekommen vier Karten mit Stichwörtern und stellen Ihrem Partner oder Ihrer Partnerin vier Fragen. Danach antworten Sie auf die Fragen Ihres Partners oder Ihrer Partnerin.',
        promptTitle: 'Vier Themenkarten: Wohnen & Medien',
        cards: [
          {
            head: 'Karte 1 · Wohnung / WG',
            prompt: 'Wohnen',
            cue: 'Wie wohnen Sie? Allein oder in einer WG?',
          },
          {
            head: 'Karte 2 · Handy & Internet',
            prompt: 'Smartphone',
            cue: 'Wie oft nutzen Sie Ihr Handy am Tag?',
          },
          {
            head: 'Karte 3 · Radio & Fernsehen',
            prompt: 'Sendungen',
            cue: 'Hören Sie gern Radio oder schauen Sie lieber Filme?',
          },
          {
            head: 'Karte 4 · Bibliothek / Lesen',
            prompt: 'Bücher & Medien',
            cue: 'Gehen Sie manchmal in die Bibliothek?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Hallo! Ich beginne mit der Karte „Wohnen“: Wie wohnen Sie im Moment – allein oder mit anderen zusammen?',
            en: 'Hi! I will start with the "living" card: How do you live at the moment — alone or with others?',
            ne: 'नमस्ते! म "Wohnen" कार्डबाट सुरु गर्छु: तपाईँ अहिले कसरी बस्नुहुन्छ — एक्लै कि अरूसँग मिलेर?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Und gehen Sie manchmal in die Stadtbibliothek, oder lesen Sie lieber am Handy?',
            en: 'And do you sometimes go to the city library, or do you prefer reading on your phone?',
            ne: 'अनि तपाईँ कहिलेकाहीँ सिटी लाइब्रेरी जानुहुन्छ कि फोनमै पढ्न मन पराउनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Jonas',
            gender: 'male',
            de: 'Hallo! Ich fange mit „Wohnen“ an: Wie wohnen Sie im Moment – allein oder mit anderen zusammen?',
            marks: [['Wie wohnen Sie im Moment', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich wohne seit sechs Monaten mit drei netten Leuten in einer WG in Leipzig. Das gefällt mir sehr gut, weil wir oft zusammen kochen und Deutsch sprechen. Und Sie – wie oft nutzen Sie Ihr Handy am Tag?',
            marks: [
              ['in einer WG in Leipzig.', 'answer'],
              ['weil wir oft zusammen kochen und Deutsch sprechen.', 'clue'],
              ['wie oft nutzen Sie Ihr Handy am Tag?', 'answer'],
            ],
          },
          {
            speaker: 'Jonas',
            gender: 'male',
            de: 'Ziemlich oft, bestimmt zwei bis drei Stunden am Tag – vor allem für Nachrichten, Fahrpläne und Musik. Und wie ist es bei Ihnen mit Büchern: Gehen Sie manchmal in die Stadtbibliothek?',
            marks: [
              ['zwei bis drei Stunden am Tag', 'clue'],
              ['Gehen Sie manchmal in die Stadtbibliothek?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, fast jede Woche! Ich leihe mir dort Deutsch-Übungsbücher und Hörbücher aus, weil der Ausweis für Studierende kostenlos ist. Hören Sie eigentlich gern Radio oder schauen Sie abends lieber Filme?',
            marks: [
              ['leihe mir dort Deutsch-Übungsbücher und Hörbücher aus', 'answer'],
              ['weil der Ausweis für Studierende kostenlos ist.', 'clue'],
              ['Hören Sie eigentlich gern Radio oder schauen Sie abends lieber Filme?', 'answer'],
            ],
          },
          {
            speaker: 'Jonas',
            gender: 'male',
            de: 'Morgens beim Frühstück höre ich immer Radio, besonders Nachrichten und Kochtipps. Abends schaue ich aber lieber eine Serie am Laptop.',
            marks: [['höre ich immer Radio', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Das mache ich ganz ähnlich! Vielen Dank für das Gespräch.',
            marks: [['Vielen Dank für das Gespräch.', 'clue']],
          },
        ],
        examinerWatch: {
          en: 'Turn every single-word card into a complete question right away and keep "Sie" steady across all 4 cards. Answer in 2 full sentences using "weil" or "seit" instead of stopping after three words.',
          ne: 'कार्डको एउटै शब्दबाट तुरुन्तै पूरा प्रश्न बनाउनुहोस् र चारै कार्डमा "Sie" शैली एकरूप राख्नुहोस्। ३ शब्दमा नरोकी "weil" वा "seit" जोडेर २ पूरा वाक्यमा जवाफ दिनुहोस्।',
        },
      },
      {
        teil: 2,
        title: 'Von sich erzählen',
        cardType: 'mindmap',
        prepMin: 0,
        speakMin: 5,
        modeLabel: {
          en: 'Personal monologue',
          ne: 'व्यक्तिगत वर्णन',
        },
        directionsDe:
          'Sie bekommen eine Aufgabenkarte mit einem Thema und vier Punkten. Erzählen Sie etwas über sich zu allen vier Punkten. Danach stellt Ihnen die Prüferin eine Frage.',
        promptTitle: 'Thema: Wie nutzen Sie Medien im Alltag?',
        cards: [
          {
            head: 'Punkt 1 · Smartphone & Apps',
            prompt: 'Wofür benutzen Sie Ihr Handy am meisten?',
            cue: 'Jeden Tag benutze ich mein Handy für …',
          },
          {
            head: 'Punkt 2 · Radio & Musik',
            prompt: 'Wann hören Sie Radio oder Podcasts?',
            cue: 'Morgens oder beim Kochen höre ich gern …',
          },
          {
            head: 'Punkt 3 · Deutsch lernen',
            prompt: 'Welche Medien helfen Ihnen beim Lernen?',
            cue: 'Für Deutsch nutze ich oft …',
          },
          {
            head: 'Punkt 4 · Pausen ohne Bildschirm',
            prompt: 'Wann legen Sie das Handy weg?',
            cue: 'Abends beim Essen oder vor dem Schlafen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, bitte erzählen Sie uns: Wie nutzen Sie Medien in Ihrem Alltag?',
            en: 'Ms. Shrestha, please tell us: How do you use media in your everyday life?',
            ne: 'श्रेष्ठ जी, कृपया हामीलाई भन्नुहोस्: तपाईँ दैनिक जीवनमा मिडिया कसरी चलाउनुहुन्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Noch eine kurze Frage: Könnten Sie einen ganzen Tag ohne Internet und Handy leben?',
            en: 'Thank you! One quick question: Could you live a whole day without the internet and your phone?',
            ne: 'धन्यवाद! एउटा सानो प्रश्न: के तपाईँ पूरै एक दिन इन्टरनेट र फोनबिना बस्न सक्नुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, bitte erzählen Sie uns: Wie nutzen Sie Medien in Ihrem Alltag?',
            marks: [['Wie nutzen Sie Medien in Ihrem Alltag?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Wie ich Medien im Alltag nutze“. Zuerst zum Smartphone: Ich benutze mein Handy jeden Tag für Nachrichten mit meiner Familie in Kathmandu und für den Busfahrplan. Morgens beim Frühstück und abends beim Kochen in der WG höre ich sehr gern Radio, besonders eine Kochsendung und kurze Nachrichten. Zum Deutschlernen helfen mir vor allem Lern-Apps, Hörbücher aus der Stadtbibliothek und Videos mit Untertiteln. Aber ich mache auch bewusste Pausen ohne Bildschirm: Beim gemeinsamen WG-Abendessen und eine Stunde vor dem Schlafen lege ich mein Handy immer weg.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['benutze mein Handy jeden Tag für Nachrichten mit meiner Familie in Kathmandu', 'answer'],
              ['höre ich sehr gern Radio', 'answer'],
              ['helfen mir vor allem Lern-Apps, Hörbücher aus der Stadtbibliothek', 'answer'],
              ['lege ich mein Handy immer weg.', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Könnten Sie einen ganzen Tag ohne Internet und Handy leben?',
            marks: [['einen ganzen Tag ohne Internet und Handy', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Am Sonntag schaffe ich das manchmal wirklich gut! Dann lese ich ein normales Buch, gehe im Park spazieren und treffe meine Freunde direkt ohne Chat-Nachrichten.',
            marks: [
              ['schaffe ich das manchmal wirklich gut!', 'answer'],
              ['lese ich ein normales Buch, gehe im Park spazieren', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Because A2 gives zero prep time, open right away with "Mein Thema ist …" and move clockwise through all 4 mindmap points using clear links ("Zuerst", "Morgens", "Zum Deutschlernen", "Aber"). Keep eye contact and give a concrete example when the examiner asks the follow-up.',
          ne: 'A2 मा तयारी समय शून्य हुने भएकाले तुरुन्तै "Mein Thema ist …" बाट सुरु गरी चारै बुँदा क्रमशः ("Zuerst", "Morgens", "Zum Deutschlernen", "Aber") जोडेर बोल्नुहोस्। परीक्षकको थप प्रश्नमा ठोस उदाहरणसहित जवाफ दिनुहोस्।',
        },
      },
      {
        teil: 3,
        title: 'Etwas aushandeln',
        cardType: 'calendar',
        prepMin: 0,
        speakMin: 6,
        modeLabel: {
          en: 'Calendar negotiation',
          ne: 'क्यालेन्डर मिलाउने',
        },
        directionsDe:
          'Sie möchten am Samstag gemeinsam mit Ihrem Partner oder Ihrer Partnerin ins Elektronikgeschäft gehen, um ein neues Radio für die WG-Küche zu kaufen. Finden Sie anhand Ihres Kalenders eine gemeinsame Zeit und einen Treffpunkt.',
        promptTitle: 'Ihr Kalender: Samstag – Gemeinsam ins Elektronikgeschäft',
        cards: [
          {
            head: '09:00 – 11:00 Uhr · Belegt',
            prompt: 'WG-Putzplan: Bad putzen & einkaufen',
            cue: 'Absagen: Tut mir leid, vormittags muss ich …',
          },
          {
            head: '11:30 – 13:30 Uhr · Belegt',
            prompt: 'Bücher in der Bibliothek abgeben & Mittagessen',
            cue: 'Absagen: Um 12 Uhr geht es nicht, weil …',
          },
          {
            head: '14:00 – 17:00 Uhr · FREI',
            prompt: 'Zeit für das Elektronikgeschäft in der Innenstadt',
            cue: 'Vorschlagen: Wie wäre es um 14:30 oder 15:00 Uhr?',
          },
          {
            head: 'Ab 17:30 Uhr · Belegt',
            prompt: 'WG-Kochabend mit Freunden',
            cue: 'Absagen: Ab 17:30 Uhr habe ich schon …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Wir wollen ja am Samstag das neue Küchenradio kaufen. Hast du morgens um 10 Uhr Zeit?',
            en: 'We want to buy the new kitchen radio on Saturday. Are you free at 10 in the morning?',
            ne: 'हामी शनिबार भान्साको नयाँ रेडियो किन्न जाने हो नि। के तिमी बिहान १० बजे खाली छौ?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Um 14 Uhr habe ich noch meinen Handykurs mit meinem Opa, aber ab 15 Uhr bin ich frei. Passt dir 15 Uhr direkt vor dem Elektronikmarkt am Marktplatz?',
            en: 'At 2 PM I still have my phone help session with my grandpa, but from 3 PM I am free. Does 3 PM right in front of the electronics store on the market square work for you?',
            ne: '२ बजे त हजुरबुवालाई फोन सिकाउने समय छ, तर ३ बजेदेखि खाली छु। मार्केट स्क्वायरको इलेक्ट्रोनिक्स पसलअगाडि ३ बजे मिल्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Jonas',
            gender: 'male',
            de: 'Hi Lakshmi! Wann gehen wir am Samstag ins Elektronikgeschäft, um das neue Küchenradio zu kaufen? Hast du um 10 Uhr Zeit?',
            marks: [['Hast du um 10 Uhr Zeit?', 'trap']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um 10 Uhr kann ich leider nicht, weil ich laut Putzplan das Bad putzen und einkaufen muss. Danach gebe ich noch Bücher in der Stadtbibliothek ab. Wie wäre es am Nachmittag um 14 Uhr?',
            marks: [
              ['um 10 Uhr kann ich leider nicht', 'answer'],
              ['weil ich laut Putzplan das Bad putzen und einkaufen muss.', 'clue'],
              ['Wie wäre es am Nachmittag um 14 Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Jonas',
            gender: 'male',
            de: 'Hm, um 14 Uhr helfe ich meinem Opa noch mit seinem neuen Handy. Aber ab 15 Uhr habe ich Zeit! Geht es bei dir um 15 Uhr?',
            marks: [
              ['um 14 Uhr helfe ich meinem Opa noch', 'trap'],
              ['ab 15 Uhr habe ich Zeit!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 15 Uhr passt super! Ich muss erst um 17:30 Uhr wieder in der WG sein, weil wir abends mit Freunden kochen. Dann haben wir genug Zeit zum Aussuchen.',
            marks: [
              ['15 Uhr passt super!', 'answer'],
              ['erst um 17:30 Uhr wieder in der WG sein', 'clue'],
            ],
          },
          {
            speaker: 'Jonas',
            gender: 'male',
            de: 'Perfekt! Wo sollen wir uns treffen? Direkt vor dem Haupteingang vom Elektronikmarkt am Marktplatz?',
            marks: [['vor dem Haupteingang vom Elektronikmarkt am Marktplatz?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, gern! Dann sehen wir uns am Samstag um 15 Uhr vor dem Elektronikmarkt. Bis dann!',
            marks: [['am Samstag um 15 Uhr vor dem Elektronikmarkt.', 'answer']],
          },
        ],
        examinerWatch: {
          en: 'Never agree to a busy time slot just to finish fast! Politely say no using the real calendar reason ("weil ich das Bad putzen muss"), propose your free window (14:00–17:00), react to your partner’s counter-offer, and close by repeating BOTH the final time and the meeting place.',
          ne: 'छिटो सिध्याउन व्यस्त समयमा कहिल्यै "Ja" नभन्नुहोस्! क्यालेन्डरको खास कारण ("weil ich das Bad putzen muss") दिएर विनम्र अस्वीकार गर्नुहोस्, आफ्नो खाली समय (१४:००–१७:००) प्रस्ताव गर्नुहोस् र अन्त्यमा समय र भेट्ने ठाउँ दुवै दोहोर्‍याएर पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_04
