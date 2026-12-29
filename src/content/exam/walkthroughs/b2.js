// Goethe-Zertifikat B2 (2025/2026 modular format) — Complete 13-Teil Exam Walkthrough.
// Original Goethe-calibrated texts, transcripts, distractors, ordered semantic marks,
// 100/100 vs. 65/100 writing comparisons, and live speaking cues in DE / plain EN / Kathmandu NE.

export const WALKTHROUGH_B2 = {
  hoeren: [
    // =========================================================================
    // HÖREN TEIL 1 · Alltagsgespräche (1× ONCE ONLY · 1 R/F + 1 MC3)
    // =========================================================================
    {
      teil: 1,
      title: 'Alltagsgespräche',
      plays: 1,
      preReadSec: 20,
      transferMin: 5,
      directionsDe:
        'Sie hören ein Gespräch zwischen zwei Kollegen im Büro. Dazu gibt es zwei Aufgaben. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, ob die Aussage richtig oder falsch ist, und wählen Sie bei der zweiten Aufgabe die richtige Lösung (a, b oder c).',
      scenario: {
        de: 'Im Pausenraum sprechen Hanna und Tobias über das neue Viertagewoche-Pilotprojekt der Firma und eine geplante Teamfortbildung in Bamberg.',
        en: 'In the break room, Hanna and Tobias talk about their company’s four-day week pilot and an upcoming team workshop in Bamberg.',
        ne: 'ब्रेक रुममा Hanna र Tobias अफिसको नयाँ चार-दिने कामको पाइलट योजना र Bamberg मा हुने टिम तालिमबारे कुरा गर्दै छन्।',
      },
      turns: [
        {
          speaker: 'Tobias',
          gender: 'male',
          de: 'Na, Hanna, hast du die Rundmail von der Geschäftsleitung gelesen? Ab Oktober testen wir freiwillig die Viertagewoche. Trägst du dich direkt auf die Liste ein?',
          marks: [
            ['testen wir freiwillig die Viertagewoche', 'clue'],
          ],
        },
        {
          speaker: 'Hanna',
          gender: 'female',
          de: 'Klingt auf den ersten Blick natürlich traumhaft, jeden Freitag freizuhaben! Als ich aber die Bedingungen gelesen habe, war ich schnell ernüchtert. Zehn Stunden am Tag durchzuarbeiten schaffe ich mit der Kita-Abholung einfach nicht. Solange die Gesamtstundenzahl nicht sinkt, mache ich bei dem Modell nicht mit.',
          marks: [
            ['Klingt auf den ersten Blick natürlich traumhaft', 'trap'],
            ['Als ich aber die Bedingungen gelesen habe', 'clue'],
            ['mache ich bei dem Modell nicht mit', 'answer'],
          ],
        },
        {
          speaker: 'Tobias',
          gender: 'male',
          de: 'Verstehe ich völlig. Bei vierzig Stunden verteilt auf vier Tage bleibt unter der Woche null Luft. Und sag mal, fährst du eigentlich übernächste Woche zur Teamfortbildung nach Bamberg mit?',
          marks: [
            ['übernächste Woche zur Teamfortbildung nach Bamberg', 'clue'],
          ],
        },
        {
          speaker: 'Hanna',
          gender: 'female',
          de: 'Klar, ich bin schon angemeldet. Letztes Jahr war der Referent zwar ziemlich trocken, aber das neue Programm klingt diesmal deutlich praxisnäher. Zögerst du etwa noch?',
          marks: [
            ['Letztes Jahr war der Referent zwar ziemlich trocken', 'trap'],
            ['deutlich praxisnäher', 'clue'],
          ],
        },
        {
          speaker: 'Tobias',
          gender: 'male',
          de: 'Ehrlich gesagt ja. Die Themen klingen diesmal echt brauchbar, und die zwei Stunden im ICE finde ich sogar entspannt, daran liegt es nicht. Aber genau an dem Donnerstag müssen wir die Unterlagen für unseren Großkunden in Nürnberg abgeben, und niemand sonst hat die aktuellen Zahlen. Ich weiß noch nicht, wie ich das zeitlich unter einen Hut bringen soll.',
          marks: [
            ['Die Themen klingen diesmal echt brauchbar', 'trap'],
            ['die zwei Stunden im ICE finde ich sogar entspannt, daran liegt es nicht', 'trap'],
            ['Aber genau an dem Donnerstag', 'clue'],
            ['müssen wir die Unterlagen für unseren Großkunden in Nürnberg abgeben', 'answer'],
          ],
        },
      ],
      questions: [
        {
          num: 1,
          format: 'rf',
          prompt: 'Hanna möchte das vorgeschlagene Viertagewoche-Modell so bald wie möglich ausprobieren.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Falsch',
          trapTag: {
            de: 'Korrektur-Falle (Aber-Wende)',
            en: 'Pivot-after-praise trap',
            ne: 'प्रशंसापछि पल्टिने जाल',
          },
          whyOptions: {
            Richtig: {
              en: 'Trap: Hanna opens by saying it sounds like a dream (“traumhaft”), then immediately flips with “aber”.',
              ne: 'जाल: Hanna सुरुमा “traumhaft” (सपना जस्तो) भन्छिन्, तर तुरुन्तै “aber” भनेर अस्वीकार गर्छिन्।',
            },
            Falsch: {
              en: 'Correct: Ten-hour days clash with picking up her child from daycare, so she refuses to join unless total hours drop.',
              ne: 'सही: दैनिक १० घण्टा काम गर्दा बच्चा लिन भ्याइँदैन, त्यसैले कुल घण्टा नघटेसम्म उनी सहभागी हुँदिनन्।',
            },
          },
          evidence: 'Solange die Gesamtstundenzahl nicht sinkt, mache ich bei dem Modell nicht mit.',
          decodeNote: {
            en: 'At B2, Part 1 plays ONCE only. Never tick Richtig on the first sentence — wait for “aber”, “allerdings”, or “solange … nicht”.',
            ne: 'B2 मा भाग १ एक पटक मात्र बज्छ। पहिलो वाक्य सुनेरै Richtig नलगाउनुहोस् — “aber” वा “solange … nicht” पर्खनुहोस्।',
          },
        },
        {
          num: 2,
          format: 'mc3',
          prompt: 'Warum hat Tobias Bedenken wegen der Teamfortbildung in Bamberg?',
          options: [
            { key: 'a', text: 'Die Anreise mit dem Zug dauert ihm zu lange.' },
            { key: 'b', text: 'Der Termin überschneidet sich mit einer wichtigen Abgabe.' },
            { key: 'c', text: 'Er hält das Programm der neuen Referentin für zu theoretisch.' },
          ],
          answer: 'b',
          trapTag: {
            de: 'Verneinungs- & Zeit-Falle',
            en: 'Negation & past-year trap',
            ne: 'नकार र अघिल्लो वर्षको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: Tobias mentions the two-hour ICE ride only to rule it out (“finde ich sogar entspannt, daran liegt es nicht”).',
              ne: 'जाल: Tobias ले २ घण्टाको ट्रेन यात्राको कुरा त गर्छन्, तर त्यो समस्या होइन (“daran liegt es nicht”) भन्छन्।',
            },
            b: {
              en: 'Correct: The workshop falls on the exact Thursday his Nuremberg client documents are due.',
              ne: 'सही: तालिमको बिहीबार नै Nürnberg को ठूलो ग्राहकलाई कागजात बुझाउने अन्तिम म्याद पर्छ।',
            },
            c: {
              en: 'Trap: Dry theory was last year’s speaker (mentioned by Hanna); Tobias explicitly praises this year’s topics as useful.',
              ne: 'जाल: बोरिङ कार्यक्रम पोहोरको थियो; Tobias आफैँले यसपटकका विषय उपयोगी (“echt brauchbar”) छन् भन्छन्।',
            },
          },
          evidence: 'Aber genau an dem Donnerstag müssen wir die Unterlagen für unseren Großkunden in Nürnberg abgeben',
          decodeNote: {
            en: 'Goethe B2 tests whether you catch dismissive tags like “daran liegt es nicht” on the single playthrough.',
            ne: 'एकै पटकको सुनाइमा “daran liegt es nicht” जस्ता अस्वीकार गर्ने संकेत समात्न सक्नु नै B2 को मूल कसी हो।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Pre-read fast', ne: '१. छिटो पढ्नुहोस्' },
          en: 'Use the 20 seconds to underline WHO each question asks about (Q1 Hanna, Q2 Tobias) — you only get ONE play.',
          ne: '२० सेकेन्डमै हरेक प्रश्न कसको बारेमा छ रेखांकन गर्नुहोस् (Q1 Hanna, Q2 Tobias) — अडियो एक पटक मात्र बज्छ।',
        },
        {
          label: { en: '2. Wait for the turn', ne: '२. मोड पर्खनुहोस्' },
          en: 'Ignore opening agreement; lock your pencil only after “aber”, “daran liegt es nicht”, or “solange … nicht”.',
          ne: 'सुरुको सहमतिमा नफस्नुहोस्; “aber” वा “daran liegt es nicht” सुनेपछि मात्र उत्तर पक्का गर्नुहोस्।',
        },
        {
          label: { en: '3. Mark & move on', ne: '३. चिन्ह लगाएर अगाडि बढ्नुहोस्' },
          en: 'Tick immediately on the booklet during the pause — never dwell on a missed word while the next clip starts.',
          ne: 'विराममै प्रश्नपत्रमा चिन्ह लगाइहाल्नुहोस् — छुटेको शब्द सोच्दै बस्दा अर्को संवाद नगुमाउनुहोस्।',
        },
      ],
    },

    // =========================================================================
    // HÖREN TEIL 2 · Radiointerview (2× · MC3)
    // =========================================================================
    {
      teil: 2,
      title: 'Radiointerview',
      plays: 2,
      preReadSec: 25,
      transferMin: 5,
      directionsDe:
        'Sie hören im Radio ein Interview mit dem Stadtplaner Dr. Lukas Brenner über autofreie Innenstädte. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
      scenario: {
        de: 'Im Radiomagazin „Stadt von morgen“ spricht Moderatorin Katja Lindner mit Verkehrsforscher Dr. Lukas Brenner über erste Erfahrungen mit autofreien Wohn- und Einkaufsvierteln.',
        en: 'On the radio show “City of Tomorrow”, host Katja Lindner interviews traffic researcher Dr. Lukas Brenner on car-free city districts.',
        ne: 'रेडियो कार्यक्रममा प्रस्तोता Katja Lindner ले यातायात विज्ञ Dr. Lukas Brenner सँग गाडी-मुक्त सहर केन्द्रको अनुभवबारे इन्टरभ्यू लिँदै छिन्।',
      },
      turns: [
        {
          speaker: 'Moderatorin',
          gender: 'female',
          de: 'Herr Dr. Brenner, sobald eine Stadt Straßen für Autos sperren will, fürchten viele Händler Umsatzeinbrüche. Was hat Ihr einjähriges Testprojekt in einem Freiburger Viertel tatsächlich gezeigt?',
          marks: [
            ['fürchten viele Händler Umsatzeinbrüche', 'trap'],
            ['einjähriges Testprojekt in einem Freiburger Viertel', 'clue'],
          ],
        },
        {
          speaker: 'Dr. Brenner',
          gender: 'male',
          de: 'Das war tatsächlich unsere größte Überraschung. Entgegen den Befürchtungen vieler Geschäftsleute blieben die Käufer nicht weg – im Gegenteil: Die kleinen Läden verzeichneten rund zwölf Prozent mehr Laufkundschaft, weil die Menschen plötzlich gern durch die ruhigen Gassen bummeln.',
          marks: [
            ['größte Überraschung', 'clue'],
            ['Die kleinen Läden verzeichneten rund zwölf Prozent mehr Laufkundschaft', 'answer'],
          ],
        },
        {
          speaker: 'Moderatorin',
          gender: 'female',
          de: 'Haben denn auch die Anwohner ihr Verhalten geändert und ihre privaten Fahrzeuge abgeschafft? Und wie haben sich die Mieten entwickelt?',
          marks: [
            ['ihre privaten Fahrzeuge abgeschafft', 'trap'],
            ['wie haben sich die Mieten entwickelt', 'trap'],
          ],
        },
        {
          speaker: 'Dr. Brenner',
          gender: 'male',
          de: 'Einige Haushalte haben ihren Zweitwagen verkauft, von einem flächendeckenden Verzicht auf das eigene Auto kann aber keine Rede sein. Bei den Mieten müssen Städte sogar sehr wachsam bleiben: Ruhigere Viertel werden begehrter, weshalb die Preise eher steigen als fallen.',
          marks: [
            ['von einem flächendeckenden Verzicht auf das eigene Auto kann aber keine Rede sein', 'trap'],
            ['weshalb die Preise eher steigen als fallen', 'trap'],
          ],
        },
        {
          speaker: 'Moderatorin',
          gender: 'female',
          de: 'Viele Kommunen setzen zuerst auf drastisch höhere Parkgebühren für Pendler oder wollen sogar Lieferwagen komplett verbannen. Ist das der richtige Weg?',
          marks: [
            ['drastisch höhere Parkgebühren für Pendler', 'trap'],
            ['Lieferwagen komplett verbannen', 'trap'],
          ],
        },
        {
          speaker: 'Dr. Brenner',
          gender: 'male',
          de: 'Allein über saftige Gebühren erzeugt man nur Trotz. Und Handwerker sowie Lieferanten brauchen selbstverständlich feste Zeitfenster am Vormittag. Entscheidend für den Erfolg ist vielmehr, dass Busse und Bahnen zuverlässig im Fünf-Minuten-Takt fahren, bevor man die erste Straße sperrt. Ohne echte Alternative steigt niemand um.',
          marks: [
            ['Allein über saftige Gebühren erzeugt man nur Trotz', 'trap'],
            ['feste Zeitfenster am Vormittag', 'trap'],
            ['Entscheidend für den Erfolg ist vielmehr', 'clue'],
            ['dass Busse und Bahnen zuverlässig im Fünf-Minuten-Takt fahren, bevor man die erste Straße sperrt', 'answer'],
          ],
        },
      ],
      questions: [
        {
          num: 1,
          format: 'mc3',
          prompt: 'Was war laut Herrn Brenner die größte Überraschung im Freiburger Testviertel?',
          options: [
            { key: 'a', text: 'Die Geschäfte bekamen nach der Umstellung mehr Besuch von Fußgängern.' },
            { key: 'b', text: 'Fast alle Anwohner meldeten ihre eigenen Autos ab.' },
            { key: 'c', text: 'Die Wohnungsmieten im Viertel sind spürbar gesunken.' },
          ],
          answer: 'a',
          trapTag: {
            de: 'Gegenteil- & Übertreibungs-Falle',
            en: 'Opposite & exaggeration trap',
            ne: 'उल्टो अर्थ र अतिशयोक्तिको जाल',
          },
          whyOptions: {
            a: {
              en: 'Correct: “Laufkundschaft” (walk-in shoppers) rose by around 12%, flipping shopkeepers’ fears.',
              ne: 'सही: पैदल आउने ग्राहक (“Laufkundschaft”) करिब १२ प्रतिशत बढे, जुन व्यापारीहरूको डरविपरीत थियो।',
            },
            b: {
              en: 'Trap: Some sold a second car, but Brenner explicitly says a widespread car-free switch is out of the question (“keine Rede”).',
              ne: 'जाल: केहीले दोस्रो गाडी मात्र बेचे; सबैले गाडी छोडेको कुरा सरासर गलत (“keine Rede”) भनिएको छ।',
            },
            c: {
              en: 'Trap: Exact opposite — quieter streets push rents UP (“eher steigen als fallen”), not down.',
              ne: 'जाल: ठीक उल्टो — शान्त टोलमा भाडा घट्दैन, बरु बढ्ने जोखिम (“eher steigen als fallen”) हुन्छ।',
            },
          },
          evidence: 'Die kleinen Läden verzeichneten rund zwölf Prozent mehr Laufkundschaft',
          decodeNote: {
            en: 'Watch for “im Gegenteil” and “eher X als Y” — Goethe loves flipping host questions inside the expert’s reply.',
            ne: '“im Gegenteil” र “eher X als Y” मा ध्यान दिनुहोस् — प्रस्तोताले राखेको शब्दलाई विज्ञले उल्ट्याइदिन्छन्।',
          },
        },
        {
          num: 2,
          format: 'mc3',
          prompt: 'Welche Voraussetzung hält Herr Brenner für den Erfolg autofreier Zonen für entscheidend?',
          options: [
            { key: 'a', text: 'Deutlich höhere Parkgebühren für Berufspendler.' },
            { key: 'b', text: 'Einen dichten öffentlichen Nahverkehr schon vor der Straßensperrung.' },
            { key: 'c', text: 'Ein ausnahmsloses Fahrverbot auch für den Lieferverkehr.' },
          ],
          answer: 'b',
          trapTag: {
            de: '1:1-Wort- & Einschränkungs-Falle',
            en: 'Keyword-echo & exception trap',
            ne: 'उही शब्द दोहोरिने र अपवादको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: The host suggests higher parking fees, but Brenner warns penalties alone only create resentment (“erzeugt man nur Trotz”).',
              ne: 'जाल: महँगो पार्किङ शुल्क प्रस्तोताले उठाएको कुरा हो; Brenner भन्छन् त्यसले असन्तुष्टि (“Trotz”) मात्र बढाउँछ।',
            },
            b: {
              en: 'Correct: Frequent buses and trains (“im Fünf-Minuten-Takt”) must run BEFORE streets are closed.',
              ne: 'सही: बाटो बन्द गर्नुअघि नै हरेक ५ मिनेटमा भरपर्दो बस-ट्रेन चल्नुपर्छ भन्ने उनको मुख्य सर्त हो।',
            },
            c: {
              en: 'Trap: Brenner explicitly exempts tradespeople and delivery vans with morning time slots.',
              ne: 'जाल: उनले डेलिभरी गाडीलाई पूरै बन्द होइन, बिहानको निश्चित समय दिनुपर्छ भनेका छन्।',
            },
          },
          evidence: 'Entscheidend für den Erfolg ist vielmehr, dass Busse und Bahnen zuverlässig im Fünf-Minuten-Takt fahren, bevor man die erste Straße sperrt.',
          decodeNote: {
            en: 'Notice how options a and c repeat exact words from the host’s question, while the right answer paraphrases the expert’s “vielmehr” clause.',
            ne: 'विकल्प a र c प्रस्तोताकै प्रश्नबाट टिपिएका छन्, तर सही उत्तर विज्ञको “vielmehr” पछाडिको मुख्य बुँदाको अर्को रूप हो।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Map question order', ne: '१. प्रश्नको क्रम बुझ्नुहोस्' },
          en: 'B2 interview questions follow the audio chronologically. Circle the anchor words (“Überraschung”, “entscheidend”) before play 1.',
          ne: 'इन्टरभ्यूका प्रश्न अडियोको क्रमअनुसारै आउँछन्। पहिलो प्लेअघि मुख्य शब्द (“Überraschung”, “entscheidend”) गोलो लगाउनुहोस्।',
        },
        {
          label: { en: '2. Ignore host traps', ne: '२. प्रस्तोताको जाल छल्नुहोस्' },
          en: 'Wrong options often echo the host’s question. Focus on the expert’s verdict after “im Gegenteil” or “vielmehr”.',
          ne: 'गलत विकल्प प्रायः प्रस्तोताकै प्रश्नका शब्द हुन्छन्। विज्ञले “im Gegenteil” वा “vielmehr” पछि के भन्छन् सुन्नुहोस्।',
        },
        {
          label: { en: '3. Verify on play 2', ne: '३. दोस्रो प्लेमा पक्का गर्नुहोस्' },
          en: 'Lock provisional picks on play 1; use play 2 exclusively to prove why the other two options fail.',
          ne: 'पहिलो प्लेमा अनुमानित उत्तर चिन्ह लगाउनुहोस्; दोस्रो प्लेमा बाँकी दुई विकल्प किन गलत छन् पक्का गर्नुहोस्।',
        },
      ],
    },

    // =========================================================================
    // HÖREN TEIL 3 · Gesprächsrunde (1× ONCE ONLY · 3-speaker match a/b/c)
    // =========================================================================
    {
      teil: 3,
      title: 'Gesprächsrunde',
      plays: 1,
      preReadSec: 20,
      transferMin: 5,
      directionsDe:
        'Sie hören eine Gesprächsrunde im Radio zum Thema „Künstliche Intelligenz in der Schule“. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin (a), Herr Brandt (b) oder Frau Özkan (c).',
      scenario: {
        de: 'Moderatorin Frau Seidel diskutiert mit dem Vater Herrn Brandt und der Gymnasiallehrerin Frau Özkan darüber, wie Schulen mit KI-Programmen bei Hausaufgaben umgehen sollen.',
        en: 'Host Ms. Seidel discusses with parent Mr. Brandt and high-school teacher Ms. Özkan how schools should handle AI tools for homework.',
        ne: 'प्रस्तोता Frau Seidel, अभिभावक Herr Brandt र शिक्षिका Frau Özkan स्कुलको गृहकार्यमा AI को प्रयोगबारे बहस गर्दै छन्।',
      },
      turns: [
        {
          speaker: 'Frau Seidel (a)',
          gender: 'female',
          de: 'Willkommen zu unserer Runde! Laut einer aktuellen Umfrage nutzt bereits mehr als die Hälfte der Jugendlichen KI-Programme für Aufsätze. Herr Brandt, Sie vertreten hier die Elternseite – wie erleben Sie das zu Hause?',
          marks: [
            ['mehr als die Hälfte der Jugendlichen', 'clue'],
          ],
        },
        {
          speaker: 'Herr Brandt (b)',
          gender: 'male',
          de: 'Viele Eltern aus meiner Klasse fordern ja reflexartig ein striktes Verbot solcher Tools. Ich sehe das allerdings differenzierter: Meine Tochter lernt mit KI komplexe Matheschritte sogar schneller, solange sie nicht blind abschreibt.',
          marks: [
            ['Viele Eltern aus meiner Klasse fordern ja reflexartig ein striktes Verbot', 'trap'],
            ['Ich sehe das allerdings differenzierter', 'clue'],
          ],
        },
        {
          speaker: 'Frau Özkan (c)',
          gender: 'female',
          de: 'Da kann ich aus dem Schulalltag nur zustimmen. Ein pauschales Verbot klingt auf dem Papier zwar sauber, lässt sich am heimischen Schreibtisch aber schlicht nicht kontrollieren. Stattdessen müssen wir Lehrkräfte unsere Aufgabenformate grundlegend umstellen.',
          marks: [
            ['Ein pauschales Verbot klingt auf dem Papier zwar sauber', 'clue'],
            ['lässt sich am heimischen Schreibtisch aber schlicht nicht kontrollieren', 'answer'],
            ['Aufgabenformate grundlegend umstellen', 'trap'],
          ],
        },
        {
          speaker: 'Frau Seidel (a)',
          gender: 'female',
          de: 'Aber wie sollen Noten dann noch fair vergeben werden, wenn fertige Texte aus dem Netz kaum noch als solche erkennbar sind?',
          marks: [
            ['wie sollen Noten dann noch fair vergeben werden', 'trap'],
          ],
        },
        {
          speaker: 'Herr Brandt (b)',
          gender: 'male',
          de: 'Genau deshalb wäre mein Vorschlag, deutlich mehr mündliche Leistungsnachweise im Unterricht einzubauen. Wenn die Jugendlichen ihre Hausarbeit kurz im Gespräch vor der Klasse verteidigen müssen, merkt man innerhalb von zwei Minuten, wer den Stoff wirklich verstanden hat.',
          marks: [
            ['wäre mein Vorschlag', 'clue'],
            ['deutlich mehr mündliche Leistungsnachweise im Unterricht einzubauen', 'answer'],
          ],
        },
        {
          speaker: 'Frau Özkan (c)',
          gender: 'female',
          de: 'Die Idee gefällt mir, kostet in Klassen mit dreißig Köpfen aber enorm viel Unterrichtszeit. Realistischer finde ich es, wenn wir die Entwurfsphase teilweise in den Unterricht verlegen.',
          marks: [
            ['Die Idee gefällt mir', 'trap'],
            ['kostet in Klassen mit dreißig Köpfen aber enorm viel Unterrichtszeit', 'clue'],
          ],
        },
      ],
      questions: [
        {
          num: 1,
          format: 'match',
          prompt: 'Wer meint, dass sich ein allgemeines KI-Verbot bei Hausaufgaben kaum überwachen lässt?',
          options: [
            { key: 'a', text: 'Frau Seidel (Moderatorin)' },
            { key: 'b', text: 'Herr Brandt (Vater)' },
            { key: 'c', text: 'Frau Özkan (Lehrerin)' },
          ],
          answer: 'c',
          trapTag: {
            de: 'Sprecher-Verwechslung (Fremdzitat)',
            en: 'Speaker-swap (quoting others)',
            ne: 'बोल्ने मान्छे झुक्किने जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: Ms. Seidel only cites the survey and asks about fair grading — she never discusses enforcing a ban.',
              ne: 'जाल: Frau Seidel ले सर्वेक्षण र निष्पक्ष अंकबारे मात्र सोध्छिन्, प्रतिबन्धको कुरा गर्दिनन्।',
            },
            b: {
              en: 'Trap: Mr. Brandt says “striktes Verbot” first, but only to quote OTHER parents — he doesn’t talk about control.',
              ne: 'जाल: Herr Brandt ले सुरुमा “striktes Verbot” भन्छन्, तर अरू अभिभावकको भनाइ सुनाउन मात्र।',
            },
            c: {
              en: 'Correct: Ms. Özkan states directly that a blanket ban simply cannot be monitored at home (“lässt sich … schlicht nicht kontrollieren”).',
              ne: 'सही: Frau Özkan ले स्पष्ट भन्छिन् कि घरको टेबलमा प्रतिबन्ध लागू भएको छ कि छैन जाँच्नै सकिँदैन।',
            },
          },
          evidence: 'Ein pauschales Verbot klingt auf dem Papier zwar sauber, lässt sich am heimischen Schreibtisch aber schlicht nicht kontrollieren.',
          decodeNote: {
            en: 'In B2 Part 3 (1× only!), never match a speaker just because they mention the topic word — check WHO holds the actual claim.',
            ne: 'B2 भाग ३ (१ पटक मात्र!) मा कसले शब्द पहिला बोल्यो होइन, कसले त्यो दाबी गर्‍यो त्यो मात्र हेर्नुहोस्।',
          },
        },
        {
          num: 2,
          format: 'match',
          prompt: 'Wer schlägt vor, Leistungen im Unterricht häufiger mündlich zu überprüfen?',
          options: [
            { key: 'a', text: 'Frau Seidel (Moderatorin)' },
            { key: 'b', text: 'Herr Brandt (Vater)' },
            { key: 'c', text: 'Frau Özkan (Lehrerin)' },
          ],
          answer: 'b',
          trapTag: {
            de: 'Rollenklischee- & Zustimmungs-Falle',
            en: 'Role-stereotype & agreement trap',
            ne: 'पेशागत अनुमान र सहमतिको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: Ms. Seidel raises the grading problem as a question, but makes no proposal of her own.',
              ne: 'जाल: Frau Seidel ले अंक दिने समस्या मात्र उठाउँछिन्, समाधान प्रस्ताव गर्दिनन्।',
            },
            b: {
              en: 'Correct: Surprisingly for a parent, Mr. Brandt explicitly makes the proposal (“wäre mein Vorschlag, deutlich mehr mündliche Leistungsnachweise …”).',
              ne: 'सही: अभिभावक भएर पनि Herr Brandt आफैँले कक्षामा मौखिक जाँच बढाउने प्रस्ताव (“wäre mein Vorschlag”) राख्छन्।',
            },
            c: {
              en: 'Trap: Candidates assume the teacher proposes classroom formats! Ms. Özkan only says she likes the idea, then calls it too time-consuming.',
              ne: 'जाल: कक्षाको नियम भएकाले शिक्षिकाले भनिन् भन्ने लाग्न सक्छ, तर Frau Özkan ले समय नपुग्ने भन्दै अर्को विकल्प दिन्छिन्।',
            },
          },
          evidence: 'Genau deshalb wäre mein Vorschlag, deutlich mehr mündliche Leistungsnachweise im Unterricht einzubauen.',
          decodeNote: {
            en: 'Goethe deliberately assigns classroom ideas to the parent or non-specialist so guessing by job title fails.',
            ne: 'Goethe ले जानीजानी कक्षाको प्रस्ताव अभिभावकको मुखबाट बोल्न लगाउँछ ताकि पेशा हेरेर अन्दाज गर्दा गलत होस्।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Lock the 3 voices', ne: '१. ३ आवाज छुट्याउनुहोस्' },
          en: 'In the opening 15 seconds, tag the voice tones (female host, male guest, female guest) next to a / b / c on the paper.',
          ne: 'सुरुको १५ सेकेन्डमै तीनै जनाको स्वर (महिला प्रस्तोता, पुरुष अतिथि, महिला अतिथि) a/b/c छेउमा चिन्ह लगाउनुहोस्।',
        },
        {
          label: { en: '2. Ignore job guesses', ne: '२. पेशाअनुसार अन्दाज नगर्नुहोस्' },
          en: 'Never pick the teacher just because a question mentions “Unterricht” — B2 deliberately swaps expected viewpoints.',
          ne: '“Unterricht” देख्नेबित्तिकै शिक्षिका नछान्नुहोस् — B2 मा अपेक्षाभन्दा फरक बोल्ने व्यक्तिले विचार राख्छन्।',
        },
        {
          label: { en: '3. Track “mein Vorschlag”', ne: '३. स्वामित्व संकेत सुन्नुहोस्' },
          en: 'Distinguish “Viele fordern …” (quoted) from “mein Vorschlag / ich finde” (owned), because you only hear this once.',
          ne: '“Viele fordern …” (अरूको भनाइ) र “mein Vorschlag” (आफ्नै विचार) छुट्याउनुहोस् — यो भाग एक पटक मात्र बज्छ।',
        },
      ],
    },

    // =========================================================================
    // HÖREN TEIL 4 · Vortrag (2× · MC3)
    // =========================================================================
    {
      teil: 4,
      title: 'Vortrag',
      plays: 2,
      preReadSec: 25,
      transferMin: 5,
      directionsDe:
        'Sie hören einen kurzen Fachvortrag der Chronobiologin Prof. Dr. Katrin Möller über die innere Uhr und Arbeitszeiten. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
      scenario: {
        de: 'Bei einer öffentlichen Vortragsreihe erklärt Prof. Dr. Katrin Möller, warum frühe Arbeits- und Schulzeiten vielen Menschen biologisch widersprechen.',
        en: 'At a public lecture series, Prof. Dr. Katrin Möller explains why early work and school schedules clash with human biology.',
        ne: 'सार्वजनिक व्याख्यानमा Prof. Dr. Katrin Möller बिहान सबेरैको काम र स्कुल समय किन धेरै मानिसको जैविक घडीसँग मिल्दैन भनेर बुझाउँदै छिन्।',
      },
      turns: [
        {
          speaker: 'Prof. Möller',
          gender: 'female',
          de: 'Guten Abend, meine Damen und Herren. Zunächst möchte ich mit einem hartnäckigen Vorurteil aufräumen: Viele glauben noch immer, sogenannte „Eulen“ – also Menschen, die abends erst richtig wach werden – bräuchten bloß mehr Disziplin und könnten sich frühes Aufstehen einfach antrainieren.',
          marks: [
            ['mit einem hartnäckigen Vorurteil aufräumen', 'clue'],
            ['bräuchten bloß mehr Disziplin und könnten sich frühes Aufstehen einfach antrainieren', 'trap'],
          ],
        },
        {
          speaker: 'Prof. Möller',
          gender: 'female',
          de: 'Die moderne Schlafforschung widerlegt das klar. Wann unser Körper das Schlafhormon Melatonin ausschüttet, ist weitgehend genetisch festgelegt und verändert sich im Laufe des Lebens nur langsam. Wer gegen diese innere Uhr lebt, weicht am Wochenende oft um zwei Stunden von seinen Werktagszeiten ab – wir nennen das sozialen Jetlag.',
          marks: [
            ['Die moderne Schlafforschung widerlegt das klar', 'clue'],
            ['ist weitgehend genetisch festgelegt', 'answer'],
            ['um zwei Stunden von seinen Werktagszeiten ab', 'trap'],
          ],
        },
        {
          speaker: 'Prof. Möller',
          gender: 'female',
          de: 'Besonders deutlich zeigt sich dieser Konflikt bei Jugendlichen, deren innerer Takt in der Pubertät nach hinten rückt. Zwar erschwert blaues Bildschirmlicht am späten Abend das Einschlafen zusätzlich, aber das Smartphone ab zwanzig Uhr wegzulegen reicht biologisch allein keineswegs aus.',
          marks: [
            ['bei Jugendlichen', 'clue'],
            ['das Smartphone ab zwanzig Uhr wegzulegen reicht biologisch allein keineswegs aus', 'trap'],
          ],
        },
        {
          speaker: 'Prof. Möller',
          gender: 'female',
          de: 'Sehr überzeugende Ergebnisse liefern dagegen Schulen, die den ersten Unterrichtsbeginn von acht auf neun Uhr verschoben haben. In mehreren Langzeitstudien gingen dort sowohl krankheitsbedingte Fehlzeiten als auch Konzentrationsprobleme messbar zurück.',
          marks: [
            ['Sehr überzeugende Ergebnisse liefern dagegen', 'clue'],
            ['den ersten Unterrichtsbeginn von acht auf neun Uhr verschoben haben', 'answer'],
            ['gingen dort sowohl krankheitsbedingte Fehlzeiten als auch Konzentrationsprobleme messbar zurück', 'clue'],
          ],
        },
      ],
      questions: [
        {
          num: 1,
          format: 'mc3',
          prompt: 'Was stellt Frau Prof. Möller über sogenannte „Eulen“ (Spättypen) klar?',
          options: [
            { key: 'a', text: 'Sie können ihren Schlafrhythmus mit genug Disziplin dauerhaft umstellen.' },
            { key: 'b', text: 'Ihr später Biorhythmus ist größtenteils biologisch vorgegeben.' },
            { key: 'c', text: 'Sie brauchen im Schnitt zwei Stunden weniger Schlaf als Frühtypen.' },
          ],
          answer: 'b',
          trapTag: {
            de: 'Vorurteil- & Zahlen-Falle',
            en: 'Debunked-myth & misplaced-number trap',
            ne: 'खण्डन गरिएको भ्रम र संख्याको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: That is the exact myth she opens by debunking (“Vorurteil aufräumen … widerlegt das klar”).',
              ne: 'जाल: यो त उनले सुरुमै खण्डन गरेको पुरानो भ्रम (“Vorurteil … widerlegt”) हो।',
            },
            b: {
              en: 'Correct: Melatonin timing is “weitgehend genetisch festgelegt” (largely hard-wired in our biology).',
              ne: 'सही: शरीरको निद्राको समय धेरै हदसम्म जैविक/वंशाणुगत रूपमा तय (“weitgehend genetisch festgelegt”) हुन्छ।',
            },
            c: {
              en: 'Trap: “zwei Stunden” is the weekday-to-weekend wake-up shift (“sozialer Jetlag”), NOT lower total sleep need.',
              ne: 'जाल: “दुई घण्टा” भनेको कम निद्रा होइन, कामको दिन र बिदाको दिन उठ्ने समयको फरक हो।',
            },
          },
          evidence: 'Wann unser Körper das Schlafhormon Melatonin ausschüttet, ist weitgehend genetisch festgelegt',
          decodeNote: {
            en: 'In B2 lectures, speakers love opening with a myth (“Viele glauben …”) and shattering it one sentence later. Always wait for the verdict.',
            ne: 'B2 व्याख्यानमा बोल्ने मान्छेले पहिला भ्रम (“Viele glauben …”) सुनाउँछन् र अर्को वाक्यमा त्यसलाई काट्छन्। निष्कर्ष नसुनी नलगाउनुहोस्।',
          },
        },
        {
          num: 2,
          format: 'mc3',
          prompt: 'Welche Maßnahme bewertet die Referentin für Jugendliche besonders positiv?',
          options: [
            { key: 'a', text: 'Eine deutliche Kürzung der Hausaufgaben am Nachmittag.' },
            { key: 'b', text: 'Ein striktes Handyverbot in den Abendstunden ab zwanzig Uhr.' },
            { key: 'c', text: 'Einen späteren Beginn des Unterrichts am Morgen.' },
          ],
          answer: 'c',
          trapTag: {
            de: 'Nicht-gesagt- & Zwar-aber-Falle',
            en: 'Not-mentioned & “zwar … aber” trap',
            ne: 'नभनिएको कुरा र “zwar … aber” जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: Afternoon homework is never mentioned in the talk — pure plausible invention.',
              ne: 'जाल: दिउँसोको गृहकार्य घटाउने कुरा व्याख्यानमा कतै भनिएको छैन।',
            },
            b: {
              en: 'Trap: She mentions putting away phones at 8 p.m. only to dismiss it as biologically insufficient (“reicht … allein keineswegs aus”).',
              ne: 'जाल: बेलुका ८ बजे फोन थन्क्याउने कुरा त आउँछ, तर त्यतिले मात्र पुग्दैन (“keineswegs aus”) भनिएको छ।',
            },
            c: {
              en: 'Correct: Moving the first bell from 8 a.m. to 9 a.m. delivered “sehr überzeugende Ergebnisse” with fewer absences.',
              ne: 'सही: स्कुल ८ को सट्टा ९ बजे सुरु गर्दा अनुपस्थिति र ध्यान नलाग्ने समस्या घटेको सकारात्मक नतिजा देखियो।',
            },
          },
          evidence: 'Sehr überzeugende Ergebnisse liefern dagegen Schulen, die den ersten Unterrichtsbeginn von acht auf neun Uhr verschoben haben.',
          decodeNote: {
            en: 'Signposts like “Zwar … aber … keineswegs” kill option b, while “Sehr überzeugende Ergebnisse liefern dagegen …” lights up option c.',
            ne: '“Zwar … aber … keineswegs” ले विकल्प b काट्छ र “Sehr überzeugende Ergebnisse liefern dagegen” ले सिधै c देखाउँछ।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Catch signposts', ne: '१. दिशा-संकेत समात्नुहोस्' },
          en: 'Lectures have one voice and no dialogue breaks — track transitions like “Zunächst”, “Zwar … aber”, and “dagegen”.',
          ne: 'व्याख्यानमा एउटै आवाज हुन्छ — “Zunächst”, “Zwar … aber”, “dagegen” जस्ता मोड बुझाउने शब्द पछ्याउनुहोस्।',
        },
        {
          label: { en: '2. Distrust raw numbers', ne: '२. संख्यामा नझुक्किनुहोस्' },
          en: 'If an option repeats a number (“zwei Stunden”, “zwanzig Uhr”), check what the speaker actually attaches that number to.',
          ne: 'विकल्पमा उही संख्या (“zwei Stunden”, “zwanzig Uhr”) आएमा त्यो संख्या वास्तवमा केसँग जोडिएको छ जाँच्नुहोस्।',
        },
        {
          label: { en: '3. Audit on play 2', ne: '३. दोस्रो प्लेमा जाँच्नुहोस्' },
          en: 'Use play 2 to verify subtle negatives like “widerlegt” or “keineswegs”, then transfer all 30 Hören answers in the final 5 min.',
          ne: 'दोस्रो प्लेमा “widerlegt” वा “keineswegs” पक्का गर्नुहोस्, अनि अन्त्यको ५ मिनेटमा सबै उत्तर उत्तरपुस्तिकामा सार्नुहोस्।',
        },
      ],
    },
  ],

  lesen: [
    // =========================================================================
    // LESEN TEIL 1 · Vier Standpunkte (4 forum viewpoint cards a–d match)
    // =========================================================================
    {
      teil: 1,
      title: 'Vier Standpunkte',
      suggestedMin: 18,
      directionsDe:
        'Sie lesen in einem Online-Forum vier Meinungen zum Thema „Leben im Tiny House“. Entscheiden Sie, welche Person (a, b, c oder d) die jeweilige Aussage am besten trifft.',
      document: {
        docType: 'opinions',
        header: 'Forum Wohnen heute: Leben im Tiny House – Freiheit oder Enge?',
        cards: [
          {
            key: 'a',
            title: 'Miriam (34, Architektin)',
            meta: 'Beitrag vor 2 Stunden',
            de: 'Aus gestalterischer Sicht faszinieren mich Minihäuser enorm. Jeder Quadratzentimeter unter der Treppe wird zum Stauraum, und moderne Holzbauweisen erreichen heute eine erstaunliche Wärmedämmung. Allerdings stelle ich mir vor, dass Paare auf so engem Raum schnell Rückzugsorte vermissen könnten. Für mich selbst bliebe das eher ein Feriendomizil am See als ein dauerhafter Erstwohnsitz.',
            marks: [
              ['moderne Holzbauweisen', 'trap'],
              ['stelle ich mir vor, dass Paare auf so engem Raum schnell Rückzugsorte vermissen könnten', 'trap'],
            ],
          },
          {
            key: 'b',
            title: 'Stefan (47, Schreiner)',
            meta: 'Beitrag vor 5 Stunden',
            de: 'Viele unterschätzen den handwerklichen Aufwand beim Selbstbau. Wer sich ein Haus auf Rädern aus dem Internet zusammenstellt, vergisst oft das zulässige Gesamtgewicht für die Straße oder die Feuchtigkeit im Winter. Richtig geplant und vom Fachbetrieb gebaut hält so ein Haus jedoch Jahrzehnte und spart gegenüber einer Großstadtwohnung gewaltig Heizenergie.',
            marks: [
              ['handwerklichen Aufwand beim Selbstbau', 'clue'],
              ['spart gegenüber einer Großstadtwohnung gewaltig Heizenergie', 'clue'],
            ],
          },
          {
            key: 'c',
            title: 'Nadia (29, Übersetzerin)',
            meta: 'Beitrag gestern',
            de: 'Mein Partner und ich sind vor zwei Jahren begeistert in zweiundzwanzig Quadratmeter gezogen, weil wir weniger besitzen wollten. Im Sommer auf der Terrasse war das wunderbar. Nach dem zweiten verregneten Winter mussten wir jedoch ehrlich sein: Ohne ein separates Zimmer zum Arbeiten und Telefonieren knallt es in der Partnerschaft wegen jeder Kleinigkeit. Jetzt suchen wir doch wieder eine kleine Zweizimmerwohnung.',
            marks: [
              ['vor zwei Jahren begeistert in zweiundzwanzig Quadratmeter gezogen', 'clue'],
              ['Ohne ein separates Zimmer zum Arbeiten und Telefonieren knallt es in der Partnerschaft', 'answer'],
            ],
          },
          {
            key: 'd',
            title: 'Bastian (52, Sachbearbeiter)',
            meta: 'Beitrag vor 2 Tagen',
            de: 'Ich hatte mein Traumhaus längst durchgerechnet und sogar die Finanzierung mit der Bank geklärt. Gescheitert ist mein Plan am Ende überhaupt nicht am Geld, sondern am kommunalen Baurecht. Ein voll erschlossenes Grundstück zu finden, auf dem die Gemeinde ein Tiny House überhaupt genehmigt, hat sich als monatelanger Papierkrieg ohne Aussicht auf Erfolg entpuppt.',
            marks: [
              ['Gescheitert ist mein Plan am Ende überhaupt nicht am Geld', 'clue'],
              ['sondern am kommunalen Baurecht', 'answer'],
              ['auf dem die Gemeinde ein Tiny House überhaupt genehmigt', 'answer'],
            ],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'match',
          prompt: 'Bei welcher Person scheiterte der Wunsch nach einem Tiny House vor allem an behördlichen Vorschriften?',
          options: [
            { key: 'a', text: 'Miriam' },
            { key: 'b', text: 'Stefan' },
            { key: 'c', text: 'Nadia' },
            { key: 'd', text: 'Bastian' },
          ],
          answer: 'd',
          trapTag: {
            de: 'Berufs- & 1:1-Wort-Falle',
            en: 'Job-title & keyword trap',
            ne: 'पेशा र उस्तै शब्दको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: Miriam is an architect and mentions “Holzbauweisen”, tempting skimmers, but she never applied for a permit.',
              ne: 'जाल: Miriam आर्किटेक्ट हुन् र निर्माणको कुरा गर्छिन्, तर उनले अनुमति प्रक्रिया भोग्नु परेको छैन।',
            },
            b: {
              en: 'Trap: Stefan mentions road weight limits for trailers, not a failed personal plan due to city permits.',
              ne: 'जाल: Stefan ले गाडीको तौल सीमाको कुरा मात्र गर्छन्, सरकारी अनुमति नपाएर योजना रोकिएको होइन।',
            },
            c: {
              en: 'Trap: Nadia actually lived in one — she left because of tight space in winter, not bureaucracy.',
              ne: 'जाल: Nadia त भित्रै बसेकी थिइन्; उनी कानुनी झन्झट होइन, साँघुरोपनले निस्केकी हुन्।',
            },
            d: {
              en: 'Correct: Bastian’s financing was ready, but municipal building law (“kommunales Baurecht”) and missing permits killed his plan.',
              ne: 'सही: Bastian को पैसा मिलिसकेको थियो, तर नगरपालिकाको निर्माण कानुन र अनुमति नपाएर योजना तुहियो।',
            },
          },
          evidence: 'Gescheitert ist mein Plan am Ende überhaupt nicht am Geld, sondern am kommunalen Baurecht.',
          decodeNote: {
            en: 'Goethe paraphrases “behördliche Vorschriften” into “kommunales Baurecht” + “Gemeinde … genehmigt” + “Papierkrieg”.',
            ne: 'प्रश्नको “behördliche Vorschriften” पाठमा “kommunales Baurecht” र “Gemeinde … genehmigt” भनेर बदलिएको छ।',
          },
        },
        {
          num: 2,
          format: 'match',
          prompt: 'Wer hat aus eigener Erfahrung gemerkt, dass sehr wenig Wohnfläche eine Beziehung belasten kann?',
          options: [
            { key: 'a', text: 'Miriam' },
            { key: 'b', text: 'Stefan' },
            { key: 'c', text: 'Nadia' },
            { key: 'd', text: 'Bastian' },
          ],
          answer: 'c',
          trapTag: {
            de: 'Vermutung-vs.-Erfahrung-Falle',
            en: 'Speculation vs. lived-experience trap',
            ne: 'अनुमान र आफ्नै अनुभवको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: Miriam mentions couples needing retreat space, but explicitly guesses (“stelle ich mir vor … könnten”) without living in one.',
              ne: 'जाल: Miriam ले जोडीको कुरा त गर्छिन्, तर “stelle ich mir vor” (म अनुमान गर्छु) मात्र भन्छिन् — आफ्नै अनुभव होइन।',
            },
            b: {
              en: 'Trap: Stefan talks strictly about carpentry, moisture, and heating energy — nothing about relationships.',
              ne: 'जाल: Stefan ले काठको काम र ताप बचतबारे मात्र लेखेका छन्, सम्बन्धबारे केही छैन।',
            },
            c: {
              en: 'Correct: Nadia lived two years with her partner in 22 m² and says lack of a separate room sparks constant fights (“knallt es in der Partnerschaft”).',
              ne: 'सही: Nadia आफैँ २ वर्ष पार्टनरसँग २२ वर्गमिटरमा बसिन् र अलग कोठा नहुँदा सानो कुरामा झगडा परेको अनुभव सुनाउँछिन्।',
            },
            d: {
              en: 'Trap: Bastian never moved in and does not mention a partner.',
              ne: 'जाल: Bastian कहिल्यै Tiny House मा सरेनन् र सम्बन्धको कुरा गर्दैनन्।',
            },
          },
          evidence: 'Ohne ein separates Zimmer zum Arbeiten und Telefonieren knallt es in der Partnerschaft wegen jeder Kleinigkeit.',
          decodeNote: {
            en: 'Classic B2 Reading Part 1 split: two people mention the same theme (“Paare” vs. “Partnerschaft”), but ONLY one satisfies “aus eigener Erfahrung”.',
            ne: 'B2 भाग १ को मुख्य चाल: दुई जनाले एउटै विषय छुन्छन्, तर “आफ्नै अनुभव” सर्त एक जनामा मात्र मिल्छ।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Read prompts first', ne: '१. पहिला प्रश्न पढ्नुहोस्' },
          en: 'Underline qualifiers like “aus eigener Erfahrung” or “gescheitert” — those tiny words split two look-alike writers.',
          ne: '“aus eigener Erfahrung” वा “gescheitert” जस्ता सर्त रेखांकन गर्नुहोस् — यिनैले उस्तै लाग्ने दुई लेखक छुट्याउँछन्।',
        },
        {
          label: { en: '2. Read card by card', ne: '२. एउटा-एउटा कार्ड पढ्नुहोस्' },
          en: 'Read Person A completely and check ALL questions against A before moving to B — faster than re-reading 4 texts per question.',
          ne: 'पहिला A पूरा पढेर सबै प्रश्न जाँच्नुहोस्, अनि B मा जानुहोस् — हरेक प्रश्नमा ४ कार्ड दोहोर्‍याउनुभन्दा छिटो हुन्छ।',
        },
        {
          label: { en: '3. Test verb mood', ne: '३. क्रियाको भाव जाँच्नुहोस्' },
          en: 'Separate Konjunktiv II / guesses (“könnten”, “stelle mir vor”) from real past events (“sind gezogen”, “mussten”).',
          ne: 'अनुमान (“könnten”, “stelle mir vor”) र साँच्चै घटेको घटना (“sind gezogen”) बीचको फरक पक्का गर्नुहोस्।',
        },
      ],
    },

    // =========================================================================
    // LESEN TEIL 2 · Sätze einfügen (Gap-sentences article with [1], [2] & a–d)
    // =========================================================================
    {
      teil: 2,
      title: 'Sätze einfügen',
      suggestedMin: 12,
      directionsDe:
        'Sie lesen in einer Zeitschrift einen Artikel über begrünte Hausfassaden. Wählen Sie für die Lücken [1] und [2] jeweils den passenden Satz (a–d). Zwei Sätze passen nicht.',
      document: {
        docType: 'article',
        header: 'Vertikale Gärten: Wie grüne Wände unsere Städte kühlen',
        subhead: 'Warum immer mehr Großstädte auf bepflanzte Fassaden setzen – und wo die Hürden liegen',
        paragraphs: [
          {
            de: 'In dicht bebauten Innenstädten steigen die Sommertemperaturen seit Jahren spürbar an, weil Beton und Asphalt die Sonnenwärme bis tief in die Nacht speichern. [1] Genau hier setzen bepflanzte Hauswände an: Über ihre Blätter verdunsten Kletterpflanzen Wasser, spenden Schatten und senken die Temperatur direkt vor dem Gebäude um mehrere Grad.',
            marks: [
              ['Beton und Asphalt die Sonnenwärme bis tief in die Nacht speichern', 'clue'],
              ['Genau hier setzen bepflanzte Hauswände an', 'clue'],
            ],
          },
          {
            de: 'Ganz ohne Aufwand funktioniert das grüne Kühlkonzept allerdings nicht. Bevor Rankgitter angebracht werden, müssen Statiker die Tragfähigkeit der Mauer prüfen, und oft ist eine automatische Bewässerungsanlage nötig, weil Regenwasser dichte Pflanzenmatten kaum erreicht. [2] Langfristig rechnet sich diese Investition dennoch, da begrünte Fassaden den Putz vor Hagel und UV-Strahlung schützen und deutlich seltener neu gestrichen werden müssen.',
            marks: [
              ['Statiker die Tragfähigkeit der Mauer prüfen', 'clue'],
              ['eine automatische Bewässerungsanlage nötig', 'clue'],
              ['Langfristig rechnet sich diese Investition dennoch', 'answer'],
            ],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'match',
          prompt: 'Welcher Satz passt in Lücke [1]?',
          options: [
            { key: 'a', text: 'Diese speziellen Pflanzenarten überstehen selbst strenge Frostperioden ohne großen Schaden.' },
            { key: 'b', text: 'Klassische Klimaanlagen verschärfen dieses Problem jedoch zusätzlich, da sie noch mehr Abwärme auf die Straßen blasen.' },
            { key: 'c', text: 'Darüber hinaus verzichten immer mehr Gemeinden aus Platzgründen vollständig auf öffentliche Parks.' },
            { key: 'd', text: 'Deshalb schrecken die hohen Anschaffungs- und Pflegekosten viele Hausbesitzer zunächst ab.' },
          ],
          answer: 'b',
          trapTag: {
            de: 'Referenz- & Kohäsions-Falle',
            en: 'Missing-reference cohesion trap',
            ne: 'सर्वनाम र वाक्य-जडानको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: “Diese speziellen Pflanzenarten” points back to plant species, yet NO plants have been mentioned before [1].',
              ne: 'जाल: “Diese speziellen Pflanzenarten” ले अघिका बिरुवा जनाउँछ, तर [1] अघि कुनै बिरुवाको नामै आएको छैन।',
            },
            b: {
              en: 'Correct: “dieses Problem” hooks onto trapped urban heat, and “Genau hier setzen bepflanzte Hauswände an” right after offers the green alternative to AC.',
              ne: 'सही: “dieses Problem” अघिल्लो गर्मीको समस्यासँग जोडिन्छ र त्यसपछिको “Genau hier setzen bepflanzte Hauswände an” ले AC को विकल्प दिन्छ।',
            },
            c: {
              en: 'Trap: Public parks break the logical chain — the sentence after [1] solves heat buildup, not missing parks.',
              ne: 'जाल: पार्कको कुराले प्रसंग भाँच्छ — [1] पछिको वाक्यले गर्मीको समाधान दिन्छ, पार्कको होइन।',
            },
            d: {
              en: 'Trap: “Deshalb” + high costs have no cause before [1] — costs and technical hurdles don’t appear until paragraph 2.',
              ne: 'जाल: [1] अघि खर्च वा प्राविधिक झन्झटको कुरै आएको छैन, त्यसैले “Deshalb” यहाँ मिल्दैन।',
            },
          },
          evidence: 'Beton und Asphalt die Sonnenwärme bis tief in die Nacht speichern. [1] Genau hier setzen bepflanzte Hauswände an',
          decodeNote: {
            en: 'B2 Reading Part 2 is pure pronoun-and-connector plumbing: check BOTH the sentence right before [1] AND the opener right after [1].',
            ne: 'B2 भाग २ मा सर्वनाम र संयोजकको जडान हेर्नुपर्छ: खाली ठाउँअघिको वाक्य र लगत्तै पछिको सुरुवात दुवै मिलाउनुहोस्।',
          },
        },
        {
          num: 2,
          format: 'match',
          prompt: 'Welcher Satz passt in Lücke [2]?',
          options: [
            { key: 'a', text: 'Diese speziellen Pflanzenarten überstehen selbst strenge Frostperioden ohne großen Schaden.' },
            { key: 'b', text: 'Klassische Klimaanlagen verschärfen dieses Problem jedoch zusätzlich, da sie noch mehr Abwärme auf die Straßen blasen.' },
            { key: 'c', text: 'Darüber hinaus verzichten immer mehr Gemeinden aus Platzgründen vollständig auf öffentliche Parks.' },
            { key: 'd', text: 'Deshalb schrecken die hohen Anschaffungs- und Pflegekosten viele Hausbesitzer zunächst ab.' },
          ],
          answer: 'd',
          trapTag: {
            de: 'Konnektor-Brücke (Deshalb → dennoch)',
            en: 'Connector-bridge trap (Deshalb → dennoch)',
            ne: 'संयोजक-पुलको जाल (Deshalb → dennoch)',
          },
          whyOptions: {
            a: {
              en: 'Trap: Still no specific plant species were named before [2], and frost resistance does not set up “diese Investition dennoch”.',
              ne: 'जाल: [2] अघि पनि बिरुवाका विशेष जातको नाम छैन, र तुसारोको कुराले “diese Investition dennoch” सँग मेल खाँदैन।',
            },
            b: {
              en: 'Trap: Already used in [1] and talks about AC heat, not structural checks and irrigation.',
              ne: 'जाल: यो [1] मा मिल्छ र AC को गर्मीबारे हो, पर्खाल जाँच र सिँचाइबारे होइन।',
            },
            c: {
              en: 'Trap: Off-topic claim about cities abandoning parks — fails to introduce any financial “Investition”.',
              ne: 'जाल: पार्क हटाउने कुराले लगत्तै आउने “diese Investition” (यो लगानी) सँग कुनै सम्बन्ध राख्दैन।',
            },
            d: {
              en: 'Correct: “Deshalb” links back to structural tests + irrigation, and “Anschaffungs- und Pflegekosten” + “zunächst” unlocks “Langfristig rechnet sich diese Investition dennoch”.',
              ne: 'सही: “Deshalb” ले अघिल्लो प्राविधिक खर्च तान्छ, अनि “Anschaffungs- und Pflegekosten” र “zunächst” ले लगत्तैको “Langfristig … diese Investition dennoch” खोल्छ।',
            },
          },
          evidence: 'Langfristig rechnet sich diese Investition dennoch',
          decodeNote: {
            en: 'Look at the triple lock around [2]: cause → “Deshalb … zunächst” (short-term cost) → “Langfristig … diese Investition dennoch” (long-term payoff).',
            ne: '[2] वरिपरि तीन वटा ताल्चा मिल्छन्: कारण → “Deshalb … zunächst” (सुरुको खर्च) → “Langfristig … diese Investition dennoch” (दीर्घकालीन फाइदा)।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Circle pointers', ne: '१. संकेत शब्द गोलो लगाउनुहोस्' },
          en: 'Before reading the options, circle pronouns and pivots right next to each gap (“Genau hier”, “diese Investition”, “dennoch”).',
          ne: 'विकल्प पढ्नुअघि खाली ठाउँछेउका सर्वनाम र मोड शब्द (“Genau hier”, “diese Investition”, “dennoch”) गोलो लगाउनुहोस्।',
        },
        {
          label: { en: '2. Reject orphan pronouns', ne: '२. आधारबिनाका सर्वनाम काट्नुहोस्' },
          en: 'If an option starts with “Diese Pflanzenarten”, and no species appeared before the gap, cross it out instantly.',
          ne: 'विकल्पमा “Diese Pflanzenarten” छ तर खाली ठाउँअघि कुनै जात उल्लेख छैन भने तुरुन्तै काट्नुहोस्।',
        },
        {
          label: { en: '3. Read the 3-sentence chain', ne: '३. ३ वाक्य सँगै पढ्नुहोस्' },
          en: 'Always read [sentence before] + [chosen option] + [sentence after] aloud in your head to test smooth logic.',
          ne: '[अघिल्लो वाक्य] + [छानेको वाक्य] + [पछिल्लो वाक्य] लगातार मनमनै पढेर तर्क बगेको छ कि छैन जाँच्नुहोस्।',
        },
      ],
    },

    // =========================================================================
    // LESEN TEIL 3 · Presseartikel (Analytical press article · MC3)
    // =========================================================================
    {
      teil: 3,
      title: 'Presseartikel',
      suggestedMin: 15,
      directionsDe:
        'Sie lesen in einer Zeitung einen Artikel über den neuen Boom der Nachtzüge in Europa. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
      document: {
        docType: 'article',
        header: 'Auf der Schiene durch die Nacht: Boom am Limit',
        subhead: 'Europas Schlafwagen sind Monate im Voraus ausgebucht – doch der Ausbau stockt',
        paragraphs: [
          {
            de: 'Vor zehn Jahren galten Nachtzüge als romantisches Relikt aus vergangenen Jahrzehnten. Viele Bahngesellschaften strichen ihre Schlafwagenverbindungen, weil Billigflieger schneller und günstiger schienen. Heute hat sich das Blatt gewendet: Ob von München nach Rom oder von Hamburg nach Stockholm – die Kabinen sind oft Wochen vor der Abreise restlos ausverkauft.',
            marks: [
              ['weil Billigflieger schneller und günstiger schienen', 'trap'],
              ['Kabinen sind oft Wochen vor der Abreise restlos ausverkauft', 'clue'],
            ],
          },
          {
            de: 'Am Preis allein liegt dieser Ansturm keineswegs. Ein privates Schlafwagenabteil kostet häufig spürbar mehr als ein früh gebuchter Flug. Dennoch greifen immer mehr Reisende zu, weil sie ihren persönlichen CO2-Ausstoß begrenzen möchten und es schätzen, am nächsten Morgen ohne Flughafentransfer mitten im Stadtzentrum anzukommen. Auch einige große Unternehmen empfehlen ihren Beschäftigten inzwischen freiwillig, Strecken unter achthundert Kilometern per Bahn zurückzulegen.',
            marks: [
              ['Ein privates Schlafwagenabteil kostet häufig spürbar mehr als ein früh gebuchter Flug', 'trap'],
              ['weil sie ihren persönlichen CO2-Ausstoß begrenzen möchten und es schätzen, am nächsten Morgen ohne Flughafentransfer mitten im Stadtzentrum anzukommen', 'answer'],
              ['empfehlen ihren Beschäftigten inzwischen freiwillig', 'trap'],
            ],
          },
          {
            de: 'Warum wächst das Streckennetz trotz der enormen Nachfrage dann so langsam? Bahnexperten verweisen vor allem auf zwei Engpässe: Erstens müssen speziell ausgestattete Schlaf- und Liegewagen erst neu konstruiert werden, was Lieferfristen von mehreren Jahren nach sich zieht. Zweitens sind die europäischen Schienen gerade nachts dicht belegt – dort teilen sich die langsameren Nachtzüge die Trassen mit dem schweren Güterverkehr und zahlreichen Baustellen.',
            marks: [
              ['vor allem auf zwei Engpässe', 'clue'],
              ['Lieferfristen von mehreren Jahren nach sich zieht', 'answer'],
              ['teilen sich die langsameren Nachtzüge die Trassen mit dem schweren Güterverkehr und zahlreichen Baustellen', 'answer'],
            ],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'mc3',
          prompt: 'Worauf führt der Artikel die hohe Nachfrage nach Nachtzügen vor allem zurück?',
          options: [
            { key: 'a', text: 'Auf deutlich günstigere Fahrpreise als bei Billigfluglinien.' },
            { key: 'b', text: 'Auf Klimabewusstsein und den Komfort einer zentralen Ankunft.' },
            { key: 'c', text: 'Auf neue gesetzliche Vorschriften für geschäftliche Kurzstrecken.' },
          ],
          answer: 'b',
          trapTag: {
            de: 'Gegenteil- & Freiwillig-vs.-Pflicht-Falle',
            en: 'Opposite & voluntary-vs.-mandatory trap',
            ne: 'उल्टो अर्थ र ऐच्छिक-बनाम-अनिवार्य जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: Opposite of the text — sleeper cabins often cost noticeably MORE than early budget flights.',
              ne: 'जाल: पाठको ठीक उल्टो — स्लिपर क्याबिन प्रायः सस्तो उडानभन्दा अझ महँगो पर्छ।',
            },
            b: {
              en: 'Correct: Passengers pay extra to cut CO2 emissions and wake up straight in the city center without airport transfers.',
              ne: 'सही: यात्रुहरू CO2 घटाउन र एयरपोर्टको झन्झटबिनै सिधै सहरको केन्द्रमा पुग्न रात्रि ट्रेन रोज्छन्।',
            },
            c: {
              en: 'Trap: Companies recommend rail voluntarily (“empfehlen … freiwillig”) — there is NO legal mandate.',
              ne: 'जाल: केही कम्पनीले स्वेच्छाले सुझाव (“freiwillig”) दिएका हुन्, कुनै सरकारी कानुन छैन।',
            },
          },
          evidence: 'weil sie ihren persönlichen CO2-Ausstoß begrenzen möchten und es schätzen, am nächsten Morgen ohne Flughafentransfer mitten im Stadtzentrum anzukommen.',
          decodeNote: {
            en: 'Watch B2 modal-scale flips: “empfehlen … freiwillig” in the article is upgraded to “gesetzliche Vorschriften” in distractor c.',
            ne: 'B2 मा “स्वेच्छाले सुझाव” लाई गलत विकल्पमा “कानुनी नियम” बनाएर बढाइचढाइ गरिन्छ।',
          },
        },
        {
          num: 2,
          format: 'mc3',
          prompt: 'Was bremst laut dem Artikel den schnellen Ausbau neuer Nachtverbindungen am stärksten?',
          options: [
            { key: 'a', text: 'Die zu geringe Auslastung außerhalb der Ferienzeiten.' },
            { key: 'b', text: 'Der fehlende Nachwuchs bei Zugbegleitern für Nachtschichten.' },
            { key: 'c', text: 'Lange Wartezeiten auf neue Wagen und überlastete Gleise.' },
          ],
          answer: 'c',
          trapTag: {
            de: 'Nicht-gesagt- & Paraphrase-Falle',
            en: 'Not-mentioned & paraphrase trap',
            ne: 'नभनिएको कुरा र रूपान्तरणको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: Contradicts paragraph 1 & 3, which stress “enorme Nachfrage” and trains sold out weeks ahead.',
              ne: 'जाल: पाठअनुसार माग अत्यधिक छ र हप्तौँअघि टिकट सकिन्छ, कम यात्रुको समस्या होइन।',
            },
            b: {
              en: 'Trap: Sounds realistic in real life, but staff shortages are NEVER mentioned in the text.',
              ne: 'जाल: बाहिर सुन्दा स्वाभाविक लागे पनि कर्मचारी अभावबारे लेखमा एक शब्द पनि छैन।',
            },
            c: {
              en: 'Correct: Paraphrases the two named bottlenecks: multi-year coach delivery waits (“Lieferfristen”) and night tracks crowded by freight and roadworks.',
              ne: 'सही: लेखमा तोकिएका दुई बाधा — नयाँ डिब्बा आउन वर्षौँ लाग्ने र राति मालवाहक ट्रेन तथा मर्मतले ट्र्याक व्यस्त हुने।',
            },
          },
          evidence: 'Lieferfristen von mehreren Jahren nach sich zieht. Zweitens sind die europäischen Schienen gerade nachts dicht belegt',
          decodeNote: {
            en: 'Never pick an option just because it sounds true in the real world (option b). Every B2 Reading answer has explicit text proof.',
            ne: 'वास्तविक जीवनमा साँचो लाग्ने आधारमा विकल्प b नछान्नुहोस्। B2 Lesen को हरेक सही उत्तर पाठमै प्रमाणित हुन्छ।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Match paragraph to Q', ne: '१. अनुच्छेद र प्रश्न मिलाउनुहोस्' },
          en: 'Questions in Lesen Part 3 run in article order: locate Q1 in paragraphs 1–2, Q2 in paragraph 3.',
          ne: 'Lesen भाग ३ का प्रश्न लेखकै क्रमअनुसार आउँछन्: Q1 अनुच्छेद १–२ मा र Q2 अनुच्छेद ३ मा खोज्नुहोस्।',
        },
        {
          label: { en: '2. Check strength words', ne: '२. बलियो/नरम शब्द जाँच्नुहोस्' },
          en: 'Compare force words between text and options: “freiwillig empfehlen” ≠ “gesetzliche Vorschrift”.',
          ne: 'पाठ र विकल्पका शब्दको तौल दाँज्नुहोस्: “freiwillig empfehlen” र “gesetzliche Vorschrift” एउटै होइनन्।',
        },
        {
          label: { en: '3. Kill outside knowledge', ne: '३. बाहिरी ज्ञान रोक्नुहोस्' },
          en: 'Cross out any plausible-sounding option (like staff shortages) that has zero printed evidence in the paragraph.',
          ne: 'बाहिर सुन्दा ठीक लाग्ने तर अनुच्छेदमा नलेखिएको विकल्प (जस्तै कर्मचारी अभाव) तुरुन्तै काट्नुहोस्।',
        },
      ],
    },

    // =========================================================================
    // LESEN TEIL 4 · Acht Meinungen (4 sharp opinion cards match)
    // =========================================================================
    {
      teil: 4,
      title: 'Acht Meinungen',
      suggestedMin: 12,
      directionsDe:
        'Sie lesen in einer Zeitschrift kurze Lesermeinungen zur Frage „Sollten städtische Museen kostenlosen Eintritt bieten?“. Ordnen Sie jede Aussage der passenden Person (a, b, c oder d) zu.',
      document: {
        docType: 'opinions',
        header: 'Leserforum: Kostenloser Eintritt in städtische Museen – ja oder nein?',
        cards: [
          {
            key: 'a',
            title: 'Klara (24, Studentin)',
            de: 'Grundsätzlich finde ich Kultur für alle toll, aber alles komplett umsonst zu machen halte ich für den falschen Weg. Gut verdienende Touristen zahlen problemlos zwölf Euro, und dieses Geld brauchen die Häuser dringend für neue Ausstellungen. Sinnvoller wären gezielte Entlastungen für Auszubildende, Studierende und Familien mit kleinem Einkommen.',
            marks: [
              ['alles komplett umsonst zu machen halte ich für den falschen Weg', 'clue'],
              ['Sinnvoller wären gezielte Entlastungen für Auszubildende, Studierende und Familien mit kleinem Einkommen', 'answer'],
            ],
          },
          {
            key: 'b',
            title: 'Holger (58, Buchhändler)',
            de: 'Ich bin klar dagegen. Meine Erfahrung zeigt leider: Was nichts kostet, wird oft deutlich weniger geschätzt. Außerdem befürchte ich völlig überfüllte Säle am Wochenende, in denen man kein einziges Bild mehr in Ruhe betrachten kann.',
            marks: [
              ['Ich bin klar dagegen', 'trap'],
              ['Was nichts kostet, wird oft deutlich weniger geschätzt', 'clue'],
            ],
          },
          {
            key: 'c',
            title: 'Tarik (36, Grafiker)',
            de: 'In London hat mich das Konzept begeistert: Man schaut nach Feierabend spontan für eine halbe Stunde in die Dauerausstellung, ohne das Gefühl zu haben, den teuren Ticketpreis „absitzen“ zu müssen. Für aufwendige Sonderausstellungen kann man ja weiterhin Eintritt verlangen.',
            marks: [
              ['spontan für eine halbe Stunde in die Dauerausstellung', 'clue'],
              ['Für aufwendige Sonderausstellungen kann man ja weiterhin Eintritt verlangen', 'trap'],
            ],
          },
          {
            key: 'd',
            title: 'Ingrid (67, Rentnerin)',
            de: 'Es ist ein Irrtum zu glauben, dass allein das Eintrittsgeld neue Besuchergruppen fernhält. Wer abends erst spät von der Schicht kommt oder sich von abgehobenen Wandtexten abgeschreckt fühlt, betritt das Gebäude auch bei freiem Eintritt nicht. Hier müsste man zuerst bei Öffnungszeiten und verständlicher Sprache ansetzen.',
            marks: [
              ['Es ist ein Irrtum zu glauben, dass allein das Eintrittsgeld neue Besuchergruppen fernhält', 'answer'],
              ['zuerst bei Öffnungszeiten und verständlicher Sprache ansetzen', 'clue'],
            ],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'match',
          prompt: 'Wer bezweifelt, dass der Ticketpreis der Hauptgrund für mangelnde Museumsbesuche ist?',
          options: [
            { key: 'a', text: 'Klara' },
            { key: 'b', text: 'Holger' },
            { key: 'c', text: 'Tarik' },
            { key: 'd', text: 'Ingrid' },
          ],
          answer: 'd',
          trapTag: {
            de: 'Pro/Kontra-Verwechslung',
            en: 'Same-side trap (two skeptics)',
            ne: 'एउटै पक्षका दुई विचार झुक्किने जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: Klara focuses on funding museums via tourists and helping low-income groups, not on non-financial barriers.',
              ne: 'जाल: Klara ले पर्यटकबाट पैसा उठाउने र कम आय भएकालाई छुट दिने कुरा गर्छिन्, अरू अवरोधको होइन।',
            },
            b: {
              en: 'Trap: Holger is also against free entry, so quick readers stop here — but he worries about crowds and lower appreciation, not why people stay away.',
              ne: 'जाल: Holger पनि निःशुल्कको विपक्षमा छन्, तर उनको चिन्ता भीड र कदर घट्ने कुरामा छ — मान्छे किन आउँदैनन् भन्नेमा होइन।',
            },
            c: {
              en: 'Trap: Tarik believes ticket prices DO block spontaneous short visits.',
              ne: 'जाल: Tarik त महँगो टिकटले नै छोटो समयको भ्रमण रोक्छ भन्ने पक्षमा छन्।',
            },
            d: {
              en: 'Correct: Ingrid calls it an illusion (“Irrtum”) that price alone keeps people out, pointing to opening hours and stiff wall texts instead.',
              ne: 'सही: Ingrid ले टिकट मूल्य मात्र कारण हो भन्नु भ्रम (“Irrtum”) हो भन्छिन् र खुल्ने समय तथा सरल भाषा सुधार्न जोड दिन्छिन्।',
            },
          },
          evidence: 'Es ist ein Irrtum zu glauben, dass allein das Eintrittsgeld neue Besuchergruppen fernhält.',
          decodeNote: {
            en: 'In B2 Part 4, never stop at “for” vs. “against” — several readers share the same side for completely different reasons.',
            ne: 'B2 भाग ४ मा “पक्ष” वा “विपक्ष” हेरेर मात्र नछान्नुहोस् — एउटै पक्षका पाठकका तर्क पूरै फरक हुन्छन्।',
          },
        },
        {
          num: 2,
          format: 'match',
          prompt: 'Wer befürwortet statt eines generell freien Eintritts lieber Ermäßigungen für bestimmte Gruppen?',
          options: [
            { key: 'a', text: 'Klara' },
            { key: 'b', text: 'Holger' },
            { key: 'c', text: 'Tarik' },
            { key: 'd', text: 'Ingrid' },
          ],
          answer: 'a',
          trapTag: {
            de: 'Teiltreffer-Falle (Ausstellung vs. Gruppe)',
            en: 'Partial-compromise trap (exhibition vs. group)',
            ne: 'आंशिक मिल्दोजुल्दो विकल्पको जाल',
          },
          whyOptions: {
            a: {
              en: 'Correct: Klara rejects free entry for everyone and recommends “gezielte Entlastungen” for trainees, students, and lower-income families.',
              ne: 'सही: Klara सबैलाई निःशुल्क होइन, बरु विद्यार्थी, प्रशिक्षार्थी र कम आय भएका परिवारलाई लक्षित छुट (“gezielte Entlastungen”) दिनुपर्छ भन्छिन्।',
            },
            b: {
              en: 'Trap: Holger opposes free entry flatly and suggests no group discounts.',
              ne: 'जाल: Holger ले सिधै विरोध गर्छन्, कुनै समूहलाई छुट दिने प्रस्ताव राख्दैनन्।',
            },
            c: {
              en: 'Trap: Tarik also proposes a middle ground, but splits by EXHIBITION type (permanent free, special paid), NOT by visitor group!',
              ne: 'जाल: Tarik ले पनि बीचको बाटो त सुझाउँछन्, तर दर्शक समूहअनुसार होइन — स्थायी र विशेष प्रदर्शनीअनुसार।',
            },
            d: {
              en: 'Trap: Ingrid wants later opening hours and clearer labels, not targeted ticket discounts.',
              ne: 'जाल: Ingrid खुल्ने समय र सरल भाषाको कुरा गर्छिन्, समूहगत छुटको होइन।',
            },
          },
          evidence: 'Sinnvoller wären gezielte Entlastungen für Auszubildende, Studierende und Familien mit kleinem Einkommen.',
          decodeNote: {
            en: 'Spot how both a and c offer compromises: Klara differentiates by WHO visits (“bestimmte Gruppen”), while Tarik differentiates by WHAT they see.',
            ne: 'a र c दुवैले बीचको बाटो सुझाए पनि Klara ले “कुन समूह” र Tarik ले “कुन प्रदर्शनी” अनुसार छुट्याएका छन्।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Tag the core reason', ne: '१. मुख्य कारण टिप्नुहोस्' },
          en: 'Write a 2-word margin tag on each card (e.g., a: targeted discounts, b: crowds, c: London drop-in, d: hours/language).',
          ne: 'हरेक कार्डछेउ २ शब्दको संकेत लेख्नुहोस् (a: लक्षित छुट, b: भीड, c: छोटो भ्रमण, d: समय/भाषा)।',
        },
        {
          label: { en: '2. Split look-alike halves', ne: '२. उस्तै बीचका बाटा छुट्याउनुहोस्' },
          en: 'When two cards both suggest a compromise, check the exact condition (WHO gets free entry vs. WHICH room is free).',
          ne: 'दुई जनाले बीचको बाटो सुझाएमा ठीक सर्त जाँच्नुहोस् (कसलाई छुट बनाम कुन भाग निःशुल्क)।',
        },
        {
          label: { en: '3. Verify synonyms', ne: '३. समानार्थी मिलाउनुहोस्' },
          en: 'B2 replaces “Ermäßigungen” with “gezielte Entlastungen” and “bezweifelt” with “Es ist ein Irrtum”.',
          ne: 'B2 मा “Ermäßigungen” को ठाउँमा “gezielte Entlastungen” र “bezweifelt” को ठाउँमा “Es ist ein Irrtum” आउँछ।',
        },
      ],
    },

    // =========================================================================
    // LESEN TEIL 5 · Regeln & Überschriften (Rules paragraphs → headings a–e)
    // =========================================================================
    {
      teil: 5,
      title: 'Regeln & Überschriften',
      suggestedMin: 8,
      directionsDe:
        'Sie lesen Auszüge aus einer Betriebsvereinbarung zum mobilen Arbeiten. Ordnen Sie jedem Abschnitt (§ 1 und § 2) die passende Überschrift (a–e) zu. Drei Überschriften bleiben übrig.',
      document: {
        docType: 'rules',
        header: 'Betriebsvereinbarung: Mobiles Arbeiten (Auszug)',
        subhead: 'Verbindliche Richtlinie für alle Beschäftigten der Nordlicht Media GmbH',
        paragraphs: [
          {
            de: '§ 1 · Während des mobilen Arbeitens gilt die reguläre Kernarbeitszeit zwischen 9:30 Uhr und 15:00 Uhr. In diesem Zeitraum müssen Mitarbeitende telefonisch sowie über den internen Messenger verlässlich erreichbar sein. Beginn, Pausen und Ende der Tätigkeit sind taggleich im digitalen Zeiterfassungssystem einzutragen; angeordnete Überstunden bedürfen weiterhin der vorherigen Genehmigung durch die Teamleitung.',
            marks: [
              ['reguläre Kernarbeitszeit zwischen 9:30 Uhr und 15:00 Uhr', 'answer'],
              ['verlässlich erreichbar sein', 'answer'],
              ['digitalen Zeiterfassungssystem', 'clue'],
              ['vorherigen Genehmigung durch die Teamleitung', 'trap'],
            ],
          },
          {
            de: '§ 2 · Für das Arbeiten außerhalb des Büros dürfen ausschließlich die vom Unternehmen bereitgestellten Notebooks genutzt werden. Das Speichern von Kundendaten auf privaten USB-Sticks oder das Arbeiten in ungesicherten öffentlichen WLAN-Netzen ohne aktive VPN-Verbindung ist streng untersagt. Bei Verlust oder Diebstahl eines Dienstgeräts ist unverzüglich die IT-Abteilung zu informieren.',
            marks: [
              ['ausschließlich die vom Unternehmen bereitgestellten Notebooks', 'answer'],
              ['Speichern von Kundendaten auf privaten USB-Sticks', 'trap'],
              ['ohne aktive VPN-Verbindung ist streng untersagt', 'answer'],
              ['unverzüglich die IT-Abteilung zu informieren', 'clue'],
            ],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'match',
          prompt: 'Welche Überschrift passt zu Abschnitt § 1?',
          options: [
            { key: 'a', text: 'Erstattung von Strom- und Internetkosten' },
            { key: 'b', text: 'Umgang mit sensiblen Daten und Dienstgeräten' },
            { key: 'c', text: 'Vorgaben zu Arbeitszeit und Erreichbarkeit' },
            { key: 'd', text: 'Antrag auf Urlaub und bezahlte Freistellung' },
            { key: 'e', text: 'Technische Einrichtung privater Computer' },
          ],
          answer: 'c',
          trapTag: {
            de: 'Teiltreffer-Falle (Genehmigung)',
            en: 'Single-word approval trap',
            ne: 'एउटा शब्दमा झुक्किने जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: Utility reimbursement is never mentioned anywhere in § 1.',
              ne: 'जाल: बिजुली र इन्टरनेट खर्च फिर्ताको कुरा § 1 मा कतै छैन।',
            },
            b: {
              en: 'Trap: Sensitive client data and company laptops belong to § 2, not § 1.',
              ne: 'जाल: ग्राहकको डाटा र अफिसको ल्यापटपको नियम § 2 मा छ, § 1 मा होइन।',
            },
            c: {
              en: 'Correct: Covers the whole paragraph — core hours (9:30–15:00), reachability on phone/chat, time tracking, and overtime rules.',
              ne: 'सही: पूरै अनुच्छेद समेट्छ — मुख्य कामको समय (९:३०–१५:००), सम्पर्कमा रहने नियम, समय दर्ता र ओभरटाइम।',
            },
            d: {
              en: 'Trap: § 1 mentions “Genehmigung durch die Teamleitung”, tempting readers who link approval to vacation — here it applies strictly to overtime.',
              ne: 'जाल: “Genehmigung durch die Teamleitung” देखेर बिदाको निवेदन जस्तो लाग्न सक्छ, तर त्यो ओभरटाइमका लागि मात्र हो।',
            },
            e: {
              en: 'Trap: Nothing about setting up private computers appears in § 1.',
              ne: 'जाल: निजी कम्प्युटर मिलाउने कुरा § 1 मा छैन।',
            },
          },
          evidence: 'Während des mobilen Arbeitens gilt die reguläre Kernarbeitszeit zwischen 9:30 Uhr und 15:00 Uhr. In diesem Zeitraum müssen Mitarbeitende telefonisch sowie über den internen Messenger verlässlich erreichbar sein.',
          decodeNote: {
            en: 'In Lesen Part 5, the right heading covers the ENTIRE rule paragraph, whereas trap headings latch onto one side detail or distort it.',
            ne: 'Lesen भाग ५ मा सही शीर्षकले पूरै अनुच्छेदको मुख्य नियम समेट्छ; जाल शीर्षक एउटा सानो शब्दमा मात्र अड्किन्छ।',
          },
        },
        {
          num: 2,
          format: 'match',
          prompt: 'Welche Überschrift passt zu Abschnitt § 2?',
          options: [
            { key: 'a', text: 'Erstattung von Strom- und Internetkosten' },
            { key: 'b', text: 'Umgang mit sensiblen Daten und Dienstgeräten' },
            { key: 'c', text: 'Vorgaben zu Arbeitszeit und Erreichbarkeit' },
            { key: 'd', text: 'Antrag auf Urlaub und bezahlte Freistellung' },
            { key: 'e', text: 'Technische Einrichtung privater Computer' },
          ],
          answer: 'b',
          trapTag: {
            de: 'Verneinungs- & 1:1-Wort-Falle',
            en: 'Prohibition-flip trap',
            ne: 'निषेधलाई उल्टो बुझ्ने जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: No costs or bills are discussed in § 2.',
              ne: 'जाल: § 2 मा खर्च वा बिलबारे कुनै कुरा छैन।',
            },
            b: {
              en: 'Correct: Summarizes company notebooks (“Dienstgeräte”), client data (“Kundendaten”), VPN rules, and loss reporting.',
              ne: 'सही: अफिसको ल्यापटप (“Dienstgeräte”), ग्राहकको डाटा, VPN सुरक्षा र हराएमा IT लाई खबर गर्ने सबै बुँदा समेट्छ।',
            },
            c: {
              en: 'Trap: Working hours and availability belong to § 1.',
              ne: 'जाल: कामको समय र सम्पर्कको नियम § 1 को हो।',
            },
            d: {
              en: 'Trap: Leave and time off are completely absent.',
              ne: 'जाल: बिदाको कुरा कतै छैन।',
            },
            e: {
              en: 'Trap: § 2 mentions “private USB-Sticks” and “IT-Abteilung”, but FORBIDS private hardware (“ausschließlich … bereitgestellten Notebooks”).',
              ne: 'जाल: “private USB-Sticks” र “IT-Abteilung” शब्द आए पनि निजी उपकरण प्रयोग गर्न कडा निषेध गरिएको छ, सेटअप सिकाइएको होइन।',
            },
          },
          evidence: 'Für das Arbeiten außerhalb des Büros dürfen ausschließlich die vom Unternehmen bereitgestellten Notebooks genutzt werden.',
          decodeNote: {
            en: 'Spot legal-German negation traps: “ausschließlich” (exclusively) and “streng untersagt” (strictly forbidden) kill heading e immediately.',
            ne: 'औपचारिक नियमका शब्द “ausschließlich” (मात्र) र “streng untersagt” (कडा निषेध) ले शीर्षक e तुरुन्तै काट्छन्।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Do Part 5 first or last', ne: '१. छिटो अंक बटुल्नुहोस्' },
          en: 'Part 5 takes only 6–8 minutes and uses short legal blocks — great either as a warm-up or a calm closer before transferring answers.',
          ne: 'भाग ५ जम्मा ६–८ मिनेटको हुन्छ — यसलाई सुरुमा तातो हुन वा अन्त्यमा सहजै अंक बटुल्न प्रयोग गर्नुहोस्।',
        },
        {
          label: { en: '2. Demand full coverage', ne: '२. पूरै अनुच्छेद मिल्नुपर्छ' },
          en: 'Test whether your heading fits BOTH the first and last sentence of the §-paragraph, not just one shiny noun.',
          ne: 'छानेको शीर्षक अनुच्छेदको पहिलो र अन्तिम दुवै वाक्यसँग मिल्छ कि मिल्दैन जाँच्नुहोस्।',
        },
        {
          label: { en: '3. Watch rule verbs', ne: '३. निषेध क्रिया हेर्नुहोस्' },
          en: 'Always check “ausschließlich”, “untersagt”, and “bedürfen” — distractor headings often turn a ban into a how-to guide.',
          ne: '“ausschließlich”, “untersagt”, “bedürfen” जाँच्नुहोस् — गलत शीर्षकले निषेधलाई निर्देशन जस्तो बनाएर झुक्याउँछ।',
        },
      ],
    },
  ],

  schreiben: [
    // =========================================================================
    // SCHREIBEN TEIL 1 · Forumsbeitrag (Erörterung) · ~150w · 60 Punkte
    // =========================================================================
    {
      teil: 1,
      title: 'Forumsbeitrag (Erörterung)',
      taskType: 'free',
      suggestedMin: 50,
      targetWords: 150,
      minWordsKillSwitch: 75,
      pointsLabel: '60 Punkte',
      register: 'neutral',
      directionsDe:
        'Sie schreiben einen Forumsbeitrag zum Thema „Gebrauchte Kleidung (Secondhand) statt neuer Mode“. Berücksichtigen Sie dabei alle vier Inhaltspunkte und achten Sie auf einen klaren Aufbau mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
      bullets: [
        {
          de: 'Äußern Sie Ihre Meinung zum Kauf gebrauchter Kleidung.',
          en: 'State your own opinion on buying second-hand clothes.',
          ne: 'सेकेन्डह्यान्ड लुगा किन्नेबारे आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
        },
        {
          de: 'Nennen Sie Gründe, warum neue Billigmode so weit verbreitet ist.',
          en: 'Give reasons why cheap new fast fashion is so widespread.',
          ne: 'सस्तो नयाँ फेसन (फास्ट फेसन) किन यति धेरै फैलिएको छ कारण दिनुहोस्।',
        },
        {
          de: 'Nennen Sie weitere Möglichkeiten, beim Kleidungskauf umweltbewusster zu handeln.',
          en: 'Name other ways to shop for clothes more sustainably.',
          ne: 'लुगा किन्दा वातावरणमैत्री बन्ने अरू उपायहरू उल्लेख गर्नुहोस्।',
        },
        {
          de: 'Nennen Sie Vorteile dieser anderen Möglichkeiten.',
          en: 'Explain the advantages of those other options.',
          ne: 'ती अरू उपायका फाइदाहरू स्पष्ट पार्नुहोस्।',
        },
      ],
      rubric: [
        {
          criterion: 'Inhalt (Task Fulfillment)',
          en: 'All 4 bullets developed clearly with concrete arguments. Missing the topic or writing under 75 words (<50%) triggers 0 points.',
          ne: 'चारै बुँदा ठोस तर्कसहित समेटिनुपर्छ। विषय बाहिर गए वा ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
        },
        {
          criterion: 'Kommunikative Gestaltung',
          en: 'Logical paragraph flow (opening → reasons → alternatives → conclusion) with B2 connectors like “einerseits … andererseits”, “darüber hinaus”, “abschließend”.',
          ne: 'अनुच्छेदको स्पष्ट क्रम र “einerseits … andererseits”, “darüber hinaus”, “abschließend” जस्ता B2 संयोजकको प्रयोग।',
        },
        {
          criterion: 'Korrektheit',
          en: 'Clean subordinate clauses (“weil”, “obwohl”, “indem”), accurate verb-final order, passive or “um … zu”, and reliable case endings.',
          ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, “um … zu” वा प्यासिभ र शुद्ध कारक (Kasus) प्रयोग।',
        },
        {
          criterion: 'Wortschatz',
          en: 'Varied B2 topic terms (“Ressourcen schonen”, “Langlebigkeit”, “Tauschbörsen”) instead of repeating “gut / billig / kaufen”.',
          ne: '“gut / billig / kaufen” नदोहोर्‍याई “Ressourcen schonen”, “Langlebigkeit” जस्ता विविध B2 शब्द।',
        },
      ],
      model100: {
        score: '100 / 100',
        text: `In der aktuellen Debatte über nachhaltigen Konsum halte ich den Kauf gebrauchter Kleidung für eine ausgesprochen sinnvolle Entwicklung. Da die Textilproduktion enorme Mengen Wasser und Energie verbraucht, leistet jedes weitergetragene Kleidungsstück einen spürbaren Beitrag zum Umweltschutz.

Dass neue Billigmode dennoch überall dominiert, hat vor allem zwei Ursachen. Einerseits locken extrem niedrige Preise viele Menschen mit kleinem Budget an; andererseits wecken soziale Medien ständig den Wunsch nach immer neuen Trends, sodass Kleidung oft nach wenigen Monaten entsorgt wird.

Neben Secondhandläden gibt es jedoch weitere nachhaltige Alternativen. Man kann beispielsweise kaputte Hosen oder Jacken reparieren lassen, lokale Kleidertauschbörsen besuchen oder gezielt in wenige, hochwertig verarbeitete Stücke investieren.

Der größte Vorteil dieser Wege liegt darin, dass sie die Lebensdauer der Kleidung deutlich verlängern und gleichzeitig langfristig Geld sparen. Zudem stärkt man durch Reparaturen das örtliche Handwerk, während man beim Kleidertausch ohne Neukauf frische Abwechslung im Schrank gewinnt. Zusammenfassend lohnt es sich, den eigenen Konsum bewusster zu steuern.`,
        marks: [
          ['halte ich den Kauf gebrauchter Kleidung für eine ausgesprochen sinnvolle Entwicklung', 'answer'],
          ['Da die Textilproduktion enorme Mengen Wasser und Energie verbraucht', 'clue'],
          ['Einerseits locken extrem niedrige Preise', 'clue'],
          ['andererseits wecken soziale Medien ständig den Wunsch nach immer neuen Trends', 'answer'],
          ['Neben Secondhandläden gibt es jedoch weitere nachhaltige Alternativen', 'clue'],
          ['reparieren lassen, lokale Kleidertauschbörsen besuchen oder gezielt in wenige, hochwertig verarbeitete Stücke investieren', 'answer'],
          ['Der größte Vorteil dieser Wege liegt darin, dass sie die Lebensdauer der Kleidung deutlich verlängern', 'answer'],
          ['Zusammenfassend lohnt es sich', 'clue'],
        ],
        why: {
          en: '154 words, all 4 bullets get their own dedicated paragraph, smooth B2 connectors (“Da …”, “Einerseits … andererseits”, “Neben … jedoch”, “Zusammenfassend”), precise B2 phrasing, and zero filler.',
          ne: '१५४ शब्द, चारै बुँदाका लागि अलग-अलग सन्तुलित अनुच्छेद, सफा B2 संयोजक (“Einerseits … andererseits”, “Zusammenfassend”) र उच्च स्तरको शब्दावली छ।',
        },
      },
      model65: {
        score: '65 / 100',
        text: `Ich finde gebrauchte Kleidung sehr gut für die Umwelt. Ich kaufe manchmal auch alte Jacken, weil sie billig sind und gut aussehen.

Heute kaufen viele Leute neue billige Kleidung, weil sie nicht viel Geld haben. Außerdem gibt es in der Stadt sehr viele Geschäfte mit billiger Mode und Werbung im Internet. Deshalb kaufen alle immer neue Sachen.

Man kann auch andere Sachen machen. Zum Beispiel kann man weniger Kleidung kaufen oder Sachen tauschen. Das ist auch gut für die Natur und man spart Geld. Ich denke, jeder Mensch sollte mehr auf die Umwelt achten.`,
        marks: [
          ['Ich finde gebrauchte Kleidung sehr gut', 'trap'],
          ['weil sie billig sind und gut aussehen', 'trap'],
          ['neue billige Kleidung', 'trap'],
          ['mit billiger Mode', 'trap'],
          ['Man kann auch andere Sachen machen', 'trap'],
          ['Das ist auch gut für die Natur', 'clue'],
        ],
        why: {
          en: 'Only 94 words (well under the 150-word B2 target!), repeats “gut / billig / Sachen” constantly, barely develops bullets 3 & 4 (two vague lines), and stays at A2/B1 syntax instead of B2 argumentation.',
          ne: 'जम्मा ९४ शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम!), “gut / billig / Sachen” बारम्बार दोहोरिएको छ, बुँदा ३ र ४ सतही छन्, र वाक्य बनावट B1 तहभन्दा माथि उठेको छैन।',
        },
      },
      protocol: [
        {
          label: { en: '1. Map 4 paragraphs first', ne: '१. पहिला ४ अनुच्छेद बाँड्नुहोस्' },
          en: 'Spend 5 minutes planning 1 paragraph per bullet (~40 words each) = ~160 words automatically, with zero skipped points.',
          ne: 'पहिलो ५ मिनेटमा हरेक बुँदालाई १ अनुच्छेद (~४० शब्द) तोक्नुहोस् — यसले आफैँ ~१६० शब्द पुर्‍याउँछ र कुनै बुँदा छुट्दैन।',
        },
        {
          label: { en: '2. Upgrade 4 connectors', ne: '२. ४ वटा B2 संयोजक राख्नुहोस्' },
          en: 'Build in “Einerseits … andererseits”, “Darüber hinaus”, “Der Vorteil liegt darin, dass …”, and “Zusammenfassend” for instant B2 flow.',
          ne: '“Einerseits … andererseits”, “Darüber hinaus”, “Der Vorteil liegt darin, dass …” र “Zusammenfassend” प्रयोग गरेर B2 स्तरको बहाव बनाउनुहोस्।',
        },
        {
          label: { en: '3. Audit verbs & count', ne: '३. क्रिया र शब्दसंख्या जाँच्नुहोस्' },
          en: 'Reserve 5 minutes to check word count (aim 155–180), verb-final order after “weil/dass/obwohl”, and noun capitalization.',
          ne: 'अन्तिम ५ मिनेटमा शब्द संख्या (१५५–१८०), “weil/dass/obwohl” पछि क्रिया अन्त्यमा छ कि छैन र नामको ठूलो अक्षर जाँच्नुहोस्।',
        },
      ],
    },

    // =========================================================================
    // SCHREIBEN TEIL 2 · Formelle Mitteilung (SCRAMBLED CARDS · ~100w · 40 Pts)
    // =========================================================================
    {
      teil: 2,
      title: 'Formelle Mitteilung',
      taskType: 'scrambled-cards',
      suggestedMin: 25,
      targetWords: 100,
      minWordsKillSwitch: 50,
      pointsLabel: '40 Punkte',
      register: 'Sie',
      directionsDe:
        'Sie machen ein Praktikum in einer Hamburger Agentur und sollen bis Freitagmittag den monatlichen Kundenbericht fertigstellen. Leider fehlen Ihnen noch wichtige Zahlen aus der Zweigstelle in Stuttgart. Schreiben Sie eine formelle E-Mail an Ihre Vorgesetzte, Frau Hartmann. Achtung: Die vier Notizkarten stehen bewusst in ungeordneter Reihenfolge – bringen Sie sie beim Schreiben in eine logische Abfolge! (ca. 100 Wörter)',
      bullets: [
        {
          de: 'Bitten Sie höflich um Verständnis für die Verzögerung.',
          en: 'Politely ask for understanding for the delay. (Card out of order — belongs at the END!)',
          ne: 'ढिलाइका लागि शिष्टतापूर्वक समझदारी माग्नुहोस्। (क्रम नमिलेको कार्ड — इमेलको अन्त्यमा राख्नुहोस्!)',
        },
        {
          de: 'Machen Sie einen konkreten Vorschlag für das weitere Vorgehen.',
          en: 'Make a concrete proposal for next steps. (Belongs 3rd, right after the reason!)',
          ne: 'अगाडि के गर्ने ठोस समाधान प्रस्ताव गर्नुहोस्। (कारण बताएपछि तेस्रोमा राख्नुहोस्!)',
        },
        {
          de: 'Nennen Sie den Anlass Ihrer Nachricht (Abgabetermin am Freitag).',
          en: 'State the reason you are writing (Friday deadline). (Belongs 1st right after the greeting!)',
          ne: 'इमेल लेख्नुको मुख्य विषय (शुक्रबारको अन्तिम म्याद) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
        },
        {
          de: 'Erklären Sie den Grund, warum der Bericht noch nicht vollständig ist.',
          en: 'Explain why the report is still incomplete. (Belongs 2nd, right after the occasion!)',
          ne: 'रिपोर्ट किन पूरा हुन सकेन कारण स्पष्ट पार्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
        },
      ],
      rubric: [
        {
          criterion: 'Inhalt (Task Fulfillment)',
          en: 'All 4 scrambled note cards addressed concretely (occasion, cause, specific solution, apology). Under 50 words = 0 points.',
          ne: 'चारै छरिएका कार्ड (विषय, कारण, ठोस समाधान, माफी/समझदारी) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
        },
        {
          criterion: 'Kommunikative Gestaltung',
          en: 'Reordered into a logical German workplace arc (Betreff → Anrede → Anlass → Grund → Lösung → Verständnis → Grußformel) with diplomatic Konjunktiv II.',
          ne: 'छरिएका कार्डलाई तर्कसंगत अफिस इमेल क्रममा मिलाउने (Betreff → विषय → कारण → समाधान → समझदारी → बिदाइ) र शिष्ट Konjunktiv II।',
        },
        {
          criterion: 'Korrektheit',
          en: 'Consistent formal “Sie / Ihnen / Ihr”, accurate punctuation after the greeting (comma + lowercase next word!), and clean tense control.',
          ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
        },
        {
          criterion: 'Wortschatz',
          en: 'Professional workplace phrasing (“Abgabetermin”, “vollständig einreichen”, “vorab zusenden”, “um Ihr Verständnis bitten”).',
          ne: 'अफिसियल शब्दावली (“Abgabetermin”, “vollständig einreichen”, “vorab zusenden”, “um Verständnis bitten”)।',
        },
      ],
      model100: {
        score: '100 / 100',
        text: `Betreff: Monatsbericht – voraussichtliche Verzögerung beim Abgabetermin

Sehr geehrte Frau Hartmann,

ich wende mich heute wegen des monatlichen Kundenberichts an Sie, den ich planmäßig bis Freitagmittag abgeben sollte. Leider wird es mir nicht möglich sein, die vollständige Fassung rechtzeitig einzureichen.

Der Grund dafür ist, dass die aktuellen Umsatzzahlen der Stuttgarter Zweigstelle trotz zweimaliger Nachfrage noch nicht vorliegen. Laut telefonischer Auskunft von heute Morgen erhalten wir die Übersicht erst am Freitagnachmittag.

Ich würde Ihnen daher vorschlagen, dass ich Ihnen bereits morgen einen Zwischenstand mit allen übrigen Daten zusende und die fertige Version bis Montag um 10:00 Uhr nachreiche.

Für die entstandene Verzögerung möchte ich mich entschuldigen und herzlich um Ihr Verständnis bitten.

Mit freundlichen Grüßen
Niraj Adhikari`,
        marks: [
          ['Betreff: Monatsbericht – voraussichtliche Verzögerung beim Abgabetermin', 'clue'],
          ['ich wende mich heute wegen des monatlichen Kundenberichts an Sie', 'answer'],
          ['Der Grund dafür ist, dass die aktuellen Umsatzzahlen der Stuttgarter Zweigstelle trotz zweimaliger Nachfrage noch nicht vorliegen', 'answer'],
          ['Ich würde Ihnen daher vorschlagen, dass ich Ihnen bereits morgen einen Zwischenstand', 'answer'],
          ['und die fertige Version bis Montag um 10:00 Uhr nachreiche', 'clue'],
          ['herzlich um Ihr Verständnis bitten', 'answer'],
        ],
        why: {
          en: '116 words. Reorders the 4 scrambled cards cleanly (Card 3 → Card 4 → Card 2 → Card 1), opens with a sharp Betreff, uses diplomatic Konjunktiv II (“würde Ihnen daher vorschlagen”), and gives an exact fallback time (Monday 10:00).',
          ne: '११६ शब्द। छरिएका ४ कार्डलाई सही अफिस क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff छ, शिष्ट Konjunktiv II र ठोस समयसीमा (सोमबार १० बजे) दिइएको छ।',
        },
      },
      model65: {
        score: '65 / 100',
        text: `Hallo Frau Hartmann,

bitte haben Sie Verständnis für die Verspätung. Ich kann den Bericht später schicken, vielleicht nächste Woche. Ich schreibe Ihnen wegen Freitag. Das ist aber nicht meine Schuld, weil die Kollegen in Stuttgart die Zahlen noch nicht geschickt haben. Wenn die Zahlen kommen, mache ich den Bericht fertig.

Viele Grüße
Niraj`,
        marks: [
          ['Hallo Frau Hartmann', 'trap'],
          ['bitte haben Sie Verständnis für die Verspätung', 'trap'],
          ['vielleicht nächste Woche', 'trap'],
          ['Ich schreibe Ihnen wegen Freitag', 'clue'],
          ['Das ist aber nicht meine Schuld', 'trap'],
          ['Viele Grüße', 'trap'],
        ],
        why: {
          en: 'Only 53 words (dangerously close to the 50-word kill-switch!). Copies the scrambled card order blindly (apology before stating what is late), uses casual “Hallo / Viele Grüße” for a boss, sounds defensive (“nicht meine Schuld”), and gives a vague solution (“vielleicht nächste Woche”).',
          ne: 'जम्मा ५३ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक!)। छरिएकै क्रममा लेख्दा के ढिलो भयो नबताउँदै माफी मागिएको छ, हाकिमलाई “Hallo / Viele Grüße” चलाइएको छ, र “vielleicht nächste Woche” जस्तो अस्पष्ट समाधान छ।',
        },
      },
      protocol: [
        {
          label: { en: '1. Number the 4 cards', ne: '१. ४ कार्डमा क्रम लेख्नुहोस्' },
          en: 'B2 Teil 2 cards are ALWAYS scrambled! Pencil 1–2–3–4 on them (Occasion → Reason → Concrete fix → Apology) before writing a single word.',
          ne: 'B2 भाग २ का कार्ड सधैँ छरिएका हुन्छन्! लेख्नुअघि तिनमा १–२–३–४ क्रम (विषय → कारण → समाधान → माफी) तोक्नुहोस्।',
        },
        {
          label: { en: '2. Soften with Konjunktiv II', ne: '२. Konjunktiv II ले शिष्ट बनाउनुहोस्' },
          en: 'Use “Betreff”, “Sehr geehrte(r) …”, “Ich würde Ihnen vorschlagen …”, and “Mit freundlichen Grüßen” — never blame colleagues bluntly.',
          ne: '“Betreff”, “Sehr geehrte(r) …”, “Ich würde Ihnen vorschlagen …” र “Mit freundlichen Grüßen” प्रयोग गर्नुहोस् — दोष नथुपार्नुहोस्।',
        },
        {
          label: { en: '3. Give a concrete time', ne: '३. ठोस समय दिनुहोस्' },
          en: 'Replace vague lines like “später” with a concrete plan (draft tomorrow + final file Monday 10:00) and hit ~105–120 words.',
          ne: '“später” जस्तो अस्पष्ट शब्दको सट्टा ठोस योजना (भोलि मस्यौदा + सोमबार १० बजे पूरा फाइल) लेखेर ~१०५–१२० शब्द पुर्‍याउनुहोस्।',
        },
      ],
    },
  ],

  sprechen: [
    // =========================================================================
    // SPRECHEN TEIL 1 · Vortrag halten (~4 min · prepMin: 15)
    // =========================================================================
    {
      teil: 1,
      title: 'Vortrag halten',
      cardType: 'prompt',
      prepMin: 15,
      speakMin: 4,
      modeLabel: {
        en: 'Pair exam · ~4-min talk + Q&A',
        ne: 'जोडी परीक्षा · ~४ मिनेट प्रस्तुति + प्रश्नोत्तर',
      },
      directionsDe:
        'Halten Sie einen kurzen, klar gegliederten Vortrag (ca. 4 Minuten) über das gewählte Thema. Gehen Sie auf alle vier Punkte ein und beantworten Sie anschließend Rückfragen Ihres Gesprächspartners sowie der Prüfenden. Sie haben 15 Minuten Vorbereitungszeit für Teil 1 und Teil 2 zusammen.',
      promptTitle: 'Thema: Sich im Berufsalltag fit halten',
      cards: [
        {
          head: '1. Einstieg & Überblick',
          prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, sich neben Beruf oder Studium fit zu halten.',
          cue: 'Fitnessstudio · Sportverein · Radfahren · Online-Kurse',
        },
        {
          head: '2. Eine Möglichkeit genauer',
          prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Ablauf, Kosten, Flexibilität).',
          cue: 'Fokus: z. B. Mitgliedschaft im Sportverein',
        },
        {
          head: '3. Vor- und Nachteile',
          prompt: 'Wägen Sie die wichtigsten Vor- und Nachteile dieser Möglichkeit gegeneinander ab.',
          cue: 'Einerseits (Motivation, Preis) … andererseits (feste Zeiten)',
        },
        {
          head: '4. Fazit & Einladung',
          prompt: 'Ziehen Sie ein kurzes persönliches Fazit und laden Sie zu Rückfragen ein.',
          cue: 'Abschließend … Haben Sie noch Fragen?',
        },
      ],
      partnerCues: [
        {
          speaker: 'Partnerin (Lina)',
          gender: 'female',
          de: 'Danke für deinen interessanten Vortrag! Wie motivierst du dich eigentlich im Winter, wenn es abends schon dunkel und kalt ist?',
          en: 'Thanks for your interesting talk! How do you actually motivate yourself in winter when it’s already dark and cold in the evening?',
          ne: 'तपाईंको रोचक प्रस्तुतिको लागि धन्यवाद! जाडोमा बेलुका अँध्यारो र चिसो हुँदा आफूलाई कसरी मोटिभेट गर्नुहुन्छ?',
        },
        {
          speaker: 'Prüfer (Herr Krause)',
          gender: 'male',
          de: 'Sollten Arbeitgeber Ihrer Meinung nach Sportangebote oder Vereinsbeiträge für ihre Mitarbeitenden finanziell unterstützen?',
          en: 'In your opinion, should employers financially support sports programs or club memberships for their staff?',
          ne: 'तपाईंको विचारमा रोजगारदाताले कर्मचारीको खेलकुद वा क्लब शुल्कमा आर्थिक सहयोग गर्नुपर्छ?',
        },
      ],
      modelTurns: [
        {
          speaker: 'Kandidatin (Rina)',
          gender: 'female',
          de: 'In meinem Vortrag möchte ich heute das Thema „Sich im Berufsalltag fit halten“ beleuchten. Da viele von uns acht Stunden am Schreibtisch sitzen, ist regelmäßige Bewegung wichtiger denn je. Dafür gibt es zahlreiche Wege: Man kann ein Fitnessstudio besuchen, mit dem Fahrrad pendeln, abends Online-Workouts machen oder einem lokalen Sportverein beitreten.',
          marks: [
            ['In meinem Vortrag möchte ich heute das Thema', 'clue'],
            ['Fitnessstudio besuchen, mit dem Fahrrad pendeln, abends Online-Workouts machen oder einem lokalen Sportverein beitreten', 'answer'],
          ],
        },
        {
          speaker: 'Kandidatin (Rina)',
          gender: 'female',
          de: 'Besonders genauer vorstellen möchte ich den klassischen Sportverein, der in Deutschland eine große Tradition hat. Gegen einen vergleichsweise günstigen Jahresbeitrag trifft man sich ein- bis zweimal pro Woche mit einer festen Gruppe und einer ausgebildeten Trainerin – zum Beispiel zum Badminton oder Volleyball.',
          marks: [
            ['Besonders genauer vorstellen möchte ich', 'clue'],
            ['günstigen Jahresbeitrag trifft man sich ein- bis zweimal pro Woche mit einer festen Gruppe', 'answer'],
          ],
        },
        {
          speaker: 'Kandidatin (Rina)',
          gender: 'female',
          de: 'Kommen wir zu den Vor- und Nachteilen dieser Möglichkeit. Ein großer Vorteil ist die soziale Verbindlichkeit: Weil das Team auf einen wartet, sagt man nach einem anstrengenden Arbeitstag seltener ab. Außerdem lernt man schnell neue Leute kennen. Auf der anderen Seite ist man an feste Trainingszeiten gebunden, was bei Schichtarbeit oder vielen Überstunden schnell problematisch werden kann.',
          marks: [
            ['Kommen wir zu den Vor- und Nachteilen', 'clue'],
            ['Ein großer Vorteil ist die soziale Verbindlichkeit', 'answer'],
            ['Auf der anderen Seite ist man an feste Trainingszeiten gebunden', 'answer'],
          ],
        },
        {
          speaker: 'Kandidatin (Rina)',
          gender: 'female',
          de: 'Zusammenfassend lässt sich sagen, dass der Sportverein ideal für Menschen mit geregelten Arbeitszeiten ist, während sehr flexible Berufe eher vom Fitnessstudio profitieren. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
          marks: [
            ['Zusammenfassend lässt sich sagen', 'clue'],
            ['ich freue mich jetzt auf Ihre Fragen', 'answer'],
          ],
        },
        {
          speaker: 'Partnerin (Lina)',
          gender: 'female',
          de: 'Wie motivierst du dich im Winter, wenn es abends schon dunkel und kalt ist?',
          marks: [
            ['Wie motivierst du dich im Winter', 'clue'],
          ],
        },
        {
          speaker: 'Kandidatin (Rina)',
          gender: 'female',
          de: 'Gute Frage! Genau dann hilft mir die feste Verabredung im Verein am meisten. Und ich packe meine Sporttasche morgens schon mit ins Büro, damit ich nach der Arbeit direkt zur Halle fahre und gar nicht erst aufs Sofa komme.',
          marks: [
            ['Gute Frage!', 'clue'],
            ['packe meine Sporttasche morgens schon mit ins Büro', 'answer'],
          ],
        },
      ],
      examinerWatch: {
        en: 'Examiners cut points fast if you read full sentences off your prep sheet. Write ONLY keywords, keep eye contact with BOTH your partner and the examiners, and signal every shift (“Kommen wir zu …”, “Auf der anderen Seite …”).',
        ne: 'तयारी पानाबाट पूरै वाक्य हेरेर पढे परीक्षकले तुरुन्तै अंक काट्छन्। मुख्य शब्द मात्र लेख्नुहोस्, साथी र परीक्षक दुवैसँग आँखा जुधाउनुहोस्, र हरेक खण्ड परिवर्तन स्पष्ट जनाउनुहोस्।',
      },
      protocol: [
        {
          label: { en: '1. Split your 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
          en: 'Spend ~8 min on Teil 1 (4 short keyword clusters, zero full sentences) so you keep ~7 min for your Teil 2 debate notes.',
          ne: 'भाग १ को मुख्य शब्द टिप्न ~८ मिनेट मात्र लगाउनुहोस् ताकि भाग २ को बहस तयारीका लागि ~७ मिनेट बचोस्।',
        },
        {
          label: { en: '2. Signpost all 4 cards', ne: '२. चारै कार्ड स्पष्ट जोड्नुहोस्' },
          en: 'Announce each step aloud (“Zunächst …”, “Genauer vorstellen möchte ich …”, “Ein Vorteil … auf der anderen Seite …”, “Zusammenfassend …”).',
          ne: 'हरेक चरणको संकेत बोलेरै दिनुहोस् (“Zunächst …”, “Genauer vorstellen …”, “Auf der anderen Seite …”, “Zusammenfassend …”)।',
        },
        {
          label: { en: '3. Bridge Q&A smoothly', ne: '३. प्रश्नोत्तर सहजै सम्हाल्नुहोस्' },
          en: 'Buy 2 seconds to think with “Das ist eine spannende Frage …” and give one concrete example instead of a one-word reply.',
          ne: 'सोच्न २ सेकेन्ड समय लिन “Das ist eine spannende Frage …” भन्नुहोस् र एक-शब्दको सट्टा ठोस उदाहरणसहित जवाफ दिनुहोस्।',
        },
      ],
    },

    // =========================================================================
    // SPRECHEN TEIL 2 · Diskussion (Pro & Kontra · ~5 min · prepMin: 15)
    // =========================================================================
    {
      teil: 2,
      title: 'Diskussion (Pro & Kontra)',
      cardType: 'debate',
      prepMin: 15,
      speakMin: 5,
      modeLabel: {
        en: 'Pair exam · ~5-min Pro/Contra debate',
        ne: 'जोडी परीक्षा · ~५ मिनेट पक्ष–विपक्ष बहस',
      },
      directionsDe:
        'Diskutieren Sie etwa 5 Minuten mit Ihrem Gesprächspartner über die Streitfrage. Vertreten Sie Ihren Standpunkt mit überzeugenden Argumenten, gehen Sie direkt auf die Einwände Ihres Partners ein und versuchen Sie am Ende, zu einem gemeinsamen Ergebnis oder Kompromiss zu kommen.',
      promptTitle: 'Streitfrage: Sollten Geschäfte in Deutschland auch sonntags öffnen dürfen?',
      cards: [
        {
          head: '1. Position beziehen',
          prompt: 'Sagen Sie gleich zu Beginn klar, ob Sie für oder gegen verkaufsoffene Sonntage sind.',
          cue: 'Meiner Ansicht nach … / Ich stehe dem kritisch gegenüber …',
        },
        {
          head: '2. Alltag & Handel',
          prompt: 'Entlastung für Berufstätige unter der Woche · Konkurrenz durch Online-Shops rund um die Uhr.',
          cue: 'Pro-Perspektive abwägen',
        },
        {
          head: '3. Ruhetag & Personal',
          prompt: 'Gemeinsame freie Zeit für Familien · Belastung für Angestellte im Einzelhandel.',
          cue: 'Kontra-Perspektive begründen',
        },
        {
          head: '4. Kompromiss finden',
          prompt: 'Greifen Sie die Argumente Ihres Partners auf und schließen Sie die Debatte mit einer realistischen Lösung ab.',
          cue: 'Könnten wir uns darauf einigen, dass …',
        },
      ],
      partnerCues: [
        {
          speaker: 'Partner (Jonas)',
          gender: 'male',
          de: 'Aber denk doch mal an Menschen, die unter der Woche bis abends arbeiten! Samstags sind alle Läden völlig überfüllt, und am Ende bestellen viele einfach sonntags im Internet.',
          en: 'But think about people working late all week! On Saturdays every store is packed, so in the end people just order online on Sunday anyway.',
          ne: 'तर हप्ताभरि बेलुकासम्म काम गर्ने मान्छेबारे पनि सोच न! शनिबार सबै पसल खचाखच हुन्छन्, अनि अन्तमा मान्छे आइतबार अनलाइनमै अर्डर गर्छन्।',
        },
        {
          speaker: 'Partner (Jonas)',
          gender: 'male',
          de: 'Und was ist mit Studierenden, die sich über Sonntagszuschläge sogar freuen würden? Könnte man es nicht einfach auf freiwilliger Basis erlauben?',
          en: 'And what about students who would actually welcome Sunday bonus pay? Couldn’t we just allow it on a voluntary basis?',
          ne: 'अनि आइतबार अतिरिक्त भत्ता पाएर खुसी हुने विद्यार्थीहरूको के त? स्वेच्छाले खोल्न अनुमति दिए कस्तो होला?',
        },
      ],
      modelTurns: [
        {
          speaker: 'Kandidatin (Maya)',
          gender: 'female',
          de: 'Lass uns direkt mit unserer Frage starten. Ich persönlich bin gegen eine allgemeine Ladenöffnung am Sonntag. Der Sonntag ist in Deutschland der einzige Tag, an dem Familien und Freundeskreise wirklich verlässlich gleichzeitig frei haben.',
          marks: [
            ['Ich persönlich bin gegen eine allgemeine Ladenöffnung am Sonntag', 'answer'],
            ['einzige Tag, an dem Familien und Freundeskreise wirklich verlässlich gleichzeitig frei haben', 'clue'],
          ],
        },
        {
          speaker: 'Partner (Jonas)',
          gender: 'male',
          de: 'Das kann ich zwar nachvollziehen, aber ich sehe das anders. Viele Berufstätige schaffen es unter der Woche kaum vor Ladenschluss ins Geschäft. Samstags stehen alle im Stau, und am Ende profitieren nur die großen Online-Händler, die ohnehin rund um die Uhr verkaufen.',
          marks: [
            ['Das kann ich zwar nachvollziehen, aber ich sehe das anders', 'clue'],
            ['profitieren nur die großen Online-Händler', 'trap'],
          ],
        },
        {
          speaker: 'Kandidatin (Maya)',
          gender: 'female',
          de: 'Da sprichst du einen wichtigen Punkt an – der Druck durch den Onlinehandel ist tatsächlich real. Allerdings glaube ich nicht, dass Menschen insgesamt mehr Geld ausgeben, nur weil ein weiterer Tag offen ist. Der Umsatz verteilt sich bloß anders, während Millionen Beschäftigte im Einzelhandel ihren freien Tag verlieren.',
          marks: [
            ['Da sprichst du einen wichtigen Punkt an', 'clue'],
            ['Allerdings glaube ich nicht', 'clue'],
            ['Der Umsatz verteilt sich bloß anders, während Millionen Beschäftigte im Einzelhandel ihren freien Tag verlieren', 'answer'],
          ],
        },
        {
          speaker: 'Partner (Jonas)',
          gender: 'male',
          de: 'Gutes Argument. Trotzdem gibt es doch viele Studierende, die gern am Sonntag arbeiten würden, wenn sie dafür einen ordentlichen Zuschlag bekommen. Wäre eine freiwillige Lösung nicht fair?',
          marks: [
            ['Wäre eine freiwillige Lösung nicht fair', 'clue'],
          ],
        },
        {
          speaker: 'Kandidatin (Maya)',
          gender: 'female',
          de: 'In der Theorie klingt Freiwilligkeit toll, in der Praxis entsteht auf Angestellte aber oft indirekter Druck. Wie wäre folgender Kompromiss: Der Sonntag bleibt grundsätzlich Ruhetag, dafür erlauben Städte sechs verkaufsoffene Sonntage im Jahr – mit gesetzlichem Zuschlag und strikt freiwilligen Schichten?',
          marks: [
            ['In der Theorie klingt Freiwilligkeit toll, in der Praxis', 'clue'],
            ['Wie wäre folgender Kompromiss', 'clue'],
            ['sechs verkaufsoffene Sonntage im Jahr – mit gesetzlichem Zuschlag und strikt freiwilligen Schichten', 'answer'],
          ],
        },
        {
          speaker: 'Partner (Jonas)',
          gender: 'male',
          de: 'Damit könnte ich absolut leben! So bleiben die meisten Sonntage geschützt, und der lokale Handel bekommt trotzdem besondere Aktionstage. Dann halten wir das als gemeinsames Ergebnis fest.',
          marks: [
            ['Damit könnte ich absolut leben', 'clue'],
            ['halten wir das als gemeinsames Ergebnis fest', 'answer'],
          ],
        },
      ],
      examinerWatch: {
        en: 'Two separate monologues kill your B2 Interaction score! Examiners listen for direct bounce-backs (“Da sprichst du einen wichtigen Punkt an, allerdings …”), polite challenge, and an active joint wrap-up in the last minute.',
        ne: 'आ-आफ्नै भाषण दिएमा B2 Interaction अंक घट्छ! परीक्षकले साथीको तर्क समातेर फर्काएको (“Da sprichst du einen wichtigen Punkt an, allerdings …”) र अन्त्यमा साझा निष्कर्ष निकालेको हेर्छन्।',
      },
      protocol: [
        {
          label: { en: '1. Prep 2 Pro + 2 Contra', ne: '१. २ पक्ष + २ विपक्ष टिप्नुहोस्' },
          en: 'Use the last ~7 min of prep to jot 2 arguments for YOUR side, 2 likely partner points to rebut, and 1 compromise.',
          ne: 'तयारीको बाँकी ~७ मिनेटमा आफ्नो पक्षका २ तर्क, साथीले भन्न सक्ने २ बुँदाको जवाफ र १ सम्झौता टिप्नुहोस्।',
        },
        {
          label: { en: '2. Keep turns punchy', ne: '२. पालो छोटो र तिखो राख्नुहोस्' },
          en: 'Speak 30–40 seconds per turn, acknowledge your partner’s last line first, then counter and hand the floor back with a question.',
          ne: 'एक पालोमा ३०–४० सेकेन्ड मात्र बोल्नुहोस्: पहिला साथीको कुरा स्वीकार्दै काट्नुहोस् र प्रश्न सोधेर पालो फर्काउनुहोस्।',
        },
        {
          label: { en: '3. Land a compromise', ne: '३. साझा निष्कर्षमा पुग्नुहोस्' },
          en: 'In minute 4, pivot deliberately with “Wie wäre folgender Kompromiss …” so both speakers finish on a clear joint conclusion.',
          ne: 'चौथो मिनेटमै “Wie wäre folgender Kompromiss …” भनेर बहसलाई स्पष्ट साझा निष्कर्षमा टुंग्याउनुहोस्।',
        },
      ],
    },
  ],
}
