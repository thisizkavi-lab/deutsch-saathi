// Goethe-Zertifikat A1 (Start Deutsch 1) — Full Official-Length Exam Mock 04.
// Theme focus: Arbeit & Gesundheit (German course, office schedule, pharmacy, clinic sign, bus timetable, colleague message).
// Official structure: Hören 15 (6+4+5, 2x/1x/2x) · Lesen 15 (5+5+5) · Schreiben 2 (Form + 30w Message) · Sprechen 3 (0m prep).

export const MOCK_A1_04 = {
  id: 'a1-04',
  level: 'a1',
  title: 'Übungssatz 04 · Arbeit & Gesundheit',

  // ═══════════════════════════════════════════════════════════════════════════
  // HÖREN — 20 Min. (+ 5 Min. Übertragungszeit) · 15 Aufgaben (T1: 6 · T2: 4 · T3: 5)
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
        directionsDe: 'Was ist richtig? Kreuzen Sie an: a, b oder c. Sie hören jeden Text zweimal.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wann beginnt der Deutschkurs?',
          options: [
            { key: 'a', label: 'a', text: 'Um 8 Uhr 30.' },
            { key: 'b', label: 'b', text: 'Um 9 Uhr 00.' },
            { key: 'c', label: 'c', text: 'Um 9 Uhr 30.' },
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
                de: 'Guten Tag! Ich habe seit heute Morgen Kopfschmerzen. Haben Sie Tabletten für mich?',
                marks: [
                  ['Kopfschmerzen', 'clue'],
                ],
              },
              {
                speaker: 'Apotheker',
                gender: 'male',
                de: 'Ja, gern. Diese Tabletten helfen sehr gut. Bei starken Schmerzen nimmt man dreimal am Tag eine Tablette. Aber bei Ihnen sind die Schmerzen nicht so stark.',
                marks: [
                  ['Bei starken Schmerzen', 'clue'],
                  ['dreimal am Tag', 'trap'],
                  ['nicht so stark', 'clue'],
                ],
              },
              {
                speaker: 'Apotheker',
                gender: 'male',
                de: 'Nehmen Sie bitte morgens und abends eine Tablette, also zweimal am Tag. Einmal am Tag ist zu wenig.',
                marks: [
                  ['morgens und abends', 'clue'],
                  ['zweimal am Tag', 'answer'],
                  ['Einmal am Tag ist zu wenig', 'trap'],
                ],
              },
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Alles klar, zweimal am Tag. Vielen Dank!',
                marks: [],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Wie oft soll die Frau die Tabletten nehmen?',
                options: [
                  { key: 'a', label: 'a', text: 'Einmal am Tag.' },
                  { key: 'b', label: 'b', text: 'Zweimal am Tag.' },
                  { key: 'c', label: 'c', text: 'Dreimal am Tag.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zahlen- & Bedingungs-Falle',
                  en: 'Number & condition trap',
                  ne: 'अङ्क र सर्तको जाल',
                },
                evidence: 'Nehmen Sie bitte morgens und abends eine Tablette, also zweimal am Tag.',
                explain: {
                  en: 'All three numbers appear in the audio: three times is only for strong pain, once is too little, and twice a day (morning and evening) is the advice for her.',
                  ne: 'अडियोमा तीनै अङ्क आउँछन्: तीन पटक कडा दुखाइमा मात्र हो, एक पटक कम हुन्छ, र उनको लागि बिहान–बेलुका गरेर दिनमा दुई पटक ("zweimal am Tag") सही उत्तर हो।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Guten Morgen, Frau Neumann! Haben wir unseren Termin heute wieder in Raum 12?',
                marks: [
                  ['in Raum 12?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Neumann',
                gender: 'female',
                de: 'Nein, leider nicht. In Raum 12 ist heute der Deutschkurs für die neuen Kollegen. Und Raum 21 ist zu klein für acht Personen.',
                marks: [
                  ['In Raum 12 ist heute der Deutschkurs', 'trap'],
                  ['Raum 21 ist zu klein', 'trap'],
                ],
              },
              {
                speaker: 'Frau Neumann',
                gender: 'female',
                de: 'Wir gehen heute in Raum 32 im dritten Stock. Dort gibt es einen großen Tisch.',
                marks: [
                  ['in Raum 32 im dritten Stock', 'answer'],
                ],
              },
              {
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Super, danke! Dann komme ich gleich in den dritten Stock.',
                marks: [],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wo ist der Termin heute?',
                options: [
                  { key: 'a', label: 'a', text: 'In Raum 12.' },
                  { key: 'b', label: 'b', text: 'In Raum 21.' },
                  { key: 'c', label: 'c', text: 'In Raum 32.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Raumwechsel- & Zahlen-Falle',
                  en: 'Room-change & number trap',
                  ne: 'कोठा फेरिएको र अङ्कको जाल',
                },
                evidence: 'Wir gehen heute in Raum 32 im dritten Stock.',
                explain: {
                  en: 'Room 12 is busy with a German course and room 21 is too small. The meeting moves to room 32 on the third floor.',
                  ne: 'कोठा १२ मा जर्मन क्लास छ र कोठा २१ सानो छ। आजको भेटघाट तेस्रो तलाको कोठा ३२ ("Raum 32") मा हुन्छ।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Entschuldigung, ich bin neu im Deutschkurs A1. Was kostet bitte das Kursbuch?',
                marks: [
                  ['das Kursbuch?', 'clue'],
                ],
              },
              {
                speaker: 'Sekretärin',
                gender: 'female',
                de: 'Einen Moment. Kursbuch und Arbeitsbuch zusammen kosten 24 Euro. Das Kursbuch mit CD kostet 18 Euro.',
                marks: [
                  ['zusammen kosten 24 Euro', 'trap'],
                  ['mit CD kostet 18 Euro', 'trap'],
                ],
              },
              {
                speaker: 'Sekretärin',
                gender: 'female',
                de: 'Aber für Ihren Kurs brauchen Sie keine CD. Das Kursbuch allein kostet nur 14 Euro.',
                marks: [
                  ['brauchen Sie keine CD', 'clue'],
                  ['Kursbuch allein kostet nur 14 Euro', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Prima, dann nehme ich das Kursbuch für 14 Euro.',
                marks: [
                  ['für 14 Euro', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Was kostet das Kursbuch für Lakshmi?',
                options: [
                  { key: 'a', label: 'a', text: '14 Euro.' },
                  { key: 'b', label: 'b', text: '18 Euro.' },
                  { key: 'c', label: 'c', text: '24 Euro.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Preis- & Paket-Falle',
                  en: 'Bundle vs. single-price trap',
                  ne: 'सेट र एक्लो मूल्यको जाल',
                },
                evidence: 'Das Kursbuch allein kostet nur 14 Euro.',
                explain: {
                  en: '24 Euro is for two books together and 18 Euro includes a CD she does not need. The coursebook on its own costs 14 Euro.',
                  ne: '२४ युरो दुईवटा किताबको जोडी मूल्य हो र १८ युरो सिडीसहित हो। लक्ष्मीलाई चाहिने कोर्सबुक मात्र १४ युरो ("nur 14 Euro") पर्छ।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Arzt',
                gender: 'male',
                de: 'Guten Tag, Herr Klein. Was fehlt Ihnen denn?',
                marks: [],
              },
              {
                speaker: 'Herr Klein',
                gender: 'male',
                de: 'Ich habe Fieber und starken Husten. Kann ich heute Nachmittag wieder ins Büro gehen?',
                marks: [
                  ['Fieber und starken Husten', 'clue'],
                  ['heute Nachmittag wieder ins Büro', 'trap'],
                ],
              },
              {
                speaker: 'Arzt',
                gender: 'male',
                de: 'Nein, das geht nicht! Sie dürfen heute und morgen nicht arbeiten und auch keinen Sport machen.',
                marks: [
                  ['nicht arbeiten', 'clue'],
                  ['keinen Sport machen', 'trap'],
                ],
              },
              {
                speaker: 'Arzt',
                gender: 'male',
                de: 'Bleiben Sie bitte drei Tage zu Hause und trinken Sie viel warmen Tee.',
                marks: [
                  ['zu Hause', 'answer'],
                  ['viel warmen Tee', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was soll Herr Klein jetzt machen?',
                options: [
                  { key: 'a', label: 'a', text: 'Heute Nachmittag ins Büro gehen.' },
                  { key: 'b', label: 'b', text: 'Zu Hause bleiben und viel Tee trinken.' },
                  { key: 'c', label: 'c', text: 'Morgen wieder Sport machen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinungs-Falle',
                  en: 'Negation trap',
                  ne: 'नकारको जाल',
                },
                evidence: 'Bleiben Sie bitte drei Tage zu Hause und trinken Sie viel warmen Tee.',
                explain: {
                  en: 'The doctor says no to work ("nicht arbeiten") and no to sports ("keinen Sport"). He tells Herr Klein to stay home and drink lots of warm tea.',
                  ne: 'डाक्टरले काम ("nicht arbeiten") र खेलकुद ("keinen Sport") दुवै नगर्न भनेका छन्। घरमै बसेर तातो चिया धेरै पिउन सल्लाह दिएका छन्।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Kommst du mit in die Kantine, Miriam? Heute gibt es Fisch mit Reis.',
                marks: [
                  ['Fisch mit Reis', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Fisch esse ich nicht so gern. Und gestern hatte ich schon Pizza.',
                marks: [
                  ['Fisch esse ich nicht so gern', 'trap'],
                  ['gestern hatte ich schon Pizza', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Heute ist es so kalt — ich nehme lieber eine warme Suppe mit Brot.',
                marks: [
                  ['eine warme Suppe mit Brot', 'answer'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Gute Idee, das nehme ich auch.',
                marks: [],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Was isst die Frau heute in der Mittagspause?',
                options: [
                  { key: 'a', label: 'a', text: 'Fisch mit Reis.' },
                  { key: 'b', label: 'b', text: 'Pizza.' },
                  { key: 'c', label: 'c', text: 'Suppe mit Brot.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zeit- & Vorlieben-Falle',
                  en: 'Past meal & dislike trap',
                  ne: 'पुरानो खाना र मन नपर्ने कुराको जाल',
                },
                evidence: 'ich nehme lieber eine warme Suppe mit Brot.',
                explain: {
                  en: 'She does not like fish, and pizza was yesterday. Today she chooses warm soup with bread.',
                  ne: 'उनलाई माछा खासै मन पर्दैन र पिज्जा हिजो खाइसकिन्। आज उनी तातो सुप र रोटी ("eine warme Suppe mit Brot") खान्छिन्।',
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
                de: 'Entschuldigung, wann fährt der nächste Bus Nummer 15 zum Krankenhaus?',
                marks: [
                  ['Bus Nummer 15 zum Krankenhaus', 'clue'],
                ],
              },
              {
                speaker: 'Frau',
                gender: 'female',
                de: 'Moment, ich schaue kurz auf den Fahrplan. Um 10 Uhr 35 fährt die Linie 12. Und der Bus um 10 Uhr 50 fährt nur bis zum Bahnhof.',
                marks: [
                  ['Um 10 Uhr 35 fährt die Linie 12', 'trap'],
                  ['10 Uhr 50 fährt nur bis zum Bahnhof', 'trap'],
                ],
              },
              {
                speaker: 'Frau',
                gender: 'female',
                de: 'Ihr Bus Nummer 15 zum Krankenhaus fährt schon um 10 Uhr 20 ab.',
                marks: [
                  ['Bus Nummer 15 zum Krankenhaus', 'clue'],
                  ['um 10 Uhr 20 ab', 'answer'],
                ],
              },
              {
                speaker: 'Mann',
                gender: 'male',
                de: 'Oh, das ist ja schon in fünf Minuten! Vielen Dank!',
                marks: [],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'mc3',
                prompt: 'Wann fährt der Bus zum Krankenhaus?',
                options: [
                  { key: 'a', label: 'a', text: 'Um 10 Uhr 20.' },
                  { key: 'b', label: 'b', text: 'Um 10 Uhr 35.' },
                  { key: 'c', label: 'c', text: 'Um 10 Uhr 50.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Linien- & Ziel-Falle',
                  en: 'Wrong bus line & destination trap',
                  ne: 'फरक बस लाइन र गन्तव्यको जाल',
                },
                evidence: 'Ihr Bus Nummer 15 zum Krankenhaus fährt schon um 10 Uhr 20 ab.',
                explain: {
                  en: '10:35 is a different bus (line 12) and 10:50 only goes to the station. Bus 15 to the hospital leaves at 10:20.',
                  ne: '१०:३५ मा लाइन १२ जान्छ र १०:५० को बस स्टेशनसम्म मात्र जान्छ। अस्पताल जाने बस १५ ठ्याक्कै १०:२० ("um 10 Uhr 20") मा छुट्छ।',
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
        directionsDe: 'Kreuzen Sie an: Richtig oder Falsch. Sie hören jeden Text einmal.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Die Praxis Dr. Lindner ist heute bis 18 Uhr geöffnet.',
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
                speaker: 'Durchsage im Bus',
                gender: 'female',
                de: 'Liebe Fahrgäste, eine wichtige Information! Am Krankenhaus gibt es heute ein Problem mit der Straße. Deshalb fährt der Bus Linie 8 heute nicht zum Krankenhaus.',
                marks: [
                  ['heute nicht zum Krankenhaus', 'answer'],
                ],
              },
              {
                speaker: 'Durchsage im Bus',
                gender: 'female',
                de: 'Bitte steigen Sie an der Haltestelle Marktplatz aus. Von dort gehen Sie fünf Minuten zu Fuß zum Krankenhaus.',
                marks: [
                  ['Haltestelle Marktplatz aus', 'clue'],
                  ['fünf Minuten zu Fuß', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Der Bus hält heute direkt vor dem Krankenhaus.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Verneinungs-Falle (1× hören)',
                  en: 'Negation trap (1 play only)',
                  ne: 'नकारको जाल (१ पटक मात्र सुन्ने)',
                },
                evidence: 'Deshalb fährt der Bus Linie 8 heute nicht zum Krankenhaus.',
                explain: {
                  en: 'Because of a road problem, bus line 8 does NOT go to the hospital today. Passengers must get off at Marktplatz and walk five minutes.',
                  ne: 'बाटोको समस्याले गर्दा आज बस लाइन ८ अस्पतालसम्म जाँदैन ("nicht zum Krankenhaus")। यात्रुहरू मार्क्टप्लाट्समा ओर्लेर ५ मिनेट हिँड्नुपर्छ।',
                },
              },
            ],
          },
          {
            label: 'Durchsage 2',
            turns: [
              {
                speaker: 'Durchsage in der Sprachschule',
                gender: 'male',
                de: 'Achtung, eine Durchsage für alle Teilnehmer im Deutschkurs A1 bei Frau Richter! Ihr Zimmer 204 im zweiten Stock ist heute zu kalt, die Heizung geht nicht.',
                marks: [
                  ['Zimmer 204 im zweiten Stock', 'trap'],
                  ['die Heizung geht nicht', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage in der Sprachschule',
                gender: 'male',
                de: 'Bitte kommen Sie heute alle in Zimmer 12 im Erdgeschoss. Vielen Dank!',
                marks: [
                  ['in Zimmer 12 im Erdgeschoss', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 8,
                format: 'rf',
                prompt: 'Der Deutschkurs A1 ist heute im Erdgeschoss.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Raumwechsel-Falle',
                  en: 'Room-relocation trap',
                  ne: 'कोठा सरेको जाल',
                },
                evidence: 'Bitte kommen Sie heute alle in Zimmer 12 im Erdgeschoss.',
                explain: {
                  en: 'The usual room 204 on the second floor has no heating, so today the class moves to room 12 on the ground floor ("Erdgeschoss").',
                  ne: 'दोस्रो तलाको नियमित कोठा २०४ मा हिटर चलेको छैन, त्यसैले आजको क्लास भुइँतलाको कोठा १२ ("im Erdgeschoss") मा सारिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Durchsage 3',
            turns: [
              {
                speaker: 'Durchsage in der Apotheke',
                gender: 'female',
                de: 'Liebe Kundinnen und Kunden der Bahnhof-Apotheke! Von Montag bis Donnerstag schließen wir um 19 Uhr.',
                marks: [
                  ['Montag bis Donnerstag', 'clue'],
                  ['um 19 Uhr', 'trap'],
                ],
              },
              {
                speaker: 'Durchsage in der Apotheke',
                gender: 'female',
                de: 'Aber heute, am Freitag, bleiben wir länger offen — heute sind wir bis 20 Uhr für Sie da!',
                marks: [
                  ['heute, am Freitag', 'clue'],
                  ['bis 20 Uhr für Sie da!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Die Apotheke am Bahnhof schließt heute um 20 Uhr.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Wochentag- & Zeit-Falle',
                  en: 'Weekday vs. today time trap',
                  ne: 'अरू दिन र आजको समयको जाल',
                },
                evidence: 'Aber heute, am Freitag, bleiben wir länger offen — heute sind wir bis 20 Uhr für Sie da!',
                explain: {
                  en: '19:00 is Monday to Thursday only. Today is Friday, and the pharmacy stays open until 20:00.',
                  ne: 'साँझ ७ बजे (१९:००) सोमबारदेखि बिहीबार मात्र हो। आज शुक्रबार भएकाले फार्मेसी बेलुका ८ बजे ("bis 20 Uhr") सम्म खुला रहन्छ।',
                },
              },
            ],
          },
          {
            label: 'Durchsage 4',
            turns: [
              {
                speaker: 'Durchsage im Büro',
                gender: 'male',
                de: 'Eine kurze Information für alle Mitarbeiterinnen und Mitarbeiter im Büro: Das Mittagessen in der Kantine gibt es heute nicht ab 12 Uhr, sondern erst ab 12 Uhr 30.',
                marks: [
                  ['Mittagessen in der Kantine', 'clue'],
                  ['nicht ab 12 Uhr', 'trap'],
                  ['erst ab 12 Uhr 30', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage im Büro',
                gender: 'male',
                de: 'Um 13 Uhr ist unser kurzes Treffen im großen Raum im ersten Stock. Bitte kommen Sie pünktlich zum Treffen!',
                marks: [
                  ['Um 13 Uhr', 'trap'],
                  ['Treffen im großen Raum im ersten Stock', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 10,
                format: 'rf',
                prompt: 'Die Kollegen sollen um 13 Uhr in die Kantine kommen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ort- & Zeit-Verwechslung',
                  en: 'Place & time mix-up trap',
                  ne: 'ठाउँ र समय मिसिने जाल',
                },
                evidence: 'Um 13 Uhr ist unser kurzes Treffen im großen Raum im ersten Stock.',
                explain: {
                  en: 'Lunch in the cafeteria starts at 12:30. At 13:00, colleagues meet in the big room on the first floor, not in the cafeteria.',
                  ne: 'क्यान्टिनमा खाना १२:३० देखि हो। दिउँसो १ बजे ("Um 13 Uhr") चाहिँ पहिलो तलाको ठूलो कोठामा मिटिङ छ, क्यान्टिनमा होइन।',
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
        directionsDe: 'Was ist richtig? Kreuzen Sie an: a, b oder c. Sie hören jeden Text zweimal.',
        clips: [
          {
            label: 'Nachricht 1',
            turns: [
              {
                speaker: 'Herr Baumann',
                gender: 'male',
                de: 'Hallo Frau Shrestha, hier ist Baumann aus dem Büro. Ich komme morgen erst um 10 Uhr.',
                marks: [],
              },
              {
                speaker: 'Herr Baumann',
                gender: 'male',
                de: 'Den Schlüssel für das Büro habe ich schon Frau Klein gegeben, und Kaffee haben wir noch genug in der Küche.',
                marks: [
                  ['Schlüssel für das Büro habe ich schon Frau Klein gegeben', 'trap'],
                  ['Kaffee haben wir noch genug', 'trap'],
                ],
              },
              {
                speaker: 'Herr Baumann',
                gender: 'male',
                de: 'Aber bringen Sie morgen früh bitte die neue Liste mit den Terminen mit! Vielen Dank und bis morgen!',
                marks: [
                  ['bringen Sie morgen früh bitte', 'clue'],
                  ['die neue Liste mit den Terminen mit!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was soll Frau Shrestha morgen früh mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Liste mit den Terminen.' },
                  { key: 'b', label: 'b', text: 'Den Schlüssel für das Büro.' },
                  { key: 'c', label: 'c', text: 'Kaffee für die Küche.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Erledigt-vs.-Aufgabe-Falle',
                  en: 'Already-done vs. task trap',
                  ne: 'भइसकेको काम र गर्नुपर्ने कामको जाल',
                },
                evidence: 'Aber bringen Sie morgen früh bitte die neue Liste mit den Terminen mit!',
                explain: {
                  en: 'Frau Klein already has the office key and there is plenty of coffee. Herr Baumann asks Lakshmi to bring the new list of appointments.',
                  ne: 'अफिसको साँचो पहिल्यै फ्राउ क्लाइनसँग छ र कफी पनि प्रशस्त छ। बाउमानले लक्ष्मीलाई भेटघाटको नयाँ सूची ("Liste mit den Terminen") ल्याउन भनेका छन्।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 2',
            turns: [
              {
                speaker: 'Praxis Dr. Sommer',
                gender: 'female',
                de: 'Guten Tag, Herr Bauer, hier spricht die Praxis Dr. Sommer. Ihr Termin am Mittwoch um 11 Uhr klappt.',
                marks: [],
              },
              {
                speaker: 'Praxis Dr. Sommer',
                gender: 'female',
                de: 'Ihren Pass brauchen wir nicht, und Ihre alten Tabletten kennen wir schon.',
                marks: [
                  ['Pass brauchen wir nicht', 'trap'],
                  ['alten Tabletten kennen wir schon', 'trap'],
                ],
              },
              {
                speaker: 'Praxis Dr. Sommer',
                gender: 'female',
                de: 'Aber bitte vergessen Sie Ihre Krankenkassenkarte nicht! Ohne die Karte können wir Sie leider nicht anmelden. Bis Mittwoch!',
                marks: [
                  ['vergessen Sie', 'clue'],
                  ['Ihre Krankenkassenkarte nicht!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was soll Herr Bauer zum Arzttermin mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Seinen Pass.' },
                  { key: 'b', label: 'b', text: 'Seine alten Tabletten.' },
                  { key: 'c', label: 'c', text: 'Seine Krankenkassenkarte.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinungs- & Pflicht-Falle',
                  en: 'Negation & required-item trap',
                  ne: 'नचाहिने र अनिवार्य सामानको जाल',
                },
                evidence: 'Aber bitte vergessen Sie Ihre Krankenkassenkarte nicht!',
                explain: {
                  en: 'He does not need his passport and the clinic already knows his old tablets. He must bring his health insurance card ("Krankenkassenkarte").',
                  ne: 'पासपोर्ट चाहिँदैन र पुरानो औषधि क्लिनिकलाई थाहा छ। बिमा कार्ड ("Krankenkassenkarte") नबिर्सिन भनिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 3',
            turns: [
              {
                speaker: 'Linden-Apotheke',
                gender: 'female',
                de: 'Guten Tag, Frau Peters! Hier ist die Linden-Apotheke. Heute um 16 Uhr bekommen wir Ihr Medikament leider noch nicht.',
                marks: [
                  ['Heute um 16 Uhr', 'trap'],
                  ['leider noch nicht', 'clue'],
                ],
              },
              {
                speaker: 'Linden-Apotheke',
                gender: 'female',
                de: 'Aber morgen früh um 9 Uhr ist es da. Sie müssen also nicht bis 14 Uhr warten — Sie können die Medizin ab morgen 9 Uhr bei uns abholen. Auf Wiederhören!',
                marks: [
                  ['nicht bis 14 Uhr warten', 'trap'],
                  ['ab morgen 9 Uhr bei uns abholen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Ab wann kann Frau Peters die Medizin abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ab heute 16 Uhr.' },
                  { key: 'b', label: 'b', text: 'Ab morgen 9 Uhr.' },
                  { key: 'c', label: 'c', text: 'Ab morgen 14 Uhr.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zeitfenster-Falle',
                  en: 'Pickup-time trap',
                  ne: 'लिने समयको जाल',
                },
                evidence: 'Sie können die Medizin ab morgen 9 Uhr bei uns abholen.',
                explain: {
                  en: 'The medicine will not arrive today at 16:00, and she does not need to wait until 14:00 tomorrow — it is ready from 9:00 tomorrow morning.',
                  ne: 'आज ४ बजे (१६:००) औषधि आइपुग्दैन र भोलि दिउँसो २ बजेसम्म कुर्नुपर्दैन — भोलि बिहान ९ बजेदेखि ("ab morgen 9 Uhr") लिन मिल्छ।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 4',
            turns: [
              {
                speaker: 'Sprachschule Nord',
                gender: 'female',
                de: 'Guten Tag! Hier spricht die Sprachschule Nord. Eine wichtige Nachricht für den Deutschkurs A1 am Donnerstag.',
                marks: [],
              },
              {
                speaker: 'Sprachschule Nord',
                gender: 'female',
                de: 'Normalerweise beginnen wir um 18 Uhr. Diesen Donnerstag hat Ihre Lehrerin aber später einen Termin. Deshalb fangen wir eine halbe Stunde früher an, schon um 17 Uhr 30 — nicht um 18 Uhr 30! Danke und bis Donnerstag!',
                marks: [
                  ['Normalerweise beginnen wir um 18 Uhr', 'trap'],
                  ['eine halbe Stunde früher', 'clue'],
                  ['schon um 17 Uhr 30', 'answer'],
                  ['nicht um 18 Uhr 30!', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wann beginnt der Deutschkurs diesen Donnerstag?',
                options: [
                  { key: 'a', label: 'a', text: 'Um 17 Uhr 30.' },
                  { key: 'b', label: 'b', text: 'Um 18 Uhr 00.' },
                  { key: 'c', label: 'c', text: 'Um 18 Uhr 30.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Früher-vs.-Später-Falle',
                  en: 'Earlier vs. later time trap',
                  ne: 'छिटो र ढिलो समयको जाल',
                },
                evidence: 'Deshalb fangen wir eine halbe Stunde früher an, schon um 17 Uhr 30',
                explain: {
                  en: '18:00 is the usual time and 18:30 is explicitly ruled out. This Thursday the class starts half an hour earlier at 17:30.',
                  ne: '१८:०० नियमित समय हो र १८:३० होइन भनेर प्रस्ट भनिएको छ। यो बिहीबार आधा घण्टा छिटो १७:३० ("schon um 17 Uhr 30") मा सुरु हुन्छ।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 5',
            turns: [
              {
                speaker: 'Herr Vogel',
                gender: 'male',
                de: 'Hallo Herr Demir, hier ist Vogel aus der Firma. Wir müssen kurz über Ihren Arbeitsplan sprechen.',
                marks: [],
              },
              {
                speaker: 'Herr Vogel',
                gender: 'male',
                de: 'Bitte rufen Sie mich heute noch an, aber nicht im Büro unter 35 47 18 — ich bin heute unterwegs.',
                marks: [
                  ['nicht im Büro unter 35 47 18', 'trap'],
                ],
              },
              {
                speaker: 'Herr Vogel',
                gender: 'male',
                de: 'Meine Handynummer ist 35 74 18. Ich sage es noch einmal: 35 74 18. Vielen Dank!',
                marks: [
                  ['Meine Handynummer ist 35 74 18', 'answer'],
                  ['noch einmal: 35 74 18', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welche Telefonnummer soll Herr Demir anrufen?',
                options: [
                  { key: 'a', label: 'a', text: '35 47 18' },
                  { key: 'b', label: 'b', text: '35 74 80' },
                  { key: 'c', label: 'c', text: '35 74 18' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zahlen-Dreher- & Endungs-Falle',
                  en: 'Digit-swap & -zehn/-zig trap',
                  ne: 'अङ्क उल्टिने र अन्त्यको आवाजको जाल',
                },
                evidence: 'Meine Handynummer ist 35 74 18. Ich sage es noch einmal: 35 74 18.',
                explain: {
                  en: '35 47 18 is the office number he says NOT to call, and 80 ("achtzig") tries to trick you with 18 ("achtzehn"). His mobile number is 35 74 18.',
                  ne: '३५ ४७ १८ अफिसको नम्बर हो जसमा फोन नगर्न भनिएको छ, र ८० ("achtzig") ले १८ ("achtzehn") मा झुक्क्याउन खोजेको हो। सही मोबाइल नम्बर ३५ ७४ १८ हो।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LESEN — 25 Min. · 15 Aufgaben (T1: 5 R/F · T2: 5 a/b · T3: 5 R/F)
  // ═══════════════════════════════════════════════════════════════════════════
  lesen: {
    minutes: 25,
    parts: [
      {
        teil: 1,
        title: 'Kurze Briefe & E-Mails',
        suggestedMin: 8,
        directionsDe: 'Lesen Sie die beiden Texte und die Aufgaben 1 bis 5. Kreuzen Sie an: Richtig oder Falsch.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Lakshmi hat am Montag ihren ersten Arbeitstag.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'email',
            header: 'Dein Arbeitsplan nächste Woche',
            subhead: 'Von: Jonas Becker · An: Lakshmi Shrestha · Freitag, 9. Oktober',
            paragraphs: [
              {
                de: 'Hallo Lakshmi, willkommen im Team! Am Montag ist dein erster Arbeitstag in unserem Büro. Komm bitte nicht schon um 8 Uhr — unser Büro öffnet erst um 8 Uhr 30, und wir fangen zusammen um 9 Uhr an.',
                marks: [
                  ['nicht schon um 8 Uhr', 'trap'],
                  ['öffnet erst um 8 Uhr 30', 'clue'],
                  ['fangen zusammen um 9 Uhr an', 'answer'],
                ],
              },
              {
                de: 'Von Montag bis Donnerstag arbeitest du bis 17 Uhr. Am Freitag haben wir nur bis 14 Uhr geöffnet. Mittagspause machen wir jeden Tag um 12 Uhr 30 in der Kantine im Erdgeschoss. Du musst kein eigenes Essen mitbringen, das Essen dort ist sehr gut und günstig.',
                marks: [
                  ['Montag bis Donnerstag arbeitest du bis 17 Uhr', 'clue'],
                  ['Am Freitag haben wir nur bis 14 Uhr geöffnet', 'answer'],
                ],
              },
              {
                de: 'Hast du noch Fragen? Ruf mich gern an! Viele Grüße, Jonas',
                marks: [],
              },
            ],
          },
          {
            docType: 'email',
            header: 'Deutschkurs am Mittwoch und Hausaufgaben',
            subhead: 'Von: Sabine König (Deutschlehrerin) · An: Kurs A1 · Montag, 12. Oktober',
            paragraphs: [
              {
                de: 'Liebe Kursteilnehmerinnen und Kursteilnehmer, am Mittwoch bin ich leider beim Arzt und kann nicht in die Sprachschule kommen. Der Deutschkurs am Mittwoch fällt aber nicht aus! Mein Kollege Herr Frank macht den Unterricht mit Ihnen.',
                marks: [
                  ['beim Arzt und kann nicht in die Sprachschule kommen', 'trap'],
                  ['fällt aber nicht aus!', 'answer'],
                  ['Herr Frank macht den Unterricht mit Ihnen', 'answer'],
                ],
              },
              {
                de: 'Bitte bringen Sie am Mittwoch Ihr Arbeitsbuch mit — wir üben das Thema „Arbeit und Beruf“ auf Seite 42. Das Wörterbuch brauchen Sie diesmal nicht. Nach dem Kurs treffen wir uns nächste Woche am Freitag im Café am Park.',
                marks: [
                  ['bringen Sie am Mittwoch Ihr Arbeitsbuch mit', 'answer'],
                  ['Das Wörterbuch brauchen Sie diesmal nicht', 'clue'],
                  ['nächste Woche am Freitag im Café am Park', 'answer'],
                ],
              },
              {
                de: 'Herzliche Grüße, Sabine König',
                marks: [],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Lakshmi soll am Montag um 8 Uhr im Büro sein.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Verneinungs- & Zeit-Falle',
              en: 'Negation & start-time trap',
              ne: 'नकार र सुरु हुने समयको जाल',
            },
            evidence: 'Komm bitte nicht schon um 8 Uhr — unser Büro öffnet erst um 8 Uhr 30, und wir fangen zusammen um 9 Uhr an.',
            explain: {
              en: 'Jonas explicitly tells her NOT to come at 8:00 — the office opens at 8:30 and they start work together at 9:00.',
              ne: 'जोनासले बिहान ८ बजे नआउन प्रस्ट भनेका छन् ("nicht schon um 8 Uhr") — अफिस ८:३० मा खुल्छ र काम ९ बजे सुरु हुन्छ।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Am Freitag arbeitet Lakshmi kürzer als am Dienstag.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Vergleichs- & Wochentags-Falle',
              en: 'Weekday comparison trap',
              ne: 'बार तुलना गर्ने जाल',
            },
            evidence: 'Von Montag bis Donnerstag arbeitest du bis 17 Uhr. Am Freitag haben wir nur bis 14 Uhr geöffnet.',
            explain: {
              en: 'Tuesday is inside "Montag bis Donnerstag" (until 17:00), while Friday ends at 14:00 — three hours shorter.',
              ne: 'मंगलबार "Montag bis Donnerstag" भित्र पर्छ (१७ बजेसम्म), तर शुक्रबार १४ बजेसम्म मात्र खुल्छ — त्यसैले शुक्रबार छोटो काम हुन्छ।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Am Mittwoch gibt es keinen Deutschkurs.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Doppelte-Verneinung-Falle',
              en: 'Teacher-absent vs. class-cancelled trap',
              ne: 'शिक्षक नआउने र क्लास रद्द हुने जाल',
            },
            evidence: 'Der Deutschkurs am Mittwoch fällt aber nicht aus! Mein Kollege Herr Frank macht den Unterricht mit Ihnen.',
            explain: {
              en: 'Frau König is at the doctor, but the class is NOT cancelled ("fällt aber nicht aus") — her colleague Herr Frank teaches instead.',
              ne: 'फ्राउ कोनिग डाक्टरकहाँ गए पनि बुधबारको क्लास रद्द हुँदैन ("fällt aber nicht aus") — सहकर्मी हेर फ्राङ्कले पढाउँछन्।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Die Teilnehmer sollen am Mittwoch ihr Arbeitsbuch mitbringen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Buch-Verwechslungs-Falle',
              en: 'Workbook vs. dictionary trap',
              ne: 'अभ्यास किताब र शब्दकोशको जाल',
            },
            evidence: 'Bitte bringen Sie am Mittwoch Ihr Arbeitsbuch mit — wir üben das Thema „Arbeit und Beruf“ auf Seite 42.',
            explain: {
              en: 'They do not need the dictionary ("Wörterbuch"), but they should bring their workbook ("Arbeitsbuch") on Wednesday.',
              ne: 'शब्दकोश ("Wörterbuch") नचाहिने हो, तर अभ्यास किताब ("Arbeitsbuch") बुधबार ल्याउन प्रस्ट भनिएको छ।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Die Gruppe geht schon diesen Mittwoch ins Café.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Termin-Verschiebungs-Falle',
              en: 'This week vs. next week trap',
              ne: 'यो हप्ता र अर्को हप्ताको जाल',
            },
            evidence: 'Nach dem Kurs treffen wir uns nächste Woche am Freitag im Café am Park.',
            explain: {
              en: 'The email mentions Wednesday several times, but the café meetup is next week on Friday ("nächste Woche am Freitag").',
              ne: 'इमेलमा बुधबार धेरै पटक आए पनि क्याफे भेटघाट अर्को हप्ता शुक्रबार ("nächste Woche am Freitag") हो, यो बुधबार होइन।',
            },
          },
        ],
      },
      {
        teil: 2,
        title: 'Webseiten & Anzeigen',
        suggestedMin: 8,
        directionsDe: 'Lesen Sie die Aufgaben 6 bis 10 und die Informationen. Welche Information passt? Kreuzen Sie an: a oder b.',
        beispiel: {
          num: '0',
          format: 'mc2',
          prompt: 'Sie brauchen am Sonntagabend schnell Medikamente in der Stadt.',
          options: [
            { key: 'a', label: 'a', text: '0a · Apotheke am Markt (Mo–Sa 8–19 Uhr)' },
            { key: 'b', label: 'b', text: '0b · Notdienst-Apotheke am Bahnhof (Tag & Nacht)' },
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
                title: 'www.deutsch-am-morgen.de',
                meta: 'Aufgabe 6 · Webseite a',
                de: 'Deutsch-Institut Zentrum: Intensivkurse A1 bis B1 jeden Vormittag von 9 bis 12 Uhr 30. Ideal für Studenten! Neue Kurse beginnen am ersten Montag im Monat.',
                marks: [
                  ['jeden Vormittag von 9 bis 12 Uhr 30', 'trap'],
                ],
              },
              {
                key: '1b',
                title: 'www.abendkurs-sprache.de',
                meta: 'Aufgabe 6 · Webseite b',
                de: 'Sprachschule am Ring: Deutsch lernen nach der Arbeit! Kurse A1 und A2 immer Dienstag und Donnerstag von 18 Uhr 30 bis 20 Uhr 30. Kleine Gruppen, Anmeldung online.',
                marks: [
                  ['Deutsch lernen nach der Arbeit!', 'clue'],
                  ['von 18 Uhr 30 bis 20 Uhr 30', 'answer'],
                ],
              },
              {
                key: '2a',
                title: 'www.zahnarzt-meier.de',
                meta: 'Aufgabe 7 · Webseite a',
                de: 'Zahnarztpraxis Dr. Meier: Schnelle Hilfe bei Zahnschmerzen! Wählen Sie Ihren Termin einfach hier online — rund um die Uhr, ohne Telefon. Montag bis Freitag 8 bis 18 Uhr.',
                marks: [
                  ['bei Zahnschmerzen!', 'clue'],
                  ['Termin einfach hier online', 'answer'],
                ],
              },
              {
                key: '2b',
                title: 'www.hausarzt-schulz.de',
                meta: 'Aufgabe 7 · Webseite b',
                de: 'Praxis Dr. Schulz (Allgemeinmedizin): Hilfe bei Fieber, Husten und Erkältung. Termine nur telefonisch unter 030 / 44 12 80. Keine Online-Buchung.',
                marks: [
                  ['Termine nur telefonisch', 'trap'],
                  ['Keine Online-Buchung.', 'trap'],
                ],
              },
              {
                key: '3a',
                title: 'www.stadtbus-tickets.de',
                meta: 'Aufgabe 8 · Webseite a',
                de: 'Stadtbus Service: Günstig zur Arbeit! Kaufen Sie Ihre Monatskarte für alle Busse und Straßenbahnen in der Stadt direkt hier oder am Automaten. Preis: 49 Euro im Monat.',
                marks: [
                  ['Monatskarte für alle Busse', 'answer'],
                  ['in der Stadt', 'clue'],
                ],
              },
              {
                key: '3b',
                title: 'www.fernreisen-bus.de',
                meta: 'Aufgabe 8 · Webseite b',
                de: 'Euro-Reisebus: Am Wochenende günstig nach München, Prag oder Wien fahren! Einzelfahrkarten ab 19 Euro. Kein Stadtverkehr, nur Fernreisen.',
                marks: [
                  ['Einzelfahrkarten ab 19 Euro', 'trap'],
                  ['Kein Stadtverkehr, nur Fernreisen.', 'trap'],
                ],
              },
              {
                key: '4a',
                title: 'www.rosen-apotheke.de',
                meta: 'Aufgabe 9 · Webseite a',
                de: 'Rosen-Apotheke in der Hauptstraße: Alle Medikamente, Tee und Hustensaft. Öffnungszeiten: Montag bis Freitag 8 bis 18 Uhr 30, Samstag 8 bis 13 Uhr. Nachmittags geschlossen.',
                marks: [
                  ['Hustensaft', 'trap'],
                  ['Samstag 8 bis 13 Uhr. Nachmittags geschlossen.', 'trap'],
                ],
              },
              {
                key: '4b',
                title: 'www.apotheke-hauptbahnhof.de',
                meta: 'Aufgabe 9 · Webseite b',
                de: 'Apotheke im Hauptbahnhof: Medizin, Tee und Hustensaft jeden Tag! Montag bis Samstag von 7 bis 21 Uhr geöffnet, auch am Samstagnachmittag. Direkt neben Gleis 1.',
                marks: [
                  ['Hustensaft', 'clue'],
                  ['Montag bis Samstag von 7 bis 21 Uhr geöffnet', 'answer'],
                  ['auch am Samstagnachmittag', 'answer'],
                ],
              },
              {
                key: '5a',
                title: 'www.jobs-gastronomie.de',
                meta: 'Aufgabe 10 · Webseite a',
                de: 'Restaurant Sonnenhof sucht Hilfe für die Küche und den Service! Arbeit am Freitag, Samstag und Sonntag von 17 bis 23 Uhr. Gutes Gehalt, keine Büroarbeit.',
                marks: [
                  ['Freitag, Samstag und Sonntag', 'trap'],
                  ['keine Büroarbeit.', 'trap'],
                ],
              },
              {
                key: '5b',
                title: 'www.buero-jobs-stadt.de',
                meta: 'Aufgabe 10 · Webseite b',
                de: 'Firma Nord-Logistik sucht Mitarbeiter für unser Büro: E-Mails schreiben, Telefon und Termine. Arbeitszeit: Montag, Dienstag und Mittwoch, 9 bis 15 Uhr.',
                marks: [
                  ['für unser Büro', 'answer'],
                  ['Montag, Dienstag und Mittwoch', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc2',
            prompt: 'Sie arbeiten tagsüber im Büro und suchen einen Deutschkurs am Abend.',
            options: [
              { key: 'a', label: 'a', text: '1a · www.deutsch-am-morgen.de' },
              { key: 'b', label: 'b', text: '1b · www.abendkurs-sprache.de' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Tageszeit-Falle',
              en: 'Time-of-day trap',
              ne: 'बिहान र बेलुकाको समयको जाल',
            },
            evidence: 'Deutsch lernen nach der Arbeit! Kurse A1 und A2 immer Dienstag und Donnerstag von 18 Uhr 30 bis 20 Uhr 30.',
            explain: {
              en: '1a only offers morning classes (9:00–12:30). 1b is made for working people with evening classes from 18:30 to 20:30.',
              ne: '१a मा बिहानको मात्र क्लास छ (९–१२:३०)। १b मा कामपछि बेलुका १८:३० देखि २०:३० सम्मको जर्मन क्लास छ।',
            },
          },
          {
            num: 7,
            format: 'mc2',
            prompt: 'Sie haben Zahnschmerzen und möchten einen Termin im Internet buchen.',
            options: [
              { key: 'a', label: 'a', text: '2a · www.zahnarzt-meier.de' },
              { key: 'b', label: 'b', text: '2b · www.hausarzt-schulz.de' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Facharzt- & Buchungs-Falle',
              en: 'Wrong doctor & phone-only trap',
              ne: 'डाक्टरको प्रकार र अनलाइन बुकिङको जाल',
            },
            evidence: 'Zahnarztpraxis Dr. Meier: Schnelle Hilfe bei Zahnschmerzen! Wählen Sie Ihren Termin einfach hier online',
            explain: {
              en: '2a is a dentist ("Zahnarztpraxis") with online booking. 2b is a general doctor for colds and takes phone bookings only ("Keine Online-Buchung").',
              ne: '२a दाँतको क्लिनिक ("Zahnarztpraxis") हो र अनलाइन समय लिन मिल्छ। २b सामान्य डाक्टर हो र फोनबाट मात्र समय दिन्छ ("Keine Online-Buchung")।',
            },
          },
          {
            num: 8,
            format: 'mc2',
            prompt: 'Sie fahren jeden Tag mit dem Bus zur Arbeit und möchten eine Monatskarte kaufen.',
            options: [
              { key: 'a', label: 'a', text: '3a · www.stadtbus-tickets.de' },
              { key: 'b', label: 'b', text: '3b · www.fernreisen-bus.de' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Stadtbus-vs.-Fernbus-Falle',
              en: 'City bus vs. long-distance bus trap',
              ne: 'सहरी बस र लामो दूरीको बसको जाल',
            },
            evidence: 'Kaufen Sie Ihre Monatskarte für alle Busse und Straßenbahnen in der Stadt direkt hier',
            explain: {
              en: '3a sells monthly passes ("Monatskarte") for city buses to commute to work. 3b only sells single tickets for long-distance trips ("Kein Stadtverkehr").',
              ne: '३a ले सहरभित्र काममा जान मासिक पास ("Monatskarte") बेच्छ। ३b ले अरू सहर जाने लामो दूरीको एकल टिकट मात्र बेच्छ।',
            },
          },
          {
            num: 9,
            format: 'mc2',
            prompt: 'Sie brauchen am Samstagnachmittag um 16 Uhr Hustensaft aus der Apotheke.',
            options: [
              { key: 'a', label: 'a', text: '4a · www.rosen-apotheke.de' },
              { key: 'b', label: 'b', text: '4b · www.apotheke-hauptbahnhof.de' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Öffnungszeiten-Falle',
              en: 'Saturday closing-time trap',
              ne: 'शनिबार बन्द हुने समयको जाल',
            },
            evidence: 'Montag bis Samstag von 7 bis 21 Uhr geöffnet, auch am Samstagnachmittag.',
            explain: {
              en: 'Both pharmacies sell cough syrup ("Hustensaft"), but 4a closes at 13:00 on Saturday. Only 4b is open until 21:00 on Saturday afternoon.',
              ne: 'दुवै फार्मेसीमा खोकीको औषधि ("Hustensaft") पाइन्छ, तर ४a शनिबार दिउँसो १ बजे नै बन्द हुन्छ। ४b मात्र शनिबार दिउँसो राति ९ बजेसम्म खुला छ।',
            },
          },
          {
            num: 10,
            format: 'mc2',
            prompt: 'Sie suchen eine Arbeit im Büro für drei Tage pro Woche.',
            options: [
              { key: 'a', label: 'a', text: '5a · www.jobs-gastronomie.de' },
              { key: 'b', label: 'b', text: '5b · www.buero-jobs-stadt.de' },
            ],
            answer: 'b',
            trapTag: {
              de: '3-Tage-Falle (Küche vs. Büro)',
              en: '3-day job category trap (restaurant vs. office)',
              ne: '३ दिनको काम तर ठाउँ फरक (रेस्टुरेन्ट र अफिस) जाल',
            },
            evidence: 'Firma Nord-Logistik sucht Mitarbeiter für unser Büro … Arbeitszeit: Montag, Dienstag und Mittwoch, 9 bis 15 Uhr.',
            explain: {
              en: 'Both ads offer three days per week, but 5a is kitchen/service work ("keine Büroarbeit"). 5b is an office job on Monday, Tuesday, and Wednesday.',
              ne: 'दुवै विज्ञापनमा हप्ताको तीन दिन काम छ, तर ५a रेस्टुरेन्टको काम हो ("keine Büroarbeit")। ५b चाहिँ सोम, मङ्गल र बुधबारको अफिस काम हो।',
            },
          },
        ],
      },
      {
        teil: 3,
        title: 'Schilder & Hinweise',
        suggestedMin: 9,
        directionsDe: 'Lesen Sie die Texte und die Aufgaben 11 bis 15. Kreuzen Sie an: Richtig oder Falsch.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Im Wartezimmer darf man laut telefonieren.',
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
                title: 'An der Tür einer Arztpraxis',
                de: 'PRAXIS DR. HOFMANN · Liebe Patientinnen und Patienten! Unsere Praxis ist vom 19. bis 23. Oktober wegen Urlaub geschlossen. Bei starken Schmerzen hilft Ihnen Dr. Lang in der Bahnhofstraße 8 (Tel. 62 14 90). Ab Montag, 26. Oktober, sind wir ab 8 Uhr wieder für Sie da.',
                marks: [
                  ['vom 19. bis 23. Oktober wegen Urlaub geschlossen', 'answer'],
                  ['hilft Ihnen Dr. Lang', 'trap'],
                  ['Ab Montag, 26. Oktober', 'clue'],
                ],
              },
              {
                key: '12',
                title: 'Am Aufzug in der Klinik',
                de: 'ACHTUNG! Der Aufzug fährt heute leider nicht. Die Reparatur dauert bis morgen um 11 Uhr. Bitte benutzen Sie die Treppe rechts neben dem Eingang. Patientinnen und Patienten mit Rollstuhl melden sich bitte an der Information im Erdgeschoss.',
                marks: [
                  ['Der Aufzug fährt heute leider nicht', 'clue'],
                  ['Bitte benutzen Sie die Treppe', 'answer'],
                ],
              },
              {
                key: '13',
                title: 'An der Bushaltestelle „Krankenhaus“',
                de: 'FAHRPLAN LINIE 4 · Montag bis Freitag: alle 10 Minuten (6:00 bis 21:00 Uhr). Samstag und Sonntag: alle 20 Minuten (7:00 bis 20:00 Uhr). Achtung: Der letzte Bus am Sonntag fährt um 20:00 Uhr ab!',
                marks: [
                  ['6:00 bis 21:00 Uhr', 'trap'],
                  ['Samstag und Sonntag: alle 20 Minuten (7:00 bis 20:00 Uhr)', 'answer'],
                ],
              },
              {
                key: '14',
                title: 'An der Kasse in der Apotheke',
                de: 'BEZAHLEN IN DER APOTHEKE · Sie können bei uns bar oder mit Bankkarte bezahlen — auch bei kleinen Beträgen unter 10 Euro. Kreditkarten nehmen wir leider erst ab 20 Euro an.',
                marks: [
                  ['mit Bankkarte bezahlen — auch bei kleinen Beträgen unter 10 Euro', 'answer'],
                  ['Kreditkarten nehmen wir leider erst ab 20 Euro an', 'trap'],
                ],
              },
              {
                key: '15',
                title: 'An der Tür vom Kursraum 5',
                de: 'HERZLICH WILLKOMMEN IM DEUTSCHKURS! Bitte machen Sie Ihr Handy vor dem Unterricht aus. Wasser und Tee dürfen Sie gern mit in den Raum bringen. Essen und Kaffee sind im Kursraum leider nicht erlaubt.',
                marks: [
                  ['Wasser und Tee dürfen Sie gern mit in den Raum bringen', 'trap'],
                  ['Essen und Kaffee sind im Kursraum leider nicht erlaubt', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'rf',
            prompt: 'Am 21. Oktober kann man zu Dr. Hofmann gehen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Datums-Bereichs-Falle',
              en: 'Date-range & substitute doctor trap',
              ne: 'मिति दायरा र अर्को डाक्टरको जाल',
            },
            evidence: 'Unsere Praxis ist vom 19. bis 23. Oktober wegen Urlaub geschlossen.',
            explain: {
              en: '21 October falls inside 19–23 October, when Dr. Hofmann is closed on holiday. Only another doctor (Dr. Lang) helps in emergencies.',
              ne: '२१ अक्टोबर १९ देखि २३ अक्टोबरको बीचमा पर्छ, जब डा. होफमानको क्लिनिक बिदामा बन्द छ। आपत पर्दा अर्का डा. लाङकहाँ जानुपर्छ।',
            },
          },
          {
            num: 12,
            format: 'rf',
            prompt: 'Man muss heute in der Klinik die Treppe nehmen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Paraphrase-Falle (benutzen = nehmen)',
              en: 'Paraphrase trap (use = take)',
              ne: 'समान अर्थ शब्दको जाल',
            },
            evidence: 'Der Aufzug fährt heute leider nicht. … Bitte benutzen Sie die Treppe rechts neben dem Eingang.',
            explain: {
              en: 'The lift is out of service until tomorrow at 11:00, so today visitors must use the stairs ("benutzen Sie die Treppe").',
              ne: 'आज लिफ्ट चल्दैन र भोलि ११ बजेसम्म मर्मत हुन्छ, त्यसैले आज भर्याङ ("die Treppe") प्रयोग गर्नुपर्छ।',
            },
          },
          {
            num: 13,
            format: 'rf',
            prompt: 'Am Samstag fährt der erste Bus um 7 Uhr.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Wochentag-vs.-Samstag-Falle',
              en: 'Weekday vs. Saturday schedule trap',
              ne: 'हप्ताको दिन र शनिबारको तालिकाको जाल',
            },
            evidence: 'Samstag und Sonntag: alle 20 Minuten (7:00 bis 20:00 Uhr).',
            explain: {
              en: '6:00 is Monday to Friday only. On Saturday and Sunday the timetable starts at 7:00.',
              ne: 'बिहान ६ बजे सोमबारदेखि शुक्रबार मात्र हो। शनिबार र आइतबारको पहिलो बस बिहान ७ बजे ("7:00") छुट्छ।',
            },
          },
          {
            num: 14,
            format: 'rf',
            prompt: 'Man kann ein Medikament für 6 Euro mit Bankkarte bezahlen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Karten-Art-Falle (Bankkarte vs. Kreditkarte)',
              en: 'Card-type trap (debit vs. credit card)',
              ne: 'बैंक कार्ड र क्रेडिट कार्डको जाल',
            },
            evidence: 'Sie können bei uns bar oder mit Bankkarte bezahlen — auch bei kleinen Beträgen unter 10 Euro.',
            explain: {
              en: 'The 20 Euro minimum only applies to credit cards ("Kreditkarten"). Regular bank cards ("Bankkarte") work even for small amounts under 10 Euro like 6 Euro.',
              ne: '२० युरोको सीमा क्रेडिट कार्डमा मात्र हो। सामान्य बैंक कार्ड ("Bankkarte") ले १० युरोभन्दा कम, जस्तै ६ युरो पनि तिर्न मिल्छ।',
            },
          },
          {
            num: 15,
            format: 'rf',
            prompt: 'Im Kursraum darf man Kaffee trinken.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Teil-Erlaubnis-Falle',
              en: 'Partial-permission trap',
              ne: 'आंशिक अनुमतिको जाल',
            },
            evidence: 'Essen und Kaffee sind im Kursraum leider nicht erlaubt.',
            explain: {
              en: 'Water and tea are allowed, but food and coffee are explicitly forbidden ("nicht erlaubt") inside the classroom.',
              ne: 'पानी र चिया ल्याउन पाइन्छ, तर कक्षाकोठामा खाना र कफी ("Essen und Kaffee") ल्याउन निषेध छ।',
            },
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SCHREIBEN — 20 Min. · 2 Teile (T1: Formular 5 Punkte · T2: Mitteilung 10 Punkte)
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
          de: 'Ihre Kollegin Lakshmi Shrestha ist 20 Jahre alt und kommt aus Kathmandu in Nepal. Sie wohnt jetzt seit drei Monaten in Frankfurt, in der Berger Straße 25 (Postleitzahl 60316). Sie arbeitet jeden Vormittag im Büro, deshalb hat sie am Vormittag keine Zeit für einen Kurs. Sie möchte ab dem 5. November einen Deutschkurs am Abend (Stufe A1) besuchen. Am 3. November hat sie noch einen Arzttermin, also beginnt ihr Kurs erst am 5. November. Lakshmi bezahlt die Kursgebühr nicht bar, sondern mit Bankkarte. Helfen Sie Ihrer Kollegin und tragen Sie die fünf fehlenden Informationen in das Formular ein.',
          marks: [
            ['aus Kathmandu', 'trap'],
            ['Nepal', 'answer'],
            ['in Frankfurt', 'trap'],
            ['Berger Straße 25', 'answer'],
            ['am Vormittag keine Zeit', 'trap'],
            ['Deutschkurs am Abend', 'answer'],
            ['Am 3. November', 'trap'],
            ['erst am 5. November', 'answer'],
            ['nicht bar', 'trap'],
            ['mit Bankkarte', 'answer'],
          ],
        },
        formTitle: 'Sprachschule Frankfurt-Mitte — Anmeldung Deutschkurs A1',
        givenRows: [
          { num: '0', label: 'Familienname, Vorname', value: 'Shrestha, Lakshmi' },
          { num: '0', label: 'Wohnort', value: '60316 Frankfurt' },
        ],
        fields: [
          {
            num: 1,
            label: 'Straße, Hausnummer',
            kind: 'text',
            answer: 'Berger Straße 25',
            accepted: ['Berger Straße 25', 'Berger Strasse 25', 'Berger Str. 25'],
            why: {
              en: 'Write the street name and house number only — "60316 Frankfurt" is already filled in under Wohnort.',
              ne: 'सडकको नाम र घर नम्बर मात्र लेख्नुहोस् — "60316 Frankfurt" माथि Wohnort मा पहिल्यै भरिएको छ।',
            },
          },
          {
            num: 2,
            label: 'Heimatland',
            kind: 'text',
            answer: 'Nepal',
            accepted: ['Nepal'],
            why: {
              en: 'The form asks for her home country ("Heimatland"): Nepal — not Kathmandu (her city) or Frankfurt (where she lives now).',
              ne: 'फारमले देश ("Heimatland") सोधेको छ: Nepal — काठमाडौं सहर हो र फ्र्याङ्कफर्ट अहिले बस्ने ठाउँ हो।',
            },
          },
          {
            num: 3,
            label: 'Kurszeit',
            kind: 'choice',
            choices: ['Vormittag', 'Abend'],
            answer: 'Abend',
            accepted: ['Abend'],
            why: {
              en: 'She works every morning and has no time then ("am Vormittag keine Zeit"), so she chooses the evening course ("Abend").',
              ne: 'उनी हरेक बिहान अफिसमा काम गर्छिन् ("am Vormittag keine Zeit"), त्यसैले बेलुकाको कोर्स ("Abend") छान्छिन्।',
            },
          },
          {
            num: 4,
            label: 'Kursbeginn (Datum)',
            kind: 'text',
            answer: '5. November',
            accepted: ['5. November', '05. November', '5.11.', '05.11.', '5.11', '05.11', '5 November'],
            why: {
              en: '3 November is her doctor appointment; the German course starts on 5 November ("erst am 5. November").',
              ne: '३ नोभेम्बरमा उनको डाक्टरसँग समय छ; जर्मन कोर्स ५ नोभेम्बर ("erst am 5. November") बाट सुरु हुन्छ।',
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
              en: 'Watch the negation: "nicht bar, sondern mit Bankkarte" — tick Bankkarte, not Bar.',
              ne: 'नकार ध्यान दिनुहोस्: "nicht bar, sondern mit Bankkarte" — त्यसैले नगद ("Bar") होइन, "Bankkarte" मा चिन्ह लगाउनुहोस्।',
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
        directionsDe: 'Sie sind heute krank und können nicht ins Büro kommen. Schreiben Sie eine kurze E-Mail an Ihren Chef, Herrn Hartmann. Schreiben Sie zu jedem Punkt ein bis zwei Sätze (ca. 30 Wörter). Vergessen Sie Anrede und Gruß nicht.',
        bullets: [
          {
            de: 'Warum schreiben Sie? (krank, nicht ins Büro kommen)',
            en: 'Why are you writing? (sick, cannot come to the office)',
            ne: 'तपाईं किन लेख्दै हुनुहुन्छ? (बिरामी, अफिस आउन नसक्ने)',
          },
          {
            de: 'Wann gehen Sie zum Arzt?',
            en: 'When are you going to the doctor?',
            ne: 'तपाईं कति बजे डाक्टरकहाँ जानुहुन्छ?',
          },
          {
            de: 'Wann kommen Sie wieder zur Arbeit?',
            en: 'When will you come back to work?',
            ne: 'तपाईं कहिले फेरि काममा फर्किनुहुन्छ?',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung (3 Punkte × 3)',
            en: 'Cover all 3 bullets clearly: explain you are sick and missing work, give a specific time for the doctor, and state when you return.',
            ne: 'तीनै बुँदा स्पष्ट लेख्नुहोस्: बिरामी भएर अफिस नआउने कुरा, डाक्टरकहाँ जाने समय, र काममा फर्किने दिन।',
          },
          {
            criterion: 'Anrede & Gruß (Register Sie)',
            en: 'Use formal greeting ("Sehr geehrter Herr Hartmann,") and formal closing ("Mit freundlichen Grüßen" + full name) for a supervisor.',
            ne: 'बोसलाई औपचारिक सुरुवात ("Sehr geehrter Herr Hartmann,") र अन्त्य ("Mit freundlichen Grüßen" + पूरा नाम) लेख्नुहोस्।',
          },
          {
            criterion: 'Satzbau & Rechtschreibung',
            en: 'Keep sentences short with the verb in position 2, capitalize every noun, and write at least 25–30 words.',
            ne: 'छोटा वाक्यमा क्रिया दोस्रो स्थानमा राख्नुहोस्, सबै नाम ठूलो अक्षरमा लेख्नुहोस्, र कम्तीमा २५–३० शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrter Herr Hartmann,\n\nleider bin ich heute krank und habe Fieber. Deshalb kann ich heute nicht ins Büro kommen. Um 10 Uhr gehe ich zum Arzt. Ich komme am Donnerstag wieder zur Arbeit.\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrter Herr Hartmann,', 'clue'],
            ['bin ich heute krank und habe Fieber.', 'answer'],
            ['kann ich heute nicht ins Büro kommen.', 'answer'],
            ['Um 10 Uhr gehe ich zum Arzt.', 'answer'],
            ['Ich komme am Donnerstag wieder zur Arbeit.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10: Correct formal greeting and closing for a boss, all 3 bullets answered cleanly with an exact doctor time ("Um 10 Uhr") and return day ("am Donnerstag"), and natural 30-word A1 German.',
            ne: 'पूरा १०/१०: बोसका लागि सही औपचारिक सुरु र अन्त्य, तीनै बुँदाको स्पष्ट जवाफ (डाक्टरकहाँ जाने समय "Um 10 Uhr" र फर्किने दिन "am Donnerstag"), र सफा ३० शब्दको A1 जर्मन।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Herr Hartmann,\n\nich bin heute krank und bleibe zu Hause. Ich gehe heute zum Arzt. Ich komme bald wieder zur Arbeit.\n\nTschüss,\nLakshmi',
          marks: [
            ['Hallo Herr Hartmann,', 'trap'],
            ['heute krank', 'answer'],
            ['heute zum Arzt.', 'trap'],
            ['komme bald wieder', 'trap'],
            ['Tschüss,', 'trap'],
          ],
          why: {
            en: 'Loses 3.5 points: "Hallo" and "Tschüss" are too informal for a supervisor, "heute" does not give a clear doctor time, "bald" is too vague for the return day, and the body is very short.',
            ne: '३.५ अंक काटिन्छ: बोसलाई "Hallo" र "Tschüss" धेरै अनौपचारिक भयो, डाक्टरकहाँ जाने ठ्याक्कै समय दिएन, काममा फर्किने दिनमा अस्पष्ट "bald" लेख्यो, र मुख्य पाठ पनि धेरै छोटो छ।',
          },
        },
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SPRECHEN — ca. 15 Min. · Keine Vorbereitungszeit (T1: 3m · T2: 6m · T3: 6m)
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
        directionsDe: 'Stellen Sie sich kurz vor. Danach bittet die Prüferin oder der Prüfer Sie, ein Wort zu buchstabieren und eine Zahl zu nennen.',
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
            cue: 'Ich spreche … / Ich arbeite im Büro. / In meiner Freizeit …',
          },
          {
            head: 'Buchstabieren',
            prompt: 'Bitte buchstabieren Sie Ihre Stadt oder Ihre Straße.',
            cue: 'K, A, T, H, M, A, N, D, U / B, E, R, G, E, R',
          },
          {
            head: 'Telefonnummer',
            prompt: 'Wie ist Ihre Telefonnummer oder Handynummer?',
            cue: 'Meine Nummer ist null, eins, fünf, zwei …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha. Können Sie bitte „Kathmandu“ buchstabieren?',
            en: 'Thank you, Ms. Shrestha. Could you please spell "Kathmandu"?',
            ne: 'धन्यवाद, श्रेष्ठ जी। कृपया "Kathmandu" को हिज्जे अक्षर-अक्षर गरेर भन्नुहोस् त?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Und wie ist Ihre Telefonnummer, bitte?',
            en: 'And what is your phone number, please?',
            ne: 'अनि तपाईंको फोन नम्बर कति हो, कृपया?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Guten Tag! Bitte stellen Sie sich kurz vor.',
            marks: [
              ['stellen Sie sich kurz vor', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Guten Tag! Ich heiße Lakshmi Shrestha und bin 20 Jahre alt. Ich komme aus Nepal und wohne jetzt in Frankfurt. Ich spreche Nepali, Englisch und ein bisschen Deutsch. Ich mache ein Praktikum im Büro. In meiner Freizeit lese ich gern und fahre Fahrrad.',
            marks: [
              ['Ich heiße Lakshmi Shrestha', 'answer'],
              ['20 Jahre alt', 'answer'],
              ['aus Nepal', 'answer'],
              ['in Frankfurt', 'answer'],
              ['Nepali, Englisch und ein bisschen Deutsch', 'answer'],
              ['Praktikum im Büro', 'answer'],
              ['lese ich gern und fahre Fahrrad', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Buchstabieren Sie bitte „Kathmandu“ und nennen Sie Ihre Telefonnummer.',
            marks: [
              ['Buchstabieren', 'clue'],
              ['Telefonnummer', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Gern: K, A, T, H, M, A, N, D, U. Und meine Telefonnummer ist null, eins, fünf, zwei, drei, acht, vier, neun, null, eins.',
            marks: [
              ['K, A, T, H, M, A, N, D, U', 'answer'],
              ['null, eins, fünf, zwei, drei, acht, vier, neun, null, eins', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Speak steadily through all 7 intro points without long gaps, pronounce German letters clearly when spelling (A, E, H, U), and read phone digits one by one so nothing gets flipped.',
          ne: 'सातवटै परिचयका बुँदा नरोकिई छोटा वाक्यमा भन्नुहोस्, हिज्जे गर्दा जर्मन अक्षर (A, E, H, U) स्पष्ट निकाल्नुहोस्, र फोन नम्बर एक-एक अङ्क गरेर भन्नुहोस्।',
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
        directionsDe: 'Ziehen Sie eine Wortkarte zum Thema. Stellen Sie Ihrer Partnerin oder Ihrem Partner eine Frage und antworten Sie auf ihre oder seine Frage.',
        promptTitle: 'Themenkarten: Arbeit & Gesundheit',
        cards: [
          {
            head: 'Thema: Gesundheit',
            prompt: 'Apotheke?',
            cue: 'Wo ist hier eine Apotheke?',
          },
          {
            head: 'Thema: Arbeit',
            prompt: 'Arbeitszeit?',
            cue: 'Wann beginnt / endet Ihre Arbeit?',
          },
          {
            head: 'Thema: Deutschkurs',
            prompt: 'Hausaufgaben?',
            cue: 'Haben wir heute Hausaufgaben?',
          },
          {
            head: 'Thema: Arbeit & Bus',
            prompt: 'Bus?',
            cue: 'Fahren Sie mit dem Bus zur Arbeit?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Wann beginnen Sie morgens mit der Arbeit?',
            en: 'When do you start work in the morning?',
            ne: 'तपाईं बिहान कति बजे काम सुरु गर्नुहुन्छ?',
          },
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Fahren Sie mit dem Bus zum Deutschkurs?',
            en: 'Do you take the bus to the German course?',
            ne: 'तपाईं जर्मन क्लासमा बसमा जानुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Entschuldigung, wo ist hier in der Nähe eine Apotheke?',
            marks: [
              ['wo ist', 'clue'],
              ['eine Apotheke?', 'answer'],
            ],
          },
          {
            speaker: 'Timo',
            gender: 'male',
            de: 'Eine Apotheke ist direkt neben der Bushaltestelle in der Hauptstraße.',
            marks: [
              ['direkt neben der Bushaltestelle', 'answer'],
            ],
          },
          {
            speaker: 'Timo',
            gender: 'male',
            de: 'Und wann beginnen Sie morgens mit der Arbeit?',
            marks: [
              ['wann beginnen Sie', 'clue'],
              ['mit der Arbeit?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich beginne jeden Tag um 9 Uhr im Büro und arbeite bis 17 Uhr.',
            marks: [
              ['um 9 Uhr im Büro', 'answer'],
              ['bis 17 Uhr', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Match both the theme and the card word in one clean question ("Wo ist…?", "Wann…?", "Fahren Sie…?"), and answer with a full sentence instead of just "9 Uhr".',
          ne: 'विषय र कार्डको शब्द दुवै मिलाएर सफा प्रश्न सोध्नुहोस् ("Wo ist…?", "Wann…?", "Fahren Sie…?") र "9 Uhr" मात्र नभनी पूरा वाक्यमा जवाफ दिनुहोस्।',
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
        promptTitle: 'Bildkarten: Bitten im Büro, beim Arzt und im Kurs',
        cards: [
          {
            head: 'Bildkarte 1 · Wasser',
            prompt: '[Bild: Ein Glas Wasser — die Kollegin hat Husten]',
            cue: 'Geben Sie mir bitte ein Glas Wasser?',
          },
          {
            head: 'Bildkarte 2 · Wörterbuch',
            prompt: '[Bild: Ein Deutsch-Wörterbuch auf dem Tisch im Kurs]',
            cue: 'Können Sie mir bitte kurz Ihr Wörterbuch geben?',
          },
          {
            head: 'Bildkarte 3 · Busfahrplan',
            prompt: '[Bild: Ein Busfahrplan an der Haltestelle]',
            cue: 'Können Sie mir bitte den Fahrplan zeigen?',
          },
          {
            head: 'Bildkarte 4 · Leise sprechen',
            prompt: '[Bild: Hinweisschild im Wartezimmer beim Arzt — bitte leise sein]',
            cue: 'Sprechen Sie hier bitte leise?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partnerin (Nadia)',
            gender: 'female',
            de: 'Entschuldigung, ich habe Husten. Geben Sie mir bitte ein Glas Wasser?',
            en: 'Excuse me, I have a cough. Could you please give me a glass of water?',
            ne: 'माफ गर्नुहोस्, मलाई खोकी लागेको छ। कृपया एक गिलास पानी दिनुहुन्छ?',
          },
          {
            speaker: 'Partnerin (Nadia)',
            gender: 'female',
            de: 'Können Sie mir bitte kurz den Busfahrplan zeigen?',
            en: 'Could you please quickly show me the bus timetable?',
            ne: 'कृपया एकछिन बसको समय तालिका देखाइदिनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Nadia',
            gender: 'female',
            de: 'Entschuldigung, ich habe Husten. Geben Sie mir bitte ein Glas Wasser?',
            marks: [
              ['Geben Sie mir bitte', 'clue'],
              ['ein Glas Wasser?', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, natürlich! Hier bitte schön, ein Glas Wasser.',
            marks: [
              ['Ja, natürlich!', 'clue'],
              ['Hier bitte schön', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Entschuldigung, können Sie mir bitte kurz Ihr Wörterbuch geben?',
            marks: [
              ['können Sie mir bitte', 'clue'],
              ['Ihr Wörterbuch geben?', 'answer'],
            ],
          },
          {
            speaker: 'Nadia',
            gender: 'female',
            de: 'Gern! Kein Problem, hier ist es.',
            marks: [
              ['Gern! Kein Problem', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Turn every picture into a polite request with "bitte" ("Geben Sie mir bitte…", "Können Sie mir bitte…") and always reply politely ("Ja, natürlich!", "Gern, kein Problem!").',
          ne: 'हरेक चित्रलाई "bitte" जोडेर विनम्र अनुरोध बनाउनुहोस् ("Geben Sie mir bitte…", "Können Sie mir bitte…") अनि साथीको अनुरोधमा सधैँ विनम्र जवाफ दिनुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A1_04
