// Full Official-Length Goethe-Zertifikat B2 (2025 Format) Examination.
// Übungssatz 02 · Umwelt & Stadtentwicklung
// 30 Hören · 30 Lesen · 2 Schreiben · 2 Sprechen — 100% original exam-calibrated German.

export const MOCK_B2_02 = {
  id: 'b2-02',
  level: 'b2',
  title: 'Übungssatz 02 · Umwelt & Stadtentwicklung',

  // ===========================================================================
  // MODUL HÖREN · 40 Minuten + 5 Minuten Übertragungszeit · 30 Aufgaben
  // ===========================================================================
  hoeren: {
    minutes: 40,
    transferMin: 5,
    parts: [
      // -----------------------------------------------------------------------
      // HÖREN TEIL 1 · Fünf Gespräche (1× EINMAL · 5 Clips × 2 Aufgaben = 10)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Fünf Gespräche',
        plays: 1,
        preReadSec: 15,
        directionsDe:
          'Sie hören fünf Gespräche. Zu jedem Text gibt es zwei Aufgaben. Entscheiden Sie bei jedem Text, ob die Aussage richtig oder falsch ist, und wählen Sie bei der zweiten Aufgabe die richtige Lösung (a, b oder c). Sie hören jeden Text nur EINMAL.',
        beispiel: [
          {
            num: '0a',
            format: 'rf',
            prompt: 'Die Sprecherin fährt seit diesem Frühjahr wieder mit dem eigenen Wagen zur Arbeit.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: 'Richtig' },
              { key: 'Falsch', label: 'Falsch', text: 'Falsch' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Was stört den Sprecher am neuen Quartiersparkhaus?',
            options: [
              { key: 'a', label: 'a', text: 'Es liegt zu weit vom Bahnhof entfernt.' },
              { key: 'b', label: 'b', text: 'Die monatliche Gebühr wurde kurzfristig erhöht.' },
              { key: 'c', label: 'c', text: 'Es gibt dort noch keine Steckdosen für Elektroautos.' },
            ],
            answer: 'b',
          },
        ],
        clips: [
          // Text 1: Car-free downtown delivery logistics (Augsburg Altstadt)
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Sag mal, Katrin, seit letzten Monat ist die gesamte Maximilianstraße bei euch in der Altstadt ja für private Autos gesperrt. Merkt ihr in eurer Bäckerei schon einen Rückgang bei den Stammkunden?',
                marks: [
                  ['gesamte Maximilianstraße bei euch in der Altstadt ja für private Autos gesperrt', 'clue'],
                  ['Rückgang bei den Stammkunden', 'trap'],
                ],
              },
              {
                speaker: 'Katrin',
                gender: 'female',
                de: 'Vor der Umstellung hatte mein Chef genau davor große Angst, und an den ersten beiden Tagen war es tatsächlich ungewohnt ruhig. Inzwischen stehen die Leute morgens sogar länger Schlange als früher, weil plötzlich viel mehr Menschen zu Fuß durch die Straße gehen und draußen auf den neuen Bänken ihren Kaffee trinken.',
                marks: [
                  ['hatte mein Chef genau davor große Angst', 'trap'],
                  ['stehen die Leute morgens sogar länger Schlange als früher', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Das klingt ja hervorragend! Dann läuft die Belieferung mit Mehl und Kisten über die neuen Lastenräder vom Stadtrand-Depot wohl auch reibungslos?',
                marks: [
                  ['Belieferung mit Mehl und Kisten über die neuen Lastenräder', 'clue'],
                ],
              },
              {
                speaker: 'Katrin',
                gender: 'female',
                de: 'Die Fahrer sind zuverlässig und die Kosten übernimmt im Testjahr komplett die Stadt, da kann man nicht meckern. Was uns allerdings wirklich Kopfzerbrechen bereitet, ist das Zeitfenster: Die großen Kühlfahrzeuge dürfen nur noch bis halb sieben morgens rein, und unsere Molkerei schafft es auf ihrer Tour aus dem Umland kaum jemals so früh bis zu uns.',
                marks: [
                  ['Kosten übernimmt im Testjahr komplett die Stadt', 'trap'],
                  ['Was uns allerdings wirklich Kopfzerbrechen bereitet, ist das Zeitfenster', 'clue'],
                  ['dürfen nur noch bis halb sieben morgens rein, und unsere Molkerei schafft es auf ihrer Tour aus dem Umland kaum jemals so früh', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'In Katrins Bäckerei kommen seit der Straßensperrung weniger Kundinnen und Kunden als zuvor.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: 'Richtig' },
                  { key: 'Falsch', label: 'Falsch', text: 'Falsch' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Erwartung-vs.-Realität-Falle',
                  en: 'Fear-vs.-reality trap',
                  ne: 'डर र वास्तविकता बीचको जाल',
                },
                evidence: 'Inzwischen stehen die Leute morgens sogar länger Schlange als früher',
                explain: {
                  en: 'Her boss feared losing regulars and the first two days were quiet, but now morning lines are actually LONGER than before.',
                  ne: 'सुरुमा उनको हाकिम डराएका थिए र पहिलो दुई दिन सुनसान थियो, तर अहिले पहिलेभन्दा अझ लामो लाइन लाग्छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Welches Problem erwähnt Katrin bei der Warenlieferung?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Miete für die städtischen Lastenräder ist der Bäckerei zu hoch.' },
                  { key: 'b', label: 'b', text: 'Die vorgeschriebene Lieferzeit am frühen Morgen ist für einen Zulieferer zu knapp.' },
                  { key: 'c', label: 'c', text: 'Die Fahrer vom Stadtrand-Depot kommen oft unpünktlich an.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinungs- & Ausschluss-Falle',
                  en: 'Ruled-out-option trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Die großen Kühlfahrzeuge dürfen nur noch bis halb sieben morgens rein, und unsere Molkerei schafft es auf ihrer Tour aus dem Umland kaum jemals so früh bis zu uns.',
                explain: {
                  en: 'The city pays for the cargo bikes during the trial and the drivers are reliable; the real headache is the 6:30 a.m. cut-off that the dairy supplier struggles to meet.',
                  ne: 'लास्टेनराडको खर्च सहरले तिर्छ र चालक पनि भरपर्दा छन्; मुख्य समस्या चाहिँ बिहान ६:३० को समयसीमा हो, जसमा डेरीको गाडी आइपुग्न भ्याउँदैन।',
                },
              },
            ],
          },

          // Text 2: Food waste & surplus app (Lakshmi Shrestha & Timo)
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Hey Lakshmi, was schleppst du denn da für eine riesige Papiertüte in unsere WG-Küche? Du warst doch gestern erst im Supermarkt!',
                marks: [
                  ['riesige Papiertüte in unsere WG-Küche', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Das ist eine Überraschungstüte aus der Bio-Bäckerei um die Ecke. Ich habe mir letzte Woche diese App heruntergeladen, über die Läden kurz vor Ladenschluss übrig gebliebene Ware zum Drittel des Preises abgeben. Heute waren zwei Vollkornbrote, vier Brötchen und sogar ein Stück Pflaumenkuchen drin.',
                marks: [
                  ['übrig gebliebene Ware zum Drittel des Preises abgeben', 'answer'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Genial! Und hast du eigentlich auch schon diesen öffentlichen Fairteiler-Kühlschrank im Stadtteilzentrum ausprobiert? Ein Kumpel meinte, dort müsse man sich vorher als Mitglied anmelden.',
                marks: [
                  ['öffentlichen Fairteiler-Kühlschrank im Stadtteilzentrum', 'clue'],
                  ['vorher als Mitglied anmelden', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Nein, da darf wirklich jede und jeder ohne Anmeldung Lebensmittel hineinlegen oder herausnehmen, solange alles ordentlich verpackt ist. Nur bei rohem Fleisch und leicht verderblichen Milchprodukten sind die Regeln streng: Die dürfen aus Hygienegründen grundsätzlich nicht in den Schrank. Alles andere, wie Gemüse oder trockene Nudeln, wird dort meist innerhalb einer Stunde abgeholt.',
                marks: [
                  ['ohne Anmeldung Lebensmittel hineinlegen oder herausnehmen', 'trap'],
                  ['bei rohem Fleisch und leicht verderblichen Milchprodukten sind die Regeln streng', 'clue'],
                  ['dürfen aus Hygienegründen grundsätzlich nicht in den Schrank', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Lakshmi hat Backwaren über eine App günstiger gekauft, die sonst weggeworfen worden wären.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: 'Richtig' },
                  { key: 'Falsch', label: 'Falsch', text: 'Falsch' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Paraphrase-Erkennung',
                  en: 'Paraphrase recognition',
                  ne: 'अर्थ मिलानको पहिचान',
                },
                evidence: 'über die Läden kurz vor Ladenschluss übrig gebliebene Ware zum Drittel des Preises abgeben',
                explain: {
                  en: 'She used a surplus-food app where shops sell leftover baked goods right before closing at one-third of the normal price.',
                  ne: 'Lakshmi ले पसल बन्द हुनुअघि बाँकी रहेका रोटी–केक एक तिहाइ मूल्यमा दिने एपबाट किनेकी हुन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was gilt laut Lakshmi für den öffentlichen Kühlschrank im Stadtteilzentrum?',
                options: [
                  { key: 'a', label: 'a', text: 'Man braucht vor der ersten Nutzung einen Mitgliedsausweis.' },
                  { key: 'b', label: 'b', text: 'Dort bleiben Gemüse und Nudeln meistens mehrere Tage liegen.' },
                  { key: 'c', label: 'c', text: 'Bestimmte empfindliche Lebensmittel dürfen dort nicht hineingelegt werden.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gerücht-Korrektur-Falle',
                  en: 'Myth-correction trap',
                  ne: 'अफवाह सच्याउने जाल',
                },
                evidence: 'Nur bei rohem Fleisch und leicht verderblichen Milchprodukten sind die Regeln streng: Die dürfen aus Hygienegründen grundsätzlich nicht in den Schrank.',
                explain: {
                  en: 'No membership is required and veggies/pasta are picked up within an hour; only raw meat and perishable dairy are banned for hygiene reasons.',
                  ne: 'सदस्यता चाहिँदैन र तरकारी–नुडल्स एक घण्टामै सकिन्छन्; काँचो मासु र छिटो बिग्रने दुग्धजन्य चिज मात्र राख्न मनाही छ।',
                },
              },
            ],
          },

          // Text 3: Urban greening — depaving an office courtyard
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Frau Becker',
                gender: 'female',
                de: 'Herr Novak, haben Sie schon die Pläne am Schwarzen Brett gesehen? Unser grauer Innenhof soll im Herbst komplett umgestaltet werden – die alten Betonplatten kommen raus!',
                marks: [
                  ['alten Betonplatten kommen raus', 'clue'],
                ],
              },
              {
                speaker: 'Herr Novak',
                gender: 'male',
                de: 'Ja, ich war gestern sogar bei der Infoveranstaltung der Hausverwaltung. Viele aus dem dritten Stock dachten ja zuerst, dort würden einfach teure Zierbäume gepflanzt und die Nebenkosten würden sofort explodieren. Tatsächlich übernimmt das städtische Klimaanpassungsprogramm siebzig Prozent der Umbaukosten, sodass auf uns Mieter vorerst kein einziger Cent mehr zukommt.',
                marks: [
                  ['die Nebenkosten würden sofort explodieren', 'trap'],
                  ['übernimmt das städtische Klimaanpassungsprogramm siebzig Prozent der Umbaukosten', 'clue'],
                  ['sodass auf uns Mieter vorerst kein einziger Cent mehr zukommt', 'answer'],
                ],
              },
              {
                speaker: 'Frau Becker',
                gender: 'female',
                de: 'Wie beruhigend! Und fallen dann wirklich alle Fahrradständer im Hof weg, um Platz für Beete zu schaffen?',
                marks: [
                  ['alle Fahrradständer im Hof weg', 'trap'],
                ],
              },
              {
                speaker: 'Herr Novak',
                gender: 'male',
                de: 'Nein, die Stellplätze bleiben vollständig erhalten, sie werden nur an die Seitenwand verlegt und bekommen ein begrüntes Dach. In der Mitte entsteht dafür eine flache Mulde mit heimischen Gräsern, die bei starkem Regen das Wasser speichert, statt es direkt in die überlastete Kanalisation abzuleiten. Außerdem soll der Hof im Juli messbar kühler bleiben.',
                marks: [
                  ['Stellplätze bleiben vollständig erhalten', 'trap'],
                  ['flache Mulde mit heimischen Gräsern, die bei starkem Regen das Wasser speichert', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Durch die Begrünung des Innenhofs müssen die Mieterinnen und Mieter sofort deutlich höhere Nebenkosten zahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: 'Richtig' },
                  { key: 'Falsch', label: 'Falsch', text: 'Falsch' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gerücht-vs.-Fakt-Falle',
                  en: 'Rumor-vs.-fact trap',
                  ne: 'अफवाह र तथ्यको जाल',
                },
                evidence: 'Tatsächlich übernimmt das städtische Klimaanpassungsprogramm siebzig Prozent der Umbaukosten, sodass auf uns Mieter vorerst kein einziger Cent mehr zukommt.',
                explain: {
                  en: 'Third-floor tenants feared higher service charges, but city climate grants cover 70% and tenants pay not a single extra cent for now.',
                  ne: 'तेस्रो तलाका मान्छेले खर्च बढ्ने सोचेका थिए, तर सहरको अनुदानले ७०% बेहोर्छ र भाडावाललाई अहिले एक पैसा थप पर्दैन।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Welchen Zweck erfüllt die geplante Grünfläche in der Mitte des Hofs vor allem?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie soll Regenwasser auffangen und die Sommerhitze abmildern.' },
                  { key: 'b', label: 'b', text: 'Sie ersetzt die bisherigen Fahrradständer, die abgebaut werden.' },
                  { key: 'c', label: 'c', text: 'Sie dient als abgeschlossener Gemüsegarten für die Hausverwaltung.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Erhaltungs-Falle',
                  en: 'Preserved-feature trap',
                  ne: 'हटाइएको होइन सार्ने जाल',
                },
                evidence: 'In der Mitte entsteht dafür eine flache Mulde mit heimischen Gräsern, die bei starkem Regen das Wasser speichert, statt es direkt in die überlastete Kanalisation abzuleiten.',
                explain: {
                  en: 'The bike racks stay intact (just relocated under a green roof); the central planted hollow stores heavy rain and cools the courtyard in summer.',
                  ne: 'साइकल राख्ने ठाउँ हट्दैन, छेउमा सारिन्छ; बीचको हरियो खाडलले भारी वर्षाको पानी रोक्छ र गर्मीमा आँगन चिसो राख्छ।',
                },
              },
            ],
          },

          // Text 4: Bike highway commuting (Radschnellweg)
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Sven, du pendelst doch jetzt seit zwei Monaten über den neuen Radschnellweg von Darmstadt nach Frankfurt. Bist du wirklich schneller als früher mit der Regionalbahn?',
                marks: [
                  ['neuen Radschnellweg von Darmstadt nach Frankfurt', 'clue'],
                ],
              },
              {
                speaker: 'Sven',
                gender: 'male',
                de: 'Mit dem E-Bike brauche ich von Haustür zu Haustür knapp vierzig Minuten – das ist ungefähr genauso lang wie mit dem Zug, wenn man den Fußweg zum Bahnhof mitrechnet. Der riesige Unterschied ist aber, dass ich keine einzige Verspätung mehr habe und auf der vier Meter breiten Trasse fast ohne Ampelstopps durchrollen kann.',
                marks: [
                  ['ungefähr genauso lang wie mit dem Zug', 'clue'],
                  ['keine einzige Verspätung mehr habe und auf der vier Meter breiten Trasse fast ohne Ampelstopps durchrollen kann', 'answer'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Und was machst du im Winter, wenn es früh dunkel wird oder schneit? Auf normalen Feldwegen wird ja nie geräumt.',
                marks: [
                  ['im Winter, wenn es früh dunkel wird oder schneit', 'clue'],
                  ['Auf normalen Feldwegen wird ja nie geräumt', 'trap'],
                ],
              },
              {
                speaker: 'Sven',
                gender: 'male',
                de: 'Genau das war für mich anfangs auch der größte Zweifel. Aber dieser Radschnellweg ist komplett beleuchtet und gehört morgens ab sechs Uhr zur ersten Räumstufe des Winterdienstes, noch vor vielen Nebenstraßen. Nur ein Problem nervt mich bisher: An der großen Kreuzung kurz vor dem Stadtrand fehlt noch die angekündigte Brücke, sodass dort im Berufsverkehr alle warten müssen.',
                marks: [
                  ['komplett beleuchtet und gehört morgens ab sechs Uhr zur ersten Räumstufe des Winterdienstes', 'trap'],
                  ['Nur ein Problem nervt mich bisher', 'clue'],
                  ['An der großen Kreuzung kurz vor dem Stadtrand fehlt noch die angekündigte Brücke', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Sven schätzt am Radschnellweg vor allem, dass seine Fahrzeit verlässlich ist und kaum unterbrochen wird.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: 'Richtig' },
                  { key: 'Falsch', label: 'Falsch', text: 'Falsch' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Umschreibungs-Treffer',
                  en: 'Paraphrase match',
                  ne: 'अर्थ मिल्ने वाक्य',
                },
                evidence: 'Der riesige Unterschied ist aber, dass ich keine einzige Verspätung mehr habe und auf der vier Meter breiten Trasse fast ohne Ampelstopps durchrollen kann.',
                explain: {
                  en: 'Total travel time matches the train, but he highlights zero delays (“verlässlich”) and almost no traffic-light stops (“kaum unterbrochen”).',
                  ne: 'जम्मा समय ट्रेनजत्तिकै लाग्छ, तर उसले ढिलाइ नहुने र ट्राफिक बत्तीमा लगभग रोकिनु नपर्ने कुरा मुख्य फाइदा मान्छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Was bemängelt Sven an der Strecke bisher noch?',
                options: [
                  { key: 'a', label: 'a', text: 'Der Weg wird bei Schnee erst am späten Vormittag geräumt.' },
                  { key: 'b', label: 'b', text: 'Eine geplante Überführung an einer verkehrsreichen Kreuzung ist noch nicht fertig.' },
                  { key: 'c', label: 'c', text: 'Zwischen den Ortschaften gibt es keine Straßenbeleuchtung.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Kontrast- & Einschränkungs-Falle',
                  en: 'Resolved-worry trap',
                  ne: 'हटिसकेको शंकाको जाल',
                },
                evidence: 'An der großen Kreuzung kurz vor dem Stadtrand fehlt noch die angekündigte Brücke, sodass dort im Berufsverkehr alle warten müssen.',
                explain: {
                  en: 'Lighting and 6 a.m. winter snow clearing are already in place; his single complaint (“Nur ein Problem nervt mich”) is the missing promised bridge at a busy intersection.',
                  ne: 'बत्ती र बिहान ६ बजेको हिउँ सफा गर्ने व्यवस्था पहिले नै छ; उसलाई खट्किएको एउटै कुरा सहर छेउको व्यस्त चोकमा बन्न बाँकी पुल हो।',
                },
              },
            ],
          },

          // Text 5: Sustainable architecture — timber-hybrid renovation vs. demolition
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Hannah',
                gender: 'female',
                de: 'Herr Dr. Yilmaz, stimmt es, dass der alte Betontrakt unseres Studierendenwohnheims im Sommer abgerissen wird? Einige im Wohnheimrat machen sich Sorgen wegen des Lärms.',
                marks: [
                  ['alte Betontrakt unseres Studierendenwohnheims im Sommer abgerissen wird', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Yilmaz',
                gender: 'male',
                de: 'Nein, genau davon hat der Verwaltungsrat nach unserem Gutachten Abstand genommen. Ein Abriss hätte enorme Mengen Bauschutt erzeugt und die im Beton gebundene Energie zunichtegemacht. Stattdessen bleibt das tragende Betonskelett stehen, und wir setzen vorgefertigte Wandmodule aus regionalem Holz davor und zwei leichte Holzstockwerke oben drauf.',
                marks: [
                  ['genau davon hat der Verwaltungsrat nach unserem Gutachten Abstand genommen', 'answer'],
                  ['bleibt das tragende Betonskelett stehen, und wir setzen vorgefertigte Wandmodule aus regionalem Holz davor', 'clue'],
                ],
              },
              {
                speaker: 'Hannah',
                gender: 'female',
                de: 'Spannend! Aber müssen während der Aufstockung dann alle jetzigen Bewohner ausziehen, oder können die Zimmer in den unteren Etagen bewohnt bleiben?',
                marks: [
                  ['alle jetzigen Bewohner ausziehen', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Yilmaz',
                gender: 'male',
                de: 'Genau das ist der große Vorteil der Vorfertigung im Werk: Weil die Holzelemente per Kran in wenigen Wochen montiert werden und kaum Staub oder Nässe anfällt, können die Studierenden in den unteren drei Etagen bleiben. Nur das oberste Geschoss muss für rund zwei Monate in Übergangsapartments auf dem Nachbargrundstück umziehen.',
                marks: [
                  ['können die Studierenden in den unteren drei Etagen bleiben', 'trap'],
                  ['Nur das oberste Geschoss muss für rund zwei Monate in Übergangsapartments', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Der Verwaltungsrat hat entschieden, das alte Wohnheimgebäude komplett abzureißen und neu zu bauen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: 'Richtig' },
                  { key: 'Falsch', label: 'Falsch', text: 'Falsch' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Kehrtwende-Falle (Abstand nehmen)',
                  en: 'Decision-reversal trap',
                  ne: 'निर्णय बदलिएको जाल',
                },
                evidence: 'Nein, genau davon hat der Verwaltungsrat nach unserem Gutachten Abstand genommen.',
                explain: {
                  en: '“Abstand nehmen von” means stepping back from an idea — they keep the concrete core and renovate/extend it with prefabricated timber modules.',
                  ne: '“Abstand genommen” को अर्थ त्यो योजना छोडियो भन्ने हो — पुरानो कंक्रीट संरचना नफोरी काठका मोड्युल थपेर मर्मत गरिँदै छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Wer muss während der Bauarbeiten vorübergehend umziehen?',
                options: [
                  { key: 'a', label: 'a', text: 'Alle Bewohnerinnen und Bewohner des gesamten Gebäudes.' },
                  { key: 'b', label: 'b', text: 'Niemand, weil die Montage komplett nachts erfolgt.' },
                  { key: 'c', label: 'c', text: 'Ausschließlich die Personen aus der obersten Etage.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Alle-vs.-Teilgruppe-Falle',
                  en: 'All-vs.-subgroup trap',
                  ne: 'सबै र एक समूह छुट्याउने जाल',
                },
                evidence: 'Nur das oberste Geschoss muss für rund zwei Monate in Übergangsapartments auf dem Nachbargrundstück umziehen.',
                explain: {
                  en: 'Residents on the lower three floors can stay thanks to low-dust prefabrication; only the top floor moves out for about two months.',
                  ne: 'तलका तीन तलाका विद्यार्थी त्यहीँ बस्न पाउँछन्; माथिल्लो तलाका मात्र करिब दुई महिनाका लागि छेउको अपार्टमेन्टमा सर्नुपर्छ।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Radiointerview (2× ZWEIMAL · 12 Turns · 6 MC3 = 11–16)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Radiointerview',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören im Radio ein Interview mit dem Architekten Georg Lindemann über nachhaltiges Bauen und die Wiederverwendung von Baumaterialien. Wählen Sie bei jeder Aufgabe (11–16) die richtige Lösung (a, b oder c). Sie hören das Interview ZWEIMAL.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Worauf hat sich das Architekturbüro von Herrn Lindemann spezialisiert?',
          options: [
            { key: 'a', label: 'a', text: 'Auf den Neubau besonders hoher Bürogebäude.' },
            { key: 'b', label: 'b', text: 'Auf den Umbau bestehender Bauten und wiederverwertete Baustoffe.' },
            { key: 'c', label: 'c', text: 'Auf die Sanierung mittelalterlicher Kirchen.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Interview',
            turns: [
              {
                speaker: 'Klara Vogt',
                gender: 'female',
                de: 'Willkommen zu „Kultur und Raum“. Mein Gast heute ist der Architekt Georg Lindemann, der sich mit seinem Büro auf den Umbau bestehender Gebäude und wiederverwendete Baustoffe spezialisiert hat. Herr Lindemann, wenn man über Klimaschutz im Bausektor spricht, denken die meisten sofort an Solaranlagen und dicke Wärmedämmung. Reicht das nicht aus?',
                marks: [
                  ['Solaranlagen und dicke Wärmedämmung', 'trap'],
                ],
              },
              {
                speaker: 'Georg Lindemann',
                gender: 'male',
                de: 'Das greift leider viel zu kurz. Klar senken gute Fenster und Wärmepumpen den späteren Heizverbrauch. Aber wir übersehen dabei die sogenannte graue Energie – also all das Kohlendioxid, das schon beim Herstellen von Zement und Stahl sowie beim Abriss alter Gebäude freigesetzt wird. Ein scheinbar klimafreundlicher Neubau braucht oft vierzig Jahre, bis er die Emissionen seines eigenen Baus wieder eingespielt hat.',
                marks: [
                  ['Klar senken gute Fenster und Wärmepumpen den späteren Heizverbrauch', 'trap'],
                  ['übersehen dabei die sogenannte graue Energie', 'clue'],
                  ['braucht oft vierzig Jahre, bis er die Emissionen seines eigenen Baus wieder eingespielt hat', 'answer'],
                ],
              },
              {
                speaker: 'Klara Vogt',
                gender: 'female',
                de: 'Trotzdem werden mitten in unseren Städten noch immer solide Bürohäuser aus den siebziger Jahren abgerissen. Liegt das vor allem daran, dass ihre Statik zu schwach ist?',
                marks: [
                  ['ihre Statik zu schwach ist', 'trap'],
                ],
              },
              {
                speaker: 'Georg Lindemann',
                gender: 'male',
                de: 'Ganz im Gegenteil – die damaligen Betondecken wurden häufig sogar stabiler gebaut, als es heute üblich ist. Der eigentliche Grund ist rein wirtschaftlich und steuerlich: Investoren können einen Neubau oft bequemer kalkulieren, während der Umbau eines Altbaus mehr Planungszeit erfordert und beim Abriss die ökologischen Folgekosten schlicht nicht in der Rechnung auftauchen.',
                marks: [
                  ['Ganz im Gegenteil – die damaligen Betondecken wurden häufig sogar stabiler gebaut', 'trap'],
                  ['Der eigentliche Grund ist rein wirtschaftlich und steuerlich', 'clue'],
                  ['beim Abriss die ökologischen Folgekosten schlicht nicht in der Rechnung auftauchen', 'answer'],
                ],
              },
              {
                speaker: 'Klara Vogt',
                gender: 'female',
                de: 'Sie fordern daher, Häuser künftig als Materiallager zu betrachten. In Hannover haben Sie gerade eine ehemalige Druckerei in eine Grundschule verwandelt. Woher stammten die Bauteile?',
                marks: [
                  ['ehemalige Druckerei in eine Grundschule verwandelt', 'clue'],
                ],
              },
              {
                speaker: 'Georg Lindemann',
                gender: 'male',
                de: 'Wir haben zunächst genau erfasst, was im Gebäude selbst erhalten bleiben konnte, etwa die hohen Stahlträger. Fehlende Trennwände, Heizkörper und selbst vierzig voll funktionsfähige Türen kamen aus einem benachbarten Verwaltungsgebäude, das gerade entkernt wurde. Unsere größte Hürde war dabei überhaupt nicht die Qualität der alten Teile, sondern die Logistik: Man braucht bezahlbare Zwischenlager, weil Abriss und Einbau selten in derselben Woche stattfinden.',
                marks: [
                  ['überhaupt nicht die Qualität der alten Teile', 'trap'],
                  ['sondern die Logistik: Man braucht bezahlbare Zwischenlager, weil Abriss und Einbau selten in derselben Woche stattfinden', 'answer'],
                ],
              },
              {
                speaker: 'Klara Vogt',
                gender: 'female',
                de: 'Viele Bauherren schrecken vor gebrauchten Bauteilen zurück, weil sie Angst vor fehlender Gewährleistung haben. Wie lösen Sie diese rechtliche Frage?',
                marks: [
                  ['Angst vor fehlender Gewährleistung', 'clue'],
                ],
              },
              {
                speaker: 'Georg Lindemann',
                gender: 'male',
                de: 'Das ist in der Tat ein wunder Punkt im deutschen Baurecht. Bei tragenden Stahlträgern lassen wir unabhängige Materialprüfer die Festigkeit bescheinigen, das ist völlig routiniert. Bei weniger kritischen Elementen wie Türen oder Waschbecken wäre es eine riesige Erleichterung, wenn Kommunen bei öffentlichen Projekten klare Standards für geprüfte Zweitware anerkennen würden, statt immer nagelneue Zertifikate zu verlangen.',
                marks: [
                  ['Bei tragenden Stahlträgern lassen wir unabhängige Materialprüfer die Festigkeit bescheinigen', 'trap'],
                  ['wenn Kommunen bei öffentlichen Projekten klare Standards für geprüfte Zweitware anerkennen würden', 'answer'],
                ],
              },
              {
                speaker: 'Klara Vogt',
                gender: 'female',
                de: 'Und wie sieht es mit den Kosten aus? Wird das Bauen durch diese Kreislaufwirtschaft für Mieterinnen und Mieter nicht unbezahlbar?',
                marks: [
                  ['für Mieterinnen und Mieter nicht unbezahlbar', 'trap'],
                ],
              },
              {
                speaker: 'Georg Lindemann',
                gender: 'male',
                de: 'Die Arbeitsstunden für den vorsichtigen Rückbau sind tatsächlich etwas teurer als der Einsatz der Abrissbirne. Gleichzeitig sparen wir jedoch erhebliche Summen bei Entsorgungsgebühren und beim Einkauf neuer Rohstoffe, deren Preise zuletzt stark gestiegen sind. Unterm Strich lagen wir bei der Hannoveraner Schule knapp unter dem Budget eines vergleichbaren Neubaus.',
                marks: [
                  ['Die Arbeitsstunden für den vorsichtigen Rückbau sind tatsächlich etwas teurer', 'trap'],
                  ['lagen wir bei der Hannoveraner Schule knapp unter dem Budget eines vergleichbaren Neubaus', 'answer'],
                ],
              },
              {
                speaker: 'Klara Vogt',
                gender: 'female',
                de: 'Wenn Sie einen einzigen Wunsch an die Politik richten dürften, um nachhaltige Architektur schneller in die Breite zu bringen – welcher wäre das?',
                marks: [
                  ['einen einzigen Wunsch an die Politik', 'clue'],
                ],
              },
              {
                speaker: 'Georg Lindemann',
                gender: 'male',
                de: 'Ein starres Neubauverbot halte ich für realitätsfremd, schließlich fehlen in vielen Städten dringend Wohnungen. Viel wirksamer wäre eine verpflichtende Abrissgenehmigung: Wer ein intaktes Haus beseitigen will, sollte vorher transparent nachweisen müssen, warum ein Umbau technisch oder sozial nicht machbar ist. Allein diese Prüfung würde tausende solide Gebäude retten.',
                marks: [
                  ['Ein starres Neubauverbot halte ich für realitätsfremd', 'trap'],
                  ['Viel wirksamer wäre eine verpflichtende Abrissgenehmigung', 'clue'],
                  ['vorher transparent nachweisen müssen, warum ein Umbau technisch oder sozial nicht machbar ist', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was kritisiert Herr Lindemann an der üblichen Klimadebatte im Bausektor?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Emissionen aus Herstellung und Abriss werden dabei oft ausgeblendet.' },
                  { key: 'b', label: 'b', text: 'Wärmepumpen senken den Heizverbrauch deutlich weniger als versprochen.' },
                  { key: 'c', label: 'c', text: 'Moderne Fenster halten heute kürzer als vierzig Jahre.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zahlen- & Zugeständnis-Falle',
                  en: 'Concession & misplaced-number trap',
                  ne: 'स्वीकारोक्ति र संख्याको जाल',
                },
                evidence: 'Aber wir übersehen dabei die sogenannte graue Energie – also all das Kohlendioxid, das schon beim Herstellen von Zement und Stahl sowie beim Abriss alter Gebäude freigesetzt wird.',
                explain: {
                  en: 'He agrees heat pumps and windows save heating energy, but says people ignore “graue Energie” from producing cement/steel and demolishing old structures (40 years is the payback time for a new build’s emissions).',
                  ne: 'झ्याल र हिटपम्पले ऊर्जा बचाउने कुरा उनी मान्छन्, तर सिमेन्ट–स्टिल बनाउँदा र पुरानो घर भत्काउँदा निस्कने “graue Energie” बेवास्ता गरिन्छ भन्छन्।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Warum werden nach Einschätzung von Herrn Lindemann viele Bürogebäude der 1970er Jahre abgerissen?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil ihre alten Betondecken heutigen Sicherheitsregeln nicht mehr genügen.' },
                  { key: 'b', label: 'b', text: 'Weil es für Umbauten kaum qualifizierte Architekturbüros gibt.' },
                  { key: 'c', label: 'c', text: 'Weil Neubauten leichter zu kalkulieren sind und Umweltschäden beim Abriss nichts kosten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil-Falle (Host-Frage)',
                  en: 'Opposite-of-host-question trap',
                  ne: 'प्रस्तोताको प्रश्न उल्ट्याउने जाल',
                },
                evidence: 'Investoren können einen Neubau oft bequemer kalkulieren, während der Umbau eines Altbaus mehr Planungszeit erfordert und beim Abriss die ökologischen Folgekosten schlicht nicht in der Rechnung auftauchen.',
                explain: {
                  en: 'He rejects weak statics (“Ganz im Gegenteil — sogar stabiler”); the real cause is financial calculation and the fact that environmental damage of demolition carries no price tag.',
                  ne: 'पुरानो कंक्रीट कमजोर हुँदैन, बरु अझ बलियो हुन्छ; मुख्य कारण नयाँ निर्माणको हिसाब सजिलो हुनु र भत्काउँदाको वातावरणीय क्षति बिलमा नजोडिनु हो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was war beim Schulprojekt in Hannover die größte Schwierigkeit mit gebrauchten Bauteilen?',
                options: [
                  { key: 'a', label: 'a', text: 'Die alten Türen und Heizkörper waren technisch zu stark beschädigt.' },
                  { key: 'b', label: 'b', text: 'Es fehlte an günstigen Flächen, um die Teile bis zum Einbau aufzubewahren.' },
                  { key: 'c', label: 'c', text: 'Die hohen Stahlträger der Druckerei mussten komplett ersetzt werden.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Nicht-sondern-Falle',
                  en: 'Not-A-but-B trap',
                  ne: 'यो होइन बरु त्यो हो जाल',
                },
                evidence: 'Unsere größte Hürde war dabei überhaupt nicht die Qualität der alten Teile, sondern die Logistik: Man braucht bezahlbare Zwischenlager, weil Abriss und Einbau selten in derselben Woche stattfinden.',
                explain: {
                  en: 'Steel beams stayed and reused parts had solid quality; the real bottleneck was logistics and affordable interim storage (“Zwischenlager”).',
                  ne: 'पुराना सामानको गुणस्तर समस्या थिएन; भत्काउने र जडान गर्ने समय नमिल्दा सस्तो अस्थायी गोदाम (“Zwischenlager”) नपाउनु मुख्य बाधा थियो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Welche Lösung wünscht sich Herr Lindemann bei rechtlichen Fragen zu Zweitware?',
                options: [
                  { key: 'a', label: 'a', text: 'Städte sollen bei ihren Bauprojekten verbindliche Prüfstandards für gebrauchte Teile akzeptieren.' },
                  { key: 'b', label: 'b', text: 'Tragende Stahlträger sollten künftig gar nicht mehr wiederverwendet werden.' },
                  { key: 'c', label: 'c', text: 'Private Mieter sollen schriftlich auf jegliche Garantie verzichten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Kontrast-Falle',
                  en: 'Routine-vs.-wish trap',
                  ne: 'नियमित प्रक्रिया र सुझाव छुट्याउने जाल',
                },
                evidence: 'wenn Kommunen bei öffentlichen Projekten klare Standards für geprüfte Zweitware anerkennen würden, statt immer nagelneue Zertifikate zu verlangen.',
                explain: {
                  en: 'Testing load-bearing steel is already routine; for items like doors and sinks, he wants municipalities to accept clear standards for inspected reused goods.',
                  ne: 'स्टिलको जाँच नियमित भइसकेको छ; ढोका वा बेसिन जस्ता दोस्रो हातका सामानका लागि नगरपालिकाले स्पष्ट मापदण्ड स्विकारून् भन्ने उनको चाहना छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wie fielen die Gesamtkosten beim Umbau der Schule in Hannover aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Deutlich höher als bei einem Neubau wegen der langen Arbeitszeit.' },
                  { key: 'b', label: 'b', text: 'Genau doppelt so hoch wie ursprünglich von der Stadt geplant.' },
                  { key: 'c', label: 'c', text: 'Leicht unter den Kosten eines entsprechenden Neubaus.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Teilfaktor-vs.-Endbilanz-Falle',
                  en: 'Single-cost vs. net-total trap',
                  ne: 'एउटा खर्च र कुल नतिजाको जाल',
                },
                evidence: 'Unterm Strich lagen wir bei der Hannoveraner Schule knapp unter dem Budget eines vergleichbaren Neubaus.',
                explain: {
                  en: 'Labor for careful dismantling costs slightly more, but savings on disposal fees and pricey new raw materials kept the net total just under a comparable new build.',
                  ne: 'होसियारीपूर्वक खोल्न श्रम अलि महँगो परे पनि फोहोर व्यवस्थापन र नयाँ सामानको खर्च बच्दा कुल लागत नयाँ भवनभन्दा अलिकति कम पर्‍यो।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welche politische Maßnahme befürwortet Herr Lindemann am Ende des Gesprächs?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein bundesweites Verbot für alle Neubauten in Großstädten.' },
                  { key: 'b', label: 'b', text: 'Eine Pflicht, vor jedem Abriss die Unmöglichkeit eines Umbaus zu belegen.' },
                  { key: 'c', label: 'c', text: 'Höhere Steuern für Architekturbüros ohne Erfahrung im Altbau.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnter-Vorschlag-Falle',
                  en: 'Dismissed-extreme trap',
                  ne: 'अस्वीकार गरिएको कडा उपायको जाल',
                },
                evidence: 'Wer ein intaktes Haus beseitigen will, sollte vorher transparent nachweisen müssen, warum ein Umbau technisch oder sozial nicht machbar ist.',
                explain: {
                  en: 'He calls a rigid new-build ban unrealistic because cities need housing; instead he backs mandatory demolition permits requiring proof that renovation is unworkable.',
                  ne: 'नयाँ निर्माण पूरै रोक्नु अव्यावहारिक हुन्छ; त्यसको सट्टा भत्काउनुअघि मर्मत किन सम्भव छैन प्रमाणित गर्ने अनिवार्य अनुमति नियम चाहिन्छ भन्छन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Gesprächsrunde (1× EINMAL · 3 Sprecher a/b/c · 6 = 17–22)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Gesprächsrunde',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören im Radio eine Gesprächsrunde zum Thema „Lebensmittelverschwendung im Handel stoppen“. Entscheiden Sie beim Hören, wer die jeweilige Aussage (17–22) macht: die Moderatorin Frau Falk (a), der Supermarkt-Filialleiter Herr Lindner (b) oder Frau Dombrowski von der Initiative „Tafel & Rettung“ (c). Sie hören das Gespräch nur EINMAL.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer verweist zu Beginn darauf, dass ein großer Teil der weggeworfenen Lebensmittel aus Privathaushalten stammt?',
          options: [
            { key: 'a', label: 'a', text: 'Frau Falk (Moderatorin)' },
            { key: 'b', label: 'b', text: 'Herr Lindner (Filialleiter)' },
            { key: 'c', label: 'c', text: 'Frau Dombrowski (Initiative)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Frau Falk (a)',
                gender: 'female',
                de: 'Herzlich willkommen zu unserer Diskussionsrunde! Jedes Jahr landen in Deutschland rund elf Millionen Tonnen Lebensmittel im Müll – über die Hälfte davon übrigens in privaten Haushalten. Heute schauen wir aber gezielt auf den Handel: Brauchen Supermärkte eine gesetzliche Pflicht, unverkaufte Ware abzugeben? Herr Lindner, Sie leiten eine große Filiale in Köln – wie stehen Sie dazu?',
                marks: [
                  ['über die Hälfte davon übrigens in privaten Haushalten', 'clue'],
                ],
              },
              {
                speaker: 'Herr Lindner (b)',
                gender: 'male',
                de: 'Schönen guten Tag! Erst einmal: Kein Kaufmann wirft gern Ware weg, für die er bezahlt hat. Wir arbeiten längst mit automatischen Bestellprogrammen, die Wetter und Wochentag einberechnen. Eine starre Abgabepflicht wie in Frankreich lehne ich aber ab, weil kleinere Filialen gar nicht das Personal haben, abends noch stundenlang Kisten zu sortieren und zu dokumentieren.',
                marks: [
                  ['Eine starre Abgabepflicht wie in Frankreich lehne ich aber ab', 'clue'],
                  ['kleinere Filialen gar nicht das Personal haben, abends noch stundenlang Kisten zu sortieren', 'answer'],
                ],
              },
              {
                speaker: 'Frau Dombrowski (c)',
                gender: 'female',
                de: 'Da muss ich leider widersprechen, Herr Lindner. Freiwillige Vereinbarungen gibt es seit über zehn Jahren, und trotzdem holen unsere Ehrenamtlichen hinter manchen Märkten noch immer ganze Rollwagen mit makellosem Gemüse ab – oder die Container bleiben einfach abgeschlossen. Ohne verbindliche Regeln bewegen sich vor allem jene Konzerne nicht, denen Image allein egal ist.',
                marks: [
                  ['Freiwillige Vereinbarungen gibt es seit über zehn Jahren', 'clue'],
                  ['Ohne verbindliche Regeln bewegen sich vor allem jene Konzerne nicht', 'answer'],
                ],
              },
              {
                speaker: 'Frau Falk (a)',
                gender: 'female',
                de: 'Aber tragen nicht auch die Kundinnen und Kunden eine erhebliche Mitschuld? Wer um zwanzig Uhr noch zwanzig Sorten warmes Brot im Regal erwartet, zwingt Märkte doch geradezu zur Überproduktion.',
                marks: [
                  ['tragen nicht auch die Kundinnen und Kunden eine erhebliche Mitschuld', 'clue'],
                  ['Wer um zwanzig Uhr noch zwanzig Sorten warmes Brot im Regal erwartet, zwingt Märkte doch geradezu zur Überproduktion', 'answer'],
                ],
              },
              {
                speaker: 'Herr Lindner (b)',
                gender: 'male',
                de: 'Absolut! Wenn bei uns um neunzehn Uhr die Obstauslage nur noch halb voll ist, wechseln viele Kunden sofort zur Konkurrenz auf der anderen Straßenseite. Trotzdem testen wir seit einem halben Jahr eine Idee, die überraschend gut ankommt: Zwei Stunden vor Schluss senken wir alle Backwaren und leicht angestoßenes Obst pauschal um fünfzig Prozent.',
                marks: [
                  ['Absolut!', 'trap'],
                  ['Zwei Stunden vor Schluss senken wir alle Backwaren und leicht angestoßenes Obst pauschal um fünfzig Prozent', 'clue'],
                ],
              },
              {
                speaker: 'Frau Dombrowski (c)',
                gender: 'female',
                de: 'Solche Rabatt-Aktionen am Abend sind wirklich hilfreich, lösen aber ein anderes Problem nicht: das juristische Risiko beim Spenden. Viele Filialleiter haben Angst, dass sie haftbar gemacht werden, falls jemand ein abgelaufenes Produkt nicht verträgt. Genau hier muss der Gesetzgeber endlich eine klare Haftungsbefreiung schaffen, damit Märkte rechtssicher weitergeben können.',
                marks: [
                  ['Solche Rabatt-Aktionen am Abend sind wirklich hilfreich', 'trap'],
                  ['muss der Gesetzgeber endlich eine klare Haftungsbefreiung schaffen, damit Märkte rechtssicher weitergeben können', 'answer'],
                ],
              },
              {
                speaker: 'Frau Falk (a)',
                gender: 'female',
                de: 'Und wie sieht es mit dem sogenannten „Containern“ aus – also wenn Menschen noch essbare Ware aus den Mülltonnen der Supermärkte holen? Sollte das nicht endlich straffrei werden?',
                marks: [
                  ['sogenannten „Containern“', 'clue'],
                ],
              },
              {
                speaker: 'Herr Lindner (b)',
                gender: 'male',
                de: 'Auf keinen Fall über offene Mülltonnen im Hinterhof! Wenn sich dort jemand an zerbrochenem Glas verletzt oder verdorbene Kühlware mitnimmt, stehen wir als Grundstücksbesitzer in der Verantwortung. Stattdessen sollten wir die Abgabe über geordnete Übergaberegale im Eingangsbereich organisieren, auf die geprüfte Initiativen direkt zugreifen können.',
                marks: [
                  ['Wenn sich dort jemand an zerbrochenem Glas verletzt', 'clue'],
                  ['geordnete Übergaberegale im Eingangsbereich organisieren, auf die geprüfte Initiativen direkt zugreifen können', 'answer'],
                ],
              },
              {
                speaker: 'Frau Dombrowski (c)',
                gender: 'female',
                de: 'Über geordnete Übergabestellen reden wir gern! Was mich aber mindestens genauso beschäftigt, ist die Überlastung der gemeinnützigen Tafeln. Die Ehrenamtlichen können nicht das gesamte Abfallproblem der Industrie auffangen, wenn ihnen Kühlwagen und Lagerraum fehlen.',
                marks: [
                  ['Über geordnete Übergabestellen reden wir gern', 'trap'],
                  ['Ehrenamtlichen können nicht das gesamte Abfallproblem der Industrie auffangen, wenn ihnen Kühlwagen und Lagerraum fehlen', 'clue'],
                ],
              },
              {
                speaker: 'Frau Falk (a)',
                gender: 'female',
                de: 'Bedeutet das im Umkehrschluss, dass die großen Handelsketten einen festen Teil der Kühl- und Transportkosten gemeinnütziger Verteilstellen mitfinanzieren sollten, statt ihre Verantwortung an Freiwillige auszulagern?',
                marks: [
                  ['großen Handelsketten einen festen Teil der Kühl- und Transportkosten gemeinnütziger Verteilstellen mitfinanzieren sollten', 'answer'],
                ],
              },
              {
                speaker: 'Herr Lindner (b)',
                gender: 'male',
                de: 'Eine direkte finanzielle Beteiligung an regionalen Kühlfahrzeugen fände ich tatsächlich viel vernünftiger als immer neue Kontrollformulare. Dann profitieren alle Seiten ohne bürokratischen Aufwand.',
                marks: [
                  ['direkte finanzielle Beteiligung an regionalen Kühlfahrzeugen fände ich tatsächlich viel vernünftiger', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dombrowski (c)',
                gender: 'female',
                de: 'Das ist doch einmal ein konkreter Ansatz, auf dem wir aufbauen können – vorausgesetzt, die Politik schützt die Spender gleichzeitig rechtlich ab.',
                marks: [
                  ['vorausgesetzt, die Politik schützt die Spender gleichzeitig rechtlich ab', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer befürchtet, dass eine gesetzliche Abgabepflicht kleinere Märkte personell überfordert?',
                options: [
                  { key: 'a', label: 'a', text: 'Frau Falk (Moderatorin)' },
                  { key: 'b', label: 'b', text: 'Herr Lindner (Filialleiter)' },
                  { key: 'c', label: 'c', text: 'Frau Dombrowski (Initiative)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Sprecher-Zuordnungs-Falle',
                  en: 'Speaker-role trap',
                  ne: 'बोल्ने व्यक्ति छुट्याउने जाल',
                },
                evidence: 'Eine starre Abgabepflicht wie in Frankreich lehne ich aber ab, weil kleinere Filialen gar nicht das Personal haben, abends noch stundenlang Kisten zu sortieren und zu dokumentieren.',
                explain: {
                  en: 'Herr Lindner rejects a French-style mandate because smaller stores lack staff to sort and document crates after closing.',
                  ne: 'Herr Lindner ले फ्रान्सजस्तो कडा नियमको विरोध गर्छन् किनकि साना पसलमा बेलुका कार्टुन छान्ने कर्मचारी पुग्दैनन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer hält rein freiwillige Zusagen des Handels nach den Erfahrungen der letzten Jahre für wirkungslos?',
                options: [
                  { key: 'a', label: 'a', text: 'Frau Falk (Moderatorin)' },
                  { key: 'b', label: 'b', text: 'Herr Lindner (Filialleiter)' },
                  { key: 'c', label: 'c', text: 'Frau Dombrowski (Initiative)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Kontrast-Replik-Falle',
                  en: 'Rebuttal attribution',
                  ne: 'प्रत्युत्तर चिन्ने जाल',
                },
                evidence: 'Freiwillige Vereinbarungen gibt es seit über zehn Jahren ... Ohne verbindliche Regeln bewegen sich vor allem jene Konzerne nicht, denen Image allein egal ist.',
                explain: {
                  en: 'Frau Dombrowski argues ten years of voluntary pledges haven’t moved big chains that don’t care about public image.',
                  ne: 'Frau Dombrowski भन्छिन् १० वर्षदेखि स्वैच्छिक सम्झौता भए पनि बाध्यकारी नियम बिना ठूला चेनहरू बदलिन मान्दैनन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer bringt erstmals den Gedanken ein, dass späte Einkaufswünsche der Kundschaft zur Überproduktion führen?',
                options: [
                  { key: 'a', label: 'a', text: 'Frau Falk (Moderatorin)' },
                  { key: 'b', label: 'b', text: 'Herr Lindner (Filialleiter)' },
                  { key: 'c', label: 'c', text: 'Frau Dombrowski (Initiative)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Erstnennung-vs.-Zustimmung-Falle',
                  en: 'First-mover vs. agreement trap',
                  ne: 'पहिलो विचार र सहमति छुट्याउने जाल',
                },
                evidence: 'Aber tragen nicht auch die Kundinnen und Kunden eine erhebliche Mitschuld? Wer um zwanzig Uhr noch zwanzig Sorten warmes Brot im Regal erwartet, zwingt Märkte doch geradezu zur Überproduktion.',
                explain: {
                  en: 'Classic B2 Teil 3 trap: Herr Lindner loudly agrees (“Absolut!”), but Frau Falk (the host) is the one who introduces the point about 8 p.m. bread expectations.',
                  ne: 'B2 भाग ३ को मुख्य जाल: Herr Lindner ले “Absolut!” भनेर समर्थन गर्छन्, तर बेलुका ८ बजे तातो रोटी खोज्ने ग्राहकको कुरा पहिला प्रस्तोता Frau Falk ले उठाएकी हुन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer fordert eine gesetzliche Regelung, damit spendende Märkte rechtlich nicht belangt werden?',
                options: [
                  { key: 'a', label: 'a', text: 'Frau Falk (Moderatorin)' },
                  { key: 'b', label: 'b', text: 'Herr Lindner (Filialleiter)' },
                  { key: 'c', label: 'c', text: 'Frau Dombrowski (Initiative)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Rollen-Erwartungs-Falle',
                  en: 'Role-stereotype trap',
                  ne: 'पेशा अनुमानको जाल',
                },
                evidence: 'Genau hier muss der Gesetzgeber endlich eine klare Haftungsbefreiung schaffen, damit Märkte rechtssicher weitergeben können.',
                explain: {
                  en: 'You might expect the store manager to demand legal immunity, yet it is Frau Dombrowski (from the rescue initiative) who calls for a liability waiver (“Haftungsbefreiung”).',
                  ne: 'कानुनी सुरक्षा पसल मालिकले माग्ला जस्तो लाग्छ, तर “Haftungsbefreiung” (दायित्वबाट मुक्ति) को माग खाद्य उद्धार अभियानकी Frau Dombrowski ले गरेकी हुन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer schlägt spezielle Übergabestellen im vorderen Marktbereich als Alternative zum „Containern“ vor?',
                options: [
                  { key: 'a', label: 'a', text: 'Frau Falk (Moderatorin)' },
                  { key: 'b', label: 'b', text: 'Herr Lindner (Filialleiter)' },
                  { key: 'c', label: 'c', text: 'Frau Dombrowski (Initiative)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Aufgreifen-Falle',
                  en: 'Echoed-proposal trap',
                  ne: 'दोहोरिएको प्रस्तावको जाल',
                },
                evidence: 'Stattdessen sollten wir die Abgabe über geordnete Übergaberegale im Eingangsbereich organisieren, auf die geprüfte Initiativen direkt zugreifen können.',
                explain: {
                  en: 'Frau Dombrowski echoes the phrase right after, but Herr Lindner actually proposes organized handover shelves in the entrance area.',
                  ne: 'Frau Dombrowski ले त्यसमा कुरा गर्न तयार छु मात्र भन्छिन्; प्रवेशद्वारमा व्यवस्थित र्‍याक राख्ने प्रस्ताव Herr Lindner ले गरेका हुन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer wirft die Frage auf, ob große Supermarktketten die Kühllogistik gemeinnütziger Helfer mitbezahlen sollten?',
                options: [
                  { key: 'a', label: 'a', text: 'Frau Falk (Moderatorin)' },
                  { key: 'b', label: 'b', text: 'Herr Lindner (Filialleiter)' },
                  { key: 'c', label: 'c', text: 'Frau Dombrowski (Initiative)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-als-Antwort-Falle',
                  en: 'Host-is-the-answer trap',
                  ne: 'प्रस्तोता नै उत्तर हुने जाल',
                },
                evidence: 'Bedeutet das im Umkehrschluss, dass die großen Handelsketten einen festen Teil der Kühl- und Transportkosten gemeinnütziger Verteilstellen mitfinanzieren sollten',
                explain: {
                  en: 'Never ignore option (a)! Frau Falk specifically raises the idea of chains co-funding cooling and transport costs, which Herr Lindner then endorses.',
                  ne: 'विकल्प (a) लाई कहिल्यै बेवास्ता नगर्नुहोस्! चिस्यान र ढुवानी खर्चमा ठूला चेनले हिस्सा बेहोर्ने प्रश्न प्रस्तोता Frau Falk ले उठाएकी हुन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 4 · Vortrag (2× ZWEIMAL · 10 Turns · 8 MC3 = 23–30)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Vortrag',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören einen Vortrag des Mobilitätsforschers Dr. Henrik Baumann über Radschnellwege als Rückgrat der regionalen Verkehrswende. Wählen Sie bei jeder Aufgabe (23–30) die richtige Lösung (a, b oder c). Sie hören den Vortrag ZWEIMAL.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Worum geht es in dem Vortrag von Herrn Dr. Baumann?',
          options: [
            { key: 'a', label: 'a', text: 'Um touristische Radtouren entlang deutscher Flüsse.' },
            { key: 'b', label: 'b', text: 'Um Sicherheitsvorschriften für Rennräder im Profisport.' },
            { key: 'c', label: 'c', text: 'Um leistungsfähige Radverbindungen für den täglichen Pendelverkehr.' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Dr. Henrik Baumann',
                gender: 'male',
                de: 'Guten Abend, meine Damen und Herren! Wenn das Wort „Radschnellweg“ fällt, denken viele zuerst an gemütliche Sonntagsausflüge am Flussufer. Genau dieses Bild möchte ich heute korrigieren: Moderne Radschnellwege sind keine Freizeitpfade, sondern leistungsfähige Pendlerachsen, die Vororte über zehn bis zwanzig Kilometer direkt mit Arbeitsplätzen in den Innenstädten verbinden.',
                marks: [
                  ['gemütliche Sonntagsausflüge am Flussufer', 'trap'],
                  ['leistungsfähige Pendlerachsen, die Vororte über zehn bis zwanzig Kilometer direkt mit Arbeitsplätzen in den Innenstädten verbinden', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Baumann',
                gender: 'male',
                de: 'Entscheidend für diesen Wandel ist ein technischer Faktor, den die Stadtplanung lange unterschätzt hat: die rasant wachsende Verbreitung von Pedelecs, also Fahrrädern mit elektrischer Tretunterstützung. Während früher bei fünf Kilometern für viele Berufstätige die Schmerzgrenze lag, bewältigen Pendler mit Rückenwind aus dem Akku heute problemlos fünfzehn Kilometer – ganz ohne verschwitzt im Büro anzukommen.',
                marks: [
                  ['rasant wachsende Verbreitung von Pedelecs', 'clue'],
                  ['bei fünf Kilometern für viele Berufstätige die Schmerzgrenze lag', 'trap'],
                  ['bewältigen Pendler mit Rückenwind aus dem Akku heute problemlos fünfzehn Kilometer', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Baumann',
                gender: 'male',
                de: 'Baulich unterscheidet sich ein echter Radschnellweg deutlich vom klassischen Radstreifen am Straßenrand. Vorgeschrieben sind in der Regel vier Meter Breite im Zweirichtungsverkehr, damit schnelle Fahrer langsamere oder auch breite Lastenräder sicher überholen können. Außerdem werden Fußgänger strikt auf einem eigenen Weg geführt, sodass gefährliche Konflikte gar nicht erst entstehen.',
                marks: [
                  ['vier Meter Breite im Zweirichtungsverkehr', 'clue'],
                  ['damit schnelle Fahrer langsamere oder auch breite Lastenräder sicher überholen können', 'answer'],
                  ['Fußgänger strikt auf einem eigenen Weg geführt', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Henrik Baumann',
                gender: 'male',
                de: 'Blickt man auf Vorreiter wie die Niederlande oder Dänemark, fällt ein zentraler Erfolgsfaktor auf: die Vorfahrt an Kreuzungen. Dort verlieren Radelnde nicht alle dreihundert Meter an roten Ampeln Zeit, sondern passieren große Straßen über Brücken oder Unterführungen. Unsere Messungen zeigen, dass schon eine durchschnittliche Zeitersparnis von zwanzig Prozent tausende Autofahrer zum Umsteigen bewegt.',
                marks: [
                  ['nicht alle dreihundert Meter an roten Ampeln Zeit', 'trap'],
                  ['passieren große Straßen über Brücken oder Unterführungen', 'clue'],
                  ['eine durchschnittliche Zeitersparnis von zwanzig Prozent tausende Autofahrer zum Umsteigen bewegt', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Baumann',
                gender: 'male',
                de: 'Warum stockt der Ausbau hierzulande dann trotz voller Fördertöpfe von Bund und Ländern so häufig? Viele vermuten schlicht mangelndes Interesse in der Bevölkerung. Unsere Auswertung von zwölf deutschen Großprojekten zeigt jedoch etwas völlig anderes: Die größten Verzögerungen entstehen durch fehlende Einigung zwischen benachbarten Gemeinden, weil eine zwanzig Kilometer lange Strecke oft durch fünf verschiedene Rathäuser genehmigt werden muss.',
                marks: [
                  ['trotz voller Fördertöpfe von Bund und Ländern', 'trap'],
                  ['mangelndes Interesse in der Bevölkerung', 'trap'],
                  ['Die größten Verzögerungen entstehen durch fehlende Einigung zwischen benachbarten Gemeinden', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Baumann',
                gender: 'male',
                de: 'Hinzu kommt ein Detail, das bei der Einweihung neuer Trassen gern vergessen wird: der laufende Betrieb. Ein teurer Asphaltbelag nützt wenig, wenn nach dem ersten Herbststurm nasses Laub liegen bleibt oder die Straßenmeisterei im Januar nur die angrenzende Bundesstraße streut. Wo Kommunen einen verlässlichen Ganzjahres-Winterdienst garantieren, bricht die Nutzerzahl im Winter lediglich um rund dreißig statt um siebzig Prozent ein.',
                marks: [
                  ['nur die angrenzende Bundesstraße streut', 'trap'],
                  ['verlässlichen Ganzjahres-Winterdienst garantieren', 'clue'],
                  ['bricht die Nutzerzahl im Winter lediglich um rund dreißig statt um siebzig Prozent ein', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Baumann',
                gender: 'male',
                de: 'Auch die regionale Wirtschaft entdeckt diese Achsen inzwischen für sich. Immer mehr Handwerksbetriebe und Paketdienste schicken elektrisch unterstützte Schwerlastenräder über die breiten Trassen bis direkt in verkehrsberuhigte Quartiere. Der Lieferverkehr wird dadurch nicht nur leiser und sauberer, sondern spart im morgendlichen Stau tatsächlich wertvolle Einsatzzeit.',
                marks: [
                  ['Handwerksbetriebe und Paketdienste schicken elektrisch unterstützte Schwerlastenräder', 'clue'],
                  ['spart im morgendlichen Stau tatsächlich wertvolle Einsatzzeit', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Baumann',
                gender: 'male',
                de: 'Kritiker wenden manchmal ein, Radschnellwege verdrängten knappe Grünflächen oder vernichteten wertvolles Ackerland. In der Praxis stimmt das für die Mehrheit der Projekte nicht: Mehr als sechzig Prozent der geplanten deutschen Trassen nutzen stillgelegte Bahnstrecken, ehemalige Werksgleise oder bestehende Wirtschaftswege, sodass kaum neuer Boden versiegelt werden muss.',
                marks: [
                  ['verdrängten knappe Grünflächen oder vernichteten wertvolles Ackerland', 'trap'],
                  ['nutzen stillgelegte Bahnstrecken, ehemalige Werksgleise oder bestehende Wirtschaftswege, sodass kaum neuer Boden versiegelt werden muss', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Baumann',
                gender: 'male',
                de: 'Finanziell betrachtet ist das Verhältnis zwischen Aufwand und Nutzen bemerkenswert. Ein Kilometer Radschnellweg kostet im Schnitt zwischen ein und zwei Millionen Euro – das klingt zunächst nach viel Geld, entspricht aber kaum einem Zehntel eines vergleichbaren Autobahnkilometers. Rechnet man eingesparte Gesundheitskosten durch mehr Bewegung sowie vermiedene Stauschäden ein, trägt sich eine gut genutzte Strecke bereits nach wenigen Jahren.',
                marks: [
                  ['zwischen ein und zwei Millionen Euro', 'trap'],
                  ['Rechnet man eingesparte Gesundheitskosten durch mehr Bewegung sowie vermiedene Stauschäden ein, trägt sich eine gut genutzte Strecke bereits nach wenigen Jahren', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Baumann',
                gender: 'male',
                de: 'Lassen Sie mich zusammenfassen: Radschnellwege werden das Auto auf langen Überlandstrecken sicher nicht vollständig ersetzen. Aber dort, wo sie lückenlos geplant, kreuzungsfrei gebaut und verlässlich gepflegt werden, entlasten sie die täglichen Pendlerstaus schneller und günstiger als nahezu jedes andere Verkehrsprojekt. Vielen Dank für Ihre Aufmerksamkeit!',
                marks: [
                  ['das Auto auf langen Überlandstrecken sicher nicht vollständig ersetzen', 'trap'],
                  ['entlasten sie die täglichen Pendlerstaus schneller und günstiger als nahezu jedes andere Verkehrsprojekt', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Wodurch sind laut Herrn Dr. Baumann heute deutlich längere Arbeitswege mit dem Fahrrad realistisch?',
                options: [
                  { key: 'a', label: 'a', text: 'Durch neue Duschmöglichkeiten in fast jedem Bürogebäude.' },
                  { key: 'b', label: 'b', text: 'Durch die stark gestiegene Nutzung von E-Bikes mit Tretunterstützung.' },
                  { key: 'c', label: 'c', text: 'Weil immer mehr Arbeitsplätze direkt in die Vororte verlegt werden.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Schlüsselwort-Erfindung-Falle',
                  en: 'Invented-detail trap',
                  ne: 'काल्पनिक विवरणको जाल',
                },
                evidence: 'die rasant wachsende Verbreitung von Pedelecs, also Fahrrädern mit elektrischer Tretunterstützung ... bewältigen Pendler mit Rückenwind aus dem Akku heute problemlos fünfzehn Kilometer',
                explain: {
                  en: 'He mentions arriving without sweating (which tempts option a about office showers), yet the actual cause is the rapid spread of Pedelecs/e-bikes.',
                  ne: 'पसिना नआउने कुरा गरे पनि अफिसमा नुहाउने सुविधाबारे भनिएको छैन; मुख्य कारण इलेक्ट्रिक साइकल (Pedelecs) को बढ्दो प्रयोग हो।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Warum müssen Radschnellwege im Zweirichtungsverkehr rund vier Meter breit sein?',
                options: [
                  { key: 'a', label: 'a', text: 'Damit auch schnellere Räder und Lastenräder gefahrlos überholen können.' },
                  { key: 'b', label: 'b', text: 'Damit Fußgänger und Radfahrer dieselbe Spur gemeinsam nutzen können.' },
                  { key: 'c', label: 'c', text: 'Damit im Notfall reguläre Linienbusse darauf ausweichen dürfen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-Trennung-Falle',
                  en: 'Merged-vs.-separated trap',
                  ne: 'मिसाइएको र छुट्ट्याइएको जाल',
                },
                evidence: 'Vorgeschrieben sind in der Regel vier Meter Breite im Zweirichtungsverkehr, damit schnelle Fahrer langsamere oder auch breite Lastenräder sicher überholen können.',
                explain: {
                  en: 'Pedestrians are kept strictly on a separate path (killing b); the 4-meter width allows fast bikes and wide cargo bikes to pass safely.',
                  ne: 'पैदल यात्रीका लागि छुट्टै बाटो हुन्छ; ४ मिटर चौडाइ छिटो साइकल र चौडा मालवाहक साइकल सुरक्षित ओभरटेक गर्नका लागि हो।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Was zeigen die Messungen des Referenten zu kreuzungsfreien Strecken nach niederländischem Vorbild?',
                options: [
                  { key: 'a', label: 'a', text: 'Ampeln alle dreihundert Meter erhöhen die Aufmerksamkeit der Fahrenden.' },
                  { key: 'b', label: 'b', text: 'Brücken und Unterführungen werden von Berufspendlern kaum genutzt.' },
                  { key: 'c', label: 'c', text: 'Schon eine deutliche Zeitersparnis motiviert viele Autofahrende zum Wechsel.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zahlen-Umdrehungs-Falle',
                  en: 'Flipped-statistic trap',
                  ne: 'तथ्यांक उल्ट्याउने जाल',
                },
                evidence: 'Unsere Messungen zeigen, dass schon eine durchschnittliche Zeitersparnis von zwanzig Prozent tausende Autofahrer zum Umsteigen bewegt.',
                explain: {
                  en: 'Bridges and underpasses avoid losing time at traffic lights every 300 m, and a 20% time saving pushes thousands of drivers to switch.',
                  ne: 'पुल र अन्डरपासले समय बचाउँछ, र २०% समय बचत हुँदा हजारौँ गाडी चालक साइकलमा सर्छन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Was bremst den Bau von Radschnellwegen in Deutschland laut der Auswertung am stärksten?',
                options: [
                  { key: 'a', label: 'a', text: 'Es fehlen Fördergelder von Bund und Ländern.' },
                  { key: 'b', label: 'b', text: 'Die Abstimmung zwischen mehreren beteiligten Kommunen zieht sich hin.' },
                  { key: 'c', label: 'c', text: 'Die Mehrheit der Bevölkerung lehnt den Bau neuer Radwege ab.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Vorurteil-Widerlegungs-Falle',
                  en: 'Debunked-assumption trap',
                  ne: 'खण्डन गरिएको अनुमानको जाल',
                },
                evidence: 'Die größten Verzögerungen entstehen durch fehlende Einigung zwischen benachbarten Gemeinden, weil eine zwanzig Kilometer lange Strecke oft durch fünf verschiedene Rathäuser genehmigt werden muss.',
                explain: {
                  en: 'Federal/state funding pots are full and public interest isn’t the issue — coordinating approvals across five neighboring town halls causes the biggest delays.',
                  ne: 'सरकारी बजेट पर्याप्त छ र जनताको चासो पनि छ; एउटै बाटोका लागि पाँच वटा फरक नगरपालिकाबीच सहमति जुटाउन ढिलाइ हुन्छ।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Welche Wirkung hat ein zuverlässiger Winterdienst auf Radschnellwegen?',
                options: [
                  { key: 'a', label: 'a', text: 'In der kalten Jahreszeit fahren deutlich mehr Menschen weiter Rad.' },
                  { key: 'b', label: 'b', text: 'Die Zahl der Radelnden bleibt im Winter vollständig unverändert.' },
                  { key: 'c', label: 'c', text: 'Der Asphaltbelag nutzt sich dadurch doppelt so schnell ab.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Extremwert-Falle (vollständig)',
                  en: 'Extreme-wording trap (“completely”)',
                  ne: 'अतिशयोक्ति शब्दको जाल',
                },
                evidence: 'Wo Kommunen einen verlässlichen Ganzjahres-Winterdienst garantieren, bricht die Nutzerzahl im Winter lediglich um rund dreißig statt um siebzig Prozent ein.',
                explain: {
                  en: 'Winter ridership still drops by ~30% (so NOT “vollständig unverändert”), yet that is far better than the 70% plunge without snow clearing.',
                  ne: 'जाडोमा प्रयोगकर्ता संख्या पूरै स्थिर त रहँदैन, तर ७०% घट्नुको सट्टा ३०% मात्र घट्छ — अर्थात् धेरै मान्छे साइकल चलाइरहन्छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Welchen Vorteil nutzen gewerbliche Lieferdienste auf Radschnellwegen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie müssen dort keine Lkw-Maut bezahlen.' },
                  { key: 'b', label: 'b', text: 'Sie dürfen dort deutlich schwerere Anhänger als auf Straßen ziehen.' },
                  { key: 'c', label: 'c', text: 'Sie umgehen morgendliche Staus und kommen schneller ans Ziel.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nicht-gesagt-Falle',
                  en: 'Not-mentioned trap',
                  ne: 'नभनिएको विवरणको जाल',
                },
                evidence: 'Der Lieferverkehr wird dadurch nicht nur leiser und sauberer, sondern spart im morgendlichen Stau tatsächlich wertvolle Einsatzzeit.',
                explain: {
                  en: 'Tolls and heavier trailers are never mentioned; craft firms and couriers save real working time by bypassing morning traffic jams.',
                  ne: 'सडक कर वा भारी ट्रलीको कुरा छैन; डेलिभरी सेवा र मिस्त्रीहरूले बिहानको ट्राफिक जाम छलेर बहुमूल्य समय बचाउँछन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Wie entkräftet Herr Dr. Baumann die Kritik am Flächenverbrauch neuer Radschnellwege?',
                options: [
                  { key: 'a', label: 'a', text: 'Radschnellwege werden überwiegend auf Stelzen über Parkplätzen gebaut.' },
                  { key: 'b', label: 'b', text: 'Ein Großteil der Strecken entsteht auf bereits bestehenden Wegen oder alten Bahntrassen.' },
                  { key: 'c', label: 'c', text: 'Für jeden Kilometer Radweg wird neues Ackerland ausgewiesen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Kritik-vs.-Antwort-Falle',
                  en: 'Criticism-rebuttal trap',
                  ne: 'आलोचना र खण्डन छुट्याउने जाल',
                },
                evidence: 'Mehr als sechzig Prozent der geplanten deutschen Trassen nutzen stillgelegte Bahnstrecken, ehemalige Werksgleise oder bestehende Wirtschaftswege, sodass kaum neuer Boden versiegelt werden muss.',
                explain: {
                  en: 'Over 60% of planned German routes reuse disused railway corridors, factory tracks, or existing farm paths, sealing almost no new soil.',
                  ne: '६०% भन्दा बढी योजनाबद्ध मार्गहरू बन्द भएका रेल लाइन वा पुराना बाटोमै बनाइन्छन्, त्यसैले नयाँ जमिन खासै मिचिँदैन।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Wie bewertet der Referent die Kosten von Radschnellwegen im Gesamtbild?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie zahlen sich durch geringere Stau- und Gesundheitskosten rasch aus.' },
                  { key: 'b', label: 'b', text: 'Sie liegen pro Kilometer fast genauso hoch wie beim Autobahnbau.' },
                  { key: 'c', label: 'c', text: 'Sie lohnen sich erst, wenn alle Überlandfahrten mit dem Auto wegfallen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Größenordnungs- & Schluss-Falle',
                  en: 'Scale-flip & conclusion trap',
                  ne: 'अनुपात र निष्कर्ष उल्ट्याउने जाल',
                },
                evidence: 'Rechnet man eingesparte Gesundheitskosten durch mehr Bewegung sowie vermiedene Stauschäden ein, trägt sich eine gut genutzte Strecke bereits nach wenigen Jahren.',
                explain: {
                  en: 'At €1–2M/km they cost under a tenth of a highway (not equal!), and factoring in health gains plus avoided jam losses they pay for themselves in just a few years.',
                  ne: 'प्रति कि.मि. खर्च राजमार्गको दसौँ भाग पनि पर्दैन, र स्वास्थ्य लाभ अनि जाम घट्दाको बचत जोड्दा केही वर्षमै लगानी उठ्छ।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL LESEN · 65 Minuten · 30 Aufgaben (5 Teile)
  // ===========================================================================
  lesen: {
    minutes: 65,
    parts: [
      // -----------------------------------------------------------------------
      // LESEN TEIL 1 · Vier Standpunkte (4 Blogbeiträge a–d · 9 Aufgaben = 1–9)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Vier Standpunkte',
        suggestedMin: 18,
        directionsDe:
          'Sie lesen in einem Stadtmagazin vier Blogbeiträge zum Thema „Autofreie Innenstädte“. Entscheiden Sie, welche Person (a, b, c oder d) die jeweilige Aussage (1–9) trifft. Jede Person kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person betreibt selbst ein Einzelhandelsgeschäft in der Altstadt?',
          options: [
            { key: 'a', label: 'a', text: 'Claudia Mertens' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Thomas Köhler' },
            { key: 'd', label: 'd', text: 'Sabine Albrecht' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Autofreie Innenstädte – Lebensqualität oder Hürde?',
            cards: [
              {
                key: 'a',
                title: 'Claudia Mertens (44, Buchhändlerin)',
                meta: 'Veröffentlicht am 12. Mai',
                de: 'Als unsere Altstadtgasse vor zwei Jahren zur verkehrsfreien Zone erklärt wurde, habe ich wochenlang schlecht geschlafen. Ich war überzeugt, dass meine Stammkundschaft aus den umliegenden Dörfern sofort ins Einkaufszentrum am Stadtrand abwandert. Überraschenderweise passierte am frühen Abend genau das Gegenteil: Weil vor meiner Buchhandlung statt Blechlawinen nun Bäume und kleine Tische stehen, schlendern deutlich mehr Menschen entspannt vorbei und kaufen spontan ein. Ein echtes Problem bleibt jedoch bestehen: Für ältere oder gehbehinderte Kundinnen, die schwere Bildbände abholen möchten, fehlt in der Nähe eine kurze Haltemöglichkeit zum Aussteigen. Wenn die Stadt hier einen kostenlosen Kleinbus zwischen den Parkhäusern am Ring und dem Marktplatz einrichten würde, wäre der letzte große Kritikpunkt der Händler gelöst.',
                marks: [
                  ['habe ich wochenlang schlecht geschlafen', 'clue'],
                  ['schlendern deutlich mehr Menschen entspannt vorbei und kaufen spontan ein', 'answer'],
                  ['Für ältere oder gehbehinderte Kundinnen, die schwere Bildbände abholen möchten, fehlt in der Nähe eine kurze Haltemöglichkeit', 'answer'],
                  ['kostenlosen Kleinbus zwischen den Parkhäusern am Ring und dem Marktplatz', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (26, Masterstudentin der Stadtplanung)',
                meta: 'Veröffentlicht am 13. Mai',
                de: 'In meinen Seminaren analysieren wir ständig, wie viel wertvollen öffentlichen Raum parkende Autos blockieren. Sobald eine Stadt diese Flächen in schattige Plätze mit frei zugänglichen Holzbänken verwandelt, verändert sich das soziale Miteinander spürbar: Jugendliche, Studierende und Rentner können sich dort begegnen, ohne gezwungen zu sein, in einem teuren Café etwas zu bestellen. Gleichzeitig ärgert mich an der Debatte eine gewisse Blindheit für soziale Unterschiede. Ich arbeite neben dem Studium im Spätdienst eines Krankenhauses am Stadtrand und erlebe hautnah, wie unzuverlässig die Busse nach zweiundzwanzig Uhr fahren. Wer private Pkw aus dem Zentrum verbannt, ohne vorher günstige Nachttarife und engere Takte für Außenbezirke zu schaffen, trifft ausgerechnet Menschen mit kleinem Einkommen und Schichtarbeit am härtesten.',
                marks: [
                  ['ohne gezwungen zu sein, in einem teuren Café etwas zu bestellen', 'answer'],
                  ['erlebe hautnah, wie unzuverlässig die Busse nach zweiundzwanzig Uhr fahren', 'clue'],
                  ['trifft ausgerechnet Menschen mit kleinem Einkommen und Schichtarbeit am härtesten', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Thomas Köhler (58, Elektromeister)',
                meta: 'Veröffentlicht am 14. Mai',
                de: 'Manche Befürworter autofreier Zentren stellen sich meinen Arbeitsalltag offenbar sehr romantisch vor. Als selbstständiger Elektriker transportiere ich schwere Kabeltrommeln, dreiteilige Leitern und Ersatzteile für Altbauheizungen – das passt beim besten Willen auf kein Lastenfahrrad, erst recht nicht bei Eisregen im November. Wenn ich für jeden Einsatz im Zentrum tagelang auf eine gestempelte Papiergenehmigung warten muss, kann ich dringende Notfälle schlicht nicht mehr annehmen. Sinnvoll wären digitale Zufahrtsberechtigungen per Kennzeichenerkennung sowie fest reservierte Handwerkerparkplätze in jeder zweiten Seitenstraße. Privat sehe ich die Entwicklung übrigens deutlich entspannter: Sonntags spaziere ich mit meinen beiden Enkeln ausgesprochen gern durch die ruhigen Gassen am Fluss und genieße die saubere Luft.',
                marks: [
                  ['das passt beim besten Willen auf kein Lastenfahrrad', 'clue'],
                  ['digitale Zufahrtsberechtigungen per Kennzeichenerkennung sowie fest reservierte Handwerkerparkplätze', 'answer'],
                  ['Sonntags spaziere ich mit meinen beiden Enkeln ausgesprochen gern durch die ruhigen Gassen am Fluss', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Sabine Albrecht (39, Kinderärztin)',
                meta: 'Veröffentlicht am 15. Mai',
                de: 'Meine Familie hatte jahrelang im grünen Vorort gewohnt, weil mir die Abgase und der Durchgangsverkehr in der Innenstadt zu riskant erschienen. Erst als unser heutiges Viertel vollständig verkehrsberuhigt wurde, haben wir den Umzug zurück ins Zentrum gewagt – und keine Sekunde bereut. Meine achtjährige Tochter geht seitdem völlig selbstständig zu Fuß in die Grundschule, und in meiner Kinderarztpraxis registriere ich spürbar weniger akute Atemwegsbeschwerden an trockenen Sommertagen, seit die Feinstaubwerte gesunken sind. Eine bedenkliche Nebenwirkung darf die Stadtpolitik dennoch nicht ignorieren: Mit der steigenden Attraktivität der ruhigen Straßen ziehen die Gewerbemieten rasant an. Immer häufiger müssen bodenständige Schuster, Bäcker und Änderungsschneidereien weichen, weil sich nur noch internationale Modeketten die neuen Preise leisten können.',
                marks: [
                  ['Erst als unser heutiges Viertel vollständig verkehrsberuhigt wurde, haben wir den Umzug zurück ins Zentrum gewagt', 'answer'],
                  ['in meiner Kinderarztpraxis registriere ich spürbar weniger akute Atemwegsbeschwerden', 'answer'],
                  ['ziehen die Gewerbemieten rasant an. Immer häufiger müssen bodenständige Schuster, Bäcker und Änderungsschneidereien weichen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Welche Person warnt davor, dass steigende Mieten in beruhigten Straßen kleine Alltagsgeschäfte verdrängen?',
            options: [
              { key: 'a', label: 'a', text: 'Claudia Mertens' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Köhler' },
              { key: 'd', label: 'd', text: 'Sabine Albrecht' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Geschäft-Schlüsselwort-Falle',
              en: 'Shopkeeper-role trap',
              ne: 'पसलेको भूमिकामा झुक्किने जाल',
            },
            evidence: 'Mit der steigenden Attraktivität der ruhigen Straßen ziehen die Gewerbemieten rasant an. Immer häufiger müssen bodenständige Schuster, Bäcker und Änderungsschneidereien weichen',
            explain: {
              en: 'Claudia runs a bookshop (tempting skimmers), but Sabine (d) specifically warns that rising commercial rents push out cobblers, bakers, and tailors.',
              ne: 'Claudia पसले भएकाले a लाग्न सक्छ, तर भाडा बढेर स्थानीय जुत्ता सिलाउने र बेकरी पसल विस्थापित हुने चेतावनी Sabine (d) ले दिएकी हुन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer weist darauf hin, dass Fahrverbote Menschen mit späten Arbeitszeiten in Randgebieten benachteiligen können?',
            options: [
              { key: 'a', label: 'a', text: 'Claudia Mertens' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Köhler' },
              { key: 'd', label: 'd', text: 'Sabine Albrecht' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Arbeitsalltag-Verwechslungs-Falle',
              en: 'Work-burden confusion trap',
              ne: 'कामको समस्या मिसिने जाल',
            },
            evidence: 'Wer private Pkw aus dem Zentrum verbannt, ohne vorher günstige Nachttarife und engere Takte für Außenbezirke zu schaffen, trifft ausgerechnet Menschen mit kleinem Einkommen und Schichtarbeit am härtesten.',
            explain: {
              en: 'Thomas complains about daytime tradespeople permits, whereas Lakshmi Shrestha (b) cites her late hospital shifts and weak buses after 10 p.m. in outer districts.',
              ne: 'Thomas ले दिउँसोको मिस्त्री पासको कुरा गर्छन्; राति १० बजेपछि बस नचल्ने र सिफ्ट काम गर्नेलाई मर्का पर्ने कुरा Lakshmi (b) ले उठाएकी हुन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Bei welcher Person haben sich wirtschaftliche Sorgen nicht bestätigt, doch ein Wunsch für ältere Gäste bleibt offen?',
            options: [
              { key: 'a', label: 'a', text: 'Claudia Mertens' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Köhler' },
              { key: 'd', label: 'd', text: 'Sabine Albrecht' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Doppelbedingungs-Check',
              en: 'Two-part condition check',
              ne: 'दोहोरो सर्त जाँच्ने जाल',
            },
            evidence: 'Überraschenderweise passierte am frühen Abend genau das Gegenteil ... Für ältere oder gehbehinderte Kundinnen, die schwere Bildbände abholen möchten, fehlt in der Nähe eine kurze Haltemöglichkeit zum Aussteigen.',
            explain: {
              en: 'Claudia (a) lost sleep fearing lost sales, gained evening walk-in shoppers instead, yet still misses a short drop-off stop for elderly customers.',
              ne: 'Claudia (a) को व्यापार घट्ने डर गलत साबित भयो, तर वृद्ध ग्राहक झर्ने छोटो ठाउँ अझै नभएको गुनासो छ।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer plädiert für unbürokratische elektronische Zufahrtslösungen zugunsten handwerklicher Betriebe?',
            options: [
              { key: 'a', label: 'a', text: 'Claudia Mertens' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Köhler' },
              { key: 'd', label: 'd', text: 'Sabine Albrecht' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Paraphrase-Erkennung',
              en: 'Paraphrase match',
              ne: 'अर्थ मिल्ने पहिचान',
            },
            evidence: 'Sinnvoll wären digitale Zufahrtsberechtigungen per Kennzeichenerkennung sowie fest reservierte Handwerkerparkplätze in jeder zweiten Seitenstraße.',
            explain: {
              en: 'Thomas (c) rejects slow paper permits and proposes digital license-plate access plus reserved tradespeople spaces.',
              ne: 'Thomas (c) ले कागजी पासको सट्टा नम्बर प्लेट चिन्ने डिजिटल अनुमति र मिस्त्री पार्किङ प्रस्ताव गरेका छन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer beobachtet im eigenen Beruf positive gesundheitliche Folgen der besseren Luftqualität?',
            options: [
              { key: 'a', label: 'a', text: 'Claudia Mertens' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Köhler' },
              { key: 'd', label: 'd', text: 'Sabine Albrecht' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Krankenhaus-vs.-Arztpraxis-Falle',
              en: 'Hospital-vs.-clinic trap',
              ne: 'अस्पताल र क्लिनिक छुट्याउने जाल',
            },
            evidence: 'in meiner Kinderarztpraxis registriere ich spürbar weniger akute Atemwegsbeschwerden an trockenen Sommertagen, seit die Feinstaubwerte gesunken sind.',
            explain: {
              en: 'Lakshmi mentions working at a hospital (for commuting hours) and Thomas mentions clean air privately, but ONLY pediatrician Sabine (d) observes fewer breathing issues at work.',
              ne: 'Lakshmi ले अस्पतालको सिफ्टको कुरा मात्र गर्छिन् र Thomas ले व्यक्तिगत घुमाइको; काममै श्वासप्रश्वासको समस्या घटेको देख्ने बालरोग विशेषज्ञ Sabine (d) हुन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer lobt, dass umgestaltete Straßen Begegnungsorte ohne Konsumzwang schaffen?',
            options: [
              { key: 'a', label: 'a', text: 'Claudia Mertens' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Köhler' },
              { key: 'd', label: 'd', text: 'Sabine Albrecht' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Tische-vs.-Konsumzwang-Falle',
              en: 'Street-tables trap',
              ne: 'सडकका टेबुलको जाल',
            },
            evidence: 'Jugendliche, Studierende und Rentner können sich dort begegnen, ohne gezwungen zu sein, in einem teuren Café etwas zu bestellen.',
            explain: {
              en: 'Claudia mentions small tables outside her shop, but Lakshmi (b) explicitly highlights public wooden benches where people meet without having to buy anything.',
              ne: 'Claudia ले पसलबाहिरका टेबुलको कुरा गर्छिन्, तर पैसा खर्च नगरी भेटघाट गर्न पाइने बेन्चको प्रशंसा Lakshmi (b) ले गरेकी हुन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer bewertet die autofreie Innenstadt in der Freizeit deutlich wohlwollender als im Berufsalltag?',
            options: [
              { key: 'a', label: 'a', text: 'Claudia Mertens' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Köhler' },
              { key: 'd', label: 'd', text: 'Sabine Albrecht' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Privat-vs.-Beruf-Kontrast',
              en: 'Private-vs.-work contrast',
              ne: 'निजी र पेशागत फरकको जाल',
            },
            evidence: 'Privat sehe ich die Entwicklung übrigens deutlich entspannter: Sonntags spaziere ich mit meinen beiden Enkeln ausgesprochen gern durch die ruhigen Gassen am Fluss',
            explain: {
              en: 'Thomas (c) faces daily hauling hurdles as an electrician, yet privately loves Sunday walks along the quiet river lanes with his grandkids.',
              ne: 'Thomas (c) लाई काममा गाह्रो भए पनि आइतबार नातिनातिनासँग शान्त गल्लीमा घुम्न निकै मन पर्छ।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Welche Person regt eine gebührenfreie Busverbindung zwischen äußeren Parkhäusern und dem Zentrum an?',
            options: [
              { key: 'a', label: 'a', text: 'Claudia Mertens' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Köhler' },
              { key: 'd', label: 'd', text: 'Sabine Albrecht' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bus-Schlüsselwort-Falle',
              en: 'Bus-keyword trap',
              ne: 'बस शब्दमा झुक्किने जाल',
            },
            evidence: 'Wenn die Stadt hier einen kostenlosen Kleinbus zwischen den Parkhäusern am Ring und dem Marktplatz einrichten würde, wäre der letzte große Kritikpunkt der Händler gelöst.',
            explain: {
              en: 'Lakshmi calls for cheaper night buses to outer neighborhoods, while Claudia (a) specifically proposes a free shuttle minibus from ring-road garages to the market square.',
              ne: 'Lakshmi ले रात्रि बसको कुरा गर्छिन्, तर बाहिरी पार्किङबाट बजार चोकसम्म निःशुल्क सानो बस चलाउन Claudia (a) ले सुझाव दिएकी हुन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer hat den eigenen Wohnort gewechselt, nachdem sich die Verkehrslage im Zentrum beruhigt hatte?',
            options: [
              { key: 'a', label: 'a', text: 'Claudia Mertens' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Köhler' },
              { key: 'd', label: 'd', text: 'Sabine Albrecht' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Vorort-vs.-Umzug-Falle',
              en: 'Suburb-mention trap',
              ne: 'बाहिरी क्षेत्र र बसाइँसराइको जाल',
            },
            evidence: 'Erst als unser heutiges Viertel vollständig verkehrsberuhigt wurde, haben wir den Umzug zurück ins Zentrum gewagt',
            explain: {
              en: 'Sabine (d) moved her family back from the suburbs into the center only after the district became traffic-calmed.',
              ne: 'टोल शान्त र सुरक्षित भएपछि मात्र Sabine (d) ले परिवारसहित बाहिरी इलाकाबाट सहर केन्द्रमा बसाइँ सरिन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Sätze einfügen (Artikel [10]–[15] + 8 Sätze a–h = 6)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Sätze einfügen',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen in einer Zeitschrift einen Artikel über das Konzept der „Schwammstadt“. Wählen Sie für jede Lücke [10]–[15] den passenden Satz aus der Auswahl (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Welcher Satz ergänzt den Vorspann [0]?',
          options: [
            {
              key: '0',
              label: '0',
              text: 'Immer mehr Kommunen überdenken deshalb den Umgang mit versiegelten Flächen.',
            },
          ],
          answer: '0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Die Schwammstadt: Wie entsiegelte Plätze Hitze und Starkregen abfedern',
            subhead: 'Warum Asphaltwüsten Großstädte verwundbar machen – und wie Regenwasser zur natürlichen Klimaanlage wird',
            paragraphs: [
              {
                de: 'In vielen europäischen Großstädten wechseln sich heute zwei Extreme in immer kürzeren Abständen ab: wochenlange sommerliche Hitzewellen und plötzliche, wolkenbruchartige Starkregen. [10] Um dieses alte Ableitungsprinzip umzukehren, setzen Stadtplaner inzwischen auf das sogenannte Schwammstadt-Modell, bei dem das Wasser nicht mehr möglichst rasch weggespült wird.',
                marks: [
                  ['wochenlange sommerliche Hitzewellen und plötzliche, wolkenbruchartige Starkregen', 'clue'],
                  ['Um dieses alte Ableitungsprinzip umzukehren', 'answer'],
                ],
              },
              {
                de: 'Kernidee des Ansatzes ist es, städtische Oberflächen so umzugestalten, dass sie Niederschlag wie ein natürlicher Schwamm an Ort und Stelle aufsaugen. [11] In diesen begrünten Vertiefungen kann das Regenwasser nach einem Gewitter langsam durch Kies- und Erdschichten einsickern, statt Keller zu überfluten oder ungefiltert in Flüsse zu schießen.',
                marks: [
                  ['wie ein natürlicher Schwamm an Ort und Stelle aufsaugen', 'clue'],
                  ['In diesen begrünten Vertiefungen', 'answer'],
                ],
              },
              {
                de: 'Ein zweiter Baustein sind großzügige unterirdische Wurzelkammern aus grobem Schotter, in denen Straßenbäume selbst mitten im Zentrum ausreichend Wasser und Luft finden. [12] Messungen aus Pilotquartieren in Kiel und Berlin belegen tatsächlich, dass Straßen mit solchen vitalen Baumreihen im Hochsommer bis zu vier Grad kühler bleiben als benachbarte Asphaltachsen.',
                marks: [
                  ['Straßenbäume selbst mitten im Zentrum ausreichend Wasser und Luft finden', 'clue'],
                  ['im Hochsommer bis zu vier Grad kühler bleiben', 'answer'],
                ],
              },
              {
                de: 'Wo am Boden kaum Platz für neue Parks bleibt, rücken zunehmend die tausenden Flachdächer von Schulen, Lagerhallen und Bushaltestellen in den Blick. Extensive Gründächer mit robusten Sedumpflanzen halten bereits bis zur Hälfte eines kräftigen Sommerregens zurück. [13] Für Hauseigentümer rechnet sich die Begrünung damit nicht nur ökologisch, sondern langfristig auch bei den Instandhaltungskosten.',
                marks: [
                  ['Extensive Gründächer mit robusten Sedumpflanzen', 'clue'],
                  ['rechnet sich die Begrünung damit nicht nur ökologisch, sondern langfristig auch bei den Instandhaltungskosten', 'answer'],
                ],
              },
              {
                de: 'Im dicht gewachsenen Altbaubestand stößt der Umbau allerdings oft schneller auf technische Hürden, als es bunte Planungsbilder vermuten lassen. [14] Jede einzelne Pflanzgrube und Versickerungsmulde muss daher monatelang mit den lokalen Versorgungsbetrieben abgestimmt werden, was Projekte verzögert und verteuert.',
                marks: [
                  ['stößt der Umbau allerdings oft schneller auf technische Hürden', 'clue'],
                  ['monatelang mit den lokalen Versorgungsbetrieben abgestimmt werden', 'answer'],
                ],
              },
              {
                de: 'Flächendeckend entfaltet das Schwammstadt-Prinzip seine volle Schutzwirkung ohnehin erst dann, wenn unzählige kleinere Flächen wie Puzzleteile zusammenwirken. [15] Mehrere Großstädte unterstützen diesen Schritt inzwischen durch direkte Umbauzuschüsse und niedrigere Niederschlagswassergebühren für entsiegelte Grundstücke.',
                marks: [
                  ['wenn unzählige kleinere Flächen wie Puzzleteile zusammenwirken', 'clue'],
                  ['niedrigere Niederschlagswassergebühren für entsiegelte Grundstücke', 'answer'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Über ihre Blätter verdunsten sie die gespeicherte Feuchtigkeit an heißen Tagen wieder und wirken so wie eine natürliche Klimaanlage.',
              },
              {
                key: 'b',
                de: 'Darüber hinaus verzichten immer mehr Anwohner freiwillig auf ein eigenes Auto, sobald neue Parkhäuser am Stadtrand eröffnen.',
              },
              {
                key: 'c',
                de: 'Genau diese doppelte Belastung bringt die klassische Kanalisation aus dem neunzehnten Jahrhundert immer häufiger an ihre Grenzen.',
              },
              {
                key: 'd',
                de: 'Denn unter eng bebauten Straßen verlaufen meist Stromkabel, Fernwärmerohre und Glasfaserleitungen, die kaum Platz für tiefe Gruben lassen.',
              },
              {
                key: 'e',
                de: 'Dafür reicht städtisches Gelände allein nicht aus; auch private Wohnungsunternehmen und Hauseigentümer müssen ihre versiegelten Höfe umgestalten.',
              },
              {
                key: 'f',
                de: 'Dazu werden graue Betonflächen aufgebrochen und durch wasserdurchlässiges Pflaster, Kiesbeete sowie flache Grünmulden ersetzt.',
              },
              {
                key: 'g',
                de: 'Diese historischen Brunnenanlagen stehen jedoch meist unter strengem Denkmalschutz und dürfen baulich nicht verändert werden.',
              },
              {
                key: 'h',
                de: 'Gleichzeitig schützt diese bepflanzte Schicht die empfindliche Dachhaut vor UV-Strahlung und Hagel und verlängert so ihre Lebensdauer deutlich.',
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
            answer: 'c',
            trapTag: {
              de: 'Referenz-Brücke (diese doppelte Belastung)',
              en: 'Backward-forward reference bridge',
              ne: 'अगाडि–पछाडिको सन्दर्भ पुल',
            },
            evidence: 'wochenlange sommerliche Hitzewellen und plötzliche, wolkenbruchartige Starkregen. [10] Um dieses alte Ableitungsprinzip umzukehren',
            explain: {
              en: '“diese doppelte Belastung” picks up the two weather extremes (heatwaves + cloudbursts), and “klassische Kanalisation” unlocks “dieses alte Ableitungsprinzip” right after [10].',
              ne: '“diese doppelte Belastung” अघिल्ला दुई मौसम समस्यासँग जोडिन्छ, र “klassische Kanalisation” ले लगत्तैको “dieses alte Ableitungsprinzip” खोल्छ।',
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
            answer: 'f',
            trapTag: {
              de: 'Pronomen-Kette (Grünmulden → Vertiefungen)',
              en: 'Noun-chain match (Grünmulden → Vertiefungen)',
              ne: 'शब्द-शृङ्खला मिलान',
            },
            evidence: 'Niederschlag wie ein natürlicher Schwamm an Ort und Stelle aufsaugen. [11] In diesen begrünten Vertiefungen',
            explain: {
              en: 'Sentence f introduces “flache Grünmulden” (shallow green hollows), which is directly echoed by “In diesen begrünten Vertiefungen” right after the gap.',
              ne: 'वाक्य f मा आएको “flache Grünmulden” लगत्तैको “In diesen begrünten Vertiefungen” सँग ठ्याक्कै जोडिन्छ।',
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
              de: 'Subjekt-Anschluss (Straßenbäume → sie)',
              en: 'Subject-pronoun link (trees → sie)',
              ne: 'सर्वनाम जडान (रूख → sie)',
            },
            evidence: 'Straßenbäume selbst mitten im Zentrum ausreichend Wasser und Luft finden. [12] Messungen aus Pilotquartieren in Kiel und Berlin belegen tatsächlich',
            explain: {
              en: '“Über ihre Blätter verdunsten sie …” refers back to “Straßenbäume” and sets up the cooling measurements (“bis zu vier Grad kühler”) in the next sentence.',
              ne: '“Über ihre Blätter verdunsten sie” अघिको “Straßenbäume” सँग जोडिन्छ र त्यसपछिको चार डिग्री चिसो हुने मापनसँग मेल खान्छ।',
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
            answer: 'h',
            trapTag: {
              de: 'Themen-Anker (Dachhaut → Instandhaltungskosten)',
              en: 'Cause-effect bridge (roof life → maintenance cost)',
              ne: 'कारण–नतिजा जडान',
            },
            evidence: 'Extensive Gründächer mit robusten Sedumpflanzen halten bereits bis zur Hälfte eines kräftigen Sommerregens zurück. [13] Für Hauseigentümer rechnet sich die Begrünung damit nicht nur ökologisch',
            explain: {
              en: 'Sentence h adds a second benefit (“Gleichzeitig”) — protecting the roof membrane and extending its life — explaining why it pays off on maintenance costs right after [13].',
              ne: 'वाक्य h ले छतको आयु बढाउने दोस्रो फाइदा दिन्छ, जसले लगत्तैको मर्मत खर्च बच्ने तर्कलाई पूरा गर्छ।',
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
            answer: 'd',
            trapTag: {
              de: 'Begründungs-Konnektor (Denn → daher)',
              en: 'Reason-result chain (Denn → daher)',
              ne: 'कारण–परिणाम शृङ्खला (Denn → daher)',
            },
            evidence: 'stößt der Umbau allerdings oft schneller auf technische Hürden ... [14] Jede einzelne Pflanzgrube und Versickerungsmulde muss daher monatelang mit den lokalen Versorgungsbetrieben abgestimmt werden',
            explain: {
              en: '“Denn” explains the technical hurdles (underground power, district-heating, and fiber lines), which directly causes coordination with utility companies (“Versorgungsbetriebe”).',
              ne: '“Denn” ले जमिनमुनिका बिजुली र पाइपलाइनको बाधा बताउँछ, जसकै कारण लगत्तै सेवा प्रदायक संस्थासँग समन्वय गर्नुपर्छ भनिएको छ।',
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
              de: 'Anreiz-Brücke (private Eigentümer → Zuschüsse)',
              en: 'Incentive bridge (private owners → grants)',
              ne: 'प्रोत्साहन जडान (निजी घरधनी → अनुदान)',
            },
            evidence: 'wenn unzählige kleinere Flächen wie Puzzleteile zusammenwirken. [15] Mehrere Großstädte unterstützen diesen Schritt inzwischen durch direkte Umbauzuschüsse',
            explain: {
              en: 'Sentence e brings in private housing companies and owners opening sealed courtyards, which “diesen Schritt” + property rainwater fee reductions support in the final sentence.',
              ne: 'वाक्य e ले निजी घरधनी र आवास कम्पनीले आँगन खोल्नुपर्ने कुरा राख्छ, र अन्तिम वाक्यको अनुदान त्यही कदम (“diesen Schritt”) सँग जोडिन्छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Presseartikel (6 Absätze · 6 MC3 Aufgaben = 16–21)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Presseartikel',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen in einer überregionalen Zeitung einen Artikel über klimafreundliche Baustoffe und nachhaltige Architektur. Wählen Sie bei jeder Aufgabe (16–21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Holz, Lehm und digitale Pässe: Wie Baustoffe das Stadtklima neu prägen',
            subhead: 'Der Bausektor verursacht rund ein Drittel der weltweiten Treibhausgase – doch eine leise Materialwende nimmt Fahrt auf',
            paragraphs: [
              {
                de: 'Kaum ein Industriezweig beeinflusst das Weltklima so massiv wie das Bauen, und im Mittelpunkt steht dabei ein Werkstoff, ohne den die moderne Stadt kaum vorstellbar wäre: Beton. Allein das Brennen von Kalkstein zu Zement setzt gewaltige Mengen Kohlendioxid frei, weil die Öfen auf über eintausendvierhundert Grad erhitzt werden müssen und zudem chemische Reaktionen im Gestein selbst Gas abgeben. Fachleute betonen dennoch, dass eine pauschale Verteufelung wenig hilft. Für Brückenpfeiler oder tiefe Fundamente bleibt Stahlbeton vorerst unverzichtbar; entscheidend sei vielmehr, ihn nur noch dort einzusetzen, wo seine enorme Druckfestigkeit tatsächlich gebraucht wird.',
                marks: [
                  ['pauschale Verteufelung wenig hilft', 'clue'],
                  ['ihn nur noch dort einzusetzen, wo seine enorme Druckfestigkeit tatsächlich gebraucht wird', 'answer'],
                ],
              },
              {
                de: 'In den oberen Stockwerken von Wohn- und Bürohäusern erlebt dagegen ein jahrtausendealter Baustoff ein spektakuläres Comeback: Holz. Dank industriell verleimter Brettsperrholzplatten entstehen heute in Hamburg, Wien und Heilbronn mehrgeschossige Gebäude mit zehn oder mehr Etagen, die deutlich leichter sind als klassische Steinbauten. Die frühere Skepsis von Versicherungen und Feuerwehren hat sich weitgehend gelegt, seit Brandversuche bewiesen haben, dass dicke Holzbalken im Feuer eine schützende Verkohlungsschicht bilden und ihre Tragfähigkeit länger kalkulierbar bleibt als bei ungeschütztem Stahl, der bei extremer Hitze abrupt nachgibt.',
                marks: [
                  ['frühere Skepsis von Versicherungen und Feuerwehren hat sich weitgehend gelegt', 'clue'],
                  ['dicke Holzbalken im Feuer eine schützende Verkohlungsschicht bilden und ihre Tragfähigkeit länger kalkulierbar bleibt', 'answer'],
                ],
              },
              {
                de: 'Noch überraschender wirkt die Rückkehr von ungebranntem Lehm in urbane Neubauten. Da das Material oft direkt aus dem Aushub großer Baugruben gewonnen werden kann, entfallen sowohl energieintensive Brennöfen als auch lange Lkw-Transporte. In Innenräumen regulieren Lehmwände die Luftfeuchtigkeit ganz ohne Technik und dämpfen sommerliche Hitze spürbar. Seinem Einsatz im ganz großen Maßstab steht bisher vor allem eines im Weg: Viele Baufirmen scheuen den höheren manuellen Verarbeitungsaufwand und greifen aus Zeitdruck lieber zu standardisierten Gipskartonplatten aus dem Großhandel.',
                marks: [
                  ['entfallen sowohl energieintensive Brennöfen als auch lange Lkw-Transporte', 'clue'],
                  ['scheuen den höheren manuellen Verarbeitungsaufwand und greifen aus Zeitdruck lieber zu standardisierten Gipskartonplatten', 'answer'],
                ],
              },
              {
                de: 'Parallel zur Wahl neuer Rohstoffe verändert sich auch das Denken über den gesamten Lebenszyklus eines Hauses. Moderne Planungsbüros erstellen zunehmend digitale Gebäuderessourcenpässe, in denen jeder verbaute Träger, jedes Fensterformat und jeder Klebstoff präzise verzeichnet ist. Wird ein Geschäftsgebäude nach dreißig Jahren umgebaut, müssen Abbruchunternehmen nicht länger blind alles zu minderwertigem Straßenschotter zermahlen. Stattdessen lassen sich sortenreine Elemente rechtzeitig über digitale Börsen an neue Baustellen vermitteln – vorausgesetzt, die Teile wurden beim Bau geschraubt statt unlösbar verklebt.',
                marks: [
                  ['jeder verbaute Träger, jedes Fensterformat und jeder Klebstoff präzise verzeichnet ist', 'clue'],
                  ['sortenreine Elemente rechtzeitig über digitale Börsen an neue Baustellen vermitteln – vorausgesetzt, die Teile wurden beim Bau geschraubt', 'answer'],
                ],
              },
              {
                de: 'Ob sich diese klimafreundlichen Verfahren aus der Nische befreien, hängt maßgeblich von der öffentlichen Hand ab. Städte, Länder und der Bund vergeben jedes Jahr Bauaufträge in Milliardenhöhe für Schulen, Kliniken und Behörden. Solange bei Ausschreibungen fast ausschließlich der niedrigste Angebotspreis den Zuschlag erhält, haben Betriebe mit nachhaltigen Baustoffen oft das Nachsehen. Erste Vorreiterkommunen bewerten deshalb neben dem Preis nun auch die gesamte CO2-Bilanz über fünfzig Jahre – und zwingen so die großen Baukonzerne, ihre Lieferketten rasch umzustellen.',
                marks: [
                  ['fast ausschließlich der niedrigste Angebotspreis den Zuschlag erhält', 'trap'],
                  ['bewerten deshalb neben dem Preis nun auch die gesamte CO2-Bilanz über fünfzig Jahre', 'answer'],
                ],
              },
              {
                de: 'Wunder über Nacht verspricht die neue Baukultur allerdings nicht. Wälder liefern nicht unbegrenzt Bauholz, und der Umbau einer ganzen Branche braucht neue Ausbildungen auf den Baustellen ebenso wie verlässliche Normen. Dennoch zeigen die bisherigen Leuchtturmprojekte eines unmissverständlich: Die Werkzeuge für klimagerechte Städte liegen längst auf dem Tisch – was jetzt zählt, ist der politische und wirtschaftliche Mut, sie zum neuen Normalfall zu machen.',
                marks: [
                  ['Wälder liefern nicht unbegrenzt Bauholz', 'trap'],
                  ['Die Werkzeuge für klimagerechte Städte liegen längst auf dem Tisch – was jetzt zählt, ist der politische und wirtschaftliche Mut, sie zum neuen Normalfall zu machen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Welche Haltung vertreten Fachleute laut dem ersten Absatz zum Baustoff Beton?',
            options: [
              { key: 'a', label: 'a', text: 'Er sollte weltweit sofort durch andere Werkstoffe ersetzt werden.' },
              { key: 'b', label: 'b', text: 'Er sollte gezielt auf Bauteile beschränkt werden, die wirklich hohe Festigkeit erfordern.' },
              { key: 'c', label: 'c', text: 'Sein Klimaeffekt entsteht ausschließlich durch die hohen Ofentemperaturen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Radikalisierungs- & Ausschließlich-Falle',
              en: 'Overstatement & “exclusively” trap',
              ne: 'अतिशयोक्ति र “मात्र” शब्दको जाल',
            },
            evidence: 'entscheidend sei vielmehr, ihn nur noch dort einzusetzen, wo seine enorme Druckfestigkeit tatsächlich gebraucht wird.',
            explain: {
              en: 'Experts oppose blanket demonization (killing a) and note both kiln heat AND chemical stone reactions release CO2 (killing c); they recommend targeted use where strength is needed.',
              ne: 'विज्ञले कंक्रीट पूरै बन्द गरौँ भन्दैनन्, बरु जहाँ अत्यधिक मजबुती चाहिन्छ त्यहाँ मात्र सीमित प्रयोग गर्नुपर्छ भन्छन्।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Warum hat die frühere Zurückhaltung von Feuerwehren gegenüber mehrgeschossigen Holzbauten abgenommen?',
            options: [
              { key: 'a', label: 'a', text: 'Tests haben gezeigt, dass dickes Holz im Brandfall planbar stabil bleibt.' },
              { key: 'b', label: 'b', text: 'Moderne Holzgebäude dürfen grundsätzlich nicht höher als drei Etagen sein.' },
              { key: 'c', label: 'c', text: 'Ungeschützter Stahl brennt heute deutlich leichter als verleimtes Holz.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Detail-Verzerrungs-Falle',
              en: 'Distorted-comparison trap',
              ne: 'तुलना बङ्ग्याउने जाल',
            },
            evidence: 'seit Brandversuche bewiesen haben, dass dicke Holzbalken im Feuer eine schützende Verkohlungsschicht bilden und ihre Tragfähigkeit länger kalkulierbar bleibt',
            explain: {
              en: 'Fire tests proved thick timber chars protectively and holds load predictably longer than bare steel (steel yields suddenly in extreme heat, not “burns easily”; timber buildings reach 10+ stories).',
              ne: 'आगलागी परीक्षणमा बाक्लो काठले बाहिरी सुरक्षा तह बनाउने र भार थाम्ने क्षमता लामो समय अनुमान गर्न सकिने प्रमाणित भयो।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Was bremst derzeit noch eine breite Verwendung von Lehm auf großen Baustellen?',
            options: [
              { key: 'a', label: 'a', text: 'Die weiten Transportwege aus ausländischen Steinbrüchen.' },
              { key: 'b', label: 'b', text: 'Die mangelnde Fähigkeit von Lehmwänden, Feuchtigkeit aufzunehmen.' },
              { key: 'c', label: 'c', text: 'Der höhere handwerkliche Zeitaufwand im Vergleich zu Fertigplatten.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Gegenteil-Falle',
              en: 'Exact-opposite trap',
              ne: 'ठ्याक्कै उल्टो अर्थको जाल',
            },
            evidence: 'Viele Baufirmen scheuen den höheren manuellen Verarbeitungsaufwand und greifen aus Zeitdruck lieber zu standardisierten Gipskartonplatten aus dem Großhandel.',
            explain: {
              en: 'Clay comes locally from excavation pits and regulates humidity naturally; firms hesitate because manual application takes longer under deadline pressure than drywall panels.',
              ne: 'माटो स्थानीय खाल्डोबाटै पाइन्छ र ओस नियन्त्रण गर्छ; निर्माण कम्पनीहरू समयको चापले गर्दा हातले लगाउन बढी समय लाग्ने देखेर पछि हट्छन्।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Welches Ziel verfolgen digitale Gebäuderessourcenpässe laut dem vierten Absatz?',
            options: [
              { key: 'a', label: 'a', text: 'Sie sollen alte Bauwerke möglichst rasch zu Straßenschotter verarbeiten.' },
              { key: 'b', label: 'b', text: 'Sie ermöglichen es, verbaute Materialien bei späteren Umbauten gezielt weiterzugeben.' },
              { key: 'c', label: 'c', text: 'Sie verpflichten Hauseigentümer, Gebäude alle dreißig Jahre abzureißen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Alt-vs.-Neu-Verwechslungs-Falle',
              en: 'Old-practice vs. new-goal trap',
              ne: 'पुरानो चलन र नयाँ लक्ष्य मिसिने जाल',
            },
            evidence: 'Stattdessen lassen sich sortenreine Elemente rechtzeitig über digitale Börsen an neue Baustellen vermitteln – vorausgesetzt, die Teile wurden beim Bau geschraubt',
            explain: {
              en: 'Crushing into road gravel is the OLD wasteful practice; digital passports catalog every component so clean, screwed parts can be matched to new sites.',
              ne: 'गिट्टी बनाउने त पुरानो गलत तरिका हो; डिजिटल पासपोर्टले हरेक सामग्रीको विवरण राखेर पछि अर्को निर्माणमा पुनः प्रयोग गर्न सजिलो बनाउँछ।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Wie wollen erste Vorreiterkommunen große Baukonzerne zu klimafreundlicheren Lieferketten bewegen?',
            options: [
              { key: 'a', label: 'a', text: 'Sie berücksichtigen bei der Auftragsvergabe neben dem Preis auch langfristige Klimadaten.' },
              { key: 'b', label: 'b', text: 'Sie vergeben öffentliche Bauprojekte künftig grundsätzlich an den billigsten Bieter.' },
              { key: 'c', label: 'c', text: 'Sie schließen große Bauunternehmen vollständig von Ausschreibungen aus.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bisher-vs.-Neu-Falle',
              en: 'Status-quo vs. reform trap',
              ne: 'पुरानो नियम र नयाँ सुधारको जाल',
            },
            evidence: 'Erste Vorreiterkommunen bewerten deshalb neben dem Preis nun auch die gesamte CO2-Bilanz über fünfzig Jahre',
            explain: {
              en: 'Awarding solely to the cheapest bidder is the problem they are changing; pioneer cities now score the 50-year CO2 footprint alongside price.',
              ne: 'सस्तो बोलकबोल मात्र हेर्ने पुरानो चलन बदल्दै अगुवा सहरहरूले अब मूल्यसँगै ५० वर्षको CO2 प्रभाव पनि मूल्यांकन गर्न थालेका छन्।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Zu welchem Fazit kommt der Autor am Ende des Artikels?',
            options: [
              { key: 'a', label: 'a', text: 'Nachhaltige Baustoffe müssen erst noch grundlegend neu erfunden werden.' },
              { key: 'b', label: 'b', text: 'Da Wälder knapp sind, wird die Materialwende in den Städten voraussichtlich scheitern.' },
              { key: 'c', label: 'c', text: 'Die technischen Lösungen existieren bereits, müssen aber entschlossener umgesetzt werden.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zugeständnis-vs.-Schlussfolgerung-Falle',
              en: 'Caveat-vs.-verdict trap',
              ne: 'चेतावनी र मुख्य निष्कर्ष छुट्याउने जाल',
            },
            evidence: 'Die Werkzeuge für klimagerechte Städte liegen längst auf dem Tisch – was jetzt zählt, ist der politische und wirtschaftliche Mut, sie zum neuen Normalfall zu machen.',
            explain: {
              en: 'He notes timber limits as a realistic caveat, then concludes with “Dennoch”: the tools are already on the table — what’s needed now is the courage to make them standard.',
              ne: 'काठको सीमाबारे सचेत गराए पनि “Dennoch” पछि निष्कर्ष दिन्छन् — उपायहरू पहिले नै तयार छन्, अब तिनलाई नियमित बनाउने आँट मात्र चाहिन्छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Acht Meinungen (8 Leserkommentare a–h · 6 = 22–27)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Acht Meinungen',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen in einer Online-Zeitung acht Leserkommentare (a–h) zum Thema „Sollte das Mindesthaltbarkeitsdatum abgeschafft werden?“. Beispiel 0 gehört zu Kommentar a. Entscheiden Sie, welcher Kommentar (b–h) zu welcher Aussage (22–27) passt. Ein Kommentar bleibt übrig.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Wer befürwortet deutlich sichtbare Rabattregale für Waren kurz vor dem Ablaufdatum?',
          options: [
            { key: 'a', label: 'a', text: 'Maren' },
            { key: 'b', label: 'b', text: 'Lukas' },
            { key: 'c', label: 'c', text: 'Sevda' },
            { key: 'd', label: 'd', text: 'Rainer' },
            { key: 'e', label: 'e', text: 'Kerstin' },
            { key: 'f', label: 'f', text: 'Daniel' },
            { key: 'g', label: 'g', text: 'Birgit' },
            { key: 'h', label: 'h', text: 'Oskar' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Mindesthaltbarkeitsdatum abschaffen?',
            cards: [
              {
                key: 'a',
                title: 'Maren (31, Erfurt)',
                de: 'Ich finde das Datum gar nicht das Hauptproblem, sondern wie Märkte damit umgehen. Wenn jeder Supermarkt direkt am Eingang ein großes, gut beleuchtetes Rabattregal für Joghurt, Brot und Käse mit knapper Frist hätte, würden viel mehr Leute bewusst zugreifen, statt nur nach hinten ins Regal zu greifen.',
                marks: [
                  ['großes, gut beleuchtetes Rabattregal für Joghurt, Brot und Käse mit knapper Frist', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Lukas (46, Lübeck)',
                de: 'Viele werfen Nudeln oder Salz weg, weil sie das Mindesthaltbarkeitsdatum mit dem strengen Verbrauchsdatum auf Hackfleisch verwechseln. Statt jedes Datum zu streichen, bräuchten wir endlich klar getrennte farbige Symbole auf der Verpackung: Grün für „oft viel länger genießbar“, Rot für „danach wirklich riskant“.',
                marks: [
                  ['Mindesthaltbarkeitsdatum mit dem strengen Verbrauchsdatum auf Hackfleisch verwechseln', 'clue'],
                  ['klar getrennte farbige Symbole auf der Verpackung', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Sevda (28, Mannheim)',
                de: 'Ehrlich gesagt haben viele junge Erwachsene nie gelernt, ob ein Apfel noch gut ist oder wie man aus trockenem Brot einen Auflauf macht. Wenn Hauswirtschaft und sinnvolle Resteküche wieder fester Teil des Schulunterrichts wären, würden viel weniger Menschen blind einem aufgedruckten Datum vertrauen.',
                marks: [
                  ['Hauswirtschaft und sinnvolle Resteküche wieder fester Teil des Schulunterrichts wären', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Rainer (63, Passau)',
                de: 'Seit ich allein lebe, ärgere ich mich wöchentlich über riesige Familienpackungen und Lockangebote nach dem Motto „Nimm drei, zahl zwei“. Wer nur für eine Person kocht, bekommt ein ganzes Netz Kartoffeln oder ein Kilogramm Möhren oft kaum rechtzeitig aufgebraucht. Kleinere Verkaufseinheiten ohne Strafpreis würden mehr retten als jede neue Debatte übers Datum.',
                marks: [
                  ['riesige Familienpackungen und Lockangebote nach dem Motto „Nimm drei, zahl zwei“', 'clue'],
                  ['Kleinere Verkaufseinheiten ohne Strafpreis würden mehr retten', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Kerstin (37, Freiburg)',
                de: 'In Hotels und Restaurants sehe ich eigentlich die größte Verschwendung: riesige Frühstücksbuffets, auf denen kurz vor Schluss noch ganze Berge an Rührei liegen. Kleinere Teller am Buffet und kostenlose Mitnahmeboxen für nicht aufgegessene Portionen könnten in der Gastronomie sofort enorme Mengen einsparen.',
                marks: [
                  ['riesige Frühstücksbuffets', 'trap'],
                  ['kostenlose Mitnahmeboxen für nicht aufgegessene Portionen', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Daniel (24, Potsdam)',
                de: 'Es ist mir zu bequem, immer nur über Handel und Etiketten zu schimpfen. Die meisten Lebensmittel verderben schließlich in unseren eigenen Küchen, weil wir hungrig und ohne Liste einkaufen gehen. Wer einmal pro Woche seinen Kühlschrank prüft und einen kurzen Essensplan schreibt, reduziert seinen Müll fast über Nacht.',
                marks: [
                  ['immer nur über Handel und Etiketten zu schimpfen', 'clue'],
                  ['einmal pro Woche seinen Kühlschrank prüft und einen kurzen Essensplan schreibt', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Birgit (55, Osnabrück)',
                de: 'Über die größte Lücke spricht kaum jemand: Tonnenweise frische Möhren, Gurken und Äpfel schaffen es gar nicht erst bis zum Datum im Regal, weil sie für die strengen Schönheitsnormen der Handelsketten zu krumm oder zu klein gewachsen sind. Ich hole mein Gemüse deshalb direkt über eine regionale Erntekiste vom Hof.',
                marks: [
                  ['für die strengen Schönheitsnormen der Handelsketten zu krumm oder zu klein gewachsen sind', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Oskar (41, Saarbrücken)',
                de: 'Ich warne davor, das Datum pauschal abzuschaffen. Meine Mutter riecht nach einer Infektion kaum noch etwas, und mein sehbehinderter Nachbar verlässt sich im Alltag fest auf gut lesbare Angaben. Ohne verlässliche Orientierung auf der Packung würden besonders verletzliche Menschen unnötig verunsichert oder gesundheitlich gefährdet.',
                marks: [
                  ['riecht nach einer Infektion kaum noch etwas, und mein sehbehinderter Nachbar verlässt sich im Alltag fest auf gut lesbare Angaben', 'clue'],
                  ['besonders verletzliche Menschen unnötig verunsichert oder gesundheitlich gefährdet', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer sieht in übergroßen Verpackungen und Mengenrabatten eine Hauptursache für Abfall in Single-Haushalten?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Sevda' },
              { key: 'd', label: 'd', text: 'Rainer' },
              { key: 'e', label: 'e', text: 'Kerstin' },
              { key: 'f', label: 'f', text: 'Daniel' },
              { key: 'g', label: 'g', text: 'Birgit' },
              { key: 'h', label: 'h', text: 'Oskar' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Portions-Verwechslungs-Falle',
              en: 'Portion-size vs. pack-size trap',
              ne: 'प्याकेट आकार र होटल प्लेटको जाल',
            },
            evidence: 'ärgere ich mich wöchentlich über riesige Familienpackungen und Lockangebote nach dem Motto „Nimm drei, zahl zwei“. Wer nur für eine Person kocht',
            explain: {
              en: 'Kerstin (e) talks about large hotel buffets (trap), while Rainer (d) specifically targets oversized family packs and 3-for-2 deals hurting single-person households.',
              ne: 'Kerstin (e) ले होटलको बुफेबारे लेखेकी छन्; एक्लै बस्नेका लागि ठूला प्याकेट र “तीन किन, दुई तिर” अफर समस्या भएको कुरा Rainer (d) को हो।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer bemängelt, dass einwandfreies Gemüse wegen optischer Ansprüche schon vor dem Verkauf aussortiert wird?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Sevda' },
              { key: 'd', label: 'd', text: 'Rainer' },
              { key: 'e', label: 'e', text: 'Kerstin' },
              { key: 'f', label: 'f', text: 'Daniel' },
              { key: 'g', label: 'g', text: 'Birgit' },
              { key: 'h', label: 'h', text: 'Oskar' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Paraphrase-Erkennung',
              en: 'Paraphrase match',
              ne: 'अर्थ मिलानको पहिचान',
            },
            evidence: 'Tonnenweise frische Möhren, Gurken und Äpfel schaffen es gar nicht erst bis zum Datum im Regal, weil sie für die strengen Schönheitsnormen der Handelsketten zu krumm oder zu klein gewachsen sind.',
            explain: {
              en: 'Birgit (g) criticizes strict cosmetic standards (“Schönheitsnormen”) that reject crooked or small produce before it even reaches supermarket shelves.',
              ne: 'बाङ्गो वा सानो भएकै कारण पसल पुग्नुअघि नै ताजा तरकारी फालिने सौन्दर्य मापदण्डको विरोध Birgit (g) ले गरेकी हुन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer schlägt eine leicht erkennbare visuelle Unterscheidung zwischen zwei verschiedenen Datumsarten vor?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Sevda' },
              { key: 'd', label: 'd', text: 'Rainer' },
              { key: 'e', label: 'e', text: 'Kerstin' },
              { key: 'f', label: 'f', text: 'Daniel' },
              { key: 'g', label: 'g', text: 'Birgit' },
              { key: 'h', label: 'h', text: 'Oskar' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Visuell-Hinweis-Falle',
              en: 'Visual-cue vs. vision-impairment trap',
              ne: 'रङ्गीन संकेत र आँखाको समस्या छुट्याउने जाल',
            },
            evidence: 'bräuchten wir endlich klar getrennte farbige Symbole auf der Verpackung: Grün für „oft viel länger genießbar“, Rot für „danach wirklich riskant“.',
            explain: {
              en: 'Oskar (h) mentions readable print for his visually impaired neighbor, whereas Lukas (b) proposes distinct green/red icons to separate best-before from use-by dates.',
              ne: 'Oskar (h) ले दृष्टिविहीन छिमेकीको कुरा गर्छन्; दुई खाले मिति छुट्याउन हरियो र रातो चिन्ह राख्नुपर्ने सुझाव Lukas (b) को हो।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer fürchtet Nachteile für Menschen, die Frische nicht problemlos mit ihren eigenen Sinnen prüfen können?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Sevda' },
              { key: 'd', label: 'd', text: 'Rainer' },
              { key: 'e', label: 'e', text: 'Kerstin' },
              { key: 'f', label: 'f', text: 'Daniel' },
              { key: 'g', label: 'g', text: 'Birgit' },
              { key: 'h', label: 'h', text: 'Oskar' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Sinnesprüfung-vs.-Ausfall-Falle',
              en: 'Senses-learning vs. sensory-loss trap',
              ne: 'इन्द्रिय जाँच र इन्द्रिय कमजोरी छुट्याउने जाल',
            },
            evidence: 'Meine Mutter riecht nach einer Infektion kaum noch etwas, und mein sehbehinderter Nachbar verlässt sich im Alltag fest auf gut lesbare Angaben.',
            explain: {
              en: 'Oskar (h) highlights his mother’s lost sense of smell and his visually impaired neighbor who cannot simply rely on looking or sniffing.',
              ne: 'संक्रमणपछि गन्ध थाहा नपाउने आमा र कम देख्ने छिमेकीका लागि मिति हटाउँदा जोखिम हुने चिन्ता Oskar (h) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer hält praktisches Wissen über die Verwertung von Essensresten im Unterricht für entscheidend?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Sevda' },
              { key: 'd', label: 'd', text: 'Rainer' },
              { key: 'e', label: 'e', text: 'Kerstin' },
              { key: 'f', label: 'f', text: 'Daniel' },
              { key: 'g', label: 'g', text: 'Birgit' },
              { key: 'h', label: 'h', text: 'Oskar' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Privatküche-vs.-Schule-Falle',
              en: 'Home-planning vs. school-class trap',
              ne: 'घरको योजना र स्कुल कक्षाको जाल',
            },
            evidence: 'Wenn Hauswirtschaft und sinnvolle Resteküche wieder fester Teil des Schulunterrichts wären',
            explain: {
              en: 'Sevda (c) calls for bringing home economics and leftover cooking (“Resteküche”) back into school classes.',
              ne: 'बाँकी खानाको सदुपयोग र गृहविज्ञान फेरि स्कुलको पढाइमा राख्नुपर्ने धारणा Sevda (c) को हो।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer fordert Verbraucherinnen und Verbraucher auf, ihr eigenes Einkaufsverhalten besser zu organisieren?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Sevda' },
              { key: 'd', label: 'd', text: 'Rainer' },
              { key: 'e', label: 'e', text: 'Kerstin' },
              { key: 'f', label: 'f', text: 'Daniel' },
              { key: 'g', label: 'g', text: 'Birgit' },
              { key: 'h', label: 'h', text: 'Oskar' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Schuldzuweisungs-Kontrast',
              en: 'Self-responsibility match',
              ne: 'आफ्नै जिम्मेवारीको पहिचान',
            },
            evidence: 'Wer einmal pro Woche seinen Kühlschrank prüft und einen kurzen Essensplan schreibt, reduziert seinen Müll fast über Nacht.',
            explain: {
              en: 'Daniel (f) pushes back against blaming only stores and labels, urging shoppers to check the fridge, avoid hungry impulse buys, and write a weekly meal plan.',
              ne: 'पसललाई मात्र दोष दिनुको सट्टा हप्तामा एकपटक फ्रिज हेरेर खानाको योजना र लिस्ट बनाउने सल्लाह Daniel (f) ले दिएका छन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 5 · Regeln & Überschriften (3 Abschnitte + 8 Titel a–h = 3)
      // -----------------------------------------------------------------------
      {
        teil: 5,
        title: 'Regeln & Überschriften',
        suggestedMin: 11,
        directionsDe:
          'Sie lesen Auszüge aus der Nutzungsordnung einer städtischen Fahrradparkgarage am Radschnellweg-Knotenpunkt. Ordnen Sie jedem Abschnitt (28–30) die passende Überschrift aus der Liste (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Nutzungsordnung: Städtisches Radparkhaus & Radschnellweg-Servicestation',
            subhead: 'Mobilitätsbetriebe der Stadt · Gültig ab 1. April',
            paragraphs: [
              {
                de: '(28) Tagesstellplätze stehen allen Nutzerinnen und Nutzern gegen Entrichtung der regulären Parkgebühr bis zu einer ununterbrochenen Dauer von maximal vierzehn Tagen zur Verfügung; für Berufspendler können zusätzlich personengebundene Monats- oder Jahresboxen gebucht werden. Fahrräder, die ohne gültiges Dauerticket länger als vier Wochen unbewegt abgestellt bleiben oder nicht verkehrstauglich sind, werden nach vorheriger Kennzeichnung kostenpflichtig entfernt, sechs Monate verwahrt und danach öffentlich versteigert.',
                marks: [
                  ['bis zu einer ununterbrochenen Dauer von maximal vierzehn Tagen', 'answer'],
                  ['personengebundene Monats- oder Jahresboxen gebucht werden', 'answer'],
                  ['kostenpflichtig entfernt, sechs Monate verwahrt und danach öffentlich versteigert', 'trap'],
                ],
              },
              {
                de: '(29) In den gekennzeichneten Ladefächern dürfen ausschließlich technisch unbeschädigte Akkus von Pedelecs und E-Lastenrädern mit dem jeweils zugelassenen Original-Ladegerät geladen werden. Das Aufladen beschädigter, aufgeblähter oder eigenhändig umgebauter Batterien sowie das unbeaufsichtigte Anschließen an normale Steckdosen außerhalb der feuerfesten Schließfächer ist aus Gründen des vorbeugenden Brandschutzes streng untersagt. Bei Zuwiderhandlung haftet die nutzende Person für sämtliche daraus entstehenden Gebäudeschäden.',
                marks: [
                  ['ausschließlich technisch unbeschädigte Akkus von Pedelecs und E-Lastenrädern mit dem jeweils zugelassenen Original-Ladegerät geladen werden', 'answer'],
                  ['aus Gründen des vorbeugenden Brandschutzes streng untersagt', 'answer'],
                  ['haftet die nutzende Person für sämtliche daraus entstehenden Gebäudeschäden', 'trap'],
                ],
              },
              {
                de: '(30) Inhaberinnen und Inhaber eines gültigen Stadtausweises können an der Servicetheke bis zu zweimal monatlich ein elektrisches Lastenrad für vierundzwanzig Stunden gebührenfrei entleihen. Vor Fahrtantritt sind Bremsen, Beleuchtung und Reifendruck eigenverantwortlich zu prüfen. Festgestellte technische Mängel, Unfallschäden oder der Verlust des Schlüssels müssen noch vor der Rückgabe telefonisch oder über das Online-Formular gemeldet werden, damit das Fahrzeug für nachfolgende Buchungen rechtzeitig gesperrt werden kann.',
                marks: [
                  ['ein elektrisches Lastenrad für vierundzwanzig Stunden gebührenfrei entleihen', 'answer'],
                  ['Bremsen, Beleuchtung und Reifendruck eigenverantwortlich zu prüfen', 'clue'],
                  ['noch vor der Rückgabe telefonisch oder über das Online-Formular gemeldet werden', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Gebühren und Ersatzteilpreise in der angeschlossenen Fahrradwerkstatt' },
              { key: 'b', de: 'Öffnungszeiten und Zugangsregeln für das Bahnhofsgebäude' },
              { key: 'c', de: 'Sicherheitsvorschriften für das Aufladen von E-Bike-Akkus' },
              { key: 'd', de: 'Haftung der Stadt bei Diebstahl ungesicherter Fahrräder' },
              { key: 'e', de: 'Termine und Ablauf der halbjährlichen Fahrradversteigerungen' },
              { key: 'f', de: 'Zulässige Parkdauer, Dauermiete und Entfernung zurückgelassener Räder' },
              { key: 'g', de: 'Vorfahrts- und Tempolimits auf dem angrenzenden Radschnellweg' },
              { key: 'h', de: 'Bedingungen für die Lastenrad-Ausleihe und Pflicht zur Schadensmeldung' },
            ],
          },
        ],
        questions: [
          {
            num: 28,
            format: 'match',
            prompt: 'Welche Überschrift (a–h) passt zu Abschnitt (28)?',
            options: [
              { key: 'a', label: 'a', text: 'Überschrift a' },
              { key: 'b', label: 'b', text: 'Überschrift b' },
              { key: 'c', label: 'c', text: 'Überschrift c' },
              { key: 'd', label: 'd', text: 'Überschrift d' },
              { key: 'e', label: 'e', text: 'Überschrift e' },
              { key: 'f', label: 'f', text: 'Überschrift f' },
              { key: 'g', label: 'g', text: 'Überschrift g' },
              { key: 'h', label: 'h', text: 'Überschrift h' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Schlussdetail-Falle (Versteigerung)',
              en: 'Final-word trap (auctions)',
              ne: 'अन्तिम शब्दमा अड्किने जाल',
            },
            evidence: 'bis zu einer ununterbrochenen Dauer von maximal vierzehn Tagen ... Monats- oder Jahresboxen ... kostenpflichtig entfernt',
            explain: {
              en: 'Heading e zooms in on the single closing mention of public auctions (no dates or auction schedule are given!), whereas f covers the whole section: parking duration, long-term rentals, and removal of abandoned bikes.',
              ne: 'शीर्षक e अन्तिम शब्द “लिलामी” मा मात्र अड्किएको छ; शीर्षक f ले पूरै नियम (पार्किङ अवधि, मासिक बुकिङ र बेवारिसे साइकल हटाउने) समेट्छ।',
            },
          },
          {
            num: 29,
            format: 'match',
            prompt: 'Welche Überschrift (a–h) passt zu Abschnitt (29)?',
            options: [
              { key: 'a', label: 'a', text: 'Überschrift a' },
              { key: 'b', label: 'b', text: 'Überschrift b' },
              { key: 'c', label: 'c', text: 'Überschrift c' },
              { key: 'd', label: 'd', text: 'Überschrift d' },
              { key: 'e', label: 'e', text: 'Überschrift e' },
              { key: 'f', label: 'f', text: 'Überschrift f' },
              { key: 'g', label: 'g', text: 'Überschrift g' },
              { key: 'h', label: 'h', text: 'Überschrift h' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Haftungs-Verwechslungs-Falle',
              en: 'Liability-flip trap',
              ne: 'दायित्व उल्ट्याउने जाल',
            },
            evidence: 'dürfen ausschließlich technisch unbeschädigte Akkus von Pedelecs und E-Lastenrädern mit dem jeweils zugelassenen Original-Ladegerät geladen werden ... vorbeugenden Brandschutzes streng untersagt',
            explain: {
              en: 'Heading d talks about CITY liability for bike theft (not mentioned — here the USER is liable for fire/building damage); heading c matches the full focus on safe e-bike battery charging.',
              ne: 'शीर्षक d मा चोरी हुँदा सहरको दायित्व भनिएको छ (यहाँ प्रयोगकर्ताको दायित्व छ); शीर्षक c ले ब्याट्री चार्ज गर्ने सुरक्षा नियम पूरै समेट्छ।',
            },
          },
          {
            num: 30,
            format: 'match',
            prompt: 'Welche Überschrift (a–h) passt zu Abschnitt (30)?',
            options: [
              { key: 'a', label: 'a', text: 'Überschrift a' },
              { key: 'b', label: 'b', text: 'Überschrift b' },
              { key: 'c', label: 'c', text: 'Überschrift c' },
              { key: 'd', label: 'd', text: 'Überschrift d' },
              { key: 'e', label: 'e', text: 'Überschrift e' },
              { key: 'f', label: 'f', text: 'Überschrift f' },
              { key: 'g', label: 'g', text: 'Überschrift g' },
              { key: 'h', label: 'h', text: 'Überschrift h' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Werkstatt-Falle (Mängel vs. Reparatur)',
              en: 'Repair-shop trap',
              ne: 'मर्मत पसलमा झुक्किने जाल',
            },
            evidence: 'ein elektrisches Lastenrad für vierundzwanzig Stunden gebührenfrei entleihen ... Festgestellte technische Mängel, Unfallschäden oder der Verlust des Schlüssels müssen noch vor der Rückgabe ... gemeldet werden',
            explain: {
              en: 'Heading a lures readers who see “technische Mängel” and “Servicetheke”, yet no repair prices exist here — heading h accurately covers free cargo-bike borrowing and mandatory defect reporting.',
              ne: '“technische Mängel” देखेर मर्मत शुल्क (a) लाग्न सक्छ, तर यहाँ मर्मत मूल्य छैन — शीर्षक h ले लास्टेनराड सापटी र खराबी रिपोर्ट गर्ने नियम ठ्याक्कै समेट्छ।',
            },
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL SCHREIBEN · 75 Minuten · 2 Aufgaben (60 + 40 Punkte)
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
          'Sie schreiben einen Forumsbeitrag für ein deutschsprachiges Stadtportal zum Thema „Autofreie Innenstädte als Standard in Großstädten“. Gehen Sie auf alle vier Inhaltspunkte ein und strukturieren Sie Ihren Text klar mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zu autofreien Innenstädten in Großstädten.',
            en: 'State your clear position on car-free downtowns in major cities.',
            ne: 'ठूला सहरको केन्द्रलाई गाडी-मुक्त बनाउनेबारे आफ्नो स्पष्ट विचार लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum der private Autoverkehr in vielen Zentren noch immer stark verbreitet ist.',
            en: 'Explain why private car traffic still dominates many city centers.',
            ne: 'धेरै सहर केन्द्रमा निजी गाडीको चाप अझै किन बढी छ कारण खुलाउनुहोस्।',
          },
          {
            de: 'Nennen Sie weitere Möglichkeiten, den Verkehr und die Belastung in der Innenstadt zu verringern.',
            en: 'Suggest other ways to reduce traffic and pollution downtown.',
            ne: 'सहर केन्द्रको ट्राफिक र प्रदूषण घटाउने अरू उपायहरू उल्लेख गर्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser anderen Möglichkeiten.',
            en: 'Describe the main advantages of those other options.',
            ne: 'ती अरू उपायका मुख्य फाइदाहरू व्याख्या गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Aufgabenerfüllung)',
            en: 'All 4 points answered with concrete B2 arguments. Going off-topic or writing fewer than 75 words (<50%) scores 0 points.',
            ne: 'चारै बुँदा ठोस तर्कसहित पूरा हुनुपर्छ। विषय बाहिर गए वा ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clear paragraph sequence (position → causes → alternatives → benefits & wrap-up) linked with B2 connectors like “Einerseits … andererseits” and “Darüber hinaus”.',
            ne: 'स्पष्ट अनुच्छेद क्रम र “Einerseits … andererseits”, “Darüber hinaus” जस्ता B2 संयोजकको सहज प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Reliable subordinate word order (“weil”, “obwohl”, “indem”), clean passive or infinitive clauses (“um … zu”), and steady case endings.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, “um … zu” वा प्यासिभ र शुद्ध कारक प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Varied urban-mobility vocabulary (“Lebensqualität”, “Feinstaub”, “Pendlerachsen”, “entlasten”) instead of repeating “gut / Auto / Stadt”.',
            ne: '“gut / Auto / Stadt” नदोहोर्‍याई “Lebensqualität”, “Feinstaub”, “entlasten” जस्ता विविध B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der aktuellen Debatte über lebenswerte Großstädte befürworte ich weitgehend autofreie Innenstädte, sofern notwendige Ausnahmen für Handwerker, Lieferdienste und mobilitätseingeschränkte Menschen bestehen bleiben. Weniger Durchgangsverkehr senkt den Lärmpegel spürbar, verbessert die Luftqualität und gibt Straßen als begrünte Aufenthaltsräume an die Bevölkerung zurück.

Dass der private Pkw dennoch viele Zentren prägt, hat vor allem zwei Ursachen. Einerseits wurden zahlreiche Straßennetze über Jahrzehnte fast ausschließlich auf Autos ausgerichtet; andererseits sind viele Berufspendler aus dem Umland auf den eigenen Wagen angewiesen, weil Vorortzüge abends zu selten fahren oder unzuverlässig sind.

Neben strengen Fahrverboten gibt es jedoch weitere wirksame Wege, den Innenstadtverkehr zu verringern. Städte können beispielsweise gut ausgebaute Radschnellwege aus den Vororten schaffen, attraktive Park-and-Ride-Anlagen am Stadtrand errichten und günstige Jahrestickets für Busse und Bahnen anbieten.

Der große Vorteil dieser Maßnahmen liegt darin, dass sie auf Anreize statt auf reine Verbote setzen und dadurch deutlich mehr gesellschaftliche Akzeptanz finden. Zudem entlasten sie Pendler finanziell, fördern Bewegung im Alltag und halten das Zentrum für alle erreichbar. Zusammenfassend führt eine kluge Kombination aus Verkehrsberuhigung und starkem Nahverkehr am ehesten zum Erfolg.`,
          marks: [
            ['befürworte ich weitgehend autofreie Innenstädte, sofern notwendige Ausnahmen', 'answer'],
            ['Einerseits wurden zahlreiche Straßennetze über Jahrzehnte fast ausschließlich auf Autos ausgerichtet', 'clue'],
            ['andererseits sind viele Berufspendler aus dem Umland auf den eigenen Wagen angewiesen', 'answer'],
            ['Neben strengen Fahrverboten gibt es jedoch weitere wirksame Wege', 'clue'],
            ['gut ausgebaute Radschnellwege aus den Vororten schaffen, attraktive Park-and-Ride-Anlagen am Stadtrand errichten', 'answer'],
            ['Der große Vorteil dieser Maßnahmen liegt darin, dass sie auf Anreize statt auf reine Verbote setzen', 'answer'],
            ['Zusammenfassend führt eine kluge Kombination', 'clue'],
          ],
          why: {
            en: '176 words. Gives each of the 4 bullets its own focused paragraph, takes a nuanced stance with realistic exceptions, links ideas with B2 transitions (“Einerseits … andererseits”, “Neben … jedoch”, “Zusammenfassend”), and uses precise topic vocabulary.',
            ne: '१७६ शब्द। चारै बुँदाका लागि अलग-अलग सन्तुलित अनुच्छेद छन्, व्यावहारिक अपवादसहित स्पष्ट धारणा छ, B2 संयोजक र स्तरीय शब्दावली छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde autofreie Innenstädte sehr gut, weil es dann weniger Lärm und bessere Luft in der Stadt gibt. Man kann auch sicherer spazieren gehen.

Viele Leute fahren heute noch mit dem Auto in die Stadt, weil sie das bequem finden. Außerdem sind Busse und Bahnen oft teuer oder kommen zu spät. Deshalb nehmen viele Menschen lieber das eigene Auto.

Man kann auch andere Dinge tun. Zum Beispiel kann man mehr Radwege bauen oder billigere Tickets machen. Das ist gut für die Umwelt und die Menschen sparen Geld. Meiner Meinung nach sollten Städte mehr dafür tun.`,
          marks: [
            ['Ich finde autofreie Innenstädte sehr gut', 'trap'],
            ['weil sie das bequem finden', 'trap'],
            ['nehmen viele Menschen lieber das eigene Auto', 'trap'],
            ['Man kann auch andere Dinge tun', 'trap'],
            ['Das ist gut für die Umwelt', 'clue'],
          ],
          why: {
            en: 'Only 95 words (far short of the 150-word B2 target!), repeats basic words (“gut / Stadt / Auto / viele”), treats bullets 3 and 4 in two thin lines, and stays at B1 sentence variety.',
            ne: 'जम्मा ९५ शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम!), “gut / Stadt / Auto” दोहोरिएको छ, बुँदा ३ र ४ अत्यन्तै छोटो छन् र भाषा B1 तहमा सीमित छ।',
          },
        },
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Formelle Nachricht (SCRAMBLED CARDS · ~100w · 40 Pts)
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
          'Sie arbeiten als Projektmitarbeiterin bzw. Projektmitarbeiter bei der Wohnungsgenossenschaft „Grünstadt“ und organisieren am kommenden Samstag eine gemeinsame Hofbegrünung mit neuen Hochbeeten aus Holz. Kurzfristig haben die Stadtwerke für genau diesen Vormittag eine dringende Überprüfung der unterirdischen Wasserleitungen im Innenhof angekündigt. Schreiben Sie eine formelle E-Mail an Ihren Vorgesetzten, Herrn Dr. Berger. Achtung: Die vier Aufgabenpunkte stehen bewusst in ungeordneter Reihenfolge – ordnen Sie diese logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um Verständnis für die kurzfristige Planänderung.',
            en: 'Politely ask for understanding for the short-notice change. (Out of order — put this LAST!)',
            ne: 'आकस्मिक योजना परिवर्तनका लागि शिष्टतापूर्वक समझदारी माग्नुहोस्। (क्रम नमिलेको — अन्त्यमा राख्नुहोस्!)',
          },
          {
            de: 'Machen Sie einen konkreten Vorschlag für einen Ersatztermin und die nächsten Schritte.',
            en: 'Propose a specific backup date and concrete next steps. (Put 3rd, right after the reason!)',
            ne: 'अर्को ठोस मिति र अगाडि के गर्ने उपाय प्रस्ताव गर्नुहोस्। (कारण बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer E-Mail (Hofbegrünung am kommenden Samstag).',
            en: 'State the occasion for your email (Saturday’s courtyard greening). (Put 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको मुख्य विषय (शनिबारको आँगन हरियाली कार्यक्रम) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie den Grund, warum die Aktion nicht wie geplant stattfinden kann.',
            en: 'Explain why the event cannot go ahead as scheduled. (Put 2nd, right after the occasion!)',
            ne: 'कार्यक्रम किन तय भएअनुसार गर्न नसकिने भयो कारण स्पष्ट पार्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Aufgabenerfüllung)',
            en: 'All 4 scrambled cards addressed concretely (occasion, pipe inspection cause, specific new date + step, polite request for understanding). Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (विषय, पाइप जाँचको कारण, नयाँ ठोस मिति र कदम, समझदारीको अनुरोध) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reordered cleanly into workplace logic (Betreff → Anrede → Anlass → Grund → Vorschlag → Verständnis → Grußformel) with courteous Konjunktiv II.',
            ne: 'छरिएका कार्डलाई सही अफिस इमेल क्रममा (Betreff → विषय → कारण → प्रस्ताव → समझदारी → बिदाइ) मिलाउने र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and clean verb placement.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Appropriate formal register (“kurzfristig verschieben”, “Zwischenlagerung”, “Rücksprache halten”, “um Ihr Verständnis bitten”).',
            ne: 'औपचारिक कार्यस्थल शब्दावली (“kurzfristig verschieben”, “Rücksprache halten”, “um Ihr Verständnis bitten”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Hofbegrünung am Samstag – notwendige Terminverschiebung

Sehr geehrter Herr Dr. Berger,

ich wende mich heute wegen unserer geplanten Hofbegrünung am kommenden Samstag an Sie. Leider müssen wir die Gemeinschaftsaktion kurzfristig verschieben.

Der Grund dafür ist eine dringende Mitteilung der Stadtwerke von heute Vormittag: Genau am Samstag zwischen 8:00 und 13:00 Uhr müssen die unterirdischen Wasserleitungen im Innenhof überprüft werden, weshalb die Fläche aus Sicherheitsgründen komplett freigehalten werden muss.

Ich würde Ihnen daher vorschlagen, die Aktion um eine Woche auf Samstag, den 24. Mai, zu verlegen. Die bereits bestellten Holzhochbeete habe ich nach Rücksprache mit der Gärtnerei kostenfrei bis dahin zwischenlagern lassen; nach Ihrer Zustimmung informiere ich heute Nachmittag umgehend alle Mieterinnen und Mieter.

Für diese kurzfristige Änderung möchte ich herzlich um Ihr Verständnis bitten.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Hofbegrünung am Samstag – notwendige Terminverschiebung', 'clue'],
            ['ich wende mich heute wegen unserer geplanten Hofbegrünung am kommenden Samstag an Sie', 'answer'],
            ['Genau am Samstag zwischen 8:00 und 13:00 Uhr müssen die unterirdischen Wasserleitungen im Innenhof überprüft werden', 'answer'],
            ['Ich würde Ihnen daher vorschlagen, die Aktion um eine Woche auf Samstag, den 24. Mai, zu verlegen', 'answer'],
            ['Die bereits bestellten Holzhochbeete habe ich nach Rücksprache mit der Gärtnerei kostenfrei bis dahin zwischenlagern lassen', 'clue'],
            ['herzlich um Ihr Verständnis bitten', 'answer'],
          ],
          why: {
            en: '130 words. Reorders the 4 scrambled cards cleanly (Card 3 → Card 4 → Card 2 → Card 1), opens with a sharp subject line, shows proactive ownership (arranged free storage for the timber beds), and uses polite formal “Sie” + Konjunktiv II.',
            ne: '१३० शब्द। छरिएका ४ कार्डलाई सही क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट विषय छ, काठका बेड सुरक्षित राख्ने पहल देखाइएको छ, र शिष्ट “Sie” तथा Konjunktiv II प्रयोग भएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Herr Berger,

bitte haben Sie Verständnis für die Änderung. Wir können die Hofbegrünung irgendwann im nächsten Monat machen, wenn wieder Zeit ist. Ich schreibe wegen Samstag. Die Stadtwerke machen nämlich plötzlich etwas an den Rohren im Hof, darum geht es am Samstag nicht. Sagen Sie mir bitte bald Bescheid.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Herr Berger', 'trap'],
            ['bitte haben Sie Verständnis für die Änderung', 'trap'],
            ['irgendwann im nächsten Monat', 'trap'],
            ['Ich schreibe wegen Samstag', 'clue'],
            ['etwas an den Rohren', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 53 words (barely above the 50-word kill switch). Copies the scrambled order blindly (asks for understanding before explaining what changed), drops “Dr.” and uses casual “Hallo / Viele Grüße”, and gives a vague backup plan (“irgendwann im nächsten Monat”).',
            ne: 'जम्मा ५३ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक)। छरिएकै क्रममा लेखिएको छ, हाकिमलाई “Hallo / Viele Grüße” चलाइएको छ, र “irgendwann im nächsten Monat” जस्तो अस्पष्ट मिति दिइएको छ।',
          },
        },
      },
    ],
  },

  // ===========================================================================
  // MODUL SPRECHEN · 15 Minuten Vorbereitung · 2 Teile (Vortrag + Diskussion)
  // ===========================================================================
  sprechen: {
    prepMin: 15,
    parts: [
      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 1 · Vortrag halten (~4 Minuten)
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
          'Halten Sie einen klar gegliederten Vortrag (ca. 4 Minuten) über das Thema „Wege zur Vermeidung von Lebensmittelverschwendung im Alltag“. Beschreiben Sie mehrere Alternativen, stellen Sie eine Möglichkeit ausführlicher vor, wägen Sie Vor- und Nachteile ab und beantworten Sie anschließend Rückfragen Ihres Partners und der Prüfenden.',
        promptTitle: 'Thema: Wege zur Vermeidung von Lebensmittelverschwendung im Alltag',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere praktische Möglichkeiten, im Alltag weniger Essen wegzuwerfen.',
            cue: 'Wochenplan · Reste-Apps · Fairteiler-Kühlschrank · Sinnesprüfung beim MHD',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Alternativen ausführlicher (Ablauf im Alltag, Aufwand, Nutzen).',
            cue: 'Fokus: z. B. Apps zur Rettung von Überschüssen aus Bäckereien & Lokalen',
          },
          {
            head: '3. Vor- und Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vor- und Nachteile der gewählten Möglichkeit differenziert gegeneinander ab.',
            cue: 'Einerseits (günstig, weniger Müll) … andererseits (feste Abholzeiten, Überraschungsinhalt)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes persönliches Fazit, laden Sie zu Fragen ein und antworten Sie mit konkreten Beispielen.',
            cue: 'Abschließend … Vielen Dank – ich freue mich auf Ihre Fragen!',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Danke für deinen spannenden Vortrag! Was machst du eigentlich, wenn in so einer Überraschungstüte Lebensmittel sind, die du gar nicht gern isst oder nicht verträgst?',
            en: 'Thanks for your interesting talk! What do you actually do when a surprise bag contains foods you dislike or cannot eat?',
            ne: 'तपाईंको रोचक प्रस्तुतिको लागि धन्यवाद! त्यो सरप्राइज झोलामा तपाईंलाई मन नपर्ने वा खान नमिल्ने खानेकुरा पर्‍यो भने के गर्नुहुन्छ?',
          },
          {
            speaker: 'Prüferin (Frau Sander)',
            gender: 'female',
            de: 'Meinen Sie, dass solche Apps das Problem wirklich dauerhaft lösen können, oder müssten vor allem Supermärkte und Hersteller stärker handeln?',
            en: 'Do you think such apps can truly solve the problem long term, or do supermarkets and producers need to do much more?',
            ne: 'यस्ता एपले यो समस्या साँच्चै दीर्घकालीन रूपमा समाधान गर्छन् जस्तो लाग्छ, कि सुपरमार्केट र उत्पादकले नै बढी कदम चाल्नुपर्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute verschiedene Wege vorstellen, wie wir im Alltag weniger Lebensmittel verschwenden können. Da ein großer Teil der weggeworfenen Nahrung aus privaten Haushalten und dem Verkauf kurz vor Ladenschluss stammt, gibt es dafür mehrere alltagstaugliche Ansätze: Man kann vor dem Einkauf einen festen Wochenplan schreiben, abgelaufene Produkte zunächst mit Augen und Nase prüfen, öffentliche Fairteiler-Kühlschränke nutzen oder spezielle Apps zur Lebensmittelrettung verwenden.',
            marks: [
              ['In meinem Vortrag möchte ich heute verschiedene Wege vorstellen', 'clue'],
              ['einen festen Wochenplan schreiben, abgelaufene Produkte zunächst mit Augen und Nase prüfen, öffentliche Fairteiler-Kühlschränke nutzen oder spezielle Apps zur Lebensmittelrettung verwenden', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Eine dieser Möglichkeiten möchte ich nun genauer darstellen, nämlich die sogenannten Lebensmittelrettungs-Apps. Das Prinzip ist unkompliziert: Bäckereien, Supermärkte und Restaurants melden über die App, wenn kurz vor Feierabend noch frische Ware übrig ist. Nutzerinnen und Nutzer reservieren für einen stark reduzierten Preis eine Überraschungstüte und holen sie in einem festgelegten Zeitfenster von meist dreißig Minuten direkt im Laden ab.',
            marks: [
              ['Eine dieser Möglichkeiten möchte ich nun genauer darstellen', 'clue'],
              ['reservieren für einen stark reduzierten Preis eine Überraschungstüte und holen sie in einem festgelegten Zeitfenster', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir zu den Vor- und Nachteilen dieser Option. Ein klarer Vorteil ist der doppelte Nutzen: Einerseits werden einwandfreie Backwaren oder Gemüse vor der Mülltonne bewahrt, andererseits entlasten die niedrigen Preise besonders Studierende und Familien mit kleinem Budget. Auf der anderen Seite weiß man vorher nicht genau, was in der Tüte landet, was bei Allergien problematisch sein kann. Außerdem lassen sich die späten Abholzeiten abends nicht immer leicht mit Schichtarbeit oder langen Pendelwegen vereinbaren.',
            marks: [
              ['Kommen wir zu den Vor- und Nachteilen dieser Option', 'clue'],
              ['Ein klarer Vorteil ist der doppelte Nutzen', 'answer'],
              ['Auf der anderen Seite weiß man vorher nicht genau, was in der Tüte landet', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Zusammenfassend halte ich solche Apps für eine sehr sinnvolle Ergänzung, die allerdings einen bewussten Einkaufszettel zu Hause nicht ersetzt. Vielen Dank für Ihre Aufmerksamkeit – ich beantworte jetzt sehr gern Ihre Fragen.',
            marks: [
              ['Zusammenfassend halte ich solche Apps für eine sehr sinnvolle Ergänzung', 'clue'],
              ['ich beantworte jetzt sehr gern Ihre Fragen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr gute Frage, Moritz! Wenn etwas in der Tüte ist, das ich selbst nicht esse – zum Beispiel eine bestimmte Käsesorte –, stelle ich es direkt in unsere WG-Küche oder bringe es gleich am nächsten Morgen zum öffentlichen Fairteiler um die Ecke. So geht wirklich nichts verloren, und ich habe durch die App sogar schon neue Gemüsesorten entdeckt, die ich vorher nie gekauft hätte.',
            marks: [
              ['Das ist eine sehr gute Frage, Moritz!', 'clue'],
              ['stelle ich es direkt in unsere WG-Küche oder bringe es gleich am nächsten Morgen zum öffentlichen Fairteiler', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Speak freely from short keyword notes rather than reading full lines. Clearly signpost all 4 sections (“möchte ich genauer darstellen”, “Kommen wir zu den Vor- und Nachteilen”, “Zusammenfassend”) and address your partner by name when answering their question.',
          ne: 'पूरै वाक्य नपढी छोटा मुख्य शब्द हेरेर स्वतन्त्र रूपमा बोल्नुहोस्। चारै खण्डका संकेत स्पष्ट दिनुहोस् र साथीको प्रश्नको जवाफ दिँदा नाम लिएर ठोस उदाहरणसहित बोल्नुहोस्।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Diskussion (Pro & Kontra · ~5 Minuten)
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
          'Diskutieren Sie etwa 5 Minuten mit Ihrem Gesprächspartner über die folgende Streitfrage. Beziehen Sie klar Stellung, stützen Sie Ihre Argumente mit Beispielen, reagieren Sie aktiv auf die Einwände Ihres Partners und suchen Sie zum Schluss nach einem realistischen Kompromiss.',
        promptTitle: 'Streitfrage: Sollten Städte öffentliche Parkplätze konsequent zugunsten von Radschnellwegen und Grünflächen abbauen?',
        cards: [
          {
            head: '1. Standpunkt klarmachen',
            prompt: 'Eröffnen Sie die Diskussion mit einer klaren Haltung und begründen Sie Ihren Hauptpunkt.',
            cue: 'Meiner Überzeugung nach … / Ich sehe diesen schnellen Abbau skeptisch …',
          },
          {
            head: '2. Stadtklima & Verkehrswende',
            prompt: 'Abkühlung durch entsiegelte Grünflächen · sichere, breite Radwege für Pendler und Kinder.',
            cue: 'Pro-Argumente vertiefen',
          },
          {
            head: '3. Erreichbarkeit & soziale Fairness',
            prompt: 'Belastung für Handwerker, Lieferanten, Familien mit kleinen Kindern und Bewohner ohne gute Bahnanbindung.',
            cue: 'Kontra-Argumente einbringen',
          },
          {
            head: '4. Gemeinsamer Kompromiss',
            prompt: 'Greifen Sie einen Punkt Ihres Partners auf und formulieren Sie eine ausgewogene Lösung für beide Seiten.',
            cue: 'Könnten wir uns auf einen Mittelweg einigen …?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Das klingt in der Theorie wunderbar, aber hast du schon einmal an Menschen gedacht, die abends spät von der Arbeit zurückkommen und eine halbe Stunde lang keinen Parkplatz finden, weil keine S-Bahn in ihren Vorort fährt?',
            en: 'That sounds great in theory, but have you thought about people returning late from work who spend half an hour hunting for parking because no commuter rail serves their suburb?',
            ne: 'सिद्धान्तमा त राम्रो सुनिन्छ, तर साँझ कामबाट ढिलो फर्कँदा उपनगरमा रेल नचल्ने हुनाले आधा घण्टा पार्किङ खोजिरहनुपर्ने मान्छेबारे सोचेकी छौ?',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Und was sagst du zu kleinen Läden oder Handwerksbetrieben im Viertel? Wenn die Stellplätze direkt vor der Tür verschwinden, wandern am Ende viele Betriebe einfach an den Stadtrand ab.',
            en: 'And what about small shops or craft businesses in the neighborhood? If spaces right outside vanish, many businesses will simply move out to the suburbs.',
            ne: 'अनि टोलका साना पसल र मिस्त्रीहरूको नि? ढोकाअगाडिको पार्किङ हटेपछि धेरै व्यवसाय सहर बाहिर सर्दैनन् र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt einsteigen, Moritz. Ich bin klar dafür, dass Großstädte einen erheblichen Teil der oberirdischen Straßenparkplätze abbauen, um Platz für sichere Radschnellwege und schattige Grünflächen zu schaffen. Ein geparktes Auto blockiert im Schnitt zwölf Quadratmeter öffentlichen Raum, während wir im Sommer dringend Bäume und entsiegelte Böden gegen die Hitze brauchen. Wie siehst du das?',
            marks: [
              ['Ich bin klar dafür, dass Großstädte einen erheblichen Teil der oberirdischen Straßenparkplätze abbauen', 'answer'],
              ['Wie siehst du das?', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Den Wunsch nach mehr Bäumen und sicheren Radwegen teile ich völlig. Trotzdem halte ich einen schnellen, flächendeckenden Abbau für falsch. Viele Berufstätige aus dem Umland haben gar keinen zuverlässigen Busanschluss, und wenn wir einfach Stellplätze streichen, suchen die Leute nur noch länger nach einer Lücke – das erzeugt am Ende sogar mehr Abgase und Frust.',
            marks: [
              ['Den Wunsch nach mehr Bäumen und sicheren Radwegen teile ich völlig', 'clue'],
              ['suchen die Leute nur noch länger nach einer Lücke – das erzeugt am Ende sogar mehr Abgase', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen wichtigen Punkt an, Moritz, den man ernst nehmen muss. Aber genau deshalb schlage ich ja vor, Parkplätze schrittweise durch gut beleuchtete Radschnellwege und dichte Bustakte zu ersetzen. In Städten wie Utrecht oder Münster steigen tausende Pendler freiwillig aufs E-Bike um, sobald sie sicher und kreuzungsfrei fahren können – dann sinkt der Parkdruck ganz von selbst.',
            marks: [
              ['Da sprichst du einen wichtigen Punkt an, Moritz', 'clue'],
              ['steigen tausende Pendler freiwillig aufs E-Bike um, sobald sie sicher und kreuzungsfrei fahren können', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Für junge, fitte Pendler stimmt das sicher. Aber was ist mit älteren Anwohnern, mobilitätseingeschränkten Menschen oder Handwerkern mit schweren Werkzeugen? Die können nicht einfach aufs E-Bike ausweichen, und auch die kleinen Geschäfte brauchen Lieferzonen direkt vor der Tür.',
            marks: [
              ['älteren Anwohnern, mobilitätseingeschränkten Menschen oder Handwerkern', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Völlig richtig – genau diese Gruppen profitieren paradoxerweise sogar, wenn Freizeit- und Pendlerautos von der Straße verschwinden. Wir könnten zum Beispiel die verbleibenden Stellplätze gezielt für Menschen mit Behinderung, Handwerker und Carsharing reservieren, während Dauerparker in Quartiersgaragen am Rand des Viertels wechseln. Wäre das für dich ein sinnvoller Kompromiss?',
            marks: [
              ['Völlig richtig', 'clue'],
              ['verbleibenden Stellplätze gezielt für Menschen mit Behinderung, Handwerker und Carsharing reservieren, während Dauerparker in Quartiersgaragen', 'answer'],
              ['Wäre das für dich ein sinnvoller Kompromiss?', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Ja, damit kann ich absolut gut leben! Wenn zuerst der Nahverkehr und die Quartiersgaragen ausgebaut werden und Handwerker sowie Pflegekräfte feste Ladezonen behalten, gewinnen wir grüne, kühle Straßen, ohne ganze Gruppen auszuschließen. Darauf können wir uns einigen.',
            marks: [
              ['Wenn zuerst der Nahverkehr und die Quartiersgaragen ausgebaut werden', 'clue'],
              ['Darauf können wir uns einigen.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'B2 examiners award top interaction marks when you actively pick up your partner’s objection (“Da sprichst du einen wichtigen Punkt an…”) instead of delivering two separate monologues, and when you steer smoothly into a concrete compromise.',
          ne: 'आफ्नै एकल भाषण गर्नुको सट्टा साथीको तर्क समातेर (“Da sprichst du einen wichtigen Punkt an…”) प्रतिक्रिया दिँदा र अन्त्यमा व्यावहारिक सहमतिमा पुग्दा B2 मा उच्च अन्तरक्रिया अंक पाइन्छ।',
        },
      },
    ],
  },
}

export default MOCK_B2_02
