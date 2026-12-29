// Goethe-Zertifikat A2 — Full Official-Length Examination (Übungssatz 03)
// Theme: Urlaub & Kultur (holiday blog, theater festival, hotel email, concert radio interview, travel ads)
// 100% original Goethe-calibrated A2 German (post-1996 Duden ß/ss) with EN + Kathmandu NE decoding.

export const MOCK_A2_03 = {
  id: 'a2-03',
  level: 'a2',
  title: 'Übungssatz 03 · Urlaub & Kultur',

  // ═══════════════════════════════════════════════════════════════════════════
  // HÖREN — 4 Teile · 20 Aufgaben (30 min + 3 min Übertragungszeit)
  // ═══════════════════════════════════════════════════════════════════════════
  hoeren: {
    minutes: 30,
    transferMin: 3,
    parts: [
      // ───────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 1 · Radio & Durchsagen (2×, Items 1–5)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Radio & Durchsagen',
        plays: 2,
        preReadSec: 15,
        directionsDe:
          'Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Wählen Sie für die Aufgaben 1 bis 5 die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wann fährt das Schiff auf dem Bodensee ab?',
          options: [
            { key: 'a', label: 'a', text: 'Um 10:15 Uhr.' },
            { key: 'b', label: 'b', text: 'Um 10:45 Uhr.' },
            { key: 'c', label: 'c', text: 'Um 11:15 Uhr.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Radiosprecherin',
                gender: 'female',
                de: 'Und hier noch ein Kulturtipp für heute Abend: Um 21 Uhr startet unser Sommer-Filmabend. Normalerweise zeigen wir bei Regen die Filme im Kulturhaus, aber heute Abend bleibt es trocken und warm.',
                marks: [
                  ['bei Regen die Filme im Kulturhaus', 'trap'],
                  ['heute Abend bleibt es trocken und warm', 'clue'],
                ],
              },
              {
                speaker: 'Radiosprecherin',
                gender: 'female',
                de: 'Deshalb läuft der Film wie geplant draußen im Stadtpark auf der großen Wiese. Vom Hauptbahnhof fährt die Straßenbahn alle zehn Minuten direkt dorthin. Bringen Sie einfach eine Decke mit!',
                marks: [
                  ['draußen im Stadtpark', 'answer'],
                  ['Vom Hauptbahnhof', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Wo findet der Filmabend heute statt?',
                options: [
                  { key: 'a', label: 'a', text: 'Im Kulturhaus.' },
                  { key: 'b', label: 'b', text: 'Im Stadtpark.' },
                  { key: 'c', label: 'c', text: 'Am Hauptbahnhof.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Wetter-Ausweichort-Falle',
                  en: 'Rain-backup venue trap',
                  ne: 'पानी परे मात्र सर्ने ठाउँको जाल',
                },
                evidence: 'Deshalb läuft der Film wie geplant draußen im Stadtpark auf der großen Wiese.',
                explain: {
                  en: 'The Kulturhaus (a) is only used when it rains, and the main station (c) is just where the tram leaves from. Because the weather stays dry, the movie runs outdoors in the Stadtpark (b).',
                  ne: 'Kulturhaus (a) पानी परेको बेला मात्र प्रयोग हुन्छ र Hauptbahnhof (c) बाट त ट्राम मात्र छुट्छ। मौसम सफा रहेकाले फिल्म बाहिर Stadtpark (b) मै चल्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Ansage (Stadtmuseum)',
                gender: 'female',
                de: 'Willkommen beim Infotelefon des Stadtmuseums! Unsere neue Fotoausstellung „Urlaub vor 100 Jahren“ ist von Dienstag bis Sonntag von 10 bis 18 Uhr geöffnet.',
                marks: [
                  ['von Dienstag bis Sonntag', 'clue'],
                ],
              },
              {
                speaker: 'Ansage (Stadtmuseum)',
                gender: 'female',
                de: 'Normalerweise zahlen Erwachsene 8 Euro Eintritt, Studierende und Schüler zahlen 5 Euro. Aber aufgepasst: Diesen Sonntag feiern wir unseren Museumstag, deshalb ist der Eintritt am Sonntag für alle Besucher kostenlos!',
                marks: [
                  ['Erwachsene 8 Euro', 'trap'],
                  ['Studierende und Schüler zahlen 5 Euro', 'trap'],
                  ['der Eintritt am Sonntag für alle Besucher kostenlos', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wie viel kostet der Eintritt ins Museum am Sonntag?',
                options: [
                  { key: 'a', label: 'a', text: '8 Euro.' },
                  { key: 'b', label: 'b', text: '5 Euro.' },
                  { key: 'c', label: 'c', text: 'Nichts.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Regelpreis-vs.-Sondertag-Falle',
                  en: 'Regular price vs. special free day trap',
                  ne: 'नियमित शुल्क र विशेष निःशुल्क दिनको जाल',
                },
                evidence: 'Diesen Sonntag feiern wir unseren Museumstag, deshalb ist der Eintritt am Sonntag für alle Besucher kostenlos!',
                explain: {
                  en: '8 euros (a) and 5 euros (b) are the regular prices. On this Sunday it is Museum Day, so entry is free ("kostenlos" = "Nichts") for everyone (c).',
                  ne: '८ युरो (a) र ५ युरो (b) सामान्य दिनको टिकट दर हो। यो आइतबार म्युजियम डे परेकाले सबैलाई प्रवेश निःशुल्क ("kostenlos" = "Nichts") छ, त्यसैले (c) सही हो।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Zugbegleiter',
                gender: 'male',
                de: 'Sehr geehrte Fahrgäste, herzlich willkommen im Zug nach Salzburg! Leider gibt es eine kleine Änderung: Wegen Bauarbeiten vor Rosenheim kommen wir heute 25 Minuten später an.',
                marks: [
                  ['Wegen Bauarbeiten vor Rosenheim', 'answer'],
                  ['25 Minuten später', 'clue'],
                ],
              },
              {
                speaker: 'Zugbegleiter',
                gender: 'male',
                de: 'Außerdem ist unser Bordbistro heute geschlossen — aber meine Kollegin bringt gleich Kaffee und belegte Brötchen direkt an Ihren Platz. Und noch eine schöne Nachricht: In Salzburg hat der Regen aufgehört und die Sonne scheint!',
                marks: [
                  ['Bordbistro heute geschlossen', 'trap'],
                  ['der Regen aufgehört', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Warum hat der Zug nach Salzburg Verspätung?',
                options: [
                  { key: 'a', label: 'a', text: 'Wegen Bauarbeiten auf der Strecke.' },
                  { key: 'b', label: 'b', text: 'Weil das Bordbistro geschlossen ist.' },
                  { key: 'c', label: 'c', text: 'Weil es in Salzburg stark regnet.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ursache-Verwechslungs-Falle',
                  en: 'Cause mix-up trap',
                  ne: 'कारण मिसाउने जाल',
                },
                evidence: 'Wegen Bauarbeiten vor Rosenheim kommen wir heute 25 Minuten später an.',
                explain: {
                  en: 'Track work before Rosenheim ("Wegen Bauarbeiten") causes the 25-minute delay (a). The closed bistro (b) is a separate service notice, and the rain in Salzburg (c) has already stopped.',
                  ne: 'रोजेनहाइमअगाडि बाटो मर्मत ("Wegen Bauarbeiten") चलिरहेकाले रेल २५ मिनेट ढिलो भएको हो (a सही)। बिस्ट्रो बन्द हुनु फरक सूचना हो र साल्जबुर्गमा पानी पर्न रोकिसकेको छ।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Hallo Lakshmi, hier ist Lukas! Ich habe gerade unsere Reise nach Weimar gebucht. Eigentlich wollten wir ja am Freitagmorgen um 8 Uhr mit dem Fernbus fahren, aber der Bus war leider schon komplett voll.',
                marks: [
                  ['am Freitagmorgen um 8 Uhr', 'trap'],
                  ['schon komplett voll', 'clue'],
                ],
              },
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Deshalb fahren wir jetzt am Freitagnachmittag um 14 Uhr 20 mit dem Zug — ich habe die Tickets schon auf meinem Handy. Am Sonntagabend kommen wir dann wieder zurück. Ruf mich kurz an, ob das für dich passt!',
                marks: [
                  ['am Freitagnachmittag um 14 Uhr 20', 'answer'],
                  ['Am Sonntagabend kommen wir dann wieder zurück', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wann fahren Lukas und Lakshmi nach Weimar?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Freitagmorgen um 8 Uhr.' },
                  { key: 'b', label: 'b', text: 'Am Freitagnachmittag um 14:20 Uhr.' },
                  { key: 'c', label: 'c', text: 'Am Sonntagabend.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Planänderung („eigentlich … deshalb“)',
                  en: 'Old plan vs. new departure trap',
                  ne: 'पुरानो योजना र नयाँ समयको जाल',
                },
                evidence: 'Deshalb fahren wir jetzt am Freitagnachmittag um 14 Uhr 20 mit dem Zug',
                explain: {
                  en: 'The 8:00 AM bus (a) was sold out, and Sunday evening (c) is their return trip. They now leave on Friday afternoon at 14:20 by train (b).',
                  ne: 'बिहान ८ बजेको बस (a) पूरै भरिसकेको थियो र आइतबार साँझ (c) त फर्किने समय हो। अब उनीहरू शुक्रबार दिउँसो १४:२० बजे रेलमा जान्छन् (b सही)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Morgen am Samstag lädt unsere Altstadt zur „Nacht der Kultur“ ein! Im Schlosshof spielt ab 19 Uhr eine Jazzband — dafür brauchen Sie keine Anmeldung, kommen Sie einfach vorbei.',
                marks: [
                  ['Jazzband', 'trap'],
                  ['keine Anmeldung', 'clue'],
                ],
              },
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Auch beim offenen Malkurs in der Kunsthalle können Sie spontan mitmachen. Nur für die Lesung der Reiseautorin in der Stadtbibliothek um 17 Uhr müssen Sie bitte bis heute Abend online einen Platz reservieren, weil der Raum klein ist.',
                marks: [
                  ['beim offenen Malkurs', 'trap'],
                  ['spontan mitmachen', 'clue'],
                  ['Nur für die Lesung der Reiseautorin in der Stadtbibliothek', 'answer'],
                  ['online einen Platz reservieren', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Für welche Veranstaltung muss man sich vorher anmelden?',
                options: [
                  { key: 'a', label: 'a', text: 'Für das Jazzkonzert im Schlosshof.' },
                  { key: 'b', label: 'b', text: 'Für den Malkurs in der Kunsthalle.' },
                  { key: 'c', label: 'c', text: 'Für die Lesung in der Stadtbibliothek.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausnahme-Signalwort („Nur für …“)',
                  en: '"Only for" exception trap',
                  ne: '"Nur für" (मात्र) अपवादको जाल',
                },
                evidence: 'Nur für die Lesung der Reiseautorin in der Stadtbibliothek um 17 Uhr müssen Sie bitte bis heute Abend online einen Platz reservieren',
                explain: {
                  en: 'Both the jazz concert (a) and the painting workshop (b) require no sign-up ("keine Anmeldung", "spontan mitmachen"). Only the reading in the city library (c) requires an advance online reservation.',
                  ne: 'ज्याज कन्सर्ट (a) र पेन्टिङ क्लास (b) मा नाम टिपाउनुपर्दैन। पुस्तकालयको वाचन कार्यक्रम (Lesung) का लागि मात्र (c) पहिले अनलाइन सिट बुक गर्नुपर्छ।',
                },
              },
            ],
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 2 · Zusammenhängendes Gespräch (1×, Items 6–10)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Zusammenhängendes Gespräch',
        plays: 1,
        preReadSec: 45,
        directionsDe:
          'Sie hören ein Gespräch. Sie hören den Text einmal. Wer macht in den Sommerferien was? Wählen Sie für die Aufgaben 6 bis 10 die richtige Lösung a bis h. Lesen Sie jetzt die Aufgaben 6 bis 10. Dazu haben Sie 45 Sekunden Zeit.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Jonas',
          options: [
            { key: 'a', label: 'a', text: 'am Meer schwimmen' },
            { key: 'b', label: 'b', text: 'ein Musikfestival besuchen' },
            { key: 'c', label: 'c', text: 'in den Bergen wandern' },
            { key: 'd', label: 'd', text: 'eine Sprachreise machen' },
            { key: 'e', label: 'e', text: 'beim Theater helfen' },
            { key: 'f', label: 'f', text: 'zu Hause malen' },
            { key: 'g', label: 'g', text: 'eine Radtour machen' },
            { key: 'h', label: 'h', text: 'alte Städte fotografieren' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Endlich zwei Wochen Sommerferien, Jonas! Ich bin so froh. Hast du schon feste Pläne?',
                marks: [['zwei Wochen Sommerferien', 'clue']],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Ja, total! Ich fahre morgen mit meinem Bruder an die Ostsee. Ich will einfach jeden Tag am Meer schwimmen und am Strand liegen.',
                marks: [['jeden Tag am Meer schwimmen', 'clue']],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das klingt super! Und weißt du, was Paul macht? Er wandert doch im Sommer fast immer in den Bergen.',
                marks: [
                  ['was Paul macht?', 'clue'],
                  ['wandert doch im Sommer fast immer in den Bergen', 'trap'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Ja, das wollte er zuerst auch, aber sein Knie tut noch vom Fußball weh. Deshalb fährt er diesmal mit seiner Schwester zu einem großen Musikfestival im Süden.',
                marks: [
                  ['wollte er zuerst auch', 'trap'],
                  ['zu einem großen Musikfestival', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh, Musikfestival ist auch toll! Und Sofia? Besucht sie wieder ihre Tante in Italien?',
                marks: [['Und Sofia?', 'clue']],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Nein, das hat leider nicht geklappt. Sie hat spontan einen Platz für eine Sprachreise nach Spanien bekommen und lernt dort zwei Wochen lang Spanisch.',
                marks: [
                  ['hat leider nicht geklappt', 'clue'],
                  ['eine Sprachreise nach Spanien', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Cool! Und was macht David? Er wollte doch in den Ferien in einem Café arbeiten.',
                marks: [
                  ['was macht David?', 'clue'],
                  ['in einem Café arbeiten', 'trap'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Im Café hatten sie schon genug Leute. Aber er hat etwas noch Besseres gefunden: Er hilft beim Sommer-Theaterfestival im Park — er verkauft dort Karten und stellt Stühle auf.',
                marks: [
                  ['hilft beim Sommer-Theaterfestival', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das passt perfekt zu David! Und Miriam wollte eigentlich nur zu Hause bleiben und in Ruhe malen, oder?',
                marks: [
                  ['Und Miriam', 'clue'],
                  ['zu Hause bleiben und in Ruhe malen', 'trap'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Genau, das war ihr Plan. Aber gestern hat ihre Cousine sie angerufen, und jetzt machen die beiden zusammen eine fünftägige Radtour an der Elbe entlang. Und du, Lakshmi? Fliegst du nach Nepal?',
                marks: [
                  ['das war ihr Plan', 'trap'],
                  ['eine fünftägige Radtour', 'answer'],
                  ['Und du, Lakshmi?', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Im August sind die Flüge nach Kathmandu leider viel zu teuer. Ich fahre lieber mit dem Zug durch Bayern und möchte dort viele alte Städte und Schlösser fotografieren — ich habe ja endlich meine neue Kamera dabei!',
                marks: [
                  ['Flüge nach Kathmandu leider viel zu teuer', 'trap'],
                  ['viele alte Städte und Schlösser fotografieren', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Paul',
                options: [
                  { key: 'a', label: 'a', text: 'am Meer schwimmen' },
                  { key: 'b', label: 'b', text: 'ein Musikfestival besuchen' },
                  { key: 'c', label: 'c', text: 'in den Bergen wandern' },
                  { key: 'd', label: 'd', text: 'eine Sprachreise machen' },
                  { key: 'e', label: 'e', text: 'beim Theater helfen' },
                  { key: 'f', label: 'f', text: 'zu Hause malen' },
                  { key: 'g', label: 'g', text: 'eine Radtour machen' },
                  { key: 'h', label: 'h', text: 'alte Städte fotografieren' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gewohnheit-vs.-Neuplan-Falle',
                  en: 'Usual habit vs. new plan trap',
                  ne: 'पुरानो बानी र नयाँ योजनाको जाल',
                },
                evidence: 'Deshalb fährt er diesmal mit seiner Schwester zu einem großen Musikfestival im Süden.',
                explain: {
                  en: 'Paul usually hikes in the mountains (c), but his knee hurts from soccer, so this time he is going to a music festival (b) with his sister.',
                  ne: 'पाउल सधैँ पहाडमा हाइकिङ (c) जान्छन्, तर घुँडा दुखेकोले यसपालि बहिनीसँग म्युजिक फेस्टिवल (b) जाँदै छन्।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Sofia',
                options: [
                  { key: 'a', label: 'a', text: 'am Meer schwimmen' },
                  { key: 'b', label: 'b', text: 'ein Musikfestival besuchen' },
                  { key: 'c', label: 'c', text: 'in den Bergen wandern' },
                  { key: 'd', label: 'd', text: 'eine Sprachreise machen' },
                  { key: 'e', label: 'e', text: 'beim Theater helfen' },
                  { key: 'f', label: 'f', text: 'zu Hause malen' },
                  { key: 'g', label: 'g', text: 'eine Radtour machen' },
                  { key: 'h', label: 'h', text: 'alte Städte fotografieren' },
                ],
                answer: 'd',
                trapTag: {
                  de: 'Erste-Vermutung-abgelehnt',
                  en: 'First guess rejected trap',
                  ne: 'पहिलो अनुमान अस्वीकार जाल',
                },
                evidence: 'Sie hat spontan einen Platz für eine Sprachreise nach Spanien bekommen',
                explain: {
                  en: 'Visiting her aunt in Italy did not work out. Instead Sofia got a spot on a language trip ("Sprachreise") to Spain (d).',
                  ne: 'इटाली जाने कुरा मिलेन। बरु सोफियाले स्पेनमा भाषा सिक्ने यात्रा ("Sprachreise") को सिट पाइन् (d सही)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'David',
                options: [
                  { key: 'a', label: 'a', text: 'am Meer schwimmen' },
                  { key: 'b', label: 'b', text: 'ein Musikfestival besuchen' },
                  { key: 'c', label: 'c', text: 'in den Bergen wandern' },
                  { key: 'd', label: 'd', text: 'eine Sprachreise machen' },
                  { key: 'e', label: 'e', text: 'beim Theater helfen' },
                  { key: 'f', label: 'f', text: 'zu Hause malen' },
                  { key: 'g', label: 'g', text: 'eine Radtour machen' },
                  { key: 'h', label: 'h', text: 'alte Städte fotografieren' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Alter-Jobwunsch-Falle',
                  en: 'Cancelled job plan trap',
                  ne: 'नमिलेको पुरानो कामको जाल',
                },
                evidence: 'Er hilft beim Sommer-Theaterfestival im Park — er verkauft dort Karten und stellt Stühle auf.',
                explain: {
                  en: 'The café already had enough staff, so David is helping at the summer theater festival ("beim Theater helfen", e).',
                  ne: 'क्याफेमा मान्छे पुगिसकेका थिए, त्यसैले डेभिडले समर थियेटर फेस्टिवलमा सहयोग गर्ने काम ("beim Theater helfen", e) पाएका छन्।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Miriam',
                options: [
                  { key: 'a', label: 'a', text: 'am Meer schwimmen' },
                  { key: 'b', label: 'b', text: 'ein Musikfestival besuchen' },
                  { key: 'c', label: 'c', text: 'in den Bergen wandern' },
                  { key: 'd', label: 'd', text: 'eine Sprachreise machen' },
                  { key: 'e', label: 'e', text: 'beim Theater helfen' },
                  { key: 'f', label: 'f', text: 'zu Hause malen' },
                  { key: 'g', label: 'g', text: 'eine Radtour machen' },
                  { key: 'h', label: 'h', text: 'alte Städte fotografieren' },
                ],
                answer: 'g',
                trapTag: {
                  de: 'Spontanwechsel-Falle („war ihr Plan … jetzt“)',
                  en: 'Last-minute change trap',
                  ne: 'अन्तिम समयमा फेरिएको योजनाको जाल',
                },
                evidence: 'und jetzt machen die beiden zusammen eine fünftägige Radtour an der Elbe entlang.',
                explain: {
                  en: 'Staying home to paint (f) was Miriam’s old plan ("das war ihr Plan"). Now she is doing a five-day bike tour ("Radtour") with her cousin (g).',
                  ne: 'घरमा बसेर चित्र बनाउने (f) त पुरानो योजना मात्र थियो। अहिले उनी कजिनसँग ५ दिने साइकल यात्रा ("Radtour", g) मा जाँदै छिन्।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Lakshmi',
                options: [
                  { key: 'a', label: 'a', text: 'am Meer schwimmen' },
                  { key: 'b', label: 'b', text: 'ein Musikfestival besuchen' },
                  { key: 'c', label: 'c', text: 'in den Bergen wandern' },
                  { key: 'd', label: 'd', text: 'eine Sprachreise machen' },
                  { key: 'e', label: 'e', text: 'beim Theater helfen' },
                  { key: 'f', label: 'f', text: 'zu Hause malen' },
                  { key: 'g', label: 'g', text: 'eine Radtour machen' },
                  { key: 'h', label: 'h', text: 'alte Städte fotografieren' },
                ],
                answer: 'h',
                trapTag: {
                  de: 'Reiseziel-Verneinung',
                  en: 'Rejected flight option trap',
                  ne: 'रद्द भएको उडान योजनाको जाल',
                },
                evidence: 'Ich fahre lieber mit dem Zug durch Bayern und möchte dort viele alte Städte und Schlösser fotografieren',
                explain: {
                  en: 'Flights to Kathmandu are too expensive in August, so Lakshmi is taking the train through Bavaria to photograph old towns and castles (h).',
                  ne: 'अगस्टमा काठमाडौँको फ्लाइट धेरै महँगो भएकाले लक्ष्मी रेलमा बाभेरिया घुमेर पुराना सहर र दरबारको फोटो खिच्ने (h) योजनामा छिन्।',
                },
              },
            ],
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 3 · Fünf Einzelgespräche (1×, Items 11–15)
      // ───────────────────────────────────────────────────────────────────────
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
                speaker: 'Besucher',
                gender: 'male',
                de: 'Guten Abend! Haben Sie für das Theaterstück um 20 Uhr noch zwei Plätze in der ersten Reihe?',
                marks: [['in der ersten Reihe', 'trap']],
              },
              {
                speaker: 'Kassiererin',
                gender: 'female',
                de: 'Tut mir leid, vorn ist schon alles weg. Ich habe noch zwei gute Plätze in Reihe acht für 28 Euro pro Karte, oder oben auf dem Balkon für 18 Euro. Von dort sieht man auch sehr gut.',
                marks: [
                  ['vorn ist schon alles weg', 'clue'],
                  ['Reihe acht für 28 Euro', 'trap'],
                  ['oben auf dem Balkon für 18 Euro', 'clue'],
                ],
              },
              {
                speaker: 'Besucher',
                gender: 'male',
                de: 'Hm, 28 Euro sind mir heute etwas zu viel. Dann nehme ich gern die beiden Plätze auf dem Balkon!',
                marks: [
                  ['28 Euro sind mir heute etwas zu viel', 'trap'],
                  ['die beiden Plätze auf dem Balkon', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Welche Plätze kauft der Mann im Theater?',
                options: [
                  { key: 'a', label: 'a', text: 'Plätze in der ersten Reihe.' },
                  { key: 'b', label: 'b', text: 'Plätze auf dem Balkon.' },
                  { key: 'c', label: 'c', text: 'Plätze in Reihe acht.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Drei-Optionen-Abwägung',
                  en: 'Three-option elimination trap',
                  ne: 'तीन विकल्पमध्ये अन्त्यमा छान्ने जाल',
                },
                evidence: 'Dann nehme ich gern die beiden Plätze auf dem Balkon!',
                explain: {
                  en: 'The front row (a) is sold out and row 8 (c) is too expensive at 28 euros, so he buys the two seats on the balcony (b).',
                  ne: 'पहिलो लहर (a) सकिइसक्यो र आठौँ लहर (c) २८ युरो भएर अलि महँगो लाग्यो, त्यसैले उनले बाल्कोनीका दुई सिट (b) किने।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Guten Morgen, Clara! Was wollen wir heute im Urlaub zuerst machen? Sollen wir ein Boot auf dem See mieten?',
                marks: [['ein Boot auf dem See mieten', 'trap']],
              },
              {
                speaker: 'Clara',
                gender: 'female',
                de: 'Schau mal aus dem Fenster — es ist heute Morgen ziemlich windig. Vielleicht gehen wir lieber in den Botanischen Garten?',
                marks: [
                  ['ziemlich windig', 'clue'],
                  ['in den Botanischen Garten', 'trap'],
                ],
              },
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Gute Idee, aber den Garten können wir auch morgen anschauen. Lass uns heute gleich morgens das alte Schloss besuchen, bevor die vielen Busgruppen kommen!',
                marks: [
                  ['morgen anschauen', 'clue'],
                  ['heute gleich morgens das alte Schloss besuchen', 'answer'],
                ],
              },
              {
                speaker: 'Clara',
                gender: 'female',
                de: 'Stimmt, vormittags ist es dort schön ruhig! Dann gehen wir zuerst ins Schloss.',
                marks: [['gehen wir zuerst ins Schloss', 'answer']],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was machen Ben und Clara heute zuerst?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie besuchen das Schloss.' },
                  { key: 'b', label: 'b', text: 'Sie fahren Boot auf dem See.' },
                  { key: 'c', label: 'c', text: 'Sie gehen in den Botanischen Garten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Reihenfolge- & Verschiebungs-Falle',
                  en: 'Today vs. tomorrow swap trap',
                  ne: 'आज र भोलि साटिने जाल',
                },
                evidence: 'Dann gehen wir zuerst ins Schloss.',
                explain: {
                  en: 'The lake (b) is too windy and they save the botanical garden (c) for tomorrow. Both agree to visit the castle first today (a).',
                  ne: 'तालमा (b) धेरै हावा चलेको छ र बोटानिकल गार्डेन (c) भोलिलाई सारेका छन्। दुवैले आज पहिले दरबार (Schloss) घुम्ने पक्का गरे (a सही)।',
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
                de: 'Hannah, ich suche noch ein kleines Geschenk aus Salzburg für meine Mutter. Wie findest du diese bunte Tasse hier?',
                marks: [['diese bunte Tasse', 'trap']],
              },
              {
                speaker: 'Hannah',
                gender: 'female',
                de: 'Hübsch, aber im Rucksack geht eine Tasse leicht kaputt. Und schau mal, das Fotobuch dort über die Alpen sieht auch toll aus!',
                marks: [
                  ['geht eine Tasse leicht kaputt', 'clue'],
                  ['das Fotobuch', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh, das Buch ist wunderschön, aber viel zu schwer für mein Gepäck. Warte mal — der helle Schal da vorn ist total weich und wiegt fast nichts. Den nehme ich!',
                marks: [
                  ['viel zu schwer für mein Gepäck', 'clue'],
                  ['der helle Schal', 'answer'],
                  ['Den nehme ich!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was kauft Lakshmi für ihre Mutter?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine bunte Tasse.' },
                  { key: 'b', label: 'b', text: 'Ein Fotobuch über die Alpen.' },
                  { key: 'c', label: 'c', text: 'Einen hellen Schal.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Schlussentscheidungs-Falle',
                  en: 'Final-sentence decision trap',
                  ne: 'अन्तिम वाक्यमा निर्णय आउने जाल',
                },
                evidence: 'der helle Schal da vorn ist total weich und wiegt fast nichts. Den nehme ich!',
                explain: {
                  en: 'The mug (a) could break in her backpack and the photo book (b) is too heavy. Right at the end she picks the light scarf (c).',
                  ne: 'कप (a) ब्यागमा फुट्न सक्छ र फोटोबुक (b) धेरै गह्रौँ छ। अन्त्यमा उनले हलुका सल ("der helle Schal", c) किन्ने निर्णय गरिन्।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Tourist',
                gender: 'male',
                de: 'Guten Tag! Ich habe heute nur zwei Stunden Zeit und möchte gern die Altstadt sehen. Was empfehlen Sie mir?',
                marks: [['nur zwei Stunden Zeit', 'clue']],
              },
              {
                speaker: 'Mitarbeiterin',
                gender: 'female',
                de: 'Der rote Rundfahrt-Bus fährt leider erst wieder in fünfzig Minuten ab. Und die Schiffstour auf dem Fluss startet erst am Nachmittag um 15 Uhr.',
                marks: [
                  ['Rundfahrt-Bus fährt leider erst wieder in fünfzig Minuten', 'trap'],
                  ['Schiffstour auf dem Fluss startet erst am Nachmittag', 'trap'],
                ],
              },
              {
                speaker: 'Mitarbeiterin',
                gender: 'female',
                de: 'Aber in zehn Minuten beginnt direkt vor unserer Tür eine Stadtführung zu Fuß — sie dauert genau anderthalb Stunden.',
                marks: [['eine Stadtführung zu Fuß', 'clue']],
              },
              {
                speaker: 'Tourist',
                gender: 'male',
                de: 'Perfekt, ich möchte nicht so lange warten! Dann mache ich die Führung zu Fuß mit.',
                marks: [['mache ich die Führung zu Fuß mit', 'answer']],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie möchte der Tourist die Altstadt kennenlernen?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit dem Rundfahrt-Bus.' },
                  { key: 'b', label: 'b', text: 'Bei einer Stadtführung zu Fuß.' },
                  { key: 'c', label: 'c', text: 'Bei einer Schiffstour.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Wartezeit-Ausschluss-Falle',
                  en: 'Waiting-time elimination trap',
                  ne: 'पर्खाइको समयले विकल्प काटिने जाल',
                },
                evidence: 'Dann mache ich die Führung zu Fuß mit.',
                explain: {
                  en: 'The sightseeing bus (a) takes 50 minutes to leave and the boat tour (c) starts only at 15:00. Because he has only two hours, he joins the walking tour starting in 10 minutes (b).',
                  ne: 'बस (a) छुट्न ५० मिनेट लाग्छ र डुङ्गा यात्रा (c) दिउँसो ३ बजे मात्र सुरु हुन्छ। दुई घण्टा मात्र समय भएकाले उनी १० मिनेटमै सुरु हुने पैदल भ्रमण (b) मा जान्छन्।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Leon',
                gender: 'male',
                de: 'Hey Mia, wie war das Open-Air-Konzert gestern Abend? Hat es euch gefallen?',
                marks: [['wie war das Open-Air-Konzert', 'clue']],
              },
              {
                speaker: 'Mia',
                gender: 'female',
                de: 'Ja, total! Die Band hat fantastisch gespielt, und fünfzehn Euro für die Karte fand ich wirklich fair. Zum Glück hat es auch nicht geregnet.',
                marks: [
                  ['Die Band hat fantastisch gespielt', 'trap'],
                  ['fünfzehn Euro für die Karte fand ich wirklich fair', 'trap'],
                ],
              },
              {
                speaker: 'Leon',
                gender: 'male',
                de: 'Super! Gab es denn gar kein Problem?',
                marks: [],
              },
              {
                speaker: 'Mia',
                gender: 'female',
                de: 'Na ja, nur der Heimweg war wirklich anstrengend. Nach dem Konzert kam kein Bus mehr, und wir mussten fast eine Stunde im Dunkeln nach Hause laufen.',
                marks: [
                  ['nur der Heimweg war wirklich anstrengend', 'answer'],
                  ['eine Stunde im Dunkeln nach Hause laufen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was fand Mia gestern beim Konzert nicht so gut?',
                options: [
                  { key: 'a', label: 'a', text: 'Den Heimweg nach dem Konzert.' },
                  { key: 'b', label: 'b', text: 'Die Musik von der Band.' },
                  { key: 'c', label: 'c', text: 'Den Preis für die Eintrittskarte.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Lob-vs.-Kritik-Falle („nur …“)',
                  en: 'Praise vs. one complaint trap',
                  ne: 'प्रशंसाबीच एउटा गुनासोको जाल',
                },
                evidence: 'Na ja, nur der Heimweg war wirklich anstrengend.',
                explain: {
                  en: 'Mia praises the band (b) as fantastic and calls the 15-euro ticket price (c) very fair. The only negative point was getting home (a) because no bus came and they walked for an hour.',
                  ne: 'मियाले ब्यान्डको संगीत (b) र १५ युरो टिकट मूल्य (c) दुवै राम्रो भएको बताइन्। कन्सर्टपछि बस नपाएर घर फर्किने बाटो (a) मात्र गाह्रो भएको उनको गुनासो हो।',
                },
              },
            ],
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 4 · Radiointerview (2×, Items 16–20)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Radiointerview',
        plays: 2,
        preReadSec: 45,
        directionsDe:
          'Sie hören ein Radiointerview mit dem Musiker Marco Lindner über kleine Wohnzimmerkonzerte. Sie hören den Text zweimal. Wählen Sie für die Aufgaben 16 bis 20: Richtig oder Falsch. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Marco Lindner organisiert kleine Konzerte in privaten Wohnungen.',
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
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Hallo und willkommen zu unserem Kulturradio! Mein Gast heute ist der Gitarrist Marco Lindner. Marco, du organisierst seit drei Jahren kleine Konzerte in ganz normalen privaten Wohnungen. Wie kam es zu dieser ungewöhnlichen Idee?',
                marks: [['kleine Konzerte in ganz normalen privaten Wohnungen', 'clue']],
              },
              {
                speaker: 'Marco Lindner',
                gender: 'male',
                de: 'Hallo Katja! Vor vier Jahren habe ich im Sommer auf einem großen Festival in Österreich gespielt — das war nett, aber ziemlich laut und anonym. Ein paar Monate später war ich im Urlaub in Irland. Dort saß ich abends in einem kleinen Wohnzimmer mit einer Familie und zwei Musikern. Die Stimmung war so warm, dass ich das unbedingt auch bei uns machen wollte.',
                marks: [
                  ['Festival in Österreich', 'trap'],
                  ['im Urlaub in Irland', 'answer'],
                  ['in einem kleinen Wohnzimmer', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Wie viele Menschen passen denn in so ein Wohnzimmer? Da wird es doch schnell eng, oder?',
                marks: [['Wie viele Menschen', 'clue']],
              },
              {
                speaker: 'Marco Lindner',
                gender: 'male',
                de: 'Genau das mögen die Leute! In einer normalen Konzerthalle stehen oft 500 Gäste weit weg von der Bühne. Bei uns sitzen meistens zwanzig bis höchstens dreißig Personen auf dem Sofa, auf Stühlen oder auf Kissen am Boden. Man kann nach jedem Lied direkt miteinander sprechen.',
                marks: [
                  ['500 Gäste', 'trap'],
                  ['meistens zwanzig bis höchstens dreißig Personen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Und wie funktioniert das mit den Eintrittskarten? Kann man die eine Woche vorher an der Kasse kaufen?',
                marks: [['eine Woche vorher an der Kasse kaufen', 'trap']],
              },
              {
                speaker: 'Marco Lindner',
                gender: 'male',
                de: 'Nein, eine richtige Kasse gibt es bei uns gar nicht. Wer kommen möchte, schreibt uns einfach kurz über unsere Webseite und bekommt die genaue Adresse per E-Mail. Feste Ticketpreise haben wir nicht — am Ende des Abends geht ein Hut herum, und jeder Gast gibt so viel Geld, wie er möchte.',
                marks: [
                  ['eine richtige Kasse gibt es bei uns gar nicht', 'answer'],
                  ['Feste Ticketpreise haben wir nicht', 'answer'],
                  ['jeder Gast gibt so viel Geld, wie er möchte', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Das klingt super fair! Aber haben die Gastgeber nicht sehr viel Stress? Müssen sie für die Musiker ein warmes Abendessen kochen?',
                marks: [['ein warmes Abendessen kochen', 'trap']],
              },
              {
                speaker: 'Marco Lindner',
                gender: 'male',
                de: 'Oh nein, auf keinen Fall! Niemand muss in der Küche stehen und kochen. Die Gastgeber stellen einfach ihr Wohnzimmer und ein paar Stühle bereit — vielleicht noch etwas Wasser oder Tee, das reicht völlig. Die meisten Gäste bringen sogar selbst Getränke oder Kekse mit.',
                marks: [
                  ['Oh nein, auf keinen Fall!', 'answer'],
                  ['Niemand muss in der Küche stehen und kochen.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Jetzt wird es ja endlich Sommer und abends lange hell. Macht ihr im Sommer eine Pause?',
                marks: [['Macht ihr im Sommer eine Pause?', 'trap']],
              },
              {
                speaker: 'Marco Lindner',
                gender: 'male',
                de: 'Gar nicht! Im Gegenteil: Nächsten Monat probieren wir etwas ganz Neues aus und spielen zum ersten Mal draußen in einem kleinen privaten Garten. Die ersten Anmeldungen sind schon da!',
                marks: [
                  ['Nächsten Monat', 'clue'],
                  ['zum ersten Mal draußen in einem kleinen privaten Garten', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Marco hatte die Idee für die Wohnzimmerkonzerte während eines Urlaubs in Österreich.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Länder-Verwechslungs-Falle (Österreich vs. Irland)',
                  en: 'Country swap trap (Austria vs. Ireland)',
                  ne: 'देश साटिने जाल (अस्ट्रिया बनाम आयरल्यान्ड)',
                },
                evidence: 'Ein paar Monate später war ich im Urlaub in Irland. Dort saß ich abends in einem kleinen Wohnzimmer',
                explain: {
                  en: 'In Austria he played at a big festival. He got the living-room concert idea later while on holiday in Ireland ("im Urlaub in Irland"), so the statement is Falsch.',
                  ne: 'अस्ट्रियामा त उनले ठूलो फेस्टिवलमा बजाएका थिए। लिभिङ रुम कन्सर्टको विचार उनलाई पछि आयरल्यान्डको बिदामा आएको हो, त्यसैले Falsch हुन्छ।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Bei einem Wohnzimmerkonzert sind meistens höchstens dreißig Gäste dabei.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zahlen-Vergleich (500 vs. 20–30)',
                  en: 'Contrast-number match (500 vs. max 30)',
                  ne: 'संख्या तुलना (५०० बनाम २०–३०)',
                },
                evidence: 'Bei uns sitzen meistens zwanzig bis höchstens dreißig Personen auf dem Sofa, auf Stühlen oder auf Kissen am Boden.',
                explain: {
                  en: '500 refers to a big concert hall. At Marco’s living-room concerts there are usually 20 to a maximum of 30 guests ("höchstens dreißig Personen"), so Richtig.',
                  ne: '५०० जना ठूलो हलको कुरा हो। उनको लिभिङ रुम कन्सर्टमा प्रायः २० देखि बढीमा ३० जना ("höchstens dreißig Personen") हुन्छन्, त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Die Besucher kaufen ihre Eintrittskarten vorher an einer Kasse.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Moderationsfrage-Falle',
                  en: 'Host-question trap (rejected by guest)',
                  ne: 'प्रस्तोताको प्रश्न अस्वीकार हुने जाल',
                },
                evidence: 'Nein, eine richtige Kasse gibt es bei uns gar nicht. … Feste Ticketpreise haben wir nicht',
                explain: {
                  en: 'The host asks about buying tickets at a box office, and Marco says no — there is no box office and no fixed tickets; people sign up online and donate in a hat at the end.',
                  ne: 'प्रस्तोताले टिकट काउन्टरबारे सोधिन्, तर मार्कोले काउन्टर र निश्चित टिकट दुवै नहुने बताए — मान्छेले अनलाइन नाम टिपाएर अन्त्यमा स्वेच्छाले पैसा दिन्छन्, त्यसैले Falsch हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Die Gastgeber müssen für die Musiker ein warmes Essen zubereiten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Klare Verneinung („auf keinen Fall“)',
                  en: 'Direct negation trap',
                  ne: 'सीधा अस्वीकारको जाल',
                },
                evidence: 'Oh nein, auf keinen Fall! Niemand muss in der Küche stehen und kochen.',
                explain: {
                  en: 'Marco rejects this immediately ("auf keinen Fall! Niemand muss ... kochen"). Hosts only provide the room, chairs, and maybe water or tea.',
                  ne: 'मार्कोले तुरुन्तै अस्वीकार गर्छन् ("Niemand muss ... kochen")। घरधनीले कोठा, कुर्सी र सामान्य पानी वा चिया मात्र राखिदिए पुग्छ, त्यसैले Falsch हो।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Im nächsten Monat gibt es zum ersten Mal ein Konzert in einem Garten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zukunftsplan am Interviewende',
                  en: 'Closing future-plan confirmation',
                  ne: 'अन्त्यमा आएको नयाँ योजनाको पक्का',
                },
                evidence: 'Nächsten Monat probieren wir etwas ganz Neues aus und spielen zum ersten Mal draußen in einem kleinen privaten Garten.',
                explain: {
                  en: 'Instead of taking a summer break, Marco announces they are playing outdoors in a small private garden for the very first time next month, matching Richtig.',
                  ne: 'गर्मीमा बिदा नलिई अर्को महिना पहिलो पटक सानो निजी बगैँचामा कन्सर्ट गर्न लागेको मार्कोले बताए, त्यसैले Richtig सही छ।',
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
      // ───────────────────────────────────────────────────────────────────────
      // LESEN TEIL 1 · Medientext / Blog (Items 1–5)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Medientext / Blog',
        suggestedMin: 8,
        directionsDe:
          'Lesen Sie den Blogtext über eine Urlaubsreise und die Aufgaben 1 bis 5. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Womit ist Hannah in diesem Sommer verreist?',
          options: [
            { key: 'a', label: 'a', text: 'Mit dem Flugzeug.' },
            { key: 'b', label: 'b', text: 'Mit dem Zug.' },
            { key: 'c', label: 'c', text: 'Mit dem eigenen Auto.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Mit dem Rucksack durch Süddeutschland – Mein erster Zugurlaub allein',
            subhead: 'Reiseblog „Unterwegs mit Hannah“ · 14. August',
            paragraphs: [
              {
                de: 'Sonst fliege ich im Sommer fast immer mit meinen Eltern oder Freunden ans Meer nach Spanien. In diesem August wollte ich aber etwas ganz Neues ausprobieren: zehn Tage lang ganz allein mit dem Regionalzug durch Süddeutschland fahren – nur mit einem kleinen Rucksack.',
                marks: [
                  ['ans Meer nach Spanien', 'trap'],
                  ['mit dem Regionalzug', 'clue'],
                ],
              },
              {
                de: 'Mein erster Halt war die schöne Altstadt von Bamberg. Eigentlich wollte ich dort in einer günstigen Jugendherberge übernachten, aber wegen eines Straßenfests waren leider alle Zimmer schon besetzt. Zum Glück hat mir ein älteres Ehepaar ein ruhiges Privatzimmer ganz nahe am Fluss vermietet – fast zum gleichen Preis! Sie haben mir sogar ein Fahrrad geliehen.',
                marks: [
                  ['günstigen Jugendherberge', 'trap'],
                  ['alle Zimmer schon besetzt', 'answer'],
                  ['nahe am Fluss', 'trap'],
                ],
              },
              {
                de: 'Danach ging es weiter nach München, wo es leider zwei Tage lang stark geregnet hat. Statt wie geplant in den Alpen zu wandern, habe ich einfach zwei große Kunstmuseen besucht und meine Freundin Lakshmi aus Kathmandu getroffen, die gerade für einen Deutsch-Sommerkurs in München war. Zusammen haben wir auf dem Markt warme Brezeln gegessen.',
                marks: [
                  ['Statt wie geplant in den Alpen zu wandern', 'trap'],
                  ['zwei große Kunstmuseen besucht', 'answer'],
                  ['meine Freundin Lakshmi', 'answer'],
                  ['für einen Deutsch-Sommerkurs', 'trap'],
                ],
              },
              {
                de: 'Ein kleiner Schreck passierte am sechsten Reisetag: Ich bin im Regionalzug nach Lindau kurz eingeschlafen und habe beim schnellen Aussteigen meine grüne Jacke mit der Sonnenbrille im Zug liegen lassen. Ich bin sofort zur Information am Bahnhof gelaufen. Zwei Tage später hat mich das Fundbüro angerufen – ein netter Fahrgast hatte die Jacke abgegeben!',
                marks: [
                  ['am sechsten Reisetag', 'clue'],
                  ['meine grüne Jacke mit der Sonnenbrille im Zug liegen lassen', 'answer'],
                  ['Information am Bahnhof', 'trap'],
                ],
              },
              {
                de: 'Mein Fazit nach zehn Tagen: Allein zu reisen war keine Minute langweilig, weil man im Zug und im Café überall schnell mit neuen Menschen ins Gespräch kommt. Im nächsten Sommer will ich gar nicht ans Meer – ich träume schon jetzt von einer Reise mit dem Nachtzug nach Wien und Prag!',
                marks: [
                  ['keine Minute langweilig', 'trap'],
                  ['überall schnell mit neuen Menschen ins Gespräch kommt', 'answer'],
                  ['nicht ans Meer', 'trap'],
                  ['mit dem Nachtzug nach Wien und Prag', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Warum hat Hannah in Bamberg nicht in der Jugendherberge geschlafen?',
            options: [
              { key: 'a', label: 'a', text: 'Die Jugendherberge war ihr viel zu teuer.' },
              { key: 'b', label: 'b', text: 'Es gab dort keine freien Zimmer mehr.' },
              { key: 'c', label: 'c', text: 'Sie lag zu weit weg vom Fluss.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Detail-Verwechslungs-Falle',
              en: 'Room-detail mix-up trap',
              ne: 'कोठाको विवरण मिसाउने जाल',
            },
            evidence: 'aber wegen eines Straßenfests waren leider alle Zimmer schon besetzt.',
            explain: {
              en: 'The hostel was actually cheap ("günstigen"), and the river location (c) describes the private room she found later. She could not stay at the hostel because all rooms were full ("alle Zimmer schon besetzt", b).',
              ne: 'युथ होस्टेल सस्तो नै थियो (a गलत) र खोलाको छेउमा त पछि पाएको निजी कोठा थियो (c गलत)। सडक उत्सवका कारण सबै कोठा भरिइसकेकाले (b) उनी त्यहाँ बस्न पाइनन्।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Was hat Hannah an den beiden Regentagen in München gemacht?',
            options: [
              { key: 'a', label: 'a', text: 'Sie ist trotz Regen in den Alpen gewandert.' },
              { key: 'b', label: 'b', text: 'Sie hat einen Deutsch-Sommerkurs besucht.' },
              { key: 'c', label: 'c', text: 'Sie war im Museum und hat eine Freundin getroffen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Personen- & Plan-Falle',
              en: 'Person swap & cancelled-plan trap',
              ne: 'व्यक्ति र रद्द योजनाको जाल',
            },
            evidence: 'habe ich einfach zwei große Kunstmuseen besucht und meine Freundin Lakshmi aus Kathmandu getroffen',
            explain: {
              en: 'She skipped hiking in the Alps ("Statt ... zu wandern", a), and it was her friend Lakshmi taking the summer German course (b), not Hannah. Hannah visited art museums and met Lakshmi (c).',
              ne: 'उनले आल्प्समा हाइकिङ गरिनन् (a गलत) र जर्मन समर कोर्स गर्ने त उनकी साथी लक्ष्मी हुन् (b गलत)। हाना कला म्युजियम गइन् र लक्ष्मीलाई भेटिन् (c सही)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Was ist Hannah am sechsten Reisetag passiert?',
            options: [
              { key: 'a', label: 'a', text: 'Sie hat ihre Jacke im Zug vergessen.' },
              { key: 'b', label: 'b', text: 'Sie hat ihren Zug nach Lindau verpasst.' },
              { key: 'c', label: 'c', text: 'Sie hat ihren Rucksack am Bahnhof verloren.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Verb-Verwechslungs-Falle (vergessen vs. verpassen)',
              en: 'Similar-verb trap (left on train vs. missed train)',
              ne: 'मिल्दोजुल्दो क्रियाको जाल (छुट्यो कि रेल छुट्यो)',
            },
            evidence: 'habe beim schnellen Aussteigen meine grüne Jacke mit der Sonnenbrille im Zug liegen lassen.',
            explain: {
              en: 'She did not miss the train (b) or lose her backpack (c). While getting off quickly she left her green jacket with her sunglasses on the train ("liegen lassen" = "vergessen", a).',
              ne: 'उनको रेल छुटेको होइन (b गलत) र ब्याग पनि हराएको होइन (c गलत)। हतारमा ओर्लिँदा रेलभित्रै आफ्नो हरियो ज्याकेट बिर्सेर छोडिन् ("liegen lassen", a सही)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Wie fand Hannah es, allein zu reisen?',
            options: [
              { key: 'a', label: 'a', text: 'Es war manchmal etwas langweilig.' },
              { key: 'b', label: 'b', text: 'Es war schön, weil man leicht neue Leute trifft.' },
              { key: 'c', label: 'c', text: 'Es war ihr mit dem Gepäck zu anstrengend.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Verneinungs-Falle („keine Minute langweilig“)',
              en: 'Negated adjective trap',
              ne: 'नकारात्मक शब्दको जाल ("keine Minute langweilig")',
            },
            evidence: 'Allein zu reisen war keine Minute langweilig, weil man im Zug und im Café überall schnell mit neuen Menschen ins Gespräch kommt.',
            explain: {
              en: 'She explicitly says travelling alone was never boring ("keine Minute langweilig", ruling out a) because it is easy to start talking with new people everywhere (b).',
              ne: 'उनले एक्लै यात्रा एक मिनेट पनि बोरिङ भएन ("keine Minute langweilig") भनिन्, किनकि रेल र क्याफेमा नयाँ मान्छेसँग छिटो चिनजान हुन्छ (b सही)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Wohin möchte Hannah im nächsten Sommer reisen?',
            options: [
              { key: 'a', label: 'a', text: 'Wieder ans Meer nach Spanien.' },
              { key: 'b', label: 'b', text: 'Noch einmal nach Bamberg.' },
              { key: 'c', label: 'c', text: 'Mit dem Nachtzug nach Wien und Prag.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Vergangenheit-vs.-Zukunft-Falle',
              en: 'Old habit vs. next-year plan trap',
              ne: 'पुरानो बानी र अर्को वर्षको योजनाको जाल',
            },
            evidence: 'Im nächsten Sommer will ich gar nicht ans Meer – ich träume schon jetzt von einer Reise mit dem Nachtzug nach Wien und Prag!',
            explain: {
              en: 'Spain by the sea (a) was her old habit, and she says "gar nicht ans Meer" for next summer. Her new dream is taking the night train to Vienna and Prague (c).',
              ne: 'स्पेनको समुद्र त पहिलेको बानी थियो, अर्को गर्मीमा समुद्र नजाने भनिन् (a गलत)। उनी नाइट ट्रेनमा भियना र प्राग घुम्न चाहन्छिन् (c सही)।',
            },
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // LESEN TEIL 2 · Informationstafel (Items 6–10)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Informationstafel',
        suggestedMin: 7,
        directionsDe:
          'Lesen Sie die Informationstafel des Sommer-Theaterfestivals im Kulturzentrum „Alte Fabrik“ und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wo bekommen Besucher ein Programmheft zum Festival?',
          options: [
            { key: 'a', label: 'a', text: 'Im Erdgeschoss.' },
            { key: 'b', label: 'b', text: 'Im 1. Stock.' },
            { key: 'c', label: 'c', text: 'Im 3. Stock.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Sommer-Theaterfestival · Kulturzentrum „Alte Fabrik“',
            subhead: '12. bis 14. Juli · Geöffnet: Fr 15–22 Uhr · Sa & So 10–22 Uhr · Kinder unter 10 Jahren frei',
            paragraphs: [
              {
                de: 'Erdgeschoss — Eingang, Kasse & Info: Programmhefte und persönliche Auskunft am Infostand. Die Abendkasse öffnet jeweils eine Stunde vor Beginn (Bar- und Kartenzahlung). Kostenlose Garderobe: Große Rucksäcke und Taschen müssen hier abgegeben werden. Kleiner Buchladen mit Theatertexten und Postkarten.',
                marks: [
                  ['Programmhefte', 'clue'],
                  ['Kostenlose Garderobe: Große Rucksäcke und Taschen müssen hier abgegeben werden.', 'answer'],
                ],
              },
              {
                de: '1. Stock — Großer Saal (Hauptbühne): Jeden Abend um 19:30 Uhr großes Theaterstück (Freitag: Komödie, Samstag: Klassiker, Sonntag: Musikabend). Einlass ab 19:00 Uhr. Bitte während der Vorstellung keine Fotos machen! Wer zu spät kommt, darf erst nach der Pause in den Saal.',
                marks: [
                  ['um 19:30 Uhr', 'clue'],
                  ['Einlass ab 19:00 Uhr', 'trap'],
                  ['Wer zu spät kommt, darf erst nach der Pause in den Saal.', 'answer'],
                ],
              },
              {
                de: '2. Stock — Studiobühne & Workshops: Samstag und Sonntag von 11:00 bis 13:00 Uhr kostenloser Schauspiel-Workshop für Jugendliche und Erwachsene ab 14 Jahren (maximal 15 Personen, Anmeldung am Infostand im Erdgeschoss). Um 15:00 Uhr: Lustiges Puppentheater für Kinder von 4 bis 10 Jahren.',
                marks: [
                  ['kostenloser Schauspiel-Workshop', 'clue'],
                  ['maximal 15 Personen', 'trap'],
                  ['Anmeldung am Infostand im Erdgeschoss', 'answer'],
                  ['Um 15:00 Uhr: Lustiges Puppentheater', 'trap'],
                ],
              },
              {
                de: '3. Stock — Kostüm-Ausstellung & Fotoecke: Geöffnet am Samstag und Sonntag von 10:30 bis 18:00 Uhr (am Freitag geschlossen). Über 60 Theaterkostüme aus fünfzig Jahren! In der Fotoecke dürfen Besucher alte Hüte aufsetzen und kostenlos Erinnerungsfotos machen.',
                marks: [
                  ['am Samstag und Sonntag von 10:30 bis 18:00 Uhr', 'answer'],
                  ['am Freitag geschlossen', 'trap'],
                ],
              },
              {
                de: 'Innenhof — Festival-Café & Livemusik: Täglich bis 21:30 Uhr geöffnet. Warme Suppen, frische Salate, Kuchen und kalte Getränke. Von 17:00 bis 19:00 Uhr spielt jeden Tag ein Gitarren-Duo — freier Eintritt auch ohne Theaterkarte! Bei Regen ziehen die Tische in die Halle im Erdgeschoss um.',
                marks: [
                  ['Gitarren-Duo', 'clue'],
                  ['freier Eintritt auch ohne Theaterkarte', 'answer'],
                ],
              },
              {
                de: 'Untergeschoss — Schließfächer & Toiletten: Toiletten (barrierefreies WC im Erdgeschoss) sowie Schließfächer für Wertsachen (1-Euro-Münze als Pfand – Sie bekommen das Geld zurück). Fahrräder dürfen nicht in den Innenhof; Fahrradständer stehen direkt vor dem Haupttor.',
                marks: [
                  ['1-Euro-Münze als Pfand – Sie bekommen das Geld zurück', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie kommen am Freitagabend um 19:40 Uhr zum Theaterstück im 1. Stock. Was gilt?',
            options: [
              { key: 'a', label: 'a', text: 'Sie können erst nach der Pause in den Saal.' },
              { key: 'b', label: 'b', text: 'Die Vorstellung beginnt erst um 20:00 Uhr.' },
              { key: 'c', label: 'c', text: 'Sie dürfen sofort leise auf Ihren Platz gehen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Einlass- & Verspätungs-Regel',
              en: 'Late-entry rule trap',
              ne: 'ढिलो आउँदाको नियम जाल',
            },
            evidence: 'Jeden Abend um 19:30 Uhr großes Theaterstück … Wer zu spät kommt, darf erst nach der Pause in den Saal.',
            explain: {
              en: 'The play starts at 19:30, so 19:40 is late. The board states clearly that latecomers may only enter after the break ("erst nach der Pause", a).',
              ne: 'नाटक १९:३० बजे सुरु हुन्छ, त्यसैले १९:४० भनेको ढिलो भइसक्यो। ढिलो आउनेहरू मध्यान्तरपछि मात्र ("erst nach der Pause") हलभित्र पस्न पाउँछन् (a सही)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Ihr 16-jähriger Bruder möchte am Samstag am Schauspiel-Workshop teilnehmen. Was muss er tun?',
            options: [
              { key: 'a', label: 'a', text: 'Im 2. Stock 15 Euro für den Kurs bezahlen.' },
              { key: 'b', label: 'b', text: 'Sich am Infostand im Erdgeschoss anmelden.' },
              { key: 'c', label: 'c', text: 'Um 15:00 Uhr zur Studiobühne kommen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zahlen-Verwechslungs-Falle (15 Personen vs. 15 Euro)',
              en: 'Number-unit swap trap (15 people vs. 15 €)',
              ne: 'संख्याको अर्थ साटिने जाल (१५ जना कि १५ युरो)',
            },
            evidence: 'kostenloser Schauspiel-Workshop für Jugendliche und Erwachsene ab 14 Jahren (maximal 15 Personen, Anmeldung am Infostand im Erdgeschoss).',
            explain: {
              en: 'The workshop is free ("kostenloser") — 15 is the maximum number of people, not a price (a), and 15:00 is puppet theater for young children (c). He must sign up at the ground-floor info desk (b).',
              ne: 'वर्कसप निःशुल्क छ — १५ भनेको युरो होइन अधिकतम सहभागी संख्या हो (a गलत), र १५:०० बजे बच्चाको पपेट सो हो (c गलत)। उनले भुइँतलाको इन्फो काउन्टरमा नाम दर्ता गर्नुपर्छ (b सही)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Wann können Sie die Kostüm-Ausstellung im 3. Stock besuchen?',
            options: [
              { key: 'a', label: 'a', text: 'Am Freitag um 16:00 Uhr.' },
              { key: 'b', label: 'b', text: 'Am Samstagabend um 19:00 Uhr.' },
              { key: 'c', label: 'c', text: 'Am Sonntag um 14:00 Uhr.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Sonderöffnungszeiten-Falle',
              en: 'Room-specific opening hours trap',
              ne: 'छुट्टै खुल्ने समयको जाल',
            },
            evidence: 'Geöffnet am Samstag und Sonntag von 10:30 bis 18:00 Uhr (am Freitag geschlossen).',
            explain: {
              en: 'Even though the building opens Friday at 15:00 and stays open until 22:00, the 3rd-floor costume exhibit is closed on Friday (a) and closes at 18:00 on Saturday (b). Sunday at 14:00 (c) fits.',
              ne: 'भवन शुक्रबार १५ देखि २२ बजेसम्म खुले पनि तेस्रो तलाको प्रदर्शनी शुक्रबार बन्द हुन्छ (a गलत) र शनिबार १८ बजे बन्द हुन्छ (b गलत)। आइतबार १४:०० बजे (c) खुला रहन्छ।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Sie haben keine Theaterkarte, möchten aber die Gitarrenmusik im Innenhof hören. Geht das?',
            options: [
              { key: 'a', label: 'a', text: 'Ja, der Eintritt in den Innenhof ist kostenlos.' },
              { key: 'b', label: 'b', text: 'Nein, man braucht immer eine Karte für den Großen Saal.' },
              { key: 'c', label: 'c', text: 'Ja, aber nur, wenn man im Café eine Suppe bestellt.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bedingungs-Check („auch ohne …“)',
              en: 'No-condition confirmation ("even without a ticket")',
              ne: 'सर्त नचाहिने कुराको जाँच ("auch ohne")',
            },
            evidence: 'Von 17:00 bis 19:00 Uhr spielt jeden Tag ein Gitarren-Duo — freier Eintritt auch ohne Theaterkarte!',
            explain: {
              en: 'The courtyard listing explicitly says free entry even without a theater ticket ("freier Eintritt auch ohne Theaterkarte", a) and sets no food minimum (c).',
              ne: 'आँगनको सूचनामा नाटकको टिकट नभए पनि प्रवेश निःशुल्क ("freier Eintritt auch ohne Theaterkarte") लेखिएको छ र खाना मगाउनुपर्ने सर्त छैन, त्यसैले (a) सही हो।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Sie bringen einen großen Rucksack mit. Was ist richtig?',
            options: [
              { key: 'a', label: 'a', text: 'Sie können ihn unter Ihren Stuhl im Großen Saal stellen.' },
              { key: 'b', label: 'b', text: 'Sie geben ihn kostenlos an der Garderobe im Erdgeschoss ab.' },
              { key: 'c', label: 'c', text: 'Sie müssen 1 Euro Gebühr bezahlen und bekommen das Geld nicht zurück.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Pfand-vs.-Gebühr-Falle',
              en: 'Refundable deposit vs. free cloakroom trap',
              ne: 'फिर्ता आउने धरौटी र शुल्कको जाल',
            },
            evidence: 'Kostenlose Garderobe: Große Rucksäcke und Taschen müssen hier abgegeben werden.',
            explain: {
              en: 'Large backpacks must be left at the free ground-floor cloakroom (b), not taken into the hall (a). Option (c) twists the locker deposit — you actually get the 1-euro coin back.',
              ne: 'ठूलो झोला भुइँतलाको निःशुल्क गार्डेरोबमा राख्नुपर्छ (b सही)। विकल्प (c) गलत छ किनकि लकरको १ युरो त पछि फिर्ता आउँछ।',
            },
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // LESEN TEIL 3 · E-Mail (Items 11–15)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'E-Mail',
        suggestedMin: 8,
        directionsDe:
          'Lesen Sie die E-Mail vom Hotel „Schwarzwaldblick“ und die Aufgaben 11 bis 15. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer schreibt diese E-Mail?',
          options: [
            { key: 'a', label: 'a', text: 'Eine Freundin von Frau Shrestha.' },
            { key: 'b', label: 'b', text: 'Eine Mitarbeiterin im Hotel.' },
            { key: 'c', label: 'c', text: 'Eine Reiseleiterin aus Freiburg.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'email',
            header: 'Ihre Buchung im Hotel „Schwarzwaldblick“ (18.–21. September)',
            subhead: 'Von: rezeption@hotel-schwarzwaldblick.de · An: lakshmi.shrestha@mail.de',
            paragraphs: [
              {
                de: 'Sehr geehrte Frau Shrestha, vielen Dank für Ihre Buchung vom 18. bis 21. September! Gerne bestätigen wir Ihnen das ruhige Einzelzimmer 208 mit Balkon zum Garten. Der Check-in ist ab 15:00 Uhr möglich. Da Ihr Zug schon um 12:30 Uhr ankommt, können Sie Ihren Koffer gerne schon früher kostenlos an der Rezeption abstellen und in Ruhe das Dorf erkunden.',
                marks: [
                  ['Check-in ist ab 15:00 Uhr möglich', 'trap'],
                  ['Ihren Koffer gerne schon früher kostenlos an der Rezeption abstellen', 'answer'],
                ],
              },
              {
                de: 'Unser großes Frühstücksbuffet gibt es täglich von 7:00 bis 10:00 Uhr – es ist in Ihrem Zimmerpreis schon enthalten. Ein wichtiger Hinweis für den ersten Abend: Am Freitag, den 18. September, ist unser Hotelrestaurant wegen einer privaten Hochzeitsfeier leider geschlossen. Wir empfehlen Ihnen aber gerne zwei gemütliche Restaurants nur fünf Minuten zu Fuß entfernt. Am Samstag- und Sonntagabend kochen wir wie gewohnt bis 21:00 Uhr für Sie.',
                marks: [
                  ['Frühstücksbuffet', 'trap'],
                  ['Am Freitag, den 18. September, ist unser Hotelrestaurant wegen einer privaten Hochzeitsfeier leider geschlossen', 'answer'],
                  ['bis 21:00 Uhr', 'trap'],
                ],
              },
              {
                de: 'Bei Ihrer Ankunft erhalten Sie an der Rezeption unsere kostenlose Schwarzwald-Gästekarte. Damit fahren Sie mit allen regionalen Bussen und Zügen in der Umgebung gratis, und im Heimatmuseum bekommen Sie 20 Prozent Rabatt auf die Eintrittskarte. Wenn Sie an einem Tag ein Fahrrad vom Hotel mieten möchten (12 Euro pro Tag), schreiben Sie uns bitte bis Dienstag kurz zurück, damit wir ein Rad für Sie reservieren können.',
                marks: [
                  ['mit allen regionalen Bussen und Zügen in der Umgebung gratis', 'answer'],
                  ['20 Prozent Rabatt', 'trap'],
                  ['ein Fahrrad vom Hotel mieten möchten (12 Euro pro Tag), schreiben Sie uns bitte bis Dienstag kurz zurück', 'answer'],
                ],
              },
              {
                de: 'Noch kurz zur Bezahlung und Anreise: Sie müssen nichts im Voraus überweisen, sondern bezahlen bequem erst bei der Abreise in bar oder mit Karte. Vom Hauptbahnhof Freiburg fährt die Buslinie 14 direkt bis zur Haltestelle „Lindenplatz“ genau vor unserem Haus. Wir freuen uns auf Ihren Besuch! Mit freundlichen Grüßen, Sabine König (Rezeption)',
                marks: [
                  ['nichts im Voraus überweisen', 'trap'],
                  ['bezahlen bequem erst bei der Abreise', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Was kann Frau Shrestha tun, wenn sie um 12:30 Uhr im Hotel ankommt?',
            options: [
              { key: 'a', label: 'a', text: 'Sie kann sofort in ihr Zimmer 208 gehen.' },
              { key: 'b', label: 'b', text: 'Sie kann ihren Koffer kostenlos an der Rezeption lassen.' },
              { key: 'c', label: 'c', text: 'Sie muss mit dem Koffer bis 15 Uhr am Bahnhof warten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Check-in-Uhrzeit-Falle',
              en: 'Arrival time vs. check-in time trap',
              ne: 'आइपुग्ने समय र चेक-इन समयको जाल',
            },
            evidence: 'Da Ihr Zug schon um 12:30 Uhr ankommt, können Sie Ihren Koffer gerne schon früher kostenlos an der Rezeption abstellen',
            explain: {
              en: 'Room check-in starts at 15:00 (so a is wrong), yet she does not have to stay at the station (c). She can leave her suitcase free of charge at reception right away (b).',
              ne: 'कोठामा चेक-इन १५:०० बजेपछि मात्र हुन्छ (a गलत), तर स्टेसनमै कुर्नु पर्दैन (c गलत)। उनले आफ्नो सुटकेस रिसेप्सनमा निःशुल्क राख्न सक्छिन् (b सही)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Warum kann Frau Shrestha am Freitagabend nicht im Hotelrestaurant essen?',
            options: [
              { key: 'a', label: 'a', text: 'Das Restaurant ist jeden Freitag geschlossen.' },
              { key: 'b', label: 'b', text: 'Die Küche schließt am Freitag schon um 19 Uhr.' },
              { key: 'c', label: 'c', text: 'Dort findet eine private Hochzeitsfeier statt.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Einmalig-vs.-Immer-Falle',
              en: 'One-time event vs. regular closing day trap',
              ne: 'एक पटकको कार्यक्रम बनाम सधैँ बन्द हुने जाल',
            },
            evidence: 'Am Freitag, den 18. September, ist unser Hotelrestaurant wegen einer privaten Hochzeitsfeier leider geschlossen.',
            explain: {
              en: 'It is not closed every Friday (a), nor does it close early at 19:00 (b). Specifically on Friday, 18 September, a private wedding is taking place there (c).',
              ne: 'हरेक शुक्रबार बन्द हुने होइन (a गलत) र १९ बजे बन्द हुने कुरा पनि छैन (b गलत)। १८ सेप्टेम्बर शुक्रबार त्यहाँ निजी विवाह कार्यक्रम परेकाले बन्द छ (c सही)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Was ist mit der Schwarzwald-Gästekarte kostenlos?',
            options: [
              { key: 'a', label: 'a', text: 'Die Fahrt mit regionalen Bussen und Zügen.' },
              { key: 'b', label: 'b', text: 'Der Eintritt ins Heimatmuseum.' },
              { key: 'c', label: 'c', text: 'Ein Leihfahrrad für einen Tag.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Gratis-vs.-Rabatt-Falle',
              en: 'Free vs. partial discount trap',
              ne: 'निःशुल्क र छुटबीचको जाल',
            },
            evidence: 'Damit fahren Sie mit allen regionalen Bussen und Zügen in der Umgebung gratis',
            explain: {
              en: 'The museum (b) only gives a 20% discount ("20 Prozent Rabatt"), and hotel bicycles (c) cost 12 euros per day. Regional buses and trains are completely free ("gratis", a).',
              ne: 'म्युजियममा २० प्रतिशत छुट मात्र छ (b गलत) र साइकलको दिनको १२ युरो लाग्छ (c गलत)। क्षेत्रीय बस र रेल यात्रा पूरै निःशुल्क ("gratis") छ, त्यसैले (a) सही हो।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Wann soll Frau Shrestha dem Hotel bis Dienstag kurz schreiben?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn sie am Frühstücksbuffet essen möchte.' },
              { key: 'b', label: 'b', text: 'Wenn sie ein Fahrrad ausleihen möchte.' },
              { key: 'c', label: 'c', text: 'Wenn sie mit dem Bus Nummer 14 anreist.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Bedingungs-Zuordnung („Wenn …“)',
              en: 'Conditional request ("Wenn") match',
              ne: '"Wenn" सर्त जोड्ने जाल',
            },
            evidence: 'Wenn Sie an einem Tag ein Fahrrad vom Hotel mieten möchten (12 Euro pro Tag), schreiben Sie uns bitte bis Dienstag kurz zurück',
            explain: {
              en: 'Breakfast (a) is already included and bus 14 (c) needs no booking. She should reply by Tuesday only if she wants the hotel to reserve a bicycle ("Fahrrad mieten", b).',
              ne: 'बिहानको खाजा पहिल्यै समावेश छ (a गलत) र बसका लागि लेख्नुपर्दैन (c गलत)। साइकल भाडामा लिन चाहे मात्र मंगलबारसम्म खबर गर्न भनिएको छ (b सही)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Wann bezahlt Frau Shrestha ihr Hotelzimmer?',
            options: [
              { key: 'a', label: 'a', text: 'Sofort vor der Reise per Überweisung.' },
              { key: 'b', label: 'b', text: 'Direkt bei der Ankunft am Freitag.' },
              { key: 'c', label: 'c', text: 'Am Ende ihres Urlaubs bei der Abreise.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ankunft-vs.-Abreise-Falle',
              en: 'Prepayment / arrival vs. check-out trap',
              ne: 'अगाडि तिर्ने, आउने र फर्किने बेलाको जाल',
            },
            evidence: 'Sie müssen nichts im Voraus überweisen, sondern bezahlen bequem erst bei der Abreise in bar oder mit Karte.',
            explain: {
              en: 'Prepayment (a) is explicitly ruled out ("nichts im Voraus"), and arrival (b) is when she gets the guest card. Payment happens at check-out ("erst bei der Abreise", c).',
              ne: 'अगाडि पैसा पठाउनुपर्दैन ("nichts im Voraus", a गलत) र आइपुग्ने बेला तिर्ने होइन (b गलत)। होटल छोड्ने बेला ("bei der Abreise", c) मात्र तिरे पुग्छ।',
            },
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────────────
      // LESEN TEIL 4 · Anzeigen zuordnen (Items 16–20)
      // ───────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Anzeigen zuordnen',
        suggestedMin: 7,
        directionsDe:
          'Lesen Sie die sechs Reiseanzeigen a bis f und die Aufgaben 16 bis 20. Welche Anzeige passt zu welcher Person? Wählen Sie a bis f. Für eine Aufgabe gibt es keine passende Anzeige. Wählen Sie dann 0.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt:
            'Familie Weber sucht für August ein ruhiges Ferienhaus am See für vier Personen. Ihr kleiner Hund soll mitkommen.',
          options: [
            { key: 'a', label: 'a', text: 'Kulturwochenende Dresden' },
            { key: 'b', label: 'b', text: 'Ferienhaus „Seeblick“' },
            { key: 'c', label: 'c', text: 'Wandern im Allgäu' },
            { key: 'd', label: 'd', text: 'Sport-Camp Gardasee' },
            { key: 'e', label: 'e', text: 'Hostel „Kulturhof“ Wien' },
            { key: 'f', label: 'f', text: 'Bauernhof „Sonnenwiese“' },
            { key: '0', label: '0', text: 'Keine Anzeige passt' },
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
                title: 'Kulturwochenende in Dresden',
                meta: 'Reisebüro Stadtlust · Fr bis So · 189 €',
                de: 'Entdecken Sie eine der schönsten Städte Deutschlands! Zwei Nächte im zentralen Hotel mit Frühstück, eine Altstadt-Führung und eine Karte für das klassische Abendkonzert in der Frauenkirche. Die Hin- und Rückfahrt mit dem Zug ist im Preis von 189 € inklusive.',
                marks: [
                  ['Altstadt-Führung', 'answer'],
                  ['klassische Abendkonzert', 'answer'],
                  ['Hin- und Rückfahrt mit dem Zug ist im Preis von 189 € inklusive', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Ferienhaus „Seeblick“ in Mecklenburg',
                meta: 'Privatvermietung · Juli & August',
                de: 'Ruhiges Holzhaus direkt am See für bis zu fünf Personen, mit großer Küche, Garten und eigenem Ruderboot. Haustiere und Hunde sind herzlich willkommen! Kein WLAN – perfekt zum Abschalten und Entspannen.',
                marks: [
                  ['direkt am See für bis zu fünf Personen', 'clue'],
                  ['Haustiere und Hunde sind herzlich willkommen', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Wandern im Allgäu – Geführte Tour',
                meta: 'Alpenfreunde e.V. · Juni bis Oktober',
                de: 'Vier Tage leichte Wanderungen für Anfänger und Genießer (3 bis 4 Stunden täglich, keine steilen Wege). Wir übernachten in gemütlichen Gasthöfen – Ihr schwerer Koffer wird jeden Tag per Bus ins nächste Hotel gebracht! Alle Altersgruppen willkommen.',
                marks: [
                  ['leichte Wanderungen für Anfänger', 'answer'],
                  ['Ihr schwerer Koffer wird jeden Tag per Bus ins nächste Hotel gebracht', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Sport-Camp am Gardasee (Italien)',
                meta: 'Aktiv-Reisen · Nur im Juli · 320 €',
                de: 'Schnelle Mountainbike-Touren und Surfen für sportliche Urlauber von 18 bis 35 Jahren! Übernachtung im Zelt auf dem Campingplatz direkt am See. Eigenes Fahrrad mitbringen oder E-Bike vor Ort mieten (35 € pro Tag). 5 Tage ab 320 €.',
                marks: [
                  ['Mountainbike-Touren', 'trap'],
                  ['Übernachtung im Zelt', 'trap'],
                  ['35 € pro Tag', 'trap'],
                  ['ab 320 €', 'trap'],
                ],
              },
              {
                key: 'e',
                title: 'Hostel „Kulturhof“ in Wien',
                meta: 'Zentrumsnah · Ganzjährig · ab 24 €/Nacht',
                de: 'Modernes Hostel nur zehn Minuten zu Fuß von den großen Museen und der Oper entfernt! Übernachtung im Mehrbettzimmer schon ab 24 € pro Nacht. Kostenlose Gästeküche zum Selbstkochen, Gratis-Stadtplan und schnelles WLAN – ideal für junge Reisende mit kleinem Budget.',
                marks: [
                  ['zehn Minuten zu Fuß von den großen Museen', 'answer'],
                  ['ab 24 € pro Nacht', 'answer'],
                  ['Kostenlose Gästeküche zum Selbstkochen', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Familienurlaub auf dem Bauernhof „Sonnenwiese“',
                meta: 'Bayern · Mai bis September',
                de: 'Gemütliche Ferienwohnungen für Familien mit Kindern mitten im Grünen! Kinder dürfen jeden Morgen Kaninchen und Ponys füttern und auf dem Traktor mitfahren. Großer Spielplatz im Garten, frische Brötchen jeden Morgen. Wegen unserer Hoftiere sind leider keine Hunde erlaubt.',
                marks: [
                  ['für Familien mit Kindern', 'answer'],
                  ['Kaninchen und Ponys füttern', 'answer'],
                  ['Großer Spielplatz im Garten', 'answer'],
                  ['keine Hunde erlaubt', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt:
              'Lakshmi (20) möchte in den Ferien vier Tage nach Wien fahren. Sie hat nicht viel Geld, will abends selbst kochen und schnell zu Fuß bei den Museen sein.',
            options: [
              { key: 'a', label: 'a', text: 'Kulturwochenende Dresden' },
              { key: 'b', label: 'b', text: 'Ferienhaus „Seeblick“' },
              { key: 'c', label: 'c', text: 'Wandern im Allgäu' },
              { key: 'd', label: 'd', text: 'Sport-Camp Gardasee' },
              { key: 'e', label: 'e', text: 'Hostel „Kulturhof“ Wien' },
              { key: 'f', label: 'f', text: 'Bauernhof „Sonnenwiese“' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Alle-Filter-Treffer (Ort + Budget + Küche)',
              en: 'Exact multi-filter match (city + budget + kitchen)',
              ne: 'सबै सर्त मिल्ने जोडी (सहर + बजेट + भान्सा)',
            },
            evidence: 'nur zehn Minuten zu Fuß von den großen Museen … ab 24 € pro Nacht. Kostenlose Gästeküche zum Selbstkochen',
            explain: {
              en: 'Ad (e) matches all four requirements: Vienna, cheap (from 24 €/night), free guest kitchen to cook herself ("Selbstkochen"), and only a 10-minute walk to the museums.',
              ne: 'विज्ञापन (e) मा चारै सर्त मिल्छन्: भियना, सस्तो (२४ युरोदेखि), आफैँ पकाउने निःशुल्क भान्सा ("Selbstkochen"), र म्युजियम हिँडेर १० मिनेटमै पुगिने।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt:
              'Herr und Frau Bauer haben zwei Kinder (5 und 8 Jahre). Im Sommer möchten sie aufs Land fahren, wo die Kinder Tiere füttern und draußen spielen können.',
            options: [
              { key: 'a', label: 'a', text: 'Kulturwochenende Dresden' },
              { key: 'b', label: 'b', text: 'Ferienhaus „Seeblick“' },
              { key: 'c', label: 'c', text: 'Wandern im Allgäu' },
              { key: 'd', label: 'd', text: 'Sport-Camp Gardasee' },
              { key: 'e', label: 'e', text: 'Hostel „Kulturhof“ Wien' },
              { key: 'f', label: 'f', text: 'Bauernhof „Sonnenwiese“' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Familien-Auswahl (Bauernhof vs. Ferienhaus)',
              en: 'Farm animals & playground filter',
              ne: 'परिवारका लागि खेत–जनावर र खेलमैदान छनोट',
            },
            evidence: 'Kinder dürfen jeden Morgen Kaninchen und Ponys füttern … Großer Spielplatz im Garten',
            explain: {
              en: 'The lake house (b) has a garden but no farm animals. Farm „Sonnenwiese“ (f) is made for families with children, letting them feed rabbits and ponies and use a big playground.',
              ne: 'तालको घर (b) मा बगैँचा त छ तर जनावर खुवाउने सुविधा छैन। फार्म "Sonnenwiese" (f) मा बच्चाहरूले खरायो र घोडा खुवाउन अनि ठूलो खेलमैदानमा खेल्न पाउँछन्।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt:
              'Timo (28) möchte im September eine Mountainbike-Tour in den Bergen machen und im Hotel schlafen. Er will höchstens 200 Euro bezahlen.',
            options: [
              { key: 'a', label: 'a', text: 'Kulturwochenende Dresden' },
              { key: 'b', label: 'b', text: 'Ferienhaus „Seeblick“' },
              { key: 'c', label: 'c', text: 'Wandern im Allgäu' },
              { key: 'd', label: 'd', text: 'Sport-Camp Gardasee' },
              { key: 'e', label: 'e', text: 'Hostel „Kulturhof“ Wien' },
              { key: 'f', label: 'f', text: 'Bauernhof „Sonnenwiese“' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: '0',
            trapTag: {
              de: 'Null-Lösung (Teiltreffer in Anzeige d)',
              en: 'No-match "0" trap (ad d fails month, lodging & price)',
              ne: 'नमिल्ने "0" जाल (विज्ञापन d मा महिना, बसाइ र मूल्य मिल्दैन)',
            },
            evidence: 'Nur im Juli · 320 € … Übernachtung im Zelt auf dem Campingplatz',
            explain: {
              en: 'Ad (d) looks tempting because of "Mountainbike-Touren", but it fails three times: only in July (not September), sleeping in a tent (not a hotel), and 320 € (over his 200 € limit). Ad (c) is hiking on foot. So 0 is right!',
              ne: 'विज्ञापन (d) मा "Mountainbike-Touren" देखेर झुक्याउन सक्छ, तर तीन कुरा मिल्दैनन्: जुलाईमा मात्र (सेप्टेम्बर होइन), टेन्टमा सुत्ने (होटल होइन) र ३२० युरो (२०० भन्दा धेरै)। त्यसैले 0 सही उत्तर हो।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt:
              'Katrin (45) möchte ein kurzes Wochenende in einer schönen deutschen Stadt verbringen. Sie liebt klassische Musik, eine Stadtführung und fährt gern mit dem Zug.',
            options: [
              { key: 'a', label: 'a', text: 'Kulturwochenende Dresden' },
              { key: 'b', label: 'b', text: 'Ferienhaus „Seeblick“' },
              { key: 'c', label: 'c', text: 'Wandern im Allgäu' },
              { key: 'd', label: 'd', text: 'Sport-Camp Gardasee' },
              { key: 'e', label: 'e', text: 'Hostel „Kulturhof“ Wien' },
              { key: 'f', label: 'f', text: 'Bauernhof „Sonnenwiese“' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Land- & Kultur-Filter (Dresden vs. Wien)',
              en: 'Country & package filter (Dresden vs. Vienna)',
              ne: 'देश र प्याकेज मिलान (ड्रेसडेन बनाम भियना)',
            },
            evidence: 'eine Altstadt-Führung und eine Karte für das klassische Abendkonzert … Hin- und Rückfahrt mit dem Zug ist im Preis von 189 € inklusive.',
            explain: {
              en: 'Vienna (e) is in Austria and is just a hostel bed. Dresden (a) is a German city weekend (Fri–Sun) that includes a guided old-town walk, a classical concert, and round-trip train travel.',
              ne: 'भियना (e) अस्ट्रियामा पर्छ र होस्टेल मात्र हो। ड्रेसडेन (a) जर्मनीको सहरमा छोटो घुमघाम हो जसमा सिटी टुर, शास्त्रीय कन्सर्ट र आउने-जाने रेल टिकट सबै समेटिएको छ।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt:
              'Frau Helga Richter (67) möchte im Herbst eine geführte Wanderung machen. Sie schafft nur leichte Strecken und kann keinen schweren Koffer tragen.',
            options: [
              { key: 'a', label: 'a', text: 'Kulturwochenende Dresden' },
              { key: 'b', label: 'b', text: 'Ferienhaus „Seeblick“' },
              { key: 'c', label: 'c', text: 'Wandern im Allgäu' },
              { key: 'd', label: 'd', text: 'Sport-Camp Gardasee' },
              { key: 'e', label: 'e', text: 'Hostel „Kulturhof“ Wien' },
              { key: 'f', label: 'f', text: 'Bauernhof „Sonnenwiese“' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Jahreszeit- & Service-Paraphrase (Herbst = Oktober)',
              en: 'Season & luggage-service paraphrase match',
              ne: 'मौसम र सामान सेवा समानार्थी मिलान',
            },
            evidence: 'Juni bis Oktober … leichte Wanderungen für Anfänger … Ihr schwerer Koffer wird jeden Tag per Bus ins nächste Hotel gebracht!',
            explain: {
              en: 'Ad (c) runs through October (autumn), welcomes all ages with easy routes ("leichte Wanderungen"), and buses her heavy suitcase from hotel to hotel.',
              ne: 'विज्ञापन (c) अक्टोबर (शरद) सम्म चल्छ, सबै उमेरका लागि सजिलो पदयात्रा ("leichte Wanderungen") छ र गह्रौँ सुटकेस बसले अर्को होटल पुर्‍याइदिन्छ।',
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
          'Sie wollen heute Abend mit Ihrem Freund Jonas ins Sommer-Theater gehen, aber Sie sind noch auf der Rückfahrt von einem Ausflug und kommen etwas später. Schreiben Sie Jonas eine SMS (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Entschuldigen Sie sich für die Verspätung.',
            en: 'Apologize for being late.',
            ne: 'ढिलो भएकोमा माफी माग्नुहोस्।',
          },
          {
            de: 'Erklären Sie kurz, warum Sie später kommen.',
            en: 'Briefly explain why you are running late.',
            ne: 'किन ढिलो हुँदै छ भनेर छोटकरीमा कारण लेख्नुहोस्।',
          },
          {
            de: 'Schlagen Sie eine neue Uhrzeit und einen Treffpunkt vor.',
            en: 'Suggest a new time and meeting spot.',
            ne: 'भेट्ने नयाँ समय र ठाउँ प्रस्ताव गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt · alle 3 Punkte (6 Punkte)',
            en: 'Answer every part of all 3 bullets: clear apology, concrete reason for delay, and a specific clock time + place.',
            ne: 'तीनवटै बुँदा पूरा लेख्नुहोस्: स्पष्ट माफी, ढिलो हुनुको कारण, र भेट्ने ठोस समय अनि ठाउँ।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Form (2 Punkte)',
            en: 'Keep natural informal friend tone from start ("Hallo Jonas,") to sign-off ("Bis gleich! Lakshmi").',
            ne: 'साथीलाई मिल्ने अनौपचारिक "du" शैली सुरु ("Hallo Jonas,") देखि अन्त्य ("Bis gleich! Lakshmi") सम्म राख्नुहोस्।',
          },
          {
            criterion: 'Sprache & Wortzahl (~25 Wörter · 2 Punkte)',
            en: 'Stay around 20–30 words, put the verb at the end after "weil", and capitalize all German nouns.',
            ne: 'करिब २०–३० शब्दभित्र राख्नुहोस्, "weil" पछि क्रिया वाक्यको अन्त्यमा राख्नुहोस् र सबै नाम ठूलो अक्षरमा लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Jonas,\n\nes tut mir leid, aber ich komme später, weil mein Bus im Stau steht. Treffen wir uns um 19:15 Uhr direkt vor dem Theater?\n\nBis gleich!\nLakshmi',
          marks: [
            ['Hallo Jonas,', 'clue'],
            ['es tut mir leid', 'answer'],
            ['weil mein Bus im Stau steht.', 'answer'],
            ['um 19:15 Uhr direkt vor dem Theater?', 'answer'],
            ['Bis gleich!', 'clue'],
          ],
          why: {
            en: '29 words (right in the 20–30 target), hits all 3 bullets clearly, puts "steht" at the end of the "weil"-clause, names an exact time + spot (19:15 in front of the theater), and keeps natural informal "du" style.',
            ne: '२९ शब्द (२०–३० को ठ्याक्कै सीमाभित्र), तीनवटै बुँदा स्पष्ट समेटिएको, "weil" पछि क्रिया ("steht") अन्त्यमा राखिएको, ठोस समय र ठाउँ (१९:१५ थियेटरअगाडि) र साथीलाई मिल्ने स्वाभाविक शैली छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Jonas,\n\nentschuldigung, ich komme spät, weil mein Bus hat Stau. Wir treffen uns später.\n\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrter Jonas,', 'trap'],
            ['entschuldigung', 'trap'],
            ['weil mein Bus hat Stau.', 'trap'],
            ['treffen uns später.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Only 19 words, uses stiff formal greeting/closing for a friend, puts "hat" in position 2 after "weil", writes vague "später" with no time or place (misses bullet 3!), and forgets to sign a name.',
            ne: '१९ शब्द मात्र भयो, साथीलाई औपचारिक "Sehr geehrter" र "Mit freundlichen Grüßen" लेखियो, "weil" पछि क्रिया अन्त्यमा राखिएन, ठोस समय र ठाउँको सट्टा "später" मात्र लेखियो र नाम छुट्यो।',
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
          'Sie haben für das nächste Wochenende ein Zimmer im Hotel „Alpenrose“ gebucht und haben noch Fragen an die Rezeption (Frau Wagner). Schreiben Sie eine E-Mail an Frau Wagner (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Schreiben Sie, wann genau Sie am Freitag ankommen.',
            en: 'Write what exact time you will arrive on Friday.',
            ne: 'शुक्रबार ठ्याक्कै कति बजे होटल आइपुग्नुहुन्छ लेख्नुहोस्।',
          },
          {
            de: 'Fragen Sie, ob man im Hotel ein Fahrrad ausleihen kann.',
            en: 'Ask whether guests can rent a bicycle at the hotel.',
            ne: 'होटलमा साइकल भाडामा लिन पाइन्छ कि भनेर सोध्नुहोस्।',
          },
          {
            de: 'Fragen Sie nach einem Tipp für ein gutes Restaurant in der Nähe.',
            en: 'Ask for a tip for a good restaurant nearby.',
            ne: 'नजिकैको राम्रो रेस्टुरेन्टबारे सल्लाह माग्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt · alle 3 Punkte (6 Punkte)',
            en: 'Cover all 3 points clearly: exact Friday arrival time, bicycle rental question, and nearby restaurant tip.',
            ne: 'तीनवटै बुँदा स्पष्ट समेट्नुहोस्: शुक्रबार आइपुग्ने समय, साइकल भाडामा लिने प्रश्न, र नजिकको रेस्टुरेन्टको सुझाव।',
          },
          {
            criterion: 'Kommunikative Gestaltung · Sie-Form (2 Punkte)',
            en: 'Use polite "Sie" throughout ("Sehr geehrte / Liebe Frau Wagner,", capitalized "Sie/Ihnen", and "Mit freundlichen Grüßen" + full name).',
            ne: 'सुरुदेखि अन्त्यसम्म विनम्र "Sie" शैली ("Liebe Frau Wagner,", ठूलो "Sie/Ihnen", र "Mit freundlichen Grüßen" + पूरा नाम) प्रयोग गर्नुहोस्।',
          },
          {
            criterion: 'Sprache & Wortzahl (~35 Wörter · 2 Punkte)',
            en: 'Aim for 30–40 words, use polite A2 forms like "Könnten Sie mir …?", and keep modal verbs + infinitives clean.',
            ne: '३०–४० शब्दमा लेख्नुहोस्, "Könnten Sie mir …?" जस्तो विनम्र A2 ढाँचा चलाउनुहोस् र क्रियाको क्रम सफा राख्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Liebe Frau Wagner,\n\nich komme am Freitag gegen 16 Uhr in Ihrem Hotel an. Kann man bei Ihnen ein Fahrrad ausleihen? Könnten Sie mir auch ein gutes Restaurant in der Nähe empfehlen?\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Liebe Frau Wagner,', 'clue'],
            ['am Freitag gegen 16 Uhr in Ihrem Hotel an.', 'answer'],
            ['Kann man bei Ihnen ein Fahrrad ausleihen?', 'answer'],
            ['Könnten Sie mir auch ein gutes Restaurant in der Nähe empfehlen?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: '37 words (ideal 30–40 range), answers all 3 bullets smoothly, keeps polite "Sie/Ihrem/Ihnen" consistent, uses "Könnten Sie ... empfehlen?" for strong A2 polish, and closes with her full name.',
            ne: '३७ शब्द (३०–४० को उत्कृष्ट सीमाभित्र), तीनवटै बुँदा स्वाभाविक रूपमा पूरा, विनम्र "Sie/Ihrem/Ihnen" को सही प्रयोग, "Könnten Sie ... empfehlen?" र पूरा नामसहित सफा अन्त्य छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Frau Wagner,\n\nich komme am Freitag ins Hotel. Kannst du mir ein Fahrrad geben? Ich freue mich sehr.\n\nTschüss\nLakshmi',
          marks: [
            ['Hallo Frau Wagner,', 'trap'],
            ['am Freitag ins Hotel.', 'trap'],
            ['Kannst du mir', 'trap'],
            ['Tschüss', 'trap'],
          ],
          why: {
            en: 'Only 21 words (below 30), clashes "Frau Wagner" with informal "Kannst du" and "Tschüss", leaves out the exact Friday arrival time (bullet 1), completely skips the restaurant tip (bullet 3), and drops her surname.',
            ne: '२१ शब्द मात्र भयो, "Frau Wagner" सँग अनौपचारिक "Kannst du" र "Tschüss" मिसाउँदा शैली बिग्रियो, शुक्रबार आइपुग्ने घडी समय छुट्यो, रेस्टुरेन्टको प्रश्न (बुँदा ३) पूरै छुट्यो र थर लेखिएन।',
          },
        },
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SPRECHEN — 3 Teile (prepMin: 0 · T1: 4 Cards · T2: Monologue · T3: Calendar)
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
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Urlaub & Kultur“. Stellen Sie Ihrer Partnerin oder Ihrem Partner vier Fragen und antworten Sie auf ihre oder seine Fragen.',
        promptTitle: 'Vier Wortkarten: Urlaub & Kultur',
        cards: [
          {
            head: 'Karte 1 · Urlaub',
            prompt: 'Reiseziel / Jahreszeit',
            cue: 'Wohin fahren Sie gern in den Urlaub?',
          },
          {
            head: 'Karte 2 · Musik',
            prompt: 'Konzert / Lieblingsmusik',
            cue: 'Welche Musik hören Sie gern? Gehen Sie oft auf Konzerte?',
          },
          {
            head: 'Karte 3 · Kultur',
            prompt: 'Museum / Theater',
            cue: 'Gehen Sie manchmal ins Museum oder ins Theater?',
          },
          {
            head: 'Karte 4 · Reisen',
            prompt: 'Zug / Bus / Flugzeug',
            cue: 'Womit reisen Sie am liebsten und warum?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Ich fange mal mit der Karte „Urlaub“ an: Wohin fahren Sie am liebsten in den Urlaub?',
            en: 'I’ll start with the "holiday" card: Where do you like to go on holiday most?',
            ne: 'म "Urlaub" कार्डबाट सुरु गर्छु: तपाईं बिदामा घुम्न सबैभन्दा धेरै कहाँ जान मन पराउनुहुन्छ?',
          },
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Und womit reisen Sie lieber — mit dem Zug oder mit dem Flugzeug?',
            en: 'And how do you prefer to travel — by train or by plane?',
            ne: 'अनि तपाईं रेलमा यात्रा गर्न रुचाउनुहुन्छ कि जहाजमा?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Timo',
            gender: 'male',
            de: 'Hallo! Ich beginne mit der ersten Karte: Wohin fahren Sie am liebsten in den Urlaub?',
            marks: [['Wohin fahren Sie am liebsten in den Urlaub?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich fahre im Urlaub am liebsten in die Berge oder besuche schöne alte Städte, weil ich gern fotografiere. Und welche Musik hören Sie gern? Gehen Sie oft auf Konzerte?',
            marks: [
              ['am liebsten in die Berge oder besuche schöne alte Städte', 'answer'],
              ['weil ich gern fotografiere.', 'clue'],
              ['welche Musik hören Sie gern?', 'answer'],
            ],
          },
          {
            speaker: 'Timo',
            gender: 'male',
            de: 'Ich höre gern Rock und akustische Gitarrenmusik. Im Sommer gehe ich fast jeden Monat auf ein kleines Open-Air-Konzert. Gehen Sie manchmal ins Museum oder ins Theater?',
            marks: [
              ['Rock und akustische Gitarrenmusik', 'clue'],
              ['ins Museum oder ins Theater?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, sehr gern! Letztes Wochenende war ich in einer Fotoausstellung im Stadtmuseum, und das hat mir super gefallen. Und womit reisen Sie am liebsten?',
            marks: [
              ['in einer Fotoausstellung im Stadtmuseum', 'answer'],
              ['womit reisen Sie am liebsten?', 'answer'],
            ],
          },
          {
            speaker: 'Timo',
            gender: 'male',
            de: 'Ich fahre am liebsten mit dem Zug, weil ich unterwegs lesen und aus dem Fenster schauen kann.',
            marks: [['am liebsten mit dem Zug', 'clue']],
          },
        ],
        examinerWatch: {
          en: 'Turn every single-word card into a full W-question, keep "Sie" or "du" steady across all 4 cards, and answer with at least two details or a "weil"-reason instead of a 2-word fragment.',
          ne: 'हरेक कार्डको शब्दबाट पूरा W-प्रश्न बनाउनुहोस्, चारै कार्डमा "Sie" वा "du" एकरूप राख्नुहोस्, र २ शब्दमा नरोकिई कम्तीमा एक थप विवरण वा "weil" कारण जोडेर जवाफ दिनुहोस्।',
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
          'Sie bekommen eine Aufgabenkarte mit dem Thema „Mein letzter Urlaub“ und vier Punkten. Erzählen Sie etwas über sich zu allen vier Punkten. Danach stellt Ihnen die Prüferin eine Frage.',
        promptTitle: 'Thema: Wie war Ihr letzter Urlaub?',
        cards: [
          {
            head: 'Punkt 1 · Wohin?',
            prompt: 'Stadt, Berge oder Meer?',
            cue: 'In meinem letzten Urlaub bin ich nach … gefahren.',
          },
          {
            head: 'Punkt 2 · Mit wem?',
            prompt: 'Familie, Freunde oder allein?',
            cue: 'Ich war mit … unterwegs.',
          },
          {
            head: 'Punkt 3 · Was gemacht?',
            prompt: 'Sehenswürdigkeiten, Musik, Essen?',
            cue: 'Wir haben … besucht und … gegessen.',
          },
          {
            head: 'Punkt 4 · Übernachtung',
            prompt: 'Hotel, Hostel oder bei Freunden?',
            cue: 'Wir haben in einem kleinen … geschlafen.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Bitte erzählen Sie uns: Wie war Ihr letzter Urlaub?',
            en: 'Please tell us: How was your last holiday?',
            ne: 'कृपया हामीलाई सुनाउनुहोस्: तपाईंको पछिल्लो छुट्टी कस्तो रह्यो?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Und wohin möchten Sie im nächsten Jahr gern reisen?',
            en: 'Thank you! And where would you like to travel next year?',
            ne: 'धन्यवाद! अनि अर्को वर्ष तपाईं कहाँ घुम्न जान चाहनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, bitte erzählen Sie uns etwas über Ihren letzten Urlaub.',
            marks: [['Ihren letzten Urlaub', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Mein letzter Urlaub“. Im letzten Sommer bin ich vier Tage nach Salzburg gefahren. Ich war mit meiner guten Freundin Hannah aus dem Deutschkurs dort. Wir haben das alte Schloss besucht, ein kleines Konzert im Park gehört und abends in gemütlichen Cafés gegessen. Übernachtet haben wir in einem günstigen Hostel ganz in der Nähe vom Bahnhof — es war einfach, aber sehr sauber und freundlich.',
            marks: [
              ['nach Salzburg gefahren', 'answer'],
              ['mit meiner guten Freundin Hannah', 'answer'],
              ['das alte Schloss besucht, ein kleines Konzert im Park gehört', 'answer'],
              ['in einem günstigen Hostel ganz in der Nähe vom Bahnhof', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Das klingt sehr schön! Und wohin möchten Sie im nächsten Jahr gern reisen?',
            marks: [['im nächsten Jahr gern reisen', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Im nächsten Jahr möchte ich gern einmal mit dem Zug nach Wien fahren, weil ich dort die großen Kunstmuseen und die Oper sehen möchte.',
            marks: [
              ['mit dem Zug nach Wien fahren', 'answer'],
              ['weil ich dort die großen Kunstmuseen und die Oper sehen möchte', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Because the topic is your LAST holiday, examiners listen closely for clean Perfekt ("bin gefahren", "haben besucht") and Präteritum of "sein" ("war"). Hit all 4 mindmap points smoothly without pausing.',
          ne: 'विषय "अघिल्लो छुट्टी" भएकाले परीक्षकले Perfekt ("bin gefahren", "haben besucht") र "war" को सही प्रयोग ध्यान दिएर सुन्छन्। चारवटै माइन्डम्याप बुँदा नरोकिई जोडेर बोल्नुहोस्।',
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
          'Sie möchten am Sonntag mit Ihrem Partner / Ihrer Partnerin eine Fotoausstellung im Stadtmuseum besuchen und danach Kaffee trinken. Sehen Sie in Ihren Kalender und finden Sie gemeinsam einen Termin und einen Treffpunkt.',
        promptTitle: 'Ihr Kalender: Sonntag – Gemeinsam ins Stadtmuseum gehen',
        cards: [
          {
            head: '09:30 – 11:30 Uhr · Belegt',
            prompt: 'Frühstück mit Freunden',
            cue: 'Absagen: Morgens geht es leider nicht, weil …',
          },
          {
            head: '12:00 – 13:30 Uhr · Belegt',
            prompt: 'Videotelefonat mit der Familie in Kathmandu',
            cue: 'Absagen: Um 12 Uhr habe ich schon …',
          },
          {
            head: '14:00 – 17:30 Uhr · FREI',
            prompt: 'Zeit für Museum & Café',
            cue: 'Vorschlagen: Wie wäre es um 14:30 Uhr?',
          },
          {
            head: 'Ab 18:00 Uhr · Belegt',
            prompt: 'Musikprobe im Kulturzentrum',
            cue: 'Absagen: Ab 18 Uhr muss ich …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Wir wollen ja am Sonntag die Fotoausstellung sehen. Hast du gleich um 10 Uhr Zeit?',
            en: 'We want to see the photo exhibition on Sunday. Are you free right at 10 AM?',
            ne: 'हामी आइतबार फोटो प्रदर्शनी हेर्न जाने नि। तिमी बिहान १० बजे खाली छौ?',
          },
          {
            speaker: 'Partner (Timo)',
            gender: 'male',
            de: 'Super, Nachmittag passt mir auch! Wo treffen wir uns, und sollen wir die Karten vorher kaufen?',
            en: 'Great, afternoon works for me too! Where should we meet, and should we buy tickets ahead of time?',
            ne: 'दामी, दिउँसो मलाई पनि मिल्छ! कहाँ भेट्ने, अनि टिकट पहिल्यै किन्ने हो?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Timo',
            gender: 'male',
            de: 'Hallo Lakshmi! Wir wollten am Sonntag zusammen in die Fotoausstellung gehen. Hast du morgens um 10 Uhr Zeit?',
            marks: [['morgens um 10 Uhr Zeit?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um 10 Uhr geht es leider nicht, weil ich mit Freunden frühstücke. Und um 12 Uhr telefoniere ich mit meiner Familie in Kathmandu. Passt es dir am Nachmittag ab 14 Uhr?',
            marks: [
              ['um 10 Uhr geht es leider nicht', 'answer'],
              ['weil ich mit Freunden frühstücke.', 'clue'],
              ['ab 14 Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Timo',
            gender: 'male',
            de: 'Hm, um 14 Uhr bin ich noch beim Mittagessen. Wie wäre es um 14 Uhr 30 oder erst um 18 Uhr?',
            marks: [
              ['um 14 Uhr 30', 'clue'],
              ['erst um 18 Uhr', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ab 18 Uhr habe ich leider schon eine Musikprobe im Kulturzentrum. Aber 14 Uhr 30 ist perfekt! Da habe ich bis 17 Uhr 30 Zeit.',
            marks: [
              ['Ab 18 Uhr habe ich leider schon eine Musikprobe', 'answer'],
              ['14 Uhr 30 ist perfekt!', 'answer'],
            ],
          },
          {
            speaker: 'Timo',
            gender: 'male',
            de: 'Klasse! Wo treffen wir uns denn am besten — direkt vor dem Stadtmuseum?',
            marks: [['direkt vor dem Stadtmuseum?', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, genau, um 14 Uhr 30 direkt am Eingang vom Stadtmuseum! Am Sonntag ist der Eintritt ja kostenlos, also müssen wir keine Karten kaufen. Danach gehen wir ins Café nebenan. Bis Sonntag!',
            marks: [
              ['um 14 Uhr 30 direkt am Eingang vom Stadtmuseum!', 'answer'],
              ['Danach gehen wir ins Café nebenan.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never just say "Nein" to a busy slot — always decline politely with a reason ("Tut mir leid, da …") and immediately offer your free window ("Wie wäre es um 14:30 Uhr?"). Repeat the final time and meeting spot together at the end.',
          ne: 'व्यस्त समयमा केवल "Nein" नभनी विनम्र कारण दिनुहोस् ("Tut mir leid, da …") र तुरुन्तै आफ्नो खाली समय प्रस्ताव गर्नुहोस् ("Wie wäre es um 14:30 Uhr?")। अन्त्यमा पक्का भएको समय र भेट्ने ठाउँ दोहोर्‍याएर टुङ्ग्याउनुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_03
