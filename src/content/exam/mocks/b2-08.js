// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 08
// Theme: Medienkompetenz & Desinformation (Deepfakes & KI-Bilder, Lokaljournalismus in der Krise, Algorithmische Nachrichtenblasen, Altersgrenzen für Social Media, Redaktions-Richtlinien)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_08 = {
  id: 'b2-08',
  level: 'b2',
  title: 'Übungssatz 08 · Medienkompetenz & Desinformation',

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
            prompt: 'Die Faktencheck-Sprechstunde der Stadtbücherei richtet sich ausschließlich an ältere Bürgerinnen und Bürger.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Was sollen Besucherinnen und Besucher zur Beratung mitbringen?',
            options: [
              { key: 'a', label: 'a', text: 'Ein gedrucktes Nachschlagewerk von zu Hause.' },
              { key: 'b', label: 'b', text: 'Verdächtige Meldungen oder Weiterleitungen auf dem eigenen Handy.' },
              { key: 'c', label: 'c', text: 'Eine schriftliche Bestätigung ihres Internetanbieters.' },
            ],
            answer: 'b',
          },
        ],
        clips: [
          // --- TEXT 1 (Aufgaben 1–2) ---
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Tarek',
                gender: 'male',
                de: 'Sag mal, Hannah, hast du gestern Abend auch dieses kurze Video in unserer Nachbarschaftsgruppe gesehen? Angeblich kündigt unser Oberbürgermeister darin an, dass alle Straßenbahnlinien ab Montag für vier Wochen stillstehen.',
                marks: [
                  ['alle Straßenbahnlinien ab Montag für vier Wochen stillstehen', 'clue'],
                ],
              },
              {
                speaker: 'Hannah',
                gender: 'female',
                de: 'Oh ja, hör bloß auf! Ich bin zuerst total darauf hereingefallen und wollte mir heute Morgen fast schon ein teures Taxi zum Bahnhof bestellen. Die Stimme klang haargenau wie im Fernsehen, und erst als ich kurz auf der offiziellen Seite der Verkehrsbetriebe nachgeschaut habe, merkte ich, dass überhaupt keine Bauarbeiten geplant sind.',
                marks: [
                  ['Ich bin zuerst total darauf hereingefallen und wollte mir heute Morgen fast schon ein teures Taxi zum Bahnhof bestellen', 'answer'],
                  ['auf der offiziellen Seite der Verkehrsbetriebe nachgeschaut habe', 'clue'],
                ],
              },
              {
                speaker: 'Tarek',
                gender: 'male',
                de: 'Verrückt, wie täuschend echt solche Fälschungen mit künstlicher Intelligenz inzwischen wirken. In der Chatgruppe stand ja noch gar keine Warnmeldung darunter, und selbst die Frisur und das Sakko passten perfekt. Eindeutig entlarvt habe ich die Manipulation erst, als ich die offizielle Gegendarstellung der Verkehrsbetriebe las und im Hintergrund bemerkte, dass die Buchstaben auf dem Straßenschild völlig verzerrt waren.',
                marks: [
                  ['In der Chatgruppe stand ja noch gar keine Warnmeldung darunter', 'trap'],
                  ['selbst die Frisur und das Sakko passten perfekt', 'trap'],
                  ['als ich die offizielle Gegendarstellung der Verkehrsbetriebe las und im Hintergrund bemerkte, dass die Buchstaben auf dem Straßenschild völlig verzerrt waren', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Hannah erkannte sofort beim ersten Anschauen, dass das Video des Oberbürgermeisters gefälscht war.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Erst-später-bemerkt-Falle',
                  en: 'Realized-only-later trap',
                  ne: 'पछि मात्र थाहा पाएको जाल',
                },
                evidence: 'Ich bin zuerst total darauf hereingefallen und wollte mir heute Morgen fast schon ein teures Taxi zum Bahnhof bestellen.',
                explain: {
                  en: 'Hannah did not spot the fake right away — she fell for it completely at first and only discovered the truth after checking the official transit website.',
                  ne: 'Hannah ले सुरुमै नक्कली भिडियो चिनिनन् — उनी पहिला पूरै झुक्किएर ट्याक्सी बोलाउन लागेकी थिइन्, पछि यातायातको आधिकारिक साइट हेर्दा मात्र थाहा पाइन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Woran erkannte Tarek schließlich eindeutig, dass die Aufnahme manipuliert war?',
                options: [
                  { key: 'a', label: 'a', text: 'An der ungewohnten Frisur und Kleidung des Oberbürgermeisters.' },
                  { key: 'b', label: 'b', text: 'An der Gegendarstellung der Verkehrsbetriebe und verzerrter Schrift im Hintergrund.' },
                  { key: 'c', label: 'c', text: 'An einem automatischen Warnhinweis direkt unter dem Chat-Beitrag.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Hinweise-Falle',
                  en: 'Ruled-out clues trap',
                  ne: 'नकारिएका संकेतको जाल',
                },
                evidence: 'als ich die offizielle Gegendarstellung der Verkehrsbetriebe las und im Hintergrund bemerkte, dass die Buchstaben auf dem Straßenschild völlig verzerrt waren.',
                explain: {
                  en: 'Tarek explicitly notes there was no warning in the chat and the hair and jacket looked spot-on. The official denial plus garbled letters on the street sign gave the fake away.',
                  ne: 'च्याटमा कुनै चेतावनी थिएन र कपाल अनि कोट पनि मिलेकै थियो। यातायात कार्यालयको खण्डन र पछाडिको बोर्डका बिग्रिएका अक्षरबाट उनले फेक भएको पक्का गरे।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Kröger',
                gender: 'male',
                de: 'Guten Tag, Frau Yilmaz. Ich habe Ihren Brief zur Umstellung unserer Regionalzeitung bekommen und bin ehrlich gesagt ziemlich verunsichert. Heißt das, Sie stellen die gedruckte Ausgabe ab dem Herbst komplett ein?',
                marks: [
                  ['stellen die gedruckte Ausgabe ab dem Herbst komplett ein', 'trap'],
                ],
              },
              {
                speaker: 'Frau Yilmaz',
                gender: 'female',
                de: 'Nein, keine Sorge, Herr Kröger, ganz verschwindet das Papier nicht. Wegen der stark gestiegenen Zustellkosten liefern wir die gedruckte Zeitung ab Oktober künftig an drei festen Tagen in der Woche aus, nämlich montags, mittwochs und samstags. An allen sieben Tagen steht Ihnen zusätzlich unsere vollständige digitale Ausgabe bereits ab fünf Uhr morgens bereit.',
                marks: [
                  ['liefern wir die gedruckte Zeitung ab Oktober künftig an drei festen Tagen in der Woche aus, nämlich montags, mittwochs und samstags', 'answer'],
                  ['unsere vollständige digitale Ausgabe bereits ab fünf Uhr morgens bereit', 'clue'],
                ],
              },
              {
                speaker: 'Herr Kröger',
                gender: 'male',
                de: 'Eine tägliche Papierlieferung gegen Aufpreis gibt es also nicht mehr? Ich habe zwar ein Tablet von meinem Sohn zu Hause liegen, aber ich kenne mich mit diesen Apps überhaupt nicht aus.',
                marks: [
                  ['Eine tägliche Papierlieferung gegen Aufpreis', 'trap'],
                ],
              },
              {
                speaker: 'Frau Yilmaz',
                gender: 'female',
                de: 'Eine tägliche Drucklieferung können wir leider selbst gegen Aufpreis nicht mehr anbieten, und ein kostenloses Zweitgerät ist in unserem Tarif auch nicht vorgesehen. Dafür schenken wir Ihnen einen unverbindlichen Probemonat für das digitale Paket, und wenn Sie Ihr Tablet nächste Woche kurz in unsere Geschäftsstelle am Marktplatz mitbringen, richten meine Kolleginnen Ihnen die App ganz in Ruhe persönlich ein.',
                marks: [
                  ['Eine tägliche Drucklieferung können wir leider selbst gegen Aufpreis nicht mehr anbieten', 'trap'],
                  ['ein kostenloses Zweitgerät ist in unserem Tarif auch nicht vorgesehen', 'trap'],
                  ['schenken wir Ihnen einen unverbindlichen Probemonat für das digitale Paket, und wenn Sie Ihr Tablet nächste Woche kurz in unsere Geschäftsstelle am Marktplatz mitbringen, richten meine Kolleginnen Ihnen die App ganz in Ruhe persönlich ein', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Die gedruckte Regionalzeitung wird ab Oktober nur noch an drei Tagen pro Woche zugestellt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Detail-Genauigkeit (teilweise statt komplett)',
                  en: 'Partial-shift precision',
                  ne: 'आंशिक परिवर्तनको सही विवरण',
                },
                evidence: 'liefern wir die gedruckte Zeitung ab Oktober künftig an drei festen Tagen in der Woche aus, nämlich montags, mittwochs und samstags.',
                explain: {
                  en: 'Frau Yilmaz explains that print is not cancelled completely, but reduced to three fixed days a week (Monday, Wednesday, Saturday) starting in October.',
                  ne: 'Frau Yilmaz ले छापिएको पत्रिका पूरै बन्द नहुने तर अक्टोबरदेखि हप्ताको तीन दिन (सोमबार, बुधबार र शनिबार) मात्र आउने बताउँछिन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Welches Angebot macht Frau Yilmaz Herrn Kröger für den Einstieg in die digitale Ausgabe?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen kostenlosen Probemonat sowie persönliche Einrichtungshilfe vor Ort.' },
                  { key: 'b', label: 'b', text: 'Ein kostenloses Tablet bei Abschluss eines Zweijahresvertrags.' },
                  { key: 'c', label: 'c', text: 'Die fortgesetzte tägliche Papierlieferung gegen einen geringen Aufpreis.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte-Leistungen-Falle',
                  en: 'Declined-perks trap',
                  ne: 'अस्वीकार गरिएका सुविधाको जाल',
                },
                evidence: 'schenken wir Ihnen einen unverbindlichen Probemonat für das digitale Paket, und wenn Sie Ihr Tablet nächste Woche kurz in unsere Geschäftsstelle am Marktplatz mitbringen, richten meine Kolleginnen Ihnen die App ganz in Ruhe persönlich ein.',
                explain: {
                  en: 'She clearly rules out daily paid print delivery and free tablets, offering a free trial month plus personal in-office setup help on his existing tablet.',
                  ne: 'उनले अतिरिक्त पैसामा दैनिक पेपर र नि:शुल्क ट्याबलेट दुवै नपाइने भन्दै एक महिना नि:शुल्क ट्रायल र अफिसमै एप सेटअप गरिदिने प्रस्ताव राख्छिन्।',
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
                de: 'Seit einem Jahr betreibt der regionale Hörfunk eine eigene Prüfstelle für verdächtige Online-Meldungen. Unser Reporter Fabian Breuer hat das kleine Team besucht und erfahren, welche Themen dort wirklich auf dem Tisch landen.',
                marks: [
                  ['eigene Prüfstelle für verdächtige Online-Meldungen', 'clue'],
                ],
              },
              {
                speaker: 'Fabian Breuer',
                gender: 'male',
                de: 'Viele Hörerinnen und Hörer gehen zunächst davon aus, dass die Redaktion fast ausschließlich Reden aus dem Bundestag unter die Lupe nimmt. Tatsächlich machen bundespolitische Zitate kaum ein Fünftel der Arbeit aus: Den größten Teil bilden angebliche Produktrückrufe im Supermarkt, irreführende Gesundheitstipps und aus dem Zusammenhang gerissene Wetterfotos, die massenhaft in Familienchats kreisen.',
                marks: [
                  ['fast ausschließlich Reden aus dem Bundestag unter die Lupe nimmt', 'trap'],
                  ['Den größten Teil bilden angebliche Produktrückrufe im Supermarkt, irreführende Gesundheitstipps und aus dem Zusammenhang gerissene Wetterfotos', 'answer'],
                ],
              },
              {
                speaker: 'Fabian Breuer',
                gender: 'male',
                de: 'Über mangelnde Hinweise kann sich das Team wahrlich nicht beklagen – jeden Tag treffen über achtzig Zuschriften ein, und Fachbehörden antworten meist innerhalb weniger Stunden. Die größte Hürde liegt vielmehr in der Reichweite: Während ein schockierendes Gerücht binnen einer Stunde hunderttausendmal geteilt wird, erreicht die sachliche Richtigstellung am nächsten Tag oft nur einen Bruchteil dieses Publikums.',
                marks: [
                  ['Über mangelnde Hinweise kann sich das Team wahrlich nicht beklagen', 'trap'],
                  ['Fachbehörden antworten meist innerhalb weniger Stunden', 'trap'],
                  ['Während ein schockierendes Gerücht binnen einer Stunde hunderttausendmal geteilt wird, erreicht die sachliche Richtigstellung am nächsten Tag oft nur einen Bruchteil dieses Publikums', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Die Prüfstelle beschäftigt sich hauptsächlich mit politischen Reden aus dem Bundestag.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Erwartung-vs.-Realität-Falle',
                  en: 'Assumption-vs.-reality trap',
                  ne: 'अनुमान र वास्तविकता बीचको जाल',
                },
                evidence: 'Tatsächlich machen bundespolitische Zitate kaum ein Fünftel der Arbeit aus: Den größten Teil bilden angebliche Produktrückrufe im Supermarkt, irreführende Gesundheitstipps und aus dem Zusammenhang gerissene Wetterfotos',
                explain: {
                  en: 'Listeners merely assume the team focuses on parliament speeches. In reality, national politics is under a fifth of their work; everyday consumer, health, and weather hoaxes make up the bulk.',
                  ne: 'संसदका भाषण मात्र जाँचिन्छन् भन्ने त श्रोताको अनुमान मात्र हो। वास्तवमा सुपरमार्केटका हल्ला, स्वास्थ्यका गलत टिप्स र मौसमका पुराना फोटोको हिस्सा सबैभन्दा धेरै छ।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was erschwert die Arbeit der Faktencheck-Redaktion laut dem Bericht am stärksten?',
                options: [
                  { key: 'a', label: 'a', text: 'Es gehen zu wenige Hinweise aus dem Hörerkreis ein.' },
                  { key: 'b', label: 'b', text: 'Behörden verweigern in der Regel eine rasche Stellungnahme.' },
                  { key: 'c', label: 'c', text: 'Korrekturen erreichen im Netz viel weniger Menschen als das ursprüngliche Gerücht.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-facts trap',
                  ne: 'उल्टो तथ्यको जाल',
                },
                evidence: 'Während ein schockierendes Gerücht binnen einer Stunde hunderttausendmal geteilt wird, erreicht die sachliche Richtigstellung am nächsten Tag oft nur einen Bruchteil dieses Publikums.',
                explain: {
                  en: 'Over 80 tips arrive daily and agencies reply within hours, ruling out a and b. The real difficulty is that factual corrections reach only a fraction of the people who saw the viral hoax.',
                  ne: 'दिनमै ८० भन्दा बढी सूचना आउँछन् र निकायले पनि छिटै जवाफ दिन्छन्। मुख्य समस्या चाहिँ हल्ला लाखौँमा फैलिने तर त्यसको खण्डन थोरै मान्छेसम्म मात्र पुग्नु हो।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Lakshmi, seit wann liegen denn zwei verschiedene Wochenzeitungen auf unserem Küchentisch? Hast du deine Konten in den sozialen Netzwerken jetzt wirklich alle gelöscht?',
                marks: [
                  ['Konten in den sozialen Netzwerken jetzt wirklich alle gelöscht', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Ganz gelöscht habe ich sie nicht, Moritz – über manche Gruppen erfahre ich ja immer noch von Konzerten und Terminen an der Hochschule. Ich habe aber sämtliche automatischen Nachrichtenvorschläge abgeschaltet und lese am Wochenende bewusst zwei Zeitungen mit sehr unterschiedlicher politischer Richtung, damit ich nicht ständig in derselben digitalen Blase bleibe.',
                marks: [
                  ['Ganz gelöscht habe ich sie nicht', 'answer'],
                  ['lese am Wochenende bewusst zwei Zeitungen mit sehr unterschiedlicher politischer Richtung', 'clue'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Ehrlich gesagt finde ich die Idee richtig stark. Nicht etwa, weil unser Seminarleiter das für die nächste Klausur verlangt hätte – der hat damit gar nichts zu tun, und an dem kleinen Sportteil liegt es auch nicht. Mir ist letzte Woche beim Abendessen mit meinen Eltern plötzlich aufgefallen, dass ich die Gegenargumente zu einem wichtigen Gesetz gar nicht kannte, weil mein eigener Feed mir fast nur noch Beiträge zeigt, die meine eigene Ansicht bestätigen.',
                marks: [
                  ['weil unser Seminarleiter das für die nächste Klausur verlangt hätte – der hat damit gar nichts zu tun', 'trap'],
                  ['an dem kleinen Sportteil liegt es auch nicht', 'trap'],
                  ['weil mein eigener Feed mir fast nur noch Beiträge zeigt, die meine eigene Ansicht bestätigen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Lakshmi hat sämtliche Profile in den sozialen Netzwerken gelöscht.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Teilweise-vs.-Komplett-Falle',
                  en: 'Partial-vs.-total action trap',
                  ne: 'पूरै र आंशिक कदम छुट्याउने जाल',
                },
                evidence: 'Ganz gelöscht habe ich sie nicht, Moritz – über manche Gruppen erfahre ich ja immer noch von Konzerten und Terminen an der Hochschule.',
                explain: {
                  en: 'Lakshmi kept her accounts for concerts and campus events; she only switched off algorithmic news suggestions.',
                  ne: 'Lakshmi ले खाता पूरै डिलिट गरेकी छैनन् — कन्सर्ट र कलेजको सूचनाका लागि राखेकी छन्, खाली अटोमेटिक न्युज फिड मात्र बन्द गरेकी हुन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum überzeugt Moritz die Idee, gezielt Zeitungen mit unterschiedlichen Positionen zu lesen?',
                options: [
                  { key: 'a', label: 'a', text: 'Er merkte, dass sein eigener Feed überwiegend nur seine eigene Meinung widerspiegelt.' },
                  { key: 'b', label: 'b', text: 'Sein Seminarleiter hat dies als Pflichtlektüre für eine Klausur angekündigt.' },
                  { key: 'c', label: 'c', text: 'Er interessiert sich besonders für den ausführlichen Sportteil beider Blätter.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausgeschlossene-Motive-Falle',
                  en: 'Eliminated-motives trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Mir ist letzte Woche beim Abendessen mit meinen Eltern plötzlich aufgefallen, dass ich die Gegenargumente zu einem wichtigen Gesetz gar nicht kannte, weil mein eigener Feed mir fast nur noch Beiträge zeigt, die meine eigene Ansicht bestätigen.',
                explain: {
                  en: 'Moritz rules out exam reading and sports coverage; dinner with his parents made him realize his feed only echoed his own opinions.',
                  ne: 'परीक्षा र खेलकुद दुवै कारण होइनन्; आमाबाबुसँग कुरा गर्दा आफ्नै फिडले खाली आफ्नै विचार मिल्ने पोस्ट मात्र देखाउने गरेको महसुस गरे।',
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
                de: 'Zum Abschluss noch ein Hinweis für Familien mit Kindern in den Klassen sechs bis neun: Die Medienkoordinatorin Frau Doktor Sommer lädt am kommenden Donnerstagabend um neunzehn Uhr zu einem offenen Elternabend in die Aula der Gesamtschule ein.',
                marks: [
                  ['am kommenden Donnerstagabend um neunzehn Uhr zu einem offenen Elternabend in die Aula der Gesamtschule', 'answer'],
                ],
              },
              {
                speaker: 'Frau Doktor Sommer',
                gender: 'female',
                de: 'Vielen Dank für die Gelegenheit. Wir verzichten ganz bewusst auf eine Online-Übertragung, damit Mütter und Väter in der Aula offen über ihre Erfahrungen im Familienalltag sprechen können. Es geht uns ausdrücklich nicht darum, eine Petition für ein allgemeines Handyverbot im Ort zu unterschreiben, und erst recht nicht um Tipps, wie man heimlich die privaten Chats der Kinder überwacht.',
                marks: [
                  ['eine Petition für ein allgemeines Handyverbot im Ort zu unterschreiben', 'trap'],
                  ['wie man heimlich die privaten Chats der Kinder überwacht', 'trap'],
                ],
              },
              {
                speaker: 'Frau Doktor Sommer',
                gender: 'female',
                de: 'Viel wirksamer ist nach unserer Erfahrung ein gemeinsamer Schritt: Wir möchten an diesem Abend klassenweise verlässliche Absprachen zu Altersgrenzen und abendlichen Bildschirmzeiten erarbeiten. Wenn fast alle Familien einer Klasse an einem Strang ziehen, fällt der tägliche Streit zu Hause weg und kein Kind fühlt sich im Freundeskreis ausgeschlossen.',
                marks: [
                  ['Wir möchten an diesem Abend klassenweise verlässliche Absprachen zu Altersgrenzen und abendlichen Bildschirmzeiten erarbeiten', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Der Informationsabend für Eltern findet am Donnerstagabend in der Aula der Gesamtschule statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Ort-und-Zeit-Bestätigung',
                  en: 'Time-and-venue confirmation',
                  ne: 'समय र स्थान पुष्टि प्रश्न',
                },
                evidence: 'lädt am kommenden Donnerstagabend um neunzehn Uhr zu einem offenen Elternabend in die Aula der Gesamtschule ein.',
                explain: {
                  en: 'Both day and venue match verbatim: Thursday evening at 7 p.m. in the comprehensive school’s assembly hall (with no online livestream).',
                  ne: 'दिन र ठाउँ दुवै ठ्याक्कै मिल्छन्: बिहीबार बेलुका ७ बजे स्कुलको हलमा अभिभावक भेला हुँदै छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was soll bei diesem Elternabend konkret entstehen?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine Unterschriftenliste für ein generelles Handyverbot in der Gemeinde.' },
                  { key: 'b', label: 'b', text: 'Eine Anleitung zum unbemerkten Mitlesen jugendlicher Chatverläufe.' },
                  { key: 'c', label: 'c', text: 'Gemeinsame Klassenabsprachen zu Altersgrenzen und Bildschirmzeiten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausdrücklich-ausgeschlossen-Falle',
                  en: 'Explicitly-excluded trap',
                  ne: 'स्पष्ट रूपमा नकारिएको विकल्पको जाल',
                },
                evidence: 'Wir möchten an diesem Abend klassenweise verlässliche Absprachen zu Altersgrenzen und abendlichen Bildschirmzeiten erarbeiten.',
                explain: {
                  en: 'She explicitly rules out a village-wide phone ban petition and secret chat monitoring; the goal is shared class-level agreements on age limits and evening screen hours.',
                  ne: 'उनले फोन प्रतिबन्धको निवेदन र लुकेर च्याट पढ्ने दुवै कुरा नहुने बताउँदै कक्षाभरिका अभिभावक मिलेर उमेर सीमा र स्क्रिन समयको साझा नियम बनाउने लक्ष्य सुनाउँछिन्।',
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
          'Sie hören im Radio ein Interview mit Katja Lindholm, der Chefredakteurin einer unabhängigen Regionalzeitung, über die Lage des Lokaljournalismus. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange leitet Katja Lindholm bereits die Redaktion des „Oberland-Kuriers“?',
          options: [
            { key: 'a', label: 'a', text: 'Seit zwei Jahren.' },
            { key: 'b', label: 'b', text: 'Seit acht Jahren.' },
            { key: 'c', label: 'c', text: 'Seit fünfzehn Jahren.' },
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
                de: 'Willkommen bei unserer Sendung „Medien am Mittag“. Zu Gast im Studio ist Katja Lindholm, seit genau acht Jahren Chefredakteurin des unabhängigen „Oberland-Kuriers“. Immer mehr kleine Lokalredaktionen schließen oder werden zusammengelegt. Manche Menschen zucken mit den Schultern und sagen, wir haben doch das Internet. Worin liegt aus Ihrer Sicht die größte Gefahr?',
                marks: [
                  ['seit genau acht Jahren Chefredakteurin', 'clue'],
                ],
              },
              {
                speaker: 'Katja Lindholm',
                gender: 'female',
                de: 'Wenn vor Ort keine Reporterinnen mehr sitzen, fallen nicht bloß die Spielberichte der lokalen Fußballvereine weg – das wäre noch verschmerzbar, und überregionale Nachrichten gibt es im Netz natürlich weiterhin genug. Die wirklich ernste Gefahr betrifft die Demokratie direkt vor der Haustür: Niemand sitzt mehr in öffentlichen Gemeinderatssitzungen, prüft städtische Bauverträge kritisch nach oder hakt nach, wenn ein geplanter Radweg plötzlich doppelt so teuer wird.',
                marks: [
                  ['nicht bloß die Spielberichte der lokalen Fußballvereine', 'trap'],
                  ['überregionale Nachrichten gibt es im Netz natürlich weiterhin genug', 'trap'],
                  ['Niemand sitzt mehr in öffentlichen Gemeinderatssitzungen, prüft städtische Bauverträge kritisch nach', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Viele Leser wundern sich allerdings, warum sich Lokalzeitungen im Netz nicht einfach über Werbebanner finanzieren, wie es früher über gedruckte Anzeigen funktionierte. Schalten Handwerker und Geschäfte denn heute keine Werbung mehr?',
                marks: [
                  ['Schalten Handwerker und Geschäfte denn heute keine Werbung mehr', 'trap'],
                ],
              },
              {
                speaker: 'Katja Lindholm',
                gender: 'female',
                de: 'Doch, lokale Betriebe werben nach wie vor fleißig, und gesetzliche Werbeverbote auf Nachrichtenseiten gibt es ebenfalls nicht. Das wirtschaftliche Problem ist ein ganz anderes: Der weitaus größte Teil der digitalen Werbebudgets fließt heute nicht mehr an regionale Medienhäuser, sondern direkt an riesige internationale Suchmaschinen und soziale Netzwerke. Mit den wenigen Cent pro Seitenaufruf lässt sich keine einzige feste Reporterstelle bezahlen.',
                marks: [
                  ['lokale Betriebe werben nach wie vor fleißig', 'trap'],
                  ['gesetzliche Werbeverbote auf Nachrichtenseiten gibt es ebenfalls nicht', 'trap'],
                  ['Der weitaus größte Teil der digitalen Werbebudgets fließt heute nicht mehr an regionale Medienhäuser, sondern direkt an riesige internationale Suchmaschinen und soziale Netzwerke', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Deshalb hat Ihre Redaktion vor drei Jahren eine digitale Bezahlschranke eingeführt. Welche Inhalte überzeugen die Menschen tatsächlich, monatlich Geld für lokalen Journalismus auszugeben?',
                marks: [
                  ['digitale Bezahlschranke eingeführt', 'clue'],
                ],
              },
              {
                speaker: 'Katja Lindholm',
                gender: 'female',
                de: 'Wir haben da am Anfang durchaus Lehrgeld gezahlt. Kurze Promi-Meldungen aus dem Internet brachten kaum Abos, und wer nur wegen eines kostenlosen Konzert-Gutscheins unterschrieb, kündigte nach zwei Monaten wieder. Wirklich überzeugt haben unsere Leserinnen und Leser ausführliche, sorgfältig recherchierte Geschichten aus dem eigenen Alltag – etwa darüber, warum an drei Grundschulen Lehrkräfte fehlen, welche neuen Busverbindungen geplant sind oder wie ein umstrittenes Wohnprojekt die Mieten im Viertel beeinflusst.',
                marks: [
                  ['Kurze Promi-Meldungen aus dem Internet brachten kaum Abos', 'trap'],
                  ['wer nur wegen eines kostenlosen Konzert-Gutscheins unterschrieb, kündigte nach zwei Monaten wieder', 'trap'],
                  ['ausführliche, sorgfältig recherchierte Geschichten aus dem eigenen Alltag – etwa darüber, warum an drei Grundschulen Lehrkräfte fehlen, welche neuen Busverbindungen geplant sind oder wie ein umstrittenes Wohnprojekt die Mieten im Viertel beeinflusst', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Ein großes Reizthema in jeder Redaktion ist derzeit künstliche Intelligenz. Sparen Sie damit bereits Personal bei kurzen Meldungen ein, oder bleiben die neuen Programme bei Ihnen komplett draußen?',
                marks: [
                  ['künstliche Intelligenz', 'clue'],
                ],
              },
              {
                speaker: 'Katja Lindholm',
                gender: 'female',
                de: 'Beide Extreme wären ein Fehler. Eine pauschale Verweigerung neuer Technik bringt uns nicht weiter, aber ungeprüfte Polizeimeldungen einfach von einer Maschine ins Netz stellen zu lassen, kommt für uns niemals infrage. Bei uns helfen digitale Werkzeuge im Hintergrund dabei, lange aufgezeichnete Gespräche abzutippen oder dicke Haushaltstabellen zu durchsuchen. Jeder einzelne Satz, der veröffentlicht wird, wird jedoch von einem Menschen geprüft, eingeordnet und verantwortet.',
                marks: [
                  ['Eine pauschale Verweigerung neuer Technik bringt uns nicht weiter', 'trap'],
                  ['ungeprüfte Polizeimeldungen einfach von einer Maschine ins Netz stellen zu lassen, kommt für uns niemals infrage', 'trap'],
                  ['helfen digitale Werkzeuge im Hintergrund dabei, lange aufgezeichnete Gespräche abzutippen oder dicke Haushaltstabellen zu durchsuchen. Jeder einzelne Satz, der veröffentlicht wird, wird jedoch von einem Menschen geprüft, eingeordnet und verantwortet', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Um das Vertrauen der Bevölkerung zurückzugewinnen, gehen Sie seit einem Jahr mit mobilen „Redaktions-Tischen“ direkt in kleine Dorfcafés. Wie wurden diese Termine angenommen?',
                marks: [
                  ['mobilen „Redaktions-Tischen“ direkt in kleine Dorfcafés', 'clue'],
                ],
              },
              {
                speaker: 'Katja Lindholm',
                gender: 'female',
                de: 'Erstaunlich lebendig! Anfangs befürchteten wir, es kämen nur ohnehin treue Stammleser im Rentenalter oder abends gar niemand. Stattdessen setzten sich gerade viele Menschen mittleren Alters zu uns, die zuvor sehr skeptisch gegenüber Medien waren. Sie schilderten uns Missstände bei der Kinderbetreuung oder maroden Brücken, wir gingen den Hinweisen sofort nach – und dieses direkte Zuhören hat spürbar neues Vertrauen aufgebaut.',
                marks: [
                  ['Anfangs befürchteten wir, es kämen nur ohnehin treue Stammleser im Rentenalter oder abends gar niemand', 'trap'],
                  ['setzten sich gerade viele Menschen mittleren Alters zu uns, die zuvor sehr skeptisch gegenüber Medien waren', 'answer'],
                  ['dieses direkte Zuhören hat spürbar neues Vertrauen aufgebaut', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Schluss noch ein Blick nach vorn: Sollte der Staat die Lokalzeitungen finanziell retten, oder gefährdet das die Pressefreiheit?',
                marks: [
                  ['Pressefreiheit', 'clue'],
                ],
              },
              {
                speaker: 'Katja Lindholm',
                gender: 'female',
                de: 'Direkte Gehaltszahlungen aus dem Rathaus wären tatsächlich brandgefährlich, denn wir müssen genau jene Politiker ja kritisch kontrollieren können. Auch ein gesetzliches Pflichtabo für jeden Haushalt halte ich für völlig abwegig. Sinnvoll und verfassungsrechtlich sauber wären jedoch neutrale Förderprogramme – etwa für die teure morgendliche Zustellung in dünn besiedelten Dörfern sowie staatlich bezuschusste kostenlose Digital-Abos für alle Jugendlichen zwischen sechzehn und zwanzig Jahren.',
                marks: [
                  ['Direkte Gehaltszahlungen aus dem Rathaus wären tatsächlich brandgefährlich', 'trap'],
                  ['ein gesetzliches Pflichtabo für jeden Haushalt halte ich für völlig abwegig', 'trap'],
                  ['neutrale Förderprogramme – etwa für die teure morgendliche Zustellung in dünn besiedelten Dörfern sowie staatlich bezuschusste kostenlose Digital-Abos für alle Jugendlichen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Worin sieht Katja Lindholm die größte Gefahr, wenn Lokalredaktionen verschwinden?',
                options: [
                  { key: 'a', label: 'a', text: 'Lokale Sportvereine könnten keine Spielberichte mehr lesen.' },
                  { key: 'b', label: 'b', text: 'Entscheidungen in Gemeinden werden kaum noch kritisch beobachtet.' },
                  { key: 'c', label: 'c', text: 'Überregionale Nachrichten verschwinden aus dem Internet.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Nebensache-vs.-Hauptgefahr-Falle',
                  en: 'Minor-loss vs. main-danger trap',
                  ne: 'सानो असर र मुख्य खतरा छुट्याउने जाल',
                },
                evidence: 'Niemand sitzt mehr in öffentlichen Gemeinderatssitzungen, prüft städtische Bauverträge kritisch nach',
                explain: {
                  en: 'She calls missing local sports reports bearable and says national news remains abundant. The real democratic risk is that nobody monitors town councils or public building contracts.',
                  ne: 'स्थानीय खेलकुद समाचार नआउनु सहन सकिने कुरा हो र राष्ट्रिय समाचार पर्याप्त छन्। मुख्य खतरा चाहिँ नगर परिषद्को बैठक र ठेक्कापट्टामाथि प्रश्न उठाउने कोही नहुनु हो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Warum reichen digitale Werbeeinnahmen für kleine Zeitungen nicht mehr aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Der Großteil der Online-Werbegelder landet bei internationalen Tech-Konzernen.' },
                  { key: 'b', label: 'b', text: 'Örtliche Betriebe verzichten heute ganz auf Internetwerbung.' },
                  { key: 'c', label: 'c', text: 'Gesetzliche Regeln verbieten Werbeanzeigen auf Nachrichtenseiten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinte-Ursachen-Falle',
                  en: 'Negated-causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Der weitaus größte Teil der digitalen Werbebudgets fließt heute nicht mehr an regionale Medienhäuser, sondern direkt an riesige internationale Suchmaschinen und soziale Netzwerke.',
                explain: {
                  en: 'Local firms still advertise online and there is no ad ban; the issue is that giant global search and social platforms capture almost all digital ad budgets.',
                  ne: 'स्थानीय पसलले विज्ञापन गरिरहेका छन् र कानुनी रोक पनि छैन; मुख्य समस्या डिजिटल विज्ञापनको धेरैजसो पैसा ठूला अन्तर्राष्ट्रिय टेक कम्पनीमा जानु हो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welche Inhalte sorgen bei der digitalen Bezahlschranke für treue Abonnenten?',
                options: [
                  { key: 'a', label: 'a', text: 'Kostenlose Eintrittsgutscheine für kulturelle Veranstaltungen.' },
                  { key: 'b', label: 'b', text: 'Schnelle Kurzmeldungen über bekannte Persönlichkeiten.' },
                  { key: 'c', label: 'c', text: 'Gründliche Berichte zu Schulen, Verkehr und Wohnungsbau in der Region.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Fehlversuche-Falle',
                  en: 'Failed-experiments trap',
                  ne: 'असफल प्रयोगको जाल',
                },
                evidence: 'ausführliche, sorgfältig recherchierte Geschichten aus dem eigenen Alltag – etwa darüber, warum an drei Grundschulen Lehrkräfte fehlen, welche neuen Busverbindungen geplant sind oder wie ein umstrittenes Wohnprojekt die Mieten im Viertel beeinflusst.',
                explain: {
                  en: 'Celebrity briefs failed and concert-voucher signups cancelled quickly. Deep local reporting on schools, bus lines, and housing rents keeps paying readers.',
                  ne: 'सेलिब्रेटीका छोटा खबर चलेनन् र कन्सर्ट कुपनवालाले छिटै सब्स्क्रिप्सन रद्द गरे। स्कुल, बस र घरभाडाबारे गहिरा स्थानीय रिपोर्टले पाठक टिकाए।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie setzt der „Oberland-Kurier“ Werkzeuge künstlicher Intelligenz ein?',
                options: [
                  { key: 'a', label: 'a', text: 'Als Arbeitshilfe beim Abtippen und Suchen, während Menschen alle Texte prüfen.' },
                  { key: 'b', label: 'b', text: 'Die Redaktion verbietet aus Prinzip jede digitale Unterstützung.' },
                  { key: 'c', label: 'c', text: 'Für das vollautomatische Veröffentlichen kurzer Polizeiberichte.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Beide-Extreme-abgelehnt-Falle',
                  en: 'Rejected-extremes trap',
                  ne: 'दुवै अतिवाद अस्वीकार जाल',
                },
                evidence: 'helfen digitale Werkzeuge im Hintergrund dabei, lange aufgezeichnete Gespräche abzutippen oder dicke Haushaltstabellen zu durchsuchen. Jeder einzelne Satz, der veröffentlicht wird, wird jedoch von einem Menschen geprüft, eingeordnet und verantwortet.',
                explain: {
                  en: 'She rejects both banning tech outright and publishing unchecked automated crime reports; tools transcribe interviews and scan tables while human editors verify every sentence.',
                  ne: 'उनले प्रविधि पूरै बहिष्कार गर्नु र नजाँची अटोमेटिक समाचार छाप्नु दुवै अस्वीकार गर्छिन्; प्रविधिले टाइप गर्न र डाटा खोज्न सघाउँछ तर हरेक वाक्य मान्छेले जाँच्छन्।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welche Erfahrung machte das Team mit den mobilen „Redaktions-Tischen“ in Dorfcafés?',
                options: [
                  { key: 'a', label: 'a', text: 'Zu den Abendterminen erschienen fast keine interessierten Gäste.' },
                  { key: 'b', label: 'b', text: 'Auch skeptische Bürger brachten nützliche Hinweise ein und fassten neues Vertrauen.' },
                  { key: 'c', label: 'c', text: 'Das Angebot wurde nahezu ausschließlich von langjährigen Rentnern genutzt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Anfangsbefürchtung-vs.-Ergebnis-Falle',
                  en: 'Initial-fear vs. actual-outcome trap',
                  ne: 'सुरुको डर र वास्तविक नतिजाको जाल',
                },
                evidence: 'setzten sich gerade viele Menschen mittleren Alters zu uns, die zuvor sehr skeptisch gegenüber Medien waren. Sie schilderten uns Missstände ... und dieses direkte Zuhören hat spürbar neues Vertrauen aufgebaut.',
                explain: {
                  en: 'Empty seats or only retired regulars were merely initial fears (“Anfangs befürchteten wir”). Instead, skeptical middle-aged residents came with concrete local tips and built new trust.',
                  ne: 'कोही नआउला वा वृद्ध नियमित पाठक मात्र आउलान् भन्ने सुरुको डर मात्र थियो। उल्टै पहिला शंका गर्ने मध्यम उमेरका मान्छेले समस्या सुनाए र नयाँ विश्वास बन्यो।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welche staatliche Unterstützung hält Katja Lindholm für vertretbar?',
                options: [
                  { key: 'a', label: 'a', text: 'Die direkte Bezahlung von Reportergehältern aus der Stadtkasse.' },
                  { key: 'b', label: 'b', text: 'Die Einführung eines gesetzlichen Pflichtabos für alle Haushalte.' },
                  { key: 'c', label: 'c', text: 'Neutrale Zuschüsse für die Zustellung auf dem Land und Jugend-Abos.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Vorschläge-Falle',
                  en: 'Rejected-policies trap',
                  ne: 'अस्वीकार गरिएका नीतिको जाल',
                },
                evidence: 'neutrale Förderprogramme – etwa für die teure morgendliche Zustellung in dünn besiedelten Dörfern sowie staatlich bezuschusste kostenlose Digital-Abos für alle Jugendlichen',
                explain: {
                  en: 'She calls city-paid salaries dangerous and mandatory subscriptions absurd, favoring neutral subsidies for rural delivery and free digital youth subscriptions.',
                  ne: 'नगरपालिकाबाट तलब लिनु खतरनाक र अनिवार्य सब्स्क्रिप्सन असम्भव भन्दै उनले गाउँमा पत्रिका पुर्‍याउन र युवाका लागि डिजिटल सब्स्क्रिप्सनमा तटस्थ अनुदान सुझाएकी छन्।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Algorithmische Nachrichtenblasen und Fälschungen im Netz“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin (a), Dr. Henrik Paulsen (b) oder Miriam Köhler (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Diskussionsrunde und stellt die beiden Gäste vor?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
            { key: 'b', label: 'b', text: 'Dr. Henrik Paulsen (Medienforscher)' },
            { key: 'c', label: 'c', text: 'Miriam Köhler (Entwicklerin für Plattform-Sicherheit)' },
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
                de: 'Einen schönen guten Abend zu unserer Gesprächsrunde „Durchblick im Netz“. Bei mir im Studio begrüße ich den Medienforscher Doktor Henrik Paulsen sowie Miriam Köhler, die sich als Softwareentwicklerin auf die Sicherheit sozialer Plattformen spezialisiert hat. Herr Paulsen, oft heißt es, digitale Filterblasen allein spalteten unsere Gesellschaft. Stimmt dieses einfache Bild überhaupt?',
                marks: [
                  ['digitale Filterblasen allein spalteten unsere Gesellschaft', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Henrik Paulsen',
                gender: 'male',
                de: 'Ehrlich gesagt greift das beliebte Bild der geschlossenen Filterblase zu kurz, und unsere empirischen Daten widerlegen diese einfache Erklärung sogar. Die meisten Nutzerinnen und Nutzer stoßen im Netz durchaus regelmäßig auf Gegenmeinungen. Das eigentliche Problem sind Empfehlungsalgorithmen, die gezielt Empörung und zugespitzte Angriffe belohnen, weil wütende Menschen länger auf der Plattform bleiben und häufiger kommentieren.',
                marks: [
                  ['greift das beliebte Bild der geschlossenen Filterblase zu kurz, und unsere empirischen Daten widerlegen diese einfache Erklärung sogar', 'answer'],
                  ['Empfehlungsalgorithmen, die gezielt Empörung und zugespitzte Angriffe belohnen', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Wie schnell man selbst auf emotionale Beiträge hereinfällt, musste ich übrigens erst letzten Herbst peinlicherweise am eigenen Leib erfahren. Ich habe damals im familiären Gruppenchat eine dramatische Hochwasser-Grafik weitergeleitet, ohne das Datum zu prüfen – erst eine Stunde später merkte meine Schwester, dass die Zahlen künstlich verändert und fünf Jahre alt waren.',
                marks: [
                  ['habe damals im familiären Gruppenchat eine dramatische Hochwasser-Grafik weitergeleitet, ohne das Datum zu prüfen', 'answer'],
                ],
              },
              {
                speaker: 'Miriam Köhler',
                gender: 'female',
                de: 'Das passiert selbst Fachleuten, Frau Albers, und viele hoffen deshalb auf eine rein technische Lösung wie unsichtbare digitale Wasserzeichen in jedem Bild. Obwohl ich selbst aus der Softwareentwicklung komme, muss ich da ehrlich bremsen: Technische Prüfsiegel allein können raffinierte Fälschungen nicht dauerhaft stoppen, weil sie sich durch ein einfaches Bildschirmfoto oder erneutes Hochladen im Handumdrehen entfernen lassen.',
                marks: [
                  ['Technische Prüfsiegel allein können raffinierte Fälschungen nicht dauerhaft stoppen, weil sie sich durch ein einfaches Bildschirmfoto oder erneutes Hochladen im Handumdrehen entfernen lassen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Paulsen',
                gender: 'male',
                de: 'Da bin ich ganz bei Ihnen, Technik ersetzt kein eigenes Urteilsvermögen. Gleichzeitig müssen aber auch seriöse Medien und Prüfstellen selbstkritischer werden. Ich fordere schon lange, dass öffentlich-rechtliche Redaktionen ihre Faktenchecks deutlich klarer und in respektvoller Alltagssprache verfassen, statt mit belehrendem Unterton oder umständlichem Fachdeutsch genau jene Menschen zu vergraulen, die noch unentschlossen sind.',
                marks: [
                  ['Technik ersetzt kein eigenes Urteilsvermögen', 'trap'],
                  ['dass öffentlich-rechtliche Redaktionen ihre Faktenchecks deutlich klarer und in respektvoller Alltagssprache verfassen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Frau Köhler, wenn Wasserzeichen allein nicht ausreichen, welche konkrete gesetzliche Vorgabe für die großen Anbieter würden Sie denn sofort umsetzen?',
                marks: [
                  ['konkrete gesetzliche Vorgabe für die großen Anbieter', 'clue'],
                ],
              },
              {
                speaker: 'Miriam Köhler',
                gender: 'female',
                de: 'Mein wichtigster Vorschlag wäre erstaunlich simpel: Der Gesetzgeber sollte festschreiben, dass jede große Plattform direkt auf der Startseite mit einem einzigen Klick eine rein chronologische Ansicht anbietet – komplett frei von personalisierten Empfehlungsalgorithmen. Wer selbst bestimmen kann, ob er nur abonnierte Kanäle in zeitlicher Reihenfolge sieht, entzieht dem Geschäft mit künstlicher Aufregung sofort den Boden.',
                marks: [
                  ['Der Gesetzgeber sollte festschreiben, dass jede große Plattform direkt auf der Startseite mit einem einzigen Klick eine rein chronologische Ansicht anbietet', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Paulsen',
                gender: 'male',
                de: 'So eine Wahlfreiheit wäre tatsächlich ein riesiger Fortschritt, vorausgesetzt, diese Einstellung bleibt dauerhaft gespeichert und springt nicht nach drei Tagen heimlich zurück.',
                marks: [
                  ['So eine Wahlfreiheit wäre tatsächlich ein riesiger Fortschritt', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Was mir bei all unseren Debatten über Gesetze und Software allerdings oft zu kurz kommt, ist das echte Leben außerhalb des Bildschirms. Aus meiner Beobachtung bauen ruhige persönliche Gespräche im Sportverein oder in der Kaffeeküche am Arbeitsplatz noch immer weit wirksamere Brücken zwischen unterschiedlichen Lagern als noch so viele hitzige Wortgefechte in Kommentarspalten.',
                marks: [
                  ['bauen ruhige persönliche Gespräche im Sportverein oder in der Kaffeeküche am Arbeitsplatz noch immer weit wirksamere Brücken zwischen unterschiedlichen Lagern als noch so viele hitzige Wortgefechte in Kommentarspalten', 'answer'],
                ],
              },
              {
                speaker: 'Miriam Köhler',
                gender: 'female',
                de: 'Ein wunderbares Schlusswort, Frau Albers – denn gegen echte Begegnungen kommt selbst der schlauste Algorithmus nicht an.',
                marks: [
                  ['gegen echte Begegnungen kommt selbst der schlauste Algorithmus nicht an', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer hält die Theorie geschlossener Filterblasen für eine zu einfache Erklärung gesellschaftlicher Spaltung?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Paulsen (Medienforscher)' },
                  { key: 'c', label: 'c', text: 'Miriam Köhler (Entwicklerin für Plattform-Sicherheit)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Frage-vs.-Position-Falle',
                  en: 'Questioner vs. stance-holder trap',
                  ne: 'प्रश्न सोध्ने र विचार राख्ने छुट्याउने जाल',
                },
                evidence: 'greift das beliebte Bild der geschlossenen Filterblase zu kurz, und unsere empirischen Daten widerlegen diese einfache Erklärung sogar.',
                explain: {
                  en: 'The host introduces the filter-bubble claim, while Dr. Paulsen explains that empirical data refute that simple picture — outrage-rewarding algorithms are the real problem.',
                  ne: 'प्रस्तोताले प्रश्न मात्र राखिन्; Dr. Paulsen ले तथ्यांकले फिल्टर बबल मात्र कारण नभएको देखाउँछ भन्दै रिस भड्काउने एल्गोरिदम मुख्य समस्या भएको बताउँछन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer gesteht, selbst schon einmal eine manipulierte Grafik ungeprüft im Familienkreis weitergeleitet zu haben?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Paulsen (Medienforscher)' },
                  { key: 'c', label: 'c', text: 'Miriam Köhler (Entwicklerin für Plattform-Sicherheit)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Eigenbeispiel',
                  en: 'Unexpected-host anecdote trap',
                  ne: 'प्रस्तोताको आफ्नै घटनाको जाल',
                },
                evidence: 'Ich habe damals im familiären Gruppenchat eine dramatische Hochwasser-Grafik weitergeleitet, ohne das Datum zu prüfen',
                explain: {
                  en: 'Surprisingly, the moderator (Frau Albers) shares her own mistake of forwarding an altered 5-year-old flood graphic to her family chat.',
                  ne: 'अचम्मको कुरा, कार्यक्रम प्रस्तोता Frau Albers आफैँले परिवारको च्याटमा मिति नहेरी नक्कली बाढीको ग्राफिक फर्वार्ड गरेको घटना सुनाउँछिन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer warnt davor, dass digitale Wasserzeichen Fälschungen allein nicht dauerhaft verhindern können?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Paulsen (Medienforscher)' },
                  { key: 'c', label: 'c', text: 'Miriam Köhler (Entwicklerin für Plattform-Sicherheit)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Berufsrollen-Überraschung',
                  en: 'Role-reversal trap (engineer warns about tech limits)',
                  ne: 'पेशाअनुसार अनुमान गर्दा झुक्किने जाल',
                },
                evidence: 'Technische Prüfsiegel allein können raffinierte Fälschungen nicht dauerhaft stoppen, weil sie sich durch ein einfaches Bildschirmfoto oder erneutes Hochladen im Handumdrehen entfernen lassen.',
                explain: {
                  en: 'Even though Miriam Köhler is the software engineer, she herself warns that watermarks can be stripped easily via screenshots or re-uploads.',
                  ne: 'Miriam Köhler सफ्टवेयर इन्जिनियर भए पनि स्क्रिनसट वा फेरि अपलोड गर्दा वाटरमार्क सजिलै हट्ने भएकाले प्रविधि मात्र पर्याप्त हुँदैन भनी सचेत गराउँछिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer verlangt verständlichere und weniger belehrende Faktenchecks von öffentlich-rechtlichen Redaktionen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Paulsen (Medienforscher)' },
                  { key: 'c', label: 'c', text: 'Miriam Köhler (Entwicklerin für Plattform-Sicherheit)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zustimmung-dann-Forderung',
                  en: 'Agree-then-demand attribution',
                  ne: 'सहमतिपछि नयाँ माग राख्ने व्यक्ति',
                },
                evidence: 'Ich fordere schon lange, dass öffentlich-rechtliche Redaktionen ihre Faktenchecks deutlich klarer und in respektvoller Alltagssprache verfassen',
                explain: {
                  en: 'Dr. Paulsen urges public-broadcast newsrooms to write fact-checks in clear, respectful everyday German instead of lecturing jargon.',
                  ne: 'Dr. Paulsen ले सार्वजनिक मिडियालाई उपदेश दिने कडा भाषाको सट्टा सरल र सम्मानजनक दैनिक भाषामा फ्याक्टचेक लेख्न आग्रह गर्छन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer schlägt vor, eine einfache chronologische Feed-Ansicht gesetzlich vorzuschreiben?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Paulsen (Medienforscher)' },
                  { key: 'c', label: 'c', text: 'Miriam Köhler (Entwicklerin für Plattform-Sicherheit)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Urheber-vs.-Zustimmer-Falle',
                  en: 'Proposer vs. supporter trap',
                  ne: 'प्रस्तावक र समर्थक छुट्याउने जाल',
                },
                evidence: 'Der Gesetzgeber sollte festschreiben, dass jede große Plattform direkt auf der Startseite mit einem einzigen Klick eine rein chronologische Ansicht anbietet',
                explain: {
                  en: 'Dr. Paulsen praises the idea afterward, but Miriam Köhler is the one proposing a mandatory one-click chronological view on every major platform.',
                  ne: 'Dr. Paulsen ले पछि समर्थन त गर्छन्, तर एक क्लिकमै समयक्रमअनुसार पोस्ट देखिने नियम कानुनमै राख्नुपर्छ भन्ने प्रस्ताव Miriam Köhler को हो।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer betont, dass persönliche Gespräche im Alltag mehr Verständnis schaffen als hitzige Online-Debatten?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Paulsen (Medienforscher)' },
                  { key: 'c', label: 'c', text: 'Miriam Köhler (Entwicklerin für Plattform-Sicherheit)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Schlussbeitrag-Falle',
                  en: 'Late-turn host viewpoint',
                  ne: 'अन्त्यतिर प्रस्तोताको आफ्नै विचार',
                },
                evidence: 'bauen ruhige persönliche Gespräche im Sportverein oder in der Kaffeeküche am Arbeitsplatz noch immer weit wirksamere Brücken zwischen unterschiedlichen Lagern als noch so viele hitzige Wortgefechte in Kommentarspalten.',
                explain: {
                  en: 'Right near the end, the moderator highlights calm face-to-face talks in sports clubs and office kitchens as better bridge-builders than angry comment threads.',
                  ne: 'छलफलको अन्त्यतिर प्रस्तोता Frau Albers ले अनलाइन झगडाभन्दा क्लब वा अफिसको भान्सामा हुने शान्त प्रत्यक्ष गफले बढी समझदारी बनाउँछ भन्छिन्।',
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
          'Sie hören einen Vortrag der Medienpsychologin Prof. Dr. Clara Weiß über die Psychologie von Falschmeldungen und wirksame Gegenstrategien. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'In welchem Rahmen hält Prof. Dr. Clara Weiß ihren Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer internationalen Messe für Kamerahersteller.' },
            { key: 'b', label: 'b', text: 'Bei einem öffentlichen Forum der Volkshochschule.' },
            { key: 'c', label: 'c', text: 'Während einer internen Schulung für Polizeibeamte.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Clara Weiß',
                gender: 'female',
                de: 'Guten Abend, meine Damen und Herren, und vielen Dank für die Einladung zu diesem öffentlichen Forum der Volkshochschule. Wenn über Desinformation im Internet gesprochen wird, hält sich hartnäckig ein beruhigendes Vorurteil: Viele glauben, auf manipulierte Behauptungen fielen fast nur Menschen mit geringer Schulbildung herein. Unsere Laborstudien widerlegen diese Annahme deutlich – auch Hochschulabsolventinnen teilen nachweislich falsche Meldungen, sobald diese genau zu ihren bestehenden politischen Überzeugungen passen.',
                marks: [
                  ['öffentlichen Forum der Volkshochschule', 'clue'],
                  ['auf manipulierte Behauptungen fielen fast nur Menschen mit geringer Schulbildung herein', 'trap'],
                  ['Unsere Laborstudien widerlegen diese Annahme deutlich – auch Hochschulabsolventinnen teilen nachweislich falsche Meldungen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Clara Weiß',
                gender: 'female',
                de: 'Warum aber verbreiten sich erfundene Geschichten im Netz so viel rascher als nüchterne Reportagen? Das liegt keineswegs daran, dass sie besonders ausführlich geschrieben wären oder von Suchmaschinen bevorzugt würden. Entscheidend ist ihre emotionale Zuspitzung: Wer gezielt starke Gefühle wie Empörung, Angst oder Schadenfreude auslöst, setzt unser langsames, kritisches Denken für einige Sekunden außer Kraft und verleitet zum sofortigen Weiterleiten.',
                marks: [
                  ['keineswegs daran, dass sie besonders ausführlich geschrieben wären oder von Suchmaschinen bevorzugt würden', 'trap'],
                  ['Wer gezielt starke Gefühle wie Empörung, Angst oder Schadenfreude auslöst, setzt unser langsames, kritisches Denken für einige Sekunden außer Kraft und verleitet zum sofortigen Weiterleiten', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Clara Weiß',
                gender: 'female',
                de: 'Mit dem rasanten Aufschwung künstlich erzeugter Videos und geklonter Stimmen entsteht zudem eine zweite, weniger offensichtliche Gefahr. In der Forschung sprechen wir von der sogenannten Lügner-Dividende: Wenn theoretisch jede Aufnahme gefälscht sein könnte, wächst die Versuchung, auch unangenehme, vollkommen echte Beweisvideos einfach als Fälschung abzutun – sodass am Ende das Grundvertrauen in überprüfbare Tatsachen erodiert.',
                marks: [
                  ['auch unangenehme, vollkommen echte Beweisvideos einfach als Fälschung abzutun', 'answer'],
                  ['das Grundvertrauen in überprüfbare Tatsachen erodiert', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Clara Weiß',
                gender: 'female',
                de: 'Ein weiterer psychologischer Mechanismus ist der sogenannte Wiederholungseffekt, der selbst skeptische Köpfe austrickst. Unser Gehirn verwechselt Vertrautheit unbewusst mit Wahrheit: Eine zunächst abwegige Schlagzeile erscheint uns nach dem fünften oder sechsten Lesen in verschiedenen Feeds ganz automatisch glaubwürdiger, schlicht weil sie uns bekannt vorkommt – selbst wenn niemand neue Belege geliefert hat.',
                marks: [
                  ['Unser Gehirn verwechselt Vertrautheit unbewusst mit Wahrheit', 'clue'],
                  ['Eine zunächst abwegige Schlagzeile erscheint uns nach dem fünften oder sechsten Lesen in verschiedenen Feeds ganz automatisch glaubwürdiger, schlicht weil sie uns bekannt vorkommt', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Clara Weiß',
                gender: 'female',
                de: 'Wie prüfen nun professionelle Faktenchecker eine unbekannte Nachrichtenseite? Laien neigen zum vertikalen Lesen: Sie scrollen auf derselben Webseite auf und ab, begutachten schicke Logos oder das Impressum und lassen sich von einer seriösen Aufmachung leicht blenden. Profis machen das Gegenteil und lesen quer – sie verlassen die Seite sofort, öffnen einen zweiten Reiter im Browser und prüfen anhand unabhängiger externer Quellen, wer hinter dem Portal steckt.',
                marks: [
                  ['lassen sich von einer seriösen Aufmachung leicht blenden', 'answer'],
                  ['verlassen die Seite sofort, öffnen einen zweiten Reiter im Browser und prüfen anhand unabhängiger externer Quellen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Clara Weiß',
                gender: 'female',
                de: 'Besonders ermutigend sind neue Ergebnisse zur sogenannten mentalen Impfung. Statt einzelne Gerüchte erst mühsam im Nachhinein zu widerlegen, üben Teilnehmende in kurzen spielerischen Beispielen vorab typische Manipulationstricks ein – etwa künstlichen Zeitdruck, aus dem Zusammenhang geschnittene Zitate oder falsche Experten. Wer das Grundmuster einmal durchschaut hat, erkennt künftige Täuschungsversuche quer durch alle Themenfelder weitaus sicherer.',
                marks: [
                  ['üben Teilnehmende in kurzen spielerischen Beispielen vorab typische Manipulationstricks ein – etwa künstlichen Zeitdruck, aus dem Zusammenhang geschnittene Zitate oder falsche Experten', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Clara Weiß',
                gender: 'female',
                de: 'Oft werde ich gefragt, wie man reagieren soll, wenn ein naher Verwandter am Sonntagstisch ein fragwürdiges Gerücht aus dem Internet erzählt. Öffentliches Bloßstellen vor der ganzen Familie verhärtet die Fronten fast immer, und höfliches Wegschauen hilft genauso wenig. Besser wirkt eine ruhige, interessierte Rückfrage nach der Herkunft der Meldung – so bleibt das Gesicht gewahrt, und das gemeinsame Nachsehen schafft Raum für Zweifel.',
                marks: [
                  ['Öffentliches Bloßstellen vor der ganzen Familie verhärtet die Fronten fast immer', 'trap'],
                  ['höfliches Wegschauen hilft genauso wenig', 'trap'],
                  ['Besser wirkt eine ruhige, interessierte Rückfrage nach der Herkunft der Meldung', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Clara Weiß',
                gender: 'female',
                de: 'Natürlich lösen weder automatische Filterprogramme noch ein radikaler Rückzug aus dem Internet dieses Problem über Nacht. Wir sind der Flut falscher Meldungen jedoch keineswegs hilflos ausgeliefert. Schon eine gesunde Portion Skepsis und die schlichte Gewohnheit, vor dem Weiterleiten zehn Sekunden innezuhalten und eine zweite Quelle zu prüfen, stärken unser gemeinsames Vertrauen in verlässliche Informationen nachhaltig. Herzlichen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['weder automatische Filterprogramme noch ein radikaler Rückzug aus dem Internet', 'trap'],
                  ['eine gesunde Portion Skepsis und die schlichte Gewohnheit, vor dem Weiterleiten zehn Sekunden innezuhalten und eine zweite Quelle zu prüfen, stärken unser gemeinsames Vertrauen in verlässliche Informationen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Welche verbreitete Annahme über Falschmeldungen widerlegt Prof. Dr. Weiß zu Beginn?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass fast ausschließlich Menschen mit niedriger Bildung auf Fälschungen hereinfallen.' },
                  { key: 'b', label: 'b', text: 'Dass ältere Generationen keine digitalen Nachrichten lesen.' },
                  { key: 'c', label: 'c', text: 'Dass manipulierte Behauptungen nur vor Wahlen verbreitet werden.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Vorurteil-Widerlegung',
                  en: 'Debunked-stereotype check',
                  ne: 'भ्रम खण्डन चिन्ने प्रश्न',
                },
                evidence: 'Viele glauben, auf manipulierte Behauptungen fielen fast nur Menschen mit geringer Schulbildung herein. Unsere Laborstudien widerlegen diese Annahme deutlich – auch Hochschulabsolventinnen teilen nachweislich falsche Meldungen',
                explain: {
                  en: 'Lab studies disprove the comforting stereotype that only less-educated people fall for fakes — university graduates also share false claims that fit their political beliefs.',
                  ne: 'कम पढेका मान्छे मात्र झुक्किन्छन् भन्ने धारणा गलत हो; आफ्नो राजनीतिक विचारसँग मिल्ने भए कलेज पढेकाहरूले पनि नक्कली खबर सेयर गर्छन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Warum breiten sich erfundene Meldungen im Netz oft schneller aus als sachliche Berichte?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil sie besonders lang und detailliert formuliert sind.' },
                  { key: 'b', label: 'b', text: 'Weil sie starke Emotionen wecken und zum schnellen Weiterleiten verleiten.' },
                  { key: 'c', label: 'c', text: 'Weil Suchmaschinen erfundene Beiträge systematisch bevorzugen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Keineswegs-Falle',
                  en: '“By no means” negation trap',
                  ne: '“keineswegs” नकारिएको कारणको जाल',
                },
                evidence: 'Wer gezielt starke Gefühle wie Empörung, Angst oder Schadenfreude auslöst, setzt unser langsames, kritisches Denken für einige Sekunden außer Kraft und verleitet zum sofortigen Weiterleiten.',
                explain: {
                  en: 'She explicitly rules out article length and search-engine bias (“keineswegs”). Strong emotions like anger or fear bypass slow critical thinking and trigger instant sharing.',
                  ne: 'लामो लेख वा सर्च इन्जिनको पक्षपात कारण होइन; रिस र डर जस्ता चर्का भावनाले सोच्ने समय नदिई तुरुन्तै सेयर गर्न उक्साउँछन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Welche zusätzliche Gefahr verbindet die Referentin mit täuschend echten Video- und Audio-Fälschungen?',
                options: [
                  { key: 'a', label: 'a', text: 'Selbst echte, unbequeme Beweisaufnahmen lassen sich leichter als Fälschung abweisen.' },
                  { key: 'b', label: 'b', text: 'Herkömmliche Kameras liefern im Vergleich zu künstlichen Bildern zu schlechte Qualität.' },
                  { key: 'c', label: 'c', text: 'Öffentliche Videoportale werden innerhalb weniger Jahre verboten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Fachbegriff-Verständnis („Lügner-Dividende“)',
                  en: 'Concept-explanation check',
                  ne: 'अवधारणा बुझाइ जाँच',
                },
                evidence: 'wächst die Versuchung, auch unangenehme, vollkommen echte Beweisvideos einfach als Fälschung abzutun – sodass am Ende das Grundvertrauen in überprüfbare Tatsachen erodiert.',
                explain: {
                  en: 'Under the “liar’s dividend”, the mere possibility of fakes makes it easier to dismiss genuinely real, inconvenient recordings as fake too.',
                  ne: 'जुनसुकै भिडियो नक्कली हुन सक्छ भन्ने बहानामा साँच्चिकै वास्तविक प्रमाण भिडियोलाई पनि सजिलै “नक्कली” भनेर पन्छाउने खतरा बढ्छ।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Was bewirkt der sogenannte „Wiederholungseffekt“ im menschlichen Gedächtnis?',
                options: [
                  { key: 'a', label: 'a', text: 'Mehrfach gelesene Gerüchte werden automatisch als falsch entlarvt.' },
                  { key: 'b', label: 'b', text: 'Menschen merken sich nur solche Meldungen, die wissenschaftlich belegt sind.' },
                  { key: 'c', label: 'c', text: 'Eine Behauptung wirkt glaubwürdiger, bloß weil man sie schon oft gesehen hat.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil-Wirkung-Falle',
                  en: 'Reversed-effect trap',
                  ne: 'उल्टो प्रभावको जाल',
                },
                evidence: 'Eine zunächst abwegige Schlagzeile erscheint uns nach dem fünften oder sechsten Lesen in verschiedenen Feeds ganz automatisch glaubwürdiger, schlicht weil sie uns bekannt vorkommt',
                explain: {
                  en: 'Our brain mistakes familiarity for truth: seeing even a wild headline five or six times makes it feel more believable without any new proof.',
                  ne: 'हाम्रो दिमागले परिचित कुरालाई सत्य ठान्ने गर्छ — कुनै अनौठो हेडलाइन ५–६ पटक देख्दा प्रमाणबिनै विश्वसनीय लाग्न थाल्छ।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Warum rät Prof. Dr. Weiß bei unbekannten Webseiten vom rein „vertikalen Lesen“ ab?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil langes Scrollen auf dem Smartphone zu starker Ermüdung führt.' },
                  { key: 'b', label: 'b', text: 'Weil ein seriöses Design blenden kann und erst externe Quellen Klarheit schaffen.' },
                  { key: 'c', label: 'c', text: 'Weil seriöse Medien heute kein Impressum mehr veröffentlichen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Plausibler-Ablenker-Falle',
                  en: 'Plausible-invention trap',
                  ne: 'अनुमानित विकल्पको जाल',
                },
                evidence: 'lassen sich von einer seriösen Aufmachung leicht blenden. Profis machen das Gegenteil und lesen quer – sie verlassen die Seite sofort, öffnen einen zweiten Reiter im Browser und prüfen anhand unabhängiger externer Quellen',
                explain: {
                  en: 'Slick logos and layouts on a site itself can deceive readers; pro fact-checkers immediately open a new tab to check independent external sources.',
                  ne: 'वेबसाइटकै राम्रो डिजाइन र लोगो देखेर झुक्याउन सकिन्छ; विज्ञहरू तुरुन्त अर्को ट्याब खोलेर बाहिरी भरपर्दा स्रोतबाट कसको साइट हो भनेर जाँच्छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wie arbeitet die im Vortrag vorgestellte Methode der „mentalen Impfung“?',
                options: [
                  { key: 'a', label: 'a', text: 'Menschen lernen an harmlosen Beispielen vorab typische Täuschungstricks kennen.' },
                  { key: 'b', label: 'b', text: 'Ein Programm blockiert automatisch alle politischen Begriffe auf dem Handy.' },
                  { key: 'c', label: 'c', text: 'Jede einzelne Falschmeldung wird erst Wochen später ausführlich korrigiert.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Vorab-vs.-Nachhinein-Falle',
                  en: 'Beforehand vs. afterward trap',
                  ne: 'अगाडि नै सचेत हुने र पछि सच्याउने बीचको फरक',
                },
                evidence: 'üben Teilnehmende in kurzen spielerischen Beispielen vorab typische Manipulationstricks ein – etwa künstlichen Zeitdruck, aus dem Zusammenhang geschnittene Zitate oder falsche Experten.',
                explain: {
                  en: 'Rather than only debunking hoaxes afterward, mental inoculation trains people beforehand using playful examples of manipulation tactics like false urgency or fake experts.',
                  ne: 'पछि मात्र खण्डन गर्नुको सट्टा पहिले नै खेलजस्ता साना उदाहरणबाट कृत्रिम हतार, काटिएका उद्धरण र नक्कली विज्ञजस्ता चाल चिन्न सिकाइन्छ।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Wie sollte man laut Vortrag reagieren, wenn Verwandte im Gespräch ein Gerücht erzählen?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Person sofort deutlich vor der ganzen Runde bloßstellen.' },
                  { key: 'b', label: 'b', text: 'Aus Rücksicht gar nichts sagen und das Thema wechseln.' },
                  { key: 'c', label: 'c', text: 'Ruhig und interessiert nach der Quelle der Information fragen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zwei-falsche-Wege-Falle',
                  en: 'Two-rejected-reactions trap',
                  ne: 'अस्वीकार गरिएका दुई प्रतिक्रियाको जाल',
                },
                evidence: 'Besser wirkt eine ruhige, interessierte Rückfrage nach der Herkunft der Meldung – so bleibt das Gesicht gewahrt, und das gemeinsame Nachsehen schafft Raum für Zweifel.',
                explain: {
                  en: 'Both public shaming and polite silence fail; asking calm, curious questions about where the claim came from saves face and opens room to check together.',
                  ne: 'सबैको अगाडि बेइज्जत गर्नु वा चुप लागेर टार्नु दुवैले काम गर्दैन; शान्त भएर “यो खबर कहाँबाट आयो?” भनेर सोध्दा सँगै जाँच्ने वातावरण बन्छ।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welche zentrale Botschaft zieht Prof. Dr. Weiß zum Abschluss ihres Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Nur ein kompletter Verzicht auf das Internet verhindert Täuschungen.' },
                  { key: 'b', label: 'b', text: 'Gesunde Skepsis und kurzes Innehalten vor dem Teilen stärken verlässliches Wissen.' },
                  { key: 'c', label: 'c', text: 'Automatische Filtersoftware wird menschliche Prüfung bald vollständig ersetzen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Weder-noch-Falle',
                  en: 'Neither-nor rejection trap',
                  ne: '“weder … noch” अस्वीकार जाल',
                },
                evidence: 'Schon eine gesunde Portion Skepsis und die schlichte Gewohnheit, vor dem Weiterleiten zehn Sekunden innezuhalten und eine zweite Quelle zu prüfen, stärken unser gemeinsames Vertrauen in verlässliche Informationen nachhaltig.',
                explain: {
                  en: 'She rules out both automatic filters and quitting the internet (“weder … noch”); healthy skepticism and a 10-second pause to verify a second source make a real difference.',
                  ne: 'स्वचालित सफ्टवेयर वा इन्टरनेट नै छाड्नु समाधान होइन; सेयर गर्नुअघि १० सेकेन्ड रोकेर दोस्रो स्रोत जाँच्ने बानीले भरपर्दो सूचनाप्रतिको विश्वास बलियो बनाउँछ।',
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
          'Sie lesen in einem Online-Forum vier Beiträge zum Thema „Wie informieren wir uns heute – und wem können wir noch trauen?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person prüft beruflich täglich Fotos, bevor diese in einer Zeitung veröffentlicht werden?',
          options: [
            { key: 'a', label: 'a', text: 'Tobias' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Anja Bergmann' },
            { key: 'd', label: 'd', text: 'Jürgen' },
          ],
          answer: 'c',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Vertrauenswürdige Nachrichten im Zeitalter von KI und Social Media',
            cards: [
              {
                key: 'a',
                title: 'Tobias (27, Krankenpfleger im Schichtdienst)',
                meta: 'Medienforum · vor 2 Stunden',
                de: 'Im Krankenhausalltag mit wechselnden Schichten verlasse ich mich auf die Nachrichten-App des öffentlich-rechtlichen Rundfunks und höre auf der Rückfahrt in der S-Bahn kurze Audio-Zusammenfassungen. Die Kommentarspalten unter Artikeln klappe ich allerdings grundsätzlich nicht mehr auf, weil mich der aggressive Ton anonymer Konten nur unnötig aufwühlt. Wie gefährlich ungeprüfte Clips sein können, habe ich kürzlich selbst auf meiner Station erlebt: Ein älterer Patient hatte nach einem angeblichen Ärztetipp aus einem Kurzvideo eigenmächtig seine Herztabletten abgesetzt und musste notfallmäßig eingeliefert werden.',
                marks: [
                  ['Die Kommentarspalten unter Artikeln klappe ich allerdings grundsätzlich nicht mehr auf', 'answer'],
                  ['Wie gefährlich ungeprüfte Clips sein können, habe ich kürzlich selbst auf meiner Station erlebt: Ein älterer Patient hatte nach einem angeblichen Ärztetipp aus einem Kurzvideo eigenmächtig seine Herztabletten abgesetzt', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (24, Masterstudentin der Medieninformatik)',
                meta: 'Medienforum · gestern',
                de: 'Für meine Masterarbeit teste ich regelmäßig, wie überzeugend KI-Programme heute Straßenszenen oder Protestfotos aus dem Nichts erzeugen können. Dabei fällt mir auf, dass selbst technisch versierte Kommilitonen beim flüchtigen Scrollen auf dem Smartphone offensichtliche Bildfehler übersehen. Sehr wertvoll finde ich deshalb unser studentisches Campusradio, bei dem wir praktisch lernen, jede Meldung durch zwei unabhängige Quellen abzusichern. Von den großen Plattformen wünsche ich mir außerdem, dass künstlich erzeugte oder stark bearbeitete Bilder unübersehbar direkt im Bildrahmen markiert werden, statt den Hinweis im Kleingedruckten zu verstecken.',
                marks: [
                  ['selbst technisch versierte Kommilitonen beim flüchtigen Scrollen auf dem Smartphone offensichtliche Bildfehler übersehen', 'answer'],
                  ['unser studentisches Campusradio, bei dem wir praktisch lernen, jede Meldung durch zwei unabhängige Quellen abzusichern', 'answer'],
                  ['dass künstlich erzeugte oder stark bearbeitete Bilder unübersehbar direkt im Bildrahmen markiert werden, statt den Hinweis im Kleingedruckten zu verstecken', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Anja Bergmann (49, Bildredakteurin bei einer Regionalzeitung)',
                meta: 'Medienforum · vor 2 Tagen',
                de: 'Als Bildredakteurin prüfe ich jeden Tag dutzende eingesandte Fotos, bevor sie in Druck oder ins Netz gehen. Durch knappe Verlagsbudgets wird diese Kontrollarbeit unter wachsendem Zeitdruck immer anstrengender. Was mich zudem enorm ärgert: Zahlreiche private Online-Kanäle schnappen sich unsere mühsam vor Ort recherchierten Lokalgeschichten und verbreiten sie unter eigenem Namen weiter, ohne die ursprüngliche Quelle zu nennen oder einen Cent zu zahlen. Gleichzeitig bin ich fest davon überzeugt, dass ein offen platzierter Korrekturhinweis bei einem eigenen Fehler unsere Glaubwürdigkeit nicht schwächt, sondern nachhaltig stärkt.',
                marks: [
                  ['Als Bildredakteurin prüfe ich jeden Tag dutzende eingesandte Fotos', 'clue'],
                  ['Zahlreiche private Online-Kanäle schnappen sich unsere mühsam vor Ort recherchierten Lokalgeschichten und verbreiten sie unter eigenem Namen weiter, ohne die ursprüngliche Quelle zu nennen', 'answer'],
                  ['dass ein offen platzierter Korrekturhinweis bei einem eigenen Fehler unsere Glaubwürdigkeit nicht schwächt, sondern nachhaltig stärkt', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Jürgen (62, selbstständiger Buchhändler)',
                meta: 'Medienforum · vor 4 Tagen',
                de: 'Seit zwanzig Jahren abonniere ich bewusst zwei gedruckte Tageszeitungen unterschiedlicher politischer Richtung, um nicht in einer einzigen Sichtweise stecken zu bleiben. Podcasts habe ich jahrelang als modische Spielerei abgetan – erst als mir meine Tochter eine hervorragende wöchentliche Hintergrundsendung im Radio empfahl, habe ich dieses Format wirklich schätzen gelernt. Sorge bereitet mir jedoch die neue soziale Trennung beim Zugang zu Fakten: Während verlässliche Qualitätsartikel meist hinter teuren Bezahlschranken verschwinden, sind reißerische, einseitige Portale rund um die Uhr gratis zugänglich und erreichen weit mehr Menschen in meiner Nachbarschaft.',
                marks: [
                  ['Podcasts habe ich jahrelang als modische Spielerei abgetan – erst als mir meine Tochter eine hervorragende wöchentliche Hintergrundsendung im Radio empfahl, habe ich dieses Format wirklich schätzen gelernt', 'answer'],
                  ['Während verlässliche Qualitätsartikel meist hinter teuren Bezahlschranken verschwinden, sind reißerische, einseitige Portale rund um die Uhr gratis zugänglich und erreichen weit mehr Menschen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer bedauert, dass geprüfte Qualitätsartikel hinter Bezahlschranken oft weniger Menschen erreichen als kostenlose einseitige Portale?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja Bergmann' },
              { key: 'd', label: 'd', text: 'Jürgen' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Geld-Stichwort-Falle (c vs. d)',
              en: 'Money-keyword split (c vs. d)',
              ne: 'पैसा शब्दमा झुक्किने जाल (c बनाम d)',
            },
            evidence: 'Während verlässliche Qualitätsartikel meist hinter teuren Bezahlschranken verschwinden, sind reißerische, einseitige Portale rund um die Uhr gratis zugänglich und erreichen weit mehr Menschen',
            explain: {
              en: 'Anja mentions tight publisher budgets, whereas Jürgen explicitly worries that paywalls hide reliable journalism while sensational partisan portals remain free and reach more neighbors.',
              ne: 'Anja ले पत्रिकाको कम बजेटको कुरा गर्छिन्, तर भरपर्दा लेख पेवाल पछाडि लुक्दा नि:शुल्क एकपक्षीय पोर्टल धेरै मान्छेमा पुगेको चिन्ता Jürgen (d) ले गरेका छन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer beobachtet, dass selbst technisch kundige junge Menschen beim schnellen Scrollen manipulierte Bilder übersehen?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja Bergmann' },
              { key: 'd', label: 'd', text: 'Jürgen' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Bild-Stichwort-Falle (b vs. c)',
              en: 'Image-keyword split (b vs. c)',
              ne: 'तस्बिर शब्दमा झुक्किने जाल (b बनाम c)',
            },
            evidence: 'dass selbst technisch versierte Kommilitonen beim flüchtigen Scrollen auf dem Smartphone offensichtliche Bildfehler übersehen.',
            explain: {
              en: 'Both Lakshmi and Anja deal with images, but Lakshmi notes from her master’s research that even tech-savvy fellow students miss clear image flaws when scrolling quickly.',
              ne: 'दुवैले तस्बिरको कुरा गर्छन्, तर फोनमा छिटो स्क्रोल गर्दा प्रविधि जान्ने साथीहरूले पनि प्रस्ट गल्ती नदेखेको अनुभव लक्ष्मी श्रेष्ठ (b) को हो।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer schildert ein reales Beispiel aus der eigenen Arbeit, bei dem ein irreführendes Video gesundheitliche Folgen hatte?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja Bergmann' },
              { key: 'd', label: 'd', text: 'Jürgen' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Praxis-Vorfall-Zuordnung',
              en: 'Real-life incident match',
              ne: 'आफ्नै कार्यस्थलको घटना पहिचान',
            },
            evidence: 'Ein älterer Patient hatte nach einem angeblichen Ärztetipp aus einem Kurzvideo eigenmächtig seine Herztabletten abgesetzt und musste notfallmäßig eingeliefert werden.',
            explain: {
              en: 'Nurse Tobias describes an older patient admitted as an emergency after stopping his heart medication based on a fake medical short video.',
              ne: 'नर्स Tobias ले छोटा भिडियोको नक्कली डाक्टरी सल्लाह मानेर मुटुको औषधि छाड्दा बिरामी आकस्मिक भर्ना हुनुपरेको घटना सुनाएका छन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer vertritt die Ansicht, dass transparent veröffentlichte Richtigstellungen das Vertrauen in eine Redaktion vergrößern?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja Bergmann' },
              { key: 'd', label: 'd', text: 'Jürgen' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Redaktions-Haltung-Suche',
              en: 'Editorial-transparency match',
              ne: 'सम्पादकीय पारदर्शिताको धारणा',
            },
            evidence: 'dass ein offen platzierter Korrekturhinweis bei einem eigenen Fehler unsere Glaubwürdigkeit nicht schwächt, sondern nachhaltig stärkt.',
            explain: {
              en: 'Picture editor Anja Bergmann firmly believes that visible correction boxes strengthen rather than weaken editorial credibility.',
              ne: 'गल्ती हुँदा खुलस्त सुधार सूचना छाप्दा मिडियाको विश्वसनीयता घट्दैन बरु झन् बलियो हुन्छ भन्ने धारणा Anja Bergmann (c) को हो।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer fordert eine deutlich sichtbare Kennzeichnung künstlicher Bilder direkt im Bild statt in kaum lesbaren Hinweisen?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja Bergmann' },
              { key: 'd', label: 'd', text: 'Jürgen' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Forderung-vs.-Beobachtung',
              en: 'Platform-demand match',
              ne: 'स्पष्ट माग छुट्याउने प्रश्न',
            },
            evidence: 'dass künstlich erzeugte oder stark bearbeitete Bilder unübersehbar direkt im Bildrahmen markiert werden, statt den Hinweis im Kleingedruckten zu verstecken.',
            explain: {
              en: 'Lakshmi calls on major platforms to mark AI-generated or heavily edited images unmistakably inside the image frame instead of hiding labels in fine print.',
              ne: 'सानो अक्षरमा लुकाउनुको सट्टा तस्बिरकै फ्रेममा प्रस्ट देखिने गरी AI चिह्न राख्नुपर्छ भन्ने माग लक्ष्मी श्रेष्ठ (b) को हो।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer hat ein anfangs abgelehntes Audio-Nachrichtenformat erst durch eine familiäre Empfehlung für sich entdeckt?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja Bergmann' },
              { key: 'd', label: 'd', text: 'Jürgen' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Audio-Stichwort-Falle (a vs. d)',
              en: 'Audio-keyword split (a vs. d)',
              ne: 'अडियो शब्दमा झुक्किने जाल (a बनाम d)',
            },
            evidence: 'Podcasts habe ich jahrelang als modische Spielerei abgetan – erst als mir meine Tochter eine hervorragende wöchentliche Hintergrundsendung im Radio empfahl, habe ich dieses Format wirklich schätzen gelernt.',
            explain: {
              en: 'Tobias also listens to audio news summaries, but only Jürgen dismissed podcasts for years until his daughter recommended a weekly radio background show.',
              ne: 'Tobias ले पनि अडियो समाचार सुन्छन्, तर पहिले पडकास्टलाई बेवास्ता गर्ने र छोरीको सुझावपछि मन पराउन थालेका Jürgen (d) हुन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer meidet aus Ärger über die aggressive Stimmung bewusst die Leser-Kommentare unter Nachrichten?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja Bergmann' },
              { key: 'd', label: 'd', text: 'Jürgen' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Verhaltens-Detail',
              en: 'Reading-habit detail',
              ne: 'समाचार पढ्ने बानीको विवरण',
            },
            evidence: 'Die Kommentarspalten unter Artikeln klappe ich allerdings grundsätzlich nicht mehr auf, weil mich der aggressive Ton anonymer Konten nur unnötig aufwühlt.',
            explain: {
              en: 'Tobias deliberately never opens comment sections beneath articles because the aggressive tone of anonymous accounts upsets him.',
              ne: 'अज्ञात खाताको आक्रामक भाषाले तनाव दिने भएकाले लेखमुनिका कमेन्ट कहिल्यै नखोल्ने व्यक्ति Tobias (a) हुन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer ärgert sich darüber, dass private Kanäle fremde Lokalrecherchen ohne Quellenangabe für sich übernehmen?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja Bergmann' },
              { key: 'd', label: 'd', text: 'Jürgen' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Quellen-Stichwort-Falle (b vs. c)',
              en: 'Source-keyword split (b vs. c)',
              ne: 'स्रोत शब्दमा झुक्किने जाल (b बनाम c)',
            },
            evidence: 'Zahlreiche private Online-Kanäle schnappen sich unsere mühsam vor Ort recherchierten Lokalgeschichten und verbreiten sie unter eigenem Namen weiter, ohne die ursprüngliche Quelle zu nennen',
            explain: {
              en: 'Anja Bergmann complains that private online channels copy her newspaper’s local investigations under their own name without credit or payment.',
              ne: 'आफूले मेहनत गरेर खोजेका स्थानीय समाचार निजी च्यानलले स्रोत नखुलाई र पैसा नदिई आफ्नै नाममा फैलाएकोमा Anja Bergmann (c) को गुनासो छ।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer hebt hervor, wie hilfreich ein praktisches Medienprojekt an der Hochschule für das Prüfen von Quellen ist?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja Bergmann' },
              { key: 'd', label: 'd', text: 'Jürgen' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Praxis-Lernen-Zuordnung',
              en: 'Campus-practice match',
              ne: 'कलेजको प्रयोगात्मक सिकाइ पहिचान',
            },
            evidence: 'Sehr wertvoll finde ich deshalb unser studentisches Campusradio, bei dem wir praktisch lernen, jede Meldung durch zwei unabhängige Quellen abzusichern.',
            explain: {
              en: 'Lakshmi praises her university’s student campus radio for teaching hands-on verification with two independent sources.',
              ne: 'कलेजको क्याम्पस रेडियोमा हरेक समाचार दुई स्वतन्त्र स्रोतबाट जाँच्ने व्यावहारिक सीप सिकेको कुरा लक्ष्मी श्रेष्ठ (b) ले बताएकी छन्।',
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
          'Sie lesen in einem Wissenschaftsmagazin einen Artikel über KI-generierte Bilder, geklonte Stimmen und gefälschte Videos. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Über ein Jahrhundert lang galt ein scharfes Foto oder ein Video als nahezu unbestreitbarer Beweis für ein Ereignis.“ → passt vor den Kontrast „Mit den rasanten Fortschritten …“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Wenn das Auge trügt: Wie Deepfakes unseren Umgang mit Bildern verändern',
            subhead: 'Synthetische Fotos, geklonte Stimmen und gefälschte Videoclips stellen Redaktionen, Behörden und Familien vor neue Prüfaufgaben',
            paragraphs: [
              {
                de: 'Über ein Jahrhundert lang galt ein scharfes Foto oder ein Video als nahezu unbestreitbarer Beweis für ein Ereignis. Mit den schnellen Fortschritten generativer KI-Modelle zerbricht diese alte Gewissheit jedoch in rasantem Tempo. [10] Dadurch gelangt täglich eine kaum noch überschaubare Flut künstlicher Aufnahmen in Messenger-Gruppen und soziale Netzwerke.',
                marks: [
                  ['zerbricht diese alte Gewissheit jedoch in rasantem Tempo', 'clue'],
                  ['Dadurch gelangt täglich eine kaum noch überschaubare Flut künstlicher Aufnahmen', 'clue'],
                ],
              },
              {
                de: 'Längst beschränkt sich das Problem nicht mehr auf politische Wahlkämpfe oder bekannte Persönlichkeiten. Auch im privaten Alltag häufen sich Betrugsfälle, bei denen Kriminelle die Stimme von Angehörigen am Telefon täuschend echt nachahmen und angebliche Notlagen vortäuschen. [11] Verbraucherschützer raten Familien deshalb zu einfachen Vorsichtsmaßnahmen wie einem vorab vereinbarten Codewort oder einem kurzen Rückruf über die gespeicherte Nummer.',
                marks: [
                  ['die Stimme von Angehörigen am Telefon täuschend echt nachahmen', 'clue'],
                  ['Verbraucherschützer raten Familien deshalb zu einfachen Vorsichtsmaßnahmen', 'answer'],
                ],
              },
              {
                de: 'Für journalistische Redaktionen bedeutet diese Entwicklung eine tiefgreifende Veränderung der täglichen Arbeit. Ein verwackeltes Augenzeugenvideo aus einem Krisengebiet lässt sich heute nicht mehr ohne gründliche Prüfung in die Abendnachrichten übernehmen. [12] Diese sorgfältige Gegenprüfung kostet zwar wertvolle Minuten im Wettlauf um die erste Meldung, bewahrt das Publikum aber vor folgenschweren Fehlberichten.',
                marks: [
                  ['nicht mehr ohne gründliche Prüfung in die Abendnachrichten übernehmen', 'clue'],
                  ['Diese sorgfältige Gegenprüfung kostet zwar wertvolle Minuten', 'answer'],
                ],
              },
              {
                de: 'Um echte Aufnahmen künftig leichter von künstlichen zu unterscheiden, arbeiten Kamerahersteller und Medienhäuser gemeinsam an digitalen Herkunftsnachweisen, die direkt bei der Aufnahme in die Bilddatei eingebettet werden. [13] Fachleute betonen daher, dass technische Prüfsiegel nur ein Baustein sein können und niemals die kritische Einordnung durch den Menschen ersetzen.',
                marks: [
                  ['arbeiten Kamerahersteller und Medienhäuser gemeinsam an digitalen Herkunftsnachweisen', 'clue'],
                  ['Fachleute betonen daher, dass technische Prüfsiegel nur ein Baustein sein können', 'answer'],
                ],
              },
              {
                de: 'Noch heimtückischer als der Glaube an einzelne Fälschungen ist nach Ansicht vieler Soziologen das genau umgekehrte Phänomen: ein pauschales Misstrauen gegenüber sämtlichen Bildern und Berichten. [14] Greift diese bequeme Haltung immer weiter um sich, verliert eine demokratische Gesellschaft nach und nach ihre gemeinsame faktische Gesprächsgrundlage.',
                marks: [
                  ['ein pauschales Misstrauen gegenüber sämtlichen Bildern und Berichten', 'clue'],
                  ['Greift diese bequeme Haltung immer weiter um sich', 'answer'],
                ],
              },
              {
                de: 'Trotz aller Risiken wäre lähmende Ratlosigkeit fehl am Platz, denn einfache Alltagsroutinen bieten bereits einen erstaunlich wirksamen Schutz. [15] So entscheidet am Ende nicht allein die Software über unsere Wahrnehmung der Wirklichkeit, sondern die bewusste Aufmerksamkeit der Menschen vor dem Bildschirm.',
                marks: [
                  ['einfache Alltagsroutinen bieten bereits einen erstaunlich wirksamen Schutz', 'clue'],
                  ['die bewusste Aufmerksamkeit der Menschen vor dem Bildschirm', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Sobald ein Foto jedoch als Bildschirmfoto gesichert oder über bestimmte Plattformen neu hochgeladen wird, gehen diese eingebetteten Herkunftsdaten oft wieder verloren.',
              },
              {
                key: 'b',
                de: 'Bereits wenige Sekunden einer öffentlichen Sprachnachricht genügen manchen Programmen, um Tonfall und Sprechrhythmus einer Person verblüffend genau nachzubilden.',
              },
              {
                key: 'c',
                de: 'In historischen Fotoarchiven werden empfindliche Glasplatten noch heute bei konstant niedriger Luftfeuchtigkeit aufbewahrt.',
              },
              {
                key: 'd',
                de: 'Wer bei außergewöhnlichen Bildern zuerst nach seriösen Zweitquellen sucht, statt impulsiv auf „Teilen“ zu drücken, nimmt vielen Fälschungen sofort die Wirkung.',
              },
              {
                key: 'e',
                de: 'Selbst alltägliche Nutzer ohne Programmierkenntnisse können inzwischen per kurzem Textbefehl fotorealistische Szenen in wenigen Sekunden erschaffen.',
              },
              {
                key: 'f',
                de: 'Zugleich verzeichnen klassische Fotogeschäfte eine leicht steigende Nachfrage nach analogen Sofortbildkameras für private Hochzeiten.',
              },
              {
                key: 'g',
                de: 'Größere Medienhäuser beschäftigen daher spezialisierte Verifikationsteams, die Wetterdaten, Schattenwürfe und Straßenzüge genau mit Satellitenkarten abgleichen.',
              },
              {
                key: 'h',
                de: 'Geraten echte Dokumente oder unbequeme Aussagen unter Druck, lässt sich ein berechtigter Vorwurf heute schnell mit dem Ruf „alles KI-Fälschung“ abweisen.',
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
              de: 'Ursache-Folge-Brücke („Dadurch …“)',
              en: 'Cause-result bridge (“Dadurch”)',
              ne: 'कारण-परिणाम पुल (“Dadurch”)',
            },
            evidence: 'zerbricht diese alte Gewissheit jedoch in rasantem Tempo. [10] Dadurch gelangt täglich eine kaum noch überschaubare Flut künstlicher Aufnahmen',
            explain: {
              en: 'Sentence e explains that everyday users can generate photorealistic scenes in seconds via text prompts, which directly triggers “Dadurch gelangt täglich eine … Flut künstlicher Aufnahmen”.',
              ne: 'वाक्य e ले सामान्य मान्छेले पनि केही सेकेन्डमै फोटो बनाउन सक्ने बताउँछ, जसले लगत्तैको “Dadurch” (त्यसैले दैनिक कृत्रिम फोटोको बाढी आउँछ) सँग सिधा जोड्छ।',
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
            answer: 'b',
            trapTag: {
              de: 'Themenanker (Stimmenklon)',
              en: 'Topic-anchor lock (voice cloning)',
              ne: 'विषय-संकेत मिलान (आवाज नक्कल)',
            },
            evidence: 'die Stimme von Angehörigen am Telefon täuschend echt nachahmen ... [11] Verbraucherschützer raten Familien deshalb zu einfachen Vorsichtsmaßnahmen',
            explain: {
              en: 'Only sentence b deals with voice cloning (a few seconds of a voice message suffice to copy tone and rhythm), explaining why consumer advocates urge families to use codewords.',
              ne: 'वाक्य b ले मात्र केही सेकेन्डको भ्वाइस मेसेजबाटै आवाज नक्कल गर्न सकिने बताउँछ, जसले परिवारलाई कोडवर्ड राख्न दिइएको सुझावसँग जोड्छ।',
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
              de: 'Referenz-Anker („Diese sorgfältige Gegenprüfung“)',
              en: 'Back-reference lock (“Diese sorgfältige Gegenprüfung”)',
              ne: 'पछिल्लो सर्वनाम संकेत जाँच',
            },
            evidence: 'nicht mehr ohne gründliche Prüfung in die Abendnachrichten übernehmen. [12] Diese sorgfältige Gegenprüfung kostet zwar wertvolle Minuten',
            explain: {
              en: 'Sentence g introduces newsroom verification teams matching weather, shadows, and streets against satellite maps — exactly what “Diese sorgfältige Gegenprüfung” points back to.',
              ne: 'वाक्य g ले समाचारगृहका प्रमाणित गर्ने टोलीले मौसम र छाया स्याटेलाइट नक्सासँग भिडाउने कुरा बताउँछ, जसलाई लगत्तै “Diese sorgfältige Gegenprüfung” ले जनाउँछ।',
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
            answer: 'a',
            trapTag: {
              de: 'Kontrast-Kette („jedoch“ → „daher“)',
              en: 'Contrast-to-conclusion chain (“jedoch” → “daher”)',
              ne: 'विपरीत र निष्कर्षको शृंखला',
            },
            evidence: 'an digitalen Herkunftsnachweisen, die direkt bei der Aufnahme in die Bilddatei eingebettet werden. [13] Fachleute betonen daher, dass technische Prüfsiegel nur ein Baustein sein können',
            explain: {
              en: 'Sentence a directly picks up “eingebettete Herkunftsdaten” and adds the limitation (“jedoch” — screenshots strip them), unlocking “Fachleute betonen daher …” afterward.',
              ne: 'वाक्य a ले अघिल्लो “eingebettete Herkunftsdaten” समातेर स्क्रिनसट गर्दा ती डेटा हराउने सीमा देखाउँछ, जसले लगत्तैको “daher” खोल्छ।',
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
              de: 'Begriffs-Anker („diese bequeme Haltung“)',
              en: 'Summary-noun reference (“diese bequeme Haltung”)',
              ne: '“diese bequeme Haltung” संकेत मिलान',
            },
            evidence: 'ein pauschales Misstrauen gegenüber sämtlichen Bildern und Berichten. [14] Greift diese bequeme Haltung immer weiter um sich',
            explain: {
              en: 'Sentence h illustrates blanket distrust: brushing off real evidence with a quick cry of “all AI fake” — which the next sentence labels “diese bequeme Haltung”.',
              ne: 'वाक्य h ले साँच्चैको प्रमाणलाई पनि “सबै AI फेक हो” भनेर सजिलै पन्छाउने प्रवृत्ति देखाउँछ, जसलाई अर्को वाक्यले “diese bequeme Haltung” भनेको छ।',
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
            answer: 'd',
            trapTag: {
              de: 'Ablenker-Ausschluss (c & f)',
              en: 'Off-topic distractor check (c & f)',
              ne: 'प्रसंगबाहिरका वाक्य (c र f) हटाउने जाँच',
            },
            evidence: 'einfache Alltagsroutinen bieten bereits einen erstaunlich wirksamen Schutz. [15] So entscheidet am Ende nicht allein die Software über unsere Wahrnehmung',
            explain: {
              en: 'Sentence d gives the concrete everyday routine promised right before [15] (checking serious second sources before hitting share). Sentences c (glass plates in archives) and f (wedding instant cameras) do not fit anywhere.',
              ne: 'वाक्य d ले [15] अघि भनिएको सरल दैनिक बानी (सेयर गर्नुअघि दोस्रो भरपर्दो स्रोत जाँच्ने) स्पष्ट पार्छ। वाक्य c र f विषयबाहिरका जाल हुन्।',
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
          'Sie lesen in einer Wochenzeitung einen Artikel über die Krise des Lokaljournalismus und neue Wege für regionale Redaktionen. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Stille im Rathaus: Was passiert, wenn die letzte Lokalzeitung verschwindet?',
            subhead: 'Immer mehr ländliche Kreise drohen zu „Nachrichtenwüsten“ zu werden – doch neue Kooperationsmodelle zeigen unerwartete Auswege',
            paragraphs: [
              {
                de: 'In vielen deutschen Kleinstädten gehörte der Lokalreporter mit Notizblock jahrzehntelang so selbstverständlich zum Straßenbild wie der Wochenmarkt. Heute betreut nicht selten ein einziger Redakteur gleich drei Gemeinden parallel. Zwar machten den Verlagen zuletzt auch stark gestiegene Papierpreise und Engpässe bei den Zustellern zu schaffen, doch der eigentliche wirtschaftliche Einbruch begann deutlich früher: Als Immobilien-, Auto- und Stellenanzeigen nach und nach zu spezialisierten Internetportalen abwanderten, brach das wichtigste finanzielle Fundament der regionalen Zeitungen weg.',
                marks: [
                  ['zuletzt auch stark gestiegene Papierpreise und Engpässe bei den Zustellern', 'trap'],
                  ['Als Immobilien-, Auto- und Stellenanzeigen nach und nach zu spezialisierten Internetportalen abwanderten, brach das wichtigste finanzielle Fundament der regionalen Zeitungen weg', 'answer'],
                ],
              },
              {
                de: 'Welche Folgen dieses Ausdünnen für das Zusammenleben hat, untersuchen Politikwissenschaftler inzwischen unter dem Begriff „Nachrichtenwüsten“. In Landkreisen, aus denen sich eigenständige Lokalredaktionen zurückgezogen haben, sinkt nachweislich die Wahlbeteiligung bei Kommunalwahlen, und es bewerben sich spürbar weniger Bürger für ehrenamtliche Gemeinderäte. Zugleich beobachten Haushaltsforscher in solchen Regionen höhere Ausgaben bei öffentlichen Aufträgen – schlicht weil kaum noch jemand regelmäßig auf der Zuschauerbank sitzt und Vergaben kritisch hinterfragt.',
                marks: [
                  ['sinkt nachweislich die Wahlbeteiligung bei Kommunalwahlen', 'answer'],
                  ['höhere Ausgaben bei öffentlichen Aufträgen – schlicht weil kaum noch jemand regelmäßig auf der Zuschauerbank sitzt und Vergaben kritisch hinterfragt', 'answer'],
                ],
              },
              {
                de: 'Bleibt eine Region ohne professionelle Berichterstattung zurück, entsteht keineswegs schlichte Stille. In die Lücke stoßen nicht etwa überregionale Qualitätszeitungen, die gar nicht über das Personal vor Ort verfügen, sondern kostenlose städtische Amtsblätter sowie offene Nachbarschaftsgruppen in sozialen Netzwerken. Dort stehen jedoch offizielle Verlautbarungen der Verwaltung ohne kritische Nachfragen unmittelbar neben ungeprüften Gerüchten, die sich bei Streitfragen blitzschnell hochschaukeln.',
                marks: [
                  ['nicht etwa überregionale Qualitätszeitungen', 'trap'],
                  ['kostenlose städtische Amtsblätter sowie offene Nachbarschaftsgruppen in sozialen Netzwerken. Dort stehen jedoch offizielle Verlautbarungen der Verwaltung ohne kritische Nachfragen unmittelbar neben ungeprüften Gerüchten', 'answer'],
                ],
              },
              {
                de: 'Dass es auch anders geht, zeigt seit drei Jahren ein ungewöhnliches Bündnis von fünf kleinen Familienverlagen in Niedersachsen. Statt weiter jeder für sich teure Technik und eine eigene Mantelredaktion für Bundespolitik zu bezahlen, bündelten die Häuser diese überregionalen Aufgaben in einem gemeinsamen Verbund. Die eingesparten Mittel fließen nun vollständig in die lokalen Teams vor Ort, sodass wieder feste Reporter regelmäßig über Gemeinderäte, Schulprojekte und Vereinsleben berichten können.',
                marks: [
                  ['bündelten die Häuser diese überregionalen Aufgaben in einem gemeinsamen Verbund', 'clue'],
                  ['Die eingesparten Mittel fließen nun vollständig in die lokalen Teams vor Ort, sodass wieder feste Reporter regelmäßig über Gemeinderäte, Schulprojekte und Vereinsleben berichten können', 'answer'],
                ],
              },
              {
                de: 'Parallel dazu entstehen in größeren Städten gemeinnützige Online-Redaktionen, die sich über Stiftungen und freiwillige Fördermitglieder finanzieren. Gründerin Mira Hoffmann zieht nach zwei Jahren eine differenzierte Bilanz: Für langfristige Recherchen zu Umweltproblemen oder Wohnungsbau funktioniere dieses Modell hervorragend und erreiche viele junge Leser. Da Stiftungsgelder jedoch fast immer zeitlich befristet seien, lasse sich die tägliche, kleinteilige Berichterstattung aus allen Stadtteilen damit allein nur schwer absichern.',
                marks: [
                  ['Für langfristige Recherchen zu Umweltproblemen oder Wohnungsbau funktioniere dieses Modell hervorragend', 'trap'],
                  ['Da Stiftungsgelder jedoch fast immer zeitlich befristet seien, lasse sich die tägliche, kleinteilige Berichterstattung aus allen Stadtteilen damit allein nur schwer absichern', 'answer'],
                ],
              },
              {
                de: 'Die Rettung der lokalen Öffentlichkeit gelingt daher weder durch wehmütige Rückkehr zu alten Print-Monopolen noch durch die Hoffnung, ehrenamtliche Bürgerblogs könnten professionelle Recherche ersetzen. Erst ein tragfähiges Zusammenspiel aus bezahltem digitalem Lokaljournalismus, klugen Redaktionskooperationen und transparenter öffentlicher Infrastrukturförderung sorgt dafür, dass im Rathaus auch künftig genau hingeschaut wird.',
                marks: [
                  ['weder durch wehmütige Rückkehr zu alten Print-Monopolen noch durch die Hoffnung, ehrenamtliche Bürgerblogs könnten professionelle Recherche ersetzen', 'clue'],
                  ['ein tragfähiges Zusammenspiel aus bezahltem digitalem Lokaljournalismus, klugen Redaktionskooperationen und transparenter öffentlicher Infrastrukturförderung', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Was löste laut dem ersten Absatz den eigentlichen wirtschaftlichen Einbruch der Regionalzeitungen aus?',
            options: [
              { key: 'a', label: 'a', text: 'Die vor Kurzem stark gestiegenen Preise für Zeitungspapier.' },
              { key: 'b', label: 'b', text: 'Die Abwanderung lukrativer Kleinanzeigen zu spezialisierten Online-Portalen.' },
              { key: 'c', label: 'c', text: 'Der zunehmende Mangel an geschulten Zeitungsausträgern.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Jüngst-vs.-Eigentlich-Falle',
              en: 'Recent-pressure vs. root-cause trap',
              ne: 'भर्खरको समस्या र मुख्य जरा छुट्याउने जाल',
            },
            evidence: 'doch der eigentliche wirtschaftliche Einbruch begann deutlich früher: Als Immobilien-, Auto- und Stellenanzeigen nach und nach zu spezialisierten Internetportalen abwanderten, brach das wichtigste finanzielle Fundament der regionalen Zeitungen weg.',
            explain: {
              en: 'Paper prices and delivery shortages hurt recently (“zuletzt”), but the true collapse started earlier when real-estate, car, and job classifieds moved to online portals.',
              ne: 'कागजको भाउ र वितरकको कमी भर्खरको समस्या मात्र हो; असली आर्थिक संकट त घरजग्गा, गाडी र जागिरका विज्ञापन अनलाइन पोर्टलमा सरेपछि सुरु भएको हो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Welche Folgen stellen Forscher in sogenannten „Nachrichtenwüsten“ fest?',
            options: [
              { key: 'a', label: 'a', text: 'Weniger Menschen wählen kommunal, und öffentliche Aufträge werden oft teurer.' },
              { key: 'b', label: 'b', text: 'Es melden sich besonders viele Freiwillige für die Arbeit im Gemeinderat.' },
              { key: 'c', label: 'c', text: 'Kommunale Haushalte sparen mangels Berichterstattung erhebliche Kosten ein.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Gegenteil-Daten-Falle',
              en: 'Opposite-findings trap',
              ne: 'उल्टो नतिजाको जाल',
            },
            evidence: 'sinkt nachweislich die Wahlbeteiligung bei Kommunalwahlen ... beobachten Haushaltsforscher in solchen Regionen höhere Ausgaben bei öffentlichen Aufträgen',
            explain: {
              en: 'Without local desks, fewer citizens vote or run for council, and public spending on contracts rises due to a lack of critical scrutiny.',
              ne: 'स्थानीय पत्रकार नहुँदा स्थानीय चुनावमा मतदान घट्छ, परिषद्मा उठ्ने मान्छे कम हुन्छन् र अनुगमन नहुँदा सार्वजनिक ठेक्कामा खर्च झन् बढ्छ।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Was füllt laut dem dritten Absatz die Lücke, wenn professionelle Lokalzeitungen wegfallen?',
            options: [
              { key: 'a', label: 'a', text: 'Überregionale Qualitätszeitungen mit neuen örtlichen Büros.' },
              { key: 'b', label: 'b', text: 'Geprüfte Diskussionsrunden unabhängiger Wissenschaftler.' },
              { key: 'c', label: 'c', text: 'Städtische Mitteilungsblätter ohne kritische Fragen sowie unkontrollierte Online-Gruppen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Nicht-etwa-Falle',
              en: '“Not X, but Y” contrast trap',
              ne: '“nicht etwa” विपरीत संकेतको जाल',
            },
            evidence: 'kostenlose städtische Amtsblätter sowie offene Nachbarschaftsgruppen in sozialen Netzwerken. Dort stehen jedoch offizielle Verlautbarungen der Verwaltung ohne kritische Nachfragen unmittelbar neben ungeprüften Gerüchten',
            explain: {
              en: 'National papers lack local staff (“nicht etwa”); instead, uncritical municipal bulletins and rumor-prone neighborhood social-media groups fill the void.',
              ne: 'राष्ट्रिय पत्रिकासँग स्थानीय कर्मचारी हुँदैनन्; खाली ठाउँ चाहिँ प्रश्न नसोध्ने नगरपालिकाको बुलेटिन र हल्ला फैलिने अनलाइन समूहले लिन्छन्।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Worin liegt der Vorteil des Kooperationsmodells der fünf Verlage in Niedersachsen?',
            options: [
              { key: 'a', label: 'a', text: 'Durch geteilte überregionale Kosten bleibt mehr Geld für feste Reporter vor Ort.' },
              { key: 'b', label: 'b', text: 'Sie berichten überhaupt nicht mehr über bundespolitische Themen.' },
              { key: 'c', label: 'c', text: 'Sie haben ihre Redaktionen vollständig in eine einzige Großstadt verlegt.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Mittel-und-Zweck-Verständnis',
              en: 'Means-and-goal precision',
              ne: 'उपाय र उद्देश्य छुट्याउने प्रश्न',
            },
            evidence: 'bündelten die Häuser diese überregionalen Aufgaben in einem gemeinsamen Verbund. Die eingesparten Mittel fließen nun vollständig in die lokalen Teams vor Ort',
            explain: {
              en: 'They still cover national politics together via a shared desk and shared tech, redirecting the savings into keeping dedicated reporters active in local villages.',
              ne: 'उनीहरूले राष्ट्रिय समाचार र प्रविधिको खर्च सँगै बाँडेर बचत भएको पूरै पैसा गाउँ-सहरका स्थानीय रिपोर्टर जोगाउन लगाए।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Welche Grenze sieht Mira Hoffmann bei stiftungsfinanzierten Online-Redaktionen?',
            options: [
              { key: 'a', label: 'a', text: 'Das Modell eignet sich kaum für längere Recherchen zu Umwelt- und Wohnungsfragen.' },
              { key: 'b', label: 'b', text: 'Befristete Fördergelder sichern die tägliche Routineberichterstattung nur schwer ab.' },
              { key: 'c', label: 'c', text: 'Junge Leserinnen und Leser zeigen an gemeinnützigen Portalen wenig Interesse.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Stärke-vs.-Schwäche-Falle',
              en: 'Strength-vs.-limit trap',
              ne: 'सबल पक्ष र कमजोरी छुट्याउने जाल',
            },
            evidence: 'Da Stiftungsgelder jedoch fast immer zeitlich befristet seien, lasse sich die tägliche, kleinteilige Berichterstattung aus allen Stadtteilen damit allein nur schwer absichern.',
            explain: {
              en: 'Long investigations and reaching young readers are strengths; the real limitation is that time-limited foundation grants rarely fund daily routine coverage of every district.',
              ne: 'लामा खोजमूलक समाचार र युवा पाठक तान्नु यसको सबल पक्ष हो; सीमित अवधिको अनुदानले दैनिक स्थानीय रिपोर्टिङ धान्न गाह्रो हुनु मुख्य सीमा हो।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welches Fazit zieht der Artikel im Schlussabsatz?',
            options: [
              { key: 'a', label: 'a', text: 'Ehrenamtliche Bürgerblogs können professionelle Lokalzeitungen vollständig ersetzen.' },
              { key: 'b', label: 'b', text: 'Lokaljournalismus kann nur überleben, wenn alte gedruckte Monopole zurückkehren.' },
              { key: 'c', label: 'c', text: 'Nur ein Zusammenspiel aus Digitalabos, Kooperationen und neutraler Förderung sichert lokale Kontrolle.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weder-noch-Schlussfolgerung',
              en: 'Neither-nor balanced conclusion',
              ne: '“weder … noch” सन्तुलित निष्कर्ष',
            },
            evidence: 'Erst ein tragfähiges Zusammenspiel aus bezahltem digitalem Lokaljournalismus, klugen Redaktionskooperationen und transparenter öffentlicher Infrastrukturförderung sorgt dafür, dass im Rathaus auch künftig genau hingeschaut wird.',
            explain: {
              en: 'The conclusion rejects both returning to print monopolies and relying on unpaid citizen blogs, arguing for a mix of paid digital local news, cooperation, and transparent infrastructure support.',
              ne: 'लेखले पुराना छापा एकाधिकार र स्वयंसेवी ब्लग दुवै अस्वीकार गर्दै डिजिटल सब्स्क्रिप्सन, सहकार्य र पारदर्शी पूर्वाधार सहयोगको संयोजनमा जोड दिन्छ।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollten soziale Netzwerke erst ab 16 Jahren mit verpflichtender Altersprüfung erlaubt sein?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag c).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand glaubt, dass eine feste Altersgrenze Jugendliche vor Schlafmangel und schädlichen Schönheitsvergleichen schützt.',
          options: [],
          answer: 'c (Dr. Sabine Krenn, 48)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Altersgrenze ab 16 für soziale Netzwerke',
            cards: [
              {
                key: 'a',
                title: 'Jonas (16)',
                meta: 'Kommentar a',
                de: 'Ein pauschales Verbot ab sechzehn klingt auf dem Papier einfach, geht aber völlig an unserer Realität vorbei. Wer Vierzehn- und Fünfzehnjährige einfach aussperrt, treibt sie doch bloß über Umgehungsprogramme auf noch unreguliertere Ausweich-Plattformen, wo überhaupt niemand mehr aufpasst. Viel klüger wären geschützte Jugendkonten ohne süchtig machendes Endlos-Scrollen.',
                marks: [
                  ['treibt sie doch bloß über Umgehungsprogramme auf noch unreguliertere Ausweich-Plattformen', 'answer'],
                  ['geschützte Jugendkonten ohne süchtig machendes Endlos-Scrollen', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Gisela (61)',
                meta: 'Kommentar b',
                de: 'Mir bereitet weniger die Alterszahl selbst Bauchschmerzen als die technische Umsetzung der Pflichtprüfung. Wenn plötzlich jede Bürgerin ihren Personalausweis oder ein Gesichtsfoto hochladen muss, um sich einzuloggen, gerät auch der Datenschutz von Erwachsenen ernsthaft in Gefahr – und anonymes Mitlesen bei heiklen politischen Themen wird faktisch abgeschafft.',
                marks: [
                  ['ihren Personalausweis oder ein Gesichtsfoto hochladen muss', 'clue'],
                  ['gerät auch der Datenschutz von Erwachsenen ernsthaft in Gefahr', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Dr. Sabine Krenn (48)',
                meta: 'Kommentar c · Beispiel (0)',
                de: 'In meiner kinderärztlichen Praxis sehe ich jede Woche erschöpfte Dreizehnjährige, die bis nach Mitternacht vor kurzen Videoclips sitzen und sich ständig mit künstlich geglätteten Körperbildern vergleichen. Eine klare Grenze ab sechzehn Jahren schützt ein Gehirn im Wachstum spürbar vor Schlafmangel und Dauerstress.',
                marks: [
                  ['schützt ein Gehirn im Wachstum spürbar vor Schlafmangel und Dauerstress', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Farid (35)',
                meta: 'Kommentar d',
                de: 'Als Vater zweier Kinder befürworte ich eine gesetzliche Altersgrenze ausdrücklich. Momentan stehen einzelne Eltern auf verlorenem Posten: Sobald zwanzig Kinder in der Klasse auf derselben Plattform chatten, entsteht ein gewaltiger Gruppendruck. Eine für alle verbindliche Regel nimmt endlich diesen täglichen Kampf aus den Familien heraus.',
                marks: [
                  ['entsteht ein gewaltiger Gruppendruck', 'clue'],
                  ['Eine für alle verbindliche Regel nimmt endlich diesen täglichen Kampf aus den Familien heraus', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Tabea (19)',
                meta: 'Kommentar e',
                de: 'In der Debatte vergessen viele Erwachsene, wie unterschiedlich Lebenswelten sind. Ich bin in einem kleinen Dorf aufgewachsen, wo niemand meine Interessen teilte. Über moderierte Online-Gruppen habe ich mit fünfzehn Gleichgesinnte, wertvolle Tipps zur Ausbildungssuche und echten Rückhalt gefunden – ein totales Verbot würde gerade Jugendlichen auf dem Land wichtige Kontakte abschneiden.',
                marks: [
                  ['in einem kleinen Dorf aufgewachsen', 'clue'],
                  ['Über moderierte Online-Gruppen habe ich mit fünfzehn Gleichgesinnte, wertvolle Tipps zur Ausbildungssuche und echten Rückhalt gefunden – ein totales Verbot würde gerade Jugendlichen auf dem Land wichtige Kontakte abschneiden', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Markus (42)',
                meta: 'Kommentar f',
                de: 'Ich merke das vor allem bei uns in der Werkstatt: Seit unser Chef im letzten Frühjahr vereinbart hat, dass private Smartphones während der Arbeitszeit im Spind bleiben, passieren deutlich weniger Flüchtigkeitsfehler an den Maschinen und alle sind mittags viel schneller mit ihren Aufträgen fertig.',
                marks: [
                  ['private Smartphones während der Arbeitszeit im Spind bleiben', 'trap'],
                  ['deutlich weniger Flüchtigkeitsfehler an den Maschinen', 'trap'],
                ],
              },
              {
                key: 'g',
                title: 'Elena (29)',
                meta: 'Kommentar g',
                de: 'Warum bestrafen wir eigentlich junge Menschen mit Zugangsverboten, statt endlich die Plattformbetreiber selbst zur Verantwortung zu ziehen? Statt Jugendliche auszusperren, sollte die Politik empfindliche Geldstrafen gegen manipulative Funktionen wie automatisches Weiterlaufen, tägliche Druck-Meldungen und gezielte Werbung an Minderjährige verhängen.',
                marks: [
                  ['Statt Jugendliche auszusperren', 'clue'],
                  ['empfindliche Geldstrafen gegen manipulative Funktionen wie automatisches Weiterlaufen, tägliche Druck-Meldungen und gezielte Werbung an Minderjährige verhängen', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Stefan (53)',
                meta: 'Kommentar h',
                de: 'Bei Führerscheinen, Kinofilmen ab sechzehn oder dem Verkauf von Alkohol akzeptiert unsere Gesellschaft klare Altersgrenzen völlig selbstverständlich als Jugendschutz und nicht als Bevormundung. Es leuchtet mir schlicht nicht ein, weshalb ausgerechnet hochkommerzielle, auf maximale Verweildauer getrimmte Netzwerke eine Ausnahme bleiben sollten.',
                marks: [
                  ['Bei Führerscheinen, Kinofilmen ab sechzehn oder dem Verkauf von Alkohol akzeptiert unsere Gesellschaft klare Altersgrenzen völlig selbstverständlich', 'answer'],
                  ['weshalb ausgerechnet hochkommerzielle, auf maximale Verweildauer getrimmte Netzwerke eine Ausnahme bleiben sollten', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer fürchtet, dass verpflichtende Ausweis- oder Gesichtsprüfungen auch die Privatsphäre erwachsener Nutzer gefährden?',
            options: [
              { key: 'a', label: 'a', text: 'Jonas' },
              { key: 'b', label: 'b', text: 'Gisela' },
              { key: 'c', label: 'c', text: 'Dr. Sabine Krenn' },
              { key: 'd', label: 'd', text: 'Farid' },
              { key: 'e', label: 'e', text: 'Tabea' },
              { key: 'f', label: 'f', text: 'Markus' },
              { key: 'g', label: 'g', text: 'Elena' },
              { key: 'h', label: 'h', text: 'Stefan' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Umsetzungs-Kritik-Zuordnung',
              en: 'Privacy-implementation match',
              ne: 'प्राइभेसी र परिचयपत्र जाँचको चिन्ता',
            },
            evidence: 'Wenn plötzlich jede Bürgerin ihren Personalausweis oder ein Gesichtsfoto hochladen muss, um sich einzuloggen, gerät auch der Datenschutz von Erwachsenen ernsthaft in Gefahr',
            explain: {
              en: 'Gisela (b) worries that uploading ID cards or face scans puts adults’ privacy and anonymous reading at serious risk.',
              ne: 'नागरिकता वा अनुहारको फोटो अपलोड गर्नुपर्दा वयस्कहरूको पनि डेटा सुरक्षा जोखिममा पर्छ भन्ने चिन्ता Gisela (b) को हो।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer zieht einen Vergleich zu längst anerkannten Jugendschutzgrenzen in anderen Bereichen des Alltags?',
            options: [
              { key: 'a', label: 'a', text: 'Jonas' },
              { key: 'b', label: 'b', text: 'Gisela' },
              { key: 'c', label: 'c', text: 'Dr. Sabine Krenn' },
              { key: 'd', label: 'd', text: 'Farid' },
              { key: 'e', label: 'e', text: 'Tabea' },
              { key: 'f', label: 'f', text: 'Markus' },
              { key: 'g', label: 'g', text: 'Elena' },
              { key: 'h', label: 'h', text: 'Stefan' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Analogie-Erkennung',
              en: 'Everyday-analogy match',
              ne: 'अरू क्षेत्रसँगको तुलना पहिचान',
            },
            evidence: 'Bei Führerscheinen, Kinofilmen ab sechzehn oder dem Verkauf von Alkohol akzeptiert unsere Gesellschaft klare Altersgrenzen völlig selbstverständlich als Jugendschutz',
            explain: {
              en: 'Stefan (h) compares a social-media age floor to driving licenses, age-16 movies, and alcohol laws that society accepts as normal youth protection.',
              ne: 'ड्राइभिङ लाइसेन्स, सिनेमा र मदिरामा जस्तै सामाजिक सञ्जालमा पनि उमेर सीमा हुनु सामान्य बाल-सुरक्षा हो भन्ने तर्क Stefan (h) को हो।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer warnt davor, dass ein strenges Verbot Jugendliche lediglich auf noch unkontrolliertere Ausweich-Angebote lenkt?',
            options: [
              { key: 'a', label: 'a', text: 'Jonas' },
              { key: 'b', label: 'b', text: 'Gisela' },
              { key: 'c', label: 'c', text: 'Dr. Sabine Krenn' },
              { key: 'd', label: 'd', text: 'Farid' },
              { key: 'e', label: 'e', text: 'Tabea' },
              { key: 'f', label: 'f', text: 'Markus' },
              { key: 'g', label: 'g', text: 'Elena' },
              { key: 'h', label: 'h', text: 'Stefan' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Kontra-Argument-Split (a vs. g)',
              en: 'Opposing-reasons split (a vs. g)',
              ne: 'विरोधका फरक कारण छुट्याउने (a बनाम g)',
            },
            evidence: 'Wer Vierzehn- und Fünfzehnjährige einfach aussperrt, treibt sie doch bloß über Umgehungsprogramme auf noch unreguliertere Ausweich-Plattformen, wo überhaupt niemand mehr aufpasst.',
            explain: {
              en: 'Jonas (a) warns that locking out 14- and 15-year-olds pushes them via workarounds onto unregulated niche platforms with zero oversight.',
              ne: 'कडाइका साथ रोक्दा १४–१५ वर्षका किशोरहरू झन् नियमन नभएका वैकल्पिक प्लेटफर्मतिर लाग्छन् भन्ने चेतावनी Jonas (a) को हो।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer verspricht sich von einer einheitlichen gesetzlichen Grenze Entlastung für Eltern angesichts von Gruppendruck?',
            options: [
              { key: 'a', label: 'a', text: 'Jonas' },
              { key: 'b', label: 'b', text: 'Gisela' },
              { key: 'c', label: 'c', text: 'Dr. Sabine Krenn' },
              { key: 'd', label: 'd', text: 'Farid' },
              { key: 'e', label: 'e', text: 'Tabea' },
              { key: 'f', label: 'f', text: 'Markus' },
              { key: 'g', label: 'g', text: 'Elena' },
              { key: 'h', label: 'h', text: 'Stefan' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Eltern-Perspektive',
              en: 'Parent-relief match',
              ne: 'अभिभावकको समस्या पहिचान',
            },
            evidence: 'Sobald zwanzig Kinder in der Klasse auf derselben Plattform chatten, entsteht ein gewaltiger Gruppendruck. Eine für alle verbindliche Regel nimmt endlich diesen täglichen Kampf aus den Familien heraus.',
            explain: {
              en: 'Father Farid (d) welcomes a common legal limit because individual parents cannot fight class-wide peer pressure on their own.',
              ne: 'कक्षाका अरू साथीका कारण आउने दबाब एक्लो अभिभावकले धान्न नसक्ने भएकाले साझा कानुनले घरको झगडा कम गर्छ भन्ने धारणा Farid (d) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer fordert lieber gesetzliche Strafen gegen manipulative App-Funktionen, statt Jugendliche auszusperren?',
            options: [
              { key: 'a', label: 'a', text: 'Jonas' },
              { key: 'b', label: 'b', text: 'Gisela' },
              { key: 'c', label: 'c', text: 'Dr. Sabine Krenn' },
              { key: 'd', label: 'd', text: 'Farid' },
              { key: 'e', label: 'e', text: 'Tabea' },
              { key: 'f', label: 'f', text: 'Markus' },
              { key: 'g', label: 'g', text: 'Elena' },
              { key: 'h', label: 'h', text: 'Stefan' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Design-Kritik-Split (a vs. g)',
              en: 'Platform-fines vs. youth-accounts split',
              ne: 'प्लेटफर्म जरिवाना र युवा खाता छुट्याउने',
            },
            evidence: 'Statt Jugendliche auszusperren, sollte die Politik empfindliche Geldstrafen gegen manipulative Funktionen wie automatisches Weiterlaufen, tägliche Druck-Meldungen und gezielte Werbung an Minderjährige verhängen.',
            explain: {
              en: 'Elena (g) wants lawmakers to fine tech companies heavily for autoplay, push pressure, and targeted youth ads instead of banning teens.',
              ne: 'युवालाई रोक्नुको सट्टा अटोप्ले र लक्षित विज्ञापनजस्ता लत लगाउने फिचरमा कम्पनीलाई कडा जरिवाना लगाउनुपर्छ भन्ने Elena (g) हुन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer weist darauf hin, dass Online-Gruppen für Jugendliche in abgelegenen Orten wichtigen sozialen Rückhalt geben?',
            options: [
              { key: 'a', label: 'a', text: 'Jonas' },
              { key: 'b', label: 'b', text: 'Gisela' },
              { key: 'c', label: 'c', text: 'Dr. Sabine Krenn' },
              { key: 'd', label: 'd', text: 'Farid' },
              { key: 'e', label: 'e', text: 'Tabea' },
              { key: 'f', label: 'f', text: 'Markus' },
              { key: 'g', label: 'g', text: 'Elena' },
              { key: 'h', label: 'h', text: 'Stefan' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Ablenker-Falle (Markus f)',
              en: 'Off-topic distractor check (Markus f)',
              ne: 'प्रसंगबाहिरको कमेन्ट (f) बाट जोगिने',
            },
            evidence: 'Über moderierte Online-Gruppen habe ich mit fünfzehn Gleichgesinnte, wertvolle Tipps zur Ausbildungssuche und echten Rückhalt gefunden – ein totales Verbot würde gerade Jugendlichen auf dem Land wichtige Kontakte abschneiden.',
            explain: {
              en: 'Tabea (e) shares how online groups gave her peers, apprenticeship advice, and support while growing up in a small village. (Markus f is the unused distractor about workplace smartphone lockers.)',
              ne: 'सानो गाउँमा हुर्किँदा अनलाइन समूहबाट समान रुचिका साथी र तालिमको सल्लाह पाएको अनुभव Tabea (e) को हो। (Markus f कारखानाको फोन नियमबारे भएकाले बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus den Redaktions- und Transparenzrichtlinien eines digitalen Nachrichtenportals. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Redaktions- und Transparenzrichtlinien der „Stadtpost Online“ (Auszug)',
            subhead: 'Verbindliche Grundsätze für den Einsatz neuer Technik, Korrekturen und die Diskussionskultur im Netz',
            paragraphs: [
              {
                de: '(28) · Anwendungen der künstlichen Intelligenz dürfen in unserer Redaktion ausschließlich unterstützend eingesetzt werden – etwa zum Transkribieren aufgezeichneter Interviews oder zum Übersetzen öffentlicher Dokumente. Das Erfinden von Zitaten sowie das Erzeugen fotorealistischer Nachrichtenszenen sind streng untersagt. Wird eine symbolische Illustration oder eine datengestützte Zusammenfassung mithilfe von KI erstellt, muss direkt oberhalb des Beitrags ein gut sichtbarer Transparenzhinweis stehen; die rechtliche und inhaltliche Verantwortung trägt stets eine namentlich genannte Redakteurin oder ein Redakteur.',
                marks: [
                  ['Anwendungen der künstlichen Intelligenz dürfen in unserer Redaktion ausschließlich unterstützend eingesetzt werden', 'answer'],
                  ['Übersetzen öffentlicher Dokumente', 'trap'],
                  ['muss direkt oberhalb des Beitrags ein gut sichtbarer Transparenzhinweis stehen', 'answer'],
                  ['Verantwortung trägt stets eine namentlich genannte Redakteurin oder ein Redakteur', 'clue'],
                ],
              },
              {
                de: '(29) · Unterläuft der Redaktion nach der Veröffentlichung ein sachlicher Fehler bei Namen, Zahlen oder Zusammenhängen, darf der Text niemals stillschweigend ausgetauscht werden. Jede inhaltliche Änderung wird deutlich sichtbar am Anfang oder Ende des Artikels mit genauem Datum, Uhrzeit und kurzer Erklärung der vorherigen Angabe dokumentiert. Betrifft eine Falschdarstellung zentrale Aussagen über Personen oder Vereine, erscheint zusätzlich eine gesonderte Richtigstellung auf der Startseite sowie in der Korrekturspalte der gedruckten Ausgabe.',
                marks: [
                  ['Unterläuft der Redaktion nach der Veröffentlichung ein sachlicher Fehler', 'answer'],
                  ['darf der Text niemals stillschweigend ausgetauscht werden', 'clue'],
                  ['mit genauem Datum, Uhrzeit und kurzer Erklärung der vorherigen Angabe dokumentiert', 'answer'],
                  ['gesonderte Richtigstellung auf der Startseite sowie in der Korrekturspalte der gedruckten Ausgabe', 'answer'],
                ],
              },
              {
                de: '(30) · Registrierte Leserinnen und Leser sind ausdrücklich eingeladen, unter unseren Beiträgen sachlich mitzudiskutieren; auch scharfe Kritik an politischen Beschlüssen oder an unserer eigenen Berichterstattung bleibt willkommen. Persönliche Beleidigungen, ungeprüfte Behauptungen über Privatpersonen sowie wiederholte automatisierte Werbebeiträge werden von unserem Moderationsteam jedoch ohne Vorwarnung entfernt. Wer eine Löschung für unberechtigt hält, kann binnen sieben Tagen eine kurze schriftliche Überprüfung durch die Leseranwaltschaft beantragen.',
                marks: [
                  ['unter unseren Beiträgen sachlich mitzudiskutieren', 'answer'],
                  ['Persönliche Beleidigungen, ungeprüfte Behauptungen über Privatpersonen sowie wiederholte automatisierte Werbebeiträge werden von unserem Moderationsteam jedoch ohne Vorwarnung entfernt', 'answer'],
                  ['Überprüfung durch die Leseranwaltschaft beantragen', 'clue'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Honorarsätze und Abrechnungsfristen für freie Journalistinnen' },
              { key: 'b', de: 'Grundsätze für sachliche Leserkommentare und deren Moderation' },
              { key: 'c', de: 'Vollständiges Verbot von Übersetzungsprogrammen im Redaktionsalltag' },
              { key: 'd', de: 'Regeln zur Nutzung und Kennzeichnung künstlicher Intelligenz' },
              { key: 'e', de: 'Urheberrechte beim Verkauf historischer Archivfotos an Verlage' },
              { key: 'f', de: 'Datenschutz bei der Kündigung digitaler Zeitungsabonnements' },
              { key: 'g', de: 'Transparenter Umgang mit Fehlern und nachträglichen Korrekturen' },
              { key: 'h', de: 'Abschaltung sämtlicher Kommentarspalten vor kommunalen Wahlen' },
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
            answer: 'd',
            trapTag: {
              de: 'Gegenteil-Detail-Falle (Titel c)',
              en: 'Opposite-detail trap (heading c)',
              ne: 'उल्टो नियमको जाल (शीर्षक c)',
            },
            evidence: 'Anwendungen der künstlichen Intelligenz dürfen in unserer Redaktion ausschließlich unterstützend eingesetzt werden ... muss direkt oberhalb des Beitrags ein gut sichtbarer Transparenzhinweis stehen',
            explain: {
              en: 'Paragraph (28) defines allowed vs. forbidden AI uses and requires visible labeling above the article, matching heading d. Heading c is the exact opposite — translating public documents is allowed.',
              ne: 'अनुच्छेद (28) ले AI प्रयोगको सीमा र लेखको माथि स्पष्ट संकेत राख्नुपर्ने नियम बताउँछ, जुन शीर्षक d सँग मिल्छ। शीर्षक c उल्टो हो किनकि अनुवादमा सहयोग लिन पाइन्छ।',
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
            answer: 'g',
            trapTag: {
              de: 'Gesamt-Inhalt-Abdeckung',
              en: 'Full-section coverage check',
              ne: 'पूरै अनुच्छेद समेट्ने शीर्षक',
            },
            evidence: 'Unterläuft der Redaktion nach der Veröffentlichung ein sachlicher Fehler ... darf der Text niemals stillschweigend ausgetauscht werden. Jede inhaltliche Änderung wird deutlich sichtbar ... mit genauem Datum, Uhrzeit und kurzer Erklärung der vorherigen Angabe dokumentiert.',
            explain: {
              en: 'Paragraph (29) forbids silent edits and mandates timestamped transparency notes and formal corrections whenever errors occur, matching heading g directly.',
              ne: 'अनुच्छेद (29) ले गल्ती सुटुक्क सच्याउन नपाइने र मिति-समयसहित स्पष्ट सुधार सूचना राख्नुपर्ने नियम बताउँछ, जुन शीर्षक g सँग ठ्याक्कै मिल्छ।',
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
            answer: 'b',
            trapTag: {
              de: 'Extrem-Überschrift-Falle (Titel h)',
              en: 'Extreme-heading trap (heading h)',
              ne: 'अतिवादी शीर्षकको जाल (शीर्षक h)',
            },
            evidence: 'unter unseren Beiträgen sachlich mitzudiskutieren ... Persönliche Beleidigungen, ungeprüfte Behauptungen über Privatpersonen sowie wiederholte automatisierte Werbebeiträge werden von unserem Moderationsteam jedoch ohne Vorwarnung entfernt.',
            explain: {
              en: 'Paragraph (30) welcomes factual debate and explains moderation rules plus the 7-day appeal process, matching heading b. Heading h invents shutting down comments before elections.',
              ne: 'अनुच्छेद (30) ले शिष्ट बहसको स्वागत गर्दै अपमान वा स्पाम हटाउने र ७ दिनभित्र पुनरावेदन गर्ने नियम बताउँछ (शीर्षक b)। चुनावअघि कमेन्ट बन्द गर्ने कुरा पाठमै छैन।',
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
          'Sie schreiben einen Forumsbeitrag für ein gesellschaftliches Online-Portal zum Thema „Nachrichten über soziale Medien – Chance für junge Menschen oder Gefahr für die Demokratie?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf einen logischen Aufbau mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung dazu, ob soziale Medien als Hauptnachrichtenquelle geeignet sind.',
            en: 'State your opinion on whether social media are suitable as a main news source.',
            ne: 'सामाजिक सञ्जाल समाचारको मुख्य स्रोत बन्न उपयुक्त छ कि छैन भन्नेबारे आफ्नो धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum viele junge Menschen sich vor allem über soziale Netzwerke informieren.',
            en: 'Give reasons why many young people get their news mainly through social networks.',
            ne: 'धेरै युवाहरूले किन मुख्य रूपमा सामाजिक सञ्जालबाट समाचार पढ्छन् वा हेर्छन् भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie weitere Möglichkeiten, sich im Alltag verlässlich über aktuelle Ereignisse zu informieren.',
            en: 'Name other reliable ways to stay informed about current events in everyday life.',
            ne: 'दैनिक जीवनमा भरपर्दो समाचार थाहा पाउने अरू उपायहरू उल्लेख गर्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser alternativen Informationswege.',
            en: 'Explain the advantages of these alternative ways of getting news.',
            ne: 'ती वैकल्पिक समाचार माध्यमका फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 bullets addressed thoroughly with clear reasons and concrete examples. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस तर्क र उदाहरणसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Logical 4-paragraph structure with strong B2 connectors (“Zwar … dennoch”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको संरचना र “Zwar … dennoch”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend” जस्ता B2 संयोजक।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Clean verb-final subordinate clauses (“weil”, “obwohl”, “sodass”), accurate case endings, and reliable passive/infinitive constructions.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सही वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B2 media-literacy terms (“Empfehlungsalgorithmen”, “Falschmeldungen”, “Quellenprüfung”, “Hintergrundberichte”) without repeating “gut / schlecht / wichtig”.',
            ne: '“gut / schlecht / wichtig” नदोहोर्‍याई “Empfehlungsalgorithmen”, “Falschmeldungen”, “Quellenprüfung”, “Hintergrundberichte” जस्ता B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der Debatte über Nachrichten in sozialen Medien halte ich diese Plattformen als alleinige Informationsquelle für sehr problematisch. Zwar eröffnen sie jungen Menschen einen niederschwelligen Zugang zu politischen Themen, dennoch fördern Empfehlungsalgorithmen häufig Empörung, Einseitigkeit und ungeprüfte Falschmeldungen, was die demokratische Urteilsbildung ernsthaft gefährdet.

Dass trotzdem immer mehr junge Menschen Neuigkeiten fast ausschließlich über soziale Netzwerke beziehen, hat nachvollziehbare Gründe. Einerseits sind diese Kanäle kostenlos, jederzeit auf dem Smartphone abrufbar und bereiten komplexe Ereignisse in kurzen, anschaulichen Clips auf; andererseits werden Beiträge dort direkt im Freundeskreis geteilt und diskutiert.

Darüber hinaus gibt es jedoch deutlich verlässlichere Wege, um sich im Alltag aktuell zu informieren. Dazu zählen insbesondere die werbefreien Nachrichten-Apps und täglichen Podcasts öffentlich-rechtlicher Sender sowie digitale Angebote seriöser überregionaler und lokaler Tageszeitungen.

Der größte Vorteil dieser alternativen Medien liegt in ihrer transparenten Quellenprüfung und inhaltlichen Tiefe. Statt auf reißerische Schlagzeilen zu setzen, ordnen ausgebildete Journalistinnen und Journalisten Zusammenhänge sachlich ein, beleuchten unterschiedliche Perspektiven und korrigieren Fehler offen. Zusammenfassend sollten soziale Medien höchstens als erster Anstoß dienen, niemals aber Qualitätsjournalismus ersetzen.`,
          marks: [
            ['halte ich diese Plattformen als alleinige Informationsquelle für sehr problematisch', 'answer'],
            ['fördern Empfehlungsalgorithmen häufig Empörung, Einseitigkeit und ungeprüfte Falschmeldungen', 'clue'],
            ['Einerseits sind diese Kanäle kostenlos, jederzeit auf dem Smartphone abrufbar', 'answer'],
            ['andererseits werden Beiträge dort direkt im Freundeskreis geteilt und diskutiert', 'answer'],
            ['Darüber hinaus gibt es jedoch deutlich verlässlichere Wege', 'clue'],
            ['Nachrichten-Apps und täglichen Podcasts öffentlich-rechtlicher Sender sowie digitale Angebote seriöser überregionaler und lokaler Tageszeitungen', 'answer'],
            ['Der größte Vorteil dieser alternativen Medien liegt in ihrer transparenten Quellenprüfung und inhaltlichen Tiefe', 'answer'],
            ['Zusammenfassend sollten soziale Medien höchstens als erster Anstoß dienen, niemals aber Qualitätsjournalismus ersetzen', 'clue'],
          ],
          why: {
            en: '171 words. Gives each of the 4 bullets its own cohesive paragraph, balances pros and risks with nuanced B2 connectors (“Zwar … dennoch”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”), and uses sharp media vocabulary (“Empfehlungsalgorithmen”, “Quellenprüfung”, “Urteilsbildung”).',
            ne: '१७१ शब्द। चारै बुँदालाई एक-एक सन्तुलित अनुच्छेद दिइएको छ, “Zwar … dennoch” र “Einerseits … andererseits” जस्ता B2 संयोजक तथा सटीक मिडिया शब्दावलीले लेखलाई पूर्ण अंकयोग्य बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde soziale Medien für Nachrichten nicht so gut, weil es dort viele falsche Informationen gibt. Das ist schlecht für die Demokratie, denn junge Leute glauben oft alles sofort.

Viele Jugendliche benutzen diese Apps, weil sie sowieso immer am Handy sind und alles kostenlos ist. Außerdem sind die Videos sehr kurz und nicht langweilig.

Man kann auch andere Medien nutzen. Zum Beispiel kann man abends Nachrichten im Fernsehen schauen oder eine Zeitung lesen. Das ist besser, weil dort alles stimmt und man mehr lernt. Deshalb sollten junge Menschen nicht nur im Internet Nachrichten lesen.`,
          marks: [
            ['nicht so gut, weil es dort viele falsche Informationen gibt', 'trap'],
            ['weil sie sowieso immer am Handy sind und alles kostenlos ist', 'clue'],
            ['Man kann auch andere Medien nutzen', 'trap'],
            ['Das ist besser, weil dort alles stimmt und man mehr lernt', 'trap'],
          ],
          why: {
            en: 'Only 94 words (well under the 150-word B2 benchmark), relies on repetitive A2/B1 phrasing (“nicht so gut”, “schlecht”, “besser”, “weil”-chains), overgeneralizes (“weil dort alles stimmt”), and leaves bullet 4 underdeveloped.',
            ne: 'जम्मा ९४ शब्द मात्र छ (१५० शब्दको लक्ष्यभन्दा धेरै कम), “gut / schlecht / besser” र “weil” मात्र दोहोरिएका छन्, बुँदा ४ सतही छ र B2 स्तरका संयोजक पुगेका छैनन्।',
          },
        },
        protocol: [
          {
            label: { en: '1. Four balanced blocks', ne: '१. चार सन्तुलित अनुच्छेद' },
            en: 'Budget ~40–45 words per bullet so you comfortably reach 165–185 words with every point clearly developed.',
            ne: 'हरेक बुँदालाई ~४०–४५ शब्द छुट्याउनुहोस् ताकि चारै बुँदा स्पष्ट समेटिएर १६५–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Show nuance with connectors', ne: '२. सन्तुलित संयोजक चलाउनुहोस्' },
            en: 'Pair “Zwar … dennoch”, “Einerseits … andererseits”, and “Statt … zu …” to show genuine B2 argumentation rather than black-and-white slogans.',
            ne: '“Zwar … dennoch”, “Einerseits … andererseits” र “Statt … zu …” प्रयोग गरेर एकपक्षीय नाराको सट्टा सन्तुलित B2 तर्क देखाउनुहोस्।',
          },
          {
            label: { en: '3. Final 5-minute check', ne: '३. अन्तिम ५ मिनेट जाँच' },
            en: 'Count total words (>150), check verb-final placement after “weil / dass / obwohl”, and verify capitalized nouns.',
            ne: 'शब्द संख्या (>१५०), सहायक वाक्यको अन्तिम क्रिया र नामको ठूलो अक्षर अनिवार्य जाँच्नुहोस्।',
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
          'Sie engagieren sich ehrenamtlich in der Nachbarschaftsinitiative „Offener Lerntreff im Westviertel“, die kostenlose Lern- und Medienhilfe für Jugendliche und Senioren anbietet. In der gestrigen Ausgabe der Lokalzeitung „Südstadt-Bote“ erschien ein Artikel über Ihr Projekt, der zwei fehlerhafte Angaben enthält: Dort stand, Ihr Verein erhalte 40.000 Euro städtische Fördergelder und verlange monatliche Teilnahmegebühren. Tatsächlich erhalten Sie jedoch nur 6.000 Euro aus dem Stadtteilfonds und alle Angebote sind vollständig kostenlos. Schreiben Sie eine formelle E-Mail an die Chefredakteurin Frau Kerstin Weber. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um eine zeitnahe Richtigstellung in der Druck- und Online-Ausgabe.',
            en: 'Politely request a timely correction in both the print and online editions. (Scrambled — put this 3rd, right after correcting the facts!)',
            ne: 'छापा र अनलाइन दुवै संस्करणमा छिट्टै सच्याइदिन शिष्ट अनुरोध गर्नुहोस्। (क्रम नमिलेको कार्ड — तथ्य सच्याएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Bieten Sie ein kurzes Gespräch oder einen Besuch vor Ort an und bedanken Sie sich im Voraus.',
            en: 'Offer a brief meeting or on-site visit and thank her in advance. (Put this 4th, right before signing off!)',
            ne: 'छोटो भेटघाट वा केन्द्र भ्रमणको प्रस्ताव राख्दै अग्रिम धन्यवाद दिनुहोस्। (बिदाइअघि चौथोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht und beziehen Sie sich auf den gestrigen Zeitungsartikel.',
            en: 'State why you are writing and refer to yesterday’s article. (Put this 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको कारण र हिजोको लेखको सन्दर्भ खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Stellen Sie die beiden fehlerhaften Angaben sachlich anhand der tatsächlichen Fakten richtig.',
            en: 'Correct both inaccurate claims factually using the true figures. (Put this 2nd, right after the occasion!)',
            ne: 'दुवै गलत जानकारीलाई वास्तविक तथ्यांकसहित शान्त र तथ्यपरक रूपमा सच्याउनुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled cards covered accurately with exact figures (€6,000 micro-grant, completely free workshops). Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड वास्तविक तथ्यांकसहित (६,००० युरो अनुदान र पूर्ण नि:शुल्क सेवा) समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reordered logically (Betreff → Anrede → Anlass → Richtigstellung der Fakten → Bitte um Korrektur → Gesprächsangebot & Dank → Grußformel) in a calm, factual tone.',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रममा मिलाउने (Betreff → विषय → तथ्य सच्याइ → सुधार अनुरोध → भेटघाट प्रस्ताव → बिदाइ) र शिष्ट शैली।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and clean Konjunktiv II.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको सानो अक्षर नियम र सही Konjunktiv II।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Appropriate formal press correspondence (“Berichterstattung”, “Richtigstellung”, “sachliche Ungenauigkeiten”, “überzeugen Sie sich gern persönlich”).',
            ne: 'औपचारिक पत्राचारका सटीक शब्द (“Berichterstattung”, “Richtigstellung”, “sachliche Ungenauigkeiten”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Bitte um Richtigstellung zum Artikel über den „Offenen Lerntreff im Westviertel“

Sehr geehrte Frau Weber,

vielen Dank für die gestrige Berichterstattung über unsere Nachbarschaftsinitiative im „Südstadt-Boten“. Leider haben sich in den Artikel zwei sachliche Fehler eingeschlichen, die ich gerne richtigstellen möchte.

Entgegen der gedruckten Angabe erhält unser Verein keine 40.000 Euro, sondern lediglich 6.000 Euro aus dem kommunalen Stadtteilfonds. Zudem erheben wir keinerlei monatliche Teilnahmegebühren; sämtliche Lern- und Medienangebote stehen Jugendlichen und Senioren vollständig kostenfrei offen.

Da diese unzutreffenden Zahlen bereits zu besorgten Nachfragen geführt haben, wäre ich Ihnen sehr dankbar, wenn Sie zeitnah eine kurze Richtigstellung in der Druck- und Online-Ausgabe veröffentlichen könnten.

Für Rückfragen oder einen persönlichen Besuch bei uns im Westviertel stehe ich Ihnen jederzeit gern zur Verfügung. Vielen Dank im Voraus für Ihre Mühe.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Bitte um Richtigstellung zum Artikel über den „Offenen Lerntreff im Westviertel“', 'clue'],
            ['vielen Dank für die gestrige Berichterstattung über unsere Nachbarschaftsinitiative im „Südstadt-Boten“', 'answer'],
            ['erhält unser Verein keine 40.000 Euro, sondern lediglich 6.000 Euro aus dem kommunalen Stadtteilfonds. Zudem erheben wir keinerlei monatliche Teilnahmegebühren', 'answer'],
            ['wäre ich Ihnen sehr dankbar, wenn Sie zeitnah eine kurze Richtigstellung in der Druck- und Online-Ausgabe veröffentlichen könnten', 'answer'],
            ['Für Rückfragen oder einen persönlichen Besuch bei uns im Westviertel stehe ich Ihnen jederzeit gern zur Verfügung. Vielen Dank im Voraus', 'answer'],
          ],
          why: {
            en: '134 words. Unscrambles the 4 cards cleanly (Card 3 → Card 4 → Card 1 → Card 2), stays diplomatic instead of angry, contrasts both wrong claims against the exact facts, requests both print and online corrections using Konjunktiv II (“wäre ich Ihnen sehr dankbar … könnten”), and finishes with a warm visit invitation.',
            ne: '१३४ शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रममा (३ → ४ → १ → २) मिलाइएको छ, रिसाउनुको सट्टा शिष्ट र तथ्यपरक भाषामा दुवै गल्ती सच्याइएको छ, अनि छापा र अनलाइन दुवैमा सुधार माग्दै केन्द्र भ्रमणको निम्तो दिइएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Weber,

Sie müssen sofort eine Korrektur drucken! Sie können uns auch mal besuchen kommen und danke schon mal. Ich schreibe wegen Ihrem Artikel gestern über unseren Lerntreff. Dort stehen ganz falsche Sachen über unser Geld, wir bekommen viel weniger und bei uns kostet es nichts. Bitte ändern Sie das schnell in der Zeitung.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Weber', 'trap'],
            ['Sie müssen sofort eine Korrektur drucken', 'trap'],
            ['Sie können uns auch mal besuchen kommen und danke schon mal', 'trap'],
            ['Ich schreibe wegen Ihrem Artikel gestern', 'clue'],
            ['Dort stehen ganz falsche Sachen über unser Geld', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 58 words (dangerously close to the 50-word cutoff). Keeps the scrambled card order (demanding a correction and offering a visit before mentioning which article!), uses informal “Hallo / Viele Grüße”, colloquial dative “wegen Ihrem Artikel” instead of genitive “wegen Ihres Artikels”, and pushy “Sie müssen”, omits the Betreff and exact numbers (€6,000 vs. €40,000), and forgets the online edition.',
            ne: 'जम्मा ५८ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक)। छरिएकै क्रममा लेख्दा कुन लेख हो नबताउँदै सुधार मागिएको छ, “Hallo / Viele Grüße” र “Sie müssen” अशिष्ट सुनिन्छ, “wegen Ihrem Artikel” मा कारक गल्ती छ, अनि Betreff र ठोस रकम छुटेको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Unscramble before writing', ne: '१. लेख्नुअघि कार्ड मिलाउनुहोस्' },
            en: 'Number the 4 cards logically (1 Article reference → 2 Factual corrections → 3 Polite correction request → 4 Visit offer & thanks).',
            ne: 'सुरुमै ४ कार्डको तर्कसंगत क्रम लेख्नुहोस् (१ लेख सन्दर्भ → २ तथ्य सुधार → ३ सच्याउने अनुरोध → ४ भेटघाट र धन्यवाद)।',
          },
          {
            label: { en: '2. Stay factual, not angry', ne: '२. रिसाहा होइन, तथ्यपरक बन्नुहोस्' },
            en: 'In formal press complaints, polite Konjunktiv II (“wäre ich Ihnen sehr dankbar, wenn … könnten”) scores far higher than harsh commands.',
            ne: 'औपचारिक गुनासोमा आदेश दिनुभन्दा शिष्ट Konjunktiv II (“wäre ich Ihnen sehr dankbar, wenn …”) ले धेरै अंक दिलाउँछ।',
          },
          {
            label: { en: '3. Check formal frame', ne: '३. औपचारिक ढाँचा जाँच्नुहोस्' },
            en: 'Include a clear Betreff, “Sehr geehrte Frau Weber,”, lowercase start on the next line, exact numbers, and “Mit freundlichen Grüßen” + full name.',
            ne: 'स्पष्ट Betreff, “Sehr geehrte Frau Weber,”, अर्को लाइन सानो अक्षरबाट सुरु, सही तथ्यांक र पूरा नामसहित बिदाइ जाँच्नुहोस्।',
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
        promptTitle: 'Thema: Sich im Alltag verlässlich informieren – Tageszeitung, Podcast, öffentlich-rechtliches Fernsehen oder soziale Netzwerke?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, sich im Alltag über aktuelle Nachrichten zu informieren.',
            cue: 'Tageszeitung · Nachrichten-Podcast · öffentlich-rechtliches Fernsehen · soziale Netzwerke',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Format, zeitlicher Aufwand, Kosten und Einbindung in den Alltag).',
            cue: 'Fokus: tägliche Nachrichten-Podcasts seriöser Redaktionen',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Stärken und Grenzen dieser gewählten Informationsquelle sachlich gegeneinander ab.',
            cue: 'Einerseits (flexibel, gründlich eingeordnet) … andererseits (keine Grafiken, Hörkonzentration nötig)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, bedanken Sie sich und reagieren Sie spontan auf Fragen von Gesprächspartner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – ich freue mich auf Ihre Fragen.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Vielen Dank für deinen klaren Vortrag! Hörst du Nachrichten-Podcasts eher morgens beim Fertigmachen oder abends, und wie vermeidest du, dabei gedanklich abzuschalten?',
            en: 'Thanks for your clear talk! Do you listen to news podcasts more in the morning while getting ready or in the evening, and how do you avoid zoning out?',
            ne: 'तपाईंको स्पष्ट प्रस्तुतिको लागि धन्यवाद! तपाईं समाचार पडकास्ट बिहान तयार हुँदा सुन्नुहुन्छ कि बेलुका, अनि सुन्दासुन्दै ध्यान अन्यत्र नजाओस् भनेर के गर्नुहुन्छ?',
          },
          {
            speaker: 'Prüferin (Frau Dr. Schäfer)',
            gender: 'female',
            de: 'Viele junge Berufstätige und Studierende sagen, sie hätten neben ihrem vollen Alltag schlicht keine Zeit für ausführliche Nachrichten. Was würden Sie ihnen raten?',
            en: 'Many young workers and students say they simply have no time for thorough news alongside a busy day. What would you advise them?',
            ne: 'धेरै युवा जागिरे र विद्यार्थीहरू व्यस्त दैनिकीमा विस्तृत समाचार पढ्ने समय नै हुँदैन भन्छन्। तपाईं उनीहरूलाई के सल्लाह दिनुहुन्छ?',
          },
          {
            speaker: 'Prüfer (Herr Neumann)',
            gender: 'male',
            de: 'Glauben Sie, dass der öffentlich-rechtliche Rundfunk in zehn Jahren noch eine ebenso große Rolle für verlässliche Informationen spielen wird wie heute?',
            en: 'Do you think public broadcasting will still play just as big a role for reliable news ten years from now as it does today?',
            ne: 'तपाईंको विचारमा आजको १० वर्षपछि पनि सार्वजनिक प्रसारण माध्यमको भरपर्दो समाचारमा अहिलेकै जत्तिकै ठूलो भूमिका रहला?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute der Frage nachgehen, wie man sich im Alltag trotz großer Informationsflut verlässlich informiert. Dafür stehen uns sehr unterschiedliche Wege offen: Man kann klassisch eine gedruckte oder digitale Tageszeitung lesen, abends die Hauptnachrichten im öffentlich-rechtlichen Fernsehen verfolgen, Nachrichten-Kanäle in sozialen Netzwerken abonnieren oder regelmäßig zu einem täglichen Nachrichten-Podcast greifen.',
            marks: [
              ['In meinem Vortrag möchte ich heute der Frage nachgehen', 'clue'],
              ['eine gedruckte oder digitale Tageszeitung lesen, abends die Hauptnachrichten im öffentlich-rechtlichen Fernsehen verfolgen, Nachrichten-Kanäle in sozialen Netzwerken abonnieren oder regelmäßig zu einem täglichen Nachrichten-Podcast greifen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich tägliche Nachrichten-Podcasts etablierter Redaktionen, weil sie für mich persönlich am besten in den Studienalltag passen. Solche Sendungen erscheinen meist früh am Morgen, dauern etwa fünfzehn bis zwanzig Minuten und fassen die drei wichtigsten Themen des Tages verständlich zusammen. Oft schaltet die Moderation direkt Korrespondentinnen und Korrespondenten vor Ort dazu, sodass man nicht bloß trockene Schlagzeilen hört, sondern echte Hintergründe – und die meisten Angebote sind sogar kostenfrei zugänglich.',
            marks: [
              ['Genauer vorstellen möchte ich tägliche Nachrichten-Podcasts etablierter Redaktionen', 'clue'],
              ['dauern etwa fünfzehn bis zwanzig Minuten und fassen die drei wichtigsten Themen des Tages verständlich zusammen', 'answer'],
              ['die meisten Angebote sind sogar kostenfrei zugänglich', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Möglichkeit. Ein großer Vorteil besteht darin, dass man Podcasts flexibel nebenbei auf dem Weg zur Hochschule oder beim Kochen hören kann, ohne von grellen Pop-ups oder aggressiven Kommentarspalten abgelenkt zu werden. Auf der anderen Seite fehlen beim reinen Zuhören Landkarten, Tabellen oder direkte Quellenlinks, die komplexe Zahlen erst richtig begreifbar machen. Außerdem lässt sich ein gehörter Absatz schlechter schnell nachschlagen als ein geschriebener Zeitungsartikel. Zusammenfassend finde ich eine Mischung ideal: morgens einen seriösen Podcast für den Überblick und am Wochenende eine gedruckte Zeitung für die Tiefe. Vielen Dank für Ihre Aufmerksamkeit – welche Fragen haben Sie?',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Möglichkeit', 'clue'],
              ['dass man Podcasts flexibel nebenbei auf dem Weg zur Hochschule oder beim Kochen hören kann, ohne von grellen Pop-ups oder aggressiven Kommentarspalten abgelenkt zu werden', 'answer'],
              ['Auf der anderen Seite fehlen beim reinen Zuhören Landkarten, Tabellen oder direkte Quellenlinks', 'answer'],
              ['Zusammenfassend finde ich eine Mischung ideal', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Vielen Dank für deinen klaren Vortrag! Hörst du Nachrichten-Podcasts eher morgens beim Fertigmachen oder abends, und wie vermeidest du, dabei gedanklich abzuschalten?',
            marks: [
              ['eher morgens beim Fertigmachen oder abends', 'clue'],
              ['wie vermeidest du, dabei gedanklich abzuschalten', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Danke für die gute Frage, Daniel! Ich höre sie fast immer morgens auf dem Weg in der Straßenbahn, weil mein Kopf abends nach langen Seminaren oft schon zu voll ist. Damit ich nicht abschalte, wähle ich bewusst Sendungen unter zwanzig Minuten mit zwei Stimmen im Gespräch – ein lebendiger Dialog hält meine Aufmerksamkeit viel besser wach als ein eintönig vorgelesener Monolog.',
            marks: [
              ['Danke für die gute Frage', 'clue'],
              ['fast immer morgens auf dem Weg in der Straßenbahn', 'answer'],
              ['Sendungen unter zwanzig Minuten mit zwei Stimmen im Gespräch', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Dr. Schäfer)',
            gender: 'female',
            de: 'Viele junge Berufstätige und Studierende sagen, sie hätten neben ihrem vollen Alltag schlicht keine Zeit für ausführliche Nachrichten. Was würden Sie ihnen raten?',
            marks: [
              ['schlicht keine Zeit für ausführliche Nachrichten', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das Argument kenne ich sehr gut, aber meiner Erfahrung nach geht es weniger um Zeitmangel als um bewusste Gewohnheiten. Wer zwischendurch dreißig Minuten ziellos durch kurze Videos scrollt, verliert oft mehr Zeit, als eine konzentrierte Viertelstunde Nachrichten kosten würde. Mein praktischer Rat wäre deshalb, störende Eilmeldungen auf dem Handy auszuschalten und stattdessen zweimal täglich zehn feste Minuten für eine einzige verlässliche Quelle einzuplanen.',
            marks: [
              ['geht es weniger um Zeitmangel als um bewusste Gewohnheiten', 'clue'],
              ['störende Eilmeldungen auf dem Handy auszuschalten und stattdessen zweimal täglich zehn feste Minuten für eine einzige verlässliche Quelle einzuplanen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot only crisp keywords during your 15-minute prep — reading full sentences lowers your Delivery mark immediately. Clearly announce every transition (“Genauer vorstellen möchte ich …”, “Kommen wir zu den Vor- und Nachteilen …”) and answer both partner and examiner follow-ups with concrete everyday examples.',
          ne: '१५ मिनेटको तयारीमा मुख्य शब्द मात्र टिप्नुहोस् — पूरै वाक्य हेरेर पढे प्रस्तुति अंक घट्छ। प्रत्येक भाग स्पष्ट बोलेर जोड्नुहोस् र साथी अनि परीक्षक दुवैका प्रश्नमा ठोस दैनिक उदाहरणसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split your 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 keyword lists for Teil 1 and keep 7 minutes for your Teil 2 debate arguments and compromise.',
            ne: 'भाग १ का ४ बुँदाको मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost aloud', ne: '२. स्पष्ट संकेत शब्द बोल्नुहोस्' },
            en: 'Announce your chosen option, pros, cons, and closing summary so examiners can follow your structure effortlessly.',
            ne: 'आफूले छानेको विकल्प, फाइदा, बेफाइदा र निष्कर्ष स्पष्ट संकेत शब्दले छुट्याउनुहोस् ताकि परीक्षकले सजिलै पछ्याउन सकून्।',
          },
          {
            label: { en: '3. Give concrete Q&A replies', ne: '३. प्रश्नोत्तरमा ठोस जवाफ दिनुहोस्' },
            en: 'Thank the questioner briefly, then reply in 2–3 focused sentences backed by one realistic everyday habit.',
            ne: 'प्रश्नको छोटो धन्यवाद दिई २–३ सटीक वाक्यमा वास्तविक दैनिक बानीसहित जवाफ दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollten soziale Netzwerke erst ab 16 Jahren mit verpflichtender Altersprüfung erlaubt sein?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob eine gesetzliche Altersgrenze ab 16 mit echter Altersprüfung sinnvoll ist.',
            cue: 'Meiner Überzeugung nach … / Ich sehe ein striktes Verbot kritisch …',
          },
          {
            head: '2. Jugendschutz & Faktenkompetenz (Pro)',
            prompt: 'Schutz vor Sucht-Algorithmen, Schlafmangel, Cybermobbing und ungeprüfter Desinformation · Entlastung für Eltern.',
            cue: 'Entwicklungsschutz & klare Normen',
          },
          {
            head: '3. Datenschutz & Umgehung (Kontra)',
            prompt: 'Risiko von Ausweispflicht für alle · Ausweichen auf unregulierte Plattformen · fehlende digitale Übung bis 16.',
            cue: 'Privatsphäre & Medienbildung',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Einwände Ihres Partners auf und einigen Sie sich in der letzten Minute auf ein praktikables Stufenmodell.',
            cue: 'Könnten wir uns auf folgenden Mittelweg einigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Wie soll so eine verpflichtende Altersprüfung denn praktisch funktionieren, ohne dass am Ende jeder Erwachsene seinen Personalausweis an private Technologiekonzerne schicken muss?',
            en: 'How is a mandatory age check supposed to work in practice without every adult ending up having to send their ID card to private tech corporations?',
            ne: 'अन्त्यमा हरेक वयस्कले निजी टेक कम्पनीलाई आफ्नै नागरिकता पठाउन नपरी यो अनिवार्य उमेर जाँच व्यवहारमा कसरी काम गर्छ त?',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Und glaubst du wirklich, dass sich Vierzehn- oder Fünfzehnjährige einfach daran halten? Viele weichen dann doch über Umgehungsprogramme auf noch unsicherere Dienste aus.',
            en: 'And do you really think 14- or 15-year-olds will just obey it? Many will simply use workarounds to switch to even less safe services.',
            ne: 'अनि के १४–१५ वर्षका किशोरहरूले साँच्चै यो नियम मान्छन् जस्तो लाग्छ? धेरैजना त झन् असुरक्षित एप र वैकल्पिक बाटोतिर लाग्छन् नि।',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Wenn Jugendliche erst mit sechzehn erstmals ein eigenes Konto bekommen, fehlt ihnen dann nicht gerade die begleitete Übung, um Desinformation und Manipulation rechtzeitig zu durchschauen?',
            en: 'If teens only get their first account at sixteen, won’t they lack guided practice in spotting disinformation and manipulation in time?',
            ne: 'यदि १६ वर्षमा मात्र पहिलो पटक खाता खोल्न पाए भने गलत सूचना र झुक्याउने चाल चिन्ने अभ्यास नै कसरी गर्छन् त?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt mit unserer Streitfrage beginnen. Ich spreche mich grundsätzlich für eine klare Altersgrenze von sechzehn Jahren bei kommerziellen sozialen Netzwerken aus. Viele dieser Plattformen sind gezielt auf endlose Bildschirmzeit ausgelegt, verstärken ungeprüfte Gerüchte und setzen gerade Zwölf- bis Fünfzehnjährige unter enormen Druck. Zudem würde eine einheitliche gesetzliche Regel Eltern endlich vom ständigen Gruppendruck in der Schulklasse entlasten.',
            marks: [
              ['Ich spreche mich grundsätzlich für eine klare Altersgrenze von sechzehn Jahren bei kommerziellen sozialen Netzwerken aus', 'answer'],
              ['Eltern endlich vom ständigen Gruppendruck in der Schulklasse entlasten', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Dass Kinder besser vor Suchtmechanismen und Falschmeldungen geschützt werden müssen, sehe ich genauso. Bei einer verpflichtenden Altersprüfung habe ich allerdings große Bedenken wegen des Datenschutzes: Niemand möchte, dass private Konzerne massenhaft Ausweiskopien oder Gesichtsdaten sammeln. Außerdem befürchte ich, dass Vierzehnjährige bei einem Komplettverbot einfach über das Handy der Eltern oder auf völlig unkontrollierte Nischen-Apps ausweichen.',
            marks: [
              ['sehe ich genauso', 'clue'],
              ['große Bedenken wegen des Datenschutzes', 'trap'],
              ['auf völlig unkontrollierte Nischen-Apps ausweichen', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du zwei absolut berechtigte Sorgen an – eine Ausweispflicht direkt bei den Plattformen wäre tatsächlich gefährlich. Technisch lässt sich das aber viel datensparsamer lösen, nämlich über eine unabhängige staatlich geprüfte Stelle, die anonym nur bestätigt „über sechzehn“, ohne Namen oder Daten weiterzugeben. Und selbst wenn einzelne Jugendliche Regeln umgehen, setzen Altersgrenzen wie beim Führerschein oder im Kino trotzdem eine wichtige gesellschaftliche Norm.',
            marks: [
              ['Da sprichst du zwei absolut berechtigte Sorgen an', 'clue'],
              ['über eine unabhängige staatlich geprüfte Stelle, die anonym nur bestätigt „über sechzehn“', 'answer'],
              ['setzen Altersgrenzen wie beim Führerschein oder im Kino trotzdem eine wichtige gesellschaftliche Norm', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Eine anonyme Prüfung klingt schon deutlich besser als Ausweis-Uploads. Trotzdem überzeugt mich ein harter Schnitt erst ab sechzehn noch nicht ganz: Wenn Jugendliche vorher keinerlei eigene Erfahrung sammeln dürfen, geraten sie mit sechzehn plötzlich völlig unvorbereitet in die Welt der Algorithmen und manipulierten Videos. Wäre begleitete Medienbildung in der Schule nicht mindestens genauso wichtig?',
            marks: [
              ['Eine anonyme Prüfung klingt schon deutlich besser', 'clue'],
              ['geraten sie mit sechzehn plötzlich völlig unvorbereitet in die Welt der Algorithmen', 'trap'],
              ['begleitete Medienbildung in der Schule', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das leuchtet mir wirklich ein – niemand lernt Schwimmen, indem man das Wasser komplett verbietet. Wie wäre daher folgender gestufter Kompromiss: Unter vierzehn Jahren bleiben kommerzielle soziale Netzwerke tatsächlich tabu. Zwischen vierzehn und sechzehn gibt es geschützte Jugendkonten mit rein chronologischem Feed, ohne automatisches Weiterlaufen und ohne personalisierte Werbung, begleitet von verpflichtender Medienbildung in der Schule. Erst ab sechzehn stehen über eine anonyme Altersbestätigung alle Funktionen offen.',
            marks: [
              ['Das leuchtet mir wirklich ein', 'clue'],
              ['Wie wäre daher folgender gestufter Kompromiss', 'clue'],
              ['Zwischen vierzehn und sechzehn gibt es geschützte Jugendkonten mit rein chronologischem Feed, ohne automatisches Weiterlaufen und ohne personalisierte Werbung, begleitet von verpflichtender Medienbildung in der Schule', 'answer'],
              ['Erst ab sechzehn stehen über eine anonyme Altersbestätigung alle Funktionen offen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Mit diesem Stufenmodell bin ich absolut einverstanden! So schützen wir Kinder wirksam vor manipulativen Algorithmen, wahren den Datenschutz und bereiten Jugendliche Schritt für Schritt auf einen kritischen Umgang mit Nachrichten vor. Halten wir das als unser gemeinsames Ergebnis fest.',
            marks: [
              ['Mit diesem Stufenmodell bin ich absolut einverstanden', 'clue'],
              ['Halten wir das als unser gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Goethe B2 awards top Interaction scores when you directly pick up your partner’s objection (“Da sprichst du zwei absolut berechtigte Sorgen an …”, “Das leuchtet mir wirklich ein …”) before offering a nuanced answer and closing on a shared stepped compromise.',
          ne: 'साथीले उठाएको आपत्तिलाई सिधै समातेर (“Da sprichst du zwei absolut berechtigte Sorgen an …”, “Das leuchtet mir wirklich ein …”) जवाफ फर्काउने र अन्त्यमा व्यावहारिक चरणबद्ध सम्झौता निकाल्नेले B2 Interaction मा पूरा अंक पाउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both sides', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Write down 2 clear reasons for your stance, 2 objections your partner may raise, and 1 balanced compromise during your 15-minute prep.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ बीचको समाधान टिप्नुहोस्।',
          },
          {
            label: { en: '2. Link every turn', ne: '२. हरेक पालो जोडेर बोल्नुहोस्' },
            en: 'Keep turns concise (30–40 seconds), acknowledge your partner’s last point first, then add your own counterpoint.',
            ne: 'एक पालो ३०–४० सेकेन्ड मात्र बोल्नुहोस्: पहिला साथीको कुरा बुझेको जनाउनुहोस् अनि आफ्नो तर्क राख्नुहोस्।',
          },
          {
            label: { en: '3. Land a shared compromise', ne: '३. साझा निष्कर्ष निकाल्नुहोस्' },
            en: 'Around minute 4, propose a concrete tiered rule (“Wie wäre daher folgender gestufter Kompromiss …”) so both speakers finish cleanly together.',
            ne: 'चौथो मिनेटतिर “Wie wäre daher folgender gestufter Kompromiss …” भनेर स्पष्ट साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_08
