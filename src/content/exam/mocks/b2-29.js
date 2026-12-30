// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 29
// Theme: Innovation, Handwerk & Start-ups (Nachwuchsmangel im Handwerk, Social Entrepreneurship, 3D-Druck im Bauwesen, Fehlerkultur / Scheitern als Chance, Gründungszentrum-Ordnung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_29 = {
  id: 'b2-29',
  level: 'b2',
  title: 'Übungssatz 29 · Innovation, Handwerk & Start-ups',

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
            prompt: 'Die offene Holzwerkstatt im Gewerbehof kann man auch ohne Sicherheitseinweisung nutzen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wann findet der nächste kostenlose Einführungskurs für neue Mitglieder statt?',
            options: [
              { key: 'a', label: 'a', text: 'Am kommenden Dienstagvormittag.' },
              { key: 'b', label: 'b', text: 'Am Donnerstagabend um achtzehn Uhr.' },
              { key: 'c', label: 'c', text: 'Am ersten Sonntag des nächsten Monats.' },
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
                speaker: 'Tobias',
                gender: 'male',
                de: 'Hast du gehört, Svenja? Unsere Schreinerei führt ab Oktober tatsächlich die Vier-Tage-Woche ein. Der Chef hofft, dass sich dadurch endlich wieder mehr junge Leute für eine Ausbildung bei uns bewerben.',
                marks: [
                  ['führt ab Oktober tatsächlich die Vier-Tage-Woche ein', 'clue'],
                ],
              },
              {
                speaker: 'Svenja',
                gender: 'female',
                de: 'Ja, das habe ich gestern im Pausenraum erfahren. Ein langes Wochenende klingt auf den ersten Blick natürlich verlockend, gerade für die Familie. Allerdings bin ich skeptisch, ob das Modell bei uns wirklich funktioniert. Wenn wir dieselben Aufträge an vier Tagen schaffen müssen, stehen wir von Montag bis Donnerstag fast zehn Stunden an den Maschinen – nach acht Stunden steigt in der Werkstatt einfach die Unfallgefahr.',
                marks: [
                  ['Ein langes Wochenende klingt auf den ersten Blick natürlich verlockend', 'trap'],
                  ['Allerdings bin ich skeptisch, ob das Modell bei uns wirklich funktioniert', 'answer'],
                  ['nach acht Stunden steigt in der Werkstatt einfach die Unfallgefahr', 'clue'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Da hast du einen wichtigen Punkt. Was mich bei unserer Ausbildung viel mehr wundert: Viele Bewerber denken noch immer, das Gehalt im ersten Lehrjahr sei viel zu niedrig oder wir würden alles per Hand sägen. Dabei verdienen unsere Azubis längst überdurchschnittlich, und wir programmieren täglich moderne Fräsmaschinen. Der eigentliche Engpass liegt bei uns darin, dass wir im Betrieb kaum noch freie Zeit haben, neue Auszubildende in den ersten Monaten ordentlich anzuleiten.',
                marks: [
                  ['das Gehalt im ersten Lehrjahr sei viel zu niedrig', 'trap'],
                  ['programmieren täglich moderne Fräsmaschinen', 'trap'],
                  ['kaum noch freie Zeit haben, neue Auszubildende in den ersten Monaten ordentlich anzuleiten', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Svenja hält die Einführung der Vier-Tage-Woche in der Schreinerei für uneingeschränkt sinnvoll.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Lob-dann-Skepsis-Falle',
                  en: 'Initial-appeal then pivot trap',
                  ne: 'सुरुमा राम्रो भनेर पछि शंका गर्ने जाल',
                },
                evidence: 'Allerdings bin ich skeptisch, ob das Modell bei uns wirklich funktioniert.',
                explain: {
                  en: 'Svenja only admits a long weekend sounds tempting at first glance. Right after “Allerdings”, she voices clear doubts because ten-hour shifts raise workshop accident risks.',
                  ne: 'Svenja ले लामो बिदा सुन्दा मात्र आकर्षक लाग्छ भन्छिन्। “Allerdings” पछि १० घण्टा मेसिनमा काम गर्दा दुर्घटनाको जोखिम बढ्छ भन्दै उनी शंका व्यक्त गर्छिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Worin sieht Tobias das Hauptproblem bei der Ausbildung im eigenen Betrieb?',
                options: [
                  { key: 'a', label: 'a', text: 'In der zu niedrigen Vergütung im ersten Ausbildungsjahr.' },
                  { key: 'b', label: 'b', text: 'In der fehlenden Zeit für eine gründliche Betreuung der Neuen.' },
                  { key: 'c', label: 'c', text: 'In den veralteten Maschinen und fehlender digitaler Technik.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Widerlegte-Vorurteile-Falle',
                  en: 'Debunked-stereotypes trap',
                  ne: 'गलत धारणा खण्डनको जाल',
                },
                evidence: 'Der eigentliche Engpass liegt bei uns darin, dass wir im Betrieb kaum noch freie Zeit haben, neue Auszubildende in den ersten Monaten ordentlich anzuleiten.',
                explain: {
                  en: 'Tobias refutes low pay and outdated tools (pay is above average and they program modern milling machines). The real bottleneck is lack of time to mentor new apprentices properly.',
                  ne: 'Tobias ले कम तलब र पुराना मेसिन दुवै कुरा गलत भएको बताउँछन्। मुख्य समस्या त नयाँ प्रशिक्षार्थीलाई सुरुका महिनामा राम्रोसँग सिकाउने समय नपुग्नु हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Guten Tag, ich plane mit einer Kollegin eine kleine Reparatur-Werkstatt für gebrauchte Haushaltsgeräte und habe vom städtischen Innovationsgutschein gelesen. Muss man dafür bereits ein eingetragenes Unternehmen besitzen?',
                marks: [
                  ['städtischen Innovationsgutschein', 'clue'],
                  ['bereits ein eingetragenes Unternehmen besitzen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Özkan',
                gender: 'female',
                de: 'Nein, genau das verwechseln viele Interessierte. Den Gutschein für eine erste technische Machbarkeitsstudie können Teams ausdrücklich schon vor der offiziellen Gewerbeanmeldung beantragen, solange mindestens eine Person ihren Hauptwohnsitz in der Stadt hat. Erst wenn Sie später den größeren Investitionszuschuss für eigene Werkzeuge abrufen möchten, muss die Firma offiziell gegründet sein.',
                marks: [
                  ['können Teams ausdrücklich schon vor der offiziellen Gewerbeanmeldung beantragen', 'answer'],
                  ['Erst wenn Sie später den größeren Investitionszuschuss für eigene Werkzeuge abrufen möchten, muss die Firma offiziell gegründet sein', 'clue'],
                ],
              },
              {
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Das hilft uns enorm weiter! Sollten wir für den ersten Beratungstermin am Freitag schon einen fertigen Bankkredit-Antrag oder eine komplett ausformulierte Satzung mitbringen?',
                marks: [
                  ['einen fertigen Bankkredit-Antrag', 'trap'],
                  ['eine komplett ausformulierte Satzung', 'trap'],
                ],
              },
              {
                speaker: 'Frau Özkan',
                gender: 'female',
                de: 'Bitte machen Sie sich damit noch keinen Stress – weder Bankunterlagen noch juristische Verträge sind beim Erstgespräch nötig. Am meisten nützt uns eine zweiseitige Skizze, in der Sie kurz darlegen, welches konkrete Kundenproblem Sie lösen und wie sich Ihre Werkstatt nach der Förderphase selbst tragen soll.',
                marks: [
                  ['weder Bankunterlagen noch juristische Verträge sind beim Erstgespräch nötig', 'trap'],
                  ['eine zweiseitige Skizze, in der Sie kurz darlegen, welches konkrete Kundenproblem Sie lösen und wie sich Ihre Werkstatt nach der Förderphase selbst tragen soll', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Der städtische Innovationsgutschein für eine erste Studie lässt sich auch vor der offiziellen Firmengründung beantragen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Stufen-Unterscheidung',
                  en: 'Two-stage rule check',
                  ne: 'दुई चरणको नियम छुट्याउने',
                },
                evidence: 'Den Gutschein für eine erste technische Machbarkeitsstudie können Teams ausdrücklich schon vor der offiziellen Gewerbeanmeldung beantragen',
                explain: {
                  en: 'Frau Özkan confirms the initial feasibility-study voucher is explicitly open before formal business registration (only the later equipment grant requires a registered firm).',
                  ne: 'Frau Özkan ले प्रारम्भिक अध्ययनको भौचर कम्पनी दर्ता गर्नुअघि नै आवेदन दिन मिल्छ भन्छिन् (औपचारिक दर्ता त पछि औजार अनुदान लिँदा मात्र चाहिन्छ)।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was soll Herr Brandt zum ersten Beratungsgespräch am Freitag mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen bereits ausgefüllten Antrag auf einen Bankkredit.' },
                  { key: 'b', label: 'b', text: 'Die juristisch geprüfte Satzung der künftigen Firma.' },
                  { key: 'c', label: 'c', text: 'Eine kurze Darstellung der Geschäftsidee und ihrer Finanzierung.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weder-noch-Ausschlussfalle',
                  en: 'Neither-nor elimination trap',
                  ne: '“weder … noch” अस्वीकार जाल',
                },
                evidence: 'Am meisten nützt uns eine zweiseitige Skizze, in der Sie kurz darlegen, welches konkrete Kundenproblem Sie lösen und wie sich Ihre Werkstatt nach der Förderphase selbst tragen soll.',
                explain: {
                  en: 'She rules out both bank forms and legal articles (“weder … noch”), asking instead for a two-page outline of the customer problem and long-term self-funding plan.',
                  ne: 'उनले बैंक कागजात र कानुनी विधान दुवै चाहिँदैन भन्दै ग्राहकको कुन समस्या समाधान गर्ने र पछि कसरी आत्मनिर्भर बन्ने भन्ने दुई पानाको खाका मात्र मागेकी छन्।',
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
                de: 'In Augsburg sorgt derzeit eine ungewöhnliche Baustelle für Aufsehen: Dort entsteht ein neuer Nachbarschaftstreff mithilfe eines riesigen Beton-Druckers. Unser Reporter Janik Vogt hat sich das Projekt angesehen.',
                marks: [
                  ['mithilfe eines riesigen Beton-Druckers', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Wer hier ankommt, erwartet vielleicht eine menschenleere Baustelle voller autonomer Roboter. Tatsächlich arbeiten aber jeden Tag vier Fachkräfte aus dem Mauer- und Elektrobau eng mit dem Druckarm zusammen: Sie mischen den Spezialmörtel an, verlegen Leitungen direkt in die hohlen Wandkammern und setzen Fenster sowie das Holzdach weiterhin klassisch von Hand ein.',
                marks: [
                  ['erwartet vielleicht eine menschenleere Baustelle voller autonomer Roboter', 'trap'],
                  ['arbeiten aber jeden Tag vier Fachkräfte aus dem Mauer- und Elektrobau eng mit dem Druckarm zusammen', 'answer'],
                  ['setzen Fenster sowie das Holzdach weiterhin klassisch von Hand ein', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Besonders positiv bewertet das städtische Bauamt jedoch nicht etwa rekordverdächtige Einsparungen bei den Gesamtkosten – die liegen wegen der neuen Maschine noch auf normalem Niveau. Entscheidend ist vielmehr, dass beim schichtweisen Drucken fast kein Verschnitt anfällt und deutlich weniger frisches Material verbraucht wird als bei herkömmlichen Schalungen.',
                marks: [
                  ['nicht etwa rekordverdächtige Einsparungen bei den Gesamtkosten', 'trap'],
                  ['dass beim schichtweisen Drucken fast kein Verschnitt anfällt und deutlich weniger frisches Material verbraucht wird', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Der neue Nachbarschaftstreff in Augsburg wird vollständig ohne menschliche Baukräfte errichtet.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Erwartung-vs.-Realität-Falle',
                  en: 'Expectation-vs.-reality trap',
                  ne: 'अनुमान र वास्तविकता बीचको जाल',
                },
                evidence: 'Tatsächlich arbeiten aber jeden Tag vier Fachkräfte aus dem Mauer- und Elektrobau eng mit dem Druckarm zusammen',
                explain: {
                  en: 'An empty robotic site is only what visitors might expect; in reality four skilled construction and electrical workers work daily alongside the printer and install windows and the roof by hand.',
                  ne: 'रोबोटले मात्र बनाउँछ भन्ने त बाहिरको अनुमान मात्र हो; वास्तवमा चार जना दक्ष मिस्त्री र इलेक्ट्रिसियन दिनहुँ सँगै काम गर्छन् र झ्याल-छानो हातैले राख्छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was hebt das städtische Bauamt an dem 3D-Druck-Projekt besonders hervor?',
                options: [
                  { key: 'a', label: 'a', text: 'Den geringen Abfall und sparsamen Einsatz von Baustoffen.' },
                  { key: 'b', label: 'b', text: 'Die drastisch niedrigeren Gesamtkosten im Vergleich zum Normalbau.' },
                  { key: 'c', label: 'c', text: 'Den vollständigen Verzicht auf traditionelle Holzdächer.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinter-Vorteil-Falle',
                  en: 'Negated-benefit trap',
                  ne: 'नकारिएको फाइदाको जाल',
                },
                evidence: 'dass beim schichtweisen Drucken fast kein Verschnitt anfällt und deutlich weniger frisches Material verbraucht wird als bei herkömmlichen Schalungen.',
                explain: {
                  en: 'Total costs are still normal (killing b) and a wooden roof is still built (killing c). The city highlights minimal waste and lower raw material usage.',
                  ne: 'कुल खर्च सामान्य नै छ र काठको छानो पहिलेजस्तै बनाइन्छ। निर्माण कार्यालयले प्रशंसा गरेको मुख्य कुरा चाहिँ फोहोर कम निस्कनु र सामग्री बचत हुनु हो।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Daniel',
                gender: 'male',
                de: 'Sag mal, Lakshmi, du warst doch gestern Abend bei diesem Fehlerkultur-Abend im Gründungszentrum, wo Gründerinnen offen über gescheiterte Projekte berichten. War das nicht furchtbar deprimierend?',
                marks: [
                  ['gestern Abend bei diesem Fehlerkultur-Abend im Gründungszentrum', 'clue'],
                  ['War das nicht furchtbar deprimierend', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Überhaupt nicht, Daniel! Im Gegenteil, ich bin mit richtig viel Mut nach Hause gegangen. Statt glatter Erfolgsgeschichten haben drei Teams völlig ehrlich erzählt, warum ihre erste Geschäftsidee nicht funktioniert hat – und im Publikum durfte man alle unangenehmen Fragen zu Verträgen und Geld stellen.',
                marks: [
                  ['Im Gegenteil, ich bin mit richtig viel Mut nach Hause gegangen', 'answer'],
                  ['warum ihre erste Geschäftsidee nicht funktioniert hat', 'clue'],
                ],
              },
              {
                speaker: 'Daniel',
                gender: 'male',
                de: 'Klingt echt lehrreich. Und was genau hat denn bei dem bekanntesten Team dort zum Aus geführt? Wahrscheinlich fehlte ihnen einfach das Geld von Investoren, oder die Technik lief nicht stabil?',
                marks: [
                  ['fehlte ihnen einfach das Geld von Investoren', 'trap'],
                  ['die Technik lief nicht stabil', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Das dachten zunächst alle! Ihre Software lief jedoch tadellos, und anfangs hatten sie sogar genügend Startkapital eingesammelt. Gescheitert sind sie schlicht daran, dass sie anderthalb Jahre lang im stillen Kämmerlein entwickelt haben, ohne ein einziges Mal echte Bäckereien zu fragen, ob die überhaupt ein digitales Bestellsystem brauchen.',
                marks: [
                  ['Ihre Software lief jedoch tadellos', 'trap'],
                  ['sogar genügend Startkapital eingesammelt', 'trap'],
                  ['anderthalb Jahre lang im stillen Kämmerlein entwickelt haben, ohne ein einziges Mal echte Bäckereien zu fragen, ob die überhaupt ein digitales Bestellsystem brauchen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Lakshmi empfand die Veranstaltung über gescheiterte Gründungsprojekte als ermutigend.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Kontrast-Bestätigung („Im Gegenteil“)',
                  en: 'Contrast-reversal check',
                  ne: '“Im Gegenteil” विपरीत पुष्टि जाँच',
                },
                evidence: 'Im Gegenteil, ich bin mit richtig viel Mut nach Hause gegangen.',
                explain: {
                  en: 'Daniel guesses the event was depressing, but Lakshmi counters immediately with “Überhaupt nicht … Im Gegenteil” and says she went home feeling encouraged.',
                  ne: 'Daniel ले निराशाजनक थियो होला भन्छन्, तर लक्ष्मीले “Im Gegenteil” भन्दै आफू निकै हौसला लिएर घर फर्केको बताउँछिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum scheiterte das bekannteste Gründerteam des Abends letztlich?',
                options: [
                  { key: 'a', label: 'a', text: 'Es fand von Anfang an nicht genug Kapital für die Entwicklung.' },
                  { key: 'b', label: 'b', text: 'Seine Software hatte schwere technische Fehler im Alltag.' },
                  { key: 'c', label: 'c', text: 'Es entwickelte ein Produkt, ohne zuvor den Bedarf der Kunden zu prüfen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Falsche-Vermutungen-Falle',
                  en: 'Wrong-guesses trap',
                  ne: 'गलत अनुमानको जाल',
                },
                evidence: 'Gescheitert sind sie schlicht daran, dass sie anderthalb Jahre lang im stillen Kämmerlein entwickelt haben, ohne ein einziges Mal echte Bäckereien zu fragen, ob die überhaupt ein digitales Bestellsystem brauchen.',
                explain: {
                  en: 'Lakshmi clears both funding (they had enough seed money) and software quality (it ran smoothly). They failed because they spent 18 months building without checking whether bakeries actually wanted it.',
                  ne: 'उनीहरूसँग सुरुवाती पैसा पनि थियो र सफ्टवेयर पनि राम्रै चल्यो। तर डेढ वर्षसम्म वास्तविक बेकरीलाई यो सिस्टम चाहिन्छ कि चाहिँदैन भनेर एकपटक पनि नसोधी बनाउँदा असफल भए।',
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
                de: 'Zum Schluss ein Tipp für alle, die sich beruflich neu orientieren möchten: Am kommenden Wochenende öffnet die Handwerkskammer ihre dreitägige Praxis-Werkstatt. Projektleiterin Katja Merten verrät, an wen sich das Angebot richtet.',
                marks: [
                  ['dreitägige Praxis-Werkstatt', 'clue'],
                ],
              },
              {
                speaker: 'Frau Merten',
                gender: 'female',
                de: 'Viele denken bei solchen Infotagen sofort, sie seien ausschließlich für fünfzehnjährige Schülerinnen und Schüler gedacht. Genau das haben wir dieses Jahr bewusst geändert: Neben Jugendlichen begrüßen wir diesmal ausdrücklich auch Studienabbrecher und Berufstätige aus Büroberufen, die einmal praktisch prüfen möchten, ob ein Wechsel ins Handwerk zu ihnen passt.',
                marks: [
                  ['ausschließlich für fünfzehnjährige Schülerinnen und Schüler gedacht', 'trap'],
                  ['begrüßen wir diesmal ausdrücklich auch Studienabbrecher und Berufstätige aus Büroberufen', 'answer'],
                ],
              },
              {
                speaker: 'Frau Merten',
                gender: 'female',
                de: 'Statt trockener Vorträge im Seminarraum oder langer Werbefilme stehen die Teilnehmenden direkt an den Werkbänken. Unter Anleitung junger Meisterinnen bauen sie an einem Nachmittag eine kleine Solarlampe zusammen oder testen, wie man eine Wärmepumpe einstellt – so merkt man viel ehrlicher, ob einem handwerkliche Arbeit wirklich Freude macht.',
                marks: [
                  ['Statt trockener Vorträge im Seminarraum oder langer Werbefilme', 'trap'],
                  ['bauen sie an einem Nachmittag eine kleine Solarlampe zusammen oder testen, wie man eine Wärmepumpe einstellt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Die Praxis-Werkstatt der Handwerkskammer richtet sich in diesem Jahr ausschließlich an Jugendliche im Schulalter.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ausschließlichkeits-Falle',
                  en: 'Exclusivity-word trap',
                  ne: '“मात्र” (ausschließlich) शब्दको जाल',
                },
                evidence: 'Neben Jugendlichen begrüßen wir diesmal ausdrücklich auch Studienabbrecher und Berufstätige aus Büroberufen',
                explain: {
                  en: 'Frau Merten specifically corrects the idea that it is only for 15-year-old pupils: this year it explicitly welcomes university dropouts and office workers considering a career switch.',
                  ne: 'पन्ध्र वर्षका स्कुले विद्यार्थीका लागि मात्र हो भन्ने धारणा उनले सच्याएकी छन्: यसपालि कलेज छाडेका र अफिसमा काम गर्ने वयस्कलाई पनि खुला गरिएको छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Wie lernen die Besucherinnen und Besucher die Handwerksberufe bei der Veranstaltung kennen?',
                options: [
                  { key: 'a', label: 'a', text: 'Vor allem durch ausführliche Fachvorträge im Seminarraum.' },
                  { key: 'b', label: 'b', text: 'Durch eigene praktische Aufgaben an Werkbänken mit Meisterinnen.' },
                  { key: 'c', label: 'c', text: 'Durch kurze Imagefilme über verschiedene regionale Betriebe.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Statt-Kontrast-Falle',
                  en: '“Instead of” contrast trap',
                  ne: '“Statt” विपरीत शब्दको जाल',
                },
                evidence: 'stehen die Teilnehmenden direkt an den Werkbänken. Unter Anleitung junger Meisterinnen bauen sie an einem Nachmittag eine kleine Solarlampe zusammen oder testen, wie man eine Wärmepumpe einstellt',
                explain: {
                  en: 'She rejects dry talks and promo videos (“Statt …”); participants work directly at workbenches with young master craftswomen to build a solar lamp or adjust a heat pump.',
                  ne: 'लामा भाषण र प्रचार भिडियोको सट्टा (“Statt”) सहभागीहरूले युवा मास्टरसँग वर्कबेन्चमा आफैँ सोलार बत्ती बनाउने वा हिट-पम्प जाँच्ने प्रयोगात्मक काम गर्छन्।',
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
          'Sie hören im Radio ein Interview mit der Sozialunternehmerin Miriam Feldmann über ihr Unternehmen „WerkWandel“, das industrielle Restmaterialien zu Möbeln verarbeitet und Quereinsteiger ausbildet. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Vor wie vielen Jahren hat Miriam Feldmann ihr Sozialunternehmen „WerkWandel“ gegründet?',
          options: [
            { key: 'a', label: 'a', text: 'Vor zwei Jahren.' },
            { key: 'b', label: 'b', text: 'Vor vier Jahren.' },
            { key: 'c', label: 'c', text: 'Vor acht Jahren.' },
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
                de: 'Willkommen bei „Wirtschaft im Gespräch“. Zu Gast ist heute Miriam Feldmann, die vor genau vier Jahren das Sozialunternehmen „WerkWandel“ gegründet hat. Frau Feldmann, Sie verarbeiten Holz- und Stoffreste aus Fabriken zu hochwertigen Büromöbeln. Wie sind Sie ursprünglich auf diese ungewöhnliche Idee gekommen – durch ein Umweltstudium?',
                marks: [
                  ['vor genau vier Jahren', 'clue'],
                  ['durch ein Umweltstudium', 'trap'],
                ],
              },
              {
                speaker: 'Miriam Feldmann',
                gender: 'female',
                de: 'Nein, ich komme gar nicht aus der Wissenschaft, und auch eine familiäre Schreinerei gab es bei uns nicht. Ich habe früher als Einkäuferin in einem großen Möbelkonzern gearbeitet und sah Woche für Woche, wie tonnenweise makellose Eichenbretter und robuste Bezugsstoffe im Container landeten, bloß weil sie zwei Zentimeter zu kurz für die Serienmaschine waren. Diese Verschwendung hat mir keine Ruhe mehr gelassen.',
                marks: [
                  ['komme gar nicht aus der Wissenschaft', 'trap'],
                  ['familiäre Schreinerei gab es bei uns nicht', 'trap'],
                  ['sah Woche für Woche, wie tonnenweise makellose Eichenbretter und robuste Bezugsstoffe im Container landeten', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Sie nennen sich bewusst Sozialunternehmen und nicht Wohltätigkeitsverein. Was bedeutet das konkret für Ihren Geschäftsalltag?',
                marks: [
                  ['Sozialunternehmen und nicht Wohltätigkeitsverein', 'clue'],
                ],
              },
              {
                speaker: 'Miriam Feldmann',
                gender: 'female',
                de: 'Für uns heißt das: Wir leben nicht von Spenden, sondern müssen am ganz normalen Markt mit Design und Qualität überzeugen. Der Unterschied zu klassischen Firmen liegt in der Verwendung der Gewinne: Mindestens siebzig Prozent unseres Überschusses bleiben verbindlich im Betrieb, um bezahlte Qualifizierungsplätze für Langzeitarbeitslose und Geflüchtete im Holzhandwerk zu finanzieren.',
                marks: [
                  ['Wir leben nicht von Spenden', 'trap'],
                  ['Mindestens siebzig Prozent unseres Überschusses bleiben verbindlich im Betrieb, um bezahlte Qualifizierungsplätze für Langzeitarbeitslose und Geflüchtete im Holzhandwerk zu finanzieren', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Die Startphase war sicher kein Spaziergang. Woran wäre „WerkWandel“ im ersten Jahr beinahe gescheitert – an fehlenden Kunden?',
                marks: [
                  ['an fehlenden Kunden', 'trap'],
                ],
              },
              {
                speaker: 'Miriam Feldmann',
                gender: 'female',
                de: 'Bestellungen hatten wir überraschend schnell, und auch die Fabriken überließen uns ihre Reststoffe gern. Unsere größte Krise entstand bei der Finanzierung: Klassische Geschäftsbanken hielten unser soziales Konzept für zu riskant, während klassische Risikokapitalgeber eine Verdreifachung des Umsatzes in zwei Jahren forderten, was unsere Ausbildungsqualität zerstört hätte. Gerettet hat uns erst eine Genossenschaftsbank gemeinsam mit einer kleinen Bürgerbeteiligung.',
                marks: [
                  ['Bestellungen hatten wir überraschend schnell', 'trap'],
                  ['Klassische Geschäftsbanken hielten unser soziales Konzept für zu riskant, während klassische Risikokapitalgeber eine Verdreifachung des Umsatzes in zwei Jahren forderten', 'answer'],
                  ['Gerettet hat uns erst eine Genossenschaftsbank', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'In Ihrer Werkstatt arbeiten gelernte Tischlermeister Seite an Seite mit Quereinsteigern ohne Abschluss. Wie vermeiden Sie da Konflikte über Tempo und Genauigkeit?',
                marks: [
                  ['Konflikte über Tempo und Genauigkeit', 'clue'],
                ],
              },
              {
                speaker: 'Miriam Feldmann',
                gender: 'female',
                de: 'Am Anfang haben wir tatsächlich den Fehler gemacht, allen denselben engen Zeitplan vorzugeben. Inzwischen teilen wir jeden Auftrag in feste Zweierteams auf, die einen klaren Qualitätsstandard einhalten, aber für die ersten sechs Monate bewusst mehr Einarbeitungszeit kalkulieren. Dadurch sinkt der Druck für die Neuen, und die erfahrenen Handwerker fühlen sich nicht als Kontrolleure, sondern als echte Mentoren.',
                marks: [
                  ['Am Anfang haben wir tatsächlich den Fehler gemacht, allen denselben engen Zeitplan vorzugeben', 'trap'],
                  ['teilen wir jeden Auftrag in feste Zweierteams auf, die einen klaren Qualitätsstandard einhalten, aber für die ersten sechs Monate bewusst mehr Einarbeitungszeit kalkulieren', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Sie verkaufen vor allem an mittelständische Büros und öffentliche Verwaltungen. Warum kaufen diese Kunden bei Ihnen – rein aus gutem Gewissen?',
                marks: [
                  ['rein aus gutem Gewissen', 'trap'],
                ],
              },
              {
                speaker: 'Miriam Feldmann',
                gender: 'female',
                de: 'Auf Mitleid allein lässt sich kein stabiles Geschäft aufbauen – das sage ich jedem jungen Gründerteam. Natürlich freut sich eine Stadtverwaltung über die ökologische Geschichte hinter einem Konferenztisch. Aber den Zuschlag bekommen wir nur, weil unsere Möbel genauso belastbar sind wie Industrieware und wir zusätzlich eine zehnjährige Reparaturgarantie vor Ort anbieten.',
                marks: [
                  ['Auf Mitleid allein lässt sich kein stabiles Geschäft aufbauen', 'trap'],
                  ['weil unsere Möbel genauso belastbar sind wie Industrieware und wir zusätzlich eine zehnjährige Reparaturgarantie vor Ort anbieten', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Abschluss: Was wünschen Sie sich von der Politik, damit in Deutschland künftig mehr solcher sozialen Handwerksbetriebe entstehen?',
                marks: [
                  ['Was wünschen Sie sich von der Politik', 'clue'],
                ],
              },
              {
                speaker: 'Miriam Feldmann',
                gender: 'female',
                de: 'Immer neue Einmal-Preise und schöne Sonntagsreden bringen uns leider kaum weiter, und dauerhafte Subventionen will ich gar nicht. Viel wirksamer wäre es, wenn Städte und Bundesländer bei öffentlichen Ausschreibungen nicht stur den allerbilligsten Anbieter nehmen müssten, sondern soziale Ausbildung und reparierbare Materialien verbindlich mitbewerten würden.',
                marks: [
                  ['Immer neue Einmal-Preise und schöne Sonntagsreden bringen uns leider kaum weiter', 'trap'],
                  ['dauerhafte Subventionen will ich gar nicht', 'trap'],
                  ['wenn Städte und Bundesländer bei öffentlichen Ausschreibungen nicht stur den allerbilligsten Anbieter nehmen müssten, sondern soziale Ausbildung und reparierbare Materialien verbindlich mitbewerten würden', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wie entstand bei Miriam Feldmann ursprünglich die Idee für „WerkWandel“?',
                options: [
                  { key: 'a', label: 'a', text: 'Während eines Forschungsprojekts in ihrem Umweltstudium.' },
                  { key: 'b', label: 'b', text: 'Bei der Übernahme der kleinen Schreinerei ihrer Eltern.' },
                  { key: 'c', label: 'c', text: 'Durch die Beobachtung massiver Materialverschwendung in ihrem früheren Beruf.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinte-Herkunft-Falle',
                  en: 'Negated-background trap',
                  ne: 'नकारिएको पृष्ठभूमिको जाल',
                },
                evidence: 'Ich habe früher als Einkäuferin in einem großen Möbelkonzern gearbeitet und sah Woche für Woche, wie tonnenweise makellose Eichenbretter und robuste Bezugsstoffe im Container landeten',
                explain: {
                  en: 'She rules out both academia and a family workshop. Working as a furniture-chain buyer, she saw tons of flawless oak boards and fabric thrown away every week.',
                  ne: 'उनी न त पढाइबाट न त पुर्ख्यौली कार्यशालाबाट आएकी हुन्। पहिले ठूलो फर्निचर कम्पनीमा काम गर्दा हरेक हप्ता राम्रा काठ र कपडा खेर फालिएको देखेर यो आइडिया आएको हो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was unterscheidet „WerkWandel“ laut Miriam Feldmann von einem normalen Betrieb?',
                options: [
                  { key: 'a', label: 'a', text: 'Der Großteil des Gewinns fließt fest in bezahlte Ausbildungsplätze.' },
                  { key: 'b', label: 'b', text: 'Die Werkstatt finanziert ihre laufenden Kosten überwiegend über Spenden.' },
                  { key: 'c', label: 'c', text: 'Die gefertigten Möbel werden unter dem regulären Marktpreis verschenkt.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Spenden-Verwechslungsfalle',
                  en: 'Charity-confusion trap',
                  ne: 'चन्दा संस्थासँग झुक्किने जाल',
                },
                evidence: 'Mindestens siebzig Prozent unseres Überschusses bleiben verbindlich im Betrieb, um bezahlte Qualifizierungsplätze für Langzeitarbeitslose und Geflüchtete im Holzhandwerk zu finanzieren.',
                explain: {
                  en: 'They do not rely on donations (“nicht von Spenden”) and compete on the regular market. At least 70% of profits stay committed to funding paid craft-training places.',
                  ne: 'उनीहरू चन्दामा होइन सामान्य बजारमै टिक्छन्; फरक यत्ति हो कि नाफाको कम्तीमा ७०% रकम बेरोजगार र शरणार्थीलाई तलबसहित तालिम दिन खर्च हुन्छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welches Hindernis bedrohte das Unternehmen im ersten Jahr am stärksten?',
                options: [
                  { key: 'a', label: 'a', text: 'Zu wenige Bestellungen und fehlende Lieferanten für Reststoffe.' },
                  { key: 'b', label: 'b', text: 'Schwierigkeiten, passende Kapitalgeber ohne überzogenen Wachstumsdruck zu finden.' },
                  { key: 'c', label: 'c', text: 'Ein heftiger Konflikt mit der örtlichen Genossenschaftsbank.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Retter-als-Problem-Falle',
                  en: 'Rescuer-flipped-to-problem trap',
                  ne: 'उद्धारकर्तालाई समस्या बनाउने जाल',
                },
                evidence: 'Unsere größte Krise entstand bei der Finanzierung: Klassische Geschäftsbanken hielten unser soziales Konzept für zu riskant, während klassische Risikokapitalgeber eine Verdreifachung des Umsatzes in zwei Jahren forderten',
                explain: {
                  en: 'Orders and material suppliers came quickly, and the cooperative bank actually rescued them. The real crisis was financing between risk-averse banks and growth-obsessed VCs.',
                  ne: 'ग्राहक र सामग्री छिट्टै मिले, अनि सहकारी बैंकले त बचाएको हो। मुख्य संकट चाहिँ सामान्य बैंकले जोखिम देख्ने र लगानीकर्ताले अस्वाभाविक नाफा वृद्धि माग्ने वित्तीय समस्या थियो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie organisiert das Unternehmen heute die Zusammenarbeit zwischen Meistern und Quereinsteigern?',
                options: [
                  { key: 'a', label: 'a', text: 'Alle Mitarbeitenden erhalten von Beginn an denselben strengen Zeitplan.' },
                  { key: 'b', label: 'b', text: 'Quereinsteiger fertigen in einem getrennten Raum einfachere Produkte.' },
                  { key: 'c', label: 'c', text: 'Feste Zweierteams erhalten im ersten halben Jahr gezielt mehr Einarbeitungszeit.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Anfangsfehler-vs.-Heute-Falle',
                  en: 'Early-mistake vs. current-practice trap',
                  ne: 'सुरुको गल्ती र अहिलेको तरिका बीचको जाल',
                },
                evidence: 'Inzwischen teilen wir jeden Auftrag in feste Zweierteams auf, die einen klaren Qualitätsstandard einhalten, aber für die ersten sechs Monate bewusst mehr Einarbeitungszeit kalkulieren.',
                explain: {
                  en: 'Uniform tight deadlines were their initial mistake (“Am Anfang”). Today fixed two-person teams maintain strict quality while allowing extra onboarding time for the first six months.',
                  ne: 'सुरुमा सबैलाई एउटै कडा समयसीमा तोक्नु गल्ती थियो। अहिले दुई जनाको जोडी बनाएर गुणस्तर नघटाई सुरुका छ महिना सिक्न थप समय राखिन्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was überzeugt laut Miriam Feldmann vor allem die öffentlichen und geschäftlichen Käufer?',
                options: [
                  { key: 'a', label: 'a', text: 'Die hohe Haltbarkeit der Möbel samt langer Reparaturgarantie.' },
                  { key: 'b', label: 'b', text: 'Vor allem das Mitleid mit den benachteiligten Auszubildenden.' },
                  { key: 'c', label: 'c', text: 'Ein staatlicher Zuschuss beim Kauf jedes einzelnen Konferenztisches.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Mitleid-Ablehnungs-Falle',
                  en: 'Pity-rejection trap',
                  ne: 'सहानुभूति अस्वीकार गर्ने जाल',
                },
                evidence: 'Aber den Zuschlag bekommen wir nur, weil unsere Möbel genauso belastbar sind wie Industrieware und wir zusätzlich eine zehnjährige Reparaturgarantie vor Ort anbieten.',
                explain: {
                  en: 'She dismisses relying on pity. Clients award them contracts because the furniture matches industrial durability and comes with a 10-year on-site repair warranty.',
                  ne: 'दया वा सहानुभूतिले मात्र व्यवसाय चल्दैन। उनका फर्निचर औद्योगिक सामानजत्तिकै बलिया हुने र १० वर्षे मर्मत ग्यारेन्टी दिने भएकाले नै अर्डर मिल्छ।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welche politische Maßnahme hält Miriam Feldmann für am wirksamsten?',
                options: [
                  { key: 'a', label: 'a', text: 'Mehr öffentlichkeitswirksame Innovationspreise für kleine Werkstätten.' },
                  { key: 'b', label: 'b', text: 'Soziale und ökologische Kriterien bei öffentlichen Auftragsvergaben.' },
                  { key: 'c', label: 'c', text: 'Unbefristete staatliche Zuschüsse für alle laufenden Personalkosten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnte-Förderformen-Falle',
                  en: 'Rejected-subsidy trap',
                  ne: 'अस्वीकार गरिएका अनुदानको जाल',
                },
                evidence: 'wenn Städte und Bundesländer bei öffentlichen Ausschreibungen nicht stur den allerbilligsten Anbieter nehmen müssten, sondern soziale Ausbildung und reparierbare Materialien verbindlich mitbewerten würden.',
                explain: {
                  en: 'She dismisses one-off awards and permanent subsidies, urging cities and states to score social training and repairable materials in public tenders rather than picking only the cheapest bid.',
                  ne: 'उनले एकपटकको पुरस्कार र सधैँको सरकारी अनुदान दुवै अस्वीकार गर्दै सार्वजनिक ठेक्कामा सबैभन्दा सस्तो मात्र नहेरी सामाजिक तालिम र मर्मतयोग्य सामग्रीलाई अंक दिनुपर्ने माग गर्छिन्।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Nachwuchsmangel im Handwerk und Gründungskultur“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin (a), der Bäckermeister Holger Kranz (b) oder die Gründungsforscherin Dr. Amira Al-Mansoor (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer stellt das Thema der Sendung und die beiden Gäste vor?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
            { key: 'b', label: 'b', text: 'Holger Kranz (Bäckermeister & Innungssprecher)' },
            { key: 'c', label: 'c', text: 'Dr. Amira Al-Mansoor (Gründungsforscherin)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Herzlich willkommen zu unserem Wirtschaftstalk „Werkbank und Start-up“. Heute diskutiere ich mit Bäckermeister Holger Kranz und der Gründungsforscherin Doktor Amira Al-Mansoor. Herr Kranz, tausende Handwerksbetriebe finden weder Auszubildende noch Nachfolger. Liegt das einfach daran, dass junge Menschen heute nicht mehr körperlich arbeiten wollen?',
                marks: [
                  ['dass junge Menschen heute nicht mehr körperlich arbeiten wollen', 'trap'],
                ],
              },
              {
                speaker: 'Holger Kranz (Bäckermeister & Innungssprecher)',
                gender: 'male',
                de: 'Dieses pauschale Urteil über die Jugend ärgert mich schon seit Jahren. Die Jugendlichen, die bei mir im Betrieb ein Praktikum machen, packen hochmotiviert mit an. Das eigentliche Problem liegt in der Berufsorientierung an vielen Gymnasien: Dort gilt ein Hochschulstudium noch immer als einziger vollwertiger Weg, während eine Meisterkarriere im Handwerk kaum ernsthaft vorgestellt wird.',
                marks: [
                  ['Dieses pauschale Urteil über die Jugend ärgert mich schon seit Jahren', 'clue'],
                  ['Das eigentliche Problem liegt in der Berufsorientierung an vielen Gymnasien: Dort gilt ein Hochschulstudium noch immer als einziger vollwertiger Weg', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Da muss ich kurz aus meiner eigenen Familie einhaken: Als mein jüngerer Bruder vor zehn Jahren nach dem Abitur eine Ausbildung zum Elektriker begann, fragten sogar die Nachbarn mitleidig, ob es für einen Studienplatz nicht gereicht habe. Heute leitet er eine erfolgreiche Solarfirma mit zwölf Leuten – dieses alte Statusdenken steckt einfach noch tief in vielen Köpfen.',
                marks: [
                  ['Als mein jüngerer Bruder vor zehn Jahren nach dem Abitur eine Ausbildung zum Elektriker begann', 'clue'],
                  ['dieses alte Statusdenken steckt einfach noch tief in vielen Köpfen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Amira Al-Mansoor (Gründungsforscherin)',
                gender: 'female',
                de: 'Genau das zeigen auch unsere bundesweiten Befragungen, Frau Richter. Aber ich möchte den Blick noch auf die andere Seite richten: Viele junge Gesellen scheuen die Übernahme eines bestehenden Betriebs nicht wegen der handwerklichen Arbeit, sondern wegen der enormen Bürokratie. Wer neben dem Kerngeschäft wochenlang komplexe Steuer-, Datenschutz- und Förderformulare ausfüllen muss, verliert rasch den Mut zur Selbstständigkeit.',
                marks: [
                  ['scheuen die Übernahme eines bestehenden Betriebs nicht wegen der handwerklichen Arbeit, sondern wegen der enormen Bürokratie', 'answer'],
                  ['wochenlang komplexe Steuer-, Datenschutz- und Förderformulare ausfüllen muss', 'clue'],
                ],
              },
              {
                speaker: 'Holger Kranz (Bäckermeister & Innungssprecher)',
                gender: 'male',
                de: 'Bürokratie nervt uns alle, gar keine Frage. Trotzdem müssen wir Handwerksbetriebe uns auch selbst an die eigene Nase fassen. In unserer Bäckerei habe ich vor drei Jahren die unbezahlten Überstunden abgeschafft, die Arbeitspläne digitalisiert und den Backbeginn durch moderne Kältetechnik um zwei Stunden nach hinten verlegt. Seitdem haben wir plötzlich wieder mehr Bewerbungen als freie Stellen.',
                marks: [
                  ['Bürokratie nervt uns alle', 'trap'],
                  ['die unbezahlten Überstunden abgeschafft, die Arbeitspläne digitalisiert und den Backbeginn durch moderne Kältetechnik um zwei Stunden nach hinten verlegt', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Und wie sieht es bei der Verbindung zwischen klassischem Handwerk und jungen Technologie-Start-ups aus? Oft wirken das ja wie zwei getrennte Welten.',
                marks: [
                  ['Verbindung zwischen klassischem Handwerk und jungen Technologie-Start-ups', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Amira Al-Mansoor (Gründungsforscherin)',
                gender: 'female',
                de: 'Genau diese Trennung halte ich für eine riesige verpasste Chance! Start-ups entwickeln oft geniale Software für Terminplanung, Energieoptimierung oder Material-Recycling, finden aber kaum Zugang zu den Werkstätten. Wenn Städte gemeinsame Innovationszentren einrichten, in denen Handwerker und junge Gründerteams direkt unter einem Dach zusammenarbeiten, profitieren am Ende beide Seiten.',
                marks: [
                  ['Wenn Städte gemeinsame Innovationszentren einrichten, in denen Handwerker und junge Gründerteams direkt unter einem Dach zusammenarbeiten, profitieren am Ende beide Seiten', 'answer'],
                ],
              },
              {
                speaker: 'Holger Kranz (Bäckermeister & Innungssprecher)',
                gender: 'male',
                de: 'Die Idee gemeinsamer Zentren klingt spannend, solange die Gründer dort erst einmal zuhören, welche Sorgen wir im Alltag wirklich haben, statt uns fertige Apps überzustülpen.',
                marks: [
                  ['Die Idee gemeinsamer Zentren klingt spannend', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Einen Punkt möchte ich vor Schluss unbedingt noch einbringen, der mich bei meiner Recherche überrascht hat: Laut einer aktuellen Auswertung der Kammern werden immer mehr Handwerksbetriebe erfolgreich von internationalen Quereinsteigern übernommen – doch oft warten gut ausgebildete Fachkräfte über ein Jahr auf die Anerkennung ihrer im Ausland erworbenen Berufsabschlüsse.',
                marks: [
                  ['warten gut ausgebildete Fachkräfte über ein Jahr auf die Anerkennung ihrer im Ausland erworbenen Berufsabschlüsse', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Amira Al-Mansoor (Gründungsforscherin)',
                gender: 'female',
                de: 'Da legen Sie den Finger in eine offene Wunde: Wenn wir Talente aus dem Ausland schneller praktisch prüfen, statt Akten zu stapeln, lösen wir gleich zwei Zukunftsprobleme auf einmal.',
                marks: [
                  ['Talente aus dem Ausland schneller praktisch prüfen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer kritisiert, dass Gymnasien eine handwerkliche Laufbahn kaum gleichwertig vorstellen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Holger Kranz (Bäckermeister & Innungssprecher)' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Al-Mansoor (Gründungsforscherin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Rollen-Verwechslungsfalle',
                  en: 'Role-assumption trap',
                  ne: 'पेशा अनुमान गर्ने जाल',
                },
                evidence: 'Das eigentliche Problem liegt in der Berufsorientierung an vielen Gymnasien: Dort gilt ein Hochschulstudium noch immer als einziger vollwertiger Weg, während eine Meisterkarriere im Handwerk kaum ernsthaft vorgestellt wird.',
                explain: {
                  en: 'Master baker Holger Kranz rejects blaming young people and points instead to high-school career guidance that treats university as the only worthy path.',
                  ne: 'बेकर मास्टर Holger Kranz ले युवालाई दोष दिन अस्वीकार गर्दै माध्यमिक स्कुलहरूले कलेज पढाइलाई मात्र उत्कृष्ट बाटोका रूपमा देखाउने प्रवृत्तिमाथि आलोचना गर्छन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer schildert an einem Beispiel aus der eigenen Familie Vorurteile gegen eine Lehre nach dem Abitur?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Holger Kranz (Bäckermeister & Innungssprecher)' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Al-Mansoor (Gründungsforscherin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Eigenbeispiel-Falle',
                  en: 'Host-anecdote surprise trap',
                  ne: 'प्रस्तोताको निजी उदाहरण जाल',
                },
                evidence: 'Als mein jüngerer Bruder vor zehn Jahren nach dem Abitur eine Ausbildung zum Elektriker begann, fragten sogar die Nachbarn mitleidig, ob es für einen Studienplatz nicht gereicht habe.',
                explain: {
                  en: 'The host (Frau Richter) shares her own brother’s experience: neighbors pitied him for training as an electrician after finishing school, though he now runs a thriving solar company.',
                  ne: 'प्रस्तोता Frau Richter आफैँले भाइले १२ कक्षापछि इलेक्ट्रिसियन तालिम सुरु गर्दा छिमेकीले दया देखाएको निजी अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer sieht in aufwendigen Verwaltungs- und Steuerpflichten ein Haupthindernis für Betriebsübernahmen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Holger Kranz (Bäckermeister & Innungssprecher)' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Al-Mansoor (Gründungsforscherin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Brief-agreement vs. originator trap',
                  ne: 'सहमति र मूल विचार राख्ने छुट्याउने जाल',
                },
                evidence: 'Viele junge Gesellen scheuen die Übernahme eines bestehenden Betriebs nicht wegen der handwerklichen Arbeit, sondern wegen der enormen Bürokratie. Wer neben dem Kerngeschäft wochenlang komplexe Steuer-, Datenschutz- und Förderformulare ausfüllen muss, verliert rasch den Mut zur Selbstständigkeit.',
                explain: {
                  en: 'Holger Kranz briefly nods to red tape, but Dr. Al-Mansoor is the one who identifies tax, privacy, and grant paperwork as the core barrier stopping young artisans from taking over firms.',
                  ne: 'Holger Kranz ले छोटकरीमा सहमति मात्र जनाउँछन्; कर र प्रशासनिक कागजी झन्झटलाई व्यवसाय हस्तान्तरणको मुख्य बाधक बताउने Dr. Al-Mansoor हुन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer konnte durch veränderte Arbeitszeiten und moderne Technik im eigenen Betrieb wieder mehr Bewerber gewinnen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Holger Kranz (Bäckermeister & Innungssprecher)' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Al-Mansoor (Gründungsforscherin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Praxis-Wende-Zuordnung',
                  en: 'Concrete-business-case match',
                  ne: 'व्यावहारिक सुधार उदाहरण चिन्ने',
                },
                evidence: 'In unserer Bäckerei habe ich vor drei Jahren die unbezahlten Überstunden abgeschafft, die Arbeitspläne digitalisiert und den Backbeginn durch moderne Kältetechnik um zwei Stunden nach hinten verlegt. Seitdem haben wir plötzlich wieder mehr Bewerbungen als freie Stellen.',
                explain: {
                  en: 'Holger Kranz explains how eliminating unpaid overtime, digitizing rosters, and using cooling tech to start baking two hours later brought back more applicants than open posts.',
                  ne: 'Holger Kranz ले अतिरिक्त काम हटाएर, तालिका डिजिटल बनाएर र आधुनिक प्रविधिबाट बेकिङ दुई घण्टा पछाडि सारेपछि आवेदनको ओइरो लागेको उदाहरण दिन्छन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer schlägt gemeinsame städtische Zentren für Handwerksbetriebe und Start-up-Teams vor?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Holger Kranz (Bäckermeister & Innungssprecher)' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Al-Mansoor (Gründungsforscherin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Frage-vs.-Vorschlag-Falle',
                  en: 'Question-raiser vs. proposer trap',
                  ne: 'प्रश्न उठाउने र सुझाव दिने छुट्याउने जाल',
                },
                evidence: 'Wenn Städte gemeinsame Innovationszentren einrichten, in denen Handwerker und junge Gründerteams direkt unter einem Dach zusammenarbeiten, profitieren am Ende beide Seiten.',
                explain: {
                  en: 'The host asks about linking both worlds, and Kranz reacts cautiously; Dr. Al-Mansoor proposes shared municipal innovation hubs under one roof.',
                  ne: 'प्रस्तोताले विषय मात्र उठाइन् र Kranz ले शर्तसहित प्रतिक्रिया दिए; एउटै छानामुनि साझा इनोभेसन सेन्टरको प्रस्ताव राख्ने Dr. Al-Mansoor हुन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer weist auf die langen Wartezeiten bei der Anerkennung ausländischer Berufsabschlüsse hin?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Holger Kranz (Bäckermeister & Innungssprecher)' },
                  { key: 'c', label: 'c', text: 'Dr. Amira Al-Mansoor (Gründungsforscherin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Schluss-Statistik-Falle',
                  en: 'Late-turn host-fact trap',
                  ne: 'अन्तिमतिर प्रस्तोताले ल्याएको तथ्यको जाल',
                },
                evidence: 'Laut einer aktuellen Auswertung der Kammern werden immer mehr Handwerksbetriebe erfolgreich von internationalen Quereinsteigern übernommen – doch oft warten gut ausgebildete Fachkräfte über ein Jahr auf die Anerkennung ihrer im Ausland erworbenen Berufsabschlüsse.',
                explain: {
                  en: 'Near the end, the host (Frau Richter) introduces chamber data highlighting wait times of over a year to get foreign vocational qualifications recognized.',
                  ne: 'अन्त्यतिर प्रस्तोता Frau Richter आफैँले विदेशी सीप प्रमाणपत्र मान्यता पाउन एक वर्षभन्दा बढी कुर्नुपर्ने तथ्यांक प्रस्तुत गर्छिन्।',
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
          'Sie hören einen Vortrag des Bauingenieurs Prof. Dr. Thomas Gebhardt über Chancen und Grenzen des 3D-Drucks im Bauwesen. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Gelegenheit hält Prof. Dr. Gebhardt diesen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Bei der Eröffnung einer privaten Fertighaus-Firma.' },
            { key: 'b', label: 'b', text: 'Auf einem Fachkongress für nachhaltiges Bauen.' },
            { key: 'c', label: 'c', text: 'In einer Schulstunde für angehende Architekten.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Gebhardt',
                gender: 'male',
                de: 'Sehr geehrte Damen und Herren, ich freue mich sehr, heute auf diesem Fachkongress für nachhaltiges Bauen über den dreidimensionalen Gebäudedruck zu sprechen. In vielen Medienberichten entsteht rasch der Eindruck, künftig ließen sich ganze Stadtviertel per Knopfdruck über Nacht ausdrucken. Gleich vorweg möchte ich klarstellen: Der Drucker ersetzt weder den Architekten noch die klassische Baustelle, sondern übernimmt zunächst nur einen genau begrenzten Teil, nämlich das Errichten der tragenden Rohbauwände.',
                marks: [
                  ['Fachkongress für nachhaltiges Bauen', 'clue'],
                  ['ganze Stadtviertel per Knopfdruck über Nacht ausdrucken', 'trap'],
                  ['übernimmt zunächst nur einen genau begrenzten Teil, nämlich das Errichten der tragenden Rohbauwände', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Gebhardt',
                gender: 'male',
                de: 'Worin liegt nun der eigentliche technische Vorteil dieser Bauweise? Im herkömmlichen Betonbau müssen zunächst aufwendige Holz- oder Metallschalungen aufgebaut und später oft entsorgt werden. Der Druckkopf trägt das Material hingegen nur dort auf, wo statisch wirklich Festigkeit nötig ist – so entstehen geschwungene Formen und hohle Strukturen, die Material sparen und sich mit traditionellen Schalungen kaum bezahlbar umsetzen ließen.',
                marks: [
                  ['aufwendige Holz- oder Metallschalungen aufgebaut', 'clue'],
                  ['trägt das Material hingegen nur dort auf, wo statisch wirklich Festigkeit nötig ist – so entstehen geschwungene Formen und hohle Strukturen, die Material sparen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Gebhardt',
                gender: 'male',
                de: 'Ein Thema, das uns im Bauwesen besonders drückt, ist die Klimabilanz. Zwar reduziert das Druckverfahren den Rohstoffverbrauch merklich, doch der bisher meist eingesetzte Spezialmörtel enthält häufig sogar einen höheren Zementanteil als normaler Beton, um schnell genug auszuhärten. Deshalb forschen unsere Labore aktuell intensiv an druckfähigen Mischungen aus lokalem Lehm, recyceltem Bauschutt und Pflanzenfasern.',
                marks: [
                  ['reduziert das Druckverfahren den Rohstoffverbrauch merklich', 'trap'],
                  ['enthält häufig sogar einen höheren Zementanteil als normaler Beton', 'answer'],
                  ['Mischungen aus lokalem Lehm, recyceltem Bauschutt und Pflanzenfasern', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Gebhardt',
                gender: 'male',
                de: 'Blicken wir auf die wirtschaftliche Praxis unserer Pilotprojekte in Nordrhein-Westfalen und Bayern. Dort zeigte sich rasch, dass ein einzelnes Einfamilienhaus mit dem riesigen Portaldrucker bislang nicht billiger wird als ein konventioneller Bau, weil Transport und Aufbau der Anlage hohe Fixkosten verursachen. Wirtschaftlich interessant wird das Verfahren erst, wenn auf demselben Grundstück mehrere ähnliche Gebäude nacheinander gedruckt werden können.',
                marks: [
                  ['ein einzelnes Einfamilienhaus mit dem riesigen Portaldrucker bislang nicht billiger wird', 'trap'],
                  ['Wirtschaftlich interessant wird das Verfahren erst, wenn auf demselben Grundstück mehrere ähnliche Gebäude nacheinander gedruckt werden können', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Gebhardt',
                gender: 'male',
                de: 'Mindestens ebenso häufig wie die Kosten bremst in Deutschland allerdings das Baurecht. Unsere jahrzehntealten Sicherheitsnormen sind auf genormte Ziegel und gegossenen Stahlbeton zugeschnitten. Für fast jedes gedruckte Gebäude müssen Ingenieure derzeit noch kostspielige Einzelgenehmigungen und aufwendige Belastungstests beantragen, was gerade kleinere Bauunternehmen abschreckt.',
                marks: [
                  ['müssen Ingenieure derzeit noch kostspielige Einzelgenehmigungen und aufwendige Belastungstests beantragen, was gerade kleinere Bauunternehmen abschreckt', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Gebhardt',
                gender: 'male',
                de: 'Entgegen weit verbreiteter Ängste vernichtet die neue Technik auf unseren Testbaustellen übrigens keine Arbeitsplätze im Handwerk. Vielmehr lindert sie ein drängendes Problem der Branche: Das schwere Heben tausender Kalksandsteine übernimmt der Druckarm, während erfahrene Fachkräfte die Maschine überwachen, die Qualität steuern und deutlich gelenkschonender bis zur Rente arbeiten können.',
                marks: [
                  ['vernichtet die neue Technik auf unseren Testbaustellen übrigens keine Arbeitsplätze im Handwerk', 'trap'],
                  ['Das schwere Heben tausender Kalksandsteine übernimmt der Druckarm, während erfahrene Fachkräfte die Maschine überwachen, die Qualität steuern und deutlich gelenkschonender bis zur Rente arbeiten können', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Gebhardt',
                gender: 'male',
                de: 'Besonders vielversprechend erscheint der Gebäudedruck zudem für kleinere, oft übersehene Aufgaben abseits ganzer Wohnhäuser: etwa beim passgenauen Nachdrucken beschädigter Fassadenelemente an älteren Gebäuden, beim Bau barrierefreier Parkbänke oder kleiner Brückenbauteile, bei denen individuelle Formen gefragt sind.',
                marks: [
                  ['beim passgenauen Nachdrucken beschädigter Fassadenelemente an älteren Gebäuden, beim Bau barrierefreier Parkbänke oder kleiner Brückenbauteile', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Gebhardt',
                gender: 'male',
                de: 'In meiner Lehrveranstaltung rate ich angehenden Bauingenieurinnen und Handwerksmeistern deshalb, digitale Planungsprogramme genauso sicher zu beherrschen wie klassische Baustoffkunde. Wer beide Welten versteht, wird die Baustelle der nächsten zwanzig Jahre maßgeblich mitgestalten.',
                marks: [
                  ['digitale Planungsprogramme genauso sicher zu beherrschen wie klassische Baustoffkunde', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Gebhardt',
                gender: 'male',
                de: 'Mein Fazit lautet also nüchtern, aber optimistisch: Der 3D-Druck wird den klassischen Holz- und Mauerwerksbau nicht verdrängen. Wenn wir klimafreundliche Druckmaterialien zur Serienreife bringen und bundesweit klare Zulassungsregeln schaffen, kann er jedoch ein wertvoller Baustein für ressourcenschonendes Bauen werden. Herzlichen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['wird den klassischen Holz- und Mauerwerksbau nicht verdrängen', 'trap'],
                  ['Wenn wir klimafreundliche Druckmaterialien zur Serienreife bringen und bundesweit klare Zulassungsregeln schaffen, kann er jedoch ein wertvoller Baustein für ressourcenschonendes Bauen werden', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Welche Aussage korrigiert Prof. Dr. Gebhardt gleich zu Beginn seines Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass 3D-Drucker für den Bau von tragenden Wänden ungeeignet seien.' },
                  { key: 'b', label: 'b', text: 'Dass die neue Technik den gesamten Hausbau ohne Fachkräfte komplett übernimmt.' },
                  { key: 'c', label: 'c', text: 'Dass Medien bisher kaum über gedruckte Gebäude berichtet hätten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Realitäts-Abgrenzung',
                  en: 'Scope-correction check',
                  ne: 'वास्तविक दायरा सच्याउने प्रश्न',
                },
                evidence: 'Der Drucker ersetzt weder den Architekten noch die klassische Baustelle, sondern übernimmt zunächst nur einen genau begrenzten Teil, nämlich das Errichten der tragenden Rohbauwände.',
                explain: {
                  en: 'He corrects the media hype of printing whole districts overnight: the printer replaces neither architects nor conventional sites, only handling the load-bearing shell walls.',
                  ne: 'रातारात पूरै बस्ती प्रिन्ट हुन्छ भन्ने मिडिया हल्लालाई उनले सच्याएका छन्: प्रिन्टरले आर्किटेक्ट वा मिस्त्रीलाई हटाउँदैन, भित्ताको मुख्य ढाँचा मात्र बनाउँछ।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Worin liegt der zentrale konstruktive Vorteil des 3D-Drucks gegenüber normalem Betonbau?',
                options: [
                  { key: 'a', label: 'a', text: 'Es werden besonders stabile Holzschalungen wiederverwendet.' },
                  { key: 'b', label: 'b', text: 'Die Wände müssen nie mehr gegen Feuchtigkeit abgedichtet werden.' },
                  { key: 'c', label: 'c', text: 'Material wird nur an tragenden Stellen gezielt für freie Formen aufgetragen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Schalungs-Gegenteil-Falle',
                  en: 'Formwork-opposite trap',
                  ne: 'फर्माको उल्टो अर्थ जाल',
                },
                evidence: 'Der Druckkopf trägt das Material hingegen nur dort auf, wo statisch wirklich Festigkeit nötig ist – so entstehen geschwungene Formen und hohle Strukturen, die Material sparen',
                explain: {
                  en: 'Unlike regular concrete, 3D printing avoids wooden/metal formwork and deposits material only where structural strength is needed, enabling curved, hollow, material-saving shapes.',
                  ne: 'सामान्य ढलानमा जस्तो फर्मा बनाइराख्न पर्दैन; बल चाहिने ठाउँमा मात्र सामग्री राखेर घुमाउरो र खोक्रो आकार सस्तोमा बनाउन मिल्छ।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Welches ökologische Problem besteht beim bisherigen Druckmörtel noch?',
                options: [
                  { key: 'a', label: 'a', text: 'Er benötigt zum schnellen Aushärten oft einen besonders hohen Zementanteil.' },
                  { key: 'b', label: 'b', text: 'Er lässt sich ausschließlich aus seltenen importierten Pflanzenfasern herstellen.' },
                  { key: 'c', label: 'c', text: 'Er verbraucht insgesamt doppelt so viel Rohstoff wie klassische Schalungen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Forschungsziel-vs.-Ist-Zustand-Falle',
                  en: 'Research-goal vs. current-flaw trap',
                  ne: 'अनुसन्धानको लक्ष्य र अहिलेको कमजोरी छुट्याउने जाल',
                },
                evidence: 'doch der bisher meist eingesetzte Spezialmörtel enthält häufig sogar einen höheren Zementanteil als normaler Beton, um schnell genug auszuhärten.',
                explain: {
                  en: 'Clay and plant fibers are future lab alternatives; today’s special mortar still often requires more cement than ordinary concrete so layers harden fast enough.',
                  ne: 'माटो र वनस्पति रेसा त भविष्यको अनुसन्धान हो; अहिले चलाइने मर्टार छिटो सुकाउन सामान्य कङ्क्रिटभन्दा झन् धेरै सिमेन्ट हाल्नुपर्छ।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Wann rechnet sich der Einsatz eines großen Portaldruckers finanziell am ehesten?',
                options: [
                  { key: 'a', label: 'a', text: 'Schon beim Bau eines einzelnen freistehenden Einfamilienhauses.' },
                  { key: 'b', label: 'b', text: 'Wenn mehrere ähnliche Bauten direkt hintereinander am selben Ort entstehen.' },
                  { key: 'c', label: 'c', text: 'Nur wenn der Transport der Anlage vom Staat komplett bezahlt wird.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Fixkosten-Bedingung',
                  en: 'Scale-threshold condition',
                  ne: 'लागत-फाइदाको सर्त चिन्ने',
                },
                evidence: 'Wirtschaftlich interessant wird das Verfahren erst, wenn auf demselben Grundstück mehrere ähnliche Gebäude nacheinander gedruckt werden können.',
                explain: {
                  en: 'Because transporting and assembling the giant gantry printer is expensive, a single house isn’t cheaper yet; it pays off when several similar units are printed sequentially on one site.',
                  ne: 'ठूलो प्रिन्टर ढुवानी र जडान गर्न महँगो पर्ने भएकाले एउटै घरमा सस्तो पर्दैन; एउटै जग्गामा उस्तै धेरै घर लगातार प्रिन्ट गर्दा मात्र फाइदाजनक हुन्छ।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Warum schrecken viele kleinere Bauunternehmen derzeit noch vor dem 3D-Druck zurück?',
                options: [
                  { key: 'a', label: 'a', text: 'Wegen teurer Einzelgenehmigungen und langwieriger Prüfverfahren.' },
                  { key: 'b', label: 'b', text: 'Weil gedruckte Häuser in Deutschland grundsätzlich verboten sind.' },
                  { key: 'c', label: 'c', text: 'Weil es für Beton und Ziegel keinerlei Sicherheitsnormen gibt.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Übertreibungs-Falle („verboten“)',
                  en: 'Exaggeration trap (“banned”)',
                  ne: '“प्रतिबन्धित” अतिशयोक्ति जाल',
                },
                evidence: 'Für fast jedes gedruckte Gebäude müssen Ingenieure derzeit noch kostspielige Einzelgenehmigungen und aufwendige Belastungstests beantragen, was gerade kleinere Bauunternehmen abschreckt.',
                explain: {
                  en: 'Printed houses aren’t banned, but outdated building codes force costly individual permits and load tests for nearly every project, deterring small firms.',
                  ne: 'प्रिन्टेड घर निषेधित होइनन्, तर पुराना नियमले गर्दा हरेक भवनका लागि महँगो छुट्टै अनुमति र भार परीक्षण गराउनुपर्ने भएकाले साना कम्पनी हच्किन्छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wie verändert die Drucktechnik laut dem Referenten die Arbeit der Bauhandwerker?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie führt auf fast allen Baustellen zu sofortigem Stellenabbau.' },
                  { key: 'b', label: 'b', text: 'Sie zwingt ältere Handwerker zu einem vorzeitigen Berufsausstieg.' },
                  { key: 'c', label: 'c', text: 'Sie entlastet Fachkräfte körperlich beim schweren Heben von Steinen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Jobverlust-Mythos-Falle',
                  en: 'Job-loss myth trap',
                  ne: 'जागिर गुम्ने भ्रमको जाल',
                },
                evidence: 'Das schwere Heben tausender Kalksandsteine übernimmt der Druckarm, während erfahrene Fachkräfte die Maschine überwachen, die Qualität steuern und deutlich gelenkschonender bis zur Rente arbeiten können.',
                explain: {
                  en: 'He says jobs are not destroyed; instead, the printer takes over heavy stone lifting so experienced workers supervise quality with much less strain on their joints.',
                  ne: 'प्रविधिले जागिर खाँदैन, बरु गह्रौँ इँटा-ढुङ्गा उचाल्ने काम मेसिनले गरेर अनुभवी मिस्त्रीलाई शारीरिक भार कम गर्छ र लामो समय काम गर्न सघाउँछ।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Für welche zusätzlichen Einsatzfelder sieht Prof. Dr. Gebhardt großes Potenzial?',
                options: [
                  { key: 'a', label: 'a', text: 'Für den Bau von Hochhäusern mit über dreißig Stockwerken.' },
                  { key: 'b', label: 'b', text: 'Für maßgefertigte Fassadenteile, Sitzbänke und kleinere Brückenelemente.' },
                  { key: 'c', label: 'c', text: 'Für die Serienfertigung von Möbeln für private Wohnzimmer.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Konkretes-Anwendungsfeld',
                  en: 'Specific-use-case match',
                  ne: 'निश्चित प्रयोग क्षेत्र चिन्ने',
                },
                evidence: 'etwa beim passgenauen Nachdrucken beschädigter Fassadenelemente an älteren Gebäuden, beim Bau barrierefreier Parkbänke oder kleiner Brückenbauteile, bei denen individuelle Formen gefragt sind.',
                explain: {
                  en: 'He highlights custom smaller tasks: reproducing damaged historic facade pieces, barrier-free park benches, and small bridge components.',
                  ne: 'उनले पुराना भवनका टुटेका बाहिरी भाग दुरुस्त बनाउने, अपाङ्गमैत्री पार्क बेन्च र साना पुलका भाग बनाउने काममा ठूलो सम्भावना देखेका छन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Unter welcher Bedingung kann der 3D-Druck laut Fazit ein wichtiger Baustein der Zukunft werden?',
                options: [
                  { key: 'a', label: 'a', text: 'Wenn der traditionelle Holz- und Mauerwerksbau vollständig ersetzt wird.' },
                  { key: 'b', label: 'b', text: 'Wenn sämtliche Sicherheitsprüfungen auf Baustellen abgeschafft werden.' },
                  { key: 'c', label: 'c', text: 'Wenn umweltfreundlichere Materialien und klare Zulassungsregeln entstehen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verdrängungs-Falle',
                  en: 'Total-replacement trap',
                  ne: 'पूर्ण प्रतिस्थापनको जाल',
                },
                evidence: 'Wenn wir klimafreundliche Druckmaterialien zur Serienreife bringen und bundesweit klare Zulassungsregeln schaffen, kann er jedoch ein wertvoller Baustein für ressourcenschonendes Bauen werden.',
                explain: {
                  en: 'He stresses it won’t displace wood or masonry; its future depends on developing climate-friendly printable mixes and clear nationwide approval rules.',
                  ne: 'यसले काठ र इँटाको निर्माणलाई हटाउँदैन; वातावरणमैत्री सामग्री र स्पष्ट राष्ट्रिय स्वीकृति नियम बनेमा मात्र यो भविष्यको भरपर्दो माध्यम बन्न सक्छ।',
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
          'Sie lesen in einem Berufs- und Wirtschaftsblog vier Beiträge zum Thema „Wie lässt sich der Nachwuchsmangel im Handwerk überwinden?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person hat ein Hochschulstudium abgebrochen, um eine handwerkliche Ausbildung zu beginnen?',
          options: [
            { key: 'a', label: 'a', text: 'Lukas' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Heike Lindner' },
            { key: 'd', label: 'd', text: 'Tarek' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Ausbildung und Zukunft im Handwerk',
            cards: [
              {
                key: 'a',
                title: 'Lukas (24, Geselle für Heizungs- und Klimatechnik)',
                meta: 'Wirtschaftsforum · vor 4 Stunden',
                de: 'Wenn ich Bekannten erzähle, dass ich Wärmepumpen und intelligente Gebäudesteuerungen installiere, staunen viele noch immer über mein Gehalt und den hohen Technikanteil. Mit dem alten Klischee von schmutziger Knochenarbeit hat mein Alltag kaum noch etwas zu tun. Trotzdem brechen zu viele Jugendliche ihre Lehre ab, weil in manchen kleinen Betrieben noch ein rauer Umgangston herrscht und Azubis monatelang nur Werkzeug schleppen oder die Werkstatt fegen dürfen. Was sich bei uns hingegen hervorragend bewährt hat, ist das kostenlose Jobticket samt hochwertiger Arbeitskleidung ab dem ersten Tag – solche konkreten Zeichen der Wertschätzung sprechen sich unter Freunden viel schneller herum als teure Werbeplakate.',
                marks: [
                  ['Wärmepumpen und intelligente Gebäudesteuerungen installiere', 'answer'],
                  ['weil in manchen kleinen Betrieben noch ein rauer Umgangston herrscht und Azubis monatelang nur Werkzeug schleppen oder die Werkstatt fegen dürfen', 'answer'],
                  ['das kostenlose Jobticket samt hochwertiger Arbeitskleidung ab dem ersten Tag', 'answer'],
                  ['teure Werbeplakate', 'trap'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (26, Auszubildende im modernen Holzbau)',
                meta: 'Wirtschaftsforum · gestern',
                de: 'Nach vier Semestern Betriebswirtschaft habe ich mein Studium abgebrochen und eine Ausbildung zur Zimmerin im nachhaltigen Holzbau begonnen – eine Entscheidung, die ich keinen einzigen Tag bereut habe. Jeden Abend sehe ich konkret, welches Wandelement oder Dach unsere Mannschaft errichtet hat, statt endlos Tabellen am Bildschirm zu verschieben. Enttäuschend fand ich allerdings, wie schwer es war, überhaupt eine bezahlbare Unterkunft in der Nähe der überbetrieblichen Berufsschule zu finden. Wenn die Handwerkskammern echte Azubi-Wohnheime nach dem Vorbild studentischer Wohnanlagen schüfen, würden sich deutlich mehr junge Menschen aus anderen Regionen eine Lehre zutrauen.',
                marks: [
                  ['Nach vier Semestern Betriebswirtschaft habe ich mein Studium abgebrochen und eine Ausbildung zur Zimmerin im nachhaltigen Holzbau begonnen', 'clue'],
                  ['Jeden Abend sehe ich konkret, welches Wandelement oder Dach unsere Mannschaft errichtet hat', 'answer'],
                  ['eine bezahlbare Unterkunft in der Nähe der überbetrieblichen Berufsschule zu finden', 'answer'],
                  ['echte Azubi-Wohnheime nach dem Vorbild studentischer Wohnanlagen', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Meisterin Heike Lindner (53, Inhaberin eines Elektrobetriebs)',
                meta: 'Wirtschaftsforum · vor 2 Tagen',
                de: 'Als Inhaberin eines Betriebs mit achtzehn Beschäftigten ärgere ich mich oft darüber, dass die Politik immer nur an unsere Betriebe appelliert, während die Berufsschulen personell und technisch hinterherhinken. Bei uns lernen Jugendliche an modernsten Solarspeichern, doch im Unterricht arbeiten manche Klassen noch mit zwanzig Jahre alten Schautafeln. Gleichzeitig kostet der Weg zum Meistertitel inklusive Kursgebühren und Verdienstausfall schnell über fünfzehntausend Euro. Solange ein Masterstudium an der Uni gebührenfrei bleibt, die Meisterprüfung im Handwerk aber hohe private Schulden verlangt, senden wir an junge Talente schlicht das falsche Signal.',
                marks: [
                  ['während die Berufsschulen personell und technisch hinterherhinken', 'answer'],
                  ['im Unterricht arbeiten manche Klassen noch mit zwanzig Jahre alten Schautafeln', 'clue'],
                  ['Solange ein Masterstudium an der Uni gebührenfrei bleibt, die Meisterprüfung im Handwerk aber hohe private Schulden verlangt', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Tarek (20, Dualer Student im Bauingenieurwesen mit Maurerausbildung)',
                meta: 'Wirtschaftsforum · vor 5 Tagen',
                de: 'Viele meiner früheren Mitschüler wollten sich nach dem Abitur nicht zwischen Praxis und Studium entscheiden – genau deshalb habe ich ein sogenanntes triales Modell gewählt, bei dem ich innerhalb von vier Jahren sowohl den Gesellenbrief als auch den Bachelorabschluss mache. Gerade in der Bauplanung merke ich täglich, wie hilfreich es ist, selbst Ziegel gemauert und Baustellenpläne auf der Fläche umgesetzt zu haben. Der einzige spürbare Nachteil ist die enorme zeitliche Belastung in den Prüfungsphasen, wenn Baustellenpraxis und Hochschulklausuren direkt aufeinanderfallen.',
                marks: [
                  ['innerhalb von vier Jahren sowohl den Gesellenbrief als auch den Bachelorabschluss mache', 'answer'],
                  ['wie hilfreich es ist, selbst Ziegel gemauert und Baustellenpläne auf der Fläche umgesetzt zu haben', 'clue'],
                  ['die enorme zeitliche Belastung in den Prüfungsphasen, wenn Baustellenpraxis und Hochschulklausuren direkt aufeinanderfallen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer kritisiert die finanzielle Ungleichbehandlung zwischen akademischem Abschluss und Meisterqualifikation?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heike Lindner' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Geld-Stichwort-Falle',
              en: 'Money-keyword split',
              ne: 'पैसा शब्दको फरक सन्दर्भ जाल',
            },
            evidence: 'Solange ein Masterstudium an der Uni gebührenfrei bleibt, die Meisterprüfung im Handwerk aber hohe private Schulden verlangt, senden wir an junge Talente schlicht das falsche Signal.',
            explain: {
              en: 'Lukas mentions his good salary, whereas master electrician Heike Lindner criticizes that a university master’s degree is tuition-free while the craft Meister exam costs over €15,000.',
              ne: 'Lukas ले आफ्नो राम्रो तलबको कुरा गर्छन्, तर युनिभर्सिटीको मास्टर्स नि:शुल्क हुँदा हान्डवेर्कको मास्टर परीक्षामा निजी ऋण लाग्ने असमानताको आलोचना Heike Lindner ले गरेकी छन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Für wen zählen schlechte Umgangsformen und eintönige Hilfsarbeiten zu den Hauptgründen für Ausbildungsabbrüche?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heike Lindner' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Abbruch-Verwechslung (Studium vs. Lehre)',
              en: 'Dropout-type confusion trap',
              ne: 'पढाइ र तालिम छाड्ने प्रसंग बीचको जाल',
            },
            evidence: 'Trotzdem brechen zu viele Jugendliche ihre Lehre ab, weil in manchen kleinen Betrieben noch ein rauer Umgangston herrscht und Azubis monatelang nur Werkzeug schleppen oder die Werkstatt fegen dürfen.',
            explain: {
              en: 'Lakshmi quit university, not an apprenticeship; Lukas explains why apprentices quit training — harsh tone and months of carrying tools or sweeping floors.',
              ne: 'लक्ष्मीले कलेज छाडेकी हुन्, तालिम होइन; रुखो व्यवहार र महिनौँ औजार बोक्ने वा झाडु लगाउने काममात्र दिँदा प्रशिक्षार्थीले तालिम छाड्छन् भन्ने Lukas हुन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer verbindet gezielt eine handwerkliche Lehre mit einem regulären Hochschulabschluss?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heike Lindner' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Studienwechsel-vs.-Kombination-Falle',
              en: 'Switch vs. dual-track trap',
              ne: 'बाटो बदल्ने र दुवै सँगै गर्ने बीचको जाल',
            },
            evidence: 'habe ich ein sogenanntes triales Modell gewählt, bei dem ich innerhalb von vier Jahren sowohl den Gesellenbrief als auch den Bachelorabschluss mache.',
            explain: {
              en: 'Lakshmi left university completely for timber craft, whereas Tarek purposefully combines both a journeyman’s certificate and a bachelor’s degree in four years.',
              ne: 'लक्ष्मीले कलेज पूरै छाडिन्, तर Tarek ले चार वर्षमै मिस्त्री प्रमाणपत्र र ब्याचलर डिग्री दुवै सँगै हासिल गर्ने मोडेल रोजेका छन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer schlägt eigene Wohnangebote für Auszubildende vor, ähnlich wie an Hochschulen?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heike Lindner' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Vorschlag-Zuordnung',
              en: 'Concrete-proposal attribution',
              ne: 'ठोस सुझाव पहिचान',
            },
            evidence: 'Wenn die Handwerkskammern echte Azubi-Wohnheime nach dem Vorbild studentischer Wohnanlagen schüfen, würden sich deutlich mehr junge Menschen aus anderen Regionen eine Lehre zutrauen.',
            explain: {
              en: 'After struggling to find affordable housing near her vocational school, Lakshmi suggests creating apprentice dormitories modeled on student halls.',
              ne: 'तालिम स्कुल नजिक सस्तो कोठा नपाएको अनुभवपछि लक्ष्मी श्रेष्ठले विद्यार्थी होस्टेलजस्तै प्रशिक्षार्थी आवास बनाउनुपर्ने सुझाव दिएकी छन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer bemängelt die veraltete technische Ausstattung vieler Berufsschulen?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heike Lindner' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Berufsschule-Stichwort-Falle (b vs. c)',
              en: 'Shared-keyword split (Berufsschule)',
              ne: '“Berufsschule” शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'während die Berufsschulen personell und technisch hinterherhinken. Bei uns lernen Jugendliche an modernsten Solarspeichern, doch im Unterricht arbeiten manche Klassen noch mit zwanzig Jahre alten Schautafeln.',
            explain: {
              en: 'Lakshmi mentions vocational school only in relation to housing. Heike Lindner criticizes schools lagging behind technologically with 20-year-old wall charts.',
              ne: 'लक्ष्मीले कोठाभाडाको प्रसंगमा मात्र तालिम स्कुलको नाम लिइन्; २० वर्ष पुराना चार्ट राखेर प्राविधिक रूपमा पछि परेको गुनासो Heike Lindner को हो।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer betont, dass spürbare Zusatzleistungen im Betrieb mehr bewirken als klassische Werbekampagnen?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heike Lindner' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Paraphrase-Erkennung',
              en: 'Paraphrase recognition',
              ne: 'फरक शब्दमा एउटै अर्थ चिन्ने',
            },
            evidence: 'ist das kostenlose Jobticket samt hochwertiger Arbeitskleidung ab dem ersten Tag – solche konkreten Zeichen der Wertschätzung sprechen sich unter Freunden viel schneller herum als teure Werbeplakate.',
            explain: {
              en: 'Lukas says perks like a free transit pass and quality workwear from day one spread much faster by word of mouth than costly ad posters.',
              ne: 'पहिलो दिनदेखि नि:शुल्क यात्रा पास र राम्रो कार्यपोशाक दिँदा महँगो विज्ञापन पोस्टरभन्दा छिटो साथीहरूबीच राम्रो सन्देश फैलिन्छ भन्ने Lukas हुन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer erlebt besondere Zufriedenheit darüber, am Feierabend ein sichtbares Arbeitsergebnis zu sehen?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heike Lindner' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Praxis-Vorteil-Trennung (b vs. d)',
              en: 'Tangible-pride vs. career-edge split',
              ne: 'आत्मसन्तुष्टि र पेशागत फाइदा छुट्याउने जाल',
            },
            evidence: 'Jeden Abend sehe ich konkret, welches Wandelement oder Dach unsere Mannschaft errichtet hat, statt endlos Tabellen am Bildschirm zu verschieben.',
            explain: {
              en: 'Tarek highlights how practical skills help his engineering planning; Lakshmi expresses daily personal satisfaction seeing the wall or roof her team built.',
              ne: 'Tarek ले अभ्यासले योजना बनाउन सघाएको भन्छन्; साँझमा आफ्नो टोलीले बनाएको भित्ता र छानो प्रत्यक्ष देख्न पाउँदा सन्तुष्टि मिल्ने अनुभव लक्ष्मी श्रेष्ठको हो।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer spürt einen hohen Zeitdruck, wenn praktische Arbeit und akademische Prüfungen zusammentreffen?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heike Lindner' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Nachteil-Fokus',
              en: 'Downside-detail check',
              ne: 'कमजोरी-विवरण चिन्ने',
            },
            evidence: 'Der einzige spürbare Nachteil ist die enorme zeitliche Belastung in den Prüfungsphasen, wenn Baustellenpraxis und Hochschulklausuren direkt aufeinanderfallen.',
            explain: {
              en: 'Tarek names the heavy time pressure during exam periods when construction-site practice and college exams overlap directly.',
              ne: 'निर्माणस्थलको काम र कलेजको परीक्षा एकैपटक पर्दा हुने ठूलो समयको चापलाई एकमात्र कमजोरी मान्ने Tarek हुन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer weist darauf hin, dass viele Außenstehende den modernen Technikanteil im eigenen Beruf unterschätzen?',
            options: [
              { key: 'a', label: 'a', text: 'Lukas' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Heike Lindner' },
              { key: 'd', label: 'd', text: 'Tarek' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Technik-Stichwort-Falle (a vs. c)',
              en: 'Shared-keyword split (Technik)',
              ne: 'प्रविधि शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'Wenn ich Bekannten erzähle, dass ich Wärmepumpen und intelligente Gebäudesteuerungen installiere, staunen viele noch immer über mein Gehalt und den hohen Technikanteil.',
            explain: {
              en: 'Heike Lindner talks about outdated school tech; Lukas observes that acquaintances are still amazed by how high-tech heating and building-control work has become.',
              ne: 'Heike Lindner ले स्कुलको पुरानो प्रविधिको कुरा गर्छिन्; चिनेजानेका मान्छे आफ्नो काममा भएको उच्च प्रविधि सुनेर छक्क पर्छन् भन्ने Lukas हुन्।',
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
          'Sie lesen in einem Technik- und Architekturmagazin einen Artikel über 3D-Druck im Bauwesen. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Auf einer Baustelle im Münsterland surrt statt eines Betonmischers ein überdimensionaler Druckkopf auf Stahlschienen.“ → eröffnet den Kontrast zum klassischen Hausbau.',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Schicht für Schicht zum Eigenheim: Was 3D-Druck auf deutschen Baustellen leistet',
            subhead: 'Zwischen digitalem Rohbau, knappen Fachkräften und strengen Bauvorschriften tastet sich eine junge Technologie in den Alltag vor',
            paragraphs: [
              {
                de: 'Auf einer Baustelle im Münsterland surrt statt eines Betonmischers ein überdimensionaler Druckkopf auf Stahlschienen. Aus seiner Düse fließt ein zähflüssiger Spezialmörtel, der innerhalb weniger Minuten so fest aushärtet, dass bereits die nächste Lage aufgebracht werden kann. [10] Während Passanten am Bauzaun meist ungläubig zusehen, testen Bauunternehmen damit eine Methode, die den klassischen Rohbau deutlich beschleunigen könnte.',
                marks: [
                  ['dass bereits die nächste Lage aufgebracht werden kann', 'clue'],
                  ['Während Passanten am Bauzaun meist ungläubig zusehen', 'clue'],
                ],
              },
              {
                de: 'Befürworter der Technik verweisen vor allem auf den akuten Fachkräftemangel im Baugewerbe. Immer weniger Jugendliche entscheiden sich für körperlich anstrengende Berufe wie Maurer oder Betonbauer, während gleichzeitig bezahlbarer Wohnraum in vielen Städten fehlt. [11] Die Maschine übernimmt das gleichförmige Auftragen schwerer Schichten, sodass kleine Teams dennoch anspruchsvolle Projekte im Zeitplan fertigstellen können.',
                marks: [
                  ['Immer weniger Jugendliche entscheiden sich für körperlich anstrengende Berufe', 'clue'],
                  ['Die Maschine übernimmt das gleichförmige Auftragen schwerer Schichten', 'answer'],
                ],
              },
              {
                de: 'Auch gestalterisch eröffnet das schichtweise Verfahren Architektinnen völlig neue Freiheiten. Bei herkömmlichen Bauweisen treibt jede geschwungene Wand die Kosten enorm in die Höhe, weil Zimmerleute dafür einmalige Holzschalungen anfertigen müssen. [12] Ob eine Wand gerade verläuft oder sanft gebogen ist, macht für den computergesteuerten Druckarm preislich kaum noch einen Unterschied.',
                marks: [
                  ['weil Zimmerleute dafür einmalige Holzschalungen anfertigen müssen', 'clue'],
                  ['macht für den computergesteuerten Druckarm preislich kaum noch einen Unterschied', 'answer'],
                ],
              },
              {
                de: 'Trotz solcher Erfolge mahnen Bauforscher zur Geduld, wenn es um die Umweltbilanz geht. Zwar landet auf einer Druckbaustelle wesentlich weniger Bauschutt im Container, und hohle Wandprofile reduzieren das Gesamtgewicht des Gebäudes. [13] Erst wenn Lehm, recycelter Abbruchbeton oder kalkarme Bindemittel im großen Maßstab druckbar werden, erfüllt die Technik ihr volles ökologisches Versprechen.',
                marks: [
                  ['Zwar landet auf einer Druckbaustelle wesentlich weniger Bauschutt im Container', 'clue'],
                  ['Erst wenn Lehm, recycelter Abbruchbeton oder kalkarme Bindemittel im großen Maßstab druckbar werden', 'answer'],
                ],
              },
              {
                de: 'Ein zweites Nadelöhr bildet bislang der rechtliche Rahmen für innovative Bauverfahren. Bauämter müssen garantieren, dass Wände über Jahrzehnte hinweg Feuer, Frost und hohen Lasten standhalten, weshalb neue Baustoffe streng geprüft werden. [14] Mehrere Bundesländer arbeiten deshalb an vereinfachten Typenzulassungen, die erprobte Druckmischungen künftig bundesweit schneller freigeben sollen.',
                marks: [
                  ['weshalb neue Baustoffe streng geprüft werden', 'clue'],
                  ['Mehrere Bundesländer arbeiten deshalb an vereinfachten Typenzulassungen', 'answer'],
                ],
              },
              {
                de: 'Am Ende eines Drucktages zeigt sich zudem, wie stark das digitale Verfahren weiterhin auf menschliches Können angewiesen bleibt. Stromleitungen, Heizungsrohre, Dämmstoffe und Fenster müssen millimetergenau in die entstehenden Strukturen integriert werden. [15] Wer den 3D-Druck als Ergänzung statt als Ersatz traditioneller Handwerkskunst begreift, kommt der Baustelle von morgen bereits heute erstaunlich nahe.',
                marks: [
                  ['weiterhin auf menschliches Können angewiesen bleibt', 'clue'],
                  ['als Ergänzung statt als Ersatz traditioneller Handwerkskunst begreift', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Genau an dieser Lücke zwischen fehlendem Personal und wachsendem Wohnungsbedarf setzen automatisierte Drucksysteme an.',
              },
              {
                key: 'b',
                de: 'Für private Bastler gibt es inzwischen kompakte Kunststoffdrucker bereits für wenige hundert Euro im Elektronikhandel.',
              },
              {
                key: 'c',
                de: 'Gleichzeitig schlägt der hohe Zementanteil vieler derzeit verwendeter Fertigmörtel beim Kohlendioxid-Ausstoß noch negativ zu Buche.',
              },
              {
                key: 'd',
                de: 'Auf diese Weise wachsen die Außen- und Innenwände eines kompletten Erdgeschosses in kaum mehr als hundert Stunden reiner Druckzeit empor.',
              },
              {
                key: 'e',
                de: 'Ohne erfahrene Elektriker, Installateure und Tischler entsteht aus den grauen Rohbauwänden also noch längst kein bewohnbares Haus.',
              },
              {
                key: 'f',
                de: 'Beim dreidimensionalen Druck entfällt dieser aufwendige Zwischenschritt vollständig, da das digitale Modell direkt in Fahrbefehle übersetzt wird.',
              },
              {
                key: 'g',
                de: 'Schon im neunzehnten Jahrhundert revolutionierte der maschinell gebrannte Ringofenziegel das Wachstum europäischer Industriestädte.',
              },
              {
                key: 'h',
                de: 'Für mittelständische Baubetriebe ziehen sich die nötigen Einzelgutachten jedoch oft über viele Monate hin und verteuern jedes Pilotprojekt erheblich.',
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
              de: 'Prozess-Brücke („Auf diese Weise …“)',
              en: 'Process-result connector check',
              ne: 'प्रक्रिया-परिणाम जडान जाँच',
            },
            evidence: 'dass bereits die nächste Lage aufgebracht werden kann. [10] Während Passanten am Bauzaun meist ungläubig zusehen, testen Bauunternehmen damit eine Methode, die den klassischen Rohbau deutlich beschleunigen könnte.',
            explain: {
              en: 'Sentence d (“Auf diese Weise wachsen die Außen- und Innenwände … in kaum mehr als hundert Stunden”) links layer-by-layer printing directly to speeding up the structural shell.',
              ne: 'वाक्य d (“Auf diese Weise …”) ले तह-तह प्रिन्ट हुने प्रक्रियालाई १०० घण्टामै भुइँतलाको भित्ता उठ्ने र निर्माण छिटो हुने कुरासँग जोड्छ।',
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
              de: 'Rückbezug-Anker („dieser Lücke“)',
              en: 'Pronoun-reference anchor',
              ne: '“dieser Lücke” संकेत मिलान',
            },
            evidence: 'während gleichzeitig bezahlbarer Wohnraum in vielen Städten fehlt. [11] Die Maschine übernimmt das gleichförmige Auftragen schwerer Schichten',
            explain: {
              en: 'Sentence a (“dieser Lücke zwischen fehlendem Personal und wachsendem Wohnungsbedarf”) picks up both halves of the prior sentence and introduces the automated printer.',
              ne: 'वाक्य a ले अघिल्लो वाक्यका दुवै समस्या (कामदार अभाव र आवास खाँचो) समातेर स्वचालित प्रिन्टरको भूमिका जोड्छ।',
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
            answer: 'f',
            trapTag: {
              de: 'Zwischenschritt-Verweis („dieser aufwendige Zwischenschritt“)',
              en: 'Demonstrative-noun anchor',
              ne: '“dieser Zwischenschritt” सन्दर्भ मिलान',
            },
            evidence: 'weil Zimmerleute dafür einmalige Holzschalungen anfertigen müssen. [12] Ob eine Wand gerade verläuft oder sanft gebogen ist, macht für den computergesteuerten Druckarm preislich kaum noch einen Unterschied.',
            explain: {
              en: '“dieser aufwendige Zwischenschritt” in sentence f refers directly back to building single-use wooden formwork, explaining why curved walls cost no more for the print arm.',
              ne: 'वाक्य f को “dieser aufwendige Zwischenschritt” ले काठको फर्मा बनाउने झन्झट हटाउने कुरा गर्छ, जसले घुमाउरो भित्ता सस्तो पर्ने कारण खोल्छ।',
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
              de: 'Zwar-Kontrast-Kette',
              en: 'Concession-contrast chain',
              ne: '“Zwar …” पछि आउने विपरीत तर्क जाँच',
            },
            evidence: 'Zwar landet auf einer Druckbaustelle wesentlich weniger Bauschutt im Container ... [13] Erst wenn Lehm, recycelter Abbruchbeton oder kalkarme Bindemittel im großen Maßstab druckbar werden',
            explain: {
              en: 'The prior sentence opens with “Zwar” (less waste); sentence c delivers the counterweight (high cement share hurts CO₂ emissions), setting up the need for clay and recycled binders.',
              ne: 'अघिल्लो वाक्य “Zwar” बाट सुरु हुन्छ; वाक्य c ले सिमेन्ट धेरै हुँदा कार्बन उत्सर्जन बढ्ने अर्को पाटो ल्याउँछ र माटो/रिसाइकल सामग्रीको आवश्यकता जोड्छ।',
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
              de: 'Ursache-Wirkung-Brücke („jedoch … deshalb“)',
              en: 'Problem-to-policy bridge',
              ne: 'समस्या-समाधान पुल जाँच',
            },
            evidence: 'weshalb neue Baustoffe streng geprüft werden. [14] Mehrere Bundesländer arbeiten deshalb an vereinfachten Typenzulassungen',
            explain: {
              en: 'Sentence h explains the bottleneck (months-long individual expert reports making pilot builds expensive for mid-sized firms), directly motivating “deshalb … vereinfachten Typenzulassungen”.',
              ne: 'वाक्य h ले महिनौँ लाग्ने छुट्टै जाँचले साना कम्पनीलाई खर्चिलो बनाएको समस्या देखाउँछ, जसको सिधा प्रतिक्रिया “deshalb” बाट आउने सरल अनुमति हो।',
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
            answer: 'e',
            trapTag: {
              de: 'Ablenker-Ausschluss (b & g)',
              en: 'Off-topic distractor elimination',
              ne: 'बाहिरका वाक्य (b र g) हटाउने जाँच',
            },
            evidence: 'Stromleitungen, Heizungsrohre, Dämmstoffe und Fenster müssen millimetergenau in die entstehenden Strukturen integriert werden. [15] Wer den 3D-Druck als Ergänzung statt als Ersatz traditioneller Handwerkskunst begreift',
            explain: {
              en: 'Sentence e ties wiring, pipes, and windows directly to electricians, plumbers, and carpenters, leading into the conclusion about complementing craft skills. Sentences b (hobby plastic printers) and g (19th-century brick kilns) do not fit anywhere.',
              ne: 'वाक्य e ले बिजुली, पाइप र झ्यालका लागि इलेक्ट्रिसियन, प्लम्बर र सिकर्मी अनिवार्य भएको निष्कर्ष दिँदै अन्तिम वाक्यसँग जोड्छ। वाक्य b र g अप्रासंगिक जाल हुन्।',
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
          'Sie lesen in einer überregionalen Wirtschaftszeitung einen Artikel über Sozialunternehmen (Social Entrepreneurship) in Deutschland. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Sinn statt schneller Exit: Warum Social Entrepreneurship die Gründerszene verändert',
            subhead: 'Immer mehr junge Teams verbinden wirtschaftliche Tragfähigkeit mit messbarer gesellschaftlicher Wirkung – stoßen dabei aber auf alte Strukturen',
            paragraphs: [
              {
                de: 'Jahrelang kannte die Gründerszene vor allem ein klares Erfolgsrezept: rasch wachsen, Marktanteile erobern und das junge Unternehmen nach wenigen Jahren gewinnbringend an einen Konzern verkaufen. Inzwischen wächst jedoch eine Generation von Gründerinnen heran, die das Ziel umdreht. Bei sogenannten Sozialunternehmen steht nicht die kurzfristige Rendite privater Anteilseigner im Mittelpunkt, sondern die Lösung konkreter ökologischer oder sozialer Missstände – allerdings nicht über Spenden oder staatliche Almosen, sondern über ein tragfähiges, selbstfinanziertes Geschäftsmodell am Markt.',
                marks: [
                  ['die Lösung konkreter ökologischer oder sozialer Missstände', 'answer'],
                  ['nicht über Spenden oder staatliche Almosen', 'trap'],
                  ['sondern über ein tragfähiges, selbstfinanziertes Geschäftsmodell am Markt', 'answer'],
                ],
              },
              {
                de: 'Genau dieser doppelte Anspruch sorgt in der Praxis für ein hartnäckiges Finanzierungsproblem. Herkömmliche Risikokapitalfonds erwarten meist eine Verzehnfachung ihres Einsatzes innerhalb von fünf bis sieben Jahren und drängen Gründerteams oft dazu, soziale Qualitätsstandards zugunsten schneller Expansion abzuschwächen. Spezialisierte Wirkungs-Investoren akzeptieren zwar moderatere finanzielle Erträge, verlangen dafür aber präzise, regelmäßig überprüfte Nachweise darüber, wie viel Abfall tatsächlich vermieden oder wie viele Benachteiligte dauerhaft in Arbeit gebracht wurden.',
                marks: [
                  ['erwarten meist eine Verzehnfachung ihres Einsatzes innerhalb von fünf bis sieben Jahren', 'clue'],
                  ['akzeptieren zwar moderatere finanzielle Erträge, verlangen dafür aber präzise, regelmäßig überprüfte Nachweise', 'answer'],
                ],
              },
              {
                de: 'Dass sich Wirkung und wirtschaftliche Disziplin dennoch verbinden lassen, zeigt das Leipziger Start-up „KreisRechner“. Das zwölfköpfige Team übernimmt ausgemusterte Business-Notebooks großer Versicherungen, tauscht Verschleißteile in der eigenen Werkstatt aus und vermietet die generalüberholten Geräte günstig an Schulen und gemeinnützige Bildungsprojekte. Obwohl der reine Einzelverkauf an Privatkunden kaum Kostendeckung brachte, schreibt das Unternehmen seit zwei Jahren schwarze Zahlen – vor allem dank mehrjähriger Wartungs- und Serviceverträge mit kommunalen Schulträgern.',
                marks: [
                  ['Obwohl der reine Einzelverkauf an Privatkunden kaum Kostendeckung brachte', 'trap'],
                  ['schreibt das Unternehmen seit zwei Jahren schwarze Zahlen – vor allem dank mehrjähriger Wartungs- und Serviceverträge mit kommunalen Schulträgern', 'answer'],
                ],
              },
              {
                de: 'Die wachsende Popularität des Begriffs ruft jedoch auch skeptische Ökonomen auf den Plan. Ihre Kritik zielt keineswegs gegen unternehmerisches Engagement für Klima oder Bildung, sondern gegen fehlende verbindliche Prüfstandards. Da die Bezeichnung „soziales Start-up“ rechtlich nicht geschützt ist, schmücken sich manche Anbieter mit grünen Versprechen in der Werbung, obwohl ihr eigentlicher Beitrag marginal bleibt – ein Phänomen, das Fachleute als „Impact-Washing“ bezeichnen und das ehrlichen Pionieren das Vertrauen der Kundschaft kostet.',
                marks: [
                  ['zielt keineswegs gegen unternehmerisches Engagement für Klima oder Bildung', 'trap'],
                  ['Da die Bezeichnung „soziales Start-up“ rechtlich nicht geschützt ist, schmücken sich manche Anbieter mit grünen Versprechen in der Werbung, obwohl ihr eigentlicher Beitrag marginal bleibt', 'answer'],
                ],
              },
              {
                de: 'Abhilfe versprechen sich viele Verbände von einer neuen Rechtsform mit gebundenem Vermögen, über die derzeit in Politik und Wirtschaft intensiv gestritten wird. Nach diesem Konzept behalten Gründerinnen volle unternehmerische Entscheidungsfreiheit im Tagesgeschäft, legen aber unwiderruflich fest, dass Unternehmensgewinne dauerhaft dem festgelegten Zweck dienen und die Firma nicht später als Spekulationsobjekt weiterverkauft werden kann. Kritiker warnen vor Missbrauchsrisiken bei der Erbschaftsteuer, Befürworter sehen darin dagegen den dringend benötigten Schutz vor kurzfristigen Übernahmen.',
                marks: [
                  ['behalten Gründerinnen volle unternehmerische Entscheidungsfreiheit im Tagesgeschäft, legen aber unwiderruflich fest, dass Unternehmensgewinne dauerhaft dem festgelegten Zweck dienen', 'answer'],
                  ['Kritiker warnen vor Missbrauchsrisiken bei der Erbschaftsteuer', 'trap'],
                ],
              },
              {
                de: 'Ein realistischer Blick bewahrt am Ende vor beiden Extremen: Weder werden gemeinwohlorientierte Start-ups einen leistungsfähigen Sozialstaat ersetzen, noch handelt es sich bloß um eine kurzlebige Mode idealistischer Studierender. Wenn Politik klare Transparenzregeln schafft und öffentliche Einkäufer Nachhaltigkeit ernsthaft belohnen, können diese jungen Betriebe zu wichtigen Taktgebern werden, die auch etablierte Konzerne zum Umdenken zwingen.',
                marks: [
                  ['Weder werden gemeinwohlorientierte Start-ups einen leistungsfähigen Sozialstaat ersetzen', 'trap'],
                  ['können diese jungen Betriebe zu wichtigen Taktgebern werden, die auch etablierte Konzerne zum Umdenken zwingen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Was kennzeichnet laut dem ersten Absatz ein echtes Sozialunternehmen?',
            options: [
              { key: 'a', label: 'a', text: 'Es finanziert seine sozialen Projekte überwiegend aus privaten Spenden.' },
              { key: 'b', label: 'b', text: 'Es löst gesellschaftliche Probleme mithilfe eines selbsttragenden Geschäftsmodells.' },
              { key: 'c', label: 'c', text: 'Es strebt innerhalb weniger Jahre einen möglichst lukrativen Verkauf an Konzerne an.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kontrast-Abgrenzung („nicht … sondern“)',
              en: '“Not X, rather Y” contrast check',
              ne: '“होइन … बरु” विपरीत संरचना जाँच',
            },
            evidence: 'die Lösung konkreter ökologischer oder sozialer Missstände – allerdings nicht über Spenden oder staatliche Almosen, sondern über ein tragfähiges, selbstfinanziertes Geschäftsmodell am Markt.',
            explain: {
              en: 'Fast corporate exits are the old startup model (c), and reliance on donations is explicitly ruled out (a). Social enterprises tackle social/ecological gaps through a self-sustaining market model.',
              ne: 'ठूलो कम्पनीलाई बेच्ने पुरानो तरिका हो र चन्दाको भर पर्ने कुरा पनि पाठले काटेको छ। सामाजिक उद्यमले बजारमै टिक्ने आफ्नै व्यवसायबाट सामाजिक समस्या हल गर्छ।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Was verlangen spezialisierte Wirkungs-Investoren im Gegenzug für moderatere Renditeerwartungen?',
            options: [
              { key: 'a', label: 'a', text: 'Eine Verzehnfachung des eingesetzten Kapitals binnen fünf Jahren.' },
              { key: 'b', label: 'b', text: 'Den Verzicht auf soziale Qualitätsstandards während der Wachstumsphase.' },
              { key: 'c', label: 'c', text: 'Regelmäßige, genau überprüfbare Belege für die erzielte Wirkung.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Investorentyp-Verwechslung',
              en: 'Investor-type swap trap',
              ne: 'लगानीकर्ताको प्रकार साट्ने जाल',
            },
            evidence: 'Spezialisierte Wirkungs-Investoren akzeptieren zwar moderatere finanzielle Erträge, verlangen dafür aber präzise, regelmäßig überprüfte Nachweise darüber, wie viel Abfall tatsächlich vermieden oder wie viele Benachteiligte dauerhaft in Arbeit gebracht wurden.',
            explain: {
              en: 'Tenfold returns and cutting standards come from conventional VCs (a, b). Impact investors accept modest returns only in exchange for verified, measurable impact reports.',
              ne: 'दश गुणा नाफा र सामाजिक मापदण्ड घटाउने दबाब सामान्य लगानीकर्ताको हो। इम्प्याक्ट लगानीकर्ताले कम नाफा सहे पनि स्पष्ट प्रमाणित सामाजिक प्रभावको हिसाब माग्छन्।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Wodurch erzielt das Leipziger Start-up „KreisRechner“ inzwischen stabile Gewinne?',
            options: [
              { key: 'a', label: 'a', text: 'Vor allem durch langfristige Service- und Wartungsverträge mit Schulträgern.' },
              { key: 'b', label: 'b', text: 'Durch den direkten Verkauf einzelner Laptops an Privatpersonen.' },
              { key: 'c', label: 'c', text: 'Durch den Weiterverkauf fabrikneuer Geräte an große Versicherungen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Obwohl-Falle',
              en: '“Although” concession trap',
              ne: '“Obwohl” बाट सुरु हुने जाल',
            },
            evidence: 'Obwohl der reine Einzelverkauf an Privatkunden kaum Kostendeckung brachte, schreibt das Unternehmen seit zwei Jahren schwarze Zahlen – vor allem dank mehrjähriger Wartungs- und Serviceverträge mit kommunalen Schulträgern.',
            explain: {
              en: 'Direct retail to individuals barely covered costs (“Obwohl … kaum”), and insurance firms are the source of used laptops. Multi-year municipal school service contracts made them profitable.',
              ne: 'व्यक्तिगत बिक्रीले खर्चसमेत धान्दैनथ्यो। नगरका स्कुलहरूसँगको बहुवर्षीय मर्मत र सेवा सम्झौताले नै कम्पनी नाफामा गएको हो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Was kritisieren skeptische Wirtschaftsfachleute im Zusammenhang mit „Impact-Washing“?',
            options: [
              { key: 'a', label: 'a', text: 'Dass sich Unternehmer überhaupt für Umwelt- und Bildungsziele engagieren.' },
              { key: 'b', label: 'b', text: 'Dass ungeschützte soziale Werbeversprechen mangels Prüfstandards missbraucht werden.' },
              { key: 'c', label: 'c', text: 'Dass strenge gesetzliche Kontrollen ehrliche Gründer aus dem Markt drängen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Keineswegs-gegen-vs.-Sondern-Falle',
              en: '“Not against X, rather Y” trap',
              ne: 'आलोचनाको सही निशाना छुट्याउने जाल',
            },
            evidence: 'Da die Bezeichnung „soziales Start-up“ rechtlich nicht geschützt ist, schmücken sich manche Anbieter mit grünen Versprechen in der Werbung, obwohl ihr eigentlicher Beitrag marginal bleibt',
            explain: {
              en: 'Economists aren’t against social engagement (“keineswegs gegen”). They criticize the lack of binding checks allowing firms to advertise unprotected “social” claims with minimal real impact.',
              ne: 'अर्थशास्त्रीहरू सामाजिक कामको विरोधी होइनन्; कानुनी संरक्षण र जाँच नहुँदा नाममात्रको हरित प्रचार गरेर ग्राहक झुक्याउने प्रवृत्तिप्रति उनीहरूको आपत्ति हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Was ist der Kerngedanke der diskutierten Rechtsform mit gebundenem Vermögen?',
            options: [
              { key: 'a', label: 'a', text: 'Staatliche Behörden übernehmen vollständig die Leitung des Tagesgeschäfts.' },
              { key: 'b', label: 'b', text: 'Gründerinnen müssen auf jede unternehmerische Entscheidungsfreiheit verzichten.' },
              { key: 'c', label: 'c', text: 'Die Leitung bleibt frei, doch Gewinne bleiben dauerhaft an den Zweck gebunden.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Freiheit-vs.-Bindung-Balance',
              en: 'Freedom vs. asset-lock precision',
              ne: 'स्वतन्त्रता र नाफा-बन्धन छुट्याउने',
            },
            evidence: 'Nach diesem Konzept behalten Gründerinnen volle unternehmerische Entscheidungsfreiheit im Tagesgeschäft, legen aber unwiderruflich fest, dass Unternehmensgewinne dauerhaft dem festgelegten Zweck dienen und die Firma nicht später als Spekulationsobjekt weiterverkauft werden kann.',
            explain: {
              en: 'Founders retain full day-to-day managerial autonomy, while legally locking profits to the company’s mission and blocking speculative resale.',
              ne: 'संस्थापकसँग दैनिक व्यापार चलाउने पूरा स्वतन्त्रता रहन्छ, तर नाफा सधैँका लागि तय गरिएको सामाजिक उद्देश्यमै बाँधिरहन्छ र सट्टेबाजीमा बेच्न पाइँदैन।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Zu welchem Urteil kommt der Artikel im Schlussabsatz?',
            options: [
              { key: 'a', label: 'a', text: 'Mit klaren Regeln können Sozialunternehmen auch große Konzerne zum Umdenken bewegen.' },
              { key: 'b', label: 'b', text: 'Sozialunternehmen werden den klassischen Sozialstaat schon bald überflüssig machen.' },
              { key: 'c', label: 'c', text: 'Das gesamte Modell ist vor allem eine vorübergehende Mode unter Studierenden.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Weder-noch-Extremfalle',
              en: 'Neither-nor extreme-rejection trap',
              ne: '“Weder … noch” अतिवाद अस्वीकार जाल',
            },
            evidence: 'Wenn Politik klare Transparenzregeln schafft und öffentliche Einkäufer Nachhaltigkeit ernsthaft belohnen, können diese jungen Betriebe zu wichtigen Taktgebern werden, die auch etablierte Konzerne zum Umdenken zwingen.',
            explain: {
              en: 'Both replacing the welfare state (b) and dismissing it as a student fad (c) are explicitly rejected (“Weder … noch”). With transparency rules and sustainable public procurement, they can nudge established corporations to change.',
              ne: 'सामाजिक राज्य विस्थापन गर्ने वा विद्यार्थीको रहर मात्र भन्ने दुवै अतिवाद अस्वीकार गर्दै, स्पष्ट पारदर्शी नियम बने ठूला कम्पनीलाई समेत सुध्रन प्रेरित गर्न सक्ने निष्कर्ष छ।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Scheitern als Chance – braucht Deutschland eine neue Fehlerkultur beim Gründen?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag c).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand beschreibt, wie das Scheitern der ersten Geschäftsidee direkt zum Erfolg des zweiten Unternehmens beitrug.',
          options: [],
          answer: 'c (Steffi, 29)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Scheitern als Chance – braucht Deutschland eine neue Fehlerkultur?',
            cards: [
              {
                key: 'a',
                title: 'Marlene (34)',
                meta: 'Kommentar a',
                de: 'Ich finde offene Erfahrungsberichte über gescheiterte Gründungen extrem wertvoll. Wenn ehemalige Gründer sachlich erklären, welche Kalkulationsfehler oder falschen Lieferverträge sie in die Krise geführt haben, ersparen sie der nächsten Generation genau dieselben kostspieligen Anfängerfehler. Solches ehrliche Praxiswissen steht in keinem Lehrbuch.',
                marks: [
                  ['welche Kalkulationsfehler oder falschen Lieferverträge sie in die Krise geführt haben', 'clue'],
                  ['ersparen sie der nächsten Generation genau dieselben kostspieligen Anfängerfehler', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Oskar (48)',
                meta: 'Kommentar b',
                de: 'Mir geht das modische Feiern des Scheiterns auf bunten Start-up-Bühnen entschieden zu weit. Wer eine Insolvenz beklatscht wie einen sportlichen Rekord, vergisst oft, dass hinter jeder Pleite echte Lieferanten auf unbezahlten Rechnungen sitzen bleiben und Angestellte über Nacht ihren Arbeitsplatz verlieren. Aus Fehlern lernen ja – aber bitte, ohne sie zu verharmlosen.',
                marks: [
                  ['das modische Feiern des Scheiterns auf bunten Start-up-Bühnen entschieden zu weit', 'clue'],
                  ['dass hinter jeder Pleite echte Lieferanten auf unbezahlten Rechnungen sitzen bleiben und Angestellte über Nacht ihren Arbeitsplatz verlieren', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Steffi (29)',
                meta: 'Kommentar c · Beispiel (0)',
                de: 'Mein erstes Food-Start-up musste ich nach anderthalb Jahren schließen, weil unsere Lieferlogistik viel zu teuer war. Ohne diese bittere Lektion hätte ich bei meinem zweiten Betrieb nie so konsequent auf einfache Abläufe und direkte Kundenbefragungen geachtet – heute schreiben wir stabile Gewinne.',
                marks: [
                  ['Ohne diese bittere Lektion hätte ich bei meinem zweiten Betrieb nie so konsequent auf einfache Abläufe', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Kamil (22)',
                meta: 'Kommentar d',
                de: 'Eine echte Veränderung beginnt nicht erst bei der Firmengründung, sondern schon im Klassenzimmer. Wer zwölf Jahre lang erlebt, dass jeder kleine Fehler rot angestrichen wird und nur fehlerfreies Auswendiglernen Bestnoten bringt, traut sich als Erwachsener kaum noch ein mutiges eigenes Experiment zu. Unsere Schulen müssten kreatives Ausprobieren viel stärker belohnen.',
                marks: [
                  ['beginnt nicht erst bei der Firmengründung, sondern schon im Klassenzimmer', 'clue'],
                  ['Unsere Schulen müssten kreatives Ausprobieren viel stärker belohnen', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Dr. Petra Weiss (55)',
                meta: 'Kommentar e',
                de: 'Viele diskutieren bloß über das Image von Gescheiterten in der Nachbarschaft, übersehen aber die eigentliche Hürde im Rechtssystem. Selbst wenn jemand völlig unverschuldet eine Firma schließen muss, blockieren langjährige Einträge bei Auskunfteien und strenge Bankregeln jahrelang jeden fairen Neustart. Ohne einfachere Zweite-Chance-Regeln im Insolvenzrecht bleiben schöne Reden wirkungslos.',
                marks: [
                  ['übersehen aber die eigentliche Hürde im Rechtssystem', 'clue'],
                  ['blockieren langjährige Einträge bei Auskunfteien und strenge Bankregeln jahrelang jeden fairen Neustart', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Jochen (51)',
                meta: 'Kommentar f',
                de: 'In meiner Branche als Sicherheitsingenieur in einem Chemiewerk kann ich mit dem Motto „Einfach mal Fehler machen“ absolut nichts anfangen. Dort müssen strenge Checklisten und Wartungsprotokolle zu hundert Prozent sitzen, weil selbst eine winzige Nachlässigkeit Gesundheit und Menschenleben gefährden würde.',
                marks: [
                  ['Sicherheitsingenieur in einem Chemiewerk', 'trap'],
                  ['weil selbst eine winzige Nachlässigkeit Gesundheit und Menschenleben gefährden würde', 'trap'],
                ],
              },
              {
                key: 'g',
                title: 'Sina (31)',
                meta: 'Kommentar g',
                de: 'Mich nervt die Doppelmoral mancher Geldgeber. In Interviews und Podcasts loben sie ständig mutiges Risiko und amerikanische Aufbruchsstimmung. Sobald man aber tatsächlich ein neuartiges Konzept präsentiert, das noch kein sicheres Vorbild besitzt, ziehen dieselben Investoren sofort zurück und finanzieren lieber den zehnten sicheren Abklatsch einer bekannten App.',
                marks: [
                  ['In Interviews und Podcasts loben sie ständig mutiges Risiko', 'clue'],
                  ['ziehen dieselben Investoren sofort zurück und finanzieren lieber den zehnten sicheren Abklatsch einer bekannten App', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Nils (39)',
                meta: 'Kommentar h',
                de: 'In unserer kleinen Elektronik-Werkstatt halten wir jeden Freitag eine kurze Fehlerrunde ab, bei der niemand für ein Missgeschick bloßgestellt wird. Seit wir offen besprechen, warum eine Schaltung nicht geklappt hat, entdecken wir Schwachstellen Monate früher und entwickeln neue Prototypen spürbar zügiger als früher.',
                marks: [
                  ['halten wir jeden Freitag eine kurze Fehlerrunde ab, bei der niemand für ein Missgeschick bloßgestellt wird', 'answer'],
                  ['entwickeln neue Prototypen spürbar zügiger als früher', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer warnt davor, Pleiten öffentlich zu bejubeln und dabei die finanziellen Folgen für Beschäftigte und Lieferanten auszublenden?',
            options: [
              { key: 'a', label: 'a', text: 'Marlene' },
              { key: 'b', label: 'b', text: 'Oskar' },
              { key: 'c', label: 'c', text: 'Steffi' },
              { key: 'd', label: 'd', text: 'Kamil' },
              { key: 'e', label: 'e', text: 'Dr. Petra Weiss' },
              { key: 'f', label: 'f', text: 'Jochen' },
              { key: 'g', label: 'g', text: 'Sina' },
              { key: 'h', label: 'h', text: 'Nils' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kritik-Unterschied (b vs. f)',
              en: 'Criticism-angle split (bankruptcy vs. factory safety)',
              ne: 'आलोचनाको फरक विषय छुट्याउने (टाट पल्टनु बनाम सुरक्षा)',
            },
            evidence: 'Wer eine Insolvenz beklatscht wie einen sportlichen Rekord, vergisst oft, dass hinter jeder Pleite echte Lieferanten auf unbezahlten Rechnungen sitzen bleiben und Angestellte über Nacht ihren Arbeitsplatz verlieren.',
            explain: {
              en: 'Oskar (b) criticizes applauding business failures on startup stages while ignoring unpaid suppliers and employees who lose their jobs.',
              ne: 'Oskar (b) ले मञ्चमा असफलताको ताली बजाउँदा पैसा नपाउने आपूर्तिकर्ता र जागिर गुमाउने कर्मचारीको पीडा बिर्सिनु हुँदैन भन्छन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer sieht gesetzliche und finanzielle Hürden bei einem Neustart als größeres Problem als bloße gesellschaftliche Vorurteile?',
            options: [
              { key: 'a', label: 'a', text: 'Marlene' },
              { key: 'b', label: 'b', text: 'Oskar' },
              { key: 'c', label: 'c', text: 'Steffi' },
              { key: 'd', label: 'd', text: 'Kamil' },
              { key: 'e', label: 'e', text: 'Dr. Petra Weiss' },
              { key: 'f', label: 'f', text: 'Jochen' },
              { key: 'g', label: 'g', text: 'Sina' },
              { key: 'h', label: 'h', text: 'Nils' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Insolvenz-Stichwort-Falle (b vs. e)',
              en: 'Shared-keyword split (insolvency)',
              ne: '“Insolvenz” शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'Viele diskutieren bloß über das Image von Gescheiterten in der Nachbarschaft, übersehen aber die eigentliche Hürde im Rechtssystem. ... blockieren langjährige Einträge bei Auskunfteien und strenge Bankregeln jahrelang jeden fairen Neustart.',
            explain: {
              en: 'Dr. Petra Weiss (e) argues that credit-bureau records, strict bank rules, and insolvency law block honest second starts far more than neighborhood stigma.',
              ne: 'Dr. Petra Weiss (e) ले छिमेकीको कुराभन्दा कानुनी झन्झट, क्रेडिट रेकर्ड र कडा बैंक नियमले नयाँ सुरुवात रोकिरहेको बताउँछिन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer schätzt ehrliche Rückblicke auf gescheiterte Firmen, weil neue Teams dadurch teure Fehler vermeiden können?',
            options: [
              { key: 'a', label: 'a', text: 'Marlene' },
              { key: 'b', label: 'b', text: 'Oskar' },
              { key: 'c', label: 'c', text: 'Steffi' },
              { key: 'd', label: 'd', text: 'Kamil' },
              { key: 'e', label: 'e', text: 'Dr. Petra Weiss' },
              { key: 'f', label: 'f', text: 'Jochen' },
              { key: 'g', label: 'g', text: 'Sina' },
              { key: 'h', label: 'h', text: 'Nils' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Eigenes-vs.-Fremdes-Lernen (a vs. c)',
              en: 'Helping newcomers vs. own second try',
              ne: 'अरूलाई बचाउने र आफैँ सिक्ने बीचको फरक',
            },
            evidence: 'Wenn ehemalige Gründer sachlich erklären, welche Kalkulationsfehler oder falschen Lieferverträge sie in die Krise geführt haben, ersparen sie der nächsten Generation genau dieselben kostspieligen Anfängerfehler.',
            explain: {
              en: 'Marlene (a) highlights that factual accounts of pricing or supplier mistakes save the next wave of founders from repeating the same expensive blunders.',
              ne: 'Marlene (a) ले पुराना संस्थापकले हिसाबकिताब र सम्झौताका गल्ती खुलेर बताउँदा नयाँ पुस्ताले त्यही महँगो गल्ती दोहोर्‍याउनु नपर्ने बताउँछिन्।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer nutzt regelmäßige, angstfreie Auswertungen im eigenen Betrieb, um Produkte schneller zu verbessern?',
            options: [
              { key: 'a', label: 'a', text: 'Marlene' },
              { key: 'b', label: 'b', text: 'Oskar' },
              { key: 'c', label: 'c', text: 'Steffi' },
              { key: 'd', label: 'd', text: 'Kamil' },
              { key: 'e', label: 'e', text: 'Dr. Petra Weiss' },
              { key: 'f', label: 'f', text: 'Jochen' },
              { key: 'g', label: 'g', text: 'Sina' },
              { key: 'h', label: 'h', text: 'Nils' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Werkstatt-Routine-Zuordnung',
              en: 'Internal-team practice match',
              ne: 'कार्यालयभित्रको अभ्यास चिन्ने',
            },
            evidence: 'halten wir jeden Freitag eine kurze Fehlerrunde ab, bei der niemand für ein Missgeschick bloßgestellt wird. ... entdecken wir Schwachstellen Monate früher und entwickeln neue Prototypen spürbar zügiger als früher.',
            explain: {
              en: 'Nils (h) runs blame-free Friday error reviews in his electronics workshop, catching weak spots months earlier and building prototypes noticeably faster.',
              ne: 'Nils (h) को इलेक्ट्रोनिक्स कार्यशालामा हरेक शुक्रबार कसैलाई दोष नदिई गल्ती समीक्षा गरिन्छ, जसले प्रोटोटाइप छिटो सुधार्न मद्दत गर्छ।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer fordert, dass bereits im Schulsystem mehr Mut zum kreativen Ausprobieren gefördert wird?',
            options: [
              { key: 'a', label: 'a', text: 'Marlene' },
              { key: 'b', label: 'b', text: 'Oskar' },
              { key: 'c', label: 'c', text: 'Steffi' },
              { key: 'd', label: 'd', text: 'Kamil' },
              { key: 'e', label: 'e', text: 'Dr. Petra Weiss' },
              { key: 'f', label: 'f', text: 'Jochen' },
              { key: 'g', label: 'g', text: 'Sina' },
              { key: 'h', label: 'h', text: 'Nils' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Bildungs-Perspektive',
              en: 'School-origin perspective check',
              ne: 'स्कुले शिक्षाको दृष्टिकोण चिन्ने',
            },
            evidence: 'Eine echte Veränderung beginnt nicht erst bei der Firmengründung, sondern schon im Klassenzimmer. ... Unsere Schulen müssten kreatives Ausprobieren viel stärker belohnen.',
            explain: {
              en: 'Kamil (d) traces fear of failure back to red marks and rote memorization in school, urging schools to reward creative experimentation much more.',
              ne: 'Kamil (d) ले सानोमा गल्तीमा रातो घेरा लाग्ने स्कुले चलनले जोखिम लिने आँट मार्ने भन्दै स्कुलबाटै सिर्जनात्मक प्रयोगलाई प्रोत्साहन गर्नुपर्ने बताउँछन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer wirft Kapitalgebern Widersprüchlichkeit zwischen mutigen öffentlichen Aussagen und vorsichtigen Entscheidungen vor?',
            options: [
              { key: 'a', label: 'a', text: 'Marlene' },
              { key: 'b', label: 'b', text: 'Oskar' },
              { key: 'c', label: 'c', text: 'Steffi' },
              { key: 'd', label: 'd', text: 'Kamil' },
              { key: 'e', label: 'e', text: 'Dr. Petra Weiss' },
              { key: 'f', label: 'f', text: 'Jochen' },
              { key: 'g', label: 'g', text: 'Sina' },
              { key: 'h', label: 'h', text: 'Nils' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Ablenker-Ausschluss (Jochen f)',
              en: 'Distractor check (Jochen f)',
              ne: 'प्रसंगबाहिरको कमेन्ट (f) बाट जोगिने',
            },
            evidence: 'Mich nervt die Doppelmoral mancher Geldgeber. In Interviews und Podcasts loben sie ständig mutiges Risiko ... ziehen dieselben Investoren sofort zurück und finanzieren lieber den zehnten sicheren Abklatsch einer bekannten App.',
            explain: {
              en: 'Sina (g) calls out investors who praise bold risk on podcasts yet back safe copycat apps in real life. (Jochen f is the unused distractor about chemical-plant safety checklists.)',
              ne: 'Sina (g) ले पडकास्टमा साहसी जोखिमको तारिफ गर्ने तर व्यवहारमा सुरक्षित नक्कल एपमा मात्र पैसा हाल्ने लगानीकर्ताको दोहोरो चरित्रको आलोचना गर्छिन्। (Jochen f केमिकल कारखानाको सुरक्षा नियमबारे बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus der Nutzungs- und Hausordnung des Städtischen Gründungszentrums „Werkhof Nord“. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Nutzungs- und Hausordnung des Städtischen Gründungszentrums „Werkhof Nord“ (Auszug)',
            subhead: 'Verbindliche Bestimmungen für eingemietete Start-ups, Werkstattteams und Gäste',
            paragraphs: [
              {
                de: '(28) · Der Zugang zu den Laserschneidern, Metallfräsen und industriellen 3D-Druckern im Erdgeschoss setzt den erfolgreichen Abschluss einer einmaligen technischen Sicherheitsunterweisung voraus. Während des laufenden Betriebs sind Schutzbrille sowie geschlossenes Schuhwerk verpflichtend zu tragen. Aus versicherungsrechtlichen Gründen dürfen schwere Bearbeitungsmaschinen nach zwanzig Uhr ausschließlich im Zweipersonenbetrieb bedient werden; nach Arbeitsende sind Späne, Materialreste und Werkzeuge unverzüglich zu reinigen und geordnet zurückzulegen.',
                marks: [
                  ['erfolgreichen Abschluss einer einmaligen technischen Sicherheitsunterweisung voraus', 'answer'],
                  ['Schutzbrille sowie geschlossenes Schuhwerk verpflichtend zu tragen', 'answer'],
                  ['ausschließlich im Zweipersonenbetrieb bedient werden', 'clue'],
                  ['Späne, Materialreste und Werkzeuge unverzüglich zu reinigen', 'clue'],
                ],
              },
              {
                de: '(29) · Um regelmäßig neuen Gründerteams vergünstigte Räume anbieten zu können, ist die geförderte Nutzung von Teambüros und festen Werkstattplätzen grundsätzlich auf höchstens sechsunddreißig Monate begrenzt. Eine ordentliche Kündigung ist beiderseits mit einer Frist von sechs Wochen zum jeweiligen Quartalsende schriftlich möglich. Die entgeltliche oder unentgeltliche Weitergabe von Schlüsseln, Arbeitsplätzen oder Teilflächen an fremde Firmen ohne vorherige schriftliche Genehmigung der Zentrumsleitung ist strengstens untersagt.',
                marks: [
                  ['grundsätzlich auf höchstens sechsunddreißig Monate begrenzt', 'answer'],
                  ['Kündigung ist beiderseits mit einer Frist von sechs Wochen zum jeweiligen Quartalsende schriftlich möglich', 'answer'],
                  ['Weitergabe von Schlüsseln, Arbeitsplätzen oder Teilflächen an fremde Firmen ohne vorherige schriftliche Genehmigung der Zentrumsleitung ist strengstens untersagt', 'answer'],
                ],
              },
              {
                de: '(30) · Der große Lichthof mit Beamer- und Tontechnik steht eingemieteten Teams für Investoren-Pitches, Produktvorstellungen und Workshops zur Verfügung und muss mindestens vierzehn Tage vorab über das digitale Buchungsportal reserviert werden. Eine kostenfreie Stornierung ist bis zu zweiundsiebzig Stunden vor Veranstaltungsbeginn zulässig. Nach zweiundzwanzig Uhr ist mit Rücksicht auf die angrenzende Wohnbebauung Zimmerlautstärke einzuhalten; sämtliche Catering-Abfälle sind vollständig zu entsorgen und der Raum besenrein zu übergeben.',
                marks: [
                  ['für Investoren-Pitches, Produktvorstellungen und Workshops zur Verfügung', 'answer'],
                  ['mindestens vierzehn Tage vorab über das digitale Buchungsportal reserviert werden', 'answer'],
                  ['Catering-Abfälle sind vollständig zu entsorgen und der Raum besenrein zu übergeben', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Öffnungszeiten und Preisliste der hauseigenen Kantine' },
              { key: 'b', de: 'Mietdauer, Kündigungsfristen und Verbot der Untervermietung' },
              { key: 'c', de: 'Datenschutz und Wartungszeiten im zentralen Glasfasernetz' },
              { key: 'd', de: 'Bewerbungsverfahren für städtische Gründungsstipendien' },
              { key: 'e', de: 'Sicherheitsauflagen und Nutzung der Prototypen-Werkstatt' },
              { key: 'f', de: 'Vergabe von Parkausweisen und Ladestationen im Innenhof' },
              { key: 'g', de: 'Buchung und Rückgabe des Veranstaltungs- und Pitch-Bereichs' },
              { key: 'h', de: 'Haftung und Kautionserstattung bei beschädigten Leihgeräten' },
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
              de: 'Einzelwort-Falle („Versicherung / Haftung“)',
              en: 'Single-word trap (insurance / liability)',
              ne: 'एउटा शब्दमा झुक्किने जाल (बिमा / क्षतिपूर्ति)',
            },
            evidence: 'Laserschneidern, Metallfräsen und industriellen 3D-Druckern ... technischen Sicherheitsunterweisung ... Schutzbrille sowie geschlossenes Schuhwerk verpflichtend zu tragen',
            explain: {
              en: 'Paragraph (28) regulates safety briefings, protective gear, two-person evening rules, and cleanup in the prototyping workshop (heading e). Heading h invents deposit refunds for leased laptops.',
              ne: 'अनुच्छेद (28) ले प्रोटोटाइप कार्यशालामा मेसिन चलाउन सुरक्षा तालिम, चश्मा-जुत्ता र बेलुका दुई जना चाहिने नियम बताउँछ (शीर्षक e)। शीर्षक h ले भाडाको सामानको धरौटी फिर्ता जस्ता पाठमा नभएका कुरा थपेको छ।',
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
              de: 'Förder-Stichwort-Falle („gefördert“ vs. Stipendium)',
              en: 'Subsidized-space vs. scholarship trap',
              ne: '“gefördert” शब्दमा झुक्किने जाल',
            },
            evidence: 'auf höchstens sechsunddreißig Monate begrenzt. Eine ordentliche Kündigung ist beiderseits mit einer Frist von sechs Wochen zum jeweiligen Quartalsende schriftlich möglich. Die entgeltliche oder unentgeltliche Weitergabe von Schlüsseln, Arbeitsplätzen oder Teilflächen an fremde Firmen ... ist strengstens untersagt.',
            explain: {
              en: 'Paragraph (29) covers all three items in heading b: 36-month rental cap, 6-week quarterly notice period, and ban on subletting desks/spaces to third parties. Heading d wrongly points to grant applications.',
              ne: 'अनुच्छेद (29) ले शीर्षक b का तीनै बुँदा समेट्छ: ३६ महिनाको भाडा अवधि, ६ हप्ताको सूचना म्याद र अरूलाई उप-भाडामा दिन निषेध। शीर्षक d छात्रवृत्ति आवेदनको जाल हो।',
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
              de: 'Nebendetail-Falle („Catering“ vs. Kantine)',
              en: 'Side-detail trap (catering vs. canteen)',
              ne: '“Catering” शब्दमा झुक्किने जाल',
            },
            evidence: 'für Investoren-Pitches, Produktvorstellungen und Workshops zur Verfügung und muss mindestens vierzehn Tage vorab über das digitale Buchungsportal reserviert werden ... sämtliche Catering-Abfälle sind vollständig zu entsorgen und der Raum besenrein zu übergeben.',
            explain: {
              en: 'Paragraph (30) governs reserving, cancelling, noise curfews, and cleaning up the event and pitch atrium (heading g). Heading a tries to latch onto the word “Catering” by inventing a canteen price list.',
              ne: 'अनुच्छेद (30) ले पिच र कार्यक्रम हल बुकिङ गर्ने, रद्द गर्ने र सफा गरेर फिर्ता दिने नियम बताउँछ (शीर्षक g)। शीर्षक a ले “Catering” शब्द देखेर क्यान्टिनको मूल्यसूची भनेर झुक्याउँछ।',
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
          'Sie schreiben einen Forumsbeitrag für ein Wirtschafts- und Bildungsportal zum Thema „Ausbildung im Handwerk wieder attraktiver machen – welche Schritte sind wirklich wirksam?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zur heutigen Bedeutung einer Ausbildung im Handwerk.',
            en: 'State your opinion on how important a craft apprenticeship is today.',
            ne: 'अहिलेको समयमा हान्डवेर्क (सीपमूलक) तालिमको महत्त्वबारे आफ्नो धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum sich heute weniger junge Menschen für eine Handwerksausbildung entscheiden.',
            en: 'Give reasons why fewer young people choose a craft apprenticeship today.',
            ne: 'आजभोलि कम युवा किन हान्डवेर्क तालिमतिर आकर्षित हुन्छन् भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie konkrete Schritte, um das Handwerk für Auszubildende attraktiver zu machen.',
            en: 'Name concrete steps to make craft trades more appealing to apprentices.',
            ne: 'हान्डवेर्क तालिमलाई प्रशिक्षार्थीका लागि आकर्षक बनाउने ठोस कदमहरू लेख्नुहोस्।',
          },
          {
            de: 'Erläutern Sie die Vorteile der von Ihnen genannten Maßnahmen.',
            en: 'Explain the advantages of the steps you proposed.',
            ne: 'तपाईंले सुझाएका उपायका फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 bullets addressed thoroughly with specific examples and solid arguments. Writing under 75 words (<50%) scores 0 points.',
            ne: 'चारै बुँदा ठोस उदाहरण र बलियो तर्कसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Four cohesive paragraphs with strong B2 transitions (“Einerseits … andererseits”, “Stattdessen”, “Zugleich”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेद र “Einerseits … andererseits”, “Stattdessen”, “Zugleich”, “Zusammenfassend” जस्ता B2 संयोजक।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate subordinate-clause verb-final word order (“dass”, “wenn”), clean case endings, and varied sentence openings.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र विविध वाक्य सुरुवात।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B2 work & education vocabulary (“Fachkräftemangel”, “Meisterprüfung”, “Azubi-Wohnheime”, “Abbrecherquote”) instead of repeating “gut / wichtig / Leute”.',
            ne: '“gut / wichtig / Leute” नदोहोर्‍याई “Fachkräftemangel”, “Meisterprüfung”, “Abbrecherquote” जस्ता सटीक B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der laufenden Debatte über den Fachkräftemangel halte ich eine deutliche Aufwertung der dualen Handwerksausbildung für dringend geboten. Ohne gut ausgebildete Elektrikerinnen, Zimmerleute oder Heizungsbauer lassen sich weder die Energiewende noch bezahlbare Sanierungen unserer Städte ernsthaft verwirklichen.

Dass sich dennoch immer weniger Jugendliche für diesen Weg entscheiden, hat mehrere Ursachen. Einerseits vermitteln viele Schulen und Eltern noch immer das Bild, erst ein Hochschulstudium garantiere gesellschaftliche Anerkennung. Andererseits schrecken veraltete Berufsschulen, harte Arbeitszeiten sowie teure Gebühren für den anschließenden Meistertitel potenzielle Bewerber ab.

Um Ausbildungsberufe spürbar attraktiver zu gestalten, genügen bloße Imagekampagnen längst nicht mehr. Stattdessen sollten Bund und Länder die Meisterprüfung analog zum Hochschulstudium gebührenfrei anbieten, Berufsschulen modern ausstatten sowie feste Azubi-Wohnheime errichten. Zugleich können Betriebe durch respektvolle Betreuung, moderne Technik und planbare Arbeitszeiten punkten.

Der größte Vorteil dieser gebündelten Schritte besteht darin, dass handwerkliche und akademische Laufbahnen endlich auf Augenhöhe stehen. Wenn junge Menschen faire Entwicklungschancen und zeitgemäße Lernbedingungen erleben, sinkt die hohe Abbrecherquote spürbar, und mittelständische Betriebe finden wieder verlässliche Nachfolger. Zusammenfassend profitiert die gesamte Gesellschaft von einem starken, modernen Handwerk.`,
          marks: [
            ['halte ich eine deutliche Aufwertung der dualen Handwerksausbildung für dringend geboten', 'answer'],
            ['lassen sich weder die Energiewende noch bezahlbare Sanierungen unserer Städte ernsthaft verwirklichen', 'clue'],
            ['Einerseits vermitteln viele Schulen und Eltern noch immer das Bild', 'answer'],
            ['Andererseits schrecken veraltete Berufsschulen, harte Arbeitszeiten sowie teure Gebühren für den anschließenden Meistertitel potenzielle Bewerber ab', 'answer'],
            ['Stattdessen sollten Bund und Länder die Meisterprüfung analog zum Hochschulstudium gebührenfrei anbieten', 'answer'],
            ['durch respektvolle Betreuung, moderne Technik und planbare Arbeitszeiten punkten', 'clue'],
            ['Der größte Vorteil dieser gebündelten Schritte besteht darin, dass handwerkliche und akademische Laufbahnen endlich auf Augenhöhe stehen', 'answer'],
            ['Zusammenfassend profitiert die gesamte Gesellschaft von einem starken, modernen Handwerk', 'clue'],
          ],
          why: {
            en: '173 words. Gives each of the 4 bullets its own focused paragraph, connects ideas cleanly (“weder … noch”, “Einerseits … Andererseits”, “Stattdessen”, “Zugleich”, “Zusammenfassend”), uses accurate B2 craft and policy vocabulary, and closes with a strong societal takeaway.',
            ne: '१७३ शब्द। चारै बुँदालाई छुट्टाछुट्टै सन्तुलित अनुच्छेद दिइएको छ, “Einerseits … Andererseits”, “Stattdessen” र “Zusammenfassend” जस्ता B2 संयोजक र सटीक शब्दावलीले लेख प्रभावशाली बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde, eine Ausbildung im Handwerk ist heute sehr wichtig, weil wir immer Handwerker für Häuser und Technik brauchen.

Heute machen weniger junge Leute eine Lehre, weil fast alle lieber studieren wollen. Außerdem denken viele, dass die Arbeit sehr anstrengend ist und man zu wenig Geld bekommt.

Man kann das Handwerk besser machen, wenn Betriebe mehr Lohn zahlen und mehr Werbung in sozialen Medien machen. Dann finden vielleicht mehr Jugendliche diese Berufe gut und fangen dort an. Das ist ein Vorteil, weil die Firmen dann genug Mitarbeiter haben und Kunden nicht so lange warten müssen.`,
          marks: [
            ['ist heute sehr wichtig', 'trap'],
            ['weil fast alle lieber studieren wollen', 'clue'],
            ['Man kann das Handwerk besser machen', 'trap'],
            ['finden vielleicht mehr Jugendliche diese Berufe gut', 'trap'],
          ],
          why: {
            en: 'Only 95 words (well below the 150-word B2 benchmark), repeats simple A2/B1 words (“sehr wichtig”, “Leute”, “besser machen”, “gut”), leaves concrete steps and benefits vague, and leans heavily on repetitive “weil”-clauses.',
            ne: 'जम्मा ९५ शब्द मात्र छ (१५० शब्दको लक्ष्यभन्दा धेरै कम), “sehr wichtig / Leute / gut” दोहोरिएको छ, ठोस उपाय र फाइदा सतही छन् र बारम्बार “weil” वाक्य मात्र चलाइएको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Four balanced blocks', ne: '१. चार सन्तुलित अनुच्छेद बनाउनुहोस्' },
            en: 'Budget ~40–45 words per bullet so every point gets concrete detail and you cross 165 words comfortably.',
            ne: 'प्रत्येक बुँदालाई ~४०–४५ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १६५ शब्द सजिलै पुगोस्।',
          },
          {
            label: { en: '2. Pair specific terms', ne: '२. विषयगत B2 शब्द जोड्नुहोस्' },
            en: 'Use real-world craft terms (“Meisterprüfung”, “Berufsschule”, “Nachfolger”, “Abbrecherquote”) instead of vague words like “Sachen” or “besser”.',
            ne: '“Sachen / besser” को सट्टा “Meisterprüfung”, “Berufsschule”, “Abbrecherquote” जस्ता ठोस शब्द प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Final 5-min check', ne: '३. अन्तिम ५ मिनेट जाँच्नुहोस्' },
            en: 'Count total words (>150), verify verb-final order after “dass / weil / wenn”, and check capitalized nouns.',
            ne: 'कुल शब्द (>१५०), सहायक वाक्यको अन्तिम क्रिया र नामको ठूलो अक्षर अनिवार्य जाँच्नुहोस्।',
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
          'Sie arbeiten mit Ihrem jungen Gründerteam „ReparaturKreis“ im Städtischen Gründungszentrum „Werkhof Nord“ (Leitung: Frau Dr. Sabine Kramer). Eigentlich soll Ihr Team am kommenden Donnerstag vor der Jury seinen Förder-Pitch halten. Gestern ist jedoch Ihr technischer Mitgründer unerwartet erkrankt, und vor der Live-Vorführung des Prototyps müssen noch wichtige Sicherheitstests abgeschlossen werden. Schreiben Sie eine formelle E-Mail an Frau Dr. Kramer. Achtung: Die vier Notizkarten stehen absichtlich in falscher Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um Verständnis für die kurzfristige Änderung.',
            en: 'Politely ask for understanding for the short-notice change. (Scrambled — place 4th before signing off!)',
            ne: 'अचानकको परिवर्तनप्रति शिष्टतापूर्वक समझदारी माग्नुहोस्। (क्रम नमिलेको कार्ड — अन्त्यमा चौथो स्थानमा राख्नुहोस्!)',
          },
          {
            de: 'Schlagen Sie einen konkreten Ersatztermin vor und bitten Sie um ein kurzes Feedback-Gespräch vorab.',
            en: 'Propose a concrete new date and ask for a brief feedback meeting beforehand. (Place 3rd, after giving the reason!)',
            ne: 'ठोस नयाँ मिति प्रस्ताव गरी त्यसअघि छोटो फिडब्याक बैठकको अनुरोध गर्नुहोस्। (कारणपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie nachvollziehbar den Grund für die gewünschte Verschiebung.',
            en: 'Give a clear reason why you need to postpone the pitch. (Place 2nd, right after the occasion!)',
            ne: 'मिति सार्नुपर्नाको स्पष्ट कारण खुलाउनुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (geplanter Förder-Pitch am kommenden Donnerstag).',
            en: 'State why you are writing (funding pitch scheduled for next Thursday). (Place 1st, right after the greeting!)',
            ne: 'इमेल लेख्नुको कारण (आउँदो बिहीबारको पिच मिति) बताउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled cards covered concretely (occasion, illness + prototype tests, exact new pitch date + pre-pitch feedback meeting, polite understanding). Under 50 words = 0 points.',
            ne: 'चारै कार्ड (पिच विषय, बिरामी र परीक्षणको कारण, नयाँ मिति र पूर्व-बैठक, समझदारी) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Logical formal email flow (Betreff → Anrede → Card 4 → Card 3 → Card 2 → Card 1 → Grußformel) using diplomatic Konjunktiv II.',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रम (४ → ३ → २ → १) मा मिलाई शिष्ट Konjunktiv II प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, full title (“Sehr geehrte Frau Dr. Kramer,”), lowercase opener after comma, clean grammar.',
            ne: 'शुद्ध “Sie / Ihnen / Ihr”, पूरा पदवी (“Sehr geehrte Frau Dr. Kramer,”), अल्पविरामपछि सानो अक्षर र सही व्याकरण।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Professional startup/business register (“Förder-Pitch”, “kurzfristig verschieben”, “Sicherheitstests abschließen”, “um Ihr Verständnis bitten”).',
            ne: 'औपचारिक व्यावसायिक शब्दावली (“Förder-Pitch”, “kurzfristig verschieben”, “Sicherheitstests abschließen”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Bitte um Verschiebung unseres Pitch-Termins und kurzes Feedback-Gespräch

Sehr geehrte Frau Dr. Kramer,

ich schreibe Ihnen im Namen unseres Gründerteams „ReparaturKreis“ wegen unseres bevorstehenden Förder-Pitches am kommenden Donnerstag im Gründungszentrum „Werkhof Nord“. Leider müssen wir Sie darum bitten, diesen Termin kurzfristig zu verschieben.

Der Grund dafür ist, dass unser technischer Mitgründer gestern unerwartet erkrankt ist. Da wir unseren funktionsfähigen Prototypen vor der Jury live vorführen möchten, müssen wir zuvor noch wichtige Sicherheitstests abschließen, um eine verlässliche Präsentation zu gewährleisten.

Ich würde Ihnen daher vorschlagen, unseren Pitch um eine Woche auf Donnerstag, den neunzehnten November, zu verlegen. Zugleich wären wir sehr dankbar für ein zwanzigminütiges Feedback-Gespräch bereits am kommenden Dienstag, um unsere Präsentationsfolien vorab mit Ihnen abzustimmen.

Für die kurzfristige Umplanung entschuldigen wir uns aufrichtig und bitten herzlich um Ihr Verständnis.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Bitte um Verschiebung unseres Pitch-Termins und kurzes Feedback-Gespräch', 'clue'],
            ['wegen unseres bevorstehenden Förder-Pitches am kommenden Donnerstag im Gründungszentrum „Werkhof Nord“', 'answer'],
            ['dass unser technischer Mitgründer gestern unerwartet erkrankt ist', 'answer'],
            ['wichtige Sicherheitstests abschließen, um eine verlässliche Präsentation zu gewährleisten', 'clue'],
            ['Ich würde Ihnen daher vorschlagen, unseren Pitch um eine Woche auf Donnerstag, den neunzehnten November, zu verlegen', 'answer'],
            ['ein zwanzigminütiges Feedback-Gespräch bereits am kommenden Dienstag', 'answer'],
            ['bitten herzlich um Ihr Verständnis', 'answer'],
          ],
          why: {
            en: '136 words. Reorders all 4 scrambled cards cleanly (Card 4 → Card 3 → Card 2 → Card 1), opens with a sharp Betreff and accurate title (“Frau Dr. Kramer”), softens requests with Konjunktiv II (“würde Ihnen daher vorschlagen”, “wären wir sehr dankbar”), and names exact days for both the rescheduled pitch and the pre-pitch feedback chat.',
            ne: '१३६ शब्द। छरिएका ४ कार्डलाई सही क्रममा (४ → ३ → २ → १) मिलाइएको छ, स्पष्ट Betreff र “Frau Dr. Kramer” पदवी छ, शिष्ट Konjunktiv II प्रयोग गरिएको छ, र नयाँ पिच तथा फिडब्याक बैठकका ठोस दिन तोकिएका छन्।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Kramer,

bitte haben Sie Verständnis für unsere Planänderung. Wir wollen unseren Pitch irgendwann nächste Woche machen und vielleicht vorher noch kurz reden. Ich melde mich wegen Donnerstag im Gründungszentrum. Unser Technik-Kollege ist leider krank geworden und der Prototyp funktioniert noch nicht richtig. Sie müssen uns deshalb einen neuen Termin geben.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Kramer', 'trap'],
            ['bitte haben Sie Verständnis für unsere Planänderung', 'trap'],
            ['irgendwann nächste Woche machen', 'trap'],
            ['Ich melde mich wegen Donnerstag im Gründungszentrum', 'clue'],
            ['Sie müssen uns deshalb einen neuen Termin geben', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 55 words (barely above the 50-word zero-point cutoff!). Blindly copies the scrambled card order (asking for understanding before mentioning the Thursday pitch), drops “Betreff:” and “Dr.”, uses informal “Hallo / Viele Grüße”, sounds pushy (“Sie müssen uns …”), and suggests no concrete date (“irgendwann nächste Woche”).',
            ne: 'जम्मा ५५ शब्द (५० को शून्य-अंक सीमाको झन्डै छेउमा!)। छरिएकै क्रममा लेख्दा विषय नबताउँदै समझदारी मागिएको छ, “Betreff” र “Dr.” छुटाइएको छ, “Hallo / Viele Grüße” अनौपचारिक भयो, “Sie müssen” कडा सुनिन्छ र मिति अस्पष्ट छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Number scrambled cards', ne: '१. छरिएका कार्डमा क्रम लेख्नुहोस्' },
            en: 'Always reorder mentally first: 1 Occasion → 2 Reason → 3 Concrete new date + feedback request → 4 Apology & understanding.',
            ne: 'लेख्नुअघि मनमै क्रम मिलाउनुहोस्: १ विषय → २ कारण → ३ नयाँ मिति र फिडब्याक अनुरोध → ४ माफी र समझदारी।',
          },
          {
            label: { en: '2. Keep formal tone', ne: '२. औपचारिक शैली नछोड्नुहोस्' },
            en: 'Include “Betreff:”, full title (“Sehr geehrte Frau Dr. Kramer,”), Konjunktiv II requests, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, पूरा पदवी (“Sehr geehrte Frau Dr. Kramer,”), शिष्ट Konjunktiv II र अन्त्यमा पूरा नाम लेख्नुहोस्।',
          },
          {
            label: { en: '3. Give exact dates', ne: '३. ठोस मिति र समय दिनुहोस्' },
            en: 'Replace vague words like “irgendwann” with specific weekdays and durations (e.g., 20-minute meeting on Tuesday).',
            ne: '“irgendwann” जस्तो अस्पष्ट शब्द नराखी स्पष्ट बार र समय (जस्तै मंगलबार २० मिनेटको बैठक) प्रस्ताव गर्नुहोस्।',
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
        promptTitle:
          'Thema: Berufliche Wege gestalten – klassisches Handwerk, eigenes Start-up, soziales Unternehmen oder Anstellung im Mittelstand?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie die verschiedenen beruflichen Wege zwischen Handwerk, Gründung und Mittelstand.',
            cue: 'klassisches Handwerk · eigenes Start-up · soziales Unternehmen · Anstellung im Mittelstand',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Alltag, Finanzierung, Aufgaben und persönliche Perspektive).',
            cue: 'Fokus: zum Beispiel Aufbau eines sozialen Unternehmens',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Stärken und Risiken dieser gewählten Laufbahn sachlich gegeneinander ab.',
            cue: 'Einerseits (Sinnstiftung, Gestaltungsspielraum) … andererseits (Finanzierungsdruck, hohes Risiko)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie souverän auf Nachfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Danke für deinen tollen Vortrag! Hättest du persönlich nicht Angst vor dem finanziellen Risiko, wenn du direkt nach dem Abschluss ein soziales Unternehmen gründest, statt erst ein paar Jahre sicher im Mittelstand zu arbeiten?',
            en: 'Thanks for your great talk! Personally, wouldn’t you be afraid of the financial risk of founding a social enterprise right after graduating instead of working safely in a mid-sized firm for a few years first?',
            ne: 'राम्रो प्रस्तुतिको लागि धन्यवाद! पढाइ सकिनेबित्तिकै सिधै सामाजिक व्यवसाय खोल्दा आर्थिक जोखिमको डर लाग्दैन र? पहिला केही वर्ष मझौला कम्पनीमा सुरक्षित जागिर खाँदा ठीक हुँदैन?',
          },
          {
            speaker: 'Prüferin (Frau Weber)',
            gender: 'female',
            de: 'Bereiten Schulen und Hochschulen junge Menschen Ihrer Meinung nach ausreichend auf unternehmerische Selbstständigkeit oder moderne Handwerksberufe vor?',
            en: 'In your opinion, do schools and colleges prepare young people well enough for entrepreneurship or modern craft trades?',
            ne: 'तपाईंको विचारमा स्कुल र कलेजहरूले युवालाई आफ्नै उद्यम सुरु गर्न वा आधुनिक सीपमूलक पेशाका लागि पर्याप्त तयार पारेका छन् त?',
          },
          {
            speaker: 'Prüfer (Herr Baumann)',
            gender: 'male',
            de: 'Wie könnten traditionelle Handwerksbetriebe und junge Technologie-Start-ups künftig stärker voneinander profitieren?',
            en: 'How could traditional craft businesses and young tech startups benefit more from each other in the future?',
            ne: 'परम्परागत हान्डवेर्क व्यवसाय र नयाँ प्रविधि स्टार्ट-अपहरूले भविष्यमा एकअर्काबाट अझ बढी कसरी फाइदा लिन सक्छन्?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute der Frage nachgehen, wie junge Menschen heute ihren beruflichen Weg gestalten können. Dabei stehen uns vier ganz unterschiedliche Möglichkeiten offen: Man kann eine fundierte Ausbildung im klassischen Handwerk beginnen, ein eigenes Technologie-Start-up aufbauen, ein soziales Unternehmen mit gesellschaftlichem Ziel gründen oder eine feste Anstellung in einem mittelständischen Fachbetrieb wählen.',
            marks: [
              ['In meinem Vortrag möchte ich heute der Frage nachgehen', 'clue'],
              ['eine fundierte Ausbildung im klassischen Handwerk beginnen, ein eigenes Technologie-Start-up aufbauen, ein soziales Unternehmen mit gesellschaftlichem Ziel gründen oder eine feste Anstellung in einem mittelständischen Fachbetrieb wählen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich den Weg des sozialen Unternehmens, weil er wirtschaftliches Denken mit konkretem gesellschaftlichem Nutzen verbindet. Ein solches Team finanziert sich nicht durch Spenden, sondern verkauft reguläre Produkte oder Dienstleistungen – zum Beispiel die Reparatur alter Elektrogeräte oder nachhaltige Möbel aus Reststoffen. Ein fest vereinbarter Teil der Gewinne bleibt im Betrieb, um ökologische Projekte oder Ausbildungsplätze für Benachteiligte zu sichern.',
            marks: [
              ['Genauer vorstellen möchte ich den Weg des sozialen Unternehmens', 'clue'],
              ['verkauft reguläre Produkte oder Dienstleistungen – zum Beispiel die Reparatur alter Elektrogeräte oder nachhaltige Möbel aus Reststoffen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Option. Ein großer Vorteil liegt sicherlich in der starken Sinnhaftigkeit: Man sieht täglich, welche konkrete Wirkung die eigene Arbeit erzielt, und genießt viel Freiheit bei Entscheidungen. Auf der anderen Seite darf man die Risiken nicht unterschätzen: Am Anfang ist das Einkommen unsicher, passende Geldgeber sind schwer zu finden und der Verwaltungsaufwand frisst viel Energie. Zusammenfassend ist eine soziale Gründung ideal für Menschen mit Eigeninitiative, während eine Anstellung im Handwerk oder Mittelstand oft den stabileren Einstieg bietet. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Option', 'clue'],
              ['in der starken Sinnhaftigkeit: Man sieht täglich, welche konkrete Wirkung die eigene Arbeit erzielt', 'answer'],
              ['Auf der anderen Seite darf man die Risiken nicht unterschätzen: Am Anfang ist das Einkommen unsicher', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Danke für deinen tollen Vortrag! Hättest du persönlich nicht Angst vor dem finanziellen Risiko, wenn du direkt nach dem Abschluss ein soziales Unternehmen gründest, statt erst ein paar Jahre sicher im Mittelstand zu arbeiten?',
            marks: [
              ['Angst vor dem finanziellen Risiko', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine absolut berechtigte Frage, Jonas, denn ganz ohne Sicherheitsnetz wäre mir das Risiko auch zu hoch. Deshalb würde ich persönlich tatsächlich erst zwei bis drei Jahre Praxiserfahrung in einem mittelständischen Betrieb sammeln, Rücklagen bilden und erst dann mit einem kleinen Pilotprojekt starten – idealerweise mit Unterstützung eines städtischen Gründungszentrums.',
            marks: [
              ['Das ist eine absolut berechtigte Frage', 'clue'],
              ['erst zwei bis drei Jahre Praxiserfahrung in einem mittelständischen Betrieb sammeln, Rücklagen bilden', 'answer'],
              ['mit Unterstützung eines städtischen Gründungszentrums', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Weber)',
            gender: 'female',
            de: 'Bereiten Schulen und Hochschulen junge Menschen Ihrer Meinung nach ausreichend auf unternehmerische Selbstständigkeit oder moderne Handwerksberufe vor?',
            marks: [
              ['ausreichend auf unternehmerische Selbstständigkeit oder moderne Handwerksberufe vor', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Meiner Erfahrung nach leider noch nicht ausreichend. Im Unterricht dominieren oft rein theoretische Fächer, während praktisches Handwerk, einfache Buchhaltung oder reale Schülerfirmen zu kurz kommen. Wenn Jugendliche schon in der neunten Klasse verpflichtend sowohl eine moderne Werkstatt als auch ein lokales Gründungszentrum kennenlernen könnten, würden viele ihre eigenen Stärken viel früher entdecken.',
            marks: [
              ['Meiner Erfahrung nach leider noch nicht ausreichend', 'clue'],
              ['sowohl eine moderne Werkstatt als auch ein lokales Gründungszentrum kennenlernen könnten', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot only brief keywords during prep — reading scripted sentences hurts Fluency immediately. Announce each section clearly (“Genauer vorstellen möchte ich …”, “Kommen wir zu den Vor- und Nachteilen …”), and answer both partner and examiner questions with concrete, realistic examples.',
          ne: 'तयारीमा मुख्य शब्द मात्र टिप्नुहोस् — लेखेकै वाक्य हेरेर पढे धाराप्रवाह बोल्ने अंक घट्छ। प्रत्येक खण्डको परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी तथा परीक्षक दुवैका प्रश्नमा ठोस र व्यावहारिक उदाहरणसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep smartly', ne: '१. १५ मिनेट तयारी सही बाँड्नुहोस्' },
            en: 'Take 8 minutes to outline 4 keyword clusters for Teil 1 and keep 7 minutes for your Teil 2 Pro/Contra debate notes.',
            ne: 'भाग १ का ४ बुँदाको मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस तयारीका लागि छुट्याउनुहोस्।',
          },
          {
            label: { en: '2. Signpost every shift', ne: '२. हरेक मोड स्पष्ट संकेत गर्नुहोस्' },
            en: 'Use crisp transitions aloud (“Zunächst …”, “Genauer vorstellen möchte ich …”, “Auf der anderen Seite …”, “Zusammenfassend …”).',
            ne: '“Zunächst …”, “Genauer vorstellen möchte ich …”, “Auf der anderen Seite …”, “Zusammenfassend …” जस्ता स्पष्ट संकेत शब्द बोल्नुहोस्।',
          },
          {
            label: { en: '3. Answer Q&A in 3 steps', ne: '३. प्रश्नोत्तर ३ चरणमा दिनुहोस्' },
            en: 'Acknowledge the question warmly, give a clear stance, and back it with one real-world example instead of a short yes/no.',
            ne: 'पहिले प्रश्नको सराहना गर्नुहोस्, अनि स्पष्ट धारणा राखेर एउटा ठोस उदाहरण दिनुहोस् — छोटो “हो/होइन” मा नअड्किनुहोस्।',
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
        promptTitle:
          'Streitfrage: Sollten öffentliche Fördergelder für Start-ups künftig an messbare ökologische oder soziale Ziele geknüpft werden?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie gleich zu Beginn eindeutig Stellung, ob staatliche Start-up-Förderung feste Umwelt- oder Sozialkriterien verlangen sollte.',
            cue: 'Ich vertrete klar die Ansicht … / Eine strenge Pflicht halte ich für problematisch …',
          },
          {
            head: '2. Gemeinwohl & Steuergelder (Pro)',
            prompt: 'Steuergelder sollten Zukunftsprobleme wie Klimaschutz, Fachkräftemangel oder Barrierefreiheit voranbringen statt reiner Luxus-Apps.',
            cue: 'Verantwortung gegenüber der Allgemeinheit',
          },
          {
            head: '3. Freiheit & Bürokratie (Kontra)',
            prompt: 'Frühe Forschungs-Start-ups können ihren Nutzen noch nicht exakt messen · zusätzliche Nachweispflichten kosten kleine Teams wertvolle Zeit.',
            cue: 'Innovationsfreiheit & Bürokratieabbau',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Nehmen Sie die Bedenken Ihres Partners ernst und entwickeln Sie in der letzten Minute ein abgestuftes Fördermodell.',
            cue: 'Wie wäre folgender Mittelweg …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Aber wenn der Staat für jeden kleinen Zuschuss strenge Umweltberichte verlangt, ersticken junge Teams doch in Formularen, statt ihr Produkt zu entwickeln!',
            en: 'But if the state demands strict environmental reports for every small grant, young teams will drown in paperwork instead of building their product!',
            ne: 'तर हरेक सानो अनुदानमा सरकारले कडा वातावरणीय रिपोर्ट माग्न थाल्यो भने नयाँ टिमले प्रडक्ट बनाउनुको साटो कागजपत्रमै अलमलिनुपर्छ नि!',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Und was ist mit Grundlagenforschung, zum Beispiel bei neuer Medizintechnik oder Software? Am ersten Tag weiß doch noch niemand genau, wie messbar der soziale Nutzen in fünf Jahren sein wird.',
            en: 'And what about basic research, like new medical tech or software? On day one nobody knows yet how measurable the social benefit will be in five years.',
            ne: 'अनि नयाँ मेडिकल प्रविधि वा सफ्टवेयरजस्ता आधारभूत अनुसन्धानको के हुन्छ त? पहिलो दिनमै पाँच वर्षपछि कति सामाजिक फाइदा हुन्छ भनेर ठ्याक्कै नाप्न कसरी सकिन्छ र?',
          },
          {
            speaker: 'Prüferin (Frau Weber)',
            gender: 'female',
            de: 'Wie ließe sich denn verhindern, dass Unternehmen solche Kriterien bloß auf dem Papier erfüllen, um an Fördergelder zu kommen?',
            en: 'How could you prevent companies from merely ticking those boxes on paper just to get public grants?',
            ne: 'कम्पनीहरूले अनुदान पाउन कागजमा मात्र यस्ता सर्त पूरा गरेको देखाउने प्रवृत्तिलाई कसरी रोक्न सकिन्छ त?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt mit unserer Streitfrage beginnen. Ich bin grundsätzlich dafür, öffentliche Fördergelder für Start-ups stärker an ökologische oder soziale Ziele zu knüpfen. Da diese Mittel aus den Steuern aller Bürgerinnen und Bürger stammen, sollte der Staat gezielt Ideen unterstützen, die echte Zukunftsprobleme lösen – etwa beim Energiesparen, im Recycling oder bei der bezahlbaren Pflege.',
            marks: [
              ['Ich bin grundsätzlich dafür, öffentliche Fördergelder für Start-ups stärker an ökologische oder soziale Ziele zu knüpfen', 'answer'],
              ['Da diese Mittel aus den Steuern aller Bürgerinnen und Bürger stammen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Den Gedanken hinter verantwortungsvollen Steuergeldern verstehe ich gut, aber eine feste Pflicht sehe ich sehr kritisch. Kleine Gründerteams kämpfen ohnehin schon mit unzähligen Formularen. Wenn sie zusätzlich komplizierte Wirkungsberichte schreiben müssen, verlieren sie Monate gegenüber internationalen Wettbewerbern.',
            marks: [
              ['Den Gedanken hinter verantwortungsvollen Steuergeldern verstehe ich gut, aber', 'clue'],
              ['zusätzlich komplizierte Wirkungsberichte schreiben müssen', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da hast du völlig recht – unnötige Bürokratie darf junge Betriebe auf keinen Fall ausbremsen. Andererseits erleben wir immer wieder, dass Millionen an Steuergeld in kurzlebige Liefer- oder Werbe-Apps fließen, die gesellschaftlich kaum etwas verbessern, während nachhaltige Handwerks- und Sozialprojekte leer ausgehen. Einfache, transparente Grundkriterien wären daher aus meiner Sicht durchaus machbar.',
            marks: [
              ['Da hast du völlig recht', 'clue'],
              ['Andererseits erleben wir immer wieder', 'clue'],
              ['während nachhaltige Handwerks- und Sozialprojekte leer ausgehen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Das stimmt, reine Werbe-Apps brauchen sicher kein öffentliches Geld. Trotzdem habe ich noch einen zweiten Einwand: Bei neuer Medizintechnik oder komplexer Software aus der Forschung lässt sich am Anfang noch gar nicht verlässlich vorhersagen, wie hoch der messbare Nutzen in fünf Jahren ausfällt. Solche wichtigen Durchbrüche würden durch starre Messzahlen womöglich ausgeschlossen.',
            marks: [
              ['habe ich noch einen zweiten Einwand', 'clue'],
              ['Solche wichtigen Durchbrüche würden durch starre Messzahlen womöglich ausgeschlossen', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Dieser Einwand überzeugt mich wirklich – echte Grundlageninnovationen dürfen wir nicht abwürgen. Wie wäre deshalb ein gestuftes Modell als Kompromiss: Eine unbürokratische Basisförderung bleibt weiterhin für alle innovativen Gründungsideen offen, auch aus der freien Forschung. Wer jedoch höhere Zuschüsse oder verlängerte Förderphasen beantragt, weist anhand weniger, einfacher Kennzahlen einen klaren ökologischen oder sozialen Mehrwert nach.',
            marks: [
              ['Dieser Einwand überzeugt mich wirklich', 'clue'],
              ['Wie wäre deshalb ein gestuftes Modell als Kompromiss', 'clue'],
              ['Eine unbürokratische Basisförderung bleibt weiterhin für alle innovativen Gründungsideen offen', 'answer'],
              ['Wer jedoch höhere Zuschüsse oder verlängerte Förderphasen beantragt, weist anhand weniger, einfacher Kennzahlen einen klaren ökologischen oder sozialen Mehrwert nach', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Mit diesem zweistufigen Modell kann ich mich absolut anfreunden! Es schützt die Freiheit für neue Technologien am Start, lenkt aber größere öffentliche Summen gezielt in nachhaltige Projekte, ohne kleine Teams mit Papierkram zu erschlagen. Halten wir das als gemeinsames Ergebnis fest.',
            marks: [
              ['Mit diesem zweistufigen Modell kann ich mich absolut anfreunden', 'clue'],
              ['Halten wir das als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Examiners reward active listening in B2 Teil 2: mirror your partner’s latest argument (“Da hast du völlig recht …”, “Dieser Einwand überzeugt mich wirklich …”) before countering or proposing a structured two-tier compromise.',
          ne: 'B2 भाग २ मा साथीको भर्खरैको तर्क समातेर (“Da hast du völlig recht …”, “Dieser Einwand überzeugt mich wirklich …”) प्रतिक्रिया दिए अनि व्यावहारिक दुई-तहको सम्झौता निकाले Interaction मा पूरा अंक मिल्छ।',
        },
        protocol: [
          {
            label: { en: '1. Map both sides early', ne: '१. दुवै पक्षको खाका पहिल्यै बनाउनुहोस्' },
            en: 'Note 2 core arguments for your stance, 2 likely partner objections (bureaucracy, early-stage research), and 1 fair compromise.',
            ne: 'आफ्नो पक्षका २ मुख्य तर्क, साथीका सम्भावित २ आपत्ति (कागजी झन्झट, सुरुवाती अनुसन्धान) र १ बीचको समाधान टिप्नुहोस्।',
          },
          {
            label: { en: '2. Keep turns interactive', ne: '२. पालैपालो जोडिएर बोल्नुहोस्' },
            en: 'Avoid long monologues: speak 30–40 seconds per turn, acknowledge your partner’s point first, then respond directly.',
            ne: 'लामो एकतर्फी भाषण नदिनुहोस्: ३०–४० सेकेन्ड मात्र बोल्नुहोस्, पहिले साथीको कुरा बुझेको जनाएर सिधा उत्तर दिनुहोस्।',
          },
          {
            label: { en: '3. Land a shared model', ne: '३. साझा निष्कर्षमा टुंग्याउनुहोस्' },
            en: 'Around minute 4, offer a tiered compromise (“Wie wäre deshalb ein gestuftes Modell …”) and confirm agreement together.',
            ne: 'चौथो मिनेटतिर “Wie wäre deshalb ein gestuftes Modell …” भन्दै दुई-तहको सम्झौतामा सहमति जुटाएर बहस सक्नुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_29
