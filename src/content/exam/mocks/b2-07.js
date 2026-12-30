// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 07
// Theme: Ernährung & Landwirtschaft (Pflanzliche Ernährung in Mensen/Kantinen, Vertikale Landwirtschaft, Bio vs. Regional, Zuckersteuer-Debatte, Gemeinschaftsgarten-Ordnung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_07 = {
  id: 'b2-07',
  level: 'b2',
  title: 'Übungssatz 07 · Ernährung & Landwirtschaft',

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
            prompt: 'Der Hofladen am Stadtrand öffnet samstags erst ab zehn Uhr.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Was muss man beim Gemüse-Abo spätestens am Donnerstag erledigen?',
            options: [
              { key: 'a', label: 'a', text: 'Die Kiste direkt auf dem Acker abholen.' },
              { key: 'b', label: 'b', text: 'Eine Urlaubspause im Online-Konto eintragen.' },
              { key: 'c', label: 'c', text: 'Den gesamten Jahresbeitrag bar einzahlen.' },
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
                speaker: 'Timo',
                gender: 'male',
                de: 'Sag mal, Hannah, hast du die Rundmail zur neuen Betriebskantine gelesen? Ab nächsten Monat soll es an vier Tagen in der Woche nur noch rein pflanzliche Hauptgerichte geben, und Fleisch lediglich am Mittwoch.',
                marks: [
                  ['an vier Tagen in der Woche nur noch rein pflanzliche Hauptgerichte', 'clue'],
                ],
              },
              {
                speaker: 'Hannah',
                gender: 'female',
                de: 'Ja, ich war anfangs ehrlich gesagt auch skeptisch und hatte trockene Tofupfannen befürchtet. Allerdings hat mich unsere Probewoche wirklich überzeugt: Das Kichererbsen-Curry und die gerösteten Kürbisgnocchi waren fantastisch, deshalb befürworte ich die neue Linie ausdrücklich.',
                marks: [
                  ['war anfangs ehrlich gesagt auch skeptisch', 'trap'],
                  ['Allerdings hat mich unsere Probewoche wirklich überzeugt', 'clue'],
                  ['deshalb befürworte ich die neue Linie ausdrücklich', 'answer'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Geschmacklich war das meiste wirklich gut, und dass die Preise unverändert bei vier Euro fünfzig bleiben, finde ich ebenfalls fair. Mir ist auch völlig egal, ob es mittwochs oder freitags ein Fleischgericht gibt. Mich stört eher, dass viele der neuen Gemüsegerichte kaum Hülsenfrüchte oder Nüsse enthalten – um fünfzehn Uhr knurrt mir am Schreibtisch regelmäßig wieder der Magen.',
                marks: [
                  ['dass die Preise unverändert bei vier Euro fünfzig bleiben, finde ich ebenfalls fair', 'trap'],
                  ['Mir ist auch völlig egal, ob es mittwochs oder freitags ein Fleischgericht gibt', 'trap'],
                  ['dass viele der neuen Gemüsegerichte kaum Hülsenfrüchte oder Nüsse enthalten – um fünfzehn Uhr knurrt mir am Schreibtisch regelmäßig wieder der Magen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Hannah lehnt es ab, dass die Kantine künftig an vier Tagen rein pflanzliche Hauptgerichte anbietet.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Anfangsskepsis-dann-Wende-Falle',
                  en: 'Initial-doubt-then-shift trap',
                  ne: 'सुरुको शंका पछि बदलिने जाल',
                },
                evidence: 'Allerdings hat mich unsere Probewoche wirklich überzeugt ... deshalb befürworte ich die neue Linie ausdrücklich.',
                explain: {
                  en: 'Hannah was only skeptical at the start (“anfangs”). After the trial week, she explicitly supports the new plant-based menu.',
                  ne: 'Hannah सुरुमा मात्र शंकालु थिइन्। परीक्षण हप्ताको खाना खाएपछि उनी यो नयाँ नियमको खुलेर समर्थन गर्छिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was bemängelt Timo am neuen Speiseplan der Betriebskantine am meisten?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass die Mittagsgerichte deutlich teurer geworden sind.' },
                  { key: 'b', label: 'b', text: 'Dass das Fleischgericht ausgerechnet am Mittwoch angeboten wird.' },
                  { key: 'c', label: 'c', text: 'Dass die pflanzlichen Portionen nicht lange genug sättigen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgeschlossene-Punkte-Falle',
                  en: 'Ruled-out points trap',
                  ne: 'अस्वीकार गरिएका बुँदाको जाल',
                },
                evidence: 'dass viele der neuen Gemüsegerichte kaum Hülsenfrüchte oder Nüsse enthalten – um fünfzehn Uhr knurrt mir am Schreibtisch regelmäßig wieder der Magen.',
                explain: {
                  en: 'Timo calls the unchanged €4.50 price fair and does not care which weekday has meat. His real gripe is too little protein, leaving him hungry by 3 p.m.',
                  ne: 'Timo लाई ४.५० युरो भाउ र बुधबारको दिन दुवै ठीकै लाग्छ। उनको मुख्य गुनासो तरकारीमा प्रोटिन नपुगेर दिउँसो ३ बजे नै भोक लाग्नु हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Frau Lindner',
                gender: 'female',
                de: 'Guten Tag, Herr Kröger! Ich interessiere mich sehr für Ihre Solidarische Landwirtschaft. Eine Frage vorab: Stimmt es, dass alle Mitglieder jedes Wochenende mehrere Stunden auf dem Acker mitarbeiten müssen?',
                marks: [
                  ['jedes Wochenende mehrere Stunden auf dem Acker mitarbeiten müssen', 'trap'],
                ],
              },
              {
                speaker: 'Herr Kröger',
                gender: 'male',
                de: 'Das hören wir oft, aber da kann ich Sie beruhigen: Die Mithilfe auf dem Feld ist bei uns komplett freiwillig. Es gibt lediglich zwei gemeinsame Erntetage im Sommer und Herbst, zu denen wir herzlich einladen, aber niemand ist dazu verpflichtet.',
                marks: [
                  ['Die Mithilfe auf dem Feld ist bei uns komplett freiwillig', 'answer'],
                  ['niemand ist dazu verpflichtet', 'clue'],
                ],
              },
              {
                speaker: 'Frau Lindner',
                gender: 'female',
                de: 'Das klingt großartig! Ein Problem hätte ich allerdings noch: Ich besitze kein Auto und schaffe es nach Feierabend kaum bis hinaus auf Ihren Hof. Liefern Sie die Gemüsekisten auch direkt an die Haustür, oder kann ich einzelne Sachen ohne Vertrag am Stand kaufen?',
                marks: [
                  ['direkt an die Haustür', 'trap'],
                  ['einzelne Sachen ohne Vertrag am Stand kaufen', 'trap'],
                ],
              },
              {
                speaker: 'Herr Kröger',
                gender: 'male',
                de: 'Einzellieferungen bis vor die Wohnungstür bieten wir aus Klimaschutzgründen nicht an, und unser gesamter Ertrag geht fest an die Mitgliedergemeinschaft. Für Sie wäre aber unsere Abholstelle mitten im Stadtzentrum ideal: Jeden Donnerstag zwischen sechzehn und neunzehn Uhr bringen wir alle Kisten gebündelt in die kleine Biobäckerei direkt neben Ihrer Straßenbahnhaltestelle.',
                marks: [
                  ['Einzellieferungen bis vor die Wohnungstür bieten wir aus Klimaschutzgründen nicht an', 'trap'],
                  ['unser gesamter Ertrag geht fest an die Mitgliedergemeinschaft', 'trap'],
                  ['wäre aber unsere Abholstelle mitten im Stadtzentrum ideal: Jeden Donnerstag zwischen sechzehn und neunzehn Uhr bringen wir alle Kisten gebündelt in die kleine Biobäckerei', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Mitglieder der Solidarischen Landwirtschaft müssen jedes Wochenende auf dem Acker mithelfen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gerücht-Widerlegung-Falle',
                  en: 'Myth-correction trap',
                  ne: 'भ्रम सच्याउने जाल',
                },
                evidence: 'Die Mithilfe auf dem Feld ist bei uns komplett freiwillig. ... niemand ist dazu verpflichtet.',
                explain: {
                  en: 'Herr Kröger reassures her immediately: helping in the fields is completely voluntary, with no weekly obligation.',
                  ne: 'Herr Kröger ले खेतमा काम गर्नु पूरै स्वेच्छिक हो र कसैलाई बाध्यता छैन भनेर स्पष्ट पार्छन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Welche Lösung schlägt Herr Kröger Frau Lindner für den Erhalt ihres Gemüses vor?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine wöchentliche Lieferung direkt vor ihre Wohnungstür.' },
                  { key: 'b', label: 'b', text: 'Die Abholung ihrer Kiste an einem zentralen Depot in einer Bäckerei.' },
                  { key: 'c', label: 'c', text: 'Den flexiblen Einzelkauf ohne Mitgliedschaft am Hofstand.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnte-Optionen-Falle',
                  en: 'Rejected-options trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'wäre aber unsere Abholstelle mitten im Stadtzentrum ideal: Jeden Donnerstag zwischen sechzehn und neunzehn Uhr bringen wir alle Kisten gebündelt in die kleine Biobäckerei',
                explain: {
                  en: 'He rules out home delivery (climate reasons) and contract-free stand sales, recommending their central pickup depot at an organic bakery.',
                  ne: 'घरमै डेलिभरी र सदस्यताबिना खुद्रा बिक्री दुवै नहुने भन्दै उनले सहरको बीचमा रहेको बायो बेकरीको डिपोबाट तरकारीको बाकस लिन सुझाउँछन्।',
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
                de: 'In einer Freiburger Gesamtschule duftet es mittags nicht mehr nach aufgewärmtem Lieferessen, sondern nach frisch geschnittenem Gemüse. Unser Reporter Janek Weber hat das Küchenprojekt besucht.',
                marks: [
                  ['nicht mehr nach aufgewärmtem Lieferessen', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Jahrelang wurden hier tiefgekühlte Fertigmenüs aus einer Großküche hundert Kilometer entfernt angeliefert. Seit zwei Jahren kocht das Team nun vor Ort vollständig frisch und bezieht fast sämtliches Gemüse direkt von sieben landwirtschaftlichen Betrieben aus der unmittelbaren Umgebung. Dank städtischer Zuschüsse blieb der Elternbeitrag nahezu konstant, und das Personal arbeitet durch eine clevere Vorbereitungsplanung ganz ohne Überstunden.',
                marks: [
                  ['tiefgekühlte Fertigmenüs aus einer Großküche hundert Kilometer entfernt', 'trap'],
                  ['bezieht fast sämtliches Gemüse direkt von sieben landwirtschaftlichen Betrieben aus der unmittelbaren Umgebung', 'answer'],
                  ['blieb der Elternbeitrag nahezu konstant', 'trap'],
                  ['ganz ohne Überstunden', 'trap'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Am meisten erstaunt hat die Küchenchefin ein anderer Effekt: Seit ein gewählter Schülerrat jeden Monat neue Rezepte gemeinsam mit den Köchinnen probiert und abstimmt, hat sich die Menge der Essensreste auf den Tellern fast halbiert.',
                marks: [
                  ['Am meisten erstaunt hat die Küchenchefin', 'clue'],
                  ['Seit ein gewählter Schülerrat jeden Monat neue Rezepte gemeinsam mit den Köchinnen probiert und abstimmt, hat sich die Menge der Essensreste auf den Tellern fast halbiert', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Die Schulküche in Freiburg bezieht ihr Gemüse inzwischen direkt von Höfen aus der näheren Umgebung.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Damals-vs.-Heute-Wechsel',
                  en: 'Past-vs.-now shift check',
                  ne: 'पहिले र अहिलेको समय-अन्तर जाँच',
                },
                evidence: 'Seit zwei Jahren kocht das Team nun vor Ort vollständig frisch und bezieht fast sämtliches Gemüse direkt von sieben landwirtschaftlichen Betrieben aus der unmittelbaren Umgebung.',
                explain: {
                  en: 'Frozen meals from 100 km away were the old system (“Jahrelang”). For the past two years, the kitchen cooks fresh using produce from seven nearby farms.',
                  ne: '१०० किलोमिटर टाढाबाट फ्रोजन खाना ल्याउनु पुरानो कुरा भयो। दुई वर्षयता भान्साले नजिकैका सातवटा फार्मबाट सिधै ताजा तरकारी ल्याएर पकाउँछ।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was hat die Küchenchefin bei dem Schulprojekt am meisten überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass durch die Mitsprache der Schüler deutlich weniger Essen weggeworfen wird.' },
                  { key: 'b', label: 'b', text: 'Dass Eltern problemlos deutlich höhere Essensbeiträge bezahlt haben.' },
                  { key: 'c', label: 'c', text: 'Dass das Küchenteam regelmäßig Überstunden leisten musste.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-fact trap',
                  ne: 'उल्टो तथ्यको जाल',
                },
                evidence: 'Seit ein gewählter Schülerrat jeden Monat neue Rezepte gemeinsam mit den Köchinnen probiert und abstimmt, hat sich die Menge der Essensreste auf den Tellern fast halbiert.',
                explain: {
                  en: 'Parent fees stayed nearly constant and there is no overtime (killing b and c). What amazed the head chef is that student menu input nearly halved plate waste.',
                  ne: 'अभिभावकको शुल्क बढेन र कर्मचारीले ओभरटाइम पनि गर्नु परेन। विद्यार्थीले रेसिपी छान्दा थालमा फालिने खाना झन्डै आधाले घटेको देखेर भान्सा प्रमुख छक्क परिन्।',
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
                de: 'Hey Lakshmi, du hast ja schon wieder eine große Papiertüte dabei! Bestellst du dir jeden Abend warme Reste aus schicken Restaurants über deine Lebensmittelretter-App?',
                marks: [
                  ['jeden Abend warme Reste aus schicken Restaurants', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Ach nein, Moritz, Restaurant-Boxen sind mir meistens zu unberechenbar, weil ich vegetarisch esse. Am häufigsten hole ich mir tatsächlich kurz vor Ladenschluss eine gemischte Tüte mit Brot und Brötchen vom Tag aus der kleinen Bäckerei hier um die Ecke – für drei Euro reicht das der ganzen Wohngemeinschaft fürs Frühstück. Aber sag mal, hilfst du eigentlich noch beim Retter-Kühlschrank im Wohnheim mit?',
                marks: [
                  ['Restaurant-Boxen sind mir meistens zu unberechenbar', 'trap'],
                  ['Am häufigsten hole ich mir tatsächlich kurz vor Ladenschluss eine gemischte Tüte mit Brot und Brötchen vom Tag aus der kleinen Bäckerei', 'answer'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Leider musste ich dort vor Kurzem aufhören. Die Supermärkte spenden nach wie vor reichlich knackiges Gemüse, und unsere strengen Hygienevorschriften finde ich sogar absolut sinnvoll. Aber die Abholrunden starten dienstags und donnerstags erst um einundzwanzig Uhr dreißig, und genau da sitze ich dieses Semester im späten Laborpraktikum.',
                marks: [
                  ['Die Supermärkte spenden nach wie vor reichlich knackiges Gemüse', 'trap'],
                  ['unsere strengen Hygienevorschriften finde ich sogar absolut sinnvoll', 'trap'],
                  ['die Abholrunden starten dienstags und donnerstags erst um einundzwanzig Uhr dreißig, und genau da sitze ich dieses Semester im späten Laborpraktikum', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Lakshmi nutzt ihre Lebensmittelretter-App vorwiegend für günstige Backwaren aus einer nahen Bäckerei.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Unterstellung-vs.-Realität-Check',
                  en: 'Guess-vs.-reality check',
                  ne: 'अन्दाज र वास्तविकता छुट्याउने प्रश्न',
                },
                evidence: 'Am häufigsten hole ich mir tatsächlich kurz vor Ladenschluss eine gemischte Tüte mit Brot und Brötchen vom Tag aus der kleinen Bäckerei',
                explain: {
                  en: 'Moritz guesses restaurant meals, which Lakshmi turns down as too unpredictable; she confirms she mostly grabs €3 bakery bread bags.',
                  ne: 'Moritz ले रेस्टुरेन्टको खाना सोच्छन्, तर लक्ष्मीले आफू शाकाहारी भएकाले प्रायः नजिकैको बेकरीबाट सस्तोमा पाउरोटी र बनको झोला लिने बताउँछिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum hat Moritz seine freiwillige Mithilfe beim Wohnheim-Kühlschrank beendet?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil die beteiligten Supermärkte kaum noch genießbares Gemüse abgeben.' },
                  { key: 'b', label: 'b', text: 'Weil die späten Abholzeiten mit einem Abendkurs seines Studiums kollidieren.' },
                  { key: 'c', label: 'c', text: 'Weil er die Hygieneregeln im Wohnheim für übertrieben hält.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Eliminated-causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'die Abholrunden starten dienstags und donnerstags erst um einundzwanzig Uhr dreißig, und genau da sitze ich dieses Semester im späten Laborpraktikum.',
                explain: {
                  en: 'Supermarkets still donate plenty and Moritz approves of the hygiene rules. He quit because the 9:30 p.m. pickups clash with his late lab class.',
                  ne: 'सुपरमार्केटले प्रशस्त तरकारी दिन्छन् र सरसफाइको नियम पनि उनलाई ठीक लाग्छ। राति ९:३० को समय आफ्नो बेलुकाको ल्याब कक्षासँग जुधेकोले उनले छाड्नुपर्‍यो।',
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
                de: 'Zum Abschluss noch ein Tipp fürs Wochenende: Am Samstag öffnet der städtische Gemeinschaftsgarten „Grüne Mitte“ seine Tore für alle Neugierigen. Gartenkoordinatorin Beate Döring verrät, was auf dem Programm steht.',
                marks: [
                  ['Gemeinschaftsgarten „Grüne Mitte“', 'clue'],
                ],
              },
              {
                speaker: 'Frau Döring',
                gender: 'female',
                de: 'Viele Stadtbewohner trauen sich gar nicht zu unserem Pflanzentausch am Vormittag, weil sie meinen, man müsse unbedingt eigene Setzlinge im Gepäck haben. Das stimmt überhaupt nicht: Auch wer komplett mit leeren Händen vorbeischaut, darf sich kostenlos alte Tomatensamen und Kräuterableger für den eigenen Balkon mitnehmen.',
                marks: [
                  ['man müsse unbedingt eigene Setzlinge im Gepäck haben', 'trap'],
                  ['Auch wer komplett mit leeren Händen vorbeischaut, darf sich kostenlos alte Tomatensamen und Kräuterableger für den eigenen Balkon mitnehmen', 'answer'],
                ],
              },
              {
                speaker: 'Frau Döring',
                gender: 'female',
                de: 'Während wir im letzten Frühjahr noch gemeinsam Hochbeete aus alten Paletten gezimmert haben, dreht sich der große Praxis-Workshop am Samstagnachmittag ganz um trockene Sommer: Statt aufwendiger Gewächshäuser zeigen wir alltagstauglich, wie man hitzeresistente Gemüsesorten anbaut und Regenwasser mit einfachen Mitteln klug im Boden speichert.',
                marks: [
                  ['im letzten Frühjahr noch gemeinsam Hochbeete aus alten Paletten gezimmert haben', 'trap'],
                  ['Statt aufwendiger Gewächshäuser', 'trap'],
                  ['wie man hitzeresistente Gemüsesorten anbaut und Regenwasser mit einfachen Mitteln klug im Boden speichert', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Beim Pflanzentausch am Samstag darf nur teilnehmen, wer selbst gezogene Setzlinge mitbringt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Voraussetzungs-Mythos-Falle',
                  en: 'Debunked-requirement trap',
                  ne: 'गलत सर्त खण्डनको जाल',
                },
                evidence: 'Auch wer komplett mit leeren Händen vorbeischaut, darf sich kostenlos alte Tomatensamen und Kräuterableger für den eigenen Balkon mitnehmen.',
                explain: {
                  en: 'Frau Döring directly refutes the idea that you must bring your own seedlings (“Das stimmt überhaupt nicht”); anyone showing up empty-handed can take seeds and herbs free.',
                  ne: 'आफ्नै बिरुवा ल्याउनैपर्छ भन्ने कुरा गलत हो भनेर Frau Döring ले प्रस्ट पारेकी छन्; रित्तै हात आउनेले पनि नि:शुल्क बीउ र बिरुवा लान पाउँछन्।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Worum geht es beim Praxis-Workshop am Samstagnachmittag hauptsächlich?',
                options: [
                  { key: 'a', label: 'a', text: 'Um den Bau von Hochbeeten aus gebrauchten Holzpaletten.' },
                  { key: 'b', label: 'b', text: 'Um die Planung großer beheizter Gewächshäuser.' },
                  { key: 'c', label: 'c', text: 'Um trockentolerante Gemüsesorten und einfache Wasserspeicherung.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Vorjahres- & Kontrast-Falle',
                  en: 'Last-year & contrast trap',
                  ne: 'पोहोरको विषय र विपरीत शब्दको जाल',
                },
                evidence: 'wie man hitzeresistente Gemüsesorten anbaut und Regenwasser mit einfachen Mitteln klug im Boden speichert.',
                explain: {
                  en: 'Pallet beds were last spring (“im letzten Frühjahr”) and costly greenhouses are ruled out (“Statt …”). This Saturday covers heat-tolerant vegetables and saving rainwater.',
                  ne: 'काठको ब्याड बनाउने काम पोहोर वसन्तको थियो र महँगो ग्रिनहाउस पनि होइन (“Statt”)। यसपालि खडेरी सहने तरकारी र आकाशे पानी जोगाउने तरिका सिकाइन्छ।',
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
          'Sie hören im Radio ein Interview mit der Agraringenieurin Dr. Katrin Brenner über vertikale Landwirtschaft mitten in der Stadt. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Seit wann betreibt das Team von Dr. Brenner seine vertikale Stadtfarm in der ehemaligen Lagerhalle?',
          options: [
            { key: 'a', label: 'a', text: 'Seit einem halben Jahr.' },
            { key: 'b', label: 'b', text: 'Seit drei Jahren.' },
            { key: 'c', label: 'c', text: 'Seit acht Jahren.' },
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
                de: 'Willkommen bei „Wissenschaft im Alltag“. Mein Gast heute ist die Agraringenieurin Doktor Katrin Brenner. Seit genau drei Jahren betreiben Sie in einer umgebauten Nürnberger Lagerhalle eine mehrstöckige Stadtfarm für Salate und Kräuter. Was hat eigentlich den Ausschlag gegeben – ein lukratives Förderprogramm für leerstehende Hallen?',
                marks: [
                  ['Seit genau drei Jahren', 'clue'],
                  ['ein lukratives Förderprogramm für leerstehende Hallen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Schön wäre es gewesen, aber spezielle Zuschüsse für die Halle gab es am Anfang gar nicht, und wir wollten auch niemals klassische Bauernhöfe verdrängen. Den echten Anstoß gaben die extremen Hitzesommer der vergangenen Jahre: Empfindliches Blattgemüse vertrocknete auf dem Feld oder legte tausende Kilometer im Kühltransporter aus Südeuropa zurück. Da wollten wir beweisen, dass man knackige Kräuter direkt neben den Verbraucherinnen anbauen kann.',
                marks: [
                  ['spezielle Zuschüsse für die Halle gab es am Anfang gar nicht', 'trap'],
                  ['niemals klassische Bauernhöfe verdrängen', 'trap'],
                  ['Empfindliches Blattgemüse vertrocknete auf dem Feld oder legte tausende Kilometer im Kühltransporter aus Südeuropa zurück', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'In Ihrer Halle wachsen die Pflanzen auf acht Ebenen übereinander, ganz ohne Ackerboden. Welcher ökologische Vorteil überzeugt Fachleute bei diesem Verfahren am stärksten?',
                marks: [
                  ['auf acht Ebenen übereinander', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Natürlich brauchen wir für das Wachstum speziell abgestimmte Lampen und auch Wasser – völlig ohne Wasser ginge es nicht. Der entscheidende Durchbruch ist aber unser geschlossener Kreislauf: Die Wurzeln werden fein besprüht, das überschüssige Wasser wird aufgefangen und wiederverwendet. Dadurch verbrauchen wir rund neunzig Prozent weniger Wasser als im Freiland, und weil keine Schädlinge in die saubere Halle gelangen, verzichten wir zu hundert Prozent auf chemische Pflanzenschutzmittel.',
                marks: [
                  ['völlig ohne Wasser ginge es nicht', 'trap'],
                  ['Dadurch verbrauchen wir rund neunzig Prozent weniger Wasser als im Freiland, und weil keine Schädlinge in die saubere Halle gelangen, verzichten wir zu hundert Prozent auf chemische Pflanzenschutzmittel', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Umweltverbände sehen solche Anlagen dennoch kritisch. Manche bezweifeln den Vitamingehalt oder fürchten, dass die Pflanzen schnell welken. Welchen Einwand teilen Sie selbst?',
                marks: [
                  ['bezweifeln den Vitamingehalt oder fürchten, dass die Pflanzen schnell welken', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Unsere Laborproben zeigen im Gegenteil besonders hohe Vitaminwerte, und weil der Salat mit frischer Wurzel ausgeliefert wird, hält er im Kühlschrank oft doppelt so lange. Sehr ernst nehme ich jedoch die Kritik am hohen Stromverbrauch: Die künstliche Beleuchtung und die ständige Klimatisierung schlucken gewaltige Mengen elektrischer Energie. Ohne hundert Prozent Ökostrom vom eigenen Hallendach und kluge Wärmerückgewinnung geht die Klimarechnung tatsächlich nicht auf.',
                marks: [
                  ['besonders hohe Vitaminwerte', 'trap'],
                  ['hält er im Kühlschrank oft doppelt so lange', 'trap'],
                  ['Die künstliche Beleuchtung und die ständige Klimatisierung schlucken gewaltige Mengen elektrischer Energie', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Viele Hörerinnen fragen sich sicher, warum in Ihren Regalen zwar Basilikum, Rucola und Kresse sprießen, aber weder Kartoffeln noch Weizen. Verbieten Hygienevorschriften den Anbau solcher Pflanzen?',
                marks: [
                  ['Verbieten Hygienevorschriften den Anbau solcher Pflanzen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Rechtlich stünde dem nichts im Wege, und Abnehmer gäbe es natürlich genug. Es ist schlicht eine Frage der Physik und der Kosten: Kalorienreiche Grundnahrungsmittel wie Getreide, Reis oder Kartoffeln bräuchten so viel künstliches Licht pro Kilogramm Ernte, dass ein einziges Brot unbezahlbar würde. Wirtschaftlich sinnvoll sind mehrstöckige Hallen vor allem für schnell wachsende Kräuter und zarte Salate mit hohem Frischewert.',
                marks: [
                  ['Rechtlich stünde dem nichts im Wege', 'trap'],
                  ['Kalorienreiche Grundnahrungsmittel wie Getreide, Reis oder Kartoffeln bräuchten so viel künstliches Licht pro Kilogramm Ernte, dass ein einziges Brot unbezahlbar würde', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Und wo landen Ihre Kräuter nach der Ernte? Beliefern Sie inzwischen vor allem Privathaushalte über einen eigenen Onlineshop?',
                marks: [
                  ['Privathaushalte über einen eigenen Onlineshop', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Das haben wir im ersten Jahr tatsächlich ausprobiert, aber der Verpackungs- und Lieferaufwand für hunderte kleine Einzelpakete war viel zu hoch, und für Exporte ins Ausland sind wir erst recht nicht gedacht. Heute beliefern wir mit kleinen Elektrotransportern fast ausschließlich regionale Großküchen, die Universitätsmensa sowie zwölf Supermarktfilialen im Umkreis von zehn Kilometern – direkt, frisch und ohne Zwischenhändler.',
                marks: [
                  ['im ersten Jahr tatsächlich ausprobiert, aber der Verpackungs- und Lieferaufwand für hunderte kleine Einzelpakete war viel zu hoch', 'trap'],
                  ['für Exporte ins Ausland sind wir erst recht nicht gedacht', 'trap'],
                  ['fast ausschließlich regionale Großküchen, die Universitätsmensa sowie zwölf Supermarktfilialen im Umkreis von zehn Kilometern', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Schluss ein Blick in die Zukunft: Wird die vertikale Landwirtschaft den klassischen Ackerbau in Europa eines Tages ersetzen?',
                marks: [
                  ['den klassischen Ackerbau in Europa eines Tages ersetzen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Ganz bestimmt nicht – diese Vorstellung halte ich für völlig unrealistisch, genauso falsch wäre es aber, unsere Technik als bloße Spielerei für Forschungsinstitute abzutun. Die Zukunft liegt in einer sinnvollen Arbeitsteilung: Der ländliche Ackerbau ernährt uns weiterhin mit Getreide, Hülsenfrüchten und Obst, während vertikale Farmen ihn dort gezielt ergänzen, wo Wasser knapp wird und extreme Frische mitten in der Großstadt gefragt ist.',
                marks: [
                  ['diese Vorstellung halte ich für völlig unrealistisch', 'trap'],
                  ['als bloße Spielerei für Forschungsinstitute abzutun', 'trap'],
                  ['während vertikale Farmen ihn dort gezielt ergänzen, wo Wasser knapp wird und extreme Frische mitten in der Großstadt gefragt ist', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was war der eigentliche Auslöser für den Aufbau der vertikalen Stadtfarm?',
                options: [
                  { key: 'a', label: 'a', text: 'Dürrebedingte Ernteprobleme und lange Transportwege bei empfindlichem Blattgemüse.' },
                  { key: 'b', label: 'b', text: 'Ein umfangreiches staatliches Förderprogramm für leerstehende Lagerhallen.' },
                  { key: 'c', label: 'c', text: 'Das Ziel, herkömmliche landwirtschaftliche Betriebe schrittweise abzulösen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinte-Motive-Falle',
                  en: 'Negated-motives trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Den echten Anstoß gaben die extremen Hitzesommer der vergangenen Jahre: Empfindliches Blattgemüse vertrocknete auf dem Feld oder legte tausende Kilometer im Kühltransporter aus Südeuropa zurück.',
                explain: {
                  en: 'She rules out hall subsidies and replacing farms right away. Extreme heat droughts and long refrigerated journeys for leafy greens triggered the project.',
                  ne: 'सरकारी अनुदान र किसानलाई विस्थापित गर्ने दुवै कुरा उनले सिधै नकारिन्। मुख्य कारण खडेरीले सागपात सुक्नु र हजारौँ किलोमिटर टाढाबाट चिसो गाडीमा ल्याउनुपर्ने समस्या थियो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Welchen ökologischen Vorteil der Anlage hebt Dr. Brenner besonders hervor?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Pflanzen wachsen vollständig ohne Wasser und künstliche Beleuchtung.' },
                  { key: 'b', label: 'b', text: 'In der Halle entsteht überschüssiger Strom für das gesamte Stadtviertel.' },
                  { key: 'c', label: 'c', text: 'Der Wasserverbrauch sinkt stark und chemische Pestizide sind überflüssig.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Übertreibungs-Falle',
                  en: 'Exaggeration trap',
                  ne: 'अतिशयोक्तिको जाल',
                },
                evidence: 'Dadurch verbrauchen wir rund neunzig Prozent weniger Wasser als im Freiland, und weil keine Schädlinge in die saubere Halle gelangen, verzichten wir zu hundert Prozent auf chemische Pflanzenschutzmittel.',
                explain: {
                  en: 'She clarifies they still need LEDs and water, so option a exaggerates. The real ecological win is cutting water use by ~90% and using zero chemical pesticides.',
                  ne: 'पानी र बत्ती पूरै नचाहिने होइन (विकल्प a अतिशयोक्ति हो)। मुख्य फाइदा ९०% कम पानी लाग्नु र रासायनिक विषादी शून्य हुनु हो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welchen Kritikpunkt von Umweltverbänden hält Dr. Brenner für berechtigt?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass das geerntete Gemüse weniger Vitamine enthält als Freilandware.' },
                  { key: 'b', label: 'b', text: 'Dass Licht und Klimatisierung sehr viel elektrische Energie verbrauchen.' },
                  { key: 'c', label: 'c', text: 'Dass die Salate nach dem Kauf besonders schnell verderben.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Widerlegte-Sorgen-Falle',
                  en: 'Refuted-concerns trap',
                  ne: 'खण्डन गरिएका चिन्ताको जाल',
                },
                evidence: 'Sehr ernst nehme ich jedoch die Kritik am hohen Stromverbrauch: Die künstliche Beleuchtung und die ständige Klimatisierung schlucken gewaltige Mengen elektrischer Energie.',
                explain: {
                  en: 'Vitamin levels are high and shelf life is twice as long (ruling out a and c). The valid criticism is the massive electricity demand of lighting and climate control.',
                  ne: 'भिटामिन धेरै छ र सलाद दोब्बर समय टिक्छ। उनले गम्भीर मानेको आलोचना बत्ती र तापक्रम नियन्त्रणमा लाग्ने भारी बिजुली खर्च हो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Warum werden in der Stadtfarm weder Kartoffeln noch Getreide angebaut?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil regionale Bäckereien kein Interesse an städtischem Getreide zeigen.' },
                  { key: 'b', label: 'b', text: 'Weil strenge Hygienevorschriften den Anbau von Getreide in Hallen verbieten.' },
                  { key: 'c', label: 'c', text: 'Weil der hohe Energieaufwand solche Grundnahrungsmittel unbezahlbar machen würde.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinte-Hürden-Falle',
                  en: 'Dismissed-obstacles trap',
                  ne: 'नकारिएका अवरोधको जाल',
                },
                evidence: 'Kalorienreiche Grundnahrungsmittel wie Getreide, Reis oder Kartoffeln bräuchten so viel künstliches Licht pro Kilogramm Ernte, dass ein einziges Brot unbezahlbar würde.',
                explain: {
                  en: 'No law forbids it and buyers exist; it is purely about physics and cost — staple crops need too much artificial light energy per kilo to be affordable.',
                  ne: 'कुनै कानुनी रोक छैन र किन्ने मान्छे पनि छन्। मुख्य कारण लागत र ऊर्जा हो — अन्न वा आलुलाई यति धेरै कृत्रिम बत्ती चाहिन्छ कि एउटा रोटी नै निकै महँगो पर्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'An wen verkauft der Betrieb heute den größten Teil seiner Ernte?',
                options: [
                  { key: 'a', label: 'a', text: 'An nahegelegene Großküchen, die Mensa und lokale Supermarktfilialen.' },
                  { key: 'b', label: 'b', text: 'An spezialisierte Bio-Großhändler im europäischen Ausland.' },
                  { key: 'c', label: 'c', text: 'Direkt an einzelne Privathaushalte über einen eigenen Onlineshop.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Aufgegebenes-Modell-Falle',
                  en: 'Abandoned-model trap',
                  ne: 'छाडिसकेको पुरानो तरिकाको जाल',
                },
                evidence: 'Heute beliefern wir mit kleinen Elektrotransportern fast ausschließlich regionale Großküchen, die Universitätsmensa sowie zwölf Supermarktfilialen im Umkreis von zehn Kilometern',
                explain: {
                  en: 'The private online shop was tried in year one and dropped due to high delivery effort, and they never export. Today they supply nearby canteens, the Mensa, and 12 local supermarkets.',
                  ne: 'पहिलो वर्ष अनलाइन पसल चलाएर हेर्दा खर्च धेरै भएपछि छाडियो र विदेश निर्यात पनि हुँदैन। अहिले १० किलोमिटरभित्रका ठूला भान्सा, मेन्सा र १२ सुपरमार्केटमा पठाइन्छ।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Wie schätzt Dr. Brenner die künftige Bedeutung der vertikalen Landwirtschaft ein?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie wird den offenen Ackerbau in Europa vollständig ablösen.' },
                  { key: 'b', label: 'b', text: 'Sie ergänzt den ländlichen Anbau gezielt bei Wasserknappheit und Stadtnähe.' },
                  { key: 'c', label: 'c', text: 'Sie bleibt langfristig eine rein wissenschaftliche Spielerei ohne Praxisnutzen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnte-Extreme-Falle',
                  en: 'Rejected-extremes trap',
                  ne: 'अस्वीकार गरिएका अतिवादी विकल्पको जाल',
                },
                evidence: 'während vertikale Farmen ihn dort gezielt ergänzen, wo Wasser knapp wird und extreme Frische mitten in der Großstadt gefragt ist.',
                explain: {
                  en: 'She rejects both extremes — replacing traditional farming is unrealistic, and calling it a lab toy is wrong. Vertical farms complement rural farming where water is tight and freshness counts.',
                  ne: 'खेतीपाती पूरै विस्थापित हुन्छ भन्नु र अनुसन्धानको खेलौना मात्र भन्नु दुवै गलत हुन्। पानी कम भएको र सहरमा ताजापन चाहिने ठाउँमा यसले परम्परागत खेतीलाई सघाउँछ।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Bio oder regional – was schützt Umwelt und Klima beim Einkaufen wirklich?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: der Moderator (a), Klara Seifert (b) oder Tarek Mansour (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Diskussionsrunde zum nachhaltigen Einkaufen?',
          options: [
            { key: 'a', label: 'a', text: 'Moderator (Herr Engel)' },
            { key: 'b', label: 'b', text: 'Klara Seifert (Bio-Landwirtin)' },
            { key: 'c', label: 'c', text: 'Tarek Mansour (Verbraucherberater)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderator (Herr Engel)',
                gender: 'male',
                de: 'Schönen guten Abend bei „Alltag im Fokus“. Heute klären wir eine Frage, vor der viele beim Wocheneinkauf ratlos stehen: Soll ich lieber zur regionalen Erdbeere aus konventionellem Anbau greifen oder zur Bio-Alternative aus weiter Entfernung? Zu Gast sind die Bio-Landwirtin Klara Seifert und der Verbraucherberater Tarek Mansour. Frau Seifert, warum reicht „aus der Region“ aus Ihrer Sicht nicht aus?',
                marks: [
                  ['Bio-Landwirtin Klara Seifert und der Verbraucherberater Tarek Mansour', 'clue'],
                ],
              },
              {
                speaker: 'Klara Seifert (Bio-Landwirtin)',
                gender: 'female',
                de: 'Kurze Wege sind wunderbar, gar keine Frage. Aber in der Debatte wird oft nur auf die Kilometer geschaut und vergessen, was direkt auf dem Acker passiert. Im ökologischen Landbau verzichten wir komplett auf chemisch-synthetische Spritzmittel und künstlichen Stickstoffdünger – das schützt unser Grundwasser vor Nitrat und erhält Lebensraum für Bienen, Käfer und Feldvögel.',
                marks: [
                  ['Kurze Wege sind wunderbar', 'trap'],
                  ['Im ökologischen Landbau verzichten wir komplett auf chemisch-synthetische Spritzmittel und künstlichen Stickstoffdünger – das schützt unser Grundwasser vor Nitrat und erhält Lebensraum für Bienen, Käfer und Feldvögel', 'answer'],
                ],
              },
              {
                speaker: 'Tarek Mansour (Verbraucherberater)',
                gender: 'male',
                de: 'Und genau da steckt für Käuferinnen noch eine zweite Falle, die viele gar nicht kennen: Während das europäische Bio-Siegel gesetzlich streng definiert und regelmäßig überprüft wird, ist der Begriff „regional“ rechtlich kaum geschützt. Auf einem Joghurt darf groß „Heimat“ oder „aus der Region“ stehen, selbst wenn die Milch hunderte Kilometer entfernt gemolken und nur hier abgefüllt wurde.',
                marks: [
                  ['ist der Begriff „regional“ rechtlich kaum geschützt', 'answer'],
                  ['selbst wenn die Milch hunderte Kilometer entfernt gemolken und nur hier abgefüllt wurde', 'clue'],
                ],
              },
              {
                speaker: 'Moderator (Herr Engel)',
                gender: 'male',
                de: 'Da ertappe ich mich selbst sofort! Wenn ich im Januar nach wochenlangem Kohl- und Kartoffelessen vor der Gemüseabteilung stehe, gebe ich ehrlich zu, dass mir gelegentlich doch wieder eine Schale Bio-Tomaten aus Spanien in den Einkaufskorb rutscht – obwohl ich eigentlich genau weiß, dass jetzt keine Tomatenzeit ist.',
                marks: [
                  ['gebe ich ehrlich zu, dass mir gelegentlich doch wieder eine Schale Bio-Tomaten aus Spanien in den Einkaufskorb rutscht', 'answer'],
                ],
              },
              {
                speaker: 'Tarek Mansour (Verbraucherberater)',
                gender: 'male',
                de: 'Wobei genau dieses Beispiel zeigt, wie trügerisch das Bauchgefühl beim Klimaschutz sein kann, Herr Engel! Wenn Sie im Januar eine „regionale“ Tomate kaufen, stammt sie fast immer aus einem mit Erdgas beheizten deutschen Gewächshaus – und das verursacht oft ein Mehrfaches an Treibhausgasen im Vergleich zum Lastwagentransport sonnengereifter Tomaten aus Südspanien. Die Saison schlägt also den reinen Transportweg deutlich.',
                marks: [
                  ['stammt sie fast immer aus einem mit Erdgas beheizten deutschen Gewächshaus – und das verursacht oft ein Mehrfaches an Treibhausgasen im Vergleich zum Lastwagentransport sonnengereifter Tomaten aus Südspanien', 'answer'],
                ],
              },
              {
                speaker: 'Klara Seifert (Bio-Landwirtin)',
                gender: 'female',
                de: 'Das stimmt absolut, im Winter gehören Wurzelgemüse, Lauch und Lageräpfel auf den Teller. Aber wenn wir wirklich mehr regionale Bio-Höfe erhalten wollen, reicht der Appell an einzelne Kundinnen nicht aus. Große Supermarktketten müssten endlich verlässliche, mehrjährige Abnahmeverträge mit heimischen Betrieben schließen, statt jede Saison wegen fünf Cent Preisunterschied den Lieferanten zu wechseln.',
                marks: [
                  ['im Winter gehören Wurzelgemüse, Lauch und Lageräpfel auf den Teller', 'trap'],
                  ['Große Supermarktketten müssten endlich verlässliche, mehrjährige Abnahmeverträge mit heimischen Betrieben schließen', 'answer'],
                ],
              },
              {
                speaker: 'Tarek Mansour (Verbraucherberater)',
                gender: 'male',
                de: 'Solche langfristigen Verträge würden tatsächlich auch verhindern, dass krumm gewachsene Möhren aussortiert werden und auf dem Feld vergammeln. Gleichzeitig müssen wir fair bleiben: Bei gestiegenen Lebenshaltungskosten kann sich längst nicht jeder Haushalt einen reinen Bio-Wocheneinkauf leisten.',
                marks: [
                  ['kann sich längst nicht jeder Haushalt einen reinen Bio-Wocheneinkauf leisten', 'clue'],
                ],
              },
              {
                speaker: 'Klara Seifert (Bio-Landwirtin)',
                gender: 'female',
                de: 'Absolut, niemand sollte beim Einkaufen ein schlechtes Gewissen haben. Wer schon beim Grundgemüse oder bei Eiern gezielt auf Bio achtet und insgesamt etwas weniger Fleisch isst, bewegt bereits sehr viel und spart am Ende sogar Geld.',
                marks: [
                  ['spart am Ende sogar Geld', 'clue'],
                ],
              },
              {
                speaker: 'Moderator (Herr Engel)',
                gender: 'male',
                de: 'Das ist ein wunderbarer Praxisgedanke zum Abschluss. Statt sich zwischen strengen Etiketten aufzureiben, schlage ich vor, einfach einen kleinen Saisonkalender an die Kühlschranktür zu hängen: Wer zuerst schaut, was gerade bei uns reif ist, kombiniert Regionalität, Geschmack und ein bezahlbares Budget fast wie von selbst.',
                marks: [
                  ['schlage ich vor, einfach einen kleinen Saisonkalender an die Kühlschranktür zu hängen', 'answer'],
                  ['kombiniert Regionalität, Geschmack und ein bezahlbares Budget fast wie von selbst', 'clue'],
                ],
              },
              {
                speaker: 'Tarek Mansour (Verbraucherberater)',
                gender: 'male',
                de: 'Dem kann ich nur zustimmen – ein Blick auf die Jahreszeit nimmt der ganzen Debatte sofort den Druck.',
                marks: [
                  ['Dem kann ich nur zustimmen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer betont, dass ökologischer Anbau vor allem dem Grundwasser und der Artenvielfalt auf den Feldern hilft?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Engel)' },
                  { key: 'b', label: 'b', text: 'Klara Seifert (Bio-Landwirtin)' },
                  { key: 'c', label: 'c', text: 'Tarek Mansour (Verbraucherberater)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Fachargument-Zuordnung',
                  en: 'Domain-argument attribution',
                  ne: 'विषयगत तर्क चिन्ने प्रश्न',
                },
                evidence: 'Im ökologischen Landbau verzichten wir komplett auf chemisch-synthetische Spritzmittel und künstlichen Stickstoffdünger – das schützt unser Grundwasser vor Nitrat und erhält Lebensraum für Bienen, Käfer und Feldvögel.',
                explain: {
                  en: 'Organic farmer Klara Seifert explains that avoiding synthetic sprays and nitrogen fertilizers protects groundwater from nitrate and preserves habitats for bees and birds.',
                  ne: 'अर्ग्यानिक किसान Klara Seifert ले रासायनिक विषादी र मल नहालेपछि भूमिगत पानी र मौरी-चराचुरुङ्गीको वासस्थान जोगिन्छ भनेर बताउँछिन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer weist darauf hin, dass der Begriff „regional“ gesetzlich kaum geschützt ist?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Engel)' },
                  { key: 'b', label: 'b', text: 'Klara Seifert (Bio-Landwirtin)' },
                  { key: 'c', label: 'c', text: 'Tarek Mansour (Verbraucherberater)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Siegel-Falle',
                  en: 'Label-authority check',
                  ne: 'लेबल-नियम चिन्ने प्रश्न',
                },
                evidence: 'Während das europäische Bio-Siegel gesetzlich streng definiert und regelmäßig überprüft wird, ist der Begriff „regional“ rechtlich kaum geschützt.',
                explain: {
                  en: 'Consumer advisor Tarek Mansour contrasts the strictly regulated EU organic seal with the legally unprotected label “regional”.',
                  ne: 'उपभोक्ता सल्लाहकार Tarek Mansour ले EU बायो चिह्न कानुनी रूपमा कडा भए पनि “regional” शब्दमा कानुनी सुरक्षा खासै नभएको बताउँछन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer gibt offen zu, im Winter gelegentlich importiertes Bio-Gemüse zu kaufen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Engel)' },
                  { key: 'b', label: 'b', text: 'Klara Seifert (Bio-Landwirtin)' },
                  { key: 'c', label: 'c', text: 'Tarek Mansour (Verbraucherberater)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderator-Geständnis-Falle',
                  en: 'Unexpected-host confession trap',
                  ne: 'प्रस्तोताको आफ्नै स्वीकारोक्ति जाल',
                },
                evidence: 'gebe ich ehrlich zu, dass mir gelegentlich doch wieder eine Schale Bio-Tomaten aus Spanien in den Einkaufskorb rutscht',
                explain: {
                  en: 'It is the host (Herr Engel) who openly confesses that after weeks of cabbage and potatoes in January, Spanish organic tomatoes sometimes slip into his basket.',
                  ne: 'जाडोमा हप्तौँ बन्दा-आलु खाएर वाक्क भएपछि कहिलेकाहीँ स्पेनको बायो गोलभेँडा किन्ने गरेको कुरा कार्यक्रम प्रस्तोता Herr Engel आफैँ स्वीकार गर्छन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer erklärt, dass beheizte heimische Gewächshäuser oft mehr Klimagase erzeugen als Transporte aus Südeuropa?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Engel)' },
                  { key: 'b', label: 'b', text: 'Klara Seifert (Bio-Landwirtin)' },
                  { key: 'c', label: 'c', text: 'Tarek Mansour (Verbraucherberater)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Expertenrolle-Tausch-Falle',
                  en: 'Role-assumption swap trap',
                  ne: 'पेशा हेरेर अन्दाज गर्ने जाल',
                },
                evidence: 'stammt sie fast immer aus einem mit Erdgas beheizten deutschen Gewächshaus – und das verursacht oft ein Mehrfaches an Treibhausgasen im Vergleich zum Lastwagentransport sonnengereifter Tomaten aus Südspanien.',
                explain: {
                  en: 'Although you might expect the farmer to explain greenhouse emissions, it is consumer advisor Tarek Mansour who cites this climate comparison.',
                  ne: 'ग्रिनहाउसको उत्सर्जन किसानले भनिन् जस्तो लाग्न सक्छ, तर ग्यासले तताइएको ग्रिनहाउसले ढुवानीभन्दा धेरै हरितगृह ग्यास निकाल्छ भन्ने तर्क Tarek Mansour को हो।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer fordert langfristige Abnahmeverträge zwischen Supermarktketten und heimischen Höfen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Engel)' },
                  { key: 'b', label: 'b', text: 'Klara Seifert (Bio-Landwirtin)' },
                  { key: 'c', label: 'c', text: 'Tarek Mansour (Verbraucherberater)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Agreement vs. proposer trap',
                  ne: 'सहमति जनाउने र मूल प्रस्ताव राख्ने छुट्याउने जाल',
                },
                evidence: 'Große Supermarktketten müssten endlich verlässliche, mehrjährige Abnahmeverträge mit heimischen Betrieben schließen',
                explain: {
                  en: 'Tarek Mansour later praises the idea, but Klara Seifert is the one who demands multi-year purchase contracts from supermarket chains.',
                  ne: 'Tarek Mansour ले पछि यो विचारको तारिफ मात्र गर्छन्; ठूला सुपरमार्केटले स्थानीय किसानसँग बहुवर्षीय सम्झौता गर्नुपर्छ भन्ने माग Klara Seifert को हो।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer empfiehlt am Ende, sich beim Einkaufen an einem Saisonkalender zu orientieren?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Engel)' },
                  { key: 'b', label: 'b', text: 'Klara Seifert (Bio-Landwirtin)' },
                  { key: 'c', label: 'c', text: 'Tarek Mansour (Verbraucherberater)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Schluss-Zustimmung-Falle',
                  en: 'Final-agreement trap',
                  ne: 'अन्तिम सहमतिको जाल',
                },
                evidence: 'schlage ich vor, einfach einen kleinen Saisonkalender an die Kühlschranktür zu hängen',
                explain: {
                  en: 'Near the close, the host proposes hanging a seasonal calendar on the fridge door; Tarek Mansour merely agrees afterward.',
                  ne: 'अन्त्यतिर फ्रिजमा मौसमी पात्रो टाँस्ने सुझाव प्रस्तोता Herr Engel ले दिन्छन्; Tarek Mansour ले त्यसमा सहमति मात्र जनाउँछन्।',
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
          'Sie hören einen Vortrag der Ernährungswissenschaftlerin Prof. Dr. Andrea Feldmann über Zuckersteuer, Lebensmittelkennzeichnung und gesunde Essgewohnheiten. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Zu welchem Anlass hält Prof. Dr. Feldmann diesen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer Verkaufsmesse für Getränkehersteller.' },
            { key: 'b', label: 'b', text: 'Auf einer Fachtagung für öffentliche Gesundheit und Ernährung.' },
            { key: 'c', label: 'c', text: 'Bei einem Elternabend in einer Grundschule.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Feldmann',
                gender: 'female',
                de: 'Sehr geehrte Damen und Herren, ich freue mich sehr, heute auf dieser Fachtagung für öffentliche Gesundheit und Ernährung zu Ihnen sprechen zu dürfen. Lassen Sie mich direkt mit einem verbreiteten Irrtum aufräumen: Viele Menschen glauben, der hohe Zuckerkonsum in Deutschland liege vor allem an selbst gebackenem Kuchen am Sonntag, oder meinen, der Verbrauch sinke dank neuer Fitnesstrends längst spürbar ab.',
                marks: [
                  ['Fachtagung für öffentliche Gesundheit und Ernährung', 'clue'],
                  ['selbst gebackenem Kuchen am Sonntag', 'trap'],
                  ['sinke dank neuer Fitnesstrends längst spürbar ab', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Feldmann',
                gender: 'female',
                de: 'Die aktuellen Zahlen zeichnen leider ein ganz anderes Bild: Erwachsene und Jugendliche nehmen im Durchschnitt weiterhin fast doppelt so viel freien Zucker zu sich, wie die Weltgesundheitsorganisation empfiehlt. Der weitaus größte Teil davon versteckt sich unauffällig in gesüßten Erfrischungsgetränken, Fruchtjoghurts, Fertigsoßen und pikanten Fertiggerichten.',
                marks: [
                  ['fast doppelt so viel freien Zucker', 'clue'],
                  ['versteckt sich unauffällig in gesüßten Erfrischungsgetränken, Fruchtjoghurts, Fertigsoßen und pikanten Fertiggerichten', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Feldmann',
                gender: 'female',
                de: 'Deshalb blicken viele Fachleute gespannt nach Großbritannien, wo bereits vor einigen Jahren eine gestaffelte Herstellerabgabe auf zuckerhaltige Getränke eingeführt wurde. Entgegen düsterer Warnungen brach der Absatz keineswegs ein, und Käufer wichen auch nicht einfach auf unbesteuerte Säfte aus. Der größte Erfolg trat sogar schon vor dem Start ein: Zahlreiche Konzerne senkten den Zuckergehalt ihrer Rezepturen freiwillig deutlich ab, um in eine günstigere Steuerstufe zu fallen.',
                marks: [
                  ['brach der Absatz keineswegs ein', 'trap'],
                  ['wichen auch nicht einfach auf unbesteuerte Säfte aus', 'trap'],
                  ['Zahlreiche Konzerne senkten den Zuckergehalt ihrer Rezepturen freiwillig deutlich ab, um in eine günstigere Steuerstufe zu fallen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Feldmann',
                gender: 'female',
                de: 'Trotz dieser positiven Daten darf man eine zentrale Kritik nicht vom Tisch wischen. Technisch lässt sich eine solche Abgabe problemlos direkt bei den Herstellern erheben, und zuckerärmere Getränke treffen durchaus den Geschmack vieler Kunden. Schwerer wiegt jedoch der soziale Einwand: Werden bestimmte Alltagsprodukte pauschal teurer, ohne dass gesunde Lebensmittel gleichzeitig günstiger werden, belastet das Haushalte mit geringem Einkommen überproportional stark.',
                marks: [
                  ['lässt sich eine solche Abgabe problemlos direkt bei den Herstellern erheben', 'trap'],
                  ['Werden bestimmte Alltagsprodukte pauschal teurer, ohne dass gesunde Lebensmittel gleichzeitig günstiger werden, belastet das Haushalte mit geringem Einkommen überproportional stark', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Feldmann',
                gender: 'female',
                de: 'Ein zweites häufig diskutiertes Instrument ist die farbige Nährwertampel namens Nutri-Score. Sie macht natürlich keine Aussage darüber, ob ein Produkt aus biologischem Anbau stammt, aber beim schnellen Vergleich zweier Müslis oder Tiefkühlpizzen im Supermarktregal orientieren sich Verbraucher damit nachweislich leichter. Ihre größte Schwäche liegt allerdings in der Freiwilligkeit: Gerade Hersteller extrem gezuckerter Produkte lassen das rote Etikett schlicht weg.',
                marks: [
                  ['keine Aussage darüber, ob ein Produkt aus biologischem Anbau stammt', 'trap'],
                  ['beim schnellen Vergleich zweier Müslis oder Tiefkühlpizzen im Supermarktregal orientieren sich Verbraucher damit nachweislich leichter. Ihre größte Schwäche liegt allerdings in der Freiwilligkeit', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Feldmann',
                gender: 'female',
                de: 'Besonders dringend sehe ich den Handlungsbedarf beim Schutz von Kindern. Zwar versprach die Lebensmittelindustrie vor Jahren freiwillige Zurückhaltung, doch die Realität sieht anders aus: Stark gezuckerte Frühstücksflocken, Quetschbeutel und Schokoriegel werben weiterhin mit fröhlichen Comicfiguren und populären Internet-Stars gezielt bei jungen Zielgruppen – sowohl im Fernsehen als auch auf Videoplattformen.',
                marks: [
                  ['Stark gezuckerte Frühstücksflocken, Quetschbeutel und Schokoriegel werben weiterhin mit fröhlichen Comicfiguren und populären Internet-Stars gezielt bei jungen Zielgruppen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Feldmann',
                gender: 'female',
                de: 'Doch was funktioniert in der Praxis nachweislich am besten? Reine Informationsbroschüren an Supermarktkassen verpuffen ebenso schnell wie radikale Verbote in der Öffentlichkeit. Besonders vielversprechend zeigten sich in europäischen Modellregionen hingegen kombinierte Ansätze: Dort wurde die Mehrwertsteuer auf frisches Obst und Gemüse komplett gestrichen, während Schulen gleichzeitig praktischen Koch- und Ernährungsunterricht fest in den Stundenplan aufnahmen.',
                marks: [
                  ['Reine Informationsbroschüren an Supermarktkassen verpuffen ebenso schnell wie radikale Verbote', 'trap'],
                  ['wurde die Mehrwertsteuer auf frisches Obst und Gemüse komplett gestrichen, während Schulen gleichzeitig praktischen Koch- und Ernährungsunterricht fest in den Stundenplan aufnahmen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Feldmann',
                gender: 'female',
                de: 'Auch Betriebe und Hochschulen können sofort ohne großen Aufwand handeln. Ich halte wenig davon, sämtliche Automaten mit Strafandrohungen zu verbannen oder Beschäftigten strenge Ernährungstagebücher vorzuschreiben. Viel wirksamer ist eine kluge Gestaltung der Umgebung: Wenn kostenlose Trinkwasserspender, frische Salate und Vollkorngerichte in Kantinen gut sichtbar auf Augenhöhe ganz vorn stehen, greifen Menschen ganz ohne Druck häufiger zur gesünderen Wahl.',
                marks: [
                  ['halte wenig davon, sämtliche Automaten mit Strafandrohungen zu verbannen oder Beschäftigten strenge Ernährungstagebücher vorzuschreiben', 'trap'],
                  ['Wenn kostenlose Trinkwasserspender, frische Salate und Vollkorngerichte in Kantinen gut sichtbar auf Augenhöhe ganz vorn stehen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Feldmann',
                gender: 'female',
                de: 'Lassen Sie mich kurz zusammenfassen: Gesundheit ist eben keine reine Frage individueller Willenskraft, und eine einzelne Maximalsteuer auf sämtliche Waren wäre genauso zu kurz gedacht. Erst das kluge Zusammenspiel aus gezielten Preisanreizen, verpflichtender und klarer Kennzeichnung sowie lebendiger Ernährungsbildung im Alltag macht die gesunde Entscheidung endlich auch zur einfachsten Entscheidung. Herzlichen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['keine reine Frage individueller Willenskraft', 'trap'],
                  ['eine einzelne Maximalsteuer auf sämtliche Waren wäre genauso zu kurz gedacht', 'trap'],
                  ['Erst das kluge Zusammenspiel aus gezielten Preisanreizen, verpflichtender und klarer Kennzeichnung sowie lebendiger Ernährungsbildung im Alltag', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Was stellt Prof. Dr. Feldmann zu Beginn über den Zuckerkonsum in Deutschland richtig?',
                options: [
                  { key: 'a', label: 'a', text: 'Er entsteht überwiegend durch selbst gebackenen Kuchen am Wochenende.' },
                  { key: 'b', label: 'b', text: 'Er ist dank moderner Fitnesstrends bereits deutlich unter den Richtwert gesunken.' },
                  { key: 'c', label: 'c', text: 'Ein Großteil des Zuckers steckt unauffällig in Getränken und Fertigprodukten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Irrtum-Richtigstellung-Falle',
                  en: 'Myth-vs.-fact trap',
                  ne: 'भ्रम र तथ्य छुट्याउने जाल',
                },
                evidence: 'Der weitaus größte Teil davon versteckt sich unauffällig in gesüßten Erfrischungsgetränken, Fruchtjoghurts, Fertigsoßen und pikanten Fertiggerichten.',
                explain: {
                  en: 'She dismisses home-baked cake and declining consumption as common myths; most excess sugar hides in soft drinks, yogurts, sauces, and ready meals.',
                  ne: 'घरको केक र चिनी खपत घटेको कुरा भ्रम मात्र हो भनेर उनले काटेकी छन्; धेरैजसो चिनी चिसो पेय, फलफूल दही, सस र तयारी खानामा लुकेको हुन्छ।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Welche Wirkung hatte die britische Zuckerabgabe auf Erfrischungsgetränke laut Vortrag?',
                options: [
                  { key: 'a', label: 'a', text: 'Viele Hersteller senkten den Zuckergehalt ihrer Rezepturen schon vor dem Start.' },
                  { key: 'b', label: 'b', text: 'Der Verkauf von Erfrischungsgetränken brach dauerhaft stark ein.' },
                  { key: 'c', label: 'c', text: 'Die Kundschaft stieg nahezu komplett auf unbesteuerte Fruchtsäfte um.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Entgegen-Warnungen-Falle',
                  en: 'Refuted-predictions trap',
                  ne: 'गलत सावित भएका चेतावनीको जाल',
                },
                evidence: 'Der größte Erfolg trat sogar schon vor dem Start ein: Zahlreiche Konzerne senkten den Zuckergehalt ihrer Rezepturen freiwillig deutlich ab, um in eine günstigere Steuerstufe zu fallen.',
                explain: {
                  en: 'Sales did not collapse and shoppers did not switch wholesale to juice. Instead, beverage firms cut sugar in their recipes beforehand to pay lower tax rates.',
                  ne: 'बिक्री घटेन र मान्छे जुसतिर पनि सरेनन्। उल्टै करको कम दरमा पर्न धेरै कम्पनीले नियम लागू हुनुअगावै आफ्ना पेयमा चिनीको मात्रा घटाए।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Welchen Einwand gegen eine reine Zuckersteuer nimmt die Wissenschaftlerin besonders ernst?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass die Abgabe bei den Herstellern technisch schwer einzuziehen ist.' },
                  { key: 'b', label: 'b', text: 'Dass pauschale Preissteigerungen Haushalte mit wenig Geld härter treffen können.' },
                  { key: 'c', label: 'c', text: 'Dass zuckerreduzierte Getränke von der Kundschaft abgelehnt werden.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Kritik-Falle',
                  en: 'Dismissed-objection trap',
                  ne: 'अस्वीकार गरिएको आलोचनाको जाल',
                },
                evidence: 'Werden bestimmte Alltagsprodukte pauschal teurer, ohne dass gesunde Lebensmittel gleichzeitig günstiger werden, belastet das Haushalte mit geringem Einkommen überproportional stark.',
                explain: {
                  en: 'Collection is easy and reduced-sugar drinks sell well. The serious concern is the unfair financial hit on lower-income households unless healthy food also gets cheaper.',
                  ne: 'कर उठाउन सजिलो छ र कम चिनी भएका पेय रुचाइन्छन्। उनको मुख्य चिन्ता चाहिँ स्वस्थ खाना सस्तो नबनाई कर मात्र थप्दा कम आय भएका परिवारलाई मार पर्छ भन्ने हो।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Wie bewertet Prof. Dr. Feldmann die farbige Nährwertampel „Nutri-Score“?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie zeigt zuverlässig an, welche Lebensmittel aus ökologischem Anbau stammen.' },
                  { key: 'b', label: 'b', text: 'Sie verwirrt Verbraucher beim Vergleichen ähnlicher Produkte im Supermarkt.' },
                  { key: 'c', label: 'c', text: 'Sie erleichtert Produktvergleiche, hat aber Lücken, weil sie freiwillig ist.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Stärke-und-Schwäche-Balance',
                  en: 'Strength-plus-limit check',
                  ne: 'फाइदा र कमजोरी दुवै चिन्ने प्रश्न',
                },
                evidence: 'beim schnellen Vergleich zweier Müslis oder Tiefkühlpizzen im Supermarktregal orientieren sich Verbraucher damit nachweislich leichter. Ihre größte Schwäche liegt allerdings in der Freiwilligkeit',
                explain: {
                  en: 'Nutri-Score does not measure organic farming (a) and actually helps shoppers compare similar items (ruling out b), yet being voluntary lets ultra-sugary brands omit it.',
                  ne: 'Nutri-Score ले अर्ग्यानिक भए-नभएको देखाउँदैन; यसले उस्तै सामान दाँज्न सजिलो पार्छ, तर स्वेच्छिक भएकाले धेरै चिनी भएका कम्पनीले यो छाप्दै छाप्दैनन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Was kritisiert die Referentin im Hinblick auf Werbung für Kinderprodukte?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass stark gezuckerte Produkte weiter mit Comicfiguren und Online-Stars um Kinder werben.' },
                  { key: 'b', label: 'b', text: 'Dass Kinder kaum noch klassische Fernsehsendungen verfolgen.' },
                  { key: 'c', label: 'c', text: 'Dass Hersteller freiwillig fast alle Werbespots für Süßigkeiten beendet haben.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Versprechen-vs.-Realität-Falle',
                  en: 'Promise-vs.-reality trap',
                  ne: 'वाचा र वास्तविकता बीचको जाल',
                },
                evidence: 'Stark gezuckerte Frühstücksflocken, Quetschbeutel und Schokoriegel werben weiterhin mit fröhlichen Comicfiguren und populären Internet-Stars gezielt bei jungen Zielgruppen',
                explain: {
                  en: 'Industry self-restraint was only a promise (“Zwar versprach … doch die Realität sieht anders aus”); cartoon characters and online stars still target kids with sugary snacks.',
                  ne: 'उद्योगले विज्ञापन घटाउने वाचा गरे पनि वास्तविकता उल्टो छ — कार्टुन पात्र र इन्टरनेट स्टार राखेर अझै बालबालिकालाई गुलिया खानेकुरा देखाइन्छ।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Welches Modell aus europäischen Regionen hebt Prof. Dr. Feldmann positiv hervor?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Auslegen von Informationsbroschüren an allen Supermarktkassen.' },
                  { key: 'b', label: 'b', text: 'Steuerfreies frisches Obst und Gemüse kombiniert mit praktischem Schulunterricht.' },
                  { key: 'c', label: 'c', text: 'Strikte Verkaufsverbote für sämtliche Süßwaren in öffentlichen Gebäuden.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verpuffende-Maßnahmen-Falle',
                  en: 'Ineffective-measures trap',
                  ne: 'असरहीन उपायको जाल',
                },
                evidence: 'Dort wurde die Mehrwertsteuer auf frisches Obst und Gemüse komplett gestrichen, während Schulen gleichzeitig praktischen Koch- und Ernährungsunterricht fest in den Stundenplan aufnahmen.',
                explain: {
                  en: 'Checkout pamphlets and harsh bans achieve little (“verpuffen”). Eliminating VAT on fresh produce alongside practical school cooking classes delivered strong results.',
                  ne: 'काउन्टरमा पर्चा बाँड्नु र कडा प्रतिबन्ध लगाउनु प्रभावहीन हुन्छ। ताजा फलफूल-तरकारीमा कर हटाउने र स्कुलमा खाना पकाउने कक्षा थप्ने मिश्रित मोडल सफल देखियो।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Was empfiehlt die Rednerin Betrieben und Hochschulen für ihre Kantinen?',
                options: [
                  { key: 'a', label: 'a', text: 'Trinkwasser und gesunde Speisen gut sichtbar an erster Stelle anzubieten.' },
                  { key: 'b', label: 'b', text: 'Sämtliche Getränkeautomaten sofort abzubauen und Strafen anzudrohen.' },
                  { key: 'c', label: 'c', text: 'Von allen Mitarbeitenden ein tägliches Ernährungstagebuch zu verlangen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnter-Zwang-Falle',
                  en: 'Rejected-coercion trap',
                  ne: 'अस्वीकार गरिएको करकापको जाल',
                },
                evidence: 'Wenn kostenlose Trinkwasserspender, frische Salate und Vollkorngerichte in Kantinen gut sichtbar auf Augenhöhe ganz vorn stehen, greifen Menschen ganz ohne Druck häufiger zur gesünderen Wahl.',
                explain: {
                  en: 'She dismisses banning machines with penalties and mandatory food diaries, advocating smart placement of free water dispensers, salads, and whole-grain dishes at eye level.',
                  ne: 'मेसिन हटाउने वा दैनिक डायरी भराउने कुरा उनले अस्वीकार गरिन्; नि:शुल्क पानी, सलाद र स्वस्थ परिकार आँखाकै अगाडि नै राख्नु धेरै प्रभावकारी हुन्छ।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welche zentrale Schlussfolgerung zieht Prof. Dr. Feldmann am Ende ihres Ernährungsvortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Gesunde Ernährung hängt fast ausschließlich von der persönlichen Disziplin ab.' },
                  { key: 'b', label: 'b', text: 'Eine drastische Maximalsteuer auf alle Produkte reicht als Lösung völlig aus.' },
                  { key: 'c', label: 'c', text: 'Erst Preisanreize, klare Pflichtkennzeichnung und Ernährungsbildung zusammen wirken dauerhaft.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Einzellösungs-Falle',
                  en: 'Single-fix extreme trap',
                  ne: 'एक्लै उपायको अतिवादी जाल',
                },
                evidence: 'Erst das kluge Zusammenspiel aus gezielten Preisanreizen, verpflichtender und klarer Kennzeichnung sowie lebendiger Ernährungsbildung im Alltag macht die gesunde Entscheidung endlich auch zur einfachsten Entscheidung.',
                explain: {
                  en: 'She rejects blaming willpower alone and rejects a blanket max tax; lasting progress requires combining smart pricing, mandatory clear labels, and everyday nutrition education.',
                  ne: 'एक्लै इच्छाशक्ति वा एउटै भारी करले पुग्दैन; मूल्य सन्तुलन, अनिवार्य स्पष्ट लेबल र व्यावहारिक पोषण शिक्षा तीनैको संयोजनले मात्र स्थायी परिवर्तन ल्याउँछ।',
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
          'Sie lesen in einem Online-Forum vier Beiträge zum Thema „Überwiegend pflanzliches Essen in Mensen und Kantinen – Fortschritt oder Bevormundung?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person leitet beruflich die Küche einer großen Universitätsmensa?',
          options: [
            { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
            { key: 'b', label: 'b', text: 'Torsten Becker' },
            { key: 'c', label: 'c', text: 'Stefan Weber' },
            { key: 'd', label: 'd', text: 'Dr. Mareike Hoffmann' },
          ],
          answer: 'c',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Pflanzliches Essen in Mensen und Kantinen',
            cards: [
              {
                key: 'a',
                title: 'Lakshmi Shrestha (24, Masterstudentin der Umweltwissenschaften)',
                meta: 'Ernährungsforum · vor 2 Stunden',
                de: 'Als unsere Mensa letztes Semester auf überwiegend pflanzliche Gerichte umgestellt hat, gab es hitzige Debatten, die ich kaum nachvollziehen konnte. Aus meiner Heimat Nepal kenne ich Linsen, Kichererbsen und gewürztes Gemüse seit meiner Kindheit als vollwertige Hauptmahlzeiten – dort empfindet niemand ein fleischloses Essen als Verzicht. Besonders hilfreich finde ich, dass das vegane Tagesgericht bei uns nur zwei Euro sechzig kostet; das entlastet Studierende mit knappem Budget enorm. Ärgerlich finde ich bloß die gekünstelten Fantasienamen auf dem Speiseplan: Statt kreativer Werbebegriffe wünsche ich mir schlicht klare Angaben zu allen Zutaten.',
                marks: [
                  ['Aus meiner Heimat Nepal kenne ich Linsen, Kichererbsen und gewürztes Gemüse seit meiner Kindheit als vollwertige Hauptmahlzeiten', 'answer'],
                  ['dass das vegane Tagesgericht bei uns nur zwei Euro sechzig kostet; das entlastet Studierende mit knappem Budget enorm', 'answer'],
                  ['Ärgerlich finde ich bloß die gekünstelten Fantasienamen auf dem Speiseplan: Statt kreativer Werbebegriffe wünsche ich mir schlicht klare Angaben zu allen Zutaten', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Torsten Becker (47, Industriemechaniker im Schichtbetrieb)',
                meta: 'Ernährungsforum · gestern',
                de: 'Ich habe überhaupt nichts gegen vegetarische Küche – zu Hause koche ich selbst oft Pasta oder Linseneintopf. Was mich in unserer Werkskantine allerdings massiv verärgert hat, war die Art der Einführung: Die Geschäftsleitung hat den neuen „Klima-Speiseplan“ einfach über unsere Köpfe hinweg beschlossen, ohne die Belegschaft einmal zu befragen. Wer acht Stunden körperlich schwer an großen Maschinen arbeitet, braucht mittags eine wirklich kräftige, eiweißreiche Mahlzeit. Die Folge dieser unklugen Entscheidung sieht man jeden Mittag: Die halbe Frühschicht geht jetzt gar nicht mehr in die Kantine, sondern holt sich gegenüber fettige Snacks vom Schnellimbiss.',
                marks: [
                  ['Ich habe überhaupt nichts gegen vegetarische Küche', 'trap'],
                  ['einfach über unsere Köpfe hinweg beschlossen, ohne die Belegschaft einmal zu befragen', 'answer'],
                  ['Wer acht Stunden körperlich schwer an großen Maschinen arbeitet, braucht mittags eine wirklich kräftige, eiweißreiche Mahlzeit', 'answer'],
                  ['holt sich gegenüber fettige Snacks vom Schnellimbiss', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Stefan Weber (51, Küchenleiter einer Universitätsmensa)',
                meta: 'Ernährungsforum · vor 3 Tagen',
                de: 'In meiner Küche geben wir täglich dreitausendfünfhundert Essen aus, und die Umstellung auf siebzig Prozent pflanzliche Linien war für uns nicht nur eine Klimaschutzfrage, sondern schlicht auch wirtschaftlich notwendig: Die Einkaufspreise für hochwertiges Fleisch sind derart stark gestiegen, dass wir sonst die Tellerpreise drastisch hätten anheben müssen. Überraschend war für mich, dass nicht die Gäste die größte Hürde darstellten, sondern unsere eigene Mannschaft. Viele unserer erfahrenen Köche hatten vor dreißig Jahren eine stark fleischzentrierte Ausbildung absolviert und brauchten zunächst gründliche Fortbildungen, um mit Gewürzen, Hülsenfrüchten und modernen Garmethoden richtig geschmackvoll zu kochen.',
                marks: [
                  ['täglich dreitausendfünfhundert Essen aus', 'clue'],
                  ['Die Einkaufspreise für hochwertiges Fleisch sind derart stark gestiegen, dass wir sonst die Tellerpreise drastisch hätten anheben müssen', 'answer'],
                  ['Viele unserer erfahrenen Köche hatten vor dreißig Jahren eine stark fleischzentrierte Ausbildung absolviert und brauchten zunächst gründliche Fortbildungen', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Dr. Mareike Hoffmann (36, Ernährungsmedizinerin)',
                meta: 'Ernährungsforum · vor 5 Tagen',
                de: 'Aus medizinischer Sicht begrüße ich den Trend zu pflanzenbetonter Gemeinschaftsverpflegung sehr, denn in Deutschland wird im Schnitt nach wie vor deutlich zu viel stark verarbeitetes rotes Fleisch konsumiert. Eine entscheidende Gefahr wird bei schnellen Umstellungen jedoch häufig übersehen: Wenn Kantinen das Schweineschnitzel bloß durch hochverarbeitete vegane Ersatzprodukte mit viel Salz, Zucker und billigen Fetten austauschen, ist für die Gesundheit wenig gewonnen. Langfristig verändern Menschen ihre Essgewohnheiten ohnehin nicht durch strikte Fleischverbote, sondern durch eine so vielfältige und leckere Gemüseauswahl, dass man gar nicht mehr nach der Bratwurst verlangt.',
                marks: [
                  ['begrüße ich den Trend zu pflanzenbetonter Gemeinschaftsverpflegung sehr', 'clue'],
                  ['Wenn Kantinen das Schweineschnitzel bloß durch hochverarbeitete vegane Ersatzprodukte mit viel Salz, Zucker und billigen Fetten austauschen, ist für die Gesundheit wenig gewonnen', 'answer'],
                  ['nicht durch strikte Fleischverbote, sondern durch eine so vielfältige und leckere Gemüseauswahl', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer berichtet, dass die fachliche Weiterbildung des eigenen Küchenpersonals eine zentrale Hürde war?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Torsten Becker' },
              { key: 'c', label: 'c', text: 'Stefan Weber' },
              { key: 'd', label: 'd', text: 'Dr. Mareike Hoffmann' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Unerwartete-Hürde-Zuordnung',
              en: 'Unexpected-hurdle match',
              ne: 'अप्रत्याशित चुनौती चिन्ने प्रश्न',
            },
            evidence: 'Viele unserer erfahrenen Köche hatten vor dreißig Jahren eine stark fleischzentrierte Ausbildung absolviert und brauchten zunächst gründliche Fortbildungen',
            explain: {
              en: 'Mensa chef Stefan Weber notes that retraining veteran cooks used to meat-centered recipes was a bigger hurdle than guest resistance.',
              ne: 'पाहुनाको विरोधभन्दा पुरानो शैलीमा सिकेका आफ्नै कुकहरूलाई नयाँ तालिम दिनु ठूलो चुनौती भएको कुरा भान्सा प्रमुख Stefan Weber ले लेखेका छन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer kritisiert, dass mangelnde Mitsprache der Beschäftigten zu Ausweichkäufen außerhalb der Kantine führt?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Torsten Becker' },
              { key: 'c', label: 'c', text: 'Stefan Weber' },
              { key: 'd', label: 'd', text: 'Dr. Mareike Hoffmann' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kritik-Richtung-Falle',
              en: 'Source-of-anger check',
              ne: 'असन्तुष्टिको कारण चिन्ने प्रश्न',
            },
            evidence: 'Die Geschäftsleitung hat den neuen „Klima-Speiseplan“ einfach über unsere Köpfe hinweg beschlossen, ohne die Belegschaft einmal zu befragen. ... holt sich gegenüber fettige Snacks vom Schnellimbiss.',
            explain: {
              en: 'Torsten Becker explains that management imposed the menu without asking workers, driving half the morning shift to buy greasy fast food across the street.',
              ne: 'कर्मचारीसँग सल्लाह नगरी नियम लादिएकाले आधा कामदार क्यान्टिन छाडेर बाहिरको फास्ट फुड किन्न थालेको गुनासो Torsten Becker को हो।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer warnt davor, Fleischgerichte einfach durch stark verarbeitete pflanzliche Ersatzprodukte auszutauschen?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Torsten Becker' },
              { key: 'c', label: 'c', text: 'Stefan Weber' },
              { key: 'd', label: 'd', text: 'Dr. Mareike Hoffmann' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Vegan-Stichwort-Falle',
              en: 'Keyword-overlap trap (vegan)',
              ne: '“vegan” शब्दमा झुक्किने जाल',
            },
            evidence: 'Wenn Kantinen das Schweineschnitzel bloß durch hochverarbeitete vegane Ersatzprodukte mit viel Salz, Zucker und billigen Fetten austauschen, ist für die Gesundheit wenig gewonnen.',
            explain: {
              en: 'Dr. Mareike Hoffmann warns that swapping schnitzel for salty, ultra-processed vegan meat substitutes brings little health benefit.',
              ne: 'मासुको सट्टा नुन र चिल्लो धेरै भएको तयारी भेगन उत्पादन राख्दैमा स्वास्थ्यलाई फाइदा नहुने चेतावनी Dr. Mareike Hoffmann ले दिएकी छन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer lobt, dass preiswerte pflanzliche Tagesgerichte Studierende finanziell entlasten?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Torsten Becker' },
              { key: 'c', label: 'c', text: 'Stefan Weber' },
              { key: 'd', label: 'd', text: 'Dr. Mareike Hoffmann' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Preis-Stichwort-Falle (a vs. c)',
              en: 'Price-angle split (student vs. kitchen)',
              ne: 'मूल्य प्रसंग छुट्याउने जाल (विद्यार्थी बनाम भान्सा)',
            },
            evidence: 'dass das vegane Tagesgericht bei uns nur zwei Euro sechzig kostet; das entlastet Studierende mit knappem Budget enorm.',
            explain: {
              en: 'Stefan Weber discusses wholesale meat prices, whereas Lakshmi highlights how the €2.60 vegan daily dish helps students on tight budgets.',
              ne: 'Stefan Weber ले कच्चा मासुको खरिद भाउको कुरा गर्छन्, तर २.६० युरोको सस्तो भेगन खानाले विद्यार्थीको बजेट जोगाएको कुरा लक्ष्मी श्रेष्ठले लेखेकी छन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer führt gestiegene Rohstoffkosten als wichtigen wirtschaftlichen Grund für neue Rezepte an?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Torsten Becker' },
              { key: 'c', label: 'c', text: 'Stefan Weber' },
              { key: 'd', label: 'd', text: 'Dr. Mareike Hoffmann' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Klima-vs.-Kosten-Falle',
              en: 'Climate-vs.-economics check',
              ne: 'वातावरण र आर्थिक कारण छुट्याउने प्रश्न',
            },
            evidence: 'nicht nur eine Klimaschutzfrage, sondern schlicht auch wirtschaftlich notwendig: Die Einkaufspreise für hochwertiges Fleisch sind derart stark gestiegen, dass wir sonst die Tellerpreise drastisch hätten anheben müssen.',
            explain: {
              en: 'Stefan Weber states that sharply higher purchase prices for quality meat made shifting to 70% plant-based menus an economic necessity.',
              ne: 'राम्रो मासुको खरिद भाउ धेरै बढेकाले प्लेटको मूल्य नबढाउन आर्थिक रूपमै वनस्पतिजन्य खानामा जानुपरेको कुरा Stefan Weber ले बताए।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer wünscht sich auf dem Speiseplan statt werblicher Kunstnamen lieber eindeutige Angaben zu den Zutaten?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Torsten Becker' },
              { key: 'c', label: 'c', text: 'Stefan Weber' },
              { key: 'd', label: 'd', text: 'Dr. Mareike Hoffmann' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Lob-und-Kritik-Spagat',
              en: 'Supporter-with-critique check',
              ne: 'समर्थनभित्रको सानो गुनासो चिन्ने',
            },
            evidence: 'Ärgerlich finde ich bloß die gekünstelten Fantasienamen auf dem Speiseplan: Statt kreativer Werbebegriffe wünsche ich mir schlicht klare Angaben zu allen Zutaten.',
            explain: {
              en: 'Even though Lakshmi supports the Mensa reform, she dislikes artificial marketing names on the menu and asks for plain ingredient lists.',
              ne: 'मेन्साको परिवर्तनलाई समर्थन गरे पनि लक्ष्मीले मेनुमा राखिने देखावटी नामको सट्टा स्पष्ट सामग्री लेखिनुपर्ने माग गरेकी छन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer ist überzeugt, dass geschmackvolle Vielfalt Essgewohnheiten besser verändert als Verbote?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Torsten Becker' },
              { key: 'c', label: 'c', text: 'Stefan Weber' },
              { key: 'd', label: 'd', text: 'Dr. Mareike Hoffmann' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Verbot-vs.-Überzeugung-Check',
              en: 'Bans-vs.-appeal match',
              ne: 'प्रतिबन्ध बनाम आकर्षक विकल्प चिन्ने',
            },
            evidence: 'Langfristig verändern Menschen ihre Essgewohnheiten ohnehin nicht durch strikte Fleischverbote, sondern durch eine so vielfältige und leckere Gemüseauswahl, dass man gar nicht mehr nach der Bratwurst verlangt.',
            explain: {
              en: 'Dr. Mareike Hoffmann argues that lasting dietary shifts come from varied, tasty vegetable dishes rather than strict bans on meat.',
              ne: 'कडा प्रतिबन्धले होइन, मीठो र विविध तरकारी परिकारले मात्र मान्छेको खाने बानी बदलिन्छ भन्ने तर्क Dr. Mareike Hoffmann को हो।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer betont den hohen Bedarf an kräftigen, sättigenden Mahlzeiten bei schwerer körperlicher Arbeit?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Torsten Becker' },
              { key: 'c', label: 'c', text: 'Stefan Weber' },
              { key: 'd', label: 'd', text: 'Dr. Mareike Hoffmann' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Berufsgruppen-Bezug',
              en: 'Workplace-context match',
              ne: 'पेशागत आवश्यकता चिन्ने प्रश्न',
            },
            evidence: 'Wer acht Stunden körperlich schwer an großen Maschinen arbeitet, braucht mittags eine wirklich kräftige, eiweißreiche Mahlzeit.',
            explain: {
              en: 'Industrial mechanic Torsten Becker stresses that eight hours of heavy physical machine work demand a hearty, protein-rich lunch.',
              ne: 'मेसिनमा आठ घण्टा भारी शारीरिक काम गर्नेलाई दिउँसो बलियो र प्रोटिनयुक्त खाना चाहिने कुरा Torsten Becker ले उठाएका छन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer verweist auf die eigene Esskultur, in der Hülsenfrüchte ganz selbstverständlich als Hauptgericht gelten?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Torsten Becker' },
              { key: 'c', label: 'c', text: 'Stefan Weber' },
              { key: 'd', label: 'd', text: 'Dr. Mareike Hoffmann' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Hülsenfrüchte-Doppelung (a vs. b vs. c)',
              en: 'Shared-keyword split (legumes)',
              ne: 'दाल-गेडागुडी शब्द दोहोरिने जाल',
            },
            evidence: 'Aus meiner Heimat Nepal kenne ich Linsen, Kichererbsen und gewürztes Gemüse seit meiner Kindheit als vollwertige Hauptmahlzeiten – dort empfindet niemand ein fleischloses Essen als Verzicht.',
            explain: {
              en: 'Torsten mentions lentil soup and Stefan mentions cooking with legumes, but only Lakshmi refers to her Nepali food culture where lentils and chickpeas are everyday main meals.',
              ne: 'दाल-गेडागुडीको कुरा अरूले पनि गर्छन्, तर नेपालको आफ्नै खानपान संस्कृतिमा दाल र चना मुख्य भोजन हुने कुरा लक्ष्मी श्रेष्ठले मात्र बताएकी छन्।',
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
          'Sie lesen in einem Wirtschaftsmagazin einen Artikel über vertikale Landwirtschaft in Großstädten. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Immer mehr Großstädte fragen sich, wie sie ihre wachsende Bevölkerung trotz Hitzewellen zuverlässig mit frischem Gemüse versorgen können.“ → leitet die Frage ein, auf die Lücke [10] antwortet',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Hochhäuser für Salat und Kräuter: Was vertikale Farmen wirklich leisten',
            subhead: 'Zwischen klimafreundlicher Vision, hohem Strombedarf und neuen Chancen für die städtische Versorgung',
            paragraphs: [
              {
                de: 'Immer mehr Großstädte fragen sich, wie sie ihre wachsende Bevölkerung trotz Hitzewellen, Wasserknappheit und anfälliger Lieferketten zuverlässig mit frischem Gemüse versorgen können. Klassische Anbauflächen rund um Ballungsräume werden zudem immer knapper und teurer. [10] In solchen mehrstöckigen Hallen wachsen Basilikum, Rucola und zarte Blattsalate auf hohen Regalen übereinander statt auf offenen Äckern.',
                marks: [
                  ['wie sie ihre wachsende Bevölkerung trotz Hitzewellen, Wasserknappheit und anfälliger Lieferketten zuverlässig mit frischem Gemüse versorgen können', 'clue'],
                  ['In solchen mehrstöckigen Hallen wachsen Basilikum, Rucola und zarte Blattsalate', 'answer'],
                ],
              },
              {
                de: 'Technisch beeindruckt das Prinzip selbst skeptische Agrarfachleute. Spezielle LED-Leuchten liefern genau das Lichtspektrum, das jede Pflanze in ihrer jeweiligen Wachstumsphase benötigt, während Computer Luftfeuchtigkeit und Nährstoffzufuhr sekundengenau steuern. Da die geschlossenen Räume keine Schädlinge hineinlassen, kommen die Kulturen ohne chemische Spritzmittel aus, und verdunstetes Wasser wird laufend zurückgewonnen. [11] Für dürregeplagte Regionen im Süden Europas oder im Nahen Osten eröffnet diese enorme Sparsamkeit völlig neue Perspektiven.',
                marks: [
                  ['verdunstetes Wasser wird laufend zurückgewonnen', 'clue'],
                  ['eröffnet diese enorme Sparsamkeit völlig neue Perspektiven', 'answer'],
                ],
              },
              {
                de: 'Dennoch hat die hochtechnisierte Stadtfarm eine offensichtliche Kehrseite: Während die Sonne auf dem offenen Feld kostenlos scheint, verschlingen künstliche Beleuchtung und dauerhafte Klimatisierung gewaltige Mengen elektrischer Energie. Der Strompreis entscheidet daher maßgeblich darüber, ob sich eine Anlage überhaupt rechnet und wie umweltfreundlich sie wirklich arbeitet. [12] Erst wenn Betreiber ihre Hallen direkt mit lokalem Solarstrom oder der Abwärme benachbarter Industriebetriebe koppeln, verbessert sich ihre Klimabilanz spürbar.',
                marks: [
                  ['verschlingen künstliche Beleuchtung und dauerhafte Klimatisierung gewaltige Mengen elektrischer Energie', 'clue'],
                  ['Erst wenn Betreiber ihre Hallen direkt mit lokalem Solarstrom oder der Abwärme benachbarter Industriebetriebe koppeln, verbessert sich ihre Klimabilanz spürbar', 'answer'],
                ],
              },
              {
                de: 'Auch bei der Auswahl der angebauten Pflanzen stoßen vertikale Farmen auf klare Grenzen. Schnell wachsende Küchenkräuter, Sprossen und feine Blattsalate lassen sich bereits nach drei Wochen ernten und erzielen im Handel stabile Preise pro Kilogramm. [13] Für diese kalorienreichen Grundnahrungsmittel bleibt der klassische Ackerbau unter natürlichem Sonnenlicht daher auf absehbare Zeit unersetzlich.',
                marks: [
                  ['Schnell wachsende Küchenkräuter, Sprossen und feine Blattsalate', 'clue'],
                  ['Für diese kalorienreichen Grundnahrungsmittel bleibt der klassische Ackerbau unter natürlichem Sonnenlicht daher auf absehbare Zeit unersetzlich', 'answer'],
                ],
              },
              {
                de: 'Nach einer ersten Welle übertriebener Erwartungen – und mehreren Insolvenzen allzu groß geplanter Megafabriken – setzt die Branche inzwischen auf deutlich realistischere Konzepte. Statt gigantischer Lagerkomplexe am fernen Stadtrand entstehen vermehrt kompakte, modulare Anlagen direkt bei Großküchen oder im Lebensmitteleinzelhandel. [14] Kundinnen und Kunden können dort sogar durch Glasscheiben beobachten, wie ihr frischer Schnittlauch wenige Minuten vor dem Kauf geerntet wird.',
                marks: [
                  ['kompakte, modulare Anlagen direkt bei Großküchen oder im Lebensmitteleinzelhandel', 'clue'],
                  ['Kundinnen und Kunden können dort sogar durch Glasscheiben beobachten, wie ihr frischer Schnittlauch wenige Minuten vor dem Kauf geerntet wird', 'answer'],
                ],
              },
              {
                de: 'Unter dem Strich erweist sich die vertikale Landwirtschaft weder als Wundermittel gegen den weltweiten Hunger noch als kurzlebige Modeerscheinung. [15] Im Zusammenspiel mit ökologischem Ackerbau, saisonaler Küche und weniger Lebensmittelverschwendung kann sie jedoch ein wertvoller Baustein für krisenfeste Städte werden.',
                marks: [
                  ['weder als Wundermittel gegen den weltweiten Hunger noch als kurzlebige Modeerscheinung', 'clue'],
                  ['Im Zusammenspiel mit ökologischem Ackerbau, saisonaler Küche und weniger Lebensmittelverschwendung kann sie jedoch ein wertvoller Baustein', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Manche Supermärkte integrieren kleine verglaste Anbauschränke inzwischen unmittelbar in ihre Gemüseabteilung.',
              },
              {
                key: 'b',
                de: 'Stammt dieser Strom noch überwiegend aus Kohle oder Erdgas, geht der ökologische Vorteil kurzer Lieferwege rasch wieder verloren.',
              },
              {
                key: 'c',
                de: 'Schon im neunzehnten Jahrhundert entstanden rund um viele Großstädte erste Kleingartenvereine zur Selbstversorgung von Arbeiterfamilien.',
              },
              {
                key: 'd',
                de: 'Eine besonders aufsehenerregende Antwort darauf liefert das sogenannte „Vertical Farming“ mitten in ehemaligen Industriegebäuden.',
              },
              {
                key: 'e',
                de: 'Wer von ihr erwartet, sämtliche Felder auf dem Land zu ersetzen, überschätzt ihre Möglichkeiten gewaltig.',
              },
              {
                key: 'f',
                de: 'Zudem klagen manche Viehzüchter darüber, dass die Preise für importiertes Tierfutter im letzten Winter stark geschwankt haben.',
              },
              {
                key: 'g',
                de: 'Im Vergleich zum herkömmlichen Feldanbau lässt sich der Wasserverbrauch auf diese Weise um bis zu neunzig Prozent senken.',
              },
              {
                key: 'h',
                de: 'Weizen, Reis oder Kartoffeln hingegen benötigen pro Kilogramm Ernte viel zu viel künstliche Energie, um sich in Hallen zu rechnen.',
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
              de: 'Frage-Antwort-Brücke („darauf“ → „In solchen Hallen“)',
              en: 'Question-answer bridge lock',
              ne: 'प्रश्न-उत्तर जडान पुल जाँच',
            },
            evidence: 'wie sie ihre wachsende Bevölkerung trotz Hitzewellen ... versorgen können. ... [10] In solchen mehrstöckigen Hallen wachsen Basilikum, Rucola und zarte Blattsalate',
            explain: {
              en: 'Sentence d (“Antwort darauf … Vertical Farming … Industriegebäuden”) answers the opening question and introduces the buildings referenced by “In solchen mehrstöckigen Hallen”.',
              ne: 'वाक्य d ले सुरुको प्रश्नको जवाफ दिँदै पुराना औद्योगिक भवनको परिचय गराउँछ, जसलाई लगत्तैको “In solchen mehrstöckigen Hallen” ले समात्छ।',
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
              de: 'Referenz-Anker („diese enorme Sparsamkeit“)',
              en: 'Reference-anchor check',
              ne: 'सन्दर्भ-संकेत मिलान जाँच',
            },
            evidence: 'verdunstetes Wasser wird laufend zurückgewonnen. [11] Für dürregeplagte Regionen im Süden Europas oder im Nahen Osten eröffnet diese enorme Sparsamkeit völlig neue Perspektiven.',
            explain: {
              en: 'Sentence g quantifies water savings (“um bis zu neunzig Prozent senken”), directly explaining “diese enorme Sparsamkeit” in the next sentence.',
              ne: 'वाक्य g ले पानीको खपत ९० प्रतिशतसम्म घट्ने तथ्य दिन्छ, जुन लगत्तै आउने “diese enorme Sparsamkeit” सँग ठ्याक्कै जोडिन्छ।',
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
            answer: 'b',
            trapTag: {
              de: 'Pronomen-Kette („dieser Strom“ → „Solarstrom“)',
              en: 'Pronoun-chain check',
              ne: 'सर्वनाम शृंखला जाँच',
            },
            evidence: 'gewaltige Mengen elektrischer Energie. ... [12] Erst wenn Betreiber ihre Hallen direkt mit lokalem Solarstrom oder der Abwärme benachbarter Industriebetriebe koppeln, verbessert sich ihre Klimabilanz spürbar.',
            explain: {
              en: 'Sentence b (“Stammt dieser Strom noch überwiegend aus Kohle oder Erdgas …”) links energy demand to the contrast “Erst wenn … mit lokalem Solarstrom”.',
              ne: 'वाक्य b को “dieser Strom” ले अघिल्लो बिजुली खर्चलाई जोड्दै कोइला/ग्यासको सट्टा सोलार बिजुली चाहिने अर्को वाक्यको आधार बनाउँछ।',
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
              de: 'Kontrast-Brücke („hingegen“ → „diese Grundnahrungsmittel“)',
              en: 'Contrast-reference lock',
              ne: 'विपरीत तुलना र सन्दर्भ मिलान',
            },
            evidence: 'Schnell wachsende Küchenkräuter, Sprossen und feine Blattsalate ... [13] Für diese kalorienreichen Grundnahrungsmittel bleibt der klassische Ackerbau unter natürlichem Sonnenlicht daher auf absehbare Zeit unersetzlich.',
            explain: {
              en: 'Sentence h introduces wheat, rice, and potatoes with “hingegen”, giving the exact antecedent for “Für diese kalorienreichen Grundnahrungsmittel”.',
              ne: 'वाक्य h ले “hingegen” सँगै गहुँ, चामल र आलुको प्रसंग ल्याउँछ, जुन लगत्तैको “diese kalorienreichen Grundnahrungsmittel” को ठ्याक्कै आधार हो।',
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
            answer: 'a',
            trapTag: {
              de: 'Detail-Verknüpfung („verglaste Anbauschränke“ → „Glasscheiben“)',
              en: 'Concrete-detail bridge',
              ne: 'ठोस विवरण जडान जाँच',
            },
            evidence: 'direkt bei Großküchen oder im Lebensmitteleinzelhandel. [14] Kundinnen und Kunden können dort sogar durch Glasscheiben beobachten, wie ihr frischer Schnittlauch wenige Minuten vor dem Kauf geerntet wird.',
            explain: {
              en: 'Sentence a connects retail (“Supermärkte … verglaste Anbauschränke”) directly to customers watching harvest “durch Glasscheiben” right after [14].',
              ne: 'वाक्य a मा भनिएका सुपरमार्केटका सिसाका दराज (“verglaste Anbauschränke”) लगत्तैको “durch Glasscheiben beobachten” सँग सिधै जोडिन्छन्।',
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
              en: 'Off-track distractor check',
              ne: 'प्रसंगबाहिरका वाक्य (c र f) हटाउने जाँच',
            },
            evidence: 'weder als Wundermittel gegen den weltweiten Hunger noch als kurzlebige Modeerscheinung. [15] Im Zusammenspiel mit ökologischem Ackerbau ... kann sie jedoch ein wertvoller Baustein',
            explain: {
              en: 'Sentence e (“von ihr” = vertical farming) explains why expecting it to replace rural fields goes too far, setting up “kann sie jedoch ein wertvoller Baustein werden”. Sentences c (19th-century allotments) and f (livestock feed) fit nowhere.',
              ne: 'वाक्य e ले यसले ग्रामीण खेत पूरै विस्थापित गर्न नसक्ने सीमा बताउँदै लगत्तैको “jedoch ein wertvoller Baustein” खोल्छ। वाक्य c र f विषयबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über nachhaltige Lebensmittel und die Frage „Bio oder regional?“. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Bio, regional oder saisonal? Was beim Einkauf wirklich für Klima und Natur zählt',
            subhead: 'Zwischen klaren EU-Siegeln, schwammigen Werbeversprechen und ehrlichen Tipps für den Wocheneinkauf',
            paragraphs: [
              {
                de: 'Wer heute durch die Gemüseabteilung eines Supermarkts schlendert, begegnet einer Flut grüner Aufkleber: „Aus der Heimat“, „Nachbarschafts-Ernte“ oder das bekannte europäische Bio-Blatt. Verbraucherumfragen zeigen regelmäßig, dass ein Großteil der Kundschaft im Zweifel sogar eher zu regionalen als zu biologisch zertifizierten Lebensmitteln greift. Ausschlaggebend ist dabei weniger mangelndes Angebot an Bio-Ware als das starke Bedürfnis, kurze Lieferwege zu fördern und landwirtschaftliche Familienbetriebe in der eigenen Umgebung direkt zu unterstützen.',
                marks: [
                  ['weniger mangelndes Angebot an Bio-Ware', 'trap'],
                  ['das starke Bedürfnis, kurze Lieferwege zu fördern und landwirtschaftliche Familienbetriebe in der eigenen Umgebung direkt zu unterstützen', 'answer'],
                ],
              },
              {
                de: 'Verbraucherschützer weisen jedoch darauf hin, dass diese gute Absicht im Alltag oft ins Leere läuft. Denn während das EU-Bio-Siegel an strenge gesetzliche Kriterien und regelmäßige Kontrollen gebunden ist, gibt es für das Wort „regional“ bis heute keine rechtlich verbindliche Definition. Ein Hersteller darf theoretisch selbst festlegen, ob „Region“ dreißig oder dreihundert Kilometer bedeutet – bei verarbeiteten Produkten wie Brot oder Joghurt genügt mitunter sogar der letzte Verarbeitungsschritt vor Ort, selbst wenn das Getreide oder die Milch von weit her stammen.',
                marks: [
                  ['gibt es für das Wort „regional“ bis heute keine rechtlich verbindliche Definition', 'answer'],
                  ['ob „Region“ dreißig oder dreihundert Kilometer bedeutet', 'clue'],
                ],
              },
              {
                de: 'Überraschend fällt auch der Blick in wissenschaftliche Ökobilanzen aus. Viele Konsumentinnen und Konsumenten vermuten, dass der Lastwagentransport quer durch Europa den mit Abstand größten Teil der Klimabelastung eines Lebensmittels ausmacht. Tatsächlich zählt bei Obst und Gemüse vor allem die Art des Anbaus: Wird eine heimische Tomate im Januar in einem mit fossilem Erdgas beheizten Gewächshaus gezogen, fallen pro Kilogramm oft vier- bis fünfmal mehr Treibhausgase an als bei sonnengereifter Ware, die per Lkw aus Südspanien geliefert wird.',
                marks: [
                  ['vermuten, dass der Lastwagentransport quer durch Europa den mit Abstand größten Teil der Klimabelastung eines Lebensmittels ausmacht', 'trap'],
                  ['Wird eine heimische Tomate im Januar in einem mit fossilem Erdgas beheizten Gewächshaus gezogen, fallen pro Kilogramm oft vier- bis fünfmal mehr Treibhausgase an als bei sonnengereifter Ware, die per Lkw aus Südspanien geliefert wird', 'answer'],
                ],
              },
              {
                de: 'Umgekehrt wäre es falsch, ökologische Landwirtschaft allein an reinen Kohlendioxid-Zahlen zu messen. Zwar liegen die Erntemengen pro Hektar im Bio-Anbau bei manchen Kulturen etwas niedriger als auf konventionellen Äckern, und auch der Arbeitsaufwand ist spürbar höher. Doch der konsequente Verzicht auf chemisch-synthetische Pestizide und mineralischen Stickstoffdünger zahlt sich auf andere Weise enorm aus: Bio-Flächen speichern mehr Humus, belasten das Grundwasser deutlich weniger und bieten im Schnitt rund dreißig Prozent mehr Pflanzen- und Insektenarten einen stabilen Lebensraum.',
                marks: [
                  ['liegen die Erntemengen pro Hektar im Bio-Anbau bei manchen Kulturen etwas niedriger', 'trap'],
                  ['der konsequente Verzicht auf chemisch-synthetische Pestizide und mineralischen Stickstoffdünger zahlt sich auf andere Weise enorm aus: Bio-Flächen speichern mehr Humus, belasten das Grundwasser deutlich weniger und bieten im Schnitt rund dreißig Prozent mehr Pflanzen- und Insektenarten einen stabilen Lebensraum', 'answer'],
                ],
              },
              {
                de: 'Wie sich beide Welten im Alltag verbinden lassen, erlebt die Landwirtin Katja Sommer jeden Samstag auf dem Wochenmarkt. Die dreijährige Umstellung ihres elterlichen Hofes auf ökologischen Anbau war finanziell zunächst hart, weil sie in der Übergangszeit noch keine Bio-Preise verlangen durfte. Heute schätzt sie besonders das offene Gespräch über die Theke hinweg: Wenn Kundinnen und Kunden direkt erfahren, warum es im März keine heimischen Erdbeeren gibt und wie viel Handarbeit im Jäten steckt, wächst das Verständnis für saisonale Auswahl und faire Erzeugerpreise ganz von allein.',
                marks: [
                  ['Die dreijährige Umstellung ihres elterlichen Hofes auf ökologischen Anbau war finanziell zunächst hart', 'trap'],
                  ['Wenn Kundinnen und Kunden direkt erfahren, warum es im März keine heimischen Erdbeeren gibt und wie viel Handarbeit im Jäten steckt, wächst das Verständnis für saisonale Auswahl und faire Erzeugerpreise ganz von allein', 'answer'],
                ],
              },
              {
                de: 'Für einen klimafreundlichen Wocheneinkauf braucht es also weder Dogmatismus noch den vollständigen Verzicht auf normale Supermärkte. Die größte Entlastung für Umwelt und Geldbeutel entsteht durch eine einfache Kombination: frisches Gemüse der jeweiligen Jahreszeit aus der Nähe bevorzugen, bei stark gespritzten oder tierischen Produkten gezielt auf geprüfte Bio-Qualität achten, insgesamt seltener Fleisch essen und vor allem weniger gekaufte Lebensmittel ungenutzt wegwerfen.',
                marks: [
                  ['weder Dogmatismus noch den vollständigen Verzicht auf normale Supermärkte', 'trap'],
                  ['frisches Gemüse der jeweiligen Jahreszeit aus der Nähe bevorzugen, bei stark gespritzten oder tierischen Produkten gezielt auf geprüfte Bio-Qualität achten, insgesamt seltener Fleisch essen und vor allem weniger gekaufte Lebensmittel ungenutzt wegwerfen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Warum greifen viele Verbraucher laut dem ersten Absatz im Zweifel lieber zu regionalen Produkten?',
            options: [
              { key: 'a', label: 'a', text: 'Weil in deutschen Supermärkten kaum zertifizierte Bio-Waren erhältlich sind.' },
              { key: 'b', label: 'b', text: 'Weil sie kurze Transportwege bevorzugen und heimische Betriebe stärken möchten.' },
              { key: 'c', label: 'c', text: 'Weil regionale Aufkleber gesetzlich strenger geprüft werden als Bio-Siegel.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weniger-als-Falle',
              en: '“Less X than Y” trap',
              ne: 'मुख्य कारण छुट्याउने जाल',
            },
            evidence: 'Ausschlaggebend ist dabei weniger mangelndes Angebot an Bio-Ware als das starke Bedürfnis, kurze Lieferwege zu fördern und landwirtschaftliche Familienbetriebe in der eigenen Umgebung direkt zu unterstützen.',
            explain: {
              en: 'Organic availability is not lacking (“weniger mangelndes Angebot”); buyers choose regional food to back short routes and local family farms.',
              ne: 'बायो सामानको अभाव भएर होइन, बरु छोटो ढुवानी र आफ्नै वरपरका पारिवारिक किसानलाई सघाउन मान्छे क्षेत्रीय उत्पादन रोज्छन्।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Welches Problem beschreibt der zweite Absatz beim Werbebegriff „regional“?',
            options: [
              { key: 'a', label: 'a', text: 'Es fehlt eine verbindliche gesetzliche Vorgabe für den Herkunftsradius.' },
              { key: 'b', label: 'b', text: 'Verarbeitete Produkte wie Joghurt dürfen diesen Begriff überhaupt nicht tragen.' },
              { key: 'c', label: 'c', text: 'Bauernhöfe müssen dafür eine besonders teure europäische Prüfung bezahlen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Siegel-Verwechslung-Falle',
              en: 'Label-rule confusion trap',
              ne: 'लेबल नियममा झुक्किने जाल',
            },
            evidence: 'gibt es für das Wort „regional“ bis heute keine rechtlich verbindliche Definition. Ein Hersteller darf theoretisch selbst festlegen, ob „Region“ dreißig oder dreihundert Kilometer bedeutet',
            explain: {
              en: 'Unlike the EU organic seal, “regional” has no legally binding definition — producers can pick 30 or 300 km or apply it to foods merely processed locally.',
              ne: 'EU बायो चिह्नजस्तो “regional” शब्दको कुनै कानुनी परिभाषा छैन — उत्पादकले आफैँ ३० वा ३०० किलोमिटर तोक्न वा प्रशोधन मात्र स्थानीय हुँदा पनि यो शब्द लेख्न पाउँछन्।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Was zeigen wissenschaftliche Ökobilanzen laut dem dritten Absatz?',
            options: [
              { key: 'a', label: 'a', text: 'Der Transport per Lkw verursacht bei Gemüse fast immer die höchste Klimabelastung.' },
              { key: 'b', label: 'b', text: 'Tomaten aus heimischen Winter-Gewächshäusern sind stets klimaschonender als Importware.' },
              { key: 'c', label: 'c', text: 'Fossil beheizte Gewächshäuser stoßen oft deutlich mehr Klimagase aus als der Süd-Transport.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Vermutung-vs.-Fakt-Falle',
              en: 'Assumption-vs.-data trap',
              ne: 'अनुमान र वैज्ञानिक तथ्य बीचको जाल',
            },
            evidence: 'Wird eine heimische Tomate im Januar in einem mit fossilem Erdgas beheizten Gewächshaus gezogen, fallen pro Kilogramm oft vier- bis fünfmal mehr Treibhausgase an als bei sonnengereifter Ware, die per Lkw aus Südspanien geliefert wird.',
            explain: {
              en: 'Blaming truck transport is only what consumers guess (“vermuten”). Data shows fossil-heated January greenhouses emit 4–5 times more greenhouse gases than trucking sun-ripened Spanish tomatoes.',
              ne: 'ढुवानीले नै सबैभन्दा धेरै प्रदूषण गर्छ भन्नु उपभोक्ताको अनुमान मात्र हो। जाडोमा ग्यासले तताइएको ग्रिनहाउसले दक्षिणी स्पेनबाट ट्रकमा ल्याउनुभन्दा ४–५ गुणा बढी हरितगृह ग्यास निकाल्छ।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Welchen Vorteil des ökologischen Landbaus hebt der vierte Absatz hervor?',
            options: [
              { key: 'a', label: 'a', text: 'Bio-Äcker liefern pro Fläche durchweg höhere Erträge bei weniger Arbeit.' },
              { key: 'b', label: 'b', text: 'Der Verzicht auf Chemie schont Böden, Grundwasser und Artenvielfalt.' },
              { key: 'c', label: 'c', text: 'Ökologische Betriebe sparen beim Anbau grundsätzlich den gesamten Wasserbedarf.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Gegenteil-Detail-Falle',
              en: 'Flipped-detail trap',
              ne: 'विवरण उल्ट्याउने जाल',
            },
            evidence: 'Bio-Flächen speichern mehr Humus, belasten das Grundwasser deutlich weniger und bieten im Schnitt rund dreißig Prozent mehr Pflanzen- und Insektenarten einen stabilen Lebensraum.',
            explain: {
              en: 'Option a flips the text (yields can be lower and labor is higher). Organic farming shines by building humus, keeping groundwater cleaner, and boosting plant and insect biodiversity by ~30%.',
              ne: 'विकल्प a पाठको उल्टो हो (अर्ग्यानिकमा उत्पादन अलि कम र श्रम बढी लाग्छ)। मुख्य फाइदा माटोको मलिलोपन, सफा भूमिगत पानी र ३०% बढी जैविक विविधता हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Welche Erfahrung macht die Landwirtin Katja Sommer auf dem Wochenmarkt?',
            options: [
              { key: 'a', label: 'a', text: 'Die Umstellung auf Bio brachte ihr bereits im ersten Jahr höhere Erlöse.' },
              { key: 'b', label: 'b', text: 'Die meisten Marktbesucher lehnen saisonale Einschränkungen strikt ab.' },
              { key: 'c', label: 'c', text: 'Persönliche Gespräche fördern das Verständnis für Saisonware und faire Preise.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Übergangszeit-Falle',
              en: 'Transition-phase trap',
              ne: 'सुरुवाती अवस्थाको जाल',
            },
            evidence: 'Wenn Kundinnen und Kunden direkt erfahren, warum es im März keine heimischen Erdbeeren gibt und wie viel Handarbeit im Jäten steckt, wächst das Verständnis für saisonale Auswahl und faire Erzeugerpreise ganz von allein.',
            explain: {
              en: 'The three-year conversion was financially tough at first (killing a). Direct chats across the market stall build genuine understanding for seasonal produce and fair prices.',
              ne: 'तीन वर्षको संक्रमणकाल आर्थिक रूपमा गाह्रो थियो। हाटबजारमा ग्राहकसँगको प्रत्यक्ष कुराकानीले मौसमी उत्पादन र उचित मूल्यप्रतिको बुझाइ बढाएको Katja Sommer को अनुभव छ।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welches Fazit zieht der Artikel im Schlussabsatz für den nachhaltigen Wocheneinkauf?',
            options: [
              { key: 'a', label: 'a', text: 'Saisonales aus der Nähe, gezielt Bio, weniger Fleisch und weniger Abfall kombinieren.' },
              { key: 'b', label: 'b', text: 'Normale Supermärkte meiden und ausschließlich auf Wochenmärkten einkaufen.' },
              { key: 'c', label: 'c', text: 'Sich konsequent entweder nur für Bio-Ware oder nur für regionale Produkte entscheiden.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Weder-noch-Balance',
              en: 'Balanced-conclusion check',
              ne: 'सन्तुलित निष्कर्ष चिन्ने प्रश्न',
            },
            evidence: 'frisches Gemüse der jeweiligen Jahreszeit aus der Nähe bevorzugen, bei stark gespritzten oder tierischen Produkten gezielt auf geprüfte Bio-Qualität achten, insgesamt seltener Fleisch essen und vor allem weniger gekaufte Lebensmittel ungenutzt wegwerfen.',
            explain: {
              en: 'The article rejects rigid dogma and avoiding supermarkets, recommending a realistic mix: local seasonal produce, selective organic buys, less meat, and less food waste.',
              ne: 'लेखकले कडा हठ वा सुपरमार्केट बहिष्कार गर्न नपर्ने भन्दै स्थानीय मौसमी तरकारी, छानिएका बायो वस्तु, कम मासु र खाना खेर नफाल्ने सन्तुलित उपाय सुझाउँछन्।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollte der Staat eine höhere Steuer auf stark gezuckerte Getränke und Fertigprodukte einführen?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag b).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand befürchtet, dass höhere Abgaben vor allem Haushalte mit kleinerem Einkommen belasten.',
          options: [],
          answer: 'b (Jürgen, 58)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Debatte um eine Zuckersteuer auf Getränke und Fertigprodukte',
            cards: [
              {
                key: 'a',
                title: 'Miriam (34, Kinderärztin)',
                meta: 'Kommentar a',
                de: 'In meiner Praxis sehe ich Woche für Woche mehr Kinder mit starkem Übergewicht und frühen Zahnschäden. Ich unterstütze eine Zuckersteuer ausdrücklich – allerdings nur unter einer klaren Bedingung: Die staatlichen Einnahmen dürfen nicht im allgemeinen Haushalt versickern, sondern müssen zweckgebunden in kostenlose, frisch gekochte Mahlzeiten an Schulen und Kitas fließen.',
                marks: [
                  ['unterstütze eine Zuckersteuer ausdrücklich – allerdings nur unter einer klaren Bedingung', 'clue'],
                  ['müssen zweckgebunden in kostenlose, frisch gekochte Mahlzeiten an Schulen und Kitas fließen', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Jürgen (58, Handwerker)',
                meta: 'Kommentar b · Beispiel (0)',
                de: 'Schon wieder soll der Bürger über höhere Preise erzogen werden! Wohlhabende Haushalte spüren dreißig Cent Aufschlag auf eine Flasche Limonade überhaupt nicht, während Familien mit kleinem Lohn am Monatsende jeden Euro umdrehen müssen. Das löst das Problem nicht an der Wurzel.',
                marks: [
                  ['während Familien mit kleinem Lohn am Monatsende jeden Euro umdrehen müssen', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Samira (27, Lebensmitteltechnologin)',
                meta: 'Kommentar c',
                de: 'Seit über zehn Jahren setzt die Politik auf freiwillige Selbstverpflichtungen der Konzerne – mit magerem Ergebnis. Sobald eine gestaffelte Steuer nach Zuckergehalt droht, reagieren die Hersteller dagegen erstaunlich schnell: Sie passen ihre Rezepturen schrittweise an, und die meisten Kundinnen gewöhnen sich binnen weniger Wochen mühelos an den weniger süßen Geschmack.',
                marks: [
                  ['setzt die Politik auf freiwillige Selbstverpflichtungen der Konzerne – mit magerem Ergebnis', 'clue'],
                  ['Sobald eine gestaffelte Steuer nach Zuckergehalt droht, reagieren die Hersteller dagegen erstaunlich schnell: Sie passen ihre Rezepturen schrittweise an', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Holger (62, Bäckermeister)',
                meta: 'Kommentar d',
                de: 'Wenn es gegen industrielle Limonaden und übersüßte Fertigsoßen aus dem Supermarkt geht, habe ich volles Verständnis. Mir macht aber die drohende Bürokratie Sorgen: Kleine Handwerksbäckereien und Konditoreien müssen zwingend ausgenommen bleiben, denn bei einem Stück Apfelkuchen vom Bäcker weiß jeder Gast ohnehin, dass Zucker drinsteckt.',
                marks: [
                  ['gegen industrielle Limonaden und übersüßte Fertigsoßen', 'clue'],
                  ['Kleine Handwerksbäckereien und Konditoreien müssen zwingend ausgenommen bleiben', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Tanja (41, Hobbyläuferin)',
                meta: 'Kommentar e',
                de: 'Ich habe im letzten Frühling einfach mal selbst dreißig Tage lang komplett auf Haushaltszucker verzichtet und trinke seitdem nur noch ungesüßten Kräutertee. Am Anfang fehlte mir zwar die Schokolade nach dem Abendessen, aber mein Schlaf wurde tiefer und beim Herbst-Halbmarathon war ich sechs Minuten schneller als im Vorjahr.',
                marks: [
                  ['dreißig Tage lang komplett auf Haushaltszucker verzichtet', 'trap'],
                  ['beim Herbst-Halbmarathon war ich sechs Minuten schneller', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Kevin (22, Auszubildender)',
                meta: 'Kommentar f',
                de: 'Von neuen Strafsteuern halte ich gar nichts – erwachsene Menschen sollten selbst entscheiden dürfen, was in ihrem Einkaufswagen landet. Statt süße Snacks zu verteuern, sollte der Staat lieber die Mehrwertsteuer auf frisches Obst, Gemüse und Vollkornprodukte komplett auf null senken, damit gesundes Essen endlich spürbar günstiger wird.',
                marks: [
                  ['Von neuen Strafsteuern halte ich gar nichts', 'clue'],
                  ['die Mehrwertsteuer auf frisches Obst, Gemüse und Vollkornprodukte komplett auf null senken, damit gesundes Essen endlich spürbar günstiger wird', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Dr. Petra Lindemann (49, Gesundheitsökonomin)',
                meta: 'Kommentar g',
                de: 'Oft wird so getan, als sei übermäßiger Zuckerkonsum reine Privatsache. Dabei verursachen Typ-2-Diabetes und Herz-Kreislauf-Erkrankungen jedes Jahr Milliardenkosten für unsere solidarisch finanzierten Krankenkassen. Es ist schlicht ungerecht, wenn alle Beitragszahlenden die Behandlungskosten tragen, während große Lebensmittelkonzerne an extrem süßen Billigprodukten kräftig verdienen.',
                marks: [
                  ['verursachen Typ-2-Diabetes und Herz-Kreislauf-Erkrankungen jedes Jahr Milliardenkosten für unsere solidarisch finanzierten Krankenkassen', 'answer'],
                  ['wenn alle Beitragszahlenden die Behandlungskosten tragen', 'clue'],
                ],
              },
              {
                key: 'h',
                title: 'Oskar (31, Grundschullehrer)',
                meta: 'Kommentar h',
                de: 'Höhere Preisschilder allein bringen Kindern noch lange nicht bei, wie man frisch kocht. Viel nachhaltiger wäre ein verpflichtendes Schulfach Ernährung und Kochen bereits ab der Grundschule, in dem Kinder praktisch lernen, Zutatenlisten kritisch zu lesen und aus einfachen Grundzutaten selbst leckere Mahlzeiten zuzubereiten.',
                marks: [
                  ['Höhere Preisschilder allein bringen Kindern noch lange nicht bei, wie man frisch kocht', 'trap'],
                  ['ein verpflichtendes Schulfach Ernährung und Kochen bereits ab der Grundschule', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer ist überzeugt, dass eine gestaffelte Abgabe Hersteller wirksamer zu Rezeptänderungen bewegt als freiwillige Zusagen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Samira' },
              { key: 'd', label: 'd', text: 'Holger' },
              { key: 'e', label: 'e', text: 'Tanja' },
              { key: 'f', label: 'f', text: 'Kevin' },
              { key: 'g', label: 'g', text: 'Dr. Petra Lindemann' },
              { key: 'h', label: 'h', text: 'Oskar' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Hersteller-Anreiz-Zuordnung',
              en: 'Industry-incentive match',
              ne: 'उत्पादकमा पर्ने असर चिन्ने प्रश्न',
            },
            evidence: 'setzt die Politik auf freiwillige Selbstverpflichtungen der Konzerne – mit magerem Ergebnis. Sobald eine gestaffelte Steuer nach Zuckergehalt droht, reagieren die Hersteller dagegen erstaunlich schnell: Sie passen ihre Rezepturen schrittweise an',
            explain: {
              en: 'Food technologist Samira (c) contrasts weak voluntary industry pledges with the quick recipe changes triggered by a tiered sugar tax.',
              ne: 'स्वेच्छिक वाचाको नतिजा कमजोर भए पनि चिनीको मात्राअनुसार कर लाग्दा कम्पनीले तुरुन्तै रेसिपी बदल्छन् भन्ने धारणा Samira (c) को हो।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer begründet die Steuer damit, dass sonst alle Versicherten für teure ernährungsbedingte Krankheiten zahlen müssen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Samira' },
              { key: 'd', label: 'd', text: 'Holger' },
              { key: 'e', label: 'e', text: 'Tanja' },
              { key: 'f', label: 'f', text: 'Kevin' },
              { key: 'g', label: 'g', text: 'Dr. Petra Lindemann' },
              { key: 'h', label: 'h', text: 'Oskar' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Gesundheits-Winkel-Trennung (a vs. g)',
              en: 'Medical-vs.-economic angle split',
              ne: 'चिकित्सकीय र आर्थिक स्वास्थ्य तर्क छुट्याउने',
            },
            evidence: 'verursachen Typ-2-Diabetes und Herz-Kreislauf-Erkrankungen jedes Jahr Milliardenkosten für unsere solidarisch finanzierten Krankenkassen. Es ist schlicht ungerecht, wenn alle Beitragszahlenden die Behandlungskosten tragen',
            explain: {
              en: 'Miriam (a) focuses on children’s health in her clinic; health economist Dr. Petra Lindemann (g) points to billions in shared health-insurance costs.',
              ne: 'Miriam (a) ले बालबालिकाको स्वास्थ्यमा जोड दिन्छिन्; मधुमेह र मुटुरोगको अर्बौँ उपचार खर्च सबै बिमितहरूले तिर्नुपरेको अन्यायबारे Dr. Petra Lindemann (g) ले लेखेकी छन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer lehnt neue Steuern ab und fordert stattdessen, gesunde Grundnahrungsmittel steuerlich deutlich günstiger zu machen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Samira' },
              { key: 'd', label: 'd', text: 'Holger' },
              { key: 'e', label: 'e', text: 'Tanja' },
              { key: 'f', label: 'f', text: 'Kevin' },
              { key: 'g', label: 'g', text: 'Dr. Petra Lindemann' },
              { key: 'h', label: 'h', text: 'Oskar' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Kontra-Haltung-Spaltung (b vs. f)',
              en: 'Two-opponents split (b vs. f)',
              ne: 'दुई विरोधी धारणा (b र f) छुट्याउने',
            },
            evidence: 'Von neuen Strafsteuern halte ich gar nichts ... sollte der Staat lieber die Mehrwertsteuer auf frisches Obst, Gemüse und Vollkornprodukte komplett auf null senken, damit gesundes Essen endlich spürbar günstiger wird.',
            explain: {
              en: 'Kevin (f) opposes penalty taxes and proposes cutting VAT to 0% on fresh fruit, vegetables, and whole grains.',
              ne: 'नयाँ करको विरोध गर्दै ताजा फलफूल, तरकारी र पूर्ण अन्नमा मूल्य अभिवृद्धि कर शून्य बनाउनुपर्छ भन्ने प्रस्ताव Kevin (f) को हो।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer knüpft die Zustimmung zur Zuckersteuer daran, dass die Einnahmen gezielt in kostenlose Schul- und Kitamahlzeiten fließen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Samira' },
              { key: 'd', label: 'd', text: 'Holger' },
              { key: 'e', label: 'e', text: 'Tanja' },
              { key: 'f', label: 'f', text: 'Kevin' },
              { key: 'g', label: 'g', text: 'Dr. Petra Lindemann' },
              { key: 'h', label: 'h', text: 'Oskar' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Schule-Stichwort-Falle (a vs. h)',
              en: 'School-keyword split (meals vs. classes)',
              ne: 'स्कुल शब्द दुई ठाउँमा आउने जाल (खाना बनाम कक्षा)',
            },
            evidence: 'allerdings nur unter einer klaren Bedingung: Die staatlichen Einnahmen dürfen nicht im allgemeinen Haushalt versickern, sondern müssen zweckgebunden in kostenlose, frisch gekochte Mahlzeiten an Schulen und Kitas fließen.',
            explain: {
              en: 'Oskar (h) wants school cooking classes; pediatrician Miriam (a) supports the tax only if its revenue funds free, fresh meals in schools and daycares.',
              ne: 'Oskar (h) ले खाना पकाउने कक्षा चाहन्छन्; करबाट उठेको पैसा स्कुल र डेकेयरको नि:शुल्क ताजा खानामा खर्च हुनुपर्ने सर्त Miriam (a) ले राखेकी छन्।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer verlangt, dass kleine Handwerksbetriebe von einer Abgabe auf Industrieprodukte verschont bleiben?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Samira' },
              { key: 'd', label: 'd', text: 'Holger' },
              { key: 'e', label: 'e', text: 'Tanja' },
              { key: 'f', label: 'f', text: 'Kevin' },
              { key: 'g', label: 'g', text: 'Dr. Petra Lindemann' },
              { key: 'h', label: 'h', text: 'Oskar' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Ausnahme-Forderung-Check',
              en: 'Exemption-demand match',
              ne: 'छुटको माग चिन्ने प्रश्न',
            },
            evidence: 'Kleine Handwerksbäckereien und Konditoreien müssen zwingend ausgenommen bleiben, denn bei einem Stück Apfelkuchen vom Bäcker weiß jeder Gast ohnehin, dass Zucker drinsteckt.',
            explain: {
              en: 'Master baker Holger (d) accepts taxing industrial sodas and sauces, but insists small craft bakeries and pastry shops must be exempt.',
              ne: 'औद्योगिक पेयमा कर लागे पनि साना बेकरी र केक पसललाई यसबाट अलग राख्नुपर्छ भन्ने माग Holger (d) को हो।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer plädiert statt reiner Preiserhöhungen für ein verpflichtendes praktisches Koch- und Ernährungsfach ab der Grundschule?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jürgen' },
              { key: 'c', label: 'c', text: 'Samira' },
              { key: 'd', label: 'd', text: 'Holger' },
              { key: 'e', label: 'e', text: 'Tanja' },
              { key: 'f', label: 'f', text: 'Kevin' },
              { key: 'g', label: 'g', text: 'Dr. Petra Lindemann' },
              { key: 'h', label: 'h', text: 'Oskar' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Ablenker-Falle (Tanja e)',
              en: 'Off-topic distractor check',
              ne: 'प्रसंगबाहिरको कमेन्ट (e) बाट जोगिने',
            },
            evidence: 'Viel nachhaltiger wäre ein verpflichtendes Schulfach Ernährung und Kochen bereits ab der Grundschule, in dem Kinder praktisch lernen, Zutatenlisten kritisch zu lesen',
            explain: {
              en: 'Primary teacher Oskar (h) advocates a mandatory hands-on cooking and nutrition subject starting in elementary school. (Tanja e is the unused distractor about her personal 30-day sugar-free running challenge.)',
              ne: 'प्राथमिक तहबाटै खाना पकाउने र पोषणको अनिवार्य विषय राख्नुपर्छ भन्ने विचार Oskar (h) को हो। (Tanja e को ३०-दिने निजी फिटनेस अनुभव बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus der Gartenordnung des städtischen Gemeinschaftsgartens „Grüne Mitte e. V.“. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Gartenordnung des Gemeinschaftsgartens „Grüne Mitte e. V.“ (Auszug)',
            subhead: 'Verbindliche Regelungen für Pächterinnen und Pächter, Mitgärtnernde und Gäste auf dem Vereinsgelände',
            paragraphs: [
              {
                de: '(28) · Auf sämtlichen Einzelbeeten und Gemeinschaftsflächen wird ausschließlich naturnah gegärtnert; der Einsatz chemisch-synthetischer Pflanzenschutzmittel, künstlicher Unkrautvernichter sowie torfhaltiger Blumenerde ist streng untersagt. Zur Bewässerung der Kulturen ist vorrangig das in den drei zentralen Zisternen gesammelte Regenwasser zu nutzen. Bei amtlichen Hitzewarnungen darf aus Gründen des Verdunstungsschutzes ausschließlich vor neun Uhr morgens oder nach neunzehn Uhr gegossen werden.',
                marks: [
                  ['ausschließlich naturnah gegärtnert; der Einsatz chemisch-synthetischer Pflanzenschutzmittel, künstlicher Unkrautvernichter sowie torfhaltiger Blumenerde ist streng untersagt', 'answer'],
                  ['vorrangig das in den drei zentralen Zisternen gesammelte Regenwasser zu nutzen', 'answer'],
                  ['ausschließlich vor neun Uhr morgens oder nach neunzehn Uhr gegossen werden', 'clue'],
                ],
              },
              {
                de: '(29) · Jedes erwachsene Mitglied mit eigenem Pflanzbeet verpflichtet sich, pro Gartensaison mindestens zwölf Stunden für gemeinsame Pflegearbeiten zu leisten – etwa zum Jäten der Hauptwege, zum Umsetzen der Kompostmieten oder zur Ausbesserung schadhafter Hochbeete. Sämtliche im Geräteschuppen bereitgestellten Spaten, Hacken und Gießkannen sind nach dem Gebrauch gründlich von Erdresten zu säubern und an ihren markierten Platz zurückzuhängen; beschädigtes Werkzeug ist der Gerätewartin noch am selben Tag zu melden.',
                marks: [
                  ['pro Gartensaison mindestens zwölf Stunden für gemeinsame Pflegearbeiten zu leisten', 'answer'],
                  ['im Geräteschuppen bereitgestellten Spaten, Hacken und Gießkannen sind nach dem Gebrauch gründlich von Erdresten zu säubern', 'answer'],
                  ['beschädigtes Werkzeug ist der Gerätewartin noch am selben Tag zu melden', 'clue'],
                ],
              },
              {
                de: '(30) · Einzelne Gemüsebeete werden jeweils für ein Gartenjahr vergeben und verlängern sich automatisch um ein weiteres Jahr, sofern bis zum einunddreißigsten Oktober keine schriftliche Kündigung beim Vorstand eingeht. Bleibt ein zugeteiltes Beet während der Hauptwachstumszeit ohne vorherige Abmeldung länger als vier Wochen ungepflegt, spricht der Verein eine schriftliche Erinnerung aus und darf die Fläche nach einer vierzehntägigen Nachfrist an Interessierte der Warteliste neu vergeben. Eine private Untervermietung an Dritte ist unzulässig.',
                marks: [
                  ['Einzelne Gemüsebeete werden jeweils für ein Gartenjahr vergeben und verlängern sich automatisch', 'answer'],
                  ['sofern bis zum einunddreißigsten Oktober keine schriftliche Kündigung beim Vorstand eingeht', 'clue'],
                  ['darf die Fläche nach einer vierzehntägigen Nachfrist an Interessierte der Warteliste neu vergeben', 'answer'],
                  ['Eine private Untervermietung an Dritte ist unzulässig', 'clue'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Genehmigung zum Bau privater Wasseranschlüsse auf dem Gelände' },
              { key: 'b', de: 'Vermietung des Gartenpavillons für private Geburtstagsfeiern' },
              { key: 'c', de: 'Gemeinschaftsarbeit und pfleglicher Umgang mit Vereinsgeräten' },
              { key: 'd', de: 'Haftung bei Diebstahl privater Fahrräder vor dem Gartentor' },
              { key: 'e', de: 'Ökologischer Anbau und sparsamer Umgang mit Gießwasser' },
              { key: 'f', de: 'Haltung von Hühnern, Bienenstöcken und Kleintieren im Verein' },
              { key: 'g', de: 'Regeln für das Grillen und den Lärmschutz an Sonn- und Feiertagen' },
              { key: 'h', de: 'Vergabe, Laufzeit und Rückgabe einzelner Gemüsebeete' },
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
              de: 'Einzelwort-Falle („Wasser“)',
              en: 'Single-word trap (water)',
              ne: 'एउटा शब्दमा झुक्किने जाल (पानी)',
            },
            evidence: 'ausschließlich naturnah gegärtnert; der Einsatz chemisch-synthetischer Pflanzenschutzmittel ... streng untersagt. ... das in den drei zentralen Zisternen gesammelte Regenwasser zu nutzen.',
            explain: {
              en: 'Paragraph (28) covers both halves of heading e: chemical-free organic gardening and thrifty rainwater irrigation rules. Heading a latches onto “water” but invents private water pipes.',
              ne: 'अनुच्छेद (28) ले शीर्षक e का दुवै पक्ष समेट्छ: रासायनिक विषादीरहित खेती र आकाशे पानीको किफायती प्रयोग। शीर्षक a मा निजी पानी जडानको कुरा लेखिएको छ जुन पाठमा छैन।',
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
            answer: 'c',
            trapTag: {
              de: 'Zwei-Teile-Abdeckung',
              en: 'Dual-topic heading match',
              ne: 'दुवै मुख्य विषय समेट्ने शीर्षक',
            },
            evidence: 'mindestens zwölf Stunden für gemeinsame Pflegearbeiten zu leisten ... Sämtliche im Geräteschuppen bereitgestellten Spaten, Hacken und Gießkannen sind nach dem Gebrauch gründlich von Erdresten zu säubern',
            explain: {
              en: 'Paragraph (29) defines both the 12-hour communal upkeep duty and careful cleaning/return of shared tools, matching heading c completely.',
              ne: 'अनुच्छेद (29) मा १२ घण्टाको सामूहिक श्रमदान र साझा औजार सफा गरेर राख्ने नियम दुवै छ, जुन शीर्षक c सँग ठ्याक्कै मिल्छ।',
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
            answer: 'h',
            trapTag: {
              de: 'Miet-Stichwort-Falle (b vs. h)',
              en: 'Rental-keyword trap (pavilion vs. beds)',
              ne: 'भाडा शब्दमा झुक्किने जाल',
            },
            evidence: 'Einzelne Gemüsebeete werden jeweils für ein Gartenjahr vergeben und verlängern sich automatisch ... sofern bis zum einunddreißigsten Oktober keine schriftliche Kündigung beim Vorstand eingeht ... an Interessierte der Warteliste neu vergeben.',
            explain: {
              en: 'Paragraph (30) regulates allocating, renewing, canceling, and reassigning individual vegetable beds (heading h). Heading b is a distractor about renting the pavilion for birthday parties.',
              ne: 'अनुच्छेद (30) ले तरकारी ब्याड वितरण, म्याद थप, खारेजी र फिर्ताको नियम (शीर्षक h) बताउँछ। शीर्षक b जन्मदिन पार्टीका लागि पभिलियन भाडामा लिने प्रसंगबाहिरको जाल हो।',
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
          'Sie schreiben einen Forumsbeitrag für ein gesellschaftliches Online-Portal zum Thema „Überwiegend pflanzliches Essen in öffentlichen Kantinen und Mensen“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zu einem überwiegend pflanzlichen Speiseangebot in öffentlichen Kantinen und Mensen.',
            en: 'State your opinion on a predominantly plant-based menu in public canteens and university cafeterias.',
            ne: 'सार्वजनिक क्यान्टिन र मेन्सामा मुख्यतया वनस्पतिजन्य खाना राख्नेबारे आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum immer mehr Kantinen und Mensen ihren Fleischanteil deutlich verringern.',
            en: 'Give reasons why more and more canteens and cafeterias are noticeably reducing meat dishes.',
            ne: 'किन धेरैजसो क्यान्टिन र मेन्साले मासुका परिकार घटाइरहेका छन् भन्ने कारणहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie weitere Möglichkeiten, die Verpflegung in Kantinen und Mensen nachhaltiger zu gestalten.',
            en: 'Name other ways to make canteen and cafeteria catering more sustainable.',
            ne: 'क्यान्टिन र मेन्साको खानपानलाई अझ दिगो बनाउने अरू उपायहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser weiteren Möglichkeiten.',
            en: 'Explain the advantages of those additional approaches.',
            ne: 'ती अरू उपायका फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 points answered thoroughly with concrete arguments and examples. Writing under 75 words (<50%) results in 0 points.',
            ne: 'चारै बुँदा ठोस तर्क र उदाहरणसहित स्पष्ट लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clean 4-paragraph layout with natural B2 connectors (“Einerseits … andererseits”, “Darüber hinaus”, “Der entscheidende Vorteil …”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको बनावट र “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate verb-final subordinate clauses (“weil”, “da”, “sodass”, “während”), solid gender/case endings, and reliable passive/infinitive forms.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सही वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B2 food-and-climate vocabulary (“ökologischer Fußabdruck”, “saisonale Zutaten”, “Lebensmittelverschwendung”, “Akzeptanz”) instead of repeating “gut / gesund / billig”.',
            ne: '“gut / gesund / billig” नदोहोर्‍याई “ökologischer Fußabdruck”, “saisonale Zutaten”, “Lebensmittelverschwendung” जस्ता विविध B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der aktuellen Diskussion über zukunftsfähige Ernährung befürworte ich ein überwiegend pflanzliches Speiseangebot in öffentlichen Kantinen und Mensen ausdrücklich. Solange die Gerichte frisch zubereitet, geschmackvoll gewürzt und sättigend sind, bedeutet weniger Fleisch keineswegs Verzicht, sondern eine sinnvolle Erweiterung der alltäglichen Auswahl.

Dass immer mehr Einrichtungen ihren Fleischanteil deutlich reduzieren, hat gleich mehrere nachvollziehbare Ursachen. Einerseits verursacht die Tierhaltung einen besonders hohen ökologischen Fußabdruck und belastet Klima sowie Grundwasser erheblich; andererseits sind die Einkaufspreise für hochwertiges Fleisch stark gestiegen, während viele Gäste ohnehin häufiger vegetarisch oder vegan essen möchten.

Darüber hinaus gibt es weitere wirksame Wege, die Gemeinschaftsverpflegung nachhaltiger zu gestalten. Küchen können beispielsweise verstärkt regionale und saisonale Zutaten von Höfen aus der Umgebung verarbeiten, flexible Portionsgrößen anbieten sowie Mehrwegbehälter für Speisen zum Mitnehmen einführen.

Der entscheidende Vorteil dieser Maßnahmen liegt darin, dass sie gezielt die Lebensmittelverschwendung und unnötigen Verpackungsmüll senken, ohne Gäste zu bevormunden. Gleichzeitig stärken direkte Lieferbeziehungen die lokale Landwirtschaft und fördern die Akzeptanz nachhaltiger Küche. Zusammenfassend entsteht so ein praktischer Gewinn für Gesundheit, Umwelt und Budget.`,
          marks: [
            ['befürworte ich ein überwiegend pflanzliches Speiseangebot in öffentlichen Kantinen und Mensen ausdrücklich', 'answer'],
            ['bedeutet weniger Fleisch keineswegs Verzicht', 'clue'],
            ['Einerseits verursacht die Tierhaltung einen besonders hohen ökologischen Fußabdruck', 'answer'],
            ['andererseits sind die Einkaufspreise für hochwertiges Fleisch stark gestiegen', 'answer'],
            ['Darüber hinaus gibt es weitere wirksame Wege', 'clue'],
            ['verstärkt regionale und saisonale Zutaten von Höfen aus der Umgebung verarbeiten, flexible Portionsgrößen anbieten sowie Mehrwegbehälter für Speisen zum Mitnehmen einführen', 'answer'],
            ['Der entscheidende Vorteil dieser Maßnahmen liegt darin, dass sie gezielt die Lebensmittelverschwendung und unnötigen Verpackungsmüll senken', 'answer'],
            ['Zusammenfassend entsteht so ein praktischer Gewinn für Gesundheit, Umwelt und Budget', 'clue'],
          ],
          why: {
            en: '168 words. Covers each of the 4 bullets in its own balanced paragraph, links ideas smoothly with B2 connectors (“Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”), uses accurate domain vocabulary (“ökologischer Fußabdruck”, “Mehrwegbehälter”, “Lebensmittelverschwendung”), and closes with a crisp summary.',
            ne: '१६८ शब्द। चारै बुँदालाई छुट्टाछुट्टै सन्तुलित अनुच्छेदमा समेटिएको छ, B2 संयोजक र सटीक शब्दावली (“ökologischer Fußabdruck”, “Mehrwegbehälter”, “Lebensmittelverschwendung”) को स्वाभाविक प्रयोग छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde es sehr gut, wenn Kantinen mehr vegetarisches Essen kochen. Gemüse ist sehr gesund und wir müssen alle mehr an das Klima denken.

Viele Mensen bieten heute weniger Fleisch an, weil Fleisch sehr teuer ist und viele Studenten kein Fleisch mehr essen wollen. Das ist ein wichtiger Grund.

Man kann in der Kantine auch andere gute Sachen machen. Zum Beispiel kann man weniger Essen wegwerfen oder frisches Obst aus der Region kaufen. Das ist gut für die Natur und die Leute freuen sich über gesundes Essen. Ich hoffe, alle Kantinen machen das bald.`,
          marks: [
            ['Ich finde es sehr gut', 'trap'],
            ['weil Fleisch sehr teuer ist und viele Studenten kein Fleisch mehr essen wollen', 'clue'],
            ['andere gute Sachen machen', 'trap'],
            ['Das ist gut für die Natur und die Leute freuen sich', 'trap'],
          ],
          why: {
            en: 'Only 94 words (well under the 150-word B2 target), repeats basic words (“sehr gut”, “Sachen”, “Leute”, “gesund”), gives thin answers to bullets 3 and 4, and sticks to simple B1 clause links without B2 structure.',
            ne: 'जम्मा ९४ शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), “sehr gut / Sachen / Leute” दोहोरिएको छ, बुँदा ३ र ४ सतही छन्, र वाक्य संरचना B1 तहभन्दा माथि उठेको छैन।',
          },
        },
        protocol: [
          {
            label: { en: '1. Budget 4 paragraphs', ne: '१. ४ अनुच्छेदको खाका बनाउनुहोस्' },
            en: 'Give each bullet ~40–45 words so you reach 165–185 words cleanly with zero skipped points.',
            ne: 'हरेक बुँदालाई ~४०–४५ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १६५–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Upgrade connectors', ne: '२. B2 संयोजक चलाउनुहोस्' },
            en: 'Swap repetitive “und / aber / weil” chains for “Einerseits … andererseits”, “Darüber hinaus”, “während”, and “Zusammenfassend”.',
            ne: 'दोहोरिने “und / aber / weil” को सट्टा “Einerseits … andererseits”, “Darüber hinaus”, “während” र “Zusammenfassend” प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Final 5-min check', ne: '३. अन्तिम ५ मिनेट जाँच्नुहोस्' },
            en: 'Verify total word count (>150), verb-final placement in subordinate clauses, and uppercase German nouns.',
            ne: 'शब्द संख्या (>१५०), सहायक वाक्यको अन्तिम क्रिया र नामको ठूलो अक्षर जाँच्नुहोस्।',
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
          'Sie studieren an einer deutschen Universität und essen wegen später Seminare mehrmals pro Woche abends in der Hauptmensa. In den letzten Wochen ist Ihnen jedoch aufgefallen, dass ab achtzehn Uhr kaum noch vegetarische Gerichte verfügbar sind und an der Ausgabetheke bei mehreren Beilagen und Soßen die vorgeschriebene Allergenkennzeichnung fehlt. Schreiben Sie eine formelle Nachricht an die Mensaleitung (Frau Bettina Wagner). Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um eine Rückmeldung und bedanken Sie sich für die Mühe.',
            en: 'Politely ask for a reply and thank them for their effort. (Scrambled — place 4th, right before signing off!)',
            ne: 'शिष्टतापूर्वक जवाफको अपेक्षा गर्दै धन्यवाद दिनुहोस्। (क्रम नमिलेको कार्ड — इमेलको अन्त्यमा राख्नुहोस्!)',
          },
          {
            de: 'Machen Sie konkrete, umsetzbare Vorschläge zur Verbesserung des Abendangebots und der Kennzeichnung.',
            en: 'Make concrete, realistic suggestions to improve evening options and allergen labels. (Place 3rd, after explaining why it matters!)',
            ne: 'बेलुकाको मेनु र एलर्जेन चिह्न सुधार गर्न ठोस र व्यावहारिक सुझाव दिनुहोस्। (कारण बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Schildern Sie den Anlass Ihrer Nachricht und die beiden beobachteten Probleme in der Abendmensa.',
            en: 'State why you are writing and describe both issues noticed in the evening cafeteria. (Place 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको कारण र बेलुकाको मेन्सामा देखिएका दुवै समस्या स्पष्ट लेख्नुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie, warum verlässliche Allergenhinweise und vegetarische Optionen abends für Studierende wichtig sind.',
            en: 'Explain why reliable allergen labels and evening vegetarian options matter for students. (Place 2nd, right after describing the issues!)',
            ne: 'विद्यार्थीका लागि भरपर्दो एलर्जेन जानकारी र बेलुकाको शाकाहारी विकल्प किन आवश्यक छ स्पष्ट पार्नुहोस्। (समस्या बताएपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled cards addressed clearly with realistic campus details. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (समस्या, महत्त्व, ठोस सुझाव, शिष्ट अन्त्य) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reordered logically (Betreff → Anrede → Anlass/Probleme → Begründung → konkrete Vorschläge → Dank & Rückmeldung → Grußformel) in diplomatic Konjunktiv II.',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रममा मिलाउने (Betreff → समस्या → कारण → सुझाव → धन्यवाद/जवाफ → बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and clean sentence structure.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको कमा (,) र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Constructive formal wording (“Allergenkennzeichnung”, “Ausgabetheke”, “anregen”, “auf eine Rückmeldung freuen”) without sounding rude.',
            ne: 'रचनात्मक औपचारिक शब्दावली (“Allergenkennzeichnung”, “Ausgabetheke”, “anregen”, “Rückmeldung”) — रिसाहा नभई शिष्ट टोन।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Anregungen zum Abendangebot und zur Allergenkennzeichnung in der Hauptmensa

Sehr geehrte Frau Wagner,

als regelmäßige Besucherin der Abendmensa wende ich mich heute mit einem konstruktiven Hinweis an Sie. In den letzten Wochen war ab achtzehn Uhr leider kaum noch ein vegetarisches Hauptgericht erhältlich; zudem fehlten an der Ausgabetheke bei mehreren Soßen und Beilagen die vorgeschriebenen Allergenschilder.

Da viele Studierende nach späten Seminaren auf ein warmes Abendessen angewiesen sind und Betroffene mit Nuss- oder Laktoseunverträglichkeit verlässliche Informationen benötigen, entstehen dadurch im Alltag erhebliche Schwierigkeiten.

Ich würde daher anregen, eine kleine Reserve des vegetarischen Tagesgerichts bis neunzehn Uhr dreißig bereitzuhalten und gut lesbare Allergenkarten dauerhaft über allen Behältern anzubringen.

Für Ihre Mühe danke ich Ihnen im Voraus herzlich und freue mich auf eine kurze Rückmeldung.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Anregungen zum Abendangebot und zur Allergenkennzeichnung in der Hauptmensa', 'clue'],
            ['ab achtzehn Uhr leider kaum noch ein vegetarisches Hauptgericht erhältlich; zudem fehlten an der Ausgabetheke bei mehreren Soßen und Beilagen die vorgeschriebenen Allergenschilder', 'answer'],
            ['Betroffene mit Nuss- oder Laktoseunverträglichkeit verlässliche Informationen benötigen', 'answer'],
            ['Ich würde daher anregen, eine kleine Reserve des vegetarischen Tagesgerichts bis neunzehn Uhr dreißig bereitzuhalten und gut lesbare Allergenkarten dauerhaft über allen Behältern anzubringen', 'answer'],
            ['danke ich Ihnen im Voraus herzlich und freue mich auf eine kurze Rückmeldung', 'answer'],
          ],
          why: {
            en: '129 words. Unscrambles all 4 cards cleanly (Card 3 → Card 4 → Card 2 → Card 1), opens with a sharp Betreff and formal greeting, stays constructive rather than angry, uses polite Konjunktiv II (“Ich würde daher anregen”), and offers two concrete, realistic improvements.',
            ne: '१२९ शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff र शिष्ट सम्बोधन छ, गाली नगरी रचनात्मक Konjunktiv II मा दुईवटा ठोस सुझाव दिइएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Wagner,

bitte schreiben Sie mir schnell zurück und danke für die Mühe. Sie müssen abends besseres Essen kochen und Schilder hinstellen. Ich schreibe wegen der Mensa am Abend, weil es um achtzehn Uhr kein vegetarisches Essen mehr gibt und keine Allergenliste da ist. Das ist schlecht für viele Studenten mit Allergien, deshalb ändern Sie das bitte sofort.

Liebe Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Wagner', 'trap'],
            ['bitte schreiben Sie mir schnell zurück', 'trap'],
            ['Sie müssen abends besseres Essen kochen', 'trap'],
            ['Ich schreibe wegen der Mensa am Abend', 'clue'],
            ['deshalb ändern Sie das bitte sofort', 'trap'],
            ['Liebe Grüße', 'trap'],
          ],
          why: {
            en: 'Only 62 words and blindly follows the scrambled card sequence (thanking and demanding a reply before stating the issue). Uses casual “Hallo / Liebe Grüße”, omits a subject line, sounds demanding (“Sie müssen … ändern Sie das sofort”), and offers no concrete solution.',
            ne: 'जम्मा ६२ शब्द र छरिएकै क्रममा लेखिएको छ (समस्या नबताउँदै धन्यवाद र जवाफ मागिएको)। “Hallo / Liebe Grüße” अनौपचारिक छ, Betreff छुटेको छ, र आदेशात्मक टोन (“Sie müssen … sofort”) ले अंक घटाउँछ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Unscramble cards first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 cards logically (1 Issue → 2 Why it matters → 3 Concrete suggestions → 4 Thanks & reply) before writing.',
            ne: 'लेख्नुअघि छरिएका ४ कार्डमा क्रम लेख्नुहोस् (१ समस्या → २ कारण → ३ ठोस सुझाव → ४ धन्यवाद र जवाफ)।',
          },
          {
            label: { en: '2. Keep a diplomatic tone', ne: '२. शिष्ट र रचनात्मक टोन राख्नुहोस्' },
            en: 'Use “Betreff:”, “Sehr geehrte Frau …”, lowercase word after the comma, and polite Konjunktiv II (“Ich würde anregen …”) instead of “Sie müssen”.',
            ne: '“Betreff:”, “Sehr geehrte Frau …”, कमा (,) पछि सानो अक्षर र “Sie müssen” को सट्टा शिष्ट Konjunktiv II (“Ich würde anregen …”) चलाउनुहोस्।',
          },
          {
            label: { en: '3. Give concrete fixes', ne: '३. व्यावहारिक समाधान सुझाउनुहोस्' },
            en: 'Specific, doable proposals (e.g., small evening batch + permanent allergen cards) score far higher than vague complaints.',
            ne: 'अस्पष्ट गुनासोभन्दा साना व्यावहारिक सुझाव (बेलुकाको सानो स्टक + स्थायी एलर्जेन कार्ड) ले पूरा अंक दिलाउँछ।',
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
        promptTitle: 'Thema: Bewusst einkaufen – Bio-Supermarkt, Wochenmarkt, Solidarische Landwirtschaft oder Discounter?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, im Alltag bewusst Lebensmittel einzukaufen.',
            cue: 'Bio-Supermarkt · Wochenmarkt · Solidarische Landwirtschaft · Discounter',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Einkaufsformen ausführlicher (Ablauf, Produktauswahl, Kontakt zu Erzeugern und Alltagstauglichkeit).',
            cue: 'Fokus: zum Beispiel der regionale Wochenmarkt',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen dieser gewählten Möglichkeit sachlich gegeneinander ab.',
            cue: 'Einerseits (Frische, wenig Verpackung, direkter Kontakt) … andererseits (feste Zeiten, höhere Preise, kein Vollsortiment)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Viele Studierende haben aber wenig Geld und vormittags Vorlesungen – wie lässt sich der Wochenmarkt trotzdem in einen knappen Alltag einbauen?',
            en: 'Thanks for your vivid talk! Many students have tight budgets and morning lectures — how can you still fit the weekly market into a busy routine?',
            ne: 'तपाईंको स्पष्ट प्रस्तुतिको लागि धन्यवाद! धेरै विद्यार्थीसँग पैसा कम हुन्छ र बिहान कलेज हुन्छ — व्यस्त तालिकामा हाटबजार कसरी मिलाउन सकिन्छ नि?',
          },
          {
            speaker: 'Prüferin (Frau Scholz)',
            gender: 'female',
            de: 'Inzwischen bieten auch große Discounter ein breites Bio-Sortiment zu niedrigen Preisen an. Sehen Sie diese Entwicklung eher als Chance oder als Gefahr für regionale Höfe?',
            en: 'Major discounters now offer a wide organic range at low prices too. Do you view this trend more as an opportunity or a threat to regional farms?',
            ne: 'आजकल ठूला डिस्काउन्टरले पनि सस्तोमा बायो सामान बेच्न थालेका छन्। यसलाई तपाईं स्थानीय किसानका लागि अवसर ठान्नुहुन्छ कि खतरा?',
          },
          {
            speaker: 'Prüfer (Herr Hartmann)',
            gender: 'male',
            de: 'Wie unterscheidet sich das Einkaufen frischer Lebensmittel in Ihrem Heimatland von den Einkaufsgewohnheiten hier in Deutschland?',
            en: 'How does shopping for fresh food in your home country differ from grocery habits here in Germany?',
            ne: 'ताजा खानेकुरा किन्ने बानी तपाईंको आफ्नै देश र जर्मनीमा कत्तिको फरक छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem heutigen Vortrag möchte ich das Thema „Bewusst einkaufen“ beleuchten. Wer beim Lebensmitteleinkauf auf Qualität, faire Preise und Umweltschutz achten möchte, hat heute mehrere Möglichkeiten: Man kann im spezialisierten Bio-Supermarkt einkaufen, frische Ware direkt auf dem Wochenmarkt holen, einer Solidarischen Landwirtschaft beitreten oder gezielt Bio- und Saisonprodukte beim günstigen Discounter auswählen.',
            marks: [
              ['In meinem heutigen Vortrag möchte ich das Thema', 'clue'],
              ['im spezialisierten Bio-Supermarkt einkaufen, frische Ware direkt auf dem Wochenmarkt holen, einer Solidarischen Landwirtschaft beitreten oder gezielt Bio- und Saisonprodukte beim günstigen Discounter auswählen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich den regionalen Wochenmarkt, weil ich dort fast jeden Samstag selbst einkaufe. Auf dem Marktplatz verkaufen Bäuerinnen, Gärtner und kleine Bäckereien aus der Umgebung ihre aktuelle Ernte direkt ohne Zwischenhändler. Man bringt einfach seinen eigenen Stoffbeutel mit, kauft genau die Menge Obst und Gemüse, die man wirklich verbraucht, und kann die Erzeuger direkt nach Herkunft, Anbauweise oder passenden Rezeptideen fragen.',
            marks: [
              ['Genauer vorstellen möchte ich den regionalen Wochenmarkt', 'clue'],
              ['verkaufen Bäuerinnen, Gärtner und kleine Bäckereien aus der Umgebung ihre aktuelle Ernte direkt ohne Zwischenhändler', 'answer'],
              ['kauft genau die Menge Obst und Gemüse, die man wirklich verbraucht', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Einkaufsform. Ein großer Vorteil besteht darin, dass das Gemüse außergewöhnlich frisch ist, fast ohne Plastikverpackung auskommt und faire Einnahmen direkt bei den Höfen bleiben. Auf der anderen Seite gibt es klare Grenzen: Viele Wochenmärkte finden nur vormittags statt, bei Regen macht das Schlendern wenig Spaß, und für Grundnahrungsmittel wie Öl, Nudeln oder Haushaltswaren braucht man doch noch einen zweiten Laden. Zusammenfassend halte ich eine kluge Mischung aus Wochenmarkt für frische Saisonware und Supermarkt für Vorräte für die beste Lösung. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Einkaufsform', 'clue'],
              ['dass das Gemüse außergewöhnlich frisch ist, fast ohne Plastikverpackung auskommt und faire Einnahmen direkt bei den Höfen bleiben', 'answer'],
              ['Auf der anderen Seite gibt es klare Grenzen: Viele Wochenmärkte finden nur vormittags statt', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Viele Studierende haben aber wenig Geld und vormittags Vorlesungen – wie lässt sich der Wochenmarkt trotzdem in einen knappen Alltag einbauen?',
            marks: [
              ['wenig Geld und vormittags Vorlesungen', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr berechtigte Frage, denn genau dieses Problem kenne ich aus meinem eigenen Studienalltag! Ein einfacher Trick ist, am Samstag kurz vor Marktende vorbeizuschauen: Dann bieten viele Stände restliche Gemüsekisten deutlich günstiger an, um nichts wegwerfen zu müssen. Außerdem kaufen wir in unserer Wohngemeinschaft oft gemeinsam große Säcke Kartoffeln, Karotten oder Äpfel der Saison – das ist überraschend preiswert.',
            marks: [
              ['Das ist eine sehr berechtigte Frage', 'clue'],
              ['am Samstag kurz vor Marktende vorbeizuschauen: Dann bieten viele Stände restliche Gemüsekisten deutlich günstiger an', 'answer'],
              ['kaufen wir in unserer Wohngemeinschaft oft gemeinsam große Säcke Kartoffeln, Karotten oder Äpfel der Saison', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Scholz)',
            gender: 'female',
            de: 'Inzwischen bieten auch große Discounter ein breites Bio-Sortiment zu niedrigen Preisen an. Sehen Sie diese Entwicklung eher als Chance oder als Gefahr für regionale Höfe?',
            marks: [
              ['Chance oder als Gefahr für regionale Höfe', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Ich sehe darin tatsächlich beides. Einerseits ist es eine wichtige Chance, weil endlich auch Familien mit kleinerem Budget Zugang zu biologisch erzeugten Lebensmitteln erhalten und insgesamt mehr Fläche ökologisch bewirtschaftet wird. Andererseits besteht die Gefahr, dass große Handelsketten den Preisdruck auf kleinere heimische Höfe verschärfen. Deshalb braucht es verbindliche faire Einkaufspreise und klare Herkunftsangaben, damit günstiges Bio nicht auf Kosten der Landwirtinnen geht.',
            marks: [
              ['Ich sehe darin tatsächlich beides', 'clue'],
              ['weil endlich auch Familien mit kleinerem Budget Zugang zu biologisch erzeugten Lebensmitteln erhalten', 'answer'],
              ['braucht es verbindliche faire Einkaufspreise und klare Herkunftsangaben, damit günstiges Bio nicht auf Kosten der Landwirtinnen geht', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Write only short keywords during your 15-minute prep — reading full sentences hurts your Delivery score fast. Announce every structural transition clearly (“Genauer vorstellen möchte ich …”, “Kommen wir zu den Vor- und Nachteilen …”) and answer both partner and examiner follow-ups with concrete examples.',
          ne: '१५ मिनेटको तयारीमा मुख्य शब्द मात्र टिप्नुहोस् — पूरै वाक्य हेरेर पढे अंक घट्छ। हरेक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी तथा परीक्षक दुवैको प्रश्नमा ठोस उदाहरणसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep wisely', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes jotting 4 crisp keyword lists for Teil 1 and reserve 7 minutes for your Teil 2 debate arguments and compromise.',
            ne: 'भाग १ का ४ बुँदाको मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस र सम्झौताको तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost every section', ne: '२. स्पष्ट संकेत शब्द बोल्नुहोस्' },
            en: 'Signal each card aloud so examiners can follow your structure effortlessly without interrupting.',
            ne: 'प्रत्येक कार्डलाई स्पष्ट संकेत शब्दले जोड्नुहोस् ताकि परीक्षकले सजिलै संरचना पछ्याउन सकून्।',
          },
          {
            label: { en: '3. Give rich Q&A answers', ne: '३. प्रश्नोत्तरमा ठोस उदाहरण दिनुहोस्' },
            en: 'Open warmly (“Das ist eine sehr berechtigte Frage …”) and respond in 2–3 balanced sentences covering both sides when asked a tough examiner question.',
            ne: '“Das ist eine sehr berechtigte Frage …” बाट सुरु गरेर परीक्षकको गहिरो प्रश्नमा दुवै पाटो समेट्दै २–३ स्पष्ट वाक्यमा जवाफ दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollte der Staat eine höhere Steuer auf stark gezuckerte Getränke und Fertigprodukte einführen?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob eine höhere Steuer auf stark gezuckerte Produkte sinnvoll ist oder nicht.',
            cue: 'Meiner Überzeugung nach … / Ich stehe einer solchen Steuer skeptisch gegenüber …',
          },
          {
            head: '2. Gesundheit & Anreiz für Hersteller (Pro)',
            prompt: 'Schutz vor Diabetes und Übergewicht · Entlastung der Krankenkassen · Druck auf Konzerne, Rezepturen zuckerärmer zu machen.',
            cue: 'Prävention & Rezeptur-Anreiz',
          },
          {
            head: '3. Soziale Fairness & Eigenverantwortung (Kontra)',
            prompt: 'Belastung einkommensschwächerer Haushalte · Vorwurf der Bevormundung · Gefahr künstlicher Süßstoffe als Ersatz.',
            cue: 'Soziale Belastung & Wahlfreiheit',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Einwände Ihres Partners auf und einigen Sie sich in der letzten Minute auf ein tragfähiges Gesamtpaket.',
            cue: 'Könnten wir uns auf folgenden Mittelweg einigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Aber trifft so eine Steuer nicht wieder genau die Familien mit kleinem Einkommen am härtesten, während wohlhabende Käufer den Aufschlag kaum bemerken?',
            en: 'Wouldn’t a tax like that hit lower-income families hardest once again, while wealthier shoppers barely notice the extra cost?',
            ne: 'तर यस्तो करले फेरि कम आय भएका परिवारलाई नै सबैभन्दा धेरै मार पार्दैन र, जबकि धनी मान्छेलाई थोरै भाउ बढ्दा खासै फरक पर्दैन?',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Und was passiert, wenn die Hersteller den Zucker einfach durch billige künstliche Süßstoffe ersetzen? Dann ist doch niemandem wirklich geholfen!',
            en: 'And what happens if manufacturers simply swap sugar for cheap artificial sweeteners? Then nobody is actually better off!',
            ne: 'अनि कम्पनीहरूले चिनीको सट्टा सस्तो कृत्रिम गुलियो पदार्थ हाल्न थाले भने के हुन्छ? त्यसले त कसैलाई खासै फाइदा हुँदैन नि!',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Wäre es nicht viel sinnvoller, statt neuer Steuern einfach die Ernährungsbildung in Schulen auszubauen und die Menschen selbst entscheiden zu lassen?',
            en: 'Wouldn’t it make much more sense to expand nutrition education in schools instead of adding new taxes and let people decide for themselves?',
            ne: 'नयाँ कर थप्नुको सट्टा स्कुलमा पोषण शिक्षा बढाएर मान्छेलाई आफैँ निर्णय गर्न दिनु धेरै राम्रो हुँदैन र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt in unsere Streitfrage einsteigen. Ich spreche mich klar dafür aus, eine gestaffelte Steuer auf stark gezuckerte Getränke und extrem süße Fertigprodukte einzuführen. Die Zahlen zu Übergewicht und Typ-zwei-Diabetes steigen seit Jahren, und die gewaltigen Behandlungskosten zahlen wir alle über die Krankenkassen mit. Erfahrungen aus Ländern wie Großbritannien zeigen außerdem, dass Hersteller bei einer solchen Abgabe ihre Rezepturen rasch zuckerärmer gestalten.',
            marks: [
              ['Ich spreche mich klar dafür aus, eine gestaffelte Steuer auf stark gezuckerte Getränke und extrem süße Fertigprodukte einzuführen', 'answer'],
              ['dass Hersteller bei einer solchen Abgabe ihre Rezepturen rasch zuckerärmer gestalten', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Das Gesundheitsziel teile ich natürlich, aber eine neue Steuer sehe ich sehr kritisch. Zum einen fühlt sich das für viele Menschen nach staatlicher Bevormundung an. Vor allem aber trifft ein pauschaler Preisaufschlag wieder Haushalte mit kleinerem Budget am härtesten, während wohlhabende Käufer dreißig Cent mehr kaum spüren.',
            marks: [
              ['Das Gesundheitsziel teile ich natürlich, aber', 'clue'],
              ['trifft ein pauschaler Preisaufschlag wieder Haushalte mit kleinerem Budget am härtesten', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen absolut berechtigten Punkt an – eine reine Strafsteuer ohne Ausgleich fände ich ebenfalls ungerecht. Gerade deshalb sollten wir die Einnahmen nicht einfach behalten, sondern im Gegenzug die Mehrwertsteuer auf frisches Obst, Gemüse und Hülsenfrüchte komplett auf null senken. Außerdem ist echte Wahlfreiheit heute kaum gegeben, wenn in normalen Tomatensoßen und Joghurts riesige Mengen versteckten Zuckers stecken.',
            marks: [
              ['Da sprichst du einen absolut berechtigten Punkt an', 'clue'],
              ['im Gegenzug die Mehrwertsteuer auf frisches Obst, Gemüse und Hülsenfrüchte komplett auf null senken', 'answer'],
              ['wenn in normalen Tomatensoßen und Joghurts riesige Mengen versteckten Zuckers stecken', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Steuerfreies Gemüse klingt zwar deutlich fairer, trotzdem bleibt ein zweites Problem: Wenn die Konzerne den Zucker bloß durch billige künstliche Süßstoffe austauschen, gewöhnen sich Kinder trotzdem an extrem süßen Geschmack. Wäre verpflichtender Ernährungsunterricht in Schulen da nicht der klügere Weg?',
            marks: [
              ['durch billige künstliche Süßstoffe austauschen', 'trap'],
              ['verpflichtender Ernährungsunterricht in Schulen', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Dieser Einwand überzeugt mich vollkommen – künstliche Süßstoffe in Kinderprodukten dürfen natürlich kein Schlupfloch werden. Könnten wir uns daher auf folgendes Gesamtpaket als Kompromiss einigen: Wir führen eine moderate, nach Zuckergehalt gestaffelte Herstellerabgabe auf Limonaden und Fertiggerichte ein, koppeln sie aber fest an null Prozent Mehrwertsteuer für Obst und Gemüse, eine verpflichtende Nährwertampel auf allen Packungen, klare Regeln gegen Süßstoffe in Kinderware sowie praktischen Kochunterricht ab der Grundschule?',
            marks: [
              ['Dieser Einwand überzeugt mich vollkommen', 'clue'],
              ['Könnten wir uns daher auf folgendes Gesamtpaket als Kompromiss einigen', 'clue'],
              ['eine moderate, nach Zuckergehalt gestaffelte Herstellerabgabe auf Limonaden und Fertiggerichte', 'answer'],
              ['null Prozent Mehrwertsteuer für Obst und Gemüse, eine verpflichtende Nährwertampel auf allen Packungen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Mit diesem Gesamtpaket kann ich sehr gut leben! So werden Familien mit kleinem Geldbeutel beim gesunden Einkauf spürbar entlastet, Schlupflöcher bei Süßstoffen werden geschlossen, und Kinder lernen früh, bewusst zu kochen. Halten wir das gern als gemeinsames Ergebnis fest.',
            marks: [
              ['Mit diesem Gesamtpaket kann ich sehr gut leben', 'clue'],
              ['Halten wir das gern als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Goethe B2 awards top Interaction marks when you directly acknowledge your partner’s latest point (“Da sprichst du einen absolut berechtigten Punkt an …”, “Dieser Einwand überzeugt mich vollkommen …”) before countering and building a balanced compromise.',
          ne: 'साथीको भर्खरैको आपत्ति समातेर (“Da sprichst du einen absolut berechtigten Punkt an …”, “Dieser Einwand überzeugt mich vollkommen …”) जवाफ फर्काए र सन्तुलित सम्झौता निकाले B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Map both sides', ne: '१. दुवै पक्षको खाका बनाउनुहोस्' },
            en: 'Write down 2 solid reasons for your stance, 2 likely partner objections, and 1 combined compromise during prep.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ साझा सम्झौता टिप्नुहोस्।',
          },
          {
            label: { en: '2. Link every turn', ne: '२. हरेक पालो जोडेर बोल्नुहोस्' },
            en: 'Keep turns to 30–40 seconds, validate part of your partner’s point first, then introduce your next argument.',
            ne: 'एक पालो ३०–४० सेकेन्ड मात्र बोल्नुहोस्: पहिला साथीको कुरा बुझेको जनाउनुहोस् अनि आफ्नो अर्को तर्क राख्नुहोस्।',
          },
          {
            label: { en: '3. Land a joint solution', ne: '३. साझा निष्कर्षमा टुंग्याउनुहोस्' },
            en: 'Around minute 4, invite agreement with “Könnten wir uns daher auf folgendes Gesamtpaket als Kompromiss einigen …” so you finish cleanly together.',
            ne: 'चौथो मिनेटतिर “Könnten wir uns daher auf folgendes Gesamtpaket als Kompromiss einigen …” भनेर दुवै जनाको स्पष्ट सहमतिमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_07
