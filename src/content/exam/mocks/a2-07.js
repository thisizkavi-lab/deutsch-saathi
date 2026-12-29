// Goethe-Zertifikat A2 — Übungssatz 07 · Freizeit & Verein
// Theme: Local sports club, music lessons, hiking group, weekend pottery workshop, indoor swimming pool schedule
// 100% original Goethe-calibrated A2 examination: 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_07 = {
  id: 'a2-07',
  level: 'a2',
  title: 'Übungssatz 07 · Freizeit & Verein',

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
          'Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Wählen Sie für die Aufgaben 1 bis 5 die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wann beginnt das Vereinsfest im Lechpark heute?',
          options: [
            { key: 'a', label: 'a', text: 'Um 11 Uhr.' },
            { key: 'b', label: 'b', text: 'Um 12 Uhr 30.' },
            { key: 'c', label: 'c', text: 'Um 14 Uhr.' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Durchsage im Hallenbad',
                gender: 'female',
                de: 'Liebe Gäste der Schwimm-Oase Nord, eine kurze Information für heute Abend! Normalerweise können Sie im 25-Meter-Sportbecken bis 21 Uhr schwimmen. Heute trainiert dort aber unser Schwimmverein ab 18 Uhr 30, deshalb ist das Sportbecken für normale Gäste nur bis 18 Uhr 30 frei. Das warme Familienbecken bleibt wie gewohnt bis 20 Uhr 30 geöffnet.',
                marks: [
                  ['bis 21 Uhr schwimmen', 'trap'],
                  ['ist das Sportbecken für normale Gäste nur bis 18 Uhr 30 frei', 'answer'],
                  ['bis 20 Uhr 30 geöffnet', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Bis wann können normale Gäste heute im 25-Meter-Becken schwimmen?',
                options: [
                  { key: 'a', label: 'a', text: 'Bis 21 Uhr.' },
                  { key: 'b', label: 'b', text: 'Bis 20 Uhr 30.' },
                  { key: 'c', label: 'c', text: 'Bis 18 Uhr 30.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausnahmezeit-Falle (Normalerweise … heute aber)',
                  en: 'Exception-hours trap ("Normalerweise ... heute aber")',
                  ne: 'सामान्य र आजको विशेष समयको जाल',
                },
                evidence: 'deshalb ist das Sportbecken für normale Gäste nur bis 18 Uhr 30 frei.',
                explain: {
                  en: '21:00 is the usual time ("Normalerweise") and 20:30 is for the family pool. Because the swimming club trains today, regular guests can only use the 25-meter sports pool until 18:30 (c).',
                  ne: '२१ बजे सामान्य समय हो ("Normalerweise") र २०:३० परिवार पोखरीको समय हो। आज स्विमिङ क्लबको अभ्यास भएकाले सामान्य पाहुनाले २५ मिटरको स्पोर्ट पोखरीमा १८:३० सम्म मात्र पौडी खेल्न पाउँछन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Frau König (Musikschule Klangwerk)',
                gender: 'female',
                de: 'Guten Tag, Frau Shrestha, hier ist Frau König von der Musikschule Klangwerk. Ich rufe wegen Ihrer Probestunde für Gitarre an. Eigentlich hatten wir den Termin am Donnerstag um 17 Uhr geplant, aber Herr Seidel ist leider krank. Stattdessen können Sie am Freitag um 16 Uhr 15 in Raum 4 kommen. Am Samstag um 15 Uhr haben wir ja unser Schülerkonzert.',
                marks: [
                  ['am Donnerstag um 17 Uhr geplant', 'trap'],
                  ['am Freitag um 16 Uhr 15 in Raum 4 kommen', 'answer'],
                  ['Am Samstag um 15 Uhr', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wann hat Frau Shrestha ihre Probestunde für Gitarre?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Freitag um 16 Uhr 15.' },
                  { key: 'b', label: 'b', text: 'Am Donnerstag um 17 Uhr.' },
                  { key: 'c', label: 'c', text: 'Am Samstag um 15 Uhr.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Terminwechsel-Falle (Eigentlich … Stattdessen)',
                  en: 'Rescheduled-lesson trap ("Eigentlich ... Stattdessen")',
                  ne: 'समय सरेको जाल ("Eigentlich … Stattdessen")',
                },
                evidence: 'Stattdessen können Sie am Freitag um 16 Uhr 15 in Raum 4 kommen.',
                explain: {
                  en: 'Thursday at 17:00 was cancelled because the teacher is ill, and Saturday at 15:00 is a student concert. The new trial lesson is on Friday at 16:15 (a).',
                  ne: 'बिहीबार १७ बजेको समय शिक्षक बिरामी भएकाले रद्द भयो र शनिबार १५ बजे विद्यार्थी कन्सर्ट छ। नयाँ ट्रायल क्लास शुक्रबार १६:१५ मा छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Radiomoderator (Radio Lech-Welle)',
                gender: 'male',
                de: 'Und jetzt unser Freizeit-Tipp für alle kreativen Hörerinnen und Hörer! Im Kulturhof West gibt es am Wochenende wieder einen beliebten Töpferkurs für Anfänger. Normalerweise kostet das ganze Wochenende 58 Euro. Wer sich noch heute bis 18 Uhr anmeldet, zahlt aber nur 44 Euro – Ton und Farben sind schon dabei. Nur eine Schürze können Sie vor Ort für 3 Euro ausleihen.',
                marks: [
                  ['Normalerweise kostet das ganze Wochenende 58 Euro', 'trap'],
                  ['Wer sich noch heute bis 18 Uhr anmeldet, zahlt aber nur 44 Euro', 'answer'],
                  ['für 3 Euro ausleihen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Wie viel kostet der Töpferkurs, wenn man sich heute bis 18 Uhr anmeldet?',
                options: [
                  { key: 'a', label: 'a', text: '58 Euro.' },
                  { key: 'b', label: 'b', text: '44 Euro.' },
                  { key: 'c', label: 'c', text: '3 Euro.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Rabatt- & Leihgebühr-Falle',
                  en: 'Early-bird discount vs. rental fee trap',
                  ne: 'छुट मूल्य र भाडा शुल्क मिसाउने जाल',
                },
                evidence: 'Wer sich noch heute bis 18 Uhr anmeldet, zahlt aber nur 44 Euro – Ton und Farben sind schon dabei.',
                explain: {
                  en: '58 € is the normal price, and 3 € is just for renting an apron. Anyone who registers today by 18:00 pays only 44 € including clay and colors (b).',
                  ne: '५८ युरो सामान्य मूल्य हो र ३ युरो एप्रोन भाडामा लिने शुल्क मात्र हो। आज बेलुका १८ बजेभित्र नाम लेखाएमा माटो र रङसहित ४४ युरो मात्र पर्छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Frau Berger (Wanderverein Lech-Bergfreunde)',
                gender: 'female',
                de: 'Hallo zusammen, hier spricht Sabine Berger von den Lech-Bergfreunden! Eine wichtige Änderung für unsere Sonntagswanderung zum Ammersee: Eigentlich wollten wir um 8 Uhr am Hauptbahnhof auf Gleis 2 starten. Wegen Bauarbeiten fahren aber keine Züge! Deshalb wartet unser Vereinsbus um 8 Uhr 15 direkt am Rathausplatz auf Sie. Zurück kommen wir am Abend am Busbahnhof Ost.',
                marks: [
                  ['am Hauptbahnhof auf Gleis 2 starten', 'trap'],
                  ['wartet unser Vereinsbus um 8 Uhr 15 direkt am Rathausplatz auf Sie', 'answer'],
                  ['am Busbahnhof Ost', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wo trifft sich die Wandergruppe am Sonntagmorgen?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Rathausplatz.' },
                  { key: 'b', label: 'b', text: 'Am Hauptbahnhof, Gleis 2.' },
                  { key: 'c', label: 'c', text: 'Am Busbahnhof Ost.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Treffpunkt-Änderung-Falle (Start vs. Rückkehr)',
                  en: 'Changed meeting-point & return-stop trap',
                  ne: 'भेट्ने ठाउँ फेरिएको र फर्किने स्टपको जाल',
                },
                evidence: 'Deshalb wartet unser Vereinsbus um 8 Uhr 15 direkt am Rathausplatz auf Sie.',
                explain: {
                  en: 'Trains from Hauptbahnhof platform 2 are cancelled due to construction, and Busbahnhof Ost is where they return in the evening. On Sunday morning, the club bus waits at Rathausplatz (a).',
                  ne: 'निर्माण कार्यले गर्दा मुख्य स्टेसन प्लेटफर्म २ बाट रेल चल्दैन, र पूर्वी बसपार्क बेलुका फर्किने ठाउँ हो। आइतबार बिहान क्लबको बस Rathausplatz मा पर्खन्छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Vereinsdurchsage (TSV Süd)',
                gender: 'male',
                de: 'Herzlich willkommen beim Tag der offenen Tür im Sportverein TSV Süd! In Halle 1 läuft noch bis 12 Uhr das Kinderturnen. Und eine kleine Änderung für den Nachmittag: Das kostenlose Tischtennis-Probetraining um 14 Uhr findet heute nicht in Halle 2 statt, weil dort der Boden repariert wird. Bitte gehen Sie stattdessen in Halle 3 gleich neben dem Sportplatz!',
                marks: [
                  ['In Halle 1 läuft noch bis 12 Uhr das Kinderturnen', 'trap'],
                  ['heute nicht in Halle 2 statt', 'trap'],
                  ['gehen Sie stattdessen in Halle 3', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Wo findet das Tischtennis-Probetraining heute Nachmittag statt?',
                options: [
                  { key: 'a', label: 'a', text: 'In Halle 1.' },
                  { key: 'b', label: 'b', text: 'In Halle 2.' },
                  { key: 'c', label: 'c', text: 'In Halle 3.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Raumwechsel-Falle (nicht Halle 2, sondern Halle 3)',
                  en: 'Room-move trap ("nicht Halle 2 ... stattdessen Halle 3")',
                  ne: 'हल सरेको जाल (हल २ होइन, हल ३)',
                },
                evidence: 'Bitte gehen Sie stattdessen in Halle 3 gleich neben dem Sportplatz!',
                explain: {
                  en: 'Hall 1 has children’s gymnastics in the morning, and Hall 2 is closed for floor repairs. Afternoon table tennis moves to Hall 3 (c).',
                  ne: 'हल १ मा बिहान बालबालिकाको जिम्नास्टिक्स छ र हल २ मा भुइँ मर्मत हुँदै छ। दिउँसोको टेबलटेनिस हल ३ मा सारिएको छ (c)।',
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
          'Sie hören ein Gespräch. Sie hören den Text einmal. Wer macht am Freizeit-Samstag im Verein was? Wählen Sie für die Aufgaben 6 bis 10 die passende Aktivität a bis g (a: Gitarre spielen, b: Tischtennis spielen, c: Schwimmen gehen, d: Eine Tasse töpfern, e: Eine Wanderung planen, f: Kuchen backen, g: Fotos machen).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Lakshmi',
          options: [
            { key: 'a', label: 'a', text: 'Gitarre spielen' },
            { key: 'b', label: 'b', text: 'Tischtennis spielen' },
            { key: 'c', label: 'c', text: 'Schwimmen gehen' },
            { key: 'd', label: 'd', text: 'Eine Tasse töpfern' },
            { key: 'e', label: 'e', text: 'Eine Wanderung planen' },
            { key: 'f', label: 'f', text: 'Kuchen backen' },
            { key: 'g', label: 'g', text: 'Fotos machen' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Fabian',
                gender: 'male',
                de: 'Hi Lakshmi! Unser großer Freizeit-Samstag beim Kultur- und Sportverein ist schon übermorgen. Hast du die Liste gesehen, wer was macht?',
                marks: [['Freizeit-Samstag', 'clue']],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ja, genau! Ich freue mich schon total. Ich spiele am Nachmittag mit meiner Gruppe von der Musikschule zwei Lieder auf der Gitarre.',
                marks: [['spiele am Nachmittag mit meiner Gruppe von der Musikschule zwei Lieder auf der Gitarre', 'clue']],
              },
              {
                speaker: 'Fabian',
                gender: 'male',
                de: 'Super, da höre ich auf jeden Fall zu! Und was macht eigentlich Hanna? Backt sie wieder ihren leckeren Apfelkuchen für das Buffet?',
                marks: [
                  ['was macht eigentlich Hanna?', 'clue'],
                  ['ihren leckeren Apfelkuchen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Leider nein, ihr Backofen zu Hause ist kaputt. Deshalb bringt Hanna ihre gute Kamera mit und macht den ganzen Tag Fotos für unsere Vereins-Webseite.',
                marks: [
                  ['Backofen zu Hause ist kaputt', 'clue'],
                  ['macht den ganzen Tag Fotos für unsere Vereins-Webseite', 'answer'],
                ],
              },
              {
                speaker: 'Fabian',
                gender: 'male',
                de: 'Gute Lösung! Und Dario? Spielt er beim Tischtennis-Turnier in der kleinen Halle mit?',
                marks: [
                  ['Und Dario?', 'clue'],
                  ['Tischtennis-Turnier', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Er wollte erst, aber seine Schulter tut seit Dienstag weh. Statt Sport sitzt Dario am Basteltisch und töpfert eine eigene Tasse mit der Gruppe aus dem Atelier.',
                marks: [
                  ['seine Schulter tut seit Dienstag weh', 'clue'],
                  ['töpfert eine eigene Tasse', 'answer'],
                ],
              },
              {
                speaker: 'Fabian',
                gender: 'male',
                de: 'Ach, gute Besserung für ihn! Wer spielt denn dann für unsere Gruppe Tischtennis? Vielleicht Sina – oder geht sie wieder im Hallenbad schwimmen?',
                marks: [
                  ['Vielleicht Sina', 'clue'],
                  ['im Hallenbad schwimmen?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Schwimmen war Sina schon gestern Abend. Am Samstag steht sie topfit an der Platte und spielt im Tischtennis-Turnier gegen die neue Gruppe.',
                marks: [
                  ['Schwimmen war Sina schon gestern Abend', 'trap'],
                  ['spielt im Tischtennis-Turnier', 'answer'],
                ],
              },
              {
                speaker: 'Fabian',
                gender: 'male',
                de: 'Stark! Und Moritz? Ich habe gehört, bei ihm zu Hause wird gerade Kuchen gebacken.',
                marks: [
                  ['Und Moritz?', 'clue'],
                  ['Kuchen gebacken', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das stimmt, aber den Kuchen backt seine Mutter! Moritz sitzt am Infostand und plant mit neuen Gästen unsere nächste Wanderung in die Berge. Und zum Schluss noch Klara: Sie wollte erst beim Töpfern helfen, aber sie hat zu Hause schon genug Schalen. Deshalb geht Klara mit der Jugendgruppe ins Hallenbad nebenan schwimmen.',
                marks: [
                  ['den Kuchen backt seine Mutter', 'trap'],
                  ['Moritz sitzt am Infostand und plant mit neuen Gästen unsere nächste Wanderung', 'answer'],
                  ['Klara', 'clue'],
                  ['geht Klara mit der Jugendgruppe ins Hallenbad nebenan schwimmen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Was macht Hanna am Freizeit-Samstag?',
                options: [
                  { key: 'a', label: 'a', text: 'Gitarre spielen' },
                  { key: 'b', label: 'b', text: 'Tischtennis spielen' },
                  { key: 'c', label: 'c', text: 'Schwimmen gehen' },
                  { key: 'd', label: 'd', text: 'Eine Tasse töpfern' },
                  { key: 'e', label: 'e', text: 'Eine Wanderung planen' },
                  { key: 'f', label: 'f', text: 'Kuchen backen' },
                  { key: 'g', label: 'g', text: 'Fotos machen' },
                ],
                answer: 'g',
                trapTag: {
                  de: 'Defekt-Grund-Falle (Ofen kaputt -> Fotos)',
                  en: 'Broken-oven switch trap (cake -> photos)',
                  ne: 'ओभन बिग्रिएर काम बदलिएको जाल',
                },
                evidence: 'Deshalb bringt Hanna ihre gute Kamera mit und macht den ganzen Tag Fotos für unsere Vereins-Webseite.',
                explain: {
                  en: 'Fabian guesses Hanna is baking apple cake (f), but her oven is broken. Instead she brings her camera and takes photos all day (g).',
                  ne: 'फाबियानले हानाले केक बनाउँछिन् (f) भन्ठान्छन्, तर उनको ओभन बिग्रिएको छ। त्यसैले उनी दिनभरि फोटो खिच्छिन् (g)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Was macht Dario am Freizeit-Samstag?',
                options: [
                  { key: 'a', label: 'a', text: 'Gitarre spielen' },
                  { key: 'b', label: 'b', text: 'Tischtennis spielen' },
                  { key: 'c', label: 'c', text: 'Schwimmen gehen' },
                  { key: 'd', label: 'd', text: 'Eine Tasse töpfern' },
                  { key: 'e', label: 'e', text: 'Eine Wanderung planen' },
                  { key: 'f', label: 'f', text: 'Kuchen backen' },
                  { key: 'g', label: 'g', text: 'Fotos machen' },
                ],
                answer: 'd',
                trapTag: {
                  de: 'Verletzungs-Wechsel-Falle („Statt Sport …“)',
                  en: 'Injury switch trap ("Statt Sport ...")',
                  ne: 'चोट लागेर अर्को काम रोजेको जाल',
                },
                evidence: 'Statt Sport sitzt Dario am Basteltisch und töpfert eine eigene Tasse mit der Gruppe aus dem Atelier.',
                explain: {
                  en: 'Dario wanted to play table tennis (b), but his shoulder hurts. Instead of sports, he sits at the craft table and makes a clay cup (d).',
                  ne: 'डारियो टेबलटेनिस खेल्न चाहन्थे (b), तर उनको काँध दुखेको छ। खेलको सट्टा उनले माटोको कप बनाउँछन् (d)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Was macht Sina am Freizeit-Samstag?',
                options: [
                  { key: 'a', label: 'a', text: 'Gitarre spielen' },
                  { key: 'b', label: 'b', text: 'Tischtennis spielen' },
                  { key: 'c', label: 'c', text: 'Schwimmen gehen' },
                  { key: 'd', label: 'd', text: 'Eine Tasse töpfern' },
                  { key: 'e', label: 'e', text: 'Eine Wanderung planen' },
                  { key: 'f', label: 'f', text: 'Kuchen backen' },
                  { key: 'g', label: 'g', text: 'Fotos machen' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zeitversatz-Falle (gestern schwimmen vs. Samstag Tischtennis)',
                  en: 'Day-shift trap (swam yesterday vs. Saturday match)',
                  ne: 'हिजो र शनिबारको काम छुट्ट्याउने जाल',
                },
                evidence: 'Am Samstag steht sie topfit an der Platte und spielt im Tischtennis-Turnier gegen die neue Gruppe.',
                explain: {
                  en: 'Sina already went swimming yesterday evening (ruling out c). On Saturday she plays in the table tennis tournament (b).',
                  ne: 'सिना हिजो बेलुका नै पौडी खेल्न गइसकेकी थिइन् (c गलत)। शनिबार उनी टेबलटेनिस प्रतियोगितामा खेल्छिन् (b)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Was macht Moritz am Freizeit-Samstag?',
                options: [
                  { key: 'a', label: 'a', text: 'Gitarre spielen' },
                  { key: 'b', label: 'b', text: 'Tischtennis spielen' },
                  { key: 'c', label: 'c', text: 'Schwimmen gehen' },
                  { key: 'd', label: 'd', text: 'Eine Tasse töpfern' },
                  { key: 'e', label: 'e', text: 'Eine Wanderung planen' },
                  { key: 'f', label: 'f', text: 'Kuchen backen' },
                  { key: 'g', label: 'g', text: 'Fotos machen' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Personen-Tausch-Falle (Mutter backt vs. Moritz plant)',
                  en: 'Family-member swap trap (mother bakes vs. Moritz plans)',
                  ne: 'आमा र मोरिट्जको काम साटिने जाल',
                },
                evidence: 'Moritz sitzt am Infostand und plant mit neuen Gästen unsere nächste Wanderung in die Berge.',
                explain: {
                  en: 'Moritz’s mother is the one baking cake (ruling out f). Moritz sits at the info stand and plans the next mountain hike (e).',
                  ne: 'केक त उनकी आमाले पकाउँदै छिन् (f गलत)। मोरिट्ज सूचना डेस्कमा बसेर अर्को हाइकिङको योजना बनाउँछन् (e)।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Was macht Klara am Freizeit-Samstag?',
                options: [
                  { key: 'a', label: 'a', text: 'Gitarre spielen' },
                  { key: 'b', label: 'b', text: 'Tischtennis spielen' },
                  { key: 'c', label: 'c', text: 'Schwimmen gehen' },
                  { key: 'd', label: 'd', text: 'Eine Tasse töpfern' },
                  { key: 'e', label: 'e', text: 'Eine Wanderung planen' },
                  { key: 'f', label: 'f', text: 'Kuchen backen' },
                  { key: 'g', label: 'g', text: 'Fotos machen' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Schluss-Wechsel-Falle (erst Töpfern, dann Hallenbad)',
                  en: 'Final-sentence change-of-plan trap',
                  ne: 'अन्तिम वाक्यमा योजना फेरिने जाल',
                },
                evidence: 'Deshalb geht Klara mit der Jugendgruppe ins Hallenbad nebenan schwimmen.',
                explain: {
                  en: 'Klara first thought about helping with pottery (d), but she already has enough bowls at home, so she goes swimming with the youth group at the indoor pool next door (c).',
                  ne: 'क्लाराले पहिला माटोको काममा सघाउने सोचेकी थिइन् (d), तर घरमा कचौरा पुगिसकेकाले उनी युवा समूहसँग सँगैको इन्डोर स्विमिङ पुलमा पौडी खेल्न जान्छिन् (c)।',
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
                speaker: 'Herr Vogt (Musikgeschäft)',
                gender: 'male',
                de: 'Guten Tag! Suchen Sie ein bestimmtes Instrument?',
                marks: [],
              },
              {
                speaker: 'Katrin',
                gender: 'female',
                de: 'Hallo! Ich möchte endlich selbst Musik machen. Ich habe erst an eine Geige gedacht, aber alle sagen, die ist am Anfang sehr schwer.',
                marks: [
                  ['eine Geige', 'trap'],
                  ['am Anfang sehr schwer', 'clue'],
                ],
              },
              {
                speaker: 'Herr Vogt (Musikgeschäft)',
                gender: 'male',
                de: 'Da haben Ihre Freunde recht. Wie wäre es mit einem Keyboard? Da hören Sie schon in der ersten Woche schöne Melodien.',
                marks: [['mit einem Keyboard?', 'trap']],
              },
              {
                speaker: 'Katrin',
                gender: 'female',
                de: 'Hm, mein Zimmer ist leider viel zu klein für ein Keyboard. Was ist denn das kleine Instrument dort an der Wand?',
                marks: [
                  ['mein Zimmer ist leider viel zu klein für ein Keyboard', 'clue'],
                  ['das kleine Instrument', 'clue'],
                ],
              },
              {
                speaker: 'Herr Vogt (Musikgeschäft)',
                gender: 'male',
                de: 'Das ist eine Ukulele! Sie hat nur vier Saiten, ist leicht zu lernen und kostet nur 55 Euro.',
                marks: [['Das ist eine Ukulele!', 'clue']],
              },
              {
                speaker: 'Katrin',
                gender: 'female',
                de: 'Perfekt, die passt sogar in meinen Rucksack! Dann nehme ich die Ukulele.',
                marks: [['nehme ich die Ukulele', 'answer']],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Welches Instrument kauft die Frau?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine Geige.' },
                  { key: 'b', label: 'b', text: 'Eine Ukulele.' },
                  { key: 'c', label: 'c', text: 'Ein Keyboard.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Drei-Optionen-Ausschluss-Falle',
                  en: 'Three-item elimination trap',
                  ne: 'तीनवटा विकल्प काट्दै जाने जाल',
                },
                evidence: 'Perfekt, die passt sogar in meinen Rucksack! Dann nehme ich die Ukulele.',
                explain: {
                  en: 'A violin (a) is too hard at the start, and a keyboard (c) is too big for her small room. She buys the ukulele (b).',
                  ne: 'भायोलिन (a) सुरुमा निकै गाह्रो हुन्छ र किबोर्ड (c) सानो कोठामा अट्दैन। अन्त्यमा उनले उकुलेले (b) किन्छिन्।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Frau Braun (Töpferkurs)',
                gender: 'female',
                de: 'Hallo Nils, schön, dass du beim Töpfer-Wochenende dabei bist! Weißt du schon, was du heute formen möchtest?',
                marks: [],
              },
              {
                speaker: 'Nils',
                gender: 'male',
                de: 'Ich wollte eigentlich eine große Blumenvase für meine Oma machen.',
                marks: [['eine große Blumenvase', 'trap']],
              },
              {
                speaker: 'Frau Braun (Töpferkurs)',
                gender: 'female',
                de: 'Für den ersten Tag ist eine hohe Vase ziemlich schwierig, die kippt schnell um. Möchtest du vielleicht zuerst einen flachen Teller probieren?',
                marks: [
                  ['ist eine hohe Vase ziemlich schwierig', 'clue'],
                  ['einen flachen Teller', 'trap'],
                ],
              },
              {
                speaker: 'Nils',
                gender: 'male',
                de: 'Teller habe ich zu Hause schon ganz viele im Schrank. Aber im Büro trinke ich jeden Morgen Kaffee – kann ich eine Kaffeetasse töpfern?',
                marks: [
                  ['Teller habe ich zu Hause schon ganz viele', 'clue'],
                  ['kann ich eine Kaffeetasse töpfern?', 'clue'],
                ],
              },
              {
                speaker: 'Frau Braun (Töpferkurs)',
                gender: 'female',
                de: 'Ja, das ist eine tolle Idee für Anfänger! Komm, ich zeige dir, wie du die Kaffeetasse formst.',
                marks: [['wie du die Kaffeetasse formst', 'answer']],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was macht Nils heute im Töpferkurs?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine große Blumenvase.' },
                  { key: 'b', label: 'b', text: 'Einen flachen Teller.' },
                  { key: 'c', label: 'c', text: 'Eine Kaffeetasse.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Vorschlag-Ablehnung-Falle',
                  en: 'Rejected-idea & final-choice trap',
                  ne: 'पहिलाको योजना बदलिने जाल',
                },
                evidence: 'Ja, das ist eine tolle Idee für Anfänger! Komm, ich zeige dir, wie du die Kaffeetasse formst.',
                explain: {
                  en: 'A tall vase is too hard on day one (a), and Nils already owns plenty of plates (b). He decides to make a coffee mug (c).',
                  ne: 'पहिलो दिनमै ठूलो फूलदानी बनाउन गाह्रो हुन्छ (a), र घरमा प्लेट पहिले नै धेरै छन् (b)। त्यसैले उनले कफी कप (c) बनाउँछन्।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Stefan, wir gehen ja morgen mit der Gruppe in den Wald wandern. Soll ich eine große Kanne warmen Tee mitnehmen?',
                marks: [['warmen Tee', 'trap']],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Danke, das brauchst du nicht! Ich habe schon zwei große Thermoskannen eingepackt, das reicht für uns alle.',
                marks: [['das brauchst du nicht!', 'clue']],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh super! Dann mache ich heute Abend einfach ein paar belegte Brötchen für die Pause.',
                marks: [['belegte Brötchen', 'trap']],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Auch nicht nötig, mittags essen wir ja zusammen warm in der Waldhütte. Aber im Wetterbericht steht Regen für den Nachmittag – nimm lieber eine gute Regenjacke mit!',
                marks: [
                  ['Auch nicht nötig', 'clue'],
                  ['nimm lieber eine gute Regenjacke mit!', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Stimmt, daran hätte ich fast nicht gedacht! Ich packe meine Regenjacke gleich in den Rucksack.',
                marks: [['Ich packe meine Regenjacke gleich in den Rucksack', 'answer']],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was packt Lakshmi für die Wanderung ein?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine Regenjacke.' },
                  { key: 'b', label: 'b', text: 'Warmen Tee.' },
                  { key: 'c', label: 'c', text: 'Belegte Brötchen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Doppelte-Ablehnung-Falle („brauchst du nicht / Auch nicht nötig“)',
                  en: 'Double-rejection trap ("not needed" x2)',
                  ne: 'दुई पटक नचाहिने भनिने जाल',
                },
                evidence: 'Ich packe meine Regenjacke gleich in den Rucksack.',
                explain: {
                  en: 'Stefan already brings tea (b) and they will eat lunch at a forest hut so sandwiches aren’t needed (c). Because rain is forecast, Lakshmi packs her rain jacket (a).',
                  ne: 'चिया स्टिफनले नै ल्याउँछन् (b) र दिउँसो वनको रेस्टुरेन्टमा खाने भएकाले स्यान्डविच चाहिँदैन (c)। पानी पर्ने पूर्वानुमान भएकाले लक्ष्मीले रेनकोट (a) बोक्छिन्।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Frau Schuster (Hallenbad-Kasse)',
                gender: 'female',
                de: 'Guten Abend! Einmal Erwachsene für das Schwimmbad?',
                marks: [],
              },
              {
                speaker: 'Herr Özdemir',
                gender: 'male',
                de: 'Guten Abend! Ich möchte jetzt regelmäßig schwimmen. Was kostet denn eine Einzelkarte?',
                marks: [['eine Einzelkarte?', 'trap']],
              },
              {
                speaker: 'Frau Schuster (Hallenbad-Kasse)',
                gender: 'female',
                de: 'Die Einzelkarte kostet 5 Euro 50. Wenn Sie sehr oft kommen, lohnt sich unsere Monatskarte für 48 Euro.',
                marks: [['unsere Monatskarte für 48 Euro', 'trap']],
              },
              {
                speaker: 'Herr Özdemir',
                gender: 'male',
                de: 'Hm, nächsten Monat bin ich zwei Wochen im Urlaub, dann lohnt sich die Monatskarte nicht. Gibt es noch etwas anderes?',
                marks: [['lohnt sich die Monatskarte nicht', 'clue']],
              },
              {
                speaker: 'Frau Schuster (Hallenbad-Kasse)',
                gender: 'female',
                de: 'Ja, die 10er-Karte für 45 Euro! Die bleibt ein ganzes Jahr gültig.',
                marks: [['die 10er-Karte für 45 Euro', 'clue']],
              },
              {
                speaker: 'Herr Özdemir',
                gender: 'male',
                de: 'Das ist ja super! Dann nehme ich heute die 10er-Karte.',
                marks: [['nehme ich heute die 10er-Karte', 'answer']],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Welche Eintrittskarte kauft Herr Özdemir?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine Einzelkarte.' },
                  { key: 'b', label: 'b', text: 'Eine 10er-Karte.' },
                  { key: 'c', label: 'c', text: 'Eine Monatskarte.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Tarif-Vergleich-Falle',
                  en: 'Ticket-comparison trap',
                  ne: 'टिकट विकल्प तुलनाको जाल',
                },
                evidence: 'Das ist ja super! Dann nehme ich heute die 10er-Karte.',
                explain: {
                  en: 'He wants to swim regularly (so not just a single ticket, a), and the monthly pass is not worth it because of his vacation (c). He chooses the 10-visit pass (b).',
                  ne: 'उनी नियमित पौडी खेल्न चाहन्छन् (a होइन), र अर्को महिना छुट्टीमा जाने भएकाले मासिक कार्ड काम लाग्दैन (c होइन)। उनले १० पटकको कार्ड (b) किन्छन्।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Anja, wir wollten uns doch am Mittwochabend beim Sportverein anmelden. Hast du schon in den Kursplan geschaut?',
                marks: [],
              },
              {
                speaker: 'Anja',
                gender: 'female',
                de: 'Ja! Ich hatte erst Lust auf Badminton, aber am Mittwoch sind leider alle Plätze schon voll.',
                marks: [
                  ['Lust auf Badminton', 'trap'],
                  ['alle Plätze schon voll', 'clue'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Schade! Um 18 Uhr gibt es noch Judo für Erwachsene. Wollen wir das testen?',
                marks: [['Judo für Erwachsene', 'trap']],
              },
              {
                speaker: 'Anja',
                gender: 'female',
                de: 'Oh, Kampfsport ist nichts für mich, ich spiele lieber zusammen im Team mit einem Ball. Schau mal hier: Um 19 Uhr startet Volleyball für Anfänger, und es sind noch vier Plätze frei!',
                marks: [
                  ['Kampfsport ist nichts für mich', 'clue'],
                  ['Um 19 Uhr startet Volleyball für Anfänger', 'clue'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Klasse, Volleyball mag ich auch total gern! Dann gehen wir am Mittwoch zusammen zum Volleyball.',
                marks: [['gehen wir am Mittwoch zusammen zum Volleyball', 'answer']],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welchen Sport machen Anja und Philipp am Mittwoch zusammen?',
                options: [
                  { key: 'a', label: 'a', text: 'Badminton.' },
                  { key: 'b', label: 'b', text: 'Judo.' },
                  { key: 'c', label: 'c', text: 'Volleyball.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgebucht- & Abneigungs-Falle',
                  en: 'Full-class & dislike elimination trap',
                  ne: 'सिट भरिएको र मन नपरेको खेल काट्ने जाल',
                },
                evidence: 'Dann gehen wir am Mittwoch zusammen zum Volleyball.',
                explain: {
                  en: 'Badminton is full on Wednesday (a), and Anja does not want martial arts like Judo (b). Both agree to join the beginner Volleyball session (c).',
                  ne: 'बुधबार ब्याडमिन्टनमा सिट भरिसकेको छ (a) र अन्जालाई जुडो मन पर्दैन (b)। दुवै जना बुधबार भलिबल (c) खेल्न जान सहमत हुन्छन्।',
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
          prompt: 'Martin Falk organisiert Wanderungen rund um die Stadt.',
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
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Guten Tag bei Radio Lech-Welle! Heute sprechen wir mit Martin Falk. Herr Falk, Sie leiten die offene Freizeit-Wandergruppe „Augsburg läuft mit“. Haben Sie die Gruppe damals zusammen mit Ihrer Schwester gegründet?',
                marks: [['zusammen mit Ihrer Schwester gegründet?', 'trap']],
              },
              {
                speaker: 'Martin Falk',
                gender: 'male',
                de: 'Hallo zusammen! Nein, meine Schwester geht in ihrer Freizeit viel lieber ins Hallenbad schwimmen. Ich habe die Wandergruppe vor fünf Jahren zusammen mit einem Kollegen aus meinem Büro gestartet, weil wir sonntags mehr draußen sein wollten.',
                marks: [
                  ['Nein, meine Schwester geht in ihrer Freizeit viel lieber ins Hallenbad schwimmen', 'clue'],
                  ['zusammen mit einem Kollegen aus meinem Büro gestartet', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Wie sportlich muss man denn sein, um bei Ihnen mitzuwandern? Braucht man viel Erfahrung in den Bergen?',
                marks: [['viel Erfahrung in den Bergen?', 'trap']],
              },
              {
                speaker: 'Martin Falk',
                gender: 'male',
                de: 'Überhaupt nicht! Unsere normalen Touren sind meistens acht bis zehn Kilometer lang, ganz flach am Fluss entlang oder durch den Wald, und wir machen viele Pausen. Deshalb können auch Anfänger ohne jede Erfahrung ganz entspannt mitgehen.',
                marks: [
                  ['können auch Anfänger ohne jede Erfahrung ganz entspannt mitgehen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Und wie sieht es im Herbst und Winter aus? Machen Sie Pause, wenn es kalt wird, und treffen sich nur im Sommer?',
                marks: [['treffen sich nur im Sommer?', 'trap']],
              },
              {
                speaker: 'Martin Falk',
                gender: 'male',
                de: 'Auf keinen Fall! Wir wandern das ganze Jahr über, auch im November und im Winter. Wenn Schnee liegt, ziehen wir einfach warme Jacken an und trinken unterwegs heißen Tee – gerade diese Wintertouren lieben unsere Gäste besonders.',
                marks: [
                  ['Auf keinen Fall! Wir wandern das ganze Jahr über, auch im November und im Winter', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Viele Hörerinnen und Hörer fragen sich bestimmt: Muss man Mitglied in einem Verein werden oder eine Gebühr für die Wanderung bezahlen?',
                marks: [['eine Gebühr für die Wanderung bezahlen?', 'trap']],
              },
              {
                speaker: 'Martin Falk',
                gender: 'male',
                de: 'Nein, unsere normalen Sonntagswanderungen kosten gar nichts und man muss auch keinen Vereinsbeitrag zahlen. Jede Person bezahlt nur das eigene Busticket oder später den Kaffee im Café.',
                marks: [
                  ['unsere normalen Sonntagswanderungen kosten gar nichts', 'answer'],
                  ['nur das eigene Busticket oder später den Kaffee', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Noch eine letzte Frage von einer Hörerin: Sie hat einen kleinen Hund. Dürfen Hunde bei Ihren Wanderungen mitkommen, oder ist das verboten?',
                marks: [['oder ist das verboten?', 'trap']],
              },
              {
                speaker: 'Martin Falk',
                gender: 'male',
                de: 'Das ist überhaupt kein Problem! Freundliche Hunde an der Leine sind bei uns immer willkommen, oft laufen drei oder vier Hunde fröhlich mit. Nur Fahrräder können wir auf den schmalen Waldwegen leider nicht mitnehmen.',
                marks: [
                  ['Freundliche Hunde an der Leine sind bei uns immer willkommen', 'answer'],
                  ['Nur Fahrräder können wir auf den schmalen Waldwegen leider nicht mitnehmen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Martin Falk hat die Wandergruppe zusammen mit seiner Schwester gegründet.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Personen-Verwechslungs-Falle (Schwester vs. Kollege)',
                  en: 'Person-swap trap (sister vs. coworker)',
                  ne: 'मान्छे साटिने जाल (बहिनी कि सहकर्मी)',
                },
                evidence: 'Ich habe die Wandergruppe vor fünf Jahren zusammen mit einem Kollegen aus meinem Büro gestartet',
                explain: {
                  en: 'His sister prefers indoor swimming. Martin founded the hiking group with a colleague from his office ("mit einem Kollegen aus meinem Büro").',
                  ne: 'उनकी बहिनी त इन्डोर स्विमिङ पुल जान मन पराउँछिन्। मार्टिनले ५ वर्षअघि अफिसको सहकर्मी ("mit einem Kollegen") सँग मिलेर यो समूह सुरु गरेका हुन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Auch Menschen ohne Erfahrung können bei den Wanderungen mitgehen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Bestätigung-Paraphrase (Anfänger ohne jede Erfahrung)',
                  en: 'Beginner-welcome paraphrase check',
                  ne: 'नयाँ मान्छेलाई स्वागत छ भन्ने मिलान',
                },
                evidence: 'Deshalb können auch Anfänger ohne jede Erfahrung ganz entspannt mitgehen.',
                explain: {
                  en: 'The walks are flat with lots of breaks, so beginners without any experience ("Anfänger ohne jede Erfahrung") can easily join.',
                  ne: 'बाटो समथर छ र धेरै विश्राम गरिन्छ, त्यसैले अनुभव नभएका नयाँ मान्छेहरू पनि आरामले हिँड्न सक्छन्। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Die Wandergruppe trifft sich nur im Sommer.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Einschränkungs-Falle („nur im Sommer“ vs. „das ganze Jahr“)',
                  en: 'Narrow-season trap ("only summer" vs. "all year")',
                  ne: '"गर्मीमा मात्र" बनाम "वर्षभरि" को जाल',
                },
                evidence: 'Auf keinen Fall! Wir wandern das ganze Jahr über, auch im November und im Winter.',
                explain: {
                  en: 'He firmly rejects "only in summer" ("Auf keinen Fall!") and says they hike all year long, including winter.',
                  ne: 'उनी "Auf keinen Fall!" भनेर अस्वीकार गर्छन् र नोभेम्बर तथा जाडो यामसहित वर्षभरि हाइकिङ गर्ने बताउँछन्।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Für eine normale Sonntagswanderung muss man kein Geld bezahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Kostenfrei-Paraphrase (kosten gar nichts = kein Geld)',
                  en: 'Free-entry paraphrase ("kosten gar nichts")',
                  ne: 'नि:शुल्क सहभागिताको समानार्थी मिलान',
                },
                evidence: 'Nein, unsere normalen Sonntagswanderungen kosten gar nichts und man muss auch keinen Vereinsbeitrag zahlen.',
                explain: {
                  en: 'Normal Sunday hikes cost nothing ("kosten gar nichts") and require no membership fee; you only pay for your own bus ticket or coffee.',
                  ne: 'आइतबारको सामान्य हाइकिङमा कुनै पैसा लाग्दैन ("kosten gar nichts") र क्लब शुल्क पनि तिर्नुपर्दैन। त्यसैले Richtig सही हो।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Hunde dürfen bei den Wanderungen leider nicht mitkommen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Verbot-Tausch-Falle (Hunde erlaubt vs. Fahrräder nicht)',
                  en: 'Rule-swap trap (dogs welcome vs. bikes not allowed)',
                  ne: 'नियम साटिने जाल (कुकुर पाइन्छ, साइकल पाइँदैन)',
                },
                evidence: 'Freundliche Hunde an der Leine sind bei uns immer willkommen, oft laufen drei oder vier Hunde fröhlich mit.',
                explain: {
                  en: 'Only bicycles are not allowed on narrow trails. Friendly dogs on a leash are always welcome ("immer willkommen"), so the statement is Falsch.',
                  ne: 'साँघुरो वनको बाटोमा साइकल मात्र लान मिल्दैन। डोरीमा बाँधिएका मिलनसार कुकुरहरू सधैँ सँगै आउन पाउँछन् ("immer willkommen"), त्यसैले Falsch हो।',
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
          'Lesen Sie den Blog-Text und die Aufgaben 1 bis 5. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Was hat Lakshmi am Wochenende ausprobiert?',
          options: [
            { key: 'a', label: 'a', text: 'Einen Töpferkurs.' },
            { key: 'b', label: 'b', text: 'Einen Schwimmkurs.' },
            { key: 'c', label: 'c', text: 'Einen Gitarrenkurs.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'article',
            header: 'Ein Wochenende mit Ton und Drehscheibe: Mein erster Töpferkurs',
            subhead: 'Freizeit-Blog „Kreativ in Augsburg“ · Beitrag von Lakshmi Shrestha · 9. November',
            paragraphs: [
              {
                de: 'Nach dem Deutschkurs sitze ich oft noch stundenlang am Laptop. Deshalb wollte ich endlich ein kreatives Hobby mit den Händen ausprobieren. Letzten Sonntag hat mir meine Freundin aus unserer Wandergruppe das kleine Atelier „Tonkunst“ in einem ruhigen Hinterhof empfohlen. Zuerst war ich ein bisschen nervös, weil ich noch nie mit Ton gearbeitet habe.',
                marks: [
                  ['hat mir meine Freundin aus unserer Wandergruppe das kleine Atelier „Tonkunst“ in einem ruhigen Hinterhof empfohlen', 'answer'],
                  ['noch nie mit Ton gearbeitet', 'clue'],
                ],
              },
              {
                de: 'Am Samstagmorgen hat die Kursleiterin Frau Richter uns acht Teilnehmenden zuerst gezeigt, wie man den feuchten Ton richtig knetet. Danach durfte ich sofort an die elektrische Drehscheibe! Meine allererste Tasse ist allerdings schon nach wenigen Sekunden einfach umgefallen. Alle haben herzlich gelacht, und Frau Richter hat mir ruhig erklärt, wie ich meine Hände stillhalte. Am späten Nachmittag standen dann wirklich zwei hübsche Becher und eine kleine Schale auf meinem Brett.',
                marks: [
                  ['Meine allererste Tasse ist allerdings schon nach wenigen Sekunden einfach umgefallen', 'answer'],
                  ['zwei hübsche Becher und eine kleine Schale', 'trap'],
                ],
              },
              {
                de: 'Die Gruppe war wunderbar gemischt: drei Studierende, ein Rentner, eine Bäckerin und zwei Krankenpfleger. In der Mittagspause saßen wir zusammen in der kleinen Küche, tranken Tee und redeten über Sportvereine und Lieblingsmusik. Ton, Schwämme und Werkzeuge lagen schon für alle auf den Holztischen bereit – wir mussten nichts kaufen. Nur ein altes T-Shirt oder eine Schürze von zu Hause war sehr praktisch, weil man schnell schmutzige Hände und Kleidung bekommt.',
                marks: [
                  ['Ton, Schwämme und Werkzeuge lagen schon für alle auf den Holztischen bereit – wir mussten nichts kaufen', 'trap'],
                  ['Nur ein altes T-Shirt oder eine Schürze von zu Hause war sehr praktisch', 'answer'],
                ],
              },
              {
                de: 'Am Sonntagnachmittag haben wir unsere Stücke mit blauer, grüner und weißer Farbe bemalt. Leider konnte ich meine Becher am Sonntagabend noch nicht mit nach Hause nehmen! Die Sachen aus Ton müssen nämlich zuerst zehn Tage langsam trocknen und danach in einen sehr heißen Brennofen. Erst in zwei Wochen am Freitagnachmittag können wir unser fertiges Geschirr im Atelier abholen.',
                marks: [
                  ['konnte ich meine Becher am Sonntagabend noch nicht mit nach Hause nehmen', 'clue'],
                  ['Die Sachen aus Ton müssen nämlich zuerst zehn Tage langsam trocknen und danach in einen sehr heißen Brennofen', 'answer'],
                ],
              },
              {
                de: 'Am Montagmorgen taten meine Finger zwar ein bisschen weh, aber ich war total glücklich. Einmal im Jahr ein Kurs am Wochenende reicht mir jetzt gar nicht mehr! Ich habe mich deshalb gleich für den regelmäßigen Töpfer-Treff jeden Dienstagabend im selben Atelier angemeldet.',
                marks: [
                  ['taten meine Finger zwar ein bisschen weh', 'trap'],
                  ['für den regelmäßigen Töpfer-Treff jeden Dienstagabend im selben Atelier angemeldet', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Wie hat Lakshmi von dem Töpferkurs erfahren?',
            options: [
              { key: 'a', label: 'a', text: 'Über eine Anzeige am Laptop.' },
              { key: 'b', label: 'b', text: 'Von ihrer Lehrerin im Deutschkurs.' },
              { key: 'c', label: 'c', text: 'Durch eine Freundin aus ihrer Wandergruppe.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Stichwort-Ablenkung (Laptop / Deutschkurs vs. Freundin)',
              en: 'Keyword-distractor trap (laptop / German class vs. friend)',
              ne: 'शब्द जाल (ल्यापटप र जर्मन क्लास बनाम साथी)',
            },
            evidence: 'Letzten Sonntag hat mir meine Freundin aus unserer Wandergruppe das kleine Atelier „Tonkunst“ in einem ruhigen Hinterhof empfohlen.',
            explain: {
              en: 'She mentions her German class and laptop only as reasons she wanted a hands-on hobby. It was a friend from her hiking group who recommended the studio (c).',
              ne: 'उनले जर्मन क्लास र ल्यापटपको कुरा त हातले गर्ने नयाँ सोख खोज्नुको कारणमा मात्र गरेकी हुन्। स्टुडियोको सिफारिस हाइकिङ समूहकी साथीले गरेकी हुन् (c)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Was ist bei Lakshmis erstem Versuch an der Drehscheibe passiert?',
            options: [
              { key: 'a', label: 'a', text: 'Ihre erste Tasse ist gleich umgefallen.' },
              { key: 'b', label: 'b', text: 'Sie hat sofort zwei perfekte Becher geformt.' },
              { key: 'c', label: 'c', text: 'Sie durfte am ersten Tag noch nicht an die Drehscheibe.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Anfang-vs.-Ende-Falle (erster Versuch vs. später Nachmittag)',
              en: 'First-try vs. afternoon-result trap',
              ne: 'सुरुको प्रयास र दिउँसोको नतिजा छुट्याउने जाल',
            },
            evidence: 'Meine allererste Tasse ist allerdings schon nach wenigen Sekunden einfach umgefallen.',
            explain: {
              en: 'The two nice mugs came later in the afternoon (ruling out b), and she could use the wheel right away (ruling out c). Her very first cup tipped over within seconds (a).',
              ne: 'दुईवटा राम्रा कप त दिउँसो मात्र बनेका हुन् (b गलत), र उनले सुरुमै चक्का चलाउन पाइन् (c गलत)। उनको पहिलो कप केही सेकेन्डमै लड्यो (a)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Was war gut von zu Hause mitzubringen?',
            options: [
              { key: 'a', label: 'a', text: 'Eigenen Ton und spezielles Werkzeug.' },
              { key: 'b', label: 'b', text: 'Ein altes T-Shirt oder eine Schürze.' },
              { key: 'c', label: 'c', text: 'Schwämme und bunte Farben.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Bereitgestellt-vs.-Mitbringen-Falle',
              en: 'Provided-supplies vs. bring-your-own trap',
              ne: 'स्टुडियोले दिने र घरबाट ल्याउने सामानको जाल',
            },
            evidence: 'Nur ein altes T-Shirt oder eine Schürze von zu Hause war sehr praktisch, weil man schnell schmutzige Hände und Kleidung bekommt.',
            explain: {
              en: 'Clay, sponges, and tools were already provided on the tables ("wir mussten nichts kaufen"). Only an old T-shirt or apron from home was helpful (b).',
              ne: 'माटो, स्पन्ज र औजार टेबलमै तयार थिए ("wir mussten nichts kaufen")। घरबाट पुरानो टिसर्ट वा एप्रोन मात्र ल्याउनु उपयोगी थियो (b)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Warum konnte Lakshmi ihre Becher am Sonntagabend noch nicht mitnehmen?',
            options: [
              { key: 'a', label: 'a', text: 'Sie müssen erst trocknen und dann im Ofen gebrannt werden.' },
              { key: 'b', label: 'b', text: 'Sie waren am Sonntag noch gar nicht bemalt.' },
              { key: 'c', label: 'c', text: 'Das Atelier war am Sonntagabend schon geschlossen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Prozess-Grund-Prüfung („nämlich zuerst … und danach“)',
              en: 'Two-step drying & firing reason check',
              ne: 'सुकाउने र पोल्ने प्रक्रियाको कारण जाँच',
            },
            evidence: 'Die Sachen aus Ton müssen nämlich zuerst zehn Tage langsam trocknen und danach in einen sehr heißen Brennofen.',
            explain: {
              en: 'They already painted the pieces on Sunday afternoon (ruling out b). The clay items first have to dry for ten days and then go into a hot kiln (a).',
              ne: 'रङ त आइतबार दिउँसो नै लगाइसकेका थिए (b गलत)। माटोका भाँडा पहिला १० दिन सुकाएर तातो भट्टीमा पोल्नुपर्ने भएकाले लान मिलेन (a)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Was möchte Lakshmi in Zukunft machen?',
            options: [
              { key: 'a', label: 'a', text: 'Sie will nicht mehr töpfern, weil ihre Finger wehgetan haben.' },
              { key: 'b', label: 'b', text: 'Sie möchte einmal im Jahr einen Kurs am Wochenende besuchen.' },
              { key: 'c', label: 'c', text: 'Sie möchte regelmäßig am Dienstagabend im Atelier töpfern.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kontrast-Wende-Falle („zwar … aber / gar nicht mehr“)',
              en: 'Concession & upgrade pivot trap',
              ne: 'नियमित क्लब रोज्ने मोडको जाल',
            },
            evidence: 'Ich habe mich deshalb gleich für den regelmäßigen Töpfer-Treff jeden Dienstagabend im selben Atelier angemeldet.',
            explain: {
              en: 'Her fingers only hurt a bit on Monday ("zwar … aber"), and once a year is not enough for her now. She signed up for the regular Tuesday evening pottery club (c).',
              ne: 'सोमबार औँला अलिकति दुखे पनि उनी निकै खुसी भइन् र वर्षमा एक पटकले उनलाई नपुग्ने भयो। उनले मंगलबार बेलुकाको नियमित समूहमा नाम लेखाइन् (c)।',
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
          'Lesen Sie die Informationstafel vom Hallenbad und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie viel kostet eine Tageskarte für Studierende mit Ausweis?',
          options: [
            { key: 'a', label: 'a', text: '5,50 Euro.' },
            { key: 'b', label: 'b', text: '3,50 Euro.' },
            { key: 'c', label: 'c', text: '2,00 Euro.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Hallenbad „Schwimm-Oase Nord“ – Beckenplan, Kurse & Hausordnung',
            subhead:
              'Öffnungszeiten: Mo–Fr 06:30–21:00 Uhr · Sa & So 08:00–20:00 Uhr · Kassenschluss jeweils 45 Minuten vor Ende',
            paragraphs: [
              {
                de: 'Eingang & Kasse (EG): Eintritt Tageskarte für Erwachsene 5,50 Euro, Ermäßigt (Schüler, Studierende und Rentner mit Ausweis) 3,50 Euro, Kinder unter 6 Jahren frei. 10er-Karte für Erwachsene: 48 Euro. Schwimmbrillen und Handtücher können Sie an der Kasse gegen 2 Euro Gebühr ausleihen. Bitte beachten Sie: Kassenschluss ist immer 45 Minuten vor Ende der Öffnungszeit (Montag bis Freitag um 20:15 Uhr, am Wochenende um 19:15 Uhr).',
                marks: [
                  ['Ermäßigt (Schüler, Studierende und Rentner mit Ausweis) 3,50 Euro', 'clue'],
                  ['Kassenschluss ist immer 45 Minuten vor Ende der Öffnungszeit (Montag bis Freitag um 20:15 Uhr', 'answer'],
                ],
              },
              {
                de: 'Sportbecken (25 Meter, 27 °C): Geöffnet für alle Schwimmer, außer zu den festen Vereinszeiten. Dienstag und Donnerstag von 17:00 bis 19:00 Uhr sind Bahnen 1 bis 4 für den Schwimmverein reserviert; Bahnen 5 und 6 bleiben für normale Gäste frei. Am Mittwochmorgen von 06:30 bis 08:00 Uhr findet unser ruhiges Frühschwimmen statt.',
                marks: [
                  ['Bahnen 1 bis 4 für den Schwimmverein reserviert', 'trap'],
                  ['Bahnen 5 und 6 bleiben für normale Gäste frei', 'answer'],
                ],
              },
              {
                de: 'Familien- & Kursbecken (31 °C): Ideal für Kinder, Anfänger und Wassergymnastik. Jeden Montag um 18:00 Uhr: Wassergymnastik für alle Altersgruppen (im normalen Eintritt enthalten, keine Anmeldung nötig). Jeden Samstag von 10:00 bis 11:30 Uhr: Schwimmkurs für Kinder ab 5 Jahren (Anmeldung nur online, 60 Euro für 8 Termine).',
                marks: [
                  ['Jeden Montag um 18:00 Uhr: Wassergymnastik für alle Altersgruppen (im normalen Eintritt enthalten, keine Anmeldung nötig)', 'answer'],
                  ['Anmeldung nur online, 60 Euro für 8 Termine', 'trap'],
                ],
              },
              {
                de: 'Sauna & Ruheraum (1. Stock): Geöffnet täglich ab 10:00 Uhr (Kombi-Eintritt mit Hallenbad: 14 Euro). Jeden Dienstag von 14:00 bis 20:00 Uhr ist Damensauna – in dieser Zeit haben nur Frauen Zutritt zur Sauna. Bitte bringen Sie ein großes Saunatuch mit.',
                marks: [
                  ['Geöffnet täglich ab 10:00 Uhr', 'trap'],
                  ['Jeden Dienstag von 14:00 bis 20:00 Uhr ist Damensauna – in dieser Zeit haben nur Frauen Zutritt zur Sauna', 'answer'],
                ],
              },
              {
                de: 'Umkleiden & Schließfächer: Für die Schränke brauchen Sie eine 2-Euro-Münze als Pfand (Sie bekommen die Münze am Ende wieder zurück). Föhne an der Wand sind kostenlos. Wertsachen wie Uhren oder Schlüssel können Sie direkt an der Kasse abgeben.',
                marks: [
                  ['2-Euro-Münze als Pfand', 'clue'],
                  ['Föhne an der Wand sind kostenlos', 'clue'],
                ],
              },
              {
                de: 'Bistro „Welle“ & Hausregeln: Warme Snacks, Kaffee und kalte Getränke direkt neben dem Eingang (täglich 10:00–19:00 Uhr). Eigene Getränke in Plastikflaschen dürfen mit in die Halle, aber Glasflaschen und Essen sind am Beckenrand streng verboten! Vor dem Schwimmen bitte immer gründlich duschen.',
                marks: [
                  ['täglich 10:00–19:00 Uhr', 'trap'],
                  ['Eigene Getränke in Plastikflaschen dürfen mit in die Halle', 'answer'],
                  ['Glasflaschen und Essen sind am Beckenrand streng verboten!', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie möchten am Freitagabend noch schwimmen gehen. Bis wann können Sie spätestens eine Eintrittskarte kaufen?',
            options: [
              { key: 'a', label: 'a', text: 'Bis 21:00 Uhr.' },
              { key: 'b', label: 'b', text: 'Bis 20:15 Uhr.' },
              { key: 'c', label: 'c', text: 'Bis 19:15 Uhr.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Schließzeit-vs.-Kassenschluss-Falle',
              en: 'Pool-close vs. ticket-desk-close trap',
              ne: 'पुल बन्द र टिकट काउन्टर बन्द हुने समयको जाल',
            },
            evidence: 'Kassenschluss ist immer 45 Minuten vor Ende der Öffnungszeit (Montag bis Freitag um 20:15 Uhr, am Wochenende um 19:15 Uhr).',
            explain: {
              en: '21:00 is when the whole pool closes, and 19:15 is the weekend ticket cut-off. Monday to Friday (including Friday evening), the ticket desk closes at 20:15 (b).',
              ne: '२१:०० पूरै पुल बन्द हुने समय हो र १९:१५ शनिबार–आइतबारको टिकट बन्द समय हो। सोमबारदेखि शुक्रबारसम्म टिकट काउन्टर २०:१५ मा बन्द हुन्छ (b)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie sind kein Mitglied im Schwimmverein und kommen am Dienstag um 18:00 Uhr. Können Sie im Sportbecken schwimmen?',
            options: [
              { key: 'a', label: 'a', text: 'Ja, auf den Bahnen 5 und 6.' },
              { key: 'b', label: 'b', text: 'Nein, das ganze Sportbecken ist bis 19:00 Uhr für den Verein reserviert.' },
              { key: 'c', label: 'c', text: 'Nein, am Dienstag findet dort das Frühschwimmen statt.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Teilreservierungs-Falle (Bahnen 1–4 vs. 5–6)',
              en: 'Partial-lane reservation trap (lanes 1–4 vs. 5–6)',
              ne: 'केही लेन मात्र रिजर्भ भएको जाल',
            },
            evidence: 'Dienstag und Donnerstag von 17:00 bis 19:00 Uhr sind Bahnen 1 bis 4 für den Schwimmverein reserviert; Bahnen 5 und 6 bleiben für normale Gäste frei.',
            explain: {
              en: 'Only lanes 1 to 4 are reserved for the swimming club on Tuesday from 17:00 to 19:00; lanes 5 and 6 remain open for regular visitors (a).',
              ne: 'मंगलबार १७:०० देखि १९:०० सम्म लेन १ देखि ४ मात्र क्लबका लागि रिजर्भ छन्; लेन ५ र ६ सामान्य पाहुनाका लागि खुला रहन्छन् (a)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Was gilt für die Wassergymnastik am Montagabend?',
            options: [
              { key: 'a', label: 'a', text: 'Sie kostet 60 Euro extra.' },
              { key: 'b', label: 'b', text: 'Man muss sich vorher online anmelden.' },
              { key: 'c', label: 'c', text: 'Sie kostet nichts extra und man braucht keine Anmeldung.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Nachbarkurs-Verwechslungs-Falle (Wassergymnastik vs. Kinderkurs)',
              en: 'Neighboring-course swap trap (aqua-fit vs. kids’ class)',
              ne: 'अर्को कोर्सको नियम साटिने जाल',
            },
            evidence: 'Jeden Montag um 18:00 Uhr: Wassergymnastik für alle Altersgruppen (im normalen Eintritt enthalten, keine Anmeldung nötig).',
            explain: {
              en: 'Online registration and 60 € apply only to Saturday’s kids’ swim course. Monday aqua-aerobics is included in regular admission with no sign-up needed (c).',
              ne: 'अनलाइन दर्ता र ६० युरो त शनिबारको बच्चाको कोर्सको लागि मात्र हो। सोमबारको वाटर जिम्नास्टिक्स सामान्य टिकटमै पर्छ र नाम लेखाउनुपर्दैन (c)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Herr Keller möchte am Dienstag um 16:00 Uhr in die Sauna gehen. Was erfährt er auf der Informationstafel?',
            options: [
              { key: 'a', label: 'a', text: 'Die Sauna öffnet dienstags erst um 18:00 Uhr.' },
              { key: 'b', label: 'b', text: 'Am Dienstagnachmittag dürfen nur Frauen in die Sauna.' },
              { key: 'c', label: 'c', text: 'Die Sauna ist am Dienstag ganz geschlossen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Sonderregel-Falle (Damensauna)',
              en: 'Special-access rule trap ("Damensauna")',
              ne: 'महिला विशेष समयको नियम जाल ("Damensauna")',
            },
            evidence: 'Jeden Dienstag von 14:00 bis 20:00 Uhr ist Damensauna – in dieser Zeit haben nur Frauen Zutritt zur Sauna.',
            explain: {
              en: 'The sauna opens daily at 10:00, not 18:00, and is not closed — but Tuesdays from 14:00 to 20:00 are women-only ("Damensauna"), so Herr Keller cannot enter at 16:00 (b).',
              ne: 'साउना दैनिक १० बजे नै खुल्छ र बन्द हुँदैन — तर मंगलबार १४:०० देखि २०:०० सम्म महिलाका लागि मात्र ("Damensauna") खुला हुन्छ (b)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Was dürfen Gäste mit an den Beckenrand nehmen?',
            options: [
              { key: 'a', label: 'a', text: 'Eigene Getränke in Plastikflaschen.' },
              { key: 'b', label: 'b', text: 'Eigene Getränke in Glasflaschen.' },
              { key: 'c', label: 'c', text: 'Brote und Obst aus der eigenen Tasche.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Erlaubt-vs.-Verboten-Falle (Plastik vs. Glas & Essen)',
              en: 'Allowed vs. forbidden rule trap',
              ne: 'पाइने र नपाइने कुराको जाल',
            },
            evidence: 'Eigene Getränke in Plastikflaschen dürfen mit in die Halle, aber Glasflaschen und Essen sind am Beckenrand streng verboten!',
            explain: {
              en: 'Glass bottles (b) and food (c) are strictly forbidden poolside. Only your own drinks in plastic bottles ("in Plastikflaschen") are allowed inside the pool hall (a).',
              ne: 'सिसाको बोतल (b) र खानेकुरा (c) पोखरीको छेउमा सख्त मनाही छ। प्लास्टिकको बोतलमा आफ्ना पेय पदार्थ मात्र लान पाइन्छ (a)।',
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
          'Lesen Sie die E-Mail und die Aufgaben 11 bis 15. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Warum schreibt Sabine Hartmann an Frau Shrestha?',
          options: [
            { key: 'a', label: 'a', text: 'Sie sucht eine neue Trainerin für den Verein.' },
            { key: 'b', label: 'b', text: 'Sie möchte ein Probetraining absagen.' },
            { key: 'c', label: 'c', text: 'Sie schickt wichtige Infos für den Start im Sportverein.' },
          ],
          answer: 'c',
        },
        documents: [
          {
            docType: 'email',
            header: 'Herzlich willkommen beim Sportverein TSV Lechfeld – Infos zum Start!',
            subhead: 'Von: info@tsv-lechfeld.de · An: lakshmi.shrestha@postbox.de · Datum: 4. Mai',
            paragraphs: [
              {
                de: 'Liebe Frau Shrestha, wir freuen uns sehr, dass Sie sich nach Ihrem Probetraining gestern für unseren Sportverein TSV Lechfeld angemeldet haben! Ihr Badminton-Training für Anfänger findet normalerweise immer montags von 18:30 bis 20:00 Uhr in der Sporthalle Ost (Mozartstraße 12) statt. Achtung: Nur am kommenden Montag, dem 11. Mai, trainiert Ihre Gruppe wegen einer Schulveranstaltung ausnahmsweise in der kleinen Turnhalle neben dem Fußballplatz.',
                marks: [
                  ['normalerweise immer montags von 18:30 bis 20:00 Uhr in der Sporthalle Ost', 'trap'],
                  ['Nur am kommenden Montag, dem 11. Mai, trainiert Ihre Gruppe wegen einer Schulveranstaltung ausnahmsweise in der kleinen Turnhalle neben dem Fußballplatz', 'answer'],
                ],
              },
              {
                de: 'Für das Training brauchen Sie saubere Sportschuhe mit heller Sohle, weil dunkle Sohlen schwarze Streifen auf dem Hallenboden machen. Einen eigenen Badmintonschläger müssen Sie am Anfang noch nicht kaufen – wir leihen neuen Mitgliedern in den ersten vier Wochen kostenlos Schläger und Bälle aus. Danach hilft Ihnen unser Trainer Herr Yilmaz gern bei der Auswahl.',
                marks: [
                  ['brauchen Sie saubere Sportschuhe mit heller Sohle', 'answer'],
                  ['Einen eigenen Badmintonschläger müssen Sie am Anfang noch nicht kaufen', 'trap'],
                  ['leihen neuen Mitgliedern in den ersten vier Wochen kostenlos Schläger und Bälle aus', 'answer'],
                ],
              },
              {
                de: 'Ihr Mitgliedsbeitrag beträgt für Studierende 12 Euro im Monat (statt 22 Euro für Berufstätige). Bitte bringen Sie zum ersten Training eine Kopie Ihres Studentenausweises mit, damit wir den günstigeren Preis eintragen können. Das Geld wird immer am ersten Tag des Monats automatisch von Ihrem Konto abgebucht – Sie müssen nichts bar bezahlen.',
                marks: [
                  ['bringen Sie zum ersten Training eine Kopie Ihres Studentenausweises mit', 'answer'],
                  ['immer am ersten Tag des Monats automatisch von Ihrem Konto abgebucht – Sie müssen nichts bar bezahlen', 'answer'],
                ],
              },
              {
                de: 'Noch ein schöner Termin zum Kennenlernen: Am Samstag, dem 23. Mai, machen wir um 15:00 Uhr unser großes Vereins-Sommerfest auf der Wiese hinter dem Vereinsheim. Alle neuen Mitglieder sind herzlich eingeladen, und Sie dürfen gern eine Freundin oder einen Freund mitbringen! Für Getränke und Grillwürstchen sorgt der Verein. Bitte antworten Sie mir bis zum 18. Mai kurz per E-Mail, ob Sie zum Fest kommen. Sportliche Grüße, Sabine Hartmann (Büro TSV Lechfeld)',
                marks: [
                  ['Für Getränke und Grillwürstchen sorgt der Verein', 'trap'],
                  ['antworten Sie mir bis zum 18. Mai kurz per E-Mail, ob Sie zum Fest kommen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Wo trainiert Frau Shresthas Gruppe am Montag, dem 11. Mai?',
            options: [
              { key: 'a', label: 'a', text: 'In der kleinen Turnhalle neben dem Fußballplatz.' },
              { key: 'b', label: 'b', text: 'In der Sporthalle Ost in der Mozartstraße 12.' },
              { key: 'c', label: 'c', text: 'Draußen auf der Wiese hinter dem Vereinsheim.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ausnahme-Ort-Falle („normalerweise … Nur am 11. Mai“)',
              en: 'One-day venue change trap ("normalerweise ... ausnahmsweise")',
              ne: 'एक दिनका लागि ठाउँ बदलिएको जाल',
            },
            evidence: 'Nur am kommenden Montag, dem 11. Mai, trainiert Ihre Gruppe wegen einer Schulveranstaltung ausnahmsweise in der kleinen Turnhalle neben dem Fußballplatz.',
            explain: {
              en: 'Sporthalle Ost is the regular gym ("normalerweise"), and the meadow is for the summer festival on 23 May. On 11 May specifically, training moves to the small gym next to the football field (a).',
              ne: 'Sporthalle Ost सामान्य हल हो र चौर त २३ मे को पार्टीको ठाउँ हो। ११ मे का दिन मात्र फुटबल मैदानसँगैको सानो जिममा अभ्यास हुन्छ (a)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Welche Schuhe braucht Frau Shrestha für das Badminton-Training?',
            options: [
              { key: 'a', label: 'a', text: 'Dunkle Laufschuhe von draußen.' },
              { key: 'b', label: 'b', text: 'Spezielle Schuhe, die der Verein kostenlos ausleiht.' },
              { key: 'c', label: 'c', text: 'Saubere Sportschuhe mit heller Sohle.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ausrüstungs- & Verwechslungs-Falle (Schuhe vs. Schläger)',
              en: 'Gear-rule trap (shoes vs. free loan racket)',
              ne: 'जुत्ता र नि:शुल्क र्‍याकेट छुट्याउने जाल',
            },
            evidence: 'Für das Training brauchen Sie saubere Sportschuhe mit heller Sohle, weil dunkle Sohlen schwarze Streifen auf dem Hallenboden machen.',
            explain: {
              en: 'Dark soles leave black marks on the gym floor (ruling out a), and the club only lends rackets and shuttlecocks, not shoes (ruling out b). She needs clean sports shoes with light soles (c).',
              ne: 'गाढा सोलले हलको भुइँमा कालो दाग पार्छ (a गलत) र क्लबले जुत्ता होइन, र्‍याकेट र बल मात्र दिन्छ (b गलत)। उनले हल्का सोल भएको सफा स्पोर्ट जुत्ता लानुपर्छ (c)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Wie lange leiht der Verein neuen Mitgliedern einen Schläger kostenlos aus?',
            options: [
              { key: 'a', label: 'a', text: 'Nur bei einem Probetraining.' },
              { key: 'b', label: 'b', text: 'In den ersten vier Wochen.' },
              { key: 'c', label: 'c', text: 'Während des ganzen ersten Jahres.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zeitraum-Prüfung (erste vier Wochen)',
              en: 'Exact loan-period check (first 4 weeks)',
              ne: 'सही समयावधि जाँच (पहिलो चार हप्ता)',
            },
            evidence: 'wir leihen neuen Mitgliedern in den ersten vier Wochen kostenlos Schläger und Bälle aus.',
            explain: {
              en: 'New members do not need to buy a racket right away because the club lends rackets and shuttlecocks free during the first four weeks (b).',
              ne: 'नयाँ सदस्यले सुरुमै र्‍याकेट किन्नुपर्दैन, क्लबले पहिलो चार हप्तासम्म नि:शुल्क र्‍याकेट र बल दिन्छ (b)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Wie bezahlt Frau Shrestha den Mitgliedsbeitrag?',
            options: [
              { key: 'a', label: 'a', text: 'Der Verein bucht das Geld jeden Monat automatisch vom Konto ab.' },
              { key: 'b', label: 'b', text: 'Sie bezahlt jedes Mal bar beim Trainer Herrn Yilmaz.' },
              { key: 'c', label: 'c', text: 'Sie überweist 22 Euro am Monatsende.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zahlungsart- & Tarif-Falle (Abbuchung vs. bar)',
              en: 'Direct-debit vs. cash payment trap',
              ne: 'बैंक खाताबाट काटिने र नगद तिर्ने जाल',
            },
            evidence: 'Das Geld wird immer am ersten Tag des Monats automatisch von Ihrem Konto abgebucht – Sie müssen nichts bar bezahlen.',
            explain: {
              en: 'She pays nothing in cash (ruling out b), and 22 € is for full-time workers, not students (ruling out c). The club automatically debits the fee from her account on the 1st of each month (a).',
              ne: 'नगद केही तिर्नुपर्दैन (b गलत) र २२ युरो जागिर खानेको शुल्क हो (c गलत)। हरेक महिनाको १ गते खाताबाट आफैँ पैसा काटिन्छ (a)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Was soll Frau Shrestha bis zum 18. Mai machen?',
            options: [
              { key: 'a', label: 'a', text: 'Getränke für das Sommerfest kaufen.' },
              { key: 'b', label: 'b', text: 'Per E-Mail antworten, ob sie zum Sommerfest kommt.' },
              { key: 'c', label: 'c', text: 'Einen eigenen Badmintonschläger bestellen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Frist-Aufgabe-Prüfung (bis zum 18. Mai)',
              en: 'RSVP deadline action check (by 18 May)',
              ne: '१८ मे भित्र गर्नुपर्ने कामको जाँच',
            },
            evidence: 'Bitte antworten Sie mir bis zum 18. Mai kurz per E-Mail, ob Sie zum Fest kommen.',
            explain: {
              en: 'The club handles drinks and sausages itself (ruling out a). By 18 May, Frau Hartmann simply asks for a short email reply saying whether Lakshmi is coming to the festival (b).',
              ne: 'पेय पदार्थ र खानेकुरा क्लब आफैँले मिलाउँछ (a गलत)। १८ मे भित्र पार्टीमा आउने कि नआउने भनेर छोटो इमेल जवाफ पठाउन भनिएको छ (b)।',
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
          'Lesen Sie die sechs Freizeit-Anzeigen a bis f und die Aufgaben 16 bis 20. Welche Anzeige passt zu welcher Person? Wählen Sie a bis f. Wenn keine Anzeige passt, wählen Sie 0. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Leon (13) liebt Ballsport und sucht nach der Schule einen Sportverein für Fußball oder Basketball.',
          answer: 'f · Jugend-Sportclub „Kick & Fit“ (10–16 Jahre)',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–f',
            cards: [
              {
                key: 'a',
                title: 'Musikschule Saitenspiel – Gitarre & Klavier für Erwachsene',
                meta: 'Zentrum · Di–Fr ab 17:00 Uhr',
                de: 'Sie wollten schon immer ein Instrument spielen? Unser Abendunterricht ist ideal für Berufstätige und absolute Anfänger! In kleinen Gruppen oder einzeln lernen Sie schnell erste Lieder. Leihgitarren sind in den ersten 3 Monaten kostenlos dabei, und Ihre erste Probestunde ist gratis. 48 Euro im Monat.',
                marks: [
                  ['Abendunterricht ist ideal für Berufstätige und absolute Anfänger!', 'answer'],
                  ['Leihgitarren sind in den ersten 3 Monaten kostenlos dabei, und Ihre erste Probestunde ist gratis', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Töpfer-Atelier „Ton & Zeit“ – Wochenend-Workshop',
                meta: 'Kulturhof West · Sa & So 10:00–15:00 Uhr',
                de: 'Formen Sie eigene Tassen, Schalen und kleine Teller an der Drehscheibe! Unser Wochenendkurs ist speziell für Anfänger ohne Vorkenntnisse gedacht. Teilnahmegebühr: 55 Euro – Ton, Farben und das Brennen im Ofen sind komplett im Preis enthalten. Anmeldung per E-Mail oder Telefon.',
                marks: [
                  ['Formen Sie eigene Tassen, Schalen und kleine Teller', 'answer'],
                  ['Wochenendkurs ist speziell für Anfänger ohne Vorkenntnisse gedacht', 'answer'],
                  ['Ton, Farben und das Brennen im Ofen sind komplett im Preis enthalten', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Bergclub „Gipfelsturm“ – Schnelle Tagestouren in den Alpen',
                meta: 'Treffpunkt: Hauptbahnhof · Jeden Sonntag 06:00 Uhr',
                de: 'Für sehr fitte Wanderer mit guter Bergausrüstung! Jeden Sonntag wandern wir 18 bis 24 Kilometer und über 1.000 Höhenmeter ab 6:00 Uhr. Teilnahme nur für Mitglieder ab 18 Jahren (Jahresbeitrag 95 Euro), Hunde sind leider nicht erlaubt.',
                marks: [
                  ['18 bis 24 Kilometer und über 1.000 Höhenmeter', 'trap'],
                  ['nur für Mitglieder ab 18 Jahren', 'trap'],
                  ['Hunde sind leider nicht erlaubt', 'trap'],
                ],
              },
              {
                key: 'd',
                title: 'Schwimmverein „Delphin“ – Schwimmkurs für erwachsene Anfänger',
                meta: 'Hallenbad Schwimm-Oase Nord · Mi 19:00–20:00 Uhr',
                de: 'Es ist nie zu spät zum Schwimmenlernen! In einer ruhigen Kleingruppe (maximal 6 Erwachsene) üben Sie ohne Stress im warmen Lehrschwimmbecken. Immer mittwochs am Abend. 10 Termine kosten 85 Euro – der Eintritt ins Hallenbad ist schon inklusive.',
                marks: [
                  ['In einer ruhigen Kleingruppe (maximal 6 Erwachsene)', 'answer'],
                  ['Immer mittwochs am Abend', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Chor „Klangfarben“ – Offener Freizeit-Chor ohne Vorsingen',
                meta: 'Gemeindesaal Mitte · Do 19:30–21:00 Uhr',
                de: 'Du singst gern mit anderen Menschen zusammen? Bei uns singen wir Pop, internationale Lieder und Klassiker einfach aus Spaß! Wir treffen uns jeden Donnerstagabend. Du brauchst keine Notenkenntnisse und bezahlst keinen Cent – einfach vorbeikommen und mitsingen!',
                marks: [
                  ['jeden Donnerstagabend', 'answer'],
                  ['brauchst keine Notenkenntnisse und bezahlst keinen Cent', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Jugend-Sportclub „Kick & Fit“ (10–16 Jahre)',
                meta: 'Sportplatz West · Di & Do 15:30–17:30 Uhr',
                de: 'Fußball, Basketball und Laufspiele für Kinder und Jugendliche nach der Schule! Nette Trainer und tolle Gemeinschaft im Team. Günstiger Jahresbeitrag: nur 45 Euro. Bitte Sportschuhe und Wasserflasche mitbringen.',
                marks: [
                  ['Fußball, Basketball und Laufspiele für Kinder und Jugendliche nach der Schule!', 'clue'],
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
              'Katja singt in ihrer Freizeit sehr gern, kann aber keine Noten lesen. Sie sucht eine kostenlose Gruppe, die sich an einem Abend unter der Woche trifft.',
            options: [
              { key: 'a', label: 'a', text: 'Musikschule Saitenspiel – Gitarre & Klavier' },
              { key: 'b', label: 'b', text: 'Töpfer-Atelier „Ton & Zeit“ – Wochenend-Workshop' },
              { key: 'c', label: 'c', text: 'Bergclub „Gipfelsturm“ – Tagestouren' },
              { key: 'd', label: 'd', text: 'Schwimmverein „Delphin“ – Schwimmkurs Erwachsene' },
              { key: 'e', label: 'e', text: 'Chor „Klangfarben“ – Offener Freizeit-Chor' },
              { key: 'f', label: 'f', text: 'Jugend-Sportclub „Kick & Fit“ (10–16 Jahre)' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Gratis- & Keine-Noten-Passung',
              en: 'Free & no-sheet-music match',
              ne: 'नि:शुल्क र नोट्स नचाहिने मिलान',
            },
            evidence: 'Wir treffen uns jeden Donnerstagabend. Du brauchst keine Notenkenntnisse und bezahlst keinen Cent – einfach vorbeikommen und mitsingen!',
            explain: {
              en: 'Ad (e) matches all of Katja’s needs: singing in a group, weekday evening (Thursday), no sheet-music reading required ("keine Notenkenntnisse"), and completely free ("bezahlst keinen Cent").',
              ne: 'विज्ञापन (e) कात्याको सबै सर्तसँग मिल्छ: समूहमा गाउने, हप्ताको बेलुका (बिहीबार), संगीतको नोट्स पढ्न नपर्ने र पैसा नलाग्ने।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt:
              'Bastian (28) hat noch nie Gitarre gespielt und besitzt kein eigenes Instrument. Er möchte nach der Arbeit abends Unterricht nehmen und zuerst eine Probestunde testen.',
            options: [
              { key: 'a', label: 'a', text: 'Musikschule Saitenspiel – Gitarre & Klavier' },
              { key: 'b', label: 'b', text: 'Töpfer-Atelier „Ton & Zeit“ – Wochenend-Workshop' },
              { key: 'c', label: 'c', text: 'Bergclub „Gipfelsturm“ – Tagestouren' },
              { key: 'd', label: 'd', text: 'Schwimmverein „Delphin“ – Schwimmkurs Erwachsene' },
              { key: 'e', label: 'e', text: 'Chor „Klangfarben“ – Offener Freizeit-Chor' },
              { key: 'f', label: 'f', text: 'Jugend-Sportclub „Kick & Fit“ (10–16 Jahre)' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Leihinstrument- & Probestunde-Check',
              en: 'Loan-guitar & free trial lesson match',
              ne: 'भाडाको गिटार र नि:शुल्क ट्रायल क्लास मिलान',
            },
            evidence: 'Leihgitarren sind in den ersten 3 Monaten kostenlos dabei, und Ihre erste Probestunde ist gratis.',
            explain: {
              en: 'Ad (a) offers evening classes after work for complete beginners, includes a free loan guitar for 3 months ("Leihgitarren"), and gives a free trial lesson ("erste Probestunde ist gratis").',
              ne: 'विज्ञापन (a) मा कामपछि बेलुका नयाँ सिक्नेहरूका लागि क्लास छ, ३ महिना गिटार नि:शुल्क चलाउन पाइन्छ र पहिलो ट्रायल क्लास पनि नि:शुल्क छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt:
              'Familie Schneider möchte am Sonntag mit ihrer siebenjährigen Tochter und ihrem kleinen Hund eine leichte, kurze Wanderung von maximal 6 Kilometern machen.',
            options: [
              { key: 'a', label: 'a', text: 'Musikschule Saitenspiel – Gitarre & Klavier' },
              { key: 'b', label: 'b', text: 'Töpfer-Atelier „Ton & Zeit“ – Wochenend-Workshop' },
              { key: 'c', label: 'c', text: 'Bergclub „Gipfelsturm“ – Tagestouren' },
              { key: 'd', label: 'd', text: 'Schwimmverein „Delphin“ – Schwimmkurs Erwachsene' },
              { key: 'e', label: 'e', text: 'Chor „Klangfarben“ – Offener Freizeit-Chor' },
              { key: 'f', label: 'f', text: 'Jugend-Sportclub „Kick & Fit“ (10–16 Jahre)' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: '0',
            trapTag: {
              de: 'Null-Lösung-Falle (Anzeige c passt dreifach nicht)',
              en: 'No-match "0" trap (Ad c fails 3 filters)',
              ne: 'कुनै नमिलेको "0" जाल (विज्ञापन c तीनै सर्तमा फेल)',
            },
            evidence: 'Jeden Sonntag wandern wir 18 bis 24 Kilometer und über 1.000 Höhenmeter ab 6:00 Uhr. Teilnahme nur für Mitglieder ab 18 Jahren (Jahresbeitrag 95 Euro), Hunde sind leider nicht erlaubt.',
            explain: {
              en: 'Ad (c) is the only hiking ad, but it fails all three family requirements: 18–24 km (way over 6 km), adults 18+ only (so their 7-year-old daughter cannot join), and no dogs allowed. Therefore 0.',
              ne: 'विज्ञापन (c) हाइकिङको एक मात्र विज्ञापन हो, तर तीनवटै सर्त मिल्दैनन्: १८–२४ किमि धेरै लामो छ, १८ वर्षमाथिका लागि मात्र हो र कुकुर लैजान पाइँदैन। त्यसैले उत्तर 0 हुन्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt:
              'Herr Kaya (45) kann bisher noch nicht richtig schwimmen und sucht einen Kurs am Abend in einer kleinen Gruppe für Erwachsene.',
            options: [
              { key: 'a', label: 'a', text: 'Musikschule Saitenspiel – Gitarre & Klavier' },
              { key: 'b', label: 'b', text: 'Töpfer-Atelier „Ton & Zeit“ – Wochenend-Workshop' },
              { key: 'c', label: 'c', text: 'Bergclub „Gipfelsturm“ – Tagestouren' },
              { key: 'd', label: 'd', text: 'Schwimmverein „Delphin“ – Schwimmkurs Erwachsene' },
              { key: 'e', label: 'e', text: 'Chor „Klangfarben“ – Offener Freizeit-Chor' },
              { key: 'f', label: 'f', text: 'Jugend-Sportclub „Kick & Fit“ (10–16 Jahre)' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Zielgruppen- & Abendzeit-Passung',
              en: 'Adult-beginner small-group evening match',
              ne: 'वयस्क नयाँ सिक्ने र बेलुकाको सानो समूह मिलान',
            },
            evidence: 'In einer ruhigen Kleingruppe (maximal 6 Erwachsene) üben Sie ohne Stress im warmen Lehrschwimmbecken. Immer mittwochs am Abend.',
            explain: {
              en: 'Ad (d) directly fits Herr Kaya: adult swimming beginners, small group (max 6 adults), and Wednesday evenings.',
              ne: 'विज्ञापन (d) श्री कायासँग ठ्याक्कै मिल्छ: पौडी सिक्न चाहने वयस्कका लागि सानो समूह (बढीमा ६ जना) र बुधबार बेलुका।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt:
              'Carla möchte am Samstag und Sonntag zum ersten Mal ausprobieren, wie man eigene Tassen aus Ton formt. Alle Materialien sollen schon im Preis sein.',
            options: [
              { key: 'a', label: 'a', text: 'Musikschule Saitenspiel – Gitarre & Klavier' },
              { key: 'b', label: 'b', text: 'Töpfer-Atelier „Ton & Zeit“ – Wochenend-Workshop' },
              { key: 'c', label: 'c', text: 'Bergclub „Gipfelsturm“ – Tagestouren' },
              { key: 'd', label: 'd', text: 'Schwimmverein „Delphin“ – Schwimmkurs Erwachsene' },
              { key: 'e', label: 'e', text: 'Chor „Klangfarben“ – Offener Freizeit-Chor' },
              { key: 'f', label: 'f', text: 'Jugend-Sportclub „Kick & Fit“ (10–16 Jahre)' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Inklusivpreis- & Wochenend-Passung',
              en: 'Weekend beginner & all-materials-included match',
              ne: 'शनिबार–आइतबार र सबै सामग्री समावेश मिलान',
            },
            evidence: 'Unser Wochenendkurs ist speziell für Anfänger ohne Vorkenntnisse gedacht. Teilnahmegebühr: 55 Euro – Ton, Farben und das Brennen im Ofen sind komplett im Preis enthalten.',
            explain: {
              en: 'Ad (b) runs on Saturday and Sunday for beginners making their own cups ("eigene Tassen"), and clay, glazes, and kiln firing are all included in the 55 € fee.',
              ne: 'विज्ञापन (b) शनिबार र आइतबार नयाँ सिक्नेका लागि कप बनाउने कोर्स हो, अनि ५५ युरोमै माटो, रङ र भट्टीमा पोल्ने खर्च सबै पर्छ।',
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
          'Du gehst heute Abend mit deinem Freund Fabian zum Badminton-Training im Sportverein. Leider verpasst du den Bus und kommst etwa 20 Minuten zu spät. Schreib Fabian eine SMS (20–30 Wörter). Schreib zu allen drei Punkten:',
        bullets: [
          {
            de: 'Sag, warum du zu spät zum Training kommst.',
            en: 'Say why you are arriving late to training.',
            ne: 'अभ्यासमा किन ढिलो हुँदै छौ भनेर कारण लेख।',
          },
          {
            de: 'Bitte ihn, dir schon einen Schläger auszuleihen.',
            en: 'Ask him to already borrow a racket for you.',
            ne: 'उसलाई तिम्रो लागि पहिले नै एउटा र्‍याकेट लिएर राखिदिन अनुरोध गर।',
          },
          {
            de: 'Frag, ob ihr nach dem Training zusammen etwas trinken geht.',
            en: 'Ask if the two of you want to go for a drink together after training.',
            ne: 'अभ्यासपछि सँगै केही पिउन जाने कि भनेर सोध।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover all three bullets clearly: why you are late, asking him to borrow a racket, and suggesting a drink after training.',
            ne: 'तीनै बुँदा स्पष्ट लेख: ढिलो हुनुको कारण, र्‍याकेट लिएर राख्ने अनुरोध, र अभ्यासपछि सँगै केही पिउने प्रश्न।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Ton',
            en: 'Use a casual SMS tone for a friend ("Hi Fabian," ... "Bis gleich!" + first name). Never mix in formal "Sie".',
            ne: 'साथीलाई मिल्ने अनौपचारिक SMS शैली ("Hi Fabian," ... "Bis gleich!" + पहिलो नाम) राख; औपचारिक "Sie" नमिसाऊ।',
          },
          {
            criterion: 'Wortschatz & Satzbau (~25 Wörter)',
            en: 'Write clean short A2 sentences with verb-final order after "weil", capitalized nouns, and roughly 25–30 words.',
            ne: 'छोटा र सफा A2 वाक्य लेख, "weil" पछि क्रिया अन्त्यमा राख, नाम ठूलो अक्षरमा लेख र करिब २५–३० शब्द पुर्‍याऊ।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hi Fabian,\nich komme 20 Minuten später, weil ich den Bus verpasst habe. Kannst du schon einen Schläger für mich ausleihen? Gehen wir danach noch etwas trinken?\nBis gleich!\nLakshmi',
          marks: [
            ['Hi Fabian,', 'clue'],
            ['weil ich den Bus verpasst habe.', 'answer'],
            ['Kannst du schon einen Schläger für mich ausleihen?', 'answer'],
            ['Gehen wir danach noch etwas trinken?', 'answer'],
            ['Bis gleich!', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10: 30 words (right on target), warm friend "du" tone, clean "weil"-clause with verb-final "habe", polite request for the racket, clear yes/no question about going for a drink afterwards, and a natural sign-off.',
            ne: 'पूरा १०/१०: ३० शब्द (ठ्याक्कै सीमाभित्र), साथीलाई मिल्ने "du" शैली, "weil" पछि क्रिया अन्त्यमा ("habe"), र्‍याकेटको विनम्र अनुरोध, पछि केही पिउन जाने स्पष्ट प्रश्न र स्वाभाविक अन्त्य सबै पूरा छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Fabian,\nich bin spät, weil ich habe den Bus verpasst. Bitte leih einen Schläger aus. Ich bin bald da.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrter Fabian,', 'trap'],
            ['weil ich habe den Bus verpasst.', 'trap'],
            ['Ich bin bald da.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10: Formal opening and closing clash with a friend, puts "habe" in position 2 instead of the end after "weil", skips bullet 3 (asking about going for a drink after training), and forgets to sign a name.',
            ne: '६,५/१० मा झर्छ: साथीलाई औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि क्रिया अन्त्यमा राखेन, बुँदा ३ (अभ्यासपछि केही पिउन सोध्ने) पूरै छुट्यो र अन्त्यमा नाम लेखेन।',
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
          'Sie möchten am nächsten Wochenende an einem Töpferkurs im Atelier „Tonkunst“ teilnehmen und haben noch Fragen. Schreiben Sie eine E-Mail an die Kursleiterin, Frau Richter (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Schreiben Sie, für welchen Kurs Sie sich interessieren und ob Sie schon Erfahrung haben.',
            en: 'Write which course you are interested in and whether you already have experience.',
            ne: 'कुन कोर्समा रुचि छ र पहिलाको अनुभव छ कि छैन भनेर लेख्नुहोस्।',
          },
          {
            de: 'Fragen Sie, ob man Material und Werkzeug selbst mitbringen muss.',
            en: 'Ask whether you have to bring your own materials and tools.',
            ne: 'सामग्री र औजार आफैँ ल्याउनुपर्छ कि भनेर सोध्नुहोस्।',
          },
          {
            de: 'Fragen Sie, wie viel der Kurs für Studierende kostet.',
            en: 'Ask how much the course costs for students.',
            ne: 'विद्यार्थीका लागि कोर्सको शुल्क कति पर्छ भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Include all three bullets clearly: weekend pottery workshop + beginner status, question about bringing materials/tools, and student price question.',
            ne: 'तीनै बुँदा स्पष्ट समेट्नुहोस्: शनिबार–आइतबारको माटो कोर्स र नयाँ सिक्ने स्थिति, सामग्री–औजारको प्रश्न, र विद्यार्थी शुल्क।',
          },
          {
            criterion: 'Anrede, Gruß & Sie-Form',
            en: 'Stay in polite "Sie" throughout ("Sehr geehrte Frau Richter," ... capitalized "Sie"/"Ihren" ... "Mit freundlichen Grüßen" + full name).',
            ne: 'सुरुदेखि अन्त्यसम्म विनम्र "Sie" शैली ("Sehr geehrte Frau Richter," ... ठूलो "Sie"/"Ihren" ... "Mit freundlichen Grüßen" + पूरा नाम) राख्नुहोस्।',
          },
          {
            criterion: 'Korrektheit & Umfang (30–45 Wörter)',
            en: 'Keep indirect questions verb-final ("ob ich ... mitbringen muss", "wie viel ... kostet") and check modal verb placement.',
            ne: 'अप्रत्यक्ष प्रश्नमा क्रिया अन्त्यमा राख्नुहोस् ("ob ich ... mitbringen muss", "wie viel ... kostet") र शब्दक्रम जाँच्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrte Frau Richter,\n\nich interessiere mich für Ihren Töpferkurs am nächsten Wochenende, aber ich bin noch Anfängerin. Könnten Sie mir sagen, ob ich Material oder Werkzeug selbst mitbringen muss? Außerdem möchte ich gern wissen, wie viel der Kurs für Studierende kostet.\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrte Frau Richter,', 'clue'],
            ['interessiere mich für Ihren Töpferkurs am nächsten Wochenende, aber ich bin noch Anfängerin.', 'answer'],
            ['Könnten Sie mir sagen, ob ich Material oder Werkzeug selbst mitbringen muss?', 'answer'],
            ['wie viel der Kurs für Studierende kostet.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10: 47 words, hits all 3 bullets smoothly, uses two polite indirect questions with exact verb-final word order ("mitbringen muss", "kostet"), and stays 100% in formal "Sie" register with full name.',
            ne: 'पूरा १०/१०: ४७ शब्द, तीनवटै बुँदा प्रस्ट पूरा, दुवै विनम्र अप्रत्यक्ष प्रश्नमा क्रिया क्रम शुद्ध ("mitbringen muss", "kostet") र पूरा नामसहित औपचारिक "Sie" शैली छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Frau Richter,\n\nich will machen dein Töpferkurs am Samstag. Ich bin Anfänger. Muss ich bringen Werkzeug und Ton? Bitte antworte schnell!\n\nLiebe Grüße\nLakshmi',
          marks: [
            ['Hallo Frau Richter,', 'trap'],
            ['will machen dein Töpferkurs', 'trap'],
            ['Muss ich bringen Werkzeug und Ton?', 'trap'],
            ['Bitte antworte schnell!', 'trap'],
            ['Liebe Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10: Mixes "Frau Richter" with informal "dein", "antworte", and "Liebe Grüße", fails verb-bracket order twice ("will machen ...", "Muss ich bringen ..."), skips bullet 3 (asking the student price), and omits the surname.',
            ne: '६,५/१० मा झर्छ: "Frau Richter" सँग अनौपचारिक "dein", "antworte" र "Liebe Grüße" मिसायो, दुई ठाउँमा क्रियाको अन्त्य क्रम बिगार्यो, बुँदा ३ (विद्यार्थी शुल्क) पूरै छुट्यो र थर लेखेन।',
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
        promptTitle: 'Vier Themenkarten: Freizeit & Verein',
        cards: [
          {
            head: 'Karte 1 · Sport & Verein',
            prompt: 'Sportverein',
            cue: 'Sind Sie in einem Sportverein oder machen Sie lieber allein Sport?',
          },
          {
            head: 'Karte 2 · Musik & Instrument',
            prompt: 'Musik',
            cue: 'Spielen Sie ein Instrument oder möchten Sie eins lernen?',
          },
          {
            head: 'Karte 3 · Natur & Wandern',
            prompt: 'Wandern',
            cue: 'Gehen Sie am Wochenende gern wandern oder spazieren?',
          },
          {
            head: 'Karte 4 · Schwimmbad',
            prompt: 'Schwimmen',
            cue: 'Gehen Sie im Winter manchmal ins Hallenbad?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Hallo! Ich fange mit der Karte „Sportverein“ an: Sind Sie hier in einem Sportverein oder machen Sie lieber allein Sport?',
            en: 'Hi! I will start with the "sports club" card: Are you in a sports club here, or do you prefer exercising alone?',
            ne: 'नमस्ते! म "Sportverein" कार्डबाट सुरु गर्छु: तपाईँ यहाँ कुनै स्पोर्ट्स क्लबमा हुनुहुन्छ कि एक्लै व्यायाम गर्न रुचाउनुहुन्छ?',
          },
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Und wie ist es mit dem Thema „Musik“: Spielen Sie ein Instrument oder singen Sie gern?',
            en: 'And what about the "music" topic: Do you play an instrument or enjoy singing?',
            ne: 'अनि "Musik" विषयमा के छ: तपाईँ कुनै बाजा बजाउनुहुन्छ कि गीत गाउन मन पराउनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Fabian',
            gender: 'male',
            de: 'Hallo! Ich beginne mit der Karte „Sportverein“: Sind Sie hier in einem Sportverein oder machen Sie lieber allein Sport?',
            marks: [['Sind Sie hier in einem Sportverein', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich bin seit diesem Monat im Sportverein TSV Lechfeld und spiele dort jeden Montag Badminton. Das macht mir viel Spaß, weil die Gruppe sehr nett ist. Und Sie – gehen Sie am Wochenende gern wandern?',
            marks: [
              ['im Sportverein TSV Lechfeld und spiele dort jeden Montag Badminton.', 'answer'],
              ['weil die Gruppe sehr nett ist.', 'clue'],
              ['gehen Sie am Wochenende gern wandern?', 'answer'],
            ],
          },
          {
            speaker: 'Fabian',
            gender: 'male',
            de: 'Ja, sehr gern! Fast jeden zweiten Sonntag wandere ich mit Freunden im Wald oder am Fluss entlang. Und meine nächste Frage ist „Musik“: Spielen Sie ein Instrument?',
            marks: [
              ['wandere ich mit Freunden im Wald', 'clue'],
              ['Spielen Sie ein Instrument?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Noch nicht richtig, aber ich habe am Freitag meine erste Probestunde für Gitarre in einer Musikschule. Und gehen Sie im Winter eigentlich manchmal ins Hallenbad schwimmen?',
            marks: [
              ['am Freitag meine erste Probestunde für Gitarre', 'answer'],
              ['gehen Sie im Winter eigentlich manchmal ins Hallenbad schwimmen?', 'answer'],
            ],
          },
          {
            speaker: 'Fabian',
            gender: 'male',
            de: 'Ja, ich habe sogar eine 10er-Karte für die Schwimm-Oase Nord. Einmal in der Woche schwimme ich dort eine Stunde nach der Arbeit.',
            marks: [['eine 10er-Karte für die Schwimm-Oase Nord.', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Das klingt super gesund! Vielen Dank für das nette Gespräch.',
            marks: [['Vielen Dank für das nette Gespräch.', 'clue']],
          },
        ],
        examinerWatch: {
          en: 'Turn every one-word card immediately into a complete question and keep polite "Sie" steady on all 4 cards. Answer in 2 full sentences with "weil" or "seit" instead of giving a bare "Ja" or "Nein".',
          ne: 'कार्डको एक शब्दबाट तुरुन्तै पूरा प्रश्न बनाउनुहोस् र चारै कार्डमा विनम्र "Sie" एकरूप राख्नुहोस्। खालि "Ja" वा "Nein" मात्र नभनी "weil" वा "seit" जोडेर २ पूरा वाक्यमा जवाफ दिनुहोस्।',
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
        promptTitle: 'Thema: Was machen Sie gern in Ihrer Freizeit?',
        cards: [
          {
            head: 'Punkt 1 · Sport / Verein',
            prompt: 'Welchen Sport machen Sie?',
            cue: 'Einmal in der Woche spiele ich …',
          },
          {
            head: 'Punkt 2 · Mit wem?',
            prompt: 'Mit wem verbringen Sie Ihre Freizeit?',
            cue: 'Am liebsten treffe ich mich mit …',
          },
          {
            head: 'Punkt 3 · Kreatives / Musik',
            prompt: 'Haben Sie ein kreatives Hobby oder machen Sie Musik?',
            cue: 'Außerdem habe ich vor Kurzem … ausprobiert.',
          },
          {
            head: 'Punkt 4 · Wochenende',
            prompt: 'Was machen Sie am liebsten am Samstag und Sonntag?',
            cue: 'Am Wochenende gehe ich besonders gern …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, bitte erzählen Sie uns: Was machen Sie gern in Ihrer Freizeit?',
            en: 'Ms. Shrestha, please tell us: What do you like to do in your free time?',
            ne: 'श्रेष्ठ जी, कृपया हामीलाई भन्नुहोस्: तपाईँ खाली समयमा के गर्न मन पराउनुहुन्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Noch eine Frage: Welches neue Hobby möchten Sie in Zukunft gern noch lernen?',
            en: 'Thank you! One more question: Which new hobby would you still like to learn in the future?',
            ne: 'धन्यवाद! अर्को एउटा प्रश्न: भविष्यमा तपाईँ कुन नयाँ सोख सिक्न चाहनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, bitte erzählen Sie uns: Was machen Sie gern in Ihrer Freizeit?',
            marks: [['Was machen Sie gern in Ihrer Freizeit?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Was ich gern in meiner Freizeit mache“. Zuerst zum Sport: Ich bin neu in einem Sportverein und spiele jeden Montagabend Badminton, weil ich mich nach dem Deutschkurs gern bewege. Meine Freizeit verbringe ich meistens mit Freunden aus meinem Kurs oder mit Menschen aus dem Verein – so lerne ich gleichzeitig viele neue Leute kennen. Außerdem mag ich kreative Hobbys: Letzten Monat habe ich einen Töpferkurs am Wochenende besucht und eigene Tassen geformt, und jetzt lerne ich auch noch Gitarre. Am Samstag und Sonntag gehe ich am liebsten mit einer Wandergruppe in die Natur oder bei Regen ins Hallenbad.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['spiele jeden Montagabend Badminton', 'answer'],
              ['mit Freunden aus meinem Kurs oder mit Menschen aus dem Verein', 'answer'],
              ['einen Töpferkurs am Wochenende besucht und eigene Tassen geformt', 'answer'],
              ['mit einer Wandergruppe in die Natur oder bei Regen ins Hallenbad.', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Welches neue Hobby möchten Sie in Zukunft gern noch lernen?',
            marks: [['Welches neue Hobby möchten Sie in Zukunft gern noch lernen?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich möchte im nächsten Jahr gern besser schwimmen lernen und einen Kraulkurs im Hallenbad besuchen, weil ich im Sommer gern in den Seen rund um Augsburg schwimme.',
            marks: [
              ['einen Kraulkurs im Hallenbad besuchen', 'answer'],
              ['weil ich im Sommer gern in den Seen rund um Augsburg schwimme.', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'A2 gives zero prep time, so open right away with "Mein Thema ist …" and move through all 4 mindmap spokes using clear links ("Zuerst", "Meine Freizeit", "Außerdem", "Am Samstag und Sonntag"). Answer the examiner’s follow-up with one clear goal and a "weil" reason.',
          ne: 'A2 मा तयारी समय शून्य हुने भएकाले तुरुन्तै "Mein Thema ist …" बाट सुरु गरी चारै बुँदा क्रमशः ("Zuerst", "Außerdem", "Am Samstag und Sonntag") जोडेर बोल्नुहोस्। परीक्षकको थप प्रश्नमा स्पष्ट लक्ष्य र "weil" कारण जोडेर जवाफ दिनुहोस्।',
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
          'Sie möchten am Sonntag gemeinsam mit Ihrem Partner oder Ihrer Partnerin ins Hallenbad „Schwimm-Oase Nord“ gehen und danach etwas essen. Finden Sie anhand Ihres Kalenders eine gemeinsame Zeit und einen Treffpunkt.',
        promptTitle: 'Ihr Kalender: Sonntag – Gemeinsam ins Hallenbad',
        cards: [
          {
            head: '08:30 – 11:00 Uhr · Belegt',
            prompt: 'Wandergruppe: Kurze Runde im Stadtwald',
            cue: 'Absagen: Tut mir leid, vormittags bin ich …',
          },
          {
            head: '11:30 – 13:30 Uhr · Belegt',
            prompt: 'Gitarre üben & Mittagessen in der WG',
            cue: 'Absagen: Um 12 Uhr geht es leider nicht, weil …',
          },
          {
            head: '14:00 – 17:30 Uhr · FREI',
            prompt: 'Zeit für das Hallenbad „Schwimm-Oase Nord“',
            cue: 'Vorschlagen: Wie wäre es am Nachmittag um 14:00 oder 15:00 Uhr?',
          },
          {
            head: 'Ab 18:00 Uhr · Belegt',
            prompt: 'Vereins-Treffen beim TSV Lechfeld',
            cue: 'Absagen: Ab 18 Uhr habe ich schon …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Wir wollen ja am Sonntag zusammen ins Hallenbad gehen. Hast du morgens um 10 Uhr Zeit?',
            en: 'We want to go to the indoor pool together on Sunday. Are you free at 10 in the morning?',
            ne: 'हामी आइतबार सँगै इन्डोर स्विमिङ पुल जाने हो नि। के तिमी बिहान १० बजे खाली छौ?',
          },
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Um 14 Uhr esse ich noch mit meinen Eltern zu Mittag, aber ab 15 Uhr bin ich frei. Treffen wir uns um 15 Uhr direkt vor dem Eingang der Schwimm-Oase Nord?',
            en: 'At 2 PM I am still having lunch with my parents, but from 3 PM I am free. Shall we meet at 3 PM right in front of the Schwimm-Oase Nord entrance?',
            ne: '२ बजे त म आमाबुवासँग खाना खाँदै हुन्छु, तर ३ बजेदेखि खाली छु। के हामी ३ बजे सीधै Schwimm-Oase Nord को प्रवेशद्वारअगाडि भेटौँ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Fabian',
            gender: 'male',
            de: 'Hi Lakshmi! Wann gehen wir am Sonntag ins Hallenbad? Hast du morgens um 10 Uhr schon Zeit?',
            marks: [['Hast du morgens um 10 Uhr schon Zeit?', 'trap']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um 10 Uhr kann ich leider nicht, weil ich mit meiner Wandergruppe im Stadtwald unterwegs bin. Danach übe ich noch Gitarre und esse in der WG zu Mittag. Wie wäre es am Nachmittag um 14 Uhr?',
            marks: [
              ['um 10 Uhr kann ich leider nicht', 'answer'],
              ['weil ich mit meiner Wandergruppe im Stadtwald unterwegs bin.', 'clue'],
              ['Wie wäre es am Nachmittag um 14 Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Fabian',
            gender: 'male',
            de: 'Hm, um 14 Uhr bin ich noch bei meinen Eltern zum Mittagessen. Aber ab 15 Uhr habe ich frei! Passt es dir um 15 Uhr?',
            marks: [
              ['um 14 Uhr bin ich noch bei meinen Eltern zum Mittagessen.', 'trap'],
              ['ab 15 Uhr habe ich frei!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 15 Uhr passt perfekt! Ich muss erst um 18 Uhr beim Treffen von meinem Sportverein sein, also haben wir genug Zeit zum Schwimmen und für einen Snack im Bistro.',
            marks: [
              ['15 Uhr passt perfekt!', 'answer'],
              ['erst um 18 Uhr beim Treffen von meinem Sportverein sein', 'clue'],
            ],
          },
          {
            speaker: 'Fabian',
            gender: 'male',
            de: 'Super! Wo treffen wir uns am besten? Direkt vor dem Haupteingang der Schwimm-Oase Nord an der Straßenbahn-Haltestelle?',
            marks: [['vor dem Haupteingang der Schwimm-Oase Nord', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Abgemacht! Dann sehen wir uns am Sonntag um 15 Uhr vor dem Haupteingang der Schwimm-Oase Nord. Ich freue mich!',
            marks: [['am Sonntag um 15 Uhr vor dem Haupteingang der Schwimm-Oase Nord.', 'answer']],
          },
        ],
        examinerWatch: {
          en: 'Never say "Ja" to a busy calendar slot just to finish quickly! Politely decline with your real reason ("weil ich mit meiner Wandergruppe unterwegs bin"), propose your free afternoon window (14:00–17:30), react naturally to your partner’s counter-offer, and close by repeating BOTH the final time and meeting spot.',
          ne: 'छिटो सिध्याउन व्यस्त समयमा कहिल्यै "Ja" नभन्नुहोस्! क्यालेन्डरको खास कारण ("weil ich mit meiner Wandergruppe unterwegs bin") दिएर विनम्र अस्वीकार गर्नुहोस्, आफ्नो खाली समय (१४:००–१७:३०) प्रस्ताव गर्नुहोस् र अन्त्यमा समय र भेट्ने ठाउँ दुवै दोहोर्‍याएर पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_07
