// Goethe-Zertifikat A1 (Start Deutsch 1) — Übungssatz 02 · Wohnen & Einkaufen.
// 100% original Goethe-calibrated A1 exam (post-1996 Duden), official 15H · 15L · 2W · 3S structure,
// exact 2× / 1× / 2× Hören play limits, verbatim ordered marks, plain EN, and natural Kathmandu NE.

export const MOCK_A1_02 = {
  id: 'a1-02',
  level: 'a1',
  title: 'Übungssatz 02 · Wohnen & Einkaufen',

  // ═══════════════════════════════════════════════════════════════════════════
  // HÖREN — 3 Teile · 15 Aufgaben (T1: 2× 6 MC3 · T2: 1× 4 R/F · T3: 2× 5 MC3)
  // ═══════════════════════════════════════════════════════════════════════════
  hoeren: {
    minutes: 20,
    transferMin: 5,
    parts: [
      {
        teil: 1,
        title: 'Alltagsgespräche',
        plays: 2,
        preReadSec: 15,
        directionsDe: 'Sie hören sechs kurze Gespräche zweimal. Lesen Sie zuerst die Aufgaben 1 bis 6 und kreuzen Sie dann die richtige Lösung an: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Was möchte der Mann kaufen?',
          options: [
            { key: 'a', label: 'a', text: 'Äpfel.' },
            { key: 'b', label: 'b', text: 'Brot.' },
            { key: 'c', label: 'c', text: 'Käse.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Gespräch 1',
            turns: [
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Guten Morgen! Was kostet heute das große Brot da hinten?',
                marks: [
                  ['heute', 'clue'],
                  ['das große Brot', 'clue'],
                ],
              },
              {
                speaker: 'Bäcker',
                gender: 'male',
                de: 'Guten Morgen! Normalerweise kostet das große Brot 4 Euro 80, und das kleine Brot kostet 3 Euro 20. Aber heute haben wir ein Angebot: Das große Brot kostet nur 3 Euro 90.',
                marks: [
                  ['Normalerweise', 'clue'],
                  ['4 Euro 80', 'trap'],
                  ['das kleine Brot kostet 3 Euro 20', 'trap'],
                  ['heute haben wir ein Angebot', 'clue'],
                  ['nur 3 Euro 90', 'answer'],
                ],
              },
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Oh, das ist günstig! Dann nehme ich ein großes Brot, bitte.',
                marks: [
                  ['ein großes Brot', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Wie viel bezahlt die Frau für das Brot?',
                options: [
                  { key: 'a', label: 'a', text: '3,20 Euro.' },
                  { key: 'b', label: 'b', text: '3,90 Euro.' },
                  { key: 'c', label: 'c', text: '4,80 Euro.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Preis- & Angebots-Falle',
                  en: 'Discount & price-list trap',
                  ne: 'छुट र मूल्य सूचीको जाल',
                },
                evidence: 'Aber heute haben wir ein Angebot: Das große Brot kostet nur 3 Euro 90.',
                explain: {
                  en: '4.80 Euro is the normal price and 3.20 Euro is for the small loaf. She buys the large loaf at today’s special price: 3.90 Euro.',
                  ne: '४.८० युरो सामान्य मूल्य हो र ३.२० युरो सानो रोटीको मूल्य हो। उनले आजको छुटमा ठूलो रोटी ३.९० युरोमा किन्छिन्।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Kunde',
                gender: 'male',
                de: 'Entschuldigung, ich suche einen kleinen Tisch für meine Küche. Haben Sie diesen Tisch in Weiß?',
                marks: [
                  ['kleinen Tisch für meine Küche', 'clue'],
                  ['in Weiß', 'trap'],
                ],
              },
              {
                speaker: 'Verkäuferin',
                gender: 'female',
                de: 'In Weiß haben wir ihn heute leider nicht mehr. In Schwarz ist er noch da, aber der schwarze Tisch ist sehr groß. In Braun haben wir noch einen kleinen Tisch — er passt super in eine kleine Küche.',
                marks: [
                  ['In Weiß haben wir ihn heute leider nicht mehr', 'trap'],
                  ['der schwarze Tisch ist sehr groß', 'trap'],
                  ['In Braun haben wir noch einen kleinen Tisch', 'answer'],
                ],
              },
              {
                speaker: 'Kunde',
                gender: 'male',
                de: 'Meine Küche ist wirklich klein. Dann nehme ich gern den braunen Tisch!',
                marks: [
                  ['nehme ich gern den braunen Tisch!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Welchen Tisch kauft der Mann?',
                options: [
                  { key: 'a', label: 'a', text: 'Den weißen Tisch.' },
                  { key: 'b', label: 'b', text: 'Den schwarzen Tisch.' },
                  { key: 'c', label: 'c', text: 'Den braunen Tisch.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Wunsch-vs.-Kauf-Falle',
                  en: 'First-choice vs. final-purchase trap',
                  ne: 'सुरुको चाहना र अन्तिम छनोटको जाल',
                },
                evidence: 'Dann nehme ich gern den braunen Tisch!',
                explain: {
                  en: 'White is sold out today and black is too big for his small kitchen. At the end he chooses the brown table.',
                  ne: 'सेतो टेबुल आज सकिएको छ र कालो धेरै ठूलो छ। अन्त्यमा उनले सानो भान्सामा मिल्ने खैरो टेबुल छान्छन्।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Guten Tag! Ich möchte dieses Paket nach Hamburg schicken. Wann kommt es dort an?',
                marks: [
                  ['Paket nach Hamburg', 'clue'],
                  ['Wann kommt es dort an?', 'clue'],
                ],
              },
              {
                speaker: 'Postmitarbeiter',
                gender: 'male',
                de: 'Heute ist Dienstag. Morgen am Mittwoch ist es leider noch nicht da. Normalerweise dauert es bis Freitag. Aber Sie sind heute früh hier, vor 16 Uhr — deshalb kommt Ihr Paket schon am Donnerstag an.',
                marks: [
                  ['Morgen am Mittwoch ist es leider noch nicht da', 'trap'],
                  ['Normalerweise dauert es bis Freitag', 'trap'],
                  ['kommt Ihr Paket schon am Donnerstag an', 'answer'],
                ],
              },
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Oh, Donnerstag ist perfekt! Hier ist das Paket, vielen Dank.',
                marks: [
                  ['Donnerstag ist perfekt!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Wann kommt das Paket in Hamburg an?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Donnerstag.' },
                  { key: 'b', label: 'b', text: 'Am Mittwoch.' },
                  { key: 'c', label: 'c', text: 'Am Freitag.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Wochentags-Falle',
                  en: 'Weekday & condition trap',
                  ne: 'बार र सर्तको जाल',
                },
                evidence: 'Aber Sie sind heute früh hier, vor 16 Uhr — deshalb kommt Ihr Paket schon am Donnerstag an.',
                explain: {
                  en: 'Wednesday is too soon and Friday is only for late drop-offs. Because she arrives before 16:00, it arrives on Thursday.',
                  ne: 'बुधबार पुग्न भ्याउँदैन र शुक्रबार ढिलो बुझाउनेलाई मात्र हो। उनी ४ बजेअघि आएकाले प्याकेट बिहीबार नै पुग्छ।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Guten Tag, Herr Brandt! Ich interessiere mich für die Zwei-Zimmer-Wohnung. In welchem Stock ist die Wohnung?',
                marks: [
                  ['In welchem Stock', 'clue'],
                ],
              },
              {
                speaker: 'Vermieter',
                gender: 'male',
                de: 'Guten Tag, Frau Shrestha! Die Wohnung im ersten Stock ist leider schon weg. Im dritten Stock wohne ich selbst. Aber im zweiten Stock ist noch eine helle Wohnung mit Balkon frei.',
                marks: [
                  ['im ersten Stock ist leider schon weg', 'trap'],
                  ['Im dritten Stock wohne ich selbst', 'trap'],
                  ['im zweiten Stock ist noch eine helle Wohnung mit Balkon frei', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Im zweiten Stock mit Balkon? Das klingt sehr schön!',
                marks: [
                  ['Im zweiten Stock', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'In welchem Stock ist die freie Wohnung?',
                options: [
                  { key: 'a', label: 'a', text: 'Im ersten Stock.' },
                  { key: 'b', label: 'b', text: 'Im zweiten Stock.' },
                  { key: 'c', label: 'c', text: 'Im dritten Stock.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ordnungszahlen-Falle',
                  en: 'Floor-number trap',
                  ne: 'तल्ला र क्रम-अङ्कको जाल',
                },
                evidence: 'Aber im zweiten Stock ist noch eine helle Wohnung mit Balkon frei.',
                explain: {
                  en: 'The first-floor apartment is already taken and the landlord lives on the third floor. The available apartment is on the second floor.',
                  ne: 'पहिलो तल्लाको फ्ल्याट गइसक्यो र तेस्रो तल्लामा घरबेटी आफैँ बस्छन्। खाली फ्ल्याट दोस्रो तल्लामा छ।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Mieterin',
                gender: 'female',
                de: 'Entschuldigung, Herr Klein, ich wohne erst seit gestern hier. Wo sind bitte die Waschmaschinen? Im ersten Stock?',
                marks: [
                  ['die Waschmaschinen', 'clue'],
                  ['Im ersten Stock?', 'trap'],
                ],
              },
              {
                speaker: 'Nachbar',
                gender: 'male',
                de: 'Willkommen im Haus! Nein, im ersten Stock ist das Büro vom Hausmeister. Und im Erdgeschoss stehen nur die Fahrräder. Die Waschmaschinen sind unten im Keller, links neben der Treppe.',
                marks: [
                  ['im ersten Stock ist das Büro vom Hausmeister', 'trap'],
                  ['im Erdgeschoss stehen nur die Fahrräder', 'trap'],
                  ['Die Waschmaschinen sind unten im Keller', 'answer'],
                ],
              },
              {
                speaker: 'Mieterin',
                gender: 'female',
                de: 'Ach, im Keller! Vielen Dank für Ihre Hilfe.',
                marks: [
                  ['im Keller!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Wo stehen die Waschmaschinen im Haus?',
                options: [
                  { key: 'a', label: 'a', text: 'Im Keller.' },
                  { key: 'b', label: 'b', text: 'Im Erdgeschoss.' },
                  { key: 'c', label: 'c', text: 'Im ersten Stock.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Orts-Verwechslungs-Falle',
                  en: 'Room-location swap trap',
                  ne: 'ठाउँ साटिने जाल',
                },
                evidence: 'Die Waschmaschinen sind unten im Keller, links neben der Treppe.',
                explain: {
                  en: 'The caretaker’s office is on the first floor and bicycles are on the ground floor. The washing machines are downstairs in the basement (Keller).',
                  ne: 'पहिलो तल्लामा हाउसमाइस्टरको अफिस छ र भुइँतल्लामा साइकल मात्र राखिन्छ। वासिङ मेसिन तल बेसमेन्ट (Keller) मा छ।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 6',
            turns: [
              {
                speaker: 'Mann',
                gender: 'male',
                de: 'Entschuldigung, wo kann ich hier in der Nähe frisches Obst kaufen? Im Supermarkt am Bahnhof?',
                marks: [
                  ['frisches Obst kaufen', 'clue'],
                  ['Im Supermarkt am Bahnhof?', 'trap'],
                ],
              },
              {
                speaker: 'Nachbarin',
                gender: 'female',
                de: 'Der Supermarkt am Bahnhof hat heute leider geschlossen. Der kleine Laden in der Parkstraße ist zwar offen, aber dort gibt es nur Brot und Käse. Gehen Sie am besten zum Marktplatz — dort gibt es heute bis 14 Uhr frisches Obst und Gemüse.',
                marks: [
                  ['Supermarkt am Bahnhof hat heute leider geschlossen', 'trap'],
                  ['in der Parkstraße', 'trap'],
                  ['nur Brot und Käse', 'clue'],
                  ['zum Marktplatz', 'answer'],
                  ['frisches Obst und Gemüse', 'answer'],
                ],
              },
              {
                speaker: 'Mann',
                gender: 'male',
                de: 'Super, danke! Dann gehe ich gleich zum Marktplatz.',
                marks: [
                  ['zum Marktplatz', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'mc3',
                prompt: 'Wo kauft der Mann heute frisches Obst?',
                options: [
                  { key: 'a', label: 'a', text: 'Im Supermarkt am Bahnhof.' },
                  { key: 'b', label: 'b', text: 'Im Laden in der Parkstraße.' },
                  { key: 'c', label: 'c', text: 'Auf dem Marktplatz.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Geschlossen- & Sortiments-Falle',
                  en: 'Closed-shop & wrong-item trap',
                  ne: 'बन्द पसल र अर्कै सामानको जाल',
                },
                evidence: 'Gehen Sie am besten zum Marktplatz — dort gibt es heute bis 14 Uhr frisches Obst und Gemüse.',
                explain: {
                  en: 'The station supermarket is closed today and the Parkstraße shop only sells bread and cheese. Fresh fruit is at the Marktplatz.',
                  ne: 'स्टेशनको सुपरमार्केट आज बन्द छ र पार्कस्ट्रासेको पसलमा रोटी र चिज मात्र पाइन्छ। ताजा फलफूल मार्केटप्लात्जमा पाइन्छ।',
                },
              },
            ],
          },
        ],
      },
      {
        teil: 2,
        title: 'Durchsagen',
        plays: 1,
        preReadSec: 15,
        directionsDe: 'Sie hören vier Durchsagen nur einmal. Lesen Sie zuerst die Sätze 7 bis 10 und kreuzen Sie dann an: Richtig oder Falsch.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Im Möbelhaus gibt es heute keinen Kaffee.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Falsch',
        },
        clips: [
          {
            label: 'Durchsage 1',
            turns: [
              {
                speaker: 'Durchsage (Möbelhaus)',
                gender: 'female',
                de: 'Liebe Kundinnen und Kunden! Eine kurze Information zu unserem Restaurant: Das Restaurant im zweiten Stock schließt heute schon um 17 Uhr. Wenn Sie später noch etwas trinken möchten: Im Erdgeschoss am Ausgang bekommen Sie noch bis 19 Uhr Kaffee und Kuchen.',
                marks: [
                  ['Restaurant im zweiten Stock', 'clue'],
                  ['schließt heute schon um 17 Uhr', 'answer'],
                  ['Im Erdgeschoss', 'trap'],
                  ['bis 19 Uhr Kaffee und Kuchen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Um 18 Uhr kann man noch im Restaurant im zweiten Stock essen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Uhrzeit- & Etagen-Falle',
                  en: 'Closing-time & floor trap',
                  ne: 'बन्द हुने समय र तल्लाको जाल',
                },
                evidence: 'Das Restaurant im zweiten Stock schließt heute schon um 17 Uhr.',
                explain: {
                  en: 'The second-floor restaurant closes early at 17:00. The 19:00 closing time is only for coffee and cake on the ground floor.',
                  ne: 'दोस्रो तल्लाको रेस्टुरेन्ट आज ५ बजे नै बन्द हुन्छ। ७ बजेसम्म खुला रहने त भुइँतल्लाको कफी र केक काउन्टर मात्र हो।',
                },
              },
            ],
          },
          {
            label: 'Durchsage 2',
            turns: [
              {
                speaker: 'Durchsage (Supermarkt)',
                gender: 'male',
                de: 'Achtung, liebe Kundinnen und Kunden! Heute am Samstag haben wir frische Äpfel für nur 1 Euro 90 pro Kilo. Und noch ein wichtiger Hinweis: Unser Supermarkt schließt heute nicht wie sonst um 20 Uhr, sondern erst um 21 Uhr. Sie haben also noch genug Zeit zum Einkaufen!',
                marks: [
                  ['nicht wie sonst um 20 Uhr', 'trap'],
                  ['sondern erst um 21 Uhr', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 8,
                format: 'rf',
                prompt: 'Der Supermarkt ist heute länger als bis 20 Uhr geöffnet.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Sonst-vs.-Heute-Falle',
                  en: 'Usual-vs.-today hours trap',
                  ne: 'सामान्य समय र आजको समयको जाल',
                },
                evidence: 'Unser Supermarkt schließt heute nicht wie sonst um 20 Uhr, sondern erst um 21 Uhr.',
                explain: {
                  en: 'Usually it closes at 20:00, but today it stays open until 21:00 — so it really is open past 20:00.',
                  ne: 'अरू दिन ८ बजे बन्द भए पनि आज ९ बजे (21 Uhr) मात्र बन्द हुन्छ — अर्थात् ८ बजेभन्दा पछिसम्म खुला छ।',
                },
              },
            ],
          },
          {
            label: 'Durchsage 3',
            turns: [
              {
                speaker: 'Durchsage (Einkaufszentrum)',
                gender: 'female',
                de: 'Liebe Besucherinnen und Besucher! Die Post im ersten Stock macht heute Mittagspause: Von 13 Uhr bis 14 Uhr 30 ist die Post geschlossen. In dieser Zeit können Sie keine Pakete abgeben. Briefmarken bekommen Sie aber jederzeit am Automaten vor der Tür.',
                marks: [
                  ['Von 13 Uhr bis 14 Uhr 30 ist die Post geschlossen', 'answer'],
                  ['keine Pakete abgeben', 'answer'],
                  ['Briefmarken bekommen Sie aber jederzeit', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Um 13 Uhr 30 kann man bei der Post ein Paket abgeben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Pausen- & Ausnahme-Falle',
                  en: 'Lunch-break & partial-service trap',
                  ne: 'खाजा छुट्टी र आंशिक सेवाको जाल',
                },
                evidence: 'Von 13 Uhr bis 14 Uhr 30 ist die Post geschlossen. In dieser Zeit können Sie keine Pakete abgeben.',
                explain: {
                  en: '13:30 is right inside the 13:00–14:30 break when no parcels can be dropped off. Only stamps are available at the outside machine.',
                  ne: '१:३० बजे पोस्ट अफिस १ देखि २:३० सम्मको खाजा छुट्टीमा बन्द हुन्छ र प्याकेट बुझाउन मिल्दैन। बाहिरको मेसिनमा हुलाक टिकट मात्र पाइन्छ।',
                },
              },
            ],
          },
          {
            label: 'Durchsage 4',
            turns: [
              {
                speaker: 'Durchsage (Straßenbahn)',
                gender: 'male',
                de: 'Nächste Haltestelle: Marktplatz! Hier können Sie zum Möbelhaus und zur Bäckerei aussteigen. Achtung, liebe Fahrgäste: Die Haltestelle Rathaus wird heute nicht angefahren. Wenn Sie zum Rathaus möchten, steigen Sie bitte jetzt am Marktplatz aus — von dort sind es nur fünf Minuten zu Fuß.',
                marks: [
                  ['Die Haltestelle Rathaus wird heute nicht angefahren', 'clue'],
                  ['steigen Sie bitte jetzt am Marktplatz aus', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 10,
                format: 'rf',
                prompt: 'Fahrgäste zum Rathaus sollen am Marktplatz aussteigen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Haltestellen-Ausfall-Falle',
                  en: 'Skipped-stop instruction trap',
                  ne: 'स्टप रद्द भएको सूचनाको जाल',
                },
                evidence: 'Wenn Sie zum Rathaus möchten, steigen Sie bitte jetzt am Marktplatz aus',
                explain: {
                  en: 'Because the tram skips the Rathaus stop today, passengers going to the Rathaus are explicitly told to get off at Marktplatz.',
                  ne: 'आज ट्राम Rathaus स्टपमा नरोकिने भएकाले Rathaus जाने यात्रुलाई Marktplatz मै झर्न स्पष्ट भनिएको छ।',
                },
              },
            ],
          },
        ],
      },
      {
        teil: 3,
        title: 'Telefonansagen',
        plays: 2,
        preReadSec: 15,
        directionsDe: 'Sie hören fünf Nachrichten am Telefon zweimal. Lesen Sie zuerst die Aufgaben 11 bis 15 und kreuzen Sie dann die richtige Lösung an: a, b oder c.',
        clips: [
          {
            label: 'Nachricht 1',
            turns: [
              {
                speaker: 'Herr Hoffmann',
                gender: 'male',
                de: 'Guten Tag, Frau Shrestha! Hier spricht Peter Hoffmann, der Vermieter aus der Blumenstraße 12. Wir wollten uns heute am Mittwoch um 16 Uhr die Wohnung ansehen. Leider bin ich heute krank.',
                marks: [
                  ['heute am Mittwoch um 16 Uhr', 'trap'],
                  ['Leider bin ich heute krank', 'clue'],
                ],
              },
              {
                speaker: 'Herr Hoffmann',
                gender: 'male',
                de: 'Am Donnerstag habe ich leider keine Zeit, aber am Freitag um 17 Uhr passt es mir gut. Bitte rufen Sie mich kurz zurück, ob der Termin geht. Auf Wiederhören!',
                marks: [
                  ['Am Donnerstag habe ich leider keine Zeit', 'trap'],
                  ['am Freitag um 17 Uhr passt es mir gut', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wann kann Frau Shrestha die Wohnung ansehen?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Mittwoch um 16 Uhr.' },
                  { key: 'b', label: 'b', text: 'Am Donnerstag um 17 Uhr.' },
                  { key: 'c', label: 'c', text: 'Am Freitag um 17 Uhr.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Termin-Verschiebungs-Falle',
                  en: 'Rescheduled viewing trap',
                  ne: 'समय सरेको जाल',
                },
                evidence: 'aber am Freitag um 17 Uhr passt es mir gut.',
                explain: {
                  en: 'Wednesday 16:00 is cancelled because he is sick, and he has no time on Thursday. The new viewing slot is Friday at 17:00.',
                  ne: 'बुधबार ४ बजे उनी बिरामी भएकाले रद्द भयो र बिहीबार फुर्सद छैन। नयाँ समय शुक्रबार ५ बजे (17 Uhr) हो।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 2',
            turns: [
              {
                speaker: 'Möbelhaus Sonnenberg',
                gender: 'female',
                de: 'Guten Tag, Frau Berger! Hier ist das Möbelhaus Sonnenberg. Ihr neues Bett und Ihr Schrank sind jetzt bei uns. Wir bringen die Möbel morgen früh zu Ihnen.',
                marks: [
                  ['morgen früh', 'clue'],
                ],
              },
              {
                speaker: 'Möbelhaus Sonnenberg',
                gender: 'female',
                de: 'Achtung: Unsere Fahrer kommen morgen nicht um 8 Uhr, wie auf Ihrem Zettel steht, sondern erst um 10 Uhr 30. Um 12 Uhr müssen sie schon beim nächsten Kunden sein. Bitte seien Sie um 10 Uhr 30 zu Hause!',
                marks: [
                  ['nicht um 8 Uhr', 'trap'],
                  ['erst um 10 Uhr 30', 'answer'],
                  ['Um 12 Uhr müssen sie schon beim nächsten Kunden sein', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wann kommen die neuen Möbel morgen?',
                options: [
                  { key: 'a', label: 'a', text: 'Um 8 Uhr.' },
                  { key: 'b', label: 'b', text: 'Um 10 Uhr 30.' },
                  { key: 'c', label: 'c', text: 'Um 12 Uhr.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Uhrzeit-Korrektur-Falle',
                  en: 'Changed-delivery-time trap',
                  ne: 'डेलिभरी समय परिवर्तनको जाल',
                },
                evidence: 'Unsere Fahrer kommen morgen nicht um 8 Uhr, wie auf Ihrem Zettel steht, sondern erst um 10 Uhr 30.',
                explain: {
                  en: '8:00 was the old time on the slip and 12:00 is for the next customer. Her furniture arrives at 10:30.',
                  ne: '८ बजे कागजको पुरानो समय हो र १२ बजे अर्को ग्राहककहाँ जाने समय हो। उनको फर्निचर १०:३० बजे आउँछ।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 3',
            turns: [
              {
                speaker: 'Frau Braun',
                gender: 'female',
                de: 'Hallo Lukas, hier ist deine Nachbarin Frau Braun. Der Postbote war heute Mittag da und hat ein Paket für dich gebracht. Ich wollte es zuerst bei Herrn Mayer im Erdgeschoss lassen, aber er war nicht zu Hause.',
                marks: [
                  ['bei Herrn Mayer im Erdgeschoss', 'trap'],
                  ['er war nicht zu Hause', 'clue'],
                ],
              },
              {
                speaker: 'Frau Braun',
                gender: 'female',
                de: 'Vor deine Wohnungstür wollte ich es auch nicht stellen. Das Paket ist jetzt bei mir im dritten Stock. Komm bitte heute Abend ab 19 Uhr vorbei und hol es ab!',
                marks: [
                  ['Vor deine Wohnungstür wollte ich es auch nicht stellen', 'trap'],
                  ['bei mir im dritten Stock', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Wo ist das Paket von Lukas jetzt?',
                options: [
                  { key: 'a', label: 'a', text: 'Bei Frau Braun im dritten Stock.' },
                  { key: 'b', label: 'b', text: 'Bei Herrn Mayer im Erdgeschoss.' },
                  { key: 'c', label: 'c', text: 'Vor der Wohnungstür.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinungs- & Orts-Falle',
                  en: 'Rejected-location trap',
                  ne: 'नराखिएको ठाउँको जाल',
                },
                evidence: 'Das Paket ist jetzt bei mir im dritten Stock.',
                explain: {
                  en: 'Herr Mayer was not home and she did not leave it outside the door. The parcel is with Frau Braun on the third floor.',
                  ne: 'मायर जी घरमा थिएनन् र ढोकाबाहिर पनि राखिएन। प्याकेट अहिले तेस्रो तल्लामा ब्राउन दिदीकहाँ छ।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 4',
            turns: [
              {
                speaker: 'Hausmeister Novak',
                gender: 'male',
                de: 'Guten Tag, hier spricht Herr Novak, Ihr Hausmeister. Morgen am Dienstag machen wir eine Reparatur im Haus. Von 9 Uhr bis 11 Uhr gibt es leider kein Wasser in den Wohnungen.',
                marks: [
                  ['Von 9 Uhr bis 11 Uhr', 'clue'],
                  ['leider kein Wasser', 'answer'],
                ],
              },
              {
                speaker: 'Hausmeister Novak',
                gender: 'male',
                de: 'Das Licht funktioniert ganz normal, und der Aufzug fährt auch ohne Probleme. Ab 11 Uhr gibt es wieder Wasser. Vielen Dank!',
                marks: [
                  ['Das Licht funktioniert ganz normal', 'trap'],
                  ['der Aufzug fährt auch ohne Probleme', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Was funktioniert morgen von 9 bis 11 Uhr nicht?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Licht.' },
                  { key: 'b', label: 'b', text: 'Der Aufzug.' },
                  { key: 'c', label: 'c', text: 'Das Wasser.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Funktioniert-vs.-Kein-Falle',
                  en: 'Working-vs.-shutoff trap',
                  ne: 'चल्ने र नचल्ने सेवाको जाल',
                },
                evidence: 'Von 9 Uhr bis 11 Uhr gibt es leider kein Wasser in den Wohnungen.',
                explain: {
                  en: 'Both the lights and the elevator work normally. Only the water is turned off from 9:00 to 11:00.',
                  ne: 'बत्ती र लिफ्ट दुवै सामान्य चल्छन्। बिहान ९ देखि ११ बजेसम्म पानी मात्र आउँदैन।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 5',
            turns: [
              {
                speaker: 'Bäckerei Müller',
                gender: 'female',
                de: 'Guten Tag, Herr Weber! Hier ist die Bäckerei Müller am Marktplatz. Ihr Geburtstagskuchen ist morgen am Samstag ab 9 Uhr fertig. Bitte holen Sie den Kuchen direkt bei uns am Marktplatz ab.',
                marks: [
                  ['morgen am Samstag ab 9 Uhr', 'clue'],
                ],
              },
              {
                speaker: 'Bäckerei Müller',
                gender: 'female',
                de: 'Wenn Sie noch Fragen haben, rufen Sie uns bitte an. Achtung: Unsere alte Nummer 34 27 80 geht heute nicht. Unsere neue Nummer ist 34 72 18. Ich wiederhole: 34 72 18. Vielen Dank!',
                marks: [
                  ['alte Nummer', 'clue'],
                  ['34 27 80', 'trap'],
                  ['geht heute nicht', 'clue'],
                  ['neue Nummer', 'clue'],
                  ['34 72 18', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welche Telefonnummer soll Herr Weber anrufen?',
                options: [
                  { key: 'a', label: 'a', text: '34 27 80.' },
                  { key: 'b', label: 'b', text: '34 72 18.' },
                  { key: 'c', label: 'c', text: '34 72 80.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zahlen-Dreher-Falle',
                  en: 'Digit-swap & old-number trap',
                  ne: 'अङ्क उल्टिने र पुरानो नम्बरको जाल',
                },
                evidence: 'Unsere neue Nummer ist 34 72 18. Ich wiederhole: 34 72 18.',
                explain: {
                  en: '34 27 80 does not work today, and option c mixes 72 with 80. Listen for "zweiundsiebzig" (72) and "achtzehn" (18): 34 72 18.',
                  ne: '३४ २७ ८० आज चल्दैन र विकल्प c मा ७२ सँग पुरानो ८० मिसाएको छ। नयाँ नम्बर दुई पटक भनिएको छ: ३४ ७२ १८।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LESEN — 3 Teile · 15 Aufgaben (T1: 5 R/F · T2: 5 MC2 · T3: 5 R/F)
  // ═══════════════════════════════════════════════════════════════════════════
  lesen: {
    minutes: 25,
    parts: [
      {
        teil: 1,
        title: 'Kurze Briefe & E-Mails',
        suggestedMin: 8,
        directionsDe: 'Lesen Sie die beiden kurzen Texte und die Sätze 1 bis 5. Kreuzen Sie an: Richtig oder Falsch.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Mia wohnt jetzt in der Parkstraße.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'email',
            header: 'Unsere neue Wohnung in der Parkstraße!',
            subhead: 'Von: Mia Lorenz · An: Lakshmi Shrestha · Montag, 4. Mai',
            paragraphs: [
              {
                de: 'Liebe Lakshmi, endlich sind wir umgezogen! Unsere neue Wohnung liegt in der Parkstraße 22, direkt neben einer kleinen Bäckerei. Die Wohnung hat drei Zimmer, eine große Küche und einen sonnigen Balkon. Eine Badewanne haben wir leider nicht — im Bad gibt es nur eine Dusche, aber das ist okay.',
                marks: [
                  ['in der Parkstraße 22', 'clue'],
                  ['Eine Badewanne haben wir leider nicht', 'answer'],
                  ['nur eine Dusche', 'answer'],
                ],
              },
              {
                de: 'Am Freitag muss ich noch ein paar Kartons auspacken, aber am Samstag ab 15 Uhr feiern wir eine kleine Party in unserer neuen Wohnung. Du brauchst kein Geschenk! Ich kaufe morgens frischen Kuchen bei der Bäckerei nebenan, und wir trinken zusammen Kaffee. Kommst du? Liebe Grüße, Mia',
                marks: [
                  ['Am Freitag muss ich noch ein paar Kartons auspacken', 'trap'],
                  ['am Samstag ab 15 Uhr feiern wir eine kleine Party', 'answer'],
                  ['Ich kaufe morgens frischen Kuchen', 'clue'],
                ],
              },
            ],
          },
          {
            docType: 'email',
            header: 'Schlüssel und Post im Juni',
            subhead: 'Von: Jonas Bergmann · An: Paul Richter · Mittwoch, 20. Mai',
            paragraphs: [
              {
                de: 'Hallo Paul, nächste Woche fahre ich für zehn Tage zu meinen Eltern nach Bremen — vom 1. bis 10. Juni. Kannst du in dieser Zeit bitte meine Blumen gießen und jeden zweiten Tag meine Post aus dem Briefkasten holen? Die Zeitungen kannst du einfach auf den Küchentisch legen.',
                marks: [
                  ['für zehn Tage', 'answer'],
                  ['vom 1. bis 10. Juni', 'answer'],
                  ['meine Post aus dem Briefkasten holen', 'answer'],
                ],
              },
              {
                de: 'Den Wohnungsschlüssel gebe ich dir nicht erst am Sonntag, weil ich schon am Samstagabend packen muss. Ich komme am Freitag um 18 Uhr kurz bei dir vorbei und bringe dir den Schlüssel. Am 11. Juni bin ich wieder zurück und lade dich zum Essen ein! Viele Grüße, Jonas',
                marks: [
                  ['nicht erst am Sonntag', 'trap'],
                  ['am Freitag um 18 Uhr', 'answer'],
                  ['bringe dir den Schlüssel', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'In Mias neuer Wohnung gibt es eine Badewanne.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Verneinungs-Falle',
              en: 'Negation trap ("nicht")',
              ne: 'नकार ("nicht") को जाल',
            },
            evidence: 'Eine Badewanne haben wir leider nicht — im Bad gibt es nur eine Dusche, aber das ist okay.',
            explain: {
              en: 'The word "Badewanne" appears, but it is negated by "leider nicht" — the bathroom only has a shower.',
              ne: 'पाठमा "Badewanne" शब्द देखिए पनि "leider nicht" ले बाथटब छैन भन्छ — बाथरुममा सावर मात्र छ।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Mia feiert am Samstagnachmittag in ihrer neuen Wohnung.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Tageszeit-Paraphrase',
              en: 'Time-of-day paraphrase ("15 Uhr" = Nachmittag)',
              ne: 'समयको अर्को शब्द ("15 Uhr" = दिउँसो)',
            },
            evidence: 'aber am Samstag ab 15 Uhr feiern wir eine kleine Party in unserer neuen Wohnung.',
            explain: {
              en: 'Friday is only for unpacking boxes. The party starts Saturday at 15:00, which means Saturday afternoon (Samstagnachmittag).',
              ne: 'शुक्रबार सामान मिलाउने दिन मात्र हो। पार्टी शनिबार दिउँसो ३ बजे (15 Uhr) सुरु हुन्छ — अर्थात् Samstagnachmittag।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Jonas bleibt zwei Wochen bei seinen Eltern in Bremen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Dauer- & Zahlen-Falle',
              en: 'Duration & counting trap',
              ne: 'अवधि र दिन गन्ने जाल',
            },
            evidence: 'nächste Woche fahre ich für zehn Tage zu meinen Eltern nach Bremen — vom 1. bis 10. Juni.',
            explain: {
              en: 'Two weeks is 14 days, but Jonas clearly writes he is going for ten days (1 to 10 June).',
              ne: 'दुई हप्ता भनेको १४ दिन हो, तर योनासले स्पष्ट १० दिन (जुन १ देखि १० सम्म) मात्र बस्ने लेखेका छन्।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Paul soll die Briefe von Jonas aus dem Briefkasten nehmen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Wortfeld-Paraphrase',
              en: 'Everyday word swap (Post = Briefe, holen = nehmen)',
              ne: 'समान अर्थ शब्द (Post = चिठी, holen = झिक्नु)',
            },
            evidence: 'Kannst du in dieser Zeit bitte meine Blumen gießen und jeden zweiten Tag meine Post aus dem Briefkasten holen?',
            explain: {
              en: '"Post aus dem Briefkasten holen" means the same as taking the letters out of the mailbox.',
              ne: '"Post aus dem Briefkasten holen" र चिठी बाकसबाट झिक्नु एउटै कुरा हो।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Jonas bringt den Schlüssel am Sonntag zu Paul.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Wochentags-Verneinung',
              en: 'Negated weekday trap',
              ne: 'बार नकारेको जाल',
            },
            evidence: 'Den Wohnungsschlüssel gebe ich dir nicht erst am Sonntag, weil ich schon am Samstagabend packen muss. Ich komme am Freitag um 18 Uhr kurz bei dir vorbei und bringe dir den Schlüssel.',
            explain: {
              en: 'He says "nicht erst am Sonntag" — he brings the key on Friday at 18:00 instead.',
              ne: 'उनले आइतबार होइन ("nicht erst am Sonntag") भनेर शुक्रबार साँझ ६ बजे साँचो ल्याउने लेखेका छन्।',
            },
          },
        ],
      },
      {
        teil: 2,
        title: 'Webseiten & Anzeigen',
        suggestedMin: 8,
        directionsDe: 'Lesen Sie die Aufgaben 6 bis 10 und die Webseiten (a und b). Welche Webseite passt? Kreuzen Sie an: a oder b.',
        beispiel: {
          num: '0',
          format: 'mc2',
          prompt: 'Sie möchten am Sonntag frische Brötchen kaufen. Welche Webseite passt?',
          options: [
            { key: 'a', label: 'a', text: '0a · www.baeckerei-korn.de (Mo–Sa geöffnet)' },
            { key: 'b', label: 'b', text: '0b · www.sonntags-baecker.de (auch sonntags 7–11 Uhr)' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Webseiten & Hinweise',
            cards: [
              {
                key: '1a',
                title: 'www.stadt-wohnen-sued.de',
                meta: 'Aufgabe 6 · Anzeige a',
                de: 'Helle 2-Zimmer-Wohnung im 3. Stock! 52 qm, große Küche, sonniger Balkon, ruhige Straße. Miete: 650 Euro im Monat (warm). Frei ab 1. Juli. Tel.: 030 / 44 21 90.',
                marks: [
                  ['sonniger Balkon', 'answer'],
                  ['650 Euro im Monat', 'answer'],
                ],
              },
              {
                key: '1b',
                title: 'www.zentral-apartments.de',
                meta: 'Aufgabe 6 · Anzeige b',
                de: 'Moderne 2-Zimmer-Wohnung direkt am Marktplatz! 60 qm, großes Wohnzimmer, neue Küche — leider ohne Balkon. Miete: 620 Euro im Monat. Frei ab sofort!',
                marks: [
                  ['leider ohne Balkon', 'trap'],
                  ['620 Euro im Monat', 'clue'],
                ],
              },
              {
                key: '2a',
                title: 'www.moebel-neu-design.de',
                meta: 'Aufgabe 7 · Webseite a',
                de: 'Schöne neue Möbel für Ihr Wohnzimmer! Moderne Sofas, Tische und Schränke direkt aus der Fabrik. Lieferung in drei Tagen. Hinweis: Wir verkaufen nur neue Möbel — keine gebrauchten Möbel.',
                marks: [
                  ['Möbel für Ihr Wohnzimmer', 'trap'],
                  ['keine gebrauchten Möbel', 'trap'],
                ],
              },
              {
                key: '2b',
                title: 'www.flohmarkt-nachbarn.de',
                meta: 'Aufgabe 7 · Webseite b',
                de: 'Gebrauchte Möbel von privat in Ihrer Nachbarschaft! Sofas ab 80 Euro, Tische, Stühle und Regale günstig zu kaufen. Selbst abholen oder kleine Lieferung im Stadtteil.',
                marks: [
                  ['Gebrauchte Möbel', 'answer'],
                  ['Sofas ab 80 Euro', 'answer'],
                  ['günstig zu kaufen', 'answer'],
                ],
              },
              {
                key: '3a',
                title: 'www.post-hauptstrasse.de',
                meta: 'Aufgabe 8 · Webseite a',
                de: 'Postfiliale Hauptstraße 19 — Briefe, Pakete und Briefmarken. Öffnungszeiten: Montag bis Freitag 8–18 Uhr, Samstag 9–12 Uhr. Sonntags geschlossen.',
                marks: [
                  ['Postfiliale', 'trap'],
                  ['Samstag 9–12 Uhr', 'trap'],
                ],
              },
              {
                key: '3b',
                title: 'www.paketshop-kiosk24.de',
                meta: 'Aufgabe 8 · Webseite b',
                de: 'Paketshop im Kiosk am Bahnhof! Pakete abgeben und abholen — schnell und ohne lange Wartezeit. Geöffnet: Montag bis Samstag 7–20 Uhr, Sonntag 9–14 Uhr.',
                marks: [
                  ['Pakete abgeben und abholen', 'answer'],
                  ['Montag bis Samstag 7–20 Uhr', 'answer'],
                ],
              },
              {
                key: '4a',
                title: 'www.baeckerei-lindenhof.de',
                meta: 'Aufgabe 9 · Webseite a',
                de: 'Bäckerei Lindenhof — Brot, Brötchen und frischer Kuchen jeden Tag! Montag bis Samstag 6–18 Uhr, Sonntag 7:30–11:30 Uhr. Auch Kaffee zum Mitnehmen!',
                marks: [
                  ['Brot, Brötchen und frischer Kuchen', 'answer'],
                  ['Sonntag 7:30–11:30 Uhr', 'answer'],
                ],
              },
              {
                key: '4b',
                title: 'www.cafe-suesse-pause.de',
                meta: 'Aufgabe 9 · Webseite b',
                de: 'Café Süße Pause — hausgemachter Kuchen und Torten! Dienstag bis Sonntag 13–19 Uhr geöffnet. Hinweis: Wir verkaufen kein Brot und keine Brötchen.',
                marks: [
                  ['13–19 Uhr geöffnet', 'trap'],
                  ['kein Brot und keine Brötchen', 'trap'],
                ],
              },
              {
                key: '5a',
                title: 'www.putzteam-sauber.de',
                meta: 'Aufgabe 10 · Webseite a',
                de: 'Umzugsreinigung in Ihrer Stadt! Sie ziehen aus? Wir putzen Ihre alte Wohnung sauber — Fenster, Küche und Bad. Termine auch am Samstag. Hinweis: Wir transportieren keine Möbel.',
                marks: [
                  ['putzen Ihre alte Wohnung sauber', 'trap'],
                  ['transportieren keine Möbel', 'trap'],
                ],
              },
              {
                key: '5b',
                title: 'www.transporte-fix.de',
                meta: 'Aufgabe 10 · Webseite b',
                de: 'Möbeltransport & Umzugshilfe! Zwei starke Helfer und ein großer Wagen bringen Ihre Möbel sicher in die neue Wohnung. Termine von Montag bis Samstag, auf Wunsch auch sonntags.',
                marks: [
                  ['Möbeltransport & Umzugshilfe', 'answer'],
                  ['Montag bis Samstag, auf Wunsch auch sonntags', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc2',
            prompt: 'Sie suchen eine Wohnung mit Balkon für höchstens 700 Euro im Monat. Welche Anzeige passt?',
            options: [
              { key: 'a', label: 'a', text: '1a · www.stadt-wohnen-sued.de' },
              { key: 'b', label: 'b', text: '1b · www.zentral-apartments.de' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ohne-Balkon-Falle',
              en: 'Missing-feature trap ("ohne Balkon")',
              ne: 'चाहिएको सुविधा नभएको ("ohne Balkon") जाल',
            },
            evidence: 'sonniger Balkon, ruhige Straße. Miete: 650 Euro im Monat (warm).',
            explain: {
              en: '1b is slightly cheaper (620 Euro) but has no balcony ("ohne Balkon"). 1a has a sunny balcony and costs 650 Euro, which is under 700 Euro.',
              ne: '१b अलि सस्तो (६२० युरो) भए पनि बार्दली छैन ("ohne Balkon")। १a मा घमाइलो बार्दली छ र भाडा ६५० युरो (७०० भित्रै) छ।',
            },
          },
          {
            num: 7,
            format: 'mc2',
            prompt: 'Sie möchten gebrauchte Möbel für Ihr Wohnzimmer günstig kaufen. Welche Webseite passt?',
            options: [
              { key: 'a', label: 'a', text: '2a · www.moebel-neu-design.de' },
              { key: 'b', label: 'b', text: '2b · www.flohmarkt-nachbarn.de' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Neu-vs.-Gebraucht-Falle',
              en: 'New-vs.-used condition trap',
              ne: 'नयाँ र पुरानो सामानको जाल',
            },
            evidence: 'Gebrauchte Möbel von privat in Ihrer Nachbarschaft! Sofas ab 80 Euro, Tische, Stühle und Regale günstig zu kaufen.',
            explain: {
              en: '2a repeats "Möbel für Ihr Wohnzimmer" but only sells new items ("keine gebrauchten Möbel"). 2b offers cheap used sofas and tables.',
              ne: '२a मा "Wohnzimmer" शब्द मिले पनि पुरानो फर्निचर बेच्दैन ("keine gebrauchten Möbel")। २b मा सस्तोमा प्रयोग गरिएको सोफा र टेबुल पाइन्छ।',
            },
          },
          {
            num: 8,
            format: 'mc2',
            prompt: 'Sie möchten am Samstagnachmittag um 15 Uhr ein Paket zur Post bringen. Welche Webseite passt?',
            options: [
              { key: 'a', label: 'a', text: '3a · www.post-hauptstrasse.de' },
              { key: 'b', label: 'b', text: '3b · www.paketshop-kiosk24.de' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Öffnungszeiten-Falle',
              en: 'Saturday closing-time trap',
              ne: 'शनिबार बन्द हुने समयको जाल',
            },
            evidence: 'Pakete abgeben und abholen — schnell und ohne lange Wartezeit. Geöffnet: Montag bis Samstag 7–20 Uhr, Sonntag 9–14 Uhr.',
            explain: {
              en: 'The main post office (3a) closes at 12:00 on Saturday. The parcel shop at the station (3b) stays open until 20:00, so 15:00 works.',
              ne: 'मुख्य पोस्ट अफिस (३a) शनिबार दिउँसो १२ बजे नै बन्द हुन्छ। स्टेशनको प्याकेट पसल (३b) बेलुका ८ बजेसम्म खुला भएकाले ३ बजे बुझाउन मिल्छ।',
            },
          },
          {
            num: 9,
            format: 'mc2',
            prompt: 'Sie möchten am Sonntagmorgen frische Brötchen und Kuchen kaufen. Welche Webseite passt?',
            options: [
              { key: 'a', label: 'a', text: '4a · www.baeckerei-lindenhof.de' },
              { key: 'b', label: 'b', text: '4b · www.cafe-suesse-pause.de' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Tageszeit- & Sortiments-Falle',
              en: 'Morning-hours & no-rolls trap',
              ne: 'बिहानको समय र पाउरोटी नपाइने जाल',
            },
            evidence: 'Brot, Brötchen und frischer Kuchen jeden Tag! Montag bis Samstag 6–18 Uhr, Sonntag 7:30–11:30 Uhr.',
            explain: {
              en: '4b only opens at 13:00 (afternoon) and sells no bread rolls ("keine Brötchen"). 4a sells both rolls and cake on Sunday morning.',
              ne: '४b दिउँसो १ बजे मात्र खुल्छ र पाउरोटी बेच्दैन ("keine Brötchen")। ४a आइतबार बिहान ७:३० देखि ११:३० सम्म खुल्छ र दुवै पाइन्छ।',
            },
          },
          {
            num: 10,
            format: 'mc2',
            prompt: 'Sie ziehen um und brauchen am Samstag Hilfe für Ihre Möbel. Welche Webseite passt?',
            options: [
              { key: 'a', label: 'a', text: '5a · www.putzteam-sauber.de' },
              { key: 'b', label: 'b', text: '5b · www.transporte-fix.de' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Reinigungs-vs.-Transport-Falle',
              en: 'Cleaning-vs.-moving trap',
              ne: 'सफाइ र सामान सार्ने सेवाको जाल',
            },
            evidence: 'Möbeltransport & Umzugshilfe! Zwei starke Helfer und ein großer Wagen bringen Ihre Möbel sicher in die neue Wohnung. Termine von Montag bis Samstag',
            explain: {
              en: '5a has "Umzug" and "Samstag" but only cleans apartments ("transportieren keine Möbel"). 5b moves furniture with helpers and a van.',
              ne: '५a मा "Umzug" र "Samstag" देखिए पनि त्यो घर सफा गर्ने सेवा मात्र हो ("transportieren keine Möbel")। ५b ले फर्निचर सार्ने काम गर्छ।',
            },
          },
        ],
      },
      {
        teil: 3,
        title: 'Schilder & Hinweise',
        suggestedMin: 9,
        directionsDe: 'Lesen Sie die fünf Schilder (11 bis 15) und die Sätze. Kreuzen Sie an: Richtig oder Falsch.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Im Treppenhaus darf man Fahrräder abstellen.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Falsch',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Schilder im Alltag',
            cards: [
              {
                key: '11',
                title: 'HAUSORDNUNG — RUHEZEITEN',
                meta: 'Aushang im Hausflur',
                de: 'Liebe Mieterinnen und Mieter! Ab 22 Uhr bis 7 Uhr morgens bitte leise sein: keine laute Musik und keine Waschmaschine! Auch am Sonntag den ganzen Tag bitte keine Waschmaschine anmachen. Vielen Dank! Ihre Hausverwaltung',
                marks: [
                  ['Ab 22 Uhr bis 7 Uhr morgens', 'clue'],
                  ['Auch am Sonntag den ganzen Tag bitte keine Waschmaschine anmachen', 'answer'],
                ],
              },
              {
                key: '12',
                title: 'BÄCKEREI SONNENSCHEIN — BEZAHLEN',
                meta: 'Schild an der Kasse',
                de: 'Liebe Kunden! Bei uns können Sie gern mit Karte bezahlen — aber erst ab 10 Euro. Unter 10 Euro nehmen wir leider nur Bargeld. Ein Geldautomat ist direkt nebenan bei der Sparkasse.',
                marks: [
                  ['gern mit Karte bezahlen', 'trap'],
                  ['aber erst ab 10 Euro', 'answer'],
                  ['Unter 10 Euro nehmen wir leider nur Bargeld', 'answer'],
                ],
              },
              {
                key: '13',
                title: 'PAKET ABHOLEN — BITTE BEACHTEN',
                meta: 'Hinweis am Postschalter',
                de: 'Sie möchten ein Paket abholen? Bitte zeigen Sie immer Ihren Pass oder Ihren Personalausweis! Ohne Ausweis können wir kein Paket ausgeben. Wenn Sie ein Paket für eine andere Person abholen, bringen Sie bitte auch einen Brief mit Unterschrift mit.',
                marks: [
                  ['Bitte zeigen Sie immer Ihren Pass oder Ihren Personalausweis!', 'answer'],
                  ['Ohne Ausweis können wir kein Paket ausgeben', 'answer'],
                ],
              },
              {
                key: '14',
                title: 'KUNDENPARKPLATZ MÖBEL-WELT',
                meta: 'Schild auf dem Parkplatz',
                de: 'Parken für unsere Kunden: Die ersten zwei Stunden sind kostenlos! Ab der dritten Stunde kostet jede Stunde 3 Euro. Bitte ziehen Sie an der Einfahrt ein Ticket und bezahlen Sie vor der Ausfahrt am Automaten im Erdgeschoss.',
                marks: [
                  ['Die ersten zwei Stunden sind kostenlos!', 'answer'],
                  ['Ab der dritten Stunde kostet jede Stunde 3 Euro', 'trap'],
                ],
              },
              {
                key: '15',
                title: 'REGAL ZU VERSCHENKEN!',
                meta: 'Zettel am Schwarzen Brett im Haus',
                de: 'Hallo liebe Nachbarn! Wir kaufen ein neues Regal und brauchen unser altes weißes Bücherregal (120 cm hoch) nicht mehr. Es ist noch sehr gut und kostet nichts! Wer es haben möchte, kann heute oder morgen ab 18 Uhr bei Familie Weber im 2. Stock links klingeln.',
                marks: [
                  ['weißes Bücherregal', 'clue'],
                  ['kostet nichts!', 'answer'],
                  ['bei Familie Weber im 2. Stock links', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'rf',
            prompt: 'Am Sonntag darf man im Haus die Waschmaschine nicht anmachen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Zusatz-Regel-Falle',
              en: 'Extra Sunday-rule check',
              ne: 'आइतबारको थप नियमको जाँच',
            },
            evidence: 'Auch am Sonntag den ganzen Tag bitte keine Waschmaschine anmachen.',
            explain: {
              en: 'Beyond the nightly quiet hours (22:00–7:00), the notice explicitly bans running the washing machine all day Sunday.',
              ne: 'राति १० देखि बिहान ७ बाहेक आइतबार दिनभरि पनि वासिङ मेसिन चलाउन नपाइने स्पष्ट लेखिएको छ।',
            },
          },
          {
            num: 12,
            format: 'rf',
            prompt: 'Wenn man für 4 Euro Brötchen kauft, kann man mit Karte bezahlen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Mindestbetrag-Falle',
              en: 'Minimum-amount trap ("erst ab 10 Euro")',
              ne: 'न्यूनतम रकम ("erst ab 10 Euro") को जाल',
            },
            evidence: 'Bei uns können Sie gern mit Karte bezahlen — aber erst ab 10 Euro. Unter 10 Euro nehmen wir leider nur Bargeld.',
            explain: {
              en: '4 Euro is under 10 Euro, and under 10 Euro the bakery only accepts cash (Bargeld), not card.',
              ne: '४ युरो १० युरोभन्दा कम हो, र १० युरोभन्दा कममा बेकरीले नगद (Bargeld) मात्र लिन्छ, कार्ड होइन।',
            },
          },
          {
            num: 13,
            format: 'rf',
            prompt: 'Um ein Paket abzuholen, braucht man einen Ausweis.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Pflicht-Hinweis',
              en: 'Mandatory ID rule',
              ne: 'अनिवार्य परिचयपत्र नियम',
            },
            evidence: 'Bitte zeigen Sie immer Ihren Pass oder Ihren Personalausweis! Ohne Ausweis können wir kein Paket ausgeben.',
            explain: {
              en: 'The sign states clearly that you must always show a passport or ID card — without ID, no parcel is handed over.',
              ne: 'सूचनामा सधैँ पासपोर्ट वा परिचयपत्र देखाउनुपर्ने र परिचयपत्रबिना प्याकेट नदिइने स्पष्ट लेखिएको छ।',
            },
          },
          {
            num: 14,
            format: 'rf',
            prompt: 'Kunden müssen schon für die erste Stunde Parken bezahlen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Kostenlos-vs.-Preis-Falle',
              en: 'Free-hours vs. hourly-fee trap',
              ne: 'निःशुल्क र शुल्क लाग्ने समयको जाल',
            },
            evidence: 'Die ersten zwei Stunden sind kostenlos! Ab der dritten Stunde kostet jede Stunde 3 Euro.',
            explain: {
              en: 'The 3 Euro fee starts from the third hour ("Ab der dritten Stunde"). The first two hours are completely free.',
              ne: '३ युरो शुल्क तेस्रो घण्टादेखि मात्र लाग्छ ("Ab der dritten Stunde")। सुरुको दुई घण्टा पार्किङ निःशुल्क छ।',
            },
          },
          {
            num: 15,
            format: 'rf',
            prompt: 'Nachbarn können das weiße Regal kostenlos bei Familie Weber abholen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Kostenlos-Paraphrase',
              en: 'Free-item paraphrase ("zu verschenken / kostet nichts")',
              ne: 'निःशुल्क शब्दको अर्थ ("zu verschenken / kostet nichts")',
            },
            evidence: 'Es ist noch sehr gut und kostet nichts!',
            explain: {
              en: '"Zu verschenken" (to give away) and "kostet nichts" (costs nothing) both mean kostenlos (free).',
              ne: '"Zu verschenken" (सित्तैमा दिने) र "kostet nichts" (पैसा लाग्दैन) को अर्थ निःशुल्क (kostenlos) नै हो।',
            },
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SCHREIBEN — 2 Teile (T1: Formular · T2: Kurze Mitteilung ~30 Wörter)
  // ═══════════════════════════════════════════════════════════════════════════
  schreiben: {
    minutes: 20,
    parts: [
      {
        teil: 1,
        taskType: 'form',
        title: 'Formular ausfüllen',
        suggestedMin: 8,
        pointsLabel: '5 Punkte',
        directionsDe: 'Lesen Sie den Text und ergänzen Sie die fünf fehlenden Informationen im Formular.',
        scenario: {
          de: 'Ihr Freund Nabin Tamang wohnt jetzt neu in Köln, in der Mozartstraße 16 (Postleitzahl 50674). Vorher hat er in Bonn in der Schillerstraße 8 (Postleitzahl 53111) gewohnt. Er kauft im Möbelhaus „Wohnen & Mehr“ ein Bett und einen Schrank. Am 13. April muss Nabin noch den ganzen Tag arbeiten, deshalb möchte er die Lieferung am 14. April bekommen. Seine neue Wohnung ist im dritten Stock und hat leider keinen Aufzug. Nabin möchte nicht bar bezahlen, sondern mit Bankkarte. Helfen Sie Ihrem Freund und füllen Sie das Formular aus.',
          marks: [
            ['Mozartstraße 16', 'answer'],
            ['50674', 'answer'],
            ['Schillerstraße 8', 'trap'],
            ['53111', 'trap'],
            ['Am 13. April', 'trap'],
            ['am 14. April', 'answer'],
            ['leider keinen Aufzug', 'answer'],
            ['nicht bar bezahlen', 'trap'],
            ['mit Bankkarte', 'answer'],
          ],
        },
        formTitle: 'Möbelhaus „Wohnen & Mehr“ — Lieferformular',
        givenRows: [
          { num: '0', label: 'Familienname, Vorname', value: 'Tamang, Nabin' },
          { num: '0', label: 'Wohnort', value: 'Köln' },
        ],
        fields: [
          {
            num: 1,
            label: 'Straße, Hausnummer',
            kind: 'text',
            answer: 'Mozartstraße 16',
            accepted: ['Mozartstraße 16', 'Mozartstrasse 16', 'Mozartstr. 16'],
            why: {
              en: 'Write his new Cologne street and house number ("Mozartstraße 16"). Schillerstraße 8 was his old address in Bonn.',
              ne: 'कोलोनको नयाँ सडक र घर नम्बर ("Mozartstraße 16") लेख्नुहोस्। Schillerstraße 8 बोनको पुरानो ठेगाना हो।',
            },
          },
          {
            num: 2,
            label: 'Postleitzahl (PLZ)',
            kind: 'text',
            answer: '50674',
            accepted: ['50674'],
            why: {
              en: '50674 is the postcode for his new apartment in Cologne. 53111 belongs to his old apartment in Bonn.',
              ne: '५०६७४ कोलोनको नयाँ फ्ल्याटको पोस्टकोड हो। ५३१११ बोनको पुरानो ठेगानाको हो।',
            },
          },
          {
            num: 3,
            label: 'Lieferdatum',
            kind: 'text',
            answer: '14. April',
            accepted: ['14. April', '14.04.', '14.04', '14.4.', '14.4', '14 April'],
            why: {
              en: 'He works all day on 13 April ("Am 13. April muss Nabin noch den ganzen Tag arbeiten"), so delivery is on 14 April.',
              ne: '१३ अप्रिलमा दिनभरि काम भएकाले उनले डेलिभरी १४ अप्रिलमा ("am 14. April") मागेका छन्।',
            },
          },
          {
            num: 4,
            label: 'Aufzug im Haus?',
            kind: 'choice',
            choices: ['Ja', 'Nein'],
            answer: 'Nein',
            accepted: ['Nein'],
            why: {
              en: 'The text states "hat leider keinen Aufzug" (unfortunately has no elevator), so mark Nein.',
              ne: 'पाठमा "leider keinen Aufzug" (लिफ्ट छैन) लेखिएको छ, त्यसैले Nein छान्नुहोस्।',
            },
          },
          {
            num: 5,
            label: 'Zahlungsweise',
            kind: 'choice',
            choices: ['Bar', 'Bankkarte'],
            answer: 'Bankkarte',
            accepted: ['Bankkarte'],
            why: {
              en: 'Watch the negation: "nicht bar bezahlen, sondern mit Bankkarte" — cross Bankkarte.',
              ne: 'नकार ध्यान दिनुहोस्: "nicht bar bezahlen, sondern mit Bankkarte" — त्यसैले Bankkarte मा चिन्ह लगाउनुहोस्।',
            },
          },
        ],
      },
      {
        teil: 2,
        taskType: 'message',
        title: 'Kurze Mitteilung',
        suggestedMin: 12,
        targetWords: 30,
        minWordsKillSwitch: 15,
        pointsLabel: '10 Punkte',
        register: 'Sie',
        directionsDe: 'Sie haben in der Zeitung eine Anzeige für eine Zwei-Zimmer-Wohnung gelesen. Schreiben Sie eine E-Mail an den Vermieter, Herrn Brandt. Schreiben Sie zu jedem Punkt ein bis zwei Sätze (ca. 30 Wörter). Vergessen Sie Anrede und Gruß nicht.',
        bullets: [
          {
            de: 'Warum schreiben Sie? (Interesse an der Wohnung)',
            en: 'Why are you writing? (interest in the apartment)',
            ne: 'तपाईं किन लेख्दै हुनुहुन्छ? (फ्ल्याटमा चासो)',
          },
          {
            de: 'Fragen Sie: Wie viel kostet die Wohnung im Monat?',
            en: 'Ask: how much does the apartment cost per month?',
            ne: 'सोध्नुहोस्: फ्ल्याटको मासिक भाडा कति हो?',
          },
          {
            de: 'Bitten Sie um einen Termin: Wann können Sie die Wohnung ansehen?',
            en: 'Ask for an appointment: when can you view the apartment?',
            ne: 'समय माग्नुहोस्: तपाईं कहिले फ्ल्याट हेर्न आउन सक्नुहुन्छ?',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung (3 Punkte × 3)',
            en: 'Cover all three bullets clearly (reason for writing, monthly rent question, viewing appointment question). Skipping one bullet loses 3 full points.',
            ne: 'तीनै बुँदा स्पष्ट लेख्नुहोस् (लेख्नुको कारण, मासिक भाडाको प्रश्न, र फ्ल्याट हेर्ने समयको प्रश्न)। १ बुँदा छुटे सिधै ३ अंक घट्छ।',
          },
          {
            criterion: 'Anrede & Gruß (Register Sie)',
            en: 'Use formal "Sehr geehrter Herr Brandt," and "Mit freundlichen Grüßen" plus your full name, and keep "Sie / Ihre" throughout.',
            ne: 'औपचारिक सुरुवात "Sehr geehrter Herr Brandt," र अन्त्य "Mit freundlichen Grüßen" पछि पूरा नाम लेख्नुहोस् अनि पूरै इमेलमा "Sie / Ihre" राख्नुहोस्।',
          },
          {
            criterion: 'Sprache, Satzbau & Zeichen',
            en: 'Use short, correct A1 sentences with verb-second word order, capitalized nouns, and a question mark (?) after each question.',
            ne: 'छोटा र शुद्ध A1 वाक्य लेख्नुहोस्, सबै नाम ठूलो अक्षरमा राख्नुहोस् र हरेक प्रश्नको अन्त्यमा प्रश्नचिन्ह (?) नबिर्सनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrter Herr Brandt,\n\nich habe Ihre Anzeige gelesen und interessiere mich sehr für die Zwei-Zimmer-Wohnung. Wie viel kostet die Wohnung im Monat mit Nebenkosten? Wann kann ich die Wohnung ansehen?\n\nVielen Dank für Ihre Antwort!\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrter Herr Brandt,', 'clue'],
            ['interessiere mich sehr für die Zwei-Zimmer-Wohnung', 'answer'],
            ['Wie viel kostet die Wohnung im Monat mit Nebenkosten?', 'answer'],
            ['Wann kann ich die Wohnung ansehen?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10: Formal Sie greeting and sign-off, states clear interest in the apartment (bullet 1), asks the monthly price (bullet 2), asks for a viewing time (bullet 3), clean A1 sentences (~32 body words).',
            ne: 'पूरा १०/१०: औपचारिक "Sie" सुरुवात र अन्त्य, फ्ल्याटमा चासो स्पष्ट छ (बुँदा १), मासिक भाडा सोधेको छ (बुँदा २), हेर्ने समय मागेको छ (बुँदा ३), र वाक्य छोटा अनि शुद्ध छन्।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Brandt,\n\nich suche eine Wohnung und möchte deine Wohnung mieten. Was kostet das im Monat. Ich komme am Samstag vorbei.\n\nTschüss,\nLakshmi',
          marks: [
            ['Hallo Brandt,', 'trap'],
            ['deine Wohnung', 'trap'],
            ['Was kostet das im Monat.', 'trap'],
            ['Ich komme am Samstag vorbei.', 'trap'],
            ['Tschüss,', 'trap'],
          ],
          why: {
            en: 'Loses 3.5 points: uses informal "Hallo Brandt", "deine", and "Tschüss" to a landlord, forgets the question mark after the price question, and announces a visit instead of asking for a viewing appointment.',
            ne: '३.५ अंक काटिन्छ: घरबेटीलाई अनौपचारिक "Hallo Brandt", "deine" र "Tschüss" लेख्यो, प्रश्नपछि प्रश्नचिन्ह (?) छुटायो, अनि समय माग्नुको सट्टा शनिबार आउँछु भनेर आफैँ भन्यो।',
          },
        },
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SPRECHEN — 3 Teile (T1: Vorstellen · T2: Wortkarten · T3: Bildkarten)
  // ═══════════════════════════════════════════════════════════════════════════
  sprechen: {
    prepMin: 0,
    parts: [
      {
        teil: 1,
        title: 'Sich vorstellen',
        cardType: 'intro',
        prepMin: 0,
        speakMin: 3,
        modeLabel: {
          en: 'Self-intro & spelling',
          ne: 'परिचय र हिज्जे',
        },
        directionsDe: 'Stellen Sie sich kurz vor. Danach bittet die Prüferin oder der Prüfer Sie, ein Wort zu buchstabieren und eine Telefonnummer zu nennen.',
        promptTitle: 'Stichwörter: Sich vorstellen',
        cards: [
          {
            head: 'Name · Alter · Land · Wohnort',
            prompt: 'Name? · Alter? · Land? · Wohnort?',
            cue: 'Ich heiße … / Ich bin … Jahre alt. / Ich komme aus … / Ich wohne in …',
          },
          {
            head: 'Sprachen · Beruf · Hobby',
            prompt: 'Sprachen? · Beruf? · Hobby?',
            cue: 'Ich spreche … / Ich bin … / In meiner Freizeit …',
          },
          {
            head: 'Buchstabieren',
            prompt: 'Familienname oder Straße buchstabieren',
            cue: 'Gern: S, H, R, E, S, T, H, A.',
          },
          {
            head: 'Telefonnummer',
            prompt: 'Handynummer oder Telefonnummer sagen',
            cue: 'Meine Nummer ist null, eins, sieben, …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha! Können Sie bitte Ihren Familiennamen buchstabieren?',
            en: 'Thank you, Ms. Shrestha! Could you please spell your surname?',
            ne: 'धन्यवाद, श्रेष्ठ जी! कृपया तपाईंको थर अक्षर-अक्षर गरेर भन्नुहोस् त?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Und wie ist bitte Ihre Telefonnummer?',
            en: 'And what is your phone number, please?',
            ne: 'अनि तपाईंको फोन नम्बर कति हो, कृपया?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Guten Tag! Ich heiße Lakshmi Shrestha und bin 20 Jahre alt. Ich komme aus Nepal und wohne in Kathmandu. Ich spreche Nepali, Englisch und ein bisschen Deutsch. Ich bin Studentin. In meiner Freizeit koche ich gern und gehe gern auf dem Markt einkaufen.',
            marks: [
              ['Lakshmi Shrestha', 'answer'],
              ['20 Jahre alt', 'answer'],
              ['aus Nepal', 'answer'],
              ['in Kathmandu', 'answer'],
              ['Nepali, Englisch und ein bisschen Deutsch', 'answer'],
              ['Studentin', 'answer'],
              ['koche ich gern', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha. Können Sie bitte Ihren Nachnamen buchstabieren und Ihre Telefonnummer sagen?',
            marks: [
              ['Nachnamen buchstabieren', 'clue'],
              ['Telefonnummer sagen', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, gern: S, H, R, E, S, T, H, A.',
            marks: [
              ['S, H, R, E, S, T, H, A', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Und meine Telefonnummer ist null, eins, sieben, sechs, drei, vier, zwei, acht, fünf, null.',
            marks: [
              ['null, eins, sieben, sechs, drei, vier, zwei, acht, fünf, null', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Speak slowly when spelling so E ("eh"), I ("ee"), and H ("ha") stay clear, and say your phone number one digit at a time so you never swap tens and ones.',
          ne: 'हिज्जे गर्दा बिस्तारै बोल्नुहोस् ताकि E (ए), I (ई) र H (हा) स्पष्ट सुनियोस्, अनि फोन नम्बर एक-एक अङ्क गरेर भन्नुहोस्।',
        },
      },
      {
        teil: 2,
        title: 'Um Informationen bitten',
        cardType: 'word-cards',
        prepMin: 0,
        speakMin: 6,
        modeLabel: {
          en: 'Word cards Q&A',
          ne: 'शब्द कार्ड प्रश्नोत्तर',
        },
        directionsDe: 'Ziehen Sie eine Wortkarte zum Thema „Wohnen & Einkaufen“. Stellen Sie Ihrer Partnerin oder Ihrem Partner eine Frage und antworten Sie auf ihre oder seine Frage.',
        promptTitle: 'Themenkarten: Wohnen & Einkaufen',
        cards: [
          {
            head: 'Thema: Wohnen',
            prompt: 'Balkon?',
            cue: 'Hat Ihre Wohnung einen Balkon?',
          },
          {
            head: 'Thema: Wohnen',
            prompt: 'Miete?',
            cue: 'Wie hoch ist Ihre Miete im Monat?',
          },
          {
            head: 'Thema: Einkaufen',
            prompt: 'Bäckerei?',
            cue: 'Wo gibt es hier eine gute Bäckerei?',
          },
          {
            head: 'Thema: Einkaufen',
            prompt: 'Möbel?',
            cue: 'Wo kaufen Sie Ihre Möbel?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Tim)',
            gender: 'male',
            de: 'Hat Ihre Wohnung einen Balkon?',
            en: 'Does your apartment have a balcony?',
            ne: 'तपाईंको फ्ल्याटमा बार्दली छ?',
          },
          {
            speaker: 'Partner (Tim)',
            gender: 'male',
            de: 'Wo kaufen Sie hier gern Ihre Möbel?',
            en: 'Where do you like to buy your furniture here?',
            ne: 'तपाईं यहाँ फर्निचर कता किन्नुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Entschuldigung, wo gibt es hier in der Nähe eine gute Bäckerei?',
            marks: [
              ['wo gibt es', 'clue'],
              ['eine gute Bäckerei?', 'answer'],
            ],
          },
          {
            speaker: 'Tim',
            gender: 'male',
            de: 'Gleich hier um die Ecke in der Parkstraße ist eine sehr gute Bäckerei. Sie öffnet schon um 6 Uhr.',
            marks: [
              ['in der Parkstraße', 'answer'],
              ['öffnet schon um 6 Uhr', 'answer'],
            ],
          },
          {
            speaker: 'Tim',
            gender: 'male',
            de: 'Und eine Frage zum Wohnen: Hat Ihre Wohnung einen Balkon?',
            marks: [
              ['Hat Ihre Wohnung', 'clue'],
              ['einen Balkon?', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, meine Wohnung hat einen kleinen Balkon. Im Sommer trinke ich dort morgens gern Tee.',
            marks: [
              ['einen kleinen Balkon', 'answer'],
              ['trinke ich dort morgens gern Tee', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Always tie the keyword on the card to the theme ("Einkaufen" + "Bäckerei", "Wohnen" + "Balkon") and reply in a complete sentence instead of just "Ja" or "Nein".',
          ne: 'कार्डको शब्दलाई मुख्य विषयसँग जोड्नुहोस् ("Einkaufen" + "Bäckerei", "Wohnen" + "Balkon") र "Ja" वा "Nein" मात्र नभनी पूरा वाक्यमा जवाफ दिनुहोस्।',
        },
      },
      {
        teil: 3,
        title: 'Bitten formulieren',
        cardType: 'picture-cards',
        prepMin: 0,
        speakMin: 6,
        modeLabel: {
          en: 'Polite requests',
          ne: 'विनम्र अनुरोध',
        },
        directionsDe: 'Ziehen Sie eine Bildkarte. Formulieren Sie eine höfliche Bitte für Ihre Partnerin oder Ihren Partner und reagieren Sie auf ihre oder seine Bitte.',
        promptTitle: 'Bildkarten: Bitten zu Hause & in der Nachbarschaft',
        cards: [
          {
            head: 'Bildkarte 1 · Paket',
            prompt: '[Bild: Ein großes, schweres Paket vor der Haustür]',
            cue: 'Können Sie mir bitte mit dem Paket helfen?',
          },
          {
            head: 'Bildkarte 2 · Brot',
            prompt: '[Bild: Ein frisches Brot auf dem Tisch]',
            cue: 'Geben Sie mir bitte das Brot?',
          },
          {
            head: 'Bildkarte 3 · Musik nach 22 Uhr',
            prompt: '[Bild: Durchgestrichene Musiknoten neben einer Uhr (22:00)]',
            cue: 'Machen Sie bitte die Musik leiser?',
          },
          {
            head: 'Bildkarte 4 · Briefmarke',
            prompt: '[Bild: Eine Briefmarke und ein Briefumschlag]',
            cue: 'Haben Sie bitte eine Briefmarke für mich?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partnerin (Lena)',
            gender: 'female',
            de: 'Entschuldigung, es ist schon nach 22 Uhr. Können Sie bitte die Musik leiser machen?',
            en: 'Excuse me, it is already past 10 p.m. Could you please turn the music down?',
            ne: 'माफ गर्नुहोस्, राति १० बजिसक्यो। कृपया गीतको आवाज अलि सानो बनाइदिन सक्नुहुन्छ?',
          },
          {
            speaker: 'Partnerin (Lena)',
            gender: 'female',
            de: 'Ich möchte einen Brief schicken. Haben Sie vielleicht eine Briefmarke für mich?',
            en: 'I want to send a letter. Do you maybe have a stamp for me?',
            ne: 'म एउटा चिठी पठाउन चाहन्छु। तपाईंसँग मेरा लागि एउटा हुलाक टिकट छ कि?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Entschuldigung, das Paket ist sehr schwer. Können Sie mir bitte helfen und die Tür aufhalten?',
            marks: [
              ['Können Sie mir bitte helfen', 'clue'],
              ['die Tür aufhalten?', 'answer'],
            ],
          },
          {
            speaker: 'Lena',
            gender: 'female',
            de: 'Ja, natürlich! Kein Problem, ich halte die Tür gern auf.',
            marks: [
              ['Ja, natürlich!', 'clue'],
              ['ich halte die Tür gern auf', 'answer'],
            ],
          },
          {
            speaker: 'Lena',
            gender: 'female',
            de: 'Entschuldigung, es ist schon nach 22 Uhr. Machen Sie bitte die Musik ein bisschen leiser?',
            marks: [
              ['nach 22 Uhr', 'clue'],
              ['Machen Sie bitte die Musik ein bisschen leiser?', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Oh, tut mir leid! Ich mache die Musik sofort leiser.',
            marks: [
              ['tut mir leid!', 'clue'],
              ['mache die Musik sofort leiser', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Always make a real polite request using "bitte" plus a verb ("Können Sie bitte…", "Machen Sie bitte…") — naming only the object ("Paket!") scores zero. Always react politely too.',
          ne: 'वस्तुको नाम मात्र ("Paket!") नभन्नुहोस् — सधैँ "bitte" र क्रिया जोडेर अनुरोध गर्नुहोस् ("Können Sie bitte…", "Machen Sie bitte…") अनि साथीको अनुरोधमा पनि विनम्र जवाफ दिनुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A1_02
