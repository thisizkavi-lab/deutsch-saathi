// Goethe-Zertifikat A2 — Full Exam Walkthrough (13 Teile: 4 Hören, 4 Lesen, 2 Schreiben, 3 Sprechen).
// Calibrated to the official Goethe A2 Wortliste (~1,300 words), exact 1×/2× audio rules,
// authentic distractor engineering, and 100/100 vs. 65/100 scoring benchmarks.

export const WALKTHROUGH_A2 = {
  hoeren: [
    {
      teil: 1,
      title: 'Radio & Durchsagen',
      plays: 2,
      preReadSec: 15,
      transferMin: 5,
      directionsDe:
        'Sie hören zwei kurze Texte. Sie hören jeden Text zweimal. Wählen Sie für die Aufgaben 1 und 2 die richtige Lösung a, b oder c.',
      scenario: {
        de: 'Sie hören eine Radio-Durchsage zum Sommerfest und eine Nachricht auf dem Anrufbeantworter einer Fahrradwerkstatt.',
        en: 'You hear a radio announcement about a summer street festival and a voicemail from a bike repair shop.',
        ne: 'तपाईँ समर फेस्टिवलबारे रेडियो घोषणा र साइकल मर्मत पसलको भ्वाइसमेल सुन्नुहुन्छ।',
      },
      turns: [
        {
          speaker: 'Ansage',
          gender: 'female',
          de: 'Nummer eins.',
        },
        {
          speaker: 'Radio-Moderatorin',
          gender: 'female',
          de: 'Guten Morgen aus dem Studio! Heute beginnt das große Sommerfest am Rathausplatz. Wegen des Regens startet das Open-Air-Konzert nicht wie geplant um 18 Uhr, sondern erst eine Stunde später um 19 Uhr. Wer trocken sitzen möchte, kann schon ab 17 Uhr die Fotoausstellung im Rathaus besuchen. Der Eintritt ist frei!',
          marks: [
            ['nicht wie geplant um 18 Uhr', 'trap'],
            ['sondern erst eine Stunde später um 19 Uhr', 'answer'],
            ['schon ab 17 Uhr', 'trap'],
          ],
        },
        {
          speaker: 'Ansage',
          gender: 'female',
          de: 'Nummer zwei.',
        },
        {
          speaker: 'Herr Sommer (Werkstatt)',
          gender: 'male',
          de: 'Guten Tag, Herr Weber, hier ist die Fahrradwerkstatt Sommer. Ihr Rad ist leider noch nicht fertig, weil das neue Licht erst morgen früh kommt. Sie wollten es ja eigentlich am Donnerstag abholen, aber das klappt leider nicht. Kommen Sie bitte am Freitag ab 14 Uhr vorbei – am Samstag haben wir diesmal geschlossen.',
          marks: [
            ['noch nicht fertig', 'clue'],
            ['am Donnerstag abholen, aber das klappt leider nicht', 'trap'],
            ['am Freitag ab 14 Uhr vorbei', 'answer'],
            ['am Samstag haben wir diesmal geschlossen', 'trap'],
          ],
        },
      ],
      questions: [
        {
          num: 1,
          format: 'mc3',
          prompt: 'Wann beginnt das Konzert heute?',
          options: [
            { key: 'a', text: 'Um 17 Uhr.' },
            { key: 'b', text: 'Um 18 Uhr.' },
            { key: 'c', text: 'Um 19 Uhr.' },
          ],
          answer: 'c',
          trapTag: {
            de: 'Korrektur- & Zeit-Falle',
            en: 'Correction & time trap',
            ne: 'समय सच्याउने जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: 17:00 is when the indoor photo exhibition opens, not the concert.',
              ne: 'जाल: १७:०० बजे भित्रको फोटो प्रदर्शनी खुल्ने समय हो, कन्सर्ट होइन।',
            },
            b: {
              en: 'Trap: 18:00 was the old plan, cancelled by "nicht wie geplant".',
              ne: 'जाल: १८:०० बजे पुरानो योजना थियो, जुन "nicht wie geplant" भनेर रद्द गरियो।',
            },
            c: {
              en: 'Correct: "sondern erst eine Stunde später um 19 Uhr" gives the real start time.',
              ne: 'सही: "sondern erst eine Stunde später um 19 Uhr" ले खास सुरु हुने समय दिन्छ।',
            },
          },
          evidence: 'nicht wie geplant um 18 Uhr, sondern erst eine Stunde später um 19 Uhr',
          decodeNote: {
            en: 'In Goethe A2 announcements, every spoken number is a trap until you match it to the exact noun in the question ("Konzert") and hear "sondern".',
            ne: 'Goethe A2 को घोषणामा बोलिएको हरेक समय जाल हुन सक्छ — प्रश्नको मुख्य शब्द ("Konzert") र "sondern" पछिको समय मात्र पक्का मान्नुहोस्।',
          },
        },
        {
          num: 2,
          format: 'mc3',
          prompt: 'Wann soll Herr Weber sein Fahrrad abholen?',
          options: [
            { key: 'a', text: 'Am Donnerstag.' },
            { key: 'b', text: 'Am Freitag.' },
            { key: 'c', text: 'Am Samstag.' },
          ],
          answer: 'b',
          trapTag: {
            de: 'Verneinungs- & Plan-Falle',
            en: 'Cancelled-plan trap',
            ne: 'रद्द भएको योजनाको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: Thursday was his original plan, cancelled right after with "aber das klappt leider nicht".',
              ne: 'जाल: बिहीबार पहिलाको योजना थियो, तर तुरुन्तै "aber das klappt leider nicht" भनेर काटियो।',
            },
            b: {
              en: 'Correct: The mechanic directly asks him to come on Friday from 14:00 ("Kommen Sie bitte am Freitag ab 14 Uhr vorbei").',
              ne: 'सही: पसलेले सिधै शुक्रबार १४ बजेपछि आउनुस् ("am Freitag ab 14 Uhr vorbei") भन्छन्।',
            },
            c: {
              en: 'Trap: Saturday is mentioned only to say the shop is closed ("haben wir diesmal geschlossen").',
              ne: 'जाल: शनिबार पसल बन्द छ ("diesmal geschlossen") भन्न मात्र बोलिएको हो।',
            },
          },
          evidence: 'Kommen Sie bitte am Freitag ab 14 Uhr vorbei',
          decodeNote: {
            en: 'Watch out for "eigentlich ... aber": whatever day or time sits next to "eigentlich" is almost always cancelled in A2 voicemails.',
            ne: '"eigentlich ... aber" सुन्नेबित्तिकै सचेत हुनुहोस् — "eigentlich" सँग आएको दिन वा समय A2 भ्वाइसमेलमा प्रायः रद्द हुन्छ।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Lock the noun', ne: '१. मुख्य शब्द समात्ने' },
          en: 'Before play 1, underline the exact target word ("Konzert", "abholen") so other times cannot fool you.',
          ne: 'पहिलो पटक सुन्नुअघि प्रश्नको मुख्य शब्द ("Konzert", "abholen") चिन्नुहोस्, ताकि अरू समयले नझुक्याओस्।',
        },
        {
          label: { en: '2. Cross out flips', ne: '२. बदलिएको काट्ने' },
          en: 'Play 1: When you hear "nicht ... sondern" or "aber das klappt nicht", cross off the old option right away.',
          ne: 'पहिलो प्लेमा "nicht ... sondern" वा "aber das klappt nicht" सुन्नेबित्तिकै पुरानो विकल्प काट्नुहोस्।',
        },
        {
          label: { en: '3. Verify on play 2', ne: '३. दोस्रो प्लेमा पक्का' },
          en: 'Play 2: Double-check the exact day or hour after the correction and watch for "geschlossen" at the end.',
          ne: 'दोस्रो प्लेमा सच्याइएको सही दिन वा समय दोहोर्‍याएर पक्का गर्नुहोस् र अन्त्यको "geschlossen" मा ध्यान दिनुहोस्।',
        },
      ],
    },
    {
      teil: 2,
      title: 'Zusammenhängendes Gespräch',
      plays: 1,
      preReadSec: 20,
      transferMin: 5,
      directionsDe:
        'Sie hören ein Gespräch. Sie hören den Text einmal. Was machen die Kollegen für die Abschiedsfeier? Wählen Sie für die Aufgaben 1 und 2 die passende Aktivität a bis e.',
      scenario: {
        de: 'Sabine und Daniel sprechen im Büro darüber, wer am Freitag welche Aufgabe für die Abschiedsfeier übernimmt.',
        en: 'Sabine and Daniel talk at the office about who is doing which task for Friday’s farewell party.',
        ne: 'साबिना र ड्यानियल अफिसमा शुक्रबारको बिदाइ पार्टीमा कसले कुन काम गर्ने भन्ने कुरा गर्दै छन्।',
      },
      turns: [
        {
          speaker: 'Sabine',
          gender: 'female',
          de: 'Hi Daniel, ich habe gerade die Liste für unsere Abschiedsfeier am Freitag fertig gemacht. Ich habe schon alle Einladungen geschrieben und per E-Mail verschickt.',
          marks: [['Ich habe schon alle Einladungen geschrieben', 'clue']],
        },
        {
          speaker: 'Daniel',
          gender: 'male',
          de: 'Super, danke! Und was macht eigentlich Tobias? Er wollte doch Getränke kaufen, oder?',
          marks: [
            ['was macht eigentlich Tobias?', 'clue'],
            ['wollte doch Getränke kaufen', 'trap'],
          ],
        },
        {
          speaker: 'Sabine',
          gender: 'female',
          de: 'Das war erst so geplant, aber sein Auto ist in der Werkstatt. Deshalb kauft jetzt Martin die Getränke. Tobias bringt dafür seine Boxen mit und sucht die Musik aus – das macht er ja total gern.',
          marks: [
            ['erst so geplant, aber sein Auto ist in der Werkstatt', 'trap'],
            ['kauft jetzt Martin die Getränke', 'clue'],
            ['Tobias bringt dafür seine Boxen mit und sucht die Musik aus', 'answer'],
          ],
        },
        {
          speaker: 'Daniel',
          gender: 'male',
          de: 'Stimmt, Tobias hat immer gute Playlists! Und Miriam? Backt sie wieder ihren Schokoladenkuchen?',
          marks: [
            ['Und Miriam?', 'clue'],
            ['Backt sie wieder ihren Schokoladenkuchen?', 'trap'],
          ],
        },
        {
          speaker: 'Sabine',
          gender: 'female',
          de: 'Leider nicht, sie hat diese Woche abends einen Kurs und keine Zeit zum Backen. Den Kuchen holen wir einfach beim Bäcker. Miriam kommt am Freitag eine Stunde früher und schmückt den Raum mit Blumen und Luftballons.',
          marks: [
            ['Leider nicht', 'clue'],
            ['keine Zeit zum Backen', 'trap'],
            ['schmückt den Raum mit Blumen und Luftballons', 'answer'],
          ],
        },
      ],
      questions: [
        {
          num: 1,
          format: 'match',
          prompt: 'Was macht Tobias für die Feier?',
          options: [
            { key: 'a', text: 'Getränke kaufen' },
            { key: 'b', text: 'Kuchen backen' },
            { key: 'c', text: 'Musik aussuchen' },
            { key: 'd', text: 'Einladungen schreiben' },
            { key: 'e', text: 'den Raum schmücken' },
          ],
          answer: 'c',
          trapTag: {
            de: 'Planwechsel-Falle',
            en: 'Swapped-plan trap',
            ne: 'जिम्मेवारी फेरिएको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: Tobias planned to buy drinks, but his car is in the shop so Martin took over.',
              ne: 'जाल: टोबियासले पेय पदार्थ किन्ने योजना थियो, तर गाडी बिग्रिएकाले अब मार्टिनले किन्छन्।',
            },
            b: {
              en: 'Trap: Cake is discussed for Miriam later, and they will buy it from the bakery anyway.',
              ne: 'जाल: केकको कुरा पछि मिरियमसँग आउँछ, त्यो पनि बेकरीबाट किन्ने भनिएको छ।',
            },
            c: {
              en: 'Correct: Sabine says Tobias brings his speakers and picks the music ("sucht die Musik aus").',
              ne: 'सही: साबिना भन्छिन्, टोबियासले स्पिकर ल्याएर म्युजिक छान्छन् ("sucht die Musik aus")।',
            },
            d: {
              en: 'Trap: Sabine already wrote and emailed the invitations herself.',
              ne: 'जाल: निम्तो त साबिनाले आफैँ लेखेर पठाइसकिन्।',
            },
            e: {
              en: 'Trap: Decorating the room is Miriam’s job, not Tobias’s.',
              ne: 'जाल: कोठा सजाउने काम मिरियमको हो, टोबियासको होइन।',
            },
          },
          evidence: 'Tobias bringt dafür seine Boxen mit und sucht die Musik aus',
          decodeNote: {
            en: 'In 1× matching tasks, the first activity linked to a name is often a past plan ("wollte doch", "erst so geplant"). Wait for "dafür" or "jetzt"!',
            ne: '१× मात्र बज्ने मिलान प्रश्नमा नामसँगै सुरुमै आएको काम प्रायः पुरानो योजना ("wollte doch", "erst so geplant") हुन्छ — "dafür" वा "jetzt" नसुनेसम्म नलगाउनुहोस्।',
          },
        },
        {
          num: 2,
          format: 'match',
          prompt: 'Was macht Miriam für die Feier?',
          options: [
            { key: 'a', text: 'Getränke kaufen' },
            { key: 'b', text: 'Kuchen backen' },
            { key: 'c', text: 'Musik aussuchen' },
            { key: 'd', text: 'Einladungen schreiben' },
            { key: 'e', text: 'den Raum schmücken' },
          ],
          answer: 'e',
          trapTag: {
            de: 'Frage-Verneinungs-Falle',
            en: 'Rejected-guess trap',
            ne: 'अनुमान काटिने जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: Martin buys the drinks.',
              ne: 'जाल: पेय पदार्थ मार्टिनले किन्छन्।',
            },
            b: {
              en: 'Trap: Daniel guesses she will bake cake, but Sabine immediately rejects it ("Leider nicht ... keine Zeit zum Backen").',
              ne: 'जाल: ड्यानियलले केक बनाउँछिन् कि भनेर सोध्छन्, तर साबिनाले तुरुन्तै "Leider nicht" भनेर अस्वीकार गर्छिन्।',
            },
            c: {
              en: 'Trap: Picking music is Tobias’s task.',
              ne: 'जाल: म्युजिक छान्ने काम टोबियासको हो।',
            },
            d: {
              en: 'Trap: Sabine already sent the invitations.',
              ne: 'जाल: निम्तो साबिनाले पठाइसकिन्।',
            },
            e: {
              en: 'Correct: Miriam comes an hour early to decorate the room ("schmückt den Raum mit Blumen und Luftballons").',
              ne: 'सही: मिरियम एक घण्टा अगाडि आएर कोठा सजाउँछिन् ("schmückt den Raum")।',
            },
          },
          evidence: 'Miriam kommt am Freitag eine Stunde früher und schmückt den Raum',
          decodeNote: {
            en: 'Never pick an option just because Speaker 1 asks about it in a yes/no question ("Backt sie...?"). Wait for Speaker 2’s answer!',
            ne: 'पहिलो मान्छेले प्रश्नमा ("Backt sie...?") सोध्दैमा त्यही उत्तर नछान्नुहोस् — अर्को मान्छेको जवाफ पूरा सुन्नुहोस्।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Pre-read a–e fast', ne: '१. a–e पहिला पढ्ने' },
          en: 'Audio plays ONCE only. Read all 5 verbs ("kaufen", "backen", "aussuchen", "schreiben", "schmücken") in the 20s pre-read.',
          ne: 'अडियो एक पटक मात्र बज्छ। २० सेकेन्डमै ५ वटै क्रिया छिटो पढेर दिमागमा राख्नुहोस्।',
        },
        {
          label: { en: '2. Track name cues', ne: '२. नाममा ध्यान दिने' },
          en: 'Listen for the name cue ("Und was macht Tobias?", "Und Miriam?") — each question follows the dialogue order.',
          ne: '"Und was macht Tobias?", "Und Miriam?" जस्ता नामका संकेत सुन्नुहोस् — प्रश्न संवादकै क्रममा आउँछन्।',
        },
        {
          label: { en: '3. Wait past the turn', ne: '३. जवाफ पूरा सुन्ने' },
          en: 'Ignore the first guess; mark your letter only after the second speaker confirms the final job.',
          ne: 'पहिलो अनुमान छोडेर अर्को मान्छेले अन्तिम काम पक्का गरेपछि मात्र अक्षर छान्नुहोस्।',
        },
      ],
    },
    {
      teil: 3,
      title: 'Fünf Einzelgespräche',
      plays: 1,
      preReadSec: 15,
      transferMin: 5,
      directionsDe:
        'Sie hören zwei kurze Alltagsgespräche. Sie hören jeden Text einmal. Wählen Sie für die Aufgaben 1 und 2 die richtige Lösung a, b oder c.',
      scenario: {
        de: 'Zwei typische A2-Dialoge (nur einmal hören!): Alle drei Antwortmöglichkeiten werden laut genannt – die echte Entscheidung fällt erst ganz am Ende.',
        en: 'Two classic A2 dialogues (played ONCE only!): All three answer choices are spoken aloud — the real decision only lands at the very end.',
        ne: 'दुई वटा क्लासिक A2 संवाद (एक पटक मात्र!): तीनवटै विकल्प बोलिन्छन् — असली निर्णय एकदमै अन्त्यमा मात्र आउँछ।',
      },
      turns: [
        {
          speaker: 'Ansage',
          gender: 'female',
          de: 'Nummer eins.',
        },
        {
          speaker: 'Anna',
          gender: 'female',
          de: 'Lukas, wir müssen noch ein Geschenk für Omas Geburtstag kaufen. Wie wäre es mit einem schönen Buch? Sie liest doch gern.',
          marks: [['einem schönen Buch', 'trap']],
        },
        {
          speaker: 'Lukas',
          gender: 'male',
          de: 'Hm, sie hat gerade erst drei neue Bücher bekommen. Vielleicht lieber warme Handschuhe für den Winter?',
          marks: [
            ['gerade erst drei neue Bücher bekommen', 'clue'],
            ['warme Handschuhe', 'trap'],
          ],
        },
        {
          speaker: 'Anna',
          gender: 'female',
          de: 'Gute Idee! Warte mal – wir kennen ihre Größe gar nicht. Lass uns einfach eine schöne Teekanne nehmen, ihre alte ist letzte Woche kaputtgegangen.',
          marks: [
            ['Gute Idee!', 'trap'],
            ['Warte mal – wir kennen ihre Größe gar nicht.', 'clue'],
            ['eine schöne Teekanne nehmen', 'answer'],
          ],
        },
        {
          speaker: 'Lukas',
          gender: 'male',
          de: 'Stimmt, perfekt! Dann kaufen wir die Teekanne.',
          marks: [['Dann kaufen wir die Teekanne.', 'answer']],
        },
        {
          speaker: 'Ansage',
          gender: 'female',
          de: 'Nummer zwei.',
        },
        {
          speaker: 'Nora',
          gender: 'female',
          de: 'Sag mal, wie fahren wir am Sonntag zu deinen Eltern? Nehmen wir wieder das Auto?',
          marks: [['das Auto', 'trap']],
        },
        {
          speaker: 'Ben',
          gender: 'male',
          de: 'Ungern, auf der Autobahn gibt es gerade viele Baustellen. Ich wollte eigentlich den Fernbus buchen, weil er so billig ist.',
          marks: [
            ['Ungern', 'clue'],
            ['eigentlich den Fernbus buchen', 'trap'],
          ],
        },
        {
          speaker: 'Nora',
          gender: 'female',
          de: 'Der Bus braucht aber fast vier Stunden! Schau mal hier auf meinem Handy: Für den Zug gibt es heute ein günstiges Wochenendticket.',
          marks: [
            ['braucht aber fast vier Stunden', 'clue'],
            ['Für den Zug gibt es heute ein günstiges Wochenendticket', 'answer'],
          ],
        },
        {
          speaker: 'Ben',
          gender: 'male',
          de: 'Ach, super! Dann fahren wir doch lieber mit dem Zug.',
          marks: [['doch lieber mit dem Zug', 'answer']],
        },
      ],
      questions: [
        {
          num: 1,
          format: 'mc3',
          prompt: 'Was kaufen Anna und Lukas für ihre Oma?',
          options: [
            { key: 'a', text: 'Ein Buch.' },
            { key: 'b', text: 'Handschuhe.' },
            { key: 'c', text: 'Eine Teekanne.' },
          ],
          answer: 'c',
          trapTag: {
            de: 'Späte-Wende-Falle (Alle 3 genannt)',
            en: 'Late-pivot trap (all 3 spoken)',
            ne: 'अन्तिम मोडको जाल (तीनवटै बोलिने)',
          },
          whyOptions: {
            a: {
              en: 'Trap: Suggested first, then dropped because Grandma just received three new books.',
              ne: 'जाल: किताब सुरुमै प्रस्ताव गरियो, तर हजुरआमाले भर्खरै ३ वटा नयाँ किताब पाइसकेकाले काटियो।',
            },
            b: {
              en: 'Trap: Anna even says "Gute Idee!" before pivoting with "Warte mal – wir kennen ihre Größe gar nicht".',
              ne: 'जाल: अन्नाले "Gute Idee!" भने पनि तुरुन्तै "Warte mal" भनेर साइज थाहा नभएको कारणले रद्द गरिन्।',
            },
            c: {
              en: 'Correct: Both agree at the very end to buy a teapot ("Dann kaufen wir die Teekanne").',
              ne: 'सही: एकदमै अन्त्यमा दुवै जना चियादानी किन्नेमा सहमत हुन्छन् ("Dann kaufen wir die Teekanne")।',
            },
          },
          evidence: 'Lass uns einfach eine schöne Teekanne nehmen ... Dann kaufen wir die Teekanne.',
          decodeNote: {
            en: 'Classic Goethe A2 Teil 3 move: a fake agreement ("Gute Idee!") followed immediately by "Warte mal" or "Aber". Never tick before the final turn!',
            ne: 'Goethe A2 Teil 3 को चर्चित जाल: पहिला "Gute Idee!" जस्तो सहमति देखाएर तुरुन्तै "Warte mal" वा "Aber" ले मोड्छ। अन्तिम लाइन नसकिँदासम्म उत्तर नछान्नुहोस्।',
          },
        },
        {
          num: 2,
          format: 'mc3',
          prompt: 'Wie fahren Nora und Ben am Sonntag zu Bens Eltern?',
          options: [
            { key: 'a', text: 'Mit dem Auto.' },
            { key: 'b', text: 'Mit dem Zug.' },
            { key: 'c', text: 'Mit dem Bus.' },
          ],
          answer: 'b',
          trapTag: {
            de: 'Späte-Wende-Falle (doch lieber)',
            en: 'Late-pivot trap ("doch lieber")',
            ne: 'अन्तिम मोडको जाल (doch lieber)',
          },
          whyOptions: {
            a: {
              en: 'Trap: Ben rejects the car right away ("Ungern") due to highway roadworks.',
              ne: 'जाल: राजमार्गमा मर्मत काम धेरै भएकाले बेनले सुरुमै "Ungern" भनेर कार अस्वीकार गर्छन्।',
            },
            b: {
              en: 'Correct: Nora finds a cheap weekend train ticket and Ben confirms "doch lieber mit dem Zug".',
              ne: 'सही: नोराले सस्तो ट्रेन टिकट देखाउँछिन् र बेनले अन्त्यमा "doch lieber mit dem Zug" पक्का गर्छन्।',
            },
            c: {
              en: 'Trap: Ben says "wollte eigentlich den Fernbus buchen", but Nora rejects it because it takes almost four hours.',
              ne: 'जाल: बेनले "eigentlich" भनेर बसको कुरा निकाले, तर ४ घण्टा लाग्ने भएकाले नोराले काटिन्।',
            },
          },
          evidence: 'Dann fahren wir doch lieber mit dem Zug.',
          decodeNote: {
            en: 'Listen for the golden A2 decision markers at the end: "Dann ... wir", "doch lieber", "Stimmt, perfekt!".',
            ne: 'संवादको अन्त्यमा आउने सुनौलो निर्णय संकेत सुन्नुहोस्: "Dann ... wir", "doch lieber", "Stimmt, perfekt!"।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Expect all 3 words', ne: '१. तीनवटै शब्द सुनिन्छन्' },
          en: 'Hearing an option word means NOTHING in Teil 3 — Goethe speaks all 3 options on purpose.',
          ne: 'Teil 3 मा विकल्पको शब्द कानमा पर्नु मात्र प्रमाण होइन — तीनवटै विकल्प जानीजानी बोलिन्छन्।',
        },
        {
          label: { en: '2. Catch rejection cues', ne: '२. अस्वीकार चिन्नुहोस्' },
          en: 'Cross out options when you hear "Ungern", "Warte mal", "eigentlich", or "aber ...".',
          ne: '"Ungern", "Warte mal", "eigentlich", वा "aber" सुन्नेबित्तिकै त्यो विकल्प काटिहाल्नुहोस्।',
        },
        {
          label: { en: '3. Hold till last line', ne: '३. अन्तिम लाइन कुर्ने' },
          en: 'Keep your pen lifted until both speakers agree in the last sentence ("Dann kaufen/fahren wir ...").',
          ne: 'अन्तिम वाक्यमा दुवै जना सहमत नभएसम्म उत्तरमा चिह्न नलगाउनुहोस्।',
        },
      ],
    },
    {
      teil: 4,
      title: 'Radiointerview',
      plays: 2,
      preReadSec: 25,
      transferMin: 5,
      directionsDe:
        'Sie hören ein Radiointerview. Sie hören den Text zweimal. Wählen Sie für die Aufgaben 1 und 2: Ja oder Nein.',
      scenario: {
        de: 'Im Radiointerview spricht Jonas Krüger über sein Reparatur-Café, das er jeden Samstag in seinem Stadtteil organisiert.',
        en: 'In a radio interview, Jonas Krüger talks about the neighborhood repair café he runs every Saturday.',
        ne: 'रेडियो इन्टरभ्यूमा जोनास क्रुगरले हरेक शनिबार आफ्नो टोलमा चलाउने रिपेयर-क्याफेबारे बताउँदै छन्।',
      },
      turns: [
        {
          speaker: 'Moderatorin',
          gender: 'female',
          de: 'Willkommen bei Radio Stadtleben! Heute ist Jonas Krüger bei uns. Herr Krüger, Sie leiten seit zwei Jahren ein Reparatur-Café. Wie funktioniert das genau? Müssen die Leute viel Geld bezahlen?',
          marks: [
            ['seit zwei Jahren', 'clue'],
            ['viel Geld bezahlen?', 'clue'],
          ],
        },
        {
          speaker: 'Jonas Krüger',
          gender: 'male',
          de: 'Hallo! Nein, die Hilfe bei uns ist komplett kostenlos. Die Besucher bringen kaputte Toaster, Lampen oder Fahrräder mit und wir reparieren sie gemeinsam. Wer möchte, kann am Ende ein paar Euro für Kaffee und Werkzeug in unsere Kasse legen, aber das ist freiwillig.',
          marks: [
            ['komplett kostenlos', 'answer'],
            ['ein paar Euro für Kaffee und Werkzeug', 'trap'],
            ['das ist freiwillig', 'clue'],
          ],
        },
        {
          speaker: 'Moderatorin',
          gender: 'female',
          de: 'Das klingt toll! Aber arbeiten dort nur echte Techniker, oder darf jeder mithelfen?',
          marks: [
            ['nur echte Techniker', 'trap'],
            ['darf jeder mithelfen?', 'clue'],
          ],
        },
        {
          speaker: 'Jonas Krüger',
          gender: 'male',
          de: 'Wir haben zwar zwei Elektriker im Team, aber man braucht keine spezielle Ausbildung. Viele Helfer sind Studenten oder Rentner, die einfach gern basteln oder Kleidung nähen. Wichtig ist nur, dass man Geduld hat.',
          marks: [
            ['zwar zwei Elektriker', 'trap'],
            ['braucht keine spezielle Ausbildung', 'clue'],
          ],
        },
        {
          speaker: 'Moderatorin',
          gender: 'female',
          de: 'Und was macht Ihnen persönlich am meisten Spaß daran? Haben Sie das Café für die Umwelt gestartet?',
          marks: [['für die Umwelt gestartet?', 'trap']],
        },
        {
          speaker: 'Jonas Krüger',
          gender: 'male',
          de: 'Klar, weniger Müll ist heute super wichtig. Aber ehrlich gesagt war mein Hauptgrund ein anderer: Ich bin neu in die Stadt gezogen und wollte nette Nachbarn kennenlernen. Heute kommen jeden Samstag über vierzig Menschen zum Reden und Reparieren.',
          marks: [
            ['weniger Müll ist heute super wichtig', 'trap'],
            ['mein Hauptgrund ein anderer', 'clue'],
            ['wollte nette Nachbarn kennenlernen', 'answer'],
          ],
        },
      ],
      questions: [
        {
          num: 1,
          format: 'jn',
          prompt: 'Die Besucher müssen im Reparatur-Café für die Reparatur bezahlen.',
          options: [
            { key: 'Ja', label: 'Ja', text: '' },
            { key: 'Nein', label: 'Nein', text: '' },
          ],
          answer: 'Nein',
          trapTag: {
            de: 'Modalverb-Falle (müssen vs. freiwillig)',
            en: 'Must vs. optional trap',
            ne: 'अनिवार्य बनाम ऐच्छिक जाल',
          },
          whyOptions: {
            Ja: {
              en: 'Trap: He mentions putting "a few euros" into the box, which sounds like paying — but he says it is optional ("freiwillig"), not required ("müssen").',
              ne: 'जाल: बाकसमा केही युरो हाल्न सकिने कुरा आउँछ, तर त्यो ऐच्छिक ("freiwillig") मात्र हो, अनिवार्य ("müssen") होइन।',
            },
            Nein: {
              en: 'Correct: Jonas clearly states the repair help is completely free ("komplett kostenlos") and donations are voluntary.',
              ne: 'सही: जोनासले मर्मत सहयोग पूरै नि:शुल्क ("komplett kostenlos") र सहयोग रकम ऐच्छिक भएको स्पष्ट भन्छन्।',
            },
          },
          evidence: 'Nein, die Hilfe bei uns ist komplett kostenlos ... aber das ist freiwillig.',
          decodeNote: {
            en: 'Always circle modal verbs like "müssen", "nur", or "immer" in Ja/Nein statements — Goethe loves swapping "kann / freiwillig" with "müssen" to make a statement Nein.',
            ne: 'Ja/Nein वाक्यमा "müssen", "nur", वा "immer" जस्ता कडा शब्दमा गोलो लगाउनुहोस् — अडियोमा "freiwillig" वा "kann" भए उत्तर Nein हुन्छ।',
          },
        },
        {
          num: 2,
          format: 'jn',
          prompt: 'Herr Krüger hat das Reparatur-Café vor allem begonnen, um neue Leute kennenzulernen.',
          options: [
            { key: 'Ja', label: 'Ja', text: '' },
            { key: 'Nein', label: 'Nein', text: '' },
          ],
          answer: 'Ja',
          trapTag: {
            de: 'Synonym- & Fokus-Falle',
            en: 'Synonym & main-reason trap',
            ne: 'समानार्थी र मुख्य कारणको जाल',
          },
          whyOptions: {
            Ja: {
              en: 'Correct: "vor allem" matches "mein Hauptgrund", and "neue Leute" matches "nette Nachbarn" after moving to a new city.',
              ne: 'सही: "vor allem" को अर्थ "mein Hauptgrund" सँग मिल्छ, र नयाँ शहरमा सरेर "nette Nachbarn kennenlernen" भन्नु नै नयाँ मान्छे चिन्नु हो।',
            },
            Nein: {
              en: 'Trap: He briefly agrees that less waste is important ("Klar, weniger Müll..."), before correcting with "Aber ehrlich gesagt war mein Hauptgrund ein anderer".',
              ne: 'जाल: उनले सुरुमा फोहोर कम गर्नु राम्रो हो भने पनि तुरुन्तै "Aber ehrlich gesagt war mein Hauptgrund ein anderer" भनेर असली मुख्य कारण बताउँछन्।',
            },
          },
          evidence: 'Aber ehrlich gesagt war mein Hauptgrund ein anderer: Ich bin neu in die Stadt gezogen und wollte nette Nachbarn kennenlernen.',
          decodeNote: {
            en: 'In A2 interviews, the host’s question ("für die Umwelt?") is often a polite setup for a "Klar, ... aber eigentlich ..." pivot by the guest.',
            ne: 'A2 इन्टरभ्यूमा प्रस्तोताले सोधेको अनुमानित कारण ("für die Umwelt?") मा पाहुनाले पहिला "Klar..." भनेर पछि "Aber..." बाट असली कारण भन्छन्।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Circle strong words', ne: '१. कडा शब्द चिन्ने' },
          en: 'In the 25s pre-read, circle words like "müssen", "vor allem", "nie", and "nur" — they decide Ja vs. Nein.',
          ne: '२५ सेकेन्डमा "müssen", "vor allem", "nie", "nur" जस्ता निर्णायक शब्द चिन्नुहोस्।',
        },
        {
          label: { en: '2. Follow host cues', ne: '२. प्रस्तोताको प्रश्न पछ्याउने' },
          en: 'Play 1: Each question from the radio host signals the exact section for the next Ja/Nein item.',
          ne: 'पहिलो प्लेमा रेडियो प्रस्तोताको हरेक नयाँ प्रश्नले अर्को Ja/Nein बुँदा सुरु भएको संकेत गर्छ।',
        },
        {
          label: { en: '3. Check "Klar, aber"', ne: '३. "Klar, aber" जाँच्ने' },
          en: 'Play 2: Confirm you did not fall for a polite "Klar" or optional detail before the guest’s real answer.',
          ne: 'दोस्रो प्लेमा पाहुनाको सुरुको "Klar" वा ऐच्छिक कुरामा होइन, "Aber" पछिको मुख्य भनाइमा उत्तर पक्का गर्नुहोस्।',
        },
      ],
    },
  ],

  lesen: [
    {
      teil: 1,
      title: 'Medientext / Blog',
      suggestedMin: 8,
      directionsDe:
        'Lesen Sie den Blog-Text und die Aufgaben 1 und 2. Wählen Sie für jede Aufgabe die richtige Lösung a, b oder c.',
      document: {
        docType: 'blog',
        header: 'mein-stadtteil-blog.de/abendmarkt-donnerstag',
        subhead: 'Veröffentlicht am 12. Juni · von Katrin Weiß',
        paragraphs: [
          {
            de: 'Seit einem Monat gibt es bei uns am Schillerplatz jeden Donnerstag einen Abendmarkt. Früher war hier nur vormittags ein normaler Wochenmarkt, aber viele Berufstätige konnten dann nicht einkaufen. Jetzt öffnen die Stände erst um 16 Uhr und bleiben bis 21 Uhr offen.',
            marks: [
              ['Früher war hier nur vormittags', 'trap'],
              ['viele Berufstätige konnten dann nicht einkaufen', 'answer'],
              ['erst um 16 Uhr', 'trap'],
            ],
          },
          {
            de: 'Besonders beliebt sind das frische Brot vom Dorf-Bäcker und der Käse aus den Bergen. Die Preise sind zwar etwas höher als im Supermarkt, dafür probiert man vor dem Kauf alles gratis. Ich treffe dort jede Woche meine Nachbarn und wir essen zusammen eine warme Suppe.',
            marks: [['Preise sind zwar etwas höher als im Supermarkt', 'trap']],
          },
          {
            de: 'Ein kleines Problem gibt es allerdings: Direkt am Platz findet man abends fast keinen Parkplatz. Deshalb empfehle ich die Straßenbahn Linie 4 – die Haltestelle ist direkt vor dem Markt. Bei starkem Regen fällt der Markt übrigens nicht aus, sondern zieht einfach in die alte Markthalle um.',
            marks: [
              ['fast keinen Parkplatz', 'trap'],
              ['Bei starkem Regen fällt der Markt übrigens nicht aus', 'clue'],
              ['zieht einfach in die alte Markthalle um', 'answer'],
            ],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'mc3',
          prompt: 'Warum gibt es den neuen Markt jetzt am Abend?',
          options: [
            { key: 'a', text: 'Weil viele Menschen vormittags arbeiten müssen.' },
            { key: 'b', text: 'Weil der normale Wochenmarkt zu teuer war.' },
            { key: 'c', text: 'Weil die Geschäfte am Platz schon um 16 Uhr schließen.' },
          ],
          answer: 'a',
          trapTag: {
            de: '1:1-Wort- & Ursachen-Falle',
            en: 'Keyword & wrong-reason trap',
            ne: 'शब्द मिल्ने तर कारण गलत जाल',
          },
          whyOptions: {
            a: {
              en: 'Correct: "viele Berufstätige konnten dann [vormittags] nicht einkaufen" directly explains why the market moved to the evening.',
              ne: 'सही: "viele Berufstätige konnten dann nicht einkaufen" भन्नुको अर्थ धेरै मान्छे बिहान काममा हुने भएकाले साँझ बजार राखिएको हो।',
            },
            b: {
              en: 'Trap: Higher prices are mentioned in paragraph 2 about the new market, not as a reason for changing the time.',
              ne: 'जाल: मूल्य अलि बढी भएको कुरा दोस्रो अनुच्छेदमा नयाँ बजारबारे छ, समय सार्नुको कारण होइन।',
            },
            c: {
              en: 'Trap: "16 Uhr" appears in the text, but that is when the market stalls open ("öffnen die Stände erst um 16 Uhr"), not when shops close.',
              ne: 'जाल: पाठमा "16 Uhr" त छ, तर त्यो बजारका स्टल खुल्ने समय हो, पसल बन्द हुने समय होइन।',
            },
          },
          evidence: 'Früher war hier nur vormittags ein normaler Wochenmarkt, aber viele Berufstätige konnten dann nicht einkaufen.',
          decodeNote: {
            en: 'Do not match "16 Uhr" blindly! Goethe A2 pairs a real number from the text with the opposite verb ("öffnen" vs. "schließen").',
            ne: '"16 Uhr" देख्नेबित्तिकै उत्तर नछान्नुहोस् — Goethe A2 ले पाठको सही समयसँग उल्टो क्रिया ("öffnen" बनाम "schließen") जोडेर जाल बनाउँछ।',
          },
        },
        {
          num: 2,
          format: 'mc3',
          prompt: 'Was passiert, wenn es am Donnerstag stark regnet?',
          options: [
            { key: 'a', text: 'Der Abendmarkt findet nicht statt.' },
            { key: 'b', text: 'Die Besucher fahren besser mit dem Auto hin.' },
            { key: 'c', text: 'Der Markt findet in einem Gebäude statt.' },
          ],
          answer: 'c',
          trapTag: {
            de: 'Verneinungs- & Synonym-Falle',
            en: 'Negation & synonym trap',
            ne: 'निषेध र समानार्थी जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: "fällt ... nicht aus" is a double clue — "ausfallen" means to be cancelled, and "nicht" flips it to "is NOT cancelled".',
              ne: 'जाल: "ausfallen" भनेको रद्द हुनु हो, तर अगाडि "nicht" छ — त्यसैले बजार रद्द हुँदैन।',
            },
            b: {
              en: 'Trap: Katrin warns there is almost no parking and recommends tram line 4 instead of a car.',
              ne: 'जाल: पार्किङ लगभग नपाइने भएकाले काट्रिनले कार होइन, ट्राम लाइन ४ चढ्न सल्लाह दिन्छिन्।',
            },
            c: {
              en: 'Correct: Moving into "die alte Markthalle" (the old market hall) is paraphrased as "in einem Gebäude" (inside a building).',
              ne: 'सही: "alte Markthalle" (पुरानो मार्केट हल) मा सार्नु भनेकै "in einem Gebäude" (भवनभित्र) हुनु हो।',
            },
          },
          evidence: 'Bei starkem Regen fällt der Markt übrigens nicht aus, sondern zieht einfach in die alte Markthalle um.',
          decodeNote: {
            en: 'Watch separable verbs at the end of a clause ("fällt ... nicht aus", "zieht ... um") — missing "nicht" or "aus" reverses the whole meaning.',
            ne: 'वाक्यको अन्त्यमा छुट्टिएर बस्ने क्रिया ("fällt ... nicht aus", "zieht ... um") पूरै पढ्नुहोस्, नत्र अर्थ ठ्याक्कै उल्टिन्छ।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Read questions first', ne: '१. प्रश्न पहिला पढ्ने' },
          en: 'Questions follow paragraph order (Q1 -> top, Q2 -> bottom). Spot the question word ("Warum?", "Was passiert?").',
          ne: 'प्रश्नहरू अनुच्छेदकै क्रममा हुन्छन् (Q1 -> माथि, Q2 -> तल)। पहिला "Warum?", "Was passiert?" चिन्नुहोस्।',
        },
        {
          label: { en: '2. Check the verb', ne: '२. क्रिया जाँच्ने' },
          en: 'When an option repeats a word like "16 Uhr" or "Regen", verify the verb and any "nicht" before picking it.',
          ne: 'विकल्पमा पाठकै शब्द ("16 Uhr", "Regen") दोहोरिएमा त्यसको क्रिया र "nicht" अनिवार्य जाँच्नुहोस्।',
        },
        {
          label: { en: '3. Hunt the synonym', ne: '३. समानार्थी खोज्ने' },
          en: 'Right answers usually reword the text ("Berufstätige" -> "arbeiten müssen", "Markthalle" -> "Gebäude").',
          ne: 'सही उत्तरमा प्रायः फरक शब्द हुन्छ ("Berufstätige" -> "arbeiten müssen", "Markthalle" -> "Gebäude")।',
        },
      ],
    },
    {
      teil: 2,
      title: 'Informationstafel',
      suggestedMin: 7,
      directionsDe:
        'Lesen Sie die Informationstafel und die Aufgaben 1 und 2. Wählen Sie für jede Aufgabe die richtige Lösung a, b oder c.',
      document: {
        docType: 'board',
        header: 'Stadtbibliothek & Kulturhaus am Park – Wegweiser',
        subhead: 'Öffnungszeiten: Di–Fr 10–19 Uhr · Sa 10–15 Uhr · Montag geschlossen',
        paragraphs: [
          {
            de: 'Erdgeschoss (EG): Information, Ausleihe und Rückgabe, Garderobe, Lesecafé (heißer Kaffee und Kuchen – Essen nur im Café erlaubt, bitte keine Getränke in die oberen Etagen mitnehmen!).',
            marks: [
              ['Essen nur im Café erlaubt', 'trap'],
              ['keine Getränke in die oberen Etagen mitnehmen', 'answer'],
            ],
          },
          {
            de: '1. Stock: Romane, Zeitungen und Zeitschriften, Kinderbereich mit Vorlese-Ecke (jeden Mittwoch um 15 Uhr gratis für Kinder ab 4 Jahren).',
            marks: [['jeden Mittwoch um 15 Uhr gratis für Kinder ab 4 Jahren', 'trap']],
          },
          {
            de: '2. Stock: Sachbücher, Sprachkurse (Bücher & CDs für Deutsch, Englisch, Spanisch), ruhige Arbeitsplätze mit WLAN. Drucken und Kopieren: 10 Cent pro Seite (Münzen oder Karte).',
            marks: [
              ['ruhige Arbeitsplätze mit WLAN', 'clue'],
              ['Drucken und Kopieren: 10 Cent pro Seite (Münzen oder Karte)', 'trap'],
            ],
          },
          {
            de: '3. Stock: Vortragssaal und Ausstellungen. Am Samstag ab 11 Uhr: Kostenlose Beratung für alle, die Hilfe am Smartphone oder Laptop brauchen (ohne Anmeldung).',
            marks: [
              ['Am Samstag ab 11 Uhr', 'answer'],
              ['Hilfe am Smartphone oder Laptop brauchen', 'answer'],
              ['ohne Anmeldung', 'clue'],
            ],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'mc3',
          prompt: 'Sie möchten im 2. Stock für eine Prüfung lernen und dabei einen Kaffee trinken. Was gilt?',
          options: [
            { key: 'a', text: 'Sie dürfen den Kaffee nicht mit in den 2. Stock nehmen.' },
            { key: 'b', text: 'Sie müssen zuerst im 1. Stock eine Karte kaufen.' },
            { key: 'c', text: 'Das Lesecafé im Erdgeschoss ist am Samstag geschlossen.' },
          ],
          answer: 'a',
          trapTag: {
            de: 'Etagen- & Regel-Falle',
            en: 'Cross-floor rule trap',
            ne: 'अर्को तलाको नियम जाल',
          },
          whyOptions: {
            a: {
              en: 'Correct: The ground-floor note states "bitte keine Getränke in die oberen Etagen mitnehmen" — that covers the 2nd floor too.',
              ne: 'सही: भुइँतलाको सूचनामै माथिल्ला तलामा पेय पदार्थ लैजान नपाइने ("keine Getränke in die oberen Etagen") लेखिएको छ।',
            },
            b: {
              en: 'Trap: "Karte" appears in the 2nd floor for paying 10 cents per print/copy, not buying a card on the 1st floor.',
              ne: 'जाल: "Karte" शब्द दोस्रो तलामा प्रिन्ट/फोटोकपीको पैसा तिर्ने सन्दर्भमा छ, पहिलो तलामा कार्ड किन्ने होइन।',
            },
            c: {
              en: 'Trap: The building is closed on Monday ("Montag geschlossen"), whereas Saturday is open 10–15:00.',
              ne: 'जाल: बन्द हुने दिन सोमबार ("Montag geschlossen") हो, शनिबार त १० देखि १५ बजेसम्म खुल्छ।',
            },
          },
          evidence: 'Essen nur im Café erlaubt, bitte keine Getränke in die oberen Etagen mitnehmen!',
          decodeNote: {
            en: 'Even if a question asks about the "2. Stock", check the ground-floor rules and top opening hours — Goethe A2 hides building-wide rules there!',
            ne: 'प्रश्नले "2. Stock" सोधे पनि भुइँतलाको नियम र माथिको खुल्ने समय हेर्नुहोस् — Goethe A2 ले भवनभरिका नियम त्यहीँ लुकाउँछ।',
          },
        },
        {
          num: 2,
          format: 'mc3',
          prompt: 'Ihr Großvater hat Probleme mit seinem neuen Handy und braucht Hilfe. Wohin soll er gehen?',
          options: [
            { key: 'a', text: 'In den 1. Stock am Mittwoch.' },
            { key: 'b', text: 'In den 2. Stock zum Drucken.' },
            { key: 'c', text: 'In den 3. Stock am Samstag.' },
          ],
          answer: 'c',
          trapTag: {
            de: 'Synonym- & Etagen-Falle',
            en: 'Synonym & floor trap',
            ne: 'समानार्थी र तलाको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: Wednesday on the 1st floor is free story reading for children aged 4 and up.',
              ne: 'जाल: पहिलो तलामा बुधबार ४ वर्षमाथिका बालबालिकाका लागि कथा सुनाउने कार्यक्रम छ।',
            },
            b: {
              en: 'Trap: The 2nd floor offers Wi-Fi and printing, not personal help with a mobile phone.',
              ne: 'जाल: दोस्रो तलामा वाइफाइ र प्रिन्टिङ मात्र छ, मोबाइल सिकाउने सेवा होइन।',
            },
            c: {
              en: 'Correct: The 3rd floor offers free help with smartphones and laptops every Saturday from 11:00 ("Handy" = "Smartphone").',
              ne: 'सही: तेस्रो तलामा शनिबार ११ बजेपछि "Smartphone" (Handy) र ल्यापटपको नि:शुल्क सल्लाह पाइन्छ।',
            },
          },
          evidence: '3. Stock: ... Am Samstag ab 11 Uhr: Kostenlose Beratung für alle, die Hilfe am Smartphone oder Laptop brauchen',
          decodeNote: {
            en: 'Scan directories by meaning, not identical spelling: "Handy" in the question maps to "Smartphone" on the board.',
            ne: 'सूचना बोर्डमा उही शब्द होइन, अर्थ खोज्नुहोस्: प्रश्नको "Handy" बोर्डमा "Smartphone" बनेर आउँछ।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Scan headers only', ne: '१. शीर्षक मात्र स्क्यान' },
          en: 'Never read an info board top to bottom first. Read Q1, then jump straight to the matching floor and top subtitle.',
          ne: 'सूचना बोर्ड सुरुदेखि अन्त्यसम्म पहिला नपढ्नुहोस्। Q1 पढेर सिधै मिल्ने तला र माथिको समय हेर्नुहोस्।',
        },
        {
          label: { en: '2. Check parentheses', ne: '२. कोष्ठकभित्र हेर्ने' },
          en: 'Goethe A2 hides limits ("nur im Café", "für Kinder ab 4", "ohne Anmeldung") inside brackets — always read them!',
          ne: 'Goethe A2 ले मुख्य सर्तहरू ("nur im Café", "für Kinder ab 4", "ohne Anmeldung") कोष्ठकभित्र राख्छ — नछुटाउनुहोस्।',
        },
        {
          label: { en: '3. Match synonyms', ne: '३. समानार्थी जोड्ने' },
          en: 'Link everyday A2 pairs fast: "Handy" = "Smartphone", "Kaffee" = "Getränke", "gratis" = "kostenlos".',
          ne: 'दैनिक A2 जोडी छिटो चिन्नुहोस्: "Handy" = "Smartphone", "Kaffee" = "Getränke", "gratis" = "kostenlos"।',
        },
      ],
    },
    {
      teil: 3,
      title: 'E-Mail / Korrespondenz',
      suggestedMin: 7,
      directionsDe:
        'Lesen Sie die E-Mail und die Aufgaben 1 und 2. Wählen Sie für jede Aufgabe die richtige Lösung a, b oder c.',
      document: {
        docType: 'email',
        header: 'Wichtig: Betriebsausflug und Treffpunkt nächste Woche',
        subhead: 'Von: martin.richter@elektro-berg.de · An: sabine.keller@elektro-berg.de',
        paragraphs: [
          {
            de: 'Liebe Frau Keller,',
          },
          {
            de: 'ich schreibe Ihnen wegen unseres Betriebsausflugs am nächsten Freitag. Wir wollten eigentlich zusammen mit dem Schiff auf dem See fahren, aber das Wetter soll kühl und windig werden. Deshalb besuchen wir stattdessen das Technikmuseum in der Innenstadt.',
            marks: [
              ['wollten eigentlich zusammen mit dem Schiff auf dem See fahren', 'trap'],
              ['stattdessen das Technikmuseum in der Innenstadt', 'answer'],
            ],
          },
          {
            de: 'Wir treffen uns um 9:30 Uhr direkt vor dem Museum, nicht wie sonst im Büro. Bitte bringen Sie bequeme Schuhe mit, weil wir danach noch einen kleinen Spaziergang machen. Das Mittagessen im Restaurant bezahlt die Firma – für die Fahrt mit der U-Bahn muss aber jeder sein eigenes Ticket kaufen.',
            marks: [
              ['nicht wie sonst im Büro', 'trap'],
              ['Das Mittagessen im Restaurant bezahlt die Firma', 'trap'],
              ['für die Fahrt mit der U-Bahn muss aber jeder sein eigenes Ticket kaufen', 'answer'],
            ],
          },
          {
            de: 'Noch eine kurze Bitte: Geben Sie mir bitte bis Dienstagmittag Bescheid, ob Sie vegetarisch essen möchten, damit ich die Tische richtig reservieren kann.',
            marks: [['bis Dienstagmittag Bescheid', 'clue']],
          },
          {
            de: 'Viele Grüße, Martin Richter',
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'mc3',
          prompt: 'Was macht die Firma am nächsten Freitag?',
          options: [
            { key: 'a', text: 'Sie macht eine Fahrt mit dem Schiff.' },
            { key: 'b', text: 'Sie besucht ein Museum in der Stadt.' },
            { key: 'c', text: 'Sie trifft sich zuerst im Büro.' },
          ],
          answer: 'b',
          trapTag: {
            de: 'Planwechsel-Falle (stattdessen)',
            en: 'Changed-plan trap ("stattdessen")',
            ne: 'योजना फेरिएको जाल (stattdessen)',
          },
          whyOptions: {
            a: {
              en: 'Trap: "wollten eigentlich ... fahren" shows the boat trip was cancelled because of cool, windy weather.',
              ne: 'जाल: "wollten eigentlich" ले चिसो र हावा चल्ने मौसमका कारण डुङ्गा यात्रा रद्द भएको देखाउँछ।',
            },
            b: {
              en: 'Correct: "stattdessen" signals the new plan — visiting the Technology Museum downtown ("Technikmuseum in der Innenstadt").',
              ne: 'सही: "stattdessen" ले नयाँ योजना देखाउँछ — शहरको बीचमा रहेको टेक्नोलोजी म्युजियम घुम्ने।',
            },
            c: {
              en: 'Trap: The email explicitly says "nicht wie sonst im Büro" — they meet right outside the museum.',
              ne: 'जाल: इमेलमा स्पष्ट "nicht wie sonst im Büro" लेखिएको छ — भेट म्युजियमबाहिरै हुन्छ।',
            },
          },
          evidence: 'Deshalb besuchen wir stattdessen das Technikmuseum in der Innenstadt.',
          decodeNote: {
            en: '"eigentlich ... aber ... stattdessen" is Goethe A2’s favorite email structure: everything before "aber" is the old plan, everything after "stattdessen" is the answer.',
            ne: '"eigentlich ... aber ... stattdessen" Goethe A2 इमेलको मन पर्ने ढाँचा हो — "aber" अघिको योजना पुरानो हो, "stattdessen" पछिको मात्र सही उत्तर हो।',
          },
        },
        {
          num: 2,
          format: 'mc3',
          prompt: 'Was muss Frau Keller selbst bezahlen?',
          options: [
            { key: 'a', text: 'Das Mittagessen im Restaurant.' },
            { key: 'b', text: 'Den Eintritt ins Museum.' },
            { key: 'c', text: 'Die Fahrkarte für die U-Bahn.' },
          ],
          answer: 'c',
          trapTag: {
            de: 'Kosten- & Kontrast-Falle (aber)',
            en: 'Cost-split trap ("aber")',
            ne: 'खर्च बाँडफाँडको जाल (aber)',
          },
          whyOptions: {
            a: {
              en: 'Trap: The company pays for lunch ("bezahlt die Firma"), not Ms. Keller.',
              ne: 'जाल: दिउँसोको खानाको पैसा कम्पनीले तिर्छ ("bezahlt die Firma"), फ्राउ केलरले होइन।',
            },
            b: {
              en: 'Trap: Not stated — the email never says staff must pay museum entry themselves.',
              ne: 'जाल: म्युजियम टिकट आफैँ तिर्नुपर्छ भनेर इमेलमा कतै भनिएको छैन।',
            },
            c: {
              en: 'Correct: After "aber", everyone must buy their own subway ticket ("sein eigenes Ticket kaufen" = "Fahrkarte").',
              ne: 'सही: "aber" पछि यू-बानको टिकट ("eigenes Ticket" = "Fahrkarte") सबैले आफैँ किन्नुपर्छ भनिएको छ।',
            },
          },
          evidence: 'für die Fahrt mit der U-Bahn muss aber jeder sein eigenes Ticket kaufen.',
          decodeNote: {
            en: 'When an email splits costs with a dash and "aber", verify WHO pays ("die Firma" vs. "jeder selbst") before ticking.',
            ne: 'इमेलमा ड्यास र "aber" राखेर खर्च छुट्याएको छ भने कसले तिर्छ ("die Firma" कि "jeder") पक्का गरेर मात्र उत्तर लगाउनुहोस्।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Read Betreff first', ne: '१. विषय (Betreff) पढ्ने' },
          en: 'Check the subject line and sender/receiver to know instantly if it is a workplace, school, or friend email.',
          ne: 'सुरुमै Betreff र पठाउने–पाउनेको नाम हेर्दा इमेल अफिस, स्कुल वा साथीको हो भनेर तुरुन्तै बुझिन्छ।',
        },
        {
          label: { en: '2. Spot pivot words', ne: '२. मोड शब्द खोज्ने' },
          en: 'Underline "eigentlich", "stattdessen", "nicht wie sonst", and "aber" — they mark where the true facts start.',
          ne: '"eigentlich", "stattdessen", "nicht wie sonst", र "aber" चिन्नुहोस् — साँचो जानकारी त्यहीँबाट सुरु हुन्छ।',
        },
        {
          label: { en: '3. Verify who acts', ne: '३. कसले गर्छ जाँच्ने' },
          en: 'Check the subject of each action ("die Firma bezahlt" vs. "jeder muss") and never guess unmentioned facts.',
          ne: 'कुन काम कसले गर्छ ("die Firma" कि "jeder") जाँच्नुहोस् र इमेलमा नभनिएको कुरा कहिल्यै अनुमान नगर्नुहोस्।',
        },
      ],
    },
    {
      teil: 4,
      title: 'Anzeigen zuordnen',
      suggestedMin: 8,
      directionsDe:
        'Lesen Sie die fünf Anzeigen A bis E und die Aufgaben 1 und 2. Welche Anzeige passt zu welcher Person? Wählen Sie A, B, C, D oder E.',
      document: {
        docType: 'ads',
        header: 'Kleinanzeigen & Kursangebote im Stadtteil (A–E)',
        cards: [
          {
            key: 'A',
            title: 'Kochkurs „Schnelle Küche“',
            meta: 'Volkshochschule · Di 18:30–21:00 Uhr',
            de: 'Keine Zeit am Abend? Bei uns lernen Erwachsene jeden Dienstag ab 18:30 Uhr einfache, warme Gerichte – alle Rezepte dauern unter 20 Minuten! Kosten: 48 Euro inklusive Zutaten.',
            marks: [
              ['jeden Dienstag ab 18:30 Uhr', 'answer'],
              ['einfache, warme Gerichte', 'answer'],
              ['48 Euro inklusive Zutaten', 'clue'],
            ],
          },
          {
            key: 'B',
            title: 'Backstube für Kids',
            meta: 'Familienzentrum · Sa 10:00–12:30 Uhr',
            de: 'Kinder von 6 bis 12 Jahren backen bei uns leckere Pizza, Brötchen und Muffins. Die Zutaten sind im Preis von 15 Euro enthalten. Anmeldung bitte bis Donnerstag.',
            marks: [
              ['Kinder von 6 bis 12 Jahren', 'trap'],
              ['Pizza, Brötchen und Muffins', 'trap'],
            ],
          },
          {
            key: 'C',
            title: 'Gitarre spielen – ganz ohne Stress',
            meta: 'Musikschule Tonart · Mo & Mi abends',
            de: 'Sie haben noch nie ein Instrument gespielt? In unserer kleinen Gruppe für Anfänger lernen Sie die ersten Akkorde. Gitarren kann man für 10 Euro im Monat bei uns leihen.',
            marks: [
              ['Gruppe für Anfänger', 'answer'],
              ['Gitarren kann man für 10 Euro im Monat bei uns leihen', 'answer'],
            ],
          },
          {
            key: 'D',
            title: 'Kochen wie im Restaurant',
            meta: 'Genuss-Studio · Sa & So 11:00–16:00 Uhr',
            de: 'Für Hobbyköche mit Erfahrung: Am Wochenende kochen wir ein festliches 4-Gänge-Menü mit Fleisch und Fisch. Preis: 95 Euro pro Person. Bitte eigene Schürze mitbringen.',
            marks: [
              ['mit Erfahrung', 'trap'],
              ['Am Wochenende', 'trap'],
              ['95 Euro pro Person', 'trap'],
            ],
          },
          {
            key: 'E',
            title: 'Rockband sucht Gitarristen!',
            meta: 'Proberaum Süd · Do 19:00 Uhr',
            de: 'Wir spielen eigene Songs und suchen eine Person mit guter Bühnenerfahrung und eigener E-Gitarre. Der Proberaum ist kostenlos – komm einfach zum Vorspielen vorbei!',
            marks: [
              ['mit guter Bühnenerfahrung', 'trap'],
              ['eigener E-Gitarre', 'trap'],
            ],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'match',
          prompt:
            'Tomasz arbeitet bis 17 Uhr und möchte unter der Woche abends lernen, schnell etwas Warmes zu kochen. Er möchte nicht mehr als 60 Euro ausgeben.',
          options: [
            { key: 'A', text: 'Kochkurs „Schnelle Küche“' },
            { key: 'B', text: 'Backstube für Kids' },
            { key: 'C', text: 'Gitarre spielen – ganz ohne Stress' },
            { key: 'D', text: 'Kochen wie im Restaurant' },
            { key: 'E', text: 'Rockband sucht Gitarristen!' },
          ],
          answer: 'A',
          trapTag: {
            de: 'Teiltreffer-Falle (Zeit & Preis)',
            en: 'Partial-match trap (time & price)',
            ne: 'आंशिक मिलान जाल (समय र मूल्य)',
          },
          whyOptions: {
            A: {
              en: 'Correct: Matches all 3 needs — weekday evening (Tuesday 18:30), fast warm meals (<20 min), and 48 € (under 60 €).',
              ne: 'सही: तीनवटै सर्त मिल्छन् — हप्ताको बीचको साँझ (मंगलबार १८:३०), छिटो तातो खाना, र ४८ युरो (६० भन्दा कम)।',
            },
            B: {
              en: 'Trap: Food-related and cheap, but only for children aged 6–12 and only on Saturday.',
              ne: 'जाल: सस्तो त छ, तर ६–१२ वर्षका बालबालिकाका लागि मात्र र शनिबार मात्र हो।',
            },
            C: {
              en: 'Trap: This is a guitar course, not cooking.',
              ne: 'जाल: यो गिटार सिक्ने कोर्स हो, खाना पकाउने होइन।',
            },
            D: {
              en: 'Trap: Also a cooking course, but fails three ways — weekend only, needs experience, and costs 95 € (>60 €).',
              ne: 'जाल: खाना पकाउने कोर्स त हो, तर तीन कुरा मिल्दैन — छुट्टीको दिन मात्र, अनुभव चाहिने, र मूल्य ९५ युरो।',
            },
            E: {
              en: 'Trap: A rock band looking for a guitarist, not a cooking class.',
              ne: 'जाल: यो रक ब्यान्डको विज्ञापन हो, कुकिङ क्लास होइन।',
            },
          },
          evidence: 'jeden Dienstag ab 18:30 Uhr einfache, warme Gerichte ... Kosten: 48 Euro inklusive Zutaten.',
          decodeNote: {
            en: 'In Lesen Teil 4, two ads usually share the same topic ("Kochen" in A and D). Only ONE satisfies every single filter (day + level + budget).',
            ne: 'Lesen Teil 4 मा एउटै विषयका दुई विज्ञापन ("Kochen" A र D मा) हुन्छन् — दिन, तह र बजेट सबै मिल्ने एउटा मात्र सही हुन्छ।',
          },
        },
        {
          num: 2,
          format: 'match',
          prompt:
            'Sofia hat noch nie Gitarre gespielt und besitzt auch kein eigenes Instrument. Sie möchte jetzt in einer Gruppe anfangen.',
          options: [
            { key: 'A', text: 'Kochkurs „Schnelle Küche“' },
            { key: 'B', text: 'Backstube für Kids' },
            { key: 'C', text: 'Gitarre spielen – ganz ohne Stress' },
            { key: 'D', text: 'Kochen wie im Restaurant' },
            { key: 'E', text: 'Rockband sucht Gitarristen!' },
          ],
          answer: 'C',
          trapTag: {
            de: 'Teiltreffer-Falle (Anfänger & Instrument)',
            en: 'Partial-match trap (level & gear)',
            ne: 'आंशिक मिलान जाल (तह र सामान)',
          },
          whyOptions: {
            A: {
              en: 'Trap: Cooking course, not music.',
              ne: 'जाल: यो खाना पकाउने कोर्स हो, संगीत होइन।',
            },
            B: {
              en: 'Trap: Baking for kids, not guitar.',
              ne: 'जाल: यो बालबालिकाको बेकिङ क्लास हो।',
            },
            C: {
              en: 'Correct: Explicitly for beginners ("Gruppe für Anfänger") and lets students rent a guitar ("Gitarren kann man ... leihen").',
              ne: 'सही: सुरुवातीहरूका लागि समूह ("Gruppe für Anfänger") छ र गिटार भाडामा लिन ("leihen") पनि पाइन्छ।',
            },
            D: {
              en: 'Trap: Weekend cooking course, not guitar.',
              ne: 'जाल: यो खाना पकाउने कोर्स हो, गिटार होइन।',
            },
            E: {
              en: 'Trap: Mentions guitar, but demands stage experience ("Bühnenerfahrung") and your own electric guitar ("eigener E-Gitarre").',
              ne: 'जाल: गिटारको कुरा त छ, तर स्टेज अनुभव र आफ्नै गिटार ("eigener E-Gitarre") अनिवार्य भनिएको छ।',
            },
          },
          evidence: 'In unserer kleinen Gruppe für Anfänger ... Gitarren kann man für 10 Euro im Monat bei uns leihen.',
          decodeNote: {
            en: 'Check negative needs carefully: "kein eigenes Instrument" requires an ad that offers rental ("leihen") — never one saying "eigene(r)".',
            ne: 'नभएको कुरामा ध्यान दिनुहोस्: "kein eigenes Instrument" को अर्थ विज्ञापनमा "leihen" (भाडामा लिन मिल्ने) हुनैपर्छ, "eigener" होइन।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Split 3 filters', ne: '१. ३ सर्त छुट्याउने' },
          en: 'Break each person’s prompt into 3 mini-checks: topic + time/level + budget/gear.',
          ne: 'हरेक व्यक्तिको आवश्यकतालाई ३ भागमा हेर्नुहोस्: विषय + समय/तह + बजेट/सामान।',
        },
        {
          label: { en: '2. Compare the twin ads', ne: '२. उस्तै विज्ञापन दाँज्ने' },
          en: 'Find the 2 ads on the same topic (e.g. A vs. D, C vs. E) and eliminate the one that breaks even 1 rule.',
          ne: 'एउटै विषयका २ विज्ञापन (जस्तै A र D, C र E) दाँजेर एउटा सर्त पनि नमिलेको तुरुन्तै काट्नुहोस्।',
        },
        {
          label: { en: '3. Check "eigene / ab"', ne: '३. "eigene / ab" हेर्ने' },
          en: 'Watch tiny deal-breakers in the ad text: age limits ("6 bis 12"), "mit Erfahrung", and "eigener ...".',
          ne: 'विज्ञापनका साना तर निर्णायक सर्त नछुटाउनुहोस्: उमेर ("6 bis 12"), "mit Erfahrung", र "eigener ..."।',
        },
      ],
    },
  ],

  schreiben: [
    {
      teil: 1,
      title: 'SMS / Kurznachricht',
      taskType: 'free',
      suggestedMin: 10,
      targetWords: 25,
      minWordsKillSwitch: 12,
      pointsLabel: '10 Punkte',
      register: 'du',
      directionsDe:
        'Sie sind unterwegs zum Treffen mit Ihrem Freund Tim, aber Ihr Zug hat Verspätung. Schreiben Sie Tim eine SMS (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
      bullets: [
        {
          de: 'Entschuldigen Sie sich für die Verspätung.',
          en: 'Apologize for being late.',
          ne: 'ढिलो भएकोमा माफी माग्नुहोस्।',
        },
        {
          de: 'Erklären Sie kurz, warum Sie zu spät kommen.',
          en: 'Briefly explain why you are late.',
          ne: 'किन ढिलो हुँदै छ भनेर छोटकरीमा कारण लेख्नुहोस्।',
        },
        {
          de: 'Nennen Sie eine neue Uhrzeit für das Treffen.',
          en: 'Give a new time to meet.',
          ne: 'भेट्ने नयाँ समय स्पष्ट लेख्नुहोस्।',
        },
      ],
      rubric: [
        {
          criterion: 'Aufgabenerfüllung',
          en: 'All 3 bullets clearly answered (apology + reason + specific new time). Missing 1 bullet loses ~30% right away.',
          ne: 'तीनवटै बुँदा स्पष्ट समेटिएको (माफी + कारण + नयाँ समय)। एउटा बुँदा छुटेमा सिधै धेरै अंक काटिन्छ।',
        },
        {
          criterion: 'Kommunikative Gestaltung',
          en: 'Friendly informal "du" greeting and closing fitting an SMS to a friend ("Hallo Tim," ... "Bis gleich!").',
          ne: 'साथीलाई पठाउने SMS सुहाउँदो अनौपचारिक "du" शैलीको सुरुवात र अन्त्य ("Hallo Tim," ... "Bis gleich!")।',
        },
        {
          criterion: 'Wortschatz',
          en: 'Clean everyday A2 phrases ("es tut mir leid", "Verspätung haben", "sich treffen") without clunky repetition.',
          ne: 'सफा दैनिक A2 शब्दहरू ("es tut mir leid", "Verspätung haben", "sich treffen") को स्वाभाविक प्रयोग।',
        },
        {
          criterion: 'Grammatik & Korrektheit',
          en: 'Verb at the end after "weil", modal verb + infinitive ("Können wir ... treffen?"), and capitalized nouns.',
          ne: '"weil" पछि क्रिया अन्त्यमा, मोडल क्रिया + मूल क्रिया ("Können wir ... treffen?"), र नाम ठूलो अक्षरमा।',
        },
      ],
      model100: {
        score: '100 / 100',
        text: 'Hallo Tim,\nes tut mir leid, aber ich komme heute zu spät, weil mein Zug 20 Minuten Verspätung hat. Können wir uns um 18:30 Uhr treffen?\nBis gleich!\nLena',
        marks: [
          ['Hallo Tim,', 'clue'],
          ['es tut mir leid', 'answer'],
          ['weil mein Zug 20 Minuten Verspätung hat.', 'answer'],
          ['um 18:30 Uhr treffen?', 'answer'],
          ['Bis gleich!', 'clue'],
        ],
        why: {
          en: '29 words (right in the 20–30 target), hits all 3 bullets cleanly, uses a real A2 "weil"-clause with verb-final order ("hat"), names a concrete time ("18:30 Uhr"), and matches informal SMS tone.',
          ne: '२९ शब्द (२०–३० को ठ्याक्कै सीमाभित्र), तीनवटै बुँदा पूरा, "weil" वाक्यमा क्रिया अन्त्यमा ("hat"), ठोस समय ("18:30 Uhr"), र साथीलाई मिल्ने स्वाभाविक SMS शैली छ।',
        },
      },
      model65: {
        score: '65 / 100',
        text: 'Sehr geehrter Tim,\nentschuldigung ich bin spät, weil mein Zug hat ein Problem. Ich komme später zum Café.\nViele Grüße',
        marks: [
          ['Sehr geehrter Tim,', 'trap'],
          ['entschuldigung', 'trap'],
          ['weil mein Zug hat ein Problem.', 'trap'],
          ['Ich komme später', 'trap'],
        ],
        why: {
          en: 'Barely 20 words, uses formal "Sehr geehrter" for a friend, puts "hat" in position 2 after "weil", writes vague "später" instead of a clock time (misses bullet 3!), and forgets to sign a name.',
          ne: 'मुस्किलले २० शब्द मात्र भयो, साथीलाई औपचारिक "Sehr geehrter" लेखियो, "weil" पछि क्रिया अन्त्यमा राखिएन, ठोस समयको सट्टा "später" मात्र लेखियो (बुँदा ३ अधुरो!), र नाम लेख्न छुट्यो।',
        },
      },
      protocol: [
        {
          label: { en: '1. Check 3 bullets', ne: '१. ३ बुँदा टिप्ने' },
          en: 'Write 1 short sentence per bullet (apology -> "weil" reason -> exact clock time). Never write vague words like "später".',
          ne: 'हरेक बुँदामा १–१ सफा वाक्य लेख्नुहोस् (माफी -> "weil" कारण -> ठोस घडी समय)। "später" जस्तो अस्पष्ट नलेख्नुहोस्।',
        },
        {
          label: { en: '2. Lock "du" tone', ne: '२. "du" शैली राख्ने' },
          en: 'Friend = "Hallo [Name]," + "wir/du" + "Bis gleich! [Name]". Never mix in "Sehr geehrte(r)" or "Sie".',
          ne: 'साथीलाई सधैँ "Hallo [Name]," + "du/wir" + "Bis gleich! [Name]" लेख्नुहोस् — "Sie" कहिल्यै नमिसाउनुहोस्।',
        },
        {
          label: { en: '3. Count 20–30 words', ne: '३. २०–३० शब्द गन्ने' },
          en: 'Count every word including greeting and name. Check verb-final order after "weil" and capital letters on nouns.',
          ne: 'सुरुको "Hallo ..." र नामसहित सबै शब्द गन्नुहोस्। "weil" पछि क्रिया अन्त्यमा र नामको पहिलो अक्षर ठूलो छ कि जाँच्नुहोस्।',
        },
      ],
    },
    {
      teil: 2,
      title: 'Halbformelle E-Mail',
      taskType: 'free',
      suggestedMin: 20,
      targetWords: 35,
      minWordsKillSwitch: 18,
      pointsLabel: '10 Punkte',
      register: 'Sie',
      directionsDe:
        'Ihre Chefin, Frau Becker, hat Sie zum Team-Abendessen am Freitag eingeladen. Schreiben Sie eine E-Mail an Frau Becker (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
      bullets: [
        {
          de: 'Bedanken Sie sich für die Einladung und sagen Sie zu.',
          en: 'Thank her for the invitation and accept.',
          ne: 'निम्तोको लागि धन्यवाद दिनुहोस् र आउँछु भनेर पक्का गर्नुहोस्।',
        },
        {
          de: 'Fragen Sie nach der Adresse oder dem Weg zum Restaurant.',
          en: 'Ask for the address or how to get to the restaurant.',
          ne: 'रेस्टुरेन्टको ठेगाना वा त्यहाँ जाने बाटो सोध्नुहोस्।',
        },
        {
          de: 'Fragen Sie, ob Sie etwas mitbringen sollen.',
          en: 'Ask whether you should bring anything.',
          ne: 'केही लिएर आउनुपर्छ कि भनेर सोध्नुहोस्।',
        },
      ],
      rubric: [
        {
          criterion: 'Aufgabenerfüllung',
          en: 'All 3 bullets fulfilled clearly: thanks + acceptance, address/route question, and offering to bring something.',
          ne: 'तीनवटै बुँदा स्पष्ट पूरा भएको: धन्यवाद + स्वीकृति, ठेगाना/बाटोको प्रश्न, र केही ल्याउनुपर्छ कि भन्ने प्रश्न।',
        },
        {
          criterion: 'Kommunikative Gestaltung',
          en: 'Consistent polite "Sie" register from greeting ("Liebe Frau Becker,") to sign-off ("Mit freundlichen Grüßen" + full name).',
          ne: 'सुरुदेखि अन्त्यसम्म एकरूप विनम्र "Sie" शैली ("Liebe Frau Becker," देखि "Mit freundlichen Grüßen" + पूरा नामसम्म)।',
        },
        {
          criterion: 'Wortschatz',
          en: 'Natural workplace A2 wording ("vielen Dank für", "komme sehr gern", "Könnten Sie", "mitbringen").',
          ne: 'कार्यस्थल सुहाउँदो विनम्र A2 शब्दहरू ("vielen Dank für", "komme sehr gern", "Könnten Sie", "mitbringen")।',
        },
        {
          criterion: 'Grammatik & Korrektheit',
          en: 'Polite "Sie" always capitalized, correct modal + infinitive placement, and clean punctuation.',
          ne: 'औपचारिक "Sie" सधैँ ठूलो अक्षरमा, मोडल क्रिया + मूल क्रियाको सही क्रम, र सफा विरामचिह्न।',
        },
      ],
      model100: {
        score: '100 / 100',
        text: 'Liebe Frau Becker,\nvielen Dank für die nette Einladung zum Abendessen! Ich komme am Freitag sehr gern. Könnten Sie mir bitte noch die Adresse vom Restaurant schreiben? Soll ich vielleicht einen Nachtisch mitbringen?\nMit freundlichen Grüßen\nNadia Tamang',
        marks: [
          ['Liebe Frau Becker,', 'clue'],
          ['vielen Dank für die nette Einladung', 'answer'],
          ['Ich komme am Freitag sehr gern.', 'answer'],
          ['Könnten Sie mir bitte noch die Adresse vom Restaurant schreiben?', 'answer'],
          ['Soll ich vielleicht einen Nachtisch mitbringen?', 'answer'],
          ['Mit freundlichen Grüßen', 'clue'],
        ],
        why: {
          en: '38 words (ideal 30–40 range), answers all 3 bullets naturally, stays 100% in polite "Sie" register, uses "Könnten Sie ...?" for A2 polish, and closes with a proper full name.',
          ne: '३८ शब्द (३०–४० को उत्कृष्ट सीमाभित्र), तीनवटै बुँदा स्वाभाविक रूपमा पूरा, पूरै विनम्र "Sie" शैली, "Könnten Sie ...?" को सुन्दर प्रयोग, र पूरा नामसहित अन्त्य छ।',
        },
      },
      model65: {
        score: '65 / 100',
        text: 'Hallo Frau Becker,\ndanke für Einladung. Ich komme am Freitag. Kannst du mir sagen, wo das Restaurant ist? Ich freue mich sehr.\nTschüss\nNadia',
        marks: [
          ['Hallo Frau Becker,', 'trap'],
          ['danke für Einladung.', 'trap'],
          ['Ich komme am Freitag.', 'clue'],
          ['Kannst du mir sagen', 'trap'],
          ['Tschüss', 'trap'],
        ],
        why: {
          en: 'Only 24 words (under 30), clashes "Frau Becker" with informal "Kannst du" and "Tschüss", drops the article "die" before "Einladung", and completely forgets bullet 3 (asking if she should bring anything).',
          ne: '२४ शब्द मात्र (३० भन्दा कम), "Frau Becker" सँग "Kannst du" र "Tschüss" मिसाउँदा शैली बिग्रियो, "die Einladung" मा आर्टिकल छुट्यो, र बुँदा ३ (केही ल्याउनुपर्छ कि) पूरै छुट्यो।',
        },
      },
      protocol: [
        {
          label: { en: '1. Lock "Sie" register', ne: '१. "Sie" शैली पक्का' },
          en: 'Boss/teacher/landlord = "Liebe(r) Frau/Herr ..." + capital "Sie/Ihnen" + "Mit freundlichen Grüßen" + full name.',
          ne: 'हाकिम/शिक्षक/घरबेटीलाई सधैँ "Liebe(r) Frau/Herr ..." + ठूलो "Sie/Ihnen" + "Mit freundlichen Grüßen" + पूरा नाम लेख्नुहोस्।',
        },
        {
          label: { en: '2. Tick all 3 bullets', ne: '२. ३ बुँदा टिक गर्ने' },
          en: 'Map 1–2 sentences to each bullet and cross it off on the prompt sheet once written so nothing drops.',
          ne: 'हरेक बुँदामा १–२ वाक्य लेखेर प्रश्नपत्रमै टिक लगाउनुहोस्, ताकि कुनै बुँदा नछुटोस्।',
        },
        {
          label: { en: '3. Add 1 polite boost', ne: '३. १ विनम्र वाक्य थप्ने' },
          en: 'Use "Könnten Sie mir bitte ...?" once and check your word count lands cleanly between 30 and 40 words.',
          ne: 'एक ठाउँमा "Könnten Sie mir bitte ...?" प्रयोग गर्नुहोस् र शब्द संख्या ३०–४० बीच छ कि गनेर जाँच्नुहोस्।',
        },
      ],
    },
  ],

  sprechen: [
    {
      teil: 1,
      title: 'Fragen zur Person',
      cardType: 'word-cards',
      prepMin: 0,
      speakMin: 4,
      modeLabel: {
        en: 'Pair Q&A · 4 word cards · No prep time',
        ne: 'जोडी प्रश्नोत्तर · ४ शब्द कार्ड · तयारी समय ०',
      },
      directionsDe:
        'Sie bekommen vier Karten mit Stichwörtern und stellen Ihrem Partner / Ihrer Partnerin vier Fragen. Danach antworten Sie auf die Fragen Ihres Partners / Ihrer Partnerin.',
      promptTitle: 'Vier Wortkarten: Fragen zur Person',
      cards: [
        {
          head: 'Karte 1 · Wohnort',
          prompt: 'Wohnen / Stadtteil',
          cue: 'Wo wohnen Sie …? Wie gefällt es Ihnen dort?',
        },
        {
          head: 'Karte 2 · Beruf / Arbeit',
          prompt: 'Arbeit / Ausbildung',
          cue: 'Was machen Sie beruflich? Wo arbeiten Sie?',
        },
        {
          head: 'Karte 3 · Sprachen',
          prompt: 'Fremdsprachen',
          cue: 'Welche Sprachen sprechen Sie? Warum lernen Sie Deutsch?',
        },
        {
          head: 'Karte 4 · Freizeit',
          prompt: 'Hobbys / Wochenende',
          cue: 'Was machen Sie gern in Ihrer Freizeit?',
        },
      ],
      partnerCues: [
        {
          speaker: 'Partner (Lukas)',
          gender: 'male',
          de: 'Hallo! Ich fange mal mit der Karte „Wohnort“ an: Wo wohnen Sie eigentlich und gefällt es Ihnen dort?',
          en: 'Hi! I’ll start with the "residence" card: Where do you live, and do you like it there?',
          ne: 'नमस्ते! म "Wohnort" कार्डबाट सुरु गर्छु: तपाईँ कहाँ बस्नुहुन्छ र त्यो ठाउँ मन पर्छ?',
        },
        {
          speaker: 'Partner (Lukas)',
          gender: 'male',
          de: 'Und welche Sprachen sprechen Sie außer Deutsch noch?',
          en: 'And what other languages do you speak besides German?',
          ne: 'अनि जर्मनबाहेक तपाईँ अरू कुन भाषा बोल्नुहुन्छ?',
        },
      ],
      modelTurns: [
        {
          speaker: 'Kandidat:in',
          gender: 'female',
          de: 'Ich wohne seit einem Jahr in einer kleinen Wohnung in Potsdam. Es gefällt mir dort sehr gut, weil es ruhig ist und es viele Parks gibt. Und Sie – was machen Sie beruflich?',
          marks: [
            ['seit einem Jahr', 'clue'],
            ['weil es ruhig ist und es viele Parks gibt.', 'answer'],
            ['Und Sie – was machen Sie beruflich?', 'answer'],
          ],
        },
        {
          speaker: 'Partner (Lukas)',
          gender: 'male',
          de: 'Ich arbeite als Krankenpfleger in einer Klinik im Zentrum. Die Arbeit ist manchmal anstrengend, aber ich helfe gern Menschen. Welche Sprachen sprechen Sie denn?',
          marks: [
            ['als Krankenpfleger', 'clue'],
            ['Welche Sprachen sprechen Sie denn?', 'clue'],
          ],
        },
        {
          speaker: 'Kandidat:in',
          gender: 'female',
          de: 'Ich spreche Nepali als Muttersprache, außerdem Englisch und jetzt lerne ich seit acht Monaten Deutsch. Was machen Sie am liebsten in Ihrer Freizeit?',
          marks: [
            ['außerdem Englisch', 'clue'],
            ['seit acht Monaten Deutsch.', 'answer'],
            ['Was machen Sie am liebsten in Ihrer Freizeit?', 'answer'],
          ],
        },
        {
          speaker: 'Partner (Lukas)',
          gender: 'male',
          de: 'Am Wochenende fahre ich oft Fahrrad oder koche mit Freunden.',
          marks: [['fahre ich oft Fahrrad oder koche mit Freunden.', 'clue']],
        },
      ],
      examinerWatch: {
        en: 'Examiners cut points for 2-word answers ("In Potsdam."). Give 2 full sentences with one extra detail or "weil"-reason, keep "Sie" or "du" steady, and turn your card into a natural W-question right away.',
        ne: 'परीक्षकले २ शब्दको छोटो उत्तर ("In Potsdam.") मा अंक काट्छन्। हरेक उत्तरमा २ पूरा वाक्य (अनि एक "weil" कारण) दिनुहोस्, "Sie" वा "du" एकरूप राख्नुहोस्, र कार्डबाट सिधै स्वाभाविक W-प्रश्न सोध्नुहोस्।',
      },
      protocol: [
        {
          label: { en: '1. Agree Sie or du', ne: '१. Sie कि du तय गर्ने' },
          en: 'Match your partner’s register ("Sie" is default for adult A2) and stick to it for all 4 cards.',
          ne: 'साथीसँग मिल्ने शैली राख्नुहोस् (वयस्क A2 मा प्रायः "Sie") र चारै कार्डमा त्यही चलाउनुहोस्।',
        },
        {
          label: { en: '2. Ask full W-questions', ne: '२. पूरा W-प्रश्न सोध्ने' },
          en: 'Build a real question from the single card noun ("Sprachen" -> "Welche Sprachen sprechen Sie?").',
          ne: 'कार्डको एउटै शब्दबाट पूरा प्रश्न बनाउनुहोस् ("Sprachen" -> "Welche Sprachen sprechen Sie?")।',
        },
        {
          label: { en: '3. Answer + 1 detail', ne: '३. उत्तर + १ विवरण' },
          en: 'Never stop after one fact — add "weil ...", "seit ...", or "außerdem ..." to show real A2 fluency.',
          ne: 'एउटै तथ्यमा नरोकिनुहोस् — "weil ...", "seit ...", वा "außerdem ..." थपेर सहज A2 प्रवाह देखाउनुहोस्।',
        },
      ],
    },
    {
      teil: 2,
      title: 'Von sich erzählen',
      cardType: 'mindmap',
      prepMin: 0,
      speakMin: 5,
      modeLabel: {
        en: 'Personal monologue · 4 mindmap points · No prep time',
        ne: 'व्यक्तिगत वर्णन · ४ बुँदा माइन्डम्याप · तयारी समय ०',
      },
      directionsDe:
        'Sie bekommen eine Aufgabenkarte mit einem Thema und vier Punkten. Erzählen Sie etwas über sich zu allen vier Punkten. Danach stellt Ihnen die Prüferin eine Frage.',
      promptTitle: 'Thema: Was machen Sie gern am Wochenende?',
      cards: [
        {
          head: 'Punkt 1 · Mit wem?',
          prompt: 'Familie, Freunde oder allein?',
          cue: 'Am Samstag treffe ich meistens …',
        },
        {
          head: 'Punkt 2 · Wo?',
          prompt: 'Zu Hause, draußen oder in der Stadt?',
          cue: 'Bei gutem Wetter gehen wir …',
        },
        {
          head: 'Punkt 3 · Essen & Trinken',
          prompt: 'Selbst kochen oder Café / Restaurant?',
          cue: 'Mittags kochen wir gern …',
        },
        {
          head: 'Punkt 4 · Sonntagabend',
          prompt: 'Ausruhen oder für die Woche planen?',
          cue: 'Am Sonntagabend bleibe ich …',
        },
      ],
      partnerCues: [
        {
          speaker: 'Prüferin',
          gender: 'female',
          de: 'Bitte erzählen Sie uns: Was machen Sie gern am Wochenende?',
          en: 'Please tell us: What do you like to do on the weekend?',
          ne: 'कृपया हामीलाई भन्नुहोस्: तपाईँ शनिबार–आइतबार के गर्न मन पराउनुहुन्छ?',
        },
        {
          speaker: 'Prüferin',
          gender: 'female',
          de: 'Danke schön! Noch eine Frage: Was machen Sie am Wochenende, wenn es den ganzen Tag regnet?',
          en: 'Thank you! One more question: What do you do on the weekend when it rains all day?',
          ne: 'धन्यवाद! एउटा अर्को प्रश्न: दिनभरि पानी पर्‍यो भने छुट्टीको दिन के गर्नुहुन्छ?',
        },
      ],
      modelTurns: [
        {
          speaker: 'Kandidat:in',
          gender: 'female',
          de: 'Mein Thema ist „Was ich gern am Wochenende mache“. Am Samstag schlafe ich zuerst etwas länger und treffe dann meistens zwei gute Freunde. Wenn das Wetter schön ist, gehen wir gern in den Park oder fahren mit dem Fahrrad an den See. Mittags kochen wir oft zusammen Pasta oder gehen in ein kleines Café, weil ich Kuchen sehr mag. Am Sonntagabend bleibe ich am liebsten zu Hause, höre Musik und bereite meine Sachen für Montag vor.',
          marks: [
            ['Mein Thema ist', 'clue'],
            ['treffe dann meistens zwei gute Freunde.', 'answer'],
            ['gehen wir gern in den Park', 'answer'],
            ['kochen wir oft zusammen Pasta', 'answer'],
            ['weil ich Kuchen sehr mag.', 'clue'],
            ['Am Sonntagabend bleibe ich am liebsten zu Hause', 'answer'],
          ],
        },
        {
          speaker: 'Prüferin',
          gender: 'female',
          de: 'Vielen Dank! Und was machen Sie, wenn es den ganzen Tag regnet?',
          marks: [['wenn es den ganzen Tag regnet?', 'clue']],
        },
        {
          speaker: 'Kandidat:in',
          gender: 'female',
          de: 'Wenn es regnet, schaue ich zu Hause einen Film auf Deutsch oder lese ein Buch. Manchmal gehe ich mit Freunden auch ins Kino oder ins Schwimmbad.',
          marks: [
            ['Wenn es regnet, schaue ich', 'answer'],
            ['oder lese ein Buch.', 'clue'],
          ],
        },
      ],
      examinerWatch: {
        en: 'Goethe A2 gives ZERO prep room time here — examiners check whether you cover all 4 mindmap bubbles in connected sentences instead of choppy 4-word fragments. Link points with "zuerst", "dann", "mittags", and "am Sonntagabend".',
        ne: 'Goethe A2 मा यहाँ तयारी समय शून्य हुन्छ — परीक्षकले तपाईँले चारै माइन्डम्याप बुँदा टुक्राटाक्री वाक्यमा होइन, जोडेर बोल्नुभयो कि भनेर हेर्छन्। "zuerst", "dann", "mittags", र "am Sonntagabend" ले जोड्नुहोस्।',
      },
      protocol: [
        {
          label: { en: '1. Open in 1 sentence', ne: '१. १ वाक्यमा सुरुवात' },
          en: 'Start immediately with "Mein Thema ist ..." so you gain 3 calm seconds to glance at the 4 mindmap points.',
          ne: 'तुरुन्तै "Mein Thema ist ..." बाट सुरु गर्नुहोस् — त्यसले चारै बुँदा हेर्न ३ सेकेन्डको सहज समय दिन्छ।',
        },
        {
          label: { en: '2. Go clockwise 1–4', ne: '२. क्रमशः १–४ बोल्ने' },
          en: 'Move around the 4 points in order, adding 1–2 sentences each with time words ("zuerst", "dann", "danach").',
          ne: 'चारै बुँदा क्रमशः १ देखि ४ सम्म "zuerst", "dann", "danach" जोडेर १–२ वाक्यमा भन्नुहोस्।',
        },
        {
          label: { en: '3. Mirror the follow-up', ne: '३. प्रश्न दोहोर्‍याएर जवाफ' },
          en: 'When the examiner asks a follow-up ("wenn es regnet?"), mirror the starter ("Wenn es regnet, ...") for instant structure.',
          ne: 'परीक्षकले थप प्रश्न ("wenn es regnet?") सोध्दा त्यही सुरुवात ("Wenn es regnet, ...") समातेर जवाफ दिनुहोस्।',
        },
      ],
    },
    {
      teil: 3,
      title: 'Etwas aushandeln',
      cardType: 'calendar',
      prepMin: 0,
      speakMin: 5,
      modeLabel: {
        en: 'Calendar negotiation · Pair task · No prep time',
        ne: 'क्यालेन्डर समय मिलान · जोडी संवाद · तयारी समय ०',
      },
      directionsDe:
        'Sie möchten mit Ihrem Partner / Ihrer Partnerin am Samstag gemeinsam ein Geschenk für Ihre Deutschlehrerin kaufen. Finden Sie anhand Ihres Kalenders einen gemeinsamen Termin und einen Treffpunkt.',
      promptTitle: 'Ihr Terminkalender: Samstag – Gemeinsam ein Geschenk kaufen',
      cards: [
        {
          head: '09:00 – 11:30 Uhr · Belegt',
          prompt: 'Wohnung putzen & Wocheneinkauf',
          cue: 'Absagen: Tut mir leid, da muss ich …',
        },
        {
          head: '12:00 – 14:00 Uhr · Belegt',
          prompt: 'Mittagessen bei der Familie',
          cue: 'Absagen: Um 12 Uhr geht es nicht, weil …',
        },
        {
          head: '14:30 – 17:30 Uhr · FREI',
          prompt: 'Zeit für den Einkauf in der Stadt',
          cue: 'Vorschlagen: Wie wäre es um 14:30 oder 15:30 Uhr?',
        },
        {
          head: 'Ab 18:00 Uhr · Belegt',
          prompt: 'Kino mit dem Bruder',
          cue: 'Absagen: Ab 18 Uhr habe ich schon …',
        },
      ],
      partnerCues: [
        {
          speaker: 'Partner (Lukas)',
          gender: 'male',
          de: 'Wir wollen ja am Samstag das Geschenk kaufen. Hast du gleich morgens um 10 Uhr Zeit?',
          en: 'We want to buy the gift on Saturday. Are you free right away at 10 AM?',
          ne: 'हामी शनिबार उपहार किन्न जाने हो नि। के तिमी बिहान १० बजे नै खाली छौ?',
        },
        {
          speaker: 'Partner (Lukas)',
          gender: 'male',
          de: 'Um 14:30 Uhr bin ich noch beim Sportkurs, aber ab 15:30 Uhr bin ich frei. Passt dir 15:30 Uhr am Hauptbahnhof?',
          en: 'At 2:30 PM I’m still at my sports class, but from 3:30 PM I’m free. Does 3:30 PM at the main station work for you?',
          ne: '२:३० बजे त म खेलकुद क्लासमा हुन्छु, तर ३:३० देखि खाली छु। मुख्य स्टेशनमा ३:३० बजे मिल्छ?',
        },
      ],
      modelTurns: [
        {
          speaker: 'Partner (Lukas)',
          gender: 'male',
          de: 'Hallo! Wann können wir am Samstag das Geschenk für unsere Lehrerin kaufen? Passt es dir um 10 Uhr?',
          marks: [['Passt es dir um 10 Uhr?', 'trap']],
        },
        {
          speaker: 'Kandidat:in',
          gender: 'female',
          de: 'Tut mir leid, um 10 Uhr kann ich leider nicht, weil ich die Wohnung putzen und einkaufen muss. Danach esse ich bei meiner Familie. Wie wäre es um 14:30 Uhr?',
          marks: [
            ['Tut mir leid, um 10 Uhr kann ich leider nicht', 'answer'],
            ['weil ich die Wohnung putzen und einkaufen muss.', 'clue'],
            ['Wie wäre es um 14:30 Uhr?', 'answer'],
          ],
        },
        {
          speaker: 'Partner (Lukas)',
          gender: 'male',
          de: 'Hm, um 14:30 Uhr habe ich noch meinen Sportkurs. Aber ab 15:30 Uhr habe ich Zeit! Geht es bei dir um 15:30 Uhr?',
          marks: [
            ['um 14:30 Uhr habe ich noch meinen Sportkurs.', 'trap'],
            ['ab 15:30 Uhr habe ich Zeit!', 'clue'],
          ],
        },
        {
          speaker: 'Kandidat:in',
          gender: 'female',
          de: 'Ja, 15:30 Uhr passt perfekt! Ab 18 Uhr gehe ich ins Kino, also haben wir genug Zeit. Wo sollen wir uns treffen? Direkt vor dem Kaufhaus am Marktplatz?',
          marks: [
            ['15:30 Uhr passt perfekt!', 'answer'],
            ['Ab 18 Uhr gehe ich ins Kino', 'clue'],
            ['Wo sollen wir uns treffen?', 'answer'],
          ],
        },
        {
          speaker: 'Partner (Lukas)',
          gender: 'male',
          de: 'Super Idee! Dann bis Samstag um 15:30 Uhr vor dem Kaufhaus!',
          marks: [['Samstag um 15:30 Uhr vor dem Kaufhaus!', 'answer']],
        },
      ],
      examinerWatch: {
        en: 'Biggest A2 Teil 3 mistake: saying "Ja, okay" to a busy slot just to finish fast — that breaks the calendar task! Politely refuse busy times WITH the calendar reason, suggest your free window, and close by confirming both time AND meeting spot.',
        ne: 'A2 Teil 3 को सबैभन्दा ठूलो गल्ती: छिटो सिध्याउन व्यस्त समयमा पनि "Ja, okay" भनिदिनु! क्यालेन्डरको कारण दिएर विनम्र अस्वीकार गर्नुहोस्, आफ्नो खाली समय प्रस्ताव गर्नुहोस्, र अन्त्यमा समय र भेट्ने ठाउँ दुवै पक्का गर्नुहोस्।',
      },
      protocol: [
        {
          label: { en: '1. Spot your FREE slot', ne: '१. खाली समय चिन्ने' },
          en: 'Look straight for the empty gap on your sheet ("14:30–17:30 FREI") before saying your first word.',
          ne: 'पहिलो शब्द बोल्नुअघि नै आफ्नो पानामा खाली समय ("14:30–17:30 FREI") कहाँ छ भनेर हेरिहाल्नुहोस्।',
        },
        {
          label: { en: '2. Refuse + give reason', ne: '२. अस्वीकार + कारण' },
          en: 'Never just say "Nein". Use "Tut mir leid, um ... kann ich nicht, weil ..." + immediately make a new proposal ("Wie wäre es ...?").',
          ne: 'खाली "Nein" मात्र नभन्नुहोस् — "Tut mir leid, um ... kann ich nicht, weil ..." भनेर तुरुन्तै नयाँ समय ("Wie wäre es ...?") प्रस्ताव गर्नुहोस्।',
        },
        {
          label: { en: '3. Lock time & place', ne: '३. समय र ठाउँ पक्का' },
          en: 'Before ending, always confirm BOTH the final clock time and the meeting place ("Samstag um 15:30 Uhr vor dem Kaufhaus").',
          ne: 'संवाद टुङ्ग्याउनुअघि अन्तिम समय र भेट्ने ठाउँ दुवै स्पष्ट दोहोर्‍याएर पक्का गर्नुहोस्।',
        },
      ],
    },
  ],
}
