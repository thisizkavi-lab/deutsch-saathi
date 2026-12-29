// Goethe-Zertifikat A2 — Full Official-Length Examination (Übungssatz 01)
// Theme: Stadt & Mobilität (City events, bike rental, commuter train, shopping center directory, apartment notice)
// 100% original Goethe-calibrated A2 German (post-1996 Duden ß/ss): 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_01 = {
  id: 'a2-01',
  level: 'a2',
  title: 'Übungssatz 01 · Stadt & Mobilität',

  // ═══════════════════════════════════════════════════════════════════════════
  // HÖREN — 4 Teile · 20 Aufgaben (30 min + 3 min Übertragungszeit)
  // ═══════════════════════════════════════════════════════════════════════════
  hoeren: {
    minutes: 30,
    transferMin: 3,
    parts: [
      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 1 · Radio & Durchsagen (2×, Aufgaben 1–5)
      // ────────────────────────────────────────────────────────────────────────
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
          prompt: 'Wo fährt der Bus Linie 14 heute wegen der Baustelle ab?',
          options: [
            { key: 'a', label: 'a', text: 'Direkt am Rathaus.' },
            { key: 'b', label: 'b', text: 'Vor dem Stadtmuseum.' },
            { key: 'c', label: 'c', text: 'Am Nordbahnhof.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Bahnhofsdurchsage',
                gender: 'female',
                de: 'Achtung am Hauptbahnhof! Eine wichtige Durchsage zur S-Bahn Linie S4 in Richtung Westpark, planmäßige Abfahrt um 17 Uhr 12.',
                marks: [
                  ['S-Bahn Linie S4', 'clue'],
                ],
              },
              {
                speaker: 'Bahnhofsdurchsage',
                gender: 'female',
                de: 'Wegen Bauarbeiten an den Gleisen fährt die S4 heute nicht von Gleis 3 ab. Bitte gehen Sie zu Gleis 7 – dort steht der Zug schon bereit. Auf Gleis 5 fährt gleich der Express zum Flughafen ab.',
                marks: [
                  ['nicht von Gleis 3 ab', 'trap'],
                  ['gehen Sie zu Gleis 7', 'answer'],
                  ['Auf Gleis 5 fährt gleich der Express zum Flughafen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Von welchem Gleis fährt die S-Bahn S4 heute ab?',
                options: [
                  { key: 'a', label: 'a', text: 'Von Gleis 3.' },
                  { key: 'b', label: 'b', text: 'Von Gleis 5.' },
                  { key: 'c', label: 'c', text: 'Von Gleis 7.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gleiswechsel- & Fremdzug-Falle',
                  en: 'Platform change & other-train trap',
                  ne: 'प्लेटफर्म बदलिएको र अर्को रेलको जाल',
                },
                evidence: 'Bitte gehen Sie zu Gleis 7 – dort steht der Zug schon bereit.',
                explain: {
                  en: 'Platform 3 is cancelled ("nicht von Gleis 3") and platform 5 is for the airport express. The S4 commuter train leaves from platform 7.',
                  ne: 'प्लेटफर्म ३ बाट आज रेल छुट्दैन ("nicht von Gleis 3") र प्लेटफर्म ५ मा एयरपोर्ट एक्सप्रेस जान्छ। S4 रेल प्लेटफर्म ७ बाट छुट्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Radio-Moderator',
                gender: 'male',
                de: 'Guten Morgen, liebe Hörerinnen und Hörer! Morgen am Samstag steigt unser großes Stadtfest am Flussufer – und wir haben gute Nachrichten vom Wetterbericht.',
                marks: [
                  ['Samstag steigt unser großes Stadtfest', 'clue'],
                ],
              },
              {
                speaker: 'Radio-Moderator',
                gender: 'male',
                de: 'Heute am Freitag regnet es zwar noch kräftig, aber über Nacht ziehen die Wolken weg. Am Samstagmorgen bleibt es noch kurz kühl und bewölkt, doch am Nachmittag kommt die Sonne raus und wir bekommen angenehme 22 Grad – ganz ohne Regen!',
                marks: [
                  ['am Freitag regnet es zwar noch kräftig', 'trap'],
                  ['Am Samstagmorgen bleibt es noch kurz kühl und bewölkt', 'trap'],
                  ['am Nachmittag kommt die Sonne raus und wir bekommen angenehme 22 Grad', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wie wird das Wetter am Samstagnachmittag beim Stadtfest?',
                options: [
                  { key: 'a', label: 'a', text: 'Es regnet kräftig.' },
                  { key: 'b', label: 'b', text: 'Es ist sonnig und warm.' },
                  { key: 'c', label: 'c', text: 'Es bleibt kühl und bewölkt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Tageszeit-Falle (Morgen vs. Nachmittag)',
                  en: 'Time-of-day weather trap',
                  ne: 'बिहान र दिउँसोको मौसम झुक्किने जाल',
                },
                evidence: 'doch am Nachmittag kommt die Sonne raus und wir bekommen angenehme 22 Grad – ganz ohne Regen!',
                explain: {
                  en: 'Heavy rain is only on Friday, and cool cloudy skies are only on Saturday morning. Saturday afternoon turns sunny and 22 degrees.',
                  ne: 'ठूलो पानी शुक्रबार मात्र पर्छ र चिसो बदली शनिबार बिहान मात्र हुन्छ। शनिबार दिउँसो घाम लाग्छ र २२ डिग्री न्यानो हुन्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Herr Lindner (Fahrradverleih)',
                gender: 'male',
                de: 'Guten Tag, Herr Novak, hier spricht Herr Lindner vom Fahrradverleih „Rad & Weg“. Sie haben ja heute Morgen ein E-Bike bei uns gemietet.',
                marks: [
                  ['Fahrradverleih', 'clue'],
                ],
              },
              {
                speaker: 'Herr Lindner (Fahrradverleih)',
                gender: 'male',
                de: 'Normalerweise haben wir bis 20 Uhr geöffnet, aber heute Abend gibt es eine kurze Teambesprechung. Deshalb schließen wir schon um 18 Uhr 30. Bitte bringen Sie das Rad bis 18 Uhr 30 zurück! Wenn Sie es erst morgen früh abgeben, müssen wir leider einen zweiten Tag berechnen.',
                marks: [
                  ['Normalerweise haben wir bis 20 Uhr geöffnet', 'trap'],
                  ['Bitte bringen Sie das Rad bis 18 Uhr 30 zurück!', 'answer'],
                  ['erst morgen früh abgeben', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Bis wann soll Herr Novak das Fahrrad heute zurückbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Bis 18 Uhr 30.' },
                  { key: 'b', label: 'b', text: 'Bis 20 Uhr.' },
                  { key: 'c', label: 'c', text: 'Bis morgen früh.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Normalzeit-vs.-Ausnahme-Falle',
                  en: 'Usual hours vs. today’s exception trap',
                  ne: 'सधैँको समय र आजको अपवादको जाल',
                },
                evidence: 'Bitte bringen Sie das Rad bis 18 Uhr 30 zurück!',
                explain: {
                  en: '20:00 is the usual closing time ("Normalerweise"), and returning it tomorrow morning costs an extra day. Today he must bring it back by 18:30.',
                  ne: '२० बजे सधैँ बन्द हुने समय हो ("Normalerweise") र भोलि बिहान फिर्ता गर्दा अर्को दिनको पैसा लाग्छ। आज १८:३० भित्रै फिर्ता गर्नुपर्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Ansage im Einkaufszentrum',
                gender: 'female',
                de: 'Liebe Kundinnen und Kunden, herzlich willkommen in der Stadtgalerie! Ein kurzer Hinweis für alle Autofahrerinnen und Autofahrer.',
                marks: [
                  ['Hinweis für alle Autofahrerinnen und Autofahrer', 'clue'],
                ],
              },
              {
                speaker: 'Ansage im Einkaufszentrum',
                gender: 'female',
                de: 'Unsere Tiefgarage wird heute Vormittag gereinigt und bleibt bis 14 Uhr geschlossen. Direkt vor dem Haupteingang ist wegen einer Lieferung leider Parkverbot. Bitte benutzen Sie stattdessen den großen Parkplatz am Osteingang – dort parken Sie heute zwei Stunden kostenlos.',
                marks: [
                  ['Tiefgarage wird heute Vormittag gereinigt und bleibt bis 14 Uhr geschlossen', 'trap'],
                  ['vor dem Haupteingang ist wegen einer Lieferung leider Parkverbot', 'trap'],
                  ['benutzen Sie stattdessen den großen Parkplatz am Osteingang', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wo können die Kunden heute Vormittag ihr Auto parken?',
                options: [
                  { key: 'a', label: 'a', text: 'In der Tiefgarage.' },
                  { key: 'b', label: 'b', text: 'Auf dem Parkplatz am Osteingang.' },
                  { key: 'c', label: 'c', text: 'Direkt vor dem Haupteingang.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verbots- & „stattdessen“-Falle',
                  en: 'Closed-lot & "instead" trap',
                  ne: 'बन्द ठाउँ र "stattdessen" को जाल',
                },
                evidence: 'Bitte benutzen Sie stattdessen den großen Parkplatz am Osteingang',
                explain: {
                  en: 'The underground garage is closed until 14:00 for cleaning, and parking in front of the main entrance is forbidden. Customers should use the lot at the east entrance ("Osteingang").',
                  ne: 'भूमिगत पार्किङ १४ बजेसम्म सफाइका लागि बन्द छ र मुख्य ढोकाअगाडि पार्किङ मनाही छ। त्यसको सट्टा पूर्वी गेट (Osteingang) को पार्किङ प्रयोग गर्न भनिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Hausmeister Berger',
                gender: 'male',
                de: 'Guten Tag, Frau Shrestha, hier ist Herr Berger, der Hausmeister aus der Parkstraße 18. Ich rufe wegen des Zettels im Treppenhaus an.',
                marks: [
                  ['Zettels im Treppenhaus', 'clue'],
                ],
              },
              {
                speaker: 'Hausmeister Berger',
                gender: 'male',
                de: 'Morgen früh um acht bekommen wir neue Lampen im Fahrradkeller, deshalb muss der Keller heute Abend leer sein. Bitte stellen Sie Ihr Fahrrad aber nicht in den Hausflur, das ist verboten. Stellen Sie es einfach bis morgen Nachmittag in den Innenhof. Danke schön!',
                marks: [
                  ['muss der Keller heute Abend leer sein', 'trap'],
                  ['nicht in den Hausflur, das ist verboten', 'trap'],
                  ['bis morgen Nachmittag in den Innenhof', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Wo soll Frau Shrestha ihr Fahrrad morgen abstellen?',
                options: [
                  { key: 'a', label: 'a', text: 'Im Fahrradkeller.' },
                  { key: 'b', label: 'b', text: 'Im Hausflur.' },
                  { key: 'c', label: 'c', text: 'Im Innenhof.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ortswechsel- & Verbots-Falle',
                  en: 'Temporary move & forbidden-spot trap',
                  ne: 'अस्थायी ठाउँ र मनाही क्षेत्रको जाल',
                },
                evidence: 'Stellen Sie es einfach bis morgen Nachmittag in den Innenhof.',
                explain: {
                  en: 'The bike cellar must stay empty for new lights, and leaving bikes in the hallway ("Hausflur") is not allowed. She should park her bike in the inner courtyard ("Innenhof").',
                  ne: 'साइकल राख्ने बेस्मेन्ट बत्ती फेर्न खाली गर्नुपर्छ र प्यासेज ("Hausflur") मा राख्न मनाही छ। त्यसैले भित्री चोक ("Innenhof") मा राख्न भनिएको छ।',
                },
              },
            ],
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 2 · Zusammenhängendes Gespräch (1×, Aufgaben 6–10)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Zusammenhängendes Gespräch',
        plays: 1,
        preReadSec: 45,
        directionsDe:
          'Sie hören ein Gespräch. Sie hören den Text einmal. Was machen Lakshmi und Jonas mit ihrem Besuch an den verschiedenen Tagen? Wählen Sie für die Aufgaben 6 bis 10 die passende Aktivität: a bis h. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Montag',
          options: [
            { key: 'a', label: 'a', text: 'Ein Stadtfest im Park besuchen' },
            { key: 'b', label: 'b', text: 'Im Einkaufszentrum Geschenke kaufen' },
            { key: 'c', label: 'c', text: 'Eine Stadtrundfahrt mit dem Bus machen' },
            { key: 'd', label: 'd', text: 'Mit Leihfahrrädern am Fluss fahren' },
            { key: 'e', label: 'e', text: 'Einen Ausflug mit der Regionalbahn machen' },
            { key: 'f', label: 'f', text: 'Ins Verkehrsmuseum gehen' },
            { key: 'g', label: 'g', text: 'Auf dem Nachtmarkt essen' },
            { key: 'h', label: 'h', text: 'Eine Bootsfahrt machen' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Hi Lakshmi! Dein Cousin aus Kathmandu kommt ja nächste Woche zu Besuch. Haben wir schon einen Plan für alle Tage?',
                marks: [
                  ['Plan für alle Tage', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Fast! Am Montag kommt er mittags an. Da machen wir nachmittags erst mal gemütlich eine Stadtrundfahrt mit dem Bus, damit er die ganze Stadt sieht.',
                marks: [
                  ['Am Montag', 'clue'],
                  ['eine Stadtrundfahrt mit dem Bus', 'clue'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Gute Idee! Und am Dienstag? Sollen wir da eine Bootsfahrt auf dem Fluss machen?',
                marks: [
                  ['am Dienstag', 'clue'],
                  ['eine Bootsfahrt auf dem Fluss', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ich habe nachgeschaut: Dienstags fahren die Boote leider nicht. Stattdessen leihen wir am Bahnhof Fahrräder aus und fahren ganz entspannt am Fluss entlang.',
                marks: [
                  ['Dienstags fahren die Boote leider nicht', 'trap'],
                  ['leihen wir am Bahnhof Fahrräder aus und fahren ganz entspannt am Fluss entlang', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Super, das macht Spaß! Für Mittwoch ist aber leider Regen gemeldet. Wollen wir dann ins Einkaufszentrum gehen?',
                marks: [
                  ['Für Mittwoch', 'clue'],
                  ['ins Einkaufszentrum gehen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nee, Geschenke kaufen wir lieber erst am Ende der Woche. Bei Regen passt das Verkehrsmuseum perfekt – da gibt es alte Straßenbahnen und Züge, das gefällt ihm bestimmt.',
                marks: [
                  ['Geschenke kaufen wir lieber erst am Ende der Woche', 'trap'],
                  ['passt das Verkehrsmuseum perfekt', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Stimmt, das Museum ist toll! Und was machen wir am Donnerstag? Ich dachte an den Nachtmarkt am alten Platz.',
                marks: [
                  ['am Donnerstag', 'clue'],
                  ['den Nachtmarkt am alten Platz', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Der Nachtmarkt fällt diese Woche leider wegen einer Baustelle aus. Deshalb fahren wir am Donnerstag mit der Regionalbahn in die Berge und machen einen schönen Tagesausflug.',
                marks: [
                  ['Nachtmarkt fällt diese Woche leider wegen einer Baustelle aus', 'trap'],
                  ['am Donnerstag mit der Regionalbahn in die Berge und machen einen schönen Tagesausflug', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Klingt super! Und am Freitag gehen wir dann endlich ins Einkaufszentrum, damit er in Ruhe Geschenke für die Familie in Nepal aussuchen kann, oder?',
                marks: [
                  ['am Freitag', 'clue'],
                  ['ins Einkaufszentrum, damit er in Ruhe Geschenke für die Familie in Nepal aussuchen kann', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Genau, am Freitag shoppen wir in der Marktpassage! Und am Samstag gibt es dann zum Abschluss das große Stadtfest im Park mit Live-Musik. Das wird eine tolle Woche!',
                marks: [
                  ['am Freitag shoppen wir in der Marktpassage', 'answer'],
                  ['am Samstag gibt es dann zum Abschluss das große Stadtfest im Park', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Dienstag',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Stadtfest im Park besuchen' },
                  { key: 'b', label: 'b', text: 'Im Einkaufszentrum Geschenke kaufen' },
                  { key: 'c', label: 'c', text: 'Eine Stadtrundfahrt mit dem Bus machen' },
                  { key: 'd', label: 'd', text: 'Mit Leihfahrrädern am Fluss fahren' },
                  { key: 'e', label: 'e', text: 'Einen Ausflug mit der Regionalbahn machen' },
                  { key: 'f', label: 'f', text: 'Ins Verkehrsmuseum gehen' },
                  { key: 'g', label: 'g', text: 'Auf dem Nachtmarkt essen' },
                  { key: 'h', label: 'h', text: 'Eine Bootsfahrt machen' },
                ],
                answer: 'd',
                trapTag: {
                  de: 'Abgelehnter Vorschlag („stattdessen“)',
                  en: 'Rejected suggestion ("instead")',
                  ne: 'अस्वीकृत प्रस्ताव र "stattdessen"',
                },
                evidence: 'Dienstags fahren die Boote leider nicht. Stattdessen leihen wir am Bahnhof Fahrräder aus und fahren ganz entspannt am Fluss entlang.',
                explain: {
                  en: 'Jonas suggests a boat ride (h), but boats do not run on Tuesdays. Instead they rent bikes at the station and ride along the river (d).',
                  ne: 'योनासले डुङ्गा सयर (h) को कुरा निकाल्छन्, तर मङ्गलबार डुङ्गा चल्दैन। त्यसको सट्टा स्टेसनमा साइकल भाडामा लिएर नदी किनारमा चलाउँछन् (d)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Mittwoch',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Stadtfest im Park besuchen' },
                  { key: 'b', label: 'b', text: 'Im Einkaufszentrum Geschenke kaufen' },
                  { key: 'c', label: 'c', text: 'Eine Stadtrundfahrt mit dem Bus machen' },
                  { key: 'd', label: 'd', text: 'Mit Leihfahrrädern am Fluss fahren' },
                  { key: 'e', label: 'e', text: 'Einen Ausflug mit der Regionalbahn machen' },
                  { key: 'f', label: 'f', text: 'Ins Verkehrsmuseum gehen' },
                  { key: 'g', label: 'g', text: 'Auf dem Nachtmarkt essen' },
                  { key: 'h', label: 'h', text: 'Eine Bootsfahrt machen' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Verschobener Plan (Einkaufen → später)',
                  en: 'Postponed shopping plan trap',
                  ne: 'पछि सारिएको योजनाको जाल',
                },
                evidence: 'Bei Regen passt das Verkehrsmuseum perfekt – da gibt es alte Straßenbahnen und Züge',
                explain: {
                  en: 'Lakshmi pushes shopping to the end of the week and picks the Transport Museum (f) for rainy Wednesday.',
                  ne: 'लक्ष्मीले किनमेल हप्ताको अन्त्यतिर सारिन् र पानी पर्ने बुधबारका लागि यातायात म्युजियम (f) रोजिन्।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Donnerstag',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Stadtfest im Park besuchen' },
                  { key: 'b', label: 'b', text: 'Im Einkaufszentrum Geschenke kaufen' },
                  { key: 'c', label: 'c', text: 'Eine Stadtrundfahrt mit dem Bus machen' },
                  { key: 'd', label: 'd', text: 'Mit Leihfahrrädern am Fluss fahren' },
                  { key: 'e', label: 'e', text: 'Einen Ausflug mit der Regionalbahn machen' },
                  { key: 'f', label: 'f', text: 'Ins Verkehrsmuseum gehen' },
                  { key: 'g', label: 'g', text: 'Auf dem Nachtmarkt essen' },
                  { key: 'h', label: 'h', text: 'Eine Bootsfahrt machen' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Ausfall-Falle („fällt leider aus“)',
                  en: 'Cancelled-event trap',
                  ne: 'रद्द भएको कार्यक्रमको जाल',
                },
                evidence: 'Deshalb fahren wir am Donnerstag mit der Regionalbahn in die Berge und machen einen schönen Tagesausflug.',
                explain: {
                  en: 'The night market (g) is cancelled because of roadworks ("fällt ... aus"), so they take a regional train day trip (e) on Thursday.',
                  ne: 'निर्माण कार्यले गर्दा नाइट मार्केट (g) रद्द भयो ("fällt ... aus"), त्यसैले बिहीबार रिजनल रेल चढेर घुम्न जान्छन् (e)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Freitag',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Stadtfest im Park besuchen' },
                  { key: 'b', label: 'b', text: 'Im Einkaufszentrum Geschenke kaufen' },
                  { key: 'c', label: 'c', text: 'Eine Stadtrundfahrt mit dem Bus machen' },
                  { key: 'd', label: 'd', text: 'Mit Leihfahrrädern am Fluss fahren' },
                  { key: 'e', label: 'e', text: 'Einen Ausflug mit der Regionalbahn machen' },
                  { key: 'f', label: 'f', text: 'Ins Verkehrsmuseum gehen' },
                  { key: 'g', label: 'g', text: 'Auf dem Nachtmarkt essen' },
                  { key: 'h', label: 'h', text: 'Eine Bootsfahrt machen' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Bestätigung nach Rückfrage',
                  en: 'Confirmed earlier postponed plan',
                  ne: 'पहिले सारेको काम पक्का भएको',
                },
                evidence: 'Genau, am Freitag shoppen wir in der Marktpassage!',
                explain: {
                  en: 'Both confirm Friday is for shopping for family gifts at the shopping center (b).',
                  ne: 'दुवैले शुक्रबार सपिङ सेन्टरमा परिवारका लागि उपहार किन्ने (b) कुरा पक्का गर्छन्।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Samstag',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Stadtfest im Park besuchen' },
                  { key: 'b', label: 'b', text: 'Im Einkaufszentrum Geschenke kaufen' },
                  { key: 'c', label: 'c', text: 'Eine Stadtrundfahrt mit dem Bus machen' },
                  { key: 'd', label: 'd', text: 'Mit Leihfahrrädern am Fluss fahren' },
                  { key: 'e', label: 'e', text: 'Einen Ausflug mit der Regionalbahn machen' },
                  { key: 'f', label: 'f', text: 'Ins Verkehrsmuseum gehen' },
                  { key: 'g', label: 'g', text: 'Auf dem Nachtmarkt essen' },
                  { key: 'h', label: 'h', text: 'Eine Bootsfahrt machen' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Schluss-Info im letzten Satz',
                  en: 'Final-line confirmation',
                  ne: 'अन्तिम वाक्यको पक्का जानकारी',
                },
                evidence: 'Und am Samstag gibt es dann zum Abschluss das große Stadtfest im Park mit Live-Musik.',
                explain: {
                  en: 'To wrap up the week on Saturday, they go to the big city festival in the park (a).',
                  ne: 'हप्ताको अन्त्यमा शनिबार उनीहरू पार्कमा हुने ठूलो सिटी फेस्टिवल (a) मा जान्छन्।',
                },
              },
            ],
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 3 · Fünf Einzelgespräche (1×, Aufgaben 11–15)
      // ────────────────────────────────────────────────────────────────────────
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
                speaker: 'Lukas',
                gender: 'male',
                de: 'Mara, heute Abend um acht fängt das Konzert am Marktplatz an. Sollen wir mit dem Auto fahren?',
                marks: [
                  ['mit dem Auto fahren', 'trap'],
                ],
              },
              {
                speaker: 'Mara',
                gender: 'female',
                de: 'Bloß nicht! Im Zentrum finden wir abends nie einen Parkplatz, und die Parkhäuser sind total teuer. Vielleicht lieber mit dem Bus Linie 12?',
                marks: [
                  ['nie einen Parkplatz', 'clue'],
                  ['mit dem Bus Linie 12', 'trap'],
                ],
              },
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Hm, der Bus fährt abends nur noch alle dreißig Minuten. Schau mal, die S-Bahn fährt alle zehn Minuten direkt bis zum Marktplatz!',
                marks: [
                  ['Bus fährt abends nur noch alle dreißig Minuten', 'clue'],
                  ['die S-Bahn fährt alle zehn Minuten direkt bis zum Marktplatz', 'answer'],
                ],
              },
              {
                speaker: 'Mara',
                gender: 'female',
                de: 'Perfekt, dann nehmen wir die S-Bahn! Ich hole dich um halb acht ab.',
                marks: [
                  ['dann nehmen wir die S-Bahn!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wie fahren Lukas und Mara heute Abend zum Konzert?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit dem Auto.' },
                  { key: 'b', label: 'b', text: 'Mit dem Bus.' },
                  { key: 'c', label: 'c', text: 'Mit der S-Bahn.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Späte-Wende-Falle (Alle 3 genannt)',
                  en: 'Late decision trap (all 3 spoken)',
                  ne: 'अन्तिम निर्णयको जाल (तीनवटै बोलिने)',
                },
                evidence: 'Perfekt, dann nehmen wir die S-Bahn!',
                explain: {
                  en: 'They reject the car (expensive parking) and the bus (only every 30 minutes at night), and agree at the end to take the S-Bahn (c).',
                  ne: 'पार्किङ महँगो भएकाले गाडी र राति ढिलो चल्ने भएकाले बस अस्वीकार गर्छन्। अन्त्यमा S-Bahn चढ्ने पक्का गर्छन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Guten Tag! Ich möchte für morgen gern ein E-Bike ausleihen. Haben Sie noch eins frei?',
                marks: [
                  ['ein E-Bike ausleihen', 'trap'],
                ],
              },
              {
                speaker: 'Mitarbeiter',
                gender: 'male',
                de: 'Tut mir leid, für Samstag sind leider schon alle E-Bikes reserviert. Möchten Sie vielleicht ein sportliches Mountainbike?',
                marks: [
                  ['schon alle E-Bikes reserviert', 'clue'],
                  ['sportliches Mountainbike', 'trap'],
                ],
              },
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Hm, ich fahre eigentlich nur auf flachen Wegen durch den Park und möchte meinen Rucksack gut abstellen.',
                marks: [
                  ['nur auf flachen Wegen durch den Park', 'clue'],
                ],
              },
              {
                speaker: 'Mitarbeiter',
                gender: 'male',
                de: 'Dann passt unser bequemes Stadtrad mit großem Korb vorne ideal für Sie!',
                marks: [
                  ['bequemes Stadtrad mit großem Korb', 'answer'],
                ],
              },
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Super, genau das nehme ich!',
                marks: [
                  ['genau das nehme ich!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Welches Fahrrad mietet die Kundin für Samstag?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Stadtrad.' },
                  { key: 'b', label: 'b', text: 'Ein E-Bike.' },
                  { key: 'c', label: 'c', text: 'Ein Mountainbike.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausgebucht- & Alternativen-Falle',
                  en: 'Sold-out wish & final pick trap',
                  ne: 'बुक भइसकेको विकल्प र अन्तिम रोजाइको जाल',
                },
                evidence: 'Dann passt unser bequemes Stadtrad mit großem Korb vorne ideal für Sie! – Super, genau das nehme ich!',
                explain: {
                  en: 'All e-bikes are already booked and she does not need a mountain bike for flat park paths. She rents the city bike with a basket (a).',
                  ne: 'सबै ई-बाइक बुक भइसके र समथर पार्कको बाटोमा माउन्टेनबाइक चाहिँदैन। उनले टोकरी भएको सिटी साइकल ("Stadtrad") छानिन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Clara',
                gender: 'female',
                de: 'Lakshmi, ich bin ganz müde vom Einkaufen! Wollen wir unten im Erdgeschoss bei der Bäckerei schnell einen Kaffee trinken?',
                marks: [
                  ['im Erdgeschoss bei der Bäckerei', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Da habe ich gerade geschaut – alle Tische sind besetzt und es ist total laut. Was meinst du zum Eiscafé im ersten Stock?',
                marks: [
                  ['alle Tische sind besetzt', 'clue'],
                  ['Eiscafé im ersten Stock', 'trap'],
                ],
              },
              {
                speaker: 'Clara',
                gender: 'female',
                de: 'Für Eis ist es mir heute zu kühl, ehrlich gesagt. Aber ganz oben im zweiten Stock gibt es doch das kleine Café neben der Buchhandlung!',
                marks: [
                  ['Für Eis ist es mir heute zu kühl', 'clue'],
                  ['im zweiten Stock gibt es doch das kleine Café neben der Buchhandlung', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh ja, da ist es schön ruhig! Komm, nehmen wir die Rolltreppe in den zweiten Stock.',
                marks: [
                  ['in den zweiten Stock', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Wo möchten Lakshmi und Clara Kaffee trinken?',
                options: [
                  { key: 'a', label: 'a', text: 'Im Erdgeschoss.' },
                  { key: 'b', label: 'b', text: 'Im 2. Stock.' },
                  { key: 'c', label: 'c', text: 'Im 1. Stock.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Etagen-Verwechslungs-Falle',
                  en: 'Floor-elimination trap',
                  ne: 'तला छान्ने जाल',
                },
                evidence: 'Komm, nehmen wir die Rolltreppe in den zweiten Stock.',
                explain: {
                  en: 'The ground-floor bakery is full and loud, and it is too chilly for the 1st-floor ice cream café. They head up to the quiet café on the 2nd floor (b).',
                  ne: 'भुइँतलाको बेकरी भरिभराउ र हल्ला छ, पहिलो तलामा आइसक्रिम खान अलि चिसो भयो। अन्त्यमा उनीहरू दोस्रो तलाको शान्त क्याफेमा जान्छन् (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Herr Kaya',
                gender: 'male',
                de: 'Guten Morgen, Frau Beck! Sie stehen auch am Automaten? Ich kaufe heute schnell eine Tageskarte, weil es regnet und ich mein Fahrrad zu Hause lasse.',
                marks: [
                  ['eine Tageskarte', 'trap'],
                ],
              },
              {
                speaker: 'Frau Beck',
                gender: 'female',
                de: 'Es soll aber die ganze Woche regnen! Da ist eine Wochenkarte doch günstiger als fünf einzelne Tageskarten.',
                marks: [
                  ['eine Wochenkarte', 'trap'],
                ],
              },
              {
                speaker: 'Herr Kaya',
                gender: 'male',
                de: 'Stimmt eigentlich! Warten Sie mal – ich fahre diesen Monat auch oft abends zum Kurs und am Wochenende zu meiner Schwester. Was kostet denn die Monatskarte?',
                marks: [
                  ['Was kostet denn die Monatskarte?', 'clue'],
                ],
              },
              {
                speaker: 'Frau Beck',
                gender: 'female',
                de: 'Schauen Sie hier am Display: Die Monatskarte kostet nur 49 Euro für alle Busse und S-Bahnen.',
                marks: [
                  ['Monatskarte kostet nur 49 Euro', 'clue'],
                ],
              },
              {
                speaker: 'Herr Kaya',
                gender: 'male',
                de: 'Echt so günstig? Dann drücke ich jetzt direkt auf die Monatskarte – vielen Dank für den Tipp!',
                marks: [
                  ['drücke ich jetzt direkt auf die Monatskarte', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Welche Fahrkarte kauft Herr Kaya am Automaten?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine Monatskarte.' },
                  { key: 'b', label: 'b', text: 'Eine Tageskarte.' },
                  { key: 'c', label: 'c', text: 'Eine Wochenkarte.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ticket-Wechsel-Falle (1 Tag → 1 Woche → 1 Monat)',
                  en: 'Ticket-upgrade pivot trap',
                  ne: 'टिकट परिवर्तन हुने जाल',
                },
                evidence: 'Dann drücke ich jetzt direkt auf die Monatskarte – vielen Dank für den Tipp!',
                explain: {
                  en: 'He starts wanting a day pass, considers a weekly pass, and finally buys the 49-euro monthly pass ("Monatskarte") at the very end (a).',
                  ne: 'सुरुमा एक दिने टिकट, अनि हप्ते टिकट सोच्दै अन्त्यमा ४९ युरोको मासिक टिकट ("Monatskarte") किन्ने पक्का गर्छन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Frau Wolf',
                gender: 'female',
                de: 'Hallo Herr Demir! Haben Sie schon den neuen Aushang hier am Brett gelesen? Am Donnerstag wird bei uns das Wasser abgestellt!',
                marks: [
                  ['Am Donnerstag wird bei uns das Wasser abgestellt', 'trap'],
                ],
              },
              {
                speaker: 'Herr Demir',
                gender: 'male',
                de: 'Moment, lassen Sie mich mal genau schauen … Nein, Frau Wolf, am Donnerstag wird nur der Aufzug repariert, da müssen wir die Treppe nehmen.',
                marks: [
                  ['am Donnerstag wird nur der Aufzug repariert', 'trap'],
                ],
              },
              {
                speaker: 'Frau Wolf',
                gender: 'female',
                de: 'Ach so! Und wann haben wir dann kein Wasser? Am Samstag?',
                marks: [
                  ['Am Samstag?', 'trap'],
                ],
              },
              {
                speaker: 'Herr Demir',
                gender: 'male',
                de: 'Nein, am Samstag wird bloß der Müllraum gereinigt. Hier in der Mitte steht es: Das Wasser ist am Freitag von neun bis elf Uhr abgestellt.',
                marks: [
                  ['am Samstag wird bloß der Müllraum gereinigt', 'trap'],
                  ['Das Wasser ist am Freitag von neun bis elf Uhr abgestellt.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wann gibt es im Haus kein Wasser?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Donnerstag.' },
                  { key: 'b', label: 'b', text: 'Am Samstag.' },
                  { key: 'c', label: 'c', text: 'Am Freitag.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Wochentag-Korrektur-Falle',
                  en: 'Wrong-day correction trap',
                  ne: 'गलत बार सच्याइने जाल',
                },
                evidence: 'Das Wasser ist am Freitag von neun bis elf Uhr abgestellt.',
                explain: {
                  en: 'Thursday is the elevator repair and Saturday is trash-room cleaning. Herr Demir corrects Frau Wolf: water is shut off on Friday from 9 to 11 (c).',
                  ne: 'बिहीबार लिफ्ट मर्मत र शनिबार फोहोर कोठा सफाइ मात्र हो। हेर देमिरले शुक्रबार बिहान ९ देखि ११ बजेसम्म पानी बन्द हुने स्पष्ट पार्छन् (c)।',
                },
              },
            ],
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 4 · Radiointerview (2×, Aufgaben 16–20)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Radiointerview',
        plays: 2,
        preReadSec: 45,
        directionsDe:
          'Sie hören ein Radiointerview mit Miriam Sommer über die Leihfahrräder „StadtRad“. Sie hören den Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 20 richtig oder falsch sind. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Miriam Sommer arbeitet seit drei Jahren für das Projekt „StadtRad“.',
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
                de: 'Willkommen bei Radio Stadtleben! Überall in unserer Stadt stehen die grünen Leihfahrräder von „StadtRad“. Bei mir im Studio ist heute Miriam Sommer. Frau Sommer, Sie arbeiten seit drei Jahren für das Projekt. Wie funktioniert das Ausleihen eigentlich genau? Muss ich zuerst in Ihr Büro am Hauptbahnhof kommen?',
                marks: [
                  ['seit drei Jahren für das Projekt', 'clue'],
                  ['zuerst in Ihr Büro am Hauptbahnhof kommen', 'trap'],
                ],
              },
              {
                speaker: 'Miriam Sommer',
                gender: 'female',
                de: 'Hallo zusammen! Nein, das ist gar nicht nötig. Wir haben zwar ein kleines Servicebüro am Hauptbahnhof, aber fast alle melden sich einfach direkt in unserer App auf dem Handy an. Das dauert zwei Minuten, und danach kann man sofort ein Fahrrad per Code öffnen.',
                marks: [
                  ['gar nicht nötig', 'answer'],
                  ['zwar ein kleines Servicebüro am Hauptbahnhof', 'trap'],
                  ['direkt in unserer App auf dem Handy an', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Das klingt wirklich leicht! Und wie viel kostet eine Fahrt durch die Stadt?',
                marks: [
                  ['wie viel kostet eine Fahrt', 'clue'],
                ],
              },
              {
                speaker: 'Miriam Sommer',
                gender: 'female',
                de: 'Unsere Preise sind sehr fair: Die erste halbe Stunde ist für alle angemeldeten Kundinnen und Kunden komplett kostenlos. Erst ab der einunddreißigsten Minute zahlt man einen Euro pro weitere halbe Stunde. Für kurze Wege zur S-Bahn oder zum Einkaufen zahlen viele also gar nichts.',
                marks: [
                  ['Die erste halbe Stunde ist für alle angemeldeten Kundinnen und Kunden komplett kostenlos.', 'answer'],
                  ['einen Euro pro weitere halbe Stunde', 'trap'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wer nutzt die grünen Räder denn am meisten – eher Touristen oder die Menschen, die hier wohnen?',
                marks: [
                  ['Wer nutzt die grünen Räder denn am meisten', 'clue'],
                ],
              },
              {
                speaker: 'Miriam Sommer',
                gender: 'female',
                de: 'Das hängt ganz vom Tag ab! Von Montag bis Freitag fahren vor allem Berufspendler damit – morgens vom Bahnhof ins Büro und abends wieder zurück. Am Samstag und Sonntag dagegen sehen wir fast nur Familien, Freundesgruppen und Touristen, die zu Parks oder Stadtfesten radeln.',
                marks: [
                  ['Von Montag bis Freitag fahren vor allem Berufspendler damit', 'trap'],
                  ['Am Samstag und Sonntag dagegen sehen wir fast nur Familien, Freundesgruppen und Touristen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Und was mache ich nach der Fahrt? Muss ich das Fahrrad wieder genau an dieselbe Station zurückbringen?',
                marks: [
                  ['genau an dieselbe Station zurückbringen', 'trap'],
                ],
              },
              {
                speaker: 'Miriam Sommer',
                gender: 'female',
                de: 'Nein, genau das ist unser größter Vorteil! Wir haben inzwischen sechzig Stationen in allen Stadtteilen. Sie holen das Rad zum Beispiel am Rathaus ab und stellen es später einfach an irgendeiner anderen Station wieder ab – zum Beispiel am Park oder am Einkaufszentrum.',
                marks: [
                  ['sechzig Stationen in allen Stadtteilen', 'clue'],
                  ['einfach an irgendeiner anderen Station wieder ab', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Noch eine letzte Frage zum Winter: Wenn es kalt ist und schneit, räumen Sie dann alle Fahrräder aus der Stadt weg?',
                marks: [
                  ['räumen Sie dann alle Fahrräder aus der Stadt weg', 'trap'],
                ],
              },
              {
                speaker: 'Miriam Sommer',
                gender: 'female',
                de: 'Viele glauben das, aber nein! Nur kaputte Räder kommen kurz in unsere Werkstatt. Alle sechzig Stationen bleiben das ganze Jahr über offen, auch im Dezember und Januar – schließlich müssen die Leute ja auch im Winter zur Arbeit und zur S-Bahn kommen.',
                marks: [
                  ['Nur kaputte Räder kommen kurz in unsere Werkstatt.', 'trap'],
                  ['Alle sechzig Stationen bleiben das ganze Jahr über offen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Um ein Stadtrad zu mieten, muss man zuerst ins Büro am Hauptbahnhof gehen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Modalverb-Falle („muss“ vs. „gar nicht nötig“)',
                  en: 'Must vs. not-needed trap',
                  ne: '"गर्नैपर्छ" बनाम "चाहिँदैन" को जाल',
                },
                evidence: 'Nein, das ist gar nicht nötig. Wir haben zwar ein kleines Servicebüro am Hauptbahnhof, aber fast alle melden sich einfach direkt in unserer App auf dem Handy an.',
                explain: {
                  en: 'They do have a small office at the station, but Miriam clearly says going there is not needed ("gar nicht nötig") because you register in the app.',
                  ne: 'स्टेसनमा सानो अफिस भए पनि त्यहाँ जानु पर्दैन ("gar nicht nötig"), सिधै मोबाइल एपबाट दर्ता गर्न मिल्छ। त्यसैले उत्तर Falsch हो।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Die ersten dreißig Minuten einer Fahrt kosten nichts.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Synonym-Paar („halbe Stunde“ = „30 Minuten“)',
                  en: 'Time & free synonym match',
                  ne: 'समानार्थी मिलान (आधा घण्टा = ३० मिनेट)',
                },
                evidence: 'Die erste halbe Stunde ist für alle angemeldeten Kundinnen und Kunden komplett kostenlos.',
                explain: {
                  en: '"Die erste halbe Stunde" equals 30 minutes, and "komplett kostenlos" means it costs nothing. The 1-euro fee starts only at minute 31.',
                  ne: '"Die erste halbe Stunde" भनेको पहिलो ३० मिनेट हो र "komplett kostenlos" भनेको निःशुल्क हो। १ युरो त ३१ औँ मिनेटपछि मात्र लाग्छ। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Am Wochenende fahren vor allem Berufspendler mit den Leihrädern.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Tages-Vertauschung (Wochentag vs. Wochenende)',
                  en: 'Weekday vs. weekend group swap',
                  ne: 'कामका दिन र शनिबार–आइतबार साटिने जाल',
                },
                evidence: 'Von Montag bis Freitag fahren vor allem Berufspendler damit … Am Samstag und Sonntag dagegen sehen wir fast nur Familien, Freundesgruppen und Touristen',
                explain: {
                  en: 'Commuters ("Berufspendler") use the bikes Monday to Friday. On Saturday and Sunday it is mostly families, groups of friends, and tourists.',
                  ne: 'काममा जाने मान्छे ("Berufspendler") सोमबारदेखि शुक्रबारसम्म चलाउँछन्। शनिबार र आइतबार त परिवार, साथी र घुम्न आउने मान्छेले चलाउँछन्। त्यसैले Falsch हुन्छ।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Man darf das Fahrrad an jeder beliebigen Station in der Stadt abgeben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Paraphrase („irgendeiner anderen Station“)',
                  en: 'Any-station return paraphrase',
                  ne: 'कुनै पनि स्टेसनमा राख्न मिल्ने समानार्थी',
                },
                evidence: 'Sie holen das Rad zum Beispiel am Rathaus ab und stellen es später einfach an irgendeiner anderen Station wieder ab',
                explain: {
                  en: 'You do not have to return the bike to the same station — you can drop it off at any of the 60 stations across town.',
                  ne: 'साइकल लिएकै ठाउँमा फर्काउनु पर्दैन, सहरका ६० मध्ये जुनसुकै स्टेसनमा राख्न मिल्छ। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Im Winter werden alle Leihfahrräder aus der Stadt weggeräumt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Absolut-Wort („alle“ vs. „nur kaputte“)',
                  en: 'Extreme word trap ("all" vs. "only broken")',
                  ne: '"सबै" बनाम "बिग्रेका मात्र" को जाल',
                },
                evidence: 'Viele glauben das, aber nein! Nur kaputte Räder kommen kurz in unsere Werkstatt. Alle sechzig Stationen bleiben das ganze Jahr über offen',
                explain: {
                  en: 'Miriam rejects the host’s guess ("aber nein!"). Only broken bikes go to the workshop briefly; all 60 stations stay open all year.',
                  ne: 'मिरियमले प्रस्तोताको अनुमान सिधै अस्वीकार गर्छिन् ("aber nein!")। बिग्रेका साइकल मात्र मर्मतमा जान्छन्, सबै ६० स्टेसन वर्षभरि खुलै रहन्छन्। त्यसैले Falsch हो।',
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
      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 1 · Medientext / Blog (ca. 8 min, Aufgaben 1–5)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Medientext / Blog',
        suggestedMin: 8,
        directionsDe:
          'Lesen Sie den Blog-Text und die Aufgaben 1 bis 5. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange wohnt Lakshmi schon in Leipzig?',
          options: [
            { key: 'a', label: 'a', text: 'Seit zwei Wochen.' },
            { key: 'b', label: 'b', text: 'Seit einem halben Jahr.' },
            { key: 'c', label: 'c', text: 'Seit zwei Jahren.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Unterwegs ohne Auto – mein erster Sommer in der Stadt',
            subhead: 'Stadtblog „Mobil & Nah“ · von Lakshmi Shrestha · 14. Juli',
            paragraphs: [
              {
                de: 'Ich bin Lakshmi, 20 Jahre alt, komme aus Kathmandu und wohne seit einem halben Jahr zum Lernen in Leipzig. Am Anfang dachte ich, ich fahre jeden Tag mit dem Bus zur Sprachschule, weil ich die Straßen noch nicht kannte. Nach zwei Wochen habe ich aber auf einem Fahrradmarkt im Park ein gutes gebrauchtes Fahrrad für 85 Euro gefunden – viel günstiger als im normalen Geschäft!',
                marks: [
                  ['seit einem halben Jahr', 'clue'],
                  ['auf einem Fahrradmarkt im Park ein gutes gebrauchtes Fahrrad für 85 Euro gefunden', 'answer'],
                  ['im normalen Geschäft', 'trap'],
                ],
              },
              {
                de: 'Mein täglicher Weg zur Schule dauert mit dem Rad nur fünfzehn Minuten am grünen Fluss entlang. Nur wenn es morgens stark regnet oder sehr windig ist, lasse ich mein Fahrrad im Hof stehen. Dann nehme ich einfach die S-Bahn Linie S3, denn die Haltestelle ist bloß drei Minuten zu Fuß von meiner Wohnung entfernt.',
                marks: [
                  ['wenn es morgens stark regnet oder sehr windig ist', 'answer'],
                  ['nehme ich einfach die S-Bahn Linie S3', 'answer'],
                  ['drei Minuten zu Fuß', 'clue'],
                ],
              },
              {
                de: 'Am letzten Samstag war ich mit zwei Kursfreundinnen auf dem großen Sommer-Straßenfest im Westen der Stadt. Weil die ganze Hauptstraße für den Verkehr gesperrt war, hielt unsere Straßenbahn schon zwei Stationen früher und wir mussten die letzten zehn Minuten zu Fuß laufen. Dafür hat es sich total gelohnt: Der Eintritt war kostenlos, es gab Musik aus vielen Ländern und wir konnten sogar elektrische Lastenräder gratis testen.',
                marks: [
                  ['Weil die ganze Hauptstraße für den Verkehr gesperrt war', 'answer'],
                  ['hielt unsere Straßenbahn schon zwei Stationen früher', 'clue'],
                  ['Der Eintritt war kostenlos', 'trap'],
                ],
              },
              {
                de: 'Am meisten überrascht hat mich das Nachtbus-Netz hier. In den ersten Monaten bin ich abends immer schon vor elf Uhr nach Hause gegangen, weil ich dachte, nach Mitternacht fahren gar keine Busse mehr. Erst letzte Woche hat mir meine Nachbarin in der Verkehrs-App gezeigt, dass am Freitag und Samstag die ganze Nacht lang jede halbe Stunde Nachtbusse fahren.',
                marks: [
                  ['weil ich dachte, nach Mitternacht fahren gar keine Busse mehr', 'clue'],
                  ['dass am Freitag und Samstag die ganze Nacht lang jede halbe Stunde Nachtbusse fahren', 'answer'],
                ],
              },
              {
                de: 'Nächsten Monat möchte ich am Sonntag mit dem Fahrrad und dem Regionalzug an den großen See außerhalb der Stadt fahren. Einen wichtigen Tipp habe ich schon von meinem Lehrer bekommen: Im Regionalzug braucht man für das Fahrrad eine kleine extra Fahrradkarte, und man steigt am besten dort ein, wo das weiße Fahrradsymbol an der Tür klebt.',
                marks: [
                  ['am Sonntag', 'trap'],
                  ['braucht man für das Fahrrad eine kleine extra Fahrradkarte', 'answer'],
                  ['das weiße Fahrradsymbol an der Tür', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Woher hat Lakshmi ihr Fahrrad?',
            options: [
              { key: 'a', label: 'a', text: 'Sie hat es neu in einem Geschäft gekauft.' },
              { key: 'b', label: 'b', text: 'Sie hat es günstig auf einem Markt gekauft.' },
              { key: 'c', label: 'c', text: 'Sie hat es von ihrer Nachbarin geliehen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Vergleichs-Falle („günstiger als im Geschäft“)',
              en: 'Comparison distractor trap',
              ne: 'तुलनाको शब्दबाट झुक्किने जाल',
            },
            evidence: 'habe ich aber auf einem Fahrradmarkt im Park ein gutes gebrauchtes Fahrrad für 85 Euro gefunden – viel günstiger als im normalen Geschäft!',
            explain: {
              en: 'She bought a second-hand bike at a bike market in the park for 85 euros (b), NOT new in a regular shop ("Geschäft" is only used for comparison).',
              ne: 'उनले पार्कको साइकल बजारमा ८५ युरोमा सेकेन्ड-ह्यान्ड साइकल किनिन् (b)। पसल ("Geschäft") त तुलना गर्न मात्र आएको हो।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Wann fährt Lakshmi mit der S-Bahn statt mit dem Fahrrad?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn das Wetter sehr schlecht ist.' },
              { key: 'b', label: 'b', text: 'Wenn sie morgens spät dran ist.' },
              { key: 'c', label: 'c', text: 'Wenn ihr Fahrrad in der Werkstatt ist.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Oberbegriff-Paraphrase (Regen/Wind = schlechtes Wetter)',
              en: 'Weather category paraphrase',
              ne: 'समानार्थी रूप (पानी/हावा = खराब मौसम)',
            },
            evidence: 'Nur wenn es morgens stark regnet oder sehr windig ist, lasse ich mein Fahrrad im Hof stehen. Dann nehme ich einfach die S-Bahn Linie S3',
            explain: {
              en: '"Stark regnet oder sehr windig ist" means very bad weather (a). Running late or bike repairs are never mentioned.',
              ne: '"stark regnet oder sehr windig ist" भन्नु नै मौसम धेरै खराब हुनु (a) हो। ढिलो उठ्ने वा मर्मतको कुरा पाठमा छैन।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Warum mussten Lakshmi und ihre Freundinnen beim Straßenfest das letzte Stück laufen?',
            options: [
              { key: 'a', label: 'a', text: 'Weil die Straßenbahn kaputt war.' },
              { key: 'b', label: 'b', text: 'Weil die Hauptstraße gesperrt war.' },
              { key: 'c', label: 'c', text: 'Weil sie zu früh ausgestiegen sind.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ursachen-Falle („Weil … gesperrt war“)',
              en: 'Direct cause clause check',
              ne: 'स्पष्ट कारण चिन्ने जाँच',
            },
            evidence: 'Weil die ganze Hauptstraße für den Verkehr gesperrt war, hielt unsere Straßenbahn schon zwei Stationen früher und wir mussten die letzten zehn Minuten zu Fuß laufen.',
            explain: {
              en: 'The tram stopped two stations early because the whole main street was closed to traffic ("für den Verkehr gesperrt") for the festival (b).',
              ne: 'मुख्य सडक यातायातका लागि बन्द ("gesperrt") भएकाले ट्राम दुई स्टेसनअगाडि नै रोकियो र उनीहरू हिँडेर गए (b)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Was wusste Lakshmi am Anfang noch nicht?',
            options: [
              { key: 'a', label: 'a', text: 'Dass die S-Bahn nah bei ihrer Wohnung hält.' },
              { key: 'b', label: 'b', text: 'Dass man das Sommerfest gratis besuchen kann.' },
              { key: 'c', label: 'c', text: 'Dass am Wochenende die ganze Nacht Busse fahren.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Vorher-vs.-Jetzt-Falle („dachte“ vs. „gezeigt“)',
              en: 'Old belief vs. new discovery trap',
              ne: 'पहिलेको सोच र नयाँ जानकारीको जाल',
            },
            evidence: 'weil ich dachte, nach Mitternacht fahren gar keine Busse mehr. Erst letzte Woche hat mir meine Nachbarin in der Verkehrs-App gezeigt, dass am Freitag und Samstag die ganze Nacht lang jede halbe Stunde Nachtbusse fahren.',
            explain: {
              en: 'At first she went home before 11 p.m. because she did not know night buses run every half hour all night on Fridays and Saturdays (c).',
              ne: 'सुरुमा मध्यरातपछि बस चल्दैन भन्ने उनलाई लागेको थियो; पछि छिमेकीले शुक्रबार–शनिबार रातभरि नाइट बस चल्छ भनेर देखाइन् (c)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Worauf muss man achten, wenn man ein Fahrrad im Regionalzug mitnimmt?',
            options: [
              { key: 'a', label: 'a', text: 'Man darf nur sonntags ein Fahrrad mitnehmen.' },
              { key: 'b', label: 'b', text: 'Man braucht eine extra Fahrkarte für das Fahrrad.' },
              { key: 'c', label: 'c', text: 'Man muss das Fahrrad eine Woche vorher anmelden.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Wort-Falle („am Sonntag“ = ihr Ausflugstag)',
              en: 'Personal day vs. general rule trap',
              ne: 'आफ्नो दिनलाई नियम ठान्ने जाल',
            },
            evidence: 'Im Regionalzug braucht man für das Fahrrad eine kleine extra Fahrradkarte',
            explain: {
              en: 'Sunday is just the day Lakshmi plans her trip, not a rule. Her teacher’s tip is that you need a small extra ticket for the bike ("extra Fahrradkarte") (b).',
              ne: 'आइतबार त लक्ष्मी घुम्न जाने दिन मात्र हो, नियम होइन। रिजनल रेलमा साइकल लैजाँदा छुट्टै सानो टिकट ("extra Fahrradkarte") चाहिन्छ (b)।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 2 · Informationstafel (ca. 7 min, Aufgaben 6–10)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Informationstafel',
        suggestedMin: 7,
        directionsDe:
          'Lesen Sie die Informationstafel im Einkaufszentrum „Marktpassage“ und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Sie möchten eine neue Brille kaufen. Wohin gehen Sie?',
          options: [
            { key: 'a', label: 'a', text: 'Ins Erdgeschoss.' },
            { key: 'b', label: 'b', text: 'In den 1. Stock.' },
            { key: 'c', label: 'c', text: 'In den 2. Stock.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Einkaufszentrum „Marktpassage“ · Wegweiser & Service',
            subhead: 'Öffnungszeiten: Mo–Sa 9:00–20:00 Uhr · Cafés & Bäckerei ab 8:00 Uhr · Sonntag geschlossen',
            paragraphs: [
              {
                de: 'Untergeschoss (UG): Großer Supermarkt, Drogerie, Apotheke (Mo–Sa bis 20:00 Uhr), Schließfächer für Taschen und Koffer (1 Euro Pfand), direkter Zugang zur S-Bahn-Station „Marktplatz“ und zum kostenlosen Fahrradparkhaus (200 Stellplätze).',
                marks: [
                  ['Schließfächer für Taschen und Koffer', 'clue'],
                  ['kostenlosen Fahrradparkhaus', 'trap'],
                ],
              },
              {
                de: 'Erdgeschoss (EG): Information & Fundbüro, Bäckerei „Korn & Glück“ (ab 8:00 Uhr), Optiker (Brillen & Kontaktlinsen), Blumenladen, Geldautomat und Ticket-Schalter für Bus, S-Bahn und Stadtevents (Mo–Fr 9:00–18:00 Uhr, Sa 10:00–14:00 Uhr).',
                marks: [
                  ['Optiker (Brillen & Kontaktlinsen)', 'clue'],
                  ['Ticket-Schalter für Bus, S-Bahn und Stadtevents (Mo–Fr 9:00–18:00 Uhr, Sa 10:00–14:00 Uhr)', 'answer'],
                ],
              },
              {
                de: '1. Stock: Kleidung für Damen, Herren und Kinder, Schuhgeschäft, Sport- und Fahrradabteilung (Helme, Schlösser, Regenjacken – Achtung: keine Fahrrad-Reparaturen!), Wickelraum und Kundentoiletten.',
                marks: [
                  ['Sport- und Fahrradabteilung', 'trap'],
                  ['keine Fahrrad-Reparaturen!', 'answer'],
                ],
              },
              {
                de: '2. Stock: Buchhandlung mit ruhiger Leseecke, Elektronik-Markt (Handys, Laptops, Kopfhörer), Fotostudio (Passfotos sofort zum Mitnehmen, ohne Termin), Reisebüro und Änderungsschneiderei.',
                marks: [
                  ['Fotostudio (Passfotos sofort zum Mitnehmen, ohne Termin)', 'answer'],
                ],
              },
              {
                de: '3. Stock: Gastronomie-Bereich „Stadtküche“ (warme asiatische, italienische und vegetarische Gerichte, geöffnet bis 21:00 Uhr), Eiscafé, Kinderspielplatz (für Kinder von 3 bis 8 Jahren, kostenlos mit Aufsicht) und Dachterrasse.',
                marks: [
                  ['Gastronomie-Bereich „Stadtküche“ (warme asiatische, italienische und vegetarische Gerichte, geöffnet bis 21:00 Uhr)', 'answer'],
                ],
              },
              {
                de: 'Parkhaus & Hausregeln: Einfahrt über die Gartenstraße. Erste Stunde mit Einkaufsbon ab 15 Euro kostenlos, danach 1,50 Euro pro Stunde. Hunde sind in der Passage an der Leine erlaubt, außer im Supermarkt und im 3. Stock (Gastronomie).',
                marks: [
                  ['Hunde sind in der Passage an der Leine erlaubt, außer im Supermarkt und im 3. Stock (Gastronomie).', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie möchten am Samstag um 16 Uhr am Schalter eine Monatskarte für die S-Bahn kaufen. Was stimmt?',
            options: [
              { key: 'a', label: 'a', text: 'Sie kaufen das Ticket im Erdgeschoss am Schalter.' },
              { key: 'b', label: 'b', text: 'Der Ticket-Schalter ist am Samstagnachmittag schon zu.' },
              { key: 'c', label: 'c', text: 'Die ganze Marktpassage schließt samstags um 14 Uhr.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Sonder-Öffnungszeiten in Klammern',
              en: 'Special counter hours in brackets trap',
              ne: 'कोष्ठकभित्रको फरक समयको जाल',
            },
            evidence: 'Ticket-Schalter für Bus, S-Bahn und Stadtevents (Mo–Fr 9:00–18:00 Uhr, Sa 10:00–14:00 Uhr).',
            explain: {
              en: 'The mall stays open until 20:00, but the ticket counter on the ground floor closes at 14:00 on Saturdays ("Sa 10:00–14:00 Uhr"), so at 16:00 it is already closed (b).',
              ne: 'सपिङ सेन्टर २० बजेसम्म खुले पनि टिकट काउन्टर शनिबार दिउँसो १४ बजे नै बन्द हुन्छ। त्यसैले १६ बजे जाँदा काउन्टर बन्द भइसकेको हुन्छ (b)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Ihr Fahrrad hat einen kaputten Reifen und Sie brauchen eine Reparatur. Wo hilft man Ihnen?',
            options: [
              { key: 'a', label: 'a', text: 'Im 1. Stock in der Fahrradabteilung.' },
              { key: 'b', label: 'b', text: 'Im Untergeschoss beim Fahrradparkhaus.' },
              { key: 'c', label: 'c', text: 'In der Marktpassage gibt es keine Fahrrad-Reparatur.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Wort-Falle („Fahrradabteilung“ + „keine Reparaturen“)',
              en: 'Keyword trap with negation inside brackets',
              ne: '"Fahrrad" शब्द र कोष्ठकको नकार जाल',
            },
            evidence: 'Sport- und Fahrradabteilung (Helme, Schlösser, Regenjacken – Achtung: keine Fahrrad-Reparaturen!)',
            explain: {
              en: 'The 1st-floor bike department only sells gear and clearly warns "keine Fahrrad-Reparaturen!", and the basement only has bike parking. So repairs are not offered here (c).',
              ne: 'पहिलो तलाको साइकल विभागले हेल्मेट/ताला मात्र बेच्छ र "keine Fahrrad-Reparaturen!" भनी स्पष्ट लेखेको छ; बेस्मेन्टमा पार्किङ मात्र छ। त्यसैले (c) सही छ।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Sie brauchen heute schnell neue Passfotos für Ihren Ausweis. Wohin gehen Sie?',
            options: [
              { key: 'a', label: 'a', text: 'In den 2. Stock zum Fotostudio.' },
              { key: 'b', label: 'b', text: 'Ins Erdgeschoss zur Information.' },
              { key: 'c', label: 'c', text: 'Sie müssen zuerst online einen Termin buchen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Direkte Info + „ohne Termin“-Prüfung',
              en: 'Floor lookup & "no appointment" check',
              ne: 'सही तला र "बिना अपोइन्टमेन्ट" जाँच',
            },
            evidence: '2. Stock: … Fotostudio (Passfotos sofort zum Mitnehmen, ohne Termin)',
            explain: {
              en: 'On the 2nd floor, the photo studio takes passport photos immediately with no appointment needed ("sofort zum Mitnehmen, ohne Termin") (a).',
              ne: 'दोस्रो तलाको फोटो स्टुडियोमा बिना अपोइन्टमेन्ट तुरुन्तै पासपोर्ट फोटो पाइन्छ (a)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Sie möchten am Abend um 20 Uhr 15 noch etwas Warmes essen. Was ist möglich?',
            options: [
              { key: 'a', label: 'a', text: 'Alle Geschäfte und Restaurants schließen um 20 Uhr.' },
              { key: 'b', label: 'b', text: 'Im 3. Stock können Sie bis 21 Uhr warm essen.' },
              { key: 'c', label: 'c', text: 'Nur der Supermarkt im Untergeschoss ist noch offen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kopfzeilen-vs.-Etagen-Zeit-Falle (20 Uhr vs. 21 Uhr)',
              en: 'General closing time vs. food-court hours trap',
              ne: 'सामान्य बन्द हुने समय र फुड कोर्ट समयको जाल',
            },
            evidence: '3. Stock: Gastronomie-Bereich „Stadtküche“ (warme asiatische, italienische und vegetarische Gerichte, geöffnet bis 21:00 Uhr)',
            explain: {
              en: 'Regular shops and the supermarket close at 20:00, but the 3rd-floor food court stays open until 21:00 and serves hot dishes (b).',
              ne: 'अरू पसल र सुपरमार्केट २० बजे बन्द भए पनि तेस्रो तलाको "Stadtküche" २१ बजेसम्म खुल्छ र त्यहाँ तातो खाना पाइन्छ (b)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Sie haben Ihren kleinen Hund dabei und möchten in der „Marktpassage“ einkaufen. Was gilt?',
            options: [
              { key: 'a', label: 'a', text: 'Hunde dürfen gar nicht in die Marktpassage.' },
              { key: 'b', label: 'b', text: 'Sie dürfen mit dem Hund im Supermarkt einkaufen.' },
              { key: 'c', label: 'c', text: 'Der Hund darf angeleint in die Buchhandlung, aber nicht in den 3. Stock.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ausnahme-Wort-Falle („erlaubt, außer …“)',
              en: 'Exception-word trap ("allowed, except...")',
              ne: 'अपवाद शब्दको जाल ("मिल्छ, बाहेक...")',
            },
            evidence: 'Hunde sind in der Passage an der Leine erlaubt, außer im Supermarkt und im 3. Stock (Gastronomie).',
            explain: {
              en: 'Dogs on a leash are allowed in the mall (including the 2nd-floor bookstore), EXCEPT in the supermarket and on the 3rd-floor food court (c).',
              ne: 'डोरी बाँधेको कुकुर सपिङ सेन्टरभित्र लैजान पाइन्छ, तर सुपरमार्केट र तेस्रो तला (खाना खाने ठाउँ) बाहेक। त्यसैले किताब पसलमा लैजान मिल्छ, तेस्रो तलामा मिल्दैन (c)।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 3 · E-Mail (ca. 8 min, Aufgaben 11–15)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'E-Mail',
        suggestedMin: 8,
        directionsDe:
          'Lesen Sie die E-Mail und die Aufgaben 11 bis 15. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer schreibt diese E-Mail?',
          options: [
            { key: 'a', label: 'a', text: 'Eine Nachbarin aus dem zweiten Stock.' },
            { key: 'b', label: 'b', text: 'Die Hausverwaltung.' },
            { key: 'c', label: 'c', text: 'Ein Fahrradgeschäft in der Straße.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'email',
            header: 'Wichtige Hausmitteilung: Neue Fahrradständer, Treppenhaus & Hoffest',
            subhead: 'Von: service@hausverwaltung-lindenhof.de · An: Alle Mieterinnen und Mieter, Parkstraße 18',
            paragraphs: [
              {
                de: 'Liebe Mieterinnen und Mieter, am kommenden Mittwoch, dem 10. Mai, bauen wir im hinteren Innenhof zwölf neue, überdachte Fahrradständer auf. Deshalb bitten wir Sie, alle Fahrräder und Kinderwagen bis Dienstagabend um 20:00 Uhr aus dem Innenhof zu entfernen. Fahrräder, die am Mittwochmorgen noch dort stehen, muss unser Hausmeister leider in den großen Kellerraum bringen; Sie können sie dort erst ab Donnerstagmittag wieder abholen.',
                marks: [
                  ['alle Fahrräder und Kinderwagen bis Dienstagabend um 20:00 Uhr aus dem Innenhof zu entfernen', 'answer'],
                  ['muss unser Hausmeister leider in den großen Kellerraum bringen', 'answer'],
                  ['erst ab Donnerstagmittag wieder abholen', 'trap'],
                ],
              },
              {
                de: 'Außerdem möchten wir Sie noch einmal an die Hausordnung erinnern: In den letzten Wochen standen wieder oft Pakete, Schuhe und Fahrräder im Treppenhaus. Aus Sicherheitsgründen muss das Treppenhaus immer komplett frei bleiben. Bitte nutzen Sie ab Donnerstag nur noch die neuen Ständer im Hof oder unseren Fahrradkeller. Wer einen Schlüssel für den Fahrradkeller braucht, bekommt ihn kostenlos in unserem Büro in der Lindenstraße 4 (dienstags und donnerstags von 9:00 bis 13:00 Uhr).',
                marks: [
                  ['Aus Sicherheitsgründen muss das Treppenhaus immer komplett frei bleiben.', 'answer'],
                  ['bekommt ihn kostenlos in unserem Büro', 'clue'],
                ],
              },
              {
                de: 'Jetzt noch eine schöne Nachricht für alle Bewohnerinnen und Bewohner: Am Samstag, dem 20. Mai, feiern wir ab 15:00 Uhr wieder unser kleines Sommer-Hoffest im renovierten Innenhof! Die Hausverwaltung bezahlt die Getränke, stellt Bänke auf und besorgt einen Grill. Wenn Sie kommen möchten, bringen Sie bitte einfach einen Salat oder einen Kuchen für das gemeinsame Buffet mit.',
                marks: [
                  ['Die Hausverwaltung bezahlt die Getränke, stellt Bänke auf und besorgt einen Grill.', 'trap'],
                  ['bringen Sie bitte einfach einen Salat oder einen Kuchen für das gemeinsame Buffet mit', 'answer'],
                ],
              },
              {
                de: 'Bitte schreiben Sie uns bis spätestens Montag, den 15. Mai, eine kurze E-Mail, mit wie vielen Personen Sie zum Fest kommen. Falls es am 20. Mai stark regnet, verschieben wir das Fest nicht auf Sonntag, sondern feiern einfach eine Woche später am Samstag, dem 27. Mai. Viele Grüße, Ihre Hausverwaltung Lindenhof',
                marks: [
                  ['bis spätestens Montag, den 15. Mai', 'clue'],
                  ['nicht auf Sonntag', 'trap'],
                  ['eine Woche später am Samstag, dem 27. Mai', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Was müssen die Mieter bis Dienstagabend um 20 Uhr tun?',
            options: [
              { key: 'a', label: 'a', text: 'Alle Fahrräder aus dem Innenhof wegräumen.' },
              { key: 'b', label: 'b', text: 'Zwölf Euro für die neuen Fahrradständer zahlen.' },
              { key: 'c', label: 'c', text: 'Einen neuen Schlüssel im Büro abholen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zahlen-Falle („zwölf neue Fahrradständer“ ≠ Euro)',
              en: 'Number-meaning swap (12 racks ≠ 12 euros)',
              ne: 'अङ्कको अर्थ बदल्ने जाल (१२ स्ट्यान्ड ≠ १२ युरो)',
            },
            evidence: 'Deshalb bitten wir Sie, alle Fahrräder und Kinderwagen bis Dienstagabend um 20:00 Uhr aus dem Innenhof zu entfernen.',
            explain: {
              en: 'Twelve is the number of new bike racks, not a fee (the cellar key is free too). Tenants must clear all bikes out of the courtyard by Tuesday 20:00 (a).',
              ne: '१२ भनेको नयाँ साइकल स्ट्यान्डको संख्या हो, शुल्क होइन। भाडामा बस्नेहरूले मङ्गलबार बेलुका २० बजेभित्र चोकबाट सबै साइकल हटाउनुपर्छ (a)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Was passiert mit Fahrrädern, die am Mittwochmorgen noch im Innenhof stehen?',
            options: [
              { key: 'a', label: 'a', text: 'Man kann sie sofort am Mittwochabend wieder holen.' },
              { key: 'b', label: 'b', text: 'Der Hausmeister stellt sie in den großen Kellerraum.' },
              { key: 'c', label: 'c', text: 'Sie werden vor das Haus auf die Straße gestellt.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zeitpunkt-Falle („erst ab Donnerstagmittag“)',
              en: 'Pickup-time trap (Thursday noon, not Wednesday)',
              ne: 'फिर्ता लिने समयको जाल (बिहीबार दिउँसो मात्र)',
            },
            evidence: 'Fahrräder, die am Mittwochmorgen noch dort stehen, muss unser Hausmeister leider in den großen Kellerraum bringen; Sie können sie dort erst ab Donnerstagmittag wieder abholen.',
            explain: {
              en: 'Leftover bikes are moved by the caretaker into the large cellar room (b) and can only be picked up starting Thursday noon — not Wednesday evening.',
              ne: 'बुधबार बिहानसम्म चोकमै छाडिएका साइकल हाउसमाइस्टरले ठूलो बेस्मेन्ट कोठामा लगिदिन्छन् (b), र बिहीबार दिउँसोपछि मात्र फिर्ता लिन मिल्छ।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Warum dürfen keine Fahrräder oder Schuhe im Treppenhaus stehen?',
            options: [
              { key: 'a', label: 'a', text: 'Weil die Wände im Treppenhaus gestrichen werden.' },
              { key: 'b', label: 'b', text: 'Weil der Hausmeister dort seine Werkzeuge lagert.' },
              { key: 'c', label: 'c', text: 'Weil das Treppenhaus aus Sicherheitsgründen frei bleiben muss.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Direkte Begründung („Aus Sicherheitsgründen“)',
              en: 'Explicit safety-reason check',
              ne: 'स्पष्ट सुरक्षा कारण पहिचान',
            },
            evidence: 'Aus Sicherheitsgründen muss das Treppenhaus immer komplett frei bleiben.',
            explain: {
              en: 'The notice clearly states the hallway must stay completely clear at all times for safety reasons ("Aus Sicherheitsgründen") (c).',
              ne: 'सूचनामा सुरक्षाका कारणले ("Aus Sicherheitsgründen") भर्याङ क्षेत्र सधैँ पूरै खाली राख्नुपर्छ भनेर स्पष्ट लेखिएको छ (c)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Was sollen die Bewohner zum Sommer-Hoffest mitbringen?',
            options: [
              { key: 'a', label: 'a', text: 'Getränke und einen Grill.' },
              { key: 'b', label: 'b', text: 'Einen Salat oder einen Kuchen.' },
              { key: 'c', label: 'c', text: 'Eigene Bänke und Stühle.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Wer-macht-was-Falle (Hausverwaltung vs. Bewohner)',
              en: 'Who-brings-what swap trap',
              ne: 'कसले के ल्याउने भन्ने साटिने जाल',
            },
            evidence: 'Wenn Sie kommen möchten, bringen Sie bitte einfach einen Salat oder einen Kuchen für das gemeinsame Buffet mit.',
            explain: {
              en: 'The management provides drinks, benches, and a grill. Residents are asked to bring a salad or a cake for the shared buffet (b).',
              ne: 'पेय पदार्थ, बेन्च र ग्रिल घर व्यवस्थापनले मिलाउँछ। बासिन्दाहरूले साझा बुफेका लागि सलाद वा केक ल्याउनुपर्छ (b)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Was passiert, wenn es am 20. Mai stark regnet?',
            options: [
              { key: 'a', label: 'a', text: 'Das Fest findet einen Tag später am Sonntag statt.' },
              { key: 'b', label: 'b', text: 'Die Nachbarn feiern im großen Kellerraum.' },
              { key: 'c', label: 'c', text: 'Das Fest wird um eine Woche auf den 27. Mai verschoben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verneinungs-Korrektur („nicht auf Sonntag, sondern …“)',
              en: '"Not Sunday, but a week later" trap',
              ne: '"आइतबार होइन, एक हप्तापछि" को जाल',
            },
            evidence: 'verschieben wir das Fest nicht auf Sonntag, sondern feiern einfach eine Woche später am Samstag, dem 27. Mai.',
            explain: {
              en: 'Watch "nicht auf Sonntag, sondern": in heavy rain, the party moves one full week later to Saturday, 27 May (c).',
              ne: '"nicht auf Sonntag, sondern" हेर्नुहोस्: ठूलो पानी परे आइतबार होइन, एक हप्तापछि शनिबार २७ मे मा सारिन्छ (c)।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 4 · Anzeigen zuordnen (ca. 7 min, Aufgaben 16–20)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Anzeigen zuordnen',
        suggestedMin: 7,
        directionsDe:
          'Lesen Sie die sechs Anzeigen a bis f und die Aufgaben 16 bis 20. Welche Anzeige passt zu welcher Person? Wenn keine Anzeige passt, wählen Sie 0. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Paul sucht ein günstiges gebrauchtes Fahrrad für seinen Weg zur Arbeit.',
          options: [
            { key: 'a', label: 'a', text: 'Fahrrad-Flohmarkt am Südplatz' },
            { key: 'b', label: 'b', text: 'Radverleih „Flussblick“' },
            { key: 'c', label: 'c', text: 'Nacht-Stadtführung „Geheime Gassen“' },
            { key: 'd', label: 'd', text: 'Carsharing „StadtMobil“' },
            { key: 'e', label: 'e', text: 'Selbsthilfe-Werkstatt „Schraube locker“' },
            { key: 'f', label: 'f', text: 'S-Bahn-Abo „Jung & Mobil“' },
            { key: '0', label: '0', text: 'Keine Anzeige passt' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–f',
            cards: [
              {
                key: 'a',
                title: 'Fahrrad-Flohmarkt am Südplatz',
                de: 'Jeden ersten Samstag im Monat (9:00–14:00 Uhr): Kaufen und verkaufen Sie gebrauchte Damen-, Herren- und Kinderräder zu fairen Preisen. Eintritt frei, kleiner Prüfstand für Bremsen und Licht direkt vor Ort!',
                marks: [
                  ['gebrauchte Damen-, Herren- und Kinderräder zu fairen Preisen', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Radverleih „Flussblick“ · E-Bikes & Tourenräder',
                de: 'Entdecken Sie unsere Stadt und die Seen! Moderne E-Bikes (22 €/Tag) und leichte Tourenräder (12 €/Tag), Kinderanhänger und Helme inklusive. Täglich geöffnet von 8:30 bis 19:30 Uhr direkt am Hauptbahnhof. Gruppen ab 4 Personen erhalten 20 % Rabatt!',
                marks: [
                  ['Kinderanhänger und Helme inklusive', 'answer'],
                  ['Täglich geöffnet von 8:30 bis 19:30 Uhr', 'answer'],
                  ['Gruppen ab 4 Personen erhalten 20 % Rabatt', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Nacht-Stadtführung „Geheime Gassen“',
                de: 'Immer freitags und samstags um 20:00 Uhr ab Rathausplatz! Unser Stadtführer zeigt Ihnen in 90 Minuten spannende Orte der historischen Altstadt zu Fuß. Preis: 12 Euro pro Person, für Studierende 8 Euro. Keine Anmeldung nötig.',
                marks: [
                  ['Immer freitags und samstags um 20:00 Uhr', 'answer'],
                  ['spannende Orte der historischen Altstadt zu Fuß', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Carsharing „StadtMobil“',
                de: 'Brauchen Sie nur ab und zu ein Auto für den Großeinkauf oder einen Umzug? Bei uns mieten Sie Kleinwagen und große Transporter stundenweise ab 4 Euro plus Kilometerpreis. Anmeldung einmalig online mit gültigem Führerschein (mindestens 2 Jahre Fahrpraxis).',
                marks: [
                  ['große Transporter', 'trap'],
                  ['mindestens 2 Jahre Fahrpraxis', 'trap'],
                ],
              },
              {
                key: 'e',
                title: 'Selbsthilfe-Fahrradwerkstatt „Schraube locker“',
                de: 'Dein Rad quietscht oder die Bremse funktioniert nicht richtig? Bei uns reparierst du dein Fahrrad selbst – Werkzeug, Pumpen und nette Helfer sind da! Geöffnet dienstags und donnerstags von 16:00 bis 20:00 Uhr. Nutzung kostenlos, Ersatzteile zum Einkaufspreis.',
                marks: [
                  ['reparierst du dein Fahrrad selbst', 'answer'],
                  ['dienstags und donnerstags von 16:00 bis 20:00 Uhr', 'answer'],
                  ['Nutzung kostenlos', 'clue'],
                ],
              },
              {
                key: 'f',
                title: 'S-Bahn-Abo „Jung & Mobil“ (bis 26 Jahre)',
                de: 'Für Auszubildende und Studierende unter 27 Jahren: Für nur 29 Euro im Monat fahren Sie rund um die Uhr mit allen Bussen, Straßenbahnen und S-Bahnen in der gesamten Region – am Wochenende dürfen Sie ab 19:00 Uhr sogar eine zweite Person gratis mitnehmen!',
                marks: [
                  ['Für Auszubildende und Studierende unter 27 Jahren', 'answer'],
                  ['mit allen Bussen, Straßenbahnen und S-Bahnen in der gesamten Region', 'answer'],
                  ['am Wochenende dürfen Sie ab 19:00 Uhr sogar eine zweite Person gratis mitnehmen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Lakshmi (20, Studentin) fährt jeden Tag mit Bus und S-Bahn zur Sprachschule und möchte am Wochenende günstig mit einer Freundin in der Region unterwegs sein.',
            options: [
              { key: 'a', label: 'a', text: 'Fahrrad-Flohmarkt am Südplatz' },
              { key: 'b', label: 'b', text: 'Radverleih „Flussblick“' },
              { key: 'c', label: 'c', text: 'Nacht-Stadtführung „Geheime Gassen“' },
              { key: 'd', label: 'd', text: 'Carsharing „StadtMobil“' },
              { key: 'e', label: 'e', text: 'Selbsthilfe-Werkstatt „Schraube locker“' },
              { key: 'f', label: 'f', text: 'S-Bahn-Abo „Jung & Mobil“' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Alters- & Bonus-Passung (Studentin + 2. Person gratis)',
              en: 'Student age & weekend guest match',
              ne: 'विद्यार्थी उमेर र साथी निःशुल्क मिल्ने जाँच',
            },
            evidence: 'Für Auszubildende und Studierende unter 27 Jahren: Für nur 29 Euro im Monat fahren Sie rund um die Uhr mit allen Bussen, Straßenbahnen und S-Bahnen … am Wochenende dürfen Sie ab 19:00 Uhr sogar eine zweite Person gratis mitnehmen!',
            explain: {
              en: 'Ad (f) fits every detail: Lakshmi is a 20-year-old student (under 27), uses buses and S-Bahn daily, and can take a friend along free on weekend evenings.',
              ne: 'विज्ञापन (f) सबै कुरामा मिल्छ: २० वर्षकी विद्यार्थी, दैनिक बस र S-Bahn चढ्ने, अनि शनिबार–आइतबार साँझ अर्की एक साथी निःशुल्क लैजान मिल्ने।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Familie Kramer (Eltern mit zwei kleinen Kindern) möchte am Sonntag eine Radtour machen, hat aber keine eigenen Fahrräder dabei und sucht einen Verleih mit Kinderanhänger.',
            options: [
              { key: 'a', label: 'a', text: 'Fahrrad-Flohmarkt am Südplatz' },
              { key: 'b', label: 'b', text: 'Radverleih „Flussblick“' },
              { key: 'c', label: 'c', text: 'Nacht-Stadtführung „Geheime Gassen“' },
              { key: 'd', label: 'd', text: 'Carsharing „StadtMobil“' },
              { key: 'e', label: 'e', text: 'Selbsthilfe-Werkstatt „Schraube locker“' },
              { key: 'f', label: 'f', text: 'S-Bahn-Abo „Jung & Mobil“' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Öffnungstag- & Zubehör-Passung („täglich“ + „Kinderanhänger“)',
              en: 'Open-Sunday & child-trailer match',
              ne: 'आइतबार खुल्ने र बच्चाको ट्रेलर मिल्ने जाँच',
            },
            evidence: 'Kinderanhänger und Helme inklusive. Täglich geöffnet von 8:30 bis 19:30 Uhr',
            explain: {
              en: 'Ad (b) is open daily ("Täglich", so Sunday works), rents touring bikes and e-bikes, and includes child trailers ("Kinderanhänger"). Ad (a) only sells used bikes on Saturday.',
              ne: 'विज्ञापन (b) दैनिक ("Täglich", आइतबार पनि) खुल्छ र बच्चाको ट्रेलर ("Kinderanhänger") सहित साइकल भाडामा दिन्छ। विज्ञापन (a) त शनिबार पुरानो साइकल बेच्ने बजार मात्र हो।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Tobias hat gestern seine Führerscheinprüfung bestanden und möchte morgen einen großen Transporter für seinen Wohnungsumzug mieten.',
            options: [
              { key: 'a', label: 'a', text: 'Fahrrad-Flohmarkt am Südplatz' },
              { key: 'b', label: 'b', text: 'Radverleih „Flussblick“' },
              { key: 'c', label: 'c', text: 'Nacht-Stadtführung „Geheime Gassen“' },
              { key: 'd', label: 'd', text: 'Carsharing „StadtMobil“' },
              { key: 'e', label: 'e', text: 'Selbsthilfe-Werkstatt „Schraube locker“' },
              { key: 'f', label: 'f', text: 'S-Bahn-Abo „Jung & Mobil“' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: '0',
            trapTag: {
              de: 'Null-Treffer-Falle („mindestens 2 Jahre Fahrpraxis“)',
              en: 'No-match trap (2-year driving experience rule)',
              ne: 'कुनै नमिलेको जाल (२ वर्षको ड्राइभिङ अनुभव सर्त)',
            },
            evidence: 'Anmeldung einmalig online mit gültigem Führerschein (mindestens 2 Jahre Fahrpraxis).',
            explain: {
              en: 'Watch the condition in brackets in ad (d)! Even though StadtMobil rents vans for moving, it requires at least 2 years of driving experience. Tobias passed his test yesterday, so no ad fits (0).',
              ne: 'विज्ञापन (d) को कोष्ठकभित्रको सर्त हेर्नुहोस्! भ्यान भाडामा दिए पनि कम्तीमा २ वर्षको ड्राइभिङ अनुभव ("mindestens 2 Jahre Fahrpraxis") चाहिन्छ। टोबियासले हिजो मात्र लाइसेन्स पास गरेकाले कुनै विज्ञापन मिल्दैन (0)।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Nina möchte am Donnerstagabend selbst lernen, wie sie die Bremsen an ihrem Fahrrad repariert, ohne viel Geld zu bezahlen.',
            options: [
              { key: 'a', label: 'a', text: 'Fahrrad-Flohmarkt am Südplatz' },
              { key: 'b', label: 'b', text: 'Radverleih „Flussblick“' },
              { key: 'c', label: 'c', text: 'Nacht-Stadtführung „Geheime Gassen“' },
              { key: 'd', label: 'd', text: 'Carsharing „StadtMobil“' },
              { key: 'e', label: 'e', text: 'Selbsthilfe-Werkstatt „Schraube locker“' },
              { key: 'f', label: 'f', text: 'S-Bahn-Abo „Jung & Mobil“' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Tag- & Selbsthilfe-Passung (Donnerstag + kostenlos)',
              en: 'DIY workshop & Thursday-evening match',
              ne: 'बिहीबार साँझ र आफैँ मर्मत सिक्ने मिलान',
            },
            evidence: 'Bei uns reparierst du dein Fahrrad selbst – Werkzeug, Pumpen und nette Helfer sind da! Geöffnet dienstags und donnerstags von 16:00 bis 20:00 Uhr. Nutzung kostenlos',
            explain: {
              en: 'Ad (e) is a free DIY bike workshop open on Thursday evenings (16:00–20:00) where helpers show you how to fix your own brakes.',
              ne: 'विज्ञापन (e) बिहीबार साँझ १६–२० बजेसम्म खुल्ने आफैँ मर्मत गर्न मिल्ने निःशुल्क वर्कसप हो जहाँ सहयोगीहरूसँग मिलेर आफैँ ब्रेक मर्मत गर्न सिकिन्छ।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Amir bekommt am Freitagabend Besuch aus dem Ausland und möchte der Gruppe nach der Arbeit die historische Altstadt zeigen.',
            options: [
              { key: 'a', label: 'a', text: 'Fahrrad-Flohmarkt am Südplatz' },
              { key: 'b', label: 'b', text: 'Radverleih „Flussblick“' },
              { key: 'c', label: 'c', text: 'Nacht-Stadtführung „Geheime Gassen“' },
              { key: 'd', label: 'd', text: 'Carsharing „StadtMobil“' },
              { key: 'e', label: 'e', text: 'Selbsthilfe-Werkstatt „Schraube locker“' },
              { key: 'f', label: 'f', text: 'S-Bahn-Abo „Jung & Mobil“' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zeit- & Themen-Passung (Freitag 20 Uhr + Altstadt)',
              en: 'Friday evening & old-town tour match',
              ne: 'शुक्रबार साँझ र पुरानो सहर घुम्ने मिलान',
            },
            evidence: 'Immer freitags und samstags um 20:00 Uhr ab Rathausplatz! Unser Stadtführer zeigt Ihnen in 90 Minuten spannende Orte der historischen Altstadt zu Fuß.',
            explain: {
              en: 'Ad (c) runs on Fridays at 20:00 (after work) and guides visitors through the historic old town ("historische Altstadt") with no booking needed.',
              ne: 'विज्ञापन (c) शुक्रबार बेलुका २० बजे (काम सकेपछि) सुरु हुन्छ र गाइडले ऐतिहासिक पुरानो सहर ("historische Altstadt") घुमाउँछन्।',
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
          'Sie wollen heute Nachmittag mit Ihrem Freund Jonas zum Stadtfest im Park fahren. Sie haben aber ein Problem mit Ihrem Fahrrad und kommen später. Schreiben Sie eine SMS an Jonas (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Sagen Sie, warum Sie später kommen.',
            en: 'Say why you will arrive later.',
            ne: 'तपाईं किन ढिलो आउनुहुन्छ भनेर कारण लेख्नुहोस्।',
          },
          {
            de: 'Schreiben Sie, wie Sie stattdessen zum Park fahren.',
            en: 'Write how you will get to the park instead.',
            ne: 'त्यसको सट्टा पार्कमा कसरी जानुहुन्छ भनेर लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie eine neue Uhrzeit und einen Treffpunkt.',
            en: 'Give a new time and meeting spot.',
            ne: 'भेट्ने नयाँ समय र ठाउँ स्पष्ट लेख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Answer every bullet clearly: bike reason, replacement transport, and both new clock time and exact meeting spot.',
            ne: 'तीनै बुँदा स्पष्ट समेट्नुहोस्: साइकलको कारण, वैकल्पिक सवारीसाधन, अनि भेट्ने नयाँ समय र ठाउँ दुवै।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Form',
            en: 'Use warm informal SMS tone for a friend ("Hallo Jonas,", "wir/du", "Bis gleich!" + first name).',
            ne: 'साथीलाई पठाउने SMS सुहाउँदो अनौपचारिक शैली ("Hallo Jonas,", "du/wir", "Bis gleich!" + पहिलो नाम) चलाउनुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau · ca. 20–30 Wörter',
            en: 'Keep verb at the end after "weil", use clear A2 transport words, and stay near 25 words.',
            ne: '"weil" पछि क्रिया अन्त्यमा राख्नुहोस्, सफा A2 शब्द चलाउनुहोस् र करिब २५ शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Jonas,\ntut mir leid, ich komme später, weil mein Rad einen Platten hat. Ich nehme die S-Bahn. Treffen wir uns um 16:30 Uhr am Parkeingang?\nBis gleich!\nLakshmi',
          marks: [
            ['Hallo Jonas,', 'clue'],
            ['weil mein Rad einen Platten hat.', 'answer'],
            ['Ich nehme die S-Bahn.', 'answer'],
            ['um 16:30 Uhr am Parkeingang?', 'answer'],
            ['Bis gleich!', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (29 words): Friendly informal SMS tone, clean "weil"-clause with verb-final order ("hat"), clear alternate transport (S-Bahn), and both exact clock time (16:30) and place (park entrance).',
            ne: 'पूरा १०/१० (२९ शब्द): साथीलाई मिल्ने स्वाभाविक SMS शैली, "weil" वाक्यमा क्रिया अन्त्यमा ("hat"), वैकल्पिक सवारी (S-Bahn), अनि ठ्याक्कै समय (१६:३०) र ठाउँ (पार्कको गेट) सबै पूरा छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Jonas,\nich komme spät, weil mein Fahrrad ist kaputt. Wir treffen uns später im Park.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrter Jonas,', 'trap'],
            ['weil mein Fahrrad ist kaputt.', 'trap'],
            ['später im Park.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (20 words): Uses stiff formal greeting and closing for a friend, breaks word order after "weil" ("ist" should go at the end), skips bullet 2 (how she gets to the park), writes vague "später" instead of a clock time, and forgets her name.',
            ne: '६,५/१० मा झर्छ (२० शब्द): साथीलाई औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि क्रिया अन्त्यमा राखेन, बुँदा २ (कसरी पार्क जाने) पूरै छुटायो, ठोस समयको सट्टा "später" मात्र लेख्यो र आफ्नो नाम छुटायो।',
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
          'Sie haben die Hausmitteilung der Hausverwaltung im Treppenhaus gelesen. Bald gibt es ein Sommer-Hoffest und man kann einen Schlüssel für den Fahrradkeller bekommen. Schreiben Sie eine E-Mail an Herrn Berger von der Hausverwaltung (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Melden Sie sich für das Hoffest an und nennen Sie die Personenzahl.',
            en: 'Sign up for the courtyard party and say how many people are coming.',
            ne: 'चोकको भोजमा सहभागी हुने जानकारी दिनुहोस् र कति जना आउने हो संख्या लेख्नुहोस्।',
          },
          {
            de: 'Schreiben Sie, was Sie für das Buffet mitbringen möchten.',
            en: 'Write what you want to bring for the buffet.',
            ne: 'साझा बुफेका लागि के लिएर आउनुहुन्छ भनेर लेख्नुहोस्।',
          },
          {
            de: 'Fragen Sie nach einem Schlüssel für den Fahrradkeller.',
            en: 'Ask about getting a key for the bicycle cellar.',
            ne: 'साइकल राख्ने बेस्मेन्टको चाबी कसरी र कहिले लिने भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover all 3 points cleanly: registration + exact headcount, specific food dish, and polite question about the bike cellar key.',
            ne: 'तीनै बुँदा स्पष्ट पूरा गर्नुहोस्: दर्ता + व्यक्ति संख्या, ल्याउने खानेकुराको नाम, र साइकल बेस्मेन्टको चाबीबारे विनम्र प्रश्न।',
          },
          {
            criterion: 'Kommunikative Gestaltung · Sie-Form',
            en: 'Keep polite "Sie" throughout: "Sehr geehrter Herr Berger," + capital "Sie/Ihnen" + "Mit freundlichen Grüßen" + full name.',
            ne: 'सुरुदेखि अन्त्यसम्म औपचारिक "Sie" शैली राख्नुहोस्: "Sehr geehrter Herr Berger," + ठूलो "Sie" + "Mit freundlichen Grüßen" + पूरा नाम।',
          },
          {
            criterion: 'Wortschatz & Korrektheit · ca. 30–40 Wörter',
            en: 'Use polite A2 phrasing ("Könnten Sie mir bitte sagen, wann ...?"), accurate verb placement, and 30–40 words.',
            ne: '"Könnten Sie mir bitte sagen, wann ...?" जस्तो विनम्र A2 वाक्य, सही क्रिया स्थान, र ३०–४० शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrter Herr Berger,\n\nich komme gern mit meiner Mitbewohnerin zum Hoffest (zwei Personen). Ich bringe einen Kartoffelsalat mit. Könnten Sie mir sagen, wann ich einen Schlüssel für den Fahrradkeller abholen kann?\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrter Herr Berger,', 'clue'],
            ['(zwei Personen).', 'answer'],
            ['bringe einen Kartoffelsalat mit.', 'answer'],
            ['wann ich einen Schlüssel für den Fahrradkeller abholen kann?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (37 words): Consistent semi-formal "Sie" tone from greeting to full-name sign-off, states the exact headcount (2 people), names a concrete dish (potato salad), and asks politely with an indirect question ("wann ich ... abholen kann").',
            ne: 'पूरा १०/१० (३७ शब्द): सुरुदेखि पूरा नामसहित अन्त्यसम्म सफा विनम्र "Sie" शैली, स्पष्ट संख्या (२ जना), ठोस परिकार (आलुको सलाद), र "wann ich ... abholen kann?" भन्ने शुद्ध अप्रत्यक्ष प्रश्न छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Herr Berger,\n\nich möchte zum Hoffest kommen. Ich bringe etwas zu essen mit. Kannst du mir einen Schlüssel geben?\n\nTschüss\nLakshmi',
          marks: [
            ['Hallo Herr Berger,', 'trap'],
            ['etwas zu essen', 'trap'],
            ['Kannst du', 'trap'],
            ['Tschüss', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (22 words, under the 30-word target): Mixes "Herr Berger" with informal "Kannst du" and "Tschüss", forgets to state the number of people, stays vague ("etwas zu essen") instead of naming a dish, and omits her surname.',
            ne: '६,५/१० मा झर्छ (२२ शब्द, ३० भन्दा कम): "Herr Berger" सँग अनौपचारिक "Kannst du" र "Tschüss" मिसायो, कति जना आउने हो लेखेन, खानेकुरा स्पष्ट नलेखी "etwas zu essen" मात्र लेख्यो र थर छुटायो।',
          },
        },
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SPRECHEN — 3 Teile (prepMin: 0 · T1: Fragen · T2: Erzählen · T3: Aushandeln)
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
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Unterwegs in der Stadt“. Stellen Sie Ihrer Partnerin oder Ihrem Partner vier Fragen und antworten Sie auf ihre oder seine Fragen.',
        promptTitle: 'Vier Wortkarten: Stadt & Mobilität',
        cards: [
          {
            head: 'Karte 1 · Weg zur Arbeit / Schule',
            prompt: 'S-Bahn / Bus / zu Fuß',
            cue: 'Wie fahren Sie jeden Tag zur Schule oder zur Arbeit?',
          },
          {
            head: 'Karte 2 · Fahrrad',
            prompt: 'Radfahren in der Stadt',
            cue: 'Fahren Sie gern Fahrrad? Haben Sie ein eigenes Rad?',
          },
          {
            head: 'Karte 3 · Einkaufen',
            prompt: 'Einkaufszentrum / Markt',
            cue: 'Wo kaufen Sie meistens ein? Wie oft gehen Sie dorthin?',
          },
          {
            head: 'Karte 4 · Lieblingsplatz',
            prompt: 'Park / Altstadt / Café',
            cue: 'Welchen Ort in der Stadt mögen Sie am liebsten?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Hallo! Ich starte mal mit meiner ersten Karte: Wie kommen Sie jeden Tag zur Sprachschule oder zur Arbeit?',
            en: 'Hello! I’ll start with my first card: How do you get to language school or work every day?',
            ne: 'नमस्ते! म पहिलो कार्डबाट सुरु गर्छु: तपाईं हरेक दिन भाषा स्कुल वा काममा कसरी जानुहुन्छ?',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Und wo kaufen Sie meistens Ihre Lebensmittel und Kleidung ein?',
            en: 'And where do you usually shop for groceries and clothes?',
            ne: 'अनि तपाईं प्रायः खानेकुरा र लुगा कहाँ किन्नुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Guten Tag! Wie fahren Sie denn jeden Tag zur Sprachschule?',
            marks: [
              ['Wie fahren Sie denn jeden Tag zur Sprachschule?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich fahre meistens mit dem Fahrrad, weil der Radweg am Fluss sehr schön ist und nur fünfzehn Minuten dauert. Nur bei starkem Regen nehme ich die S-Bahn. Und Sie – fahren Sie auch gern Fahrrad?',
            marks: [
              ['meistens mit dem Fahrrad', 'answer'],
              ['weil der Radweg am Fluss sehr schön ist', 'answer'],
              ['fahren Sie auch gern Fahrrad?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Ja, im Sommer fahre ich sehr gern mit dem Rad, aber mein Arbeitsweg ist leider etwas lang, deshalb fahre ich morgens oft mit der S-Bahn. Wo kaufen Sie eigentlich meistens ein?',
            marks: [
              ['Wo kaufen Sie eigentlich meistens ein?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Lebensmittel kaufe ich im Supermarkt neben meiner Wohnung, und für Kleidung oder Geschenke gehe ich gern in die Marktpassage im Zentrum. Welchen Ort in der Stadt mögen Sie am liebsten?',
            marks: [
              ['im Supermarkt neben meiner Wohnung', 'answer'],
              ['Welchen Ort in der Stadt mögen Sie am liebsten?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Mein Lieblingsplatz ist der kleine Park am Fluss. Dort kann man ruhig sitzen und lesen.',
            marks: [
              ['der kleine Park am Fluss', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Oh, der Park gefällt mir auch total gut! Besonders am Wochenende bei Sonne.',
            marks: [
              ['gefällt mir auch total gut!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Build a complete question from each topic word ("Fahrrad" → "Fahren Sie gern Fahrrad?") and answer in 2 full sentences with one extra detail or "weil"-clause. Keep "Sie" or "du" steady across all 4 cards.',
          ne: 'हरेक कार्डको शब्दबाट पूरा प्रश्न बनाउनुहोस् ("Fahrrad" → "Fahren Sie gern Fahrrad?") र २ पूरा वाक्यमा एउटा अतिरिक्त कारण ("weil...") सहित जवाफ दिनुहोस्। चारै कार्डमा "Sie" वा "du" एकै रूप राख्नुहोस्।',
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
        promptTitle: 'Thema: Wie sind Sie in der Stadt unterwegs?',
        cards: [
          {
            head: 'Punkt 1 · Verkehrsmittel',
            prompt: 'Fahrrad, S-Bahn, Bus oder zu Fuß?',
            cue: 'Im Alltag fahre ich meistens …',
          },
          {
            head: 'Punkt 2 · Täglicher Weg',
            prompt: 'Wie lange dauert Ihr Weg jeden Tag?',
            cue: 'Mein Weg zur Schule dauert …',
          },
          {
            head: 'Punkt 3 · Vorteile & Probleme',
            prompt: 'Was gefällt Ihnen? Was stört Sie manchmal?',
            cue: 'Ich finde es super, dass … Manchmal nervt es mich, wenn …',
          },
          {
            head: 'Punkt 4 · Am Wochenende',
            prompt: 'Wohin fahren Sie in Ihrer Freizeit?',
            cue: 'Am Wochenende fahre ich oft mit dem Zug …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Bitte erzählen Sie uns: Wie sind Sie in der Stadt unterwegs?',
            en: 'Please tell us: How do you get around the city?',
            ne: 'कृपया हामीलाई भन्नुहोस्: तपाईं सहरमा कसरी आउजाउ गर्नुहुन्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha! Noch eine Frage: Möchten Sie später einmal ein eigenes Auto haben, oder leben Sie lieber ohne Auto?',
            en: 'Thank you, Ms. Shrestha! One more question: Would you like to own a car later, or do you prefer living without a car?',
            ne: 'धन्यवाद, श्रेष्ठ जी! एउटा अर्को प्रश्न: पछि गएर आफ्नै गाडी किन्न चाहनुहुन्छ कि गाडीबिना नै बस्न मन पराउनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, jetzt sind Sie dran. Erzählen Sie bitte: Wie sind Sie in der Stadt unterwegs?',
            marks: [
              ['Wie sind Sie in der Stadt unterwegs?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Wie ich in der Stadt unterwegs bin“. Im Alltag fahre ich fast immer mit dem Fahrrad oder mit der S-Bahn, weil ich kein Auto habe und der Stadtverkehr hier sehr gut funktioniert. Mein Weg zur Sprachschule dauert mit dem Rad ungefähr fünfzehn Minuten am Fluss entlang. Ich finde es super, dass das Radfahren gesund und kostenlos ist; nur wenn die S-Bahn morgens im Berufsverkehr sehr voll ist oder Verspätung hat, finde ich das manchmal anstrengend. Am Wochenende fahre ich gern mit Freunden und der Regionalbahn zu einem See oder zu einem Stadtfest im Park.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['mit dem Fahrrad oder mit der S-Bahn', 'answer'],
              ['dauert mit dem Rad ungefähr fünfzehn Minuten', 'answer'],
              ['dass das Radfahren gesund und kostenlos ist', 'answer'],
              ['Am Wochenende fahre ich gern mit Freunden und der Regionalbahn', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Möchten Sie später einmal ein eigenes Auto haben, oder leben Sie lieber ohne Auto?',
            marks: [
              ['eigenes Auto haben, oder leben Sie lieber ohne Auto?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'In einer großen Stadt lebe ich lieber ohne Auto, weil ein Auto sehr teuer ist und man schwer einen Parkplatz findet. Wenn ich einmal große Sachen transportieren muss, kann ich einfach Carsharing benutzen.',
            marks: [
              ['lebe ich lieber ohne Auto', 'answer'],
              ['weil ein Auto sehr teuer ist', 'answer'],
              ['einfach Carsharing benutzen', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'You get 0 minutes of prep time here, so open with "Mein Thema ist …" and move clockwise through all 4 mindmap points in connected sentences. In the follow-up question, state a clear preference plus one "weil"-reason.',
          ne: 'यहाँ तयारी समय शून्य हुन्छ, त्यसैले सिधै "Mein Thema ist …" बाट सुरु गरेर चारै बुँदा क्रमशः जोडेर बोल्नुहोस्। परीक्षकको थप प्रश्नमा स्पष्ट रोजाइ र एउटा "weil" कारण दिनुहोस्।',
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
          'Sie möchten am Sonntag mit Ihrer Partnerin oder Ihrem Partner eine Fahrradtour zum Stadtpark machen und vorher Räder ausleihen. Finden Sie anhand Ihres Kalenders eine gemeinsame Uhrzeit und einen Treffpunkt.',
        promptTitle: 'Ihr Terminkalender: Sonntag – Gemeinsame Fahrradtour',
        cards: [
          {
            head: '09:00 – 11:00 Uhr · Belegt',
            prompt: 'Frühstück mit der Mitbewohnerin & Wohnung aufräumen',
            cue: 'Absagen: Tut mir leid, morgens um 10 Uhr kann ich nicht, weil …',
          },
          {
            head: '11:30 – 13:30 Uhr · Belegt',
            prompt: 'Videotelefonat mit der Familie in Kathmandu',
            cue: 'Absagen: Um 12 Uhr geht es leider nicht, da spreche ich …',
          },
          {
            head: '14:00 – 17:30 Uhr · FREI',
            prompt: 'Zeit für die Fahrradtour im Park',
            cue: 'Vorschlagen: Wie wäre es ab 14 Uhr oder um 15 Uhr?',
          },
          {
            head: 'Ab 18:00 Uhr · Belegt',
            prompt: 'Deutsch-Lerngruppe im Café',
            cue: 'Grenze nennen: Ab 18 Uhr habe ich schon meine Lerngruppe.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Wir wollen ja am Sonntag unsere Fahrradtour machen! Passt es dir gleich am Vormittag um 10 Uhr?',
            en: 'We want to do our bike ride on Sunday! Does 10 AM in the morning work for you?',
            ne: 'हामी आइतबार साइकल घुम्न जाने हो नि! के तिमीलाई बिहान १० बजे नै मिल्छ?',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Um 14 Uhr esse ich noch bei meinem Onkel, aber um 15 Uhr bin ich frei. Geht 15 Uhr für dich, und wo treffen wir uns?',
            en: 'At 2 PM I’m still having lunch at my uncle’s, but I’m free at 3 PM. Does 3 PM work for you, and where should we meet?',
            ne: 'दिउँसो २ बजे त म काकाकहाँ खाना खाँदै हुन्छु, तर ३ बजे खाली छु। तिमीलाई ३ बजे मिल्छ, अनि कहाँ भेट्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wann sollen wir am Sonntag unsere Fahrradtour machen? Hast du schon morgens um 10 Uhr Zeit?',
            marks: [
              ['schon morgens um 10 Uhr Zeit?', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um 10 Uhr kann ich leider nicht, weil ich mit meiner Mitbewohnerin frühstücke und aufräume. Und von halb zwölf bis halb zwei telefoniere ich mit meiner Familie in Kathmandu. Wie wäre es um 14 Uhr?',
            marks: [
              ['um 10 Uhr kann ich leider nicht', 'answer'],
              ['weil ich mit meiner Mitbewohnerin frühstücke und aufräume.', 'clue'],
              ['Wie wäre es um 14 Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Hm, um 14 Uhr bin ich leider noch beim Mittagessen bei meinem Onkel. Aber ab 15 Uhr habe ich Zeit! Passt dir 15 Uhr?',
            marks: [
              ['um 14 Uhr bin ich leider noch beim Mittagessen', 'trap'],
              ['ab 15 Uhr habe ich Zeit!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 15 Uhr passt super! Ab 18 Uhr habe ich zwar meine Deutsch-Lerngruppe, aber zwei bis zweieinhalb Stunden reichen locker für die Tour. Sollen wir uns direkt am Fahrradverleih am Hauptbahnhof treffen?',
            marks: [
              ['15 Uhr passt super!', 'answer'],
              ['Ab 18 Uhr habe ich zwar meine Deutsch-Lerngruppe', 'clue'],
              ['direkt am Fahrradverleih am Hauptbahnhof treffen?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Tolle Idee, da können wir gleich zwei Stadträder ausleihen! Also am Sonntag um 15 Uhr am Fahrradverleih beim Hauptbahnhof.',
            marks: [
              ['Sonntag um 15 Uhr am Fahrradverleih beim Hauptbahnhof.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Perfekt, abgemacht! Ich freue mich schon – bis Sonntag um drei!',
            marks: [
              ['Perfekt, abgemacht!', 'clue'],
              ['bis Sonntag um drei!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never agree to a busy slot on your sheet just to end early! Politely turn down busy hours with your calendar reason ("weil ..."), suggest your free window (14:00–17:30), mention your 18:00 limit, and confirm BOTH the final time and exact meeting place.',
          ne: 'छिटो सिध्याउन व्यस्त समयमा कहिल्यै "हुन्छ" नभन्नुहोस्! क्यालेन्डरको कारण दिएर ("weil ...") विनम्र अस्वीकार गर्नुहोस्, आफ्नो खाली समय (१४:००–१७:३०) प्रस्ताव गर्नुहोस्, १८ बजेको सीमा बताउनुहोस्, अनि अन्त्यमा समय र भेट्ने ठाउँ दुवै पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_01
