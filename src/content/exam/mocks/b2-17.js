// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 17
// Theme: Sprache, Identität & Mehrsprachigkeit (Anglizismen im Berufsdeutsch, Leichte Sprache in Behörden, Dialekte zwischen Verlust und Boom, Mehrsprachige Erziehung, Dolmetscher-Kodex)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_17 = {
  id: 'b2-17',
  level: 'b2',
  title: 'Übungssatz 17 · Sprache, Identität & Mehrsprachigkeit',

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
            prompt: 'Für den Besuch des offenen Sprachcafés im Bürgerhaus ist eine vorherige Anmeldung erforderlich.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Welche Sprache wird ab nächster Woche neu am Donnerstagabend angeboten?',
            options: [
              { key: 'a', label: 'a', text: 'Portugiesisch.' },
              { key: 'b', label: 'b', text: 'Polnisch.' },
              { key: 'c', label: 'c', text: 'Japanisch.' },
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
                speaker: 'Maren',
                gender: 'female',
                de: 'Hast du unsere neue Stellenanzeige im Intranet gesehen, Timo? Die Personalabteilung sucht plötzlich keinen Personalreferenten mehr, sondern einen „People and Culture Specialist“ für das „Onboarding“. Manche Kolleginnen schlagen schon vor, englische Berufsbezeichnungen bei uns komplett zu verbieten.',
                marks: [
                  ['englische Berufsbezeichnungen bei uns komplett zu verbieten', 'trap'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Ganz ehrlich, Maren, mich nervt dieser Trend inzwischen auch gewaltig. Und wie siehst du das – findest du ein komplettes Verbot in unseren Anzeigen sinnvoll?',
                marks: [
                  ['komplettes Verbot in unseren Anzeigen sinnvoll', 'clue'],
                ],
              },
              {
                speaker: 'Maren',
                gender: 'female',
                de: 'Na ja, einerseits schrecken übertriebene englische Titel tatsächlich viele erfahrene Bewerberinnen ab, die einfach nach klaren Aufgaben suchen. Allerdings wäre ein striktes Verbot auch überzogen: In unserer Softwareentwicklung arbeiten Fachkräfte aus zehn Ländern zusammen, und dort sind bestimmte englische Fachbegriffe schlicht genauer als holprige deutsche Übersetzungen.',
                marks: [
                  ['schrecken übertriebene englische Titel tatsächlich viele erfahrene Bewerberinnen ab', 'trap'],
                  ['Allerdings wäre ein striktes Verbot auch überzogen', 'answer'],
                  ['sind bestimmte englische Fachbegriffe schlicht genauer', 'clue'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Da hast du recht, gegen echte Fachwörter sage ich gar nichts – und teure Englischkurse zahlen wir dafür ja auch nicht. Mich stört im Büroalltag etwas ganz anderes: Sobald Vorgesetzte vage Modewörter wie „Alignment“ oder „Commitment“ in jede Mail streuen, merkt niemand mehr genau, wer bis Freitag eigentlich welche konkrete Aufgabe erledigen soll.',
                marks: [
                  ['teure Englischkurse zahlen wir dafür ja auch nicht', 'trap'],
                  ['Sobald Vorgesetzte vage Modewörter wie „Alignment“ oder „Commitment“ in jede Mail streuen, merkt niemand mehr genau, wer bis Freitag eigentlich welche konkrete Aufgabe erledigen soll', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Maren hält es für sinnvoll, englische Berufsbezeichnungen in den Stellenanzeigen der Firma vollständig zu verbieten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Einräumung-dann-Wende-Falle',
                  en: 'Concession-then-pivot trap',
                  ne: 'सुरुमा सहमत भएर पछि मोडिने जाल',
                },
                evidence: 'Allerdings wäre ein striktes Verbot auch überzogen: In unserer Softwareentwicklung arbeiten Fachkräfte aus zehn Ländern zusammen, und dort sind bestimmte englische Fachbegriffe schlicht genauer',
                explain: {
                  en: 'Maren agrees that exaggerated English titles can put off applicants, but right after “Allerdings” she calls a complete ban excessive because some English technical terms are clearer in international software teams.',
                  ne: 'अनावश्यक अंग्रेजी शीर्षकले उम्मेदवारलाई अलमल्याउन सक्छ भन्ने कुरामा Maren सहमत छिन्, तर “Allerdings” पछि पूरै प्रतिबन्ध लगाउनु अति हुन्छ भन्छिन् किनकि सफ्टवेयर टिममा कतिपय अंग्रेजी प्राविधिक शब्द बढी स्पष्ट हुन्छन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was stört Timo an englischen Ausdrücken im Büroalltag am meisten?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass die Firma zu viel Geld für externe Englischkurse ausgibt.' },
                  { key: 'b', label: 'b', text: 'Dass unklare Modewörter oft verschleiern, wer genau was tun muss.' },
                  { key: 'c', label: 'c', text: 'Dass englische Fachbegriffe in der Softwareentwicklung ungenau sind.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Ruled-out details trap',
                  ne: 'अस्वीकार गरिएका बुँदाको जाल',
                },
                evidence: 'Sobald Vorgesetzte vage Modewörter wie „Alignment“ oder „Commitment“ in jede Mail streuen, merkt niemand mehr genau, wer bis Freitag eigentlich welche konkrete Aufgabe erledigen soll.',
                explain: {
                  en: 'Timo has nothing against genuine technical terms and says they do not spend extra on English courses. His real complaint is that vague buzzwords hide who has to do which task.',
                  ne: 'Timo लाई वास्तविक प्राविधिक शब्द र कोर्स खर्चको समस्या छैन। उनको मुख्य गुनासो अस्पष्ट फेसनेबल अंग्रेजी शब्दले गर्दा कसले कुन काम गर्ने भन्ने स्पष्ट नहुनु हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Albers',
                gender: 'male',
                de: 'Guten Tag, ich habe gestern diesen sechsseitigen Wohngeldbescheid bekommen und verstehe ehrlich gesagt ab der zweiten Seite kein Wort mehr. Ich habe im Rathaus-Blatt gelesen, dass das Bürgeramt jetzt alle Bescheide in ganz einfacher Sprache verschickt – wurde das bei mir vergessen?',
                marks: [
                  ['alle Bescheide in ganz einfacher Sprache verschickt', 'trap'],
                ],
              },
              {
                speaker: 'Frau Yildiz',
                gender: 'female',
                de: 'Das fragen uns viele Bürgerinnen und Bürger, Herr Albers. Der rechtsverbindliche Hauptbescheid muss gesetzlich weiterhin im genauen juristischen Wortlaut formuliert bleiben. Allerdings legen wir seit diesem Monat für Wohngeld und Grundsteuer tatsächlich ein zweiseitiges Erläuterungsblatt in leicht verständlicher Sprache bei, und genau das scheint bei Ihrem Brief gefehlt zu haben.',
                marks: [
                  ['Der rechtsverbindliche Hauptbescheid muss gesetzlich weiterhin im genauen juristischen Wortlaut formuliert bleiben', 'clue'],
                  ['legen wir seit diesem Monat für Wohngeld und Grundsteuer tatsächlich ein zweiseitiges Erläuterungsblatt in leicht verständlicher Sprache bei', 'answer'],
                ],
              },
              {
                speaker: 'Herr Albers',
                gender: 'male',
                de: 'Aha, jetzt verstehe ich! Soll ich wegen der offenen Nachzahlung vorsichtshalber sofort schriftlich Widerspruch bei der Rechtsabteilung einlegen oder lieber ein Übersetzungsbüro einschalten?',
                marks: [
                  ['sofort schriftlich Widerspruch bei der Rechtsabteilung einlegen', 'trap'],
                  ['ein Übersetzungsbüro einschalten', 'trap'],
                ],
              },
              {
                speaker: 'Frau Yildiz',
                gender: 'female',
                de: 'Ein Übersetzungsbüro wäre völlig unnötig teuer, und für einen formellen Widerspruch ist es noch viel zu früh, solange wir die Berechnung nicht geprüft haben. Kommen Sie am besten zu unserem kostenlosen Erklär- und Ausfülltermin am Donnerstagvormittag im zweiten Stock – dort gehen wir jede Zeile in Ruhe gemeinsam durch.',
                marks: [
                  ['Ein Übersetzungsbüro wäre völlig unnötig teuer', 'trap'],
                  ['für einen formellen Widerspruch ist es noch viel zu früh', 'trap'],
                  ['Kommen Sie am besten zu unserem kostenlosen Erklär- und Ausfülltermin am Donnerstagvormittag im zweiten Stock', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Für ausgewählte Bescheide stellt das Bürgeramt inzwischen ein Merkblatt in leicht verständlicher Sprache bereit.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Teilbereich-Genauigkeit',
                  en: 'Scope-detail precision',
                  ne: 'सही दायरा छुट्याउने प्रश्न',
                },
                evidence: 'Allerdings legen wir seit diesem Monat für Wohngeld und Grundsteuer tatsächlich ein zweiseitiges Erläuterungsblatt in leicht verständlicher Sprache bei',
                explain: {
                  en: 'The statement carefully says “für ausgewählte Bescheide” (selected notices) and “Merkblatt” (explanatory sheet) — matching Frau Yildiz’s exact explanation for housing benefit and property tax.',
                  ne: 'भनाइमा “छानिएका कागजातका लागि सरल भाषाको विवरण पाना” भनिएको छ, जुन Frau Yildiz ले आवास भत्ता र घरजग्गा करबारे दिएको जानकारीसँग ठ्याक्कै मिल्छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was empfiehlt Frau Yildiz Herrn Albers als nächsten Schritt?',
                options: [
                  { key: 'a', label: 'a', text: 'Die kostenlose Beratungsstunde am Donnerstagvormittag zu besuchen.' },
                  { key: 'b', label: 'b', text: 'Sofort einen formellen Widerspruch an die Rechtsabteilung zu schicken.' },
                  { key: 'c', label: 'c', text: 'Den Bescheid gegen Gebühr von einem Sprachbüro vereinfachen zu lassen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte-Vorschläge-Falle',
                  en: 'Rejected-options trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Kommen Sie am besten zu unserem kostenlosen Erklär- und Ausfülltermin am Donnerstagvormittag im zweiten Stock – dort gehen wir jede Zeile in Ruhe gemeinsam durch.',
                explain: {
                  en: 'She rules out both a paid translation agency (too expensive) and an immediate legal objection (too early), recommending the free Thursday morning explanation session instead.',
                  ne: 'उनले अनुवाद अफिस महँगो पर्ने र कानुनी उजुरी गर्न हतार हुने भन्दै बिहीबार बिहानको नि:शुल्क बुझाउने र फारम भर्ने समयमा आउन सुझाउँछिन्।',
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
                de: 'Plattdeutsch gilt vielen als Sprache der Großeltern, doch in Kiel sorgt ein junger Podcast namens „Küstenklang“ gerade für überraschend hohe Abrufzahlen. Unser Reporter Hannes Richter hat die beiden Macherinnen besucht.',
                marks: [
                  ['Plattdeutsch gilt vielen als Sprache der Großeltern', 'trap'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Als die beiden Studentinnen Neele und Merle vor zwei Jahren mit ihren zwanzigminütigen Alltagsgeschichten auf Platt starteten, dachten viele Beobachter, dass fast nur Seniorinnen und Senioren über sechzig einschalten würden. Die aktuellen Hörerzahlen zeigen jedoch genau das Gegenteil: Mehr als die Hälfte des Publikums ist unter fünfunddreißig Jahre alt – viele sind neu an die Küste gezogen und möchten die regionale Sprache verstehen.',
                marks: [
                  ['dass fast nur Seniorinnen und Senioren über sechzig einschalten würden', 'trap'],
                  ['Mehr als die Hälfte des Publikums ist unter fünfunddreißig Jahre alt', 'answer'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Von einem Einbruch der Abonnentenzahlen kann keine Rede sein, und auch ein großer Verlag musste nie über den Namen verhandeln. Am meisten verblüfft hat die beiden allerdings eine Entwicklung aus dem Bildungsbereich: Inzwischen melden sich jede Woche Grundschulen aus ganz Schleswig-Holstein bei ihnen und bitten um kurze plattdeutsche Hörgeschichten für ihre Nachmittagsgruppen.',
                marks: [
                  ['Von einem Einbruch der Abonnentenzahlen kann keine Rede sein', 'trap'],
                  ['Am meisten verblüfft hat die beiden allerdings eine Entwicklung aus dem Bildungsbereich: Inzwischen melden sich jede Woche Grundschulen aus ganz Schleswig-Holstein bei ihnen und bitten um kurze plattdeutsche Hörgeschichten für ihre Nachmittagsgruppen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Der Plattdeutsch-Podcast wird überwiegend von älteren Menschen über sechzig Jahre gehört.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Erwartung-vs.-Realität-Falle',
                  en: 'Assumption-vs.-data trap',
                  ne: 'अनुमान र वास्तविक तथ्यांकको जाल',
                },
                evidence: 'Die aktuellen Hörerzahlen zeigen jedoch genau das Gegenteil: Mehr als die Hälfte des Publikums ist unter fünfunddreißig Jahre alt',
                explain: {
                  en: 'Thinking mainly seniors over 60 would listen was only the initial guess. Actual numbers show the opposite: over half of listeners are under 35.',
                  ne: '६० कटेका वृद्धवृद्धाले मात्र सुन्छन् भन्ने सुरुको अनुमान मात्र थियो। वास्तविक तथ्यांक उल्टो छ: आधाभन्दा बढी श्रोता ३५ वर्षमुनिका छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Welche unerwartete Folge hatte der Erfolg des Podcasts für die Macherinnen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Buchverlag verlangte eine Änderung des Podcast-Namens.' },
                  { key: 'b', label: 'b', text: 'Nach dem ersten Jahr sank die Zahl der regelmäßigen Hörer stark.' },
                  { key: 'c', label: 'c', text: 'Grundschulen fragen nach kurzen plattdeutschen Hörgeschichten für Kinder.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinte-Behauptungen-Falle',
                  en: 'Negated-claims trap',
                  ne: 'नकारिएका दाबीको जाल',
                },
                evidence: 'Inzwischen melden sich jede Woche Grundschulen aus ganz Schleswig-Holstein bei ihnen und bitten um kurze plattdeutsche Hörgeschichten für ihre Nachmittagsgruppen.',
                explain: {
                  en: 'The reporter rules out falling numbers and any name dispute with a publisher. What truly surprised the creators is primary schools requesting short dialect audio stories.',
                  ne: 'श्रोता घटेको र नाम फेर्नुपरेको दुवै कुरा रिपोर्टरले नकारेका छन्। उनीहरूलाई अचम्म पारेको कुरा त प्राथमिक स्कुलहरूले बालबालिकाका लागि छोटा अडियो कथा माग्नु हो।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Kilian',
                gender: 'male',
                de: 'Glückwunsch zu deiner Präsentation vorhin, Lakshmi! Du hast völlig souverän gesprochen. Besorgst du dir eigentlich immer noch dieses teure Einzeltraining, um deinen nepalesischen Akzent komplett wegzutrainieren?',
                marks: [
                  ['um deinen nepalesischen Akzent komplett wegzutrainieren', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Danke, Kilian! Nein, damit habe ich längst aufgehört. Am Anfang meines Jobs dachte ich wirklich, man wirke nur ohne jeden Akzent professionell. Inzwischen sehe ich das deutlich entspannter: Solange ich klar gegliedert, ruhig und gut verständlich spreche, interessiert es im Kundengespräch niemanden, dass man meine Herkunft leicht heraushört. Aber sag mal, wie läuft deine Vorbereitung für das halbe Jahr in Zürich?',
                marks: [
                  ['Am Anfang meines Jobs dachte ich wirklich, man wirke nur ohne jeden Akzent professionell', 'trap'],
                  ['Inzwischen sehe ich das deutlich entspannter: Solange ich klar gegliedert, ruhig und gut verständlich spreche, interessiert es im Kundengespräch niemanden, dass man meine Herkunft leicht heraushört', 'answer'],
                ],
              },
              {
                speaker: 'Kilian',
                gender: 'male',
                de: 'Organisatorisch ist alles super – die Firma übernimmt sogar einen Großteil der hohen Miete, und alle schriftlichen Berichte bleiben auf normalem Hochdeutsch. Ein bisschen Bammel habe ich aber vor den informellen Gesprächen in der Kaffeeküche: Wenn meine neuen Kolleginnen schnell im Zürcher Dialekt plaudern, verstehe ich im Moment höchstens die Hälfte.',
                marks: [
                  ['die Firma übernimmt sogar einen Großteil der hohen Miete', 'trap'],
                  ['alle schriftlichen Berichte bleiben auf normalem Hochdeutsch', 'trap'],
                  ['Ein bisschen Bammel habe ich aber vor den informellen Gesprächen in der Kaffeeküche: Wenn meine neuen Kolleginnen schnell im Zürcher Dialekt plaudern, verstehe ich im Moment höchstens die Hälfte', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Lakshmi bemüht sich derzeit intensiv darum, ihren Akzent im Deutschen vollständig abzulegen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Damals-vs.-Heute-Falle',
                  en: 'Past-vs.-now shift trap',
                  ne: 'पहिले र अहिलेको सोच-परिवर्तन जाल',
                },
                evidence: 'Nein, damit habe ich längst aufgehört. ... Inzwischen sehe ich das deutlich entspannter: Solange ich klar gegliedert, ruhig und gut verständlich spreche',
                explain: {
                  en: 'Lakshmi only thought about eliminating her accent at the start of her job. She stopped that training long ago and now focuses on clear structure and calm delivery.',
                  ne: 'काम सुरु गर्दा मात्र लक्ष्मीलाई एक्सन्ट पूरै हटाउनुपर्छ जस्तो लागेको थियो। त्यो तालिम उनले उहिल्यै छाडिसकिन् र अहिले स्पष्ट र शान्त बोलीमा ध्यान दिन्छिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Worüber macht sich Kilian vor seinem Projekt in Zürich am meisten Sorgen?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass seine Firma die hohen Wohnkosten nicht bezuschusst.' },
                  { key: 'b', label: 'b', text: 'Dass er lockere Gespräche im Schweizer Dialekt anfangs kaum versteht.' },
                  { key: 'c', label: 'c', text: 'Dass er seine Fachberichte nicht auf Hochdeutsch verfassen darf.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Entkräftete-Sorgen-Falle',
                  en: 'Reassured-details trap',
                  ne: 'समाधान भइसकेका कुराको जाल',
                },
                evidence: 'Ein bisschen Bammel habe ich aber vor den informellen Gesprächen in der Kaffeeküche: Wenn meine neuen Kolleginnen schnell im Zürcher Dialekt plaudern, verstehe ich im Moment höchstens die Hälfte.',
                explain: {
                  en: 'Rent support and written Standard German reports are already settled. Kilian is mainly nervous about keeping up with fast Swiss German dialect during casual office coffee breaks.',
                  ne: 'भाडाको सहयोग र लिखित रिपोर्टको भाषा दुवै मिलिसकेको छ। Kilian लाई चिन्ता चाहिँ चिया-कफी गफमा सहकर्मीले छिटो ज्युरिच भाषिका बोल्दा नबुझिएला कि भन्ने छ।',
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
                de: 'Zum Abschluss noch ein Hinweis auf das Mannheimer Sprachforum am kommenden Freitag zum Thema „Künstliche Intelligenz oder Mensch: Wer dolmetscht unsere Zukunft?“. Organisatorin Doktor Sonja Meister erklärt das Programm.',
                marks: [
                  ['Künstliche Intelligenz oder Mensch: Wer dolmetscht unsere Zukunft?', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Sonja Meister',
                gender: 'female',
                de: 'Unsere fachlichen Workshops am Vormittag richten sich zwar ausschließlich an vereidigte Gerichtsdolmetscherinnen. Zur großen öffentlichen Podiumsrunde um achtzehn Uhr laden wir jedoch ausdrücklich alle interessierten Bürgerinnen und Bürger ein – der Eintritt ist frei, und Vorkenntnisse in der Sprachwissenschaft sind überhaupt nicht nötig.',
                marks: [
                  ['Workshops am Vormittag richten sich zwar ausschließlich an vereidigte Gerichtsdolmetscherinnen', 'trap'],
                  ['Zur großen öffentlichen Podiumsrunde um achtzehn Uhr laden wir jedoch ausdrücklich alle interessierten Bürgerinnen und Bürger ein – der Eintritt ist frei, und Vorkenntnisse in der Sprachwissenschaft sind überhaupt nicht nötig', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sonja Meister',
                gender: 'female',
                de: 'Über Honorarsätze oder die Gründung eines eigenen Übersetzungsbüros diskutieren wir erst am Samstag im geschlossenen Mitgliederkreis. Am Freitagabend zeigen wir stattdessen live auf der Bühne, wo automatische Übersetzungs-Apps bei heiklen, emotionalen Arztgesprächen schnell an gefährliche Grenzen stoßen und warum kulturelle Feinheiten nach wie vor menschliche Fachleute erfordern.',
                marks: [
                  ['Über Honorarsätze oder die Gründung eines eigenen Übersetzungsbüros diskutieren wir erst am Samstag', 'trap'],
                  ['wo automatische Übersetzungs-Apps bei heiklen, emotionalen Arztgesprächen schnell an gefährliche Grenzen stoßen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Auch interessierte Gäste ohne sprachwissenschaftliche Ausbildung können an der Abendveranstaltung am Freitag teilnehmen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Tageszeit-Unterscheidung (Vormittag vs. Abend)',
                  en: 'Time-slot split (morning vs. evening)',
                  ne: 'बिहान र बेलुकाको कार्यक्रम छुट्याउने प्रश्न',
                },
                evidence: 'Zur großen öffentlichen Podiumsrunde um achtzehn Uhr laden wir jedoch ausdrücklich alle interessierten Bürgerinnen und Bürger ein – der Eintritt ist frei, und Vorkenntnisse in der Sprachwissenschaft sind überhaupt nicht nötig.',
                explain: {
                  en: 'Only the morning workshops are restricted to sworn interpreters. The 6 p.m. evening panel is open and free to everyone with no specialist background needed.',
                  ne: 'बिहानको वर्कसप मात्र आधिकारिक दोभासेका लागि हो। बेलुका ६ बजेको कार्यक्रम सबै इच्छुक नागरिकका लागि खुला र नि:शुल्क छ, कुनै विशेष पढाइ चाहिँदैन।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was wird bei der Live-Vorführung am Freitagabend gezeigt?',
                options: [
                  { key: 'a', label: 'a', text: 'Wo Übersetzungs-Apps bei sensiblen medizinischen Gesprächen versagen können.' },
                  { key: 'b', label: 'b', text: 'Wie man erfolgreich ein eigenes Übersetzungsbüro aufbaut.' },
                  { key: 'c', label: 'c', text: 'Welche neuen Honorarsätze ab nächstem Jahr bei Gericht gelten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Falsches-Datum-Falle (Freitag vs. Samstag)',
                  en: 'Wrong-day topic trap (Friday vs. Saturday)',
                  ne: 'शुक्रबार र शनिबारको विषय साटिने जाल',
                },
                evidence: 'Am Freitagabend zeigen wir stattdessen live auf der Bühne, wo automatische Übersetzungs-Apps bei heiklen, emotionalen Arztgesprächen schnell an gefährliche Grenzen stoßen',
                explain: {
                  en: 'Fee rates and starting an office are Saturday’s closed-door member topics. Friday evening’s live demo examines the dangerous limits of translation apps during emotional doctor-patient talks.',
                  ne: 'शुल्क र अफिस खोल्ने विषय शनिबारको बन्द सत्रमा मात्र हुन्छ। शुक्रबार बेलुकाको प्रत्यक्ष प्रदर्शनमा संवेदनशील डाक्टर-बिरामी कुराकानीमा अनुवाद एपका खतरा देखाइन्छ।',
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
          'Sie hören im Radio ein Interview mit Bettina Krug, Leiterin eines Büros für verständliche Verwaltungssprache und Leichte Sprache. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange berät Bettina Krug bereits Städte und Behörden beim Umschreiben von Texten?',
          options: [
            { key: 'a', label: 'a', text: 'Seit drei Jahren.' },
            { key: 'b', label: 'b', text: 'Seit neun Jahren.' },
            { key: 'c', label: 'c', text: 'Seit fünfzehn Jahren.' },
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
                de: 'Herzlich willkommen bei „Alltag und Gesellschaft“. Mein Gast heute ist Bettina Krug. Seit genau neun Jahren leiten Sie in Hannover ein Büro, das Ämtern hilft, schwer verständliche Bescheide und Formulare umzuschreiben. Viele Hörerinnen verwechseln dabei „Leichte Sprache“ und „Einfache Sprache“. Wo genau liegt eigentlich der Unterschied?',
                marks: [
                  ['Seit genau neun Jahren', 'clue'],
                  ['„Leichte Sprache“ und „Einfache Sprache“', 'clue'],
                ],
              },
              {
                speaker: 'Bettina Krug',
                gender: 'female',
                de: 'Das ist tatsächlich eine sehr wichtige Unterscheidung, denn beides wird oft in einen Topf geworfen. Einfache Sprache richtet sich an eine breite Öffentlichkeit – etwa an Menschen ohne juristische Vorbildung oder an Personen, die Deutsch als Zweitsprache lernen; dort bleiben Nebensätze und erklärte Fachwörter durchaus erlaubt. Leichte Sprache hingegen folgt einem strengen, klar festgelegten Regelwerk mit sehr kurzen Sätzen, großer Schrift und Bildern, weil sie gezielt für Menschen mit Lernschwierigkeiten oder geistigen Beeinträchtigungen konzipiert ist – nicht etwa für Kinderbücher.',
                marks: [
                  ['Einfache Sprache richtet sich an eine breite Öffentlichkeit', 'trap'],
                  ['Leichte Sprache hingegen folgt einem strengen, klar festgelegten Regelwerk mit sehr kurzen Sätzen, großer Schrift und Bildern, weil sie gezielt für Menschen mit Lernschwierigkeiten oder geistigen Beeinträchtigungen konzipiert ist', 'answer'],
                  ['nicht etwa für Kinderbücher', 'trap'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Und wie stellen Sie in Ihrem Büro sicher, dass ein Text in Leichter Sprache am Ende wirklich verständlich ist? Jagen Sie den Entwurf durch eine spezielle Lesbarkeitssoftware oder lassen Juristen aus dem Ministerium drüberschauen?',
                marks: [
                  ['spezielle Lesbarkeitssoftware', 'trap'],
                  ['Juristen aus dem Ministerium', 'trap'],
                ],
              },
              {
                speaker: 'Bettina Krug',
                gender: 'female',
                de: 'Keine Software der Welt erkennt, ob eine alltägliche Anspielung für Menschen mit Lernschwierigkeiten verwirrend ist, und Ministeriumsjuristen stecken viel zu tief in ihrem eigenen Fachjargon. Bei uns gilt eine eiserne Qualitätsregel: Kein einziger Text verlässt unser Büro, bevor er nicht von einer regulär bezahlten Prüfgruppe aus der jeweiligen Zielgruppe Satz für Satz gelesen, kritisiert und erst danach freigegeben wurde.',
                marks: [
                  ['Keine Software der Welt erkennt', 'trap'],
                  ['Ministeriumsjuristen stecken viel zu tief in ihrem eigenen Fachjargon', 'trap'],
                  ['von einer regulär bezahlten Prüfgruppe aus der jeweiligen Zielgruppe Satz für Satz gelesen, kritisiert und erst danach freigegeben wurde', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wenn Sie erstmals ein neues Projekt in einem Finanzamt oder einer Ausländerbehörde starten – stoßen Sie da bei den Mitarbeitenden eher auf Begeisterung oder auf Vorbehalte?',
                marks: [
                  ['auf Begeisterung oder auf Vorbehalte', 'clue'],
                ],
              },
              {
                speaker: 'Bettina Krug',
                gender: 'female',
                de: 'Am Anfang spüren wir fast immer eine gewisse Skepsis. Niemand behauptet zwar, alte Akten würden dadurch ungültig, und die meisten wissen auch, dass Papierbriefe noch längst nicht verschwunden sind. Die größte Sorge der Sachbearbeiterinnen lautet vielmehr, dass klarere Sätze juristisch angreifbar werden oder gegenüber Bürgerinnen unprofessionell und kindisch wirken könnten. Erst wenn wir zeigen, wie präzise gutes Deutsch ohne aufgeblähte Substantivketten klingt, schmilzt dieses Misstrauen.',
                marks: [
                  ['Niemand behauptet zwar, alte Akten würden dadurch ungültig', 'trap'],
                  ['dass klarere Sätze juristisch angreifbar werden oder gegenüber Bürgerinnen unprofessionell und kindisch wirken könnten', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Lohnt sich dieser Aufwand für chronisch überlastete Verwaltungen denn überhaupt im Arbeitsalltag?',
                marks: [
                  ['für chronisch überlastete Verwaltungen', 'clue'],
                ],
              },
              {
                speaker: 'Bettina Krug',
                gender: 'female',
                de: 'Er zahlt sich sogar erstaunlich rasch aus. Natürlich kann keine Stadt deshalb plötzlich die Hälfte ihrer Beratungsstellen schließen, und Steuern werden auch nicht wochenlang früher überwiesen. Aber in unseren Partnerstädten gehen die verunsicherten Telefonanrufe und die fehlerhaft ausgefüllten Anträge innerhalb weniger Monate messbar zurück. Verständliche Briefe sparen den Sachbearbeiterinnen also Woche für Woche wertvolle Arbeitszeit.',
                marks: [
                  ['kann keine Stadt deshalb plötzlich die Hälfte ihrer Beratungsstellen schließen', 'trap'],
                  ['Steuern werden auch nicht wochenlang früher überwiesen', 'trap'],
                  ['gehen die verunsicherten Telefonanrufe und die fehlerhaft ausgefüllten Anträge innerhalb weniger Monate messbar zurück', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Inzwischen bieten immer mehr Softwarefirmen Programme mit künstlicher Intelligenz an, die jeden Behördenbrief per Mausklick vereinfachen sollen. Macht das Büros wie Ihres bald überflüssig?',
                marks: [
                  ['Programme mit künstlicher Intelligenz', 'clue'],
                ],
              },
              {
                speaker: 'Bettina Krug',
                gender: 'female',
                de: 'Als erster Entwurf kann so ein Werkzeug manchmal hilfreich sein, und technisch funktionieren Umlaute und Grammatik heute längst zuverlässig. Dennoch warne ich eindringlich vor blindem Vertrauen: Bei unseren Tests haben automatische Systeme mehrfach entscheidende Rechtsfristen verkürzt, Ausnahmeregeln stillschweigend weggelassen oder Pflichten in bloße Empfehlungen verwandelt. Im Verwaltungsrecht kann ein einziges verdrehtes Wort Bürgerinnen sehr viel Geld kosten.',
                marks: [
                  ['technisch funktionieren Umlaute und Grammatik heute längst zuverlässig', 'trap'],
                  ['haben automatische Systeme mehrfach entscheidende Rechtsfristen verkürzt, Ausnahmeregeln stillschweigend weggelassen oder Pflichten in bloße Empfehlungen verwandelt', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Was müsste sich Ihrer Ansicht nach langfristig ändern, damit verständliche Behördensprache irgendwann ganz selbstverständlich wird?',
                marks: [
                  ['langfristig ändern', 'clue'],
                ],
              },
              {
                speaker: 'Bettina Krug',
                gender: 'female',
                de: 'Es wäre illusorisch, sämtliche Fachausdrücke aus deutschen Gesetzbüchern zu streichen, und noch mehr historische Rechtsgeschichte hilft im Bürgerkontakt auch nicht weiter. Entscheidend ist die Ausbildung: Schon im Studium für den öffentlichen Dienst sollten angehende Beamtinnen und Angestellte ganz praktisch trainieren, wie man komplexe Rechtslagen in respektvollem, bürgernahem Deutsch erklärt.',
                marks: [
                  ['illusorisch, sämtliche Fachausdrücke aus deutschen Gesetzbüchern zu streichen', 'trap'],
                  ['historische Rechtsgeschichte hilft im Bürgerkontakt auch nicht weiter', 'trap'],
                  ['Schon im Studium für den öffentlichen Dienst sollten angehende Beamtinnen und Angestellte ganz praktisch trainieren, wie man komplexe Rechtslagen in respektvollem, bürgernahem Deutsch erklärt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was unterscheidet laut Bettina Krug „Leichte Sprache“ von „Einfacher Sprache“?',
                options: [
                  { key: 'a', label: 'a', text: 'Leichte Sprache folgt festen Regeln und richtet sich speziell an Menschen mit Lernschwierigkeiten.' },
                  { key: 'b', label: 'b', text: 'Einfache Sprache verzichtet grundsätzlich auf jeden Nebensatz und jedes Fachwort.' },
                  { key: 'c', label: 'c', text: 'Leichte Sprache wurde ursprünglich ausschließlich für Kinderbücher entwickelt.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Begriffs-Vertauschungs-Falle',
                  en: 'Concept-swap trap',
                  ne: 'दुई अवधारणा साटिने जाल',
                },
                evidence: 'Leichte Sprache hingegen folgt einem strengen, klar festgelegten Regelwerk mit sehr kurzen Sätzen, großer Schrift und Bildern, weil sie gezielt für Menschen mit Lernschwierigkeiten oder geistigen Beeinträchtigungen konzipiert ist',
                explain: {
                  en: 'Plain (“Einfache”) language still allows subordinate clauses and explained terms, and Easy (“Leichte”) language is not for children’s books — it follows strict rules specifically for people with learning disabilities.',
                  ne: '“Einfache Sprache” मा सहायक वाक्य र व्याख्या गरिएका प्राविधिक शब्द चल्छन्, अनि “Leichte Sprache” बालबालिकाको किताबका लागि होइन — यो सिक्न गाह्रो हुने व्यक्तिहरूका लागि कडा नियमसहित बनाइएको हो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wer prüft in Bettina Krugs Büro jeden übersetzten Text vor der endgültigen Freigabe?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine automatische Software zur Messung der Lesbarkeit.' },
                  { key: 'b', label: 'b', text: 'Juristische Fachleute aus dem zuständigen Ministerium.' },
                  { key: 'c', label: 'c', text: 'Eine bezahlte Gruppe aus Menschen der jeweiligen Zielgruppe.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Methoden-Falle',
                  en: 'Rejected-methods trap',
                  ne: 'अस्वीकार गरिएका विधिको जाल',
                },
                evidence: 'Kein einziger Text verlässt unser Büro, bevor er nicht von einer regulär bezahlten Prüfgruppe aus der jeweiligen Zielgruppe Satz für Satz gelesen, kritisiert und erst danach freigegeben wurde.',
                explain: {
                  en: 'She rejects readability software and ministry lawyers immediately; every text must be reviewed sentence by sentence and approved by a paid testing group from the target audience.',
                  ne: 'उनले सफ्टवेयर र मन्त्रालयका वकिल दुवैलाई अस्वीकार गरिन्; लक्षित समूहकै पारिश्रमिक पाउने परीक्षण टोलीले वाक्य-वाक्य पढेर स्वीकृत नगरी कुनै पाठ बाहिर जाँदैन।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welche Sorge äußern Mitarbeitende in Behörden zu Beginn der Zusammenarbeit besonders häufig?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass frühere Akten im Archiv ihre Gültigkeit verlieren könnten.' },
                  { key: 'b', label: 'b', text: 'Dass verständliche Briefe rechtlich ungenau oder unprofessionell wirken könnten.' },
                  { key: 'c', label: 'c', text: 'Dass Bürgerinnen bald überhaupt keine gedruckten Briefe mehr öffnen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinte-Einwände-Falle',
                  en: 'Negated-objections trap',
                  ne: 'नकारिएका आपत्तिको जाल',
                },
                evidence: 'Die größte Sorge der Sachbearbeiterinnen lautet vielmehr, dass klarere Sätze juristisch angreifbar werden oder gegenüber Bürgerinnen unprofessionell und kindisch wirken könnten.',
                explain: {
                  en: 'Nobody worries about invalid archive files or paper disappearing. Staff mainly fear clearer sentences could be legally vulnerable or sound childish and unprofessional.',
                  ne: 'पुराना फाइल र कागजको पत्रको चिन्ता होइन; स्पष्ट वाक्य कानुनी रूपमा कमजोर वा अव्यावसायिक र केटाकेटीजस्तो सुनिएला भन्ने कर्मचारीको मुख्य डर हो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Welchen konkreten Effekt beobachten Partnerstädte nach der Vereinfachung ihrer Formulare?',
                options: [
                  { key: 'a', label: 'a', text: 'Es gibt deutlich weniger telefonische Rückfragen und fehlerhafte Anträge.' },
                  { key: 'b', label: 'b', text: 'Die Städte können sofort die Hälfte ihrer Beratungsstellen einsparen.' },
                  { key: 'c', label: 'c', text: 'Gebühren und Steuern werden mehrere Wochen früher überwiesen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Übertreibungs-Falle',
                  en: 'Exaggerated-benefit trap',
                  ne: 'बढाइचढाइ गरिएको फाइदाको जाल',
                },
                evidence: 'Aber in unseren Partnerstädten gehen die verunsicherten Telefonanrufe und die fehlerhaft ausgefüllten Anträge innerhalb weniger Monate messbar zurück.',
                explain: {
                  en: 'Cities do not close half their offices or get taxes weeks earlier; the real gain is a measurable drop in anxious phone calls and wrongly filled-out forms.',
                  ne: 'आधा कार्यालय बन्द हुने वा कर छिटो उठ्ने कुरा उनले नकारिन्। वास्तविक नतिजा भनेको अलमलमा परेर आउने फोन र गल्ती भरिएका फारम स्पष्ट रूपमा घट्नु हो।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Warum warnt Bettina Krug vor dem ungeprüften Einsatz künstlicher Intelligenz bei Behördenbriefen?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil die Programme noch Schwierigkeiten mit deutschen Umlauten haben.' },
                  { key: 'b', label: 'b', text: 'Weil automatische Texte wichtige Fristen oder Pflichten inhaltlich verfälschen können.' },
                  { key: 'c', label: 'c', text: 'Weil die Software grundsätzlich noch kompliziertere Sätze erzeugt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Technik-vs.-Inhalt-Falle',
                  en: 'Grammar-vs.-legal-meaning trap',
                  ne: 'व्याकरण र कानुनी अर्थ बीचको जाल',
                },
                evidence: 'Bei unseren Tests haben automatische Systeme mehrfach entscheidende Rechtsfristen verkürzt, Ausnahmeregeln stillschweigend weggelassen oder Pflichten in bloße Empfehlungen verwandelt.',
                explain: {
                  en: 'Grammar and umlauts already work fine; the real danger is that AI quietly drops exceptions, shortens legal deadlines, or turns legal obligations into mere suggestions.',
                  ne: 'व्याकरण र अक्षरमा समस्या छैन; मुख्य खतरा चाहिँ AI ले कानुनी म्याद छोट्याउने, अपवाद छोड्ने वा बाध्यकारी नियमलाई सामान्य सुझावमा बदल्ने गर्छ।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Was fordert Bettina Krug für die langfristige Verbesserung der Behördensprache?',
                options: [
                  { key: 'a', label: 'a', text: 'Die komplette Abschaffung juristischer Fachbegriffe in allen Gesetzen.' },
                  { key: 'b', label: 'b', text: 'Mehr Seminare zur historischen Entwicklung des Verwaltungsrechts.' },
                  { key: 'c', label: 'c', text: 'Praktische Übungen für bürgernahes Schreiben schon in der Ausbildung.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verworfene-Alternativen-Falle',
                  en: 'Dismissed-alternatives trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Schon im Studium für den öffentlichen Dienst sollten angehende Beamtinnen und Angestellte ganz praktisch trainieren, wie man komplexe Rechtslagen in respektvollem, bürgernahem Deutsch erklärt.',
                explain: {
                  en: 'She calls deleting all legal terms unrealistic and dismisses more legal history; instead, public-administration training should include practical plain-writing exercises.',
                  ne: 'सबै कानुनी शब्द हटाउनु अव्यावहारिक हुन्छ र इतिहास पढेर पुग्दैन; सरकारी सेवाको पढाइमै नागरिकमैत्री सरल लेखनको व्यावहारिक अभ्यास राख्नुपर्छ।',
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
          'Sie hören eine Radiodiskussion zwischen drei Personen über das Thema „Zwischen Dialekt, Hochdeutsch und Denglisch – Wie verändert sich unsere Alltagssprache?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin Frau Winter (a), der Dialektforscher Prof. Dr. Matthias Dorn (b) oder die Kommunikationsberaterin Svenja Albrecht (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer begrüßt die Gäste zur Diskussionsrunde über den Wandel der Alltagssprache?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
            { key: 'b', label: 'b', text: 'Prof. Dr. Matthias Dorn (Dialektforscher)' },
            { key: 'c', label: 'c', text: 'Svenja Albrecht (Kommunikationsberaterin)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderatorin (Frau Winter)',
                gender: 'female',
                de: 'Guten Abend zu unserer Diskussionsrunde „Wortwechsel“. Heute blicken wir darauf, wie sich unsere Alltagssprache zwischen Dialekt, Hochdeutsch und englischen Ausdrücken verändert. Bei mir im Studio sind der Dialektforscher Professor Doktor Matthias Dorn und die Kommunikationsberaterin Svenja Albrecht. Herr Professor Dorn, manche Schlagzeilen prophezeien, unsere regionalen Dialekte seien in dreißig Jahren komplett ausgestorben. Stimmt dieses düstere Bild?',
                marks: [
                  ['unsere regionalen Dialekte seien in dreißig Jahren komplett ausgestorben', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Matthias Dorn',
                gender: 'male',
                de: 'Dieses Untergangsszenario teile ich überhaupt nicht. Richtig ist zwar, dass sehr kleinräumige alte Dorfdialekte seltener werden, weil Menschen heute mobiler sind. Gleichzeitig entstehen aber lebendige regionale Umgangssprachen, und gerade junge Leute greifen in Chats und kurzen Videos mit neuem Selbstbewusstsein auf Dialektwörter zurück – der Dialekt verschwindet also nicht, er wandelt sich.',
                marks: [
                  ['Dieses Untergangsszenario teile ich überhaupt nicht', 'answer'],
                  ['der Dialekt verschwindet also nicht, er wandelt sich', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Winter)',
                gender: 'female',
                de: 'Das freut mich persönlich sehr, denn zu Beginn meiner eigenen Laufbahn sah das noch ganz anders aus. Als ich mit dreiundzwanzig mein erstes Volontariat in einer Hamburger Redaktion antrat, habe ich mich wegen meiner schwäbischen Sprachmelodie regelrecht unsicher gefühlt und abends stundenlang allein geübt, möglichst neutral zu klingen, damit mich niemand belächelt.',
                marks: [
                  ['zu Beginn meiner eigenen Laufbahn', 'clue'],
                  ['habe ich mich wegen meiner schwäbischen Sprachmelodie regelrecht unsicher gefühlt', 'answer'],
                ],
              },
              {
                speaker: 'Svenja Albrecht',
                gender: 'female',
                de: 'Solche Prägungen sitzen tief, und heute erlebe ich in Unternehmen eine ganz ähnliche Unsicherheit – nur diesmal beim sogenannten Business-Denglisch. In meinen Workshops beobachte ich ständig, dass übertriebene englische Fachwörter gar nicht für Fachkompetenz sorgen, sondern Mitarbeitende verunsichern: Viele nicken in Besprechungen einfach stumm, weil sich niemand traut zu fragen, was ein englischer Modebegriff im konkreten Projekt eigentlich bedeutet.',
                marks: [
                  ['dass übertriebene englische Fachwörter gar nicht für Fachkompetenz sorgen, sondern Mitarbeitende verunsichern', 'answer'],
                  ['weil sich niemand traut zu fragen, was ein englischer Modebegriff im konkreten Projekt eigentlich bedeutet', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Matthias Dorn',
                gender: 'male',
                de: 'Das kann ich aus sprachwissenschaftlicher Sicht gut nachvollziehen. Gleichzeitig warne ich davor, englische Begriffe als Gefahr für die Denkfähigkeit darzustellen. Viel spannender ist, was wir bei Kindern beobachten, die ganz selbstverständlich mit Dialekt zu Hause und Hochdeutsch in der Schule aufwachsen: Dieses ständige bewusste Umschalten zwischen zwei Sprachformen fördert die geistige Flexibilität ganz ähnlich wie frühe Mehrsprachigkeit.',
                marks: [
                  ['Das kann ich aus sprachwissenschaftlicher Sicht gut nachvollziehen', 'trap'],
                  ['Dieses ständige bewusste Umschalten zwischen zwei Sprachformen fördert die geistige Flexibilität ganz ähnlich wie frühe Mehrsprachigkeit', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Winter)',
                gender: 'female',
                de: 'Frau Albrecht, wenn Sie Unternehmen beraten, wie sie dieses Sprachdurcheinander in den Griff bekommen – empfehlen Sie dann feste Regeln, die englische Ausdrücke in internen Dokumenten untersagen?',
                marks: [
                  ['feste Regeln, die englische Ausdrücke in internen Dokumenten untersagen', 'trap'],
                ],
              },
              {
                speaker: 'Svenja Albrecht',
                gender: 'female',
                de: 'Von starren Sprachverboten halte ich gar nichts, die wirken künstlich und erzeugen sofort Widerstand im Team. Viel wirksamer ist ein ganz pragmatischer Schritt: Ein Unternehmen erstellt gemeinsam ein kurzes, verständliches Glossar für die zwanzig wichtigsten Projektbegriffe – egal ob deutsch oder englisch –, damit neue Auszubildende und internationale Kolleginnen sofort dieselbe Sprache sprechen.',
                marks: [
                  ['Von starren Sprachverboten halte ich gar nichts', 'clue'],
                  ['erstellt gemeinsam ein kurzes, verständliches Glossar für die zwanzig wichtigsten Projektbegriffe', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Matthias Dorn',
                gender: 'male',
                de: 'Ein gemeinsames Wörterbuch im Betrieb finde ich klug, weil es Menschen einlädt statt sie zu bevormunden. Genau diese offene Haltung bräuchten wir auch gegenüber regionalen Färbungen.',
                marks: [
                  ['Ein gemeinsames Wörterbuch im Betrieb finde ich klug', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Winter)',
                gender: 'female',
                de: 'Und genau da nehme ich heute auch meine eigene Branche in die Pflicht: Wenn regionale Radio- und Fernsehprogramme wieder häufiger authentische Stimmen mit einer leichten lokalen Klangfarbe ans Mikrofon lassen statt glattgebügeltem Lehrbuchdeutsch, gewinnen wir meiner Überzeugung nach sogar an Glaubwürdigkeit beim Publikum.',
                marks: [
                  ['Wenn regionale Radio- und Fernsehprogramme wieder häufiger authentische Stimmen mit einer leichten lokalen Klangfarbe ans Mikrofon lassen statt glattgebügeltem Lehrbuchdeutsch', 'answer'],
                ],
              },
              {
                speaker: 'Svenja Albrecht',
                gender: 'female',
                de: 'Unbedingt! Gute Kommunikation lebt am Ende nicht von sprachlicher Reinheit, sondern davon, dass sich Menschen ernst genommen und verstanden fühlen.',
                marks: [
                  ['dass sich Menschen ernst genommen und verstanden fühlen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer widerspricht der Prognose, dass regionale Dialekte bald völlig verschwinden werden?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Matthias Dorn (Dialektforscher)' },
                  { key: 'c', label: 'c', text: 'Svenja Albrecht (Kommunikationsberaterin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Frage-vs.-Antwort-Falle',
                  en: 'Questioner vs. responder trap',
                  ne: 'प्रश्न सोध्ने र जवाफ दिने छुट्याउने जाल',
                },
                evidence: 'Dieses Untergangsszenario teile ich überhaupt nicht. ... der Dialekt verschwindet also nicht, er wandelt sich.',
                explain: {
                  en: 'The host only quotes the gloomy headlines. Prof. Dorn rejects that forecast directly, explaining that dialects are evolving into lively regional speech rather than dying out.',
                  ne: 'प्रस्तोताले पत्रिकाको निराशाजनक अनुमान मात्र सुनाएकी हुन्। Prof. Dorn ले यसलाई सिधै अस्वीकार गर्दै भाषिका लोप हुने होइन, नयाँ रूपमा बदलिँदै गएको बताउँछन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer berichtet, sich am Berufsanfang wegen der eigenen regionalen Aussprache verunsichert gefühlt zu haben?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Matthias Dorn (Dialektforscher)' },
                  { key: 'c', label: 'c', text: 'Svenja Albrecht (Kommunikationsberaterin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Überraschung',
                  en: 'Unexpected-host personal story',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'Als ich mit dreiundzwanzig mein erstes Volontariat in einer Hamburger Redaktion antrat, habe ich mich wegen meiner schwäbischen Sprachmelodie regelrecht unsicher gefühlt',
                explain: {
                  en: 'Surprisingly, the host (Frau Winter) tells her own story of feeling self-conscious about her Swabian accent during her first editorial traineeship in Hamburg.',
                  ne: 'अचम्मको कुरा, प्रस्तोता Frau Winter आफैँले २३ वर्षको उमेरमा ह्याम्बर्गको अफिसमा आफ्नो स्वाबियन लवजका कारण असहज महसुस गरेको अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer beobachtet, dass gehäufte englische Modewörter Mitarbeitende in Besprechungen verunsichern?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Matthias Dorn (Dialektforscher)' },
                  { key: 'c', label: 'c', text: 'Svenja Albrecht (Kommunikationsberaterin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Unsicherheit-Doppelung-Falle',
                  en: 'Shared-emotion keyword trap',
                  ne: '“असहजता” शब्द दुई ठाउँमा आउने जाल',
                },
                evidence: 'In meinen Workshops beobachte ich ständig, dass übertriebene englische Fachwörter gar nicht für Fachkompetenz sorgen, sondern Mitarbeitende verunsichern',
                explain: {
                  en: 'Frau Winter talked about personal insecurity over dialect; Svenja Albrecht describes how excessive English corporate buzzwords leave staff unsure and silent in meetings.',
                  ne: 'Frau Winter ले भाषिकाको असहजता बताइन्; मिटिङमा अनावश्यक अंग्रेजी शब्दले कर्मचारीलाई अलमल र असहज बनाउने कुरा Svenja Albrecht ले सुनाएकी छन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer vergleicht den Nutzen des Dialektsprechens bei Kindern mit den Vorteilen früher Mehrsprachigkeit?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Matthias Dorn (Dialektforscher)' },
                  { key: 'c', label: 'c', text: 'Svenja Albrecht (Kommunikationsberaterin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Forschungsbefund-Zuordnung',
                  en: 'Research-insight attribution',
                  ne: 'अनुसन्धानको निष्कर्ष चिन्ने प्रश्न',
                },
                evidence: 'Dieses ständige bewusste Umschalten zwischen zwei Sprachformen fördert die geistige Flexibilität ganz ähnlich wie frühe Mehrsprachigkeit.',
                explain: {
                  en: 'Prof. Dorn highlights that switching daily between dialect at home and Standard German at school boosts children’s mental flexibility much like growing up bilingual.',
                  ne: 'घरमा भाषिका र स्कुलमा मानक जर्मन बीच सधैँ साटासाट गर्दा बच्चाको मानसिक लचकता बहुभाषी हुर्काइजस्तै बढ्छ भन्ने धारणा Prof. Dorn को हो।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer empfiehlt Firmen ein gemeinsames Glossar statt strenger Sprachverbote?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Matthias Dorn (Dialektforscher)' },
                  { key: 'c', label: 'c', text: 'Svenja Albrecht (Kommunikationsberaterin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Agreement vs. originator trap',
                  ne: 'समर्थन गर्ने र मूल सुझाव दिने छुट्याउने जाल',
                },
                evidence: 'Von starren Sprachverboten halte ich gar nichts ... Ein Unternehmen erstellt gemeinsam ein kurzes, verständliches Glossar für die zwanzig wichtigsten Projektbegriffe',
                explain: {
                  en: 'Prof. Dorn briefly praises the idea afterward, but Svenja Albrecht is the one who rejects bans and proposes a shared team glossary of key project terms.',
                  ne: 'Prof. Dorn ले पछि यो विचार राम्रो भने पनि प्रतिबन्धको सट्टा साझा शब्दकोश (Glossar) बनाउने मूल सुझाव Svenja Albrecht को हो।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer plädiert für mehr authentische regionale Stimmen in regionalen Radio- und Fernsehsendungen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Matthias Dorn (Dialektforscher)' },
                  { key: 'c', label: 'c', text: 'Svenja Albrecht (Kommunikationsberaterin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Stimme-Falle',
                  en: 'Late-turn host stance trap',
                  ne: 'अन्तिमतिर प्रस्तोताको धारणा छुटाउने जाल',
                },
                evidence: 'Wenn regionale Radio- und Fernsehprogramme wieder häufiger authentische Stimmen mit einer leichten lokalen Klangfarbe ans Mikrofon lassen statt glattgebügeltem Lehrbuchdeutsch, gewinnen wir meiner Überzeugung nach sogar an Glaubwürdigkeit beim Publikum.',
                explain: {
                  en: 'Near the close of the show, host Frau Winter challenges her own broadcasting industry to let natural regional voices back on air to build audience trust.',
                  ne: 'कार्यक्रमको अन्त्यतिर प्रस्तोता Frau Winter आफैँले क्षेत्रीय रेडियो-टिभीमा प्राकृतिक स्थानीय लवजलाई स्थान दिए श्रोताको विश्वास अझ बढ्छ भन्छिन्।',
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
          'Sie hören einen Vortrag der Psycholinguistin Dr. Miriam Soltani über Mehrsprachigkeit, Denken und persönliche Identität. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'In welchem Rahmen hält Dr. Miriam Soltani ihren Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer geschlossenen Konferenz für Schulbehörden.' },
            { key: 'b', label: 'b', text: 'Im Rahmen einer öffentlichen Ringvorlesung zur Sprachforschung.' },
            { key: 'c', label: 'c', text: 'Bei einer Messe für digitale Übersetzungsprogramme.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Dr. Miriam Soltani',
                gender: 'female',
                de: 'Guten Abend, meine Damen und Herren, ich freue mich sehr, Sie heute Abend im Rahmen unserer öffentlichen Ringvorlesung zur Sprachforschung begrüßen zu dürfen. Zu Beginn möchte ich mit einem hartnäckigen Mythos aufräumen, der Eltern bis heute verunsichert: Noch vor wenigen Jahrzehnten behaupteten selbst manche Ratgeber, frühe Mehrsprachigkeit überfordere kindliche Gehirne und führe zwangsläufig zu dauerhaften Sprachrückständen.',
                marks: [
                  ['öffentlichen Ringvorlesung zur Sprachforschung', 'clue'],
                  ['frühe Mehrsprachigkeit überfordere kindliche Gehirne und führe zwangsläufig zu dauerhaften Sprachrückständen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Miriam Soltani',
                gender: 'female',
                de: 'Langzeitstudien weltweit widerlegen diese Sorge eindeutig. Zwar verteilt sich der frühe Wortschatz bei zweisprachigen Kleinkindern zunächst auf zwei Systeme, doch zusammengenommen kennen sie mindestens genauso viele Begriffe wie einsprachige Gleichaltrige und erreichen im Schulalter problemlos dasselbe Niveau – ohne bleibende Verwirrung oder Verzögerung.',
                marks: [
                  ['Langzeitstudien weltweit widerlegen diese Sorge eindeutig', 'answer'],
                  ['ohne bleibende Verwirrung oder Verzögerung', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Miriam Soltani',
                gender: 'female',
                de: 'Ähnlich falsch beurteilt wird häufig das sogenannte Code-Switching, also das fließende Wechseln zwischen zwei Sprachen innerhalb eines Satzes. Außenstehende halten das manchmal für Faulheit oder mangelnde Konzentration. Unsere Sprachaufnahmen belegen jedoch das genaue Gegenteil: Wer mitten im Satz geschmeidig von Nepali ins Deutsche oder von Türkisch ins Deutsche wechselt, hält die grammatischen Regeln beider Sprachen hochpräzise ein – es ist eine anspruchsvolle sprachliche Fertigkeit, kein Fehler.',
                marks: [
                  ['halten das manchmal für Faulheit oder mangelnde Konzentration', 'trap'],
                  ['hält die grammatischen Regeln beider Sprachen hochpräzise ein – es ist eine anspruchsvolle sprachliche Fertigkeit, kein Fehler', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Miriam Soltani',
                gender: 'female',
                de: 'Besonders faszinierend sind neuere psychologische Versuche zur Frage, wie Sprachen unsere Entscheidungen färben. Wenn Versuchspersonen knifflige moralische oder wirtschaftliche Abwägungen in einer später erlernten Fremdsprache lesen, reagieren sie im Schnitt nüchterner und weniger impulsiv als in ihrer Erstsprache. Der Grund liegt nahe: Die Muttersprache ist von Kindheit an eng mit starken Gefühlen verknüpft, während eine später gelernte Zweitsprache eine gewisse sachliche Distanz schafft.',
                marks: [
                  ['reagieren sie im Schnitt nüchterner und weniger impulsiv als in ihrer Erstsprache', 'answer'],
                  ['während eine später gelernte Zweitsprache eine gewisse sachliche Distanz schafft', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Miriam Soltani',
                gender: 'female',
                de: 'Das erklärt auch ein Erlebnis, von dem fast alle mehrsprachigen Erwachsenen berichten: dass man sich je nach gesprochener Sprache plötzlich ein wenig anders verhält. Natürlich ändert niemand seine Grundpersönlichkeit oder körperlich die Stimmbänder. Vielmehr aktiviert jede Sprache ein eigenes Netz aus Kindheitserinnerungen, Höflichkeitsregeln und sozialen Rollen – im Deutschen formuliert man eine Bitte oft direkter als etwa im Japanischen oder im Nepali.',
                marks: [
                  ['Natürlich ändert niemand seine Grundpersönlichkeit oder körperlich die Stimmbänder', 'trap'],
                  ['aktiviert jede Sprache ein eigenes Netz aus Kindheitserinnerungen, Höflichkeitsregeln und sozialen Rollen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Miriam Soltani',
                gender: 'female',
                de: 'Trotz all dieser Stärken beobachten wir bei vielen Familien ein schmerzhaftes Phänomen: Spätestens im Jugendalter verstummt die Familiensprache oft nach und nach. Das hat weder mit fehlenden Grammatikbüchern noch mit Überforderung durch zwei Schriften zu tun. Entscheidend ist fast immer das gesellschaftliche Umfeld: Wenn Jugendliche erleben, dass ihre Familiensprache außerhalb der eigenen vier Wände nirgendwo geschätzt wird und im Freundeskreis keinen praktischen Nutzen hat, geben sie sie aus Anpassungsdruck leise auf.',
                marks: [
                  ['weder mit fehlenden Grammatikbüchern noch mit Überforderung durch zwei Schriften zu tun', 'trap'],
                  ['dass ihre Familiensprache außerhalb der eigenen vier Wände nirgendwo geschätzt wird und im Freundeskreis keinen praktischen Nutzen hat', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Miriam Soltani',
                gender: 'female',
                de: 'Viele junge Eltern fragen mich deshalb nach der berühmten Regel „Eine Person, eine Sprache“, bei der jeder Elternteil strikt nur eine Sprache mit dem Kind spricht. Dieses Modell bietet im Alltag zwar eine klare Orientierung, ist aber keineswegs das einzige wissenschaftlich wirksame Rezept. Sobald starre Regeln zu künstlichem Stress am Esstisch führen, schaden sie der Sprachfreude mehr, als sie nützen – flexibel gelebte Mischmodelle funktionieren nachweislich genauso gut.',
                marks: [
                  ['Dieses Modell bietet im Alltag zwar eine klare Orientierung', 'clue'],
                  ['keineswegs das einzige wissenschaftlich wirksame Rezept', 'trap'],
                  ['Sobald starre Regeln zu künstlichem Stress am Esstisch führen, schaden sie der Sprachfreude mehr, als sie nützen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Miriam Soltani',
                gender: 'female',
                de: 'Was aber tun, wenn das achtjährige Kind plötzlich auf jede Frage der Mutter nur noch auf Deutsch antwortet? Bitte verfallen Sie weder in strenges Ignorieren noch in sofortiges Aufgeben. Am besten bewährt sich gelassene Konsequenz: Bleiben Sie liebevoll in Ihrer eigenen Familiensprache und öffnen Sie lebendige Sprachräume außerhalb der Elternrolle – etwa durch spannende Hörspiele, regelmäßige Videotelefonate mit Großeltern oder Treffen mit anderen Kindern derselben Sprache.',
                marks: [
                  ['verfallen Sie weder in strenges Ignorieren noch in sofortiges Aufgeben', 'trap'],
                  ['Bleiben Sie liebevoll in Ihrer eigenen Familiensprache und öffnen Sie lebendige Sprachräume außerhalb der Elternrolle – etwa durch spannende Hörspiele, regelmäßige Videotelefonate mit Großeltern oder Treffen mit anderen Kindern derselben Sprache', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Miriam Soltani',
                gender: 'female',
                de: 'Lassen Sie mich mit einem Gedanken schließen, der mir besonders am Herzen liegt: Wir müssen uns endlich vom überholten Ideal einer fehlerfreien, perfekt symmetrischen Zweisprachigkeit verabschieden. Im echten Leben nutzen wir jede Sprache für andere Lebensbereiche – die eine im Beruf, die andere für Lieder und Familie. Und genau diese lebendige Vielfalt macht jede einzelne Sprache zu einem Reichtum für unsere Identität. Herzlichen Dank für Ihr Zuhören.',
                marks: [
                  ['vom überholten Ideal einer fehlerfreien, perfekt symmetrischen Zweisprachigkeit verabschieden', 'trap'],
                  ['nutzen wir jede Sprache für andere Lebensbereiche – die eine im Beruf, die andere für Lieder und Familie. Und genau diese lebendige Vielfalt macht jede einzelne Sprache zu einem Reichtum für unsere Identität', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Welches weit verbreitete Vorurteil über mehrsprachige Kinder widerlegt Dr. Soltani zu Beginn?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass zweisprachige Kinder weniger Interesse an Bilderbüchern zeigen.' },
                  { key: 'b', label: 'b', text: 'Dass frühe Mehrsprachigkeit zu bleibender Verwirrung und Sprachrückständen führt.' },
                  { key: 'c', label: 'c', text: 'Dass Kinder im Vorschulalter grundsätzlich nur eine Schrift erlernen können.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Mythos-Widerlegung-Falle',
                  en: 'Debunked-myth check',
                  ne: 'भ्रम खण्डन चिन्ने प्रश्न',
                },
                evidence: 'frühe Mehrsprachigkeit überfordere kindliche Gehirne und führe zwangsläufig zu dauerhaften Sprachrückständen. ... Langzeitstudien weltweit widerlegen diese Sorge eindeutig.',
                explain: {
                  en: 'She starts by refuting the old claim that early multilingualism overwhelms young brains and causes permanent confusion or language delays.',
                  ne: 'बाल्यकालको बहुभाषिकताले दिमाग अलमलमा पार्छ र सधैँका लागि भाषा विकास पछाडि पार्छ भन्ने पुरानो भ्रमलाई उनले सुरुमै खण्डन गरेकी छन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Wie bewertet die Referentin das Wechseln zwischen zwei Sprachen innerhalb eines Satzes („Code-Switching“)?',
                options: [
                  { key: 'a', label: 'a', text: 'Als Bequemlichkeit, die zu grammatischen Fehlern führt.' },
                  { key: 'b', label: 'b', text: 'Als Zeichen mangelnder Konzentration bei Jugendlichen.' },
                  { key: 'c', label: 'c', text: 'Als anspruchsvolle Fähigkeit, bei der beide Grammatiken genau beachtet werden.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Außenstehende-vs.-Forschung-Falle',
                  en: 'Outsider-view vs. research trap',
                  ne: 'बाहिरी धारणा र अनुसन्धानको फरक जाल',
                },
                evidence: 'Wer mitten im Satz geschmeidig von Nepali ins Deutsche oder von Türkisch ins Deutsche wechselt, hält die grammatischen Regeln beider Sprachen hochpräzise ein – es ist eine anspruchsvolle sprachliche Fertigkeit, kein Fehler.',
                explain: {
                  en: 'Laziness and poor focus are only what outsiders assume. Research recordings prove code-switchers follow the grammar rules of both languages precisely.',
                  ne: 'अल्छी वा ध्यान नपुगेको भन्ने त बाहिरी मान्छेको अनुमान मात्र हो। अनुसन्धानअनुसार दुई भाषा मिसाएर बोल्दा दुवै भाषाको व्याकरण सूक्ष्म रूपमा पालना गरिएको हुन्छ।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Was zeigen psychologische Experimente zu Entscheidungen in einer später gelernten Fremdsprache?',
                options: [
                  { key: 'a', label: 'a', text: 'Menschen wägen in der Fremdsprache oft sachlicher und weniger gefühlsbetont ab.' },
                  { key: 'b', label: 'b', text: 'Menschen treffen in der Fremdsprache deutlich impulsivere Urteile.' },
                  { key: 'c', label: 'c', text: 'Menschen verstehen moralische Konflikte in einer Zweitsprache nicht genau.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-direction trap',
                  ne: 'उल्टो नतिजाको जाल',
                },
                evidence: 'reagieren sie im Schnitt nüchterner und weniger impulsiv als in ihrer Erstsprache. ... während eine später gelernte Zweitsprache eine gewisse sachliche Distanz schafft.',
                explain: {
                  en: 'Because a later-learned language has fewer childhood emotional ties, people evaluate tough decisions more calmly and less impulsively than in their native tongue.',
                  ne: 'पछि सिकेको भाषामा बाल्यकालको जस्तो तीव्र भावना नजोडिने भएकाले मान्छेहरू आवेगमा नआई अलि बढी व्यावहारिक र तटस्थ भएर निर्णय गर्छन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Warum erleben sich viele mehrsprachige Menschen je nach Sprache leicht verändert?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil jede Sprache die Stimmbänder körperlich unterschiedlich formt.' },
                  { key: 'b', label: 'b', text: 'Weil jede Sprache eigene Erinnerungen, Höflichkeitsformen und soziale Rollen aktiviert.' },
                  { key: 'c', label: 'c', text: 'Weil Mehrsprachige in jeder Sprache ihre Grundpersönlichkeit wechseln.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Erklärungen-Falle',
                  en: 'Ruled-out causes trap',
                  ne: 'अस्वीकार गरिएका कारणको जाल',
                },
                evidence: 'Vielmehr aktiviert jede Sprache ein eigenes Netz aus Kindheitserinnerungen, Höflichkeitsregeln und sozialen Rollen',
                explain: {
                  en: 'She explicitly rules out changing one’s core personality or physical vocal cords; each language activates its own memories, politeness norms, and social roles.',
                  ne: 'उनले मूल स्वभाव वा स्वरनली बदलिने कुरा नकारेकी छन्; हरेक भाषाले फरक स्मृति, शिष्टाचारका नियम र सामाजिक भूमिका जगाउने भएकाले यस्तो अनुभूति हुन्छ।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Was sieht Dr. Soltani als Hauptgrund dafür, dass Jugendliche ihre Familiensprache oft aufgeben?',
                options: [
                  { key: 'a', label: 'a', text: 'Mangelnde Anerkennung und fehlenden praktischen Nutzen außerhalb der Wohnung.' },
                  { key: 'b', label: 'b', text: 'Die geistige Überlastung durch das Erlernen zweier verschiedener Schriftsysteme.' },
                  { key: 'c', label: 'c', text: 'Den Mangel an kostenlosen Grammatikbüchern in öffentlichen Bibliotheken.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Weder-noch-Falle',
                  en: 'Neither-nor elimination trap',
                  ne: '“weder … noch” नकारको जाल',
                },
                evidence: 'Wenn Jugendliche erleben, dass ihre Familiensprache außerhalb der eigenen vier Wände nirgendwo geschätzt wird und im Freundeskreis keinen praktischen Nutzen hat, geben sie sie aus Anpassungsdruck leise auf.',
                explain: {
                  en: 'She rules out missing grammar books and two scripts (“weder … noch”). Teens drop their heritage language mainly when it gets no appreciation or practical role outside the home.',
                  ne: 'व्याकरण किताबको कमी र दुई लिपिको बोझ दुवैलाई उनले नकारेकी छन्। घरबाहिर सम्मान र व्यावहारिक उपयोग नपाउँदा किशोरकिशोरीले घरायसी भाषा छोड्न थाल्छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wie beurteilt die Forscherin die Methode „Eine Person, eine Sprache“?',
                options: [
                  { key: 'a', label: 'a', text: 'Als die einzige wissenschaftlich nachgewiesene Form erfolgreicher Erziehung.' },
                  { key: 'b', label: 'b', text: 'Als grundsätzlich schädlich für die emotionale Nähe zwischen Eltern und Kindern.' },
                  { key: 'c', label: 'c', text: 'Als mögliche Orientierung, die jedoch keinen starren Druck erzeugen sollte.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Differenzierungs-Falle',
                  en: 'Nuance vs. extreme trap',
                  ne: 'सन्तुलित धारणा र चरम दाबीको जाल',
                },
                evidence: 'Dieses Modell bietet im Alltag zwar eine klare Orientierung, ist aber keineswegs das einzige wissenschaftlich wirksame Rezept. Sobald starre Regeln zu künstlichem Stress am Esstisch führen, schaden sie der Sprachfreude',
                explain: {
                  en: 'It is neither the only proven method nor harmful in itself: it gives helpful structure, as long as parents keep it relaxed and avoid rigid table-time stress.',
                  ne: 'यो एकमात्र सही विधि पनि होइन र आफैँमा हानिकारक पनि होइन — यसले स्पष्ट दिशा दिन्छ तर कडा दबाब र तनाव सिर्जना गर्नु हुँदैन।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welchen Rat gibt Dr. Soltani Eltern, wenn ihr Kind plötzlich nur noch auf Deutsch antwortet?',
                options: [
                  { key: 'a', label: 'a', text: 'So zu tun, als verstehe man das Kind auf Deutsch überhaupt nicht.' },
                  { key: 'b', label: 'b', text: 'Ruhig weiter die Familiensprache sprechen und lebendige Kontakte in dieser Sprache fördern.' },
                  { key: 'c', label: 'c', text: 'Konflikte vermeiden und zu Hause komplett auf Deutsch wechseln.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zwei-Extreme-Falle',
                  en: 'Two-extremes elimination trap',
                  ne: 'दुई चरम उपाय हटाउने जाल',
                },
                evidence: 'Bleiben Sie liebevoll in Ihrer eigenen Familiensprache und öffnen Sie lebendige Sprachräume außerhalb der Elternrolle – etwa durch spannende Hörspiele, regelmäßige Videotelefonate mit Großeltern oder Treffen mit anderen Kindern derselben Sprache.',
                explain: {
                  en: 'She advises against both strict ignoring and giving up completely. Parents should calmly stay in their heritage language and add lively contacts like audio plays, grandparents, and peers.',
                  ne: 'बच्चालाई बेवास्ता गर्नु र तुरुन्त हार मान्नु दुवै गलत हो; मायालु ढंगले आफ्नै भाषा बोलिरहने र हजुरबुबा-हजुरआमा वा साथीहरूसँग बोल्ने जीवन्त अवसर बनाइदिने सल्लाह छ।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welche Schlussbotschaft betont Dr. Soltani am Ende ihres Vortrags über Mehrsprachigkeit?',
                options: [
                  { key: 'a', label: 'a', text: 'Mehrsprachigkeit ist auch dann wertvoll, wenn jede Sprache unterschiedliche Aufgaben im Alltag erfüllt.' },
                  { key: 'b', label: 'b', text: 'Echte Mehrsprachigkeit setzt fehlerfreie Beherrschung beider Sprachen auf gleichem Niveau voraus.' },
                  { key: 'c', label: 'c', text: 'Sprachen sollten im Beruf und in der Familie möglichst streng nach demselben Muster genutzt werden.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verworfenes-Ideal-Falle',
                  en: 'Rejected-ideal trap',
                  ne: 'अस्वीकार गरिएको आदर्शको जाल',
                },
                evidence: 'Wir müssen uns endlich vom überholten Ideal einer fehlerfreien, perfekt symmetrischen Zweisprachigkeit verabschieden. Im echten Leben nutzen wir jede Sprache für andere Lebensbereiche – die eine im Beruf, die andere für Lieder und Familie.',
                explain: {
                  en: 'She explicitly discards the outdated myth of flawless, identical mastery in every language: real multilingualism enriches identity precisely because each language serves different parts of life.',
                  ne: 'सबै भाषा बराबर र त्रुटिरहित हुनुपर्छ भन्ने पुरानो सोच छाड्नुपर्छ; कामका लागि एउटा र परिवार-संस्कृतिका लागि अर्को भाषा चल्नु नै बहुभाषिकताको वास्तविक सम्पत्ति हो।',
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
          'Sie lesen in einem Berufs- und Sprachblog vier Beiträge zum Thema „Englisch und Anglizismen im deutschen Berufsalltag – hilfreiche Brücke oder unnötige Hürde?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person arbeitet in einem Softwareunternehmen mit internationaler Projektsprache Englisch?',
          options: [
            { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
            { key: 'b', label: 'b', text: 'Holger Breitenbach' },
            { key: 'c', label: 'c', text: 'Mirja Hoffmann' },
            { key: 'd', label: 'd', text: 'Faruk Demir' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Englisch und Anglizismen im Berufsdeutsch',
            cards: [
              {
                key: 'a',
                title: 'Lakshmi Shrestha (27, Projektkoordinatorin in einem Softwareunternehmen)',
                meta: 'Sprachforum Beruf · vor 2 Stunden',
                de: 'In meinem Münchner Softwareunternehmen arbeiten Entwicklerinnen aus sechzehn Ländern zusammen, und Englisch ist unsere offizielle Projektsprache. Für neue Fachkräfte aus dem Ausland – mich eingeschlossen, als ich frisch aus Kathmandu kam – ist das ein gewaltiger Vorteil, weil man vom ersten Arbeitstag an fachlich mitreden kann, bevor das eigene Deutsch perfekt sitzt. Trotzdem habe ich nach einigen Monaten eine stille Kehrseite erlebt: Sobald in der Kaffeepause oder beim Betriebsausflug privat geplaudert wird, wechseln fast alle sofort ins Deutsche, sodass man ohne solide Deutschkenntnisse sozial leicht am Rand stehen bleibt. Statt Englisch einfach als dauerhaften Ersatz zu betrachten, sollten Unternehmen neuen internationalen Kräften bezahlten Deutschunterricht innerhalb der regulären Arbeitszeit anbieten.',
                marks: [
                  ['Englisch ist unsere offizielle Projektsprache', 'clue'],
                  ['weil man vom ersten Arbeitstag an fachlich mitreden kann, bevor das eigene Deutsch perfekt sitzt', 'answer'],
                  ['Sobald in der Kaffeepause oder beim Betriebsausflug privat geplaudert wird, wechseln fast alle sofort ins Deutsche, sodass man ohne solide Deutschkenntnisse sozial leicht am Rand stehen bleibt', 'answer'],
                  ['bezahlten Deutschunterricht innerhalb der regulären Arbeitszeit anbieten', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Holger Breitenbach (56, Werkstattleiter im mittelständischen Maschinenbau)',
                meta: 'Sprachforum Beruf · gestern',
                de: 'Als vor zwei Jahren eine neue Geschäftsführung unseren Betrieb übernahm, wimmelten selbst alltägliche Hallenprotokolle plötzlich von Ausdrücken wie „Shopfloor-Briefing“, „Troubleshooting“ und „Best-Practice-Review“. Mich ärgert vor allem, was das mit unserem Team macht: Mehrere äußerst erfahrene Facharbeiter, die in der Schule nie Wirtschaftsenglisch hatten, halten sich in Besprechungen seither spürbar zurück, weil sie sich vor den jüngeren Managern keine Blöße geben wollen – obwohl gerade sie die Anlagen in- und auswendig kennen. Fairerweise muss ich allerdings zugeben, dass einheitliche englische Fehlermeldungen auf den digitalen Steuerungsdisplays unserer Maschinen im internationalen Kundenservice enorm hilfreich sind, weil Techniker weltweit dieselbe Anzeige lesen.',
                marks: [
                  ['wimmelten selbst alltägliche Hallenprotokolle plötzlich von Ausdrücken', 'clue'],
                  ['halten sich in Besprechungen seither spürbar zurück, weil sie sich vor den jüngeren Managern keine Blöße geben wollen', 'answer'],
                  ['dass einheitliche englische Fehlermeldungen auf den digitalen Steuerungsdisplays unserer Maschinen im internationalen Kundenservice enorm hilfreich sind', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Mirja Hoffmann (34, Werbetexterin und Sprachberaterin)',
                meta: 'Sprachforum Beruf · vor 2 Tagen',
                de: 'Die regelmäßige Aufregung über den angeblichen Untergang der deutschen Sprache lässt mich ziemlich kalt. Schließlich hat das Deutsche über Jahrhunderte hinweg tausende Wörter aus dem Lateinischen und Französischen aufgenommen – von „Fenster“ bis „Büro“ – und ist daran nicht ärmer, sondern vielfältiger geworden. Was mich beruflich hingegen tatsächlich stört, sind hohle Scheinanglizismen und gekünstelte Werbesprüche wie „Public Viewing“ oder „Body Bag“, die zwar schick klingen sollen, bei englischen Muttersprachlern aber regelmäßig für verblüffte Rückfragen oder Missverständnisse sorgen. Gute Berufssprache misst sich nicht an der Anzahl deutscher Wörter, sondern an gedanklicher Klarheit für das jeweilige Publikum.',
                marks: [
                  ['hat das Deutsche über Jahrhunderte hinweg tausende Wörter aus dem Lateinischen und Französischen aufgenommen', 'answer'],
                  ['hohle Scheinanglizismen und gekünstelte Werbesprüche wie „Public Viewing“ oder „Body Bag“, die zwar schick klingen sollen, bei englischen Muttersprachlern aber regelmäßig für verblüffte Rückfragen oder Missverständnisse sorgen', 'answer'],
                  ['misst sich nicht an der Anzahl deutscher Wörter, sondern an gedanklicher Klarheit', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Faruk Demir (41, Teamleiter im Kundenservice einer Krankenkasse)',
                meta: 'Sprachforum Beruf · vor 4 Tagen',
                de: 'Im täglichen Kontakt mit älteren Versicherten erlebe ich ganz konkret, wo gedankenlose Anglizismen echten Schaden anrichten. Als unsere Kasse auf Schreiben und in der App plötzlich Begriffe wie „Service-Point“, „Check-up-Reminder“ und „Bonus-Tracking“ druckte, riefen täglich dutzende verärgerte Mitglieder an, weil sie nicht mehr wussten, welche Unterlagen gefragt waren. Vor einem halben Jahr starteten wir deshalb ein internes Klartext-Projekt und ersetzten fast alle Modewörter in Kundenbriefen durch klare deutsche Begriffe – prompt gingen die Beschwerden an unserer Hotline spürbar zurück. Trotz dieser guten Erfahrung halte ich ein strenges gesetzliches Anglizismenverbot mit Bußgeldern jedoch für völlig verfehlt; kluge freiwillige Leitlinien erreichen viel mehr.',
                marks: [
                  ['starteten wir deshalb ein internes Klartext-Projekt und ersetzten fast alle Modewörter in Kundenbriefen durch klare deutsche Begriffe – prompt gingen die Beschwerden an unserer Hotline spürbar zurück', 'answer'],
                  ['halte ich ein strenges gesetzliches Anglizismenverbot mit Bußgeldern jedoch für völlig verfehlt; kluge freiwillige Leitlinien erreichen viel mehr', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer kritisiert englisch klingende Modewörter, die selbst englische Muttersprachler ratlos machen?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Holger Breitenbach' },
              { key: 'c', label: 'c', text: 'Mirja Hoffmann' },
              { key: 'd', label: 'd', text: 'Faruk Demir' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Modewörter-Doppelung (b, c & d)',
              en: 'Buzzword-critique split (b, c & d)',
              ne: 'फेसनेबल शब्दको आलोचना छुट्याउने जाल',
            },
            evidence: 'hohle Scheinanglizismen und gekünstelte Werbesprüche wie „Public Viewing“ oder „Body Bag“, die zwar schick klingen sollen, bei englischen Muttersprachlern aber regelmäßig für verblüffte Rückfragen oder Missverständnisse sorgen.',
            explain: {
              en: 'Holger and Faruk also dislike buzzwords, but only Mirja Hoffmann points out pseudo-Anglicisms like “Public Viewing” that baffle even native English speakers.',
              ne: 'Holger र Faruk लाई पनि अनावश्यक अंग्रेजी शब्द मन पर्दैन, तर अंग्रेजी मातृभाषीसमेत अलमलिने नक्कली अंग्रेजी शब्द (“Scheinanglizismen”) को आलोचना Mirja Hoffmann ले गरेकी छन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer berichtet, dass der Ersatz englischer Begriffe in Kundenbriefen zu weniger Beschwerden führte?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Holger Breitenbach' },
              { key: 'c', label: 'c', text: 'Mirja Hoffmann' },
              { key: 'd', label: 'd', text: 'Faruk Demir' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Kundenservice-Kontext',
              en: 'Customer-service outcome match',
              ne: 'ग्राहक सेवाको नतिजा चिन्ने प्रश्न',
            },
            evidence: 'starteten wir deshalb ein internes Klartext-Projekt und ersetzten fast alle Modewörter in Kundenbriefen durch klare deutsche Begriffe – prompt gingen die Beschwerden an unserer Hotline spürbar zurück.',
            explain: {
              en: 'Faruk Demir describes his health insurer’s plain-German project, which replaced English buzzwords in member letters and immediately lowered hotline complaints.',
              ne: 'Faruk Demir ले ग्राहकका पत्रबाट अंग्रेजी फेसनेबल शब्द हटाएर स्पष्ट जर्मन राखेपछि हटलाइनमा गुनासो तुरुन्तै घटेको अनुभव लेखेका छन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer bedauert, dass langjährige Fachkräfte wegen englischer Ausdrücke in Meetings stiller geworden sind?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Holger Breitenbach' },
              { key: 'c', label: 'c', text: 'Mirja Hoffmann' },
              { key: 'd', label: 'd', text: 'Faruk Demir' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Altersgruppe-Falle (b vs. d)',
              en: 'Older-staff vs. older-customers trap',
              ne: 'पुराना कर्मचारी र वृद्ध ग्राहक छुट्याउने जाल',
            },
            evidence: 'Mehrere äußerst erfahrene Facharbeiter, die in der Schule nie Wirtschaftsenglisch hatten, halten sich in Besprechungen seither spürbar zurück, weil sie sich vor den jüngeren Managern keine Blöße geben wollen',
            explain: {
              en: 'Faruk talks about older insurance customers, whereas Holger Breitenbach sees experienced factory workers holding back in meetings to avoid embarrassment.',
              ne: 'Faruk ले वृद्ध ग्राहकको कुरा गरेका छन्; अनुभवी कामदारहरू मिटिङमा कम बोल्न थालेको गुनासो Holger Breitenbach को हो।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer hebt hervor, dass Englisch im Betrieb internationalen Neuzugängen den sofortigen fachlichen Einstieg erleichtert?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Holger Breitenbach' },
              { key: 'c', label: 'c', text: 'Mirja Hoffmann' },
              { key: 'd', label: 'd', text: 'Faruk Demir' },
            ],
            answer: 'a',
            trapTag: {
              de: 'International-Stichwort-Falle (a vs. b)',
              en: 'International-keyword split (a vs. b)',
              ne: '“अन्तर्राष्ट्रिय” शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'Für neue Fachkräfte aus dem Ausland – mich eingeschlossen, als ich frisch aus Kathmandu kam – ist das ein gewaltiger Vorteil, weil man vom ersten Arbeitstag an fachlich mitreden kann, bevor das eigene Deutsch perfekt sitzt.',
            explain: {
              en: 'Holger mentions international service technicians on machines, while Lakshmi Shrestha highlights how English lets newly arrived foreign specialists contribute from day one.',
              ne: 'Holger ले मेसिनको प्राविधिक सन्देशको कुरा गरेका छन्; विदेशबाट आएका नयाँ कर्मचारीले पहिलो दिनदेखि नै काममा भाग लिन पाउने फाइदा लक्ष्मी श्रेष्ठले बताएकी छन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer spricht sich trotz eigener Kritik an Anglizismen gegen gesetzliche Sprachverbote aus?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Holger Breitenbach' },
              { key: 'c', label: 'c', text: 'Mirja Hoffmann' },
              { key: 'd', label: 'd', text: 'Faruk Demir' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Kritik-vs.-Gesetz-Falle (c vs. d)',
              en: 'Relaxed-attitude vs. anti-law trap',
              ne: 'नरम विचार र कानुनी प्रतिबन्ध विरोध छुट्याउने',
            },
            evidence: 'Trotz dieser guten Erfahrung halte ich ein strenges gesetzliches Anglizismenverbot mit Bußgeldern jedoch für völlig verfehlt; kluge freiwillige Leitlinien erreichen viel mehr.',
            explain: {
              en: 'Mirja stays relaxed about language change in general, but Faruk Demir explicitly rejects legal bans with fines and favors voluntary guidelines.',
              ne: 'Mirja भाषा परिवर्तनप्रति शान्त छिन्, तर जरिवानासहितको कानुनी प्रतिबन्ध गलत हो र स्वेच्छिक मार्गदर्शन राम्रो हुन्छ भनेर स्पष्ट लेख्ने Faruk Demir हुन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer verweist darauf, dass das Deutsche schon früher zahllose Wörter aus anderen europäischen Sprachen übernommen hat?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Holger Breitenbach' },
              { key: 'c', label: 'c', text: 'Mirja Hoffmann' },
              { key: 'd', label: 'd', text: 'Faruk Demir' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Sprachgeschichte-Paraphrase',
              en: 'Language-history paraphrase',
              ne: 'भाषाको इतिहास चिन्ने प्रश्न',
            },
            evidence: 'Schließlich hat das Deutsche über Jahrhunderte hinweg tausende Wörter aus dem Lateinischen und Französischen aufgenommen – von „Fenster“ bis „Büro“ – und ist daran nicht ärmer, sondern vielfältiger geworden.',
            explain: {
              en: 'Mirja Hoffmann cites centuries of Latin and French loanwords (“Fenster”, “Büro”) to argue that borrowing enriches German.',
              ne: 'जर्मन भाषाले शताब्दियौँदेखि ल्याटिन र फ्रेन्च भाषाबाट हजारौँ शब्द लिएर झन् धनी भएको उदाहरण Mirja Hoffmann ले दिएकी छन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer weist darauf hin, dass man ohne Deutschkenntnisse bei privaten Gesprächen am Arbeitsplatz leicht ausgeschlossen wirkt?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Holger Breitenbach' },
              { key: 'c', label: 'c', text: 'Mirja Hoffmann' },
              { key: 'd', label: 'd', text: 'Faruk Demir' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ausgrenzung-Spiegel-Falle (a vs. b)',
              en: 'Exclusion-direction swap (a vs. b)',
              ne: 'बहिष्करणको दिशा छुट्याउने जाल',
            },
            evidence: 'Sobald in der Kaffeepause oder beim Betriebsausflug privat geplaudert wird, wechseln fast alle sofort ins Deutsche, sodass man ohne solide Deutschkenntnisse sozial leicht am Rand stehen bleibt.',
            explain: {
              en: 'Holger describes German speakers feeling left out by English in meetings; Lakshmi describes the reverse: non-German speakers feeling left out during informal German coffee-break chats.',
              ne: 'Holger ले मिटिङमा अंग्रेजीका कारण जर्मनहरू पछि परेको बताए; चिया ब्रेकको अनौपचारिक गफमा जर्मन नजान्नेहरू अलगिन सक्ने कुरा लक्ष्मी श्रेष्ठले उठाएकी छन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer erkennt den praktischen Nutzen standardisierter englischer Meldungen an technischen Geräten an?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Holger Breitenbach' },
              { key: 'c', label: 'c', text: 'Mirja Hoffmann' },
              { key: 'd', label: 'd', text: 'Faruk Demir' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Einräumung-am-Textende-Falle',
              en: 'End-of-post concession trap',
              ne: 'अनुच्छेदको अन्त्यमा आएको सहमतिको जाल',
            },
            evidence: 'Fairerweise muss ich allerdings zugeben, dass einheitliche englische Fehlermeldungen auf den digitalen Steuerungsdisplays unserer Maschinen im internationalen Kundenservice enorm hilfreich sind',
            explain: {
              en: 'Despite criticizing management jargon, Holger Breitenbach concedes at the end that uniform English error codes on machine displays help technicians worldwide.',
              ne: 'व्यवस्थापनको अंग्रेजी शैलीको आलोचना गरे पनि मेसिनको स्क्रिनमा देखिने एकरूप अंग्रेजी सन्देश विश्वभरका प्राविधिकका लागि उपयोगी रहेको Holger Breitenbach ले स्वीकारेका छन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer wünscht sich von Firmen bezahlte Deutschkurse während der regulären Arbeitszeit?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Holger Breitenbach' },
              { key: 'c', label: 'c', text: 'Mirja Hoffmann' },
              { key: 'd', label: 'd', text: 'Faruk Demir' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Konkreter-Lösungsvorschlag',
              en: 'Concrete policy-proposal match',
              ne: 'ठोस समाधान प्रस्ताव चिन्ने प्रश्न',
            },
            evidence: 'sollten Unternehmen neuen internationalen Kräften bezahlten Deutschunterricht innerhalb der regulären Arbeitszeit anbieten.',
            explain: {
              en: 'Lakshmi Shrestha finishes her post by proposing employer-funded German classes during normal working hours so English does not become a permanent social barrier.',
              ne: 'नयाँ अन्तर्राष्ट्रिय कर्मचारीलाई कामकै समयभित्र तलबसहित जर्मन कक्षा दिनुपर्छ भन्ने ठोस प्रस्ताव लक्ष्मी श्रेष्ठले राखेकी छन्।',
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
          'Sie lesen in einer Wochenzeitung einen Artikel über die Zukunft regionaler Dialekte im deutschsprachigen Raum. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Über viele Jahrzehnte hinweg schien das Schicksal der regionalen Mundarten in Deutschland besiegelt.“ → bereitet die historischen Gründe im nächsten Satz vor',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Zwischen Verlust und neuem Boom: Warum Dialekte wieder im Trend liegen',
            subhead: 'Jahrzehntelang galten regionale Mundarten in Schulen als Hindernis – heute erleben sie auf Bühnen, in Podcasts und im Alltag eine erstaunliche Renaissance',
            paragraphs: [
              {
                de: 'Über viele Jahrzehnte hinweg schien das Schicksal der regionalen Mundarten in Deutschland besiegelt. Durch höhere berufliche Mobilität, überregionales Fernsehen und strenge Sprachnormen in Schulen vermieden viele Eltern bewusst den eigenen Dialekt, weil sie berufliche Nachteile für ihre Kinder befürchteten. [10] Statt sich für ihre sprachliche Herkunft zu schämen, entdecken immer mehr junge Menschen heute wieder den besonderen Klang ihrer Region als Ausdruck von Persönlichkeit.',
                marks: [
                  ['vermieden viele Eltern bewusst den eigenen Dialekt', 'clue'],
                  ['Statt sich für ihre sprachliche Herkunft zu schämen, entdecken immer mehr junge Menschen heute wieder den besonderen Klang ihrer Region', 'answer'],
                ],
              },
              {
                de: 'Gestützt wird dieser Stimmungswandel von der modernen Sprachforschung, die alte Vorurteile gründlich korrigiert hat. Früher hieß es oft, wer zu Hause Bairisch, Sächsisch oder Plattdeutsch spreche, tue sich im Deutschunterricht zwangsläufig schwerer mit der Rechtschreibung. [11] Diese Befunde widerlegen endgültig die Vorstellung, dass regionale Sprechweisen den schulischen Erfolg bremsen würden.',
                marks: [
                  ['tue sich im Deutschunterricht zwangsläufig schwerer mit der Rechtschreibung', 'trap'],
                  ['Diese Befunde widerlegen endgültig die Vorstellung', 'answer'],
                ],
              },
              {
                de: 'Einen kräftigen Schub verdankt das neue Selbstbewusstsein nicht zuletzt der Popkultur und den sozialen Medien. Mundart-Bands füllen große Konzerthallen, und auf Videoplattformen erreichen kurze Alltags-Sketche auf Schwäbisch, Kölsch oder Hessisch hunderttausende Zuschauerinnen. [12] Gerade weil der Dialekt dort spielerisch, ironisch und ohne verstaubte Heimatromantik auftritt, wirkt er auf Teenager plötzlich wieder ausgesprochen modern.',
                marks: [
                  ['auf Videoplattformen erreichen kurze Alltags-Sketche auf Schwäbisch, Kölsch oder Hessisch hunderttausende Zuschauerinnen', 'clue'],
                  ['Gerade weil der Dialekt dort spielerisch, ironisch und ohne verstaubte Heimatromantik auftritt', 'answer'],
                ],
              },
              {
                de: 'Ein genauerer Blick auf die Sprachkarte zeigt jedoch markante geografische Unterschiede. Während im süddeutschen Raum, in Österreich und erst recht in der deutschsprachigen Schweiz der Dialekt quer durch alle Berufsgruppen und Generationen lebendig bleibt, sieht die Lage nördlich der Mittelgebirge ganz anders aus. [13] Viele klassische Ortsdialekte im Norden sind deshalb heute kaum noch im täglichen Straßenbild zu hören, sondern überleben vor allem als leichte regionale Färbung des Hochdeutschen.',
                marks: [
                  ['sieht die Lage nördlich der Mittelgebirge ganz anders aus', 'clue'],
                  ['Viele klassische Ortsdialekte im Norden sind deshalb heute kaum noch im täglichen Straßenbild zu hören', 'answer'],
                ],
              },
              {
                de: 'Um besonders gefährdete Sprachen wie das Niederdeutsche oder das Sorbische zu schützen, setzen Bundesländer und Kommunen verstärkt auf gezielte Förderprogramme. Es entstehen zweisprachige Ortsschilder, Mundart-Theater für Kinder sowie freiwillige Arbeitsgemeinschaften an Grundschulen. [14] Ohne lebendige Gespräche am familiären Küchentisch und unter Gleichaltrigen droht selbst die liebevollste Schulstunde langfristig nur ein museales Pflichtprogramm zu bleiben.',
                marks: [
                  ['setzen Bundesländer und Kommunen verstärkt auf gezielte Förderprogramme', 'clue'],
                  ['Ohne lebendige Gespräche am familiären Küchentisch und unter Gleichaltrigen', 'answer'],
                ],
              },
              {
                de: 'Letztlich spiegelt die neue Freude an regionaler Sprache auch ein tiefes Bedürfnis in einer stark globalisierten Welt wider. Wer beruflich täglich internationale Konferenzen auf Englisch führt und ständig zwischen Städten pendelt, sucht oft ganz bewusst nach vertrauten sprachlichen Wurzeln. [15] So zeigt sich eindrucksvoll, dass regionale Verbundenheit und Weltoffenheit keine Gegensätze sind, sondern sich gegenseitig bereichern können.',
                marks: [
                  ['sucht oft ganz bewusst nach vertrauten sprachlichen Wurzeln', 'clue'],
                  ['dass regionale Verbundenheit und Weltoffenheit keine Gegensätze sind', 'answer'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Fachleute betonen jedoch, dass staatliche Projekte allein eine bedrohte Sprache niemals retten können.',
              },
              {
                key: 'b',
                de: 'Damit lösen sich regionale Redewendungen erstmals aus dem engen Umfeld traditioneller Trachtenvereine und erobern die digitale Jugendkultur.',
              },
              {
                key: 'c',
                de: 'Bereits Ende des neunzehnten Jahrhunderts einigten sich deutsche Verlage auf einheitliche Regeln für die gedruckte Rechtschreibung.',
              },
              {
                key: 'd',
                de: 'Seit einigen Jahren zeichnet sich jedoch ein überraschender Gegentrend ab.',
              },
              {
                key: 'e',
                de: 'Auf internationalen Flughäfen werden Durchsagen aus Sicherheitsgründen deshalb fast immer zweisprachig ausgestrahlt.',
              },
              {
                key: 'f',
                de: 'Gerade Menschen mit mehreren Sprachen im Gepäck schätzen den Dialekt als warmes Stück Heimat ohne Abschottung.',
              },
              {
                key: 'g',
                de: 'Neuere Untersuchungen zeigen hingegen, dass Kinder, die zwischen Dialekt und Standardsprache wechseln, oft ein besonders feines Sprachgefühl entwickeln.',
              },
              {
                key: 'h',
                de: 'Dort hat sich das Standarddeutsche im zwanzigsten Jahrhundert deutlich schneller und vollständiger durchgesetzt.',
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
              de: 'Kontrast-Brücke („jedoch … Gegentrend“)',
              en: 'Contrast-pivot bridge',
              ne: 'विपरीत मोड जोड्ने पुल',
            },
            evidence: 'vermieden viele Eltern bewusst den eigenen Dialekt, weil sie berufliche Nachteile für ihre Kinder befürchteten. [10] Statt sich für ihre sprachliche Herkunft zu schämen, entdecken immer mehr junge Menschen heute wieder den besonderen Klang ihrer Region',
            explain: {
              en: 'Sentence d (“Seit einigen Jahren zeichnet sich jedoch ein überraschender Gegentrend ab”) pivots cleanly from decades of dialect decline to young people rediscovering regional speech.',
              ne: 'वाक्य d (“अचम्मको विपरीत प्रवृत्ति देखिन थालेको छ”) ले दशकौँको गिरावटलाई लगत्तै आउने युवाहरूको नयाँ चासोसँग ठ्याक्कै जोड्छ।',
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
              de: 'Referenz-Anker („Diese Befunde“)',
              en: 'Pronoun-anchor lock (“Diese Befunde”)',
              ne: 'सर्वनाम संकेत मिलान (“Diese Befunde”)',
            },
            evidence: 'tue sich im Deutschunterricht zwangsläufig schwerer mit der Rechtschreibung. [11] Diese Befunde widerlegen endgültig die Vorstellung',
            explain: {
              en: 'Sentence g introduces “Neuere Untersuchungen” showing children who switch between dialect and standard German gain strong language sensitivity — directly anchoring “Diese Befunde” right after [11].',
              ne: 'वाक्य g मा “नयाँ अध्ययनहरू” ले भाषिका र मानक भाषा साट्ने बच्चामा राम्रो भाषिक चेतना हुने बताउँछ, जसले लगत्तैको “Diese Befunde” (यी निष्कर्षहरू) सँग ठ्याक्कै मेल खान्छ।',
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
              de: 'Konnektor-Bezug („Damit … dort“)',
              en: 'Cohesion link (“Damit … dort”)',
              ne: 'संयोजक सम्बन्ध जाँच',
            },
            evidence: 'erreichen kurze Alltags-Sketche auf Schwäbisch, Kölsch oder Hessisch hunderttausende Zuschauerinnen. [12] Gerade weil der Dialekt dort spielerisch, ironisch und ohne verstaubte Heimatromantik auftritt',
            explain: {
              en: 'Sentence b (“Damit lösen sich regionale Redewendungen … aus dem engen Umfeld traditioneller Trachtenvereine”) links pop-culture videos to the following contrast with “verstaubte Heimatromantik”.',
              ne: 'वाक्य b ले लोकसंस्कृति र परम्परागत क्लबको साँघुरो घेराबाट भाषिका बाहिर निस्केको बताउँछ, जुन लगत्तै आउने “पुरानो रोमान्टिक छविबिना आधुनिक” सँग जोडिन्छ।',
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
              de: 'Ortsadverb-Anker („nördlich … → Dort → deshalb“)',
              en: 'Place-reference lock (“Dort”)',
              ne: 'स्थान-संकेत मिलान (“Dort”)',
            },
            evidence: 'sieht die Lage nördlich der Mittelgebirge ganz anders aus. [13] Viele klassische Ortsdialekte im Norden sind deshalb heute kaum noch im täglichen Straßenbild zu hören',
            explain: {
              en: 'Sentence h’s “Dort” points straight back to “nördlich der Mittelgebirge” and explains why standard German took over faster there, unlocking “deshalb” in the next sentence.',
              ne: 'वाक्य h को “Dort” (त्यहाँ) ले अघिल्लो उत्तरी जर्मनीलाई जनाउँछ र मानक जर्मन छिटो फैलिएको कारण बताउँदै अर्को वाक्यको “deshalb” खोल्छ।',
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
              de: 'Einschränkungs-Übergang („jedoch … allein“)',
              en: 'Limitation transition check',
              ne: 'सीमा देखाउने मोड जाँच',
            },
            evidence: 'Es entstehen zweisprachige Ortsschilder, Mundart-Theater für Kinder sowie freiwillige Arbeitsgemeinschaften an Grundschulen. [14] Ohne lebendige Gespräche am familiären Küchentisch',
            explain: {
              en: 'Sentence a (“staatliche Projekte allein … niemals retten können”) qualifies the municipal programs just listed and sets up why family kitchen-table conversations are indispensable.',
              ne: 'वाक्य a ले सरकारी कार्यक्रमले मात्र लोपोन्मुख भाषा जोगाउन नसक्ने बताउँदै लगत्तै आउने घरको भान्सामा हुने जीवन्त कुराकानीको महत्त्वसँग पुल जोड्छ।',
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
            answer: 'f',
            trapTag: {
              de: 'Ablenker-Ausschluss (c & e)',
              en: 'Off-track distractor check (c & e)',
              ne: 'अप्रासंगिक वाक्य हटाउने जाँच (c र e)',
            },
            evidence: 'sucht oft ganz bewusst nach vertrauten sprachlichen Wurzeln. [15] So zeigt sich eindrucksvoll, dass regionale Verbundenheit und Weltoffenheit keine Gegensätze sind',
            explain: {
              en: 'Sentence f bridges international professionals seeking roots to “Heimat ohne Abschottung”, leading naturally into “So zeigt sich … keine Gegensätze”. Sentences c (19th-century spelling) and e (airport announcements) do not fit anywhere.',
              ne: 'वाक्य f ले बहुभाषी मान्छेका लागि भाषिका खुलापनसहितको आत्मीयता भएको बताउँदै निष्कर्ष वाक्यसँग जोड्छ। वाक्य c र e विषयबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über Reformen der deutschen Behördensprache. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Abschied vom Behördendeutsch? Wie Ämter verständlicher schreiben lernen',
            subhead: 'Schachtelsätze, veraltete Substantive und Paragrafenketten überfordern Millionen Menschen – erste Städte testen neue Wege zwischen Rechtssicherheit und Klarheit',
            paragraphs: [
              {
                de: 'Kaum ein Texttyp löst in deutschen Haushalten zuverlässiger Unbehagen aus als ein amtlicher Brief mit grauem Fensterumschlag. Dass Rentenmitteilungen, Steuerbescheide oder Anträge auf Elterngeld häufig erst nach dreimaligem Lesen entziffert werden, betrifft längst nicht nur neu Zugewanderte mit noch begrenzten Deutschkenntnissen. Untersuchungen von Sprachforschern belegen, dass selbst Akademikerinnen mit Deutsch als Muttersprache regelmäßig an endlosen Schachtelsätzen, unpersönlichen Passivketten und abstrakten Substantivbildungen scheitern.',
                marks: [
                  ['betrifft längst nicht nur neu Zugewanderte', 'trap'],
                  ['dass selbst Akademikerinnen mit Deutsch als Muttersprache regelmäßig an endlosen Schachtelsätzen, unpersönlichen Passivketten und abstrakten Substantivbildungen scheitern', 'answer'],
                ],
              },
              {
                de: 'Obwohl das Problem seit Jahrzehnten bekannt ist, bewegte sich in den meisten Amtsstuben lange Zeit erstaunlich wenig. Dabei fehlte es selten an Druckbudget oder moderner Textsoftware. Ausschlaggebend war vielmehr eine tief sitzende juristische Vorsicht: Viele Behördenleitungen fürchteten, jede Vereinfachung verwässere die präzisen gesetzlichen Begriffe und mache einen Bescheid im Streitfall vor dem Verwaltungsgericht angreifbar.',
                marks: [
                  ['fehlte es selten an Druckbudget oder moderner Textsoftware', 'trap'],
                  ['fürchteten, jede Vereinfachung verwässere die präzisen gesetzlichen Begriffe und mache einen Bescheid im Streitfall vor dem Verwaltungsgericht angreifbar', 'answer'],
                ],
              },
              {
                de: 'Dass Rechtssicherheit und Bürgernähe einander keineswegs ausschließen müssen, demonstriert seit zwei Jahren ein viel beachtetes Modellprojekt in Bremen. Dort wurden hundertfünfzig häufig verschickte Standardschreiben nach dem sogenannten Zwei-Ebenen-Prinzip umgestaltet: Im übersichtlich gestalteten oberen Block der ersten Seite erfahren Empfängerinnen in kurzen, direkten Sätzen sofort das Ergebnis, den genauen Geldbetrag sowie die maßgebliche Frist; erst darunter oder auf der Rückseite folgen die vollständigen Paragrafen und die rechtliche Begründung.',
                marks: [
                  ['Im übersichtlich gestalteten oberen Block der ersten Seite erfahren Empfängerinnen in kurzen, direkten Sätzen sofort das Ergebnis, den genauen Geldbetrag sowie die maßgebliche Frist; erst darunter oder auf der Rückseite folgen die vollständigen Paragrafen', 'answer'],
                ],
              },
              {
                de: 'Die Zwischenbilanz des Bremer Versuchs fällt selbst für frühere Skeptiker überraschend eindeutig aus. Zwar sank die Bearbeitungsdauer komplexer Einzelfälle zunächst kaum, doch bei den alltäglichen Standardvorgängen zeigten sich handfeste Entlastungen: Bürgerinnen reichten spürbar seltener unvollständige Unterlagen ein, und die Zahl der verunsicherten telefonischen Nachfragen in den Servicezentren ging um fast ein Drittel zurück. Damit gewann die Verwaltung genau jene Zeit zurück, die für persönliche Gespräche mit wirklich schwierigen Fällen dringend benötigt wird.',
                marks: [
                  ['sank die Bearbeitungsdauer komplexer Einzelfälle zunächst kaum', 'trap'],
                  ['reichten spürbar seltener unvollständige Unterlagen ein, und die Zahl der verunsicherten telefonischen Nachfragen in den Servicezentren ging um fast ein Drittel zurück', 'answer'],
                ],
              },
              {
                de: 'Trotz solcher Erfolge mahnen Behindertenverbände und Fachstellen für Barrierefreiheit zur Wachsamkeit. Sie begrüßen zwar, dass reguläre Briefe in einfacher, klarer Alltagssprache verfasst werden, weisen aber auf eine anhaltende Lücke hin: Echte „Leichte Sprache“ nach strengen Qualitätsregeln, die gemeinsam mit Menschen mit Lernschwierigkeiten geprüft wird, werde vielerorts noch immer nur als zeitlich befristetes Sonderprojekt gefördert, statt dauerhaft fest im regulären Haushalt verankert zu sein.',
                marks: [
                  ['begrüßen zwar, dass reguläre Briefe in einfacher, klarer Alltagssprache verfasst werden', 'trap'],
                  ['werde vielerorts noch immer nur als zeitlich befristetes Sonderprojekt gefördert, statt dauerhaft fest im regulären Haushalt verankert zu sein', 'answer'],
                ],
              },
              {
                de: 'Am Ende geht es bei dieser Debatte um weit mehr als um gefälligen Schreibstil oder ein freundliches Image einzelner Behörden. Wer einen Bescheid nicht versteht, kann weder seine Rechte fristgerecht wahrnehmen noch nachvollziehen, warum der Staat eine bestimmte Entscheidung getroffen hat. Eine klare, respektvolle Verwaltungssprache ist deshalb kein modischer Luxus, sondern eine grundlegende Voraussetzung für demokratische Teilhabe und Vertrauen in öffentliche Institutionen.',
                marks: [
                  ['um weit mehr als um gefälligen Schreibstil oder ein freundliches Image einzelner Behörden', 'trap'],
                  ['eine grundlegende Voraussetzung für demokratische Teilhabe und Vertrauen in öffentliche Institutionen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Was zeigen sprachwissenschaftliche Untersuchungen laut dem ersten Absatz?',
            options: [
              { key: 'a', label: 'a', text: 'Fast ausschließlich neu Zugewanderte haben Mühe mit amtlichen Schreiben.' },
              { key: 'b', label: 'b', text: 'Auch hoch gebildete Muttersprachler scheitern oft an verschachteltem Amtsdeutsch.' },
              { key: 'c', label: 'c', text: 'Steuerbescheide sind heute deutlich leichter zu lesen als Rentenmitteilungen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zielgruppen-Verengungs-Falle',
              en: 'Over-narrow audience trap',
              ne: 'लक्षित समूह साँघुरो बनाउने जाल',
            },
            evidence: 'betrifft längst nicht nur neu Zugewanderte ... dass selbst Akademikerinnen mit Deutsch als Muttersprache regelmäßig an endlosen Schachtelsätzen, unpersönlichen Passivketten und abstrakten Substantivbildungen scheitern.',
            explain: {
              en: 'The article stresses it is by no means only newcomers who struggle: even university-educated native German speakers routinely get stuck on tangled bureaucratic sentences.',
              ne: 'यो समस्या नयाँ आप्रवासीको मात्र होइन; जर्मन मातृभाषी र उच्च शिक्षा लिएका व्यक्तिसमेत लामा र जटिल सरकारी वाक्यमा अल्झिने गरेको अध्ययनले देखाउँछ।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Warum zögerten viele Ämter jahrzehntelang, ihre Briefe verständlicher zu formulieren?',
            options: [
              { key: 'a', label: 'a', text: 'Aus Sorge, einfachere Texte könnten vor Gericht rechtlich anfechtbar sein.' },
              { key: 'b', label: 'b', text: 'Weil ihnen das Geld für neue Drucker und moderne Schreibprogramme fehlte.' },
              { key: 'c', label: 'c', text: 'Weil die meisten Gerichte verständliche Sprache ausdrücklich verboten hatten.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Verneinte-Ursache-Falle',
              en: 'Ruled-out reason trap',
              ne: 'नकारिएको कारणको जाल',
            },
            evidence: 'Viele Behördenleitungen fürchteten, jede Vereinfachung verwässere die präzisen gesetzlichen Begriffe und mache einen Bescheid im Streitfall vor dem Verwaltungsgericht angreifbar.',
            explain: {
              en: 'Printing budgets and software were rarely the barrier; office leaders feared simpler wording would dilute legal terms and make decisions vulnerable in administrative court.',
              ne: 'प्रिन्ट खर्च वा सफ्टवेयरको कमी मुख्य कारण थिएन; सरल शब्द राख्दा कानुनी सटीकता घटेर अदालतमा मुद्दा हार्न सकिने डरले कार्यालयहरू हच्किएका थिए।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Wie ist ein Brief nach dem Bremer „Zwei-Ebenen-Prinzip“ aufgebaut?',
            options: [
              { key: 'a', label: 'a', text: 'Gesetzesparagrafen werden komplett gestrichen und durch Bilder ersetzt.' },
              { key: 'b', label: 'b', text: 'Bürgerinnen erhalten zunächst ein juristisches Gutachten und erst später eine Zusammenfassung.' },
              { key: 'c', label: 'c', text: 'Oben stehen Entscheidung, Betrag und Frist klar zusammengefasst, danach folgen die Paragrafen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Reihenfolge- & Extrem-Falle',
              en: 'Order-swap & extreme trap',
              ne: 'क्रम उल्ट्याउने र चरम दाबीको जाल',
            },
            evidence: 'Im übersichtlich gestalteten oberen Block der ersten Seite erfahren Empfängerinnen in kurzen, direkten Sätzen sofort das Ergebnis, den genauen Geldbetrag sowie die maßgebliche Frist; erst darunter oder auf der Rückseite folgen die vollständigen Paragrafen',
            explain: {
              en: 'Legal clauses are not deleted or put first: the top box on page one states the result, exact sum, and deadline in plain sentences, followed underneath or on the back by the full legal clauses.',
              ne: 'कानुनी दफा हटाइएको वा सुरुमा राखिएको होइन; पहिलो पानाको माथिपट्टि निर्णय, रकम र म्याद सरल भाषामा राखिन्छ अनि त्यसमुनि वा पछाडि पूरा दफाहरू दिइन्छ।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Welchen messbaren Nutzen brachte der Bremer Versuch für die Verwaltung selbst?',
            options: [
              { key: 'a', label: 'a', text: 'Weniger fehlerhafte Unterlagen und fast ein Drittel weniger telefonische Rückfragen.' },
              { key: 'b', label: 'b', text: 'Eine drastisch verkürzte Bearbeitungszeit bei besonders schwierigen Einzelfällen.' },
              { key: 'c', label: 'c', text: 'Die komplette Abschaffung telefonischer Auskunftsdienste in den Servicezentren.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Einzelfall-vs.-Standardfall-Falle',
              en: 'Complex-case vs. routine-case trap',
              ne: 'जटिल मुद्दा र सामान्य काम छुट्याउने जाल',
            },
            evidence: 'Bürgerinnen reichten spürbar seltener unvollständige Unterlagen ein, und die Zahl der verunsicherten telefonischen Nachfragen in den Servicezentren ging um fast ein Drittel zurück.',
            explain: {
              en: 'Processing time for complex cases barely dropped (“sank … kaum”), and hotlines weren’t shut down; routine cases saw fewer incomplete submissions and nearly one-third fewer anxious calls.',
              ne: 'जटिल मुद्दाको समय खासै घटेन; तर सामान्य काममा अपूरा कागजात कम आए र सेवा केन्द्रमा आउने अन्योलपूर्ण फोन झन्डै एक तिहाइ घट्यो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Was kritisieren Behindertenverbände an den bisherigen Sprachreformen der Behörden?',
            options: [
              { key: 'a', label: 'a', text: 'Dass reguläre Briefe in einfacher Alltagssprache für die meisten Menschen zu kurz seien.' },
              { key: 'b', label: 'b', text: 'Dass Menschen mit Lernschwierigkeiten überhaupt nicht an Tests beteiligt werden dürften.' },
              { key: 'c', label: 'c', text: 'Dass echte „Leichte Sprache“ oft nur über befristete Projekte statt dauerhaft finanziert wird.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zwar-aber-Kritik-Falle',
              en: 'Welcome-then-warn trap',
              ne: 'स्वागत गरेर कमजोरी औँल्याउने जाल',
            },
            evidence: 'Echte „Leichte Sprache“ nach strengen Qualitätsregeln, die gemeinsam mit Menschen mit Lernschwierigkeiten geprüft wird, werde vielerorts noch immer nur als zeitlich befristetes Sonderprojekt gefördert, statt dauerhaft fest im regulären Haushalt verankert zu sein.',
            explain: {
              en: 'They welcome clearer standard letters, but criticize that rigorously tested Easy Language (“Leichte Sprache”) still depends on short-term pilot grants rather than permanent regular budgets.',
              ne: 'उनीहरूले सरल सामान्य पत्रको स्वागत गर्छन्, तर कडा नियमअनुसारको वास्तविक “Leichte Sprache” स्थायी बजेटमा नराखी अस्थायी परियोजनामै सीमित गरिएकोमा आलोचना गरेका छन्।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welches Fazit zieht der Artikel im Schlussabsatz zur Bedeutung verständlicher Verwaltungssprache?',
            options: [
              { key: 'a', label: 'a', text: 'Verständliche Behördenbriefe dienen in erster Linie einem modernen öffentlichen Image.' },
              { key: 'b', label: 'b', text: 'Klare Verwaltungssprache ist eine wichtige Grundlage für demokratische Teilhabe und Vertrauen.' },
              { key: 'c', label: 'c', text: 'Bürgerinnen sollten juristische Grundbegriffe künftig bereits in der Schule auswendig lernen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weit-mehr-als-Falle',
              en: '“Far more than X” trap',
              ne: 'मुख्य उद्देश्य र सतही कारण छुट्याउने जाल',
            },
            evidence: 'Eine klare, respektvolle Verwaltungssprache ist deshalb kein modischer Luxus, sondern eine grundlegende Voraussetzung für demokratische Teilhabe und Vertrauen in öffentliche Institutionen.',
            explain: {
              en: 'The closing paragraph explicitly says it is far more than nice style or image: clear administrative language is essential for democratic participation and trust in state institutions.',
              ne: 'यो केवल राम्रो शैली वा छविको कुरा होइन, लोकतान्त्रिक सहभागिता र सार्वजनिक संस्थाप्रतिको विश्वासको आधारभूत सर्त हो भन्ने लेखकको निष्कर्ष छ।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollten Kindertagesstätten in Deutschland grundsätzlich zweisprachig arbeiten?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag b).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand meint, dass Kitas vor allem erst einmal sichere Deutschkenntnisse vor der Einschulung sichern sollten.',
          options: [],
          answer: 'b (Wolfgang, 61)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Zweisprachige Kitas als neuer Standard?',
            cards: [
              {
                key: 'a',
                title: 'Katja (36)',
                meta: 'Kommentar a',
                de: 'Als Erzieherin in einer deutsch-französischen Kita erlebe ich jeden Tag, wie mühelos Vierjährige über Lieder und Rollenspiele in eine zweite Sprache hineinwachsen. Entscheidend für den Erfolg ist allerdings unser festes Prinzip: Jede Fachkraft spricht im Alltag konsequent ausschließlich ihre eigene Erstsprache mit den Kindern, damit die Zuordnung immer klar und authentisch bleibt.',
                marks: [
                  ['wie mühelos Vierjährige über Lieder und Rollenspiele in eine zweite Sprache hineinwachsen', 'clue'],
                  ['Jede Fachkraft spricht im Alltag konsequent ausschließlich ihre eigene Erstsprache mit den Kindern', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Wolfgang (61)',
                meta: 'Kommentar b · Beispiel (0)',
                de: 'Bevor wir jede Kita verpflichtend zweisprachig ausrichten, sollten wir erst einmal dafür sorgen, dass wirklich alle Kinder vor der Einschulung sicher Deutsch verstehen und sprechen. Wer dem Unterricht in der ersten Klasse sprachlich nicht folgen kann, verliert viel zu früh den Anschluss.',
                marks: [
                  ['dass wirklich alle Kinder vor der Einschulung sicher Deutsch verstehen und sprechen', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Anja (29)',
                meta: 'Kommentar c',
                de: 'Mir bereitet dieser Trend eher Unbehagen. Schon Dreijährige werden heute von ehrgeizigen Eltern in Musikfrüherziehung, Sportgruppen und englische Spielkreise geschickt, als ginge es bereits um den späteren Lebenslauf. Ich befürchte, dass verpflichtende Zweisprachigkeit in der Kita diesen frühen Leistungsdruck weiter anheizt und Kindern die unbeschwerte Spielzeit raubt.',
                marks: [
                  ['als ginge es bereits um den späteren Lebenslauf', 'clue'],
                  ['dass verpflichtende Zweisprachigkeit in der Kita diesen frühen Leistungsdruck weiter anheizt und Kindern die unbeschwerte Spielzeit raubt', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Rami (42)',
                meta: 'Kommentar d',
                de: 'In meiner logopädischen Praxis höre ich oft die unbegründete Sorge, frühe Zweisprachigkeit verursache automatisch Sprachstörungen. Wissenschaftlich stimmt das nicht – problematisch wird es erst, wenn schlecht ausgebildete Kräfte eine Fremdsprache mit vielen Fehlern vorleben. Eine zweisprachige Kita funktioniert nur dann gut, wenn die sprachliche Qualität der Fachkräfte wirklich hoch ist.',
                marks: [
                  ['die unbegründete Sorge, frühe Zweisprachigkeit verursache automatisch Sprachstörungen', 'trap'],
                  ['funktioniert nur dann gut, wenn die sprachliche Qualität der Fachkräfte wirklich hoch ist', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Gisela (58)',
                meta: 'Kommentar e',
                de: 'Mein erwachsener Enkel hat erst nach dem Abitur in einem vierwöchigen Sommerkurs in Madrid Spanisch gelernt und reist seither jedes Jahr begeistert mit dem Nachtzug durch ganz Spanien. Man sieht daran doch wunderbar, wie viel Freude Sprachenlernen und Zugreisen im Urlaub machen können.',
                marks: [
                  ['erst nach dem Abitur in einem vierwöchigen Sommerkurs in Madrid Spanisch gelernt', 'trap'],
                  ['mit dem Nachtzug durch ganz Spanien', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Deniz (33)',
                meta: 'Kommentar f',
                de: 'Ich finde es bemerkenswert, welche Sprachen in dieser Debatte überhaupt als wertvoll gelten. Fast alle neuen zweisprachigen Kitas bieten Englisch, Französisch oder Spanisch an, weil das bei wohlhabenden Eltern gut ankommt. Die tatsächlichen Familiensprachen von Millionen Kindern – etwa Türkisch, Arabisch, Polnisch oder Nepali – werden hingegen fast völlig ignoriert.',
                marks: [
                  ['Fast alle neuen zweisprachigen Kitas bieten Englisch, Französisch oder Spanisch an', 'clue'],
                  ['Die tatsächlichen Familiensprachen von Millionen Kindern – etwa Türkisch, Arabisch, Polnisch oder Nepali – werden hingegen fast völlig ignoriert', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Petra (47)',
                meta: 'Kommentar g',
                de: 'Als Leiterin einer kleinen Gemeindekita auf dem Land kann ich über die Forderung nach einer bundesweiten Pflicht nur den Kopf schütteln. Wir kämpfen schon heute Monat für Monat darum, überhaupt genügend reguläre Erzieherinnen für unsere normalen Gruppen zu finden – qualifiziertes zweisprachiges Personal ist abseits der Großstädte schlicht nicht in Sicht.',
                marks: [
                  ['über die Forderung nach einer bundesweiten Pflicht nur den Kopf schütteln', 'clue'],
                  ['überhaupt genügend reguläre Erzieherinnen für unsere normalen Gruppen zu finden – qualifiziertes zweisprachiges Personal ist abseits der Großstädte schlicht nicht in Sicht', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Leon (24)',
                meta: 'Kommentar h',
                de: 'Ich habe selbst eine deutsch-polnische Kita besucht und profitiere bis heute enorm davon. Nicht nur, weil ich mich problemlos mit Verwandten verständigen kann, sondern weil mein Gehör schon früh an unterschiedliche Laute gewöhnt war – in der Schule fielen mir Englisch und später Italienisch deshalb spürbar leichter als vielen meiner Mitschüler.',
                marks: [
                  ['Ich habe selbst eine deutsch-polnische Kita besucht', 'clue'],
                  ['in der Schule fielen mir Englisch und später Italienisch deshalb spürbar leichter als vielen meiner Mitschüler', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer bemängelt, dass zweisprachige Kitas fast nur bestimmte westliche Sprachen anbieten und viele gelebte Familiensprachen ausblenden?',
            options: [
              { key: 'a', label: 'a', text: 'Katja' },
              { key: 'b', label: 'b', text: 'Wolfgang' },
              { key: 'c', label: 'c', text: 'Anja' },
              { key: 'd', label: 'd', text: 'Rami' },
              { key: 'e', label: 'e', text: 'Gisela' },
              { key: 'f', label: 'f', text: 'Deniz' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Leon' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Sprachenliste-Kontrast (a vs. f)',
              en: 'Prestige-languages vs. heritage-languages split',
              ne: 'पश्चिमी भाषा र घरायसी भाषाको तुलना',
            },
            evidence: 'Fast alle neuen zweisprachigen Kitas bieten Englisch, Französisch oder Spanisch an ... Die tatsächlichen Familiensprachen von Millionen Kindern – etwa Türkisch, Arabisch, Polnisch oder Nepali – werden hingegen fast völlig ignoriert.',
            explain: {
              en: 'Deniz (f) criticizes that bilingual Kitas almost exclusively offer English, French, or Spanish while overlooking widely spoken heritage languages like Turkish, Arabic, Polish, or Nepali.',
              ne: 'Deniz (f) ले धेरैजसो किटाले अंग्रेजी वा फ्रेन्च मात्र सिकाउने तर लाखौँ बालबालिकाले घरमा बोल्ने टर्किस, अरबी, पोलिस वा नेपाली भाषालाई बेवास्ता गर्ने गरेको आलोचना गरेका छन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer hält eine landesweite Pflicht vor allem wegen des akuten Fachkräftemangels außerhalb großer Städte für unrealistisch?',
            options: [
              { key: 'a', label: 'a', text: 'Katja' },
              { key: 'b', label: 'b', text: 'Wolfgang' },
              { key: 'c', label: 'c', text: 'Anja' },
              { key: 'd', label: 'd', text: 'Rami' },
              { key: 'e', label: 'e', text: 'Gisela' },
              { key: 'f', label: 'f', text: 'Deniz' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Leon' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Personal-Doppelung (d vs. g)',
              en: 'Staff-quality vs. staff-shortage trap',
              ne: 'कर्मचारीको गुणस्तर र कर्मचारी अभाव छुट्याउने जाल',
            },
            evidence: 'überhaupt genügend reguläre Erzieherinnen für unsere normalen Gruppen zu finden – qualifiziertes zweisprachiges Personal ist abseits der Großstädte schlicht nicht in Sicht.',
            explain: {
              en: 'Rami (d) warns about poor staff language quality, whereas rural Kita director Petra (g) says a nationwide mandate is impossible when rural areas cannot even fill regular positions.',
              ne: 'Rami (d) ले शिक्षकको भाषिक गुणस्तरको कुरा गरेका छन्; गाउँतिर सामान्य शिक्षकसमेत नपाइने भएकाले अनिवार्य नियम अव्यावहारिक छ भन्ने Petra (g) हुन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer berichtet aus eigener Kindheit, dass der frühe Kontakt mit zwei Sprachen später das Lernen weiterer Fremdsprachen erleichtert hat?',
            options: [
              { key: 'a', label: 'a', text: 'Katja' },
              { key: 'b', label: 'b', text: 'Wolfgang' },
              { key: 'c', label: 'c', text: 'Anja' },
              { key: 'd', label: 'd', text: 'Rami' },
              { key: 'e', label: 'e', text: 'Gisela' },
              { key: 'f', label: 'f', text: 'Deniz' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Leon' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Eigene-Erfahrung-Falle (e vs. h)',
              en: 'Childhood-Kita vs. adult-course trap',
              ne: 'बाल्यकालको अनुभव र पछि सिकेको अनुभव छुट्याउने',
            },
            evidence: 'Ich habe selbst eine deutsch-polnische Kita besucht ... in der Schule fielen mir Englisch und später Italienisch deshalb spürbar leichter als vielen meiner Mitschüler.',
            explain: {
              en: 'Gisela (e) talks about her adult grandson learning Spanish after high school; Leon (h) attended a German-Polish Kita himself and found English and Italian noticeably easier later in school.',
              ne: 'Gisela (e) ले नातिले स्कुल सकेपछि स्पेनिस सिकेको कुरा गरेकी छन्; बाल्यकालमै दुईभाषी किटामा पढेकोले पछि अंग्रेजी र इटालियन सजिलो भयो भन्ने Leon (h) हुन्।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer sorgt sich, dass eine Pflicht zur frühen Zweisprachigkeit den Leistungsdruck auf Kleinkinder unnötig verstärkt?',
            options: [
              { key: 'a', label: 'a', text: 'Katja' },
              { key: 'b', label: 'b', text: 'Wolfgang' },
              { key: 'c', label: 'c', text: 'Anja' },
              { key: 'd', label: 'd', text: 'Rami' },
              { key: 'e', label: 'e', text: 'Gisela' },
              { key: 'f', label: 'f', text: 'Deniz' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Leon' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Eltern-Sorge-Unterschied (c vs. d)',
              en: 'Performance-pressure vs. speech-delay worry',
              ne: 'दबाबको चिन्ता र बोली-समस्याको चिन्ता छुट्याउने',
            },
            evidence: 'Ich befürchte, dass verpflichtende Zweisprachigkeit in der Kita diesen frühen Leistungsdruck weiter anheizt und Kindern die unbeschwerte Spielzeit raubt.',
            explain: {
              en: 'Anja (c) worries that pushing languages onto three-year-olds fuels early career-style pressure and steals carefree playtime.',
              ne: 'साना नानीहरूलाई अहिल्यै करिअर बनाउनेजस्तो दबाब दिएर खेल्ने समय खोसिने डर Anja (c) ले व्यक्त गरेकी छन्।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer betont, dass eine zweisprachige Betreuung nur bei sehr guter Sprachkompetenz der Erziehenden gelingt?',
            options: [
              { key: 'a', label: 'a', text: 'Katja' },
              { key: 'b', label: 'b', text: 'Wolfgang' },
              { key: 'c', label: 'c', text: 'Anja' },
              { key: 'd', label: 'd', text: 'Rami' },
              { key: 'e', label: 'e', text: 'Gisela' },
              { key: 'f', label: 'f', text: 'Deniz' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Leon' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Qualitätsbedingung-Genauigkeit',
              en: 'Quality-condition precision',
              ne: 'भाषिक गुणस्तरको सर्त चिन्ने प्रश्न',
            },
            evidence: 'Eine zweisprachige Kita funktioniert nur dann gut, wenn die sprachliche Qualität der Fachkräfte wirklich hoch ist.',
            explain: {
              en: 'Speech therapist Rami (d) dismisses fears of speech disorders and emphasizes that bilingual Kitas succeed only when staff model high-quality language.',
              ne: 'स्पीच थेरापिस्ट Rami (d) ले बोलीमा समस्या आउने डर गलत भएको भन्दै शिक्षकको भाषा गुणस्तरीय भए मात्र दुईभाषी किटा सफल हुने बताएका छन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer unterstützt zweisprachige Kitas, sofern jede betreuende Person konsequent in ihrer eigenen Muttersprache bleibt?',
            options: [
              { key: 'a', label: 'a', text: 'Katja' },
              { key: 'b', label: 'b', text: 'Wolfgang' },
              { key: 'c', label: 'c', text: 'Anja' },
              { key: 'd', label: 'd', text: 'Rami' },
              { key: 'e', label: 'e', text: 'Gisela' },
              { key: 'f', label: 'f', text: 'Deniz' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Leon' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ablenker-Falle (Gisela e)',
              en: 'Off-topic distractor check (Gisela e)',
              ne: 'प्रसंगबाहिरको कमेन्ट (e) बाट जोगिने',
            },
            evidence: 'Entscheidend für den Erfolg ist allerdings unser festes Prinzip: Jede Fachkraft spricht im Alltag konsequent ausschließlich ihre eigene Erstsprache mit den Kindern',
            explain: {
              en: 'Educator Katja (a) backs bilingual Kitas under the strict rule that each educator sticks consistently to their own first language. (Gisela e is the unused distractor about her adult grandson’s Spain trip.)',
              ne: 'शिक्षिका Katja (a) ले प्रत्येक शिक्षकले सधैँ आफ्नै मातृभाषा मात्र बोल्ने नियम राखे दुईभाषी किटा सफल हुने बताएकी छन्। (Gisela e को कमेन्ट प्रसंगबाहिरको जाल हो।)',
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
          'Sie lesen Auszüge aus dem Berufs- und Ehrenkodex eines Verbandes für vereidigte Behörden- und Gerichtsdolmetscher. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Berufs- und Ehrenkodex für vereidigte Dolmetscherinnen und Dolmetscher (Auszug)',
            subhead: 'Verbindliche Grundsätze für Einsätze bei Behörden, Gerichten, Kliniken und Beratungsstellen',
            paragraphs: [
              {
                de: '(28) · Alle im Rahmen eines Auftrags bekannt gewordenen Aussagen, personenbezogenen Daten sowie vorgelegten Urkunden unterliegen einer uneingeschränkten Schweigepflicht. Diese Verpflichtung gilt zeitlich unbegrenzt über das Ende des Einsatzes hinaus und umfasst auch Gespräche im familiären oder kollegialen Umfeld. Handschriftliche Gesprächsnotizen sowie vorübergehend überlassene Aktenkopien sind unmittelbar nach Abschluss des Termins entweder an die auftraggebende Stelle zurückzugeben oder datenschutzgerecht zu vernichten.',
                marks: [
                  ['unterliegen einer uneingeschränkten Schweigepflicht', 'answer'],
                  ['zeitlich unbegrenzt über das Ende des Einsatzes hinaus', 'clue'],
                  ['Handschriftliche Gesprächsnotizen sowie vorübergehend überlassene Aktenkopien sind unmittelbar nach Abschluss des Termins entweder an die auftraggebende Stelle zurückzugeben oder datenschutzgerecht zu vernichten', 'answer'],
                ],
              },
              {
                de: '(29) · Dolmetscherinnen und Dolmetscher handeln bei jedem Einsatz streng unparteiisch und übertragen sämtliche Äußerungen vollständig sowie sinngemäß korrekt, ohne eigene Bewertungen, Ratschläge oder Abschwächungen einzufügen. Auch scheinbar nebensächliche Zwischenbemerkungen dürfen nicht eigenmächtig ausgelassen werden. Besteht zu einer der beteiligten Personen ein verwandtschaftliches, freundschaftliches oder geschäftliches Verhältnis, das Zweifel an der Objektivität wecken könnte, muss der Auftrag umgehend offengelegt und abgelehnt werden.',
                marks: [
                  ['streng unparteiisch und übertragen sämtliche Äußerungen vollständig sowie sinngemäß korrekt', 'answer'],
                  ['ohne eigene Bewertungen, Ratschläge oder Abschwächungen einzufügen', 'clue'],
                  ['ein verwandtschaftliches, freundschaftliches oder geschäftliches Verhältnis, das Zweifel an der Objektivität wecken könnte, muss der Auftrag umgehend offengelegt und abgelehnt werden', 'answer'],
                ],
              },
              {
                de: '(30) · Um eine fachlich einwandfreie Verdolmetschung zu sichern, haben Mitglieder das Recht, vorab kurz über das Gesprächsthema sowie verwendete Fachbegriffe informiert zu werden. Treten während des Termins akustische Störungen, sehr hohes Sprechtempo oder unklare Fachtermini auf, sind Dolmetscherinnen ausdrücklich verpflichtet, um eine Wiederholung oder Erläuterung zu bitten, statt Inhalte zu erraten. Bei ununterbrochenen Verhandlungen von mehr als neunzig Minuten ist zur Wahrung der Konzentrationsfähigkeit entweder eine regelmäßige Pause oder der Einsatz im Zweierteam vorzusehen.',
                marks: [
                  ['vorab kurz über das Gesprächsthema sowie verwendete Fachbegriffe informiert zu werden', 'answer'],
                  ['ausdrücklich verpflichtet, um eine Wiederholung oder Erläuterung zu bitten, statt Inhalte zu erraten', 'answer'],
                  ['entweder eine regelmäßige Pause oder der Einsatz im Zweierteam vorzusehen', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Vergütungssätze und Reisekostenerstattung bei Gerichtsterminen' },
              { key: 'b', de: 'Neutralitätspflicht, genaue Wiedergabe und Ausschluss bei Befangenheit' },
              { key: 'c', de: 'Pflichtfortbildungen für den Umgang mit digitaler Übersetzungssoftware' },
              { key: 'd', de: 'Strenge Vertraulichkeit und sicherer Umgang mit Aufzeichnungen' },
              { key: 'e', de: 'Kleidungsvorschriften und feste Sitzordnung im Gerichtssaal' },
              { key: 'f', de: 'Haftung bei verspäteter Anreise zu einem behördlichen Termin' },
              { key: 'g', de: 'Recht auf Vorbereitung, Rückfragen und Belastungspausen im Einsatz' },
              { key: 'h', de: 'Staatliche Zulassungsprüfung und Beeidigung neuer Verbandsmitglieder' },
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
            answer: 'd',
            trapTag: {
              de: 'Gesamt-Thema-Abdeckung',
              en: 'Full-section coverage match',
              ne: 'पूरै अनुच्छेद समेट्ने शीर्षक',
            },
            evidence: 'unterliegen einer uneingeschränkten Schweigepflicht ... Handschriftliche Gesprächsnotizen sowie vorübergehend überlassene Aktenkopien sind unmittelbar nach Abschluss des Termins entweder an die auftraggebende Stelle zurückzugeben oder datenschutzgerecht zu vernichten.',
            explain: {
              en: 'Paragraph (28) sets out permanent confidentiality (“Schweigepflicht”) plus returning or securely destroying notes and file copies, matching heading d completely.',
              ne: 'अनुच्छेद (28) ले स्थायी गोपनीयता (“Schweigepflicht”) र टिपोट तथा कागजात फिर्ता वा सुरक्षित रूपमा नष्ट गर्ने नियम बताउँछ, जुन शीर्षक d सँग ठ्याक्कै मिल्छ।',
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
            answer: 'b',
            trapTag: {
              de: 'Drei-Teile-Abgleich (Neutralität + Genauigkeit + Befangenheit)',
              en: 'Three-part match (neutrality + accuracy + conflict)',
              ne: 'तीन मुख्य बुँदा मिलान (तटस्थता + सटीकता + स्वार्थ-द्वन्द्व)',
            },
            evidence: 'streng unparteiisch und übertragen sämtliche Äußerungen vollständig sowie sinngemäß korrekt ... Besteht zu einer der beteiligten Personen ein verwandtschaftliches, freundschaftliches oder geschäftliches Verhältnis, das Zweifel an der Objektivität wecken könnte, muss der Auftrag umgehend offengelegt und abgelehnt werden.',
            explain: {
              en: 'Heading b captures every pillar of paragraph (29): strict impartiality, complete faithful rendering without omissions or advice, and declining assignments in case of personal or business conflict of interest.',
              ne: 'शीर्षक b ले अनुच्छेद (29) का तीनै पक्ष समेट्छ: तटस्थता, बिना काटछाँट सटीक अनुवाद र चिनजान वा स्वार्थ-द्वन्द्व भए काम अस्वीकार गर्ने नियम।',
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
            answer: 'g',
            trapTag: {
              de: 'Einzelwort-Falle („Termin / Fachbegriffe“)',
              en: 'Single-word distractor trap (c & f)',
              ne: 'एउटा शब्दमा झुक्किने जाल (c र f)',
            },
            evidence: 'vorab kurz über das Gesprächsthema sowie verwendete Fachbegriffe informiert zu werden ... ausdrücklich verpflichtet, um eine Wiederholung oder Erläuterung zu bitten ... entweder eine regelmäßige Pause oder der Einsatz im Zweierteam vorzusehen.',
            explain: {
              en: 'Paragraph (30) covers advance topic briefing, the duty to ask for repetition or clarification instead of guessing, and breaks or two-interpreter teams after 90 minutes — matching heading g directly.',
              ne: 'अनुच्छेद (30) ले पूर्वतयारी, नबुझेको कुरा दोहोर्‍याएर सोध्ने अधिकार र ९० मिनेटभन्दा लामो सत्रमा विश्राम वा दुई दोभासेको व्यवस्था बताउँछ, जुन शीर्षक g सँग सिधै मिल्छ।',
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
          'Sie schreiben einen Forumsbeitrag für ein Gesellschaftsportal zum Thema „Immer mehr englische Begriffe in der deutschen Alltagssprache – Bereicherung oder Verlust?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zur zunehmenden Verwendung englischer Begriffe im deutschen Alltag.',
            en: 'State your opinion on the growing use of English words in everyday German.',
            ne: 'दैनिक जर्मन भाषामा अंग्रेजी शब्दको बढ्दो प्रयोगबारे आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum englische Ausdrücke im Deutschen heute so verbreitet sind.',
            en: 'Give reasons why English terms are so widespread in German today.',
            ne: 'आजभोलि जर्मनमा अंग्रेजी शब्द किन यति धेरै चलेका छन् भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie andere Möglichkeiten, wie sich die deutsche Sprache an neue Entwicklungen anpassen kann.',
            en: 'Name other ways the German language can adapt to new developments.',
            ne: 'जर्मन भाषाले नयाँ विकासअनुसार आफूलाई ढाल्न सक्ने अरू उपायहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser anderen Möglichkeiten.',
            en: 'Explain the advantages of those alternative approaches.',
            ne: 'ती अरू उपायका फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 bullets addressed clearly with concrete examples and balanced reasoning. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस उदाहरण र सन्तुलित तर्कसहित समेटिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Logical 4-paragraph essay using B2 discourse links (“Zum einen … zum anderen”, “Dennoch”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको संरचना र “Zum einen … zum anderen”, “Dennoch”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate verb-final order in subordinate clauses (“solange”, “dass”, “wenn”), reliable cases, and clean passive/reflexive forms.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सटीक वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B2 language-change vocabulary (“Lehnwörter”, “Wortzusammensetzungen”, “sprachliche Ausgrenzung”, “Verständlichkeit”) instead of repeating “gut / schlecht / Leute”.',
            ne: '“gut / schlecht / Leute” नदोहोर्‍याई “Lehnwörter”, “sprachliche Ausgrenzung”, “Verständlichkeit” जस्ता सटीक B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der Diskussion über die wachsende Zahl englischer Begriffe im deutschen Alltag vertrete ich eine ausgewogene Haltung: Meiner Ansicht nach sind sinnvolle Lehnwörter aus dem Englischen grundsätzlich eine Bereicherung, solange sie nicht gedankenlos zur bloßen Selbstdarstellung eingesetzt werden.

Dass Ausdrücke wie „Update“, „Streaming“ oder „Homeoffice“ heute so verbreitet sind, hat nachvollziehbare Gründe. Zum einen entstehen viele digitale Technologien, Arbeitsformen und Jugendtrends im englischsprachigen Raum und bringen ihre Bezeichnungen direkt mit. Zum anderen wirken englische Wörter oft kürzer und verbinden Menschen in internationalen Teams oder sozialen Netzwerken über Ländergrenzen hinweg.

Dennoch stehen der deutschen Sprache durchaus eigene Wege offen, um flexibel auf neue Entwicklungen zu reagieren. So lassen sich etwa treffende deutsche Zusammensetzungen bilden, bereits vorhandene Wörter mit neuer Bedeutung füllen oder in Unternehmen und Medien zweisprachige Glossare anbieten, die ungewohnte Fachbegriffe kurz erklären.

Der große Vorteil solcher Alternativen liegt darin, dass sie sprachliche Ausgrenzung vermeiden. Wenn auch ältere Bürgerinnen und Bürger sowie Menschen ohne sichere Englischkenntnisse öffentliche Mitteilungen mühelos verstehen, bleiben alle Teil der gemeinsamen Debatte. Zusammenfassend gewinnt eine Sprache dann am meisten, wenn Offenheit für Neues mit echter Verständlichkeit Hand in Hand geht.`,
          marks: [
            ['Meiner Ansicht nach sind sinnvolle Lehnwörter aus dem Englischen grundsätzlich eine Bereicherung, solange sie nicht gedankenlos zur bloßen Selbstdarstellung eingesetzt werden', 'answer'],
            ['Zum einen entstehen viele digitale Technologien, Arbeitsformen und Jugendtrends im englischsprachigen Raum', 'answer'],
            ['Zum anderen wirken englische Wörter oft kürzer und verbinden Menschen in internationalen Teams', 'answer'],
            ['Dennoch stehen der deutschen Sprache durchaus eigene Wege offen', 'clue'],
            ['treffende deutsche Zusammensetzungen bilden, bereits vorhandene Wörter mit neuer Bedeutung füllen oder in Unternehmen und Medien zweisprachige Glossare anbieten', 'answer'],
            ['Der große Vorteil solcher Alternativen liegt darin, dass sie sprachliche Ausgrenzung vermeiden', 'answer'],
            ['Zusammenfassend gewinnt eine Sprache dann am meisten, wenn Offenheit für Neues mit echter Verständlichkeit Hand in Hand geht', 'clue'],
          ],
          why: {
            en: '184 words. Gives each of the 4 bullets its own focused paragraph, balances nuance with sharp B2 linking (“Zum einen … zum anderen”, “Dennoch”, “Zusammenfassend”), uses exact topic vocabulary (“Lehnwörter”, “sprachliche Ausgrenzung”), and closes with a memorable synthesis.',
            ne: '१८४ शब्द। चारै बुँदालाई छुट्टाछुट्टै सन्तुलित अनुच्छेद दिइएको छ, “Zum einen … zum anderen”, “Dennoch” र “Zusammenfassend” जस्ता B2 संयोजक र सटीक शब्दावलीले निबन्धलाई उत्कृष्ट बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde englische Wörter im Deutschen teilweise gut, aber manchmal auch schlecht. Heute benutzen fast alle jungen Leute Wörter wie cool, Meeting oder Laptop.

Das passiert, weil das Internet überall ist und viele Filme und Lieder aus Amerika kommen. Außerdem lernen alle Kinder Englisch in der Schule, deshalb finden viele das normal.

Man kann auch wieder mehr normale deutsche Wörter benutzen oder in der Schule mehr Deutsch üben. Das ist besser für alte Menschen, weil sie sonst manche Schilder nicht verstehen. Insgesamt sollte man nicht zu viel Englisch mischen.`,
          marks: [
            ['teilweise gut, aber manchmal auch schlecht', 'trap'],
            ['weil das Internet überall ist und viele Filme und Lieder aus Amerika kommen', 'clue'],
            ['Man kann auch wieder mehr normale deutsche Wörter benutzen', 'trap'],
            ['Das ist besser für alte Menschen', 'trap'],
          ],
          why: {
            en: 'Only 89 words (far below the 150-word B2 target), repeats basic words (“gut / schlecht / Leute / Wörter”), keeps bullets 3 and 4 very thin without concrete linguistic alternatives, and uses simple “weil / deshalb” sentences.',
            ne: 'जम्मा ८९ शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), “gut / schlecht / Leute” दोहोरिएका छन्, बुँदा ३ र ४ अत्यन्तै सतही छन्, र वाक्य संरचना साधारण B1 तहको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Four balanced blocks', ne: '१. चार सन्तुलित अनुच्छेद बनाउनुहोस्' },
            en: 'Budget ~40–45 words per bullet right from the outline so you naturally hit 165–185 words with all 4 points fully developed.',
            ne: 'सुरुमै हरेक बुँदालाई ~४०–४५ शब्द छुट्याउनुहोस् ताकि चारै बुँदा राम्ररी समेटिएर १६५–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Show clear contrast', ne: '२. स्पष्ट B2 संयोजक प्रयोग गर्नुहोस्' },
            en: 'Upgrade plain “und / aber / weil” links to “Zum einen … zum anderen”, “Dennoch”, “Darüber hinaus”, and “Zusammenfassend”.',
            ne: 'सामान्य “und / aber / weil” को सट्टा “Zum einen … zum anderen”, “Dennoch” र “Zusammenfassend” चलाउनुहोस्।',
          },
          {
            label: { en: '3. Final 5-min check', ne: '३. अन्तिम ५ मिनेट जाँच्नुहोस्' },
            en: 'Verify word count (>150), check verb-final placement in every subordinate clause, and confirm noun capitalization.',
            ne: 'शब्द संख्या (>१५०), हरेक सहायक वाक्यको अन्तिम क्रिया र नामको ठूलो अक्षर अनिवार्य जाँच्नुहोस्।',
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
          'Sie haben letzte Woche einen mehrseitigen Wohngeld- und Gebührenbescheid Ihres örtlichen Bürgeramts erhalten, der voller verschachtelter Paragrafen und schwer verständlicher Fachbegriffe steckt. Weder Sie noch mehrere Nachbarinnen wussten zunächst genau, welche Unterlagen bis wann nachzureichen sind. Schreiben Sie eine formelle Nachricht an Frau Monika Bergmann, die Leiterin des Kundenservice im Bürgeramt, und schlagen Sie künftige Merkblätter in verständlicher Sprache vor. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Machen Sie einen konkreten Vorschlag für Merkblätter in leicht verständlicher Sprache.',
            en: 'Make a concrete proposal for leaflets in easy-to-understand language. (Scrambled — put this 3rd, right after describing the problems!)',
            ne: 'सरल भाषाका सूचना पर्चाबारे ठोस प्रस्ताव राख्नुहोस्। (क्रम नमिलेको कार्ड — समस्या बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (den kürzlich erhaltenen, schwer verständlichen Bescheid).',
            en: 'State the reason you are writing (the hard-to-understand official notice you just received). (Put this 1st right after the greeting!)',
            ne: 'पत्र लेख्नुको मुख्य कारण (भर्खरै पाएको बुझ्न गाह्रो सरकारी पत्र) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Bedanken Sie sich für die Prüfung Ihres Anliegens und bitten Sie höflich um eine Rückmeldung.',
            en: 'Thank her for considering your suggestion and politely ask for a reply. (Put this 4th, right before signing off!)',
            ne: 'सुझाव विचार गरिदिनुभएकोमा धन्यवाद दिँदै शिष्टतापूर्वक जवाफ माग्नुहोस्। (अन्त्यमा चौथो नम्बरमा राख्नुहोस्!)',
          },
          {
            de: 'Schildern Sie, welche konkreten Probleme durch die komplizierte Amtssprache entstanden sind.',
            en: 'Describe the concrete problems caused by the complicated bureaucratic language. (Put this 2nd, right after the occasion!)',
            ne: 'जटिल सरकारी भाषाले के कस्ता ठोस समस्या आयो स्पष्ट लेख्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled prompt cards covered with specific, constructive details. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (विषय, समस्या, ठोस प्रस्ताव, धन्यवाद/जवाफ अनुरोध) रचनात्मक विवरणसहित समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Cleanly reordered (Betreff → Anrede → Anlass → Probleme → konkreter Vorschlag → Dank & Rückmeldung → Grußformel) in constructive, diplomatic Konjunktiv II.',
            ne: 'कार्डलाई सही औपचारिक क्रममा मिलाउने र गुनासो भए पनि शिष्ट तथा रचनात्मक Konjunktiv II भाषा चलाउने।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and clean sentence structure.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको सानो अक्षर नियम र सफा वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Accurate formal civic phrasing (“Gebührenbescheid”, “Nachweise einreichen”, “anregen”, “einseitiges Merkblatt”, “Prüfung meines Anliegens”).',
            ne: 'उपयुक्त औपचारिक शब्दावली (“Gebührenbescheid”, “anregen”, “Merkblatt”, “Prüfung meines Anliegens”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Vorschlag für verständliche Merkblätter zu amtlichen Bescheiden

Sehr geehrte Frau Bergmann,

ich wende mich heute wegen des aktuellen Wohngeld- und Gebührenbescheids an Sie, den ich in der vergangenen Woche von Ihrem Bürgeramt erhalten habe.

Leider war das mehrseitige Schreiben durch verschachtelte Sätze und juristische Fachbegriffe kaum verständlich. Sowohl für mich als auch für mehrere ältere Nachbarinnen blieb zunächst unklar, welche Nachweise bis zu welcher Frist einzureichen sind, was zu großer Verunsicherung und vermeidbaren Rückfragen bei Ihrer Hotline führte.

Daher würde ich anregen, künftig jedem Bescheid ein einseitiges Merkblatt in klarer, einfacher Sprache beizulegen und online bereitzustellen. Eine kurze Übersicht mit Betrag, Stichtag und Checkliste der benötigten Unterlagen würde vielen Bürgerinnen und Bürgern enorm helfen.

Für die Prüfung meines Anliegens danke ich Ihnen herzlich und würde mich über eine kurze Rückmeldung freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Vorschlag für verständliche Merkblätter zu amtlichen Bescheiden', 'clue'],
            ['ich wende mich heute wegen des aktuellen Wohngeld- und Gebührenbescheids an Sie', 'answer'],
            ['blieb zunächst unklar, welche Nachweise bis zu welcher Frist einzureichen sind, was zu großer Verunsicherung und vermeidbaren Rückfragen bei Ihrer Hotline führte', 'answer'],
            ['Daher würde ich anregen, künftig jedem Bescheid ein einseitiges Merkblatt in klarer, einfacher Sprache beizulegen und online bereitzustellen', 'answer'],
            ['Eine kurze Übersicht mit Betrag, Stichtag und Checkliste der benötigten Unterlagen', 'clue'],
            ['Für die Prüfung meines Anliegens danke ich Ihnen herzlich und würde mich über eine kurze Rückmeldung freuen', 'answer'],
          ],
          why: {
            en: '137 words. Reorders the 4 scrambled cards cleanly (Card 2 → Card 4 → Card 1 → Card 3), stays diplomatic and constructive with Konjunktiv II (“würde ich anregen”, “würde … helfen”), highlights mutual benefit (fewer hotline calls), and closes with proper formal conventions.',
            ne: '१३७ शब्द। छरिएका ४ कार्डलाई तर्कसंगत क्रममा (२ → ४ → १ → ३) मिलाइएको छ, शिष्ट Konjunktiv II (“würde ich anregen”) प्रयोग छ, कार्यालयकै हटलाइन चाप घट्ने फाइदा देखाइएको छ, र औपचारिक ढाँचा पूर्ण छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Bergmann,

Sie sollten unbedingt einfache Zettel für alle Briefe machen. Ich schreibe wegen meinem Brief von letzter Woche. Danke schon mal und antworten Sie mir schnell! Der Brief war viel zu schwer und niemand in meinem Haus hat verstanden, was man schicken muss. Sie müssen die Texte im Amt einfach besser schreiben.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Bergmann', 'trap'],
            ['Sie sollten unbedingt einfache Zettel für alle Briefe machen', 'trap'],
            ['wegen meinem Brief', 'trap'],
            ['antworten Sie mir schnell!', 'trap'],
            ['Sie müssen die Texte im Amt einfach besser schreiben', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 57 words (barely above the 50-word zero-point cutoff). Copies the scrambled order blindly (demanding leaflets and thanking before even explaining the problem), uses casual “Hallo / Viele Grüße”, sounds commanding (“Sie müssen …”, “antworten Sie mir schnell!”), and slips into dative “wegen meinem Brief”.',
            ne: 'जम्मा ५७ शब्द मात्र छ (५० को शून्य-अंक सीमाको एकदम नजिक)। छरिएकै क्रममा लेख्दा समस्या नखुलाउँदै सुझाव र धन्यवाद राखिएको छ, “Hallo / Viele Grüße” अनौपचारिक छ, भाषा आदेशात्मक सुनिन्छ र “wegen meinem Brief” व्याकरण त्रुटि छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Unscramble first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 cards before writing: 1 Occasion → 2 Concrete problems → 3 Constructive proposal → 4 Thanks & reply request.',
            ne: 'लेख्नुअघि ४ कार्डमा क्रम राख्नुहोस्: १ विषय → २ ठोस समस्या → ३ रचनात्मक प्रस्ताव → ४ धन्यवाद र जवाफ अनुरोध।',
          },
          {
            label: { en: '2. Stay diplomatic', ne: '२. शिष्ट र रचनात्मक शैली राख्नुहोस्' },
            en: 'Even when criticizing unclear notices, avoid “Sie müssen”; use polite Konjunktiv II (“würde ich anregen”, “würde sehr helfen”) and formal openings/closings.',
            ne: 'गुनासो गर्दा पनि “Sie müssen” नलेखी शिष्ट Konjunktiv II (“würde ich anregen”) र शुद्ध औपचारिक सम्बोधन/बिदाइ प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Check length & tone', ne: '३. शब्द संख्या र शैली जाँच्नुहोस्' },
            en: 'Aim for 115–135 words, verify “Betreff:”, lowercase first word after the greeting comma, and check genitive/case endings.',
            ne: '११५–१३५ शब्द पुर्‍याउनुहोस्, “Betreff:”, अल्पविरामपछिको सानो अक्षर र शुद्ध कारक जाँच्नुहोस्।',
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
        promptTitle: 'Thema: Mehrsprachigkeit im Alltag – zweisprachige Erziehung, Dialekte pflegen, Englisch als Berufssprache oder Sprachkurse?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie verschiedene Wege, wie Mehrsprachigkeit im Alltag gelebt oder gefördert werden kann.',
            cue: 'zweisprachige Erziehung · Dialekte pflegen · Englisch im Beruf · Sprachkurse',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Umsetzung im Alltag, zeitlicher Einsatz und Wirkung auf Kinder oder Erwachsene).',
            cue: 'Fokus: z. B. zweisprachige Erziehung in der Familie',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Herausforderungen dieser gewählten Möglichkeit sachlich gegeneinander ab.',
            cue: 'Einerseits (kulturelle Wurzeln, kognitive Flexibilität) … andererseits (Ausdauer der Eltern, Gruppendruck im Schulalter)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie sicher auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Wie schaffst du es eigentlich selbst im Alltag in Deutschland, dein Nepali lebendig zu halten, obwohl du im Beruf fast nur Deutsch und Englisch sprichst?',
            en: 'Thanks for your vivid talk! How do you personally keep your Nepali alive in everyday life in Germany when you mostly speak German and English at work?',
            ne: 'तिम्रो राम्रो प्रस्तुतिको लागि धन्यवाद! जर्मनीमा काममा प्रायः जर्मन र अंग्रेजी मात्र बोल्नुपर्दा तिमीले आफ्नो नेपाली भाषा कसरी जीवन्त राखेकी छौ नि?',
          },
          {
            speaker: 'Prüferin (Frau Dr. Weber)',
            gender: 'female',
            de: 'Sollten Schulen in Deutschland Ihrer Meinung nach häufig gesprochene Familiensprachen wie Türkisch, Arabisch oder Nepali regulär als benotetes Wahlfach anerkennen?',
            en: 'In your view, should schools in Germany officially recognize widely spoken heritage languages like Turkish, Arabic, or Nepali as graded elective subjects?',
            ne: 'तपाईंको विचारमा जर्मनीका स्कुलहरूले टर्किस, अरबी वा नेपालीजस्ता धेरै बोलिने घरायसी भाषालाई नियमित ऐच्छिक विषयको रूपमा मान्यता दिनुपर्छ?',
          },
          {
            speaker: 'Prüfer (Herr Hartmann)',
            gender: 'male',
            de: 'Viele Erwachsene glauben, ab vierzig Jahren sei man schlicht zu alt, um neben einem Vollzeitjob noch eine weitere Sprache wirklich gut zu lernen. Was würden Sie solchen Menschen raten?',
            en: 'Many adults believe that past forty you are simply too old to learn another language well alongside a full-time job. What would you advise such people?',
            ne: 'धेरै वयस्कहरू ४० वर्ष कटेपछि पूरा समयको जागिरसँगै नयाँ भाषा राम्ररी सिक्न सकिँदैन भन्ठान्छन्। त्यस्ता मान्छेलाई तपाईं के सल्लाह दिनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Mehrsprachigkeit im Alltag“ beleuchten. In einer offenen und vernetzten Gesellschaft gibt es ganz unterschiedliche Wege, mehrere Sprachen aktiv zu leben: Eltern können ihre Kinder von klein auf zweisprachig erziehen, Regionen können neben dem Hochdeutschen ihre Dialekte pflegen, internationale Betriebe nutzen Englisch als gemeinsame Berufssprache, und Erwachsene können über Abendkurse oder Sprachtandems gezielt neue Sprachen erlernen.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema „Mehrsprachigkeit im Alltag“ beleuchten', 'clue'],
              ['ihre Kinder von klein auf zweisprachig erziehen, Regionen können neben dem Hochdeutschen ihre Dialekte pflegen, internationale Betriebe nutzen Englisch als gemeinsame Berufssprache, und Erwachsene können über Abendkurse oder Sprachtandems gezielt neue Sprachen erlernen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich die zweisprachige Erziehung in der Familie, weil sie die Sprachentwicklung besonders nachhaltig prägt. Im Alltag bedeutet das meist, dass mindestens ein Elternteil konsequent in der eigenen Erstsprache mit dem Kind spricht – etwa beim gemeinsamen Kochen, beim Vorlesen am Abend oder bei regelmäßigen Videogesprächen mit den Großeltern. Wichtig ist dabei kein trockenes Vokabelpauken, sondern dass die Familiensprache mit Wärme, Liedern und echten Alltagsgeschichten verknüpft bleibt, während die Kinder in der Kita und in der Schule ganz selbstverständlich Deutsch lernen.',
            marks: [
              ['Genauer vorstellen möchte ich die zweisprachige Erziehung in der Familie', 'clue'],
              ['dass mindestens ein Elternteil konsequent in der eigenen Erstsprache mit dem Kind spricht', 'answer'],
              ['mit Wärme, Liedern und echten Alltagsgeschichten verknüpft bleibt', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieses Weges. Ein riesiger Vorteil besteht darin, dass Kinder mühelos ein feines Sprachgefühl entwickeln, später leichter weitere Fremdsprachen lernen und eine enge emotionale Brücke zu ihrer Herkunftskultur sowie zu Verwandten behalten. Auf der anderen Seite verlangt zweisprachige Erziehung von Eltern enorme Ausdauer: Spätestens im Schulalter antworten viele Kinder unter dem Einfluss ihrer Freunde lieber auf Deutsch, und ohne passende Kinderbücher oder Unterstützung durch das Umfeld kann die Familiensprache schnell in den Hintergrund geraten. Zusammenfassend ist Mehrsprachigkeit in der Familie eine wertvolle Chance, wenn sie geduldig und ohne Druck gelebt wird. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieses Weges', 'clue'],
              ['mühelos ein feines Sprachgefühl entwickeln, später leichter weitere Fremdsprachen lernen und eine enge emotionale Brücke zu ihrer Herkunftskultur sowie zu Verwandten behalten', 'answer'],
              ['Auf der anderen Seite verlangt zweisprachige Erziehung von Eltern enorme Ausdauer', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Wie schaffst du es eigentlich selbst im Alltag in Deutschland, dein Nepali lebendig zu halten, obwohl du im Beruf fast nur Deutsch und Englisch sprichst?',
            marks: [
              ['dein Nepali lebendig zu halten', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine wirklich persönliche und gute Frage, Moritz! Ich merke tatsächlich, dass mir im Nepali manchmal einzelne neue Fachwörter fehlen, wenn ich sie nicht bewusst nutze. Deshalb telefoniere ich jeden Sonntag ausführlich mit meinen Eltern in Kathmandu, höre beim Kochen regelmäßig nepalesische Podcasts und treffe mich einmal im Monat mit einer kleinen Gruppe nepalesischer Freunde zum Lesen und Diskutieren. So bleibt die Sprache ein fester, lebendiger Teil meines Alltags.',
            marks: [
              ['Das ist eine wirklich persönliche und gute Frage', 'clue'],
              ['telefoniere ich jeden Sonntag ausführlich mit meinen Eltern in Kathmandu, höre beim Kochen regelmäßig nepalesische Podcasts und treffe mich einmal im Monat mit einer kleinen Gruppe nepalesischer Freunde', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Dr. Weber)',
            gender: 'female',
            de: 'Sollten Schulen in Deutschland Ihrer Meinung nach häufig gesprochene Familiensprachen wie Türkisch, Arabisch oder Nepali regulär als benotetes Wahlfach anerkennen?',
            marks: [
              ['Familiensprachen wie Türkisch, Arabisch oder Nepali regulär als benotetes Wahlfach anerkennen', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Diesen Schritt würde ich ausdrücklich begrüßen, sofern er organisatorisch realistisch umgesetzt wird. Natürlich kann nicht jede kleine Schule zwanzig verschiedene Sprachen vor Ort anbieten, aber über regionale Kooperationskurse oder staatlich anerkannte Sprachprüfungen ließe sich das hervorragend lösen. Wenn Jugendliche erleben, dass ihre Familiensprache auf dem Zeugnis genauso viel zählt wie Französisch oder Spanisch, stärkt das ihr Selbstvertrauen und motiviert sie enorm, auch Lesen und Schreiben auf hohem Niveau zu pflegen.',
            marks: [
              ['Diesen Schritt würde ich ausdrücklich begrüßen', 'clue'],
              ['über regionale Kooperationskurse oder staatlich anerkannte Sprachprüfungen ließe sich das hervorragend lösen', 'answer'],
              ['stärkt das ihr Selbstvertrauen und motiviert sie enorm, auch Lesen und Schreiben auf hohem Niveau zu pflegen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Write short keywords only during the 15-minute prep — reading full sentences hurts your Delivery score. Signpost every section clearly (“Genauer vorstellen möchte ich …”, “Kommen wir nun zu den Vor- und Nachteilen …”) and answer both partner and examiner questions with concrete personal or practical examples.',
          ne: '१५ मिनेटको तयारीमा मुख्य शब्द मात्र टिपेर स्वतन्त्र रूपमा बोल्नुहोस्। हरेक खण्ड स्पष्ट संकेत शब्दले जोड्नुहोस् र साथी तथा परीक्षक दुवैको प्रश्नमा ठोस र व्यावहारिक उदाहरणसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Use 8 minutes to jot 4 keyword lists for your Teil 1 talk and save 7 minutes to outline your Teil 2 plain-language debate.',
            ne: 'भाग १ का ४ बुँदाका मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost each shift', ne: '२. हरेक मोड स्पष्ट जनाउनुहोस्' },
            en: 'Announce your focus option, your pro/contra switch, and your closing question invitation aloud so examiners track your structure effortlessly.',
            ne: 'आफूले छानेको विकल्प, फाइदा-बेफाइदाको मोड र प्रश्न निमन्त्रणा स्पष्ट बोलेर सुनाउनुहोस्।',
          },
          {
            label: { en: '3. Give concrete Q&A', ne: '३. प्रश्नोत्तरमा ठोस उत्तर दिनुहोस्' },
            en: 'Start warmly (“Das ist eine gute Frage …”) and deliver 2–3 structured sentences backed by a real-life example or balanced condition.',
            ne: '“Das ist eine gute Frage …” बाट सुरु गरेर वास्तविक उदाहरण वा व्यावहारिक सर्तसहित २–३ सन्तुलित वाक्यमा जवाफ दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollten alle offiziellen Behördenbriefe und Formulare in Deutschland standardmäßig in einfacher, leicht verständlicher Sprache verfasst sein?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob alle offiziellen Behördenbriefe standardmäßig in einfacher Sprache verfasst sein sollten.',
            cue: 'Meiner Überzeugung nach … / Bei einer generellen Pflicht habe ich Bedenken …',
          },
          {
            head: '2. Teilhabe & Effizienz (Pro)',
            prompt: 'Bessere Verständlichkeit für Millionen Bürgerinnen, Ältere und Zugewanderte · weniger falsche Anträge und weniger Rückfragen an Hotlines.',
            cue: 'Demokratische Teilhabe & weniger Rückfragen',
          },
          {
            head: '3. Rechtssicherheit & Aufwand (Kontra)',
            prompt: 'Juristische Begriffe sind vor Gericht eindeutig definiert · hoher Zeit- und Kostenaufwand für Umschulungen und tausende Formulare.',
            cue: 'Juristische Genauigkeit & Verwaltungsaufwand',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Einwände Ihres Partners direkt auf und entwickeln Sie in der letzten Minute eine praktikable gemeinsame Lösung.',
            cue: 'Könnten wir uns auf folgenden Mittelweg einigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Aber juristische Begriffe gibt es ja nicht aus Schikane, sondern weil sie vor Gericht eindeutig festgelegt sind! Wenn jeder Brief stark vereinfacht wird, drohen doch endlose Streitigkeiten über unklare Formulierungen.',
            en: 'But legal terms do not exist to annoy people — they are precisely defined for court! If every letter is heavily simplified, wouldn’t that trigger endless disputes over vague wording?',
            ne: 'तर कानुनी शब्द कसैलाई दुःख दिन राखिएका होइनन्, अदालतमा स्पष्ट अर्थ लागोस् भनेर राखिएका हुन् नि! हरेक पत्र धेरै सरल बनाउँदा अस्पष्टताले झन् विवाद बढ्दैन र?',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Und hast du an den gewaltigen Aufwand gedacht? In Deutschland gibt es tausende verschiedene Bescheide in Bund, Ländern und Gemeinden – wer soll das alles umschreiben und das ohnehin überlastete Personal schulen?',
            en: 'And have you thought about the massive workload? Germany has thousands of different notices across federal, state, and local offices — who is going to rewrite all of them and train already overworked staff?',
            ne: 'अनि त्यसको विशाल खर्च र मेहनतबारे सोचेकी छौ? जर्मनीमा हजारौँ थरी सरकारी फारम छन् — पहिले नै कामको चापमा रहेका कर्मचारीलाई तालिम दिएर ती सबै कसले फेरि लेख्ने?',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Würde es nicht völlig ausreichen, die juristischen Bescheide unverändert zu lassen und stattdessen auf Wunsch eine freiwillige telefonische Erklärhilfe oder ein kurzes Online-Video anzubieten?',
            en: 'Wouldn’t it be completely enough to keep the legal notices unchanged and instead offer an optional phone helpline or short online explainer video on request?',
            ne: 'कानुनी पत्र जस्ताको तस्तै राखेर चाहिएको मान्छेका लागि फोनमा बुझाइदिने सेवा वा अनलाइनमा छोटो भिडियो राख्दा नै पुग्दैन र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt mit unserer Streitfrage beginnen. Ich spreche mich klar dafür aus, dass offizielle Behördenbriefe und Formulare in Deutschland künftig standardmäßig in klarer, einfacher Sprache verfasst werden. Selbst viele deutsche Muttersprachler verzweifeln an langen Paragrafenketten, ganz zu schweigen von älteren Menschen oder Zugewanderten. Wenn jeder auf den ersten Blick versteht, was das Amt verlangt und welche Frist gilt, stärkt das das Vertrauen in den Staat und erspart den Behörden zahllose verunsicherte Anrufe.',
            marks: [
              ['Ich spreche mich klar dafür aus, dass offizielle Behördenbriefe und Formulare in Deutschland künftig standardmäßig in klarer, einfacher Sprache verfasst werden', 'answer'],
              ['stärkt das das Vertrauen in den Staat und erspart den Behörden zahllose verunsicherte Anrufe', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Deinen Wunsch nach verständlichen Briefen teile ich grundsätzlich, aber eine Pflicht für alle Schreiben halte ich für riskant. Juristische Fachbegriffe stehen dort ja nicht zum Spaß, sondern weil sie vor dem Verwaltungsgericht rechtlich eindeutig definiert sind. Sobald ein Bescheid zu stark vereinfacht wird, könnten wichtige Feinheiten verloren gehen und am Ende sogar mehr Klagen entstehen.',
            marks: [
              ['Deinen Wunsch nach verständlichen Briefen teile ich grundsätzlich, aber', 'clue'],
              ['weil sie vor dem Verwaltungsgericht rechtlich eindeutig definiert sind', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen sehr berechtigten Punkt an – Rechtssicherheit darf natürlich niemals geopfert werden. Allerdings zeigen erfolgreiche Modellprojekte wie in Bremen, dass sich Klarheit und rechtliche Genauigkeit überhaupt nicht widersprechen müssen: Viele Briefe sind gar nicht wegen der Gesetze so unverständlich, sondern wegen veralteter Floskeln und unnötiger Passivkonstruktionen, die man problemlos auflösen kann.',
            marks: [
              ['Da sprichst du einen sehr berechtigten Punkt an', 'clue'],
              ['dass sich Klarheit und rechtliche Genauigkeit überhaupt nicht widersprechen müssen', 'answer'],
              ['wegen veralteter Floskeln und unnötiger Passivkonstruktionen, die man problemlos auflösen kann', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Gut, veraltete Floskeln kann man sicher streichen. Trotzdem bleibt der enorme Zeit- und Kostenaufwand: Tausende Formulare bei Bund, Ländern und Gemeinden auf einmal umzuschreiben und überlastete Sachbearbeiterinnen zu schulen, dauert Jahre. Wäre es nicht realistischer, die Briefe unverändert zu lassen und nur bei Bedarf eine Erklär-Hotline anzubieten?',
            marks: [
              ['bleibt der enorme Zeit- und Kostenaufwand', 'trap'],
              ['nur bei Bedarf eine Erklär-Hotline anzubieten', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Dass man nicht alle tausend Formulare über Nacht umstellen kann, leuchtet mir völlig ein; eine bloße Hotline würde aber genau jene Menschen im Stich lassen, die sich nicht trauen anzurufen oder stundenlang in Warteschleifen hängen. Wie wäre folgender schrittweiser Kompromiss: Wir starten verpflichtend bei den zehn häufigsten Alltagsbescheiden – etwa Steuer, Wohngeld, Kindergeld und Renteninfo – mit einem klaren Zwei-Seiten-Aufbau. Auf Seite eins stehen Entscheidung, Betrag und Frist in einfacher, verständlicher Alltagssprache, und auf Seite zwei folgt der rechtsverbindliche juristische Wortlaut samt Hinweis auf zertifizierte Leichte Sprache.',
            marks: [
              ['Dass man nicht alle tausend Formulare über Nacht umstellen kann, leuchtet mir völlig ein', 'clue'],
              ['Wie wäre folgender schrittweiser Kompromiss', 'clue'],
              ['Auf Seite eins stehen Entscheidung, Betrag und Frist in einfacher, verständlicher Alltagssprache, und auf Seite zwei folgt der rechtsverbindliche juristische Wortlaut', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Mit dieser gestuften Zweiteilung bin ich voll und ganz einverstanden! So bleibt die volle Rechtssicherheit auf Seite zwei gewahrt, die Behörden werden nicht überfordert, und Millionen Bürgerinnen erfassen auf Seite eins sofort das Wichtigste. Halten wir das als gemeinsames Ergebnis fest.',
            marks: [
              ['Mit dieser gestuften Zweiteilung bin ich voll und ganz einverstanden', 'clue'],
              ['Halten wir das als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Earn full B2 Interaction marks by explicitly acknowledging your partner’s last objection (“Da sprichst du einen sehr berechtigten Punkt an …”, “Dass man nicht alle tausend Formulare über Nacht umstellen kann, leuchtet mir völlig ein …”) before introducing a well-built compromise.',
          ne: 'साथीको भर्खरैको आपत्तिलाई स्पष्ट स्वीकार गरेर (“Da sprichst du einen sehr berechtigten Punkt an …”, “leuchtet mir völlig ein …”) जवाफ फर्काए र अन्त्यमा दुवै पक्षलाई मान्य हुने ठोस सम्झौतामा पुगे B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Map both sides', ne: '१. दुवै पक्षको खाका बनाउनुहोस्' },
            en: 'During prep, write down 2 strong Pro points, 2 expected Contra objections (legal safety, workload), and 1 smart middle-ground compromise.',
            ne: 'तयारीमै पक्षका २ बलिया तर्क, विपक्षका २ सम्भावित आपत्ति (कानुनी सटीकता, कामको चाप) र १ व्यावहारिक सम्झौता टिप्नुहोस्।',
          },
          {
            label: { en: '2. Link every turn', ne: '२. हरेक पालो जोडेर बोल्नुहोस्' },
            en: 'Keep each contribution to 30–40 seconds, react directly to your partner’s previous point, and then advance the debate.',
            ne: 'एक पालो ३०–४० सेकेन्ड मात्र राख्नुहोस्: पहिला साथीको कुरामा प्रतिक्रिया दिनुहोस् अनि मात्र आफ्नो नयाँ तर्क थप्नुहोस्।',
          },
          {
            label: { en: '3. Agree concretely', ne: '३. ठोस सहमतिमा टुंग्याउनुहोस्' },
            en: 'In minute 4, bridge both sides with “Wie wäre folgender schrittweiser Kompromiss …” so both speakers end on a clear decision.',
            ne: 'चौथो मिनेटतिर “Wie wäre folgender schrittweiser Kompromiss …” भनेर स्पष्ट साझा निष्कर्षमा बहस समाप्त गर्नुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_17
