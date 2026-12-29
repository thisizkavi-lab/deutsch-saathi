// Goethe-Zertifikat A2 — Full Official-Length Examination (Übungssatz 10)
// Theme: Essen & Gastronomie (Bakery order, café table booking, cooking workshop, university canteen menu, farmers market ads)
// 100% original Goethe-calibrated A2 German (post-1996 Duden ß/ss): 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_10 = {
  id: 'a2-10',
  level: 'a2',
  title: 'Übungssatz 10 · Essen & Gastronomie',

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
          prompt: 'Wann gibt es in der Bäckerei heute wieder frische Brezeln?',
          options: [
            { key: 'a', label: 'a', text: 'Um 10 Uhr.' },
            { key: 'b', label: 'b', text: 'Um 11 Uhr 30.' },
            { key: 'c', label: 'c', text: 'Erst morgen früh.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Seibert (Bäckerei Mühlenkorn)',
                gender: 'female',
                de: 'Guten Tag, Herr Pohl! Hier spricht Frau Seibert von der Bäckerei Mühlenkorn. Ich rufe wegen Ihrer bestellten Erdbeertorte für morgen am Samstag an.',
                marks: [
                  ['bestellten Erdbeertorte', 'clue'],
                ],
              },
              {
                speaker: 'Frau Seibert (Bäckerei Mühlenkorn)',
                gender: 'female',
                de: 'Unser Laden öffnet zwar schon um 7 Uhr, und eigentlich wollten Sie die Torte um 10 Uhr abholen. Leider muss unser großer Backofen morgen früh repariert werden. Deshalb ist Ihre Torte erst ab 12 Uhr 30 fertig – dann steht sie gekühlt für Sie bereit!',
                marks: [
                  ['öffnet zwar schon um 7 Uhr', 'trap'],
                  ['wollten Sie die Torte um 10 Uhr abholen', 'trap'],
                  ['erst ab 12 Uhr 30 fertig', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Ab wann kann Herr Pohl seine Erdbeertorte am Samstag abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ab 7 Uhr.' },
                  { key: 'b', label: 'b', text: 'Ab 12 Uhr 30.' },
                  { key: 'c', label: 'c', text: 'Ab 10 Uhr.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zeitverschiebungs-Falle (alt vs. neu)',
                  en: 'Rescheduled pickup-time trap',
                  ne: 'पुरानो समय सरेर नयाँ बनेको जाल',
                },
                evidence: 'Deshalb ist Ihre Torte erst ab 12 Uhr 30 fertig – dann steht sie gekühlt für Sie bereit!',
                explain: {
                  en: 'The bakery opens at 7:00 and the original pickup was 10:00, but because of an oven repair the cake will only be ready from 12:30 (b).',
                  ne: 'बेकरी ७ बजे खुल्छ र पहिले १० बजे लैजाने कुरा थियो, तर ओभन मर्मत गर्नुपरेकाले केक १२:३० बजेपछि मात्र तयार हुन्छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Brenner (Café Zimtblüte)',
                gender: 'male',
                de: 'Hallo Frau Weber, hier ist Herr Brenner vom Café Zimtblüte. Vielen Dank für Ihre Reservierung für sechs Personen am Freitagabend um 19 Uhr.',
                marks: [
                  ['Reservierung für sechs Personen', 'clue'],
                ],
              },
              {
                speaker: 'Herr Brenner (Café Zimtblüte)',
                gender: 'male',
                de: 'Sie haben sich ja einen Tisch draußen auf der Terrasse gewünscht, aber für Freitagabend ist leider Regen gemeldet. Drinnen direkt am Fenster ist schon alles besetzt. Wir haben deshalb unseren schönen großen Tisch im Wintergarten für Sie reserviert.',
                marks: [
                  ['draußen auf der Terrasse gewünscht', 'trap'],
                  ['direkt am Fenster ist schon alles besetzt', 'trap'],
                  ['unseren schönen großen Tisch im Wintergarten für Sie reserviert', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wo hat Herr Brenner den Tisch für Frau Weber reserviert?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf der Terrasse.' },
                  { key: 'b', label: 'b', text: 'Direkt am Fenster.' },
                  { key: 'c', label: 'c', text: 'Im Wintergarten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Wunsch-vs.-Lösung-Falle (3 Plätze genannt)',
                  en: 'Requested spot vs. final table trap',
                  ne: 'मागेको ठाउँ र अन्तिम टेबुलको जाल',
                },
                evidence: 'Wir haben deshalb unseren schönen großen Tisch im Wintergarten für Sie reserviert.',
                explain: {
                  en: 'Rain is forecast for the terrace, and the window seats are already full. Herr Brenner booked the big table in the conservatory ("Wintergarten") (c).',
                  ne: 'टेरेसमा पानी पर्ने सम्भावना छ र झ्यालछेउको सबै सिट भरिभराउ छ। त्यसैले विन्टरगार्टनको ठूलो टेबुल बुक गरिएको छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Durchsage im Supermarkt',
                gender: 'female',
                de: 'Liebe Kundinnen und Kunden, willkommen im Frischmarkt Nord! Schauen Sie heute unbedingt an unserer Obstabteilung direkt am Eingang vorbei.',
                marks: [
                  ['Obstabteilung direkt am Eingang', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage im Supermarkt',
                gender: 'female',
                de: 'Normalerweise kostet ein Kilo unserer regionalen Äpfel drei Euro zwanzig, aber heute zahlen Sie nur zwei Euro vierzig! Frische Erdbeeren bekommen Sie direkt daneben für vier Euro fünfzig pro Schale.',
                marks: [
                  ['Normalerweise kostet ein Kilo unserer regionalen Äpfel drei Euro zwanzig', 'trap'],
                  ['aber heute zahlen Sie nur zwei Euro vierzig!', 'answer'],
                  ['Erdbeeren bekommen Sie direkt daneben für vier Euro fünfzig', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Wie viel kostet heute ein Kilo Äpfel im Supermarkt?',
                options: [
                  { key: 'a', label: 'a', text: '2,40 Euro.' },
                  { key: 'b', label: 'b', text: '3,20 Euro.' },
                  { key: 'c', label: 'c', text: '4,50 Euro.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Normalpreis- & Fremdprodukt-Falle',
                  en: 'Regular price & other-fruit trap',
                  ne: 'सामान्य भाउ र अर्को फलफूलको मूल्यको जाल',
                },
                evidence: 'Normalerweise kostet ein Kilo unserer regionalen Äpfel drei Euro zwanzig, aber heute zahlen Sie nur zwei Euro vierzig!',
                explain: {
                  en: '3.20 euros is the regular price ("Normalerweise") and 4.50 euros is for strawberries. Today one kilo of apples costs only 2.40 euros (a).',
                  ne: '३.२० युरो सधैँको भाउ हो र ४.५० युरो स्ट्रबेरीको मूल्य हो। आज एक किलो स्याउको मूल्य २.४० युरो मात्र छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Radio-Moderator',
                gender: 'male',
                de: 'Und jetzt noch ein wichtiger Tipp für alle Fans von frischem Gemüse, Käse und Bauernbrot: Morgen am Samstag ist wieder unser großer Wochenmarkt auf dem Münsterplatz.',
                marks: [
                  ['Wochenmarkt auf dem Münsterplatz', 'clue'],
                ],
              },
              {
                speaker: 'Radio-Moderator',
                gender: 'male',
                de: 'Viele Hörer haben gefragt, ob der Markt wegen des kleinen Stadtlaufs ausfällt oder zum Bahnhofsplatz umzieht. Keine Sorge: Er findet wie immer am Münsterplatz statt! Nur eine Änderung gibt es: Die Stände öffnen morgen nicht um 8 Uhr, sondern erst um 10 Uhr und bleiben dafür bis 16 Uhr offen.',
                marks: [
                  ['wegen des kleinen Stadtlaufs ausfällt oder zum Bahnhofsplatz umzieht', 'trap'],
                  ['findet wie immer am Münsterplatz statt!', 'clue'],
                  ['öffnen morgen nicht um 8 Uhr, sondern erst um 10 Uhr', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was ist morgen beim Wochenmarkt anders als sonst?',
                options: [
                  { key: 'a', label: 'a', text: 'Der Markt zieht zum Bahnhofsplatz um.' },
                  { key: 'b', label: 'b', text: 'Der Markt fällt wegen des Stadtlaufs aus.' },
                  { key: 'c', label: 'c', text: 'Die Stände öffnen erst um 10 Uhr.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gerücht-vs.-Fakt-Falle („Keine Sorge“)',
                  en: 'Rumor denial & time-change trap',
                  ne: 'हल्ला खण्डन र समय परिवर्तनको जाल',
                },
                evidence: 'Die Stände öffnen morgen nicht um 8 Uhr, sondern erst um 10 Uhr und bleiben dafür bis 16 Uhr offen.',
                explain: {
                  en: 'The market is neither cancelled nor moved to the station square. The only change is the opening time: stalls open at 10:00 instead of 8:00 (c).',
                  ne: 'बजार न रद्द हुन्छ न स्टेसन चोकमा सर्छ। एउटै फरक समय हो: भोलि स्टलहरू बिहान ८ बजे होइन, १० बजे मात्र खुल्छन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Marco Keller (Kochstudio Kochlöffel)',
                gender: 'male',
                de: 'Hallo Frau Shrestha, hier ist Marco Keller vom Kochstudio Kochlöffel. Ich freue mich, dass Sie morgen Abend bei unserem vegetarischen Pasta-Workshop dabei sind!',
                marks: [
                  ['vegetarischen Pasta-Workshop', 'clue'],
                ],
              },
              {
                speaker: 'Marco Keller (Kochstudio Kochlöffel)',
                gender: 'male',
                de: 'Messer, Töpfe und Pfannen haben wir alle hier in der Küche, und frisches Gemüse sowie Kräuter kaufe ich morgen früh direkt auf dem Markt ein. Bitte bringen Sie nur eine eigene Schürze und zwei kleine Dosen mit, damit Sie die restliche Soße mit nach Hause nehmen können.',
                marks: [
                  ['Messer, Töpfe und Pfannen haben wir alle hier', 'trap'],
                  ['frisches Gemüse sowie Kräuter kaufe ich morgen früh direkt auf dem Markt ein', 'trap'],
                  ['nur eine eigene Schürze und zwei kleine Dosen mit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Was soll Frau Shrestha morgen zum Kochworkshop mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Frisches Gemüse und Kräuter.' },
                  { key: 'b', label: 'b', text: 'Eine Schürze und zwei kleine Dosen.' },
                  { key: 'c', label: 'c', text: 'Eigene Messer und einen Topf.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Bereitgestellt-vs.-Mitbringen-Falle',
                  en: 'Provided items vs. bring-yourself trap',
                  ne: 'उतै पाइने सामान र घरबाट लानुपर्ने सामानको जाल',
                },
                evidence: 'Bitte bringen Sie nur eine eigene Schürze und zwei kleine Dosen mit, damit Sie die restliche Soße mit nach Hause nehmen können.',
                explain: {
                  en: 'Knives and pots are already in the studio, and Marco buys the vegetables and herbs himself. She only needs to bring an apron and two small containers (b).',
                  ne: 'चक्कु र भाँडाकुँडा स्टुडियोमै छन् अनि तरकारी र मसला मार्को आफैँ किन्छन्। लक्ष्मीले एप्रोन र दुईटा सानो डब्बा मात्र लैजानुपर्छ (b)।',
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
          'Sie hören ein Gespräch zwischen Lakshmi und ihrem Kursfreund Moritz über den internationalen Kochabend am Samstag. Sie hören den Text einmal. Wer bringt welches Essen oder Getränk mit? Wählen Sie für die Aufgaben 6 bis 10 die passende Lösung: a bis g (a: Frisches Brot aus der Bäckerei, b: Eine große Schüssel Obstsalat, c: Kalte Getränke und Saft, d: Nepalesische Gemüsetaschen, e: Selbst gebackenen Apfelkuchen, f: Warme Tomatensuppe, g: Nudelsalat mit Käse). Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Lakshmi',
          options: [
            { key: 'a', label: 'a', text: 'Frisches Brot aus der Bäckerei' },
            { key: 'b', label: 'b', text: 'Eine große Schüssel Obstsalat' },
            { key: 'c', label: 'c', text: 'Kalte Getränke und Saft' },
            { key: 'd', label: 'd', text: 'Nepalesische Gemüsetaschen' },
            { key: 'e', label: 'e', text: 'Selbst gebackenen Apfelkuchen' },
            { key: 'f', label: 'f', text: 'Warme Tomatensuppe' },
            { key: 'g', label: 'g', text: 'Nudelsalat mit Käse' },
          ],
          answer: 'd',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Hi Lakshmi! Am Samstag machen wir ja unseren internationalen Kochabend vom Deutschkurs. Du bringst doch deine leckeren nepalesischen Gemüsetaschen mit, oder?',
                marks: [
                  ['nepalesischen Gemüsetaschen', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Klar, ich mache am Samstagvormittag eine riesige Portion Gemüsetaschen! Und was bringst du mit, Moritz?',
                marks: [
                  ['was bringst du mit, Moritz?', 'clue'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Ich wollte eigentlich kalte Getränke und Apfelsaft besorgen, aber unsere Lehrerin hat gestern schon alle Getränke gekauft. Deshalb koche ich jetzt eine große Portion warme Tomatensuppe!',
                marks: [
                  ['kalte Getränke und Apfelsaft besorgen', 'trap'],
                  ['koche ich jetzt eine große Portion warme Tomatensuppe!', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh, warme Suppe passt super! Weißt du schon, was Sofia macht? Backt sie wieder ihren berühmten Apfelkuchen?',
                marks: [
                  ['was Sofia macht', 'clue'],
                  ['ihren berühmten Apfelkuchen', 'trap'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Diesmal leider nicht, weil ihr Backofen zu Hause kaputt ist. Sie schneidet stattdessen eine große Schüssel Obstsalat mit Äpfeln, Trauben und Orangen.',
                marks: [
                  ['ihr Backofen zu Hause kaputt ist', 'trap'],
                  ['schneidet stattdessen eine große Schüssel Obstsalat', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Auch toll! Und Kemal? Er hat letzte Woche im Kurs gefragt, ob er einfach frisches Brot aus der Bäckerei holen soll.',
                marks: [
                  ['Und Kemal?', 'clue'],
                  ['frisches Brot aus der Bäckerei holen soll', 'trap'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Nee, er hat mir heute früh geschrieben: Er bereitet lieber seinen Nudelsalat mit Käse zu, den alle so gern mögen.',
                marks: [
                  ['bereitet lieber seinen Nudelsalat mit Käse zu', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Gut, aber Brot zur Suppe brauchen wir trotzdem noch! Kann Hanna das übernehmen? Sie wohnt doch direkt neben der Bäckerei Mühlenkorn.',
                marks: [
                  ['Kann Hanna das übernehmen?', 'clue'],
                  ['neben der Bäckerei Mühlenkorn', 'clue'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Ja, genau! Hanna hat schon zugesagt, dass sie am Samstagmorgen ganz frisches Brot aus der Bäckerei mitbringt. Und Lukas wollte unbedingt etwas Süßes machen – weil Sofia keinen Kuchen backen kann, backt Lukas jetzt einfach seinen eigenen Apfelkuchen!',
                marks: [
                  ['dass sie am Samstagmorgen ganz frisches Brot aus der Bäckerei mitbringt', 'answer'],
                  ['backt Lukas jetzt einfach seinen eigenen Apfelkuchen!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Moritz',
                options: [
                  { key: 'a', label: 'a', text: 'Frisches Brot aus der Bäckerei' },
                  { key: 'b', label: 'b', text: 'Eine große Schüssel Obstsalat' },
                  { key: 'c', label: 'c', text: 'Kalte Getränke und Saft' },
                  { key: 'd', label: 'd', text: 'Nepalesische Gemüsetaschen' },
                  { key: 'e', label: 'e', text: 'Selbst gebackenen Apfelkuchen' },
                  { key: 'f', label: 'f', text: 'Warme Tomatensuppe' },
                  { key: 'g', label: 'g', text: 'Nudelsalat mit Käse' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Erledigter Plan („wollte eigentlich ... deshalb“)',
                  en: 'Already-handled plan ("wanted to ... so now")',
                  ne: 'अर्कैले गरिसकेको काम र नयाँ योजनाको जाल',
                },
                evidence: 'Deshalb koche ich jetzt eine große Portion warme Tomatensuppe!',
                explain: {
                  en: 'Moritz originally wanted to bring cold drinks (c), but their teacher already bought them. So he cooks warm tomato soup instead (f).',
                  ne: 'मोरित्जले पहिले कोल्ड ड्रिङ्क्स र जुस (c) ल्याउने सोचेका थिए, तर टिचरले किनिसकिन्। त्यसैले उनी तातो गोलभेँडाको सुप (f) बनाउँछन्।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Sofia',
                options: [
                  { key: 'a', label: 'a', text: 'Frisches Brot aus der Bäckerei' },
                  { key: 'b', label: 'b', text: 'Eine große Schüssel Obstsalat' },
                  { key: 'c', label: 'c', text: 'Kalte Getränke und Saft' },
                  { key: 'd', label: 'd', text: 'Nepalesische Gemüsetaschen' },
                  { key: 'e', label: 'e', text: 'Selbst gebackenen Apfelkuchen' },
                  { key: 'f', label: 'f', text: 'Warme Tomatensuppe' },
                  { key: 'g', label: 'g', text: 'Nudelsalat mit Käse' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gewohnheits-Falle („wieder ihren Apfelkuchen“)',
                  en: 'Usual dish vs. broken-oven trap',
                  ne: 'सधैँ बनाउने परिकार र ओभन बिग्रेको जाल',
                },
                evidence: 'Sie schneidet stattdessen eine große Schüssel Obstsalat mit Äpfeln, Trauben und Orangen.',
                explain: {
                  en: 'Sofia cannot bake her usual apple cake (e) because her oven is broken, so she brings a big bowl of fruit salad (b).',
                  ne: 'घरको ओभन बिग्रेकाले सोफियाले सधैँको स्याउको केक (e) बनाउन सक्दिनन्। त्यसको सट्टा ठूलो कचौरा फलफूल सलाद (b) ल्याउँछिन्।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Kemal',
                options: [
                  { key: 'a', label: 'a', text: 'Frisches Brot aus der Bäckerei' },
                  { key: 'b', label: 'b', text: 'Eine große Schüssel Obstsalat' },
                  { key: 'c', label: 'c', text: 'Kalte Getränke und Saft' },
                  { key: 'd', label: 'd', text: 'Nepalesische Gemüsetaschen' },
                  { key: 'e', label: 'e', text: 'Selbst gebackenen Apfelkuchen' },
                  { key: 'f', label: 'f', text: 'Warme Tomatensuppe' },
                  { key: 'g', label: 'g', text: 'Nudelsalat mit Käse' },
                ],
                answer: 'g',
                trapTag: {
                  de: 'Idee-Korrektur („letzte Woche ... heute früh“)',
                  en: 'Old idea vs. morning message trap',
                  ne: 'अघिल्लो हप्ताको सोच र आजको मेसेजको जाल',
                },
                evidence: 'Er bereitet lieber seinen Nudelsalat mit Käse zu, den alle so gern mögen.',
                explain: {
                  en: 'Last week Kemal asked about buying bread (a), but this morning he texted that he prefers making his pasta salad with cheese (g).',
                  ne: 'अघिल्लो हप्ता केमालले पाउरोटी (a) ल्याउने कुरा गरेका थिए, तर आज बिहान चीज हालेको पास्ता सलाद (g) बनाउने मेसेज पठाए।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Hanna',
                options: [
                  { key: 'a', label: 'a', text: 'Frisches Brot aus der Bäckerei' },
                  { key: 'b', label: 'b', text: 'Eine große Schüssel Obstsalat' },
                  { key: 'c', label: 'c', text: 'Kalte Getränke und Saft' },
                  { key: 'd', label: 'd', text: 'Nepalesische Gemüsetaschen' },
                  { key: 'e', label: 'e', text: 'Selbst gebackenen Apfelkuchen' },
                  { key: 'f', label: 'f', text: 'Warme Tomatensuppe' },
                  { key: 'g', label: 'g', text: 'Nudelsalat mit Käse' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Personen-Tausch (Kemal → Hanna)',
                  en: 'Task handed from Kemal to Hanna',
                  ne: 'अर्को मान्छेले जिम्मा लिएको काम',
                },
                evidence: 'Hanna hat schon zugesagt, dass sie am Samstagmorgen ganz frisches Brot aus der Bäckerei mitbringt.',
                explain: {
                  en: 'Because Hanna lives right next to the bakery, she agreed to bring fresh bread from the bakery (a).',
                  ne: 'हाना बेकरीकै छेउमा बस्ने भएकाले शनिबार बिहान बेकरीबाट ताजा पाउरोटी (a) ल्याउने पक्का गरेकी छिन्।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Lukas',
                options: [
                  { key: 'a', label: 'a', text: 'Frisches Brot aus der Bäckerei' },
                  { key: 'b', label: 'b', text: 'Eine große Schüssel Obstsalat' },
                  { key: 'c', label: 'c', text: 'Kalte Getränke und Saft' },
                  { key: 'd', label: 'd', text: 'Nepalesische Gemüsetaschen' },
                  { key: 'e', label: 'e', text: 'Selbst gebackenen Apfelkuchen' },
                  { key: 'f', label: 'f', text: 'Warme Tomatensuppe' },
                  { key: 'g', label: 'g', text: 'Nudelsalat mit Käse' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Schluss-Tausch (Sofia → Lukas)',
                  en: 'Final-line swap (Sofia’s cake → Lukas)',
                  ne: 'अन्तिम वाक्यमा साटिएको काम (सोफियाको केक → लुकास)',
                },
                evidence: 'weil Sofia keinen Kuchen backen kann, backt Lukas jetzt einfach seinen eigenen Apfelkuchen!',
                explain: {
                  en: 'In the final sentence, Moritz confirms Lukas steps in for Sofia and bakes his own apple cake (e).',
                  ne: 'अन्तिम वाक्यमा मोरित्ज भन्छन् कि सोफियाले नसक्ने भएकाले लुकासले आफैँ स्याउको केक (e) बनाएर ल्याउँछन्।',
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
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Guten Morgen! Ich hätte gern vier Käsebrötchen zum Mitnehmen, bitte.',
                marks: [
                  ['vier Käsebrötchen', 'trap'],
                ],
              },
              {
                speaker: 'Verkäuferin',
                gender: 'female',
                de: 'Guten Morgen! Oh, Käsebrötchen sind leider gerade alle weg. Möchten Sie vielleicht vier Kürbiskernbrötchen? Die sind heute im Angebot.',
                marks: [
                  ['Käsebrötchen sind leider gerade alle weg', 'clue'],
                  ['vier Kürbiskernbrötchen', 'trap'],
                ],
              },
              {
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Hm, meine Kinder essen leider gar keine Körner auf dem Brot. Haben Sie noch etwas anderes frisch aus dem Ofen?',
                marks: [
                  ['gar keine Körner', 'clue'],
                ],
              },
              {
                speaker: 'Verkäuferin',
                gender: 'female',
                de: 'Ja, schauen Sie mal hier: Unsere Laugenbrezeln sind noch ganz warm!',
                marks: [
                  ['Unsere Laugenbrezeln sind noch ganz warm!', 'clue'],
                ],
              },
              {
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Perfekt, dann nehme ich vier Brezeln, bitte!',
                marks: [
                  ['dann nehme ich vier Brezeln, bitte!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was kauft der Kunde in der Bäckerei?',
                options: [
                  { key: 'a', label: 'a', text: 'Vier Brezeln.' },
                  { key: 'b', label: 'b', text: 'Vier Käsebrötchen.' },
                  { key: 'c', label: 'c', text: 'Vier Kürbiskernbrötchen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausverkauft- & Alternativen-Falle',
                  en: 'Sold-out & third-option trap',
                  ne: 'सकिएको सामान र तेस्रो विकल्पको जाल',
                },
                evidence: 'Perfekt, dann nehme ich vier Brezeln, bitte!',
                explain: {
                  en: 'Cheese rolls are sold out and his kids dislike seeds on pumpkin-seed rolls. He ends up buying four warm pretzels (a).',
                  ne: 'चीज ब्रोट्सेन सकिसक्यो र केटाकेटीलाई फर्सीको बियाँ भएको ब्रोट्सेन मन पर्दैन। अन्त्यमा उनले चारवटा तातो ब्रेट्सेल किन्छन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Kellner',
                gender: 'male',
                de: 'Hallo, was darf ich Ihnen heute bringen? Eine heiße Schokolade oder einen Cappuccino?',
                marks: [
                  ['Eine heiße Schokolade', 'trap'],
                ],
              },
              {
                speaker: 'Nadia',
                gender: 'female',
                de: 'Für eine heiße Schokolade ist es heute in der Sonne viel zu warm. Ich hätte lieber etwas Kaltes.',
                marks: [
                  ['viel zu warm', 'clue'],
                ],
              },
              {
                speaker: 'Kellner',
                gender: 'male',
                de: 'Sehr gern! Unser Eiskaffee mit Vanilleeis und Sahne ist heute sehr beliebt.',
                marks: [
                  ['Unser Eiskaffee mit Vanilleeis und Sahne', 'trap'],
                ],
              },
              {
                speaker: 'Nadia',
                gender: 'female',
                de: 'Klingt lecker, aber ich vertrage leider keine Milch und keine Sahne. Haben Sie auch etwas Fruchtiges?',
                marks: [
                  ['vertrage leider keine Milch und keine Sahne', 'clue'],
                ],
              },
              {
                speaker: 'Kellner',
                gender: 'male',
                de: 'Natürlich, wir machen jeden Morgen frische Zitronenlimonade mit Minze – ganz ohne Milch.',
                marks: [
                  ['frische Zitronenlimonade mit Minze', 'clue'],
                ],
              },
              {
                speaker: 'Nadia',
                gender: 'female',
                de: 'Oh super, ein großes Glas Zitronenlimonade bitte!',
                marks: [
                  ['ein großes Glas Zitronenlimonade bitte!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was bestellt die Frau im Café?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine heiße Schokolade.' },
                  { key: 'b', label: 'b', text: 'Einen Eiskaffee.' },
                  { key: 'c', label: 'c', text: 'Eine Zitronenlimonade.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ablehnungs-Kette im Café',
                  en: 'Two rejections before final order',
                  ne: 'दुईवटा विकल्प छाडेर अन्तिम अर्डरको जाल',
                },
                evidence: 'Oh super, ein großes Glas Zitronenlimonade bitte!',
                explain: {
                  en: 'Hot chocolate is too warm for today, and iced coffee has milk and cream which she cannot have. She orders a large lemon lemonade (c).',
                  ne: 'आज घाम चर्को भएकाले तातो चकलेट चाहिँदैन र दूध–क्रिम नपच्ने भएकाले आइसकफी मिल्दैन। अन्त्यमा उनले कागतीको लेमोनेड अर्डर गर्छिन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Jana',
                gender: 'female',
                de: 'Schau mal, Tarik, hier ist der Speiseplan für heute in der Mensa! Bei Ausgabe eins gibt es Hähnchen-Curry mit Reis – nimmst du das?',
                marks: [
                  ['Hähnchen-Curry mit Reis', 'trap'],
                ],
              },
              {
                speaker: 'Tarik',
                gender: 'male',
                de: 'Nee, ich hatte gestern Abend schon Fleisch. Ich nehme heute lieber die vegetarische Spinatlasagne bei Ausgabe drei!',
                marks: [
                  ['gestern Abend schon Fleisch', 'clue'],
                  ['Spinatlasagne bei Ausgabe drei', 'trap'],
                ],
              },
              {
                speaker: 'Jana',
                gender: 'female',
                de: 'Warte mal, schau auf den roten Zettel da vorne an der Theke: „Spinatlasagne leider ausverkauft!“',
                marks: [
                  ['Spinatlasagne leider ausverkauft!', 'clue'],
                ],
              },
              {
                speaker: 'Tarik',
                gender: 'male',
                de: 'Ach schade! Was steht denn bei Ausgabe zwei? Ah, Linseneintopf mit frischem Brötchen! Das ist auch ohne Fleisch – dann nehme ich heute den Linseneintopf.',
                marks: [
                  ['dann nehme ich heute den Linseneintopf.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was isst Tarik heute in der Mensa?',
                options: [
                  { key: 'a', label: 'a', text: 'Hähnchen-Curry.' },
                  { key: 'b', label: 'b', text: 'Linseneintopf mit Brötchen.' },
                  { key: 'c', label: 'c', text: 'Spinatlasagne.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Mensa-Ausverkauft-Falle',
                  en: 'Canteen sold-out dish trap',
                  ne: 'क्यान्टिनमा खाना सकिएको जाल',
                },
                evidence: 'Ah, Linseneintopf mit frischem Brötchen! Das ist auch ohne Fleisch – dann nehme ich heute den Linseneintopf.',
                explain: {
                  en: 'Tarik skips chicken curry because he had meat yesterday, and spinach lasagna is sold out. He picks the lentil stew with a roll (b).',
                  ne: 'हिजो मासु खाएकाले तारिकले चिकन करी खाँदैनन् र पालुङ्गो लजानिया सकिसकेको छ। त्यसैले उनले दालको स्ट्यु र ब्रोट्सेन रोज्छन् (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Frau Yilmaz',
                gender: 'female',
                de: 'Guten Tag! Ich möchte gern für Sonntag einen Tisch für vier Personen zum Mittagessen reservieren – am liebsten um 12 Uhr 30.',
                marks: [
                  ['am liebsten um 12 Uhr 30.', 'trap'],
                ],
              },
              {
                speaker: 'Mitarbeiter',
                gender: 'male',
                de: 'Einen Moment bitte, ich schaue ins Buch … Tut mir leid, zwischen 12 und 13 Uhr 30 ist leider alles komplett ausgebucht. Hätten Sie schon um 11 Uhr 30 Zeit?',
                marks: [
                  ['alles komplett ausgebucht', 'clue'],
                  ['schon um 11 Uhr 30 Zeit?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Yilmaz',
                gender: 'female',
                de: 'Oh, das ist leider zu früh, weil der Zug meiner Eltern erst um 12 Uhr 15 am Bahnhof ankommt. Gibt es etwas später noch einen freien Tisch?',
                marks: [
                  ['das ist leider zu früh', 'clue'],
                ],
              },
              {
                speaker: 'Mitarbeiter',
                gender: 'male',
                de: 'Ja! Genau um 13 Uhr 45 wird ein schöner Vierertisch im ruhigen Bereich frei. Passt das für Sie?',
                marks: [
                  ['Genau um 13 Uhr 45 wird ein schöner Vierertisch', 'answer'],
                ],
              },
              {
                speaker: 'Frau Yilmaz',
                gender: 'female',
                de: 'Wunderbar, 13 Uhr 45 passt perfekt! Auf den Namen Yilmaz, bitte.',
                marks: [
                  ['13 Uhr 45 passt perfekt!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Für wie viel Uhr reserviert Frau Yilmaz den Tisch am Sonntag?',
                options: [
                  { key: 'a', label: 'a', text: 'Für 13 Uhr 45.' },
                  { key: 'b', label: 'b', text: 'Für 12 Uhr 30.' },
                  { key: 'c', label: 'c', text: 'Für 11 Uhr 30.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Uhrzeiten-Verhandlung (3 Zeiten)',
                  en: 'Three-clock-times booking negotiation',
                  ne: 'तीनवटा समयबीच अन्तिम छनोटको जाल',
                },
                evidence: 'Wunderbar, 13 Uhr 45 passt perfekt! Auf den Namen Yilmaz, bitte.',
                explain: {
                  en: '12:30 is fully booked and 11:30 is too early for her parents’ train. They finalize the booking for 13:45 (a).',
                  ne: '१२:३० बजे सबै टेबुल बुक भइसके र आमाबुवाको रेल ढिलो आउने भएकाले ११:३० धेरै चाँडो हुन्छ। अन्त्यमा १३:४५ बजे पक्का हुन्छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Markthändler',
                gender: 'male',
                de: 'So, zwei Kilo Kartoffeln und ein Bund Möhren – das macht zusammen genau sechs Euro fünfzig, bitte.',
                marks: [
                  ['sechs Euro fünfzig', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Danke! Kann ich hier am Stand mit meiner Bankkarte zahlen?',
                marks: [
                  ['mit meiner Bankkarte zahlen?', 'trap'],
                ],
              },
              {
                speaker: 'Markthändler',
                gender: 'male',
                de: 'Ach, tut mir leid! Unser Kartenleser hat heute Morgen leider keinen Empfang, der funktioniert gerade nicht.',
                marks: [
                  ['funktioniert gerade nicht.', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Kein Problem! Geht es vielleicht mit einer Handy-App? Oh – oder nein, warten Sie, ich habe hier doch noch einen Zehn-Euro-Schein im Geldbeutel!',
                marks: [
                  ['mit einer Handy-App?', 'trap'],
                  ['noch einen Zehn-Euro-Schein im Geldbeutel!', 'answer'],
                ],
              },
              {
                speaker: 'Markthändler',
                gender: 'male',
                de: 'Super, Handy-Zahlung bieten wir nämlich auch nicht an. Zehn Euro bar – und hier sind drei Euro fünfzig zurück. Schönen Tag noch!',
                marks: [
                  ['Handy-Zahlung bieten wir nämlich auch nicht an.', 'trap'],
                  ['Zehn Euro bar', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wie bezahlt Lakshmi auf dem Bauernmarkt?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit der Bankkarte.' },
                  { key: 'b', label: 'b', text: 'Mit dem Handy.' },
                  { key: 'c', label: 'c', text: 'Mit Bargeld.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zahlungsart-Falle (Karte & Handy gehen nicht)',
                  en: 'Payment-method failure trap',
                  ne: 'कार्ड र मोबाइल नचलेर नगद तिर्ने जाल',
                },
                evidence: 'Zehn Euro bar – und hier sind drei Euro fünfzig zurück.',
                explain: {
                  en: 'The card reader has no signal and the stall does not accept mobile app payments. Lakshmi pays in cash ("bar") with a 10-euro bill (c).',
                  ne: 'कार्ड मेसिनमा सिग्नल छैन र मोबाइल एपबाट तिर्न पनि मिल्दैन। लक्ष्मीले १० युरोको नोट दिएर नगद ("bar") तिर्छिन् (c)।',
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
          'Sie hören ein Radiointerview mit Katrin Lindholm über ihre Kochschule „Kunterbunt“. Sie hören den Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 20 richtig oder falsch sind. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Katrin Lindholm leitet die Kochschule „Kunterbunt“ seit vier Jahren.',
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
                de: 'Herzlich willkommen bei Radio Breisgau! Heute sprechen wir über gutes Essen und das gemeinsame Kochen. Bei mir im Studio ist Katrin Lindholm, die seit vier Jahren die Kochschule „Kunterbunt“ mitten in der Stadt leitet. Frau Lindholm, eine Frage gleich am Anfang: Muss man für Ihre Workshops schon richtig gut kochen können?',
                marks: [
                  ['seit vier Jahren die Kochschule „Kunterbunt“', 'clue'],
                  ['schon richtig gut kochen können?', 'trap'],
                ],
              },
              {
                speaker: 'Katrin Lindholm',
                gender: 'female',
                de: 'Hallo zusammen! Nein, überhaupt nicht! Zu uns kommen sogar viele komplette Anfänger, die zu Hause bisher nur Nudeln oder ein Spiegelei gekocht haben. Wir erklären jeden Schritt ganz ruhig, vom richtigen Gemüseschneiden bis zur fertigen Soße.',
                marks: [
                  ['Nein, überhaupt nicht!', 'answer'],
                  ['sogar viele komplette Anfänger', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Das nimmt sicher vielen die Angst! Und wie läuft die Vorbereitung ab? Müssen die Teilnehmer vorher selbst Gemüse oder Gewürze einkaufen?',
                marks: [
                  ['vorher selbst Gemüse oder Gewürze einkaufen?', 'trap'],
                ],
              },
              {
                speaker: 'Katrin Lindholm',
                gender: 'female',
                de: 'Nein, darum kümmern wir uns komplett! Alle frischen Zutaten – also Gemüse, Kräuter, Mehl und Gewürze von regionalen Bauernhöfen – kaufen wir morgens ein und stellen sie in der Küche bereit. Die Gäste brauchen also keine eigenen Lebensmittel mitzubringen.',
                marks: [
                  ['kaufen wir morgens ein und stellen sie in der Küche bereit.', 'clue'],
                  ['Die Gäste brauchen also keine eigenen Lebensmittel mitzubringen.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Klingt toll! Und wenn nach zwei Stunden alle Töpfe und Pfannen fertig sind – packt dann jeder sein Essen ein und geht nach Hause?',
                marks: [
                  ['packt dann jeder sein Essen ein und geht nach Hause?', 'trap'],
                ],
              },
              {
                speaker: 'Katrin Lindholm',
                gender: 'female',
                de: 'Oh nein, das wäre ja viel zu schade! Nach dem Kochen decken wir gemeinsam unseren großen Holztisch in der Mitte des Raumes und essen alle zusammen in gemütlicher Runde. Oft sitzen wir noch eine ganze Stunde bei Wasser, Tee und guten Gesprächen.',
                marks: [
                  ['decken wir gemeinsam unseren großen Holztisch', 'clue'],
                  ['essen alle zusammen in gemütlicher Runde.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wann finden Ihre Workshops statt? Wahrscheinlich nur abends unter der Woche nach der Arbeit, oder?',
                marks: [
                  ['nur abends unter der Woche', 'trap'],
                ],
              },
              {
                speaker: 'Katrin Lindholm',
                gender: 'female',
                de: 'Von Dienstag bis Freitag bieten wir tatsächlich Abendkurse ab 18 Uhr 30 an. Aber wir haben nicht nur Termine unter der Woche: Am Samstagvormittag gibt es bei uns Familienkurse für Eltern mit Kindern, und am Samstagnachmittag läuft immer ein beliebter Brot- und Kuchen-Backkurs.',
                marks: [
                  ['nicht nur Termine unter der Woche', 'answer'],
                  ['Am Samstagvormittag gibt es bei uns Familienkurse', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Und eine letzte Frage zum Preis: Was kostet so ein Workshop, und können sich auch junge Leute mit wenig Geld das leisten?',
                marks: [
                  ['Was kostet so ein Workshop', 'clue'],
                ],
              },
              {
                speaker: 'Katrin Lindholm',
                gender: 'female',
                de: 'Normalerweise kostet ein Abendkurs inklusive aller Zutaten und Getränke 45 Euro. Für Studierende und Auszubildende mit Ausweis haben wir aber einen günstigeren Preis: Sie zahlen bei uns nur 30 Euro – und die Rezepte gibt es am Ende als Heft gratis dazu!',
                marks: [
                  ['Normalerweise kostet ein Abendkurs inklusive aller Zutaten und Getränke 45 Euro.', 'trap'],
                  ['Für Studierende und Auszubildende mit Ausweis haben wir aber einen günstigeren Preis: Sie zahlen bei uns nur 30 Euro', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Die Kochkurse sind nur für Menschen, die schon gut kochen können.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Klare Ablehnung („Nein, überhaupt nicht!“)',
                  en: 'Direct denial of "only skilled cooks"',
                  ne: '"सिपालुलाई मात्र" भन्ने कुराको सिधा खण्डन',
                },
                evidence: 'Nein, überhaupt nicht! Zu uns kommen sogar viele komplette Anfänger, die zu Hause bisher nur Nudeln oder ein Spiegelei gekocht haben.',
                explain: {
                  en: 'Katrin strongly rejects this ("Nein, überhaupt nicht!"): even complete beginners who have only cooked pasta or fried eggs join her courses.',
                  ne: 'क्याट्रिनले यसलाई सिधै अस्वीकार गर्छिन् ("Nein, überhaupt nicht!"): पास्ता वा अण्डा मात्र पकाएका पूरै नयाँ मान्छे पनि आउँछन्। त्यसैले Falsch हो।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Die Teilnehmer müssen keine eigenen Lebensmittel zum Kurs mitbringen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Doppelte Verneinung („keine ... brauchen“ = „müssen keine“)',
                  en: '"Don’t need to bring" confirmation',
                  ne: '"ल्याउनु पर्दैन" को सही मिलान',
                },
                evidence: 'Die Gäste brauchen also keine eigenen Lebensmittel mitzubringen.',
                explain: {
                  en: 'The cooking school buys all regional vegetables, herbs, flour, and spices in the morning, so participants do not have to bring any food.',
                  ne: 'सबै ताजा तरकारी, मसला र पिठो कुकिङ स्कुल आफैँले किन्छ, त्यसैले सहभागीले कुनै खानेकुरा ल्याउनु पर्दैन। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Nach dem Kochen essen alle Teilnehmer gemeinsam an einem großen Tisch.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Moderator-Falle („packt ein und geht“ widerlegt)',
                  en: 'Host’s wrong guess corrected by guest',
                  ne: 'प्रस्तोताको गलत अनुमान अतिथिले सच्याएको',
                },
                evidence: 'Nach dem Kochen decken wir gemeinsam unseren großen Holztisch in der Mitte des Raumes und essen alle zusammen in gemütlicher Runde.',
                explain: {
                  en: 'People do not pack up and leave right away; instead they set the big wooden table and eat together.',
                  ne: 'मान्छेहरू खाना प्याक गरेर तुरुन्त घर जाँदैनन्; बरू सबै मिलेर ठूलो काठको टेबुलमा सँगै बसेर खान्छन्। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'In der Kochschule gibt es Kurse nur am Abend unter der Woche.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Absolut-Wort-Falle („nur“ vs. „auch am Samstag“)',
                  en: '"Only weekdays" trap (Saturday classes exist)',
                  ne: '"साताको बीचमा साँझ मात्र" भन्ने जाल (शनिबार पनि छ)',
                },
                evidence: 'Aber wir haben nicht nur Termine unter der Woche: Am Samstagvormittag gibt es bei uns Familienkurse für Eltern mit Kindern, und am Samstagnachmittag läuft immer ein beliebter Brot- und Kuchen-Backkurs.',
                explain: {
                  en: 'Watch the word "nur"! Besides weekday evenings, the school also runs family cooking on Saturday mornings and baking courses on Saturday afternoons.',
                  ne: '"nur" शब्दमा ध्यान दिनुहोस्! मंगलबार–शुक्रबार साँझबाहेक शनिबार बिहान पारिवारिक कोर्स र दिउँसो बेकिङ कोर्स पनि चल्छ। त्यसैले Falsch हुन्छ।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Studierende zahlen für einen Workshop weniger als den normalen Preis.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Preisvergleich (45 € normal vs. 30 € Studierende)',
                  en: 'Student discount comparison (45 € vs. 30 €)',
                  ne: 'विद्यार्थी छुट तुलना (४५ युरो बनाम ३० युरो)',
                },
                evidence: 'Für Studierende und Auszubildende mit Ausweis haben wir aber einen günstigeren Preis: Sie zahlen bei uns nur 30 Euro',
                explain: {
                  en: 'The regular fee is 45 euros, while students and trainees with an ID pay a lower price of 30 euros ("einen günstigeren Preis").',
                  ne: 'सामान्य शुल्क ४५ युरो हो, तर विद्यार्थी र ट्रेनीले परिचयपत्र देखाएर ३० युरो मात्र तिर्छन् ("günstigeren Preis")। त्यसैले Richtig सही छ।',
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
          prompt: 'Warum hat Lakshmi im ersten Monat in Freiburg oft kalte Sandwiches gegessen?',
          options: [
            { key: 'a', label: 'a', text: 'Weil der Herd in ihrer WG-Küche kaputt war.' },
            { key: 'b', label: 'b', text: 'Weil sie Sandwiches am allerliebsten isst.' },
            { key: 'c', label: 'c', text: 'Weil es neben ihrer Wohnung keinen Supermarkt gibt.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'article',
            header: 'Gut und günstig essen – meine besten Tipps als Studentin',
            subhead: 'Foodblog „Teller & Topf“ · von Lakshmi Shrestha · 19. Oktober',
            paragraphs: [
              {
                de: 'Ich bin Lakshmi, 20 Jahre alt, komme aus Kathmandu und lerne seit acht Monaten Deutsch in Freiburg. In meinem ersten Monat hier war der alte Herd in unserer WG-Küche leider drei Wochen lang kaputt, deshalb habe ich fast jeden Tag kalte Sandwiches und Brötchen aus der Bäckerei gegessen. Als endlich ein neuer Herd kam, war ich überglücklich und habe sofort wieder warmes Dal mit Gemüse gekocht.',
                marks: [
                  ['war der alte Herd in unserer WG-Küche leider drei Wochen lang kaputt', 'clue'],
                  ['fast jeden Tag kalte Sandwiches und Brötchen aus der Bäckerei gegessen', 'clue'],
                ],
              },
              {
                de: 'Am Anfang wollte ich nie in die Universitäts-Mensa gehen, weil ich dachte, das Essen dort ist teuer und schmeckt immer gleich. Erst vor zwei Monaten hat mich mein Kursfreund Moritz einmal mitgenommen – und ich war total überrascht! Ein warmes vegetarisches Gericht mit Salat kostet für Studierende nur 3,10 Euro, und jeden Tag stehen ganz andere frische Speisen auf dem Plan.',
                marks: [
                  ['weil ich dachte, das Essen dort ist teuer und schmeckt immer gleich', 'trap'],
                  ['kostet für Studierende nur 3,10 Euro, und jeden Tag stehen ganz andere frische Speisen auf dem Plan.', 'answer'],
                ],
              },
              {
                de: 'Samstags gehe ich fast immer mit meiner Mitbewohnerin Lea auf den großen Wochenmarkt am Münsterplatz. Früher waren wir schon um acht Uhr morgens dort, aber jetzt kennen wir einen tollen Trick: Kurz vor Marktende gegen 13 Uhr 15 verkaufen viele Bauern Tomaten, Äpfel und frisches Brot deutlich günstiger, damit sie nicht alles wieder einpacken müssen.',
                marks: [
                  ['Früher waren wir schon um acht Uhr morgens dort', 'trap'],
                  ['Kurz vor Marktende gegen 13 Uhr 15 verkaufen viele Bauern Tomaten, Äpfel und frisches Brot deutlich günstiger', 'answer'],
                ],
              },
              {
                de: 'Am Sonntagnachmittag lerne ich gern bei einer Tasse Kaffee im gemütlichen Café „Zimtblüte“ neben dem Park. Der Apfelkuchen dort schmeckt wie bei meiner Großmutter. Besonders praktisch für den Alltag: Wenn man morgens auf dem Weg zum Kurs seinen eigenen Mehrwegbecher mitbringt, kostet jeder Kaffee zum Mitnehmen fünfzig Cent weniger. Nur montags darf man nicht hingehen, da hat das Café Ruhetag.',
                marks: [
                  ['Wenn man morgens auf dem Weg zum Kurs seinen eigenen Mehrwegbecher mitbringt, kostet jeder Kaffee zum Mitnehmen fünfzig Cent weniger.', 'answer'],
                  ['montags darf man nicht hingehen, da hat das Café Ruhetag.', 'clue'],
                ],
              },
              {
                de: 'Letztes Wochenende habe ich sogar bei einem günstigen Kochworkshop im Studierendenhaus mitgemacht. Acht junge Leute aus fünf Ländern haben zusammen vegetarisch gekocht: Ich habe gezeigt, wie man ein würziges Kartoffel-Curry zubereitet, und ein deutscher Student hat mir beigebracht, wie man weiche Brezeln backt. Nächsten Monat wollen wir uns alle privat in Leas WG-Küche treffen und gemeinsam Apfelstrudel backen!',
                marks: [
                  ['wie man ein würziges Kartoffel-Curry zubereitet', 'trap'],
                  ['hat mir beigebracht, wie man weiche Brezeln backt.', 'answer'],
                  ['wollen wir uns alle privat in Leas WG-Küche treffen und gemeinsam Apfelstrudel backen!', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Was hat Lakshmi an der Universitäts-Mensa überrascht?',
            options: [
              { key: 'a', label: 'a', text: 'Dass das Essen dort ziemlich teuer ist.' },
              { key: 'b', label: 'b', text: 'Dass es dort jeden Tag dasselbe Gericht gibt.' },
              { key: 'c', label: 'c', text: 'Dass das Essen günstig ist und täglich wechselt.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Vorurteil-vs.-Realität-Falle („dachte“ vs. „überrascht“)',
              en: 'Old assumption vs. surprise trap',
              ne: 'पहिलेको सोचाइ र वास्तविकताको जाल',
            },
            evidence: 'Ein warmes vegetarisches Gericht mit Salat kostet für Studierende nur 3,10 Euro, und jeden Tag stehen ganz andere frische Speisen auf dem Plan.',
            explain: {
              en: 'At first she assumed canteen food was pricey and repetitive, but she was surprised to find hot meals for 3.10 euros with different fresh dishes every day (c).',
              ne: 'पहिले उनलाई क्यान्टिनको खाना महँगो र एकैनास हुन्छ जस्तो लाग्थ्यो, तर ३.१० युरोमै दिनदिनै नयाँ ताजा परिकार पाइने देखेर छक्क परिन् (c)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Wann kauft Lakshmi Obst und Gemüse auf dem Wochenmarkt am günstigsten ein?',
            options: [
              { key: 'a', label: 'a', text: 'Kurz bevor der Markt schließt.' },
              { key: 'b', label: 'b', text: 'Gleich um acht Uhr morgens.' },
              { key: 'c', label: 'c', text: 'Immer am Montagnachmittag.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Früher-vs.-Jetzt-Zeitfalle (8:00 vs. 13:15)',
              en: 'Old habit (8:00) vs. smart timing (13:15)',
              ne: 'पहिलेको बानी (८ बजे) र नयाँ ट्रिक (१३:१५) को जाल',
            },
            evidence: 'Kurz vor Marktende gegen 13 Uhr 15 verkaufen viele Bauern Tomaten, Äpfel und frisches Brot deutlich günstiger, damit sie nicht alles wieder einpacken müssen.',
            explain: {
              en: 'She used to go at 8:00 a.m., but now goes around 13:15 right before closing ("Kurz vor Marktende") when farmers lower their prices (a).',
              ne: 'उनी पहिले बिहान ८ बजे जान्थिन्, तर अहिले बजार बन्द हुनुअगाडि १३:१५ तिर जान्छिन् किनभने किसानहरूले सस्तोमा बेच्छन् (a)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Wie spart man im Café „Zimtblüte“ Geld beim Kaffee zum Mitnehmen?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn man am Montagmorgen kommt.' },
              { key: 'b', label: 'b', text: 'Wenn man seinen eigenen Becher mitbringt.' },
              { key: 'c', label: 'c', text: 'Wenn man auch ein Stück Apfelkuchen bestellt.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Bedingungs-Satz („Wenn man ... mitbringt“)',
              en: 'Discount condition check ("own cup")',
              ne: 'छुट पाउने सर्त चिन्ने जाँच (आफ्नै कप)',
            },
            evidence: 'Wenn man morgens auf dem Weg zum Kurs seinen eigenen Mehrwegbecher mitbringt, kostet jeder Kaffee zum Mitnehmen fünfzig Cent weniger.',
            explain: {
              en: 'Bringing your own reusable cup ("eigenen Mehrwegbecher") takes 50 cents off every takeaway coffee (b). On Mondays the café is closed.',
              ne: 'आफ्नै कप ("eigenen Mehrwegbecher") लैजाँदा हरेक टेकअवे कफीमा ५० सेन्ट छुट मिल्छ (b)। सोमबार त क्याफे बन्द हुन्छ।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Was hat Lakshmi bei dem Kochworkshop im Studierendenhaus neu gelernt?',
            options: [
              { key: 'a', label: 'a', text: 'Wie man würziges Kartoffel-Curry kocht.' },
              { key: 'b', label: 'b', text: 'Wie man nepalesisches Dal zubereitet.' },
              { key: 'c', label: 'c', text: 'Wie man weiche Brezeln backt.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Gezeigt-vs.-Gelernt-Falle',
              en: 'What she taught vs. what she learned',
              ne: 'आफैँले सिकाएको र अरूबाट सिकेको छुट्ट्याउने जाल',
            },
            evidence: 'Ich habe gezeigt, wie man ein würziges Kartoffel-Curry zubereitet, und ein deutscher Student hat mir beigebracht, wie man weiche Brezeln backt.',
            explain: {
              en: 'Lakshmi TAUGHT potato curry ("Ich habe gezeigt"), while a German student taught HER how to bake soft pretzels ("hat mir beigebracht, wie man weiche Brezeln backt") (c).',
              ne: 'लक्ष्मीले आलुको करी अरूलाई सिकाइन् ("gezeigt"), र जर्मन विद्यार्थीले उनलाई नरम ब्रेट्सेल पकाउन सिकाए ("beigebracht") (c)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Was möchte die Kochgruppe im nächsten Monat tun?',
            options: [
              { key: 'a', label: 'a', text: 'In einer privaten Wohnung zusammen backen.' },
              { key: 'b', label: 'b', text: 'Einen zweiten Kurs im Studierendenhaus besuchen.' },
              { key: 'c', label: 'c', text: 'Gemeinsam im Café „Zimtblüte“ frühstücken.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ortswechsel-Falle (Studierendenhaus → WG-Küche)',
              en: 'Location change (student center → private flat)',
              ne: 'ठाउँ परिवर्तनको जाल (स्टुडेन्ट हाउस → निजी फ्ल्याट)',
            },
            evidence: 'Nächsten Monat wollen wir uns alle privat in Leas WG-Küche treffen und gemeinsam Apfelstrudel backen!',
            explain: {
              en: 'Next month they plan to meet privately in Lea’s shared-flat kitchen ("privat in Leas WG-Küche") to bake apple strudel together (a).',
              ne: 'अर्को महिना उनीहरू लियाको निजी फ्ल्याटको भान्सामा भेटेर सँगै एप्पल स्ट्रुडेल बनाउने योजनामा छन् (a)।',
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
          'Lesen Sie den Speiseplan und die Hinweise der Universitäts-Mensa Rempartstraße sowie die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Sie studieren an der Uni und möchten am Mittwoch das vegane Linsen-Dal essen. Wie viel zahlen Sie?',
          options: [
            { key: 'a', label: 'a', text: '5,10 Euro.' },
            { key: 'b', label: 'b', text: '3,10 Euro.' },
            { key: 'c', label: 'c', text: '4,20 Euro.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Universitäts-Mensa Rempartstraße · Speiseplan & Service',
            subhead: 'Essensausgabe: Mo–Fr 11:30–14:30 Uhr · Cafeteria: Mo–Fr 8:00–17:00 Uhr · Samstag & Sonntag geschlossen',
            paragraphs: [
              {
                de: 'Ausgabe 1 – Tagesgericht (Erdgeschoss links): Montag: Kartoffelsuppe mit Würstchen (3,40 €). Dienstag: Hähnchen mit Reis und Erbsen (3,90 €). Mittwoch: Gebratener Fisch mit Kartoffelsalat (4,20 €). Donnerstag: Nudeln mit Rindfleischsoße (3,60 €). Freitag: Gefüllte Paprika mit Reis (3,50 €). Alle genannten Preise gelten für Studierende; Gäste ohne Studierendenausweis zahlen bei jedem Tagesgericht 2,00 Euro extra.',
                marks: [
                  ['Montag: Kartoffelsuppe mit Würstchen (3,40 €).', 'clue'],
                  ['Gäste ohne Studierendenausweis zahlen bei jedem Tagesgericht 2,00 Euro extra.', 'answer'],
                ],
              },
              {
                de: 'Ausgabe 2 – Vegetarisch & Vegan (Erdgeschoss rechts): Jeden Tag ein warmes Gericht ohne Fleisch und Fisch für 3,10 Euro (Studierende) bzw. 5,10 Euro (Gäste). Highlight am Mittwoch: Nepalesisches Linsen-Dal mit Gemüsereis (vegan). Alle Inhaltsstoffe wie Nüsse, Milch oder Gluten stehen auf kleinen Schildern direkt vor den Schüsseln.',
                marks: [
                  ['für 3,10 Euro (Studierende)', 'clue'],
                  ['Highlight am Mittwoch: Nepalesisches Linsen-Dal', 'clue'],
                ],
              },
              {
                de: 'Salatbar & Suppen-Insel (Erdgeschoss Mitte): Stellen Sie Ihren frischen Salat selbst zusammen! Bezahlung nach Gewicht: 0,95 Euro pro 100 Gramm. Heiße Tagessuppe (1,50 Euro pro Schale) bekommen Sie immer von 11:30 bis 14:00 Uhr – ab 14:00 Uhr wird die Suppen-Insel bereits abgebaut und gereinigt.',
                marks: [
                  ['0,95 Euro pro 100 Gramm.', 'trap'],
                  ['ab 14:00 Uhr wird die Suppen-Insel bereits abgebaut und gereinigt.', 'answer'],
                ],
              },
              {
                de: 'Cafeteria & Kaffeebar (1. Stock): Geöffnet von 8:00 bis 17:00 Uhr. Hier erhalten Sie belegte Brötchen, frische Brezeln, Kuchen, Kaffee und kalte Getränke. Achtung: Die warmen Tagesgerichte aus dem Erdgeschoss werden in der Cafeteria nicht verkauft.',
                marks: [
                  ['Geöffnet von 8:00 bis 17:00 Uhr. Hier erhalten Sie belegte Brötchen, frische Brezeln, Kuchen, Kaffee und kalte Getränke.', 'answer'],
                  ['warmen Tagesgerichte aus dem Erdgeschoss werden in der Cafeteria nicht verkauft.', 'trap'],
                ],
              },
              {
                de: 'Bezahlung & Mensa-Karte (Eingangshalle): An den Essenskassen im Erdgeschoss ist keine Barzahlung möglich! Sie bezahlen dort nur mit der Mensa-Karte (erhältlich am Infostand gegen 5,00 Euro Pfand, aufladbar am Automaten mit Bargeld oder EC-Karte). Nur in der Cafeteria im 1. Stock können Sie auch direkt mit Bargeld zahlen.',
                marks: [
                  ['An den Essenskassen im Erdgeschoss ist keine Barzahlung möglich!', 'trap'],
                  ['Nur in der Cafeteria im 1. Stock können Sie auch direkt mit Bargeld zahlen.', 'answer'],
                ],
              },
              {
                de: 'Essen zum Mitnehmen & Rückgabe: Möchten Sie Ihr Mittagessen mitnehmen? Gegen 4,00 Euro Pfand leihen wir Ihnen eine grüne Mehrweg-Box aus – Einweg-Plastikboxen geben wir aus Umweltgründen nicht mehr aus. Bitte stellen Sie benutztes Geschirr bis spätestens 14:45 Uhr auf das Band neben dem Ausgang.',
                marks: [
                  ['Gegen 4,00 Euro Pfand leihen wir Ihnen eine grüne Mehrweg-Box aus', 'answer'],
                  ['Einweg-Plastikboxen geben wir aus Umweltgründen nicht mehr aus.', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie besuchen Ihre Schwester an der Uni (Sie haben keinen Studierendenausweis) und essen am Montag die Kartoffelsuppe an Ausgabe 1. Wie viel zahlen Sie?',
            options: [
              { key: 'a', label: 'a', text: '5,40 Euro.' },
              { key: 'b', label: 'b', text: '3,40 Euro.' },
              { key: 'c', label: 'c', text: '2,00 Euro.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Rechen- & Gästetarif-Falle (+2,00 € extra)',
              en: 'Guest surcharge math trap (+2.00 €)',
              ne: 'अतिथि शुल्क जोड्नुपर्ने जाल (+२ युरो)',
            },
            evidence: 'Gäste ohne Studierendenausweis zahlen bei jedem Tagesgericht 2,00 Euro extra.',
            explain: {
              en: 'The Monday soup costs 3.40 euros for students, and guests without a student ID pay 2.00 euros extra — 3.40 + 2.00 = 5.40 euros (a).',
              ne: 'सोमबारको आलुको सुप विद्यार्थीलाई ३.४० युरो हो, तर विद्यार्थी कार्ड नभएका अतिथिले २ युरो थप तिर्नुपर्छ — ३.४० + २.०० = ५.४० युरो (a)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Es ist Donnerstag um 14 Uhr 15 und Sie möchten noch eine heiße Tagessuppe an der Suppen-Insel essen. Was stimmt?',
            options: [
              { key: 'a', label: 'a', text: 'Sie können die Suppe noch bis 14 Uhr 30 holen.' },
              { key: 'b', label: 'b', text: 'Nach 14 Uhr zahlen Sie nur 0,95 Euro pro Schale.' },
              { key: 'c', label: 'c', text: 'Es gibt keine Suppe mehr, weil die Suppen-Insel schon gereinigt wird.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Sonderzeit-Falle (14:30 Mensa vs. 14:00 Suppe)',
              en: 'Earlier closing time for soup station (14:00)',
              ne: 'क्यान्टिन समय र सुप स्टेसन बन्द हुने फरक समयको जाल',
            },
            evidence: 'Heiße Tagessuppe (1,50 Euro pro Schale) bekommen Sie immer von 11:30 bis 14:00 Uhr – ab 14:00 Uhr wird die Suppen-Insel bereits abgebaut und gereinigt.',
            explain: {
              en: 'Although the main counters serve until 14:30, the soup island closes at 14:00 for cleaning, so at 14:15 no soup is left (c).',
              ne: 'मुख्य काउन्टर १४:३० सम्म खुले पनि सुप स्टेसन १४ बजे नै सफाइका लागि बन्द हुन्छ। त्यसैले १४:१५ मा सुप पाइँदैन (c)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Sie haben am Dienstag um 15 Uhr Hunger und gehen in die Cafeteria im 1. Stock. Was können Sie dort kaufen?',
            options: [
              { key: 'a', label: 'a', text: 'Das Tagesgericht Hähnchen mit Reis.' },
              { key: 'b', label: 'b', text: 'Belegte Brötchen, Kuchen und Kaffee.' },
              { key: 'c', label: 'c', text: 'Nichts mehr, weil das ganze Haus um 14 Uhr 30 schließt.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Bereichs-Trennung (Mensa vs. Cafeteria)',
              en: 'Canteen vs. 1st-floor cafeteria hours & menu',
              ne: 'मेन्सा र पहिलो तलाको क्याफेटेरियाको फरक नियम',
            },
            evidence: 'Geöffnet von 8:00 bis 17:00 Uhr. Hier erhalten Sie belegte Brötchen, frische Brezeln, Kuchen, Kaffee und kalte Getränke.',
            explain: {
              en: 'The 1st-floor cafeteria stays open until 17:00 and sells rolls, pretzels, cake, and coffee (b) — but NOT the hot lunch specials from downstairs.',
              ne: 'पहिलो तलाको क्याफेटेरिया १७ बजेसम्म खुल्छ र त्यहाँ स्यान्डविच ब्रोट्सेन, केक र कफी पाइन्छ (b), तर तलको तातो खाना पाइँदैन।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Sie haben keine Mensa-Karte, sondern nur einen 10-Euro-Schein dabei. Wo können Sie direkt mit Bargeld zahlen?',
            options: [
              { key: 'a', label: 'a', text: 'In der Cafeteria im 1. Stock.' },
              { key: 'b', label: 'b', text: 'An den Essenskassen im Erdgeschoss.' },
              { key: 'c', label: 'c', text: 'Nirgendwo in der Mensa.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ausnahme-Wort („keine Barzahlung ... Nur in der Cafeteria“)',
              en: 'Cash-ban exception ("only in the cafeteria")',
              ne: 'नगद नियमको अपवाद ("क्याफेटेरियामा मात्र")',
            },
            evidence: 'Nur in der Cafeteria im 1. Stock können Sie auch direkt mit Bargeld zahlen.',
            explain: {
              en: 'Ground-floor counters accept only the Mensa card, but the 1st-floor cafeteria lets you pay directly in cash ("direkt mit Bargeld") (a).',
              ne: 'भुइँतलामा मेन्सा कार्ड मात्र चल्छ, तर पहिलो तलाको क्याफेटेरियामा सिधै नगद तिर्न मिल्छ (a)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Sie möchten Ihr warmes Mittagessen mit in den Park nehmen. Was müssen Sie tun?',
            options: [
              { key: 'a', label: 'a', text: 'Eine kostenlose Einweg-Plastikbox an der Kasse nehmen.' },
              { key: 'b', label: 'b', text: 'Gegen 4 Euro Pfand eine grüne Mehrweg-Box ausleihen.' },
              { key: 'c', label: 'c', text: 'Vor Ort essen, weil man kein Essen mitnehmen darf.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Verneinungs-Falle („Plastikboxen nicht mehr“)',
              en: 'Discontinued plastic box vs. deposit box trap',
              ne: 'प्लास्टिक बक्स बन्द भएको र डिपोजिट बक्सको नियम',
            },
            evidence: 'Gegen 4,00 Euro Pfand leihen wir Ihnen eine grüne Mehrweg-Box aus – Einweg-Plastikboxen geben wir aus Umweltgründen nicht mehr aus.',
            explain: {
              en: 'Single-use plastic boxes are no longer offered, but takeaway is allowed using a green reusable box for a 4-euro deposit ("4,00 Euro Pfand") (b).',
              ne: 'वातावरण जोगाउन प्लास्टिक बक्स बन्द गरियो; खाना लैजान ४ युरो डिपोजिट ("Pfand") राखेर हरियो रियुजेबल बक्स लिनुपर्छ (b)।',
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
          'Lesen Sie die E-Mail vom Café „Zimtblüte“ und die Aufgaben 11 bis 15. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Für wie viele Personen hat Lakshmi einen Tisch reserviert?',
          options: [
            { key: 'a', label: 'a', text: 'Für sechs Personen.' },
            { key: 'b', label: 'b', text: 'Für zwölf Personen.' },
            { key: 'c', label: 'c', text: 'Für acht Personen.' },
          ],
          answer: 'c',
        },
        documents: [
          {
            docType: 'email',
            header: 'Bestätigung: Ihre Tischreservierung & Tortenbestellung für Sonntag, 12. November',
            subhead: 'Von: reservierung@cafe-zimtbluete.de · An: Lakshmi Shrestha',
            paragraphs: [
              {
                de: 'Liebe Frau Shrestha, vielen Dank für Ihre Anfrage! Wir haben gern unseren großen Ecktisch im Erdgeschoss direkt am Fenster für acht Personen am Sonntag, dem 12. November, ab 10:30 Uhr auf Ihren Namen reserviert. Unsere kleine Sonnenterrasse im Hof ist im November leider schon geschlossen, aber drinnen am Fenster ist es schön hell und warm.',
                marks: [
                  ['unseren großen Ecktisch im Erdgeschoss direkt am Fenster', 'answer'],
                  ['für acht Personen', 'clue'],
                  ['Sonnenterrasse im Hof ist im November leider schon geschlossen', 'trap'],
                ],
              },
              {
                de: 'Auch Ihre Bestellung aus unserer Backstube ist fest notiert: Unsere Konditorin backt für Ihre Freundin eine frische Schokoladentorte komplett ohne Nüsse mit der Aufschrift „Alles Gute, Lea!“. Die Torte kostet 34 Euro und wird um 11:30 Uhr direkt an Ihren Tisch gebracht. Sollten Sie noch zusätzliche Brötchen oder Änderungen wünschen, rufen Sie uns bitte bis spätestens Freitagmittag um 12:00 Uhr an.',
                marks: [
                  ['eine frische Schokoladentorte komplett ohne Nüsse mit der Aufschrift „Alles Gute, Lea!“.', 'answer'],
                  ['Die Torte kostet 34 Euro', 'clue'],
                  ['bis spätestens Freitagmittag um 12:00 Uhr an.', 'trap'],
                ],
              },
              {
                de: 'Unser Sonntags-Frühstücksbuffet kostet 16,50 Euro pro Person; Filterkaffee, Tee und frischer Orangensaft sind bereits im Preis enthalten. Andere Getränke wie heiße Schokolade oder Apfelschorle berechnen wir extra. Kinder unter sechs Jahren essen kostenlos mit. Da wir sonntags sehr viele Gäste haben, bleibt Ihr Tisch bis 13:00 Uhr für Sie reserviert – danach brauchen wir ihn für die nächste Gruppe.',
                marks: [
                  ['Filterkaffee, Tee und frischer Orangensaft sind bereits im Preis enthalten.', 'trap'],
                  ['Andere Getränke wie heiße Schokolade oder Apfelschorle berechnen wir extra.', 'answer'],
                  ['bleibt Ihr Tisch bis 13:00 Uhr für Sie reserviert', 'answer'],
                ],
              },
              {
                de: 'Noch ein kurzer Hinweis zum Bezahlen: Am Samstag installieren wir ein neues Kartenlesegerät, am Sonntag funktioniert aber alles wieder ganz normal – Sie können also gern bar oder mit Karte zahlen. Falls sich Ihre Personenzahl ändert oder Sie später als 10:45 Uhr ankommen, geben Sie uns bitte kurz telefonisch Bescheid, sonst müssen wir Ihren Tisch leider an andere Gäste weitergeben. Herzliche Grüße, Ihr Team vom Café Zimtblüte',
                marks: [
                  ['Sie können also gern bar oder mit Karte zahlen.', 'trap'],
                  ['später als 10:45 Uhr ankommen, geben Sie uns bitte kurz telefonisch Bescheid, sonst müssen wir Ihren Tisch leider an andere Gäste weitergeben.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Wo sitzt Lakshmis Gruppe am Sonntag?',
            options: [
              { key: 'a', label: 'a', text: 'Draußen auf der Sonnenterrasse.' },
              { key: 'b', label: 'b', text: 'Im Erdgeschoss an einem Ecktisch am Fenster.' },
              { key: 'c', label: 'c', text: 'Im ersten Stock neben der Backstube.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Saison-Falle (Terrasse im November zu)',
              en: 'Closed terrace vs. indoor window table trap',
              ne: 'नोभेम्बरमा टेरेस बन्द भएर भित्रको टेबुल पाएको जाल',
            },
            evidence: 'Wir haben gern unseren großen Ecktisch im Erdgeschoss direkt am Fenster für acht Personen am Sonntag, dem 12. November, ab 10:30 Uhr auf Ihren Namen reserviert.',
            explain: {
              en: 'The terrace is closed in November. Their group gets the large corner table on the ground floor right by the window (b).',
              ne: 'नोभेम्बरमा घाम ताप्ने टेरेस बन्द छ। उनीहरूको समूहले भुइँतलामा झ्यालछेउको ठूलो कुनाको टेबुल पाएको छ (b)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Was ist besonders an der bestellten Geburtstagstorte?',
            options: [
              { key: 'a', label: 'a', text: 'Sie enthält keine Nüsse und hat einen Namen darauf.' },
              { key: 'b', label: 'b', text: 'Lakshmi muss sie schon am Freitagmittag abholen.' },
              { key: 'c', label: 'c', text: 'Sie ist im Preis des Frühstücksbuffets schon enthalten.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Detail-Verknüpfung (Freitag = Änderungsfrist, nicht Abholung)',
              en: 'Change deadline vs. pickup time trap',
              ne: 'परिवर्तन गर्ने अन्तिम समय र केक लिने समयको जाल',
            },
            evidence: 'Unsere Konditorin backt für Ihre Freundin eine frische Schokoladentorte komplett ohne Nüsse mit der Aufschrift „Alles Gute, Lea!“.',
            explain: {
              en: 'The cake is nut-free ("komplett ohne Nüsse") and carries the greeting with Lea’s name (a). Friday noon is only the deadline for changes, and the cake costs 34 euros extra.',
              ne: 'केकमा काजु–बदाम ("Nüsse") हुँदैन र त्यसमा "Alles Gute, Lea!" लेखिन्छ (a)। शुक्रबार दिउँसो त अर्डर सच्याउने अन्तिम समय मात्र हो।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Welche Getränke muss man beim Sonntags-Frühstück extra bezahlen?',
            options: [
              { key: 'a', label: 'a', text: 'Filterkaffee und Tee.' },
              { key: 'b', label: 'b', text: 'Frischen Orangensaft.' },
              { key: 'c', label: 'c', text: 'Heiße Schokolade und Apfelschorle.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Inklusive-vs.-Extra-Falle',
              en: 'Included drinks vs. paid extras trap',
              ne: 'मूल्यमा परेका र छुट्टै तिर्नुपर्ने पेयको जाल',
            },
            evidence: 'Andere Getränke wie heiße Schokolade oder Apfelschorle berechnen wir extra.',
            explain: {
              en: 'Filter coffee, tea, and orange juice are included in the 16.50-euro buffet, whereas hot chocolate and apple spritzer cost extra (c).',
              ne: 'कफी, चिया र सुन्तलाको जुस १६.५० युरोमै समावेश छन्, तर तातो चकलेट र एप्पल सोडाको छुट्टै पैसा लाग्छ (c)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Bis wann darf die Gruppe am Sonntag an dem Tisch sitzen bleiben?',
            options: [
              { key: 'a', label: 'a', text: 'Bis 11 Uhr 30.' },
              { key: 'b', label: 'b', text: 'Bis 13 Uhr.' },
              { key: 'c', label: 'c', text: 'So lange sie möchte.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Uhrzeiten-Falle (11:30 Torte vs. 13:00 Tisch-Ende)',
              en: 'Cake delivery (11:30) vs. table limit (13:00)',
              ne: 'केक ल्याउने समय (११:३०) र टेबुल समय (१३:००) को जाल',
            },
            evidence: 'Da wir sonntags sehr viele Gäste haben, bleibt Ihr Tisch bis 13:00 Uhr für Sie reserviert – danach brauchen wir ihn für die nächste Gruppe.',
            explain: {
              en: '11:30 is when the cake arrives, and 13:00 is the end of their reservation because another group needs the table afterward (b).',
              ne: '११:३० बजे केक ल्याइन्छ, र १३ बजेसम्म मात्र टेबुल उनीहरूका लागि सुरक्षित हुन्छ किनभने त्यसपछि अर्को समूह आउँछ (b)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Warum soll Lakshmi anrufen, wenn die Gruppe erst um 11 Uhr kommen kann?',
            options: [
              { key: 'a', label: 'a', text: 'Weil das Kartenlesegerät am Sonntag nicht funktioniert.' },
              { key: 'b', label: 'b', text: 'Weil die Backstube die Torte sonst nicht mehr liefert.' },
              { key: 'c', label: 'c', text: 'Weil das Café den Tisch sonst an andere Gäste vergibt.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Konsequenz-Wort („sonst müssen wir ... weitergeben“)',
              en: 'Late-arrival consequence ("sonst") check',
              ne: 'ढिलो हुँदा के हुन्छ ("sonst") चिन्ने जाँच',
            },
            evidence: 'Falls sich Ihre Personenzahl ändert oder Sie später als 10:45 Uhr ankommen, geben Sie uns bitte kurz telefonisch Bescheid, sonst müssen wir Ihren Tisch leider an andere Gäste weitergeben.',
            explain: {
              en: 'If they arrive later than 10:45 without calling, the café will give the table away to other guests (c). The card terminal works normally on Sunday.',
              ne: '१०:४५ भन्दा ढिलो आउँदा फोन गरेर खबर नगरे क्याफेले टेबुल अरू पाहुनालाई दिन्छ (c)। कार्ड मेसिन त आइतबार ठीक चलिसक्छ।',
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
          prompt: 'Herr Vogt möchte am Samstagvormittag auf dem Wochenmarkt regionalen Käse und Honig probieren und kaufen.',
          options: [
            { key: 'a', label: 'a', text: '' },
            { key: 'b', label: 'b', text: '' },
            { key: 'c', label: 'c', text: '' },
            { key: 'd', label: 'd', text: '' },
            { key: 'e', label: 'e', text: '' },
            { key: 'f', label: 'f', text: '' },
            { key: '0', label: '0', text: '' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–f',
            cards: [
              {
                key: 'a',
                title: 'Bio-Gemüsekiste „Hof Sonnenfeld“',
                de: 'Jeden Donnerstag bringen wir frisches Obst, Gemüse und Kräuter direkt vom Bauernhof bis an Ihre Wohnungstür! Kleine Kiste für 1–2 Personen (16 €) oder große Familienkiste (26 €). Bestellung einfach online ohne lange Vertragsbindung – jederzeit per Klick pausierbar.',
                marks: [
                  ['direkt vom Bauernhof bis an Ihre Wohnungstür!', 'answer'],
                  ['Kleine Kiste für 1–2 Personen', 'clue'],
                  ['ohne lange Vertragsbindung', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Wochenmarkt am Münsterplatz · Stand „Alpengold“',
                de: 'Jeden Mittwoch und Samstag von 7:30 bis 13:30 Uhr auf der Südseite des Münsterplatzes: Bergkäse aus eigener Herstellung, frische Landbutter und regionaler Blütenhonig. Kostenlose Kostproben direkt am Stand!',
                marks: [
                  ['Mittwoch und Samstag von 7:30 bis 13:30 Uhr', 'clue'],
                  ['Bergkäse aus eigener Herstellung', 'clue'],
                  ['Kostenlose Kostproben', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Familien-Backkurs in der Bäckerei „Kornmühle“',
                de: 'Immer am Samstagnachmittag (14:00–17:00 Uhr): Eltern und Kinder ab 6 Jahren backen gemeinsam knusprige Brezeln, Brötchen und süße Zimtschnecken. Alles zusammen kostet 28 Euro pro Erwachsenem plus ein Kind – Mehl, Schürzen und Rezepte inklusive! Anmeldung bis Donnerstag.',
                marks: [
                  ['am Samstagnachmittag (14:00–17:00 Uhr)', 'answer'],
                  ['Eltern und Kinder ab 6 Jahren backen gemeinsam knusprige Brezeln, Brötchen und süße Zimtschnecken.', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Wein- und Käseabend im „Kellergewölbe“',
                de: 'Jeden Freitag ab 19:30 Uhr: Unser Sommelier stellt sechs feine Weine aus der Region vor, dazu servieren wir ausgewählte Käsesorten und frisches Baguette. Teilnahme ab 18 Jahren, Preis: 55 Euro pro Person. Achtung: Nur für Gruppen ab 6 Personen buchbar.',
                marks: [
                  ['Preis: 55 Euro pro Person.', 'trap'],
                  ['Nur für Gruppen ab 6 Personen buchbar.', 'trap'],
                ],
              },
              {
                key: 'e',
                title: 'Feierabend-Bauernmarkt „Markthalle am Fluss“',
                de: 'Keine Zeit am Vormittag? Jeden Donnerstagabend von 16:30 bis 20:30 Uhr öffnen 25 Bauernstände ihre Tische in unserer überdachten Markthalle! Frisches Brot, Bio-Gemüse, warmer Flammkuchen und Live-Musik – auch bei Regen trocken und gemütlich.',
                marks: [
                  ['Donnerstagabend von 16:30 bis 20:30 Uhr', 'answer'],
                  ['in unserer überdachten Markthalle!', 'answer'],
                  ['warmer Flammkuchen', 'clue'],
                ],
              },
              {
                key: 'f',
                title: '„Retter-Tüte“ – Günstige Backwaren am Abend (Bäckerei Bäckerherz)',
                de: 'Wir werfen kein gutes Brot weg! Kommen Sie von Montag bis Freitag zwischen 18:15 und 18:45 Uhr in unsere Filiale am Hauptbahnhof: Für nur 4,50 Euro bekommen Sie eine Überraschungstüte mit Brot, Brötchen und Gebäck vom selben Tag (Wert mindestens 12 Euro). Bitte eigene Stofftasche mitbringen!',
                marks: [
                  ['Montag bis Freitag zwischen 18:15 und 18:45 Uhr in unsere Filiale am Hauptbahnhof', 'answer'],
                  ['Für nur 4,50 Euro bekommen Sie eine Überraschungstüte mit Brot, Brötchen und Gebäck', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Lakshmi arbeitet vormittags in der Bibliothek und sucht einen Bauernmarkt, auf dem sie am Donnerstagabend nach der Arbeit auch bei Regen einkaufen und etwas Warmes essen kann.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Zeit- & Wetter-Passung (Donnerstagabend + überdacht)',
              en: 'Thursday evening & indoor roofed market match',
              ne: 'बिहीबार साँझ र छानोमुनिको बजार मिलान',
            },
            evidence: 'Jeden Donnerstagabend von 16:30 bis 20:30 Uhr öffnen 25 Bauernstände ihre Tische in unserer überdachten Markthalle! Frisches Brot, Bio-Gemüse, warmer Flammkuchen und Live-Musik – auch bei Regen trocken und gemütlich.',
            explain: {
              en: 'Ad (e) opens on Thursday evenings (16:30–20:30), is indoors ("überdachten Markthalle", dry in rain), and sells warm Flammkuchen alongside farm produce.',
              ne: 'विज्ञापन (e) बिहीबार साँझ १६:३०–२०:३० सम्म खुल्छ, छानोमुनि भएकाले पानी पर्दा पनि भिज्दैन र तातो फ्लामकुखन पनि पाइन्छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Markus möchte am Samstagnachmittag zusammen mit seiner achtjährigen Tochter lernen, wie man knusprige Brezeln und süßes Gebäck backt.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Alters- & Tageszeit-Passung (ab 6 Jahre + Samstagnachmittag)',
              en: 'Parent-child age & Saturday-afternoon match',
              ne: 'अभिभावक–बच्चा उमेर र शनिबार दिउँसोको मिलान',
            },
            evidence: 'Immer am Samstagnachmittag (14:00–17:00 Uhr): Eltern und Kinder ab 6 Jahren backen gemeinsam knusprige Brezeln, Brötchen und süße Zimtschnecken.',
            explain: {
              en: 'Ad (c) runs Saturday afternoon (14:00–17:00) for parents and kids aged 6+ (his daughter is 8), baking pretzels and sweet cinnamon rolls together.',
              ne: 'विज्ञापन (c) शनिबार दिउँसो १४–१७ बजे चल्छ, ६ वर्षमाथिका बच्चा (उनकी छोरी ८ वर्षकी) र अभिभावकका लागि हो, जहाँ ब्रेट्सेल र गुलियो परिकार सिकाइन्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Sabine und ihr Mann (zwei Personen) möchten am Freitagabend an einer Weinprobe mit Käse teilnehmen und höchstens 35 Euro pro Person ausgeben.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: '0',
            trapTag: {
              de: 'Null-Lösung-Falle (Preis 55 € & ab 6 Personen)',
              en: 'No-match "0" trap (too costly & group minimum)',
              ne: 'कुनै नमिलेको "0" जाल (५५ युरो महँगो र ६ जनाको सर्त)',
            },
            evidence: 'Teilnahme ab 18 Jahren, Preis: 55 Euro pro Person. Achtung: Nur für Gruppen ab 6 Personen buchbar.',
            explain: {
              en: 'Ad (d) fails two requirements: it costs 55 euros per person (above their 35-euro limit) AND is only for groups of 6 or more (they are only 2). So no ad matches (0).',
              ne: 'विज्ञापन (d) दुई सर्तमा फेल हुन्छ: प्रतिव्यक्ति ५५ युरो पर्छ (उनीहरूको सीमा ३५ युरो) र कम्तीमा ६ जनाको समूह चाहिन्छ (उनीहरू २ जना मात्र हुन्)। त्यसैले कुनै मिल्दैन (0)।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Student Ben hat wenig Geld und möchte am Freitagabend kurz nach 18 Uhr am Bahnhof sehr günstig Brot und Brötchen für das Wochenende kaufen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Ort-, Zeit- & Preis-Treffer (Bahnhof + 18:15 + 4,50 €)',
              en: 'Station, 18:15 window & budget-price match',
              ne: 'स्टेसन, १८:१५ समय र ४.५० युरो सस्तो मिलान',
            },
            evidence: 'Kommen Sie von Montag bis Freitag zwischen 18:15 und 18:45 Uhr in unsere Filiale am Hauptbahnhof: Für nur 4,50 Euro bekommen Sie eine Überraschungstüte mit Brot, Brötchen und Gebäck vom selben Tag',
            explain: {
              en: 'Ad (f) is at the main station branch Monday–Friday from 18:15 to 18:45 and gives bread, rolls, and pastries for just 4.50 euros.',
              ne: 'विज्ञापन (f) मुख्य स्टेसनमा सोमबार–शुक्रबार १८:१५ देखि १८:४५ सम्म खुल्छ र मात्र ४.५० युरोमा पाउरोटी र ब्रोट्सेनको झोला दिन्छ।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Frau Kästner wohnt allein und hat kein Auto. Sie möchte jede Woche frisches Gemüse direkt nach Hause geliefert bekommen, aber keinen langen Vertrag abschließen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Liefer- & Vertrags-Passung (Haustür + ohne Bindung)',
              en: 'Home delivery, single-size & no-contract match',
              ne: 'घरमै डेलिभरी, सानो बाकस र लामो सम्झौता नचाहिने मिलान',
            },
            evidence: 'Jeden Donnerstag bringen wir frisches Obst, Gemüse und Kräuter direkt vom Bauernhof bis an Ihre Wohnungstür! Kleine Kiste für 1–2 Personen (16 €) oder große Familienkiste (26 €). Bestellung einfach online ohne lange Vertragsbindung',
            explain: {
              en: 'Ad (a) delivers fresh farm vegetables right to her apartment door every week, offers a small box for 1–2 people, and has no long contract ("ohne lange Vertragsbindung").',
              ne: 'विज्ञापन (a) ले हरेक बिहीबार सिधै घरको ढोकामा ताजा तरकारी पुर्‍याउँछ, १–२ जनाको सानो बाकस दिन्छ र लामो सम्झौता ("ohne lange Vertragsbindung") पनि पर्दैन।',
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
          'Sie wollen heute Abend um 19:00 Uhr mit Ihrem Freund Moritz im neuen Restaurant „Pasta & Mehr“ essen gehen. Sie müssen aber noch auf dem Wochenmarkt etwas kaufen und kommen später. Schreiben Sie eine SMS an Moritz (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Entschuldigen Sie sich und sagen Sie, warum Sie später kommen.',
            en: 'Apologize and explain why you will arrive later.',
            ne: 'माफी माग्नुहोस् र किन ढिलो आउनुहुन्छ कारण लेख्नुहोस्।',
          },
          {
            de: 'Bitten Sie Moritz, schon einen Tisch für zwei Personen zu reservieren.',
            en: 'Ask Moritz to already book a table for two people.',
            ne: 'मोरित्जलाई दुई जनाका लागि टेबुल अगाडि नै बुक गर्न अनुरोध गर्नुहोस्।',
          },
          {
            de: 'Schreiben Sie, um wie viel Uhr Sie im Restaurant sind.',
            en: 'Say what exact time you will arrive at the restaurant.',
            ne: 'रेस्टुरेन्टमा ठ्याक्कै कति बजे पुग्नुहुन्छ भनेर समय लेख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover every bullet clearly: apology + market reason, polite request to reserve a table for two, and exact arrival clock time.',
            ne: 'तीनै बुँदा स्पष्ट समेट्नुहोस्: माफी र बजारको कारण, दुई जनाको टेबुल बुक गर्ने अनुरोध, अनि पुग्ने ठ्याक्कै समय।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Form',
            en: 'Use natural friendly SMS style for a classmate ("Hallo Moritz,", "du", "Bis gleich!" + first name).',
            ne: 'साथीलाई पठाउने स्वाभाविक अनौपचारिक SMS शैली ("Hallo Moritz,", "du", "Bis gleich!" + पहिलो नाम) प्रयोग गर्नुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau · ca. 20–30 Wörter',
            en: 'Put the conjugated verb at the end after "weil", keep A2 food/restaurant vocabulary clear, and stay close to 25–35 words.',
            ne: '"weil" पछि क्रिया वाक्यको अन्त्यमा राख्नुहोस्, स्पष्ट A2 शब्द चलाउनुहोस् र करिब २५–३५ शब्दभित्र लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Moritz,\ntut mir leid, ich komme später, weil ich noch Brot auf dem Markt kaufe. Reservierst du bitte schon einen Tisch für zwei? Ich bin um 19:30 Uhr da.\nBis gleich!\nLakshmi',
          marks: [
            ['Hallo Moritz,', 'clue'],
            ['tut mir leid, ich komme später, weil ich noch Brot auf dem Markt kaufe.', 'answer'],
            ['Reservierst du bitte schon einen Tisch für zwei?', 'answer'],
            ['Ich bin um 19:30 Uhr da.', 'answer'],
            ['Bis gleich!', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (33 words): Warm informal SMS style, clean apology with verb-final "weil"-clause ("kaufe"), polite table-booking request for two, and a concrete clock time (19:30).',
            ne: 'पूरा १०/१० (३३ शब्द): साथीलाई मिल्ने सहज SMS शैली, "weil" वाक्यमा क्रिया अन्त्यमा ("kaufe"), दुई जनाको टेबुल बुक गर्ने विनम्र अनुरोध, र ठोस समय (१९:३०) सबै पूरा छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Moritz,\ntut mir leid, ich komme spät, weil ich muss noch einkaufen. Wir treffen uns später im Restaurant.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrter Moritz,', 'trap'],
            ['weil ich muss noch einkaufen.', 'trap'],
            ['später im Restaurant.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (23 words): Uses stiff formal greeting/sign-off for a friend, puts "muss" in the wrong place after "weil", completely skips bullet 2 (asking Moritz to reserve a table), gives vague "später" instead of a clock time, and forgets her name.',
            ne: '६,५/१० मा झर्छ (२३ शब्द): साथीलाई औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि "muss" अन्त्यमा राखेन, बुँदा २ (टेबुल बुक गर्ने अनुरोध) पूरै छुटायो, ठ्याक्कै समय नलेखी "später" मात्र लेख्यो र आफ्नो नाम छुटायो।',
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
          'Sie haben im Radio von der Kochschule „Kunterbunt“ gehört und möchten dort am Samstag mit einer Freundin einen Kochkurs machen. Schreiben Sie eine E-Mail an die Leiterin Frau Lindholm (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Melden Sie sich und Ihre Freundin für den Kochkurs am Samstag an.',
            en: 'Sign up yourself and your friend for the Saturday cooking course.',
            ne: 'शनिबारको कुकिङ कोर्सका लागि आफ्नो र साथीको नाम दर्ता गर्नुहोस्।',
          },
          {
            de: 'Fragen Sie, ob es auch vegetarische Gerichte im Kurs gibt.',
            en: 'Ask whether the course also includes vegetarian dishes.',
            ne: 'कोर्समा शाकाहारी (vegetarisch) परिकार पनि पकाइन्छ कि भनेर सोध्नुहोस्।',
          },
          {
            de: 'Fragen Sie nach dem Preis für Studierende und ob Sie etwas mitbringen müssen.',
            en: 'Ask about the student price and whether you need to bring anything.',
            ne: 'विद्यार्थीका लागि शुल्क कति पर्छ र केही सामान लिएर आउनुपर्छ कि भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Hit every sub-point: register BOTH yourself and your friend, ask about vegetarian dishes, and ask about BOTH student pricing and items to bring.',
            ne: 'सबै उप-बुँदा पूरा गर्नुहोस्: आफू र साथी दुवैको दर्ता, शाकाहारी खानाबारे प्रश्न, अनि विद्यार्थी शुल्क र लानुपर्ने सामान दुवै सोध्नुहोस्।',
          },
          {
            criterion: 'Kommunikative Gestaltung · Sie-Form',
            en: 'Keep polite "Sie" from start to finish: "Sehr geehrte Frau Lindholm," + capital "Sie" + "Mit freundlichen Grüßen" + full name.',
            ne: 'सुरुदेखि अन्त्यसम्म औपचारिक "Sie" राख्नुहोस्: "Sehr geehrte Frau Lindholm," + ठूलो "Sie" + "Mit freundlichen Grüßen" + पूरा नाम।',
          },
          {
            criterion: 'Wortschatz & Korrektheit · ca. 30–40 Wörter',
            en: 'Use polite A2 indirect questions ("Könnten Sie mir bitte sagen, wie viel ... kostet und ob ...?"), clean verb-final order, and 35–48 words.',
            ne: '"Könnten Sie mir bitte sagen, wie viel ... kostet und ob ...?" जस्तो विनम्र A2 वाक्य, सही क्रिया स्थान, र ३५–४८ शब्द लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrte Frau Lindholm,\n\nich möchte mich und meine Freundin gern für den Kochkurs am Samstag anmelden. Kochen Sie dort auch vegetarische Gerichte? Könnten Sie mir bitte sagen, wie viel der Kurs für Studierende kostet und ob wir eine Schürze mitbringen müssen?\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrte Frau Lindholm,', 'clue'],
            ['mich und meine Freundin gern für den Kochkurs am Samstag anmelden.', 'answer'],
            ['Kochen Sie dort auch vegetarische Gerichte?', 'answer'],
            ['wie viel der Kurs für Studierende kostet und ob wir eine Schürze mitbringen müssen?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (47 words): Steady semi-formal "Sie" tone from greeting to full-name signature, covers every bullet and sub-point, and uses smooth A2 indirect questions ("wie viel ... kostet", "ob wir ... mitbringen müssen").',
            ne: 'पूरा १०/१० (४७ शब्द): सुरुदेखि पूरा नामसहित अन्त्यसम्म शुद्ध "Sie" शैली, हरेक बुँदा र उप-बुँदा समेटिएको, अनि "wie viel ... kostet" र "ob wir ... mitbringen müssen" जस्ता उत्कृष्ट अप्रत्यक्ष प्रश्न छन्।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Frau Lindholm,\n\nich möchte am Samstag zum Kochkurs kommen. Kochen wir dort auch ohne Fleisch? Kannst du mir sagen, was der Kurs für Studenten kostet?\n\nTschüss\nLakshmi',
          marks: [
            ['Hallo Frau Lindholm,', 'trap'],
            ['zum Kochkurs kommen.', 'trap'],
            ['Kannst du mir sagen', 'trap'],
            ['Tschüss', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (28 words, short of the 30-word floor): Mixes formal "Frau Lindholm" with informal "Kannst du" and "Tschüss", forgets to register her friend, omits asking whether they must bring anything, and drops her surname.',
            ne: '६,५/१० मा झर्छ (२८ शब्द, ३० भन्दा कम): औपचारिक "Frau Lindholm" सँग अनौपचारिक "Kannst du" र "Tschüss" मिसायो, साथीको दर्ता बिर्सियो, केही सामान लैजानुपर्छ कि भनेर सोधेन र थर छुटायो।',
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
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Essen & Trinken im Alltag“. Stellen Sie Ihrer Partnerin oder Ihrem Partner vier Fragen und antworten Sie auf ihre oder seine Fragen.',
        promptTitle: 'Vier Wortkarten: Essen & Gastronomie',
        cards: [
          {
            head: 'Karte 1 · Frühstück',
            prompt: 'Brot / Kaffee / Müsli',
            cue: 'Was essen und trinken Sie morgens zum Frühstück?',
          },
          {
            head: 'Karte 2 · Lieblingsessen',
            prompt: 'Kochen / Restaurant',
            cue: 'Was ist Ihr Lieblingsessen? Kochen Sie es selbst?',
          },
          {
            head: 'Karte 3 · Mittagessen',
            prompt: 'Mensa / Bäckerei / Büro',
            cue: 'Wo essen Sie mittags unter der Woche?',
          },
          {
            head: 'Karte 4 · Café & Kuchen',
            prompt: 'Freunde / Wochenende',
            cue: 'Gehen Sie gern ins Café? Was bestellen Sie dort?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Hallo! Ich fange einfach mit meiner ersten Karte an: Was essen und trinken Sie morgens am liebsten zum Frühstück?',
            en: 'Hello! I’ll start with my first card: What do you like to eat and drink for breakfast in the morning?',
            ne: 'नमस्ते! म पहिलो कार्डबाट सुरु गर्छु: तपाईं बिहानको खाजामा के खान र पिउन मन पराउनुहुन्छ?',
          },
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Und wo essen Sie meistens mittags, wenn Sie unterwegs sind oder einen Kurs haben?',
            en: 'And where do you usually eat lunch when you are out or have class?',
            ne: 'अनि बाहिर हुँदा वा क्लास भएको दिन दिउँसोको खाना प्रायः कहाँ खानुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Guten Tag! Ich starte mal: Was essen und trinken Sie morgens zum Frühstück?',
            marks: [
              ['Was essen und trinken Sie morgens zum Frühstück?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Unter der Woche esse ich morgens schnell ein Müsli mit Obst und trinke eine Tasse schwarzen Tee mit Milch. Am Sonntag hole ich mir aber gern frische Brezeln aus der Bäckerei. Und was ist Ihr Lieblingsessen?',
            marks: [
              ['ein Müsli mit Obst und trinke eine Tasse schwarzen Tee', 'answer'],
              ['was ist Ihr Lieblingsessen?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Mein Lieblingsessen ist selbst gemachte Pizza mit viel Gemüse – die backe ich am Freitagabend oft mit Freunden. Und wo essen Sie mittags unter der Woche?',
            marks: [
              ['wo essen Sie mittags unter der Woche?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Nach dem Deutschkurs gehe ich oft mit Freunden in die Mensa, weil es dort jeden Tag günstige vegetarische Gerichte gibt. Manchmal nehme ich mir auch Reis und Dal von zu Hause mit. Gehen Sie am Wochenende gern ins Café?',
            marks: [
              ['in die Mensa, weil es dort jeden Tag günstige vegetarische Gerichte gibt.', 'answer'],
              ['Gehen Sie am Wochenende gern ins Café?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Ja, sehr gern! Ich bestelle meistens einen Cappuccino und ein Stück warmen Apfelkuchen.',
            marks: [
              ['einen Cappuccino und ein Stück warmen Apfelkuchen.', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Oh, Apfelkuchen mag ich auch total gern! Besonders im Herbst, wenn es draußen kühl ist.',
            marks: [
              ['Apfelkuchen mag ich auch total gern!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Turn every keyword card into a complete question ("Frühstück" → "Was essen Sie zum Frühstück?") and reply with 2 full sentences including a concrete example or "weil"-reason. Stay consistently on "Sie" or "du" across all 4 cards.',
          ne: 'हरेक कार्डको शब्दबाट पूरा प्रश्न बनाउनुहोस् ("Frühstück" → "Was essen Sie zum Frühstück?") र एउटा उदाहरण वा "weil" कारणसहित २ पूरा वाक्यमा जवाफ दिनुहोस्। चारै कार्डमा "Sie" वा "du" एकरूप राख्नुहोस्।',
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
        promptTitle: 'Thema: Was essen Sie gern und wie kochen Sie?',
        cards: [
          {
            head: 'Punkt 1 · Zu Hause kochen',
            prompt: 'Wie oft kochen Sie selbst? Was kochen Sie gern?',
            cue: 'Ich koche fast jeden Tag selbst, besonders gern …',
          },
          {
            head: 'Punkt 2 · Lebensmittel einkaufen',
            prompt: 'Supermarkt, Bäckerei oder Wochenmarkt?',
            cue: 'Frisches Gemüse kaufe ich meistens auf dem …',
          },
          {
            head: 'Punkt 3 · Essen gehen',
            prompt: 'Mensa, Café oder Restaurant – wohin gehen Sie gern?',
            cue: 'Mittags gehe ich oft in die Mensa, und am Wochenende …',
          },
          {
            head: 'Punkt 4 · Ein besonderes Gericht',
            prompt: 'Ein Essen aus Ihrer Heimat oder für Gäste',
            cue: 'Wenn Freunde zu Besuch kommen, mache ich gern …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Bitte erzählen Sie uns jetzt: Was essen Sie gern und wie kochen Sie?',
            en: 'Please tell us now: What do you like to eat and how do you cook?',
            ne: 'कृपया अब हामीलाई बताउनुहोस्: तपाईंलाई के खान मन पर्छ र कसरी पकाउनुहुन्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha! Noch eine Frage dazu: Kochen Sie lieber allein in Ruhe oder zusammen mit Freunden?',
            en: 'Thank you, Ms. Shrestha! One follow-up question: Do you prefer cooking quietly by yourself or together with friends?',
            ne: 'धन्यवाद, श्रेष्ठ जी! यसैमा एउटा थप प्रश्न: तपाईं एक्लै शान्तसँग पकाउन मन पराउनुहुन्छ कि साथीहरूसँग मिलेर?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, jetzt sind Sie an der Reihe. Erzählen Sie bitte: Was essen Sie gern und wie kochen Sie?',
            marks: [
              ['Was essen Sie gern und wie kochen Sie?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Was ich gern esse und wie ich koche“. Ich koche fast jeden Abend selbst in unserer WG-Küche, weil selbst gekochtes Essen gesund und günstig ist. Am liebsten mache ich Gemüse-Curry, Linsensuppe oder schnelle Nudeln mit Tomatensoße. Frisches Gemüse und Obst kaufe ich samstags gern auf dem Wochenmarkt, und Brot hole ich in der Bäckerei an der Ecke. Mittags esse ich unter der Woche oft mit Freunden in der Mensa, und sonntags gehe ich manchmal ins Café auf ein Stück Kuchen. Wenn Gäste zu mir kommen, koche ich besonders gern nepalesische Momos mit würziger Soße.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['koche fast jeden Abend selbst in unserer WG-Küche', 'answer'],
              ['kaufe ich samstags gern auf dem Wochenmarkt', 'answer'],
              ['oft mit Freunden in der Mensa', 'answer'],
              ['besonders gern nepalesische Momos mit würziger Soße.', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Kochen Sie lieber allein in Ruhe oder zusammen mit Freunden?',
            marks: [
              ['lieber allein in Ruhe oder zusammen mit Freunden?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Unter der Woche koche ich abends gern schnell allein, weil ich nach dem Lernen müde bin. Aber am Wochenende koche ich viel lieber zusammen mit Freunden, weil wir dabei Musik hören, lachen und neue Rezepte ausprobieren können.',
            marks: [
              ['am Wochenende koche ich viel lieber zusammen mit Freunden', 'answer'],
              ['weil wir dabei Musik hören, lachen und neue Rezepte ausprobieren können.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'With 0 minutes of prep, open immediately with "Mein Thema ist …" and walk through all 4 spokes in smooth, connected sentences using simple linkers ("weil", "aber", "wenn"). In the follow-up answer, clearly compare both options and give one reason.',
          ne: 'यहाँ तयारी समय शून्य हुन्छ, त्यसैले सिधै "Mein Thema ist …" बाट सुरु गरी चारै बुँदा "weil", "aber", "wenn" ले जोडेर बोल्नुहोस्। थप प्रश्नमा दुवै विकल्प तुलना गरेर स्पष्ट कारण दिनुहोस्।',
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
          'Sie möchten am Samstag mit Ihrer Partnerin oder Ihrem Partner auf dem Wochenmarkt frische Zutaten einkaufen und danach zusammen kochen. Finden Sie anhand Ihres Kalenders eine gemeinsame Uhrzeit und vereinbaren Sie, was Sie kochen möchten.',
        promptTitle: 'Ihr Terminkalender: Samstag – Wochenmarkt & gemeinsames Kochen',
        cards: [
          {
            head: '09:00 – 11:00 Uhr · Belegt',
            prompt: 'Aushilfe in der Bäckerei Mühlenkorn',
            cue: 'Absagen: Tut mir leid, um 10 Uhr kann ich nicht, weil …',
          },
          {
            head: '11:30 – 13:30 Uhr · FREI (Markt schließt 13:30!)',
            prompt: 'Zeit für den Wochenmarkt am Münsterplatz',
            cue: 'Vorschlagen: Wie wäre es ab 11:30 Uhr oder um 12 Uhr?',
          },
          {
            head: '14:00 – 16:30 Uhr · FREI',
            prompt: 'Gemeinsam kochen & essen in der WG-Küche',
            cue: 'Planen: Danach können wir bis 16:30 Uhr bei mir kochen.',
          },
          {
            head: 'Ab 17:30 Uhr · Belegt',
            prompt: 'Geburtstag meiner Mitbewohnerin im Café Zimtblüte',
            cue: 'Grenze nennen: Ab halb sechs muss ich los, weil …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Super, dass wir am Samstag zusammen auf den Markt gehen und kochen! Hast du schon um 10 Uhr morgens Zeit?',
            en: 'Great that we are going to the market and cooking together on Saturday! Are you free at 10 AM already?',
            ne: 'हामी शनिबार सँगै बजार गएर खाना पकाउने कुरा गज्जब भयो! के तिमी बिहान १० बजे नै खाली छौ?',
          },
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Um 11:30 Uhr bin ich leider noch beim Sport, aber um 12 Uhr bin ich frei. Passt 12 Uhr am Münsterplatz, und was sollen wir kochen?',
            en: 'At 11:30 AM I am still at sports, but I am free at 12:00. Does 12:00 at Münsterplatz work, and what should we cook?',
            ne: '११:३० बजे म अझै खेलकुदमा हुन्छु, तर १२ बजे खाली छु। १२ बजे म्युन्स्टरप्लात्जमा भेट्न मिल्छ, अनि हामी के पकाउने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wann sollen wir am Samstag zum Wochenmarkt gehen und kochen? Passt es dir schon um 10 Uhr?',
            marks: [
              ['schon um 10 Uhr?', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um 10 Uhr kann ich leider nicht, weil ich von 9 bis 11 Uhr in der Bäckerei arbeite. Aber ab 11:30 Uhr habe ich frei! Sollen wir uns um 11:30 Uhr am Münsterplatz treffen?',
            marks: [
              ['um 10 Uhr kann ich leider nicht', 'answer'],
              ['weil ich von 9 bis 11 Uhr in der Bäckerei arbeite.', 'clue'],
              ['um 11:30 Uhr am Münsterplatz treffen?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Hm, um 11:30 Uhr bin ich leider noch beim Sport. Aber um 12 Uhr bin ich fertig! Geht 12 Uhr auch noch für den Markt?',
            marks: [
              ['um 11:30 Uhr bin ich leider noch beim Sport.', 'trap'],
              ['um 12 Uhr bin ich fertig!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 12 Uhr ist super! Der Markt ist bis 13:30 Uhr offen, da kaufen wir gemütlich frisches Gemüse ein. Danach können wir bis 16:30 Uhr in meiner WG-Küche kochen – ab 17:30 Uhr muss ich nämlich zum Geburtstag meiner Mitbewohnerin ins Café. Was möchtest du kochen?',
            marks: [
              ['12 Uhr ist super!', 'answer'],
              ['bis 16:30 Uhr in meiner WG-Küche kochen', 'answer'],
              ['ab 17:30 Uhr muss ich nämlich zum Geburtstag', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Niklas)',
            gender: 'male',
            de: 'Wie wäre es mit einer großen Gemüsepfanne mit frischen Kräutern und danach Obstsalat? Ich bringe auch gern Gewürze mit.',
            marks: [
              ['Gemüsepfanne mit frischen Kräutern und danach Obstsalat?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Klingt total lecker, abgemacht! Also Samstag um 12 Uhr am Münsterplatz, und dann kochen wir Gemüsepfanne und Obstsalat. Bis Samstag!',
            marks: [
              ['abgemacht!', 'clue'],
              ['Samstag um 12 Uhr am Münsterplatz', 'answer'],
              ['Gemüsepfanne und Obstsalat.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never agree to a busy slot on your sheet just to finish faster! Turn down 10:00 politely with your bakery-job reason, negotiate inside your free window (11:30–16:30) while mentioning your 17:30 cutoff, and confirm BOTH the final meeting time/spot and the menu you will cook.',
          ne: 'छिटो सिध्याउन व्यस्त समयमा कहिल्यै "हुन्छ" नभन्नुहोस्! बेकरीको कामको कारण दिएर १० बजे विनम्र अस्वीकार गर्नुहोस्, ११:३०–१६:३० को खाली समयभित्र सहमति खोज्नुहोस्, १७:३० को सीमा बताउनुहोस्, अनि अन्त्यमा भेट्ने समय, ठाउँ र पकाउने परिकार सबै पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_10
