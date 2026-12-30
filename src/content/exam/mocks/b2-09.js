// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 09
// Theme: Energie & Klimaschutz (Balkonkraftwerke, Wärmepumpen & Altbausanierung, Windkraft-Akzeptanz, Persönliches CO2-Budget, Energiegenossenschafts-Regeln)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_09 = {
  id: 'b2-09',
  level: 'b2',
  title: 'Übungssatz 09 · Energie & Klimaschutz',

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
            prompt: 'Die städtische Energieberatung im Bürgeramt ist nur für Hausbesitzerinnen und Hausbesitzer kostenlos.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Welches Gerät können Bürgerinnen und Bürger im Bürgeramt gegen Pfand ausleihen?',
            options: [
              { key: 'a', label: 'a', text: 'Einen mobilen Luftentfeuchter für feuchte Keller.' },
              { key: 'b', label: 'b', text: 'Ein komplettes Solarmodul zum Testen auf dem Balkon.' },
              { key: 'c', label: 'c', text: 'Eine Wärmebildkamera zur Suche nach Wärmelecks.' },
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
                de: 'Na, Miriam, läuft dein neues Balkonkraftwerk schon auf Hochtouren? Du hast dir doch letzten Monat endlich ein Set mit achthundert Watt bestellt.',
                marks: [
                  ['letzten Monat endlich ein Set mit achthundert Watt bestellt', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Bestellt und geliefert schon, und die Online-Anmeldung im Marktstammdatenregister war überraschend schnell in fünf Minuten erledigt. Allerdings habe ich die Anlage noch gar nicht eingesteckt. Unsere Hausleitungen draußen auf dem Balkon stammen aus den Siebzigerjahren, deshalb möchte ich erst nächste Woche von einem Elektriker die Außensteckdose prüfen lassen, bevor eigener Strom fließt.',
                marks: [
                  ['die Online-Anmeldung im Marktstammdatenregister war überraschend schnell in fünf Minuten erledigt', 'clue'],
                  ['Allerdings habe ich die Anlage noch gar nicht eingesteckt', 'answer'],
                  ['bevor eigener Strom fließt', 'clue'],
                ],
              },
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Das ist absolut vernünftig. Bei mir hat die Hausverwaltung zum Glück sofort grünes Licht gegeben, und sogar im Winter kam mehr Sonnenstrom vom Geländer als gedacht. Wirklich genervt hat mich allerdings etwas anderes: Ich musste geschlagene sechs Wochen darauf warten, bis der örtliche Netzbetreiber endlich meinen alten schwarzen Zähler gegen einen modernen digitalen Zweirichtungszähler ausgetauscht hat.',
                marks: [
                  ['hat die Hausverwaltung zum Glück sofort grünes Licht gegeben', 'trap'],
                  ['sogar im Winter kam mehr Sonnenstrom vom Geländer als gedacht', 'trap'],
                  ['musste geschlagene sechs Wochen darauf warten, bis der örtliche Netzbetreiber endlich meinen alten schwarzen Zähler gegen einen modernen digitalen Zweirichtungszähler ausgetauscht hat', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Miriam erzeugt mit ihrem neuen Balkonkraftwerk bereits seit dem vergangenen Monat eigenen Strom.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Bestellt-vs.-In-Betrieb-Falle',
                  en: 'Ordered-vs.-running trap',
                  ne: 'किनेको र चल्न थालेको बीचको जाल',
                },
                evidence: 'Allerdings habe ich die Anlage noch gar nicht eingesteckt. ... bevor eigener Strom fließt.',
                explain: {
                  en: 'Miriam bought and registered the balcony solar kit last month, but after “Allerdings” she says she has not plugged it in yet until an electrician checks the outdoor socket.',
                  ne: 'Miriam ले अघिल्लो महिना सोलार सेट किनेर दर्ता त गरिन्, तर “Allerdings” पछि इलेक्ट्रीसियनले आउटडोर सकेट नजाँची अझै प्लग नजोडेको बताउँछिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was hat Lukas bei der Inbetriebnahme seines Balkonkraftwerks am meisten geärgert?',
                options: [
                  { key: 'a', label: 'a', text: 'Die ablehnende Haltung seiner Hausverwaltung.' },
                  { key: 'b', label: 'b', text: 'Die lange Wartezeit auf den Zählerwechsel durch den Netzbetreiber.' },
                  { key: 'c', label: 'c', text: 'Der überraschend niedrige Stromertrag in den Wintermonaten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Probleme-Falle',
                  en: 'Ruled-out issues trap',
                  ne: 'नकारिएका समस्याको जाल',
                },
                evidence: 'Ich musste geschlagene sechs Wochen darauf warten, bis der örtliche Netzbetreiber endlich meinen alten schwarzen Zähler gegen einen modernen digitalen Zweirichtungszähler ausgetauscht hat.',
                explain: {
                  en: 'His property manager approved it immediately and winter output beat expectations. His real annoyance was waiting six full weeks for the grid operator to replace the meter.',
                  ne: 'उनको घर व्यवस्थापनले तुरुन्तै अनुमति दियो र जाडोमा पनि सोचेभन्दा राम्रो बिजुली आयो। उनलाई सबैभन्दा दिक्क लगाएको चाहिँ मिटर फेर्न ६ हप्ता कुर्नुपरेको कुरा हो।',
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
                de: 'Guten Tag, Frau König! Wir möchten unser Einfamilienhaus von neunzehnhundertfünfundsechzig auf eine Wärmepumpe umrüsten. Mein Nachbar behauptet allerdings steif und fest, das funktioniere nur, wenn man überall eine Fußbodenheizung verlegt und das ganze Haus neu dämmt.',
                marks: [
                  ['funktioniere nur, wenn man überall eine Fußbodenheizung verlegt und das ganze Haus neu dämmt', 'trap'],
                ],
              },
              {
                speaker: 'Frau König',
                gender: 'female',
                de: 'Dieses Gerücht hält sich hartnäckig, stimmt aber so pauschal längst nicht mehr, Herr Brandt. In vielen Altbauten reichen vorhandene größere Heizkörper völlig aus, sobald sie richtig eingestellt sind – Sie müssen keineswegs alle Fußböden aufreißen lassen. Eine Dämmung der obersten Geschossdecke zum Dachboden hin ist dagegen meist wirklich sinnvoll und vergleichsweise preiswert.',
                marks: [
                  ['reichen vorhandene größere Heizkörper völlig aus, sobald sie richtig eingestellt sind – Sie müssen keineswegs alle Fußböden aufreißen lassen', 'answer'],
                  ['Dämmung der obersten Geschossdecke zum Dachboden hin', 'clue'],
                ],
              },
              {
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Das beruhigt mich enorm! Sollte ich denn jetzt sofort eine Wärmepumpe beim Heizungsbauer bestellen, bevor die Preise im Herbst steigen, oder erst die komplette Außenfassade sanieren lassen?',
                marks: [
                  ['sofort eine Wärmepumpe beim Heizungsbauer bestellen', 'trap'],
                  ['erst die komplette Außenfassade sanieren lassen', 'trap'],
                ],
              },
              {
                speaker: 'Frau König',
                gender: 'female',
                de: 'Bitte bestellen Sie noch nichts vorschnell, und stürzen Sie sich auch nicht blind in teure Fassadenarbeiten. Als allerersten Schritt empfehle ich Ihnen einen individuellen Sanierungsfahrplan durch eine zertifizierte Energieberatung. Damit sehen Sie schwarz auf weiß die beste Reihenfolge und sichern sich später sogar einen zusätzlichen Förderbonus von fünf Prozent.',
                marks: [
                  ['bestellen Sie noch nichts vorschnell', 'trap'],
                  ['stürzen Sie sich auch nicht blind in teure Fassadenarbeiten', 'trap'],
                  ['Als allerersten Schritt empfehle ich Ihnen einen individuellen Sanierungsfahrplan durch eine zertifizierte Energieberatung', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Laut Frau König muss Herr Brandt für eine Wärmepumpe nicht zwingend eine Fußbodenheizung einbauen lassen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Nachbar-Mythos-Widerlegung',
                  en: 'Debunked-rumor check',
                  ne: 'छिमेकीको भ्रम खण्डन जाँच',
                },
                evidence: 'In vielen Altbauten reichen vorhandene größere Heizkörper völlig aus, sobald sie richtig eingestellt sind – Sie müssen keineswegs alle Fußböden aufreißen lassen.',
                explain: {
                  en: 'Frau König refutes the neighbor’s rumor: properly balanced existing radiators often work well, so installing underfloor heating is not mandatory.',
                  ne: 'Frau König ले छिमेकीको हल्ला गलत भएको बताउँदै पुराना ठूला रेडिएटर मिलाएर चलाउन मिल्ने र भुइँ भत्काएर अन्डरफ्लोर हिटिङ राख्न अनिवार्य नभएको प्रस्ट पार्छिन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Welchen ersten Schritt empfiehlt die Energieberaterin Herrn Brandt?',
                options: [
                  { key: 'a', label: 'a', text: 'Zuerst einen individuellen Sanierungsfahrplan erstellen zu lassen.' },
                  { key: 'b', label: 'b', text: 'Noch vor dem Herbst verbindlich eine Wärmepumpe zu bestellen.' },
                  { key: 'c', label: 'c', text: 'Zunächst die gesamte Außenfassade vollständig dämmen zu lassen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte-Vorschläge-Falle',
                  en: 'Rejected-options trap',
                  ne: 'अस्वीकार गरिएका सुझावको जाल',
                },
                evidence: 'Als allerersten Schritt empfehle ich Ihnen einen individuellen Sanierungsfahrplan durch eine zertifizierte Energieberatung.',
                explain: {
                  en: 'She warns against rushing an order or jumping straight into facade cladding, advising a certified individual renovation roadmap as step one.',
                  ne: 'उनले हतारमा हिट पम्प अर्डर नगर्न र बाहिरी भित्ताको महँगो काम सुरु नगर्न भन्छिन्, बरु पहिलो कदमका रूपमा प्रमाणित मर्मत योजना (Sanierungsfahrplan) बनाउन सुझाउँछिन्।',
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
                de: 'In Niedersachsen sorgt ein kleines Dorf mit rund neunhundert Einwohnern gerade bundesweit für Aufsehen: Aus heftigem Protest gegen Windkraftanlagen wurde dort ein Vorzeigeprojekt. Unser Reporter Jonas Berg berichtet vor Ort.',
                marks: [
                  ['Aus heftigem Protest gegen Windkraftanlagen wurde dort ein Vorzeigeprojekt', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Als vor fünf Jahren die ersten Pläne für vier Windräder am Waldrand bekannt wurden, bildete sich tatsächlich rasch eine lautstarke Bürgerinitiative dagegen. Heute jedoch stehen fast achtzig Prozent der Haushalte hinter dem fertigen Bürgerwindpark. Der Grund ist ein lokaler Stromtarif mit deutlichem Preisnachlass sowie direkte Einnahmen, mit denen die Gemeinde ihre Kita und die freiwillige Feuerwehr finanziert.',
                marks: [
                  ['bildete sich tatsächlich rasch eine lautstarke Bürgerinitiative dagegen', 'trap'],
                  ['Heute jedoch stehen fast achtzig Prozent der Haushalte hinter dem fertigen Bürgerwindpark', 'answer'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Tagesausflügler verirren sich zwar kaum hierher, und die Gemeindekasse liegt genau im erwarteten Rahmen. Am meisten überrascht hat den ehrenamtlichen Bürgermeister jedoch eine personelle Wendung: Gleich drei frühere Anführer des Protests sitzen heute als gewählte Mitglieder im Vorstand der örtlichen Energiegenossenschaft und planen bereits den Ausbau eines Solarparks.',
                marks: [
                  ['Tagesausflügler verirren sich zwar kaum hierher', 'trap'],
                  ['die Gemeindekasse liegt genau im erwarteten Rahmen', 'trap'],
                  ['Gleich drei frühere Anführer des Protests sitzen heute als gewählte Mitglieder im Vorstand der örtlichen Energiegenossenschaft', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Die Mehrheit der Dorfbewohner lehnt den neuen Windpark bis heute strikt ab.',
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
                evidence: 'Heute jedoch stehen fast achtzig Prozent der Haushalte hinter dem fertigen Bürgerwindpark.',
                explain: {
                  en: 'Opposition happened five years ago when plans first surfaced; today nearly 80% of households support the community wind park.',
                  ne: 'पाँच वर्षअगाडि योजना आउँदा मात्र विरोध भएको थियो। अहिले (“Heute jedoch”) झन्डै ८०% घरपरिवारले यो कम्युनिटी विन्ड पार्कलाई समर्थन गर्छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was hat den Bürgermeister des Dorfes am meisten überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass deutlich mehr Tagesausflügler den Windpark besuchen.' },
                  { key: 'b', label: 'b', text: 'Dass die Einnahmen der Gemeinde viel geringer ausfielen als berechnet.' },
                  { key: 'c', label: 'c', text: 'Dass frühere Gegner nun im Vorstand der Energiegenossenschaft mitarbeiten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Widerlegte-Nebenpunkte-Falle',
                  en: 'Negated-side-details trap',
                  ne: 'नकारिएका अतिरिक्त बुँदाको जाल',
                },
                evidence: 'Gleich drei frühere Anführer des Protests sitzen heute als gewählte Mitglieder im Vorstand der örtlichen Energiegenossenschaft',
                explain: {
                  en: 'Few day-trippers come and municipal revenue is right on target (ruling out a and b). The real surprise is three former protest leaders serving on the cooperative’s board.',
                  ne: 'घुम्ने मान्छे खासै आउँदैनन् र गाउँको आम्दानी पनि अनुमानअनुसारै छ। मेयरलाई सबैभन्दा अचम्म लागेको कुरा चाहिँ पहिलाका तीन जना विरोधी नेता अहिले सहकारीको बोर्डमा बसेर काम गरिरहनु हो।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Sag mal, Lakshmi, nutzt du in deiner Wohngemeinschaft jetzt wirklich diesen neuen dynamischen Stromtarif, bei dem der Preis sich stündlich ändert? Kochst du etwa abends erst um Mitternacht?',
                marks: [
                  ['Kochst du etwa abends erst um Mitternacht', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Auf keinen Fall, Tobias! Mein Abendessen koche ich ganz normal gegen sieben Uhr, egal was die Strombörse gerade anzeigt. Praktisch ist der Tarif aber für unsere Spülmaschine und die Waschmaschine: Über die einfache Startzeit-Vorwahl laufen beide automatisch mittags bei viel Sonne oder nachts bei starkem Wind, und das spart uns spürbar Geld. Aber warum hast du eigentlich deine smarten Zwischenstecker wieder abgeschafft?',
                marks: [
                  ['Mein Abendessen koche ich ganz normal gegen sieben Uhr, egal was die Strombörse gerade anzeigt', 'answer'],
                  ['laufen beide automatisch mittags bei viel Sonne oder nachts bei starkem Wind', 'clue'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Die zugehörige App lief technisch einwandfrei, und die Anschaffungskosten für die vier Stecker waren absolut überschaubar. Aber irgendwann habe ich gemerkt, dass ich jeden Abend zwanzig Mal auf die Live-Kurve starre und mich schon über jeden einzelnen Wasserkocher für eine Tasse Tee ärgere. Dieser ständige Kontrollstress im Kopf hat mir einfach den Feierabend verdorben.',
                marks: [
                  ['Die zugehörige App lief technisch einwandfrei', 'trap'],
                  ['die Anschaffungskosten für die vier Stecker waren absolut überschaubar', 'trap'],
                  ['Dieser ständige Kontrollstress im Kopf hat mir einfach den Feierabend verdorben', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Lakshmi verschiebt sogar ihr tägliches Kochen auf die günstigsten Nachtstunden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Geräte-vs.-Alltag-Verwechslung',
                  en: 'Appliance-vs.-habit split trap',
                  ne: 'मेसिन र दैनिक बानी छुट्याउने जाल',
                },
                evidence: 'Auf keinen Fall, Tobias! Mein Abendessen koche ich ganz normal gegen sieben Uhr, egal was die Strombörse gerade anzeigt.',
                explain: {
                  en: 'Lakshmi schedules only the dishwasher and washing machine for cheap hours; she firmly says she cooks dinner normally around 7 p.m.',
                  ne: 'Lakshmi ले भाँडा र लुगा धुने मेसिन मात्र सस्तो समयमा चलाउँछिन्; बेलुकाको खाना त बिजुलीको भाउ जे भए पनि सधैँझैँ ७ बजे नै पकाउँछिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum verwendet Tobias seine intelligenten Zwischenstecker nicht mehr?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil ihn das dauernde Beobachten der Strompreise im Alltag gestresst hat.' },
                  { key: 'b', label: 'b', text: 'Weil die dazugehörige Smartphone-App ständig ausgefallen ist.' },
                  { key: 'c', label: 'c', text: 'Weil die Anschaffung der vier Stecker sein Budget gesprengt hat.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Eliminated-causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'dass ich jeden Abend zwanzig Mal auf die Live-Kurve starre ... Dieser ständige Kontrollstress im Kopf hat mir einfach den Feierabend verdorben.',
                explain: {
                  en: 'Tobias clears both the app (“lief technisch einwandfrei”) and the price (“absolut überschaubar”). Checking live charts twenty times an evening stressed him out.',
                  ne: 'एप राम्रै चलेको थियो र मूल्य पनि धेरै थिएन। बेलुका २० पटक लाइभ ग्राफ हेर्दै तनाव लिने बानीले गर्दा आरामै बिग्रेपछि उनले ती प्लग हटाए।',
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
                de: 'Zum Abschluss noch ein Tipp fürs Wochenende: Am kommenden Samstag öffnet im Stadtteilzentrum Ost wieder die offene Klimawerkstatt ihre Türen. Projektleiterin Katja Seifert verrät uns, wen sie besonders einlädt.',
                marks: [
                  ['offene Klimawerkstatt', 'clue'],
                ],
              },
              {
                speaker: 'Frau Seifert',
                gender: 'female',
                de: 'Viele Menschen denken beim Wort Energiesparen sofort, das lohne sich nur für Eigentümer mit eigenem Dach und großem Handwerkerbudget. Genau das wollen wir widerlegen: Unsere Werkstatt richtet sich ausdrücklich auch an Mieterinnen und Mieter, und sämtliche Strommessgeräte können gegen Vorlage des Ausweises völlig kostenlos für eine Woche ausgeliehen werden.',
                marks: [
                  ['lohne sich nur für Eigentümer mit eigenem Dach', 'trap'],
                  ['richtet sich ausdrücklich auch an Mieterinnen und Mieter, und sämtliche Strommessgeräte können gegen Vorlage des Ausweises völlig kostenlos für eine Woche ausgeliehen werden', 'answer'],
                ],
              },
              {
                speaker: 'Frau Seifert',
                gender: 'female',
                de: 'Während wir im vorigen Jahr vor allem über richtige Mülltrennung und Kompostieren im Innenhof gesprochen haben, packen wir diesmal ganz praktisch an: Statt bloß eine Klimadokumentation anzuschauen, testen wir gemeinsam, wie man heimliche Stromfresser im Stand-by-Betrieb entlarvt und alte, zugige Wohnungsfenster mit einfachen Dichtungsbändern selbst abdichtet.',
                marks: [
                  ['im vorigen Jahr vor allem über richtige Mülltrennung und Kompostieren im Innenhof', 'trap'],
                  ['Statt bloß eine Klimadokumentation anzuschauen', 'trap'],
                  ['wie man heimliche Stromfresser im Stand-by-Betrieb entlarvt und alte, zugige Wohnungsfenster mit einfachen Dichtungsbändern selbst abdichtet', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Auch Mieterinnen und Mieter können sich in der Klimawerkstatt kostenlos Strommessgeräte ausleihen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Eigentümer-Mythos-Widerlegung',
                  en: 'Homeowner-only myth debunk',
                  ne: 'घरधनीको मात्र भ्रम खण्डन',
                },
                evidence: 'Unsere Werkstatt richtet sich ausdrücklich auch an Mieterinnen und Mieter, und sämtliche Strommessgeräte können gegen Vorlage des Ausweises völlig kostenlos für eine Woche ausgeliehen werden.',
                explain: {
                  en: 'She rejects the assumption that energy saving is only for homeowners and explicitly welcomes tenants to borrow power meters free for a week.',
                  ne: 'उनले ऊर्जा बचत घरधनीको मात्र काम हो भन्ने भ्रम काट्दै भाडामा बस्नेहरूले पनि परिचयपत्र देखाएर एक हप्ताका लागि मिटर नि:शुल्क लान पाउने बताउँछिन्।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Worum geht es am kommenden Samstag in der Klimawerkstatt schwerpunktmäßig?',
                options: [
                  { key: 'a', label: 'a', text: 'Um richtige Mülltrennung und Kompostierung im Innenhof.' },
                  { key: 'b', label: 'b', text: 'Um das Aufspüren von Stromfressern und das Abdichten undichter Fenster.' },
                  { key: 'c', label: 'c', text: 'Um eine gemeinsame Vorführung neuer Klimadokumentationen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Vorjahres- & Kontrast-Falle',
                  en: 'Last-year & contrast trap',
                  ne: 'पोहोरको विषय र विपरीत शब्दको जाल',
                },
                evidence: 'testen wir gemeinsam, wie man heimliche Stromfresser im Stand-by-Betrieb entlarvt und alte, zugige Wohnungsfenster mit einfachen Dichtungsbändern selbst abdichtet.',
                explain: {
                  en: 'Waste sorting and composting were last year’s focus (“im vorigen Jahr”), and watching documentaries is ruled out (“Statt bloß …”). This Saturday focuses on spotting standby power drains and sealing drafty windows.',
                  ne: 'फोहोर छुट्याउने र कम्पोस्ट पोहोरको विषय थियो र डकुमेन्ट्री हेर्ने कार्यक्रम होइन (“Statt”)। यसपालि लुकेर बिजुली खाने उपकरण चिन्ने र हावा छिर्ने झ्याल सिल गर्ने प्रयोगात्मक अभ्यास हुन्छ।',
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
          'Sie hören im Radio ein Interview mit der Bauingenieurin Dr. Katharina Brenner über Wärmepumpen und energetische Sanierung in älteren Wohngebäuden. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange untersucht das Institut von Dr. Brenner bereits sanierte Altbauten im Praxisbetrieb?',
          options: [
            { key: 'a', label: 'a', text: 'Seit vier Jahren.' },
            { key: 'b', label: 'b', text: 'Seit zwölf Monaten.' },
            { key: 'c', label: 'c', text: 'Seit zehn Jahren.' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Interview',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Willkommen bei „Technik und Alltag“. Mein Gast ist Doktor Katharina Brenner vom Institut für Gebäudeenergie. Seit vier Jahren begleiten Sie wissenschaftlich achtzig Wohnhäuser aus den Fünfziger- bis Siebzigerjahren, die auf Wärmepumpen umgestellt wurden. Was hat eigentlich den Anstoß zu diesem großen Feldversuch gegeben – ein Auftrag der Heizungshersteller?',
                marks: [
                  ['Seit vier Jahren', 'clue'],
                  ['ein Auftrag der Heizungshersteller', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Keineswegs, wir arbeiten völlig unabhängig von Herstellern, und es ging auch nicht um ein kurzfristiges Gesetz zur Abschaltung alter Gasleitungen. Auslöser war die enorme Verunsicherung vieler Hausbesitzerinnen und Mieter: In Talkshows und Zeitungen kursierten extrem widersprüchliche Behauptungen darüber, ob Wärmepumpen in älteren, teilsanierten Häusern überhaupt zuverlässig heizen. Deshalb wollten wir verlässliche Messdaten aus echten Wohnungen liefern.',
                marks: [
                  ['arbeiten völlig unabhängig von Herstellern', 'trap'],
                  ['nicht um ein kurzfristiges Gesetz zur Abschaltung alter Gasleitungen', 'trap'],
                  ['Auslöser war die enorme Verunsicherung vieler Hausbesitzerinnen und Mieter: In Talkshows und Zeitungen kursierten extrem widersprüchliche Behauptungen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Und was hat Ihr Forschungsteam bei der Auswertung der achtzig Altbauten am meisten verblüfft? Explodierten im kalten Januar etwa die Stromrechnungen?',
                marks: [
                  ['Explodierten im kalten Januar etwa die Stromrechnungen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Genau das Gegenteil zeigte sich in unseren Messreihen. Weder blieben die Wohnzimmer im Frost kalt, noch gerieten die Betriebskosten außer Kontrolle. Überraschend war vor allem, wie wenig baulicher Aufwand in den meisten Häusern ausreichte: Sobald die Vorlauftemperatur sauber abgesenkt und lediglich zwei oder drei besonders kleine Heizkörper gegen größere Modelle getauscht wurden, arbeiteten fast alle Anlagen erstaunlich sparsam.',
                marks: [
                  ['Weder blieben die Wohnzimmer im Frost kalt, noch gerieten die Betriebskosten außer Kontrolle', 'trap'],
                  ['Sobald die Vorlauftemperatur sauber abgesenkt und lediglich zwei oder drei besonders kleine Heizkörper gegen größere Modelle getauscht wurden, arbeiteten fast alle Anlagen erstaunlich sparsam', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wenn die Technik so gut funktioniert, wo liegen dann die wirklichen Probleme in der Praxis? Viele Menschen sorgen sich ja vor ständigen Reparaturen oder lautem Brummen im Garten der Nachbarn.',
                marks: [
                  ['ständigen Reparaturen oder lautem Brummen im Garten der Nachbarn', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Technisch laufen moderne Geräte ausgesprochen wartungsarm, und die Geräuschentwicklung neuer Außeneinheiten liegt oft unter dem Rascheln von Blättern im Wind. Unser größter Engpass ist ein ganz anderer: Es fehlt massiv an qualifizierten Fachkräften im Heizungshandwerk. Weil Zeit für präzise Berechnungen fehlt, bauen manche Betriebe aus alter Gewohnheit viel zu groß dimensionierte Anlagen ein, die dann unnötig viel Strom verbrauchen.',
                marks: [
                  ['laufen moderne Geräte ausgesprochen wartungsarm', 'trap'],
                  ['Geräuschentwicklung neuer Außeneinheiten liegt oft unter dem Rascheln von Blättern im Wind', 'trap'],
                  ['Es fehlt massiv an qualifizierten Fachkräften im Heizungshandwerk. Weil Zeit für präzise Berechnungen fehlt, bauen manche Betriebe aus alter Gewohnheit viel zu groß dimensionierte Anlagen ein', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Sie haben vor Kurzem scharfe Kritik an pauschalen Vorgaben geübt, historische Backsteinhäuser komplett von außen einzupacken. Sind Sie etwa gegen gute Wärmedämmung?',
                marks: [
                  ['pauschalen Vorgaben geübt, historische Backsteinhäuser komplett von außen einzupacken', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Natürlich spart gute Dämmung Energie – das steht außer Frage. Aber eine kostspielige Volldämmung jeder denkmalnahen Fassade treibt die Sanierungsumlage derart hoch, dass langjährige Mieterinnen und Mieter mit kleiner Rente oder kleinem Gehalt verdrängt werden. Klüger sind gezielte Schritte wie die Dämmung von Dachboden und Kellerdecke sowie moderne Fenster: Sie bringen oft den größten Teil der Einsparung zu einem Bruchteil der Kosten.',
                marks: [
                  ['spart gute Dämmung Energie', 'trap'],
                  ['treibt die Sanierungsumlage derart hoch, dass langjährige Mieterinnen und Mieter mit kleiner Rente oder kleinem Gehalt verdrängt werden', 'answer'],
                  ['bringen oft den größten Teil der Einsparung zu einem Bruchteil der Kosten', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'In großen Städten leben die meisten Menschen in dichten Mehrfamilienhäusern mit wenig Platz im Hof. Welche Lösung beobachten Sie dort besonders erfolgreich?',
                marks: [
                  ['in dichten Mehrfamilienhäusern mit wenig Platz im Hof', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Früher versuchte jeder einzelne Hauseigentümer mühsam, eine eigene Heizlösung in seinem engen Keller unterzubringen. Inzwischen schließen sich ganze Straßenzüge und Wohnungsgenossenschaften zu gemeinsamen Quartierslösungen zusammen: Sie teilen sich ein zentrales Erdsondenfeld unter dem Innenhof oder ein kleines Nahwärmenetz. Dadurch sinken die Kosten pro Wohnung deutlich, und kein einziges Außengerät stört mehr den Hinterhof.',
                marks: [
                  ['versuchte jeder einzelne Hauseigentümer mühsam, eine eigene Heizlösung', 'trap'],
                  ['schließen sich ganze Straßenzüge und Wohnungsgenossenschaften zu gemeinsamen Quartierslösungen zusammen: Sie teilen sich ein zentrales Erdsondenfeld unter dem Innenhof oder ein kleines Nahwärmenetz', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Abschluss: Was braucht es aus Ihrer Sicht am dringendsten, damit die Wärmewende in den nächsten zehn Jahren sozial fair gelingt?',
                marks: [
                  ['damit die Wärmewende in den nächsten zehn Jahren sozial fair gelingt', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Weder helfen plötzliche Verbote funktionierender Gasheizungen noch das passive Warten darauf, dass irgendwann billiger Wasserstoff in jedes Wohnzimmer strömt. Entscheidend ist eine verlässliche kommunale Wärmeplanung, damit Eigentümer frühzeitig wissen, ob ein Fernwärmenetz kommt, kombiniert mit sozial gestaffelten Zuschüssen, die gezielt Haushalte mit kleinerem Einkommen zuerst entlasten.',
                marks: [
                  ['Weder helfen plötzliche Verbote funktionierender Gasheizungen', 'trap'],
                  ['noch das passive Warten darauf, dass irgendwann billiger Wasserstoff in jedes Wohnzimmer strömt', 'trap'],
                  ['eine verlässliche kommunale Wärmeplanung', 'answer'],
                  ['kombiniert mit sozial gestaffelten Zuschüssen, die gezielt Haushalte mit kleinerem Einkommen zuerst entlasten', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was war der eigentliche Auslöser für den vierjährigen Feldversuch?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Forschungsauftrag großer deutscher Heizungshersteller.' },
                  { key: 'b', label: 'b', text: 'Ein geplantes Gesetz zur sofortigen Stilllegung aller Gasleitungen.' },
                  { key: 'c', label: 'c', text: 'Widersprüchliche Medienberichte und starke Verunsicherung in der Bevölkerung.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinte-Ursachen-Falle',
                  en: 'Negated-causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Auslöser war die enorme Verunsicherung vieler Hausbesitzerinnen und Mieter: In Talkshows und Zeitungen kursierten extrem widersprüchliche Behauptungen',
                explain: {
                  en: 'Dr. Brenner rules out manufacturer funding and sudden gas shutoff laws immediately; the real trigger was public confusion caused by contradictory claims in the media.',
                  ne: 'उनले निर्माताको आदेश र ग्यास पाइप बन्द गर्ने कानुन दुवै नकारिन्। टिभी र पत्रिकामा विरोधाभासी कुरा आउँदा मान्छेहरू अन्योलमा परेकोले वास्तविक डाटा दिन यो अध्ययन सुरु गरियो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Welches Ergebnis der Messungen in den achtzig Altbauten hat das Team besonders überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Oft genügten schon gezielte Einstellungen und wenige größere Heizkörper für sparsamen Betrieb.' },
                  { key: 'b', label: 'b', text: 'In sehr kalten Winterwochen stiegen die Stromrechnungen unerwartet stark an.' },
                  { key: 'c', label: 'c', text: 'Ohne komplette Entkernung erreichten die Wohnzimmer keine angenehmen Temperaturen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Widerlegte-Befürchtung-Falle',
                  en: 'Debunked-fear trap',
                  ne: 'खण्डन गरिएको डरको जाल',
                },
                evidence: 'Sobald die Vorlauftemperatur sauber abgesenkt und lediglich zwei oder drei besonders kleine Heizkörper gegen größere Modelle getauscht wurden, arbeiteten fast alle Anlagen erstaunlich sparsam.',
                explain: {
                  en: 'Rooms stayed warm and bills stayed controlled; the surprise was how modest adjustments (lower flow temperature and replacing two or three small radiators) made units run efficiently.',
                  ne: 'जाडोमा कोठा चिसो भएन र बिल पनि अनियन्त्रित भएन। पानीको तापक्रम घटाउने र २–३ वटा साना रेडिएटर फेर्दा नै मेसिनले कम बिजुली खायो भन्ने कुराले टोली छक्क पर्‍यो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welches Problem in der Praxis nimmt Dr. Brenner besonders ernst?',
                options: [
                  { key: 'a', label: 'a', text: 'Die hohe Störanfälligkeit und häufigen Reparaturen moderner Geräte.' },
                  { key: 'b', label: 'b', text: 'Den Mangel an Fachkräften und dadurch oft falsch dimensionierte Anlagen.' },
                  { key: 'c', label: 'c', text: 'Anhaltende Lärmbeschwerden durch zu laute Außengeräte in Gärten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Widerlegte-Sorgen-Falle',
                  en: 'Dismissed-worries trap',
                  ne: 'खण्डन गरिएका चिन्ताको जाल',
                },
                evidence: 'Es fehlt massiv an qualifizierten Fachkräften im Heizungshandwerk. Weil Zeit für präzise Berechnungen fehlt, bauen manche Betriebe aus alter Gewohnheit viel zu groß dimensionierte Anlagen ein',
                explain: {
                  en: 'Modern units need little maintenance and are quieter than rustling leaves. The real bottleneck is the shortage of trained heating technicians, leading to oversized installations.',
                  ne: 'आधुनिक मेसिन बिग्रँदैनन् र आवाज पनि पात हल्लिएभन्दा कम हुन्छ। मुख्य समस्या चाहिँ दक्ष प्राविधिकको कमीले गर्दा चाहिनेभन्दा ठूलो क्षमताको मेसिन जडान हुनु हो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Warum lehnt Dr. Brenner pauschale Pflichten zur kompletten Fassadendämmung bei Altbauten ab?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil sehr teure Vollsanierungen die Mieten für einkommensschwächere Bewohner zu stark erhöhen.' },
                  { key: 'b', label: 'b', text: 'Weil moderne Fenster allein für eine hundertprozentige Einsparung genügen.' },
                  { key: 'c', label: 'c', text: 'Weil Wärmedämmung an historischen Ziegelwänden grundsätzlich keine Energie spart.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Soziale-Folgen-Genauigkeit',
                  en: 'Social-impact precision check',
                  ne: 'सामाजिक असर छुट्याउने प्रश्न',
                },
                evidence: 'Aber eine kostspielige Volldämmung jeder denkmalnahen Fassade treibt die Sanierungsumlage derart hoch, dass langjährige Mieterinnen und Mieter mit kleiner Rente oder kleinem Gehalt verdrängt werden.',
                explain: {
                  en: 'She confirms insulation saves energy, but opposes costly full exterior cladding because rent hikes displace long-term tenants with modest pensions or wages.',
                  ne: 'इन्सुलेसनले ऊर्जा बचाउँछ भन्ने कुरा उनी मान्छिन्, तर पूरै बाहिरी भित्ताको महँगो कामले भाडा यति बढाउँछ कि कम तलब र पेन्सन भएका पुराना भाडावाल विस्थापित हुन्छन्।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welchen Trend beobachtet Dr. Brenner bei Mehrfamilienhäusern in dicht bebauten Städten?',
                options: [
                  { key: 'a', label: 'a', text: 'In Innenhöfen werden für jede Wohnung einzelne große Außengeräte aufgestellt.' },
                  { key: 'b', label: 'b', text: 'Jeder Hauseigentümer baut weiterhin getrennt eine Einzelanlage in den eigenen Keller.' },
                  { key: 'c', label: 'c', text: 'Mehrere Häuser oder Genossenschaften nutzen gemeinsam ein zentrales Erdsonden- oder Nahwärmesystem.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Früher-vs.-Inzwischen-Falle',
                  en: 'Before-vs.-now shift trap',
                  ne: 'पहिले र अहिलेको फरक जाल',
                },
                evidence: 'Inzwischen schließen sich ganze Straßenzüge und Wohnungsgenossenschaften zu gemeinsamen Quartierslösungen zusammen: Sie teilen sich ein zentrales Erdsondenfeld unter dem Innenhof oder ein kleines Nahwärmenetz.',
                explain: {
                  en: 'Solo cellar solutions were the old habit (“Früher”). Today whole street blocks pool shared ground-source probes or local heating grids, cutting costs and avoiding outdoor units.',
                  ne: 'पहिले हरेक घरधनीले छुट्टै व्यवस्था गर्थे; अहिले पूरै टोल र सहकारी मिलेर साझा ग्राउन्ड-सोर्स वा स्थानीय हिटिङ नेटवर्क बनाउँछन्, जसले खर्च र हल्ला दुवै घटाउँछ।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Was fordert die Expertin abschließend für eine sozial gerechte Wärmewende?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein sofortiges Verbot aller noch funktionierenden Gasheizungen.' },
                  { key: 'b', label: 'b', text: 'Verlässliche kommunale Wärmepläne in Verbindung mit einkommensabhängiger Förderung.' },
                  { key: 'c', label: 'c', text: 'Das Abwarten auf ein landesweites Wasserstoffnetz für private Wohnzimmer.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Weder-noch-Extrem-Falle',
                  en: 'Rejected-extremes trap',
                  ne: 'अस्वीकार गरिएका अतिवादी विकल्पको जाल',
                },
                evidence: 'Entscheidend ist eine verlässliche kommunale Wärmeplanung ... kombiniert mit sozial gestaffelten Zuschüssen, die gezielt Haushalte mit kleinerem Einkommen zuerst entlasten.',
                explain: {
                  en: 'She rejects both sudden bans on working gas boilers and waiting passively for cheap hydrogen, calling for reliable municipal heat plans plus income-staggered grants.',
                  ne: 'चलिरहेको ग्यास हिटर तुरुन्तै बन्द गर्नु र सस्तो हाइड्रोजन कुरेर बस्नु दुवै गलत हो; भरपर्दो स्थानीय हिटिङ योजना र कम आय भएकालाई प्राथमिकता दिने अनुदान चाहिन्छ।',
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
          'Sie hören eine Diskussionsrunde über das Thema „Windkraft-Akzeptanz vor Ort – Wie gelingt der Ausbau ohne Dauerstreit?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin Frau Richter (a), der Gemeindevertreter Martin Sommer (b) oder die Energieökonomin Dr. Amira Haddad (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Diskussion über den Ausbau der Windenergie in ländlichen Regionen?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
            { key: 'b', label: 'b', text: 'Martin Sommer (Gemeindevertreter)' },
            { key: 'c', label: 'c', text: 'Dr. Amira Haddad (Energieökonomin)' },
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
                de: 'Guten Abend zu unserer Diskussionsrunde „Energie im Wandel“. Bei mir zu Gast sind der Gemeindevertreter Martin Sommer aus Hessen und die Energieökonomin Doktor Amira Haddad. Herr Sommer, immer wenn neue Windräder geplant werden, kochen die Emotionen hoch. Ist die Angst vor sinkenden Immobilienpreisen wirklich der Hauptgrund für den Widerstand in Ihrem Dorf?',
                marks: [
                  ['Angst vor sinkenden Immobilienpreisen', 'trap'],
                ],
              },
              {
                speaker: 'Martin Sommer (Gemeindevertreter)',
                gender: 'male',
                de: 'Ehrlich gesagt hören wir dieses Argument nur selten als eigentlichen Auslöser. Richtig wütend werden die Menschen bei uns vor allem dann, wenn fremde Projektentwickler hinter verschlossenen Türen Pachtverträge abschließen und die Dorfbewohner erst aus der Lokalzeitung erfahren, dass sechs riesige Anlagen direkt vor ihrer Haustür entstehen sollen. Wer überrumpelt wird, geht fast automatisch auf Konfrontation.',
                marks: [
                  ['Richtig wütend werden die Menschen bei uns vor allem dann, wenn fremde Projektentwickler hinter verschlossenen Türen Pachtverträge abschließen und die Dorfbewohner erst aus der Lokalzeitung erfahren', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Das Gefühl des Überrumpeltwerdens kenne ich noch gut aus dem Dorf meiner Eltern in Brandenburg. Mich selbst hat jahrelang vor allem dieses unruhige rote Blinken der Windräder am Nachthimmel gestört. Als ich letzten Monat wieder dort zu Besuch war, war ich total positiv überrascht: Dank moderner, radargesteuerter Nachtbeleuchtung gehen die Lampen inzwischen nur noch an, wenn tatsächlich ein Flugzeug in der Nähe ist – der Sternenhimmel ist endlich wieder dunkel.',
                marks: [
                  ['aus dem Dorf meiner Eltern in Brandenburg', 'clue'],
                  ['Dank moderner, radargesteuerter Nachtbeleuchtung gehen die Lampen inzwischen nur noch an, wenn tatsächlich ein Flugzeug in der Nähe ist', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Amira Haddad (Energieökonomin)',
                gender: 'female',
                de: 'Solche technischen Verbesserungen nehmen viel Schärfe aus dem Streit, Frau Richter. Aus ökonomischer Sicht bleibt aber die Verteilungsfrage entscheidend: Wenn am Ende nur wenige wohlhabende Landbesitzer hohe Pachteinnahmen kassieren und der Rest des Dorfes bloß auf die Türme schaut, entsteht tiefer Neid. Deshalb fordere ich verbindliche Beteiligungsmodelle, bei denen jede Einwohnerin ohne eigenes Grundstück schon ab fünfzig Euro Anteile erwerben oder einen direkten Strompreisrabatt erhalten kann.',
                marks: [
                  ['Solche technischen Verbesserungen nehmen viel Schärfe aus dem Streit', 'trap'],
                  ['fordere ich verbindliche Beteiligungsmodelle, bei denen jede Einwohnerin ohne eigenes Grundstück schon ab fünfzig Euro Anteile erwerben oder einen direkten Strompreisrabatt erhalten kann', 'answer'],
                ],
              },
              {
                speaker: 'Martin Sommer (Gemeindevertreter)',
                gender: 'male',
                de: 'Finanzielle Teilhabe hilft enorm, gar keine Frage. Was bei uns aber genauso viele Konflikte entschärft hat, war ein ganz praktischer Schritt ganz am Anfang: Wir haben gemeinsam mit örtlichen Naturschutzverbänden offene Ortsbegehungen im geplanten Waldgebiet organisiert. Dadurch wurden zwei Standorte um zweihundert Meter verschoben, um Brutplätze seltener Greifvögel zu schonen, und wir haben uns jahrelange Gerichtsverfahren erspart.',
                marks: [
                  ['Finanzielle Teilhabe hilft enorm', 'trap'],
                  ['haben gemeinsam mit örtlichen Naturschutzverbänden offene Ortsbegehungen im geplanten Waldgebiet organisiert', 'answer'],
                  ['jahrelange Gerichtsverfahren erspart', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Stichwort Gerichtsverfahren: Manche Politiker fordern ja inzwischen, das Einspruchsrecht von Bürgerinnen und Bürgern gesetzlich stark einzuschränken, damit der Ausbau endlich schneller vorankommt. Was halten Sie davon?',
                marks: [
                  ['das Einspruchsrecht von Bürgerinnen und Bürgern gesetzlich stark einzuschränken', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Amira Haddad (Energieökonomin)',
                gender: 'female',
                de: 'Das halte ich für einen schweren politischen Irrweg. Wenn man Menschen ihre Mitspracherechte beschneidet, schürt das nur noch größeres Misstrauen und verhärtet die Fronten dauerhaft. Die wahren Zeitfresser sind ohnehin nicht die Bürgerklagen, sondern chronisch unterbesetzte Genehmigungsbehörden mit meterhohen Papierakten. Mit deutlich mehr Fachpersonal und digitalen Prüfverfahren ließen sich Anträge in acht Monaten statt in vier Jahren sauber entscheiden.',
                marks: [
                  ['Wenn man Menschen ihre Mitspracherechte beschneidet, schürt das nur noch größeres Misstrauen', 'answer'],
                  ['Mit deutlich mehr Fachpersonal und digitalen Prüfverfahren ließen sich Anträge in acht Monaten statt in vier Jahren sauber entscheiden', 'answer'],
                ],
              },
              {
                speaker: 'Martin Sommer (Gemeindevertreter)',
                gender: 'male',
                de: 'Da kann ich nur nicken – unsere Gemeindeverwaltung wartet gerade wieder seit Monaten auf eine simple Netzanschluss-Zusage der Landesbehörde.',
                marks: [
                  ['Da kann ich nur nicken', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Übrigens habe ich vor unserer Sendung eine interessante Umfrage der Industrie- und Handelskammer gelesen, die in dieser Debatte oft übersehen wird: Mittelständische Betriebe auf dem Land entscheiden sich inzwischen ganz bewusst für Standorte in der Nähe von Windparks, weil sie dort langfristig günstigen grünen Strom beziehen und so regionale Arbeitsplätze sichern können.',
                marks: [
                  ['Mittelständische Betriebe auf dem Land entscheiden sich inzwischen ganz bewusst für Standorte in der Nähe von Windparks, weil sie dort langfristig günstigen grünen Strom beziehen und so regionale Arbeitsplätze sichern können', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Amira Haddad (Energieökonomin)',
                gender: 'female',
                de: 'Genau dann verändert sich der Blick auf die Landschaft: Wenn Ökologie, faire lokale Erträge und sichere Arbeitsplätze zusammenkommen, wird aus einem fremden Großprojekt eine echte Chance für die eigene Region.',
                marks: [
                  ['eine echte Chance für die eigene Region', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer sieht mangelnde frühzeitige Information durch auswärtige Investoren als Hauptauslöser für lokalen Protest?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Martin Sommer (Gemeindevertreter)' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Haddad (Energieökonomin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Frage-vs.-Antwort-Falle',
                  en: 'Questioner vs. speaker trap',
                  ne: 'प्रश्न सोध्ने र उत्तर दिने छुट्याउने जाल',
                },
                evidence: 'Richtig wütend werden die Menschen bei uns vor allem dann, wenn fremde Projektentwickler hinter verschlossenen Türen Pachtverträge abschließen und die Dorfbewohner erst aus der Lokalzeitung erfahren',
                explain: {
                  en: 'The host guesses falling property prices, but local council representative Martin Sommer explains that secret leases by outside developers trigger the fiercest local anger.',
                  ne: 'प्रस्तोताले घरजग्गाको भाउ घट्ने डर मुख्य कारण हो कि भनी सोध्छिन्, तर स्थानीय प्रतिनिधि Martin Sommer ले बाहिरका लगानीकर्ताले गोप्य सम्झौता गर्दा गाउँले रिसाउने बताउँछन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer berichtet aus persönlicher Erfahrung von einer Technik gegen störende rote Lichter bei Nacht?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Martin Sommer (Gemeindevertreter)' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Haddad (Energieökonomin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Überraschung',
                  en: 'Unexpected-host personal story',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'aus dem Dorf meiner Eltern in Brandenburg ... Dank moderner, radargesteuerter Nachtbeleuchtung gehen die Lampen inzwischen nur noch an, wenn tatsächlich ein Flugzeug in der Nähe ist',
                explain: {
                  en: 'Unexpectedly, the moderator (Frau Richter) shares her own visit to her parents’ village in Brandenburg, where radar-controlled night lights solved the blinking red glare.',
                  ne: 'अचम्मको कुरा, प्रस्तोता Frau Richter आफैँले आमाबाबुको गाउँमा रडारबाट चल्ने बत्ती जडान भएपछि रातिको रातो झिलिमिली हटेको व्यक्तिगत अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer verlangt finanzielle Beteiligungsmodelle ausdrücklich auch für Menschen ohne eigenes Land?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Martin Sommer (Gemeindevertreter)' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Haddad (Energieökonomin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Agreement vs. originator trap',
                  ne: 'सहमति जनाउने र मूल विचार राख्ने छुट्याउने जाल',
                },
                evidence: 'Deshalb fordere ich verbindliche Beteiligungsmodelle, bei denen jede Einwohnerin ohne eigenes Grundstück schon ab fünfzig Euro Anteile erwerben oder einen direkten Strompreisrabatt erhalten kann.',
                explain: {
                  en: 'Although Herr Sommer agrees briefly afterward, energy economist Dr. Haddad originates the demand for small €50 shares or power rebates for landless villagers.',
                  ne: 'Herr Sommer ले पछि समर्थन मात्र गर्छन्; आफ्नै जग्गा नभएका गाउँलेलाई पनि ५० युरोमै सेयर वा बिजुली छुट दिनुपर्छ भन्ने मूल माग Dr. Haddad को हो।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer schildert gute Erfahrungen mit gemeinsamen Begehungen von Naturschutzgruppen vor Baubeginn?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Martin Sommer (Gemeindevertreter)' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Haddad (Energieökonomin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Praxis-Beispiel-Zuordnung',
                  en: 'Local-practice attribution',
                  ne: 'व्यावहारिक उदाहरण चिन्ने प्रश्न',
                },
                evidence: 'Wir haben gemeinsam mit örtlichen Naturschutzverbänden offene Ortsbegehungen im geplanten Waldgebiet organisiert. Dadurch wurden zwei Standorte um zweihundert Meter verschoben',
                explain: {
                  en: 'Martin Sommer describes walking the forest site early with nature-conservation groups, moving two turbines 200 meters to protect birds and avoid lawsuits.',
                  ne: 'Martin Sommer ले सुरुमै प्रकृति संरक्षण समूहसँग जंगल घुमेर चराको गुँड जोगाउन दुईवटा टर्बाइन २०० मिटर सारेको र मुद्दामामिला टरेको अनुभव बताउँछन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer lehnt das Beschneiden von Bürgerrechten ab und fordert stattdessen besser ausgestattete Behörden?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Martin Sommer (Gemeindevertreter)' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Haddad (Energieökonomin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmungs-Echo-Falle',
                  en: 'Echo-agreement trap',
                  ne: 'पछि सही थाप्ने सहभागीको जाल',
                },
                evidence: 'Wenn man Menschen ihre Mitspracherechte beschneidet, schürt das nur noch größeres Misstrauen ... Mit deutlich mehr Fachpersonal und digitalen Prüfverfahren ließen sich Anträge in acht Monaten statt in vier Jahren sauber entscheiden.',
                explain: {
                  en: 'The host asks the question and Sommer nods later, but Dr. Haddad argues against cutting citizen rights and calls for more staff and digital files in permitting agencies.',
                  ne: 'प्रस्तोताले प्रश्न मात्र सोधेकी हुन् र Sommer ले टाउको मात्र हल्लाउँछन्; नागरिक अधिकार नकाटी सरकारी कार्यालयमा दक्ष कर्मचारी र डिजिटल प्रक्रिया थप्नुपर्छ भन्ने Dr. Haddad हुन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer weist darauf hin, dass günstige Windenergie vor Ort regionale Betriebe und Arbeitsplätze sichert?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Martin Sommer (Gemeindevertreter)' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Haddad (Energieökonomin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Expertenrolle-Falle (Wirtschaftsdaten)',
                  en: 'Expected-economist swap trap',
                  ne: 'अर्थशास्त्री ठानेर झुक्किने जाल',
                },
                evidence: 'Mittelständische Betriebe auf dem Land entscheiden sich inzwischen ganz bewusst für Standorte in der Nähe von Windparks, weil sie dort langfristig günstigen grünen Strom beziehen und so regionale Arbeitsplätze sichern können.',
                explain: {
                  en: 'You might guess the energy economist, but the moderator brings up the chamber-of-commerce survey showing rural firms stay near wind parks for cheap green power and jobs.',
                  ne: 'अर्थशास्त्रीले भनिन् जस्तो लाग्न सक्छ, तर उद्योग वाणिज्य संघको सर्वेक्षण उद्धृत गर्दै सस्तो हरित बिजुलीले गाउँका कारखाना र रोजगारी जोगाउँछ भन्ने कुरा प्रस्तोता (Frau Richter) ले ल्याउँछिन्।',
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
          'Sie hören einen Vortrag des Klimaforschers und Umweltökonomen Prof. Dr. Thomas Weber über persönliche CO2-Bilanzen und wirksamen Klimaschutz im Alltag. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Prof. Dr. Weber seinen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer internationalen Luftfahrtmesse.' },
            { key: 'b', label: 'b', text: 'Bei einer Elternversammlung einer Grundschule.' },
            { key: 'c', label: 'c', text: 'Auf einer Fachtagung für nachhaltige Stadtentwicklung.' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Weber',
                gender: 'male',
                de: 'Sehr geehrte Damen und Herren, vielen Dank für die Einladung zu dieser Fachtagung für nachhaltige Stadtentwicklung. Zu Beginn meines Vortrags möchte ich ein verbreitetes Missverständnis ausräumen: Die berühmte Idee des persönlichen CO2-Fußabdrucks stammt ursprünglich weder von Umweltverbänden noch aus einem Hochschulinstitut – sie wurde vor zwanzig Jahren maßgeblich durch die Werbekampagne eines großen Mineralölkonzerns populär gemacht, um die Verantwortung geschickt auf einzelne Verbraucher abzuwälzen.',
                marks: [
                  ['Fachtagung für nachhaltige Stadtentwicklung', 'clue'],
                  ['stammt ursprünglich weder von Umweltverbänden noch aus einem Hochschulinstitut', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Weber',
                gender: 'male',
                de: 'Gleichwohl lohnt sich ein nüchterner Blick auf unsere persönlichen Emissionen. Viele Menschen verstricken sich im Alltag in winzige Detailfragen wie Papier- statt Plastiktüten oder das Ausstecken des Handyladegeräts, obwohl diese Gesten rechnerisch kaum ins Gewicht fallen. Unsere Daten belegen hingegen klar: Über siebzig Prozent der Klimawirkung eines privaten Haushalts entstehen in nur drei großen Bereichen – nämlich beim Heizen der Wohnung, bei Auto- und Flugreisen sowie bei der Ernährung.',
                marks: [
                  ['winzige Detailfragen wie Papier- statt Plastiktüten', 'trap'],
                  ['Über siebzig Prozent der Klimawirkung eines privaten Haushalts entstehen in nur drei großen Bereichen – nämlich beim Heizen der Wohnung, bei Auto- und Flugreisen sowie bei der Ernährung', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Weber',
                gender: 'male',
                de: 'Ein zweites Phänomen, das in der Klimaforschung häufig unterschätzt wird, ist der sogenannte Rebound-Effekt. Er beschreibt die unangenehme Beobachtung, dass technische Fortschritte in der Praxis selten ihre volle theoretische Einsparung erreichen: Wer ein sparsameres Auto kauft, fährt oft längere Strecken, und wer nach einer Dämmung Heizkosten spart, dreht das Wohnzimmer zwei Grad wärmer oder gönnt sich vom gesparten Geld einen zusätzlichen Wochenendflug.',
                marks: [
                  ['dass technische Fortschritte in der Praxis selten ihre volle theoretische Einsparung erreichen', 'clue'],
                  ['fährt oft längere Strecken, und wer nach einer Dämmung Heizkosten spart, dreht das Wohnzimmer zwei Grad wärmer oder gönnt sich vom gesparten Geld einen zusätzlichen Wochenendflug', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Weber',
                gender: 'male',
                de: 'Ähnlich nüchtern fällt mein Urteil über freiwillige Kompensationszahlungen beim Buchen von Flugtickets aus. Zwar ist der Wunsch nachvollziehbar, verursachte Emissionen über Baumpflanzprojekte auszugleichen. Unabhängige Prüfungen haben jedoch wiederholt gezeigt, dass zahlreiche besonders billige Zertifikate den tatsächlichen Klimanutzen stark überschätzen. Der goldene Grundsatz bleibt daher unverändert: Vermeiden kommt immer vor dem Ausgleichen.',
                marks: [
                  ['ist der Wunsch nachvollziehbar', 'trap'],
                  ['dass zahlreiche besonders billige Zertifikate den tatsächlichen Klimanutzen stark überschätzen. Der goldene Grundsatz bleibt daher unverändert: Vermeiden kommt immer vor dem Ausgleichen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Weber',
                gender: 'male',
                de: 'Wie lässt sich das Bewusstsein nun wirksam in echtes Handeln übersetzen? Eine hochinteressante Schweizer Feldstudie aus dem Jahr zweitausendvierundzwanzig begleitete zwölfhundert Freiwillige ein ganzes Jahr lang mit einer App für ein persönliches CO2-Budget. Zwar wussten sowohl die Kontrollgruppe als auch die App-Nutzer recht genau, welche Tätigkeiten besonders klimaschädlich sind. Eine spürbare, messbare Senkung des Ausstoßes gelang jedoch vor allem jener Gruppe, die neben klaren Monatsrückmeldungen auch konkrete lokale Alternativen erhielt – etwa direkte Nachtzugverbindungen oder Carsharing-Stationen im eigenen Viertel.',
                marks: [
                  ['wussten sowohl die Kontrollgruppe als auch die App-Nutzer recht genau', 'trap'],
                  ['gelang jedoch vor allem jener Gruppe, die neben klaren Monatsrückmeldungen auch konkrete lokale Alternativen erhielt', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Weber',
                gender: 'male',
                de: 'Genau hier liegt der häufigste Fehler in der aktuellen Politik. Viele Städte und Regierungen appellieren immer wieder moralisch an das schlechte Gewissen der Bürgerinnen und Bürger, während gleichzeitig sichere Radwege unfertig bleiben, Bahnpreise steigen und in den Vororten abends kaum noch Busse verkehren. Moralische Appelle ohne verlässliche, bezahlbare Infrastruktur führen auf Dauer nur zu Frust und Ablehnung.',
                marks: [
                  ['appellieren immer wieder moralisch an das schlechte Gewissen der Bürgerinnen und Bürger, während gleichzeitig sichere Radwege unfertig bleiben, Bahnpreise steigen und in den Vororten abends kaum noch Busse verkehren', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Weber',
                gender: 'male',
                de: 'In der Fachwelt wird deshalb seit einigen Jahren ernsthaft über handelbare persönliche CO2-Budgets diskutiert. Kritiker warnen verständlicherweise vor bürokratischem Aufwand und Datenschutzproblemen. Verhaltensökonomen verweisen jedoch auf einen bemerkenswerten sozialen Vorteil dieses Modells: Haushalte mit geringerem Einkommen, die selten fliegen und sparsam leben, könnten ihre nicht verbrauchten Anteile weiterverkaufen und würden finanziell profitieren, statt unter pauschalen Umweltsteuern zu leiden.',
                marks: [
                  ['warnen verständlicherweise vor bürokratischem Aufwand und Datenschutzproblemen', 'trap'],
                  ['Haushalte mit geringerem Einkommen, die selten fliegen und sparsam leben, könnten ihre nicht verbrauchten Anteile weiterverkaufen und würden finanziell profitieren', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Weber',
                gender: 'male',
                de: 'Was empfehle ich nun ganz konkret Menschen, die morgen anfangen möchten, ohne im Alltag auszubrennen? Versuchen Sie nicht, über Nacht in zwanzig Lebensbereichen gleichzeitig perfekt zu werden. Wählen Sie stattdessen pro Jahr eine einzige große, dauerhafte Weichenstellung: etwa den Wechsel zu einem zertifizierten Ökostrom-Anbieter, die richtige Einstellung der Heizungspumpe oder den bewussten Ersatz einer jährlichen Flugreise durch den Zug.',
                marks: [
                  ['Versuchen Sie nicht, über Nacht in zwanzig Lebensbereichen gleichzeitig perfekt zu werden', 'trap'],
                  ['Wählen Sie stattdessen pro Jahr eine einzige große, dauerhafte Weichenstellung', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Weber',
                gender: 'male',
                de: 'Lassen Sie mich zum Schluss betonen: Persönliche Verantwortung und politische Gesetze gegeneinander auszuspielen, führt in eine Sackgasse. Privates Handeln sendet wichtige Signale an Märkte und schafft neue soziale Normen, während klare gesetzliche Rahmenbedingungen und mutige Investitionen klimafreundliches Verhalten überhaupt erst zur einfachen Normalität machen. Beides muss Hand in Hand greifen. Ich danke Ihnen für Ihre Aufmerksamkeit.',
                marks: [
                  ['Persönliche Verantwortung und politische Gesetze gegeneinander auszuspielen, führt in eine Sackgasse', 'clue'],
                  ['Beides muss Hand in Hand greifen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Worauf weist Prof. Dr. Weber zu Beginn über die privaten Haushaltsemissionen hin?',
                options: [
                  { key: 'a', label: 'a', text: 'Drei große Bereiche wie Wohnen, Mobilität und Ernährung machen den Großteil aus.' },
                  { key: 'b', label: 'b', text: 'Vor allem kleine Gewohnheiten wie Papiertüten bringen die größte Einsparung.' },
                  { key: 'c', label: 'c', text: 'Umweltverbände haben das Konzept des Fußabdrucks ursprünglich erfunden.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Großhebel-vs.-Detail-Falle',
                  en: 'Big-levers vs. tiny-details trap',
                  ne: 'ठूलो असर र सानो बानी छुट्याउने जाल',
                },
                evidence: 'Über siebzig Prozent der Klimawirkung eines privaten Haushalts entstehen in nur drei großen Bereichen – nämlich beim Heizen der Wohnung, bei Auto- und Flugreisen sowie bei der Ernährung.',
                explain: {
                  en: 'Paper bags and unplugging chargers barely matter, and an oil firm popularized the footprint. Over 70% of household emissions come from heating, mobility, and food.',
                  ne: 'कागजको झोला र चार्जर निकाल्ने कामले खासै फरक पार्दैन। घरायसी उत्सर्जनको ७०% भन्दा बढी हिस्सा त हिटिङ, यात्रा र खानपान गरी तीन ठूला क्षेत्रबाट आउँछ।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Was beschreibt der sogenannte Rebound-Effekt laut dem Vortrag?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass moderne Heizungen und Autos im Winter häufiger ausfallen.' },
                  { key: 'b', label: 'b', text: 'Dass technische Verbesserungen ihren vollen Spareffekt stets zuverlässig erreichen.' },
                  { key: 'c', label: 'c', text: 'Dass technische Effizienzgewinne oft durch häufigere Nutzung oder Mehrkonsum schrumpfen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Fachbegriff-Definition',
                  en: 'Term-paraphrase match',
                  ne: 'प्राविधिक शब्दको अर्थ चिन्ने प्रश्न',
                },
                evidence: 'dass technische Fortschritte in der Praxis selten ihre volle theoretische Einsparung erreichen: Wer ein sparsameres Auto kauft, fährt oft längere Strecken, und wer nach einer Dämmung Heizkosten spart, dreht das Wohnzimmer zwei Grad wärmer',
                explain: {
                  en: 'The rebound effect means theoretical efficiency gains shrink in practice because people drive further, heat warmer, or spend savings on extra flights.',
                  ne: 'रिबाउन्ड इफेक्टको अर्थ प्रविधिले ऊर्जा बचाए पनि मान्छेले गाडी धेरै चलाएर, कोठा झन् तातो पारेर वा बचेको पैसाले घुम्न उडेर त्यो बचत फेरि खाइदिनु हो।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Wie bewertet Prof. Dr. Weber freiwillige Kompensationszahlungen für Flüge?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie machen das Einsparen von Flugreisen künftig weitgehend überflüssig.' },
                  { key: 'b', label: 'b', text: 'Sie ersetzen das Vermeiden nicht, da günstige Projekte ihren Nutzen oft überschätzen.' },
                  { key: 'c', label: 'c', text: 'Sie sind aus Sicht der Forschung grundsätzlich betrügerisch und nutzlos.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zwar-jedoch-Abwägung',
                  en: 'Nuanced-critique check',
                  ne: 'सन्तुलित आलोचना चिन्ने प्रश्न',
                },
                evidence: 'dass zahlreiche besonders billige Zertifikate den tatsächlichen Klimanutzen stark überschätzen. Der goldene Grundsatz bleibt daher unverändert: Vermeiden kommt immer vor dem Ausgleichen.',
                explain: {
                  en: 'He understands the good intention, avoids calling all projects fraudulent, and stresses that cheap certificates overestimate impact so avoiding emissions must come first.',
                  ne: 'उनले नियत ठीकै भए पनि सस्ता सर्टिफिकेटले वास्तविक फाइदा बढाएर देखाउने हुनाले क्षतिपूर्ति तिर्नुभन्दा उत्सर्जन घटाउनु नै मुख्य नियम भएको बताउँछन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Was war das zentrale Ergebnis der Schweizer Feldstudie von 2024?',
                options: [
                  { key: 'a', label: 'a', text: 'Allein das Installieren einer App halbierte die Emissionen innerhalb weniger Wochen.' },
                  { key: 'b', label: 'b', text: 'Die Kontrollgruppe wusste überhaupt nicht, welche Aktivitäten viel CO2 verursachen.' },
                  { key: 'c', label: 'c', text: 'Messbare Einsparungen gelangen vor allem mit klarem Feedback plus konkreten lokalen Alternativen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Wissen-vs.-Handeln-Falle',
                  en: 'Knowledge-vs.-action trap',
                  ne: 'ज्ञान र व्यवहार बीचको जाल',
                },
                evidence: 'Eine spürbare, messbare Senkung des Ausstoßes gelang jedoch vor allem jener Gruppe, die neben klaren Monatsrückmeldungen auch konkrete lokale Alternativen erhielt',
                explain: {
                  en: 'Both groups already knew which activities emit most (ruling out b). Real cuts happened when monthly feedback was paired with concrete local options like night trains and carsharing.',
                  ne: 'कुन कामले धेरै उत्सर्जन गर्छ भन्ने कुरा दुवै समूहलाई थाहा थियो। वास्तविक कमी चाहिँ मासिक रिपोर्टसँगै नाइट ट्रेन र कारसेयरिङजस्ता स्थानीय विकल्प पाउने समूहमा देखियो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Welchen politischen Fehler kritisiert der Wissenschaftler scharf?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass moralisch appelliert wird, ohne bezahlbare und verlässliche Infrastruktur zu schaffen.' },
                  { key: 'b', label: 'b', text: 'Dass Regierungen überhaupt keine öffentlichen Klimaziele mehr nennen.' },
                  { key: 'c', label: 'c', text: 'Dass Städte zu viel Geld in abendliche Vorortbusse investieren.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-Falle (Busse & Radwege)',
                  en: 'Opposite-detail trap',
                  ne: 'उल्टो विवरणको जाल',
                },
                evidence: 'appellieren immer wieder moralisch an das schlechte Gewissen der Bürgerinnen und Bürger, während gleichzeitig sichere Radwege unfertig bleiben, Bahnpreise steigen und in den Vororten abends kaum noch Busse verkehren.',
                explain: {
                  en: 'Evening buses are scarce, not overfunded. He criticizes appealing to citizens’ guilt without delivering safe bike lanes, affordable trains, and reliable transit.',
                  ne: 'बेलुका बस कम चल्ने र रेल महँगो हुने समस्या छ। भरपर्दो साइकल लेन र सस्तो यातायात नदिई नागरिकलाई नैतिक उपदेश मात्र दिनु सरकारको गल्ती हो भन्ने उनको आलोचना छ।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Welchen sozialen Vorteil verbinden Verhaltensökonomen mit handelbaren CO2-Budgets?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie erfordern keinerlei Verwaltungsaufwand und keine digitalen Konten.' },
                  { key: 'b', label: 'b', text: 'Sparsame Haushalte mit geringerem Einkommen könnten ungenutzte Anteile gewinnbringend verkaufen.' },
                  { key: 'c', label: 'c', text: 'Sie senken die Ticketpreise für häufige Langstreckenflüge dauerhaft.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Kritik-vs.-Vorteil-Falle',
                  en: 'Objection vs. benefit trap',
                  ne: 'आलोचना र फाइदा छुट्याउने जाल',
                },
                evidence: 'Haushalte mit geringerem Einkommen, die selten fliegen und sparsam leben, könnten ihre nicht verbrauchten Anteile weiterverkaufen und würden finanziell profitieren',
                explain: {
                  en: 'Critics actually worry about bureaucracy (ruling out a); the social upside is that lower-income households who fly rarely can sell unused credits and gain financially.',
                  ne: 'प्रशासनिक झन्झट त आलोचकको चिन्ता हो। सामाजिक फाइदा चाहिँ कम उड्ने र ऊर्जा कम खर्च गर्ने कम आय भएका परिवारले बचेको कोटा बेचेर पैसा कमाउन सक्नु हो।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welche praktische Vorgehensweise rät Prof. Dr. Weber privaten Haushalten?',
                options: [
                  { key: 'a', label: 'a', text: 'Pro Jahr eine einzige größere, dauerhafte Umstellung gezielt umzusetzen.' },
                  { key: 'b', label: 'b', text: 'Sofort in zwanzig Lebensbereichen gleichzeitig strenge Regeln einzuführen.' },
                  { key: 'c', label: 'c', text: 'Auf eigene Schritte komplett zu verzichten, bis neue Gesetze gelten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Perfektionismus-Falle',
                  en: 'Rejected-perfectionism trap',
                  ne: 'तुरुन्तै पूर्णता खोज्ने जाल',
                },
                evidence: 'Versuchen Sie nicht, über Nacht in zwanzig Lebensbereichen gleichzeitig perfekt zu werden. Wählen Sie stattdessen pro Jahr eine einzige große, dauerhafte Weichenstellung',
                explain: {
                  en: 'He warns against trying to be perfect in twenty areas overnight (burnout) and recommends making one meaningful structural switch per year.',
                  ne: 'एकै रातमा २० वटा क्षेत्रमा पूर्ण बन्न खोज्दा थाकिने हुनाले वर्षमा एउटा मात्र ठूलो र दिगो परिवर्तन रोज्न उनले सुझाएका छन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Was ist die zentrale Schlussfolgerung am Ende des Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Verbindliche Gesetze machen privates Engagement vollkommen überflüssig.' },
                  { key: 'b', label: 'b', text: 'Klimaschutz gelingt ausschließlich durch freiwilligen Konsumverzicht Einzelner.' },
                  { key: 'c', label: 'c', text: 'Persönliches Handeln und klare politische Rahmenbedingungen ergänzen einander.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Entweder-oder-Falle',
                  en: 'False-either-or trap',
                  ne: 'अतिवादी एकतर्फी निष्कर्षको जाल',
                },
                evidence: 'Persönliche Verantwortung und politische Gesetze gegeneinander auszuspielen, führt in eine Sackgasse. ... Beides muss Hand in Hand greifen.',
                explain: {
                  en: 'He rejects pitting individual choices against laws as a dead end; personal demand and smart political rules must work hand in hand.',
                  ne: 'व्यक्तिगत प्रयास र सरकारी कानुनलाई एक-अर्काको विरुद्ध राख्नु गलत बाटो हो; दुवै हातमा हात मिलाएर अघि बढ्नुपर्छ भन्ने उनको मुख्य निष्कर्ष हो।',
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
          'Sie lesen in einem Energie-Blog vier Beiträge zum Thema „Lohnen sich Balkonkraftwerke für Mieterinnen und Mieter wirklich?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person hat sich die Anschaffungskosten der Solaranlage mit Mitbewohnerinnen geteilt?',
          options: [
            { key: 'a', label: 'a', text: 'Stefan' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Sabine Mertens' },
            { key: 'd', label: 'd', text: 'Farid' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Balkonkraftwerke & eigener Solarstrom',
            cards: [
              {
                key: 'a',
                title: 'Stefan (34, Elektrotechniker und Mieter im dritten Stock)',
                meta: 'Energieforum · vor 4 Stunden',
                de: 'Seit fast zwei Jahren speist mein Balkonkraftwerk mit achthundert Watt zuverlässig Strom in meine Zweizimmerwohnung ein und drückt meine jährliche Stromrechnung um rund einhundertneunzig Euro. Als Fachmann ärgere ich mich allerdings über viele extrem billige Montagesets aus dem Internet: Bei heftigen Herbstböen im dritten Stock genügen dünne Metallhaken einfach nicht, da braucht es geprüfte, sturmsichere Halterungen. Über einen kleinen Batteriespeicher für den Balkon habe ich zwar nachgedacht, verzichte aber vorerst darauf, weil sich die hohen Anschaffungskosten in einem Einpersonenhaushalt erst nach über acht Jahren rechnen würden.',
                marks: [
                  ['drückt meine jährliche Stromrechnung um rund einhundertneunzig Euro', 'clue'],
                  ['über viele extrem billige Montagesets aus dem Internet: Bei heftigen Herbstböen im dritten Stock genügen dünne Metallhaken einfach nicht', 'answer'],
                  ['verzichte aber vorerst darauf, weil sich die hohen Anschaffungskosten in einem Einpersonenhaushalt erst nach über acht Jahren rechnen würden', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (26, Masterstudentin der Umwelttechnik)',
                meta: 'Energieforum · gestern',
                de: 'Erst als die gesetzliche Reform von 2024 den Anspruch auf Balkonkraftwerke im Mietrecht deutlich vereinfacht hat, haben wir uns in unserer Dreier-WG in Freiburg ernsthaft getraut und die vierhundertfünfzig Euro Anschaffungskosten durch drei geteilt. Der größte Ärger war anfangs die übervorsichtige Hausverwaltung, die drei Monate lang grundlos ein teures statisches Fachgutachten forderte, bevor sie schließlich einlenkte. Seitdem die Module am Südbalkon hängen, hat sich unser ganzer Tagesrhythmus positiv verändert: Wir starten Spülmaschine und Waschmaschine jetzt bewusst in den sonnigen Mittagsstunden und laden unsere Laptops genau dann, wenn der eigene Strom vom Geländer kommt.',
                marks: [
                  ['Erst als die gesetzliche Reform von 2024 den Anspruch auf Balkonkraftwerke im Mietrecht deutlich vereinfacht hat', 'answer'],
                  ['die vierhundertfünfzig Euro Anschaffungskosten durch drei geteilt', 'clue'],
                  ['die übervorsichtige Hausverwaltung, die drei Monate lang grundlos ein teures statisches Fachgutachten forderte', 'answer'],
                  ['hat sich unser ganzer Tagesrhythmus positiv verändert: Wir starten Spülmaschine und Waschmaschine jetzt bewusst in den sonnigen Mittagsstunden', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Sabine Mertens (59, Hausverwalterin in Köln)',
                meta: 'Energieforum · vor 2 Tagen',
                de: 'Viele Mieter unterstellen meiner Branche pauschal Blockadehaltung, dabei begrüße ich persönlich den Ausbau sauberer Energie ausdrücklich. In zwölf verwalteten Altbauten bekomme ich jedoch jede Woche Anfragen, und die Risiken sind real: Wenn Laien ohne Absprache Löcher in frisch gedämmte Außenwände bohren oder schwere Glasmodule locker über einem Gehweg befestigen, entstehen schnell teure Feuchtigkeitsschäden und ernsthafte Gefahren für Passanten. Statt Dutzender zusammengewürfelter Einzelmodule wünsche ich mir klare Hausstandards und mehr staatliche Förderung für gemeinschaftliche Mieterstrom-Dachanlagen, von denen alle Wohnungen im Haus gleichmäßig profitieren.',
                marks: [
                  ['begrüße ich persönlich den Ausbau sauberer Energie ausdrücklich', 'trap'],
                  ['Löcher in frisch gedämmte Außenwände bohren oder schwere Glasmodule locker über einem Gehweg befestigen, entstehen schnell teure Feuchtigkeitsschäden und ernsthafte Gefahren für Passanten', 'answer'],
                  ['mehr staatliche Förderung für gemeinschaftliche Mieterstrom-Dachanlagen, von denen alle Wohnungen im Haus gleichmäßig profitieren', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Farid (41, Schichtarbeiter in der Logistik)',
                meta: 'Energieforum · vor 5 Tagen',
                de: 'Im letzten Frühjahr war ich voller Begeisterung und habe mir sofort eine Stecker-Solaranlage an mein Ostgeländer geschraubt, obwohl eine große Eiche ab elf Uhr Schatten wirft. Ehrlich gesagt habe ich einen Punkt völlig unterschätzt: Da ich im Schichtdienst arbeite und tagsüber häufig gar nicht in der Wohnung bin, verbrauche ich während der sonnigsten Stunden kaum Strom – mehr als die Hälfte meiner Erzeugung fließt daher unvergütet ins allgemeine Netz ab. Trotzdem bereue ich den Kauf nicht: Sobald die Preise im Herbst weiter sinken, möchte ich einen kompakten Minispeicher ergänzen, um abends meinen eigenen Sonnenstrom für Küche und Fernseher zu nutzen.',
                marks: [
                  ['eine große Eiche ab elf Uhr Schatten wirft', 'clue'],
                  ['Da ich im Schichtdienst arbeite und tagsüber häufig gar nicht in der Wohnung bin', 'clue'],
                  ['mehr als die Hälfte meiner Erzeugung fließt daher unvergütet ins allgemeine Netz ab', 'answer'],
                  ['möchte ich einen kompakten Minispeicher ergänzen, um abends meinen eigenen Sonnenstrom für Küche und Fernseher zu nutzen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer befürchtet Schäden an gedämmten Hauswänden und Sicherheitsgefahren durch unfachmännische Eigenmontage?',
            options: [
              { key: 'a', label: 'a', text: 'Stefan' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Mertens' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Montage-Stichwort-Falle (a vs. c)',
              en: 'Mounting-keyword split (a vs. c)',
              ne: 'जडान शब्द दुई ठाउँमा आउने जाल (a र c)',
            },
            evidence: 'Wenn Laien ohne Absprache Löcher in frisch gedämmte Außenwände bohren oder schwere Glasmodule locker über einem Gehweg befestigen, entstehen schnell teure Feuchtigkeitsschäden und ernsthafte Gefahren für Passanten.',
            explain: {
              en: 'Stefan criticizes cheap hooks from online shops, whereas property manager Sabine Mertens (c) specifically warns about drilling into insulated facades and endangering passersby.',
              ne: 'Stefan ले सस्ता हुकको मात्र आलोचना गर्छन्, तर इन्सुलेटेड भित्तामा प्वाल पार्दा ओसिलोपन बिग्रने र बटुवालाई खतरा हुने चिन्ता घर व्यवस्थापक Sabine Mertens (c) को हो।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer räumt ein, dass ein Großteil des selbst erzeugten Stroms wegen der Arbeitszeiten ungenutzt ins Netz geht?',
            options: [
              { key: 'a', label: 'a', text: 'Stefan' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Mertens' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Uhrzeit-vs.-Schichtdienst-Check',
              en: 'Midday-presence contrast check',
              ne: 'दिउँसोको उपस्थिति तुलना जाँच',
            },
            evidence: 'Da ich im Schichtdienst arbeite und tagsüber häufig gar nicht in der Wohnung bin, verbrauche ich während der sonnigsten Stunden kaum Strom – mehr als die Hälfte meiner Erzeugung fließt daher unvergütet ins allgemeine Netz ab.',
            explain: {
              en: 'Farid (d) works shifts and is often away during peak sun, so over half of his solar power flows unused into the public grid without payment.',
              ne: 'शिफ्टमा काम गर्ने भएकोले घाम लाग्ने बेला घरमा नहुने र आधाभन्दा धेरै बिजुली सित्तैमा ग्रिडमा बगेर जाने कुरा Farid (d) ले स्वीकारेका छन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer ärgerte sich monatelang über eine unnötige Forderung der Hausverwaltung nach einem teuren Gutachten?',
            options: [
              { key: 'a', label: 'a', text: 'Stefan' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Mertens' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Hausverwaltung-Stichwort-Falle (b vs. c)',
              en: 'Property-manager keyword trap (b vs. c)',
              ne: '“Hausverwaltung” शब्दको जाल (b र c)',
            },
            evidence: 'Der größte Ärger war anfangs die übervorsichtige Hausverwaltung, die drei Monate lang grundlos ein teures statisches Fachgutachten forderte, bevor sie schließlich einlenkte.',
            explain: {
              en: 'Sabine Mertens works as a property manager, while Lakshmi Shrestha (b) recounts fighting her overcautious property manager for three months over an unnecessary structural report.',
              ne: 'Sabine Mertens आफैँ घर व्यवस्थापक हुन्; अनावश्यक महँगो प्राविधिक रिपोर्ट मागेकोमा तीन महिनासम्म घर व्यवस्थापनसँग हैरान हुने लक्ष्मी श्रेष्ठ (b) हुन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer beanstandet die mangelnde Windfestigkeit günstiger Befestigungssets aus dem Onlinehandel?',
            options: [
              { key: 'a', label: 'a', text: 'Stefan' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Mertens' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Fachkritik-Genauigkeit',
              en: 'Hardware-critique match',
              ne: 'सामानको गुणस्तर आलोचना पहिचान',
            },
            evidence: 'Als Fachmann ärgere ich mich allerdings über viele extrem billige Montagesets aus dem Internet: Bei heftigen Herbstböen im dritten Stock genügen dünne Metallhaken einfach nicht',
            explain: {
              en: 'Electrical engineer Stefan (a) specifically criticizes flimsy metal hooks in cheap online mounting kits during strong autumn gusts on the third floor.',
              ne: 'तेस्रो तलाको कडा हावाहुरीमा अनलाइनबाट किनिएका सस्ता पातला हुकले नधान्ने प्राविधिक गुनासो Stefan (a) को हो।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer bevorzugt gemeinsame Solaranlagen auf dem Hausdach gegenüber vielen einzelnen Balkonmodulen?',
            options: [
              { key: 'a', label: 'a', text: 'Stefan' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Mertens' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Alternativvorschlag-Erkennung',
              en: 'Preferred-alternative check',
              ne: 'वैकल्पिक प्रस्ताव पहिचान',
            },
            evidence: 'Statt Dutzender zusammengewürfelter Einzelmodule wünsche ich mir klare Hausstandards und mehr staatliche Förderung für gemeinschaftliche Mieterstrom-Dachanlagen, von denen alle Wohnungen im Haus gleichmäßig profitieren.',
            explain: {
              en: 'Sabine Mertens (c) favors shared rooftop tenant-electricity systems benefiting every flat equally instead of dozens of mismatched individual balcony panels.',
              ne: 'छुट्टाछुट्टै बाल्कोनी प्यानलको सट्टा पूरै घरका सबै कोठाले फाइदा पाउने साझा छतको सोलार प्रणाली (Mieterstrom) रोज्ने Sabine Mertens (c) हुन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer beschreibt, wie die eigene Solaranlage die täglichen Verbrauchsgewohnheiten im Haushalt verändert hat?',
            options: [
              { key: 'a', label: 'a', text: 'Stefan' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Mertens' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Verhaltensänderung-Suche',
              en: 'Habit-shift recognition',
              ne: 'दैनिक बानी परिवर्तन पहिचान',
            },
            evidence: 'Seitdem die Module am Südbalkon hängen, hat sich unser ganzer Tagesrhythmus positiv verändert: Wir starten Spülmaschine und Waschmaschine jetzt bewusst in den sonnigen Mittagsstunden und laden unsere Laptops genau dann',
            explain: {
              en: 'Lakshmi Shrestha (b) explains how her WG shifted its daily rhythm to run appliances and charge laptops right during sunny midday hours.',
              ne: 'सोलार राखेपछि दिउँसो घाम लाग्दा मात्र वासिङ मेसिन चलाउने र ल्यापटप चार्ज गर्ने नयाँ दैनिक बानी बसेको अनुभव लक्ष्मी श्रेष्ठ (b) को हो।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer verzichtet vorläufig auf einen Batteriespeicher, weil sich die Investition allein noch nicht lohnt?',
            options: [
              { key: 'a', label: 'a', text: 'Stefan' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Mertens' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Speicher-Stichwort-Falle (a vs. d)',
              en: 'Battery-keyword split (a vs. d)',
              ne: 'ब्याट्री शब्द दुई ठाउँमा आउने जाल (a र d)',
            },
            evidence: 'Über einen kleinen Batteriespeicher für den Balkon habe ich zwar nachgedacht, verzichte aber vorerst darauf, weil sich die hohen Anschaffungskosten in einem Einpersonenhaushalt erst nach über acht Jahren rechnen würden.',
            explain: {
              en: 'Both Stefan and Farid mention batteries: Farid plans to buy one soon, whereas Stefan (a) holds off because payback takes over eight years for a single-person flat.',
              ne: 'Farid ब्याट्री किन्ने योजनामा छन्, तर एक्लै बस्ने घरमा लगानी उठ्न ८ वर्षभन्दा धेरै लाग्ने भएकाले अहिले नकिन्ने निर्णय गर्ने Stefan (a) हुन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer will den geringen Eigenverbrauch tagsüber bald mit einem kleinen Stromspeicher ausgleichen?',
            options: [
              { key: 'a', label: 'a', text: 'Stefan' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Mertens' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Zukunftsplan-vs.-Verzicht-Falle (d vs. a)',
              en: 'Planned-purchase vs. refusal trap',
              ne: 'किन्ने योजना र नकिन्ने निर्णय छुट्याउने जाल',
            },
            evidence: 'Sobald die Preise im Herbst weiter sinken, möchte ich einen kompakten Minispeicher ergänzen, um abends meinen eigenen Sonnenstrom für Küche und Fernseher zu nutzen.',
            explain: {
              en: 'Unlike Stefan who declines a battery for now, Farid (d) plans to add a compact mini-battery in autumn so he can use his daytime solar electricity at night.',
              ne: 'दिउँसो काममा हुने हुँदा बचेको सौर्य ऊर्जा बेलुका भान्सा र टिभीमा चलाउन शरद ऋतुमा सानो ब्याट्री थप्ने योजना Farid (d) को हो।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Für wen war die gesetzliche Vereinfachung im Jahr 2024 der entscheidende Auslöser für den Kauf?',
            options: [
              { key: 'a', label: 'a', text: 'Stefan' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Sabine Mertens' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zeitangabe-Prüfung (2024)',
              en: 'Timeline-trigger check',
              ne: 'कानुनी परिवर्तनको वर्ष जाँच',
            },
            evidence: 'Erst als die gesetzliche Reform von 2024 den Anspruch auf Balkonkraftwerke im Mietrecht deutlich vereinfacht hat, haben wir uns in unserer Dreier-WG in Freiburg ernsthaft getraut',
            explain: {
              en: 'Lakshmi Shrestha (b) states that the 2024 tenancy-law simplification was what finally gave her shared flat the confidence to buy the kit.',
              ne: '२०२४ को भाडा कानुनको सरलीकरणले नै बल्ल सोलार किन्ने आँट आएको कुरा लक्ष्मी श्रेष्ठ (b) ले सुरुमै लेखेकी छन्।',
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
          'Sie lesen in einer Wirtschafts- und Technikzeitschrift einen Artikel über Wärmepumpen in älteren Wohnhäusern. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Jahrelang hielt sich in Deutschland die Überzeugung, moderne Wärmepumpen funktionierten ausschließlich in nagelneuen Energiesparhäusern.“ → eröffnet den Kontrast „Neuere Feldstudien widerlegen …“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Wärme aus der Erde und der Luft: Wie die Wärmepumpe den Altbau erobert',
            subhead: 'Lange galt die moderne Heiztechnik als Lösung ausschließlich für Neubauten – inzwischen beweisen Praxisprojekte aus ganz Deutschland das Gegenteil',
            paragraphs: [
              {
                de: 'Jahrelang hielt sich in Deutschland die Überzeugung, moderne Wärmepumpen funktionierten ausschließlich in nagelneuen Energiesparhäusern. Neuere Feldstudien aus hunderten Bestandsgebäuden der Fünfziger- bis Siebzigerjahre widerlegen dieses starre Vorurteil jedoch überzeugend. [10] Gerade Eigentümerinnen und Eigentümer älterer Reihenhäuser entdecken deshalb eine alltagstaugliche Alternative zur veralteten Öl- oder Gasheizung.',
                marks: [
                  ['widerlegen dieses starre Vorurteil jedoch überzeugend', 'clue'],
                  ['Eigentümerinnen und Eigentümer älterer Reihenhäuser entdecken deshalb', 'clue'],
                ],
              },
              {
                de: 'Das technische Prinzip hinter diesem Erfolg ist verblüffend schlicht und seit Jahrzehnten in jedem Kühlschrank erprobt – nur genau umgekehrt. Anstatt teuren Brennstoff zu verbrennen, entzieht die Anlage der Außenluft, dem Erdreich oder dem Grundwasser kostenlose Umweltwärme und hebt deren Temperatur mithilfe eines Kompressors an. [11] Genau dieser Vervielfachungseffekt erklärt, warum die Anlage selbst an frostigen Wintertagen deutlich weniger Primärenergie verbraucht als ein klassischer Heizkessel.',
                marks: [
                  ['hebt deren Temperatur mithilfe eines Kompressors an', 'clue'],
                  ['Genau dieser Vervielfachungseffekt erklärt', 'answer'],
                ],
              },
              {
                de: 'Trotz dieser günstigen Bilanz schrecken viele Altbaubesitzer zunächst vor der Umstellung zurück, weil sie enorme Umbaukosten befürchten. Vor ihrem inneren Auge sehen sie aufgerissene Parkettböden, wochenlangen Baustellenstaub und eine dicke Dämmschicht über der gesamten historischen Fassade. [12] Stattdessen reichen in zahlreichen Bestandsbauten die Dämmung der obersten Geschossdecke, frische Fensterdichtungen und der gezielte Tausch einzelner zu kleiner Heizkörper völlig aus.',
                marks: [
                  ['eine dicke Dämmschicht über der gesamten historischen Fassade', 'clue'],
                  ['Stattdessen reichen in zahlreichen Bestandsbauten', 'answer'],
                ],
              },
              {
                de: 'Ein weiteres häufiges Streitthema in dicht bebauten Wohngebieten betrifft die Lautstärke der Anlagen im Garten. Tatsächlich brummten frühe Generationen von Luftwärmepumpen vor zehn Jahren nachts mitunter spürbar und sorgten am Gartenzaun für Ärger zwischen Nachbarn. [13] Wer das Außengerät zusätzlich klug abseits von Schlafzimmerfenstern aufstellt und auf schwingungsdämpfende Sockel achtet, hält die strengen gesetzlichen Nachtgrenzwerte heute mühelos ein.',
                marks: [
                  ['brummten frühe Generationen von Luftwärmepumpen vor zehn Jahren nachts mitunter spürbar', 'clue'],
                  ['hält die strengen gesetzlichen Nachtgrenzwerte heute mühelos ein', 'clue'],
                ],
              },
              {
                de: 'Die wohl größte reale Hürde bleibt allerdings die Finanzierung beim Kauf. Samt Ausbau des alten Heizkessels und fachgerechter Anpassung der Rohre schlägt ein Umstieg vor Abzug von Hilfen rasch mit zwanzig- bis dreißigtausend Euro zu Buche, was Rentner und junge Familien verständlicherweise zögern lässt. [14] Zusätzlich bieten immer mehr Stadtwerke zinsgünstige Mietmodelle an, bei denen Wartung und Reparaturen bereits im monatlichen Grundpreis enthalten sind.',
                marks: [
                  ['was Rentner und junge Familien verständlicherweise zögern lässt', 'clue'],
                  ['Zusätzlich bieten immer mehr Stadtwerke zinsgünstige Mietmodelle an', 'answer'],
                ],
              },
              {
                de: 'Für das Tempo der Wärmewende ist deshalb nicht länger die physikalische Machbarkeit entscheidend, sondern die Verbindung aus genügend geschulten Handwerksbetrieben und kluger Einbindung ins Stromnetz. Moderne Anlagen müssen längst nicht mehr rund um die Uhr gleichmäßig laufen, sondern reagieren flexibel auf schwankende Einspeisungen aus Wind und Sonne. [15] So verwandelt sich die einstige Nischentechnik Schritt für Schritt in das tragende Fundament einer bezahlbaren und unabhängigen Wärmeversorgung.',
                marks: [
                  ['reagieren flexibel auf schwankende Einspeisungen aus Wind und Sonne', 'clue'],
                  ['in das tragende Fundament einer bezahlbaren und unabhängigen Wärmeversorgung', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Aus einer einzigen Kilowattstunde Strom erzeugt ein gut eingestelltes Gerät im Jahresmittel drei bis vier Kilowattstunden nutzbare Raumwärme.',
              },
              {
                key: 'b',
                de: 'Moderne Ventilatoren und gekapselte Kompressoren arbeiten heute allerdings kaum lauter als ein ruhiger Kühlschrank oder leichter Regen.',
              },
              {
                key: 'c',
                de: 'Bereits im neunzehnten Jahrhundert wurden in vielen europäischen Großstädten erste zentrale Kohlenöfen für herrschaftliche Mietshäuser entwickelt.',
              },
              {
                key: 'd',
                de: 'Entscheidend dafür ist weniger das Baujahr eines Gebäudes als vielmehr eine sorgfältig geplante Anpassung der Heizflächen.',
              },
              {
                key: 'e',
                de: 'Dennoch warnen Verbraucherschützer regelmäßig davor, dass alte Gefriertruhen im Keller oft deutlich mehr Strom verbrauchen als gedacht.',
              },
              {
                key: 'f',
                de: 'Staatliche Zuschüsse, die besonders Haushalte mit niedrigerem Einkommen gezielt entlasten, federn diese Anfangsinvestition inzwischen spürbar ab.',
              },
              {
                key: 'g',
                de: 'In den meisten Fällen ist eine solch kostspielige Rundumsanierung jedoch gar nicht notwendig, um wirtschaftliche Betriebskosten zu erreichen.',
              },
              {
                key: 'h',
                de: 'Wenn intelligente Steuerungen die Warmwasserspeicher gezielt in sonnigen oder windreichen Stunden aufheizen, entlasten sie zugleich das gesamte Stromnetz.',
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
              de: 'Referenz-Brücke („Entscheidend dafür“)',
              en: 'Reference-bridge check (“dafür”)',
              ne: 'वाक्य-जडान संकेत (“dafür”) जाँच',
            },
            evidence: 'Bestandsgebäuden der Fünfziger- bis Siebzigerjahre widerlegen dieses starre Vorurteil jedoch überzeugend. [10] Gerade Eigentümerinnen und Eigentümer älterer Reihenhäuser entdecken deshalb',
            explain: {
              en: 'Sentence d explains why building age (1950s–1970s) matters less than matching the radiator surfaces, leading straight into “deshalb” for owners of older row houses.',
              ne: 'वाक्य d ले घर बनेको वर्षभन्दा रेडिएटरको सही समायोजन मुख्य कुरा भएको प्रस्ट पार्छ, जसले लगत्तैको “deshalb” (पुराना घरधनीका लागि विकल्प) सँग ठ्याक्कै जोड्छ।',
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
              de: 'Begriffs-Anker („dieser Vervielfachungseffekt“)',
              en: 'Concept-anchor lock (“multiplication effect”)',
              ne: 'मुख्य शब्द (“Vervielfachungseffekt”) मिलान',
            },
            evidence: 'hebt deren Temperatur mithilfe eines Kompressors an. [11] Genau dieser Vervielfachungseffekt erklärt',
            explain: {
              en: 'Sentence a gives the 1 kWh → 3–4 kWh heat ratio, which is the exact multiplication effect (“Genau dieser Vervielfachungseffekt”) referenced right after gap [11].',
              ne: 'वाक्य a मा १ युनिट बिजुलीबाट ३–४ युनिट ताप बन्ने कुरा छ, जुन लगत्तै आउने “Genau dieser Vervielfachungseffekt” (गुणन प्रभाव) को ठ्याक्कै आधार हो।',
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
              de: 'Kontrast-Kette („eine solch … jedoch gar nicht → Stattdessen“)',
              en: 'Contrast-chain lock (“however not needed → Instead”)',
              ne: 'विपरीत संयोजक शृंखला (“jedoch → Stattdessen”)',
            },
            evidence: 'eine dicke Dämmschicht über der gesamten historischen Fassade. [12] Stattdessen reichen in zahlreichen Bestandsbauten',
            explain: {
              en: 'Sentence g refers back to tearing up floors and wrapping the whole facade (“eine solch kostspielige Rundumsanierung”), rejects it (“jedoch gar nicht notwendig”), and unlocks “Stattdessen”.',
              ne: 'वाक्य g ले अघिल्लो महँगो पूरै मर्मतलाई (“solch kostspielige Rundumsanierung”) अनावश्यक भन्दै लगत्तै आउने “Stattdessen” (त्यसको सट्टा) खोल्छ।',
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
              de: 'Damals-vs.-Heute-Kontrast (vor zehn Jahren → heute allerdings)',
              en: 'Then-vs.-now noise contrast',
              ne: 'पहिले र अहिलेको आवाज तुलना',
            },
            evidence: 'brummten frühe Generationen von Luftwärmepumpen vor zehn Jahren nachts mitunter spürbar ... [13] Wer das Außengerät zusätzlich klug abseits von Schlafzimmerfenstern aufstellt',
            explain: {
              en: 'Sentence b contrasts noisy models from ten years ago against modern whisper-quiet compressors (“heute allerdings kaum lauter”), setting up “zusätzlich” for smart placement.',
              ne: 'वाक्य b ले दस वर्षअघिको हल्ला गर्ने मेसिन र आजको शान्त प्रविधिको तुलना गर्छ, जसपछि “zusätzlich” (थप सावधानी) स्वाभाविक रूपमा जोडिन्छ।',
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
            answer: 'f',
            trapTag: {
              de: 'Zusatz-Kette („diese Anfangsinvestition → Zusätzlich“)',
              en: 'Addition-chain lock (“initial investment → Additionally”)',
              ne: 'थप उपाय शृंखला (“diese Anfangsinvestition → Zusätzlich”)',
            },
            evidence: 'mit zwanzig- bis dreißigtausend Euro zu Buche, was Rentner und junge Familien verständlicherweise zögern lässt. [14] Zusätzlich bieten immer mehr Stadtwerke zinsgünstige Mietmodelle an',
            explain: {
              en: 'Sentence f (“diese Anfangsinvestition”) picks up the €20,000–30,000 purchase price with state grants, so “Zusätzlich” right after adds utility rental models as a second financing helper.',
              ne: 'वाक्य f को “diese Anfangsinvestition” ले २०–३० हजार युरोको सुरुवाती खर्च सरकारी अनुदानले घटाउने बताउँछ, जसपछि “Zusätzlich” ले दोस्रो विकल्प थप्छ।',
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
              de: 'Ablenker-Ausschluss (c & e)',
              en: 'Off-track distractor check (c & e)',
              ne: 'प्रसंगबाहिरका जाल वाक्य (c र e) हटाउने',
            },
            evidence: 'reagieren flexibel auf schwankende Einspeisungen aus Wind und Sonne. [15] So verwandelt sich die einstige Nischentechnik',
            explain: {
              en: 'Sentence h details how smart controls heat water tanks during sunny or windy hours to relieve the power grid. Sentences c (19th-century coal stoves) and e (basement freezers) are distractors.',
              ne: 'वाक्य h ले घाम वा हावा धेरै चल्दा स्मार्ट कन्ट्रोलले पानी तताएर बिजुली ग्रिडको भार घटाउने व्याख्या गर्छ। वाक्य c र e विषयबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über den Ausbau der Windenergie und Konflikte in ländlichen Gemeinden. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Gegenwind und Rückenwind: Wie Dörfer über die Zukunft der Windkraft streiten',
            subhead: 'Zwischen Klimazielen, Landschaftsschutz und kommunalen Einnahmen entscheidet oft nicht die Technik, sondern die Art der Beteiligung über Erfolg oder Blockade',
            paragraphs: [
              {
                de: 'Kaum ein Thema der deutschen Energiewende spaltet ländliche Regionen so emotional wie neue Windräder am Horizont. Dass der Zubau in mehreren süd- und mitteldeutschen Bundesländern jahrelang fast vollständig ins Stocken geriet, lag keineswegs daran, dass dort zu wenig Wind wehte oder die Hersteller nicht liefern konnten. Entscheidend waren vielmehr pauschale Mindestabstände zu Wohnsiedlungen sowie jahrelange gerichtliche Auseinandersetzungen, die hunderte eigentlich genehmigte Standorte auf Eis legten.',
                marks: [
                  ['lag keineswegs daran, dass dort zu wenig Wind wehte oder die Hersteller nicht liefern konnten', 'trap'],
                  ['Entscheidend waren vielmehr pauschale Mindestabstände zu Wohnsiedlungen sowie jahrelange gerichtliche Auseinandersetzungen, die hunderte eigentlich genehmigte Standorte auf Eis legten', 'answer'],
                ],
              },
              {
                de: 'Gegner der Anlagen führen neben dem veränderten Landschaftsbild häufig den Schutz seltener Greifvögel und Fledermäuse an. Die Landschaftsplanerin Dr. Janina Scholz nimmt diese ökologischen Einwände sehr ernst, lehnt einen generellen Baustopp aber ab: Moderne Kamerasysteme erkennen geschützte Vogelarten bereits aus großer Entfernung und bremsen die Rotoren automatisch innerhalb weniger Sekunden ab. Entscheidend sei, solche Schutztechnik konsequent mit einer ehrlichen Standortwahl abseits sensibler Brutgebiete zu verbinden.',
                marks: [
                  ['nimmt diese ökologischen Einwände sehr ernst, lehnt einen generellen Baustopp aber ab', 'clue'],
                  ['Moderne Kamerasysteme erkennen geschützte Vogelarten bereits aus großer Entfernung und bremsen die Rotoren automatisch innerhalb weniger Sekunden ab', 'answer'],
                  ['mit einer ehrlichen Standortwahl abseits sensibler Brutgebiete zu verbinden', 'answer'],
                ],
              },
              {
                de: 'Wie sich selbst verhärtete Fronten auflösen lassen, zeigt eine bundesweite Neuregelung, nach der Windparkbetreiber umliegende Kommunen mit null Komma zwei Cent pro erzeugter Kilowattstunde direkt beteiligen dürfen. In einem hessischen Modellkreis blieben die Umsätze im örtlichen Einzelhandel zwar unverändert, doch die kleinen Gemeinden konnten dank der verlässlichen jährlichen Zuflüsse erstmals marode Freibäder sanieren, kostenloses Kita-Essen einführen und kommunale Gebühren stabil halten – was die Stimmung in den Ortschaften spürbar drehte.',
                marks: [
                  ['blieben die Umsätze im örtlichen Einzelhandel zwar unverändert', 'trap'],
                  ['erstmals marode Freibäder sanieren, kostenloses Kita-Essen einführen und kommunale Gebühren stabil halten', 'answer'],
                ],
              },
              {
                de: 'Dennoch warnen mehrere Umweltsoziologen davor, kommunale Akzeptanz auf eine reine Geldfrage zu verkürzen. Ihre Kritik richtet sich nicht dagegen, dass ländliche Gemeinden endlich faire Einnahmen erhalten, sondern gegen ein überhebliches Vorgehen mancher Investoren: Wo Anwohnerinnen und Anwohner erst nach abgeschlossenen Verträgen informiert werden und den Eindruck gewinnen, ihre Zustimmung solle nachträglich erkauft werden, wächst der Widerstand trotz großzügiger Zahlungen sogar noch stärker.',
                marks: [
                  ['richtet sich nicht dagegen, dass ländliche Gemeinden endlich faire Einnahmen erhalten', 'trap'],
                  ['Wo Anwohnerinnen und Anwohner erst nach abgeschlossenen Verträgen informiert werden und den Eindruck gewinnen, ihre Zustimmung solle nachträglich erkauft werden, wächst der Widerstand trotz großzügiger Zahlungen sogar noch stärker', 'answer'],
                ],
              },
              {
                de: 'Einen überzeugenden Weg aus dieser Falle praktiziert seit drei Jahren der sogenannte „Bürger-Windrat“ in einer schleswig-holsteinischen Amtsgemeinde. Dort sitzen Befürworter, skeptische Anwohner und unabhängige Ingenieure bereits im ersten Entwurfsstadium an einem Tisch, prüfen gemeinsam Lärmprognosen, Abschaltzeiten gegen Schattenwurf sowie unterirdische Kabeltrassen und überarbeiten problematische Details. Zwar bleibt die abschließende rechtliche Genehmigung weiterhin Aufgabe der staatlichen Behörden, doch dank der frühzeitigen Korrekturen wurde gegen kein einziges der zwölf neuen Windräder geklagt.',
                marks: [
                  ['prüfen gemeinsam Lärmprognosen, Abschaltzeiten gegen Schattenwurf sowie unterirdische Kabeltrassen und überarbeiten problematische Details', 'answer'],
                  ['bleibt die abschließende rechtliche Genehmigung weiterhin Aufgabe der staatlichen Behörden', 'trap'],
                ],
              },
              {
                de: 'Die Erfahrungen der letzten Jahre legen somit eine klare Lehre nahe: Weder hilft es der Energiewende, Großprojekte ohne Dialog über die Köpfe der Bevölkerung hinweg durchzudrücken, noch darf jede kleine Interessengruppe dringend nötige Klimaprojekte unbegrenzt blockieren. Dauerhafte Akzeptanz wächst dort, wo transparente Mitsprache von Beginn an mit einem greifbaren Nutzen für das gesamte Dorf zusammentrifft.',
                marks: [
                  ['Weder hilft es der Energiewende, Großprojekte ohne Dialog über die Köpfe der Bevölkerung hinweg durchzudrücken, noch darf jede kleine Interessengruppe dringend nötige Klimaprojekte unbegrenzt blockieren', 'clue'],
                  ['wo transparente Mitsprache von Beginn an mit einem greifbaren Nutzen für das gesamte Dorf zusammentrifft', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Worauf führt der erste Absatz den jahrelangen Stillstand beim Windkraftausbau in mehreren Bundesländern zurück?',
            options: [
              { key: 'a', label: 'a', text: 'Auf starre pauschale Abstandsregeln und langwierige Gerichtsprozesse.' },
              { key: 'b', label: 'b', text: 'Auf fehlende Windstärken in Süd- und Mitteldeutschland.' },
              { key: 'c', label: 'c', text: 'Auf dauerhafte Lieferengpässe bei den Herstellern von Windrädern.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Verneinte-Gründe-Falle („keineswegs daran“)',
              en: 'Ruled-out causes trap',
              ne: 'नकारिएका कारणको जाल',
            },
            evidence: 'Entscheidend waren vielmehr pauschale Mindestabstände zu Wohnsiedlungen sowie jahrelange gerichtliche Auseinandersetzungen, die hunderte eigentlich genehmigte Standorte auf Eis legten.',
            explain: {
              en: 'Weak winds and manufacturer shortages are explicitly ruled out (“lag keineswegs daran”). Blanket distance rules and prolonged lawsuits froze hundreds of sites.',
              ne: 'कम हावा चल्नु र उत्पादकको अभाव दुवै कारण होइनन्। निश्चित न्यूनतम दूरीको कडा नियम र वर्षौँ लम्बिने मुद्दाले गर्दा सयौँ आयोजना रोकिएका थिए।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Welche Position vertritt die Landschaftsplanerin Dr. Janina Scholz zum Schutz von Wildtieren?',
            options: [
              { key: 'a', label: 'a', text: 'Sorgen um Greifvögel und Fledermäuse sind aus ihrer Sicht unbegründet.' },
              { key: 'b', label: 'b', text: 'Zum Schutz seltener Arten sollten vorerst gar keine neuen Windräder mehr entstehen.' },
              { key: 'c', label: 'c', text: 'Automatische Abschalttechnik und eine sorgfältige Standortwahl schützen Tiere zuverlässig.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Differenzierte-Position-Prüfung',
              en: 'Balanced-expert-stance check',
              ne: 'विज्ञको सन्तुलित धारणा जाँच',
            },
            evidence: 'Moderne Kamerasysteme erkennen geschützte Vogelarten bereits aus großer Entfernung und bremsen die Rotoren automatisch innerhalb weniger Sekunden ab. Entscheidend sei, solche Schutztechnik konsequent mit einer ehrlichen Standortwahl abseits sensibler Brutgebiete zu verbinden.',
            explain: {
              en: 'Dr. Scholz takes wildlife concerns seriously without supporting a total freeze: automated camera shutdowns plus choosing sites away from breeding grounds work well together.',
              ne: 'Dr. Scholz ले वन्यजन्तु संरक्षणलाई गम्भीरतापूर्वक लिँदै निर्माण पूरै रोक्न नपर्ने, बरु स्वचालित क्यामेरा प्रणाली र सुरक्षित ठाउँ छनोटले चराचुरुङ्गी जोगाउने बताउँछिन्।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welche konkrete Wirkung hatte die finanzielle Gemeindebeteiligung im hessischen Modellkreis?',
            options: [
              { key: 'a', label: 'a', text: 'Die Umsätze der örtlichen Einzelhandelsgeschäfte stiegen sprunghaft an.' },
              { key: 'b', label: 'b', text: 'Kleine Orte konnten Schwimmbäder erneuern und kostenloses Kita-Essen finanzieren.' },
              { key: 'c', label: 'c', text: 'Alle Windparkbetreiber verzichteten freiwillig auf staatliche Fördermittel.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Unverändert-Detail-Falle',
              en: 'Unchanged-detail distractor trap',
              ne: 'परिवर्तन नभएको विवरणको जाल',
            },
            evidence: 'konnten dank der verlässlichen jährlichen Zuflüsse erstmals marode Freibäder sanieren, kostenloses Kita-Essen einführen und kommunale Gebühren stabil halten',
            explain: {
              en: 'Retail sales stayed flat (“blieben … unverändert”). The concrete impact was steady town budgets funding pool repairs, free daycare meals, and stable local fees.',
              ne: 'स्थानीय पसलको बिक्री त उस्तै रह्यो। साँच्चैको उपलब्धि भनेको गाउँपालिकाले जीर्ण स्विमिङ पुल मर्मत गर्न, बालबालिकालाई नि:शुल्क खाजा दिन र स्थानीय शुल्क स्थिर राख्न सक्नु हो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Wovor warnen Umweltsoziologen im vierten Absatz ausdrücklich?',
            options: [
              { key: 'a', label: 'a', text: 'Dass ländliche Gemeinden durch Windkraft grundsätzlich zu hohe Einnahmen erzielen.' },
              { key: 'b', label: 'b', text: 'Dass Geldzahlungen Widerstand sogar verstärken, wenn Bürger vorher ausgeschlossen wurden.' },
              { key: 'c', label: 'c', text: 'Dass Investoren wegen kommunaler Abgaben keine neuen Verträge mehr schließen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Nicht-gegen-sondern-Falle',
              en: '“Not against X, but against Y” trap',
              ne: 'मुख्य चेतावनी छुट्याउने जाल',
            },
            evidence: 'Wo Anwohnerinnen und Anwohner erst nach abgeschlossenen Verträgen informiert werden und den Eindruck gewinnen, ihre Zustimmung solle nachträglich erkauft werden, wächst der Widerstand trotz großzügiger Zahlungen sogar noch stärker.',
            explain: {
              en: 'Sociologists do not oppose fair town income; they warn that informing residents only after signing contracts makes payouts feel like bribes and actually fuels opposition.',
              ne: 'समाजशास्त्रीहरू गाउँले पैसा पाउनुको विरोधमा होइनन्; पहिला नै सल्लाह नगरी पछि पैसाले समर्थन किन्न खोजेजस्तो देखिए विरोध झन् चर्कन्छ भन्ने उनीहरूको चेतावनी हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Was kennzeichnet die Arbeit des „Bürger-Windrats“ in Schleswig-Holstein?',
            options: [
              { key: 'a', label: 'a', text: 'Der Rat übernimmt die endgültige rechtliche Genehmigung von den Behörden.' },
              { key: 'b', label: 'b', text: 'Dort dürfen ausschließlich ausgewiesene Windkraft-Befürworter mitarbeiten.' },
              { key: 'c', label: 'c', text: 'Bürger und Fachleute prüfen frühzeitig technische Details und bessern Pläne gemeinsam nach.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kompetenz-Verwechslung (Behörde vs. Rat)',
              en: 'Authority-boundary trap',
              ne: 'अधिकार क्षेत्र छुट्याउने जाल',
            },
            evidence: 'Dort sitzen Befürworter, skeptische Anwohner und unabhängige Ingenieure bereits im ersten Entwurfsstadium an einem Tisch, prüfen gemeinsam Lärmprognosen, Abschaltzeiten gegen Schattenwurf sowie unterirdische Kabeltrassen und überarbeiten problematische Details.',
            explain: {
              en: 'Both supporters and skeptics review noise, shadow-flicker, and cable plans early with independent engineers; state agencies keep final legal permitting (ruling out a and b).',
              ne: 'समर्थक, शंकालु बासिन्दा र स्वतन्त्र इन्जिनियरले सुरुमै आवाज, छाया र केबलको नक्सा जाँचेर कमजोरी सुधार्छन् (अन्तिम कानुनी अनुमति सरकारी निकायकै हातमा रहन्छ)।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welches Fazit zieht der Artikel im letzten Absatz?',
            options: [
              { key: 'a', label: 'a', text: 'Nachhaltige Zustimmung entsteht durch frühe Transparenz zusammen mit lokalem Nutzen.' },
              { key: 'b', label: 'b', text: 'Klimaprojekte sollten notfalls völlig ohne lokale Rücksprache umgesetzt werden.' },
              { key: 'c', label: 'c', text: 'Jede kleine Bürgerinitiative sollte ein dauerhaftes Vetorecht gegen Windräder behalten.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Weder-noch-Balance',
              en: 'Neither-nor balanced conclusion',
              ne: 'सन्तुलित निष्कर्ष पहिचान',
            },
            evidence: 'Dauerhafte Akzeptanz wächst dort, wo transparente Mitsprache von Beginn an mit einem greifbaren Nutzen für das gesamte Dorf zusammentrifft.',
            explain: {
              en: 'The closing paragraph rejects both pushing projects through without dialogue and endless minority vetoes, concluding that transparent early input plus tangible village benefit builds lasting trust.',
              ne: 'संवादबिना लाद्नु र सानो समूहले सधैँ अड्काइराख्नु दुवै गलत हो; सुरुदेखिको पारदर्शी सहभागिता र पूरै गाउँले पाउने प्रत्यक्ष फाइदाले मात्र दिगो स्वीकार्यता जन्माउँछ।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollte jede Bürgerin und jeder Bürger ein festes jährliches CO2-Budget erhalten?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag c).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand schlägt vor, statt persönlicher Quoten lieber bezahlbare Bahnverbindungen auszubauen und saubere Heizungen im Neubau vorzuschreiben.',
          options: [],
          answer: 'c (Meike, 43)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Persönliches CO2-Budget für Bürgerinnen und Bürger?',
            cards: [
              {
                key: 'a',
                title: 'Klara (24)',
                meta: 'Kommentar a',
                de: 'Ich finde die Idee eines festen persönlichen CO2-Budgets gerechter als immer höhere Steuern auf Benzin und Tickets. Wohlhabende Vielflieger zahlen hundert Euro Aufschlag einfach aus der Portokasse und verursachen zehnmal so viel Ausstoß wie Studierende oder Pflegekräfte. Erst eine klare Obergrenze für alle sorgt dafür, dass Klimaschutz nicht nur die Menschen mit kleinem Geldbeutel trifft.',
                marks: [
                  ['gerechter als immer höhere Steuern auf Benzin und Tickets', 'clue'],
                  ['Erst eine klare Obergrenze für alle sorgt dafür, dass Klimaschutz nicht nur die Menschen mit kleinem Geldbeutel trifft', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Holger (58)',
                meta: 'Kommentar b',
                de: 'Wer so ein persönliches Konto ernsthaft fordert, unterschätzt den gewaltigen bürokratischen Aufwand und das Risiko für unsere Privatsphäre. Wenn jeder Supermarkteinkauf, jede Tankquittung und jedes Flugticket zentral in einer staatlichen Datenbank erfasst werden müsste, stünden wir direkt vor einem kaum noch kontrollierbaren Überwachungsapparat.',
                marks: [
                  ['unterschätzt den gewaltigen bürokratischen Aufwand und das Risiko für unsere Privatsphäre', 'answer'],
                  ['direkt vor einem kaum noch kontrollierbaren Überwachungsapparat', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Meike (43)',
                meta: 'Kommentar c · Beispiel (0)',
                de: 'Statt komplizierter persönlicher Punktekonten für Millionen Bürger sollte die Politik endlich ihre Hausaufgaben bei der Infrastruktur machen: verlässliche, bezahlbare Bahnverbindungen in alle Regionen ausbauen und bei Neubauten konsequent klimafreundliche Heizungen vorschreiben.',
                marks: [
                  ['verlässliche, bezahlbare Bahnverbindungen in alle Regionen ausbauen und bei Neubauten konsequent klimafreundliche Heizungen vorschreiben', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Sven (36)',
                meta: 'Kommentar d',
                de: 'In Großstädten mit U-Bahn im Fünf-Minuten-Takt lässt sich leicht über feste Quoten reden. Bei uns auf dem Land fährt abends ab achtzehn Uhr kein einziger Bus mehr zum nächsten Bahnhof, sodass Handwerker und Familien für Arbeitsweg und Einkauf zwingend aufs Auto angewiesen sind. Eine einheitliche Pro-Kopf-Grenze würde ländliche Haushalte schlicht ungerecht bestrafen.',
                marks: [
                  ['fährt abends ab achtzehn Uhr kein einziger Bus mehr zum nächsten Bahnhof', 'clue'],
                  ['Eine einheitliche Pro-Kopf-Grenze würde ländliche Haushalte schlicht ungerecht bestrafen', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Aylin (29)',
                meta: 'Kommentar e',
                de: 'Ein starres Verbot lehne ich ab, aber ein handelbares CO2-Budget fände ich genial: Jeder startet mit der gleichen Jahresmenge. Familien ohne Auto oder Fernreisen, die nur die Hälfte verbrauchen, dürften ihre restlichen Punkte sauber an Vielflieger verkaufen und hätten am Jahresende einen spürbaren finanziellen Bonus auf dem Konto.',
                marks: [
                  ['ein handelbares CO2-Budget fände ich genial', 'clue'],
                  ['dürften ihre restlichen Punkte sauber an Vielflieger verkaufen und hätten am Jahresende einen spürbaren finanziellen Bonus auf dem Konto', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Dieter (67)',
                meta: 'Kommentar f',
                de: 'Bei uns im Wohnblock scheitert der Umweltschutz leider schon bei den ganz simplen Mülltonnen im Hinterhof. Jede Woche werfen manche Nachbarn fettige Pizzakartons in die blaue Papiertonne oder legen Glasflaschen einfach neben den Container, bis die Stadtreinigung eine Sonderleerung berechnen muss.',
                marks: [
                  ['scheitert der Umweltschutz leider schon bei den ganz simplen Mülltonnen im Hinterhof', 'trap'],
                  ['fettige Pizzakartons in die blaue Papiertonne', 'trap'],
                ],
              },
              {
                key: 'g',
                title: 'Jonas (19)',
                meta: 'Kommentar g',
                de: 'Im letzten Semester habe ich an meiner Hochschule drei Monate lang freiwillig an einem Pilotprojekt mit einem simulierten CO2-Budget teilgenommen. Als ich schwarz auf weiß sah, dass ein einziger Wochenendflug nach Barcelona mehr verbraucht als mein komplettes Jahr Pendeln mit dem Regionalzug, war ich ehrlich geschockt – seitdem verzichte ich ganz ohne gesetzliches Verbot freiwillig auf Kurzstreckenflüge.',
                marks: [
                  ['an meiner Hochschule drei Monate lang freiwillig an einem Pilotprojekt mit einem simulierten CO2-Budget teilgenommen', 'clue'],
                  ['seitdem verzichte ich ganz ohne gesetzliches Verbot freiwillig auf Kurzstreckenflüge', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Petra (51)',
                meta: 'Kommentar h',
                de: 'Ein nationaler Alleingang wäre in der Praxis völlig wirkungslos. Wenn allein Deutschland persönliche Flug- oder Energiebudgets einführt, während in den Nachbarländern alles unbegrenzt bleibt, fahren viele Reisende einfach mit dem Auto über die Grenze und starten ab Amsterdam, Prag oder Zürich. Wenn überhaupt, ließe sich ein solches System nur einheitlich auf europäischer Ebene umsetzen.',
                marks: [
                  ['Ein nationaler Alleingang wäre in der Praxis völlig wirkungslos', 'clue'],
                  ['ließe sich ein solches System nur einheitlich auf europäischer Ebene umsetzen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer lehnt ein persönliches CO2-Budget vor allem wegen großer Bürokratie und drohender staatlicher Kontrolle ab?',
            options: [
              { key: 'a', label: 'a', text: 'Klara' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Meike' },
              { key: 'd', label: 'd', text: 'Sven' },
              { key: 'e', label: 'e', text: 'Aylin' },
              { key: 'f', label: 'f', text: 'Dieter' },
              { key: 'g', label: 'g', text: 'Jonas' },
              { key: 'h', label: 'h', text: 'Petra' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Datenschutz- & Bürokratie-Match',
              en: 'Privacy & red-tape match',
              ne: 'प्रशासनिक झन्झट र निगरानी पहिचान',
            },
            evidence: 'unterschätzt den gewaltigen bürokratischen Aufwand und das Risiko für unsere Privatsphäre ... stünden wir direkt vor einem kaum noch kontrollierbaren Überwachungsapparat.',
            explain: {
              en: 'Holger (b) warns that logging every purchase and ticket in a state database would create huge red tape and an uncontrollable surveillance system.',
              ne: 'हरेक किनमेल र टिकट सरकारी डाटाबेसमा राख्दा ठूलो प्रशासनिक झन्झट र निगरानी संयन्त्र बन्ने डर Holger (b) ले देखाएका छन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer hält ein einheitliches Pro-Kopf-Budget für unfair gegenüber Menschen in ländlichen Gegenden ohne gute Busverbindungen?',
            options: [
              { key: 'a', label: 'a', text: 'Klara' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Meike' },
              { key: 'd', label: 'd', text: 'Sven' },
              { key: 'e', label: 'e', text: 'Aylin' },
              { key: 'f', label: 'f', text: 'Dieter' },
              { key: 'g', label: 'g', text: 'Jonas' },
              { key: 'h', label: 'h', text: 'Petra' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Stadt-vs.-Land-Gegensatz',
              en: 'City-vs.-rural fairness check',
              ne: 'सहर र गाउँ बीचको न्याय जाँच',
            },
            evidence: 'Bei uns auf dem Land fährt abends ab achtzehn Uhr kein einziger Bus mehr zum nächsten Bahnhof ... Eine einheitliche Pro-Kopf-Grenze würde ländliche Haushalte schlicht ungerecht bestrafen.',
            explain: {
              en: 'Sven (d) points out that buses stop at 6 p.m. in his village, leaving rural workers and families dependent on cars and unfairly hit by a flat quota.',
              ne: 'बेलुका ६ बजेपछि बस नचल्ने गाउँमा गाडी अनिवार्य हुने भएकाले सबैलाई एउटै कोटा तोक्नु गाउँलेमाथि अन्याय हुने तर्क Sven (d) को हो।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer unterstützt ein handelbares Modell, bei dem sparsame Haushalte ungenutzte Punkte verkaufen können?',
            options: [
              { key: 'a', label: 'a', text: 'Klara' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Meike' },
              { key: 'd', label: 'd', text: 'Sven' },
              { key: 'e', label: 'e', text: 'Aylin' },
              { key: 'f', label: 'f', text: 'Dieter' },
              { key: 'g', label: 'g', text: 'Jonas' },
              { key: 'h', label: 'h', text: 'Petra' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Vielflieger-Stichwort-Falle (a vs. e)',
              en: 'Frequent-flyer keyword split (a vs. e)',
              ne: '“Vielflieger” शब्द दुई ठाउँमा आउने जाल (a र e)',
            },
            evidence: 'aber ein handelbares CO2-Budget fände ich genial ... dürften ihre restlichen Punkte sauber an Vielflieger verkaufen und hätten am Jahresende einen spürbaren finanziellen Bonus auf dem Konto.',
            explain: {
              en: 'Both Klara and Aylin mention frequent flyers, but Aylin (e) specifically supports a tradable budget so thrifty households can sell spare points for a cash bonus.',
              ne: 'Klara र Aylin दुवैले धेरै उड्ने मान्छेको कुरा गर्छन्, तर बचेको प्वाइन्ट बेचेर नगद बोनस लिन मिल्ने व्यापारयोग्य (handelbares) मोडल सुझाउने Aylin (e) हुन्।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer hält eine rein deutsche Lösung für wirkungslos und verlangt eine gemeinsame europäische Regelung?',
            options: [
              { key: 'a', label: 'a', text: 'Klara' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Meike' },
              { key: 'd', label: 'd', text: 'Sven' },
              { key: 'e', label: 'e', text: 'Aylin' },
              { key: 'f', label: 'f', text: 'Dieter' },
              { key: 'g', label: 'g', text: 'Jonas' },
              { key: 'h', label: 'h', text: 'Petra' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Ausweich-Argument-Erkennung',
              en: 'Border-hopping argument match',
              ne: 'सीमापारिको विकल्प तर्क पहिचान',
            },
            evidence: 'Ein nationaler Alleingang wäre in der Praxis völlig wirkungslos. ... Wenn überhaupt, ließe sich ein solches System nur einheitlich auf europäischer Ebene umsetzen.',
            explain: {
              en: 'Petra (h) warns travelers would simply drive to airports like Amsterdam, Prague, or Zurich if Germany acted alone, so only a uniform European rule makes sense.',
              ne: 'जर्मनीले एक्लै नियम लगाए मान्छे छिमेकी देशको एयरपोर्टबाट उड्ने भएकाले युरोपेली स्तरमै एउटै नियम चाहिन्छ भन्ने धारणा Petra (h) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer argumentiert, eine feste Obergrenze sei gerechter als höhere Steuern, weil sie auch sehr wohlhabende Vielverbraucher bremst?',
            options: [
              { key: 'a', label: 'a', text: 'Klara' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Meike' },
              { key: 'd', label: 'd', text: 'Sven' },
              { key: 'e', label: 'e', text: 'Aylin' },
              { key: 'f', label: 'f', text: 'Dieter' },
              { key: 'g', label: 'g', text: 'Jonas' },
              { key: 'h', label: 'h', text: 'Petra' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Gerechtigkeits-Argument-Unterschied (a vs. e)',
              en: 'Hard-cap vs. tradable-quota split',
              ne: 'कडा सीमा र व्यापारयोग्य कोटा छुट्याउने',
            },
            evidence: 'Ich finde die Idee eines festen persönlichen CO2-Budgets gerechter als immer höhere Steuern auf Benzin und Tickets. Wohlhabende Vielflieger zahlen hundert Euro Aufschlag einfach aus der Portokasse',
            explain: {
              en: 'Klara (a) argues wealthy frequent flyers shrug off higher taxes easily, so a firm personal cap ensures climate action does not burden only lower-income people.',
              ne: 'धनी मान्छेले सय युरो थप कर सजिलै तिरिदिने भएकाले कर बढाउनुभन्दा सबैका लागि निश्चित सीमा तोक्नु न्यायसंगत हुने तर्क Klara (a) को हो।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wen hat ein freiwilliger Versuch an der Hochschule dazu gebracht, künftig selbst auf kurze Flugreisen zu verzichten?',
            options: [
              { key: 'a', label: 'a', text: 'Klara' },
              { key: 'b', label: 'b', text: 'Holger' },
              { key: 'c', label: 'c', text: 'Meike' },
              { key: 'd', label: 'd', text: 'Sven' },
              { key: 'e', label: 'e', text: 'Aylin' },
              { key: 'f', label: 'f', text: 'Dieter' },
              { key: 'g', label: 'g', text: 'Jonas' },
              { key: 'h', label: 'h', text: 'Petra' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Ablenker-Ausschluss (Dieter f)',
              en: 'Off-topic distractor check (Dieter f)',
              ne: 'प्रसंगबाहिरको कमेन्ट (f) बाट जोगिने',
            },
            evidence: 'an meiner Hochschule drei Monate lang freiwillig an einem Pilotprojekt mit einem simulierten CO2-Budget teilgenommen ... seitdem verzichte ich ganz ohne gesetzliches Verbot freiwillig auf Kurzstreckenflüge.',
            explain: {
              en: 'Jonas (g) took part in a 3-month university pilot, saw how much a weekend flight to Barcelona burned compared to a year of train commutes, and gave up short flights voluntarily. (Dieter f is the unused off-topic distractor about recycling bins.)',
              ne: 'कलेजको तीनमहिने परीक्षणमा बार्सिलोनाको एक उडानले वर्षभरिको रेल यात्राभन्दा धेरै CO2 फाल्ने देखेपछि आफैँ छोटो उडान त्याग्ने Jonas (g) हुन्। (Dieter f फोहोर फाल्ने बानीबारे भएकाले बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus der Satzung und Beteiligungsordnung einer Bürger-Energiegenossenschaft. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Satzung und Beteiligungsordnung der Bürger-Energiegenossenschaft Sonnenwind eG (Auszug)',
            subhead: 'Verbindliche Regelungen zu Mitgliedschaft, Kapitalanteilen, Stimmrechten und Strombezug',
            paragraphs: [
              {
                de: '(28) · Voraussetzung für die Aufnahme in die Genossenschaft ist der Erwerb von mindestens einem Geschäftsanteil im Nennwert von zweihundertfünfzig Euro. Um eine ausgewogene Beteiligung vieler Bürgerinnen und Bürger zu sichern, darf eine einzelne Privatperson höchstens vierzig Geschäftsanteile zeichnen. Über die Höhe der jährlichen Ausschüttung entscheidet die Generalversammlung nach Vorlage des geprüften Jahresabschlusses. Eine Kündigung einzelner oder sämtlicher Anteile muss schriftlich unter Einhaltung einer Frist von zwei Jahren zum Ende eines Geschäftsjahres erfolgen.',
                marks: [
                  ['Erwerb von mindestens einem Geschäftsanteil im Nennwert von zweihundertfünfzig Euro', 'answer'],
                  ['darf eine einzelne Privatperson höchstens vierzig Geschäftsanteile zeichnen', 'answer'],
                  ['Eine Kündigung einzelner oder sämtlicher Anteile muss schriftlich unter Einhaltung einer Frist von zwei Jahren zum Ende eines Geschäftsjahres erfolgen', 'answer'],
                ],
              },
              {
                de: '(29) · In der ordentlichen Mitgliederversammlung gilt ausnahmslos das demokratische Grundprinzip „ein Mitglied, eine Stimme“ – unabhängig davon, wie viele Geschäftsanteile eine Person eingebracht hat. Verhinderte Mitglieder können ihr Stimmrecht durch eine schriftliche Vollmacht auf ein anderes Mitglied übertragen, wobei niemand mehr als zwei abwesende Personen gleichzeitig vertreten darf. Für besonders weitreichende Investitionsbeschlüsse ab einem Volumen von fünfhunderttausend Euro sowie für Satzungsänderungen ist zwingend eine Dreiviertelmehrheit der abgegebenen gültigen Stimmen erforderlich.',
                marks: [
                  ['gilt ausnahmslos das demokratische Grundprinzip „ein Mitglied, eine Stimme“', 'answer'],
                  ['durch eine schriftliche Vollmacht auf ein anderes Mitglied übertragen', 'answer'],
                  ['ist zwingend eine Dreiviertelmehrheit der abgegebenen gültigen Stimmen erforderlich', 'answer'],
                ],
              },
              {
                de: '(30) · Ordentliche Mitglieder mit Wohnsitz im regionalen Versorgungsgebiet können den genossenschaftlichen Ökostromtarif beziehen, der einen garantierten Preisabschlag von zwei Cent pro Kilowattstunde gegenüber dem örtlichen Grundversorgungstarif gewährt. Darüber hinaus erhalten Tarifkundinnen und Tarifkunden bevorzugten Zugang zu den öffentlichen Ladesäulen der Genossenschaft im Stadtgebiet. Voraussetzung für die Teilnahme sind ein funktionierender digitaler Stromzähler im Haushalt sowie die rechtzeitige Meldung eines Wohnungswechsels mindestens sechs Wochen vor dem Auszugstermin.',
                marks: [
                  ['den genossenschaftlichen Ökostromtarif beziehen, der einen garantierten Preisabschlag von zwei Cent pro Kilowattstunde', 'answer'],
                  ['bevorzugten Zugang zu den öffentlichen Ladesäulen der Genossenschaft im Stadtgebiet', 'answer'],
                  ['Voraussetzung für die Teilnahme sind ein funktionierender digitaler Stromzähler', 'clue'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Haftung der Genossenschaft bei wetterbedingten Stromausfällen im Regionalnetz' },
              { key: 'b', de: 'Rückzahlung von Einlagen bei Zahlungsunfähigkeit der Genossenschaft' },
              { key: 'c', de: 'Bedingungen für den vergünstigten Bürgerstromtarif und Ladepunkte' },
              { key: 'd', de: 'Wahlverfahren und Vergütung des hauptamtlichen Vorstands' },
              { key: 'e', de: 'Erwerb, Höchstgrenze und Kündigung von Geschäftsanteilen' },
              { key: 'f', de: 'Datenschutzrichtlinien für die Nutzung der digitalen Verbrauchs-App' },
              { key: 'g', de: 'Technische Montagevorschriften für private Balkonkraftwerke auf Mietshäusern' },
              { key: 'h', de: 'Stimmrecht, Vollmachten und Mehrheitsregeln in der Mitgliederversammlung' },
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
              de: 'Einzelwort-Falle („Kündigung vs. Zahlungsunfähigkeit“)',
              en: 'Single-word trap (cancellation vs. insolvency)',
              ne: 'एउटा शब्दमा झुक्किने जाल (रद्द बनाम टाट पल्टने)',
            },
            evidence: 'Erwerb von mindestens einem Geschäftsanteil ... darf eine einzelne Privatperson höchstens vierzig Geschäftsanteile zeichnen ... Eine Kündigung einzelner oder sämtlicher Anteile muss schriftlich unter Einhaltung einer Frist von zwei Jahren',
            explain: {
              en: 'Paragraph (28) covers all three pieces of heading e: buying shares (min 1 at €250), the ceiling (max 40), and canceling shares (2-year notice). Heading b invents insolvency.',
              ne: 'अनुच्छेद (28) ले शीर्षक e का तीनै भाग समेट्छ: सेयर खरिद (न्यूनतम १), अधिकतम सीमा (४० सम्म) र २ वर्षअघिको सूचनासहित सेयर फिर्ता। शीर्षक b मा नभएको टाट पल्टिने कुरा थपिएको छ।',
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
            answer: 'h',
            trapTag: {
              de: 'Gremien-Verwechslung (Versammlung vs. Vorstand)',
              en: 'Governance-body swap trap',
              ne: 'साधारण सभा र बोर्ड बीचको जाल',
            },
            evidence: 'In der ordentlichen Mitgliederversammlung gilt ausnahmslos das demokratische Grundprinzip „ein Mitglied, eine Stimme“ ... durch eine schriftliche Vollmacht ... ist zwingend eine Dreiviertelmehrheit',
            explain: {
              en: 'Paragraph (29) defines member voting rights (“one member, one vote”), written proxies (max 2), and the three-quarters majority threshold — matching heading h exactly. Heading d invents board pay.',
              ne: 'अनुच्छेद (29) ले साधारण सभाको मताधिकार (“एक सदस्य, एक मत”), लिखित अख्तियारी र तीन-चौथाइ बहुमतको नियम बताउँछ, जुन शीर्षक h सँग ठ्याक्कै मिल्छ।',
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
            answer: 'c',
            trapTag: {
              de: 'Digital-Stichwort-Falle („Stromzähler vs. Verbrauchs-App“)',
              en: 'Digital-keyword trap (smart meter vs. app)',
              ne: 'डिजिटल शब्दको जाल (स्मार्ट मिटर बनाम एप)',
            },
            evidence: 'den genossenschaftlichen Ökostromtarif beziehen, der einen garantierten Preisabschlag von zwei Cent pro Kilowattstunde ... bevorzugten Zugang zu den öffentlichen Ladesäulen ... Voraussetzung für die Teilnahme sind ein funktionierender digitaler Stromzähler',
            explain: {
              en: 'Paragraph (30) covers the discounted member green-power tariff, priority EV charging access, and eligibility conditions (digital meter, 6-week move notice) — matching heading c.',
              ne: 'अनुच्छेद (30) ले सस्तो हरित बिजुली ट्यारिफ, चार्जिङ स्टेसनको प्राथमिकता र डिजिटल मिटरलगायतका सर्तहरू बताउँछ, जुन शीर्षक c सँग ठ्याक्कै मिल्छ।',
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
          'Sie schreiben einen Forumsbeitrag für ein Umwelt- und Verbraucherportal zum Thema „Energiesparen im privaten Haushalt – individuelle Verantwortung oder Aufgabe der Politik?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung dazu, ob Energiesparen im Haushalt vor allem individuelle Verantwortung oder Aufgabe der Politik ist.',
            en: 'State your opinion on whether saving energy at home is mainly an individual responsibility or a political task.',
            ne: 'घरमा ऊर्जा बचाउनु मुख्यतः व्यक्तिगत जिम्मेवारी हो कि सरकार/नीतिको काम हो, आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum es vielen Privathaushalten schwerfällt, ihren Energieverbrauch deutlich zu senken.',
            en: 'Give reasons why many private households struggle to cut their energy consumption significantly.',
            ne: 'धेरै घरपरिवारलाई आफ्नो ऊर्जा खपत उल्लेखनीय रूपमा घटाउन किन गाह्रो हुन्छ, कारणहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie konkrete Möglichkeiten, wie Haushalte und Politik gemeinsam zum Energiesparen beitragen können.',
            en: 'Name concrete ways households and policymakers can both contribute to saving energy.',
            ne: 'घरपरिवार र नीतिनिर्माताले मिलेर ऊर्जा बचतमा योगदान गर्ने ठोस उपायहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile eines solchen Zusammenspiels zwischen persönlichem Handeln und politischen Maßnahmen.',
            en: 'Explain the advantages of combining personal action with political measures.',
            ne: 'व्यक्तिगत प्रयास र सरकारी नीति सँगै जोडिँदा हुने फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 bullets developed with realistic household and policy examples. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा घरायसी र नीतिगत ठोस उदाहरणसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clear 4-paragraph structure with strong B2 linking phrases (“Meiner Überzeugung nach”, “Einerseits … andererseits”, “Deshalb”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको संरचना र “Meiner Überzeugung nach”, “Einerseits … andererseits”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Reliable verb-final order in subordinate clauses (“dass”, “wenn”, “weil”), clean case endings, and accurate infinitive clauses (“um … zu”).',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सही “um … zu” वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Varied B2 energy vocabulary (“Rahmenbedingungen”, “energetische Sanierung”, “sozial gestaffelte Zuschüsse”, “Stand-by-Verbraucher”) instead of repeating “gut / teuer / sparen”.',
            ne: '“gut / teuer / sparen” नदोहोर्‍याई “Rahmenbedingungen”, “energetische Sanierung”, “Zuschüsse” जस्ता विविध B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der aktuellen Debatte über das Energiesparen im privaten Haushalt halte ich es für falsch, die Verantwortung einseitig entweder den Bürgerinnen und Bürgern oder ausschließlich der Politik zuzuschieben. Meiner Überzeugung nach gelingt eine echte Senkung des Energieverbrauchs nur dann, wenn individuelle Vernunft und verlässliche staatliche Rahmenbedingungen zusammenwirken.

Dass vielen Privathaushalten deutliche Einsparungen im Alltag schwerfallen, hat nachvollziehbare Gründe. Einerseits wohnen zahlreiche Menschen zur Miete in schlecht gedämmten Altbauten und können weder die veraltete Heizung noch zugige Fenster selbst austauschen; andererseits fehlen Familien mit geringerem Einkommen schlicht die finanziellen Mittel, um alte Stromfresser wie Kühlschränke oder Waschmaschinen sofort durch effiziente Neugeräte zu ersetzen.

Deshalb braucht es konkrete Schritte auf beiden Seiten. Haushalte können etwa Heizkörper regelmäßig entlüften, die Raumtemperatur nachts leicht absenken und echte Stand-by-Verbraucher über abschaltbare Steckdosenleisten trennen. Die Politik wiederum sollte verständliche Energieberatung ausbauen, sozial gestaffelte Zuschüsse für sparsame Haushaltsgeräte schaffen und Vermietern faire Anreize für energetische Sanierungen bieten.

Der entscheidende Vorteil dieses Zusammenspiels liegt darin, dass niemand finanziell überfordert wird und das Sparen dauerhaft spürbare Wirkung zeigt. Zusammenfassend entlastet gemeinsames Handeln sowohl den privaten Geldbeutel als auch das Klima.`,
          marks: [
            ['halte ich es für falsch, die Verantwortung einseitig entweder den Bürgerinnen und Bürgern oder ausschließlich der Politik zuzuschieben', 'answer'],
            ['wenn individuelle Vernunft und verlässliche staatliche Rahmenbedingungen zusammenwirken', 'clue'],
            ['Einerseits wohnen zahlreiche Menschen zur Miete in schlecht gedämmten Altbauten', 'answer'],
            ['andererseits fehlen Familien mit geringerem Einkommen schlicht die finanziellen Mittel', 'answer'],
            ['Heizkörper regelmäßig entlüften, die Raumtemperatur nachts leicht absenken und echte Stand-by-Verbraucher über abschaltbare Steckdosenleisten trennen', 'answer'],
            ['sozial gestaffelte Zuschüsse für sparsame Haushaltsgeräte schaffen und Vermietern faire Anreize für energetische Sanierungen bieten', 'answer'],
            ['Der entscheidende Vorteil dieses Zusammenspiels liegt darin, dass niemand finanziell überfordert wird', 'answer'],
            ['Zusammenfassend entlastet gemeinsames Handeln sowohl den privaten Geldbeutel als auch das Klima', 'clue'],
          ],
          why: {
            en: '181 words. Gives each of the 4 bullets a focused paragraph, pairs varied B2 connectors (“entweder … oder”, “Einerseits … andererseits”, “Deshalb”, “wiederum”, “Zusammenfassend”) with sharp energy vocabulary, and links practical renter barriers directly to realistic solutions.',
            ne: '१८१ शब्द। चारै बुँदालाई एक-एक सन्तुलित अनुच्छेद दिइएको छ, “Einerseits … andererseits”, “Deshalb”, “Zusammenfassend” जस्ता B2 संयोजक र सटीक ऊर्जा शब्दावलीले लेखलाई प्रभावशाली बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde, dass Energiesparen zu Hause sehr wichtig ist. Jeder Mensch muss selbst Strom sparen, aber die Regierung sollte auch etwas machen.

Viele Leute sparen nicht genug Energie, weil sie abends im Winter nicht frieren wollen oder einfach vergessen, das Licht und den Fernseher richtig auszumachen. Außerdem sind neue Geräte im Geschäft oft sehr teuer.

Man kann zusammen gute Sachen machen. Die Leute können kürzer duschen und weniger heizen, und die Politik kann Strom billiger machen oder Tipps im Fernsehen zeigen. Das ist gut, weil dann alle Geld sparen und die Umwelt besser schützen.`,
          marks: [
            ['Ich finde, dass Energiesparen zu Hause sehr wichtig ist', 'trap'],
            ['weil sie abends im Winter nicht frieren wollen oder einfach vergessen', 'clue'],
            ['Man kann zusammen gute Sachen machen', 'trap'],
            ['Das ist gut, weil dann alle Geld sparen und die Umwelt besser schützen', 'trap'],
          ],
          why: {
            en: 'Only 94 words (far below the 150-word B2 requirement), repeats simple A2/B1 words (“Leute”, “gute Sachen”, “Das ist gut”), leaves policy ideas vague (“Strom billiger machen”), and misses strong B2 linking structures.',
            ne: 'जम्मा ९४ शब्द मात्र छ (१५० को B2 लक्ष्यभन्दा धेरै कम), “Leute / gute Sachen / Das ist gut” दोहोरिएको छ, नीतिगत सुझाव अस्पष्ट छन्, र B2 स्तरका संयोजक पुगेका छैनन्।',
          },
        },
        protocol: [
          {
            label: { en: '1. Plan 4 paragraphs', ne: '१. ४ अनुच्छेदको खाका बनाउनुहोस्' },
            en: 'Budget ~45 words per bullet before writing so you land cleanly around 170–185 words with every point covered.',
            ne: 'लेख्नुअघि हरेक बुँदालाई ~४५ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १७०–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Upgrade B2 links', ne: '२. B2 संयोजक चलाउनुहोस्' },
            en: 'Connect paragraphs smoothly with “Meiner Überzeugung nach”, “Einerseits … andererseits”, “Deshalb”, and “Zusammenfassend”.',
            ne: 'अनुच्छेद जोड्न “Meiner Überzeugung nach”, “Einerseits … andererseits”, “Deshalb” र “Zusammenfassend” प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Final 5-min check', ne: '३. अन्तिम ५ मिनेट जाँच्नुहोस्' },
            en: 'Count total words (>150), verify verb-final clauses (“dass / weil / um … zu”), and check capitalized German nouns.',
            ne: 'कुल शब्द (>१५०), सहायक वाक्यको अन्तिम क्रिया र नामको ठूलो अक्षर अनिवार्य जाँच्नुहोस्।',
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
          'Sie wohnen in einer Mietwohnung im dritten Obergeschoss links mit Südbalkon. Die Wohnungsgesellschaft Rhein-Main GmbH verwaltet das Haus; Ihre feste Ansprechpartnerin ist Frau Sabine Bergmann. Sie möchten ein zertifiziertes Balkonkraftwerk (800 Watt) am Balkongeländer anbringen. Laut Hausordnung brauchen Sie dafür vorab eine schriftliche Genehmigung. Schreiben Sie eine formelle E-Mail an Frau Bergmann. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um eine baldige schriftliche Rückmeldung und Verständnis für Ihr Anliegen.',
            en: 'Politely ask for a prompt written reply and understanding for your request. (Scrambled — place 4th right before signing off!)',
            ne: 'छिटो लिखित जवाफ र आफ्नो अनुरोधप्रति समझदारी शिष्टतापूर्वक माग्नुहोस्। (क्रम नमिलेको कार्ड — अन्त्यतिर चौथोमा राख्नुहोस्!)',
          },
          {
            de: 'Machen Sie konkrete Angaben zur sicheren, fachgerechten Montage und zur Rückbaubarkeit beim Auszug.',
            en: 'Give concrete details on safe, proper mounting and clean removal when moving out. (Place 3rd after explaining your reasons!)',
            ne: 'सुरक्षित, दक्ष जडान र कोठा छोड्दा सजिलै खोल्न मिल्ने ठोस विवरण लेख्नुहोस्। (कारणपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (Bitte um Genehmigung für ein Balkonkraftwerk an Ihrem Südbalkon).',
            en: 'State the reason for writing (requesting approval for a balcony solar system). (Place 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको मुख्य विषय (दक्षिणपट्टिको बाल्कोनीमा सोलार राख्ने अनुमति) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie die Gründe, warum Sie die Anlage anschaffen möchten (Stromkosten senken und Klimaschutz unterstützen).',
            en: 'Explain why you want to install the system (lower electricity bills and support climate protection). (Place 2nd right after the occasion!)',
            ne: 'यो प्रणाली किन राख्न चाहेको कारण (बिजुली खर्च घटाउने र जलवायु संरक्षण) प्रस्ट पार्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled cards addressed concretely (approval request, reasons, safe non-drilling installation & dismantling, polite reply request). Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (अनुमति अनुरोध, कारण, सुरक्षित जडान तथा हटाउने ग्यारेन्टी, लिखित जवाफ अनुरोध) स्पष्ट हुनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Logical formal email flow (Betreff → Anrede → Anlass → Gründe → Montage & Rückbau → höflicher Schluss → Grußformel) using diplomatic Konjunktiv II.',
            ne: 'तर्कसंगत औपचारिक क्रम (Betreff → विषय → कारण → जडान विवरण → शिष्ट अन्त्य → बिदाइ) र नम्र Konjunktiv II को प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and clean subordinate clause word order.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको कमा (,) र सानो अक्षर नियम।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise formal tenancy & technical terms (“Genehmigung”, “fachgerecht”, “sturmsichere Klemmhalterungen”, “rückstandsfrei demontieren”).',
            ne: 'सटीक औपचारिक घरभाडा र प्राविधिक शब्द (“Genehmigung”, “fachgerecht”, “rückstandsfrei demontieren”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Antrag auf Genehmigung eines Balkonkraftwerks – Wohnung 3. OG links

Sehr geehrte Frau Bergmann,

ich wende mich heute mit der Bitte an Sie, mir die Anbringung eines zertifizierten Balkonkraftwerks mit achthundert Watt an meinem Südbalkon in der Wohnung im dritten Obergeschoss links zu genehmigen.

Mit diesem Schritt möchte ich nicht nur meine laufenden Stromkosten spürbar senken, sondern zugleich einen praktischen persönlichen Beitrag zum Klimaschutz leisten.

Selbstverständlich würde die Montage fachgerecht mit geprüften, sturmsicheren Klemmhalterungen erfolgen, ohne in die gedämmte Außenfassade zu bohren. Zudem lasse ich die Außensteckdose vorab durch einen Elektriker prüfen und versichere Ihnen, dass sich die Anlage bei einem späteren Auszug vollständig und rückstandsfrei demontieren lässt.

Für Ihre baldige schriftliche Rückmeldung und Ihr Verständnis für mein Anliegen danke ich Ihnen herzlich.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Antrag auf Genehmigung eines Balkonkraftwerks – Wohnung 3. OG links', 'clue'],
            ['mir die Anbringung eines zertifizierten Balkonkraftwerks mit achthundert Watt an meinem Südbalkon in der Wohnung im dritten Obergeschoss links zu genehmigen', 'answer'],
            ['nicht nur meine laufenden Stromkosten spürbar senken, sondern zugleich einen praktischen persönlichen Beitrag zum Klimaschutz leisten', 'answer'],
            ['fachgerecht mit geprüften, sturmsicheren Klemmhalterungen erfolgen, ohne in die gedämmte Außenfassade zu bohren', 'answer'],
            ['vollständig und rückstandsfrei demontieren lässt', 'clue'],
            ['Für Ihre baldige schriftliche Rückmeldung und Ihr Verständnis für mein Anliegen danke ich Ihnen herzlich', 'answer'],
          ],
          why: {
            en: '129 words. Cleanly unscrambles the 4 note cards (Card 3 → Card 4 → Card 2 → Card 1), opens with a clear Betreff identifying the exact flat, reassures the landlord proactively on non-drilling brackets, electrician inspection, and residue-free removal, and keeps a polite formal Sie tone throughout.',
            ne: '१२९ शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff छ, भित्ता नखोपी बलियो क्ल्याम्पले जोड्ने र कोठा छोड्दा दाग नराखी हटाउने विश्वास दिलाइएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Bergmann,

bitte antworten Sie mir schnell schriftlich und haben Sie Verständnis für meinen Wunsch. Ich will nämlich nächste Woche einfach ein Solarmodul an meinen Balkon hängen, weil Strom jetzt viel zu teuer ist und ich das Klima retten möchte. Das neue Gesetz erlaubt das ja sowieso, deshalb müssen Sie mir das genehmigen.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Bergmann', 'trap'],
            ['bitte antworten Sie mir schnell schriftlich und haben Sie Verständnis für meinen Wunsch', 'trap'],
            ['einfach ein Solarmodul an meinen Balkon hängen', 'clue'],
            ['deshalb müssen Sie mir das genehmigen', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 57 words (dangerously near the 50-word zero-point cutoff!). Blindly copies the scrambled card order (demanding a quick reply before naming the topic), uses casual “Hallo / Viele Grüße”, omits the apartment number and all safe-mounting/removal assurances, and sounds confrontational (“müssen Sie mir das genehmigen”).',
            ne: 'जम्मा ५७ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक!)। छरिएकै क्रममा लेख्दा विषय नबताउँदै छिटो जवाफ मागिएको छ, “Hallo / Viele Grüße” अनौपचारिक छ, सुरक्षित जडान र हटाउने बुँदा पूरै छुटेको छ, र “müssen Sie mir das genehmigen” रूखो सुनिन्छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Number cards first', ne: '१. पहिला कार्डको क्रम लेख्नुहोस्' },
            en: 'Reorder the 4 scrambled bullets on scrap paper (1 Occasion → 2 Reasons → 3 Safety & removal → 4 Polite reply request) before drafting.',
            ne: 'लेख्नुअघि छरिएका ४ बुँदाको सही क्रम मिलाउनुहोस् (१ विषय → २ कारण → ३ सुरक्षित जडान/हटाउने → ४ शिष्ट अन्त्य)।',
          },
          {
            label: { en: '2. Anticipate worries', ne: '२. घरधनीको चिन्ता पहिल्यै समेट्नुहोस्' },
            en: 'Win full Content points by stating concrete facts: no facade drilling, storm-tested clamps, electrician check, and clean removal on move-out.',
            ne: 'भित्तामा प्वाल नपार्ने, बलियो क्ल्याम्प, इलेक्ट्रीसियन जाँच र कोठा छोड्दा सफासँग हटाउने ठोस कुरा लेखे पूरा अंक आउँछ।',
          },
          {
            label: { en: '3. Check formal frame', ne: '३. औपचारिक ढाँचा जाँच्नुहोस्' },
            en: 'Verify “Betreff:”, “Sehr geehrte Frau …,”, lowercase next word, polite Konjunktiv II, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, “Sehr geehrte Frau …,”, कमा (,) पछि सानो अक्षर र अन्त्यमा “Mit freundlichen Grüßen” + पूरा नाम जाँच्नुहोस्।',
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
        promptTitle: 'Thema: Klimaschutz im eigenen Alltag – Energie sparen, Mobilität ändern, Konsum reduzieren oder politisch engagieren?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, im eigenen Alltag zum Klimaschutz beizutragen.',
            cue: 'Energie sparen · Mobilität ändern · Konsum reduzieren · politisch engagieren',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (konkrete Umsetzung, Aufwand, Kosten und Alltagstauglichkeit).',
            cue: 'Fokus: z. B. Mobilität im Alltag ändern (Rad, ÖPNV, Zug statt Kurzstreckenflug)',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und praktischen Grenzen dieser gewählten Möglichkeit sachlich gegeneinander ab.',
            cue: 'Einerseits (große CO2-Ersparnis, günstiger, gesünder) … andererseits (schwacher ÖPNV auf dem Land, Zeitaufwand)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie souverän auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Danke für deinen klaren Vortrag! Wie gehst du denn persönlich damit um, wenn du deine Familie weit weg in Nepal besuchen möchtest? Dorthin kann man ja unmöglich mit dem Zug fahren.',
            en: 'Thanks for your clear talk! How do you handle it personally when you want to visit your family far away in Nepal? You obviously cannot take a train there.',
            ne: 'तपाईंको स्पष्ट प्रस्तुतिको लागि धन्यवाद! नेपालमा रहेको परिवार भेट्न जानुपर्दा चाहिँ व्यक्तिगत रूपमा कसरी व्यवस्थापन गर्नुहुन्छ नि? त्यहाँ त रेलमा जान मिल्दैन।',
          },
          {
            speaker: 'Prüferin (Frau Lindemann)',
            gender: 'female',
            de: 'Viele Menschen fragen sich resigniert, ob das eigene Energiesparen überhaupt etwas bewirkt, solange große Industrienationen weiterhin gewaltige Mengen Treibhausgase ausstoßen. Was entgegnen Sie solchen Zweifeln?',
            en: 'Many people ask with resignation whether saving energy individually even achieves anything while major industrial nations keep emitting huge amounts of greenhouse gases. How do you respond to such doubts?',
            ne: 'ठूला औद्योगिक देशहरूले ठूलो मात्रामा हरितगृह ग्यास फालिरहँदा व्यक्तिगत रूपमा ऊर्जा बचाएर के नै हुन्छ र भनेर धेरै मान्छे निराश हुन्छन्। यस्ता शंकालाई तपाईं के जवाफ दिनुहुन्छ?',
          },
          {
            speaker: 'Prüfer (Herr Krause)',
            gender: 'male',
            de: 'Wenn jemand in einer kleinen Mietwohnung morgen ohne große Investition anfangen möchte: Welche einzelne Energiesparmaßnahme bringt Ihrer Erfahrung nach am schnellsten ein spürbares Ergebnis?',
            en: 'If someone in a small rented flat wants to start tomorrow without a big investment, which single energy-saving measure brings the quickest noticeable result in your experience?',
            ne: 'सानो भाडाको कोठामा बस्ने कसैले ठूलो खर्च नगरी भोलिदेखि नै सुरु गर्न चाहे, तपाईंको अनुभवमा कुन एउटा उपायले सबैभन्दा छिटो स्पष्ट नतिजा दिन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute der Frage nachgehen, wie wir im eigenen Alltag möglichst wirksam zum Klimaschutz beitragen können. Dafür stehen uns im Wesentlichen vier große Wege offen: Wir können zu Hause bewusst Energie sparen, unsere tägliche Mobilität umstellen, unseren Konsum bei Kleidung, Elektronik und Fleisch reduzieren oder uns lokal in einer Energiegenossenschaft beziehungsweise politisch für bessere Regeln engagieren.',
            marks: [
              ['In meinem Vortrag möchte ich heute der Frage nachgehen', 'clue'],
              ['zu Hause bewusst Energie sparen, unsere tägliche Mobilität umstellen, unseren Konsum bei Kleidung, Elektronik und Fleisch reduzieren oder uns lokal in einer Energiegenossenschaft beziehungsweise politisch für bessere Regeln engagieren', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich die Umstellung der eigenen Mobilität, weil der Verkehr in Deutschland einen besonders großen Anteil an den persönlichen Emissionen hat. Konkret bedeutet das im Alltag, kurze Wege unter fünf Kilometern mit dem Fahrrad statt mit dem Auto zurückzulegen, für den Arbeitsweg öffentliche Verkehrsmittel mit dem Deutschlandticket zu nutzen und innerhalb Europas statt eines Kurzstreckenflugs lieber den Schnellzug oder Nachtzug zu wählen. Für sperrige Transporte reicht in vielen Städten inzwischen ein geteiltes Auto über Carsharing.',
            marks: [
              ['Genauer vorstellen möchte ich die Umstellung der eigenen Mobilität', 'clue'],
              ['kurze Wege unter fünf Kilometern mit dem Fahrrad statt mit dem Auto zurückzulegen, für den Arbeitsweg öffentliche Verkehrsmittel mit dem Deutschlandticket zu nutzen und innerhalb Europas statt eines Kurzstreckenflugs lieber den Schnellzug oder Nachtzug zu wählen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieses Weges. Ein riesiger Vorteil besteht darin, dass der Verzicht auf ein eigenes Auto und auf kurze Flüge extrem viel Kohlendioxid einspart, mehrere tausend Euro im Jahr für Versicherung und Treibstoff schont und durch regelmäßiges Radfahren nebenbei die Gesundheit fördert. Auf der anderen Seite stößt man im ländlichen Raum schnell an Grenzen, wenn abends kaum noch Busse fahren oder Züge unpünktlich sind; außerdem erfordert das Reisen mit der Bahn bei längeren Strecken oft deutlich mehr Zeit und Planung. Zusammenfassend ist eine klimafreundliche Mobilität dort, wo gute Verbindungen bestehen, einer der wirksamsten Hebel im Alltag. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieses Weges', 'clue'],
              ['extrem viel Kohlendioxid einspart, mehrere tausend Euro im Jahr für Versicherung und Treibstoff schont und durch regelmäßiges Radfahren nebenbei die Gesundheit fördert', 'answer'],
              ['Auf der anderen Seite stößt man im ländlichen Raum schnell an Grenzen, wenn abends kaum noch Busse fahren oder Züge unpünktlich sind', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Danke für deinen klaren Vortrag! Wie gehst du denn persönlich damit um, wenn du deine Familie weit weg in Nepal besuchen möchtest? Dorthin kann man ja unmöglich mit dem Zug fahren.',
            marks: [
              ['deine Familie weit weg in Nepal besuchen möchtest', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr berechtigte Frage, Daniel! Bei einem Familienbesuch in Nepal gibt es tatsächlich keine realistische Alternative zum Flugzeug. Deshalb trenne ich bewusst zwischen unvermeidbaren Fernreisen und vermeidbaren Kurztrips: Statt zweimal im Jahr für nur zehn Tage zu fliegen, lege ich meine Urlaubstage zusammen und reise seltener, bleibe dafür aber vier Wochen bei meiner Familie. Im Gegenzug verzichte ich innerhalb Europas komplett auf Kurzstreckenflüge.',
            marks: [
              ['Das ist eine sehr berechtigte Frage', 'clue'],
              ['lege ich meine Urlaubstage zusammen und reise seltener, bleibe dafür aber vier Wochen bei meiner Familie', 'answer'],
              ['verzichte ich innerhalb Europas komplett auf Kurzstreckenflüge', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Lindemann)',
            gender: 'female',
            de: 'Viele Menschen fragen sich resigniert, ob das eigene Energiesparen überhaupt etwas bewirkt, solange große Industrienationen weiterhin gewaltige Mengen Treibhausgase ausstoßen. Was entgegnen Sie solchen Zweifeln?',
            marks: [
              ['ob das eigene Energiesparen überhaupt etwas bewirkt', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Diese Skepsis kann ich gut nachvollziehen, denn niemand rettet das Weltklima im Alleingang. Trotzdem halte ich persönliches Handeln für unverzichtbar: Wenn Millionen Haushalte echten Ökostrom wählen, Balkonkraftwerke nutzen und häufiger Bahn fahren, schaffen wir erst die wirtschaftliche Nachfrage für saubere Technologien und signalisieren der Politik deutlich, dass mutige Klimaschutzgesetze von der Gesellschaft mitgetragen werden.',
            marks: [
              ['Diese Skepsis kann ich gut nachvollziehen', 'clue'],
              ['schaffen wir erst die wirtschaftliche Nachfrage für saubere Technologien und signalisieren der Politik deutlich, dass mutige Klimaschutzgesetze von der Gesellschaft mitgetragen werden', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot only short keywords in your 15-minute prep and speak freely from them. Signal every transition aloud (“Genauer vorstellen möchte ich …”, “Kommen wir nun zu den Vor- und Nachteilen …”), and answer both partner and examiner follow-ups with concrete, balanced reasoning.',
          ne: '१५ मिनेटको तयारीमा मुख्य शब्द मात्र टिपेर स्वतन्त्र रूपमा बोल्नुहोस्। हरेक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी तथा परीक्षक दुवैको प्रश्नमा ठोस र सन्तुलित तर्क दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 keyword boxes for your Teil 1 talk and reserve 7 minutes for your Teil 2 flight-budget debate.',
            ne: 'भाग १ का ४ बुँदाका मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost clearly', ne: '२. स्पष्ट संकेत शब्द बोल्नुहोस्' },
            en: 'Announce your chosen focus and your pro/contra switch aloud so examiners can follow your B2 structure effortlessly.',
            ne: 'आफूले छानेको मुख्य विकल्प र फाइदा-बेफाइदाको मोड स्पष्ट बोलेर सुनाउनुहोस् ताकि परीक्षकलाई संरचना पछ्याउन सजिलो होस्।',
          },
          {
            label: { en: '3. Answer Q&A deeply', ne: '३. प्रश्नोत्तरमा गहिरो जवाफ दिनुहोस्' },
            en: 'Acknowledge each question warmly (“Das ist eine sehr berechtigte Frage …”) and respond in 2–3 structured sentences with a concrete example.',
            ne: '“Das ist eine sehr berechtigte Frage …” बाट सुरु गरेर ठोस उदाहरणसहित २–३ स्पष्ट वाक्यमा जवाफ दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollte jeder Bürger ein festes jährliches CO2-Budget für Flugreisen erhalten?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob ein festes jährliches CO2-Budget für Flugreisen sinnvoll ist oder nicht.',
            cue: 'Ich bin der Überzeugung … / Ein starres Budget halte ich für problematisch …',
          },
          {
            head: '2. Klimagerechtigkeit (Pro)',
            prompt: 'Fliegen verursacht extrem hohe Emissionen · wenige Vielflieger erzeugen den Großteil · fairer als bloße Ticket-Aufschläge, die Reiche kaum bremsen.',
            cue: 'Soziale Fairness & klare Grenze',
          },
          {
            head: '3. Freiheit, Familie & Aufwand (Kontra)',
            prompt: 'Menschen mit Familie im Ausland · hoher Verwaltungs- und Datenschutzaufwand · Ausweichen auf Flughäfen in Nachbarländern.',
            cue: 'Härtefälle, Datenschutz & Umgehung',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Bedenken Ihres Partners direkt auf und einigen Sie sich in der letzten Minute auf eine praktikable Lösung.',
            cue: 'Könnten wir uns auf folgenden Mittelweg einigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Aber denk doch mal an Menschen, deren Eltern oder Großeltern im Ausland leben, zum Beispiel in Asien oder Südamerika! Ein einziger Langstreckenflug würde ihr gesamtes Jahresbudget aufbrauchen – das wäre doch völlig unfair.',
            en: 'But think about people whose parents or grandparents live abroad, for example in Asia or South America! One single long-haul flight would use up their entire annual budget — that would be completely unfair.',
            ne: 'तर एसिया वा दक्षिण अमेरिकाजस्ता विदेशमा आमाबाबु वा हजुरबुबा-हजुरआमा हुने मान्छेबारे सोच्नुस् त! एउटै लामो उडानले वर्षभरिको बजेट सकिन्छ — यो त पूरै अन्याय हुन्छ नि।',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Und wer soll diese Millionen persönlichen Flugkonten überhaupt kontrollieren? Das führt zu gewaltiger Bürokratie, gefährdet den Datenschutz, und viele Deutsche fahren dann einfach über die Grenze und fliegen ab Amsterdam oder Zürich.',
            en: 'And who is supposed to monitor millions of personal flight accounts anyway? That leads to huge bureaucracy, threatens data privacy, and many Germans will simply drive across the border and fly from Amsterdam or Zurich.',
            ne: 'अनि ती लाखौँ व्यक्तिगत उडान खाता कसले जाँच्ने? यसले ठूलो प्रशासनिक झन्झट र प्राइभेसीको खतरा बढाउँछ, अनि धेरै जर्मनहरू सिमाना नाघेर एम्स्टर्डम वा ज्युरिचबाट उडिहाल्छन् नि।',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Wäre es nicht viel einfacher und freiheitlicher, europaweit eine angemessene Kerosinsteuer einzuführen und das Geld direkt in schnellere und günstigere europäische Nachtzüge zu stecken?',
            en: 'Wouldn’t it be much simpler and freer to introduce a fair Europe-wide kerosene tax and invest the money directly into faster, cheaper European night trains?',
            ne: 'व्यक्तिगत स्वतन्त्रतामा रोक लगाउनुको सट्टा युरोपभरि हवाई इन्धनमा उचित कर लगाएर त्यो पैसा छिटो र सस्तो युरोपेली नाइट ट्रेनमा लगानी गर्नु अझ सजिलो हुँदैन र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt in unsere Streitfrage einsteigen. Grundsätzlich befürworte ich die Idee einer klaren jährlichen CO2-Grenze für Flugreisen. Der Luftverkehr verursacht pro Passagier gewaltige Klimaschäden, und Statistiken zeigen, dass eine kleine Minderheit von Vielfliegern für den Großteil der Emissionen verantwortlich ist. Während einfache Preiserhöhungen wohlhabende Reisende kaum bremsen, sorgt ein gleiches Grundbudget für deutlich mehr soziale Gerechtigkeit.',
            marks: [
              ['Grundsätzlich befürworte ich die Idee einer klaren jährlichen CO2-Grenze für Flugreisen', 'answer'],
              ['dass eine kleine Minderheit von Vielfliegern für den Großteil der Emissionen verantwortlich ist', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Den Gedanken der Klimagerechtigkeit kann ich zwar gut nachvollziehen, aber ein festes Jahresbudget pro Person halte ich für zu starr. Denk nur an Menschen mit Familie im Ausland – etwa in Nepal, Brasilien oder der Türkei. Ein einziger Familienbesuch über große Distanz sprengt sofort das ganze Jahreskonto, obwohl diese Menschen im Alltag vielleicht gar kein Auto besitzen.',
            marks: [
              ['Den Gedanken der Klimagerechtigkeit kann ich zwar gut nachvollziehen, aber', 'clue'],
              ['Ein einziger Familienbesuch über große Distanz sprengt sofort das ganze Jahreskonto', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen Punkt an, der mich selbst ganz persönlich betrifft – natürlich dürfen feste Regeln keine internationalen Familien trennen. Genau deshalb müsste ein Budget flexibel über zwei oder drei Jahre ansparbar sein. Wer zwei Jahre lang gar nicht fliegt, könnte sein Guthaben problemlos für eine lange Familienreise sammeln, während zwölf kurze Wochenendflüge im Jahr wirksam gebremst würden.',
            marks: [
              ['Da sprichst du einen Punkt an, der mich selbst ganz persönlich betrifft', 'clue'],
              ['müsste ein Budget flexibel über zwei oder drei Jahre ansparbar sein', 'answer'],
              ['während zwölf kurze Wochenendflüge im Jahr wirksam gebremst würden', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Das Ansparen lindert zwar die Härte für Familien, aber mein zweiter Einwand bleibt: Wie willst du Millionen persönliche Flugkonten ohne riesigen Überwachungsapparat kontrollieren? Und solange nur Deutschland so ein System einführt, weichen Reisende einfach auf Flughäfen wie Amsterdam, Prag oder Zürich aus. Eine europaweite Kerosinsteuer und bezahlbare Nachtzüge erscheinen mir da wesentlich wirksamer.',
            marks: [
              ['ohne riesigen Überwachungsapparat kontrollieren', 'trap'],
              ['weichen Reisende einfach auf Flughäfen wie Amsterdam, Prag oder Zürich aus', 'clue'],
              ['Eine europaweite Kerosinsteuer und bezahlbare Nachtzüge', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Dieses Argument überzeugt mich wirklich – ein deutscher Alleingang mit staatlichen Überwachungskonten wäre tatsächlich unpraktisch. Wie wäre folgender europäischer Kompromiss: Statt eines starren Verbots führen wir in der gesamten Europäischen Union eine gestaffelte Vielfliegerabgabe ein. Der erste Hin- und Rückflug pro Jahr bleibt völlig abgabenfrei, sodass Urlaub und Familienbesuche bezahlbar bleiben; erst ab dem dritten Flug innerhalb von zwölf Monaten steigt die Abgabe deutlich an, und jeder einzelne Euro fließt zweckgebunden in günstige europäische Schnell- und Nachtzüge.',
            marks: [
              ['Dieses Argument überzeugt mich wirklich', 'clue'],
              ['Wie wäre folgender europäischer Kompromiss', 'clue'],
              ['eine gestaffelte Vielfliegerabgabe ein. Der erste Hin- und Rückflug pro Jahr bleibt völlig abgabenfrei', 'answer'],
              ['jeder einzelne Euro fließt zweckgebunden in günstige europäische Schnell- und Nachtzüge', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Mit diesem Mittelweg bin ich voll und ganz einverstanden! So schützen wir internationale Familien und Gelegenheitsreisende, vermeiden strenge persönliche Überwachung, verhindern das Ausweichen ins Nachbarland und finanzieren endlich attraktive Bahnverbindungen. Halten wir das als unser gemeinsames Ergebnis fest.',
            marks: [
              ['Mit diesem Mittelweg bin ich voll und ganz einverstanden', 'clue'],
              ['Halten wir das als unser gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Top B2 Interaction scores come from directly picking up your partner’s last argument (“Da sprichst du einen Punkt an …”, “Dieses Argument überzeugt mich wirklich …”) before adjusting your proposal into a concrete, mutually acceptable compromise.',
          ne: 'साथीको भर्खरैको तर्क सिधै समातेर (“Da sprichst du einen Punkt an …”, “Dieses Argument überzeugt mich wirklich …”) जवाफ फर्काए र अन्त्यमा दुवैलाई मान्य हुने ठोस सम्झौता निकाले B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both angles', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Note 2 strong points for your position, 2 likely partner objections (e.g. families abroad, bureaucracy), and 1 workable middle-ground idea.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति (विदेशका परिवार, प्रशासनिक झन्झट) र १ व्यावहारिक बीचको उपाय टिप्नुहोस्।',
          },
          {
            label: { en: '2. React before countering', ne: '२. पहिला प्रतिक्रिया अनि प्रतिवाद' },
            en: 'Keep each turn to 30–40 seconds, validate your partner’s concern first, and then introduce your next argument cleanly.',
            ne: 'एक पालो ३०–४० सेकेन्ड मात्र बोल्नुहोस्: पहिला साथीको चासो बुझेको जनाउनुहोस् अनि मात्र आफ्नो अर्को तर्क राख्नुहोस्।',
          },
          {
            label: { en: '3. Land a clear deal', ne: '३. स्पष्ट सहमतिमा टुंग्याउनुहोस्' },
            en: 'In minute 4, bridge both viewpoints with “Wie wäre folgender Kompromiss …” so both speakers finish decisively together.',
            ne: 'चौथो मिनेटमा “Wie wäre folgender Kompromiss …” भनेर दुवै पक्षको सहमतिसहित स्पष्ट निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_09
