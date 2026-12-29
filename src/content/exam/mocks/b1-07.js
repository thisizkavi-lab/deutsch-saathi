// Goethe-Zertifikat B1 — Complete Official-Length Examination (Übungssatz 07 · Wohnen & Stadt).
// 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen — 100% original exam-calibrated B1 German.

export const MOCK_B1_07 = {
  id: 'b1-07',
  level: 'b1',
  title: 'Übungssatz 07 · Wohnen & Stadt',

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
            prompt: 'Das Büro der Hausverwaltung ist am Freitagnachmittag geöffnet.',
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Wen sollen Mieterinnen und Mieter am Wochenende bei einem Wasserrohrbruch anrufen?',
            options: [
              { key: 'a', text: 'Die private Handynummer des Hausmeisters.' },
              { key: 'b', text: 'Die Notfallnummer am Aushang im Treppenhaus.' },
              { key: 'c', text: 'Den allgemeinen Bürgerdienst der Stadt.' },
            ],
            answer: 'b',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Becker (Hausverwaltung)',
                gender: 'female',
                de: 'Guten Tag, Herr Klein, hier spricht Claudia Becker von der Hausverwaltung Stadtwohnen Dresden. Es geht um Ihre Besichtigung der Zweizimmerwohnung in der Alaunstraße, die wir ursprünglich für Dienstag um siebzehn Uhr vereinbart hatten.',
                marks: [
                  ['ursprünglich für Dienstag um siebzehn Uhr vereinbart hatten', 'trap'],
                ],
              },
              {
                speaker: 'Frau Becker (Hausverwaltung)',
                gender: 'female',
                de: 'Weil der jetzige Mieter erst am Dienstagabend seine letzten Möbel ausräumt, müssen wir den Termin leider um einen Tag auf Mittwoch um achtzehn Uhr fünfzehn verschieben. Mein Kollege Herr Vogt wartet dann direkt vor der grünen Haustür auf Sie, Sie müssen also nicht erst in unser Büro kommen.',
                marks: [
                  ['um einen Tag auf Mittwoch um achtzehn Uhr fünfzehn verschieben', 'answer'],
                  ['direkt vor der grünen Haustür', 'clue'],
                  ['nicht erst in unser Büro kommen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Becker (Hausverwaltung)',
                gender: 'female',
                de: 'Noch ein Hinweis zu den Unterlagen: Eine Schufa-Auskunft brauchen Sie zu diesem ersten Termin noch nicht mitzubringen, und Geld für die Kaution wird natürlich niemals bar bezahlt. Bringen Sie bitte lediglich Kopien Ihrer letzten drei Gehaltsabrechnungen mit. Vielen Dank und bis Mittwoch!',
                marks: [
                  ['Schufa-Auskunft brauchen Sie zu diesem ersten Termin noch nicht mitzubringen', 'trap'],
                  ['Kaution wird natürlich niemals bar bezahlt', 'trap'],
                  ['Bringen Sie bitte lediglich Kopien Ihrer letzten drei Gehaltsabrechnungen mit.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Die Wohnungsbesichtigung findet am Dienstag um siebzehn Uhr statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Terminverschiebungs-Falle',
                  en: 'Rescheduled-Appointment Trap',
                  ne: 'भेट्ने मिति सरेको जाल',
                },
                evidence: 'müssen wir den Termin leider um einen Tag auf Mittwoch um achtzehn Uhr fünfzehn verschieben',
                explain: {
                  en: 'Tuesday at 17:00 was only the original plan ("ursprünglich … vereinbart"). Because the current tenant is still moving out, the viewing moves to Wednesday at 18:15.',
                  ne: 'मङ्गलबार ५ बजे पहिले तय भएको समय मात्र थियो। अहिलेको भाडावाल मंगलबार बेलुका मात्र सर्ने भएकाले भेट बुधबार ६:१५ बजे सारिएको छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was soll Herr Klein zur Besichtigung mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen aktuellen Ausdruck seiner Schufa-Auskunft.' },
                  { key: 'b', label: 'b', text: 'Eine erste Rate der Kaution in bar.' },
                  { key: 'c', label: 'c', text: 'Kopien seiner letzten drei Gehaltsabrechnungen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausschluss-Falle',
                  en: 'Ruled-Out-Items Trap',
                  ne: 'नल्याउनु भनेको सामानको जाल',
                },
                evidence: 'Bringen Sie bitte lediglich Kopien Ihrer letzten drei Gehaltsabrechnungen mit.',
                explain: {
                  en: 'Option c matches "lediglich Kopien Ihrer letzten drei Gehaltsabrechnungen". Both the Schufa report ("noch nicht") and cash deposit ("niemals bar") are clearly ruled out.',
                  ne: 'c सही छ: पछिल्लो तीन महिनाको तलब पर्चीको कपी मात्र ल्याउन भनिएको छ। Schufa अहिले नचाहिने र नगद धरौटी कहिल्यै नलिने स्पष्ट भनिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Radiomoderatorin',
                gender: 'female',
                de: 'Liebe Hörerinnen und Hörer von Radio Mainwelle, am kommenden Samstag laden die Stadt Würzburg und der lokale Mieterverein zum großen „Mietrecht-Tag“ in den Ratssaal ein. Im Mittelpunkt stehen Tipps rund um Mietverträge und steigende Heizkosten.',
                marks: [
                  ['Mietrecht-Tag', 'clue'],
                  ['steigende Heizkosten', 'clue'],
                ],
              },
              {
                speaker: 'Herr Özdemir (Mieterverein)',
                gender: 'male',
                de: 'Genau, alle kurzen Vorträge sind kostenlos, und das Wichtigste für die Bürgerinnen und Bürger: Sie können gern Ihre aktuelle Nebenkostenabrechnung zur kostenfreien Prüfung mitbringen – dafür müssen Sie kein Mitglied im Mieterverein sein.',
                marks: [
                  ['Ihre aktuelle Nebenkostenabrechnung zur kostenfreien Prüfung mitbringen', 'answer'],
                  ['dafür müssen Sie kein Mitglied im Mieterverein sein', 'answer'],
                ],
              },
              {
                speaker: 'Radiomoderatorin',
                gender: 'female',
                de: 'Wer eine zwanzigminütige Einzelberatung möchte, sollte Folgendes beachten: Die Termine am Vormittag sind leider schon komplett vergeben, und telefonische Anmeldungen nehmen wir nicht mehr an. Kommen Sie am besten direkt ab dreizehn Uhr dreißig vorbei und ziehen Sie am Empfang eine Wartenummer.',
                marks: [
                  ['Termine am Vormittag sind leider schon komplett vergeben', 'trap'],
                  ['telefonische Anmeldungen nehmen wir nicht mehr an', 'trap'],
                  ['direkt ab dreizehn Uhr dreißig vorbei und ziehen Sie am Empfang eine Wartenummer', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Auch Personen ohne Mitgliedschaft im Mieterverein dürfen ihre Nebenkostenabrechnung prüfen lassen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Direkte-Bestätigung',
                  en: 'Direct-Confirmation Check',
                  ne: 'सीधा पुष्टि जाँच',
                },
                evidence: 'Sie können gern Ihre aktuelle Nebenkostenabrechnung zur kostenfreien Prüfung mitbringen – dafür müssen Sie kein Mitglied im Mieterverein sein.',
                explain: {
                  en: 'Herr Özdemir clearly confirms that anyone can bring their utility bill for a free check without being a member of the tenants’ association.',
                  ne: 'ओजदेमिरले सदस्य नभएका मान्छेले पनि आफ्नो बिल निःशुल्क जाँच गराउन पाउँछन् भनेर सिधै पुष्टि गर्छन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wie bekommt man am Samstag noch einen Platz für die Einzelberatung?',
                options: [
                  { key: 'a', label: 'a', text: 'Ab 13:30 Uhr mit einer Wartenummer direkt am Empfang.' },
                  { key: 'b', label: 'b', text: 'Schon am frühen Vormittag ohne Wartezeit.' },
                  { key: 'c', label: 'c', text: 'Durch eine telefonische Anmeldung am Freitag.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausgebucht-Falle',
                  en: 'Booked-Out-Slot Trap',
                  ne: 'बुक भइसकेको समयको जाल',
                },
                evidence: 'Kommen Sie am besten direkt ab dreizehn Uhr dreißig vorbei und ziehen Sie am Empfang eine Wartenummer.',
                explain: {
                  en: 'Morning slots are already full and phone bookings are closed. Visitors should arrive from 13:30 onward and take a waiting ticket at the desk.',
                  ne: 'बिहानका समय सकिसके र फोनबाट नाम दर्ता पनि बन्द भइसक्यो। दिउँसो १:३० बजेपछि सिधै काउन्टरमा गएर कुपन लिनुपर्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Sina',
                gender: 'female',
                de: 'Schau mal, Moritz, ich habe gerade diesen neuen Aushang von der Hausverwaltung im Treppenhaus abfotografiert. Für unsere Balkone gelten ab sofort strengere Regeln!',
                marks: [
                  ['neuen Aushang', 'clue'],
                  ['strengere Regeln', 'clue'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Oh nein, müssen jetzt etwa unsere ganzen Tomatenpflanzen und Kräuter wieder weg?',
                marks: [
                  ['Tomatenpflanzen und Kräuter', 'trap'],
                ],
              },
              {
                speaker: 'Sina',
                gender: 'female',
                de: 'Nein, Pflanzen sind völlig in Ordnung! Aber alle Blumenkästen müssen ab jetzt sicher auf der Innenseite des Geländers hängen und dürfen nicht mehr nach außen ragen, damit bei Wind niemand unten getroffen wird. Und Holzkohlegrills sind komplett verboten – selbst ein Elektrogrill ist nur zweimal im Monat erlaubt.',
                marks: [
                  ['alle Blumenkästen müssen ab jetzt sicher auf der Innenseite des Geländers hängen', 'answer'],
                  ['Holzkohlegrills sind komplett verboten', 'clue'],
                  ['Elektrogrill ist nur zweimal im Monat erlaubt', 'trap'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Na gut, das mit den Kästen ist ja eigentlich vernünftig, die hängen wir morgen früh einfach nach innen um. Dann lassen wir das Grillen heute Abend sein und kochen stattdessen gemeinsam mit den Nachbarn eine große Portion Pasta in unserer WG-Küche.',
                marks: [
                  ['hängen wir morgen früh einfach nach innen um', 'trap'],
                  ['kochen stattdessen gemeinsam mit den Nachbarn eine große Portion Pasta in unserer WG-Küche', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Blumenkästen dürfen am Balkongeländer nur auf der Innenseite befestigt werden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Detail-Übereinstimmung',
                  en: 'Exact-Rule Match',
                  ne: 'सटीक नियम मिलान',
                },
                evidence: 'alle Blumenkästen müssen ab jetzt sicher auf der Innenseite des Geländers hängen',
                explain: {
                  en: 'Sina explains that plants are allowed, as long as all flower boxes hang safely on the inside of the railing ("auf der Innenseite") so nothing falls onto the street.',
                  ne: 'सिनाले बिरुवा राख्न पाइन्छ, तर सबै गमला बाकस रेलिङको भित्रीपट्टि ("auf der Innenseite") मात्र झुन्ड्याउनुपर्छ भन्छिन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was beschließen Sina und Moritz für den heutigen Abend?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie leihen sich bei den Nachbarn einen Elektrogrill aus.' },
                  { key: 'b', label: 'b', text: 'Sie kochen zusammen mit den Nachbarn in ihrer WG-Küche.' },
                  { key: 'c', label: 'c', text: 'Sie hängen sofort alle Blumenkästen um und räumen den Balkon leer.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Heute-vs.-Morgen-Falle',
                  en: 'Tonight vs. Tomorrow Trap',
                  ne: 'आज र भोलिको योजना साट्ने जाल',
                },
                evidence: 'kochen stattdessen gemeinsam mit den Nachbarn eine große Portion Pasta in unserer WG-Küche',
                explain: {
                  en: 'Moritz decides to skip grilling tonight and cook a big pot of pasta with the neighbors in their shared kitchen. Moving the flower boxes happens tomorrow morning ("morgen früh").',
                  ne: 'मोरिट्जले आज बेलुका ग्रिल नगरी छिमेकीहरूसँग आफ्नै साझा भान्सामा पास्ता पकाउने निर्णय गर्छन्। गमला भित्र सार्ने काम त भोलि बिहान मात्र हो।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Ansage (Wohnungsamt Kiel)',
                gender: 'male',
                de: 'Sie sind verbunden mit der Bandansage des Städtischen Wohnungsamts Kiel. Zurzeit beträgt die Bearbeitungszeit für einen Antrag auf einen Wohnberechtigungsschein ungefähr vier Wochen.',
                marks: [
                  ['Wohnberechtigungsschein', 'clue'],
                  ['ungefähr vier Wochen', 'clue'],
                ],
              },
              {
                speaker: 'Ansage (Wohnungsamt Kiel)',
                gender: 'male',
                de: 'Bitte beachten Sie unsere geänderten Sprechzeiten seit Beginn dieses Monats: Eine offene Beratung ohne vorherigen Termin bieten wir nicht mehr am Montag an, sondern jeden Mittwochvormittag zwischen acht Uhr dreißig und zwölf Uhr.',
                marks: [
                  ['nicht mehr am Montag an', 'answer'],
                  ['jeden Mittwochvormittag zwischen acht Uhr dreißig und zwölf Uhr', 'clue'],
                ],
              },
              {
                speaker: 'Ansage (Wohnungsamt Kiel)',
                gender: 'male',
                de: 'Außerdem ein häufiges Missverständnis nach einem Umzug innerhalb von Kiel: Die gesetzliche Anmeldung Ihrer neuen Wohnadresse erfolgt nicht hier im Wohnungsamt und auch nicht über Ihre Hausverwaltung, sondern ausschließlich beim Bürgeramt – bitte denken Sie an die Frist von vierzehn Tagen.',
                marks: [
                  ['nicht hier im Wohnungsamt', 'trap'],
                  ['auch nicht über Ihre Hausverwaltung', 'trap'],
                  ['sondern ausschließlich beim Bürgeramt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Wer keinen Termin hat, kann montagmorgens einfach beim Wohnungsamt vorbeikommen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Tageswechsel-Falle',
                  en: 'Changed-Day Trap',
                  ne: 'बार बदलिएको जाल',
                },
                evidence: 'Eine offene Beratung ohne vorherigen Termin bieten wir nicht mehr am Montag an, sondern jeden Mittwochvormittag',
                explain: {
                  en: 'Drop-in hours without an appointment are no longer on Mondays ("nicht mehr am Montag"); they moved to Wednesday mornings.',
                  ne: 'समय नलिई आउने खुला परामर्श अब सोमबार हुँदैन ("nicht mehr am Montag"), हरेक बुधबार बिहान सारिएको छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Wo muss man nach einem Umzug in Kiel seine neue Adresse anmelden?',
                options: [
                  { key: 'a', label: 'a', text: 'Direkt im Büro des Wohnungsamts.' },
                  { key: 'b', label: 'b', text: 'Schriftlich bei der neuen Hausverwaltung.' },
                  { key: 'c', label: 'c', text: 'Ausschließlich beim Bürgeramt.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nicht-Sondern-Falle',
                  en: 'Not-A-But-C Trap',
                  ne: 'यो होइन बरु त्यो जाल',
                },
                evidence: 'erfolgt nicht hier im Wohnungsamt und auch nicht über Ihre Hausverwaltung, sondern ausschließlich beim Bürgeramt',
                explain: {
                  en: 'The recording explicitly rules out both the housing office and the property manager — registering your address happens exclusively at the Bürgeramt.',
                  ne: 'आवास कार्यालय वा घर व्यवस्थापनमा होइन, नयाँ ठेगाना दर्ता केवल Bürgeramt मा मात्र हुन्छ भनेर स्पष्ट भनिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Frau Kowalski (Quartiersbüro)',
                gender: 'female',
                de: 'Liebe Bewohnerinnen und Bewohner vom Quartier Süd, herzlich willkommen zu unserem Frühlings-Hofflohmarkt und Möbeltausch! Schön, dass heute so viele Nachbarn dabei sind.',
                marks: [
                  ['Frühlings-Hofflohmarkt und Möbeltausch', 'clue'],
                ],
              },
              {
                speaker: 'Frau Kowalski (Quartiersbüro)',
                gender: 'female',
                de: 'Eine kleine organisatorische Änderung betrifft die größeren Möbelstücke: Weil im Innenhof gerade der Lieferwagen vom Reparatur-Café steht, finden Sie alle Stühle, Regale und kleinen Tische heute nicht auf der Wiese, sondern trocken und geschützt im überdachten Durchgang neben Haus C.',
                marks: [
                  ['Lieferwagen vom Reparatur-Café', 'trap'],
                  ['nicht auf der Wiese', 'trap'],
                  ['trocken und geschützt im überdachten Durchgang neben Haus C', 'answer'],
                ],
              },
              {
                speaker: 'Frau Kowalski (Quartiersbüro)',
                gender: 'female',
                de: 'Falls Sie einen Schreibtisch oder ein schweres Regal entdeckt haben und kein eigenes Auto besitzen, müssen Sie keinen teuren Umzugswagen mieten: Unsere Nachbarschaftsinitiative verleiht heute bis zu drei Stunden lang kostenlos zwei elektrische Lastenräder – als Pfand genügt Ihr Personalausweis am Infostand.',
                marks: [
                  ['keinen teuren Umzugswagen mieten', 'trap'],
                  ['Unsere Nachbarschaftsinitiative verleiht heute bis zu drei Stunden lang kostenlos zwei elektrische Lastenräder', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Größere Möbelstücke stehen heute wettergeschützt am Durchgang neben Haus C.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Ortswechsel-Bestätigung',
                  en: 'Location-Change Match',
                  ne: 'ठाउँ बदलिएको सही मिलान',
                },
                evidence: 'trocken und geschützt im überdachten Durchgang neben Haus C',
                explain: {
                  en: 'Instead of the lawn, larger furniture items are placed dry and sheltered under the covered passageway next to Building C ("wettergeschützt" = trocken und geschützt).',
                  ne: 'चौरको सट्टा आज ठूला फर्निचर घर C छेउको छतमुनि सुरक्षित ठाउँमा राखिएका छन्।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Wie können Bewohnerinnen und Bewohner schwerere Möbel kostenlos nach Hause transportieren?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit einem elektrischen Lastenrad der Nachbarschaftsinitiative.' },
                  { key: 'b', label: 'b', text: 'Mit dem Lieferwagen des Reparatur-Cafés.' },
                  { key: 'c', label: 'c', text: 'Mit einem Umzugswagen der Hausverwaltung.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Fahrzeug-Verwechslungs-Falle',
                  en: 'Vehicle-Swap Trap',
                  ne: 'सवारी साधन साट्ने जाल',
                },
                evidence: 'Unsere Nachbarschaftsinitiative verleiht heute bis zu drei Stunden lang kostenlos zwei elektrische Lastenräder',
                explain: {
                  en: 'The residents’ initiative lends out two electric cargo bikes for free for up to three hours. The repair café van is only mentioned as parked in the courtyard.',
                  ne: 'छिमेक पहलले ३ घण्टासम्म निःशुल्क इलेक्ट्रिक कार्गो साइकल सापटी दिन्छ। मर्मत क्याफेको भ्यान त चोकमा पार्क मात्र गरिएको हो।',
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
          'Sie hören nun eine Führung durch ein städtisches Mehrgenerationen-Wohnprojekt. Dieser Text wird nur EINMAL abgespielt. Lesen Sie zuerst die Aufgaben 11 bis 15 und kreuzen Sie danach jeweils die richtige Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wann sind die ersten Bewohnerinnen und Bewohner in den Lindenhof eingezogen?',
          options: [
            { key: 'a', text: 'Vor rund zehn Jahren.' },
            { key: 'b', text: 'Vor etwa vier Jahren.' },
            { key: 'c', text: 'Erst vor wenigen Wochen.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Führung / Durchsage',
            turns: [
              {
                speaker: 'Frau Lorenz',
                gender: 'female',
                de: 'Herzlich willkommen im Wohnprojekt „Lindenhof“ hier in Münster! Mein Name ist Gabriele Lorenz, und ich zeige Ihnen heute, wie achtundvierzig Haushalte – Studierende, junge Familien und Menschen im Ruhestand – seit etwa vier Jahren gemeinsam unter einem Dach leben.',
                marks: [
                  ['Wohnprojekt „Lindenhof“', 'clue'],
                  ['seit etwa vier Jahren', 'clue'],
                ],
              },
              {
                speaker: 'Frau Lorenz',
                gender: 'female',
                de: 'Wir starten gleich in unserem Herzstück: der großen Gemeinschaftsküche im Erdgeschoss. Selbstverständlich besitzt jede Wohnung auch eine eigene kleine Küche, niemand muss also täglich hier unten essen. Einmal pro Woche, immer donnerstags, kocht jedoch ein wechselndes Team aus vier Personen für alle Bewohnerinnen und Bewohner, die sich bis Dienstag in die Liste an der Tafel eingetragen haben.',
                marks: [
                  ['jede Wohnung auch eine eigene kleine Küche', 'trap'],
                  ['Einmal pro Woche, immer donnerstags, kocht jedoch ein wechselndes Team aus vier Personen für alle Bewohnerinnen und Bewohner, die sich bis Dienstag in die Liste an der Tafel eingetragen haben.', 'answer'],
                ],
              },
              {
                speaker: 'Frau Lorenz',
                gender: 'female',
                de: 'Gleich nebenan sehen Sie unsere gemeinsame Gästewohnung mit zwei Zimmern und Bad. Da in der Stadt jeder Quadratmeter teuer ist, brauchen Familien kein eigenes Gästezimmer zu mieten, das monatelang leer steht. Stattdessen können alle Hausbewohner diese Wohnung günstig für ihre Verwandten oder Freunde buchen – an auswärtige Touristen vermieten wir sie aber ausdrücklich nicht.',
                marks: [
                  ['Gästewohnung', 'clue'],
                  ['können alle Hausbewohner diese Wohnung günstig für ihre Verwandten oder Freunde buchen', 'answer'],
                  ['an auswärtige Touristen vermieten wir sie aber ausdrücklich nicht', 'trap'],
                ],
              },
              {
                speaker: 'Frau Lorenz',
                gender: 'female',
                de: 'Werfen wir nun einen Blick in den ruhigen Innenhof. Private Autos suchen Sie hier vergeblich, denn sämtliche Stellplätze liegen in der Tiefgarage direkt an der Straßeneinfahrt. Dafür haben wir mitten im Hof hölzerne Spielgeräte für Kinder, gemeinsame Hochbeete für Gemüse und einen überdachten Fahrradbereich mit Ladestationen für E-Bikes eingerichtet.',
                marks: [
                  ['Private Autos suchen Sie hier vergeblich', 'trap'],
                  ['hölzerne Spielgeräte für Kinder, gemeinsame Hochbeete für Gemüse und einen überdachten Fahrradbereich', 'answer'],
                ],
              },
              {
                speaker: 'Frau Lorenz',
                gender: 'female',
                de: 'Viele Besucher fragen sich natürlich, wie fast hundert Menschen so friedlich miteinander auskommen. Klar, auch bei uns gibt es mal Ärger wegen Musik oder unordentlicher Flure. Wir hängen dann aber keine wütenden anonymen Zettel ins Treppenhaus, sondern besprechen Probleme offen bei unserem monatlichen Haustreffen oder ziehen unsere beiden gewählten Vermittler hinzu.',
                marks: [
                  ['keine wütenden anonymen Zettel ins Treppenhaus', 'trap'],
                  ['besprechen Probleme offen bei unserem monatlichen Haustreffen oder ziehen unsere beiden gewählten Vermittler hinzu', 'answer'],
                ],
              },
              {
                speaker: 'Frau Lorenz',
                gender: 'female',
                de: 'Und falls Sie selbst eines Tages im Lindenhof einziehen möchten: Ein bloßer Eintrag auf einer Warteliste genügt nicht, und für unsere geförderten Mietwohnungen muss auch niemand sofort Anteile kaufen. Wer Interesse hat, besucht zunächst zwei offene Informationsabende und arbeitet drei Monate lang in einer unserer Arbeitsgruppen – etwa für den Garten oder die Fahrradwerkstatt – mit, damit beide Seiten einander gut kennenlernen.',
                marks: [
                  ['Ein bloßer Eintrag auf einer Warteliste genügt nicht', 'trap'],
                  ['muss auch niemand sofort Anteile kaufen', 'trap'],
                  ['besucht zunächst zwei offene Informationsabende und arbeitet drei Monate lang in einer unserer Arbeitsgruppen', 'answer'],
                ],
              },
              {
                speaker: 'Frau Lorenz',
                gender: 'female',
                de: 'Gleich gehen wir noch hoch auf die Dachterrasse. Wenn Sie zwischendurch Fragen haben, stellen Sie diese gern sofort!',
                marks: [
                  ['Dachterrasse', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wie wird die Gemeinschaftsküche im Erdgeschoss genutzt?',
                options: [
                  { key: 'a', label: 'a', text: 'Alle Bewohner essen dort täglich, weil die Wohnungen keine Küche haben.' },
                  { key: 'b', label: 'b', text: 'Einmal in der Woche kocht eine kleine Gruppe für angemeldete Bewohner.' },
                  { key: 'c', label: 'c', text: 'Sie steht ausschließlich für private Geburtstagsfeiern zur Verfügung.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Detail-Verzerrungs-Falle',
                  en: 'Detail-Distortion Trap',
                  ne: 'विवरण बङ्ग्याउने जाल',
                },
                evidence: 'Einmal pro Woche, immer donnerstags, kocht jedoch ein wechselndes Team aus vier Personen für alle Bewohnerinnen und Bewohner, die sich bis Dienstag in die Liste an der Tafel eingetragen haben.',
                explain: {
                  en: 'Every flat has its own kitchen, so daily eating downstairs isn’t needed. Once a week on Thursdays, a rotating four-person team cooks for everyone who signed up on the chalkboard.',
                  ne: 'हरेक फ्ल्याटमा आफ्नै भान्सा छ। तर हप्तामा एकपटक बिहीबार चार जनाको टोलीले पहिले नाम लेखाएका सबैका लागि साझा खाना पकाउँछ।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Für wen ist die gemeinsame Gästewohnung gedacht?',
                options: [
                  { key: 'a', label: 'a', text: 'Für Touristen aus anderen Städten, die übers Wochenende kommen.' },
                  { key: 'b', label: 'b', text: 'Für neue Studierende während ihres ersten Semesters.' },
                  { key: 'c', label: 'c', text: 'Für Verwandte und Freunde, die Bewohner des Hauses besuchen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinungs-Falle',
                  en: 'Excluded-Group Trap',
                  ne: 'मनाही गरिएको समूहको जाल',
                },
                evidence: 'können alle Hausbewohner diese Wohnung günstig für ihre Verwandten oder Freunde buchen – an auswärtige Touristen vermieten wir sie aber ausdrücklich nicht',
                explain: {
                  en: 'Residents book the guest flat cheaply for visiting relatives or friends. Renting it to outside tourists is explicitly ruled out ("ausdrücklich nicht").',
                  ne: 'घरमा बस्नेहरूले आफ्ना आफन्त र साथीहरू आउँदा सस्तोमा यो फ्ल्याट बुक गर्न पाउँछन्। बाहिरी पर्यटकलाई भाडामा दिइँदैन भनिएको छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was befindet sich im Innenhof des Wohnprojekts?',
                options: [
                  { key: 'a', label: 'a', text: 'Kinderspielgeräte, Gemüsebeete und ein überdachter Fahrradbereich.' },
                  { key: 'b', label: 'b', text: 'Kostenlose Stellplätze für die privaten Autos der Bewohner.' },
                  { key: 'c', label: 'c', text: 'Ein öffentliches Straßencafé mit großem Parkplatz.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Innenhof-vs.-Tiefgarage-Falle',
                  en: 'Courtyard vs. Garage Trap',
                  ne: 'चोक र भूमिगत पार्किङ साट्ने जाल',
                },
                evidence: 'haben wir mitten im Hof hölzerne Spielgeräte für Kinder, gemeinsame Hochbeete für Gemüse und einen überdachten Fahrradbereich',
                explain: {
                  en: 'Private cars are kept out of the courtyard and parked in the underground garage. The courtyard holds wooden play equipment, vegetable beds, and a sheltered bike zone.',
                  ne: 'निजी गाडी चोकमा होइन, भूमिगत ग्यारेजमा राखिन्छ। चोकमा बालबालिकाको खेल्ने ठाउँ, तरकारीको ब्याड र छत भएको साइकल क्षेत्र छ।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie löst die Hausgemeinschaft Konflikte im Alltag?',
                options: [
                  { key: 'a', label: 'a', text: 'Bewohner hängen anonyme Beschwerden an das Brett im Treppenhaus.' },
                  { key: 'b', label: 'b', text: 'Die Hausverwaltung schickt sofort eine schriftliche Abmahnung.' },
                  { key: 'c', label: 'c', text: 'Man redet beim monatlichen Treffen offen oder holt gewählte Vermittler dazu.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Keine-Sondern-Falle',
                  en: 'Not-Notes-But-Talks Trap',
                  ne: '"होइन, बरु" संरचनाको जाल',
                },
                evidence: 'besprechen Probleme offen bei unserem monatlichen Haustreffen oder ziehen unsere beiden gewählten Vermittler hinzu',
                explain: {
                  en: 'Frau Lorenz rejects anonymous angry stairwell notes ("keine wütenden anonymen Zettel") and explains they talk openly at the monthly meeting or involve two elected mediators.',
                  ne: 'भर्‍याङमा बेनामी रिसाहा कागज टाँसिँदैन, बरु मासिक बैठकमा खुलेर कुरा गरिन्छ वा छानिएका दुई मध्यस्थकर्ताको मद्दत लिइन्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was müssen Interessierte tun, bevor sie eine Wohnung im Lindenhof bekommen können?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen großen finanziellen Anteil am Haus kaufen.' },
                  { key: 'b', label: 'b', text: 'Infoabende besuchen und drei Monate in einer Arbeitsgruppe mitmachen.' },
                  { key: 'c', label: 'c', text: 'Sich lediglich online in eine Warteliste eintragen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Voraussetzungs-Falle',
                  en: 'Requirement-Elimination Trap',
                  ne: 'शर्त छान्ने जाल',
                },
                evidence: 'besucht zunächst zwei offene Informationsabende und arbeitet drei Monate lang in einer unserer Arbeitsgruppen',
                explain: {
                  en: 'Just joining a waiting list isn’t enough, and buying shares isn’t required for subsidized rentals. Applicants attend two info evenings and join a working group for three months.',
                  ne: 'प्रतीक्षा सूचीमा नाम लेखेर मात्र पुग्दैन र सेयर किन्न पनि अनिवार्य छैन। पहिले दुईवटा जानकारी साँझमा गएर तीन महिना कार्यसमूहमा सघाउनुपर्छ।',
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
          'Sie hören ein Gespräch zwischen zwei Bekannten, die sich im Stadtpark treffen und über die Wohnungssuche sprechen. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 22 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Kenan kommt gerade von einer Besichtigung für ein WG-Zimmer.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Anja',
                gender: 'female',
                de: 'Hi Kenan! Na, wie lief dein WG-Casting gerade in der Weststadt? Du siehst ehrlich gesagt ganz schön geschafft aus.',
                marks: [
                  ['WG-Casting gerade in der Weststadt', 'clue'],
                ],
              },
              {
                speaker: 'Kenan',
                gender: 'male',
                de: 'Puh, Anja, das war schon meine siebte Besichtigung in drei Wochen! Das Zimmer war zwar super hell und hatte sogar einen kleinen Balkon, aber die Warmmiete lag bei sechshundertachtzig Euro – das sprengt mein Ausbildungsgehalt komplett.',
                marks: [
                  ['super hell und hatte sogar einen kleinen Balkon', 'trap'],
                  ['Warmmiete lag bei sechshundertachtzig Euro – das sprengt mein Ausbildungsgehalt komplett', 'answer'],
                ],
              },
              {
                speaker: 'Anja',
                gender: 'female',
                de: 'Sechshundertachtzig Euro für ein einzelnes Zimmer? Wahnsinn! Und wie waren die Leute in der WG sonst so?',
                marks: [
                  ['wie waren die Leute in der WG', 'clue'],
                ],
              },
              {
                speaker: 'Kenan',
                gender: 'male',
                de: 'Die beiden waren ganz freundlich, aber sie wollen eine reine Zweck-WG: Jeder kocht allein und macht danach seine Zimmertür zu. Genau das will ich eigentlich nicht – ich wünsche mir eine WG, in der man abends auch mal zusammen kocht oder quatscht.',
                marks: [
                  ['reine Zweck-WG', 'trap'],
                  ['Genau das will ich eigentlich nicht – ich wünsche mir eine WG, in der man abends auch mal zusammen kocht oder quatscht.', 'answer'],
                ],
              },
              {
                speaker: 'Anja',
                gender: 'female',
                de: 'Das kann ich total gut verstehen! Als ich letztes Jahr in meine Dreier-WG am Stadtrand gezogen bin, hatte ich erst große Bedenken wegen der zwanzig Minuten S-Bahn-Fahrt ins Zentrum. Aber inzwischen bin ich wirklich froh über den Umzug: Meine Miete ist viel fairer und direkt hinter dem Haus liegt ein schöner Wald zum Joggen.',
                marks: [
                  ['hatte ich erst große Bedenken', 'trap'],
                  ['inzwischen bin ich wirklich froh über den Umzug', 'answer'],
                ],
              },
              {
                speaker: 'Kenan',
                gender: 'male',
                de: 'Zwanzig Minuten mit der S-Bahn sind ja total entspannt! Wie läuft es denn bei euch mit Ordnung und Sauberkeit? Man hört ja immer Horrorgeschichten über WG-Küchen.',
                marks: [
                  ['Ordnung und Sauberkeit', 'clue'],
                ],
              },
              {
                speaker: 'Anja',
                gender: 'female',
                de: 'Ganz ehrlich: In den ersten Wochen gab es bei uns tatsächlich öfter Streit wegen schmutziger Töpfe in der Spüle. Seit wir im Flur einen festen Putzplan aufgehängt haben, bei dem jede Woche jemand anders Küche und Bad übernimmt, läuft es fast völlig reibungslos.',
                marks: [
                  ['In den ersten Wochen gab es bei uns tatsächlich öfter Streit', 'trap'],
                  ['Seit wir im Flur einen festen Putzplan aufgehängt haben, bei dem jede Woche jemand anders Küche und Bad übernimmt, läuft es fast völlig reibungslos.', 'answer'],
                ],
              },
              {
                speaker: 'Kenan',
                gender: 'male',
                de: 'Super, das klingt echt fair. Und wie sind die Nachbarn im Haus? Eine Freundin von mir hat ständig Stress, weil ihr Nachbar sich schon um acht Uhr abends über leise Musik beschwert.',
                marks: [
                  ['wie sind die Nachbarn im Haus', 'clue'],
                ],
              },
              {
                speaker: 'Anja',
                gender: 'female',
                de: 'Bei uns im Haus herrscht zum Glück eine sehr herzliche Atmosphäre. Unter uns wohnt eine ältere Dame, die früh ins Bett geht, deshalb achten wir ab zweiundzwanzig Uhr streng auf Zimmerlautstärke und lassen nachts keine Waschmaschine laufen. Dafür nimmt sie tagsüber super gern alle unsere Pakete an.',
                marks: [
                  ['sehr herzliche Atmosphäre', 'answer'],
                  ['ab zweiundzwanzig Uhr streng auf Zimmerlautstärke', 'clue'],
                  ['nimmt sie tagsüber super gern alle unsere Pakete an', 'answer'],
                ],
              },
              {
                speaker: 'Kenan',
                gender: 'male',
                de: 'Oh, so ein entspanntes Haus hätte ich auch gern! Ich schaue wohl lieber auch mal außerhalb des Zentrums. Auf den großen Wohnungsportalen im Internet bekomme ich ohnehin kaum noch Antworten, weil sich in einer Stunde über hundert Leute melden.',
                marks: [
                  ['großen Wohnungsportalen im Internet', 'trap'],
                ],
              },
              {
                speaker: 'Anja',
                gender: 'female',
                de: 'Genau das Problem hatte ich auch! Mein jetziges Zimmer habe ich gar nicht über eine Online-Plattform gefunden, sondern über einen handgeschriebenen Zettel am Schwarzen Brett in meiner Berufsschule. Und in kleinen Bäckereien im Viertel hängen auch oft tolle Angebote.',
                marks: [
                  ['gar nicht über eine Online-Plattform gefunden', 'answer'],
                  ['über einen handgeschriebenen Zettel am Schwarzen Brett in meiner Berufsschule', 'answer'],
                ],
              },
              {
                speaker: 'Kenan',
                gender: 'male',
                de: 'Stimmt, daran habe ich noch gar nicht gedacht! Sag mal, wird bei euch im Haus nicht zufällig bald ein Zimmer frei?',
                marks: [
                  ['zufällig bald ein Zimmer frei', 'clue'],
                ],
              },
              {
                speaker: 'Anja',
                gender: 'female',
                de: 'In unserer WG leider nicht, wir bleiben alle noch mindestens zwei Jahre. Aber mein Nachbar im dritten Stock zieht Ende nächsten Monats wegen eines neuen Jobs nach Hamburg und sucht einen zuverlässigen Nachmieter für seine kleine Einzimmerwohnung. Wenn du willst, schreibe ich ihm heute Abend und frage, ob du die Wohnung am Wochenende anschauen kannst.',
                marks: [
                  ['In unserer WG leider nicht', 'trap'],
                  ['schreibe ich ihm heute Abend und frage, ob du die Wohnung am Wochenende anschauen kannst', 'answer'],
                ],
              },
              {
                speaker: 'Kenan',
                gender: 'male',
                de: 'Echt?! Anja, das wäre die absolute Rettung! Sag mir bitte sofort Bescheid, sobald er antwortet.',
                marks: [
                  ['das wäre die absolute Rettung', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Das Zimmer in der Weststadt war für Kenan finanziell zu teuer.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Lob-vor-Aber-Falle',
                  en: 'Praise-Before-But Check',
                  ne: 'प्रशंसापछिको "aber" जाँच',
                },
                evidence: 'Warmmiete lag bei sechshundertachtzig Euro – das sprengt mein Ausbildungsgehalt komplett',
                explain: {
                  en: 'Even though the room was bright with a balcony, 680 € warm rent completely exceeds his trainee salary ("sprengt mein Ausbildungsgehalt").',
                  ne: 'कोठा उज्यालो र बाल्कोनी भएको भए पनि ६८० युरो भाडाले उनको तालिमको तलबले पटक्कै नधान्ने बताउँछन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Kenan sucht eine reine Zweck-WG, in der jeder für sich bleibt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Wunsch-vs.-Angebot-Falle',
                  en: 'Offer vs. Wish Trap',
                  ne: 'प्रस्ताव र चाहना साट्ने जाल',
                },
                evidence: 'Genau das will ich eigentlich nicht – ich wünsche mir eine WG, in der man abends auch mal zusammen kocht oder quatscht.',
                explain: {
                  en: 'The flatmates he met wanted a purely functional flatshare ("Zweck-WG"), which Kenan explicitly rejects ("Genau das will ich eigentlich nicht").',
                  ne: 'भेटेका मान्छेहरू मात्र आ-आफ्नै कोठामा बस्ने WG चाहन्थे, तर केनानले मलाई त्यस्तो चाहिएको होइन, सँगै पकाउने र गफ गर्ने चाहिन्छ भन्छन्।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Anja ist heute zufrieden damit, etwas außerhalb des Stadtzentrums zu wohnen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Früher-vs.-Heute-Falle',
                  en: 'Before vs. Now Trap',
                  ne: 'पहिले र अहिलेको अवस्था जाँच',
                },
                evidence: 'inzwischen bin ich wirklich froh über den Umzug: Meine Miete ist viel fairer und direkt hinter dem Haus liegt ein schöner Wald zum Joggen.',
                explain: {
                  en: 'She had doubts at first about the 20-minute S-Bahn commute, but today ("inzwischen") she is genuinely happy about fairer rent and the forest nearby.',
                  ne: 'सुरुमा २० मिनेट रेल चढ्नुपर्नेमा शङ्का भए पनि अहिले ("inzwischen") सस्तो भाडा र घरपछाडिको जङ्गलले गर्दा उनी एकदम खुसी छिन्।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Seit es einen festen Putzplan gibt, streitet sich Anjas WG kaum noch über das Saubermachen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zeitverlauf-Übereinstimmung',
                  en: 'Timeline-Resolution Match',
                  ne: 'समस्या समाधानको सही मिलान',
                },
                evidence: 'Seit wir im Flur einen festen Putzplan aufgehängt haben, bei dem jede Woche jemand anders Küche und Bad übernimmt, läuft es fast völlig reibungslos.',
                explain: {
                  en: 'Dirty pots caused arguments in the first weeks, but since hanging up a weekly cleaning rota ("fester Putzplan"), things run almost smoothly ("fast völlig reibungslos").',
                  ne: 'सुरुका हप्तामा जुठो भाँडामा झगडा हुन्थ्यो, तर हलमा सरसफाइ तालिका टाँसेदेखि लगभग कुनै समस्या छैन।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Anjas WG hat regelmäßig Konflikte mit der älteren Nachbarin unter ihnen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Personen-Übertragungs-Falle',
                  en: 'Friend-Story Transfer Trap',
                  ne: 'अर्कै साथीको कथा जोड्ने जाल',
                },
                evidence: 'Bei uns im Haus herrscht zum Glück eine sehr herzliche Atmosphäre.',
                explain: {
                  en: 'It was Kenan’s friend who has a picky neighbor. Anja’s building has a warm atmosphere: the WG respects quiet hours after 22:00, and the older neighbor happily accepts their parcels.',
                  ne: 'छिमेकीसँग तनाव त केनानकी साथीको घरमा छ। आन्जाको घरमा उल्टै मिठो सम्बन्ध छ — उनीहरू १० बजेपछि शान्त बस्छन् र ती वृद्ध छिमेकीले पार्सल राखिदिन्छिन्।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Anja hat ihr jetziges WG-Zimmer über eine bekannte Online-Plattform gefunden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gar-Nicht-Sondern-Falle',
                  en: 'Not-Online-But-Pinboard Trap',
                  ne: 'अनलाइन होइन सूचना पाटीको जाल',
                },
                evidence: 'Mein jetziges Zimmer habe ich gar nicht über eine Online-Plattform gefunden, sondern über einen handgeschriebenen Zettel am Schwarzen Brett in meiner Berufsschule.',
                explain: {
                  en: 'Anja says explicitly she did NOT find her room on an online portal, but via a handwritten notice on her vocational school pinboard.',
                  ne: 'आन्जाले अनलाइन पोर्टलबाट होइन, आफ्नो व्यावसायिक स्कुलको सूचना पाटीमा टाँसिएको हातले लेखेको कागजबाट कोठा पाएको बताउँछिन्।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Anja möchte ihren Nachbarn fragen, ob Kenan dessen Wohnung besichtigen kann.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'WG-vs.-Nachbar-Check',
                  en: 'WG vs. Neighbor Check',
                  ne: 'आफ्नै फ्ल्याट र छिमेकीको कोठा जाँच',
                },
                evidence: 'schreibe ich ihm heute Abend und frage, ob du die Wohnung am Wochenende anschauen kannst',
                explain: {
                  en: 'No room is free in Anja’s own WG, but her third-floor neighbor is moving to Hamburg and needs a next tenant — Anja offers to message him tonight about a weekend viewing.',
                  ne: 'आन्जाको आफ्नै WG मा त कोठा खाली छैन, तर तेस्रो तलाका छिमेकी ह्याम्बर्ग सर्दै छन् — आन्जाले आज बेलुकै ती छिमेकीलाई सोधिदिने भन्छिन्।',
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
          'Sie hören nun eine Gesprächsrunde im Radio zum Thema „Bezahlbarer Wohnraum in Großstädten – helfen strengere Mietregeln oder nur mehr Neubau?“. Sie hören die Sendung zweimal. Entscheiden Sie für jede Aussage (23 bis 30), wer sie äußert: der Moderator (a), Frau Dr. Lindholz (b) oder Herr Albers (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'In vielen Großstädten fließt heute über ein Drittel des Einkommens in die Miete.',
          options: [
            { key: 'a', text: 'Moderator Janek Wolf' },
            { key: 'b', text: 'Dr. Birgit Lindholz' },
            { key: 'c', text: 'Thomas Albers' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderator (Janek Wolf)',
                gender: 'male',
                de: 'Guten Abend bei „Stadtleben im Gespräch“! In vielen deutschen Großstädten geben Haushalte inzwischen deutlich mehr als ein Drittel ihres Einkommens für die Miete aus. Wie sichern wir wieder bezahlbaren Wohnraum – durch strengere Regeln für Vermieter oder durch deutlich mehr Neubau? Darüber diskutiere ich heute mit der Stadtplanerin Dr. Birgit Lindholz und mit Thomas Albers vom Mieterbund. Schön, dass Sie beide hier sind!',
                marks: [
                  ['mehr als ein Drittel ihres Einkommens für die Miete', 'clue'],
                  ['strengere Regeln für Vermieter oder durch deutlich mehr Neubau', 'clue'],
                ],
              },
              {
                speaker: 'Thomas Albers',
                gender: 'male',
                de: 'Guten Abend! Für viele Familien, Pflegekräfte und Studierende ist die Lage inzwischen wirklich dramatisch. Wenn bei jedem Mieterwechsel die Miete um zwanzig Prozent steigt, brauchen wir strenge gesetzliche Grenzen – sonst verdrängen hohe Preise normale Berufsgruppen komplett aus der Innenstadt.',
                marks: [
                  ['brauchen wir strenge gesetzliche Grenzen', 'answer'],
                  ['sonst verdrängen hohe Preise normale Berufsgruppen komplett aus der Innenstadt', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Birgit Lindholz',
                gender: 'female',
                de: 'Ich teile Ihre Sorge um bezahlbare Mieten, Herr Albers. Aber starre Mietgrenzen allein schaffen keine einzige neue Wohnung. Solange Baugenehmigungen Jahre dauern und die Baukosten so hoch bleiben, bauen weder Genossenschaften noch private Firmen genug – und der Wohnungsmangel bleibt dauerhaft bestehen.',
                marks: [
                  ['starre Mietgrenzen allein schaffen keine einzige neue Wohnung', 'answer'],
                  ['Solange Baugenehmigungen Jahre dauern und die Baukosten so hoch bleiben', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Janek Wolf)',
                gender: 'male',
                de: 'Da passt eine Umfrage unserer Redaktion aus dieser Woche perfekt: Sehr viele Hörerinnen und Hörer haben uns geschrieben, dass in ihrem Viertel zwar kräftig neu gebaut wurde, aber fast nur teure Luxuswohnungen entstanden sind, die sich normale Familien gar nicht leisten können.',
                marks: [
                  ['Umfrage unserer Redaktion', 'clue'],
                  ['fast nur teure Luxuswohnungen entstanden sind, die sich normale Familien gar nicht leisten können', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Birgit Lindholz',
                gender: 'female',
                de: 'Genau deshalb muss die Stadtplanung klüger arbeiten! Statt immer mehr grüne Felder am Stadtrand zuzubauen, sollten wir bestehende Gebäude besser nutzen: Viele flache Supermärkte und Bürohäuser aus den siebziger Jahren lassen sich wunderbar um zwei Stockwerke mit bezahlbaren Holzwohnungen aufstocken.',
                marks: [
                  ['Statt immer mehr grüne Felder am Stadtrand zuzubauen', 'clue'],
                  ['Viele flache Supermärkte und Bürohäuser aus den siebziger Jahren lassen sich wunderbar um zwei Stockwerke mit bezahlbaren Holzwohnungen aufstocken.', 'answer'],
                ],
              },
              {
                speaker: 'Thomas Albers',
                gender: 'male',
                de: 'Das finde ich eine ausgezeichnete Idee, Frau Lindholz – vor allem für gemeinnützige Genossenschaften. Gleichzeitig dürfen wir nicht wegsehen, wenn tausende Wohnungen als illegale Ferienwohnungen an Touristen vermietet werden oder monatelang spekulativ leer stehen. Dafür brauchen die städtischen Ämter dringend mehr Personal für Kontrollen.',
                marks: [
                  ['illegale Ferienwohnungen an Touristen vermietet werden oder monatelang spekulativ leer stehen', 'answer'],
                  ['brauchen die städtischen Ämter dringend mehr Personal für Kontrollen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Janek Wolf)',
                gender: 'male',
                de: 'Ein weiterer Punkt sorgt immer wieder für Diskussionen: Viele ältere Menschen leben allein in einer großen Vier-Zimmer-Wohnung, nachdem die Kinder ausgezogen sind. Herr Albers, warum wechseln sie nicht einfach in eine kleinere Wohnung?',
                marks: [
                  ['warum wechseln sie nicht einfach in eine kleinere Wohnung', 'clue'],
                ],
              },
              {
                speaker: 'Thomas Albers',
                gender: 'male',
                de: 'Weil ein Umzug sie heute oft finanziell bestrafen würde! Wer seit dreißig Jahren einen alten Mietvertrag hat, zahlt für neunzig Quadratmeter häufig weniger als für eine frisch vermietete Zweizimmerwohnung im selben Viertel. Ein Wohnungstausch gelingt erst, wenn man seine alte Quadratmetermiete mitnehmen darf.',
                marks: [
                  ['zahlt für neunzig Quadratmeter häufig weniger als für eine frisch vermietete Zweizimmerwohnung im selben Viertel', 'answer'],
                  ['seine alte Quadratmetermiete mitnehmen darf', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Birgit Lindholz',
                gender: 'female',
                de: 'Absolut! Und es geht nicht nur ums Geld. In Bremen und Freiburg testen Städte gerade Tauschbörsen mit Umzugshilfe und barrierefreien Neubauten direkt im vertrauten Stadtteil – denn kaum jemand möchte im Alter seine Nachbarn, seinen Bäcker und seine vertraute Umgebung verlieren.',
                marks: [
                  ['barrierefreien Neubauten direkt im vertrauten Stadtteil', 'clue'],
                  ['kaum jemand möchte im Alter seine Nachbarn, seinen Bäcker und seine vertraute Umgebung verlieren', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Janek Wolf)',
                gender: 'male',
                de: 'Unsere Hörerzuschriften zeigen übrigens noch einen weiteren klaren Trend: Immer mehr junge Berufstätige ziehen inzwischen bewusst in kleinere Nachbarstädte mit schneller Zuganbindung, weil dort die Mieten spürbar niedriger sind und die Kinder mehr Platz haben.',
                marks: [
                  ['Immer mehr junge Berufstätige ziehen inzwischen bewusst in kleinere Nachbarstädte mit schneller Zuganbindung', 'answer'],
                  ['weil dort die Mieten spürbar niedriger sind', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Birgit Lindholz',
                gender: 'female',
                de: 'Ganz genau – Wohnungsbau und zuverlässiger Nahverkehr gehören untrennbar zusammen. Wenn ein Regionalzug alle fünfzehn Minuten fährt, entlastet das den Wohnungsmarkt der Großstadt enorm.',
                marks: [
                  ['Wohnungsbau und zuverlässiger Nahverkehr gehören untrennbar zusammen', 'clue'],
                ],
              },
              {
                speaker: 'Thomas Albers',
                gender: 'male',
                de: 'Und trotzdem müssen wir dafür sorgen, dass auch mitten in der Stadt bezahlbare Viertel bleiben, damit Erzieherinnen, Handwerker und Studierende nicht an den äußersten Rand gedrängt werden.',
                marks: [
                  ['mitten in der Stadt bezahlbare Viertel bleiben', 'clue'],
                ],
              },
              {
                speaker: 'Moderator (Janek Wolf)',
                gender: 'male',
                de: 'Ein wunderbares Schlusswort! Herzlichen Dank an Frau Dr. Lindholz und Herrn Albers für diese engagierte Runde. Weitere Infos zu Wohnungstausch-Projekten finden Sie auf unserer Webseite.',
                marks: [
                  ['Wohnungstausch-Projekten', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Ohne strenge gesetzliche Mietgrenzen können sich normale Berufstätige das Wohnen in der Innenstadt bald nicht mehr leisten.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Janek Wolf' },
                  { key: 'b', label: 'b', text: 'Dr. Birgit Lindholz' },
                  { key: 'c', label: 'c', text: 'Thomas Albers' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Sprecher-Zuordnung',
                  en: 'Speaker Attribution',
                  ne: 'बोल्ने व्यक्ति पहिचान',
                },
                evidence: 'brauchen wir strenge gesetzliche Grenzen – sonst verdrängen hohe Preise normale Berufsgruppen komplett aus der Innenstadt.',
                explain: {
                  en: 'Thomas Albers (tenants’ association) warns right away that without strict legal rent caps, rising prices push regular working groups out of city centers.',
                  ne: 'थोमास आल्बर्सले सुरुमै कडा कानुनी भाडा सीमा नभए महँगो भाडाले सामान्य पेशाका मान्छेलाई सहरको बीचबाट हटाउँछ भन्छन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Allein durch feste Mietgrenzen entsteht kein einziger neuer Wohnraum, solange das Bauen zu langsam und zu teuer ist.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Janek Wolf' },
                  { key: 'b', label: 'b', text: 'Dr. Birgit Lindholz' },
                  { key: 'c', label: 'c', text: 'Thomas Albers' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gegenargument-Zuordnung',
                  en: 'Counter-Argument Match',
                  ne: 'प्रतिउत्तर पहिचान',
                },
                evidence: 'Aber starre Mietgrenzen allein schaffen keine einzige neue Wohnung. Solange Baugenehmigungen Jahre dauern und die Baukosten so hoch bleiben',
                explain: {
                  en: 'Urban planner Dr. Birgit Lindholz counters that rigid rent limits alone build zero new flats while permits take years and building costs stay high.',
                  ne: 'सहर योजनाकार डा. बिरगिट लिन्डहोल्जले कडा भाडा सीमाले मात्र नयाँ घर नबन्ने र अनुमति तथा निर्माण खर्च नै मुख्य बाधक भएको तर्क गर्छिन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Nach Rückmeldungen aus dem Publikum wurden zuletzt vor allem hochpreisige Wohnungen neu gebaut.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Janek Wolf' },
                  { key: 'b', label: 'b', text: 'Dr. Birgit Lindholz' },
                  { key: 'c', label: 'c', text: 'Thomas Albers' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Umfrage-Falle',
                  en: 'Host-Survey Trap',
                  ne: 'सञ्चालकको सर्वेक्षण पहिचान',
                },
                evidence: 'dass in ihrem Viertel zwar kräftig neu gebaut wurde, aber fast nur teure Luxuswohnungen entstanden sind, die sich normale Familien gar nicht leisten können',
                explain: {
                  en: 'Don’t overlook the host: Moderator Janek Wolf brings in the station’s listener survey reporting mostly luxury flats being built.',
                  ne: 'सञ्चालकलाई नबिर्सनुहोस्: यानेक वुल्फले नै रेडियो सर्वेक्षणमा सामान्य परिवारले नसक्ने महँगा फ्ल्याट मात्र बनेको गुनासो आएको सुनाउँछन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Auf bestehenden flachen Supermärkten und Bürogebäuden könnten zusätzliche Stockwerke mit Wohnungen entstehen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Janek Wolf' },
                  { key: 'b', label: 'b', text: 'Dr. Birgit Lindholz' },
                  { key: 'c', label: 'c', text: 'Thomas Albers' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Vorschlags-Zuordnung',
                  en: 'Proposal Match',
                  ne: 'सुझाव पहिचान',
                },
                evidence: 'Viele flache Supermärkte und Bürohäuser aus den siebziger Jahren lassen sich wunderbar um zwei Stockwerke mit bezahlbaren Holzwohnungen aufstocken.',
                explain: {
                  en: 'Dr. Birgit Lindholz suggests adding two wooden apartment floors on top of low supermarkets and older office buildings instead of building on green fields.',
                  ne: 'डा. लिन्डहोल्जले हरियो खेत मास्नुको सट्टा पुराना होचा सुपरमार्केट र अफिस भवनमाथि दुई तला सस्ता फ्ल्याट थप्न सकिन्छ भन्छिन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Die Städte sollten mehr Mitarbeitende einstellen, um unerlaubte Ferienwohnungen und Leerstand zu kontrollieren.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Janek Wolf' },
                  { key: 'b', label: 'b', text: 'Dr. Birgit Lindholz' },
                  { key: 'c', label: 'c', text: 'Thomas Albers' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Forderungs-Zuordnung',
                  en: 'Policy-Demand Match',
                  ne: 'माग पहिचान',
                },
                evidence: 'Dafür brauchen die städtischen Ämter dringend mehr Personal für Kontrollen.',
                explain: {
                  en: 'Thomas Albers highlights illegal holiday rentals and empty flats held for speculation, and calls for more city inspection staff.',
                  ne: 'थोमास आल्बर्सले अवैध छुट्टी कोठा र खाली राखिएका फ्ल्याट जाँच्न नगर कार्यालयमा थप कर्मचारी चाहिन्छ भन्छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Für ältere Menschen ist eine kleinere neue Wohnung oft teurer als ihre große Wohnung mit altem Vertrag.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Janek Wolf' },
                  { key: 'b', label: 'b', text: 'Dr. Birgit Lindholz' },
                  { key: 'c', label: 'c', text: 'Thomas Albers' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Kosten-Vergleich-Match',
                  en: 'Rent-Comparison Match',
                  ne: 'भाडा तुलना पहिचान',
                },
                evidence: 'Wer seit dreißig Jahren einen alten Mietvertrag hat, zahlt für neunzig Quadratmeter häufig weniger als für eine frisch vermietete Zweizimmerwohnung im selben Viertel.',
                explain: {
                  en: 'Thomas Albers answers the host’s question by explaining why old 90 m² contracts are often cheaper than a newly rented 2-room flat nearby.',
                  ne: 'थोमास आल्बर्सले ३० वर्ष पुरानो सम्झौतामा ९० वर्गमिटरको फ्ल्याट अहिलेको सानो दुई-कोठे फ्ल्याटभन्दा सस्तो पर्ने कारण बुझाउँछन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Ältere Bewohner möchten beim Umzug ungern ihre gewohnte Nachbarschaft aufgeben.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Janek Wolf' },
                  { key: 'b', label: 'b', text: 'Dr. Birgit Lindholz' },
                  { key: 'c', label: 'c', text: 'Thomas Albers' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Alltags-Paraphrase',
                  en: 'Everyday-Paraphrase Match',
                  ne: 'समानार्थी भाव पहिचान',
                },
                evidence: 'denn kaum jemand möchte im Alter seine Nachbarn, seinen Bäcker und seine vertraute Umgebung verlieren.',
                explain: {
                  en: 'Dr. Birgit Lindholz adds that it isn’t only about money — older residents don’t want to lose their neighbors, local bakery, and familiar neighborhood.',
                  ne: 'डा. लिन्डहोल्जले पैसा मात्र होइन, बुढेसकालमा कोही पनि आफ्ना छिमेकी र परिचित टोल छोड्न चाहँदैन भन्छिन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Wegen günstigerer Mieten ziehen immer mehr junge Berufstätige in gut angebundene Nachbarstädte.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Janek Wolf' },
                  { key: 'b', label: 'b', text: 'Dr. Birgit Lindholz' },
                  { key: 'c', label: 'c', text: 'Thomas Albers' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Trend-Falle',
                  en: 'Host-Trend Trap',
                  ne: 'सञ्चालकले बताएको प्रवृत्ति',
                },
                evidence: 'Immer mehr junge Berufstätige ziehen inzwischen bewusst in kleinere Nachbarstädte mit schneller Zuganbindung, weil dort die Mieten spürbar niedriger sind',
                explain: {
                  en: 'Moderator Janek Wolf introduces this trend from listener letters; Dr. Lindholz only agrees afterward about connecting housing with regional rail.',
                  ne: 'सस्तो भाडा र छिटो रेल सुविधाका कारण युवाहरू नजिकका साना सहरमा सर्दै छन् भन्ने प्रवृत्ति सञ्चालक यानेक वुल्फले सुनाएका हुन्।',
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
          'Lesen Sie den folgenden Blogbeitrag über den Einzug in eine neue Wohngemeinschaft. Entscheiden Sie anschließend, ob die Aussagen 1 bis 6 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Matteo ist vor drei Monaten für sein Studium nach Köln gezogen.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'stadtwohnen-tagebuch.de/erste-eigene-wg',
            subhead: 'Von Matteo Brandner · 14. Mai · Kategorie: Wohnen & Alltag',
            paragraphs: [
              {
                de: 'Hallo liebe Leserinnen und Leser! Vor genau drei Monaten habe ich mein Kinderzimmer in einer ruhigen Kleinstadt hinter mir gelassen und bin für mein Studium nach Köln gezogen. Ursprünglich wollte ich unbedingt allein in einem kleinen Einzimmerapartment wohnen, weil ich Sorge hatte, dass mich Mitbewohner beim Lernen stören könnten. Nach vier Wochen erfolgloser Suche und völlig überteuerten Angeboten habe ich diesen Plan aber aufgegeben und mich doch auf WG-Zimmer beworben.',
                marks: [
                  ['Ursprünglich wollte ich unbedingt allein in einem kleinen Einzimmerapartment wohnen', 'answer'],
                  ['mich doch auf WG-Zimmer beworben', 'trap'],
                ],
              },
              {
                de: 'Am Ende hatte ich riesiges Glück und bekam ein sechzehn Quadratmeter großes Zimmer in einer Dreier-WG im lebendigen Stadtteil Ehrenfeld. Die Wohnung liegt im vierten Stock eines Altbaus ohne Aufzug, was beim Einzug mit schweren Bücherkisten ziemlich schweißtreibend war. Dafür ist mein Zimmer wunderbar hell, und vom kleinen Küchenbalkon aus blicken wir direkt auf alte Kastanienbäume im ruhigen Innenhof.',
                marks: [
                  ['im vierten Stock eines Altbaus ohne Aufzug', 'answer'],
                  ['vom kleinen Küchenbalkon aus', 'clue'],
                ],
              },
              {
                de: 'Meine beiden Mitbewohner könnten kaum unterschiedlicher sein: Paula macht eine Ausbildung zur Grafikdesignerin und arbeitet oft bis spät in die Nacht an ihrem Laptop, während Samir Krankenpfleger ist und manchmal schon um halb sechs morgens das Haus verlässt. Trotz dieser völlig verschiedenen Tagesabläufe begegnen wir uns sehr rücksichtsvoll – Samir kocht morgens ganz leise Kaffee, und Paula trägt abends Kopfhörer.',
                marks: [
                  ['arbeitet oft bis spät in die Nacht', 'answer'],
                  ['manchmal schon um halb sechs morgens das Haus verlässt', 'answer'],
                  ['völlig verschiedenen Tagesabläufe', 'clue'],
                ],
              },
              {
                de: 'Schnell habe ich gemerkt, wie wichtig klare Absprachen beim Geld und beim Einkaufen sind. In den ersten zwei Wochen kaufte jeder zufällig Speiseöl, Spülmittel oder Toilettenpapier, bis sich drei halbvolle Flaschen im Regal stapelten. Seit letztem Monat zahlen wir alle am Monatsanfang zwanzig Euro in eine gemeinsame WG-Kasse ein, aus der sämtliche Grundvorräte und Putzmittel bezahlt werden.',
                marks: [
                  ['drei halbvolle Flaschen im Regal stapelten', 'clue'],
                  ['zahlen wir alle am Monatsanfang zwanzig Euro in eine gemeinsame WG-Kasse ein, aus der sämtliche Grundvorräte und Putzmittel bezahlt werden.', 'answer'],
                ],
              },
              {
                de: 'Eine kleine Krise gab es allerdings mit der Waschmaschine im gemeinschaftlichen Waschkeller. Weil ich eines Sonntags um einundzwanzig Uhr eine Ladung Sportkleidung gewaschen habe, klebte am nächsten Morgen ein strenger Zettel des Hausmeisters an unserer Wohnungstür. Seitdem weiß ich genau, dass laut Hausordnung sonntags überhaupt nicht gewaschen werden darf – eine Regel, die ich aus meinem Elternhaus gar nicht kannte.',
                marks: [
                  ['strenger Zettel des Hausmeisters', 'clue'],
                  ['dass laut Hausordnung sonntags überhaupt nicht gewaschen werden darf', 'answer'],
                ],
              },
              {
                de: 'Würde ich heute noch einmal allein wohnen wollen? Ehrlich gesagt nein! Klar, manchmal wünsche ich mir nach einem langen Tag an der Hochschule einfach Stille und schließe meine Zimmertür. Aber abends spontan zusammen Nudeln zu kochen, Sorgen zu teilen und Tipps für die neue Stadt zu bekommen, hat meinen Start in Köln unendlich leichter gemacht – ich bleibe hier sicher noch eine ganze Weile.',
                marks: [
                  ['Würde ich heute noch einmal allein wohnen wollen? Ehrlich gesagt nein!', 'answer'],
                  ['manchmal wünsche ich mir nach einem langen Tag an der Hochschule einfach Stille', 'trap'],
                  ['ich bleibe hier sicher noch eine ganze Weile.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Matteo wollte von Anfang an am liebsten in einer Wohngemeinschaft leben.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Ursprünglicher-Plan-Falle',
              en: 'Original-Plan Trap',
              ne: 'सुरुको योजना उल्ट्याउने जाल',
            },
            evidence: 'Ursprünglich wollte ich unbedingt allein in einem kleinen Einzimmerapartment wohnen',
            explain: {
              en: 'At first ("Ursprünglich") Matteo definitely wanted a one-room flat to himself; he only applied for shared flats after four weeks of overpriced offers.',
              ne: 'सुरुमा त मातेओ एक्लै सानो एक-कोठे फ्ल्याटमा बस्न चाहन्थे। चार हप्तासम्म महँगो भाडा देखेर मात्र उनले WG तिर आवेदन दिए।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'In Matteos Wohnhaus gibt es keinen Fahrstuhl bis in den vierten Stock.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Synonym-Bestätigung',
              en: 'Synonym Match (Aufzug = Fahrstuhl)',
              ne: 'समानार्थी मिलान (Aufzug = Fahrstuhl)',
            },
            evidence: 'Die Wohnung liegt im vierten Stock eines Altbaus ohne Aufzug',
            explain: {
              en: 'The flat is on the fourth floor of an old building with no elevator ("ohne Aufzug" = kein Fahrstuhl).',
              ne: 'फ्ल्याट लिफ्ट नभएको पुरानो घरको चौथो तलामा छ ("ohne Aufzug" = kein Fahrstuhl)।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Matteos Mitbewohner Paula und Samir haben fast denselben Tagesrhythmus.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Kontrast-Falle',
              en: 'Opposite-Schedule Trap',
              ne: 'विपरीत दिनचर्याको जाल',
            },
            evidence: 'Paula macht eine Ausbildung zur Grafikdesignerin und arbeitet oft bis spät in die Nacht an ihrem Laptop, während Samir Krankenpfleger ist und manchmal schon um halb sechs morgens das Haus verlässt.',
            explain: {
              en: 'Their daily schedules are completely different ("völlig verschiedenen Tagesabläufe"): Paula works late into the night while Samir leaves as early as 5:30 a.m.',
              ne: 'तिनीहरूको दिनचर्या पूरै फरक छ: पाउला राति अबेरसम्म काम गर्छिन् भने सामिर बिहान ५:३० मै घरबाट निस्कन्छन्।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Für gemeinsame Haushaltswaren nutzt die WG inzwischen eine gemeinsame Kasse.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Früher-vs.-Jetzt-Match',
              en: 'Before vs. Now Match',
              ne: 'पहिले र अहिलेको मिलान',
            },
            evidence: 'Seit letztem Monat zahlen wir alle am Monatsanfang zwanzig Euro in eine gemeinsame WG-Kasse ein, aus der sämtliche Grundvorräte und Putzmittel bezahlt werden.',
            explain: {
              en: 'After everyone kept buying duplicates at first, they now put 20 € each into a shared flat fund ("gemeinsame WG-Kasse") for basic supplies and cleaning items.',
              ne: 'पहिले सबैले एउटै सामान दोहोर्‍याएर किन्थे, अहिले महिनाको सुरुमै २०-२० युरो साझा कोष ("WG-Kasse") मा जम्मा गरेर घरका सामान किन्छन्।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Im Haus von Matteo ist das Wäschewaschen an Sonntagen nicht gestattet.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Hausordnungs-Detail',
              en: 'House-Rule Check',
              ne: 'घरको नियम जाँच',
            },
            evidence: 'Seitdem weiß ich genau, dass laut Hausordnung sonntags überhaupt nicht gewaschen werden darf',
            explain: {
              en: 'After washing sports clothes on Sunday evening, he got a strict note from the caretaker — house rules ban laundry on Sundays ("überhaupt nicht gewaschen werden darf").',
              ne: 'आइतबार बेलुका लुगा धुँदा घरपालेले कडा नोट टाँसिदिए — घरको नियमअनुसार आइतबार लुगा धुनै मनाही छ।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Matteo plant, so bald wie möglich wieder aus der WG auszuziehen und allein zu leben.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Ausnahme-vs.-Fazit-Falle',
              en: 'Exception vs. Conclusion Trap',
              ne: 'अपवाद र निष्कर्ष साट्ने जाल',
            },
            evidence: 'Würde ich heute noch einmal allein wohnen wollen? Ehrlich gesagt nein!',
            explain: {
              en: 'Even though he occasionally shuts his door for quiet, he answers "Ehrlich gesagt nein!" to living alone and plans to stay in the WG for quite a while.',
              ne: 'कहिलेकाहीँ शान्ति चाहिएर ढोका लगाए पनि एक्लै बस्ने कुरामा उनी स्पष्ट "होइन" भन्छन् र अझै लामो समय यही WG मा बस्ने योजना बनाउँछन्।',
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
          prompt: 'Was befand sich früher in dem umgebauten Gebäude in der Lübecker Innenstadt?',
          options: [
            { key: 'a', text: 'Eine große städtische Bibliothek.' },
            { key: 'b', text: 'Ein großes Kaufhaus.' },
            { key: 'c', text: 'Ein mehrstöckiges Parkhaus.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Umbau statt Abriss – Wie ein leeres Kaufhaus neuen Wohnraum schafft',
            subhead: 'Norddeutsches Stadtjournal · Architektur & Wohnen',
            paragraphs: [
              {
                de: 'In vielen deutschen Innenstädten stehen seit Jahren riesige ehemalige Kaufhäuser leer, weil immer mehr Menschen Kleidung und Haushaltswaren im Internet bestellen. In Lübeck haben Stadtplaner und eine regionale Baugenossenschaft nun vorgemacht, wie solche grauen Riesen sinnvoll genutzt werden können: Statt das alte Gebäude abzureißen, bauten sie die oberen vier Stockwerke in zweiundfünfzig bezahlbare Wohnungen um.',
                marks: [
                  ['Statt das alte Gebäude abzureißen, bauten sie die oberen vier Stockwerke in zweiundfünfzig bezahlbare Wohnungen um.', 'answer'],
                ],
              },
              {
                de: 'Die Entscheidung gegen einen Abriss hatte vor allem ökologische und zeitliche Gründe. Da das stabile Betongerüst aus den siebziger Jahren erhalten blieb, sparte das Projekt tausende Tonnen Bauschutt und enorme Mengen Kohlendioxid ein. Außerdem waren die neuen Wohnungen fast ein ganzes Jahr schneller bezugsfertig als bei einem kompletten Neubau, obwohl zunächst aufwendig große Lichthöfe ins Dach geschnitten werden mussten.',
                marks: [
                  ['sparte das Projekt tausende Tonnen Bauschutt und enorme Mengen Kohlendioxid ein', 'answer'],
                  ['große Lichthöfe ins Dach geschnitten werden mussten', 'trap'],
                ],
              },
              {
                de: 'Besonders kreativ wurde das Erdgeschoss gestaltet: Weil dunkle Verkaufsflächen mitten im Zentrum kaum noch Mieter fanden, teilen sich dort heute eine öffentliche Stadtteil-Bücherei, ein Reparatur-Café und ein günstiger Mittagstisch den Raum. Die Bewohnerinnen und Bewohner der oberen Etagen genießen damit ein lebendiges Haus, und ein Drittel der Wohnungen ist dauerhaft für Auszubildende und Familien mit kleinem Einkommen reserviert.',
                marks: [
                  ['eine öffentliche Stadtteil-Bücherei, ein Reparatur-Café und ein günstiger Mittagstisch', 'answer'],
                  ['ein Drittel der Wohnungen ist dauerhaft für Auszubildende und Familien mit kleinem Einkommen reserviert', 'clue'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Balkonkraftwerke – Sonnenstrom vom eigenen Geländer',
            subhead: 'Verbraucherzeitung West · Energie & Wohnen',
            paragraphs: [
              {
                de: 'Lange Zeit konnten nur Hausbesitzer mit einem eigenen Dach Solarstrom erzeugen. Seit rund drei Jahren boomen jedoch kleine Stecker-Solargeräte – sogenannte Balkonkraftwerke –, die auch Mieterinnen und Mieter einfach außen am Balkongeländer befestigen und direkt an eine normale Steckdose anschließen können. Über eine halbe Million solcher Anlagen sind in Deutschland bereits in Betrieb.',
                marks: [
                  ['die auch Mieterinnen und Mieter einfach außen am Balkongeländer befestigen und direkt an eine normale Steckdose anschließen können', 'answer'],
                ],
              },
              {
                de: 'Ein wichtiger Grund für den raschen Anstieg ist eine Gesetzesänderung, die Mietenden deutlich mehr Sicherheit gibt. Vermieter dürfen ein fachgerecht angebrachtes Balkonkraftwerk heute nicht mehr ohne triftigen Grund verbieten. Nur bei streng geschützten historischen Denkmalgebäuden oder wenn das Geländer technisch unsicher ist, gelten Ausnahmen. Trotzdem empfiehlt der Verbraucherschutz, die Hausverwaltung vor dem Kauf kurz schriftlich zu informieren.',
                marks: [
                  ['Vermieter dürfen ein fachgerecht angebrachtes Balkonkraftwerk heute nicht mehr ohne triftigen Grund verbieten.', 'answer'],
                  ['die Hausverwaltung vor dem Kauf kurz schriftlich zu informieren.', 'trap'],
                ],
              },
              {
                de: 'Finanziell lohnen sich die kleinen Module für die meisten Haushalte spürbar. Eine gute Anlage kostet derzeit etwa vierhundert bis fünfhundert Euro und deckt je nach Ausrichtung des Balkons zehn bis zwanzig Prozent des jährlichen Strombedarfs – besonders für Geräte, die ständig laufen, wie Kühlschrank oder WLAN-Router. Den kompletten Stromverbrauch einer vierköpfigen Familie ersetzt ein Balkonkraftwerk zwar nicht, doch nach ungefähr vier bis fünf Jahren hat sich der Kaufpreis meist vollständig bezahlt gemacht.',
                marks: [
                  ['besonders für Geräte, die ständig laufen, wie Kühlschrank oder WLAN-Router', 'answer'],
                  ['Den kompletten Stromverbrauch einer vierköpfigen Familie ersetzt ein Balkonkraftwerk zwar nicht', 'trap'],
                  ['nach ungefähr vier bis fünf Jahren hat sich der Kaufpreis meist vollständig bezahlt gemacht', 'clue'],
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
              { key: 'a', label: 'a', text: 'Um neue Regeln für den Onlinehandel mit Kleidung.' },
              { key: 'b', label: 'b', text: 'Um die Umwandlung eines leer stehenden Kaufhauses in bezahlbare Wohnungen.' },
              { key: 'c', label: 'c', text: 'Um den Abriss älterer Wohnhäuser in der Lübecker Innenstadt.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Globalverstehen-Thema',
              en: 'Main-Idea Check',
              ne: 'मुख्य विषय पहिचान',
            },
            evidence: 'Statt das alte Gebäude abzureißen, bauten sie die oberen vier Stockwerke in zweiundfünfzig bezahlbare Wohnungen um.',
            explain: {
              en: 'Text 1 is about converting an empty downtown department store into 52 affordable flats instead of tearing it down ("Umbau statt Abriss").',
              ne: 'पाठ १ को मुख्य विषय पुरानो खाली डिपार्टमेन्ट स्टोर भत्काउनुको सट्टा ५२ वटा सस्तो भाडाका फ्ल्याटमा रूपान्तरण गर्नु हो।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Welcher Vorteil entstand dadurch, dass das alte Gebäude nicht abgerissen wurde?',
            options: [
              { key: 'a', label: 'a', text: 'Am Dach mussten überhaupt keine Bauarbeiten durchgeführt werden.' },
              { key: 'b', label: 'b', text: 'Die Mieten wurden für alle Bewohner komplett kostenlos.' },
              { key: 'c', label: 'c', text: 'Es fielen viel weniger Bauschutt und Treibhausgase an und der Bau ging schneller.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Obwohl-Detail-Falle',
              en: 'Although-Detail Trap',
              ne: '"Obwohl" विवरणको जाल',
            },
            evidence: 'sparte das Projekt tausende Tonnen Bauschutt und enorme Mengen Kohlendioxid ein. Außerdem waren die neuen Wohnungen fast ein ganzes Jahr schneller bezugsfertig',
            explain: {
              en: 'Keeping the concrete frame saved thousands of tons of rubble and CO₂ and finished nearly a year faster. Roof lightwells still had to be cut ("obwohl … geschnitten werden mussten").',
              ne: 'पुरानो ढाँचा जोगाउँदा हजारौँ टन फोहोर र कार्बन बच्यो अनि झन्डै एक वर्ष छिटो काम सकियो। छतमा उज्यालोका लागि काम त गर्नुपरेकै थियो।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Was befindet sich heute im Erdgeschoss des umgebauten Hauses?',
            options: [
              { key: 'a', label: 'a', text: 'Eine Bücherei, ein Reparatur-Café und ein günstiger Mittagstisch.' },
              { key: 'b', label: 'b', text: 'Mehrere exklusive Modegeschäfte und ein großes Fitnessstudio.' },
              { key: 'c', label: 'c', text: 'Ausschließlich Abstellräume für die neuen Bewohner.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Aufzählungs-Match',
              en: 'Exact-List Match',
              ne: 'सही सूची मिलान',
            },
            evidence: 'teilen sich dort heute eine öffentliche Stadtteil-Bücherei, ein Reparatur-Café und ein günstiger Mittagstisch den Raum.',
            explain: {
              en: 'Paragraph 3 states directly that a public district library, a repair café, and an affordable lunch spot now share the ground floor.',
              ne: 'अनुच्छेद ३ मा भुइँतलामा सामुदायिक पुस्तकालय, मर्मत क्याफे र सस्तो खानाको ठाउँ रहेको स्पष्ट लेखिएको छ।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Wer kann dank Balkonkraftwerken ebenfalls eigenen Sonnenstrom erzeugen?',
            options: [
              { key: 'a', label: 'a', text: 'Nur Eigentümer von Einfamilienhäusern mit eigenem Dach.' },
              { key: 'b', label: 'b', text: 'Ausschließlich Bewohner von modernen Neubauten.' },
              { key: 'c', label: 'c', text: 'Auch Mieterinnen und Mieter an einem normalen Balkongeländer.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Früher-vs.-Jetzt-Falle',
              en: 'Past vs. Present Trap',
              ne: 'पहिले र अहिलेको अवस्था जाल',
            },
            evidence: 'die auch Mieterinnen und Mieter einfach außen am Balkongeländer befestigen und direkt an eine normale Steckdose anschließen können.',
            explain: {
              en: 'Having your own roof used to be required ("Lange Zeit konnten nur Hausbesitzer"), whereas plug-in balcony solar lets ordinary tenants generate solar power too.',
              ne: 'पहिले घरधनीले मात्र छतमा सोलार राख्न सक्थे, तर अहिले भाडामा बस्नेहरूले पनि सामान्य बाल्कोनीको रेलिङबाट बिजुली निकाल्न सक्छन्।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Was gilt seit der Gesetzesänderung für Balkonkraftwerke?',
            options: [
              { key: 'a', label: 'a', text: 'Die Hausverwaltung muss das Gerät kostenlos für die Mieter kaufen.' },
              { key: 'b', label: 'b', text: 'Vermieter dürfen die Anbringung nicht mehr einfach ohne wichtigen Grund ablehnen.' },
              { key: 'c', label: 'c', text: 'Mieter dürfen Vermieter überhaupt nicht mehr vorab informieren.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Recht-vs.-Empfehlung-Falle',
              en: 'Right vs. Recommendation Trap',
              ne: 'अधिकार र सुझाव मिसाउने जाल',
            },
            evidence: 'Vermieter dürfen ein fachgerecht angebrachtes Balkonkraftwerk heute nicht mehr ohne triftigen Grund verbieten.',
            explain: {
              en: 'Landlords can no longer ban properly mounted balcony solar without a solid reason ("ohne triftigen Grund"). Consumer advisors still suggest telling the manager in writing first.',
              ne: 'घरधनीले ठोस कारणबिना राम्ररी जडान गरिएको बाल्कोनी सोलार रोक्न पाउँदैनन्। तैपनि किन्नुअघि लिखित जानकारी दिनु राम्रो हुन्छ भनिएको छ।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Was sagt der Artikel über den Nutzen eines Balkonkraftwerks im Haushalt?',
            options: [
              { key: 'a', label: 'a', text: 'Es hilft vor allem beim Stromverbrauch von Geräten, die rund um die Uhr laufen.' },
              { key: 'b', label: 'b', text: 'Es deckt den gesamten Jahresstrom einer vierköpfigen Familie ab.' },
              { key: 'c', label: 'c', text: 'Der Kaufpreis ist bereits nach wenigen Monaten wieder eingespart.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zwar-Nicht-Falle',
              en: 'Partial vs. Full Coverage Trap',
              ne: 'आंशिक र पूर्ण बीचको जाल',
            },
            evidence: 'deckt je nach Ausrichtung des Balkons zehn bis zwanzig Prozent des jährlichen Strombedarfs – besonders für Geräte, die ständig laufen, wie Kühlschrank oder WLAN-Router.',
            explain: {
              en: 'It covers 10–20% of annual electricity, mainly always-on appliances like fridges and routers. It does NOT replace a family’s full consumption, and payback takes 4–5 years (not months).',
              ne: 'यसले खासगरी फ्रिज र राउटरजस्ता सधैँ चल्ने उपकरणको बिजुली खर्च घटाउँछ। पूरै परिवारको बिजुली पुर्‍याउँदैन र लगानी उठ्न ४–५ वर्ष लाग्छ।',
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
          prompt: 'Ihre Schwester zieht nächsten Monat um und sucht für einen Tag einen kleinen Lieferwagen zum Selbstfahren.',
          answer: 'b',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Wohnen, Umzug & Nachbarschaft',
            cards: [
              {
                key: 'a',
                title: 'Möbellager „PlatzWunder“ – Trockene Lagerräume im Stadtteil Nord',
                de: 'Renovieren Sie gerade oder gehen Sie für ein paar Monate beruflich weg? Bei uns mieten Sie sichere, trockene und beheizte Lagerboxen ab 3 Quadratmetern schon ab vier Wochen Laufzeit – täglich mit eigenem Zahlencode zugänglich.',
                marks: [
                  ['sichere, trockene und beheizte Lagerboxen', 'answer'],
                  ['schon ab vier Wochen Laufzeit', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'StadtTransporter – Kleintransporter stunden- oder tageweise',
                de: 'Umzug geplant? Unsere wendigen Kleintransporter (Führerschein Klasse B) mieten Sie flexibel für 4 Stunden oder einen ganzen Tag inklusive Umzugsdecken und Sackkarre. Einfache Abholung direkt am Hauptbahnhof.',
                marks: [
                  ['Kleintransporter (Führerschein Klasse B) mieten Sie flexibel', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Projekt „Wohnen für Hilfe“ (Studierendenwerk)',
                de: 'Wenig Geld für Miete? Bei uns stellen ältere Menschen Studierenden ein helles Zimmer gegen geringe Nebenkosten zur Verfügung. Im Gegenzug helfen Sie etwa 15 Stunden pro Monat beim Einkaufen, im Garten oder im Alltag.',
                marks: [
                  ['ein helles Zimmer gegen geringe Nebenkosten', 'answer'],
                  ['helfen Sie etwa 15 Stunden pro Monat beim Einkaufen, im Garten oder im Alltag.', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Gärtnerei & Balkonberatung „Grüne Oase“',
                de: 'Sie haben einen schattigen Nordbalkon ohne direkte Sonne und wissen nicht, welche Pflanzen dort gedeihen? Jeden Freitag (14–18 Uhr) beraten unsere Gärtnerinnen kostenlos zur Auswahl von schattenliebenden Kräutern und Blumen.',
                marks: [
                  ['schattigen Nordbalkon ohne direkte Sonne', 'answer'],
                  ['Auswahl von schattenliebenden Kräutern und Blumen.', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Mieterhilfe e. V. – Abendsprechstunde zu Mietverträgen',
                de: 'Unklare Mieterhöhung, Schimmel in der Wohnung oder Streit um die Kaution? Unsere Fachanwälte prüfen Ihren Mietvertrag jeden Dienstag von 17:00 bis 19:30 Uhr nach kurzer Voranmeldung. Erstberatung für Nicht-Mitglieder 20 €.',
                marks: [
                  ['Unklare Mieterhöhung', 'answer'],
                  ['Fachanwälte prüfen Ihren Mietvertrag jeden Dienstag von 17:00 bis 19:30 Uhr', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Handwerker-Service „Flott & Fair“ – Malerarbeiten bei Auszug',
                de: 'Keine Zeit zum Streichen vor der Wohnungsübergabe? Unser erfahrenes Team streicht Wände und Decken zuverlässig weiß, verschließt Dübellöcher und übergibt Ihre alte Wohnung sauber zum Festpreis. Keine Möbeltransporte.',
                marks: [
                  ['streicht Wände und Decken zuverlässig weiß', 'answer'],
                  ['Keine Möbeltransporte.', 'trap'],
                ],
              },
              {
                key: 'g',
                title: 'Baugenossenschaft „Sonnenhügel“ – Neubau-Wohnungen ab Herbst',
                de: 'Großzügige 3- und 4-Zimmer-Wohnungen mit Gartenanteil am ruhigen Stadtrand, ideal für Familien mit Kindern. Einzug ab Oktober. Achtung: Keine Kurzzeitmiete unter drei Jahren; kleine 1-Zimmer-Wohnungen sind bereits alle vergeben.',
                marks: [
                  ['3- und 4-Zimmer-Wohnungen', 'trap'],
                  ['Keine Kurzzeitmiete unter drei Jahren; kleine 1-Zimmer-Wohnungen sind bereits alle vergeben.', 'trap'],
                ],
              },
              {
                key: 'h',
                title: 'Nachbarschafts-Werkzeugkiste im Bürgerzentrum West',
                de: 'Bohrmaschine, Schleifgerät oder hohe Leiter für ein Wochenende gesucht? Gegen 5 € Jahresbeitrag leihen Sie bei uns über sechzig Qualitätswerkzeuge kostenlos aus – statt teure Geräte selbst zu kaufen. Geöffnet Do & Sa 10–16 Uhr.',
                marks: [
                  ['Bohrmaschine', 'answer'],
                  ['leihen Sie bei uns über sechzig Qualitätswerkzeuge kostenlos aus', 'answer'],
                ],
              },
              {
                key: 'i',
                title: 'Büro „Schlüsselwechsel“ – Immobilienverkauf & Eigentumswohnungen',
                de: 'Sie möchten eine Eigentumswohnung kaufen oder ein älteres Haus fachgerecht bewerten lassen? Wir begleiten Kaufinteressenten von der Finanzierung bis zum Notartermin. Keine Vermittlung von Mietwohnungen oder WG-Zimmern.',
                marks: [
                  ['Eigentumswohnung kaufen', 'trap'],
                  ['Keine Vermittlung von Mietwohnungen oder WG-Zimmern.', 'trap'],
                ],
              },
              {
                key: 'j',
                title: 'Tierfreundliches Wohnen – Katzen- & Kleintierbetreuung im Viertel',
                de: 'Sie verreisen über das Wochenende und Ihre Wohnungskatze braucht liebevolle Versorgung? Geprüfte Nachbarinnen füttern, spielen und gießen auf Wunsch gleich Ihre Balkon- und Zimmerpflanzen mit. Buchbar ab 12 € pro Tag.',
                marks: [
                  ['Wohnungskatze braucht liebevolle Versorgung', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Ein Student aus Ihrem Kurs hat wenig Geld für Miete, hilft aber gern einer älteren Person im Alltag, um günstig zu wohnen.',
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
            answer: 'c',
            trapTag: {
              de: 'Kriterien-Volltreffer',
              en: 'Full-Criteria Match',
              ne: 'सबै शर्त मिलान',
            },
            evidence: 'Bei uns stellen ältere Menschen Studierenden ein helles Zimmer gegen geringe Nebenkosten zur Verfügung. Im Gegenzug helfen Sie etwa 15 Stunden pro Monat beim Einkaufen, im Garten oder im Alltag.',
            explain: {
              en: 'Ad c ("Wohnen für Hilfe") matches every detail: students live cheaply with seniors in exchange for about 15 hours of everyday help per month.',
              ne: 'विज्ञापन c ("Wohnen für Hilfe") मा सबै शर्त मिल्छ: वृद्ध व्यक्तिलाई महिनामा करिब १५ घण्टा सघाएर विद्यार्थीले सस्तोमा कोठा पाउँछन्।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Sie möchten am Wochenende ein Bücherregal an der Wand befestigen und brauchen eine Bohrmaschine, ohne eine zu kaufen.',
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
            answer: 'h',
            trapTag: {
              de: 'Leihangebot-Treffer',
              en: 'Tool-Library Match',
              ne: 'उपकरण सापटी मिलान',
            },
            evidence: 'Bohrmaschine, Schleifgerät oder hohe Leiter für ein Wochenende gesucht? Gegen 5 € Jahresbeitrag leihen Sie bei uns über sechzig Qualitätswerkzeuge kostenlos aus – statt teure Geräte selbst zu kaufen.',
            explain: {
              en: 'Ad h is a neighborhood tool library open Thursdays and Saturdays where you can borrow a drill for the weekend instead of buying one.',
              ne: 'विज्ञापन h को छिमेकी उपकरण केन्द्रबाट नयाँ नकिनीकनै शनिबार-आइतबारका लागि ड्रिल मेसिन सापटी लिन मिल्छ।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Ihr Kollege geht für drei Monate beruflich nach Wien und sucht einen trockenen Raum, um seine Möbel sicher unterzustellen.',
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
            answer: 'a',
            trapTag: {
              de: 'Zeitraum-Match',
              en: 'Storage-Duration Match',
              ne: 'भण्डारण अवधि मिलान',
            },
            evidence: 'Bei uns mieten Sie sichere, trockene und beheizte Lagerboxen ab 3 Quadratmetern schon ab vier Wochen Laufzeit',
            explain: {
              en: 'Ad a ("PlatzWunder") rents dry, heated, secure storage boxes starting from four weeks, fitting a three-month work stay away.',
              ne: 'विज्ञापन a मा चार हप्ताभन्दा बढी समयका लागि सुरक्षित र सुख्खा सामान राख्ने कोठा पाइन्छ, जुन तीन महिनाका लागि ठीक मिल्छ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Eine Bekannte hat plötzlich eine hohe Mieterhöhung bekommen und möchte ihren Mietvertrag abends fachkundig prüfen lassen.',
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
              de: 'Beratungszeit-Match',
              en: 'Evening-Advice Match',
              ne: 'साँझको कानुनी सल्लाह मिलान',
            },
            evidence: 'Unsere Fachanwälte prüfen Ihren Mietvertrag jeden Dienstag von 17:00 bis 19:30 Uhr nach kurzer Voranmeldung.',
            explain: {
              en: 'Ad e offers specialist tenant lawyers every Tuesday evening (17:00–19:30) specifically to check rental contracts and unclear rent hikes.',
              ne: 'विज्ञापन e मा मङ्गलबार बेलुका ५ देखि ७:३० बजेसम्म विशेषज्ञ वकिलहरूले घरभाडा वृद्धि र सम्झौता जाँचिदिन्छन्।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Ihre Freundin hat einen schattigen Balkon ohne direkte Sonne und sucht Tipps, welche Kräuter und Blumen dort wachsen.',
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
              de: 'Direkt-Schlüsselwort-Match',
              en: 'Direct-Keyword Match',
              ne: 'सीधा शब्द मिलान',
            },
            evidence: 'Sie haben einen schattigen Nordbalkon ohne direkte Sonne und wissen nicht, welche Pflanzen dort gedeihen? Jeden Freitag (14–18 Uhr) beraten unsere Gärtnerinnen kostenlos zur Auswahl von schattenliebenden Kräutern und Blumen.',
            explain: {
              en: 'Ad d ("Grüne Oase") specifically advises on shade-loving herbs and flowers for a shady north-facing balcony without direct sun.',
              ne: 'विज्ञापन d ("Grüne Oase") ले घाम नपर्ने छायादार बाल्कोनीमा हुर्कने जडीबुटी र फूल छान्न निःशुल्क सल्लाह दिन्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Ein Freund aus dem Deutschkurs sucht für genau sechs Monate eine kleine möblierte Einzimmerwohnung zur Miete im Stadtzentrum.',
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
              en: 'Zero-Match Trap (g & i both fail)',
              ne: 'शून्य उत्तरको जाल (कुनै विज्ञापन मिल्दैन)',
            },
            evidence: 'Keine Kurzzeitmiete unter drei Jahren; kleine 1-Zimmer-Wohnungen sind bereits alle vergeben.',
            explain: {
              en: 'This is the required "0" (no match)! Ad g only has 3–4 room flats on the outskirts with a 3-year minimum and no 1-room flats left; ad i only sells properties and explicitly does no rentals.',
              ne: 'यही हो अनिवार्य "0" (कुनै मिल्दैन) प्रश्न! विज्ञापन g मा सहरबाहिर ३–४ कोठे फ्ल्याट मात्र छ र ३ वर्षभन्दा कम भाडामा दिँदैन, अनि i ले घर बेच्ने मात्र काम गर्छ, भाडामा दिँदैन।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ein Nachbar zieht bald aus seiner Mietwohnung aus und sucht Fachleute, die vorher alle Wände frisch weiß streichen.',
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
            answer: 'f',
            trapTag: {
              de: 'Service-Präzision',
              en: 'Exact-Service Match',
              ne: 'सटीक सेवा मिलान',
            },
            evidence: 'Unser erfahrenes Team streicht Wände und Decken zuverlässig weiß, verschließt Dübellöcher und übergibt Ihre alte Wohnung sauber zum Festpreis.',
            explain: {
              en: 'Ad f ("Flott & Fair") specializes in painting walls and ceilings white before moving out and handing over the old flat.',
              ne: 'विज्ञापन f ("Flott & Fair") ले कोठा छोड्नुअगाडि भित्ता र सिलिङमा सेतो रङ लगाइदिने काम गर्छ।',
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
          'In einer Stadtzeitschrift wird die Frage diskutiert: „Sollten private Autos aus den Wohnvierteln der Innenstadt weitgehend verschwinden?“ Lesen Sie die sieben Lesermeinungen (20 bis 26) und entscheiden Sie jeweils: Ist diese Person dafür, private Autos aus den innerstädtischen Wohnvierteln weitgehend zu verbannen? Wählen Sie „Ja“ oder „Nein“.',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Sabine dafür, private Autos aus den Wohnvierteln der Innenstadt weitgehend zu verbannen?',
          answer: 'Ja',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Autofreie Wohnviertel in der Innenstadt?',
            cards: [
              {
                key: '20',
                title: 'Jörg, 49, Bochum',
                de: 'Ich fahre selbst am liebsten mit dem Fahrrad zur Arbeit, aber als Elektriker mit schwerem Werkzeug oder als Familie mit zwei kleinen Kindern und Wocheneinkauf braucht man das Auto einfach vor der Haustür. Statt Autos komplett aus den Wohnstraßen zu verbannen, sollte die Stadt lieber Tempo dreißig strenger kontrollieren.',
                marks: [
                  ['fahre selbst am liebsten mit dem Fahrrad', 'trap'],
                  ['Statt Autos komplett aus den Wohnstraßen zu verbannen, sollte die Stadt lieber Tempo dreißig strenger kontrollieren.', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Maren, 33, Freiburg',
                de: 'Unsere Wohnstraße ist seit zwei Jahren verkehrsberuhigt und fast ohne parkende Autos – und es ist ein Traum! Kinder können endlich wieder sicher draußen spielen, wir haben im Sommer schattige Bäume statt heißer Blechreihen, und der Lärm ist drastisch gesunken. Ich bin absolut dafür, dieses Modell auf alle Innenstadtviertel auszuweiten.',
                marks: [
                  ['Kinder können endlich wieder sicher draußen spielen', 'clue'],
                  ['Ich bin absolut dafür, dieses Modell auf alle Innenstadtviertel auszuweiten.', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Lakshmi Shrestha, 20, München',
                de: 'Als Studentin besitze ich gar kein Auto, muss aber auf dem Weg zur U-Bahn ständig an eng zugeparkten Kreuzungen extrem vorsichtig sein. Wenn Wohnstraßen von privaten Autos befreit werden, entsteht wertvoller Platz für breitere Gehwege, sichere Fahrradständer und gemütliche Bänke für ältere Nachbarn – für mich ein klarer Schritt in die richtige Richtung.',
                marks: [
                  ['Wenn Wohnstraßen von privaten Autos befreit werden', 'clue'],
                  ['für mich ein klarer Schritt in die richtige Richtung.', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Ute, 67, Nürnberg',
                de: 'Die Idee klingt auf dem Papier sehr grün und modern, vergisst aber Menschen mit Gehbehinderung wie mich. Wenn mein Sohn mich zum Arzt fährt oder schwere Getränkekisten bringt, muss er direkt vor meinem Eingang halten dürfen. Solange es keine wirklich guten Lösungen für ältere und kranke Anwohner gibt, lehne ich autofreie Wohnviertel ab.',
                marks: [
                  ['klingt auf dem Papier sehr grün und modern', 'trap'],
                  ['lehne ich autofreie Wohnviertel ab.', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Cem, 28, Hannover',
                de: 'Ein normales Privatauto steht im Schnitt dreiundzwanzig Stunden am Tag nur herum und blockiert kostbaren Raum in engen Altbauvierteln. Wer wirklich ab und zu ein Fahrzeug benötigt, kann Carsharing am Rand des Viertels nutzen. Deshalb unterstütze ich es voll und ganz, private Autos aus den engen Wohnstraßen herauszuhalten.',
                marks: [
                  ['blockiert kostbaren Raum in engen Altbauvierteln', 'clue'],
                  ['Deshalb unterstütze ich es voll und ganz, private Autos aus den engen Wohnstraßen herauszuhalten.', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Nadine, 41, Leipzig',
                de: 'Ich arbeite im Schichtdienst in einer Klinik am Stadtrand und komme nachts um zwei Uhr nach Hause, wenn kein Bus mehr zuverlässig fährt. Wenn ich dann noch zwanzig Minuten von einem weit entfernten Sammelparkhaus zu meiner Wohnung laufen müsste, fühlte ich mich total unsicher. Für mich kommt ein Verbot von Anwohnerautos deshalb nicht infrage.',
                marks: [
                  ['arbeite im Schichtdienst', 'clue'],
                  ['Für mich kommt ein Verbot von Anwohnerautos deshalb nicht infrage.', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Holger, 58, Bremen',
                de: 'Mein kleiner Schreibwarenladen liegt mitten in einem Wohnviertel. Seit in der Nachbarstraße fast alle Parkplätze gestrichen wurden, bleiben viele Stammkunden aus den Vororten weg und bestellen lieber online. Ohne erreichbare Parkmöglichkeiten sterben die kleinen Geschäfte im Viertel langsam aus – darum bin ich klar dagegen.',
                marks: [
                  ['bleiben viele Stammkunden aus den Vororten weg', 'clue'],
                  ['darum bin ich klar dagegen.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Jörg dafür, private Autos aus den Wohnvierteln weitgehend zu verbannen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Fahrradfan-Aber-Nein-Falle',
              en: 'Cyclist-But-No Trap',
              ne: 'साइकल प्रेमी भए पनि अस्वीकार गर्ने जाल',
            },
            evidence: 'Statt Autos komplett aus den Wohnstraßen zu verbannen, sollte die Stadt lieber Tempo dreißig strenger kontrollieren.',
            explain: {
              en: 'Even though Jörg bikes to work himself, he pivots with "aber" and argues tradespeople and families need cars outside their door — he wants 30 km/h checks instead of banning cars.',
              ne: 'योर्ग आफैँ साइकल चलाए पनि "aber" पछि प्राविधिक र परिवारलाई ढोकैमा गाडी चाहिन्छ भन्छन् र गाडी हटाउनुको सट्टा गति सीमा जाँच्न सुझाव दिन्छन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Maren dafür, private Autos aus den Wohnvierteln weitgehend zu verbannen?',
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
            evidence: 'Ich bin absolut dafür, dieses Modell auf alle Innenstadtviertel auszuweiten.',
            explain: {
              en: 'Maren loves living on a traffic-calmed street and explicitly wants to expand the car-free model to every inner-city neighborhood ("absolut dafür").',
              ne: 'मारेन गाडी कम भएको सडकमा बस्दा बच्चाहरू सुरक्षित भएको र हल्ला घटेको बताउँदै यो नियम सबै भित्री टोलमा लागू गर्न पूर्ण समर्थन गर्छिन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Lakshmi dafür, private Autos aus den Wohnvierteln weitgehend zu verbannen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Indirekte-Zustimmung',
              en: 'Positive-Evaluation Match',
              ne: 'सकारात्मक मूल्याङ्कन मिलान',
            },
            evidence: 'Wenn Wohnstraßen von privaten Autos befreit werden, entsteht wertvoller Platz für breitere Gehwege, sichere Fahrradständer und gemütliche Bänke für ältere Nachbarn – für mich ein klarer Schritt in die richtige Richtung.',
            explain: {
              en: 'Lakshmi welcomes freeing residential streets from private cars for wider sidewalks, bike racks, and benches ("klarer Schritt in die richtige Richtung").',
              ne: 'लक्ष्मीले निजी गाडी हटाउँदा फराकिलो फुटपाथ, साइकल स्ट्यान्ड र बस्ने बेन्चका लागि ठाउँ बन्ने भन्दै यसलाई सही कदम मान्छिन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Ute dafür, private Autos aus den Wohnvierteln weitgehend zu verbannen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Papier-vs.-Realität-Falle',
              en: 'On-Paper vs. Reality Trap',
              ne: 'कागज र वास्तविकता बीचको जाल',
            },
            evidence: 'Solange es keine wirklich guten Lösungen für ältere und kranke Anwohner gibt, lehne ich autofreie Wohnviertel ab.',
            explain: {
              en: 'Despite saying the idea sounds green on paper, Ute rejects car-free residential districts ("lehne ich … ab") because older and mobility-impaired residents need drop-offs at their door.',
              ne: 'कागजमा हरित र आधुनिक सुनिए पनि वृद्ध र हिँड्न गाह्रो हुने बासिन्दाका लागि राम्रो विकल्प नभएसम्म उते यसलाई अस्वीकार ("lehne ich … ab") गर्छिन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Cem dafür, private Autos aus den Wohnvierteln weitgehend zu verbannen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Direkte-Unterstützung',
              en: 'Direct-Support Match',
              ne: 'सीधा समर्थन मिलान',
            },
            evidence: 'Deshalb unterstütze ich es voll und ganz, private Autos aus den engen Wohnstraßen herauszuhalten.',
            explain: {
              en: 'Cem points out private cars sit parked 23 hours a day and recommends carsharing at the neighborhood edge, fully supporting keeping private cars out ("unterstütze ich es voll und ganz").',
              ne: 'जेमले निजी गाडी दिनको २३ घण्टा थन्किएर बाटो ओगट्ने र कारसेयरिङ पर्याप्त हुने भन्दै निजी गाडी बाहिर राख्न पूर्ण समर्थन गर्छन्।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Nadine dafür, private Autos aus den Wohnvierteln weitgehend zu verbannen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Redewendungs-Verneinung',
              en: 'Idiom-Rejection ("kommt nicht infrage")',
              ne: 'वाक्यांशबाट अस्वीकार ("kommt nicht infrage")',
            },
            evidence: 'Für mich kommt ein Verbot von Anwohnerautos deshalb nicht infrage.',
            explain: {
              en: 'Nadine works hospital night shifts and feels unsafe walking 20 minutes from a distant garage at 2 a.m., so banning residents’ cars is out of the question ("kommt … nicht infrage").',
              ne: 'राति २ बजे अस्पतालको सिफ्ट सकेर फर्कँदा टाढाको पार्किङबाट हिँड्न असुरक्षित हुने भएकाले नादिनको लागि यो प्रतिबन्ध स्वीकार्य छैन ("nicht infrage")।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Holger dafür, private Autos aus den Wohnvierteln weitgehend zu verbannen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Klare-Ablehnung',
              en: 'Clear-No Stance',
              ne: 'स्पष्ट विरोध',
            },
            evidence: 'Ohne erreichbare Parkmöglichkeiten sterben die kleinen Geschäfte im Viertel langsam aus – darum bin ich klar dagegen.',
            explain: {
              en: 'Holger fears local shops like his stationery store lose regular customers without nearby parking and ends clearly against it ("klar dagegen").',
              ne: 'पार्किङ हटेपछि टोलका साना पसलका नियमित ग्राहक हराउने डरले होल्गर स्पष्ट रूपमा विपक्षमा ("klar dagegen") छन्।',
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
          'Lesen Sie die folgende Hausordnung einer städtischen Wohnanlage. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Hausordnung & Mieterinformationen · Wohnanlage „Am Stadtpark“',
            subhead: 'Wohnungsbaugesellschaft Nordwest · Fassung vom 1. April',
            paragraphs: [
              {
                de: '1. Ruhezeiten und Rücksichtnahme: Um ein angenehmes Zusammenleben aller Hausbewohnerinnen und Hausbewohner zu sichern, gelten täglich die Nachtruhe von 22:00 bis 7:00 Uhr sowie eine Mittagsruhe von 13:00 bis 15:00 Uhr. Während dieser Zeiten sind lautes Musikhören, Staubsaugen und Bohren zu unterlassen. An Sonn- und gesetzlichen Feiertagen gelten ganztägig verschärfte Ruhezeiten: Handwerkliche Arbeiten und laute Haushaltsgeräte sind dann komplett untersagt. Bei einer geplanten Familienfeier bitten wir darum, die Nachbarn mindestens drei Tage vorher per Aushang zu informieren – die Nachtruhe ab 22:00 Uhr bleibt dennoch grundsätzlich einzuhalten.',
                marks: [
                  ['mindestens drei Tage vorher per Aushang zu informieren', 'clue'],
                  ['die Nachtruhe ab 22:00 Uhr bleibt dennoch grundsätzlich einzuhalten.', 'answer'],
                ],
              },
              {
                de: '2. Treppenhaus, Flure und Kellergänge: Aus Gründen des Brandschutzes müssen Treppenhäuser, Hausflure und Kellerdurchgänge jederzeit vollständig frei bleiben. Das dauerhafte Abstellen von Schuhschränken, alten Kartons, Fahrrädern oder Dekorationsgegenständen vor der Wohnungstür ist nicht erlaubt. Eine Ausnahme gilt ausschließlich für zusammengeklappte Kinderwagen oder Rollatoren im Erdgeschoss, sofern der Fluchtweg mindestens einen Meter breit bleibt. Fahrräder gehören ausschließlich in den abgeschlossenen Fahrradkeller oder die Außenständer im Hof.',
                marks: [
                  ['Schuhschränken, alten Kartons, Fahrrädern', 'trap'],
                  ['Eine Ausnahme gilt ausschließlich für zusammengeklappte Kinderwagen oder Rollatoren im Erdgeschoss, sofern der Fluchtweg mindestens einen Meter breit bleibt.', 'answer'],
                ],
              },
              {
                de: '3. Balkone, Grillen und Blumenkästen: Balkone dürfen nicht als offene Abstellkammer für alte Möbel genutzt werden. Blumenkästen müssen sicher gegen Herabfallen auf der Innenseite des Geländers befestigt werden. Das Grillen mit offener Holzkohle ist wegen der starken Rauchentwicklung auf allen Balkonen verboten; die Nutzung eines raucharmen Elektrogrills ist jedoch bis zu zweimal im Monat bis spätestens 21:00 Uhr gestattet.',
                marks: [
                  ['auf der Innenseite des Geländers befestigt', 'clue'],
                  ['Nutzung eines raucharmen Elektrogrills', 'clue'],
                ],
              },
              {
                de: '4. Hausmüll, Sperrmüll und Waschkeller: Bitte trennen Sie Papier, Biomüll, Verpackungen und Restmüll sorgfältig in den gekennzeichneten Tonnen im Müllhäuschen. Sperrige Gegenstände wie kaputte Stühle oder alte Matratzen dürfen weder neben den Tonnen noch im Kellerflur abgestellt werden – sie müssen über die kostenfreie städtische Sperrmüllabholung angemeldet werden. Der gemeinschaftliche Waschkeller steht montags bis samstags von 7:00 bis 21:00 Uhr zur Verfügung; der Trockenboden im Dachgeschoss kann von allen Mietparteien frei genutzt werden.',
                marks: [
                  ['weder neben den Tonnen noch im Kellerflur abgestellt werden', 'trap'],
                  ['müssen über die kostenfreie städtische Sperrmüllabholung angemeldet werden.', 'answer'],
                  ['Trockenboden im Dachgeschoss kann von allen Mietparteien frei genutzt werden.', 'trap'],
                ],
              },
              {
                de: '5. Haustiere und Untervermietung: Kleintiere wie Hamster, Wellensittiche oder Zierfische dürfen ohne vorherige Rücksprache in der Wohnung gehalten werden. Für die Haltung von Hunden und Katzen ist hingegen vor der Anschaffung eine schriftliche Zustimmung der Hausverwaltung erforderlich. Auch wenn Sie Ihre Wohnung während eines Auslandssemesters vorübergehend untervermieten möchten, benötigen Sie zwingend unsere vorherige schriftliche Genehmigung.',
                marks: [
                  ['Kleintiere wie Hamster, Wellensittiche oder Zierfische dürfen ohne vorherige Rücksprache', 'trap'],
                  ['Für die Haltung von Hunden und Katzen ist hingegen vor der Anschaffung eine schriftliche Zustimmung der Hausverwaltung erforderlich.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Was gilt, wenn man in der Wohnung abends eine Familienfeier plant?',
            options: [
              { key: 'a', label: 'a', text: 'Mit einem Aushang drei Tage vorher entfällt die Nachtruhe bis Mitternacht.' },
              { key: 'b', label: 'b', text: 'Private Feiern sind in den Wohnungen grundsätzlich verboten.' },
              { key: 'c', label: 'c', text: 'Man soll die Nachbarn vorher informieren, muss ab 22 Uhr aber trotzdem leise sein.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Dennoch-Regel-Falle',
              en: 'Notice-Does-Not-Cancel-Rule Trap',
              ne: 'सूचनाले नियम नतोड्ने जाल',
            },
            evidence: 'die Nachbarn mindestens drei Tage vorher per Aushang zu informieren – die Nachtruhe ab 22:00 Uhr bleibt dennoch grundsätzlich einzuhalten.',
            explain: {
              en: 'Posting a note three days ahead is polite, but it does NOT cancel quiet hours — night quiet from 22:00 still applies ("bleibt dennoch grundsätzlich einzuhalten").',
              ne: 'तीन दिनअघि सूचना टाँस्नु शिष्टाचार हो, तर त्यसले राति १० बजेपछिको शान्ति नियम हटाउँदैन ("bleibt dennoch … einzuhalten")।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Was darf unter bestimmten Bedingungen im Erdgeschoss des Treppenhauses stehen?',
            options: [
              { key: 'a', label: 'a', text: 'Ein zusammengeklappter Kinderwagen oder ein Rollator, wenn genug Durchgang bleibt.' },
              { key: 'b', label: 'b', text: 'Ein schmaler Schuhschrank direkt neben der eigenen Wohnungstür.' },
              { key: 'c', label: 'c', text: 'Ein einzelnes Fahrrad, solange es ordentlich an der Wand steht.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ausnahme-Regel-Falle',
              en: 'Sole-Exception Trap',
              ne: 'एक्लो अपवादको जाल',
            },
            evidence: 'Eine Ausnahme gilt ausschließlich für zusammengeklappte Kinderwagen oder Rollatoren im Erdgeschoss, sofern der Fluchtweg mindestens einen Meter breit bleibt.',
            explain: {
              en: 'Shoe cabinets and bicycles are strictly forbidden in hallways. The only exception is folded strollers or walkers on the ground floor, leaving at least 1 meter of escape path.',
              ne: 'जुत्ता राख्ने दराज र साइकल हलमा राख्न पूरै मनाही छ। भुइँतलामा कम्तीमा १ मिटर बाटो बाँकी राखेर पट्याएको बेबी स्ट्रोलर वा वाकर मात्र राख्न पाइन्छ।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Wie sollen Mieterinnen und Mieter alte Matratzen oder kaputte Stühle entsorgen?',
            options: [
              { key: 'a', label: 'a', text: 'Sie ordentlich neben den normalen Tonnen im Müllhäuschen abstellen.' },
              { key: 'b', label: 'b', text: 'Sie bei der kostenlosen städtischen Sperrmüllabholung anmelden.' },
              { key: 'c', label: 'c', text: 'Sie bis zum nächsten Auszug im Kellerflur zwischenlagern.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weder-Noch-Falle',
              en: 'Neither-Nor Trap',
              ne: 'न यो न त्यो जाल',
            },
            evidence: 'dürfen weder neben den Tonnen noch im Kellerflur abgestellt werden – sie müssen über die kostenfreie städtische Sperrmüllabholung angemeldet werden.',
            explain: {
              en: 'Leaving bulky waste by the bins or in the basement hallway is explicitly banned ("weder … noch"); residents must register it for free city bulky-waste pickup.',
              ne: 'डस्टबिन छेउ वा बेसमेन्टको बाटोमा राख्न मनाही छ ("weder … noch"); नगरपालिकाको निःशुल्क ठूलो फोहोर सङ्कलन सेवामा दर्ता गराउनुपर्छ।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Wofür braucht man vorab eine schriftliche Zustimmung der Hausverwaltung?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn man einen Wellensittich oder Zierfische halten möchte.' },
              { key: 'b', label: 'b', text: 'Wenn man seine Wäsche auf dem Trockenboden aufhängen will.' },
              { key: 'c', label: 'c', text: 'Wenn man sich einen Hund oder eine Katze anschaffen möchte.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kleintiere-vs.-Hund-Falle',
              en: 'Small-Pets vs. Dogs/Cats Trap',
              ne: 'साना जीव र कुकुर-बिरालो बीचको जाल',
            },
            evidence: 'Für die Haltung von Hunden und Katzen ist hingegen vor der Anschaffung eine schriftliche Zustimmung der Hausverwaltung erforderlich.',
            explain: {
              en: 'Small pets like budgies or fish need no permission, and the attic drying room is free for all tenants. Dogs and cats require written approval before getting them.',
              ne: 'चरा वा माछाजस्ता साना जीवका लागि अनुमति चाहिँदैन र लुगा सुकाउने कोठा सबैका लागि खुला छ। कुकुर वा बिरालो पाल्नुअघि भने लिखित अनुमति अनिवार्य छ।',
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
          'Sie sind vor zwei Wochen in eine neue Zweier-WG in einem schönen Stadtviertel gezogen. Schreiben Sie Ihrem Freund Lukas eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Beschreiben Sie die neue Wohnung und Ihren Mitbewohner / Ihre Mitbewohnerin.',
            en: 'Describe the new apartment and your flatmate.',
            ne: 'नयाँ फ्ल्याट र सँगै बस्ने साथी कस्ता छन् वर्णन गर्नुहोस्।',
          },
          {
            de: 'Erzählen Sie, was Ihnen an dem neuen Stadtteil besonders gut gefällt.',
            en: 'Tell Lukas what you especially like about the new neighborhood.',
            ne: 'नयाँ टोलमा तपाईंलाई सबैभन्दा मन परेको कुरा बताउनुहोस्।',
          },
          {
            de: 'Laden Sie Lukas am kommenden Wochenende zu einer kleinen Einweihungsfeier ein.',
            en: 'Invite Lukas to a small housewarming get-together this coming weekend.',
            ne: 'आउँदो शनिबार-आइतबार सानो घरप्रवेश भेटघाटका लागि लुकासलाई निम्तो दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets covered clearly, warm du-greeting and sign-off, ~80 words (under 40 words = 0 points).',
            ne: 'तीनै बुँदा स्पष्ट समेटिएको, साथीलाई मिल्ने सुरुवात र अन्त्य, करिब ८० शब्द (४० शब्दभन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clean paragraph breaks with smooth B1 connectors (zwar … aber, dass, außerdem, dann).',
            ne: 'स्पष्ट अनुच्छेद र स्वाभाविक B1 जोड्ने शब्द (zwar … aber, dass, außerdem) को प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Specific housing and city terms (Zweier-WG, Innenhof, Wochenmarkt, Einweihungsfeier) instead of repeating "schön".',
            ne: '"schön" दोहोर्‍याउनुको सट्टा सान्दर्भिक शब्द (Zweier-WG, Innenhof, Wochenmarkt, Einweihungsfeier)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Correct verb-final subordinate clauses, natural Perfekt/Präsens, and polite Konjunktiv II ("könntest du").',
            ne: 'सहायक वाक्यको अन्त्यमा क्रिया, शुद्ध काल र विनम्र Konjunktiv II ("könntest du")।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Lieber Lukas,

endlich bin ich vor zwei Wochen in meine neue Zweier-WG in der Südvorstadt eingezogen! Mein Zimmer ist zwar nicht riesig, hat aber zwei große Fenster und einen kleinen Balkon zum Innenhof. Meine Mitbewohnerin Clara studiert Biologie, ist super ordentlich und kocht abends oft mit mir zusammen.

Am Stadtteil gefällt mir besonders, dass der Wochenmarkt und eine kleine Bibliothek direkt um die Ecke liegen. Mit der Straßenbahn bin ich außerdem in zehn Minuten in der Innenstadt.

Hast du am Samstag ab 18 Uhr Zeit? Dann könntest du zu unserer kleinen Einweihungsfeier vorbeikommen!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Lieber Lukas,', 'clue'],
            ['hat aber zwei große Fenster und einen kleinen Balkon zum Innenhof. Meine Mitbewohnerin Clara studiert Biologie, ist super ordentlich', 'answer'],
            ['dass der Wochenmarkt und eine kleine Bibliothek direkt um die Ecke liegen.', 'answer'],
            ['Hast du am Samstag ab 18 Uhr Zeit? Dann könntest du zu unserer kleinen Einweihungsfeier vorbeikommen!', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 96 words: answers every part of all three bullets (room + flatmate + neighborhood + concrete Saturday 18:00 invite), keeps friendly du-register throughout, and uses clean word order ("zwar … aber", "dass … liegen").',
            ne: '९६ शब्दमा पूरा ४०/४० अंक: तीनै बुँदा (कोठा, रुममेट, टोल र शनिबार बेलुका ६ बजेको निम्तो) स्पष्ट समेटिएको छ र "zwar … aber" तथा "dass" वाक्य संरचना एकदम शुद्ध छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Lukas,

wie geht es dir? Ich habe jetzt eine neue WG gefunden und wohne dort seit zwei Wochen. Die Wohnung ist sehr schön und hell. Auch die Gegend gefällt mir gut, weil es gibt viele Geschäfte und ein großes Café direkt neben dem Haus. Es ist dort wirklich toll.

Kommst du am Wochenende mal vorbei? Ich würde mich freuen.

Tschüss
Lakshmi`,
          marks: [
            ['Die Wohnung ist sehr schön und hell.', 'trap'],
            ['weil es gibt viele Geschäfte', 'trap'],
            ['Kommst du am Wochenende mal vorbei?', 'clue'],
          ],
          why: {
            en: 'Drops to 26/40: forgets to describe the flatmate completely (bullet 1 half-missing), repeats plain A1 adjectives ("sehr schön", "gut", "toll"), puts the verb in position 2 after "weil" ("weil es gibt"), and gives no concrete day or time for the visit.',
            ne: 'रुममेटको बारेमा केही लेखिएको छैन (पहिलो बुँदा अधुरो), सामान्य A1 शब्द दोहोरिएका छन्, "weil es gibt" मा क्रिया अन्त्यमा गएको छैन र भेट्ने निश्चित दिन-समय खुलाइएको छैन।',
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
          'In einem Online-Stadtforum diskutieren Leserinnen und Leser über das Thema „In der Großstadt oder auf dem Land wohnen – was ist besser?“. Sie lesen folgenden Beitrag von Tim: „Ich könnte mir das Leben auf dem Land gar nicht vorstellen. In der Großstadt hat man kurze Wege, Kultur, gute Jobs und braucht kein eigenes Auto.“ Schreiben Sie nun Ihre eigene Meinung ins Forum (circa 80 Wörter):',
        bullets: [
          {
            de: 'Gehen Sie kurz auf Tims Beitrag ein.',
            en: 'Briefly respond to Tim’s post.',
            ne: 'टिमको विचारमा छोटो प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Sagen Sie klar Ihre eigene Meinung zum Wohnen in der Stadt oder auf dem Land.',
            en: 'Clearly state your own view on city vs. country living.',
            ne: 'सहरमा बस्ने कि गाउँमा बस्ने भन्नेबारे आफ्नो स्पष्ट मत राख्नुहोस्।',
          },
          {
            de: 'Begründen Sie Ihre Ansicht mit konkreten Vor- oder Nachteilen aus dem Alltag.',
            en: 'Back up your view with concrete everyday pros or cons.',
            ne: 'दैनिक जीवनका ठोस फाइदा वा बेफाइदा देखाएर आफ्नो तर्क पुष्टि गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Direct reply to Tim, clear opinion, concrete everyday examples, ~80 words, no letter greeting needed.',
            ne: 'टिमको कुरामा सीधा प्रतिक्रिया, स्पष्ट मत, ठोस उदाहरण र करिब ८० शब्द (चिठीको सुरुवात चाहिँदैन)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clear argumentative links (zwar … Trotzdem, Meiner Meinung nach, Dank …, deshalb) across short paragraphs.',
            ne: '"zwar … Trotzdem", "Meiner Meinung nach", "deshalb" बाट सुसंगत तर्क प्रवाह।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Strong B1 housing vocabulary (Wohnungsmangel, Straßenlärm, Zugverbindungen, Lebensphase) without copying Tim verbatim.',
            ne: 'टिमको वाक्य नक्कल नगरी सान्दर्भिक B1 शब्द (Wohnungsmangel, Straßenlärm, Lebensphase)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate verb-final clauses, comparative phrases, and reflexive/passive forms ("lässt sich … verbinden").',
            ne: 'शुद्ध सहायक वाक्य, तुलनात्मक रूप र सही क्रिया संरचना।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Tim hat zwar recht, dass man in der Großstadt kurze Wege, kulturelle Angebote und gute öffentliche Verkehrsmittel genießt. Trotzdem halte ich das Leben auf dem Land oder in einer kleineren Stadt langfristig für mindestens genauso attraktiv.

Meiner Meinung nach sind die extrem hohen Mieten, der ständige Straßenlärm und der Wohnungsmangel in Metropolen ein ernstes Problem. Auf dem Land bekommt man für dasselbe Geld deutlich mehr Platz, saubere Luft und eine ruhige Umgebung.

Dank guter Zugverbindungen und Homeoffice lässt sich beides heute oft verbinden – deshalb sollte jeder nach seiner aktuellen Lebensphase entscheiden.`,
          marks: [
            ['Tim hat zwar recht, dass', 'answer'],
            ['Trotzdem halte ich das Leben auf dem Land oder in einer kleineren Stadt langfristig für mindestens genauso attraktiv.', 'answer'],
            ['Meiner Meinung nach sind die extrem hohen Mieten, der ständige Straßenlärm und der Wohnungsmangel', 'answer'],
            ['Dank guter Zugverbindungen und Homeoffice lässt sich beides heute oft verbinden', 'clue'],
          ],
          why: {
            en: 'Top-mark 92-word forum post: reacts straight to Tim with "zwar … Trotzdem", gives concrete housing trade-offs (high rents, noise, space, fresh air), avoids email greetings, and ends with a sharp B1 wrap-up ("lässt sich … verbinden").',
            ne: '९२ शब्दको उत्कृष्ट फोरम पोस्ट: टिमको भनाइमा "zwar … Trotzdem" बाट सिधै प्रतिक्रिया दिँदै महँगो भाडा, हल्ला, ठाउँ र सफा हावाको ठोस उदाहरणसहित निष्कर्ष दिइएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo zusammen,

ich habe das Thema über Stadt und Land gelesen und finde es sehr interessant. In der Stadt wohnen ist gut, weil man findet schnell Arbeit und viele Cafés. Aber auf dem Land ist es auch schön, weil es ist ruhig und es gibt viel Natur. Beide Orte haben gute und schlechte Seiten, das muss jeder selbst wissen.

Viele Grüße`,
          marks: [
            ['Hallo zusammen,', 'trap'],
            ['weil man findet schnell Arbeit', 'trap'],
            ['weil es ist ruhig', 'trap'],
            ['Beide Orte haben gute und schlechte Seiten', 'trap'],
          ],
          why: {
            en: 'Drops to 26/40: never mentions Tim at all, adds unnecessary email greeting/closing, sits on the fence with cliché filler, and repeats the classic "weil" verb-position error twice ("weil man findet", "weil es ist").',
            ne: 'टिमको विचारमा प्रतिक्रिया छैन, अनावश्यक चिठीको सुरुवात-अन्त्य राखिएको छ, ठोस अडान छैन अनि "weil" पछि दुई पटक क्रियाको स्थान गलत भएको छ।',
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
          'In Ihrer Mietwohnung funktioniert seit gestern Abend die Heizung im Wohnzimmer nicht mehr, obwohl es draußen sehr kalt ist. Am kommenden Donnerstagvormittag sind Sie beruflich unterwegs. Schreiben Sie eine kurze formelle E-Mail an Frau Baumann von Ihrer Hausverwaltung (circa 40 Wörter):',
        bullets: [
          {
            de: 'Beschreiben Sie kurz das Problem in Ihrer Wohnung.',
            en: 'Briefly describe the problem in your flat.',
            ne: 'आफ्नो फ्ल्याटमा भएको समस्या छोटकरीमा बताउनुहोस्।',
          },
          {
            de: 'Bitten Sie höflich um einen baldigen Reparaturtermin durch einen Handwerker.',
            en: 'Politely ask for a technician to come fix it soon.',
            ne: 'चाँडै मर्मत गर्ने प्राविधिक पठाइदिन विनम्र अनुरोध गर्नुहोस्।',
          },
          {
            de: 'Teilen Sie mit, wann Sie erreichbar sind und wann nicht.',
            en: 'Let her know when you are available and when you are not.',
            ne: 'तपाईं कहिले उपलब्ध हुनुहुन्छ र कहिले हुनुहुन्न जानकारी दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets included cleanly with formal greeting, full-name closing, ~40–55 words (under 20 words = 0 points).',
            ne: 'तीनै बुँदा स्पष्ट पूरा, औपचारिक सुरुवात र पूरा नामसहित अन्त्य, करिब ४०–५५ शब्द (२० शब्दभन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clear, compact two-paragraph formal message with logical flow.',
            ne: 'छरितो र स्पष्ट दुई अनुच्छेदको औपचारिक संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Appropriate formal tenant vocabulary (funktioniert … nicht mehr, Handwerker vorbeischicken, beruflich unterwegs).',
            ne: 'सही औपचारिक शब्द (funktioniert … nicht mehr, Handwerker, beruflich unterwegs)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate "obwohl"-clause, polite Konjunktiv II request ("Könnten Sie bitte …?"), and capitalized "Sie".',
            ne: 'सही "obwohl" वाक्य, विनम्र Konjunktiv II अनुरोध ("Könnten Sie bitte …?") र ठूलो अक्षरको "Sie"।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrte Frau Baumann,

seit gestern Abend funktioniert die Heizung in meinem Wohnzimmer leider überhaupt nicht mehr, obwohl es draußen sehr kalt ist. Könnten Sie bitte möglichst bald einen Handwerker vorbeischicken?

Ich bin fast jeden Tag zu Hause, nur am kommenden Donnerstagvormittag bin ich beruflich unterwegs.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrte Frau Baumann,', 'clue'],
            ['funktioniert die Heizung in meinem Wohnzimmer leider überhaupt nicht mehr, obwohl es draußen sehr kalt ist.', 'answer'],
            ['Könnten Sie bitte möglichst bald einen Handwerker vorbeischicken?', 'answer'],
            ['nur am kommenden Donnerstagvormittag bin ich beruflich unterwegs.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Spotless 20/20 (51 words): proper formal Sie-salutation and full-name sign-off, concise problem statement with "obwohl", polite Konjunktiv II request ("Könnten Sie bitte …?"), and exact Thursday-morning availability note.',
            ne: '५१ शब्दमा पूरा २०/२० अंक: सही औपचारिक सुरुवात र पूरा नामसहित अन्त्य, "obwohl" सहित स्पष्ट समस्या, विनम्र अनुरोध र बिहीबार बिहानको व्यस्तताको स्पष्ट जानकारी छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Frau Baumann,

meine Heizung im Wohnzimmer ist seit gestern kaputt und es ist sehr kalt in der Wohnung! Schicken Sie bitte sofort einen Handwerker, damit es wieder warm wird.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Baumann,', 'trap'],
            ['Schicken Sie bitte sofort einen Handwerker', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 13/20: "Hallo" and "Viele Grüße" plus first-name-only signature break formal Sie-register, sounds demanding ("Schicken Sie bitte sofort"), and completely forgets to mention Thursday-morning unavailability (bullet 3 missing).',
            ne: '"Hallo", "Viele Grüße" र थर नलेख्नाले औपचारिक शैली बिग्रियो, आदेशजस्तो शैली ("Schicken Sie sofort") छ अनि बिहीबार बिहान बाहिर हुने कुरा पूरै छुटेको छ।',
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
        promptTitle: 'Einen gemeinsamen Umzug für eine Kurskollegin organisieren',
        directionsDe:
          'Ihre Kurskollegin Sara zieht am kommenden Samstag in ein neues WG-Zimmer am anderen Ende der Stadt um und hat Sie beide um Hilfe gebeten. Planen Sie gemeinsam den Umzugstag anhand aller vier Punkte und verteilen Sie die Aufgaben klar:',
        cards: [
          {
            head: 'Wann treffen & Ablauf?',
            prompt: 'Um wie viel Uhr starten Sie am Samstag und in welcher Reihenfolge tragen Sie die Sachen?',
            cue: 'Stichwort: 9:00 Uhr früh starten · erst Kartons, dann Möbel',
          },
          {
            head: 'Transport & Helfer?',
            prompt: 'Wie transportieren Sie Bett, Schreibtisch und Kisten, und wer kann noch mithelfen?',
            cue: 'Stichwort: Kleintransporter für 4 Std. mieten + 2 Kursfreunde fragen',
          },
          {
            head: 'Werkzeug & Material?',
            prompt: 'Welche Hilfsmittel (Schraubendreher, Decken, Handschuhe) sollten Sie unbedingt dabeihaben?',
            cue: 'Stichwort: Werkzeugkiste, Umzugsdecken, feste Handschuhe',
          },
          {
            head: 'Verpflegung & Pause?',
            prompt: 'Wie sorgen Sie zwischendurch für Getränke und eine kleine Stärkung für alle Helfer?',
            cue: 'Stichwort: Kaffee, Wasser & Brötchen · abends Pizza in der neuen WG',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Simon)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super, dass wir Sara am Samstag beim Umzug helfen. Ich dachte, wir treffen uns ganz gemütlich erst um zwölf Uhr mittags und fahren die Sachen einfach mit der Straßenbahn hin und her – was meinst du?',
            en: 'Hi Lakshmi! Great that we’re helping Sara move on Saturday. I thought we could meet relaxed at noon and just take her stuff back and forth on the tram — what do you think?',
            ne: 'हाई लक्ष्मी! शनिबार सारालाई कोठा सार्न सघाउन लागेको एकदम राम्रो भयो। दिउँसो १२ बजेतिर आरामले भेटेर ट्राममै सामान ओसारौँ कि, के भन्छ्यौ?',
          },
          {
            speaker: 'Partner (Simon)',
            gender: 'male',
            de: 'Stimmt, für Bett und Schreibtisch brauchen wir wirklich einen Transporter! Soll ich meinen Bruder wegen seines Werkzeugkoffers fragen, oder brauchen wir gar kein Werkzeug?',
            en: 'True, for the bed and desk we really do need a van! Should I ask my brother for his toolbox, or won’t we need tools at all?',
            ne: 'हो नि, खाट र टेबलका लागि त भ्यान नै चाहिन्छ! औजारको बाकसको लागि मेरो दाइलाई सोधूँ कि औजार नै चाहिँदैन?',
          },
          {
            speaker: 'Partner (Simon)',
            gender: 'male',
            de: 'Gute Idee! Und wie machen wir es mit Essen und Trinken, damit niemand unterwegs schlappmacht?',
            en: 'Good idea! And how should we handle food and drinks so nobody runs out of energy along the way?',
            ne: 'गजबको विचार! अनि बाटोमा कोही नथाकोस् भनेर खानपिनको व्यवस्था कसरी गर्ने त?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Simon)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super, dass wir Sara am Samstag beim Umzug helfen. Ich dachte, wir treffen uns erst um zwölf Uhr mittags und transportieren alles einfach mit der Straßenbahn – was meinst du?',
            marks: [
              ['erst um zwölf Uhr mittags', 'trap'],
              ['einfach mit der Straßenbahn', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Simon! Zwölf Uhr halte ich ehrlich gesagt für viel zu spät, weil die neue Wohnung im vierten Stock liegt und wir bis zum Abend fertig sein sollten. Wie wäre es, wenn wir schon um neun Uhr bei Sara starten? Und mit der Straßenbahn bekommen wir ihr Bett und den Schreibtisch unmöglich transportiert – lass uns lieber für vier Stunden einen Kleintransporter mieten und noch zwei Leute aus dem Kurs um Hilfe bitten.',
            marks: [
              ['Wie wäre es, wenn wir schon um neun Uhr bei Sara starten?', 'answer'],
              ['für vier Stunden einen Kleintransporter mieten', 'answer'],
              ['noch zwei Leute aus dem Kurs um Hilfe bitten.', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Simon)',
            gender: 'male',
            de: 'Du hast völlig recht, mit einem Transporter schaffen wir alles in einer einzigen Fahrt! Ich habe ja einen Führerschein und kann den Wagen morgens abholen. Brauchen wir eigentlich auch Werkzeug oder Decken?',
            marks: [
              ['kann den Wagen morgens abholen.', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Unbedingt! Wir müssen Saras Bett und das große Regal ja erst auseinanderbauen und drüben wieder zusammenschrauben. Könntest du eine Werkzeugkiste und einen Akkuschrauber mitbringen? Ich organisiere vier alte Decken zum Schutz der Möbel und feste Arbeitshandschuhe für alle. Zuerst tragen wir alle Kartons herunter und danach die schweren Möbelstücke.',
            marks: [
              ['Könntest du eine Werkzeugkiste und einen Akkuschrauber mitbringen?', 'clue'],
              ['organisiere vier alte Decken zum Schutz der Möbel und feste Arbeitshandschuhe', 'answer'],
              ['Zuerst tragen wir alle Kartons herunter und danach die schweren Möbelstücke.', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Simon)',
            gender: 'male',
            de: 'Perfekt, das übernehme ich gern! Und wie sieht es mit einer Pause und Verpflegung aus? Nach so viel Schlepperei haben bestimmt alle riesigen Hunger.',
            marks: [
              ['Pause und Verpflegung', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Auf jeden Fall! Ich koche morgens eine große Thermoskanne Kaffee und besorge frische belegte Brötchen und Mineralwasser für zwischendurch. Und wenn am Nachmittag alles aufgebaut ist, bestellen wir zusammen Pizza in Saras neuer WG. Dann frage ich heute Abend gleich noch zwei Kurskollegen – sind wir uns damit einig?',
            marks: [
              ['große Thermoskanne Kaffee und besorge frische belegte Brötchen und Mineralwasser', 'answer'],
              ['bestellen wir zusammen Pizza in Saras neuer WG.', 'answer'],
              ['sind wir uns damit einig?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Strong B1 pairs push back politely with clear reasons ("Zwölf Uhr halte ich für zu spät, weil …"), propose practical alternatives, and divide every concrete task before wrapping up ("sind wir uns damit einig?").',
          ne: 'राम्रो B1 जोडीले कारणसहित शिष्ट ढङ्गले विकल्प दिन्छ ("Zwölf Uhr halte ich für zu spät, weil …") र अन्त्यमा कसले के गर्ने भन्ने जिम्मा स्पष्ट बाँडेर टुङ्ग्याउँछ।',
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
        promptTitle: 'In einer Wohngemeinschaft (WG) oder allein wohnen?',
        directionsDe:
          'Bereiten Sie in 15 Minuten eine kurze Präsentation (ca. 3 Minuten) mithilfe der fünf Folien vor. Notieren Sie nur Stichwörter und sprechen Sie im Prüfungsgespräch möglichst frei zu Ihrem Partner und den Prüfenden.',
        cards: [
          {
            head: 'Thema & Struktur',
            prompt: 'Begrüßen Sie die Zuhörer, nennen Sie Ihr Thema und stellen Sie kurz den Ablauf vor.',
            cue: 'Begrüßung · WG vs. allein wohnen · 4 Punkte',
          },
          {
            head: 'Persönliche Erfahrung',
            prompt: 'Wie wohnen Sie selbst zurzeit und welche Erfahrungen haben Sie damit gemacht?',
            cue: 'Dreier-WG in Deutschland · geteilte Miete · gemeinsames Kochen',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Wie wohnen junge Erwachsene und Studierende meistens in Nepal?',
            cue: 'Oft länger bei der Familie · in Kathmandu Hostels & geteilte Zimmer',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Welche wichtigen Vor- und Nachteile haben das WG-Leben und das Alleinwohnen?',
            cue: 'WG: günstig & gesellig vs. Putzplan · Allein: Ruhe vs. teuer & einsam',
          },
          {
            head: 'Meinung & Abschluss',
            prompt: 'Fassen Sie Ihre eigene Meinung zusammen, danken Sie den Zuhörern und laden Sie zu Fragen ein.',
            cue: 'WG ideal am Anfang · Dank · „Haben Sie noch Fragen?“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Wir kommen nun zu Teil zwei. Bitte halten Sie jetzt Ihre Präsentation. Sie haben dafür ungefähr drei Minuten Zeit.',
            en: 'We now move on to Part 2. Please give your presentation now. You have about three minutes.',
            ne: 'अब हामी भाग २ मा जान्छौँ। कृपया आफ्नो प्रस्तुति दिनुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Nutzen Sie Ihre Stichwörter gern als kleine Hilfe, aber sprechen Sie möglichst frei. Bitte beginnen Sie!',
            en: 'Feel free to glance at your notes for support, but speak as freely as you can. Please begin!',
            ne: 'सानो सहाराको लागि नोट हेर्न सक्नुहुन्छ, तर सकेसम्म खुलेर बोल्नुहोस्। सुरु गर्नुहोस्!',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Ich möchte heute über das Thema „In einer Wohngemeinschaft oder allein wohnen?“ sprechen. Zuerst erzähle ich kurz von meiner eigenen Wohnsituation. Danach berichte ich über die Situation in meinem Heimatland Nepal, nenne wichtige Vor- und Nachteile beider Wohnformen und komme zum Schluss zu meiner persönlichen Meinung.',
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
            de: 'Was meine persönlichen Erfahrungen betrifft, lebe ich seit acht Monaten in einer Dreier-WG mit zwei Studentinnen. Am Anfang war es ungewohnt, Küche und Bad mit fremden Menschen zu teilen. Inzwischen schätze ich dieses Zusammenleben aber sehr: Wir teilen uns die hohe Stadtmiete, üben täglich nebenbei Deutsch und sitzen am Sonntagmorgen oft lange zusammen am Frühstückstisch.',
            marks: [
              ['Was meine persönlichen Erfahrungen betrifft,', 'clue'],
              ['lebe ich seit acht Monaten in einer Dreier-WG', 'answer'],
              ['teilen uns die hohe Stadtmiete, üben täglich nebenbei Deutsch', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal sieht die Wohnsituation für junge Erwachsene etwas anders aus. Sehr viele Studierende und Berufseinsteiger wohnen so lange bei ihren Eltern und Geschwistern, bis sie heiraten oder in eine andere Stadt ziehen. Wer jedoch aus kleineren Orten zum Studieren nach Kathmandu kommt, lebt meistens in Studentenhostels oder teilt sich mit einer Freundin ein einfaches Zimmer, weil klassische große Wohngemeinschaften wie in Deutschland dort noch weniger verbreitet sind.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['wohnen so lange bei ihren Eltern und Geschwistern', 'answer'],
              ['lebt meistens in Studentenhostels oder teilt sich mit einer Freundin ein einfaches Zimmer', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Beide Wohnformen haben klare Vor- und Nachteile. Ein großer Vorteil einer WG ist natürlich das Geld: Man spart Miete, Strom und Internetkosten und findet in einer fremden Stadt schnell Anschluss. Andererseits braucht man Rücksicht, feste Ruhezeiten und einen fairen Putzplan, sonst entsteht leicht Streit. Wer allein wohnt, hat dagegen vollkommene Freiheit und absolute Stille zum Lernen – allerdings sind Einzimmerwohnungen in deutschen Großstädten extrem teuer, und man fühlt sich manchmal einsam.',
            marks: [
              ['Ein großer Vorteil einer WG ist natürlich das Geld:', 'clue'],
              ['findet in einer fremden Stadt schnell Anschluss.', 'answer'],
              ['Andererseits braucht man Rücksicht, feste Ruhezeiten und einen fairen Putzplan', 'answer'],
              ['vollkommene Freiheit und absolute Stille zum Lernen', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach hängt die beste Entscheidung stark von der Lebenssituation ab. Für junge Menschen, Studierende und alle, die neu in eine Stadt ziehen, halte ich eine freundliche WG für die beste Lösung. Später im Berufsleben kann ich mir aber gut vorstellen, irgendwann eine kleine eigene Wohnung zu haben. Damit bin ich am Ende meines Vortrags. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
            marks: [
              ['Meiner Meinung nach hängt die beste Entscheidung stark von der Lebenssituation ab.', 'answer'],
              ['halte ich eine freundliche WG für die beste Lösung.', 'answer'],
              ['Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Aim for ~35 seconds per slide so all five slides get balanced weight. Clearly announce transitions ("Was meine persönlichen Erfahrungen betrifft…", "In meinem Heimatland Nepal…", "Andererseits…") and end cleanly by thanking listeners and inviting questions.',
          ne: 'पाँचै स्लाइडमा करिब ३५–३५ सेकेन्डको सन्तुलन राख्नुहोस्। स्लाइड बदल्दा स्पष्ट जोड्ने वाक्य प्रयोग गर्नुहोस् र अन्त्यमा धन्यवाद दिएर प्रश्न निम्त्याउनुहोस्।',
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
          'Nach Ihrer Präsentation beantworten Sie spontan die Rückfragen Ihres Partners und der Prüfenden. Danach geben Sie eine freundliche, konkrete Rückmeldung zum Vortrag Ihres Partners (Thema: „Leben in der Großstadt oder auf dem Land?“) und stellen eine passende Frage.',
        cards: [
          {
            head: '1. Spontan auf Rückfragen antworten',
            prompt: 'Beantworten Sie die Fragen Ihres Partners und der Prüfenden klar und mit einem kurzen Beispiel.',
            cue: '„Das ist eine gute Frage! Bei uns in der WG …“',
          },
          {
            head: '2. Feedback geben & nachfragen',
            prompt: 'Nennen Sie ein konkretes Detail, das Ihnen am Vortrag Ihres Partners gefallen hat, und stellen Sie eine offene Frage.',
            cue: '„Dein Vortrag hat mir gut gefallen, besonders … Mich würde noch interessieren, …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Simon)',
            gender: 'male',
            de: 'Vielen Dank für deinen spannenden Vortrag, Lakshmi! Den Einblick in die Wohnsituation in Kathmandu fand ich total interessant. Wie regelt ihr denn bei euch in der WG den Putzplan, damit niemand unzufrieden ist?',
            en: 'Thanks for your engaging presentation, Lakshmi! I found the look at housing in Kathmandu super interesting. How do you handle the cleaning rota in your WG so nobody gets frustrated?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद लक्ष्मी! काठमाडौँको बसाइ अवस्थाको कुरा एकदम राम्रो लाग्यो। तिमीहरूको WG मा कोही रिसाउने नहोस् भनेर सरसफाइ तालिका कसरी मिलाउँछौ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Danke schön! Frau Shrestha, glauben Sie, dass Mehrgenerationen-Wohnprojekte, in denen Junge und Ältere zusammenleben, ein gutes Modell für Großstädte sind?',
            en: 'Thank you! Ms. Shrestha, do you think multi-generational housing projects where younger and older people live together are a good model for big cities?',
            ne: 'धन्यवाद! श्रेष्ठजी, के तपाईंलाई लाग्छ कि युवा र वृद्ध सँगै बस्ने बहुपुस्ते आवास परियोजना ठूला सहरका लागि राम्रो नमुना हो?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Simon)',
            gender: 'male',
            de: 'Vielen Dank für deinen spannenden Vortrag, Lakshmi! Den Einblick in die Wohnsituation in Kathmandu fand ich total interessant. Wie regelt ihr denn bei euch in der WG den Putzplan, damit niemand unzufrieden ist?',
            marks: [
              ['Wie regelt ihr denn bei euch in der WG den Putzplan', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Danke für dein freundliches Feedback, Simon! Wir haben in der Küche eine kleine Magnettafel aufgehängt, die jede Woche weitergeschoben wird: Eine Person übernimmt das Bad, eine die Küche und die dritte saugt den Flur und bringt den Müll runter. Wenn jemand Prüfungsstress hat, tauschen wir einfach unkompliziert die Woche – das klappt super.',
            marks: [
              ['Danke für dein freundliches Feedback', 'clue'],
              ['kleine Magnettafel aufgehängt, die jede Woche weitergeschoben wird', 'answer'],
              ['tauschen wir einfach unkompliziert die Woche', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Danke schön! Frau Shrestha, glauben Sie, dass Mehrgenerationen-Wohnprojekte, in denen Junge und Ältere zusammenleben, ein gutes Modell für Großstädte sind?',
            marks: [
              ['Mehrgenerationen-Wohnprojekte', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Vielen Dank für Ihre Frage! Ja, ich halte Mehrgenerationen-Projekte für eine großartige Idee! Ältere Menschen fühlen sich dadurch viel weniger einsam und bekommen im Alltag kleine Hilfen, zum Beispiel beim Einkaufen. Gleichzeitig profitieren junge Familien oder Studierende von bezahlbarem Wohnraum und der Lebenserfahrung der Älteren – davon gewinnen wirklich beide Seiten.',
            marks: [
              ['halte Mehrgenerationen-Projekte für eine großartige Idee!', 'answer'],
              ['fühlen sich dadurch viel weniger einsam', 'answer'],
              ['gewinnen wirklich beide Seiten.', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Simon, deine Präsentation über das Leben in der Großstadt und auf dem Land hat mir übrigens sehr gut gefallen! Besonders überzeugend fand ich dein Beispiel mit dem langen Pendelweg zur Arbeit, weil man das oft unterschätzt. Mich würde noch interessieren: Könntest du dir vorstellen, später mit einer Familie dauerhaft in ein kleines Dorf zu ziehen?',
            marks: [
              ['Besonders überzeugend fand ich dein Beispiel mit dem langen Pendelweg zur Arbeit', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['dauerhaft in ein kleines Dorf zu ziehen?', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Always go beyond generic praise ("Dein Vortrag war gut"): quote one concrete detail from your partner’s talk ("dein Beispiel mit dem langen Pendelweg") and follow it with a genuine open question.',
          ne: 'सामान्य तारिफ मात्र नगरी साथीको प्रस्तुतिको एउटा ठोस उदाहरण उल्लेख गर्नुहोस् ("dein Beispiel mit dem langen Pendelweg") र त्यसपछि खुलेर जवाफ दिन मिल्ने प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_07
