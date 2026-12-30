// Goethe-Zertifikat A2 — Full Official-Length Examination (Übungssatz 19)
// Theme: Ehrenamt, Bibliothek & Stadtteil (Stadtbibliothek-Ausweis, Sprachcafé am Donnerstag, Kleidertausch im Bürgerhaus, Nachbarschaftshilfe-Interview, Stadtteil-Programmtext, Bibliothek-Infotafel, E-Mail an Koordinatorin, Stadtteil-Anzeigen)
// 100% original Goethe-calibrated A2 German (post-1996 Duden ß/ss): 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_19 = {
  id: 'a2-19',
  level: 'a2',
  title: 'Übungssatz 19 · Ehrenamt, Bibliothek & Stadtteil',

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
          prompt: 'Wie lange darf man normale Bücher in der Stadtbibliothek Ost ausleihen?',
          options: [
            { key: 'a', label: 'a', text: 'Zwei Wochen.' },
            { key: 'b', label: 'b', text: 'Vier Wochen.' },
            { key: 'c', label: 'c', text: 'Sechs Wochen.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Neumann (Stadtbibliothek Ost)',
                gender: 'female',
                de: 'Guten Tag, Frau Shrestha, hier spricht Frau Neumann von der Stadtbibliothek Ost in Bremen. Ihr neuer Bibliotheksausweis liegt jetzt fertig an unserer Informationstheke für Sie bereit.',
                marks: [
                  ['neuer Bibliotheksausweis liegt jetzt fertig', 'clue'],
                ],
              },
              {
                speaker: 'Frau Neumann (Stadtbibliothek Ost)',
                gender: 'female',
                de: 'Ein normaler Jahresausweis für Erwachsene kostet bei uns 20 Euro, und für Kinder unter 18 Jahren ist der Ausweis kostenlos. Da Sie mir aber Ihre Bescheinigung vom Deutschkurs gezeigt haben, bezahlen Sie für das ganze Jahr nur 10 Euro. Bringen Sie bei der Abholung bitte noch Ihren Ausweis mit – bis bald!',
                marks: [
                  ['normaler Jahresausweis für Erwachsene kostet bei uns 20 Euro', 'trap'],
                  ['für Kinder unter 18 Jahren ist der Ausweis kostenlos', 'trap'],
                  ['bezahlen Sie für das ganze Jahr nur 10 Euro', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Wie viel bezahlt Frau Shrestha pro Jahr für ihren Bibliotheksausweis?',
                options: [
                  { key: 'a', label: 'a', text: '20 Euro.' },
                  { key: 'b', label: 'b', text: '10 Euro.' },
                  { key: 'c', label: 'c', text: 'Gar nichts.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Dreifach-Tarif-Falle (Normalpreis vs. Ermäßigung)',
                  en: 'Three-tier library fee trap',
                  ne: 'तीनवटा लाइब्रेरी शुल्कबीचको छुट जाल',
                },
                evidence: 'Da Sie mir aber Ihre Bescheinigung vom Deutschkurs gezeigt haben, bezahlen Sie für das ganze Jahr nur 10 Euro.',
                explain: {
                  en: 'The standard adult card is 20 euros and children under 18 get it for free. With her German course certificate, Lakshmi pays the reduced yearly rate of 10 euros (b).',
                  ne: 'वयस्कको सामान्य कार्ड २० युरो पर्छ र १८ वर्षमुनिका बालबालिकालाई निःशुल्क छ। जर्मन कोर्सको प्रमाणपत्र देखाएकाले लक्ष्मीले वर्षको १० युरो मात्र तिर्नुपर्छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Frau Kowalski (Bürgerhaus Ostertor)',
                gender: 'female',
                de: 'Hallo liebe Gäste vom Sprachcafé, hier ist Frau Kowalski vom Bürgerhaus Ostertor mit einer kurzen Nachricht für diesen Donnerstag.',
                marks: [
                  ['Nachricht für diesen Donnerstag', 'clue'],
                ],
              },
              {
                speaker: 'Frau Kowalski (Bürgerhaus Ostertor)',
                gender: 'female',
                de: 'Normalerweise treffen wir uns ja im kleinen Gartenzimmer im Erdgeschoss, aber dort werden heute und morgen neue Fenster eingebaut. Die Lehrküche ist am Donnerstag leider schon von der Kochgruppe belegt. Deshalb findet unser Sprachcafé diesmal um 17 Uhr im großen Saal im ersten Stock statt. Tee und Gebäck stehen schon bereit!',
                marks: [
                  ['im kleinen Gartenzimmer im Erdgeschoss, aber dort werden heute und morgen neue Fenster eingebaut', 'trap'],
                  ['Die Lehrküche ist am Donnerstag leider schon von der Kochgruppe belegt.', 'trap'],
                  ['findet unser Sprachcafé diesmal um 17 Uhr im großen Saal im ersten Stock statt.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wo findet das Sprachcafé an diesem Donnerstag statt?',
                options: [
                  { key: 'a', label: 'a', text: 'Im kleinen Gartenzimmer.' },
                  { key: 'b', label: 'b', text: 'In der Lehrküche.' },
                  { key: 'c', label: 'c', text: 'Im großen Saal im ersten Stock.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Raumwechsel-Falle (Renovierung & Belegung)',
                  en: 'Room-change & booked-room trap',
                  ne: 'कोठा बदलिएको र अर्को समूहले लिएको जाल',
                },
                evidence: 'Deshalb findet unser Sprachcafé diesmal um 17 Uhr im großen Saal im ersten Stock statt.',
                explain: {
                  en: 'The usual garden room is getting new windows and the kitchen is booked by the cooking group. So this Thursday the Sprachcafé moves to the large hall on the first floor (c).',
                  ne: 'सधैँको बगैँचा कोठामा नयाँ झ्याल हालिँदै छ र भान्छा कोठा पकाउने समूहले लिएको छ। त्यसैले यो बिहीबार स्प्राखक्याफे पहिलो तलाको ठूलो हलमा हुन्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Radiomoderator (Radio Weser)',
                gender: 'male',
                de: 'Guten Morgen bei Radio Weser! Am kommenden Samstag lädt das Bürgerhaus Ostertor wieder zum großen kostenlosen Kleidertausch für den ganzen Stadtteil ein.',
                marks: [
                  ['kostenlosen Kleidertausch', 'clue'],
                ],
              },
              {
                speaker: 'Radiomoderator (Radio Weser)',
                gender: 'male',
                de: 'Bitte merken Sie sich die genauen Zeiten: Zwischen 10 Uhr und 11 Uhr nehmen die freiwilligen Helferinnen und Helfer erst einmal Ihre sauberen Jacken, Pullover und Hemden an und sortieren alles nach Größen. Ab 11 Uhr öffnen dann die Türen für alle, und Sie dürfen bis 15 Uhr kostenlos stöbern und neue Lieblingsstücke aussuchen!',
                marks: [
                  ['Zwischen 10 Uhr und 11 Uhr nehmen die freiwilligen Helferinnen und Helfer erst einmal Ihre sauberen Jacken, Pullover und Hemden an', 'trap'],
                  ['Ab 11 Uhr öffnen dann die Türen für alle, und Sie dürfen bis 15 Uhr kostenlos stöbern und neue Lieblingsstücke aussuchen!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Ab wann können die Besucher beim Kleidertausch neue Kleidung aussuchen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ab 11 Uhr.' },
                  { key: 'b', label: 'b', text: 'Ab 10 Uhr.' },
                  { key: 'c', label: 'c', text: 'Ab 15 Uhr.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgabezeit-vs.-Startzeit-Falle (10 Uhr vs. 11 Uhr)',
                  en: 'Drop-off time vs. browsing-start trap',
                  ne: 'लुगा बुझाउने समय र छान्ने सुरु समय फरक हुने जाल',
                },
                evidence: 'Ab 11 Uhr öffnen dann die Türen für alle, und Sie dürfen bis 15 Uhr kostenlos stöbern und neue Lieblingsstücke aussuchen!',
                explain: {
                  en: 'From 10:00 to 11:00 volunteers only collect and sort donated clothes, and 15:00 is closing time. Visitors can browse and pick clothes starting at 11:00 (a).',
                  ne: '१० देखि ११ बजेसम्म स्वयंसेवकहरूले लुगा जम्मा गरेर मिलाउँछन् र १५ बजे कार्यक्रम सकिन्छ। ११ बजेदेखि मात्र आगन्तुकले कपडा छान्न पाउँछन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Durchsage Stadtbibliothek Ost',
                gender: 'male',
                de: 'Liebe Besucherinnen und Besucher der Stadtbibliothek Ost, bitte achten Sie auf eine wichtige Änderung unserer heutigen Öffnungszeiten.',
                marks: [
                  ['Änderung unserer heutigen Öffnungszeiten', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage Stadtbibliothek Ost',
                gender: 'male',
                de: 'Normalerweise sind wir donnerstags bis 20 Uhr für Sie da. Heute Abend beginnt um 19 Uhr 30 eine Autorenlesung im Erdgeschoss. Deshalb schließt unsere bediente Informationstheke heute schon um 18 Uhr 30. Danach können Sie Ihre ausgeliehenen Bücher natürlich jederzeit in unsere Rückgabebox direkt vor dem Haupteingang werfen.',
                marks: [
                  ['Normalerweise sind wir donnerstags bis 20 Uhr für Sie da.', 'trap'],
                  ['beginnt um 19 Uhr 30 eine Autorenlesung', 'trap'],
                  ['schließt unsere bediente Informationstheke heute schon um 18 Uhr 30.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Bis wann ist heute die Informationstheke in der Stadtbibliothek Ost geöffnet?',
                options: [
                  { key: 'a', label: 'a', text: 'Bis 20 Uhr.' },
                  { key: 'b', label: 'b', text: 'Bis 19 Uhr 30.' },
                  { key: 'c', label: 'c', text: 'Bis 18 Uhr 30.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Dreifach-Uhrzeit-Falle (Normalzeit, Lesung, Thekenschluss)',
                  en: 'Three-clock-time closing trap',
                  ne: 'तीनवटा समय (सामान्य, कार्यक्रम, काउन्टर बन्द) को जाल',
                },
                evidence: 'Deshalb schließt unsere bediente Informationstheke heute schon um 18 Uhr 30.',
                explain: {
                  en: '20:00 is the usual Thursday closing time and 19:30 is when the author reading starts. Because of the event, the staffed information desk closes early today at 18:30 (c).',
                  ne: '२० बजे सामान्य बिहीबार बन्द हुने समय हो र १९:३० मा लेखकको वाचन सुरु हुन्छ। त्यही कार्यक्रमले गर्दा आज सूचना काउन्टर १८:३० मै बन्द हुन्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Herr Bergmann (Nachbarschaftshilfe Ostertor)',
                gender: 'male',
                de: 'Guten Tag, Samir, hier spricht Herr Bergmann von der Nachbarschaftshilfe Hand in Hand. Schön, dass du bei unserem Infoabend für neue Freiwillige dabei sein möchtest!',
                marks: [
                  ['Infoabend für neue Freiwillige', 'clue'],
                ],
              },
              {
                speaker: 'Herr Bergmann (Nachbarschaftshilfe Ostertor)',
                gender: 'male',
                de: 'Auf dem alten Plakat im Schaufenster steht noch Mittwoch um 17 Uhr, und letzten Monat haben wir uns am Montag getroffen. Weil aber viele Berufstätige erst später Feierabend haben, treffen wir uns diese Woche am Dienstag um 18 Uhr im Bürgerhaus. Ruf gern kurz zurück, falls das nicht passt!',
                marks: [
                  ['Auf dem alten Plakat im Schaufenster steht noch Mittwoch um 17 Uhr', 'trap'],
                  ['letzten Monat haben wir uns am Montag getroffen', 'trap'],
                  ['treffen wir uns diese Woche am Dienstag um 18 Uhr im Bürgerhaus.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Wann findet der Infoabend für neue Freiwillige diese Woche statt?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Dienstag um 18 Uhr.' },
                  { key: 'b', label: 'b', text: 'Am Mittwoch um 17 Uhr.' },
                  { key: 'c', label: 'c', text: 'Am Montag um 18 Uhr.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Altes-Plakat-vs.-Neuer-Termin-Falle',
                  en: 'Outdated poster vs. rescheduled meeting trap',
                  ne: 'पुरानो पोस्टर र सरेको नयाँ मितिको जाल',
                },
                evidence: 'Weil aber viele Berufstätige erst später Feierabend haben, treffen wir uns diese Woche am Dienstag um 18 Uhr im Bürgerhaus.',
                explain: {
                  en: 'Wednesday at 17:00 was on an outdated poster and Monday was last month. This week the volunteer info evening takes place on Tuesday at 18:00 (a).',
                  ne: 'बुधबार १७ बजे पुरानो पोस्टरको समय हो र सोमबार अघिल्लो महिना थियो। यो हप्ताको जानकारी साँझ मङ्गलबार १८ बजे हुन्छ (a)।',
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
          'Sie hören ein Gespräch zwischen Samir und Lakshmi. Sie hören den Text einmal. Welche Aufgabe übernehmen die Freundinnen und Freunde an diesem Wochenende im Stadtteil? Wählen Sie für die Aufgaben 6 bis 10 die passende Aufgabe: a bis g. Eine Aufgabe passt nicht. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Samir',
          options: [
            { key: 'a', label: 'a', text: 'Bücher für den kostenlosen Büchertisch sortieren' },
            { key: 'b', label: 'b', text: 'Kaffee und Kuchen im Sprachcafé ausschenken' },
            { key: 'c', label: 'c', text: 'Beim Kleidertausch die Tische aufbauen' },
            { key: 'd', label: 'd', text: 'Älteren Nachbarn beim Einkaufen helfen' },
            { key: 'e', label: 'e', text: 'Kindern in der Stadtbibliothek Geschichten vorlesen' },
            { key: 'f', label: 'f', text: 'Plakate für das Stadtteilfest aufhängen' },
            { key: 'g', label: 'g', text: 'Im Reparatur-Treff alte Fahrräder flicken' },
          ],
          answer: 'f',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Samir',
                gender: 'male',
                de: 'Hi Lakshmi! Ich bin gerade in der ganzen Mozartstraße unterwegs und hänge bunte Plakate für unser Stadtteilfest in den Bäckereien und Cafés auf. Hilfst du am Wochenende auch wieder im Bürgerhaus mit?',
                marks: [
                  ['hänge bunte Plakate für unser Stadtteilfest in den Bäckereien und Cafés auf.', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Klar, Samir! Es macht mir total Spaß, die Leute in unserem Viertel besser kennenzulernen.',
                marks: [
                  ['Leute in unserem Viertel besser kennenzulernen', 'clue'],
                ],
              },
              {
                speaker: 'Samir',
                gender: 'male',
                de: 'Schenkst du diesmal wieder Kaffee und Kuchen im Sprachcafé aus? Das hast du letzten Monat so toll gemacht!',
                marks: [
                  ['Kaffee und Kuchen im Sprachcafé aus?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Danke, aber diesmal mache ich etwas anderes! Frau Kowalski braucht kräftige Hände für den großen Kleidertausch – ich baue am Wochenende zusammen mit zwei Nachbarn die langen Tische auf.',
                marks: [
                  ['diesmal mache ich etwas anderes', 'trap'],
                  ['für den großen Kleidertausch – ich baue am Wochenende zusammen mit zwei Nachbarn die langen Tische auf.', 'answer'],
                ],
              },
              {
                speaker: 'Samir',
                gender: 'male',
                de: 'Super, da seid ihr bestimmt schnell fertig! Und was übernimmt Derya aus unserem Deutschkurs? Liest sie wieder Kindern in der Stadtbibliothek vor?',
                marks: [
                  ['Derya', 'clue'],
                  ['Liest sie wieder Kindern in der Stadtbibliothek vor?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, Derya hat diese Woche ein bisschen Halsschmerzen und soll ihre Stimme schonen. Sie sitzt deshalb ruhig im Saal und sortiert die vielen gespendeten Bücher für unseren kostenlosen Büchertisch.',
                marks: [
                  ['hat diese Woche ein bisschen Halsschmerzen', 'trap'],
                  ['sortiert die vielen gespendeten Bücher für unseren kostenlosen Büchertisch.', 'answer'],
                ],
              },
              {
                speaker: 'Samir',
                gender: 'male',
                de: 'Gute Idee, da muss sie nicht so viel sprechen! Und Jonas hilft bestimmt wie immer älteren Nachbarn beim Einkaufen, oder?',
                marks: [
                  ['Jonas', 'clue'],
                  ['älteren Nachbarn beim Einkaufen, oder?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das macht Jonas schon immer am Montagmorgen für Frau Lindner. An diesem Wochenende hat er sein Werkzeug eingepackt und flickt im Reparatur-Treff alte Fahrräder für die Nachbarschaft.',
                marks: [
                  ['schon immer am Montagmorgen', 'trap'],
                  ['flickt im Reparatur-Treff alte Fahrräder für die Nachbarschaft.', 'answer'],
                ],
              },
              {
                speaker: 'Samir',
                gender: 'male',
                de: 'Stark! Dann bringe ich mein Fahrrad auch mal vorbei. Wer liest denn jetzt eigentlich den Kindern in der Bibliothek vor, wenn Derya Halsschmerzen hat?',
                marks: [
                  ['Wer liest denn jetzt eigentlich den Kindern in der Bibliothek vor', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das übernimmt Klara sehr gern – sie liebt Kinderbücher und liest am Samstag den Kleinen spannende Geschichten in der Stadtbibliothek vor! Und mein früherer Platz im Sprachcafé ist auch besetzt: Yusuf bringt zwei große Kannen mit und schenkt dort Kaffee und Kuchen aus.',
                marks: [
                  ['Klara', 'clue'],
                  ['liest am Samstag den Kleinen spannende Geschichten in der Stadtbibliothek vor!', 'answer'],
                  ['Yusuf', 'clue'],
                  ['schenkt dort Kaffee und Kuchen aus.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Lakshmi',
                options: [
                  { key: 'a', label: 'a', text: 'Bücher für den kostenlosen Büchertisch sortieren' },
                  { key: 'b', label: 'b', text: 'Kaffee und Kuchen im Sprachcafé ausschenken' },
                  { key: 'c', label: 'c', text: 'Beim Kleidertausch die Tische aufbauen' },
                  { key: 'd', label: 'd', text: 'Älteren Nachbarn beim Einkaufen helfen' },
                  { key: 'e', label: 'e', text: 'Kindern in der Stadtbibliothek Geschichten vorlesen' },
                  { key: 'f', label: 'f', text: 'Plakate für das Stadtteilfest aufhängen' },
                  { key: 'g', label: 'g', text: 'Im Reparatur-Treff alte Fahrräder flicken' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Letzter-Monat-vs.-Diesmal-Falle',
                  en: 'Last month vs. this weekend role change',
                  ne: 'अघिल्लो महिना र यस पटकको काम फरक हुने जाल',
                },
                evidence: 'Frau Kowalski braucht kräftige Hände für den großen Kleidertausch – ich baue am Wochenende zusammen mit zwei Nachbarn die langen Tische auf.',
                explain: {
                  en: 'Samir guesses serving coffee and cake (b), which Lakshmi did last month. This weekend she is setting up tables for the clothing swap (c).',
                  ne: 'समिरले स्प्राखक्याफेमा कफी र केक (b) होला भन्छन्, तर लक्ष्मीले त्यो अघिल्लो महिना गरेकी थिइन्। यस पटक उनी कपडा साट्ने कार्यक्रमका टेबुल मिलाउँछिन् (c)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Derya',
                options: [
                  { key: 'a', label: 'a', text: 'Bücher für den kostenlosen Büchertisch sortieren' },
                  { key: 'b', label: 'b', text: 'Kaffee und Kuchen im Sprachcafé ausschenken' },
                  { key: 'c', label: 'c', text: 'Beim Kleidertausch die Tische aufbauen' },
                  { key: 'd', label: 'd', text: 'Älteren Nachbarn beim Einkaufen helfen' },
                  { key: 'e', label: 'e', text: 'Kindern in der Stadtbibliothek Geschichten vorlesen' },
                  { key: 'f', label: 'f', text: 'Plakate für das Stadtteilfest aufhängen' },
                  { key: 'g', label: 'g', text: 'Im Reparatur-Treff alte Fahrräder flicken' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Krankheits-Tausch-Falle (Stimme schonen)',
                  en: 'Sore-throat task switch trap',
                  ne: 'घाँटी दुखेका कारण काम साटिएको जाल',
                },
                evidence: 'Sie sitzt deshalb ruhig im Saal und sortiert die vielen gespendeten Bücher für unseren kostenlosen Büchertisch.',
                explain: {
                  en: 'Derya has a sore throat so she is not reading aloud to children (e). Instead, she is quietly sorting donated books for the free book table (a).',
                  ne: 'देर्याको घाँटी दुखेको हुनाले उनी बच्चाहरूलाई कथा सुनाउँदिनन् (e)। बरु शान्तसँग निःशुल्क किताब टेबुलका लागि किताबहरू मिलाउँछिन् (a)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Jonas',
                options: [
                  { key: 'a', label: 'a', text: 'Bücher für den kostenlosen Büchertisch sortieren' },
                  { key: 'b', label: 'b', text: 'Kaffee und Kuchen im Sprachcafé ausschenken' },
                  { key: 'c', label: 'c', text: 'Beim Kleidertausch die Tische aufbauen' },
                  { key: 'd', label: 'd', text: 'Älteren Nachbarn beim Einkaufen helfen' },
                  { key: 'e', label: 'e', text: 'Kindern in der Stadtbibliothek Geschichten vorlesen' },
                  { key: 'f', label: 'f', text: 'Plakate für das Stadtteilfest aufhängen' },
                  { key: 'g', label: 'g', text: 'Im Reparatur-Treff alte Fahrräder flicken' },
                ],
                answer: 'g',
                trapTag: {
                  de: 'Montags-Routine vs. Wochenend-Aufgabe',
                  en: 'Monday routine vs. weekend job trap',
                  ne: 'सोमबारको नियमित काम र शनिबार-आइतबारको काम फरक हुने जाल',
                },
                evidence: 'An diesem Wochenende hat er sein Werkzeug eingepackt und flickt im Reparatur-Treff alte Fahrräder für die Nachbarschaft.',
                explain: {
                  en: 'Jonas helps Frau Lindner with shopping on Monday mornings (d), not this weekend. This weekend he is fixing old bikes at the repair meet-up (g).',
                  ne: 'योनासले किनमेलमा सघाउने काम त सोमबार बिहान गर्छन् (d)। यो शनिबार-आइतबार उनी मर्मत भेटघाटमा पुराना साइकल बनाउँदै छन् (g)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Klara',
                options: [
                  { key: 'a', label: 'a', text: 'Bücher für den kostenlosen Büchertisch sortieren' },
                  { key: 'b', label: 'b', text: 'Kaffee und Kuchen im Sprachcafé ausschenken' },
                  { key: 'c', label: 'c', text: 'Beim Kleidertausch die Tische aufbauen' },
                  { key: 'd', label: 'd', text: 'Älteren Nachbarn beim Einkaufen helfen' },
                  { key: 'e', label: 'e', text: 'Kindern in der Stadtbibliothek Geschichten vorlesen' },
                  { key: 'f', label: 'f', text: 'Plakate für das Stadtteilfest aufhängen' },
                  { key: 'g', label: 'g', text: 'Im Reparatur-Treff alte Fahrräder flicken' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Vertretungs-Zuordnung (Klara übernimmt für Derya)',
                  en: 'Substitute volunteer assignment',
                  ne: 'अर्काको सट्टामा काम लिने मिलान',
                },
                evidence: 'Das übernimmt Klara sehr gern – sie liebt Kinderbücher und liest am Samstag den Kleinen spannende Geschichten in der Stadtbibliothek vor!',
                explain: {
                  en: 'Klara steps in for Derya and reads exciting stories to children at the city library on Saturday (e).',
                  ne: 'क्लाराले देर्याको सट्टामा शनिबार सिटी लाइब्रेरीमा साना बालबालिकालाई रमाइला कथा पढेर सुनाउँछिन् (e)।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Yusuf',
                options: [
                  { key: 'a', label: 'a', text: 'Bücher für den kostenlosen Büchertisch sortieren' },
                  { key: 'b', label: 'b', text: 'Kaffee und Kuchen im Sprachcafé ausschenken' },
                  { key: 'c', label: 'c', text: 'Beim Kleidertausch die Tische aufbauen' },
                  { key: 'd', label: 'd', text: 'Älteren Nachbarn beim Einkaufen helfen' },
                  { key: 'e', label: 'e', text: 'Kindern in der Stadtbibliothek Geschichten vorlesen' },
                  { key: 'f', label: 'f', text: 'Plakate für das Stadtteilfest aufhängen' },
                  { key: 'g', label: 'g', text: 'Im Reparatur-Treff alte Fahrräder flicken' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Schluss-Info im letzten Satz',
                  en: 'Final-sentence role assignment',
                  ne: 'अन्तिम वाक्यमा आउने कामको जानकारी',
                },
                evidence: 'Und mein früherer Platz im Sprachcafé ist auch besetzt: Yusuf bringt zwei große Kannen mit und schenkt dort Kaffee und Kuchen aus.',
                explain: {
                  en: 'In the final sentence, Lakshmi says Yusuf is taking her previous spot in the Sprachcafé, serving coffee and cake (b).',
                  ne: 'अन्तिम वाक्यमा लक्ष्मीले युसुफ स्प्राखक्याफेमा कफी र केक बाँड्ने काम गर्दै छन् भनी बताउँछिन् (b)।',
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
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Guten Tag, Frau Neumann! Ich habe hier mein Kochbuch und zwei Übungsbücher für die Deutschprüfung. Kann ich alle drei Bücher noch einmal um vier Wochen verlängern?',
                marks: [
                  ['alle drei Bücher noch einmal um vier Wochen verlängern?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Neumann (Bibliothekarin)',
                gender: 'female',
                de: 'Moment, ich schaue kurz in Ihr Leserkonto. Also für das Kochbuch gibt es leider schon eine Vormerkung von einer anderen Leserin – das müssen Sie bitte bis Freitag abgeben.',
                marks: [
                  ['für das Kochbuch gibt es leider schon eine Vormerkung', 'trap'],
                  ['bis Freitag abgeben.', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Kein Problem, das Kochbuch gebe ich sofort zurück! Aber die beiden Deutschbücher brauche ich wirklich noch für meine Prüfung.',
                marks: [
                  ['die beiden Deutschbücher brauche ich wirklich noch', 'clue'],
                ],
              },
              {
                speaker: 'Frau Neumann (Bibliothekarin)',
                gender: 'female',
                de: 'Gute Nachrichten: Ihre beiden Deutschbücher sind nicht vorgemerkt! Bei Prüfungsbüchern können wir allerdings keine vollen vier Wochen geben, sondern genau zwei Wochen. Ich verlängere sie jetzt für Sie um zwei Wochen!',
                marks: [
                  ['keine vollen vier Wochen geben', 'trap'],
                  ['Ich verlängere sie jetzt für Sie um zwei Wochen!', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Zwei Wochen reichen mir völlig aus! Vielen Dank, Frau Neumann!',
                marks: [
                  ['Zwei Wochen reichen mir völlig aus!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wie lange darf Lakshmi ihre beiden Deutschbücher noch behalten?',
                options: [
                  { key: 'a', label: 'a', text: 'Noch vier Wochen.' },
                  { key: 'b', label: 'b', text: 'Noch zwei Wochen.' },
                  { key: 'c', label: 'c', text: 'Nur noch bis Freitag.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Buch- & Frist-Verwechslung (Kochbuch vs. Prüfungsbücher)',
                  en: 'Cookbook vs. exam-book loan period trap',
                  ne: 'पाककला किताब र परीक्षा किताबको अवधि फरक हुने जाल',
                },
                evidence: 'Ich verlängere sie jetzt für Sie um zwei Wochen!',
                explain: {
                  en: 'The cookbook is due Friday and exam books cannot be extended by four weeks. Frau Neumann renews both German books for two weeks (b).',
                  ne: 'खाना पकाउने किताब शुक्रबार नै फिर्ता गर्नुपर्छ र परीक्षा किताबमा चार हप्ता मिल्दैन। फ्राउ नोइमानले दुवै जर्मन किताब दुई हप्ताका लागि थपिदिन्छिन् (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Samir',
                gender: 'male',
                de: 'Hallo! Ich bin heute zum ersten Mal hier im Sprachcafé. Muss ich eigentlich mein Grammatikheft aus dem Deutschkurs herausholen? Schreiben wir hier Grammatikübungen?',
                marks: [
                  ['Schreiben wir hier Grammatikübungen?', 'trap'],
                ],
              },
              {
                speaker: 'Anika (Sprachcafé-Leiterin)',
                gender: 'female',
                de: 'Herzlich willkommen, Samir! Nein, pack dein Heft ruhig wieder ein – Grammatikübungen gehören in die Sprachschule, nicht zu uns.',
                marks: [
                  ['Grammatikübungen gehören in die Sprachschule, nicht zu uns.', 'trap'],
                ],
              },
              {
                speaker: 'Samir',
                gender: 'male',
                de: 'Aha, super! Und schaut ihr heute Abend vielleicht wieder einen deutschen Film zusammen? Davon hat mir ein Nachbar erzählt.',
                marks: [
                  ['einen deutschen Film zusammen?', 'trap'],
                ],
              },
              {
                speaker: 'Anika (Sprachcafé-Leiterin)',
                gender: 'female',
                de: 'Unser Filmabend ist immer nur am letzten Freitag im Monat. Heute am Donnerstag spielen wir lustige Sprachspiele mit Fragekarten und unterhalten uns in kleinen Gruppen über den Alltag in Bremen.',
                marks: [
                  ['Filmabend ist immer nur am letzten Freitag im Monat.', 'trap'],
                  ['spielen wir lustige Sprachspiele mit Fragekarten und unterhalten uns in kleinen Gruppen über den Alltag in Bremen.', 'answer'],
                ],
              },
              {
                speaker: 'Samir',
                gender: 'male',
                de: 'Das klingt total entspannt! Dann hole ich mir schnell einen Tee und setze mich an den Tisch.',
                marks: [
                  ['Das klingt total entspannt!', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was machen die Teilnehmenden heute im Sprachcafé?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie spielen Sprachspiele und unterhalten sich in kleinen Gruppen.' },
                  { key: 'b', label: 'b', text: 'Sie machen zusammen schwere Grammatikübungen.' },
                  { key: 'c', label: 'c', text: 'Sie schauen einen deutschen Film an.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Aktivitäten-Ausschluss (Heft, Film vs. Sprachspiele)',
                  en: 'Excluded activities trap (grammar & movie night)',
                  ne: 'नहुने गतिविधि (व्याकरण र फिल्म) काटिने जाल',
                },
                evidence: 'Heute am Donnerstag spielen wir lustige Sprachspiele mit Fragekarten und unterhalten uns in kleinen Gruppen über den Alltag in Bremen.',
                explain: {
                  en: 'Anika rules out grammar exercises (for language school) and movie night (last Friday of the month). Today they play speaking card games and chat in small groups (a).',
                  ne: 'अनिकाका अनुसार व्याकरण अभ्यास भाषा स्कुलमा हुन्छ र फिल्म साँझ महिनाको अन्तिम शुक्रबार मात्र हुन्छ। आज उनीहरू प्रश्न-कार्ड खेल खेल्दै सानो समूहमा गफ गर्छन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Timo (Helfer)',
                gender: 'male',
                de: 'Hallo Derya! Schön, dass du zwei schöne Blusen zum Kleidertausch mitgebracht hast. Hast du selbst schon etwas Warmes für den Winter gefunden?',
                marks: [
                  ['etwas Warmes für den Winter gefunden?', 'clue'],
                ],
              },
              {
                speaker: 'Derya',
                gender: 'female',
                de: 'Ich schaue gerade! Dieser dunkelgrüne Wintermantel gefällt mir von der Farbe her super, aber schau mal – die Ärmel sind mir leider viel zu kurz.',
                marks: [
                  ['dunkelgrüne Wintermantel', 'trap'],
                  ['Ärmel sind mir leider viel zu kurz.', 'trap'],
                ],
              },
              {
                speaker: 'Timo (Helfer)',
                gender: 'male',
                de: 'Ja, schade, der ist wirklich zu klein. Dort am Rand stehen noch ein Paar schwarze Winterstiefel, möchtest du die probieren?',
                marks: [
                  ['schwarze Winterstiefel', 'trap'],
                ],
              },
              {
                speaker: 'Derya',
                gender: 'female',
                de: 'Die habe ich schon gesehen, aber das ist Größe 41 – die sind mir zwei Nummern zu groß! Dafür habe ich ganz hinten diesen weichen grauen Wollpullover entdeckt. Der passt perfekt, den nehme ich mit!',
                marks: [
                  ['zwei Nummern zu groß', 'trap'],
                  ['diesen weichen grauen Wollpullover entdeckt. Der passt perfekt, den nehme ich mit!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welches Kleidungsstück nimmt Derya vom Kleidertausch mit nach Hause?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen dunkelgrünen Wintermantel.' },
                  { key: 'b', label: 'b', text: 'Schwarze Winterstiefel.' },
                  { key: 'c', label: 'c', text: 'Einen grauen Wollpullover.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Passform-Ausschluss (zu kurz / zu groß / passt perfekt)',
                  en: 'Size-rejection elimination trap',
                  ne: 'नाप नमिलेका लुगा काटिने जाल',
                },
                evidence: 'Dafür habe ich ganz hinten diesen weichen grauen Wollpullover entdeckt. Der passt perfekt, den nehme ich mit!',
                explain: {
                  en: 'The green coat has sleeves that are too short and the black boots are two sizes too big. The soft gray wool sweater fits perfectly, so she takes it (c).',
                  ne: 'हरियो कोटको बाहुला छोटो छ र कालो बुट दुई नम्बर ठूलो छ। खरानी रङको ऊनी स्वेटर ठीक मिलेकाले उनी त्यही लिएर जान्छिन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Guten Morgen, Frau Lindner! Ich fahre gleich mit dem Fahrrad ins Viertel. Soll ich Ihnen etwas vom Bäcker oder aus dem Supermarkt mitbringen?',
                marks: [
                  ['vom Bäcker oder aus dem Supermarkt mitbringen?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Lindner',
                gender: 'female',
                de: 'Ach Jonas, das ist so lieb von Ihnen! Aber frisches Brot habe ich gestern noch genug gekauft, und meine Tochter hat mir heute früh schon zwei Liter Milch vorbeigebracht.',
                marks: [
                  ['frisches Brot habe ich gestern noch genug gekauft', 'trap'],
                  ['zwei Liter Milch vorbeigebracht.', 'trap'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Oh, prima, dann sind Sie mit Lebensmitteln gut versorgt! Gibt es denn sonst noch eine kleine Erledigung, die ich für Sie machen kann?',
                marks: [
                  ['sonst noch eine kleine Erledigung', 'clue'],
                ],
              },
              {
                speaker: 'Frau Lindner',
                gender: 'female',
                de: 'Ja, tatsächlich! Mein Knie tut heute beim Treppensteigen sehr weh. Könnten Sie bitte meine Augentropfen in der Apotheke an der Ecke abholen? Hier ist mein Rezept.',
                marks: [
                  ['Könnten Sie bitte meine Augentropfen in der Apotheke an der Ecke abholen?', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Natürlich, sehr gern! Ich bin in zwanzig Minuten wieder zurück bei Ihnen.',
                marks: [
                  ['Natürlich, sehr gern!', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Was soll Jonas heute für Frau Lindner abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Frisches Brot vom Bäcker.' },
                  { key: 'b', label: 'b', text: 'Augentropfen aus der Apotheke.' },
                  { key: 'c', label: 'c', text: 'Zwei Liter Milch aus dem Supermarkt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Schon-vorhanden-Falle (Brot & Milch schon da)',
                  en: 'Already-stocked items trap',
                  ne: 'पहिले नै घरमा भएका सामान (पाउरोटी र दूध) को जाल',
                },
                evidence: 'Könnten Sie bitte meine Augentropfen in der Apotheke an der Ecke abholen?',
                explain: {
                  en: 'She already bought bread yesterday and her daughter brought milk this morning. She asks Jonas to pick up her eye drops at the corner pharmacy (b).',
                  ne: 'उनले हिजै पाउरोटी किनेकी थिइन् र छोरीले बिहान दूध ल्याइदिइन्। उनले योनासलाई कुनाको फार्मेसीबाट आँखाको थोपा (Augentropfen) ल्याइदिन भन्छिन् (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Herr Seidel',
                gender: 'male',
                de: 'Guten Tag, Frau Kowalski! Ich habe gesehen, dass hinter dem Bürgerhaus ein neuer Stadtteilgarten angelegt wird. Kann ich da ehrenamtlich mithelfen? Treffen Sie sich am Montagabend?',
                marks: [
                  ['am Montagabend?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Kowalski',
                gender: 'female',
                de: 'Sehr gern, Herr Seidel, neue Helfer sind immer willkommen! Am Montagabend ist der Garten allerdings für die Jugendgruppe reserviert.',
                marks: [
                  ['Am Montagabend ist der Garten allerdings für die Jugendgruppe reserviert.', 'trap'],
                ],
              },
              {
                speaker: 'Herr Seidel',
                gender: 'male',
                de: 'Alles klar! Und am Mittwochnachmittag? Da habe ich meistens schon um 14 Uhr Feierabend.',
                marks: [
                  ['am Mittwochnachmittag?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Kowalski',
                gender: 'female',
                de: 'Mittwochs ist der Garten leider geschlossen, weil dann der Hausmeister Rasen mäht. Unsere offene Nachbarschaftsgruppe trifft sich jeden Samstagvormittag ab 9 Uhr 30 – Werkzeug und Gießkannen haben wir genug da!',
                marks: [
                  ['Mittwochs ist der Garten leider geschlossen', 'trap'],
                  ['Unsere offene Nachbarschaftsgruppe trifft sich jeden Samstagvormittag ab 9 Uhr 30', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wann trifft sich die offene Nachbarschaftsgruppe im Stadtteilgarten?',
                options: [
                  { key: 'a', label: 'a', text: 'Jeden Samstagvormittag.' },
                  { key: 'b', label: 'b', text: 'Jeden Montagabend.' },
                  { key: 'c', label: 'c', text: 'Jeden Mittwochnachmittag.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Wochentag-Ausschluss-Falle (Mo Jugend / Mi geschlossen)',
                  en: 'Weekday-elimination schedule trap',
                  ne: 'गलत बार (सोमबार युवा समूह / बुधबार बन्द) काटिने जाल',
                },
                evidence: 'Unsere offene Nachbarschaftsgruppe trifft sich jeden Samstagvormittag ab 9 Uhr 30',
                explain: {
                  en: 'Monday evening is reserved for the youth group and Wednesday is closed for mowing. The open neighborhood garden group meets every Saturday morning starting at 9:30 (a).',
                  ne: 'सोमबार साँझ युवा समूहका लागि छ र बुधबार घाँस काट्न बन्द रहन्छ। खुला टोल समूह हरेक शनिबार बिहान ९:३० बजे भेटिन्छ (a)।',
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
          'Sie hören ein Radiointerview mit Herrn Bergmann, dem Koordinator der Nachbarschaftshilfe „Hand in Hand“ im Stadtteil Ostertor. Sie hören den Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 20 richtig oder falsch sind. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Herr Bergmann koordiniert die Nachbarschaftshilfe im Stadtteil Ostertor seit vier Jahren.',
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
                de: 'Willkommen bei Radio Weser! Heute begrüße ich Herrn Bergmann im Studio. Sie koordinieren seit vier Jahren die Nachbarschaftshilfe Hand in Hand im Bremer Stadtteil Ostertor. Mal ehrlich: Arbeiten bei Ihnen fast nur Rentnerinnen und Rentner ehrenamtlich mit?',
                marks: [
                  ['seit vier Jahren die Nachbarschaftshilfe Hand in Hand', 'clue'],
                  ['fast nur Rentnerinnen und Rentner', 'trap'],
                ],
              },
              {
                speaker: 'Herr Bergmann',
                gender: 'male',
                de: 'Guten Tag! Das glauben tatsächlich viele Hörerinnen und Hörer, aber das stimmt bei uns gar nicht. Unsere älteren Helfer sind zwar wunderbar, doch fast die Hälfte unserer Freiwilligen sind Studierende, Auszubildende und junge Berufstätige aus dem Viertel!',
                marks: [
                  ['aber das stimmt bei uns gar nicht.', 'answer'],
                  ['fast die Hälfte unserer Freiwilligen sind Studierende, Auszubildende und junge Berufstätige', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Das ist ja eine tolle Mischung! Wenn jemand neu bei Ihnen mitmachen möchte – muss man dann sofort einen festen Vertrag unterschreiben, oder lernt man sich erst in Ruhe kennen?',
                marks: [
                  ['lernt man sich erst in Ruhe kennen?', 'clue'],
                ],
              },
              {
                speaker: 'Herr Bergmann',
                gender: 'male',
                de: 'Niemand muss sich sofort fest verpflichten. Am Anfang laden wir alle Interessierten zu einem unverbindlichen Kennenlerngespräch bei einer Tasse Kaffee ein. Dort besprechen wir gemeinsam, welche Aufgaben Spaß machen und wann jemand überhaupt Zeit hat.',
                marks: [
                  ['laden wir alle Interessierten zu einem unverbindlichen Kennenlerngespräch bei einer Tasse Kaffee ein.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Stichwort Zeit! Viele Menschen haben wenig Freizeit. Braucht man für ein Ehrenamt bei Ihnen mindestens fünf Stunden in der Woche?',
                marks: [
                  ['mindestens fünf Stunden in der Woche?', 'trap'],
                ],
              },
              {
                speaker: 'Herr Bergmann',
                gender: 'male',
                de: 'Nein, überhaupt nicht! Bei uns gibt es keine feste Mindeststundenzahl. Schon eine einzige Stunde alle zwei Wochen – zum Beispiel ein kleiner Spaziergang oder eine Begleitung zum Arzt – hilft den Nachbarn enorm weiter.',
                marks: [
                  ['Nein, überhaupt nicht! Bei uns gibt es keine feste Mindeststundenzahl.', 'answer'],
                  ['Schon eine einzige Stunde alle zwei Wochen', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Welche Unterstützung wünschen sich die Bewohnerinnen und Bewohner denn außer Einkaufen und Arztbesuchen am häufigsten?',
                marks: [
                  ['Welche Unterstützung wünschen sich', 'clue'],
                ],
              },
              {
                speaker: 'Herr Bergmann',
                gender: 'male',
                de: 'Ganz weit vorn liegt inzwischen unsere wöchentliche Technik-Sprechstunde! Viele Nachbarn brauchen praktische Hilfe am Computer oder Smartphone – zum Beispiel beim Schreiben von E-Mails, beim Einrichten von Online-Fahrkarten oder bei Fotos für die Familie.',
                marks: [
                  ['Viele Nachbarn brauchen praktische Hilfe am Computer oder Smartphone', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Und eine wichtige Frage zum Schluss: Müssen Nachbarinnen und Nachbarn, die Ihre Hilfe nutzen, eine monatliche Gebühr bezahlen?',
                marks: [
                  ['eine monatliche Gebühr bezahlen?', 'trap'],
                ],
              },
              {
                speaker: 'Herr Bergmann',
                gender: 'male',
                de: 'Nein, unsere gesamte Nachbarschaftshilfe ist für alle Bewohner im Stadtteil völlig kostenlos. Wir bekommen Unterstützung von der Stadt Bremen und finanzieren Materialien über freiwillige Spenden – niemand muss bei uns eine monatliche Gebühr bezahlen.',
                marks: [
                  ['völlig kostenlos.', 'clue'],
                  ['niemand muss bei uns eine monatliche Gebühr bezahlen.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Bei der Nachbarschaftshilfe arbeiten fast nur Rentnerinnen und Rentner mit.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Klischee-Korrektur („stimmt gar nicht“, „fast die Hälfte“)',
                  en: 'Myth-correction trap (retirees vs. young volunteers)',
                  ne: 'भ्रम सच्याइने जाल (वृद्ध मात्र होइन, आधा युवा छन्)',
                },
                evidence: 'Das glauben tatsächlich viele Hörerinnen und Hörer, aber das stimmt bei uns gar nicht. ... fast die Hälfte unserer Freiwilligen sind Studierende, Auszubildende und junge Berufstätige aus dem Viertel!',
                explain: {
                  en: 'Herr Bergmann says that stereotype is untrue ("stimmt bei uns gar nicht") — almost half of the volunteers are students, apprentices, and young working people. Statement is Falsch.',
                  ne: 'हेर बेर्गमान भन्छन् कि त्यो कुरा सत्य होइन — झन्डै आधा स्वयंसेवक विद्यार्थी, तालिम लिइरहेका र काम गर्ने युवाहरू हुन्। त्यसैले Falsch हुन्छ।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Neue Freiwillige können zuerst ein unverbindliches Kennenlerngespräch führen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Einstiegs-Detail („unverbindliches Kennenlerngespräch“)',
                  en: 'Non-binding intro-chat match',
                  ne: 'सुरुमा चिनजान कुराकानी हुने स्पष्ट मिलान',
                },
                evidence: 'Am Anfang laden wir alle Interessierten zu einem unverbindlichen Kennenlerngespräch bei einer Tasse Kaffee ein.',
                explain: {
                  en: 'Nobody has to commit immediately; every newcomer starts with a relaxed, non-binding introductory chat ("unverbindliches Kennenlerngespräch"). Statement is Richtig.',
                  ne: 'कसैले पनि तुरुन्तै पक्का सम्झौता गर्नुपर्दैन; सुरुमा सबैलाई कफी खाँदै चिनजान कुराकानीमा बोलाइन्छ। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Freiwillige müssen mindestens fünf Stunden pro Woche mithelfen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Mindestzeit-Falle („mindestens 5 Stunden“ vs. „keine Mindeststundenzahl“)',
                  en: 'Minimum-hours trap ("5 hours" vs. "no minimum")',
                  ne: '"कम्तीमा ५ घण्टा" बनाम "कुनै न्यूनतम सीमा छैन" जाल',
                },
                evidence: 'Nein, überhaupt nicht! Bei uns gibt es keine feste Mindeststundenzahl. Schon eine einzige Stunde alle zwei Wochen – zum Beispiel ein kleiner Spaziergang oder eine Begleitung zum Arzt – hilft den Nachbarn enorm weiter.',
                explain: {
                  en: 'He explicitly rejects a 5-hour minimum: there is no fixed minimum number of hours, and even one hour every two weeks helps. Statement is Falsch.',
                  ne: 'उनी स्पष्ट भन्छन् कि कुनै निश्चित न्यूनतम घण्टा तोकिएको छैन; दुई हप्तामा एक घण्टा दिए पनि धेरै सहयोग पुग्छ। त्यसैले Falsch हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Die Nachbarschaftshilfe bietet auch Unterstützung am Computer an.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Synonym-Match („Unterstützung“ = „praktische Hilfe am Computer“)',
                  en: 'Tech-support synonym match',
                  ne: 'समानार्थी मिलान (कम्प्युटर सहयोग)',
                },
                evidence: 'Viele Nachbarn brauchen praktische Hilfe am Computer oder Smartphone – zum Beispiel beim Schreiben von E-Mails, beim Einrichten von Online-Fahrkarten oder bei Fotos für die Familie.',
                explain: {
                  en: 'Their weekly tech office hours specifically help neighbors with computers and smartphones (emails, digital tickets, family photos). Statement is Richtig.',
                  ne: 'उनीहरूको साप्ताहिक प्रविधि सहयोगमा छिमेकीहरूलाई कम्प्युटर र स्मार्टफोन (इमेल, अनलाइन टिकट आदि) सिकाइन्छ। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Bewohner, die Hilfe bekommen, müssen eine monatliche Gebühr bezahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Kosten-Falle („monatliche Gebühr“ vs. „völlig kostenlos“)',
                  en: 'Monthly-fee vs. completely-free trap',
                  ne: '"मासिक शुल्क" बनाम "पूरै निःशुल्क" को जाल',
                },
                evidence: 'Nein, unsere gesamte Nachbarschaftshilfe ist für alle Bewohner im Stadtteil völlig kostenlos. ... niemand muss bei uns eine monatliche Gebühr bezahlen.',
                explain: {
                  en: 'All neighborhood help is completely free ("völlig kostenlos"), funded by the city and voluntary donations — nobody pays a monthly fee. Statement is Falsch.',
                  ne: 'टोलका सबै बासिन्दाका लागि यो सेवा पूरै निःशुल्क ("völlig kostenlos") छ — कसैले पनि मासिक शुल्क तिर्नुपर्दैन। त्यसैले Falsch हुन्छ।',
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
      // LESEN TEIL 1 · Medientext / Stadtteil-Programmtext (ca. 8 min, Aufgaben 1–5)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Medientext / Blog',
        suggestedMin: 8,
        directionsDe:
          'Lesen Sie den Stadtteil-Programmtext und die Aufgaben 1 bis 5. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Seit wann gibt es das Bürgerhaus Ostertor in der alten Druckerei?',
          options: [
            { key: 'a', label: 'a', text: 'Seit 2015.' },
            { key: 'b', label: 'b', text: 'Seit 2019.' },
            { key: 'c', label: 'c', text: 'Seit 2024.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Herbstprogramm im Bürgerhaus Ostertor: Wo Nachbarn zu Freunden werden',
            subhead: 'Stadtteil-Magazin „Mein Ostertor“ · Ausgabe Oktober · von Redaktion Ostertor',
            paragraphs: [
              {
                de: 'Mitten in der Mozartstraße 18 steht ein helles Backsteingebäude, in dem früher eine alte Druckerei war. Nachdem das Haus fünf Jahre lang leer gestanden hatte, gründeten engagierte Nachbarinnen und Nachbarn im Jahr 2019 einen Verein und eröffneten das Bürgerhaus Ostertor. Heute ist das Haus ein offener Treffpunkt für alle Generationen: Für den Besuch und unsere gemütliche Leseecke braucht man keine Mitgliedschaft und bezahlt keinen Eintritt.',
                marks: [
                  ['im Jahr 2019 einen Verein', 'clue'],
                  ['braucht man keine Mitgliedschaft und bezahlt keinen Eintritt.', 'answer'],
                ],
              },
              {
                de: 'Eines der beliebtesten Angebote ist das wöchentliche Sprachcafé am Donnerstag von 17:00 bis 19:00 Uhr. Menschen aus über zwanzig Ländern kommen zusammen, trinken Tee und üben gemeinsam Deutsch. Anders als in einer Sprachschule gibt es hier keine Tests, keine Noten und keine teuren Lehrbücher – stattdessen unterhalten sich Freiwillige und neue Bewohner entspannt in kleinen Gruppen über den Alltag im Stadtteil.',
                marks: [
                  ['keine Tests, keine Noten und keine teuren Lehrbücher', 'trap'],
                  ['unterhalten sich Freiwillige und neue Bewohner entspannt in kleinen Gruppen über den Alltag im Stadtteil.', 'answer'],
                ],
              },
              {
                de: 'Immer am letzten Freitag im Monat (16:00–19:30 Uhr) verwandelt sich der große Saal in einen bunten Kleidertausch. Jeder Gast kann bis zu fünf saubere Kleidungsstücke ohne Löcher mitbringen und auf die Tische legen. Das Beste daran: Auch wer selbst nichts mitbringt, darf bis zu zwei Teile kostenlos mit nach Hause nehmen! Was am Abend übrig bleibt, spenden wir direkt an die Kleiderkammer im Viertel.',
                marks: [
                  ['bis zu fünf saubere Kleidungsstücke ohne Löcher', 'clue'],
                  ['Auch wer selbst nichts mitbringt, darf bis zu zwei Teile kostenlos mit nach Hause nehmen!', 'answer'],
                  ['spenden wir direkt an die Kleiderkammer im Viertel.', 'trap'],
                ],
              },
              {
                de: 'Auch für Kinder, Familien und Bücherfans ist gesorgt: Dienstagnachmittags unterstützen Studierende Schülerinnen und Schüler kostenlos bei den Hausaufgaben. Und gleich in der Eingangshalle steht unser offenes Bücher-Tauschregal. Dort kann jeder während der Öffnungszeiten Romane, Krimis oder Kinderbücher abstellen und mitnehmen – ganz ohne Bibliotheksausweis und ohne Rückgabefrist.',
                marks: [
                  ['offenes Bücher-Tauschregal', 'clue'],
                  ['ganz ohne Bibliotheksausweis und ohne Rückgabefrist.', 'answer'],
                ],
              },
              {
                de: 'Mehr als vierzig ehrenamtliche Helferinnen und Helfer halten dieses bunte Programm am Laufen – und wir freuen uns immer über neue Gesichter! Ob beim Kuchenbacken, beim Aufbauen der Tische oder beim Erklären von Formularen: Sie müssen keine lange schriftliche Bewerbung schreiben. Kommen Sie einfach am ersten Samstag im Monat um 10:00 Uhr zu unserem offenen Helfer-Frühstück vorbei und lernen Sie das Team kennen!',
                marks: [
                  ['keine lange schriftliche Bewerbung schreiben.', 'trap'],
                  ['am ersten Samstag im Monat um 10:00 Uhr zu unserem offenen Helfer-Frühstück vorbei', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Was gilt für Besucherinnen und Besucher des Bürgerhauses Ostertor?',
            options: [
              { key: 'a', label: 'a', text: 'Man muss zuerst Mitglied im Stadtteil-Verein werden.' },
              { key: 'b', label: 'b', text: 'Man bezahlt am Eingang einen kleinen Eintrittspreis.' },
              { key: 'c', label: 'c', text: 'Man kann das Haus kostenlos und ohne Mitgliedschaft besuchen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verneinungs-Prüfung („keine Mitgliedschaft“, „keinen Eintritt“)',
              en: 'Double-negation access-rule check',
              ne: 'दोहोरो निषेध जाँच ("सदस्यता चाहिँदैन", "शुल्क छैन")',
            },
            evidence: 'Für den Besuch und unsere gemütliche Leseecke braucht man keine Mitgliedschaft und bezahlt keinen Eintritt.',
            explain: {
              en: 'Paragraph 1 clearly states that visitors need neither membership ("keine Mitgliedschaft") nor an admission fee ("keinen Eintritt") to visit the community house (c).',
              ne: 'पहिलो अनुच्छेदमा सामुदायिक भवनमा जान न सदस्यता चाहिन्छ न त प्रवेश शुल्क लाग्छ भनी स्पष्ट लेखिएको छ (c)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Wie läuft das Sprachcafé am Donnerstag im Bürgerhaus ab?',
            options: [
              { key: 'a', label: 'a', text: 'Man spricht locker in kleinen Gruppen über den Alltag.' },
              { key: 'b', label: 'b', text: 'Eine Lehrerin gibt Noten und kontrolliert Tests.' },
              { key: 'c', label: 'c', text: 'Alle Teilnehmenden müssen teure Lehrbücher kaufen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Kontrast-Falle („Anders als in einer Sprachschule“)',
              en: 'Unlike-language-school contrast trap',
              ne: 'भाषा स्कुलभन्दा फरक हुने तुलनात्मक जाल',
            },
            evidence: 'Anders als in einer Sprachschule gibt es hier keine Tests, keine Noten und keine teuren Lehrbücher – stattdessen unterhalten sich Freiwillige und neue Bewohner entspannt in kleinen Gruppen über den Alltag im Stadtteil.',
            explain: {
              en: 'Unlike a language school, there are no tests, grades, or expensive textbooks; participants chat comfortably in small groups about everyday neighborhood life (a).',
              ne: 'भाषा स्कुलको जस्तो यहाँ परीक्षा, अङ्क वा महँगा किताब हुँदैनन्; बरु सानो समूहमा आरामले दैनिक जीवनबारे कुराकानी गरिन्छ (a)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Was stimmt über den monatlichen Kleidertausch?',
            options: [
              { key: 'a', label: 'a', text: 'Übrige Kleidung wird am Ende des Abends weggeworfen.' },
              { key: 'b', label: 'b', text: 'Auch ohne eigene mitgebrachte Kleidung darf man bis zu zwei Teile mitnehmen.' },
              { key: 'c', label: 'c', text: 'Man muss mindestens fünf Kleidungsstücke abgeben, um mitzumachen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ausnahme-Regel („Auch wer selbst nichts mitbringt“)',
              en: 'Zero-donation exception check',
              ne: 'आफूले नल्याए पनि लिन पाइने नियम जाँच',
            },
            evidence: 'Auch wer selbst nichts mitbringt, darf bis zu zwei Teile kostenlos mit nach Hause nehmen!',
            explain: {
              en: 'Leftover clothes are donated to the local charity shop (not thrown away), and five items is a maximum ("bis zu fünf"). Even people who bring nothing may take up to two free items (b).',
              ne: 'बाँकी लुगा फालिँदैन बरु च्यारिटीमा दिइन्छ र पाँचवटा त अधिकतम सीमा हो। आफूले केही नल्याउनेले पनि दुईवटासम्म लुगा निःशुल्क लैजान पाउँछन् (b)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Was erfahren Leser über das Bücher-Tauschregal in der Eingangshalle?',
            options: [
              { key: 'a', label: 'a', text: 'Man braucht dafür keinen Bibliotheksausweis.' },
              { key: 'b', label: 'b', text: 'Man muss die Bücher nach zwei Wochen zurückbringen.' },
              { key: 'c', label: 'c', text: 'Es ist nur für Schülerinnen und Schüler aus der Hausaufgaben-Hilfe.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Regel-Abgleich („ohne Bibliotheksausweis und ohne Rückgabefrist“)',
              en: 'No-card & no-deadline detail check',
              ne: 'कार्ड र फिर्ता म्याद नचाहिने नियम जाँच',
            },
            evidence: 'Dort kann jeder während der Öffnungszeiten Romane, Krimis oder Kinderbücher abstellen und mitnehmen – ganz ohne Bibliotheksausweis und ohne Rückgabefrist.',
            explain: {
              en: 'Anyone can drop off or take books from the exchange shelf in the lobby without a library card ("ohne Bibliotheksausweis") and without any return deadline (a).',
              ne: 'प्रवेश हलको किताब साट्ने तखताबाट जोकोहीले लाइब्रेरी कार्ड र फिर्ता म्यादबिनै किताब राख्न वा लैजान सक्छन् (a)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Wie kann man im Bürgerhaus Ostertor ehrenamtlich mithelfen?',
            options: [
              { key: 'a', label: 'a', text: 'Man schickt zuerst eine lange schriftliche Bewerbung per Post.' },
              { key: 'b', label: 'b', text: 'Man meldet sich nur für den Donnerstag im Sprachcafé an.' },
              { key: 'c', label: 'c', text: 'Man kommt am ersten Samstag im Monat zum Helfer-Frühstück.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Bewerbungs-Falle („keine Bewerbung“ vs. „Helfer-Frühstück“)',
              en: 'No-application vs. volunteer-breakfast check',
              ne: 'निवेदन नचाहिने र स्वयंसेवक खाजा भेटको जाँच',
            },
            evidence: 'Sie müssen keine lange schriftliche Bewerbung schreiben. Kommen Sie einfach am ersten Samstag im Monat um 10:00 Uhr zu unserem offenen Helfer-Frühstück vorbei und lernen Sie das Team kennen!',
            explain: {
              en: 'No long written application is required — interested volunteers simply drop by the open volunteer breakfast on the first Saturday of the month at 10:00 (c).',
              ne: 'लामो लिखित निवेदन दिनुपर्दैन — इच्छुक स्वयंसेवक महिनाको पहिलो शनिबार बिहान १० बजे खुला स्वयंसेवक खाजा भेटमा गए पुग्छ (c)।',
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
          'Lesen Sie die Informationstafel in der Stadtbibliothek Ost und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'An welchem Werktag bleibt die Stadtbibliothek Ost geschlossen?',
          options: [
            { key: 'a', label: 'a', text: 'Am Montag.' },
            { key: 'b', label: 'b', text: 'Am Mittwoch.' },
            { key: 'c', label: 'c', text: 'Am Samstag.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Stadtbibliothek Ost · Wegweiser, Ausleihregeln & Lernräume',
            subhead: 'Öffnungszeiten: Di–Fr 10:00–19:00 Uhr · Sa 10:00–15:00 Uhr · So & Mo geschlossen · 24-Stunden-Rückgabebox neben dem Haupteingang',
            paragraphs: [
              {
                de: 'Erdgeschoss (EG): Information & Anmeldung (Ausstellung von Bibliotheksausweisen), Ausleih- und Rückgabeautomaten, Tageszeitungen, Kaffee-Ecke sowie Schließfächer für Jacken und große Rucksäcke (1-Euro-Münze als Pfand – große Taschen und Rucksäcke dürfen nicht in die oberen Lesesäle mitgenommen werden).',
                marks: [
                  ['Schließfächer für Jacken und große Rucksäcke (1-Euro-Münze als Pfand – große Taschen und Rucksäcke dürfen nicht in die oberen Lesesäle mitgenommen werden).', 'answer'],
                ],
              },
              {
                de: '1. Stock: Kinder- und Jugendbibliothek, Bilderbücher, Hörbücher und Brettspiele zum Ausleihen. In der „Geschichten-Ecke“ lesen ehrenamtliche Lesepaten jeden Mittwoch um 16:00 Uhr kostenlos für Kinder von 4 bis 7 Jahren vor (ohne Anmeldung).',
                marks: [
                  ['jeden Mittwoch um 16:00 Uhr kostenlos für Kinder von 4 bis 7 Jahren vor', 'clue'],
                ],
              },
              {
                de: '2. Stock (Ruhezone): Romane, Sachbücher und das Deutsch-Lernzentrum (Regal D1–D8) mit Wörterbüchern und Prüfungsbüchern von A1 bis C1 sowie sechs ruhigen Einzel-Arbeitsplätzen mit WLAN. Wichtig: Normale Bücher leihen Sie 28 Tage aus, aber Prüfungsbücher mit rotem Punkt dürfen nur 14 Tage ausgeliehen werden!',
                marks: [
                  ['Normale Bücher leihen Sie 28 Tage aus', 'trap'],
                  ['Prüfungsbücher mit rotem Punkt dürfen nur 14 Tage ausgeliehen werden!', 'answer'],
                ],
              },
              {
                de: '3. Stock: Zwei Gruppen-Lernräume für zwei bis sechs Personen (Nutzung kostenlos, aber nur mit vorheriger Online-Reservierung für höchstens zwei Stunden pro Tag). Außerdem Kopierer und Drucker (0,10 Euro pro Seite Schwarz-Weiß – Bezahlung nur mit Bibliotheks-Guthabenkarte, kein Bargeld).',
                marks: [
                  ['Nutzung kostenlos, aber nur mit vorheriger Online-Reservierung für höchstens zwei Stunden pro Tag', 'answer'],
                  ['kein Bargeld', 'clue'],
                ],
              },
              {
                de: 'Gebühren & Verlängerung: Jahresausweis für Erwachsene 20 Euro, für Studierende, Schüler und Deutschkurs-Teilnehmende 10 Euro, für Kinder unter 18 Jahren kostenlos. Medien können bis zu zweimal online oder telefonisch verlängert werden – eine Verlängerung ist jedoch nicht möglich, wenn das Buch bereits von einer anderen Person vorgemerkt ist. Verspätungsgebühr: 0,50 Euro pro Buch und angefangener Woche.',
                marks: [
                  ['eine Verlängerung ist jedoch nicht möglich, wenn das Buch bereits von einer anderen Person vorgemerkt ist.', 'answer'],
                  ['Verspätungsgebühr: 0,50 Euro pro Buch und angefangener Woche.', 'clue'],
                ],
              },
              {
                de: 'Hausordnung: Bitte sprechen Sie im 2. Stock leise und stellen Sie Ihr Handy lautlos. Wasser aus verschließbaren Trinkflaschen ist in allen Lesesälen erlaubt; Essen sowie offene Kaffeebecher sind jedoch nur in der Kaffee-Ecke im Erdgeschoss gestattet.',
                marks: [
                  ['Wasser aus verschließbaren Trinkflaschen ist in allen Lesesälen erlaubt', 'answer'],
                  ['Essen sowie offene Kaffeebecher sind jedoch nur in der Kaffee-Ecke im Erdgeschoss gestattet.', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie haben einen großen Rucksack dabei und wollen im 2. Stock lernen. Was müssen Sie tun?',
            options: [
              { key: 'a', label: 'a', text: 'Sie stellen den Rucksack einfach neben Ihren Tisch im 2. Stock.' },
              { key: 'b', label: 'b', text: 'Sie schließen den Rucksack im Erdgeschoss in ein Schließfach ein.' },
              { key: 'c', label: 'c', text: 'Sie geben den Rucksack im 3. Stock beim Kopierer ab.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Schließfach-Regel im Erdgeschoss',
              en: 'Ground-floor locker rule check',
              ne: 'भुइँतलाको लकर नियमको जाँच',
            },
            evidence: 'Schließfächer für Jacken und große Rucksäcke (1-Euro-Münze als Pfand – große Taschen und Rucksäcke dürfen nicht in die oberen Lesesäle mitgenommen werden).',
            explain: {
              en: 'Large bags and backpacks are not allowed upstairs in the reading rooms; you must lock them in the ground-floor lockers using a 1-euro coin deposit (b).',
              ne: 'ठूला झोला र ब्याकप्याक माथिल्ला पढ्ने कोठामा लैजान पाइँदैन; भुइँतलाको लकरमा १ युरो धरौटी राखेर थुन्नुपर्छ (b)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie leihen ein Deutsch-Prüfungsbuch mit einem roten Punkt aus. Wie lange dürfen Sie es behalten?',
            options: [
              { key: 'a', label: 'a', text: '14 Tage.' },
              { key: 'b', label: 'b', text: '28 Tage.' },
              { key: 'c', label: 'c', text: 'Nur zwei Stunden im Lernraum.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Sonderfrist-Falle (28 Tage normal vs. 14 Tage roter Punkt)',
              en: 'Standard 28-day vs. red-dot 14-day loan trap',
              ne: 'सामान्य २८ दिन र रातो थोप्ला भएको १४ दिनको जाल',
            },
            evidence: 'Normale Bücher leihen Sie 28 Tage aus, aber Prüfungsbücher mit rotem Punkt dürfen nur 14 Tage ausgeliehen werden!',
            explain: {
              en: 'While regular books have a 28-day loan period, exam prep books marked with a red dot ("mit rotem Punkt") may only be borrowed for 14 days (a).',
              ne: 'सामान्य किताब २८ दिन राख्न पाइन्छ, तर रातो थोप्ला ("rotem Punkt") भएका परीक्षा किताब १४ दिन मात्र राख्न पाइन्छ (a)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Sie möchten mit drei Freunden aus dem Deutschkurs einen Gruppen-Lernraum im 3. Stock nutzen. Was stimmt?',
            options: [
              { key: 'a', label: 'a', text: 'Sie müssen dafür 10 Euro pro Stunde in bar bezahlen.' },
              { key: 'b', label: 'b', text: 'Sie können ohne Reservierung hineingehen, solange Sie leise sind.' },
              { key: 'c', label: 'c', text: 'Sie müssen den Raum vorher online reservieren und dürfen ihn höchstens zwei Stunden nutzen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Reservierungs- & Zeitlimit-Prüfung (3. Stock)',
              en: 'Online-booking & 2-hour cap check',
              ne: 'अनलाइन बुकिङ र २ घण्टा सीमा जाँच',
            },
            evidence: 'Zwei Gruppen-Lernräume für zwei bis sechs Personen (Nutzung kostenlos, aber nur mit vorheriger Online-Reservierung für höchstens zwei Stunden pro Tag).',
            explain: {
              en: 'The group study rooms on the 3rd floor are free, but require advance online booking and are capped at a maximum of two hours per day (c).',
              ne: 'तेस्रो तलाका समूह पढाइ कोठा निःशुल्क छन्, तर पहिले अनलाइन बुकिङ गर्नुपर्छ र दिनमा बढीमा दुई घण्टा मात्र चलाउन पाइन्छ (c)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Wann können Sie ein ausgeliehenes Buch NICHT verlängern?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn eine andere Person das Buch schon vorgemerkt hat.' },
              { key: 'b', label: 'b', text: 'Wenn Sie das Buch schon einmal verlängert haben.' },
              { key: 'c', label: 'c', text: 'Wenn Sie einen ermäßigten Ausweis für 10 Euro haben.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ausnahme-Klausel („nicht möglich, wenn ... vorgemerkt“)',
              en: 'Reservation-block renewal rule check',
              ne: 'अर्को पाठकले बुक गरे म्याद थप्न नमिल्ने नियम जाँच',
            },
            evidence: 'eine Verlängerung ist jedoch nicht möglich, wenn das Buch bereits von einer anderen Person vorgemerkt ist.',
            explain: {
              en: 'Items can be renewed up to twice, regardless of card discount, EXCEPT when another reader has already reserved ("vorgemerkt") the book (a).',
              ne: 'किताब दुई पटकसम्म म्याद थप्न मिल्छ, तर अर्को व्यक्तिले पहिल्यै बुक ("vorgemerkt") गरिसकेको छ भने थप्न मिल्दैन (a)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Was dürfen Sie in den Lesesaal im 2. Stock mitnehmen?',
            options: [
              { key: 'a', label: 'a', text: 'Ein belegtes Brötchen und einen offenen Kaffeebecher.' },
              { key: 'b', label: 'b', text: 'Eine verschließbare Flasche mit Wasser.' },
              { key: 'c', label: 'c', text: 'Gar keine Getränke, auch kein Wasser.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Erlaubt-vs.-Verboten-Abgrenzung (Wasser vs. Kaffee)',
              en: 'Sealable-water vs. open-coffee rule check',
              ne: 'बिर्को भएको पानी र खुला कफीबीचको नियम जाँच',
            },
            evidence: 'Wasser aus verschließbaren Trinkflaschen ist in allen Lesesälen erlaubt; Essen sowie offene Kaffeebecher sind jedoch nur in der Kaffee-Ecke im Erdgeschoss gestattet.',
            explain: {
              en: 'Food and open coffee cups are restricted to the ground-floor coffee corner, whereas water in a sealable bottle is explicitly allowed in all reading rooms (b).',
              ne: 'खाना र खुला कफी कप भुइँतलाको कफी कुनामा मात्र पाइन्छ, तर बिर्को बन्द हुने बोतलमा पानी सबै पढ्ने कोठामा लैजान पाइन्छ (b)।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 3 · E-Mail an die Koordinatorin (ca. 8 min, Aufgaben 11–15)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'E-Mail',
        suggestedMin: 8,
        directionsDe:
          'Lesen Sie die E-Mail an die Koordinatorin Frau Kowalski und die Aufgaben 11 bis 15. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Warum schreibt Lakshmi diese E-Mail an Frau Kowalski?',
          options: [
            { key: 'a', label: 'a', text: 'Sie möchte ihre ehrenamtliche Mitarbeit beenden.' },
            { key: 'b', label: 'b', text: 'Sie gibt Infos zum Freitag und stellt Fragen zu zwei Punkten.' },
            { key: 'c', label: 'c', text: 'Sie möchte den großen Saal für eine private Feier mieten.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'email',
            header: 'Meine Mithilfe beim Kleidertausch am Freitag & Frage zum Sprachcafé',
            subhead: 'Von: lakshmi.shrestha@postmail.de · An: kowalski@buergerhaus-ostertor.de',
            paragraphs: [
              {
                de: 'Sehr geehrte Frau Kowalski, ich freue mich schon sehr auf den Kleidertausch an diesem Freitagnachmittag! Eigentlich hatte ich mich ab 14:00 Uhr für den Aufbau eingetragen, aber unser A2-Modelltest in der Sprachschule dauert leider eine halbe Stunde länger als geplant. Deshalb schaffe ich es erst um 14:45 Uhr ins Bürgerhaus. Es tut mir sehr leid wegen der Verspätung – dafür bleibe ich abends sehr gern bis 20:00 Uhr beim Aufräumen!',
                marks: [
                  ['ab 14:00 Uhr für den Aufbau eingetragen', 'trap'],
                  ['unser A2-Modelltest in der Sprachschule dauert leider eine halbe Stunde länger als geplant.', 'answer'],
                  ['erst um 14:45 Uhr ins Bürgerhaus.', 'clue'],
                ],
              },
              {
                de: 'Aus unserer WG bringe ich zwei volle Taschen mit sauberen Herbstpullovern und Schals für die Tische mit. Außerdem koche ich morgens eine große Thermoskanne mit gewürztem nepalesischem Tee für unser ganzes Helfer-Team! Könnten Sie mir bitte kurz schreiben, ob wir in der Küche noch genug Becher haben, oder soll ich auf dem Weg noch eine Packung besorgen?',
                marks: [
                  ['eine große Thermoskanne mit gewürztem nepalesischem Tee für unser ganzes Helfer-Team!', 'answer'],
                  ['ob wir in der Küche noch genug Becher haben, oder soll ich auf dem Weg noch eine Packung besorgen?', 'answer'],
                ],
              },
              {
                de: 'Dann habe ich noch eine schöne Neuigkeit für das Sprachcafé: Mein Freund Samir aus dem Deutschkurs möchte ab nächster Woche auch gern ehrenamtlich bei uns mithelfen! Er spricht schon gut Deutsch und erklärt Neuankömmlingen gern das Leben in Bremen. Wegen seines Praktikums hat er donnerstags allerdings erst ab 17:30 Uhr Zeit. Ist es in Ordnung, wenn er eine halbe Stunde nach Beginn dazukommt?',
                marks: [
                  ['ab nächster Woche auch gern ehrenamtlich bei uns mithelfen!', 'clue'],
                  ['Wegen seines Praktikums hat er donnerstags allerdings erst ab 17:30 Uhr Zeit.', 'answer'],
                ],
              },
              {
                de: 'Zum Schluss noch eine kleine Bitte in eigener Sache: Ich helfe jetzt seit sechs Monaten im Bürgerhaus Ostertor mit und brauche für meine Bewerbung an der Universität eine kurze Ehrenamtsbescheinigung. Könnten Sie mir das Formular am Freitagabend kurz unterschreiben, oder soll ich es lieber nächsten Dienstagvormittag im Büro abholen? Vielen Dank im Voraus und herzliche Grüße, Lakshmi Shrestha',
                marks: [
                  ['brauche für meine Bewerbung an der Universität eine kurze Ehrenamtsbescheinigung.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Warum kommt Lakshmi am Freitag erst um 14:45 Uhr ins Bürgerhaus?',
            options: [
              { key: 'a', label: 'a', text: 'Weil sie noch Pullover in ihrer WG waschen muss.' },
              { key: 'b', label: 'b', text: 'Weil ihr Modelltest in der Sprachschule länger dauert als geplant.' },
              { key: 'c', label: 'c', text: 'Weil sie erst am Abend beim Aufräumen helfen möchte.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Verspätungsgrund-Prüfung (14:00 vs. 14:45 Uhr)',
              en: 'Delay-reason detail check',
              ne: 'ढिलो हुनुको कारण जाँच',
            },
            evidence: 'unser A2-Modelltest in der Sprachschule dauert leider eine halbe Stunde länger als geplant. Deshalb schaffe ich es erst um 14:45 Uhr ins Bürgerhaus.',
            explain: {
              en: 'Lakshmi signed up for 14:00, but her A2 practice test at the language school runs 30 minutes longer than planned, so she arrives at 14:45 (b).',
              ne: 'लक्ष्मीले १४:०० बजे नाम लेखाएकी थिइन्, तर भाषा स्कुलको A2 नमुना परीक्षा सोचेभन्दा आधा घण्टा लामो चल्ने भएकाले उनी १४:४५ मा मात्र पुग्छिन् (b)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Was möchte Lakshmi am Freitag für das Helfer-Team mitbringen?',
            options: [
              { key: 'a', label: 'a', text: 'Eine große Thermoskanne mit nepalesischem Tee.' },
              { key: 'b', label: 'b', text: 'Frische Brötchen und selbst gebackenen Kuchen.' },
              { key: 'c', label: 'c', text: 'Kleiderbügel und neue Tische aus ihrer WG.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Mitbringsel-Unterscheidung (Kleidung vs. Team-Getränk)',
              en: 'Clothes-for-tables vs. drink-for-team distinction',
              ne: 'टेबुलका लुगा र टिमको चिया छुट्याउने जाँच',
            },
            evidence: 'Außerdem koche ich morgens eine große Thermoskanne mit gewürztem nepalesischem Tee für unser ganzes Helfer-Team!',
            explain: {
              en: 'The sweaters and scarves are for the swap tables; specifically for the volunteer team, she is brewing a large thermos of spiced Nepali tea (a).',
              ne: 'स्वेटर र स्कार्फ त साट्ने टेबुलका लागि हुन्; स्वयंसेवक टिमका लागि उनी ठूलो थर्मसमा मसलादार नेपाली चिया बनाउँदै छिन् (a)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Worüber soll Frau Kowalski Lakshmi kurz eine Rückmeldung geben?',
            options: [
              { key: 'a', label: 'a', text: 'Ob das Bürgerhaus am Freitag schon um 19:00 Uhr schließt.' },
              { key: 'b', label: 'b', text: 'Ob ihre Mitbewohner auch beim Kleidertausch mitmachen dürfen.' },
              { key: 'c', label: 'c', text: 'Ob in der Küche genug Becher für den Tee vorhanden sind.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Rückfrage-Detail („genug Becher“)',
              en: 'Specific follow-up question check',
              ne: 'कप पर्याप्त छन् कि भन्ने सोधाइ जाँच',
            },
            evidence: 'Könnten Sie mir bitte kurz schreiben, ob wir in der Küche noch genug Becher haben, oder soll ich auf dem Weg noch eine Packung besorgen?',
            explain: {
              en: 'Lakshmi asks Frau Kowalski to reply briefly about whether the kitchen still has enough cups or if she should buy a pack on her way (c).',
              ne: 'लक्ष्मीले फ्राउ कोवाल्स्कीलाई भान्छामा पर्याप्त कप छन् कि बाटोमा एक प्याकेट किनेर ल्याऊँ भनी छोटो जवाफ दिन अनुरोध गर्छिन् (c)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Wann kann Lakshmis Freund Samir im Sprachcafé mithelfen?',
            options: [
              { key: 'a', label: 'a', text: 'Ab morgen immer dienstags um 17:00 Uhr.' },
              { key: 'b', label: 'b', text: 'Ab nächster Woche donnerstags ab 17:30 Uhr.' },
              { key: 'c', label: 'c', text: 'Nur am Wochenende, weil er donnerstags gar keine Zeit hat.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zeitfenster-Genauigkeit (Start 17:00 vs. Samir ab 17:30)',
              en: 'Start-time vs. Samir’s 17:30 arrival check',
              ne: 'सुरु समय र समिर आउने समय (१७:३०) को जाँच',
            },
            evidence: 'Mein Freund Samir aus dem Deutschkurs möchte ab nächster Woche auch gern ehrenamtlich bei uns mithelfen! ... Wegen seines Praktikums hat er donnerstags allerdings erst ab 17:30 Uhr Zeit.',
            explain: {
              en: 'Samir wants to start volunteering next week, and because of his internship he is free on Thursdays from 17:30 onward (half an hour after the 17:00 start) (b).',
              ne: 'समिर अर्को हप्तादेखि स्वयंसेवा गर्न चाहन्छन् र इन्टर्नसिपले गर्दा बिहीबार १७:३० पछि मात्र खाली हुन्छन् (b)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Wofür braucht Lakshmi eine Ehrenamtsbescheinigung von Frau Kowalski?',
            options: [
              { key: 'a', label: 'a', text: 'Für einen günstigeren Ausweis in der Stadtbibliothek.' },
              { key: 'b', label: 'b', text: 'Für ihre Anmeldung zur A2-Deutschprüfung.' },
              { key: 'c', label: 'c', text: 'Für ihre Bewerbung an der Universität.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zweck-Prüfung im Schlussabsatz',
              en: 'Certificate-purpose check in closing paragraph',
              ne: 'अन्तिम अनुच्छेदको प्रमाणपत्र प्रयोजन जाँच',
            },
            evidence: 'Ich helfe jetzt seit sechs Monaten im Bürgerhaus Ostertor mit und brauche für meine Bewerbung an der Universität eine kurze Ehrenamtsbescheinigung.',
            explain: {
              en: 'After six months of volunteering, Lakshmi needs the short volunteer certificate for her university application ("für meine Bewerbung an der Universität", c).',
              ne: 'छ महिना स्वयंसेवा गरेपछि लक्ष्मीलाई कलेज/युनिभर्सिटीको आवेदन ("Bewerbung an der Universität") का लागि छोटो स्वयंसेवा प्रमाणपत्र चाहिएको हो (c)।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 4 · Stadtteil-Anzeigen zuordnen (ca. 7 min, Aufgaben 16–20)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Anzeigen zuordnen',
        suggestedMin: 7,
        directionsDe:
          'Lesen Sie die sechs Stadtteil-Anzeigen a bis f und die Aufgaben 16 bis 20. Welche Anzeige passt zu welcher Person? Wenn keine Anzeige passt, wählen Sie 0. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Frau Albrecht (74) hat ein neues Smartphone und versteht nicht, wie sie Fotos an ihre Enkel schickt. Sie hat am Mittwochnachmittag Zeit.',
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
        },
        documents: [
          {
            docType: 'ads',
            header: 'Stadtteil-Anzeigen (a–f): Ehrenamt, Bibliothek & Nachbarschaft in Ostertor',
            cards: [
              {
                key: 'a',
                title: 'Nachbarschafts-Büchertausch „Leseecke Ostertor“',
                de: 'Ihr Bücherregal ist zu voll? Jeden ersten Sonntag im Monat von 11:00 bis 15:00 Uhr treffen wir uns im Hof der Mozartstraße 18. Bringen Sie gut erhaltene Romane, Kinderbücher oder Kochbücher mit und nehmen Sie kostenlos neuen Lesestoff mit nach Hause! Ohne Anmeldung, bei Regen im Saal. (Hinweis: keine alten Zeitschriften und keine Schulbücher!)',
                marks: [
                  ['Jeden ersten Sonntag im Monat von 11:00 bis 15:00 Uhr', 'trap'],
                  ['(Hinweis: keine alten Zeitschriften und keine Schulbücher!)', 'trap'],
                ],
              },
              {
                key: 'b',
                title: 'Sprach-Tandem & Konversationsclub „Hallo Bremen“',
                de: 'Möchten Sie locker Deutsch sprechen üben und nette Menschen aus dem Viertel kennenlernen? Jeden Dienstagabend von 18:30 bis 20:30 Uhr treffen wir uns im Kulturcafé „Leuchtturm“. Teilnahme komplett kostenlos, Sprachniveau ab A2 empfohlen. Bitte kurz per E-Mail anmelden, da wir 16 Plätze haben.',
                marks: [
                  ['Jeden Dienstagabend von 18:30 bis 20:30 Uhr', 'answer'],
                  ['Teilnahme komplett kostenlos, Sprachniveau ab A2 empfohlen.', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Vorlesepaten für das Seniorenheim „Weserblick“ gesucht',
                de: 'Haben Sie am Montag- oder Donnerstagnachmittag zwei Stunden Zeit? Unsere älteren Bewohnerinnen und Bewohner freuen sich über freundliche Freiwillige, die aus der Tageszeitung oder aus Kurzgeschichten vorlesen und ein bisschen plaudern. Gute Deutschkenntnisse (ab B1) genügen – kein Führerschein nötig!',
                marks: [
                  ['am Montag- oder Donnerstagnachmittag', 'answer'],
                  ['aus der Tageszeitung oder aus Kurzgeschichten vorlesen', 'answer'],
                  ['Deutschkenntnisse (ab B1) genügen', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Werkzeug-Bibliothek „Leih-Bar Ost“',
                de: 'Brauchen Sie eine Bohrmaschine, eine Nähmaschine oder eine Leiter nur für ein Wochenende? Kaufen lohnt sich nicht! Bei uns leihen Stadtteil-Bewohner Werkzeuge und Haushaltsgeräte gegen 10 Euro Kaution komplett kostenlos für bis zu sieben Tage aus. Öffnungszeiten: Mi & Fr 15:00–19:00 Uhr, Sa 10:00–13:00 Uhr.',
                marks: [
                  ['Bohrmaschine', 'answer'],
                  ['komplett kostenlos für bis zu sieben Tage aus.', 'answer'],
                  ['Sa 10:00–13:00 Uhr.', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Ehrenamt im Stadtteilgarten „Grüne Ecke“',
                de: 'Lieben Sie frische Luft, Kräuter und eigenes Gemüse? Unsere offene Nachbarschaftsgruppe pflegt gemeinsam zwölf Hochbeete hinter dem Bürgerhaus Ostertor. Wir treffen uns jeden Samstag von 9:30 bis 12:30 Uhr. Gartengeräte sind vorhanden, alle Altersgruppen sind willkommen – Kinder dürfen gern mithelfen!',
                marks: [
                  ['eigenes Gemüse', 'clue'],
                  ['jeden Samstag von 9:30 bis 12:30 Uhr.', 'answer'],
                  ['Kinder dürfen gern mithelfen!', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Handy- und Computer-Sprechstunde für Nachbarn',
                de: 'Probleme mit E-Mails, Online-Fahrkarten oder dem neuen Smartphone? Unsere jungen Helferinnen und Helfer erklären alles Schritt für Schritt in Ruhe – auch wie man Fotos an die Familie sendet. Jeden Mittwoch von 14:00 bis 17:00 Uhr in der Stadtbibliothek Ost (1. Stock). Kostenlos und ohne Termin!',
                marks: [
                  ['wie man Fotos an die Familie sendet', 'clue'],
                  ['Jeden Mittwoch von 14:00 bis 17:00 Uhr', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Mila zieht in eine neue Wohnung in Ostertor und braucht am Samstag kurz eine Bohrmaschine für ein Regal, will aber keine teure Maschine kaufen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Ausleihen-statt-Kaufen-Passung (Bohrmaschine am Samstag)',
              en: 'Tool-library free drill loan match',
              ne: 'किन्नु सट्टा शनिबार ड्रिल सापटी लिने मिलान',
            },
            evidence: 'Brauchen Sie eine Bohrmaschine, eine Nähmaschine oder eine Leiter nur für ein Wochenende? ... leihen Stadtteil-Bewohner Werkzeuge und Haushaltsgeräte gegen 10 Euro Kaution komplett kostenlos für bis zu sieben Tage aus. Öffnungszeiten: Mi & Fr 15:00–19:00 Uhr, Sa 10:00–13:00 Uhr.',
            explain: {
              en: 'Ad (d) is a neighborhood tool library open Saturdays 10:00–13:00 where residents borrow a drill ("Bohrmaschine") for free (just a refundable 10-euro deposit).',
              ne: 'विज्ञापन (d) शनिबार १०:००–१३:०० खुल्ने टोल औजार लाइब्रेरी हो, जहाँ १० युरो धरौटीमा ड्रिल मेसिन ("Bohrmaschine") निःशुल्क सापटी पाइन्छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Timo hat eine große Kiste alter Mathe-Schulbücher aus der neunten Klasse und möchte sie am Sonntag beim Büchertausch abgeben.',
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
              de: 'Null-Treffer-Falle („keine Schulbücher!“ in Klammern)',
              en: 'No-match "0" trap ("no schoolbooks" note)',
              ne: 'कुनै नमिलेको "0" जाल (कोष्ठकमा "स्कुलका किताब हुँदैनन्")',
            },
            evidence: '(Hinweis: keine alten Zeitschriften und keine Schulbücher!)',
            explain: {
              en: 'Ad (a) is a Sunday book swap, but the bracketed note explicitly excludes schoolbooks ("keine Schulbücher!"). Therefore no ad fits Timo (0).',
              ne: 'विज्ञापन (a) आइतबारको किताब साट्ने कार्यक्रम भए पनि कोष्ठकमा स्कुलका किताब ("keine Schulbücher!") नलिइने स्पष्ट लेखिएको छ। त्यसैले कुनै विज्ञापन मिल्दैन (0)।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Farah spricht B1-Deutsch, hat am Montagnachmittag frei und möchte ehrenamtlich älteren Menschen etwas vorlesen.',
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
              de: 'Tag-, Zielgruppen- & B1-Passung',
              en: 'Monday afternoon, seniors & B1 volunteer match',
              ne: 'सोमबार दिउँसो, वृद्धवृद्धा र B1 स्वयंसेवक मिलान',
            },
            evidence: 'Haben Sie am Montag- oder Donnerstagnachmittag zwei Stunden Zeit? Unsere älteren Bewohnerinnen und Bewohner freuen sich über freundliche Freiwillige, die aus der Tageszeitung oder aus Kurzgeschichten vorlesen und ein bisschen plaudern. Gute Deutschkenntnisse (ab B1) genügen',
            explain: {
              en: 'Ad (c) looks for volunteer readers on Monday or Thursday afternoons at the senior residence, and B1 German is explicitly enough.',
              ne: 'विज्ञापन (c) मा सोमबार वा बिहीबार दिउँसो वृद्धाश्रममा पढेर सुनाउने स्वयंसेवक खोजिएको छ, र B1 जर्मन स्तर पुग्ने लेखिएको छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Herr Seidel möchte am Samstagvormittag zusammen mit seiner siebenjährigen Tochter draußen im Stadtteil Gemüse anpflanzen.',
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
              de: 'Familien- & Zeit-Passung (Samstagvormittag + Kinder willkommen)',
              en: 'Saturday-morning family gardening match',
              ne: 'शनिबार बिहान परिवारसहित बगैँचामा काम गर्ने मिलान',
            },
            evidence: 'Lieben Sie frische Luft, Kräuter und eigenes Gemüse? ... Wir treffen uns jeden Samstag von 9:30 bis 12:30 Uhr. Gartengeräte sind vorhanden, alle Altersgruppen sind willkommen – Kinder dürfen gern mithelfen!',
            explain: {
              en: 'Ad (e) meets every Saturday morning (9:30–12:30) to grow herbs and vegetables in the neighborhood garden, and explicitly welcomes children to help.',
              ne: 'विज्ञापन (e) हरेक शनिबार बिहान (९:३०–१२:३०) टोलको बगैँचामा तरकारी रोप्ने समूह हो, जहाँ बालबालिकाले पनि सघाउन पाउँछन्।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Nora hat das Niveau A2 und sucht einen kostenlosen Treff am Dienstagabend, um mit anderen auf Deutsch zu sprechen.',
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
            trapTag: {
              de: 'Abend-, Preis- & Niveau-Passung (Dienstagabend, gratis, ab A2)',
              en: 'Tuesday-evening, free & A2 conversation match',
              ne: 'मङ्गलबार साँझ, निःशुल्क र A2 कुराकानी मिलान',
            },
            evidence: 'Möchten Sie locker Deutsch sprechen üben und nette Menschen aus dem Viertel kennenlernen? Jeden Dienstagabend von 18:30 bis 20:30 Uhr treffen wir uns im Kulturcafé „Leuchtturm“. Teilnahme komplett kostenlos, Sprachniveau ab A2 empfohlen.',
            explain: {
              en: 'Ad (b) is a completely free German conversation club meeting every Tuesday evening (18:30–20:30) for learners from A2 level upward.',
              ne: 'विज्ञापन (b) हरेक मङ्गलबार साँझ (१८:३०–२०:३०) हुने पूरै निःशुल्क जर्मन कुराकानी क्लब हो, जुन A2 स्तरदेखि माथिका लागि उपयुक्त छ।',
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
          'An diesem Freitagnachmittag gibt es im Bürgerhaus Ostertor einen kostenlosen Büchertausch mit Sprachcafé. Sie möchten Ihren Freund Samir dazu einladen. Schreiben Sie eine SMS an Samir (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Laden Sie Samir ein und schreiben Sie, wann und wo das Treffen ist.',
            en: 'Invite Samir and say when and where the event takes place.',
            ne: 'समिरलाई निम्तो दिनुहोस् अनि कार्यक्रम कहिले र कहाँ छ भनेर लेख्नुहोस्।',
          },
          {
            de: 'Schreiben Sie kurz, warum es sich lohnt (zum Beispiel kostenlos, Deutsch üben).',
            en: 'Briefly explain why it is worth coming (e.g., free, practicing German).',
            ne: 'त्यहाँ जानु किन राम्रो छ (जस्तै निःशुल्क छ, जर्मन अभ्यास गर्न पाइन्छ) छोटकरीमा लेख्नुहोस्।',
          },
          {
            de: 'Bitten Sie Samir, zwei eigene Bücher zum Tauschen mitzubringen.',
            en: 'Ask Samir to bring two of his own books to swap.',
            ne: 'समिरलाई साट्नका लागि आफ्ना दुईवटा किताब लिएर आउन अनुरोध गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover all three bullets clearly: time + place on Friday afternoon, why the free event is great, and asking Samir to bring two books.',
            ne: 'तीनै बुँदा स्पष्ट पूरा गर्नुहोस्: शुक्रबार दिउँसोको समय र ठाउँ, निःशुल्क कार्यक्रमको फाइदा, अनि दुईवटा किताब ल्याउन अनुरोध।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Form',
            en: 'Keep friendly informal SMS tone throughout ("Hallo Samir,", "hast du", "bring ... mit", "LG Lakshmi").',
            ne: 'साथीलाई मिल्ने स्वाभाविक अनौपचारिक SMS शैली ("Hallo Samir,", "hast du", "bring ... mit", "LG Lakshmi") कायम राख्नुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau · ca. 20–30 Wörter',
            en: 'Use clean A2 clauses (e.g., separable verb "bring ... mit", relative/subordinate clause with verb at the end) and aim for ~30–38 words.',
            ne: 'छुट्टिने क्रिया ("bring ... mit") र उपवाक्यको अन्त्यमा क्रिया राख्ने नियम शुद्ध राखी करिब ३०–३८ शब्द लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Samir,\nhast du am Freitag um 16 Uhr Zeit? Im Bürgerhaus Ostertor gibt es einen kostenlosen Büchertausch mit Sprachcafé, wo wir super Deutsch üben können! Bitte bring zwei Bücher zum Tauschen mit. Kommst du mit?\nLG Lakshmi',
          marks: [
            ['Hallo Samir,', 'clue'],
            ['am Freitag um 16 Uhr', 'answer'],
            ['Im Bürgerhaus Ostertor gibt es einen kostenlosen Büchertausch mit Sprachcafé, wo wir super Deutsch üben können!', 'answer'],
            ['Bitte bring zwei Bücher zum Tauschen mit.', 'answer'],
            ['LG Lakshmi', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (38 words): Warm informal SMS style for a friend, exact day/time/place (Friday 16:00, Bürgerhaus Ostertor), clear reason (free + great German practice with correct verb-final order after "wo"), clear polite request for two books ("bring ... mit"), and a friendly sign-off.',
            ne: 'पूरा १०/१० (३८ शब्द): साथीलाई मिल्ने न्यानो अनौपचारिक SMS शैली, स्पष्ट दिन-समय-ठाउँ (शुक्रबार १६ बजे, ब्युर्गरहाउस), निःशुल्क र जर्मन अभ्यासको कारण ("wo" पछि क्रिया अन्त्यमा), दुईवटा किताब ल्याउने स्पष्ट अनुरोध, र सही अन्त्य छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Samir,\nam Freitag gibt es ein Sprachcafé, weil es ist sehr schön und kostenlos. Kannst du kommen? Wir treffen uns dort.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrter Samir,', 'trap'],
            ['weil es ist sehr schön und kostenlos.', 'trap'],
            ['Wir treffen uns dort.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (26 words): Uses overly formal greeting and closing for a friend, puts the verb in the wrong spot after "weil" ("ist" must go to the end), leaves out the clock time and exact location ("dort"), completely skips asking Samir to bring two books, and forgets her own name.',
            ne: '६,५/१० मा झर्छ (२६ शब्द): साथीलाई धेरै औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि क्रिया अन्त्यमा राखेन, ठोस समय र ठाउँ नलेखी "dort" मात्र भन्यो, दुईवटा किताब ल्याउन भन्न पूरै छुटायो, अनि आफ्नो नाम लेखेन।',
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
          'Sie haben in der Stadtbibliothek Ost zwei Bücher für die Deutschprüfung ausgeliehen, aber Sie brauchen sie noch länger zum Lernen. Schreiben Sie eine E-Mail an Frau Neumann von der Stadtbibliothek Ost (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Schreiben Sie, welche Bücher Sie ausgeliehen haben und warum Sie sie noch brauchen.',
            en: 'Write which books you borrowed and why you still need them.',
            ne: 'तपाईंले कुन किताबहरू सापटी लिनुभएको हो र अझै किन चाहिन्छ भनेर लेख्नुहोस्।',
          },
          {
            de: 'Bitten Sie Frau Neumann, die Ausleihfrist um zwei Wochen zu verlängern.',
            en: 'Ask Frau Neumann to extend the loan period by two weeks.',
            ne: 'फ्राउ नोइमानलाई किताब राख्ने म्याद दुई हप्ता थपिदिन अनुरोध गर्नुहोस्।',
          },
          {
            de: 'Fragen Sie, ob das möglich ist und wie hoch die Verspätungsgebühr wäre.',
            en: 'Ask whether an extension is possible and how high the late fee would be.',
            ne: 'म्याद थप्न मिल्छ कि मिल्दैन र ढिलो भएमा जरिवाना कति लाग्छ भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Include all three required points: the two German exam books + study reason, polite request for a 2-week extension, and both questions (possibility + late fee).',
            ne: 'तीनै बुँदा पूरा गर्नुहोस्: दुईवटा जर्मन परीक्षा किताब र पढाइको कारण, दुई हप्ता म्याद थप्ने अनुरोध, अनि सम्भावना र ढिलाइ शुल्कबारे दुवै प्रश्न।',
          },
          {
            criterion: 'Kommunikative Gestaltung · Sie-Form',
            en: 'Keep polite formal "Sie" consistently from greeting ("Sehr geehrte Frau Neumann,") to closing ("Mit freundlichen Grüßen" + full name).',
            ne: 'सुरु ("Sehr geehrte Frau Neumann,") देखि अन्त्य ("Mit freundlichen Grüßen" + पूरा नाम) सम्म औपचारिक "Sie" एकरूप राख्नुहोस्।',
          },
          {
            criterion: 'Wortschatz & Korrektheit · ca. 30–40 Wörter',
            en: 'Use polite "Könnten Sie ..." and clean indirect questions ("ob das möglich ist und wie hoch ... wäre") around 40–50 words.',
            ne: 'विनम्र "Könnten Sie ..." र शुद्ध अप्रत्यक्ष प्रश्न ("ob das möglich ist und wie hoch ... wäre") चलाउँदै करिब ४०–५० शब्द लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrte Frau Neumann,\n\nich habe bei Ihnen zwei Bücher für die Deutschprüfung ausgeliehen und brauche sie noch zum Lernen. Könnten Sie die Ausleihfrist bitte um zwei Wochen verlängern? Bitte sagen Sie mir kurz, ob das möglich ist und wie hoch die Verspätungsgebühr wäre.\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrte Frau Neumann,', 'clue'],
            ['zwei Bücher für die Deutschprüfung ausgeliehen und brauche sie noch zum Lernen.', 'answer'],
            ['Könnten Sie die Ausleihfrist bitte um zwei Wochen verlängern?', 'answer'],
            ['ob das möglich ist und wie hoch die Verspätungsgebühr wäre.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (49 words): Clean formal "Sie" register from greeting to full-name sign-off, specifies both the two German exam books and why she still needs them, politely requests a two-week extension, and handles both indirect questions ("ob ... ist" and "wie hoch ... wäre") with accurate verb-final order.',
            ne: 'पूरा १०/१० (४९ शब्द): पूरा नामसहित सफा औपचारिक "Sie" शैली, दुईवटा जर्मन परीक्षा किताब र पढाइको कारण स्पष्ट छ, दुई हप्ता म्याद थप्ने विनम्र अनुरोध छ, अनि मिल्ने-नमिल्ने र ढिलाइ शुल्क दुवै सोध्ने शुद्ध अप्रत्यक्ष प्रश्न छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Frau Neumann,\n\nich habe Bücher aus der Bibliothek und möchte sie noch länger behalten. Kannst du die Bücher bitte verlängern? Ich gebe sie bald zurück.\n\nTschüss\nLakshmi',
          marks: [
            ['Hallo Frau Neumann,', 'trap'],
            ['Bücher aus der Bibliothek', 'trap'],
            ['Kannst du die Bücher bitte verlängern?', 'trap'],
            ['Tschüss', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (28 words): Breaks formal register by mixing "Frau Neumann" with informal "Kannst du" and "Tschüss", fails to specify the German exam books or the two-week extension length, completely omits asking about late fees, and leaves out her surname.',
            ne: '६,५/१० मा झर्छ (२८ शब्द): "Frau Neumann" सँग अनौपचारिक "Kannst du" र "Tschüss" मिसायो, जर्मन परीक्षा किताब र दुई हप्ताको अवधि खुलाएन, ढिलाइ शुल्कबारे प्रश्न पूरै छुटायो र थर लेखेन।',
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
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Ehrenamt, Bibliothek & Stadtteil“. Stellen Sie Ihrer Partnerin oder Ihrem Partner vier Fragen und antworten Sie auf ihre oder seine Fragen.',
        promptTitle: 'Vier Wortkarten: Ehrenamt, Bibliothek & Stadtteil',
        cards: [
          {
            head: 'Karte 1 · Bibliothek',
            prompt: 'Bücher / Ausweis / Lernen',
            cue: 'Gehen Sie oft in die Bibliothek? Was leihen Sie dort aus?',
          },
          {
            head: 'Karte 2 · Nachbarschaft',
            prompt: 'Nachbarn / Haus / Kontakt',
            cue: 'Wie ist der Kontakt zu Ihren Nachbarn? Sprechen Sie oft miteinander?',
          },
          {
            head: 'Karte 3 · Sprachcafé',
            prompt: 'Deutsch üben / Leute treffen',
            cue: 'Waren Sie schon einmal in einem Sprachcafé? Wie fanden Sie es?',
          },
          {
            head: 'Karte 4 · Ehrenamt / Helfen',
            prompt: 'Freiwillig helfen / Verein / Stadtteil',
            cue: 'Helfen Sie manchmal ehrenamtlich oder unterstützen Sie andere Menschen?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Hallo! Ich beginne gern mit Karte eins: Gehen Sie oft in die Bibliothek, und was leihen Sie dort meistens aus?',
            en: 'Hello! I’ll start with card one: Do you often go to the library, and what do you usually borrow there?',
            ne: 'नमस्ते! म कार्ड एकबाट सुरु गर्छु: तपाईं प्रायः लाइब्रेरी जानुहुन्छ, अनि त्यहाँबाट धेरैजसो के सापटी लिनुहुन्छ?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Und wie ist es mit dem Thema Ehrenamt und Helfen? Engagieren Sie sich manchmal freiwillig in Ihrem Stadtteil?',
            en: 'And what about volunteering and helping? Do you sometimes volunteer in your neighborhood?',
            ne: 'अनि स्वयंसेवा र सहयोगबारे नि? तपाईं कहिलेकाहीँ आफ्नो टोलमा स्वयंसेवा गर्नुहुन्छ?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Waren Sie eigentlich schon einmal in einem Sprachcafé, um Deutsch zu üben?',
            en: 'Have you ever been to a language café to practice German?',
            ne: 'तपाईं कहिल्यै जर्मन अभ्यास गर्न स्प्राखक्याफे जानुभएको छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Guten Tag! Ich fange mit dem Thema Bibliothek an: Gehen Sie oft in die Bibliothek, und was leihen Sie dort aus?',
            marks: [
              ['Gehen Sie oft in die Bibliothek, und was leihen Sie dort aus?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, ich gehe fast jede Woche in die Stadtbibliothek Ost, weil es im zweiten Stock sehr ruhig zum Lernen ist. Meistens leihe ich dort Übungsbücher für die Deutschprüfung und manchmal einen leichten Roman aus. Und wie ist Ihre Nachbarschaft – haben Sie guten Kontakt zu Ihren Nachbarn?',
            marks: [
              ['ich gehe fast jede Woche in die Stadtbibliothek Ost, weil es im zweiten Stock sehr ruhig zum Lernen ist.', 'answer'],
              ['haben Sie guten Kontakt zu Ihren Nachbarn?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Ja, zum Glück! Neben mir wohnt eine sehr nette ältere Dame, und wir reden fast jeden Tag kurz im Treppenhaus. Waren Sie eigentlich schon einmal in einem Sprachcafé?',
            marks: [
              ['Waren Sie eigentlich schon einmal in einem Sprachcafé?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Oh ja, ich gehe fast jeden Donnerstag ins Sprachcafé im Bürgerhaus Ostertor! Dort kann man bei einer Tasse Tee ganz entspannt Deutsch sprechen und viele nette Leute aus dem Viertel kennenlernen. Übernehmen Sie eigentlich selbst ein Ehrenamt oder helfen Sie manchmal im Stadtteil mit?',
            marks: [
              ['ich gehe fast jeden Donnerstag ins Sprachcafé im Bürgerhaus Ostertor!', 'answer'],
              ['Übernehmen Sie eigentlich selbst ein Ehrenamt oder helfen Sie manchmal im Stadtteil mit?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Ja, sehr gern! Am Montag kaufe ich manchmal für meine Nachbarin ein, und am Wochenende flicke ich ab und zu alte Fahrräder im Reparatur-Treff.',
            marks: [
              ['kaufe ich manchmal für meine Nachbarin ein', 'clue'],
              ['flicke ich ab und zu alte Fahrräder', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Das finde ich wunderbar! Ich helfe auch gern beim monatlichen Kleidertausch im Bürgerhaus, weil man dabei etwas Sinnvolles für die Nachbarschaft tut.',
            marks: [
              ['helfe auch gern beim monatlichen Kleidertausch im Bürgerhaus, weil man dabei etwas Sinnvolles für die Nachbarschaft tut.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Turn each keyword card into a complete question ("Sprachcafé" -> "Waren Sie schon einmal in einem Sprachcafé?"), answer in 2 connected sentences with a "weil"-reason or short detail, and keep polite "Sie" steady across all four cards.',
          ne: 'हरेक कार्डको शब्दबाट पूरा प्रश्न बनाउनुहोस् ("Sprachcafé" -> "Waren Sie schon einmal in einem Sprachcafé?"), "weil" कारण वा सानो विवरणसहित २ जोडिएका वाक्यमा जवाफ दिनुहोस्, अनि चारै कार्डमा "Sie" एकरूप राख्नुहोस्।',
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
        promptTitle: 'Thema: Was gibt es in Ihrem Stadtteil?',
        cards: [
          {
            head: 'Punkt 1 · Bibliothek / Treffpunkt',
            prompt: 'Stadtbibliothek, Bürgerhaus, Sprachcafé',
            cue: 'In meinem Stadtteil gibt es …',
          },
          {
            head: 'Punkt 2 · Nachbarn',
            prompt: 'Hausgemeinschaft, Gespräche, miteinander reden',
            cue: 'Meine Nachbarn sind …, und wir …',
          },
          {
            head: 'Punkt 3 · Lieblingsort',
            prompt: 'Leseecke, Stadtteilgarten, Café oder Park',
            cue: 'Mein Lieblingsort im Viertel ist …, weil …',
          },
          {
            head: 'Punkt 4 · Wie man anderen hilft',
            prompt: 'Einkaufen, Kleidertausch, Bücher teilen, Ehrenamt',
            cue: 'Wenn jemand Hilfe braucht, …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Bitte erzählen Sie uns: Was gibt es in Ihrem Stadtteil?',
            en: 'Please tell us: What is there in your neighborhood?',
            ne: 'कृपया हामीलाई भन्नुहोस्: तपाईंको टोलमा के-के सुविधा र ठाउँहरू छन्?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha! Noch eine kurze Frage: Was gefällt Ihnen an Ihrem Stadtteil besser – dass es dort viele Angebote gibt, oder dass man seine Nachbarn persönlich kennt?',
            en: 'Thank you, Ms. Shrestha! One quick question: What do you like better about your neighborhood — having lots of community activities, or knowing your neighbors personally?',
            ne: 'धन्यवाद, श्रेष्ठ जी! एउटा छोटो प्रश्न: तपाईंलाई आफ्नो टोलमा धेरै कार्यक्रमहरू हुनु बढी मन पर्छ कि छिमेकीहरूसँग व्यक्तिगत चिनजान हुनु?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, Sie sind jetzt dran. Erzählen Sie bitte: Was gibt es in Ihrem Stadtteil?',
            marks: [
              ['Was gibt es in Ihrem Stadtteil?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Was es in meinem Stadtteil gibt“. Ich wohne im Stadtteil Ostertor, und direkt bei uns um die Ecke gibt es die Stadtbibliothek Ost und ein lebendiges Bürgerhaus mit einem tollen Sprachcafé am Donnerstag. Meine Nachbarn im Haus sind sehr freundlich und hilfsbereit – wir grüßen uns jeden Tag im Treppenhaus, nehmen Pakete füreinander an und trinken im Sommer manchmal zusammen Tee im Hof. Mein absoluter Lieblingsort im Viertel ist die ruhige Leseecke im zweiten Stock der Bibliothek, weil ich dort ungestört für meinen Deutschkurs lernen kann. Und wenn jemand im Viertel Hilfe braucht, packen viele mit an: Ich helfe zum Beispiel einmal im Monat beim kostenlosen Kleidertausch und bringe älteren Nachbarn manchmal Einkäufe mit.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['gibt es die Stadtbibliothek Ost und ein lebendiges Bürgerhaus', 'answer'],
              ['Meine Nachbarn im Haus sind sehr freundlich und hilfsbereit', 'answer'],
              ['Mein absoluter Lieblingsort im Viertel ist die ruhige Leseecke', 'answer'],
              ['helfe zum Beispiel einmal im Monat beim kostenlosen Kleidertausch', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Was gefällt Ihnen an Ihrem Stadtteil besser – dass es viele Angebote gibt, oder dass man seine Nachbarn persönlich kennt?',
            marks: [
              ['viele Angebote gibt, oder dass man seine Nachbarn persönlich kennt?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Beides ist schön, aber am wichtigsten ist mir, dass man seine Nachbarn persönlich kennt. Weil ich weit weg von meiner Familie in Nepal wohne, fühle ich mich in einem Viertel mit freundlichen Nachbarn sofort ein bisschen wie zu Hause.',
            marks: [
              ['am wichtigsten ist mir, dass man seine Nachbarn persönlich kennt.', 'answer'],
              ['Weil ich weit weg von meiner Familie in Nepal wohne', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'With 0 minutes of prep time, launch straight into "Mein Thema ist …" and cover all four mindmap spokes in smooth order (library/center, neighbors, favorite spot, helping others). In the examiner’s follow-up, pick a clear side and give a personal "weil"-reason.',
          ne: 'तयारी समय शून्य हुने भएकाले सीधै "Mein Thema ist …" बाट सुरु गरी चारै बुँदा (लाइब्रेरी/भेट्ने ठाउँ, छिमेकी, मनपर्ने ठाउँ, अरूलाई सघाउने तरिका) क्रमशः जोडेर बोल्नुहोस्। परीक्षकको थप प्रश्नमा स्पष्ट रोजाइ र व्यक्तिगत "weil" कारण दिनुहोस्।',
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
          'Sie und Ihre Partnerin oder Ihr Partner möchten am Freitag gemeinsam beim Aufbau für den Kleidertausch im Bürgerhaus Ostertor helfen. Finden Sie anhand Ihres Kalenders eine gemeinsame Uhrzeit und sprechen Sie ab, was jede Person mitbringt.',
        promptTitle: 'Ihr Terminkalender: Freitag – Aufbau für den Kleidertausch im Bürgerhaus',
        cards: [
          {
            head: '09:00 – 12:30 Uhr · Belegt',
            prompt: 'Deutschkurs in der Sprachschule',
            cue: 'Absagen: Vormittags um 11 Uhr kann ich leider nicht, weil …',
          },
          {
            head: '13:00 – 14:15 Uhr · Belegt',
            prompt: 'Bücher in der Stadtbibliothek Ost abgeben & Mittagessen',
            cue: 'Absagen: Um 13 Uhr 30 geht es noch nicht, da muss ich …',
          },
          {
            head: '14:30 – 17:00 Uhr · FREI',
            prompt: 'Zeit für den Aufbau beim Kleidertausch im Bürgerhaus',
            cue: 'Vorschlagen: Wie wäre es ab 14 Uhr 30 oder um 15 Uhr?',
          },
          {
            head: 'Ab 17:30 Uhr · Belegt',
            prompt: 'Abendessen mit den Mitbewohnern in der WG',
            cue: 'Grenze & Mitbringsel: Ab 17 Uhr 30 muss ich leider weg. Ich kann … mitbringen!',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wir wollen am Freitag zusammen beim Aufbau für den Kleidertausch im Bürgerhaus helfen. Passt es dir schon vormittags um 11 Uhr?',
            en: 'Hi Lakshmi! We want to help set up the clothing swap at the community house together on Friday. Does 11 AM in the morning work for you?',
            ne: 'नमस्ते लक्ष्मी! शुक्रबार हामी सँगै ब्युर्गरहाउसमा कपडा साट्ने कार्यक्रम मिलाउन सघाउने हो नि। के तिमीलाई बिहान ११ बजे नै मिल्छ?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Um 14 Uhr 30 bin ich leider noch kurz auf dem Weg von der Arbeit, aber um 15 Uhr bin ich direkt am Bürgerhaus. Geht 15 Uhr für dich?',
            en: 'At 2:30 PM I’m still on my way back from work, but at 3 PM I’ll be right at the community house. Does 3 PM work for you?',
            ne: 'दिउँसो २:३० बजे त म कामबाट फर्कँदै हुन्छु, तर ३ बजे सिधै ब्युर्गरहाउसमा पुग्छु। तिमीलाई ३ बजे मिल्छ?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Super! Und was sollen wir für den Aufbau und die Pause mitbringen? Ich kann Becher, Klebeband und Schilder für die Kleidergrößen mitbringen – was meinst du?',
            en: 'Great! And what should we bring for setup and the break? I can bring cups, tape, and signs for clothing sizes — what do you think?',
            ne: 'राम्रो! अनि तयारी र खाजा समयका लागि हामी के-के लिएर जाऊँ? म कप, टेप र लुगाको साइज लेख्ने बोर्ड ल्याउँछु — तिमीलाई कस्तो लाग्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wann sollen wir am Freitag beim Aufbau für den Kleidertausch im Bürgerhaus helfen? Hast du schon vormittags um 11 Uhr Zeit?',
            marks: [
              ['schon vormittags um 11 Uhr Zeit?', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, Jonas, um 11 Uhr kann ich leider nicht, weil ich bis halb eins Deutschkurs habe. Und von 13 Uhr bis Viertel nach zwei muss ich erst noch meine Bücher in der Stadtbibliothek abgeben und kurz etwas essen. Wie wäre es ab 14 Uhr 30?',
            marks: [
              ['um 11 Uhr kann ich leider nicht, weil ich bis halb eins Deutschkurs habe.', 'answer'],
              ['Wie wäre es ab 14 Uhr 30?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Hm, um 14 Uhr 30 sitze ich leider noch in der Straßenbahn auf dem Weg von der Arbeit. Aber um 15 Uhr bin ich sicher am Bürgerhaus! Passt 15 Uhr für dich?',
            marks: [
              ['um 14 Uhr 30 sitze ich leider noch in der Straßenbahn', 'trap'],
              ['um 15 Uhr bin ich sicher am Bürgerhaus!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 15 Uhr passt super! Ab 17 Uhr 30 muss ich zwar wieder zu Hause sein, weil ich mit meiner WG zusammen koche, aber zwei Stunden reichen locker für die Tische und Kleiderstangen. Wollen wir noch absprechen, was jeder von uns mitbringt?',
            marks: [
              ['15 Uhr passt super!', 'answer'],
              ['Ab 17 Uhr 30 muss ich zwar wieder zu Hause sein', 'clue'],
              ['was jeder von uns mitbringt?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Sehr gute Idee! Ich habe zu Hause noch dickes Klebeband, Pappbecher und Schilder für die Kleidergrößen – das packe ich alles in meinen Rucksack. Was möchtest du mitbringen?',
            marks: [
              ['Klebeband, Pappbecher und Schilder für die Kleidergrößen', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Perfekt! Dann bringe ich zwanzig Kleiderbügel und eine große Thermoskanne mit heißem Tee für unser Helfer-Team mit. Also abgemacht: Freitag um 15 Uhr vor dem Eingang vom Bürgerhaus Ostertor!',
            marks: [
              ['zwanzig Kleiderbügel und eine große Thermoskanne mit heißem Tee', 'answer'],
              ['Freitag um 15 Uhr vor dem Eingang vom Bürgerhaus Ostertor!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Do not accept a busy slot! Politely decline 11:00 with your calendar reason ("weil ..."), suggest your free window (14:30–17:00), compromise on 15:00 while noting your 17:30 limit, and clearly divide what each person brings before closing with a crisp confirmation.',
          ne: 'व्यस्त समयमा कहिल्यै "हुन्छ" नभन्नुहोस्! क्यालेन्डरको कारण ("weil ...") दिएर ११ बजे विनम्र अस्वीकार गर्नुहोस्, आफ्नो खाली समय (१४:३०–१७:००) प्रस्ताव गर्नुहोस्, १७:३० को सीमा बताउँदै १५ बजे पक्का गर्नुहोस्, अनि अन्त्यमा कसले के ल्याउने र भेट्ने समय-ठाउँ स्पष्ट टुङ्ग्याउनुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_19
