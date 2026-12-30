// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 05
// Theme: Mobilität & Verkehrswende (Deutschlandticket, Nachtzüge in Europa, Autonomes Fahren, Tempolimit auf Autobahnen, Carsharing-Nutzungsordnung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_05 = {
  id: 'b2-05',
  level: 'b2',
  title: 'Übungssatz 05 · Mobilität & Verkehrswende',

  // ===========================================================================
  // MODUL 1 · HÖREN (40 Minuten + 5 Minuten Übertragungszeit · 30 Aufgaben)
  // ===========================================================================
  hoeren: {
    minutes: 40,
    transferMin: 5,
    parts: [
      // -----------------------------------------------------------------------
      // HÖREN TEIL 1 · Fünf Gespräche (1× EINMAL · 5 Clips · Aufgaben 1–10)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Fünf Gespräche',
        plays: 1,
        preReadSec: 15,
        directionsDe:
          'Sie hören nun fünf kurze Texte. Sie hören jeden Text nur EINMAL. Zu jedem Text lösen Sie zwei Aufgaben. Entscheiden Sie zuerst, ob die Aussage richtig oder falsch ist, und wählen Sie bei der zweiten Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: [
          {
            num: '0a',
            format: 'rf',
            prompt: 'Die S-Bahn-Linie drei fällt wegen Gleisarbeiten die gesamte kommende Woche aus.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wo halten die Ersatzbusse während der Bauarbeiten am Bahnhof Ost?',
            options: [
              { key: 'a', label: 'a', text: 'Direkt auf dem Parkdeck hinter Gleis eins.' },
              { key: 'b', label: 'b', text: 'Vor dem Taxistand am Nordausgang.' },
              { key: 'c', label: 'c', text: 'An der Sonderhaltestelle auf dem Bahnhofsvorplatz.' },
            ],
            answer: 'c',
          },
        ],
        clips: [
          // --- TEXT 1 (Aufgaben 1–2) ---
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Sag mal, Miriam, behältst du dein Deutschlandticket eigentlich nach der jüngsten Preisanpassung? Zwei Kollegen aus unserer Abteilung haben gestern angekündigt, dass sie wieder auf ihr eigenes Auto umsteigen wollen.',
                marks: [
                  ['nach der jüngsten Preisanpassung', 'trap'],
                  ['wieder auf ihr eigenes Auto umsteigen wollen', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Also mich hat der höhere Monatsbeitrag natürlich auch geärgert, keine Frage. Trotzdem kommt ein Umstieg aufs Auto für mich überhaupt nicht infrage: Allein Benzin, Versicherung und der Parkplatz im Zentrum kosten mich locker das Dreifache. Und dass ich einfach in jeden Regionalzug und jeden Bus einsteigen kann, ohne Tarifzonen zu studieren, will ich nicht mehr missen.',
                marks: [
                  ['hat der höhere Monatsbeitrag natürlich auch geärgert', 'trap'],
                  ['Trotzdem kommt ein Umstieg aufs Auto für mich überhaupt nicht infrage', 'answer'],
                  ['ohne Tarifzonen zu studieren', 'clue'],
                ],
              },
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Da hast du völlig recht, beim Preis lohnt es sich immer noch, und die digitale Verwaltung in der Verkehrs-App läuft bei mir inzwischen reibungslos. Was mich auf meiner Strecke allerdings wirklich auf die Palme bringt, sind die ständigen Zugausfälle am späten Abend auf der Nebenbahn. Nach zwanzig Uhr stand ich diesen Monat schon dreimal vergeblich am Bahnsteig und musste schließlich ein teures Taxi nehmen.',
                marks: [
                  ['beim Preis lohnt es sich immer noch', 'trap'],
                  ['die digitale Verwaltung in der Verkehrs-App läuft bei mir inzwischen reibungslos', 'trap'],
                  ['Was mich auf meiner Strecke allerdings wirklich auf die Palme bringt, sind die ständigen Zugausfälle am späten Abend auf der Nebenbahn', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Miriam plant, wegen des höheren Preises bald wieder mit dem Auto zur Arbeit zu fahren.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Einräumung-dann-Wende-Falle',
                  en: 'Concession-then-pivot trap',
                  ne: 'सुरुमा सहमति जनाएर पल्टिने जाल',
                },
                evidence: 'Trotzdem kommt ein Umstieg aufs Auto für mich überhaupt nicht infrage',
                explain: {
                  en: 'Miriam admits the higher monthly fee annoyed her, but right after “Trotzdem” she completely rules out switching back to a car (which costs three times more).',
                  ne: 'Miriam लाई मासिक भाडा बढेकोमा रिस त उठेको छ, तर “Trotzdem” पछि उनी कारमा फर्कने कुरा पटक्कै नसोच्ने बताउँछिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was ärgert Lukas am öffentlichen Nahverkehr in seiner Region am stärksten?',
                options: [
                  { key: 'a', label: 'a', text: 'Die zu hohen monatlichen Kosten für das Abo.' },
                  { key: 'b', label: 'b', text: 'Technische Probleme bei der Bedienung der Ticket-App.' },
                  { key: 'c', label: 'c', text: 'Häufig ausfallende Abendverbindungen auf seiner Nebenstrecke.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgeschlossene-Punkte-Falle',
                  en: 'Ruled-out complaints trap',
                  ne: 'अस्वीकार गरिएका गुनासाको जाल',
                },
                evidence: 'Was mich auf meiner Strecke allerdings wirklich auf die Palme bringt, sind die ständigen Zugausfälle am späten Abend auf der Nebenbahn.',
                explain: {
                  en: 'Lukas says the price is still worth it and the app works smoothly. His real frustration is repeated evening cancellations on the branch line after 8 p.m.',
                  ne: 'Lukas ले भाडा ठीकै छ र एप पनि राम्ररी चल्छ भन्छन्। उनको मुख्य रिस बेलुका ८ बजेपछि सहायक रुटका रेल बारम्बार रद्द हुने समस्याप्रति हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Novak',
                gender: 'male',
                de: 'Guten Tag! Ich möchte mich kurz über das neue automatische Fahrradparkhaus hier am Hauptbahnhof informieren. Kann man dort auch ein schweres elektrisches Lastenrad im oberen Parkturm einlagern?',
                marks: [
                  ['im oberen Parkturm einlagern', 'trap'],
                ],
              },
              {
                speaker: 'Frau Reimann',
                gender: 'female',
                de: 'Guten Tag! Für normale Räder nutzt unser Lift tatsächlich die oberen Ebenen. Für breite Lastenräder und Räder mit Kinderanhänger haben wir jedoch eigene abschließbare Bodenboxen direkt im Erdgeschoss eingerichtet – inklusive kostenloser Steckdose zum Aufladen des Akkus.',
                marks: [
                  ['nutzt unser Lift tatsächlich die oberen Ebenen', 'trap'],
                  ['Für breite Lastenräder und Räder mit Kinderanhänger haben wir jedoch eigene abschließbare Bodenboxen direkt im Erdgeschoss eingerichtet', 'answer'],
                ],
              },
              {
                speaker: 'Herr Novak',
                gender: 'male',
                de: 'Das klingt sehr durchdacht. Meine Frau pendelt dreimal pro Woche mit dem Zug und überlegt, ob sie lieber ein Jahresabo nehmen oder jeden Morgen ein Einzelticket lösen soll.',
                marks: [
                  ['ein Jahresabo nehmen', 'trap'],
                  ['jeden Morgen ein Einzelticket lösen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Reimann',
                gender: 'female',
                de: 'Für die festen Jahresboxen gibt es momentan leider eine lange Warteliste, und tägliche Einzelbuchungen sind auf Dauer unnötig teuer und umständlich. Bei drei Tagen pro Woche empfehle ich eindeutig unsere flexible Zehnerkarte: Die Guthabentage verfallen ein ganzes Jahr lang nicht und werden einfach per Chipkarte an der Schranke abgebucht.',
                marks: [
                  ['gibt es momentan leider eine lange Warteliste', 'trap'],
                  ['tägliche Einzelbuchungen sind auf Dauer unnötig teuer und umständlich', 'trap'],
                  ['empfehle ich eindeutig unsere flexible Zehnerkarte', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Lastenräder werden im neuen Fahrradparkhaus im Erdgeschoss in eigenen Boxen abgestellt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Ort-und-Kategorie-Abgleich',
                  en: 'Vehicle-zone precision check',
                  ne: 'ठाउँ र सवारी प्रकार मिलाउने प्रश्न',
                },
                evidence: 'Für breite Lastenräder und Räder mit Kinderanhänger haben wir jedoch eigene abschließbare Bodenboxen direkt im Erdgeschoss eingerichtet',
                explain: {
                  en: 'Only standard bicycles go up the automated tower; wide cargo bikes get dedicated lockable boxes on the ground floor.',
                  ne: 'साधारण साइकल मात्र माथिल्लो तलामा जान्छन्; ठूला कार्गो साइकलका लागि भुइँतलामै छुट्टै ताला लाग्ने बक्स बनाइएको छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Welchen Tarif empfiehlt die Mitarbeiterin für Herrn Novaks Frau?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen festen Dauerstellplatz im Jahresabonnement.' },
                  { key: 'b', label: 'b', text: 'Eine flexible Zehnerkarte für einzelne Nutzungstage.' },
                  { key: 'c', label: 'c', text: 'Tägliche Einzeltickets direkt am Automaten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnte-Optionen-Falle',
                  en: 'Rejected-options trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Bei drei Tagen pro Woche empfehle ich eindeutig unsere flexible Zehnerkarte',
                explain: {
                  en: 'Annual boxes have a long waiting list and daily tickets are too pricey and clunky; for three days a week she recommends the flexible 10-day card.',
                  ne: 'वार्षिक बक्समा लामो प्रतीक्षा सूची छ र दैनिक टिकट झन्झटिलो र महँगो पर्छ, त्यसैले उनले १० दिनको फ्लेक्सिबल कार्ड सुझाउँछिन्।',
                },
              },
            ],
          },

          // --- TEXT 3 (Aufgaben 5–6) ---
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'In vielen ländlichen Kreisen fahren abends oft fast leere Linienbusse durch die Dörfer. Ein Landkreis in Franken testet seit anderthalb Jahren ein anderes Konzept: elektrische Kleinbusse auf Abruf. Unser Reporter Jan Berger hat sich die erste Bilanz angeschaut.',
                marks: [
                  ['elektrische Kleinbusse auf Abruf', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Als das Projekt damals anlief, fuhren die sechs elektrischen Kleinbusse testweise tatsächlich nur am Freitagabend und am Wochenende. Inzwischen ist der Dienst jedoch an allen sieben Tagen der Woche von fünf Uhr morgens bis Mitternacht im Einsatz – und die Stromreichweite der Fahrzeuge reichte selbst im strengen Winter problemlos aus.',
                marks: [
                  ['testweise tatsächlich nur am Freitagabend und am Wochenende', 'trap'],
                  ['Inzwischen ist der Dienst jedoch an allen sieben Tagen der Woche von fünf Uhr morgens bis Mitternacht im Einsatz', 'answer'],
                  ['die Stromreichweite der Fahrzeuge reichte selbst im strengen Winter problemlos aus', 'trap'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Am meisten überrascht hat das Verkehrsamt allerdings, wer die Fahrzeuge tatsächlich bucht. Während Jugendliche die Smartphone-App ohnehin mühelos bedienen, stammt fast die Hälfte aller Fahrten von Seniorinnen und Senioren: Sie nutzen begeistert die kostenfreie Telefonhotline, um ohne eigenes Auto zum Arzt oder zum Wochenmarkt zu gelangen.',
                marks: [
                  ['Am meisten überrascht hat das Verkehrsamt', 'clue'],
                  ['Jugendliche die Smartphone-App ohnehin mühelos bedienen', 'trap'],
                  ['stammt fast die Hälfte aller Fahrten von Seniorinnen und Senioren: Sie nutzen begeistert die kostenfreie Telefonhotline', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Die elektrischen Rufbusse im Landkreis verkehren weiterhin nur an Wochenenden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Damals-vs.-Heute-Falle',
                  en: 'Past-vs.-now shift trap',
                  ne: 'पहिले र अहिलेको समय-फरक जाल',
                },
                evidence: 'Inzwischen ist der Dienst jedoch an allen sieben Tagen der Woche von fünf Uhr morgens bis Mitternacht im Einsatz',
                explain: {
                  en: 'Weekend-only operation was just the initial pilot (“damals”). Now (“Inzwischen”) the on-demand minibuses run all seven days from 5 a.m. to midnight.',
                  ne: 'शनिबार-आइतबार मात्र चल्ने कुरा त सुरुवाती परीक्षण मात्र थियो। अहिले (“Inzwischen”) हप्ताको सातै दिन बिहान ५ देखि मध्यरातसम्म चल्छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was hat die Verantwortlichen im Verkehrsamt am meisten überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass ältere Fahrgäste den Dienst über die Telefonhotline sehr häufig buchen.' },
                  { key: 'b', label: 'b', text: 'Dass junge Fahrgäste mit der neuen Buchungs-App kaum zurechtkommen.' },
                  { key: 'c', label: 'c', text: 'Dass die Batterien der Kleinbusse im Winter zu schnell leer waren.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-fact trap',
                  ne: 'उल्टो तथ्यको जाल',
                },
                evidence: 'stammt fast die Hälfte aller Fahrten von Seniorinnen und Senioren: Sie nutzen begeistert die kostenfreie Telefonhotline',
                explain: {
                  en: 'Teens handle the app effortlessly and winter battery range held up fine, ruling out b and c. Nearly half of bookings come from seniors using the phone hotline.',
                  ne: 'युवाहरूले एप सजिलै चलाए र जाडोमा ब्याट्री पनि राम्रै टिक्यो, त्यसैले b र c गलत हुन्। झन्डै आधा यात्रा ज्येष्ठ नागरिकले फोन हटलाइनबाट बुक गरेको देखेर अधिकारीहरू छक्क परे।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Tarek',
                gender: 'male',
                de: 'Hallo Lakshmi, ich sehe dich seit deinem Umzug nur noch mit dem Fahrrad! Hast du das Autofahren komplett an den Nagel gehängt?',
                marks: [
                  ['das Autofahren komplett an den Nagel gehängt', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Im Alltag innerhalb der Stadt stimmt das tatsächlich, Tarek – zur Arbeit und zum Sport fahre ich fast immer Rad. Sobald aber ein großer Getränke-Einkauf ansteht oder ich am Sonntag Freunde im Umland besuche, buche ich weiterhin ein- bis zweimal im Monat ein Auto über unser stationsbasiertes Carsharing um die Ecke. Wie läuft es denn bei deinem Carsharing-Anbieter?',
                marks: [
                  ['Im Alltag innerhalb der Stadt stimmt das tatsächlich', 'clue'],
                  ['buche ich weiterhin ein- bis zweimal im Monat ein Auto über unser stationsbasiertes Carsharing um die Ecke', 'answer'],
                ],
              },
              {
                speaker: 'Tarek',
                gender: 'male',
                de: 'Ich bin vor zwei Monaten tatsächlich von meinem flexiblen Anbieter zu einem mit festen Stationen gewechselt. Die Minutenpreise waren dort eigentlich fair, und die Wagen waren innen meistens erstaunlich sauber. Aber nach jeder Fahrt abends zwanzig Minuten durch mein Viertel zu kreisen, um überhaupt einen erlaubten Straßenparkplatz zu finden, hat mich wahnsinnig gemacht. Mit festem Stellplatz spare ich diese Nerven komplett.',
                marks: [
                  ['Die Minutenpreise waren dort eigentlich fair', 'trap'],
                  ['die Wagen waren innen meistens erstaunlich sauber', 'trap'],
                  ['zwanzig Minuten durch mein Viertel zu kreisen, um überhaupt einen erlaubten Straßenparkplatz zu finden, hat mich wahnsinnig gemacht', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Lakshmi bucht für größere Einkäufe und Ausflüge weiterhin gelegentlich ein Carsharing-Auto.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Alltag-vs.-Sonderfahrten-Abgleich',
                  en: 'Daily-vs.-occasional split',
                  ne: 'दैनिक र विशेष यात्रा छुट्याउने प्रश्न',
                },
                evidence: 'Sobald aber ein großer Getränke-Einkauf ansteht oder ich am Sonntag Freunde im Umland besuche, buche ich weiterhin ein- bis zweimal im Monat ein Auto über unser stationsbasiertes Carsharing um die Ecke.',
                explain: {
                  en: 'Lakshmi cycles for everyday city trips, but confirms she still books a neighborhood carsharing car once or twice a month for bulky shopping and Sunday visits.',
                  ne: 'Lakshmi दैनिक सहरभित्र साइकल चलाउँछिन्, तर ठूला किनमेल र सहरबाहिर साथी भेट्न महिनामा एक-दुई पटक अझै कारसेयरिङ बुक गर्छिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum hat Tarek zu einem Carsharing-Anbieter mit festen Stationen gewechselt?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Minutenpreise seines früheren Anbieters waren zu hoch.' },
                  { key: 'b', label: 'b', text: 'Die Fahrzeuge waren bei der Übernahme oft stark verschmutzt.' },
                  { key: 'c', label: 'c', text: 'Er wollte nach der Fahrt nicht mehr lange nach einem Parkplatz suchen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Eliminated-causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'zwanzig Minuten durch mein Viertel zu kreisen, um überhaupt einen erlaubten Straßenparkplatz zu finden, hat mich wahnsinnig gemacht.',
                explain: {
                  en: 'Tarek says prices were fair and cars were surprisingly clean. What drove him to switch was circling his neighborhood for twenty minutes every evening looking for street parking.',
                  ne: 'Tarek ले भाडा ठीकै थियो र गाडी पनि सफा थिए भन्छन्। बेलुका २० मिनेटसम्म पार्किङ खोज्दै घुमिरहनुपर्ने हैरानीले उनले स्टेसनवाला सेवा रोजे।',
                },
              },
            ],
          },

          // --- TEXT 5 (Aufgaben 9–10) ---
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Schluss noch ein wichtiger Hinweis für alle, die am kommenden Samstag in die Innenstadt wollen: Von zehn bis neunzehn Uhr findet wieder der städtische Mobilitätstag statt. Projektleiterin Katrin Seifert erklärt die wichtigsten Regeln.',
                marks: [
                  ['der städtische Mobilitätstag', 'clue'],
                ],
              },
              {
                speaker: 'Frau Seifert',
                gender: 'female',
                de: 'In den sozialen Medien kursiert leider das Gerücht, dass am Samstag nicht einmal Handwerker oder Lieferwagen in die Fußgängerzone dürften. Das ist natürlich falsch: Rettungsdienste, Linienbusse und der gewerbliche Lieferverkehr haben bis neun Uhr morgens uneingeschränkte Zufahrt – nur private Personenkraftwagen bleiben außerhalb des inneren Rings.',
                marks: [
                  ['nicht einmal Handwerker oder Lieferwagen in die Fußgängerzone dürften', 'trap'],
                  ['Rettungsdienste, Linienbusse und der gewerbliche Lieferverkehr haben bis neun Uhr morgens uneingeschränkte Zufahrt', 'answer'],
                ],
              },
              {
                speaker: 'Frau Seifert',
                gender: 'female',
                de: 'Während wir im vergangenen Jahr noch vor allem Teststrecken für elektrische Tretroller aufgebaut haben, legen wir diesmal einen ganz anderen Schwerpunkt. Statt einer klassischen Fahrzeugschau richten wir an drei stark befahrenen Hauptstraßen vorübergehend geschützte Radspuren ein, und alle Anwohnerinnen können direkt vor Ort über den dauerhaften Umbau dieser Kreuzungen abstimmen.',
                marks: [
                  ['im vergangenen Jahr noch vor allem Teststrecken für elektrische Tretroller', 'trap'],
                  ['Statt einer klassischen Fahrzeugschau', 'trap'],
                  ['richten wir an drei stark befahrenen Hauptstraßen vorübergehend geschützte Radspuren ein, und alle Anwohnerinnen können direkt vor Ort über den dauerhaften Umbau dieser Kreuzungen abstimmen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Am Samstagmorgen ist auch gewerblichen Lieferfahrzeugen die Einfahrt in die Innenstadt komplett verboten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gerücht-Widerlegung-Falle',
                  en: 'Debunked-rumor trap',
                  ne: 'अफवाह खण्डनको जाल',
                },
                evidence: 'Rettungsdienste, Linienbusse und der gewerbliche Lieferverkehr haben bis neun Uhr morgens uneingeschränkte Zufahrt',
                explain: {
                  en: 'She mentions the social-media rumor only to reject it (“Das ist natürlich falsch”): commercial deliveries have unrestricted access until 9 a.m.',
                  ne: 'डेलिभरी गाडी छिर्न नपाउने कुरा सामाजिक सञ्जालको गलत हल्ला मात्र हो; बिहान ९ बजेसम्म व्यावसायिक डेलिभरी गाडीलाई पूरै प्रवेश खुला छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was steht beim diesjährigen Mobilitätstag im Mittelpunkt?',
                options: [
                  { key: 'a', label: 'a', text: 'Übungsstrecken für neue elektrische Tretroller.' },
                  { key: 'b', label: 'b', text: 'Temporäre Radspuren und direkte Bürgerabstimmungen über Kreuzungen.' },
                  { key: 'c', label: 'c', text: 'Eine große Ausstellung moderner und historischer Fahrzeuge.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Vorjahres- & Kontrast-Falle',
                  en: 'Last-year & contrast trap',
                  ne: 'पोहोरको विषय र विपरीत शब्दको जाल',
                },
                evidence: 'richten wir an drei stark befahrenen Hauptstraßen vorübergehend geschützte Radspuren ein, und alle Anwohnerinnen können direkt vor Ort über den dauerhaften Umbau dieser Kreuzungen abstimmen.',
                explain: {
                  en: 'E-scooter test tracks were last year (“im vergangenen Jahr”), and a vehicle show is explicitly excluded (“Statt”). This year focuses on pop-up bike lanes and citizen voting on three intersections.',
                  ne: 'इ-स्कुटर पोहोरको कार्यक्रम थियो र गाडी प्रदर्शनी हुँदैन (“Statt”)। यसपालि अस्थायी साइकल लेन र चोक सुधारबारे स्थानीयको प्रत्यक्ष मतदान मुख्य विषय हो।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Radiointerview (2× ZWEIMAL · 1 Clip · Aufgaben 11–16)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Radiointerview',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören im Radio ein Interview mit Sandra Breuer, Betriebsleiterin eines europäischen Nachtzug-Unternehmens, über die Rückkehr der Schlafwagen. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie viele europäische Hauptstädte verbindet das Unternehmen derzeit direkt von Deutschland aus über Nacht?',
          options: [
            { key: 'a', label: 'a', text: 'Vier Hauptstädte.' },
            { key: 'b', label: 'b', text: 'Neun Hauptstädte.' },
            { key: 'c', label: 'c', text: 'Fünfzehn Hauptstädte.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Interview',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Willkommen bei „Unterwegs in Europa“. Mein Gast heute ist Sandra Breuer, Betriebsleiterin beim europäischen Nachtzugverbund, der derzeit neun Hauptstädte direkt aus Deutschland ansteuert. Frau Breuer, vor zehn Jahren galt der Schlafwagen fast als Auslaufmodell – heute sind viele Züge Monate im Voraus ausgebucht. Liegt das vor allem daran, dass Sie preislich jeden Billigflieger unterbieten?',
                marks: [
                  ['neun Hauptstädte direkt aus Deutschland', 'clue'],
                  ['preislich jeden Billigflieger unterbieten', 'trap'],
                ],
              },
              {
                speaker: 'Frau Breuer',
                gender: 'female',
                de: 'Das wäre schön, aber beim reinen Kampfpreis können wir mit stark subventionierten Billigflügen selten mithalten, und ein europaweites Verbot kurzer Flüge gibt es bislang ja auch nicht. Den entscheidenden Schub bringt ein echter Bewusstseinswandel: Immer mehr Menschen möchten klimafreundlich verreisen, sparen sich unterwegs eine teure Hotelübernachtung und steigen morgens entspannt mitten im Zielzentrum statt an einem entlegenen Flughafen aus.',
                marks: [
                  ['mit stark subventionierten Billigflügen selten mithalten', 'trap'],
                  ['europaweites Verbot kurzer Flüge gibt es bislang ja auch nicht', 'trap'],
                  ['Immer mehr Menschen möchten klimafreundlich verreisen, sparen sich unterwegs eine teure Hotelübernachtung und steigen morgens entspannt mitten im Zielzentrum', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wenn die Nachfrage so rasant steigt, warum rollen dann nicht längst doppelt so viele Nachtzüge nach Paris, Rom oder Stockholm? Scheitert es an fehlenden Werkstätten in Süddeutschland oder unterschiedlichen Gleisbreiten?',
                marks: [
                  ['fehlenden Werkstätten in Süddeutschland oder unterschiedlichen Gleisbreiten', 'trap'],
                ],
              },
              {
                speaker: 'Frau Breuer',
                gender: 'female',
                de: 'Auf den zentralen Strecken zwischen Deutschland, Österreich, Frankreich und Italien haben wir glücklicherweise dieselbe Spurweite, und unsere Werkstätten arbeiten zuverlässig. Die eigentliche Hürde im internationalen Betrieb ist der technische Flickenteppich hinter den Kulissen: Jedes Land nutzt eigene Stromspannungen, abweichende Signalsysteme und verlangt separate behördliche Zulassungen für Lokomotiven und Sicherheitsbremsen. Das macht jede neue Grenzlinie enorm aufwendig.',
                marks: [
                  ['haben wir glücklicherweise dieselbe Spurweite', 'trap'],
                  ['unsere Werkstätten arbeiten zuverlässig', 'trap'],
                  ['Jedes Land nutzt eigene Stromspannungen, abweichende Signalsysteme und verlangt separate behördliche Zulassungen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Neu in Ihren modernen Garnituren sind die kompakten Einzel-Schlafkapseln, die sogenannten Mini-Kabinen. Wie kommen diese eigentlich bei Berufstätigen und Alleinreisenden an? Viele Geschäftsreisende schwören ja angeblich weiter auf klassische Sechserabteile.',
                marks: [
                  ['auf klassische Sechserabteile', 'trap'],
                ],
              },
              {
                speaker: 'Frau Breuer',
                gender: 'female',
                de: 'Genau das Gegenteil beobachten wir in unseren Buchungszahlen! In klassischen Sechser-Liegewagen mit fünf fremden Menschen schlafen viele Alleinreisende unruhig, während ein ganzes privates Schlafwagenabteil das Reisebudget vieler Firmen sprengt. Unsere abschließbaren Mini-Kabinen mit eigenem Leselicht, Klapptisch und Steckdose schließen genau diese Lücke: Sie bieten echte Privatsphäre zu einem bezahlbaren Einzelpreis.',
                marks: [
                  ['In klassischen Sechser-Liegewagen mit fünf fremden Menschen schlafen viele Alleinreisende unruhig', 'trap'],
                  ['Unsere abschließbaren Mini-Kabinen mit eigenem Leselicht, Klapptisch und Steckdose schließen genau diese Lücke: Sie bieten echte Privatsphäre zu einem bezahlbaren Einzelpreis', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Trotz hoher Auslastung klagen manche Kundinnen über relativ stolze Fahrpreise in der Hauptsaison. Warum bleiben Nachtzüge im Betrieb eigentlich so kostenintensiv?',
                marks: [
                  ['im Betrieb eigentlich so kostenintensiv', 'clue'],
                ],
              },
              {
                speaker: 'Frau Breuer',
                gender: 'female',
                de: 'Ein Nachtzug transportiert pro Waggon schlicht viel weniger Fahrgäste als ein voll bestuhlter Tageszug, weil Betten Platz brauchen. Vor allem aber schlagen die hohen Trassengebühren für die Nutzung der europäischen Schienennetze sowie die Zuschläge für unser geschultes Nachtpersonal kräftig zu Buche. Fluggesellschaften zahlen im grenzüberschreitenden Verkehr weder Kerosinsteuer noch vergleichbare Streckenabgaben.',
                marks: [
                  ['schlagen die hohen Trassengebühren für die Nutzung der europäischen Schienennetze sowie die Zuschläge für unser geschultes Nachtpersonal kräftig zu Buche', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Sprechen wir ehrlich über die Schwachstellen. Welche Beschwerden Ihrer Fahrgäste nehmen Sie derzeit besonders ernst – etwa den Wunsch nach warmen Menüs im Speisewagen nach Mitternacht?',
                marks: [
                  ['warmen Menüs im Speisewagen nach Mitternacht', 'trap'],
                ],
              },
              {
                speaker: 'Frau Breuer',
                gender: 'female',
                de: 'Nach Mitternacht möchten die allermeisten Gäste schlicht schlafen, und unsere Abfahrtszeiten zwischen zwanzig und zweiundzwanzig Uhr passen fast allen perfekt. Völlig berechtigt ist hingegen der Ärger über verspätete Buchungsfreigaben: Wenn Baustellenfahrpläne erst sechs Wochen vor Abfahrt feststehen und Familien ihren Sommerurlaub nicht frühzeitig reservieren können, weichen sie verständlicherweise doch wieder aufs Flugzeug aus.',
                marks: [
                  ['Nach Mitternacht möchten die allermeisten Gäste schlicht schlafen', 'trap'],
                  ['unsere Abfahrtszeiten zwischen zwanzig und zweiundzwanzig Uhr passen fast allen perfekt', 'trap'],
                  ['Völlig berechtigt ist hingegen der Ärger über verspätete Buchungsfreigaben', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Was bräuchte es politisch in den nächsten fünf Jahren, damit der Nachtzug zu einer selbstverständlichen Säule im europäischen Reiseverkehr wird?',
                marks: [
                  ['politisch in den nächsten fünf Jahren', 'clue'],
                ],
              },
              {
                speaker: 'Frau Breuer',
                gender: 'female',
                de: 'Weder eine komplette Privatisierung der Schienennetze noch der Rückbau wichtiger Regionalbahnen würde uns weiterhelfen – im Gegenteil, wir brauchen starke Zubringer. Entscheidend sind zwei handfeste Schritte: erstens ein einheitliches europäisches Buchungsportal mit durchgängigen Fahrgastrechten bei Umstiegen, und zweitens verlässliche langfristige Förderprogramme für die Anschaffung moderner Schlafwagen.',
                marks: [
                  ['Weder eine komplette Privatisierung der Schienennetze noch der Rückbau wichtiger Regionalbahnen würde uns weiterhelfen', 'trap'],
                  ['ein einheitliches europäisches Buchungsportal mit durchgängigen Fahrgastrechten bei Umstiegen, und zweitens verlässliche langfristige Förderprogramme für die Anschaffung moderner Schlafwagen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was löst laut Frau Breuer den starken Nachfrageboom bei Nachtzügen aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Preise, die dauerhaft unter denen von Billigfluggesellschaften liegen.' },
                  { key: 'b', label: 'b', text: 'Klimafreundliches Reisen kombiniert mit gesparter Hotelübernachtung und zentraler Ankunft.' },
                  { key: 'c', label: 'c', text: 'Ein neues europaweites Verbot sämtlicher Kurzstreckenflüge.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinte-Ursachen-Falle',
                  en: 'Negated-causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Immer mehr Menschen möchten klimafreundlich verreisen, sparen sich unterwegs eine teure Hotelübernachtung und steigen morgens entspannt mitten im Zielzentrum',
                explain: {
                  en: 'She rules out undercutting budget airlines and notes there is no EU-wide short-haul flight ban; travelers value green travel, saving a hotel night, and arriving downtown.',
                  ne: 'सस्तो उडानभन्दा सस्तो हुन नसक्ने र युरोपभर उडान प्रतिबन्ध पनि नभएको उनले स्पष्ट पारिन्। वातावरणमैत्री यात्रा, होटल खर्च बचत र सहरको बीचैमा पुगिने सुविधा मुख्य कारण हुन्।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Welches Hindernis erschwert neue internationale Nachtzuglinien derzeit am meisten?',
                options: [
                  { key: 'a', label: 'a', text: 'Unterschiedliche Strom-, Signal- und Zulassungssysteme in den einzelnen Ländern.' },
                  { key: 'b', label: 'b', text: 'Ein Mangel an Wartungswerkstätten im süddeutschen Raum.' },
                  { key: 'c', label: 'c', text: 'Abweichende Gleisbreiten zwischen Deutschland, Österreich und Italien.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausgeschlossene-Technik-Falle',
                  en: 'Ruled-out tech trap',
                  ne: 'नकारिएका प्राविधिक कारणको जाल',
                },
                evidence: 'Jedes Land nutzt eigene Stromspannungen, abweichende Signalsysteme und verlangt separate behördliche Zulassungen',
                explain: {
                  en: 'Track gauge is identical across those core routes and workshops run reliably. The real barrier is national voltage, signaling, and licensing differences.',
                  ne: 'पटरीको चौडाइ उस्तै छ र वर्कसप पनि राम्ररी चल्छन्। मुख्य अवरोध हरेक देशको फरक बिजुली भोल्टेज, सिग्नल र अनुमति प्रणाली हो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Wie beurteilt Frau Breuer die Resonanz auf die neuen Mini-Kabinen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie werden kaum genutzt, weil es darin keine Steckdosen gibt.' },
                  { key: 'b', label: 'b', text: 'Alleinreisende bevorzugen weiterhin offene Sechs-Personen-Abteile.' },
                  { key: 'c', label: 'c', text: 'Sie sind beliebt, weil sie geschützte Privatsphäre zu einem bezahlbaren Preis bieten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil-der-Vermutung-Falle',
                  en: 'Opposite-of-guess trap',
                  ne: 'अनुमानको उल्टो जाल',
                },
                evidence: 'Unsere abschließbaren Mini-Kabinen mit eigenem Leselicht, Klapptisch und Steckdose schließen genau diese Lücke: Sie bieten echte Privatsphäre zu einem bezahlbaren Einzelpreis.',
                explain: {
                  en: 'The mini-cabins include power sockets and solve the discomfort of 6-person compartments by offering lockable privacy at an affordable solo rate.',
                  ne: 'मिनी-क्याबिनमा प्लग र बत्ती दुवै छ र ६ जनाको डिब्बाभन्दा फरक, किफायती भाडामै सुरक्षित गोपनीयता पाइने भएकाले निकै रुचाइएका छन्।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Warum sind Nachtzüge im laufenden Betrieb verhältnismäßig teuer?',
                options: [
                  { key: 'a', label: 'a', text: 'Wegen hoher Gebühren für die Gleisnutzung und Zuschlägen für Nachtpersonal.' },
                  { key: 'b', label: 'b', text: 'Weil die Züge im Sommerhalbjahr nur zur Hälfte ausgelastet sind.' },
                  { key: 'c', label: 'c', text: 'Weil Eisenbahnunternehmen zusätzliche Kerosinsteuern abführen müssen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Steuer-Verwechslungs-Falle',
                  en: 'Tax-subject swap trap',
                  ne: 'करको विषय साटिने जाल',
                },
                evidence: 'schlagen die hohen Trassengebühren für die Nutzung der europäischen Schienennetze sowie die Zuschläge für unser geschultes Nachtpersonal kräftig zu Buche.',
                explain: {
                  en: 'Track access fees (“Trassengebühren”) and trained night-shift staff allowances drive costs up; kerosene tax is what international airlines avoid.',
                  ne: 'रेल ट्र्याक प्रयोग शुल्क (“Trassengebühren”) र रातिको कर्मचारी भत्ताले खर्च बढाउँछ; केरोसिन कर त हवाई कम्पनीले नतिर्ने सन्दर्भमा आएको हो।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welche Kundenkritik hält Frau Breuer für besonders berechtigt?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass es nach Mitternacht keine warmen Gerichte im Zug gibt.' },
                  { key: 'b', label: 'b', text: 'Dass Tickets wegen Baustellen oft zu spät zur Buchung freigegeben werden.' },
                  { key: 'c', label: 'c', text: 'Dass die Züge abends deutlich zu früh abfahren.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Widerlegte-Beschwerden-Falle',
                  en: 'Dismissed-complaints trap',
                  ne: 'खण्डन गरिएका गुनासाको जाल',
                },
                evidence: 'Völlig berechtigt ist hingegen der Ärger über verspätete Buchungsfreigaben: Wenn Baustellenfahrpläne erst sechs Wochen vor Abfahrt feststehen',
                explain: {
                  en: 'Passengers want sleep after midnight and like 8–10 p.m. departures. The truly justified complaint is late ticket release caused by unresolved construction timetables.',
                  ne: 'मध्यरातपछि मान्छे सुत्न चाहन्छन् र बेलुका ८–१० बजेको समय ठीकै छ। निर्माण कार्यका कारण ६ हप्ताअघि मात्र टिकट खुल्ने समस्याचाहिँ साँच्चै जायज गुनासो हो।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welche politische Unterstützung fordert Frau Breuer für die Zukunft?',
                options: [
                  { key: 'a', label: 'a', text: 'Die vollständige Privatisierung aller europäischen Schienennetze.' },
                  { key: 'b', label: 'b', text: 'Die Streichung kleiner Regionalbahnen zugunsten schneller Fernzüge.' },
                  { key: 'c', label: 'c', text: 'Ein einheitliches europäisches Buchungsportal und langfristige Mittel für neue Wagen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weder-noch-Ausschluss',
                  en: 'Rejected-extremes trap',
                  ne: '“weder … noch” अस्वीकार जाल',
                },
                evidence: 'ein einheitliches europäisches Buchungsportal mit durchgängigen Fahrgastrechten bei Umstiegen, und zweitens verlässliche langfristige Förderprogramme für die Anschaffung moderner Schlafwagen.',
                explain: {
                  en: 'She rejects both privatizing tracks and cutting regional feeder trains, calling instead for one unified European booking portal and stable funding for new sleeper coaches.',
                  ne: 'उनले निजीकरण र क्षेत्रीय रेल हटाउने दुवै विचार नकार्दै साझा युरोपेली बुकिङ पोर्टल र नयाँ स्लिपर डिब्बा किन्न दीर्घकालीन लगानी माग गर्छिन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Gesprächsrunde (1× EINMAL · 3 Sprecher · Aufgaben 17–22)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Gesprächsrunde',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Autonomes Fahren – Chance oder Irrweg für unsere Städte?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin (a), der Ingenieur Markus Weber (b) oder die Verkehrssoziologin Dr. Katja Sommer (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Gesprächsrunde zum Thema autonomes Fahren?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
            { key: 'b', label: 'b', text: 'Markus Weber (Ingenieur)' },
            { key: 'c', label: 'c', text: 'Dr. Katja Sommer (Verkehrssoziologin)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Herzlich willkommen zu unserer Gesprächsrunde über Mobilität von morgen. Heute diskutieren wir über selbstfahrende Fahrzeuge. Bei mir im Studio sind der Entwickler Markus Weber und die Verkehrssoziologin Doktor Katja Sommer. Frau Sommer, manche Hersteller versprechen, dass autonome Autos bald den Stau in unseren Innenstädten beseitigen. Teilen Sie diesen Optimismus?',
                marks: [
                  ['dass autonome Autos bald den Stau in unseren Innenstädten beseitigen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Katja Sommer (Verkehrssoziologin)',
                gender: 'female',
                de: 'Da bin ich ausgesprochen skeptisch. Wenn wir einfach private Benziner durch private Roboterautos ersetzen, verschwindet kein einziger Stau – im Gegenteil: Viele Fahrzeuge würden nach dem Aussteigen ihrer Besitzer leer durch die Stadt kreisen, um Parkgebühren zu sparen oder Kinder abzuholen, was das Verkehrsaufkommen sogar weiter aufbläht.',
                marks: [
                  ['verschwindet kein einziger Stau', 'answer'],
                  ['würden nach dem Aussteigen ihrer Besitzer leer durch die Stadt kreisen', 'clue'],
                ],
              },
              {
                speaker: 'Markus Weber (Ingenieur)',
                gender: 'male',
                de: 'In diesem Punkt stimme ich Frau Sommer sogar zu: Das vollautonome Privatauto in engen historischen Altstädten steht kurzfristig gar nicht an erster Stelle. Den größten realistischen Nutzen sehe ich vielmehr bei elektrischen Kleinbussen auf festen Zubringerlinien in Außenbezirken sowie bei automatisierten Lastwagen auf klar markierten Autobahnkorridoren.',
                marks: [
                  ['stimme ich Frau Sommer sogar zu', 'trap'],
                  ['Den größten realistischen Nutzen sehe ich vielmehr bei elektrischen Kleinbussen auf festen Zubringerlinien in Außenbezirken sowie bei automatisierten Lastwagen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Ich muss schmunzeln, weil ich im vergangenen Herbst in Hamburg selbst zum ersten Mal in einem solchen autonomen Testbus mitgefahren bin. Technisch lief alles erstaunlich ruhig, aber als plötzlich eine einzige Taube vor die Stoßstange flatterte, legte der Bus eine derart vorsichtige Vollbremsung hin, dass alle acht Fahrgäste gleichzeitig lachen mussten.',
                marks: [
                  ['im vergangenen Herbst in Hamburg selbst zum ersten Mal in einem solchen autonomen Testbus mitgefahren bin', 'answer'],
                  ['legte der Bus eine derart vorsichtige Vollbremsung hin', 'clue'],
                ],
              },
              {
                speaker: 'Markus Weber (Ingenieur)',
                gender: 'male',
                de: 'Ja, im Zweifel bremst die Software lieber einmal zu viel als zu wenig! Aber ehrlich gesagt sollten wir die aktuellen technischen Grenzen nicht kleinreden. Bei dichtem Schneefall, tiefstehender Sonne oder provisorischen gelben Baustellenmarkierungen stoßen selbst moderne Laser- und Kamerasensoren nach wie vor an spürbare Grenzen.',
                marks: [
                  ['Bei dichtem Schneefall, tiefstehender Sonne oder provisorischen gelben Baustellenmarkierungen stoßen selbst moderne Laser- und Kamerasensoren nach wie vor an spürbare Grenzen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Katja Sommer (Verkehrssoziologin)',
                gender: 'female',
                de: 'Und genau wenn in solchen heiklen Momenten doch ein Unfall passiert, klafft rechtlich noch eine große Lücke. Wer haftet im Ernstfall eigentlich – der Fahrzeughersteller, der Softwareanbieter, der städtische Verkehrsbetrieb oder die Person auf dem Rücksitz? Solange diese Versicherungs- und Haftungsfragen nicht glasklar geregelt sind, wird das Vertrauen der Bevölkerung gering bleiben.',
                marks: [
                  ['Wer haftet im Ernstfall eigentlich', 'clue'],
                  ['Solange diese Versicherungs- und Haftungsfragen nicht glasklar geregelt sind, wird das Vertrauen der Bevölkerung gering bleiben', 'answer'],
                ],
              },
              {
                speaker: 'Markus Weber (Ingenieur)',
                gender: 'male',
                de: 'Deutschland hat zumindest für den liniengebundenen Betrieb bereits einen gesetzlichen Rahmen mit menschlicher Fernaufsicht geschaffen, sodass bei Unsicherheit sofort jemand in der Leitstelle eingreifen kann.',
                marks: [
                  ['gesetzlichen Rahmen mit menschlicher Fernaufsicht', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Zum Schluss möchte ich noch eine Perspektive einbringen, die mich bei der Vorbereitung dieser Sendung sehr beeindruckt hat. Laut einer aktuellen Umfrage großer Sozialverbände verbinden vor allem ältere Menschen und Fahrgäste mit Seh- oder Gehbehinderung große Hoffnungen mit autonomen Kleinbussen, weil sie dadurch endlich wieder unabhängig von Angehörigen unterwegs sein könnten.',
                marks: [
                  ['Laut einer aktuellen Umfrage großer Sozialverbände verbinden vor allem ältere Menschen und Fahrgäste mit Seh- oder Gehbehinderung große Hoffnungen mit autonomen Kleinbussen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Katja Sommer (Verkehrssoziologin)',
                gender: 'female',
                de: 'Das ist ein wunderbares Ziel – vorausgesetzt, die Fahrzeuge sind barrierefrei gestaltet und bleiben Teil eines bezahlbaren öffentlichen Nahverkehrs.',
                marks: [
                  ['Teil eines bezahlbaren öffentlichen Nahverkehrs', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Vielen Dank an Sie beide für diese sachliche und aufschlussreiche Diskussion!',
                marks: [
                  ['Vielen Dank an Sie beide', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer warnt davor, dass private selbstfahrende Autos durch Leerfahrten sogar noch mehr Stau verursachen könnten?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Markus Weber (Ingenieur)' },
                  { key: 'c', label: 'c', text: 'Dr. Katja Sommer (Verkehrssoziologin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Agreement vs. originator trap',
                  ne: 'सहमति जनाउने र मूल तर्क राख्ने छुट्याउने जाल',
                },
                evidence: 'Wenn wir einfach private Benziner durch private Roboterautos ersetzen, verschwindet kein einziger Stau – im Gegenteil: Viele Fahrzeuge würden nach dem Aussteigen ihrer Besitzer leer durch die Stadt kreisen',
                explain: {
                  en: 'Markus Weber briefly agrees afterwards, but Dr. Katja Sommer originates the argument that empty private robot cars cruising around would actually increase congestion.',
                  ne: 'Markus Weber ले पछि सहमति जनाए पनि खाली रोबोट कार सहरमा घुम्दा जाम झन् बढ्छ भन्ने मुख्य तर्क Dr. Katja Sommer को हो।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer erwartet den größten nahen Nutzen bei festen Zubringerbussen und im Güterverkehr?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Markus Weber (Ingenieur)' },
                  { key: 'c', label: 'c', text: 'Dr. Katja Sommer (Verkehrssoziologin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Berufsrollen-Zuordnung',
                  en: 'Engineer-application match',
                  ne: 'व्यावहारिक उपयोग छुट्याउने प्रश्न',
                },
                evidence: 'Den größten realistischen Nutzen sehe ich vielmehr bei elektrischen Kleinbussen auf festen Zubringerlinien in Außenbezirken sowie bei automatisierten Lastwagen auf klar markierten Autobahnkorridoren.',
                explain: {
                  en: 'Engineer Markus Weber highlights fixed-route electric feeder shuttles in outer districts and automated trucks on highway corridors as the most realistic near-term use cases.',
                  ne: 'इन्जिनियर Markus Weber ले बाहिरी बस्तीका निश्चित रुटका इलेक्ट्रिक मिनीबस र राजमार्गका मालवाहक ट्रकमा तत्काल सबैभन्दा धेरै फाइदा देख्छन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer erzählt von einer eigenen Mitfahrt in einem selbstfahrenden Testbus?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Markus Weber (Ingenieur)' },
                  { key: 'c', label: 'c', text: 'Dr. Katja Sommer (Verkehrssoziologin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderator-Überraschung',
                  en: 'Unexpected-host anecdote',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'weil ich im vergangenen Herbst in Hamburg selbst zum ersten Mal in einem solchen autonomen Testbus mitgefahren bin.',
                explain: {
                  en: 'The host (Frau Albers) shares her own personal story of riding an autonomous pilot bus in Hamburg that braked abruptly for a pigeon.',
                  ne: 'कार्यक्रम प्रस्तोता Frau Albers आफैँले अघिल्लो शरदमा ह्याम्बर्गमा स्वचालित टेस्ट बस चढेको र परेवा देखेर बसले झ्याप्प ब्रेक हानेको अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer weist offen auf technische Schwächen von Sensoren bei schlechtem Wetter hin?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Markus Weber (Ingenieur)' },
                  { key: 'c', label: 'c', text: 'Dr. Katja Sommer (Verkehrssoziologin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Rollenklischee-Falle',
                  en: 'Stereotype-swap trap',
                  ne: 'पेशा हेरेर उल्टो अनुमान गर्ने जाल',
                },
                evidence: 'Bei dichtem Schneefall, tiefstehender Sonne oder provisorischen gelben Baustellenmarkierungen stoßen selbst moderne Laser- und Kamerasensoren nach wie vor an spürbare Grenzen.',
                explain: {
                  en: 'You might guess the skeptical sociologist criticizes the sensors, but it is engineer Markus Weber who candidly admits snow, glare, and yellow construction lines still challenge them.',
                  ne: 'आलोचक समाजशास्त्रीले भनिन् जस्तो लाग्न सक्छ, तर बाक्लो हिउँ र निर्माण चिह्नमा सेन्सर अझै कमजोर हुने कुरा इन्जिनियर Markus Weber आफैँ स्वीकार्छन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer hält ungeklärte Haftungs- und Versicherungsfragen für ein Hindernis für das Vertrauen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Markus Weber (Ingenieur)' },
                  { key: 'c', label: 'c', text: 'Dr. Katja Sommer (Verkehrssoziologin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Rechtsfrage-Zuordnung',
                  en: 'Liability-debate split',
                  ne: 'कानुनी दायित्वको प्रश्न छुट्याउने',
                },
                evidence: 'Solange diese Versicherungs- und Haftungsfragen nicht glasklar geregelt sind, wird das Vertrauen der Bevölkerung gering bleiben.',
                explain: {
                  en: 'Dr. Katja Sommer warns that until it is crystal clear who is liable after a crash (maker, software firm, operator, or rider), public trust will stay low.',
                  ne: 'दुर्घटना हुँदा कसको जिम्मेवारी हुने र बिमा कसरी चल्ने स्पष्ट नभएसम्म जनविश्वास बढ्दैन भन्ने चेतावनी Dr. Katja Sommer को हो।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer zitiert eine Erhebung zu den Hoffnungen mobilitätseingeschränkter Menschen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Markus Weber (Ingenieur)' },
                  { key: 'c', label: 'c', text: 'Dr. Katja Sommer (Verkehrssoziologin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Stimme-Falle',
                  en: 'Late-turn attribution trap',
                  ne: 'अन्तिमतिरको पालो छुटाउने जाल',
                },
                evidence: 'Laut einer aktuellen Umfrage großer Sozialverbände verbinden vor allem ältere Menschen und Fahrgäste mit Seh- oder Gehbehinderung große Hoffnungen mit autonomen Kleinbussen',
                explain: {
                  en: 'Near the close of the program, the host introduces the welfare-association survey showing elderly and visually or mobility-impaired citizens hope for greater independence.',
                  ne: 'छलफलको अन्त्यतिर प्रस्तोता Frau Albers ले ज्येष्ठ नागरिक र अपाङ्गता भएका यात्रुले आफ्नै भरमा यात्रा गर्ने आशा राखेको सर्वेक्षण सुनाउँछिन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 4 · Vortrag (2× ZWEIMAL · 1 Clip · Aufgaben 23–30)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Vortrag',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören einen Vortrag der Stadt- und Verkehrsplanerin Prof. Dr. Andrea Brandt über verkehrsberuhigte Viertel und die städtische Verkehrswende in Europa. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Auf welcher Veranstaltung hält Prof. Dr. Brandt ihren Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer internationalen Automobilmesse.' },
            { key: 'b', label: 'b', text: 'Bei einem Kongress für nachhaltige Stadtentwicklung.' },
            { key: 'c', label: 'c', text: 'Bei einer Tagung für Fahrschulen und Fahrlehrer.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Brandt',
                gender: 'female',
                de: 'Sehr geehrte Damen und Herren, ich freue mich sehr, heute hier auf diesem Kongress für nachhaltige Stadtentwicklung zu Ihnen zu sprechen. Gleich am Anfang möchte ich mit einem hartnäckigen Missverständnis aufräumen: Bei der städtischen Verkehrswende geht es keineswegs darum, den Menschen auf dem Land pauschal das Auto zu verbieten.',
                marks: [
                  ['Kongress für nachhaltige Stadtentwicklung', 'clue'],
                  ['den Menschen auf dem Land pauschal das Auto zu verbieten', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Brandt',
                gender: 'female',
                de: 'Vielmehr steht im Kern eine gerechtere Aufteilung des knappen öffentlichen Straßenraums in dicht besiedelten Vierteln. Jahrzehntelang erhielten fahrende und parkende Privatautos weit über sechzig Prozent der städtischen Verkehrsfläche, während sich Fußgängerinnen, Kinderwagen, Radfahrende und Straßenbahnen den engen Rest teilen mussten.',
                marks: [
                  ['steht im Kern eine gerechtere Aufteilung des knappen öffentlichen Straßenraums in dicht besiedelten Vierteln', 'answer'],
                  ['weit über sechzig Prozent der städtischen Verkehrsfläche', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Brandt',
                gender: 'female',
                de: 'Ein aufschlussreicher Blick nach Paris und Barcelona zeigt, wie schnell sich Befürchtungen in der Praxis auflösen können. Vor dem Start der dortigen verkehrsberuhigten Quartiere fürchteten viele Ladenbesitzer dramatische Umsatzeinbußen durch wegfallende Parkplätze. Unabhängige Auswertungen zwei Jahre später belegten jedoch das genaue Gegenteil: Weil Menschen lieber durch ruhige, begrünte Straßen schlendern, stiegen die Umsätze von Bäckereien, Buchläden und Cafés spürbar an.',
                marks: [
                  ['fürchteten viele Ladenbesitzer dramatische Umsatzeinbußen durch wegfallende Parkplätze', 'trap'],
                  ['stiegen die Umsätze von Bäckereien, Buchläden und Cafés spürbar an', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Brandt',
                gender: 'female',
                de: 'Neben dem wirtschaftlichen Effekt gewinnen gesundheitliche Vorteile immer stärker an Gewicht. Wo Durchgangsverkehr aus Wohnstraßen herausgehalten und dunkler Asphalt durch Schatten spendende Stadtbäume ersetzt wird, sinken nicht nur Lärm und Feinstaub. In sommerlichen Hitzewellen messen wir in solchen Straßen bis zu drei Grad kühlere Temperaturen – ein enormer Schutz gerade für ältere Anwohnerinnen und Anwohner.',
                marks: [
                  ['In sommerlichen Hitzewellen messen wir in solchen Straßen bis zu drei Grad kühlere Temperaturen – ein enormer Schutz gerade für ältere Anwohnerinnen und Anwohner', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Brandt',
                gender: 'female',
                de: 'Warum geraten ähnliche Modellprojekte in deutschen Städten dennoch immer wieder in heftige Kritik oder werden vorzeitig abgebrochen? Am regnerischen Wetter liegt das sicher nicht – in Kopenhagen regnet es ebenso oft. Der häufigste Planungsfehler besteht darin, dass Verwaltungen über Nacht Poller aufstellen, ohne zuvor die Bustakte zu verdichten und die Betroffenen frühzeitig an einen Tisch zu holen.',
                marks: [
                  ['Am regnerischen Wetter liegt das sicher nicht', 'trap'],
                  ['dass Verwaltungen über Nacht Poller aufstellen, ohne zuvor die Bustakte zu verdichten und die Betroffenen frühzeitig an einen Tisch zu holen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Brandt',
                gender: 'female',
                de: 'Besonders ernst nehmen müssen Kommunen dabei die berechtigten Einwände von Handwerksbetrieben und ambulanten Pflegediensten. Ein Elektriker mit schwerer Ausrüstung kann nicht drei Häuserblocks entfernt parken. Erfolgreiche Städte lösen das pragmatisch: Sie reservieren digitale Ladezonen exklusiv für Gewerbe und Pflegekräfte und fördern gleichzeitig wendige elektrische Lastenräder mit Anhängern für schnelle Einsätze im Zentrum.',
                marks: [
                  ['Sie reservieren digitale Ladezonen exklusiv für Gewerbe und Pflegekräfte und fördern gleichzeitig wendige elektrische Lastenräder mit Anhängern', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Brandt',
                gender: 'female',
                de: 'Ebenso zentral ist die soziale Gerechtigkeit für Familien aus den Außenbezirken, die sich die hohen Mieten im Stadtzentrum schlicht nicht leisten können. Wer Parkraum in der Innenstadt reduziert, muss im selben Schritt bezahlbare Umsteigeparkplätze an den Stadtrandbahnhöfen schaffen und verlässliche Zehn-Minuten-Takte bei S-Bahnen und Regionalzügen garantieren.',
                marks: [
                  ['bezahlbare Umsteigeparkplätze an den Stadtrandbahnhöfen schaffen und verlässliche Zehn-Minuten-Takte bei S-Bahnen und Regionalzügen garantieren', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Brandt',
                gender: 'female',
                de: 'Für kommunale Entscheidungsträger empfehle ich daher statt zehnjähriger theoretischer Gutachten ein praxisnahes Vorgehen: zeitlich befristete sechsmonatige Testphasen mit versetzbaren Pflanzkübeln. Begleitet von offenen Messdaten zu Lärm, Luftqualität und Verkehr können Bürgerinnen die Veränderung selbst erleben und konkrete Nachbesserungen vorschlagen, bevor der erste Beton gegossen wird.',
                marks: [
                  ['statt zehnjähriger theoretischer Gutachten', 'trap'],
                  ['zeitlich befristete sechsmonatige Testphasen mit versetzbaren Pflanzkübeln. Begleitet von offenen Messdaten zu Lärm, Luftqualität und Verkehr können Bürgerinnen die Veränderung selbst erleben und konkrete Nachbesserungen vorschlagen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Brandt',
                gender: 'female',
                de: 'Lassen Sie mich zum Schluss eines betonen: Ein ideologischer Grabenkrieg zwischen Autofahrern und Radfahrenden bringt keine einzige Stadt voran. Die Verkehrswende gelingt genau dann, wenn klimafreundliche Mobilität im Alltag schlicht zur einfachsten, sichersten und angenehmsten Wahl für alle wird. Herzlichen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['Ein ideologischer Grabenkrieg zwischen Autofahrern und Radfahrenden bringt keine einzige Stadt voran', 'trap'],
                  ['wenn klimafreundliche Mobilität im Alltag schlicht zur einfachsten, sichersten und angenehmsten Wahl für alle wird', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Was stellt Prof. Dr. Brandt zu Beginn über das Ziel der städtischen Verkehrswende richtig?',
                options: [
                  { key: 'a', label: 'a', text: 'Privatautos sollen auf dem Land schrittweise verboten werden.' },
                  { key: 'b', label: 'b', text: 'Es geht vor allem um eine gerechtere Verteilung knapper Straßenflächen.' },
                  { key: 'c', label: 'c', text: 'Fußgänger verfügen heute bereits über mehr als sechzig Prozent der Straßen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Differenzierungs-Falle',
                  en: 'Core-goal clarification trap',
                  ne: 'मुख्य उद्देश्य छुट्याउने जाल',
                },
                evidence: 'Vielmehr steht im Kern eine gerechtere Aufteilung des knappen öffentlichen Straßenraums in dicht besiedelten Vierteln.',
                explain: {
                  en: 'She rejects banning rural cars, and notes private cars (not pedestrians) have held over 60% of street space; the core goal is fairer redistribution of scarce urban road space.',
                  ne: 'गाउँमा कार प्रतिबन्ध लगाउने कुरा उनले सिधै काटिन् र ६०% भन्दा बढी ठाउँ त निजी कारले ओगटेको थियो। मुख्य लक्ष्य साँघुरो सहरको सडक सबैका लागि न्यायोचित बाँडफाँड गर्नु हो।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Welche Folgen hatten verkehrsberuhigte Quartiere laut Auswertungen in Paris und Barcelona für den Einzelhandel?',
                options: [
                  { key: 'a', label: 'a', text: 'Viele Bäckereien, Buchläden und Cafés verzeichneten höhere Umsätze.' },
                  { key: 'b', label: 'b', text: 'Zahlreiche kleine Geschäfte erlitten starke Einbußen wegen fehlender Parkplätze.' },
                  { key: 'c', label: 'c', text: 'Ladenbesitzer mussten ihre Öffnungszeiten deutlich verkürzen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Befürchtung-vs.-Ergebnis-Falle',
                  en: 'Fear-vs.-outcome trap',
                  ne: 'सुरुको डर र वास्तविक नतिजा बीचको जाल',
                },
                evidence: 'Weil Menschen lieber durch ruhige, begrünte Straßen schlendern, stiegen die Umsätze von Bäckereien, Buchläden und Cafés spürbar an.',
                explain: {
                  en: 'Falling sales was only the initial fear before the rollout. Two years later, independent data showed local bakeries, bookshops, and cafés earned noticeably more.',
                  ne: 'व्यापार घट्ने डर त सुरुमा मात्र थियो; दुई वर्षपछिको नतिजाले शान्त र हरियाली सडकमा बेकरी, किताब पसल र क्याफेको बिक्री झन् बढेको देखायो।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Welchen gesundheitlichen Vorteil entsiegelter und begrünter Straßen hebt die Referentin hervor?',
                options: [
                  { key: 'a', label: 'a', text: 'Deutlich geringere Heizkosten in Altbauten während des Winters.' },
                  { key: 'b', label: 'b', text: 'Schnellere Fahrzeiten für den überregionalen Durchgangsverkehr.' },
                  { key: 'c', label: 'c', text: 'Kühlere Sommertemperaturen als Schutz für ältere Anwohner bei Hitzewellen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Plausible-Erfindung-Falle',
                  en: 'Plausible-invention trap',
                  ne: 'पाठमै नभएको अनुमानित जाल',
                },
                evidence: 'In sommerlichen Hitzewellen messen wir in solchen Straßen bis zu drei Grad kühlere Temperaturen – ein enormer Schutz gerade für ältere Anwohnerinnen und Anwohner.',
                explain: {
                  en: 'Replacing dark asphalt with shade trees cools streets by up to 3 °C during summer heatwaves, protecting elderly residents.',
                  ne: 'कालो पिच हटाएर रूख रोप्दा गर्मीको लहरमा ३ डिग्रीसम्म शीतल हुन्छ, जसले ज्येष्ठ नागरिकको स्वास्थ्य जोगाउँछ।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Worin liegt laut Prof. Dr. Brandt die häufigste Ursache für gescheiterte Projekte in deutschen Städten?',
                options: [
                  { key: 'a', label: 'a', text: 'In plötzlichen Sperrungen ohne vorherigen Nahverkehrsausbau und Bürgerbeteiligung.' },
                  { key: 'b', label: 'b', text: 'Im feuchteren Klima im Vergleich zu skandinavischen Städten.' },
                  { key: 'c', label: 'c', text: 'In fehlenden gesetzlichen Vorschriften für versenkbare Poller.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausgeschlossener-Grund-Falle',
                  en: 'Dismissed-cause trap',
                  ne: 'नकारिएको कारणको जाल',
                },
                evidence: 'Der häufigste Planungsfehler besteht darin, dass Verwaltungen über Nacht Poller aufstellen, ohne zuvor die Bustakte zu verdichten und die Betroffenen frühzeitig an einen Tisch zu holen.',
                explain: {
                  en: 'She dismisses rainy weather (Copenhagen gets just as much rain). The real mistake is installing bollards overnight without upgrading bus frequencies or consulting residents first.',
                  ne: 'पानी पर्ने मौसम कारण होइन (कोपनहेगनमा पनि उस्तै पानी पर्छ)। बस सेवा नबढाई र स्थानीयसँग छलफल नगरी रातारात बाटो बन्द गर्नु मुख्य गल्ती हो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Wie gehen erfolgreiche Städte auf die Bedürfnisse von Handwerkern und Pflegediensten ein?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit einer Verlegung aller Handwerksarbeiten in die Nachtstunden.' },
                  { key: 'b', label: 'b', text: 'Mit reservierten digitalen Ladezonen und geförderten E-Lastenrädern.' },
                  { key: 'c', label: 'c', text: 'Mit kostenlosem Parken für sämtliche Privatwagen in Wohngebieten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Konkrete-Lösung-Suche',
                  en: 'Specific-solution match',
                  ne: 'ठोस समाधान पहिचान',
                },
                evidence: 'Sie reservieren digitale Ladezonen exklusiv für Gewerbe und Pflegekräfte und fördern gleichzeitig wendige elektrische Lastenräder mit Anhängern',
                explain: {
                  en: 'Cities reserve digital loading zones strictly for trades and home-care staff while subsidizing agile electric cargo bikes with trailers.',
                  ne: 'सफल सहरहरूले प्राविधिक र स्वास्थ्यकर्मीका लागि विशेष डिजिटल पार्किङ क्षेत्र छुट्याउँछन् र इलेक्ट्रिक कार्गो साइकलमा अनुदान दिन्छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Welche Maßnahme verlangt die Referentin aus Gründen der sozialen Fairness für Außenbezirke?',
                options: [
                  { key: 'a', label: 'a', text: 'Höhere Parkgebühren an Bahnhöfen am Stadtrand.' },
                  { key: 'b', label: 'b', text: 'Staatliche Umzugsprämien für Familien ins Stadtzentrum.' },
                  { key: 'c', label: 'c', text: 'Bezahlbare Umsteigeparkplätze und dichte S-Bahn-Takte am Stadtrand.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil-Verzerrung-Falle',
                  en: 'Opposite-policy distortion',
                  ne: 'नीति उल्ट्याउने जाल',
                },
                evidence: 'bezahlbare Umsteigeparkplätze an den Stadtrandbahnhöfen schaffen und verlässliche Zehn-Minuten-Takte bei S-Bahnen und Regionalzügen garantieren.',
                explain: {
                  en: 'To stay fair to outer-suburb families priced out of downtown rents, inner-city parking cuts must be paired with affordable suburban Park-and-Ride lots and 10-minute rail intervals.',
                  ne: 'सहरभित्रको महँगो भाडा तिर्न नसक्ने बाहिरी बस्तीका परिवारका लागि सस्तो पार्किङ र हरेक १० मिनेटमा चल्ने भरपर्दो रेल सेवा बनाउनुपर्छ।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welches Verfahren empfiehlt Prof. Dr. Brandt vor endgültigen Straßenumbauten?',
                options: [
                  { key: 'a', label: 'a', text: 'Zehnjährige theoretische Gutachten ohne frühe Bürgerbeteiligung.' },
                  { key: 'b', label: 'b', text: 'Sechsmonatige Testphasen mit offenen Messdaten und Mitsprache der Bürger.' },
                  { key: 'c', label: 'c', text: 'Sofortige dauerhafte Bauarbeiten ohne vorherige Erprobung.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Statt-Kontrast-Falle',
                  en: '“Instead of” contrast trap',
                  ne: '“statt” विपरीत शब्दको जाल',
                },
                evidence: 'zeitlich befristete sechsmonatige Testphasen mit versetzbaren Pflanzkübeln. Begleitet von offenen Messdaten zu Lärm, Luftqualität und Verkehr können Bürgerinnen die Veränderung selbst erleben und konkrete Nachbesserungen vorschlagen',
                explain: {
                  en: 'Instead of 10-year theoretical studies, she recommends transparent 6-month trials with movable planters, open data, and citizen suggestions before pouring permanent concrete.',
                  ne: 'दस वर्षे सैद्धान्तिक अध्ययनको सट्टा ६ महिने अस्थायी परीक्षण गरेर हल्ला र हावाको गुणस्तरसम्बन्धी खुला तथ्यांकसहित नागरिकको सुझाव लिन उनले सुझाउँछिन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welche zentrale Schlussfolgerung zieht die Referentin am Ende ihres Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Klimafreundliche Mobilität setzt sich durch, wenn sie die einfachste und sicherste Alltagsoption wird.' },
                  { key: 'b', label: 'b', text: 'Harte Konflikte zwischen Autofahrern und Radfahrern beschleunigen nötige Reformen.' },
                  { key: 'c', label: 'c', text: 'Städte sollten den öffentlichen Nahverkehr komplett privaten Firmen überlassen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Extrem-These-Falle',
                  en: 'Extreme-conclusion trap',
                  ne: 'अतिवादी निष्कर्षको जाल',
                },
                evidence: 'Die Verkehrswende gelingt genau dann, wenn klimafreundliche Mobilität im Alltag schlicht zur einfachsten, sichersten und angenehmsten Wahl für alle wird.',
                explain: {
                  en: 'She says ideological trench warfare achieves nothing; the mobility shift succeeds when green travel becomes the easiest, safest, and most pleasant everyday option.',
                  ne: 'कारचालक र साइकलचालकबीचको विवादले केही हुँदैन; वातावरणमैत्री यात्रा नै सबैभन्दा सजिलो, सुरक्षित र आरामदायी विकल्प बन्दा मात्र परिवर्तन सफल हुन्छ।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 2 · LESEN (65 Minuten · 5 Teile · 30 Aufgaben)
  // ===========================================================================
  lesen: {
    minutes: 65,
    parts: [
      // -----------------------------------------------------------------------
      // LESEN TEIL 1 · Vier Standpunkte (4 Blogbeiträge a–d · Aufgaben 1–9)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Vier Standpunkte',
        suggestedMin: 18,
        directionsDe:
          'Sie lesen in einem Mobilitäts-Blog vier Beiträge zum Thema „Wie verändert das Deutschlandticket unseren Alltag?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person hat dank des Deutschlandtickets das Zweitauto der Familie verkauft?',
          options: [
            { key: 'a', label: 'a', text: 'Hendrik' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Sabine Lindner' },
            { key: 'd', label: 'd', text: 'Matteo' },
          ],
          answer: 'c',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Das Deutschlandticket im Alltag',
            cards: [
              {
                key: 'a',
                title: 'Hendrik (41, Außendienstmitarbeiter aus einer Kleinstadt)',
                meta: 'Mobilitätsforum · vor 4 Stunden',
                de: 'In den Großstädten wird das Deutschlandticket zu Recht gefeiert, aber in meiner kleinen Gemeinde auf dem Land sieht die Wirklichkeit anders aus. Da der letzte Linienbus aus dem Nachbarort schon um halb acht abends fährt, komme ich an Arbeitstagen leider nach wie vor nicht ohne mein Auto aus. Trotzdem habe ich das Abo behalten: Für spontane Wochenendausflüge in andere Bundesländer ist es schlicht genial, weil das lästige Studium fremder Tarifzonen und Automaten komplett wegfällt.',
                marks: [
                  ['Da der letzte Linienbus aus dem Nachbarort schon um halb acht abends fährt, komme ich an Arbeitstagen leider nach wie vor nicht ohne mein Auto aus', 'answer'],
                  ['Für spontane Wochenendausflüge in andere Bundesländer ist es schlicht genial, weil das lästige Studium fremder Tarifzonen und Automaten komplett wegfällt', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (26, Pflegefachkraft in Ausbildung in München)',
                meta: 'Mobilitätsforum · gestern',
                de: 'Für mich war der Start des Deutschlandtickets eine echte finanzielle Befreiung. Früher habe ich fast hundertvierzig Euro im Monat allein für meine Pendelstrecke zwischen meiner Wohnung im Umland und der Klinik bezahlt – heute spare ich Monat für Monat einen spürbaren Betrag. Einziger Wermutstropfen: An sonnigen Wochenenden sind die Regionalzüge Richtung Alpen oft hoffnungslos überfüllt, was nach einer anstrengenden Frühschicht ziemlich zermürbend ist. Außerdem verunsichert mich der jährliche politische Streit zwischen Bund und Ländern über die Finanzierung, weil man nie weiß, wie stark der Preis im nächsten Jahr steigt.',
                marks: [
                  ['Früher habe ich fast hundertvierzig Euro im Monat allein für meine Pendelstrecke zwischen meiner Wohnung im Umland und der Klinik bezahlt – heute spare ich Monat für Monat einen spürbaren Betrag', 'answer'],
                  ['An sonnigen Wochenenden sind die Regionalzüge Richtung Alpen oft hoffnungslos überfüllt, was nach einer anstrengenden Frühschicht ziemlich zermürbend ist', 'answer'],
                  ['verunsichert mich der jährliche politische Streit zwischen Bund und Ländern über die Finanzierung', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Sabine Lindner (54, Buchhalterin & Mutter zweier Jugendlicher)',
                meta: 'Mobilitätsforum · vor 2 Tagen',
                de: 'Ein Jahr nach Einführung des Tickets haben mein Mann und ich unser Zweitauto tatsächlich verkauft und sparen seither hunderte Euro für Versicherung und Werkstatt. Sehr ärgerlich finde ich jedoch die starre Fixierung auf digitale Apps: Mein achtzigjähriger Vater besitzt kein Smartphone und gab nach zwei vergeblichen Besuchen am überlasteten Kundenschalter frustriert auf, eine einfache Chipkarte zu bestellen. Außerdem gilt grundsätzlich: Ein günstiges Ticket allein überzeugt Dauerautofahrer nur dann, wenn die Politik gleichzeitig massiv in pünktliche Züge und sanierte Gleise investiert.',
                marks: [
                  ['haben mein Mann und ich unser Zweitauto tatsächlich verkauft', 'clue'],
                  ['Mein achtzigjähriger Vater besitzt kein Smartphone und gab nach zwei vergeblichen Besuchen am überlasteten Kundenschalter frustriert auf, eine einfache Chipkarte zu bestellen', 'answer'],
                  ['wenn die Politik gleichzeitig massiv in pünktliche Züge und sanierte Gleise investiert', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Matteo (29, Betriebsleiter eines Handwerksbetriebs)',
                meta: 'Mobilitätsforum · vor 5 Tagen',
                de: 'Unser mittelständischer Sanitärbetrieb bezuschusst seit letztem Herbst das Deutschlandticket als Jobticket für alle zweiundzwanzig Mitarbeitenden. Natürlich brauchen unsere Monteure für schweres Werkzeug auf Baustellen weiterhin Firmenwagen, aber für den täglichen Arbeitsweg zur Werkstatt war das Modell ein voller Erfolg – gerade bei der Suche nach jungen Auszubildenden ohne eigenes Auto verschafft es uns heute einen klaren Pluspunkt. Nervenaufreibend war allerdings die Einrichtung: Wegen unklarer Formulare und fehlerhafter Abrechnungen beim örtlichen Verkehrsverbund zog sich der bürokratische Start fast drei Monate hin.',
                marks: [
                  ['gerade bei der Suche nach jungen Auszubildenden ohne eigenes Auto verschafft es uns heute einen klaren Pluspunkt', 'answer'],
                  ['Wegen unklarer Formulare und fehlerhafter Abrechnungen beim örtlichen Verkehrsverbund zog sich der bürokratische Start fast drei Monate hin', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer beklagt, dass politische Konflikte über die Finanzierung die langfristige Planbarkeit erschweren?',
            options: [
              { key: 'a', label: 'a', text: 'Hendrik' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindner' },
              { key: 'd', label: 'd', text: 'Matteo' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Politik-Stichwort-Falle (b vs. c)',
              en: 'Shared-keyword split (politics)',
              ne: '“Politik” शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'Außerdem verunsichert mich der jährliche politische Streit zwischen Bund und Ländern über die Finanzierung, weil man nie weiß, wie stark der Preis im nächsten Jahr steigt.',
            explain: {
              en: 'Sabine also mentions politics regarding rail investments, but Lakshmi specifically worries that the annual federal-state funding quarrel makes future ticket prices unpredictable.',
              ne: 'Sabine ले पनि राजनीतिको कुरा गर्छिन्, तर संघ र प्रदेशबीचको वार्षिक बजेट विवादले अर्को वर्षको भाडा निश्चित नहुँदा तनाव हुने कुरा लक्ष्मी श्रेष्ठले लेखेकी छन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Für wen ist das bezuschusste Ticket zu einem echten Vorteil bei der Gewinnung junger Nachwuchskräfte geworden?',
            options: [
              { key: 'a', label: 'a', text: 'Hendrik' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindner' },
              { key: 'd', label: 'd', text: 'Matteo' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Ausbildungs-Stichwort-Falle (b vs. d)',
              en: 'Trainee-keyword swap (b vs. d)',
              ne: 'प्रशिक्षार्थी शब्दमा झुक्किने जाल',
            },
            evidence: 'gerade bei der Suche nach jungen Auszubildenden ohne eigenes Auto verschafft es uns heute einen klaren Pluspunkt.',
            explain: {
              en: 'Lakshmi is a trainee herself, whereas workshop manager Matteo explains that his company’s Jobticket subsidy gives him a clear edge when recruiting young apprentices.',
              ne: 'लक्ष्मी आफैँ प्रशिक्षार्थी हुन्, तर कम्पनीको तर्फबाट युवा प्रशिक्षार्थी भर्ना गर्न यो टिकटले ठूलो फाइदा पुर्‍याएको बताउने Matteo हुन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer kritisiert, dass ältere Menschen ohne Smartphone beim Erwerb des Tickets unnötig ausgegrenzt werden?',
            options: [
              { key: 'a', label: 'a', text: 'Hendrik' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindner' },
              { key: 'd', label: 'd', text: 'Matteo' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Bürokratie-vs.-App-Falle',
              en: 'Digital-barrier vs. admin-hassle split',
              ne: 'डिजिटल अवरोध र प्रशासनिक झन्झट छुट्याउने',
            },
            evidence: 'Mein achtzigjähriger Vater besitzt kein Smartphone und gab nach zwei vergeblichen Besuchen am überlasteten Kundenschalter frustriert auf, eine einfache Chipkarte zu bestellen.',
            explain: {
              en: 'Sabine Lindner recounts how her 80-year-old father without a smartphone gave up trying to get a physical chipcard at overcrowded counters.',
              ne: 'स्मार्टफोन नचलाउने ८० वर्षका बुबाले चिपकार्ड लिन काउन्टरमा दुई पटक असफल भएर हार मानेको गुनासो Sabine Lindner ले गरेकी छन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer schätzt vor allem, bei Freizeitfahrten keine fremden Tarifsysteme mehr verstehen zu müssen?',
            options: [
              { key: 'a', label: 'a', text: 'Hendrik' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindner' },
              { key: 'd', label: 'd', text: 'Matteo' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Wochenende-Stichwort-Falle (a vs. b)',
              en: 'Weekend-keyword split (a vs. b)',
              ne: 'शनिबार-आइतबार प्रसंग छुट्याउने जाल',
            },
            evidence: 'Für spontane Wochenendausflüge in andere Bundesländer ist es schlicht genial, weil das lästige Studium fremder Tarifzonen und Automaten komplett wegfällt.',
            explain: {
              en: 'Lakshmi complains about crowded weekend trains, whereas Hendrik praises spontaneous weekend trips to other states without decoding unfamiliar fare zones.',
              ne: 'लक्ष्मीले शनिबार-आइतबारको रेल भीडको गुनासो गर्छिन्; फरक राज्यको भाडा क्षेत्र बुझिरहन नपर्ने फाइदा Hendrik ले लेखेका छन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer ärgerte sich über Monate dauernde Verwaltungsprobleme bei der Einführung im Unternehmen?',
            options: [
              { key: 'a', label: 'a', text: 'Hendrik' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindner' },
              { key: 'd', label: 'd', text: 'Matteo' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Ärger-Ursache-Unterscheidung',
              en: 'Source-of-frustration split',
              ne: 'गुनासोको फरक कारण पहिचान',
            },
            evidence: 'Wegen unklarer Formulare und fehlerhafter Abrechnungen beim örtlichen Verkehrsverbund zog sich der bürokratische Start fast drei Monate hin.',
            explain: {
              en: 'Matteo describes how confusing forms and billing errors from the local transit association dragged his company’s Jobticket launch out for almost three months.',
              ne: 'अस्पष्ट फारम र बिलिङको गडबडीले कम्पनीमा यो योजना सुरु गर्न झन्डै तीन महिना लागेको झन्झट Matteo ले सुनाएका छन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wen belasten besonders volle Ausflugszüge nach anstrengenden Arbeitsschichten?',
            options: [
              { key: 'a', label: 'a', text: 'Hendrik' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindner' },
              { key: 'd', label: 'd', text: 'Matteo' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Arbeitsweg-Falle',
              en: 'Commute-angle precision',
              ne: 'कामपछिको यात्रा प्रसंग पहिचान',
            },
            evidence: 'An sonnigen Wochenenden sind die Regionalzüge Richtung Alpen oft hoffnungslos überfüllt, was nach einer anstrengenden Frühschicht ziemlich zermürbend ist.',
            explain: {
              en: 'Lakshmi notes that packed weekend regional trains heading toward the Alps are exhausting right after a tough early hospital shift.',
              ne: 'बिहानीको थकाउने ड्युटी सकेर फर्कँदा घमाइलो बिदाको दिन आल्प्सतिर जाने रेलमा ठेलमठेल हुनु निकै थकाइलाग्दो हुने लक्ष्मी श्रेष्ठले लेखेकी छन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer betont, dass niedrige Preise ohne Investitionen in Pünktlichkeit und Schienen nicht ausreichen?',
            options: [
              { key: 'a', label: 'a', text: 'Hendrik' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindner' },
              { key: 'd', label: 'd', text: 'Matteo' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Infrastruktur-Forderung',
              en: 'Infrastructure-condition match',
              ne: 'पूर्वाधार लगानीको सर्त पहिचान',
            },
            evidence: 'Ein günstiges Ticket allein überzeugt Dauerautofahrer nur dann, wenn die Politik gleichzeitig massiv in pünktliche Züge und sanierte Gleise investiert.',
            explain: {
              en: 'Sabine Lindner argues that cheap fares alone will only convert regular car drivers if politicians invest heavily in punctual trains and repaired tracks at the same time.',
              ne: 'सस्तो भाडा मात्र पर्याप्त हुँदैन, समयमा चल्ने रेल र मर्मत गरिएका पटरीमा ठूलो लगानी गर्नुपर्छ भन्ने तर्क Sabine Lindner को हो।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer bleibt unter der Woche wegen früh endender Busverbindungen auf das eigene Auto angewiesen?',
            options: [
              { key: 'a', label: 'a', text: 'Hendrik' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindner' },
              { key: 'd', label: 'd', text: 'Matteo' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Auto-Nutzung-Falle (a vs. d)',
              en: 'Personal-car vs. company-van trap',
              ne: 'निजी कार र कम्पनीको गाडी छुट्याउने जाल',
            },
            evidence: 'Da der letzte Linienbus aus dem Nachbarort schon um halb acht abends fährt, komme ich an Arbeitstagen leider nach wie vor nicht ohne mein Auto aus.',
            explain: {
              en: 'Matteo’s fitters use company vans for heavy tools, whereas Hendrik personally still needs his car on weekdays because the last rural bus leaves at 7:30 p.m.',
              ne: 'Matteo का प्राविधिकले औजार बोक्न कम्पनीको भ्यान चलाउँछन्, तर बेलुका ७:३० मै अन्तिम बस छुट्ने भएकाले हप्ताका दिनमा आफ्नै कार चाहिने Hendrik हुन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer spart im Vergleich zu früheren Monatskarten auf dem Arbeitsweg deutlich Geld?',
            options: [
              { key: 'a', label: 'a', text: 'Hendrik' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Lindner' },
              { key: 'd', label: 'd', text: 'Matteo' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ersparnis-Quelle-Falle (b vs. c)',
              en: 'Ticket-savings vs. car-savings trap',
              ne: 'टिकट बचत र कार खर्च बचत छुट्याउने जाल',
            },
            evidence: 'Früher habe ich fast hundertvierzig Euro im Monat allein für meine Pendelstrecke zwischen meiner Wohnung im Umland und der Klinik bezahlt – heute spare ich Monat für Monat einen spürbaren Betrag.',
            explain: {
              en: 'Sabine saves on car insurance and repairs after selling a second car, whereas Lakshmi saves markedly compared to her old €140 monthly transit pass.',
              ne: 'Sabine ले दोस्रो कार बेचेर बिमा र मर्मत खर्च जोगाएकी हुन्; पहिलाको १४० युरो मासिक टिकटको तुलनामा हरेक महिना बचत गर्ने लक्ष्मी श्रेष्ठ हुन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Sätze einfügen (Artikel mit Lücken [10]–[15] · a–h)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Sätze einfügen',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen in einer Wirtschafts- und Reisezeitschrift einen Artikel über die Rückkehr der europäischen Nachtzüge. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Viele Jahre lang schien der klassische Schlafwagen ein Relikt vergangener Jahrzehnte zu sein.“ → passt vor den Kontrast „Heute jedoch …“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Schlafen statt Fliegen: Warum der europäische Nachtzug zurückkehrt',
            subhead: 'Nach Jahrzehnten des Rückbaus rollen wieder mehr Schlaf- und Liegewagen über Europas Grenzen – doch der Neustart bleibt anspruchsvoll',
            paragraphs: [
              {
                de: 'Viele Jahre lang schien der klassische Schlafwagen ein Relikt vergangener Jahrzehnte zu sein. Heute jedoch verzeichnen europäische Bahngesellschaften auf Nachtstrecken zwischen Berlin, Wien, Zürich und Paris Rekordnachfragen, die das verfügbare Platzangebot oft übersteigen. [10] Gerade auf Distanzen zwischen sechshundert und tausend Kilometern entdecken Urlauber und Geschäftsreisende den Charme, abends einzusteigen und morgens ohne Flughafenstress mitten im Zentrum aufzuwachen.',
                marks: [
                  ['Rekordnachfragen, die das verfügbare Platzangebot oft übersteigen', 'clue'],
                  ['Gerade auf Distanzen zwischen sechshundert und tausend Kilometern entdecken Urlauber', 'clue'],
                ],
              },
              {
                de: 'Noch vor rund zehn Jahren hatten mehrere große Staatsbahnen ihre eigenen Schlafwagenflotten drastisch verkleinert oder ganz eingestellt. Billigfluglinien dominierten damals den Kontinent mit extrem günstigen Tickets, während ältere Nachtzugwaggons dringend hätten modernisiert werden müssen. [11] Diese mutige Entscheidung sicherte dem Unternehmen nicht nur neue Fahrgäste, sondern weckte bald auch bei Nachbarländern das Interesse an gemeinsamen Kooperationen.',
                marks: [
                  ['ihre eigenen Schlafwagenflotten drastisch verkleinert oder ganz eingestellt', 'clue'],
                  ['Diese mutige Entscheidung sicherte dem Unternehmen nicht nur neue Fahrgäste', 'answer'],
                ],
              },
              {
                de: 'Wer heute einen modernen Nachtzug betritt, erlebt dennoch ein völlig anderes Bild als in den engen Abteilen der achtziger Jahre. Früher mussten sich fremde Reisende häufig zu sechst eine kleine Kabine ohne Steckdosen teilen und am Gang auf eine einzelne Waschgelegenheit warten. [12] Dank dieser neuen Vielfalt finden inzwischen sowohl preisbewusste Studierende als auch ruhesuchende Dienstreisende genau die passende Kategorie.',
                marks: [
                  ['ein völlig anderes Bild als in den engen Abteilen der achtziger Jahre', 'clue'],
                  ['Dank dieser neuen Vielfalt finden inzwischen sowohl preisbewusste Studierende als auch ruhesuchende Dienstreisende', 'answer'],
                ],
              },
              {
                de: 'Trotz voller Abteile und begeisterter Medienberichte stößt das rasche Wachstum an handfeste Grenzen. Da eine Schlafwagen-Garnitur meist nur einmal pro Nacht in eine Richtung rollt, erwirtschaftet sie deutlich geringere Einnahmen pro eingesetztem Zug als ein schneller Tages-ICE im Pendelbetrieb. [13] Ohne faire Rahmenbedingungen im Vergleich zum steuerbegünstigten Flugverkehr bleibt die Ausweitung neuer Routen für die Betreiber deshalb ein finanzieller Kraftakt.',
                marks: [
                  ['erwirtschaftet sie deutlich geringere Einnahmen pro eingesetztem Zug', 'clue'],
                  ['Ohne faire Rahmenbedingungen im Vergleich zum steuerbegünstigten Flugverkehr', 'clue'],
                ],
              },
              {
                de: 'Hinzu kommen enorme Engpässe auf dem europäischen Schienennetz selbst, das tagsüber schon stark ausgelastet ist. Ausgerechnet in den Nachtstunden führen Netzbetreiber notwendige Gleisreparaturen durch und lenken schwere Güterzüge über dieselben Haupttrassen. [14] Betreiber arbeiten daher eng mit Infrastrukturgesellschaften zusammen, um künftig verlässlichere Ausweichstrecken und stabilere Nachtfahrpläne abzustimmen.',
                marks: [
                  ['führen Netzbetreiber notwendige Gleisreparaturen durch und lenken schwere Güterzüge über dieselben Haupttrassen', 'clue'],
                  ['um künftig verlässlichere Ausweichstrecken und stabilere Nachtfahrpläne abzustimmen', 'answer'],
                ],
              },
              {
                de: 'Dennoch sprechen die langfristigen Klimaziele der Europäischen Union klar für ein dauerhaftes Comeback der Schiene über Nacht. Immer mehr Unternehmen passen inzwischen ihre internen Reiserichtlinien an und schreiben Mitarbeitenden bei mittleren Entfernungen die Bahn als Standard vor. [15] Gelingt es den Staaten, Buchungssysteme zu vereinheitlichen und genügend neue Wagen zu bestellen, könnte der Nachtzug wieder zu einer ganz normalen europäischen Reiseform werden.',
                marks: [
                  ['schreiben Mitarbeitenden bei mittleren Entfernungen die Bahn als Standard vor', 'clue'],
                  ['Gelingt es den Staaten, Buchungssysteme zu vereinheitlichen', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Allein die Österreichischen Bundesbahnen schwammen damals gegen den Strom, übernahmen stillgelegte Verbindungen und bauten ein eigenes Netz auf.',
              },
              {
                key: 'b',
                de: 'Gleichzeitig belasten hohe Nutzungsgebühren für internationale Schienenwege und aufwendige Wartungskosten die Bilanzen erheblich.',
              },
              {
                key: 'c',
                de: 'Auch große Kreuzfahrtschiffe im Mittelmeer verzeichnen seit einigen Jahren steigende Buchungszahlen bei Familien.',
              },
              {
                key: 'd',
                de: 'Vor allem das wachsende Klimabewusstsein hat die einstige Nische plötzlich wieder in den Mittelpunkt gerückt.',
              },
              {
                key: 'e',
                de: 'Solche verlässlichen Großkunden sorgen dafür, dass die Züge nicht nur in den Sommerferien, sondern das ganze Jahr über gut ausgelastet sind.',
              },
              {
                key: 'f',
                de: 'Historische Dampflokomotiven dürfen aus Denkmalschutzgründen heute nur noch auf wenigen Museumsstrecken in den Alpen verkehren.',
              },
              {
                key: 'g',
                de: 'Die jüngste Fahrzeuggeneration bietet dagegen schallisolierte Einzelkapseln, Abteile mit eigenem Bad sowie ein stabiles Mobilfunknetz.',
              },
              {
                key: 'h',
                de: 'Kurzfristige Umleitungen und unerwartete Verspätungen am frühen Morgen sind deshalb noch immer eine der größten Sorgen der Fahrgäste.',
              },
            ],
          },
        ],
        questions: [
          {
            num: 10,
            format: 'match',
            prompt: 'Welcher Satz passt in Lücke [10]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Ursache-und-Trend-Brücke',
              en: 'Cause-and-trend bridge',
              ne: 'कारण र प्रवृत्तिको पुल जाँच',
            },
            evidence: 'Rekordnachfragen, die das verfügbare Platzangebot oft übersteigen. [10] Gerade auf Distanzen zwischen sechshundert und tausend Kilometern',
            explain: {
              en: 'Sentence d explains why record demand returned (“das wachsende Klimabewusstsein”), bridging the revival directly to travelers discovering 600–1,000 km night routes.',
              ne: 'वाक्य d ले बढ्दो जलवायु सचेतनाले गर्दा माग ह्वात्तै बढेको कारण खोल्दै लगत्तैको ६००–१००० किलोमिटरको यात्रासँग जोड्छ।',
            },
          },
          {
            num: 11,
            format: 'match',
            prompt: 'Welcher Satz passt in Lücke [11]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Referenz-Anker („Diese mutige Entscheidung“)',
              en: 'Reference-anchor lock',
              ne: 'सर्वनाम-संकेत मिलान',
            },
            evidence: 'während ältere Nachtzugwaggons dringend hätten modernisiert werden müssen. [11] Diese mutige Entscheidung sicherte dem Unternehmen',
            explain: {
              en: 'Sentence a introduces the Austrian Federal Railways (ÖBB) going against the trend, which unlocks the singular reference “Diese mutige Entscheidung sicherte dem Unternehmen” right after [11].',
              ne: 'वाक्य a मा अस्ट्रियन रेलवेले उल्टो धार समातेर नेटवर्क बनाएको कुरा आउँछ, जुन लगत्तैको “Diese mutige Entscheidung … dem Unternehmen” सँग ठ्याक्कै मिल्छ।',
            },
          },
          {
            num: 12,
            format: 'match',
            prompt: 'Welcher Satz passt in Lücke [12]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Damals-dagegen-Kontrast',
              en: 'Then-vs.-now contrast lock',
              ne: '“Früher … dagegen” तुलनात्मक मिलान',
            },
            evidence: 'Früher mussten sich fremde Reisende häufig zu sechst eine kleine Kabine ohne Steckdosen teilen ... [12] Dank dieser neuen Vielfalt',
            explain: {
              en: 'Sentence g uses “dagegen” to contrast old 6-berth compartments with modern solo pods and private bathrooms, setting up “Dank dieser neuen Vielfalt”.',
              ne: 'वाक्य g को “dagegen” ले पहिलाको साँघुरो डिब्बा र अहिलेको एकल क्याप्सुल तथा बाथरुमको विविधताबीच तुलना गर्दै लगत्तैको “dieser neuen Vielfalt” सँग जोड्छ।',
            },
          },
          {
            num: 13,
            format: 'match',
            prompt: 'Welcher Satz passt in Lücke [13]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kosten-Erweiterung („Gleichzeitig“)',
              en: 'Cost-stacking connector check',
              ne: 'खर्च थप्ने संयोजक जाँच',
            },
            evidence: 'erwirtschaftet sie deutlich geringere Einnahmen pro eingesetztem Zug ... [13] Ohne faire Rahmenbedingungen im Vergleich zum steuerbegünstigten Flugverkehr',
            explain: {
              en: 'Sentence b adds high track fees and maintenance costs (“Gleichzeitig”) onto lower revenue per train, leading directly into the financial strain compared with tax-favored flights.',
              ne: 'वाक्य b ले कम आम्दानीसँगै महँगो ट्र्याक शुल्क र मर्मत खर्च थप्दै लगत्तैको आर्थिक दबाबको वाक्यसँग जोडिन्छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Welcher Satz passt in Lücke [14]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Folge-Kette (Bauarbeiten → Umleitungen → Ausweichstrecken)',
              en: 'Cause-result chain check',
              ne: 'कारण-परिणाम शृंखला मिलान',
            },
            evidence: 'führen Netzbetreiber notwendige Gleisreparaturen durch und lenken schwere Güterzüge über dieselben Haupttrassen. [14] Betreiber arbeiten daher eng',
            explain: {
              en: 'Sentence h states the consequence of night repairs and freight congestion (detours and morning delays), which immediately motivates “daher … Ausweichstrecken”.',
              ne: 'वाक्य h ले रातिको मर्मत र मालवाहक रेलले गर्दा रुट बदलिने र ढिलो हुने परिणाम देखाउँछ, जसको समाधान लगत्तै “daher” बाट आउँछ।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Welcher Satz passt in Lücke [15]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Ablenker-Ausschluss (c & f)',
              en: 'Off-topic distractor check',
              ne: 'प्रसंगबाहिरका वाक्य हटाउने जाँच',
            },
            evidence: 'schreiben Mitarbeitenden bei mittleren Entfernungen die Bahn als Standard vor. [15] Gelingt es den Staaten, Buchungssysteme zu vereinheitlichen',
            explain: {
              en: 'Sentence e (“Solche verlässlichen Großkunden”) refers directly back to companies updating corporate travel rules. Sentences c (cruise ships) and f (museum steam trains) are unused distractors.',
              ne: 'वाक्य e को “Solche verlässlichen Großkunden” ले अघिल्लो वाक्यका कम्पनीहरूलाई संकेत गर्छ। वाक्य c र f विषयबाहिरका जाल हुन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Presseartikel (Analytischer Artikel · Aufgaben 16–21)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Presseartikel',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen in einer überregionalen Zeitung einen Artikel über den aktuellen Stand des autonomen Fahrens. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Hände vom Steuer? Was autonomes Fahren wirklich leisten kann',
            subhead: 'Selbstfahrende Kleinbusse und Assistenzsysteme versprechen weniger Unfälle und neue Mobilität – doch der Alltag stellt hohe Hürden',
            paragraphs: [
              {
                de: 'Noch vor zehn Jahren verkündeten führende Technologiekonzerne selbstbewusst, dass bis zum Beginn der zwanziger Jahre Millionen fahrerloser Privatautos ganz selbstverständlich durch unsere Innenstädte rollen würden. Heute fällt die Bilanz deutlich nüchterner aus. Dass diese Prognosen verfehlt wurden, lag weder an mangelnder Rechenleistung noch an grundsätzlicher Ablehnung moderner Sicherheitsassistenten durch Autofahrer. Vielmehr erwies sich der menschliche Stadtverkehr mit spontanen Handzeichen an Zebrastreifen, unangekündigt ausscherenden Lieferrädern und unübersichtlichen Baustellen als ungleich komplexer als gerade Autobahnspuren.',
                marks: [
                  ['weder an mangelnder Rechenleistung noch an grundsätzlicher Ablehnung moderner Sicherheitsassistenten', 'trap'],
                  ['erwies sich der menschliche Stadtverkehr mit spontanen Handzeichen an Zebrastreifen, unangekündigt ausscherenden Lieferrädern und unübersichtlichen Baustellen als ungleich komplexer', 'answer'],
                ],
              },
              {
                de: 'Verkehrsforscher wie Dr. Tobias Krenn sehen das größte Potenzial der Technik deshalb längst nicht mehr im privaten Luxuswagen, sondern im öffentlichen Nahverkehr ländlicher Regionen. Dort zwingt der akute Personalmangel schon heute zahlreiche Landkreise dazu, Abend- und Wochenendlinien einzustellen oder große Reisebusse fast leer über Dörfer fahren zu lassen. Autonome elektrische Kleinbusse könnten diese Lücken schließen – vorausgesetzt, sie werden nahtlos in den regulären Verbundtarif eingebunden und kosten keinen teuren Sonderzuschlag.',
                marks: [
                  ['nicht mehr im privaten Luxuswagen, sondern im öffentlichen Nahverkehr ländlicher Regionen', 'clue'],
                  ['Autonome elektrische Kleinbusse könnten diese Lücken schließen – vorausgesetzt, sie werden nahtlos in den regulären Verbundtarif eingebunden', 'answer'],
                ],
              },
              {
                de: 'Wie anspruchsvoll Fahrgäste im Alltag reagieren, zeigte ein zwölfmonatiger Modellversuch mit drei fahrerlosen Shuttles in einer süddeutschen Mittelstadt. In den ersten Wochen strömten Neugierige aus der gesamten Region herbei, und auch am gewohnten Ticketpreis änderte sich nichts. Doch sobald die erste Faszination verflog, zählten für Berufspendler allein Pünktlichkeit und Fahrtempo: Weil die Fahrzeuge an engen Parkreihen aus Sicherheitsgründen wiederholt auf Schrittgeschwindigkeit abbremsten, verloren sie gegenüber dem regulären Linienbus wertvolle Minuten – und die Zahl der Stammfahrgäste sank spürbar.',
                marks: [
                  ['In den ersten Wochen strömten Neugierige aus der gesamten Region herbei', 'trap'],
                  ['Weil die Fahrzeuge an engen Parkreihen aus Sicherheitsgründen wiederholt auf Schrittgeschwindigkeit abbremsten, verloren sie gegenüber dem regulären Linienbus wertvolle Minuten – und die Zahl der Stammfahrgäste sank spürbar', 'answer'],
                ],
              },
              {
                de: 'Neben technischen Details mahnen Sozialverbände und Mobilitätsethiker an, den menschlichen Faktor im Nahverkehr nicht zu unterschätzen. Ihre Hauptsorge gilt heute weniger einer plötzlichen Massenarbeitslosigkeit unter Busfahrerinnen, da die Verkehrsbetriebe ohnehin händeringend Personal suchen. Entscheidender sei die Frage, wer an Bord praktisch hilft, wenn im fahrerlosen Bus eine Rampe für einen Rollstuhl klemmt, ein Kinderwagen gesichert werden muss oder ein Fahrgast im Notfall rasche Orientierung braucht.',
                marks: [
                  ['weniger einer plötzlichen Massenarbeitslosigkeit unter Busfahrerinnen', 'trap'],
                  ['wer an Bord praktisch hilft, wenn im fahrerlosen Bus eine Rampe für einen Rollstuhl klemmt, ein Kinderwagen gesichert werden muss oder ein Fahrgast im Notfall rasche Orientierung braucht', 'answer'],
                ],
              },
              {
                de: 'Einen praxisnahen Mittelweg schreibt das deutsche Gesetz zum autonomen Fahren über das Konzept der sogenannten „Technischen Aufsicht“ vor. Dabei überwacht eine speziell geschulte Fachkraft in einer zentralen Leitstelle mehrere autonome Kleinbusse gleichzeitig über Live-Kameras und Sensordaten. Steckt ein Shuttle etwa hinter einem falsch parkenden Lieferwagen fest, lenkt die Aufsichtsperson das Fahrzeug zwar nicht dauerhaft per Joystick, gibt dem Computer aber aus der Ferne ein sicheres Ausweichmanöver frei und spricht über die Gegensprechanlage direkt mit den Gästen.',
                marks: [
                  ['überwacht eine speziell geschulte Fachkraft in einer zentralen Leitstelle mehrere autonome Kleinbusse gleichzeitig', 'answer'],
                  ['lenkt die Aufsichtsperson das Fahrzeug zwar nicht dauerhaft per Joystick', 'trap'],
                  ['gibt dem Computer aber aus der Ferne ein sicheres Ausweichmanöver frei', 'clue'],
                ],
              },
              {
                de: 'Am Ende hängt der gesellschaftliche Wert selbstfahrender Fahrzeuge kaum von spektakulären Werbefilmen ab, sondern von klaren politischen Spielregeln. Weder blinde Technikbegeisterung noch pauschale Ablehnung bringen die Verkehrswende weiter. Nur wenn autonome Systeme gezielt den gemeinschaftlich genutzten Nahverkehr stärken statt tausende zusätzliche private Leerfahrten auf die Straßen zu schicken, können sie Städte tatsächlich sicherer und lebenswerter machen.',
                marks: [
                  ['Weder blinde Technikbegeisterung noch pauschale Ablehnung bringen die Verkehrswende weiter', 'clue'],
                  ['Nur wenn autonome Systeme gezielt den gemeinschaftlich genutzten Nahverkehr stärken statt tausende zusätzliche private Leerfahrten auf die Straßen zu schicken', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Warum haben sich die optimistischen Prognosen für fahrerlose Privatautos bislang nicht erfüllt?',
            options: [
              { key: 'a', label: 'a', text: 'Weil den Fahrzeugen bisher die nötige Rechenleistung fehlte.' },
              { key: 'b', label: 'b', text: 'Weil Autofahrer moderne Sicherheitsassistenten grundsätzlich ablehnen.' },
              { key: 'c', label: 'c', text: 'Weil unberechenbare Situationen im Stadtverkehr für Software weit schwieriger sind als erwartet.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weder-noch-Falle',
              en: 'Neither-nor elimination trap',
              ne: '“weder … noch” बाट अस्वीकार गरिएका कारण',
            },
            evidence: 'Vielmehr erwies sich der menschliche Stadtverkehr mit spontanen Handzeichen an Zebrastreifen, unangekündigt ausscherenden Lieferrädern und unübersichtlichen Baustellen als ungleich komplexer als gerade Autobahnspuren.',
            explain: {
              en: 'Lack of computing power and rejection of safety assistants are both explicitly ruled out (“weder … noch”). Unpredictable urban cues like gestures and swerving delivery bikes proved far harder.',
              ne: 'कम्प्युटर शक्ति नपुगेको र चालकले विरोध गरेको दुवै कारण “weder … noch” बाट नकारिएका छन्। सहरभित्रको अनिश्चित ट्राफिक र मानवीय इशारा सफ्टवेयरका लागि अपेक्षाभन्दा धेरै जटिल देखियो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Unter welcher Bedingung hält Dr. Tobias Krenn autonome Kleinbusse auf dem Land für besonders sinnvoll?',
            options: [
              { key: 'a', label: 'a', text: 'Sie müssen ohne teure Sonderzuschläge Teil des normalen Nahverkehrstarifs sein.' },
              { key: 'b', label: 'b', text: 'Sie sollten vor allem wohlhabende Privatkunden statt Linienfahrgäste ansprechen.' },
              { key: 'c', label: 'c', text: 'Sie dürfen ausschließlich in den Ferienmonaten verkehren.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Voraussetzungs-Genauigkeit („vorausgesetzt“)',
              en: 'Explicit-condition precision',
              ne: '“vorausgesetzt” सर्त चिन्ने प्रश्न',
            },
            evidence: 'vorausgesetzt, sie werden nahtlos in den regulären Verbundtarif eingebunden und kosten keinen teuren Sonderzuschlag.',
            explain: {
              en: 'Dr. Krenn sees strong value in rural feeder shuttles specifically on the condition that they join the standard regional fare system with no expensive surcharge.',
              ne: 'गाउँका रुटमा यस्ता मिनीबस तब मात्र प्रभावकारी हुन्छन् जब ती अतिरिक्त महँगो शुल्क नलगाई सामान्य सार्वजनिक यातायात भाडामै समेटिन्छन्।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Weshalb verlor der autonome Shuttle-Versuch in der süddeutschen Mittelstadt nach dem Start an Stammfahrgästen?',
            options: [
              { key: 'a', label: 'a', text: 'Die Fahrkarten wurden nach der Anfangsphase deutlich verteuert.' },
              { key: 'b', label: 'b', text: 'Häufiges starkes Abbremsen machte die Fahrt langsamer als den normalen Linienbus.' },
              { key: 'c', label: 'c', text: 'In den ersten Wochen interessierte sich kaum jemand für die neue Technik.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Anfangs-vs.-Alltags-Falle',
              en: 'Novelty-vs.-commute trap',
              ne: 'सुरुवाती उत्सुकता र दैनिक प्रयोग बीचको जाल',
            },
            evidence: 'Weil die Fahrzeuge an engen Parkreihen aus Sicherheitsgründen wiederholt auf Schrittgeschwindigkeit abbremsten, verloren sie gegenüber dem regulären Linienbus wertvolle Minuten – und die Zahl der Stammfahrgäste sank spürbar.',
            explain: {
              en: 'Prices stayed the same and early curiosity was huge; repeat commuters dropped off because overly cautious braking along parked cars made the shuttle slower than regular buses.',
              ne: 'भाडा उही थियो र सुरुमा धेरैको चासो थियो; तर सुरक्षाका लागि बारम्बार बिस्तारै ब्रेक हान्दा नियमित बसभन्दा ढिलो भएर दैनिक यात्रु घटे।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Welche Sorge betonen Sozialverbände und Mobilitätsethiker laut dem vierten Absatz besonders?',
            options: [
              { key: 'a', label: 'a', text: 'Fehlende menschliche Hilfe an Bord für mobilitätseingeschränkte Personen oder in Notfällen.' },
              { key: 'b', label: 'b', text: 'Zu geringe Investitionen privater Autobauer in Luxusmodelle.' },
              { key: 'c', label: 'c', text: 'Eine sofortige Massenarbeitslosigkeit unter heutigen Busfahrerinnen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Weniger-als-vielmehr-Falle',
              en: '“Less about X, more decisive is Y” trap',
              ne: 'मुख्य चिन्ता छुट्याउने जाल',
            },
            evidence: 'Entscheidender sei die Frage, wer an Bord praktisch hilft, wenn im fahrerlosen Bus eine Rampe für einen Rollstuhl klemmt, ein Kinderwagen gesichert werden muss oder ein Fahrgast im Notfall rasche Orientierung braucht.',
            explain: {
              en: 'Mass layoffs are explicitly downplayed due to existing driver shortages; the primary worry is who assists wheelchair users, strollers, or passengers in emergencies without onboard staff.',
              ne: 'चालक अभाव भइरहेकाले बेरोजगारी मुख्य चिन्ता होइन; चालक नभएको बसमा ह्विलचेयर, स्ट्रोलर वा आपत्कालीन अवस्थामा यात्रुलाई कसले सघाउँछ भन्ने मुख्य प्रश्न हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Welche Aufgabe übernimmt die „Technische Aufsicht“ im deutschen Rechtsmodell?',
            options: [
              { key: 'a', label: 'a', text: 'Fahrgäste dürfen bei Hindernissen selbst das Notlenkrad übernehmen.' },
              { key: 'b', label: 'b', text: 'Ein Fahrer steuert jedes einzelne Shuttle durchgehend per Joystick aus der Ferne.' },
              { key: 'c', label: 'c', text: 'Eine geschulte Fachkraft überwacht mehrere Fahrzeuge zugleich und gibt bei Blockaden Ausweichmanöver frei.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verneintes-Detail-Falle („nicht dauerhaft per Joystick“)',
              en: 'Negated-detail trap',
              ne: 'नकारिएको विवरणको जाल',
            },
            evidence: 'Dabei überwacht eine speziell geschulte Fachkraft in einer zentralen Leitstelle mehrere autonome Kleinbusse gleichzeitig ... gibt dem Computer aber aus der Ferne ein sicheres Ausweichmanöver frei',
            explain: {
              en: 'Remote supervisors do NOT steer continuously by joystick; one specialist monitors several shuttles at once and approves safe detour maneuvers when a bus gets blocked.',
              ne: 'नियन्त्रण कक्षका विशेषज्ञले जोइस्टिकले लगातार गाडी चलाउँदैनन्; एकै जनाले धेरै बस निगरानी गरेर बाटो छेकिएको बेला सुरक्षित मोडको अनुमति दिन्छन्।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welche Haltung vertritt der Artikel im Schlussabsatz?',
            options: [
              { key: 'a', label: 'a', text: 'Autonomes Fahren sollte wegen offener Fragen vollständig gestoppt werden.' },
              { key: 'b', label: 'b', text: 'Die Technik hilft der Verkehrswende nur, wenn sie den geteilten Nahverkehr statt privater Leerfahrten stärkt.' },
              { key: 'c', label: 'c', text: 'Politische Spielregeln hemmen den Fortschritt und sollten abgebaut werden.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weder-noch-Balance',
              en: 'Balanced-conclusion check',
              ne: 'सन्तुलित निष्कर्ष पहिचान',
            },
            evidence: 'Nur wenn autonome Systeme gezielt den gemeinschaftlich genutzten Nahverkehr stärken statt tausende zusätzliche private Leerfahrten auf die Straßen zu schicken, können sie Städte tatsächlich sicherer und lebenswerter machen.',
            explain: {
              en: 'The author rejects both blind enthusiasm and blanket rejection, insisting on clear rules so autonomous tech boosts shared transit instead of adding empty private trips.',
              ne: 'लेखक दुवै अतिवाद नकार्दै स्पष्ट नीति बनाएर यो प्रविधिलाई निजी खाली गाडी थप्न होइन, साझा सार्वजनिक यातायात बलियो बनाउन प्रयोग गर्नुपर्ने बताउँछन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Acht Meinungen (Leserkommentare a–h · Aufgaben 22–27)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Acht Meinungen',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollte auf deutschen Autobahnen ein generelles Tempolimit von 130 km/h eingeführt werden?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag c).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand lehnt ein pauschales Limit ab, weil moderne Assistenzsysteme auf freien Nachtstrecken sicher schnelles Fahren erlauben.',
          options: [],
          answer: 'c (Martin, 48)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Generelles Tempolimit auf Autobahnen',
            cards: [
              {
                key: 'a',
                title: 'Clara (24)',
                meta: 'Kommentar a',
                de: 'Jedes Mal, wenn ich mit dem Auto über die Grenze nach Österreich oder in die Niederlande fahre, merke ich sofort, wie entspannt der Verkehr dort fließt. Kaum jemand drängelt aggressiv mit der Lichthupe von hinten, und Überholmanöver lassen sich viel ruhiger einschätzen. Allein für diesen Stressabbau wäre ich sofort für ein festes Tempolimit.',
                marks: [
                  ['über die Grenze nach Österreich oder in die Niederlande fahre, merke ich sofort, wie entspannt der Verkehr dort fließt', 'answer'],
                  ['Allein für diesen Stressabbau wäre ich sofort für ein festes Tempolimit', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Holger (57)',
                meta: 'Kommentar b',
                de: 'Aus meiner Sicht erledigt sich diese emotionale Debatte bald ganz von selbst. Wer einmal ein modernes Elektroauto über die Autobahn gesteuert hat, merkt schnell, wie rapide die Batterie oberhalb von hundertdreißig schrumpft. Je mehr Menschen elektrisch fahren, desto weniger Fahrer haben überhaupt ein Interesse daran, dauerhaft Vollgas zu geben.',
                marks: [
                  ['wie rapide die Batterie oberhalb von hundertdreißig schrumpft', 'clue'],
                  ['Je mehr Menschen elektrisch fahren, desto weniger Fahrer haben überhaupt ein Interesse daran, dauerhaft Vollgas zu geben', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Martin (48)',
                meta: 'Kommentar c · Beispiel (0)',
                de: 'Ich bin beruflich oft spätabends auf nahezu leeren Autobahnabschnitten unterwegs und fahre ein modernes Fahrzeug mit Abstandsassistent. Warum ich dort pauschal genauso langsam fahren sollte wie im dichtesten Berufsverkehr, leuchtet mir schlicht nicht ein.',
                marks: [
                  ['auf nahezu leeren Autobahnabschnitten unterwegs und fahre ein modernes Fahrzeug mit Abstandsassistent', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Nadia (35)',
                meta: 'Kommentar d',
                de: 'Statt einer starren Regel für alle Tageszeiten halte ich digitale Verkehrsbeeinflussungsanlagen für deutlich klüger. Bei starkem Regen, Nebel oder hohem Verkehrsaufkommen schalten diese Schilder automatisch auf hundert oder hundertzwanzig herunter, während auf freien Strecken bei guter Sicht flexibel höhere Geschwindigkeiten erlaubt bleiben können.',
                marks: [
                  ['halte ich digitale Verkehrsbeeinflussungsanlagen für deutlich klüger', 'answer'],
                  ['Bei starkem Regen, Nebel oder hohem Verkehrsaufkommen schalten diese Schilder automatisch', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Stefan (44)',
                meta: 'Kommentar e',
                de: 'Mir fällt bei längeren Autobahnfahrten vor allem auf, in welch schlechtem Zustand viele Raststätten sind. Die Toiletten kosten inzwischen über einen Euro, der Kaffee ist überteuert, und für Lastwagenfahrer fehlen abends überall sichere Parkplätze. Hier sollte der Staat endlich strengere Qualitätsvorgaben durchsetzen.',
                marks: [
                  ['in welch schlechtem Zustand viele Raststätten sind', 'trap'],
                  ['für Lastwagenfahrer fehlen abends überall sichere Parkplätze', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Anja (39)',
                meta: 'Kommentar f',
                de: 'Das überzeugendste Argument ist für mich die schlichte Wirtschaftlichkeit für den Klimaschutz. Laut Berechnungen des Umweltbundesamtes würde ein generelles Limit Millionen Tonnen Treibhausgase pro Jahr einsparen – und zwar sofort, ohne dass der Staat dafür Milliarden an Steuergeldern für neue Großprojekte ausgeben müsste.',
                marks: [
                  ['würde ein generelles Limit Millionen Tonnen Treibhausgase pro Jahr einsparen – und zwar sofort, ohne dass der Staat dafür Milliarden an Steuergeldern', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Kemal (31)',
                meta: 'Kommentar g',
                de: 'Als Rettungssanitäter rücke ich seit acht Jahren regelmäßig zu schweren Autobahnunfällen aus. Wer einmal gesehen hat, welche gewaltigen Kräfte bei zweihundert Stundenkilometern im Vergleich zu hundertdreißig wirken, diskutiert nicht mehr über zehn gesparte Minuten Reisezeit. Ein Tempolimit rettet ganz konkret Menschenleben.',
                marks: [
                  ['Als Rettungssanitäter rücke ich seit acht Jahren regelmäßig zu schweren Autobahnunfällen aus', 'answer'],
                  ['Ein Tempolimit rettet ganz konkret Menschenleben', 'clue'],
                ],
              },
              {
                key: 'h',
                title: 'Ute (64)',
                meta: 'Kommentar h',
                de: 'Mich ermüdet dieser endlose Symbolstreit inzwischen enorm, weil er die politische Aufmerksamkeit völlig falsch lenkt. Statt jahrelang über zwanzig Stundenkilometer mehr oder weniger zu streiten, sollten wir endlich marode Eisenbahnbrücken sanieren und Fernzüge so pünktlich machen, dass tausende Pendler freiwillig vom Auto auf die Schiene wechseln.',
                marks: [
                  ['weil er die politische Aufmerksamkeit völlig falsch lenkt', 'clue'],
                  ['endlich marode Eisenbahnbrücken sanieren und Fernzüge so pünktlich machen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer glaubt, dass die zunehmende Nutzung von Elektroautos sehr hohes Tempo von allein unattraktiv macht?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Nadia' },
              { key: 'e', label: 'e', text: 'Stefan' },
              { key: 'f', label: 'f', text: 'Anja' },
              { key: 'g', label: 'g', text: 'Kemal' },
              { key: 'h', label: 'h', text: 'Ute' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Technik-Argument-Zuordnung',
              en: 'EV-range argument match',
              ne: 'इलेक्ट्रिक गाडीको तर्क पहिचान',
            },
            evidence: 'Wer einmal ein modernes Elektroauto über die Autobahn gesteuert hat, merkt schnell, wie rapide die Batterie oberhalb von hundertdreißig schrumpft. Je mehr Menschen elektrisch fahren, desto weniger Fahrer haben überhaupt ein Interesse daran, dauerhaft Vollgas zu geben.',
            explain: {
              en: 'Holger (b) argues that rapidly draining EV batteries above 130 km/h will naturally make top-speed driving unattractive without an emotional debate.',
              ne: 'Holger (b) का अनुसार १३० भन्दा छिटो कुदाउँदा इलेक्ट्रिक गाडीको ब्याट्री छिट्टै सकिने भएकाले धेरै गतिमा कुदाउने आकर्षण आफैँ हराउँछ।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer betont, dass ein Tempolimit rasch Emissionen senkt, ohne den Staatshaushalt stark zu belasten?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Nadia' },
              { key: 'e', label: 'e', text: 'Stefan' },
              { key: 'f', label: 'f', text: 'Anja' },
              { key: 'g', label: 'g', text: 'Kemal' },
              { key: 'h', label: 'h', text: 'Ute' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Klima-vs.-Bahn-Falle (f vs. h)',
              en: 'Climate-measure split (f vs. h)',
              ne: 'जलवायु उपायको फरक तर्क',
            },
            evidence: 'würde ein generelles Limit Millionen Tonnen Treibhausgase pro Jahr einsparen – und zwar sofort, ohne dass der Staat dafür Milliarden an Steuergeldern für neue Großprojekte ausgeben müsste.',
            explain: {
              en: 'Anja (f) cites Federal Environment Agency figures showing an immediate drop in greenhouse gases at virtually no cost to taxpayers.',
              ne: 'Anja (f) ले सरकारी बजेटमा अर्बौँ भार नपारी तत्कालै लाखौँ टन हरितगृह ग्यास घटाउन सकिने तर्क गरेकी छन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer stützt seine Zustimmung auf ruhigere Fahrerfahrungen in europäischen Nachbarländern?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Nadia' },
              { key: 'e', label: 'e', text: 'Stefan' },
              { key: 'f', label: 'f', text: 'Anja' },
              { key: 'g', label: 'g', text: 'Kemal' },
              { key: 'h', label: 'h', text: 'Ute' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Auslandserfahrung-Suche',
              en: 'Cross-border driving experience match',
              ne: 'छिमेकी देशको यात्रा अनुभव पहिचान',
            },
            evidence: 'Jedes Mal, wenn ich mit dem Auto über die Grenze nach Österreich oder in die Niederlande fahre, merke ich sofort, wie entspannt der Verkehr dort fließt.',
            explain: {
              en: 'Clara (a) points to her noticeably calmer driving experiences across the border in Austria and the Netherlands with less tailgating.',
              ne: 'अस्ट्रिया र नेदरल्यान्ड्समा सीमा पार गर्नेबित्तिकै ट्राफिक शान्त र तनावमुक्त हुने आफ्नै अनुभव Clara (a) ले सुनाएकी छन्।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer verweist auf berufliche Eindrücke bei schweren Verkehrsunfällen als klares Argument für ein Limit?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Nadia' },
              { key: 'e', label: 'e', text: 'Stefan' },
              { key: 'f', label: 'f', text: 'Anja' },
              { key: 'g', label: 'g', text: 'Kemal' },
              { key: 'h', label: 'h', text: 'Ute' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Berufspraxis-Suche',
              en: 'First-responder experience match',
              ne: 'पेशागत अनुभव पहिचान',
            },
            evidence: 'Als Rettungssanitäter rücke ich seit acht Jahren regelmäßig zu schweren Autobahnunfällen aus. ... Ein Tempolimit rettet ganz konkret Menschenleben.',
            explain: {
              en: 'Paramedic Kemal (g) cites eight years of attending severe motorway crashes to argue that a speed limit directly saves lives.',
              ne: 'आठ वर्षदेखि राजमार्गका गम्भीर दुर्घटनामा खटिएका स्वास्थ्यकर्मी Kemal (g) ले गति सीमाले सिधै मान्छेको ज्यान बचाउँछ भन्छन्।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer spricht sich für digitale Schilder aus, die die Höchstgeschwindigkeit je nach Wetter und Verkehr steuern?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Nadia' },
              { key: 'e', label: 'e', text: 'Stefan' },
              { key: 'f', label: 'f', text: 'Anja' },
              { key: 'g', label: 'g', text: 'Kemal' },
              { key: 'h', label: 'h', text: 'Ute' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Flexibel-vs.-Pauschal-Falle (c vs. d)',
              en: 'Dynamic-signs vs. blanket-rejection split',
              ne: 'डिजिटल साइनबोर्ड र सामान्य विरोध छुट्याउने',
            },
            evidence: 'Statt einer starren Regel für alle Tageszeiten halte ich digitale Verkehrsbeeinflussungsanlagen für deutlich klüger. Bei starkem Regen, Nebel oder hohem Verkehrsaufkommen schalten diese Schilder automatisch auf hundert oder hundertzwanzig herunter',
            explain: {
              en: 'Nadia (d) favors variable digital traffic signs that automatically lower limits in rain, fog, or heavy traffic while allowing higher speeds when roads are clear.',
              ne: 'Nadia (d) ले वर्षा, कुहिरो वा भीड हेरेर गति आफैँ घटाउने डिजिटल बोर्डलाई स्थिर नियमभन्दा चलाख समाधान ठानेकी छन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer hält die Debatte für eine Ablenkung von dringenderen Investitionen in das Schienennetz?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Nadia' },
              { key: 'e', label: 'e', text: 'Stefan' },
              { key: 'f', label: 'f', text: 'Anja' },
              { key: 'g', label: 'g', text: 'Kemal' },
              { key: 'h', label: 'h', text: 'Ute' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Ablenker-Falle (Stefan e)',
              en: 'Off-topic distractor check (Stefan e)',
              ne: 'प्रसंगबाहिरको कमेन्ट (e) बाट जोगिने',
            },
            evidence: 'weil er die politische Aufmerksamkeit völlig falsch lenkt. Statt jahrelang über zwanzig Stundenkilometer mehr oder weniger zu streiten, sollten wir endlich marode Eisenbahnbrücken sanieren und Fernzüge so pünktlich machen',
            explain: {
              en: 'Ute (h) calls the speed-limit row a distraction from repairing crumbling rail bridges and making long-distance trains punctual. (Stefan e is the unused distractor about rest stops.)',
              ne: 'Ute (h) का अनुसार यो विवादले जीर्ण रेल पुल मर्मत र रेल समयमै चलाउने मुख्य कामबाट ध्यान भड्काएको छ। (Stefan e राजमार्गका रेस्ट-स्टपको गुनासो भएकाले बाँकी रहने जाल हो।)',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 5 · Regeln & Überschriften (3 Paragrafen · a–h · 28–30)
      // -----------------------------------------------------------------------
      {
        teil: 5,
        title: 'Regeln & Überschriften',
        suggestedMin: 11,
        directionsDe:
          'Sie lesen Auszüge aus der Nutzungsordnung des städtischen Carsharing-Verbunds „MobilNetz“. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Nutzungsordnung des städtischen Carsharing-Verbunds „MobilNetz“ (Auszug)',
            subhead: 'Verbindliche Bedingungen für registrierte Privat- und Geschäftskunden',
            paragraphs: [
              {
                de: '(28) · Zur Nutzung der Flotte sind ausschließlich Personen zugelassen, die das einundzwanzigste Lebensjahr vollendet haben und seit mindestens einem Jahr eine in Deutschland gültige Fahrerlaubnis der Klasse B besitzen. Der Originalführerschein ist alle zwölf Monate per Video-Prüfung oder an einer Partnerstation erneut vorzulegen. Die persönliche Zugangskarte sowie die Zugangsdaten der App dürfen unter keinen Umständen an Familienangehörige oder andere Dritte weitergegeben werden; Verstöße führen zur sofortigen Sperrung des Kontos.',
                marks: [
                  ['Zur Nutzung der Flotte sind ausschließlich Personen zugelassen', 'answer'],
                  ['Der Originalführerschein ist alle zwölf Monate per Video-Prüfung oder an einer Partnerstation erneut vorzulegen', 'answer'],
                  ['dürfen unter keinen Umständen an Familienangehörige oder andere Dritte weitergegeben werden', 'answer'],
                ],
              },
              {
                de: '(29) · Vor jeder Abfahrt sind Kundinnen und Kunden verpflichtet, Karosserie und Innenraum kurz auf neue Kratzer, Beulen oder fehlende Ausstattung zu prüfen und bislang ungemeldete Mängel sofort mit Foto über die App zu melden. Verbrennerfahrzeuge müssen bei Rückgabe noch eine Tankfüllung von mindestens einem Viertel aufweisen; getankt wird kostenfrei mit der im Handschuhfach hinterlegten Tankkarte. Elektrofahrzeuge sind am Ende jeder Buchung unverzüglich an die Ladesäule der Heimatstation anzuschließen, sodass der Ladevorgang sichtbar startet.',
                marks: [
                  ['Vor jeder Abfahrt sind Kundinnen und Kunden verpflichtet, Karosserie und Innenraum kurz auf neue Kratzer, Beulen oder fehlende Ausstattung zu prüfen', 'answer'],
                  ['Tankfüllung von mindestens einem Viertel aufweisen', 'answer'],
                  ['Elektrofahrzeuge sind am Ende jeder Buchung unverzüglich an die Ladesäule der Heimatstation anzuschließen', 'answer'],
                ],
              },
              {
                de: '(30) · Gebuchte Fahrten lassen sich bis spätestens zwei Stunden vor Mietbeginn gebührenfrei in der App stornieren; danach wird die Hälfte des Zeitpreises berechnet. Zeichnet sich während der Fahrt ab, dass die vereinbarte Rückgabezeit nicht eingehalten werden kann, muss die Buchung noch vor Fristablauf verlängert werden, um hohe Verzugsgebühren wegen blockierter Nachfolgebuchungen zu vermeiden. Sämtliche Fahrzeuge sind Nichtraucherwagen; bei starker Verschmutzung, Tierhaaren oder Rauchgeruch erhebt MobilNetz eine Reinigungspauschale von fünfundachtzig Euro.',
                marks: [
                  ['bis spätestens zwei Stunden vor Mietbeginn gebührenfrei in der App stornieren', 'answer'],
                  ['hohe Verzugsgebühren wegen blockierter Nachfolgebuchungen zu vermeiden', 'answer'],
                  ['bei starker Verschmutzung, Tierhaaren oder Rauchgeruch erhebt MobilNetz eine Reinigungspauschale', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Sondertarife und Rabattprogramme für Studierende und Auszubildende' },
              { key: 'b', de: 'Kontrollpflichten vor Fahrtantritt sowie Tank- und Laderegeln' },
              { key: 'c', de: 'Bestimmungen für Auslandsfahrten und Autobahn-Mautgebühren' },
              { key: 'd', de: 'Versicherungsschutz und Selbstbeteiligung nach einem Verkehrsunfall' },
              { key: 'e', de: 'Zulassungsvoraussetzungen, Führerscheinprüfung und Weitergabeverbot' },
              { key: 'f', de: 'Pflichten der Nutzenden beim saisonalen Reifenwechsel' },
              { key: 'g', de: 'Stornierungsfristen, Verspätungen und Sauberkeitspflichten' },
              { key: 'h', de: 'Kündigungsfristen der Mitgliedschaft und Rückzahlung der Kaution' },
            ],
          },
        ],
        questions: [
          {
            num: 28,
            format: 'match',
            prompt: 'Welche Überschrift (a–h) passt zu Abschnitt (28)?',
            options: [
              { key: 'a', label: 'a', text: 'Titel a' },
              { key: 'b', label: 'b', text: 'Titel b' },
              { key: 'c', label: 'c', text: 'Titel c' },
              { key: 'd', label: 'd', text: 'Titel d' },
              { key: 'e', label: 'e', text: 'Titel e' },
              { key: 'f', label: 'f', text: 'Titel f' },
              { key: 'g', label: 'g', text: 'Titel g' },
              { key: 'h', label: 'h', text: 'Titel h' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Gesamt-Inhalt-Abgleich',
              en: 'Three-part heading match',
              ne: 'तीनवटै नियम समेट्ने शीर्षक',
            },
            evidence: 'Zur Nutzung der Flotte sind ausschließlich Personen zugelassen ... Der Originalführerschein ist alle zwölf Monate ... erneut vorzulegen ... dürfen unter keinen Umständen an Familienangehörige oder andere Dritte weitergegeben werden',
            explain: {
              en: 'Paragraph (28) specifies eligibility (age 21+, 1-year license), annual license checks, and the strict ban on sharing access cards or app logins — all three elements of heading e.',
              ne: 'अनुच्छेद (28) ले योग्यता (२१ वर्ष र १ वर्ष पुरानो लाइसेन्स), वार्षिक लाइसेन्स जाँच र कार्ड अरूलाई दिन नपाइने नियम तीनै कुरा समेट्छ, जुन शीर्षक e हो।',
            },
          },
          {
            num: 29,
            format: 'match',
            prompt: 'Welche Überschrift (a–h) passt zu Abschnitt (29)?',
            options: [
              { key: 'a', label: 'a', text: 'Titel a' },
              { key: 'b', label: 'b', text: 'Titel b' },
              { key: 'c', label: 'c', text: 'Titel c' },
              { key: 'd', label: 'd', text: 'Titel d' },
              { key: 'e', label: 'e', text: 'Titel e' },
              { key: 'f', label: 'f', text: 'Titel f' },
              { key: 'g', label: 'g', text: 'Titel g' },
              { key: 'h', label: 'h', text: 'Titel h' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Schaden-vs.-Unfall-Falle (b vs. d)',
              en: 'Pre-trip damage check vs. crash insurance trap',
              ne: 'यात्राअघिको जाँच र दुर्घटना बिमा छुट्याउने जाल',
            },
            evidence: 'Vor jeder Abfahrt sind Kundinnen und Kunden verpflichtet, Karosserie und Innenraum kurz auf neue Kratzer ... zu prüfen ... Tankfüllung von mindestens einem Viertel ... Elektrofahrzeuge sind am Ende jeder Buchung unverzüglich an die Ladesäule der Heimatstation anzuschließen',
            explain: {
              en: 'Paragraph (29) covers pre-drive scratch checks, leaving at least a quarter tank of fuel, and plugging in EVs — matching heading b. Heading d invents accident insurance rules not in the text.',
              ne: 'अनुच्छेद (29) मा यात्राअघि गाडी जाँच्ने, कम्तीमा एक चौथाइ इन्धन राख्ने र इलेक्ट्रिक गाडी चार्जमा जोड्ने नियम छन् (शीर्षक b)। शीर्षक d को दुर्घटना बिमा पाठमा छैन।',
            },
          },
          {
            num: 30,
            format: 'match',
            prompt: 'Welche Überschrift (a–h) passt zu Abschnitt (30)?',
            options: [
              { key: 'a', label: 'a', text: 'Titel a' },
              { key: 'b', label: 'b', text: 'Titel b' },
              { key: 'c', label: 'c', text: 'Titel c' },
              { key: 'd', label: 'd', text: 'Titel d' },
              { key: 'e', label: 'e', text: 'Titel e' },
              { key: 'f', label: 'f', text: 'Titel f' },
              { key: 'g', label: 'g', text: 'Titel g' },
              { key: 'h', label: 'h', text: 'Titel h' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Storno-vs.-Kündigung-Falle (g vs. h)',
              en: 'Booking cancellation vs. contract termination trap',
              ne: 'बुकिङ रद्द र सदस्यता खारेज छुट्याउने जाल',
            },
            evidence: 'bis spätestens zwei Stunden vor Mietbeginn gebührenfrei in der App stornieren ... hohe Verzugsgebühren wegen blockierter Nachfolgebuchungen ... Reinigungspauschale von fünfundachtzig Euro.',
            explain: {
              en: 'Paragraph (30) deals with canceling single bookings (2-hour window), late-return penalties, and non-smoking/cleaning fees — exactly heading g, not canceling membership (h).',
              ne: 'अनुच्छेद (30) ले यात्रा बुकिङ रद्द गर्ने समयसीमा, ढिलो फिर्ता गर्दाको जरिवाना र सरसफाइ शुल्कबारे बताउँछ (शीर्षक g), सदस्यता खारेजबारे होइन।',
            },
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 3 · SCHREIBEN (75 Minuten · 2 Aufgaben · 100 Punkte)
  // ===========================================================================
  schreiben: {
    minutes: 75,
    parts: [
      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 1 · Forumsbeitrag (Erörterung) · ~150 Wörter · 60 Punkte
      // -----------------------------------------------------------------------
      {
        teil: 1,
        taskType: 'forum',
        title: 'Forumsbeitrag (Erörterung)',
        suggestedMin: 45,
        targetWords: 150,
        minWordsKillSwitch: 75,
        pointsLabel: '60 Punkte',
        register: 'neutral',
        directionsDe:
          'Sie schreiben einen Forumsbeitrag für ein Städte- und Mobilitätsportal zum Thema „Kostenloser öffentlicher Nahverkehr in deutschen Großstädten“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zum kostenlosen öffentlichen Nahverkehr in deutschen Großstädten.',
            en: 'State your own opinion on fare-free public transport in major German cities.',
            ne: 'जर्मनीका ठूला सहरमा नि:शुल्क सार्वजनिक यातायातबारे आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum viele Stadtbewohner trotz bestehender Angebote noch das eigene Auto nutzen.',
            en: 'Give reasons why many city residents still use their own car despite existing transit options.',
            ne: 'सुविधा हुँदाहुँदै पनि सहरका धेरै बासिन्दा किन अझै आफ्नै कार चलाउँछन् भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie weitere Möglichkeiten, den öffentlichen Nahverkehr attraktiver zu machen.',
            en: 'Name other ways to make public transport more appealing.',
            ne: 'सार्वजनिक यातायातलाई अझ आकर्षक बनाउने अरू उपायहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser anderen Möglichkeiten.',
            en: 'Explain the advantages of those other approaches.',
            ne: 'ती अरू उपायका फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 prompt points developed with concrete mobility examples and clear reasoning. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस उदाहरण र तर्कसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Balanced 4-paragraph layout with B2 connectors (“Da …”, “Einerseits … andererseits”, “Neben … daher”, “Zusammenfassend”).',
            ne: 'सन्तुलित ४ अनुच्छेद र “Da …”, “Einerseits … andererseits”, “Neben … daher”, “Zusammenfassend” जस्ता B2 संयोजक।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Reliable verb-final order in subordinate clauses (“dass”, “weil”, “obwohl”), clean noun cases, and accurate passive or relative structures.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सही वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Specific B2 mobility vocabulary (“Verkehrswende”, “Taktzeiten verdichten”, “Hauptverkehrszeit”, “Lebensqualität”) instead of repeating “gut / billig / Auto”.',
            ne: '“gut / billig / Auto” नदोहोर्‍याई “Verkehrswende”, “Taktzeiten verdichten”, “Lebensqualität” जस्ता विविध B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der Debatte über eine gerechte Verkehrswende befürworte ich einen kostenlosen öffentlichen Nahverkehr in deutschen Großstädten ausdrücklich. Da täglich hunderttausende Pendlerinnen und Familien auf Busse und Bahnen angewiesen sind, würde ein gebührenfreies System spürbar soziale Entlastung schaffen und zugleich den Klimaschutz im Alltag voranbringen.

Dass dennoch viele Stadtbewohner bislang nicht auf ihr privates Fahrzeug verzichten, hat nachvollziehbare Gründe. Einerseits empfinden Berufstätige die aktuellen Ticketpreise im Vergleich zu vorhandenen Fixkosten oft als unattraktiv; andererseits schrecken häufige Verspätungen, volle Wagen zur Hauptverkehrszeit sowie unübersichtliche Umstiege in den Außenbezirken viele Menschen ab.

Neben dem Wegfall der Fahrpreise braucht es daher gezielte Qualitätsverbesserungen. Verkehrsbetriebe könnten beispielsweise die Taktzeiten in Randgebieten verdichten, eigene Busspuren ohne Staugefahr einrichten sowie saubere, barrierefreie Umsteigebahnhöfe mit sicheren Fahrradparkhäusern und verlässlichen Echtzeitinformationen in einer einheitlichen App ausbauen.

Der große Vorteil dieser Maßnahmen besteht darin, dass der Nahverkehr endlich nicht nur günstiger, sondern auch schneller und berechenbarer wird als das Auto. Wenn Fahrgäste pünktlich und entspannt ihr Ziel erreichen, sinken dauerhaft Lärm, Abgase und Parkplatzdruck. Zusammenfassend gewinnt die gesamte Stadt an Lebensqualität.`,
          marks: [
            ['befürworte ich einen kostenlosen öffentlichen Nahverkehr in deutschen Großstädten ausdrücklich', 'answer'],
            ['Da täglich hunderttausende Pendlerinnen und Familien auf Busse und Bahnen angewiesen sind', 'clue'],
            ['Einerseits empfinden Berufstätige die aktuellen Ticketpreise im Vergleich zu vorhandenen Fixkosten oft als unattraktiv', 'answer'],
            ['andererseits schrecken häufige Verspätungen, volle Wagen zur Hauptverkehrszeit sowie unübersichtliche Umstiege in den Außenbezirken viele Menschen ab', 'answer'],
            ['Neben dem Wegfall der Fahrpreise braucht es daher gezielte Qualitätsverbesserungen', 'clue'],
            ['die Taktzeiten in Randgebieten verdichten, eigene Busspuren ohne Staugefahr einrichten sowie saubere, barrierefreie Umsteigebahnhöfe', 'answer'],
            ['Der große Vorteil dieser Maßnahmen besteht darin, dass der Nahverkehr endlich nicht nur günstiger, sondern auch schneller und berechenbarer wird', 'answer'],
            ['Zusammenfassend gewinnt die gesamte Stadt an Lebensqualität', 'clue'],
          ],
          why: {
            en: '171 words. Gives every one of the 4 bullets its own focused paragraph, weaves together strong B2 linking phrases (“Da …”, “Einerseits … andererseits”, “Neben … daher”, “nicht nur …, sondern auch”, “Zusammenfassend”), and uses crisp mobility terms (“Verkehrswende”, “Taktzeiten verdichten”, “Echtzeitinformationen”).',
            ne: '१७१ शब्द। चारै बुँदालाई छुट्टाछुट्टै सन्तुलित अनुच्छेद दिइएको छ, “Einerseits … andererseits”, “nicht nur …, sondern auch” र “Zusammenfassend” जस्ता B2 संयोजक र सटीक यातायात शब्दावलीले लेखलाई पूर्ण अंकको स्तरमा पुर्‍याएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde kostenlose Busse und Bahnen in großen Städten sehr gut. Viele Menschen haben heute wenig Geld und die Tickets sind oft zu teuer für Familien.

Trotzdem fahren viele Leute mit dem Auto, weil das Auto bequem ist und die Bahn oft zu spät kommt. Außerdem muss man mit dem Auto nicht auf den Bus warten, wenn es regnet.

Man kann den Nahverkehr auch besser machen. Zum Beispiel sollte man neue Busse kaufen und die Bahnhöfe sauberer machen. Das ist gut, weil die Leute dann lieber mit der Bahn fahren und es weniger Stau gibt.`,
          marks: [
            ['sehr gut', 'trap'],
            ['weil das Auto bequem ist und die Bahn oft zu spät kommt', 'clue'],
            ['Man kann den Nahverkehr auch besser machen', 'trap'],
            ['Das ist gut, weil die Leute dann lieber mit der Bahn fahren', 'trap'],
          ],
          why: {
            en: 'Only 95 words (well below the 150-word B2 minimum), overuses basic words (“sehr gut”, “Leute”, “Auto”), keeps bullets 3 and 4 very thin, and repeats flat “weil”-clauses instead of B2 discourse connectors.',
            ne: 'जम्मा ९५ शब्द मात्र छ (१५० शब्दको B2 लक्ष्यभन्दा धेरै कम), “sehr gut / Leute / Auto” बारम्बार दोहोरिएको छ, बुँदा ३ र ४ सतही छन्, र वाक्य संरचना साधारण “weil” मै सीमित छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Map 4 equal blocks', ne: '१. ४ बराबर अनुच्छेद बाँड्नुहोस्' },
            en: 'Target ~40–45 words per bullet so you comfortably reach 165–185 words while covering every required angle.',
            ne: 'हरेक बुँदामा ~४०–४५ शब्द लेख्ने योजना बनाउनुहोस् ताकि सबै पक्ष समेटिएर सहजै १६५–१८५ शब्द पुगोस्।',
          },
          {
            label: { en: '2. Upgrade connectors', ne: '२. B2 संयोजक चलाउनुहोस्' },
            en: 'Use “Einerseits … andererseits”, “Neben … daher”, and “nicht nur …, sondern auch” instead of chaining simple “und / weil” sentences.',
            ne: 'साधारण “und / weil” को सट्टा “Einerseits … andererseits”, “Neben … daher” र “nicht nur …, sondern auch” प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Proofread verbs', ne: '३. क्रिया र शब्दसंख्या जाँच्नुहोस्' },
            en: 'Save 5 minutes at the end to verify word count (>150), subordinate verb-end order, and exact plural/case endings.',
            ne: 'अन्तिम ५ मिनेटमा शब्द संख्या (>१५०), सहायक वाक्यको अन्तिम क्रिया र नामको रूप जाँच्नुहोस्।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Formelle Nachricht (Scrambled Cards) · ~100w · 40 Pts
      // -----------------------------------------------------------------------
      {
        teil: 2,
        taskType: 'scrambled-cards',
        title: 'Formelle Nachricht',
        suggestedMin: 30,
        targetWords: 100,
        minWordsKillSwitch: 50,
        pointsLabel: '40 Punkte',
        register: 'Sie',
        directionsDe:
          'Sie arbeiten in einem mittelständischen Unternehmen und pendeln täglich mit öffentlichen Verkehrsmitteln zur Arbeit. Gestern hat die Geschäftsleitung angekündigt, dass der monatliche Arbeitgeberzuschuss zum Jobticket ab dem nächsten Quartal wegen Sparmaßnahmen komplett gestrichen wird. Schreiben Sie eine formelle E-Mail an den Mobilitätsbeauftragten Ihres Betriebs, Herrn Thomas Wegner. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Machen Sie einen konkreten Vorschlag für ein flexibles, bezahlbares ÖPNV-Modell für die Belegschaft.',
            en: 'Propose a concrete flexible, affordable public-transit model for staff. (Scrambled — put this 3rd, right after explaining the impact!)',
            ne: 'कर्मचारीका लागि लचिलो र किफायती सार्वजनिक यातायात मोडलको ठोस प्रस्ताव राख्नुहोस्। (क्रम नमिलेको कार्ड — असर बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Bitten Sie höflich um eine Rückmeldung oder ein kurzes Gespräch und danken Sie für die Mühe.',
            en: 'Politely ask for feedback or a short meeting and express thanks. (Put this 4th, right before signing off!)',
            ne: 'शिष्टतापूर्वक जवाफ वा छोटो भेटको अनुरोध गर्दै धन्यवाद दिनुहोस्। (बिदाइअघि चौथोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (geplanter Wegfall des Jobticket-Zuschusses ab dem kommenden Quartal).',
            en: 'State why you are writing (planned end of the Jobticket subsidy next quarter). (Put this 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको विषय (अर्को त्रैमासिकदेखि Jobticket अनुदान हट्ने घोषणा) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie, welche Folgen der Wegfall für Sie und viele Kolleginnen und Kollegen im Alltag hat.',
            en: 'Explain what impact losing the subsidy will have on you and many colleagues. (Put this 2nd, right after the occasion!)',
            ne: 'अनुदान हटेमा तपाईं र धेरै सहकर्मीको दैनिकीमा के असर पर्छ स्पष्ट पार्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled prompt cards addressed with concrete workplace details. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (विषय, असर, ठोस प्रस्ताव, शिष्ट अनुरोध) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reordered into logical workplace email flow (Betreff → Anrede → Anlass → Folgen → konkreter Vorschlag → Gesprächsbitte → Grußformel) using diplomatic Konjunktiv II.',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रममा मिलाउने (Betreff → विषय → असर → प्रस्ताव → अनुरोध → बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase start after greeting comma, accurate subordinate clauses.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको कमा (,) र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Workplace & mobility terms (“betrieblicher Zuschuss”, “finanzielle Mehrbelastung”, “gestaffelter Zuschuss”, “steuerfreier Sachbezug”).',
            ne: 'कार्यालय र यातायात शब्दावली (“betrieblicher Zuschuss”, “finanzielle Mehrbelastung”, “gestaffelter Zuschuss”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Rückmeldung zum geplanten Wegfall des Jobticket-Zuschusses

Sehr geehrter Herr Wegner,

mit großem Bedauern habe ich gestern die interne Mitteilung gelesen, dass unser betrieblicher Zuschuss zum Jobticket ab dem kommenden Quartal aus Kostengründen gestrichen werden soll.

Für mich sowie zahlreiche Kolleginnen und Kollegen, die täglich mit Bus und S-Bahn zur Arbeit pendeln, bedeutet dieser Schritt eine spürbare finanzielle Mehrbelastung. Zudem befürchte ich, dass einige Mitarbeitende dadurch wieder auf das Auto umsteigen, obwohl die Parkplätze auf dem Firmengelände bereits stark ausgelastet sind.

Ich würde daher vorschlagen, statt einer vollständigen Streichung ein flexibles ÖPNV-Modell zu prüfen: Denkbar wäre ein gestaffelter Zuschuss für alle, die mindestens dreimal wöchentlich mit Bus und Bahn anreisen, finanziert über den steuerfreien Sachbezug.

Für eine kurze Rückmeldung oder ein persönliches Gespräch wäre ich Ihnen sehr dankbar.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Rückmeldung zum geplanten Wegfall des Jobticket-Zuschusses', 'clue'],
            ['mit großem Bedauern habe ich gestern die interne Mitteilung gelesen, dass unser betrieblicher Zuschuss zum Jobticket ab dem kommenden Quartal aus Kostengründen gestrichen werden soll', 'answer'],
            ['bedeutet dieser Schritt eine spürbare finanzielle Mehrbelastung', 'answer'],
            ['Ich würde daher vorschlagen, statt einer vollständigen Streichung ein flexibles ÖPNV-Modell zu prüfen', 'answer'],
            ['ein gestaffelter Zuschuss für alle, die mindestens dreimal wöchentlich mit Bus und Bahn anreisen', 'clue'],
            ['Für eine kurze Rückmeldung oder ein persönliches Gespräch wäre ich Ihnen sehr dankbar', 'answer'],
          ],
          why: {
            en: '133 words. Unscrambles the 4 cards cleanly (Card 3 → Card 4 → Card 1 → Card 2), opens with a clear subject line and formal lowercase start, ties employee costs to the company’s own crowded parking lot, and offers a realistic cost-saving compromise in diplomatic Konjunktiv II.',
            ne: '१३३ शब्द। छरिएका ४ कार्डलाई सही क्रममा (३ → ४ → १ → २) मिलाइएको छ, स्पष्ट विषय र औपचारिक सम्बोधन छ, कर्मचारीको खर्चसँगै कम्पनीको पार्किङ समस्यालाई जोडेर शिष्ट Konjunktiv II मा व्यावहारिक समाधान सुझाइएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Herr Wegner,

Sie müssen sofort ein neues Ticket-Modell für uns machen. Danke für Ihre Mühe und antworten Sie mir schnell. Ich schreibe wegen der E-Mail von gestern über das Jobticket. Ohne das Geld wird mein Weg zur Arbeit viel zu teuer und ich finde das sehr unfair für alle Mitarbeiter.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Herr Wegner', 'trap'],
            ['Sie müssen sofort ein neues Ticket-Modell für uns machen', 'trap'],
            ['Danke für Ihre Mühe und antworten Sie mir schnell', 'trap'],
            ['Ich schreibe wegen der E-Mail von gestern über das Jobticket', 'clue'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 54 words (barely above the 50-word zero-point cutoff!). Copies the scrambled card order blindly (making a demand and thanking the recipient before even naming the email from yesterday), sounds pushy (“Sie müssen sofort”), gives no concrete flexible model, and uses casual “Hallo / Viele Grüße”.',
            ne: 'जम्मा ५४ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक!)। छरिएकै क्रममा लेख्दा के विषय हो नबताउँदै आदेश र धन्यवाद दिइएको छ, “Sie müssen sofort” रुखो सुनिन्छ, कुनै ठोस विकल्प दिइएको छैन, र “Hallo / Viele Grüße” अनौपचारिक छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Number cards first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Reorder the 4 scrambled cards before drafting: 1 Occasion → 2 Consequences → 3 Concrete proposal → 4 Polite request & thanks.',
            ne: 'लेख्नुअघि छरिएका ४ कार्डलाई सही क्रममा राख्नुहोस्: १ विषय → २ असर → ३ ठोस प्रस्ताव → ४ शिष्ट अनुरोध र धन्यवाद।',
          },
          {
            label: { en: '2. Keep workplace diplomacy', ne: '२. कार्यालयीय शिष्टता राख्नुहोस्' },
            en: 'Use “Betreff:”, “Sehr geehrter Herr …,” (lowercase next word), Konjunktiv II (“würde vorschlagen / wäre dankbar”), and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, “Sehr geehrter Herr …,” (पछि सानो अक्षर), Konjunktiv II (“würde vorschlagen / wäre dankbar”) र “Mit freundlichen Grüßen” + पूरा नाम लेख्नुहोस्।',
          },
          {
            label: { en: '3. Show mutual benefit', ne: '३. दुवै पक्षको फाइदा देखाउनुहोस्' },
            en: 'Propose a realistic win-win model (e.g., tiered subsidy or tax-free benefit) instead of simply complaining.',
            ne: 'गुनासो मात्र गर्नुको सट्टा कम्पनी र कर्मचारी दुवैलाई मिल्ने व्यावहारिक विकल्प (जस्तै स्तरीय अनुदान) सुझाउनुहोस्।',
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 4 · SPRECHEN (15 Minuten Vorbereitung · 2 Teile)
  // ===========================================================================
  sprechen: {
    prepMin: 15,
    parts: [
      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 1 · Vortrag halten (15 min prep · ~4 min talk + Q&A)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Vortrag halten',
        cardType: 'prompt',
        prepMin: 15,
        speakMin: 4,
        modeLabel: {
          en: '4-min structured talk',
          ne: '४-मिनेट प्रस्तुति',
        },
        directionsDe:
          'Halten Sie einen klar gegliederten Kurzvortrag (ca. 4 Minuten) zum gewählten Thema. Beschreiben Sie verschiedene Möglichkeiten, stellen Sie eine Option genauer dar, wägen Sie Vor- und Nachteile ab und beantworten Sie anschließend Rückfragen Ihres Gesprächspartners sowie der Prüfenden.',
        promptTitle: 'Thema: Umweltfreundlich reisen in Europa – Nachtzug, Fernbus, Bahn oder Flug?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, heute durch Europa zu reisen.',
            cue: 'Fernbus · Tages-Schnellzug · Nachtzug · Kurzstreckenflug',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Reiseformen ausführlicher (Ablauf, Komfort, Kosten und Klimabilanz).',
            cue: 'Fokus: Europäischer Nachtzug (Liegewagen & Mini-Kabinen)',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen Ihrer gewählten Reiseform sachlich gegeneinander ab.',
            cue: 'Einerseits (Klimaschutz, Hotel gespart, Zentrum) … andererseits (Preis, begrenztes Netz)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein klares Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Partner- und Prüferfragen.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Danke für deinen sehr klaren Vortrag! Wie gehst du denn bei grenzüberschreitenden Bahnreisen mit der Sorge um Verspätungen oder verpasste Anschlüsse um?',
            en: 'Thanks for your very clear presentation! How do you deal with the worry about delays or missed connections on cross-border train trips?',
            ne: 'तपाईंको स्पष्ट प्रस्तुतिको लागि धन्यवाद! अन्तरदेशीय रेल यात्रामा ढिलाइ वा अर्को रेल छुट्ने चिन्ता कसरी व्यवस्थापन गर्नुहुन्छ नि?',
          },
          {
            speaker: 'Prüferin (Frau Richter)',
            gender: 'female',
            de: 'Finden Sie, dass Kurzstreckenflüge innerhalb Europas gesetzlich verboten werden sollten, oder halten Sie finanzielle Anreize für den besseren Weg?',
            en: 'Do you think short-haul flights within Europe should be banned by law, or do you consider financial incentives the better path?',
            ne: 'तपाईंको विचारमा युरोपभित्रका छोटा उडान कानुन बनाएरै रोक्नुपर्छ कि आर्थिक प्रोत्साहन राम्रो उपाय हो?',
          },
          {
            speaker: 'Prüfer (Herr Möller)',
            gender: 'male',
            de: 'Wie realistisch ist klimafreundliches Bahnreisen eigentlich für Berufstätige mit wenigen Urlaubstagen, die sehr weit entfernte Ziele wie Südspanien oder Skandinavien besuchen möchten?',
            en: 'How realistic is green rail travel for workers with limited vacation days who want to visit very distant places like southern Spain or Scandinavia?',
            ne: 'कम बिदा पाउने जागिरेहरूका लागि दक्षिण स्पेन वा स्क्यान्डिनेभियाजस्ता टाढाका ठाउँमा रेलबाट जानु कत्तिको व्यावहारिक छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Umweltfreundlich reisen in Europa“ vorstellen. Wer heute von Deutschland aus Nachbarländer besuchen möchte, hat grundsätzlich vier bekannte Optionen: den günstigen Fernbus, den schnellen Tageszug, den Nachtzug oder das Flugzeug. Während Kurzstreckenflüge auf dem Papier oft am schnellsten wirken, verursachen sie pro Person mit Abstand die höchsten Treibhausgasemissionen.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema', 'clue'],
              ['den günstigen Fernbus, den schnellen Tageszug, den Nachtzug oder das Flugzeug', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer darstellen möchte ich den europäischen Nachtzug, weil ich selbst vor einigen Monaten damit von München nach Venedig gereist bin. Der Ablauf ist wunderbar unkompliziert: Man steigt am späten Abend am Hauptbahnhof ein, richtet sich im Liegewagen oder in einer abschließbaren Mini-Kabine ein und wacht am nächsten Morgen erholt mitten in der Zielstadt auf. Dadurch spart man nicht nur wertvolle Urlaubszeit am Tag, sondern gleichzeitig auch eine teure Hotelübernachtung.',
            marks: [
              ['Genauer darstellen möchte ich den europäischen Nachtzug', 'clue'],
              ['steigt am späten Abend am Hauptbahnhof ein', 'answer'],
              ['spart man nicht nur wertvolle Urlaubszeit am Tag, sondern gleichzeitig auch eine teure Hotelübernachtung', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Reiseform. Ein entscheidender Vorteil besteht neben der hervorragenden Klimabilanz darin, dass lästige Sicherheitskontrollen, Gepäckgrenzen und lange Fahrten zu abgelegenen Flughäfen komplett wegfallen. Auf der anderen Seite muss man ehrlich sagen, dass Nachtzüge bei kurzfristiger Buchung relativ teuer sein können, noch längst nicht alle europäischen Regionen direkt verbinden und Menschen mit sehr leichtem Schlaf im rollenden Zug manchmal unruhiger ruhen. Zusammenfassend ist der Nachtzug auf mittleren Strecken bis etwa tausend Kilometer eine großartige Alternative zum Flugzeug. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Reiseform', 'clue'],
              ['lästige Sicherheitskontrollen, Gepäckgrenzen und lange Fahrten zu abgelegenen Flughäfen komplett wegfallen', 'answer'],
              ['bei kurzfristiger Buchung relativ teuer sein können, noch längst nicht alle europäischen Regionen direkt verbinden', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Danke für deinen sehr klaren Vortrag! Wie gehst du denn bei grenzüberschreitenden Bahnreisen mit der Sorge um Verspätungen oder verpasste Anschlüsse um?',
            marks: [
              ['Sorge um Verspätungen oder verpasste Anschlüsse', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine absolut berechtigte Frage, Daniel! Ich achte darauf, internationale Strecken möglichst auf einem durchgehenden Ticket über ein großes Bahnportal zu buchen, damit im Verspätungsfall meine gesetzlichen Fahrgastrechte für den nächsten Zug oder notfalls ein Hotel gelten. Außerdem plane ich bei Umstiegen bewusst mindestens dreißig Minuten Pufferzeit ein – damit reise ich deutlich entspannter.',
            marks: [
              ['Das ist eine absolut berechtigte Frage', 'clue'],
              ['auf einem durchgehenden Ticket über ein großes Bahnportal zu buchen', 'answer'],
              ['mindestens dreißig Minuten Pufferzeit ein', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Richter)',
            gender: 'female',
            de: 'Finden Sie, dass Kurzstreckenflüge innerhalb Europas gesetzlich verboten werden sollten, oder halten Sie finanzielle Anreize für den besseren Weg?',
            marks: [
              ['gesetzlich verboten werden sollten', 'clue'],
              ['finanzielle Anreize', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Aus meiner Sicht sind faire wirtschaftliche Regeln wirksamer als pauschale Verbote. Wenn europäische Staaten endlich die steuerliche Bevorzugung von Flugkerosin abbauen und diese Einnahmen gezielt in schnellere, bezahlbare Bahnverbindungen stecken, steigen die meisten Reisenden ganz freiwillig um. Ein gezieltes Verbot halte ich höchstens auf extrem kurzen Strecken für sinnvoll, auf denen es bereits eine direkte Schnellzugverbindung unter vier Stunden gibt.',
            marks: [
              ['faire wirtschaftliche Regeln wirksamer als pauschale Verbote', 'answer'],
              ['die steuerliche Bevorzugung von Flugkerosin abbauen', 'answer'],
              ['auf extrem kurzen Strecken für sinnvoll, auf denen es bereits eine direkte Schnellzugverbindung unter vier Stunden gibt', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot only brief keywords during prep so you speak naturally instead of reading. Use explicit signposts (“Genauer darstellen möchte ich …”, “Kommen wir zu den Vor- und Nachteilen …”) and answer both partner and examiner follow-ups with concrete, balanced arguments.',
          ne: 'तयारीमा मुख्य शब्द मात्र टिप्नुहोस् ताकि नहेरी स्वाभाविक बोल्न सकियोस्। हरेक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी तथा परीक्षक दुवैका प्रश्नमा ठोस, सन्तुलित तर्क दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes outlining 4 short keyword lists for Teil 1 and keep 7 minutes to sketch pros, cons, and a compromise for Teil 2.',
            ne: 'भाग १ का ४ बुँदा टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस र सम्झौताको खाकामा खर्चनुहोस्।',
          },
          {
            label: { en: '2. Signpost each card', ne: '२. हरेक कार्ड संकेत शब्दले जोड्नुहोस्' },
            en: 'Signal transitions aloud so examiners immediately follow your structure and award top Cohesion points.',
            ne: 'खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् ताकि परीक्षकले सजिलै संरचना पछ्याएर पूरा अंक दिऊन्।',
          },
          {
            label: { en: '3. Answer Q&A with nuance', ne: '३. प्रश्नोत्तरमा सन्तुलित जवाफ दिनुहोस्' },
            en: 'React directly to the question (“Das ist eine absolut berechtigte Frage …”) and give a nuanced 2–3 sentence answer with a concrete example.',
            ne: 'प्रश्नलाई सिधै सम्बोधन गरेर (“Das ist eine absolut berechtigte Frage …”) ठोस उदाहरणसहित २–३ वाक्यमा सन्तुलित उत्तर दिनुहोस्।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Diskussion (Pro & Kontra · 15m prep · ~5 min debate)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Diskussion (Pro & Kontra)',
        cardType: 'debate',
        prepMin: 15,
        speakMin: 5,
        modeLabel: {
          en: 'Pro/Contra pair debate',
          ne: 'पक्ष–विपक्ष बहस',
        },
        directionsDe:
          'Diskutieren Sie etwa 5 Minuten mit Ihrem Gesprächspartner über die Streitfrage. Vertreten Sie Ihren Standpunkt mit überzeugenden Argumenten, gehen Sie direkt auf die Einwände Ihres Partners ein und versuchen Sie am Ende, einen tragfähigen Kompromiss zu finden.',
        promptTitle: 'Streitfrage: Sollte auf deutschen Autobahnen ein generelles Tempolimit von 130 km/h eingeführt werden?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob Sie ein generelles Tempolimit von 130 km/h befürworten oder ablehnen.',
            cue: 'Ich spreche mich klar dafür aus … / Ich stehe einem pauschalen Limit skeptisch gegenüber …',
          },
          {
            head: '2. Sicherheit & Klimaschutz (Pro)',
            prompt: 'Weniger schwere Unfälle · gleichmäßigerer Verkehrsfluss · sofortige Einsparung von Treibhausgasen ohne hohe Staatskosten.',
            cue: 'Sicherheit · Entspannung · Klimaschutz',
          },
          {
            head: '3. Freiheit & Flexibilität (Kontra)',
            prompt: 'Moderne Sicherheitsassistenten · freie Nachtstrecken · Zeitverlust für Fernpendler und Außendienst · flexible digitale Schilder.',
            cue: 'Eigenverantwortung · digitale Steuerung',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Argumente Ihres Partners auf und finden Sie in der letzten Minute eine tragfähige Mittellösung.',
            cue: 'Könnten wir uns auf folgenden Mittelweg einigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Aber moderne Autos haben doch heute so gute Bremsen und Assistenzsysteme! Wenn die Autobahn spät abends komplett leer ist, gefährdet doch niemand andere, wenn er hundertsechzig fährt.',
            en: 'But modern cars have such great brakes and driver-assistance systems today! When the motorway is completely empty late at night, nobody puts others at risk driving 160.',
            ne: 'तर अहिलेका आधुनिक कारमा यति राम्रा ब्रेक र सुरक्षा प्रणाली छन् नि! राति खाली राजमार्गमा १६० को गतिमा चलाउँदा अरूलाई के खतरा हुन्छ र?',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Und denk mal an Techniker oder Außendienstler, die jede Woche hunderte Kilometer zwischen Kunden zurücklegen müssen – für die summiert sich der Zeitverlust bei hundertdreißig ordentlich auf.',
            en: 'And think about technicians or sales reps who drive hundreds of kilometers between clients every week — for them, the time lost at 130 really adds up.',
            ne: 'अनि हरेक हप्ता सयौँ किलोमिटर ग्राहक भेट्न हिँड्ने प्राविधिक र कर्मचारीबारे सोच्नुहोस् न — १३० मा सीमित गर्दा उनीहरूको धेरै समय खेर जान्छ।',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Spaltet ein starres Verbot nicht bloß unnötig die Gesellschaft, obwohl wir mit digitalen Verkehrszeichen doch viel intelligenter auf Wetter und Berufsverkehr reagieren könnten?',
            en: 'Doesn’t a rigid ban just divide society unnecessarily, when digital traffic signs could react far more smartly to weather and rush hour?',
            ne: 'डिजिटल साइनबोर्डले मौसम र भीडअनुसार चलाखीपूर्वक गति नियन्त्रण गर्न सकिने बेला कडा प्रतिबन्धले समाजलाई अनावश्यक विभाजन गर्दैन र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt in unsere Streitfrage einsteigen, Daniel. Ich bin klar dafür, auf deutschen Autobahnen ein generelles Tempolimit von hundertdreißig Kilometern pro Stunde einzuführen. Erstens zeigen alle europäischen Nachbarländer, dass der Verkehr dadurch spürbar ruhiger fließt und schwere Unfälle seltener werden. Zweitens sparen wir sofort Millionen Tonnen Treibhausgase ein, ohne dass der Staat Milliarden investieren müsste.',
            marks: [
              ['Ich bin klar dafür, auf deutschen Autobahnen ein generelles Tempolimit von hundertdreißig Kilometern pro Stunde einzuführen', 'answer'],
              ['sparen wir sofort Millionen Tonnen Treibhausgase ein', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Den Klimagedanken verstehe ich gut, aber ich stehe einem starren Limit rund um die Uhr skeptisch gegenüber. Auf vielen dicht befahrenen Strecken gelten ohnehin längst Begrenzungen. Wenn jedoch abends um elf die Autobahn frei ist und man ein modernes Auto mit guten Sicherheitsassistenten fährt, sehe ich keinen Grund, warum man nicht etwas zügiger vorankommen dürfte.',
            marks: [
              ['Den Klimagedanken verstehe ich gut, aber', 'clue'],
              ['Wenn jedoch abends um elf die Autobahn frei ist', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen nachvollziehbaren Punkt an – auf einer leeren Strecke fühlt sich hundertdreißig für geübte Fahrer langsam an. Allerdings steigt der Energieverbrauch oberhalb von hundertdreißig physikalisch enorm stark an, selbst bei modernen Fahrzeugen, und bei Dunkelheit verkürzt sich die Reaktionszeit erheblich. Gerade ungeübte Fahrer erleben riesige Geschwindigkeitsunterschiede beim Überholen als sehr stressig.',
            marks: [
              ['Da sprichst du einen nachvollziehbaren Punkt an', 'clue'],
              ['steigt der Energieverbrauch oberhalb von hundertdreißig physikalisch enorm stark an', 'answer'],
              ['riesige Geschwindigkeitsunterschiede beim Überholen als sehr stressig', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Stimmt, die großen Tempo-Unterschiede zwischen rechter und linker Spur sind wirklich gefährlich. Trotzdem fürchte ich, dass ein hartes Verbot vor allem Berufspendler und Außendienstler frustriert, die mangels pünktlicher Fernzüge auf das Auto angewiesen sind. Wären digitale Anzeigen, die je nach Verkehrslage und Wetter steuern, nicht viel intelligenter?',
            marks: [
              ['die großen Tempo-Unterschiede zwischen rechter und linker Spur sind wirklich gefährlich', 'clue'],
              ['Wären digitale Anzeigen, die je nach Verkehrslage und Wetter steuern, nicht viel intelligenter', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Diesen Gedanken finde ich richtig konstruktiv, denn niemand möchte eine gereizte Symboldebatte. Wie wäre folgender Kompromiss: Wir führen tagsüber zwischen sechs und zweiundzwanzig Uhr eine klare Regelgrenze von hundertdreißig Kilometern pro Stunde ein, um Sicherheit und Verkehrsfluss zu schützen. Gleichzeitig bauen wir auf ausgewählten, wenig befahrenen Fernkorridoren digitale Anlagen aus, die nachts bei klarer Sicht bis zu hundertfünfzig erlauben – kombiniert mit massiven Investitionen in pünktliche Fernzüge für Geschäftsreisende.',
            marks: [
              ['Diesen Gedanken finde ich richtig konstruktiv', 'clue'],
              ['Wie wäre folgender Kompromiss', 'clue'],
              ['tagsüber zwischen sechs und zweiundzwanzig Uhr eine klare Regelgrenze von hundertdreißig Kilometern pro Stunde', 'answer'],
              ['digitale Anlagen aus, die nachts bei klarer Sicht bis zu hundertfünfzig erlauben', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Das überzeugt mich absolut! Tagsüber gewinnen wir mehr Sicherheit und sparen Emissionen, nachts bleibt bei guter Sicht etwas Spielraum, und bessere Züge entlasten Berufstätige zusätzlich. Auf diesen Mittelweg können wir uns wunderbar einigen.',
            marks: [
              ['Das überzeugt mich absolut', 'clue'],
              ['Auf diesen Mittelweg können wir uns wunderbar einigen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Top B2 Interaction scores come from directly validating your partner’s last point (“Da sprichst du einen nachvollziehbaren Punkt an …”, “Diesen Gedanken finde ich richtig konstruktiv …”) before offering your counterargument and steering toward a realistic compromise.',
          ne: 'साथीको अघिल्लो तर्क स्वीकारेर (“Da sprichst du einen nachvollziehbaren Punkt an …”, “Diesen Gedanken finde ich richtig konstruktiv …”) आफ्नो जवाफ फर्काए र व्यावहारिक सम्झौता निकाले B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both angles', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Write down 2 solid arguments for your side, 2 objections your partner will likely raise, and 1 balanced middle-ground solution.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ बीचको सन्तुलित समाधान टिप्नुहोस्।',
          },
          {
            label: { en: '2. Keep turns lively', ne: '२. पालो छोटा र जीवन्त राख्नुहोस्' },
            en: 'Speak 30–40 seconds per turn, directly link back to what your partner just said, and avoid long monologues.',
            ne: 'एक पालो ३०–४० सेकेन्ड मात्र बोल्नुहोस्: साथीको भर्खरैको कुरा जोडेर जवाफ दिनुहोस् र लामो एकल भाषण नगर्नुहोस्।',
          },
          {
            label: { en: '3. Seal the compromise', ne: '३. स्पष्ट सम्झौतामा टुंग्याउनुहोस्' },
            en: 'Around minute 4, propose a concrete compromise (“Wie wäre folgender Kompromiss …”) so both speakers agree clearly.',
            ne: 'चौथो मिनेटतिर “Wie wäre folgender Kompromiss …” भनेर स्पष्ट साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_05
