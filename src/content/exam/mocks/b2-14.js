// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 14
// Theme: Tourismus & Overtourism (Eintrittsgebühren für überfüllte Städte, Kurzstreckenflüge vs. Bahn, Nachhaltiger Bergtourismus, Workation im Ausland, Nationalpark-Schutzordnung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_14 = {
  id: 'b2-14',
  level: 'b2',
  title: 'Übungssatz 14 · Tourismus & Overtourism',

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
            prompt: 'Die neue Gästekarte der Küstenstadt gilt ausschließlich für den Eintritt ins Hallenbad.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wo erhalten Urlauberinnen und Urlauber die digitale Gästekarte am einfachsten?',
            options: [
              { key: 'a', label: 'a', text: 'Direkt beim Busfahrer am Hauptbahnhof.' },
              { key: 'b', label: 'b', text: 'Erst nach einem persönlichen Termin im Rathaus.' },
              { key: 'c', label: 'c', text: 'Automatisch per E-Mail über ihre gebuchte Unterkunft.' },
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
                speaker: 'Stefan',
                gender: 'male',
                de: 'Hast du das heute in den Nachrichten gehört, Maren? Unsere historische Hafenstadt will ab dem Sommer an allen Wochenenden acht Euro Eintrittsgebühr von Tagesgästen verlangen. Für mich klingt das nach purer Abzocke.',
                marks: [
                  ['acht Euro Eintrittsgebühr von Tagesgästen verlangen', 'clue'],
                  ['Für mich klingt das nach purer Abzocke', 'trap'],
                ],
              },
              {
                speaker: 'Maren',
                gender: 'female',
                de: 'Im ersten Moment dachte ich auch, dass acht Euro für einen spontanen Kaffee am Hafen ärgerlich sind. Trotzdem stehe ich inzwischen klar hinter dem Beschluss. Letzten Samstag kam man in den engen Gassen rund um den Marktplatz kaum noch vorwärts, und die Reinigungskosten zahlt am Ende allein unsere kleine Gemeinde.',
                marks: [
                  ['dass acht Euro für einen spontanen Kaffee am Hafen ärgerlich sind', 'trap'],
                  ['Trotzdem stehe ich inzwischen klar hinter dem Beschluss', 'answer'],
                  ['in den engen Gassen rund um den Marktplatz kaum noch vorwärts', 'clue'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Na gut, der riesige Andrang ist wirklich ein Problem, und den Betrag selbst oder die Buchung per Smartphone fände ich für auswärtige Touristen auch gar nicht so schlimm. Was mich an der Verordnung richtig aufregt, ist jedoch etwas anderes: Selbst Menschen aus den Nachbardörfern, die hier ihre Großeltern besuchen oder zum Facharzt müssen, sollen sich vor jedem Besuch online freischalten lassen.',
                marks: [
                  ['den Betrag selbst oder die Buchung per Smartphone fände ich für auswärtige Touristen auch gar nicht so schlimm', 'trap'],
                  ['Selbst Menschen aus den Nachbardörfern, die hier ihre Großeltern besuchen oder zum Facharzt müssen, sollen sich vor jedem Besuch online freischalten lassen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Maren befürwortet die Einführung einer Tagesgebühr für auswärtige Gäste an Sommerwochenenden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Einräumung-dann-Zustimmung-Falle',
                  en: 'Initial-doubt-then-support trap',
                  ne: 'सुरुमा शंका गरेर पछि समर्थन गर्ने जाल',
                },
                evidence: 'Trotzdem stehe ich inzwischen klar hinter dem Beschluss.',
                explain: {
                  en: 'Although Maren admits €8 felt annoying at first, right after “Trotzdem” she states that she clearly supports the city’s decision.',
                  ne: 'सुरुमा ८ युरो झन्झटिलो लागेको स्वीकारे पनि “Trotzdem” पछि Maren यो निर्णयको स्पष्ट समर्थन गर्छिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was stört Stefan an der geplanten Eintrittsregelung am meisten?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass der Preis von acht Euro für auswärtige Urlauber viel zu hoch ist.' },
                  { key: 'b', label: 'b', text: 'Dass sich auch Bewohner der Nachbarorte für alltägliche Besuche anmelden müssen.' },
                  { key: 'c', label: 'c', text: 'Dass die Eintrittskarten ausschließlich über das Smartphone gekauft werden können.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Punkte-Falle',
                  en: 'Ruled-out objections trap',
                  ne: 'अस्वीकार गरिएका आपत्तिको जाल',
                },
                evidence: 'Selbst Menschen aus den Nachbardörfern, die hier ihre Großeltern besuchen oder zum Facharzt müssen, sollen sich vor jedem Besuch online freischalten lassen.',
                explain: {
                  en: 'Stefan explicitly says the €8 fee and smartphone booking are fine for tourists; his real anger is that neighbors visiting grandparents or doctors must register online every time.',
                  ne: 'Stefan ले पर्यटकका लागि ८ युरो र फोन बुकिङ ठीकै मान्छन्; उनलाई छिमेकी गाउँका मान्छेले आफन्त वा डाक्टर भेट्न आउँदासमेत अनलाइन दर्ता गर्नुपर्ने नियमले रिस उठाएको हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Albers',
                gender: 'male',
                de: 'Frau Lindhorst, ich muss nächsten Donnerstag früh zu einer Vertragsverhandlung nach Berlin. Stimmt es tatsächlich, dass unsere neue Reiserichtlinie überhaupt keine Inlandsflüge mehr erstattet?',
                marks: [
                  ['überhaupt keine Inlandsflüge mehr erstattet', 'trap'],
                ],
              },
              {
                speaker: 'Frau Lindhorst',
                gender: 'female',
                de: 'So pauschal gilt die Regel nicht, Herr Albers. Wenn die direkte Zugverbindung länger als fünf Stunden dauert oder ein wichtiger Nachttermin keine Bahnreise zulässt, genehmigen wir selbstverständlich weiterhin ein Flugticket. Auf der Strecke von Frankfurt nach Berlin fährt der Schnellzug allerdings in rund vier Stunden von Zentrum zu Zentrum – da kommt ein Flug nicht mehr infrage.',
                marks: [
                  ['Wenn die direkte Zugverbindung länger als fünf Stunden dauert oder ein wichtiger Nachttermin keine Bahnreise zulässt, genehmigen wir selbstverständlich weiterhin ein Flugticket', 'answer'],
                  ['fährt der Schnellzug allerdings in rund vier Stunden von Zentrum zu Zentrum', 'clue'],
                ],
              },
              {
                speaker: 'Herr Albers',
                gender: 'male',
                de: 'Verstehe. Dann nehme ich wohl besser einen Mietwagen über die Autobahn oder buche einen ganz frühen Fernbus, damit ich pünktlich da bin?',
                marks: [
                  ['einen Mietwagen über die Autobahn', 'trap'],
                  ['einen ganz frühen Fernbus', 'trap'],
                ],
              },
              {
                speaker: 'Frau Lindhorst',
                gender: 'female',
                de: 'Weder noch – auf der Autobahn stehen Sie morgens nur im Stau, und der Bus braucht fast sieben Stunden. Ich rate Ihnen dringend zum direkten Sprinter-Zug mit einer Sitzplatzreservierung im Ruhebereich der ersten Klasse, die unsere Firma neuerdings komplett übernimmt. So können Sie unterwegs ungestört Ihre Unterlagen durchgehen.',
                marks: [
                  ['stehen Sie morgens nur im Stau', 'trap'],
                  ['der Bus braucht fast sieben Stunden', 'trap'],
                  ['Ich rate Ihnen dringend zum direkten Sprinter-Zug mit einer Sitzplatzreservierung im Ruhebereich der ersten Klasse', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Nach der neuen Reiserichtlinie der Firma sind Erstattungen für Inlandsflüge ausnahmslos ausgeschlossen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ausnahmslos-Falle',
                  en: 'All-or-nothing rule trap',
                  ne: 'अपवाद लुकाउने कडा नियम जाल',
                },
                evidence: 'Wenn die direkte Zugverbindung länger als fünf Stunden dauert oder ein wichtiger Nachttermin keine Bahnreise zulässt, genehmigen wir selbstverständlich weiterhin ein Flugticket.',
                explain: {
                  en: 'Domestic flights are not banned without exception: if the direct train takes over five hours or a late appointment rules out rail, flights are still approved.',
                  ne: 'आन्तरिक उडानमा पूर्ण प्रतिबन्ध छैन: सिधा रेलमा पाँच घण्टाभन्दा बढी लाग्ने वा रातिको जरुरी काम परे कम्पनीले अझै पनि हवाइ टिकट स्वीकृत गर्छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Welche Reisemöglichkeit empfiehlt Frau Lindhorst für die Fahrt nach Berlin?',
                options: [
                  { key: 'a', label: 'a', text: 'Den direkten Schnellzug mit reserviertem Platz in der ersten Klasse.' },
                  { key: 'b', label: 'b', text: 'Einen Mietwagen über die Autobahn am frühen Morgen.' },
                  { key: 'c', label: 'c', text: 'Eine günstige Fernbusverbindung direkt ins Stadtzentrum.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte-Alternativen-Falle',
                  en: 'Rejected-alternatives trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Ich rate Ihnen dringend zum direkten Sprinter-Zug mit einer Sitzplatzreservierung im Ruhebereich der ersten Klasse',
                explain: {
                  en: 'She dismisses both the rental car (morning traffic jams) and the bus (almost seven hours), strongly advising the direct Sprinter train in first-class quiet seating.',
                  ne: 'उनले भाडाको गाडी जाममा फस्ने र बसलाई सात घण्टा लाग्ने भन्दै कम्पनीले नै तिरिदिने पहिलो श्रेणीको शान्त डिब्बामा सिधा स्प्रिन्टर रेल सुझाउँछिन्।',
                },
              },
            ],
          },

          // --- TEXT 3 (Aufgaben 5–6) ---
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'In den bayerischen Alpen wagt ein beliebtes Bergtal seit dem vergangenen Sommer ein konsequentes Verkehrsexperiment. Unsere Reporterin Alina Weiß war vor Ort und hat mit den Gastwirten gesprochen.',
                marks: [
                  ['ein konsequentes Verkehrsexperiment', 'clue'],
                ],
              },
              {
                speaker: 'Reporterin',
                gender: 'female',
                de: 'Noch vor zwei Jahren schoben sich an schönen Wochenenden über tausend private Ausflugsautos die enge Passstraße hinauf, sodass sogar Rettungsfahrzeuge steckenblieben. Seit letztem Juli ist die Bergstraße für private Autos komplett gesperrt: Alle Ausflügler parken nun im Tal und fahren im Viertelstundentakt mit elektrischen Pendelbussen hinauf zu den Wanderwegen.',
                marks: [
                  ['über tausend private Ausflugsautos die enge Passstraße hinauf', 'clue'],
                  ['Seit letztem Juli ist die Bergstraße für private Autos komplett gesperrt', 'answer'],
                  ['fahren im Viertelstundentakt mit elektrischen Pendelbussen hinauf', 'clue'],
                ],
              },
              {
                speaker: 'Reporterin',
                gender: 'female',
                de: 'Viele Hoteliers hatten anfangs befürchtet, dass die Buchungen einbrechen oder Gäste über die Bustickets schimpfen würden. Das Gegenteil traf ein und hat selbst den Bürgermeister überrascht: Weil Tagesgäste abends entspannt auf den letzten Shuttle warten, statt sofort in ihr Auto zu steigen, bleiben sie länger im Dorf und geben deutlich mehr Geld in den kleinen Cafés und Hofläden aus.',
                marks: [
                  ['befürchtet, dass die Buchungen einbrechen oder Gäste über die Bustickets schimpfen würden', 'trap'],
                  ['bleiben sie länger im Dorf und geben deutlich mehr Geld in den kleinen Cafés und Hofläden aus', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Private Ausflugsautos dürfen die Bergstraße dieses Alpentals seit dem vergangenen Sommer nicht mehr befahren.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Damals-vs.-Seit-Wann-Genauigkeit',
                  en: 'Timeline-change verification',
                  ne: 'समय-परिवर्तनको सही पहिचान',
                },
                evidence: 'Seit letztem Juli ist die Bergstraße für private Autos komplett gesperrt',
                explain: {
                  en: 'Two years ago over 1,000 private cars jammed the road, but since last July the mountain road has been completely closed to private cars.',
                  ne: 'दुई वर्षअघि हजारभन्दा बढी गाडीले बाटो जाम हुन्थ्यो, तर गत जुलाईदेखि यो पहाडी सडक निजी कारका लागि पूर्ण रूपमा बन्द गरिएको छ।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Welche Entwicklung hat die Verantwortlichen im Dorf am meisten überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Zahl der Hotelübernachtungen ging im ersten Sommer stark zurück.' },
                  { key: 'b', label: 'b', text: 'Viele Wandernde beschwerten sich heftig über den Preis der Pendelbusse.' },
                  { key: 'c', label: 'c', text: 'Tagesgäste verweilen länger im Ort und kaufen mehr in lokalen Geschäften.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Befürchtung-vs.-Realität-Falle',
                  en: 'Fear-vs.-reality trap',
                  ne: 'डर र वास्तविकता छुट्याउने जाल',
                },
                evidence: 'bleiben sie länger im Dorf und geben deutlich mehr Geld in den kleinen Cafés und Hofläden aus.',
                explain: {
                  en: 'Falling bookings and ticket complaints were only early fears (“hatten befürchtet”). In reality, day-trippers stay longer waiting for the evening shuttle and spend more in village cafés and farm shops.',
                  ne: 'बुकिङ घट्ने र टिकटबारे गुनासो आउने त सुरुवाती डर मात्र थियो; वास्तवमा दिनभरि घुम्न आउनेहरू बेलुका बस पर्खिँदा गाउँमै बसेर स्थानीय क्याफे र पसलमा धेरै खर्च गर्छन्।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Paul',
                gender: 'male',
                de: 'Schön, dass du wieder im Büro bist, Lakshmi! Erzähl mal, wie war deine vierwöchige Workation in Porto? Saßt du wirklich jeden Nachmittag mit dem Laptop direkt am Atlantikstrand?',
                marks: [
                  ['mit dem Laptop direkt am Atlantikstrand', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Das habe ich tatsächlich einmal probiert, Paul, aber das war nach zehn Minuten vorbei – die Sonne spiegelt extrem im Bildschirm und der Wind weht Sand in die Tastatur. Ich habe mir stattdessen einen festen Schreibtisch in einem ruhigen Coworking-Studio in der Altstadt gemietet und bin erst nach siebzehn Uhr ans Meer gefahren. Willst du das im Herbst nicht auch mal beantragen?',
                marks: [
                  ['das war nach zehn Minuten vorbei', 'clue'],
                  ['einen festen Schreibtisch in einem ruhigen Coworking-Studio in der Altstadt gemietet und bin erst nach siebzehn Uhr ans Meer gefahren', 'answer'],
                ],
              },
              {
                speaker: 'Paul',
                gender: 'male',
                de: 'Lust hätte ich sofort! Mein Abteilungsleiter hätte überhaupt nichts dagegen, und die Bahnfahrt nach Südfrankreich wäre im Oktober auch recht erschwinglich. Mich schreckt bisher nur der ganze Papierkram unserer Personalabteilung ab: Wegen Steuer- und Sozialversicherungsregeln im Ausland muss man wochenlang komplizierte Bescheinigungen einholen, bevor überhaupt eine Genehmigung kommt.',
                marks: [
                  ['Mein Abteilungsleiter hätte überhaupt nichts dagegen', 'trap'],
                  ['die Bahnfahrt nach Südfrankreich wäre im Oktober auch recht erschwinglich', 'trap'],
                  ['Wegen Steuer- und Sozialversicherungsregeln im Ausland muss man wochenlang komplizierte Bescheinigungen einholen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Während ihrer Workation in Porto hat Lakshmi überwiegend direkt am Strand gearbeitet.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Klischee-Korrektur-Falle',
                  en: 'Cliché-debunked trap',
                  ne: 'प्रचलित धारणा खण्डन जाल',
                },
                evidence: 'Ich habe mir stattdessen einen festen Schreibtisch in einem ruhigen Coworking-Studio in der Altstadt gemietet und bin erst nach siebzehn Uhr ans Meer gefahren.',
                explain: {
                  en: 'Lakshmi tried the beach only once for ten minutes (glare and sand), then worked at a rented desk in a quiet coworking studio and visited the coast only after 5 p.m.',
                  ne: 'लक्ष्मीले समुद्री किनारमा एक पटक १० मिनेट मात्र कोसिस गरिन्, त्यसपछि शान्त कोवर्किङ स्टुडियोमा डेस्क भाडामा लिएर काम गरिन् र बेलुका ५ बजेपछि मात्र समुद्रतिर गइन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum zögert Paul bisher, selbst eine Workation im Ausland zu beantragen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sein direkter Vorgesetzter lehnt mobiles Arbeiten grundsätzlich ab.' },
                  { key: 'b', label: 'b', text: 'Die rechtlichen und steuerlichen Antragsformulare kosten ihn zu viel Aufwand.' },
                  { key: 'c', label: 'c', text: 'Die Anreise nach Südfrankreich ist im Herbst zu teuer für sein Budget.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Ruled-out barriers trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Mich schreckt bisher nur der ganze Papierkram unserer Personalabteilung ab: Wegen Steuer- und Sozialversicherungsregeln im Ausland muss man wochenlang komplizierte Bescheinigungen einholen',
                explain: {
                  en: 'His manager supports it and the train trip is affordable. What holds Paul back is weeks of complex HR paperwork for foreign tax and social-security certificates.',
                  ne: 'उनका हाकिम सहमत छन् र रेल खर्च पनि सस्तो छ। उनलाई रोक्ने कुरा त विदेशको कर र सामाजिक सुरक्षासम्बन्धी झन्झटिलो कागजी प्रक्रिया मात्र हो।',
                },
              },
            ],
          },

          // --- TEXT 5 (Aufgaben 9–10) ---
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Zum Schluss ein Tipp für naturbegeisterte Hörerinnen und Hörer: Der Nationalpark sucht für die kommende Wandersaison wieder ehrenamtliche Wege-Botschafter. Nationalpark-Leiter Herr Breuer erklärt im Studio, wen das Team genau sucht.',
                marks: [
                  ['ehrenamtliche Wege-Botschafter', 'clue'],
                ],
              },
              {
                speaker: 'Herr Breuer',
                gender: 'male',
                de: 'Viele Interessierte rufen bei uns an und glauben, sie bräuchten eine forstwirtschaftliche Ausbildung oder einen geprüften Bergführerschein. Das ist überhaupt nicht nötig: Wer gern zu Fuß unterwegs ist und freundlich auf Menschen zugeht, kann teilnehmen – die gesamte Einführung und wetterfeste Kleidung stellen wir kostenfrei zur Verfügung.',
                marks: [
                  ['bräuchten eine forstwirtschaftliche Ausbildung oder einen geprüften Bergführerschein', 'trap'],
                  ['Das ist überhaupt nicht nötig: Wer gern zu Fuß unterwegs ist und freundlich auf Menschen zugeht, kann teilnehmen', 'answer'],
                ],
              },
              {
                speaker: 'Herr Breuer',
                gender: 'male',
                de: 'Und noch ein wichtiges Missverständnis: Ehrenamtliche kontrollieren bei uns weder Eintrittskarten noch reparieren sie beschädigte Holzbrücken – dafür haben wir ausgebildete Fachkräfte. Ihre zentrale Aufgabe im Sommer besteht darin, an stark besuchten Aussichtspunkten mit Wandernden ins Gespräch zu kommen und freundlich zu erklären, warum man während der Brutzeit auf den markierten Wegen bleiben und Hunde anleinen sollte.',
                marks: [
                  ['kontrollieren bei uns weder Eintrittskarten noch reparieren sie beschädigte Holzbrücken', 'trap'],
                  ['mit Wandernden ins Gespräch zu kommen und freundlich zu erklären, warum man während der Brutzeit auf den markierten Wegen bleiben und Hunde anleinen sollte', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Bewerberinnen und Bewerber für das Ehrenamt im Nationalpark müssen eine forstwirtschaftliche Ausbildung nachweisen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Mythos-Widerlegung-Falle',
                  en: 'Debunked-requirement trap',
                  ne: 'भ्रम खण्डनको जाल',
                },
                evidence: 'Das ist überhaupt nicht nötig: Wer gern zu Fuß unterwegs ist und freundlich auf Menschen zugeht, kann teilnehmen',
                explain: {
                  en: 'Herr Breuer explicitly debunks the assumption about needing forestry training or a mountain-guide license; enjoying walking and friendly communication suffice.',
                  ne: 'वनसम्बन्धी पढाइ वा गाइड लाइसेन्स चाहिन्छ भन्ने कुरा भ्रम मात्र भएको Herr Breuer ले स्पष्ट पारेका छन् — हिँड्न रुचाउने र मिजासिलो स्वभाव भए पुग्छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was ist die Hauptaufgabe der freiwilligen Wege-Botschafter im Sommer?',
                options: [
                  { key: 'a', label: 'a', text: 'Wandernde im Gespräch freundlich über den Schutz von Wegen und Wildtieren informieren.' },
                  { key: 'b', label: 'b', text: 'Beschädigte Holzbrücken und steile Wanderpfade nach Unwettern instand setzen.' },
                  { key: 'c', label: 'c', text: 'An den großen Aussichtspunkten die bezahlten Eintrittskarten überprüfen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Weder-noch-Ausschluss-Falle',
                  en: 'Neither-nor exclusion trap',
                  ne: '“weder … noch” अस्वीकार जाल',
                },
                evidence: 'Ihre zentrale Aufgabe im Sommer besteht darin, an stark besuchten Aussichtspunkten mit Wandernden ins Gespräch zu kommen und freundlich zu erklären, warum man während der Brutzeit auf den markierten Wegen bleiben und Hunde anleinen sollte.',
                explain: {
                  en: 'Checking tickets and repairing bridges are explicitly ruled out (“weder … noch”). Their core job is talking kindly with hikers about staying on trails and leashing dogs.',
                  ne: 'टिकट जाँच्ने र पुल मर्मत गर्ने काम उनीहरूको होइन (“weder … noch”)। मुख्य काम पदयात्रीसँग मायालु ढंगले कुरा गरेर बाटो र वन्यजन्तु जोगाउने नियम बुझाउनु हो।',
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
          'Sie hören im Radio ein Interview mit der Tourismusforscherin Dr. Kerstin Falkenberg über Overtourism in europäischen Städten und nachhaltige Gegenmaßnahmen. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Seit wie vielen Jahren untersucht Dr. Falkenberg Besucherströme in europäischen Altstädten?',
          options: [
            { key: 'a', label: 'a', text: 'Seit zwei Jahren.' },
            { key: 'b', label: 'b', text: 'Seit fünf Jahren.' },
            { key: 'c', label: 'c', text: 'Seit acht Jahren.' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Interview',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Herzlich willkommen bei „Reise und Gesellschaft“. Mein heutiger Gast ist die Tourismusforscherin Dr. Kerstin Falkenberg, die seit genau acht Jahren Besucherströme in europäischen Altstädten untersucht. Frau Dr. Falkenberg, warum wirken viele historische Städte heute so extrem überfüllt – machen die Menschen etwa deutlich längere Sommerferien als vor zwanzig Jahren?',
                marks: [
                  ['seit genau acht Jahren', 'clue'],
                  ['deutlich längere Sommerferien als vor zwanzig Jahren', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Falkenberg',
                gender: 'female',
                de: 'Nein, die durchschnittliche Urlaubsdauer pro Person ist gar nicht gestiegen, und an fehlenden Hotelbetten liegt es ebenfalls nicht. Der eigentliche Treiber ist eine völlig neue Konzentration: Durch günstige Wochenendflüge und virale Fotopunkte in sozialen Netzwerken drängen sich zehntausende Kurzreisende zur exakt selben Stunde in drei oder vier berühmten Gassen, während benachbarte Stadtviertel fast menschenleer bleiben.',
                marks: [
                  ['die durchschnittliche Urlaubsdauer pro Person ist gar nicht gestiegen', 'trap'],
                  ['an fehlenden Hotelbetten liegt es ebenfalls nicht', 'trap'],
                  ['Durch günstige Wochenendflüge und virale Fotopunkte in sozialen Netzwerken drängen sich zehntausende Kurzreisende zur exakt selben Stunde in drei oder vier berühmten Gassen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Deshalb testen erste Städte jetzt digitale Eintrittsgebühren für Tagesgäste. Halten Sie dieses Instrument für das wirksamste Mittel gegen den Massentourismus?',
                marks: [
                  ['digitale Eintrittsgebühren für Tagesgäste', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Falkenberg',
                gender: 'female',
                de: 'Als isolierte Maßnahme enttäuschen mich solche Gebühren bisher. Fünf oder acht Euro spülen zwar dringend benötigtes Geld für Müllabfuhr und Denkmalpflege in die Stadtkasse, doch sie halten kaum jemanden von einem bereits geplanten Ausflug ab. Solange riesige Kreuzfahrtschiffe und hunderte Reisebusse ohne feste Obergrenze ankommen dürfen, bleibt der Druck auf die engen Plätze nahezu unverändert.',
                marks: [
                  ['spülen zwar dringend benötigtes Geld für Müllabfuhr und Denkmalpflege in die Stadtkasse', 'trap'],
                  ['doch sie halten kaum jemanden von einem bereits geplanten Ausflug ab. Solange riesige Kreuzfahrtschiffe und hunderte Reisebusse ohne feste Obergrenze ankommen dürfen, bleibt der Druck auf die engen Plätze nahezu unverändert', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'In Ihrer neuesten Studie untersuchen Sie außerdem die rasche Ausbreitung privater Ferienwohnungen über Online-Plattformen. Leiden darunter vor allem die klassischen Museen oder die städtischen Steuereinnahmen?',
                marks: [
                  ['die klassischen Museen oder die städtischen Steuereinnahmen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Falkenberg',
                gender: 'female',
                de: 'Die Museen sind gut besucht und auch die Steuern sprudeln weiter. Das dramatische Problem trifft die soziale Struktur der Viertel: Wenn hunderte normale Mietwohnungen in lukrative Kurzzeitunterkünfte umgewandelt werden, schießen die Mieten hoch, Familien ziehen an den Stadtrand, und nach und nach verschwinden Bäckereien, Schuhmacher und kleine Buchläden, weil für alltägliche Geschäfte schlicht die Stammkundschaft fehlt.',
                marks: [
                  ['Die Museen sind gut besucht und auch die Steuern sprudeln weiter', 'trap'],
                  ['schießen die Mieten hoch, Familien ziehen an den Stadtrand, und nach und nach verschwinden Bäckereien, Schuhmacher und kleine Buchläden', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Gibt es denn europäische Regionen, die bereits zeigen, wie eine klügere Steuerung gelingen kann?',
                marks: [
                  ['eine klügere Steuerung', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Falkenberg',
                gender: 'female',
                de: 'Ja, besonders beeindruckt hat mich ein Verbundprojekt in Norditalien. Statt ausländische Busse pauschal zu verbieten oder Hotelpreise zu verdoppeln, koppelt man dort kostenlose, aber verbindliche Zeitfenster-Buchungen für die berühmteste Altstadt direkt an stark vergünstigte Regionalzug-Tickets in drei sehenswerte Nachbarstädte. Viele Gäste entdecken dort unerwartete Kulturjuwelen und entlasten gleichzeitig den Hauptort.',
                marks: [
                  ['Statt ausländische Busse pauschal zu verbieten oder Hotelpreise zu verdoppeln', 'trap'],
                  ['koppelt man dort kostenlose, aber verbindliche Zeitfenster-Buchungen für die berühmteste Altstadt direkt an stark vergünstigte Regionalzug-Tickets in drei sehenswerte Nachbarstädte', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Oft hört man auch den einfachen Rat, Städte sollten einfach mehr Werbung für den November oder Februar machen, um die Saison zu entzerren. Warum greift das in der Praxis zu kurz?',
                marks: [
                  ['Werbung für den November oder Februar', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Falkenberg',
                gender: 'female',
                de: 'Weil die Sache strukturell deutlich komplizierter ist. Es liegt gar nicht nur am kühleren Wetter, und niemand verbietet Hotels den Winterbetrieb. Doch Millionen Familien bleiben nun einmal an feste Sommerschulferien gebunden, und viele gastronomische Betriebe finden kaum Personal für einen ganzjährigen Dienst, wenn sie nur befristete Saisonverträge anbieten.',
                marks: [
                  ['liegt gar nicht nur am kühleren Wetter', 'trap'],
                  ['niemand verbietet Hotels den Winterbetrieb', 'trap'],
                  ['Millionen Familien bleiben nun einmal an feste Sommerschulferien gebunden, und viele gastronomische Betriebe finden kaum Personal für einen ganzjährigen Dienst', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Schluss eine persönliche Einschätzung: Welches Umdenken brauchen wir bei Kommunen und Tourismusverbänden für das nächste Jahrzehnt?',
                marks: [
                  ['Welches Umdenken', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Falkenberg',
                gender: 'female',
                de: 'Tourismusverbände sollten endlich aufhören, Erfolg bloß an neuen Übernachtungsrekorden zu messen. Weder ein völliger Werbestopp noch die Übergabe der Planung an private Fluggesellschaften führt weiter. Entscheidend ist ein neuer Maßstab, bei dem bezahlbarer Wohnraum, saubere Luft und die Zufriedenheit der Einheimischen genauso viel Gewicht haben wie die wirtschaftlichen Einnahmen.',
                marks: [
                  ['Weder ein völliger Werbestopp noch die Übergabe der Planung an private Fluggesellschaften führt weiter', 'trap'],
                  ['ein neuer Maßstab, bei dem bezahlbarer Wohnraum, saubere Luft und die Zufriedenheit der Einheimischen genauso viel Gewicht haben wie die wirtschaftlichen Einnahmen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was ist laut Dr. Falkenberg der Hauptgrund für die extreme Überfüllung historischer Innenstädte?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Menschen verbringen heute deutlich mehr Urlaubswochen pro Jahr als früher.' },
                  { key: 'b', label: 'b', text: 'In vielen europäischen Altstädten fehlen moderne Hotels mit genügend Betten.' },
                  { key: 'c', label: 'c', text: 'Kurzreisen und soziale Medien bündeln riesige Menschenmengen an wenigen Straßen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinte-Ursachen-Falle',
                  en: 'Ruled-out causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Durch günstige Wochenendflüge und virale Fotopunkte in sozialen Netzwerken drängen sich zehntausende Kurzreisende zur exakt selben Stunde in drei oder vier berühmten Gassen',
                explain: {
                  en: 'She rules out longer vacations and missing hotel beds immediately; the real driver is cheap weekend trips and viral photo spots packing tens of thousands into three or four alleys at once.',
                  ne: 'लामो बिदा वा होटल अभाव दुवै कारण होइनन् भनेर उनले सिधै काटेकी छन्; सस्तो उडान र भाइरल फोटो खिच्ने ठाउँले एउटै समयमा तीन-चारवटा गल्लीमा विशाल भीड जम्मा हुनु मुख्य कारण हो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wie beurteilt die Forscherin pauschale Eintrittsgebühren für Tagesgäste?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie bringen zwar Einnahmen, reduzieren die Besuchermassen allein aber kaum.' },
                  { key: 'b', label: 'b', text: 'Sie verhindern wirksam, dass große Kreuzfahrtschiffe historische Häfen anlaufen.' },
                  { key: 'c', label: 'c', text: 'Sie decken nicht einmal die laufenden Ausgaben für Reinigung und Denkmalpflege.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zwar-doch-Abwägung',
                  en: 'Concession-but-limit check',
                  ne: '“zwar … doch” सन्तुलन जाँच',
                },
                evidence: 'spülen zwar dringend benötigtes Geld für Müllabfuhr und Denkmalpflege in die Stadtkasse, doch sie halten kaum jemanden von einem bereits geplanten Ausflug ab.',
                explain: {
                  en: 'Small fees do raise money for cleaning and heritage care, yet barely deter day-trippers as long as cruise ships and tour buses arrive without caps.',
                  ne: 'पाँच-आठ युरो शुल्कले सरसफाइ र सम्पदा संरक्षणमा पैसा त जुटाउँछ, तर ठूला पानीजहाज र बसमा सीमा नलगाएसम्म भीड घट्दैन।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welche Folge hat die Ausbreitung privater Ferienwohnungen laut der Studie vor allem?',
                options: [
                  { key: 'a', label: 'a', text: 'Die öffentlichen Museen verlieren viele zahlende Besucherinnen und Besucher.' },
                  { key: 'b', label: 'b', text: 'Steigende Mieten verdrängen Einheimische und alltägliche Nachbarschaftsläden.' },
                  { key: 'c', label: 'c', text: 'Die steuerlichen Gesamteinnahmen der Städte gehen spürbar zurück.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Widerlegte-Sorgen-Falle',
                  en: 'Dismissed-effects trap',
                  ne: 'खण्डन गरिएका असरको जाल',
                },
                evidence: 'schießen die Mieten hoch, Familien ziehen an den Stadtrand, und nach und nach verschwinden Bäckereien, Schuhmacher und kleine Buchläden',
                explain: {
                  en: 'Museums stay busy and taxes still flow; the severe harm is soaring rents pushing families out and wiping out local bakeries, cobblers, and bookshops.',
                  ne: 'म्युजियम र कर आम्दानी दुवै ठीक छन्; मुख्य समस्या चाहिँ भाडा आकाशिएर स्थानीय परिवार बाहिर सर्दा बेकरी, जुत्ता पसल र किताब पसल बन्द हुनु हो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wodurch zeichnet sich das positive Beispiel aus Norditalien aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Ausländische Reisebusse dürfen die Region grundsätzlich nicht mehr anfahren.' },
                  { key: 'b', label: 'b', text: 'Feste Zeitfenster für die bekannte Altstadt werden mit günstigen Zügen in Nachbarorte verbunden.' },
                  { key: 'c', label: 'c', text: 'Die Hotelpreise werden in der Hauptsaison staatlich verdoppelt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Statt-Kontrast-Falle',
                  en: '“Instead-of” contrast trap',
                  ne: '“Statt” विपरीत विकल्प जाल',
                },
                evidence: 'koppelt man dort kostenlose, aber verbindliche Zeitfenster-Buchungen für die berühmteste Altstadt direkt an stark vergünstigte Regionalzug-Tickets in drei sehenswerte Nachbarstädte.',
                explain: {
                  en: 'Rather than banning foreign buses or doubling hotel rates (“Statt …”), the project pairs free mandatory time slots with discounted regional trains to neighboring towns.',
                  ne: 'विदेशी बस रोक्ने वा होटल भाउ दोब्बर पार्ने सट्टा मुख्य सहरको निःशुल्क समय-बुकिङलाई छेउका सुन्दर सहर जाने सस्तो रेल टिकटसँग जोडिएको छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Warum lässt sich der Tourismus laut Dr. Falkenberg nicht einfach durch Winterwerbung entzerren?',
                options: [
                  { key: 'a', label: 'a', text: 'Viele Familien hängen an festen Schulferien und Betriebe brauchen ganzjähriges Personal.' },
                  { key: 'b', label: 'b', text: 'Gesetzliche Vorschriften zwingen die meisten Hotels außerhalb des Sommers zur Schließung.' },
                  { key: 'c', label: 'c', text: 'Reisende lehnen Städtetrips bei kühleren Temperaturen grundsätzlich ab.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Vereinfachungs-Widerlegung',
                  en: 'Oversimplification rebuttal trap',
                  ne: 'सरल अनुमान खण्डन जाल',
                },
                evidence: 'Millionen Familien bleiben nun einmal an feste Sommerschulferien gebunden, und viele gastronomische Betriebe finden kaum Personal für einen ganzjährigen Dienst',
                explain: {
                  en: 'Cooler weather alone isn’t the issue and no law closes hotels; fixed summer school holidays and seasonal-only staffing contracts make year-round shifts tough.',
                  ne: 'चिसो मौसम वा कानुनी बन्देज कारण होइन; परिवारहरू गर्मीको स्कुल बिदामा बाँधिएका छन् र रेस्टुरेन्टहरूले सिजनल करारमा वर्षभरि काम गर्ने कर्मचारी पाउँदैनन्।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welche neue Ausrichtung fordert Dr. Falkenberg von Kommunen und Verbänden?',
                options: [
                  { key: 'a', label: 'a', text: 'Jegliche Werbung für europäische Kulturstädte dauerhaft einzustellen.' },
                  { key: 'b', label: 'b', text: 'Die Steuerung der Besucherströme vollständig privaten Fluggesellschaften zu übertragen.' },
                  { key: 'c', label: 'c', text: 'Wohnraum und Lebensqualität der Einheimischen ebenso stark zu gewichten wie Einnahmen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weder-noch-Extreme-Falle',
                  en: 'Rejected-extremes trap',
                  ne: 'अस्वीकार गरिएका अतिवादी विकल्पको जाल',
                },
                evidence: 'ein neuer Maßstab, bei dem bezahlbarer Wohnraum, saubere Luft und die Zufriedenheit der Einheimischen genauso viel Gewicht haben wie die wirtschaftlichen Einnahmen.',
                explain: {
                  en: 'She rejects both halting all marketing and handing planning to airlines (“Weder … noch”), calling for success metrics that value local housing, clean air, and resident satisfaction equally.',
                  ne: 'विज्ञापन पूरै रोक्ने र विमान कम्पनीलाई जिम्मा दिने दुवै विकल्प अस्वीकार गर्दै उनले स्थानीयको सस्तो आवास, सफा हावा र सन्तुष्टिलाई आम्दानीसरह महत्त्व दिनुपर्ने बताउँछिन्।',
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
          'Sie hören eine Diskussionsrunde über das Thema „Kurzstreckenflüge oder Bahn – wie reisen wir künftig in Deutschland und Europa?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin (a), Henrik Drees (b) oder Miriam Kolb (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Gesprächsrunde zum Thema klimafreundliches Reisen?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Sander)' },
            { key: 'b', label: 'b', text: 'Henrik Drees (Verkehrsökonom)' },
            { key: 'c', label: 'c', text: 'Miriam Kolb (Geschäftsführerin eines Reiseunternehmens)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderatorin (Frau Sander)',
                gender: 'female',
                de: 'Guten Abend zu unserer Diskussionsrunde „Unterwegs von morgen“. Bei mir im Studio sind der Verkehrsökonom Henrik Drees und Miriam Kolb, Geschäftsführerin eines auf Geschäfts- und Gruppenreisen spezialisierten Unternehmens. Frau Kolb, wollen Ihre Kundinnen und Kunden überhaupt noch auf Kurzstrecken innerhalb Deutschlands fliegen?',
                marks: [
                  ['Unterwegs von morgen', 'clue'],
                ],
              },
              {
                speaker: 'Miriam Kolb (Geschäftsführerin)',
                gender: 'female',
                de: 'Viele Firmen möchten tatsächlich gern klimafreundlicher reisen, das spüren wir in jeder Beratung. In der Praxis beobachten wir aber klar, dass Geschäftskunden erst dann konsequent auf die Bahn umsteigen, wenn pünktliche Verbindungen und verlässliche Umstiege garantiert sind. Wer zweimal hintereinander wegen einer Streckensperrung seinen wichtigen Kundenpräsentationstermin verpasst, greift beim dritten Mal wieder zum Flugzeug.',
                marks: [
                  ['dass Geschäftskunden erst dann konsequent auf die Bahn umsteigen, wenn pünktliche Verbindungen und verlässliche Umstiege garantiert sind', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Sander)',
                gender: 'female',
                de: 'Das deckt sich nur teilweise mit meiner eigenen Erfahrung aus der letzten Woche. Ich bin über Nacht mit dem Schlafwagen von München nach Hamburg gefahren: Zwar kamen wir am Morgen zwanzig Minuten später an, aber ich habe überraschend gut geschlafen und kam viel entspannter im Sender an als nach einem frühen Flug mit Sicherheitskontrolle um fünf Uhr.',
                marks: [
                  ['Ich bin über Nacht mit dem Schlafwagen von München nach Hamburg gefahren', 'clue'],
                  ['Zwar kamen wir am Morgen zwanzig Minuten später an, aber ich habe überraschend gut geschlafen und kam viel entspannter im Sender an', 'answer'],
                ],
              },
              {
                speaker: 'Henrik Drees (Verkehrsökonom)',
                gender: 'male',
                de: 'Solche positiven Beispiele sind wichtig, Frau Sander, doch ökonomisch kämpft die Schiene noch immer mit unfairen Rahmenbedingungen. Was ich am schärfsten kritisiere, ist die steuerliche Benachteiligung internationaler Bahnverbindungen: Während Flugkerosin europaweit von der Energiesteuer befreit bleibt und auf internationale Flugtickets keine Mehrwertsteuer anfällt, zahlen Bahnunternehmen hohe Trassenpreise und Stromsteuern.',
                marks: [
                  ['Was ich am schärfsten kritisiere, ist die steuerliche Benachteiligung internationaler Bahnverbindungen', 'answer'],
                  ['Flugkerosin europaweit von der Energiesteuer befreit bleibt', 'clue'],
                ],
              },
              {
                speaker: 'Miriam Kolb (Geschäftsführerin)',
                gender: 'female',
                de: 'Steuerlich muss sicher nachgebessert werden, da widerspreche ich Ihnen nicht. Noch schneller könnten wir aber bei den sogenannten Zubringerflügen ansetzen. Ich schlage seit Langem durchgehende Zug-zum-Flug-Tickets vor, bei denen man sein Gepäck schon am Heimatbahnhof aufgibt und im Verspätungsfall automatisch auf den nächsten Langstreckenflug ab Frankfurt umgebucht wird – damit ließen sich tausende Kurzflüge sofort ersetzen.',
                marks: [
                  ['Steuerlich muss sicher nachgebessert werden', 'trap'],
                  ['Ich schlage seit Langem durchgehende Zug-zum-Flug-Tickets vor, bei denen man sein Gepäck schon am Heimatbahnhof aufgibt', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Sander)',
                gender: 'female',
                de: 'Herr Drees, in Frankreich gibt es bereits ein gesetzliches Verbot für sehr kurze Inlandsflüge. Sollte Deutschland nicht einfach denselben harten Schritt gehen?',
                marks: [
                  ['gesetzliches Verbot für sehr kurze Inlandsflüge', 'clue'],
                ],
              },
              {
                speaker: 'Henrik Drees (Verkehrsökonom)',
                gender: 'male',
                de: 'Da bin ich vorsichtiger, als viele erwarten. Zwischen Metropolen mit direkter Hochgeschwindigkeitsstrecke macht ein Flug kaum Sinn. Ich warne jedoch davor, mit einem pauschalen Verbot wirtschaftlich schwächere Randregionen abzuhängen, die bisher keinen schnellen Bahnanschluss haben und von denen aus man sonst sieben Stunden unterwegs wäre. Erst muss das Schienennetz ausgebaut werden.',
                marks: [
                  ['Ich warne jedoch davor, mit einem pauschalen Verbot wirtschaftlich schwächere Randregionen abzuhängen, die bisher keinen schnellen Bahnanschluss haben', 'answer'],
                ],
              },
              {
                speaker: 'Miriam Kolb (Geschäftsführerin)',
                gender: 'female',
                de: 'Genau, Infrastruktur zuerst – und vor allem endlich eine gemeinsame europäische Buchungsplattform, auf der man mit drei Klicks von Köln nach Mailand oder Wien buchen kann, statt sich durch vier nationale Bahnportale zu kämpfen.',
                marks: [
                  ['gemeinsame europäische Buchungsplattform', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Sander)',
                gender: 'female',
                de: 'Zum Abschluss habe ich noch eine bemerkenswerte Zahl aus einer aktuellen Mobilitätsumfrage unseres Senders mitgebracht: Demnach sind vor allem junge Berufstätige unter fünfunddreißig Jahren ausdrücklich bereit, im Zug bis zu zwei Stunden länger zu fahren als im Flugzeug, sofern stabiles WLAN und ruhige Arbeitsplätze vorhanden sind.',
                marks: [
                  ['sind vor allem junge Berufstätige unter fünfunddreißig Jahren ausdrücklich bereit, im Zug bis zu zwei Stunden länger zu fahren als im Flugzeug', 'answer'],
                ],
              },
              {
                speaker: 'Henrik Drees (Verkehrsökonom)',
                gender: 'male',
                de: 'Das zeigt klar: Die Bereitschaft in der Bevölkerung ist längst größer als die Geduld mit veralteten Fahrplänen – jetzt ist die Verkehrspolitik am Zug.',
                marks: [
                  ['Die Bereitschaft in der Bevölkerung ist längst größer', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer beobachtet, dass Firmenkunden erst bei verlässlicher Pünktlichkeit konsequent auf die Bahn wechseln?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Sander)' },
                  { key: 'b', label: 'b', text: 'Henrik Drees (Verkehrsökonom)' },
                  { key: 'c', label: 'c', text: 'Miriam Kolb (Geschäftsführerin eines Reiseunternehmens)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Praxis-vs.-Ökonomie-Zuordnung',
                  en: 'Business-practice attribution',
                  ne: 'व्यावसायिक अनुभव चिन्ने प्रश्न',
                },
                evidence: 'In der Praxis beobachten wir aber klar, dass Geschäftskunden erst dann konsequent auf die Bahn umsteigen, wenn pünktliche Verbindungen und verlässliche Umstiege garantiert sind.',
                explain: {
                  en: 'Travel-company director Miriam Kolb reports from daily client consultations that corporate travelers only commit to rail once punctuality and connections are reliable.',
                  ne: 'ट्राभल कम्पनीकी निर्देशक Miriam Kolb ले समयमै पुग्ने र भरपर्दो रेल सुनिश्चित भएपछि मात्र कम्पनीका ग्राहक रेलमा सरेको अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer erzählt von einer eigenen Nachtzugfahrt, die trotz kleiner Verspätung sehr erholsam war?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Sander)' },
                  { key: 'b', label: 'b', text: 'Henrik Drees (Verkehrsökonom)' },
                  { key: 'c', label: 'c', text: 'Miriam Kolb (Geschäftsführerin eines Reiseunternehmens)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Überraschung',
                  en: 'Unexpected-host personal story',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'Ich bin über Nacht mit dem Schlafwagen von München nach Hamburg gefahren: Zwar kamen wir am Morgen zwanzig Minuten später an, aber ich habe überraschend gut geschlafen und kam viel entspannter im Sender an',
                explain: {
                  en: 'Host Frau Sander shares her own overnight sleeper-train trip from Munich to Hamburg, arriving relaxed despite a 20-minute delay.',
                  ne: 'प्रस्तोता Frau Sander आफैँले म्युनिखबाट ह्याम्बर्ग जाँदा २० मिनेट ढिला भए पनि रात्रि रेलमा मीठो निद्रा लागेर आरामदायी पुगेको अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer bemängelt, dass internationale Bahnreisen steuerlich schlechter gestellt sind als Flüge?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Sander)' },
                  { key: 'b', label: 'b', text: 'Henrik Drees (Verkehrsökonom)' },
                  { key: 'c', label: 'c', text: 'Miriam Kolb (Geschäftsführerin eines Reiseunternehmens)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Agreement vs. originator trap',
                  ne: 'सहमति जनाउने र मूल विचार राख्ने छुट्याउने जाल',
                },
                evidence: 'Was ich am schärfsten kritisiere, ist die steuerliche Benachteiligung internationaler Bahnverbindungen',
                explain: {
                  en: 'Miriam briefly agrees that taxes need tweaking, but transport economist Henrik Drees is the one who sharply criticizes untaxed jet fuel versus rail track and electricity taxes.',
                  ne: 'Miriam ले छोटो सहमति जनाए पनि अन्तर्राष्ट्रिय रेललाई करमा भेदभाव गरिएको मुख्य आलोचना यातायात अर्थशास्त्री Henrik Drees को हो।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer empfiehlt durchgehende Kombi-Tickets mit Gepäckaufgabe am Bahnhof, um Zubringerflüge zu ersetzen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Sander)' },
                  { key: 'b', label: 'b', text: 'Henrik Drees (Verkehrsökonom)' },
                  { key: 'c', label: 'c', text: 'Miriam Kolb (Geschäftsführerin eines Reiseunternehmens)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Konkreter-Vorschlag-Zuordnung',
                  en: 'Concrete-proposal attribution',
                  ne: 'ठोस प्रस्ताव छुट्याउने प्रश्न',
                },
                evidence: 'Ich schlage seit Langem durchgehende Zug-zum-Flug-Tickets vor, bei denen man sein Gepäck schon am Heimatbahnhof aufgibt und im Verspätungsfall automatisch auf den nächsten Langstreckenflug ab Frankfurt umgebucht wird',
                explain: {
                  en: 'Miriam Kolb proposes seamless rail-and-fly tickets with station luggage drop-off and automatic rebooking to replace feeder flights.',
                  ne: 'आफ्नै स्टेसनमा झोला बुझाएर ढिलाइ भए स्वतः अर्को उडान मिल्ने रेल-र-हवाइ संयुक्त टिकटको प्रस्ताव Miriam Kolb ले राखेकी हुन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer befürchtet, dass ein pauschales Flugverbot abgelegene Regionen ohne schnellen Bahnanschluss benachteiligt?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Sander)' },
                  { key: 'b', label: 'b', text: 'Henrik Drees (Verkehrsökonom)' },
                  { key: 'c', label: 'c', text: 'Miriam Kolb (Geschäftsführerin eines Reiseunternehmens)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Rollen-Erwartungs-Falle',
                  en: 'Unexpected-nuance role trap',
                  ne: 'पेशा हेरेर अन्दाज गर्ने जाल',
                },
                evidence: 'Ich warne jedoch davor, mit einem pauschalen Verbot wirtschaftlich schwächere Randregionen abzuhängen, die bisher keinen schnellen Bahnanschluss haben',
                explain: {
                  en: 'Although you might expect the travel executive to raise this objection, it is economist Henrik Drees who cautions against cutting off peripheral regions lacking fast rail.',
                  ne: 'ट्राभल कम्पनीकी प्रमुखले भन्लिन् जस्तो लाग्न सक्छ, तर छिटो रेल नपुगेका दुर्गम क्षेत्रलाई पूर्ण प्रतिबन्धले मर्का पर्छ भनेर चेतावनी दिने अर्थशास्त्री Henrik Drees हुन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer zitiert Umfragedaten, nach denen jüngere Berufstätige längere Zugfahrten bei guter Ausstattung akzeptieren?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Sander)' },
                  { key: 'b', label: 'b', text: 'Henrik Drees (Verkehrsökonom)' },
                  { key: 'c', label: 'c', text: 'Miriam Kolb (Geschäftsführerin eines Reiseunternehmens)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Stimme-Falle',
                  en: 'Late-turn host attribution trap',
                  ne: 'अन्तिमतिरको प्रस्तोताको भनाइ जाल',
                },
                evidence: 'sind vor allem junge Berufstätige unter fünfunddreißig Jahren ausdrücklich bereit, im Zug bis zu zwei Stunden länger zu fahren als im Flugzeug, sofern stabiles WLAN und ruhige Arbeitsplätze vorhanden sind.',
                explain: {
                  en: 'Near the end of the debate, host Frau Sander brings in her station’s survey showing workers under 35 will accept two extra hours on a train with solid Wi-Fi and quiet workspaces.',
                  ne: 'छलफलको अन्त्यतिर प्रस्तोता Frau Sander ले आफ्नो स्टेसनको सर्वेक्षण उद्धृत गर्दै राम्रो वाइफाइ र शान्त सिट भए ३५ मुनिका जागिरे २ घण्टा बढी रेल यात्रा गर्न तयार रहेको बताउँछिन्।',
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
          'Sie hören einen Vortrag des Geografen und Alpenforschers Dr. Oliver Gräfe über nachhaltigen Bergtourismus im Klimawandel. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Dr. Oliver Gräfe seinen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Bei einem Symposium für nachhaltige Alpenentwicklung.' },
            { key: 'b', label: 'b', text: 'Auf einer internationalen Messe für Wintersportgeräte.' },
            { key: 'c', label: 'c', text: 'Bei der Eröffnung einer neuen Seilbahnstation.' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Dr. Gräfe',
                gender: 'male',
                de: 'Sehr geehrte Damen und Herren, ich freue mich sehr, heute auf diesem Symposium für nachhaltige Alpenentwicklung zu Ihnen sprechen zu dürfen. Gleich zu Beginn möchte ich einem verbreiteten Irrtum widersprechen: Es stimmt keineswegs, dass die Alpen insgesamt unter einem dramatischen Rückgang der Gästezahlen leiden.',
                marks: [
                  ['Symposium für nachhaltige Alpenentwicklung', 'clue'],
                  ['Es stimmt keineswegs, dass die Alpen insgesamt unter einem dramatischen Rückgang der Gästezahlen leiden', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Gräfe',
                gender: 'male',
                de: 'Zwar schrumpft in tieferen Tälern unter eintausendfünfhundert Metern der klassische Winterbetrieb, doch im Sommer verzeichnen viele Bergregionen historische Besucherrekorde. Das eigentliche Problem ist heute, dass sich diese riesigen Sommermassen auf einige wenige, in sozialen Medien berühmte Bergseen und Gipfelkreuze konzentrieren.',
                marks: [
                  ['im Sommer verzeichnen viele Bergregionen historische Besucherrekorde', 'clue'],
                  ['dass sich diese riesigen Sommermassen auf einige wenige, in sozialen Medien berühmte Bergseen und Gipfelkreuze konzentrieren', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Gräfe',
                gender: 'male',
                de: 'Besonders empfindlich reagiert darauf die hochalpine Natur. Viele Tagesausflügler glauben, ein kleiner Abstecher neben den matschigen Weg richte keinen Schaden an. Doch abseits der markierten Pfade zertrampeln tausende Wanderschuhe seltene Bergwiesen und Bodenmoose, die im rauen Höhenklima mehrere Jahrzehnte brauchen, um sich überhaupt wieder zu erholen.',
                marks: [
                  ['ein kleiner Abstecher neben den matschigen Weg richte keinen Schaden an', 'trap'],
                  ['abseits der markierten Pfade zertrampeln tausende Wanderschuhe seltene Bergwiesen und Bodenmoose, die im rauen Höhenklima mehrere Jahrzehnte brauchen, um sich überhaupt wieder zu erholen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Gräfe',
                gender: 'male',
                de: 'Ein zweites Streitthema bleibt die künstliche Beschneiung niedriger Skigebiete. Zwar verschaffen Schneekanonen den Seilbahnbetrieben kurzfristig noch etwas Planungssicherheit für die Weihnachtsferien. Doch sie verschlingen enorme Mengen Strom und knappes Bergwasser, und bei steigenden Wintertemperaturen lassen sich die hohen Betriebskosten langfristig wirtschaftlich kaum noch tragen.',
                marks: [
                  ['verschaffen Schneekanonen den Seilbahnbetrieben kurzfristig noch etwas Planungssicherheit', 'trap'],
                  ['verschlingen enorme Mengen Strom und knappes Bergwasser, und bei steigenden Wintertemperaturen lassen sich die hohen Betriebskosten langfristig wirtschaftlich kaum noch tragen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Gräfe',
                gender: 'male',
                de: 'Wie sich Besucherverhalten tatsächlich positiv lenken lässt, zeigte eindrucksvoll unsere gemeinsame Feldstudie mit dem Alpenverein im Jahr zweitausendvierundzwanzig. Dabei verglichen wir verschiedene Hinweistafeln an stark überlasteten Bergpfaden. Das Ergebnis war eindeutig: Freundlich formulierte Holzschilder, die konkret erklären, welche geschützten Vögel hinter der Wiese brüten, reduzierten illegale Abkürzungen weitaus stärker als strenge Verbotsschilder mit hohen Bußgeldandrohungen.',
                marks: [
                  ['Freundlich formulierte Holzschilder, die konkret erklären, welche geschützten Vögel hinter der Wiese brüten, reduzierten illegale Abkürzungen weitaus stärker', 'answer'],
                  ['strenge Verbotsschilder mit hohen Bußgeldandrohungen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Gräfe',
                gender: 'male',
                de: 'Dennoch begehen viele Berggemeinden in meinen Augen immer noch denselben strategischen Fehler. Statt verlässliche regionale Buslinien zwischen den Tälern und ruhige Radwege auszubauen, stecken sie hohe Fördersummen in gigantische Hängebrücken, Aussichtsplattformen aus Glas und neue Parkhäuser, die bloß noch mehr Tagesverkehr anziehen.',
                marks: [
                  ['stecken sie hohe Fördersummen in gigantische Hängebrücken, Aussichtsplattformen aus Glas und neue Parkhäuser, die bloß noch mehr Tagesverkehr anziehen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Gräfe',
                gender: 'male',
                de: 'Dass es anders funktioniert, beweisen die sogenannten Bergsteigerdörfer in Österreich, Deutschland und Südtirol. Diese Orte verzichten ganz bewusst auf riesige Seilbahnparks und großflächige Bettenburgen. Stattdessen setzen sie auf familiengeführte Gasthöfe, regionale Küche und entschleunigte geführte Naturtouren – und gewinnen genau dadurch besonders treue Stammgäste, die oft länger bleiben.',
                marks: [
                  ['verzichten ganz bewusst auf riesige Seilbahnparks und großflächige Bettenburgen', 'clue'],
                  ['setzen sie auf familiengeführte Gasthöfe, regionale Küche und entschleunigte geführte Naturtouren – und gewinnen genau dadurch besonders treue Stammgäste', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Gräfe',
                gender: 'male',
                de: 'Auch jede und jeder Einzelne von uns kann bei der eigenen Urlaubsplanung viel bewirken. Mein praktischer Rat lautet: Wenn es der Beruf erlaubt, reisen Sie lieber unter der Woche mit dem Regionalzug in ein weniger bekanntes Nebental und fragen Sie in der örtlichen Tourist-Information nach stillen Routen, statt am Samstagmorgen die drei berühmtesten Fotoseen anzusteuern.',
                marks: [
                  ['reisen Sie lieber unter der Woche mit dem Regionalzug in ein weniger bekanntes Nebental und fragen Sie in der örtlichen Tourist-Information nach stillen Routen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Gräfe',
                gender: 'male',
                de: 'Lassen Sie mich abschließend festhalten: Nachhaltiger Bergtourismus bedeutet nicht, Stadtbewohner aus den Bergen auszusperren oder ganze Dörfer in leblose Museen zu verwandeln. Entscheidend ist eine kluge Verbindung aus umweltfreundlicher Mobilität, respektvoller Aufklärung und maßvoller Infrastruktur, damit die alpine Natur und die wirtschaftliche Zukunft der Bergbevölkerung dauerhaft im Gleichgewicht bleiben. Herzlichen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['bedeutet nicht, Stadtbewohner aus den Bergen auszusperren', 'trap'],
                  ['eine kluge Verbindung aus umweltfreundlicher Mobilität, respektvoller Aufklärung und maßvoller Infrastruktur, damit die alpine Natur und die wirtschaftliche Zukunft der Bergbevölkerung dauerhaft im Gleichgewicht bleiben', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Was stellt Dr. Gräfe zu Beginn über die Besucherentwicklung in den Alpen klar?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Gesamtzahl der Urlauber in den Bergen ist in den letzten Jahren stark eingebrochen.' },
                  { key: 'b', label: 'b', text: 'Im Sommer drängen sich Rekordmengen von Gästen an wenigen bekannten Fotopunkten.' },
                  { key: 'c', label: 'c', text: 'Der klassische Winterbetrieb wächst vor allem in Tälern unter eintausendfünfhundert Metern.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Differenzierungs-Falle',
                  en: 'Nuance-distinction trap',
                  ne: 'सूक्ष्म फरक छुट्याउने जाल',
                },
                evidence: 'im Sommer verzeichnen viele Bergregionen historische Besucherrekorde. Das eigentliche Problem ist heute, dass sich diese riesigen Sommermassen auf einige wenige, in sozialen Medien berühmte Bergseen und Gipfelkreuze konzentrieren.',
                explain: {
                  en: 'He rejects the idea of an overall visitor collapse; while low-altitude ski seasons shrink, record summer crowds pile up at a few viral lakes and peaks.',
                  ne: 'समग्रमा पर्यटक घटेका छैनन् भनेर उनले स्पष्ट पारे; तल्लो क्षेत्रमा हिउँदको स्की घटे पनि गर्मीमा केही भाइरल ताल र चुचुरामा कीर्तिमानी भीड जम्मा हुन्छ।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Welchen ökologischen Schaden verursachen Tageswanderer laut dem Referenten besonders häufig?',
                options: [
                  { key: 'a', label: 'a', text: 'Durch das Verlassen der Wege werden langsam wachsende Alpenwiesen zerstört.' },
                  { key: 'b', label: 'b', text: 'Durch laute Gespräche werden Schafherden dauerhaft von den Almen vertrieben.' },
                  { key: 'c', label: 'c', text: 'Durch das Sammeln von Pilzen fehlen den Wildtieren wichtige Futterpflanzen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Nicht-gesagt-Falle',
                  en: 'Plausible-invention trap',
                  ne: 'पाठमै नभएको अनुमानित जाल',
                },
                evidence: 'abseits der markierten Pfade zertrampeln tausende Wanderschuhe seltene Bergwiesen und Bodenmoose, die im rauen Höhenklima mehrere Jahrzehnte brauchen, um sich überhaupt wieder zu erholen.',
                explain: {
                  en: 'Stepping off muddy trails tramples fragile alpine meadows and mosses that take decades to regenerate in harsh mountain climates.',
                  ne: 'तोकिएको बाटो छाडेर हिँड्दा उच्च पहाडमा पलाउन दशकौँ लाग्ने दुर्लभ घाँसेमैदान र लेउ कुल्चिएर नष्ट हुन्छन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Wie bewertet Dr. Gräfe künstliche Beschneiungsanlagen in tieferen Skigebieten?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie sichern den Winterbetrieb auf Jahrzehnte hinweg zuverlässig ab.' },
                  { key: 'b', label: 'b', text: 'Sie verbrauchen kaum Energie, da modernes Bergwasser genutzt wird.' },
                  { key: 'c', label: 'c', text: 'Sie kosten extrem viel Strom und Wasser und rechnen sich langfristig kaum.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zwar-doch-Falle',
                  en: 'Short-term vs. long-term contrast trap',
                  ne: 'अल्पकालीन र दीर्घकालीन असरको जाल',
                },
                evidence: 'Doch sie verschlingen enorme Mengen Strom und knappes Bergwasser, und bei steigenden Wintertemperaturen lassen sich die hohen Betriebskosten langfristig wirtschaftlich kaum noch tragen.',
                explain: {
                  en: 'Snow cannons only buy short-term certainty for Christmas; long-term, they drain huge amounts of power and scarce water and become financially unsustainable as winters warm.',
                  ne: 'कृत्रिम हिउँ मेसिनले क्रिसमसमा केही दिनका लागि मात्र मद्दत गर्छ; दीर्घकालमा अत्यधिक बिजुली र पानी खपत हुने अनि तापक्रम बढ्दै जाँदा खर्च धान्न नसकिने हुन्छ।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Was zeigte die gemeinsame Feldstudie mit dem Alpenverein aus dem Jahr 2024?',
                options: [
                  { key: 'a', label: 'a', text: 'Hohe Geldstrafen auf Warnschildern hielten die meisten Gäste vom Abkürzen ab.' },
                  { key: 'b', label: 'b', text: 'Freundliche Schilder mit konkreten Naturerklärungen wirkten deutlich besser als Drohungen.' },
                  { key: 'c', label: 'c', text: 'Die meisten Wandernden beachteten Hinweistafeln im Gelände grundsätzlich nicht.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Vergleichs-Umkehr-Falle',
                  en: 'Comparison-reversal trap',
                  ne: 'तुलना उल्ट्याउने जाल',
                },
                evidence: 'Freundlich formulierte Holzschilder, die konkret erklären, welche geschützten Vögel hinter der Wiese brüten, reduzierten illegale Abkürzungen weitaus stärker als strenge Verbotsschilder mit hohen Bußgeldandrohungen.',
                explain: {
                  en: 'Friendly wooden signs explaining which protected birds nest behind the meadow cut illegal shortcuts much more effectively than harsh signs threatening fines.',
                  ne: 'जरिवानाको धम्की दिने कडा बोर्डभन्दा चराचुरुङ्गीको गुँडबारे मिठो भाषामा जानकारी दिने काठका बोर्डले बाटो काट्ने बानी धेरै कम गरेको देखियो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Welchen Fehler kritisiert der Forscher an vielen Berggemeinden?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie geben zu wenig Geld für neue Parkhäuser an den beliebten Bergseen aus.' },
                  { key: 'b', label: 'b', text: 'Sie investieren in spektakuläre Großattraktionen statt in gute Bus- und Radverbindungen.' },
                  { key: 'c', label: 'c', text: 'Sie lehnen staatliche Fördergelder für den Ausbau von Wanderwegen ab.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Statt-Prioritäten-Falle',
                  en: 'Misplaced-priority trap',
                  ne: 'प्राथमिकता उल्ट्याउने जाल',
                },
                evidence: 'Statt verlässliche regionale Buslinien zwischen den Tälern und ruhige Radwege auszubauen, stecken sie hohe Fördersummen in gigantische Hängebrücken, Aussichtsplattformen aus Glas und neue Parkhäuser',
                explain: {
                  en: 'He faults municipalities for pouring subsidies into giant suspension bridges, glass viewpoints, and parking garages rather than reliable valley buses and quiet bike paths.',
                  ne: 'राम्रो बस सेवा र साइकल बाटो बनाउनुको सट्टा ठूला झोलुङ्गे पुल, सिसाका भ्युटावर र पार्किङ भवनमा पैसा खन्याउनु धेरै गाउँको गल्ती भएको उनको आलोचना हो।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Was hebt Dr. Gräfe an den sogenannten Bergsteigerdörfern besonders positiv hervor?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie bieten besonders günstige Pauschalpakete in modernen Großhotels an.' },
                  { key: 'b', label: 'b', text: 'Sie haben neue Hochgeschwindigkeits-Seilbahnen bis auf die höchsten Gipfel gebaut.' },
                  { key: 'c', label: 'c', text: 'Sie verzichten auf Großanlagen und binden Gäste durch familiäre, regionale Angebote.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-model trap',
                  ne: 'उल्टो मोडलको जाल',
                },
                evidence: 'Diese Orte verzichten ganz bewusst auf riesige Seilbahnparks und großflächige Bettenburgen. Stattdessen setzen sie auf familiengeführte Gasthöfe, regionale Küche und entschleunigte geführte Naturtouren – und gewinnen genau dadurch besonders treue Stammgäste',
                explain: {
                  en: 'Mountaineering villages deliberately skip huge cable-car parks and giant resorts, winning loyal repeat guests through family inns, regional food, and slow nature tours.',
                  ne: 'यी गाउँहरूले ठूला केबलकार र विशाल होटल नबनाई पारिवारिक गेस्टहाउस, स्थानीय खाना र शान्त प्रकृति भ्रमणमार्फत दोहोरिएर आउने नियमित पाहुना जितेका छन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welchen konkreten Tipp gibt der Redner einzelnen Urlauberinnen und Urlaubern?',
                options: [
                  { key: 'a', label: 'a', text: 'Unter der Woche per Bahn anzureisen und sich nach ruhigeren Nebentälern zu erkundigen.' },
                  { key: 'b', label: 'b', text: 'Die berühmtesten Bergseen möglichst früh am Samstagmorgen mit dem Auto anzufahren.' },
                  { key: 'c', label: 'c', text: 'Auf Bergurlaube im Sommer zugunsten von Städtereisen ganz zu verzichten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Statt-Verhaltensempfehlung',
                  en: 'Recommended-vs.-avoided tip trap',
                  ne: 'सुझाइएको र टार्नुपर्ने बानीको जाल',
                },
                evidence: 'reisen Sie lieber unter der Woche mit dem Regionalzug in ein weniger bekanntes Nebental und fragen Sie in der örtlichen Tourist-Information nach stillen Routen',
                explain: {
                  en: 'Instead of heading to the top three viral lakes on Saturday morning, he advises mid-week train trips to lesser-known side valleys and asking local info offices for quiet routes.',
                  ne: 'शनिबार बिहानै चर्चित तीनवटा तालतिर जानुको सट्टा हप्ताको बीचमा रेलबाट कम चिनिएको उपत्यकामा जाने र स्थानीय सूचना केन्द्रमा शान्त बाटो सोध्ने सल्लाह उनले दिएका छन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welches Fazit zieht Dr. Gräfe am Ende seines Vortrags über den Bergtourismus?',
                options: [
                  { key: 'a', label: 'a', text: 'Gute Mobilität, Aufklärung und maßvoller Ausbau verbinden Naturschutz und lokale Wirtschaft.' },
                  { key: 'b', label: 'b', text: 'Empfindliche Bergtäler sollten für Gäste aus Großstädten vollständig gesperrt werden.' },
                  { key: 'c', label: 'c', text: 'Die Zukunft der Alpen hängt ausschließlich vom Bau moderner Sommer-Freizeitparks ab.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Extrem-These-Falle',
                  en: 'Extreme-conclusion trap',
                  ne: 'अतिवादी निष्कर्षको जाल',
                },
                evidence: 'eine kluge Verbindung aus umweltfreundlicher Mobilität, respektvoller Aufklärung und maßvoller Infrastruktur, damit die alpine Natur und die wirtschaftliche Zukunft der Bergbevölkerung dauerhaft im Gleichgewicht bleiben.',
                explain: {
                  en: 'He explicitly rejects locking out city residents (“bedeutet nicht … auszusperren”); smart mobility, respectful education, and measured infrastructure keep nature and mountain livelihoods in balance.',
                  ne: 'सहरका मान्छेलाई पहाड आउनै नदिने होइन; दिगो यातायात, सचेतना र सन्तुलित पूर्वाधारले प्रकृति र स्थानीयको जीविकोपार्जन दुवै जोगाउँछ भन्ने मुख्य निष्कर्ष हो।',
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
          'Sie lesen in einem Arbeits- und Reiseblog vier Beiträge zum Thema „Workation im Ausland – Traum vom freien Arbeiten oder neuer Leistungsdruck?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person hat ein ganzes Jahr lang ohne festen Wohnsitz als digitaler Nomade gearbeitet?',
          options: [
            { key: 'a', label: 'a', text: 'Fabian' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Ute Bergmann' },
            { key: 'd', label: 'd', text: 'Marco' },
          ],
          answer: 'd',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Workation im Ausland – Traum oder Dauerstress?',
            cards: [
              {
                key: 'a',
                title: 'Fabian (32, Softwareentwickler)',
                meta: 'Reise- & Arbeitsblog · vor 4 Stunden',
                de: 'Ich habe im vergangenen Frühjahr sechs Wochen lang aus einer gemieteten Wohnung im kroatischen Split gearbeitet und dabei gemerkt, wie stark ein Tapetenwechsel meine Kreativität beflügelt. Wenn man um sechzehn Uhr den Laptop zuklappt und zehn Minuten später ins Meer springt, lädt man die Akkus ganz anders auf als im heimischen Regen. Allerdings habe ich die praktischen Tücken völlig unterschätzt: Weil ich wochenlang an einem niedrigen Küchentisch auf einem harten Holzstuhl saß, bekam ich heftige Rückenschmerzen. Zudem brach das WLAN der Ferienwohnung ausgerechnet bei wichtigen Videokonferenzen mehrfach ab, sodass ich hektisch über mein Handy-Datenvolumen weiterreden musste.',
                marks: [
                  ['wie stark ein Tapetenwechsel meine Kreativität beflügelt', 'clue'],
                  ['Weil ich wochenlang an einem niedrigen Küchentisch auf einem harten Holzstuhl saß, bekam ich heftige Rückenschmerzen', 'answer'],
                  ['brach das WLAN der Ferienwohnung ausgerechnet bei wichtigen Videokonferenzen mehrfach ab', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (28, Projektmanagerin in einer Umweltberatung)',
                meta: 'Reise- & Arbeitsblog · gestern',
                de: 'Für meine dreiwöchige Workation in Lissabon hatte ich vorab einen regelrechten Behördenmarathon zu bewältigen: Mehrere Wochen vor der Abreise musste ich umfangreiche Steuer-, Datenschutz- und Sozialversicherungsformulare ausfüllen, bevor meine Dienstreise-Genehmigung endlich vorlag. Vor Ort war ich dann aber froh über unsere klar festgelegten Kernarbeitszeiten von neun bis fünfzehn Uhr deutscher Zeit – so blieben mir die späten Nachmittage für einen portugiesischen Kochkurs und Gespräche mit Nachbarn. Trotzdem blieb ein mulmiges Gefühl: Wenn gut bezahlte Fernarbeitende aus Mitteleuropa monatelang möblierte Altbauwohnungen mieten, treiben sie die Mieten in Vierteln hoch, in denen sich Einheimische bald keine Wohnung mehr leisten können.',
                marks: [
                  ['Mehrere Wochen vor der Abreise musste ich umfangreiche Steuer-, Datenschutz- und Sozialversicherungsformulare ausfüllen', 'answer'],
                  ['froh über unsere klar festgelegten Kernarbeitszeiten von neun bis fünfzehn Uhr deutscher Zeit – so blieben mir die späten Nachmittage für einen portugiesischen Kochkurs', 'answer'],
                  ['treiben sie die Mieten in Vierteln hoch, in denen sich Einheimische bald keine Wohnung mehr leisten können', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Ute Bergmann (51, Personalleiterin eines Mittelstandsunternehmens)',
                meta: 'Reise- & Arbeitsblog · vor 2 Tagen',
                de: 'Vor zwei Jahren haben wir in unserem Betrieb zwanzig Workation-Tage pro Jahr innerhalb der Europäischen Union eingeführt, weil wir im Wettbewerb um junge Fachkräfte ein zeitgemäßes Angebot schaffen wollten. Die Maßnahme zahlt sich durchaus aus: Die Zufriedenheit im Haus ist gestiegen und die Kündigungsquote deutlich gesunken. Dennoch warne ich davor, das Modell grenzenlos auszuweiten. Wenn gleichzeitig die halbe Abteilung über verschiedene Länder und Zeitzonen verstreut sitzt, leidet spürbar der persönliche Zusammenhalt im Team, und spontane kreative Lösungen am Konferenztisch bleiben auf der Strecke.',
                marks: [
                  ['weil wir im Wettbewerb um junge Fachkräfte ein zeitgemäßes Angebot schaffen wollten', 'answer'],
                  ['Die Zufriedenheit im Haus ist gestiegen und die Kündigungsquote deutlich gesunken', 'clue'],
                  ['leidet spürbar der persönliche Zusammenhalt im Team', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Marco (26, freiberuflicher Grafikdesigner)',
                meta: 'Reise- & Arbeitsblog · vor 5 Tagen',
                de: 'Nach dem Studium dachte ich, das Leben als digitaler Nomade ohne festen Wohnsitz sei der Gipfel der Freiheit, und zog ein ganzes Jahr lang quer durch Spanien, Griechenland und Portugal. In Wahrheit verbrachte ich fast jedes Wochenende damit, ruhige Cafés, zuverlässige Unterkünfte und neue Zugverbindungen zu organisieren. Noch schwerer fiel mir jedoch die emotionale Seite: Kaum hatte ich in einer Stadt nette Bekanntschaften geschlossen, packte ich vier Wochen später wieder meinen Koffer und fing woanders komplett bei null an. Inzwischen lebe ich wieder fest in Freiburg und gönne mir lieber zweimal im Jahr eine geplante Arbeitswoche in den Bergen.',
                marks: [
                  ['zog ein ganzes Jahr lang quer durch Spanien, Griechenland und Portugal', 'clue'],
                  ['Kaum hatte ich in einer Stadt nette Bekanntschaften geschlossen, packte ich vier Wochen später wieder meinen Koffer und fing woanders komplett bei null an', 'answer'],
                  ['Inzwischen lebe ich wieder fest in Freiburg und gönne mir lieber zweimal im Jahr eine geplante Arbeitswoche in den Bergen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer weist darauf hin, dass räumlich verstreutes Arbeiten das Gemeinschaftsgefühl innerhalb einer Abteilung schwächen kann?',
            options: [
              { key: 'a', label: 'a', text: 'Fabian' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Ute Bergmann' },
              { key: 'd', label: 'd', text: 'Marco' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Einsamkeit-vs.-Teamzusammenhalt',
              en: 'Personal loneliness vs. team cohesion trap',
              ne: 'व्यक्तिगत एक्लोपन र टिमको एकता छुट्याउने जाल',
            },
            evidence: 'Wenn gleichzeitig die halbe Abteilung über verschiedene Länder und Zeitzonen verstreut sitzt, leidet spürbar der persönliche Zusammenhalt im Team',
            explain: {
              en: 'Marco talks about personal loneliness as a freelancer; HR manager Ute Bergmann specifically warns that scattered departments hurt team cohesion.',
              ne: 'Marco ले स्वतन्त्र कामदारको एक्लोपन सुनाउँछन्; तर विभाग छरिँदा टिमको आपसी एकता कमजोर हुने चेतावनी Ute Bergmann ले दिएकी छन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer bekam gesundheitliche Beschwerden, weil die Einrichtung der Ferienwohnung nicht für längeres Arbeiten taugte?',
            options: [
              { key: 'a', label: 'a', text: 'Fabian' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Ute Bergmann' },
              { key: 'd', label: 'd', text: 'Marco' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Paraphrase-Erkennung (Rückenschmerzen)',
              en: 'Health-complaint paraphrase match',
              ne: 'स्वास्थ्य समस्याको अर्थ-परिवर्तन पहिचान',
            },
            evidence: 'Weil ich wochenlang an einem niedrigen Küchentisch auf einem harten Holzstuhl saß, bekam ich heftige Rückenschmerzen.',
            explain: {
              en: 'Fabian developed severe back pain from working for weeks at a low kitchen table on a hard wooden chair.',
              ne: 'हप्तौँसम्म होचो भान्साको टेबल र कडा काठको कुर्सीमा बसेर काम गर्दा Fabian लाई कडा ढाड दुख्ने समस्या भयो।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer blickt selbstkritisch darauf, wie gut verdienende Auslandsarbeitende die Mietpreise für die lokale Bevölkerung verändern?',
            options: [
              { key: 'a', label: 'a', text: 'Fabian' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Ute Bergmann' },
              { key: 'd', label: 'd', text: 'Marco' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Wohnungs-Stichwort-Falle (a vs. b)',
              en: 'Shared-keyword split (apartment)',
              ne: '“अपार्टमेन्ट” शब्दको दोहोरो जाल',
            },
            evidence: 'Wenn gut bezahlte Fernarbeitende aus Mitteleuropa monatelang möblierte Altbauwohnungen mieten, treiben sie die Mieten in Vierteln hoch, in denen sich Einheimische bald keine Wohnung mehr leisten können.',
            explain: {
              en: 'Fabian also rented an apartment, but Lakshmi specifically feels uneasy about well-paid remote workers driving up rents so locals can no longer afford housing.',
              ne: 'Fabian ले पनि फ्ल्याट भाडामा लिएका थिए, तर विदेशी रिमोट कामदारले गर्दा स्थानीयका लागि कोठाभाडा महँगो हुँदै गएकोमा आत्मालोचना गर्ने लक्ष्मी श्रेष्ठ हुन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer hat das dauerhafte Herumreisen aufgegeben und beschränkt sich heute auf kurze, gezielt geplante Auszeiten?',
            options: [
              { key: 'a', label: 'a', text: 'Fabian' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Ute Bergmann' },
              { key: 'd', label: 'd', text: 'Marco' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Damals-vs.-Heute-Entwicklung',
              en: 'Past-nomad-to-settled-now match',
              ne: 'पहिलेको घुमन्ते र अहिलेको स्थिर जीवन',
            },
            evidence: 'Inzwischen lebe ich wieder fest in Freiburg und gönne mir lieber zweimal im Jahr eine geplante Arbeitswoche in den Bergen.',
            explain: {
              en: 'After a full year on the road, Marco moved back to a permanent home in Freiburg and now takes only two planned work weeks in the mountains per year.',
              ne: 'एक वर्ष घुमन्ते जीवन बिताएपछि Marco फेरि Freiburg मा स्थायी बसेर वर्षमा दुई हप्ता मात्र पहाडमा काम गर्ने गर्छन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer nutzt die Möglichkeit zur befristeten Arbeit im Ausland gezielt, um Mitarbeitende langfristig im Unternehmen zu halten?',
            options: [
              { key: 'a', label: 'a', text: 'Fabian' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Ute Bergmann' },
              { key: 'd', label: 'd', text: 'Marco' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Arbeitgeber-Perspektive',
              en: 'Employer-retention angle',
              ne: 'रोजगारदाताको दृष्टिकोण चिन्ने प्रश्न',
            },
            evidence: 'weil wir im Wettbewerb um junge Fachkräfte ein zeitgemäßes Angebot schaffen wollten. Die Maßnahme zahlt sich durchaus aus: Die Zufriedenheit im Haus ist gestiegen und die Kündigungsquote deutlich gesunken.',
            explain: {
              en: 'HR head Ute Bergmann introduced 20 EU workation days to attract young talent and notes that employee turnover (“Kündigungsquote”) dropped clearly.',
              ne: 'दक्ष युवा कर्मचारी आकर्षित गर्न र जागिर छाड्ने दर घटाउन वर्षमा २० दिन Workation सुविधा सुरु गरेको कुरा एचआर प्रमुख Ute Bergmann ले लेखेकी छन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer profitierte von festen Arbeitszeiten, weil dadurch am Nachmittag genug Raum für kulturellen Austausch vor Ort blieb?',
            options: [
              { key: 'a', label: 'a', text: 'Fabian' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Ute Bergmann' },
              { key: 'd', label: 'd', text: 'Marco' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Feierabend-Vergleich (a vs. b)',
              en: 'Beach-swim vs. cultural-exchange split',
              ne: 'पौडी खेल्ने र सांस्कृतिक घुलमिल छुट्याउने जाल',
            },
            evidence: 'froh über unsere klar festgelegten Kernarbeitszeiten von neun bis fünfzehn Uhr deutscher Zeit – so blieben mir die späten Nachmittage für einen portugiesischen Kochkurs und Gespräche mit Nachbarn.',
            explain: {
              en: 'Fabian went swimming at 4 p.m., whereas Lakshmi highlights clearly fixed core hours (9–3) that left her afternoons free for a Portuguese cooking class and talking with neighbors.',
              ne: 'Fabian पौडी खेल्न जान्थे, तर तोकिएको कार्यसमयले दिउँसो पोर्चुगिज कुकिङ क्लास र छिमेकीसँग कुराकानी गर्ने मौका पाएको कुरा लक्ष्मी श्रेष्ठले लेखेकी छन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer musste während geschäftlicher Online-Termine improvisieren, weil die Technik in der Unterkunft versagte?',
            options: [
              { key: 'a', label: 'a', text: 'Fabian' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Ute Bergmann' },
              { key: 'd', label: 'd', text: 'Marco' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Alltags-Tücke-Suche',
              en: 'Technical-glitch anecdote match',
              ne: 'प्राविधिक समस्याको घटना पहिचान',
            },
            evidence: 'Zudem brach das WLAN der Ferienwohnung ausgerechnet bei wichtigen Videokonferenzen mehrfach ab, sodass ich hektisch über mein Handy-Datenvolumen weiterreden musste.',
            explain: {
              en: 'Fabian’s holiday-apartment Wi-Fi repeatedly cut out during key video calls, forcing him to switch hastily to mobile phone data.',
              ne: 'महत्त्वपूर्ण भिडियो मिटिङकै बेला फ्ल्याटको वाइफाइ बारम्बार काटिएर हतार-हतार मोबाइल डाटाबाट बोल्नुपरेको अनुभव Fabian को हो।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wem machte es seelisch zu schaffen, neue soziale Kontakte nach kurzer Zeit immer wieder hinter sich zu lassen?',
            options: [
              { key: 'a', label: 'a', text: 'Fabian' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Ute Bergmann' },
              { key: 'd', label: 'd', text: 'Marco' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Emotionale-Belastung-Suche',
              en: 'Emotional-toll paraphrase match',
              ne: 'भावनात्मक बोझको अर्थ-परिवर्तन',
            },
            evidence: 'Noch schwerer fiel mir jedoch die emotionale Seite: Kaum hatte ich in einer Stadt nette Bekanntschaften geschlossen, packte ich vier Wochen später wieder meinen Koffer und fing woanders komplett bei null an.',
            explain: {
              en: 'Marco states that the hardest part emotionally was packing up after four weeks just as he made new acquaintances and starting from scratch again.',
              ne: 'नयाँ सहरमा बल्ल चिनजान हुँदै गर्दा चार हप्तामै झोला बोकेर फेरि शून्यबाट सुरु गर्नुपर्दा भावनात्मक रूपमा गाह्रो भएको कुरा Marco ले बताएका छन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer beklagt den aufwendigen Vorlauf durch steuer- und versicherungsrechtliche Formalitäten vor der Abreise?',
            options: [
              { key: 'a', label: 'a', text: 'Fabian' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Ute Bergmann' },
              { key: 'd', label: 'd', text: 'Marco' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Verwaltungs-Zuordnung (b vs. c)',
              en: 'Paperwork-burden attribution',
              ne: 'कागजी झन्झटको सही व्यक्ति पहिचान',
            },
            evidence: 'hatte ich vorab einen regelrechten Behördenmarathon zu bewältigen: Mehrere Wochen vor der Abreise musste ich umfangreiche Steuer-, Datenschutz- und Sozialversicherungsformulare ausfüllen',
            explain: {
              en: 'Lakshmi describes the “bureaucracy marathon” of filling out tax, data-protection, and social-security forms weeks before leaving for Lisbon.',
              ne: 'लिस्बन उड्नुअघि हप्तौँ लगाएर कर, डाटा सुरक्षा र सामाजिक सुरक्षाका फारम भर्नुपरेको झन्झट लक्ष्मी श्रेष्ठले उल्लेख गरेकी छन्।',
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
          'Sie lesen in einer Wirtschafts- und Kulturzeitschrift einen Artikel über Eintrittsgebühren für überfüllte historische Innenstädte. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Wenn an sonnigen Feiertagen hunderttausend Tagesgäste durch mittelalterliche Gassen strömen, geraten historische Innenstädte schnell an ihre Belastungsgrenze.“ → eröffnet das Problem der überfüllten Städte',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Eintrittsgebühren für historische Innenstädte: Rettung oder Abschottung?',
            subhead: 'Immer mehr überlastete Urlaubsorte testen digitale Zugangsgebühren für Tagesgäste – doch die ersten Erfahrungen fallen gemischt aus',
            paragraphs: [
              {
                de: 'Wenn an sonnigen Feiertagen hunderttausend Tagesgäste durch mittelalterliche Gassen strömen, geraten historische Innenstädte schnell an ihre Belastungsgrenze. Überquellende Mülleimer, dauerhaft blockierte Brücken und verstopfte Nahverkehrsboote gehören längst zum Alltag berühmter Kulturmetropolen. [10] Immer mehr junge Familien ziehen deshalb in ruhigere Vororte, während sich die einst lebendigen Viertel nach Sonnenuntergang in menschenleere Kulissen verwandeln.',
                marks: [
                  ['geraten historische Innenstädte schnell an ihre Belastungsgrenze', 'clue'],
                  ['Immer mehr junge Familien ziehen deshalb in ruhigere Vororte', 'clue'],
                ],
              },
              {
                de: 'Um dieser Entwicklung entgegenzuwirken, testen erste europäische Städte an besonders besucherstarken Wochenenden eine digitale Eintrittsgebühr für Tagesausflügler. Wer ohne Hotelübernachtung anreist, muss vorab online einen QR-Code für fünf bis zehn Euro erwerben und an den wichtigsten Zugängen vorzeigen. [11] Gleichzeitig betonen die Rathäuser, dass Übernachtungsgäste davon befreit bleiben, da sie bereits eine reguläre Kurtaxe entrichten.',
                marks: [
                  ['einen QR-Code für fünf bis zehn Euro erwerben und an den wichtigsten Zugängen vorzeigen', 'clue'],
                  ['Gleichzeitig betonen die Rathäuser, dass Übernachtungsgäste davon befreit bleiben', 'clue'],
                ],
              },
              {
                de: 'Die ersten statistischen Auswertungen aus den Pilotmonaten liefern jedoch ein ernüchterndes Bild. Zwar flossen mehrere Millionen Euro in die klammen Gemeindekassen, doch an beliebten Brückentagen sanken die Besucherzahlen kaum spürbar. [12] Für Familien, die ohnehin mehrere hundert Euro für Anreise und Verpflegung ausgeben, fällt ein zusätzlicher einstelliger Betrag schlicht zu wenig ins Gewicht, um die Reisepläne ernsthaft umzuwerfen.',
                marks: [
                  ['sanken die Besucherzahlen kaum spürbar', 'clue'],
                  ['fällt ein zusätzlicher einstelliger Betrag schlicht zu wenig ins Gewicht', 'answer'],
                ],
              },
              {
                de: 'Zudem ruft das Konzept grundsätzlichen Widerspruch von Bürgerinitiativen und Stadtplanern hervor. Sie befürchten, dass öffentliche Plätze und geschichtsträchtige Straßen durch Zugangsschranken ihren Charakter als frei zugänglicher Lebensraum verlieren. [13] Werde eine Altstadt erst einmal wie ein umzäunter Freizeitpark organisiert, sinke zudem bei manchen Gästen die Bereitschaft, respektvoll mit den dort lebenden Menschen umzugehen.',
                marks: [
                  ['ihren Charakter als frei zugänglicher Lebensraum verlieren', 'clue'],
                  ['Werde eine Altstadt erst einmal wie ein umzäunter Freizeitpark organisiert', 'answer'],
                ],
              },
              {
                de: 'Tourismusfachleute plädieren daher für ein breiteres Bündel aus sanften und verbindlichen Lenkungsmaßnahmen. Dazu gehören digitale Echtzeit-Karten, die freie Kapazitäten in weniger bekannten Museen anzeigen, ebenso wie strenge Obergrenzen für große Reisebusse und die gezielte Begrenzung kommerzieller Ferienwohnungen. [14] Erst das Zusammenspiel mehrerer solcher Instrumente entlastet die überhitzten Zentren dauerhaft, ohne auswärtige Gäste pauschal abzuschrecken.',
                marks: [
                  ['ein breiteres Bündel aus sanften und verbindlichen Lenkungsmaßnahmen', 'clue'],
                  ['Erst das Zusammenspiel mehrerer solcher Instrumente entlastet die überhitzten Zentren dauerhaft', 'answer'],
                ],
              },
              {
                de: 'Am Ende zwingt die Debatte über das Stadtticket alle Beteiligten zu einer ehrlichen Bestandsaufnahme. Jahrzehntelang galt jeder neue Besucherrekord automatisch als wirtschaftlicher Erfolg, während die unsichtbaren Kosten für Infrastruktur und Nachbarschaft ausgeblendet wurden. [15] Nur wenn Städte künftig wieder zuerst für ihre Bewohnerinnen und Bewohner geplant werden, bewahren sie genau jene echte Atmosphäre, die Reisende aus aller Welt ursprünglich angezogen hat.',
                marks: [
                  ['während die unsichtbaren Kosten für Infrastruktur und Nachbarschaft ausgeblendet wurden', 'clue'],
                  ['bewahren sie genau jene echte Atmosphäre, die Reisende aus aller Welt ursprünglich angezogen hat', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Die erhobenen Gelder sollen nach Angaben der Stadtverwaltungen gezielt in zusätzliche Straßenreinigung und den Erhalt historischer Bauwerke fließen.',
              },
              {
                key: 'b',
                de: 'Gleichzeitig testen große Reedereien neuartige Antriebsstoffe, um den Schwefelausstoß ihrer Motoren auf hoher See zu verringern.',
              },
              {
                key: 'c',
                de: 'Inzwischen wächst jedoch die Einsicht, dass maßvoller Qualitätstourismus langfristig mehr Wert schafft als ungebremstes Mengenwachstum.',
              },
              {
                key: 'd',
                de: 'Ein solches Modell einer bezahlten Museumskulisse widerspricht aus ihrer Sicht der offenen europäischen Stadtkultur.',
              },
              {
                key: 'e',
                de: 'Unter diesem täglichen Druck leidet vor allem die Wohn- und Lebensqualität der verbliebenen Einheimischen erheblich.',
              },
              {
                key: 'f',
                de: 'Schon im vierzehnten Jahrhundert mussten Händler an mittelalterlichen Stadttoren eine besondere Wegesteuer für ihre Pferdewagen entrichten.',
              },
              {
                key: 'g',
                de: 'Vielmehr zahlten die meisten Ausflügler die geringe Summe klaglos weiter und steuerten dieselben überlasteten Sehenswürdigkeiten an.',
              },
              {
                key: 'h',
                de: 'Wo zusätzlich günstige Regionalzüge in charmante Nachbarstädte angeboten werden, verteilen sich die Besucherströme spürbar gleichmäßiger über die Region.',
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
            answer: 'e',
            trapTag: {
              de: 'Referenz-Brücke („Unter diesem täglichen Druck … deshalb“)',
              en: 'Cause-effect bridge check',
              ne: 'कारण-परिणाम पुल जाँच',
            },
            evidence: 'blockierte Brücken und verstopfte Nahverkehrsboote ... [10] Immer mehr junge Familien ziehen deshalb in ruhigere Vororte',
            explain: {
              en: 'Sentence e (“Unter diesem täglichen Druck … Lebensqualität der verbliebenen Einheimischen”) bridges overflowing alleys to “deshalb” (why young families move to quieter suburbs).',
              ne: 'वाक्य e ले दैनिक दबाबले स्थानीयको जीवनस्तर खस्केको बताउँदै लगत्तैको “deshalb” (परिवारहरू शान्त बाहिरी भेगमा सर्नुको कारण) सँग जोड्छ।',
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
              de: 'Themenanschluss („Die erhobenen Gelder“)',
              en: 'Reference-anchor match (collected funds)',
              ne: '“संकलित रकम” सन्दर्भ मिलान',
            },
            evidence: 'QR-Code für fünf bis zehn Euro erwerben ... [11] Gleichzeitig betonen die Rathäuser, dass Übernachtungsgäste davon befreit bleiben',
            explain: {
              en: 'Sentence a explains what city halls plan to do with the €5–10 fee (“Die erhobenen Gelder”), leading smoothly into “Gleichzeitig betonen die Rathäuser …”.',
              ne: 'वाक्य a ले ५–१० युरो शुल्कबाट उठेको पैसा सरसफाइ र सम्पदा संरक्षणमा खर्च हुने बताउँछ, जसले लगत्तैको “Gleichzeitig betonen die Rathäuser” सँग तालमेल मिलाउँछ।',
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
              de: 'Kontrast-Fortsetzung („kaum spürbar → Vielmehr“)',
              en: 'Contrast-continuation lock',
              ne: 'विपरीत निरन्तरता मिलान',
            },
            evidence: 'sanken die Besucherzahlen kaum spürbar. [12] Für Familien, die ohnehin mehrere hundert Euro für Anreise und Verpflegung ausgeben, fällt ein zusätzlicher einstelliger Betrag schlicht zu wenig ins Gewicht',
            explain: {
              en: 'Sentence g (“Vielmehr zahlten die meisten Ausflügler die geringe Summe klaglos weiter”) directly elaborates why visitor counts barely dropped and sets up the explanation about single-digit fees.',
              ne: 'वाक्य g (“Vielmehr …”) ले थोरै शुल्क नहिचकिचाई तिरेर पर्यटक उही भीडभाड ठाउँमा गइरहेको खुलाउँदै लगत्तैको खर्चको उदाहरणसँग जोड्छ।',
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
            answer: 'd',
            trapTag: {
              de: 'Bild-Anknüpfung („Museumskulisse → Freizeitpark“)',
              en: 'Metaphor-chain cohesion check',
              ne: 'रूपक-शृंखला मिलान जाँच',
            },
            evidence: 'ihren Charakter als frei zugänglicher Lebensraum verlieren. [13] Werde eine Altstadt erst einmal wie ein umzäunter Freizeitpark organisiert',
            explain: {
              en: 'Sentence d (“aus ihrer Sicht” = citizen groups & planners) bridges losing open living space to the theme-park warning right after [13].',
              ne: 'वाक्य d को “aus ihrer Sicht” ले अघिल्ला नगर योजनाकारको धारणा जोड्दै “Museumskulisse” बाट लगत्तैको “Freizeitpark” तर्कमा पुर्‍याउँछ।',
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
              de: 'Aufzählungs-Erweiterung („Wo zusätzlich …“)',
              en: 'Additive-measure lock',
              ne: 'थप उपाय जोड्ने वाक्य मिलान',
            },
            evidence: 'Begrenzung kommerzieller Ferienwohnungen. [14] Erst das Zusammenspiel mehrerer solcher Instrumente entlastet die überhitzten Zentren dauerhaft',
            explain: {
              en: 'Sentence h adds affordable regional trains to neighboring towns (“Wo zusätzlich …”), leading smoothly into “Erst das Zusammenspiel mehrerer solcher Instrumente”.',
              ne: 'वाक्य h ले छेउका सहर जाने सस्तो रेलको थप उपाय जोड्दै लगत्तैको “यी विभिन्न उपायको संयोजन” भन्ने वाक्य खोल्छ।',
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
            answer: 'c',
            trapTag: {
              de: 'Ablenker-Ausschluss (b & f)',
              en: 'Off-topic distractor elimination',
              ne: 'अप्रासंगिक वाक्य (b र f) हटाउने जाँच',
            },
            evidence: 'Jahrzehntelang galt jeder neue Besucherrekord automatisch als wirtschaftlicher Erfolg ... [15] Nur wenn Städte künftig wieder zuerst für ihre Bewohnerinnen und Bewohner geplant werden',
            explain: {
              en: 'Sentence c (“Inzwischen wächst jedoch die Einsicht …”) contrasts past obsession with record numbers against today’s shift toward quality tourism. Sentences b (ship fuel) and f (14th-century horse tolls) do not fit.',
              ne: 'वाक्य c (“Inzwischen …”) ले पहिलेको भीडको कीर्तिमान र अहिलेको गुणस्तरीय पर्यटनबीच तुलना जोड्छ। वाक्य b (पानीजहाज इन्धन) र f (१४औँ शताब्दीको कर) प्रसंगबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über den Wandel des Bergtourismus in den Alpen. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Zwischen Gipfelglück und Besucherstau: Wie sich der Bergtourismus wandelt',
            subhead: 'Schneemangel in tiefen Lagen, überfüllte Wanderparkplätze und neue Mobilitätskonzepte zwingen ganze Alpenregionen zum Umdenken',
            paragraphs: [
              {
                de: 'Viele traditionsreiche Wintersportorte in mittleren Höhenlagen stecken mitten in einem tiefgreifenden Umbruch. Lange bevor steigende Energiepreise den Betrieb von Skiliften verteuerten oder strengere Umweltauflagen diskutiert wurden, geriet ihr klassisches Geschäftsmodell ins Wanken: Durch spürbar mildere Winter verkürzte sich die Zeitspanne mit zuverlässiger Schneedecke unterhalb von eintausendvierhundert Metern so stark, dass vor allem in der Vor- und Nachsaison immer weniger Skigäste buchten.',
                marks: [
                  ['Lange bevor steigende Energiepreise den Betrieb von Skiliften verteuerten oder strengere Umweltauflagen diskutiert wurden', 'trap'],
                  ['Durch spürbar mildere Winter verkürzte sich die Zeitspanne mit zuverlässiger Schneedecke unterhalb von eintausendvierhundert Metern so stark, dass vor allem in der Vor- und Nachsaison immer weniger Skigäste buchten', 'answer'],
                ],
              },
              {
                de: 'Gleichzeitig entdecken immer mehr Stadtmenschen die Berge im Sommer für sich – häufig mit digitalen Wander-Apps auf dem Smartphone. Der erfahrene Bergführer Roman Gruber sieht diese Technik durchaus differenziert: Für die grobe Orientierung und schnelle Unwetterwarnungen seien moderne Karten-Apps eine wertvolle Hilfe, solange man zusätzlich den örtlichen Wetterbericht prüft. Gefährlich werde es jedoch, wenn ungeübte Ausflügler blindlings inoffiziellen Abkürzungen aus Internet-Communitys folgen, die in steiles, ungesichertes Gelände führen.',
                marks: [
                  ['sieht diese Technik durchaus differenziert', 'clue'],
                  ['eine wertvolle Hilfe, solange man zusätzlich den örtlichen Wetterbericht prüft', 'answer'],
                  ['wenn ungeübte Ausflügler blindlings inoffiziellen Abkürzungen aus Internet-Communitys folgen', 'clue'],
                ],
              },
              {
                de: 'Wie sich die wachsende Sommernachfrage klimaschonend bewältigen lässt, zeigt ein Modellprojekt im österreichischen Vorarlberg. Dort ist seit drei Jahren der sogenannte „Gäste-Mobilitätspass“ automatisch im regulären Übernachtungsbeitrag enthalten und deckt sämtliche Regionalzüge und Bergbusse im gesamten Tal kostenlos ab. Weder klagten örtliche Taxiunternehmen über existenzbedrohende Ausfälle noch blieben die Hotels leer – vielmehr ging der private Autoverkehr auf den engen Passstraßen um fast ein Drittel zurück, weil die meisten Urlauber ihr Fahrzeug die ganze Woche stehen ließen.',
                marks: [
                  ['Weder klagten örtliche Taxiunternehmen über existenzbedrohende Ausfälle noch blieben die Hotels leer', 'trap'],
                  ['ging der private Autoverkehr auf den engen Passstraßen um fast ein Drittel zurück, weil die meisten Urlauber ihr Fahrzeug die ganze Woche stehen ließen', 'answer'],
                ],
              },
              {
                de: 'Weniger begeistert blicken Naturschutzverbände hingegen auf eine andere Antwort vieler Skigebiete: den Ausbau ganzjähriger Erlebnis- und Abenteuerparks mit Sommerrodelbahnen, riesigen Seilrutschen und beleuchteten Baumwipfelpfaden. Ihre Kritik richtet sich weniger gegen Familien, die aktive Erholung suchen, als vielmehr gegen die baulichen Folgen am Berg: Schwerer Betonbau, zusätzliche Zufahrtsstraßen und nächtliche Beleuchtung zerschneiden empfindliche Lebensräume seltener Wildtiere dauerhaft.',
                marks: [
                  ['weniger gegen Familien, die aktive Erholung suchen', 'trap'],
                  ['Schwerer Betonbau, zusätzliche Zufahrtsstraßen und nächtliche Beleuchtung zerschneiden empfindliche Lebensräume seltener Wildtiere dauerhaft', 'answer'],
                ],
              },
              {
                de: 'Einen deutlich leiseren Weg geht das genossenschaftliche „Alpen-Gastgeber-Netzwerk“ in einem Südtiroler Nebental. Über dreißig kleine Bergbauernhöfe, Handwerksbäckereien und familiengeführte Pensionen haben sich dort zusammengeschlossen, um Frühstücksbuffets ausschließlich mit saisonalen Produkten aus dem eigenen Tal zu beliefern und gemeinsame Hofwanderungen anzubieten. Während internationale Großinvestoren außen vor bleiben, fließt ein hoher Anteil der Tourismuseinnahmen direkt in die örtliche Landwirtschaft und sichert kleinen Betrieben ein verlässliches zweites Standbein.',
                marks: [
                  ['Frühstücksbuffets ausschließlich mit saisonalen Produkten aus dem eigenen Tal zu beliefern und gemeinsame Hofwanderungen anzubieten', 'answer'],
                  ['fließt ein hoher Anteil der Tourismuseinnahmen direkt in die örtliche Landwirtschaft und sichert kleinen Betrieben ein verlässliches zweites Standbein', 'answer'],
                ],
              },
              {
                de: 'Die verschiedenen Erfahrungen im Alpenraum belegen am Ende vor allem eines: Extreme Konzepte führen in eine Sackgasse. Weder lassen sich ganze Bergtäler als unberührte Museumslandschaft abschotten noch rettet ein immer schnellerer Wettlauf um spektakuläre Freizeitattraktionen die Region. Wo Gemeinden hingegen auf pünktliche Bergbusse, regionale Wertschöpfung und klare Grenzen für empfindliche Zonen setzen, bleiben die Alpen für Gäste ebenso lebenswert wie für die Menschen vor Ort.',
                marks: [
                  ['Weder lassen sich ganze Bergtäler als unberührte Museumslandschaft abschotten noch rettet ein immer schnellerer Wettlauf um spektakuläre Freizeitattraktionen', 'clue'],
                  ['auf pünktliche Bergbusse, regionale Wertschöpfung und klare Grenzen für empfindliche Zonen setzen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Warum gerieten viele Wintersportorte in mittleren Höhenlagen laut dem ersten Absatz unter Druck?',
            options: [
              { key: 'a', label: 'a', text: 'Mildere Winter verkürzten die schneesichere Saison und ließen Buchungen sinken.' },
              { key: 'b', label: 'b', text: 'Neue europäische Umweltauflagen verboten den Betrieb klassischer Skilifte.' },
              { key: 'c', label: 'c', text: 'Steigende Strom- und Heizpreise waren der allererste Auslöser der Krise.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zeitvorgriff-Falle („Lange bevor …“)',
              en: 'Before-that timeline trap',
              ne: '“Lange bevor” समय-जाल',
            },
            evidence: 'Durch spürbar mildere Winter verkürzte sich die Zeitspanne mit zuverlässiger Schneedecke unterhalb von eintausendvierhundert Metern so stark, dass vor allem in der Vor- und Nachsaison immer weniger Skigäste buchten.',
            explain: {
              en: 'High energy costs and environmental debates came later (“Lange bevor”). The original pressure came from milder winters cutting reliable snow below 1,400 meters.',
              ne: 'ऊर्जा खर्च र वातावरणीय नियम त धेरै पछि आएका हुन्; न्यानो हिउँदले १४०० मिटरमुनि हिउँ कम हुँदै जाँदा स्की बुकिङ घट्नु मुख्य कारण थियो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Wie schätzt der Bergführer Roman Gruber digitale Wander-Apps ein?',
            options: [
              { key: 'a', label: 'a', text: 'Sie sollten am Berg ganz verboten werden, da sie zu viele Unfälle auslösen.' },
              { key: 'b', label: 'b', text: 'Sie machen klassische Wetterberichte und markierte Wege inzwischen überflüssig.' },
              { key: 'c', label: 'c', text: 'Sie helfen bei Orientierung und Wetterwarnungen, bergen aber Risiken bei ungesicherten Tipps.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Differenzierte-Haltung-Prüfung',
              en: 'Conditional-stance precision',
              ne: 'सर्तसहितको सन्तुलित धारणा जाँच',
            },
            evidence: 'Für die grobe Orientierung und schnelle Unwetterwarnungen seien moderne Karten-Apps eine wertvolle Hilfe, solange man zusätzlich den örtlichen Wetterbericht prüft. Gefährlich werde es jedoch, wenn ungeübte Ausflügler blindlings inoffiziellen Abkürzungen aus Internet-Communitys folgen',
            explain: {
              en: 'Gruber takes a balanced view: apps help with orientation and storm alerts alongside local weather reports, but become risky when novices blindly follow unofficial user shortcuts.',
              ne: 'Gruber ले स्थानीय मौसम विवरणसँगै प्रयोग गर्दा एप उपयोगी हुने तर सिकारुले अनलाइन सर्टकट आँखा चिम्लेर पछ्याउँदा जोखिम बढ्ने सन्तुलित मत राख्छन्।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welche Wirkung hatte der „Gäste-Mobilitätspass“ im Vorarlberger Modellprojekt?',
            options: [
              { key: 'a', label: 'a', text: 'Zahlreiche örtliche Taxiunternehmen mussten ihren Betrieb einstellen.' },
              { key: 'b', label: 'b', text: 'Der private Pkw-Verkehr auf den Passstraßen sank deutlich, weil Gäste ihr Auto stehen ließen.' },
              { key: 'c', label: 'c', text: 'Die Hotelübernachtungen gingen wegen des höheren Übernachtungsbeitrags zurück.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weder-noch-Gegenteil-Falle',
              en: 'Negated-fears distractor trap',
              ne: 'नकारिएका असरको जाल',
            },
            evidence: 'ging der private Autoverkehr auf den engen Passstraßen um fast ein Drittel zurück, weil die meisten Urlauber ihr Fahrzeug die ganze Woche stehen ließen.',
            explain: {
              en: 'Neither taxi firms nor hotels suffered (“Weder … noch”); private car traffic on mountain passes fell by nearly a third because guests parked their cars all week.',
              ne: 'ट्याक्सी र होटल दुवैलाई घाटा भएन (“Weder … noch”); बरु पाहुनाले हप्ताभरि कार नचलाउँदा पहाडी बाटोमा निजी गाडीको चाप झन्डै एक तिहाइ घट्यो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Wogegen richtet sich die Hauptkritik der Naturschutzverbände an neuen Abenteuerparks am Berg?',
            options: [
              { key: 'a', label: 'a', text: 'Gegen Familien mit Kindern, die in den Sommerferien aktive Erholung suchen.' },
              { key: 'b', label: 'b', text: 'Gegen Betonbauten, Straßen und Kunstlicht, die empfindliche Wildtier-Lebensräume zerschneiden.' },
              { key: 'c', label: 'c', text: 'Gegen zu hohe Eintrittspreise für Sommerrodelbahnen und Seilrutschen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weniger-gegen-vs.-Vielmehr-Falle',
              en: '“Less about X than about Y” trap',
              ne: 'मुख्य कारण छुट्याउने जाल',
            },
            evidence: 'Ihre Kritik richtet sich weniger gegen Familien, die aktive Erholung suchen, als vielmehr gegen die baulichen Folgen am Berg: Schwerer Betonbau, zusätzliche Zufahrtsstraßen und nächtliche Beleuchtung zerschneiden empfindliche Lebensräume seltener Wildtiere dauerhaft.',
            explain: {
              en: 'Conservationists do not oppose active families (“weniger gegen …”); they criticize concrete structures, access roads, and night lighting fragmenting wildlife habitats.',
              ne: 'संरक्षणवादीको विरोध परिवारप्रति होइन, बरु कंक्रिट संरचना, नयाँ सडक र रातिको बत्तीले दुर्लभ वन्यजन्तुको बासस्थान टुक्र्याउनेप्रति हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Was kennzeichnet das „Alpen-Gastgeber-Netzwerk“ in Südtirol?',
            options: [
              { key: 'a', label: 'a', text: 'Internationale Hotelketten finanzieren dort moderne Großbäckereien für das gesamte Tal.' },
              { key: 'b', label: 'b', text: 'Bauernhöfe schließen ihre Landwirtschaft komplett, um nur noch Ferienzimmer anzubieten.' },
              { key: 'c', label: 'c', text: 'Lokale Höfe, Bäckereien und Pensionen kooperieren und sichern so regionales Einkommen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Gegenteil-Detail-Falle',
              en: 'Opposite-fact detail trap',
              ne: 'उल्टो विवरणको जाल',
            },
            evidence: 'Über dreißig kleine Bergbauernhöfe, Handwerksbäckereien und familiengeführte Pensionen haben sich dort zusammengeschlossen, um Frühstücksbuffets ausschließlich mit saisonalen Produkten aus dem eigenen Tal zu beliefern ... und sichert kleinen Betrieben ein verlässliches zweites Standbein.',
            explain: {
              en: 'Outside investors are kept out and farms keep farming; over 30 local farms, bakeries, and inns partner on seasonal breakfasts and farm walks, giving small farms a steady second income.',
              ne: 'ठूला बाहिरी लगानीकर्ता सामेल छैनन्; ३० भन्दा बढी स्थानीय फार्म, बेकरी र गेस्टहाउस मिलेर आफ्नै उपत्यकाको उत्पादन खुवाउँदै स्थानीय किसानलाई भरपर्दो दोस्रो आम्दानी जुटाउँछन्।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welche abschließende Bilanz zieht der Artikel im Schlussabsatz zur Zukunft der Alpenregionen?',
            options: [
              { key: 'a', label: 'a', text: 'Gute Bergbusse, regionale Wirtschaft und klare Schutzzonen verbinden Gäste und Einheimische.' },
              { key: 'b', label: 'b', text: 'Empfindliche Bergtäler sollten künftig wie geschlossene Naturmuseen geschützt werden.' },
              { key: 'c', label: 'c', text: 'Nur immer spektakulärere Freizeitattraktionen können das Überleben der Dörfer sichern.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Weder-noch-Balance',
              en: 'Neither-nor balanced conclusion',
              ne: 'सन्तुलित निष्कर्ष चिन्ने प्रश्न',
            },
            evidence: 'Wo Gemeinden hingegen auf pünktliche Bergbusse, regionale Wertschöpfung und klare Grenzen für empfindliche Zonen setzen, bleiben die Alpen für Gäste ebenso lebenswert wie für die Menschen vor Ort.',
            explain: {
              en: 'The closing paragraph rejects both sealing off valleys as museums and chasing thrill parks, endorsing reliable buses, local economic value, and clear protection zones.',
              ne: 'अन्तिम अनुच्छेदले दुवै अतिवाद (बन्द म्युजियम र मनोरञ्जन पार्कको दौड) अस्वीकार गर्दै समयमै चल्ने बस, स्थानीय अर्थतन्त्र र स्पष्ट संरक्षण क्षेत्रको पक्ष लिएको छ।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollten beliebte Urlaubsziele strenge tägliche Obergrenzen für Besucherinnen und Besucher festlegen?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag b).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand kritisiert, dass strenge Besucherkontingente jede spontane Freude an einer Reise zerstören.',
          options: [],
          answer: 'b (Jürgen, 57)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Brauchen beliebte Urlaubsziele strenge Besucher-Obergrenzen?',
            cards: [
              {
                key: 'a',
                title: 'Mila (24)',
                meta: 'Kommentar a',
                de: 'Ich bin absolut für feste Tageslimits an empfindlichen Stränden und Naturwundern. Letzten Sommer war ich an einer bekannten Bucht auf Sardinien, in die täglich höchstens tausend vorab registrierte Gäste dürfen. Es lag kein einziges Stück Plastik im Sand, das Wasser war kristallklar, und alle konnten die Stille wirklich genießen.',
                marks: [
                  ['absolut für feste Tageslimits an empfindlichen Stränden und Naturwundern', 'clue'],
                  ['in die täglich höchstens tausend vorab registrierte Gäste dürfen. Es lag kein einziges Stück Plastik im Sand', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Jürgen (57)',
                meta: 'Kommentar b · Beispiel (0)',
                de: 'Wenn ich schon ein halbes Jahr im Voraus ein Zeitfenster für eine Brücke oder einen Stadtplatz buchen muss, macht mir das Reisen keinen Spaß mehr. Der ganze Reiz eines Urlaubs liegt doch darin, sich spontan treiben zu lassen und ohne strikten Zeitplan durch fremde Gassen zu schlendern.',
                marks: [
                  ['ohne strikten Zeitplan durch fremde Gassen zu schlendern', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Karsten (43)',
                meta: 'Kommentar c',
                de: 'Gegen eine Begrenzung der Zahlen habe ich nichts, solange sie sozial gerecht gestaltet wird. Wenn knappe Plätze aber einfach über extrem hohe Ticketpreise oder teure Sonderpässe vergeben werden, bleiben schöne Reiseziele künftig Wohlhabenden vorbehalten, während Familien mit normalem Einkommen leer ausgehen. Faire Zeitfenster zu günstigen Preisen oder Losverfahren wären deutlich gerechter.',
                marks: [
                  ['solange sie sozial gerecht gestaltet wird', 'clue'],
                  ['bleiben schöne Reiseziele künftig Wohlhabenden vorbehalten, während Familien mit normalem Einkommen leer ausgehen', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Sina (29)',
                meta: 'Kommentar d',
                de: 'Erst habe ich mich ziemlich geärgert, als meine Wunschinsel im Mittelmeer wegen neuer Obergrenzen für August komplett ausgebucht war. Aus der Not heraus habe ich dann eine völlig unbekannte Bergregion im portugiesischen Hinterland gebucht – und hatte dort den authentischsten und erholsamsten Urlaub meines Lebens.',
                marks: [
                  ['wegen neuer Obergrenzen für August komplett ausgebucht war', 'clue'],
                  ['habe ich dann eine völlig unbekannte Bergregion im portugiesischen Hinterland gebucht – und hatte dort den authentischsten und erholsamsten Urlaub meines Lebens', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Gerd (61)',
                meta: 'Kommentar e',
                de: 'Mich nervt beim Urlaub heute vor allem das Theater rund um Billigfluglinien. Erst locken sie mit einem scheinbar winzigen Grundpreis, und dann muss man für jedes Handgepäckstück, den Sitzplatz am Fenster und sogar den Ausdruck der Bordkarte extra zahlen, während der Abstand zum Vordersitz immer enger wird.',
                marks: [
                  ['Theater rund um Billigfluglinien', 'trap'],
                  ['für jedes Handgepäckstück, den Sitzplatz am Fenster', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Elena (38, Café-Betreiberin)',
                meta: 'Kommentar f',
                de: 'Viele glauben, je mehr Menschen durch unsere Altstadt strömen, desto besser liefen meine Geschäfte – genau das Gegenteil stimmt! Wenn mittags zwei riesige Kreuzfahrtschiffe anlegen, schieben sich tausende Gäste zwei Stunden lang durch unsere Straße, kaufen höchstens eine Flasche Wasser und vertreiben gleichzeitig meine treuen Stammgäste, die den Lärm meiden.',
                marks: [
                  ['je mehr Menschen durch unsere Altstadt strömen, desto besser liefen meine Geschäfte – genau das Gegenteil stimmt', 'clue'],
                  ['kaufen höchstens eine Flasche Wasser und vertreiben gleichzeitig meine treuen Stammgäste', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Tariq (34)',
                meta: 'Kommentar g',
                de: 'Statt harter Zugangsverbote und Kontrollen an jeder Straßenecke sollten Regionen lieber intelligent lenken. Digitale Apps mit Live-Auslastungskarten, kostenlose Regionalbusse in weniger überlaufene Nachbarorte und ehrliche Reisewerbung abseits der drei bekannten Fotospots erreichen oft viel mehr als starre Verbote.',
                marks: [
                  ['Statt harter Zugangsverbote', 'clue'],
                  ['Digitale Apps mit Live-Auslastungskarten, kostenlose Regionalbusse in weniger überlaufene Nachbarorte', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Brigitte (66)',
                meta: 'Kommentar h',
                de: 'Ich verstehe die ganze Aufregung ehrlich gesagt nicht. In jedem Theater, jedem beliebten Kunstmuseum und jeder Berghütte gibt es seit Jahrzehnten feste Kapazitätsgrenzen aus Gründen der Sicherheit und Qualität, und niemand protestiert dagegen. Warum sollten ausgerechnet empfindliche Küsten und schmale Altstadtgassen schrankenlos überflutet werden dürfen?',
                marks: [
                  ['In jedem Theater, jedem beliebten Kunstmuseum und jeder Berghütte gibt es seit Jahrzehnten feste Kapazitätsgrenzen', 'answer'],
                  ['Warum sollten ausgerechnet empfindliche Küsten und schmale Altstadtgassen schrankenlos überflutet werden dürfen', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer warnt davor, dass Besucher-Obergrenzen sozial ungerecht wirken, wenn hohe Preise Familien mit mittlerem Einkommen ausschließen?',
            options: [
              { key: 'a', label: 'a', text: 'Mila' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Karsten' },
              { key: 'd', label: 'd', text: 'Sina' },
              { key: 'e', label: 'e', text: 'Gerd' },
              { key: 'f', label: 'f', text: 'Elena' },
              { key: 'g', label: 'g', text: 'Tariq' },
              { key: 'h', label: 'h', text: 'Brigitte' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Preis-Stichwort-Falle (c vs. e)',
              en: 'Price-keyword split (fair access vs. airline fees)',
              ne: 'मूल्य शब्दको दोहोरो जाल (c बनाम e)',
            },
            evidence: 'Wenn knappe Plätze aber einfach über extrem hohe Ticketpreise oder teure Sonderpässe vergeben werden, bleiben schöne Reiseziele künftig Wohlhabenden vorbehalten, während Familien mit normalem Einkommen leer ausgehen.',
            explain: {
              en: 'Gerd (e) complains about budget airline fees; Karsten (c) specifically warns that allocating capped spots via high prices locks out average-income families.',
              ne: 'Gerd (e) ले सस्तो एयरलाइन्सको शुल्कबारे गुनासो गर्छन्; महँगो टिकटले सामान्य आय भएका परिवारलाई वञ्चित गर्छ भनेर चेतावनी दिने Karsten (c) हुन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer schildert aus Sicht eines örtlichen Betriebs, dass kurzzeitige Besuchermassen dem eigenen Geschäft sogar schaden können?',
            options: [
              { key: 'a', label: 'a', text: 'Mila' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Karsten' },
              { key: 'd', label: 'd', text: 'Sina' },
              { key: 'e', label: 'e', text: 'Gerd' },
              { key: 'f', label: 'f', text: 'Elena' },
              { key: 'g', label: 'g', text: 'Tariq' },
              { key: 'h', label: 'h', text: 'Brigitte' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Gewerbe-Perspektive-Erkennung',
              en: 'Local-business angle match',
              ne: 'स्थानीय व्यवसायीको दृष्टिकोण पहिचान',
            },
            evidence: 'Wenn mittags zwei riesige Kreuzfahrtschiffe anlegen, schieben sich tausende Gäste zwei Stunden lang durch unsere Straße, kaufen höchstens eine Flasche Wasser und vertreiben gleichzeitig meine treuen Stammgäste',
            explain: {
              en: 'Café owner Elena (f) explains that short cruise-ship waves buy almost nothing while driving away her loyal regular customers.',
              ne: 'क्याफे सञ्चालक Elena (f) ले दुई घण्टाका लागि ओइरिने पानीजहाजका यात्रुले खासै नकिन्ने तर आफ्ना नियमित ग्राहकलाई भगाइदिने अनुभव लेखेकी छन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer unterstützt feste Tageslimits aufgrund einer eigenen positiven Erfahrung an einem geschützten Küstenabschnitt?',
            options: [
              { key: 'a', label: 'a', text: 'Mila' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Karsten' },
              { key: 'd', label: 'd', text: 'Sina' },
              { key: 'e', label: 'e', text: 'Gerd' },
              { key: 'f', label: 'f', text: 'Elena' },
              { key: 'g', label: 'g', text: 'Tariq' },
              { key: 'h', label: 'h', text: 'Brigitte' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Küsten-Stichwort-Split (a vs. h)',
              en: 'Lived beach visit vs. general argument',
              ne: 'आफ्नै समुद्री अनुभव र सामान्य तर्क छुट्याउने',
            },
            evidence: 'Letzten Sommer war ich an einer bekannten Bucht auf Sardinien, in die täglich höchstens tausend vorab registrierte Gäste dürfen. Es lag kein einziges Stück Plastik im Sand, das Wasser war kristallklar',
            explain: {
              en: 'Brigitte (h) mentions fragile coasts in general, whereas Mila (a) describes her own visit to a Sardinian cove capped at 1,000 daily guests with zero plastic and clear water.',
              ne: 'Brigitte (h) ले सामान्य रूपमा समुद्री किनारको कुरा गर्छिन्; सार्डिनियाको सुरक्षित खाडीमा आफैँ गएर सफा र शान्त वातावरण भोगेकी Mila (a) हुन्।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer zieht digitale Besucherlenkung und gute Verbindungen in ruhigere Nachbarorte strengen Eintrittsverboten vor?',
            options: [
              { key: 'a', label: 'a', text: 'Mila' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Karsten' },
              { key: 'd', label: 'd', text: 'Sina' },
              { key: 'e', label: 'e', text: 'Gerd' },
              { key: 'f', label: 'f', text: 'Elena' },
              { key: 'g', label: 'g', text: 'Tariq' },
              { key: 'h', label: 'h', text: 'Brigitte' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Alternativ-Steuerungs-Suche',
              en: 'Smart-steering preference match',
              ne: 'वैकल्पिक व्यवस्थापन उपाय पहिचान',
            },
            evidence: 'Statt harter Zugangsverbote und Kontrollen an jeder Straßenecke sollten Regionen lieber intelligent lenken. Digitale Apps mit Live-Auslastungskarten, kostenlose Regionalbusse in weniger überlaufene Nachbarorte',
            explain: {
              en: 'Tariq (g) favors live crowd-map apps and free regional buses to quieter neighboring towns over rigid bans and checkpoint controls.',
              ne: 'कडाइ र प्रतिबन्धको सट्टा लाइभ भीड देखाउने एप र शान्त छेउका सहर जाने निःशुल्क बस चलाउनुपर्ने सुझाव Tariq (g) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wen hat eine bereits erschöpfte Besucherquote dazu gebracht, eine überraschend schöne Alternative zu entdecken?',
            options: [
              { key: 'a', label: 'a', text: 'Mila' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Karsten' },
              { key: 'd', label: 'd', text: 'Sina' },
              { key: 'e', label: 'e', text: 'Gerd' },
              { key: 'f', label: 'f', text: 'Elena' },
              { key: 'g', label: 'g', text: 'Tariq' },
              { key: 'h', label: 'h', text: 'Brigitte' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Unerwartete-Wende-Erlebnis',
              en: 'Unexpected-silver-lining anecdote',
              ne: 'अप्रत्याशित राम्रो अनुभव पहिचान',
            },
            evidence: 'als meine Wunschinsel im Mittelmeer wegen neuer Obergrenzen für August komplett ausgebucht war. Aus der Not heraus habe ich dann eine völlig unbekannte Bergregion im portugiesischen Hinterland gebucht – und hatte dort den authentischsten und erholsamsten Urlaub meines Lebens.',
            explain: {
              en: 'When her dream Mediterranean island hit its August cap, Sina (d) switched to an unknown mountain region in Portugal and ended up having her most relaxing holiday ever.',
              ne: 'रोजेको टापुको कोटा भरिएपछि बाध्य भएर पोर्चुगलको अपरिचित पहाडी क्षेत्रमा जाँदा जीवनकै सबैभन्दा रमाइलो बिदा मनाएको अनुभव Sina (d) को हो।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer verweist darauf, dass Kapazitätsgrenzen in Theatern und Museen längst selbstverständlich akzeptiert werden?',
            options: [
              { key: 'a', label: 'a', text: 'Mila' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Karsten' },
              { key: 'd', label: 'd', text: 'Sina' },
              { key: 'e', label: 'e', text: 'Gerd' },
              { key: 'f', label: 'f', text: 'Elena' },
              { key: 'g', label: 'g', text: 'Tariq' },
              { key: 'h', label: 'h', text: 'Brigitte' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Ablenker-Falle (Gerd e)',
              en: 'Off-topic distractor check (Gerd e)',
              ne: 'प्रसंगबाहिरको कमेन्ट (e) बाट जोगिने',
            },
            evidence: 'In jedem Theater, jedem beliebten Kunstmuseum und jeder Berghütte gibt es seit Jahrzehnten feste Kapazitätsgrenzen aus Gründen der Sicherheit und Qualität, und niemand protestiert dagegen.',
            explain: {
              en: 'Brigitte (h) points out that theaters, museums, and mountain huts have enforced capacity caps for decades without protest. (Gerd e is the unused distractor about budget-airline fees.)',
              ne: 'थिएटर, म्युजियम र पहाडी बासस्थानमा दशकौँदेखि सीमा लागू हुँदा कसैले विरोध नगरेको तर्क Brigitte (h) को हो। (Gerd e सस्तो एयरलाइन्सबारे भएकाले बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus der Schutz- und Besuchsordnung eines Nationalparks. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Schutz- und Besuchsordnung des Nationalparks Hohe Kammlagen (Auszug)',
            subhead: 'Verbindliche Verhaltensregeln für Tagesgäste, Wandergruppen und Naturfotografinnen im Schutzgebiet',
            paragraphs: [
              {
                de: '(28) · Zum Schutz bedrohter Bodenbrüter und seltener Gebirgsflora gilt im gesamten Schutzgebiet ganzjährig ein striktes Wegegebot; insbesondere zwischen dem ersten März und dem fünfzehnten Juli dürfen ausgewiesene Ruhezonen keinesfalls betreten werden. Das Pflücken von Wildblumen und Beeren, das Hinterlassen selbst biologisch abbaubarer Speisereste sowie das Abspielen tragbarer Lautsprecher sind untersagt. Mitgeführte Hunde müssen durchgehend an einer kurzen, höchstens zwei Meter langen Leine gehalten werden.',
                marks: [
                  ['gilt im gesamten Schutzgebiet ganzjährig ein striktes Wegegebot', 'answer'],
                  ['Das Pflücken von Wildblumen und Beeren', 'trap'],
                  ['Mitgeführte Hunde müssen durchgehend an einer kurzen, höchstens zwei Meter langen Leine gehalten werden', 'answer'],
                ],
              },
              {
                de: '(29) · Das Aufstellen von Zelten, das freie Biwakieren abseits offizieller Schutzhütten sowie das Übernachten in Wohnmobilen auf den Wanderparkplätzen des Nationalparks sind grundsätzlich verboten. Ebenso ist jedes Entzünden offenen Feuers – einschließlich kleiner Gaskocher – im gesamten Gebiet streng untersagt. Private Kameradrohnen dürfen in der Kernzone nicht gestartet werden; Ausnahmegenehmigungen für wissenschaftliche Luftaufnahmen müssen mindestens vier Wochen im Voraus schriftlich bei der Parkverwaltung beantragt werden.',
                marks: [
                  ['Das Aufstellen von Zelten, das freie Biwakieren', 'answer'],
                  ['jedes Entzünden offenen Feuers – einschließlich kleiner Gaskocher – im gesamten Gebiet streng untersagt', 'answer'],
                  ['Private Kameradrohnen dürfen in der Kernzone nicht gestartet werden', 'answer'],
                ],
              },
              {
                de: '(30) · Kommerzielle Reiseveranstalter, Schulklassen sowie Wandervereine mit mehr als fünfzehn Teilnehmenden sind verpflichtet, ihre geplante Route spätestens sieben Tage vor dem Besuch online bei der Nationalpark-Leitstelle anzumelden, damit besonders stark frequentierte Pfade entlastet werden können. Das Fahren mit Fahrrädern und E-Bikes ist ausschließlich auf den mit grünen Fahrradsymbolen gekennzeichneten Forstwegen zulässig; an engen Stellen haben Personen zu Fuß stets Vorrang.',
                marks: [
                  ['mit mehr als fünfzehn Teilnehmenden sind verpflichtet, ihre geplante Route spätestens sieben Tage vor dem Besuch online bei der Nationalpark-Leitstelle anzumelden', 'answer'],
                  ['Das Fahren mit Fahrrädern und E-Bikes ist ausschließlich auf den mit grünen Fahrradsymbolen gekennzeichneten Forstwegen zulässig', 'answer'],
                  ['haben Personen zu Fuß stets Vorrang', 'clue'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Eintrittspreise und Ermäßigungen für das Nationalpark-Besucherzentrum' },
              { key: 'b', de: 'Verbot von Zelten, offenem Feuer und privaten Drohnenflügen' },
              { key: 'c', de: 'Ausleihe von Ferngläsern und Wanderkarten an der Infostelle' },
              { key: 'd', de: 'Verhalten bei Gewitter und Notrufnummern der Bergwacht' },
              { key: 'e', de: 'Anmeldepflicht für größere Gruppen und Vorschriften für Radfahrende' },
              { key: 'f', de: 'Freilaufzonen für Hunde und Sammelgenehmigungen für Waldbeeren' },
              { key: 'g', de: 'Wegegebot, Leinenpflicht und Schutz der Tier- und Pflanzenwelt' },
              { key: 'h', de: 'Parkgebühren für Reisebusse und Laden von Elektrofahrzeugen' },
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
            answer: 'g',
            trapTag: {
              de: 'Gegenteil-Stichwort-Falle (f vs. g)',
              en: 'Opposite-keyword trap (leash vs. off-leash)',
              ne: 'उल्टो शब्दको जाल (f बनाम g)',
            },
            evidence: 'gilt im gesamten Schutzgebiet ganzjährig ein striktes Wegegebot ... Das Pflücken von Wildblumen und Beeren ... sind untersagt. Mitgeführte Hunde müssen durchgehend an einer kurzen, höchstens zwei Meter langen Leine gehalten werden.',
            explain: {
              en: 'Paragraph (28) mandates staying on trails (“Wegegebot”), keeping dogs leashed (“Leinenpflicht”), and protecting wildlife and plants — matching heading g. Heading f flips both facts into off-leash zones and picking permits.',
              ne: 'अनुच्छेद (28) ले बाटोमै हिँड्ने नियम, कुकुरलाई बाँधेर राख्ने र जीवजन्तु-बोटबिरुवा जोगाउने नियम बताउँछ, जुन शीर्षक g सँग मिल्छ। शीर्षक f ले ठ्याक्कै उल्टो (खुला कुकुर र फल टिप्ने अनुमति) लेखेर झुक्याएको छ।',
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
              de: 'Einzelwort-Falle („Parkplätze“ in h)',
              en: 'Single-word distractor trap (parking lots)',
              ne: 'एउटा शब्दमा झुक्किने जाल (“पार्किङ”)',
            },
            evidence: 'Das Aufstellen von Zelten, das freie Biwakieren ... sind grundsätzlich verboten. Ebenso ist jedes Entzünden offenen Feuers ... streng untersagt. Private Kameradrohnen dürfen in der Kernzone nicht gestartet werden',
            explain: {
              en: 'Paragraph (29) covers all three bans in heading b: camping/tents, open fires (even gas stoves), and private camera drones. Heading h traps readers who spot the word “Parkplätzen”.',
              ne: 'अनुच्छेद (29) मा टेन्ट गाड्ने, आगो बाल्ने र निजी ड्रोन उडाउने तीनै निषेध समेटिएको छ, जुन शीर्षक b हो। शीर्षक h “पार्किङ” शब्द देखेर झुक्याउने जाल हो।',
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
            answer: 'e',
            trapTag: {
              de: 'Gesamt-Thema-Abdeckung',
              en: 'Two-part section coverage match',
              ne: 'दुवै खण्ड समेट्ने पूर्ण शीर्षक',
            },
            evidence: 'mit mehr als fünfzehn Teilnehmenden sind verpflichtet, ihre geplante Route spätestens sieben Tage vor dem Besuch online bei der Nationalpark-Leitstelle anzumelden ... Das Fahren mit Fahrrädern und E-Bikes ist ausschließlich auf den mit grünen Fahrradsymbolen gekennzeichneten Forstwegen zulässig',
            explain: {
              en: 'Paragraph (30) regulates both advance online registration for groups over 15 people and rules for bicycles/e-bikes on marked forest roads — matching heading e completely.',
              ne: 'अनुच्छेद (30) ले १५ जनाभन्दा ठूला समूहको अनलाइन दर्ता र साइकल/इ-बाइक चलाउने नियम दुवै समेटेको छ, जुन शीर्षक e सँग ठ्याक्कै मिल्छ।',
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
          'Sie schreiben einen Forumsbeitrag für ein Reise- und Gesellschaftsportal zum Thema „Massentourismus begrenzen – helfen Eintrittsgebühren für historische Innenstädte?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zu Eintrittsgebühren für historische Innenstädte.',
            en: 'State your own opinion on entrance fees for historic city centers.',
            ne: 'ऐतिहासिक सहरको केन्द्रमा प्रवेश शुल्क लगाउने विषयमा आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum manche Städte unter extremem Massentourismus leiden.',
            en: 'Give reasons why some cities suffer from extreme mass tourism.',
            ne: 'केही सहरमा अत्यधिक भीडभाड र मास टुरिजम बढ्नुका कारणहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie weitere Möglichkeiten, Besucherströme nachhaltiger zu steuern.',
            en: 'Name other ways to manage visitor flows more sustainably.',
            ne: 'पर्यटकको भीडलाई अझ दिगो तरिकाले व्यवस्थापन गर्ने अरू उपायहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser anderen Möglichkeiten.',
            en: 'Explain the advantages of those alternative approaches.',
            ne: 'ती अरू उपायका फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 bullets developed with concrete causes, steering alternatives, and clear benefits. Under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस कारण, वैकल्पिक उपाय र फाइदासहित लेखिनुपर्छ। ७५ शब्दभन्दा कम भए सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clear 4-paragraph essay flow with natural B2 connectors (“Angesichts …”, “Einerseits … andererseits”, “Statt … deshalb”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेद र “Angesichts …”, “Einerseits … andererseits”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate verb-final order in subordinate clauses (“dass”, “wodurch”, “während”), solid case endings, and clean infinitive clauses (“ohne … zu”).',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र “ohne … zu” जस्ता वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B2 tourism vocabulary (“Besucherlenkung”, “Zeitfenster-Buchungen”, “Denkmalpflege”, “Lebensqualität der Bewohner”) instead of repeating “gut / voll / Leute”.',
            ne: '“gut / voll / Leute” नदोहोर्‍याई “Besucherlenkung”, “Zeitfenster-Buchungen”, “Lebensqualität” जस्ता सटीक B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `Angesichts völlig überlasteter Altstädte halte ich Eintrittsgebühren für Tagesgäste höchstens als begleitende Maßnahme für sinnvoll, nicht aber als alleinige Lösung. Zwar spülen solche Abgaben dringend benötigte Mittel für Straßenreinigung und Denkmalpflege in die Stadtkasse, doch ein kleiner Betrag von fünf oder acht Euro hält kaum jemanden von einem Ausflug ab.

Dass manche historische Städte unter extremem Massentourismus leiden, hat vor allem zwei Ursachen. Einerseits ermöglichen günstige Wochenendflüge und große Kreuzfahrtschiffe immer mehr kurze Städtetrips; andererseits lenken virale Fotos in sozialen Netzwerken zehntausende Reisende zur selben Zeit in wenige berühmte Gassen, wodurch Mieten steigen und Einheimische verdrängt werden.

Statt bloßer Eintrittsschranken sollten Kommunen deshalb wirksamere Wege der Besucherlenkung kombinieren. Dazu zählen verbindliche Zeitfenster-Buchungen für Hauptsehenswürdigkeiten, strenge Obergrenzen für Reisebusse und kommerzielle Ferienwohnungen sowie gezielte Werbung und günstige Regionalzüge in sehenswerte, aber bislang ruhigere Nachbarstädte.

Der große Vorteil dieser Maßnahmen liegt darin, dass sie die Besucherströme räumlich und zeitlich entzerren, ohne historische Plätze in bezahlte Freizeitparks zu verwandeln. Gleichzeitig profitieren kleine Betriebe im Umland wirtschaftlich, während die Lebensqualität der Bewohner im Zentrum geschützt bleibt. Zusammenfassend ist eine kluge Lenkung deutlich nachhaltiger als pauschale Eintrittsgebühren.`,
          marks: [
            ['halte ich Eintrittsgebühren für Tagesgäste höchstens als begleitende Maßnahme für sinnvoll, nicht aber als alleinige Lösung', 'answer'],
            ['Zwar spülen solche Abgaben dringend benötigte Mittel für Straßenreinigung und Denkmalpflege in die Stadtkasse', 'clue'],
            ['Einerseits ermöglichen günstige Wochenendflüge und große Kreuzfahrtschiffe immer mehr kurze Städtetrips', 'answer'],
            ['andererseits lenken virale Fotos in sozialen Netzwerken zehntausende Reisende zur selben Zeit in wenige berühmte Gassen', 'answer'],
            ['Statt bloßer Eintrittsschranken sollten Kommunen deshalb wirksamere Wege der Besucherlenkung kombinieren', 'clue'],
            ['verbindliche Zeitfenster-Buchungen für Hauptsehenswürdigkeiten, strenge Obergrenzen für Reisebusse und kommerzielle Ferienwohnungen', 'answer'],
            ['dass sie die Besucherströme räumlich und zeitlich entzerren, ohne historische Plätze in bezahlte Freizeitparks zu verwandeln', 'answer'],
            ['Zusammenfassend ist eine kluge Lenkung deutlich nachhaltiger als pauschale Eintrittsgebühren', 'clue'],
          ],
          why: {
            en: '182 words. Dedicates one balanced paragraph to each of the 4 bullets, pairs varied B2 connectors (“Angesichts …”, “Zwar … doch”, “Einerseits … andererseits”, “Zusammenfassend”) with sharp topic vocabulary (“Denkmalpflege”, “Besucherlenkung”, “entzerren”), and finishes with a clear takeaway.',
            ne: '१८२ शब्द। चारै बुँदालाई एक-एक सन्तुलित अनुच्छेद दिइएको छ, “Zwar … doch”, “Einerseits … andererseits” र “Zusammenfassend” जस्ता B2 संयोजक अनि सटीक पर्यटन शब्दावलीको प्रयोगले लेखलाई उत्कृष्ट बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde, dass Eintrittsgebühren für historische Städte nicht so gut sind. Touristen bringen viel Geld in die Stadt und sollten einfach frei spazieren gehen können, ohne immer ein Ticket zu kaufen.

Viele Städte sind im Sommer zu voll, weil heute jeder billig fliegen kann und alle Leute die gleichen bekannten Gebäude fotografieren wollen. Dann gibt es überall viel Müll und lange Schlangen.

Die Städte könnten auch andere Sachen machen. Zum Beispiel könnten sie mehr Busse fahren lassen oder Touristen sagen, dass sie lieber im Winter kommen sollen. Das ist gut, weil es dann weniger Stress gibt.`,
          marks: [
            ['nicht so gut sind', 'trap'],
            ['weil heute jeder billig fliegen kann und alle Leute die gleichen bekannten Gebäude fotografieren wollen', 'clue'],
            ['andere Sachen machen', 'trap'],
            ['Das ist gut, weil es dann weniger Stress gibt', 'trap'],
          ],
          why: {
            en: 'Only 96 words (far below the 150-word B2 requirement), repeats simple A2/B1 phrasing (“nicht so gut”, “Leute”, “Sachen”, “Das ist gut”), leaves bullets 3 and 4 underdeveloped, and relies heavily on basic “weil”-clauses.',
            ne: 'जम्मा ९६ शब्द मात्र छ (१५० को B2 लक्ष्यभन्दा धेरै कम), “gut / Leute / Sachen” दोहोरिएको छ, बुँदा ३ र ४ सतही छन्, र वाक्य बनावट सामान्य B1 तहमा सीमित छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Map 4 paragraphs', ne: '१. ४ अनुच्छेदको खाका बनाउनुहोस्' },
            en: 'Plan ~40–45 words per bullet before drafting so you reach 165–185 words naturally while covering every required point.',
            ne: 'लेख्नुअघि हरेक बुँदालाई ~४०–४५ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १६५–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Upgrade linkers', ne: '२. B2 संयोजक चलाउनुहोस्' },
            en: 'Replace repetitive “weil / und / aber” strings with “Zwar … doch”, “Einerseits … andererseits”, “wodurch”, and “Zusammenfassend”.',
            ne: 'एउटै “weil / und / aber” नदोहोर्‍याई “Zwar … doch”, “Einerseits … andererseits”, “wodurch” र “Zusammenfassend” प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Final 5-min check', ne: '३. अन्तिम ५ मिनेट जाँच्नुहोस्' },
            en: 'Verify your total word count (>150), check verb-final placement in subordinate clauses, and review noun capitalization.',
            ne: 'अन्तिम ५ मिनेटमा कुल शब्द संख्या (>१५०), सहायक वाक्यको अन्तिम क्रिया र नामको ठूलो अक्षर जाँच्नुहोस्।',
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
          'Sie haben beim Reiseveranstalter „Alpenpfad Reisen GmbH“ eine einwöchige, ausdrücklich als „nachhaltige Bahn- und Wanderreise“ beworbene Gruppenreise (Buchungsnummer AP-4821) gebucht und bezahlt. Vor Ort gab es jedoch erhebliche Abweichungen: Statt der zugesicherten regionalen Bahn- und Elektrobus-Transfers wurde Ihre Gruppe täglich mit älteren Reisebussen gefahren, die gebuchte Kleingruppe von höchstens zwölf Personen umfasste achtundzwanzig Teilnehmende, und zwei angekündigte geführte Naturwanderungen fielen ersatzlos aus. Schreiben Sie eine formelle Beschwerde-E-Mail an Ihre Ansprechpartnerin, Frau Sabine Hartmann. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um eine angemessene Teilrückerstattung und nennen Sie eine konkrete Frist für eine Rückmeldung.',
            en: 'Politely request a fair partial refund and set a concrete reply deadline. (Scrambled — put this 3rd, right after describing the issues!)',
            ne: 'उचित आंशिक रकम फिर्ताको शिष्ट अनुरोध गर्दै जवाफको ठोस म्याद लेख्नुहोस्। (क्रम नमिलेको कार्ड — समस्या बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Beenden Sie Ihre Nachricht mit der Hoffnung auf eine konstruktive Lösung und einer formellen Grußformel.',
            en: 'Close by expressing hope for a constructive solution plus a formal sign-off. (Put this 4th, at the very end!)',
            ne: 'सकारात्मक समाधानको आशा र औपचारिक बिदाइबाट इमेल टुंग्याउनुहोस्। (अन्तिम चौथोमा राख्नुहोस्!)',
          },
          {
            de: 'Schildern Sie sachlich die konkreten Abweichungen von der Reisebeschreibung vor Ort.',
            en: 'Objectively describe the concrete deviations from the trip description on site. (Put this 2nd, right after the occasion!)',
            ne: 'यात्राको क्रममा वाचाभन्दा फरक भएका ठोस समस्याहरू स्पष्ट लेख्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht sowie den Namen, das Datum und die Buchungsnummer Ihrer Reise.',
            en: 'State why you are writing plus the trip name, dates, and booking number. (Put this 1st, right after the greeting!)',
            ne: 'इमेल लेख्नुको कारण, यात्राको नाम, मिति र बुकिङ नम्बर खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled cards addressed with exact booking reference, specific deviations, fair refund request, and deadline. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (बुकिङ विवरण, ठोस गल्ती, रकम फिर्ता अनुरोध र म्याद, शिष्ट बिदाइ) पूरा हुनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Logically reordered formal complaint (Betreff → Anrede → Anlass → Mängel → Bitte um Teilrückerstattung & Frist → konstruktiver Abschluss → Grußformel).',
            ne: 'छरिएका कार्डलाई औपचारिक उजुरीको सही क्रममा मिलाउने (Betreff → कारण → समस्या → फिर्ता अनुरोध → शिष्ट अन्त्य)।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, diplomatic Konjunktiv II (“möchte … bitten”, “wäre dankbar”), and lowercase first word after the greeting comma.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, शिष्ट Konjunktiv II र सम्बोधनको अल्पविरामपछि सानो अक्षर।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Polite formal complaint vocabulary (“erhebliche Abweichungen”, “ersatzlos ausfallen”, “angemessene Teilrückerstattung”, “kulante Lösung”).',
            ne: 'औपचारिक उजुरीका शब्द (“erhebliche Abweichungen”, “ersatzlos ausfallen”, “angemessene Teilrückerstattung”, “kulante Lösung”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Beschwerde wegen Abweichungen bei der Gruppenreise „Nachhaltige Alpen“ (Buchungsnummer AP-4821)

Sehr geehrte Frau Hartmann,

ich wende mich heute wegen der einwöchigen Gruppenreise „Nachhaltige Alpen“ (Buchungsnummer AP-4821) an Sie, an der ich vom zwölften bis zum achtzehnten Mai teilgenommen habe. Leider entsprach der Ablauf vor Ort in mehreren wesentlichen Punkten nicht Ihrer Ausschreibung.

Statt der zugesicherten regionalen Bahn- und Elektrobus-Transfers wurde unsere Gruppe täglich mit älteren Reisebussen befördert. Zudem umfasste die ausdrücklich als Kleingruppe bis zwölf Personen beworbene Reise achtundzwanzig Teilnehmende, und zwei angekündigte geführte Naturwanderungen fielen ersatzlos aus.

Angesichts dieser erheblichen Abweichungen möchte ich Sie höflich um eine angemessene Teilrückerstattung von zwanzig Prozent des Reisepreises bitten. Für eine schriftliche Rückmeldung bis zum zehnten Juni wäre ich Ihnen sehr dankbar.

Ich hoffe auf eine konstruktive und kulante Lösung.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Beschwerde wegen Abweichungen bei der Gruppenreise „Nachhaltige Alpen“ (Buchungsnummer AP-4821)', 'clue'],
            ['ich wende mich heute wegen der einwöchigen Gruppenreise „Nachhaltige Alpen“ (Buchungsnummer AP-4821) an Sie', 'answer'],
            ['Statt der zugesicherten regionalen Bahn- und Elektrobus-Transfers wurde unsere Gruppe täglich mit älteren Reisebussen befördert', 'answer'],
            ['zwei angekündigte geführte Naturwanderungen fielen ersatzlos aus', 'clue'],
            ['möchte ich Sie höflich um eine angemessene Teilrückerstattung von zwanzig Prozent des Reisepreises bitten', 'answer'],
            ['Für eine schriftliche Rückmeldung bis zum zehnten Juni wäre ich Ihnen sehr dankbar', 'clue'],
            ['Ich hoffe auf eine konstruktive und kulante Lösung', 'answer'],
          ],
          why: {
            en: '133 words. Reorders the 4 scrambled cards smoothly (Card 4 → Card 3 → Card 1 → Card 2), includes a clear Betreff and booking reference, stays firm yet diplomatic with Konjunktiv II (“möchte … bitten”, “wäre dankbar”), and states a clear 20% refund figure and concrete response date.',
            ne: '१३३ शब्द। छरिएका ४ कार्डलाई सही क्रममा (४ → ३ → १ → २) मिलाइएको छ, स्पष्ट Betreff र बुकिङ नम्बर छ, शिष्ट Konjunktiv II प्रयोग गर्दै २०% आंशिक फिर्ता र ठोस जवाफ मिति तोकिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Hartmann,

Sie müssen mir sofort die Hälfte vom Reisepreis zurückzahlen und mir bis morgen antworten. Ich hoffe auf eine gute Lösung und sende viele Grüße. Bei der Reise im Mai war nämlich alles schlecht: Die Gruppe war viel zu groß, der Bus war alt und zwei Wanderungen gab es nicht. Ich schreibe wegen meiner Wanderreise bei Ihrer Firma.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Hartmann', 'trap'],
            ['Sie müssen mir sofort die Hälfte vom Reisepreis zurückzahlen', 'trap'],
            ['Ich hoffe auf eine gute Lösung und sende viele Grüße', 'trap'],
            ['Ich schreibe wegen meiner Wanderreise bei Ihrer Firma', 'clue'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 63 words (close to the 50-word zero-point cutoff). Blindly copies the scrambled card order (demanding money and saying goodbye before explaining which trip), omits Betreff and booking number, uses casual “Hallo / Viele Grüße”, and sounds aggressive (“Sie müssen mir sofort …”).',
            ne: 'जम्मा ६३ शब्द (५० को शून्य-अंक सीमाको नजिक)। छरिएकै क्रममा लेख्दा यात्रा कुन हो नबताउँदै पैसा मागिएको र बिदाइ गरिएको छ, Betreff र बुकिङ नम्बर छुटेको छ, र “Hallo / Sie müssen sofort” अत्यन्तै अभद्र सुनिन्छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Unscramble before writing', ne: '१. लेख्नुअघि कार्ड क्रम मिलाउनुहोस्' },
            en: 'Number the 4 cards logically first: 1 Occasion & booking ref → 2 Objective facts → 3 Polite refund request & deadline → 4 Courteous closing.',
            ne: 'सुरुमै ४ कार्डको तर्कसंगत क्रम लेख्नुहोस्: १ विषय र बुकिङ नम्बर → २ ठोस समस्या → ३ शिष्ट रकम फिर्ता अनुरोध र म्याद → ४ भद्र अन्त्य।',
          },
          {
            label: { en: '2. Stay firm yet polite', ne: '२. कडा होइन, शिष्ट र स्पष्ट हुनुहोस्' },
            en: 'Even in a complaint, Goethe B2 rewards calm, diplomatic tone (“möchte ich Sie höflich bitten”, “wäre ich Ihnen sehr dankbar”) over angry demands.',
            ne: 'उजुरी इमेलमा पनि रिसाहा आदेशभन्दा शान्त र शिष्ट Konjunktiv II भाषा (“möchte ich Sie höflich bitten”) प्रयोग गर्दा पूरा अंक आउँछ।',
          },
          {
            label: { en: '3. Check formal frame', ne: '३. औपचारिक ढाँचा जाँच्नुहोस्' },
            en: 'Include “Betreff:” with booking number, “Sehr geehrte Frau …,” (lowercase next word), and “Mit freundlichen Grüßen” + full name.',
            ne: 'बुकिङ नम्बरसहित “Betreff:”, “Sehr geehrte Frau …,” (पछि सानो अक्षर) र “Mit freundlichen Grüßen” + पूरा नाम अनिवार्य राख्नुहोस्।',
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
          'Halten Sie einen klar gegliederten Kurzvortrag (ca. 4 Minuten) zum gewählten Thema. Beschreiben Sie verschiedene Urlaubsformen, stellen Sie eine Option genauer dar, wägen Sie Vor- und Nachteile ab und beantworten Sie anschließend Rückfragen Ihres Gesprächspartners sowie der Prüfenden.',
        promptTitle: 'Thema: Urlaubsformen im Vergleich – Pauschalreise, Wanderurlaub im eigenen Land, Städtereise oder Workation?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und vergleichen Sie mehrere beliebte Urlaubsformen von heute.',
            cue: 'Pauschalreise · Städtereise · Workation · Wanderurlaub im eigenen Land',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Urlaubsformen ausführlicher (Anreise, Unterkunft, Tagesablauf und Atmosphäre).',
            cue: 'Fokus: Wanderurlaub im eigenen Land mit Regionalbahn',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Stärken und Grenzen dieser Urlaubsform sachlich gegeneinander ab.',
            cue: 'Einerseits (Erholung, Klimaschutz, Region) … andererseits (Wetterrisiko, weniger Auslandskultur)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Partner- und Prüferfragen.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Was machst du denn bei einem Wanderurlaub in Deutschland, wenn es drei Tage am Stück in Strömen regnet?',
            en: 'Thanks for your vivid talk! What do you do during a hiking vacation in Germany if it pours with rain for three days straight?',
            ne: 'तपाईंको रोचक प्रस्तुतिको लागि धन्यवाद! जर्मनीमा हाइकिङ बिदामा तीन दिन लगातार झरी पर्‍यो भने के गर्नुहुन्छ नि?',
          },
          {
            speaker: 'Prüferin (Frau Becker)',
            gender: 'female',
            de: 'Haben Sie den Eindruck, dass junge Erwachsene ihre Reiseziele heute stärker nach beeindruckenden Fotos für soziale Medien als nach echter Erholung auswählen?',
            en: 'Do you get the impression that young adults today pick travel destinations more for impressive social-media photos than for real relaxation?',
            ne: 'तपाईंलाई आजभोलिका युवाले वास्तविक आरामभन्दा सोसल मिडियाको आकर्षक फोटो हेरेर घुम्ने ठाउँ छान्छन् जस्तो लाग्छ?',
          },
          {
            speaker: 'Prüfer (Herr Sommer)',
            gender: 'male',
            de: 'Wie lässt sich ein Wanderurlaub auf dem Land eigentlich bezahlbar organisieren, wenn man kein eigenes Auto besitzt?',
            en: 'How can someone actually organize an affordable countryside hiking holiday if they do not own a car?',
            ne: 'आफ्नै कार नभएका मान्छेले ग्रामीण भेगमा सस्तो र सजिलो हाइकिङ बिदा कसरी योजना बनाउन सक्छन्?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute verschiedene Urlaubsformen miteinander vergleichen. Wer heute eine Auszeit plant, wählt meistens zwischen vier großen Richtungen: der bequem organisierten Pauschalreise am Meer, einer kulturell dichten Städtereise, einer modernen Workation mit Laptop im Ausland oder einem ruhigen Wanderurlaub im eigenen Land. Jede dieser Formen erfüllt ganz unterschiedliche Bedürfnisse nach Erholung, Abenteuer oder Flexibilität.',
            marks: [
              ['In meinem Vortrag möchte ich heute verschiedene Urlaubsformen miteinander vergleichen', 'clue'],
              ['der bequem organisierten Pauschalreise am Meer, einer kulturell dichten Städtereise, einer modernen Workation mit Laptop im Ausland oder einem ruhigen Wanderurlaub im eigenen Land', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich den Wanderurlaub im eigenen Land, weil ich selbst vor Kurzem eine wunderbare Woche in der Sächsischen Schweiz verbracht habe. Besonders gefallen hat mir die unkomplizierte Anreise mit dem Regionalzug direkt bis ins Elbtal. Statt in einer großen Hotelanlage übernachtet man in kleinen familiären Pensionen, bricht morgens nach dem Frühstück zu abwechslungsreichen Tagestouren auf und kehrt abends in gemütliche Gasthöfe mit regionaler Küche ein.',
            marks: [
              ['Genauer vorstellen möchte ich den Wanderurlaub im eigenen Land', 'clue'],
              ['die unkomplizierte Anreise mit dem Regionalzug', 'answer'],
              ['in kleinen familiären Pensionen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Urlaubsform. Ein klarer Vorteil liegt in der kurzen, klimafreundlichen Anreise ohne Flughafenstress; außerdem erholt man sich durch Bewegung an der frischen Luft nachhaltig vom Bildschirmalltag und stärkt gleichzeitig kleine Betriebe im ländlichen Raum. Auf der anderen Seite bleibt man in Mitteleuropa stark vom wechselhaften Wetter abhängig, und wer gezielt fremde Sprachen oder ganz andere Kulturen erleben möchte, vermisst im Inland manchmal den großen Horizont einer Fernreise. Zusammenfassend ist der Wanderurlaub im eigenen Land eine wunderbare, entschleunigte Alternative zum Massentourismus. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Urlaubsform', 'clue'],
              ['in der kurzen, klimafreundlichen Anreise ohne Flughafenstress', 'answer'],
              ['bleibt man in Mitteleuropa stark vom wechselhaften Wetter abhängig', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Was machst du denn bei einem Wanderurlaub in Deutschland, wenn es drei Tage am Stück in Strömen regnet?',
            marks: [
              ['drei Tage am Stück in Strömen regnet', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr berechtigte Frage, Lukas – das habe ich im Mittelgebirge selbst schon erlebt! Neben guter Regenkleidung für kürzere Waldspaziergänge wähle ich meine Unterkunft bewusst in der Nähe kleiner historischer Orte mit guten Regionalbus-Verbindungen. So kann ich bei Dauerregen spontan ein kleines Heimatmuseum, eine Therme oder ein gemütliches Café besuchen und trotzdem entspannt abschalten.',
            marks: [
              ['Das ist eine sehr berechtigte Frage', 'clue'],
              ['wähle ich meine Unterkunft bewusst in der Nähe kleiner historischer Orte mit guten Regionalbus-Verbindungen', 'answer'],
              ['spontan ein kleines Heimatmuseum, eine Therme oder ein gemütliches Café besuchen', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Becker)',
            gender: 'female',
            de: 'Haben Sie den Eindruck, dass junge Erwachsene ihre Reiseziele heute stärker nach beeindruckenden Fotos für soziale Medien als nach echter Erholung auswählen?',
            marks: [
              ['beeindruckenden Fotos für soziale Medien', 'clue'],
              ['echter Erholung', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Ich beobachte tatsächlich beide Strömungen nebeneinander. Einerseits beeinflussen kurze Reisevideos viele junge Menschen enorm stark, sodass plötzlich alle vor demselben bekannten Aussichtspunkt Schlange stehen. Andererseits bemerke ich gerade in meinem Freundeskreis eine wachsende Gegenbewegung: Viele sind vom ständigen Online-Vergleich erschöpft und suchen bewusst stille Naturorte, an denen das Handy einfach mal im Rucksack bleibt.',
            marks: [
              ['beobachte tatsächlich beide Strömungen nebeneinander', 'answer'],
              ['beeinflussen kurze Reisevideos viele junge Menschen enorm stark', 'clue'],
              ['suchen bewusst stille Naturorte, an denen das Handy einfach mal im Rucksack bleibt', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Write only concise keywords during your 15-minute prep so you deliver a natural spoken talk rather than reading a script. Use clear transition signposts (“Genauer vorstellen möchte ich …”, “Kommen wir nun zu den Vor- und Nachteilen …”) and answer both partner and examiner questions with nuanced real-world examples.',
          ne: '१५ मिनेटको तयारीमा छोटा मुख्य शब्द मात्र टिप्नुहोस् ताकि कागज हेरेर नपढी स्वाभाविक बोल्न सकियोस्। हरेक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी अनि परीक्षक दुवैका प्रश्नमा व्यावहारिक उदाहरणसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Take 8 minutes to jot 4 keyword blocks for Teil 1 and keep 7 minutes ready to plan your stance, counterpoints, and compromise for Teil 2.',
            ne: 'भाग १ का ४ बुँदाका मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस र सम्झौताको तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost every move', ne: '२. हरेक खण्ड स्पष्ट जोड्नुहोस्' },
            en: 'Announce each transition aloud so examiners can follow your structure effortlessly and award top marks for Cohesion.',
            ne: 'प्रत्येक खण्ड परिवर्तन स्पष्ट संकेत शब्दले जोड्नुहोस् ताकि परीक्षकले सजिलै संरचना बुझेर पूरा अंक दिऊन्।',
          },
          {
            label: { en: '3. Answer Q&A with balance', ne: '३. प्रश्नोत्तर सन्तुलित बनाउनुहोस्' },
            en: 'Acknowledge the question warmly (“Das ist eine sehr berechtigte Frage …”) and respond in 2–3 clear sentences with concrete examples.',
            ne: 'प्रश्नलाई सहजै स्वीकारेर (“Das ist eine sehr berechtigte Frage …”) ठोस उदाहरणसहित २–३ स्पष्ट वाक्यमा उत्तर दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollten Kurzstreckenflüge innerhalb Deutschlands komplett abgeschafft werden, sobald schnelle Bahnverbindungen bestehen?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob Sie die Abschaffung innerdeutscher Kurzstreckenflüge bei guten Bahnverbindungen befürworten oder ablehnen.',
            cue: 'Ich spreche mich klar dafür aus … / Ein pauschales Verbot sehe ich kritisch …',
          },
          {
            head: '2. Klimaschutz & Effizienz (Pro)',
            prompt: 'Hohe Emissionen auf kurzen Strecken · direkte Stadtzentrum-zu-Zentrum-Verbindungen · produktive Arbeitszeit im Schnellzug.',
            cue: 'Klimabilanz · Innenstadt-Anbindung · Entspannung',
          },
          {
            head: '3. Zuverlässigkeit & Umsteigeflüge (Kontra)',
            prompt: 'Häufige Bahnverspätungen · verpasste internationale Anschlussflüge · hohe kurzfristige Ticketpreise · Randregionen ohne ICE.',
            cue: 'Pünktlichkeit · Drehkreuze · Preisgestaltung',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Bedenken Ihres Partners auf und einigen Sie sich in der letzten Minute auf eine praktikable Übergangsregelung.',
            cue: 'Wie wäre folgender Kompromiss …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Klimaschutz ist natürlich wichtig, aber schau dir doch mal die Pünktlichkeit der Fernzüge an! Wenn ich morgens einen wichtigen Termin oder einen Langstreckenflug in Frankfurt erwischen muss, ist mir die Bahn ehrlich gesagt oft zu riskant.',
            en: 'Climate protection is obviously important, but look at long-distance train punctuality! If I have to catch an important morning meeting or a long-haul flight in Frankfurt, the train honestly feels too risky.',
            ne: 'वातावरण संरक्षण त जरुरी हो, तर लामो दूरीका रेलको समयपालना हेर्नुहोस् न! बिहानको जरुरी बैठक वा फ्र्यांकफर्टको लामो उडान भेट्नुपर्दा रेल अलि जोखिमपूर्ण लाग्छ नि।',
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Und was ist mit den Preisen und kleineren Städten? Wer spontan bucht, zahlt für den Schnellzug manchmal doppelt so viel wie für einen Flug, und manche Regionen ohne direkten Hochgeschwindigkeitsanschluss brauchen sechs Stunden.',
            en: 'And what about prices and smaller cities? Anyone booking last minute sometimes pays twice as much for the high-speed train as for a flight, and some regions without direct fast rail take six hours.',
            ne: 'अनि भाडा र साना सहरको कुरा के त? अन्तिम समयमा टिकट काट्दा रेलको भाडा हवाइजहाजभन्दा दोब्बर पर्छ, र द्रुत रेल नपुगेका ठाउँबाट त छ घण्टा लाग्छ।',
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Wäre es nicht viel klüger, zuerst die Steuervorteile für Flugbenzin abzuschaffen und die Bahn zuverlässiger zu machen, sodass die Menschen ganz freiwillig umsteigen, statt ein starres Verbot zu erlassen?',
            en: 'Wouldn’t it be much smarter to end tax breaks on jet fuel first and make trains more reliable so people switch voluntarily instead of imposing a rigid ban?',
            ne: 'कडा प्रतिबन्ध लगाउनुको सट्टा पहिला हवाइ इन्धनको कर छुट हटाएर रेललाई भरपर्दो बनाए मान्छे आफैँ स्वेच्छाले रेलमा सर्दैनन् र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt mit unserer Streitfrage anfangen, Lukas. Ich spreche mich klar dafür aus, Kurzstreckenflüge innerhalb Deutschlands abzuschaffen, sobald eine direkte, schnelle Bahnverbindung besteht. Auf Strecken wie Frankfurt nach Köln oder München nach Nürnberg verbraucht ein Flugzeug pro Person ein Vielfaches an Energie, während man mit dem Zug ohne lange Sicherheitskontrollen direkt von Innenstadt zu Innenstadt reist und die Fahrt sogar zum Arbeiten nutzen kann.',
            marks: [
              ['Ich spreche mich klar dafür aus, Kurzstreckenflüge innerhalb Deutschlands abzuschaffen, sobald eine direkte, schnelle Bahnverbindung besteht', 'answer'],
              ['direkt von Innenstadt zu Innenstadt reist und die Fahrt sogar zum Arbeiten nutzen kann', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Das Umweltargument leuchtet mir absolut ein, aber ein komplettes Verbot halte ich momentan für verfrüht. Schau dir doch die aktuelle Pünktlichkeit der Fernzüge an: Wenn jemand morgens einen wichtigen Geschäftstermin hat oder in Frankfurt seinen internationalen Anschlussflug nach Übersee erwischen muss, ist die Angst vor einem ausgefallenen Zug einfach riesig.',
            marks: [
              ['Das Umweltargument leuchtet mir absolut ein, aber', 'clue'],
              ['die Angst vor einem ausgefallenen Zug einfach riesig', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du eine echte Schwachstelle an – verlässliche Züge sind natürlich die Grundvoraussetzung. Allerdings fallen auch Flüge wegen Wetter oder Personalmangel regelmäßig aus, und gerade bei einer klaren Verlagerung von Millionen Fluggästen auf die Schiene steigt der politische Druck, marode Strecken endlich schneller zu sanieren. Auf sehr kurzen Routen unter vier Stunden Bahnzeit stehen Aufwand und Klimaschaden eines Fluges in keinem gesunden Verhältnis mehr.',
            marks: [
              ['Da sprichst du eine echte Schwachstelle an', 'clue'],
              ['steigt der politische Druck, marode Strecken endlich schneller zu sanieren', 'answer'],
              ['unter vier Stunden Bahnzeit stehen Aufwand und Klimaschaden eines Fluges in keinem gesunden Verhältnis mehr', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Bei echten Kurzstrecken wie Stuttgart nach Frankfurt stimmt das sicher. Trotzdem dürfen wir nicht vergessen, dass spontane Bahntickets oft deutlich teurer sind als frühe Flugangebote und dass Städte abseits der schnellen Hauptachsen sonst stark benachteiligt wären. Wären höhere Steuern auf Flugkerosin und günstigere Bahntarife nicht wirksamer als ein hartes Verbot?',
            marks: [
              ['Bei echten Kurzstrecken wie Stuttgart nach Frankfurt stimmt das sicher', 'clue'],
              ['spontane Bahntickets oft deutlich teurer sind', 'trap'],
              ['höhere Steuern auf Flugkerosin und günstigere Bahntarife', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Diesen Vorschlag finde ich sehr überzeugend, denn faire Preise und gute Anbindungen für kleinere Regionen sind unverzichtbar. Wie wäre folgender Stufen-Kompromiss: Auf reinen Direktstrecken, die der Schnellzug verlässlich in unter vier Stunden schafft, ersetzen wir Inlandsflüge verbindlich durch die Bahn. Für internationale Umsteigeflüge führen wir geschützte Kombi-Tickets mit Gepäckaufgabe am Bahnhof und automatischer Umbuchungsgarantie ein, und gleichzeitig fließen zusätzliche Abgaben auf verbleibende Flüge direkt in bezahlbare Bahntickets und den Streckenausbau.',
            marks: [
              ['Diesen Vorschlag finde ich sehr überzeugend', 'clue'],
              ['Wie wäre folgender Stufen-Kompromiss', 'clue'],
              ['die der Schnellzug verlässlich in unter vier Stunden schafft, ersetzen wir Inlandsflüge verbindlich durch die Bahn', 'answer'],
              ['geschützte Kombi-Tickets mit Gepäckaufgabe am Bahnhof und automatischer Umbuchungsgarantie', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Mit diesem Stufenmodell bin ich komplett einverstanden! So schützen wir das Klima auf den wirklich überflüssigen Kurzstrecken, lassen Umsteigende und Randregionen nicht im Stich und schaffen endlich faire Preise auf der Schiene. Halten wir das als gemeinsames Ergebnis fest.',
            marks: [
              ['Mit diesem Stufenmodell bin ich komplett einverstanden', 'clue'],
              ['Halten wir das als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Goethe B2 awards top Interaction marks when you directly validate your partner’s last objection (“Da sprichst du eine echte Schwachstelle an …”, “Diesen Vorschlag finde ich sehr überzeugend …”) before countering and steering smoothly into a realistic stepped compromise.',
          ne: 'साथीको भर्खरैको आपत्तिलाई स्पष्ट स्वीकारेर (“Da sprichst du eine echte Schwachstelle an …”, “Diesen Vorschlag finde ich sehr überzeugend …”) आफ्नो तर्क राखे र अन्त्यमा व्यावहारिक चरणबद्ध सम्झौता निकाले B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both sides', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Write down 2 solid reasons for your stance, 2 likely counterarguments from your partner, and 1 realistic middle-ground solution during prep.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ बीचको समाधान टिप्नुहोस्।',
          },
          {
            label: { en: '2. Link every turn', ne: '२. हरेक पालो जोडेर बोल्नुहोस्' },
            en: 'Keep turns around 30–40 seconds, pick up your partner’s exact point first, and then add your own counterpoint.',
            ne: 'एक पालो ३०–४० सेकेन्ड मात्र राख्नुहोस्: पहिला साथीको कुरा बुझेको जनाउनुहोस् अनि आफ्नो तर्क जोड्नुहोस्।',
          },
          {
            label: { en: '3. Seal the compromise', ne: '३. स्पष्ट सम्झौतामा टुंग्याउनुहोस्' },
            en: 'Around minute 4, invite agreement with “Wie wäre folgender Stufen-Kompromiss …” so both speakers finish decisively.',
            ne: 'चौथो मिनेटतिर “Wie wäre folgender Stufen-Kompromiss …” भनेर साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_14
