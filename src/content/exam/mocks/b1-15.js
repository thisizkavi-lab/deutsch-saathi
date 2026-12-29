// Goethe-Zertifikat B1 — Complete Official-Length Examination (Übungssatz 15 · Engagement & Gesellschaft).
// 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen — 100% original exam-calibrated B1 German.

export const MOCK_B1_15 = {
  id: 'b1-15',
  level: 'b1',
  title: 'Übungssatz 15 · Engagement & Gesellschaft',

  // ===========================================================================
  // MODUL 1 · HÖREN (40 Minuten + 5 Minuten Übertragungszeit · 30 Aufgaben)
  // ===========================================================================
  hoeren: {
    minutes: 40,
    transferMin: 5,
    parts: [
      // -----------------------------------------------------------------------
      // HÖREN TEIL 1 · Fünf kurze Texte (2× · Aufgaben 1–10)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Fünf kurze Texte',
        plays: 2,
        preReadSec: 15,
        directionsDe:
          'Sie hören nun fünf kurze Alltags- und Ansagetexte. Jeder Text wird zweimal abgespielt. Lösen Sie zu jedem Text zwei Aufgaben: Entscheiden Sie zuerst, ob die Aussage richtig oder falsch ist, und wählen Sie danach die passende Lösung (a, b oder c).',
        beispiel: [
          {
            num: '0',
            format: 'rf',
            prompt: 'Im neuen Nachbarschaftskühlschrank dürfen alle kostenlos gerettete Lebensmittel abholen.',
            answer: 'Richtig',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Welche Lebensmittel darf man dort nicht hineinlegen?',
            options: [
              { key: 'a', text: 'Frisches Gemüse aus dem Garten.' },
              { key: 'b', text: 'Rohes Fleisch und ungekühlte Milchprodukte.' },
              { key: 'c', text: 'Abgepacktes Brot vom Vortag.' },
            ],
            answer: 'b',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Sandra Weber (Tierheim)',
                gender: 'female',
                de: 'Guten Tag, Herr Berger, hier spricht Sandra Weber vom Tierheim „Pfotenhoffnung“ in Regensburg. Vielen Dank für Ihre Anmeldung als ehrenamtlicher Hundeausführer! Unser Einführungstreffen für neue Helferinnen und Helfer war ja eigentlich für kommenden Dienstag geplant.',
                marks: [
                  ['eigentlich für kommenden Dienstag geplant', 'trap'],
                ],
              },
              {
                speaker: 'Sandra Weber (Tierheim)',
                gender: 'female',
                de: 'Leider haben wir am Dienstag eine unangekündigte Kontrolle in unserer Tierarztstation, deshalb müssen wir den Termin auf Donnerstag um siebzehn Uhr verschieben. Ich hoffe, das passt bei Ihnen trotzdem gut.',
                marks: [
                  ['müssen wir den Termin auf Donnerstag um siebzehn Uhr verschieben', 'answer'],
                ],
              },
              {
                speaker: 'Sandra Weber (Tierheim)',
                gender: 'female',
                de: 'Noch ein kurzer Hinweis zur Vorbereitung: Sie brauchen weder eine eigene Hundeleine noch Leckerlis einzupacken, das stellen wir alles vor Ort bereit, und ein Mitgliedsbeitrag fällt für Freiwillige natürlich auch nicht an. Bringen Sie bitte lediglich festes, wetterfestes Schuhwerk und eine Kopie Ihres Personalausweises mit. Bis Donnerstag!',
                marks: [
                  ['weder eine eigene Hundeleine noch Leckerlis einzupacken', 'trap'],
                  ['ein Mitgliedsbeitrag fällt für Freiwillige natürlich auch nicht an', 'trap'],
                  ['lediglich festes, wetterfestes Schuhwerk und eine Kopie Ihres Personalausweises mit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Das Einführungstreffen für neue Ehrenamtliche im Tierheim findet am Dienstag statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Terminverschiebungs-Falle',
                  en: 'Rescheduled-Day Trap',
                  ne: 'मिति सरेको जाल',
                },
                evidence: 'müssen wir den Termin auf Donnerstag um siebzehn Uhr verschieben',
                explain: {
                  en: 'Tuesday was only the original plan ("eigentlich … geplant"). Because of an inspection at the vet station, the meeting was moved to Thursday at 17:00.',
                  ne: 'मङ्गलबार त पहिलेको योजना मात्र थियो ("eigentlich … geplant")। भेटेरिनरी जाँच परेकाले भेटघाट बिहीबार बेलुका ५ बजे सरेको छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was müssen neue Helferinnen und Helfer zum ersten Treffen mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine eigene Hundeleine und kleine Leckerlis.' },
                  { key: 'b', label: 'b', text: 'Wetterfeste Schuhe und eine Kopie des Ausweises.' },
                  { key: 'c', label: 'c', text: 'Den jährlichen Mitgliedsbeitrag in bar.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Weder-Noch-Falle',
                  en: 'Neither-Nor Exclusion Trap',
                  ne: 'न यो न त्यो जाल',
                },
                evidence: 'lediglich festes, wetterfestes Schuhwerk und eine Kopie Ihres Personalausweises mit',
                explain: {
                  en: 'Volunteers only need sturdy waterproof shoes and an ID copy. Leashes and treats are provided on site, and volunteers pay no membership fee.',
                  ne: 'स्वयंसेवकले बलियो वाटरप्रुफ जुत्ता र परिचयपत्रको फोटोकपी मात्र ल्याउनुपर्छ। डोरी र खानेकुरा त्यहीँ पाइन्छ र सदस्यता शुल्क पनि लाग्दैन।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Ein toller Tipp für das Wochenende bei Welle Nord: Am Sonntagmorgen startet am Lübecker Holstentor der zwölfte Spendenlauf für unsere städtischen Jugendclubs. Für jeden gelaufenen Kilometer spenden regionale Firmen drei Euro.',
                marks: [
                  ['zwölfte Spendenlauf', 'clue'],
                ],
              },
              {
                speaker: 'Redakteurin',
                gender: 'female',
                de: 'Und das Schöne ist: Hier geht es nicht um Bestzeiten! Egal ob Sie sportlich joggen, gemütlich spazieren gehen oder mit einem Kinderwagen unterwegs sind – wirklich alle Altersgruppen sind herzlich willkommen.',
                marks: [
                  ['Egal ob Sie sportlich joggen, gemütlich spazieren gehen oder mit einem Kinderwagen unterwegs sind', 'answer'],
                ],
              },
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Die Online-Anmeldung über die Internetseite wurde zwar gestern Abend geschlossen, und bei den Sponsoren kann man sich nicht anmelden. Aber Kurzentschlossene haben trotzdem Glück: Am Sonntagmorgen nehmen die Helferinnen bis halb zehn noch Nachmeldungen direkt am Startzelt entgegen – für Jugendliche unter achtzehn sogar komplett kostenlos.',
                marks: [
                  ['Online-Anmeldung über die Internetseite wurde zwar gestern Abend geschlossen', 'trap'],
                  ['bei den Sponsoren kann man sich nicht anmelden', 'trap'],
                  ['Am Sonntagmorgen nehmen die Helferinnen bis halb zehn noch Nachmeldungen direkt am Startzelt entgegen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Beim Lübecker Spendenlauf können auch Menschen mitmachen, die langsam gehen oder einen Kinderwagen schieben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Sinngemäße-Bestätigung',
                  en: 'Direct Meaning Match',
                  ne: 'सही अर्थ मिलान',
                },
                evidence: 'Egal ob Sie sportlich joggen, gemütlich spazieren gehen oder mit einem Kinderwagen unterwegs sind',
                explain: {
                  en: 'The reporter says it is not about fast times — walkers and parents with strollers are explicitly welcome alongside joggers.',
                  ne: 'यहाँ छिटो दौडने प्रतिस्पर्धा होइन — विस्तारै हिँड्ने र बच्चाको गाडी धकेल्नेहरू सबैलाई स्वागत छ भनिएको छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wie können sich Kurzentschlossene noch für den Spendenlauf anmelden?',
                options: [
                  { key: 'a', label: 'a', text: 'Bis Samstagabend über die Internetseite.' },
                  { key: 'b', label: 'b', text: 'Telefonisch direkt bei den Sponsoren.' },
                  { key: 'c', label: 'c', text: 'Am Sonntagmorgen vor Ort am Startzelt.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Geschlossen-vs.-Offen-Falle',
                  en: 'Closed vs. Open Channel Trap',
                  ne: 'बन्द र खुला माध्यमको जाल',
                },
                evidence: 'Am Sonntagmorgen nehmen die Helferinnen bis halb zehn noch Nachmeldungen direkt am Startzelt entgegen',
                explain: {
                  en: 'Online sign-ups already closed yesterday evening and sponsors do not handle registration. Late joiners can still register Sunday morning until 9:30 at the start tent.',
                  ne: 'अनलाइन दर्ता हिजै साँझ बन्द भइसक्यो र प्रायोजकले दर्ता लिँदैनन्। तर आइतबार बिहान ९:३० सम्म सिधै स्टार्ट टेन्टमा नाम लेखाउन मिल्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Sag mal, Amira, warst du eigentlich schon mal in dem neuen Sprachcafé „Plauderecke“ in der Mainzer Neustadt? Deine Mitbewohnerin schwärmt doch ständig davon.',
                marks: [
                  ['neuen Sprachcafé', 'clue'],
                  ['Deine Mitbewohnerin schwärmt doch ständig davon', 'trap'],
                ],
              },
              {
                speaker: 'Amira',
                gender: 'female',
                de: 'Leider habe ich es noch kein einziges Mal dorthin geschafft! Bisher fand der Treff ja immer donnerstags um achtzehn Uhr statt, und genau da habe ich diesen Monat Spätschicht im Krankenhaus.',
                marks: [
                  ['habe ich es noch kein einziges Mal dorthin geschafft!', 'answer'],
                  ['immer donnerstags um achtzehn Uhr', 'trap'],
                ],
              },
              {
                speaker: 'Ben',
                gender: 'male',
                de: 'Dann habe ich gute Neuigkeiten für dich: Ab dieser Woche bieten die Ehrenamtlichen zusätzlich jeden Samstagvormittag ab halb elf eine Gesprächsrunde an, extra für Leute mit Schichtdienst. Am Sonntag bleibt das Haus zwar geschlossen, aber Samstag passt dir doch bestimmt.',
                marks: [
                  ['zusätzlich jeden Samstagvormittag ab halb elf eine Gesprächsrunde', 'answer'],
                  ['Am Sonntag bleibt das Haus zwar geschlossen', 'trap'],
                ],
              },
              {
                speaker: 'Amira',
                gender: 'female',
                de: 'Samstag um halb elf ist perfekt! Ich wollte sowieso mein Spanisch vor dem Urlaub auffrischen und anderen beim Deutschsprechen helfen. Gehen wir übermorgen gleich zusammen hin?',
                marks: [
                  ['Samstag um halb elf ist perfekt!', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Amira hat das neue Sprachcafé in diesem Monat bereits mehrmals besucht.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Personen-Verwechslungs-Falle',
                  en: 'Roommate vs. Speaker Trap',
                  ne: 'व्यक्ति साट्ने जाल',
                },
                evidence: 'Leider habe ich es noch kein einziges Mal dorthin geschafft!',
                explain: {
                  en: 'It is Amira’s roommate who keeps raving about the café; Amira herself hasn’t made it there even once ("noch kein einziges Mal") because of late hospital shifts.',
                  ne: 'क्याफेको तारिफ गर्ने त अमिराकी रुममेट हुन्; अमिरा आफैँ चाहिँ अस्पतालको साँझको सिफ्टले गर्दा एकपटक पनि पुग्न पाएकी छैनन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Wann gibt es im Sprachcafé ab dieser Woche ein zusätzliches Treffen?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Samstagvormittag.' },
                  { key: 'b', label: 'b', text: 'Am Donnerstagabend.' },
                  { key: 'c', label: 'c', text: 'Am Sonntagnachmittag.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Wochentag-Misch-Falle',
                  en: 'Weekday-Swap Trap',
                  ne: 'बार साट्ने जाल',
                },
                evidence: 'zusätzlich jeden Samstagvormittag ab halb elf eine Gesprächsrunde',
                explain: {
                  en: 'Thursday evening was the old slot, and the building is closed on Sundays. The brand-new extra meetup takes place Saturday mornings at 10:30.',
                  ne: 'बिहीबार साँझ पुरानै समय हो र आइतबार भवन बन्द रहन्छ। थपिएको नयाँ भेटघाट शनिबार बिहान १०:३० बजे हुन्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Ansage (Freiwilligenagentur)',
                gender: 'male',
                de: 'Sie hören den Infodienst der Freiwilligenagentur Erfurt zum Projekt „Digital-Lotsen“. In diesem Projekt unterstützen Freiwillige ältere Menschen bei Fragen rund um Smartphone, Online-Fahrkarten und Videotelefonie.',
                marks: [
                  ['Projekt „Digital-Lotsen“', 'clue'],
                ],
              },
              {
                speaker: 'Ansage (Freiwilligenagentur)',
                gender: 'male',
                de: 'Bitte beachten Sie unsere Sicherheitsregel: Die Beratung findet aus Datenschutzgründen niemals in den Privatwohnungen der Seniorinnen und Senioren statt, sondern ausschließlich in öffentlichen Stadtteilbibliotheken und Nachbarschaftscafés.',
                marks: [
                  ['niemals in den Privatwohnungen der Seniorinnen und Senioren statt', 'answer'],
                  ['ausschließlich in öffentlichen Stadtteilbibliotheken', 'clue'],
                ],
              },
              {
                speaker: 'Ansage (Freiwilligenagentur)',
                gender: 'male',
                de: 'Möchten Sie selbst als Digital-Lotse mitmachen? Ein Informatikstudium oder Erfahrung als Lehrerin brauchen Sie dafür nicht. Wichtig sind vor allem Geduld und sichere Grundkenntnisse am eigenen Smartphone. Unser nächster kostenloser Infoabend ist am Dienstag um achtzehn Uhr.',
                marks: [
                  ['Ein Informatikstudium oder Erfahrung als Lehrerin brauchen Sie dafür nicht.', 'trap'],
                  ['Wichtig sind vor allem Geduld und sichere Grundkenntnisse am eigenen Smartphone.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Die Digital-Lotsen besuchen ältere Menschen zur Technikberatung privat zu Hause.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Verneinungs-Falle',
                  en: 'Strict-Ban Trap ("niemals")',
                  ne: 'निषेध शब्द ("niemals") को जाल',
                },
                evidence: 'Die Beratung findet aus Datenschutzgründen niemals in den Privatwohnungen der Seniorinnen und Senioren statt',
                explain: {
                  en: 'For privacy and safety reasons, sessions never take place in private homes — only in public district libraries and neighborhood cafés.',
                  ne: 'गोपनीयता र सुरक्षाका कारण निजी घरमा कहिल्यै सल्लाह दिइँदैन ("niemals"); सार्वजनिक लाइब्रेरी र क्याफेमा मात्र भेटिन्छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Was braucht man, um als Digital-Lotse mithelfen zu können?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein abgeschlossenes Informatikstudium.' },
                  { key: 'b', label: 'b', text: 'Geduld und gute Grundkenntnisse am Smartphone.' },
                  { key: 'c', label: 'c', text: 'Mehrjährige Erfahrung im Unterricht für Erwachsene.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Brauchen-Sie-Nicht-Falle',
                  en: 'Not-Required Distractor Trap',
                  ne: 'नचाहिने योग्यताको जाल',
                },
                evidence: 'Wichtig sind vor allem Geduld und sichere Grundkenntnisse am eigenen Smartphone.',
                explain: {
                  en: 'The recording explicitly says you do not need an IT degree or teaching experience — patience and solid everyday smartphone skills are what count.',
                  ne: 'आईटी डिग्री वा पढाएको अनुभव चाहिँदैन भनेर स्पष्ट भनिएको छ — धैर्यता र आफ्नै स्मार्टफोन चलाउने सामान्य सीप नै मुख्य कुरा हो।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Moderatorin (Stadtradio Ulm)',
                gender: 'female',
                de: 'Liebe Hörerinnen und Hörer, hier eine wichtige Durchsage für alle, die morgen den „Tag des Ehrenamts“ in Ulm besuchen wollen! Über fünfzig Vereine, Tierheime und FSJ-Träger stellen dort ab elf Uhr ihre Arbeit vor.',
                marks: [
                  ['Tag des Ehrenamts', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Weil für den morgigen Nachmittag kräftige Regenschauer vorhergesagt sind, hat das Organisationsteam heute früh umdisponiert: Die Veranstaltung fällt nicht aus und wird auch nicht auf nächstes Wochenende verlegt, sondern alle Infostände ziehen komplett vom Münsterplatz in die überdachte Kornhaus-Halle um.',
                marks: [
                  ['wird auch nicht auf nächstes Wochenende verlegt', 'trap'],
                  ['alle Infostände ziehen komplett vom Münsterplatz in die überdachte Kornhaus-Halle um', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Stadtradio Ulm)',
                gender: 'female',
                de: 'Und es lohnt sich, eine kleine Stempelkarte am Eingang mitzunehmen: Wer an vier verschiedenen Ständen ins Gespräch kommt und Stempel sammelt, bekommt dafür am Stand der Jugendbäckerei einen kostenlosen Kaffee und eine frische Brezel. Ein Fahrradgutschein oder eine Vereinsmitgliedschaft wird zwar nicht verlost, aber dafür gibt es jede Menge spannende Ideen zum Mitmachen!',
                marks: [
                  ['bekommt dafür am Stand der Jugendbäckerei einen kostenlosen Kaffee und eine frische Brezel', 'answer'],
                  ['Ein Fahrradgutschein oder eine Vereinsmitgliedschaft wird zwar nicht verlost', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Wegen des erwarteten Regens finden die Informationsstände in einer überdachten Halle statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Ortswechsel-Bestätigung',
                  en: 'Venue-Change Confirmation',
                  ne: 'ठाउँ परिवर्तनको पुष्टि',
                },
                evidence: 'alle Infostände ziehen komplett vom Münsterplatz in die überdachte Kornhaus-Halle um',
                explain: {
                  en: 'Because of forecast afternoon showers, the event is neither cancelled nor postponed — all booths move indoors into the covered Kornhaus hall.',
                  ne: 'दिउँसो पानी पर्ने अनुमानले कार्यक्रम रद्द वा सरेको छैन — सबै स्टल छत भएको कोर्नहाउस हलभित्र सारिएको छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was erhalten Besucherinnen und Besucher mit vier Stempeln auf ihrer Karte?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine kostenlose Jahresmitgliedschaft in einem Verein.' },
                  { key: 'b', label: 'b', text: 'Einen Gutschein für die Fahrradwerkstatt.' },
                  { key: 'c', label: 'c', text: 'Einen kostenlosen Kaffee und eine Brezel.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Wort-Echo-Falle',
                  en: 'Ruled-Out Prize Trap',
                  ne: 'नपाइने पुरस्कारको जाल',
                },
                evidence: 'bekommt dafür am Stand der Jugendbäckerei einen kostenlosen Kaffee und eine frische Brezel',
                explain: {
                  en: 'Collecting four stamps earns a free coffee and pretzel at the youth bakery booth. The bike voucher and club membership are explicitly ruled out ("wird zwar nicht verlost").',
                  ne: 'चारवटा छाप जम्मा गरेपछि युवा बेकरी स्टलमा निःशुल्क कफी र ब्रेट्जेल पाइन्छ। साइकल कुपन र सदस्यता नबाँडिने कुरा स्पष्ट भनिएको छ।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Information / Führung (1× EINMAL · Aufgaben 11–15)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Information / Führung',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören nun eine Begrüßung und Einführung für neue Freiwillige im Freiwilligen Sozialen Jahr (FSJ) bei einer Trägerstelle in Dresden. Dieser Text wird nur EINMAL abgespielt. Lesen Sie zuerst die Aufgaben 11 bis 15 und kreuzen Sie danach jeweils die richtige Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange dauert das reguläre Freiwillige Soziale Jahr bei dieser Trägerstelle?',
          options: [
            { key: 'a', text: 'Sechs Monate.' },
            { key: 'b', text: 'Zwölf Monate.' },
            { key: 'c', text: 'Achtzehn Monate.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Einführungstag FSJ',
            turns: [
              {
                speaker: 'Katja Richter (FSJ-Koordinatorin)',
                gender: 'female',
                de: 'Schönen guten Morgen und herzlich willkommen bei der Trägerstelle „Soziales Engagement Dresden“! Mein Name ist Katja Richter, und ich freue mich riesig, dass Sie heute Ihren Weg ins Freiwillige Soziale Jahr beginnen. In den kommenden zwölf Monaten sammeln Sie wertvolle Praxiserfahrung in Kliniken, Kitas, Kulturzentren oder Senioreneinrichtungen.',
                marks: [
                  ['Soziales Engagement Dresden', 'clue'],
                  ['zwölf Monaten', 'clue'],
                ],
              },
              {
                speaker: 'Katja Richter (FSJ-Koordinatorin)',
                gender: 'female',
                de: 'Beginnen wir mit den praktischen Fragen rund um Geld und Fahrtkosten. Im FSJ erhalten Sie kein klassisches Gehalt, sondern ein monatliches Taschengeld von vierhundertfünfzig Euro, und Ihre Kranken- sowie Rentenversicherung übernehmen wir vollständig. Besonders erfreulich ist unsere Neuerung seit diesem Jahr: Früher haben wir nur die Hälfte der städtischen Monatskarte bezahlt, aber jetzt erstatten wir allen Freiwilligen das bundesweite Deutschlandticket komplett kostenlos.',
                marks: [
                  ['monatliches Taschengeld von vierhundertfünfzig Euro', 'trap'],
                  ['Früher haben wir nur die Hälfte der städtischen Monatskarte bezahlt', 'trap'],
                  ['jetzt erstatten wir allen Freiwilligen das bundesweite Deutschlandticket komplett kostenlos', 'answer'],
                ],
              },
              {
                speaker: 'Katja Richter (FSJ-Koordinatorin)',
                gender: 'female',
                de: 'Ein zweiter wichtiger Baustein sind Ihre fünfundzwanzig gesetzlichen Bildungstage, aufgeteilt in fünf Seminarwochen. Viele haben anfangs Angst vor trockenen Prüfungen oder unbezahlten Wochenendkursen – aber keine Sorge! Alle Seminarwochen finden unter der Woche statt, zählen voll als reguläre Arbeitszeit, und Sie bestimmen gemeinsam mit Ihrer Gruppe die Themen mit, zum Beispiel Erste Hilfe, Konfliktlösung oder Bewerbungstraining.',
                marks: [
                  ['trockenen Prüfungen oder unbezahlten Wochenendkursen', 'trap'],
                  ['zählen voll als reguläre Arbeitszeit, und Sie bestimmen gemeinsam mit Ihrer Gruppe die Themen mit', 'answer'],
                ],
              },
              {
                speaker: 'Katja Richter (FSJ-Koordinatorin)',
                gender: 'female',
                de: 'Auch zum Thema Urlaub und Krankheit gibt es klare Absprachen. Ihnen stehen sechsundzwanzig bezahlte Urlaubstage pro Jahr zu, die Sie frühzeitig mit Ihrer Einsatzstelle abstimmen müssen. Sollten Sie einmal krank werden, rufen Sie bitte unbedingt noch vor Ihrem Dienstbeginn in der Einrichtung an und reichen ab dem dritten Krankheitstag eine ärztliche Bescheinigung ein – am ersten Tag genügt meist die telefonische Meldung.',
                marks: [
                  ['rufen Sie bitte unbedingt noch vor Ihrem Dienstbeginn in der Einrichtung an und reichen ab dem dritten Krankheitstag eine ärztliche Bescheinigung ein', 'answer'],
                  ['am ersten Tag genügt meist die telefonische Meldung', 'trap'],
                ],
              },
              {
                speaker: 'Katja Richter (FSJ-Koordinatorin)',
                gender: 'female',
                de: 'Manchmal merkt man nach einigen Wochen, dass die Stimmung im Team nicht passt oder die Aufgaben ganz anders sind als erwartet. Bitte bleiben Sie in so einer Lage niemals einfach unentschuldigt zu Hause und kündigen Sie auch nicht vorschnell das ganze Jahr! Melden Sie sich zuerst bei uns in der FSJ-Betreuung: Wir führen ein klärendes Gespräch oder organisieren notfalls einen Wechsel in eine andere soziale Einrichtung.',
                marks: [
                  ['niemals einfach unentschuldigt zu Hause', 'trap'],
                  ['kündigen Sie auch nicht vorschnell', 'trap'],
                  ['Melden Sie sich zuerst bei uns in der FSJ-Betreuung: Wir führen ein klärendes Gespräch oder organisieren notfalls einen Wechsel', 'answer'],
                ],
              },
              {
                speaker: 'Katja Richter (FSJ-Koordinatorin)',
                gender: 'female',
                de: 'Nun noch ein Blick auf unseren weiteren Tagesablauf. Um halb eins gehen wir alle gemeinsam in die Kantine zum Mittagessen. Eigentlich wollten wir danach einen kurzen Stadtspaziergang machen, aber stattdessen treffen Sie um vierzehn Uhr in kleinen Gruppen ehemalige FSJ-Freiwillige aus Ihrem jeweiligen Arbeitsbereich, die ganz ehrlich aus ihrem Alltag berichten und Ihre Fragen beantworten. Die offiziellen FSJ-Ausweise verteilen wir ganz zum Schluss um sechzehn Uhr.',
                marks: [
                  ['Eigentlich wollten wir danach einen kurzen Stadtspaziergang machen', 'trap'],
                  ['treffen Sie um vierzehn Uhr in kleinen Gruppen ehemalige FSJ-Freiwillige aus Ihrem jeweiligen Arbeitsbereich, die ganz ehrlich aus ihrem Alltag berichten', 'answer'],
                  ['FSJ-Ausweise verteilen wir ganz zum Schluss um sechzehn Uhr', 'trap'],
                ],
              },
              {
                speaker: 'Katja Richter (FSJ-Koordinatorin)',
                gender: 'female',
                de: 'Machen wir jetzt eine fünfzehnminütige Kaffeepause im Flur, damit Sie schon einmal mit Ihren Sitznachbarinnen und Sitznachbarn ins Gespräch kommen. Danach klären wir alle persönlichen Fragen zum Vertrag. Vielen Dank für Ihre Aufmerksamkeit!',
                marks: [
                  ['fünfzehnminütige Kaffeepause', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was ist seit diesem Jahr bei den Fahrtkosten im FSJ neu?',
                options: [
                  { key: 'a', label: 'a', text: 'Freiwillige bezahlen ihre Fahrkarte selbst vom Taschengeld.' },
                  { key: 'b', label: 'b', text: 'Die Trägerstelle übernimmt genau die Hälfte der städtischen Monatskarte.' },
                  { key: 'c', label: 'c', text: 'Alle Freiwilligen erhalten das Deutschlandticket vollständig bezahlt.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Früher-vs.-Jetzt-Falle',
                  en: 'Old-Policy vs. New-Policy Trap',
                  ne: 'पुरानो र नयाँ नियमको जाल',
                },
                evidence: 'jetzt erstatten wir allen Freiwilligen das bundesweite Deutschlandticket komplett kostenlos',
                explain: {
                  en: 'Paying half of a city pass was the old rule ("Früher"). Starting this year, the agency fully reimburses the nationwide Deutschlandticket.',
                  ne: 'सहरी कार्डको आधा मात्र तिर्ने त पुरानो नियम ("Früher") थियो। यस वर्षदेखि देशव्यापी Deutschlandticket पूरै निःशुल्क फिर्ता पाइन्छ।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was trifft auf die verpflichtenden Seminarwochen zu?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie gehören zur Arbeitszeit und die Teilnehmenden wählen Themen mit aus.' },
                  { key: 'b', label: 'b', text: 'Sie finden meistens an arbeitsfreien Wochenenden statt.' },
                  { key: 'c', label: 'c', text: 'Nach jeder Woche müssen alle Freiwilligen eine Prüfung schreiben.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Angst-vs.-Realität-Falle',
                  en: 'Myth vs. Fact Trap',
                  ne: 'भ्रम र यथार्थको जाल',
                },
                evidence: 'zählen voll als reguläre Arbeitszeit, und Sie bestimmen gemeinsam mit Ihrer Gruppe die Themen mit',
                explain: {
                  en: 'Frau Richter dispels worries about exams and unpaid weekends: seminars happen on weekdays, count fully as work hours, and volunteers help pick the topics.',
                  ne: 'परीक्षा वा बिदाको दिनको कक्षा हुँदैन — सेमिनार हप्ताका सामान्य कार्यदिनमै हुन्छ, कामकै समयमा गनिन्छ र विषय समूहले मिलेर छान्छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Wie müssen sich Freiwillige verhalten, wenn sie krank werden?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie müssen schon am ersten Krankheitstag ein Attest einreichen.' },
                  { key: 'b', label: 'b', text: 'Sie melden sich vor Arbeitsbeginn ab und bringen ab dem dritten Tag ein Attest.' },
                  { key: 'c', label: 'c', text: 'Sie dürfen ihre Urlaubstage automatisch für die Krankheit nutzen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Frist-Detail-Falle',
                  en: 'Day-1 vs. Day-3 Deadline Trap',
                  ne: 'पहिलो र तेस्रो दिनको जाल',
                },
                evidence: 'rufen Sie bitte unbedingt noch vor Ihrem Dienstbeginn in der Einrichtung an und reichen ab dem dritten Krankheitstag eine ärztliche Bescheinigung ein',
                explain: {
                  en: 'Volunteers must call their placement before the shift starts, and a doctor’s note is required starting on the third day of illness — not on day one.',
                  ne: 'बिरामी भएमा ड्युटी सुरु हुनुअगाडि नै फोन गरेर खबर गर्नुपर्छ र तेस्रो दिनदेखि मात्र डाक्टरको प्रमाणपत्र बुझाउनुपर्छ।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Was empfiehlt Frau Richter bei ernsten Schwierigkeiten in der Einsatzstelle?',
                options: [
                  { key: 'a', label: 'a', text: 'Einige Tage zu Hause bleiben, bis sich die Lage beruhigt.' },
                  { key: 'b', label: 'b', text: 'Den gesamten FSJ-Vertrag sofort schriftlich kündigen.' },
                  { key: 'c', label: 'c', text: 'Zuerst Kontakt zur FSJ-Betreuung aufnehmen, um Hilfe oder einen Wechsel zu finden.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verbots-Distraktor-Falle',
                  en: 'Dont-Do-This Distractor Trap',
                  ne: 'नगर्न भनिएको कामको जाल',
                },
                evidence: 'Melden Sie sich zuerst bei uns in der FSJ-Betreuung: Wir führen ein klärendes Gespräch oder organisieren notfalls einen Wechsel',
                explain: {
                  en: 'She warns volunteers never to skip work or quit rashly; instead, call the FSJ mentors first so they can mediate or arrange a transfer.',
                  ne: 'खबर नगरी घर नबस्न र हतारमा वर्ष नछोड्न भनिएको छ; पहिले FSJ संयोजकलाई सम्पर्क गरे समस्या सुल्झाउन वा ठाउँ फेर्न मद्दत हुन्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was steht heute Nachmittag direkt nach dem Mittagessen auf dem Programm?',
                options: [
                  { key: 'a', label: 'a', text: 'Erfahrungsberichte früherer Freiwilliger in kleinen Gruppen.' },
                  { key: 'b', label: 'b', text: 'Ein gemeinsamer Spaziergang durch die Dresdner Innenstadt.' },
                  { key: 'c', label: 'c', text: 'Die sofortige Ausgabe der neuen FSJ-Ausweise.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Planänderung-und-Reihenfolge-Falle',
                  en: 'Changed-Plan & Sequence Trap',
                  ne: 'योजना परिवर्तन र क्रमको जाल',
                },
                evidence: 'treffen Sie um vierzehn Uhr in kleinen Gruppen ehemalige FSJ-Freiwillige aus Ihrem jeweiligen Arbeitsbereich, die ganz ehrlich aus ihrem Alltag berichten',
                explain: {
                  en: 'The city walk was replaced ("stattdessen"), and ID cards are handed out last at 16:00. At 14:00 right after lunch, former volunteers share tips in small groups.',
                  ne: 'सहर घुम्ने योजना रद्द भयो ("stattdessen") र कार्ड त अन्त्यमा ४ बजे बाँडिन्छ। खानापछि २ बजे पूर्व स्वयंसेवकहरूसँग सानो समूहमा कुराकानी हुन्छ।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Alltagsgespräch (1× EINMAL · Aufgaben 16–22)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Alltagsgespräch',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Gespräch zwischen zwei jungen Erwachsenen, die sich nach einem Wohltätigkeitslauf auf einer Bank im Stadtpark von Würzburg unterhalten. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 22 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Lakshmi und Marek haben gerade gemeinsam am Würzburger Spendenlauf teilgenommen.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Marek',
                gender: 'male',
                de: 'Puh, Lakshmi, wir haben es tatsächlich über die fünf Kilometer geschafft! Hast du noch einen Schluck Wasser? Ich spüre meine Beine jetzt schon.',
                marks: [
                  ['über die fünf Kilometer geschafft', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Hier, trink ruhig! Mir hat der Würzburger Brückenlauf riesigen Spaß gemacht. Hier in Deutschland war das zwar mein erster Spendenlauf, aber vor zwei Jahren bin ich in Kathmandu schon einmal mit meiner Schulklasse fünf Kilometer für eine neue Bibliothek gelaufen.',
                marks: [
                  ['Hier in Deutschland war das zwar mein erster Spendenlauf', 'trap'],
                  ['vor zwei Jahren bin ich in Kathmandu schon einmal mit meiner Schulklasse fünf Kilometer für eine neue Bibliothek gelaufen', 'answer'],
                ],
              },
              {
                speaker: 'Marek',
                gender: 'male',
                de: 'Ach, wirklich? Deswegen warst du am Berg so fit! Ich dagegen habe erst vor sechs Wochen überhaupt mit dem Joggen angefangen, weil meine Cousine mich unbedingt für ihr Firmenteam anmelden wollte. Vorher bin ich jahrelang nur Fahrrad gefahren.',
                marks: [
                  ['habe erst vor sechs Wochen überhaupt mit dem Joggen angefangen', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Dafür hast du aber ein super Tempo vorgelegt! Weißt du eigentlich genau, wohin die Spenden dieses Jahr gehen? Irgendjemand am Start meinte, das Geld wäre für das städtische Tierheim.',
                marks: [
                  ['das Geld wäre für das städtische Tierheim', 'trap'],
                ],
              },
              {
                speaker: 'Marek',
                gender: 'male',
                de: 'Das war letztes Jahr so! Dieses Mal fließen die gesamten Spenden in kostenlose Schwimmkurse und Sportkleidung für Kinder aus Familien mit wenig Einkommen. Find ich richtig sinnvoll, weil viele Grundschulkinder heute gar nicht mehr sicher schwimmen können.',
                marks: [
                  ['Das war letztes Jahr so!', 'trap'],
                  ['Dieses Mal fließen die gesamten Spenden in kostenlose Schwimmkurse und Sportkleidung für Kinder aus Familien mit wenig Einkommen.', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Stimmt, das ist eine wunderbare Idee. Du machst doch sowieso ziemlich viel ehrenamtlich neben dem Studium, oder? Erzähl mal!',
                marks: [
                  ['ehrenamtlich neben dem Studium', 'clue'],
                ],
              },
              {
                speaker: 'Marek',
                gender: 'male',
                de: 'Na ja, ich versuche es zumindest. Jeden Mittwochnachmittag gehe ich für zwei Stunden in den Seniorentreff in der Sanderau und helfe älteren Leuten beim Umgang mit ihrem Handy oder Tablet.',
                marks: [
                  ['Jeden Mittwochnachmittag gehe ich für zwei Stunden in den Seniorentreff in der Sanderau und helfe älteren Leuten beim Umgang mit ihrem Handy oder Tablet.', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh, wie toll! Und was möchten die Seniorinnen und Senioren am häufigsten wissen? Wollen sie Spiele ausprobieren oder soziale Netzwerke einrichten?',
                marks: [
                  ['Spiele ausprobieren', 'trap'],
                ],
              },
              {
                speaker: 'Marek',
                gender: 'male',
                de: 'Überhaupt nicht – nach Spielen fragt fast niemand. Die allermeisten kommen mit ganz praktischen Alltagsfragen: Wie kaufe ich ein Busticket in der App, wie buche ich einen Arzttermin online oder wie schicke ich Fotos an meine Enkelkinder? Wenn es dann plötzlich klappt, strahlen alle über das ganze Gesicht.',
                marks: [
                  ['nach Spielen fragt fast niemand', 'trap'],
                  ['Die allermeisten kommen mit ganz praktischen Alltagsfragen: Wie kaufe ich ein Busticket in der App, wie buche ich einen Arzttermin online', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das glaube ich sofort! Ich möchte mich bald auch regelmäßig engagieren. Letzte Woche habe ich mit der Leiterin vom offenen Sprachcafé am Hauptbahnhof gesprochen – ab nächstem Monat darf ich dort einmal pro Woche einen Tisch für Englisch, Deutsch und Nepali mitbetreuen.',
                marks: [
                  ['ab nächstem Monat darf ich dort einmal pro Woche einen Tisch für Englisch, Deutsch und Nepali mitbetreuen', 'answer'],
                ],
              },
              {
                speaker: 'Marek',
                gender: 'male',
                de: 'Hammer, das passt total gut zu dir! Ich habe übrigens schon oft überlegt, dort mal vorbeizuschauen, weil ich vor meinem Praktikum in Valencia unbedingt mein Spanisch auffrischen muss. Mein älterer Bruder spricht zwar fließend Italienisch, aber mir fehlt jemand zum Spanischreden.',
                marks: [
                  ['vor meinem Praktikum in Valencia unbedingt mein Spanisch auffrischen muss', 'clue'],
                  ['Mein älterer Bruder spricht zwar fließend Italienisch', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Am Spanisch-Tisch sind immer supernette Leute! Sollen wir nächsten Donnerstag um achtzehn Uhr einfach zusammen hingehen? Dann lernst du die Runde direkt kennen.',
                marks: [
                  ['nächsten Donnerstag um achtzehn Uhr einfach zusammen hingehen', 'answer'],
                ],
              },
              {
                speaker: 'Marek',
                gender: 'male',
                de: 'Sehr gern, nächsten Donnerstag um sechs ist fest eingetragen! Und jetzt spendiere ich uns beiden erst mal eine Apfelschorle am Kiosk.',
                marks: [
                  ['nächsten Donnerstag um sechs ist fest eingetragen!', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Au ja, die haben wir uns nach fünf Kilometern wirklich verdient!',
                marks: [
                  ['wirklich verdient', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Lakshmi ist heute zum allerersten Mal in ihrem Leben bei einem Spendenlauf mitgelaufen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ort-vs.-Leben-Falle',
                  en: 'First-in-Germany vs. First-Ever Trap',
                  ne: 'पहिलोपटकको जाल',
                },
                evidence: 'vor zwei Jahren bin ich in Kathmandu schon einmal mit meiner Schulklasse fünf Kilometer für eine neue Bibliothek gelaufen',
                explain: {
                  en: 'It was her first charity run in Germany, but NOT the first in her life: she already ran a 5 km charity run in Kathmandu two years ago.',
                  ne: 'यो जर्मनीमा उनको पहिलो च्यारिटी दौड हो, जीवनकै पहिलो होइन: दुई वर्षअघि काठमाडौँमा पनि उनी स्कुलको कक्षासँगै ५ किमि दौडेकी थिइन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Marek hat erst vor wenigen Wochen begonnen, regelmäßig zu joggen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zeitangaben-Paraphrase',
                  en: 'Time-Phrase Match (6 Wochen = wenige Wochen)',
                  ne: 'समय मिलान (६ हप्ता = केही हप्ता)',
                },
                evidence: 'habe erst vor sechs Wochen überhaupt mit dem Joggen angefangen',
                explain: {
                  en: 'Marek confirms he only started jogging six weeks ago ("vor sechs Wochen" = vor wenigen Wochen) after his cousin signed him up.',
                  ne: 'मारेकले कजिनले नाम लेखाइदिएपछि ६ हप्ताअगाडि मात्र जगिङ सुरु गरेको स्पष्ट बताउँछन्।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Mit den Spenden aus dem diesjährigen Lauf wird das städtische Tierheim unterstützt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Letztes-Jahr-vs.-Dieses-Jahr-Falle',
                  en: 'Last-Year vs. This-Year Trap',
                  ne: 'पोहोर र यो वर्ष साट्ने जाल',
                },
                evidence: 'Dieses Mal fließen die gesamten Spenden in kostenlose Schwimmkurse und Sportkleidung für Kinder aus Familien mit wenig Einkommen.',
                explain: {
                  en: 'The animal shelter received the donations last year ("Das war letztes Jahr so!"). This year all money goes to free swimming classes and sportswear for children.',
                  ne: 'पशु आश्रमलाई त पोहोर सहयोग गरिएको थियो। यो वर्षको सबै रकम कम आय भएका परिवारका बच्चाको पौडी कक्षा र खेलकुद लुगामा जान्छ।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Marek unterstützt einmal in der Woche ältere Menschen ehrenamtlich bei Technikfragen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Frequenz-Synonym',
                  en: 'Frequency Match (Jeden Mittwoch = einmal/Woche)',
                  ne: 'नियमितता मिलान (हरेक बुधबार = हप्ताको एकपटक)',
                },
                evidence: 'Jeden Mittwochnachmittag gehe ich für zwei Stunden in den Seniorentreff in der Sanderau und helfe älteren Leuten beim Umgang mit ihrem Handy oder Tablet.',
                explain: {
                  en: 'Every Wednesday afternoon ("Jeden Mittwochnachmittag") for two hours, Marek helps seniors with phones and tablets at the senior center.',
                  ne: 'हरेक बुधबार दिउँसो दुई घण्टा मारेकले ज्येष्ठ नागरिक केन्द्रमा मोबाइल र ट्याब्लेट सिकाउँछन्।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Die älteren Gäste im Seniorentreff stellen Marek vor allem Fragen zu praktischen Alltagsdingen wie Fahrkarten oder Arztterminen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Detail-Bestätigung',
                  en: 'Exact Detail Confirmation',
                  ne: 'सटीक विवरण पुष्टि',
                },
                evidence: 'Die allermeisten kommen mit ganz praktischen Alltagsfragen: Wie kaufe ich ein Busticket in der App, wie buche ich einen Arzttermin online',
                explain: {
                  en: 'Marek rules out games and confirms most seniors ask about everyday practical tasks like buying bus tickets, booking doctor visits, and sending photos.',
                  ne: 'गेमबारे कोही सोध्दैनन् — धेरैजसोले बस टिकट काट्ने, डाक्टरको समय लिने जस्ता व्यावहारिक दैनिक काम सिक्न चाहन्छन्।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Lakshmi leitet bereits seit einem Jahr einen Gesprächstisch im Würzburger Sprachcafé.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Zeitform-Falle (Zukunft vs. Vergangenheit)',
                  en: 'Future vs. Past Tense Trap',
                  ne: 'काल (भविष्य र भूत) को जाल',
                },
                evidence: 'ab nächstem Monat darf ich dort einmal pro Woche einen Tisch für Englisch, Deutsch und Nepali mitbetreuen',
                explain: {
                  en: 'Lakshmi has not been doing this for a year — she just talked to the organizer last week and will start next month ("ab nächstem Monat").',
                  ne: 'लक्ष्मीले एक वर्षदेखि गरिरहेकी होइनन् — अघिल्लो हप्ता मात्र कुरा गरेर अर्को महिनादेखि ("ab nächstem Monat") सुरु गर्न लागेकी हुन्।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Lakshmi und Marek verabreden sich, am nächsten Donnerstag zusammen ins Sprachcafé zu gehen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Absprache-Prüfung',
                  en: 'Confirmed-Plan Check',
                  ne: 'पक्का योजना जाँच',
                },
                evidence: 'Sollen wir nächsten Donnerstag um achtzehn Uhr einfach zusammen hingehen?',
                explain: {
                  en: 'Lakshmi suggests going together next Thursday at 18:00, and Marek agrees right away ("ist fest eingetragen!").',
                  ne: 'लक्ष्मीले अर्को बिहीबार बेलुका ६ बजे सँगै जाने प्रस्ताव गर्छिन् र मारेकले तुरुन्तै पक्का गर्छन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 4 · Radiodiskussion (2× · Aufgaben 23–30)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Radiodiskussion',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören nun eine Gesprächsrunde im Radio zum Thema „Pflichtjahr für alle jungen Menschen – stärkt es die Gesellschaft oder schränkt es die Freiheit ein?“. Sie hören die Sendung zweimal. Entscheiden Sie für jede Aussage (23 bis 30), wer sie äußert: die Moderatorin (a), Dr. Henrik Vogt (b) oder Selma Karadeniz (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Viele Vereine, Kliniken und soziale Einrichtungen suchen zurzeit dringend freiwillige Unterstützung.',
          options: [
            { key: 'a', text: 'Moderatorin Anja Bergmann' },
            { key: 'b', text: 'Dr. Henrik Vogt' },
            { key: 'c', text: 'Selma Karadeniz' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderatorin (Anja Bergmann)',
                gender: 'female',
                de: 'Herzlich willkommen bei „Gesellschaft im Gespräch“! Ob in Pflegeheimen, Jugendvereinen, Tierheimen oder beim Katastrophenschutz – überall in Deutschland fehlen derzeit freiwillige Helferinnen und Helfer. Deshalb diskutiert die Politik wieder über ein soziales Pflichtjahr nach der Schule. Darüber spreche ich heute mit dem Sozialwissenschaftler Dr. Henrik Vogt und mit Selma Karadeniz, die selbst ein FSJ absolviert hat und heute junge Freiwillige vertritt. Schön, dass Sie hier sind!',
                marks: [
                  ['überall in Deutschland fehlen derzeit freiwillige Helferinnen und Helfer', 'clue'],
                  ['soziales Pflichtjahr nach der Schule', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Henrik Vogt',
                gender: 'male',
                de: 'Guten Tag! Ich beobachte in meiner Forschung seit Jahren, dass Menschen heute oft nur noch unter ihresgleichen bleiben. Ein soziales Jahr bringt Jugendliche ganz selbstverständlich mit älteren Menschen, Kranken oder Geflüchteten in Kontakt – und genau dieses Kennenlernen außerhalb des eigenen Bekanntenkreises stärkt den Respekt und das gegenseitige Verständnis enorm.',
                marks: [
                  ['genau dieses Kennenlernen außerhalb des eigenen Bekanntenkreises stärkt den Respekt und das gegenseitige Verständnis enorm', 'answer'],
                ],
              },
              {
                speaker: 'Selma Karadeniz',
                gender: 'female',
                de: 'Da widerspreche ich gar nicht, Herr Dr. Vogt – mein eigenes FSJ in einer Kita war eine der besten Zeiten meines Lebens! Aber der entscheidende Unterschied ist die Freiwilligkeit. Wenn junge Menschen zu sozialer Arbeit gezwungen werden, fehlt im anstrengenden Alltag mit Kindern oder Pflegebedürftigen oft schlicht die echte Motivation – und darunter leiden am Ende genau die Menschen, denen man eigentlich helfen will.',
                marks: [
                  ['Wenn junge Menschen zu sozialer Arbeit gezwungen werden, fehlt im anstrengenden Alltag mit Kindern oder Pflegebedürftigen oft schlicht die echte Motivation', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Bergmann)',
                gender: 'female',
                de: 'Das spiegelt sich auch in unserer aktuellen Hörerumfrage wider: Etwas mehr als die Hälfte unserer Zuhörerinnen und Zuhörer hat sich klar gegen eine allgemeine Dienstpflicht ausgesprochen, obwohl fast alle das Ehrenamt an sich sehr schätzen.',
                marks: [
                  ['Etwas mehr als die Hälfte unserer Zuhörerinnen und Zuhörer hat sich klar gegen eine allgemeine Dienstpflicht ausgesprochen', 'answer'],
                ],
              },
              {
                speaker: 'Selma Karadeniz',
                gender: 'female',
                de: 'Genau! Wir brauchen keinen Zwang, sondern endlich faire Bedingungen. Viele Jugendliche würden wahnsinnig gern ein freiwilliges Jahr machen, können es sich aber schlicht nicht leisten. Wenn das monatliche Taschengeld endlich zum Leben reichen würde und es bezahlbare Wohnheimplätze für Freiwillige gäbe, wären die Plätze sofort viel gefragter.',
                marks: [
                  ['Wenn das monatliche Taschengeld endlich zum Leben reichen würde und es bezahlbare Wohnheimplätze für Freiwillige gäbe, wären die Plätze sofort viel gefragter.', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Vogt',
                gender: 'male',
                de: 'Beim Thema Bezahlung bin ich völlig auf Ihrer Seite, Frau Karadeniz. Außerdem müssen wir ehrlich bleiben: Ein Pflichtjahr darf niemals als billige Lösung für den Fachkräftemangel im Krankenhaus oder im Altersheim missbraucht werden. Freiwillige können wertvolle Unterstützung leisten, aber sie ersetzen keine gut ausgebildeten Pflegekräfte.',
                marks: [
                  ['Ein Pflichtjahr darf niemals als billige Lösung für den Fachkräftemangel im Krankenhaus oder im Altersheim missbraucht werden. Freiwillige können wertvolle Unterstützung leisten, aber sie ersetzen keine gut ausgebildeten Pflegekräfte.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Bergmann)',
                gender: 'female',
                de: 'Mich wundert in dieser Debatte übrigens immer eines: Warum reden fast alle nur über Achtzehnjährige? Schließlich könnten doch auch gesunde Rentnerinnen und Rentner nach dem Berufsleben ein soziales Jahr nutzen, um ihre enorme Lebenserfahrung an Schulen oder Vereine weiterzugeben.',
                marks: [
                  ['auch gesunde Rentnerinnen und Rentner nach dem Berufsleben ein soziales Jahr nutzen, um ihre enorme Lebenserfahrung an Schulen oder Vereine weiterzugeben', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Henrik Vogt',
                gender: 'male',
                de: 'Ein hervorragender Gedanke! Im Bundesfreiwilligendienst gibt es diese Möglichkeit für Menschen über siebenundzwanzig ja bereits, nur ist sie viel zu wenig bekannt.',
                marks: [
                  ['Im Bundesfreiwilligendienst', 'clue'],
                ],
              },
              {
                speaker: 'Selma Karadeniz',
                gender: 'female',
                de: 'Und genau an der Bekanntheit hakt es schon in der Schule! Bei unseren Schulbesuchen merken wir immer wieder, dass die meisten Jugendlichen gar nicht wissen, wie vielfältig ein freiwilliges Jahr ist – dass man eben nicht nur im Krankenhaus, sondern auch im Sportverein, im Naturschutz oder im Theater arbeiten kann.',
                marks: [
                  ['dass die meisten Jugendlichen gar nicht wissen, wie vielfältig ein freiwilliges Jahr ist', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Bergmann)',
                gender: 'female',
                de: 'Herr Dr. Vogt, was müsste sich langfristig ändern, damit freiwilliges Engagement in unserer Gesellschaft dauerhaft stark bleibt?',
                marks: [
                  ['dauerhaft stark bleibt', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Henrik Vogt',
                gender: 'male',
                de: 'Neben besserer Finanzierung braucht es vor allem echte Anerkennung im Lebenslauf. Wenn Universitäten ein freiwilliges Jahr konsequent mit Bonuspunkten bei der Bewerbung belohnen und Arbeitgeber es wie Berufserfahrung werten, entscheiden sich dauerhaft viel mehr Menschen ganz aus eigener Überzeugung dafür.',
                marks: [
                  ['Wenn Universitäten ein freiwilliges Jahr konsequent mit Bonuspunkten bei der Bewerbung belohnen und Arbeitgeber es wie Berufserfahrung werten', 'answer'],
                ],
              },
              {
                speaker: 'Selma Karadeniz',
                gender: 'female',
                de: 'Das unterschreibe ich sofort! Wertschätzung und faire Rahmenbedingungen überzeugen junge Leute tausendmal mehr als jede Pflicht.',
                marks: [
                  ['Wertschätzung und faire Rahmenbedingungen', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Anja Bergmann)',
                gender: 'female',
                de: 'Vielen herzlichen Dank an Frau Karadeniz und Herrn Dr. Vogt für diese spannende Diskussion! Alle Infos zu FSJ- und Freiwilligenstellen in Ihrer Region finden Sie nach der Sendung auf unserer Webseite.',
                marks: [
                  ['Infos zu FSJ- und Freiwilligenstellen', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Ein soziales Jahr fördert den Zusammenhalt, weil junge Leute Menschen außerhalb ihres gewohnten Umfelds kennenlernen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Vogt' },
                  { key: 'c', label: 'c', text: 'Selma Karadeniz' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Sprecher-Zuordnung',
                  en: 'Speaker Attribution',
                  ne: 'बोल्ने व्यक्ति पहिचान',
                },
                evidence: 'genau dieses Kennenlernen außerhalb des eigenen Bekanntenkreises stärkt den Respekt und das gegenseitige Verständnis enorm',
                explain: {
                  en: 'Dr. Henrik Vogt opens the debate by explaining how meeting people outside one’s own circle ("außerhalb des eigenen Bekanntenkreises") builds respect and mutual understanding.',
                  ne: 'डा. हेनरिक फोग्टले नै आफ्नो चिनजानको घेराबाहिरका मान्छे भेट्दा आपसी सम्मान र समझदारी बढ्छ भनेर सुरुमा तर्क राख्छन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Wer gegen seinen Willen eingesetzt wird, bringt für die Arbeit mit Hilfsbedürftigen oft nicht genug Motivation mit.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Vogt' },
                  { key: 'c', label: 'c', text: 'Selma Karadeniz' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenargument-Zuordnung',
                  en: 'Counter-Argument Attribution',
                  ne: 'प्रतिवाद पहिचान',
                },
                evidence: 'Wenn junge Menschen zu sozialer Arbeit gezwungen werden, fehlt im anstrengenden Alltag mit Kindern oder Pflegebedürftigen oft schlicht die echte Motivation',
                explain: {
                  en: 'Selma Karadeniz argues that forcing young people removes genuine motivation in tough caregiving work, hurting the very people who need help.',
                  ne: 'सेल्मा काराडेनिजले जबर्जस्ती खटाउँदा बच्चा वा बिरामीको हेरचाहमा चाहिने वास्तविक उत्साह नहुने तर्क गर्छिन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'In einer Befragung des Radiosenders spricht sich knapp die Mehrheit gegen ein verpflichtendes Jahr aus.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Vogt' },
                  { key: 'c', label: 'c', text: 'Selma Karadeniz' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Fakt-Falle',
                  en: 'Host-Poll Attribution',
                  ne: 'सञ्चालकको सर्वेक्षण भनाइ',
                },
                evidence: 'Etwas mehr als die Hälfte unserer Zuhörerinnen und Zuhörer hat sich klar gegen eine allgemeine Dienstpflicht ausgesprochen',
                explain: {
                  en: 'Moderatorin Anja Bergmann reports the radio listener poll showing slightly over half ("Etwas mehr als die Hälfte") reject a mandatory service year.',
                  ne: 'आधाभन्दा केही बढी श्रोता अनिवार्य सेवाको विपक्षमा रहेको सर्वेक्षण नतिजा सञ्चालक अन्या बर्गमानले सुनाउँछिन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Mit höherem Taschengeld und günstigeren Zimmern würden sich auch ohne Pflicht mehr junge Leute für ein freiwilliges Jahr entscheiden.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Vogt' },
                  { key: 'c', label: 'c', text: 'Selma Karadeniz' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Lösungsvorschlag-Zuordnung',
                  en: 'Solution-Proposal Attribution',
                  ne: 'समाधान प्रस्ताव पहिचान',
                },
                evidence: 'Wenn das monatliche Taschengeld endlich zum Leben reichen würde und es bezahlbare Wohnheimplätze für Freiwillige gäbe, wären die Plätze sofort viel gefragter.',
                explain: {
                  en: 'Selma Karadeniz stresses fair conditions — living-level pocket money and affordable housing — instead of compulsion. Dr. Vogt only briefly agrees afterward.',
                  ne: 'सेल्मा काराडेनिजले पुग्ने पकेट खर्च र सस्तो बस्ने ठाउँ भए कर नलगाई पनि युवाहरू आकर्षित हुन्छन् भन्छिन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Ein soziales Pflichtjahr löst den Personalmangel in Kliniken nicht, weil Freiwillige keine Fachkräfte ersetzen können.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Vogt' },
                  { key: 'c', label: 'c', text: 'Selma Karadeniz' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Differenzierungs-Falle',
                  en: 'Nuanced-Caveat Trap',
                  ne: 'सन्तुलित चेतावनी पहिचान',
                },
                evidence: 'Ein Pflichtjahr darf niemals als billige Lösung für den Fachkräftemangel im Krankenhaus oder im Altersheim missbraucht werden. Freiwillige können wertvolle Unterstützung leisten, aber sie ersetzen keine gut ausgebildeten Pflegekräfte.',
                explain: {
                  en: 'Even though Dr. Vogt highlights the social benefits, it is he who warns that volunteers cannot replace trained nurses or solve hospital staffing shortages.',
                  ne: 'सामाजिक फाइदा औँल्याए पनि स्वयंसेवकले दक्ष नर्सको ठाउँ लिन सक्दैनन् र कर्मचारी अभावको सस्तो समाधान बन्नुहुँदैन भन्ने चेतावनी डा. फोग्टले नै दिन्छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Auch Menschen im Ruhestand könnten in einem sozialen Jahr ihre Erfahrungen an jüngere Generationen weitergeben.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Vogt' },
                  { key: 'c', label: 'c', text: 'Selma Karadeniz' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Impuls-Falle',
                  en: 'Host-Idea Attribution',
                  ne: 'सञ्चालकको नयाँ विचार पहिचान',
                },
                evidence: 'auch gesunde Rentnerinnen und Rentner nach dem Berufsleben ein soziales Jahr nutzen, um ihre enorme Lebenserfahrung an Schulen oder Vereine weiterzugeben',
                explain: {
                  en: 'Watch out for the host’s own point! Anja Bergmann brings up healthy retirees ("Rentnerinnen und Rentner") sharing life experience; Dr. Vogt only praises her idea afterward.',
                  ne: 'सञ्चालकको आफ्नै तर्कमा ध्यान दिनुहोस्! अवकाशप्राप्त मान्छेले पनि अनुभव बाँड्न सक्छन् भन्ने विचार अन्या बर्गमानले उठाएकी हुन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Viele Schülerinnen und Schüler kennen die große Vielfalt möglicher FSJ-Einsatzbereiche kaum.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Vogt' },
                  { key: 'c', label: 'c', text: 'Selma Karadeniz' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Erfahrungsbericht-Zuordnung',
                  en: 'Field-Experience Match',
                  ne: 'प्रत्यक्ष अनुभव पहिचान',
                },
                evidence: 'dass die meisten Jugendlichen gar nicht wissen, wie vielfältig ein freiwilliges Jahr ist',
                explain: {
                  en: 'Selma Karadeniz explains from her school visits that most teens don’t realize FSJ placements also exist in sports clubs, nature conservation, and theater.',
                  ne: 'स्कुल भ्रमणको अनुभव सुनाउँदै सेल्मा धेरै युवाहरूलाई खेलकुद, प्रकृति वा रङ्गमञ्चमा पनि FSJ गर्न मिल्छ भन्ने थाहा नै हुँदैन भन्छिन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Freiwilliges Engagement wird langfristig attraktiver, wenn Hochschulen und Firmen es bei Bewerbungen deutlich anerkennen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Anja Bergmann' },
                  { key: 'b', label: 'b', text: 'Dr. Henrik Vogt' },
                  { key: 'c', label: 'c', text: 'Selma Karadeniz' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Schlussargument-Zuordnung',
                  en: 'Closing-Argument Match',
                  ne: 'अन्तिम तर्क पहिचान',
                },
                evidence: 'Wenn Universitäten ein freiwilliges Jahr konsequent mit Bonuspunkten bei der Bewerbung belohnen und Arbeitgeber es wie Berufserfahrung werten',
                explain: {
                  en: 'Dr. Henrik Vogt recommends university application bonus points and employer recognition as real work experience to sustain voluntary engagement long term.',
                  ne: 'कलेज भर्नामा बोनस अंक र कम्पनीले कार्यअनुभवका रूपमा मान्यता दिए दीर्घकालमा स्वयंसेवा आकर्षक हुन्छ भन्ने तर्क डा. फोग्टको हो।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 2 · LESEN (65 Minuten · 30 Aufgaben)
  // ===========================================================================
  lesen: {
    minutes: 65,
    parts: [
      // -----------------------------------------------------------------------
      // LESEN TEIL 1 · Blog / Tagebuch (ca. 10 Min. · Aufgaben 1–6 · R/F)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Blog / Tagebuch',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie den folgenden Blogbeitrag über ein Ehrenamt im Tierheim. Entscheiden Sie anschließend, ob die Aussagen 1 bis 6 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Paula engagiert sich seit einem halben Jahr regelmäßig im Tierheim Waldau.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'mein-ehrenamt-tagebuch.de/paula-im-tierheim',
            subhead: 'Von Paula Lindner · 14. März · Kategorie: Tierschutz & Engagement',
            paragraphs: [
              {
                de: 'Hallo ihr Lieben! Heute bin ich genau ein halbes Jahr lang jeden Samstag als Freiwillige im Tierheim Waldau am Stadtrand von Kassel dabei. Viele meiner Freundinnen dachten am Anfang, ich hätte mich dort angemeldet, weil ich mir bald einen eigenen Hund für meine Wohnung aussuchen möchte. In Wahrheit erlaubt mein Mietvertrag gar keine Haustiere – ich habe nach dem Umzug vom Bauernhof meiner Eltern schlicht den täglichen Umgang mit Tieren vermisst.',
                marks: [
                  ['ein halbes Jahr lang jeden Samstag als Freiwillige im Tierheim Waldau', 'clue'],
                  ['weil ich mir bald einen eigenen Hund für meine Wohnung aussuchen möchte', 'trap'],
                  ['In Wahrheit erlaubt mein Mietvertrag gar keine Haustiere', 'answer'],
                ],
              },
              {
                de: 'Wer glaubt, man bekommt gleich am ersten Morgen eine Leine in die Hand gedrückt und spaziert los, irrt sich gewaltig. Bevor ich überhaupt ein Gehege betreten durfte, musste ich an einer dreistündigen Sicherheits- und Verhaltensschulung mit einem erfahrenen Tierpfleger teilnehmen. Damals fand ich die Theorie fast etwas streng, aber schon in meiner zweiten Woche war ich dankbar dafür, als ein ängstlicher Schäferhund vor einem lauten Fahrrad erschrak.',
                marks: [
                  ['gleich am ersten Morgen eine Leine in die Hand gedrückt und spaziert los, irrt sich gewaltig', 'trap'],
                  ['musste ich an einer dreistündigen Sicherheits- und Verhaltensschulung mit einem erfahrenen Tierpfleger teilnehmen', 'answer'],
                ],
              },
              {
                de: 'Auch der Ablauf meiner Samstagsschicht sah ganz anders aus, als ich es mir vorgestellt hatte. Um halb neun beginne ich nämlich nicht mit einem Waldspaziergang, sondern erst einmal mit kräftiger Handarbeit: Zwei Stunden lang schrubbe ich Futternäpfe, fege die Zwinger sauber und sortiere gespendete Wolldecken. Erst gegen elf Uhr hole ich Bruno, einen achtjährigen Mischlingshund, für unsere große Runde im Wald ab.',
                marks: [
                  ['Zwei Stunden lang schrubbe ich Futternäpfe, fege die Zwinger sauber und sortiere gespendete Wolldecken.', 'answer'],
                  ['Erst gegen elf Uhr hole ich Bruno', 'clue'],
                ],
              },
              {
                de: 'Ein wirklich bewegender Moment kam im Januar, als Bruno nach fast zwei Jahren im Tierheim endlich eine liebevolle Familie mit großem Garten fand. Ich gebe ehrlich zu, dass mir beim Abschied ein paar Tränen über die Wangen liefen, weil mir der alte Kerl so ans Herz gewachsen war. Gleichzeitig war ich aber riesig erleichtert, dass er den kalten Winter nicht noch einmal im Zwinger verbringen musste.',
                marks: [
                  ['dass mir beim Abschied ein paar Tränen über die Wangen liefen', 'answer'],
                  ['Gleichzeitig war ich aber riesig erleichtert, dass er den kalten Winter nicht noch einmal im Zwinger verbringen musste.', 'answer'],
                ],
              },
              {
                de: 'Was mich am meisten überrascht hat, waren gar nicht die Tiere, sondern die bunte Mischung der Menschen im Helferteam. Neben mir arbeiten siebzehnjährige Auszubildende, berufstätige Eltern und mehrere Ingenieure im Ruhestand Schulter an Schulter. Nach jeder Schicht sitzen wir in der winzigen Teeküche bei heißer Suppe zusammen – über das Tierheim habe ich inzwischen zwei richtig enge Freundschaften geschlossen.',
                marks: [
                  ['Neben mir arbeiten siebzehnjährige Auszubildende, berufstätige Eltern und mehrere Ingenieure im Ruhestand Schulter an Schulter.', 'answer'],
                ],
              },
              {
                de: 'Falls ihr selbst überlegt, ein Tierheim zu unterstützen, lasst euch bitte nicht von Zeitmangel abschrecken. Niemand erwartet, dass ihr jede Woche zehn Stunden opfert! Schon wer einmal im Monat ein Tier zur Tierarztpraxis fährt oder im Sommer zwei Stunden am Kuchenstand beim Sommerfest mithilft, entlastet das Team spürbar. Wichtig ist nur, ehrlich zu sagen, wie viel Zeit man wirklich verlässlich einbringen kann.',
                marks: [
                  ['Niemand erwartet, dass ihr jede Woche zehn Stunden opfert!', 'clue'],
                  ['Schon wer einmal im Monat ein Tier zur Tierarztpraxis fährt oder im Sommer zwei Stunden am Kuchenstand beim Sommerfest mithilft, entlastet das Team spürbar.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Paula hilft im Tierheim mit, weil sie dort bald einen eigenen Hund für ihre Wohnung aussuchen will.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Vermutung-vs.-Wahrheit-Falle',
              en: 'Friends’-Guess vs. Truth Trap',
              ne: 'अनुमान र सत्यको जाल',
            },
            evidence: 'In Wahrheit erlaubt mein Mietvertrag gar keine Haustiere',
            explain: {
              en: 'Only her friends guessed she wanted to adopt a dog. In reality her rental contract forbids pets — she simply missed animals after moving away from her parents’ farm.',
              ne: 'आफ्नै कुकुर छान्न गएको त साथीहरूको अनुमान मात्र थियो। खासमा उनको कोठाको सम्झौतामा घरपालुवा जनावर राख्नै पाइँदैन।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Paula durfte gleich an ihrem ersten Samstag ohne vorherige Schulung mit einem Hund spazieren gehen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Irrtums-Falle',
              en: 'First-Day-Myth Trap',
              ne: 'पहिलो दिनको भ्रम जाल',
            },
            evidence: 'Bevor ich überhaupt ein Gehege betreten durfte, musste ich an einer dreistündigen Sicherheits- und Verhaltensschulung mit einem erfahrenen Tierpfleger teilnehmen.',
            explain: {
              en: 'Before even entering an enclosure, Paula had to complete a three-hour safety and behavior training with an experienced animal keeper.',
              ne: 'खोरभित्र पस्नुभन्दा अगाडि नै उनले अनुभवी केयरटेकरसँग तीन घण्टाको सुरक्षा तथा व्यवहार तालिम लिनुपरेको थियो।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Vor dem Spaziergang mit dem Hund erledigt Paula zunächst Putz- und Aufräumarbeiten im Tierheim.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Reihenfolge-Bestätigung',
              en: 'Sequence Confirmation',
              ne: 'कामको क्रम पुष्टि',
            },
            evidence: 'Zwei Stunden lang schrubbe ich Futternäpfe, fege die Zwinger sauber und sortiere gespendete Wolldecken.',
            explain: {
              en: 'From 8:30 she spends two hours scrubbing bowls, sweeping kennels, and sorting blankets — only around 11:00 does she take Bruno into the woods.',
              ne: 'साढे आठ बजेदेखि दुई घण्टा भाँडा माझ्ने, खोर बढार्ने र कम्बल मिलाउने काम गरेपछि ११ बजे मात्र उनी ब्रुनोलाई घुमाउन लैजान्छिन्।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Beim Abschied von Bruno empfand Paula gleichzeitig Traurigkeit und Erleichterung.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Gemischte-Gefühle-Match',
              en: 'Mixed-Feelings Match',
              ne: 'मिश्रित भावना मिलान',
            },
            evidence: 'Gleichzeitig war ich aber riesig erleichtert, dass er den kalten Winter nicht noch einmal im Zwinger verbringen musste.',
            explain: {
              en: 'She shed a few tears saying goodbye ("ein paar Tränen"), yet at the same time felt hugely relieved ("riesig erleichtert") he got a warm family home.',
              ne: 'बिदाइमा उनका आँखामा आँसु आए पनि जाडो याम खोरमा बिताउनु नपर्ने भएर सँगसँगै ठूलो राहत महसुस गरिन्।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Im Helferteam des Tierheims engagieren sich fast ausschließlich junge Studierende.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Exklusivitäts-Falle',
              en: 'Age-Group Exclusivity Trap',
              ne: '"लगभग मात्र" शब्दको जाल',
            },
            evidence: 'Neben mir arbeiten siebzehnjährige Auszubildende, berufstätige Eltern und mehrere Ingenieure im Ruhestand Schulter an Schulter.',
            explain: {
              en: 'The volunteer group is a broad mix of ages — 17-year-old trainees, working parents, and retired engineers all work side by side.',
              ne: 'स्वयंसेवक समूहमा कलेज विद्यार्थी मात्र होइनन् — १७ वर्षे प्रशिक्षार्थी, जागिरे आमाबुबा र अवकाशप्राप्त इन्जिनियर सबै मिलेर काम गर्छन्।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Laut Paula kann man das Tierheim auch dann sinnvoll unterstützen, wenn man nur selten freie Zeit hat.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Ratschlag-Paraphrase',
              en: 'Advice Paraphrase Match',
              ne: 'सुझावको अर्थ मिलान',
            },
            evidence: 'Schon wer einmal im Monat ein Tier zur Tierarztpraxis fährt oder im Sommer zwei Stunden am Kuchenstand beim Sommerfest mithilft, entlastet das Team spürbar.',
            explain: {
              en: 'Paula reassures readers that nobody expects ten hours a week — even driving an animal to the vet once a month or helping two hours at a summer stall makes a clear difference.',
              ne: 'हप्तामा १० घण्टा दिनु पर्दैन — महिनामा एकपटक भेटेरिनरी लैजाने वा मेलामा दुई घण्टा सघाउँदा पनि ठूलो सहयोग पुग्छ भनेर पाउलाले लेखेकी छन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Zwei Pressetexte (ca. 20 Min. · Aufgaben 7–12 · MC3)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Zwei Pressetexte',
        suggestedMin: 20,
        directionsDe:
          'Lesen Sie die beiden kurzen Zeitungsartikel aus der Presse. Lösen Sie zu Text 1 die Aufgaben 7 bis 9 und zu Text 2 die Aufgaben 10 bis 12. Kreuzen Sie jeweils die zutreffende Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wo befindet sich das Sprachtandem-Café „Weltküche“ in Nürnberg?',
          options: [
            { key: 'a', text: 'In der Mensa der Technischen Hochschule.' },
            { key: 'b', text: 'In einem ehemaligen Buchladen im Stadtteil Gostenhof.' },
            { key: 'c', text: 'Im Erdgeschoss des Nürnberger Rathauses.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Reden bei Tee und Kuchen – Wie ein Sprachcafé Nachbarn verbindet',
            subhead: 'Fränkische Stadtzeitung · Gesellschaft & Zusammenleben',
            paragraphs: [
              {
                de: 'Drei Abende pro Woche füllt sich ein ehemaliger Buchladen im Nürnberger Stadtteil Gostenhof mit lebhaftem Stimmengewirr. Wo früher Romane in Regalen standen, lädt heute das ehrenamtlich geführte Sprachtandem-Café „Weltküche“ Einheimische und Zugewanderte dazu ein, bei kostenlosem Minztee und selbst gebackenem Kuchen ganz entspannt Fremdsprachen miteinander zu üben.',
                marks: [
                  ['ehemaliger Buchladen im Nürnberger Stadtteil Gostenhof', 'clue'],
                  ['das ehrenamtlich geführte Sprachtandem-Café „Weltküche“ Einheimische und Zugewanderte dazu ein, bei kostenlosem Minztee und selbst gebackenem Kuchen ganz entspannt Fremdsprachen miteinander zu üben.', 'answer'],
                ],
              },
              {
                de: 'Ins Leben gerufen wurde das Projekt vor vier Jahren von der pensionierten Lehrerin Hildegard Braun. Sie hatte bemerkt, dass viele neue Nachbarinnen zwar fleißig Deutschkurse besuchten, im Alltag jedoch kaum Gelegenheit fanden, ungezwungen mit Muttersprachlern ins Gespräch zu kommen.',
                marks: [
                  ['vor vier Jahren von der pensionierten Lehrerin Hildegard Braun', 'clue'],
                ],
              },
              {
                de: 'Bewusst unterscheidet sich die „Weltküche“ deutlich von einer klassischen Sprachschule: Auf den Tischen liegen weder Lehrbücher noch Grammatiktests, und niemand wird von einer Lehrkraft bei jedem kleinen Fehler unterbrochen. Stattdessen zieht jede Gruppe zu Beginn eine bunte Themenkarte – etwa über Lieblingsrezepte, Bahnreisen oder Kindheitserinnerungen – und wechselt nach einer halben Stunde die Sprache, sodass auch Deutsche hier Spanisch, Ukrainisch, Arabisch oder Nepali trainieren können.',
                marks: [
                  ['Auf den Tischen liegen weder Lehrbücher noch Grammatiktests, und niemand wird von einer Lehrkraft bei jedem kleinen Fehler unterbrochen.', 'answer'],
                  ['wechselt nach einer halben Stunde die Sprache', 'clue'],
                ],
              },
              {
                de: 'Im vergangenen Herbst stand der beliebte Treffpunkt allerdings kurz vor dem Aus, weil die Gewerbemiete in Gostenhof drastisch erhöht wurde. Eintrittsgelder wollte das Team auf keinen Fall einführen, um niemanden auszuschließen. In letzter Minute sprang schließlich eine lokale Kulturstiftung ein und sagte zu, die kompletten Mietkosten für die nächsten drei Jahre zu übernehmen.',
                marks: [
                  ['Eintrittsgelder wollte das Team auf keinen Fall einführen', 'trap'],
                  ['sprang schließlich eine lokale Kulturstiftung ein und sagte zu, die kompletten Mietkosten für die nächsten drei Jahre zu übernehmen.', 'answer'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Klick für Klick – Jugendliche helfen Senioren im digitalen Alltag',
            subhead: 'Norddeutscher Sozialreport · Generationen',
            paragraphs: [
              {
                de: 'Ob Banküberweisung, Arzttermin oder Bahnticket: Immer mehr alltägliche Dienste wandern ins Internet. Für viele ältere Menschen wird genau das zur echten Hürde. In Oldenburg begegnen Schülerinnen, Schüler und Studierende diesem Problem seit zwei Jahren mit dem kostenlosen „Klick-Café“, das zweimal wöchentlich im Bürgerhaus seine Türen öffnet.',
                marks: [
                  ['kostenlosen „Klick-Café“', 'clue'],
                ],
              },
              {
                de: 'Projektleiter Tariq Mansour erklärt, was den älteren Gästen beim ersten Besuch am meisten zu schaffen macht: „Es liegt fast nie an fehlendem Verständnis oder an zu kleinen Bildschirmen. Die größte Sorge der meisten Seniorinnen und Senioren ist die Angst, durch einen falschen Tastendruck versehentlich etwas kaputtzumachen oder auf betrügerische Nachrichten hereinzufallen.“',
                marks: [
                  ['fast nie an fehlendem Verständnis oder an zu kleinen Bildschirmen.', 'trap'],
                  ['Die größte Sorge der meisten Seniorinnen und Senioren ist die Angst, durch einen falschen Tastendruck versehentlich etwas kaputtzumachen oder auf betrügerische Nachrichten hereinzufallen.', 'answer'],
                ],
              },
              {
                de: 'Um genau diese Unsicherheit abzubauen, gilt für alle jungen Helferinnen und Helfer im „Klick-Café“ eine strikte goldene Regel: Niemand darf dem Gast das Smartphone aus der Hand nehmen, um ein Problem schnell selbst wegzuklicken. Stattdessen erklären die Jugendlichen jeden Schritt in Ruhe, während die ältere Person selbst jeden Knopf drückt und sich wichtige Schritte in einem kleinen Notizheft aufschreibt.',
                marks: [
                  ['Niemand darf dem Gast das Smartphone aus der Hand nehmen, um ein Problem schnell selbst wegzuklicken. Stattdessen erklären die Jugendlichen jeden Schritt in Ruhe, während die ältere Person selbst jeden Knopf drückt', 'answer'],
                ],
              },
              {
                de: 'Inzwischen ist in Oldenburg sogar ein überraschender Gegentrend entstanden, mit dem anfangs niemand gerechnet hatte: Mehrere Rentnerinnen und Rentner, die früher selbst als Buchhalterin, Schreinermeister oder Lehrer gearbeitet haben, revanchieren sich nun kostenlos bei den jungen Helfern – sie lesen deren Bewerbungen Korrektur oder geben vor Klassenarbeiten geduldig Nachhilfe in Mathematik.',
                marks: [
                  ['ein überraschender Gegentrend entstanden', 'clue'],
                  ['lesen deren Bewerbungen Korrektur oder geben vor Klassenarbeiten geduldig Nachhilfe in Mathematik.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: 'Worum geht es in Text 1 vor allem?',
            options: [
              { key: 'a', label: 'a', text: 'Um ein ehrenamtliches Café, in dem Einheimische und Zugewanderte gemeinsam Sprachen üben.' },
              { key: 'b', label: 'b', text: 'Um die Schließung kleiner Buchhandlungen in deutschen Innenstädten.' },
              { key: 'c', label: 'c', text: 'Um neue staatliche Sprachprüfungen für neu zugewanderte Nachbarn.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Globalverstehen-Thema',
              en: 'Main-Idea Check',
              ne: 'मुख्य विषय पहिचान',
            },
            evidence: 'das ehrenamtlich geführte Sprachtandem-Café „Weltküche“ Einheimische und Zugewanderte dazu ein, bei kostenlosem Minztee und selbst gebackenem Kuchen ganz entspannt Fremdsprachen miteinander zu üben.',
            explain: {
              en: 'Text 1 centers on „Weltküche“, a volunteer-run tandem café where locals and newcomers practice languages together over tea and cake.',
              ne: 'पाठ १ को मुख्य विषय स्थानीय र नयाँ छिमेकीले चिया-केक खाँदै सँगै भाषा अभ्यास गर्ने स्वयंसेवी क्याफे "Weltküche" हो।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Wodurch unterscheidet sich die „Weltküche“ von einer klassischen Sprachschule?',
            options: [
              { key: 'a', label: 'a', text: 'Die Teilnehmenden müssen vor jedem Treffen einen kurzen Grammatiktest machen.' },
              { key: 'b', label: 'b', text: 'An allen Tischen darf den ganzen Abend ausschließlich Deutsch gesprochen werden.' },
              { key: 'c', label: 'c', text: 'Man arbeitet ohne Lehrbücher und ohne ständige Fehlerkorrektur durch Lehrkräfte.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weder-Noch-Kontrast',
              en: 'Neither-Nor Contrast Trap',
              ne: 'तुलना र निषेधको जाल',
            },
            evidence: 'Auf den Tischen liegen weder Lehrbücher noch Grammatiktests, und niemand wird von einer Lehrkraft bei jedem kleinen Fehler unterbrochen.',
            explain: {
              en: 'There are neither textbooks nor grammar tests, no teacher interrupts for small mistakes, and groups switch languages after half an hour so German is not the only language spoken.',
              ne: 'त्यहाँ न पाठ्यपुस्तक छ न व्याकरण परीक्षा, अनि सानो गल्तीमा कसैले रोक्दैन — आधा घण्टापछि भाषा पनि फेरिन्छ।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Wie wurde das Weiterbestehen des Sprachcafés trotz höherer Miete gesichert?',
            options: [
              { key: 'a', label: 'a', text: 'Die Gäste bezahlen seit Herbst ein kleines Eintrittsgeld am Eingang.' },
              { key: 'b', label: 'b', text: 'Eine lokale Kulturstiftung übernimmt für drei Jahre die Miete.' },
              { key: 'c', label: 'c', text: 'Das Café ist in einen günstigeren Raum außerhalb der Stadt umgezogen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Abgelehnte-Lösung-Falle',
              en: 'Rejected-Option Trap',
              ne: 'अस्वीकार गरिएको विकल्पको जाल',
            },
            evidence: 'sprang schließlich eine lokale Kulturstiftung ein und sagte zu, die kompletten Mietkosten für die nächsten drei Jahre zu übernehmen.',
            explain: {
              en: 'The team refused to charge admission fees ("auf keinen Fall einführen"). Instead, a local cultural foundation stepped in to cover the rent for three years.',
              ne: 'प्रवेश शुल्क लगाउन टिमले पूरै अस्वीकार गर्‍यो; अन्त्यमा स्थानीय सांस्कृतिक संस्थाले तीन वर्षको पूरै भाडा तिर्ने जिम्मा लियो।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Was bereitet vielen älteren Besuchern im „Klick-Café“ am Anfang die größten Sorgen?',
            options: [
              { key: 'a', label: 'a', text: 'Dass die Bildschirme ihrer eigenen Handys viel zu klein sind.' },
              { key: 'b', label: 'b', text: 'Dass sie aus Versehen etwas kaputtmachen oder auf Betrug hereinfallen könnten.' },
              { key: 'c', label: 'c', text: 'Dass sie für jede Beratungsstunde im Bürgerhaus bezahlen müssen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Fast-Nie-vs.-Größte-Sorge-Falle',
              en: 'Ruled-Out Cause vs. Real Worry Trap',
              ne: 'खास डर पहिचान जाल',
            },
            evidence: 'Die größte Sorge der meisten Seniorinnen und Senioren ist die Angst, durch einen falschen Tastendruck versehentlich etwas kaputtzumachen oder auf betrügerische Nachrichten hereinzufallen.',
            explain: {
              en: 'Screen size and comprehension are ruled out ("fast nie"); the real fear is accidentally breaking something or falling for scam messages. The café is completely free.',
              ne: 'सानो स्क्रिन मुख्य कारण होइन ("fast nie"); खास डर त गलत बटन थिचेर बिग्रिने वा ठगी म्यासेजमा फस्ने हो।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Welche strikte Regel müssen die jungen Helferinnen und Helfer im „Klick-Café“ beachten?',
            options: [
              { key: 'a', label: 'a', text: 'Sie sollen das Gerät nicht selbst bedienen, sondern die Senioren jeden Schritt drücken lassen.' },
              { key: 'b', label: 'b', text: 'Sie sollen technische Probleme möglichst schnell selbst auf dem Handy lösen.' },
              { key: 'c', label: 'c', text: 'Sie dürfen den älteren Gästen keine schriftlichen Notizen erlauben.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Regel-Umkehr-Falle',
              en: 'Flipped-Rule Trap',
              ne: 'नियम उल्ट्याउने जाल',
            },
            evidence: 'Niemand darf dem Gast das Smartphone aus der Hand nehmen, um ein Problem schnell selbst wegzuklicken. Stattdessen erklären die Jugendlichen jeden Schritt in Ruhe, während die ältere Person selbst jeden Knopf drückt',
            explain: {
              en: 'The golden rule forbids taking the phone away to fix things quickly; seniors press every button themselves and jot notes in a notebook.',
              ne: 'सुनौलो नियमअनुसार कसैले फोन खोसेर आफैँ थिच्न पाउँदैन — हरेक कदम बिस्तारै बुझाएर ज्येष्ठ नागरिकलाई नै बटन थिच्न दिइन्छ।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Welcher unerwartete Nebeneffekt hat sich durch das Projekt in Oldenburg ergeben?',
            options: [
              { key: 'a', label: 'a', text: 'Viele Jugendliche haben danach eine bezahlte Stelle bei einer Bank gefunden.' },
              { key: 'b', label: 'b', text: 'Die Stadt hat das Bürgerhaus inzwischen in eine Informatikschule umgewandelt.' },
              { key: 'c', label: 'c', text: 'Mehrere Rentnerinnen und Rentner unterstützen die Jugendlichen nun bei Bewerbungen oder in Mathe.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Gegenseitigkeits-Detail',
              en: 'Unexpected-Outcome Match',
              ne: 'अप्रत्याशित सकारात्मक परिणाम',
            },
            evidence: 'lesen deren Bewerbungen Korrektur oder geben vor Klassenarbeiten geduldig Nachhilfe in Mathematik.',
            explain: {
              en: 'In an unexpected twist, retired accountants, craftspeople, and teachers now return the favor by proofreading the teens’ job applications and tutoring them in math.',
              ne: 'अप्रत्याशित रूपमा अवकाशप्राप्त अनुभवीहरूले पनि युवाहरूका आवेदन जाँचिदिने र गणितमा ट्युसन सिकाइदिने गरेर सघाउन थालेका छन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Anzeigen zuordnen (ca. 10 Min. · Aufgaben 13–19 · 1× '0')
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Anzeigen zuordnen',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie zuerst die Situationen 13 bis 19 und danach die zehn Anzeigen (a bis j). Finden Sie für jede Person die passende Anzeige. Wenn es für eine Situation keine geeignete Anzeige gibt, wählen Sie „0“. Jede Anzeige darf nur einmal verwendet werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Ihr 17-jähriger Cousin sucht für die Sommerferien eine zweiwöchige Naturschutz-Aktion im Wald.',
          answer: 'd',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Ehrenamt, Projekte & soziales Engagement',
            cards: [
              {
                key: 'a',
                title: 'Tierheim Sonnental – Katzenpflege & Gehegehilfe',
                de: 'Tierliebe Freiwillige gesucht! Wir brauchen verlässliche Unterstützung beim Füttern und Reinigen unserer Katzenhäuser. Achtung: Einsatzzeiten ausschließlich montags bis freitags von 8:00 bis 12:00 Uhr, Mindestalter 18 Jahre. Am Wochenende leider keine Einsätze für Ehrenamtliche.',
                marks: [
                  ['Einsatzzeiten ausschließlich montags bis freitags von 8:00 bis 12:00 Uhr, Mindestalter 18 Jahre.', 'trap'],
                  ['Am Wochenende leider keine Einsätze', 'trap'],
                ],
              },
              {
                key: 'b',
                title: 'Senioren-Digitaltreff „Klarer Blick“ – Helfer gesucht',
                de: 'Jeden Samstagvormittag von 10:00 bis 12:00 Uhr erklären Freiwillige älteren Nachbarn geduldig Smartphone-Apps, Messengerdienste und Bahnfahrpläne. Sie brauchen kein Informatikstudium – Freude am Erklären genügt! Ein kostenloser Einführungskurs ist inklusive.',
                marks: [
                  ['Samstagvormittag von 10:00 bis 12:00 Uhr', 'answer'],
                  ['erklären Freiwillige älteren Nachbarn geduldig Smartphone-Apps', 'answer'],
                  ['Sie brauchen kein Informatikstudium', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Laufclub „Herzschritt“ – Streckenhelfer für den Benefizlauf',
                de: 'Für unseren großen Spendenlauf am Sonntag, 18. Mai, suchen wir freundliche Helferinnen und Helfer an der Strecke! Ihre Aufgabe: Wasserbecher und Bananen bei Kilometer fünf reichen und die Läufer anfeuern – selbst laufen muss man nicht. Dankeschön: Funktionsshirt & Essensgutschein.',
                marks: [
                  ['Helferinnen und Helfer an der Strecke', 'answer'],
                  ['selbst laufen muss man nicht.', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Waldjugend Bayern – Zwei Wochen Sommercamp Naturschutz',
                de: 'Draußen anpacken statt rumsitzen! Jugendliche zwischen 16 und 20 Jahren pflegen im Juli zwei Wochen lang Wanderwege, pflanzen junge Bäume und bauen Nistkästen im Naturpark. Unterkunft und Vollverpflegung sind komplett kostenlos.',
                marks: [
                  ['Jugendliche zwischen 16 und 20 Jahren pflegen im Juli zwei Wochen lang Wanderwege', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'FSJ-Infomesse im Rathaus-Foyer',
                de: 'Bald mit der Schule fertig und neugierig auf ein Freiwilliges Soziales Jahr? Am Donnerstag von 15:00 bis 19:00 Uhr stellen 25 soziale Träger Einsatzstellen in Kliniken, Schulen, Sport und Kultur vor. Kostenlose persönliche Beratung zu Bewerbung und Taschengeld – einfach ohne Anmeldung vorbeikommen!',
                marks: [
                  ['25 soziale Träger Einsatzstellen in Kliniken, Schulen, Sport und Kultur vor.', 'answer'],
                  ['einfach ohne Anmeldung vorbeikommen!', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Sprachtandem-Café „Brückenschlag“ – Tischgastgeber gesucht',
                de: 'Dienstags und freitags ab 18:30 Uhr treffen sich im Bürgerhaus Menschen aus über zwanzig Ländern zum Plaudern. Wir suchen offene Freiwillige mit Deutschkenntnissen ab Niveau B1, die neue Gäste herzlich begrüßen und lockere Gesprächsrunden bei Tee moderieren.',
                marks: [
                  ['Dienstags und freitags ab 18:30 Uhr', 'answer'],
                  ['Freiwillige mit Deutschkenntnissen ab Niveau B1, die neue Gäste herzlich begrüßen und lockere Gesprächsrunden bei Tee moderieren.', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Hundeservice „Stadtfell“ – Wochenendbetreuung (gewerblich)',
                de: 'Sie verreisen übers Wochenende und suchen einen zuverlässigen Platz für Ihren Hund? Unsere geprüfte Hundepension betreut Hunde jeder Größe von Freitag bis Sonntag für 25 € pro Tag. Achtung: gewerblicher Anbieter, keine Stellen für Ehrenamtliche.',
                marks: [
                  ['gewerblicher Anbieter, keine Stellen für Ehrenamtliche.', 'trap'],
                ],
              },
              {
                key: 'h',
                title: 'Reparaturcafé „Flickwerk“ – Bastler & Tüftler willkommen',
                de: 'Wegwerfen war gestern! Einmal im Monat samstags reparieren unsere Ehrenamtlichen gemeinsam mit Besuchern kaputte Fahrräder, Toaster, Lampen und Nähmaschinen. Werkzeug, Ersatzkabel und Kaffee stehen bereit – machen Sie kostenlos mit!',
                marks: [
                  ['Einmal im Monat samstags reparieren unsere Ehrenamtlichen gemeinsam mit Besuchern kaputte Fahrräder, Toaster, Lampen', 'answer'],
                ],
              },
              {
                key: 'i',
                title: 'Bürgerstiftung „Leselust“ – Vorlesepaten für Grundschulen',
                de: 'Geschichten wecken Neugier! Wir suchen geduldige Menschen jeden Alters, besonders auch Rentnerinnen und Rentner, die einmal wöchentlich nachmittags eine Stunde lang Grundschulkindern der 1. bis 3. Klasse vorlesen. Gute Deutschkenntnisse vorausgesetzt.',
                marks: [
                  ['besonders auch Rentnerinnen und Rentner, die einmal wöchentlich nachmittags eine Stunde lang Grundschulkindern der 1. bis 3. Klasse vorlesen.', 'answer'],
                ],
              },
              {
                key: 'j',
                title: 'Freiwillige Feuerwehr Süd – Jugendgruppe (12–17 Jahre)',
                de: 'Teamgeist, Technik und Erste Hilfe erleben! Unsere Jugendfeuerwehr übt jeden Montag von 17:00 bis 19:00 Uhr den Umgang mit Schläuchen, Leitern und Funkgeräten. Aufnahme für Jugendliche von 12 bis 17 Jahren mit Einverständnis der Eltern.',
                marks: [
                  ['Jugendfeuerwehr', 'trap'],
                  ['jeden Montag von 17:00 bis 19:00 Uhr', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Ihre 19-jährige Schwester macht bald Abitur und möchte sich persönlich und ohne Anmeldung über verschiedene FSJ-Stellen informieren.',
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
              de: 'Kriterien-Volltreffer',
              en: 'Full-Criteria Match',
              ne: 'सबै शर्त मिलान',
            },
            evidence: 'Kostenlose persönliche Beratung zu Bewerbung und Taschengeld – einfach ohne Anmeldung vorbeikommen!',
            explain: {
              en: 'Ad e is the FSJ info fair with 25 organizations offering free in-person advice with no prior registration needed.',
              ne: 'विज्ञापन e मा २५ वटा संस्थाको FSJ मेला छ जहाँ नाम नलेखाईकन सिधै व्यक्तिगत सल्लाह लिन पाइन्छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Ihr Studienfreund hat am Samstagvormittag frei und möchte Senioren beim Umgang mit Smartphone-Apps helfen, obwohl er kein Informatik studiert.',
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
            answer: 'b',
            trapTag: {
              de: 'Zeit-und-Voraussetzungs-Match',
              en: 'Schedule & Skill Match',
              ne: 'समय र योग्यता मिलान',
            },
            evidence: 'Jeden Samstagvormittag von 10:00 bis 12:00 Uhr erklären Freiwillige älteren Nachbarn geduldig Smartphone-Apps, Messengerdienste und Bahnfahrpläne. Sie brauchen kein Informatikstudium',
            explain: {
              en: 'Ad b runs Saturday mornings 10:00–12:00, helps seniors with smartphone apps, and explicitly needs no computer science degree.',
              ne: 'विज्ञापन b हरेक शनिबार बिहान १०–१२ बजे चल्छ, ज्येष्ठ नागरिकलाई स्मार्टफोन सिकाउनुपर्छ र आईटी डिग्री चाहिँदैन।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Ihr Onkel repariert in seiner Freizeit gern Fahrräder und kleine Elektrogeräte und möchte einmal im Monat ehrenamtlich helfen.',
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
              de: 'Schlüsselwort-Match',
              en: 'Direct Activity Match',
              ne: 'सीधा सीप मिलान',
            },
            evidence: 'Einmal im Monat samstags reparieren unsere Ehrenamtlichen gemeinsam mit Besuchern kaputte Fahrräder, Toaster, Lampen und Nähmaschinen.',
            explain: {
              en: 'Ad h (Reparaturcafé „Flickwerk“) meets once a month on Saturdays to fix bikes and small appliances like toasters and lamps.',
              ne: 'विज्ञापन h मा महिनामा एकपटक शनिबार बिग्रिएका साइकल, टोस्टर र बत्ती मर्मत गर्ने स्वयंसेवी काम छ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Ihre Nachbarin kann wegen einer Knieverletzung nicht selbst laufen, möchte aber beim Spendenlauf gern an der Strecke mithelfen.',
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
            answer: 'c',
            trapTag: {
              de: 'Rollen-Detail-Match',
              en: 'Helper-Role Match',
              ne: 'सहयोगी भूमिका मिलान',
            },
            evidence: 'Ihre Aufgabe: Wasserbecher und Bananen bei Kilometer fünf reichen und die Läufer anfeuern – selbst laufen muss man nicht.',
            explain: {
              en: 'Ad c specifically looks for course helpers to hand out water and bananas at the charity run — no running required ("selbst laufen muss man nicht").',
              ne: 'विज्ञापन c मा दौडन नपर्ने, केवल बाटोमा पानी र केरा बाँडेर हौसला बढाउने स्वयंसेवक खोजिएको छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Ihr 16-jähriger Bruder möchte am Wochenende ehrenamtlich im Tierheim mithelfen und dort Katzen oder Hunde betreuen.',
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
              de: 'Null-Falle (Keine passende Anzeige)',
              en: 'Zero-Match Trap (a & g both fail)',
              ne: 'शून्य उत्तरको जाल (कुनै विज्ञापन मिल्दैन)',
            },
            evidence: 'Einsatzzeiten ausschließlich montags bis freitags von 8:00 bis 12:00 Uhr, Mindestalter 18 Jahre.',
            explain: {
              en: 'This is the mandatory "0" (no match)! Ad a only accepts volunteers aged 18+ on weekday mornings (no weekends), and ad g is a paid commercial dog boarding service that does not take volunteers.',
              ne: 'यही हो अनिवार्य "0" (कुनै मिल्दैन) प्रश्न! विज्ञापन a मा १८ वर्षमाथि र सोम-शुक्र बिहान मात्र मिल्छ (शनिबार-आइतबार छैन), अनि g व्यावसायिक सेवा हो जहाँ स्वयंसेवक लिइँदैन।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Eine Freundin spricht gut Deutsch und möchte abends in einem Sprachcafé neue Gäste begrüßen und Gespräche begleiten.',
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
            answer: 'f',
            trapTag: {
              de: 'Aufgaben-Volltreffer',
              en: 'Exact-Role Match',
              ne: 'भूमिका मिलान',
            },
            evidence: 'Wir suchen offene Freiwillige mit Deutschkenntnissen ab Niveau B1, die neue Gäste herzlich begrüßen und lockere Gesprächsrunden bei Tee moderieren.',
            explain: {
              en: 'Ad f meets Tuesday and Friday evenings from 18:30 and needs volunteers with B1+ German to welcome newcomers and host relaxed conversation tables.',
              ne: 'विज्ञापन f मङ्गलबार र शुक्रबार साँझ ६:३० बाट चल्छ र नयाँ पाहुना स्वागत गर्दै कुराकानी चलाउने B1+ जर्मन जान्ने स्वयंसेवक खोज्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ihr Großvater ist im Ruhestand und möchte einmal pro Woche nachmittags Grundschulkindern Geschichten vorlesen.',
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
            answer: 'i',
            trapTag: {
              de: 'Zielgruppen-Match',
              en: 'Target-Group Match',
              ne: 'लक्षित समूह मिलान',
            },
            evidence: 'besonders auch Rentnerinnen und Rentner, die einmal wöchentlich nachmittags eine Stunde lang Grundschulkindern der 1. bis 3. Klasse vorlesen.',
            explain: {
              en: 'Ad i explicitly welcomes retirees ("Rentnerinnen und Rentner") to read aloud to 1st–3rd graders one afternoon per week.',
              ne: 'विज्ञापन i मा विशेष गरी अवकाशप्राप्त व्यक्तिलाई हप्ताको एक दिउँसो कक्षा १–३ का बच्चालाई कथा पढेर सुनाउन बोलाइएको छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Leserbriefe (ca. 15 Min. · Aufgaben 20–26 · Ja/Nein)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Leserbriefe',
        suggestedMin: 15,
        directionsDe:
          'In der Zeitschrift „Gesellschaft heute“ wird die Frage diskutiert: „Sollten alle Schülerinnen und Schüler in der Oberstufe mindestens zwanzig Stunden gemeinnützige Arbeit leisten müssen?“ Lesen Sie die sieben Lesermeinungen (20 bis 26) und entscheiden Sie jeweils: Ist diese Person für verpflichtende gemeinnützige Arbeit in der Schule? Wählen Sie „Ja“ oder „Nein“.',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Markus für verpflichtende gemeinnützige Arbeit in der Oberstufe?',
          answer: 'Ja',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Pflicht-Ehrenamt in der Oberstufe?',
            cards: [
              {
                key: '20',
                title: 'Katrin, 46, Mainz',
                de: 'Ich trainiere selbst seit zwölf Jahren ehrenamtlich eine Jugendhandballgruppe und weiß genau, wie viel Freude soziales Engagement schenkt. Gerade deshalb lehne ich eine Schulpflicht entschieden ab! Ehrenamt lebt von echter Begeisterung – sobald Jugendliche für eine Note oder Unterschrift mithelfen müssen, verliert die ganze Idee ihren eigentlichen Wert.',
                marks: [
                  ['trainiere selbst seit zwölf Jahren ehrenamtlich', 'trap'],
                  ['Gerade deshalb lehne ich eine Schulpflicht entschieden ab!', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Yusuf, 22, Essen',
                de: 'An meinem Gymnasium gab es tatsächlich ein verpflichtendes Sozialprojekt über zwanzig Stunden. Ehrlich gesagt hatte ich anfangs überhaupt keine Lust darauf. Aber schon nach dem zweiten Nachmittag im Altersheim hat mir der Austausch mit den Bewohnern so gut gefallen, dass ich freiwillig ein ganzes Jahr geblieben bin. Genau für diesen ersten Anstoß sollte jede Oberstufe das einführen!',
                marks: [
                  ['hatte ich anfangs überhaupt keine Lust darauf.', 'trap'],
                  ['Genau für diesen ersten Anstoß sollte jede Oberstufe das einführen!', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Lakshmi Shrestha, 20, München',
                de: 'Viele junge Menschen möchten eigentlich gern etwas für andere tun, wissen aber schlicht nicht, wo sie anfangen sollen oder trauen sich allein nicht in einen Verein. Zwanzig gut begleitete Stunden über die Schule bauen diese Hemmschwelle ab und zeigen Talente jenseits von Klausuren. Ich bin klar dafür, dass alle diese Chance bekommen.',
                marks: [
                  ['bauen diese Hemmschwelle ab', 'clue'],
                  ['Ich bin klar dafür, dass alle diese Chance bekommen.', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Uwe, 58, Braunschweig',
                de: 'So gut gemeint der Vorschlag klingt, an den meisten Schulen fehlen dafür schlicht die Zeit und das Personal. Lehrkräfte kämpfen schon heute mit ausgefallenen Stunden und vollen Lehrplänen – wer soll da noch für hunderte Jugendliche passende Plätze suchen und kontrollieren? Statt neuer Pflichten sollten wir lieber freiwillige Schulclubs besser fördern.',
                marks: [
                  ['So gut gemeint der Vorschlag klingt', 'trap'],
                  ['Statt neuer Pflichten sollten wir lieber freiwillige Schulclubs besser fördern.', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Nora, 18, Trier',
                de: 'In meiner Stufe passen viele Mitschülerinnen nachmittags auf kleinere Geschwister auf, helfen im Familienbetrieb mit oder jobben für ihren Führerschein. Wenn die Schule jetzt zusätzlich zwanzig unbezahlte Pflichtstunden verlangt, trifft das genau diejenigen am härtesten, die ohnehin schon kaum Freizeit haben. Das halte ich für unfair.',
                marks: [
                  ['trifft das genau diejenigen am härtesten, die ohnehin schon kaum Freizeit haben. Das halte ich für unfair.', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Jochen, 64, Passau',
                de: 'In unserem Reparaturcafé und bei der städtischen Tafel sehen wir fast nur graue Haare, junge Gesichter fehlen fast völlig. Wenn alle Schülerinnen und Schüler zwanzig Stunden lang erleben, wie wichtig Zusammenhalt über Generationen hinweg ist, verschwinden Vorurteile auf beiden Seiten. Deshalb sage ich aus voller Überzeugung ja zu dieser Regelung!',
                marks: [
                  ['Deshalb sage ich aus voller Überzeugung ja zu dieser Regelung!', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Aylin, 33, Bielefeld',
                de: 'Als Leiterin eines kleinen Tierheims sehe ich die Sache sehr nüchtern: Unsere Tiere und Mitarbeitenden brauchen verlässliche Menschen, die sich längerfristig einarbeiten. Jugendliche, die nur widerwillig für zwanzig Stunden vorbeikommen, um einen Stempel abzuholen, kosten uns am Ende mehr Betreuungsaufwand als sie helfen. Eine Verpflichtung bringt den Einrichtungen leider nichts.',
                marks: [
                  ['Eine Verpflichtung bringt den Einrichtungen leider nichts.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Katrin für verpflichtende gemeinnützige Arbeit in der Oberstufe?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Selbst-Aktiv-Aber-Gegen-Pflicht-Falle',
              en: 'Volunteers-Herself-But-Says-No Trap',
              ne: 'आफू स्वयंसेवक भए पनि बाध्यता मान्दिनन् जाल',
            },
            evidence: 'Gerade deshalb lehne ich eine Schulpflicht entschieden ab!',
            explain: {
              en: 'Katrin has volunteered for 12 years herself, which is exactly why she firmly rejects making it compulsory ("lehne ich eine Schulpflicht entschieden ab!").',
              ne: 'क्याट्रिन आफैँ १२ वर्षदेखि स्वयंसेवा गर्छिन्, तर बाध्यता बनाए स्वयंसेवाको मर्म नै हराउँछ भन्दै स्पष्ट अस्वीकार गर्छिन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Yusuf für verpflichtende gemeinnützige Arbeit in der Oberstufe?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Anfangs-Skeptisch-Jetzt-Dafür-Falle',
              en: 'Initially-Reluctant-Now-Yes Trap',
              ne: 'सुरुमा अल्छी लागे पनि अहिले समर्थन जाल',
            },
            evidence: 'Genau für diesen ersten Anstoß sollte jede Oberstufe das einführen!',
            explain: {
              en: 'Don’t stop at sentence 2! Yusuf had no desire at first, yet grew to love helping at the senior home and explicitly argues every upper school should introduce it.',
              ne: 'सुरुमा अल्छी लागेको कुरा मात्र नहेर्नुहोस्! पछि वृद्धाश्रमको अनुभव एकदम मन परेकाले हरेक स्कुलले यो लागू गर्नुपर्छ भनेर समर्थन गर्छन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Lakshmi für verpflichtende gemeinnützige Arbeit in der Oberstufe?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Klare-Zustimmung',
              en: 'Clear-Support Stance',
              ne: 'स्पष्ट समर्थन',
            },
            evidence: 'Ich bin klar dafür, dass alle diese Chance bekommen.',
            explain: {
              en: 'Lakshmi clearly supports the 20 guided school hours ("Ich bin klar dafür") because they lower the barrier for young people who don’t know where to start.',
              ne: 'लक्ष्मीले कहाँबाट सुरु गर्ने थाहा नहुने युवाको डर हटाउन २० घण्टे कार्यक्रम स्पष्ट रूपमा समर्थन गरेकी छन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Uwe für verpflichtende gemeinnützige Arbeit in der Oberstufe?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Gut-Gemeint-Aber-Nein-Falle',
              en: 'Nice-Idea-But-Impractical Trap',
              ne: 'राम्रो सोच तर अव्यावहारिक जाल',
            },
            evidence: 'Statt neuer Pflichten sollten wir lieber freiwillige Schulclubs besser fördern.',
            explain: {
              en: 'Uwe calls the proposal well-meaning, then points to teacher shortages and argues for supporting voluntary school clubs instead of new mandates ("Statt neuer Pflichten").',
              ne: 'उवेले प्रस्ताव राम्रो सुनिए पनि शिक्षक र समय अभावले नयाँ बाध्यता नराखी ऐच्छिक स्कुल क्लबलाई सघाउनुपर्छ भन्छन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Nora für verpflichtende gemeinnützige Arbeit in der Oberstufe?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Gerechtigkeits-Ablehnung',
              en: 'Fairness Objection',
              ne: 'अन्याय हुने तर्कसहित अस्वीकार',
            },
            evidence: 'trifft das genau diejenigen am härtesten, die ohnehin schon kaum Freizeit haben. Das halte ich für unfair.',
            explain: {
              en: 'Nora argues compulsory unpaid hours unfairly burden teens who already help siblings, work in family shops, or hold part-time jobs.',
              ne: 'भाइबहिनी हेर्ने वा परिवारको काम सघाउने विद्यार्थीलाई थप २० घण्टाको बाध्यता अन्याय हुन्छ भनेर नोराले विरोध गर्छिन्।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Jochen für verpflichtende gemeinnützige Arbeit in der Oberstufe?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Direkte-Zustimmung',
              en: 'Emphatic-Yes Stance',
              ne: 'पूर्ण समर्थन',
            },
            evidence: 'Deshalb sage ich aus voller Überzeugung ja zu dieser Regelung!',
            explain: {
              en: 'Jochen wants more young people in repair cafés and food banks to bridge generations and explicitly says yes with full conviction.',
              ne: 'योखेनले पुस्ताबीचको सम्बन्ध बलियो बनाउन पूर्ण विश्वासका साथ यो नियमको समर्थन ("ja zu dieser Regelung") गर्छन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Aylin für verpflichtende gemeinnützige Arbeit in der Oberstufe?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Praxiskritik-Ablehnung',
              en: 'Shelter-Manager Rejection',
              ne: 'व्यावहारिक अनुभवबाट अस्वीकार',
            },
            evidence: 'Eine Verpflichtung bringt den Einrichtungen leider nichts.',
            explain: {
              en: 'As an animal shelter director, Aylin says reluctant short-term helpers create more work than help, concluding a mandate brings no benefit to institutions.',
              ne: 'पशु आश्रम प्रमुख आइलिनका अनुसार छाप लगाउन मात्र आउने अनिच्छुक विद्यार्थीले सघाउनुभन्दा झन् काम थप्छन् — त्यसैले बाध्यता काम लाग्दैन।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 5 · Regeln & Hinweise (ca. 10 Min. · Aufgaben 27–30 · MC3)
      // -----------------------------------------------------------------------
      {
        teil: 5,
        title: 'Regeln & Hinweise',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie die folgenden Teilnahme- und Sicherheitsregeln für einen städtischen Wohltätigkeitslauf. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Teilnahme- und Sicherheitsordnung · Stadtlauf „Gemeinsam für den guten Zweck“',
            subhead: 'Sport- und Bürgerverein Rostock e. V. · Gültig für den Herbstlauf am 12. Oktober',
            paragraphs: [
              {
                de: '1. Anmeldung und Startgebühr: Die reguläre Online-Anmeldung ist bis zum 30. September geöffnet und kostet für Erwachsene 15 Euro (Überweisung oder Bankkarte). Für Kinder und Jugendliche unter 18 Jahren ist der Start kostenfrei. Wer sich kurzfristig am Lauftag (12. Oktober) zwischen 8:00 und 9:15 Uhr direkt am Parkzelt nachmeldet, zahlt als erwachsene Person eine Gebühr von 20 Euro – da im Park kein Kartenlesegerät zur Verfügung steht, ist vor Ort ausschließlich Barzahlung möglich.',
                marks: [
                  ['Online-Anmeldung ist bis zum 30. September geöffnet und kostet für Erwachsene 15 Euro', 'trap'],
                  ['direkt am Parkzelt nachmeldet, zahlt als erwachsene Person eine Gebühr von 20 Euro', 'answer'],
                  ['ausschließlich Barzahlung möglich.', 'answer'],
                ],
              },
              {
                de: '2. Startnummern und Zeitmess-Chip: Zusammen mit Ihrer persönlichen Startnummer erhalten Sie am Ausgabestand einen kleinen Zeitmess-Chip zum Befestigen am Laufschuh. Die Startnummer dürfen Sie nach dem Lauf gern als Erinnerung behalten. Der Zeitmess-Chip ist jedoch eine kostenlose Leihgabe und muss innerhalb von dreißig Minuten nach dem Zieleinlauf am Ausgangszelt zurückgegeben werden; bei Verlust oder Nichtrückgabe stellen wir 25 Euro in Rechnung.',
                marks: [
                  ['Startnummer dürfen Sie nach dem Lauf gern als Erinnerung behalten.', 'trap'],
                  ['Zeitmess-Chip ist jedoch eine kostenlose Leihgabe und muss innerhalb von dreißig Minuten nach dem Zieleinlauf am Ausgangszelt zurückgegeben werden', 'answer'],
                  ['stellen wir 25 Euro in Rechnung.', 'trap'],
                ],
              },
              {
                de: '3. Strecke, Begleitung und Sicherheit: Der fünf Kilometer lange Rundkurs durch den Stadtpark ist während des gesamten Laufs für den Autoverkehr gesperrt. Aus Rücksicht auf enge Kurven sind Fahrräder, Inlineskates sowie Hunde – auch an einer kurzen Leine – auf der gesamten Strecke streng verboten. Eltern mit Kinderwagen sind dagegen ausdrücklich willkommen, müssen aus Sicherheitsgründen aber im hinteren Startblock Aufstellung nehmen.',
                marks: [
                  ['Fahrräder, Inlineskates sowie Hunde – auch an einer kurzen Leine – auf der gesamten Strecke streng verboten.', 'trap'],
                  ['Eltern mit Kinderwagen sind dagegen ausdrücklich willkommen, müssen aus Sicherheitsgründen aber im hinteren Startblock Aufstellung nehmen.', 'answer'],
                ],
              },
              {
                de: '4. Gepäckaufbewahrung und Umkleiden: Direkt neben der Sporthalle Nord stehen kostenlose Umkleidekabinen sowie eine bewachte Gepäckabgabe für kleine Sporttaschen bereit. Bitte lassen Sie Bargeld, Schmuck oder teure Elektronik nicht im abgegebenen Rucksack, da der Verein für Wertgegenstände keine Haftung übernimmt.',
                marks: [
                  ['kostenlose Umkleidekabinen', 'clue'],
                  ['für Wertgegenstände keine Haftung übernimmt.', 'trap'],
                ],
              },
              {
                de: '5. Wetter, Absage und Spendenquittung: Bei leichtem Regen oder Wind findet der Spendenlauf wie geplant statt. Sollte der Veranstalter den Lauf wegen einer amtlichen Unwetterwarnung oder eines schweren Sturms aus Sicherheitsgründen absagen müssen, wird kein Ersatztermin angesetzt und die Startgebühr nicht zurückgezahlt – denn 100 Prozent der Einnahmen fließen dennoch vollständig an das Kinderhaus Rostock und das örtliche Tierheim. Auf Wunsch stellen wir eine offizielle Spendenquittung aus.',
                marks: [
                  ['wird kein Ersatztermin angesetzt und die Startgebühr nicht zurückgezahlt', 'trap'],
                  ['denn 100 Prozent der Einnahmen fließen dennoch vollständig an das Kinderhaus Rostock und das örtliche Tierheim.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Was gilt für Erwachsene, die sich erst am Lauftag vor Ort anmelden?',
            options: [
              { key: 'a', label: 'a', text: 'Sie bezahlen 15 Euro bequem mit der Bankkarte.' },
              { key: 'b', label: 'b', text: 'Sie zahlen 20 Euro und müssen den Betrag in bar mitbringen.' },
              { key: 'c', label: 'c', text: 'Sie dürfen aus Platzgründen am Lauftag nicht mehr mitlaufen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Frühbucher-vs.-Vor-Ort-Falle',
              en: 'Online vs. Race-Day Fee Trap',
              ne: 'अनलाइन र त्यही दिनको शुल्क जाल',
            },
            evidence: 'zahlt als erwachsene Person eine Gebühr von 20 Euro – da im Park kein Kartenlesegerät zur Verfügung steht, ist vor Ort ausschließlich Barzahlung möglich.',
            explain: {
              en: '15 € by card/transfer applies only to early online sign-ups until Sept 30. Late sign-up on race day costs 20 € and is strictly cash only.',
              ne: '१५ युरो र कार्डको सुविधा सेप्टेम्बर ३० सम्म अनलाइनमा मात्र हो। दौडकै दिन पार्कमा दर्ता गर्दा २० युरो नगद मात्र ("ausschließlich Barzahlung") तिर्नुपर्छ।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Was müssen Teilnehmende nach dem Zieleinlauf mit dem Zeitmess-Chip tun?',
            options: [
              { key: 'a', label: 'a', text: 'Ihn innerhalb von dreißig Minuten am Ausgangszelt abgeben.' },
              { key: 'b', label: 'b', text: 'Ihn zusammen mit der Startnummer als Andenken behalten.' },
              { key: 'c', label: 'c', text: 'Ihn vor dem Start für 25 Euro am Ausgabestand kaufen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Nummer-vs.-Chip-Falle',
              en: 'Bib-Number vs. Timing-Chip Trap',
              ne: 'नम्बर र चिप साट्ने जाल',
            },
            evidence: 'Der Zeitmess-Chip ist jedoch eine kostenlose Leihgabe und muss innerhalb von dreißig Minuten nach dem Zieleinlauf am Ausgangszelt zurückgegeben werden',
            explain: {
              en: 'Only the bib number ("Startnummer") is a keepsake. The timing chip is loaned free and must be returned within 30 minutes at the exit tent, or a 25 € fee is charged.',
              ne: 'सम्झनाको लागि राख्न पाइने स्टार्ट नम्बर मात्र हो। टाइम नाप्ने चिप त निःशुल्क सापटी हो र दौड सकेको ३० मिनेटभित्र फिर्ता गर्नुपर्छ।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Was ist auf der Laufstrecke im Stadtpark erlaubt?',
            options: [
              { key: 'a', label: 'a', text: 'Hunde, solange sie an einer kurzen Leine geführt werden.' },
              { key: 'b', label: 'b', text: 'Fahrräder als langsame Begleitung neben den Läufern.' },
              { key: 'c', label: 'c', text: 'Kinderwagen, sofern die Eltern im hinteren Startblock starten.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verbot-vs.-Ausnahme-Falle',
              en: 'Strict-Ban vs. Exception Trap',
              ne: 'निषेध र अपवादको जाल',
            },
            evidence: 'Eltern mit Kinderwagen sind dagegen ausdrücklich willkommen, müssen aus Sicherheitsgründen aber im hinteren Startblock Aufstellung nehmen.',
            explain: {
              en: 'Bikes, skates, and dogs (even on short leashes) are strictly forbidden. Parents with strollers are explicitly welcome if they line up in the rear starting block.',
              ne: 'साइकल, स्केट्स र डोरी बाँधेको कुकुरसमेत कडा मनाही छ। तर पछाडिको स्टार्ट ब्लकबाट सुरु गरेमा बच्चाको गाडी (Kinderwagen) लिएर जान पाइन्छ।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Was geschieht mit der Startgebühr, wenn der Lauf wegen eines schweren Sturms abgesagt wird?',
            options: [
              { key: 'a', label: 'a', text: 'Das Geld geht trotzdem komplett an das Kinderhaus und das Tierheim.' },
              { key: 'b', label: 'b', text: 'Alle Läuferinnen erhalten ihre Gebühr automatisch zurücküberwiesen.' },
              { key: 'c', label: 'c', text: 'Die Gebühr gilt automatisch für einen neuen Ersatztermin.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Absage-Bedingungs-Falle',
              en: 'Cancellation-Policy Trap',
              ne: 'रद्द हुँदाको नियम जाल',
            },
            evidence: 'denn 100 Prozent der Einnahmen fließen dennoch vollständig an das Kinderhaus Rostock und das örtliche Tierheim.',
            explain: {
              en: 'If a severe storm forces cancellation, there is no replacement date and no refund — instead, 100% of fees still go directly to the children’s home and local animal shelter.',
              ne: 'ठूलो आँधीले दौड रद्द भएमा न अर्को मिति तोकिन्छ न पैसा फिर्ता हुन्छ — तर १००% रकम बालगृह र पशु आश्रममै पुग्छ।',
            },
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 3 · SCHREIBEN (60 Minuten · 3 Aufgaben)
  // ===========================================================================
  schreiben: {
    minutes: 60,
    parts: [
      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 1 · Persönliche E-Mail (~80 Wörter · 40 Punkte · du)
      // -----------------------------------------------------------------------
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
          'Sie haben am vergangenen Sonntag zum ersten Mal bei einem Wohltätigkeitslauf (Spendenlauf) in Ihrer Stadt mitgemacht. Schreiben Sie Ihrem Freund Lukas eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Beschreiben Sie, wie der Spendenlauf abgelaufen ist und für welchen Zweck Geld gesammelt wurde.',
            en: 'Describe how the charity run went and what cause the money was raised for.',
            ne: 'च्यारिटी दौड कसरी सम्पन्न भयो र कुन उद्देश्यका लागि रकम संकलन गरियो वर्णन गर्नुहोस्।',
          },
          {
            de: 'Begründen Sie, was Ihnen an diesem Tag besonders gut gefallen hat.',
            en: 'Explain what you liked most about the day.',
            ne: 'त्यो दिनमा तपाईंलाई सबैभन्दा मन परेको कुरा कारणसहित लेख्नुहोस्।',
          },
          {
            de: 'Schlagen Sie Lukas vor, beim nächsten Spendenlauf gemeinsam mitzumachen.',
            en: 'Suggest to Lukas that you both join the next charity run together.',
            ne: 'अर्को च्यारिटी दौडमा सँगै सहभागी हुन लुकासलाई प्रस्ताव गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets answered clearly, warm du-greeting and closing, ~80 words (under 40 words = 0 points).',
            ne: 'तीनै बुँदा स्पष्ट पूरा, साथीलाई मिल्ने सुरुवात र अन्त्य, करिब ८० शब्द (४० शब्दभन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clear three-paragraph structure with smooth B1 links (um … zu, weil, außerdem).',
            ne: 'स्पष्ट तीन अनुच्छेद र स्वाभाविक B1 जोड्ने शब्द (um … zu, weil, außerdem) को प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Specific volunteering and event words (Spendenlauf, Tierheim, herzliche Stimmung, Benefizlauf) rather than generic "gut / schön".',
            ne: '"gut / schön" दोहोर्‍याउनुको सट्टा सान्दर्भिक शब्द (Spendenlauf, Tierheim, herzliche Stimmung, Benefizlauf)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Clean Perfekt/Präteritum forms, verb-final subordinate clauses, and polite Konjunktiv II ("Hättest du Lust").',
            ne: 'शुद्ध भूतकाल रूप, सहायक वाक्यको अन्त्यमा क्रिया र विनम्र Konjunktiv II ("Hättest du Lust")।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Lieber Lukas,

am Sonntag habe ich zum ersten Mal bei einem Spendenlauf durch unseren Stadtpark mitgemacht! Über dreihundert Leute sind fünf Kilometer gelaufen oder gewalkt, um Geld für das städtische Tierheim und kostenlose Kinder-Schwimmkurse zu sammeln.

Besonders toll fand ich die herzliche Stimmung, weil uns am Rand überall Nachbarn zugejubelt haben und niemand auf schnelle Zeiten geachtet hat. Außerdem habe ich gleich zwei nette Freiwillige kennengelernt.

Im Oktober findet der nächste Benefizlauf statt. Hättest du Lust, dann gemeinsam als kleines Team an den Start zu gehen?

Liebe Grüße
Lakshmi`,
          marks: [
            ['Lieber Lukas,', 'clue'],
            ['Über dreihundert Leute sind fünf Kilometer gelaufen oder gewalkt, um Geld für das städtische Tierheim und kostenlose Kinder-Schwimmkurse zu sammeln.', 'answer'],
            ['Besonders toll fand ich die herzliche Stimmung, weil uns am Rand überall Nachbarn zugejubelt haben', 'answer'],
            ['Im Oktober findet der nächste Benefizlauf statt. Hättest du Lust, dann gemeinsam als kleines Team an den Start zu gehen?', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 89 words: covers all three bullets vividly, uses an infinitive purpose clause ("um … zu sammeln") and accurate verb-final "weil" word order, keeps a natural du-tone, and closes with a concrete October invitation.',
            ne: '८९ शब्दमा पूरा ४०/४० अंक: तीनै बुँदा सजीव विवरणसहित समेटिएको छ, "um … zu" र "weil" पछि क्रिया ठ्याक्कै अन्त्यमा छ, साथीसँगको शैली मिलेको छ र अक्टोबरको स्पष्ट निमन्त्रणा छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Lukas,

wie geht es dir? Am Sonntag war ich zum ersten Mal bei einem Lauf im Park. Es waren sehr viele Leute dort und das Wetter war richtig schön. Wir haben dabei Geld für einen guten Zweck gesammelt. Mir hat der Tag gut gefallen, weil es war sehr lustig und ich mag Sport.

Willst du vielleicht nächstes Mal auch mitkommen? Es wird sicher schön.

Tschüss
Lakshmi`,
          marks: [
            ['Geld für einen guten Zweck gesammelt.', 'trap'],
            ['weil es war sehr lustig', 'trap'],
            ['Willst du vielleicht nächstes Mal auch mitkommen?', 'clue'],
          ],
          why: {
            en: 'Drops to 26/40 (67 words): never names the actual charity cause ("einen guten Zweck" is too vague), repeats basic words ("schön", "gut"), puts the verb in position 2 after "weil" ("weil es war"), and gives no concrete date or idea for next time.',
            ne: 'कुन उद्देश्यका लागि रकम उठाइयो भन्ने नै खुलेको छैन ("einen guten Zweck" एकदम अस्पष्ट छ), सामान्य शब्द दोहोरिएका छन्, "weil es war" मा क्रियाको स्थान गलत छ र अर्को पटकको ठोस प्रस्ताव छैन।',
          },
        },
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Forumsbeitrag / Meinung (~80 Wörter · 40 Punkte)
      // -----------------------------------------------------------------------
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
          'In einem Online-Jugendforum diskutieren Leserinnen und Leser über das Thema „Ein Freiwilliges Soziales Jahr (FSJ) nach der Schule – sinnvolle Erfahrung oder verlorene Zeit?“. Sie lesen folgenden Beitrag von Dennis: „Nach dem Schulabschluss sollte man sofort studieren oder eine Ausbildung beginnen. Ein freiwilliges Jahr bringt kaum Geld und kostet nur ein ganzes Jahr Lebenszeit.“ Schreiben Sie nun Ihre eigene Meinung ins Forum (circa 80 Wörter):',
        bullets: [
          {
            de: 'Gehen Sie kurz auf Dennis’ Beitrag ein.',
            en: 'Briefly respond to Dennis’s post.',
            ne: 'डेनिसको पोस्टमा छोटो प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Formulieren Sie klar Ihre eigene Meinung zum Freiwilligen Sozialen Jahr.',
            en: 'State your own clear opinion on doing a voluntary social year.',
            ne: 'स्वयंसेवी सामाजिक वर्ष (FSJ) बारे आफ्नो स्पष्ट विचार राख्नुहोस्।',
          },
          {
            de: 'Nennen Sie mindestens ein konkretes Beispiel, was junge Menschen im FSJ lernen können.',
            en: 'Give at least one concrete example of what young people can learn during an FSJ.',
            ne: 'युवाहरूले FSJ बाट के सिक्न सक्छन् भन्ने कम्तीमा एउटा ठोस उदाहरण दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Direct reaction to Dennis, unmistakable stance, concrete workplace example, ~80 words, no letter greeting or sign-off.',
            ne: 'डेनिसको भनाइमा सीधा प्रतिक्रिया, स्पष्ट मत, ठोस उदाहरण र करिब ८० शब्द (चिठीको सुरुवात-अन्त्य चाहिँदैन)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Strong opinion connectors (zwar … Trotzdem, Meiner Meinung nach, Zum Beispiel, Deshalb) linking each argument.',
            ne: '"zwar … Trotzdem", "Meiner Meinung nach", "Deshalb" बाट सुसंगत तर्क प्रवाह।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Accurate B1 civic vocabulary (Taschengeld, Stärken, Verantwortung übernehmen, Praxiserfahrung) without copying Dennis.',
            ne: 'डेनिसको वाक्य नक्कल नगरी उपयुक्त B1 शब्द (Taschengeld, Stärken, Verantwortung, Praxiserfahrung)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate subordinate clauses (dass, bevor, wer), clean infinitive clauses (zu + Infinitiv), and solid verb placement.',
            ne: 'शुद्ध सहायक वाक्य (dass, bevor), सही "zu + Infinitiv" प्रयोग र ठीक क्रिया स्थान।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Dennis hat zwar recht, dass man in einem Freiwilligen Sozialen Jahr nur ein kleines Taschengeld erhält. Trotzdem halte ich ein FSJ nach der Schule auf keinen Fall für verlorene Zeit.

Meiner Meinung nach hilft dieses Jahr vielen jungen Menschen enorm dabei, ihre eigenen Stärken kennenzulernen, bevor sie ein Studium oder eine Ausbildung wählen. Wer zum Beispiel im Krankenhaus oder im Tierheim arbeitet, lernt früh, Verantwortung zu übernehmen und im Team zuverlässig zusammenzuarbeiten.

Deshalb bin ich überzeugt, dass diese Praxiserfahrung im späteren Berufsleben einen riesigen Vorteil bringt.`,
          marks: [
            ['Dennis hat zwar recht, dass', 'answer'],
            ['Trotzdem halte ich ein FSJ nach der Schule auf keinen Fall für verlorene Zeit.', 'answer'],
            ['Meiner Meinung nach hilft dieses Jahr vielen jungen Menschen enorm dabei, ihre eigenen Stärken kennenzulernen,', 'clue'],
            ['Wer zum Beispiel im Krankenhaus oder im Tierheim arbeitet, lernt früh, Verantwortung zu übernehmen und im Team zuverlässig zusammenzuarbeiten.', 'answer'],
            ['dass diese Praxiserfahrung im späteren Berufsleben einen riesigen Vorteil bringt.', 'clue'],
          ],
          why: {
            en: 'Top-mark 86-word forum post: reacts straight to Dennis with "zwar … Trotzdem", states a firm position without an email header, illustrates with real FSJ settings (hospital, animal shelter), and uses smooth B1 infinitive and subordinate clauses.',
            ne: '८६ शब्दको उत्कृष्ट फोरम उत्तर: चिठीको अनावश्यक ढाँचाबिना "zwar … Trotzdem" बाट डेनिसलाई सीधा जवाफ, अस्पताल र पशु आश्रमको ठोस उदाहरण अनि शुद्ध B1 वाक्य संरचना छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo liebe Leute,

ich habe den Beitrag über das FSJ gelesen und finde das Thema sehr interessant. Manchmal ist ein Studium besser, aber ein FSJ ist auch nicht schlecht. Ich finde ein FSJ gut, weil man lernt viele neue Leute kennen und man hilft anderen Menschen. Aber man bekommt leider wenig Geld, das ist ein Problem. Jeder muss nach der Schule selbst entscheiden, was er macht.

Viele Grüße`,
          marks: [
            ['Hallo liebe Leute,', 'trap'],
            ['Manchmal ist ein Studium besser, aber ein FSJ ist auch nicht schlecht.', 'trap'],
            ['weil man lernt viele neue Leute kennen', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 26/40 (68 words): never mentions Dennis, adds an unnecessary email greeting and closing, sits on the fence with no concrete example of an FSJ placement, and breaks verb-final order after "weil" ("weil man lernt").',
            ne: 'डेनिसको उल्लेख छैन, अनावश्यक चिठीको सुरुवात-अन्त्य राखिएको छ, ठोस कार्यस्थल उदाहरणबिना द्विविधामा छ र "weil man lernt" मा क्रिया अन्त्यमा गएको छैन।',
          },
        },
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 3 · Formelle E-Mail (~40 Wörter · 20 Punkte · Sie)
      // -----------------------------------------------------------------------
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
          'Sie helfen jeden Mittwochnachmittag ehrenamtlich im Seniorentreff „Lindenhof“ bei der Smartphone-Sprechstunde. Diesen Mittwoch haben Sie leider einen wichtigen Arzttermin und können nicht kommen. Schreiben Sie eine kurze formelle E-Mail an die Leiterin, Frau Köhler (circa 40 Wörter):',
        bullets: [
          {
            de: 'Entschuldigen Sie sich höflich und nennen Sie kurz den Grund für Ihre Absage.',
            en: 'Apologize politely and briefly give the reason why you cannot come.',
            ne: 'शिष्ट माफी मागेर आउन नसक्ने कारण छोटकरीमा बताउनुहोस्।',
          },
          {
            de: 'Schlagen Sie vor, am Freitag einzuspringen oder eine Vertretung zu suchen.',
            en: 'Offer to step in on Friday or look for a replacement volunteer.',
            ne: 'शुक्रबार आउने वा अर्को स्वयंसेवक खोजिदिने प्रस्ताव राख्नुहोस्।',
          },
          {
            de: 'Bitten Sie freundlich um eine kurze Bestätigung.',
            en: 'Politely ask for a brief confirmation.',
            ne: 'छोटो पुष्टिका लागि विनम्र अनुरोध गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets included cleanly with formal greeting ("Sehr geehrte Frau Köhler,") and closing ("Mit freundlichen Grüßen" + full name).',
            ne: 'तीनै बुँदा स्पष्ट पूरा र सही औपचारिक सुरुवात-अन्त्य तथा पूरा नाम।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Crisp, polite two-paragraph message right around 45–55 words.',
            ne: '४५–५५ शब्दभित्र छरितो र शिष्ट दुई अनुच्छेदको प्रवाह।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Natural formal phrasing (mich höflich entschuldigen, einspringen, Vertretung, kurze Bestätigung) with zero slang.',
            ne: 'उपयुक्त औपचारिक शब्द (mich höflich entschuldigen, einspringen, Vertretung, kurze Bestätigung)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Correct "da/weil" verb-final clause, Konjunktiv II closing ("würde ich mich sehr freuen"), and capitalized "Sie / Ihnen".',
            ne: 'सही "da/weil" वाक्य, विनम्र "würde ich mich sehr freuen" र ठूलो अक्षरको "Sie / Ihnen"।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrte Frau Köhler,

leider kann ich diesen Mittwoch nicht zur Smartphone-Sprechstunde kommen, da ich einen wichtigen Arzttermin habe. Dafür möchte ich mich höflich bei Ihnen entschuldigen.

Soll ich am Freitag einspringen oder eine Vertretung suchen? Über eine kurze Bestätigung würde ich mich sehr freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrte Frau Köhler,', 'clue'],
            ['da ich einen wichtigen Arzttermin habe.', 'answer'],
            ['möchte ich mich höflich bei Ihnen entschuldigen.', 'answer'],
            ['Soll ich am Freitag einspringen oder eine Vertretung suchen?', 'answer'],
            ['Über eine kurze Bestätigung würde ich mich sehr freuen.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Spotless 20/20 (50 words): exact formal greeting, clear reason with verb-final "da", polite apology, proactive offer for Friday or a replacement, courteous Konjunktiv II closing, and full signature.',
            ne: '५० शब्दमा पूरा २०/२० अंक: सही औपचारिक सम्बोधन, "da" सहित स्पष्ट कारण र माफी, शुक्रबार आउने वा सट्टामा मान्छे खोज्ने प्रस्ताव अनि पूरा नामसहितको अन्त्य छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Frau Köhler,

ich kann am Mittwoch leider nicht kommen, weil ich muss zum Arzt gehen. Kann vielleicht jemand anderes helfen? Bitte schreiben Sie mir bald eine Antwort!

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Köhler,', 'trap'],
            ['weil ich muss zum Arzt gehen.', 'trap'],
            ['Bitte schreiben Sie mir bald eine Antwort!', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 13/20 (31 words): "Hallo", "Viele Grüße", and first-name-only break formal Sie-register, misses the apology completely, uses a blunt imperative with "!", and puts the verb wrong after "weil".',
            ne: '"Hallo", "Viele Grüße" र थरबिनाको नाम औपचारिक इमेलमा मिल्दैन, माफी माग्ने बुँदा छुटेको छ, आदेशजस्तो शैली छ र "weil ich muss" मा क्रियाको क्रम गलत छ।',
          },
        },
      },
    ],
  },

  // ===========================================================================
  // MODUL 4 · SPRECHEN (15 Min. Vorbereitung · 3 Teile)
  // ===========================================================================
  sprechen: {
    prepMin: 15,
    parts: [
      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 1 · Gemeinsam planen (15 Min. Prep · ~3 Min.)
      // -----------------------------------------------------------------------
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
        promptTitle: 'Einen Nachmittag im Sprachcafé für neue Nachbarn organisieren',
        directionsDe:
          'Sie und Ihr Partner / Ihre Partnerin engagieren sich ehrenamtlich in einem Nachbarschaftszentrum. Am kommenden Wochenende möchten Sie einen offenen Sprachcafé-Nachmittag organisieren, bei dem neue und alte Nachbarn gemeinsam Deutsch und andere Sprachen üben können. Planen Sie zusammen alle vier Punkte und treffen Sie klare Absprachen:',
        cards: [
          {
            head: 'Wann & wo?',
            prompt: 'An welchem Tag, zu welcher Uhrzeit und in welchem Raum soll das Sprachcafé stattfinden?',
            cue: 'Stichwort: Samstag 15:00–17:30 Uhr · großer Saal im Bürgerhaus',
          },
          {
            head: 'Getränke & Snacks?',
            prompt: 'Was bieten Sie an, wer besorgt die Zutaten und soll alles kostenlos sein?',
            cue: 'Stichwort: kostenloser Tee & Kaffee · selbst gebackener Kuchen auf Spendenbasis',
          },
          {
            head: 'Gesprächsthemen & Ablauf?',
            prompt: 'Wie helfen Sie schüchternen Gästen, leicht miteinander ins Gespräch zu kommen?',
            cue: 'Stichwort: Namensschilder mit Sprachen · bunte Fragekarten auf den Tischen',
          },
          {
            head: 'Werbung & Aufgaben?',
            prompt: 'Wie erfahren die Nachbarn davon und wer übernimmt welche Aufgabe vorab?',
            cue: 'Stichwort: Plakate in Bäckerei & Bibliothek · Aufgaben klar teilen',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super, dass wir zusammen den Nachmittag im Sprachcafé planen. Ich dachte, wir machen es am Sonntagmorgen um neun Uhr im kleinen Büro im ersten Stock. Was meinst du?',
            en: 'Hi Lakshmi! Great that we’re planning the language café afternoon together. I thought we could do it Sunday morning at 9:00 in the small first-floor office. What do you think?',
            ne: 'हाई लक्ष्मी! भाषा क्याफे दिउँसोको कार्यक्रम सँगै योजना बनाउनु गजब भयो। आइतबार बिहान ९ बजे पहिलो तलाको सानो अफिसमा राखौँ कि भन्ने सोचेँ। तिमीलाई कस्तो लाग्छ?',
          },
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Stimmt, Samstag um fünfzehn Uhr im großen Saal ist viel einladender! Sollen wir für Kaffee und Kuchen fünf Euro Eintritt verlangen, um die Kosten zu decken?',
            en: 'True, Saturday at 15:00 in the big hall is much more welcoming! Should we charge a 5-euro entry fee for coffee and cake to cover costs?',
            ne: 'ठीकै हो, शनिबार दिउँसो ३ बजे ठूलो हल धेरै स्वागतयोग्य हुन्छ! खर्च धान्न कफी र केकको ५ युरो प्रवेश शुल्क राखौँ कि?',
          },
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Gute Idee mit der freiwilligen Spendenkasse! Wie machen wir am besten Werbung im Viertel, damit möglichst viele neue Nachbarn kommen?',
            en: 'Great idea with the voluntary donation box! What’s the best way to advertise in the neighborhood so lots of new neighbors come?',
            ne: 'स्वैच्छिक दान बाकस राख्ने विचार एकदम राम्रो छ! टोलका धेरै नयाँ छिमेकी आऊन् भनेर प्रचार कसरी गर्ने त?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super, dass wir zusammen den Nachmittag im Sprachcafé planen. Ich dachte, wir machen es am Sonntagmorgen um neun Uhr im kleinen Büro im ersten Stock. Was meinst du?',
            marks: [
              ['Sonntagmorgen um neun Uhr', 'trap'],
              ['im kleinen Büro', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Tobias! Sonntagmorgen um neun schlafen viele noch aus, und das kleine Büro ist schnell zu eng, wenn zwanzig Leute kommen. Wie wäre es stattdessen mit Samstagnachmittag von fünfzehn bis halb sechs im großen Saal im Erdgeschoss? Dort kommen auch Familien mit Kinderwagen barrierefrei hinein.',
            marks: [
              ['Wie wäre es stattdessen mit Samstagnachmittag von fünfzehn bis halb sechs im großen Saal im Erdgeschoss?', 'answer'],
              ['auch Familien mit Kinderwagen barrierefrei hinein.', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Da hast du völlig recht, der große Saal am Samstag ist viel besser! Sollen wir für Getränke und Snacks fünf Euro Eintritt nehmen, damit wir alles finanzieren können?',
            marks: [
              ['fünf Euro Eintritt nehmen', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ein fester Eintritt schreckt vielleicht Menschen mit wenig Geld ab. Ich fände es schöner, wenn Tee, Kaffee und Wasser kostenlos sind und wir einfach eine kleine freiwillige Spendenbox neben selbst gebackenem Kuchen aufstellen. Das Bürgerhaus unterstützt uns bestimmt mit Kaffee und Bechern.',
            marks: [
              ['Ich fände es schöner, wenn Tee, Kaffee und Wasser kostenlos sind', 'answer'],
              ['eine kleine freiwillige Spendenbox neben selbst gebackenem Kuchen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Super Kompromiss! Und was tun wir, damit sich neue Gäste am Anfang nicht schüchtern fühlen? Und wie erfahren die Leute im Viertel überhaupt von unserem Treffen?',
            marks: [
              ['nicht schüchtern fühlen', 'clue'],
              ['wie erfahren die Leute im Viertel', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Gegen die Schüchternheit helfen einfache Namensschilder, auf denen jeder seine Wunschsprachen notiert, plus bunte Fragekarten auf den Tischen – zum Beispiel über Lieblingsgerichte oder Ausflugstipps. Ich gestalte morgen einfache Plakate in mehreren Sprachen und bringe Tee sowie die Karten mit. Könntest du den großen Saal reservieren und die Plakate in der Bäckerei, in der Bibliothek und in der Nachbarschaftsgruppe teilen?',
            marks: [
              ['einfache Namensschilder', 'answer'],
              ['bunte Fragekarten auf den Tischen', 'answer'],
              ['Ich gestalte morgen einfache Plakate in mehreren Sprachen und bringe Tee sowie die Karten mit.', 'answer'],
              ['Könntest du den großen Saal reservieren', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Examiners look for active teamwork: politely counter two weak proposals (Sunday 9 a.m. in a tiny office; a 5 € fee) with clear reasons, offer practical alternatives, and end with an exact split of tasks.',
          ne: 'परीक्षकले साँचो सहकार्य हेर्छन्: साथीका दुई कमजोर प्रस्तावमा शिष्ट कारणसहित राम्रो विकल्प दिनुहोस् र अन्त्यमा कसले के गर्ने स्पष्ट बाँडफाँड गर्नुहोस्।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Ein Thema präsentieren (5 Folien · 15 Min. Prep · ~3 Min.)
      // -----------------------------------------------------------------------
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
        promptTitle: 'Ehrenamtliches Engagement – warum ist freiwillige Hilfe heute wichtig?',
        directionsDe:
          'Bereiten Sie in 15 Minuten eine kurze Präsentation (ca. 3 Minuten) mithilfe der fünf Folien vor. Notieren Sie nur Stichwörter und sprechen Sie im Prüfungsgespräch möglichst frei zu Ihrem Partner und den Prüfenden.',
        cards: [
          {
            head: 'Thema & Aufbau',
            prompt: 'Begrüßen Sie die Zuhörer, stellen Sie Ihr Thema vor und nennen Sie kurz den Aufbau.',
            cue: 'Begrüßung · Warum Ehrenamt? · 4 Punkte',
          },
          {
            head: 'Meine persönlichen Erfahrungen',
            prompt: 'Wo haben Sie selbst schon einmal freiwillig geholfen und wie war das?',
            cue: 'Spendenlauf · Sprachtandem-Café · neue Kontakte',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Welche Formen von freiwilliger Hilfe und Nachbarschaftshilfe gibt es in Nepal?',
            cue: 'Kathmandu: Jugendclubs, Fluss- & Tempelreinigung · Dörfer: Nachbarschaftshilfe „Parma“',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Welche wichtigen Vorteile und möglichen Nachteile hat ehrenamtliche Arbeit?',
            cue: 'Vorteile: Teamgeist & neue Fähigkeiten · Nachteile: Zeitdruck neben Studium/Beruf',
          },
          {
            head: 'Meinung & Abschluss',
            prompt: 'Fassen Sie Ihre persönliche Meinung zusammen, danken Sie und laden Sie zu Fragen ein.',
            cue: 'Schon 2 Stunden pro Woche zählen · Dank · „Haben Sie noch Fragen?“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Wir kommen nun zu Teil zwei. Bitte präsentieren Sie Ihr Thema „Ehrenamtliches Engagement“. Sie haben ungefähr drei Minuten Zeit.',
            en: 'We now move to Part 2. Please present your topic "Voluntary engagement". You have about three minutes.',
            ne: 'अब हामी भाग २ मा जान्छौँ। कृपया आफ्नो विषय "स्वयंसेवी संलग्नता" प्रस्तुत गर्नुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Schauen Sie gern kurz auf Ihre Stichwörter, aber sprechen Sie möglichst frei zu uns beiden. Bitte legen Sie los!',
            en: 'Feel free to glance at your notes, but try to speak freely to both of us. Please go ahead!',
            ne: 'छोटो नोट हेर्न सक्नुहुन्छ, तर हामी दुवैतिर हेरेर सकेसम्म खुलेर बोल्नुहोस्। सुरु गर्नुहोस्!',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Heute möchte ich über das Thema „Ehrenamtliches Engagement – warum ist freiwillige Hilfe heute wichtig?“ sprechen. Zuerst erzähle ich kurz von meinen eigenen Erfahrungen. Danach stelle ich die Situation in meinem Heimatland Nepal vor, beleuchte wichtige Vor- und Nachteile und komme zum Schluss zu meiner eigenen Meinung.',
            marks: [
              ['Heute möchte ich über das Thema', 'clue'],
              ['Zuerst erzähle ich kurz von meinen eigenen Erfahrungen.', 'clue'],
              ['Situation in meinem Heimatland Nepal', 'answer'],
              ['zum Schluss zu meiner eigenen Meinung.', 'clue'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Was meine persönlichen Erfahrungen angeht, habe ich vor Kurzem zum ersten Mal in Deutschland bei einem Spendenlauf mitgemacht und besuche regelmäßig ein ehrenamtliches Sprachcafé. Dort habe ich gemerkt, wie schnell man in einer fremden Stadt Anschluss findet, wenn man gemeinsam anpackt – man übt nicht nur Deutsch, sondern fühlt sich sofort als echter Teil der Gemeinschaft.',
            marks: [
              ['Was meine persönlichen Erfahrungen angeht,', 'clue'],
              ['bei einem Spendenlauf mitgemacht und besuche regelmäßig ein ehrenamtliches Sprachcafé.', 'answer'],
              ['fühlt sich sofort als echter Teil der Gemeinschaft.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal hat gegenseitige Hilfe eine sehr lange Tradition, auch wenn sie oft weniger formal in Vereinen organisiert ist als in Deutschland. Auf dem Land helfen sich Nachbarn traditionell beim Ernten oder Hausbau gegenseitig – dieses System heißt bei uns „Parma“. In Städten wie Kathmandu gründen außerdem immer mehr junge Menschen freiwillige Jugendclubs, die am Samstagmorgen gemeinsam Flussufer und Tempelplätze reinigen, jüngeren Kindern kostenlose Nachhilfe geben oder nach Überschwemmungen schnell Hilfsgüter verteilen.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['helfen sich Nachbarn traditionell beim Ernten oder Hausbau gegenseitig', 'answer'],
              ['gründen außerdem immer mehr junge Menschen freiwillige Jugendclubs, die am Samstagmorgen gemeinsam Flussufer und Tempelplätze reinigen', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Natürlich bringt freiwilliges Engagement sowohl Vorteile als auch Herausforderungen mit sich. Ein großer Vorteil ist, dass man wertvolle soziale Fähigkeiten lernt, Verantwortung übernimmt und Menschen aus ganz anderen Generationen kennenlernt – etwa wenn Jugendliche Senioren am Smartphone helfen. Ein möglicher Nachteil ist jedoch der Zeitdruck neben Studium oder Vollzeitjob: Wer zu viele Aufgaben gleichzeitig übernimmt, fühlt sich manchmal überfordert, zumal man für die Arbeit kein Geld bekommt.',
            marks: [
              ['Ein großer Vorteil ist,', 'clue'],
              ['wertvolle soziale Fähigkeiten lernt, Verantwortung übernimmt und Menschen aus ganz anderen Generationen kennenlernt', 'answer'],
              ['Ein möglicher Nachteil ist jedoch der Zeitdruck neben Studium oder Vollzeitjob:', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach bleibt freiwilliges Engagement für eine lebendige Gesellschaft absolut unverzichtbar, weil der Staat nicht jede menschliche Begegnung ersetzen kann. Niemand muss dafür jeden Tag frei haben – schon zwei verlässliche Stunden pro Woche im Tierheim, im Sprachcafé oder beim Seniorentreff machen einen spürbaren Unterschied. Damit bin ich am Ende meines Vortrags. Vielen Dank fürs Zuhören! Haben Sie noch Fragen?',
            marks: [
              ['Meiner Meinung nach bleibt freiwilliges Engagement für eine lebendige Gesellschaft absolut unverzichtbar,', 'answer'],
              ['schon zwei verlässliche Stunden pro Woche', 'answer'],
              ['Vielen Dank fürs Zuhören! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Spend roughly 35 seconds per slide so you finish calmly within 3 minutes. Connect each slide with clean signposts ("Was meine persönlichen Erfahrungen angeht…", "In meinem Heimatland Nepal…", "Ein möglicher Nachteil ist jedoch…") and make real eye contact.',
          ne: 'हरेक स्लाइडमा करिब ३५ सेकेन्डको सन्तुलन राखेर ३ मिनेटमै आरामले सक्नुहोस्। स्लाइड बदल्दा स्पष्ट जोड्ने वाक्य प्रयोग गर्नुहोस् र साथी तथा परीक्षक दुवैतिर हेरेर बोल्नुहोस्।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 3 · Über ein Thema sprechen (Feedback & Fragen · ~2 Min.)
      // -----------------------------------------------------------------------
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
        promptTitle: 'Rückmeldung geben, nachfragen und spontan antworten',
        directionsDe:
          'Nach Ihrer Präsentation antworten Sie spontan auf Rückfragen Ihres Partners und des Prüfers. Anschließend geben Sie eine kurze, konkrete Rückmeldung zur Präsentation Ihres Partners (Thema: „Ein Freiwilliges Soziales Jahr im Tierheim“) und stellen ihm eine passende Frage.',
        cards: [
          {
            head: '1. Spontan auf Rückfragen antworten',
            prompt: 'Reagieren Sie natürlich auf die Fragen Ihres Partners und des Prüfers mit einem konkreten Gedanken.',
            cue: '„Vielen Dank für deine Frage! Ich denke, dass …“',
          },
          {
            head: '2. Rückmeldung & Frage zum Partnervortrag',
            prompt: 'Nennen Sie ein konkretes Detail, das Ihnen bei Tobias gefallen hat, und fragen Sie interessiert nach.',
            cue: '„Dein Vortrag hat mir gut gefallen, besonders … Mich würde noch interessieren, …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Vielen Dank für deinen tollen Vortrag, Lakshmi! Besonders spannend fand ich das Beispiel aus Nepal mit den Jugendclubs in Kathmandu. Wie schaffst du es persönlich, neben deinem Deutschkurs genug Zeit fürs Ehrenamt zu finden?',
            en: 'Thanks for your great talk, Lakshmi! I found the example from Nepal about the youth clubs in Kathmandu especially interesting. How do you personally manage to find enough time for volunteering alongside your German course?',
            ne: 'राम्रो प्रस्तुतिको लागि धन्यवाद लक्ष्मी! काठमाडौँका युवा क्लबको उदाहरण एकदम रोचक लाग्यो। जर्मन कोर्ससँगै स्वयंसेवाको समय कसरी मिलाउँछ्यौ?',
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Danke, Frau Shrestha! Glauben Sie, dass Firmen ihren Angestellten einmal im Jahr einen bezahlten freien Tag für freiwillige Arbeit schenken sollten?',
            en: 'Thank you, Ms. Shrestha! Do you think companies should give employees one paid day off per year for voluntary work?',
            ne: 'धन्यवाद, सुश्री श्रेष्ठ! के कम्पनीहरूले कर्मचारीलाई वर्षमा एक दिन स्वयंसेवाको लागि तलबसहित बिदा दिनुपर्छ जस्तो तपाईंलाई लाग्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Vielen Dank für deinen tollen Vortrag, Lakshmi! Besonders spannend fand ich das Beispiel aus Nepal mit den Jugendclubs in Kathmandu. Wie schaffst du es persönlich, neben deinem Deutschkurs genug Zeit fürs Ehrenamt zu finden?',
            marks: [
              ['genug Zeit fürs Ehrenamt zu finden?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Danke für dein freundliches Feedback, Tobias! Ich plane mir dafür ganz bewusst einen festen Abend pro Woche ein, genau wie einen wichtigen Kurs. Weil mir das Sprachcafé gleichzeitig beim Deutschsprechen hilft, fühlt es sich für mich gar nicht nach Stress an, sondern eher wie eine schöne Pause vom Lernen.',
            marks: [
              ['Danke für dein freundliches Feedback', 'clue'],
              ['einen festen Abend pro Woche ein', 'answer'],
              ['fühlt es sich für mich gar nicht nach Stress an, sondern eher wie eine schöne Pause vom Lernen.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Und zu Ihrer Frage: Ja, das fände ich eine hervorragende Idee! Wenn Betriebe einmal im Jahr einen bezahlten Tag für ein gemeinsames Sozialprojekt freigeben, probieren auch Mitarbeiter ein Ehrenamt aus, die im stressigen Berufsalltag sonst nie dazu kommen – und gleichzeitig stärkt so ein Tag den Teamgeist in der Firma.',
            marks: [
              ['das fände ich eine hervorragende Idee!', 'answer'],
              ['stärkt so ein Tag den Teamgeist in der Firma.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tobias, deine Präsentation über das FSJ im Tierheim fand ich übrigens richtig lebendig und gut verständlich! Besonders beeindruckt hat mich deine ehrliche Schilderung, dass die Arbeit nicht nur aus Streicheln, sondern auch aus viel Putzen bei jedem Wetter besteht. Mich würde noch interessieren: Würdest du jungen Leuten, die noch nie eigene Haustiere hatten, trotzdem zu einem FSJ im Tierheim raten?',
            marks: [
              ['richtig lebendig und gut verständlich!', 'clue'],
              ['dass die Arbeit nicht nur aus Streicheln, sondern auch aus viel Putzen bei jedem Wetter besteht.', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['trotzdem zu einem FSJ im Tierheim raten?', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Go beyond generic praise like "Dein Vortrag war super." Point to ONE specific detail from your partner’s slides ("nicht nur aus Streicheln, sondern auch aus viel Putzen") and ask a genuine follow-up question that invites an opinion.',
          ne: '"Dein Vortrag war super" मात्र भनेर नरोक्नुहोस्। साथीको प्रस्तुतिबाट मन परेको एउटा ठोस बुँदा नाम लिएर प्रशंसा गर्नुहोस् र विचार माग्ने खुला प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_15
