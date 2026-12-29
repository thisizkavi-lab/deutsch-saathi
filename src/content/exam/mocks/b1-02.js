// Goethe-Zertifikat B1 · Übungssatz 02 · Arbeit & Bewerbung
// 100% original B1-calibrated examination: 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen.

export const MOCK_B1_02 = {
  id: 'b1-02',
  level: 'b1',
  title: 'Übungssatz 02 · Arbeit & Bewerbung',

  hoeren: {
    minutes: 40,
    transferMin: 5,
    parts: [
      // =======================================================================
      // HÖREN TEIL 1 · Fünf kurze Texte (2× · 5 Clips · 10 Aufgaben: 1–10)
      // =======================================================================
      {
        teil: 1,
        title: 'Fünf kurze Texte',
        plays: 2,
        preReadSec: 15,
        directionsDe:
          'In diesem Teil hören Sie fünf kurze Hörtexte, jeweils zweimal. Bearbeiten Sie zu jedem Text zwei Aufgaben: Entscheiden Sie zuerst zwischen „Richtig“ und „Falsch“ und wählen Sie danach eine der Optionen a, b oder c.',
        beispiel: [
          {
            num: '0',
            format: 'rf',
            prompt: 'Die Bewerberin soll am Dienstagvormittag zum Gespräch kommen.',
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Welche Unterlagen soll sie noch mitbringen?',
            options: [
              { key: 'a', label: 'a', text: 'Ein aktuelles Passfoto.' },
              { key: 'b', label: 'b', text: 'Das letzte Praktikumszeugnis.' },
              { key: 'c', label: 'c', text: 'Einen handgeschriebenen Lebenslauf.' },
            ],
            answer: 'b',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Sommer',
                gender: 'female',
                de: 'Guten Tag, Herr Berger, hier spricht Sabine Sommer aus der Personalabteilung der Nordlogistik GmbH. Wir hatten für Donnerstag um zehn Uhr Ihr Vorstellungsgespräch vereinbart.',
                marks: [
                  ['Donnerstag um zehn Uhr', 'trap'],
                  ['Vorstellungsgespräch', 'clue'],
                ],
              },
              {
                speaker: 'Frau Sommer',
                gender: 'female',
                de: 'Der Termin findet natürlich weiterhin am Donnerstag statt, allerdings hat der Zug unseres Abteilungsleiters aus Hamburg Verspätung. Deshalb müssen wir das Gespräch leider auf vierzehn Uhr dreißig verschieben.',
                marks: [
                  ['findet natürlich weiterhin am Donnerstag statt', 'answer'],
                  ['allerdings', 'clue'],
                  ['auf vierzehn Uhr dreißig verschieben', 'answer'],
                ],
              },
              {
                speaker: 'Frau Sommer',
                gender: 'female',
                de: 'Noch eine kurze Bitte zu Ihren Unterlagen: Ihren Lebenslauf und Ihr Foto haben wir schon vollständig vorliegen. Nur die Bestätigung über Ihren B1-Deutschkurs fehlte im Anhang – könnten Sie uns dieses Dokument vorab per E-Mail senden? Vielen Dank und bis Donnerstag!',
                marks: [
                  ['Lebenslauf und Ihr Foto haben wir schon vollständig', 'trap'],
                  ['Nur die Bestätigung über Ihren B1-Deutschkurs fehlte', 'answer'],
                  ['vorab per E-Mail senden', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Das Vorstellungsgespräch von Herrn Berger am Donnerstag fällt komplett aus.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Verschoben statt abgesagt',
                  en: 'Rescheduled vs. Canceled Trap',
                  ne: 'समय सरेको कि रद्द भएको जाल',
                },
                evidence: 'Der Termin findet natürlich weiterhin am Donnerstag statt … auf vierzehn Uhr dreißig verschieben',
                explain: {
                  en: 'The interview is NOT canceled. Frau Sommer clearly states it still happens on Thursday, just moved from 10:00 to 14:30.',
                  ne: 'इन्टरभ्यु पूरै रद्द भएको होइन। बिहीबार नै हुन्छ, बिहान १० बजेबाट दिउँसो २:३० बजे सारिएको मात्र हो।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was soll Herr Berger noch vor dem Gespräch per E-Mail schicken?',
                options: [
                  { key: 'a', label: 'a', text: 'Seinen aktualisierten Lebenslauf.' },
                  { key: 'b', label: 'b', text: 'Ein besseres Bewerbungsfoto.' },
                  { key: 'c', label: 'c', text: 'Den Nachweis über seinen Sprachkurs.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Bereits-vorhanden-Falle',
                  en: 'Already-Received Trap',
                  ne: 'पहिले नै पुगेको कागजको जाल',
                },
                evidence: 'Nur die Bestätigung über Ihren B1-Deutschkurs fehlte im Anhang',
                explain: {
                  en: 'She says they already have his CV and photo. Only the B1 German course certificate ("Bestätigung" = "Nachweis") was missing from the attachment.',
                  ne: 'बायोडाटा र फोटो पहिले नै पुगिसकेको छ। B1 जर्मन भाषा कोर्सको प्रमाणपत्र ("Bestätigung" = "Nachweis") मात्र छुटेकोले पठाउन भनिन्।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Radiosprecher',
                gender: 'male',
                de: 'Und jetzt ein Tipp für alle, die einen Ausbildungsplatz oder ein Praktikum in der Region suchen: Am kommenden Samstag öffnet in der Mannheimer Stadthalle wieder die große Berufsmesse „Startklar“ von zehn bis siebzehn Uhr.',
                marks: [
                  ['Ausbildungsplatz oder ein Praktikum', 'clue'],
                  ['Berufsmesse', 'clue'],
                ],
              },
              {
                speaker: 'Radiosprecher',
                gender: 'male',
                de: 'Über achtzig Betriebe sind vor Ort. Das Besondere in diesem Jahr: An vielen Ständen stehen nicht nur Personalchefs, sondern auch aktuelle Auszubildende, mit denen man ganz ungezwungen über den Arbeitsalltag plaudern kann.',
                marks: [
                  ['nicht nur Personalchefs', 'trap'],
                  ['aktuelle Auszubildende', 'answer'],
                  ['über den Arbeitsalltag plaudern', 'answer'],
                ],
              },
              {
                speaker: 'Radiosprecher',
                gender: 'male',
                de: 'Wer sich bis Freitagabend auf der Webseite der Messe registriert, kommt kostenlos hinein. Ohne Voranmeldung kostet das Ticket an der Tageskasse fünf Euro, und für ein professionelles Bewerbungsfoto am Infostand zahlt man drei Euro extra.',
                marks: [
                  ['auf der Webseite der Messe registriert, kommt kostenlos hinein', 'answer'],
                  ['Tageskasse fünf Euro', 'trap'],
                  ['Bewerbungsfoto am Infostand zahlt man drei Euro', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Auf der Berufsmesse können Besucher direkt mit Auszubildenden ins Gespräch kommen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Synonym-Erkennung',
                  en: 'Paraphrase Match',
                  ne: 'उस्तै अर्थ मिल्ने वाक्य',
                },
                evidence: 'aktuelle Auszubildende, mit denen man ganz ungezwungen über den Arbeitsalltag plaudern kann',
                explain: {
                  en: 'The announcer highlights that current trainees are at the booths so visitors can chat casually with them ("plaudern" = "ins Gespräch kommen").',
                  ne: 'स्टलमा अहिले तालिम लिइरहेका प्रशिक्षार्थीहरू आफैँ हुन्छन् र उनीहरूसँग खुलेर कुराकानी ("plaudern") गर्न सकिन्छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wann ist der Eintritt zur Messe kostenlos?',
                options: [
                  { key: 'a', label: 'a', text: 'Wenn man sich vorher online anmeldet.' },
                  { key: 'b', label: 'b', text: 'Wenn man ein Bewerbungsfoto machen lässt.' },
                  { key: 'c', label: 'c', text: 'Wenn man schon vor zehn Uhr an der Kasse steht.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zahlen- & Bedingungsfalle',
                  en: 'Condition vs. Extra-Fee Trap',
                  ne: 'शर्त र अतिरिक्त शुल्कको जाल',
                },
                evidence: 'Wer sich bis Freitagabend auf der Webseite der Messe registriert, kommt kostenlos hinein',
                explain: {
                  en: 'Online registration ("auf der Webseite … registriert") makes entry free. The 5-euro fee is for walk-ins without registration, and 3 euros is extra for a photo.',
                  ne: 'शुक्रबार बेलुकासम्म वेबसाइटमा नाम दर्ता गरे प्रवेश निःशुल्क हुन्छ। दर्ता नगरे ५ युरो र फोटो खिचाए ३ युरो थप लाग्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Mira',
                gender: 'female',
                de: 'Hey Jonas, hast du kurz Zeit? Ich bin am Samstagvormittag für die Frühschicht hier im Café eingeteilt, aber meine Schwester zieht an dem Tag um. Könntest du vielleicht für mich einspringen?',
                marks: [
                  ['Samstagvormittag für die Frühschicht', 'trap'],
                  ['einspringen', 'clue'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Oh, das wird am Samstagmorgen leider nichts, weil mein Opa achtzig wird und wir morgens brunchen. Ich könnte dir aber deine Schicht am Sonntagnachmittag abnehmen, falls dir das hilft.',
                marks: [
                  ['wird am Samstagmorgen leider nichts', 'answer'],
                  ['Schicht am Sonntagnachmittag abnehmen', 'clue'],
                ],
              },
              {
                speaker: 'Mira',
                gender: 'female',
                de: 'Super, das hilft mir auch schon sehr! Dann frage ich für Samstag mal Leon. Ich schreibe unseren Tausch für Sonntag gleich in die Team-Chatgruppe, oder?',
                marks: [
                  ['in die Team-Chatgruppe', 'trap'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Besser nicht nur dort! Unsere Chefin hat letzte Woche gesagt, dass Chats zu unübersichtlich sind. Wir müssen jetzt immer den rosa Tauschzettel im Büro ausfüllen und unterschreiben.',
                marks: [
                  ['Chats zu unübersichtlich', 'clue'],
                  ['den rosa Tauschzettel im Büro ausfüllen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Jonas übernimmt am Samstagvormittag die Arbeitsschicht von Mira.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Tag-Vertauschung',
                  en: 'Day-Swap Trap',
                  ne: 'बार साटिने जाल',
                },
                evidence: 'das wird am Samstagmorgen leider nichts … Ich könnte dir aber deine Schicht am Sonntagnachmittag abnehmen',
                explain: {
                  en: 'Jonas refuses Saturday morning because of his grandfather’s 80th birthday. He only agrees to cover Sunday afternoon.',
                  ne: 'हजुरबुबाको जन्मदिन भएकाले योनासले शनिबार बिहानको सिफ्ट लिन सक्दैन; उसले आइतबार दिउँसोको मात्र लिन्छ।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Wie müssen die beiden den Schichttausch jetzt offiziell melden?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit einer Nachricht in der Chatgruppe.' },
                  { key: 'b', label: 'b', text: 'Auf einem Formular im Büro.' },
                  { key: 'c', label: 'c', text: 'Durch einen Anruf am Sonntagmorgen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Alte-vs.-Neue-Regel-Falle',
                  en: 'Old vs. New Rule Trap',
                  ne: 'पुरानो र नयाँ नियमको जाल',
                },
                evidence: 'Wir müssen jetzt immer den rosa Tauschzettel im Büro ausfüllen und unterschreiben',
                explain: {
                  en: 'Mira suggests the team chat, but Jonas corrects her: the boss banned relying on chats alone, so they must fill out the pink swap slip ("Formular") in the office.',
                  ne: 'मिराले च्याट ग्रुपमा लेख्ने कुरा गर्छिन्, तर योनासले साहुनीको नयाँ नियमअनुसार अफिसको गुलाबी फारम भरेर सही गर्नुपर्छ भन्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Herr Walter',
                gender: 'male',
                de: 'Liebe Kolleginnen und Kollegen, hier eine kurze Durchsage der Geschäftsleitung zur neuen Regelung für mobiles Arbeiten. Bisher war das Homeoffice in unserer Firma auf einen Tag pro Woche begrenzt.',
                marks: [
                  ['Bisher', 'trap'],
                  ['einen Tag pro Woche', 'trap'],
                ],
              },
              {
                speaker: 'Herr Walter',
                gender: 'male',
                de: 'Da die Erfahrungen der letzten Monate sehr positiv waren, dürfen alle Vollzeitkräfte ab dem ersten Mai nun an zwei Tagen pro Woche von zu Hause arbeiten. Bitte stimmen Sie die genauen Tage im Team ab.',
                marks: [
                  ['alle Vollzeitkräfte ab dem ersten Mai', 'answer'],
                  ['an zwei Tagen pro Woche von zu Hause arbeiten', 'answer'],
                ],
              },
              {
                speaker: 'Herr Walter',
                gender: 'male',
                de: 'Und noch ein Hinweis für unsere drei neuen Praktikanten: Das gemeinsame Begrüßungsfrühstück bleibt am Montag um neun. Ihren Dienstlaptop erhalten Sie allerdings nicht gleich dort, sondern erst am Mittwoch direkt nach der kurzen IT-Sicherheitsschulung.',
                marks: [
                  ['Begrüßungsfrühstück bleibt am Montag', 'trap'],
                  ['nicht gleich dort', 'clue'],
                  ['erst am Mittwoch direkt nach der kurzen IT-Sicherheitsschulung', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Vollzeitbeschäftigte können ab Mai zweimal wöchentlich im Homeoffice arbeiten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Früher-vs.-Jetzt-Wechsel',
                  en: 'Past vs. New Rule',
                  ne: 'पहिले र अहिलेको नियम',
                },
                evidence: 'dürfen alle Vollzeitkräfte ab dem ersten Mai nun an zwei Tagen pro Woche von zu Hause arbeiten',
                explain: {
                  en: 'Previously it was limited to 1 day ("Bisher"), but starting May 1 all full-time staff ("Vollzeitkräfte" = "Vollzeitbeschäftigte") may work from home 2 days a week.',
                  ne: 'पहिले हप्तामा १ दिन मात्र थियो, तर मे १ देखि फुल-टाइम काम गर्ने सबैले हप्तामा २ दिन घरबाटै काम गर्न पाउँछन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Wann bekommen die neuen Praktikanten ihre Firmenlaptops?',
                options: [
                  { key: 'a', label: 'a', text: 'Beim Frühstück am Montagmorgen.' },
                  { key: 'b', label: 'b', text: 'Sobald der erste Monat vorbei ist.' },
                  { key: 'c', label: 'c', text: 'Am Mittwoch im Anschluss an eine Schulung.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Termin-Verwechslung',
                  en: 'Event-Time Mix-Up Trap',
                  ne: 'दुई कार्यक्रम मिसाउने जाल',
                },
                evidence: 'sondern erst am Mittwoch direkt nach der kurzen IT-Sicherheitsschulung',
                explain: {
                  en: 'Monday morning is only the welcome breakfast. He explicitly says "nicht gleich dort, sondern erst am Mittwoch" right after the IT security training.',
                  ne: 'सोमबार बिहान स्वागत खाजा मात्र हो। ल्यापटप चाहिँ बुधबार आइटी सुरक्षा तालिम सकिएलगत्तै दिइन्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Ansagerin',
                gender: 'female',
                de: 'Liebe Besucherinnen und Besucher unserer Stadtbibliothek! Am nächsten Dienstagabend um achtzehn Uhr bieten wir im zweiten Stock wieder unseren kostenlosen Workshop „Sicher durch das Bewerbungsgespräch“ an.',
                marks: [
                  ['kostenlosen Workshop', 'clue'],
                ],
              },
              {
                speaker: 'Ansagerin',
                gender: 'female',
                de: 'Anders als bei unseren regulären Kursen benötigen Sie für diesen Abend ausnahmsweise keinen Bibliotheksausweis – jeder Interessierte kann einfach vorbeikommen.',
                marks: [
                  ['regulären Kursen', 'trap'],
                  ['ausnahmsweise keinen Bibliotheksausweis', 'answer'],
                ],
              },
              {
                speaker: 'Ansagerin',
                gender: 'female',
                de: 'Einen eigenen Computer brauchen Sie nicht einzupacken, denn im Seminarraum stehen genügend Geräte bereit. Bitte bringen Sie jedoch unbedingt Ihren aktuellen Lebenslauf auf Papier oder auf einem USB-Stick mit, damit unsere Beraterinnen direkt daran arbeiten können.',
                marks: [
                  ['eigenen Computer brauchen Sie nicht', 'trap'],
                  ['unbedingt Ihren aktuellen Lebenslauf auf Papier oder auf einem USB-Stick mit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Für die Teilnahme am Bewerbungs-Workshop ist ein Bibliotheksausweis notwendig.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ausnahme-Verneinung',
                  en: 'Exception Negation Trap',
                  ne: 'अपवाद र नकारात्मक शब्दको जाल',
                },
                evidence: 'benötigen Sie für diesen Abend ausnahmsweise keinen Bibliotheksausweis',
                explain: {
                  en: 'Unlike regular courses, this workshop is an exception — you need NO library card ("keinen Bibliotheksausweis") to attend.',
                  ne: 'अन्य नियमित कार्यक्रमभन्दा फरक, यस वर्कसपमा भाग लिन पुस्तकालयको कार्ड ("keinen Bibliotheksausweis") चाहिँदैन।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was sollen die Teilnehmenden selbst zum Workshop mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ihren Lebenslauf ausgedruckt oder digital.' },
                  { key: 'b', label: 'b', text: 'Einen eigenen Laptop mit Schreibprogramm.' },
                  { key: 'c', label: 'c', text: 'Alle Zeugnisse der letzten fünf Jahre.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Brauchen-nicht-Falle',
                  en: 'Not-Needed Distractor Trap',
                  ne: 'नचाहिने सामानको जाल',
                },
                evidence: 'unbedingt Ihren aktuellen Lebenslauf auf Papier oder auf einem USB-Stick mit',
                explain: {
                  en: 'They explicitly say you do NOT need your own computer because the room has devices. You must bring your current CV on paper or a USB stick ("ausgedruckt oder digital").',
                  ne: 'आफ्नै कम्प्युटर बोक्नु पर्दैन किनकि कोठामै छन्। आफ्नो बायोडाटा मात्र प्रिन्ट गरेर वा युएसबीमा ("ausgedruckt oder digital") अनिवार्य ल्याउनुपर्छ।',
                },
              },
            ],
          },
        ],
      },

      // =======================================================================
      // HÖREN TEIL 2 · Information / Einführung (1× · 5 Aufgaben: 11–15)
      // =======================================================================
      {
        teil: 2,
        title: 'Information / Führung',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören nun eine Begrüßung und Einführung für neue Auszubildende in einem Betrieb. Diesen Text hören Sie nur EINMAL. Wählen Sie bei jeder Aufgabe die passende Antwort (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer leitet die Einführung heute Morgen?',
          options: [
            { key: 'a', label: 'a', text: 'Der Geschäftsführer persönlich.' },
            { key: 'b', label: 'b', text: 'Die Leiterin der Ausbildung.' },
            { key: 'c', label: 'c', text: 'Ein Mitarbeiter aus dem Lager.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Einführungstag bei der Sonnenwerk GmbH',
            turns: [
              {
                speaker: 'Frau Keller',
                gender: 'female',
                de: 'Einen wunderschönen guten Morgen und herzlich willkommen bei der Sonnenwerk GmbH! Ich bin Hannah Keller, die Ausbildungsleiterin hier im Haus, und ich freue mich riesig, heute zwölf neue Auszubildende begrüßen zu dürfen.',
                marks: [
                  ['Ausbildungsleiterin', 'clue'],
                ],
              },
              {
                speaker: 'Frau Keller',
                gender: 'female',
                de: 'Bevor wir unseren Rundgang starten, erkläre ich Ihnen die wichtigsten Abläufe für Ihren Start. Zuerst zu den Arbeitszeiten: Bei uns im Betrieb gilt zwar grundsätzlich Gleitzeit zwischen sieben und neun Uhr.',
                marks: [
                  ['zwar grundsätzlich Gleitzeit zwischen sieben und neun Uhr', 'trap'],
                ],
              },
              {
                speaker: 'Frau Keller',
                gender: 'female',
                de: 'In den ersten vier Einführungswochen starten Sie jedoch alle gemeinsam pünktlich um acht Uhr dreißig, damit wir die täglichen Kurse im Schulungsraum ohne Verzögerung beginnen können. Erst ab dem zweiten Monat wählen Sie Ihre Startzeit frei.',
                marks: [
                  ['In den ersten vier Einführungswochen', 'clue'],
                  ['alle gemeinsam pünktlich um acht Uhr dreißig', 'answer'],
                  ['Erst ab dem zweiten Monat', 'clue'],
                ],
              },
              {
                speaker: 'Frau Keller',
                gender: 'female',
                de: 'Gegen zwölf Uhr dreißig machen wir gemeinsam Mittagspause in unserer Werkskantine. Normalerweise kostet ein warmes Hauptgericht für Azubis vier Euro fünfzig, aber in Ihrer Begrüßungsmappe liegt ein blauer Gutschein, mit dem Sie heute komplett gratis essen. Die ermäßigten Buskarten erhalten Sie dann morgen früh am Empfang.',
                marks: [
                  ['vier Euro fünfzig', 'trap'],
                  ['blauer Gutschein, mit dem Sie heute komplett gratis essen', 'answer'],
                  ['Buskarten erhalten Sie dann morgen früh', 'trap'],
                ],
              },
              {
                speaker: 'Frau Keller',
                gender: 'female',
                de: 'Ein Thema, das uns sehr am Herzen liegt, ist die Nutzung privater Handys. Viele denken, das Verbot gelte nur in der großen Montagehalle. Tatsächlich bleiben private Smartphones auch in den Büros in der Tasche oder im Spind – benutzen dürfen Sie sie wirklich nur in den gekennzeichneten Pausenbereichen.',
                marks: [
                  ['nur in der großen Montagehalle', 'trap'],
                  ['auch in den Büros in der Tasche oder im Spind', 'clue'],
                  ['wirklich nur in den gekennzeichneten Pausenbereichen', 'answer'],
                ],
              },
              {
                speaker: 'Frau Keller',
                gender: 'female',
                de: 'Sollten Sie einmal krank werden, beachten Sie bitte unsere feste Regel: Eine kurze Textnachricht an jemanden aus dem Team reicht nicht aus. Rufen Sie unbedingt noch vor Ihrem Arbeitsbeginn direkt in der Personalabteilung an. Die elektronische Krankmeldung vom Arzt wird später automatisch übermittelt.',
                marks: [
                  ['Textnachricht an jemanden aus dem Team reicht nicht aus', 'trap'],
                  ['noch vor Ihrem Arbeitsbeginn direkt in der Personalabteilung an', 'answer'],
                  ['später automatisch übermittelt', 'trap'],
                ],
              },
              {
                speaker: 'Frau Keller',
                gender: 'female',
                de: 'Zum Schluss noch ein kurzer Blick auf den Nachmittag: Direkt nach dem Essen absolvieren Sie einen zwanzigminütigen Sicherheitstest am Computer. Die geplante Führung durch das große Außenlager verschieben wir wegen des starken Regens auf Donnerstag. Dafür beenden wir den heutigen Tag um fünfzehn Uhr mit einer gemütlichen Fragerunde zusammen mit unseren Azubis aus dem zweiten Lehrjahr.',
                marks: [
                  ['Direkt nach dem Essen absolvieren Sie einen zwanzigminütigen Sicherheitstest', 'trap'],
                  ['Außenlager verschieben wir wegen des starken Regens auf Donnerstag', 'trap'],
                  ['beenden wir den heutigen Tag', 'clue'],
                  ['Fragerunde zusammen mit unseren Azubis aus dem zweiten Lehrjahr', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wann fangen die neuen Auszubildenden im ersten Monat an zu arbeiten?',
                options: [
                  { key: 'a', label: 'a', text: 'Flexibel zwischen sieben und neun Uhr.' },
                  { key: 'b', label: 'b', text: 'Alle zusammen um halb neun.' },
                  { key: 'c', label: 'c', text: 'Abwechselnd früh oder spät.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zwar-jedoch-Zeitfalle',
                  en: 'General vs. First-Month Rule Trap',
                  ne: 'सामान्य नियम र पहिलो महिनाको फरक',
                },
                evidence: 'In den ersten vier Einführungswochen starten Sie jedoch alle gemeinsam pünktlich um acht Uhr dreißig',
                explain: {
                  en: 'Flextime (7–9) only starts in month two! For the first 4 weeks everyone begins together at 8:30 ("acht Uhr dreißig" = "halb neun").',
                  ne: '७ देखि ९ बजेको लचिलो समय दोस्रो महिनाबाट मात्र लागु हुन्छ। पहिलो ४ हप्ताचाहिँ सबैले सँगै ८:३० ("halb neun") मा सुरु गर्नुपर्छ।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was bekommen die neuen Auszubildenden heute in der Kantine?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein kostenloses Mittagessen mit einem Gutschein.' },
                  { key: 'b', label: 'b', text: 'Eine ermäßigte Fahrkarte für den Werksbus.' },
                  { key: 'c', label: 'c', text: 'Einen Rabatt auf vier Euro fünfzig.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Heute-vs.-Normalerweise-Falle',
                  en: 'Today vs. Normal Price Trap',
                  ne: 'आजको छुट र सामान्य मूल्यको जाल',
                },
                evidence: 'in Ihrer Begrüßungsmappe liegt ein blauer Gutschein, mit dem Sie heute komplett gratis essen',
                explain: {
                  en: '4.50 EUR is the normal trainee price, and bus passes are handed out tomorrow at reception. Today’s blue voucher gets them a completely free lunch.',
                  ne: '४.५० युरो सामान्य दिनको मूल्य हो र बस कार्ड भोलि रिसेप्सनमा मिल्छ। आजचाहिँ निलो कुपनबाट खाना पूरै निःशुल्क हुन्छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Wo dürfen private Smartphones während der Arbeitszeit verwendet werden?',
                options: [
                  { key: 'a', label: 'a', text: 'Überall außerhalb der Montagehalle.' },
                  { key: 'b', label: 'b', text: 'In den Büros, wenn der Ton aus ist.' },
                  { key: 'c', label: 'c', text: 'Nur in den vorgesehenen Pausenbereichen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Falsche-Annahme-Falle',
                  en: 'False-Assumption Correction Trap',
                  ne: 'गलत अनुमान सच्याउने जाल',
                },
                evidence: 'benutzen dürfen Sie sie wirklich nur in den gekennzeichneten Pausenbereichen',
                explain: {
                  en: 'She explicitly debunks the rumor that the ban is only in the assembly hall: phones must stay put away in offices too, and may ONLY be used in break zones.',
                  ne: 'मोबाइल प्रतिबन्ध वर्कसपमा मात्र होइन, अफिसमा पनि खल्ती/लकरमै राख्नुपर्छ — केवल तोकिएको ब्रेक क्षेत्रमा मात्र चलाउन पाइन्छ।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Was müssen Auszubildende tun, wenn sie morgens krank sind?',
                options: [
                  { key: 'a', label: 'a', text: 'Einem Kollegen aus dem Team schnell schreiben.' },
                  { key: 'b', label: 'b', text: 'Vor Beginn der Arbeit die Personalabteilung anrufen.' },
                  { key: 'c', label: 'c', text: 'Zuerst zum Arzt gehen und die Firma später informieren.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Reicht-nicht-Falle',
                  en: 'Not-Enough Action Trap',
                  ne: 'अपुरो कदमको जाल',
                },
                evidence: 'Rufen Sie unbedingt noch vor Ihrem Arbeitsbeginn direkt in der Personalabteilung an',
                explain: {
                  en: 'Messaging a teammate is explicitly rejected ("reicht nicht aus"), and the doctor’s electronic slip comes later. Calling HR before the shift starts is mandatory.',
                  ne: 'साथीलाई म्यासेज पठाएर मात्र पुग्दैन ("reicht nicht aus"), अनि डाक्टरको रिपोर्ट पछि आउँछ। काम सुरु हुनुअघि नै एचआरमा फोन गर्नुपर्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welcher Programmpunkt bildet heute den Abschluss?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Austausch mit älteren Auszubildenden.' },
                  { key: 'b', label: 'b', text: 'Ein kurzer Test am Computer.' },
                  { key: 'c', label: 'c', text: 'Ein Rundgang durch das Außenlager.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Reihenfolge- & Verschiebungsfalle',
                  en: 'Order & Postponement Trap',
                  ne: 'कार्यक्रमको क्रम र सरेको समयको जाल',
                },
                evidence: 'beenden wir den heutigen Tag um fünfzehn Uhr mit einer gemütlichen Fragerunde zusammen mit unseren Azubis aus dem zweiten Lehrjahr',
                explain: {
                  en: 'The computer safety test is right after lunch, and the outdoor warehouse tour was moved to Thursday due to rain. The final event today is the Q&A with 2nd-year trainees.',
                  ne: 'कम्प्युटर टेस्ट खानालगत्तै हुन्छ र बाहिरी गोदामको भ्रमण पानी परेर बिहीबार सरेको छ। आजको अन्तिम कार्यक्रम दोस्रो वर्षका प्रशिक्षार्थीसँगको कुराकानी हो।',
                },
              },
            ],
          },
        ],
      },

      // =======================================================================
      // HÖREN TEIL 3 · Alltagsgespräch (1× · 7 Aufgaben: 16–22 · Richtig/Falsch)
      // =======================================================================
      {
        teil: 3,
        title: 'Alltagsgespräch',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Gespräch zwischen zwei ehemaligen Mitschülern, die sich zufällig in einem Café treffen. Sie hören das Gespräch nur EINMAL. Entscheiden Sie bei den Aussagen 16 bis 22, ob sie „Richtig“ oder „Falsch“ sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Nadia und Tobias kennen sich noch aus der gemeinsamen Zeit an der Berufsschule.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch zwischen Nadia und Tobias',
            turns: [
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Mensch, Nadia! Was für eine Überraschung! Seit unserem Abschluss an der Berufsschule haben wir uns ja bestimmt zwei Jahre nicht mehr gesehen. Wie läuft es bei dir?',
                marks: [
                  ['Abschluss an der Berufsschule', 'clue'],
                ],
              },
              {
                speaker: 'Nadia',
                gender: 'female',
                de: 'Hallo Tobias, wie schön dich zu treffen! Mir geht es richtig gut. Ich habe vor zwei Monaten eine neue Stelle in einer kleinen Buchhandlung am Marktplatz angefangen.',
                marks: [
                  ['vor zwei Monaten eine neue Stelle in einer kleinen Buchhandlung', 'trap'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Toll! Arbeitest du dort direkt in Vollzeit? Du wolltest ja eigentlich noch eine Weiterbildung im Marketing machen.',
                marks: [
                  ['direkt in Vollzeit?', 'trap'],
                ],
              },
              {
                speaker: 'Nadia',
                gender: 'female',
                de: 'Genau, deshalb arbeite ich dort nur zwanzig Stunden pro Woche in Teilzeit. An drei Abenden besuche ich nämlich meinen Online-Kurs für Buchmarketing. Das lässt sich super kombinieren.',
                marks: [
                  ['nur zwanzig Stunden pro Woche in Teilzeit', 'answer'],
                  ['Online-Kurs für Buchmarketing', 'clue'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Klingt perfekt! Und wie war das Bewerbungsgespräch? In Buchhandlungen stellen sie doch sicher knifflige Fragen zu Literatur, oder?',
                marks: [
                  ['Bewerbungsgespräch', 'clue'],
                ],
              },
              {
                speaker: 'Nadia',
                gender: 'female',
                de: 'Ehrlich gesagt war es anders als erwartet. Der Inhaber wollte gar kein langes Quiz über Autoren machen, sondern hat mir ein kurzes Rollenspiel gegeben: Ich sollte einer fiktiven Kundin in fünf Minuten ein passendes Geschenk empfehlen. Das hat mir richtig Spaß gemacht!',
                marks: [
                  ['gar kein langes Quiz', 'trap'],
                  ['kurzes Rollenspiel gegeben', 'answer'],
                  ['in fünf Minuten ein passendes Geschenk empfehlen', 'answer'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'So eine praktische Aufgabe ist viel besser als trockene Theorie! Bei mir hat sich beruflich übrigens auch einiges verändert. Meine Agentur hat vor einem halben Jahr auf ein hybrides Modell umgestellt, ich bin also vier Tage im Homeoffice.',
                marks: [
                  ['vier Tage im Homeoffice', 'clue'],
                ],
              },
              {
                speaker: 'Nadia',
                gender: 'female',
                de: 'Vier Tage zu Hause? Fällt dir da nicht irgendwann die Decke auf den Kopf? Mir würden die Gespräche in der Kaffeeküche total fehlen.',
                marks: [
                  ['Gespräche in der Kaffeeküche total fehlen', 'trap'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Am Anfang war es tatsächlich ungewohnt still und ich war kurz skeptisch. Aber insgesamt bin ich total zufrieden, weil ich mir jeden Tag fast anderthalb Stunden im Stau spare. Außerdem hat meine Firma dreihundert Euro für einen guten Bürostuhl und eine Schreibtischlampe dazugegeben. Aber genug von mir – wie sehen denn deine Pläne nach dem Marketing-Kurs aus? Damals meintest du doch immer, du möchtest unbedingt nach Berlin ziehen.',
                marks: [
                  ['Am Anfang war es tatsächlich ungewohnt still', 'trap'],
                  ['insgesamt bin ich total zufrieden', 'answer'],
                  ['Firma dreihundert Euro für einen guten Bürostuhl und eine Schreibtischlampe dazugegeben', 'answer'],
                  ['Damals meintest du', 'trap'],
                  ['unbedingt nach Berlin ziehen', 'trap'],
                ],
              },
              {
                speaker: 'Nadia',
                gender: 'female',
                de: 'Ja, das war früher mein großer Traum. Aber inzwischen bleibe ich viel lieber hier in der Stadt, weil meine Familie in der Nähe wohnt und mein Chef mir nach dem Kurs sogar eine feste Stelle mit mehr Verantwortung angeboten hat.',
                marks: [
                  ['war früher mein großer Traum', 'clue'],
                  ['inzwischen bleibe ich viel lieber hier in der Stadt', 'answer'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Glückwunsch, das klingt nach einer echten Chance! Übrigens, ich helfe seit diesem Frühjahr jeden zweiten Mittwoch kostenlos im Jugendzentrum aus – wir schauen dort gemeinsam die Lebensläufe und Anschreiben von jungen Leuten an, die eine Ausbildung suchen. Falls du mal reinschauen willst, komm gern nächsten Mittwoch vorbei!',
                marks: [
                  ['jeden zweiten Mittwoch kostenlos im Jugendzentrum', 'answer'],
                  ['Lebensläufe und Anschreiben von jungen Leuten', 'answer'],
                  ['nächsten Mittwoch vorbei', 'trap'],
                ],
              },
              {
                speaker: 'Nadia',
                gender: 'female',
                de: 'Was für ein tolles Projekt! Nächsten Mittwoch schaffe ich es leider nicht, da habe ich bis zwanzig Uhr Spätschicht im Laden. Aber lass uns doch am Freitagabend in Ruhe einen Kaffee trinken, dann erzählst du mir alles genauer!',
                marks: [
                  ['Nächsten Mittwoch schaffe ich es leider nicht', 'answer'],
                  ['am Freitagabend in Ruhe einen Kaffee trinken', 'answer'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Super, Freitagabend passt mir wunderbar! Ich schicke dir nachher noch meine neue Nummer.',
                marks: [
                  ['Freitagabend passt mir wunderbar', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Nadia arbeitet seit zwei Monaten in Vollzeit in einer Buchhandlung.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Teilwahrheit-Falle',
                  en: 'Half-True Detail Trap',
                  ne: 'आधा सत्य र आधा गलत जाल',
                },
                evidence: 'deshalb arbeite ich dort nur zwanzig Stunden pro Woche in Teilzeit',
                explain: {
                  en: 'Two months and bookstore are true, but "Vollzeit" is wrong — she works only 20 hours part-time ("Teilzeit") so she can attend her evening course.',
                  ne: 'दुई महिना र किताब पसल त ठीक हो, तर फुल-टाइम होइन — बेलुकाको कोर्स गर्न उनले हप्तामा २० घण्टा पार्ट-टाइम ("Teilzeit") मात्र काम गर्छिन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Bei ihrem Bewerbungsgespräch musste Nadia eine praktische Aufgabe lösen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Oberbegriff-Paraphrase',
                  en: 'Category Paraphrase',
                  ne: 'समानार्थी अभिव्यक्ति',
                },
                evidence: 'hat mir ein kurzes Rollenspiel gegeben: Ich sollte einer fiktiven Kundin in fünf Minuten ein passendes Geschenk empfehlen',
                explain: {
                  en: 'Instead of an author quiz, the shop owner gave her a 5-minute roleplay to recommend a gift — which Tobias even sums up as "so eine praktische Aufgabe".',
                  ne: 'लेखकबारे प्रश्न सोध्नुको सट्टा ५ मिनेटमा ग्राहकलाई उपहार सिफारिस गर्ने रोलप्ले गराइयो, जुन व्यावहारिक काम ("praktische Aufgabe") हो।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Tobias bereut es, dass er meistens von zu Hause aus arbeitet.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Anfangs-Skepsis-Falle',
                  en: 'Initial-Doubt vs. Final Feeling Trap',
                  ne: 'सुरुको शंका र अन्तिम सन्तुष्टिको जाल',
                },
                evidence: 'Am Anfang war es tatsächlich ungewohnt still … Aber insgesamt bin ich total zufrieden',
                explain: {
                  en: 'He felt it was unusually quiet at first, which is the trap. His real verdict is the opposite: overall he is totally happy because he skips 90 minutes of traffic.',
                  ne: 'सुरुमा अलि सुनसान लागेको मात्र हो। समग्रमा ऊ एकदमै सन्तुष्ट छ ("insgesamt bin ich total zufrieden") किनकि दैनिक ट्राफिक जामको समय बच्छ।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Tobias musste die gesamte Ausstattung für sein Homeoffice allein bezahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Allein-vs.-Zuschuss-Falle',
                  en: 'Self-Paid vs. Company Subsidy Trap',
                  ne: 'आफैँ तिरेको कि कम्पनीले सहयोग गरेको जाल',
                },
                evidence: 'Außerdem hat meine Firma dreihundert Euro für einen guten Bürostuhl und eine Schreibtischlampe dazugegeben',
                explain: {
                  en: 'He did NOT pay for everything himself — his company pitched in 300 euros ("dazugegeben") for a good office chair and desk lamp.',
                  ne: 'उसले सबै खर्च आफैँ तिर्नुपरेन — उसको कम्पनीले राम्रो कुर्सी र टेबल ल्याम्पका लागि ३०० युरो थपिदियो ("dazugegeben")।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Nadia möchte inzwischen lieber in ihrer aktuellen Stadt bleiben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Früher-vs.-Inzwischen-Wechsel',
                  en: 'Old Dream vs. Current Plan',
                  ne: 'पुरानो सपना र अहिलेको निर्णय',
                },
                evidence: 'Ja, das war früher mein großer Traum. Aber inzwischen bleibe ich viel lieber hier in der Stadt',
                explain: {
                  en: 'Moving to Berlin was her old dream ("früher"). Now ("inzwischen") she clearly prefers staying in her current city near her family and with a permanent job offer.',
                  ne: 'बर्लिन जाने कुरा पुरानो सपना ("früher") थियो। अहिले ("inzwischen") परिवार र नयाँ पक्का जागिरको अवसरले यही सहरमा बस्ने निर्णय गरेकी छिन्।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Tobias unterstützt Jugendliche freiwillig bei ihren Bewerbungsunterlagen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Kostenlos-als-Ehrenamt',
                  en: 'Volunteering Paraphrase',
                  ne: 'स्वयंसेवाको समानार्थी अर्थ',
                },
                evidence: 'helfe seit diesem Frühjahr jeden zweiten Mittwoch kostenlos im Jugendzentrum aus – wir schauen dort gemeinsam die Lebensläufe und Anschreiben von jungen Leuten an',
                explain: {
                  en: 'He helps out for free ("kostenlos" = voluntary) every second Wednesday checking young people’s CVs and cover letters ("Bewerbungsunterlagen").',
                  ne: 'ऊ हरेक दोस्रो बुधबार युवा केन्द्रमा निःशुल्क रूपमा युवाहरूको बायोडाटा र निवेदन हेर्न सघाउँछ।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Die beiden wollen sich am nächsten Mittwoch im Jugendzentrum wiedersehen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Abgelehnter-Vorschlag-Falle',
                  en: 'Rejected Suggestion Trap',
                  ne: 'अस्वीकार भएको प्रस्तावको जाल',
                },
                evidence: 'Nächsten Mittwoch schaffe ich es leider nicht … Aber lass uns doch am Freitagabend in Ruhe einen Kaffee trinken',
                explain: {
                  en: 'Tobias invites her for Wednesday, but Nadia works the late shift until 8 p.m. Instead, they agree to meet for coffee on Friday evening.',
                  ne: 'तोबियासले बुधबार बोलाए पनि नादियाको बेलुका ८ बजेसम्म काम छ। त्यसैले उनीहरूले शुक्रबार बेलुका कफी भेट्ने तय गर्छन्।',
                },
              },
            ],
          },
        ],
      },

      // =======================================================================
      // HÖREN TEIL 4 · Radiodiskussion (2× · 8 Aufgaben: 23–30 · a / b / c)
      // =======================================================================
      {
        teil: 4,
        title: 'Radiodiskussion',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören eine Diskussion im Radio zum Thema „Unbezahlte Praktika – Sprungbrett oder Ausbeutung?“. Sie hören die Sendung zweimal. Ordnen Sie jede Aussage (23 bis 30) der richtigen Person zu: a Moderatorin, b Herr Meier oder c Frau Lindner.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer begrüßt die Gäste im Studio und nennt das Thema der Sendung?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin Sabine Vogt' },
            { key: 'b', label: 'b', text: 'Herr Frank Meier' },
            { key: 'c', label: 'c', text: 'Frau Katja Lindner' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion: Unbezahlte Praktika – Chance oder Problem?',
            turns: [
              {
                speaker: 'Moderatorin Sabine Vogt',
                gender: 'female',
                de: 'Guten Abend bei „Arbeitswelt aktuell“! Heute diskutieren wir eine Frage, die viele junge Menschen bewegt: Sind unbezahlte Praktika ein wichtiges Sprungbrett in den Beruf oder einfach unfair? Im Studio begrüße ich Frank Meier, Personalleiter eines mittelständischen Technikbetriebs, und Katja Lindner, Masterstudentin der Medienwirtschaft. Schön, dass Sie beide da sind!',
                marks: [
                  ['Arbeitswelt aktuell', 'clue'],
                  ['Personalleiter', 'clue'],
                  ['Masterstudentin', 'clue'],
                ],
              },
              {
                speaker: 'Frau Katja Lindner',
                gender: 'female',
                de: 'Vielen Dank für die Einladung! Ich spreche da wirklich aus eigener Erfahrung. Während meines Bachelorstudiums habe ich gleich zwei dreimonatige Praktika gemacht, für die ich keinen einzigen Cent gesehen habe. Erst beim dritten Versuch habe ich endlich eine fair bezahlte Stelle bekommen.',
                marks: [
                  ['zwei dreimonatige Praktika gemacht, für die ich keinen einzigen Cent gesehen habe', 'answer'],
                ],
              },
              {
                speaker: 'Herr Frank Meier',
                gender: 'male',
                de: 'Frau Lindner, ich verstehe Ihren Frust bei längeren Einsätzen total. Gleichzeitig muss man fair bleiben: Gerade kleine Handwerksbetriebe oder junge Agenturen haben bei kurzen Orientierungspraktika von zwei oder drei Wochen oft gar nicht das Budget für ein Gehalt – und die Betreuung kostet unsere Mitarbeitenden schließlich auch wertvolle Arbeitszeit.',
                marks: [
                  ['Gerade kleine Handwerksbetriebe oder junge Agenturen', 'answer'],
                  ['bei kurzen Orientierungspraktika', 'clue'],
                  ['gar nicht das Budget für ein Gehalt', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin Sabine Vogt',
                gender: 'female',
                de: 'Da möchte ich kurz eine Zahl aus unserer Hörer-Umfrage einwerfen, Herr Meier. Wenn man heute in einer Universitätsstadt studiert, zahlt man allein für ein kleines WG-Zimmer oft über fünfhundert Euro Miete. Viele Studierende ohne wohlhabende Eltern können sich selbst zwei Monate ohne Einkommen schlicht nicht leisten.',
                marks: [
                  ['allein für ein kleines WG-Zimmer oft über fünfhundert Euro Miete', 'answer'],
                  ['ohne Einkommen schlicht nicht leisten', 'answer'],
                ],
              },
              {
                speaker: 'Herr Frank Meier',
                gender: 'male',
                de: 'Das stimmt natürlich, und bei uns im Betrieb zahlen wir ab sechs Wochen auch eine ordentliche Aufwandsentschädigung. Mir ist aber wichtig zu betonen, was ein Praktikum langfristig bringt: Mehr als die Hälfte unserer heutigen Berufseinsteiger hat ursprünglich als Praktikant bei uns angefangen und direkt danach einen festen Vertrag bekommen.',
                marks: [
                  ['ab sechs Wochen auch eine ordentliche Aufwandsentschädigung', 'trap'],
                  ['Mehr als die Hälfte unserer heutigen Berufseinsteiger hat ursprünglich als Praktikant bei uns angefangen', 'answer'],
                  ['direkt danach einen festen Vertrag bekommen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin Sabine Vogt',
                gender: 'female',
                de: 'Das klingt nach einer guten Perspektive, Herr Meier. Frau Lindner, haben Sie das in Ihren Praktika auch so erlebt?',
                marks: [
                  ['guten Perspektive', 'clue'],
                ],
              },
              {
                speaker: 'Frau Katja Lindner',
                gender: 'female',
                de: 'Das klingt bei Ihrer Firma wirklich vorbildlich, Herr Meier. Leider sieht die Realität oft anders aus. Viele Betriebe werben stolz mit kostenlosem Kaffee und einem Tischkicker im Büro, aber am Ende kopiert man nur Papiere. Für mich zählen klare Lernziele und regelmäßige Rückmeldungen viel mehr als solche Gratis-Extras.',
                marks: [
                  ['kostenlosem Kaffee und einem Tischkicker', 'trap'],
                  ['klare Lernziele und regelmäßige Rückmeldungen viel mehr als solche Gratis-Extras', 'answer'],
                ],
              },
              {
                speaker: 'Herr Frank Meier',
                gender: 'male',
                de: 'Solche schwarzen Schafe schaden natürlich dem Ruf der gesamten Branche, da widerspreche ich Ihnen überhaupt nicht.',
                marks: [
                  ['schaden natürlich dem Ruf', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin Sabine Vogt',
                gender: 'female',
                de: 'Da sehe ich ehrlich gesagt auch die Hochschulen in der Pflicht. Ich finde, die Studienberatung sollte Partnerfirmen viel genauer unter die Lupe nehmen, bevor sie Praktikumsplätze auf ihren schwarzen Brettern weiterempfiehlt. Sonst landen Studierende immer wieder bei denselben schlechten Adressen.',
                marks: [
                  ['Ich finde, die Studienberatung sollte Partnerfirmen viel genauer unter die Lupe nehmen', 'answer'],
                  ['bevor sie Praktikumsplätze auf ihren schwarzen Brettern weiterempfiehlt', 'clue'],
                ],
              },
              {
                speaker: 'Frau Katja Lindner',
                gender: 'female',
                de: 'Absolut! Und ich rate auch allen Kommilitonen, im Vorstellungsgespräch mutiger zu sein. Man sollte unbedingt schon vor der Vertragsunterschrift ganz offen nach der Bezahlung und den Arbeitszeiten fragen, statt aus Höflichkeit zu schweigen.',
                marks: [
                  ['schon vor der Vertragsunterschrift ganz offen nach der Bezahlung und den Arbeitszeiten fragen', 'answer'],
                ],
              },
              {
                speaker: 'Herr Frank Meier',
                gender: 'male',
                de: 'Da gebe ich Ihnen hundertprozentig recht – eine sachliche Frage zum Gehalt wirkt auf Personaler sogar professionell! Und wenn wir ehrlich sind: Klare, verbindliche Mindestregeln für Praktika nützen auf Dauer auch uns Arbeitgebern. Wer fair ausbildet, spricht sich herum und findet in Zeiten des Fachkräftemangels viel leichter motivierte junge Leute.',
                marks: [
                  ['sachliche Frage zum Gehalt wirkt auf Personaler sogar professionell', 'trap'],
                  ['verbindliche Mindestregeln für Praktika nützen auf Dauer auch uns Arbeitgebern', 'answer'],
                  ['findet in Zeiten des Fachkräftemangels viel leichter motivierte junge Leute', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin Sabine Vogt',
                gender: 'female',
                de: 'Das ist ein starkes Schlusswort, dem wir sicher alle zustimmen können. Herzlichen Dank für diese offene Runde an Sie beide, und Ihnen am Radio noch einen angenehmen Abend!',
                marks: [
                  ['starkes Schlusswort', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Wer hat selbst mehr als ein Praktikum ohne Gehalt gemacht?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Vogt' },
                  { key: 'b', label: 'b', text: 'Herr Frank Meier' },
                  { key: 'c', label: 'c', text: 'Frau Katja Lindner' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Erfahrungsbericht-Zuordnung',
                  en: 'Personal Experience Match',
                  ne: 'व्यक्तिगत अनुभव कसको हो',
                },
                evidence: 'Während meines Bachelorstudiums habe ich gleich zwei dreimonatige Praktika gemacht, für die ich keinen einzigen Cent gesehen habe',
                explain: {
                  en: 'Katja Lindner shares right at the start that she completed two unpaid 3-month internships during her Bachelor’s degree.',
                  ne: 'काट्या लिन्डनरले सुरुमै आफ्नो स्नातक पढाइको बेला पैसा नपाइने दुईवटा तीन-महिने इन्टर्नसिप गरेको बताउँछिन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Wer zeigt Verständnis dafür, dass kleine Firmen bei kurzen Praktika nichts zahlen können?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Vogt' },
                  { key: 'b', label: 'b', text: 'Herr Frank Meier' },
                  { key: 'c', label: 'c', text: 'Frau Katja Lindner' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Perspektiven-Kontrast',
                  en: 'Employer Viewpoint Match',
                  ne: 'रोजगारदाताको दृष्टिकोण',
                },
                evidence: 'Gerade kleine Handwerksbetriebe oder junge Agenturen haben bei kurzen Orientierungspraktika von zwei oder drei Wochen oft gar nicht das Budget',
                explain: {
                  en: 'HR manager Frank Meier points out that small workshops and young agencies often lack the budget for short 2–3 week orientation internships.',
                  ne: 'एचआर प्रमुख फ्र्याङ्क मायरले साना कम्पनीसँग २–३ हप्ताको छोटो इन्टर्नसिपमा तलब दिने बजेट हुँदैन भनेर बचाउ गर्छन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Wer weist auf die hohen Wohnkosten für Studierende hin?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Vogt' },
                  { key: 'b', label: 'b', text: 'Herr Frank Meier' },
                  { key: 'c', label: 'c', text: 'Frau Katja Lindner' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-als-Sprecherin-Falle',
                  en: 'Host-Speaks-Fact Trap',
                  ne: 'प्रस्तोताले नै राखेको तर्क',
                },
                evidence: 'zahlt man allein für ein kleines WG-Zimmer oft über fünfhundert Euro Miete',
                explain: {
                  en: 'Don’t assume the student makes every pro-student point! Here the host Sabine Vogt brings up 500+ euro room rents from a listener survey.',
                  ne: 'विद्यार्थीको पक्षमा सधैँ विद्यार्थी अतिथिले नै बोल्छिन् भन्ने नसोच्नुहोस् — ५०० युरोभन्दा बढी कोठा भाडाको कुरा प्रस्तोता साबिनाले उठाएकी हुन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Wer berichtet, dass viele ehemalige Praktikanten später eine feste Stelle im selben Betrieb erhalten?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Vogt' },
                  { key: 'b', label: 'b', text: 'Herr Frank Meier' },
                  { key: 'c', label: 'c', text: 'Frau Katja Lindner' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Betriebs-Statistik',
                  en: 'Company Track-Record Match',
                  ne: 'कम्पनीको अनुभव पहिचान',
                },
                evidence: 'Mehr als die Hälfte unserer heutigen Berufseinsteiger hat ursprünglich als Praktikant bei uns angefangen und direkt danach einen festen Vertrag bekommen',
                explain: {
                  en: 'Frank Meier notes that over half of his company’s junior hires started out as interns there and got permanent contracts afterward.',
                  ne: 'फ्र्याङ्क मायरले आफ्नो कम्पनीका आधाभन्दा बढी नयाँ कर्मचारी पहिले त्यहीँ इन्टर्न भएर पछि स्थायी भएको बताउँछन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Wer findet gute Anleitung wichtiger als kostenlose Zusatzangebote am Arbeitsplatz?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Vogt' },
                  { key: 'b', label: 'b', text: 'Herr Frank Meier' },
                  { key: 'c', label: 'c', text: 'Frau Katja Lindner' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Beispiel-zu-Oberbegriff',
                  en: 'Example-to-Concept Match',
                  ne: 'उदाहरणबाट मुख्य भाव चिन्ने',
                },
                evidence: 'Für mich zählen klare Lernziele und regelmäßige Rückmeldungen viel mehr als solche Gratis-Extras',
                explain: {
                  en: 'Katja Lindner contrasts free coffee and foosball ("kostenlose Zusatzangebote") against clear learning goals and regular feedback ("gute Anleitung").',
                  ne: 'काट्याले निःशुल्क कफी र खेलभन्दा स्पष्ट सिक्ने लक्ष्य र नियमित सल्लाह-सुझाव धेरै महत्त्वपूर्ण हुन्छ भन्छिन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wer fordert, dass Hochschulen Betriebe vor einer Empfehlung besser kontrollieren sollten?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Vogt' },
                  { key: 'b', label: 'b', text: 'Herr Frank Meier' },
                  { key: 'c', label: 'c', text: 'Frau Katja Lindner' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Eigene-Meinung-der-Moderatorin',
                  en: 'Host’s Own Proposal',
                  ne: 'प्रस्तोताको आफ्नै सुझाव',
                },
                evidence: 'Ich finde, die Studienberatung sollte Partnerfirmen viel genauer unter die Lupe nehmen, bevor sie Praktikumsplätze auf ihren schwarzen Brettern weiterempfiehlt',
                explain: {
                  en: 'Sabine Vogt states her own opinion clearly ("Ich finde…"): university advising offices should inspect partner firms ("unter die Lupe nehmen") before posting their offers.',
                  ne: 'प्रस्तोता साबिनाले नै स्पष्ट मत राख्छिन् कि कलेज/युनिभर्सिटीले कम्पनीको राम्रो जाँच गरेर मात्र इन्टर्नसिप सूचना टाँस्नुपर्छ।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Wer rät jungen Leuten, das Thema Geld schon vor dem Unterschreiben offen anzusprechen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Vogt' },
                  { key: 'b', label: 'b', text: 'Herr Frank Meier' },
                  { key: 'c', label: 'c', text: 'Frau Katja Lindner' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Initiator vs. Agreer Trap',
                  ne: 'सुझाव दिने र समर्थन गर्नेबीचको जाल',
                },
                evidence: 'Man sollte unbedingt schon vor der Vertragsunterschrift ganz offen nach der Bezahlung und den Arbeitszeiten fragen',
                explain: {
                  en: 'Careful! Meier agrees in the next turn, which is the trap. Katja Lindner is the one who gives this advice ("ich rate auch allen Kommilitonen…").',
                  ne: 'होसियार! मायरले पछि समर्थन मात्र गर्छन्। खासमा सही गर्नुअघि नै तलबबारे खुलेर सोध्ने सल्लाह काट्याले दिएकी हुन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Wer glaubt, dass feste Regeln für faire Praktika auch den Unternehmen selbst helfen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Sabine Vogt' },
                  { key: 'b', label: 'b', text: 'Herr Frank Meier' },
                  { key: 'c', label: 'c', text: 'Frau Katja Lindner' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Rollenklischee-Falle',
                  en: 'Role-Stereotype Trap',
                  ne: 'भूमिकाको अनुमानमा फस्ने जाल',
                },
                evidence: 'Klare, verbindliche Mindestregeln für Praktika nützen auf Dauer auch uns Arbeitgebern',
                explain: {
                  en: 'Even though he represents employers, Frank Meier concludes that clear minimum standards benefit companies too by helping them attract motivated young talent.',
                  ne: 'रोजगारदाताको प्रतिनिधि भए पनि फ्र्याङ्क मायरले नै स्पष्ट न्यूनतम नियमले लामो समयमा कम्पनीलाई नै फाइदा गर्छ र राम्रा युवा तान्न सजिलो हुन्छ भन्छन्।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  lesen: {
    minutes: 65,
    parts: [
      // =======================================================================
      // LESEN TEIL 1 · Blog / Tagebuch (6 Aufgaben: 1–6 · Richtig / Falsch)
      // =======================================================================
      {
        teil: 1,
        title: 'Blog / Tagebuch',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie den folgenden Blogbeitrag von Lakshmi über ihren ersten Nebenjob in Deutschland. Entscheiden Sie danach für die Aussagen 1 bis 6, ob sie „Richtig“ oder „Falsch“ sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Lakshmi arbeitet seit einem Monat neben ihrem Kurs in einer Bäckerei.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'lakshmis-start-in-leipzig.de',
            subhead: 'Sonntag, 18. Oktober · Mein erster Monat hinter der Bäckereitheke',
            paragraphs: [
              {
                de: 'Hallo zusammen! Kaum zu glauben, aber mein erster Monat in meinem Nebenjob bei der Bio-Bäckerei „Korn & Ofen“ ist schon vorbei. Bevor ich diese Stelle gefunden habe, hatte ich wochenlang auf verschiedenen Internetportalen nach einem Studentenjob gesucht und mindestens zwanzig Online-Bewerbungen verschickt – leider ohne eine einzige positive Antwort.',
                marks: [
                  ['erster Monat in meinem Nebenjob bei der Bio-Bäckerei', 'clue'],
                  ['auf verschiedenen Internetportalen nach einem Studentenjob gesucht', 'trap'],
                  ['leider ohne eine einzige positive Antwort', 'answer'],
                ],
              },
              {
                de: 'Am Ende hat mir der Zufall geholfen: Meine Nachbarin im Haus erzählte mir im Treppenhaus, dass der Bäcker zwei Straßen weiter dringend Unterstützung im Verkauf sucht. Am nächsten Tag bin ich einfach persönlich mit meinem Lebenslauf hingegangen. Der Chef war sofort sympathisch und hat mich direkt für den übernächsten Vormittag zu einem vierstündigen Probearbeiten eingeladen, damit wir beide sehen konnten, ob die Arbeit passt.',
                marks: [
                  ['Meine Nachbarin im Haus erzählte mir', 'answer'],
                  ['direkt für den übernächsten Vormittag zu einem vierstündigen Probearbeiten eingeladen', 'answer'],
                ],
              },
              {
                de: 'Jetzt habe ich einen festen Plan, der super zu meinem Deutschkurs passt. Dienstag- und Donnerstagnachmittag stehe ich nach dem Unterricht von vierzehn bis achtzehn Uhr im Laden. Nur am Samstag muss mein Wecker richtig früh klingeln, denn dann übernehme ich die Frühschicht ab sechs Uhr morgens – wenn die ersten Brötchen noch warm aus dem Ofen kommen.',
                marks: [
                  ['Dienstag- und Donnerstagnachmittag', 'answer'],
                  ['Nur am Samstag', 'answer'],
                  ['Frühschicht ab sechs Uhr morgens', 'trap'],
                ],
              },
              {
                de: 'Die ersten Tage waren trotzdem ganz schön aufregend. Die Kasse habe ich schnell verstanden, aber die über zwanzig verschiedenen Brotsorten haben mir anfangs echtes Kopfzerbrechen bereitet! Ständig habe ich das Dinkelvollkornbrot mit dem Roggenmischbrot verwechselt, bis mir meine Kollegin Katrin kleine Zettel mit den Zutaten hinter die Theke geklebt hat.',
                marks: [
                  ['Die Kasse habe ich schnell verstanden', 'trap'],
                  ['über zwanzig verschiedenen Brotsorten haben mir anfangs echtes Kopfzerbrechen bereitet', 'answer'],
                  ['Dinkelvollkornbrot mit dem Roggenmischbrot verwechselt', 'clue'],
                ],
              },
              {
                de: 'Was ich an diesem Team besonders schätze, ist die herzliche Atmosphäre. Niemand muss in der Pause etwas aus einem Supermarkt mitbringen: Alle Mitarbeitenden dürfen sich kostenlos frische Brötchen, Obst und Kaffee nehmen, und abends bekommen wir oft noch ein halbes Brot mit nach Hause, das sonst übrig bleiben würde.',
                marks: [
                  ['Niemand muss in der Pause etwas aus einem Supermarkt mitbringen', 'answer'],
                  ['kostenlos frische Brötchen, Obst und Kaffee nehmen', 'answer'],
                ],
              },
              {
                de: 'Noch wichtiger als das eigene Gehalt ist für mich aber ein anderer Gewinn: Vor einem Monat war ich noch total nervös, wenn fremde Leute schnell mit mir gesprochen haben. Durch die vielen kurzen Gespräche mit unseren Stammkunden bin ich beim Deutschsprechen inzwischen viel lockerer und mutiger geworden – genau das gibt mir jetzt auch das Selbstvertrauen für meine Bewerbung um einen Ausbildungsplatz im nächsten Jahr!',
                marks: [
                  ['Vor einem Monat war ich noch total nervös', 'trap'],
                  ['Durch die vielen kurzen Gespräche mit unseren Stammkunden', 'answer'],
                  ['beim Deutschsprechen inzwischen viel lockerer und mutiger geworden', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Lakshmi hat ihren Nebenjob über eine Stellenanzeige im Internet bekommen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Erfolgloser-Versuch-Falle',
              en: 'Failed-Attempt Trap',
              ne: 'असफल प्रयासको जाल',
            },
            evidence: 'hatte ich wochenlang auf verschiedenen Internetportalen … gesucht … leider ohne eine einzige positive Antwort. Am Ende … Meine Nachbarin im Haus erzählte mir',
            explain: {
              en: 'Her online searches brought zero positive replies. She actually got the job through a tip from her neighbor and by walking in personally.',
              ne: 'अनलाइन खोज्दा एउटै पनि सकारात्मक जवाफ आएन। खासमा छिमेकीको सल्लाह सुनेर आफैँ पसलमा जाँदा उनले यो काम पाइन्।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Vor dem festen Vertrag konnte Lakshmi einen Vormittag lang zur Probe arbeiten.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Detail-Bestätigung',
              en: 'Direct Detail Match',
              ne: 'सीधा तथ्य मिलान',
            },
            evidence: 'hat mich direkt für den übernächsten Vormittag zu einem vierstündigen Probearbeiten eingeladen',
            explain: {
              en: 'The bakery owner invited her to a 4-hour trial shift ("Probearbeiten") two mornings later so both sides could test if the job fit.',
              ne: 'साहुले काम मिल्छ कि मिल्दैन हेर्न पर्सीपल्ट बिहान ४ घण्टा परीक्षण काम ("Probearbeiten") का लागि बोलाए।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Lakshmi beginnt ihre Arbeit in der Bäckerei immer schon um sechs Uhr morgens.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Immer-vs.-Nur-Falle',
              en: 'Always vs. Only-Once Trap',
              ne: 'सधैँ र कहिलेकाहीँको जाल',
            },
            evidence: 'Dienstag- und Donnerstagnachmittag stehe ich nach dem Unterricht von vierzehn bis achtzehn Uhr im Laden. Nur am Samstag … Frühschicht ab sechs Uhr morgens',
            explain: {
              en: 'Watch out for "immer"! She works afternoons (14:00–18:00) on Tuesdays and Thursdays, and ONLY starts at 6 a.m. on Saturdays.',
              ne: '"immer" (सधैँ) शब्दमा जाल छ! मङ्गलबार र बिहीबार उनी दिउँसो २–६ काम गर्छिन्; बिहान ६ बजेको सिफ्ट त शनिबार मात्र हो।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'In der Anfangszeit hatte Lakshmi Schwierigkeiten, die vielen Brotsorten richtig zu unterscheiden.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Redewendung-Paraphrase',
              en: 'Idiom-to-Plain-German Match',
              ne: 'उखानको सामान्य अर्थ मिलान',
            },
            evidence: 'die über zwanzig verschiedenen Brotsorten haben mir anfangs echtes Kopfzerbrechen bereitet! Ständig habe ich das Dinkelvollkornbrot mit dem Roggenmischbrot verwechselt',
            explain: {
              en: '"Kopfzerbrechen bereitet" (gave me a real headache) and constantly mixing up two bread types directly match having trouble telling the breads apart.',
              ne: 'सुरुमा २० भन्दा बढी थरी पाउरोटी छुट्याउन टाउको दुखाइ ("Kopfzerbrechen") भएको र बारम्बार झुक्किएको कुरा वाक्यसँग मिल्छ।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'In den Pausen dürfen sich die Angestellten kostenlos Essen und Getränke aus der Bäckerei nehmen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Direkte-Bestätigung',
              en: 'Direct Benefit Match',
              ne: 'सीधा सुविधाको मिलान',
            },
            evidence: 'Alle Mitarbeitenden dürfen sich kostenlos frische Brötchen, Obst und Kaffee nehmen',
            explain: {
              en: 'Nobody needs to buy snacks outside — all staff can freely take fresh rolls, fruit, and coffee ("kostenlos") during breaks.',
              ne: 'कसैले बाहिरबाट खाजा किन्नुपर्दैन; सबै कर्मचारीले ब्रेकमा पसलकै ताजा पाउरोटी, फलफूल र कफी निःशुल्क लिन पाउँछन्।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Lakshmi ist beim Deutschsprechen mit Kunden immer noch genauso nervös wie am Anfang.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Früher-vs.-Inzwischen-Falle',
              en: 'Before-vs.-Now Trap',
              ne: 'पहिलेको डर र अहिलेको सुधारको जाल',
            },
            evidence: 'Vor einem Monat war ich noch total nervös … bin ich beim Deutschsprechen inzwischen viel lockerer und mutiger geworden',
            explain: {
              en: 'Being nervous was how she felt a month ago ("Vor einem Monat"). Now ("inzwischen"), chatting daily with regular customers made her much more relaxed and confident.',
              ne: 'आत्तिने कुरा एक महिनाअघिको मात्र हो ("Vor einem Monat")। नियमित ग्राहकसँग बोल्दै जाँदा अहिले उनी धेरै सहज र आत्मविश्वासी भइसकेकी छिन्।',
            },
          },
        ],
      },

      // =======================================================================
      // LESEN TEIL 2 · Zwei Pressetexte (6 Aufgaben: 7–12 · MC3)
      // =======================================================================
      {
        teil: 2,
        title: 'Zwei Pressetexte',
        suggestedMin: 20,
        directionsDe:
          'Lesen Sie die beiden Zeitungsartikel und lösen Sie danach die Aufgaben 7 bis 12 (jeweils drei Fragen pro Text). Wählen Sie immer die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Worum geht es in Text 1 hauptsächlich?',
          options: [
            { key: 'a', label: 'a', text: 'Um ein neues Arbeitszeitmodell in einem Handwerksbetrieb.' },
            { key: 'b', label: 'b', text: 'Um die Schließung einer Berufsschule in Süddeutschland.' },
            { key: 'c', label: 'c', text: 'Um höhere Stromkosten für private Haushalte.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Vier-Tage-Woche im Handwerk – geht das wirklich?',
            subhead: 'Wirtschaft regional · Ausgabe Süd',
            paragraphs: [
              {
                de: 'Jahrelang galt im deutschen Handwerk eine feste Regel: Auf Baustellen wird von Montag bis Freitag voll gearbeitet. Der Elektrobetrieb Kranz in Ulm hat diese Gewohnheit vor acht Monaten mutig geändert. Seitdem arbeiten alle vierundzwanzig Mitarbeitenden nur noch von Montag bis Donnerstag jeweils neun Stunden – bei vollem Monatslohn.',
                marks: [
                  ['von Montag bis Donnerstag jeweils neun Stunden', 'clue'],
                  ['bei vollem Monatslohn', 'trap'],
                ],
              },
              {
                de: 'Der Auslöser für das Experiment war keineswegs ein Mangel an Aufträgen, im Gegenteil: Die Auftragsbücher waren voll, aber Firmenchef Peter Kranz fand kaum noch Bewerber für offene Stellen und Ausbildungsplätze. „Junge Leute wollen heute mehr Zeit für Familie, Sport oder Hobbys“, erklärt Kranz. „Mit dem freien Freitag wollten wir als Arbeitgeber wieder richtig attraktiv werden.“',
                marks: [
                  ['keineswegs ein Mangel an Aufträgen', 'trap'],
                  ['fand kaum noch Bewerber für offene Stellen und Ausbildungsplätze', 'answer'],
                  ['als Arbeitgeber wieder richtig attraktiv werden', 'answer'],
                ],
              },
              {
                de: 'Natürlich fragten sich anfangs viele Stammkunden, was bei einem dringenden Stromausfall am Freitag passiert. Die Lösung ist einfach: Ein kleines Team aus zwei Technikern übernimmt jede Woche im Wechsel den Freitags-Notdienst. Wer am Freitag bereitsteht, bekommt dafür den folgenden Montag frei und hat ebenfalls ein langes Wochenende.',
                marks: [
                  ['Team aus zwei Technikern übernimmt jede Woche im Wechsel den Freitags-Notdienst', 'answer'],
                  ['bekommt dafür den folgenden Montag frei', 'answer'],
                ],
              },
              {
                de: 'Nach dem ersten halben Jahr zieht der Betrieb eine überraschend positive Bilanz. Die Zahl der Krankheitstage ist spürbar gesunken, weil sich das Team am verlängerten Wochenende besser erholt. Noch beeindruckender für den Chef: Auf die letzten drei Stellenanzeigen gingen fast doppelt so viele Bewerbungen ein wie im Jahr zuvor, und kein einziger Kunde hat wegen der Umstellung gekündigt.',
                marks: [
                  ['Zahl der Krankheitstage ist spürbar gesunken', 'answer'],
                  ['fast doppelt so viele Bewerbungen ein', 'answer'],
                  ['kein einziger Kunde hat wegen der Umstellung gekündigt', 'trap'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Bewerbung ohne Foto und Namen – gerechter für alle?',
            subhead: 'Beruf & Gesellschaft · Magazin am Sonntag',
            paragraphs: [
              {
                de: 'Wer sich in Deutschland um eine Stelle bewirbt, legt meistens automatisch ein gepflegtes Foto bei und nennt oben im Lebenslauf Alter, Geburtsort und Nachnamen. In einem zwölfmonatigen Modellprojekt in Bremen wollten jedoch rund zwanzig Behörden und mittelständische IT-Firmen genau darauf verzichten.',
                marks: [
                  ['Foto', 'clue'],
                  ['Alter, Geburtsort und Nachnamen', 'clue'],
                  ['genau darauf verzichten', 'answer'],
                ],
              },
              {
                de: 'Bei diesem sogenannten anonymisierten Verfahren werden im ersten Schritt ausschließlich fachliche Qualifikationen geprüft: Zeugnisse, Berufserfahrung, Sprachkenntnisse und bisherige Projekte. Persönliche Daten wie Name, Geschlecht, Alter oder Bild bleiben für die Personalabteilung zunächst unsichtbar.',
                marks: [
                  ['ausschließlich fachliche Qualifikationen geprüft', 'trap'],
                  ['Persönliche Daten wie Name, Geschlecht, Alter oder Bild bleiben für die Personalabteilung zunächst unsichtbar', 'answer'],
                ],
              },
              {
                de: 'Die wissenschaftliche Auswertung aus Bremen zeigt eine deutliche Wirkung. Bewerberinnen und Bewerber mit ausländisch klingenden Namen sowie ältere Fachkräfte über fünfzig wurden rund dreißig Prozent häufiger zu einem Vorstellungsgespräch eingeladen als im Vergleichszeitraum davor. Die finale Entscheidung fiel danach ganz normal in persönlichen Gesprächen vor Ort.',
                marks: [
                  ['mit ausländisch klingenden Namen sowie ältere Fachkräfte über fünfzig', 'answer'],
                  ['rund dreißig Prozent häufiger zu einem Vorstellungsgespräch eingeladen', 'answer'],
                  ['in persönlichen Gesprächen vor Ort', 'trap'],
                ],
              },
              {
                de: 'Trotz dieser Zahlen sind längst nicht alle Personalchefs begeistert. Einige Kritiker bemängeln, dass Bewerbungsunterlagen ohne Foto und persönliche Angaben sehr trocken wirken und man im ersten Durchgang kaum etwas über die Persönlichkeit der Kandidaten erfährt. Befürworter halten dagegen, dass man den Menschen im Gespräch ohnehin kennenlernt – aber eben erst dann, wenn alle eine faire erste Chance bekommen haben.',
                marks: [
                  ['Einige Kritiker bemängeln', 'clue'],
                  ['kaum etwas über die Persönlichkeit der Kandidaten erfährt', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: '(Text 1) Warum hat Peter Kranz die Vier-Tage-Woche in seiner Firma getestet?',
            options: [
              { key: 'a', label: 'a', text: 'Weil der Betrieb zu wenige Aufträge für fünf Tage hatte.' },
              { key: 'b', label: 'b', text: 'Weil er wieder mehr Bewerber und Azubis gewinnen wollte.' },
              { key: 'c', label: 'c', text: 'Weil er die Monatslöhne im Betrieb kürzen musste.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Keineswegs-Verneinung',
              en: 'Ruled-Out Cause Trap',
              ne: 'गलत कारण काट्ने जाल',
            },
            evidence: 'Der Auslöser … war keineswegs ein Mangel an Aufträgen … fand kaum noch Bewerber für offene Stellen und Ausbildungsplätze',
            explain: {
              en: 'The text explicitly rejects lack of orders ("keineswegs ein Mangel") and keeps full pay ("bei vollem Monatslohn"). The real motive was attracting applicants and trainees.',
              ne: 'काम कम भएर होइन र तलब पनि घटेको छैन। खास कारणचाहिँ नयाँ कर्मचारी र प्रशिक्षार्थीको आवेदन आकर्षित गर्नु थियो।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: '(Text 1) Wie funktioniert der Notdienst am Freitag bei Elektro Kranz?',
            options: [
              { key: 'a', label: 'a', text: 'Eine fremde Partnerfirma übernimmt alle Notfälle.' },
              { key: 'b', label: 'b', text: 'Der Chef erledigt dringende Reparaturen allein.' },
              { key: 'c', label: 'c', text: 'Jede Woche übernimmt im Wechsel ein Zweierteam den Dienst und bekommt am Montag frei.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Organisations-Detail',
              en: 'Exact Logistics Match',
              ne: 'व्यवस्थापनको ठोस विवरण',
            },
            evidence: 'Ein kleines Team aus zwei Technikern übernimmt jede Woche im Wechsel den Freitags-Notdienst. Wer am Freitag bereitsteht, bekommt dafür den folgenden Montag frei',
            explain: {
              en: 'A rotating pair of technicians covers Friday emergencies and gets the following Monday off in return, so they also keep a 3-day weekend.',
              ne: 'पालैपालो दुईजना प्राविधिक शुक्रबार आपतकालीन सेवामा बस्छन् र त्यसको सट्टा अर्को सोमबार बिदा पाउँछन्।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: '(Text 1) Welches Ergebnis zeigte sich nach sechs Monaten?',
            options: [
              { key: 'a', label: 'a', text: 'Die Beschäftigten waren seltener krank und es kamen viel mehr Bewerbungen.' },
              { key: 'b', label: 'b', text: 'Mehrere Stammkunden beschwerten sich und kündigten ihre Verträge.' },
              { key: 'c', label: 'c', text: 'Die Firma kehrte rasch wieder zur Fünf-Tage-Woche zurück.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ergebnis-Prüfung',
              en: 'Outcome Verification',
              ne: 'नतिजा पहिचान',
            },
            evidence: 'Die Zahl der Krankheitstage ist spürbar gesunken … gingen fast doppelt so viele Bewerbungen ein … kein einziger Kunde hat wegen der Umstellung gekündigt',
            explain: {
              en: 'Sick days dropped noticeably and applications nearly doubled — and zero customers canceled ("kein einziger Kunde").',
              ne: 'बिरामी बिदा घट्यो र आवेदन झन्डै दोब्बर आयो — अनि एउटै ग्राहकले पनि सेवा छोडेनन्।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: '(Text 2) Was fehlt bei einer anonymisierten Bewerbung im ersten Schritt?',
            options: [
              { key: 'a', label: 'a', text: 'Informationen über Sprachkenntnisse und frühere Projekte.' },
              { key: 'b', label: 'b', text: 'Nachweise über Schulabschlüsse und Berufserfahrung.' },
              { key: 'c', label: 'c', text: 'Persönliche Merkmale wie Name, Alter und Bewerbungsfoto.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Behalten-vs.-Weglassen-Falle',
              en: 'Kept vs. Omitted Trap',
              ne: 'राखिने र हटाइने विवरणको जाल',
            },
            evidence: 'Persönliche Daten wie Name, Geschlecht, Alter oder Bild bleiben für die Personalabteilung zunächst unsichtbar',
            explain: {
              en: 'Skills, degrees, languages, and projects ARE kept and reviewed first. Personal details (name, gender, age, photo) are hidden in round 1.',
              ne: 'योग्यता, अनुभव र भाषाको विवरण त राखिन्छ। पहिलो चरणमा नाम, उमेर, लिङ्ग र फोटो जस्ता व्यक्तिगत कुरा मात्र लुकाइन्छ।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: '(Text 2) Was ergab die Untersuchung des Projekts in Bremen?',
            options: [
              { key: 'a', label: 'a', text: 'Bewerber mit ausländischen Namen erhielten öfter eine Einladung zum Gespräch.' },
              { key: 'b', label: 'b', text: 'Die Unternehmen führten am Ende gar keine persönlichen Gespräche mehr.' },
              { key: 'c', label: 'c', text: 'Jüngere Kandidaten hatten plötzlich kaum noch Chancen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Statistik-Aussage',
              en: 'Study Result Match',
              ne: 'अध्ययनको नतिजा मिलान',
            },
            evidence: 'Bewerberinnen und Bewerber mit ausländisch klingenden Namen sowie ältere Fachkräfte über fünfzig wurden rund dreißig Prozent häufiger zu einem Vorstellungsgespräch eingeladen',
            explain: {
              en: 'Applicants with foreign-sounding names (and candidates over 50) got ~30% more interview invitations. Final selection still happened in normal in-person interviews.',
              ne: 'विदेशी नाम भएका र ५० नाघेका उम्मेदवारले करिब ३०% बढी इन्टरभ्यु निमन्त्रणा पाए। अन्तिम छनोटचाहिँ पहिलेजस्तै प्रत्यक्ष भेटेरै भयो।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: '(Text 2) Welchen Nachteil nennen einige Personalverantwortliche?',
            options: [
              { key: 'a', label: 'a', text: 'Man kann die fachlichen Zeugnisse nicht mehr genau prüfen.' },
              { key: 'b', label: 'b', text: 'Man bekommt zunächst keinen guten Eindruck von der Persönlichkeit.' },
              { key: 'c', label: 'c', text: 'Das Verfahren ist nur für große internationale Konzerne geeignet.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kritikpunkt-Suche',
              en: 'Critics’ Objection Match',
              ne: 'आलोचकहरूको मुख्य तर्क',
            },
            evidence: 'Einige Kritiker bemängeln, dass Bewerbungsunterlagen ohne Foto und persönliche Angaben sehr trocken wirken und man im ersten Durchgang kaum etwas über die Persönlichkeit der Kandidaten erfährt',
            explain: {
              en: 'Critics complain that anonymized files feel dry and reveal almost nothing about a candidate’s personality in the first round.',
              ne: 'आलोचकहरूको गुनासो छ कि फोटो र व्यक्तिगत विवरण बिनाको फाइल रुखो देखिन्छ र पहिलो चरणमा मान्छेको व्यक्तित्व थाहा हुँदैन।',
            },
          },
        ],
      },

      // =======================================================================
      // LESEN TEIL 3 · Anzeigen zuordnen (7 Aufgaben: 13–19 · a–j oder 0)
      // =======================================================================
      {
        teil: 3,
        title: 'Anzeigen zuordnen',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie zuerst die Situationen 13 bis 19 und danach die zehn Anzeigen (a bis j). Finden Sie für jede Person die passende Anzeige. Für eine der Situationen gibt es keine passende Anzeige – wählen Sie dort die „0“.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Die fünfzehnjährige Klara besucht die neunte Klasse und sucht ein vierwöchiges Schülerpraktikum in einer Arztpraxis.',
          answer: 'c',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Jobs, Praktika & Karriere-Angebote',
            cards: [
              {
                key: 'a',
                title: 'Wochenend-Aushilfe in der Bäckerei Kornblume',
                de: 'Du studierst und willst samstags und sonntags von 7 bis 13 Uhr etwas dazuverdienen? Wir suchen freundliche Verstärkung für unseren Brötchenverkauf! Vorkenntnisse sind nicht nötig – wir lernen dich in Ruhe ein. Stundenlohn: 14 Euro plus frisches Gebäck gratis.',
                marks: [
                  ['samstags und sonntags', 'answer'],
                  ['Vorkenntnisse sind nicht nötig', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Bewerbungstraining an der Volkshochschule',
                de: 'Fit fürs nächste Gespräch! An einem Samstag (10–16 Uhr) prüfen erfahrene Trainer Ihren Lebenslauf und üben schwierige Fragen im Rollenspiel. Teilnahmegebühr: 25 Euro inklusive Mappe. Anmeldung bis Mittwoch erforderlich.',
                marks: [
                  ['prüfen erfahrene Trainer Ihren Lebenslauf', 'trap'],
                  ['Teilnahmegebühr: 25 Euro', 'trap'],
                ],
              },
              {
                key: 'c',
                title: 'Schülerpraktikum in der Kinderarztpraxis Dr. Holm',
                de: 'Du gehst mindestens in die 9. Klasse und interessierst dich für Medizin? Wir bieten vierwöchige unbezahlte Schülerpraktika am Empfang und bei der Terminplanung. Schick uns einfach ein kurzes Motivationsschreiben!',
                marks: [
                  ['mindestens in die 9. Klasse', 'clue'],
                  ['vierwöchige unbezahlte Schülerpraktika', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Ausbildung: Fachinformatiker/in Systemintegration',
                de: 'Starte im September deine dreijährige duale Ausbildung in unserem IT-Team! Du betreust Netzwerke und Firmenserver. Voraussetzungen: Mittlere Reife, Interesse an Technik und Deutsch mindestens B2. Ausbildungsvergütung ab 1.100 Euro im ersten Jahr.',
                marks: [
                  ['September deine dreijährige duale Ausbildung in unserem IT-Team', 'answer'],
                  ['Mittlere Reife', 'answer'],
                  ['Deutsch mindestens B2', 'answer'],
                  ['1.100 Euro im ersten Jahr', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Kundenservice im Homeoffice (Teilzeit 15 Std./Woche)',
                de: 'Arbeite flexibel in Teilzeit (15 Stunden pro Woche) zu 100 % von zu Hause aus! Du beantwortest nachmittags telefonisch und per E-Mail Fragen unserer Online-Shop-Kunden. Gute Deutsch- und Englischkenntnisse erwünscht. Firmenlaptop und Headset schicken wir dir kostenlos nach Hause.',
                marks: [
                  ['Teilzeit (15 Stunden pro Woche)', 'clue'],
                  ['zu 100 % von zu Hause aus', 'answer'],
                  ['nachmittags', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Lagerhelfer/in für die Nachtschicht (Vollzeit)',
                de: 'Unser Logistikzentrum am Hafen sucht ab sofort zuverlässige Mitarbeitende in Vollzeit (Montag bis Freitag, 22 bis 6 Uhr). Ein gültiger Gabelstaplerschein ist Pflicht. Sehr guter Stundenlohn plus 25 % Nachtzuschlag!',
                marks: [
                  ['in Vollzeit', 'trap'],
                  ['22 bis 6 Uhr', 'trap'],
                  ['gültiger Gabelstaplerschein ist Pflicht', 'trap'],
                ],
              },
              {
                key: 'g',
                title: 'Kostenlose Karriereberatung für internationale Studierende',
                de: 'Du studierst hier und suchst einen Nebenjob oder ein Praktikum? Jeden Mittwoch von 14 bis 17 Uhr prüft das Career Center der Hochschule kostenlos deinen deutschen Lebenslauf und beantwortet Fragen zu Arbeitszeiten und Arbeitserlaubnis. Einfach ohne Termin vorbeikommen!',
                marks: [
                  ['kostenlos deinen deutschen Lebenslauf', 'answer'],
                  ['Fragen zu Arbeitszeiten und Arbeitserlaubnis', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Ferienjob im Freizeitpark Bergwelt (Juli & August)',
                de: 'Semesterferien nutzen und Kasse füllen! Wir suchen ab 18 Jahren motivierte Ferienkräfte für sechs Wochen in Vollzeit im Juli und August am Ticketschalter und am Eisstand. Faire Bezahlung, tolles junges Team und warmes Mittagessen inklusive.',
                marks: [
                  ['ab 18 Jahren', 'answer'],
                  ['sechs Wochen in Vollzeit', 'answer'],
                  ['im Juli und August', 'clue'],
                ],
              },
              {
                key: 'i',
                title: 'Bürokraft im Architekturbüro (Teilzeit vormittags)',
                de: 'Kleines Planungsbüro sucht eine zuverlässige Bürokraft in Teilzeit vormittags für Rechnungen und Telefon (Mo–Fr, 8:30–12:30 Uhr, Präsenz im Büro – kein Homeoffice). Mindestens zwei Jahre Berufserfahrung im Büro erforderlich.',
                marks: [
                  ['Teilzeit vormittags', 'trap'],
                  ['Präsenz im Büro – kein Homeoffice', 'trap'],
                ],
              },
              {
                key: 'j',
                title: 'Schnuppertag Pflege & Krankenhaus – Klinikum Süd',
                de: 'Neugierig auf eine Ausbildung in der Pflege? Komm am Sonntag, den 24. Oktober (11–16 Uhr), ganz unverbindlich vorbei! Rundgang über die Stationen, offene Gespräche mit Pflegekräften und Infos zur Bewerbung. Keine Anmeldung nötig, Eintritt frei.',
                marks: [
                  ['Ausbildung in der Pflege', 'answer'],
                  ['am Sonntag', 'answer'],
                  ['ganz unverbindlich vorbei', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Paul studiert unter der Woche und sucht einen Nebenjob nur für Samstag und Sonntag, für den er noch keine Berufserfahrung braucht.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zeit- & Erfahrungsabgleich',
              en: 'Weekend + No-Experience Match',
              ne: 'समय र अनुभवको मिलान',
            },
            evidence: 'samstags und sonntags von 7 bis 13 Uhr … Vorkenntnisse sind nicht nötig',
            explain: {
              en: 'Ad (a) fits every single condition: Saturday & Sunday only, student-friendly, and zero prior experience needed ("Vorkenntnisse sind nicht nötig").',
              ne: 'विज्ञापन (a) मा शनिबार-आइतबार मात्र काम र पुरानो अनुभव नचाहिने ("Vorkenntnisse sind nicht nötig") दुवै शर्त मिल्छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Lakshmi möchte ihren deutschen Lebenslauf prüfen lassen und hat Fragen zur Arbeitserlaubnis im Studium, möchte dafür aber kein Geld ausgeben.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Kostenlos-vs.-Gebühr-Falle',
              en: 'Free vs. Paid Service Trap',
              ne: 'निःशुल्क र शुल्क लाग्ने विज्ञापनको जाल',
            },
            evidence: 'prüft das Career Center der Hochschule kostenlos deinen deutschen Lebenslauf und beantwortet Fragen zu Arbeitszeiten und Arbeitserlaubnis',
            explain: {
              en: 'Ad (b) is a trap because it charges 25 € and doesn’t cover work permits. Ad (g) is free and explicitly covers both CV checks and student work-permit questions.',
              ne: 'विज्ञापन (b) मा २५ युरो शुल्क लाग्छ। विज्ञापन (g) निःशुल्क छ र बायोडाटा जाँचसँगै विद्यार्थी काम गर्ने अनुमतिबारे पनि बताउँछ।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Herr Demir hat einen Gabelstaplerschein und sucht eine Teilzeitstelle im Lager, bei der er ausschließlich vormittags arbeiten kann.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: '0',
            trapTag: {
              de: 'Keine-passende-Anzeige-Falle (0)',
              en: 'Zero-Match Distractor Trap',
              ne: 'कुनै विज्ञापन नमिल्ने "0" जाल',
            },
            evidence: 'Mitarbeitende in Vollzeit (Montag bis Freitag, 22 bis 6 Uhr). Ein gültiger Gabelstaplerschein ist Pflicht',
            explain: {
              en: 'Classic B1 zero-match! Ad (f) asks for a forklift license in a warehouse, but it is full-time NIGHT SHIFT (22:00–06:00). Ad (i) is morning part-time, but it’s office accounting, not a warehouse. So "0" is right!',
              ne: 'यो Goethe को खास "0" जाल हो! विज्ञापन (f) मा गोदाम र फोर्कलिफ्ट त मिल्छ तर त्यो राति १०–६ फुल-टाइम हो; अनि (i) बिहानको पार्ट-टाइम भए पनि अफिसको काम हो। त्यसैले उत्तर "0" हो।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Anna kümmert sich morgens um ihr kleines Kind und sucht einen Teilzeitjob von etwa fünfzehn Stunden, den sie komplett von zu Hause erledigen kann.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Präsenz-vs.-Homeoffice-Falle',
              en: 'In-Office vs. 100%-Remote Trap',
              ne: 'अफिस र होमअफिस बीचको फरक',
            },
            evidence: 'Kundenservice im Homeoffice (Teilzeit 15 Std./Woche) … zu 100 % von zu Hause aus! Du beantwortest nachmittags',
            explain: {
              en: 'Ad (i) fails both on mornings and "kein Homeoffice". Ad (e) matches 15 hours/week, afternoons, and 100% remote work.',
              ne: 'विज्ञापन (i) मा बिहान र अफिसमै आउनुपर्ने छ। विज्ञापन (e) मा दिउँसो, हप्तामा १५ घण्टा र १००% घरबाटै काम मिल्छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Der neunzehnjährige Leon hat im Juli und August Semesterferien und möchte sechs Wochen lang in Vollzeit Geld verdienen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Zeitraum- & Altersabgleich',
              en: 'Season + Age Match',
              ne: 'महिना र उमेरको मिलान',
            },
            evidence: 'Ferienjob im Freizeitpark Bergwelt (Juli & August) … ab 18 Jahren … für sechs Wochen in Vollzeit',
            explain: {
              en: 'Leon is 19 (over 18), wants July–August full-time for 6 weeks, and wants to earn money — an exact fit for ad (h).',
              ne: 'लियोन १९ वर्षको छ (१८ नाघेको) र जुलाई–अगस्टमा ६ हप्ता फुल-टाइम कमाउन चाहन्छ, जुन विज्ञापन (h) सँग पूरै मिल्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Tariq besitzt die Mittlere Reife und ein B2-Zertifikat und sucht ab September eine bezahlte dreijährige Ausbildung im IT-Bereich.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Qualifikations-Abgleich',
              en: 'Qualification & Start-Date Match',
              ne: 'योग्यता र सुरु हुने महिनाको मिलान',
            },
            evidence: 'Starte im September deine dreijährige duale Ausbildung in unserem IT-Team! … Mittlere Reife … Deutsch mindestens B2. Ausbildungsvergütung ab 1.100 Euro',
            explain: {
              en: 'Ad (d) hits every requirement: IT field, 3-year paid Ausbildung starting September, Mittlere Reife, and B2 German.',
              ne: 'विज्ञापन (d) मा सेप्टेम्बरबाट सुरु हुने ३ वर्षे तलबसहितको आइटी तालिम, Mittlere Reife र B2 जर्मन सबै मिल्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Sofia überlegt, später eine Ausbildung im Krankenhaus zu beginnen, und möchte sich an einem Sonntag unverbindlich vor Ort informieren.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'j',
            trapTag: {
              de: 'Schnuppertag-vs.-Praktikum-Falle',
              en: 'Info Day vs. 4-Week Internship Trap',
              ne: 'एकदिने जानकारी र इन्टर्नसिपबीचको फरक',
            },
            evidence: 'Schnuppertag Pflege & Krankenhaus – Klinikum Süd … am Sonntag, den 24. Oktober (11–16 Uhr), ganz unverbindlich vorbei',
            explain: {
              en: 'Ad (c) is a 4-week internship at a pediatrician’s practice, not a Sunday hospital visit. Ad (j) is an open, no-commitment Sunday info day at Klinikum Süd.',
              ne: 'विज्ञापन (c) त डाक्टरको क्लिनिकमा ४ हप्ते इन्टर्नसिप हो। अस्पतालमा आइतबार खुलस्त जानकारी लिन जाने कुरा विज्ञापन (j) मा छ।',
            },
          },
        ],
      },

      // =======================================================================
      // LESEN TEIL 4 · Leserbriefe (7 Aufgaben: 20–26 · Ja / Nein)
      // =======================================================================
      {
        teil: 4,
        title: 'Leserbriefe',
        suggestedMin: 15,
        directionsDe:
          'Lesen Sie die sieben Lesermeinungen aus einer Online-Zeitung zum Thema „Sollte es ein gesetzliches Recht auf Homeoffice geben?“. Entscheiden Sie bei jeder Person (20 bis 26): Ist sie für ein Recht auf Homeoffice („Ja“) oder dagegen („Nein“)?',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Beispiel: Karin, 38, München — „Wer im Büro arbeitet, sollte zwei Tage pro Woche ein Recht auf Homeoffice haben.“',
          answer: 'Ja',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Sollte es ein gesetzliches Recht auf Homeoffice geben?',
            cards: [
              {
                key: '20',
                title: 'Martin, 44, Dortmund',
                de: 'Natürlich klingt es verlockend, morgens länger zu schlafen und nicht im Stau zu stehen. Seit wir in unserer Abteilung aber ständig verstreut zu Hause sitzen, fehlt der schnelle Austausch am Schreibtisch. Besonders neue Auszubildende lernen allein vor dem Bildschirm kaum etwas. Ein festes Recht darauf fände ich deshalb falsch.',
                marks: [
                  ['Natürlich klingt es verlockend', 'trap'],
                  ['fehlt der schnelle Austausch', 'clue'],
                  ['Ein festes Recht darauf fände ich deshalb falsch.', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Selina, 29, Freiburg',
                de: 'Mir ist völlig klar, dass eine Bäckerin oder ein Krankenpfleger nicht im Wohnzimmer arbeiten kann. Aber überall dort, wo die Arbeit ohnehin am Laptop stattfindet, sollten Beschäftigte endlich ein klares Recht auf mindestens zwei Homeoffice-Tage haben. Für junge Eltern erleichtert das den Alltag enorm!',
                marks: [
                  ['nicht im Wohnzimmer arbeiten kann', 'trap'],
                  ['sollten Beschäftigte endlich ein klares Recht auf mindestens zwei Homeoffice-Tage haben', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Ralf, 53, Hannover',
                de: 'Ich arbeite selbst gelegentlich gern von zu Hause, wenn ich in Ruhe einen langen Bericht schreiben muss. Trotzdem halte ich wenig von einem staatlichen Gesetz dazu. Jedes kleinere Unternehmen hat andere Abläufe und sollte das flexibel direkt mit seinem Team regeln dürfen – ohne starre Vorschriften von oben.',
                marks: [
                  ['Ich arbeite selbst gelegentlich gern von zu Hause', 'trap'],
                  ['Trotzdem halte ich wenig von einem staatlichen Gesetz dazu.', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Meike, 34, Köln',
                de: 'Ohne die Möglichkeit, drei Tage in der Woche zu Hause zu arbeiten, hätte ich meinen Job letztes Jahr aufgeben müssen, als mein Vater Hilfe brauchte. Außerdem arbeite ich daheim konzentrierter als in unserem lauten Großraumbüro. Das darf nicht allein von der Laune des Chefs abhängen – ein festes Recht ist längst überfällig.',
                marks: [
                  ['konzentrierter als in unserem lauten Großraumbüro', 'clue'],
                  ['ein festes Recht ist längst überfällig.', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Timo, 22, Leipzig',
                de: 'In meiner IT-Firma darf ich oft mobil arbeiten, was ich persönlich ganz angenehm finde. Aber wenn ich an meine Kollegen in der Werkstatt denke, merke ich, wie viel Neid dadurch entsteht. Ein allgemeines Recht auf Homeoffice würde die Belegschaft nur in zwei Klassen spalten – davon halte ich gar nichts.',
                marks: [
                  ['was ich persönlich ganz angenehm finde', 'trap'],
                  ['in zwei Klassen spalten – davon halte ich gar nichts.', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Fatima, 41, Stuttgart',
                de: 'Wer wie ich vierzig Kilometer außerhalb wohnt, verliert jede Woche zehn Stunden auf der Autobahn. Ein verbrieftes Recht auf Homeoffice würde nicht nur die Straßen und Züge entlasten, sondern auch Menschen vom Land ermöglichen, gute Stellen in der Großstadt anzunehmen. Ich unterstütze diesen Vorschlag voll und ganz!',
                marks: [
                  ['die Straßen und Züge entlasten', 'clue'],
                  ['Ich unterstütze diesen Vorschlag voll und ganz!', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Lukas, 26, Dresden',
                de: 'Viele altmodische Vorgesetzte glauben noch immer, dass man nur fleißig ist, wenn man neun Stunden sichtbar am Bürotisch sitzt. Ein klares Recht auf mobiles Arbeiten wäre genau der richtige Schritt zu einer modernen Arbeitskultur, in der Ergebnisse mehr zählen als bloße Anwesenheit.',
                marks: [
                  ['altmodische Vorgesetzte', 'clue'],
                  ['wäre genau der richtige Schritt zu einer modernen Arbeitskultur', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Martin',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Natürlich-aber-Falle',
              en: 'Concession Opener Trap',
              ne: 'सुरुको सहमति र अन्त्यको विरोध',
            },
            evidence: 'Ein festes Recht darauf fände ich deshalb falsch.',
            explain: {
              en: 'Martin starts by admitting skipping traffic sounds tempting ("Natürlich klingt es verlockend"), then rejects a legal right because team communication and trainees suffer.',
              ne: 'सुरुमा जाम नपर्ने कुरा राम्रो सुनिन्छ भने पनि टिमको संवाद र नयाँ प्रशिक्षार्थीको सिकाइ बिग्रने भएकाले मार्टिन अधिकारको विरोध गर्छ।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Selina',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Ausnahme-vor-Zustimmung',
              en: 'Exception Before Support',
              ne: 'अपवादपछि स्पष्ट समर्थन',
            },
            evidence: 'sollten Beschäftigte endlich ein klares Recht auf mindestens zwei Homeoffice-Tage haben',
            explain: {
              en: 'Don’t get fooled by her first sentence about bakers and nurses! She clearly supports a legal right to at least two remote days for desk jobs.',
              ne: 'पहिलो वाक्यमा नर्स र बेकरको उदाहरण दिएर नझुक्किनुहोस्! ल्यापटपमा काम गर्ने सबैलाई कम्तीमा २ दिन होमअफिस अधिकार हुनुपर्छ भन्छिन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ralf',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Persönliche-Vorliebe-vs.-Gesetz',
              en: 'Likes Home Office, Opposes Law Trap',
              ne: 'आफूलाई मन परे पनि कानुनको विरोध',
            },
            evidence: 'Trotzdem halte ich wenig von einem staatlichen Gesetz dazu.',
            explain: {
              en: 'Classic B1 Leserbrief trap! Ralf likes working from home occasionally himself, BUT says "halte ich wenig von einem staatlichen Gesetz" — he is against a legal right.',
              ne: 'राल्फ आफैँ कहिलेकाहीँ घरबाट काम गर्न रुचाए पनि सरकारी कानुन बनाउनु ठीक होइन ("halte ich wenig") भनेर विपक्षमा उभिन्छ।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Meike',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Längst-überfällig-Signal',
              en: 'Overdue = Strong Yes',
              ne: 'ढिलो भइसक्यो = स्पष्ट समर्थन',
            },
            evidence: 'ein festes Recht ist längst überfällig.',
            explain: {
              en: 'Meike highlights family care and better focus at home, and concludes a fixed right is "längst überfällig" (long overdue) — a clear Ja.',
              ne: 'माइकेले परिवारको हेरचाह र शान्त कामको उदाहरण दिँदै यो अधिकार आउन ढिलो भइसक्यो ("längst überfällig") भनेर स्पष्ट समर्थन गरेकी छिन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Timo',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Halte-gar-nichts-Pivot',
              en: 'Personal Perk vs. Fairness Rejection',
              ne: 'व्यक्तिगत सुविधा भए पनि विरोध',
            },
            evidence: 'Ein allgemeines Recht auf Homeoffice würde die Belegschaft nur in zwei Klassen spalten – davon halte ich gar nichts.',
            explain: {
              en: 'Even though Timo enjoys remote work in IT, he strongly opposes a general right ("davon halte ich gar nichts") because it divides office and workshop staff.',
              ne: 'आफू आइटीमा घरबाटै काम गरे पनि यसले अफिस र वर्कसपका कर्मचारीबीच विभेद ल्याउँछ भन्दै तिमोले पूरै विरोध गर्छ।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Fatima',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Klare-Zustimmung',
              en: 'Direct Endorsement',
              ne: 'सीधा र पूर्ण समर्थन',
            },
            evidence: 'Ich unterstütze diesen Vorschlag voll und ganz!',
            explain: {
              en: 'Fatima praises lower traffic and better job access for rural commuters, ending with full support ("voll und ganz").',
              ne: 'फातिमाले बाटोको चाप घट्ने र सहरबाहिर बस्नेले पनि राम्रो काम पाउने भन्दै प्रस्तावलाई पूर्ण समर्थन गर्छिन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Lukas',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Richtiger-Schritt-Signal',
              en: 'Right-Step Endorsement',
              ne: 'सही कदमको समर्थन',
            },
            evidence: 'Ein klares Recht auf mobiles Arbeiten wäre genau der richtige Schritt zu einer modernen Arbeitskultur',
            explain: {
              en: 'Lukas criticizes old-fashioned desk-time culture and calls a clear right to remote work "genau der richtige Schritt" — a clear Ja.',
              ne: 'लुकासले नतिजामा ध्यान दिने आधुनिक कार्यशैलीका लागि यो अधिकार ठीक कदम हो ("genau der richtige Schritt") भनेर समर्थन गर्छ।',
            },
          },
        ],
      },

      // =======================================================================
      // LESEN TEIL 5 · Regeln & Hinweise (4 Aufgaben: 27–30 · MC3)
      // =======================================================================
      {
        teil: 5,
        title: 'Regeln & Hinweise',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie das Merkblatt für Werkstudierende und Praktikanten bei der RheinMedia GmbH. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Antwort (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Wichtige Hinweise für Werkstudierende und Praktikanten',
            subhead: 'RheinMedia GmbH · Personalabteilung · Stand: Oktober',
            paragraphs: [
              {
                de: '1. Zugangsausweis: Am ersten Arbeitstag erhalten Sie am Empfang Ihre persönliche Chipkarte für das Gebäude. Die Karte darf niemals an andere Personen weitergegeben werden. Bei Verlust melden Sie dies bitte noch am selben Tag am Empfang. Für eine Ersatzkarte berechnen wir eine Gebühr von fünfzehn Euro – diese entfällt nur dann, wenn die Karte gestohlen wurde und eine Bestätigung der Polizei vorgelegt wird.',
                marks: [
                  ['niemals an andere Personen weitergegeben', 'clue'],
                  ['Gebühr von fünfzehn Euro', 'trap'],
                  ['entfällt nur dann, wenn die Karte gestohlen wurde und eine Bestätigung der Polizei vorgelegt wird', 'answer'],
                ],
              },
              {
                de: '2. Arbeitszeiten und gesetzliche Pausen: Während der Vorlesungszeit dürfen Werkstudierende höchstens zwanzig Stunden pro Woche arbeiten; in den offiziellen Semesterferien sind bis zu vierzig Stunden möglich. Bitte denken Sie an das Arbeitszeitgesetz: Sobald Sie länger als sechs Stunden an einem Tag arbeiten, ist eine Pause von mindestens dreißig Minuten zwingend vorgeschrieben. Diese Pause darf nicht ausgelassen werden, um den Arbeitstag früher zu beenden.',
                marks: [
                  ['in den offiziellen Semesterferien sind bis zu vierzig Stunden möglich', 'trap'],
                  ['länger als sechs Stunden', 'clue'],
                  ['Pause von mindestens dreißig Minuten zwingend vorgeschrieben', 'answer'],
                  ['darf nicht ausgelassen werden, um den Arbeitstag früher zu beenden', 'answer'],
                ],
              },
              {
                de: '3. Urlaub und Zeiterfassung: Ihre täglichen Arbeitsstunden tragen Sie bitte bis spätestens Freitagmittag in unser digitales System ein. Urlaubstage müssen mindestens zwei Wochen vorab im Portal beantragt und von Ihrer Teamleitung genehmigt werden. Resturlaub aus dem laufenden Jahr kann nur bis zum 31. März des Folgejahres genommen werden.',
                marks: [
                  ['mindestens zwei Wochen vorab', 'clue'],
                  ['31. März des Folgejahres', 'clue'],
                ],
              },
              {
                de: '4. Büroküche und Brandschutz: Kaffee, Tee und Mineralwasser stehen allen Teammitgliedern kostenfrei zur Verfügung. Benutzte Tassen und Teller stellen Sie bitte direkt in die Spülmaschine und nicht in das Waschbecken. Aus Gründen des Brandschutzes ist das Mitbringen und Anschließen eigener Elektrogeräte – etwa privater Wasserkocher, Toaster oder Heizlüfter – in allen Büroräumen und Küchen untersagt.',
                marks: [
                  ['kostenfrei zur Verfügung', 'trap'],
                  ['direkt in die Spülmaschine', 'trap'],
                  ['Mitbringen und Anschließen eigener Elektrogeräte – etwa privater Wasserkocher', 'answer'],
                  ['untersagt', 'answer'],
                ],
              },
              {
                de: '5. Praktikumszeugnis und Abschied: Wenn Sie am letzten Tag Ihres Einsatzes direkt ein qualifiziertes Arbeitszeugnis mitnehmen möchten, beantragen Sie dieses bitte spätestens zehn Tage vor Vertragsende per E-Mail in der Personalabteilung. Ihre Chipkarte und alle Firmenschlüssel geben Sie am letzten Arbeitstag bis sechzehn Uhr wieder am Empfang ab.',
                marks: [
                  ['qualifiziertes Arbeitszeugnis mitnehmen möchten', 'clue'],
                  ['spätestens zehn Tage vor Vertragsende per E-Mail in der Personalabteilung', 'answer'],
                  ['bis sechzehn Uhr wieder am Empfang ab', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Wann ist eine neue Chipkarte bei Verlust kostenlos?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn man den Verlust noch am selben Tag meldet.' },
              { key: 'b', label: 'b', text: 'Wenn man die Karte versehentlich einem Kollegen geliehen hat.' },
              { key: 'c', label: 'c', text: 'Wenn die Karte gestohlen wurde und ein Polizeinachweis vorliegt.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Entfällt-nur-dann-Falle',
              en: 'Fee-Waiver Exception Trap',
              ne: 'शुल्क मिनाहा हुने शर्तको जाल',
            },
            evidence: 'diese entfällt nur dann, wenn die Karte gestohlen wurde und eine Bestätigung der Polizei vorgelegt wird',
            explain: {
              en: 'Reporting the loss the same day is mandatory for everyone, but does NOT waive the 15 € fee. The fee is waived ("entfällt") ONLY with a police report after theft.',
              ne: 'सोही दिन खबर गर्नु सबैलाई अनिवार्य छ तर त्यसले १५ युरो मिनाहा हुँदैन। कार्ड चोरी भएर प्रहरीको रिपोर्ट देखाए मात्र शुल्क लाग्दैन ("entfällt")।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Was gilt für die Pause bei einem Arbeitstag von mehr als sechs Stunden?',
            options: [
              { key: 'a', label: 'a', text: 'Sie ist Pflicht und darf nicht weggelassen werden.' },
              { key: 'b', label: 'b', text: 'Man kann darauf verzichten, um eine halbe Stunde eher zu gehen.' },
              { key: 'c', label: 'c', text: 'Sie gilt nur in den Semesterferien bei voller Arbeitszeit.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Verbot-Umkehrung',
              en: 'Prohibition Reversal Trap',
              ne: 'मनाहीलाई छुट ठान्ने जाल',
            },
            evidence: 'ist eine Pause von mindestens dreißig Minuten zwingend vorgeschrieben. Diese Pause darf nicht ausgelassen werden, um den Arbeitstag früher zu beenden',
            explain: {
              en: 'The 30-minute break is legally required ("zwingend vorgeschrieben") whenever you work over 6 hours and may NOT be skipped to leave early.',
              ne: '६ घण्टाभन्दा बढी काम गर्दा ३० मिनेटको ब्रेक अनिवार्य छ र छिटो घर जान पाइन्छ भनेर ब्रेक छोड्न पाइँदैन।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Was ist laut Abschnitt 4 in der Firma verboten?',
            options: [
              { key: 'a', label: 'a', text: 'Tassen selbst in die Spülmaschine zu stellen.' },
              { key: 'b', label: 'b', text: 'Private Elektrogeräte wie eigene Wasserkocher zu benutzen.' },
              { key: 'c', label: 'c', text: 'Ohne Bezahlung Kaffee und Tee aus der Küche zu trinken.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Erlaubt-vs.-Untersagt-Falle',
              en: 'Required vs. Forbidden Trap',
              ne: 'गर्नुपर्ने र गर्न नहुने कामको जाल',
            },
            evidence: 'das Mitbringen und Anschließen eigener Elektrogeräte – etwa privater Wasserkocher, Toaster oder Heizlüfter – in allen Büroräumen und Küchen untersagt',
            explain: {
              en: 'Free coffee and putting cups in the dishwasher are allowed/expected. Bringing private electric appliances like kettles is forbidden ("untersagt") for fire safety.',
              ne: 'कफी निःशुल्क छ र कप डिसवासरमा राख्नु त नियम नै हो। आगलागीको डरले आफ्नै इलेक्ट्रिक केटल/टोस्टर ल्याएर जोड्नुचाहिँ मनाही ("untersagt") छ।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Wie bekommt man sein Praktikumszeugnis rechtzeitig am letzten Arbeitstag?',
            options: [
              { key: 'a', label: 'a', text: 'Indem man am letzten Tag um sechzehn Uhr am Empfang fragt.' },
              { key: 'b', label: 'b', text: 'Indem man die Teamleitung nach dem Ende des Praktikums anruft.' },
              { key: 'c', label: 'c', text: 'Indem man es mindestens zehn Tage vorher per E-Mail anfordert.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Frist- & Ort-Verwechslung',
              en: 'Deadline & Reception Mix-Up Trap',
              ne: 'अन्तिम म्याद र रिसेप्सनको समय मिसाउने जाल',
            },
            evidence: 'beantragen Sie dieses bitte spätestens zehn Tage vor Vertragsende per E-Mail in der Personalabteilung',
            explain: {
              en: '16:00 at reception is for returning keys and badges, NOT for requesting the certificate. To take it home on your final day, email HR at least 10 days before your end date.',
              ne: 'अन्तिम दिन ४ बजे रिसेप्सनमा चाबी र कार्ड बुझाउने हो। प्रमाणपत्र सोही दिन लिन कम्तीमा १० दिनअघि नै एचआरलाई इमेल गर्नुपर्छ।',
            },
          },
        ],
      },
    ],
  },

  schreiben: {
    minutes: 60,
    parts: [
      // =======================================================================
      // SCHREIBEN TEIL 1 · Persönliche E-Mail (du · ~80 Wörter · 40 Punkte)
      // =======================================================================
      {
        teil: 1,
        taskType: 'email',
        title: 'Persönliche E-Mail',
        suggestedMin: 20,
        targetWords: 80,
        minWordsKillSwitch: 40,
        pointsLabel: '40 Punkte',
        register: 'du',
        directionsDe:
          'Sie waren gestern auf einer großen Berufsmesse für Ausbildung und Praktika. Ihr Freund Jonas wollte eigentlich mitkommen, lag aber mit einer Erkältung im Bett. Schreiben Sie ihm eine E-Mail (circa 80 Wörter):',
        bullets: [
          {
            de: 'Beschreiben Sie, wie die Berufsmesse war und welche Stände Sie besucht haben.',
            en: 'Describe what the career fair was like and which booths you visited.',
            ne: 'करियर मेला कस्तो रह्यो र कुन-कुन स्टल हेर्नुभयो भनेर लेख्नुहोस्।',
          },
          {
            de: 'Begründen Sie, warum Ihnen ein bestimmtes Angebot besonders gefallen hat.',
            en: 'Explain why one specific offer stood out to you.',
            ne: 'एउटा खास अवसर किन धेरै मन पर्‍यो भन्ने कारण खुलाउनुहोस्।',
          },
          {
            de: 'Machen Sie einen Vorschlag, wann Sie sich treffen und die Infomaterialien gemeinsam anschauen können.',
            en: 'Suggest a time to meet up and look through the brochures together.',
            ne: 'कहिले भेटेर ल्याएका जानकारी-पर्चा सँगै हेर्ने भन्ने प्रस्ताव राख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Covers all 3 bullet points clearly with concrete details (~80–100 words), warm du-greeting and closing.',
            ne: 'तीनै बुँदा ठोस विवरणसहित पूरा (~८०–१०० शब्द), साथै "du" शैलीको न्यानो सुरुवात र अन्त्य।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clean paragraph breaks and smooth B1 links (deshalb, obwohl, besonders, wie wäre es).',
            ne: 'स्पष्ट अनुच्छेद र स्वाभाविक B1 जोड्ने शब्द (deshalb, obwohl, besonders) को प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Fresh job-fair vocabulary (Ausbildungsplatz, Broschüren, direkte Gespräche, Praktikum) without flat repetition.',
            ne: 'मेला र कामसम्बन्धी सान्दर्भिक B1 शब्दको प्रयोग, उही सरल शब्द नदोहोर्‍याई।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate Perfekt/Präteritum mix, verb-final order after weil/dass/obwohl, and a polite Konjunktiv II suggestion.',
            ne: 'सही Perfekt/Präteritum, "weil/dass/obwohl" पछि क्रिया अन्त्यमा, अनि "könnten/wäre" बाट सुझाव।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Lieber Jonas,

ich hoffe, deine Erkältung ist schon besser! Schade, dass du gestern nicht mit auf die Berufsmesse kommen konntest. Es war zwar ziemlich voll, aber richtig informativ. Ich habe vor allem die Stände von zwei IT-Firmen und einer großen Stadtbibliothek besucht.

Besonders begeistert war ich von einem Medienbetrieb, weil dort aktuelle Auszubildende offen über ihren Alltag berichtet haben und die Firma auch bezahlte Sommerpraktika anbietet. Ich habe extra Broschüren für uns beide mitgenommen.

Hättest du am Freitagnachmittag um sechzehn Uhr Zeit, damit wir bei einem Kaffee alles zusammen durchgehen können?

Liebe Grüße
Lakshmi`,
          marks: [
            ['Lieber Jonas,', 'clue'],
            ['die Stände von zwei IT-Firmen und einer großen Stadtbibliothek besucht.', 'answer'],
            ['weil dort aktuelle Auszubildende offen über ihren Alltag berichtet haben', 'answer'],
            ['Hättest du am Freitagnachmittag um sechzehn Uhr Zeit, damit wir bei einem Kaffee alles zusammen durchgehen können?', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Hits all 3 bullets naturally in 94 words, reacts warmly to Jonas’s cold, uses exact verb-end order after "dass", "weil", and "damit", and makes a concrete Friday coffee suggestion with Konjunktiv II ("Hättest du").',
            ne: '९४ शब्दमै तीनै बुँदा मजाले समेटेको छ, योनासको स्वास्थ्य सोधेको छ, "dass/weil/damit" पछि क्रिया ठीक अन्त्यमा छ र शुक्रबार दिउँसो कफी भेट्ने ठोस प्रस्ताव राखेको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Jonas,

wie geht es dir? Gestern war ich auf der Berufsmesse. Es war sehr gut und es gab viele Firmen. Ein Angebot war besonders toll, weil ich habe dort mit einem Mann gesprochen und die Arbeit ist interessant.

Wir können uns mal treffen und ich zeige dir die Papiere. Schreib mir bald.

Tschüss
Lakshmi`,
          marks: [
            ['Es war sehr gut und es gab viele Firmen.', 'trap'],
            ['weil ich habe dort mit einem Mann gesprochen', 'trap'],
            ['Wir können uns mal treffen', 'trap'],
          ],
          why: {
            en: 'Drops to 65%: barely names any booths (bullet 1 weak), puts the verb in position 2 after "weil" ("weil ich habe"), repeats flat A1 adjectives ("gut / toll / interessant"), and gives no concrete day or time to meet.',
            ne: 'कुन स्टल हेरियो भन्ने खुलेको छैन, "weil ich habe" मा क्रियाको स्थान गलत छ, हल्का शब्द दोहोरिएका छन् र भेट्ने खास दिन-समय तोकिएको छैन।',
          },
        },
      },

      // =======================================================================
      // SCHREIBEN TEIL 2 · Forumsbeitrag (neutral · ~80 Wörter · 40 Punkte)
      // =======================================================================
      {
        teil: 2,
        taskType: 'forum',
        title: 'Forumsbeitrag (Meinung)',
        suggestedMin: 25,
        targetWords: 80,
        minWordsKillSwitch: 40,
        pointsLabel: '40 Punkte',
        register: 'neutral',
        directionsDe:
          'Sie haben im Internet einen Bericht zum Thema „Nebenjob während des Studiums – sinnvoll oder zu viel Stress?“ gesehen. Im Forum lesen Sie den Kommentar von Dennis: „Studierende sollten sich ganz auf ihre Kurse und Prüfungen konzentrieren. Wer nebenbei zwanzig Stunden arbeitet, schreibt schlechtere Noten und hat kaum Freizeit.“ Schreiben Sie nun Ihre Meinung dazu (circa 80 Wörter):',
        bullets: [
          {
            de: 'Beziehen Sie sich kurz auf das Thema oder den Kommentar von Dennis.',
            en: 'Refer briefly to the topic or Dennis’s comment.',
            ne: 'विषय वा डेनिसको टिप्पणीमा छोटो प्रतिक्रिया जोड्नुहोस्।',
          },
          {
            de: 'Sagen Sie klar Ihre eigene Meinung zu Nebenjobs im Studium.',
            en: 'Give your own clear position on student part-time jobs.',
            ne: 'पढाइसँगै पार्ट-टाइम काम गर्नेबारे आफ्नो स्पष्ट धारणा राख्नुहोस्।',
          },
          {
            de: 'Begründen Sie Ihre Meinung mit einem konkreten Beispiel.',
            en: 'Support your view with one concrete example.',
            ne: 'एउटा ठोस उदाहरण दिएर आफ्नो विचार पुष्टि गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Reacts directly to Dennis, gives an unambiguous opinion, adds a real example, ~80–95 words (skip email greetings).',
            ne: 'डेनिसको विचारमा प्रतिक्रिया, स्पष्ट आफ्नो मत र ठोस उदाहरण करिब ८०–९५ शब्दमा (इमेलको "Hallo" नलेखी)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Balanced contrast and conclusion links (zwar … trotzdem, Meiner Meinung nach, außerdem, deshalb).',
            ne: '"zwar … trotzdem", "Meiner Meinung nach", "deshalb" बाट तर्कहरू सिलसिलाबद्ध जोड्ने।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Work-and-study B1 terms (Praxiserfahrung, finanzielle Unabhängigkeit, Arbeitsstunden begrenzen) instead of copying prompt lines.',
            ne: 'प्रश्नको नक्कल नगरी काम र पढाइसम्बन्धी राम्रा B1 शब्दको प्रयोग।',
          },
          {
            criterion: 'Strukturen',
            en: 'Clean Wenn/Obwohl/Weil clauses, modal verbs, and accurate word order after fronted connectors.',
            ne: 'सही Wenn/Weil वाक्य र जोड्ने शब्दपछि सही क्रिया स्थान।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Das Thema „Nebenjob im Studium“ finde ich sehr interessant. Dennis hat zwar recht, dass zwanzig Stunden Arbeit pro Woche schnell zu viel Stress führen können. Trotzdem halte ich einen kleinen Studentenjob für sehr sinnvoll.

Meiner Meinung nach sammelt man dadurch wertvolle Praxiserfahrung und lernt, selbstständig mit Geld umzugehen. Als ich zum Beispiel zwei Nachmittage pro Woche in einer Bäckerei gearbeitet habe, habe ich nicht nur meine Miete leichter bezahlt, sondern auch im Umgang mit Menschen viel Selbstvertrauen gewonnen.

Deshalb finde ich zehn bis zwölf Arbeitsstunden neben dem Studium ideal – so leiden die Noten nicht.`,
          marks: [
            ['Dennis hat zwar recht, dass', 'answer'],
            ['Trotzdem halte ich einen kleinen Studentenjob für sehr sinnvoll.', 'answer'],
            ['Als ich zum Beispiel zwei Nachmittage pro Woche in einer Bäckerei gearbeitet habe,', 'answer'],
            ['nicht nur meine Miete leichter bezahlt, sondern auch', 'clue'],
            ['Deshalb finde ich zehn bis zwölf Arbeitsstunden neben dem Studium ideal', 'clue'],
          ],
          why: {
            en: 'Textbook 40/40 forum reply (94 words): opens straight on topic without an email greeting, answers Dennis via "zwar … trotzdem", adds a concrete bakery example with "nicht nur … sondern auch", and closes with a practical limit.',
            ne: '९४ शब्दको उत्कृष्ट ४०/४० फोरम उत्तर: इमेलको सुरुवात नराखी सिधै डेनिसको कुरामा "zwar … trotzdem" ले जवाफ दिन्छ, बेकरीको ठोस उदाहरण दिन्छ र १०–१२ घण्टाको व्यावहारिक समाधान बताउँछ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Ich habe den Bericht im Internet gesehen. Ein Nebenjob ist ein wichtiges Thema für Studenten. Viele Studenten brauchen Geld für Miete und Essen. Manchmal ist es sehr stressig, wenn man arbeitet in ein Café und muss auch lernen. Aber arbeiten ist auch gut für später. Deshalb gibt es Vorteile und Nachteile.`,
          marks: [
            ['Ich habe den Bericht im Internet gesehen.', 'trap'],
            ['arbeitet in ein Café', 'trap'],
            ['Deshalb gibt es Vorteile und Nachteile.', 'trap'],
          ],
          why: {
            en: 'Loses marks across criteria: uses memorized filler ("Ich habe den Bericht gesehen"), skips reacting to Dennis, ends without taking a clear stand ("Vorteile und Nachteile"), and has a case + word-order error ("arbeitet in ein Café" instead of "in einem Café arbeitet").',
            ne: 'डेनिसको टिप्पणीमा प्रतिक्रिया छैन, अन्त्यमा आफ्नो स्पष्ट धारणा नदिएर अल्झिएको छ ("Vorteile und Nachteile"), अनि "arbeitet in ein Café" मा व्याकरण र शब्दक्रम गलत छ।',
          },
        },
      },

      // =======================================================================
      // SCHREIBEN TEIL 3 · Formelle E-Mail (Sie · ~40 Wörter · 20 Punkte)
      // =======================================================================
      {
        teil: 3,
        taskType: 'email',
        title: 'Formelle E-Mail',
        suggestedMin: 15,
        targetWords: 40,
        minWordsKillSwitch: 20,
        pointsLabel: '20 Punkte',
        register: 'Sie',
        directionsDe:
          'Sie haben sich um ein Praktikum bei einer Medienagentur beworben. Der Abteilungsleiter, Herr Dr. Vogel, hat Sie für nächsten Mittwoch um 10:00 Uhr zum Vorstellungsgespräch eingeladen. Zu genau dieser Zeit haben Sie jedoch eine wichtige Abschlussprüfung an Ihrer Hochschule. Schreiben Sie eine kurze formelle E-Mail an Herrn Dr. Vogel (circa 40 Wörter):',
        bullets: [
          {
            de: 'Bedanken Sie sich für die Einladung und entschuldigen Sie sich für die Terminänderung.',
            en: 'Thank him for the invitation and apologize for needing to change the date.',
            ne: 'निमन्त्रणाको लागि धन्यवाद दिनुहोस् र समय सार्नुपरेकोमा शिष्ट माफी माग्नुहोस्।',
          },
          {
            de: 'Erklären Sie kurz, warum Sie am Mittwoch nicht kommen können.',
            en: 'Briefly explain why you cannot make Wednesday at 10:00.',
            ne: 'बुधबार १० बजे आउन नसक्ने कारण छोटकरीमा लेख्नुहोस्।',
          },
          {
            de: 'Bitten Sie höflich um einen neuen Terminvorschlag.',
            en: 'Politely ask for an alternative appointment.',
            ne: 'अर्को उपयुक्त समयको लागि विनम्र अनुरोध गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Covers thanks + apology, exam reason, and request for a new slot within ~40–55 words, with formal greeting/closing.',
            ne: 'धन्यवाद, माफी, परीक्षाको कारण र नयाँ समयको अनुरोध ४०–५५ शब्दभित्रै औपचारिक ढाँचामा पूरा।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Direct, logical 2-paragraph layout suitable for a real German job email.',
            ne: 'व्यावसायिक जर्मन इमेलजस्तो छरितो २-अनुच्छेदको बनोट।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Polite formal phrasing (vielen Dank für, um Verständnis bitten, Ausweichtermin, Mit freundlichen Grüßen).',
            ne: 'औपचारिक शब्द चयन (vielen Dank für, um Verständnis bitten, Ausweichtermin)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate da/weil clause, polite Konjunktiv II ("Wäre es möglich…?"), and capitalized Sie/Ihnen everywhere.',
            ne: 'सही "da/weil" वाक्य, विनम्र "Wäre es möglich…?" र सबै ठाउँमा ठूलो अक्षरको "Sie/Ihnen"।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrter Herr Dr. Vogel,

vielen Dank für Ihre freundliche Einladung zum Vorstellungsgespräch! Leider kann ich den Termin am Mittwoch um 10:00 Uhr nicht wahrnehmen, da ich genau zu dieser Zeit eine wichtige Prüfung habe. Dafür bitte ich vielmals um Entschuldigung.

Wäre es möglich, das Gespräch auf Donnerstag oder Freitag zu verschieben? Vielen Dank im Voraus!

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrter Herr Dr. Vogel,', 'clue'],
            ['vielen Dank für Ihre freundliche Einladung', 'answer'],
            ['da ich genau zu dieser Zeit eine wichtige Prüfung habe. Dafür bitte ich vielmals um Entschuldigung.', 'answer'],
            ['Wäre es möglich, das Gespräch auf Donnerstag oder Freitag zu verschieben?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Spotless 20/20 business email (61 words): correct formal title ("Sehr geehrter Herr Dr. Vogel"), combines thanks + reason ("da") + apology cleanly, and uses polite Konjunktiv II ("Wäre es möglich…?") plus full name at the end.',
            ne: '६१ शब्दको पूरै २०/२० औपचारिक इमेल: सही सम्बोधन ("Sehr geehrter Herr Dr. Vogel"), धन्यवाद, कारण र माफी स्पष्ट छ, अनि "Wäre es möglich…?" बाट शिष्ट अनुरोध गरिएको छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Herr Vogel,

am Mittwoch um 10 Uhr kann ich nicht kommen, weil ich habe eine Prüfung in meiner Uni. Geben Sie mir bitte einen anderen Termin nächste Woche. Danke!

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Herr Vogel,', 'trap'],
            ['weil ich habe eine Prüfung', 'trap'],
            ['Geben Sie mir bitte', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Classic Teil 3 mistakes: "Hallo" and "Viele Grüße" break formal Sie-register, misses both thanking for the invitation and apologizing, gets word order wrong in "weil ich habe", and sounds pushy with bare imperative "Geben Sie mir".',
            ne: '"Hallo" र "Viele Grüße" औपचारिक इमेलमा चल्दैन, धन्यवाद र माफी दुवै छुटेको छ, "weil ich habe" मा क्रियाको क्रम गलत छ र "Geben Sie" रुखो आदेशजस्तो सुनिन्छ।',
          },
        },
      },
    ],
  },

  sprechen: {
    prepMin: 15,
    parts: [
      // =======================================================================
      // SPRECHEN TEIL 1 · Gemeinsam planen (prepMin: 15 · 4 Karten)
      // =======================================================================
      {
        teil: 1,
        title: 'Gemeinsam planen',
        prepMin: 15,
        speakMin: 3,
        modeLabel: {
          en: 'Pair planning',
          ne: 'जोडी योजना',
        },
        cardType: 'cards',
        promptTitle: 'Einen Bewerbungs-Übungsabend für die Deutschgruppe organisieren',
        directionsDe:
          'Viele Teilnehmende in Ihrem Deutschkurs suchen bald ein Praktikum oder eine Ausbildung. Sie und Ihr Gesprächspartner möchten deshalb gemeinsam einen Übungsabend rund um Lebenslauf und Vorstellungsgespräch organisieren. Besprechen Sie alle vier Punkte und treffen Sie am Ende klare Absprachen.',
        cards: [
          {
            head: 'Wann & wie lange?',
            prompt: 'Welcher Wochentag und welche Uhrzeit passen für die ganze Gruppe?',
            cue: 'Stichwort: Donnerstagabend, 18:00–20:00 Uhr',
          },
          {
            head: 'Welcher Ort?',
            prompt: 'Wo können alle ruhig üben, ohne gestört zu werden?',
            cue: 'Stichwort: Gruppenraum in der Bibliothek statt Café',
          },
          {
            head: 'Programm & Übungen?',
            prompt: 'Was genau soll am Abend geübt werden (Lebenslauf, Rollenspiel)?',
            cue: 'Stichwort: Lebenslauf-Check + kurze Probe-Gespräche',
          },
          {
            head: 'Aufgaben verteilen?',
            prompt: 'Wer reserviert den Raum, wer bringt Snacks oder Kopien mit?',
            cue: 'Stichwort: Raum buchen vs. Fragenliste drucken',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super Idee mit dem Bewerbungsabend für unseren Kurs. Ich hätte am Donnerstag ab achtzehn Uhr Zeit. Sollen wir uns einfach in dem großen Café neben der Sprachschule treffen?',
            en: 'Hi Lakshmi! Great idea doing a job-application evening for our class. I’m free Thursday from 6 p.m. Should we just meet at the big café next to the language school?',
            ne: 'हाई लक्ष्मी! कक्षाका लागि आवेदन अभ्यास साँझ राख्ने राम्रो सोच हो। म बिहीबार साँझ ६ बजेपछि फुर्सद छु। भाषा स्कुल छेउको ठूलो क्याफेमा भेटौँ त?',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Stimmt, der Gruppenraum in der Bibliothek ist viel ruhiger! Was sollen wir in den zwei Stunden genau üben? Reicht es, wenn wir nur Lebensläufe korrigieren?',
            en: 'True, the group room at the library is much quieter! What exactly should we practice in those two hours? Is checking CVs alone enough?',
            ne: 'हो नि, पुस्तकालयको ग्रुप कोठा धेरै शान्त हुन्छ! त्यो दुई घण्टामा हामी ठ्याक्कै के अभ्यास गरौँ? बायोडाटा मात्र हेर्दा पुग्छ र?',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Rollenspiele fürs Gespräch klingen super! Und wie teilen wir die Vorbereitung auf, damit es für niemanden zu viel Arbeit wird?',
            en: 'Interview roleplays sound great! And how should we split the prep so it isn’t too much work for anyone?',
            ne: 'इन्टरभ्युको रोलप्ले त दामी सुनिन्छ! कसैलाई धेरै भार नपर्ने गरी तयारीको काम कसरी बाँडौँ त?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super Idee mit dem Bewerbungsabend für unseren Kurs. Ich hätte am Donnerstag ab achtzehn Uhr Zeit. Sollen wir uns einfach in dem großen Café neben der Sprachschule treffen?',
            marks: [
              ['Donnerstag ab achtzehn Uhr', 'clue'],
              ['großen Café', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Moritz! Donnerstag um achtzehn Uhr passt mir perfekt – zwei Stunden bis zwanzig Uhr reichen bestimmt. Ein Café finde ich aber ehrlich gesagt zu laut, wenn wir laut üben wollen. Wie wäre es, wenn wir kostenlos den Gruppenraum in der Stadtbibliothek reservieren?',
            marks: [
              ['Donnerstag um achtzehn Uhr passt mir perfekt', 'answer'],
              ['finde ich aber ehrlich gesagt zu laut', 'clue'],
              ['Wie wäre es, wenn wir kostenlos den Gruppenraum in der Stadtbibliothek reservieren?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Gute Idee, dort können wir viel konzentrierter arbeiten! Was sollen wir inhaltlich machen – reicht es, wenn alle ihren Lebenslauf mitbringen und wir ihn gegenseitig lesen?',
            marks: [
              ['ihren Lebenslauf mitbringen', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Der Lebenslauf-Check ist auf jeden Fall wichtig für die erste Stunde. Danach sollten wir aber unbedingt in Zweiergruppen kurze Vorstellungsgespräche spielen, weil viele vor echten Fragen noch nervös sind. Ich könnte eine Liste mit den zehn häufigsten Fragen vorbereiten.',
            marks: [
              ['Lebenslauf-Check ist auf jeden Fall wichtig', 'answer'],
              ['in Zweiergruppen kurze Vorstellungsgespräche spielen, weil', 'answer'],
              ['Liste mit den zehn häufigsten Fragen vorbereiten', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Klasse, das macht den Abend richtig praktisch! Dann übernehme ich die Raumreservierung in der Bibliothek und schreibe gleich die Einladung in unsere Kursgruppe. Sollen wir auch noch Getränke besorgen?',
            marks: [
              ['übernehme ich die Raumreservierung', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'In der Bibliothek darf man meistens nur Wasser mitnehmen, deshalb bringen wir am besten einfach alle eigene Wasserflaschen mit. Super – du buchst den Raum und ich drucke die Fragenliste und Checklisten aus. Abgemacht?',
            marks: [
              ['eigene Wasserflaschen mit', 'clue'],
              ['du buchst den Raum und ich drucke die Fragenliste und Checklisten aus. Abgemacht?', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Notice how Lakshmi earns top Interaction marks: she agrees on Thursday, politely rejects the noisy café with a reason + counter-proposal ("Wie wäre es, wenn…?"), builds on Moritz’s CV idea with roleplays, and confirms the split clearly ("Abgemacht?").',
          ne: 'लक्ष्मीले आपसी संवादमा पूरा अंक कसरी लिइन् हेर्नुहोस्: बिहीबारमा सहमति जनाइन्, हल्ला हुने क्याफेलाई कारणसहित शिष्टतापूर्वक अस्वीकार गरी पुस्तकालयको विकल्प दिइन् र अन्त्यमा काम बाँडेर पक्का गरिन् ("Abgemacht?")।',
        },
      },

      // =======================================================================
      // SPRECHEN TEIL 2 · Ein Thema präsentieren (5 Folien · prepMin: 15)
      // =======================================================================
      {
        teil: 2,
        title: 'Ein Thema präsentieren',
        prepMin: 15,
        speakMin: 3,
        modeLabel: {
          en: '5-slide presentation',
          ne: '५-स्लाइड प्रस्तुति',
        },
        cardType: 'slides5',
        promptTitle: 'Im Homeoffice arbeiten – eine gute Lösung für alle?',
        directionsDe:
          'Sie präsentieren Ihren Zuhörern das Thema „Im Homeoffice arbeiten – eine gute Lösung für alle?“. Nutzen Sie die fünf Folien links als roten Faden und machen Sie sich in den 15 Minuten Vorbereitung nur knappe Stichwörter. Sprechen Sie ungefähr drei Minuten lang möglichst frei.',
        cards: [
          {
            head: 'Thema & Struktur',
            prompt: 'Begrüßen Sie die Zuhörer, nennen Sie Ihr Thema und erklären Sie kurz den Aufbau.',
            cue: 'Begrüßung · Thema Homeoffice · 4 Punkte',
          },
          {
            head: 'Persönliche Erfahrung',
            prompt: 'Welche eigenen Erfahrungen haben Sie mit Arbeiten oder Lernen von zu Hause?',
            cue: 'Online-Sprachkurs & Praktikum · ruhig, aber ablenkend',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Wie verbreitet ist Homeoffice in Nepal? Nennen Sie konkrete Branchen.',
            cue: 'Kathmandu IT-Firmen hybrid · Tourismus/Läden vor Ort',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Welche wichtigen Vor- und Nachteile hat das Arbeiten im Homeoffice?',
            cue: 'Pro: kein Arbeitsweg, flexibel · Kontra: wenig Kontakt, länger arbeiten',
          },
          {
            head: 'Meinung & Abschluss',
            prompt: 'Nennen Sie Ihre eigene Meinung, danken Sie den Zuhörern und laden Sie zu Fragen ein.',
            cue: 'Hybridmodell (2–3 Tage) ideal · Dank · Fragen?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Wir beginnen jetzt mit Teil zwei. Bitte halten Sie Ihre Präsentation zum Thema „Im Homeoffice arbeiten“. Sie haben etwa drei Minuten Zeit.',
            en: 'Let’s start Part 2 now. Please give your presentation on "Working from home". You have about three minutes.',
            ne: 'अब भाग २ सुरु गरौँ। कृपया "होमअफिसमा काम गर्ने" विषयमा आफ्नो प्रस्तुति दिनुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Schauen Sie gern kurz auf Ihre Stichwörter, aber lesen Sie bitte keine ganzen Sätze ab. Sie können anfangen, sobald Sie bereit sind.',
            en: 'Feel free to glance at your keywords, but please don’t read full sentences aloud. You can start whenever you’re ready.',
            ne: 'आफ्नो मुख्य शब्द टिपेको कागज हेर्न पाउनुहुन्छ, तर पूरै वाक्य हेरेर नपढ्नुहोला। तयार भएपछि सुरु गर्नुहोस्।',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Ich möchte heute über das Thema „Im Homeoffice arbeiten – eine gute Lösung für alle?“ sprechen. Zuerst berichte ich von meinen eigenen Erfahrungen, dann erzähle ich kurz von der Situation in meinem Heimatland Nepal. Danach gehe ich auf Vor- und Nachteile ein und zum Schluss sage ich meine persönliche Meinung.',
            marks: [
              ['Ich möchte heute über das Thema', 'clue'],
              ['Zuerst berichte ich', 'clue'],
              ['Situation in meinem Heimatland Nepal.', 'answer'],
              ['Vor- und Nachteile', 'clue'],
              ['zum Schluss', 'clue'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Was meine persönlichen Erfahrungen angeht, habe ich sowohl Online-Kurse als auch ein kleines Praktikum teilweise von zu Hause aus gemacht. Einerseits war es toll, weil ich morgens keinen langen Weg mit dem Bus hatte. Andererseits musste ich mich sehr disziplinieren, damit ich nicht ständig aufs Handy schaue oder zwischendurch die Küche aufräume.',
            marks: [
              ['Was meine persönlichen Erfahrungen angeht,', 'clue'],
              ['keinen langen Weg mit dem Bus hatte.', 'answer'],
              ['sehr disziplinieren, damit ich nicht ständig aufs Handy schaue', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal hängt Homeoffice stark vom Beruf ab. In Kathmandu arbeiten viele junge Leute in IT-Firmen oder für internationale Agenturen heute schon zwei bis drei Tage pro Woche von zu Hause, weil der Verkehr in der Stadt extrem voll ist. In wichtigen Bereichen wie Tourismus, Hotels, Krankenhäusern oder kleinen Familiengeschäften müssen die Menschen aber natürlich weiterhin täglich vor Ort sein.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['in IT-Firmen oder für internationale Agenturen heute schon zwei bis drei Tage pro Woche von zu Hause', 'answer'],
              ['Tourismus, Hotels, Krankenhäusern oder kleinen Familiengeschäften', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Die Vorteile von Homeoffice liegen auf der Hand: Man spart viel Zeit und Fahrtkosten, kann oft ruhiger arbeiten und Beruf und Familie leichter verbinden. Es gibt aber auch klare Nachteile. Viele Beschäftigte fühlen sich allein, neue Kolleginnen lernen im Team schlechter, und manche machen abends schwerer Feierabend, weil der Laptop immer auf dem Tisch steht.',
            marks: [
              ['spart viel Zeit und Fahrtkosten', 'answer'],
              ['Beruf und Familie leichter verbinden.', 'answer'],
              ['Es gibt aber auch klare Nachteile.', 'clue'],
              ['fühlen sich allein', 'answer'],
              ['schwerer Feierabend', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach ist Homeoffice keine Lösung für jeden Beruf, aber ein hybrides Modell – zum Beispiel zwei Tage zu Hause und drei Tage im Büro – verbindet das Beste aus beiden Welten. Damit bin ich am Ende meiner Präsentation. Vielen Dank fürs Zuhören! Haben Sie noch Fragen an mich?',
            marks: [
              ['Meiner Meinung nach', 'clue'],
              ['ein hybrides Modell – zum Beispiel zwei Tage zu Hause und drei Tage im Büro', 'answer'],
              ['Vielen Dank fürs Zuhören! Haben Sie noch Fragen an mich?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Speak smoothly for ~35 seconds per slide without reading scripted sentences. Contrasting Nepal’s Kathmandu IT offices with tourism and family shops makes Folie 3 concrete and memorable for examiners.',
          ne: 'हरेक स्लाइडमा करिब ३५ सेकेन्ड खुलेर बोल्नुहोस् र कागज हेरेर नपढ्नुहोस्। स्लाइड ३ मा काठमाडौँका आइटी अफिस र पर्यटन/साना पसलको वास्तविक तुलना गर्दा परीक्षक धेरै प्रभावित हुन्छन्।',
        },
      },

      // =======================================================================
      // SPRECHEN TEIL 3 · Feedback & Fragen (prepMin: 0 · live reaction)
      // =======================================================================
      {
        teil: 3,
        title: 'Über ein Thema sprechen (Feedback & Fragen)',
        prepMin: 0,
        speakMin: 2,
        modeLabel: {
          en: 'Feedback & Q&A',
          ne: 'प्रतिक्रिया र प्रश्नोत्तर',
        },
        cardType: 'cards',
        promptTitle: 'Auf Fragen antworten und Rückmeldung geben',
        directionsDe:
          'Beantworten Sie zuerst die Nachfragen Ihres Partners und der Prüfenden zu Ihrem Vortrag über Homeoffice. Geben Sie danach Ihrem Partner ein kurzes, freundliches Feedback zu seinem Vortrag über „Ausbildung oder Studium?“ und stellen Sie ihm eine passende Frage.',
        cards: [
          {
            head: '1. Nachfragen beantworten',
            prompt: 'Reagieren Sie offen und konkret auf die Rückfragen Ihres Partners und der Prüferin.',
            cue: '„Vielen Dank für die Frage! In Nepal …“',
          },
          {
            head: '2. Feedback & eigene Rückfrage',
            prompt: 'Loben Sie ein genaues Detail aus dem Vortrag Ihres Partners und stellen Sie eine offene Frage.',
            cue: '„Dein Vortrag war sehr klar aufgebaut … Mich würde noch interessieren, …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Danke für deinen spannenden Vortrag, Lakshmi! Du hast gesagt, viele IT-Leute in Kathmandu arbeiten hybrid. Funktioniert das dort mit dem Internet und ruhigen Arbeitsplätzen zu Hause denn gut?',
            en: 'Thanks for your engaging talk, Lakshmi! You mentioned many IT workers in Kathmandu work hybrid. Does that work well with internet and quiet workspaces at home there?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद लक्ष्मी! तिमीले काठमाडौँका धेरै आइटी कर्मचारी हाइब्रिड काम गर्छन् भन्यौ। त्यहाँ घरमा इन्टरनेट र शान्त काम गर्ने ठाउँ सजिलै मिल्छ र?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Und noch eine Frage von mir: Was können Chefs konkret tun, damit sich neue Mitarbeitende im Homeoffice nicht allein fühlen? Danach geben Sie bitte Moritz eine kurze Rückmeldung zu seinem Vortrag über „Ausbildung oder Studium?“ und stellen ihm eine Frage.',
            en: 'One more question from me: what can bosses do specifically so new employees don’t feel isolated working from home? Afterward, please give Moritz brief feedback on his talk about "Vocational training or university?" and ask him a question.',
            ne: 'मेरो एउटा प्रश्न: घरबाट काम गर्दा नयाँ कर्मचारीले एक्लो महसुस नगरून् भनेर हाकिमहरूले के गर्न सक्छन्? अनि त्यसपछि मोरिट्जको "तालिम कि कलेज पढाइ?" प्रस्तुतिमा छोटो प्रतिक्रिया दिएर एउटा प्रश्न सोध्नुहोस्।',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi (Antwort an Partner)',
            gender: 'female',
            de: 'Danke für die gute Frage, Moritz! Das Internet in Kathmandu ist in den letzten Jahren viel schneller und stabiler geworden, und viele Haushalte haben kleine Akkus gegen kurze Stromausfälle. Schwieriger ist manchmal eher der Platz, weil oft die ganze Großfamilie zusammenlebt – deshalb gehen manche ab und zu auch gern in ein Co-Working-Café.',
            marks: [
              ['Danke für die gute Frage, Moritz!', 'clue'],
              ['Internet in Kathmandu ist in den letzten Jahren viel schneller und stabiler geworden', 'answer'],
              ['in ein Co-Working-Café.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi (Antwort an Prüferin)',
            gender: 'female',
            de: 'Ich denke, Vorgesetzte sollten in den ersten Wochen eine feste Ansprechperson bestimmen, die man bei kleinen Fragen einfach kurz anrufen kann. Außerdem helfen regelmäßige gemeinsame Tage im Büro oder eine kurze virtuelle Kaffeepause am Freitag, damit der persönliche Kontakt im Team lebendig bleibt.',
            marks: [
              ['eine feste Ansprechperson bestimmen', 'answer'],
              ['regelmäßige gemeinsame Tage im Büro oder eine kurze virtuelle Kaffeepause', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi (Feedback an Partner)',
            gender: 'female',
            de: 'Moritz, dein Vortrag zum Thema „Ausbildung oder Studium?“ hat mir sehr gut gefallen! Du hast sehr deutlich und ruhig gesprochen, und ich fand deinen Vergleich zwischen praktischer Erfahrung in der Ausbildung und Theorie an der Hochschule besonders hilfreich.',
            marks: [
              ['hat mir sehr gut gefallen!', 'clue'],
              ['Vergleich zwischen praktischer Erfahrung in der Ausbildung und Theorie an der Hochschule', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi (Frage an Partner)',
            gender: 'female',
            de: 'Mich würde noch eines interessieren: Wenn du heute noch einmal ganz von vorn wählen könntest – würdest du eher eine duale Ausbildung im Betrieb oder ein klassisches Studium beginnen, und warum?',
            marks: [
              ['Mich würde noch eines interessieren:', 'clue'],
              ['eher eine duale Ausbildung im Betrieb oder ein klassisches Studium beginnen, und warum?', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never give one-word answers or generic praise like "Dein Vortrag war gut." Name ONE specific thing your partner actually said, then ask a real open W-question ("warum", "wie") to keep the exchange natural.',
          ne: '"राम्रो थियो" मात्र भनेर नटुङ्ग्याउनुहोस्! साथीले प्रस्तुतिमा बोलेको एउटा खास बुँदाको नाम लिएर प्रशंसा गर्नुहोस् र "किन" वा "कसरी" आउने खुला प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_02
