// Goethe-Zertifikat A1 (Start Deutsch 1) — Complete 11-Teil Exam Walkthrough.
// 100% original contemporary German exam items strictly calibrated to the Goethe A1 Wortliste (~650 words),
// official audio play limits (T1: 2x, T2: 1x, T3: 2x), authentic distractor traps, and 3-color verbatim marks.

export const WALKTHROUGH_A1 = {
  // ═══════════════════════════════════════════════════════════════════════════
  // HÖREN — 3 Teile (T1: 2x MC3 · T2: 1x R/F · T3: 2x MC3)
  // ═══════════════════════════════════════════════════════════════════════════
  hoeren: [
    {
      teil: 1,
      title: 'Alltagsgespräche',
      plays: 2,
      preReadSec: 15,
      transferMin: 5,
      directionsDe: 'Sie hören ein kurzes Gespräch zweimal. Lesen Sie zuerst die Aufgaben und kreuzen Sie dann die richtige Lösung an: a, b oder c.',
      scenario: {
        de: 'Im Kleidergeschäft: Eine Kundin sucht eine Jacke',
        en: 'In a clothing shop: a customer is looking for a jacket',
        ne: 'कपडा पसलमा: एक ग्राहक ज्याकेट खोज्दै छिन्',
      },
      turns: [
        {
          speaker: 'Kundin',
          gender: 'female',
          de: 'Entschuldigung, wie viel kostet die blaue Jacke hier?',
          marks: [
            ['blaue Jacke', 'clue'],
          ],
        },
        {
          speaker: 'Verkäufer',
          gender: 'male',
          de: 'Einen Moment, bitte. Sonst kostet sie 69 Euro. Letzte Woche hat sie 59 Euro gekostet, aber heute kostet sie nur 49 Euro.',
          marks: [
            ['Sonst', 'clue'],
            ['69 Euro', 'trap'],
            ['Letzte Woche', 'clue'],
            ['59 Euro', 'trap'],
            ['heute', 'clue'],
            ['nur 49 Euro', 'answer'],
          ],
        },
        {
          speaker: 'Kundin',
          gender: 'female',
          de: 'Oh, 49 Euro ist super! Haben Sie die Jacke auch in Größe M? Hier ist nur S.',
          marks: [
            ['Größe M', 'clue'],
            ['nur S', 'trap'],
          ],
        },
        {
          speaker: 'Verkäufer',
          gender: 'male',
          de: 'In Blau leider nicht mehr. In Grün haben wir nur Größe L, aber in Schwarz gibt es noch Größe M.',
          marks: [
            ['In Blau leider nicht mehr', 'trap'],
            ['In Grün haben wir nur Größe L', 'trap'],
            ['in Schwarz gibt es noch Größe M', 'answer'],
          ],
        },
        {
          speaker: 'Kundin',
          gender: 'female',
          de: 'Schade, Blau gefällt mir besser. Aber Schwarz ist auch schön. Gut, ich nehme die schwarze Jacke in M.',
          marks: [
            ['Blau gefällt mir besser', 'trap'],
            ['ich nehme die schwarze Jacke in M', 'answer'],
          ],
        },
        {
          speaker: 'Verkäufer',
          gender: 'male',
          de: 'Gern! Die Kasse ist gleich dort links.',
          marks: [],
        },
      ],
      questions: [
        {
          num: 1,
          format: 'mc3',
          prompt: 'Was kostet die Jacke heute?',
          options: [
            { key: 'a', text: '49 Euro.' },
            { key: 'b', text: '59 Euro.' },
            { key: 'c', text: '69 Euro.' },
          ],
          answer: 'a',
          trapTag: {
            de: 'Korrektur- & Zahlen-Falle',
            en: 'Price-change & number trap',
            ne: 'मूल्य परिवर्तन र अङ्कको जाल',
          },
          whyOptions: {
            a: {
              en: 'Correct: "aber heute kostet sie nur 49 Euro" matches "heute" in the question.',
              ne: 'सही: "aber heute kostet sie nur 49 Euro" ले आजको मूल्य ठ्याक्कै ४९ युरो भन्छ।',
            },
            b: {
              en: 'Trap: 59 Euro was last week’s price ("Letzte Woche"), not today’s.',
              ne: 'जाल: ५९ युरो गत हप्ताको मूल्य हो ("Letzte Woche"), आजको होइन।',
            },
            c: {
              en: 'Trap: 69 Euro is the usual price ("Sonst"), said first to catch early clickers.',
              ne: 'जाल: ६९ युरो सामान्य मूल्य हो ("Sonst"), पहिला सुन्नेबित्तिकै झुक्किन बनाएको हो।',
            },
          },
          evidence: 'aber heute kostet sie nur 49 Euro.',
          decodeNote: {
            en: 'In A1 Part 1, all three numbers are often spoken. Track the time word ("sonst", "letzte Woche", "heute") — never grab the first number.',
            ne: 'A1 भाग १ मा प्रायः तीनै अङ्क अडियोमा आउँछन्। समय बुझाउने शब्द ("sonst", "letzte Woche", "heute") सुन्नुहोस् — पहिलो अङ्कमै टिक नलगाउनुहोस्।',
          },
        },
        {
          num: 2,
          format: 'mc3',
          prompt: 'Welche Jacke kauft die Frau?',
          options: [
            { key: 'a', text: 'Die blaue Jacke.' },
            { key: 'b', text: 'Die grüne Jacke.' },
            { key: 'c', text: 'Die schwarze Jacke.' },
          ],
          answer: 'c',
          trapTag: {
            de: 'Wunsch-vs.-Fakt-Falle',
            en: 'Preference vs. actual choice trap',
            ne: 'मन परेको र किनेको कुराको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: She asks about blue and says she likes it more, but blue in M is sold out ("leider nicht mehr").',
              ne: 'जाल: उनले पहिला निलो सोधिन् र निलो बढी मन पर्छ भनिन्, तर M साइज सकिएको छ ("leider nicht mehr")।',
            },
            b: {
              en: 'Trap: Green is only available in size L, so she does not pick it.',
              ne: 'जाल: हरियो L साइजमा मात्र छ, त्यसैले उनले त्यो लिइनन्।',
            },
            c: {
              en: 'Correct: "Gut, ich nehme die schwarze Jacke in M" confirms what she actually buys.',
              ne: 'सही: "Gut, ich nehme die schwarze Jacke in M" ले उनले कालो ज्याकेट किनेको पक्का गर्छ।',
            },
          },
          evidence: 'Gut, ich nehme die schwarze Jacke in M.',
          decodeNote: {
            en: 'Watch for "leider nicht mehr" and "aber". What a speaker wants at the start is often not what they choose at the end.',
            ne: '"leider nicht mehr" र "aber" सुन्दा चनाखो हुनुहोस्। सुरुमा मन परेको कुरा र अन्त्यमा किनेको कुरा फरक हुन्छ।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1 · Pre-read (15s)', ne: '१ · पहिल्यै पढ्ने (१५ से.)' },
          en: 'Underline the question word ("Was kostet … heute?", "Welche … kauft?") so you ignore past prices and wishes.',
          ne: 'प्रश्नको मुख्य शब्द ("heute", "kauft") चिन्नुहोस् — पुरानो मूल्य वा इच्छामा नअलमलिनुहोस्।',
        },
        {
          label: { en: '2 · Play 1 (Map)', ne: '२ · पहिलो सुनुवाइ' },
          en: 'Cross out rejected options the moment you hear "sonst", "leider nicht mehr", or "nur L".',
          ne: '"sonst", "leider nicht mehr" वा "nur L" सुन्नेबित्तिकै गलत विकल्प काटिहाल्नुहोस्।',
        },
        {
          label: { en: '3 · Play 2 (Verify)', ne: '३ · दोस्रो सुनुवाइ' },
          en: 'Use the second play to double-check final words like "aber heute" and "ich nehme" before locking in your answer.',
          ne: 'दोस्रो पटक सुन्दा "aber heute" र "ich nehme" जस्ता अन्तिम निर्णयका शब्द फेरि पक्का गर्नुहोस्।',
        },
      ],
    },
    {
      teil: 2,
      title: 'Durchsagen',
      plays: 1,
      preReadSec: 15,
      transferMin: 5,
      directionsDe: 'Sie hören eine Durchsage am Bahnhof nur einmal. Lesen Sie zuerst die Sätze und kreuzen Sie an: Richtig oder Falsch.',
      scenario: {
        de: 'Am Hauptbahnhof: Durchsage für den Zug nach Hamburg',
        en: 'At the main station: announcement for the train to Hamburg',
        ne: 'मुख्य रेल स्टेशनमा: ह्याम्बर्ग जाने रेलको घोषणा',
      },
      turns: [
        {
          speaker: 'Durchsage',
          gender: 'female',
          de: 'Achtung, eine Information für die Fahrgäste nach Hamburg! Der Zug ICE 582 nach Hamburg, Abfahrt 14 Uhr 15, fährt heute nicht von Gleis 7 ab.',
          marks: [
            ['Abfahrt 14 Uhr 15', 'clue'],
            ['nicht von Gleis 7 ab', 'trap'],
          ],
        },
        {
          speaker: 'Durchsage',
          gender: 'female',
          de: 'Der Zug fährt heute von Gleis 4 ab. Er hat leider 20 Minuten Verspätung und fährt erst um 14 Uhr 35 ab. Bitte gehen Sie jetzt zu Gleis 4.',
          marks: [
            ['von Gleis 4 ab', 'answer'],
            ['20 Minuten Verspätung', 'clue'],
            ['erst um 14 Uhr 35 ab', 'answer'],
          ],
        },
      ],
      questions: [
        {
          num: 1,
          format: 'rf',
          prompt: 'Der Zug nach Hamburg fährt heute von Gleis 7 ab.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Falsch',
          trapTag: {
            de: 'Verneinungs- & Korrektur-Falle',
            en: 'Negation & platform-change trap',
            ne: 'नकार र प्लेटफर्म परिवर्तनको जाल',
          },
          whyOptions: {
            Richtig: {
              en: 'Trap: "Gleis 7" is spoken right after "Hamburg", but the sentence has "nicht" — it moved to Gleis 4.',
              ne: 'जाल: "Hamburg" पछि तुरुन्तै "Gleis 7" सुनिन्छ, तर त्यहाँ "nicht" छ — रेल Gleis 4 बाट छुट्छ।',
            },
            Falsch: {
              en: 'Correct: The announcement says "fährt heute nicht von Gleis 7 ab. Der Zug fährt heute von Gleis 4 ab."',
              ne: 'सही: घोषणाले "nicht von Gleis 7" भनेर आज Gleis 4 बाट छुट्ने स्पष्ट भन्छ।',
            },
          },
          evidence: 'fährt heute nicht von Gleis 7 ab. Der Zug fährt heute von Gleis 4 ab.',
          decodeNote: {
            en: 'Part 2 plays ONLY ONCE. Always wait for "nicht" before marking a number you hear.',
            ne: 'भाग २ एक पटक मात्र बज्छ। अङ्क सुन्नेबित्तिकै उत्तर नछान्नुहोस् — अगाडि वा पछाडि "nicht" छ कि पक्का सुन्नुहोस्।',
          },
        },
        {
          num: 2,
          format: 'rf',
          prompt: 'Der Zug fährt später als 14 Uhr 15 ab.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
          trapTag: {
            de: 'Zahlen- & Zeit-Falle',
            en: 'Scheduled vs. delayed time trap',
            ne: 'तोकिएको र ढिलो समयको जाल',
          },
          whyOptions: {
            Richtig: {
              en: 'Correct: 14:15 was the planned time, but with 20 minutes delay ("Verspätung") it leaves at 14:35 — later than 14:15.',
              ne: 'सही: १४:१५ तोकिएको समय थियो, तर २० मिनेट ढिला ("Verspätung") भएर १४:३५ मा छुट्छ — अर्थात् ढिलो।',
            },
            Falsch: {
              en: 'Trap: Hearing "Abfahrt 14 Uhr 15" first does not mean it leaves on time — wait for "Verspätung" and "erst um 14 Uhr 35".',
              ne: 'जाल: सुरुमा "14 Uhr 15" सुनेर समयमै छुट्छ नठान्नुहोस् — पछि "Verspätung" र "erst um 14 Uhr 35" भनिएको छ।',
            },
          },
          evidence: 'Er hat leider 20 Minuten Verspätung und fährt erst um 14 Uhr 35 ab.',
          decodeNote: {
            en: 'Know three must-have station words for A1 Part 2: "Gleis" (platform), "Abfahrt" (departure), and "Verspätung" (delay).',
            ne: 'A1 भाग २ का लागि तीन शब्द जान्नैपर्छ: "Gleis" (प्लेटफर्म), "Abfahrt" (छुट्ने समय), र "Verspätung" (ढिलाइ)।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1 · Lock targets (1×!)', ne: '१ · लक्ष्य ठम्याउने (१× मात्र!)' },
          en: 'Because Part 2 plays ONCE only, read the two statements first and hunt only for platform number ("Gleis") and departure time.',
          ne: 'भाग २ एक पटक मात्र बज्छ, त्यसैले पहिल्यै दुवै वाक्य पढेर प्लेटफर्म ("Gleis") र समय मात्र खोज्न तयार बस्नुहोस्।',
        },
        {
          label: { en: '2 · Catch "nicht" & "erst"', ne: '२ · "nicht" र "erst" समात्ने' },
          en: 'Write "G4" and "14:35" next to the question as you listen so you do not mix up the old and new numbers.',
          ne: 'सुन्दै गर्दा कागजको छेउमा "G4" र "14:35" लेखिहाल्नुहोस् — पुरानो र नयाँ अङ्क मिसिँदैन।',
        },
        {
          label: { en: '3 · Never freeze', ne: '३ · नअड्किने' },
          en: 'If you miss an extra word, keep listening to the end — Goethe announcements always repeat the key change at the end.',
          ne: 'कुनै शब्द छुटे पनि नआत्तिई अन्त्यसम्म सुन्नुहोस् — घोषणाले मुख्य परिवर्तन अन्तिम वाक्यमा फेरि भन्छ।',
        },
      ],
    },
    {
      teil: 3,
      title: 'Telefonansagen',
      plays: 2,
      preReadSec: 15,
      transferMin: 5,
      directionsDe: 'Sie hören eine Nachricht auf dem Anrufbeantworter zweimal. Kreuzen Sie die richtige Lösung an: a, b oder c.',
      scenario: {
        de: 'Auf dem Anrufbeantworter: Nachricht von der Zahnarztpraxis für Frau Shrestha',
        en: 'Voicemail: message from the dental clinic for Ms. Shrestha',
        ne: 'फोन म्यासेज: दन्त क्लिनिकबाट श्रेष्ठ जीका लागि सन्देश',
      },
      turns: [
        {
          speaker: 'Frau Keller',
          gender: 'female',
          de: 'Guten Tag, Frau Shrestha! Hier spricht Frau Keller von der Praxis Dr. Weber. Sie haben am Dienstag um 10 Uhr 30 einen Termin bei uns.',
          marks: [
            ['am Dienstag um 10 Uhr 30', 'trap'],
          ],
        },
        {
          speaker: 'Frau Keller',
          gender: 'female',
          de: 'Leider ist Herr Dr. Weber am Dienstag krank. Der Termin am Dienstag geht also nicht. Am Mittwoch ist die Praxis geschlossen, aber am Donnerstag um 15 Uhr 30 haben wir Zeit für Sie.',
          marks: [
            ['am Dienstag krank', 'clue'],
            ['geht also nicht', 'clue'],
            ['Am Mittwoch ist die Praxis geschlossen', 'trap'],
            ['am Donnerstag um 15 Uhr 30', 'answer'],
          ],
        },
        {
          speaker: 'Frau Keller',
          gender: 'female',
          de: 'Bitte rufen Sie uns morgen früh zurück. Achtung: Unsere alte Nummer 48 26 90 geht nicht mehr. Die neue Nummer ist 48 62 19. Ich wiederhole: 48 62 19. Vielen Dank und auf Wiederhören!',
          marks: [
            ['alte Nummer', 'clue'],
            ['48 26 90', 'trap'],
            ['geht nicht mehr', 'clue'],
            ['neue Nummer', 'clue'],
            ['48 62 19', 'answer'],
          ],
        },
      ],
      questions: [
        {
          num: 1,
          format: 'mc3',
          prompt: 'Wann ist der neue Termin bei Dr. Weber?',
          options: [
            { key: 'a', text: 'Am Dienstag um 10 Uhr 30.' },
            { key: 'b', text: 'Am Mittwoch nachmittags.' },
            { key: 'c', text: 'Am Donnerstag um 15 Uhr 30.' },
          ],
          answer: 'c',
          trapTag: {
            de: 'Termin-Änderungs-Falle',
            en: 'Rescheduled appointment trap',
            ne: 'समय सरेको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: Tuesday 10:30 was the old appointment, cancelled because Dr. Weber is sick ("geht also nicht").',
              ne: 'जाल: मंगलबार १०:३० पुरानो समय हो, डाक्टर बिरामी भएकाले रद्द भयो ("geht also nicht")।',
            },
            b: {
              en: 'Trap: The clinic is closed on Wednesday ("Am Mittwoch ist die Praxis geschlossen").',
              ne: 'जाल: बुधबार क्लिनिक बन्द छ ("geschlossen")।',
            },
            c: {
              en: 'Correct: "aber am Donnerstag um 15 Uhr 30 haben wir Zeit für Sie" gives the new appointment.',
              ne: 'सही: "aber am Donnerstag um 15 Uhr 30" ले नयाँ समय पक्का भन्छ।',
            },
          },
          evidence: 'aber am Donnerstag um 15 Uhr 30 haben wir Zeit für Sie.',
          decodeNote: {
            en: 'Voicemails almost always announce a change with "Leider … geht nicht … aber …". Wait for the day right after "aber".',
            ne: 'फोन म्यासेजमा प्रायः "Leider … geht nicht … aber …" बाट परिवर्तन बताइन्छ। "aber" पछाडिको दिन कुर्नुपर्छ।',
          },
        },
        {
          num: 2,
          format: 'mc3',
          prompt: 'Welche Telefonnummer soll Frau Shrestha anrufen?',
          options: [
            { key: 'a', text: '48 26 90' },
            { key: 'b', text: '48 62 19' },
            { key: 'c', text: '48 62 90' },
          ],
          answer: 'b',
          trapTag: {
            de: 'Zahlen- & Alt-vs.-Neu-Falle',
            en: 'Digit-swap & old-vs.-new number trap',
            ne: 'अङ्क उल्टिने र पुरानो-नयाँ नम्बरको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: 48 26 90 is the old number ("alte Nummer … geht nicht mehr").',
              ne: 'जाल: ४८ २६ ९० पुरानो नम्बर हो, अब चल्दैन ("geht nicht mehr")।',
            },
            b: {
              en: 'Correct: "Die neue Nummer ist 48 62 19" — repeated twice with "zweiundsechzig" (62) and "neunzehn" (19).',
              ne: 'सही: नयाँ नम्बर ४८ ६२ १९ हो, जुन दुई पटक स्पष्ट दोहोर्‍याइएको छ।',
            },
            c: {
              en: 'Trap: Mixes the new 62 with the old 90 — traps learners who confuse "neunzehn" (19) and "neunzig" (90).',
              ne: 'जाल: नयाँ ६२ सँग पुरानो ९० मिसाएको छ — "neunzehn" (१९) र "neunzig" (९०) को आवाजमा झुक्क्याउने जाल हो।',
            },
          },
          evidence: 'Die neue Nummer ist 48 62 19. Ich wiederhole: 48 62 19.',
          decodeNote: {
            en: 'German reverses two-digit numbers: 26 = "sechsundzwanzig", 62 = "zweiundsechzig". Also listen carefully to "-zehn" (19) vs. "-zig" (90).',
            ne: 'जर्मनमा दुई-अङ्के संख्या उल्टो बोलिन्छ: २६ = sechsundzwanzig, ६२ = zweiundsechzig। साथै -zehn (१९) र -zig (९०) को अन्त्य ध्यान दिएर सुन्नुहोस्।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1 · Spot the differences', ne: '१ · विकल्पको फरक हेर्ने' },
          en: 'Before pressing play, compare the three phone numbers: all start with 48, so focus 100% on the middle pair (26 vs 62) and ending (19 vs 90).',
          ne: 'अडियो अघि नै तीन नम्बर तुलना गर्नुहोस्: सबै ४८ बाट सुरु छन्, त्यसैले बीचको (२६ कि ६२) र अन्त्यको (१९ कि ९०) मा मात्र ध्यान दिनुहोस्।',
        },
        {
          label: { en: '2 · Write digits live', ne: '२ · सुन्दै अङ्क लेख्ने' },
          en: 'Jot the digits on your question sheet during Play 1, especially after "Achtung" and "Ich wiederhole".',
          ne: 'पहिलो सुनुवाइमै "Achtung" र "Ich wiederhole" पछि आएको अङ्क प्रश्नपत्रमा लेखिहाल्नुहोस्।',
        },
        {
          label: { en: '3 · Check Play 2', ne: '३ · दोस्रो पटक रुजु गर्ने' },
          en: 'On Play 2, verify that the day you picked is NOT paired with "krank" or "geschlossen".',
          ne: 'दोस्रो सुनुवाइमा तपाईंले छानेको दिन "krank" वा "geschlossen" सँग जोडिएको छैन भनेर पक्का गर्नुहोस्।',
        },
      ],
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // LESEN — 3 Teile (T1: Email R/F · T2: Website Cards a/b MC2 · T3: Sign R/F)
  // ═══════════════════════════════════════════════════════════════════════════
  lesen: [
    {
      teil: 1,
      title: 'Kurze Briefe & E-Mails',
      suggestedMin: 8,
      directionsDe: 'Lesen Sie die E-Mail und die beiden Sätze. Kreuzen Sie an: Richtig oder Falsch.',
      document: {
        docType: 'email',
        header: 'Einladung zum Geburtstag am Samstag!',
        subhead: 'Von: Hannah Sommer · An: Lakshmi Shrestha · Dienstag, 12. Mai',
        paragraphs: [
          {
            de: 'Liebe Lakshmi,',
            marks: [],
          },
          {
            de: 'am Freitag habe ich Geburtstag, aber ich muss bis 19 Uhr arbeiten. Deshalb feiere ich erst am Samstagabend bei mir zu Hause in der Gartenstraße 14. Wir fangen um 18 Uhr an.',
            marks: [
              ['am Freitag habe ich Geburtstag', 'trap'],
              ['erst am Samstagabend', 'answer'],
            ],
          },
          {
            de: 'Du musst kein Essen mitbringen — ich koche selbst Suppe und mache Salat. Kannst du vielleicht Saft oder Wasser mitbringen? Mein Bruder Jonas kommt auch, wir feiern zusammen.',
            marks: [
              ['musst kein Essen mitbringen', 'trap'],
              ['Saft oder Wasser mitbringen', 'answer'],
            ],
          },
          {
            de: 'Bitte schreib mir bis Donnerstag eine kurze Nachricht: Kommst du? Liebe Grüße, Hannah',
            marks: [],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'rf',
          prompt: 'Hannah feiert ihren Geburtstag am Freitag.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Falsch',
          trapTag: {
            de: '1:1-Wort-Falle',
            en: 'Exact-word match trap',
            ne: 'शब्द मिल्ने जाल',
          },
          whyOptions: {
            Richtig: {
              en: 'Trap: "am Freitag" and "Geburtstag" sit right next to each other, but she works Friday — the party is Saturday.',
              ne: 'जाल: "am Freitag" र "Geburtstag" सँगै देखिए पनि शुक्रबार उनको काम छ — पार्टी शनिबार हो।',
            },
            Falsch: {
              en: 'Correct: Her birthday is Friday, but she celebrates on Saturday evening ("feiere ich erst am Samstagabend").',
              ne: 'सही: जन्मदिन शुक्रबार भए पनि उनी शनिबार साँझ मनाउँछिन् ("feiere ich erst am Samstagabend")।',
            },
          },
          evidence: 'am Freitag habe ich Geburtstag, … Deshalb feiere ich erst am Samstagabend',
          decodeNote: {
            en: 'Watch the verb! "Geburtstag haben" (have a birthday) is NOT the same as "Geburtstag feiern" (celebrate a birthday).',
            ne: 'क्रिया हेर्नुहोस्! "Geburtstag haben" (जन्मदिन पर्नु) र "Geburtstag feiern" (जन्मदिन मनाउनु) एउटै होइनन्।',
          },
        },
        {
          num: 2,
          format: 'rf',
          prompt: 'Lakshmi soll etwas zu trinken mitbringen.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
          trapTag: {
            de: 'Paraphrase- & Verneinungs-Falle',
            en: 'Paraphrase & negation trap',
            ne: 'अर्थ-परिवर्तन र नकारको जाल',
          },
          whyOptions: {
            Richtig: {
              en: 'Correct: "Saft oder Wasser" (juice or water) is a paraphrase for "etwas zu trinken" (something to drink).',
              ne: 'सही: "Saft oder Wasser" (जुस वा पानी) भनेकै "etwas zu trinken" (पिउने कुरा) हो।',
            },
            Falsch: {
              en: 'Trap: "kein Essen mitbringen" only says no food — the very next sentence asks Lakshmi to bring drinks.',
              ne: 'जाल: "kein Essen" ले खानेकुरा नल्याऊ भनेको हो, तर अर्को वाक्यमा पिउने कुरा (Saft oder Wasser) ल्याउन भनेकी छिन्।',
            },
          },
          evidence: 'Kannst du vielleicht Saft oder Wasser mitbringen?',
          decodeNote: {
            en: 'Goethe Reading rarely repeats the exact word from the statement. Connect categories: "Saft / Wasser" = "etwas zu trinken".',
            ne: 'Goethe Lesen मा प्रश्नको ठ्याक्कै उही शब्द दोहोरिँदैन। वर्ग जोड्न सिक्नुहोस्: "Saft / Wasser" = "etwas zu trinken"।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1 · Read statements first', ne: '१ · पहिला प्रश्न पढ्ने' },
          en: 'Read the two R/F statements before the email so you know the exact verb ("feiert") and category ("zu trinken") to check.',
          ne: 'इमेल पढ्नुअघि नै दुवै वाक्य पढ्नुहोस् — कुन क्रिया ("feiert") र कुन कुरा ("zu trinken") खोज्ने स्पष्ट हुन्छ।',
        },
        {
          label: { en: '2 · Read past "aber"', ne: '२ · "aber" पछाडि पढ्ने' },
          en: 'Never stop at the first matching word ("am Freitag"). Read the next sentence after "aber" or "Deshalb".',
          ne: 'पहिलो मिल्दो शब्द ("am Freitag") देखेर नरोकिनुहोस् — "aber" र "Deshalb" पछाडिको वाक्य पूरै पढ्नुहोस्।',
        },
        {
          label: { en: '3 · Split Essen vs. Trinken', ne: '३ · खाने र पिउने छुट्याउने' },
          en: 'Check what "kein" or "nicht" actually negates — here it cancels only "Essen", not drinks.',
          ne: '"kein" वा "nicht" ले ठ्याक्कै कुन शब्द काटेको छ हेर्नुहोस् — यहाँ खाना मात्र काटेको छ, पिउने कुरा होइन।',
        },
      ],
    },
    {
      teil: 2,
      title: 'Webseiten & Anzeigen',
      suggestedMin: 9,
      directionsDe: 'Lesen Sie die Aufgaben und die beiden Webseiten (a und b). Welche Webseite passt? Kreuzen Sie an: a oder b.',
      document: {
        docType: 'ads',
        header: 'Aufgabe 1 (Webseiten 1a / 1b) · Aufgabe 2 (Webseiten 2a / 2b)',
        cards: [
          {
            key: '1a',
            title: 'www.stadtmuseum-koeln.de',
            meta: 'Aufgabe 1 · Webseite a',
            de: 'Stadtmuseum Köln — Geschichte unserer Stadt. Öffnungszeiten: Dienstag bis Samstag 10–18 Uhr. Montag und Sonntag geschlossen! Eintritt: 6 Euro, Kinder bis 12 Jahre frei.',
            marks: [
              ['Stadtmuseum Köln', 'trap'],
              ['Dienstag bis Samstag', 'clue'],
              ['Sonntag geschlossen!', 'trap'],
            ],
          },
          {
            key: '1b',
            title: 'www.kunsthaus-rhein.de',
            meta: 'Aufgabe 1 · Webseite b',
            de: 'Kunsthaus am Rhein in Köln — Fotos und Bilder aus aller Welt. Geöffnet: Mittwoch bis Sonntag 11–19 Uhr. Eintritt: 8 Euro. Am Sonntag ist der Eintritt für alle frei!',
            marks: [
              ['Kunsthaus am Rhein in Köln', 'clue'],
              ['Mittwoch bis Sonntag 11–19 Uhr', 'answer'],
            ],
          },
          {
            key: '2a',
            title: 'www.wohnen-am-rhein.de',
            meta: 'Aufgabe 2 · Webseite a',
            de: 'Wohnungen in Bonn mieten — privat und günstig! Wohnungen mit 1 bis 3 Zimmern ab 520 Euro im Monat. Alle Fotos, Adressen und Telefonnummern finden Sie hier.',
            marks: [
              ['Wohnungen in Bonn mieten', 'answer'],
              ['1 bis 3 Zimmern ab 520 Euro im Monat', 'answer'],
            ],
          },
          {
            key: '2b',
            title: 'www.hotel-bonn-zentrum.de',
            meta: 'Aufgabe 2 · Webseite b',
            de: 'Günstige Zimmer mitten in Bonn! Zwei Betten ab 65 Euro pro Nacht, mit Frühstück. Ideal für Urlaub oder eine kurze Reise — Zimmer jetzt online buchen.',
            marks: [
              ['Günstige Zimmer mitten in Bonn!', 'trap'],
              ['pro Nacht', 'trap'],
              ['für Urlaub', 'clue'],
            ],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'mc2',
          prompt: 'Sie möchten am Sonntag in Köln ein Museum besuchen. Welche Webseite passt?',
          options: [
            { key: 'a', label: 'a', text: '1a · www.stadtmuseum-koeln.de' },
            { key: 'b', label: 'b', text: '1b · www.kunsthaus-rhein.de' },
          ],
          answer: 'b',
          trapTag: {
            de: '1:1-Wort- & Öffnungszeiten-Falle',
            en: 'Keyword match & closed-day trap',
            ne: 'शब्द मिल्ने र बन्द दिनको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: The name has the exact word "Museum", but it is closed on Sunday ("Montag und Sonntag geschlossen!").',
              ne: 'जाल: नाममा ठ्याक्कै "Museum" शब्द छ, तर आइतबार बन्द छ ("Sonntag geschlossen!")।',
            },
            b: {
              en: 'Correct: An art house ("Kunsthaus") with photos and paintings in Cologne, open Wednesday to Sunday 11–19.',
              ne: 'सही: कोलोनको कला संग्रहालय ("Kunsthaus") हो र बुधबारदेखि आइतबार ११–१९ बजेसम्म खुला छ।',
            },
          },
          evidence: 'Geöffnet: Mittwoch bis Sonntag 11–19 Uhr.',
          decodeNote: {
            en: 'Both websites match the city (Köln). Check the one hard condition in the prompt: "am Sonntag" — that kills 1a immediately.',
            ne: 'दुवै वेबसाइटमा सहर (Köln) मिल्छ। प्रश्नको कडा सर्त "am Sonntag" जाँच्नुहोस् — त्यसैले १a तुरुन्तै काटिन्छ।',
          },
        },
        {
          num: 2,
          format: 'mc2',
          prompt: 'Sie suchen eine günstige Wohnung in Bonn mit zwei Zimmern. Welche Webseite passt?',
          options: [
            { key: 'a', label: 'a', text: '2a · www.wohnen-am-rhein.de' },
            { key: 'b', label: 'b', text: '2b · www.hotel-bonn-zentrum.de' },
          ],
          answer: 'a',
          trapTag: {
            de: 'Kategorie-Falle (Wohnung vs. Hotel)',
            en: 'Category trap (apartment vs. hotel)',
            ne: 'भाडाको फ्ल्याट र होटलबीचको जाल',
          },
          whyOptions: {
            a: {
              en: 'Correct: Apartments ("Wohnungen … mieten") in Bonn with 1 to 3 rooms (which includes 2 rooms) per month.',
              ne: 'सही: बोनमा मासिक भाडामा फ्ल्याट ("Wohnungen … mieten") छ, जसमा १ देखि ३ कोठा (२ कोठा पनि पर्छ) पाइन्छ।',
            },
            b: {
              en: 'Trap: "Günstige Zimmer" and "65 Euro" look tempting, but "pro Nacht" and "Urlaub" prove it is a hotel, not an apartment.',
              ne: 'जाल: "Günstige Zimmer" र ६५ युरो सस्तो देखिए पनि "pro Nacht" र "Urlaub" ले यो होटल हो, फ्ल्याट होइन भनेर देखाउँछ।',
            },
          },
          evidence: 'Wohnungen in Bonn mieten … mit 1 bis 3 Zimmern ab 520 Euro im Monat.',
          decodeNote: {
            en: 'Always check the URL and price unit ("im Monat" = rent an apartment, "pro Nacht" = hotel). Ranges like "1 bis 3 Zimmern" include 2!',
            ne: 'वेबसाइटको नाम र मूल्यको एकाइ हेर्नुहोस् ("im Monat" = भाडाको फ्ल्याट, "pro Nacht" = होटल)। "1 bis 3" भित्र २ कोठा पर्छ!',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1 · Mark 2 conditions', ne: '१ · २ वटा सर्त चिन्ने' },
          en: 'Every Teil 2 prompt has a topic + a constraint (e.g. "Museum" + "Sonntag"; "Wohnung" + "2 Zimmer"). Both must fit.',
          ne: 'भाग २ को हरेक प्रश्नमा विषय + एउटा सर्त हुन्छ (जस्तै Museum + Sonntag; Wohnung + 2 Zimmer)। दुवै मिल्नुपर्छ।',
        },
        {
          label: { en: '2 · Read the URL too', ne: '२ · वेबसाइटको नाम पनि हेर्ने' },
          en: 'Website names like "hotel-bonn-zentrum.de" vs. "wohnen-am-rhein.de" immediately reveal the trap.',
          ne: '"hotel-bonn-zentrum.de" र "wohnen-am-rhein.de" जस्ता नाम हेर्नेबित्तिकै जाल छुट्टिन्छ।',
        },
        {
          label: { en: '3 · Check closed/units', ne: '३ · बन्द दिन र एकाइ जाँच्ने' },
          en: 'Scan for "geschlossen", "pro Nacht", and "im Monat" before marking your box — one word flips the answer.',
          ne: 'टिक लगाउनुअघि "geschlossen", "pro Nacht" र "im Monat" हेर्नुहोस् — एउटै शब्दले उत्तर उल्ट्याउँछ।',
        },
      ],
    },
    {
      teil: 3,
      title: 'Schilder & Hinweise',
      suggestedMin: 8,
      directionsDe: 'Lesen Sie das Schild an der Tür und die beiden Sätze. Kreuzen Sie an: Richtig oder Falsch.',
      document: {
        docType: 'sign',
        header: 'STADTBIBLIOTHEK — BITTE BEACHTEN!',
        subhead: 'Schild an der Eingangstür',
        paragraphs: [
          {
            de: 'Liebe Besucherinnen und Besucher! Am Donnerstag, den 14. Mai, ist die Stadtbibliothek leider geschlossen.',
            marks: [
              ['Am Donnerstag, den 14. Mai', 'clue'],
              ['geschlossen', 'answer'],
            ],
          },
          {
            de: 'Ab Freitag um 10 Uhr sind wir wieder für Sie da. Sie möchten Bücher zurückgeben? Legen Sie die Bücher bitte in die blaue Box rechts neben der Tür. Das geht jeden Tag — auch am Donnerstag!',
            marks: [
              ['Ab Freitag um 10 Uhr', 'trap'],
              ['Bücher zurückgeben', 'clue'],
              ['in die blaue Box rechts neben der Tür', 'answer'],
              ['auch am Donnerstag!', 'answer'],
            ],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'rf',
          prompt: 'Am Donnerstag kann man in der Bibliothek neue Bücher holen.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Falsch',
          trapTag: {
            de: 'Teil-Ausnahme-Falle',
            en: 'Partial-exception trap',
            ne: 'आंशिक छुटको जाल',
          },
          whyOptions: {
            Richtig: {
              en: 'Trap: "auch am Donnerstag!" at the bottom only applies to returning books in the outside box, not entering to get new books.',
              ne: 'जाल: अन्त्यको "auch am Donnerstag!" बाहिरको बक्समा किताब फिर्ता गर्न मात्र हो, भित्र गएर नयाँ किताब लिन होइन।',
            },
            Falsch: {
              en: 'Correct: The library is closed on Thursday ("geschlossen") and reopens Friday at 10:00, so you cannot get new books inside.',
              ne: 'सही: बिहीबार लाइब्रेरी बन्द छ ("geschlossen") र शुक्रबार १० बजे मात्र खुल्छ, त्यसैले नयाँ किताब लिन मिल्दैन।',
            },
          },
          evidence: 'Am Donnerstag, den 14. Mai, ist die Stadtbibliothek leider geschlossen.',
          decodeNote: {
            en: 'Separate the two actions: "neue Bücher holen" (borrow/get inside) vs. "Bücher zurückgeben" (return outside).',
            ne: 'दुई काम छुट्ट्याउनुहोस्: "neue Bücher holen" (नयाँ किताब लिने) र "Bücher zurückgeben" (किताब फिर्ता गर्ने) फरक हुन्।',
          },
        },
        {
          num: 2,
          format: 'rf',
          prompt: 'Man kann am Donnerstag Bücher zurückgeben.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
          trapTag: {
            de: 'Ausnahme-trotz-Verbot-Falle',
            en: 'Exception-despite-closed-sign trap',
            ne: 'बन्द सूचनाभित्रको अपवादको जाल',
          },
          whyOptions: {
            Richtig: {
              en: 'Correct: You can put books into the blue box right next to the door every day — explicitly including Thursday ("auch am Donnerstag!").',
              ne: 'सही: ढोकाछेउको निलो बक्समा हरेक दिन किताब फिर्ता राख्न मिल्छ — बिहीबार पनि ("auch am Donnerstag!")।',
            },
            Falsch: {
              en: 'Trap: Stopping after the word "geschlossen" in line 1 makes you miss the outside drop-box exception.',
              ne: 'जाल: पहिलो लाइनमै "geschlossen" पढेर रोकिँदा बाहिरको बक्समा फिर्ता गर्न मिल्ने कुरा छुट्छ।',
            },
          },
          evidence: 'Legen Sie die Bücher bitte in die blaue Box rechts neben der Tür. Das geht jeden Tag — auch am Donnerstag!',
          decodeNote: {
            en: 'Public signs on Goethe A1 often hide an exception in the final line ("auch am…", "nur für…", "außer…"). Always read to the last word.',
            ne: 'Goethe A1 का साइनबोर्डमा अपवाद प्रायः अन्तिम लाइनमा ("auch am…", "nur für…") लुकेको हुन्छ। सधैँ अन्तिम शब्दसम्म पढ्नुहोस्।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1 · Check place & day', ne: '१ · ठाउँ र दिन हेर्ने' },
          en: 'Read the subhead ("Schild an der Eingangstür") and circle the exact day or time in the notice first.',
          ne: 'बोर्ड कहाँ टाँसिएको छ ("Eingangstür") र कुन दिन वा समय लेखिएको छ सुरुमै हेर्नुहोस्।',
        },
        {
          label: { en: '2 · Compare the exact verb', ne: '२ · ठ्याक्कै क्रिया दाँज्ने' },
          en: 'Match the verb in the question ("holen" vs. "zurückgeben") against what the sign actually allows.',
          ne: 'प्रश्नको क्रिया ("holen" कि "zurückgeben") बोर्डले अनुमति दिएको कामसँग ठ्याक्कै मिलाउनुहोस्।',
        },
        {
          label: { en: '3 · Read the last line', ne: '३ · अन्तिम लाइन नछोड्ने' },
          en: 'Never mark Falsch just because line 1 says "geschlossen" — always check the bottom line for an exception.',
          ne: 'पहिलो लाइनमा "geschlossen" देख्नेबित्तिकै Falsch नछान्नुहोस् — तल कुनै अपवाद छ कि पक्का पढ्नुहोस्।',
        },
      ],
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // SCHREIBEN — 2 Teile (T1: Form with 5 fields · T2: Free ~30w email, 3 bullets)
  // ═══════════════════════════════════════════════════════════════════════════
  schreiben: [
    {
      teil: 1,
      title: 'Formular ausfüllen',
      taskType: 'form',
      suggestedMin: 7,
      pointsLabel: '5 Punkte',
      directionsDe: 'Lesen Sie den Text und ergänzen Sie die fünf fehlenden Informationen im Formular.',
      scenario: {
        de: 'Ihr Freund Bikram Thapa wohnt seit zwei Jahren in München, in der Lindwurmstraße 48 (Postleitzahl 80337). Er möchte mit seiner Frau und seinem Sohn (6 Jahre alt) vom 18. bis 21. Juni eine Busreise nach Wien machen. Am 17. Juni muss Bikram noch arbeiten, deshalb fährt die Familie erst am 18. Juni ab. Die Familie möchte ein Hotelzimmer mit Frühstück, aber kein Abendessen. Bikram hat keine Kreditkarte, er bezahlt direkt im Reisebüro bar. Helfen Sie Ihrem Freund und tragen Sie die fünf fehlenden Informationen in das Formular ein.',
        marks: [
          ['in München', 'trap'],
          ['Lindwurmstraße 48', 'answer'],
          ['mit seiner Frau und seinem Sohn', 'answer'],
          ['6 Jahre alt', 'trap'],
          ['vom 18. bis 21. Juni', 'clue'],
          ['Wien', 'answer'],
          ['Am 17. Juni', 'trap'],
          ['erst am 18. Juni ab', 'answer'],
          ['keine Kreditkarte', 'trap'],
          ['bar', 'answer'],
        ],
      },
      formTitle: 'Reisebüro Alpen-Express — Anmeldung Busreise',
      givenRows: [
        { num: '0', label: 'Name, Vorname', value: 'Thapa, Bikram' },
        { num: '0', label: 'Wohnort', value: '80337 München' },
      ],
      fields: [
        {
          num: 1,
          label: 'Straße, Hausnummer',
          kind: 'text',
          answer: 'Lindwurmstraße 48',
          accepted: ['Lindwurmstraße 48', 'Lindwurmstrasse 48', 'Lindwurmstr. 48'],
          why: {
            en: 'Copy the street name AND house number cleanly. Do not add "80337 München" — that is already filled under Wohnort.',
            ne: 'सडकको नाम र घर नम्बर दुवै सफासँग सार्नुहोस्। "80337 München" नथप्नुहोस् — त्यो माथि Wohnort मा पहिल्यै भरिएको छ।',
          },
        },
        {
          num: 2,
          label: 'Anzahl der Personen',
          kind: 'text',
          answer: '3',
          accepted: ['3', 'drei', '3 Personen', 'drei Personen'],
          why: {
            en: 'Classic A1 trap: count Bikram + his wife + his son = 3 people! Do not write 2 (forgetting Bikram) or 6 (the child’s age).',
            ne: 'क्लासिक A1 जाल: बिक्रम + श्रीमती + छोरा = ३ जना! बिक्रमलाई बिर्सेर २ वा छोराको उमेर ६ नलेख्नुहोस्।',
          },
        },
        {
          num: 3,
          label: 'Reiseziel',
          kind: 'text',
          answer: 'Wien',
          accepted: ['Wien'],
          why: {
            en: 'München is where he lives (Wohnort); Wien is the travel destination ("Busreise nach Wien").',
            ne: 'म्युनिख उनी बस्ने ठाउँ हो; भियना (Wien) घुम्न जाने ठाउँ ("Busreise nach Wien") हो।',
          },
        },
        {
          num: 4,
          label: 'Abfahrt (Datum)',
          kind: 'text',
          answer: '18. Juni',
          accepted: ['18. Juni', '18.06.', '18.06', '18.6.', '18.6', '18 Juni'],
          why: {
            en: 'He still works on 17 June ("Am 17. Juni muss Bikram noch arbeiten"), so departure is 18 June ("erst am 18. Juni ab").',
            ne: '१७ जुनमा उनको काम छ, त्यसैले जाने मिति १८ जुन ("erst am 18. Juni ab") हो — १७ जुन वा फर्किने २१ जुन होइन।',
          },
        },
        {
          num: 5,
          label: 'Zahlungsweise',
          kind: 'choice',
          choices: ['Bar', 'Kreditkarte'],
          answer: 'Bar',
          accepted: ['Bar'],
          why: {
            en: 'Negation trap: "hat keine Kreditkarte, er bezahlt … bar". Cross "Bar", never "Kreditkarte".',
            ne: 'नकारको जाल: "keine Kreditkarte, er bezahlt … bar" — त्यसैले "Bar" मा चिन्ह लगाउनुहोस्।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1 · Check row (0) first', ne: '१ · पहिला (0) लाइन हेर्ने' },
          en: 'Look at what is already printed in the form (name, city) so you never copy the same detail into the wrong line.',
          ne: 'फारममा पहिल्यै भरिएको विवरण (नाम, सहर) हेर्नुहोस् — एउटै कुरा गलत कोठामा दोहोर्‍याउने गल्ती हुँदैन।',
        },
        {
          label: { en: '2 · Count every person', ne: '२ · सबै मान्छे गन्ने' },
          en: 'Whenever you see "Anzahl der Personen", always add the main speaker ("Er / Sie") plus every family member mentioned.',
          ne: '"Anzahl der Personen" देख्दा मुख्य व्यक्ति ("Er / Sie") र सँगै जाने सबै परिवार जोडेर गन्नुहोस्।',
        },
        {
          label: { en: '3 · Copy exact spelling', ne: '३ · हिज्जे ठ्याक्कै सार्ने' },
          en: 'Copy street names, cities, and dates directly from the text with capital letters and check "kein / nicht" before ticking boxes.',
          ne: 'सडक, सहर र मिति पाठबाटै ठूलो अक्षर मिलाएर सार्नुहोस् अनि बक्समा चिन्ह लगाउनुअघि "kein / nicht" जाँच्नुहोस्।',
        },
      ],
    },
    {
      teil: 2,
      title: 'Kurze Mitteilung',
      taskType: 'free',
      suggestedMin: 13,
      targetWords: 30,
      minWordsKillSwitch: 15,
      pointsLabel: '10 Punkte',
      register: 'Sie',
      directionsDe: 'Sie möchten im August vier Tage Urlaub am Bodensee machen. Schreiben Sie eine E-Mail an das Hotel „Seeblick“ in Konstanz. Schreiben Sie zu jedem Punkt ein bis zwei Sätze (ca. 30 Wörter). Vergessen Sie Anrede und Gruß nicht.',
      bullets: [
        {
          de: 'Warum schreiben Sie? (Urlaub in Konstanz, Datum)',
          en: 'Why are you writing? (holiday in Konstanz, dates)',
          ne: 'तपाईं किन लेख्दै हुनुहुन्छ? (कन्स्टान्जमा छुट्टी, मिति)',
        },
        {
          de: 'Bitten Sie um Informationen: Preis für ein Doppelzimmer mit Frühstück?',
          en: 'Ask for info: price of a double room with breakfast?',
          ne: 'जानकारी माग्नुहोस्: ब्रेकफास्टसहित डबल कोठाको मूल्य कति हो?',
        },
        {
          de: 'Fragen Sie: Ist das Hotel weit vom Bahnhof?',
          en: 'Ask: is the hotel far from the train station?',
          ne: 'सोध्नुहोस्: होटल रेल स्टेशनबाट टाढा छ कि?',
        },
      ],
      rubric: [
        {
          criterion: 'Aufgabenerfüllung (3 Punkte × 3)',
          en: 'Address all 3 prompt bullets clearly (dates + double room/breakfast price + distance to station). Missing 1 bullet loses 3 full points.',
          ne: 'तीनै बुँदा स्पष्ट लेख्नुहोस् (मिति + ब्रेकफास्टसहित डबल कोठाको मूल्य + स्टेशनको दूरी)। १ बुँदा छुटे सिधै ३ अंक काटिन्छ।',
        },
        {
          criterion: 'Anrede & Gruß (Register Sie)',
          en: 'Formal opening ("Sehr geehrte Damen und Herren,") and closing ("Mit freundlichen Grüßen" + full name) earn the communicative point.',
          ne: 'औपचारिक सुरुवात ("Sehr geehrte Damen und Herren,") र अन्त्य ("Mit freundlichen Grüßen" + पूरा नाम) ले पूर्ण अंक दिलाउँछ।',
        },
        {
          criterion: 'Satzbau & Frageform',
          en: 'Keep sentences short and clean: verb in position 2 for statements, verb in position 1 for Ja/Nein questions ("Ist Ihr Hotel …?").',
          ne: 'वाक्य छोटा र सफा राख्नुहोस्: सामान्य वाक्यमा क्रिया दोस्रो स्थानमा, र हो/होइन प्रश्नमा क्रिया पहिलो स्थानमा ("Ist Ihr Hotel …?")।',
        },
        {
          criterion: 'Rechtschreibung & Zeichen',
          en: 'Capitalize every noun and formal "Sie / Ihr", and end every question with a question mark (?).',
          ne: 'सबै नाम (Nomen) र औपचारिक "Sie / Ihr" ठूलो अक्षरमा लेख्नुहोस्, र हरेक प्रश्नको अन्त्यमा प्रश्नचिन्ह (?) राख्नुहोस्।',
        },
      ],
      model100: {
        score: '100 / 100',
        text: 'Sehr geehrte Damen und Herren,\n\nich möchte vom 10. bis 14. August Urlaub in Konstanz machen und suche ein Zimmer in Ihrem Hotel. Was kostet ein Doppelzimmer mit Frühstück pro Nacht? Ist Ihr Hotel weit vom Bahnhof?\n\nVielen Dank für Ihre Antwort!\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
        marks: [
          ['Sehr geehrte Damen und Herren,', 'clue'],
          ['vom 10. bis 14. August Urlaub in Konstanz', 'answer'],
          ['Was kostet ein Doppelzimmer mit Frühstück pro Nacht?', 'answer'],
          ['Ist Ihr Hotel weit vom Bahnhof?', 'answer'],
          ['Mit freundlichen Grüßen', 'clue'],
        ],
        why: {
          en: 'Full 10 / 10: Formal Sie greeting and sign-off, exact August dates (bullet 1), clear price question with double room + breakfast (bullet 2), exact distance question (bullet 3), zero fluff, clean A1 grammar (~32 body words).',
          ne: 'पूरा १०/१०: औपचारिक "Sie" शैलीको सुरु र अन्त्य, अगस्टको मिति (बुँदा १), ब्रेकफास्टसहित डबल कोठाको मूल्य प्रश्न (बुँदा २), स्टेशनको दूरी प्रश्न (बुँदा ३), र सफा A1 व्याकरण (करिब ३२ शब्द)।',
        },
      },
      model65: {
        score: '65 / 100',
        text: 'Hallo Hotel,\n\nich mache Urlaub in Konstanz. Ich brauche ein Zimmer mit Frühstück. Wie viel kostet das? Und wie weit ist der Bahnhof.\n\nDanke,\nLakshmi',
        marks: [
          ['Hallo Hotel,', 'trap'],
          ['Urlaub in Konstanz.', 'clue'],
          ['ein Zimmer mit Frühstück.', 'trap'],
          ['Wie viel kostet das?', 'answer'],
          ['ist der Bahnhof.', 'trap'],
          ['Danke,', 'trap'],
        ],
        why: {
          en: 'Loses 3–4 points: informal greeting ("Hallo Hotel") and sign-off ("Danke"), misses the August dates from bullet 1, drops "Doppelzimmer" from bullet 2, and forgets the question mark on bullet 3.',
          ne: '३–४ अंक काटिन्छ: होटललाई अनौपचारिक "Hallo Hotel" र "Danke" लेख्यो, बुँदा १ को अगस्ट मिति छुटायो, बुँदा २ मा "Doppelzimmer" लेखेन, र अन्त्यमा प्रश्नचिन्ह (?) राखेन।',
        },
      },
      protocol: [
        {
          label: { en: '1 · Pick Sie vs. du first', ne: '१ · पहिला Sie कि du छुट्याउने' },
          en: 'Writing to a hotel, office, or school? Lock in "Sehr geehrte Damen und Herren," + "Mit freundlichen Grüßen" before writing line 1.',
          ne: 'होटल, अफिस वा स्कूललाई लेख्दा सुरुमै "Sehr geehrte Damen und Herren," र "Mit freundlichen Grüßen" तय गर्नुहोस्।',
        },
        {
          label: { en: '2 · One bullet = one sentence', ne: '२ · १ बुँदा = १ स्पष्ट वाक्य' },
          en: 'Tick off each of the 3 bullets as you write — include every detail inside parentheses ("Datum", "Doppelzimmer mit Frühstück").',
          ne: 'लेख्दै जाँदा तीनै बुँदा टिक लगाउनुहोस् — कोष्ठकभित्रको हरेक विवरण ("Datum", "Doppelzimmer mit Frühstück") छुटाउनु हुँदैन।',
        },
        {
          label: { en: '3 · 2-minute final scan', ne: '३ · अन्तिम २ मिनेट जाँच' },
          en: 'Count ~30 words (never under 15!), capitalize all nouns and "Sie/Ihr", and check "?" at the end of every question.',
          ne: 'करिब ३० शब्द पुग्यो कि गन्नुहोस् (१५ भन्दा कम कहिल्यै नराख्नुहोस्!), सबै नाम र "Sie/Ihr" ठूलो अक्षरमा छन् कि जाँच्नुहोस्।',
        },
      ],
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // SPRECHEN — 3 Teile (T1: Intro+Spelling · T2: Word-Cards · T3: Picture-Cards, prepMin: 0)
  // ═══════════════════════════════════════════════════════════════════════════
  sprechen: [
    {
      teil: 1,
      title: 'Sich vorstellen',
      cardType: 'intro',
      prepMin: 0,
      speakMin: 3,
      modeLabel: {
        en: 'Group of 4 · no prep time',
        ne: '४ जनाको समूह · तयारी समय छैन',
      },
      directionsDe: 'Stellen Sie sich kurz vor. Danach bittet die Prüferin oder der Prüfer Sie, ein Wort zu buchstabieren und eine Zahl zu nennen.',
      promptTitle: 'Stichwörter an der Tafel: Sich vorstellen',
      cards: [
        {
          head: 'Name & Alter',
          prompt: 'Name? · Alter?',
          cue: 'Ich heiße … / Ich bin … Jahre alt.',
        },
        {
          head: 'Land & Wohnort',
          prompt: 'Land? · Wohnort?',
          cue: 'Ich komme aus … / Ich wohne in …',
        },
        {
          head: 'Sprachen & Beruf',
          prompt: 'Sprachen? · Beruf?',
          cue: 'Ich spreche … / Von Beruf bin ich …',
        },
        {
          head: 'Hobby + Buchstabieren & Zahl',
          prompt: 'Hobby? · Nachname buchstabieren · Telefonnummer',
          cue: 'In meiner Freizeit … / S, H, R, E, S, T, H, A',
        },
      ],
      partnerCues: [
        {
          speaker: 'Prüfer',
          gender: 'male',
          de: 'Vielen Dank, Frau Shrestha. Können Sie bitte Ihren Familiennamen buchstabieren?',
          en: 'Thank you, Ms. Shrestha. Could you please spell your surname?',
          ne: 'धन्यवाद, श्रेष्ठ जी। कृपया तपाईंको थर अक्षर-अक्षर गरेर भन्नुहोस् त?',
        },
        {
          speaker: 'Prüfer',
          gender: 'male',
          de: 'Und wie ist Ihre Handynummer, bitte?',
          en: 'And what is your mobile number, please?',
          ne: 'अनि तपाईंको मोबाइल नम्बर के हो, कृपया?',
        },
      ],
      modelTurns: [
        {
          speaker: 'Lakshmi',
          gender: 'female',
          de: 'Guten Tag! Ich heiße Lakshmi Shrestha und bin 26 Jahre alt. Ich komme aus Nepal und wohne in Kathmandu. Ich spreche Nepali, Englisch und ein bisschen Deutsch. Von Beruf bin ich Krankenschwester. In meiner Freizeit koche ich gern und gehe gern spazieren.',
          marks: [
            ['Ich heiße Lakshmi Shrestha', 'answer'],
            ['26 Jahre alt', 'answer'],
            ['aus Nepal', 'answer'],
            ['in Kathmandu', 'answer'],
            ['Nepali, Englisch und ein bisschen Deutsch', 'answer'],
            ['Krankenschwester', 'answer'],
            ['koche ich gern', 'answer'],
          ],
        },
        {
          speaker: 'Prüfer',
          gender: 'male',
          de: 'Vielen Dank! Buchstabieren Sie bitte Ihren Familiennamen.',
          marks: [
            ['Buchstabieren', 'clue'],
          ],
        },
        {
          speaker: 'Lakshmi',
          gender: 'female',
          de: 'Gern: S, H, R, E, S, T, H, A.',
          marks: [
            ['S, H, R, E, S, T, H, A', 'answer'],
          ],
        },
        {
          speaker: 'Prüfer',
          gender: 'male',
          de: 'Und wie ist Ihre Handynummer, bitte?',
          marks: [
            ['Handynummer', 'clue'],
          ],
        },
        {
          speaker: 'Lakshmi',
          gender: 'female',
          de: 'Meine Nummer ist null, eins, sieben, sechs, vier, zwei, fünf, acht, neun, null.',
          marks: [
            ['null, eins, sieben, sechs, vier, zwei, fünf, acht, neun, null', 'answer'],
          ],
        },
      ],
      examinerWatch: {
        en: 'Examiners score clarity and German letter sounds — especially E vs. I ("E" = eh, "I" = ee), V ("Fau"), W ("We"), and H ("Ha"). Say phone digits one by one so you never flip two-digit numbers under pressure.',
        ne: 'परीक्षकले स्पष्ट उच्चारण र जर्मन अक्षरको आवाज हेर्छन् — विशेष गरी E (ए) र I (ई), V (फाउ), W (भे), अनि H (हा)। फोन नम्बर एक-एक अङ्क गरेर भन्नुहोस् — तनावमा अङ्क उल्टिने डर हुँदैन।',
      },
      protocol: [
        {
          label: { en: '1 · Hit all 7 board cues', ne: '१ · ७ वटै बुँदा छुने' },
          en: 'Cover Name, Alter, Land, Wohnort, Sprachen, Beruf, and Hobby in 6 smooth sentences without pausing to translate.',
          ne: 'नाम, उमेर, देश, ठेगाना, भाषा, पेशा र सोख — ७ वटै बुँदा ६ छोटा वाक्यमा नरोकिई भन्नुहोस्।',
        },
        {
          label: { en: '2 · Spell slowly', ne: '२ · बिस्तारै हिज्जे गर्ने' },
          en: 'Leave a tiny pause between letters when spelling your surname or city — rushing causes E / I and G / J slips.',
          ne: 'थर वा सहरको हिज्जे गर्दा हरेक अक्षरबीच हल्का रोकिनुहोस् — हतार गर्दा E/I र G/J बिग्रन्छ।',
        },
        {
          label: { en: '3 · Single-digit numbers', ne: '३ · एक-एक अङ्क भन्ने' },
          en: 'Say phone numbers or postcodes digit by digit ("null, eins, sieben…") — it is 100% accepted and mistake-proof.',
          ne: 'फोन नम्बर वा पोस्टकोड एक-एक अङ्क ("null, eins, sieben…") गरेर भन्नुहोस् — यो १००% मान्य र सुरक्षित तरिका हो।',
        },
      ],
    },
    {
      teil: 2,
      title: 'Um Informationen bitten',
      cardType: 'word-cards',
      prepMin: 0,
      speakMin: 6,
      modeLabel: {
        en: 'Group Q&A · 2 rounds · no prep',
        ne: 'समूह प्रश्नोत्तर · २ राउन्ड · तयारी समय छैन',
      },
      directionsDe: 'Ziehen Sie eine Wortkarte zum Thema. Stellen Sie Ihrer Partnerin oder Ihrem Partner eine Frage und antworten Sie auf ihre oder seine Frage.',
      promptTitle: 'Themenkarten: Einkaufen · Essen und Trinken · Freizeit',
      cards: [
        {
          head: 'Thema: Einkaufen',
          prompt: 'Sonntag?',
          cue: 'Frage: Kann man … / Wo … am Sonntag?',
        },
        {
          head: 'Thema: Essen und Trinken',
          prompt: 'Frühstück?',
          cue: 'Frage: Was essen / trinken Sie zum Frühstück?',
        },
        {
          head: 'Thema: Freizeit',
          prompt: 'Sport?',
          cue: 'Frage: Machen Sie gern Sport?',
        },
      ],
      partnerCues: [
        {
          speaker: 'Partner (Rohan)',
          gender: 'male',
          de: 'Was essen Sie morgens gern zum Frühstück?',
          en: 'What do you like to eat for breakfast in the morning?',
          ne: 'तपाईं बिहान ब्रेकफास्टमा के खान मन पराउनुहुन्छ?',
        },
        {
          speaker: 'Partner (Rohan)',
          gender: 'male',
          de: 'Entschuldigung, können Sie die Frage bitte noch einmal wiederholen?',
          en: 'Excuse me, could you please repeat the question once more?',
          ne: 'माफ गर्नुहोस्, के तपाईं प्रश्न फेरि एक पटक भन्न सक्नुहुन्छ?',
        },
      ],
      modelTurns: [
        {
          speaker: 'Lakshmi',
          gender: 'female',
          de: 'Kann man hier am Sonntag Brot kaufen?',
          marks: [
            ['Kann man', 'clue'],
            ['am Sonntag', 'answer'],
            ['Brot kaufen?', 'answer'],
          ],
        },
        {
          speaker: 'Rohan',
          gender: 'male',
          de: 'Ja, die Bäckerei am Bahnhof ist am Sonntag bis 12 Uhr geöffnet.',
          marks: [
            ['am Sonntag bis 12 Uhr geöffnet', 'answer'],
          ],
        },
        {
          speaker: 'Rohan',
          gender: 'male',
          de: 'Und was essen Sie morgens gern zum Frühstück?',
          marks: [
            ['zum Frühstück?', 'clue'],
          ],
        },
        {
          speaker: 'Lakshmi',
          gender: 'female',
          de: 'Morgens esse ich gern Brot mit Käse und trinke eine Tasse Tee.',
          marks: [
            ['esse ich gern', 'clue'],
            ['Brot mit Käse', 'answer'],
            ['eine Tasse Tee', 'answer'],
          ],
        },
        {
          speaker: 'Lakshmi',
          gender: 'female',
          de: 'Machen Sie gern Sport in Ihrer Freizeit?',
          marks: [
            ['Machen Sie', 'clue'],
            ['Sport', 'answer'],
          ],
        },
        {
          speaker: 'Rohan',
          gender: 'male',
          de: 'Ja, ich schwimme gern und spiele am Samstag Fußball.',
          marks: [
            ['schwimme gern', 'answer'],
            ['Fußball', 'answer'],
          ],
        },
      ],
      examinerWatch: {
        en: 'Always connect the card word to the theme ("Einkaufen" + "Sonntag" → buying bread on Sunday). One-word replies like "Brot" lose points — answer with a full subject + verb sentence and keep consistent "Sie" or "du".',
        ne: 'कार्डको शब्दलाई मुख्य विषयसँग जोड्नुहोस् ("Einkaufen" + "Sonntag" → आइतबार रोटी किन्ने)। "Brot" जस्तो एक-शब्द उत्तरले अंक काट्छ — पूरा कर्ता र क्रियासहित वाक्य बोल्नुहोस् अनि "Sie" वा "du" एउटैमा टिकिरहनुहोस्।',
      },
      protocol: [
        {
          label: { en: '1 · Check theme + word', ne: '१ · विषय + शब्द जोड्ने' },
          en: 'Read the theme at the top of the card first — your question must fit BOTH the theme and the keyword.',
          ne: 'कार्डको माथि लेखिएको विषय पहिला हेर्नुहोस् — तपाईंको प्रश्न विषय र शब्द दुवैसँग मिल्नुपर्छ।',
        },
        {
          label: { en: '2 · Use safe question frames', ne: '२ · सुरक्षित प्रश्न ढाँचा' },
          en: 'Fall back on three A1 Swiss-army frames: "Wann …?", "Wo kann man …?", and "Mögen / Machen Sie gern …?".',
          ne: 'तीन भरपर्दा A1 ढाँचा प्रयोग गर्नुहोस्: "Wann …?", "Wo kann man …?", र "Mögen / Machen Sie gern …?"।',
        },
        {
          label: { en: '3 · Answer in full sentences', ne: '३ · पूरा वाक्यमा उत्तर' },
          en: 'If you do not catch your partner’s question, say "Entschuldigung, bitte noch einmal!" — asking politely costs zero points.',
          ne: 'साथीको प्रश्न नबुझे "Entschuldigung, bitte noch einmal!" भन्नुहोस् — विनम्र भएर फेरि सोध्दा अंक काटिँदैन।',
        },
      ],
    },
    {
      teil: 3,
      title: 'Bitten formulieren',
      cardType: 'picture-cards',
      prepMin: 0,
      speakMin: 6,
      modeLabel: {
        en: 'Group requests · 2 rounds · no prep',
        ne: 'समूह अनुरोध · २ राउन्ड · तयारी समय छैन',
      },
      directionsDe: 'Ziehen Sie eine Bildkarte. Formulieren Sie eine höfliche Bitte für Ihre Partnerin oder Ihren Partner und reagieren Sie auf ihre oder seine Bitte.',
      promptTitle: 'Bildkarten: Höfliche Bitten im Alltag',
      cards: [
        {
          head: 'Bildkarte 1 · Fenster',
          prompt: '[Bild: Ein geschlossenes Fenster — im Raum ist es sehr warm]',
          cue: 'Können Sie bitte das Fenster aufmachen?',
        },
        {
          head: 'Bildkarte 2 · Kugelschreiber',
          prompt: '[Bild: Ein Kugelschreiber auf dem Tisch]',
          cue: 'Geben Sie mir bitte kurz Ihren Kugelschreiber?',
        },
        {
          head: 'Bildkarte 3 · Handy verboten',
          prompt: '[Bild: Durchgestrichenes Handy als Verbotsschild]',
          cue: 'Machen Sie bitte das Handy aus?',
        },
      ],
      partnerCues: [
        {
          speaker: 'Partnerin (Sita)',
          gender: 'female',
          de: 'Entschuldigung, hier ist es sehr warm. Können Sie bitte das Fenster aufmachen?',
          en: 'Excuse me, it is very warm here. Could you please open the window?',
          ne: 'माफ गर्नुहोस्, यहाँ धेरै गर्मी छ। कृपया झ्याल खोल्न सक्नुहुन्छ?',
        },
        {
          speaker: 'Partnerin (Sita)',
          gender: 'female',
          de: 'Haben Sie vielleicht einen Kugelschreiber für mich? Ich habe meinen vergessen.',
          en: 'Do you maybe have a pen for me? I forgot mine.',
          ne: 'तपाईंसँग मेरा लागि कलम छ कि? मैले मेरो बिर्सिएँ।',
        },
      ],
      modelTurns: [
        {
          speaker: 'Sita',
          gender: 'female',
          de: 'Entschuldigung, hier ist es sehr warm. Können Sie bitte das Fenster aufmachen?',
          marks: [
            ['Können Sie bitte', 'clue'],
            ['das Fenster aufmachen?', 'answer'],
          ],
        },
        {
          speaker: 'Lakshmi',
          gender: 'female',
          de: 'Ja, natürlich! Kein Problem, ich mache es sofort auf.',
          marks: [
            ['Ja, natürlich!', 'clue'],
            ['ich mache es sofort auf', 'answer'],
          ],
        },
        {
          speaker: 'Lakshmi',
          gender: 'female',
          de: 'Entschuldigung, geben Sie mir bitte kurz Ihren Kugelschreiber?',
          marks: [
            ['geben Sie mir bitte', 'clue'],
            ['Ihren Kugelschreiber?', 'answer'],
          ],
        },
        {
          speaker: 'Sita',
          gender: 'female',
          de: 'Gern, hier bitte schön!',
          marks: [
            ['Gern, hier bitte schön!', 'answer'],
          ],
        },
        {
          speaker: 'Lakshmi',
          gender: 'female',
          de: 'Entschuldigung, im Kurs darf man nicht telefonieren. Machen Sie bitte das Handy aus?',
          marks: [
            ['darf man nicht telefonieren', 'clue'],
            ['Machen Sie bitte das Handy aus?', 'answer'],
          ],
        },
        {
          speaker: 'Sita',
          gender: 'female',
          de: 'Oh, Entschuldigung! Ich mache es gleich aus.',
          marks: [
            ['Entschuldigung!', 'clue'],
            ['Ich mache es gleich aus', 'answer'],
          ],
        },
      ],
      examinerWatch: {
        en: 'Never just name the object ("Fenster!" or "Kugelschreiber!") — that scores 0. Always pair "bitte" with a request verb ("Können Sie bitte…", "Geben Sie mir bitte…", "Machen Sie bitte…") AND react politely to your partner.',
        ne: 'चित्रको नाम मात्र ("Fenster!" वा "Kugelschreiber!") नभन्नुहोस् — त्यसो गर्दा ० अंक आउँछ। सधैँ "bitte" सँग अनुरोध क्रिया ("Können Sie bitte…", "Geben Sie mir bitte…") जोड्नुहोस् र साथीको अनुरोधमा पनि विनम्र जवाफ दिनुहोस्।',
      },
      protocol: [
        {
          label: { en: '1 · Object vs. crossed-out', ne: '१ · वस्तु कि निषेध चिन्ह?' },
          en: 'Normal object → ask to get/borrow/open it ("Geben Sie mir bitte…"). Crossed-out sign → politely ask to stop ("Machen Sie bitte … aus").',
          ne: 'साधारण वस्तु भए माग्ने वा खोल्न भन्ने ("Geben Sie mir bitte…")। काटिएको चिन्ह भए बन्द गर्न विनम्र अनुरोध गर्ने ("Machen Sie bitte … aus")।',
        },
        {
          label: { en: '2 · Always include "bitte"', ne: '२ · सधैँ "bitte" जोड्ने' },
          en: 'Start with "Entschuldigung, können Sie bitte …?" — one formula handles almost every A1 picture card cleanly.',
          ne: '"Entschuldigung, können Sie bitte …?" बाट सुरु गर्नुहोस् — यही एउटै ढाँचाले प्रायः सबै A1 चित्र कार्ड मिल्छ।',
        },
        {
          label: { en: '3 · React with a phrase', ne: '३ · विनम्र जवाफ दिने' },
          en: 'Keep three instant reactions ready: "Ja, natürlich!", "Gern, hier bitte schön!", or "Tut mir leid, ich habe keinen."',
          ne: 'तीनवटा तयारी जवाफ राख्नुहोस्: "Ja, natürlich!", "Gern, hier bitte schön!", वा "Tut mir leid, ich habe keinen."।',
        },
      ],
    },
  ],
}
