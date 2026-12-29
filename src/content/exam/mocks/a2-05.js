// Goethe-Zertifikat A2 — Übungssatz 05 · Gesundheit & Arzt
// 100% original Goethe-calibrated A2 examination: 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_05 = {
  id: 'a2-05',
  level: 'a2',
  title: 'Übungssatz 05 · Gesundheit & Arzt',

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
          prompt: 'Wo findet der Rückenkurs heute statt?',
          options: [
            { key: 'a', label: 'a', text: 'Im großen Saal.' },
            { key: 'b', label: 'b', text: 'Im Garten.' },
            { key: 'c', label: 'c', text: 'In Raum 4.' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Anrufbeantworter (Praxis Dr. Hartmann)',
                gender: 'female',
                de: 'Guten Tag, hier ist die Hausarztpraxis Dr. Katrin Hartmann in Augsburg. Normalerweise sind wir am Donnerstag bis 18 Uhr für Sie da. Wegen einer Fortbildung für unser Team schließt die Praxis heute aber schon um 15 Uhr 30. Morgen am Freitag öffnen wir wieder ganz normal um 8 Uhr. In dringenden Fällen erreichen Sie den ärztlichen Bereitschaftsdienst unter 116 117.',
                marks: [
                  ['Normalerweise sind wir am Donnerstag bis 18 Uhr', 'trap'],
                  ['schließt die Praxis heute aber schon um 15 Uhr 30', 'answer'],
                  ['Morgen am Freitag öffnen wir wieder ganz normal um 8 Uhr', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Bis wann ist die Arztpraxis heute geöffnet?',
                options: [
                  { key: 'a', label: 'a', text: 'Bis 15 Uhr 30.' },
                  { key: 'b', label: 'b', text: 'Bis 18 Uhr.' },
                  { key: 'c', label: 'c', text: 'Bis 8 Uhr morgens.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausnahmezeit-Falle (Normalerweise … heute aber)',
                  en: 'Changed closing-time trap',
                  ne: 'सामान्य र आजको फरक समयको जाल',
                },
                evidence: 'Wegen einer Fortbildung für unser Team schließt die Praxis heute aber schon um 15 Uhr 30.',
                explain: {
                  en: '18:00 is the usual Thursday closing time ("Normalerweise"), and 8:00 is tomorrow’s opening time. Because of staff training, the clinic closes early today at 15:30 (a).',
                  ne: '१८ बजे बिहीबारको सामान्य बन्द हुने समय हो ("Normalerweise") र ८ बजे भोलि खुल्ने समय हो। टिमको तालिमले गर्दा आज क्लिनिक १५:३० मै बन्द हुन्छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Engel (Rathaus-Apotheke)',
                gender: 'male',
                de: 'Guten Tag, Frau Shrestha, hier spricht Herr Engel von der Rathaus-Apotheke. Ihr bestellter Hustensaft ist gerade angekommen! Ohne Rezept kostet die große Flasche normalerweise 18 Euro, und zuerst dachten wir, Ihre Zuzahlung beträgt 10 Euro. Mit Ihrem roten Rezept von Dr. Hartmann zahlen Sie aber nur 5 Euro. Sie können das Medikament heute noch bis 19 Uhr abholen.',
                marks: [
                  ['Ohne Rezept kostet die große Flasche normalerweise 18 Euro', 'trap'],
                  ['zuerst dachten wir, Ihre Zuzahlung beträgt 10 Euro', 'trap'],
                  ['Mit Ihrem roten Rezept von Dr. Hartmann zahlen Sie aber nur 5 Euro', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wie viel muss Frau Shrestha für den Hustensaft bezahlen?',
                options: [
                  { key: 'a', label: 'a', text: '18 Euro.' },
                  { key: 'b', label: 'b', text: '10 Euro.' },
                  { key: 'c', label: 'c', text: '5 Euro.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Preis-Korrektur-Falle (ohne Rezept / zuerst / aber nur)',
                  en: 'Three-price correction trap',
                  ne: 'तीनवटा मूल्यको जाल (प्रिस्क्रिप्सन छुट)',
                },
                evidence: 'Mit Ihrem roten Rezept von Dr. Hartmann zahlen Sie aber nur 5 Euro.',
                explain: {
                  en: '18 € is the price without a prescription, and 10 € was only their first guess ("zuerst dachten wir"). With Dr. Hartmann’s prescription, she pays only 5 € (c).',
                  ne: '१८ युरो प्रिस्क्रिप्सनबिनाको मूल्य हो र १० युरो सुरुको अनुमान मात्र थियो ("zuerst dachten wir")। डा. हार्टमानको प्रिस्क्रिप्सनसहित उनले जम्मा ५ युरो मात्र तिर्नुपर्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Radiomoderatorin (Radio Lech 94,2)',
                gender: 'female',
                de: 'Hier ist Radio Lech 94,2 mit einem wichtigen Tipp für alle Fans unseres Gesundheits-Podcasts „Fit im Alltag“! Normalerweise senden wir unsere Live-Folge am Samstag um 9 Uhr 30 aus dem Studio. Wegen des Augsburger Gesundheitstags startet die Sendung diese Woche erst am Sonntag um 11 Uhr direkt im Stadtpark. Ab 14 Uhr können Sie dort auch kostenlos Ihren Blutdruck messen lassen.',
                marks: [
                  ['Normalerweise senden wir unsere Live-Folge am Samstag um 9 Uhr 30', 'trap'],
                  ['startet die Sendung diese Woche erst am Sonntag um 11 Uhr', 'answer'],
                  ['Ab 14 Uhr können Sie dort auch kostenlos Ihren Blutdruck messen lassen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Wann startet die Sendung „Fit im Alltag“ diese Woche?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Samstag um 9 Uhr 30.' },
                  { key: 'b', label: 'b', text: 'Am Sonntag um 11 Uhr.' },
                  { key: 'c', label: 'c', text: 'Am Sonntag um 14 Uhr.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Sendezeit-Verschiebung-Falle',
                  en: 'Moved broadcast-time trap',
                  ne: 'प्रसारण समय सरेको जाल',
                },
                evidence: 'Wegen des Augsburger Gesundheitstags startet die Sendung diese Woche erst am Sonntag um 11 Uhr direkt im Stadtpark.',
                explain: {
                  en: 'Saturday 9:30 is the usual time, and Sunday 14:00 is for the free blood-pressure check. This week the show starts on Sunday at 11:00 (b).',
                  ne: 'शनिबार ९:३० सामान्य समय हो र आइतबार १४ बजे रक्तचाप जाँच्ने समय हो। यो हप्ता कार्यक्रम आइतबार ११ बजे सुरु हुन्छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Frau Moser (Zahnarztpraxis Dr. Albers)',
                gender: 'female',
                de: 'Hallo, hier ist Frau Moser aus der Zahnarztpraxis Dr. Albers. Ich rufe wegen Ihrer professionellen Zahnreinigung an. Eigentlich hatten wir den Termin für Dienstag um 10 Uhr 15 geplant, aber Herr Dr. Albers ist leider erkältet. Am Mittwoch ist unser Kalender komplett voll. Deshalb haben wir Ihren Termin auf Donnerstag um 16 Uhr verschoben. Bitte bringen Sie Ihre Gesundheitskarte mit!',
                marks: [
                  ['Eigentlich hatten wir den Termin für Dienstag um 10 Uhr 15 geplant', 'trap'],
                  ['Am Mittwoch ist unser Kalender komplett voll', 'trap'],
                  ['auf Donnerstag um 16 Uhr verschoben', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wann ist der neue Termin beim Zahnarzt?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Dienstag um 10 Uhr 15.' },
                  { key: 'b', label: 'b', text: 'Am Mittwoch um 16 Uhr.' },
                  { key: 'c', label: 'c', text: 'Am Donnerstag um 16 Uhr.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Terminwechsel-Falle (Eigentlich … verschoben)',
                  en: 'Rescheduled appointment trap',
                  ne: 'अपोइन्टमेन्ट सरेको जाल',
                },
                evidence: 'Deshalb haben wir Ihren Termin auf Donnerstag um 16 Uhr verschoben.',
                explain: {
                  en: 'Tuesday 10:15 was the old slot and Wednesday is fully booked. The dental clinic moved the appointment to Thursday at 16:00 (c).',
                  ne: 'मंगलबार १०:१५ पुरानो समय थियो र बुधबार पूरै भरिसकेको छ। डेन्टल क्लिनिकले अपोइन्टमेन्ट बिहीबार १६ बजे सारेको छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Durchsage im Gesundheitsbad',
                gender: 'male',
                de: 'Liebe Gäste, eine kurze Information für unseren Nachmittag im Gesundheitsbad! Die Sauna im zweiten Stock öffnet wie gewohnt um 15 Uhr. Wegen Reinigungsarbeiten im großen Becken findet die Wassergymnastik heute nicht in der großen Halle statt, sondern im warmen Therapiebecken im ersten Stock. Nach dem Training gibt es im Café im Erdgeschoss frischen Kräutertee.',
                marks: [
                  ['Sauna im zweiten Stock', 'trap'],
                  ['nicht in der großen Halle statt', 'trap'],
                  ['sondern im warmen Therapiebecken im ersten Stock', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Wo findet heute die Wassergymnastik statt?',
                options: [
                  { key: 'a', label: 'a', text: 'Im ersten Stock.' },
                  { key: 'b', label: 'b', text: 'In der großen Halle.' },
                  { key: 'c', label: 'c', text: 'Im zweiten Stock.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ortswechsel-Falle (nicht … sondern)',
                  en: 'Room-change trap ("nicht ... sondern")',
                  ne: 'ठाउँ बदलिएको जाल ("nicht … sondern")',
                },
                evidence: 'Wegen Reinigungsarbeiten im großen Becken findet die Wassergymnastik heute nicht in der großen Halle statt, sondern im warmen Therapiebecken im ersten Stock.',
                explain: {
                  en: 'The 2nd floor is the sauna, and the main hall is closed for cleaning ("nicht in der großen Halle"). Today’s water gymnastics takes place in the 1st-floor therapy pool (a).',
                  ne: 'दोस्रो तलामा साउना छ र ठूलो हल सफाइको कारणले बन्द छ ("nicht in der großen Halle")। आज वाटर जिम्न्यास्टिक्स पहिलो तलाको थेरापी पुलमा हुन्छ (a)।',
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
          'Sie hören ein Gespräch. Sie hören den Text einmal. Was machen die Freunde diese Woche für ihre Gesundheit? Wählen Sie für die Aufgaben 6 bis 10 die passende Aktivität a bis g (a: Zur Zahnkontrolle gehen, b: Rückentraining machen, c: Eine Impfung holen, d: Im Park joggen gehen, e: Medikamente in der Apotheke abholen, f: Einen Kochkurs für gesundes Essen besuchen, g: In die Sauna gehen). Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Lakshmi',
          options: [
            { key: 'a', label: 'a', text: 'Zur Zahnkontrolle gehen' },
            { key: 'b', label: 'b', text: 'Rückentraining machen' },
            { key: 'c', label: 'c', text: 'Eine Impfung holen' },
            { key: 'd', label: 'd', text: 'Im Park joggen gehen' },
            { key: 'e', label: 'e', text: 'Medikamente in der Apotheke abholen' },
            { key: 'f', label: 'f', text: 'Einen Kochkurs für gesundes Essen besuchen' },
            { key: 'g', label: 'g', text: 'In die Sauna gehen' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Sina',
                gender: 'female',
                de: 'Hi Felix! In unserer Lerngruppe machen ja gerade alle etwas für ihre Gesundheit. Lakshmi war gestern schon bei ihrer jährlichen Zahnkontrolle, und bei ihr war alles super!',
                marks: [
                  ['Lakshmi', 'clue'],
                  ['bei ihrer jährlichen Zahnkontrolle', 'clue'],
                ],
              },
              {
                speaker: 'Felix',
                gender: 'male',
                de: 'Ja, das finde ich richtig gut! Wir haben uns alle für diese Woche ein eigenes Ziel gesetzt.',
                marks: [],
              },
              {
                speaker: 'Sina',
                gender: 'female',
                de: 'Und was macht David? Geht er nicht jeden Freitag nach der Arbeit in die Sauna?',
                marks: [
                  ['was macht David?', 'clue'],
                  ['in die Sauna?', 'trap'],
                ],
              },
              {
                speaker: 'Felix',
                gender: 'male',
                de: 'Das wollte er eigentlich, aber die Sauna im Schwimmbad wird diese Woche repariert. Deshalb geht David jetzt jeden Morgen eine halbe Stunde im Park joggen.',
                marks: [
                  ['Sauna im Schwimmbad wird diese Woche repariert', 'trap'],
                  ['geht David jetzt jeden Morgen eine halbe Stunde im Park joggen', 'answer'],
                ],
              },
              {
                speaker: 'Sina',
                gender: 'female',
                de: 'Oh, sportlich! Und Mila? Macht sie immer noch ihr Rückentraining im Gesundheitszentrum?',
                marks: [
                  ['Und Mila?', 'clue'],
                  ['Rückentraining im Gesundheitszentrum?', 'trap'],
                ],
              },
              {
                speaker: 'Felix',
                gender: 'male',
                de: 'Nein, der Kurs ist schon letzten Monat zu Ende gegangen. Diese Woche geht Mila zu ihrer Hausärztin, um sich endlich eine Impfung zu holen.',
                marks: [
                  ['Kurs ist schon letzten Monat zu Ende gegangen', 'trap'],
                  ['um sich endlich eine Impfung zu holen', 'answer'],
                ],
              },
              {
                speaker: 'Sina',
                gender: 'female',
                de: 'Sehr vernünftig! Und was ist mit Oskar? Muss er nicht seine Augentropfen in der Apotheke abholen?',
                marks: [
                  ['mit Oskar?', 'clue'],
                  ['Augentropfen in der Apotheke abholen?', 'trap'],
                ],
              },
              {
                speaker: 'Felix',
                gender: 'male',
                de: 'Die Tropfen hat er schon letzte Woche geholt. Morgen Abend besucht Oskar im Familienzentrum einen Kochkurs für gesundes Essen, weil er weniger Fertiggerichte essen möchte.',
                marks: [
                  ['hat er schon letzte Woche geholt', 'trap'],
                  ['besucht Oskar im Familienzentrum einen Kochkurs für gesundes Essen', 'answer'],
                ],
              },
              {
                speaker: 'Sina',
                gender: 'female',
                de: 'Toll, vielleicht kocht er bald mal für uns! Und Yuki? Läuft sie vielleicht mit David im Park mit?',
                marks: [
                  ['Und Yuki?', 'clue'],
                  ['mit David im Park mit?', 'trap'],
                ],
              },
              {
                speaker: 'Felix',
                gender: 'male',
                de: 'Nein, beim Laufen tut ihr Knie schnell weh. Ihre Physiotherapeutin hat ihr geraten, stattdessen leichtes Rückentraining im Studio zu machen. Und Anika hat leider eine kleine Erkältung – sie muss heute noch Medikamente in der Apotheke abholen und sich dann ausruhen.',
                marks: [
                  ['beim Laufen tut ihr Knie schnell weh', 'trap'],
                  ['leichtes Rückentraining im Studio zu machen', 'answer'],
                  ['Anika', 'clue'],
                  ['Medikamente in der Apotheke abholen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Was macht David diese Woche?',
                options: [
                  { key: 'a', label: 'a', text: 'Zur Zahnkontrolle gehen' },
                  { key: 'b', label: 'b', text: 'Rückentraining machen' },
                  { key: 'c', label: 'c', text: 'Eine Impfung holen' },
                  { key: 'd', label: 'd', text: 'Im Park joggen gehen' },
                  { key: 'e', label: 'e', text: 'Medikamente in der Apotheke abholen' },
                  { key: 'f', label: 'f', text: 'Einen Kochkurs für gesundes Essen besuchen' },
                  { key: 'g', label: 'g', text: 'In die Sauna gehen' },
                ],
                answer: 'd',
                trapTag: {
                  de: 'Geschlossener-Ort-Falle (Sauna in Reparatur)',
                  en: 'Closed-venue switch trap',
                  ne: 'बन्द ठाउँले योजना बदलिने जाल',
                },
                evidence: 'Deshalb geht David jetzt jeden Morgen eine halbe Stunde im Park joggen.',
                explain: {
                  en: 'Sina asks about the sauna (g), but it is under repair this week. Instead, David jogs in the park every morning (d).',
                  ne: 'सिनाले साउना (g) बारे सोध्छिन्, तर यो हप्ता साउना मर्मतमा छ। त्यसैले डेभिड हरेक बिहान पार्कमा जगिङ जान्छन् (d)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Was macht Mila diese Woche?',
                options: [
                  { key: 'a', label: 'a', text: 'Zur Zahnkontrolle gehen' },
                  { key: 'b', label: 'b', text: 'Rückentraining machen' },
                  { key: 'c', label: 'c', text: 'Eine Impfung holen' },
                  { key: 'd', label: 'd', text: 'Im Park joggen gehen' },
                  { key: 'e', label: 'e', text: 'Medikamente in der Apotheke abholen' },
                  { key: 'f', label: 'f', text: 'Einen Kochkurs für gesundes Essen besuchen' },
                  { key: 'g', label: 'g', text: 'In die Sauna gehen' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Beendeter-Kurs-Falle (letzten Monat zu Ende)',
                  en: 'Ended-course trap',
                  ne: 'पहिल्यै सकिएको कोर्सको जाल',
                },
                evidence: 'Diese Woche geht Mila zu ihrer Hausärztin, um sich endlich eine Impfung zu holen.',
                explain: {
                  en: 'Mila’s back-training course (b) already ended last month. This week she goes to her family doctor to get vaccinated (c).',
                  ne: 'मिलाको ढाडको तालिम (b) अघिल्लो महिना नै सकिसक्यो। यो हप्ता उनी आफ्नो डाक्टरकहाँ खोप लगाउन जान्छिन् (c)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Was macht Oskar diese Woche?',
                options: [
                  { key: 'a', label: 'a', text: 'Zur Zahnkontrolle gehen' },
                  { key: 'b', label: 'b', text: 'Rückentraining machen' },
                  { key: 'c', label: 'c', text: 'Eine Impfung holen' },
                  { key: 'd', label: 'd', text: 'Im Park joggen gehen' },
                  { key: 'e', label: 'e', text: 'Medikamente in der Apotheke abholen' },
                  { key: 'f', label: 'f', text: 'Einen Kochkurs für gesundes Essen besuchen' },
                  { key: 'g', label: 'g', text: 'In die Sauna gehen' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Schon-erledigt-Falle (letzte Woche schon geholt)',
                  en: 'Already-done task trap',
                  ne: 'अघिल्लो हप्ता नै सकिएको कामको जाल',
                },
                evidence: 'Morgen Abend besucht Oskar im Familienzentrum einen Kochkurs für gesundes Essen, weil er weniger Fertiggerichte essen möchte.',
                explain: {
                  en: 'He already picked up his eye drops last week (ruling out e). Tomorrow evening Oskar attends a healthy-cooking course (f).',
                  ne: 'आँखाको औषधि त उनले अघिल्लो हप्ता नै ल्याइसके (e गलत)। भोलि साँझ ओस्कार स्वस्थ खाना पकाउने कोर्समा जान्छन् (f)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Was macht Yuki diese Woche?',
                options: [
                  { key: 'a', label: 'a', text: 'Zur Zahnkontrolle gehen' },
                  { key: 'b', label: 'b', text: 'Rückentraining machen' },
                  { key: 'c', label: 'c', text: 'Eine Impfung holen' },
                  { key: 'd', label: 'd', text: 'Im Park joggen gehen' },
                  { key: 'e', label: 'e', text: 'Medikamente in der Apotheke abholen' },
                  { key: 'f', label: 'f', text: 'Einen Kochkurs für gesundes Essen besuchen' },
                  { key: 'g', label: 'g', text: 'In die Sauna gehen' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Stattdessen-Wechsel-Falle',
                  en: 'Health-reason switch trap ("stattdessen")',
                  ne: 'स्वास्थ्य कारणले बदलिएको काम ("stattdessen")',
                },
                evidence: 'Ihre Physiotherapeutin hat ihr geraten, stattdessen leichtes Rückentraining im Studio zu machen.',
                explain: {
                  en: 'Running hurts Yuki’s knee (ruling out d). Her physiotherapist advised gentle back training at the studio instead (b).',
                  ne: 'दौडिँदा युकीको घुँडा दुख्छ (d गलत)। फिजियोथेरापिस्टको सल्लाहमा उनी स्टुडियोमा हल्का ढाडको तालिम गर्छिन् (b)।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Was macht Anika diese Woche?',
                options: [
                  { key: 'a', label: 'a', text: 'Zur Zahnkontrolle gehen' },
                  { key: 'b', label: 'b', text: 'Rückentraining machen' },
                  { key: 'c', label: 'c', text: 'Eine Impfung holen' },
                  { key: 'd', label: 'd', text: 'Im Park joggen gehen' },
                  { key: 'e', label: 'e', text: 'Medikamente in der Apotheke abholen' },
                  { key: 'f', label: 'f', text: 'Einen Kochkurs für gesundes Essen besuchen' },
                  { key: 'g', label: 'g', text: 'In die Sauna gehen' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Schluss-Zusatz-Falle',
                  en: 'Final-sentence addition trap',
                  ne: 'अन्तिम वाक्यमा जोडिने कामको जाल',
                },
                evidence: 'Und Anika hat leider eine kleine Erkältung – sie muss heute noch Medikamente in der Apotheke abholen und sich dann ausruhen.',
                explain: {
                  en: 'At the very end of the conversation, Felix mentions Anika has a cold and needs to pick up medicine at the pharmacy today (e).',
                  ne: 'कुराकानीको अन्त्यमा फेलिक्सले अनिकालाई रुघाखोकी लागेको र उनले आज फार्मेसीबाट औषधि लिनुपर्ने कुरा बताउँछन् (e)।',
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
                speaker: 'Herr Scholz',
                gender: 'male',
                de: 'Guten Tag! Ich möchte dieses Rezept für meine Magentabletten einlösen.',
                marks: [],
              },
              {
                speaker: 'Apothekerin',
                gender: 'female',
                de: 'Gern, Herr Scholz, hier ist Ihre Packung. Haben Sie noch Fragen zur Einnahme?',
                marks: [],
              },
              {
                speaker: 'Herr Scholz',
                gender: 'male',
                de: 'Ja, bitte! Soll ich die Tablette am besten morgens vor dem Frühstück nehmen?',
                marks: [['morgens vor dem Frühstück', 'trap']],
              },
              {
                speaker: 'Apothekerin',
                gender: 'female',
                de: 'Auf keinen Fall auf leeren Magen! Das verträgt Ihr Magen nicht gut. Und abends vor dem Schlafen wirken sie zu langsam. Nehmen Sie bitte eine Tablette mittags direkt nach dem Essen mit einem großen Glas Wasser.',
                marks: [
                  ['Auf keinen Fall auf leeren Magen!', 'clue'],
                  ['abends vor dem Schlafen wirken sie zu langsam', 'trap'],
                  ['eine Tablette mittags direkt nach dem Essen', 'answer'],
                ],
              },
              {
                speaker: 'Herr Scholz',
                gender: 'male',
                de: 'Alles klar, mittags nach dem Essen. Vielen Dank für den Hinweis!',
                marks: [['mittags nach dem Essen', 'answer']],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wann soll Herr Scholz die Tablette nehmen?',
                options: [
                  { key: 'a', label: 'a', text: 'Morgens vor dem Frühstück.' },
                  { key: 'b', label: 'b', text: 'Mittags nach dem Essen.' },
                  { key: 'c', label: 'c', text: 'Abends vor dem Schlafen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Einnahme-Ausschluss-Falle („Auf keinen Fall …“)',
                  en: 'Dosage-warning trap ("Auf keinen Fall ...")',
                  ne: 'औषधि खाने गलत समय काटिने जाल',
                },
                evidence: 'Nehmen Sie bitte eine Tablette mittags direkt nach dem Essen mit einem großen Glas Wasser.',
                explain: {
                  en: 'The pharmacist warns against taking it on an empty stomach in the morning (a) and says bedtime is too slow (c). He should take it right after lunch (b).',
                  ne: 'फार्मासिस्टले बिहान खाली पेटमा नखान भन्छिन् (a गलत) र राति सुत्ने बेला ढिलो काम गर्छ भन्छिन् (c गलत)। दिउँसो खाना खाएपछि तुरुन्तै खानुपर्छ (b सही)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Ärztin',
                gender: 'female',
                de: 'Guten Tag, Herr Moritz! Was fehlt Ihnen denn heute?',
                marks: [],
              },
              {
                speaker: 'Herr Moritz',
                gender: 'male',
                de: 'Ich habe seit gestern starke Halsschmerzen, Husten und ein bisschen Fieber. Brauche ich jetzt Antibiotika? Oder muss ich sogar ins Krankenhaus?',
                marks: [
                  ['Brauche ich jetzt Antibiotika?', 'trap'],
                  ['ins Krankenhaus?', 'trap'],
                ],
              },
              {
                speaker: 'Ärztin',
                gender: 'female',
                de: 'Keine Sorge, Ihre Lunge klingt völlig frei. Es ist nur eine normale Erkältung – dafür helfen Antibiotika nicht, und ins Krankenhaus müssen Sie natürlich auch nicht.',
                marks: [
                  ['dafür helfen Antibiotika nicht', 'clue'],
                  ['ins Krankenhaus müssen Sie natürlich auch nicht', 'clue'],
                ],
              },
              {
                speaker: 'Herr Moritz',
                gender: 'male',
                de: 'Zum Glück! Und was soll ich jetzt machen?',
                marks: [],
              },
              {
                speaker: 'Ärztin',
                gender: 'female',
                de: 'Ich schreibe Sie für drei Tage krank. Bleiben Sie zu Hause im Bett, trinken Sie warmen Tee und ruhen Sie sich gut aus.',
                marks: [['Bleiben Sie zu Hause im Bett, trinken Sie warmen Tee und ruhen Sie sich gut aus.', 'answer']],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was empfiehlt die Ärztin Herrn Moritz?',
                options: [
                  { key: 'a', label: 'a', text: 'Drei Tage zu Hause ausruhen.' },
                  { key: 'b', label: 'b', text: 'Sofort Antibiotika nehmen.' },
                  { key: 'c', label: 'c', text: 'Zur Kontrolle ins Krankenhaus fahren.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Doppelte-Verneinung-Falle (nicht … auch nicht)',
                  en: 'Double-rejection trap',
                  ne: 'दुईवटा विकल्प अस्वीकार हुने जाल',
                },
                evidence: 'Ich schreibe Sie für drei Tage krank. Bleiben Sie zu Hause im Bett, trinken Sie warmen Tee und ruhen Sie sich gut aus.',
                explain: {
                  en: 'The doctor rules out both antibiotics (b) and the hospital (c). She gives him three days off to rest at home with warm tea (a).',
                  ne: 'डाक्टरले एन्टिबायोटिक (b) र अस्पताल (c) दुवै नचाहिने बताउँछिन्। उनले ३ दिन बिदा लेखेर घरमै तातो चिया पिउँदै आराम गर्न भन्छिन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Nele',
                gender: 'female',
                de: 'Sag mal Jan, du sitzt den ganzen Tag im Büro. Machst du nach der Arbeit eigentlich noch Sport? Vielleicht im Fitnessstudio?',
                marks: [['im Fitnessstudio?', 'trap']],
              },
              {
                speaker: 'Jan',
                gender: 'male',
                de: 'Im Fitnessstudio war ich letztes Jahr, aber der Vertrag war mir einfach zu teuer. Dann wollte ich jeden Abend Fahrrad fahren, doch mein Rad hat seit Wochen einen kaputten Reifen.',
                marks: [
                  ['Vertrag war mir einfach zu teuer', 'clue'],
                  ['Fahrrad fahren', 'trap'],
                  ['einen kaputten Reifen', 'clue'],
                ],
              },
              {
                speaker: 'Nele',
                gender: 'female',
                de: 'Ach schade! Und jetzt machst du gar nichts mehr?',
                marks: [],
              },
              {
                speaker: 'Jan',
                gender: 'male',
                de: 'Doch! Direkt neben meiner Wohnung liegt das Hallenbad. Jetzt gehe ich jeden Mittwochabend schwimmen – das tut meinem Rücken total gut.',
                marks: [['gehe ich jeden Mittwochabend schwimmen', 'answer']],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welchen Sport macht Jan jetzt regelmäßig?',
                options: [
                  { key: 'a', label: 'a', text: 'Krafttraining im Fitnessstudio.' },
                  { key: 'b', label: 'b', text: 'Fahrradfahren im Park.' },
                  { key: 'c', label: 'c', text: 'Schwimmen im Hallenbad.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Vergangenheit-vs.-Jetzt-Falle',
                  en: 'Past vs. current habit trap',
                  ne: 'पहिला र अहिलेको बानीको जाल',
                },
                evidence: 'Direkt neben meiner Wohnung liegt das Hallenbad. Jetzt gehe ich jeden Mittwochabend schwimmen',
                explain: {
                  en: 'The gym was last year and too costly (a), and his bike tire is broken (b). Now he goes swimming at the indoor pool every Wednesday evening (c).',
                  ne: 'जिम पोहोरको कुरा हो र महँगो थियो (a), अनि साइकलको टायर पन्चर छ (b)। अहिले उनी हरेक बुधबार साँझ इन्डोर पुलमा पौडी खेल्न जान्छन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Empfangsmitarbeiterin',
                gender: 'female',
                de: 'Guten Morgen, Frau Shrestha! Schön, dass Sie pünktlich zu Ihrer Impfung da sind. Darf ich kurz Ihre Gesundheitskarte haben?',
                marks: [['Gesundheitskarte', 'trap']],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ja, natürlich! Hier ist meine Gesundheitskarte, und meinen Ausweis habe ich sicherheitshalber auch dabei.',
                marks: [
                  ['Hier ist meine Gesundheitskarte', 'clue'],
                  ['meinen Ausweis habe ich sicherheitshalber auch dabei', 'trap'],
                ],
              },
              {
                speaker: 'Empfangsmitarbeiterin',
                gender: 'female',
                de: 'Super, danke! Und haben Sie auch Ihren gelben Impfpass mitgebracht?',
                marks: [['Ihren gelben Impfpass', 'clue']],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh nein! Der gelbe Impfpass liegt noch auf meinem Schreibtisch zu Hause. Tut mir leid, den habe ich wirklich vergessen!',
                marks: [['Der gelbe Impfpass liegt noch auf meinem Schreibtisch zu Hause.', 'answer']],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Was hat Lakshmi heute zu Hause vergessen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ihren Ausweis.' },
                  { key: 'b', label: 'b', text: 'Ihren Impfpass.' },
                  { key: 'c', label: 'c', text: 'Ihre Gesundheitskarte.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Dabei-vs.-Vergessen-Falle',
                  en: 'Brought vs. forgotten document trap',
                  ne: 'ल्याएको र घरमा छुटेको कागजातको जाल',
                },
                evidence: 'Der gelbe Impfpass liegt noch auf meinem Schreibtisch zu Hause. Tut mir leid, den habe ich wirklich vergessen!',
                explain: {
                  en: 'Lakshmi brought both her health insurance card (c) and her ID (a). What she left on her desk at home is her yellow vaccination booklet ("Impfpass", b).',
                  ne: 'लक्ष्मीले हेल्थ कार्ड (c) र परिचयपत्र (a) दुवै बोकेकी छिन्। घरको टेबलमा छुटेको चाहिँ पहेंलो खोप कार्ड ("Impfpass") हो (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Verkäufer',
                gender: 'male',
                de: 'Guten Tag! Wie kann ich Ihnen helfen?',
                marks: [],
              },
              {
                speaker: 'Frau Seifert',
                gender: 'female',
                de: 'Ich schlafe in letzter Zeit abends schlecht ein und suche etwas Natürliches zur Entspannung.',
                marks: [],
              },
              {
                speaker: 'Verkäufer',
                gender: 'male',
                de: 'Wir haben sehr guten grünen Tee aus Bio-Anbau, oder möchten Sie lieber pflanzliche Schlaftabletten probieren?',
                marks: [
                  ['grünen Tee', 'trap'],
                  ['pflanzliche Schlaftabletten', 'trap'],
                ],
              },
              {
                speaker: 'Frau Seifert',
                gender: 'female',
                de: 'Oh, grüner Tee macht mich abends eher wach, und Tabletten möchte ich gar nicht nehmen. Haben Sie einen ruhigen Kräutertee?',
                marks: [
                  ['grüner Tee macht mich abends eher wach', 'clue'],
                  ['Tabletten möchte ich gar nicht nehmen', 'clue'],
                ],
              },
              {
                speaker: 'Verkäufer',
                gender: 'male',
                de: 'Natürlich! Unser Kamillentee mit Lavendel ist perfekt für den Abend.',
                marks: [['Kamillentee mit Lavendel', 'clue']],
              },
              {
                speaker: 'Frau Seifert',
                gender: 'female',
                de: 'Das klingt wunderbar! Dann nehme ich gleich zwei Packungen von dem Kamillentee mit Lavendel.',
                marks: [['nehme ich gleich zwei Packungen von dem Kamillentee mit Lavendel.', 'answer']],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was kauft Frau Seifert im Laden?',
                options: [
                  { key: 'a', label: 'a', text: 'Kamillentee mit Lavendel.' },
                  { key: 'b', label: 'b', text: 'Grünen Tee.' },
                  { key: 'c', label: 'c', text: 'Schlaftabletten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Drei-Produkte-Auswahl-Falle',
                  en: 'Final-choice trap (all 3 named)',
                  ne: 'तीनवटा सामानमध्ये अन्तिम छनोटको जाल',
                },
                evidence: 'Dann nehme ich gleich zwei Packungen von dem Kamillentee mit Lavendel.',
                explain: {
                  en: 'Green tea keeps her awake (b) and she refuses tablets (c). In the final turn she buys two boxes of chamomile-lavender tea (a).',
                  ne: 'ग्रिन टीले उनलाई निद्रा भगाउँछ (b) र ट्याब्लेट उनी खान चाहन्नन् (c)। अन्तिममा उनले क्यामोमाइल र लाभेन्डरको चिया दुई प्याकेट किन्छिन् (a)।',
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
          prompt: 'Dr. Farid Haddad macht einen Podcast über Gesundheit.',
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
                speaker: 'Moderatorin (Anja Krüger)',
                gender: 'female',
                de: 'Willkommen bei Radio Lech! Unser Gast heute ist Dr. Farid Haddad. Sie kennen ihn vielleicht aus dem beliebten Gesundheits-Podcast „Gesund durch den Tag“. Herr Dr. Haddad, arbeiten Sie neben dem Podcast eigentlich noch in einem großen Krankenhaus?',
                marks: [['noch in einem großen Krankenhaus?', 'trap']],
              },
              {
                speaker: 'Dr. Farid Haddad',
                gender: 'male',
                de: 'Hallo Frau Krüger, vielen Dank für die Einladung! Früher habe ich zehn Jahre in einer großen Klinik gearbeitet. Seit drei Jahren habe ich aber meine eigene kleine Praxis für Physiotherapie hier in Augsburg, und das gefällt mir viel besser.',
                marks: [
                  ['Früher habe ich zehn Jahre in einer großen Klinik gearbeitet.', 'trap'],
                  ['Seit drei Jahren habe ich aber meine eigene kleine Praxis für Physiotherapie', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Krüger)',
                gender: 'female',
                de: 'Viele Berufstätige und Studierende hören Ihren Podcast regelmäßig. Wie lange dauert denn eine Folge ungefähr?',
                marks: [['Wie lange dauert denn eine Folge', 'clue']],
              },
              {
                speaker: 'Dr. Farid Haddad',
                gender: 'male',
                de: 'Wir wissen, dass die meisten Leute im Alltag wenig Zeit haben. Deshalb dauert eine Folge bei uns meistens genau fünfzehn Minuten – perfekt für den Weg zur Arbeit im Bus oder für eine kurze Pause am Nachmittag.',
                marks: [['dauert eine Folge bei uns meistens genau fünfzehn Minuten', 'answer']],
              },
              {
                speaker: 'Moderatorin (Anja Krüger)',
                gender: 'female',
                de: 'Sie zeigen in Ihren Folgen auch oft Bewegungsübungen für den Rücken. Müssen sich die Hörer dafür teure Sportgeräte für zu Hause kaufen?',
                marks: [['teure Sportgeräte für zu Hause kaufen?', 'trap']],
              },
              {
                speaker: 'Dr. Farid Haddad',
                gender: 'male',
                de: 'Überhaupt nicht! Für alle unsere Übungen braucht man keine Sportgeräte und kein teures Material. Ein normaler Stuhl oder eine weiche Decke auf dem Boden reicht völlig aus.',
                marks: [
                  ['Überhaupt nicht!', 'clue'],
                  ['braucht man keine Sportgeräte und kein teures Material.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Krüger)',
                gender: 'female',
                de: 'Woher bekommen Sie eigentlich jede Woche die neuen Themen für Ihre Sendung?',
                marks: [],
              },
              {
                speaker: 'Dr. Farid Haddad',
                gender: 'male',
                de: 'Zum großen Teil direkt von unserem Publikum! Unsere Hörerinnen und Hörer können uns per E-Mail oder Sprachnachricht ihre eigenen Fragen zur Gesundheit schicken, zum Beispiel zu Kopfschmerzen oder gesundem Schlaf, und wir sprechen in der nächsten Folge darüber.',
                marks: [['können uns per E-Mail oder Sprachnachricht ihre eigenen Fragen zur Gesundheit schicken', 'answer']],
              },
              {
                speaker: 'Moderatorin (Anja Krüger)',
                gender: 'female',
                de: 'Zum Schluss noch ein schneller Tipp für guten Schlaf: Hilft es, wenn man spät am Abend noch einmal intensiv Sport macht, um müde zu werden?',
                marks: [['spät am Abend noch einmal intensiv Sport macht', 'trap']],
              },
              {
                speaker: 'Dr. Farid Haddad',
                gender: 'male',
                de: 'Davon rate ich eher ab! Kurz vor dem Schlafen sollte man keinen harten Sport mehr treiben, weil der Körper danach noch lange zu wach ist. Viel besser für eine ruhige Nacht ist ein gemütlicher Spaziergang nach dem Abendessen oder Sport am Morgen.',
                marks: [
                  ['Davon rate ich eher ab!', 'clue'],
                  ['Kurz vor dem Schlafen sollte man keinen harten Sport mehr treiben', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Dr. Haddad arbeitet heute noch jeden Tag in einem großen Krankenhaus.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Früher-vs.-Heute-Falle',
                  en: 'Past vs. present job trap',
                  ne: 'पहिला र अहिलेको कामको फरक जाल',
                },
                evidence: 'Früher habe ich zehn Jahre in einer großen Klinik gearbeitet. Seit drei Jahren habe ich aber meine eigene kleine Praxis für Physiotherapie hier in Augsburg',
                explain: {
                  en: 'He worked at a big hospital in the past ("Früher"), but for the last three years he has run his own small physiotherapy practice -> Falsch.',
                  ne: 'उनी पहिला ठूलो अस्पतालमा काम गर्थे ("Früher"), तर तीन वर्षदेखि उनको आफ्नै सानो फिजियोथेरापी क्लिनिक छ, त्यसैले Falsch हो।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Eine Folge von seinem Podcast dauert meistens ungefähr eine Viertelstunde.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zeit-Paraphrase (fünfzehn Minuten = eine Viertelstunde)',
                  en: 'Time paraphrase ("fünfzehn Minuten" = quarter hour)',
                  ne: 'समयको समानार्थी रूप (१५ मिनेट = एक चौथाइ घण्टा)',
                },
                evidence: 'Deshalb dauert eine Folge bei uns meistens genau fünfzehn Minuten',
                explain: {
                  en: 'He says each episode usually lasts fifteen minutes ("fünfzehn Minuten"), which equals a quarter of an hour ("eine Viertelstunde") -> Richtig.',
                  ne: 'उनले एउटा भाग प्राय: पन्ध्र मिनेटको हुन्छ भनेका छन् ("fünfzehn Minuten" = "eine Viertelstunde"), त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Man muss für die Übungen im Podcast teure Sportgeräte kaufen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Klare-Verneinung-Falle („Überhaupt nicht!“)',
                  en: 'Direct-negation trap ("Überhaupt nicht!")',
                  ne: 'सीधा अस्वीकारको जाल ("Überhaupt nicht!")',
                },
                evidence: 'Für alle unsere Übungen braucht man keine Sportgeräte und kein teures Material.',
                explain: {
                  en: 'He strongly rejects buying equipment ("Überhaupt nicht! ... braucht man keine Sportgeräte") — a simple chair or blanket is enough -> Falsch.',
                  ne: 'उनले खेलकुदका सामान नचाहिने ("keine Sportgeräte") र सामान्य कुर्सी वा कम्बल नै काफी हुने बताए, त्यसैले Falsch हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Hörerinnen und Hörer können eigene Fragen zur Gesundheit an den Podcast schicken.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Direkte-Bestätigung',
                  en: 'Direct confirmation match',
                  ne: 'सीधा मिल्ने जानकारी',
                },
                evidence: 'Unsere Hörerinnen und Hörer können uns per E-Mail oder Sprachnachricht ihre eigenen Fragen zur Gesundheit schicken',
                explain: {
                  en: 'Listeners can send in their own health questions by email or voice message to be answered in the next episode -> Richtig.',
                  ne: 'श्रोताहरूले इमेल वा भ्वाइस म्यासेजबाट स्वास्थ्यसम्बन्धी आफ्ना प्रश्न पठाउन सक्छन्, त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Dr. Haddad empfiehlt, erst spät am Abend intensiv Sport zu machen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gegenteil-Falle („Davon rate ich eher ab!“)',
                  en: 'Opposite-advice trap ("Davon rate ich eher ab!")',
                  ne: 'विपरीत सल्लाहको जाल',
                },
                evidence: 'Kurz vor dem Schlafen sollte man keinen harten Sport mehr treiben, weil der Körper danach noch lange zu wach ist.',
                explain: {
                  en: 'He advises against hard workouts late at night ("keinen harten Sport mehr") because they keep the body awake; he recommends an easy walk or morning exercise instead -> Falsch.',
                  ne: 'उनले सुत्नुअघि कडा व्यायाम नगर्न ("keinen harten Sport mehr") सल्लाह दिन्छन् किनभने त्यसले शरीरलाई धेरै बेर जागा राख्छ; बरु साँझ हल्का हिँड्ने वा बिहान व्यायाम गर्ने भन्छन्, त्यसैले Falsch हो।',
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
          prompt: 'Worüber schreibt Lakshmi in ihrem Blogbeitrag?',
          options: [
            { key: 'a', label: 'a', text: 'Über ihren Urlaub in den Bergen.' },
            { key: 'b', label: 'b', text: 'Über ihre Erfahrungen mit Gesundheit und Arztbesuchen.' },
            { key: 'c', label: 'c', text: 'Über ein neues Café in Augsburg.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Endlich schmerzfrei sitzen: Wie ein Gesundheitspodcast meinen Alltag verändert hat',
            subhead: 'Gesundheitsblog „Augsburg Aktiv“ · Erfahrungsbericht von Lakshmi Shrestha · 9. März',
            paragraphs: [
              {
                de: 'Als ich vor einem Jahr mit meinem Deutschkurs und meinem Nebenjob im Café in Augsburg angefangen habe, saß ich abends oft stundenlang am Schreibtisch. Schon nach zwei Monaten bekam ich starke Nacken- und Rückenschmerzen. Meine Freundin Sina wollte mich in ihr großes Fitnessstudio mitnehmen, aber ein Vertrag dort war für mein Budget als Studentin einfach zu teuer. Stattdessen habe ich im Internet einen kostenlosen deutschen Gesundheitspodcast entdeckt.',
                marks: [
                  ['starke Nacken- und Rückenschmerzen', 'clue'],
                  ['war für mein Budget als Studentin einfach zu teuer', 'answer'],
                  ['einen kostenlosen deutschen Gesundheitspodcast', 'clue'],
                ],
              },
              {
                de: 'In der ersten Woche habe ich die Folgen morgens auf dem Weg zum Kurs in der Straßenbahn gehört. Dort konnte ich die Dehnübungen aber natürlich nicht direkt mitmachen. Deshalb höre ich den Podcast jetzt jeden Morgen um sieben Uhr in meinem Zimmer vor dem Frühstück und turne zehn Minuten lang sofort mit. Nebenbei lerne ich auch noch viele nützliche deutsche Wörter über den Körper und die Gesundheit.',
                marks: [
                  ['auf dem Weg zum Kurs in der Straßenbahn gehört', 'trap'],
                  ['jeden Morgen um sieben Uhr in meinem Zimmer vor dem Frühstück und turne zehn Minuten lang sofort mit', 'answer'],
                ],
              },
              {
                de: 'Letzten Monat hatte ich zum ersten Mal in Deutschland eine starke Erkältung mit hohem Fieber und musste zu einer Hausärztin gehen. Vor dem Besuch war ich ziemlich nervös, weil ich Angst hatte, meine Beschwerden auf Deutsch nicht gut genug erklären zu können. Eine Freundin konnte leider nicht mitkommen. Deshalb habe ich mir vor dem Termin drei kurze Sätze auf einen Zettel geschrieben. Die Ärztin war sehr geduldig und sprach langsam, sodass ich alles prima verstanden habe.',
                marks: [
                  ['Eine Freundin konnte leider nicht mitkommen', 'trap'],
                  ['habe ich mir vor dem Termin drei kurze Sätze auf einen Zettel geschrieben', 'answer'],
                ],
              },
              {
                de: 'Mit meinem Rezept bin ich danach direkt in die Apotheke nebenan gegangen. Weil ich bei den ganzen Fachwörtern auf dem Beipackzettel unsicher war, hat mir der freundliche Apotheker die genauen Einnahmezeiten einfach mit einem dicken Stift auf die Packung geschrieben: eine Tablette morgens, eine abends. Außerdem erinnerte er mich daran, viel stilles Wasser zu trinken und ein paar Tage auf Kaffee zu verzichten.',
                marks: [
                  ['hat mir der freundliche Apotheker die genauen Einnahmezeiten einfach mit einem dicken Stift auf die Packung geschrieben', 'answer'],
                  ['viel stilles Wasser zu trinken', 'clue'],
                ],
              },
              {
                de: 'Heute geht es meinem Rücken schon viel besser, und beim Lernen mache ich jede Stunde eine kurze Pause von fünf Minuten, um kurz aufzustehen. Mein wichtigster Tipp für alle, die neu nach Deutschland ziehen: Suchen Sie sich schon eine feste Hausarztpraxis in der Nähe, solange Sie noch gesund sind! Wenn man erst mit 39 Grad Fieber im Bett liegt, ist die Suche viel anstrengender.',
                marks: [
                  ['Suchen Sie sich schon eine feste Hausarztpraxis in der Nähe, solange Sie noch gesund sind!', 'answer'],
                  ['erst mit 39 Grad Fieber im Bett liegt', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Warum hat Lakshmi keinen Vertrag im Fitnessstudio gemacht?',
            options: [
              { key: 'a', label: 'a', text: 'Sie hatte abends keine Zeit für Sport.' },
              { key: 'b', label: 'b', text: 'Das Fitnessstudio war ihr zu teuer.' },
              { key: 'c', label: 'c', text: 'Ihre Freundin Sina wollte nicht mitkommen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Grund-und-Kontrast-Falle',
              en: 'Budget-reason match',
              ne: 'बजेटको कारण चिन्ने प्रश्न',
            },
            evidence: 'aber ein Vertrag dort war für mein Budget als Studentin einfach zu teuer.',
            explain: {
              en: 'Sina actually invited her along (ruling out c), and the text mentions money, not lack of evening time: the gym contract was too expensive for her student budget (b).',
              ne: 'सिनाले त उनलाई सँगै जान बोलाएकी थिइन् (c गलत)। विद्यार्थीको बजेटको लागि जिमको सदस्यता धेरै महँगो भएकाले ("zu teuer") उनले ज्वाइन गरिनन् (b सही)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Wann macht Lakshmi jetzt die Übungen aus dem Podcast?',
            options: [
              { key: 'a', label: 'a', text: 'Morgens vor dem Frühstück in ihrem Zimmer.' },
              { key: 'b', label: 'b', text: 'Auf dem Weg zum Kurs in der Straßenbahn.' },
              { key: 'c', label: 'c', text: 'Abends direkt nach der Arbeit im Café.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Erste-Woche-vs.-Jetzt-Falle',
              en: 'First-week vs. now trap',
              ne: 'पहिलो हप्ता र अहिलेको फरक जाल',
            },
            evidence: 'Deshalb höre ich den Podcast jetzt jeden Morgen um sieben Uhr in meinem Zimmer vor dem Frühstück und turne zehn Minuten lang sofort mit.',
            explain: {
              en: 'She only listened on the tram during the first week and could not stretch there (ruling out b). Now she does the exercises in her room at 7:00 before breakfast (a).',
              ne: 'पहिलो हप्ता मात्र ट्राममा सुन्थिन् र त्यहाँ व्यायाम गर्न मिल्दैनथ्यो (b गलत)। अहिले उनी हरेक बिहान ७ बजे नास्ताअघि आफ्नै कोठामा व्यायाम गर्छिन् (a सही)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Wie hat sich Lakshmi auf ihren ersten Arztbesuch vorbereitet?',
            options: [
              { key: 'a', label: 'a', text: 'Sie hat eine Freundin als Übersetzerin mitgenommen.' },
              { key: 'b', label: 'b', text: 'Sie hat vorher in der Apotheke nachgefragt.' },
              { key: 'c', label: 'c', text: 'Sie hat sich vor dem Termin kurze Sätze aufgeschrieben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Abgelehnte-Hilfe-Falle (Freundin konnte nicht)',
              en: 'Unavailable-friend trap',
              ne: 'साथी जान नपाएको र वैकल्पिक उपायको जाल',
            },
            evidence: 'Deshalb habe ich mir vor dem Termin drei kurze Sätze auf einen Zettel geschrieben.',
            explain: {
              en: 'Her friend could not come with her (ruling out a), and she went to the pharmacy after the doctor (ruling out b). Before the visit she wrote three short sentences on a note (c).',
              ne: 'उनकी साथी सँगै जान पाइनन् (a गलत) र फार्मेसी त डाक्टर भेटेपछि गएकी हुन् (b गलत)। अपोइन्टमेन्टअघि उनले कागजमा ३ छोटा वाक्य लेखेर तयारी गरिन् (c सही)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Wie hat der Apotheker Lakshmi geholfen?',
            options: [
              { key: 'a', label: 'a', text: 'Er hat ihr das Medikament nach Hause gebracht.' },
              { key: 'b', label: 'b', text: 'Er hat die Einnahmezeiten auf die Packung geschrieben.' },
              { key: 'c', label: 'c', text: 'Er hat für sie einen neuen Termin bei der Ärztin gemacht.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Detail-Suche-Falle',
              en: 'Direct action detail check',
              ne: 'स्पष्ट काम पत्ता लगाउने जाँच',
            },
            evidence: 'hat mir der freundliche Apotheker die genauen Einnahmezeiten einfach mit einem dicken Stift auf die Packung geschrieben',
            explain: {
              en: 'Because she felt unsure about the leaflet’s medical terms, the pharmacist wrote the exact intake times onto the box with a thick marker (b).',
              ne: 'औषधिको कागजका कठिन शब्दले अलमल भएकाले फार्मासिस्टले खाने समय बाक्लो कलमले बट्टामा लेखिदिए (b सही)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Welchen Tipp gibt Lakshmi anderen Menschen, die neu in Deutschland sind?',
            options: [
              { key: 'a', label: 'a', text: 'Man soll erst bei hohem Fieber nach einem Arzt suchen.' },
              { key: 'b', label: 'b', text: 'Man soll beim Lernen überhaupt keine Pausen machen.' },
              { key: 'c', label: 'c', text: 'Man soll sich schon vorher eine feste Arztpraxis suchen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Gegenteil-Falle (solange gesund vs. erst bei Fieber)',
              en: 'Timing reversal trap ("solange gesund")',
              ne: 'स्वस्थ हुँदै खोज्ने कि बिरामी भएपछि भन्ने जाल',
            },
            evidence: 'Suchen Sie sich schon eine feste Hausarztpraxis in der Nähe, solange Sie noch gesund sind!',
            explain: {
              en: 'She warns that searching with a 39 °C fever is stressful (ruling out a). Her advice is to find a regular family doctor nearby while you are still healthy (c).',
              ne: '३९ डिग्री ज्वरो आएपछि डाक्टर खोज्न गाह्रो हुन्छ (a गलत)। त्यसैले स्वस्थ भएकै बेला नजिकैको एउटा नियमित डाक्टर खोजेर राख्न सल्लाह दिन्छिन् (c सही)।',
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
          'Lesen Sie die Informationstafel des Gesundheitszentrums Lechblick und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wo können Patienten ein Rezept einlösen?',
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
            header: 'Gesundheitszentrum Lechblick – Hauswegweiser & Sprechzeiten',
            subhead:
              'Öffnungszeiten Gebäude: Mo–Fr 7:30–19:00 Uhr · Sa 9:00–13:00 Uhr (nur Park-Apotheke und ärztliche Notdienst-Praxis) · So geschlossen',
            paragraphs: [
              {
                de: 'Erdgeschoss (EG) – Empfang, Park-Apotheke & Labor: Anmeldung und Auskunft am Haupteingang; Park-Apotheke (Mo–Fr 8:00–19:00 Uhr, Sa 9:00–13:00 Uhr; Rezepte auch per App vorbestellbar); Labor für Blutabnahme (Mo–Fr 7:30–10:30 Uhr, bitte ohne Frühstück und nüchtern kommen!). Rollstühle zum Ausleihen stehen kostenlos neben dem Aufzug.',
                marks: [
                  ['Park-Apotheke (Mo–Fr 8:00–19:00 Uhr, Sa 9:00–13:00 Uhr', 'clue'],
                  ['Labor für Blutabnahme (Mo–Fr 7:30–10:30 Uhr, bitte ohne Frühstück und nüchtern kommen!)', 'answer'],
                ],
              },
              {
                de: '1. Stock – Hausarztpraxis Dr. Katrin Hartmann (Allgemeinmedizin): Terminsprechstunde Mo–Fr 8:30–12:00 Uhr sowie Mo, Di und Do 14:30–18:00 Uhr (Mi- und Fr-Nachmittag geschlossen). Offene Akutsprechstunde für plötzlich Kranke ohne Termin jeden Tag von Montag bis Freitag zwischen 8:00 und 9:00 Uhr. Rezeptwünsche für bekannte Patienten telefonisch oder per E-Mail.',
                marks: [
                  ['Mo, Di und Do 14:30–18:00 Uhr', 'trap'],
                  ['Offene Akutsprechstunde für plötzlich Kranke ohne Termin jeden Tag von Montag bis Freitag zwischen 8:00 und 9:00 Uhr.', 'answer'],
                ],
              },
              {
                de: '2. Stock – Zahnarztpraxis Dr. Stefan Albers & Kinderarztpraxis Dr. Kästner: Zahnarztpraxis Dr. Albers (Mo–Do 8:00–17:30 Uhr, Fr 8:00–13:00 Uhr, samstags geschlossen – professionelle Zahnreinigung nur nach Termin); Kinderarztpraxis Dr. Kästner (Mo–Fr 8:30–12:30 Uhr und Di/Do 14:00–17:00 Uhr, separates Spielzimmer für gesunde Geschwister).',
                marks: [
                  ['Zahnarztpraxis Dr. Albers (Mo–Do 8:00–17:30 Uhr, Fr 8:00–13:00 Uhr, samstags geschlossen', 'answer'],
                  ['professionelle Zahnreinigung nur nach Termin', 'trap'],
                ],
              },
              {
                de: '3. Stock – Physiotherapie „Bewegung Plus“ & Ernährungsberatung: Krankengymnastik, medizinische Massage und Rückenschule (Bitte ein eigenes großes Handtuch und bequeme Sportkleidung mitbringen!). Jeden Mittwoch um 17:30 Uhr: Kostenlose Kurzberatung „Gesund essen im Schichtdienst“ (Anmeldung an der Rezeption im 3. Stock).',
                marks: [
                  ['Bitte ein eigenes großes Handtuch und bequeme Sportkleidung mitbringen!', 'answer'],
                  ['Kostenlose Kurzberatung', 'clue'],
                ],
              },
              {
                de: '4. Stock – Kursräume & Gesundheitsbibliothek: Yoga für Anfänger (Di 18:00 Uhr), Entspannung gegen Stress (Do 17:30 Uhr), Erste-Hilfe-Kurs für Führerschein und Beruf (jeden 1. Samstag im Monat 9:00–16:00 Uhr, Zugang über den Seiteneingang Nord; Gebühr 45 Euro bar oder mit Karte).',
                marks: [
                  ['Zugang über den Seiteneingang Nord', 'trap'],
                  ['Gebühr 45 Euro', 'trap'],
                ],
              },
              {
                de: 'Wichtige Hinweise für Ihren Besuch: Bitte bringen Sie zu jedem Arzttermin Ihre elektronische Gesundheitskarte mit. Bei Husten oder Fieber tragen Sie im Wartezimmer bitte eine Maske (kostenlos am Empfang im EG erhältlich). Parkplätze hinter dem Haus sind für Patienten in der ersten Stunde gratis; ab der zweiten Stunde kostet jede Stunde 2 Euro.',
                marks: [
                  ['Maske (kostenlos am Empfang im EG erhältlich)', 'trap'],
                  ['Parkplätze hinter dem Haus sind für Patienten in der ersten Stunde gratis', 'answer'],
                  ['ab der zweiten Stunde kostet jede Stunde 2 Euro', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie müssen morgens zur Blutabnahme ins Labor. Worauf müssen Sie achten?',
            options: [
              { key: 'a', label: 'a', text: 'Sie können bis 12:00 Uhr ins Labor kommen.' },
              { key: 'b', label: 'b', text: 'Sie dürfen vorher nichts frühstücken.' },
              { key: 'c', label: 'c', text: 'Sie müssen zuerst in den 1. Stock gehen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Klammer-Regel-Falle (ohne Frühstück)',
              en: 'Bracketed fasting rule trap',
              ne: 'कोष्ठकभित्रको खाली पेट नियम',
            },
            evidence: 'Labor für Blutabnahme (Mo–Fr 7:30–10:30 Uhr, bitte ohne Frühstück und nüchtern kommen!).',
            explain: {
              en: 'The blood lab is on the ground floor (not 1st floor) and closes at 10:30 (not 12:00). The brackets clearly state you must come without breakfast ("ohne Frühstück", b).',
              ne: 'रगत तान्ने ल्याब भुइँतलामै छ र १०:३० मै बन्द हुन्छ। कोष्ठकमा नास्ता नखाई खाली पेट ("ohne Frühstück") आउन स्पष्ट लेखिएको छ (b सही)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie sind plötzlich stark erkältet und haben keinen Termin bei Dr. Hartmann. Wann können Sie einfach vorbeikommen?',
            options: [
              { key: 'a', label: 'a', text: 'Von Montag bis Freitag zwischen 8:00 und 9:00 Uhr.' },
              { key: 'b', label: 'b', text: 'Jeden Nachmittag von 14:30 bis 18:00 Uhr.' },
              { key: 'c', label: 'c', text: 'Am Samstagvormittag ab 9:00 Uhr.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Termin-vs.-Akutsprechstunde-Falle',
              en: 'Walk-in vs. appointment hours trap',
              ne: 'अपोइन्टमेन्ट र आकस्मिक समयको फरक जाल',
            },
            evidence: 'Offene Akutsprechstunde für plötzlich Kranke ohne Termin jeden Tag von Montag bis Freitag zwischen 8:00 und 9:00 Uhr.',
            explain: {
              en: 'Afternoon hours are by appointment and only Mon/Tue/Thu (ruling out b), and on Saturdays only the pharmacy and emergency clinic open (ruling out c). Walk-in hours for sudden illness are Mon–Fri 8:00–9:00 (a).',
              ne: 'दिउँसोको समय अपोइन्टमेन्टको लागि मात्र हो (b गलत) र शनिबार फार्मेसी तथा इमर्जेन्सी मात्र खुल्छ (c गलत)। अचानक बिरामी हुँदा अपोइन्टमेन्टबिना सोमबारदेखि शुक्रबार ८:००–९:०० बजे जान मिल्छ (a सही)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Sie haben einen Termin bei der Physiotherapie im 3. Stock. Was sollen Sie von zu Hause mitnehmen?',
            options: [
              { key: 'a', label: 'a', text: '45 Euro Kursgebühr in bar.' },
              { key: 'b', label: 'b', text: 'Eine eigene Maske, weil es am Empfang keine gibt.' },
              { key: 'c', label: 'c', text: 'Ein großes Handtuch und bequeme Sportkleidung.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Etagen-Zuordnung-Falle',
              en: 'Floor-specific packing rule check',
              ne: 'तेस्रो तलाको नियम चिन्ने जाँच',
            },
            evidence: 'Bitte ein eigenes großes Handtuch und bequeme Sportkleidung mitbringen!',
            explain: {
              en: '45 € is for the first-aid course on the 4th floor (a), and masks are free at the ground-floor reception (b). Physiotherapy on the 3rd floor asks patients to bring their own large towel and comfortable sportswear (c).',
              ne: '४५ युरो चौथो तलाको फर्स्ट-एड कोर्सको शुल्क हो (a गलत) र मास्क भुइँतलामा नि:शुल्क पाइन्छ (b गलत)। तेस्रो तलाको फिजियोथेरापीमा आफ्नै ठूलो तौलिया र सजिलो खेलकुद लुगा ल्याउनुपर्छ (c सही)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Am Samstag möchten Sie um 10:00 Uhr zur Zahnarztpraxis Dr. Albers gehen. Was stimmt?',
            options: [
              { key: 'a', label: 'a', text: 'Sie können ohne Termin zur Zahnreinigung kommen.' },
              { key: 'b', label: 'b', text: 'Die Zahnarztpraxis hat am Samstag geschlossen.' },
              { key: 'c', label: 'c', text: 'Sie müssen den Seiteneingang Nord benutzen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Gebäude-vs.-Praxis-Öffnungszeiten-Falle',
              en: 'Building hours vs. specific clinic hours trap',
              ne: 'भवन र विशेष क्लिनिकको समय फरक जाल',
            },
            evidence: 'Zahnarztpraxis Dr. Albers (Mo–Do 8:00–17:30 Uhr, Fr 8:00–13:00 Uhr, samstags geschlossen',
            explain: {
              en: 'Although the building opens Saturday 9:00–13:00 for the pharmacy and emergency clinic, Dr. Albers’s dental practice explicitly states it is closed on Saturdays ("samstags geschlossen", b).',
              ne: 'भवन शनिबार ९:००–१३:०० बजे फार्मेसी र इमर्जेन्सीका लागि खुले पनि डा. अल्बर्सको डेन्टल क्लिनिक शनिबार बन्द हुन्छ ("samstags geschlossen", b सही)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Sie parken Ihr Auto für Ihren Arzttermin genau eine Stunde hinter dem Gesundheitszentrum. Wie viel bezahlen Sie?',
            options: [
              { key: 'a', label: 'a', text: 'Nichts.' },
              { key: 'b', label: 'b', text: '2 Euro.' },
              { key: 'c', label: 'c', text: '45 Euro.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Erste-Stunde-vs.-Ab-zweiter-Stunde-Falle',
              en: 'First-hour-free pricing trap',
              ne: 'पहिलो घण्टा नि:शुल्क हुने मूल्य जाल',
            },
            evidence: 'Parkplätze hinter dem Haus sind für Patienten in der ersten Stunde gratis; ab der zweiten Stunde kostet jede Stunde 2 Euro.',
            explain: {
              en: 'The 2 € fee only starts from the second hour ("ab der zweiten Stunde"). The first hour is free for patients ("in der ersten Stunde gratis" = "Nichts", a).',
              ne: '२ युरो त दोस्रो घण्टादेखि मात्र लाग्छ ("ab der zweiten Stunde")। बिरामीका लागि पहिलो घण्टा पार्किङ नि:शुल्क ("gratis" = "Nichts") छ (a सही)।',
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
          prompt: 'Wer hat diese E-Mail geschrieben?',
          options: [
            { key: 'a', label: 'a', text: 'Eine Mitarbeiterin einer Arztpraxis.' },
            { key: 'b', label: 'b', text: 'Eine Apothekerin.' },
            { key: 'c', label: 'c', text: 'Eine Mitarbeiterin der Krankenkasse.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'email',
            header: 'Ihr Termin zur Impfung & Vorsorge – Neuer Tag & wichtige Hinweise',
            subhead: 'Von: praxis@hausarzt-hartmann.de · An: lakshmi.shrestha@augsburg-mail.de · Datum: 12. Mai',
            paragraphs: [
              {
                de: 'Sehr geehrte Frau Shrestha, wir bestätigen gern Ihren Termin für die jährliche Gesundheitsuntersuchung und Ihre Auffrischungsimpfung. Eigentlich hatten wir den Dienstagvormittag um 9:30 Uhr für Sie eingetragen, aber wegen einer dringenden Hausbesuchs-Tour von Frau Dr. Hartmann müssen wir den Termin um einen Tag verschieben. Wir erwarten Sie deshalb am Mittwoch, dem 20. Mai, um 10:15 Uhr in unserer Praxis im 1. Stock.',
                marks: [
                  ['Eigentlich hatten wir den Dienstagvormittag um 9:30 Uhr für Sie eingetragen', 'trap'],
                  ['erwarten Sie deshalb am Mittwoch, dem 20. Mai, um 10:15 Uhr', 'answer'],
                ],
              },
              {
                de: 'Bitte kommen Sie ungefähr zehn Minuten vor dem Termin, weil wir an der Anmeldung zuerst Ihre aktuelle Adresse prüfen und einen kurzen Fragebogen zu Allergien ausfüllen müssen. Denken Sie unbedingt an Ihre elektronische Gesundheitskarte und Ihren gelben Impfpass. Falls Sie regelmäßig Medikamente einnehmen, bringen Sie bitte auch eine kleine Liste mit den Namen mit.',
                marks: [
                  ['weil wir an der Anmeldung zuerst Ihre aktuelle Adresse prüfen und einen kurzen Fragebogen zu Allergien ausfüllen müssen.', 'answer'],
                  ['Gesundheitskarte und Ihren gelben Impfpass', 'clue'],
                ],
              },
              {
                de: 'Für die normale Vorsorgeuntersuchung und die Standardimpfung müssen Sie bei uns nichts selbst bezahlen – Ihre Krankenkasse übernimmt alle Kosten komplett. Nur wenn Sie zusätzlich eine spezielle Reiseimpfung für ferne Länder wünschen, müssen Sie den Impfstoff zuerst in der Apotheke kaufen; das besprechen wir dann gern in Ruhe während Ihres Termins.',
                marks: [
                  ['Für die normale Vorsorgeuntersuchung und die Standardimpfung müssen Sie bei uns nichts selbst bezahlen', 'trap'],
                  ['Nur wenn Sie zusätzlich eine spezielle Reiseimpfung für ferne Länder wünschen, müssen Sie den Impfstoff zuerst in der Apotheke kaufen', 'answer'],
                ],
              },
              {
                de: 'Nach der Impfung bitten wir Sie, noch etwa fünfzehn Minuten in unserem Wartezimmer sitzen zu bleiben, damit wir sehen, dass Sie alles gut vertragen. Am selben Abend sollten Sie bitte keinen anstrengenden Sport mehr treiben. Falls der neue Termin am Mittwoch nicht passt, antworten Sie bitte bis Montag um 14:00 Uhr auf diese E-Mail oder rufen Sie uns unter 0821-449120 an. Mit freundlichen Grüßen, Ihr Praxisteam Dr. Katrin Hartmann (Petra Drees)',
                marks: [
                  ['noch etwa fünfzehn Minuten in unserem Wartezimmer sitzen zu bleiben', 'answer'],
                  ['keinen anstrengenden Sport mehr treiben', 'trap'],
                  ['antworten Sie bitte bis Montag um 14:00 Uhr auf diese E-Mail oder rufen Sie uns unter 0821-449120 an.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Wann findet Frau Shresthas Termin in der Arztpraxis jetzt statt?',
            options: [
              { key: 'a', label: 'a', text: 'Am Dienstag um 9:30 Uhr.' },
              { key: 'b', label: 'b', text: 'Am Montag um 14:00 Uhr.' },
              { key: 'c', label: 'c', text: 'Am Mittwoch um 10:15 Uhr.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Planwechsel-Falle (Eigentlich … deshalb am)',
              en: 'Rescheduled date & time trap',
              ne: 'अपोइन्टमेन्ट मिति सरेको जाल',
            },
            evidence: 'Wir erwarten Sie deshalb am Mittwoch, dem 20. Mai, um 10:15 Uhr in unserer Praxis im 1. Stock.',
            explain: {
              en: 'Tuesday 9:30 was the original slot ("Eigentlich"), and Monday 14:00 is the deadline to reply if she cannot make it. The new appointment is Wednesday at 10:15 (c).',
              ne: 'मंगलबार ९:३० पुरानो समय थियो ("Eigentlich") र सोमबार १४:०० जवाफ पठाउने अन्तिम समय हो। नयाँ अपोइन्टमेन्ट बुधबार १०:१५ मा छ (c सही)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Warum soll Frau Shrestha zehn Minuten vor dem Termin da sein?',
            options: [
              { key: 'a', label: 'a', text: 'Weil Frau Dr. Hartmann danach noch Hausbesuche macht.' },
              { key: 'b', label: 'b', text: 'Weil sie am Empfang Daten prüfen und ein Formular ausfüllen muss.' },
              { key: 'c', label: 'c', text: 'Weil sie vorher noch Tabletten in der Apotheke kaufen muss.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Begründungs-Zuordnung (weil …)',
              en: 'Exact reason-clause match ("weil")',
              ne: 'ठ्याक्कै कारण जोड्ने जाँच ("weil")',
            },
            evidence: 'Bitte kommen Sie ungefähr zehn Minuten vor dem Termin, weil wir an der Anmeldung zuerst Ihre aktuelle Adresse prüfen und einen kurzen Fragebogen zu Allergien ausfüllen müssen.',
            explain: {
              en: 'The email asks her to come 10 minutes early so reception can check her current address and fill out a short allergy questionnaire ("Fragebogen" = "Formular", b).',
              ne: 'दर्ता काउन्टरमा हालको ठेगाना जाँच्न र एलर्जीसम्बन्धी छोटो फारम ("Fragebogen" = "Formular") भर्न १० मिनेट अगाडि बोलाइएको हो (b सही)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Wofür muss man möglicherweise selbst Geld ausgeben?',
            options: [
              { key: 'a', label: 'a', text: 'Für eine zusätzliche Reiseimpfung.' },
              { key: 'b', label: 'b', text: 'Für die normale Vorsorgeuntersuchung.' },
              { key: 'c', label: 'c', text: 'Für die Standardimpfung.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ausnahme-Falle („nichts bezahlen … Nur wenn“)',
              en: 'Exception-cost trap ("Nur wenn")',
              ne: 'छुट्टै शुल्क लाग्ने अपवाद जाल ("Nur wenn")',
            },
            evidence: 'Nur wenn Sie zusätzlich eine spezielle Reiseimpfung für ferne Länder wünschen, müssen Sie den Impfstoff zuerst in der Apotheke kaufen',
            explain: {
              en: 'Health insurance pays completely for the check-up (b) and standard shot (c). Only an extra travel vaccine ("spezielle Reiseimpfung") must be bought at the pharmacy (a).',
              ne: 'सामान्य जाँच (b) र नियमित खोप (c) को खर्च बिमाले पूरै तिर्छ। टाढाको देश जाने अतिरिक्त यात्रा खोप ("Reiseimpfung") चाहेमा मात्र आफैँले किन्नुपर्छ (a सही)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Was soll Frau Shrestha direkt nach der Impfung tun?',
            options: [
              { key: 'a', label: 'a', text: 'Gleich nach Hause laufen und abends intensiv trainieren.' },
              { key: 'b', label: 'b', text: 'Noch ungefähr eine Viertelstunde in der Praxis warten.' },
              { key: 'c', label: 'c', text: 'Eine Liste mit allen Allergien per E-Mail schicken.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zeit-Paraphrase (fünfzehn Minuten = eine Viertelstunde)',
              en: 'Paraphrase check ("fünfzehn Minuten" = quarter hour)',
              ne: 'समानार्थी समय मिलान (१५ मिनेट = एक चौथाइ घण्टा)',
            },
            evidence: 'Nach der Impfung bitten wir Sie, noch etwa fünfzehn Minuten in unserem Wartezimmer sitzen zu bleiben, damit wir sehen, dass Sie alles gut vertragen.',
            explain: {
              en: 'Hard exercise that evening is discouraged (ruling out a). Right after the shot, she should wait about 15 minutes ("eine Viertelstunde") in the waiting room (b).',
              ne: 'त्यो साँझ कडा व्यायाम नगर्न भनिएको छ (a गलत)। खोप लगाएपछि करिब १५ मिनेट ("eine Viertelstunde") वेटिङ रुममा बस्न अनुरोध गरिएको छ (b सही)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Was muss Frau Shrestha tun, wenn sie am Mittwoch keine Zeit hat?',
            options: [
              { key: 'a', label: 'a', text: 'Einfach am Dienstagvormittag um 9:30 Uhr vorbeikommen.' },
              { key: 'b', label: 'b', text: 'Persönlich am Montagabend in die Praxis kommen.' },
              { key: 'c', label: 'c', text: 'Bis Montag um 14:00 Uhr anrufen oder eine E-Mail schreiben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Frist-und-Kontaktweg-Falle',
              en: 'Deadline & contact-method check',
              ne: 'अन्तिम समय र सम्पर्क माध्यमको जाँच',
            },
            evidence: 'Falls der neue Termin am Mittwoch nicht passt, antworten Sie bitte bis Montag um 14:00 Uhr auf diese E-Mail oder rufen Sie uns unter 0821-449120 an.',
            explain: {
              en: 'If Wednesday does not work, she should reply to the email or call the clinic by Monday at 14:00 (c).',
              ne: 'बुधबारको समय नमिलेमा सोमबार १४:०० बजेभित्र इमेलमा जवाफ पठाउन वा फोन गर्न भनिएको छ (c सही)।',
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
          'Lesen Sie die Anzeigen a bis f und die Aufgaben 16 bis 20. Welche Anzeige passt zu welcher Person? Für eine Aufgabe gibt es keine passende Anzeige. Wählen Sie dann 0.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt:
            'Herr Richter hat starke Rückenschmerzen und sucht eine Physiotherapie-Praxis, die auch spät am Nachmittag Termine anbietet.',
          answer: 'c · Praxis „Rückenfit & Mobil“',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–f',
            cards: [
              {
                key: 'a',
                title: 'Sanftes Yoga für Anfänger & Studierende',
                meta: 'Studio „Atempause“ · Di & Do 18:30–19:45 Uhr',
                de: 'Viel Stress im Studium oder im Büro? In unserer ruhigen Abendgruppe dienstags und donnerstags lernen Sie einfache Atem- und Dehnübungen für mehr Ruhe und einen starken Rücken. Matten und Decken liegen kostenlos im Studio bereit. Ermäßigter Preis für Studierende: nur 28 Euro pro Monat, monatlich kündbar.',
                marks: [
                  ['In unserer ruhigen Abendgruppe dienstags und donnerstags', 'answer'],
                  ['Matten und Decken liegen kostenlos im Studio bereit.', 'answer'],
                  ['Ermäßigter Preis für Studierende: nur 28 Euro pro Monat', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Outdoor-Lauftreff am Siebentischwald',
                meta: 'Sportverein Augsburg-Süd · Sa 9:30–10:45 Uhr',
                de: 'Gemeinsam joggen macht mehr Spaß! Jeden Samstagmorgen laufen wir draußen am Siebentischwald in drei Tempogruppen – auch für Einsteiger, die langsam anfangen möchten. Die Teilnahme ist komplett kostenlos, eine Anmeldung ist nicht nötig. Einfach Sportschuhe anziehen und mitlaufen!',
                marks: [
                  ['Jeden Samstagmorgen laufen wir draußen am Siebentischwald', 'answer'],
                  ['auch für Einsteiger, die langsam anfangen möchten.', 'answer'],
                  ['Die Teilnahme ist komplett kostenlos', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Praxis „Rückenfit & Mobil“',
                meta: 'Bahnhofstraße 24 · Mo–Do 8:00–19:00 Uhr, Fr 8:00–14:00 Uhr',
                de: 'Professionelle Physiotherapie, medizinische Massage und Einzeltraining nach Operationen oder bei starken Rückenschmerzen. Wir akzeptieren alle gesetzlichen und privaten Krankenkassen. Von Montag bis Donnerstag bieten wir auch späte Nachmittagstermine bis 19:00 Uhr an!',
                marks: [
                  ['bei starken Rückenschmerzen.', 'clue'],
                  ['späte Nachmittagstermine bis 19:00 Uhr', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Power-Boxen & Kraftcamp (Fortgeschrittene)',
                meta: 'FightClub Ost · Mo, Mi & Fr 20:00–21:30 Uhr',
                de: 'Hartes Ausdauer- und Krafttraining am Montag-, Mittwoch- und Freitagabend für sehr sportliche Teilnehmende ab 18 Jahren! Eigene Boxhandschuhe und mindestens ein Jahr Trainingserfahrung sind Pflicht. Jahresvertrag: 79 Euro im Monat, keine Probestunden.',
                marks: [
                  ['Montag-, Mittwoch- und Freitagabend', 'trap'],
                  ['Eigene Boxhandschuhe und mindestens ein Jahr Trainingserfahrung sind Pflicht.', 'trap'],
                  ['Jahresvertrag: 79 Euro im Monat', 'trap'],
                ],
              },
              {
                key: 'e',
                title: 'Gesund kochen ohne viel Zeit',
                meta: 'Familienzentrum West · Mi 17:30–20:00 Uhr',
                de: 'Sie möchten abends frisch und vitaminreich kochen, haben nach der Arbeit aber höchstens 20 Minuten Zeit? Wir zeigen schnelle Gemüsegerichte, Suppen und gesunde Snacks zum Mitnehmen für das Büro. Kosten: 18 Euro inklusive Zutaten und Rezeptheft.',
                marks: [
                  ['abends frisch und vitaminreich kochen, haben nach der Arbeit aber höchstens 20 Minuten Zeit?', 'answer'],
                  ['schnelle Gemüsegerichte', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Schwimmkurs für Kinder von 5 bis 9 Jahren',
                meta: 'Hallenbad Mitte · Fr 15:00–16:00 Uhr',
                de: 'Sicher schwimmen lernen mit Spiel und Spaß! Jeden Freitagnachmittag üben Kinder von 5 bis 9 Jahren in kleinen Gruppen mit maximal 6 Kindern und zwei erfahrenen Schwimmlehrerinnen. Am Ende können die Kinder das Seepferdchen-Abzeichen machen. 8 Termine kosten 64 Euro inklusive Eintritt.',
                marks: [
                  ['Jeden Freitagnachmittag üben Kinder von 5 bis 9 Jahren', 'answer'],
                  ['in kleinen Gruppen mit maximal 6 Kindern', 'answer'],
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
              'Lakshmi (20, Studentin) hat viel Stress vom Lernen und möchte abends nach dem Kurs einen günstigen Yoga-Kurs besuchen. Sie hat keine eigene Matte.',
            options: [
              { key: 'a', label: 'a', text: 'Sanftes Yoga für Anfänger & Studierende' },
              { key: 'b', label: 'b', text: 'Outdoor-Lauftreff am Siebentischwald' },
              { key: 'c', label: 'c', text: 'Praxis „Rückenfit & Mobil“' },
              { key: 'd', label: 'd', text: 'Power-Boxen & Kraftcamp (Fortgeschrittene)' },
              { key: 'e', label: 'e', text: 'Gesund kochen ohne viel Zeit' },
              { key: 'f', label: 'f', text: 'Schwimmkurs für Kinder von 5 bis 9 Jahren' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Vier-Filter-Treffer (Abend, Yoga, Rabatt, Matte)',
              en: '4-filter match (evening, yoga, discount, mat)',
              ne: 'चारवटै सर्त मिलान (साँझ, योगा, छुट, म्याट)',
            },
            evidence: 'In unserer ruhigen Abendgruppe dienstags und donnerstags lernen Sie einfache Atem- und Dehnübungen für mehr Ruhe und einen starken Rücken. Matten und Decken liegen kostenlos im Studio bereit. Ermäßigter Preis für Studierende: nur 28 Euro pro Monat',
            explain: {
              en: 'Ad (a) fits all of Lakshmi’s needs: evening classes, gentle yoga against study stress, free studio mats ("Matten ... kostenlos im Studio bereit"), and a reduced student rate (28 €/month).',
              ne: 'विज्ञापन (a) लक्ष्मीको सबै आवश्यकतासँग मिल्छ: साँझको समय, तनाव कम गर्ने योगा, स्टुडियोमै नि:शुल्क म्याट र विद्यार्थीको लागि सस्तो दर (२८ युरो)।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt:
              'Emil arbeitet Vollzeit und möchte nach der Arbeit schnell lernen, wie man einfache, gesunde Abendessen mit viel Gemüse kocht.',
            options: [
              { key: 'a', label: 'a', text: 'Sanftes Yoga für Anfänger & Studierende' },
              { key: 'b', label: 'b', text: 'Outdoor-Lauftreff am Siebentischwald' },
              { key: 'c', label: 'c', text: 'Praxis „Rückenfit & Mobil“' },
              { key: 'd', label: 'd', text: 'Power-Boxen & Kraftcamp (Fortgeschrittene)' },
              { key: 'e', label: 'e', text: 'Gesund kochen ohne viel Zeit' },
              { key: 'f', label: 'f', text: 'Schwimmkurs für Kinder von 5 bis 9 Jahren' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Bedarfs-Treffer (nach der Arbeit + Gemüse)',
              en: 'After-work quick vegetable cooking match',
              ne: 'कामपछिको छिटो तरकारी पकाउने कोर्स मिलान',
            },
            evidence: 'Sie möchten abends frisch und vitaminreich kochen, haben nach der Arbeit aber höchstens 20 Minuten Zeit? Wir zeigen schnelle Gemüsegerichte, Suppen und gesunde Snacks',
            explain: {
              en: 'Ad (e) runs on Wednesday evening after work and specifically teaches quick, fresh vegetable dishes that take at most 20 minutes.',
              ne: 'विज्ञापन (e) कामपछि साँझ चल्छ र २० मिनेटमै बन्ने ताजा तथा स्वस्थ तरकारीका परिकार पकाउन सिकाउँछ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt:
              'Frau Wolf sucht für ihren siebenjährigen Sohn einen Kurs am Freitagnachmittag, in dem er in einer kleinen Gruppe schwimmen lernt.',
            options: [
              { key: 'a', label: 'a', text: 'Sanftes Yoga für Anfänger & Studierende' },
              { key: 'b', label: 'b', text: 'Outdoor-Lauftreff am Siebentischwald' },
              { key: 'c', label: 'c', text: 'Praxis „Rückenfit & Mobil“' },
              { key: 'd', label: 'd', text: 'Power-Boxen & Kraftcamp (Fortgeschrittene)' },
              { key: 'e', label: 'e', text: 'Gesund kochen ohne viel Zeit' },
              { key: 'f', label: 'f', text: 'Schwimmkurs für Kinder von 5 bis 9 Jahren' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Alters-, Tages- & Gruppen-Check',
              en: 'Age, Friday & small-group check',
              ne: 'उमेर, शुक्रबार र सानो समूहको मिलान',
            },
            evidence: 'Jeden Freitagnachmittag üben Kinder von 5 bis 9 Jahren in kleinen Gruppen mit maximal 6 Kindern und zwei erfahrenen Schwimmlehrerinnen.',
            explain: {
              en: 'Ad (f) matches every detail: Friday afternoon, ages 5 to 9 (her son is 7), and small swimming groups of at most 6 children.',
              ne: 'विज्ञापन (f) सबै कुरामा ठ्याक्कै मिल्छ: शुक्रबार दिउँसो, ५–९ वर्ष उमेर (उनको छोरा ७ वर्षका छन्) र बढीमा ६ जनाको सानो समूह।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt:
              'Nadine (34) hat lange keinen Sport gemacht und sucht am Sonntagvormittag einen kostenlosen Anfängerkurs zum Boxen, bei dem sie Handschuhe ausleihen kann.',
            options: [
              { key: 'a', label: 'a', text: 'Sanftes Yoga für Anfänger & Studierende' },
              { key: 'b', label: 'b', text: 'Outdoor-Lauftreff am Siebentischwald' },
              { key: 'c', label: 'c', text: 'Praxis „Rückenfit & Mobil“' },
              { key: 'd', label: 'd', text: 'Power-Boxen & Kraftcamp (Fortgeschrittene)' },
              { key: 'e', label: 'e', text: 'Gesund kochen ohne viel Zeit' },
              { key: 'f', label: 'f', text: 'Schwimmkurs für Kinder von 5 bis 9 Jahren' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: '0',
            trapTag: {
              de: 'Null-Lösung-Falle (Anzeige d passt vierfach nicht)',
              en: 'No-match "0" trap (Ad d fails 4 filters)',
              ne: 'कुनै नमिलेको "0" जाल (विज्ञापन d चारै सर्तमा फेल)',
            },
            evidence: 'Hartes Ausdauer- und Krafttraining am Montag-, Mittwoch- und Freitagabend für sehr sportliche Teilnehmende ab 18 Jahren! Eigene Boxhandschuhe und mindestens ein Jahr Trainingserfahrung sind Pflicht. Jahresvertrag: 79 Euro im Monat',
            explain: {
              en: 'Ad (d) is about boxing, but fails all four of Nadine’s needs: it runs Mon/Wed/Fri evenings (not Sunday morning), requires 1 year of experience (not beginners), requires your own gloves, and costs 79 €/month on a yearly contract (not free). No ad fits -> 0.',
              ne: 'विज्ञापन (d) बक्सिङको भए पनि नादिनका चारै सर्त मिल्दैनन्: यो सोम/बुध/शुक्र साँझ हुन्छ (आइतबार होइन), १ वर्षको अनुभव चाहिन्छ, आफ्नै ग्लोभ्स अनिवार्य छ र मासिक ७९ युरोको वार्षिक सम्झौता लाग्छ। कुनै विज्ञापन नमिलेकाले उत्तर 0 हो।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt:
              'David möchte am Samstagmorgen draußen an der frischen Luft mit anderen langsam laufen lernen, ohne Geld auszugeben.',
            options: [
              { key: 'a', label: 'a', text: 'Sanftes Yoga für Anfänger & Studierende' },
              { key: 'b', label: 'b', text: 'Outdoor-Lauftreff am Siebentischwald' },
              { key: 'c', label: 'c', text: 'Praxis „Rückenfit & Mobil“' },
              { key: 'd', label: 'd', text: 'Power-Boxen & Kraftcamp (Fortgeschrittene)' },
              { key: 'e', label: 'e', text: 'Gesund kochen ohne viel Zeit' },
              { key: 'f', label: 'f', text: 'Schwimmkurs für Kinder von 5 bis 9 Jahren' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Vier-Filter-Treffer (Samstag, draußen, langsam, gratis)',
              en: 'Saturday outdoor free beginner running match',
              ne: 'शनिबार बाहिर नि:शुल्क बिस्तारै दौडिने मिलान',
            },
            evidence: 'Jeden Samstagmorgen laufen wir draußen am Siebentischwald in drei Tempogruppen – auch für Einsteiger, die langsam anfangen möchten. Die Teilnahme ist komplett kostenlos',
            explain: {
              en: 'Ad (b) matches every point: Saturday morning outdoors at Siebentischwald, a slow pace group for beginners ("langsam anfangen möchten"), and completely free ("komplett kostenlos").',
              ne: 'विज्ञापन (b) मा सबै सर्त मिल्छन्: शनिबार बिहान बाहिर पार्कमा, बिस्तारै सुरु गर्ने नयाँ मान्छेका लागि समूह र पूरै नि:शुल्क ("komplett kostenlos")।',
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
          'Du wolltest heute Abend um 18 Uhr mit deinem Freund Felix im Stadtpark joggen gehen. Du hast aber plötzlich Fieber und Halsschmerzen bekommen und kannst nicht mitkommen. Schreib Felix eine SMS (20–30 Wörter). Schreib zu allen drei Punkten:',
        bullets: [
          {
            de: 'Entschuldige dich und sag, warum du heute nicht joggen kannst.',
            en: 'Apologize and say why you cannot go jogging today.',
            ne: 'माफी माग र आज किन जगिङ जान सक्दिनौ भनेर कारण लेख।',
          },
          {
            de: 'Sag, was du jetzt machst (zum Beispiel Arzt oder Apotheke).',
            en: 'Say what you are doing instead now (for example doctor or pharmacy).',
            ne: 'अहिले के गर्दै छौ (जस्तै डाक्टर वा फार्मेसी जाने) भनेर लेख।',
          },
          {
            de: 'Schlag einen neuen Termin für nächste Woche vor.',
            en: 'Suggest a new day and time for next week.',
            ne: 'अर्को हप्ताको लागि नयाँ दिन र समय प्रस्ताव गर।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover all three bullets clearly: apology + illness reason, what you are doing right now, and a concrete new day and time next week (not vague "bald").',
            ne: 'तीनै बुँदा स्पष्ट लेख: माफी र बिरामीको कारण, अहिले गर्ने काम, र अर्को हप्ताको ठोस दिन तथा समय ("छिट्टै" मात्र होइन)।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Ton',
            en: 'Use a warm, casual SMS tone for a friend ("Hi Felix," ... "LG" + first name). Never mix in formal "Sie".',
            ne: 'साथीलाई मिल्ने अनौपचारिक SMS शैली ("Hi Felix," ... "LG" + पहिलो नाम) राख; औपचारिक "Sie" नमिसाऊ।',
          },
          {
            criterion: 'Wortschatz & Satzbau (~25 Wörter)',
            en: 'Keep sentences short and clean, put the verb at the end after "weil", capitalize all nouns, and aim for around 25–35 words.',
            ne: 'छोटा र स्पष्ट A2 वाक्य लेख, "weil" पछि क्रिया अन्त्यमा राख, नाम ठूलो अक्षरमा लेख र करिब २५–३५ शब्द पुर्‍याऊ।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hi Felix,\ntut mir leid, ich kann heute nicht joggen, weil ich Fieber habe. Ich gehe gleich zur Apotheke und bleibe im Bett. Passt dir nächster Dienstag um 18 Uhr?\nLG\nLakshmi',
          marks: [
            ['Hi Felix,', 'clue'],
            ['tut mir leid, ich kann heute nicht joggen, weil ich Fieber habe.', 'answer'],
            ['Ich gehe gleich zur Apotheke und bleibe im Bett.', 'answer'],
            ['Passt dir nächster Dienstag um 18 Uhr?', 'answer'],
            ['LG', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10: 32 words, warm friend "du" tone throughout, clean verb-final order in "weil ich Fieber habe", states clearly what she is doing now (pharmacy + bed), and proposes a specific new slot ("nächster Dienstag um 18 Uhr").',
            ne: 'पूरा १०/१०: ३२ शब्द, साथीलाई मिल्ने "du" शैली, "weil ich Fieber habe" मा क्रिया क्रम शुद्ध, अहिले के गर्ने स्पष्ट छ (फार्मेसी र आराम) र अर्को हप्ताको ठोस समय ("nächster Dienstag um 18 Uhr") प्रस्ताव गरिएको छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Felix,\nich kann heute nicht kommen, weil ich bin sehr krank. Wir können bald zusammen joggen gehen.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrter Felix,', 'trap'],
            ['weil ich bin sehr krank.', 'trap'],
            ['bald zusammen joggen gehen.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10: Formal greeting and sign-off clash with a close friend, puts "bin" in position 2 after "weil", completely skips bullet 2 (what you are doing now), writes vague "bald" instead of a real day next week, and forgets a signature.',
            ne: '६,५/१० मा झर्छ: साथीलाई औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि क्रिया अन्त्यमा राखेन, बुँदा २ (अहिले के गर्ने) पूरै छुट्यो, ठोस दिनको सट्टा "bald" मात्र लेख्यो र आफ्नो नाम लेखेन।',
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
          'Sie haben am Donnerstag um 10:00 Uhr einen Termin zur Vorsorge in der Hausarztpraxis Dr. Hartmann. Leider müssen Sie an diesem Vormittag eine wichtige Prüfung im Deutschkurs schreiben. Schreiben Sie eine E-Mail an die Praxis (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Sagen Sie, warum Sie den Termin am Donnerstag absagen müssen.',
            en: 'Say why you have to cancel the Thursday appointment.',
            ne: 'बिहीबारको अपोइन्टमेन्ट किन रद्द गर्नुपर्‍यो भनेर कारण लेख्नुहोस्।',
          },
          {
            de: 'Bitten Sie um einen neuen Termin am Nachmittag oder am Freitag.',
            en: 'Ask for a new appointment in the afternoon or on Friday.',
            ne: 'दिउँसो वा शुक्रबारको लागि नयाँ अपोइन्टमेन्ट माग्नुहोस्।',
          },
          {
            de: 'Fragen Sie, welche Unterlagen Sie zum Termin mitbringen sollen.',
            en: 'Ask which documents you should bring to the appointment.',
            ne: 'अपोइन्टमेन्टमा कुन-कुन कागजात लिएर आउनुपर्छ भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Include all three points clearly: cancel Thursday 10:00 because of the German exam, request a new afternoon or Friday slot, and ask what documents to bring.',
            ne: 'तीनै बुँदा स्पष्ट समेट्नुहोस्: जर्मन परीक्षाको कारण बिहीबार १०:०० को समय रद्द गर्ने, दिउँसो वा शुक्रबार नयाँ समय माग्ने, र ल्याउनुपर्ने कागजात सोध्ने।',
          },
          {
            criterion: 'Anrede, Gruß & Sie-Form',
            en: 'Stay polite and consistent in "Sie" form ("Sehr geehrtes Praxisteam," ... capital "Sie" ... "Mit freundlichen Grüßen" + full name).',
            ne: 'सुरुदेखि अन्त्यसम्म विनम्र "Sie" शैली ("Sehr geehrtes Praxisteam," ... ठूलो "Sie" ... "Mit freundlichen Grüßen" + पूरा नाम) कायम राख्नुहोस्।',
          },
          {
            criterion: 'Korrektheit & Umfang (35–50 Wörter)',
            en: 'Write clean A2 sentences with verb-final order after "weil", polite modal requests ("Hätten Sie …?"), and a complete length around 40–48 words.',
            ne: '"weil" पछि क्रिया अन्त्यमा राखेर सफा A2 वाक्य बनाउनुहोस्, विनम्र अनुरोध ("Hätten Sie …?") चलाउनुहोस् र करिब ४०–४८ शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrtes Praxisteam,\n\nleider muss ich meinen Termin am Donnerstag um 10:00 Uhr absagen, weil ich dann eine Deutschprüfung schreibe. Hätten Sie am Donnerstag ab 15:00 Uhr oder am Freitag einen neuen Termin für mich? Welche Unterlagen soll ich bitte mitbringen?\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrtes Praxisteam,', 'clue'],
            ['leider muss ich meinen Termin am Donnerstag um 10:00 Uhr absagen, weil ich dann eine Deutschprüfung schreibe.', 'answer'],
            ['Hätten Sie am Donnerstag ab 15:00 Uhr oder am Freitag einen neuen Termin für mich?', 'answer'],
            ['Welche Unterlagen soll ich bitte mitbringen?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10: 46 words, hits every bullet clearly, uses polite "Hätten Sie ...?" and correct verb-final order in "weil ich dann eine Deutschprüfung schreibe", and stays 100% in formal "Sie" style with a full name.',
            ne: 'पूरा १०/१०: ४६ शब्द, तीनै बुँदा स्पष्ट समेटिएको छ, विनम्र "Hätten Sie ...?" र "weil" पछि सही क्रिया क्रम छ, अनि पूरा नामसहित शुद्ध औपचारिक "Sie" शैली छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Praxis,\nich kann am Donnerstag nicht kommen, weil ich habe eine Prüfung. Kannst du mir geben einen Termin am Freitag? Danke und bis bald!\nTschüss\nLakshmi',
          marks: [
            ['Hallo Praxis,', 'trap'],
            ['weil ich habe eine Prüfung.', 'trap'],
            ['Kannst du mir geben einen Termin am Freitag?', 'trap'],
            ['Tschüss', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10: Uses casual "Hallo", "Kannst du", and "Tschüss" with a medical clinic, puts "habe" in the wrong spot after "weil", places "geben" mid-sentence instead of at the end, and completely misses bullet 3 (asking which documents to bring).',
            ne: '६,५/१० मा झर्छ: डाक्टरको क्लिनिकसँग अनौपचारिक "Hallo", "Kannst du" र "Tschüss" चलायो, "weil" पछि र प्रश्नमा क्रिया क्रम बिगार्यो, अनि बुँदा ३ (ल्याउनुपर्ने कागजात सोध्ने) पूरै छुट्यो।',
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
        promptTitle: 'Vier Themenkarten: Gesundheit & Sport',
        cards: [
          {
            head: 'Karte 1 · Sport & Bewegung',
            prompt: 'Sport',
            cue: 'Welchen Sport machen Sie gern und wie oft?',
          },
          {
            head: 'Karte 2 · Gesundes Essen',
            prompt: 'Ernährung',
            cue: 'Was essen Sie im Alltag, um gesund zu bleiben?',
          },
          {
            head: 'Karte 3 · Schlaf & Pausen',
            prompt: 'Schlaf',
            cue: 'Wie viele Stunden schlafen Sie normalerweise?',
          },
          {
            head: 'Karte 4 · Arzt & Apotheke',
            prompt: 'Arztbesuch',
            cue: 'Was machen Sie zuerst, wenn Sie erkältet sind?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Felix)',
            gender: 'male',
            de: 'Hallo! Ich beginne mit der Karte „Sport“: Welchen Sport machen Sie gern und wie oft bewegen Sie sich in der Woche?',
            en: 'Hi! I will start with the "sport" card: Which sport do you like to do and how often do you exercise each week?',
            ne: 'नमस्ते! म "Sport" कार्डबाट सुरु गर्छु: तपाईँलाई कुन खेल वा व्यायाम मन पर्छ र हप्तामा कति पटक गर्नुहुन्छ?',
          },
          {
            speaker: 'Partner (Felix)',
            gender: 'male',
            de: 'Und was machen Sie zuerst, wenn Sie im Winter eine starke Erkältung bekommen?',
            en: 'And what do you do first when you catch a bad cold in winter?',
            ne: 'अनि जाडोमा कडा रुघाखोकी लाग्यो भने तपाईँ सुरुमा के गर्नुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Felix',
            gender: 'male',
            de: 'Hallo! Ich beginne mit der Karte „Sport“: Welchen Sport machen Sie gern und wie oft bewegen Sie sich in der Woche?',
            marks: [['Welchen Sport machen Sie gern', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich mache jeden Morgen zehn Minuten Dehnübungen in meinem Zimmer und gehe zweimal pro Woche im Park joggen. Das hilft mir sehr gegen Rückenschmerzen vom vielen Sitzen. Und wie ist es bei Ihnen mit der Ernährung – was essen Sie gern, um gesund zu bleiben?',
            marks: [
              ['mache jeden Morgen zehn Minuten Dehnübungen', 'answer'],
              ['zweimal pro Woche im Park joggen.', 'clue'],
              ['was essen Sie gern, um gesund zu bleiben?', 'answer'],
            ],
          },
          {
            speaker: 'Felix',
            gender: 'male',
            de: 'Ich koche abends meistens frisch mit viel Gemüse, Linsen oder Reis und trinke über den Tag viel Wasser statt Cola. Und was machen Sie zuerst, wenn Sie im Winter erkältet sind?',
            marks: [
              ['koche abends meistens frisch mit viel Gemüse', 'clue'],
              ['wenn Sie im Winter erkältet sind?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Zuerst trinke ich viel heißen Ingwertee und ruhe mich zu Hause aus. Wenn ich aber Fieber bekomme, gehe ich sofort in die offene Sprechstunde zu meiner Hausärztin. Wie viele Stunden schlafen Sie eigentlich normalerweise pro Nacht?',
            marks: [
              ['trinke ich viel heißen Ingwertee', 'answer'],
              ['gehe ich sofort in die offene Sprechstunde zu meiner Hausärztin.', 'clue'],
              ['Wie viele Stunden schlafen Sie eigentlich normalerweise pro Nacht?', 'answer'],
            ],
          },
          {
            speaker: 'Felix',
            gender: 'male',
            de: 'Unter der Woche versuche ich, sieben bis acht Stunden zu schlafen, weil ich sonst morgens im Kurs sehr müde bin.',
            marks: [['sieben bis acht Stunden zu schlafen', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Das ist wirklich gesund! Vielen Dank für das nette Gespräch.',
            marks: [['Vielen Dank für das nette Gespräch.', 'clue']],
          },
        ],
        examinerWatch: {
          en: 'Turn every one-word card immediately into a full question and stick to polite "Sie" across all four cards. Give two-sentence answers using links like "wenn", "weil", or "zuerst" instead of stopping after three words.',
          ne: 'कार्डको एउटै शब्दबाट तुरुन्तै पूरा प्रश्न बनाउनुहोस् र चारै कार्डमा "Sie" शैली एकरूप राख्नुहोस्। ३ शब्दमा नरोकी "wenn", "weil" वा "zuerst" जोडेर दुई वाक्यमा जवाफ दिनुहोस्।',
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
        promptTitle: 'Thema: Was tun Sie für Ihre Gesundheit?',
        cards: [
          {
            head: 'Punkt 1 · Bewegung im Alltag',
            prompt: 'Wie bleiben Sie fit?',
            cue: 'Jeden Morgen oder nach dem Kurs …',
          },
          {
            head: 'Punkt 2 · Essen & Trinken',
            prompt: 'Was kochen und trinken Sie gern?',
            cue: 'Ich koche oft frisch mit …',
          },
          {
            head: 'Punkt 3 · Bei einer Erkältung',
            prompt: 'Was hilft Ihnen, wenn Sie krank sind?',
            cue: 'Wenn ich Halsschmerzen habe, …',
          },
          {
            head: 'Punkt 4 · Entspannung & Schlaf',
            prompt: 'Wie erholen Sie sich nach einem langen Tag?',
            cue: 'Abends entspanne ich mich mit …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, bitte erzählen Sie uns: Was tun Sie im Alltag für Ihre Gesundheit?',
            en: 'Ms. Shrestha, please tell us: What do you do in everyday life for your health?',
            ne: 'श्रेष्ठ जी, कृपया हामीलाई भन्नुहोस्: तपाईँ दैनिक जीवनमा आफ्नो स्वास्थ्यको लागि के गर्नुहुन्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Noch eine Frage: Gibt es etwas Ungesundes, das Sie trotzdem manchmal sehr gern mögen?',
            en: 'Thank you! One more question: Is there something unhealthy that you still really enjoy sometimes?',
            ne: 'धन्यवाद! एउटा थप प्रश्न: कुनै अस्वस्थ खानेकुरा वा बानी छ जुन तपाईँलाई कहिलेकाहीँ साह्रै मन पर्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, bitte erzählen Sie uns: Was tun Sie im Alltag für Ihre Gesundheit?',
            marks: [['Was tun Sie im Alltag für Ihre Gesundheit?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Was ich für meine Gesundheit tue“. Zuerst zur Bewegung: Jeden Morgen mache ich zehn Minuten einfache Übungen mit einem deutschen Gesundheitspodcast, und zum Deutschkurs gehe ich oft zu Fuß. Beim Essen achte ich darauf, frisch zu kochen – ich mache gern Linsensuppe mit viel Gemüse wie in Kathmandu und trinke jeden Tag mindestens zwei Liter Wasser. Wenn ich doch einmal erkältet bin und Halsschmerzen habe, trinke ich heißen Tee mit Honig, hole mir bei Bedarf Rat in der Apotheke und bleibe im Bett. Zur Entspannung gehe ich abends gern kurz spazieren und versuche, immer vor 23 Uhr zu schlafen.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['mache ich zehn Minuten einfache Übungen mit einem deutschen Gesundheitspodcast', 'answer'],
              ['mache gern Linsensuppe mit viel Gemüse wie in Kathmandu', 'answer'],
              ['trinke ich heißen Tee mit Honig, hole mir bei Bedarf Rat in der Apotheke', 'answer'],
              ['versuche, immer vor 23 Uhr zu schlafen.', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Gibt es etwas Ungesundes, das Sie trotzdem manchmal sehr gern mögen?',
            marks: [['etwas Ungesundes, das Sie trotzdem manchmal sehr gern mögen?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, natürlich! Nach einer schweren Prüfung kaufe ich mir manchmal ein großes Stück Schokoladenkuchen in der Bäckerei, weil das einfach glücklich macht.',
            marks: [
              ['ein großes Stück Schokoladenkuchen', 'answer'],
              ['weil das einfach glücklich macht.', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'A2 gives zero prep time, so open straight away with "Mein Thema ist …" and walk through all four mindmap spokes cleanly ("Zuerst", "Beim Essen", "Wenn ich erkältet bin", "Zur Entspannung"). Answer the examiner’s follow-up naturally with one short personal example.',
          ne: 'A2 मा तयारी समय नहुने भएकाले सिधै "Mein Thema ist …" बाट सुरु गरी चारै बुँदा क्रमशः ("Zuerst", "Beim Essen", "Wenn ich erkältet bin", "Zur Entspannung") जोडेर बोल्नुहोस्। परीक्षकको थप प्रश्नमा छोटो व्यक्तिगत उदाहरणसहित स्वाभाविक जवाफ दिनुहोस्।',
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
          'Sie und Ihr Partner oder Ihre Partnerin möchten am Sonntag gemeinsam eine Runde im Stadtpark joggen gehen und danach einen Tee trinken. Finden Sie anhand Ihres Kalenders eine gemeinsame Zeit und einen Treffpunkt.',
        promptTitle: 'Ihr Kalender: Sonntag – Gemeinsam im Stadtpark joggen',
        cards: [
          {
            head: '09:00 – 11:00 Uhr · Belegt',
            prompt: 'Langes Frühstück & Videotelefonat mit der Familie in Kathmandu',
            cue: 'Absagen: Tut mir leid, vormittags telefoniere ich …',
          },
          {
            head: '11:30 – 13:30 Uhr · Belegt',
            prompt: 'Mittagessen bei Freunden in der Innenstadt',
            cue: 'Absagen: Um 12 Uhr geht es leider nicht, weil …',
          },
          {
            head: '14:00 – 17:00 Uhr · FREI',
            prompt: 'Zeit für Joggen & Tee im Stadtpark',
            cue: 'Vorschlagen: Wie wäre es am Nachmittag um 14:30 oder 15:00 Uhr?',
          },
          {
            head: 'Ab 17:30 Uhr · Belegt',
            prompt: 'Lernen für den Deutschkurs am Montag',
            cue: 'Absagen: Ab 17:30 Uhr muss ich leider …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Felix)',
            gender: 'male',
            de: 'Wir wollen ja am Sonntag zusammen im Stadtpark joggen. Hast du vormittags um 10 Uhr Zeit?',
            en: 'We want to go jogging together in the city park on Sunday. Are you free at 10 in the morning?',
            ne: 'हामी आइतबार सँगै सिटी पार्कमा जगिङ जाने हो नि। के तिमी बिहान १० बजे खाली छौ?',
          },
          {
            speaker: 'Partner (Felix)',
            gender: 'male',
            de: 'Um 14 Uhr habe ich noch meinen Rückenkurs im Studio, aber ab 15 Uhr bin ich frei. Passt dir 15 Uhr direkt am Haupteingang vom Stadtpark?',
            en: 'At 2 PM I still have my back-training class at the studio, but from 3 PM I am free. Does 3 PM right at the main entrance of the city park work for you?',
            ne: '२ बजे त मेरो स्टुडियोमा ढाडको व्यायाम क्लास छ, तर ३ बजेदेखि खाली छु। सिटी पार्कको मुख्य गेटमा ३ बजे मिल्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Felix',
            gender: 'male',
            de: 'Hi Lakshmi! Wann gehen wir am Sonntag im Stadtpark joggen und danach Tee trinken? Hast du vormittags um 10 Uhr Zeit?',
            marks: [['vormittags um 10 Uhr Zeit?', 'trap']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um 10 Uhr kann ich leider nicht, weil ich sonntags immer mit meiner Familie in Kathmandu telefoniere. Danach bin ich zum Mittagessen bei Freunden eingeladen. Wie wäre es am Nachmittag um 14 Uhr?',
            marks: [
              ['um 10 Uhr kann ich leider nicht', 'answer'],
              ['weil ich sonntags immer mit meiner Familie in Kathmandu telefoniere.', 'clue'],
              ['Wie wäre es am Nachmittag um 14 Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Felix',
            gender: 'male',
            de: 'Hm, um 14 Uhr habe ich leider noch meinen Rückenkurs im Studio. Aber ab 15 Uhr bin ich komplett frei! Geht es bei dir um 15 Uhr?',
            marks: [
              ['um 14 Uhr habe ich leider noch meinen Rückenkurs', 'trap'],
              ['ab 15 Uhr bin ich komplett frei!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 15 Uhr passt mir super! Ich muss erst um 17:30 Uhr wieder zu Hause sein, weil ich noch für den Deutschkurs lernen muss. Dann haben wir genug Zeit für eine lockere Runde und einen warmen Tee.',
            marks: [
              ['15 Uhr passt mir super!', 'answer'],
              ['erst um 17:30 Uhr wieder zu Hause sein', 'clue'],
            ],
          },
          {
            speaker: 'Felix',
            gender: 'male',
            de: 'Perfekt! Wo sollen wir uns treffen? Direkt am Haupteingang vom Stadtpark neben dem kleinen Kiosk?',
            marks: [['am Haupteingang vom Stadtpark neben dem kleinen Kiosk?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, gern! Dann treffen wir uns am Sonntag um 15 Uhr am Haupteingang vom Stadtpark. Bis Sonntag!',
            marks: [['am Sonntag um 15 Uhr am Haupteingang vom Stadtpark.', 'answer']],
          },
        ],
        examinerWatch: {
          en: 'Never say yes to a busy calendar slot just to end the task fast! Turn down busy hours politely with your real calendar reason ("weil ich mit meiner Familie telefoniere"), propose your free window (14:00–17:00), adjust smoothly to your partner’s counter-offer, and wrap up by repeating BOTH the agreed time and meeting place.',
          ne: 'छिटो सिध्याउन व्यस्त समयमा कहिल्यै "Ja" नभन्नुहोस्! क्यालेन्डरको खास कारण ("weil ich mit meiner Familie telefoniere") दिएर विनम्र अस्वीकार गर्नुहोस्, आफ्नो खाली समय (१४:००–१७:००) प्रस्ताव गर्नुहोस् र अन्त्यमा पक्का भएको समय र भेट्ने ठाउँ दुवै दोहोर्‍याउनुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_05
