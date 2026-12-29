// Goethe-Zertifikat A2 — Übungssatz 02 · Beruf & Büro
// 100% original Goethe-calibrated A2 examination: 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.
// Theme focus: Office meeting, training course, canteen menu, workplace email, job ads.

export const MOCK_A2_02 = {
  id: 'a2-02',
  level: 'a2',
  title: 'Übungssatz 02 · Beruf & Büro',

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
          prompt: 'Wann beginnt die Mittagspause heute?',
          options: [
            { key: 'a', label: 'a', text: 'Um 12:00 Uhr.' },
            { key: 'b', label: 'b', text: 'Um 12:30 Uhr.' },
            { key: 'c', label: 'c', text: 'Um 13:00 Uhr.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Baumann (Sekretariat)',
                gender: 'female',
                de: 'Guten Tag, Herr Weber, hier spricht Frau Baumann aus dem Sekretariat. Ich rufe wegen unserer Teambesprechung am Montag an. Normalerweise treffen wir uns ja im Raum 204, aber dort ist leider der Projektor kaputt.',
                marks: [
                  ['Teambesprechung am Montag', 'clue'],
                  ['im Raum 204, aber dort ist leider der Projektor kaputt', 'trap'],
                ],
              },
              {
                speaker: 'Frau Baumann (Sekretariat)',
                gender: 'female',
                de: 'Ich wollte zuerst den Raum 108 reservieren, doch der ist am Montag schon besetzt. Deshalb findet unsere Besprechung im Raum 312 im dritten Stock statt. Wir fangen wie immer pünktlich um neun Uhr an. Bis Montag!',
                marks: [
                  ['Raum 108 reservieren, doch der ist am Montag schon besetzt', 'trap'],
                  ['findet unsere Besprechung im Raum 312 im dritten Stock statt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Wo findet die Teambesprechung am Montag statt?',
                options: [
                  { key: 'a', label: 'a', text: 'Im Raum 108.' },
                  { key: 'b', label: 'b', text: 'Im Raum 204.' },
                  { key: 'c', label: 'c', text: 'Im Raum 312.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Raumwechsel-Falle (alt vs. besetzt vs. neu)',
                  en: 'Room-change trap (usual vs. booked vs. final)',
                  ne: 'कोठा फेरिएको जाल (पुरानो vs भरिएको vs नयाँ)',
                },
                evidence: 'Deshalb findet unsere Besprechung im Raum 312 im dritten Stock statt.',
                explain: {
                  en: 'Room 204 has a broken projector ("kaputt") and Room 108 is already booked ("schon besetzt"). After "Deshalb", she confirms Room 312 on the 3rd floor.',
                  ne: 'कोठा २०४ को प्रोजेक्टर बिग्रिएको छ ("kaputt") र कोठा १०८ पहिले नै भरिएको छ ("schon besetzt")। "Deshalb" पछि उनले तेस्रो तलाको कोठा ३१२ पक्का गर्छिन्।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Küchenchef (Durchsage)',
                gender: 'male',
                de: 'Liebe Kolleginnen und Kollegen, eine kurze Durchsage aus unserer Kantine. Heute Mittag gibt es leider keinen Fisch mit Kartoffeln, weil die Lieferung zu spät gekommen ist.',
                marks: [
                  ['leider keinen Fisch mit Kartoffeln', 'trap'],
                ],
              },
              {
                speaker: 'Küchenchef (Durchsage)',
                gender: 'male',
                de: 'Stattdessen kochen wir heute eine frische Gemüsesuppe mit Brot für vier Euro fünfzig. Natürlich gibt es wie jeden Tag auch Nudeln mit Tomatensoße für fünf Euro zwanzig. Guten Appetit!',
                marks: [
                  ['Stattdessen kochen wir heute eine frische Gemüsesuppe mit Brot', 'answer'],
                  ['wie jeden Tag auch Nudeln mit Tomatensoße', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was gibt es heute Mittag statt Fisch in der Kantine?',
                options: [
                  { key: 'a', label: 'a', text: 'Nudeln mit Tomatensoße.' },
                  { key: 'b', label: 'b', text: 'Gemüsesuppe mit Brot.' },
                  { key: 'c', label: 'c', text: 'Kartoffeln mit Salat.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ersatz-Falle („stattdessen“ vs. „wie jeden Tag“)',
                  en: 'Replacement dish trap ("stattdessen" vs. daily menu)',
                  ne: 'सट्टा परिकारको जाल ("stattdessen" बनाम दैनिक मेनु)',
                },
                evidence: 'Stattdessen kochen wir heute eine frische Gemüsesuppe mit Brot für vier Euro fünfzig.',
                explain: {
                  en: '"Stattdessen" (instead) directly answers "statt Fisch": today they cooked fresh vegetable soup with bread (b). Pasta is on the menu every day ("wie jeden Tag"), not as the replacement.',
                  ne: '"Stattdessen" (त्यसको सट्टा) ले सिधै माछाको सट्टा के छ भन्ने बताउँछ: आज ताजा तरकारीको सुप र ब्रेड छ (b)। पास्ता त सधैँ नै हुने ("wie jeden Tag") खाना हो।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Herr Lindner (Kursbüro)',
                gender: 'male',
                de: 'Guten Tag, Frau Shrestha, hier ist Thomas Lindner vom Kursbüro. Sie haben sich für unseren Computerkurs fürs Büro am Dienstagnachmittag um vierzehn Uhr angemeldet. Leider gibt es für Dienstag zu wenige Anmeldungen, deshalb fällt diese Gruppe aus.',
                marks: [
                  ['am Dienstagnachmittag um vierzehn Uhr', 'trap'],
                  ['fällt diese Gruppe aus', 'clue'],
                ],
              },
              {
                speaker: 'Herr Lindner (Kursbüro)',
                gender: 'male',
                de: 'Die Gruppe am Mittwoch um neun Uhr ist leider schon komplett voll. Wir haben aber noch einen Platz in unserem Abendkurs am Donnerstag um siebzehn Uhr dreißig für Sie reserviert. Bitte rufen Sie uns kurz an, ob das passt. Danke!',
                marks: [
                  ['am Mittwoch um neun Uhr ist leider schon komplett voll', 'trap'],
                  ['am Donnerstag um siebzehn Uhr dreißig für Sie reserviert', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Für welchen Termin hat das Kursbüro einen Platz für Frau Shrestha reserviert?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Donnerstag um 17:30 Uhr.' },
                  { key: 'b', label: 'b', text: 'Am Dienstag um 14:00 Uhr.' },
                  { key: 'c', label: 'c', text: 'Am Mittwoch um 9:00 Uhr.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Terminwechsel-Falle (ausgefallen vs. voll vs. reserviert)',
                  en: 'Schedule-change trap (cancelled vs. full vs. reserved)',
                  ne: 'समय सरेको जाल (रद्द vs भरिएको vs बुक गरिएको)',
                },
                evidence: 'Wir haben aber noch einen Platz in unserem Abendkurs am Donnerstag um siebzehn Uhr dreißig für Sie reserviert.',
                explain: {
                  en: 'Tuesday’s group was cancelled ("fällt ... aus") and Wednesday morning is full ("komplett voll"). They reserved a seat for her on Thursday at 17:30 (a).',
                  ne: 'मङ्गलबारको समूह रद्द भयो ("fällt ... aus") र बुधबार बिहानको समूह पूरै भरियो ("komplett voll")। उनका लागि बिहीबार बेलुका १७:३० मा सिट राखिएको छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Radiosprecherin',
                gender: 'female',
                de: 'Und jetzt noch ein Tipp für alle, die einen neuen Job oder eine Ausbildung suchen: Am Samstag findet von zehn bis sechzehn Uhr die große Jobmesse in der Stadthalle statt.',
                marks: [
                  ['Jobmesse in der Stadthalle', 'clue'],
                ],
              },
              {
                speaker: 'Radiosprecherin',
                gender: 'female',
                de: 'Früher musste man sich vorher online anmelden, aber dieses Jahr können Sie einfach direkt vorbeikommen. Der Eintritt ist kostenlos. Wenn Sie mit dem Auto fahren, kostet das Parkhaus fünf Euro. Wichtig: Bringen Sie für Gespräche mit den Firmen bitte Ihren Lebenslauf mit!',
                marks: [
                  ['Früher musste man sich vorher online anmelden', 'trap'],
                  ['Der Eintritt ist kostenlos', 'clue'],
                  ['das Parkhaus fünf Euro', 'trap'],
                  ['Bringen Sie für Gespräche mit den Firmen bitte Ihren Lebenslauf mit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was sollen Besucher zur Jobmesse am Samstag mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine Online-Anmeldung.' },
                  { key: 'b', label: 'b', text: 'Ihren Lebenslauf.' },
                  { key: 'c', label: 'c', text: 'Fünf Euro für den Eintritt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Alt-vs.-Neu- & Preis-Falle',
                  en: 'Old-rule & price-swap trap',
                  ne: 'पुरानो नियम र शुल्क मिसाउने जाल',
                },
                evidence: 'Bringen Sie für Gespräche mit den Firmen bitte Ihren Lebenslauf mit!',
                explain: {
                  en: 'Online registration was only required in the past ("Früher"), and the 5 euros is for parking — admission is free ("kostenlos"). Visitors should bring their CV ("Lebenslauf", b).',
                  ne: 'अनलाइन दर्ता पहिले ("Früher") मात्र चाहिन्थ्यो र ५ युरो पार्किङको शुल्क हो — प्रवेश निःशुल्क ("kostenlos") छ। जानेहरूले आफ्नो बायोडाटा ("Lebenslauf") ल्याउनुपर्छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Stefan (Kollege)',
                gender: 'male',
                de: 'Hi Martin, hier ist Stefan. Gute Nachricht: Unser Drucker im zweiten Stock funktioniert wieder, der Techniker war heute früh da. Ich habe deine Präsentation schon ausgedruckt, du musst also nicht mehr in den Copyshop gehen.',
                marks: [
                  ['nicht mehr in den Copyshop gehen', 'trap'],
                ],
              },
              {
                speaker: 'Stefan (Kollege)',
                gender: 'male',
                de: 'Ich wollte den Ordner eigentlich auf deinen Schreibtisch legen, aber dein Büro war abgeschlossen. Deshalb habe ich alles unten am Empfang bei Frau Klein abgegeben. Du kannst die Mappe dort bis achtzehn Uhr abholen.',
                marks: [
                  ['auf deinen Schreibtisch legen, aber dein Büro war abgeschlossen', 'trap'],
                  ['unten am Empfang bei Frau Klein abgegeben', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Wo kann Martin seine ausgedruckten Unterlagen abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf seinem Schreibtisch.' },
                  { key: 'b', label: 'b', text: 'Im Copyshop.' },
                  { key: 'c', label: 'c', text: 'Am Empfang.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Plan-vs.-Realität-Falle („wollte eigentlich … aber“)',
                  en: 'Intended vs. actual location trap',
                  ne: 'गर्न चाहेको बनाम वास्तविक ठाउँको जाल',
                },
                evidence: 'Deshalb habe ich alles unten am Empfang bei Frau Klein abgegeben.',
                explain: {
                  en: 'He does not need the copy shop (b), and Stefan could not put the folder on Martin’s desk because the office was locked ("abgeschlossen", a). He left it downstairs at the reception desk ("am Empfang", c).',
                  ne: 'कपीसप जानुपर्दैन (b गलत), र अफिसमा ताला लागेकोले ("abgeschlossen") टेबलमा राख्न मिलेन (a गलत)। त्यसैले उनले तल रिसेप्सन ("am Empfang") मा छोडिदिए (c)।',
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
          'Sie hören ein Gespräch zwischen zwei Kollegen im Büro. Sie hören den Text einmal. Was machen die Kolleginnen und Kollegen in dieser Woche? Wählen Sie für die Aufgaben 6 bis 10 die passende Aktivität a bis h. Zwei Aktivitäten passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Frau Seidel',
          options: [
            { key: 'a', label: 'a', text: 'einen Computerkurs besuchen' },
            { key: 'b', label: 'b', text: 'neue Büromöbel bestellen' },
            { key: 'c', label: 'c', text: 'die Präsentation vorbereiten' },
            { key: 'd', label: 'd', text: 'Kunden am Telefon beraten' },
            { key: 'e', label: 'e', text: 'den Firmenkatalog übersetzen' },
            { key: 'f', label: 'f', text: 'Gespräche mit Bewerbern führen' },
            { key: 'g', label: 'g', text: 'im Homeoffice arbeiten' },
            { key: 'h', label: 'h', text: 'die Kantine neu organisieren' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Thomas',
                gender: 'male',
                de: 'Hallo Lakshmi! Diese Woche ist bei uns im Büro richtig viel los. Frau Seidel kümmert sich schon seit Montag um neue Stühle und Tische — sie bestellt die neuen Büromöbel für den dritten Stock. Und was macht Herr Nowak diese Woche? Geht er in den Computerkurs?',
                marks: [
                  ['Frau Seidel', 'clue'],
                  ['bestellt die neuen Büromöbel', 'clue'],
                  ['Herr Nowak', 'clue'],
                  ['Geht er in den Computerkurs?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, den Computerkurs hat Herr Nowak schon letzten Monat gemacht. Diese Woche hat er viele Termine, weil er Gespräche mit neuen Bewerbern für unsere Abteilung führt.',
                marks: [
                  ['schon letzten Monat gemacht', 'trap'],
                  ['Gespräche mit neuen Bewerbern für unsere Abteilung führt', 'answer'],
                ],
              },
              {
                speaker: 'Thomas',
                gender: 'male',
                de: 'Verstehe! Dann ist sicher Julia wieder am Telefon und berät unsere Kunden, oder?',
                marks: [
                  ['Julia', 'clue'],
                  ['am Telefon und berät unsere Kunden', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Normalerweise schon, aber sie ist leicht erkältet und möchte niemanden anstecken. Deshalb arbeitet sie die ganze Woche von zu Hause aus im Homeoffice.',
                marks: [
                  ['Normalerweise schon, aber', 'clue'],
                  ['arbeitet sie die ganze Woche von zu Hause aus im Homeoffice', 'answer'],
                ],
              },
              {
                speaker: 'Thomas',
                gender: 'male',
                de: 'Oh, gute Besserung an Julia! Und du, Lakshmi? Übersetzt du wieder unseren Firmenkatalog ins Englische?',
                marks: [
                  ['Und du, Lakshmi?', 'clue'],
                  ['Übersetzt du wieder unseren Firmenkatalog', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Diesmal nicht! Ich darf diese Woche jeden Nachmittag den Computerkurs besuchen und lerne dort neue Tabellenprogramme. Das hilft mir im Büro total.',
                marks: [
                  ['Diesmal nicht!', 'clue'],
                  ['den Computerkurs besuchen', 'answer'],
                ],
              },
              {
                speaker: 'Thomas',
                gender: 'male',
                de: 'Toll! Und Marco? Ich dachte, er bereitet die große Präsentation für Freitag vor.',
                marks: [
                  ['Und Marco?', 'clue'],
                  ['bereitet die große Präsentation für Freitag vor', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das war erst so geplant, aber unser Chef hat es getauscht: Marco übersetzt jetzt den neuen Firmenkatalog, weil er schon alle Produktnamen kennt.',
                marks: [
                  ['Das war erst so geplant, aber', 'trap'],
                  ['Marco übersetzt jetzt den neuen Firmenkatalog', 'answer'],
                ],
              },
              {
                speaker: 'Thomas',
                gender: 'male',
                de: 'Ach so! Dann ist die Präsentation jetzt meine Aufgabe, richtig? Ich hatte eigentlich gedacht, ich helfe beim neuen Plan für die Kantine.',
                marks: [
                  ['helfe beim neuen Plan für die Kantine', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Genau, die Kantine macht der Hausmeister allein. Du bereitest bis Freitag die Präsentation vor — ich schicke dir gleich alle Fotos dafür.',
                marks: [
                  ['die Kantine macht der Hausmeister allein', 'trap'],
                  ['Du bereitest bis Freitag die Präsentation vor', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Herr Nowak',
                options: [
                  { key: 'a', label: 'a', text: 'einen Computerkurs besuchen' },
                  { key: 'b', label: 'b', text: 'neue Büromöbel bestellen' },
                  { key: 'c', label: 'c', text: 'die Präsentation vorbereiten' },
                  { key: 'd', label: 'd', text: 'Kunden am Telefon beraten' },
                  { key: 'e', label: 'e', text: 'den Firmenkatalog übersetzen' },
                  { key: 'f', label: 'f', text: 'Gespräche mit Bewerbern führen' },
                  { key: 'g', label: 'g', text: 'im Homeoffice arbeiten' },
                  { key: 'h', label: 'h', text: 'die Kantine neu organisieren' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Vergangenheits-Falle („schon letzten Monat“)',
                  en: 'Past-event trap ("already last month")',
                  ne: 'अघिल्लो महिनाको कुराको जाल',
                },
                evidence: 'Diese Woche hat er viele Termine, weil er Gespräche mit neuen Bewerbern für unsere Abteilung führt.',
                explain: {
                  en: 'Thomas guesses the computer course (a), but Herr Nowak already took that last month. This week he is interviewing job applicants ("Gespräche mit neuen Bewerbern", f).',
                  ne: 'थोमसले कम्प्युटर कोर्स (a) होला भनेर सोध्छन्, तर हेर नोवाकले त्यो गत महिना नै गरिसकेका छन्। यो हप्ता उनी नयाँ अप्लाई गर्नेहरूसँग कुराकानी गर्दै छन् (f)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Julia',
                options: [
                  { key: 'a', label: 'a', text: 'einen Computerkurs besuchen' },
                  { key: 'b', label: 'b', text: 'neue Büromöbel bestellen' },
                  { key: 'c', label: 'c', text: 'die Präsentation vorbereiten' },
                  { key: 'd', label: 'd', text: 'Kunden am Telefon beraten' },
                  { key: 'e', label: 'e', text: 'den Firmenkatalog übersetzen' },
                  { key: 'f', label: 'f', text: 'Gespräche mit Bewerbern führen' },
                  { key: 'g', label: 'g', text: 'im Homeoffice arbeiten' },
                  { key: 'h', label: 'h', text: 'die Kantine neu organisieren' },
                ],
                answer: 'g',
                trapTag: {
                  de: 'Gewohnheits-Falle („Normalerweise schon, aber …“)',
                  en: 'Usual-routine trap ("Normalerweise schon, aber")',
                  ne: 'सधैँको बानी र अहिलेको अवस्थाको जाल',
                },
                evidence: 'Deshalb arbeitet sie die ganze Woche von zu Hause aus im Homeoffice.',
                explain: {
                  en: 'Julia usually advises customers by phone (d), but she has a mild cold this week and works from home ("im Homeoffice", g).',
                  ne: 'जुलिया प्रायः फोनमा ग्राहकलाई सल्लाह दिन्छिन् (d), तर यो हप्ता सामान्य रुघाखोकी भएकाले घरबाटै काम ("im Homeoffice") गर्दै छिन् (g)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Lakshmi',
                options: [
                  { key: 'a', label: 'a', text: 'einen Computerkurs besuchen' },
                  { key: 'b', label: 'b', text: 'neue Büromöbel bestellen' },
                  { key: 'c', label: 'c', text: 'die Präsentation vorbereiten' },
                  { key: 'd', label: 'd', text: 'Kunden am Telefon beraten' },
                  { key: 'e', label: 'e', text: 'den Firmenkatalog übersetzen' },
                  { key: 'f', label: 'f', text: 'Gespräche mit Bewerbern führen' },
                  { key: 'g', label: 'g', text: 'im Homeoffice arbeiten' },
                  { key: 'h', label: 'h', text: 'die Kantine neu organisieren' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Frage-Verneinungs-Falle („Diesmal nicht!“)',
                  en: 'Rejected-guess trap ("Not this time!")',
                  ne: 'अनुमान काटिने जाल ("Diesmal nicht!")',
                },
                evidence: 'Ich darf diese Woche jeden Nachmittag den Computerkurs besuchen',
                explain: {
                  en: 'Thomas guesses she is translating the catalog again (e), but Lakshmi says "Diesmal nicht!" — she is attending the computer course every afternoon (a).',
                  ne: 'थोमसले फेरि क्याटलग अनुवाद गर्ने होला भन्ठान्छन् (e), तर लक्ष्मीले "Diesmal nicht!" भन्दै आफू हरेक दिउँसो कम्प्युटर कोर्स जाँदै छु भन्छिन् (a)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Marco',
                options: [
                  { key: 'a', label: 'a', text: 'einen Computerkurs besuchen' },
                  { key: 'b', label: 'b', text: 'neue Büromöbel bestellen' },
                  { key: 'c', label: 'c', text: 'die Präsentation vorbereiten' },
                  { key: 'd', label: 'd', text: 'Kunden am Telefon beraten' },
                  { key: 'e', label: 'e', text: 'den Firmenkatalog übersetzen' },
                  { key: 'f', label: 'f', text: 'Gespräche mit Bewerbern führen' },
                  { key: 'g', label: 'g', text: 'im Homeoffice arbeiten' },
                  { key: 'h', label: 'h', text: 'die Kantine neu organisieren' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Aufgabentausch-Falle („erst so geplant, aber …“)',
                  en: 'Swapped-task trap ("planned first, but swapped")',
                  ne: 'काम साटासाट भएको जाल',
                },
                evidence: 'Marco übersetzt jetzt den neuen Firmenkatalog, weil er schon alle Produktnamen kennt.',
                explain: {
                  en: 'Preparing the presentation (c) was only the first plan; the boss swapped tasks, so Marco is translating the new company catalog (e).',
                  ne: 'प्रेजेन्टेसन बनाउने (c) पुरानो योजना मात्र थियो; हाकिमले काम साटेकाले मार्कोले अहिले नयाँ कम्पनी क्याटलग अनुवाद गर्दै छन् (e)।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Thomas',
                options: [
                  { key: 'a', label: 'a', text: 'einen Computerkurs besuchen' },
                  { key: 'b', label: 'b', text: 'neue Büromöbel bestellen' },
                  { key: 'c', label: 'c', text: 'die Präsentation vorbereiten' },
                  { key: 'd', label: 'd', text: 'Kunden am Telefon beraten' },
                  { key: 'e', label: 'e', text: 'den Firmenkatalog übersetzen' },
                  { key: 'f', label: 'f', text: 'Gespräche mit Bewerbern führen' },
                  { key: 'g', label: 'g', text: 'im Homeoffice arbeiten' },
                  { key: 'h', label: 'h', text: 'die Kantine neu organisieren' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Falsche-Vermutung-Falle (Kantine vs. Präsentation)',
                  en: 'Wrong-assumption trap (canteen vs. presentation)',
                  ne: 'गलत अनुमानको जाल (क्यान्टिन vs प्रेजेन्टेसन)',
                },
                evidence: 'Du bereitest bis Freitag die Präsentation vor — ich schicke dir gleich alle Fotos dafür.',
                explain: {
                  en: 'Thomas thought he would help with the canteen plan (h), but the caretaker handles that alone. Lakshmi confirms Thomas prepares Friday’s presentation (c).',
                  ne: 'थोमसले क्यान्टिनको काम होला भन्ठानेका थिए (h), तर त्यो हाउसमाइस्टर एक्लैले गर्छन्। लक्ष्मीले थोमसको काम शुक्रबारको प्रेजेन्टेसन तयार पार्ने हो भन्छिन् (c)।',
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
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Hallo Ben! Hast du dir schon etwas in der Kantine ausgesucht? Die Pizza riecht heute richtig gut.',
                marks: [['Die Pizza', 'trap']],
              },
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Stimmt, aber nach einer großen Pizza bin ich bei der Besprechung um vierzehn Uhr immer so müde. Vielleicht nehme ich lieber den Fisch.',
                marks: [
                  ['immer so müde', 'clue'],
                  ['lieber den Fisch', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Schau mal an die Tafel: Fisch ist leider schon ausverkauft! Aber der bunte Salat mit frischem Brot sieht super aus.',
                marks: [
                  ['Fisch ist leider schon ausverkauft', 'clue'],
                  ['bunte Salat mit frischem Brot', 'clue'],
                ],
              },
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Oh, tatsächlich! Gut, dann nehme ich den Salat mit Brot — das ist leicht und lecker.',
                marks: [['nehme ich den Salat mit Brot', 'answer']],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was isst Ben heute zu Mittag in der Kantine?',
                options: [
                  { key: 'a', label: 'a', text: 'Pizza.' },
                  { key: 'b', label: 'b', text: 'Salat mit Brot.' },
                  { key: 'c', label: 'c', text: 'Fisch.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Drei-Optionen-Auswahl-Falle',
                  en: 'All-three-mentioned final choice trap',
                  ne: 'तीनवटै नाम आएर अन्त्यमा छान्ने जाल',
                },
                evidence: 'Gut, dann nehme ich den Salat mit Brot — das ist leicht und lecker.',
                explain: {
                  en: 'Pizza makes Ben sleepy before his 14:00 meeting (a), and fish is already sold out ("ausverkauft", c). He chooses the salad with bread (b).',
                  ne: 'पिज्जा खाँदा १४ बजेको बैठकमा निद्रा लाग्छ (a गलत), अनि माछा सकिसकेको छ ("ausverkauft", c गलत)। अन्त्यमा उनले सलाद र ब्रेड रोजे (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Frau Krüger',
                gender: 'female',
                de: 'Herr Demir, wo machen wir nächste Woche unseren Team-Workshop? Reicht unser Besprechungsraum im ersten Stock?',
                marks: [['Besprechungsraum im ersten Stock', 'trap']],
              },
              {
                speaker: 'Herr Demir',
                gender: 'male',
                de: 'Leider nicht, wir sind diesmal sechzehn Personen — dafür ist der Raum viel zu klein. Ich habe gestern im Hotel am Bahnhof gefragt, aber der Raum dort kostet fast fünfhundert Euro am Tag.',
                marks: [
                  ['viel zu klein', 'clue'],
                  ['Hotel am Bahnhof', 'trap'],
                  ['fast fünfhundert Euro', 'clue'],
                ],
              },
              {
                speaker: 'Frau Krüger',
                gender: 'female',
                de: 'Puh, das ist wirklich zu teuer! Und wie wäre es mit dem Seminarhaus am Stadtpark? Dort gibt es große, helle Räume zu fairen Preisen.',
                marks: [['Seminarhaus am Stadtpark', 'clue']],
              },
              {
                speaker: 'Herr Demir',
                gender: 'male',
                de: 'Super Idee! Ich rufe sofort im Seminarhaus an und buche einen Raum für Mittwoch.',
                marks: [['rufe sofort im Seminarhaus an und buche einen Raum', 'answer']],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wo soll der Team-Workshop nächste Woche stattfinden?',
                options: [
                  { key: 'a', label: 'a', text: 'In einem Seminarhaus.' },
                  { key: 'b', label: 'b', text: 'In einem Hotel am Bahnhof.' },
                  { key: 'c', label: 'c', text: 'Im Büro im ersten Stock.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausschluss-Falle (zu klein / zu teuer / gebucht)',
                  en: 'Elimination trap (too small / too pricey / final pick)',
                  ne: 'विकल्प काट्दै जाने जाल (सानो / महँगो / पक्का)',
                },
                evidence: 'Ich rufe sofort im Seminarhaus an und buche einen Raum für Mittwoch.',
                explain: {
                  en: 'The 1st-floor office room is too small for 16 people (c), and the station hotel is too expensive (b). They decide to book the training center ("Seminarhaus", a).',
                  ne: 'पहिलो तलाको कोठा १६ जनाका लागि सानो छ (c गलत), र स्टेसनको होटल धेरै महँगो छ (b गलत)। अन्त्यमा सेमिनार हाउस ("Seminarhaus") बुक गर्ने निधो हुन्छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Katrin',
                gender: 'female',
                de: 'Jonas, Frau Meyer geht am Freitag in Rente! Wir müssen noch ein Abschiedsgeschenk vom Team kaufen. Sollen wir ihr einen großen Blumenstrauß schenken?',
                marks: [['Blumenstrauß', 'trap']],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Blumen bekommt sie bestimmt schon vom Chef. Vielleicht lieber ein interessantes Buch?',
                marks: [
                  ['bekommt sie bestimmt schon vom Chef', 'clue'],
                  ['ein interessantes Buch', 'trap'],
                ],
              },
              {
                speaker: 'Katrin',
                gender: 'female',
                de: 'Hm, ich weiß leider gar nicht, was sie schon gelesen hat. Aber sie geht doch so gern mit ihrem Mann gut essen! Wie wäre es mit einem Gutschein für ein Restaurant?',
                marks: [['Gutschein für ein Restaurant', 'clue']],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Perfekt, darüber freut sie sich sicher! Den Restaurant-Gutschein besorge ich heute nach der Arbeit.',
                marks: [['Den Restaurant-Gutschein besorge ich heute', 'answer']],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was kauft das Team als Abschiedsgeschenk für Frau Meyer?',
                options: [
                  { key: 'a', label: 'a', text: 'Blumen.' },
                  { key: 'b', label: 'b', text: 'Ein Buch.' },
                  { key: 'c', label: 'c', text: 'Einen Restaurant-Gutschein.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Geschenk-Auswahl-Falle',
                  en: 'Gift-negotiation trap',
                  ne: 'उपहार छान्ने जाल',
                },
                evidence: 'Den Restaurant-Gutschein besorge ich heute nach der Arbeit.',
                explain: {
                  en: 'The boss will already buy flowers (a), and they do not know which books she has read (b). Jonas agrees to buy a restaurant voucher ("Restaurant-Gutschein", c).',
                  ne: 'फूल त हाकिमले नै दिन्छन् (a गलत), अनि उनले कुन किताब पढिसकिन् थाहा छैन (b गलत)। अन्त्यमा रेस्टुरेन्ट भौचर ("Restaurant-Gutschein") किन्ने पक्का हुन्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Herr Schulz',
                gender: 'male',
                de: 'Frau Yilmaz, um vierzehn Uhr haben wir unseren Termin bei der Firma Becker im Zentrum. Nehmen wir das Firmenauto?',
                marks: [['das Firmenauto', 'trap']],
              },
              {
                speaker: 'Frau Yilmaz',
                gender: 'female',
                de: 'Lieber nicht — um diese Zeit ist in der Innenstadt immer Stau und man findet keinen Parkplatz. Normalerweise fahre ich gern mit dem Fahrrad, aber es soll gleich stark regnen.',
                marks: [
                  ['immer Stau und man findet keinen Parkplatz', 'clue'],
                  ['mit dem Fahrrad, aber es soll gleich stark regnen', 'trap'],
                ],
              },
              {
                speaker: 'Herr Schulz',
                gender: 'male',
                de: 'Stimmt, die Wolken sehen schon dunkel aus. Dann nehmen wir einfach die U-Bahn! Die Station ist direkt neben unserem Büro und wir sind in zwölf Minuten dort.',
                marks: [['nehmen wir einfach die U-Bahn', 'answer']],
              },
              {
                speaker: 'Frau Yilmaz',
                gender: 'female',
                de: 'Gute Idee, dann bleiben wir trocken und sind pünktlich!',
                marks: [['Gute Idee', 'clue']],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie fahren Herr Schulz und Frau Yilmaz zum Kundentermin?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit der U-Bahn.' },
                  { key: 'b', label: 'b', text: 'Mit dem Firmenauto.' },
                  { key: 'c', label: 'c', text: 'Mit dem Fahrrad.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verkehrsmittel-Auswahl-Falle',
                  en: 'Transport-elimination trap',
                  ne: 'सवारीसाधन छान्ने जाल',
                },
                evidence: 'Dann nehmen wir einfach die U-Bahn! Die Station ist direkt neben unserem Büro',
                explain: {
                  en: 'Driving means traffic jams and no parking (b), and cycling fails because heavy rain is coming (c). They agree on the subway ("U-Bahn", a).',
                  ne: 'गाडीमा जाम र पार्किङको समस्या छ (b गलत), अनि भारी पानी पर्न लागेकोले साइकल मिल्दैन (c गलत)। दुवैजना मेट्रो रेल ("U-Bahn") मा जान सहमत हुन्छन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Sabine',
                gender: 'female',
                de: 'Lakshmi, ich brauche dringend einen Kaffee! Wollen wir um zehn Uhr zusammen eine kurze Pause machen?',
                marks: [['um zehn Uhr', 'trap']],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Gern, aber um zehn Uhr habe ich ein wichtiges Telefonat mit einem Kunden. Passt es dir vielleicht um zehn Uhr dreißig?',
                marks: [
                  ['um zehn Uhr habe ich ein wichtiges Telefonat', 'clue'],
                  ['um zehn Uhr dreißig', 'trap'],
                ],
              },
              {
                speaker: 'Sabine',
                gender: 'female',
                de: 'Ach schade, um halb elf muss ich kurz zum Chef. Aber um elf Uhr bin ich wieder frei. Geht elf Uhr bei dir?',
                marks: [
                  ['um halb elf muss ich kurz zum Chef', 'clue'],
                  ['um elf Uhr bin ich wieder frei', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ja, um elf Uhr passt es super! Dann treffen wir uns in der Teeküche.',
                marks: [['um elf Uhr passt es super', 'answer']],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wann machen Sabine und Lakshmi zusammen Kaffeepause?',
                options: [
                  { key: 'a', label: 'a', text: 'Um 10:00 Uhr.' },
                  { key: 'b', label: 'b', text: 'Um 11:00 Uhr.' },
                  { key: 'c', label: 'c', text: 'Um 10:30 Uhr.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Uhrzeiten-Verhandlungs-Falle (10:30 = halb elf)',
                  en: 'Time-negotiation trap (10:30 = halb elf)',
                  ne: 'समय मिलाउने जाल (१०:३० = halb elf)',
                },
                evidence: 'Ja, um elf Uhr passt es super! Dann treffen wir uns in der Teeküche.',
                explain: {
                  en: 'At 10:00 Lakshmi has a client call (a), and at 10:30 ("halb elf") Sabine must see the boss (c). Both are free at 11:00 (b).',
                  ne: '१० बजे लक्ष्मीको ग्राहकसँग फोन छ (a गलत), अनि १०:३० ("halb elf") मा साबिनाले हाकिमलाई भेट्नुपर्छ (c गलत)। दुवैजना ११ बजे खाली छन् (b)।',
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
          'Sie hören ein Radiointerview mit Markus Keller über Weiterbildungskurse für den Beruf. Sie hören den Text zweimal. Wählen Sie für die Aufgaben 16 bis 20: Richtig oder Falsch.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Herr Keller arbeitet seit fünf Jahren als Kursleiter.',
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
                de: 'Willkommen bei Radio Berufsstart! Unser Gast heute ist Markus Keller. Herr Keller, Sie arbeiten seit fünf Jahren als Kursleiter für Bewerbungstrainings und Bürokurse. Wer kommt eigentlich zu Ihnen? Sind das fast nur junge Leute direkt nach der Schule?',
                marks: [
                  ['seit fünf Jahren als Kursleiter', 'clue'],
                  ['fast nur junge Leute direkt nach der Schule', 'trap'],
                ],
              },
              {
                speaker: 'Markus Keller',
                gender: 'male',
                de: 'Hallo zusammen! Nein, ganz im Gegenteil. Natürlich haben wir auch ein paar junge Erwachsene um die zwanzig, die eine Ausbildung suchen. Aber die meisten Teilnehmenden sind zwischen dreißig und fünfzig Jahre alt und möchten ihren Beruf wechseln oder nach einer Pause wieder im Büro anfangen.',
                marks: [
                  ['Nein, ganz im Gegenteil', 'clue'],
                  ['die meisten Teilnehmenden sind zwischen dreißig und fünfzig Jahre alt', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Das ist interessant! Und was lernen die Teilnehmenden in Ihren Kursen vor allem? Schreiben Sie dort meistens E-Mails und Briefe?',
                marks: [['meistens E-Mails und Briefe', 'trap']],
              },
              {
                speaker: 'Markus Keller',
                gender: 'male',
                de: 'E-Mails schreiben wir natürlich auch, das gehört dazu. Aber am wichtigsten und häufigsten üben wir für Bewerbungsgespräche. Wir sitzen in kleinen Zweiergruppen und üben laut typische Fragen, damit niemand vor dem echten Gespräch nervös ist.',
                marks: [
                  ['E-Mails schreiben wir natürlich auch', 'trap'],
                  ['am wichtigsten und häufigsten üben wir für Bewerbungsgespräche', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Klingt sehr praktisch! Wie teuer ist so ein vierwöchiger Kurs? Müssen die Leute alles aus eigener Tasche bezahlen?',
                marks: [['aus eigener Tasche bezahlen', 'clue']],
              },
              {
                speaker: 'Markus Keller',
                gender: 'male',
                de: 'Normalerweise kostet ein Kurs einhundertachtzig Euro. Aber zum Glück müssen fast alle Teilnehmenden das Geld gar nicht selbst bezahlen: Meistens übernimmt der Arbeitgeber oder die Agentur für Arbeit die komplette Gebühr.',
                marks: [
                  ['einhundertachtzig Euro', 'trap'],
                  ['müssen fast alle Teilnehmenden das Geld gar nicht selbst bezahlen', 'answer'],
                  ['übernimmt der Arbeitgeber oder die Agentur für Arbeit', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Und wann finden die Kurse statt? Viele Berufstätige haben tagsüber ja keine Zeit — unterrichten Sie am Wochenende?',
                marks: [['am Wochenende', 'trap']],
              },
              {
                speaker: 'Markus Keller',
                gender: 'male',
                de: 'Früher haben wir Samstagskurse ausprobiert, aber die meisten Familien wollten das Wochenende lieber frei haben. Jetzt laufen alle Kurse am Dienstag- und Donnerstagabend von achtzehn bis zwanzig Uhr — und wer weit weg wohnt, kann auch bequem online von zu Hause teilnehmen.',
                marks: [
                  ['Früher haben wir Samstagskurse ausprobiert', 'trap'],
                  ['am Dienstag- und Donnerstagabend', 'clue'],
                  ['auch bequem online von zu Hause teilnehmen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Zum Schluss noch eine Frage: Sehen Sie Ihre ehemaligen Teilnehmenden nach dem Kurs manchmal wieder?',
                marks: [['ehemaligen Teilnehmenden', 'clue']],
              },
              {
                speaker: 'Markus Keller',
                gender: 'male',
                de: 'Ja, das ist das Schönste an meiner Arbeit! Einmal im Monat machen wir einen offenen Kaffeetreff in unserem Zentrum. Dort treffen sich frühere und neue Teilnehmende und tauschen Tipps für gute Stellen aus. Erst letzte Woche hat jemand genau dort einen tollen Bürojob gefunden!',
                marks: [
                  ['Einmal im Monat machen wir einen offenen Kaffeetreff', 'answer'],
                  ['treffen sich frühere und neue Teilnehmende', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'In den Kursen von Herrn Keller lernen fast nur junge Menschen direkt nach der Schule.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Moderations-Frage-Falle („fast nur“)',
                  en: 'Host-assumption trap ("almost only")',
                  ne: 'प्रस्तोताको अनुमान र "fast nur" को जाल',
                },
                evidence: 'Nein, ganz im Gegenteil. ... Aber die meisten Teilnehmenden sind zwischen dreißig und fünfzig Jahre alt',
                explain: {
                  en: 'Only the host guesses "almost only young people". Herr Keller answers "Nein, ganz im Gegenteil" — most participants are between 30 and 50 years old.',
                  ne: 'प्रस्तोताले मात्र "झन्डै युवाहरू मात्र" भनेर सोधेकी हुन्। हेर केलरले "Nein, ganz im Gegenteil" भन्दै अधिकांश सहभागी ३० देखि ५० वर्षका हुने बताउँछन्। त्यसैले Falsch हो।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Im Kurs üben die Teilnehmenden besonders oft für Bewerbungsgespräche.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Kontrast-Fokus („zwar … aber am wichtigsten“)',
                  en: 'Main-focus pivot ("naturally also ... but most often")',
                  ne: 'मुख्य विषयको मोड ("अर्को पनि... तर सबैभन्दा धेरै")',
                },
                evidence: 'Aber am wichtigsten und häufigsten üben wir für Bewerbungsgespräche.',
                explain: {
                  en: 'They write emails too, but the most important and frequent practice ("am wichtigsten und häufigsten") is preparing for job interviews ("Bewerbungsgespräche").',
                  ne: 'इमेल पनि लेख्छन्, तर सबैभन्दा मुख्य र धेरै अभ्यास ("am wichtigsten und häufigsten") जागिरको कुराकानी ("Bewerbungsgespräche") को हुन्छ। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Die meisten Teilnehmenden müssen die 180 Euro Kursgebühr selbst bezahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Preis- & Verneinungs-Falle („gar nicht selbst“)',
                  en: 'Price & negation trap ("do not pay themselves")',
                  ne: 'रकम र नकारको जाल ("आफैँ तिर्नुपर्दैन")',
                },
                evidence: 'Aber zum Glück müssen fast alle Teilnehmenden das Geld gar nicht selbst bezahlen: Meistens übernimmt der Arbeitgeber oder die Agentur für Arbeit die komplette Gebühr.',
                explain: {
                  en: 'Even though the price is 180 euros, almost none of the participants pay it themselves — usually the employer or job agency covers the whole fee.',
                  ne: 'शुल्क १८० युरो भए पनि लगभग सबै सहभागीले आफैँ तिर्नुपर्दैन — प्रायः कम्पनी (Arbeitgeber) वा रोजगार केन्द्रले पूरै पैसा तिरिदिन्छ। त्यसैले Falsch हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Man kann an den Abendkursen auch von zu Hause aus online teilnehmen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zusatzinfo am Satzende („und … auch online“)',
                  en: 'End-of-turn confirmation ("also online from home")',
                  ne: 'वाक्यको अन्त्यको थप जानकारी ("अनलाइन पनि")',
                },
                evidence: 'und wer weit weg wohnt, kann auch bequem online von zu Hause teilnehmen.',
                explain: {
                  en: 'All courses run on Tuesday and Thursday evenings, and people living farther away can join online from home ("online von zu Hause teilnehmen").',
                  ne: 'सबै कोर्स मङ्गलबार र बिहीबार साँझ चल्छन् र टाढा बस्नेले घरबाटै अनलाइन सहभागी हुन सक्छन् ("online von zu Hause teilnehmen")। त्यसैले Richtig हो।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Nach dem Kurs treffen sich frühere und neue Teilnehmende einmal im Monat.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Häufigkeits-Abgleich („einmal im Monat“)',
                  en: 'Frequency match ("once a month")',
                  ne: 'समय अन्तराल मिलान ("महिनामा एक पटक")',
                },
                evidence: 'Einmal im Monat machen wir einen offenen Kaffeetreff in unserem Zentrum. Dort treffen sich frühere und neue Teilnehmende',
                explain: {
                  en: 'He directly confirms a monthly open coffee meetup ("Einmal im Monat") where former and new participants meet to share job tips.',
                  ne: 'उनले महिनामा एक पटक ("Einmal im Monat") पुरानो र नयाँ सहभागी भेटेर कफी खाँदै जागिरका टिप्स साटासाट गर्ने बताउँछन्। त्यसैले Richtig सही छ।',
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
          'Lesen Sie den Text aus einem Berufs-Blog und die Aufgaben 1 bis 5. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Worüber schreibt Lakshmi in diesem Blog?',
          options: [
            { key: 'a', label: 'a', text: 'Über ihren Urlaub in München.' },
            { key: 'b', label: 'b', text: 'Über ihr Praktikum im Büro.' },
            { key: 'c', label: 'c', text: 'Über einen neuen Sportverein.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Mein erster Monat im Büro: Tipps für den Start',
            subhead: 'Berufs-Blog · Von Lakshmi Shrestha · 14. März',
            paragraphs: [
              {
                de: 'Hallo zusammen! Ich bin Lakshmi Shrestha, zwanzig Jahre alt, komme aus Kathmandu und lebe seit einem Jahr in München. Vor vier Wochen habe ich ein dreimonatiges Praktikum in einem kleinen Reisebüro angefangen. Vor dem ersten Tag war ich ziemlich nervös — nicht wegen der Arbeit am Computer, denn Excel kannte ich schon gut, sondern weil ich große Angst vor dem Telefonieren auf Deutsch hatte.',
                marks: [
                  ['nicht wegen der Arbeit am Computer', 'trap'],
                  ['große Angst vor dem Telefonieren auf Deutsch hatte', 'answer'],
                ],
              },
              {
                de: 'Unser Büro öffnet morgens um 8:00 Uhr, aber meine Arbeitszeit beginnt immer erst um 8:30 Uhr. Ab 9:00 Uhr können dann die ersten Kundinnen und Kunden anrufen. Jeden Montag um 9:00 Uhr machen wir außerdem eine kurze Teambesprechung von zwanzig Minuten. Dort besprechen wir alle wichtigen Aufgaben für die Woche, und ich schreibe mir alles ordentlich in mein Notizbuch.',
                marks: [
                  ['öffnet morgens um 8:00 Uhr', 'trap'],
                  ['meine Arbeitszeit beginnt immer erst um 8:30 Uhr', 'answer'],
                  ['Ab 9:00 Uhr', 'trap'],
                ],
              },
              {
                de: 'In der Mittagspause gehe ich meistens mit zwei netten Kollegen in die Kantine im Erdgeschoss. In der ersten Woche habe ich noch Brote von zu Hause mitgebracht, weil ich dachte, das Essen dort wäre zu teuer. Dann habe ich erfahren, dass Praktikanten fünfzig Prozent Rabatt bekommen: Ein warmes vegetarisches Menü kostet für mich nur 3 Euro 20! Kostenlos ist es zwar nicht, aber viel günstiger als im Café nebenan.',
                marks: [
                  ['Brote von zu Hause mitgebracht', 'trap'],
                  ['Praktikanten fünfzig Prozent Rabatt bekommen: Ein warmes vegetarisches Menü kostet für mich nur 3 Euro 20!', 'answer'],
                  ['Kostenlos ist es zwar nicht', 'trap'],
                ],
              },
              {
                de: 'Besonders toll finde ich, dass meine Chefin mich beim Deutschlernen unterstützt. Jeden Mittwochnachmittag darf ich zwei Stunden während der Arbeitszeit an einem Online-Kurs für Bürodeutsch teilnehmen. Und wenn ich schwierige E-Mails an Hotels schreiben muss, schauen meine Kollegen immer gern kurz drüber, bevor ich die Nachricht abschicke.',
                marks: [
                  ['Jeden Mittwochnachmittag darf ich zwei Stunden während der Arbeitszeit an einem Online-Kurs für Bürodeutsch teilnehmen', 'answer'],
                  ['schauen meine Kollegen immer gern kurz drüber', 'trap'],
                ],
              },
              {
                de: 'Am meisten überrascht haben mich die Arbeitszeiten. In meinem früheren Nebenjob in einem Café musste ich fast jeden Samstag arbeiten. Hier im Büro ist das Wochenende immer frei, und am Freitag dürfen wir oft schon um 15:00 Uhr nach Hause gehen, wenn alles fertig ist. Die Arbeit gefällt mir so gut, dass ich mich für diesen Herbst direkt hier für eine Ausbildung bewerben möchte.',
                marks: [
                  ['früheren Nebenjob in einem Café', 'trap'],
                  ['am Freitag dürfen wir oft schon um 15:00 Uhr', 'trap'],
                  ['für diesen Herbst direkt hier für eine Ausbildung bewerben möchte', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Wovor hatte Lakshmi vor dem Praktikum am meisten Angst?',
            options: [
              { key: 'a', label: 'a', text: 'Vor der Arbeit am Computer.' },
              { key: 'b', label: 'b', text: 'Vor dem Telefonieren auf Deutsch.' },
              { key: 'c', label: 'c', text: 'Vor der großen Reise nach München.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kontrast-Falle („nicht wegen … sondern weil“)',
              en: 'Contrast trap ("not because of ... but because")',
              ne: 'विपरीत जोडको जाल ("त्यसले होइन... बरु यो कारणले")',
            },
            evidence: 'nicht wegen der Arbeit am Computer, denn Excel kannte ich schon gut, sondern weil ich große Angst vor dem Telefonieren auf Deutsch hatte.',
            explain: {
              en: 'She was NOT nervous about computer work ("nicht wegen der Arbeit am Computer", a). After "sondern", she gives the real fear: making phone calls in German (b).',
              ne: 'उनलाई कम्प्युटरको कामको डर थिएन ("nicht wegen der Arbeit am Computer", a गलत)। "sondern" पछि उनले वास्तविक डर जर्मनमा फोनमा बोल्ने ("Telefonieren auf Deutsch") रहेको बताउँछिन् (b)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Wann beginnt die tägliche Arbeitszeit von Lakshmi?',
            options: [
              { key: 'a', label: 'a', text: 'Um 8:00 Uhr.' },
              { key: 'b', label: 'b', text: 'Um 9:00 Uhr.' },
              { key: 'c', label: 'c', text: 'Um 8:30 Uhr.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Uhrzeiten-Zuordnungs-Falle',
              en: 'Multiple office times trap',
              ne: 'तीन समयबीच छान्ने जाल',
            },
            evidence: 'Unser Büro öffnet morgens um 8:00 Uhr, aber meine Arbeitszeit beginnt immer erst um 8:30 Uhr.',
            explain: {
              en: '8:00 is when the office opens (a), and 9:00 is when customer calls and the Monday meeting start (b). Lakshmi’s own workday starts at 8:30 (c).',
              ne: '८:०० बजे अफिस खुल्छ (a गलत) र ९:०० बजे ग्राहकको फोन अनि सोमबारको बैठक सुरु हुन्छ (b गलत)। लक्ष्मीको काम हरेक दिन ८:३० बजे सुरु हुन्छ (c)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Warum isst Lakshmi jetzt meistens in der Kantine?',
            options: [
              { key: 'a', label: 'a', text: 'Weil das Essen dort für Praktikanten sehr günstig ist.' },
              { key: 'b', label: 'b', text: 'Weil sie zu Hause keine Brote mehr hat.' },
              { key: 'c', label: 'c', text: 'Weil das Mittagessen für sie kostenlos ist.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Rabatt-vs.-Kostenlos-Falle',
              en: 'Discount vs. free trap',
              ne: 'छुट बनाम निःशुल्कको जाल',
            },
            evidence: 'dass Praktikanten fünfzig Prozent Rabatt bekommen: Ein warmes vegetarisches Menü kostet für mich nur 3 Euro 20! Kostenlos ist es zwar nicht',
            explain: {
              en: 'It is NOT free ("Kostenlos ist es zwar nicht", c), and she simply stopped bringing sandwiches once she found out interns get 50% off and pay only 3.20 € (a).',
              ne: 'खाना निःशुल्क होइन ("Kostenlos ist es zwar nicht", c गलत), तर इन्टर्नहरूलाई ५०% छुट पाएर ३,२० युरो मात्र पर्ने भएकाले निकै सस्तो ("sehr günstig") छ (a)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Was macht Lakshmi am Mittwochnachmittag?',
            options: [
              { key: 'a', label: 'a', text: 'Sie verschickt alle Hotel-E-Mails ganz allein.' },
              { key: 'b', label: 'b', text: 'Sie besucht während der Arbeitszeit einen Online-Kurs.' },
              { key: 'c', label: 'c', text: 'Sie geht schon um 15:00 Uhr nach Hause.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Wochentags-Verwechslungs-Falle (Mittwoch vs. Freitag)',
              en: 'Weekday-swap trap (Wednesday vs. Friday)',
              ne: 'बार सटासट जाल (बुधबार vs शुक्रबार)',
            },
            evidence: 'Jeden Mittwochnachmittag darf ich zwei Stunden während der Arbeitszeit an einem Online-Kurs für Bürodeutsch teilnehmen.',
            explain: {
              en: 'Leaving at 15:00 happens on Fridays, not Wednesdays (c), and colleagues help check tricky emails (a). On Wednesday afternoons she takes an online office-German course during work hours (b).',
              ne: '१५ बजे घर जाने त शुक्रबार हो, बुधबार होइन (c गलत), अनि कठिन इमेलमा सहकर्मीले सघाउँछन् (a गलत)। बुधबार दिउँसो उनी कामकै समयमा अनलाइन कोर्स गर्छिन् (b)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Was plant Lakshmi für diesen Herbst?',
            options: [
              { key: 'a', label: 'a', text: 'Sie möchte wieder samstags im Café arbeiten.' },
              { key: 'b', label: 'b', text: 'Sie will nach Kathmandu zurückfliegen.' },
              { key: 'c', label: 'c', text: 'Sie möchte sich in der Firma für eine Ausbildung bewerben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Vergangenheit-vs.-Zukunft-Falle',
              en: 'Past job vs. future plan trap',
              ne: 'पुरानो काम बनाम भविष्यको योजनाको जाल',
            },
            evidence: 'dass ich mich für diesen Herbst direkt hier für eine Ausbildung bewerben möchte.',
            explain: {
              en: 'Working Saturdays at a café was her old job ("früheren Nebenjob", a), and Kathmandu is just where she is from (b). For this autumn she plans to apply for an apprenticeship at the same office (c).',
              ne: 'क्याफेमा शनिबार काम गर्ने त उनको पुरानो काम थियो (a गलत) र काठमाडौँ उनको घर हो (b गलत)। आउँदो शरद (Herbst) को लागि उनी यहीँ अफिसमा Ausbildung को लागि एप्लाई गर्न चाहन्छिन् (c)।',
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
          'Lesen Sie die Informationstafel im Büro- und Weiterbildungszentrum und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Sie möchten ein Paket für die Firma abgeben. Wohin gehen Sie?',
          options: [
            { key: 'a', label: 'a', text: 'Ins Erdgeschoss.' },
            { key: 'b', label: 'b', text: 'In den 1. Stock.' },
            { key: 'c', label: 'c', text: 'In den 3. Stock.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Büro- & Weiterbildungszentrum „Stadtpark“ — Wegweiser',
            subhead: 'Öffnungszeiten: Mo–Fr 7:30–20:00 Uhr · Sa 9:00–14:00 Uhr · Sonntag geschlossen',
            paragraphs: [
              {
                de: 'Untergeschoss (UG): Fahrradkeller (Zugang nur mit Mitarbeiterkarte), Tiefgarage (Gäste: 2 Euro pro Stunde; Kursteilnehmende zahlen nur 1 Euro mit einem Stempel vom Empfang), Schließfächer für große Taschen.',
                marks: [
                  ['Fahrradkeller (Zugang nur mit Mitarbeiterkarte)', 'trap'],
                  ['Kursteilnehmende zahlen nur 1 Euro mit einem Stempel vom Empfang', 'answer'],
                ],
              },
              {
                de: 'Erdgeschoss (EG): Empfang & Besucherausweise, Poststelle (Paketabgabe bis 16:00 Uhr), Betriebskantine „Grüner Tisch“ (Frühstück 7:30–10:00 Uhr, warmes Mittagessen 11:30–14:30 Uhr — ab 14:00 Uhr alle Salate zum halben Preis; Zahlung nur mit Karte oder Betriebsausweis, kein Bargeld).',
                marks: [
                  ['Frühstück 7:30–10:00 Uhr', 'trap'],
                  ['ab 14:00 Uhr alle Salate zum halben Preis', 'trap'],
                  ['Zahlung nur mit Karte oder Betriebsausweis, kein Bargeld', 'answer'],
                ],
              },
              {
                de: '1. Stock: Personalabteilung (Raum 101–105 · Bewerbungsunterlagen persönlich abgeben: Montag, Mittwoch und Freitag von 9:00 bis 12:30 Uhr), Betriebsrat, Druck- und Kopierraum (kostenlos für Mitarbeitende; Gäste bezahlen am Empfang).',
                marks: [
                  ['Bewerbungsunterlagen persönlich abgeben: Montag, Mittwoch und Freitag von 9:00 bis 12:30 Uhr', 'answer'],
                  ['Druck- und Kopierraum', 'trap'],
                ],
              },
              {
                de: '2. Stock: Weiterbildungsräume 201–208 (Deutsch im Beruf, Buchhaltung, Präsentationstechnik), Computer-Labor (Raum 210 — freies Üben für alle Kursteilnehmenden am Dienstag und Donnerstag von 16:00 bis 19:00 Uhr ohne Anmeldung).',
                marks: [
                  ['Computer-Labor (Raum 210 — freies Üben für alle Kursteilnehmenden am Dienstag und Donnerstag von 16:00 bis 19:00 Uhr ohne Anmeldung)', 'answer'],
                ],
              },
              {
                de: '3. Stock: Konferenzräume „Ahorn“ und „Birke“ (Buchung mindestens 24 Stunden vorher per E-Mail an raum@stadtpark-buero.de), IT-Hilfe & Technikservice (Raum 306 — schnelle Hilfe bei Laptop, Drucker und WLAN, Mo–Fr 8:00–17:00 Uhr).',
                marks: [
                  ['Buchung mindestens 24 Stunden vorher per E-Mail', 'trap'],
                  ['IT-Hilfe & Technikservice (Raum 306 — schnelle Hilfe bei Laptop, Drucker und WLAN', 'answer'],
                ],
              },
              {
                de: '4. Stock & Dachterrasse: Geschäftsleitung, Ruheraum für die Mittagspause (bitte keine Telefonate!), Kaffeelounge mit Getränkeautomaten (auch am Samstag geöffnet; bitte benutzte Tassen in die Spülmaschine stellen).',
                marks: [
                  ['Ruheraum für die Mittagspause', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie möchten am Dienstag um 12:00 Uhr in der Kantine essen. Was müssen Sie beachten?',
            options: [
              { key: 'a', label: 'a', text: 'Sie können dort nicht mit Bargeld bezahlen.' },
              { key: 'b', label: 'b', text: 'Die Salate kosten um 12:00 Uhr nur die Hälfte.' },
              { key: 'c', label: 'c', text: 'Es gibt um 12:00 Uhr noch Frühstück.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Uhrzeiten- & Zahlungsregel-Falle',
              en: 'Time-window & payment-rule trap',
              ne: 'समय सीमा र भुक्तानी नियमको जाल',
            },
            evidence: 'Zahlung nur mit Karte oder Betriebsausweis, kein Bargeld',
            explain: {
              en: 'Breakfast ends at 10:00 (c), and half-price salads only start at 14:00 (b). At 12:00, the canteen rule applies: card or company badge only — no cash ("kein Bargeld", a).',
              ne: 'ब्रेकफास्ट १० बजे सकिन्छ (c गलत) र आधा मूल्यको सलाद १४ बजेपछि मात्र हो (b गलत)। क्यान्टिनमा कार्ड वा कम्पनी पास मात्र चल्छ, नगद चल्दैन ("kein Bargeld", a)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie möchten Ihre Bewerbungsunterlagen persönlich in der Personalabteilung abgeben. Wann geht das?',
            options: [
              { key: 'a', label: 'a', text: 'Am Dienstag um 10:00 Uhr.' },
              { key: 'b', label: 'b', text: 'Am Mittwoch um 11:00 Uhr.' },
              { key: 'c', label: 'c', text: 'Am Freitag um 14:00 Uhr.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Tag- & Sprechzeiten-Falle',
              en: 'Specific days & cutoff-hour trap',
              ne: 'बार र समय सीमाको जाल',
            },
            evidence: 'Bewerbungsunterlagen persönlich abgeben: Montag, Mittwoch und Freitag von 9:00 bis 12:30 Uhr',
            explain: {
              en: 'Drop-off is only on Monday, Wednesday, and Friday from 9:00 to 12:30. Tuesday is not listed (a), and Friday at 14:00 is past 12:30 (c). Wednesday at 11:00 fits cleanly (b).',
              ne: 'आवेदन कागजात सोमबार, बुधबार र शुक्रबार ९:०० देखि १२:३० सम्म मात्र बुझाउन मिल्छ। मङ्गलबार मिल्दैन (a गलत) र शुक्रबार १४ बजे समय नाघिसक्छ (c गलत)। बुधबार ११ बजे ठ्याक्कै मिल्छ (b)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Ihr Laptop verbindet sich nicht mit dem Firmen-WLAN. Wohin gehen Sie?',
            options: [
              { key: 'a', label: 'a', text: 'In den 1. Stock zum Druck- und Kopierraum.' },
              { key: 'b', label: 'b', text: 'In den 2. Stock, Raum 210.' },
              { key: 'c', label: 'c', text: 'In den 3. Stock, Raum 306.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Etagen-Verwechslungs-Falle (Computer-Labor vs. IT-Hilfe)',
              en: 'Floor-function trap (computer lab vs. IT support)',
              ne: 'तलाको सेवा झुक्किने जाल (कम्प्युटर ल्याब vs आईटी सहयोग)',
            },
            evidence: '3. Stock: ... IT-Hilfe & Technikservice (Raum 306 — schnelle Hilfe bei Laptop, Drucker und WLAN',
            explain: {
              en: 'Room 210 on the 2nd floor is only for independent course practice (b), and the 1st floor is for printing/copying (a). Laptop and Wi-Fi help is on the 3rd floor, Room 306 (c).',
              ne: 'दोस्रो तलाको कोठा २१० कोर्स अभ्यास गर्ने ल्याब हो (b गलत) र पहिलो तलामा फोटोकपी मात्र हुन्छ (a गलत)। ल्यापटप र वाइफाइको सहयोग तेस्रो तलाको कोठा ३०६ मा पाइन्छ (c)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Sie besuchen hier einen Kurs und parken Ihr Auto in der Tiefgarage. Wie zahlen Sie weniger?',
            options: [
              { key: 'a', label: 'a', text: 'Sie holen sich am Empfang einen Stempel.' },
              { key: 'b', label: 'b', text: 'Sie zeigen im Untergeschoss Ihre Mitarbeiterkarte.' },
              { key: 'c', label: 'c', text: 'Sie schreiben 24 Stunden vorher eine E-Mail.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Regel-Vermischungs-Falle (Fahrrad vs. Auto vs. Konferenz)',
              en: 'Cross-rule mix-up trap (bike vs. car vs. room)',
              ne: 'नियम मिसिने जाल (साइकल vs गाडी vs बैठक कोठा)',
            },
            evidence: 'Kursteilnehmende zahlen nur 1 Euro mit einem Stempel vom Empfang',
            explain: {
              en: 'The staff card is for the bicycle cellar (b), and the 24-hour email rule is for booking conference rooms (c). Course participants pay 1 € instead of 2 € by getting a stamp at reception (a).',
              ne: 'कर्मचारी कार्ड साइकल राख्ने ठाउँको लागि हो (b गलत) र २४ घण्टाअघिको इमेल बैठक कोठा बुक गर्न हो (c गलत)। कोर्स सहभागीले रिसेप्सनमा छाप (Stempel) लगाएर सस्तोमा पार्किङ गर्न पाउँछन् (a)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Sie besuchen einen Kurs und möchten am Donnerstag um 17:00 Uhr frei am Computer üben. Was gilt?',
            options: [
              { key: 'a', label: 'a', text: 'Sie müssen sich vorher im 2. Stock anmelden.' },
              { key: 'b', label: 'b', text: 'Sie gehen am besten in den Ruheraum im 4. Stock.' },
              { key: 'c', label: 'c', text: 'Sie können ohne Anmeldung in Raum 210 gehen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Bedingungs-Falle („ohne Anmeldung“)',
              en: 'Condition trap ("no registration needed")',
              ne: 'सर्तको जाल ("दर्ता चाहिँदैन")',
            },
            evidence: 'Computer-Labor (Raum 210 — freies Üben für alle Kursteilnehmenden am Dienstag und Donnerstag von 16:00 bis 19:00 Uhr ohne Anmeldung)',
            explain: {
              en: 'Thursday at 17:00 falls right inside the open practice hours (16:00–19:00) in Room 210, and it explicitly says "ohne Anmeldung" — no registration needed (c).',
              ne: 'बिहीबार १७:०० बजे कोठा २१० को खुला अभ्यास समय (१६:००–१९:००) भित्र पर्छ र त्यहाँ स्पष्ट "ohne Anmeldung" (दर्ता बिना) लेखिएको छ (c)।',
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
          'Lesen Sie die E-Mail von Herrn Berger und die Aufgaben 11 bis 15. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer schreibt diese E-Mail?',
          options: [
            { key: 'a', label: 'a', text: 'Ein neuer Kunde.' },
            { key: 'b', label: 'b', text: 'Der Abteilungsleiter.' },
            { key: 'c', label: 'c', text: 'Die Trainerin Frau Hoffmann.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'email',
            header: 'Wichtige Infos: Software-Schulung & neuer Kantinenplan ab Montag',
            subhead: 'Von: t.berger@nordlicht-handel.de · An: alle-mitarbeitenden@nordlicht-handel.de · Donnerstag, 10:15 Uhr',
            paragraphs: [
              {
                de: 'Liebe Kolleginnen und Kollegen, ab nächsten Montag ändert sich bei uns im Haus einiges, deshalb möchte ich Sie kurz informieren. Unsere geplante Software-Schulung findet nicht wie zuerst geschrieben am Dienstag statt, weil unsere Trainerin Frau Hoffmann an diesem Tag krankgeschrieben ist. Wir verschieben die Schulung auf Donnerstag von 10:00 bis 13:00 Uhr im großen Konferenzraum.',
                marks: [
                  ['nicht wie zuerst geschrieben am Dienstag', 'trap'],
                  ['weil unsere Trainerin Frau Hoffmann an diesem Tag krankgeschrieben ist', 'answer'],
                  ['auf Donnerstag von 10:00 bis 13:00 Uhr im großen Konferenzraum', 'clue'],
                ],
              },
              {
                de: 'Alle Mitarbeitenden aus dem Verkauf und der Verwaltung müssen an der Schulung teilnehmen; für die Auszubildenden gibt es nächste Woche einen eigenen Termin. Bitte bringen Sie Ihren eigenen Firmenlaptop mit — Schreibblöcke und Stifte liegen schon auf den Tischen bereit. Wer am Donnerstag im Urlaub oder auf Dienstreise ist, schaut sich später einfach das Video im Intranet an.',
                marks: [
                  ['Alle Mitarbeitenden aus dem Verkauf und der Verwaltung müssen', 'trap'],
                  ['für die Auszubildenden gibt es nächste Woche einen eigenen Termin', 'answer'],
                  ['bringen Sie Ihren eigenen Firmenlaptop mit', 'answer'],
                  ['Schreibblöcke und Stifte liegen schon auf den Tischen bereit', 'trap'],
                  ['Urlaub oder auf Dienstreise', 'trap'],
                ],
              },
              {
                de: 'Außerdem gibt es gute Neuigkeiten aus unserer Kantine: Ab Montag testet das Küchenteam vier Wochen lang jeden Tag zwei vegetarische Gerichte statt nur einem. Das beliebte Schnitzel gibt es weiterhin immer mittwochs, nicht mehr montags. Die Preise bleiben gleich, aber Sie müssen Ihr Wunschgericht jetzt immer bis 10:30 Uhr morgens in der Firmen-App bestellen, damit weniger Essen weggeworfen wird.',
                marks: [
                  ['weiterhin immer mittwochs, nicht mehr montags', 'trap'],
                  ['Die Preise bleiben gleich', 'trap'],
                  ['bis 10:30 Uhr morgens in der Firmen-App bestellen', 'answer'],
                ],
              },
              {
                de: 'Zum Schluss noch eine Bitte zur Büroküche im 2. Stock: Unsere alte Kaffeemaschine ist leider kaputt. Am Freitagmorgen liefert eine Firma eine neue Maschine. Bis dahin holen Sie sich bitte kostenlosen Kaffee und Tee direkt in der Kantine im Erdgeschoss. Bei Fragen antworten Sie einfach bis Freitag um 12:00 Uhr auf diese E-Mail. Viele Grüße, Thomas Berger (Abteilungsleiter)',
                marks: [
                  ['Büroküche im 2. Stock: Unsere alte Kaffeemaschine ist leider kaputt', 'trap'],
                  ['Bis dahin holen Sie sich bitte kostenlosen Kaffee und Tee direkt in der Kantine im Erdgeschoss', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Warum findet die Software-Schulung erst am Donnerstag statt?',
            options: [
              { key: 'a', label: 'a', text: 'Weil der große Konferenzraum am Dienstag belegt ist.' },
              { key: 'b', label: 'b', text: 'Weil die Trainerin am Dienstag krank ist.' },
              { key: 'c', label: 'c', text: 'Weil viele Mitarbeitende am Dienstag im Urlaub sind.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ursachen-Falle (Krankheit vs. Urlaub)',
              en: 'Cause trap (sick trainer vs. vacation mention)',
              ne: 'कारण छुट्याउने जाल (बिरामी प्रशिक्षक vs बिदा)',
            },
            evidence: 'weil unsere Trainerin Frau Hoffmann an diesem Tag krankgeschrieben ist.',
            explain: {
              en: 'Vacation ("Urlaub") is only mentioned in paragraph 2 for anyone absent on Thursday (c), and the room is never said to be booked (a). The reason for moving from Tuesday is that the trainer Frau Hoffmann is on sick leave ("krankgeschrieben", b).',
              ne: 'बिदा ("Urlaub") को कुरा दोस्रो अनुच्छेदमा बिहीबार अनुपस्थित हुनेहरूबारे मात्र छ (c गलत)। मङ्गलबारको तालिम बिहीबार सार्नुको कारण प्रशिक्षक फ्राउ होफमान बिरामी हुनु ("krankgeschrieben") हो (b)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Was sollen die Teilnehmenden zur Schulung mitbringen?',
            options: [
              { key: 'a', label: 'a', text: 'Ihren Firmenlaptop.' },
              { key: 'b', label: 'b', text: 'Schreibblöcke und Stifte.' },
              { key: 'c', label: 'c', text: 'Ein Video aus dem Intranet.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Mitbringen-vs.-Bereitliegen-Falle',
              en: 'Bring-yourself vs. already-provided trap',
              ne: 'आफैँ ल्याउने बनाम टेबलमै हुने सामानको जाल',
            },
            evidence: 'Bitte bringen Sie Ihren eigenen Firmenlaptop mit — Schreibblöcke und Stifte liegen schon auf den Tischen bereit.',
            explain: {
              en: 'Notepads and pens are already waiting on the tables (b), and the intranet video is for staff who miss the session (c). Everyone attending must bring their company laptop (a).',
              ne: 'कपी र कलम टेबलमै राखिएका छन् (b गलत) र इन्ट्रानेट भिडियो छुटेकाहरूका लागि हो (c गलत)। सहभागीले आफ्नै अफिस ल्यापटप ("Firmenlaptop") ल्याउनुपर्छ (a)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Wer muss am Donnerstag NICHT zur Schulung kommen?',
            options: [
              { key: 'a', label: 'a', text: 'Die Mitarbeitenden aus dem Verkauf.' },
              { key: 'b', label: 'b', text: 'Die Mitarbeitenden aus der Verwaltung.' },
              { key: 'c', label: 'c', text: 'Die Auszubildenden.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ausnahme-Falle (NICHT)',
              en: 'Exception trap (who is NOT required)',
              ne: 'अपवाद चिन्ने जाल ("NICHT")',
            },
            evidence: 'Alle Mitarbeitenden aus dem Verkauf und der Verwaltung müssen an der Schulung teilnehmen; für die Auszubildenden gibt es nächste Woche einen eigenen Termin.',
            explain: {
              en: 'Sales ("Verkauf", a) and administration ("Verwaltung", b) MUST attend on Thursday. Apprentices ("Auszubildenden", c) get their own separate session next week.',
              ne: 'बिक्री ("Verkauf", a) र प्रशासन ("Verwaltung", b) का कर्मचारी अनिवार्य आउनुपर्छ। प्रशिक्षार्थीहरू ("Auszubildenden") का लागि अर्को हप्ता छुट्टै मिति छ (c)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Was ist ab Montag in der Kantine neu?',
            options: [
              { key: 'a', label: 'a', text: 'Das Mittagessen wird teurer.' },
              { key: 'b', label: 'b', text: 'Man muss das Essen morgens in der App bestellen.' },
              { key: 'c', label: 'c', text: 'Es gibt kein Schnitzel mehr.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Änderungs-Falle (Preis bleibt gleich / Tag wechselt)',
              en: 'What-actually-changed trap',
              ne: 'के साँच्चै बदलियो भन्ने जाँच्ने जाल',
            },
            evidence: 'Die Preise bleiben gleich, aber Sie müssen Ihr Wunschgericht jetzt immer bis 10:30 Uhr morgens in der Firmen-App bestellen',
            explain: {
              en: 'Prices stay the same ("bleiben gleich", a), and Schnitzel is still served on Wednesdays (c). What is new is ordering your meal in the company app by 10:30 each morning (b).',
              ne: 'मूल्य उही रहन्छ (a गलत) र स्नित्सेल बुधबार अझै पाइन्छ (c गलत)। नयाँ नियम भनेको बिहान १०:३० भित्र कम्पनीको एपमा खाना अर्डर गर्नुपर्ने हो (b)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Wo bekommen die Mitarbeitenden bis Freitagmorgen Kaffee?',
            options: [
              { key: 'a', label: 'a', text: 'In der Büroküche im 2. Stock.' },
              { key: 'b', label: 'b', text: 'Im großen Konferenzraum.' },
              { key: 'c', label: 'c', text: 'In der Kantine im Erdgeschoss.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Übergangslösungs-Falle („Bis dahin …“)',
              en: 'Temporary-location trap ("until then")',
              ne: 'अस्थायी व्यवस्थाको जाल ("त्यतिन्जेलसम्म...")',
            },
            evidence: 'Bis dahin holen Sie sich bitte kostenlosen Kaffee und Tee direkt in der Kantine im Erdgeschoss.',
            explain: {
              en: 'The 2nd-floor kitchen machine is broken until Friday morning (a). Until the new one arrives ("Bis dahin"), staff can get free coffee and tea downstairs in the ground-floor canteen (c).',
              ne: 'दोस्रो तलाको कफी मेसिन शुक्रबार बिहानसम्म बिग्रिएको छ (a गलत)। त्यतिन्जेल ("Bis dahin") भुइँतलाको क्यान्टिनमा निःशुल्क कफी र चिया पाइन्छ (c)।',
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
          'Lesen Sie die sechs Anzeigen a bis f und die Aufgaben 16 bis 20. Welche Anzeige passt zu welcher Person? Wählen Sie a, b, c, d, e oder f. Wenn keine Anzeige passt, wählen Sie 0.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Nadia arbeitet tagsüber und sucht einen Kurs am Abend, um besser berufliche E-Mails zu schreiben.',
          options: [
            { key: 'a', label: 'a', text: 'Aushilfe im Büro am Vormittag' },
            { key: 'b', label: 'b', text: 'Empfangskraft für Hotel (Vollzeit)' },
            { key: 'c', label: 'c', text: 'Abendkurs: Deutsch am Arbeitsplatz' },
            { key: 'd', label: 'd', text: 'Küchenhilfe für Betriebskantine' },
            { key: 'e', label: 'e', text: 'Bürokaufmann / -frau im Export' },
            { key: 'f', label: 'f', text: 'Samstagsjob im Fahrradgeschäft' },
            { key: '0', label: '0', text: 'Keine passende Anzeige' },
          ],
          answer: 'c',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–f',
            cards: [
              {
                key: 'a',
                title: 'Aushilfe im Büro am Vormittag (m/w/d)',
                meta: 'Steuerbüro Kranz · Stadtmitte · 15 Std./Woche',
                de: 'Wir suchen ab sofort eine freundliche Aushilfe für leichte Büroarbeiten (Post sortieren, Termine eintragen, Kaffee für Gäste). Arbeitszeit: Montag bis Freitag, 8:30 bis 11:30 Uhr. Keine Berufserfahrung nötig — wir zeigen Ihnen alles! Gute Deutschkenntnisse (ab A2) sind wichtig.',
                marks: [
                  ['leichte Büroarbeiten', 'answer'],
                  ['Montag bis Freitag, 8:30 bis 11:30 Uhr', 'answer'],
                  ['Keine Berufserfahrung nötig', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Empfangskraft für Hotel gesucht (Vollzeit)',
                meta: 'Stadthotel Linde · 40 Std./Woche · Schichtdienst',
                de: 'Für unsere Rezeption suchen wir eine zuverlässige Person in Vollzeit. Sie sprechen sehr gut Deutsch und Englisch und arbeiten gern mit internationalen Gästen. Arbeitszeiten auch am Wochenende und am Abend. Mindestens zwei Jahre Erfahrung im Hotel sind Pflicht.',
                marks: [
                  ['Rezeption', 'answer'],
                  ['sehr gut Deutsch und Englisch', 'answer'],
                  ['auch am Wochenende und am Abend', 'answer'],
                  ['Mindestens zwei Jahre Erfahrung im Hotel', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Abendkurs: Deutsch am Arbeitsplatz (A2/B1)',
                meta: 'Volkshochschule Nord · Di & Do 18:30–20:00 Uhr',
                de: 'Sie arbeiten schon tagsüber und möchten sicherer E-Mails schreiben und telefonieren? In unserem Abendkurs üben Sie typische Bürosituationen in kleinen Gruppen. Kosten: 95 Euro für 8 Wochen, inklusive Kursbuch.',
                marks: [
                  ['E-Mails schreiben und telefonieren', 'clue'],
                  ['Abendkurs', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Küchenhilfe für moderne Betriebskantine',
                meta: 'Kantine TechPark · Mo–Fr 7:00–14:30 Uhr',
                de: 'Unser freundliches Kantinenteam sucht Verstärkung beim Zubereiten von Salaten, bei der Essensausgabe und beim Spülen. Keine Arbeit am Abend und kein Wochenenddienst! Kostenloses Frühstück und Mittagessen inklusive. Auch für Quereinsteiger ohne Ausbildung geeignet.',
                marks: [
                  ['Kantinenteam', 'answer'],
                  ['Keine Arbeit am Abend und kein Wochenenddienst!', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Bürokauffrau / Bürokaufmann im Export (Vollzeit)',
                meta: 'Alpen-Logistik GmbH · Industriegebiet Süd · Vor Ort',
                de: 'Wir suchen eine ausgebildete Fachkraft für unsere Exportabteilung (40 Stunden pro Woche, Montag bis Freitag im Büro vor Ort). Sie brauchen eine abgeschlossene kaufmännische Ausbildung, mindestens drei Jahre Berufserfahrung sowie fließendes Deutsch und Französisch.',
                marks: [
                  ['im Büro vor Ort', 'trap'],
                  ['abgeschlossene kaufmännische Ausbildung', 'trap'],
                  ['fließendes Deutsch und Französisch', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Samstagsjob: Kundenbetreuung im Fahrradgeschäft',
                meta: 'Radhaus am Ring · Nur samstags 9:30–17:00 Uhr',
                de: 'Perfekt für Studierende! Sie beraten unsere Kundinnen und Kunden beim Kauf von Stadträdern und Zubehör und bedienen die Kasse. Wir zahlen 15 Euro pro Stunde. Voraussetzung: Spaß am Kontakt mit Menschen — Technik-Profi müssen Sie nicht sein!',
                marks: [
                  ['Perfekt für Studierende!', 'answer'],
                  ['Spaß am Kontakt mit Menschen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Lakshmi studiert nachmittags und sucht eine kleine Bürostelle nur am Vormittag. Sie hat noch keine Berufserfahrung.',
            options: [
              { key: 'a', label: 'a', text: 'Aushilfe im Büro am Vormittag' },
              { key: 'b', label: 'b', text: 'Empfangskraft für Hotel (Vollzeit)' },
              { key: 'c', label: 'c', text: 'Abendkurs: Deutsch am Arbeitsplatz' },
              { key: 'd', label: 'd', text: 'Küchenhilfe für Betriebskantine' },
              { key: 'e', label: 'e', text: 'Bürokaufmann / -frau im Export' },
              { key: 'f', label: 'f', text: 'Samstagsjob im Fahrradgeschäft' },
              { key: '0', label: '0', text: 'Keine passende Anzeige' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Teiltreffer-Falle (Büro Aushilfe vs. Vollzeit-Büro)',
              en: 'Partial-match trap (morning helper vs. full-time office)',
              ne: 'आंशिक मिलान जाल (बिहानको सहयोगी vs पूरा समयको अफिस)',
            },
            evidence: 'Arbeitszeit: Montag bis Freitag, 8:30 bis 11:30 Uhr. Keine Berufserfahrung nötig',
            explain: {
              en: 'Ad (e) is also an office job, but demands full-time hours, an apprenticeship, and 3 years of experience. Ad (a) matches all three needs: office work, mornings only (8:30–11:30), and no experience needed.',
              ne: 'विज्ञापन (e) पनि अफिसकै काम हो, तर त्यहाँ पूरा समय र ३ वर्षको अनुभव चाहिन्छ। विज्ञापन (a) मा बिहान मात्र (८:३०–११:३०), अफिसको काम र अनुभव नचाहिने तीनै सर्त मिल्छन्।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Herr Demir möchte in einer Küche arbeiten, hat aber abends und am Wochenende keine Zeit, weil er sich um seine Kinder kümmert.',
            options: [
              { key: 'a', label: 'a', text: 'Aushilfe im Büro am Vormittag' },
              { key: 'b', label: 'b', text: 'Empfangskraft für Hotel (Vollzeit)' },
              { key: 'c', label: 'c', text: 'Abendkurs: Deutsch am Arbeitsplatz' },
              { key: 'd', label: 'd', text: 'Küchenhilfe für Betriebskantine' },
              { key: 'e', label: 'e', text: 'Bürokaufmann / -frau im Export' },
              { key: 'f', label: 'f', text: 'Samstagsjob im Fahrradgeschäft' },
              { key: '0', label: '0', text: 'Keine passende Anzeige' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Arbeitszeit-Ausschluss-Falle (kein Abend / kein Wochenende)',
              en: 'Schedule-filter match (no evenings, no weekends)',
              ne: 'समय सर्त मिलान (बेलुका र छुट्टीको दिन काम नभएको)',
            },
            evidence: 'Kantine TechPark · Mo–Fr 7:00–14:30 Uhr ... Keine Arbeit am Abend und kein Wochenenddienst!',
            explain: {
              en: 'Ad (d) is a kitchen helper job in a company canteen running Mon–Fri 7:00–14:30 with explicitly no evening or weekend shifts.',
              ne: 'विज्ञापन (d) कम्पनी क्यान्टिनको भान्सा सहयोगी काम हो जुन सोम–शुक्र ७:००–१४:३० मात्र चल्छ, बेलुका र शनिबार–आइतबार काम हुँदैन।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Jonas studiert Informatik und möchte nur am Samstag Geld verdienen. Er spricht gern mit Menschen.',
            options: [
              { key: 'a', label: 'a', text: 'Aushilfe im Büro am Vormittag' },
              { key: 'b', label: 'b', text: 'Empfangskraft für Hotel (Vollzeit)' },
              { key: 'c', label: 'c', text: 'Abendkurs: Deutsch am Arbeitsplatz' },
              { key: 'd', label: 'd', text: 'Küchenhilfe für Betriebskantine' },
              { key: 'e', label: 'e', text: 'Bürokaufmann / -frau im Export' },
              { key: 'f', label: 'f', text: 'Samstagsjob im Fahrradgeschäft' },
              { key: '0', label: '0', text: 'Keine passende Anzeige' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Wochentag- & Studentenjob-Abgleich',
              en: 'Saturday-only student job match',
              ne: 'शनिबार मात्रको विद्यार्थी काम मिलान',
            },
            evidence: 'Nur samstags 9:30–17:00 Uhr ... Perfekt für Studierende! ... Spaß am Kontakt mit Menschen',
            explain: {
              en: 'Ad (f) is specifically for students on Saturdays only (9:30–17:00) and asks for enjoying contact with people ("Spaß am Kontakt mit Menschen").',
              ne: 'विज्ञापन (f) विद्यार्थीका लागि शनिबार मात्र (९:३०–१७:००) को काम हो र मान्छेसँग बोल्न रमाइलो मान्ने ("Spaß am Kontakt mit Menschen") खोजेको छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Sofie hat eine kaufmännische Ausbildung und vier Jahre Büroerfahrung. Sie spricht Deutsch und Englisch, aber kein Französisch, und sucht eine Vollzeitstelle im Homeoffice.',
            options: [
              { key: 'a', label: 'a', text: 'Aushilfe im Büro am Vormittag' },
              { key: 'b', label: 'b', text: 'Empfangskraft für Hotel (Vollzeit)' },
              { key: 'c', label: 'c', text: 'Abendkurs: Deutsch am Arbeitsplatz' },
              { key: 'd', label: 'd', text: 'Küchenhilfe für Betriebskantine' },
              { key: 'e', label: 'e', text: 'Bürokaufmann / -frau im Export' },
              { key: 'f', label: 'f', text: 'Samstagsjob im Fahrradgeschäft' },
              { key: '0', label: '0', text: 'Keine passende Anzeige' },
            ],
            answer: '0',
            trapTag: {
              de: 'Null-Treffer-Falle (Französisch & Vor Ort statt Homeoffice)',
              en: 'No-match ("0") trap (French & on-site deal-breakers)',
              ne: 'कुनै नमिल्ने ("0") जाल (फ्रेन्च भाषा र अफिसमै आउनुपर्ने सर्त)',
            },
            evidence: 'im Büro vor Ort ... sowie fließendes Deutsch und Französisch.',
            explain: {
              en: 'Ad (e) looks close at first glance (commercial training + 3+ years experience), but fails two deal-breakers: it requires fluent French ("fließendes ... Französisch") and is on-site ("im Büro vor Ort"), not Homeoffice. So no ad matches ("0").',
              ne: 'विज्ञापन (e) सुरुमा मिल्छ जस्तो देखिन्छ, तर दुई मुख्य सर्त मिल्दैनन्: फ्रेन्च भाषा अनिवार्य छ र घरबाट (Homeoffice) होइन अफिसमै ("im Büro vor Ort") काम गर्नुपर्छ। त्यसैले उत्तर "0" (कुनै मिल्दैन) हुन्छ।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Marco hat drei Jahre an einer Hotelrezeption gearbeitet. Er spricht sehr gut Deutsch und Englisch und kann auch am Wochenende arbeiten.',
            options: [
              { key: 'a', label: 'a', text: 'Aushilfe im Büro am Vormittag' },
              { key: 'b', label: 'b', text: 'Empfangskraft für Hotel (Vollzeit)' },
              { key: 'c', label: 'c', text: 'Abendkurs: Deutsch am Arbeitsplatz' },
              { key: 'd', label: 'd', text: 'Küchenhilfe für Betriebskantine' },
              { key: 'e', label: 'e', text: 'Bürokaufmann / -frau im Export' },
              { key: 'f', label: 'f', text: 'Samstagsjob im Fahrradgeschäft' },
              { key: '0', label: '0', text: 'Keine passende Anzeige' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Vollabgleich (Erfahrung + Sprachen + Wochenende)',
              en: 'Full requirement match (experience + languages + weekend)',
              ne: 'सबै सर्त मिलान (अनुभव + भाषा + शनिबार–आइतबार)',
            },
            evidence: 'Für unsere Rezeption ... sehr gut Deutsch und Englisch ... auch am Wochenende und am Abend. Mindestens zwei Jahre Erfahrung im Hotel sind Pflicht.',
            explain: {
              en: 'Marco meets every requirement of ad (b): 3 years of hotel reception experience (exceeds the 2-year minimum), fluent German and English, and weekend availability.',
              ne: 'मार्कोका सबै योग्यता विज्ञापन (b) सँग ठ्याक्कै मिल्छन्: होटल रिसेप्सनमा ३ वर्षको अनुभव (न्यूनतम २ वर्षभन्दा बढी), राम्रो जर्मन र अङ्ग्रेजी, अनि शनिबार–आइतबार काम गर्न सक्ने।',
            },
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SCHREIBEN — 2 Teile (30 min · Teil 1: SMS · Teil 2: Halbformelle E-Mail)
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
          'Sie wollten um 12:30 Uhr mit Ihrem Kollegen Lukas in der Kantine essen. Aber Ihre Teambesprechung dauert länger als geplant. Schreiben Sie Lukas eine SMS (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Entschuldigen Sie sich bei Lukas.',
            en: 'Apologize to Lukas.',
            ne: 'लुकाससँग माफी माग्नुहोस्।',
          },
          {
            de: 'Schreiben Sie, warum Sie nicht um 12:30 Uhr kommen können.',
            en: 'Write why you cannot come at 12:30.',
            ne: '१२:३० बजे किन आउन सक्नुहुन्न भनेर कारण लेख्नुहोस्।',
          },
          {
            de: 'Schlagen Sie eine neue Uhrzeit für das Mittagessen vor.',
            en: 'Suggest a new time for lunch.',
            ne: 'दिउँसोको खानाको लागि नयाँ समय प्रस्ताव गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover all 3 bullets clearly: apology, concrete reason ("Teambesprechung dauert länger"), and an exact new clock time.',
            ne: 'तीनवटै बुँदा स्पष्ट समेट्नुहोस्: माफी, स्पष्ट कारण ("Teambesprechung dauert länger"), र ठोस नयाँ समय।',
          },
          {
            criterion: 'Anrede & Gruß · du-Form',
            en: 'Lukas is a colleague you address as "du": open with "Hallo Lukas," and close with "Bis gleich!" + your first name.',
            ne: 'लुकास तपाईंको सहकर्मी हुन् जसलाई "du" भनिन्छ: "Hallo Lukas," बाट सुरु गरेर "Bis gleich!" + पहिलो नामले अन्त्य गर्नुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau (~25 Wörter)',
            en: 'Send the verb to the end after "weil", keep sentences short and clear, capitalize nouns, and stay around 20–30 words.',
            ne: '"weil" पछि क्रिया वाक्यको अन्त्यमा राख्नुहोस्, वाक्य छोटा र सफा बनाउनुहोस्, नाम ठूलो अक्षरमा लेख्नुहोस् र २०–३० शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Lukas,\nes tut mir leid, aber ich komme später, weil unsere Besprechung länger dauert. Können wir um 13:15 Uhr zusammen essen?\nBis gleich!\nLakshmi',
          marks: [
            ['Hallo Lukas,', 'clue'],
            ['es tut mir leid', 'answer'],
            ['weil unsere Besprechung länger dauert.', 'answer'],
            ['um 13:15 Uhr zusammen essen?', 'answer'],
            ['Bis gleich!', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10: Exactly 25 words, natural "du" SMS tone for a colleague, covers all 3 bullets cleanly (apology, "weil"-clause with verb-final "dauert", and exact new time 13:15), and signs off naturally.',
            ne: 'पूरा १०/१०: ठ्याक्कै २५ शब्द, सहकर्मीलाई सुहाउने अनौपचारिक "du" SMS शैली, तीनवटै बुँदा पूरा (माफी, "weil" पछि क्रिया अन्त्यमा, र ठोस समय १३:१५), अनि सफा अन्त्य छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Lukas,\nentschuldigung, weil meine Besprechung dauert noch lange. Wir essen heute etwas später in der Kantine.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrter Lukas,', 'trap'],
            ['weil meine Besprechung dauert noch lange.', 'trap'],
            ['etwas später', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10: Uses stiff formal greeting and closing for a close colleague, keeps "dauert" in position 2 after "weil", writes vague "etwas später" instead of a real clock time (misses bullet 3!), and forgets to sign a name.',
            ne: '६,५/१० मा झर्छ: सहकर्मीलाई औपचारिक "Sehr geehrter" र "Mit freundlichen Grüßen" लेखियो, "weil" पछि क्रिया अन्त्यमा नराखी बीचमै राखियो, ठोस समय नलेखी "etwas später" मात्र लेखियो (बुँदा ३ अधुरो!), र अन्त्यमा नाम छुट्यो।',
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
          'Ihre Chefin, Frau Winter, hat Ihnen eine E-Mail über einen Computerkurs am nächsten Mittwoch geschickt. Sie möchten gern an dem Kurs teilnehmen. Schreiben Sie eine E-Mail an Frau Winter (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Bedanken Sie sich für die Information und sagen Sie, dass Sie teilnehmen möchten.',
            en: 'Thank her for the information and say that you want to join.',
            ne: 'जानकारीको लागि धन्यवाद दिनुहोस् र कोर्समा सहभागी हुन चाहन्छु भन्नुहोस्।',
          },
          {
            de: 'Fragen Sie nach der Uhrzeit und dem Raum für den Kurs.',
            en: 'Ask about the time and room for the course.',
            ne: 'कोर्सको समय र कोठा कुन हो भनेर सोध्नुहोस्।',
          },
          {
            de: 'Fragen Sie, ob Sie Ihren eigenen Laptop mitbringen sollen.',
            en: 'Ask whether you should bring your own laptop.',
            ne: 'आफ्नै ल्यापटप लिएर आउनुपर्छ कि भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Hit every half of all 3 bullets: thanks + clear sign-up, BOTH time AND room question, and the laptop question.',
            ne: 'तीनवटै बुँदाका सबै भाग पूरा गर्नुहोस्: धन्यवाद + सहभागिता पक्का, समय र कोठा दुवैको प्रश्न, अनि ल्यापटपको प्रश्न।',
          },
          {
            criterion: 'Anrede & Gruß · Sie-Form',
            en: 'Frau Winter is your boss: use polite "Liebe Frau Winter," or "Sehr geehrte Frau Winter,", capital "Sie/Ihnen", and "Mit freundlichen Grüßen" + full name.',
            ne: 'फ्राउ विन्टर तपाईंकी हाकिम हुन्: "Liebe Frau Winter," वा "Sehr geehrte Frau Winter,", ठूलो "Sie/Ihnen", र "Mit freundlichen Grüßen" + पूरा नाम लेख्नुहोस्।',
          },
          {
            criterion: 'Grammatik & Wortzahl (30–40 Wörter)',
            en: 'Use clean modal + infinitive word order ("teilnehmen", "mitbringen"), separable verb placement ("findet ... statt"), and stay between 30 and 40 words.',
            ne: 'मोडल क्रिया + मूल क्रिया ("teilnehmen", "mitbringen") र छुट्टिने क्रिया ("findet ... statt") सही क्रममा राख्नुहोस् अनि ३०–४० शब्दमा लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Liebe Frau Winter,\nvielen Dank für die Info zum Computerkurs! Ich möchte am Mittwoch sehr gern teilnehmen. Wann und in welchem Raum findet der Kurs statt? Soll ich meinen Laptop mitbringen?\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Liebe Frau Winter,', 'clue'],
            ['vielen Dank für die Info zum Computerkurs!', 'answer'],
            ['Ich möchte am Mittwoch sehr gern teilnehmen.', 'answer'],
            ['Wann und in welchem Raum findet der Kurs statt?', 'answer'],
            ['Soll ich meinen Laptop mitbringen?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10: 36 words right in the 30–40 target, polite "Sie" register from top to bottom, answers every part of all 3 bullets (thanks, joining, time + room, laptop), uses "stattfinden" accurately, and signs with full name.',
            ne: 'पूरा १०/१०: ३६ शब्द (३०–४० को ठ्याक्कै सीमाभित्र), सुरुदेखि अन्त्यसम्म विनम्र "Sie" शैली, तीनवटै बुँदाका सबै भाग पूरा (धन्यवाद, सहभागिता, समय + कोठा, ल्यापटप), अनि पूरा नामसहित सफा अन्त्य छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Frau Winter,\ndanke für Computerkurs. Ich komme am Mittwoch. Kannst du mir sagen, wann der Kurs beginnt? Ich freue mich sehr.\nTschüss\nLakshmi',
          marks: [
            ['Hallo Frau Winter,', 'trap'],
            ['danke für Computerkurs.', 'trap'],
            ['Kannst du mir sagen', 'trap'],
            ['wann der Kurs beginnt?', 'clue'],
            ['Tschüss', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10: Clashes formal "Frau Winter" with informal "Kannst du" and "Tschüss", drops the article before "Computerkurs", forgets to ask about the ROOM in bullet 2, and leaves out bullet 3 (the laptop question) completely.',
            ne: '६,५/१० मा झर्छ: "Frau Winter" सँग अनौपचारिक "Kannst du" र "Tschüss" मिसाउँदा शैली बिग्रियो, "Computerkurs" अगाडि आर्टिकल छुट्यो, बुँदा २ मा कोठा सोध्न छुट्यो, अनि बुँदा ३ (ल्यापटपको प्रश्न) पूरै छुट्यो।',
          },
        },
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SPRECHEN — 3 Teile (prepMin: 0 · T1: 4 Karten · T2: Monolog · T3: Kalender)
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
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Arbeit & Alltag“. Stellen Sie Ihrem Partner / Ihrer Partnerin vier Fragen und antworten Sie auf seine / ihre Fragen.',
        promptTitle: 'Vier Themenkarten: Arbeit & Alltag',
        cards: [
          {
            head: 'Karte 1 · Arbeitsweg',
            prompt: 'Wie zur Arbeit / zum Kurs?',
            cue: 'Wie kommen Sie morgens zur Arbeit oder zum Kurs?',
          },
          {
            head: 'Karte 2 · Arbeitszeit',
            prompt: 'Anfang & Feierabend',
            cue: 'Wann fangen Sie morgens an und wann haben Sie Feierabend?',
          },
          {
            head: 'Karte 3 · Mittagspause',
            prompt: 'Kantine / Essen mittags',
            cue: 'Wo und was essen Sie in der Mittagspause?',
          },
          {
            head: 'Karte 4 · Kollegen',
            prompt: 'Team / Kurskollegen',
            cue: 'Wie sind Ihre Kollegen im Büro oder im Kurs?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Stefan)',
            gender: 'male',
            de: 'Hallo! Ich beginne mit der ersten Karte „Arbeitsweg“: Wie kommen Sie morgens zur Arbeit oder zum Deutschkurs?',
            en: 'Hi! I will start with the first card "commute": How do you get to work or your German class in the morning?',
            ne: 'नमस्ते! म पहिलो कार्ड "Arbeitsweg" बाट सुरु गर्छु: तपाईं बिहान अफिस वा जर्मन क्लास कसरी जानुहुन्छ?',
          },
          {
            speaker: 'Partner (Stefan)',
            gender: 'male',
            de: 'Und wo verbringen Sie normalerweise Ihre Mittagspause?',
            en: 'And where do you usually spend your lunch break?',
            ne: 'अनि तपाईं प्रायः आफ्नो दिउँसोको खाजा ब्रेक कहाँ बिताउनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Stefan)',
            gender: 'male',
            de: 'Hallo! Ich fange mit „Arbeitsweg“ an: Wie kommen Sie morgens zur Arbeit oder zum Kurs?',
            marks: [['Wie kommen Sie morgens zur Arbeit oder zum Kurs?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich fahre meistens mit der U-Bahn ins Büro, weil die Station nur fünf Minuten von meiner Wohnung entfernt ist. Der Weg dauert etwa zwanzig Minuten. Und wann fangen Sie morgens mit der Arbeit an?',
            marks: [
              ['mit der U-Bahn ins Büro', 'answer'],
              ['weil die Station nur fünf Minuten von meiner Wohnung entfernt ist.', 'clue'],
              ['wann fangen Sie morgens mit der Arbeit an?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Stefan)',
            gender: 'male',
            de: 'Ich beginne um acht Uhr dreißig und habe meistens um siebzehn Uhr Feierabend. Wo essen Sie eigentlich in Ihrer Mittagspause?',
            marks: [
              ['um acht Uhr dreißig', 'clue'],
              ['Wo essen Sie eigentlich in Ihrer Mittagspause?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich esse oft mit zwei Kollegen in der Betriebskantine, weil das Essen dort frisch und günstig ist. Manchmal bringe ich aber auch Reis und Gemüse von zu Hause mit. Wie sind denn Ihre Kollegen im Team?',
            marks: [
              ['in der Betriebskantine', 'answer'],
              ['weil das Essen dort frisch und günstig ist.', 'clue'],
              ['Wie sind denn Ihre Kollegen im Team?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Stefan)',
            gender: 'male',
            de: 'Meine Kollegen sind sehr freundlich und wir helfen uns immer, wenn viel Arbeit da ist. Am Freitag trinken wir oft zusammen einen Kaffee.',
            marks: [['sehr freundlich und wir helfen uns immer', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Das klingt nach einer richtig guten Stimmung im Büro!',
            marks: [['guten Stimmung im Büro!', 'answer']],
          },
        ],
        examinerWatch: {
          en: 'Give 2 full sentences per answer with a small reason ("weil …") instead of one-word replies ("Mit der U-Bahn."). Keep "Sie" steady across all four cards and react briefly to your partner’s last answer.',
          ne: 'एउटै शब्द ("Mit der U-Bahn.") मात्र नदिएर हरेक उत्तरमा "weil …" जोडेर २ पूरा वाक्य बोल्नुहोस्। चारै कार्डमा "Sie" शैली एकरूप राख्नुहोस् र साथीको जवाफमा छोटो प्रतिक्रिया दिनुहोस्।',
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
          'Sie bekommen eine Karte mit einem Thema und vier Stichpunkten. Erzählen Sie etwas über sich zu allen vier Punkten. Danach stellt die Prüferin eine oder zwei Fragen.',
        promptTitle: 'Thema: Wie sieht ein typischer Arbeitstag oder Lerntag bei Ihnen aus?',
        cards: [
          {
            head: 'Punkt 1 · Am Morgen',
            prompt: 'Aufstehen, Frühstück, Weg',
            cue: 'Mein Tag beginnt um … Uhr. Danach …',
          },
          {
            head: 'Punkt 2 · Aufgaben',
            prompt: 'Computer, E-Mails, Team oder Kurs',
            cue: 'Am Vormittag arbeite ich … / lerne ich …',
          },
          {
            head: 'Punkt 3 · Mittagspause',
            prompt: 'Kantine, Kollegen oder eigenes Essen',
            cue: 'Um halb eins mache ich Pause und …',
          },
          {
            head: 'Punkt 4 · Feierabend',
            prompt: 'Wann fertig? Einkaufen, Sport, Ausruhen',
            cue: 'Nach der Arbeit gehe ich gern …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, bitte erzählen Sie uns: Wie sieht ein typischer Arbeitstag oder Lerntag bei Ihnen aus?',
            en: 'Ms. Shrestha, please tell us: What does a typical workday or study day look like for you?',
            ne: 'श्रेष्ठ जी, कृपया हामीलाई भन्नुहोस्: तपाईंको सामान्य काम वा पढाइको दिन कस्तो हुन्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Noch eine Frage: Was machen Sie am liebsten, wenn ein Tag im Büro besonders anstrengend war?',
            en: 'Thank you! One more question: What do you like to do most when a day at the office was especially tiring?',
            ne: 'धन्यवाद! अर्को एउटा प्रश्न: अफिसको दिन धेरै थाक्ने खालको हुँदा तपाईं के गर्न सबैभन्दा मन पराउनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Bitte beginnen Sie, Frau Shrestha: Wie sieht ein typischer Arbeitstag bei Ihnen aus?',
            marks: [['typischer Arbeitstag', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist mein typischer Arbeitstag im Praktikum. Morgens stehe ich um sieben Uhr auf, frühstücke kurz mit Tee und Brot und fahre dann mit der U-Bahn ins Büro. Ab halb neun lese ich zuerst E-Mails, trage Termine am Computer ein und helfe bei Fragen im Team. Um zwölf Uhr dreißig mache ich mit zwei netten Kolleginnen Mittagspause in der Kantine, weil es dort warmes vegetarisches Essen gibt. Um siebzehn Uhr habe ich Feierabend; danach kaufe ich oft frisches Gemüse ein, koche zu Hause und telefoniere kurz mit meiner Familie in Kathmandu.',
            marks: [
              ['Mein Thema ist mein typischer Arbeitstag', 'clue'],
              ['stehe ich um sieben Uhr auf', 'answer'],
              ['lese ich zuerst E-Mails, trage Termine am Computer ein', 'answer'],
              ['Mittagspause in der Kantine', 'answer'],
              ['Um siebzehn Uhr habe ich Feierabend', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Und was machen Sie am liebsten, wenn ein Arbeitstag besonders anstrengend war?',
            marks: [['wenn ein Arbeitstag besonders anstrengend war?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Wenn ein Tag sehr anstrengend war, gehe ich zuerst zwanzig Minuten im Park spazieren, weil mich die frische Luft entspannt. Danach höre ich zu Hause ruhige Musik und gehe früh schlafen.',
            marks: [
              ['Wenn ein Tag sehr anstrengend war, gehe ich', 'answer'],
              ['weil mich die frische Luft entspannt.', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Because Goethe A2 gives zero prep time, open with "Mein Thema ist …" and walk straight through the 4 mindmap spokes using time links ("morgens", "ab halb neun", "um zwölf Uhr dreißig", "danach"). Mirror the examiner’s "wenn …" clause in your follow-up answer.',
          ne: 'Goethe A2 मा तयारी समय शून्य हुने भएकाले "Mein Thema ist …" बाट सुरु गरी चारै बुँदा क्रमशः समय शब्द ("morgens", "ab halb neun", "um zwölf Uhr dreißig", "danach") ले जोडेर बोल्नुहोस्। परीक्षकको थप प्रश्नमा "Wenn …" समातेर जवाफ दिनुहोस्।',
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
          'Sie und Ihr Kollege / Ihre Kollegin müssen am Donnerstag zusammen eine kurze Präsentation für die Teambesprechung vorbereiten. Finden Sie anhand Ihres Kalenders eine gemeinsame Uhrzeit und einen Ort.',
        promptTitle: 'Ihr Terminkalender: Donnerstag – Präsentation vorbereiten',
        cards: [
          {
            head: '09:00 – 11:00 Uhr · Belegt',
            prompt: 'Teambesprechung im Konferenzraum',
            cue: 'Absagen: Tut mir leid, da habe ich …',
          },
          {
            head: '11:30 – 13:00 Uhr · Belegt',
            prompt: 'Kundentermin & Mittagessen in der Kantine',
            cue: 'Absagen: Um 12 Uhr geht es leider nicht, weil …',
          },
          {
            head: '14:00 – 16:30 Uhr · FREI',
            prompt: 'Zeit für die Präsentation',
            cue: 'Vorschlagen: Wie wäre es um 14:00 oder 15:00 Uhr?',
          },
          {
            head: '17:00 – 18:30 Uhr · Belegt',
            prompt: 'Computerkurs im 2. Stock',
            cue: 'Absagen: Ab 17 Uhr besuche ich …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Kollege (Stefan)',
            gender: 'male',
            de: 'Hi Lakshmi, wir müssen ja am Donnerstag unsere Präsentation für Freitag fertig machen. Hast du gleich morgens um 10:00 Uhr Zeit?',
            en: 'Hi Lakshmi, we need to finish our presentation for Friday on Thursday. Are you free right away at 10:00 AM?',
            ne: 'हाई लक्ष्मी, हामीले बिहीबार शुक्रबारको प्रेजेन्टेसन तयार पार्नुपर्छ नि। के तिमी बिहान १० बजे खाली छौ?',
          },
          {
            speaker: 'Kollege (Stefan)',
            gender: 'male',
            de: 'Um 14:00 Uhr habe ich leider noch ein wichtiges Telefonat mit einem Kunden, aber ab 15:00 Uhr bin ich frei. Passt dir 15:00 Uhr — und wo sollen wir arbeiten?',
            en: 'At 2:00 PM I still have an important call with a client, but from 3:00 PM I am free. Does 3:00 PM work for you — and where should we work?',
            ne: 'दिउँसो २ बजे त मेरो ग्राहकसँग फोन छ, तर ३ बजेदेखि खाली छु। तिमीलाई ३ बजे मिल्छ — अनि हामी कहाँ बसेर काम गर्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kollege (Stefan)',
            gender: 'male',
            de: 'Hi Lakshmi, wir müssen am Donnerstag noch unsere Präsentation vorbereiten. Passt es dir um 10:00 Uhr?',
            marks: [['Passt es dir um 10:00 Uhr?', 'trap']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, Stefan, um 10:00 Uhr kann ich leider nicht, weil ich bis 11:00 Uhr in der Teambesprechung bin. Danach habe ich einen Kundentermin und esse kurz in der Kantine. Wie wäre es um 14:00 Uhr?',
            marks: [
              ['um 10:00 Uhr kann ich leider nicht', 'answer'],
              ['weil ich bis 11:00 Uhr in der Teambesprechung bin.', 'clue'],
              ['Wie wäre es um 14:00 Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Kollege (Stefan)',
            gender: 'male',
            de: 'Schade, um 14:00 Uhr muss ich noch mit einem Kunden telefonieren. Aber ab 15:00 Uhr habe ich Zeit! Geht es bei dir um 15:00 Uhr?',
            marks: [
              ['um 14:00 Uhr muss ich noch mit einem Kunden telefonieren.', 'trap'],
              ['ab 15:00 Uhr habe ich Zeit!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 15:00 Uhr passt super! Ich muss erst um 17:00 Uhr zu meinem Computerkurs, also haben wir genug Zeit. Wo wollen wir uns treffen — in der Kantine oder in einem ruhigen Raum?',
            marks: [
              ['15:00 Uhr passt super!', 'answer'],
              ['erst um 17:00 Uhr zu meinem Computerkurs', 'clue'],
              ['Wo wollen wir uns treffen', 'answer'],
            ],
          },
          {
            speaker: 'Kollege (Stefan)',
            gender: 'male',
            de: 'In der Kantine ist es oft zu laut. Sollen wir einfach im Raum 204 arbeiten? Dort gibt es einen großen Bildschirm.',
            marks: [['im Raum 204 arbeiten', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Perfekt! Dann treffen wir uns am Donnerstag um 15:00 Uhr im Raum 204, und ich bringe meinen Laptop mit.',
            marks: [['am Donnerstag um 15:00 Uhr im Raum 204', 'answer']],
          },
        ],
        examinerWatch: {
          en: 'Never agree to a busy slot just to finish early! Refuse busy hours politely with your exact calendar reason ("weil ich … bin"), propose your free window (14:00–16:30), and end by confirming BOTH the final time AND room.',
          ne: 'छिटो सिध्याउन व्यस्त समयमा कहिल्यै "Ja" नभन्नुहोस्! क्यालेन्डरको कारण ("weil ich … bin") दिएर विनम्र अस्वीकार गर्नुहोस्, आफ्नो खाली समय (१४:००–१६:३०) प्रस्ताव गर्नुहोस्, र अन्त्यमा समय र कोठा दुवै पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_02
