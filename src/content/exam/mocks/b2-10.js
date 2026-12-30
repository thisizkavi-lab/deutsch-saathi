// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 10
// Theme: Konsum & Kreislaufwirtschaft (Fast Fashion & Textilrecycling, Recht auf Reparatur, Mieten statt Kaufen, Werbeverbot für klimaschädliche Produkte, Leihladen-Ordnung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_10 = {
  id: 'b2-10',
  level: 'b2',
  title: 'Übungssatz 10 · Konsum & Kreislaufwirtschaft',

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
            prompt: 'Im Stadtteil-Repair-Café kann man defekte Kleingeräte einfach abgeben und am nächsten Tag fertig abholen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Was müssen Besucherinnen und Besucher im Repair-Café selbst bezahlen?',
            options: [
              { key: 'a', label: 'a', text: 'Einen festen Stundenlohn für die Fachkräfte.' },
              { key: 'b', label: 'b', text: 'Eine einmalige Anmeldegebühr am Eingang.' },
              { key: 'c', label: 'c', text: 'Lediglich neu bestellte Ersatzteile.' },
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
                speaker: 'Tarek',
                gender: 'male',
                de: 'Hast du diese neue Mode-App ausprobiert, Hannah? Dort gibt es Sommerkleider für sieben Euro und kostenlosen Expressversand bis zum nächsten Morgen – gefühlt mein halbes Büro bestellt dort jede Woche.',
                marks: [
                  ['Sommerkleider für sieben Euro und kostenlosen Expressversand', 'trap'],
                ],
              },
              {
                speaker: 'Hannah',
                gender: 'female',
                de: 'Ganz am Anfang war ich tatsächlich kurz neugierig, weil die Rabatte und die schnelle Lieferung wirklich verlockend klingen. Inzwischen mache ich um solche Billigmode-Plattformen aber konsequent einen großen Bogen. Eine Freundin hatte dort drei Pullover bestellt, und bei zweien rissen schon nach dem zweiten Waschgang die Nähte auf.',
                marks: [
                  ['weil die Rabatte und die schnelle Lieferung wirklich verlockend klingen', 'trap'],
                  ['Inzwischen mache ich um solche Billigmode-Plattformen aber konsequent einen großen Bogen', 'answer'],
                  ['rissen schon nach dem zweiten Waschgang die Nähte auf', 'clue'],
                ],
              },
              {
                speaker: 'Tarek',
                gender: 'male',
                de: 'Verständlich. Mich schockiert beim Online-Modehandel aber noch etwas ganz anderes. Dass Lieferwagen durch unser Viertel fahren, lässt sich mit elektrischen Transportern ja noch halbwegs abfedern, und die Größenauswahl ist riesig. Aber dass ein gewaltiger Teil zurückgeschickter Kleidung einfach geschreddert oder verbrannt wird, weil Prüfen und Aufbügeln teurer sind als ein neues Shirt, finde ich völlig absurd.',
                marks: [
                  ['lässt sich mit elektrischen Transportern ja noch halbwegs abfedern', 'trap'],
                  ['die Größenauswahl ist riesig', 'trap'],
                  ['dass ein gewaltiger Teil zurückgeschickter Kleidung einfach geschreddert oder verbrannt wird', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Hannah bestellt inzwischen regelmäßig Kleidung über die neue Billigmode-App.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Anfangsreiz-dann-Absage-Falle',
                  en: 'Initial-temptation then pivot trap',
                  ne: 'सुरुमा आकर्षक लागेर पछि अस्वीकार गर्ने जाल',
                },
                evidence: 'Inzwischen mache ich um solche Billigmode-Plattformen aber konsequent einen großen Bogen.',
                explain: {
                  en: 'Hannah admits the discounts looked tempting at first, then pivots clearly: she now strictly avoids cheap fashion platforms.',
                  ne: 'Hannah ले सुरुमा छुट र छिटो डेलिभरी आकर्षक लागेको स्वीकार गर्छिन्, तर अहिले यस्ता सस्तो फेसन प्लेटफर्मबाट पूरै टाढा बस्छिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was empört Tarek am Online-Modehandel am meisten?',
                options: [
                  { key: 'a', label: 'a', text: 'Die steigende Zahl der Pakettransporter in seinem Wohnviertel.' },
                  { key: 'b', label: 'b', text: 'Die massenhafte Vernichtung zurückgesendeter Kleidungsstücke.' },
                  { key: 'c', label: 'c', text: 'Die zu geringe Auswahl an passenden Kleidergrößen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgeschwächte-Punkte-Falle',
                  en: 'Downplayed-issues trap',
                  ne: 'कम महत्त्व दिइएका बुँदाको जाल',
                },
                evidence: 'dass ein gewaltiger Teil zurückgeschickter Kleidung einfach geschreddert oder verbrannt wird, weil Prüfen und Aufbügeln teurer sind als ein neues Shirt',
                explain: {
                  en: 'Tarek notes delivery vans can go electric and sizes are huge; what shocks him most is shredding or burning returned clothes.',
                  ne: 'डेलिभरी गाडी विद्युतीय हुन सक्ने र साइज प्रशस्त भएको Tarek ले बताउँछन्; फिर्ता गरिएका कपडा नष्ट गरिने वा जलाइने कुराले उनलाई सबैभन्दा आक्रोशित बनाउँछ।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Guten Tag, Frau Kowalski. Meine drei Jahre alte Espressomaschine heizt plötzlich nicht mehr richtig. Ich habe gelesen, dass unsere Stadt einen Reparaturbonus zahlt. Bekommt man dabei wirklich die Hälfte der Rechnung zurück?',
                marks: [
                  ['dass unsere Stadt einen Reparaturbonus zahlt', 'clue'],
                ],
              },
              {
                speaker: 'Frau Kowalski',
                gender: 'female',
                de: 'Ja, genau so ist es. Alle Privathaushalte mit Wohnsitz in unserer Stadt bekommen tatsächlich fünfzig Prozent der Reparaturkosten erstattet, bis zu einem Höchstbetrag von einhundert Euro pro Gerät – vorausgesetzt, die Reparatur erfolgt in einer registrierten Fachwerkstatt wie unserer. Beim Kauf eines Neugeräts greift das Programm natürlich nicht.',
                marks: [
                  ['Alle Privathaushalte mit Wohnsitz in unserer Stadt bekommen tatsächlich fünfzig Prozent der Reparaturkosten erstattet', 'answer'],
                  ['vorausgesetzt, die Reparatur erfolgt in einer registrierten Fachwerkstatt', 'clue'],
                  ['Beim Kauf eines Neugeräts greift das Programm natürlich nicht', 'trap'],
                ],
              },
              {
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Das klingt super. Soll ich das defekte Heizelement erst selbst im Internet bestellen, um Kosten zu sparen, oder lieber gleich nach einem günstigen Auslaufmodell im Elektromarkt schauen?',
                marks: [
                  ['das defekte Heizelement erst selbst im Internet bestellen', 'trap'],
                  ['nach einem günstigen Auslaufmodell im Elektromarkt schauen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Kowalski',
                gender: 'female',
                de: 'Davon rate ich Ihnen in beiden Fällen ab. Bei selbst bestellten Bauteilen passen die Dichtungen oft nicht, und ein Neukauf wäre schade um das hochwertige Metallgehäuse. Bringen Sie die Maschine lieber zunächst zu unserem kurzen Fehlercheck für fünfzehn Euro – dann erhalten Sie einen verbindlichen Kostenvoranschlag, mit dem Sie den Bonus direkt online beantragen können.',
                marks: [
                  ['Davon rate ich Ihnen in beiden Fällen ab', 'trap'],
                  ['Bringen Sie die Maschine lieber zunächst zu unserem kurzen Fehlercheck für fünfzehn Euro – dann erhalten Sie einen verbindlichen Kostenvoranschlag', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Privatpersonen mit Wohnsitz in der Stadt erhalten beim Reparaturbonus – bis zu einem Höchstbetrag – die Hälfte der Reparaturkosten erstattet, wenn sie eine registrierte Fachwerkstatt beauftragen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Bedingungs-Präzision',
                  en: 'Condition-accuracy check',
                  ne: 'सर्तको सटीकता जाँच',
                },
                evidence: 'Alle Privathaushalte mit Wohnsitz in unserer Stadt bekommen tatsächlich fünfzig Prozent der Reparaturkosten erstattet ... vorausgesetzt, die Reparatur erfolgt in einer registrierten Fachwerkstatt',
                explain: {
                  en: 'Frau Kowalski confirms both exact conditions: 50% reimbursement for local private households when using a registered specialist workshop.',
                  ne: 'Frau Kowalski ले दुवै सर्त ठ्याक्कै पुष्टि गर्छिन्: सहरका स्थानीय घरपरिवारले दर्ता भएको वर्कसपमा मर्मत गराए ५०% खर्च फिर्ता पाउँछन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was empfiehlt Frau Kowalski Herrn Brandt als nächsten Schritt?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Gerät zuerst für einen kostengünstigen Fehlercheck vorbeizubringen.' },
                  { key: 'b', label: 'b', text: 'Das benötigte Ersatzteil vorab selbst günstig online zu bestellen.' },
                  { key: 'c', label: 'c', text: 'Lieber ein reduziertes Auslaufmodell im Handel zu erwerben.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte-Alternativen-Falle',
                  en: 'Rejected-alternatives trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Bringen Sie die Maschine lieber zunächst zu unserem kurzen Fehlercheck für fünfzehn Euro – dann erhalten Sie einen verbindlichen Kostenvoranschlag',
                explain: {
                  en: 'She advises against ordering parts online himself and against buying a replacement model, recommending their €15 diagnostic check first.',
                  ne: 'उनले आफैँ पार्टपुर्जा मगाउने र नयाँ मेसिन किन्ने दुवै सल्लाह अस्वीकार गर्दै पहिला १५ युरोको चेकजाँच गराउन सुझाउँछिन्।',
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
                de: 'Bohrmaschine, Campingzelt oder Eismaschine – viele Gegenstände liegen elf Monate im Jahr ungenutzt im Keller. In Freiburg testet die Stadtbibliothek deshalb eine eigene Bibliothek der Dinge. Unser Reporter Niklas Weber war vor Ort.',
                marks: [
                  ['eine eigene Bibliothek der Dinge', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Als das Projekt vor vier Jahren startete, standen im Regal tatsächlich nur ein paar einfache Akkuschrauber und Nähmaschinen. Mittlerweile umfasst der Katalog jedoch über vierhundert Alltagsgegenstände, darunter auch Wärmebildkameras, Beamer, Musikinstrumente und komplette Wanderzelte. Und entgegen manchen Befürchtungen gibt es kaum Diebstähle oder mutwillige Schäden.',
                marks: [
                  ['standen im Regal tatsächlich nur ein paar einfache Akkuschrauber und Nähmaschinen', 'trap'],
                  ['Mittlerweile umfasst der Katalog jedoch über vierhundert Alltagsgegenstände', 'answer'],
                  ['gibt es kaum Diebstähle oder mutwillige Schäden', 'trap'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Dass ältere Stammkunden die Bibliothek ohnehin regelmäßig nutzen, war für das Team keine Überraschung. Am meisten verblüfft hat die Projektleiterin hingegen ein sozialer Nebeneffekt: An der Ausleihtheke kommen wildfremde Nachbarn sofort über ihre Heimwerkerpläne ins Gespräch und helfen sich anschließend gegenseitig beim Renovieren.',
                marks: [
                  ['ältere Stammkunden die Bibliothek ohnehin regelmäßig nutzen, war für das Team keine Überraschung', 'trap'],
                  ['Am meisten verblüfft hat die Projektleiterin', 'clue'],
                  ['kommen wildfremde Nachbarn sofort über ihre Heimwerkerpläne ins Gespräch und helfen sich anschließend gegenseitig beim Renovieren', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'In der Freiburger Bibliothek der Dinge lassen sich bis heute ausschließlich Akkuschrauber und Nähmaschinen ausleihen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Startphase-vs.-Heute-Falle',
                  en: 'Launch-vs.-present trap',
                  ne: 'सुरुवात र अहिलेको अवस्थाको जाल',
                },
                evidence: 'Mittlerweile umfasst der Katalog jedoch über vierhundert Alltagsgegenstände, darunter auch Wärmebildkameras, Beamer, Musikinstrumente und komplette Wanderzelte.',
                explain: {
                  en: 'Drills and sewing machines were only the starting stock four years ago. Today (“Mittlerweile”) the catalog offers over 400 items.',
                  ne: 'स्क्रुड्राइभर र सिलाइ मेसिन त चार वर्षअघिको सुरुवात मात्र थियो। अहिले (“Mittlerweile”) ४०० भन्दा बढी सामान उपलब्ध छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Welche Entwicklung hat die Projektleiterin am stärksten überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass besonders viele ausgeliehene Geräte gestohlen wurden.' },
                  { key: 'b', label: 'b', text: 'Dass ältere Bibliotheksgäste das Haus weiterhin oft besuchen.' },
                  { key: 'c', label: 'c', text: 'Dass sich Nachbarn über die Ausleihe kennenlernen und beim Werkeln unterstützen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil- & Erwartungs-Falle',
                  en: 'Opposite & expected-fact trap',
                  ne: 'उल्टो तथ्य र सामान्य अपेक्षाको जाल',
                },
                evidence: 'An der Ausleihtheke kommen wildfremde Nachbarn sofort über ihre Heimwerkerpläne ins Gespräch und helfen sich anschließend gegenseitig beim Renovieren.',
                explain: {
                  en: 'Theft barely happens (killing a) and older regulars were expected (killing b). The true surprise is neighbors bonding and helping each other with home projects.',
                  ne: 'चोरी खासै भएको छैन (a गलत) र नियमित ज्येष्ठ पाठक आउनु सामान्य नै थियो (b गलत)। अपरिचित छिमेकीहरू चिनजान भएर घर मर्मतमा सघाउन थाल्नु सबैभन्दा चकित पार्ने कुरा रह्यो।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Fabian',
                gender: 'male',
                de: 'Sag mal, Lakshmi, stimmt es wirklich, dass du deine gesamte Wohnungseinrichtung für das Masterstudium im Monatsabo gemietet hast, anstatt Möbel zu kaufen?',
                marks: [
                  ['deine gesamte Wohnungseinrichtung für das Masterstudium im Monatsabo gemietet hast', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Nicht alles, Fabian! Meinen Schreibtisch und das Bücherregal habe ich für kleines Geld gebraucht im Sozialkaufhaus gekauft. Nur bei der Waschmaschine habe ich mich tatsächlich für einen Mietvertrag entschieden, weil ich bloß für zwei Jahre in dieser Wohnung bleibe und der Anbieter kostenlose Wartung sowie den Abtransport beim Auszug übernimmt.',
                marks: [
                  ['Meinen Schreibtisch und das Bücherregal habe ich für kleines Geld gebraucht im Sozialkaufhaus gekauft', 'clue'],
                  ['Nur bei der Waschmaschine habe ich mich tatsächlich für einen Mietvertrag entschieden', 'answer'],
                ],
              },
              {
                speaker: 'Fabian',
                gender: 'male',
                de: 'Bei einer schweren Waschmaschine leuchtet mir das total ein. Mein eigenes Smartphone-Abo habe ich allerdings letzte Woche wieder gekündigt. Das Gerät lief absolut tadellos und auch der Kundenservice war blitzschnell. Als ich aber die Monatsraten für vierundzwanzig Monate zusammengerechnet habe, merkte ich, dass ich fast dreißig Prozent mehr gezahlt hätte als beim normalen Direktkauf.',
                marks: [
                  ['Das Gerät lief absolut tadellos', 'trap'],
                  ['der Kundenservice war blitzschnell', 'trap'],
                  ['dass ich fast dreißig Prozent mehr gezahlt hätte als beim normalen Direktkauf', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Lakshmi nutzt in ihrer vorübergehenden Wohnung eine gemietete Waschmaschine.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Teilmenge-Genauigkeit',
                  en: 'Partial-scope accuracy check',
                  ne: 'सही वस्तु छुट्याउने प्रश्न',
                },
                evidence: 'Nur bei der Waschmaschine habe ich mich tatsächlich für einen Mietvertrag entschieden, weil ich bloß für zwei Jahre in dieser Wohnung bleibe',
                explain: {
                  en: 'She bought her desk and shelf secondhand, but specifically chose a rental contract for the washing machine during her two-year stay.',
                  ne: 'उनले टेबुल र र्‍याक सेकेन्डह्यान्ड किनिन्, तर दुई वर्षको अस्थायी बसाइका लागि वासिङ मेसिन चाहिँ भाडामा नै लिएकी छन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Weshalb hat Fabian sein gemietetes Smartphone wieder abbestellt?',
                options: [
                  { key: 'a', label: 'a', text: 'Die gesamten Mietkosten lagen deutlich über dem regulären Kaufpreis.' },
                  { key: 'b', label: 'b', text: 'Das gemietete Handy wies mehrere technische Fehler auf.' },
                  { key: 'c', label: 'c', text: 'Der Kundenservice reagierte auf seine Anfragen viel zu langsam.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausgeschlossene-Mängel-Falle',
                  en: 'Ruled-out flaws trap',
                  ne: 'नकारिएका कमजोरीको जाल',
                },
                evidence: 'merkte ich, dass ich fast dreißig Prozent mehr gezahlt hätte als beim normalen Direktkauf.',
                explain: {
                  en: 'Fabian praises both the flawless phone and fast customer service; he cancelled after calculating that 24 monthly payments cost almost 30% more than buying it.',
                  ne: 'फोन राम्ररी चलेको र सर्भिस पनि छिटो भएको Fabian बताउँछन्; २४ महिनाको भाडा जोड्दा सिधै किन्नुभन्दा झन्डै ३०% महँगो पर्ने थाहा पाएर रद्द गरे।',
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
                de: 'Zum Schluss noch ein Tipp für alle, deren Kleiderschrank aus allen Nähten platzt: Am kommenden Samstag lädt das Kulturhaus wieder zum großen Kleidertausch-Festival ein. Organisatorin Eva Sommer verrät, was Besucher erwartet.',
                marks: [
                  ['zum großen Kleidertausch-Festival ein', 'clue'],
                ],
              },
              {
                speaker: 'Frau Sommer',
                gender: 'female',
                de: 'Viele Neulinge vermuten, man müsse teure Markenware mitbringen oder für jedes neue Stück an der Kasse zahlen. Das ist ein Irrtum: Der Eintritt ist völlig kostenfrei, und jeder darf bis zu zehn saubere, gut erhaltene Teile abgeben und sich im Gegenzug ebenso viele andere Stücke ohne einen Cent Zuzahlung aussuchen.',
                marks: [
                  ['für jedes neue Stück an der Kasse zahlen', 'trap'],
                  ['Der Eintritt ist völlig kostenfrei, und jeder darf bis zu zehn saubere, gut erhaltene Teile abgeben und sich im Gegenzug ebenso viele andere Stücke ohne einen Cent Zuzahlung aussuchen', 'answer'],
                ],
              },
              {
                speaker: 'Frau Sommer',
                gender: 'female',
                de: 'Während wir im vorigen Jahr noch Vorträge über den weltweiten Baumwollanbau im Programm hatten und auf klassische Modenschauen bewusst verzichten, liegt unser Schwerpunkt diesmal ganz auf praktischem Handwerk: An offenen Nähstationen zeigen gelernte Schneiderinnen Schritt für Schritt, wie man kaputte Reißverschlüsse wechselt, Jeans kunstvoll flickt und Hosen selbst kürzt.',
                marks: [
                  ['im vorigen Jahr noch Vorträge über den weltweiten Baumwollanbau', 'trap'],
                  ['auf klassische Modenschauen bewusst verzichten', 'trap'],
                  ['An offenen Nähstationen zeigen gelernte Schneiderinnen Schritt für Schritt, wie man kaputte Reißverschlüsse wechselt, Jeans kunstvoll flickt und Hosen selbst kürzt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Beim Kleidertausch-Festival fällt für jedes mitgenommene Kleidungsstück eine kleine Gebühr an der Kasse an.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Irrtum-Richtigstellung-Falle',
                  en: 'Debunked-myth trap',
                  ne: 'भ्रम चिर्ने जाल',
                },
                evidence: 'Der Eintritt ist völlig kostenfrei, und jeder darf bis zu zehn saubere, gut erhaltene Teile abgeben und sich im Gegenzug ebenso viele andere Stücke ohne einen Cent Zuzahlung aussuchen.',
                explain: {
                  en: 'Frau Sommer explicitly calls paying per garment a misconception (“Irrtum”) — entry is free and swapping up to ten clean pieces costs nothing.',
                  ne: 'प्रत्येक कपडाको पैसा तिर्नुपर्छ भन्ने कुरा भ्रम हो भनेर Frau Sommer स्पष्ट पार्छिन् — प्रवेश निःशुल्क छ र १० वटासम्म कपडा सित्तैमा साट्न पाइन्छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was bildet in diesem Jahr den Schwerpunkt des Rahmenprogramms?',
                options: [
                  { key: 'a', label: 'a', text: 'Fachvorträge über internationalen Baumwollanbau.' },
                  { key: 'b', label: 'b', text: 'Praktische Näh- und Reparaturkurse mit professioneller Anleitung.' },
                  { key: 'c', label: 'c', text: 'Eine große Modenschau mit regionalen Nachwuchsdesignern.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Vorjahr- & Verzichts-Falle',
                  en: 'Last-year & ruled-out event trap',
                  ne: 'पोहोरको कार्यक्रम र हटाइएको विषयको जाल',
                },
                evidence: 'An offenen Nähstationen zeigen gelernte Schneiderinnen Schritt für Schritt, wie man kaputte Reißverschlüsse wechselt, Jeans kunstvoll flickt und Hosen selbst kürzt.',
                explain: {
                  en: 'Cotton lectures happened last year (“im vorigen Jahr”) and fashion shows are skipped (“verzichten”). This year centers on hands-on sewing and mending stations.',
                  ne: 'कपाससम्बन्धी प्रवचन पोहोरको कार्यक्रम थियो र फेसन सो राखिएको छैन। यसपालिको मुख्य आकर्षण दक्ष टेलरसँग सिलाइ र कपडा मर्मत सिक्ने स्टेसन हो।',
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
          'Sie hören im Radio ein Interview mit Klara Lindholm, der Leiterin eines Innovationszentrums für Textilrecycling, über Altkleider und Kreislaufwirtschaft in der Mode. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange arbeitet Frau Lindholms Zentrum bereits an neuen Sortierverfahren für Altkleider?',
          options: [
            { key: 'a', label: 'a', text: 'Seit zwei Jahren.' },
            { key: 'b', label: 'b', text: 'Seit sechs Jahren.' },
            { key: 'c', label: 'c', text: 'Seit zwölf Jahren.' },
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
                de: 'Willkommen zu unserem Wirtschaftsmagazin. Zu Gast ist heute Klara Lindholm, Leiterin des Zentrums für Textilkreislauf in Augsburg. Seit sechs Jahren entwickeln Sie neue Verfahren, um aus alten Kleidern wieder neue Fasern zu gewinnen. Gleich zu Beginn: Viele Hilfswerke klagen über randvolle Altkleidercontainer voller unbrauchbarer Ware. Spenden die Deutschen heute etwa weniger oder gelten strengere Hygienevorschriften?',
                marks: [
                  ['Seit sechs Jahren', 'clue'],
                  ['weniger oder gelten strengere Hygienevorschriften', 'trap'],
                ],
              },
              {
                speaker: 'Frau Lindholm',
                gender: 'female',
                de: 'Weder noch, die gesammelte Gesamtmenge ist sogar auf einem Rekordhoch, und die Hygienevorgaben haben sich kaum verändert. Das eigentliche Problem ist der rapide Qualitätsverfall der Kleidung selbst: Immer mehr extrem billige Wegwerfmode verliert schon nach dreimaligem Waschen Form und Farbe, sodass sich diese Stücke schlicht nicht mehr in Secondhand-Läden weiterverkaufen lassen.',
                marks: [
                  ['die gesammelte Gesamtmenge ist sogar auf einem Rekordhoch', 'trap'],
                  ['die Hygienevorgaben haben sich kaum verändert', 'trap'],
                  ['Immer mehr extrem billige Wegwerfmode verliert schon nach dreimaligem Waschen Form und Farbe, sodass sich diese Stücke schlicht nicht mehr in Secondhand-Läden weiterverkaufen lassen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Dann könnte man diese verschlissenen T-Shirts und Hosen doch einfach maschinell zu neuem Garn verarbeiten. Warum landet heute trotzdem nur rund ein Prozent aller Altkleider wieder in neuer Kleidung – fehlt es an Strom oder sortieren Verbraucher zu schlecht nach Farben?',
                marks: [
                  ['fehlt es an Strom oder sortieren Verbraucher zu schlecht nach Farben', 'trap'],
                ],
              },
              {
                speaker: 'Frau Lindholm',
                gender: 'female',
                de: 'Die Farbsortierung übernehmen moderne Scanner längst recht zuverlässig, und auch der Energieverbrauch ist nicht das Haupthemmnis. Die größte technische Hürde sind komplexe Mischgewebe: Eine einzige moderne Hose kombiniert oft Baumwolle, Polyester und Elasthan samt geklebten Aufdrucken, Nieten und Reißverschlüssen. Solche Materialmixe lassen sich bislang nur mit enormem Aufwand sortenrein voneinander trennen.',
                marks: [
                  ['Die Farbsortierung übernehmen moderne Scanner längst recht zuverlässig', 'trap'],
                  ['Die größte technische Hürde sind komplexe Mischgewebe: Eine einzige moderne Hose kombiniert oft Baumwolle, Polyester und Elasthan samt geklebten Aufdrucken', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Sie haben in Ihrem Pilotprojekt gerade eine neuartige Infrarot-Sortieranlage im Praxisbetrieb getestet. Gab es dabei technische Pannen beim Tempo oder Beschwerden über laute Maschinen?',
                marks: [
                  ['technische Pannen beim Tempo oder Beschwerden über laute Maschinen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Lindholm',
                gender: 'female',
                de: 'Im Gegenteil, die Anlage lief erstaunlich leise und prüfte sechzig Teile pro Minute, weit schneller als jedes menschliche Auge. Verblüfft hat unser Ingenieurteam aber etwas ganz anderes: Bei nahezu einem Drittel der untersuchten Kleidungsstücke stimmte das eingenähte Pflegeetikett nicht mit der tatsächlichen Faserzusammensetzung überein oder war längst vollständig verblasst.',
                marks: [
                  ['lief erstaunlich leise und prüfte sechzig Teile pro Minute', 'trap'],
                  ['stimmte das eingenähte Pflegeetikett nicht mit der tatsächlichen Faserzusammensetzung überein oder war längst vollständig verblasst', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Immer mehr große Modeketten werben inzwischen mit Sammelboxen in ihren Filialen: Wer eine Tüte alter Kleidung abgibt, bekommt direkt einen Rabattgutschein. Ein sinnvoller Schritt in Richtung Kreislaufwirtschaft?',
                marks: [
                  ['bekommt direkt einen Rabattgutschein', 'clue'],
                ],
              },
              {
                speaker: 'Frau Lindholm',
                gender: 'female',
                de: 'Das sehe ich sehr skeptisch, auch wenn wir diese Boxen nicht pauschal verbieten müssen. Die Rücknahme klingt auf Plakaten zwar verantwortungsbewusst, aber der sofortige Rabattgutschein regt Kundinnen und Kunden unmittelbar zum nächsten Spontankauf an. Solange der gesamte Neukonsum dadurch weiter wächst, lösen solche Aktionen das Abfallproblem kein bisschen.',
                marks: [
                  ['klingt auf Plakaten zwar verantwortungsbewusst', 'trap'],
                  ['der sofortige Rabattgutschein regt Kundinnen und Kunden unmittelbar zum nächsten Spontankauf an. Solange der gesamte Neukonsum dadurch weiter wächst, lösen solche Aktionen das Abfallproblem kein bisschen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Hoffnung setzen viele Fachleute auf den geplanten europäischen digitalen Produktpass für Textilien. Was versprechen Sie sich konkret von diesem kleinen Code im Etikett?',
                marks: [
                  ['digitalen Produktpass für Textilien', 'clue'],
                ],
              },
              {
                speaker: 'Frau Lindholm',
                gender: 'female',
                de: 'Für unsere Recyclingbetriebe wäre das ein echter Durchbruch. Persönliche Käuferdaten werden darauf selbstverständlich nicht gespeichert, und das Auslesen klappt sogar für kleine Änderungsschneidereien problemlos. Entscheidend ist, dass jedes einzelne Kleidungsstück verlässliche Angaben zu genauen Fasermischungen, eingesetzten Farbstoffen und möglichen Ersatzteilen direkt digital mit sich trägt.',
                marks: [
                  ['Persönliche Käuferdaten werden darauf selbstverständlich nicht gespeichert', 'trap'],
                  ['jedes einzelne Kleidungsstück verlässliche Angaben zu genauen Fasermischungen, eingesetzten Farbstoffen und möglichen Ersatzteilen direkt digital mit sich trägt', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Abschluss ganz praktisch gefragt: Was können Verbraucherinnen und Verbraucher schon heute tun, bevor alle neuen Recyclinganlagen fertig sind?',
                marks: [
                  ['Was können Verbraucherinnen und Verbraucher schon heute tun', 'clue'],
                ],
              },
              {
                speaker: 'Frau Lindholm',
                gender: 'female',
                de: 'Niemand muss jetzt sofort all seine Funktionsjacken wegwerfen oder nur noch teure Luxusmarken kaufen – das wäre ökologisch sogar kontraproduktiv. Der größte Hebel ist denkbar unspektakulär: Vorhandene Kleidung doppelt so lange tragen, beim nötigen Neukauf auf haltbare Einzelmaterialien wie reine Baumwolle oder Wolle achten und tragbare Spenden sauber von völlig zerrissenen Lappen trennen.',
                marks: [
                  ['Niemand muss jetzt sofort all seine Funktionsjacken wegwerfen oder nur noch teure Luxusmarken kaufen', 'trap'],
                  ['Vorhandene Kleidung doppelt so lange tragen, beim nötigen Neukauf auf haltbare Einzelmaterialien wie reine Baumwolle oder Wolle achten und tragbare Spenden sauber von völlig zerrissenen Lappen trennen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Worauf führt Frau Lindholm die schlechte Qualität in Altkleidercontainern zurück?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Bevölkerung spendet insgesamt deutlich weniger Kleidung als früher.' },
                  { key: 'b', label: 'b', text: 'Neue gesetzliche Hygienevorschriften verhindern den Weiterverkauf.' },
                  { key: 'c', label: 'c', text: 'Extrem billige Wegwerfmode verschleißt zu schnell für den Secondhand-Handel.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weder-noch-Ausschluss-Falle',
                  en: 'Neither-nor elimination trap',
                  ne: 'दुवै अनुमान अस्वीकार गर्ने जाल',
                },
                evidence: 'Immer mehr extrem billige Wegwerfmode verliert schon nach dreimaligem Waschen Form und Farbe, sodass sich diese Stücke schlicht nicht mehr in Secondhand-Läden weiterverkaufen lassen.',
                explain: {
                  en: 'Donation volume is at a record high and hygiene rules barely changed (“Weder noch”). Ultra-cheap clothes wear out after a few washes and cannot be resold.',
                  ne: 'दानको परिमाण कीर्तिमानी स्तरमा छ र सरसफाइ नियम खासै बदलिएको छैन। सस्तो कपडा तीन पटक धुँदैमा बिग्रिने भएकाले सेकेन्डह्यान्डमा बेच्न मिल्दैन।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was erschwert das Recycling alter Kleidung zu neuen Garnen am stärksten?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Kombination verschiedener Fasern und aufgeklebter Bestandteile in einem Stück.' },
                  { key: 'b', label: 'b', text: 'Die fehlende Bereitschaft der Kunden, Kleidung vorher nach Farben zu trennen.' },
                  { key: 'c', label: 'c', text: 'Der zu hohe Stromverbrauch moderner optischer Farbsensoren.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Haupthemmnis-vs.-Nebensache-Falle',
                  en: 'Main-hurdle vs. side-factor trap',
                  ne: 'मुख्य बाधा छुट्याउने जाल',
                },
                evidence: 'Die größte technische Hürde sind komplexe Mischgewebe: Eine einzige moderne Hose kombiniert oft Baumwolle, Polyester und Elasthan samt geklebten Aufdrucken',
                explain: {
                  en: 'Scanners already sort colors well and energy isn’t the main blocker. Blended fabrics with glued prints, rivets, and zippers are extremely hard to separate.',
                  ne: 'रङ छुट्याउन स्क्यानरले सक्छ र बिजुली मुख्य समस्या होइन। एउटै कपडामा मिसिएका कपास, पोलिएस्टर, इलास्टेन र टाँसिएका प्रिन्ट छुट्याउन सबैभन्दा गाह्रो हुन्छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was hat das Team beim Praxistest der neuen Infrarot-Sortieranlage erstaunt?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Maschine arbeitete deutlich langsamer als menschliche Sortierkräfte.' },
                  { key: 'b', label: 'b', text: 'Bei vielen Kleidungsstücken waren die Angaben auf den Etiketten falsch oder unlesbar.' },
                  { key: 'c', label: 'c', text: 'Anwohner beschwerten sich häufig über den Lärm der neuen Anlage.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gegenteil-Falle (leise & schnell)',
                  en: 'Opposite-performance trap',
                  ne: 'उल्टो प्रदर्शनको जाल',
                },
                evidence: 'Bei nahezu einem Drittel der untersuchten Kleidungsstücke stimmte das eingenähte Pflegeetikett nicht mit der tatsächlichen Faserzusammensetzung überein oder war längst vollständig verblasst.',
                explain: {
                  en: 'The machine was quiet and faster than humans (killing a and c). Nearly a third of care labels were inaccurate or completely faded.',
                  ne: 'मेसिन शान्त र मान्छेभन्दा छिटो चल्यो (a र c गलत)। झन्डै एक तिहाइ कपडाको लेबलमा लेखिएको सामग्री वास्तविक कपडासँग नमिलेको वा मेटिएको पाइयो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie bewertet Frau Lindholm Rücknahme-Boxen mit Rabattgutscheinen in Modefilialen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie hält sie für das derzeit wirksamste Mittel gegen Textilmüll.' },
                  { key: 'b', label: 'b', text: 'Sie fordert ein sofortiges gesetzliches Verbot aller Sammelboxen.' },
                  { key: 'c', label: 'c', text: 'Sie kritisiert, dass die Gutscheine zu noch mehr Spontankäufen verleiten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Klingt-gut-aber-Falle',
                  en: 'Sounds-good-but trap',
                  ne: 'सुन्दा राम्रो तर समस्याग्रस्त जाल',
                },
                evidence: 'aber der sofortige Rabattgutschein regt Kundinnen und Kunden unmittelbar zum nächsten Spontankauf an. Solange der gesamte Neukonsum dadurch weiter wächst, lösen solche Aktionen das Abfallproblem kein bisschen.',
                explain: {
                  en: 'She rejects banning them outright (“nicht pauschal verbieten”), but warns that instant discount vouchers fuel more impulse buying and fail to cut textile waste.',
                  ne: 'उनले सिधै प्रतिबन्ध लगाउनुपर्ने भन्दिनन्, तर तुरुन्तै पाइने छुट कुपनले अझ धेरै किनमेल बढाएर फोहोर समस्या झन् नसुल्झाउने आलोचना गर्छिन्।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welchen Vorteil erwartet die Expertin vom europäischen digitalen Produktpass?',
                options: [
                  { key: 'a', label: 'a', text: 'Modegeschäfte können damit das Kaufverhalten einzelner Personen genau verfolgen.' },
                  { key: 'b', label: 'b', text: 'Recyclingfirmen erhalten verlässliche Material- und Farbstoffdaten je Kleidungsstück.' },
                  { key: 'c', label: 'c', text: 'Kleine Schneidereien müssen künftig keine Reparaturen mehr anbieten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Datenschutz-Verneinung-Falle',
                  en: 'Negated-privacy-fear trap',
                  ne: 'नकारिएको गोपनीयता डरको जाल',
                },
                evidence: 'dass jedes einzelne Kleidungsstück verlässliche Angaben zu genauen Fasermischungen, eingesetzten Farbstoffen und möglichen Ersatzteilen direkt digital mit sich trägt.',
                explain: {
                  en: 'Personal buyer data is explicitly excluded (killing a) and small tailors can easily read it too. Its core value is storing exact fiber, dye, and spare-part info.',
                  ne: 'ग्राहकको व्यक्तिगत विवरण यसमा राखिँदैन। हरेक कपडामा फाइबर, रङ र पार्टपुर्जाको सही डिजिटल विवरण रहने भएकाले रिसाइक्लिङ सजिलो हुन्छ।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Was rät Frau Lindholm Verbraucherinnen und Verbrauchern am Ende des Interviews?',
                options: [
                  { key: 'a', label: 'a', text: 'Kleidung länger zu nutzen, auf reine Materialien zu achten und Spenden sauber zu trennen.' },
                  { key: 'b', label: 'b', text: 'Alle synthetischen Jacken sofort auszusortieren und durch Luxusmarken zu ersetzen.' },
                  { key: 'c', label: 'c', text: 'Auf den Kauf neuer Kleidung zu verzichten, bis neue Sortieranlagen stehen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Kontraproduktives-Extrem-Falle',
                  en: 'Counterproductive-extreme trap',
                  ne: 'हानिकारक अतिवादी विकल्पको जाल',
                },
                evidence: 'Vorhandene Kleidung doppelt so lange tragen, beim nötigen Neukauf auf haltbare Einzelmaterialien wie reine Baumwolle oder Wolle achten und tragbare Spenden sauber von völlig zerrissenen Lappen trennen.',
                explain: {
                  en: 'She calls throwing away synthetic jackets or buying only luxury brands counterproductive, recommending longer wear, mono-material durable pieces, and separating usable donations from torn rags.',
                  ne: 'सिन्थेटिक ज्याकेट फाल्नु वा महँगा ब्रान्ड मात्र किन्नु उल्टो हानिकारक हुने भन्दै भएकै कपडा दोब्बर समय लगाउन, शुद्ध सामग्री रोज्न र च्यातिएका कपडा छुट्याउन सल्लाह दिन्छिन्।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Werbeverbot für klimaschädliche Produkte im öffentlichen Raum“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin Frau Richter (a), der Werbeunternehmer Henrik Paulsen (b) oder die Klima- und Verbraucherexpertin Anja Mertens (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Diskussion und nennt europäische Städte mit strengeren Werberegeln?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
            { key: 'b', label: 'b', text: 'Henrik Paulsen (Werbeunternehmer)' },
            { key: 'c', label: 'c', text: 'Anja Mertens (Verbraucher- und Klimaexpertin)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Herzlich willkommen zu „Streitpunkt Stadt“. Städte wie Amsterdam und Den Haag verbieten auf öffentlichen Plakatwänden bereits Werbung für Kurzstreckenflüge und Benzinautos. Nun diskutieren auch deutsche Kommunen ein Werbeverbot für klimaschädliche Produkte. Bei mir sind der Werbeunternehmer Henrik Paulsen und die Verbraucherschützerin Anja Mertens. Frau Mertens, bringen solche Plakatverbote überhaupt etwas?',
                marks: [
                  ['Städte wie Amsterdam und Den Haag verbieten auf öffentlichen Plakatwänden bereits Werbung', 'clue'],
                ],
              },
              {
                speaker: 'Anja Mertens',
                gender: 'female',
                de: 'Auf jeden Fall, dafür reicht ein Blick in die Geschichte der Tabakwerbung. Als Zigarettenplakate Schritt für Schritt aus den Innenstädten und von Bushaltestellen verschwanden, änderte sich nicht über Nacht jeder einzelne Mensch, aber das gesellschaftliche Bild vom Rauchen kippte spürbar. Genau denselben Effekt brauchen wir heute bei Billigflügen und extremer Wegwerfmode.',
                marks: [
                  ['dafür reicht ein Blick in die Geschichte der Tabakwerbung', 'answer'],
                  ['das gesellschaftliche Bild vom Rauchen kippte spürbar', 'clue'],
                ],
              },
              {
                speaker: 'Henrik Paulsen',
                gender: 'male',
                de: 'Diesen Vergleich halte ich für schief, denn Tabak ist gesundheitlich eindeutig schädlich, während Mobilität und Kleidung zum normalen Alltag gehören. Was in dieser Debatte außerdem fast niemand erwähnt: Mit den Pachteinnahmen aus unseren Werbevitrinen finanzieren die Städte tausende beleuchtete Wartehäuschen, öffentliche Toiletten und kostenlose Kulturplakate. Bricht dieses Geld weg, trifft es die Bürgerinnen und Bürger direkt.',
                marks: [
                  ['Diesen Vergleich halte ich für schief', 'trap'],
                  ['Mit den Pachteinnahmen aus unseren Werbevitrinen finanzieren die Städte tausende beleuchtete Wartehäuschen, öffentliche Toiletten und kostenlose Kulturplakate', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Dennoch behaupten viele Menschen, sie würden Plakatwerbung ohnehin kaum noch bewusst wahrnehmen. Ich muss ehrlich gestehen, mir ist das Gegenteil erst letzte Woche am Hauptbahnhof passiert: Eigentlich brauchte ich überhaupt keine neue Übergangsjacke, aber ein riesiges leuchtendes Rabattplakat hat mich spontan in das Geschäft direkt daneben gelockt – und am Ende bin ich tatsächlich mit der neuen Jacke nach Hause gegangen.',
                marks: [
                  ['Ich muss ehrlich gestehen, mir ist das Gegenteil erst letzte Woche am Hauptbahnhof passiert', 'clue'],
                  ['ein riesiges leuchtendes Rabattplakat hat mich spontan in das Geschäft direkt daneben gelockt', 'answer'],
                ],
              },
              {
                speaker: 'Henrik Paulsen',
                gender: 'male',
                de: 'Das zeigt ja nur, dass gute Gestaltung wirkt – aber genau da beginnt mein zweiter großer Einwand. Wer soll bitte rechtssicher festlegen, welche Produkte als zu klimaschädlich gelten und welche noch erlaubt sind? Darf man noch für importierte Erdbeeren im Winter werben, für schwere Elektroautos oder für ein günstiges Ferienhaus? Solche Verbote schaffen endlose juristische Grauzonen und Klagewellen.',
                marks: [
                  ['Wer soll bitte rechtssicher festlegen, welche Produkte als zu klimaschädlich gelten', 'clue'],
                  ['Solche Verbote schaffen endlose juristische Grauzonen und Klagewellen', 'answer'],
                ],
              },
              {
                speaker: 'Anja Mertens',
                gender: 'female',
                de: 'Diese Sorge wird von der Werbebranche gern übertrieben, denn Kommunen müssen gar nicht über jedes Lebensmittel im Supermarkt urteilen. Klar abgrenzbare Bereiche wie fossile Brennstoffe, Kreuzfahrten oder Flugreisen lassen sich sauber definieren. Freiwillige Selbstverpflichtungen der Werbewirtschaft haben zehn Jahre lang nichts bewirkt – deshalb brauchen wir verbindliche kommunale Satzungen für alle städtischen Werbeflächen.',
                marks: [
                  ['Freiwillige Selbstverpflichtungen der Werbewirtschaft haben zehn Jahre lang nichts bewirkt', 'clue'],
                  ['deshalb brauchen wir verbindliche kommunale Satzungen für alle städtischen Werbeflächen', 'answer'],
                ],
              },
              {
                speaker: 'Henrik Paulsen',
                gender: 'male',
                de: 'Klare Kriterien klingen auf dem Papier ordentlich, aber in der Praxis wandern die Werbebudgets der Großkonzerne dann einfach noch stärker in soziale Netzwerke ab, wo Städte gar keinen Einfluss haben.',
                marks: [
                  ['Klare Kriterien klingen auf dem Papier ordentlich', 'trap'],
                  ['wandern die Werbebudgets der Großkonzerne dann einfach noch stärker in soziale Netzwerke ab', 'clue'],
                ],
              },
              {
                speaker: 'Anja Mertens',
                gender: 'female',
                de: 'Online-Regeln auf europäischer Ebene brauchen wir selbstverständlich zusätzlich. Aber dass ein Problem im Internet existiert, ist doch kein Grund, unsere eigenen Bahnhöfe und Marktplätze dauerhaft mit Kaufanreizen für Wegwerfprodukte zuzupflastern.',
                marks: [
                  ['kein Grund, unsere eigenen Bahnhöfe und Marktplätze dauerhaft mit Kaufanreizen für Wegwerfprodukte zuzupflastern', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Dazu passt eine aktuelle Bevölkerungsbefragung aus mehreren deutschen Großstädten, die ich mir vor der Sendung angeschaut habe: Überraschenderweise sprechen sich gerade junge Erwachsene unter dreißig mehrheitlich dafür aus, die Zahl kommerzieller Werbeflächen im Straßenbild deutlich zu verringern und stattdessen mehr Platz für Begrünung oder lokale Infos zu schaffen.',
                marks: [
                  ['eine aktuelle Bevölkerungsbefragung aus mehreren deutschen Großstädten', 'clue'],
                  ['sprechen sich gerade junge Erwachsene unter dreißig mehrheitlich dafür aus, die Zahl kommerzieller Werbeflächen im Straßenbild deutlich zu verringern', 'answer'],
                ],
              },
              {
                speaker: 'Henrik Paulsen',
                gender: 'male',
                de: 'Dann sollten die Städte aber auch ehrlich dazusagen, über welche anderen Steuern oder Ticketpreise sie die fehlenden Millionen für unsere Haltestellen anschließend ausgleichen wollen.',
                marks: [
                  ['die fehlenden Millionen für unsere Haltestellen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer zieht eine Parallele zu früheren Einschränkungen der Tabakwerbung?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Henrik Paulsen (Werbeunternehmer)' },
                  { key: 'c', label: 'c', text: 'Anja Mertens (Verbraucher- und Klimaexpertin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Branchen-Annahme-Falle',
                  en: 'Industry-role assumption trap',
                  ne: 'पेशा हेरेर अनुमान गर्ने जाल',
                },
                evidence: 'dafür reicht ein Blick in die Geschichte der Tabakwerbung. Als Zigarettenplakate Schritt für Schritt aus den Innenstädten und von Bushaltestellen verschwanden ... das gesellschaftliche Bild vom Rauchen kippte spürbar.',
                explain: {
                  en: 'Anja Mertens (c) brings up tobacco ad restrictions to show how removing billboards shifts public norms; Paulsen immediately rejects the comparison.',
                  ne: 'सुर्तीजन्य विज्ञापन हट्दा सामाजिक धारणा बदलिएको उदाहरण Anja Mertens (c) ले दिन्छिन्; Paulsen ले त्यसको विरोध गर्छन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer befürchtet, dass ohne Plakatpacht Geld für Wartehäuschen und Kulturhinweise fehlt?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Henrik Paulsen (Werbeunternehmer)' },
                  { key: 'c', label: 'c', text: 'Anja Mertens (Verbraucher- und Klimaexpertin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Stadt-Finanzen-Zuordnung',
                  en: 'City-funding attribution',
                  ne: 'सहरको बजेट तर्क चिन्ने प्रश्न',
                },
                evidence: 'Mit den Pachteinnahmen aus unseren Werbevitrinen finanzieren die Städte tausende beleuchtete Wartehäuschen, öffentliche Toiletten und kostenlose Kulturplakate.',
                explain: {
                  en: 'Advertising executive Henrik Paulsen (b) stresses that billboard lease fees fund bus shelters, public restrooms, and free cultural posters.',
                  ne: 'विज्ञापन व्यवसायी Henrik Paulsen (b) ले विज्ञापन बोर्डको भाडाबाट बस स्टप, सार्वजनिक शौचालय र सांस्कृतिक पोस्टर चल्ने कुरा उठाउँछन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer gibt offen zu, erst kürzlich durch ein Rabattplakat zu einem ungeplanten Kauf verleitet worden zu sein?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Henrik Paulsen (Werbeunternehmer)' },
                  { key: 'c', label: 'c', text: 'Anja Mertens (Verbraucher- und Klimaexpertin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Eigenbeispiel-Falle',
                  en: 'Unexpected-host anecdote trap',
                  ne: 'प्रस्तोताको आफ्नै घटनाको जाल',
                },
                evidence: 'Ich muss ehrlich gestehen, mir ist das Gegenteil erst letzte Woche am Hauptbahnhof passiert ... ein riesiges leuchtendes Rabattplakat hat mich spontan in das Geschäft direkt daneben gelockt.',
                explain: {
                  en: 'Surprisingly, the host Frau Richter (a) shares her own recent impulse jacket purchase triggered by a glowing discount poster at the main station.',
                  ne: 'रोचक कुरा, कार्यक्रम प्रस्तोता Frau Richter (a) आफैँले अघिल्लो हप्ता स्टेसनको छुट पोस्टर देखेर नचाहिएको ज्याकेट किन्न पसल छिरेको अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer warnt vor rechtlichen Grauzonen und Klagen bei der Abgrenzung schädlicher Produkte?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Henrik Paulsen (Werbeunternehmer)' },
                  { key: 'c', label: 'c', text: 'Anja Mertens (Verbraucher- und Klimaexpertin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Replik-vs.-Urheber-Falle',
                  en: 'Rebuttal vs. originator trap',
                  ne: 'जवाफ फर्काउने र मूल तर्क राख्ने छुट्याउने जाल',
                },
                evidence: 'Wer soll bitte rechtssicher festlegen, welche Produkte als zu klimaschädlich gelten ... Solche Verbote schaffen endlose juristische Grauzonen und Klagewellen.',
                explain: {
                  en: 'Henrik Paulsen (b) argues that deciding which products count as harmful creates endless legal gray areas and lawsuits (Mertens dismisses this worry).',
                  ne: 'कुन वस्तु कति हानिकारक भनेर छुट्याउँदा कानुनी अन्योल र मुद्दा बढ्छ भन्ने चेतावनी Henrik Paulsen (b) को हो।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer hält freiwillige Branchenzusagen für gescheitert und fordert verbindliche städtische Regeln?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Henrik Paulsen (Werbeunternehmer)' },
                  { key: 'c', label: 'c', text: 'Anja Mertens (Verbraucher- und Klimaexpertin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Kriterien-Zustimmung-Falle',
                  en: 'Partial-nod trap',
                  ne: 'आंशिक सहमतिमा झुक्किने जाल',
                },
                evidence: 'Freiwillige Selbstverpflichtungen der Werbewirtschaft haben zehn Jahre lang nichts bewirkt – deshalb brauchen wir verbindliche kommunale Satzungen für alle städtischen Werbeflächen.',
                explain: {
                  en: 'Anja Mertens (c) notes that ten years of voluntary industry pledges achieved nothing and demands binding municipal bylaws for city ad spaces.',
                  ne: 'दस वर्षको स्वैच्छिक प्रतिबद्धताले केही नगरेकाले नगरपालिकाले बाध्यकारी नियम बनाउनुपर्छ भन्ने माग Anja Mertens (c) को हो।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer verweist auf eine Umfrage, laut der sich vor allem junge Erwachsene weniger Straßenwerbung wünschen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Henrik Paulsen (Werbeunternehmer)' },
                  { key: 'c', label: 'c', text: 'Anja Mertens (Verbraucher- und Klimaexpertin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Schlussrunden-Stimme-Falle',
                  en: 'Late-turn host attribution trap',
                  ne: 'अन्तिमतिरको प्रस्तोता पालो जाल',
                },
                evidence: 'eine aktuelle Bevölkerungsbefragung aus mehreren deutschen Großstädten ... sprechen sich gerade junge Erwachsene unter dreißig mehrheitlich dafür aus, die Zahl kommerzieller Werbeflächen im Straßenbild deutlich zu verringern',
                explain: {
                  en: 'Near the end of the broadcast, the host Frau Richter (a) cites a big-city survey showing adults under thirty favor reducing commercial street billboards.',
                  ne: 'बहसको अन्त्यतिर प्रस्तोता Frau Richter (a) आफैँले सहरहरूको सर्वेक्षण सुनाउँदै ३० वर्षमुनिका युवाले सडक विज्ञापन घटाउन चाहेको बताउँछिन्।',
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
          'Sie hören einen Vortrag des Produktdesign-Forschers Prof. Dr. Ulrich Hartmann über das Recht auf Reparatur und Wege aus der Wegwerfgesellschaft. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Prof. Dr. Hartmann seinen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer Verbrauchermesse für neue Küchengeräte.' },
            { key: 'b', label: 'b', text: 'Auf einem Fachkongress für nachhaltige Produktgestaltung.' },
            { key: 'c', label: 'c', text: 'Bei einer Abschlussfeier für Elektro-Auszubildende.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Hartmann',
                gender: 'male',
                de: 'Sehr geehrte Damen und Herren, vielen Dank für die Einladung zu diesem Fachkongress für nachhaltige Produktgestaltung. Wenn eine Waschmaschine oder ein Mixer kurz nach der Garantiezeit den Geist aufgibt, vermuten viele Menschen sofort eine geheime Verschwörung: Hersteller würden gezielt versteckte Zeitschalter einbauen, damit Geräte pünktlich nach zwei Jahren kaputtgehen.',
                marks: [
                  ['Fachkongress für nachhaltige Produktgestaltung', 'clue'],
                  ['Hersteller würden gezielt versteckte Zeitschalter einbauen', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Hartmann',
                gender: 'male',
                de: 'Unsere Laboruntersuchungen zeichnen jedoch ein deutlich nüchterneres Bild. Vorsätzliche Zeitschalter lassen sich so gut wie nie nachweisen. Viel häufiger scheitert die Lebensdauer an hartem Preisdruck in der Massenfertigung: Statt leicht austauschbarer Schrauben werden Kunststoffgehäuse fest verklebt und billigste Kondensatoren direkt neben heiße Bauteile gesetzt, sodass schon ein winziger Defekt das gesamte Gerät unbrauchbar macht.',
                marks: [
                  ['Vorsätzliche Zeitschalter lassen sich so gut wie nie nachweisen', 'trap'],
                  ['Statt leicht austauschbarer Schrauben werden Kunststoffgehäuse fest verklebt und billigste Kondensatoren direkt neben heiße Bauteile gesetzt', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Hartmann',
                gender: 'male',
                de: 'Selbst umweltbewusste Kundinnen und Kunden greifen im Schadensfall deshalb meist zum Neukauf – nicht etwa, weil ihnen Elektroschrott gleichgültig wäre oder weil Werkstätten immer monatelange Wartezeiten hätten. Der wahre Grund ist schlicht rechnerischer Natur: Wenn Ersatzteile und besteuertes Handwerk zusammen sechzig bis achtzig Prozent eines fabrikneuen Imports kosten, entscheiden sich die meisten Haushalte gegen eine Reparatur.',
                marks: [
                  ['nicht etwa, weil ihnen Elektroschrott gleichgültig wäre oder weil Werkstätten immer monatelange Wartezeiten hätten', 'trap'],
                  ['Wenn Ersatzteile und besteuertes Handwerk zusammen sechzig bis achtzig Prozent eines fabrikneuen Imports kosten, entscheiden sich die meisten Haushalte gegen eine Reparatur', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Hartmann',
                gender: 'male',
                de: 'Dass kluge Transparenz diesen Trend tatsächlich brechen kann, zeigt das französische Modell des Reparierbarkeitsindex. Seit dort jedes Smartphone und jede Waschmaschine im Laden gut sichtbar eine Punktzahl von eins bis zehn tragen muss, haben zahlreiche große Marken ihre Bauweise binnen zwei Jahren spürbar überarbeitet – einfach weil niemand mit einer schlechten roten Note neben der Konkurrenz im Regal stehen möchte.',
                marks: [
                  ['französische Modell des Reparierbarkeitsindex', 'clue'],
                  ['haben zahlreiche große Marken ihre Bauweise binnen zwei Jahren spürbar überarbeitet – einfach weil niemand mit einer schlechten roten Note neben der Konkurrenz im Regal stehen möchte', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Hartmann',
                gender: 'male',
                de: 'Ein wichtiger Fortschritt ist auch die neue europäische Richtlinie zum Recht auf Reparatur, die Hersteller verpflichtet, ausgewählte Haushaltsgeräte auch nach der regulären Gewährleistung instand zu setzen. Ganz gelöst ist das Problem damit allerdings noch nicht: Bislang gilt die Regel nur für einen begrenzten Teil aller Produktgruppen, und solange Firmen überzogene Preise für einzelne Ersatzmodule verlangen dürfen, bleiben ärgerliche Schlupflöcher bestehen.',
                marks: [
                  ['Ein wichtiger Fortschritt ist auch die neue europäische Richtlinie', 'trap'],
                  ['Bislang gilt die Regel nur für einen begrenzten Teil aller Produktgruppen, und solange Firmen überzogene Preise für einzelne Ersatzmodule verlangen dürfen, bleiben ärgerliche Schlupflöcher bestehen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Hartmann',
                gender: 'male',
                de: 'Ebenso dringend müssen wir über Software sprechen. Bei Smartphones, Tablets und Notebooks liegt der Grund für den Austausch oft gar nicht in einem gebrochenen Bildschirm oder fehlenden monatlichen Abo-Gebühren. Vielmehr stellen manche Anbieter schon nach drei oder vier Jahren jegliche Sicherheitsupdates ein und zwingen Nutzerinnen und Nutzer damit, technisch völlig intakte Geräte frühzeitig auszumustern.',
                marks: [
                  ['gar nicht in einem gebrochenen Bildschirm oder fehlenden monatlichen Abo-Gebühren', 'trap'],
                  ['stellen manche Anbieter schon nach drei oder vier Jahren jegliche Sicherheitsupdates ein und zwingen Nutzerinnen und Nutzer damit, technisch völlig intakte Geräte frühzeitig auszumustern', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Hartmann',
                gender: 'male',
                de: 'Erfreulich finde ich dagegen den starken Zuwachs ehrenamtlicher Repair-Cafés in fast jeder größeren Gemeinde. Manche Handwerksverbände befürchteten anfangs unfaire Konkurrenz für gewerbliche Betriebe, doch diese Sorge hat sich nicht bestätigt. Die Treffpunkte ersetzen zwar keinen Fachbetrieb für komplexe Großgeräte, geben den Menschen aber das praktische Selbstvertrauen zurück und retten tausende Toaster, Lampen und Radios vor dem Müll.',
                marks: [
                  ['befürchteten anfangs unfaire Konkurrenz für gewerbliche Betriebe, doch diese Sorge hat sich nicht bestätigt', 'trap'],
                  ['geben den Menschen aber das praktische Selbstvertrauen zurück und retten tausende Toaster, Lampen und Radios vor dem Müll', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Hartmann',
                gender: 'male',
                de: 'Einen gewaltigen, noch viel zu wenig genutzten Hebel besitzen zudem Städte, Schulen und Behörden. Statt unrealistische Importverbote zu fordern oder Gratisgeräte zu verteilen, sollte die öffentliche Hand ihre eigene Beschaffung gezielt umstellen: Wenn Kommunen bei jeder Ausschreibung für Dienstrechner und Küchengeräte zwingend modulare Bauweise und mindestens sieben Jahre Ersatzteilgarantie verlangen, entsteht sofort ein stabiler Massenmarkt für langlebige Technik.',
                marks: [
                  ['Statt unrealistische Importverbote zu fordern oder Gratisgeräte zu verteilen', 'trap'],
                  ['Wenn Kommunen bei jeder Ausschreibung für Dienstrechner und Küchengeräte zwingend modulare Bauweise und mindestens sieben Jahre Ersatzteilgarantie verlangen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Hartmann',
                gender: 'male',
                de: 'Lassen Sie mich zum Schluss betonen: Wir brauchen keinen Stillstand in der technischen Entwicklung und dürfen die Verantwortung nicht allein auf das gute Gewissen einzelner Käufer abwälzen. Erst wenn verbindliche Produktregeln, modulares Design und steuerlich faire Reparaturpreise ineinandergreifen, wird das Reparieren wieder zum normalen Alltag. Herzlichen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['dürfen die Verantwortung nicht allein auf das gute Gewissen einzelner Käufer abwälzen', 'trap'],
                  ['Erst wenn verbindliche Produktregeln, modulares Design und steuerlich faire Reparaturpreise ineinandergreifen, wird das Reparieren wieder zum normalen Alltag', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Was stellt Prof. Dr. Hartmann zu Beginn über frühzeitig defekte Elektrogeräte richtig?',
                options: [
                  { key: 'a', label: 'a', text: 'Laboranalysen belegen häufig absichtlich eingebaute geheime Zeitschalter.' },
                  { key: 'b', label: 'b', text: 'Meist sorgen billige Bauteile und verklebte Gehäuse unter Preisdruck für Defekte.' },
                  { key: 'c', label: 'c', text: 'Waschmaschinen gehen heute seltener kaputt als vor dreißig Jahren.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Mythos-vs.-Laborbefund-Falle',
                  en: 'Myth vs. lab-finding trap',
                  ne: 'भ्रम र प्रयोगशाला तथ्य बीचको जाल',
                },
                evidence: 'Vorsätzliche Zeitschalter lassen sich so gut wie nie nachweisen. ... Statt leicht austauschbarer Schrauben werden Kunststoffgehäuse fest verklebt und billigste Kondensatoren direkt neben heiße Bauteile gesetzt',
                explain: {
                  en: 'Deliberate time-switches are almost never proven; real-world early failures mostly come from glued casings and cheap components placed under cost pressure.',
                  ne: 'जानीजानी गोप्य टाइमर राखिएको प्रमाण भेटिँदैन; सस्तो उत्पादनको दबाबमा टाँसिएका बक्स र कमसल पार्टपुर्जा राख्दा सामान चाँडै बिग्रिन्छन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Warum kaufen selbst umweltbewusste Menschen bei einem Defekt häufig ein neues Gerät?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil eine Reparatur im Vergleich zum günstigen Neugerät oft zu teuer ist.' },
                  { key: 'b', label: 'b', text: 'Weil Werkstätten fast immer mehrmonatige Wartezeiten haben.' },
                  { key: 'c', label: 'c', text: 'Weil den meisten Haushalten das Thema Elektroschrott gleichgültig ist.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausgeschlossene-Erklärungen-Falle',
                  en: 'Negated-explanations trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Wenn Ersatzteile und besteuertes Handwerk zusammen sechzig bis achtzig Prozent eines fabrikneuen Imports kosten, entscheiden sich die meisten Haushalte gegen eine Reparatur.',
                explain: {
                  en: 'He explicitly rules out indifference and months-long waits; the reason is financial, as repair bills often hit 60–80% of a new import’s price.',
                  ne: 'उनले बेवास्ता र महिनौँको पर्खाइ दुवै अस्वीकार गरे। मर्मत र पार्टपुर्जाको खर्च नयाँ सामानको ६०–८०% पुग्ने हुनाले मान्छे नयाँ किन्छन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Welche Wirkung hatte der französische Reparierbarkeitsindex im Handel?',
                options: [
                  { key: 'a', label: 'a', text: 'Kundinnen und Kunden ignorierten die Punktzahlen im Regal weitgehend.' },
                  { key: 'b', label: 'b', text: 'Importierte Smartphones verschwanden komplett aus französischen Geschäften.' },
                  { key: 'c', label: 'c', text: 'Viele Hersteller verbesserten ihre Konstruktion, um schlechte Bewertungen zu vermeiden.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Wirkungs-Umkehr-Falle',
                  en: 'Effect-reversal trap',
                  ne: 'असर उल्ट्याउने जाल',
                },
                evidence: 'haben zahlreiche große Marken ihre Bauweise binnen zwei Jahren spürbar überarbeitet – einfach weil niemand mit einer schlechten roten Note neben der Konkurrenz im Regal stehen möchte.',
                explain: {
                  en: 'Rather than being ignored, the visible 1–10 shelf rating pushed major brands to redesign products within two years to avoid poor red scores next to rivals.',
                  ne: 'पसलमा प्रस्ट देखिने १–१० अंकको प्रणालीले गर्दा प्रतिस्पर्धीको छेउमा खराब रेटिङ नदेखियोस् भनेर ठूला ब्रान्डले दुई वर्षमै बनावट सुधारे।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Welche Schwäche kritisiert der Referent an der neuen europäischen Reparatur-Richtlinie?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie schließt Reparaturen nach Ablauf der regulären Garantie völlig aus.' },
                  { key: 'b', label: 'b', text: 'Sie erfasst erst wenige Produktgruppen und begrenzt Ersatzteilpreise kaum.' },
                  { key: 'c', label: 'c', text: 'Sie verbietet den privaten Weiterverkauf gebrauchter Haushaltsgeräte.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Fortschritt-aber-Lücke-Falle',
                  en: 'Progress-with-loophole trap',
                  ne: 'प्रगतिसँगै कमजोरी औँल्याउने जाल',
                },
                evidence: 'Bislang gilt die Regel nur für einen begrenzten Teil aller Produktgruppen, und solange Firmen überzogene Preise für einzelne Ersatzmodule verlangen dürfen, bleiben ärgerliche Schlupflöcher bestehen.',
                explain: {
                  en: 'The directive does cover post-warranty repairs (ruling out a), but only applies to a limited subset of products and still allows inflated spare-module prices.',
                  ne: 'यो नियम वारेन्टीपछि पनि लागू हुन्छ, तर सीमित वस्तुमा मात्र समेटिएको र पार्टपुर्जाको अत्यधिक भाउ नरोकिएकाले अझै कमजोरी बाँकी छ।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Welches Problem im Softwarebereich prangert Prof. Dr. Hartmann an?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderne Bildschirme zerbrechen deutlich schneller als ältere Modelle.' },
                  { key: 'b', label: 'b', text: 'Hersteller verlangen hohe monatliche Gebühren für jedes neue Update.' },
                  { key: 'c', label: 'c', text: 'Das frühe Ende von Sicherheitsupdates macht funktionsfähige Geräte unbrauchbar.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Ursache-Falle',
                  en: 'Dismissed-cause trap',
                  ne: 'नकारिएको कारणको जाल',
                },
                evidence: 'stellen manche Anbieter schon nach drei oder vier Jahren jegliche Sicherheitsupdates ein und zwingen Nutzerinnen und Nutzer damit, technisch völlig intakte Geräte frühzeitig auszumustern.',
                explain: {
                  en: 'He dismisses broken screens and monthly fees; ending security updates after 3–4 years forces users to replace otherwise working hardware.',
                  ne: 'फुटेको स्क्रिन वा मासिक शुल्क मुख्य कारण होइन; ३–४ वर्षमै सेक्युरिटी अपडेट रोकिदिँदा ठीकठाक चलेका डिभाइस पनि फाल्नुपर्ने बाध्यता बन्छ।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wie schätzt der Referent die Rolle ehrenamtlicher Repair-Cafés ein?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie stärken das Reparatur-Selbstvertrauen und bewahren viele Kleingeräte vor dem Müll.' },
                  { key: 'b', label: 'b', text: 'Sie machen klassische Fachwerkstätten für Großgeräte überflüssig.' },
                  { key: 'c', label: 'c', text: 'Sie schaden gewerblichen Handwerksbetrieben durch unfaire Konkurrenz.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Entkräftete-Kritik-Falle',
                  en: 'Disproved-fear trap',
                  ne: 'गलत साबित भएको डरको जाल',
                },
                evidence: 'Die Treffpunkte ersetzen zwar keinen Fachbetrieb für komplexe Großgeräte, geben den Menschen aber das praktische Selbstvertrauen zurück und retten tausende Toaster, Lampen und Radios vor dem Müll.',
                explain: {
                  en: 'Unfair-competition fears proved false (killing c), and they do not replace workshops for major appliances (killing b); they rebuild practical confidence and rescue small devices.',
                  ne: 'व्यावसायिक पसललाई घाटा हुने डर गलत साबित भयो र ठूला मेसिनमा यिनले वर्कसपको ठाउँ लिँदैनन्; यिनले आत्मविश्वास बढाउँछन् र साना उपकरण फोहोर हुनबाट जोगाउँछन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Was empfiehlt Prof. Dr. Hartmann Kommunen und öffentlichen Einrichtungen konkret?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein generelles Einfuhrverbot für preiswerte Elektronik durchzusetzen.' },
                  { key: 'b', label: 'b', text: 'Bei öffentlichen Einkäufen modulare Bauweise und lange Ersatzteilgarantien vorzuschreiben.' },
                  { key: 'c', label: 'c', text: 'Kostenlose langlebige Computer an alle Haushalte zu verteilen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Statt-Konstruktion-Falle',
                  en: '“Instead of” trap',
                  ne: '“Statt” विपरीत विकल्पको जाल',
                },
                evidence: 'Wenn Kommunen bei jeder Ausschreibung für Dienstrechner und Küchengeräte zwingend modulare Bauweise und mindestens sieben Jahre Ersatzteilgarantie verlangen',
                explain: {
                  en: 'He dismisses import bans and free handouts (“Statt …”), advising public tenders to require modular hardware and 7-year spare-part guarantees.',
                  ne: 'आयात प्रतिबन्ध वा सित्तैमा सामान बाँड्नुको सट्टा सरकारी खरिदमा मोड्युलर बनावट र ७ वर्षको पार्टपुर्जा ग्यारेन्टी अनिवार्य गर्न उनले सुझाए।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welches Fazit zieht der Referent am Ende seines Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Erst das Zusammenspiel aus Gesetzen, modularem Design und fairen Preisen verändert den Alltag.' },
                  { key: 'b', label: 'b', text: 'Vor allem das schlechte Gewissen der Käuferinnen und Käufer löst die Wegwerfkrise.' },
                  { key: 'c', label: 'c', text: 'Technische Neuerungen sollten zum Schutz der Umwelt vorübergehend gestoppt werden.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Einseitige-Schlussfolgerung-Falle',
                  en: 'One-sided conclusion trap',
                  ne: 'एकपक्षीय निष्कर्षको जाल',
                },
                evidence: 'Erst wenn verbindliche Produktregeln, modulares Design und steuerlich faire Reparaturpreise ineinandergreifen, wird das Reparieren wieder zum normalen Alltag.',
                explain: {
                  en: 'He rejects stopping tech progress and putting all blame on individual consciences, concluding that laws, modular design, and fair tax/repair pricing must work together.',
                  ne: 'प्राविधिक प्रगति रोक्ने वा ग्राहकलाई मात्र दोष दिने होइन; कडा नियम, मोड्युलर डिजाइन र उचित मर्मत मूल्य सँगै मिल्दा मात्र परिवर्तन आउँछ।',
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
          'Sie lesen in einem Verbraucher-Blog vier Beiträge zum Thema „Mieten, Leihen, Teilen – ist Besitzen bald überholt?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person teilt sich ein Lastenfahrrad mit anderen Haushalten im Wohnviertel?',
          options: [
            { key: 'a', label: 'a', text: 'Miriam' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Uwe' },
            { key: 'd', label: 'd', text: 'Jannik' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Mieten statt Kaufen im Alltag',
            cards: [
              {
                key: 'a',
                title: 'Miriam (34, Kinderärztin und Mutter von zwei Kindern)',
                meta: 'Verbraucherforum · vor 4 Stunden',
                de: 'Bei unseren Kindern ist das Mietmodell für mich ein echter Segen. Kinderfahrräder, Schneeanzüge und Kraxen sind nach einem halben Jahr ohnehin wieder zu klein – statt jedes Mal neu zu kaufen oder alles im Keller einzulagern, tauschen wir die Größe einfach per Abo gegen die nächste aus. Ein Kleider-Abo für meine eigene Arbeitskleidung habe ich vor einem Jahr ebenfalls ausprobiert, aber rasch wieder gekündigt: Das ständige Einpacken, das Ausdrucken von Retourenscheinen und der Gang zur Paketstation haben mich im stressigen Familienalltag schlicht zu viel Zeit gekostet. Carsharing haben wir bislang nie gebraucht, weil die Straßenbahn direkt vor unserer Tür hält.',
                marks: [
                  ['Kinderfahrräder, Schneeanzüge und Kraxen sind nach einem halben Jahr ohnehin wieder zu klein', 'answer'],
                  ['Ein Kleider-Abo für meine eigene Arbeitskleidung habe ich vor einem Jahr ebenfalls ausprobiert, aber rasch wieder gekündigt: Das ständige Einpacken, das Ausdrucken von Retourenscheinen und der Gang zur Paketstation', 'answer'],
                  ['Carsharing haben wir bislang nie gebraucht', 'trap'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (26, Architekturstudentin)',
                meta: 'Verbraucherforum · gestern',
                de: 'In unserem Hinterhof teilen wir uns seit letztem Sommer zu sechst ein elektrisches Lastenfahrrad, und für Modellbau oder kleinere Reparaturen nutze ich regelmäßig unseren Stadtteil-Leihladen. Da mein Einzimmer-Apartment kaum Stauraum bietet, bin ich enorm dankbar, mir Stichsäge, Leiter oder Nähmaschine nur für ein Wochenende ausleihen zu können. Ärgerlich finde ich jedoch, dass manche Vorgänger die Geräte verdreckt oder ohne wichtiges Zubehör zurückbringen, sodass man erst eine Stunde verliert, bevor man loslegen kann. Übrigens muss ich über den modernen Begriff „Sharing Economy“ manchmal schmunzeln: In meiner Heimatstadt Kathmandu war es zwischen Nachbarn und Verwandten schon immer ganz selbstverständlich, Werkzeuge und Festkleidung miteinander zu teilen.',
                marks: [
                  ['teilen wir uns seit letztem Sommer zu sechst ein elektrisches Lastenfahrrad', 'clue'],
                  ['Da mein Einzimmer-Apartment kaum Stauraum bietet, bin ich enorm dankbar, mir Stichsäge, Leiter oder Nähmaschine nur für ein Wochenende ausleihen zu können', 'answer'],
                  ['dass manche Vorgänger die Geräte verdreckt oder ohne wichtiges Zubehör zurückbringen', 'answer'],
                  ['war es zwischen Nachbarn und Verwandten schon immer ganz selbstverständlich, Werkzeuge und Festkleidung miteinander zu teilen', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Uwe (57, selbstständiger Schreiner)',
                meta: 'Verbraucherforum · vor 2 Tagen',
                de: 'Wenn ich die grünen Werbesprüche mancher kommerzieller Mietplattformen lese, bleibe ich ausgesprochen skeptisch. Oft steckt hinter dem angeblichen Umweltschutz vor allem ein cleveres Geschäftsmodell mit saftigen Monatsgebühren. Bei hochwertigem Werkzeug oder Haushaltsgeräten, die man über zwanzig Jahre hinweg regelmäßig nutzt und gut pflegt, ist langlebiger Eigenbesitz samt Reparierbarkeit oft nachhaltiger, als ständig Pakete hin- und herzuschicken. Natürlich gibt es Ausnahmen: Einen schweren Parkettschleifer, den man nur einmal im Jahrzehnt für ein Wochenende benötigt, leiht man sinnvollerweise beim Fachverleih aus.',
                marks: [
                  ['Oft steckt hinter dem angeblichen Umweltschutz vor allem ein cleveres Geschäftsmodell mit saftigen Monatsgebühren', 'answer'],
                  ['ist langlebiger Eigenbesitz samt Reparierbarkeit oft nachhaltiger, als ständig Pakete hin- und herzuschicken', 'answer'],
                  ['leiht man sinnvollerweise beim Fachverleih aus', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Jannik (29, Softwareentwickler)',
                meta: 'Verbraucherforum · vor 3 Tagen',
                de: 'Vor zwei Jahren habe ich meinen eigenen Kleinwagen verkauft und kombiniere seitdem eine Bahncard mit stationsbasiertem Carsharing. Finanziell hat sich dieser Schritt enorm gelohnt: Zieht man Versicherung, Stellplatz, Inspektionen und Wertverlust ab, spare ich heute im Schnitt rund dreihundert Euro jeden Monat und habe endlich keinen Ärger mehr mit der Parkplatzsuche. Einen klaren Nachteil will ich aber nicht verschweigen: An langen Feiertagswochenenden und in den Sommerferien sind die freien Fahrzeuge in unserem Viertel oft Wochen im Voraus ausgebucht, weshalb spontane Familienausflüge aufs Land deutlich schwieriger geworden sind.',
                marks: [
                  ['spare ich heute im Schnitt rund dreihundert Euro jeden Monat', 'answer'],
                  ['An langen Feiertagswochenenden und in den Sommerferien sind die freien Fahrzeuge in unserem Viertel oft Wochen im Voraus ausgebucht', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer bezweifelt, dass hinter teuren gewerblichen Mietangeboten wirklich der Schutz der Umwelt steht?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe' },
              { key: 'd', label: 'd', text: 'Jannik' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Abo-Kritik-Verwechslung (a vs. c)',
              en: 'Subscription-critique split',
              ne: 'सदस्यता आलोचना छुट्याउने जाल',
            },
            evidence: 'Wenn ich die grünen Werbesprüche mancher kommerzieller Mietplattformen lese, bleibe ich ausgesprochen skeptisch. Oft steckt hinter dem angeblichen Umweltschutz vor allem ein cleveres Geschäftsmodell mit saftigen Monatsgebühren.',
            explain: {
              en: 'Miriam cancelled her clothes box due to time hassle, whereas Uwe questions the environmental marketing of pricey commercial rental platforms.',
              ne: 'Miriam ले झन्झटले कपडा अर्डर रद्द गरिन्, तर Uwe ले महँगा भाडा प्लेटफर्मको हरियो नारामाथि नै शंका गर्छन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Für wen ist begrenzter Platz in der Wohnung ein Hauptgrund für das Ausleihen von Werkzeugen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe' },
              { key: 'd', label: 'd', text: 'Jannik' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Keller-vs.-Apartment-Falle (a vs. b)',
              en: 'Cellar-vs.-studio-space trap',
              ne: 'भण्डारण ठाउँको सन्दर्भ जाल',
            },
            evidence: 'Da mein Einzimmer-Apartment kaum Stauraum bietet, bin ich enorm dankbar, mir Stichsäge, Leiter oder Nähmaschine nur für ein Wochenende ausleihen zu können.',
            explain: {
              en: 'Miriam mentions not storing kids’ bikes in her cellar, whereas Lakshmi specifically borrows tools because her one-room flat has almost no storage space.',
              ne: 'Miriam ले बच्चाका सामान राख्ने कुरा गरेकी छन्, तर सानो कोठामा ठाउँ नभएकाले औजार भाडामा लिने लक्ष्मी श्रेष्ठ हुन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer konnte seine monatlichen Ausgaben durch den Verzicht auf eigenen Fahrzeugbesitz deutlich senken?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe' },
              { key: 'd', label: 'd', text: 'Jannik' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Carsharing-Stichwort-Falle (a vs. d)',
              en: 'Carsharing-keyword trap',
              ne: '“Carsharing” शब्दको जाल',
            },
            evidence: 'Vor zwei Jahren habe ich meinen eigenen Kleinwagen verkauft und kombiniere seitdem eine Bahncard mit stationsbasiertem Carsharing. ... spare ich heute im Schnitt rund dreihundert Euro jeden Monat',
            explain: {
              en: 'Miriam only mentions she has never needed carsharing; Jannik sold his car and saves around €300 every month.',
              ne: 'Miriam ले कारसेयरिङ कहिल्यै चलाइनँ मात्र भनिन्; आफ्नै कार बेचेर महिनाको करिब ३०० युरो जोगाउने Jannik हुन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer lobt das Mieten bei Dingen, die wegen schnellen Wachstums nur kurz genutzt werden können?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe' },
              { key: 'd', label: 'd', text: 'Jannik' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Kurzzeit-Bedarf-Falle (a vs. c)',
              en: 'Growth vs. rare-use trap',
              ne: 'छिटो सानो हुने र विरलै चाहिने बीचको जाल',
            },
            evidence: 'Kinderfahrräder, Schneeanzüge und Kraxen sind nach einem halben Jahr ohnehin wieder zu klein – statt jedes Mal neu zu kaufen oder alles im Keller einzulagern, tauschen wir die Größe einfach per Abo gegen die nächste aus.',
            explain: {
              en: 'Miriam praises subscriptions for children’s bikes and snowsuits that kids outgrow every six months.',
              ne: 'बच्चा छिट्टै हुर्किने हुँदा ६ महिनामा सानो हुने साइकल र लुगा भाडामा लिनु उत्तम रहेको Miriam ले लेखेकी छन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer zieht langlebige, reparierbare eigene Gegenstände dem häufigen Versenden von Mietwaren vor?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe' },
              { key: 'd', label: 'd', text: 'Jannik' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Paket-Stichwort-Falle (a vs. c)',
              en: 'Parcel-keyword split',
              ne: 'प्याकेट पठाउने शब्दको जाल',
            },
            evidence: 'Bei hochwertigem Werkzeug oder Haushaltsgeräten, die man über zwanzig Jahre hinweg regelmäßig nutzt und gut pflegt, ist langlebiger Eigenbesitz samt Reparierbarkeit oft nachhaltiger, als ständig Pakete hin- und herzuschicken.',
            explain: {
              en: 'Miriam mentions parcels only as personal hassle; Uwe argues ecologically for owning durable, repairable tools over shipping rental parcels back and forth.',
              ne: 'Miriam लाई पार्सल पठाउन समय लाग्छ, तर Uwe ले बारम्बार पार्सल ओसार्नुभन्दा टिकाउ र मर्मत गर्न मिल्ने आफ्नै सामान राख्नु दिगो हुने तर्क गर्छन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer sieht die knappe Verfügbarkeit zu besonders gefragten Reisezeiten als Schwäche seines Modells?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe' },
              { key: 'd', label: 'd', text: 'Jannik' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Familie-Stichwort-Falle (a vs. d)',
              en: 'Family-keyword split',
              ne: 'परिवार शब्दमा झुक्किने जाल',
            },
            evidence: 'An langen Feiertagswochenenden und in den Sommerferien sind die freien Fahrzeuge in unserem Viertel oft Wochen im Voraus ausgebucht, weshalb spontane Familienausflüge aufs Land deutlich schwieriger geworden sind.',
            explain: {
              en: 'Jannik points out that carsharing vehicles are booked out weeks ahead on holiday weekends and summer breaks, hampering spontaneous family trips.',
              ne: 'लामो बिदा र गर्मी छुट्टीमा कारसेयरिङका गाडी हप्तौँअघि नै बुक हुने भएकाले परिवारसँग घुम्न गाह्रो हुने कमजोरी Jannik ले औँल्याएका छन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer ärgert sich darüber, dass ausgeliehene Gegenstände manchmal unvollständig oder verschmutzt übergeben werden?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe' },
              { key: 'd', label: 'd', text: 'Jannik' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Alltagsärger-Zuordnung',
              en: 'Specific-frustration match',
              ne: 'विशेष समस्याको पहिचान',
            },
            evidence: 'Ärgerlich finde ich jedoch, dass manche Vorgänger die Geräte verdreckt oder ohne wichtiges Zubehör zurückbringen, sodass man erst eine Stunde verliert',
            explain: {
              en: 'Lakshmi notes that careless prior borrowers sometimes return dirty tools or leave out key accessories, costing her an hour.',
              ne: 'अघिल्ला प्रयोगकर्ताले सामान फोहोर वा अधुरो फर्काउँदा काम थाल्न एक घण्टा खेर जाने गुनासो लक्ष्मी श्रेष्ठले गरेकी छन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer hat ein Mietmodell für Berufskleidung wegen des hohen organisatorischen Aufwands wieder beendet?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe' },
              { key: 'd', label: 'd', text: 'Jannik' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Kleidung-Stichwort-Falle (a vs. b)',
              en: 'Clothing-keyword split',
              ne: 'कपडा शब्दमा झुक्किने जाल',
            },
            evidence: 'Ein Kleider-Abo für meine eigene Arbeitskleidung habe ich vor einem Jahr ebenfalls ausprobiert, aber rasch wieder gekündigt: Das ständige Einpacken, das Ausdrucken von Retourenscheinen und der Gang zur Paketstation haben mich im stressigen Familienalltag schlicht zu viel Zeit gekostet.',
            explain: {
              en: 'Lakshmi mentions sharing festival clothes in Nepal, whereas Miriam tried and quickly cancelled a workwear rental subscription due to constant packing and shipping.',
              ne: 'लक्ष्मीले नेपालमा चाडपर्वको लुगा साट्ने कुरा गरेकी छन्; प्याकिङ र पार्सल झन्झटले अफिस लुगाको सदस्यता रद्द गर्ने Miriam हुन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer betont, dass gemeinschaftliches Teilen in der eigenen Heimat schon lange vor dem aktuellen Trend ganz selbstverständlich war?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe' },
              { key: 'd', label: 'd', text: 'Jannik' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Tradition-vs.-Trend-Erkennung',
              en: 'Tradition vs. buzzword match',
              ne: 'परम्परा र आधुनिक नारा चिन्ने प्रश्न',
            },
            evidence: 'Übrigens muss ich über den modernen Begriff „Sharing Economy“ manchmal schmunzeln: In meiner Heimatstadt Kathmandu war es zwischen Nachbarn und Verwandten schon immer ganz selbstverständlich, Werkzeuge und Festkleidung miteinander zu teilen.',
            explain: {
              en: 'Lakshmi smiles at the buzzword “Sharing Economy”, noting that sharing tools and festive clothes among neighbors and relatives has always been normal in Kathmandu.',
              ne: 'आधुनिक “Sharing Economy” शब्द सुन्दा हाँसो उठ्ने भन्दै लक्ष्मी श्रेष्ठले काठमाडौँमा छिमेकी र नातेदारबीच सामान साट्नु पहिलेदेखि नै सामान्य भएको बताएकी छन्।',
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
          'Sie lesen in einer Wirtschaftszeitung einen Artikel über nachhaltige Verpackungen und Kreislaufwirtschaft. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Kaum ein Land in Europa produziert pro Kopf so viel Verpackungsmüll wie Deutschland.“ → führt direkt in die Ursachen im ersten Absatz ein.',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Vom Wegwerfartikel zum Wertstoff: Wie Kreislaufwirtschaft Verpackungen verändert',
            subhead: 'Mehrwegpfand, einheitliche Rückgabesysteme und sortenreine Kunststoffe stellen Handel und Hersteller vor neue Aufgaben',
            paragraphs: [
              {
                de: 'Kaum ein Land in Europa produziert pro Kopf so viel Verpackungsmüll wie Deutschland: Über zweihundert Kilogramm Pappe, Glas und Kunststoff fallen jährlich pro Einwohner an. [10] Immer kleinere Single-Haushalte, spontane Mahlzeiten zum Mitnehmen und Millionen täglich ausgelieferter Versandkartons lassen die Abfallberge trotz intensiver Mülltrennung weiter anwachsen.',
                marks: [
                  ['Über zweihundert Kilogramm Pappe, Glas und Kunststoff fallen jährlich pro Einwohner an', 'clue'],
                  ['spontane Mahlzeiten zum Mitnehmen und Millionen täglich ausgelieferter Versandkartons', 'clue'],
                ],
              },
              {
                de: 'Um der Einwegflut im Außer-Haus-Verkauf entgegenzuwirken, verpflichtet das Gesetz Restaurants und Bäckereien seit einiger Zeit, auch Mehrwegbehälter anzubieten. In der Praxis zögern jedoch noch viele Kundinnen und Kunden, einen Pfandbecher oder eine wiederverwendbare Salatschale mitzunehmen. [11] Wer mittags in der einen Straße eine Suppe kauft und das Gefäß abends erst umständlich durch die halbe Stadt zurücktragen muss, greift aus Bequemlichkeit doch wieder zur Einwegbox.',
                marks: [
                  ['zögern jedoch noch viele Kundinnen und Kunden, einen Pfandbecher oder eine wiederverwendbare Salatschale mitzunehmen', 'clue'],
                  ['das Gefäß abends erst umständlich durch die halbe Stadt zurücktragen muss', 'answer'],
                ],
              },
              {
                de: 'Dass es deutlich einfacher geht, beweist ein Blick auf den deutschen Getränkemarkt. Einheitliche Mehrwegkästen und genormte Flaschen lassen sich in fast jedem Supermarkt per Automat zurückgeben und bis zu fünfzigmal neu befüllen. [12] Erste Großstädte testen dieses Prinzip inzwischen erfolgreich auch für einheitliche Versandboxen im Online-Handel und standardisierte Essensschalen.',
                marks: [
                  ['Einheitliche Mehrwegkästen und genormte Flaschen lassen sich in fast jedem Supermarkt per Automat zurückgeben', 'clue'],
                  ['Erste Großstädte testen dieses Prinzip inzwischen erfolgreich auch für einheitliche Versandboxen', 'answer'],
                ],
              },
              {
                de: 'Wo Einwegverpackungen aus Hygiene- oder Gewichtsgründen unverzichtbar bleiben, entscheidet bereits die Gestaltung in der Fabrik über ihr späteres Schicksal. Viele moderne Snacktüten und Kaffeebeutel bestehen aus hauchdünnen Schichten aus Aluminium, Papier und verschiedenen Plastiksorten, die untrennbar miteinander verschweißt sind. [13] Am Ende bleibt den Entsorgern oft nichts anderes übrig, als diese sogenannten Verbundstoffe schlicht zu verbrennen, anstatt neuen Rohstoff daraus zu gewinnen.',
                marks: [
                  ['hauchdünnen Schichten aus Aluminium, Papier und verschiedenen Plastiksorten, die untrennbar miteinander verschweißt sind', 'clue'],
                  ['diese sogenannten Verbundstoffe schlicht zu verbrennen', 'answer'],
                ],
              },
              {
                de: 'Zahlreiche Handelsketten setzen daher verstärkt auf das Prinzip „Design für Recycling“. Statt tiefschwarzer Kunststoffschalen, die optische Sensoren in Sortieranlagen gar nicht erkennen können, nutzen sie nun transparente Schalen aus einem einzigen Material mit leicht ablösbaren Etiketten. [14] Auf diese Weise entsteht aus gebrauchten Joghurtbechern tatsächlich wieder hochwertiges Granulat für neue Lebensmittelverpackungen statt minderwertiger Parkbänke.',
                marks: [
                  ['transparente Schalen aus einem einzigen Material mit leicht ablösbaren Etiketten', 'clue'],
                  ['entsteht aus gebrauchten Joghurtbechern tatsächlich wieder hochwertiges Granulat', 'answer'],
                ],
              },
              {
                de: 'Trotz solcher technischen Fortschritte warnen Umweltökonomen davor, die Verantwortung allein auf das Gewissen beim Wocheneinkauf abzuwälzen. Freiwillige Siegel erreichen meist nur eine engagierte Minderheit, solange schädliche Wegwerfverpackungen im Einkauf billiger bleiben als kreislauffähige Lösungen. [15] Erst wenn sich umweltfreundliche Gestaltung auch betriebswirtschaftlich unmittelbar auszahlt, wird die echte Kreislaufwirtschaft vom Nischenprojekt zum Regelfall.',
                marks: [
                  ['solange schädliche Wegwerfverpackungen im Einkauf billiger bleiben', 'clue'],
                  ['Erst wenn sich umweltfreundliche Gestaltung auch betriebswirtschaftlich unmittelbar auszahlt', 'answer'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Entscheidend für diesen jahrzehntelangen Erfolg ist ein offenes Poolsystem, das alle Händler miteinander vernetzt.',
              },
              {
                key: 'b',
                de: 'Bereits im siebzehnten Jahrhundert beherrschten venezianische Glasbläser die Herstellung hauchdünner Trinkgefäße.',
              },
              {
                key: 'c',
                de: 'Durch diese scheinbar kleinen Änderungen verdoppelt sich in vielen Sortierwerken die nutzbare Reinheit des wiedergewonnenen Kunststoffs.',
              },
              {
                key: 'd',
                de: 'Ausschlaggebend für diese Rekordwerte sind vor allem veränderte Konsum- und Lebensgewohnheiten der letzten zwanzig Jahre.',
              },
              {
                key: 'e',
                de: 'Zudem testen viele Supermärkte derzeit automatische Selbstbedienungskassen, um Wartezeiten am späten Nachmittag zu verkürzen.',
              },
              {
                key: 'f',
                de: 'Solche mehrschichtigen Mischungen überfordern jedoch selbst modernste mechanische Sortieranlagen hoffnungslos.',
              },
              {
                key: 'g',
                de: 'Häufig scheitert die gute Absicht schlicht daran, dass fast jedes Café ein eigenes, nicht kompatibles Pfandsystem verwendet.',
              },
              {
                key: 'h',
                de: 'Verbindliche europäische Recyclingquoten und gestaffelte Herstellergebühren je nach Umweltverträglichkeit setzen deshalb den entscheidenden finanziellen Anreiz.',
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
              de: 'Referenz-Anker („diese Rekordwerte“)',
              en: 'Reference-anchor check',
              ne: 'संकेत-शब्द मिलान (“diese Rekordwerte”)',
            },
            evidence: 'Über zweihundert Kilogramm Pappe, Glas und Kunststoff fallen jährlich pro Einwohner an. [10] Immer kleinere Single-Haushalte, spontane Mahlzeiten zum Mitnehmen und Millionen täglich ausgelieferter Versandkartons',
            explain: {
              en: 'Sentence d (“diese Rekordwerte”) refers back to the >200 kg per capita waste and introduces the changing lifestyle habits detailed right after [10].',
              ne: 'वाक्य d को “diese Rekordwerte” ले अघिल्लो २०० केजी फोहोरको तथ्यांकलाई जोड्दै लगत्तै आउने जीवनशैलीका उदाहरण खोल्छ।',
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
            answer: 'g',
            trapTag: {
              de: 'Ursache-Beispiel-Brücke',
              en: 'Cause-to-example bridge',
              ne: 'कारण र उदाहरण जोड्ने पुल',
            },
            evidence: 'zögern jedoch noch viele Kundinnen und Kunden, einen Pfandbecher oder eine wiederverwendbare Salatschale mitzunehmen. [11] Wer mittags in der einen Straße eine Suppe kauft und das Gefäß abends erst umständlich durch die halbe Stadt zurücktragen muss',
            explain: {
              en: 'Sentence g explains why customers hesitate: every café uses an incompatible deposit system, which sets up the concrete example of carrying a soup bowl across town.',
              ne: 'वाक्य g ले हरेक क्याफेको फरक भाँडा प्रणाली भएकाले ग्राहक हिचकिचाउँछन् भन्ने कारण दिन्छ, जुन लगत्तै सहरपारि कचौरा फर्काउनुपर्ने उदाहरणसँग मिल्छ।',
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
            answer: 'a',
            trapTag: {
              de: 'Prinzip-Anker („dieses Prinzip“)',
              en: 'Pronoun-chain match',
              ne: 'सर्वनाम शृंखला मिलान',
            },
            evidence: 'Einheitliche Mehrwegkästen und genormte Flaschen lassen sich in fast jedem Supermarkt per Automat zurückgeben und bis zu fünfzigmal neu befüllen. [12] Erste Großstädte testen dieses Prinzip inzwischen erfolgreich',
            explain: {
              en: 'Sentence a names the open retailer pool system behind bottle deposits, giving “dieses Prinzip” in the following sentence its exact antecedent.',
              ne: 'वाक्य a ले सबै पसल जोड्ने साझा पुल प्रणालीको नाम दिन्छ, जसलाई लगत्तैको “dieses Prinzip” ले स्पष्ट संकेत गर्छ।',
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
            answer: 'f',
            trapTag: {
              de: 'Material-Brücke („Solche mehrschichtigen Mischungen“)',
              en: 'Material-reference link',
              ne: 'सामग्री-संकेत मिलान',
            },
            evidence: 'hauchdünnen Schichten aus Aluminium, Papier und verschiedenen Plastiksorten, die untrennbar miteinander verschweißt sind. [13] Am Ende bleibt den Entsorgern oft nichts anderes übrig, als diese sogenannten Verbundstoffe schlicht zu verbrennen',
            explain: {
              en: 'Sentence f (“Solche mehrschichtigen Mischungen”) picks up the fused aluminum/paper/plastic layers and explains why sorting plants cannot handle them, leading into burning.',
              ne: 'वाक्य f ले यस्ता बहु-तहका मिश्रण छुट्याउन आधुनिक सर्टिङ मेसिनसमेत असमर्थ हुने बताउँछ, जसले अन्त्यमा जलाउन बाध्य हुने वाक्यसँग जोड्छ।',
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
            answer: 'c',
            trapTag: {
              de: 'Wirkungs-Brücke („Durch diese scheinbar kleinen Änderungen“)',
              en: 'Result-connector check',
              ne: 'परिणाम-संयोजक जाँच',
            },
            evidence: 'nutzen sie nun transparente Schalen aus einem einzigen Material mit leicht ablösbaren Etiketten. [14] Auf diese Weise entsteht aus gebrauchten Joghurtbechern tatsächlich wieder hochwertiges Granulat',
            explain: {
              en: 'Sentence c refers back to transparent mono-material trays and removable labels (“diese scheinbar kleinen Änderungen”) and shows how doubled purity enables food-grade granulate.',
              ne: 'वाक्य c ले पारदर्शी एउटै सामग्री र सजिलै निस्कने लेबलको सानो परिवर्तनले प्लास्टिकको शुद्धता दोब्बर हुने बताउँदै उच्च गुणस्तरको ग्रान्युल बन्ने नतिजामा जोड्छ।',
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
            answer: 'h',
            trapTag: {
              de: 'Ablenker-Ausschluss (b & e)',
              en: 'Off-topic distractor check',
              ne: 'प्रसंगबाहिरका वाक्य (b र e) हटाउने जाँच',
            },
            evidence: 'solange schädliche Wegwerfverpackungen im Einkauf billiger bleiben als kreislauffähige Lösungen. [15] Erst wenn sich umweltfreundliche Gestaltung auch betriebswirtschaftlich unmittelbar auszahlt',
            explain: {
              en: 'Sentence h connects binding EU quotas and eco-modulated manufacturer fees (“finanziellen Anreiz”) directly to making eco-design pay off financially. Sentences b (Venetian glass) and e (self-checkouts) are off-topic distractors.',
              ne: 'वाक्य h ले EU कोटा र वातावरणअनुसार फरक शुल्कले आर्थिक प्रोत्साहन दिने बताउँछ। वाक्य b (भेनिसको सिसा) र e (सेल्फ-चेकआउट) प्रसंगबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über Ultra-Fast-Fashion und neue Wege in der Textilbranche. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Billig, schneller, weggeworfen: Wie Ultra-Fast-Fashion die Modewelt umkrempelt',
            subhead: 'Tausende neue Entwürfe pro Tag, direkte Luftfracht aus Fabriken und überfüllte Altkleidercontainer zwingen Politik und Handel zum Umdenken',
            paragraphs: [
              {
                de: 'Wer früher über schnelle Mode sprach, dachte an große Ladenketten mit vier oder zwölf Kollektionen pro Jahr. Lange bevor steigende Lebenshaltungskosten die Familienbudgets belasteten oder kurze Videotrends das Kaufverhalten prägten, begannen digitale Billiganbieter dieses Tempo radikal zu sprengen. Das Geheimnis der sogenannten Ultra-Fast-Fashion liegt in einer datengesteuerten Produktion: Plattformen testen täglich tausende neue Schnitte in winzigen Kleinserien von wenigen hundert Stück und lassen erst dann binnen weniger Tage riesige Mengen nachnähen, wenn Klickzahlen und Suchanfragen in Echtzeit nach oben schießen.',
                marks: [
                  ['Lange bevor steigende Lebenshaltungskosten die Familienbudgets belasteten oder kurze Videotrends das Kaufverhalten prägten', 'trap'],
                  ['Plattformen testen täglich tausende neue Schnitte in winzigen Kleinserien von wenigen hundert Stück und lassen erst dann binnen weniger Tage riesige Mengen nachnähen, wenn Klickzahlen und Suchanfragen in Echtzeit nach oben schießen', 'answer'],
                ],
              },
              {
                de: 'Auf den ersten Blick reagieren viele etablierte Marken beruhigend auf die wachsende Kritik und werben großflächig mit Pullovern aus „recyceltem Polyester“. Die Textilforscherin Dr. Franziska Beck betrachtet dieses Versprechen allerdings sehr differenziert: Sie lehnt wiederverwertete Kunstfasern keineswegs pauschal ab, weist aber auf einen entscheidenden Denkfehler hin. Fast das gesamte recycelte Polyester in der Mode stammt nämlich aus alten Plastik-Trinkflaschen – und sobald aus einer Flasche ein T-Shirt wird, verlässt der Kunststoff den geschlossenen Flaschenkreislauf, weil abgetragene Kleidung anschließend kaum jemals ein zweites Mal recycelt wird.',
                marks: [
                  ['Sie lehnt wiederverwertete Kunstfasern keineswegs pauschal ab', 'trap'],
                  ['sobald aus einer Flasche ein T-Shirt wird, verlässt der Kunststoff den geschlossenen Flaschenkreislauf, weil abgetragene Kleidung anschließend kaum jemals ein zweites Mal recycelt wird', 'answer'],
                ],
              },
              {
                de: 'Dass konkrete Gegenmodelle auf kommunaler Ebene funktionieren können, zeigt seit anderthalb Jahren die „Textilwerkstatt Nord“ in einer mittelgroßen norddeutschen Stadt. Statt Altkleider ungesehen in Container zu pressen und ballenweise nach Übersee zu verschiffen, sortieren geschulte Mitarbeitende die Spenden direkt vor Ort. Zwar stiegen die Verkäufe teurer Designerstücke im Viertel dadurch kaum an und auch der städtische Haushalt blieb unverändert, doch fast vierzig Prozent der angelieferten Ware fließen nun gezielt zurück in lokale Secondhand-Läden, Sozialprojekte und Nähkurse für Jugendliche.',
                marks: [
                  ['stiegen die Verkäufe teurer Designerstücke im Viertel dadurch kaum an', 'trap'],
                  ['fast vierzig Prozent der angelieferten Ware fließen nun gezielt zurück in lokale Secondhand-Läden, Sozialprojekte und Nähkurse für Jugendliche', 'answer'],
                ],
              },
              {
                de: 'Unter unabhängigen europäischen Modeschöpferinnen und Änderungsschneidereien wächst unterdessen die Besorgnis. Ihre Kritik richtet sich weniger gegen junge Menschen, die gern bunte Trends ausprobieren, als vielmehr gegen eine schleichende Verzerrung des Preisgefühls: Wenn Online-Plattformen einen gefütterten Wintermantel für fünfzehn Euro inklusive Versand bewerben, verlieren viele Kundinnen jedes realistische Gespür dafür, was faire Löhne, geprüfte Stoffe und sorgfältige Handarbeit tatsächlich kosten müssen.',
                marks: [
                  ['weniger gegen junge Menschen, die gern bunte Trends ausprobieren', 'trap'],
                  ['verlieren viele Kundinnen jedes realistische Gespür dafür, was faire Löhne, geprüfte Stoffe und sorgfältige Handarbeit tatsächlich kosten müssen', 'answer'],
                ],
              },
              {
                de: 'Auf politischer Ebene rückt deshalb zunehmend das Verursacherprinzip in den Mittelpunkt – prominent etwa in den französischen Gesetzesplänen für ein ökologisches Malus-System. Ein vollständiges Verkaufsverbot für internationale Modeportale ist darin nicht vorgesehen. Stattdessen sollen Hersteller je nach Umweltbelastung und Kurzlebigkeit ihrer Kollektionen abgestufte Abgaben pro Kleidungsstück zahlen, aus deren Erlösen kommunale Sortierzentren und vergünstigte Reparaturen bei lokalen Schneidern finanziert werden.',
                marks: [
                  ['Ein vollständiges Verkaufsverbot für internationale Modeportale ist darin nicht vorgesehen', 'trap'],
                  ['abgestufte Abgaben pro Kleidungsstück zahlen, aus deren Erlösen kommunale Sortierzentren und vergünstigte Reparaturen bei lokalen Schneidern finanziert werden', 'answer'],
                ],
              },
              {
                de: 'Ein Blick auf die gesamte Debatte macht deutlich, dass einfache Schuldzuweisungen ins Leere laufen. Weder hilft es, Familien mit knappem Einkommen moralisch für günstige Einkäufe zu verurteilen, noch lässt sich der wachsende Textilmüll durch völlige Regellosigkeit eindämmen. Nachhaltige Mode wird erst dann massentauglich, wenn strenge Zoll- und Qualitätskontrollen für Billigpakete, transparente Lieferketten und bezahlbare Reparaturangebote sinnvoll zusammenwirken.',
                marks: [
                  ['Weder hilft es, Familien mit knappem Einkommen moralisch für günstige Einkäufe zu verurteilen, noch lässt sich der wachsende Textilmüll durch völlige Regellosigkeit eindämmen', 'clue'],
                  ['wenn strenge Zoll- und Qualitätskontrollen für Billigpakete, transparente Lieferketten und bezahlbare Reparaturangebote sinnvoll zusammenwirken', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Was kennzeichnet laut dem ersten Absatz das Geschäftsmodell von Ultra-Fast-Fashion-Plattformen?',
            options: [
              { key: 'a', label: 'a', text: 'Sie testen viele Entwürfe in kleinen Stückzahlen und produzieren nur Online-Hits rasch nach.' },
              { key: 'b', label: 'b', text: 'Sie sind erst infolge gestiegener Lebenshaltungskosten neu entstanden.' },
              { key: 'c', label: 'c', text: 'Sie beschränken ihr Angebot bewusst auf zwölf feste Jahreskollektionen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zeitvorgriff-Falle („Lange bevor …“)',
              en: 'Timeline-order trap',
              ne: '“Lange bevor” समय-क्रम जाल',
            },
            evidence: 'Plattformen testen täglich tausende neue Schnitte in winzigen Kleinserien von wenigen hundert Stück und lassen erst dann binnen weniger Tage riesige Mengen nachnähen, wenn Klickzahlen und Suchanfragen in Echtzeit nach oben schießen.',
            explain: {
              en: 'Twelve collections was the old model, and ultra-fast platforms began long before inflation hit. Their method is tiny test batches scaled up only when real-time clicks spike.',
              ne: '१२ कलेक्सन पुरानो शैली थियो र यो महँगी बढ्नुअघि नै सुरु भएको हो। मुख्य तरिका सानो संख्यामा परीक्षण गरेर अनलाइन क्लिक बढेपछि मात्र ठूलो परिमाणमा सिलाउनु हो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Welches Problem sieht Dr. Franziska Beck bei Kleidung aus recyceltem Polyester?',
            options: [
              { key: 'a', label: 'a', text: 'Wiederverwertete Kunstfasern sind grundsätzlich gesundheitsschädlich auf der Haut.' },
              { key: 'b', label: 'b', text: 'Modeketten lehnen die Nutzung von alten Plastikflaschen bislang komplett ab.' },
              { key: 'c', label: 'c', text: 'Plastikflaschen gehen ihrem eigenen Kreislauf verloren, da Shirts selten erneut recycelt werden.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Differenzierungs-Prüfung („keineswegs pauschal“)',
              en: 'Nuanced-critique check',
              ne: 'सन्तुलित आलोचना चिन्ने प्रश्न',
            },
            evidence: 'sobald aus einer Flasche ein T-Shirt wird, verlässt der Kunststoff den geschlossenen Flaschenkreislauf, weil abgetragene Kleidung anschließend kaum jemals ein zweites Mal recycelt wird.',
            explain: {
              en: 'She does not reject synthetic fibers outright; her concern is that turning PET bottles into T-shirts breaks the closed bottle loop because worn shirts are rarely recycled again.',
              ne: 'उनी रिसाइकल फाइबरको पूरै विरोधी होइनन्; प्लास्टिक बोतललाई टि-सर्ट बनाउँदा बोतलको बन्द चक्र टुट्छ किनकि पुराना लुगा फेरि विरलै रिसाइकल हुन्छन्।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welchen Erfolg verzeichnet das kommunale Projekt „Textilwerkstatt Nord“?',
            options: [
              { key: 'a', label: 'a', text: 'Die Umsätze lokaler Designer-Boutiquen nahmen deutlich zu.' },
              { key: 'b', label: 'b', text: 'Ein großer Teil nutzbarer Altkleider bleibt für Secondhand-Läden und Jugendkurse vor Ort.' },
              { key: 'c', label: 'c', text: 'Die Stadt konnte ihren gesamten Sozialhaushalt spürbar kürzen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kaum-Veränderung-Falle',
              en: 'Negligible-effect distractor trap',
              ne: 'नगन्य असरको जाल',
            },
            evidence: 'fast vierzig Prozent der angelieferten Ware fließen nun gezielt zurück in lokale Secondhand-Läden, Sozialprojekte und Nähkurse für Jugendliche.',
            explain: {
              en: 'Designer sales barely changed and city budgets stayed flat. The real success is returning nearly 40% of donations into local thrift shops, social projects, and youth sewing classes.',
              ne: 'महँगा डिजाइनर कपडाको बिक्री खासै बढेन र बजेट पनि बदलिएन; मुख्य उपलब्धि झन्डै ४०% कपडा स्थानीय सेकेन्डह्यान्ड पसल र युवा सिलाइ कक्षामा फर्कनु हो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Was bereitet unabhängigen Modeschöpferinnen und Schneidereien laut dem vierten Absatz die größte Sorge?',
            options: [
              { key: 'a', label: 'a', text: 'Dass Extrempreise das Bewusstsein für die echten Kosten fairer Handarbeit zerstören.' },
              { key: 'b', label: 'b', text: 'Dass junge Käuferinnen überhaupt kein Interesse mehr an bunter Mode zeigen.' },
              { key: 'c', label: 'c', text: 'Dass Wintermäntel nicht mehr direkt nach Hause geliefert werden dürfen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Weniger-gegen-als-vielmehr-Falle',
              en: '“Less against X than against Y” trap',
              ne: '“weniger … als vielmehr” जाल',
            },
            evidence: 'verlieren viele Kundinnen jedes realistische Gespür dafür, was faire Löhne, geprüfte Stoffe und sorgfältige Handarbeit tatsächlich kosten müssen.',
            explain: {
              en: 'They do not blame young people for liking colorful trends; their real fear is that €15 coats destroy customers’ sense of what fair wages and solid craftsmanship cost.',
              ne: 'रङ्गीन फेसन मन पराउने युवालाई दोष दिनु उनीहरूको उद्देश्य होइन; १५ युरोको कोटले उचित ज्याला र गुणस्तरीय कामको वास्तविक मूल्यप्रतिको बुझाइ नै बिगार्ने चिन्ता हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Wie funktioniert das im fünften Absatz beschriebene französische Malus-System?',
            options: [
              { key: 'a', label: 'a', text: 'Internationale Modeportale erhalten ein vollständiges Verkaufsverbot.' },
              { key: 'b', label: 'b', text: 'Hersteller zahlen Umweltabgaben pro Stück, die Sortierung und Reparaturen mitfinanzieren.' },
              { key: 'c', label: 'c', text: 'Verbraucher zahlen beim Kauf in Secondhand-Läden eine zusätzliche Umweltsteuer.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kein-Totalverbot-Falle',
              en: 'No-blanket-ban trap',
              ne: 'पूर्ण प्रतिबन्ध होइन भन्ने जाल',
            },
            evidence: 'Stattdessen sollen Hersteller je nach Umweltbelastung und Kurzlebigkeit ihrer Kollektionen abgestufte Abgaben pro Kleidungsstück zahlen, aus deren Erlösen kommunale Sortierzentren und vergünstigte Reparaturen bei lokalen Schneidern finanziert werden.',
            explain: {
              en: 'A total sales ban is explicitly ruled out (“nicht vorgesehen”). Instead, tiered producer fees per garment fund municipal sorting hubs and subsidized tailoring repairs.',
              ne: 'अनलाइन पोर्टल पूरै बन्द गर्ने नियम यसमा छैन; बरु उत्पादकले प्रति कपडा तिर्ने शुल्कबाट स्थानीय सर्टिङ र सस्तो मर्मत सेवा चलाइन्छ।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welche Position vertritt der Artikel im Schlussabsatz?',
            options: [
              { key: 'a', label: 'a', text: 'Familien mit kleinem Geldbeutel tragen die Hauptschuld am globalen Textilmüll.' },
              { key: 'b', label: 'b', text: 'Der Modemarkt reguliert die Müllmenge am besten ganz ohne staatliche Vorgaben.' },
              { key: 'c', label: 'c', text: 'Kontrollen bei Billigpaketen, Transparenz und günstige Reparaturen müssen zusammenwirken.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weder-noch-Balance',
              en: 'Balanced-conclusion check',
              ne: 'सन्तुलित निष्कर्ष चिन्ने प्रश्न',
            },
            evidence: 'Nachhaltige Mode wird erst dann massentauglich, wenn strenge Zoll- und Qualitätskontrollen für Billigpakete, transparente Lieferketten und bezahlbare Reparaturangebote sinnvoll zusammenwirken.',
            explain: {
              en: 'The conclusion rejects both shaming low-income families and leaving the market unregulated, calling for parcel controls, transparent supply chains, and affordable repairs.',
              ne: 'लेखले कम आय भएका परिवारलाई दोष दिने वा बजारलाई खुला छाड्ने दुवै अतिवाद अस्वीकार गर्दै कडा भन्सार जाँच, पारदर्शी आपूर्ति र सस्तो मर्मत सँगै जानुपर्ने निष्कर्ष निकाल्छ।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollte Werbung für besonders klimaschädliche Produkte im öffentlichen Raum verboten werden?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag e).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand hält Werbeverbote für wirkungslos, solange die beworbenen Produkte weiterhin legal und spottbillig verkauft werden.',
          options: [],
          answer: 'e (Volker, 51)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Werbeverbot für klimaschädliche Produkte',
            cards: [
              {
                key: 'a',
                title: 'Maren (28)',
                meta: 'Kommentar a',
                de: 'Straßen, Plätze und Straßenbahnhaltestellen gehören allen Menschen in der Stadt – nicht nur zahlungskräftigen Konzernen. Ich fände es großartig, wenn Kommunen überdimensionierte Konsumplakate abbauen und diese Flächen stattdessen für schattige Begrünung, Sitzbänke oder Hinweise auf Stadtteilfeste nutzen würden.',
                marks: [
                  ['gehören allen Menschen in der Stadt', 'clue'],
                  ['diese Flächen stattdessen für schattige Begrünung, Sitzbänke oder Hinweise auf Stadtteilfeste nutzen würden', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Bastian (42)',
                meta: 'Kommentar b',
                de: 'Grundsätzlich finde ich weniger Konsumdruck gut, aber ich betreibe selbst eine kleine Fahrradwerkstatt mit Lastenrad-Verleih. Wenn Städte pauschale Werbeverbote einführen, treffen sie schnell auch nachhaltige regionale Handwerksbetriebe. Deshalb bräuchte es klare Ausnahmeregeln für umweltfreundliche lokale Angebote.',
                marks: [
                  ['treffen sie schnell auch nachhaltige regionale Handwerksbetriebe', 'clue'],
                  ['klare Ausnahmeregeln für umweltfreundliche lokale Angebote', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Leyla (20)',
                meta: 'Kommentar c',
                de: 'Ehrlich gesagt bezweifle ich, dass ein Verbot von Straßenplakaten bei meiner Generation noch viel verändert. Niemand in meinem Freundeskreis kauft einen Billigflug oder zehn T-Shirts wegen einer Litfaßsäule – die wirklich aggressive Kaufwerbung passiert rund um die Uhr in sozialen Netzwerken und durch Influencer-Videos.',
                marks: [
                  ['bezweifle ich, dass ein Verbot von Straßenplakaten bei meiner Generation noch viel verändert', 'clue'],
                  ['die wirklich aggressive Kaufwerbung passiert rund um die Uhr in sozialen Netzwerken und durch Influencer-Videos', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Gisela (67)',
                meta: 'Kommentar d',
                de: 'Ich erinnere mich noch gut an die Zeiten, als an jeder Straßenecke riesige Zigarettenplakate hingen und Rauchen als Zeichen von Freiheit galt. Erst das schrittweise Verschwinden dieser Reklame hat unsere Alltagsgewohnheiten nachhaltig verändert. Genau denselben langen Atem brauchen wir jetzt bei Billigflügen und Wegwerfmode.',
                marks: [
                  ['als an jeder Straßenecke riesige Zigarettenplakate hingen', 'answer'],
                  ['Erst das schrittweise Verschwinden dieser Reklame hat unsere Alltagsgewohnheiten nachhaltig verändert', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Volker (51)',
                meta: 'Kommentar e · Beispiel (0)',
                de: 'Was nützt es, ein Plakat für einen Wochenendflug abzuhängen, wenn das Ticket im Netz weiterhin völlig legal für dreißig Euro zu haben ist? Statt symbolischer Verbote sollte die Politik lieber über ehrliche Umweltsteuern dafür sorgen, dass klimaschädliche Waren ihren wahren Preis kosten.',
                marks: [
                  ['Was nützt es, ein Plakat für einen Wochenendflug abzuhängen, wenn das Ticket im Netz weiterhin völlig legal für dreißig Euro zu haben ist', 'clue'],
                ],
              },
              {
                key: 'f',
                title: 'Sven (35)',
                meta: 'Kommentar f',
                de: 'Mich stören vor allem die zahllosen blinkenden Pop-up-Fenster und Cookie-Banner beim Surfen am heimischen Laptop. Seit ich mir einen kostenlosen Werbeblocker installiert habe, laden alle Nachrichtenseiten doppelt so schnell und mein Akku hält deutlich länger durch.',
                marks: [
                  ['blinkenden Pop-up-Fenster und Cookie-Banner beim Surfen am heimischen Laptop', 'trap'],
                  ['einen kostenlosen Werbeblocker installiert habe', 'trap'],
                ],
              },
              {
                key: 'g',
                title: 'Nadine (39)',
                meta: 'Kommentar g',
                de: 'Als Mitarbeiterin einer Stadtverwaltung kenne ich leider auch die nüchterne Kehrseite der Medaille: Über langfristige Verträge mit Außenwerbefirmen werden bislang hunderte Bushaltestellen, Stadtpläne und öffentliche Toiletten querfinanziert. Bevor man diese Einnahmen streicht, muss der Stadtrat ehrlich klären, woher das Ersatzgeld kommen soll.',
                marks: [
                  ['werden bislang hunderte Bushaltestellen, Stadtpläne und öffentliche Toiletten querfinanziert', 'clue'],
                  ['muss der Stadtrat ehrlich klären, woher das Ersatzgeld kommen soll', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Cem (31)',
                meta: 'Kommentar h',
                de: 'Vollständige Werbeverbote führen juristisch oft zu jahrelangen Streitigkeiten über die Berufsfreiheit. Deutlich schneller umsetzbar wäre ein Mittelweg: Jedes Plakat für besonders emissionsintensive Güter müsste auf mindestens einem Viertel der Fläche einen gut lesbaren Hinweis auf Klimabilanz und Lebensdauer tragen.',
                marks: [
                  ['Vollständige Werbeverbote führen juristisch oft zu jahrelangen Streitigkeiten', 'clue'],
                  ['müsste auf mindestens einem Viertel der Fläche einen gut lesbaren Hinweis auf Klimabilanz und Lebensdauer tragen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer meint, dass ein Plakatverbot junge Menschen kaum erreicht, weil der eigentliche Kaufdruck online entsteht?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Bastian' },
              { key: 'c', label: 'c', text: 'Leyla' },
              { key: 'd', label: 'd', text: 'Gisela' },
              { key: 'e', label: 'e', text: 'Volker' },
              { key: 'f', label: 'f', text: 'Sven' },
              { key: 'g', label: 'g', text: 'Nadine' },
              { key: 'h', label: 'h', text: 'Cem' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Internet-Stichwort-Falle (c vs. f)',
              en: 'Online-keyword trap (Leyla vs. Sven)',
              ne: 'अनलाइन विज्ञापन र ब्राउजर जाल (c बनाम f)',
            },
            evidence: 'bezweifle ich, dass ein Verbot von Straßenplakaten bei meiner Generation noch viel verändert. ... die wirklich aggressive Kaufwerbung passiert rund um die Uhr in sozialen Netzwerken und durch Influencer-Videos.',
            explain: {
              en: 'Sven (f) only talks about blocking browser pop-ups on his laptop. Leyla (c) explains that street poster bans barely reach her generation because aggressive ads happen on social media and influencer channels.',
              ne: 'Sven (f) ले ल्यापटपको पप-अप रोक्ने कुरा मात्र गरेका छन्; सडकको पोस्टरभन्दा सोसल मिडिया र इन्फ्लुएन्सर भिडियोमा युवालाई किन्ने दबाब पर्छ भन्ने Leyla (c) हुन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer mahnt an, vor einem Verzicht auf Werbeverträge die Ersatzfinanzierung städtischer Einrichtungen zu klären?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Bastian' },
              { key: 'c', label: 'c', text: 'Leyla' },
              { key: 'd', label: 'd', text: 'Gisela' },
              { key: 'e', label: 'e', text: 'Volker' },
              { key: 'f', label: 'f', text: 'Sven' },
              { key: 'g', label: 'g', text: 'Nadine' },
              { key: 'h', label: 'h', text: 'Cem' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Haltestellen-Stichwort-Falle (a vs. g)',
              en: 'Bus-stop keyword split',
              ne: '“Haltestelle” शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'Über langfristige Verträge mit Außenwerbefirmen werden bislang hunderte Bushaltestellen, Stadtpläne und öffentliche Toiletten querfinanziert. Bevor man diese Einnahmen streicht, muss der Stadtrat ehrlich klären, woher das Ersatzgeld kommen soll.',
            explain: {
              en: 'Both Maren (a) and Nadine (g) mention transit stops, but city employee Nadine (g) warns that ad contracts fund bus shelters and toilets and need replacement funding first.',
              ne: 'Maren र Nadine दुवैले बस स्टपको कुरा गर्छन्, तर विज्ञापनको आम्दानी हटेपछि वैकल्पिक बजेट कसरी जुटाउने भनेर स्पष्ट पार्नुपर्ने चेतावनी Nadine (g) को हो।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer schlägt vor, öffentliche Werbeflächen künftig für Pflanzen, Sitzgelegenheiten und Nachbarschaftsinfos zu nutzen?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Bastian' },
              { key: 'c', label: 'c', text: 'Leyla' },
              { key: 'd', label: 'd', text: 'Gisela' },
              { key: 'e', label: 'e', text: 'Volker' },
              { key: 'f', label: 'f', text: 'Sven' },
              { key: 'g', label: 'g', text: 'Nadine' },
              { key: 'h', label: 'h', text: 'Cem' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Alternativnutzung-Erkennung',
              en: 'Alternative-use match',
              ne: 'वैकल्पिक प्रयोगको पहिचान',
            },
            evidence: 'wenn Kommunen überdimensionierte Konsumplakate abbauen und diese Flächen stattdessen für schattige Begrünung, Sitzbänke oder Hinweise auf Stadtteilfeste nutzen würden.',
            explain: {
              en: 'Maren (a) wants cities to replace oversized ads with shady greenery, benches, and neighborhood festival notices.',
              ne: 'ठूला विज्ञापन हटाएर त्यहाँ रूखबिरुवा, बस्ने बेन्च र टोलको कार्यक्रमको सूचना राख्नुपर्छ भन्ने सुझाव Maren (a) को हो।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer zieht aus dem historischen Rückgang der Zigarettenreklame Hoffnung für einen langfristigen Wandel?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Bastian' },
              { key: 'c', label: 'c', text: 'Leyla' },
              { key: 'd', label: 'd', text: 'Gisela' },
              { key: 'e', label: 'e', text: 'Volker' },
              { key: 'f', label: 'f', text: 'Sven' },
              { key: 'g', label: 'g', text: 'Nadine' },
              { key: 'h', label: 'h', text: 'Cem' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Historischer-Vergleich-Suche',
              en: 'Historical-parallel match',
              ne: 'ऐतिहासिक उदाहरण मिलान',
            },
            evidence: 'als an jeder Straßenecke riesige Zigarettenplakate hingen ... Erst das schrittweise Verschwinden dieser Reklame hat unsere Alltagsgewohnheiten nachhaltig verändert.',
            explain: {
              en: 'Gisela (d) recalls cigarette billboards on every corner and argues that phasing them out slowly changed everyday habits.',
              ne: 'Gisela (d) ले पहिले चोकचोकमा चुरोटका ठूला पोस्टर हुने गरेको र ती बिस्तारै हटेपछि बानी बदलिएको उदाहरण दिएकी छन्।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer fordert Ausnahmen bei Werbebeschränkungen, damit umweltfreundliche Betriebe vor Ort sichtbar bleiben?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Bastian' },
              { key: 'c', label: 'c', text: 'Leyla' },
              { key: 'd', label: 'd', text: 'Gisela' },
              { key: 'e', label: 'e', text: 'Volker' },
              { key: 'f', label: 'f', text: 'Sven' },
              { key: 'g', label: 'g', text: 'Nadine' },
              { key: 'h', label: 'h', text: 'Cem' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ausnahmeregeln-Suche',
              en: 'Exemption-clause match',
              ne: 'छुट नियमको माग पहिचान',
            },
            evidence: 'Wenn Städte pauschale Werbeverbote einführen, treffen sie schnell auch nachhaltige regionale Handwerksbetriebe. Deshalb bräuchte es klare Ausnahmeregeln für umweltfreundliche lokale Angebote.',
            explain: {
              en: 'Bike-shop owner Bastian (b) warns that sweeping ad bans hurt sustainable local craft shops and asks for clear exemptions for eco-friendly local businesses.',
              ne: 'साइकल मर्मत पसल चलाउने Bastian (b) ले एकमुस्ट प्रतिबन्धले दिगो स्थानीय व्यवसायलाई असर गर्ने हुँदा स्पष्ट छुट नियम चाहिने बताएका छन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer bevorzugt gut sichtbare Pflichthinweise zu Klima und Haltbarkeit statt kompletter Verbote?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Bastian' },
              { key: 'c', label: 'c', text: 'Leyla' },
              { key: 'd', label: 'd', text: 'Gisela' },
              { key: 'e', label: 'e', text: 'Volker' },
              { key: 'f', label: 'f', text: 'Sven' },
              { key: 'g', label: 'g', text: 'Nadine' },
              { key: 'h', label: 'h', text: 'Cem' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Ablenker-Falle (Sven f)',
              en: 'Off-topic distractor check (Sven f)',
              ne: 'प्रसंगबाहिरको कमेन्ट (f) बाट जोगिने',
            },
            evidence: 'Deutlich schneller umsetzbar wäre ein Mittelweg: Jedes Plakat für besonders emissionsintensive Güter müsste auf mindestens einem Viertel der Fläche einen gut lesbaren Hinweis auf Klimabilanz und Lebensdauer tragen.',
            explain: {
              en: 'Cem (h) proposes mandatory climate-footprint and durability warnings taking up at least a quarter of the poster instead of total bans. (Sven f is the unused browser ad-blocker distractor.)',
              ne: 'पूर्ण प्रतिबन्धभन्दा पोस्टरको कम्तीमा एक चौथाइ भागमा जलवायु असर र टिकाउपनको चेतावनी अनिवार्य राख्नुपर्ने बीचको बाटो Cem (h) ले सुझाएका छन्। (Sven f बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus der Nutzungsordnung eines gemeinnützigen Stadtteil-Leihladens. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Nutzungsordnung des Stadtteil-Leihladens „Dingothek“ (Auszug)',
            subhead: 'Verbindliche Regeln für Mitgliedschaft, Ausleihe und Rückgabe von Alltagsgegenständen',
            paragraphs: [
              {
                de: '(28) · Jeder registrierte Haushalt darf gleichzeitig höchstens drei Gegenstände für eine reguläre Leihdauer von sieben Kalendertagen mitnehmen. Sofern keine Online-Reservierung durch ein anderes Mitglied vorliegt, kann die Frist einmalig um eine weitere Woche verlängert werden. Bei verspäteter Rückgabe wird pro Gegenstand und überfälligem Öffnungstag eine Säumnisgebühr von zwei Euro fällig; ab einem offenen Gesamtbetrag von zwanzig Euro ruht das Ausleihrecht bis zur vollständigen Begleichung.',
                marks: [
                  ['gleichzeitig höchstens drei Gegenstände für eine reguläre Leihdauer von sieben Kalendertagen', 'answer'],
                  ['Online-Reservierung', 'trap'],
                  ['eine Säumnisgebühr von zwei Euro fällig', 'answer'],
                  ['ruht das Ausleihrecht bis zur vollständigen Begleichung', 'clue'],
                ],
              },
              {
                de: '(29) · Sämtliche entliehenen Artikel sind zum vereinbarten Termin sauber, trocken und vollständig einschließlich aller Kabel, Aufsätze und Bedienungsanleitungen abzugeben. Tritt während der Nutzung ein technischer Defekt auf oder geht ein Zubehörteil verloren, muss dies bei der Rückgabe unaufgefordert am Tresen gemeldet werden. Für normale Gebrauchsspuren haftet das Mitglied nicht; lediglich bei grober Fahrlässigkeit, absichtlicher Beschädigung oder Verlust einzelner Teile wird der anteilige Wiederbeschaffungswert berechnet.',
                marks: [
                  ['sauber, trocken und vollständig einschließlich aller Kabel, Aufsätze und Bedienungsanleitungen abzugeben', 'answer'],
                  ['Tritt während der Nutzung ein technischer Defekt auf oder geht ein Zubehörteil verloren, muss dies bei der Rückgabe unaufgefordert am Tresen gemeldet werden', 'answer'],
                  ['Für normale Gebrauchsspuren haftet das Mitglied nicht', 'clue'],
                ],
              },
              {
                de: '(30) · Elektrisch betriebene Werkzeuge wie Schlagbohrmaschinen, Stichsägen und Dampfreiniger werden ausschließlich an volljährige Mitglieder ab achtzehn Jahren ausgegeben. Vor der erstmaligen Mitnahme ist eine kurze fachkundige Sicherheitseinweisung durch unser Team vor Ort verpflichtend. Alle Geräte sind ausschließlich für den privaten, nicht gewerblichen Eigenbedarf bestimmt; eine entgeltliche oder unentgeltliche Weitergabe an außenstehende Dritte ist ausdrücklich untersagt.',
                marks: [
                  ['Elektrisch betriebene Werkzeuge wie Schlagbohrmaschinen, Stichsägen und Dampfreiniger werden ausschließlich an volljährige Mitglieder ab achtzehn Jahren ausgegeben', 'answer'],
                  ['eine kurze fachkundige Sicherheitseinweisung durch unser Team vor Ort verpflichtend', 'answer'],
                  ['eine entgeltliche oder unentgeltliche Weitergabe an außenstehende Dritte ist ausdrücklich untersagt', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Anmeldung und Höhe des jährlichen Mitgliedsbeitrags' },
              { key: 'b', de: 'Pflichten bei Rückgabe, Defekten und Verlust' },
              { key: 'c', de: 'Spende gut erhaltener Gebrauchsgegenstände aus Privathaushalten' },
              { key: 'd', de: 'Öffnungszeiten des Ladenlokals und Terminbuchung für Beratung' },
              { key: 'e', de: 'Ausleihmengen, Leihfristen und Säumnisgebühren' },
              { key: 'f', de: 'Haftung des Vereins bei Unfällen auf dem Weg zum Leihladen' },
              { key: 'g', de: 'Sicherheitsvorgaben für Elektrogeräte und Weitergabeverbot' },
              { key: 'h', de: 'Erstattung von Kautionen bei kurzfristiger Stornierung einer Reservierung' },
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
              de: 'Einzelwort-Falle („Online-Reservierung“)',
              en: 'Single-word trap (reservation)',
              ne: 'एउटा शब्दमा झुक्किने जाल (रिजर्भेसन)',
            },
            evidence: 'gleichzeitig höchstens drei Gegenstände für eine reguläre Leihdauer von sieben Kalendertagen ... eine Säumnisgebühr von zwei Euro fällig',
            explain: {
              en: 'Section (28) covers all three parts of heading e: item limits (max 3), loan period (7 days + 1 renewal), and late fees (€2/day). Heading h latches onto “Reservierung” and invents deposit refunds.',
              ne: 'अनुच्छेद (28) ले शीर्षक e का तीनै भाग समेट्छ: अधिकतम ३ सामान, ७ दिनको म्याद र ढिलो फिर्ता शुल्क (२ युरो)। शीर्षक h ले रिजर्भेसन शब्द समातेर धरौटी फिर्ताको नभएको कुरा जोडेको छ।',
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
              de: 'Haftung-Stichwort-Falle (b vs. f)',
              en: 'Liability-keyword trap',
              ne: 'दायित्व शब्दको जाल (b बनाम f)',
            },
            evidence: 'sauber, trocken und vollständig einschließlich aller Kabel, Aufsätze und Bedienungsanleitungen abzugeben. Tritt während der Nutzung ein technischer Defekt auf oder geht ein Zubehörteil verloren, muss dies bei der Rückgabe unaufgefordert am Tresen gemeldet werden.',
            explain: {
              en: 'Section (29) defines return cleanliness/completeness duties and mandatory reporting of defects or lost parts, matching heading b. Heading f invents accidents on the way to the shop.',
              ne: 'अनुच्छेद (29) ले सामान सफा र पूरा फर्काउने, बिग्रिए वा हराए जानकारी दिने नियम बताउँछ, जुन शीर्षक b हो। शीर्षक f ले बाटोको दुर्घटनाको काल्पनिक कुरा जोडेको छ।',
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
              de: 'Vollabdeckungs-Abgleich',
              en: 'Complete-section match',
              ne: 'पूरै अनुच्छेद समेट्ने शीर्षक',
            },
            evidence: 'Elektrisch betriebene Werkzeuge ... werden ausschließlich an volljährige Mitglieder ab achtzehn Jahren ausgegeben. Vor der erstmaligen Mitnahme ist eine kurze fachkundige Sicherheitseinweisung ... verpflichtend. ... Weitergabe an außenstehende Dritte ist ausdrücklich untersagt.',
            explain: {
              en: 'Section (30) deals with age limits and mandatory safety briefings for power tools plus the strict ban on passing items to third parties — matching heading g completely.',
              ne: 'अनुच्छेद (30) ले विद्युतीय औजारका लागि १८ वर्षको उमेर हद, सुरक्षा जानकारी र तेस्रो व्यक्तिलाई दिन निषेध गर्ने नियम समेट्छ — जुन शीर्षक g सँग ठ्याक्कै मिल्छ।',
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
          'Sie schreiben einen Forumsbeitrag für ein Verbraucher- und Nachhaltigkeitsportal zum Thema „Mieten und Teilen statt Besitzen – die Zukunft unseres Konsums?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung dazu, Gebrauchsgegenstände im Alltag häufiger zu mieten oder zu teilen statt selbst zu besitzen.',
            en: 'State your opinion on renting or sharing everyday items more often instead of owning them.',
            ne: 'दैनिक सामान आफैँ किनेर राख्नुको सट्टा भाडामा लिने वा साटेर चलाउने चलनबारे आफ्नो धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum das Mieten und Teilen von Dingen immer beliebter wird.',
            en: 'Give reasons why renting and sharing goods is becoming increasingly popular.',
            ne: 'सामान भाडामा लिने र साट्ने चलन किन झन्झन् लोकप्रिय हुँदै छ भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie weitere Möglichkeiten für einen ressourcenschonenden Konsum im Alltag.',
            en: 'Name other ways to consume more resource-consciously in everyday life.',
            ne: 'दैनिक जीवनमा स्रोतसाधन जोगाएर उपभोग गर्ने अरू उपायहरू लेख्नुहोस्।',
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
            en: 'All 4 bullets addressed thoroughly with concrete examples and balanced reasoning. Under 75 words (<50%) results in 0 points.',
            ne: 'चारै बुँदा ठोस उदाहरण र सन्तुलित तर्कसहित पूरा गरिनुपर्छ। ७५ शब्दभन्दा कम भए सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clean 4-paragraph forum structure with smooth B2 transitions (“Einerseits … andererseits”, “Darüber hinaus”, “Zudem”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको बनावट र “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Reliable subordinate verb-final order (“dass”, “sodass”, “ohne … zu”), clean adjective endings, and accurate passive forms.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, सही विशेषण रूप र शुद्ध वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Specific circular-economy vocabulary (“knappe Rohstoffe”, “kommunale Leihläden”, “Lebensdauer verlängern”, “Gebrauchtwaren”) instead of repeating “gut / Sachen / Dinge”.',
            ne: '“gut / Sachen / Dinge” नदोहोर्‍याई “knappe Rohstoffe”, “kommunale Leihläden”, “Lebensdauer verlängern” जस्ता सटीक B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der Debatte über die Zukunft unseres Konsums halte ich es für äußerst sinnvoll, selten genutzte Alltagsgegenstände häufiger zu mieten oder zu teilen, statt sie einzeln zu besitzen. Angesichts knapper Rohstoffe und voller Keller schont dieses Prinzip sowohl die Umwelt als auch das eigene Budget.

Dass solche Modelle immer beliebter werden, hat mehrere handfeste Gründe. Einerseits steigen die Lebenshaltungskosten und Mieten in vielen Städten stark an, sodass gerade junge Haushalte kaum Platz und Geld für eigene Werkzeuge oder ein privates Auto haben; andererseits erleichtern digitale Nachbarschafts-Apps und kommunale Leihläden die spontane Organisation erheblich.

Neben dem Mieten gibt es darüber hinaus weitere überzeugende Wege zu einem ressourcenschonenden Konsum. Verbraucherinnen und Verbraucher können gezielt hochwertige Gebrauchtwaren kaufen, Kleidung bei Tauschpartys wechseln oder defekte Haushaltsgeräte in Repair-Cafés instand setzen lassen.

Der größte Vorteil dieser Alternativen liegt darin, dass sie die Lebensdauer bestehender Produkte deutlich verlängern, ohne ständigen Paketversand oder laufende Abogebühren zu verursachen. Zudem stärken gemeinschaftliche Reparatur- und Tauschinitiativen den sozialen Zusammenhalt im Viertel. Zusammenfassend ergänzt bewusstes Teilen unser Konsumverhalten klug, sollte aber immer mit langlebiger Qualität kombiniert werden.`,
          marks: [
            ['halte ich es für äußerst sinnvoll, selten genutzte Alltagsgegenstände häufiger zu mieten oder zu teilen', 'answer'],
            ['sowohl die Umwelt als auch das eigene Budget', 'clue'],
            ['Einerseits steigen die Lebenshaltungskosten und Mieten in vielen Städten stark an', 'answer'],
            ['andererseits erleichtern digitale Nachbarschafts-Apps und kommunale Leihläden die spontane Organisation erheblich', 'answer'],
            ['Neben dem Mieten gibt es darüber hinaus weitere überzeugende Wege', 'clue'],
            ['hochwertige Gebrauchtwaren kaufen, Kleidung bei Tauschpartys wechseln oder defekte Haushaltsgeräte in Repair-Cafés instand setzen lassen', 'answer'],
            ['dass sie die Lebensdauer bestehender Produkte deutlich verlängern, ohne ständigen Paketversand oder laufende Abogebühren zu verursachen', 'answer'],
            ['Zusammenfassend ergänzt bewusstes Teilen unser Konsumverhalten klug', 'clue'],
          ],
          why: {
            en: '176 words. Covers each of the 4 bullets in its own clear paragraph, connects ideas fluently with B2 structures (“sowohl … als auch”, “Einerseits … andererseits”, “ohne … zu”, “Zusammenfassend”), and uses rich circular-economy terms (“knappe Rohstoffe”, “kommunale Leihläden”, “instand setzen lassen”).',
            ne: '१७६ शब्द। चारै बुँदालाई छुट्टाछुट्टै अनुच्छेदमा समेटिएको छ, “Einerseits … andererseits”, “ohne … zu”, “Zusammenfassend” जस्ता B2 संयोजक र सटीक शब्दावलीले लेख एकदम प्रभावशाली बनेको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde es gut, wenn man Sachen mietet oder teilt. Heute haben viele Leute zu viele Dinge zu Hause und das kostet viel Geld.

Mieten wird beliebter, weil viele Wohnungen sehr klein sind und neue Sachen oft zu teuer sind. Außerdem kann man im Internet heute schnell Dinge teilen.

Man kann auch andere Sachen für die Umwelt tun. Zum Beispiel kann man weniger kaufen oder alte Dinge reparieren. Das ist gut, weil man dann Geld spart und weniger Müll macht. Ich denke, Teilen ist eine gute Idee für die Zukunft.`,
          marks: [
            ['Ich finde es gut, wenn man Sachen mietet oder teilt', 'trap'],
            ['weil viele Wohnungen sehr klein sind und neue Sachen oft zu teuer sind', 'clue'],
            ['Man kann auch andere Sachen für die Umwelt tun', 'trap'],
            ['Das ist gut, weil man dann Geld spart und weniger Müll macht', 'trap'],
          ],
          why: {
            en: 'Only 90 words (well below the 150-word B2 expectation), repeats generic words (“gut”, “Sachen”, “Dinge”, “Leute”), rushes through bullets 3 and 4 in one shallow paragraph, and relies on simple “weil”-clauses.',
            ne: 'जम्मा ९० शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), “gut / Sachen / Dinge / Leute” बारम्बार दोहोरिएको छ, बुँदा ३ र ४ सतही छन् र वाक्य बनावट B1 तहभन्दा माथि उठेको छैन।',
          },
        },
        protocol: [
          {
            label: { en: '1. Split into 4 blocks', ne: '१. ४ अनुच्छेदमा बाँड्नुहोस्' },
            en: 'Give each bullet its own 35–50 word paragraph so you hit ~170 words naturally with zero skipped points.',
            ne: 'प्रत्येक बुँदालाई ३५–५० शब्दको छुट्टै अनुच्छेद दिनुहोस् ताकि कुनै बुँदा नछुटी करिब १७० शब्द पुगोस्।',
          },
          {
            label: { en: '2. Show B2 connectors', ne: '२. B2 संयोजक देखाउनुहोस्' },
            en: 'Trade basic “und / weil” chains for “Einerseits … andererseits”, “sodass”, “ohne … zu”, “Darüber hinaus”, and “Zusammenfassend”.',
            ne: 'साधारण “und / weil” को सट्टा “Einerseits … andererseits”, “sodass”, “ohne … zu”, “Darüber hinaus” र “Zusammenfassend” प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Proofread verbs', ne: '३. क्रिया र शब्दसंख्या जाँच्नुहोस्' },
            en: 'Use the last 5 minutes to confirm >150 words, verb-final clauses, and varied nouns instead of “Sachen / Dinge”.',
            ne: 'अन्तिम ५ मिनेटमा >१५० शब्द, सहायक वाक्यको अन्त्यमा क्रिया र “Sachen / Dinge” दोहोरिएको छ कि छैन जाँच्नुहोस्।',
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
          'Sie haben vor sechsundzwanzig Monaten eine hochwertige Küchenmaschine („NordicMix Pro 400“) beim Hersteller VarioTech Haushaltsgeräte GmbH gekauft. Nun ist kurz nach Ablauf der zweijährigen Garantie ein kleiner Kunststoff-Antriebsring gebrochen. Die Vertragswerkstatt hat Ihnen erklärt, dass dieses einzelne Ersatzteil angeblich nicht mehr lieferbar sei, weshalb Sie das gesamte Gerät wegwerfen müssten. Schreiben Sie eine formelle Nachricht an Frau Sabine Lindner vom Kundenservice. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie um eine baldige Rückmeldung und zeigen Sie sich offen für eine konstruktive gemeinsame Lösung.',
            en: 'Ask for a prompt reply and show openness to a constructive joint solution. (Scrambled — put this 4th, right before signing off!)',
            ne: 'छिटो जवाफको अनुरोध गर्दै आपसी समझदारीमा समाधान खोज्न तयार रहेको जनाउनुहोस्। (क्रम नमिलेको कार्ड — अन्त्यमा चौथो नम्बरमा राख्नुहोस्!)',
          },
          {
            de: 'Beschreiben Sie das Problem (gebrochener Antriebsring nach 26 Monaten und fehlendes Einzel-Ersatzteil) und äußern Sie Ihr Unverständnis.',
            en: 'Describe the broken drive ring after 26 months and unavailable spare part, and express your frustration politely. (Put this 2nd, right after the occasion!)',
            ne: '२६ महिनामै भाँचिएको पार्ट र अतिरिक्त पुर्जा नपाइएको समस्या लेख्दै औपचारिक असन्तुष्टि जनाउनुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Fordern Sie konkret eine Kulanz-Reparatur, die Lieferung eines kompatiblen Ersatzteils oder ein faires Austauschangebot.',
            en: 'Make a concrete request for a goodwill repair, a compatible spare part, or a fair replacement offer. (Put this 3rd, right after explaining the defect!)',
            ne: 'सद्भावना मर्मत (Kulanz-Reparatur), मिल्दो पुर्जा पठाइदिन वा उचित सट्टा अफरको ठोस माग राख्नुहोस्। (समस्यापछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht sowie Modell und Kaufzeitpunkt Ihrer Küchenmaschine.',
            en: 'State why you are writing along with the model name and purchase date of your kitchen machine. (Put this 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको विषय, मेसिनको मोडेल र किनेको समय खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled cards addressed with exact product details (model, 26 months, missing drive ring, concrete goodwill request). Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (मोडेल, २६ महिनाको समय, पुर्जा अभाव, ठोस माग, शिष्ट अन्त्य) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Unscrambled into logical formal order (Betreff → Anrede → Anlass → Problem & Unverständnis → Forderung/Vorschlag → Bitte um Rückmeldung → Grußformel) in firm yet polite tone.',
            ne: 'छरिएका कार्डलाई औपचारिक क्रममा मिलाएर (४ → २ → ३ → १) कडा तर शिष्ट भाषामा लेखिनुपर्छ।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after greeting comma, and clean Konjunktiv I/II or indirect speech.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको सानो अक्षर नियम र सही क्रिया रूप।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Formal consumer-complaint wording (“erworben”, “Vertragswerkstatt”, “Kulanz-Reparatur”, “Nachhaltigkeitsversprechen”, “baldige Rückmeldung”).',
            ne: 'औपचारिक ग्राहक गुनासोका शब्द (“erworben”, “Vertragswerkstatt”, “Kulanz-Reparatur”, “baldige Rückmeldung”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Bitte um Kulanz-Reparatur – Küchenmaschine „NordicMix Pro 400“

Sehr geehrte Frau Lindner,

ich wende mich heute wegen meiner Küchenmaschine des Modells „NordicMix Pro 400“ an Sie, die ich vor sechsundzwanzig Monaten direkt über Ihren Onlineshop erworben habe.

Obwohl die zweijährige Garantie erst vor zwei Monaten abgelaufen ist, brach gestern ein kleiner Kunststoff-Antriebsring. Zu meinem großen Unverständnis teilte mir Ihre Vertragswerkstatt mit, dass dieses einzelne Bauteil angeblich nicht mehr lieferbar sei und ich das ansonsten tadellose Gerät entsorgen müsse – dies widerspricht Ihrem eigenen Nachhaltigkeitsversprechen deutlich.

Ich möchte Sie daher höflich um eine Kulanz-Reparatur, die Lieferung eines kompatiblen Ersatzteils oder zumindest ein faires Austauschangebot bitten.

Über eine baldige Rückmeldung würde ich mich sehr freuen und bin offen für eine konstruktive gemeinsame Lösung.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Bitte um Kulanz-Reparatur – Küchenmaschine „NordicMix Pro 400“', 'clue'],
            ['wegen meiner Küchenmaschine des Modells „NordicMix Pro 400“ an Sie, die ich vor sechsundzwanzig Monaten direkt über Ihren Onlineshop erworben habe', 'answer'],
            ['Zu meinem großen Unverständnis teilte mir Ihre Vertragswerkstatt mit, dass dieses einzelne Bauteil angeblich nicht mehr lieferbar sei', 'answer'],
            ['höflich um eine Kulanz-Reparatur, die Lieferung eines kompatiblen Ersatzteils oder zumindest ein faires Austauschangebot bitten', 'answer'],
            ['Über eine baldige Rückmeldung würde ich mich sehr freuen und bin offen für eine konstruktive gemeinsame Lösung', 'answer'],
          ],
          why: {
            en: '127 words. Reorders the 4 scrambled cards cleanly (Card 4 → Card 2 → Card 3 → Card 1), opens with a sharp Betreff and formal greeting, expresses firm frustration politely (“Zu meinem großen Unverständnis”), and makes a clear three-option goodwill request.',
            ne: '१२७ शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रममा (४ → २ → ३ → १) मिलाइएको छ, स्पष्ट Betreff र औपचारिक सम्बोधन छ, शिष्ट भाषामा असन्तुष्टि राख्दै सद्भावना मर्मत वा पुर्जाको ठोस माग गरिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Kundenservice,

bitte antworten Sie mir schnell und wir finden eine Lösung. Meine Küchenmaschine ist gestern kaputtgegangen, obwohl sie erst 26 Monate alt ist, und die Werkstatt hat kein Ersatzteil. Das finde ich sehr schlecht. Deshalb müssen Sie das Gerät jetzt gratis reparieren oder mir eine neue Maschine schicken. Ich schreibe Ihnen wegen meiner alten Bestellung.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Kundenservice', 'trap'],
            ['bitte antworten Sie mir schnell', 'trap'],
            ['Das finde ich sehr schlecht', 'trap'],
            ['müssen Sie das Gerät jetzt gratis reparieren', 'trap'],
            ['Ich schreibe Ihnen wegen meiner alten Bestellung', 'clue'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 59 words (close to the 50-word zero-point kill switch). Copies the scrambled card order blindly (demanding a reply first and mentioning the order at the very end), omits Frau Lindner’s name and the model name, uses casual “Hallo / Viele Grüße”, and sounds aggressive (“müssen Sie … gratis reparieren”).',
            ne: 'जम्मा ५९ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक)। छरिएकै क्रममा लेखिएको छ, Frau Lindner को नाम र मेसिनको मोडेल छुटेको छ, अनौपचारिक “Hallo / Viele Grüße” र कडा आदेशात्मक भाषा (“müssen Sie”) चलाइएको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Unscramble first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 cards in business-email order (1 Model & occasion → 2 Problem & frustration → 3 Goodwill request → 4 Polite reply closing) before drafting.',
            ne: 'लेख्नुअघि ४ कार्डलाई औपचारिक क्रम दिनुहोस् (१ मोडेल र विषय → २ समस्या र असन्तुष्टि → ३ ठोस माग → ४ शिष्ट जवाफ अनुरोध)।',
          },
          {
            label: { en: '2. Stay firm yet polite', ne: '२. कडा तर शिष्ट भाषा राख्नुहोस्' },
            en: 'Avoid angry imperatives (“müssen Sie”); use formal phrases like “Zu meinem großen Unverständnis …” and “Ich möchte Sie daher höflich um … bitten”.',
            ne: 'रिसाएको आदेश (“müssen Sie”) नलेख्नुहोस्; “Zu meinem großen Unverständnis …” र “Ich möchte Sie daher höflich um … bitten” प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Check formal frame', ne: '३. औपचारिक ढाँचा जाँच्नुहोस्' },
            en: 'Include “Betreff:”, named greeting (“Sehr geehrte Frau Lindner,”), lowercase opening word, exact model/time details, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, नामसहितको सम्बोधन, अल्पविरामपछि सानो अक्षर, मोडेल विवरण र अन्त्यमा “Mit freundlichen Grüßen” + पूरा नाम जाँच्नुहोस्।',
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
          'Halten Sie einen klar gegliederten Kurzvortrag (ca. 4 Minuten) zum Thema „Nachhaltiger Umgang mit Kleidung“. Stellen Sie verschiedene Möglichkeiten vor, beschreiben Sie eine Option genauer, wägen Sie Vor- und Nachteile ab und beantworten Sie anschließend Rückfragen Ihres Gesprächspartners sowie der Prüfenden.',
        promptTitle: 'Thema: Nachhaltiger Umgang mit Kleidung – Secondhand, Kleidertausch, Qualität statt Menge oder Reparieren?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, im Alltag nachhaltiger mit Kleidung umzugehen.',
            cue: 'Secondhand · Kleidertausch · Qualität statt Menge · Reparieren',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (wie es im Alltag funktioniert, Kosten, Qualität und Aufwand).',
            cue: 'Fokus: Secondhand-Läden und kuratierte Online-Plattformen',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen Ihrer gewählten Möglichkeit ausgewogen gegeneinander ab.',
            cue: 'Einerseits (günstig, schont Ressourcen, Einzelstücke) … andererseits (Größensuche, Zeitaufwand)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes persönliches Fazit, danken Sie dem Publikum und reagieren Sie spontan auf Fragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Kostet der Einkauf in Secondhand-Läden nicht viel zu viel Zeit, wenn man zum Beispiel dringend eine passende Bluse oder einen Anzug für ein Vorstellungsgespräch braucht?',
            en: 'Thanks for your vivid talk! Doesn’t shopping in secondhand stores take way too much time when you urgently need a fitting blouse or suit for a job interview?',
            ne: 'तपाईंको स्पष्ट प्रस्तुतिको लागि धन्यवाद! जागिरको इन्टर्भ्युका लागि तुरुन्तै मिल्ने ब्लाउज वा सुट चाहिएको बेला सेकेन्डह्यान्ड पसल खोज्दा धेरै समय खर्च हुँदैन र?',
          },
          {
            speaker: 'Prüferin (Frau Becker)',
            gender: 'female',
            de: 'Wie unterscheidet sich der Umgang mit Kleidung und Schneidereien in Ihrer Heimat Nepal von dem, was Sie hier in Deutschland im Alltag beobachten?',
            en: 'How does the way people handle clothing and tailoring in your home country Nepal differ from what you observe here in Germany?',
            ne: 'तपाईंको देश नेपालमा कपडाको प्रयोग र टेलरिङको चलन यहाँ जर्मनीमा देखिने दैनिक बानीभन्दा कसरी फरक छ?',
          },
          {
            speaker: 'Prüfer (Herr Möller)',
            gender: 'male',
            de: 'Glauben Sie, dass das individuelle Verhalten der Verbraucherinnen und Verbraucher allein ausreicht, um die Modeindustrie wirklich zu verändern?',
            en: 'Do you think individual consumer behavior alone is enough to truly change the fashion industry?',
            ne: 'के उपभोक्ताको व्यक्तिगत बानीले मात्रै फेसन उद्योगलाई साँच्चै बदल्न पर्याप्त हुन्छ जस्तो लाग्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Guten Tag, in meinem Vortrag möchte ich heute das Thema „Nachhaltiger Umgang mit Kleidung“ vorstellen. Angesichts riesiger Altkleiderberge suchen immer mehr Menschen nach sinnvollen Alternativen zur Wegwerfmode. Dafür stehen uns vier ganz unterschiedliche Wege offen: Man kann getragene Kleidung in Secondhand-Läden kaufen, auf lokalen Kleidertausch-Partys gut erhaltene Stücke kostenlos wechseln, bewusst nach dem Prinzip Qualität statt Menge einkaufen oder kaputte Lieblingsteile selbst beziehungsweise in einer Änderungsschneiderei reparieren lassen.',
            marks: [
              ['in meinem Vortrag möchte ich heute das Thema „Nachhaltiger Umgang mit Kleidung“ vorstellen', 'clue'],
              ['in Secondhand-Läden kaufen, auf lokalen Kleidertausch-Partys gut erhaltene Stücke kostenlos wechseln, bewusst nach dem Prinzip Qualität statt Menge einkaufen oder kaputte Lieblingsteile selbst beziehungsweise in einer Änderungsschneiderei reparieren lassen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer darstellen möchte ich das Einkaufen aus zweiter Hand, weil es sich besonders flexibel in den Alltag einbauen lässt. In fast jeder größeren Stadt gibt es heute gut sortierte Secondhand-Geschäfte, karitative Sozialkaufhäuser sowie spezialisierte Online-Plattformen für gebrauchte Kleidung. Dort findet man häufig robuste Wollmäntel, Jeans oder Markenhemden aus früheren Jahren zu einem Bruchteil des Neupreises, und jedes weitergetragene Stück spart enorme Mengen Wasser, Energie und Chemikalien in der Neuproduktion ein.',
            marks: [
              ['Genauer darstellen möchte ich das Einkaufen aus zweiter Hand', 'clue'],
              ['zu einem Bruchteil des Neupreises, und jedes weitergetragene Stück spart enorme Mengen Wasser, Energie und Chemikalien in der Neuproduktion ein', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Möglichkeit. Einerseits entlastet Secondhand-Mode spürbar den Geldbeutel, verlängert die Lebensdauer hochwertiger Stoffe und ermöglicht einen individuellen Stil abseits kurzlebiger Trends. Andererseits erfordert die Suche oft mehr Geduld: Jedes Stück existiert nur in einer einzigen Größe, bei manchen Artikeln wie Unterwäsche oder Sportschuhen stößt das Modell an hygienische Grenzen, und beim Online-Gebrauchtkauf entstehen durch einzelne Pakete ebenfalls Versandwege. Zusammenfassend ist Secondhand für mich eine hervorragende Basis, idealerweise kombiniert mit kleinen Reparaturen. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Möglichkeit', 'clue'],
              ['entlastet Secondhand-Mode spürbar den Geldbeutel, verlängert die Lebensdauer hochwertiger Stoffe', 'answer'],
              ['Andererseits erfordert die Suche oft mehr Geduld: Jedes Stück existiert nur in einer einzigen Größe', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Kostet der Einkauf in Secondhand-Läden nicht viel zu viel Zeit, wenn man zum Beispiel dringend eine passende Bluse oder einen Anzug für ein Vorstellungsgespräch braucht?',
            marks: [
              ['nicht viel zu viel Zeit', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist ein sehr berechtigter Einwand, Janek! Wenn ich am nächsten Tag ein wichtiges Gespräch habe, laufe ich auch nicht stundenlang durch kleine Läden. Für solche konkreten Fälle nutze ich gezielt die Suchfilter auf Online-Secondhand-Plattformen nach exakter Größe und Marke oder kaufe mir eine zeitlose Grundausstattung einmal neu in wirklich langlebiger Qualität, sodass ich jahrelang Ruhe habe.',
            marks: [
              ['Das ist ein sehr berechtigter Einwand', 'clue'],
              ['nutze ich gezielt die Suchfilter auf Online-Secondhand-Plattformen nach exakter Größe und Marke oder kaufe mir eine zeitlose Grundausstattung einmal neu in wirklich langlebiger Qualität', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Becker)',
            gender: 'female',
            de: 'Wie unterscheidet sich der Umgang mit Kleidung und Schneidereien in Ihrer Heimat Nepal von dem, was Sie hier in Deutschland im Alltag beobachten?',
            marks: [
              ['Umgang mit Kleidung und Schneidereien in Ihrer Heimat Nepal', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist ein interessanter Vergleich, Frau Becker. In Kathmandu gibt es fast in jeder Nachbarschaft kleine Schneidereien, die Hosen günstig enger nähen, Reißverschlüsse wechseln oder aus alten Stoffen etwas Neues schneidern – Kleidung wird dort ganz selbstverständlich über viele Jahre gepflegt und weitergegeben. Hier in Deutschland sind die Arbeitskosten in Schneidereien im Verhältnis zu billiger Neuware leider deutlich höher, weshalb viele Menschen zu schnell wegwerfen. Gerade deshalb finde ich kommunale Näh-Workshops und Reparaturgutscheine hierzulande eine wunderbare Idee.',
            marks: [
              ['In Kathmandu gibt es fast in jeder Nachbarschaft kleine Schneidereien', 'answer'],
              ['sind die Arbeitskosten in Schneidereien im Verhältnis zu billiger Neuware leider deutlich höher', 'clue'],
              ['finde ich kommunale Näh-Workshops und Reparaturgutscheine hierzulande eine wunderbare Idee', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Keep your 15-minute prep sheet to crisp bullet keywords — reading scripted sentences hurts fluency immediately. Announce all four structural steps clearly and connect your Q&A answers to concrete personal experience.',
          ne: '१५ मिनेटको तयारीमा छोटा मुख्य शब्द मात्र लेख्नुहोस् — पूरै वाक्य हेरेर पढे प्रस्तुति अंक घट्छ। चारै खण्डको क्रम स्पष्ट बोलेर जनाउनुहोस् र प्रश्नोत्तरमा आफ्नै ठोस अनुभव जोड्नुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep wisely', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 keyword clusters for your Teil 1 talk and keep 7 minutes for Teil 2 debate notes.',
            ne: 'भाग १ का ४ बुँदाको शब्द-खाका बनाउन ८ मिनेट दिनुहोस् र बाँकी ७ मिनेट भाग २ को बहसका लागि राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost every move', ne: '२. हरेक खण्ड स्पष्ट जनाउनुहोस्' },
            en: 'Use clear markers (“Genauer darstellen möchte ich …”, “Kommen wir zu den Vor- und Nachteilen …”, “Zusammenfassend …”) so examiners follow effortlessly.',
            ne: '“Genauer darstellen möchte ich …”, “Kommen wir zu den Vor- und Nachteilen …”, “Zusammenfassend …” जस्ता संकेत शब्द बोल्नुहोस्।',
          },
          {
            label: { en: '3. Answer both Q&As fully', ne: '३. दुवै प्रश्नमा पूर्ण जवाफ दिनुहोस्' },
            en: 'Acknowledge both your partner’s and the examiner’s questions warmly and reply with 2–3 concrete, natural sentences.',
            ne: 'साथी र परीक्षक दुवैको प्रश्नलाई शिष्टतापूर्वक स्वीकारेर २–३ ठोस र स्वाभाविक वाक्यमा जवाफ दिनुहोस्।',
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
          'Diskutieren Sie etwa 5 Minuten mit Ihrem Gesprächspartner über die Streitfrage. Vertreten Sie Ihren Standpunkt überzeugend, greifen Sie die Einwände Ihres Partners aktiv auf und einigen Sie sich am Ende auf einen realistischen Kompromiss.',
        promptTitle: 'Streitfrage: Sollte Werbung für extrem billige Fast-Fashion-Plattformen im öffentlichen Raum verboten werden?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie gleich am Anfang klar Stellung, ob ein Verbot solcher Billigmode-Werbung auf öffentlichen Flächen sinnvoll ist.',
            cue: 'Aus meiner Sicht spricht viel dafür … / Ein pauschales Verbot halte ich für falsch …',
          },
          {
            head: '2. Umwelt & Stadtraum (Pro)',
            prompt: 'Schutz vor künstlichem Kaufdruck · gigantischer Textilmüll · der öffentliche Raum gehört allen Bürgerinnen und Bürgern.',
            cue: 'Überkonsum & Vorbildfunktion der Stadt',
          },
          {
            head: '3. Geldbeutel, Freiheit & Internet (Kontra)',
            prompt: 'Gefahr der Bevormundung · knappe Budgets vieler Familien · Hauptwerbung läuft ohnehin auf Social Media · Verlust städtischer Pachteinnahmen.',
            cue: 'Soziale Fairness & Wirksamkeit',
          },
          {
            head: '4. Tragfähiger Kompromiss',
            prompt: 'Nehmen Sie die Sorgen Ihres Partners ernst und entwickeln Sie in der letzten Minute eine praktikable gemeinsame Lösung.',
            cue: 'Könnten wir uns auf folgenden Mittelweg verständigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Aber Moment mal: Nicht jeder kann sich einen fairen Pullover für achtzig Euro leisten! Ist so ein Werbeverbot für günstige Mode nicht einfach Bevormundung gegenüber Familien mit kleinem Einkommen?',
            en: 'Hold on though: not everyone can afford an eighty-euro fair-trade sweater! Isn’t banning ads for cheap fashion just patronizing families on tight budgets?',
            ne: 'तर एकछिन है: सबैले ८० युरोको फेयर-ट्रेड स्वेटर किन्न सक्दैनन् नि! सस्तो कपडाको विज्ञापनमा प्रतिबन्ध लगाउनु कम आय भएका परिवारलाई अर्ती-उपदेश दिएजस्तो हुँदैन र?',
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Außerdem bringt ein Verbot an Bushaltestellen doch kaum etwas, wenn junge Leute die ganzen Rabattcodes ohnehin den ganzen Tag in sozialen Netzwerken sehen – und die Stadt verliert auch noch wichtige Werbeeinnahmen.',
            en: 'Besides, banning ads at bus stops barely helps when young people see discount codes on social media all day anyway — and the city loses key billboard revenue too.',
            ne: 'अर्को कुरा, युवाहरूले दिनभरि सोसल मिडियामै छुट कोड देखिरहने भएपछि बस स्टपको पोस्टर रोकेर के नै फाइदा हुन्छ र — सहरको विज्ञापन आम्दानी पनि घट्छ।',
          },
          {
            speaker: 'Prüferin (Frau Becker)',
            gender: 'female',
            de: 'Wie ließe sich denn überhaupt fair und rechtssicher abgrenzen, welche Modefirma noch auf städtischen Plakaten werben darf und welche nicht?',
            en: 'How could a city fairly and legally draw the line between fashion brands still allowed on public billboards and those banned?',
            ne: 'कुन फेसन कम्पनीले सार्वजनिक पोस्टरमा विज्ञापन गर्न पाउने र कुनले नपाउने भनेर निष्पक्ष र कानुनी रूपमा कसरी छुट्याउन सकिन्छ त?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns gern direkt starten, Janek. Ich spreche mich klar dafür aus, Werbung für extrem billige Wegwerfmode auf städtischen Plakatflächen zu verbieten. Der öffentliche Raum an Bahnhöfen und Haltestellen gehört uns allen, und es sendet ein völlig falsches Signal, wenn dort rund um die Uhr für Fünf-Euro-Shirts geworben wird, die unter fragwürdigen Arbeitsbedingungen hergestellt wurden und nach wenigen Wochen im Müll landen.',
            marks: [
              ['Ich spreche mich klar dafür aus, Werbung für extrem billige Wegwerfmode auf städtischen Plakatflächen zu verbieten', 'answer'],
              ['Der öffentliche Raum an Bahnhöfen und Haltestellen gehört uns allen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Deine Kritik am Textilmüll kann ich absolut nachvollziehen, aber bei einem Verbot habe ich Bauchschmerzen. Nicht jede Studentin und jede Familie kann achtzig Euro für einen ökologischen Pullover ausgeben. Wenn die Stadt bestimmte legale Angebote von Plakaten verbannt, wirkt das schnell wie moralische Bevormundung von oben.',
            marks: [
              ['Deine Kritik am Textilmüll kann ich absolut nachvollziehen, aber', 'clue'],
              ['wirkt das schnell wie moralische Bevormundung von oben', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen enorm wichtigen Punkt an – niemand darf Menschen mit knappem Budget verurteilen. Allerdings meine ich nicht bezahlbare Alltagsmode oder Secondhand-Angebote, sondern Plattformen, die täglich tausende kurzlebige Mikro-Trends mit künstlichem Zeitdruck anpreisen. Solche Riesenplakate verleiten zu Impulskäufen, die am Ende sogar teurer kommen, weil die Sachen sofort kaputtgehen.',
            marks: [
              ['Da sprichst du einen enorm wichtigen Punkt an', 'clue'],
              ['meine ich nicht bezahlbare Alltagsmode oder Secondhand-Angebote, sondern Plattformen, die täglich tausende kurzlebige Mikro-Trends mit künstlichem Zeitdruck anpreisen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Okay, diese Unterscheidung leuchtet mir schon eher ein. Trotzdem frage ich mich, wie wirksam ein Plakatverbot überhaupt wäre: Die aggressivsten Kaufreize laufen doch längst über Influencer-Videos in sozialen Netzwerken, während die Städte durch weniger Außenwerbung dringend benötigte Pachteinnahmen für Wartehäuschen verlieren.',
            marks: [
              ['Die aggressivsten Kaufreize laufen doch längst über Influencer-Videos in sozialen Netzwerken', 'clue'],
              ['dringend benötigte Pachteinnahmen für Wartehäuschen verlieren', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da gebe ich dir völlig recht – Plakate allein lösen das Online-Problem nicht, und leere Stadtkassen helfen niemandem. Wie wäre folgender Kompromiss: Statt pauschal nach dem Preis zu verbieten, legen Städte transparente Umwelt- und Sozialkriterien für ihre eigenen Werbeflächen fest. So bleiben die Einnahmen durch nachhaltige, faire und Secondhand-Anbieter erhalten, während auf europäischer Ebene Pflichthinweise zur Haltbarkeit auch für Online-Werbung gelten und Kommunen parallel lokale Reparaturgutscheine fördern.',
            marks: [
              ['Da gebe ich dir völlig recht', 'clue'],
              ['Wie wäre folgender Kompromiss', 'clue'],
              ['legen Städte transparente Umwelt- und Sozialkriterien für ihre eigenen Werbeflächen fest', 'answer'],
              ['Pflichthinweise zur Haltbarkeit auch für Online-Werbung gelten und Kommunen parallel lokale Reparaturgutscheine fördern', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Mit diesem Mittelweg bin ich voll und ganz einverstanden! Transparente Kriterien verhindern Willkür, sichern der Stadt weiterhin Einnahmen und packen zusätzlich das Internet und bezahlbare Reparaturen an. Dann halten wir genau diese Lösung als unser gemeinsames Ergebnis fest.',
            marks: [
              ['Mit diesem Mittelweg bin ich voll und ganz einverstanden', 'clue'],
              ['halten wir genau diese Lösung als unser gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Top B2 Interaction scores come from directly picking up your partner’s last objection (“Da sprichst du einen enorm wichtigen Punkt an …”, “Da gebe ich dir völlig recht …”) and weaving both concerns into a concrete final compromise.',
          ne: 'साथीको भर्खरैको आपत्ति समातेर (“Da sprichst du einen enorm wichtigen Punkt an …”, “Da gebe ich dir völlig recht …”) दुवै पक्षको चिन्ता मिल्ने व्यावहारिक सम्झौता निकाले B2 Interaction मा उत्कृष्ट अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Map both angles', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'During prep, jot 2 core reasons for your stance, 2 partner counterpoints (budget, social media, revenue), and 1 middle-ground rule.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउने २ आपत्ति (बजेट, सोसल मिडिया, आम्दानी) र १ बीचको समाधान टिप्नुहोस्।',
          },
          {
            label: { en: '2. Link every turn', ne: '२. हरेक पालो जोडेर बोल्नुहोस्' },
            en: 'Keep each turn to ~35 seconds: validate your partner’s point first, then distinguish or counter clearly.',
            ne: 'एक पालो करिब ३५ सेकेन्ड मात्र राख्नुहोस्: पहिला साथीको कुरा बुझेको जनाएर अनि आफ्नो फरक तर्क राख्नुहोस्।',
          },
          {
            label: { en: '3. Land a shared deal', ne: '३. साझा निष्कर्ष निकाल्नुहोस्' },
            en: 'Around minute 4, invite consensus with “Wie wäre folgender Kompromiss …” so both speakers finish in clear agreement.',
            ne: 'चौथो मिनेटतिर “Wie wäre folgender Kompromiss …” भनेर स्पष्ट साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_10
