// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 20
// Theme: Finanzen, Inflation & Vorsorge (Finanzbildung als Schulfach, Altersvorsorge für junge Generationen, Steigende Lebenshaltungskosten, Ratenzahlungs-Fallen im Onlinehandel, Verbraucher-Vertragsregeln)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_20 = {
  id: 'b2-20',
  level: 'b2',
  title: 'Übungssatz 20 · Finanzen, Inflation & Vorsorge',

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
            prompt: 'Die Schuldnerberatung der Verbraucherzentrale bietet auch Beratungstermine am Abend an.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Welche Unterlagen soll man zum ersten Beratungsgespräch unbedingt mitbringen?',
            options: [
              { key: 'a', label: 'a', text: 'Die Kontoauszüge der letzten drei Monate.' },
              { key: 'b', label: 'b', text: 'Alle Kassenbons aus dem Supermarkt.' },
              { key: 'c', label: 'c', text: 'Den Arbeitsvertrag der Eltern.' },
            ],
            answer: 'a',
          },
        ],
        clips: [
          // --- TEXT 1 (Aufgaben 1–2) ---
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Marek',
                gender: 'male',
                de: 'Hast du unsere neue Stromabrechnung und die Ausgaben für unsere Wohngemeinschaft gesehen, Svenja? Allein im letzten Monat haben wir fast neunzig Euro mehr für Strom und Lebensmittel bezahlt als im Vorjahr.',
                marks: [
                  ['fast neunzig Euro mehr für Strom und Lebensmittel bezahlt', 'clue'],
                ],
              },
              {
                speaker: 'Svenja',
                gender: 'female',
                de: 'Ja, das habe ich gestern Abend schon durchgerechnet. Zuerst dachte ich kurz daran, beim Wocheneinkauf einfach weniger frisches Gemüse zu nehmen. Allerdings möchte ich auf keinen Fall an gesundem Essen sparen – stattdessen sollten wir endlich den teuren Grundversorgungstarif beim Strom wechseln und abends wieder öfter größere Portionen gemeinsam kochen.',
                marks: [
                  ['beim Wocheneinkauf einfach weniger frisches Gemüse zu nehmen', 'trap'],
                  ['Allerdings möchte ich auf keinen Fall an gesundem Essen sparen', 'answer'],
                  ['den teuren Grundversorgungstarif beim Strom wechseln', 'clue'],
                ],
              },
              {
                speaker: 'Marek',
                gender: 'male',
                de: 'Gute Idee! Und wie behalten wir bei den gemeinsamen Einkäufen den Überblick? Sollen wir wieder alle Kassenbons in einer Schachtel sammeln oder eine feste Monatspauschale ohne Belege festlegen?',
                marks: [
                  ['alle Kassenbons in einer Schachtel sammeln', 'trap'],
                  ['eine feste Monatspauschale ohne Belege festlegen', 'trap'],
                ],
              },
              {
                speaker: 'Svenja',
                gender: 'female',
                de: 'In der Schachtel verschwindet ständig die Hälfte der Zettel, und eine starre Pauschale ist unfair, wenn jemand zwei Wochen unterwegs ist. Am besten laden wir uns eine kostenlose Gemeinschafts-App herunter, in die jeder seinen Einkauf direkt an der Kasse einträgt – dann rechnet das Programm am Monatsende alles centgenau aus.',
                marks: [
                  ['In der Schachtel verschwindet ständig die Hälfte der Zettel', 'trap'],
                  ['eine starre Pauschale ist unfair', 'trap'],
                  ['Am besten laden wir uns eine kostenlose Gemeinschafts-App herunter, in die jeder seinen Einkauf direkt an der Kasse einträgt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Svenja schlägt vor, in der Wohngemeinschaft künftig deutlich weniger frisches Gemüse zu kaufen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Erstgedanke-dann-Wende-Falle',
                  en: 'First-thought-then-pivot trap',
                  ne: 'पहिलो सोचपछि विचार बदलिने जाल',
                },
                evidence: 'Allerdings möchte ich auf keinen Fall an gesundem Essen sparen',
                explain: {
                  en: 'Cutting back on fresh vegetables was only a brief first thought. Right after “Allerdings”, Svenja firmly refuses to save money on healthy food.',
                  ne: 'ताजा तरकारी घटाउने त उनको क्षणिक सोच मात्र थियो। “Allerdings” पछि उनी स्वस्थ खानामा कुनै हालतमा खर्च नघटाउने स्पष्ट पार्छिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wie möchte Svenja die gemeinsamen Einkäufe der Wohngemeinschaft am liebsten abrechnen?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit einer Papiersammlung aller Kassenbons in einer Schachtel.' },
                  { key: 'b', label: 'b', text: 'Über eine kostenlose Gemeinschafts-App mit direkter Eintragung.' },
                  { key: 'c', label: 'c', text: 'Durch eine feste monatliche Pauschale ohne Einzelbelege.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnte-Vorschläge-Falle',
                  en: 'Rejected-options trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Am besten laden wir uns eine kostenlose Gemeinschafts-App herunter, in die jeder seinen Einkauf direkt an der Kasse einträgt',
                explain: {
                  en: 'Svenja rejects the receipt box (slips get lost) and the flat monthly fee (unfair when traveling), preferring a free shared app.',
                  ne: 'उनले रसिदको बाकस (बिल हराउने) र निश्चित मासिक रकम (बाहिर जाँदा अन्याय हुने) दुवै अस्वीकार गर्दै नि:शुल्क साझा एप सुझाउँछिन्।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Guten Tag, Herr Vogt. Ich habe auf Ihrer Webseite gelesen, dass Ihre Bank vier Prozent Zinsen auf das neue Tagesgeldkonto bietet. Bekomme ich diesen Zinssatz dann dauerhaft für mein gesamtes Guthaben?',
                marks: [
                  ['vier Prozent Zinsen auf das neue Tagesgeldkonto bietet', 'clue'],
                  ['dauerhaft für mein gesamtes Guthaben', 'trap'],
                ],
              },
              {
                speaker: 'Herr Vogt',
                gender: 'male',
                de: 'Gut, dass Sie genau nachfragen, Frau Shrestha. Die vier Prozent sind ein befristeter Aktionszins ausschließlich für neue Kundinnen und Kunden in den ersten vier Monaten. Danach sinkt die Verzinsung auf unseren regulären Satz von eineinhalb Prozent, wobei Ihr Geld natürlich jederzeit ohne Kündigungsfrist verfügbar bleibt.',
                marks: [
                  ['Die vier Prozent sind ein befristeter Aktionszins ausschließlich für neue Kundinnen und Kunden in den ersten vier Monaten', 'answer'],
                  ['Danach sinkt die Verzinsung auf unseren regulären Satz von eineinhalb Prozent', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Verstehe. Ich möchte nämlich rund dreitausend Euro als persönlichen Notgroschen zurücklegen, falls einmal meine Waschmaschine kaputtgeht oder ich eine Mietkaution brauche. Wäre dafür ein fünfjähriges Festgeld oder lieber der Kauf einzelner Technologieaktien sinnvoller?',
                marks: [
                  ['dreitausend Euro als persönlichen Notgroschen zurücklegen', 'clue'],
                  ['ein fünfjähriges Festgeld', 'trap'],
                  ['Kauf einzelner Technologieaktien', 'trap'],
                ],
              },
              {
                speaker: 'Herr Vogt',
                gender: 'male',
                de: 'Für eine eiserne Reserve rate ich von beiden Varianten klar ab: Beim Festgeld kommen Sie fünf Jahre lang nicht an Ihr Geld heran, und einzelne Aktien können genau dann stark im Minus stehen, wenn Sie das Geld dringend brauchen. Für Ihren Notgroschen ist das flexibel verfügbare Tagesgeldkonto trotz des später etwas niedrigeren Zinses eindeutig die richtige Wahl.',
                marks: [
                  ['rate ich von beiden Varianten klar ab', 'trap'],
                  ['Für Ihren Notgroschen ist das flexibel verfügbare Tagesgeldkonto trotz des später etwas niedrigeren Zinses eindeutig die richtige Wahl', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Der beworbene Zinssatz von vier Prozent gilt bei diesem Tagesgeldkonto nur für einen begrenzten Anfangszeitraum.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Bedingungs-Genauigkeit',
                  en: 'Condition-precision check',
                  ne: 'सर्तको सटीक जाँच',
                },
                evidence: 'Die vier Prozent sind ein befristeter Aktionszins ausschließlich für neue Kundinnen und Kunden in den ersten vier Monaten.',
                explain: {
                  en: 'Herr Vogt confirms that 4% is a limited promotional rate for only the first four months before dropping to 1.5%.',
                  ne: 'Herr Vogt ले ४ प्रतिशत ब्याज सुरुको चार महिनाका लागि मात्र अस्थायी अफर भएको स्पष्ट पार्छन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Welche Anlageform empfiehlt Herr Vogt für Lakshmis dreitausend Euro Notgroschen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein flexibel verfügbares Tagesgeldkonto trotz später niedrigerer Zinsen.' },
                  { key: 'b', label: 'b', text: 'Ein Festgeldkonto mit fünfjähriger Bindungsfrist.' },
                  { key: 'c', label: 'c', text: 'Einzelne Technologieaktien mit hohen Gewinnchancen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgeratene-Alternativen-Falle',
                  en: 'Advised-against alternatives trap',
                  ne: 'रोकिएका विकल्पको जाल',
                },
                evidence: 'Für Ihren Notgroschen ist das flexibel verfügbare Tagesgeldkonto trotz des später etwas niedrigeren Zinses eindeutig die richtige Wahl.',
                explain: {
                  en: 'He warns against five-year fixed deposits (locked up) and single stocks (volatile), clearly advising the daily-access savings account for emergencies.',
                  ne: 'पाँच वर्षे मुद्दतीमा पैसा अड्किने र सेयरमा जोखिम हुने भएकाले आपत्कालीन बचतका लागि जहिले पनि निकाल्न मिल्ने Tagesgeldkonto नै ठीक हुने उनको सल्लाह छ।',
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
                de: 'Angesichts hoher Preise im Einzelhandel erleben lokale Tauschinitiativen gerade einen echten Aufschwung. In Bremen lädt ein Stadtteilverein jeden Monat zur offenen Tauschbörse ein. Unser Reporter Fabian Koch war vor Ort.',
                marks: [
                  ['lokale Tauschinitiativen gerade einen echten Aufschwung', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Als die Gründerinnen vor zwei Jahren starteten, lagen auf den Tischen tatsächlich erst einmal nur gebrauchte Kinderjacken und Gummistiefel. Mittlerweile umfasst das kostenlose Angebot jedoch auch gut erhaltene Bürokleidung, Küchengeräte und Sportausrüstung für Erwachsene. Und über mangelnde Unterstützung kann der Verein kaum klagen: Für den freiwilligen Auf- und Abbau gibt es längst eine Warteliste.',
                marks: [
                  ['tatsächlich erst einmal nur gebrauchte Kinderjacken und Gummistiefel', 'trap'],
                  ['Mittlerweile umfasst das kostenlose Angebot jedoch auch gut erhaltene Bürokleidung, Küchengeräte und Sportausrüstung für Erwachsene', 'answer'],
                  ['Für den freiwilligen Auf- und Abbau gibt es längst eine Warteliste', 'trap'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Eine Entwicklung hat die Organisatorinnen allerdings wirklich verblüfft: Während Studierende wie erwartet zahlreich vorbeischauen, besteht fast die Hälfte der Stammgäste inzwischen aus gut verdienenden Berufstätigen, die bewusst Geld sparen und zugleich weniger neue Wegwerfmode kaufen möchten.',
                marks: [
                  ['hat die Organisatorinnen allerdings wirklich verblüfft', 'clue'],
                  ['Während Studierende wie erwartet zahlreich vorbeischauen', 'trap'],
                  ['besteht fast die Hälfte der Stammgäste inzwischen aus gut verdienenden Berufstätigen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Die Bremer Tauschbörse beschränkt ihr Angebot bis heute ausschließlich auf Kinderkleidung.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Damals-vs.-Heute-Falle',
                  en: 'Then-vs.-now shift trap',
                  ne: 'पहिले र अहिलेको समय-फरक जाल',
                },
                evidence: 'Mittlerweile umfasst das kostenlose Angebot jedoch auch gut erhaltene Bürokleidung, Küchengeräte und Sportausrüstung für Erwachsene.',
                explain: {
                  en: 'Children’s jackets and boots were only the starting point two years ago (“erst einmal”). Today (“Mittlerweile”) the swap includes adult office wear, kitchen appliances, and sports gear.',
                  ne: 'बच्चाका लुगा त दुई वर्षअघिको सुरुवात मात्र थियो। अहिले (“Mittlerweile”) ठूलाका लुगा, भान्साका सामान र खेलकुद सामग्रीसमेत साटासाट हुन्छ।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Welche Beobachtung hat die Organisatorinnen der Tauschbörse am meisten überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Es finden sich kaum noch freiwillige Helferinnen für den Aufbau.' },
                  { key: 'b', label: 'b', text: 'Studierende nutzen das Tauschangebot seltener als gedacht.' },
                  { key: 'c', label: 'c', text: 'Beinahe die Hälfte der regelmäßigen Besucher sind gut verdienende Berufstätige.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-fact trap',
                  ne: 'उल्टो तथ्यको जाल',
                },
                evidence: 'besteht fast die Hälfte der Stammgäste inzwischen aus gut verdienenden Berufstätigen',
                explain: {
                  en: 'Volunteers have a waiting list and students come in large numbers as expected (ruling out a and b). The real surprise is that nearly half of regulars are well-earning professionals.',
                  ne: 'स्वयंसेवकको त वेटिङ लिस्ट छ र विद्यार्थी पनि सोचेजस्तै आउँछन्। अचम्मको कुरा चाहिँ झन्डै आधा नियमित आगन्तुक राम्रो कमाइ भएका जागिरे हुनु हो।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Nadine',
                gender: 'female',
                de: 'Sag mal, Tarik, nutzt du beim Online-Shoppen eigentlich immer noch diese Funktion, bei der man erst nach dreißig Tagen oder in drei kleinen Raten zahlt? Du fandest das im letzten Herbst doch so bequem.',
                marks: [
                  ['erst nach dreißig Tagen oder in drei kleinen Raten zahlt', 'trap'],
                  ['im letzten Herbst doch so bequem', 'trap'],
                ],
              },
              {
                speaker: 'Tarik',
                gender: 'male',
                de: 'Ehrlich gesagt habe ich das nach einer ziemlich teuren Lektion komplett sein lassen. Online bestelle ich zwar weiterhin gelegentlich, aber ich bezahle heute grundsätzlich sofort. Letzten Winter habe ich nämlich wegen dieser Ratenzahlungen über sechzig Euro an Mahngebühren draufgezahlt.',
                marks: [
                  ['nach einer ziemlich teuren Lektion komplett sein lassen', 'answer'],
                  ['über sechzig Euro an Mahngebühren draufgezahlt', 'clue'],
                ],
              },
              {
                speaker: 'Nadine',
                gender: 'female',
                de: 'Sechzig Euro? Wie konnte das denn passieren? Hat deine Bankkarte nicht funktioniert oder hat ein Händler doppelt abgebucht?',
                marks: [
                  ['Hat deine Bankkarte nicht funktioniert', 'trap'],
                  ['hat ein Händler doppelt abgebucht', 'trap'],
                ],
              },
              {
                speaker: 'Tarik',
                gender: 'male',
                de: 'Weder noch – meine Karte lief einwandfrei, und die Abrechnungen der Läden stimmten auch. Das Problem war allein mein eigener Überblick: Ich hatte gleichzeitig fünf kleine Bestellungen bei verschiedenen Zahlungsdiensten mit völlig unterschiedlichen Fristen offen und habe im Prüfungsstress schlicht zwei Fälligkeitstermine übersehen.',
                marks: [
                  ['meine Karte lief einwandfrei, und die Abrechnungen der Läden stimmten auch', 'trap'],
                  ['fünf kleine Bestellungen bei verschiedenen Zahlungsdiensten mit völlig unterschiedlichen Fristen offen und habe im Prüfungsstress schlicht zwei Fälligkeitstermine übersehen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Tarik hat nach schlechten Erfahrungen mit Mahngebühren aufgehört, online auf Raten zu kaufen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Damals-vs.-Heute-Genauigkeit',
                  en: 'Past-habit vs. current-rule check',
                  ne: 'पुरानो बानी र अहिलेको नियम छुट्याउने',
                },
                evidence: 'Ehrlich gesagt habe ich das nach einer ziemlich teuren Lektion komplett sein lassen. ... ich bezahle heute grundsätzlich sofort.',
                explain: {
                  en: 'Although Tarik used deferred payments last autumn, after paying over €60 in late fees he stopped completely and now pays immediately.',
                  ne: 'पोहोर किस्ताबन्दी चलाए पनि ६० युरोभन्दा बढी जरिवाना तिरेपछि Tarik ले अहिले पूरै छाडेर तुरुन्तै पैसा तिर्ने बानी बसालेका छन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Wodurch entstanden bei Tarik die unerwarteten Mahngebühren?',
                options: [
                  { key: 'a', label: 'a', text: 'Seine Bankkarte war wegen eines technischen Fehlers gesperrt.' },
                  { key: 'b', label: 'b', text: 'Durch mehrere getrennte Zahlungsfristen übersah er einzelne Termine.' },
                  { key: 'c', label: 'c', text: 'Ein Online-Shop buchte eine Bestellung versehentlich zweimal ab.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Ursachen-Falle',
                  en: 'Ruled-out causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'fünf kleine Bestellungen bei verschiedenen Zahlungsdiensten mit völlig unterschiedlichen Fristen offen und habe im Prüfungsstress schlicht zwei Fälligkeitstermine übersehen.',
                explain: {
                  en: 'Tarik rules out card issues and double billing (“Weder noch”). Having five small orders with different deadlines made him miss two due dates during exams.',
                  ne: 'कार्ड बिग्रिएको र दोहोरो बिल दुवै नकार्दै उनले फरक-फरक मिति भएका पाँचवटा अर्डरमा अलमलिएर दुईवटा म्याद छुटाएको बताउँछन्।',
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
                de: 'Zum Schluss ein praktischer Hinweis für Auszubildende und junge Berufstätige: Die Volkshochschule veranstaltet am kommenden Samstag wieder ihren beliebten Praxis-Workshop zur ersten eigenen Steuererklärung. Kursleiterin Birgit Albrecht erklärt, was auf dem Programm steht.',
                marks: [
                  ['Praxis-Workshop zur ersten eigenen Steuererklärung', 'clue'],
                ],
              },
              {
                speaker: 'Frau Albrecht',
                gender: 'female',
                de: 'Viele junge Menschen schieben ihre Steuererklärung jahrelang auf, weil sie glauben, man bräuchte unbedingt eine teure Steuersoftware oder eine bezahlte Beratung. Das ist gar nicht nötig: Wir arbeiten im Kurs direkt mit dem kostenlosen staatlichen Online-Portal, und Laptops stellen wir im Seminarraum bereit. Sie müssen lediglich Ihre Steuer-Identifikationsnummer und die Jahreslohnabrechnung mitbringen.',
                marks: [
                  ['man bräuchte unbedingt eine teure Steuersoftware oder eine bezahlte Beratung', 'trap'],
                  ['Das ist gar nicht nötig: Wir arbeiten im Kurs direkt mit dem kostenlosen staatlichen Online-Portal', 'answer'],
                ],
              },
              {
                speaker: 'Frau Albrecht',
                gender: 'female',
                de: 'Während wir im Frühjahr noch einen Spezialkurs zur Buchhaltung für selbstständige Freiberufler angeboten haben und die steuerliche Förderung der Altersvorsorge erst im November dran ist, konzentrieren wir uns diesen Samstag ganz konkret darauf, wie Angestellte und Auszubildende ihre Fahrtkosten, Arbeitsmittel und berufsbedingten Umzugskosten korrekt geltend machen.',
                marks: [
                  ['im Frühjahr noch einen Spezialkurs zur Buchhaltung für selbstständige Freiberufler', 'trap'],
                  ['die steuerliche Förderung der Altersvorsorge erst im November dran ist', 'trap'],
                  ['wie Angestellte und Auszubildende ihre Fahrtkosten, Arbeitsmittel und berufsbedingten Umzugskosten korrekt geltend machen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Für die Teilnahme am Steuer-Workshop müssen Berufseinsteiger eine kostenpflichtige Steuersoftware kaufen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Mythos-Widerlegung-Falle',
                  en: 'Debunked-myth trap',
                  ne: 'भ्रम खण्डनको जाल',
                },
                evidence: 'Das ist gar nicht nötig: Wir arbeiten im Kurs direkt mit dem kostenlosen staatlichen Online-Portal',
                explain: {
                  en: 'Paid tax software is mentioned only as a common misconception (“Das ist gar nicht nötig”) — the workshop uses the free government portal.',
                  ne: 'महँगो सफ्टवेयर चाहिन्छ भन्ने भ्रम मात्र हो; वर्कसपमा नि:शुल्क सरकारी अनलाइन पोर्टलबाटै सिकाइन्छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Welcher Schwerpunkt steht beim Workshop am kommenden Samstag im Mittelpunkt?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Buchhaltung für selbstständige Freiberuflerinnen.' },
                  { key: 'b', label: 'b', text: 'Die steuerliche Förderung privater Rentenverträge.' },
                  { key: 'c', label: 'c', text: 'Das Absetzen von Fahrt-, Arbeitsmittel- und Umzugskosten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Termin-Verwechslung-Falle (Frühjahr / November / Samstag)',
                  en: 'Wrong-date topic trap',
                  ne: 'अर्कै मितिको विषयमा झुक्किने जाल',
                },
                evidence: 'konzentrieren wir uns diesen Samstag ganz konkret darauf, wie Angestellte und Auszubildende ihre Fahrtkosten, Arbeitsmittel und berufsbedingten Umzugskosten korrekt geltend machen.',
                explain: {
                  en: 'Freelance accounting was in spring and pension tax breaks are in November. This Saturday focuses on deducting commuting, work equipment, and work-related moving costs.',
                  ne: 'फ्रिल्यान्सरको हिसाबकिताब वसन्तमा भयो र पेन्सन कर छुट नोभेम्बरमा हुन्छ। यो शनिबार यातायात, कामका सामान र सरुवा खर्च करमा कटाउने तरिका सिकाइन्छ।',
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
          'Sie hören im Radio ein Interview mit der Verbraucherschützerin Dr. Katja Sommer über steigende Lebenshaltungskosten und versteckte Preisstrategien im Supermarkt. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Seit wann beobachtet das Team von Frau Doktor Sommer versteckte Preiserhöhungen besonders systematisch?',
          options: [
            { key: 'a', label: 'a', text: 'Seit einem Jahr.' },
            { key: 'b', label: 'b', text: 'Seit vier Jahren.' },
            { key: 'c', label: 'c', text: 'Seit zehn Jahren.' },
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
                de: 'Willkommen bei „Wirtschaft im Alltag“. Mein Gast heute ist Frau Doktor Katja Sommer, Leiterin unseres regionalen Marktwächters für Ernährung und Preise. Seit vier Jahren beobachten Sie versteckte Preiserhöhungen systematisch. Worüber beschweren sich Verbraucherinnen und Verbraucher derzeit am häufigsten – über teure Luxusprodukte oder über Lieferverzögerungen im Onlinehandel?',
                marks: [
                  ['Seit vier Jahren', 'clue'],
                  ['teure Luxusprodukte oder über Lieferverzögerungen im Onlinehandel', 'trap'],
                ],
              },
              {
                speaker: 'Frau Doktor Sommer',
                gender: 'female',
                de: 'Weder Luxusartikel noch späte Pakete stehen ganz oben in unserem Postfach. Den größten Ärger lösen seit Monaten sogenannte Mogelpackungen bei alltäglichen Lebensmitteln aus: Der Verkaufspreis und die äußere Größe der Verpackung bleiben auf den ersten Blick unverändert, doch im Inneren stecken plötzlich fünfzehn bis zwanzig Prozent weniger Inhalt. Viele Kundinnen fühlen sich dadurch schlicht getäuscht.',
                marks: [
                  ['Weder Luxusartikel noch späte Pakete stehen ganz oben', 'trap'],
                  ['Der Verkaufspreis und die äußere Größe der Verpackung bleiben auf den ersten Blick unverändert, doch im Inneren stecken plötzlich fünfzehn bis zwanzig Prozent weniger Inhalt', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Gleichzeitig werben fast alle Supermarktketten mit eigenen Rabatt-Apps auf dem Smartphone. Helfen diese Treueprogramme Haushalten wirklich spürbar beim Sparen?',
                marks: [
                  ['Rabatt-Apps auf dem Smartphone', 'clue'],
                ],
              },
              {
                speaker: 'Frau Doktor Sommer',
                gender: 'female',
                de: 'Bei einzelnen Aktionsprodukten lässt sich damit durchaus mal ein Euro sparen, das stimmt. Unsere Begleitstudie mit zweihundert Haushalten zeigte jedoch einen überraschenden Nebeneffekt: Durch personalisierte Benachrichtigungen und zeitlich knappe Gutscheine landen deutlich mehr spontane Zusatzartikel im Einkaufswagen, sodass App-Nutzende am Monatsende oft sogar etwas mehr ausgeben als ohne App.',
                marks: [
                  ['Bei einzelnen Aktionsprodukten lässt sich damit durchaus mal ein Euro sparen', 'trap'],
                  ['landen deutlich mehr spontane Zusatzartikel im Einkaufswagen, sodass App-Nutzende am Monatsende oft sogar etwas mehr ausgeben als ohne App', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wenn Apps also tückisch sein können: Welcher einfache Spartipp im Supermarkt entlastet das Haushaltsbudget denn nachweislich am stärksten?',
                marks: [
                  ['entlastet das Haushaltsbudget denn nachweislich am stärksten', 'clue'],
                ],
              },
              {
                speaker: 'Frau Doktor Sommer',
                gender: 'female',
                de: 'Ständig fünf verschiedene Märkte abzuklappern kostet vor allem Zeit und Fahrtgeld, und allein auf den gelegentlichen Kaffee beim Bäcker zu verzichten löst kein Monatsbudget. Den größten messbaren Unterschied macht der konsequente Blick auf den kleingedruckten Grundpreis pro Kilogramm oder Liter am Regal sowie der Umstieg von teuren Markenartikeln auf gleichwertige Eigenmarken der Händler – das spart schnell bis zu fünfundzwanzig Prozent.',
                marks: [
                  ['fünf verschiedene Märkte abzuklappern kostet vor allem Zeit und Fahrtgeld', 'trap'],
                  ['auf den gelegentlichen Kaffee beim Bäcker zu verzichten löst kein Monatsbudget', 'trap'],
                  ['der konsequente Blick auf den kleingedruckten Grundpreis pro Kilogramm oder Liter am Regal sowie der Umstieg von teuren Markenartikeln auf gleichwertige Eigenmarken der Händler', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Ein weiteres Thema, das bei Ihnen häufig aufschlägt, sind Null-Prozent-Finanzierungen für Haushaltsgeräte oder Elektronik. Eigentlich klingt es doch vernünftig, ohne Zinsen in Raten zu zahlen, oder?',
                marks: [
                  ['Null-Prozent-Finanzierungen für Haushaltsgeräte', 'clue'],
                ],
              },
              {
                speaker: 'Frau Doktor Sommer',
                gender: 'female',
                de: 'In der Theorie ja, und die Geräte gehen natürlich auch nicht schneller kaputt. Die eigentliche Gefahr liegt darin, dass viele kleine Monatsraten parallel laufen und die tatsächliche finanzielle Belastung verschleiern. Wer fünf vermeintlich harmlose Verträge gleichzeitig abschließt, verliert rasch den Überblick über seine festen monatlichen Verpflichtungen – und bei nur einer verspäteten Rate greifen oft saftige Verzugszinsen.',
                marks: [
                  ['die Geräte gehen natürlich auch nicht schneller kaputt', 'trap'],
                  ['dass viele kleine Monatsraten parallel laufen und die tatsächliche finanzielle Belastung verschleiern', 'answer'],
                  ['verliert rasch den Überblick über seine festen monatlichen Verpflichtungen', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Was fordern Sie vor diesem Hintergrund von der Politik? Sollte der Staat die Preise für Grundnahrungsmittel fest begrenzen oder Rabattwerbung verbieten?',
                marks: [
                  ['Preise für Grundnahrungsmittel fest begrenzen oder Rabattwerbung verbieten', 'trap'],
                ],
              },
              {
                speaker: 'Frau Doktor Sommer',
                gender: 'female',
                de: 'Staatliche Preisdeckel im Supermarkt halte ich für unrealistisch, und ein Werbeverbot hilft Familien beim Vergleichen wenig. Wir fordern stattdessen eine klare gesetzliche Kennzeichnungspflicht direkt am Supermarktregal: Verringert ein Hersteller bei gleichem Preis die Füllmenge, muss ein gut lesbarer Warnhinweis sechs Monate lang genau darüber informieren.',
                marks: [
                  ['Staatliche Preisdeckel im Supermarkt halte ich für unrealistisch', 'trap'],
                  ['ein Werbeverbot hilft Familien beim Vergleichen wenig', 'trap'],
                  ['Verringert ein Hersteller bei gleichem Preis die Füllmenge, muss ein gut lesbarer Warnhinweis sechs Monate lang genau darüber informieren', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Abschluss noch ein Rat für junge Menschen, die gerade ihre erste eigene Wohnung beziehen: Wo lässt sich ohne großen Verzicht am schnellsten Spielraum schaffen?',
                marks: [
                  ['ohne großen Verzicht am schnellsten Spielraum schaffen', 'clue'],
                ],
              },
              {
                speaker: 'Frau Doktor Sommer',
                gender: 'female',
                de: 'Man muss nicht jeden Kinobesuch streichen oder sich ständig Sorgen machen. Weit entspannter wirkt ein fester Fixkosten-Check einmal im Quartal: Wer regelmäßig prüft, welche alten Mobilfunktarife, ungenutzten Streaming-Abos oder überteuerten Stromverträge im Hintergrund weiterlaufen, spart oft fünfzig bis achtzig Euro im Monat, ohne im Alltag überhaupt etwas zu vermissen.',
                marks: [
                  ['Man muss nicht jeden Kinobesuch streichen', 'trap'],
                  ['ein fester Fixkosten-Check einmal im Quartal: Wer regelmäßig prüft, welche alten Mobilfunktarife, ungenutzten Streaming-Abos oder überteuerten Stromverträge im Hintergrund weiterlaufen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Worüber beschweren sich Verbraucherinnen und Verbraucher beim Marktwächter derzeit am meisten?',
                options: [
                  { key: 'a', label: 'a', text: 'Über stark gestiegene Preise bei seltenen Luxusartikeln.' },
                  { key: 'b', label: 'b', text: 'Über lange Lieferverzögerungen bei Online-Bestellungen.' },
                  { key: 'c', label: 'c', text: 'Über Verpackungen mit weniger Inhalt bei unverändertem Preis.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weder-noch-Ausschluss-Falle',
                  en: 'Neither-nor elimination trap',
                  ne: 'दुवै विकल्प नकार्ने जाल',
                },
                evidence: 'Der Verkaufspreis und die äußere Größe der Verpackung bleiben auf den ersten Blick unverändert, doch im Inneren stecken plötzlich fünfzehn bis zwanzig Prozent weniger Inhalt.',
                explain: {
                  en: 'She immediately dismisses luxury items and late packages (“Weder … noch”). Top complaints target shrinkflation packs with 15–20% less content at the same price.',
                  ne: 'उनले विलासी सामान र ढिलो डेलिभरी दुवै नकारिन्। मुख्य गुनासो मूल्य र बाहिरी आकार उस्तै राखेर भित्र १५–२० प्रतिशत कम सामान हाल्ने (Mogelpackungen) बारे हो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Welches Ergebnis brachte die Begleitstudie zu Supermarkt-Rabatt-Apps?',
                options: [
                  { key: 'a', label: 'a', text: 'Nutzerinnen kaufen oft mehr Spontanartikel und zahlen insgesamt eher mehr.' },
                  { key: 'b', label: 'b', text: 'Haushalte halbieren damit ihre monatlichen Lebensmittelkosten zuverlässig.' },
                  { key: 'c', label: 'c', text: 'Die Apps bieten überhaupt keine Preisnachlässe auf Aktionswaren.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zugeständnis-dann-Wende-Falle',
                  en: 'Concession-then-twist trap',
                  ne: 'आंशिक स्वीकारपछि पल्टिने जाल',
                },
                evidence: 'landen deutlich mehr spontane Zusatzartikel im Einkaufswagen, sodass App-Nutzende am Monatsende oft sogar etwas mehr ausgeben als ohne App.',
                explain: {
                  en: 'She admits single promos save a euro, but the study found push coupons trigger impulse extras, making app users spend slightly more overall.',
                  ne: 'कुनै-कुनै सामानमा एक युरो बचे पनि एपको कुपनले अनावश्यक सामान किन्ने बानी बढाउँदा महिनाको अन्त्यमा झन् बढी खर्च हुने अध्ययनले देखायो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welcher Alltagstipp bringt laut Frau Doktor Sommer die deutlichste Entlastung beim Einkaufen?',
                options: [
                  { key: 'a', label: 'a', text: 'Jede Woche fünf verschiedene Supermärkte nacheinander anzufahren.' },
                  { key: 'b', label: 'b', text: 'Grundpreise am Regal zu vergleichen und häufiger zu Eigenmarken zu greifen.' },
                  { key: 'c', label: 'c', text: 'Komplett auf gelegentliche Kaffeepausen beim Bäcker zu verzichten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnte-Spartipps-Falle',
                  en: 'Dismissed-savings-tips trap',
                  ne: 'कम प्रभावकारी टिप्सको जाल',
                },
                evidence: 'der konsequente Blick auf den kleingedruckten Grundpreis pro Kilogramm oder Liter am Regal sowie der Umstieg von teuren Markenartikeln auf gleichwertige Eigenmarken der Händler',
                explain: {
                  en: 'Driving to five shops wastes time and skipping bakery coffee barely changes the budget. Comparing unit prices per kilo/liter and choosing store brands saves up to 25%.',
                  ne: 'पाँच पसल धाउँदा समय-भाडा खर्च हुन्छ र कफी छाड्दैमा बजेट सुध्रिँदैन। प्रतिकिलो मूल्य हेर्ने र सुपरमार्केटकै ब्रान्ड किन्ने बानीले २५ प्रतिशतसम्म बचाउँछ।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Worin sieht die Verbraucherschützerin das Hauptrisiko von Null-Prozent-Finanzierungen?',
                options: [
                  { key: 'a', label: 'a', text: 'Mehrere kleine Monatsraten verschleiern die wahre finanzielle Gesamtbelastung.' },
                  { key: 'b', label: 'b', text: 'Auf Raten gekaufte Haushaltsgeräte halten kürzer als bar bezahlte.' },
                  { key: 'c', label: 'c', text: 'Die Händler berechnen bereits bei pünktlicher Zahlung hohe Strafzinsen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Detail-Verzerrung-Falle',
                  en: 'Detail-distortion trap',
                  ne: 'विवरण बङ्ग्याउने जाल',
                },
                evidence: 'dass viele kleine Monatsraten parallel laufen und die tatsächliche finanzielle Belastung verschleiern.',
                explain: {
                  en: 'Appliances don’t break faster and penalties hit only upon late payment. The core danger is stacking multiple small installments that hide total monthly commitments.',
                  ne: 'सामान चाँडो बिग्रिने होइन र जरिवाना ढिलो तिर्दा मात्र लाग्छ। मुख्य खतरा धेरैवटा स-साना किस्ता सँगै चल्दा कुल मासिक भार नदेखिनु हो।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welche gesetzliche Maßnahme fordert Frau Doktor Sommer von der Politik?',
                options: [
                  { key: 'a', label: 'a', text: 'Feste staatliche Obergrenzen für sämtliche Supermarktpreise.' },
                  { key: 'b', label: 'b', text: 'Ein vollständiges Verbot von Rabattprospekten und Sonderangeboten.' },
                  { key: 'c', label: 'c', text: 'Einen sechsmonatigen Warnhinweis am Regal bei geschrumpfter Füllmenge.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Extreme-Falle',
                  en: 'Rejected-extremes trap',
                  ne: 'अस्वीकार गरिएका कडा कदमको जाल',
                },
                evidence: 'Verringert ein Hersteller bei gleichem Preis die Füllmenge, muss ein gut lesbarer Warnhinweis sechs Monate lang genau darüber informieren.',
                explain: {
                  en: 'She rejects price caps (“unrealistisch”) and ad bans, demanding a clear six-month shelf warning whenever package weight shrinks at the same price.',
                  ne: 'सरकारी मूल्य सीमा र विज्ञापन प्रतिबन्ध दुवै अस्वीकार गर्दै उनले तौल घटेको सामानमा छ महिनासम्म सेल्फमै स्पष्ट चेतावनी राख्नुपर्ने माग गर्छिन्।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Was empfiehlt Frau Doktor Sommer jungen Menschen beim Einzug in die erste eigene Wohnung?',
                options: [
                  { key: 'a', label: 'a', text: 'Alle Freizeitaktivitäten wie Kinobesuche vollständig zu streichen.' },
                  { key: 'b', label: 'b', text: 'Einmal pro Quartal laufende Verträge und ungenutzte Abos zu überprüfen.' },
                  { key: 'c', label: 'c', text: 'Strom- und Mobilfunkverträge für mindestens fünf Jahre unverändert zu lassen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verzicht-vs.-Fixkosten-Falle',
                  en: 'Austerity vs. fixed-cost check trap',
                  ne: 'मनोरञ्जन कटौती बनाम नियमित खर्च जाँचको जाल',
                },
                evidence: 'ein fester Fixkosten-Check einmal im Quartal: Wer regelmäßig prüft, welche alten Mobilfunktarife, ungenutzten Streaming-Abos oder überteuerten Stromverträge im Hintergrund weiterlaufen',
                explain: {
                  en: 'Rather than cutting every cinema trip, she suggests a quarterly fixed-cost check on phone plans, unused streaming subscriptions, and electricity contracts to save €50–80 painlessly.',
                  ne: 'सिनेमा हेर्न पूरै छाड्नुको सट्टा हरेक तीन महिनामा मोबाइल प्लान, नचलाएका सब्सक्रिप्सन र बिजुली सम्झौता जाँचेर सहजै ५०–८० युरो बचाउन सकिने उनको सुझाव छ।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Finanzbildung als Pflichtfach in der Schule“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin (a), der Wirtschaftslehrer Holger Brandt (b) oder die Schuldnerberaterin Miriam Özdemir (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Diskussionsrunde und begrüßt die Studiogäste?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Jansen)' },
            { key: 'b', label: 'b', text: 'Holger Brandt (Wirtschaftslehrer)' },
            { key: 'c', label: 'c', text: 'Miriam Özdemir (Schuldnerberaterin)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderatorin (Frau Jansen)',
                gender: 'female',
                de: 'Herzlich willkommen zu unserer Sendung „Bildung im Dialog“. Heute diskutieren wir, ob Finanzbildung als eigenes Pflichtfach in den Stundenplan gehört. Bei mir sind der Wirtschaftslehrer Holger Brandt und die Schuldnerberaterin Miriam Özdemir. Frau Özdemir, wie erleben Sie junge Erwachsene in Ihrer Beratungsstelle?',
                marks: [
                  ['ob Finanzbildung als eigenes Pflichtfach in den Stundenplan gehört', 'clue'],
                ],
              },
              {
                speaker: 'Miriam Özdemir (Schuldnerberaterin)',
                gender: 'female',
                de: 'Ehrlich gesagt ist die Lage alarmierend. Jede Woche sitzen bei mir Neunzehnjährige und Zwanzigjährige, die eigentlich gar kein extremes Konsumproblem haben, aber schon wegen teurer Handyverträge, unübersichtlicher Online-Ratenzahlungen und unbezahlter Stromabschläge tief in den Schulden stecken. Niemand hat ihnen rechtzeitig gezeigt, wie man einen einfachen Vertrag kritisch liest.',
                marks: [
                  ['schon wegen teurer Handyverträge, unübersichtlicher Online-Ratenzahlungen und unbezahlter Stromabschläge tief in den Schulden stecken', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Jansen)',
                gender: 'female',
                de: 'Das kann ich gut nachvollziehen. Wenn ich an meinen eigenen Auszug mit neunzehn zurückdenke, habe ich beim ersten Mietvertrag vor lauter Aufregung glatt eine ungünstige Nebenkostenklausel übersehen und am Ende des Jahres eine heftige Nachzahlung kassiert. Herr Brandt, wäre da ein eigenes Pflichtfach Finanzen nicht längst überfällig?',
                marks: [
                  ['beim ersten Mietvertrag vor lauter Aufregung glatt eine ungünstige Nebenkostenklausel übersehen', 'answer'],
                ],
              },
              {
                speaker: 'Holger Brandt (Wirtschaftslehrer)',
                gender: 'male',
                de: 'Das überrascht viele, wenn ich als Wirtschaftslehrer das sage, aber ich lehne ein komplett neues eigenständiges Schulfach ausdrücklich ab. Unsere Stundenpläne sind bereits randvoll – für ein zusätzliches Fach müssten wir Stunden bei Kunst, Sport oder Fremdsprachen streichen. Viel wirksamer ist es, feste lebensnahe Geld-Module verbindlich in Mathematik und Politik zu verankern.',
                marks: [
                  ['ich lehne ein komplett neues eigenständiges Schulfach ausdrücklich ab', 'answer'],
                  ['feste lebensnahe Geld-Module verbindlich in Mathematik und Politik zu verankern', 'clue'],
                ],
              },
              {
                speaker: 'Miriam Özdemir (Schuldnerberaterin)',
                gender: 'female',
                de: 'Ob eigenes Fach oder verankerte Module – ein Punkt ist mir dabei absolut zentral, egal welches Modell sich durchsetzt: Wir dürfen keinesfalls zulassen, dass Vertreter privater Banken oder Versicherungen unkontrolliert kostenlose Arbeitsblätter für Klassenzimmer erstellen. Was nach netter Hilfe aussieht, entpuppt sich oft als geschickte Produktwerbung für künftige Kundschaft.',
                marks: [
                  ['Wir dürfen keinesfalls zulassen, dass Vertreter privater Banken oder Versicherungen unkontrolliert kostenlose Arbeitsblätter für Klassenzimmer erstellen', 'answer'],
                ],
              },
              {
                speaker: 'Holger Brandt (Wirtschaftslehrer)',
                gender: 'male',
                de: 'Da gebe ich Ihnen völlig recht, Unabhängigkeit muss oberstes Gebot sein. Deshalb arbeite ich mit meinen zehnten Klassen ganz ohne Werbematerialien und stattdessen sehr handfest: Jede Gruppe bekommt echte anonymisierte Musterverträge und ein realistisches Ausbildungsgehalt und muss daraus ein komplettes Monatsbudget für die erste eigene Wohnung durchrechnen – inklusive Miete, Versicherung und Rücklage.',
                marks: [
                  ['Unabhängigkeit muss oberstes Gebot sein', 'trap'],
                  ['Jede Gruppe bekommt echte anonymisierte Musterverträge und ein realistisches Ausbildungsgehalt und muss daraus ein komplettes Monatsbudget für die erste eigene Wohnung durchrechnen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Jansen)',
                gender: 'female',
                de: 'Und wie reagieren die Jugendlichen selbst auf solche trockenen Themen? Interessiert das Siebzehnjährige überhaupt schon?',
                marks: [
                  ['wie reagieren die Jugendlichen selbst', 'clue'],
                ],
              },
              {
                speaker: 'Holger Brandt (Wirtschaftslehrer)',
                gender: 'male',
                de: 'Enorm! Sobald es nicht um abstrakte Formeln geht, sondern um ihr eigenes erstes Gehalt und echte Mietpreise in unserer Stadt, stellen die Jugendlichen plötzlich doppelt so viele Fragen wie sonst.',
                marks: [
                  ['stellen die Jugendlichen plötzlich doppelt so viele Fragen wie sonst', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Jansen)',
                gender: 'female',
                de: 'Das deckt sich übrigens genau mit einer repräsentativen Jugendstudie, die ich heute Morgen zur Vorbereitung gelesen habe: Über achtzig Prozent der Abiturientinnen und Abiturienten wünschen sich ausdrücklich mehr Praxiswissen zu Steuern, Mietverträgen und Vorsorge vor dem Schulabschluss.',
                marks: [
                  ['Über achtzig Prozent der Abiturientinnen und Abiturienten wünschen sich ausdrücklich mehr Praxiswissen zu Steuern, Mietverträgen und Vorsorge', 'answer'],
                ],
              },
              {
                speaker: 'Miriam Özdemir (Schuldnerberaterin)',
                gender: 'female',
                de: 'Und wenn Schulen dieses Bedürfnis ernst nehmen und eng mit unabhängigen Verbraucherzentralen zusammenarbeiten, sparen wir vielen jungen Menschen Jahre voller Stress und unnötiger Mahnbriefe.',
                marks: [
                  ['eng mit unabhängigen Verbraucherzentralen zusammenarbeiten', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer berichtet aus der Praxis, dass junge Menschen schon durch Handyverträge und Ratenzahlungen in Schulden geraten?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Jansen)' },
                  { key: 'b', label: 'b', text: 'Holger Brandt (Wirtschaftslehrer)' },
                  { key: 'c', label: 'c', text: 'Miriam Özdemir (Schuldnerberaterin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Praxisbericht-Zuordnung',
                  en: 'Practice-report attribution',
                  ne: 'पेशागत अनुभव चिन्ने प्रश्न',
                },
                evidence: 'schon wegen teurer Handyverträge, unübersichtlicher Online-Ratenzahlungen und unbezahlter Stromabschläge tief in den Schulden stecken.',
                explain: {
                  en: 'Debt counselor Miriam Özdemir sees 19- and 20-year-olds every week trapped in debt from phone contracts, online installments, and unpaid electricity bills.',
                  ne: 'ऋण परामर्शदाता Miriam Özdemir ले हरेक हप्ता महँगो फोन करार र अनलाइन किस्ताले ऋणमा फसेका युवा भेट्ने अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer spricht sich gegen ein eigenes Schulfach Finanzen aus, weil der Stundenplan schon überfüllt ist?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Jansen)' },
                  { key: 'b', label: 'b', text: 'Holger Brandt (Wirtschaftslehrer)' },
                  { key: 'c', label: 'c', text: 'Miriam Özdemir (Schuldnerberaterin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Rollen-Überraschung-Falle',
                  en: 'Role-expectation reversal trap',
                  ne: 'पेशाअनुसार उल्टो अनुमानको जाल',
                },
                evidence: 'ich lehne ein komplett neues eigenständiges Schulfach ausdrücklich ab. Unsere Stundenpläne sind bereits randvoll',
                explain: {
                  en: 'Contrary to what you might assume from an economics teacher, Holger Brandt explicitly opposes adding a new standalone subject and prefers mandatory modules inside Math and Politics.',
                  ne: 'अर्थशास्त्र शिक्षक भए पनि Holger Brandt आफैँले समयतालिका भरिसकेकाले छुट्टै विषय थप्न अस्वीकार गर्छन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer erzählt von einem eigenen Fehler beim Abschluss des ersten Mietvertrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Jansen)' },
                  { key: 'b', label: 'b', text: 'Holger Brandt (Wirtschaftslehrer)' },
                  { key: 'c', label: 'c', text: 'Miriam Özdemir (Schuldnerberaterin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderator-Überraschung',
                  en: 'Unexpected-host personal story',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'habe ich beim ersten Mietvertrag vor lauter Aufregung glatt eine ungünstige Nebenkostenklausel übersehen',
                explain: {
                  en: 'The host (Frau Jansen) shares her own story of overlooking an unfavorable utility-cost clause in her first lease at age nineteen.',
                  ne: 'प्रस्तोता Frau Jansen आफैँले १९ वर्षको उमेरमा पहिलो कोठा सम्झौतामा अतिरिक्त खर्चको बुँदा छुटाएको अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer warnt vor Unterrichtsmaterialien, die von privaten Banken oder Versicherungen erstellt werden?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Jansen)' },
                  { key: 'b', label: 'b', text: 'Holger Brandt (Wirtschaftslehrer)' },
                  { key: 'c', label: 'c', text: 'Miriam Özdemir (Schuldnerberaterin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Agreement vs. originator trap',
                  ne: 'सहमति र मूल विचार राख्ने छुट्याउने जाल',
                },
                evidence: 'Wir dürfen keinesfalls zulassen, dass Vertreter privater Banken oder Versicherungen unkontrolliert kostenlose Arbeitsblätter für Klassenzimmer erstellen.',
                explain: {
                  en: 'Holger Brandt agrees afterwards, but Miriam Özdemir raises the warning that free bank and insurance worksheets often disguise product advertising.',
                  ne: 'Holger Brandt ले पछि समर्थन गर्छन्, तर निजी बैंक र बिमा कम्पनीका सामग्री विज्ञापन बन्न सक्छन् भनेर चेतावनी दिने Miriam Özdemir हुन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer übt im Unterricht anhand echter Musterverträge ein realistisches Monatsbudget?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Jansen)' },
                  { key: 'b', label: 'b', text: 'Holger Brandt (Wirtschaftslehrer)' },
                  { key: 'c', label: 'c', text: 'Miriam Özdemir (Schuldnerberaterin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Unterrichtsbeispiel-Zuordnung',
                  en: 'Classroom-practice match',
                  ne: 'कक्षाको व्यावहारिक अभ्यास चिन्ने',
                },
                evidence: 'Jede Gruppe bekommt echte anonymisierte Musterverträge und ein realistisches Ausbildungsgehalt und muss daraus ein komplettes Monatsbudget für die erste eigene Wohnung durchrechnen',
                explain: {
                  en: 'Economics teacher Holger Brandt has his tenth-grade groups calculate a complete first-apartment monthly budget using real anonymized sample contracts.',
                  ne: 'शिक्षक Holger Brandt ले १० कक्षाका विद्यार्थीलाई नमुना करार र तलब दिएर पहिलो कोठाको पूरै मासिक बजेट हिसाब गराउँछन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer zitiert eine Studie, wonach sich über achtzig Prozent der Jugendlichen mehr Finanzwissen wünschen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Jansen)' },
                  { key: 'b', label: 'b', text: 'Holger Brandt (Wirtschaftslehrer)' },
                  { key: 'c', label: 'c', text: 'Miriam Özdemir (Schuldnerberaterin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Stimme-Falle',
                  en: 'Late-turn attribution trap',
                  ne: 'अन्तिमतिरको पालो छुटाउने जाल',
                },
                evidence: 'Über achtzig Prozent der Abiturientinnen und Abiturienten wünschen sich ausdrücklich mehr Praxiswissen zu Steuern, Mietverträgen und Vorsorge',
                explain: {
                  en: 'Near the end of the talk, the host (Frau Jansen) brings in the youth survey showing over 80% of graduating students want practical knowledge on taxes, leases, and saving.',
                  ne: 'छलफलको अन्त्यतिर प्रस्तोता Frau Jansen ले ८० प्रतिशतभन्दा बढी विद्यार्थीले कर र भाडाबारे व्यावहारिक ज्ञान चाहेको सर्वेक्षण सुनाउँछिन्।',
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
          'Sie hören einen Vortrag des Ökonomen und Vorsorgeforschers Prof. Dr. Martin Keller über Altersvorsorge für junge Generationen und langfristiges Sparen. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Auf welcher Veranstaltung hält Professor Doktor Keller seinen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Bei einer Fachmesse für Immobilienmakler.' },
            { key: 'b', label: 'b', text: 'Auf einem bundesweiten Kongress für junge Verbraucherinnen und Verbraucher.' },
            { key: 'c', label: 'c', text: 'Bei der Hauptversammlung einer privaten Großbank.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Professor Doktor Keller',
                gender: 'male',
                de: 'Sehr geehrte Damen und Herren, herzlich willkommen auf diesem bundesweiten Kongress für junge Verbraucherinnen und Verbraucher. Lassen Sie mich direkt zu Beginn ein weit verbreitetes Schreckensszenario zurechtrücken: Es stimmt keineswegs, dass die gesetzliche Rente in dreißig Jahren komplett abgeschafft wird oder junge Berufstätige später überhaupt nichts mehr erhalten.',
                marks: [
                  ['bundesweiten Kongress für junge Verbraucherinnen und Verbraucher', 'clue'],
                  ['Es stimmt keineswegs, dass die gesetzliche Rente in dreißig Jahren komplett abgeschafft wird', 'trap'],
                ],
              },
              {
                speaker: 'Professor Doktor Keller',
                gender: 'male',
                de: 'Wahr ist jedoch, dass sich das Verhältnis von Beitragszahlenden zu Rentnerinnen und Rentnern durch den demografischen Wandel spürbar verschiebt. Deshalb wird die gesetzliche Rente allein künftig nur noch einen deutlich kleineren Teil des letzten Nettogehalts ersetzen als in der Generation unserer Großeltern – eine zusätzliche eigene Vorsorge wird also unverzichtbar.',
                marks: [
                  ['wird die gesetzliche Rente allein künftig nur noch einen deutlich kleineren Teil des letzten Nettogehalts ersetzen', 'answer'],
                ],
              },
              {
                speaker: 'Professor Doktor Keller',
                gender: 'male',
                de: 'Viele junge Menschen legen ihr Erspartes aus Sicherheitsbedürfnis trotzdem jahrelang auf dem unverzinsten Girokonto oder einem klassischen Sparbuch ab. Dabei übersehen sie die stille Wirkung der Inflation: Selbst eine scheinbar harmlose jährliche Teuerung von zwei bis drei Prozent lässt die tatsächliche Kaufkraft über zwanzig Jahre hinweg dramatisch schrumpfen, obwohl die Zahl auf dem Kontoauszug unverändert bleibt.',
                marks: [
                  ['auf dem unverzinsten Girokonto oder einem klassischen Sparbuch', 'clue'],
                  ['lässt die tatsächliche Kaufkraft über zwanzig Jahre hinweg dramatisch schrumpfen, obwohl die Zahl auf dem Kontoauszug unverändert bleibt', 'answer'],
                ],
              },
              {
                speaker: 'Professor Doktor Keller',
                gender: 'male',
                de: 'Umgekehrt unterschätzen die meisten die enorme Kraft eines frühen Starts mit kleinen Beträgen. Durch den sogenannten Zinseszinseffekt sammelt jemand, der schon mit fünfundzwanzig Jahren monatlich fünfzig Euro langfristig anlegt, bis zum Rentenalter häufig ein höheres Polster an als jemand, der erst mit fünfundvierzig Jahren monatlich hundertfünfzig Euro einzahlt. Zeit schlägt also hohe späte Einzahlungen.',
                marks: [
                  ['schon mit fünfundzwanzig Jahren monatlich fünfzig Euro langfristig anlegt', 'answer'],
                  ['Zeit schlägt also hohe späte Einzahlungen', 'clue'],
                ],
              },
              {
                speaker: 'Professor Doktor Keller',
                gender: 'male',
                de: 'Warum zögern trotzdem so viele junge Erwachsene beim Start? Unsere bundesweite Befragung von zwanzig- bis fünfunddreißigjährigen Berufstätigen im Jahr 2024 zeigte ein klares Bild: Weder mangelndes Interesse an Sicherheit noch komplizierte Banking-Apps waren die Haupthürde. Vielmehr führten schwer verständliche Fachbegriffe, undurchsichtige Gebühren und die Angst vor teuren Fehlentscheidungen dazu, dass fast die Hälfte den Einstieg jahrelang verschob.',
                marks: [
                  ['Weder mangelndes Interesse an Sicherheit noch komplizierte Banking-Apps waren die Haupthürde', 'trap'],
                  ['führten schwer verständliche Fachbegriffe, undurchsichtige Gebühren und die Angst vor teuren Fehlentscheidungen dazu, dass fast die Hälfte den Einstieg jahrelang verschob', 'answer'],
                ],
              },
              {
                speaker: 'Professor Doktor Keller',
                gender: 'male',
                de: 'In diese Informationslücke drängen inzwischen zahllose Finanz-Influencer in sozialen Netzwerken. Man muss ihnen fairerweise zugestehen, dass sie das alte Tabu rund um Geldthemen aufbrechen und Neugier wecken. Problematisch wird es jedoch dort, wo hinter lockeren Kurzvideos verdeckte Provisionen stecken und unerfahrene Zuschauer zu hochriskanten Wetten auf einzelne Kryptowährungen oder teure Handelsplattformen verleitet werden.',
                marks: [
                  ['dass sie das alte Tabu rund um Geldthemen aufbrechen', 'trap'],
                  ['wo hinter lockeren Kurzvideos verdeckte Provisionen stecken und unerfahrene Zuschauer zu hochriskanten Wetten auf einzelne Kryptowährungen oder teure Handelsplattformen verleitet werden', 'answer'],
                ],
              },
              {
                speaker: 'Professor Doktor Keller',
                gender: 'male',
                de: 'Was kennzeichnet dagegen eine vernünftige, einsteigerfreundliche Langfrist-Vorsorge? Statt viel Zeit in die Jagd nach einzelnen Trend-Aktien zu stecken oder hohe Verwaltungsgebühren für aktiv gemanagte Fonds zu zahlen, setzen unabhängige Fachleute auf breit gestreute, kostengünstige Indexfonds. Damit verteilt man das Risiko automatisch auf hunderte Unternehmen weltweit und lässt das Geld mindestens fünfzehn Jahre ruhig arbeiten.',
                marks: [
                  ['Jagd nach einzelnen Trend-Aktien', 'trap'],
                  ['hohe Verwaltungsgebühren für aktiv gemanagte Fonds', 'trap'],
                  ['setzen unabhängige Fachleute auf breit gestreute, kostengünstige Indexfonds. Damit verteilt man das Risiko automatisch auf hunderte Unternehmen weltweit', 'answer'],
                ],
              },
              {
                speaker: 'Professor Doktor Keller',
                gender: 'male',
                de: 'Bevor man allerdings den ersten Euro anlegt, empfehle ich eine klare dreistufige Reihenfolge: Erstens sollten teure Überziehungskredite auf dem Girokonto vollständig abgebaut werden, zweitens gehört eine jederzeit verfügbare Notfallreserve von rund drei Nettomonatsgehältern auf ein Tagesgeldkonto, und erst im dritten Schritt richtet man einen bescheidenen automatischen Sparplan direkt nach Gehaltseingang ein.',
                marks: [
                  ['Erstens sollten teure Überziehungskredite auf dem Girokonto vollständig abgebaut werden, zweitens gehört eine jederzeit verfügbare Notfallreserve von rund drei Nettomonatsgehältern auf ein Tagesgeldkonto, und erst im dritten Schritt richtet man einen bescheidenen automatischen Sparplan', 'answer'],
                ],
              },
              {
                speaker: 'Professor Doktor Keller',
                gender: 'male',
                de: 'Sie sehen also: Niemand muss Börsenprofi werden oder heute auf jede Lebensfreude verzichten, um später finanziell ruhig zu schlafen. Wer früh mit kleinen regelmäßigen Schritten beginnt, konsequent auf niedrige Gebühren achtet und sich unabhängig informiert, ist am Ende deutlich erfolgreicher als jeder, der dem schnellen Gewinn hinterherjagt. Herzlichen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['Niemand muss Börsenprofi werden oder heute auf jede Lebensfreude verzichten', 'trap'],
                  ['Wer früh mit kleinen regelmäßigen Schritten beginnt, konsequent auf niedrige Gebühren achtet und sich unabhängig informiert, ist am Ende deutlich erfolgreicher', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Was stellt Professor Doktor Keller zu Beginn über die gesetzliche Rente klar?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie bleibt bestehen, deckt aber künftig einen kleineren Teil des früheren Einkommens ab.' },
                  { key: 'b', label: 'b', text: 'Sie wird für alle heute jungen Berufstätigen in dreißig Jahren vollständig abgeschafft.' },
                  { key: 'c', label: 'c', text: 'Sie wird künftig höher ausfallen als in der Generation der Großeltern.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Differenzierungs-Falle',
                  en: 'Nuance-distinction trap',
                  ne: 'सूक्ष्म फरक छुट्याउने जाल',
                },
                evidence: 'wird die gesetzliche Rente allein künftig nur noch einen deutlich kleineren Teil des letzten Nettogehalts ersetzen als in der Generation unserer Großeltern',
                explain: {
                  en: 'He rejects the myth that state pensions will vanish completely; rather, demographic change means the pension alone will cover a smaller portion of final net pay.',
                  ne: 'सरकारी पेन्सन पूरै हराउँछ भन्ने डर उनले खण्डन गरे; भविष्यमा यसले अन्तिम तलबको सानो अंश मात्र धान्ने भएकाले अतिरिक्त बचत आवश्यक पर्छ।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Welches Problem entsteht laut Vortrag, wenn Erspartes zwanzig Jahre unverzinst auf dem Girokonto liegt?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Bank darf das Guthaben nach zwanzig Jahren automatisch einziehen.' },
                  { key: 'b', label: 'b', text: 'Der ausgewiesene Euro-Betrag auf dem Kontoauszug halbiert sich sichtbar.' },
                  { key: 'c', label: 'c', text: 'Die Kaufkraft des Geldes sinkt durch laufende Inflation deutlich ab.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nominalwert-vs.-Kaufkraft-Falle',
                  en: 'Nominal sum vs. purchasing-power trap',
                  ne: 'अंक उस्तै तर क्रयशक्ति घट्ने जाल',
                },
                evidence: 'lässt die tatsächliche Kaufkraft über zwanzig Jahre hinweg dramatisch schrumpfen, obwohl die Zahl auf dem Kontoauszug unverändert bleibt.',
                explain: {
                  en: 'The nominal figure on the statement stays unchanged (ruling out b), while 2–3% annual inflation steadily erodes what the money can actually buy.',
                  ne: 'खाताको अंक उस्तै देखिए पनि वर्षेनी २–३ प्रतिशत महँगीले २० वर्षमा त्यो पैसाको क्रयशक्ति (किन्न सक्ने क्षमता) धेरै घटाइदिन्छ।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Was möchte der Referent mit dem Vergleich zwischen fünfundzwanzig- und fünfundvierzigjährigen Sparern zeigen?',
                options: [
                  { key: 'a', label: 'a', text: 'Kleine monatliche Sparbeträge lohnen sich erst ab hundertfünfzig Euro.' },
                  { key: 'b', label: 'b', text: 'Ein langer Anlagezeitraum wirkt oft stärker als hohe spätere Einzahlungen.' },
                  { key: 'c', label: 'c', text: 'Mit fünfundvierzig Jahren ist der Aufbau einer Rücklage grundsätzlich unmöglich.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zahlen-Umkehr-Falle',
                  en: 'Number-reversal trap',
                  ne: 'अंक उल्ट्याउने जाल',
                },
                evidence: 'schon mit fünfundzwanzig Jahren monatlich fünfzig Euro langfristig anlegt ... Zeit schlägt also hohe späte Einzahlungen.',
                explain: {
                  en: 'Because of compounding, investing €50/month starting at 25 often beats €150/month starting at 45 — time outweighs larger late contributions.',
                  ne: 'चक्रवृद्धि ब्याजका कारण २५ वर्षदेखि ५० युरो बचत गर्दा ४५ वर्षदेखि १५० युरो बचत गरेभन्दा धेरै जम्मा हुन सक्छ — समयको शक्ति ठूलो हुन्छ।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Was war laut der Befragung von 2024 der Hauptgrund dafür, dass junge Berufstätige die Vorsorge aufschieben?',
                options: [
                  { key: 'a', label: 'a', text: 'Komplizierte Fachsprache, unklare Kosten und Angst vor Fehlern.' },
                  { key: 'b', label: 'b', text: 'Fehlendes Interesse an finanzieller Absicherung im Alter.' },
                  { key: 'c', label: 'c', text: 'Zu komplizierte Bedienung moderner Banking-Apps.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Weder-noch-Falle',
                  en: 'Eliminated-factors trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'führten schwer verständliche Fachbegriffe, undurchsichtige Gebühren und die Angst vor teuren Fehlentscheidungen dazu, dass fast die Hälfte den Einstieg jahrelang verschob.',
                explain: {
                  en: 'Lack of interest and app usability are explicitly ruled out (“Weder … noch”). Jargon, opaque fees, and fear of costly mistakes caused the delay.',
                  ne: 'रुचि नभएको वा एप गाह्रो भएको कारण होइन। कठिन प्राविधिक भाषा, अस्पष्ट शुल्क र गल्ती गर्ने डरले आधाजति युवाले सुरुवात सारेको देखियो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Was kritisiert Professor Doktor Keller an manchen Finanz-Influencern in sozialen Medien?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie vermeiden es grundsätzlich, offen über Geldthemen zu sprechen.' },
                  { key: 'b', label: 'b', text: 'Sie richten sich fast ausschließlich an ältere Rentnerinnen und Rentner.' },
                  { key: 'c', label: 'c', text: 'Sie werben gegen verdeckte Provisionen für riskante Produkte oder teure Anbieter.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Lob-vs.-Kritik-Falle',
                  en: 'Credit-vs.-criticism trap',
                  ne: 'प्रशंसा र आलोचना छुट्याउने जाल',
                },
                evidence: 'wo hinter lockeren Kurzvideos verdeckte Provisionen stecken und unerfahrene Zuschauer zu hochriskanten Wetten auf einzelne Kryptowährungen oder teure Handelsplattformen verleitet werden.',
                explain: {
                  en: 'He credits them with breaking money taboos, but criticizes hidden commissions pushing inexperienced viewers toward risky crypto bets or expensive brokers.',
                  ne: 'पैसाको कुरा खुलेर गर्ने वातावरण बनाएकोमा उनले तारिफ गरे, तर लुकेको कमिसनका लागि जोखिमपूर्ण क्रिप्टो वा महँगो प्लेटफर्ममा फसाउने प्रवृत्तिप्रति कडा आलोचना गरे।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Welche Strategie empfehlen unabhängige Fachleute laut Vortrag für Einsteigerinnen und Einsteiger?',
                options: [
                  { key: 'a', label: 'a', text: 'Das gesamte Kapital gezielt in zwei bis drei einzelne Trend-Aktien zu stecken.' },
                  { key: 'b', label: 'b', text: 'Über breit gestreute, günstige Indexfonds das Risiko langfristig zu verteilen.' },
                  { key: 'c', label: 'c', text: 'Aktiv verwaltete Fonds mit möglichst häufigen Umschichtungen zu wählen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Statt-Kontrast-Falle',
                  en: '“Instead of X, choose Y” trap',
                  ne: '“Statt” विपरीत विकल्प जाल',
                },
                evidence: 'setzen unabhängige Fachleute auf breit gestreute, kostengünstige Indexfonds. Damit verteilt man das Risiko automatisch auf hunderte Unternehmen weltweit',
                explain: {
                  en: 'He advises against chasing single trendy stocks or paying steep active-fund fees, pointing instead to broadly diversified, low-cost index funds held for 15+ years.',
                  ne: 'केही सीमित ट्रेन्डी सेयर वा महँगो शुल्क भएको फन्डको सट्टा संसारभरका सयौँ कम्पनीमा जोखिम बाँड्ने सस्तो इन्डेक्स फन्ड लामो अवधिलाई ठीक हुन्छ।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welche Reihenfolge empfiehlt der Referent vor dem ersten Geldanlage-Sparplan?',
                options: [
                  { key: 'a', label: 'a', text: 'Sofort einen Sparplan starten und Dispokredite erst später tilgen.' },
                  { key: 'b', label: 'b', text: 'Erst ein Haus kaufen und danach eine Notfallreserve aufbauen.' },
                  { key: 'c', label: 'c', text: 'Zuerst Überziehungsschulden abbauen, dann eine Notfallreserve anlegen und erst danach investieren.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Reihenfolge-Verdrehung',
                  en: 'Step-order reversal trap',
                  ne: 'चरणको क्रम उल्ट्याउने जाल',
                },
                evidence: 'Erstens sollten teure Überziehungskredite auf dem Girokonto vollständig abgebaut werden, zweitens gehört eine jederzeit verfügbare Notfallreserve von rund drei Nettomonatsgehältern auf ein Tagesgeldkonto, und erst im dritten Schritt richtet man einen bescheidenen automatischen Sparplan',
                explain: {
                  en: 'His strict 3-step sequence is: (1) clear overdraft debt, (2) build a 3-month emergency fund, and (3) start an automated savings plan.',
                  ne: 'उनको तीन चरणको क्रम स्पष्ट छ: पहिला महँगो ओभरड्राफ्ट ऋण तिर्ने, दोस्रो ३ महिनाको तलब बराबरको आपत्कालीन बचत राख्ने, अनि तेस्रोमा मात्र लगानी सुरु गर्ने।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Was ist die zentrale Schlussfolgerung des Vortrags zur privaten Altersvorsorge?',
                options: [
                  { key: 'a', label: 'a', text: 'Frühe regelmäßige Schritte, geringe Kosten und unabhängiges Wissen sind am wirksamsten.' },
                  { key: 'b', label: 'b', text: 'Ohne täglichen Börsenhandel lässt sich heute keine Altersvorsorge aufbauen.' },
                  { key: 'c', label: 'c', text: 'Junge Menschen müssen im Alltag auf fast jede Freizeitausgabe verzichten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Extrem-These-Falle',
                  en: 'Extreme-conclusion trap',
                  ne: 'अतिवादी निष्कर्षको जाल',
                },
                evidence: 'Wer früh mit kleinen regelmäßigen Schritten beginnt, konsequent auf niedrige Gebühren achtet und sich unabhängig informiert, ist am Ende deutlich erfolgreicher',
                explain: {
                  en: 'He emphasizes you do not need to be a stock-market pro or give up everyday joy; steady early steps, low fees, and independent information win over quick-profit chasing.',
                  ne: 'सेयर विज्ञ बन्न वा जीवनका सबै रमाइलो त्याग्नुपर्दैन; चाँडै सानो नियमित बचत सुरु गर्नु, कम शुल्कमा ध्यान दिनु र स्वतन्त्र जानकारी लिनु नै सबैभन्दा प्रभावकारी हुन्छ।',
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
          'Sie lesen in einem Finanz-Blog vier Beiträge zum Thema „Altersvorsorge und Vermögensaufbau für junge Generationen“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person spart bereits seit dem ersten Ausbildungsjahr monatlich einen festen Betrag?',
          options: [
            { key: 'a', label: 'a', text: 'Tobias' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Anja' },
            { key: 'd', label: 'd', text: 'Mehmet' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Altersvorsorge für junge Generationen',
            cards: [
              {
                key: 'a',
                title: 'Tobias (26, Mechatroniker)',
                meta: 'Finanzforum · vor 4 Stunden',
                de: 'Schon in meinem ersten Ausbildungsjahr habe ich einen monatlichen Dauerauftrag über fünfzig Euro in einen breit gestreuten Sparplan eingerichtet. Viele meiner Freunde warten immer noch auf den vermeintlich perfekten Zeitpunkt an der Börse, aber aus meiner Sicht zählt vor allem eine verlässliche Gewohnheit. Ehrlicherweise muss ich zugeben, dass ich bei meinem ersten Kursrückgang von fünfzehn Prozent beinahe aus Panik sämtliche Anteile verkauft hätte – seitdem schaue ich nur noch einmal im Quartal ins Depot. Einzelne Aktien meide ich allerdings komplett, nachdem ich vor drei Jahren mit einem stark beworbenen Spielehersteller spürbar Geld verloren habe.',
                marks: [
                  ['in meinem ersten Ausbildungsjahr habe ich einen monatlichen Dauerauftrag über fünfzig Euro', 'clue'],
                  ['bei meinem ersten Kursrückgang von fünfzehn Prozent beinahe aus Panik sämtliche Anteile verkauft hätte', 'answer'],
                  ['Einzelne Aktien meide ich allerdings komplett, nachdem ich vor drei Jahren mit einem stark beworbenen Spielehersteller spürbar Geld verloren habe', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (25, Masterstudentin und Werkstudentin)',
                meta: 'Finanzforum · gestern',
                de: 'Mit meinem Werkstudentengehalt kann ich derzeit noch keine großen Beträge langfristig anlegen, weil Miete und Lebenshaltungskosten fast alles auffressen. Trotzdem habe ich mir bewusst eine Rücklage von drei Monatsausgaben auf einem separaten Konto aufgebaut, um mein Girokonto niemals ins Minus überziehen zu müssen. Was in vielen deutschen Ratgebern völlig übersehen wird: Junge Erwachsene aus internationalen Familien unterstützen häufig Eltern oder Geschwister im Heimatland, sodass starre Sparregeln wie zwanzig Prozent vom Nettoeinkommen oft an der Realität vorbeigehen. Richtig weitergeholfen haben mir übrigens die kostenlosen Informationsabende unserer Verbraucherzentrale – endlich einmal neutrale Erklärungen ohne Verkaufsdruck.',
                marks: [
                  ['eine Rücklage von drei Monatsausgaben auf einem separaten Konto aufgebaut, um mein Girokonto niemals ins Minus überziehen zu müssen', 'answer'],
                  ['Junge Erwachsene aus internationalen Familien unterstützen häufig Eltern oder Geschwister im Heimatland, sodass starre Sparregeln wie zwanzig Prozent vom Nettoeinkommen oft an der Realität vorbeigehen', 'answer'],
                  ['die kostenlosen Informationsabende unserer Verbraucherzentrale – endlich einmal neutrale Erklärungen ohne Verkaufsdruck', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Anja (34, Kinderärztin in Teilzeit)',
                meta: 'Finanzforum · vor 2 Tagen',
                de: 'Mir wurde das Ausmaß der sogenannten Rentenlücke erst richtig bewusst, als ich nach der Geburt unserer Tochter vier Jahre lang in Teilzeit arbeitete. Plötzlich schrumpften meine eigenen Rentenansprüche dramatisch, während mein Partner weiter Vollzeit einzahlte. Deshalb rate ich allen Paaren dringend, die langfristigen finanziellen Folgen unbezahlter Familienarbeit offen durchzurechnen und frühzeitig eine faire Ausgleichszahlung in die private Vorsorge zu vereinbaren. Gleichzeitig warne ich Berufseinsteigerinnen davor, direkt nach dem Studium teure private Rentenversicherungen mit hohen Abschlussgebühren zu unterschreiben, ohne das Kleingedruckte zu prüfen.',
                marks: [
                  ['die langfristigen finanziellen Folgen unbezahlter Familienarbeit offen durchzurechnen und frühzeitig eine faire Ausgleichszahlung in die private Vorsorge zu vereinbaren', 'answer'],
                  ['warne ich Berufseinsteigerinnen davor, direkt nach dem Studium teure private Rentenversicherungen mit hohen Abschlussgebühren zu unterschreiben', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Mehmet (29, selbstständiger Webentwickler)',
                meta: 'Finanzforum · vor 5 Tagen',
                de: 'Als ich vor zwei Jahren meine Festanstellung kündigte und mich selbstständig machte, war ich anfangs schockiert: Plötzlich zahlt niemand mehr automatisch in die gesetzliche Rentenversicherung ein. Da meine Projekteinnahmen von Monat zu Monat stark schwanken, haben mich starre monatliche Sparraten nur unnötig unter Druck gesetzt. Inzwischen überweise ich von jeder bezahlten Kundenrechnung noch am selben Tag einen festen Prozentsatz auf ein eigenes Vorsorge-Unterkonto. Langfristig fände ich einen unkomplizierten, staatlich verwalteten Vorsorgefonds sinnvoll, der allen Selbstständigen ohne bürokratische Hürden offensteht.',
                marks: [
                  ['überweise ich von jeder bezahlten Kundenrechnung noch am selben Tag einen festen Prozentsatz auf ein eigenes Vorsorge-Unterkonto', 'answer'],
                  ['einen unkomplizierten, staatlich verwalteten Vorsorgefonds sinnvoll, der allen Selbstständigen ohne bürokratische Hürden offensteht', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer wünscht sich einen einfachen staatlichen Vorsorgefonds speziell für selbstständig arbeitende Menschen?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja' },
              { key: 'd', label: 'd', text: 'Mehmet' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Paraphrase-Erkennung',
              en: 'Paraphrase recognition',
              ne: 'अर्थ-परिवर्तन चिन्ने प्रश्न',
            },
            evidence: 'einen unkomplizierten, staatlich verwalteten Vorsorgefonds sinnvoll, der allen Selbstständigen ohne bürokratische Hürden offensteht.',
            explain: {
              en: 'Freelance web developer Mehmet wishes for a simple, state-managed pension fund open to all self-employed people without red tape.',
              ne: 'स्वतन्त्र वेब विकासकर्ता Mehmet ले सबै स्वरोजगार व्यक्तिहरूका लागि झन्झटमुक्त सरकारी पेन्सन कोष हुनुपर्ने विचार राखेका छन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer erklärt, dass finanzielle Hilfe für Angehörige im Ausland gängige Sparregeln erschwert?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja' },
              { key: 'd', label: 'd', text: 'Mehmet' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Familien-Stichwort-Falle (b vs. c)',
              en: 'Family-keyword split (b vs. c)',
              ne: 'परिवार शब्दमा झुक्किने जाल (b बनाम c)',
            },
            evidence: 'Junge Erwachsene aus internationalen Familien unterstützen häufig Eltern oder Geschwister im Heimatland, sodass starre Sparregeln wie zwanzig Prozent vom Nettoeinkommen oft an der Realität vorbeigehen.',
            explain: {
              en: 'Anja discusses unpaid childcare within a couple, whereas Lakshmi points out that supporting parents or siblings abroad makes rigid 20% savings rules unrealistic.',
              ne: 'Anja ले बच्चाको हेरचाहको कुरा गरेकी छन्; विदेशमा रहेका आमाबाबु वा दाजुभाइ-दिदीबहिनीलाई पैसा पठाउनुपर्दा कडा २० प्रतिशत बचत नियम नमिल्ने कुरा लक्ष्मी श्रेष्ठले लेखेकी छन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer rät Paaren, Renteneinbußen durch Familienarbeit frühzeitig untereinander auszugleichen?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja' },
              { key: 'd', label: 'd', text: 'Mehmet' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Teilzeit-Ausgleich-Erkennung',
              en: 'Care-work compensation match',
              ne: 'परिवार हेरचाहको क्षतिपूर्ति पहिचान',
            },
            evidence: 'rate ich allen Paaren dringend, die langfristigen finanziellen Folgen unbezahlter Familienarbeit offen durchzurechnen und frühzeitig eine faire Ausgleichszahlung in die private Vorsorge zu vereinbaren.',
            explain: {
              en: 'After experiencing a pension drop during four years of part-time childcare, Anja urges couples to agree early on fair compensating payments.',
              ne: 'चार वर्ष पार्ट-टाइम काम गर्दा पेन्सन घटेको अनुभवपछि Anja ले जोडीहरूलाई समयमै निजी बचतमा उचित क्षतिपूर्ति रकम तय गर्न सुझाएकी छन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer räumt ein, bei sinkenden Kursen fast voreilig sämtliche Anlagen verkauft zu haben?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja' },
              { key: 'd', label: 'd', text: 'Mehmet' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ehrliches-Eingeständnis-Suche',
              en: 'Candid-admission match',
              ne: 'आफ्नो कमजोरी स्वीकारेको भनाइ',
            },
            evidence: 'dass ich bei meinem ersten Kursrückgang von fünfzehn Prozent beinahe aus Panik sämtliche Anteile verkauft hätte',
            explain: {
              en: 'Tobias openly admits that during his first 15% market drop he almost panicked and sold all his shares.',
              ne: 'Tobias ले पहिलो पटक बजार १५ प्रतिशत घट्दा आत्तिएर झन्डै सबै सेयर बेच्न लागेको कुरा खुलेर स्वीकार गरेका छन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer legt von jeder bezahlten Rechnung unmittelbar einen festen Prozentsatz auf ein eigenes Konto zurück?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja' },
              { key: 'd', label: 'd', text: 'Mehmet' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Dauerauftrag-vs.-Rechnung-Falle (a vs. d)',
              en: 'Fixed monthly vs. per-invoice trap',
              ne: 'मासिक किस्ता र हरेक बिलको बचत छुट्याउने जाल',
            },
            evidence: 'überweise ich von jeder bezahlten Kundenrechnung noch am selben Tag einen festen Prozentsatz auf ein eigenes Vorsorge-Unterkonto.',
            explain: {
              en: 'Tobias uses a fixed monthly €50 transfer, whereas Mehmet transfers a fixed percentage of every paid client invoice the same day because his freelance income fluctuates.',
              ne: 'Tobias को मासिक ५० युरो निश्चित छ, तर आम्दानी घटबढ हुने Mehmet ले हरेक ग्राहकको बिल भुक्तानी भएकै दिन निश्चित प्रतिशत छुट्टै खातामा सार्छन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer warnt junge Berufstätige vor voreiligen privaten Versicherungsverträgen mit hohen Gebühren?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja' },
              { key: 'd', label: 'd', text: 'Mehmet' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verkaufsdruck-vs.-Versicherung-Falle (b vs. c)',
              en: 'Sales-pressure vs. insurance-fee split',
              ne: 'बिक्री दबाब र बिमा शुल्क छुट्याउने जाल',
            },
            evidence: 'warne ich Berufseinsteigerinnen davor, direkt nach dem Studium teure private Rentenversicherungen mit hohen Abschlussgebühren zu unterschreiben',
            explain: {
              en: 'Lakshmi praises pressure-free consumer lectures, while Anja specifically warns graduates against signing high-fee private pension insurance contracts.',
              ne: 'Lakshmi ले स्वतन्त्र जानकारीको तारिफ गरेकी छन्; पढाइ सकिनासाथ महँगो शुल्क भएको निजी पेन्सन बिमामा हतारमा हस्ताक्षर नगर्न चेतावनी दिने Anja हुन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer lobt kostenfreie Informationsveranstaltungen, bei denen keine Finanzprodukte verkauft werden?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja' },
              { key: 'd', label: 'd', text: 'Mehmet' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Beratung-Lob-Zuordnung',
              en: 'Neutral-advice praise match',
              ne: 'तटस्थ परामर्शको प्रशंसा चिन्ने',
            },
            evidence: 'Richtig weitergeholfen haben mir übrigens die kostenlosen Informationsabende unserer Verbraucherzentrale – endlich einmal neutrale Erklärungen ohne Verkaufsdruck.',
            explain: {
              en: 'Lakshmi highlights the free consumer-center evening talks because they gave neutral explanations without any sales pressure.',
              ne: 'कुनै उत्पादन बेच्ने दबाबबिना तटस्थ जानकारी दिएकोमा लक्ष्मी श्रेष्ठले उपभोक्ता केन्द्रको नि:शुल्क साँझको कार्यक्रमको तारिफ गरेकी छन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer verzichtet seit einem Verlust mit einer einzelnen Firma bewusst auf den Kauf von Einzelaktien?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja' },
              { key: 'd', label: 'd', text: 'Mehmet' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Anlage-Detail-Suche',
              en: 'Specific-loss lesson match',
              ne: 'घाटापछिको पाठ चिन्ने प्रश्न',
            },
            evidence: 'Einzelne Aktien meide ich allerdings komplett, nachdem ich vor drei Jahren mit einem stark beworbenen Spielehersteller spürbar Geld verloren habe.',
            explain: {
              en: 'After losing money on a hyped gaming firm three years ago, Tobias completely avoids individual stocks.',
              ne: 'तीन वर्षअघि एउटा गेमिङ कम्पनीको सेयरमा घाटा व्यहोरेपछि Tobias ले एकल कम्पनीको सेयर किन्न पूरै छाडेका छन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer hält auf einem eigenen Konto eine Reserve bereit, um das Girokonto nie zu überziehen?',
            options: [
              { key: 'a', label: 'a', text: 'Tobias' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Anja' },
              { key: 'd', label: 'd', text: 'Mehmet' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Unterkonto-Verwechslung (b vs. d)',
              en: 'Separate-account split (b vs. d)',
              ne: 'छुट्टै खाताको उद्देश्य छुट्याउने जाल',
            },
            evidence: 'habe ich mir bewusst eine Rücklage von drei Monatsausgaben auf einem separaten Konto aufgebaut, um mein Girokonto niemals ins Minus überziehen zu müssen.',
            explain: {
              en: 'Mehmet’s subaccount is for retirement savings from freelance invoices, whereas Lakshmi keeps a 3-month reserve specifically so her checking account never goes into overdraft.',
              ne: 'Mehmet को उप-खाता पेन्सन बचतका लागि हो; आफ्नो मुख्य खाता कहिल्यै माइनसमा नजाओस् भनेर तीन महिनाको खर्च छुट्टै खातामा राख्ने लक्ष्मी श्रेष्ठ हुन्।',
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
          'Sie lesen in einem Wirtschaftsmagazin einen Artikel über „Jetzt kaufen, später zahlen“-Angebote im Onlinehandel. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Noch vor wenigen Jahren galt der Ratenkauf vor allem bei teuren Anschaffungen wie Waschmaschinen oder Möbeln als üblich.“ → passt vor den Kontrast „Heute hingegen …“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Klick, bestellt, verschuldet? Wie „Jetzt kaufen, später zahlen“ das Konsumverhalten verändert',
            subhead: 'Versprochene Null-Prozent-Raten machen den Online-Einkauf bequemer als je zuvor – doch Schuldnerberatungen schlagen zunehmend Alarm',
            paragraphs: [
              {
                de: 'Noch vor wenigen Jahren galt der Ratenkauf vor allem bei teuren Anschaffungen wie Waschmaschinen oder Möbeln als üblich. Heute hingegen bieten fast alle großen Online-Shops bereits bei Turnschuhen für fünfundvierzig Euro oder Kosmetikartikeln an, den Betrag erst nach dreißig Tagen oder in drei kleinen Raten zu begleichen. [10] Psychologen sprechen in diesem Zusammenhang vom verringerten Zahlungsschmerz, weil zwischen dem Glücksgefühl der Bestellung und der tatsächlichen Abbuchung mehrere Wochen liegen.',
                marks: [
                  ['den Betrag erst nach dreißig Tagen oder in drei kleinen Raten zu begleichen', 'clue'],
                  ['vom verringerten Zahlungsschmerz, weil zwischen dem Glücksgefühl der Bestellung und der tatsächlichen Abbuchung mehrere Wochen liegen', 'answer'],
                ],
              },
              {
                de: 'Gerade diese zeitliche Entkopplung verändert das Einkaufsverhalten vor allem jüngerer Zielgruppen spürbar. Wer eine Winterjacke für hundertzwanzig Euro in vier scheinbar winzige Teilbeträge zerlegt, empfindet den Preis beim Bestellen kaum noch als echte Belastung für das Monatsbudget. [11] Auf diese Weise häufen sich binnen weniger Wochen schnell acht oder zehn parallele Forderungen bei verschiedenen Zahlungsdiensten an.',
                marks: [
                  ['in vier scheinbar winzige Teilbeträge zerlegt', 'clue'],
                  ['häufen sich binnen weniger Wochen schnell acht oder zehn parallele Forderungen bei verschiedenen Zahlungsdiensten an', 'answer'],
                ],
              },
              {
                de: 'Kritisch wird die Lage vor allem dann, wenn im stressigen Studien- oder Arbeitsalltag auch nur eine einzige Zahlungsfrist untergeht. Zahlreiche Anbieter verschicken automatisierte Mahnungen bereits wenige Tage nach Fälligkeit und übergeben offene Kleinstbeträge vergleichsweise rasch an Inkassobüros. [12] Genau solche negativen Einträge bei Auskunfteien erschweren jungen Erwachsenen später oft den Abschluss eines regulären Miet- oder Mobilfunkvertrags.',
                marks: [
                  ['übergeben offene Kleinstbeträge vergleichsweise rasch an Inkassobüros', 'clue'],
                  ['Genau solche negativen Einträge bei Auskunfteien erschweren jungen Erwachsenen später oft', 'answer'],
                ],
              },
              {
                de: 'Dennoch warnen Fachleute davor, aufgeschobene Zahlungen pauschal als unseriös abzustempeln. Wenn Kundinnen beispielsweise zwei verschiedene Schuhgrößen bestellen, ein Paar daheim anprobieren und das unpassende innerhalb von vierzehn Tagen zurücksenden, müssen sie dank Zahlungsaufschub nicht wochenlang auf die Rücküberweisung ihres Geldes warten. [13] Voraussetzung dafür bleibt jedoch, dass die Retoure fristgerecht verbucht und der verbleibende Restbetrag pünktlich beglichen wird.',
                marks: [
                  ['nicht wochenlang auf die Rücküberweisung ihres Geldes warten', 'clue'],
                  ['Voraussetzung dafür bleibt jedoch, dass die Retoure fristgerecht verbucht', 'answer'],
                ],
              },
              {
                de: 'Weil die Zahl überschuldeter junger Käufer europaweit steigt, hat die Europäische Union inzwischen die Verbraucherkreditrichtlinie spürbar verschärft. Bisher fielen Kleinstkredite unter zweihundert Euro häufig durch das Raster strenger Prüfpflichten, sodass selbst Personen ohne festes Einkommen problemlos mehrere Ratenzahlungen abschließen konnten. [14] Verbraucherschützer begrüßen diesen Schritt, fordern aber zusätzlich gut sichtbare Gesamtkosten-Übersichten direkt neben dem Bestellknopf.',
                marks: [
                  ['fielen Kleinstkredite unter zweihundert Euro häufig durch das Raster strenger Prüfpflichten', 'clue'],
                  ['Verbraucherschützer begrüßen diesen Schritt', 'answer'],
                ],
              },
              {
                de: 'Gesetzliche Schutzplanken allein können allerdings keine gesunde Geldroutine im Alltag ersetzen. Finanztrainer empfehlen deshalb, für Online-Bestellungen ein eigenes monatliches Limit festzulegen und sämtliche offenen Rechnungen sofort an einem zentralen Ort zu notieren. [15] Denn die sicherste Methode gegen schleichende Verschuldung bleibt letztlich, nur das zu bestellen, was man auch sofort vom eigenen Konto bezahlen könnte.',
                marks: [
                  ['sämtliche offenen Rechnungen sofort an einem zentralen Ort zu notieren', 'clue'],
                  ['nur das zu bestellen, was man auch sofort vom eigenen Konto bezahlen könnte', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Da die einzelnen Teilbeträge harmlos wirken, bestellen viele Kundinnen deutlich häufiger, als es ihr tatsächlicher Kontostand eigentlich zuließe.',
              },
              {
                key: 'b',
                de: 'Im neunzehnten Jahrhundert bezahlten Kundinnen im Dorfladen häufig erst nach der Ernte über handgeschriebene Anschreibebücher.',
              },
              {
                key: 'c',
                de: 'In solchen alltäglichen Situationen erfüllt der klassische Rechnungskauf tatsächlich einen sinnvollen praktischen Käuferschutz.',
              },
              {
                key: 'd',
                de: 'Zudem hilft eine einfache Vierundzwanzig-Stunden-Regel vor jedem Spontankauf, den künstlichen Zeitdruck vieler Online-Shops zu durchbrechen.',
              },
              {
                key: 'e',
                de: 'Ein einziger Klick im Warenkorb genügt, und der fällige Betrag scheint zunächst weit in die Zukunft verschoben.',
              },
              {
                key: 'f',
                de: 'Gleichzeitig investieren große Kaufhäuser Millionen in schnellere Selbstbedienungskassen für den stationären Handel.',
              },
              {
                key: 'g',
                de: 'Was ursprünglich als versäumte Dreißig-Euro-Rate begann, wächst durch Mahn- und Inkassokosten rasch auf ein Mehrfaches an und führt nicht selten zu einem negativen Bonitätseintrag.',
              },
              {
                key: 'h',
                de: 'Künftig sollen Zahlungsanbieter daher auch bei kleineren Summen verpflichtend prüfen müssen, ob Kundinnen sich weitere Raten überhaupt leisten können.',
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
            answer: 'e',
            trapTag: {
              de: 'Themenbrücke-Kontrolle',
              en: 'Topic-bridge cohesion check',
              ne: 'वाक्य-जडान पुल जाँच',
            },
            evidence: 'den Betrag erst nach dreißig Tagen oder in drei kleinen Raten zu begleichen. [10] Psychologen sprechen in diesem Zusammenhang vom verringerten Zahlungsschmerz',
            explain: {
              en: 'Sentence e (“Ein einziger Klick … weit in die Zukunft verschoben”) leads straight into psychologists’ concept of reduced “pain of paying” (“in diesem Zusammenhang”).',
              ne: 'वाक्य e ले एक क्लिकमा रकम पछि सर्ने सहजता बताउँछ, जसले लगत्तै आउने मनोवैज्ञानिक “कम भुक्तानी पीडा” सँग ठ्याक्कै पुल जोड्छ।',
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
            answer: 'a',
            trapTag: {
              de: 'Wortwiederholung-Brücke („Teilbeträge“)',
              en: 'Lexical-chain bridge (installments)',
              ne: 'शब्द-शृंखला मिलान (“Teilbeträge”)',
            },
            evidence: 'in vier scheinbar winzige Teilbeträge zerlegt ... [11] Auf diese Weise häufen sich binnen weniger Wochen schnell acht oder zehn parallele Forderungen',
            explain: {
              en: 'Sentence a picks up “die einzelnen Teilbeträge” directly and explains why customers over-order, unlocking “Auf diese Weise” right after [11].',
              ne: 'वाक्य a ले अघिल्लो “Teilbeträge” शब्द समातेर मान्छेले क्षमताभन्दा धेरै अर्डर गर्ने कारण बताउँछ, जुन लगत्तैको “Auf diese Weise” सँग जोडिन्छ।',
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
            answer: 'g',
            trapTag: {
              de: 'Referenz-Anker („Genau solche negativen Einträge“)',
              en: 'Pronoun-anchor lock',
              ne: 'सर्वनाम-संकेत मिलान',
            },
            evidence: 'übergeben offene Kleinstbeträge vergleichsweise rasch an Inkassobüros. [12] Genau solche negativen Einträge bei Auskunfteien erschweren jungen Erwachsenen später oft',
            explain: {
              en: 'Sentence g ends with “zu einem negativen Bonitätseintrag”, which is the exact anchor needed for “Genau solche negativen Einträge” right after [12].',
              ne: 'वाक्य g को अन्त्यमा आउने “negativen Bonitätseintrag” लगत्तैको “Genau solche negativen Einträge” सँग ठ्याक्कै मिल्छ।',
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
            answer: 'c',
            trapTag: {
              de: 'Kontext-Rückbezug („In solchen alltäglichen Situationen“)',
              en: 'Back-reference lock',
              ne: 'अघिल्लो उदाहरणमा फर्कने संकेत',
            },
            evidence: 'müssen sie dank Zahlungsaufschub nicht wochenlang auf die Rücküberweisung ihres Geldes warten. [13] Voraussetzung dafür bleibt jedoch',
            explain: {
              en: 'Sentence c (“In solchen alltäglichen Situationen”) sums up the shoe-return example as useful buyer protection, setting up the condition “Voraussetzung dafür” right after.',
              ne: 'वाक्य c को “In solchen alltäglichen Situationen” ले जुत्ता फिर्ता गर्ने उदाहरणलाई उपभोक्ता सुरक्षाका रूपमा समेट्दै लगत्तैको “Voraussetzung dafür” खोल्छ।',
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
            answer: 'h',
            trapTag: {
              de: 'Zeitkontrast (Bisher → Künftig → diesen Schritt)',
              en: 'Timeline chain (until now → in future → this step)',
              ne: 'समय-क्रम शृंखला (पहिले → भविष्यमा → यो कदम)',
            },
            evidence: 'Bisher fielen Kleinstkredite unter zweihundert Euro häufig durch das Raster strenger Prüfpflichten ... [14] Verbraucherschützer begrüßen diesen Schritt',
            explain: {
              en: 'Sentence h (“Künftig sollen Zahlungsanbieter daher … prüfen müssen”) pairs directly with “Bisher” before the gap and “diesen Schritt” right after.',
              ne: 'वाक्य h को “Künftig” ले अघिल्लो “Bisher” सँग तुलना गर्छ र पछि आउने “diesen Schritt” लाई स्पष्ट अर्थ दिन्छ।',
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
            answer: 'd',
            trapTag: {
              de: 'Ablenker-Ausschluss (b & f)',
              en: 'Off-topic distractor check (b & f)',
              ne: 'अप्रासंगिक वाक्य (b र f) हटाउने जाँच',
            },
            evidence: 'sämtliche offenen Rechnungen sofort an einem zentralen Ort zu notieren. [15] Denn die sicherste Methode gegen schleichende Verschuldung bleibt letztlich',
            explain: {
              en: 'Sentence d (“Zudem hilft eine einfache Vierundzwanzig-Stunden-Regel …”) adds a second practical self-protection habit. Sentences b (19th-century village ledgers) and f (department-store self-checkouts) do not fit anywhere.',
              ne: 'वाक्य d ले २४ घण्टा पर्खेर मात्र किन्ने अर्को व्यावहारिक बानी थप्छ। वाक्य b र f विषयबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über steigende Lebenshaltungskosten und den Alltag junger Haushalte. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Die unsichtbare Teuerung: Wie steigende Lebenshaltungskosten den Alltag umkrempeln',
            subhead: 'Obwohl die offiziellen Inflationsraten wieder langsamer steigen, bleibt das Preisniveau hoch – und verändert Wohnen, Einkaufen und Freizeit dauerhaft',
            paragraphs: [
              {
                de: 'Wenn Wirtschaftsinstitute melden, dass die jährliche Inflationsrate von fast acht Prozent wieder auf rund zwei Prozent gesunken sei, löst das bei vielen Menschen zunächst große Erleichterung aus. Beim nächsten Besuch an der Supermarktkasse folgt jedoch oft Ernüchterung, weil Brot, Milchprodukte und Gemüse kaum günstiger geworden sind. Ökonomen weisen immer wieder auf ein hartnäckiges Missverständnis hin: Eine niedrigere Inflationsrate bedeutet in aller Regel keineswegs, dass Preise wieder auf das frühere Niveau zurückfallen – sie zeigt lediglich an, dass die ohnehin stark gestiegenen Preise nun langsamer weiterklettern.',
                marks: [
                  ['dass die jährliche Inflationsrate von fast acht Prozent wieder auf rund zwei Prozent gesunken sei', 'trap'],
                  ['Eine niedrigere Inflationsrate bedeutet in aller Regel keineswegs, dass Preise wieder auf das frühere Niveau zurückfallen – sie zeigt lediglich an, dass die ohnehin stark gestiegenen Preise nun langsamer weiterklettern', 'answer'],
                ],
              },
              {
                de: 'Warum die offizielle Durchschnittszahl zudem selten zum eigenen Kontoauszug passt, untersucht die Wirtschaftsforscherin Dr. Sabine Mertens in ihrer aktuellen Haushaltsstudie. Der allgemeine Warenkorb berücksichtigt nämlich auch seltene Ausgaben wie Flugreisen, Fernseher oder Neuwagen, deren Preise deutlich ruhiger verliefen. Haushalte mit kleinem oder mittlerem Einkommen geben dagegen einen weit überdurchschnittlichen Anteil ihres monatlichen Nettolohns für Miete, Heizenergie und Grundnahrungsmittel aus – also genau jene Bereiche, die überdurchschnittlich teuer wurden.',
                marks: [
                  ['Flugreisen, Fernseher oder Neuwagen, deren Preise deutlich ruhiger verliefen', 'trap'],
                  ['geben dagegen einen weit überdurchschnittlichen Anteil ihres monatlichen Nettolohns für Miete, Heizenergie und Grundnahrungsmittel aus', 'answer'],
                ],
              },
              {
                de: 'Auf den dauerhaften Preisdruck reagieren viele Verbraucherinnen und Verbraucher inzwischen erstaunlich planvoll. Entgegen düsterer Prognosen sind weder sämtliche Bio-Fachmärkte verschwunden noch haben Familien das Sparen komplett eingestellt. Aktuelle Handelsdaten belegen stattdessen zwei klare Verschiebungen: Im Supermarkt greifen Kundinnen quer durch alle Einkommensgruppen deutlich öfter zu preiswerteren Handelsmarken statt zu bekannten Markenprodukten, und bei Kleidung, Möbeln sowie Fahrrädern verzeichnet der Gebrauchtmarkt – besonders unter Menschen unter dreißig – zweistellige Zuwachsraten.',
                marks: [
                  ['weder sämtliche Bio-Fachmärkte verschwunden noch haben Familien das Sparen komplett eingestellt', 'trap'],
                  ['deutlich öfter zu preiswerteren Handelsmarken statt zu bekannten Markenprodukten, und bei Kleidung, Möbeln sowie Fahrrädern verzeichnet der Gebrauchtmarkt – besonders unter Menschen unter dreißig – zweistellige Zuwachsraten', 'answer'],
                ],
              },
              {
                de: 'Weit schwieriger auszuweichen ist dem Kostendruck auf dem angespannten Wohnungsmarkt vieler Universitätsstädte. Während ältere Bestandsmietverträge gesetzlich begrenzt und vergleichsweise moderat ansteigen, liegen die geforderten Mieten bei Neuvermietungen häufig dreißig bis fünfzig Prozent höher – hinzu kommen spürbar angehobene Heizkostenabschläge. Fachleute beobachten deshalb zunehmend den sogenannten Lock-in-Effekt: Familien mit Nachwuchs bleiben in zu engen Wohnungen und ältere Alleinstehende in zu großen, weil selbst ein Umzug in eine kleinere Wohnung oft teurer wäre als der alte Vertrag.',
                marks: [
                  ['ältere Bestandsmietverträge gesetzlich begrenzt und vergleichsweise moderat ansteigen', 'trap'],
                  ['Familien mit Nachwuchs bleiben in zu engen Wohnungen und ältere Alleinstehende in zu großen, weil selbst ein Umzug in eine kleinere Wohnung oft teurer wäre als der alte Vertrag', 'answer'],
                ],
              },
              {
                de: 'Neben individuellen Sparstrategien entstehen in zahlreichen Städten kreative gemeinschaftliche Antworten. In Nürnberg betreibt ein gemeinnütziger Verein seit drei Jahren einen gut besuchten „Leihladen“: Gegen einen symbolischen Jahresbeitrag von fünfzehn Euro können Mitglieder Bohrmaschinen, Nähmaschinen, Waffeleisen oder Campingzelte wochenweise ausleihen, statt sie für drei Einsätze im Jahr neu zu kaufen. Mitgründer Jonas Kröger hebt hervor, dass die Mitglieder nicht nur hunderte Euro im Jahr sparen, sondern an der Ausleihtheke ganz nebenbei auch Tipps für kleine Reparaturen im Viertel austauschen.',
                marks: [
                  ['Gegen einen symbolischen Jahresbeitrag von fünfzehn Euro können Mitglieder Bohrmaschinen, Nähmaschinen, Waffeleisen oder Campingzelte wochenweise ausleihen', 'answer'],
                  ['an der Ausleihtheke ganz nebenbei auch Tipps für kleine Reparaturen im Viertel austauschen', 'clue'],
                ],
              },
              {
                de: 'Trotz solcher ermutigenden Initiativen sollte die Verantwortung nicht allein auf clevere Spartipps im Privathaushalt abgeschoben werden. Selbst das disziplinierteste Haushaltsbuch stößt an Grenzen, wenn Mieten und Kinderbetreuungskosten schneller wachsen als die Löhne. Nachhaltige Entlastung entsteht erst dort, wo faire Tarifabschlüsse, bezahlbarer gemeinnütziger Wohnraum und eine verlässliche Preistransparenz im Handel sinnvoll ineinandergreifen.',
                marks: [
                  ['sollte die Verantwortung nicht allein auf clevere Spartipps im Privathaushalt abgeschoben werden', 'clue'],
                  ['wo faire Tarifabschlüsse, bezahlbarer gemeinnütziger Wohnraum und eine verlässliche Preistransparenz im Handel sinnvoll ineinandergreifen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Was stellt der erste Absatz rund um sinkende Inflationsraten klar?',
            options: [
              { key: 'a', label: 'a', text: 'Dass Wirtschaftsinstitute die Preise für Brot und Milch nicht mitzählen.' },
              { key: 'b', label: 'b', text: 'Dass eine niedrigere Inflationsrate nicht automatisch sinkende Preise bedeutet.' },
              { key: 'c', label: 'c', text: 'Dass Supermärkte ihre Preise grundsätzlich erst zwei Jahre später anpassen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Begriffs-Verwechslung (Inflation vs. Preissenkung)',
              en: 'Concept confusion (lower inflation vs. lower prices)',
              ne: 'कम मुद्रास्फीति र मूल्य घट्नु बीचको फरक',
            },
            evidence: 'Eine niedrigere Inflationsrate bedeutet in aller Regel keineswegs, dass Preise wieder auf das frühere Niveau zurückfallen – sie zeigt lediglich an, dass die ohnehin stark gestiegenen Preise nun langsamer weiterklettern.',
            explain: {
              en: 'Falling inflation from 8% to 2% does not return prices to old levels; it only means already-high prices are rising more slowly.',
              ne: 'मुद्रास्फीति ८ बाट २ प्रतिशतमा झर्नुको अर्थ भाउ पुरानो स्तरमा फर्किनु होइन; बढिसकेको मूल्य अब बिस्तारै मात्र बढिरहेको छ भन्ने हो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Warum belastet die Teuerung laut Dr. Sabine Mertens Haushalte mit kleinerem Einkommen besonders stark?',
            options: [
              { key: 'a', label: 'a', text: 'Sie wenden einen sehr großen Teil ihres Einkommens für Miete, Energie und Essen auf.' },
              { key: 'b', label: 'b', text: 'Flugreisen und neue Fernseher sind stärker im Preis gestiegen als Lebensmittel.' },
              { key: 'c', label: 'c', text: 'Ihre Löhne werden im offiziellen Warenkorb nicht korrekt erfasst.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Gegenteil-Falle (Flugreisen vs. Miete)',
              en: 'Opposite-comparison trap',
              ne: 'उल्टो तुलनाको जाल',
            },
            evidence: 'geben dagegen einen weit überdurchschnittlichen Anteil ihres monatlichen Nettolohns für Miete, Heizenergie und Grundnahrungsmittel aus – also genau jene Bereiche, die überdurchschnittlich teuer wurden.',
            explain: {
              en: 'Flights and TVs rose more calmly; lower-income households spend a far larger share of net pay on rent, heating, and basic food, which rose sharply.',
              ne: 'हवाई टिकट र टिभीको भाउ कम बढ्यो, तर कम आय भएका परिवारको धेरै कमाइ भाडा, हिटर र आधारभूत खानामै खर्च हुन्छ जहाँ महँगी उच्च छ।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welche Entwicklung im Einkaufsverhalten zeigen die Handelsdaten im dritten Absatz?',
            options: [
              { key: 'a', label: 'a', text: 'Bio-Fachmärkte mussten inzwischen fast flächendeckend schließen.' },
              { key: 'b', label: 'b', text: 'Familien haben angesichts der Preise das Sparen vollständig aufgegeben.' },
              { key: 'c', label: 'c', text: 'Kundinnen kaufen häufiger günstige Handelsmarken sowie gebrauchte Artikel.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weder-noch-Ausschluss-Falle',
              en: 'Ruled-out rumors trap',
              ne: 'नकारिएका हल्लाको जाल',
            },
            evidence: 'deutlich öfter zu preiswerteren Handelsmarken statt zu bekannten Markenprodukten, und bei Kleidung, Möbeln sowie Fahrrädern verzeichnet der Gebrauchtmarkt – besonders unter Menschen unter dreißig – zweistellige Zuwachsraten.',
            explain: {
              en: 'The text rejects both organic-store closures and zero savings (“weder … noch”). Real data shows shifts to store private labels and booming second-hand markets.',
              ne: 'बायो पसल बन्द भएनन् र बचत पनि रोकिएन। वास्तविक तथ्यांकले सस्तो Eigenmarken र सेकेन्ड-ह्यान्ड बजारमा दोहोरो अंकको वृद्धि देखाएको छ।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Was beschreibt der sogenannte „Lock-in-Effekt“ im vierten Absatz?',
            options: [
              { key: 'a', label: 'a', text: 'Vermieter sperren alte Wohnungen ab, bis die Heizkosten wieder fallen.' },
              { key: 'b', label: 'b', text: 'Mieterinnen bleiben in unpassenden Wohnungen, weil Neuverträge deutlich teurer sind.' },
              { key: 'c', label: 'c', text: 'Studierende dürfen Altverträge gesetzlich nicht mehr vorzeitig kündigen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Wörtliche-Bedeutung-Falle',
              en: 'Literal-wording trap',
              ne: 'शाब्दिक अर्थमा झुक्किने जाल',
            },
            evidence: 'Familien mit Nachwuchs bleiben in zu engen Wohnungen und ältere Alleinstehende in zu großen, weil selbst ein Umzug in eine kleinere Wohnung oft teurer wäre als der alte Vertrag.',
            explain: {
              en: 'Because new leases cost 30–50% more, both growing families and older singles stay locked into apartments that no longer fit their needs.',
              ne: 'नयाँ भाडा सम्झौता ३०–५० प्रतिशत महँगो भएकाले परिवार सानो कोठामै र एक्ला वृद्ध ठूलो घरमै बस्न बाध्य हुनुलाई “Lock-in-Effekt” भनिएको हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Was kennzeichnet den Nürnberger „Leihladen“ laut dem fünften Absatz?',
            options: [
              { key: 'a', label: 'a', text: 'Mitglieder leihen selten genutzte Geräte für einen kleinen Jahresbeitrag aus und tauschen Reparaturtipps.' },
              { key: 'b', label: 'b', text: 'Der Verein verkauft gebrauchte Werkzeuge und Zelte ausschließlich an Handwerker.' },
              { key: 'c', label: 'c', text: 'Jede einzelne Ausleihe kostet fünfzehn Euro pro Woche zuzüglich Kaution.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zeitraum-Falle (Jahresbeitrag vs. Wochenpreis)',
              en: 'Time-unit trap (annual fee vs. weekly charge)',
              ne: 'वार्षिक शुल्क र साप्ताहिक शुल्क झुक्किने जाल',
            },
            evidence: 'Gegen einen symbolischen Jahresbeitrag von fünfzehn Euro können Mitglieder Bohrmaschinen, Nähmaschinen, Waffeleisen oder Campingzelte wochenweise ausleihen ... an der Ausleihtheke ganz nebenbei auch Tipps für kleine Reparaturen im Viertel austauschen.',
            explain: {
              en: '€15 is a symbolic annual membership fee (not per week), giving access to tools and camping gear while sparking informal neighborhood repair advice.',
              ne: '१५ युरो हप्ताको होइन, वर्षभरिको सदस्यता शुल्क हो; त्यसबाट कम चाहिने सामान सापटी लिन र मर्मत सल्लाह साटासाट गर्न मिल्छ।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welches Fazit zieht der Artikel über steigende Lebenshaltungskosten im Schlussabsatz?',
            options: [
              { key: 'a', label: 'a', text: 'Ein strenges privates Haushaltsbuch löst die Mietprobleme in Großstädten vollständig.' },
              { key: 'b', label: 'b', text: 'Gemeinschaftsprojekte wie Leihläden sind angesichts der Inflation wirkungslos.' },
              { key: 'c', label: 'c', text: 'Private Spartipps reichen allein nicht; nötig sind auch faire Löhne, bezahlbarer Wohnraum und Preistransparenz.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Einseitigkeits-Falle',
              en: 'One-sided conclusion trap',
              ne: 'एकपक्षीय निष्कर्षको जाल',
            },
            evidence: 'Nachhaltige Entlastung entsteht erst dort, wo faire Tarifabschlüsse, bezahlbarer gemeinnütziger Wohnraum und eine verlässliche Preistransparenz im Handel sinnvoll ineinandergreifen.',
            explain: {
              en: 'The author concludes that personal thrift hits limits against rising rents and childcare costs, so fair wages, affordable housing, and price transparency are needed too.',
              ne: 'व्यक्तिगत बचत टिप्स मात्र पर्याप्त नहुने भएकाले उचित तलब, सस्तो आवास र मूल्य पारदर्शिता एकसाथ चाहिन्छ भन्ने लेखको निष्कर्ष हो।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollte in Geschäften, Cafés und Behörden überall Kartenzahlung Pflicht sein – oder muss Bargeld besonders geschützt werden?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag d).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand fürchtet, dass ohne Bargeld jede alltägliche Ausgabe lückenlos nachverfolgt werden könnte.',
          options: [],
          answer: 'd (Rainer, 58)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Pflicht zur Kartenzahlung oder Schutz des Bargelds?',
            cards: [
              {
                key: 'a',
                title: 'Clara (24)',
                meta: 'Kommentar a',
                de: 'Ich finde es längst überfällig, dass man überall mit Karte oder Smartphone zahlen kann. Ständig schweres Kleingeld mitzuschleppen oder abends einen funktionierenden Geldautomaten ohne Fremdgebühr zu suchen, nervt im Alltag gewaltig. Wenn an einer Bäckerei oder einem Café groß „Nur Barzahlung“ steht, drehe ich inzwischen oft einfach um und gehe wieder hinaus.',
                marks: [
                  ['überall mit Karte oder Smartphone zahlen kann', 'clue'],
                  ['drehe ich inzwischen oft einfach um und gehe wieder hinaus', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Özgür (42)',
                meta: 'Kommentar b',
                de: 'Als Inhaber einer kleinen Eckbäckerei sehe ich eine pauschale Kartenpflicht skeptisch. Bei einer Brezel für zwei Euro fressen die monatliche Miete für das Lesegerät und die Transaktionsgebühren der Zahlungsdienstleister einen erheblichen Teil unserer knappen Marge auf. Bevor der Gesetzgeber kleine Läden verpflichtet, sollte er erst einmal die Gebühren bei Kleinstbeträgen spürbar deckeln.',
                marks: [
                  ['fressen die monatliche Miete für das Lesegerät und die Transaktionsgebühren der Zahlungsdienstleister einen erheblichen Teil unserer knappen Marge auf', 'answer'],
                  ['die Gebühren bei Kleinstbeträgen spürbar deckeln', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Sabine (51)',
                meta: 'Kommentar c',
                de: 'Ich arbeite ehrenamtlich in einem Nachbarschaftstreff für Seniorinnen und Senioren und sehe jede Woche, was passiert, wenn immer mehr Geschäfte gar kein Bargeld mehr annehmen. Viele hochbetagte Menschen besitzen weder ein Smartphone noch Online-Banking und sind für ihre selbstständigen Einkäufe schlicht auf Scheine und Münzen angewiesen. Reine Karten-Läden schließen eine ganze Generation vom Alltag aus.',
                marks: [
                  ['Viele hochbetagte Menschen besitzen weder ein Smartphone noch Online-Banking', 'clue'],
                  ['Reine Karten-Läden schließen eine ganze Generation vom Alltag aus', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Rainer (58)',
                meta: 'Kommentar d · Beispiel (0)',
                de: 'Bargeld ist für mich ein Stück gelebte Freiheit und Datenschutz. Sobald es abgeschafft wird, hinterlässt jeder Morgenkaffee, jeder Apothekenbesuch und jede Buchbestellung eine dauerhafte Datenspur bei Banken und Konzernen – am Ende werden wir alle zu gläsernen Kundinnen und Kunden.',
                marks: [
                  ['hinterlässt jeder Morgenkaffee, jeder Apothekenbesuch und jede Buchbestellung eine dauerhafte Datenspur', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Klara-Marie (33)',
                meta: 'Kommentar e',
                de: 'Ich sammle seit meiner Jugend gemeinsam mit meinem Vater Sonderprägungen von Zwei-Euro-Münzen aus allen Ländern der Eurozone. Besonders die älteren Ausgaben aus Finnland und Malta bewahren wir sorgfältig in blauen Sammleralben auf, weil jede Münze ein Stück europäische Geschichte erzählt.',
                marks: [
                  ['Sonderprägungen von Zwei-Euro-Münzen aus allen Ländern der Eurozone', 'trap'],
                  ['bewahren wir sorgfältig in blauen Sammleralben auf', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Deniz (28)',
                meta: 'Kommentar f',
                de: 'Früher habe ich fast alles kontaktlos mit dem Handy bezahlt und am Monatsende jedes Mal gestaunt, wohin mein Gehalt verschwunden war. Seit einem halben Jahr hebe ich jeden Montagmorgen ein festes Wochenbudget in bar ab. Wenn ich echte Geldscheine aus der Hand gebe, überlege ich zweimal – so halte ich meine Alltagsausgaben deutlich besser im Griff.',
                marks: [
                  ['hebe ich jeden Montagmorgen ein festes Wochenbudget in bar ab', 'clue'],
                  ['so halte ich meine Alltagsausgaben deutlich besser im Griff', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Petra (47)',
                meta: 'Kommentar g',
                de: 'Vor zwei Monaten fiel in unserem Landkreis nach einem heftigen Sturm stundenlang das Mobilfunknetz aus, und in sämtlichen Supermärkten standen die Kartenterminals still. Damals konnten nur die Menschen Lebensmittel und Medikamente kaufen, die noch Bargeld im Portemonnaie oder daheim hatten. Allein aus Krisenvorsorge wäre eine komplette Abkehr vom Bargeld fahrlässig.',
                marks: [
                  ['fiel in unserem Landkreis nach einem heftigen Sturm stundenlang das Mobilfunknetz aus, und in sämtlichen Supermärkten standen die Kartenterminals still', 'answer'],
                  ['wäre eine komplette Abkehr vom Bargeld fahrlässig', 'clue'],
                ],
              },
              {
                key: 'h',
                title: 'Jonas (36)',
                meta: 'Kommentar h',
                de: 'Ich verstehe ehrlich gesagt nicht, warum aus diesem Thema immer ein Glaubenskrieg gemacht wird. Am fairsten wäre eine klare gesetzliche Wahlfreiheit: Jeder Laden ab einer bestimmten Größe sollte mindestens eine digitale Zahlungsart anbieten und zugleich weiterhin verpflichtet bleiben, Bargeld anzunehmen. Dann entscheidet schlicht die Kundschaft selbst.',
                marks: [
                  ['eine klare gesetzliche Wahlfreiheit', 'clue'],
                  ['mindestens eine digitale Zahlungsart anbieten und zugleich weiterhin verpflichtet bleiben, Bargeld anzunehmen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer nutzt bewusst ein wöchentliches Bargeld-Budget, um die eigenen Ausgaben besser zu kontrollieren?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Özgür' },
              { key: 'c', label: 'c', text: 'Sabine' },
              { key: 'd', label: 'd', text: 'Rainer' },
              { key: 'e', label: 'e', text: 'Klara-Marie' },
              { key: 'f', label: 'f', text: 'Deniz' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Jonas' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Bargeld-Gründe-Unterscheidung (f vs. g)',
              en: 'Cash-reason split (budgeting vs. crisis)',
              ne: 'नगद रोज्ने फरक कारण (बजेट बनाम संकट)',
            },
            evidence: 'hebe ich jeden Montagmorgen ein festes Wochenbudget in bar ab. Wenn ich echte Geldscheine aus der Hand gebe, überlege ich zweimal – so halte ich meine Alltagsausgaben deutlich besser im Griff.',
            explain: {
              en: 'Deniz (f) withdraws a fixed cash budget every Monday morning because handing over physical bills helps him curb overspending.',
              ne: 'Deniz (f) ले हरेक सोमबार बिहान निश्चित नगद झिकेर चलाउँछन् किनकि हातैबाट नोट दिँदा खर्च नियन्त्रणमा रहन्छ।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer weist auf die laufenden Gebühren hin, die kleine Geschäfte bei kleinen Kartenbeträgen belasten?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Özgür' },
              { key: 'c', label: 'c', text: 'Sabine' },
              { key: 'd', label: 'd', text: 'Rainer' },
              { key: 'e', label: 'e', text: 'Klara-Marie' },
              { key: 'f', label: 'f', text: 'Deniz' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Jonas' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Gebühren-Stichwort-Falle (a vs. b)',
              en: 'Fee-keyword split (ATM fees vs. merchant fees)',
              ne: 'शुल्क शब्दको फरक सन्दर्भ (a बनाम b)',
            },
            evidence: 'Bei einer Brezel für zwei Euro fressen die monatliche Miete für das Lesegerät und die Transaktionsgebühren der Zahlungsdienstleister einen erheblichen Teil unserer knappen Marge auf.',
            explain: {
              en: 'Clara mentions ATM fees for customers, whereas bakery owner Özgür (b) explains how terminal rent and transaction fees cut deeply into small-ticket margins.',
              ne: 'Clara ले एटिएम शुल्कको कुरा गर्छिन्; सानो बेकरी चलाउने Özgür (b) ले कार्ड मेसिन भाडा र कारोबार शुल्कले सानो पसलको नाफा खाइदिने बताउँछन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer warnt anhand eines Netzausfalls vor einer vollständigen Abhängigkeit von elektronischen Zahlungen?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Özgür' },
              { key: 'c', label: 'c', text: 'Sabine' },
              { key: 'd', label: 'd', text: 'Rainer' },
              { key: 'e', label: 'e', text: 'Klara-Marie' },
              { key: 'f', label: 'f', text: 'Deniz' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Jonas' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Konkretes-Ereignis-Match',
              en: 'Real-incident match',
              ne: 'वास्तविक घटना पहिचान',
            },
            evidence: 'fiel in unserem Landkreis nach einem heftigen Sturm stundenlang das Mobilfunknetz aus, und in sämtlichen Supermärkten standen die Kartenterminals still. ... wäre eine komplette Abkehr vom Bargeld fahrlässig.',
            explain: {
              en: 'Petra (g) recounts a regional mobile-network outage after a storm when card terminals froze and only cash holders could buy groceries and medicine.',
              ne: 'हुरीपछि घण्टौँ नेटवर्क जाँदा कार्ड मेसिन बन्द भएर नगद हुनेले मात्र सामान र औषधि किन्न सकेको घटना Petra (g) ले सुनाएकी छन्।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer schildert, Läden ohne Kartenzahlung gelegentlich ohne Einkauf wieder zu verlassen?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Özgür' },
              { key: 'c', label: 'c', text: 'Sabine' },
              { key: 'd', label: 'd', text: 'Rainer' },
              { key: 'e', label: 'e', text: 'Klara-Marie' },
              { key: 'f', label: 'f', text: 'Deniz' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Jonas' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bäckerei-Stichwort-Falle (a vs. b)',
              en: 'Bakery-keyword split (customer vs. owner)',
              ne: 'बेकरी शब्दको दोहोरो सन्दर्भ (ग्राहक बनाम साहु)',
            },
            evidence: 'Wenn an einer Bäckerei oder einem Café groß „Nur Barzahlung“ steht, drehe ich inzwischen oft einfach um und gehe wieder hinaus.',
            explain: {
              en: 'Clara (a) admits she often turns right around and leaves cafés or bakeries displaying “Cash only”.',
              ne: '“नगद मात्र” लेखिएको बेकरी वा क्याफे देख्दा प्रायः सामान नकिनी फर्किहाल्ने बानी Clara (a) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer plädiert dafür, dass Kundinnen gesetzlich sowohl digital als auch bar bezahlen können müssen?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Özgür' },
              { key: 'c', label: 'c', text: 'Sabine' },
              { key: 'd', label: 'd', text: 'Rainer' },
              { key: 'e', label: 'e', text: 'Klara-Marie' },
              { key: 'f', label: 'f', text: 'Deniz' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Jonas' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Sowohl-als-auch-Position',
              en: 'Both-options balanced stance',
              ne: 'दुवै विकल्प अनिवार्य राख्ने धारणा',
            },
            evidence: 'Am fairsten wäre eine klare gesetzliche Wahlfreiheit: Jeder Laden ab einer bestimmten Größe sollte mindestens eine digitale Zahlungsart anbieten und zugleich weiterhin verpflichtet bleiben, Bargeld anzunehmen.',
            explain: {
              en: 'Jonas (h) rejects taking extremes and wants legal freedom of choice requiring larger shops to accept both digital payments and cash.',
              ne: 'Jonas (h) ले कानुनले नै ठूला पसललाई डिजिटल भुक्तानी र नगद दुवै स्वीकार्न अनिवार्य गर्नुपर्छ भन्दै ग्राहकको छनोट स्वतन्त्रतामा जोड दिन्छन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer macht darauf aufmerksam, dass reine Karten-Geschäfte viele ältere Menschen im Alltag benachteiligen?',
            options: [
              { key: 'a', label: 'a', text: 'Clara' },
              { key: 'b', label: 'b', text: 'Özgür' },
              { key: 'c', label: 'c', text: 'Sabine' },
              { key: 'd', label: 'd', text: 'Rainer' },
              { key: 'e', label: 'e', text: 'Klara-Marie' },
              { key: 'f', label: 'f', text: 'Deniz' },
              { key: 'g', label: 'g', text: 'Petra' },
              { key: 'h', label: 'h', text: 'Jonas' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ablenker-Prüfung (Klara-Marie e)',
              en: 'Off-topic distractor check (Klara-Marie e)',
              ne: 'प्रसंगबाहिरको कमेन्ट (e) बाट जोगिने',
            },
            evidence: 'Viele hochbetagte Menschen besitzen weder ein Smartphone noch Online-Banking und sind für ihre selbstständigen Einkäufe schlicht auf Scheine und Münzen angewiesen. Reine Karten-Läden schließen eine ganze Generation vom Alltag aus.',
            explain: {
              en: 'Sabine (c) volunteers with seniors and warns that cashless shops exclude older people who lack smartphones or online banking. (Klara-Marie e is the unused distractor about collecting commemorative euro coins.)',
              ne: 'वृद्धवृद्धासँग काम गर्ने Sabine (c) ले स्मार्टफोन वा अनलाइन बैंकिङ नभएका ज्येष्ठ नागरिक नगदबिनाको पसलबाट वञ्चित हुने चेतावनी दिएकी छन्। (Klara-Marie e सिक्का संकलन गर्ने सोखबारे भएकाले बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus einem Verbraucher-Leitfaden zu allgemeinen Vertrags- und Kündigungsbedingungen für Privatkundinnen und Privatkunden. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Allgemeine Vertrags- und Kündigungsbedingungen für Privatkundinnen und Privatkunden (Auszug)',
            subhead: 'Verbindliche Verbraucherregeln zu Mobilfunk-, Fitnessstudio- und Online-Abonnementverträgen',
            paragraphs: [
              {
                de: '(28) · Laufzeitverträge für Mobilfunk, Strom, Fitnessstudios oder digitale Abonnements dürfen bei erstmaligem Abschluss höchstens für vierundzwanzig Monate vereinbart werden. Nach Ablauf dieser vereinbarten Mindestlaufzeit verlängert sich der Vertrag nicht mehr stillschweigend um ein ganzes weiteres Jahr, sondern läuft auf unbestimmte Zeit weiter und kann jederzeit mit einer Frist von höchstens einem Monat beendet werden. Bei online abgeschlossenen Verträgen sind Anbieter zudem gesetzlich verpflichtet, auf ihrer Webseite eine deutlich gekennzeichnete Kündigungsschaltfläche ohne vorherige Passwortabfrage bereitzustellen.',
                marks: [
                  ['höchstens für vierundzwanzig Monate vereinbart werden', 'clue'],
                  ['Nach Ablauf dieser vereinbarten Mindestlaufzeit verlängert sich der Vertrag nicht mehr stillschweigend um ein ganzes weiteres Jahr', 'answer'],
                  ['jederzeit mit einer Frist von höchstens einem Monat beendet werden', 'answer'],
                  ['ohne vorherige Passwortabfrage', 'trap'],
                ],
              },
              {
                de: '(29) · Wer Waren oder Dienstleistungen über das Internet, per Telefon oder außerhalb regulärer Geschäftsräume bestellt, kann den Vertrag innerhalb von vierzehn Kalendertagen ohne Angabe von Gründen schriftlich widerrufen. Ausgeschlossen von diesem Rückgaberecht bleiben lediglich individuell nach Kundenwunsch angefertigte Artikel, schnell verderbliche Lebensmittel sowie versiegelte Hygieneprodukte nach dem Öffnen der Schutzfolie. Unterlässt der Händler eine ordnungsgemäße Belehrung über dieses Recht, verlängert sich die Widerrufsfrist automatisch um bis zu zwölf Monate.',
                marks: [
                  ['innerhalb von vierzehn Kalendertagen ohne Angabe von Gründen schriftlich widerrufen', 'answer'],
                  ['Ausgeschlossen von diesem Rückgaberecht bleiben lediglich individuell nach Kundenwunsch angefertigte Artikel, schnell verderbliche Lebensmittel sowie versiegelte Hygieneprodukte', 'answer'],
                  ['verlängert sich die Widerrufsfrist automatisch um bis zu zwölf Monate', 'clue'],
                ],
              },
              {
                de: '(30) · Erhöht ein Energieversorger, Internetanbieter oder Streamingdienst während einer laufenden Vertragsbindung einseitig die vereinbarten monatlichen Entgelte, steht der Kundschaft ein kostenfreies Sonderkündigungsrecht zum Zeitpunkt des Inkrafttretens der Preisänderung zu. Dieselbe Regelung greift auch im Falle eines Wohnungswechsels, sofern der bisherige Internet- oder Kabelanbieter die vertraglich zugesicherte Übertragungsgeschwindigkeit an der neuen Anschrift technisch nicht liefern kann; in diesem Fall endet der Vertrag mit einer Frist von einem Monat.',
                marks: [
                  ['einseitig die vereinbarten monatlichen Entgelte', 'answer'],
                  ['steht der Kundschaft ein kostenfreies Sonderkündigungsrecht zum Zeitpunkt des Inkrafttretens der Preisänderung zu', 'answer'],
                  ['im Falle eines Wohnungswechsels, sofern der bisherige Internet- oder Kabelanbieter die vertraglich zugesicherte Übertragungsgeschwindigkeit an der neuen Anschrift technisch nicht liefern kann', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Haftung von Paketdiensten bei beschädigten Auslandslieferungen' },
              { key: 'b', de: 'Vierzehntägiges Widerrufsrecht bei Online-Käufen und seine Ausnahmen' },
              { key: 'c', de: 'Beitragsbefreiung bei vorübergehender Krankheit im Fitnessstudio' },
              { key: 'd', de: 'Datenschutzregeln für die Speicherung von Passwörtern in Kundenportalen' },
              { key: 'e', de: 'Vertragsverlängerung und vereinfachte Kündigung nach der Mindestlaufzeit' },
              { key: 'f', de: 'Zusatzgebühren für gedruckte Papierrechnungen per Postversand' },
              { key: 'g', de: 'Sonderkündigungsrecht bei einseitigen Preiserhöhungen oder Umzug' },
              { key: 'h', de: 'Gewährleistungsrechte beim privaten Gebrauchtkauf über Kleinanzeigen' },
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
            answer: 'e',
            trapTag: {
              de: 'Einzelwort-Falle („Passwort / Fitnessstudio“)',
              en: 'Single-word trap (password / gym)',
              ne: 'एउटा शब्दमा झुक्किने जाल (पासवर्ड / जिम)',
            },
            evidence: 'Nach Ablauf dieser vereinbarten Mindestlaufzeit verlängert sich der Vertrag nicht mehr stillschweigend um ein ganzes weiteres Jahr ... jederzeit mit einer Frist von höchstens einem Monat beendet werden. ... deutlich gekennzeichnete Kündigungsschaltfläche',
            explain: {
              en: 'Section (28) regulates contract renewal after the minimum term (max 1-month cancellation) and the mandatory online cancel button, matching heading e. Headings c (gym illness) and d (password privacy) latch onto stray keywords.',
              ne: 'अनुच्छेद (28) ले न्यूनतम अवधिपछिको स्वचालित नवीकरण, १ महिने रद्द अवधि र सजिलो अनलाइन रद्द बटनको नियम बताउँछ, जुन शीर्षक e सँग मिल्छ। शीर्षक c र d एउटा शब्दमा अल्झाउने जाल हुन्।',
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
              de: 'Gesamt-Thema-Abdeckung',
              en: 'Full-section coverage match',
              ne: 'पूरै अनुच्छेद समेट्ने शीर्षक',
            },
            evidence: 'innerhalb von vierzehn Kalendertagen ohne Angabe von Gründen schriftlich widerrufen. Ausgeschlossen von diesem Rückgaberecht bleiben lediglich individuell nach Kundenwunsch angefertigte Artikel, schnell verderbliche Lebensmittel sowie versiegelte Hygieneprodukte',
            explain: {
              en: 'Section (29) covers the 14-day withdrawal right for distance/online orders plus its exceptions (custom items, perishables, opened hygiene goods), matching heading b directly.',
              ne: 'अनुच्छेद (29) ले अनलाइन वा फोन अर्डरमा १४ दिनभित्र फिर्ता गर्न पाइने अधिकार र त्यसका अपवाद (व्यक्तिगत अर्डर, छिटो बिग्रने खाना, खोलिएका सफाइ सामान) समेट्छ, जुन शीर्षक b सँग ठ्याक्कै मिल्छ।',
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
              de: 'Doppel-Anlass-Abdeckung (Preiserhöhung & Umzug)',
              en: 'Dual-trigger match (price hike & move)',
              ne: 'दुई कारण समेट्ने शीर्षक (मूल्यवृद्धि र बसाइँसराइ)',
            },
            evidence: 'Erhöht ein Energieversorger, Internetanbieter oder Streamingdienst während einer laufenden Vertragsbindung einseitig die vereinbarten monatlichen Entgelte, steht der Kundschaft ein kostenfreies Sonderkündigungsrecht ... im Falle eines Wohnungswechsels',
            explain: {
              en: 'Section (30) defines the extraordinary termination right (“Sonderkündigungsrecht”) both upon unilateral price hikes and when relocating where agreed internet speed is unavailable — heading g.',
              ne: 'अनुच्छेद (30) ले एकतर्फी शुल्क बढाउँदा वा नयाँ ठेगानामा सम्झौताअनुसारको इन्टरनेट नचल्दा पाउने विशेष करार रद्द अधिकार बताउँछ — शीर्षक g।',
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
          'Sie schreiben einen Forumsbeitrag für ein Bildungs- und Jugendportal zum Thema „Finanzbildung als Pflichtfach in der Schule – sinnvoll für junge Erwachsene?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zu einem Pflichtfach Finanzbildung in der Schule.',
            en: 'State your own opinion on making financial literacy a mandatory school subject.',
            ne: 'स्कुलमा वित्तीय शिक्षा अनिवार्य विषय बनाउनेबारे आफ्नो स्पष्ट विचार लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum viele junge Erwachsene im Alltag finanzielle Schwierigkeiten bekommen.',
            en: 'Give reasons why many young adults run into financial difficulties in everyday life.',
            ne: 'धेरै युवा किन दैनिक जीवनमा आर्थिक समस्यामा पर्छन् भन्ने कारणहरू खुलाउनुहोस्।',
          },
          {
            de: 'Nennen Sie weitere Möglichkeiten, wie junge Menschen einen sicheren Umgang mit Geld lernen können.',
            en: 'Name other ways young people can learn to manage money safely.',
            ne: 'युवाले पैसा सुरक्षित तरिकाले चलाउन सिक्ने अरू उपायहरू उल्लेख गर्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser anderen Möglichkeiten.',
            en: 'Explain the advantages of those other approaches.',
            ne: 'ती अरू उपायका फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 bullets developed with concrete everyday finance examples and clear reasoning. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस दैनिक आर्थिक उदाहरण र तर्कसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Balanced 4-paragraph structure with clean B2 connectors (“Einerseits … andererseits”, “Neben …”, “Der große Vorteil …”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको बनावट र “Einerseits … andererseits”, “Neben …”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate verb-final word order in subordinate clauses (“dass”, “weil”, “damit”), clean case endings, and reliable infinitive clauses.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम (“dass”, “weil”, “damit”), शुद्ध कारक र सही वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B2 finance vocabulary (“Alltagswissen”, “Online-Ratenzahlungen”, “Monatsbudget”, “Verbraucherzentrale”, “Schuldenfallen”) instead of repeating “gut / Geld / teuer”.',
            ne: '“gut / Geld / teuer” नदोहोर्‍याई “Monatsbudget”, “Online-Ratenzahlungen”, “Schuldenfallen” जस्ता सटीक B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der Debatte über zeitgemäße Schulbildung befürworte ich ein verbindliches Angebot zur Finanzbildung ab der neunten Klasse ausdrücklich. Wer nach dem Schulabschluss erstmals selbstständig einen Mietvertrag unterschreibt oder ein eigenes Gehalt verwaltet, benötigt verlässliches Alltagswissen über Budgets, Steuern und Verträge.

Dass dennoch viele junge Erwachsene rasch in finanzielle Schwierigkeiten geraten, hat gleich mehrere Ursachen. Einerseits verleiten bequeme Online-Ratenzahlungen und geschickte Werbung in sozialen Netzwerken zu unüberlegten Spontankäufen; andererseits erschweren steigende Mieten, unübersichtliche Handyverträge sowie fehlende Routine beim Vergleichen von Fixkosten den Überblick über das eigene Monatsbudget.

Neben dem Schulunterricht gibt es glücklicherweise weitere wirksame Wege, einen sicheren Umgang mit Geld einzuüben. Junge Menschen können beispielsweise kostenfreie Workshops unabhängiger Verbraucherzentralen besuchen, in der Familie offen über Haushaltskosten sprechen oder mithilfe transparenter Haushalts-Apps eigene Wochenbudgets konsequent testen.

Der große Vorteil dieser außerschulischen Möglichkeiten besteht darin, dass sie unmittelbar an konkrete Lebenssituationen wie den ersten Auszug oder das erste Ausbildungsgehalt anknüpfen und ganz ohne Notendruck funktionieren. Zusammenfassend sollten Schule, Elternhaus und neutrale Beratungsstellen Hand in Hand arbeiten, damit junge Erwachsene finanzielle Entscheidungen sicher und ohne Angst vor Schuldenfallen treffen können.`,
          marks: [
            ['befürworte ich ein verbindliches Angebot zur Finanzbildung ab der neunten Klasse ausdrücklich', 'answer'],
            ['verlässliches Alltagswissen über Budgets, Steuern und Verträge', 'clue'],
            ['Einerseits verleiten bequeme Online-Ratenzahlungen und geschickte Werbung in sozialen Netzwerken zu unüberlegten Spontankäufen', 'answer'],
            ['andererseits erschweren steigende Mieten, unübersichtliche Handyverträge sowie fehlende Routine beim Vergleichen von Fixkosten', 'answer'],
            ['Neben dem Schulunterricht gibt es glücklicherweise weitere wirksame Wege', 'clue'],
            ['kostenfreie Workshops unabhängiger Verbraucherzentralen besuchen, in der Familie offen über Haushaltskosten sprechen oder mithilfe transparenter Haushalts-Apps eigene Wochenbudgets konsequent testen', 'answer'],
            ['Der große Vorteil dieser außerschulischen Möglichkeiten besteht darin, dass sie unmittelbar an konkrete Lebenssituationen', 'answer'],
            ['Zusammenfassend sollten Schule, Elternhaus und neutrale Beratungsstellen Hand in Hand arbeiten', 'clue'],
          ],
          why: {
            en: '177 words. Dedicates one well-balanced paragraph to each of the 4 bullets, pairs varied B2 connectors (“Dass …”, “Einerseits … andererseits”, “Neben …”, “Zusammenfassend”) with sharp finance vocabulary (“Online-Ratenzahlungen”, “Monatsbudget”, “Schuldenfallen”), and ends with a strong takeaway.',
            ne: '१७७ शब्द। चारै बुँदालाई एक-एक सन्तुलित अनुच्छेद दिइएको छ, “Einerseits … andererseits” र “Zusammenfassend” जस्ता B2 संयोजक तथा सटीक आर्थिक शब्दावलीले लेखलाई उत्कृष्ट बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde es sehr gut, wenn Schulen ein Fach über Geld machen. Heute kostet alles viel Geld und junge Leute wissen oft nicht, wie sie richtig sparen können.

Viele junge Leute haben Geldprobleme, weil sie zu viel im Internet kaufen und immer neue Handys wollen. Außerdem sind die Mieten heute sehr teuer und viele verdienen wenig Geld.

Man kann auch andere Sachen machen. Zum Beispiel können Eltern mit den Kindern über Geld reden oder man schaut Videos im Internet. Das ist gut, weil man dann schneller lernt und keine Schulden macht.`,
          marks: [
            ['Ich finde es sehr gut, wenn Schulen ein Fach über Geld machen', 'trap'],
            ['weil sie zu viel im Internet kaufen und immer neue Handys wollen', 'clue'],
            ['Man kann auch andere Sachen machen', 'trap'],
            ['Das ist gut, weil man dann schneller lernt und keine Schulden macht', 'trap'],
          ],
          why: {
            en: 'Only 91 words (well short of the 150-word B2 target), repeats basic A2/B1 words (“Geld”, “sehr gut”, “Leute”, “Sachen”), leaves bullets 3 and 4 vague, and relies on simple “weil”-clauses without B2 linking structures.',
            ne: 'जम्मा ९१ शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), “Geld / sehr gut / Leute / Sachen” बारम्बार दोहोरिएको छ, बुँदा ३ र ४ सतही छन्, र वाक्य संरचना B1 तहभन्दा माथि उठेको छैन।',
          },
        },
        protocol: [
          {
            label: { en: '1. Map 4 paragraphs', ne: '१. ४ अनुच्छेदको योजना बनाउनुहोस्' },
            en: 'Budget ~40–45 words per bullet right from the start so you reach 165–185 words evenly without rushing the last point.',
            ne: 'सुरुमै हरेक बुँदालाई ~४०–४५ शब्द छुट्याउनुहोस् ताकि अन्तिम बुँदा नछुटी १६५–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Vary connectors', ne: '२. B2 संयोजक विविध बनाउनुहोस्' },
            en: 'Swap flat “und / aber / weil” chains for “Einerseits … andererseits”, “Neben …”, “Der große Vorteil besteht darin, dass …”, and “Zusammenfassend”.',
            ne: 'साधारण “und / aber / weil” को सट्टा “Einerseits … andererseits”, “Neben …”, “Der große Vorteil besteht darin, dass …” र “Zusammenfassend” प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Proofread endings', ne: '३. क्रिया र शब्दसंख्या जाँच्नुहोस्' },
            en: 'Spend the final 5 minutes verifying word count (>150), verb-final order in “dass / weil / damit” clauses, and noun capitalization.',
            ne: 'अन्तिम ५ मिनेटमा शब्द संख्या (>१५०), सहायक वाक्यको अन्तिम क्रिया र नामको ठूलो अक्षर जाँच्नुहोस्।',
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
          'Seit vier Jahren führen Sie bei der Stadtpark-Bank ein Girokonto für junge Leute, das bislang gebührenfrei war. Nachdem Sie kürzlich fünfundzwanzig Jahre alt geworden sind, wurden auf Ihrem letzten Kontoauszug plötzlich neun Euro neunzig monatliche Kontoführungsgebühren abgebucht, ohne dass Sie vorab verständlich informiert wurden. Da Sie noch studieren, möchten Sie in ein kostenfreies Studierendenkonto wechseln. Schreiben Sie eine formelle Nachricht an Ihre Bankberaterin Frau Claudia Brenner. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie um eine zeitnahe schriftliche Rückmeldung sowie einen kurzen Beratungstermin.',
            en: 'Ask for a prompt written reply and a brief consultation appointment. (Scrambled — put this 4th, right before signing off!)',
            ne: 'छिटो लिखित जवाफ र छोटो परामर्श समयको अनुरोध गर्नुहोस्। (क्रम नमिलेको कार्ड — इमेलको अन्त्यमा राख्नुहोस्!)',
          },
          {
            de: 'Bitten Sie um die Umstellung auf ein gebührenfreies Studierendenkonto und bieten Sie die Vorlage Ihrer aktuellen Immatrikulationsbescheinigung an.',
            en: 'Request a switch to a free student account and offer to submit your current enrollment certificate. (Put this 3rd, right after explaining your situation!)',
            ne: 'नि:शुल्क विद्यार्थी खातामा सार्न अनुरोध गर्नुहोस् र हालको भर्ना प्रमाणपत्र बुझाउने प्रस्ताव राख्नुहोस्। (परिस्थिति बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (plötzliche Kontoführungsgebühren auf dem letzten Kontoauszug).',
            en: 'State why you are writing (unexpected account fees on your latest statement). (Put this 1st right after the greeting!)',
            ne: 'सन्देश लेख्नुको कारण (पछिल्लो स्टेटमेन्टमा अचानक काटिएको खाता शुल्क) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie Ihre Situation (Alterswechsel auf fünfundzwanzig Jahre, fortdauerndes Studium, fehlende Vorabinformation).',
            en: 'Explain your situation (turning 25, still studying, no clear advance notice). (Put this 2nd, right after the occasion!)',
            ne: 'आफ्नो अवस्था (२५ वर्ष पूरा भएको, पढाइ जारी रहेको र अग्रिम जानकारी नपाएको) स्पष्ट पार्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled note cards covered with accurate banking details (unexpected €9.90 fee, age 25 / still studying, switch to student account + enrollment certificate, reply & appointment). Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (शुल्कको कारण, उमेर/पढाइको अवस्था, विद्यार्थी खाता र प्रमाणपत्र प्रस्ताव, लिखित जवाफ/समय) पूरा समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Unscrambled into natural formal order (Betreff → Anrede → Anlass → Situation → Bitte & Angebot → Rückmeldung/Termin → Grußformel) using polite Konjunktiv II.',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रममा मिलाउने (Betreff → कारण → अवस्था → अनुरोध → जवाफ/समय → बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and clean subordinate clauses.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Formal banking terms (“Kontoführungsgebühr”, “Tarifwechsel”, “Immatrikulationsbescheinigung”, “aus Kulanz erstatten”, “schriftliche Rückmeldung”).',
            ne: 'औपचारिक बैंकिङ शब्दावली (“Kontoführungsgebühr”, “Tarifwechsel”, “Immatrikulationsbescheinigung”, “aus Kulanz erstatten”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Rückfrage zu Kontoführungsgebühren und Wechsel in das Studierendenkonto (Kundennummer 482910)

Sehr geehrte Frau Brenner,

ich wende mich heute wegen einer unerwarteten Abbuchung auf meinem letzten Kontoauszug an Sie. Dort wurden erstmals neun Euro neunzig als monatliche Kontoführungsgebühr berechnet.

Offenbar erfolgte diese Umstellung automatisch nach meinem fünfundzwanzigsten Geburtstag im vergangenen Monat. Da ich mein Masterstudium jedoch voraussichtlich noch zwei Jahre fortsetze und vorab keine verständliche Information über den Tarifwechsel erhalten habe, hat mich dieser Betrag sehr überrascht.

Daher möchte ich Sie höflich bitten, mein Girokonto in Ihr kostenfreies Studierendenmodell umzustellen und zu prüfen, ob die bereits abgebuchte Gebühr aus Kulanz erstattet werden kann. Meine aktuelle Immatrikulationsbescheinigung reiche ich Ihnen selbstverständlich umgehend ein.

Über eine kurze schriftliche Rückmeldung sowie einen raschen Beratungstermin würde ich mich sehr freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Rückfrage zu Kontoführungsgebühren und Wechsel in das Studierendenkonto (Kundennummer 482910)', 'clue'],
            ['ich wende mich heute wegen einer unerwarteten Abbuchung auf meinem letzten Kontoauszug an Sie', 'answer'],
            ['Offenbar erfolgte diese Umstellung automatisch nach meinem fünfundzwanzigsten Geburtstag', 'answer'],
            ['mein Girokonto in Ihr kostenfreies Studierendenmodell umzustellen', 'answer'],
            ['Meine aktuelle Immatrikulationsbescheinigung reiche ich Ihnen selbstverständlich umgehend ein', 'clue'],
            ['Über eine kurze schriftliche Rückmeldung sowie einen raschen Beratungstermin würde ich mich sehr freuen', 'answer'],
          ],
          why: {
            en: '131 words. Unscrambles the 4 cards smoothly (Card 3 → Card 4 → Card 2 → Card 1), opens with a clear Betreff and customer number, stays polite yet firm using Konjunktiv II (“würde ich mich sehr freuen”, “ob … erstattet werden kann”), and proactively offers the enrollment certificate.',
            ne: '१३१ शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff र ग्राहक नम्बर छ, शिष्ट तर स्पष्ट भाषामा विद्यार्थी खातामा सार्ने, शुल्क फिर्ता जाँच्ने र भर्ना प्रमाणपत्र पठाउने कुरा समेटिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Brenner,

bitte antworten Sie mir schnell und geben Sie mir einen Termin. Ich will sofort ein kostenloses Konto für Studenten haben. Ich schreibe wegen der Gebühren auf meinem Kontoauszug. Ich bin jetzt fünfundzwanzig Jahre alt, aber ich studiere noch und niemand hat mir vorher Bescheid gesagt. Deshalb müssen Sie mir das Geld gleich wieder zurücküberweisen.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Brenner', 'trap'],
            ['bitte antworten Sie mir schnell und geben Sie mir einen Termin', 'trap'],
            ['Ich will sofort ein kostenloses Konto für Studenten haben', 'trap'],
            ['Ich schreibe wegen der Gebühren auf meinem Kontoauszug', 'clue'],
            ['müssen Sie mir das Geld gleich wieder zurücküberweisen', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 60 words (close to the 50-word cutoff). Copies the scrambled card order blindly (demanding an appointment before explaining the issue), omits Betreff and surname, uses casual “Hallo / Viele Grüße” with a bank advisor, sounds demanding (“Ich will sofort”, “müssen Sie”), and forgets to offer the enrollment certificate.',
            ne: 'जम्मा ६० शब्द (५० को सीमाको नजिक)। छरिएकै क्रममा लेख्दा समस्या नबताउँदै समय मागिएको छ, Betreff र थर छुटेको छ, बैंक सल्लाहकारलाई “Hallo / Viele Grüße” र आदेशात्मक (“Ich will sofort”, “müssen Sie”) भाषा चलाइएको छ, अनि भर्ना प्रमाणपत्र पठाउने कुरा छुटेको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Number the cards', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Before writing a word, reorder the 4 scrambled cards logically: 1 Occasion → 2 Context/Reason → 3 Concrete request + document offer → 4 Polite reply/appointment closing.',
            ne: 'लेख्नुअघि छरिएका ४ कार्डको क्रम लेख्नुहोस्: १ विषय → २ अवस्था/कारण → ३ ठोस अनुरोध र कागजात प्रस्ताव → ४ शिष्ट जवाफ र समय अनुरोध।',
          },
          {
            label: { en: '2. Keep firm courtesy', ne: '२. शिष्ट तर स्पष्ट औपचारिक शैली' },
            en: 'Use “Betreff:”, “Sehr geehrte Frau …,” + lowercase start, diplomatic Konjunktiv II instead of “müssen Sie”, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, “Sehr geehrte Frau …,” पछि सानो अक्षर, “müssen Sie” को सट्टा शिष्ट Konjunktiv II र अन्त्यमा “Mit freundlichen Grüßen” + पूरा नाम लेख्नुहोस्।',
          },
          {
            label: { en: '3. Hit 115–140 words', ne: '३. ११५–१४० शब्द पुर्‍याउनुहोस्' },
            en: 'Develop each card into 1–2 crisp formal sentences so you stay comfortably above the 100-word target and far from the 50-word zero-point floor.',
            ne: 'हरेक कार्डलाई १–२ स्पष्ट औपचारिक वाक्यमा खोल्नुहोस् ताकि १०० शब्दको लक्ष्य सहजै नाघोस् र ५० को जोखिमबाट टाढा रहियोस्।',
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
          'Halten Sie einen klar gegliederten Kurzvortrag (ca. 4 Minuten) zum Thema „Bewusst mit Geld umgehen in Zeiten hoher Preise“. Beschreiben Sie verschiedene Möglichkeiten, stellen Sie eine Option genauer dar, wägen Sie Vor- und Nachteile ab und beantworten Sie anschließend Rückfragen Ihres Gesprächspartners sowie der Prüfenden.',
        promptTitle: 'Thema: Bewusst mit Geld umgehen in Zeiten hoher Preise',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, trotz steigender Preise bewusst mit Geld umzugehen.',
            cue: 'Haushaltsbuch · Preisvergleich · Gemeinschaftskauf · langfristiges Sparen',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Ablauf im Alltag, Zeitaufwand, Kosten und Praxistauglichkeit).',
            cue: 'Fokus: Haushaltsbuch mit klarem Wochenbudget',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen dieser gewählten Methode sachlich gegeneinander ab.',
            cue: 'Einerseits (volle Transparenz, sofortige Wirkung) … andererseits (Pflegeaufwand, senkt Fixkosten nicht automatisch)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Danke für deinen sehr klaren Vortrag! Wie schaffst du es denn, das Haushaltsbuch auch in stressigen Prüfungsphasen konsequent weiterzuführen, ohne schon nach zwei Wochen aufzugeben?',
            en: 'Thanks for your very clear talk! How do you manage to keep up your budget book during stressful exam weeks without giving up after two weeks?',
            ne: 'स्पष्ट प्रस्तुतिको लागि धन्यवाद! जाँचको तनाव भएको बेला पनि दुई हप्तामै नछाडी खर्च टिप्ने बानी कसरी निरन्तर राख्नुहुन्छ नि?',
          },
          {
            speaker: 'Prüferin (Frau Weber)',
            gender: 'female',
            de: 'Haben Sie nicht manchmal das Gefühl, dass ständiges Nachrechnen und Sparen die Lebensfreude und gemeinsame Treffen mit Freunden unnötig einschränkt?',
            en: 'Don’t you sometimes feel that constant tracking and saving unnecessarily restricts enjoyment of life and outings with friends?',
            ne: 'सधैँ हिसाब गरिरहँदा र बचत सोचिरहँदा जीवनको रमाइलो र साथीभाइसँगको भेटघाट अनावश्यक रूपमा खुम्चिएजस्तो लाग्दैन?',
          },
          {
            speaker: 'Prüfer (Herr Baumann)',
            gender: 'male',
            de: 'Wie stark prägen Ihrer Erfahrung nach die Gewohnheiten im Elternhaus den persönlichen Umgang mit steigenden Preisen im Erwachsenenalter?',
            en: 'In your experience, how strongly do family habits at home shape how a person handles rising prices in adulthood?',
            ne: 'तपाईंको अनुभवमा घरपरिवारको बानीले वयस्क भएपछि बढ्दो महँगी सम्हाल्ने तरिकामा कत्तिको प्रभाव पार्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Bewusst mit Geld umgehen in Zeiten hoher Preise“ beleuchten. Da Mieten, Energie und Lebensmittel in den letzten Jahren stark gestiegen sind, suchen viele Menschen nach praktikablen Wegen für den Alltag: Man kann konsequent ein Haushaltsbuch führen, vor jedem Einkauf systematisch Grundpreise und Verträge vergleichen, gemeinsam mit Nachbarn oder Mitbewohnern größere Mengen im Gemeinschaftskauf teilen oder direkt am Monatsanfang einen festen Betrag langfristig zur Seite legen.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema', 'clue'],
              ['ein Haushaltsbuch führen, vor jedem Einkauf systematisch Grundpreise und Verträge vergleichen, gemeinsam mit Nachbarn oder Mitbewohnern größere Mengen im Gemeinschaftskauf teilen oder direkt am Monatsanfang einen festen Betrag langfristig zur Seite legen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich das klassische oder digitale Haushaltsbuch mit einem festen Wochenbudget, weil es sich unabhängig vom Einkommen sofort umsetzen lässt. Dabei zieht man am ersten Tag des Monats alle festen Kosten wie Miete, Strom, Krankenversicherung und eine kleine Rücklage ab. Der verbleibende Betrag wird durch vier Wochen geteilt, und abends notiert man fünf Minuten lang jede Ausgabe für Lebensmittel, Freizeit oder kleine Snacks in wenigen übersichtlichen Kategorien – ob in einem Notizheft oder in einer kostenlosen App.',
            marks: [
              ['Genauer vorstellen möchte ich das klassische oder digitale Haushaltsbuch mit einem festen Wochenbudget', 'clue'],
              ['zieht man am ersten Tag des Monats alle festen Kosten wie Miete, Strom, Krankenversicherung und eine kleine Rücklage ab', 'answer'],
              ['abends notiert man fünf Minuten lang jede Ausgabe', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Methode. Ein riesiger Vorteil besteht darin, dass sie vollkommen kostenlos ist und schon nach vier Wochen genau sichtbar macht, wohin kleine Alltagsbeträge unbemerkt abfließen – etwa vergessene Abonnements oder spontane Zwischenmahlzeiten unterwegs. Auf der anderen Seite verlangt das Haushaltsbuch regelmäßige Disziplin, und natürlich löst das bloße Aufschreiben allein noch keine strukturell hohen Mietpreise. Zusammenfassend bildet ein schlichtes Haushaltsbuch aber das beste Fundament für alle weiteren Sparziele. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Methode', 'clue'],
              ['schon nach vier Wochen genau sichtbar macht, wohin kleine Alltagsbeträge unbemerkt abfließen', 'answer'],
              ['Auf der anderen Seite verlangt das Haushaltsbuch regelmäßige Disziplin', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Danke für deinen sehr klaren Vortrag! Wie schaffst du es denn, das Haushaltsbuch auch in stressigen Prüfungsphasen konsequent weiterzuführen, ohne schon nach zwei Wochen aufzugeben?',
            marks: [
              ['auch in stressigen Prüfungsphasen konsequent weiterzuführen', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr wichtige Frage, denn genau daran scheitern die meisten am Anfang! Ich mache es mir bewusst so einfach wie möglich: Statt jeden einzelnen Artikel vom Kassenbon abzutippen, nutze ich nur vier grobe Kategorien und trage alles einmal am Sonntagabend in zehn Minuten anhand der Banking-App nach. Sobald es kaum Mühe kostet, bleibt man auch im Prüfungsstress problemlos dabei.',
            marks: [
              ['Das ist eine sehr wichtige Frage', 'clue'],
              ['nutze ich nur vier grobe Kategorien und trage alles einmal am Sonntagabend in zehn Minuten anhand der Banking-App nach', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Weber)',
            gender: 'female',
            de: 'Haben Sie nicht manchmal das Gefühl, dass ständiges Nachrechnen und Sparen die Lebensfreude und gemeinsame Treffen mit Freunden unnötig einschränkt?',
            marks: [
              ['die Lebensfreude und gemeinsame Treffen mit Freunden unnötig einschränkt', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Diese Gefahr besteht tatsächlich, wenn man Sparen mit strengem Verzicht verwechselt. Für mich funktioniert genau das Gegenteil: Ich plane in meinem Budget ausdrücklich einen festen monatlichen Betrag nur für Kaffee mit Freunden, Kino oder kleine Ausflüge ein. Weil dieses Geld fest reserviert ist, kann ich solche Abende sogar noch entspannter und ganz ohne schlechtes Gewissen genießen.',
            marks: [
              ['wenn man Sparen mit strengem Verzicht verwechselt', 'clue'],
              ['plane in meinem Budget ausdrücklich einen festen monatlichen Betrag nur für Kaffee mit Freunden, Kino oder kleine Ausflüge ein', 'answer'],
              ['ganz ohne schlechtes Gewissen genießen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot only short bullet keywords during your 15-minute prep — reading full sentences lowers your Delivery score. Clearly announce every transition (“Genauer vorstellen möchte ich …”, “Kommen wir zu den Vor- und Nachteilen …”) and answer both partner and examiner questions with concrete 2–3 sentence examples.',
          ne: '१५ मिनेटको तयारीमा मुख्य शब्द मात्र टिप्नुहोस् — पूरै वाक्य हेरेर पढे अंक घट्छ। हरेक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी तथा परीक्षक दुवैको प्रश्नमा २–३ वाक्यको ठोस उदाहरणसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes outlining 4 short keyword lists for Teil 1 and keep 7 minutes free to prepare your Teil 2 debate arguments and compromise.',
            ne: 'भाग १ का ४ बुँदाको मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस र सम्झौता तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost steps', ne: '२. स्पष्ट संकेत शब्द बोल्नुहोस्' },
            en: 'Mark every card shift aloud so examiners can follow your presentation structure effortlessly from start to finish.',
            ne: 'प्रत्येक कार्डको मोड स्पष्ट संकेत शब्दले चिनाउनुहोस् ताकि परीक्षकले सुरुदेखि अन्त्यसम्म संरचना सजिलै पछ्याउन सकून्।',
          },
          {
            label: { en: '3. Answer warmly', ne: '३. प्रश्नोत्तर सहजै सम्हाल्नुहोस्' },
            en: 'Acknowledge each question (“Das ist eine sehr wichtige Frage …”) and back your stance with a realistic everyday habit instead of a vague one-liner.',
            ne: 'प्रत्येक प्रश्नलाई सहजै स्वीकार्दै (“Das ist eine sehr wichtige Frage …”) अस्पष्ट एक वाक्यको सट्टा दैनिक जीवनको ठोस बानीसहित जवाफ दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollten „Jetzt kaufen, später zahlen“-Angebote im Onlinehandel für Personen unter 21 Jahren strenger reguliert werden?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob strengere gesetzliche Regeln für junge Erwachsene unter 21 Jahren sinnvoll sind.',
            cue: 'Meiner Überzeugung nach … / Ich stehe einer Altersgrenze kritisch gegenüber …',
          },
          {
            head: '2. Schutz vor Überschuldung (Pro)',
            prompt: 'Schnelle Mahn- und Inkassogebühren · verlorener Überblick bei mehreren Shops · Schutz von Auszubildenden und Studierenden.',
            cue: 'Schuldenprävention & Kostentransparenz',
          },
          {
            head: '3. Mündigkeit & Alltagspraxis (Kontra)',
            prompt: 'Mit achtzehn rechtlich volljährig · bequemer Rechnungskauf bei Umtausch · Risiko teurer Ausweichkredite.',
            cue: 'Eigenverantwortung & Retouren-Komfort',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Bedenken Ihres Partners auf und einigen Sie sich in der letzten Minute auf eine praktikable Regelung.',
            cue: 'Könnten wir uns auf folgenden Mittelweg einigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Mit achtzehn Jahren darf man wählen, einen Mietvertrag unterschreiben und Vollzeit arbeiten. Warum sollten wir Zwanzigjährige beim Online-Kauf einer Winterjacke plötzlich wie Kinder behandeln?',
            en: 'At eighteen you can vote, sign a rental lease, and work full time. Why should we suddenly treat twenty-year-olds like children when buying a winter jacket online?',
            ne: '१८ वर्षमै भोट हाल्न, कोठा भाडाको सम्झौता गर्न र पूरा काम गर्न पाइन्छ। अनि २० वर्षको मान्छेलाई अनलाइन ज्याकेट किन्दा बच्चाजस्तो नियम किन लगाउने?',
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Außerdem ist der Kauf auf Rechnung gerade für Studierende super praktisch: Wenn man zwei Schuhgrößen zum Anprobieren bestellt, muss man nicht wochenlang auf die Rücküberweisung warten.',
            en: 'Besides, paying on invoice is super practical for students: if you order two shoe sizes to try on, you don’t have to wait weeks for a refund.',
            ne: 'अझ विद्यार्थीलाई बिल पछि तिर्ने सुविधा निकै काम लाग्छ: दुई साइजको जुत्ता अर्डर गरेर एउटा फिर्ता गर्दा पैसा फिर्ता आउला भनेर हप्तौँ पर्खिनुपर्दैन।',
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Und besteht nicht die Gefahr, dass junge Leute bei zu strengen Verboten einfach ihr Girokonto überziehen und noch viel höhere Dispozinsen an ihre Bank zahlen?',
            en: 'And isn’t there a risk that strict bans just push young people into bank overdrafts with even steeper interest rates?',
            ne: 'अनि धेरै कडा प्रतिबन्ध लगाउँदा युवाहरू झन् महँगो ब्याज लाग्ने बैंक ओभरड्राफ्टमा फस्ने खतरा हुँदैन र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt mit unserer Streitfrage starten. Ich spreche mich klar dafür aus, „Jetzt kaufen, später zahlen“-Angebote für junge Erwachsene unter einundzwanzig Jahren deutlich strenger zu regulieren. Schuldnerberatungen berichten seit Jahren, dass gerade Auszubildende und Erstsemester durch zahllose kleine Raten bei verschiedenen Shops rasch den Überblick verlieren und wegen hoher Mahn- und Inkassokosten schon sehr früh negative Bonitätseinträge riskieren.',
            marks: [
              ['Ich spreche mich klar dafür aus, „Jetzt kaufen, später zahlen“-Angebote für junge Erwachsene unter einundzwanzig Jahren deutlich strenger zu regulieren', 'answer'],
              ['rasch den Überblick verlieren und wegen hoher Mahn- und Inkassokosten schon sehr früh negative Bonitätseinträge riskieren', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Die Sorge vor frühen Schulden verstehe ich zwar gut, aber eine pauschale Hürde bis einundzwanzig sehe ich sehr kritisch. Mit achtzehn Jahren ist man in Deutschland rechtlich volljährig, darf wählen, einen Mietvertrag abschließen und eigenes Geld verdienen. Es wirkt bevormundend, junge Erwachsene ausgerechnet beim Online-Einkauf einzuschränken – zumal der Kauf auf Rechnung beim Umtausch von Kleidung für Studierende enorm praktisch ist.',
            marks: [
              ['Die Sorge vor frühen Schulden verstehe ich zwar gut, aber', 'clue'],
              ['Mit achtzehn Jahren ist man in Deutschland rechtlich volljährig', 'trap'],
              ['beim Umtausch von Kleidung für Studierende enorm praktisch ist', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du zwei berechtigte Punkte an – natürlich möchte ich niemandem die Mündigkeit absprechen, und beim klassischen Vierzehn-Tage-Rechnungskauf für Retouren sehe ich selbst einen echten Nutzen. Das Problem sind aber nicht normale Rücksendungen, sondern mehrteilige Ratenzahlungen, die beim Bezahlen oft noch auffälliger hervorgehoben werden als die direkte Bezahlung und kaum prüfen, ob jemand überhaupt ein regelmäßiges Einkommen hat.',
            marks: [
              ['Da sprichst du zwei berechtigte Punkte an', 'clue'],
              ['beim klassischen Vierzehn-Tage-Rechnungskauf für Retouren sehe ich selbst einen echten Nutzen', 'clue'],
              ['mehrteilige Ratenzahlungen, die beim Bezahlen oft noch auffälliger hervorgehoben werden als die direkte Bezahlung und kaum prüfen, ob jemand überhaupt ein regelmäßiges Einkommen hat', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Stimmt, aufdringliche Kaufknöpfe ohne echte Prüfung sind wirklich ein Problem. Trotzdem frage ich mich, ob strenge Verbote nicht nach hinten losgehen: Wer knapp bei Kasse ist und dringend einen Laptop fürs Studium braucht, rutscht dann womöglich in den noch teureren Dispokredit seiner Bank oder leiht sich privat Geld.',
            marks: [
              ['aufdringliche Kaufknöpfe ohne echte Prüfung sind wirklich ein Problem', 'clue'],
              ['rutscht dann womöglich in den noch teureren Dispokredit seiner Bank', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist ein sehr überzeugender Einwand – ein komplettes Verbot wäre tatsächlich zu starr. Wie wäre folgender Kompromiss: Für Personen zwischen achtzehn und einundzwanzig Jahren bleibt der normale Vierzehn-Tage-Rechnungskauf bei Retouren erlaubt, aber für echte Ratenzahlungen gilt eine klare monatliche Gesamtobergrenze von zweihundert Euro inklusive verpflichtender Bonitätsprüfung. Außerdem müssen Shops eine deutliche Kostenwarnung anzeigen und mindestens eine kostenlose digitale Erinnerung senden, bevor überhaupt Mahngebühren anfallen dürfen.',
            marks: [
              ['Das ist ein sehr überzeugender Einwand', 'clue'],
              ['Wie wäre folgender Kompromiss', 'clue'],
              ['bleibt der normale Vierzehn-Tage-Rechnungskauf bei Retouren erlaubt, aber für echte Ratenzahlungen gilt eine klare monatliche Gesamtobergrenze von zweihundert Euro inklusive verpflichtender Bonitätsprüfung', 'answer'],
              ['mindestens eine kostenlose digitale Erinnerung senden, bevor überhaupt Mahngebühren anfallen dürfen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Mit dieser ausgewogenen Lösung bin ich absolut einverstanden! So respektieren wir die Eigenverantwortung junger Volljähriger und behalten den praktischen Rechnungskauf, bauen aber wirksame Leitplanken gegen böse Schuldenfallen ein. Halten wir das genau so als unser gemeinsames Ergebnis fest.',
            marks: [
              ['Mit dieser ausgewogenen Lösung bin ich absolut einverstanden', 'clue'],
              ['Halten wir das genau so als unser gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Goethe B2 awards top Interaction marks when you directly pick up your partner’s latest argument (“Da sprichst du zwei berechtigte Punkte an …”, “Das ist ein sehr überzeugender Einwand …”) before refining your view and landing on a clear, workable compromise.',
          ne: 'साथीको भर्खरैको तर्क समातेर (“Da sprichst du zwei berechtigte Punkte an …”, “Das ist ein sehr überzeugender Einwand …”) जवाफ फर्काए र अन्त्यमा स्पष्ट व्यावहारिक सम्झौतामा पुगे B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both angles', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Write down 2 solid arguments for your side, 2 objections your partner is likely to raise, and 1 balanced middle-ground solution.',
            ne: 'आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ सन्तुलित बीचको समाधान तयारीमै टिप्नुहोस्।',
          },
          {
            label: { en: '2. React every turn', ne: '२. हरेक पालो जोडेर बोल्नुहोस्' },
            en: 'Keep turns to 30–40 seconds, directly mirror your partner’s last point first, then add your counterargument.',
            ne: 'एक पालो ३०–४० सेकेन्ड मात्र बोल्नुहोस्: पहिला साथीको कुरा बुझेको जनाउनुहोस् अनि आफ्नो तर्क राख्नुहोस्।',
          },
          {
            label: { en: '3. Seal the compromise', ne: '३. साझा सम्झौतामा टुंग्याउनुहोस्' },
            en: 'Around minute 4, open the landing with “Wie wäre folgender Kompromiss …” so both speakers close decisively together.',
            ne: 'चौथो मिनेटतिर “Wie wäre folgender Kompromiss …” भनेर स्पष्ट साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_20
