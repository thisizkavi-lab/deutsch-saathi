// Goethe-Zertifikat A1 (Start Deutsch 1) — Übungssatz 03 · Freizeit & Termine
// Complete official-length exam: 15 Hören · 15 Lesen · 2 Schreiben · 3 Sprechen.
// 100% original Goethe A1 German (post-1996 Duden), plain everyday EN, natural Kathmandu NE.

export const MOCK_A1_03 = {
  id: 'a1-03',
  level: 'a1',
  title: 'Übungssatz 03 · Freizeit & Termine',

  // ═══════════════════════════════════════════════════════════════════════════
  // HÖREN — 20 Minuten (+ 5 Minuten Übertragungszeit) · 15 Aufgaben (1–15)
  // ═══════════════════════════════════════════════════════════════════════════
  hoeren: {
    minutes: 20,
    transferMin: 5,
    parts: [
      // ───────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 1 — 6 Alltagsgespräche (2× hören, MC3, Aufgaben 1–6)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Alltagsgespräche',
        plays: 2,
        preReadSec: 15,
        directionsDe: 'Was ist richtig? Kreuzen Sie an: a, b oder c. Sie hören jeden Text zweimal.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wann beginnt der Film?',
          options: [
            { key: 'a', label: 'a', text: 'Um 18 Uhr 30.' },
            { key: 'b', label: 'b', text: 'Um 19 Uhr 15.' },
            { key: 'c', label: 'c', text: 'Um 20 Uhr.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Gespräch 1',
            turns: [
              {
                speaker: 'Mann',
                gender: 'male',
                de: 'Guten Abend! Ich möchte bitte zwei Karten für den neuen Film. Was kostet eine Karte heute?',
                marks: [
                  ['Was kostet eine Karte heute?', 'clue'],
                ],
              },
              {
                speaker: 'Verkäuferin',
                gender: 'female',
                de: 'Normalerweise kostet eine Karte 12 Euro. Am Dienstag ist Kinotag, da zahlen Sie nur 7 Euro. Heute ist Mittwoch, da kostet die Karte 9 Euro.',
                marks: [
                  ['Normalerweise', 'clue'],
                  ['12 Euro', 'trap'],
                  ['Am Dienstag', 'clue'],
                  ['7 Euro', 'trap'],
                  ['Heute ist Mittwoch', 'clue'],
                  ['9 Euro', 'answer'],
                ],
              },
              {
                speaker: 'Mann',
                gender: 'male',
                de: 'Alles klar, 9 Euro pro Person. Dann nehme ich zwei Karten, bitte.',
                marks: [
                  ['9 Euro pro Person', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Was kostet eine Kinokarte heute?',
                options: [
                  { key: 'a', label: 'a', text: '7 Euro.' },
                  { key: 'b', label: 'b', text: '9 Euro.' },
                  { key: 'c', label: 'c', text: '12 Euro.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Preis- & Tages-Falle',
                  en: 'Day-based price trap',
                  ne: 'दिनअनुसार फरक मूल्यको जाल',
                },
                evidence: 'Heute ist Mittwoch, da kostet die Karte 9 Euro.',
                explain: {
                  en: 'All three prices are spoken: 12 Euro is the usual price, 7 Euro is only on Tuesdays, and today (Wednesday) one ticket costs 9 Euro.',
                  ne: 'तीनै मूल्य बोलिएका छन्: १२ युरो सामान्य दिनको हो, ७ युरो मंगलबार मात्र हो, र आज बुधबार एउटा टिकटको ९ युरो पर्छ।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Frau',
                gender: 'female',
                de: 'Guten Tag! Ich möchte gern einen Yogakurs im Sportverein machen. Gibt es einen Kurs am Montagabend?',
                marks: [
                  ['Yogakurs', 'clue'],
                  ['am Montagabend', 'trap'],
                ],
              },
              {
                speaker: 'Mitarbeiter',
                gender: 'male',
                de: 'Der Kurs am Montag ist leider schon voll. Am Mittwochmorgen haben wir noch Plätze für Schwimmen, aber Yoga ist wieder am Donnerstagabend um 18 Uhr 30.',
                marks: [
                  ['am Montag ist leider schon voll', 'trap'],
                  ['Am Mittwochmorgen', 'trap'],
                  ['Schwimmen', 'clue'],
                  ['Yoga ist wieder am Donnerstagabend', 'answer'],
                ],
              },
              {
                speaker: 'Frau',
                gender: 'female',
                de: 'Super, am Donnerstagabend habe ich Zeit! Dann melde ich mich für diesen Kurs an.',
                marks: [
                  ['am Donnerstagabend', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wann macht die Frau den Yogakurs?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Montagabend.' },
                  { key: 'b', label: 'b', text: 'Am Mittwochmorgen.' },
                  { key: 'c', label: 'c', text: 'Am Donnerstagabend.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Kurs- & Tages-Falle',
                  en: 'Full class & wrong activity trap',
                  ne: 'भरिइसकेको कक्षा र अर्कै खेलको जाल',
                },
                evidence: 'Yoga ist wieder am Donnerstagabend um 18 Uhr 30.',
                explain: {
                  en: 'Monday evening is full, and Wednesday morning is swimming, not yoga. She signs up for yoga on Thursday evening.',
                  ne: 'सोमबार साँझको कक्षा भरिसक्यो र बुधबार बिहान पौडी (Schwimmen) मात्र हो। उनी बिहीबार साँझको योग कक्षामा भर्ना हुन्छिन्।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Tom',
                gender: 'male',
                de: 'Das Wetter ist so schön! Gehen wir ins Schwimmbad? Wir können den Bus nehmen.',
                marks: [
                  ['den Bus nehmen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Am Sonntag fährt der Bus nur einmal pro Stunde. Sollen wir zu Fuß gehen?',
                marks: [
                  ['nur einmal pro Stunde', 'clue'],
                  ['zu Fuß gehen', 'trap'],
                ],
              },
              {
                speaker: 'Tom',
                gender: 'male',
                de: 'Zu Fuß brauchen wir 40 Minuten, das ist zu weit. Fahren wir doch mit dem Fahrrad! Dann sind wir in zehn Minuten dort.',
                marks: [
                  ['das ist zu weit', 'clue'],
                  ['mit dem Fahrrad', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Gute Idee! Ich hole gleich mein Fahrrad.',
                marks: [
                  ['hole gleich mein Fahrrad', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Wie fahren Tom und Lakshmi zum Schwimmbad?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit dem Fahrrad.' },
                  { key: 'b', label: 'b', text: 'Mit dem Bus.' },
                  { key: 'c', label: 'c', text: 'Zu Fuß.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Vorschlags-Falle',
                  en: 'Rejected-ideas trap',
                  ne: 'अस्वीकार गरिएका सुझावको जाल',
                },
                evidence: 'Fahren wir doch mit dem Fahrrad! … Ich hole gleich mein Fahrrad.',
                explain: {
                  en: 'They reject the bus (only once an hour) and walking (40 minutes is too far), and agree to ride their bikes.',
                  ne: 'बस घण्टामा एक पटक मात्र चल्छ र हिँडेर ४० मिनेट टाढा पर्छ भनेर दुवैले अस्वीकार गर्छन्। अन्त्यमा साइकलमै जाने पक्का हुन्छ।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Leon',
                gender: 'male',
                de: 'Morgen hat Mia Geburtstag! Hast du schon ein Geschenk? Vielleicht Blumen?',
                marks: [
                  ['Blumen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Blumen bekommt sie bestimmt schon von ihren Eltern. Und eine Tasche ist uns zu teuer. Aber Mia liest doch sehr gern!',
                marks: [
                  ['Blumen bekommt sie bestimmt schon', 'trap'],
                  ['eine Tasche ist uns zu teuer', 'trap'],
                  ['liest doch sehr gern', 'clue'],
                ],
              },
              {
                speaker: 'Leon',
                gender: 'male',
                de: 'Stimmt! Dann kaufen wir ihr ein schönes Buch über Reisen.',
                marks: [
                  ['kaufen wir ihr ein schönes Buch', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was kaufen Leon und Lakshmi für Mia?',
                options: [
                  { key: 'a', label: 'a', text: 'Blumen.' },
                  { key: 'b', label: 'b', text: 'Ein Buch.' },
                  { key: 'c', label: 'c', text: 'Eine Tasche.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Entscheidungs-Falle',
                  en: 'Brainstorming-vs.-decision trap',
                  ne: 'छलफल र अन्तिम निर्णयको जाल',
                },
                evidence: 'Dann kaufen wir ihr ein schönes Buch über Reisen.',
                explain: {
                  en: 'Flowers (from her parents) and a bag (too expensive) are both ruled out; they decide to buy her a travel book.',
                  ne: 'फूल आमाबुबाबाट पाइहाल्छिन् र झोला महँगो पर्छ भनेर छाड्छन्। अन्त्यमा किताब किन्ने निर्णय गर्छन्।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Besucher',
                gender: 'male',
                de: 'Entschuldigung, wo finde ich hier im Museum das Café? Ich möchte gern einen Kaffee trinken.',
                marks: [
                  ['das Café', 'clue'],
                ],
              },
              {
                speaker: 'Mitarbeiterin',
                gender: 'female',
                de: 'Hier im Erdgeschoss sind nur die Kasse und die Toiletten. Im ersten Stock sehen Sie unsere Foto-Ausstellung. Das Café ist ganz oben im zweiten Stock.',
                marks: [
                  ['im Erdgeschoss', 'trap'],
                  ['Im ersten Stock', 'trap'],
                  ['Das Café ist ganz oben im zweiten Stock', 'answer'],
                ],
              },
              {
                speaker: 'Besucher',
                gender: 'male',
                de: 'Im zweiten Stock, vielen Dank! Gibt es einen Aufzug?',
                marks: [
                  ['Im zweiten Stock', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Wo ist das Café im Museum?',
                options: [
                  { key: 'a', label: 'a', text: 'Im Erdgeschoss.' },
                  { key: 'b', label: 'b', text: 'Im ersten Stock.' },
                  { key: 'c', label: 'c', text: 'Im zweiten Stock.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Etagen-Falle',
                  en: 'Floor-number mix-up trap',
                  ne: 'तल्ला झुक्किने जाल',
                },
                evidence: 'Das Café ist ganz oben im zweiten Stock.',
                explain: {
                  en: 'The ticket desk is on the ground floor and the photo exhibition is on the first floor; the café is on the second floor.',
                  ne: 'भुइँतल्लामा टिकट काउन्टर र पहिलो तल्लामा फोटो प्रदर्शनी छ; क्याफे चाहिँ दोस्रो तल्लामा छ।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 6',
            turns: [
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Guten Tag! Ich bin neu in der Bibliothek. Wie lange darf ich Bücher mit nach Hause nehmen?',
                marks: [
                  ['Wie lange darf ich Bücher', 'clue'],
                ],
              },
              {
                speaker: 'Bibliothekar',
                gender: 'male',
                de: 'Zeitungen dürfen Sie eine Woche behalten und Filme zwei Wochen. Für Bücher haben Sie vier Wochen Zeit.',
                marks: [
                  ['Zeitungen', 'clue'],
                  ['eine Woche', 'trap'],
                  ['Filme', 'clue'],
                  ['zwei Wochen', 'trap'],
                  ['Für Bücher haben Sie vier Wochen Zeit', 'answer'],
                ],
              },
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Vier Wochen für Bücher, das ist prima! Danke schön.',
                marks: [
                  ['Vier Wochen für Bücher', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'mc3',
                prompt: 'Wie lange darf die Frau die Bücher behalten?',
                options: [
                  { key: 'a', label: 'a', text: 'Vier Wochen.' },
                  { key: 'b', label: 'b', text: 'Zwei Wochen.' },
                  { key: 'c', label: 'c', text: 'Eine Woche.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zuordnungs- & Zahlen-Falle',
                  en: 'Item-to-time mismatch trap',
                  ne: 'वस्तु र अवधि मिसिने जाल',
                },
                evidence: 'Für Bücher haben Sie vier Wochen Zeit.',
                explain: {
                  en: '1 week is for newspapers and 2 weeks is for films; books can be kept for 4 weeks.',
                  ne: '१ हप्ता पत्रिकाका लागि र २ हप्ता फिल्मका लागि हो; किताब चाहिँ ४ हप्तासम्म राख्न पाइन्छ।',
                },
              },
            ],
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 2 — 4 Durchsagen (1× hören, Richtig/Falsch, Aufgaben 7–10)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Durchsagen',
        plays: 1,
        preReadSec: 15,
        directionsDe: 'Kreuzen Sie an: Richtig oder Falsch. Sie hören jeden Text nur einmal.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Das Museum schließt heute um 18 Uhr.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Durchsage 1',
            turns: [
              {
                speaker: 'Durchsage',
                gender: 'female',
                de: 'Liebe Gäste im Hallenbad! Normalerweise sind wir bis 21 Uhr geöffnet. Heute müssen wir das Schwimmbecken sauber machen, deshalb schließt das Schwimmbad schon um 20 Uhr. Bitte gehen Sie bis 19 Uhr 45 aus dem Wasser.',
                marks: [
                  ['Normalerweise sind wir bis 21 Uhr geöffnet', 'trap'],
                  ['schließt das Schwimmbad schon um 20 Uhr', 'answer'],
                  ['bis 19 Uhr 45 aus dem Wasser', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Heute kann man bis 21 Uhr schwimmen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ausnahme-Falle',
                  en: 'Normal hours vs. today trap',
                  ne: 'सामान्य समय र आजको अपवादको जाल',
                },
                evidence: 'deshalb schließt das Schwimmbad schon um 20 Uhr. Bitte gehen Sie bis 19 Uhr 45 aus dem Wasser.',
                explain: {
                  en: '21:00 is the usual closing time, but today the pool closes early at 20:00 and swimmers must leave the water by 19:45.',
                  ne: '२१ बजे सामान्य बन्द हुने समय हो, तर आज सफाइले गर्दा २० बजे नै बन्द हुन्छ र १९:४५ सम्ममा पानीबाट निस्कनुपर्छ।',
                },
              },
            ],
          },
          {
            label: 'Durchsage 2',
            turns: [
              {
                speaker: 'Durchsage',
                gender: 'male',
                de: 'Achtung, eine wichtige Information für die Besucher im Kino! Der Film „Sommer am See“ um 19 Uhr 30 läuft heute nicht in Saal 2, sondern in Saal 5 im ersten Stock. Ihre Karten bleiben gültig.',
                marks: [
                  ['nicht in Saal 2', 'trap'],
                  ['sondern in Saal 5', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 8,
                format: 'rf',
                prompt: 'Der Film läuft heute in Saal 5.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Raum-Änderungs-Falle',
                  en: 'Room-change correction trap',
                  ne: 'हल परिवर्तनको जाल',
                },
                evidence: 'läuft heute nicht in Saal 2, sondern in Saal 5 im ersten Stock.',
                explain: {
                  en: 'The announcement corrects the screening room with "nicht … sondern": not Hall 2, today it plays in Hall 5.',
                  ne: 'घोषणाले "nicht … sondern" भनेर सच्याएको छ: हल २ मा होइन, आज हल ५ मा फिल्म चल्छ।',
                },
              },
            ],
          },
          {
            label: 'Durchsage 3',
            turns: [
              {
                speaker: 'Durchsage',
                gender: 'female',
                de: 'Liebe Besucherinnen und Besucher der Stadtbibliothek! In 15 Minuten, um 16 Uhr, beginnt unsere kostenlose Führung. Der Treffpunkt ist heute nicht am Haupteingang, sondern im Lesesaal im ersten Stock.',
                marks: [
                  ['nicht am Haupteingang', 'trap'],
                  ['sondern im Lesesaal im ersten Stock', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Die Führung in der Bibliothek beginnt am Haupteingang.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Verneinungs-Falle',
                  en: 'Negation-before-place trap',
                  ne: 'ठाउँअगाडि नकार (nicht) आउने जाल',
                },
                evidence: 'Der Treffpunkt ist heute nicht am Haupteingang, sondern im Lesesaal im ersten Stock.',
                explain: {
                  en: 'You hear "Haupteingang", but right before it is "nicht" — the meeting point moved to the reading room on the first floor.',
                  ne: '"Haupteingang" शब्द सुने पनि त्यसको ठीक अगाडि "nicht" छ — भेट्ने ठाउँ पहिलो तल्लाको रिडिङ रुम हो।',
                },
              },
            ],
          },
          {
            label: 'Durchsage 4',
            turns: [
              {
                speaker: 'Durchsage',
                gender: 'male',
                de: 'Achtung im Sportzentrum! Wir haben auf dem Tennisplatz Nummer 3 eine blaue Sporttasche gefunden. Die Tasche liegt jetzt an der Information direkt am Eingang. Bitte holen Sie die Tasche dort ab.',
                marks: [
                  ['auf dem Tennisplatz Nummer 3', 'trap'],
                  ['eine blaue Sporttasche', 'clue'],
                  ['liegt jetzt an der Information', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 10,
                format: 'rf',
                prompt: 'Die blaue Sporttasche ist jetzt an der Information.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Ortswechsel-Falle',
                  en: 'Found-here vs. now-here trap',
                  ne: 'भेटिएको ठाउँ र अहिलेको ठाउँको जाल',
                },
                evidence: 'Die Tasche liegt jetzt an der Information direkt am Eingang.',
                explain: {
                  en: 'The bag was found on tennis court 3, and right now ("jetzt") it is waiting at the information desk by the entrance.',
                  ne: 'झोला टेनिस कोर्ट ३ मा भेटिएको थियो, तर अहिले ("jetzt") मुख्य ढोकाको इन्फर्मेसन डेस्कमा राखिएको छ।',
                },
              },
            ],
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 3 — 5 Telefonansagen (2× hören, MC3, Aufgaben 11–15)
      // ───────────────────────────────────────────────────────────────────────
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
                speaker: 'Lukas',
                gender: 'male',
                de: 'Hallo Lakshmi, hier ist Lukas! Wegen meiner Geburtstagsparty am Samstag: Wir fangen nicht um 17 Uhr an, ich muss vorher noch einkaufen. Komm bitte erst um 18 Uhr 30! Ab 19 Uhr gibt es warmes Essen. Bis Samstag!',
                marks: [
                  ['nicht um 17 Uhr', 'trap'],
                  ['erst um 18 Uhr 30', 'answer'],
                  ['Ab 19 Uhr gibt es warmes Essen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wann beginnt die Geburtstagsparty am Samstag?',
                options: [
                  { key: 'a', label: 'a', text: 'Um 17 Uhr.' },
                  { key: 'b', label: 'b', text: 'Um 18 Uhr 30.' },
                  { key: 'c', label: 'c', text: 'Um 19 Uhr.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zeit-Verschiebungs-Falle',
                  en: 'Rescheduled start-time trap',
                  ne: 'समय सरेको जाल',
                },
                evidence: 'Wir fangen nicht um 17 Uhr an … Komm bitte erst um 18 Uhr 30!',
                explain: {
                  en: '17:00 is cancelled ("nicht um 17 Uhr") and 19:00 is when hot food is served; the party starts at 18:30.',
                  ne: '१७ बजेको समय रद्द भयो ("nicht um 17 Uhr") र १९ बजे खानाको समय हो; पार्टी १८:३० मा सुरु हुन्छ।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 2',
            turns: [
              {
                speaker: 'Frau Weber',
                gender: 'female',
                de: 'Guten Tag, hier ist Frau Weber vom Sportverein Aktiv. Ihr Tenniskurs am Dienstag fällt leider aus, denn der Trainer ist krank. Am Mittwoch ist die Halle besetzt, aber am Freitag um 17 Uhr machen wir den Kurs. Auf Wiederhören!',
                marks: [
                  ['am Dienstag fällt leider aus', 'trap'],
                  ['Am Mittwoch ist die Halle besetzt', 'trap'],
                  ['am Freitag um 17 Uhr machen wir den Kurs', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wann findet der Tenniskurs diese Woche statt?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Dienstag.' },
                  { key: 'b', label: 'b', text: 'Am Mittwoch.' },
                  { key: 'c', label: 'c', text: 'Am Freitag.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Termin-Änderungs-Falle',
                  en: 'Cancelled-day & new-day trap',
                  ne: 'रद्द भएको दिन र नयाँ दिनको जाल',
                },
                evidence: 'aber am Freitag um 17 Uhr machen wir den Kurs.',
                explain: {
                  en: 'Tuesday is cancelled (trainer is sick) and Wednesday the hall is booked; the replacement class is on Friday.',
                  ne: 'मंगलबार प्रशिक्षक बिरामी भएर रद्द भयो र बुधबार हल खाली छैन; त्यसैले कक्षा शुक्रबार हुन्छ।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 3',
            turns: [
              {
                speaker: 'Ansage',
                gender: 'female',
                de: 'Willkommen im Stadtmuseum! Am Montag haben wir geschlossen. Von Dienstag bis Samstag sind wir von 10 bis 18 Uhr für Sie da. Am Sonntag öffnen wir schon um 9 Uhr und schließen um 17 Uhr.',
                marks: [
                  ['Am Montag haben wir geschlossen', 'clue'],
                  ['Dienstag bis Samstag', 'clue'],
                  ['von 10 bis 18 Uhr', 'trap'],
                  ['Am Sonntag öffnen wir schon um 9 Uhr', 'answer'],
                  ['schließen um 17 Uhr', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Wann öffnet das Museum am Sonntag?',
                options: [
                  { key: 'a', label: 'a', text: 'Um 9 Uhr.' },
                  { key: 'b', label: 'b', text: 'Um 10 Uhr.' },
                  { key: 'c', label: 'c', text: 'Um 17 Uhr.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Öffnen-vs.-Schließen-Falle',
                  en: 'Open-vs.-close & weekday trap',
                  ne: 'खुल्ने र बन्द हुने समयको जाल',
                },
                evidence: 'Am Sonntag öffnen wir schon um 9 Uhr und schließen um 17 Uhr.',
                explain: {
                  en: '10:00 is for Tuesday to Saturday, and 17:00 is Sunday closing time; on Sunday the museum opens at 9:00.',
                  ne: '१० बजे मंगलबारदेखि शनिबारको समय हो र १७ बजे आइतबार बन्द हुने समय हो; आइतबार म्युजियम ९ बजे खुल्छ।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 4',
            turns: [
              {
                speaker: 'Herr Klein',
                gender: 'male',
                de: 'Guten Tag, Frau Shrestha! Hier spricht Herr Klein von der Stadtbibliothek. Ihr bestelltes Deutschbuch ist heute am Donnerstag angekommen. Sie können es bis Samstag bei uns abholen. Ab Montag geben wir das Buch an andere Leser weiter. Vielen Dank!',
                marks: [
                  ['heute am Donnerstag', 'trap'],
                  ['bis Samstag bei uns abholen', 'answer'],
                  ['Ab Montag geben wir das Buch an andere Leser weiter', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Bis wann kann Frau Shrestha das Buch abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Bis Donnerstag.' },
                  { key: 'b', label: 'b', text: 'Bis Samstag.' },
                  { key: 'c', label: 'c', text: 'Bis Montag.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Frist-Falle',
                  en: 'Arrival-day vs. deadline trap',
                  ne: 'आएको दिन र अन्तिम म्यादको जाल',
                },
                evidence: 'Sie können es bis Samstag bei uns abholen.',
                explain: {
                  en: 'Thursday is only when the book arrived, and on Monday it goes to someone else; the pickup deadline is Saturday.',
                  ne: 'बिहीबार किताब आइपुगेको दिन हो र सोमबार अरूलाई दिइन्छ; किताब लिन पाउने अन्तिम दिन शनिबार हो।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 5',
            turns: [
              {
                speaker: 'Klara',
                gender: 'female',
                de: 'Hallo Lakshmi, hier ist Klara! Ich habe die Kinokarten für heute Abend reserviert. Bitte ruf mich kurz zurück, wenn du später kommst. Meine alte Nummer geht nicht mehr. Meine neue Nummer ist 0172 56 89 41. Ich wiederhole: 0172 56 89 41. Tschüss!',
                marks: [
                  ['alte Nummer geht nicht mehr', 'clue'],
                  ['neue Nummer ist 0172 56 89 41', 'answer'],
                  ['Ich wiederhole: 0172 56 89 41', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wie ist Klaras neue Handynummer?',
                options: [
                  { key: 'a', label: 'a', text: '0172 65 89 41' },
                  { key: 'b', label: 'b', text: '0172 56 98 41' },
                  { key: 'c', label: 'c', text: '0172 56 89 41' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zahlendreher-Falle',
                  en: 'Reversed two-digit number trap',
                  ne: 'दुई अङ्क उल्टो सुनिने जाल',
                },
                evidence: 'Meine neue Nummer ist 0172 56 89 41. Ich wiederhole: 0172 56 89 41.',
                explain: {
                  en: 'Watch German two-digit order: "sechsundfünfzig" is 56 (not 65), and "neunundachtzig" is 89 (not 98). The right number is 0172 56 89 41.',
                  ne: 'जर्मनमा दुई अङ्क उल्टो बोलिन्छ: "sechsundfünfzig" भनेको ५६ हो (६५ होइन) र "neunundachtzig" भनेको ८९ हो (९८ होइन)। सही नम्बर 0172 56 89 41 हो।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LESEN — 25 Minuten · 15 Aufgaben (1–15)
  // ═══════════════════════════════════════════════════════════════════════════
  lesen: {
    minutes: 25,
    parts: [
      // ───────────────────────────────────────────────────────────────────────
      // LESEN TEIL 1 — 2 Kurze Briefe & E-Mails (Richtig/Falsch, Aufgaben 1–5)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Kurze Briefe & E-Mails',
        suggestedMin: 8,
        directionsDe: 'Lesen Sie die beiden E-Mails und die Aufgaben 1 bis 5. Kreuzen Sie an: Richtig oder Falsch.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Tobias hat am Samstag Geburtstag.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'email',
            header: 'Einladung zu meinem Geburtstag!',
            subhead: 'Von: Tobias Lindner · An: Lakshmi Shrestha · Montag, 4. Mai',
            paragraphs: [
              {
                de: 'Liebe Lakshmi, am Samstag werde ich 22 Jahre alt! Ich möchte mit unseren Freunden aus dem Deutschkurs feiern. Wir treffen uns um 17 Uhr im Kino „Stern“ und schauen zusammen einen lustigen Film.',
                marks: [
                  ['am Samstag werde ich 22 Jahre alt', 'clue'],
                  ['um 17 Uhr im Kino „Stern“', 'answer'],
                ],
              },
              {
                de: 'Nach dem Film gehen wir um 19 Uhr 30 in das kleine Restaurant neben dem Kino und essen Pizza. Ich bezahle die Pizza und die Getränke für alle — nur die Kinokarte kauft jeder selbst.',
                marks: [
                  ['Nach dem Film', 'answer'],
                  ['essen Pizza', 'answer'],
                  ['Ich bezahle die Pizza und die Getränke', 'trap'],
                  ['nur die Kinokarte kauft jeder selbst', 'answer'],
                ],
              },
              {
                de: 'Kannst du kommen? Schreib mir bitte bis Donnerstag! Ich freue mich sehr auf dich. Liebe Grüße, Tobias',
                marks: [],
              },
            ],
          },
          {
            docType: 'email',
            header: 'Neuer Sportverein und Schwimmen am Sonntag',
            subhead: 'Von: Nina Bauer · An: Lakshmi Shrestha · Mittwoch, 6. Mai',
            paragraphs: [
              {
                de: 'Hallo Lakshmi, wie geht es dir? Ich bin seit einer Woche in einem neuen Sportverein in der Parkstraße. Jeden Dienstag und Donnerstag spiele ich dort Badminton. Der Kurs kostet nur 25 Euro im Monat und die Leute sind sehr nett!',
                marks: [
                  ['Jeden Dienstag und Donnerstag', 'answer'],
                  ['spiele ich dort Badminton', 'clue'],
                ],
              },
              {
                de: 'Am Sonntag möchte ich aber nicht in den Sportverein gehen, sondern ins Hallenbad fahren. Mein Bruder Jan kommt nicht mit, denn er muss am Sonntag arbeiten. Hast du Lust und Zeit?',
                marks: [
                  ['ins Hallenbad fahren', 'clue'],
                  ['Mein Bruder Jan kommt nicht mit', 'answer'],
                  ['denn er muss am Sonntag arbeiten', 'clue'],
                ],
              },
              {
                de: 'Das Schwimmbad öffnet um 9 Uhr, aber ich möchte erst um 10 Uhr 30 losfahren. Wir können zusammen den Bus Nummer 14 nehmen. Ruf mich heute Abend kurz an! Viele Grüße, Nina',
                marks: [
                  ['öffnet um 9 Uhr', 'trap'],
                  ['erst um 10 Uhr 30 losfahren', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Tobias und seine Freunde gehen zuerst ins Kino und danach essen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Reihenfolge-Falle',
              en: 'Event-order check',
              ne: 'कामको क्रम जाँच्ने जाल',
            },
            evidence: 'Wir treffen uns um 17 Uhr im Kino „Stern“ … Nach dem Film gehen wir um 19 Uhr 30 in das kleine Restaurant … und essen Pizza.',
            explain: {
              en: 'First they meet at the cinema at 17:00, and after the film ("Nach dem Film") at 19:30 they go eat pizza — exact match.',
              ne: 'पहिले १७ बजे सिनेमा हेर्छन् र फिल्मपछि ("Nach dem Film") १९:३० मा पिज्जा खान जान्छन् — ठ्याक्कै मिल्छ।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Tobias bezahlt die Kinokarten für seine Gäste.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Ausnahme-Falle (nur)',
              en: 'Partial-payment exception trap',
              ne: 'आंशिक खर्चको अपवादको जाल',
            },
            evidence: 'Ich bezahle die Pizza und die Getränke für alle — nur die Kinokarte kauft jeder selbst.',
            explain: {
              en: 'Tobias pays for pizza and drinks, NOT the cinema tickets — everyone buys their own ticket ("kauft jeder selbst").',
              ne: 'टोबियासले पिज्जा र ड्रिङ्क्स मात्र तिर्छन्, सिनेमाको टिकट होइन — टिकट सबैले आफैँ किन्ने ("kauft jeder selbst")।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Nina macht zweimal pro Woche Sport im neuen Verein.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Zähl- & Paraphrase-Falle',
              en: 'Day-counting paraphrase trap',
              ne: 'दिन गनेर अर्थ मिलाउने जाल',
            },
            evidence: 'Jeden Dienstag und Donnerstag spiele ich dort Badminton.',
            explain: {
              en: 'Every Tuesday and Thursday equals twice a week ("zweimal pro Woche"). Count the named days carefully.',
              ne: 'हरेक मंगलबार र बिहीबार भनेकै हप्तामा दुई पटक ("zweimal pro Woche") हो। लेखिएका दिन ध्यान दिएर गन्नुहोस्।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Ninas Bruder Jan geht am Sonntag mit ins Schwimmbad.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Verneinungs-Falle',
              en: 'Negation trap (nicht mit)',
              ne: 'नकार (nicht mit) को जाल',
            },
            evidence: 'Mein Bruder Jan kommt nicht mit, denn er muss am Sonntag arbeiten.',
            explain: {
              en: 'Jan is mentioned right next to the pool plan, but he cannot come because he has to work on Sunday ("kommt nicht mit").',
              ne: 'भाइ जानको नाम त छ, तर आइतबार काम परेकाले उनी सँगै आउँदैनन् ("kommt nicht mit")।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Nina möchte am Sonntag schon um 9 Uhr losfahren.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Öffnungszeit-vs.-Treffzeit-Falle',
              en: 'Opening time vs. leaving time trap',
              ne: 'खुल्ने समय र निस्कने समयको जाल',
            },
            evidence: 'Das Schwimmbad öffnet um 9 Uhr, aber ich möchte erst um 10 Uhr 30 losfahren.',
            explain: {
              en: '9:00 is when the pool opens, not when Nina wants to leave — she wants to leave at 10:30 ("erst um 10 Uhr 30").',
              ne: '९ बजे स्विमिङ पुल खुल्ने समय मात्र हो; निना १०:३० बजे मात्र निस्कन चाहन्छिन् ("erst um 10 Uhr 30")।',
            },
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // LESEN TEIL 2 — Webseiten & Anzeigen (MC2 a/b, Aufgaben 6–10)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Webseiten & Anzeigen',
        suggestedMin: 8,
        directionsDe: 'Lesen Sie die Aufgaben 6 bis 10 und die Webseiten (a oder b). Welche Webseite passt? Kreuzen Sie an: a oder b.',
        beispiel: {
          num: '0',
          format: 'mc2',
          prompt: 'Sie suchen einen Deutschkurs am Abend.',
          options: [
            { key: 'a', label: 'a', text: 'www.sprachschule-abend.de' },
            { key: 'b', label: 'b', text: 'www.kinder-ferienkurs.de' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Webseiten & Hinweise',
            cards: [
              {
                key: '1a',
                title: 'www.sportkids-aktiv.de',
                meta: 'Aufgabe 6 · Webseite a',
                de: 'Sportverein für Kinder und Jugendliche von 6 bis 15 Jahren! Fußballtraining jeden Dienstag und Donnerstag von 15 bis 17 Uhr. Anmeldung direkt auf dem Sportplatz.',
                marks: [
                  ['für Kinder und Jugendliche von 6 bis 15 Jahren', 'trap'],
                  ['von 15 bis 17 Uhr', 'trap'],
                ],
              },
              {
                key: '1b',
                title: 'www.fc-freizeit-ev.de',
                meta: 'Aufgabe 6 · Webseite b',
                de: 'Fußball für Erwachsene — Frauen und Männer ab 18 Jahren! Training jeden Montag und Mittwoch von 19 bis 21 Uhr. Neue Mitglieder können zweimal kostenlos mitspielen!',
                marks: [
                  ['Fußball für Erwachsene', 'answer'],
                  ['von 19 bis 21 Uhr', 'answer'],
                ],
              },
              {
                key: '2a',
                title: 'www.technik-welt-museum.de',
                meta: 'Aufgabe 7 · Webseite a',
                de: 'Technikmuseum im Zentrum: Alte Autos, Züge und Fahrräder. Geöffnet jeden Tag von 10 bis 18 Uhr — auch am Montag! Eintritt: 7 Euro, Studierende 4 Euro.',
                marks: [
                  ['Geöffnet jeden Tag von 10 bis 18 Uhr', 'clue'],
                  ['auch am Montag!', 'answer'],
                ],
              },
              {
                key: '2b',
                title: 'www.kunstmuseum-altstadt.de',
                meta: 'Aufgabe 7 · Webseite b',
                de: 'Kunstmuseum Altstadt: Moderne Bilder und Fotos. Öffnungszeiten: Dienstag bis Sonntag, 10 bis 19 Uhr. Am Montag ist das Museum geschlossen. Jeden Mittwoch Eintritt frei!',
                marks: [
                  ['Dienstag bis Sonntag', 'clue'],
                  ['Am Montag ist das Museum geschlossen', 'trap'],
                ],
              },
              {
                key: '3a',
                title: 'www.kino-palast-mitte.de',
                meta: 'Aufgabe 8 · Webseite a',
                de: 'Kino Palast: Alle neuen Filme auf Deutsch! Heute um 18 Uhr und 20 Uhr 30. Große Säle, Popcorn und kalte Getränke. Karten ab 10 Euro an der Kasse.',
                marks: [
                  ['Alle neuen Filme auf Deutsch!', 'trap'],
                ],
              },
              {
                key: '3b',
                title: 'www.filmclub-europa.de',
                meta: 'Aufgabe 8 · Webseite b',
                de: 'Filmclub Europa: Internationale Filme auf Englisch, Französisch und Spanisch! Heute um 19 Uhr 45: „London Nights“ auf Englisch!',
                marks: [
                  ['auf Englisch, Französisch und Spanisch', 'clue'],
                  ['Heute um 19 Uhr 45: „London Nights“ auf Englisch!', 'answer'],
                ],
              },
              {
                key: '4a',
                title: 'www.hallenbad-nord.de',
                meta: 'Aufgabe 9 · Webseite a',
                de: 'Hallenbad Nord: Frühschwimmen für alle! Montag bis Samstag ab 6 Uhr 30 bis 20 Uhr geöffnet. Sonntag 9 bis 18 Uhr. Tageskarte: 5 Euro.',
                marks: [
                  ['Frühschwimmen', 'clue'],
                  ['Montag bis Samstag ab 6 Uhr 30', 'answer'],
                ],
              },
              {
                key: '4b',
                title: 'www.freibad-sonnenpark.de',
                meta: 'Aufgabe 9 · Webseite b',
                de: 'Freibad Sonnenpark: Großes Schwimmbecken draußen mit Wiese und Café. Geöffnet von Mai bis September täglich von 9 bis 20 Uhr. Bei Regen leider geschlossen.',
                marks: [
                  ['täglich von 9 bis 20 Uhr', 'trap'],
                ],
              },
              {
                key: '5a',
                title: 'www.buchladen-lesewelt.de',
                meta: 'Aufgabe 10 · Webseite a',
                de: 'Buchhandlung Lesewelt: Über 20.000 Bücher, Wörterbücher und Zeitungen zum Kaufen. Bestellungen kommen in 24 Stunden. Montag bis Samstag 9 bis 19 Uhr.',
                marks: [
                  ['Buchhandlung', 'trap'],
                  ['zum Kaufen', 'trap'],
                ],
              },
              {
                key: '5b',
                title: 'www.stadtbibliothek-zentrum.de',
                meta: 'Aufgabe 10 · Webseite b',
                de: 'Stadtbibliothek Zentrum: Bücher und Filme ausleihen mit Bibliotheksausweis. Im Lesesaal gibt es 20 Computer und kostenloses WLAN für alle Besucher!',
                marks: [
                  ['Stadtbibliothek', 'clue'],
                  ['20 Computer und kostenloses WLAN', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc2',
            prompt: 'Sie möchten am Abend nach der Arbeit Fußball spielen. Welche Webseite passt?',
            options: [
              { key: 'a', label: 'a', text: '1a · www.sportkids-aktiv.de' },
              { key: 'b', label: 'b', text: '1b · www.fc-freizeit-ev.de' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Alters- & Zeit-Falle',
              en: 'Age-group & time-of-day trap',
              ne: 'उमेर समूह र समयको जाल',
            },
            evidence: 'Fußball für Erwachsene — Frauen und Männer ab 18 Jahren! Training jeden Montag und Mittwoch von 19 bis 21 Uhr.',
            explain: {
              en: 'Card 1a is only for children aged 6–15 in the afternoon (15:00–17:00). Card 1b offers adult football in the evening (19:00–21:00).',
              ne: 'कार्ड १a ६–१५ वर्षका बालबालिकाका लागि दिउँसो १५–१७ बजे मात्र हो। कार्ड १b मा वयस्कका लागि साँझ १९–२१ बजे फुटबल छ।',
            },
          },
          {
            num: 7,
            format: 'mc2',
            prompt: 'Sie haben am Montag frei und möchten ein Museum besuchen. Welche Webseite passt?',
            options: [
              { key: 'a', label: 'a', text: '2a · www.technik-welt-museum.de' },
              { key: 'b', label: 'b', text: '2b · www.kunstmuseum-altstadt.de' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ruhetag-Falle',
              en: 'Monday-closed trap',
              ne: 'सोमबार बन्द हुने दिनको जाल',
            },
            evidence: 'Geöffnet jeden Tag von 10 bis 18 Uhr — auch am Montag!',
            explain: {
              en: 'Many German museums close on Monday — Card 2b explicitly says "Am Montag ist das Museum geschlossen", while Card 2a is open on Monday too.',
              ne: 'धेरै जर्मन म्युजियम सोमबार बन्द हुन्छन् — कार्ड २b मा सोमबार बन्द ("geschlossen") लेखिएको छ, तर कार्ड २a सोमबार पनि खुला छ।',
            },
          },
          {
            num: 8,
            format: 'mc2',
            prompt: 'Sie möchten heute Abend einen Film auf Englisch sehen. Welche Webseite passt?',
            options: [
              { key: 'a', label: 'a', text: '3a · www.kino-palast-mitte.de' },
              { key: 'b', label: 'b', text: '3b · www.filmclub-europa.de' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Sprach-Falle',
              en: 'Film-language trap',
              ne: 'फिल्मको भाषाको जाल',
            },
            evidence: 'Heute um 19 Uhr 45: „London Nights“ auf Englisch!',
            explain: {
              en: 'Card 3a shows all films in German only ("auf Deutsch!"). Card 3b plays an English film tonight at 19:45.',
              ne: 'कार्ड ३a मा सबै फिल्म जर्मन भाषामा मात्र छन्। कार्ड ३b मा आज साँझ १९:४५ मा अङ्ग्रेजी फिल्म चल्छ।',
            },
          },
          {
            num: 9,
            format: 'mc2',
            prompt: 'Sie möchten am Samstag früh um 7 Uhr schwimmen gehen. Welche Webseite passt?',
            options: [
              { key: 'a', label: 'a', text: '4a · www.hallenbad-nord.de' },
              { key: 'b', label: 'b', text: '4b · www.freibad-sonnenpark.de' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Öffnungszeiten-Falle',
              en: 'Early-opening time trap',
              ne: 'बिहान खुल्ने समयको जाल',
            },
            evidence: 'Montag bis Samstag ab 6 Uhr 30 bis 20 Uhr geöffnet.',
            explain: {
              en: 'Card 4b does not open until 9:00, which is too late for 7:00. Card 4a opens Monday to Saturday from 6:30.',
              ne: 'कार्ड ४b बिहान ९ बजे मात्र खुल्छ, ७ बजेका लागि ढिलो भयो। कार्ड ४a सोमबारदेखि शनिबार ६:३० बाटै खुला हुन्छ।',
            },
          },
          {
            num: 10,
            format: 'mc2',
            prompt: 'Sie möchten in der Bibliothek kostenlos im Internet arbeiten. Welche Webseite passt?',
            options: [
              { key: 'a', label: 'a', text: '5a · www.buchladen-lesewelt.de' },
              { key: 'b', label: 'b', text: '5b · www.stadtbibliothek-zentrum.de' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kategorie-Falle (Buchladen vs. Bibliothek)',
              en: 'Bookshop vs. library trap',
              ne: 'किताब पसल र लाइब्रेरीबीचको जाल',
            },
            evidence: 'Im Lesesaal gibt es 20 Computer und kostenloses WLAN für alle Besucher!',
            explain: {
              en: 'Card 5a is a bookshop selling books ("zum Kaufen"). Card 5b is the city library with 20 computers and free Wi-Fi ("kostenloses WLAN").',
              ne: 'कार्ड ५a किताब बेच्ने पसल ("Buchhandlung") हो। कार्ड ५b चाहिँ २० वटा कम्प्युटर र फ्री वाइफाइ भएको सिटी लाइब्रेरी हो।',
            },
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // LESEN TEIL 3 — Schilder & Hinweise (Richtig/Falsch, Aufgaben 11–15)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'Schilder & Hinweise',
        suggestedMin: 9,
        directionsDe: 'Lesen Sie die Schilder und die Aufgaben 11 bis 15. Kreuzen Sie an: Richtig oder Falsch.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Auf dem Spielplatz im Park darf man Hunde mitnehmen.',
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
                title: 'Schild am Eingang im Schwimmbad',
                de: 'Liebe Gäste! Bitte nehmen Sie kein Glas und keine Flaschen mit in die Schwimmhalle. Essen und Trinken sind nur im Café erlaubt. Vielen Dank!',
                marks: [
                  ['kein Glas und keine Flaschen', 'clue'],
                  ['Essen und Trinken sind nur im Café erlaubt', 'answer'],
                ],
              },
              {
                key: '12',
                title: 'Hinweis an der Museumskasse',
                de: 'Wichtige Information: Große Taschen und Rucksäcke dürfen Sie nicht mit in das Museum nehmen. Schließfächer finden Sie links neben der Kasse — sie kosten nichts (1 Euro Pfand).',
                marks: [
                  ['dürfen Sie nicht', 'trap'],
                  ['Schließfächer', 'clue'],
                  ['sie kosten nichts', 'answer'],
                  ['1 Euro Pfand', 'trap'],
                ],
              },
              {
                key: '13',
                title: 'Aushang an der Tür der Sporthalle',
                de: 'Achtung, liebe Mitglieder! Wegen Reparaturen bleibt die Sporthalle am Freitag, den 15. Mai, den ganzen Tag geschlossen. Alle Kurse am Samstag finden wie immer statt.',
                marks: [
                  ['am Freitag, den 15. Mai', 'trap'],
                  ['geschlossen', 'clue'],
                  ['Alle Kurse am Samstag finden wie immer statt', 'answer'],
                ],
              },
              {
                key: '14',
                title: 'Information an der Kinokasse',
                de: 'Kino-Tipp: Reservierte Karten müssen Sie bis 30 Minuten vor dem Film an der Kasse abholen. Danach verkaufen wir die Plätze weiter.',
                marks: [
                  ['Reservierte Karten', 'clue'],
                  ['bis 30 Minuten vor dem Film', 'answer'],
                ],
              },
              {
                key: '15',
                title: 'Schild im Lesesaal der Bibliothek',
                de: 'Liebe Leserinnen und Leser! Hier möchten viele Menschen ruhig lernen. Bitte schalten Sie Ihr Handy auf lautlos. Telefonieren ist nur im Flur draußen erlaubt.',
                marks: [
                  ['Handy auf lautlos', 'trap'],
                  ['Telefonieren ist nur im Flur draußen erlaubt', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'rf',
            prompt: 'Im Schwimmbad darf man am Wasser essen und trinken.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Orts-Einschränkungs-Falle (nur)',
              en: 'Allowed-only-here trap',
              ne: 'एउटा ठाउँमा मात्र अनुमति (nur) को जाल',
            },
            evidence: 'Essen und Trinken sind nur im Café erlaubt.',
            explain: {
              en: 'Food and drinks are allowed ONLY in the café ("nur im Café"), not inside the pool hall next to the water.',
              ne: 'खानपिन क्याफेमा मात्र ("nur im Café") गर्न पाइन्छ, स्विमिङ हलभित्र पानीछेउ होइन।',
            },
          },
          {
            num: 12,
            format: 'rf',
            prompt: 'Man kann seinen Rucksack kostenlos im Schließfach lassen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Pfand-vs.-Preis-Falle',
              en: 'Deposit vs. price trap',
              ne: 'धरौटी (Pfand) र शुल्कको जाल',
            },
            evidence: 'Schließfächer finden Sie links neben der Kasse — sie kosten nichts (1 Euro Pfand).',
            explain: {
              en: '"Sie kosten nichts" means the lockers are free ("kostenlos"). The 1 Euro "Pfand" is just a coin deposit you get back.',
              ne: '"sie kosten nichts" को अर्थ लकर नि:शुल्क ("kostenlos") हो। १ युरो "Pfand" भनेको पछि फिर्ता पाउने धरौटी मात्र हो।',
            },
          },
          {
            num: 13,
            format: 'rf',
            prompt: 'Am Samstag fallen alle Sportkurse aus.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Tages-Verwechslungs-Falle',
              en: 'Wrong-day closure trap',
              ne: 'बन्द हुने दिन उल्टिने जाल',
            },
            evidence: 'bleibt die Sporthalle am Freitag, den 15. Mai, den ganzen Tag geschlossen. Alle Kurse am Samstag finden wie immer statt.',
            explain: {
              en: 'The sports hall is closed on Friday only. On Saturday all classes run as usual ("finden wie immer statt").',
              ne: 'स्पोर्ट्स हल शुक्रबार मात्र बन्द हुन्छ। शनिबारका सबै कक्षा सधैँझैँ चल्छन् ("finden wie immer statt")।',
            },
          },
          {
            num: 14,
            format: 'rf',
            prompt: 'Reservierte Kinokarten soll man eine halbe Stunde vor dem Film holen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Zeit-Paraphrase-Falle',
              en: '30 minutes = half an hour paraphrase',
              ne: '३० मिनेट = आधा घण्टा अर्थ मिलानको जाल',
            },
            evidence: 'Reservierte Karten müssen Sie bis 30 Minuten vor dem Film an der Kasse abholen.',
            explain: {
              en: '"30 Minuten vor dem Film" matches "eine halbe Stunde vor dem Film" (half an hour before the movie).',
              ne: '"30 Minuten vor dem Film" भनेकै "eine halbe Stunde vor dem Film" (फिल्म सुरु हुनु आधा घण्टाअघि) हो।',
            },
          },
          {
            num: 15,
            format: 'rf',
            prompt: 'Im Flur darf man telefonieren.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Verbot-mit-Ausnahme-Falle',
              en: 'Rule-with-allowed-zone trap',
              ne: 'नियमभित्र अनुमति भएको ठाउँको जाल',
            },
            evidence: 'Telefonieren ist nur im Flur draußen erlaubt.',
            explain: {
              en: 'Phones must be silent in the reading room, but the final line confirms phoning IS allowed out in the hallway ("im Flur draußen erlaubt").',
              ne: 'रिडिङ रुममा फोन साइलेन्ट राख्नुपर्छ, तर अन्तिम वाक्यले बाहिर करिडोर ("im Flur") मा फोन गर्न पाइने स्पष्ट भनेको छ।',
            },
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SCHREIBEN — 20 Minuten · 2 Aufgaben (Formular + Kurze Mitteilung)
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
        directionsDe: 'Ihre Freundin Lakshmi Shrestha möchte sich in einem Sportverein anmelden. Helfen Sie ihr und schreiben Sie die fünf fehlenden Informationen in das Formular.',
        scenario: {
          de: 'Ihre Freundin Lakshmi Shrestha (20 Jahre alt) kommt aus Kathmandu in Nepal und wohnt seit März in Bonn, in der Mozartstraße 19 (Postleitzahl 53115). Sie möchte sich beim Sportverein „Fit am Rhein“ für einen Schwimmkurs anmelden. Im April hat sie keine Zeit, deshalb möchte sie erst ab dem 5. Mai starten. Der Kurs findet am Dienstagabend statt, denn am Donnerstag hat Lakshmi bis 19 Uhr Deutschkurs. Der Kurs kostet 35 Euro im Monat. Lakshmi möchte nicht bar bezahlen, sondern per Überweisung.',
          marks: [
            ['20 Jahre alt', 'trap'],
            ['seit März', 'trap'],
            ['Mozartstraße 19', 'answer'],
            ['Schwimmkurs', 'answer'],
            ['Im April hat sie keine Zeit', 'trap'],
            ['ab dem 5. Mai', 'answer'],
            ['am Dienstagabend', 'answer'],
            ['am Donnerstag', 'trap'],
            ['nicht bar bezahlen', 'trap'],
            ['Überweisung', 'answer'],
          ],
        },
        formTitle: 'Sportverein „Fit am Rhein“ — Kursanmeldung',
        givenRows: [
          { num: '0', label: 'Familienname, Vorname', value: 'Shrestha, Lakshmi' },
          { num: '0', label: 'Wohnort', value: '53115 Bonn' },
        ],
        fields: [
          {
            num: 1,
            label: 'Straße, Hausnummer',
            kind: 'text',
            answer: 'Mozartstraße 19',
            accepted: ['Mozartstraße 19', 'Mozartstrasse 19', 'Mozartstr. 19'],
            why: {
              en: 'Copy both the street name and house number cleanly. Do not repeat "53115 Bonn" — that is already filled in Wohnort above.',
              ne: 'सडकको नाम र घर नम्बर दुवै सफासँग सार्नुहोस्। "53115 Bonn" नदोहोर्‍याउनुहोस् — त्यो माथि Wohnort मा पहिल्यै लेखिएको छ।',
            },
          },
          {
            num: 2,
            label: 'Gewünschter Kurs',
            kind: 'choice',
            choices: ['Fußball', 'Schwimmkurs', 'Tennis'],
            answer: 'Schwimmkurs',
            accepted: ['Schwimmkurs'],
            why: {
              en: 'The text says she wants to sign up for a swimming course ("für einen Schwimmkurs anmelden").',
              ne: 'पाठअनुसार उनी पौडी कक्षा ("Schwimmkurs") मा भर्ना हुन चाहन्छिन्।',
            },
          },
          {
            num: 3,
            label: 'Kurstag',
            kind: 'choice',
            choices: ['Dienstag', 'Donnerstag'],
            answer: 'Dienstag',
            accepted: ['Dienstag'],
            why: {
              en: 'Thursday is her German class ("Deutschkurs") — a classic distractor. The sports course is on Tuesday evening ("am Dienstagabend").',
              ne: 'बिहीबार उनको जर्मन कक्षा ("Deutschkurs") छ — यो झुक्क्याउने जाल हो। खेल कक्षा मंगलबार साँझ ("am Dienstagabend") हो।',
            },
          },
          {
            num: 4,
            label: 'Kursbeginn (Datum)',
            kind: 'text',
            answer: '5. Mai',
            accepted: ['5. Mai', '05.05.', '05.05', '5.5.', '5.5', '5 Mai'],
            why: {
              en: 'March is when she moved to Bonn and in April she has no time; her course starts on 5 May ("ab dem 5. Mai").',
              ne: 'मार्च बोन सरेको महिना हो र अप्रिलमा समय छैन; कक्षा ५ मे ("ab dem 5. Mai") बाट सुरु हुन्छ।',
            },
          },
          {
            num: 5,
            label: 'Zahlungsweise',
            kind: 'choice',
            choices: ['Bar', 'Überweisung'],
            answer: 'Überweisung',
            accepted: ['Überweisung'],
            why: {
              en: 'Watch the negation: "nicht bar bezahlen, sondern per Überweisung" — tick bank transfer, never cash.',
              ne: 'नकार ध्यान दिनुहोस्: "nicht bar bezahlen, sondern per Überweisung" — त्यसैले नगद होइन, बैंक ट्रान्सफर (Überweisung) छान्नुहोस्।',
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
        register: 'du',
        directionsDe: 'Sie haben am nächsten Samstag Geburtstag und machen eine kleine Party. Schreiben Sie eine Einladung an Ihren Freund Jonas. Schreiben Sie zu jedem Punkt ein bis zwei Sätze (ca. 30 Wörter). Vergessen Sie Anrede und Gruß nicht.',
        bullets: [
          {
            de: 'Warum schreiben Sie? (Geburtstag, Tag und Uhrzeit)',
            en: 'Why are you writing? (birthday, day, and time)',
            ne: 'तपाईं किन लेख्दै हुनुहुन्छ? (जन्मदिन, बार र समय)',
          },
          {
            de: 'Wo feiern Sie? (Ort oder Adresse)',
            en: 'Where are you celebrating? (place or address)',
            ne: 'कहाँ मनाउँदै हुनुहुन्छ? (ठाउँ वा ठेगाना)',
          },
          {
            de: 'Was soll Jonas mitbringen?',
            en: 'What should Jonas bring?',
            ne: 'जोनासले के ल्याउनुपर्छ?',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung (3 × 3 Punkte)',
            en: 'Cover all 3 bullet points clearly (birthday day + time, exact place/address, what Jonas should bring). Missing one bullet costs 3 full points.',
            ne: 'तीनै बुँदा स्पष्ट लेख्नुहोस् (जन्मदिनको बार र समय, ठेगाना, र के ल्याउने)। एउटा बुँदा छुटे सिधै ३ अंक काटिन्छ।',
          },
          {
            criterion: 'Anrede & Gruß (Register du)',
            en: 'Jonas is a friend, so use informal "du" from start to finish: "Lieber Jonas," and "Liebe Grüße" + first name.',
            ne: 'जोनास साथी भएकाले सुरुदेखि अन्त्यसम्म अनौपचारिक "du" शैली राख्नुहोस्: "Lieber Jonas," र "Liebe Grüße" + पहिलो नाम।',
          },
          {
            criterion: 'Satzbau & Rechtschreibung',
            en: 'Keep sentences short and clean: verb in second place for statements, verb first for questions ("Kannst du …?"), and capitalize nouns.',
            ne: 'वाक्य छोटा र सफा राख्नुहोस्: सामान्य वाक्यमा क्रिया दोस्रो स्थानमा, प्रश्नमा पहिलो स्थानमा ("Kannst du …?"), र नाम ठूलो अक्षरमा लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Lieber Jonas,\n\nam nächsten Samstag habe ich Geburtstag und möchte um 18 Uhr eine kleine Party machen. Wir feiern bei mir zu Hause in der Mozartstraße 19. Kannst du bitte etwas Saft oder Musik mitbringen? Ich freue mich sehr!\n\nLiebe Grüße\nLakshmi',
          marks: [
            ['Lieber Jonas,', 'clue'],
            ['am nächsten Samstag habe ich Geburtstag', 'answer'],
            ['um 18 Uhr', 'answer'],
            ['bei mir zu Hause in der Mozartstraße 19', 'answer'],
            ['Kannst du bitte etwas Saft oder Musik mitbringen?', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10: Matches friendly "du" tone, gives day and exact time (bullet 1), gives home address (bullet 2), politely names what to bring (bullet 3), and sits right around 34 body words.',
            ne: 'पूरा १०/१०: साथीसँग मिल्ने अनौपचारिक "du" शैली, बार र ठ्याक्कै समय (बुँदा १), घरको ठेगाना (बुँदा २), के ल्याउने स्पष्ट अनुरोध (बुँदा ३), र करिब ३४ शब्दमा सफा A1 लेखाइ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Herr Jonas,\n\nich habe Geburtstag am Samstag. Wir machen eine Party bei mir. Bitte bring etwas mit.\n\nMit freundlichen Grüßen\nLakshmi',
          marks: [
            ['Sehr geehrter Herr Jonas,', 'trap'],
            ['Geburtstag am Samstag.', 'clue'],
            ['bei mir.', 'trap'],
            ['bring etwas mit.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Loses 3.5 points: mixes formal "Sehr geehrter Herr" and "Mit freundlichen Grüßen" with informal "bring", forgets the start time (bullet 1), gives no address (bullet 2), and leaves "etwas" vague (bullet 3).',
            ne: '३.५ अंक काटिन्छ: साथीलाई औपचारिक "Sehr geehrter Herr" र "Mit freundlichen Grüßen" लेखेर अनौपचारिक "bring" मिसायो, समय र ठेगाना छुटायो, अनि के ल्याउने ("etwas") स्पष्ट लेखेन।',
          },
        },
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SPRECHEN — ca. 15 Minuten (0 Min. Vorbereitung) · 3 Teile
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
        directionsDe: 'Stellen Sie sich kurz vor. Danach bittet die Prüferin oder der Prüfer Sie, ein Wort zu buchstabieren und eine Telefonnummer zu sagen.',
        promptTitle: 'Stichwörter: Sich vorstellen',
        cards: [
          {
            head: 'Name, Alter, Land & Wohnort',
            prompt: 'Name? · Alter? · Land? · Wohnort?',
            cue: 'Ich heiße … / Ich bin 20 Jahre alt. / Ich komme aus … / Ich wohne in …',
          },
          {
            head: 'Sprachen, Beruf & Hobby',
            prompt: 'Sprachen? · Beruf? · Hobby?',
            cue: 'Ich spreche … / Ich bin Studentin. / In meiner Freizeit …',
          },
          {
            head: 'Buchstabieren',
            prompt: 'Familienname oder Wohnort buchstabieren',
            cue: 'S, H, R, E, S, T, H, A · K, A, T, H, M, A, N, D, U',
          },
          {
            head: 'Telefonnummer',
            prompt: 'Handynummer oder Telefonnummer nennen',
            cue: 'Meine Nummer ist null, eins, sieben, sechs …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Vielen Dank, Frau Shrestha! Können Sie bitte Ihren Familiennamen buchstabieren?',
            en: 'Thank you, Ms. Shrestha! Could you please spell your surname?',
            ne: 'धन्यवाद, श्रेष्ठ जी! कृपया तपाईंको थर अक्षर-अक्षर गरेर भन्नुहोस् त?',
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Und wie ist Ihre Telefonnummer, bitte?',
            en: 'And what is your phone number, please?',
            ne: 'अनि तपाईंको फोन नम्बर कति हो, कृपया?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Guten Tag! Ich heiße Lakshmi Shrestha und ich bin 20 Jahre alt. Ich komme aus Nepal und wohne in Kathmandu. Ich spreche Nepali, Englisch und ein bisschen Deutsch. Ich bin Studentin. In meiner Freizeit schwimme ich gern und gehe oft ins Kino.',
            marks: [
              ['Ich heiße Lakshmi Shrestha', 'answer'],
              ['20 Jahre alt', 'answer'],
              ['aus Nepal', 'answer'],
              ['in Kathmandu', 'answer'],
              ['Nepali, Englisch und ein bisschen Deutsch', 'answer'],
              ['Studentin', 'answer'],
              ['schwimme ich gern und gehe oft ins Kino', 'answer'],
            ],
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Danke schön! Buchstabieren Sie bitte Ihren Familiennamen und nennen Sie Ihre Telefonnummer.',
            marks: [
              ['Buchstabieren', 'clue'],
              ['Telefonnummer', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, gern: S, H, R, E, S, T, H, A. Und meine Handynummer ist null, eins, sieben, sechs, vier, fünf, zwei, null, acht, acht.',
            marks: [
              ['S, H, R, E, S, T, H, A', 'answer'],
              ['null, eins, sieben, sechs, vier, fünf, zwei, null, acht, acht', 'answer'],
            ],
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Alles klar, vielen Dank, Frau Shrestha!',
            marks: [],
          },
        ],
        examinerWatch: {
          en: 'Speak calmly and hit all 7 intro points in short sentences. Pause slightly between letters when spelling so E ("eh") and I ("ee") stay clear, and read phone numbers one digit at a time.',
          ne: 'हतार नगरी ७ वटै परिचयका बुँदा छोटा वाक्यमा भन्नुहोस्। हिज्जे गर्दा अक्षरबीच हल्का रोकिनुहोस् ताकि E (ए) र I (ई) स्पष्ट सुनियोस्, र फोन नम्बर एक-एक अङ्क गरेर भन्नुहोस्।',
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
        directionsDe: 'Ziehen Sie eine Wortkarte zum Thema „Freizeit & Termine“. Stellen Sie Ihrer Partnerin oder Ihrem Partner eine Frage und antworten Sie auf ihre oder seine Frage.',
        promptTitle: 'Wortkarten: Thema Freizeit & Termine',
        cards: [
          {
            head: 'Thema: Freizeit',
            prompt: 'Kino?',
            cue: 'Gehen Sie gern ins Kino? / Wann gehen Sie ins Kino?',
          },
          {
            head: 'Thema: Freizeit',
            prompt: 'Schwimmbad?',
            cue: 'Wo ist hier ein gutes Schwimmbad?',
          },
          {
            head: 'Thema: Termine',
            prompt: 'Museum?',
            cue: 'Wann ist das Museum geöffnet?',
          },
          {
            head: 'Thema: Freizeit',
            prompt: 'Bibliothek?',
            cue: 'Haben Sie einen Ausweis für die Bibliothek?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Milan)',
            gender: 'male',
            de: 'Wann ist das Stadtmuseum am Sonntag geöffnet?',
            en: 'When is the city museum open on Sunday?',
            ne: 'आइतबार सिटी म्युजियम कति बजे खुल्छ?',
          },
          {
            speaker: 'Partner (Milan)',
            gender: 'male',
            de: 'Gehen Sie am Samstag gern ins Schwimmbad?',
            en: 'Do you like going to the swimming pool on Saturday?',
            ne: 'तपाईं शनिबार स्विमिङ पुल जान मन पराउनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Entschuldigung, gehen Sie am Abend gern ins Kino?',
            marks: [
              ['gehen Sie', 'clue'],
              ['gern ins Kino?', 'answer'],
            ],
          },
          {
            speaker: 'Milan',
            gender: 'male',
            de: 'Ja, sehr gern! Ich gehe oft am Freitagabend mit Freunden ins Kino.',
            marks: [
              ['oft am Freitagabend', 'answer'],
              ['ins Kino', 'answer'],
            ],
          },
          {
            speaker: 'Milan',
            gender: 'male',
            de: 'Und wissen Sie, wann das Museum am Sonntag geöffnet ist?',
            marks: [
              ['wann das Museum am Sonntag geöffnet ist?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, am Sonntag ist das Museum von 9 bis 17 Uhr geöffnet.',
            marks: [
              ['am Sonntag', 'clue'],
              ['von 9 bis 17 Uhr geöffnet', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Always link the word on your card to the theme ("Freizeit & Termine"). Answer with a full sentence containing a verb — one-word replies like "Samstag" or "Ja" lose points.',
          ne: 'कार्डको शब्दलाई सधैँ मुख्य विषय ("Freizeit & Termine") सँग जोडेर प्रश्न सोध्नुहोस्। "Samstag" वा "Ja" जस्तो एक शब्दमा होइन, पूरा क्रियासहितको वाक्यमा जवाफ दिनुहोस्।',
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
        directionsDe: 'Ziehen Sie eine Bildkarte. Formulieren Sie eine höfliche Bitte und reagieren Sie auf die Bitte Ihrer Partnerin oder Ihres Partners.',
        promptTitle: 'Bildkarten: Bitten im Alltag',
        cards: [
          {
            head: 'Bildkarte 1 · Kamera verboten',
            prompt: '[Bild: Durchgestrichene Kamera im Museum]',
            cue: 'Machen Sie bitte hier keine Fotos!',
          },
          {
            head: 'Bildkarte 2 · Buch',
            prompt: '[Bild: Ein Buch auf dem Tisch in der Bibliothek]',
            cue: 'Können Sie mir bitte das Buch geben?',
          },
          {
            head: 'Bildkarte 3 · Uhr / Termin',
            prompt: '[Bild: Eine Uhr — Treffen um 18 Uhr vor dem Kino]',
            cue: 'Kommen Sie bitte pünktlich um 18 Uhr?',
          },
          {
            head: 'Bildkarte 4 · Musik leiser',
            prompt: '[Bild: Laute Musik aus einem Lautsprecher]',
            cue: 'Können Sie bitte die Musik leiser machen?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partnerin (Anja)',
            gender: 'female',
            de: 'Entschuldigung, im Museum darf man nicht fotografieren. Machen Sie bitte keine Fotos hier!',
            en: 'Excuse me, you are not allowed to take photos in the museum. Please do not take photos here!',
            ne: 'माफ गर्नुहोस्, म्युजियममा फोटो खिच्न पाइँदैन। कृपया यहाँ फोटो नखिच्नुहोस् है!',
          },
          {
            speaker: 'Partnerin (Anja)',
            gender: 'female',
            de: 'Können Sie mir bitte das blaue Buch dort geben?',
            en: 'Could you please hand me that blue book over there?',
            ne: 'कृपया त्यहाँको निलो किताब मलाई दिन सक्नुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Anja',
            gender: 'female',
            de: 'Entschuldigung, hier im Museum sind Fotos verboten. Machen Sie bitte keine Fotos!',
            marks: [
              ['Fotos verboten', 'clue'],
              ['Machen Sie bitte keine Fotos!', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Oh, Entschuldigung! Das tut mir leid. Ich packe die Kamera sofort weg.',
            marks: [
              ['Entschuldigung!', 'clue'],
              ['Ich packe die Kamera sofort weg', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Entschuldigung, können Sie mir bitte das Buch auf dem Tisch geben?',
            marks: [
              ['können Sie mir bitte', 'clue'],
              ['das Buch auf dem Tisch geben?', 'answer'],
            ],
          },
          {
            speaker: 'Anja',
            gender: 'female',
            de: 'Ja, natürlich! Hier, bitte schön.',
            marks: [
              ['Ja, natürlich!', 'clue'],
              ['Hier, bitte schön.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Always make a complete polite request with "bitte" ("Können Sie bitte…?" or "Machen Sie bitte…!") — never just shout the object name. React kindly to your partner using "Ja, gern!", "Kein Problem!", or "Entschuldigung!".',
          ne: 'वस्तुको नाम मात्र कहिल्यै नभन्नुहोस् — सधैँ "bitte" राखेर पूरा विनम्र अनुरोध ("Können Sie bitte…?", "Machen Sie bitte…!") बोल्नुहोस्, र साथीको अनुरोधमा "Ja, gern!" वा "Entschuldigung!" भनेर राम्रो जवाफ दिनुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A1_03
