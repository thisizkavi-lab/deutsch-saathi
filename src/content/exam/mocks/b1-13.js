// Goethe-Zertifikat B1 — Full Official-Length Examination (Übungssatz 13)
// Theme: Technik & Alltag (digital public offices, e-bike subscriptions, smart meters, smartphone-free evenings, online password safety)
// 100% original exam-calibrated B1 German (post-1996 Duden ß/ss) with forensic EN + Kathmandu NE decoding.

export const MOCK_B1_13 = {
  id: 'b1-13',
  level: 'b1',
  title: 'Übungssatz 13 · Technik & Alltag',

  hoeren: {
    minutes: 40,
    transferMin: 5,
    parts: [
      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 1 · Fünf kurze Texte (2×, Items 1–10)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Fünf kurze Texte',
        plays: 2,
        preReadSec: 15,
        directionsDe:
          'In diesem Prüfungsteil hören Sie fünf kurze Alltagstexte, jeweils zweimal. Prüfen Sie zu jedem Text zuerst die Aussage (Richtig oder Falsch) und wählen Sie danach die passende Lösung a, b oder c.',
        beispiel: [
          {
            num: '0',
            format: 'rf',
            prompt: 'Am Bahnhof in Regensburg stehen seit dieser Woche neue digitale Fahrkartenautomaten.',
            answer: 'Richtig',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Wie können Fahrgäste an den neuen Automaten bezahlen?',
            options: [
              { key: 'a', label: 'a', text: 'Ausschließlich mit Münzen.' },
              { key: 'b', label: 'b', text: 'Mit Karte oder Smartphone.' },
              { key: 'c', label: 'c', text: 'Nur über ein monatliches Abo.' },
            ],
            answer: 'b',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Bettina König (Bürgeramt Hannover-Nord)',
                gender: 'female',
                de: 'Guten Tag, Herr Demir, hier spricht Bettina König vom Bürgeramt Hannover-Nord. Ich rufe wegen Ihres Termins für den neuen Reisepass an.',
                marks: [['Bürgeramt Hannover-Nord', 'clue'], ['neuen Reisepass', 'clue']],
              },
              {
                speaker: 'Bettina König (Bürgeramt Hannover-Nord)',
                gender: 'female',
                de: 'Ihr Termin am Dienstag um zehn Uhr fünfzehn musste leider verschoben werden; wir haben für Sie jetzt Donnerstag um vierzehn Uhr dreißig in Raum zweihundertvier reserviert. Wichtig für den Besuch: Papierfotos nehmen wir leider nicht mehr an, sondern nur noch digitale Bilder mit QR-Code aus einem Fotostudio oder direkt vom Automaten in unserem Eingangsbereich.',
                marks: [
                  ['Dienstag um zehn Uhr fünfzehn musste leider verschoben werden', 'trap'],
                  ['Donnerstag um vierzehn Uhr dreißig', 'clue'],
                  ['Papierfotos nehmen wir leider nicht mehr an, sondern nur noch digitale Bilder mit QR-Code', 'answer'],
                ],
              },
              {
                speaker: 'Bettina König (Bürgeramt Hannover-Nord)',
                gender: 'female',
                de: 'Ein gedrucktes Formular müssen Sie zu Hause nicht ausfüllen, das erledigen wir gemeinsam am Bildschirm. Bitte denken Sie auch daran, dass wir an der Kasse kein Bargeld annehmen – bringen Sie einfach Ihre Bankkarte mit. Bis Donnerstag!',
                marks: [
                  ['gedrucktes Formular müssen Sie zu Hause nicht ausfüllen', 'trap'],
                  ['an der Kasse kein Bargeld annehmen', 'trap'],
                  ['bringen Sie einfach Ihre Bankkarte mit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Herr Demir muss am Donnerstag gedruckte Passfotos auf Papier mitbringen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Neue Regel („nicht mehr … sondern nur noch“)',
                  en: 'Rule change ("no longer ... only")',
                  ne: 'नयाँ नियम ("अब होइन… केवल यो मात्र")',
                },
                evidence: 'Papierfotos nehmen wir leider nicht mehr an, sondern nur noch digitale Bilder mit QR-Code aus einem Fotostudio oder direkt vom Automaten in unserem Eingangsbereich.',
                explain: {
                  en: 'She clearly says paper photos are no longer accepted ("nicht mehr an"). Only digital QR-code photos from a studio or the foyer booth are allowed.',
                  ne: 'उनले कागजमा प्रिन्ट गरिएका फोटो अब लिइँदैन ("nicht mehr an") र क्यूआर कोड भएको डिजिटल फोटो मात्र चल्छ भनिन्। त्यसैले उत्तर Falsch हो।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wie soll Herr Demir die Gebühr im Bürgeramt bezahlen?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit Bargeld direkt am Schalter.' },
                  { key: 'b', label: 'b', text: 'Vorab per Überweisung von zu Hause.' },
                  { key: 'c', label: 'c', text: 'Mit seiner Bankkarte vor Ort.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneintes Stichwort („kein Bargeld“)',
                  en: 'Negated keyword trap ("no cash")',
                  ne: 'नकार शब्दको जाल ("नगद नचल्ने")',
                },
                evidence: 'Bitte denken Sie auch daran, dass wir an der Kasse kein Bargeld annehmen – bringen Sie einfach Ihre Bankkarte mit.',
                explain: {
                  en: 'Cash is explicitly refused ("kein Bargeld", killing a), and bank transfer from home is never mentioned (b). He should bring his bank card to pay on site (c).',
                  ne: 'काउन्टरमा नगद चल्दैन भनिएको छ (a गलत) र घरबाट बैंक ट्रान्सफरको कुरा छैन (b गलत)। उनले आफ्नो बैंक कार्ड लिएर आउनुपर्छ (c सही)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Svenja Krüger (Kundin)',
                gender: 'female',
                de: 'Guten Tag! Ich interessiere mich für Ihr monatliches E-Bike-Abo hier in Lübeck. Welche Kosten kommen da genau auf mich zu?',
                marks: [['monatliches E-Bike-Abo', 'clue']],
              },
              {
                speaker: 'Philipp Schröder (RadAbo Lübeck)',
                gender: 'male',
                de: 'Hallo, Frau Krüger! Unser Stadtrad kostet neunundfünfzig Euro pro Monat und lässt sich nach dem ersten Monat flexibel kündigen. In den neunundfünfzig Euro im Monat sind das stabile Schloss, die Diebstahlversicherung und alle normalen Reparaturen bereits drin.',
                marks: [
                  ['In den neunundfünfzig Euro im Monat sind das stabile Schloss, die Diebstahlversicherung und alle normalen Reparaturen bereits drin.', 'answer'],
                ],
              },
              {
                speaker: 'Svenja Krüger (Kundin)',
                gender: 'female',
                de: 'Super, und wie bekomme ich das Fahrrad? Bringen Sie es mir nach Hause?',
                marks: [['nach Hause', 'trap']],
              },
              {
                speaker: 'Philipp Schröder (RadAbo Lübeck)',
                gender: 'male',
                de: 'Das können wir gern machen, die Lieferung bis vor die Haustür kostet einmalig fünfundzwanzig Euro. Wenn Sie es direkt in unserer Filiale am Hauptbahnhof abholen, zahlen Sie dafür keinen Cent.',
                marks: [
                  ['Lieferung bis vor die Haustür kostet einmalig fünfundzwanzig Euro', 'trap'],
                  ['Filiale am Hauptbahnhof abholen, zahlen Sie dafür keinen Cent', 'clue'],
                ],
              },
              {
                speaker: 'Svenja Krüger (Kundin)',
                gender: 'female',
                de: 'Dann spare ich mir das Geld lieber und hole das Rad am Freitag selbst bei Ihnen am Hauptbahnhof ab.',
                marks: [['hole das Rad am Freitag selbst bei Ihnen am Hauptbahnhof ab', 'answer']],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Im monatlichen Preis für das E-Bike-Abo sind Reparaturen und Diebstahlschutz enthalten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Inklusiv-Aufzählung genau prüfen',
                  en: 'Included-items check',
                  ne: 'मासिक शुल्कमा के–के पर्छ भन्ने जाँच',
                },
                evidence: 'In den neunundfünfzig Euro im Monat sind das stabile Schloss, die Diebstahlversicherung und alle normalen Reparaturen bereits drin.',
                explain: {
                  en: 'The 59-euro monthly fee already covers the lock, theft insurance ("Diebstahlversicherung"), and all standard repairs.',
                  ne: 'मासिक ५९ युरोमै बलियो ताला, चोरी बीमा र सामान्य मर्मत सबै समावेश छ भनिएको छ। त्यसैले उत्तर Richtig हो।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wie möchte Frau Krüger ihr neues E-Bike bekommen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie holt es kostenlos in der Filiale am Hauptbahnhof ab.' },
                  { key: 'b', label: 'b', text: 'Sie lässt es sich für fünfundzwanzig Euro nach Hause liefern.' },
                  { key: 'c', label: 'c', text: 'Sie übernimmt es von einer Freundin am Ende des Monats.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Angebot vs. endgültige Entscheidung',
                  en: 'Two options vs. final decision',
                  ne: 'दुई विकल्पमध्ये ग्राहकको अन्तिम छनोट',
                },
                evidence: 'Dann spare ich mir das Geld lieber und hole das Rad am Freitag selbst bei Ihnen am Hauptbahnhof ab.',
                explain: {
                  en: 'Home delivery for 25 € is offered (trap b), but Frau Krüger decides to save the money and pick up the bike herself for free at the main train station branch (a).',
                  ne: '२५ युरोमा घरमै पुर्‍याइदिने विकल्प भए पनि उनले पैसा बचाउन मुख्य स्टेसनको शाखाबाट आफैँ सित्तैमा लिन जाने निधो गरिन् (a सही)।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Anja Vogel (Moderatorin, Radio Erfurt)',
                gender: 'female',
                de: 'In unserem Alltagstipp geht es heute um sichere Passwörter im Internet. Bei uns im Studio ist IT-Berater Dominik Baumann. Herr Baumann, reicht ein langes, kompliziertes Passwort, das ich überall eintrage?',
                marks: [['überall eintrage', 'trap']],
              },
              {
                speaker: 'Dominik Baumann (IT-Berater)',
                gender: 'male',
                de: 'Leider nein! Selbst ein sehr langes Passwort schützt kaum, wenn man es bei mehreren Diensten gleichzeitig nutzt. Wird ein kleiner Online-Shop gehackt, probieren Betrüger genau diese Kombination sofort bei Ihrer E-Mail-Adresse und beim Online-Banking aus.',
                marks: [
                  ['Selbst ein sehr langes Passwort schützt kaum, wenn man es bei mehreren Diensten gleichzeitig nutzt.', 'answer'],
                ],
              },
              {
                speaker: 'Dominik Baumann (IT-Berater)',
                gender: 'male',
                de: 'Besser ist ein kostenloser Passwort-Manager, der für jede Seite ein eigenes Passwort speichert. Und schalten Sie unbedingt die Zwei-Faktor-Anmeldung ein: Selbst wenn jemand Ihr Passwort stiehlt, kommt er ohne den einmaligen Bestätigungscode auf Ihrem Handy nicht in das Konto.',
                marks: [
                  ['kostenloser Passwort-Manager', 'clue'],
                  ['Selbst wenn jemand Ihr Passwort stiehlt, kommt er ohne den einmaligen Bestätigungscode auf Ihrem Handy nicht in das Konto.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Der Experte empfiehlt, ein besonders langes Passwort für alle wichtigen Konten zu verwenden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Frage-Köder wird sofort verneint („Leider nein!“)',
                  en: 'Host’s guess rejected right away',
                  ne: 'प्रस्तोताको अनुमान तुरुन्त अस्वीकार ("Leider nein!")',
                },
                evidence: 'Selbst ein sehr langes Passwort schützt kaum, wenn man es bei mehreren Diensten gleichzeitig nutzt.',
                explain: {
                  en: 'He warns against reusing even a very long password across multiple sites, and instead recommends a separate password for every account via a password manager.',
                  ne: 'लामो पासवर्ड नै भए पनि धेरै ठाउँमा एउटै प्रयोग गर्दा सुरक्षित हुँदैन र हरेक खाताको छुट्टै पासवर्ड राख्नुपर्छ भनेका छन्। त्यसैले Falsch हो।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Welchen Vorteil hat laut Herrn Baumann die Zwei-Faktor-Anmeldung?',
                options: [
                  { key: 'a', label: 'a', text: 'Man muss sich überhaupt keine Passwörter mehr merken.' },
                  { key: 'b', label: 'b', text: 'Fremde kommen selbst mit gestohlenem Passwort ohne Zusatzcode nicht ins Konto.' },
                  { key: 'c', label: 'c', text: 'Alte Konten werden automatisch gelöscht, wenn man sie nicht braucht.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Konkrete Erklärung erkennen',
                  en: 'Direct paraphrase of safety benefit',
                  ne: 'सुरक्षा फाइदाको सीधा अर्थ मिलान',
                },
                evidence: 'Selbst wenn jemand Ihr Passwort stiehlt, kommt er ohne den einmaligen Bestätigungscode auf Ihrem Handy nicht in das Konto.',
                explain: {
                  en: 'Two-factor login adds a one-time phone code, so even someone who steals your password cannot enter your account (b).',
                  ne: 'कसैले पासवर्ड चोरे पनि फोनमा आउने एकपटकको कोडबिना खाता खोल्न सक्दैन भन्ने कुरा (b) सँग ठ्याक्क मिल्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Heike Lorenz (Mieterin)',
                gender: 'female',
                de: 'Hallo! Sie sind der Techniker von den Stadtwerken für den neuen intelligenten Stromzähler, stimmt’s? Ich arbeite heute im Homeoffice – fällt der Strom jetzt wirklich drei Stunden lang aus?',
                marks: [['drei Stunden lang aus', 'trap']],
              },
              {
                speaker: 'Tarik Özdemir (Techniker, Stadtwerke Mannheim)',
                gender: 'male',
                de: 'Guten Morgen, Frau Lorenz! Keine Sorge, der Strom ist beim Tausch nur ungefähr fünfzehn Minuten weg, und zwar zwischen halb zehn und zehn Uhr. Speichern Sie einfach vorher Ihre Dateien am Laptop.',
                marks: [
                  ['nur ungefähr fünfzehn Minuten weg', 'answer'],
                  ['zwischen halb zehn und zehn Uhr', 'clue'],
                ],
              },
              {
                speaker: 'Heike Lorenz (Mieterin)',
                gender: 'female',
                de: 'Ach, fünfzehn Minuten sind ja gar kein Problem! Muss ich Ihnen heute direkt etwas für den Einbau bezahlen?',
                marks: [['für den Einbau bezahlen', 'trap']],
              },
              {
                speaker: 'Tarik Özdemir (Techniker, Stadtwerke Mannheim)',
                gender: 'male',
                de: 'Nein, an mich zahlen Sie gar nichts. Der Wechsel läuft ganz normal über Ihren Stromvertrag. Und das Praktische für Sie: Sobald der Zähler aktiv ist, sehen Sie Ihren Verbrauch sogar stundengenau in unserer kostenlosen App und nicht erst einmal im Jahr auf der Rechnung.',
                marks: [
                  ['an mich zahlen Sie gar nichts', 'trap'],
                  ['sehen Sie Ihren Verbrauch sogar stundengenau in unserer kostenlosen App', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Wegen des Zählerwechsels fällt der Strom in der Wohnung drei Stunden lang aus.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Befürchtung vs. tatsächliche Dauer (3 Std. vs. 15 Min.)',
                  en: 'Worry vs. real duration (3 hours vs. 15 minutes)',
                  ne: 'शङ्का बनाम वास्तविक समय (३ घण्टा कि १५ मिनेट)',
                },
                evidence: 'Keine Sorge, der Strom ist beim Tausch nur ungefähr fünfzehn Minuten weg, und zwar zwischen halb zehn und zehn Uhr.',
                explain: {
                  en: 'Three hours is only Frau Lorenz’s worry. The technician reassures her that power will be off for just about 15 minutes.',
                  ne: 'तीन घण्टा बिजुली जान्छ कि भन्ने त हेइकेको चिन्ता मात्र थियो। प्राविधिकले करिब १५ मिनेट मात्र बत्ती जाने बताए, त्यसैले Falsch हो।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Was ändert sich für Frau Lorenz nach dem Einbau des neuen Zählers?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie muss einmalig hundert Euro direkt an den Techniker bezahlen.' },
                  { key: 'b', label: 'b', text: 'Sie bekommt ihre Stromrechnung künftig nur noch alle zwei Jahre.' },
                  { key: 'c', label: 'c', text: 'Sie kann ihren Stromverbrauch jederzeit genau in einer App verfolgen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinte Kosten + neuer Vorteil am Schluss',
                  en: 'Negated fee + real new benefit at the end',
                  ne: 'अन्त्यतिर बताइएको नयाँ सुविधा',
                },
                evidence: 'Sobald der Zähler aktiv ist, sehen Sie Ihren Verbrauch sogar stundengenau in unserer kostenlosen App und nicht erst einmal im Jahr auf der Rechnung.',
                explain: {
                  en: 'She pays nothing directly to the technician (ruling out a), and yearly bills aren’t changed to every two years (b). She can now track hourly electricity usage in the free app (c).',
                  ne: 'प्राविधिकलाई पैसा तिर्नुपर्दैन (a गलत) र दुई वर्षमा बिल आउने कुरा पनि छैन (b गलत)। नयाँ मिटरपछि निःशुल्क एपमा घण्टा–घण्टाको बिजुली खपत हेर्न मिल्छ (c सही)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Bastian Köhler',
                gender: 'male',
                de: 'Hi Meike, hier ist Bastian! Ich freue mich total, dass du am Freitag zu unserem ersten smartphonefreien Abend in unsere WG nach Potsdam kommst.',
                marks: [['smartphonefreien Abend', 'clue']],
              },
              {
                speaker: 'Bastian Köhler',
                gender: 'male',
                de: 'Nur damit du Bescheid weißt, wie wir das machen: Am Eingang legen alle ihre Handys für drei Stunden in eine kleine Holzkiste im Flur. Wer einen wichtigen Anruf erwartet, lässt den Klingelton leise an, sonst schauen wir einfach gar nicht auf den Bildschirm.',
                marks: [
                  ['Am Eingang legen alle ihre Handys für drei Stunden in eine kleine Holzkiste im Flur.', 'answer'],
                ],
              },
              {
                speaker: 'Bastian Köhler',
                gender: 'male',
                de: 'Eigentlich wollten wir auf der Terrasse sitzen, aber abends ist es schon ziemlich kühl, deshalb bleiben wir gemütlich im Wohnzimmer. Getränke und Knabbereien habe ich schon eingekauft, aber bring doch bitte dein schnelles Kartenspiel mit. Bis Freitag um sieben!',
                marks: [
                  ['auf der Terrasse sitzen', 'trap'],
                  ['Getränke und Knabbereien habe ich schon eingekauft', 'trap'],
                  ['bring doch bitte dein schnelles Kartenspiel mit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Bei dem Abend in Bastians WG legen die Gäste ihre Handys in eine Kiste im Flur.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Direkte Regelbeschreibung',
                  en: 'Direct house-rule match',
                  ne: 'कार्यक्रमको नियमको सीधा मिलान',
                },
                evidence: 'Am Eingang legen alle ihre Handys für drei Stunden in eine kleine Holzkiste im Flur.',
                explain: {
                  en: 'Bastian explains clearly that everyone puts their phone in a small wooden box in the hallway for three hours upon arrival.',
                  ne: 'प्रवेशद्वारमै सबैले तीन घण्टाका लागि आफ्नो फोन करिडोर (Flur) को काठको बाकसमा राख्छन् भनिएको छ। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was soll Meike am Freitagabend mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein kleines Kartenspiel für die Runde.' },
                  { key: 'b', label: 'b', text: 'Getränke und salzige Snacks.' },
                  { key: 'c', label: 'c', text: 'Eine warme Decke für die Terrasse.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Bereits erledigt vs. offene Bitte („aber bring doch bitte …“)',
                  en: 'Already bought vs. actual request',
                  ne: 'पहिले नै किनिसकेको बनाम ल्याइदिन अनुरोध गरिएको कुरा',
                },
                evidence: 'Getränke und Knabbereien habe ich schon eingekauft, aber bring doch bitte dein schnelles Kartenspiel mit.',
                explain: {
                  en: 'Bastian already bought drinks and snacks (ruling out b), and they moved indoors off the terrace (c). He specifically asks Meike to bring her quick card game (a).',
                  ne: 'पिउने कुरा र खाजा बास्टियानले किनिसकेका छन् (b गलत) र बार्दलीमा नबस्ने भएकाले ब्ल्याङ्केट चाहिँदैन (c गलत)। उनले तासको खेल (Kartenspiel) ल्याउन भनेका छन् (a सही)।',
                },
              },
            ],
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 2 · Information / Führung (1×, Items 11–15)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Information / Führung',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören nun eine Einführung bei einer Führung durch das neue „Haus der digitalen Stadt“ in Karlsruhe. Diesen Text hören Sie nur einmal. Entscheiden Sie während des Hörens, welche Lösung a, b oder c richtig ist.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange dauert der geführte Rundgang durch das Zentrum?',
          options: [
            { key: 'a', label: 'a', text: 'Ungefähr zwanzig Minuten.' },
            { key: 'b', label: 'b', text: 'Etwa fünfundvierzig Minuten.' },
            { key: 'c', label: 'c', text: 'Fast zwei Stunden.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Führung im Haus der digitalen Stadt',
            turns: [
              {
                speaker: 'Kerstin Albers (Zentrumsleiterin)',
                gender: 'female',
                de: 'Herzlich willkommen im „Haus der digitalen Stadt“ hier in Karlsruhe! Mein Name ist Kerstin Albers, und ich führe Sie in den nächsten etwa fünfundvierzig Minuten durch unsere vier Stationen in diesem ehemaligen Postgebäude.',
                marks: [['etwa fünfundvierzig Minuten', 'clue'], ['ehemaligen Postgebäude', 'clue']],
              },
              {
                speaker: 'Kerstin Albers (Zentrumsleiterin)',
                gender: 'female',
                de: 'Gleich hier vorne links sehen Sie unsere erste Station, das digitale Bürgeramt mit sechs Selbstbedienungs-Terminals. Viele denken, man brauche dafür besondere Computerkenntnisse. Tatsächlich stehen hier immer Mitarbeitende bereit, sodass Sie eine Meldebescheinigung oder einen neuen Ausweis in zehn Minuten erledigen können, ohne wochenlang auf einen klassischen Schaltertermin zu warten.',
                marks: [
                  ['besondere Computerkenntnisse', 'trap'],
                  ['stehen hier immer Mitarbeitende bereit, sodass Sie eine Meldebescheinigung oder einen neuen Ausweis in zehn Minuten erledigen können, ohne wochenlang auf einen klassischen Schaltertermin zu warten.', 'answer'],
                ],
              },
              {
                speaker: 'Kerstin Albers (Zentrumsleiterin)',
                gender: 'female',
                de: 'Wenn Sie durch die Glastür in den Innenhof schauen, entdecken Sie unsere E-Bike-Teststation. Dort informieren wir über städtische E-Bike-Abos, und jeder darf drei verschiedene Stadt- und Lastenräder kostenlos auf einer kurzen Übungsstrecke ausprobieren. Einen Führerschein brauchen Sie für normale E-Bikes bis fünfundzwanzig Stundenkilometer nicht – zeigen Sie am Stand einfach kurz Ihren Ausweis, ein passender Helm wird gratis verliehen.',
                marks: [
                  ['Einen Führerschein brauchen Sie für normale E-Bikes bis fünfundzwanzig Stundenkilometer nicht', 'answer'],
                  ['zeigen Sie am Stand einfach kurz Ihren Ausweis', 'answer'],
                  ['Helm wird gratis verliehen', 'clue'],
                ],
              },
              {
                speaker: 'Kerstin Albers (Zentrumsleiterin)',
                gender: 'female',
                de: 'Kommen Sie jetzt bitte mit in die Energie-Ecke. An dieser Wand vergleichen wir einen alten schwarzen Drehstromzähler mit einem modernen intelligenten Stromzähler, dem sogenannten Smart Meter. Sie müssen gar keine teuren neuen Haushaltsgeräte kaufen: Schon wenn Sie sehen, wie viel Strom alte Geräte im Standby-Modus ziehen, oder die Waschmaschine mittags im günstigen Solartarif starten, sinken die Stromkosten spürbar.',
                marks: [
                  ['gar keine teuren neuen Haushaltsgeräte kaufen', 'trap'],
                  ['wie viel Strom alte Geräte im Standby-Modus ziehen, oder die Waschmaschine mittags im günstigen Solartarif starten, sinken die Stromkosten spürbar.', 'answer'],
                ],
              },
              {
                speaker: 'Kerstin Albers (Zentrumsleiterin)',
                gender: 'female',
                de: 'Direkt nebenan befindet sich unsere Passwort-Werkstatt. An den Übungs-Tablets können Sie testen, wie schnell Computerprogramme einfache Wörter knacken, und Schritt für Schritt eine sichere Zwei-Faktor-App kennenlernen. Eine ganz wichtige Sicherheitsregel beim Ausprobieren: Geben Sie an den öffentlichen Geräten niemals Ihr echtes privates Passwort ein, sondern immer nur frei ausgedachte Beispielwörter!',
                marks: [
                  ['Geben Sie an den öffentlichen Geräten niemals Ihr echtes privates Passwort ein, sondern immer nur frei ausgedachte Beispielwörter!', 'answer'],
                ],
              },
              {
                speaker: 'Kerstin Albers (Zentrumsleiterin)',
                gender: 'female',
                de: 'Hinten am Fenster liegt übrigens unsere kleine Offline-Lounge mit Schließfächern für Smartphones. Wer zwischendurch eine Bildschirmpause braucht, findet dort auch gedruckte Hefte in großer Schrift zu allen digitalen Angeboten der Stadt.',
                marks: [['Schließfächern für Smartphones', 'clue'], ['gedruckte Hefte in großer Schrift', 'clue']],
              },
              {
                speaker: 'Kerstin Albers (Zentrumsleiterin)',
                gender: 'female',
                de: 'Am Ende unseres Rundgangs versammeln wir uns im Foyer. Dort beantworten zwei freiwillige Technik-Helfer zwanzig Minuten lang Ihre persönlichen Fragen, und jede Besucherin und jeder Besucher erhält kostenlos eine gedruckte Checkliste für sicheres Online-Banking und digitale Ämter zum Mitnehmen.',
                marks: [
                  ['zwei freiwillige Technik-Helfer zwanzig Minuten lang', 'clue'],
                  ['erhält kostenlos eine gedruckte Checkliste für sicheres Online-Banking und digitale Ämter zum Mitnehmen.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was ist der Hauptvorteil der Terminals im digitalen Bürgeramt?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie sind rund um die Uhr ohne Personal geöffnet.' },
                  { key: 'b', label: 'b', text: 'Man kann wichtige Anträge mit Hilfe vor Ort schnell ohne lange Wartezeit erledigen.' },
                  { key: 'c', label: 'c', text: 'Sie richten sich speziell an Fachleute mit starken Computerkenntnissen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Irrtum („Viele denken … Tatsächlich …“)',
                  en: 'Myth vs. fact contrast',
                  ne: 'भ्रम बनाम साँचो कुरा',
                },
                evidence: 'Tatsächlich stehen hier immer Mitarbeitende bereit, sodass Sie eine Meldebescheinigung oder einen neuen Ausweis in zehn Minuten erledigen können, ohne wochenlang auf einen klassischen Schaltertermin zu warten.',
                explain: {
                  en: 'Staff are always present to help (ruling out a and c), letting visitors finish certificates or IDs in 10 minutes instead of waiting weeks for a counter slot (b).',
                  ne: 'त्यहाँ कर्मचारी सधैँ सहयोगका लागि हुन्छन् (a र c गलत), जसले गर्दा हप्तौँ नकुरी १० मिनेटमै काम सकिन्छ (b सही)।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was brauchen Besucherinnen und Besucher, um im Hof ein normales E-Bike zu testen?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen eigenen Fahrradhelm und zehn Euro Pfand.' },
                  { key: 'b', label: 'b', text: 'Einen gültigen Autoführerschein.' },
                  { key: 'c', label: 'c', text: 'Einen gültigen Ausweis, aber keinen Führerschein.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinung + Bedingung kombinieren',
                  en: 'Negation + simple requirement',
                  ne: '"चाहिँदैन" र "चाहिन्छ" दुवै मिलाएर हेर्ने',
                },
                evidence: 'Einen Führerschein brauchen Sie für normale E-Bikes bis fünfundzwanzig Stundenkilometer nicht – zeigen Sie am Stand einfach kurz Ihren Ausweis, ein passender Helm wird gratis verliehen.',
                explain: {
                  en: 'No driver’s license is needed (ruling out b) and helmets are lent for free (ruling out a). You only show an ID card at the booth (c).',
                  ne: 'सामान्य ई–बाइकको लागि लाइसेन्स चाहिँदैन (b गलत) र हेलमेट सित्तैमा पाइन्छ (a गलत)। केवल परिचयपत्र (Ausweis) देखाए पुग्छ (c सही)।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was zeigt die Energie-Ecke anhand des intelligenten Stromzählers?',
                options: [
                  { key: 'a', label: 'a', text: 'Wie man durch günstige Tageszeiten und weniger Standby-Strom Geld sparen kann.' },
                  { key: 'b', label: 'b', text: 'Dass man zuerst alle alten Haushaltsgeräte durch neue ersetzen muss.' },
                  { key: 'c', label: 'c', text: 'Wie man selbst einen alten Stromzähler im Keller ausbaut.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinte Pflicht („gar keine teuren neuen Haushaltsgeräte kaufen“)',
                  en: 'Negated requirement trap',
                  ne: '"नयाँ किन्नु पर्दैन" भन्ने कुरामा जाल',
                },
                evidence: 'Schon wenn Sie sehen, wie viel Strom alte Geräte im Standby-Modus ziehen, oder die Waschmaschine mittags im günstigen Solartarif starten, sinken die Stromkosten spürbar.',
                explain: {
                  en: 'She explicitly says you do NOT need to buy expensive new appliances (ruling out b). Spotting standby drain and running appliances during cheap midday solar tariffs cuts costs (a).',
                  ne: 'महँगो नयाँ मेसिन किन्नुपर्दैन भनिएको छ (b गलत)। स्ट्यान्डबाई खपत घटाएर र दिउँसो सस्तो सोलार ट्यारिफमा मेसिन चलाएर पैसा बचाउन सकिन्छ (a सही)।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Worauf sollen die Gäste in der Passwort-Werkstatt unbedingt achten?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie sollen dort sofort ihr privates Bank-Passwort prüfen lassen.' },
                  { key: 'b', label: 'b', text: 'Sie dürfen ihre eigenen Smartphones nicht in den Raum mitnehmen.' },
                  { key: 'c', label: 'c', text: 'Sie sollen beim Testen nur ausgedachte Beispielwörter eingeben.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Warnung („niemals … sondern immer nur“)',
                  en: 'Strict safety warning ("never ... only")',
                  ne: 'कडा सुरक्षा चेतावनी ("कहिल्यै होइन… मात्र")',
                },
                evidence: 'Geben Sie an den öffentlichen Geräten niemals Ihr echtes privates Passwort ein, sondern immer nur frei ausgedachte Beispielwörter!',
                explain: {
                  en: 'She warns visitors never to type their real private password into the public demo tablets (ruling out a) and to use made-up sample words only (c).',
                  ne: 'सार्वजनिक ट्याबलेटमा आफ्नो साँचो निजी पासवर्ड कहिल्यै नहाल्नू र काल्पनिक उदाहरण शब्द मात्र प्रयोग गर्नू भनिएको छ (c सही)।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was bekommen die Teilnehmenden am Ende der Führung?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen Gutschein für einen Monat kostenloses E-Bike-Abo.' },
                  { key: 'b', label: 'b', text: 'Eine gedruckte Checkliste für sicheres Online-Banking und digitale Ämter.' },
                  { key: 'c', label: 'c', text: 'Ein gebrauchtes Tablet zum Üben für zu Hause.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Schlussinfo genau zuhören',
                  en: 'Closing-detail check',
                  ne: 'अन्त्यतिर दिइएको जानकारी',
                },
                evidence: 'und jede Besucherin und jeder Besucher erhält kostenlos eine gedruckte Checkliste für sicheres Online-Banking und digitale Ämter zum Mitnehmen.',
                explain: {
                  en: 'At the end in the foyer, every visitor receives a free printed checklist for safe online banking and digital public offices (b).',
                  ne: 'अन्त्यमा हरेक आगन्तुकले सुरक्षित अनलाइन बैंकिङ र डिजिटल कार्यालयसम्बन्धी प्रिन्ट गरिएको चेकलिस्ट सित्तैमा लैजान पाउँछन् (b सही)।',
                },
              },
            ],
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 3 · Alltagsgespräch (1×, Items 16–22)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'Alltagsgespräch',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Gespräch zwischen zwei Freunden in einem Café in Münster. Dieses Gespräch hören Sie einmal. Entscheiden Sie bei jeder Aussage, ob sie richtig oder falsch ist.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Jule fährt seit einem Monat mit einem E-Bike zur Arbeit.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Rolf',
                gender: 'male',
                de: 'Hey Jule, ich habe draußen dein schickes neues E-Bike stehen sehen! Seit wann fährst du denn elektrisch zur Arbeit?',
                marks: [['neues E-Bike', 'clue']],
              },
              {
                speaker: 'Jule',
                gender: 'female',
                de: 'Seit genau einem Monat, Rolf! Erst wollte ich tatsächlich eins im Laden für zweitausend Euro kaufen, aber das war mir am Ende zu viel Geld auf einmal. Deshalb habe ich jetzt erst mal ein E-Bike-Abo für sechs Monate abgeschlossen, um zu schauen, ob ich auch bei Regen fahre.',
                marks: [
                  ['wollte ich tatsächlich eins im Laden für zweitausend Euro kaufen', 'trap'],
                  ['jetzt erst mal ein E-Bike-Abo für sechs Monate abgeschlossen', 'answer'],
                ],
              },
              {
                speaker: 'Rolf',
                gender: 'male',
                de: 'Clever! Und was machst du, wenn unterwegs mal die Kette reißt oder der Motor streikt?',
                marks: [['Kette reißt oder der Motor streikt', 'clue']],
              },
              {
                speaker: 'Jule',
                gender: 'female',
                de: 'Das ist genau der Grund, warum mir das Abo so gefällt: Ich melde den Schaden per App, und innerhalb von achtundvierzig Stunden kommt entweder ein mobiler Mechaniker oder der Anbieter tauscht mir das Rad direkt aus.',
                marks: [
                  ['innerhalb von achtundvierzig Stunden kommt entweder ein mobiler Mechaniker oder der Anbieter tauscht mir das Rad direkt aus.', 'answer'],
                ],
              },
              {
                speaker: 'Rolf',
                gender: 'male',
                de: 'Klingt echt entspannt. Bei mir lief es mit der Technik letzte Woche leider gar nicht so rund. Jemand hat über mein Konto bei einem Sportgeschäft im Internet Schuhe bestellt, weil ich dort dasselbe einfache Passwort benutzt habe wie vor fünf Jahren in einem alten Forum.',
                marks: [
                  ['über mein Konto bei einem Sportgeschäft im Internet Schuhe bestellt', 'answer'],
                  ['dasselbe einfache Passwort benutzt', 'clue'],
                ],
              },
              {
                speaker: 'Jule',
                gender: 'female',
                de: 'Oh nein, wie ärgerlich! Hoffentlich ist dein E-Mail-Konto wenigstens sicher geblieben?',
                marks: [['E-Mail-Konto', 'trap']],
              },
              {
                speaker: 'Rolf',
                gender: 'male',
                de: 'Ja, zum Glück! Mein E-Mail-Konto war gar nicht betroffen, weil ich dort schon längst einen Bestätigungscode per SMS eingerichtet hatte. Trotzdem war mir das eine Lehre: Am Sonntag habe ich mir endlich einen Passwort-Manager installiert, der jetzt automatisch lange, sichere Passwörter für jede Webseite speichert.',
                marks: [
                  ['Mein E-Mail-Konto war gar nicht betroffen', 'answer'],
                  ['endlich einen Passwort-Manager installiert, der jetzt automatisch lange, sichere Passwörter für jede Webseite speichert.', 'answer'],
                ],
              },
              {
                speaker: 'Jule',
                gender: 'female',
                de: 'Das sollte ich auch mal angehen! Bei mir im Wohnhaus steht nächste Woche auch etwas Digitales an: Die Stadtwerke tauschen alle alten Stromzähler im Haus gegen Smart Meter aus. Zum Glück hängen unsere Zähler alle zusammen im Keller, sodass unser Hausmeister den Techniker reinlässt – ich muss dafür also keinen freien Tag im Büro nehmen.',
                marks: [
                  ['Smart Meter', 'clue'],
                  ['sodass unser Hausmeister den Techniker reinlässt – ich muss dafür also keinen freien Tag im Büro nehmen.', 'answer'],
                ],
              },
              {
                speaker: 'Rolf',
                gender: 'male',
                de: 'Praktisch! Apropos weniger Technikstress: Wir probieren zu Hause seit drei Wochen etwas Neues aus. Jeden Mittwoch ab neunzehn Uhr legen meine Frau, unser Sohn und ich alle Smartphones in eine Schublade in der Küche.',
                marks: [
                  ['Jeden Mittwoch ab neunzehn Uhr legen meine Frau, unser Sohn und ich alle Smartphones in eine Schublade in der Küche.', 'answer'],
                ],
              },
              {
                speaker: 'Jule',
                gender: 'female',
                de: 'Echt, jeden Abend oder wirklich nur mittwochs? Und macht euer Sohn da mit?',
                marks: [['jeden Abend', 'trap']],
              },
              {
                speaker: 'Rolf',
                gender: 'male',
                de: 'Jeden Abend wäre bei uns unter der Woche unrealistisch wegen Hausaufgaben und Terminen – wir machen es bewusst nur am Mittwochabend, und unser Sohn findet es inzwischen sogar cool, weil wir dann endlich wieder zusammen kochen und Karten spielen.',
                marks: [
                  ['Jeden Abend wäre bei uns unter der Woche unrealistisch', 'trap'],
                  ['wir machen es bewusst nur am Mittwochabend', 'answer'],
                ],
              },
              {
                speaker: 'Jule',
                gender: 'female',
                de: 'Das klingt richtig schön! Sag mal, willst du mein E-Bike am Wochenende mal ausprobieren? Am Samstag besuche ich zwar meine Eltern in Osnabrück, aber am Sonntagvormittag könnten wir zusammen eine gemütliche Radtour am Kanal entlang machen.',
                marks: [
                  ['Am Samstag besuche ich zwar meine Eltern', 'trap'],
                  ['am Sonntagvormittag könnten wir zusammen eine gemütliche Radtour am Kanal entlang machen.', 'answer'],
                ],
              },
              {
                speaker: 'Rolf',
                gender: 'male',
                de: 'Super Idee! Sonntag um zehn Uhr vor dem Bäcker am Kanal? Ich bin dabei!',
                marks: [['Sonntag um zehn Uhr', 'clue'], ['Ich bin dabei!', 'answer']],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Jule hat ihr E-Bike für zweitausend Euro in einem Fahrradladen gekauft.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Alter Wunsch vs. echte Entscheidung („Erst wollte ich … aber“)',
                  en: 'Initial wish vs. actual choice',
                  ne: 'सुरुको चाहना बनाम वास्तविक निर्णय',
                },
                evidence: 'Erst wollte ich tatsächlich eins im Laden für zweitausend Euro kaufen, aber das war mir am Ende zu viel Geld auf einmal. Deshalb habe ich jetzt erst mal ein E-Bike-Abo für sechs Monate abgeschlossen',
                explain: {
                  en: 'She only considered buying a 2,000-euro bike at first, then chose a 6-month subscription instead.',
                  ne: 'उनले पहिले २ हजार युरोमा किन्ने सोचेकी मात्र थिइन्, तर धेरै महँगो लागेकाले ६ महिनाको सब्सक्रिप्सन (Abo) लिइन्। त्यसैले Falsch हो।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Bei einer Panne tauscht der Abo-Anbieter Jule das Fahrrad innerhalb von zwei Tagen aus oder repariert es.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zeitumrechnung (48 Stunden = zwei Tage)',
                  en: 'Time conversion (48 hours = two days)',
                  ne: 'समय रूपान्तरण (४८ घण्टा = दुई दिन)',
                },
                evidence: 'innerhalb von achtundvierzig Stunden kommt entweder ein mobiler Mechaniker oder der Anbieter tauscht mir das Rad direkt aus.',
                explain: {
                  en: '48 hours equals two days, and within that time either a mobile mechanic comes or the provider swaps the bike.',
                  ne: '४८ घण्टा भनेको दुई दिन हो; त्यति भित्रै प्राविधिक आएर बनाउँछन् वा अर्को साइकल साटिदिन्छन्। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Letzte Woche haben Fremde auf Rolfs E-Mail-Konto zugegriffen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Konto-Verwechslung (Sportshop vs. E-Mail)',
                  en: 'Account swap (sports shop vs. email)',
                  ne: 'खाता झुक्याउने जाल (पसलको खाता बनाम इमेल)',
                },
                evidence: 'Mein E-Mail-Konto war gar nicht betroffen, weil ich dort schon längst einen Bestätigungscode per SMS eingerichtet hatte.',
                explain: {
                  en: 'Only his online sports-shop account was misused; his email account was completely safe thanks to SMS verification.',
                  ne: 'उनको अनलाइन खेलकुद पसलको खातामा मात्र दुरुपयोग भएको थियो; इमेलमा एसएमएस कोड भएकाले सुरक्षित रह्यो। त्यसैले Falsch हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Rolf benutzt jetzt ein Programm, das automatisch sichere Passwörter für ihn speichert.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Umschreibung (Passwort-Manager = Programm)',
                  en: 'Paraphrase (password manager = program)',
                  ne: 'समानार्थी रूप (पासवर्ड म्यानेजर = प्रोग्राम)',
                },
                evidence: 'Am Sonntag habe ich mir endlich einen Passwort-Manager installiert, der jetzt automatisch lange, sichere Passwörter für jede Webseite speichert.',
                explain: {
                  en: 'Last Sunday Rolf installed a password manager that automatically stores long, secure passwords for every site.',
                  ne: 'आइतबार रोल्फले पासवर्ड म्यानेजर राखे, जसले हरेक वेबसाइटको बलियो पासवर्ड आफैँ सुरक्षित राख्छ। त्यसैले Richtig हो।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Jule muss für den Einbau des neuen Stromzählers keinen Urlaub nehmen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Paraphrase („keinen freien Tag im Büro“ = keinen Urlaub)',
                  en: 'Everyday paraphrase (no day off = no leave)',
                  ne: 'अर्को शब्दमा उही अर्थ (अफिसमा बिदा नचाहिने)',
                },
                evidence: 'sodass unser Hausmeister den Techniker reinlässt – ich muss dafür also keinen freien Tag im Büro nehmen.',
                explain: {
                  en: 'Since all meters are in the shared basement, the caretaker lets the technician in and Jule does not have to take a day off work.',
                  ne: 'सबै मिटर भुइँतलाको बेसमेन्टमा भएकाले हाउसमाइस्टरले ढोका खोलिदिन्छन् र युलले अफिसबाट बिदा लिनुपर्दैन। त्यसैले Richtig हो।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'In Rolfs Familie werden die Smartphones jeden Abend ab neunzehn Uhr weggelegt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Häufigkeits-Falle (jeden Abend vs. nur am Mittwochabend)',
                  en: 'Frequency exaggeration (every evening vs. Wednesdays only)',
                  ne: 'समय बढाएर झुक्याउने जाल (हरेक साँझ होइन, बुधबार मात्र)',
                },
                evidence: 'Jeden Abend wäre bei uns unter der Woche unrealistisch wegen Hausaufgaben und Terminen – wir machen es bewusst nur am Mittwochabend',
                explain: {
                  en: 'Rolf explains that putting phones away every single evening is unrealistic on weekdays — they deliberately do it only on Wednesday evenings.',
                  ne: 'हप्ताका हरेक साँझ फोन बन्द राख्नु सम्भव नहुने भएकाले उनीहरूले बुधबार साँझ मात्र यस्तो नियम राखेका छन्। त्यसैले Falsch हो।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Jule und Rolf verabreden sich für Sonntagvormittag zu einer gemeinsamen Radtour.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Samstag-Ablehnung + Sonntag-Zustimmung',
                  en: 'Saturday ruled out, Sunday confirmed',
                  ne: 'शनिबार नभ्याए पनि आइतबार बिहान पक्का',
                },
                evidence: 'aber am Sonntagvormittag könnten wir zusammen eine gemütliche Radtour am Kanal entlang machen.',
                explain: {
                  en: 'Jule is busy visiting her parents on Saturday, so she suggests a relaxed Sunday-morning bike ride along the canal, and Rolf agrees immediately for 10 a.m.',
                  ne: 'शनिबार आमाबुबा भेट्न जानुपर्ने भएकाले युलले आइतबार बिहान सँगै साइकल घुम्ने प्रस्ताव राखिन् र रोल्फले बिहान १० बजे पक्का गरे। त्यसैले Richtig सही छ।',
                },
              },
            ],
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 4 · Radiodiskussion (2×, Items 23–30)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Radiodiskussion',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören eine Diskussionssendung im Radio. Eine Moderatorin spricht mit zwei Gästen über digitale Bürgerämter und Online-Dienste im Alltag. Sie hören den Beitrag zweimal. Ordnen Sie jede Aussage der richtigen Person zu.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Immer mehr Städte bieten wichtige Anträge wie die Wohnsitzanmeldung über Online-Formulare an.',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin Corinna Franke' },
            { key: 'b', label: 'b', text: 'Herr Hendrik Voigt' },
            { key: 'c', label: 'c', text: 'Frau Petra Lang' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderatorin Corinna Franke',
                gender: 'female',
                de: 'Willkommen bei „Alltag & Zukunft“ auf Radio Nordwest! Immer mehr Städte bieten wichtige Anträge wie die Wohnsitzanmeldung oder den neuen Führerschein über Online-Formulare an. Darüber spreche ich heute mit Hendrik Voigt, dem Digitalisierungsbeauftragten der Stadt Oldenburg, und Petra Lang von einer Beratungsstelle für Verbraucher und Senioren.',
                marks: [['Online-Formulare', 'clue']],
              },
              {
                speaker: 'Herr Hendrik Voigt',
                gender: 'male',
                de: 'Guten Tag! Ich erlebe täglich, wie sehr unsere Online-Anträge den Alltag erleichtern. Gerade Berufstätige und junge Familien sparen Stunden im Wartezimmer, weil sie ihren Wohnsitz nach einem Umzug einfach abends vom Sofa aus ummelden können.',
                marks: [
                  ['Gerade Berufstätige und junge Familien sparen Stunden im Wartezimmer, weil sie ihren Wohnsitz nach einem Umzug einfach abends vom Sofa aus ummelden können.', 'answer'],
                ],
              },
              {
                speaker: 'Frau Petra Lang',
                gender: 'female',
                de: 'Für junge, geübte Nutzer stimmt das natürlich, Herr Voigt. Aber in meiner Beratung sitzen jede Woche ältere Menschen oder Leute ohne schnelles Internet, die sich völlig ausgeschlossen fühlen, wenn immer mehr offene Schalter im Stadtteil verschwinden.',
                marks: [
                  ['Für junge, geübte Nutzer stimmt das natürlich', 'trap'],
                  ['ältere Menschen oder Leute ohne schnelles Internet, die sich völlig ausgeschlossen fühlen, wenn immer mehr offene Schalter im Stadtteil verschwinden.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin Corinna Franke',
                gender: 'female',
                de: 'Da passt eine Zahl aus unserer Hörer-Umfrage vor der Sendung genau dazu: Fast die Hälfte der Befragten hat angegeben, dass sie sich bei komplizierten Anträgen nach wie vor ein persönliches Gespräch wünscht.',
                marks: [
                  ['Fast die Hälfte der Befragten hat angegeben, dass sie sich bei komplizierten Anträgen nach wie vor ein persönliches Gespräch wünscht.', 'answer'],
                ],
              },
              {
                speaker: 'Herr Hendrik Voigt',
                gender: 'male',
                de: 'Das nehmen wir sehr ernst! Gleichzeitig möchte ich aber ein häufiges Vorurteil ausräumen: Viele haben Angst um ihre Daten, dabei ist die amtliche Online-Ausweisfunktion technisch viel sicherer als eine normale unverschlüsselte E-Mail oder ein Brief, der verloren gehen kann.',
                marks: [
                  ['die amtliche Online-Ausweisfunktion technisch viel sicherer als eine normale unverschlüsselte E-Mail', 'answer'],
                ],
              },
              {
                speaker: 'Frau Petra Lang',
                gender: 'female',
                de: 'Technisch mag das stimmen. Das Hauptproblem im Alltag sind für mich gar nicht böse Hacker, sondern unverständliche Fachbegriffe auf den Webseiten und ständig neue Passwörter und PIN-Nummern – das schreckt selbst technikfreundliche Bürger ab.',
                marks: [
                  ['Technisch mag das stimmen.', 'trap'],
                  ['unverständliche Fachbegriffe auf den Webseiten und ständig neue Passwörter und PIN-Nummern – das schreckt selbst technikfreundliche Bürger ab.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin Corinna Franke',
                gender: 'female',
                de: 'Ein wichtiger Punkt! Andererseits muss man fairerweise auch sagen: Kleine Bürgerbüros schließen oft gar nicht aus Sparlust, sondern weil den Städten einfach geschultes Personal fehlt, um alle Schalter ganztägig zu besetzen.',
                marks: [
                  ['weil den Städten einfach geschultes Personal fehlt, um alle Schalter ganztägig zu besetzen.', 'answer'],
                ],
              },
              {
                speaker: 'Herr Hendrik Voigt',
                gender: 'male',
                de: 'Genau so ist es, Frau Franke. Wenn digitale Standardanträge automatisch durchlaufen, gewinnen unsere Mitarbeitenden endlich wieder Zeit für schwierige Einzelfälle.',
                marks: [['schwierige Einzelfälle', 'clue']],
              },
              {
                speaker: 'Frau Petra Lang',
                gender: 'female',
                de: 'Dann sollten die Städte aber eine gute Brücke bauen: Ich fordere, dass es in jedem Stadtteil kleine offene Beratungsstellen gibt, in denen geduldige Helfer die Online-Formulare Schritt für Schritt gemeinsam mit den Bürgern ausfüllen.',
                marks: [
                  ['dass es in jedem Stadtteil kleine offene Beratungsstellen gibt, in denen geduldige Helfer die Online-Formulare Schritt für Schritt gemeinsam mit den Bürgern ausfüllen.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin Corinna Franke',
                gender: 'female',
                de: 'Herr Voigt, eine letzte Frage an Sie: Wird es in zehn Jahren überhaupt noch Ämter ohne Smartphone geben?',
                marks: [['Ämter ohne Smartphone', 'trap']],
              },
              {
                speaker: 'Herr Hendrik Voigt',
                gender: 'male',
                de: 'Auf jeden Fall! Niemand darf gezwungen werden, ein Smartphone zu kaufen, um seine Bürgerrechte wahrzunehmen. Papierformulare und telefonische Terminvergabe müssen dauerhaft als freie Wahlmöglichkeit bestehen bleiben.',
                marks: [
                  ['Niemand darf gezwungen werden, ein Smartphone zu kaufen', 'answer'],
                  ['Papierformulare und telefonische Terminvergabe müssen dauerhaft als freie Wahlmöglichkeit bestehen bleiben.', 'answer'],
                ],
              },
              {
                speaker: 'Frau Petra Lang',
                gender: 'female',
                de: 'Wenn jede Stadt das wirklich so umsetzt, dann sind wir uns am Ende sogar erstaunlich einig!',
                marks: [['erstaunlich einig', 'clue']],
              },
              {
                speaker: 'Moderatorin Corinna Franke',
                gender: 'female',
                de: 'Ein versöhnliches Schlusswort! Vielen Dank Ihnen beiden für das spannende Gespräch.',
                marks: [['versöhnliches Schlusswort', 'clue']],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Digitale Anträge sparen vor allem Berufstätigen und Familien viel Wartezeit.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Corinna Franke' },
                  { key: 'b', label: 'b', text: 'Herr Hendrik Voigt' },
                  { key: 'c', label: 'c', text: 'Frau Petra Lang' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Erstsprecher vs. kurze Zustimmung danach',
                  en: 'Original speaker vs. brief concession',
                  ne: 'पहिलो पाहुना बनाम पछिको छोटो सहमति',
                },
                evidence: 'Gerade Berufstätige und junge Familien sparen Stunden im Wartezimmer, weil sie ihren Wohnsitz nach einem Umzug einfach abends vom Sofa aus ummelden können.',
                explain: {
                  en: 'Hendrik Voigt makes this point about working people and young families saving hours in waiting rooms. Petra Lang only concedes it briefly before bringing her concern.',
                  ne: 'कामकाजी मान्छे र युवा परिवारको प्रतीक्षा समय बच्छ भन्ने मुख्य तर्क हेन्ड्रिक फोइग्टको हो (b सही)।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Wenn persönliche Schalter schließen, fühlen sich manche Bürgerinnen und Bürger ausgeschlossen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Corinna Franke' },
                  { key: 'b', label: 'b', text: 'Herr Hendrik Voigt' },
                  { key: 'c', label: 'c', text: 'Frau Petra Lang' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Berufliche Perspektive erkennen',
                  en: 'Advisor’s direct experience',
                  ne: 'सल्लाहकारको दैनिक अनुभव',
                },
                evidence: 'Aber in meiner Beratung sitzen jede Woche ältere Menschen oder Leute ohne schnelles Internet, die sich völlig ausgeschlossen fühlen, wenn immer mehr offene Schalter im Stadtteil verschwinden.',
                explain: {
                  en: 'Petra Lang describes seniors and people without fast internet coming to her advisory desk feeling left out when local counters disappear (c).',
                  ne: 'पेट्रा लाङले काउन्टर घट्दै जाँदा वृद्ध र तीव्र इन्टरनेट नभएका नागरिक आफूलाई बाहिरिएको महसुस गर्छन् भनी बताइन् (c सही)।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Laut einer Umfrage wünschen sich fast fünfzig Prozent bei schweren Anträgen noch einen persönlichen Kontakt.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Corinna Franke' },
                  { key: 'b', label: 'b', text: 'Herr Hendrik Voigt' },
                  { key: 'c', label: 'c', text: 'Frau Petra Lang' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderations-Aussage mit Zahlen-Paraphrase (Hälfte = 50 %)',
                  en: 'Host owns this item ("half" = 50%)',
                  ne: 'प्रस्तोताको भनाइ (आधा = ५० प्रतिशत)',
                },
                evidence: 'Fast die Hälfte der Befragten hat angegeben, dass sie sich bei komplizierten Anträgen nach wie vor ein persönliches Gespräch wünscht.',
                explain: {
                  en: 'Host Corinna Franke introduces the station’s listener survey: "fast die Hälfte" equals nearly 50 percent (a).',
                  ne: 'प्रस्तोता कोरिना फ्रान्केले रेडियोको सर्वेक्षण सुनाउँदै लगभग आधा (५० प्रतिशत) मान्छेले जटिल निवेदनमा प्रत्यक्ष कुराकानी चाहेको बताइन् (a सही)।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Der digitale Ausweis schützt persönliche Daten besser als gewöhnliche E-Mails.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Corinna Franke' },
                  { key: 'b', label: 'b', text: 'Herr Hendrik Voigt' },
                  { key: 'c', label: 'c', text: 'Frau Petra Lang' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Technische Sicherheit vs. Alltags-Hürde trennen',
                  en: 'Technical security claim vs. usability critique',
                  ne: 'प्राविधिक सुरक्षाको तर्क छुट्याउने',
                },
                evidence: 'Viele haben Angst um ihre Daten, dabei ist die amtliche Online-Ausweisfunktion technisch viel sicherer als eine normale unverschlüsselte E-Mail',
                explain: {
                  en: 'Herr Voigt explains that the official online ID function is technically much safer than a normal unencrypted email (b). Frau Lang only replies "Technisch mag das stimmen" before pivoting.',
                  ne: 'अनलाइन परिचयपत्र सामान्य इमेलभन्दा प्राविधिक रूपमा धेरै सुरक्षित हुन्छ भन्ने तर्क हेर फोइग्टको हो (b सही)।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Schwierige Wörter und viele verschiedene Passwörter demotivieren selbst erfahrene Nutzer.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Corinna Franke' },
                  { key: 'b', label: 'b', text: 'Herr Hendrik Voigt' },
                  { key: 'c', label: 'c', text: 'Frau Petra Lang' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Paraphrase (unverständliche Fachbegriffe = schwierige Wörter)',
                  en: 'Vocabulary paraphrase (jargon = difficult words)',
                  ne: 'अर्को शब्दमा सार (जटिल शब्द र पासवर्डको तनाव)',
                },
                evidence: 'sondern unverständliche Fachbegriffe auf den Webseiten und ständig neue Passwörter und PIN-Nummern – das schreckt selbst technikfreundliche Bürger ab.',
                explain: {
                  en: 'Frau Lang argues that confusing official terms and endless new passwords and PINs put off even tech-friendly citizens (c).',
                  ne: 'वेबसाइटका बुझ्न गाह्रो शब्द र बारम्बार नयाँ पासवर्डले प्रविधि जान्ने मान्छेलाई पनि हैरान पार्छ भनी फ्राउ लाङले भनिन् (c सही)।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Manche kleine Ämter schließen vor allem wegen Personalmangel.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Corinna Franke' },
                  { key: 'b', label: 'b', text: 'Herr Hendrik Voigt' },
                  { key: 'c', label: 'c', text: 'Frau Petra Lang' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Echo-Falle (Voigt sagt danach „Genau so ist es“)',
                  en: 'Host raises point; guest only agrees after',
                  ne: 'प्रस्तोताको मुख्य तर्क, पाहुनाले पछि मात्र हो भन्छन्',
                },
                evidence: 'Kleine Bürgerbüros schließen oft gar nicht aus Sparlust, sondern weil den Städten einfach geschultes Personal fehlt, um alle Schalter ganztägig zu besetzen.',
                explain: {
                  en: 'Watch out for the echo trap! Moderatorin Corinna Franke brings up the lack of trained staff first (a); Herr Voigt merely says "Genau so ist es" afterward.',
                  ne: 'ध्यान दिनुहोस्: तालिमप्राप्त कर्मचारीको कमीले सानो कार्यालय बन्द हुन्छ भन्ने कुरा प्रस्तोता कोरिना फ्रान्केले पहिले राखिन् (a सही); फोइग्टले पछि समर्थन मात्र गरे।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'In jedem Viertel sollte es Anlaufstellen mit persönlicher Hilfe beim Ausfüllen geben.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Corinna Franke' },
                  { key: 'b', label: 'b', text: 'Herr Hendrik Voigt' },
                  { key: 'c', label: 'c', text: 'Frau Petra Lang' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Konkrete Forderung („Ich fordere …“)',
                  en: 'Explicit proposal ("I demand...")',
                  ne: 'स्पष्ट माग ("Ich fordere…")',
                },
                evidence: 'Ich fordere, dass es in jedem Stadtteil kleine offene Beratungsstellen gibt, in denen geduldige Helfer die Online-Formulare Schritt für Schritt gemeinsam mit den Bürgern ausfüllen.',
                explain: {
                  en: 'Petra Lang proposes local neighborhood advice desks where patient helpers fill in online forms side by side with citizens (c).',
                  ne: 'हरेक टोलमा सानो सहायता केन्द्र हुनुपर्छ जहाँ सहयोगीले अनलाइन फारम सँगै भरिदिऊन् भन्ने प्रस्ताव पेट्रा लाङको हो (c सही)।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Auch in Zukunft muss man Behördengänge ohne Smartphone auf Papier erledigen können.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Corinna Franke' },
                  { key: 'b', label: 'b', text: 'Herr Hendrik Voigt' },
                  { key: 'c', label: 'c', text: 'Frau Petra Lang' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Rollen-Umkehr-Falle (Digital-Experte verteidigt Papier!)',
                  en: 'Role-reversal trap (digital officer defends paper)',
                  ne: 'भूमिका उल्टो हुने जाल (डिजिटल अधिकारी आफैँले कागजको बचाउ गर्छन्!)',
                },
                evidence: 'Niemand darf gezwungen werden, ein Smartphone zu kaufen, um seine Bürgerrechte wahrzunehmen. Papierformulare und telefonische Terminvergabe müssen dauerhaft als freie Wahlmöglichkeit bestehen bleiben.',
                explain: {
                  en: 'Classic Goethe twist! Don’t guess by job title: it is digital officer Hendrik Voigt who insists nobody may be forced to buy a smartphone and paper forms must stay available (b).',
                  ne: 'पद हेरेर अनुमान नगर्नुहोस्! कसैलाई पनि स्मार्टफोन किन्न बाध्य पार्न हुँदैन र कागजी फारम सधैँ विकल्पका रूपमा रहनुपर्छ भन्ने कुरा डिजिटल अधिकारी हेन्ड्रिक फोइग्ट आफैँले भने (b सही)।',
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
      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 1 · Blog / Tagebuch (Items 1–6)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Blog / Tagebuch',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie den folgenden Blogeintrag und die sechs Aussagen dazu. Prüfen Sie bei jeder Aussage, ob sie laut Text richtig oder falsch ist.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Lakshmi macht das Smartphone-Experiment zusammen mit ihrer Mitbewohnerin.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'lakshmis-alltag-in-darmstadt.de/sieben-abende-ohne-smartphone',
            subhead: 'Veröffentlicht von Lakshmi Shrestha · Montag, 11. November',
            paragraphs: [
              {
                de: 'Mein Handy funktionierte technisch zwar einwandfrei, trotzdem merkte ich in den letzten Wochen ein echtes Problem: Nach meinen Vorlesungen hier in Darmstadt saß ich fast jeden Abend noch drei Stunden am Bildschirm, schaute kurze Videos und ging viel zu spät ins Bett. Im Acht-Uhr-Seminar war ich dann ständig müde. Deshalb schlug ich am Sonntag meiner Mitbewohnerin Merle ein kleines Experiment vor: Sieben Abende hintereinander sollten unsere Smartphones von 19:30 Uhr bis 7:00 Uhr morgens draußen im Flur am Ladegerät liegen bleiben.',
                marks: [
                  ['Mein Handy funktionierte technisch zwar einwandfrei', 'answer'],
                  ['fast jeden Abend noch drei Stunden am Bildschirm', 'clue'],
                  ['Mitbewohnerin Merle', 'clue'],
                  ['von 19:30 Uhr bis 7:00 Uhr morgens draußen im Flur', 'clue'],
                ],
              },
              {
                de: 'Die ersten beiden Abende fielen mir überraschend schwer. Aus reiner Gewohnheit griff meine Hand alle zehn Minuten neben das Kissen, wo sonst das Telefon lag. Außerdem machte ich mir Sorgen, dass ich eine wichtige Nachricht meiner Eltern aus Kathmandu verpassen könnte. Die Lösung war aber ganz einfach: Statt abends zu chatten, rief ich meine Familie während der Testwoche immer morgens um halb acht an – in Nepal ist es dann ohnehin schon Mittag.',
                marks: [
                  ['Die ersten beiden Abende fielen mir überraschend schwer.', 'clue'],
                  ['rief ich meine Familie während der Testwoche immer morgens um halb acht an – in Nepal ist es dann ohnehin schon Mittag.', 'answer'],
                ],
              },
              {
                de: 'Am Mittwoch tauchte noch ein praktisches Problem auf, an das ich vorher gar nicht gedacht hatte: Normalerweise benutze ich mein Smartphone als Wecker und höre vor dem Einschlafen noch einen deutschen Podcast. Um das Experiment nicht abzubrechen, lieh mir Merle ihren kleinen batteriebetriebenen Reisewecker. Und statt aufs Display zu starren, öffnete ich endlich einen deutschen Krimi auf Papier, den ich schon im Sommer gekauft hatte.',
                marks: [
                  ['Normalerweise benutze ich mein Smartphone als Wecker', 'trap'],
                  ['lieh mir Merle ihren kleinen batteriebetriebenen Reisewecker.', 'answer'],
                  ['deutschen Krimi auf Papier', 'clue'],
                ],
              },
              {
                de: 'Schon am Freitag spürte ich eine deutliche Veränderung: Meine Augen waren abends nicht mehr so gereizt, und ich schlief innerhalb von fünfzehn Minuten ein, statt wie sonst noch nach Mitternacht wach zu liegen. Ganz streng blieb ich allerdings nicht – am Samstagabend holte ich das Handy für zehn Minuten aus dem Flur, allerdings nicht für soziale Medien, sondern weil ein Freund aus Frankfurt wegen einer Zugverspätung dringend die nächste S-Bahn-Verbindung brauchte.',
                marks: [
                  ['schlief innerhalb von fünfzehn Minuten ein, statt wie sonst noch nach Mitternacht wach zu liegen.', 'answer'],
                  ['am Samstagabend holte ich das Handy für zehn Minuten aus dem Flur', 'answer'],
                  ['nicht für soziale Medien', 'trap'],
                ],
              },
              {
                de: 'Nach einer Woche ziehe ich ein sehr positives Fazit. Natürlich will ich mein Smartphone abends nicht für immer verbannen – für den Stundenplan an der Uni, digitale Fahrkarten und Gespräche mit Freunden bleibt es extrem nützlich. Merle und ich haben aber beschlossen, ab jetzt dauerhaft drei feste Abende pro Woche ohne Bildschirm einzuführen. Schon allein für den besseren Schlaf lohnt sich das total!',
                marks: [
                  ['Natürlich will ich mein Smartphone abends nicht für immer verbannen', 'answer'],
                  ['dauerhaft drei feste Abende pro Woche ohne Bildschirm einzuführen.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Lakshmi hat das Experiment begonnen, weil ihr Smartphone kaputtgegangen war.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Ursachen-Falle (Technikdefekt vs. zu lange Bildschirmzeit)',
              en: 'Cause swap (broken phone vs. too much screen time)',
              ne: 'कारण झुक्याउने जाल (फोन बिग्रिएर होइन, धेरै स्क्रिन हेरेर)',
            },
            evidence: 'Mein Handy funktionierte technisch zwar einwandfrei, trotzdem merkte ich in den letzten Wochen ein echtes Problem: Nach meinen Vorlesungen hier in Darmstadt saß ich fast jeden Abend noch drei Stunden am Bildschirm',
            explain: {
              en: 'Her phone worked completely fine ("technisch zwar einwandfrei"). She started the week because evening scrolling made her go to bed too late and feel tired in class.',
              ne: 'उनको फोनमा प्राविधिक खराबी थिएन ("technisch zwar einwandfrei")। बेलुका तीन घण्टा स्क्रिन हेरेर निद्रा नपुगेकाले उनले यो प्रयोग थालेकी हुन्। त्यसैले Falsch हो।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Während der Testwoche telefonierte Lakshmi schon am frühen Morgen mit ihren Eltern in Nepal.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Zeit-Umschreibung (morgens um halb acht = am frühen Morgen)',
              en: 'Time match (7:30 a.m. = early morning)',
              ne: 'समयको समानार्थी (बिहान साढे सात = बिहान सबेरै)',
            },
            evidence: 'Statt abends zu chatten, rief ich meine Familie während der Testwoche immer morgens um halb acht an – in Nepal ist es dann ohnehin schon Mittag.',
            explain: {
              en: 'Instead of chatting at night, she called her family in Kathmandu at 7:30 a.m. German time every morning during the test week.',
              ne: 'बेलुका च्याट गर्नुको सट्टा उनले परीक्षण हप्ताभरि बिहान साढे सात बजे नै नेपालमा परिवारलाई फोन गरिन्। त्यसैले Richtig सही छ।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Lakshmi lieh sich von ihrer Mitbewohnerin einen einfachen Wecker aus.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Problem → Lösung im dritten Absatz',
              en: 'Problem-to-solution match',
              ne: 'समस्याको समाधानसँगको मिलान',
            },
            evidence: 'Um das Experiment nicht abzubrechen, lieh mir Merle ihren kleinen batteriebetriebenen Reisewecker.',
            explain: {
              en: 'Because her phone stayed in the hallway, her roommate Merle lent her a small battery-powered travel alarm clock.',
              ne: 'फोन करिडोरमा राख्दा अलार्मको समस्या आएपछि रुममेट मर्लेले आफ्नो सानो ब्याट्रीवाला घडी (Wecker) सापटी दिइन्। त्यसैले Richtig हो।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'In der gesamten Woche schaute Lakshmi nach 19:30 Uhr kein einziges Mal auf ihr Handy.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Absolut-Wort („kein einziges Mal“ vs. eine Ausnahme)',
              en: 'Extreme phrase ("not once") broken by one exception',
              ne: '"एकपटक पनि होइन" भन्ने कडा दाबी, तर शनिबार एउटा अपवाद छ',
            },
            evidence: 'Ganz streng blieb ich allerdings nicht – am Samstagabend holte ich das Handy für zehn Minuten aus dem Flur, allerdings nicht für soziale Medien, sondern weil ein Freund aus Frankfurt wegen einer Zugverspätung dringend die nächste S-Bahn-Verbindung brauchte.',
            explain: {
              en: 'She made one 10-minute exception on Saturday evening to look up an S-Bahn connection for a friend whose train from Frankfurt was delayed.',
              ne: 'शनिबार बेलुका साथीको ट्रेन ढिलो भएकाले एस–बानको समय हेर्न उनले १० मिनेट फोन निकालेकी थिइन्। पूरै हप्ता एकपटक पनि नहेरेको होइन, त्यसैले Falsch हो।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Durch die handyfreien Abende konnte Lakshmi abends deutlich schneller einschlafen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Vorher-Nachher-Vergleich (15 Min. vs. nach Mitternacht)',
              en: 'Before-and-after sleep comparison',
              ne: 'पहिले र अहिलेको निद्राको तुलना',
            },
            evidence: 'und ich schlief innerhalb von fünfzehn Minuten ein, statt wie sonst noch nach Mitternacht wach zu liegen.',
            explain: {
              en: 'By Friday she was falling asleep within 15 minutes instead of lying awake past midnight as usual.',
              ne: 'शुक्रबारसम्ममा उनी पहिलेजस्तो मध्यरातसम्म जाग्राम बस्नुको सट्टा १५ मिनेटमै निदाउन थालिन्। त्यसैले Richtig सही छ।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Nach dem Experiment möchte Lakshmi ihr Smartphone abends überhaupt nicht mehr benutzen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Übertreibung („überhaupt nicht mehr“ vs. drei Abende)',
              en: 'All-or-nothing trap ("never again" vs. 3 evenings)',
              ne: '"पटक्कै नचलाउने" भन्ने बढाइचढाइ (हप्तामा तीन साँझ मात्र हो)',
            },
            evidence: 'Natürlich will ich mein Smartphone abends nicht für immer verbannen – für den Stundenplan an der Uni, digitale Fahrkarten und Gespräche mit Freunden bleibt es extrem nützlich. Merle und ich haben aber beschlossen, ab jetzt dauerhaft drei feste Abende pro Woche ohne Bildschirm einzuführen.',
            explain: {
              en: 'She explicitly says she will NOT ban her phone forever in the evening — she and Merle plan three phone-free evenings per week, not seven.',
              ne: 'उनले बेलुका फोन सधैँका लागि बन्द गर्ने होइन, बरु हप्तामा तीन साँझ मात्र स्क्रिनबिना बस्ने निर्णय गरेकी हुन्। त्यसैले Falsch हो।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 2 · Zwei Pressetexte (Items 7–12)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Zwei Pressetexte',
        suggestedMin: 20,
        directionsDe:
          'Lesen Sie die beiden kurzen Zeitungsberichte und die dazugehörigen Aufgaben. Wählen Sie bei jeder Nummer (7–9 zu Text 1, 10–12 zu Text 2) die zutreffende Lösung a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie viele Pendlerinnen und Pendler nutzen in der Region bereits ein E-Bike-Abo?',
          options: [
            { key: 'a', label: 'a', text: 'Weniger als zweitausend Menschen.' },
            { key: 'b', label: 'b', text: 'Über achtzehntausend Menschen.' },
            { key: 'c', label: 'c', text: 'Fast eine Million Menschen.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: E-Bike im Monatsabo – warum immer mehr Pendler nicht mehr kaufen',
            subhead: 'Wirtschaftsblatt Süd · Mobilität & Technik',
            paragraphs: [
              {
                de: 'Ein gutes Elektrorad kostet im Fachhandel heute schnell zwischen zweitausendfünfhundert und dreitausendfünfhundert Euro. Neben dem hohen Kaufpreis schreckt viele Berufspendler vor allem die Sorge vor Diebstahl davon ab, ein eigenes Rad zu kaufen. Genau diese Lücke schließen städtische Verkehrsbetriebe und junge Anbieter in Städten wie Nürnberg und Würzburg mit flexiblen E-Bike-Abos ab rund fünfundfünfzig Euro pro Monat. Inzwischen fahren über achtzehntausend Menschen in der Region mit einem solchen Abo-Rad zur Arbeit.',
                marks: [
                  ['Neben dem hohen Kaufpreis schreckt viele Berufspendler vor allem die Sorge vor Diebstahl davon ab, ein eigenes Rad zu kaufen.', 'answer'],
                  ['über achtzehntausend Menschen', 'clue'],
                ],
              },
              {
                de: 'Anders als bei einem klassischen Fahrradverleih für Touristen, bei dem man ein Rad nur für wenige Stunden oder Tage mietet, behalten Abonnentinnen und Abonnenten ihr E-Bike monatelang zu Hause im Keller oder Hof. Ein weiterer Unterschied: Verschleißteile, regelmäßige Inspektionen und ein mobiler Reparaturdienst innerhalb von achtundvierzig Stunden sind fest im Monatsbetrag enthalten. Wer im tiefen Winter lieber Bus und Bahn nutzt, kann den Vertrag bei vielen Anbietern sogar pausieren oder monatlich kündigen.',
                marks: [
                  ['klassischen Fahrradverleih für Touristen', 'trap'],
                  ['behalten Abonnentinnen und Abonnenten ihr E-Bike monatelang zu Hause im Keller oder Hof.', 'answer'],
                  ['mobiler Reparaturdienst innerhalb von achtundvierzig Stunden sind fest im Monatsbetrag enthalten.', 'answer'],
                ],
              },
              {
                de: 'Kritische Rechner wenden zwar ein, dass ein Abo über mehr als drei volle Jahre zusammengerechnet etwas teurer ausfällt als der direkte Kauf eines Mittelklasse-Modells. Der Verkehrsforscher Dr. Holger Braun sieht das Modell dennoch klar im Vorteil: Kunden müssten kein plötzliches Risiko von fünfhundert Euro für einen neuen Ersatzakku fürchten und könnten erst einmal ohne hohen Verlust im Alltag prüfen, ob das E-Bike wirklich dauerhaft zu ihrem Arbeitsweg passt.',
                marks: [
                  ['über mehr als drei volle Jahre zusammengerechnet etwas teurer ausfällt', 'trap'],
                  ['Kunden müssten kein plötzliches Risiko von fünfhundert Euro für einen neuen Ersatzakku fürchten und könnten erst einmal ohne hohen Verlust im Alltag prüfen, ob das E-Bike wirklich dauerhaft zu ihrem Arbeitsweg passt.', 'answer'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Intelligente Stromzähler – was Haushalte wirklich sparen können',
            subhead: 'Technik-Magazin Alltag · Energie & Wohnen',
            paragraphs: [
              {
                de: 'In Millionen Kellern und Hausfluren in Deutschland dreht sich noch immer der klassische schwarze Stromzähler mit einer kleinen Metallscheibe, der nur einmal im Jahr per Hand abgelesen wird. Schrittweise ersetzen die Netzbetreiber diese alten Geräte nun durch digitale Zähler und sogenannte Smart Meter. Ein Smart Meter sendet verschlüsselte Messwerte alle fünfzehn Minuten automatisch an den Stromanbieter und zeigt den laufenden Verbrauch übersichtlich in einer App oder im Kundenportal an.',
                marks: [
                  ['nur einmal im Jahr per Hand abgelesen', 'trap'],
                  ['verschlüsselte Messwerte alle fünfzehn Minuten automatisch', 'clue'],
                ],
              },
              {
                de: 'Wie viel das im Alltag bringt, zeigte eine zwölfmonatige Pilotstudie mit eintausendzweihundert Haushalten in Aachen. Allein durch den genauen Überblick über ihren Verbrauch sparten die Bewohnerinnen und Bewohner im Schnitt sechs bis neun Prozent Strom – vor allem, weil sie versteckte Stromfresser wie eine alte Tiefkühltruhe im Keller oder ständig laufende Fernsehboxen entdeckten. Noch stärker sinkt die Rechnung in Kombination mit flexiblen Stundentarifen: Wer Geschirrspüler, Waschmaschine oder den E-Bike-Akku mittags laufen lässt, wenn viel günstiger Sonnenstrom im Netz ist, zahlt deutlich weniger pro Kilowattstunde.',
                marks: [
                  ['Allein durch den genauen Überblick über ihren Verbrauch sparten die Bewohnerinnen und Bewohner im Schnitt sechs bis neun Prozent Strom', 'answer'],
                  ['Wer Geschirrspüler, Waschmaschine oder den E-Bike-Akku mittags laufen lässt, wenn viel günstiger Sonnenstrom im Netz ist, zahlt deutlich weniger pro Kilowattstunde.', 'answer'],
                ],
              },
              {
                de: 'Verbraucherschützer begrüßen die neue Transparenz, warnen jedoch vor falschen Erwartungen. Erstens schaltet ein intelligenter Zähler keine Geräte automatisch ab – ohne eigene Gewohnheiten zu ändern oder Zeitschaltuhren zu nutzen, sinkt der Verbrauch nicht von selbst. Zweitens lohnt sich die zusätzliche jährliche Zählergebühr für sehr sparsame Einzelhaushalte oft kaum, weil die geringe Ersparnis die Mehrkosten für das Messgerät schnell wieder auffrisst.',
                marks: [
                  ['schaltet ein intelligenter Zähler keine Geräte automatisch ab', 'trap'],
                  ['lohnt sich die zusätzliche jährliche Zählergebühr für sehr sparsame Einzelhaushalte oft kaum', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: 'Warum entscheiden sich viele Berufspendler laut Text 1 gegen den Kauf eines eigenen E-Bikes?',
            options: [
              { key: 'a', label: 'a', text: 'Weil Fachgeschäfte nur noch wenige Modelle vorrätig haben.' },
              { key: 'b', label: 'b', text: 'Weil E-Bikes im Winter grundsätzlich nicht gefahren werden dürfen.' },
              { key: 'c', label: 'c', text: 'Weil der Kaufpreis hoch ist und sie Angst vor Diebstahl haben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zwei Gründe im ersten Absatz kombinieren',
              en: 'Two reasons combined from paragraph 1',
              ne: 'पहिलो अनुच्छेदका दुवै कारण जोडेर हेर्ने',
            },
            evidence: 'Neben dem hohen Kaufpreis schreckt viele Berufspendler vor allem die Sorge vor Diebstahl davon ab, ein eigenes Rad zu kaufen.',
            explain: {
              en: 'Paragraph 1 names both reasons directly: the high purchase price (2,500–3,500 €) and worry about theft (c).',
              ne: 'पहिलो अनुच्छेदमा महँगो मूल्य र चोरी हुने डरले धेरै मान्छेले आफ्नै ई–बाइक किन्दैनन् भनी स्पष्ट लेखिएको छ (c सही)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Was unterscheidet ein E-Bike-Abo von einem gewöhnlichen Fahrradverleih für Touristen?',
            options: [
              { key: 'a', label: 'a', text: 'Man behält das Rad über Monate zu Hause und hat Reparaturen im Preis dabei.' },
              { key: 'b', label: 'b', text: 'Man darf das Fahrrad nur für einzelne Stunden am Wochenende mieten.' },
              { key: 'c', label: 'c', text: 'Man muss sich für mindestens drei volle Jahre fest binden.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Kontrastsignal („Anders als bei …“)',
              en: 'Contrast marker ("Unlike...")',
              ne: 'तुलना संकेत ("Anders als bei…")',
            },
            evidence: 'Anders als bei einem klassischen Fahrradverleih für Touristen, bei dem man ein Rad nur für wenige Stunden oder Tage mietet, behalten Abonnentinnen und Abonnenten ihr E-Bike monatelang zu Hause im Keller oder Hof.',
            explain: {
              en: 'Unlike short tourist rentals (trap b), subscribers keep the bike at home for months, with inspections and repairs included in the monthly fee (a). Three years (trap c) is only a cost comparison in paragraph 3, not a minimum contract.',
              ne: 'पर्यटकका लागि केही घण्टाको भाडाभन्दा फरक, Abo लिनेले महिनौँसम्म साइकल घरमै राख्न पाउँछन् र मर्मत पनि मासिक शुल्कमै पर्छ (a सही)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Welchen Vorteil nennt der Verkehrsforscher Dr. Holger Braun beim Abo-Modell?',
            options: [
              { key: 'a', label: 'a', text: 'Ein Abo ist auf Dauer immer günstiger als der Kauf eines eigenen Rads.' },
              { key: 'b', label: 'b', text: 'Kunden tragen kein Risiko für teure Ersatzakkus und können den Alltag zuerst testen.' },
              { key: 'c', label: 'c', text: 'Arbeitgeber sind gesetzlich verpflichtet, die gesamten Monatskosten zu zahlen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Expertenmeinung vs. Kritik direkt davor',
              en: 'Expert view vs. critic’s point right before',
              ne: 'आलोचना र विज्ञको भनाइ छुट्याउने',
            },
            evidence: 'Kunden müssten kein plötzliches Risiko von fünfhundert Euro für einen neuen Ersatzakku fürchten und könnten erst einmal ohne hohen Verlust im Alltag prüfen, ob das E-Bike wirklich dauerhaft zu ihrem Arbeitsweg passt.',
            explain: {
              en: 'Over 3+ years a subscription actually costs slightly more than buying (ruling out a). Dr. Braun highlights avoiding a 500-euro battery risk and testing the daily commute safely first (b).',
              ne: 'तीन वर्षभन्दा बढी समयमा Abo अलिक महँगो पर्छ (a गलत)। डा. ब्राउनका अनुसार ग्राहकलाई ५०० युरोको नयाँ ब्याट्रीको जोखिम हुँदैन र पहिला दैनिक यात्रामा जाँच्न पाइन्छ (b सही)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Was war das wichtigste Ergebnis der Studie mit eintausendzweihundert Haushalten in Aachen?',
            options: [
              { key: 'a', label: 'a', text: 'Fast alle Familien mussten ihre alten Waschmaschinen sofort wegwerfen.' },
              { key: 'b', label: 'b', text: 'Allein der genaue Überblick über den Verbrauch half den Bewohnern, spürbar Strom zu sparen.' },
              { key: 'c', label: 'c', text: 'Der Stromverbrauch blieb trotz digitaler Zähler völlig unverändert.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Studien-Ergebnis im zweiten Absatz',
              en: 'Study outcome in paragraph 2',
              ne: 'दोस्रो अनुच्छेदको अध्ययन नतिजा',
            },
            evidence: 'Allein durch den genauen Überblick über ihren Verbrauch sparten die Bewohnerinnen und Bewohner im Schnitt sechs bis neun Prozent Strom',
            explain: {
              en: 'Simply seeing exact consumption helped households cut electricity use by 6–9% on average by spotting hidden power drains (b).',
              ne: 'आफ्नो बिजुली खपतको स्पष्ट विवरण देखेकै भरमा परिवारहरूले औसत ६ देखि ९ प्रतिशत बिजुली बचाए (b सही)।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Wann lohnen sich flexible Stundentarife beim Strom laut Text 2 besonders?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn man den Zähler wieder einmal im Jahr per Hand ablesen lässt.' },
              { key: 'b', label: 'b', text: 'Wenn alle Geräte im Haus rund um die Uhr eingeschaltet bleiben.' },
              { key: 'c', label: 'c', text: 'Wenn man große Geräte zu günstigen Zeiten mit viel Sonnenstrom laufen lässt.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Konkretes Beispiel verallgemeinern',
              en: 'Specific example matched to general rule',
              ne: 'उदाहरणबाट सामान्य नियम निकाल्ने',
            },
            evidence: 'Wer Geschirrspüler, Waschmaschine oder den E-Bike-Akku mittags laufen lässt, wenn viel günstiger Sonnenstrom im Netz ist, zahlt deutlich weniger pro Kilowattstunde.',
            explain: {
              en: 'Flexible hourly tariffs pay off especially when running dishwashers, washing machines, or e-bike chargers at midday when cheap solar electricity is plentiful (c).',
              ne: 'दिउँसो सस्तो सोलार बिजुली धेरै हुने बेला भाँडा धुने मेसिन, वासिङ मेसिन वा ई–बाइक चार्ज गर्दा प्रतियुनिट कम पैसा पर्छ (c सही)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Worauf weisen Verbraucherschützer am Ende von Text 2 hin?',
            options: [
              { key: 'a', label: 'a', text: 'Für sehr sparsame Einzelhaushalte lohnt sich die zusätzliche Zählergebühr oft kaum.' },
              { key: 'b', label: 'b', text: 'Intelligente Stromzähler schalten vergessene Geräte nachts selbstständig aus.' },
              { key: 'c', label: 'c', text: 'Smart Meter übertragen unverschlüsselte Daten offen an die Nachbarn.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Einschränkung im Schlussabsatz',
              en: 'Caveat in the final paragraph',
              ne: 'अन्तिम अनुच्छेदको सावधानी बुँदा',
            },
            evidence: 'Zweitens lohnt sich die zusätzliche jährliche Zählergebühr für sehr sparsame Einzelhaushalte oft kaum, weil die geringe Ersparnis die Mehrkosten für das Messgerät schnell wieder auffrisst.',
            explain: {
              en: 'Smart meters do NOT turn appliances off automatically (ruling out b) and send encrypted data (ruling out c). For low-usage single households, the extra annual meter fee can cancel out the small savings (a).',
              ne: 'मिटरले आफैँ मेसिन बन्द गर्दैन (b गलत) र डेटा सुरक्षित रूपमा पठाउँछ (c गलत)। थोरै बिजुली चलाउने एक्लो घरपरिवारलाई अतिरिक्त वार्षिक मिटर शुल्कले गर्दा खासै फाइदा हुँदैन (a सही)।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 3 · Anzeigen zuordnen (Items 13–19 · EXACTLY ONE '0'!)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'Anzeigen zuordnen',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie die sieben Alltagssituationen (13–19) und die zehn Anzeigen (a–j) rund um Technik, Mobilität und Service. Welche Anzeige passt zu welcher Situation? Für genau eine Situation gibt es keine passende Anzeige – wählen Sie dort die 0.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Ihr Onkel möchte am Nachmittag lernen, wie man online einen Termin beim Bürgeramt bucht.',
          answer: 'c',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Technik-Service, Kurse & Mobilität',
            cards: [
              {
                key: 'a',
                title: 'VHS-Abendkurs: Passwortsicherheit & Zwei-Faktor-Schutz',
                de: 'Schützen Sie E-Mail, Banking und Online-Shops richtig! Jeden Mittwochabend von 18:30 bis 20:30 Uhr zeigen wir Schritt für Schritt, wie ein kostenloser Passwort-Manager funktioniert und wie Sie die Zwei-Faktor-Anmeldung auf Ihrem Smartphone einrichten. Gebühr: 12 €, bitte geladenes Handy mitbringen.',
                marks: [
                  ['Mittwochabend von 18:30 bis 20:30 Uhr', 'answer'],
                  ['wie ein kostenloser Passwort-Manager funktioniert und wie Sie die Zwei-Faktor-Anmeldung auf Ihrem Smartphone einrichten.', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'E-Bike-Abo „StadtBlitz“ – flexibel fahren ohne Kauf',
                de: 'Moderne City- und Trekking-E-Bikes ab 54 € im Monat, monatlich kündbar! Stabiles Schloss, Diebstahlschutz und mobiler Pannenservice sind inklusive. Perfekt für den täglichen Arbeitsweg – keine Kurzzeitmiete für einzelne Tage.',
                marks: [
                  ['ab 54 € im Monat, monatlich kündbar', 'clue'],
                  ['keine Kurzzeitmiete für einzelne Tage', 'trap'],
                ],
              },
              {
                key: 'c',
                title: 'Offene Bürgeramt-Sprechstunde im Stadtteilzentrum',
                de: 'Jeden Dienstagnachmittag von 14:00 bis 17:00 Uhr helfen unsere geschulten Freiwilligen kostenlos beim Buchen von Online-Terminen beim Bürgeramt, beim Einrichten der Online-Ausweisfunktion und beim Ausfüllen digitaler Anträge.',
                marks: [['Dienstagnachmittag von 14:00 bis 17:00 Uhr', 'clue'], ['Online-Terminen beim Bürgeramt', 'clue']],
              },
              {
                key: 'd',
                title: 'Energieberatung der Stadtwerke: Stromfresser finden',
                de: 'Leihen Sie bei uns zwei Wochen lang kostenlos ein Strommessgerät aus und erhalten Sie eine persönliche 30-Minuten-Beratung zu Smart Metern und flexiblen Stromtarifen. Hinweis: Wir bieten keine Hausbesuche an; alle Beratungen finden ausschließlich in unserem Kundenzentrum statt.',
                marks: [
                  ['persönliche 30-Minuten-Beratung zu Smart Metern', 'clue'],
                  ['Wir bieten keine Hausbesuche an', 'trap'],
                ],
              },
              {
                key: 'e',
                title: 'Wochenend-Workshop „Digital Detox“ – bildschirmfreie Abende',
                de: 'Ständig am Handy, selbst spät abends auf dem Sofa? In unserem kompakten Wochenend-Workshop am Samstag von 10:00 bis 16:00 Uhr im Familienzentrum entwickeln Sie feste Strategien für smartphonefreie Abende, ruhigeren Schlaf und sinnvolle Benachrichtigungseinstellungen. Kleine Gruppe (max. 12 Personen), 28 € inkl. Arbeitsheft.',
                marks: [
                  ['Wochenend-Workshop am Samstag von 10:00 bis 16:00 Uhr', 'answer'],
                  ['feste Strategien für smartphonefreie Abende', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Reparatur-Treff „Lötkolben & Kabel“ (Ehrenamtlich)',
                de: 'Immer am ersten Samstag im Monat von 11:00 bis 15:00 Uhr im Jugendhaus: Freiwillige reparieren mit Ihnen gemeinsam kaputte Ladekabel, Kopfhörer, Kaffeemaschinen und Lampen gegen eine freiwillige Spende. Achtung: Smartphones, Tablets und Fernseher können wir leider nicht reparieren.',
                marks: [
                  ['Ladekabel, Kopfhörer, Kaffeemaschinen und Lampen', 'trap'],
                  ['Achtung: Smartphones, Tablets und Fernseher können wir leider nicht reparieren.', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Lastenrad-Verleih „Kisten-Express“ (Tages- & Wochenendtarif)',
                de: 'Großer Einkauf oder Umzugskartons ohne Auto transportieren? Bei uns mieten Sie elektrische Lastenräder ganz unkompliziert für einen einzelnen Tag oder ein ganzes Wochenende ab 18 € pro Tag. Reservierung online, Abholung direkt am Westbahnhof.',
                marks: [
                  ['Umzugskartons ohne Auto transportieren', 'clue'],
                  ['mieten Sie elektrische Lastenräder ganz unkompliziert für einen einzelnen Tag oder ein ganzes Wochenende', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'IT-Pannenhilfe zu Hause: WLAN, Drucker & Router',
                de: 'Probleme mit dem Heimnetzwerk? Unser geprüfter Techniker kommt von Montag bis Samstag (8:00–20:00 Uhr) direkt zu Ihnen in die Wohnung, richtet neue WLAN-Router ein, verbindet kabellose Drucker und sichert Ihr Netzwerk ab. Festpreis 49 € pro Besuch; Hardware-Reparaturen an Handys oder Bildschirmen bieten wir nicht an.',
                marks: [
                  ['kommt von Montag bis Samstag (8:00–20:00 Uhr) direkt zu Ihnen in die Wohnung', 'answer'],
                  ['richtet neue WLAN-Router ein, verbindet kabellose Drucker', 'answer'],
                  ['Hardware-Reparaturen an Handys oder Bildschirmen bieten wir nicht an.', 'trap'],
                ],
              },
              {
                key: 'i',
                title: 'Geprüfte Gebraucht-Laptops mit Garantie · Sozialkaufhaus Technik',
                de: 'Generalüberholte Büro-Notebooks mit frisch installiertem System und 12 Monaten voller Garantie schon ab 160 €. Ideal für Studium, Ausbildung und Homeoffice – mit gültigem Studierendenausweis erhalten Sie zusätzlich 15 % Rabatt. Mo–Fr 10:00–18:00 Uhr.',
                marks: [
                  ['Generalüberholte Büro-Notebooks mit frisch installiertem System und 12 Monaten voller Garantie schon ab 160 €.', 'answer'],
                  ['Ideal für Studium', 'clue'],
                ],
              },
              {
                key: 'j',
                title: 'Senioren-Technik-Café am Donnerstagvormittag',
                de: 'Jeden Donnerstag von 10:00 bis 12:00 Uhr im Café der Stadtbibliothek: Geduldige junge Helfer erklären älteren Gästen bei einer kostenlosen Tasse Kaffee in aller Ruhe Videoanrufe, digitale Zugfahrkarten und einfache Smartphone-Einstellungen. Keine Anmeldung erforderlich!',
                marks: [
                  ['Jeden Donnerstag von 10:00 bis 12:00 Uhr', 'answer'],
                  ['erklären älteren Gästen bei einer kostenlosen Tasse Kaffee in aller Ruhe Videoanrufe, digitale Zugfahrkarten', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Ihr Großvater (76) möchte vormittags in ruhiger Atmosphäre lernen, wie er auf seinem Handy Zugfahrkarten kauft und Videoanrufe macht.',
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
              de: 'Zielgruppe + Uhrzeit + Inhalt (Senioren, vormittags, Fahrkarten)',
              en: 'Target group + morning slot + topic match',
              ne: 'वृद्ध समूह, बिहानको समय र विषयको ठ्याक्क मिलान',
            },
            evidence: 'Jeden Donnerstag von 10:00 bis 12:00 Uhr im Café der Stadtbibliothek: Geduldige junge Helfer erklären älteren Gästen bei einer kostenlosen Tasse Kaffee in aller Ruhe Videoanrufe, digitale Zugfahrkarten und einfache Smartphone-Einstellungen.',
            explain: {
              en: 'Ad (j) is specifically for seniors on Thursday mornings (10–12) and covers digital train tickets and video calls calmly over free coffee.',
              ne: 'विज्ञापन (j) बिहीबार बिहान १०–१२ बजे ज्येष्ठ नागरिकका लागि हो, जहाँ शान्त वातावरणमा ट्रेन टिकट र भिडियो कल सिकाइन्छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Ihre Kollegin möchte für einen Umzug am Samstag ein elektrisches Lastenrad für nur einen Tag mieten.',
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
              de: 'Tagesmiete vs. Monatsabo (g statt b)',
              en: 'Single-day cargo rental vs. monthly e-bike subscription',
              ne: 'एक दिनको भाडा बनाम मासिक सब्सक्रिप्सन (b होइन, g)',
            },
            evidence: 'Bei uns mieten Sie elektrische Lastenräder ganz unkompliziert für einen einzelnen Tag oder ein ganzes Wochenende ab 18 € pro Tag.',
            explain: {
              en: 'Ad (b) explicitly excludes single-day rentals ("keine Kurzzeitmiete für einzelne Tage"). Ad (g) rents electric cargo bikes specifically for moving boxes by the day.',
              ne: 'विज्ञापन (b) ले एक दिनको लागि भाडामा दिँदैन। विज्ञापन (g) मा सामान सार्ने इलेक्ट्रिक कार्गो बाइक एक दिन वा शनिबार–आइतबारको लागि भाडामा पाइन्छ।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Ihr Nachbar hat ein neues WLAN-Gerät gekauft und sucht jemanden, der zu ihm in die Wohnung kommt und Router sowie Drucker einrichtet.',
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
              de: 'Hausbesuch + Router & Drucker (h)',
              en: 'Home-visit Wi-Fi & printer setup match',
              ne: 'घरमै आएर वाइफाइ र प्रिन्टर जोडिदिने सेवा',
            },
            evidence: 'Unser geprüfter Techniker kommt von Montag bis Samstag (8:00–20:00 Uhr) direkt zu Ihnen in die Wohnung, richtet neue WLAN-Router ein, verbindet kabellose Drucker und sichert Ihr Netzwerk ab.',
            explain: {
              en: 'Ad (h) sends a certified technician straight to the apartment to set up Wi-Fi routers and connect wireless printers.',
              ne: 'विज्ञापन (h) मा प्राविधिक सिधै कोठामा आएर नयाँ वाइफाइ राउटर र प्रिन्टर सेटअप गरिदिने स्पष्ट लेखिएको छ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Ihre Schwester hat ihr Smartphone fallen lassen und sucht eine Werkstatt, die das zerbrochene Display günstig repariert.',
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
              de: 'Goethe-Null-Falle (Ausschluss im Kleingedruckten = 0)',
              en: 'Mandatory no-match ("0") hidden in exclusions',
              ne: 'कुनै विज्ञापन नमिल्ने अनिवार्य "0" जाल',
            },
            evidence: 'Achtung: Smartphones, Tablets und Fernseher können wir leider nicht reparieren.',
            explain: {
              en: 'Watch both repair traps: Ad (f) explicitly rules out smartphones, tablets, and TVs, and Ad (h) rules out hardware repairs on phones or screens. No ad repairs broken phone screens, so the answer is 0.',
              ne: 'धोकामा नपर्नुहोस्: विज्ञापन (f) ले स्मार्टफोन, ट्याबलेट र टिभी बनाउँदैनौँ भनेर स्पष्ट लेखेको छ र (h) मा पनि फोन वा स्क्रिनको हार्डवेयर मर्मत हुँदैन। त्यसैले कुनै विज्ञापन मिल्दैन — उत्तर 0 हो।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Ihr Freund Fabian merkt, dass er abends zu lange am Handy hängt, und sucht einen Kurs am Wochenende mit Tipps für bildschirmfreie Abende.',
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
              de: 'Wochenend-Kurs + Thema „Digital Detox“',
              en: 'Weekend workshop + screen-free evenings match',
              ne: 'शनिबारको वर्कसप र स्क्रिनरहित साँझको मिलान',
            },
            evidence: 'In unserem kompakten Wochenend-Workshop am Samstag von 10:00 bis 16:00 Uhr im Familienzentrum entwickeln Sie feste Strategien für smartphonefreie Abende, ruhigeren Schlaf und sinnvolle Benachrichtigungseinstellungen.',
            explain: {
              en: 'Ad (e) is a Saturday weekend workshop specifically focused on strategies for smartphone-free evenings and calmer sleep.',
              ne: 'विज्ञापन (e) शनिबारको वर्कसप हो, जसमा स्मार्टफोनरहित साँझ र शान्त निद्राका व्यावहारिक उपाय सिकाइन्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Sie möchten am Abend in einem Kurs lernen, wie ein Passwort-Manager funktioniert und wie Sie Ihre Konten mit einem zweiten Sicherheitsfaktor schützen.',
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
              de: 'Abendtermin + exaktes Thema (Passwort-Manager + 2FA)',
              en: 'Evening schedule + password safety match',
              ne: 'साँझको समय र पासवर्ड सुरक्षा विषयको मिलान',
            },
            evidence: 'Jeden Mittwochabend von 18:30 bis 20:30 Uhr zeigen wir Schritt für Schritt, wie ein kostenloser Passwort-Manager funktioniert und wie Sie die Zwei-Faktor-Anmeldung auf Ihrem Smartphone einrichten.',
            explain: {
              en: 'Ad (a) is a Wednesday evening course covering free password managers and setting up two-factor login step by step.',
              ne: 'विज्ञापन (a) बुधबार साँझको कोर्स हो, जसमा पासवर्ड म्यानेजर र टु–फ्याक्टर सुरक्षा कसरी मिलाउने भनेर सिकाइन्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ihre Mitbewohnerin beginnt bald ihr Studium und sucht einen geprüften, günstigen gebrauchten Laptop mit Garantie.',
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
              de: 'Synonym-Match (generalüberholte Büro-Notebooks = geprüfte gebrauchte Laptops)',
              en: 'Synonym match (refurbished notebooks = checked used laptops)',
              ne: 'समानार्थी मिलान (जाँचिएको पुरानो ल्यापटप र ग्यारेन्टी)',
            },
            evidence: 'Generalüberholte Büro-Notebooks mit frisch installiertem System und 12 Monaten voller Garantie schon ab 160 €. Ideal für Studium, Ausbildung und Homeoffice',
            explain: {
              en: 'Ad (i) offers refurbished notebooks with a 12-month warranty starting at 160 €, plus a 15% student discount.',
              ne: 'विज्ञापन (i) मा १२ महिनाको ग्यारेन्टीसहित १६० युरोदेखि जाँचिएको ल्यापटप र विद्यार्थीलाई थप १५ प्रतिशत छुट पाइन्छ।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 4 · Leserbriefe (Items 20–26)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Leserbriefe',
        suggestedMin: 15,
        directionsDe:
          'In einer Tageszeitung diskutieren Leserinnen und Leser über die Frage: „Sollten alle Bürgerämter wichtige Anträge künftig ausschließlich online anbieten?“ Lesen Sie die sieben Zuschriften (20–26) und entscheiden Sie jeweils: Ist die Person dafür (Ja) oder dagegen (Nein)?',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Katrin dafür, dass Bürgerämter wichtige Anträge künftig ausschließlich online anbieten?',
          answer: 'Nein',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Wichtige Behördenanträge nur noch online – ja oder nein?',
            cards: [
              {
                key: '20',
                title: 'Bernd Schäfer, 58, Bonn',
                de: 'Ich verlängere meine Bücher in der Stadtbücherei schon lange bequem im Internet und schätze gute Webseiten sehr. Doch wenn Bürgerämter gar keine persönlichen Schalter mehr offen lassen, schließen wir ältere Menschen oder Bürger ohne eigenen Drucker komplett aus. Behörden müssen für alle erreichbar bleiben – auch offline.',
                marks: [
                  ['schätze gute Webseiten sehr', 'trap'],
                  ['Doch wenn Bürgerämter gar keine persönlichen Schalter mehr offen lassen, schließen wir ältere Menschen oder Bürger ohne eigenen Drucker komplett aus.', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Ines Wiegand, 29, Regensburg',
                de: 'Klar kostet die Umstellung am Anfang etwas Geduld, weil sich alle an den digitalen Ausweis gewöhnen müssen. Trotzdem finde ich es absolut richtig, Standardanträge komplett ins Netz zu verlegen. Niemand sollte mehr einen halben Urlaubstag opfern müssen, nur um nach einem Umzug eine neue Adresse anzumelden.',
                marks: [
                  ['kostet die Umstellung am Anfang etwas Geduld', 'trap'],
                  ['Trotzdem finde ich es absolut richtig, Standardanträge komplett ins Netz zu verlegen.', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Samir Haddad, 34, Heidelberg',
                de: 'Als Softwareentwickler arbeite ich jeden Tag am Computer und nutze fast alle Apps problemlos. Trotzdem halte ich eine reine Online-Pflicht bei Ämtern für einen großen Fehler. Sobald ein Nachname ungewöhnlich geschrieben wird oder ein Aufenthaltstitel geprüft werden muss, zeigt ein digitales Formular nur Fehlermeldungen an – da hilft allein ein echtes Gespräch am Schreibtisch.',
                marks: [
                  ['nutze fast alle Apps problemlos', 'trap'],
                  ['Trotzdem halte ich eine reine Online-Pflicht bei Ämtern für einen großen Fehler.', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Daria Petrowa, 24, Rostock',
                de: 'Vor meinem letzten Umzug war ich noch ziemlich nervös, ob mein Online-Ausweis überhaupt klappt. Am Ende hat die ganze Ummeldung an einem Sonntagabend genau fünf Minuten gedauert! Solange jede Stadtbibliothek ein kostenloses Hilfs-Terminal bereitstellt, spart die vollständige Umstellung auf Online-Anträge allen Zeit und Steuergeld – ich bin klar dafür.',
                marks: [
                  ['war ich noch ziemlich nervös', 'trap'],
                  ['spart die vollständige Umstellung auf Online-Anträge allen Zeit und Steuergeld – ich bin klar dafür.', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Clemens Haas, 63, Trier',
                de: 'Viele in meinem Alter schimpfen reflexartig über Computer, aber ich sehe eine große Chance darin, wichtige Anträge nur noch digital zu bearbeiten. Dann müssten Fachkräfte endlich keine einfachen Stempel mehr auf Papier drücken, sondern hätten wieder genug Kapazität für dringende soziale Beratung. Diesen Schritt unterstütze ich voll und ganz.',
                marks: [
                  ['schimpfen reflexartig über Computer', 'trap'],
                  ['sehe eine große Chance darin, wichtige Anträge nur noch digital zu bearbeiten.', 'clue'],
                  ['Diesen Schritt unterstütze ich voll und ganz.', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Yvonne Möller, 45, Mainz',
                de: 'Gegen digitale Angebote als freiwilligen Zusatzservice habe ich natürlich überhaupt nichts einzuwenden. Aber was passiert, wenn ein städtischer Server ausfällt oder jemand sensible Unterlagen aus Sicherheitsgründen nicht hochladen möchte? Ein gesetzliches Recht auf persönliche Abgabe auf Papier darf auf keinen Fall abgeschafft werden.',
                marks: [
                  ['als freiwilligen Zusatzservice habe ich natürlich überhaupt nichts einzuwenden', 'trap'],
                  ['Ein gesetzliches Recht auf persönliche Abgabe auf Papier darf auf keinen Fall abgeschafft werden.', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Thorsten Paul, 38, Nürnberg',
                de: 'Sechs Wochen auf einen Zehn-Minuten-Termin im Rathaus zu warten, passt wirklich nicht mehr in unsere Zeit. Vorausgesetzt, die Webseiten werden in klarer, verständlicher Sprache aufgebaut, halte ich es für längst überfällig, wichtige Anträge vollständig auf den digitalen Weg umzustellen.',
                marks: [
                  ['Vorausgesetzt, die Webseiten werden in klarer, verständlicher Sprache aufgebaut', 'clue'],
                  ['halte ich es für längst überfällig, wichtige Anträge vollständig auf den digitalen Weg umzustellen.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Bernd dafür, dass Bürgerämter wichtige Anträge künftig ausschließlich online anbieten?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Positiver Einstieg + „Doch“-Wende',
              en: 'Positive opener flipped by "Doch"',
              ne: 'सकारात्मक सुरुवात तर "Doch" पछि विरोध',
            },
            evidence: 'Doch wenn Bürgerämter gar keine persönlichen Schalter mehr offen lassen, schließen wir ältere Menschen oder Bürger ohne eigenen Drucker komplett aus. Behörden müssen für alle erreichbar bleiben – auch offline.',
            explain: {
              en: 'Bernd enjoys online library tools, but after "Doch" he rejects online-only offices because older people and citizens without printers would be excluded.',
              ne: 'बेर्न्डलाई अनलाइन पुस्तकालय मन परे पनि "Doch" पछि काउन्टर पूरै बन्द गर्दा वृद्ध र प्रिन्टर नभएका मान्छे बाहिरिन्छन् भन्दै अनलाइन मात्र बनाउने कुराको विरोध गर्छन्। उत्तर Nein हो।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Ines dafür, dass Bürgerämter wichtige Anträge künftig ausschließlich online anbieten?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Einwand + „Trotzdem“-Zustimmung',
              en: 'Small caveat flipped by "Trotzdem"',
              ne: 'सुरुको सानो समस्यापछि "Trotzdem" भन्दै समर्थन',
            },
            evidence: 'Trotzdem finde ich es absolut richtig, Standardanträge komplett ins Netz zu verlegen.',
            explain: {
              en: 'After admitting the transition takes patience, Ines uses "Trotzdem" to fully endorse moving standard applications completely online.',
              ne: 'सुरुमा अलिक धैर्य चाहिने स्वीकारे पनि "Trotzdem" भन्दै नियमित निवेदन पूरै अनलाइन सार्नु एकदम सही हो भनेर समर्थन गर्छिन्। उत्तर Ja हो।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Samir dafür, dass Bürgerämter wichtige Anträge künftig ausschließlich online anbieten?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Berufs-Köder (IT-Profi stimmt trotzdem dagegen!)',
              en: 'Profession trap (IT developer votes Nein)',
              ne: 'पेसाको जाल (सफ्टवेयर इन्जिनियर भएर पनि विपक्षमा!)',
            },
            evidence: 'Trotzdem halte ich eine reine Online-Pflicht bei Ämtern für einen großen Fehler.',
            explain: {
              en: 'Even though Samir is a software developer, he calls an online-only rule a big mistake because special cases like unusual name spellings or permits need a real person.',
              ne: 'सफ्टवेयर डेभलपर भएर पनि जटिल केसमा अनलाइन फारमले एरर मात्र देखाउँछ भन्दै समिरले अनलाइन अनिवार्य गर्नु ठूलो गल्ती हो भनेका छन्। उत्तर Nein हो।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Daria dafür, dass Bürgerämter wichtige Anträge künftig ausschließlich online anbieten?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Nervöser Einstieg + klare Zustimmung mit Bedingung',
              en: 'Nervous start turns into clear conditional Ja',
              ne: 'सुरुमा डर लागे पनि पछि स्पष्ट समर्थन ("ich bin klar dafür")',
            },
            evidence: 'Solange jede Stadtbibliothek ein kostenloses Hilfs-Terminal bereitstellt, spart die vollständige Umstellung auf Online-Anträge allen Zeit und Steuergeld – ich bin klar dafür.',
            explain: {
              en: 'Her online registration worked in 5 minutes, and as long as libraries offer a free help terminal, she is clearly in favor ("ich bin klar dafür").',
              ne: 'उनको अनलाइन दर्ता ५ मिनेटमै भयो र पुस्तकालयमा निःशुल्क टर्मिनल रहेसम्म पूरै अनलाइन सार्नु समय र करको बचत हो भनी स्पष्ट समर्थन गर्छिन्। उत्तर Ja हो।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Clemens dafür, dass Bürgerämter wichtige Anträge künftig ausschließlich online anbieten?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Alters-Klischee gebrochen (63-Jähriger ist dafür!)',
              en: 'Age stereotype broken (63-year-old says Ja)',
              ne: 'उमेरको अनुमान तोड्ने जाल (६३ वर्षका व्यक्ति समर्थनमा!)',
            },
            evidence: 'aber ich sehe eine große Chance darin, wichtige Anträge nur noch digital zu bearbeiten.',
            explain: {
              en: 'Don’t judge by age! Although many peers complain about computers, 63-year-old Clemens sees a big opportunity to free staff for social counseling and supports it fully.',
              ne: 'उमेर हेरेर अनुमान नगर्नुहोस्! ६३ वर्षका क्लेमेन्सले डिजिटल मात्र गर्दा कर्मचारी सामाजिक परामर्शमा खट्न पाउँछन् भन्दै पूरा समर्थन गरेका छन्। उत्तर Ja हो।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Yvonne dafür, dass Bürgerämter wichtige Anträge künftig ausschließlich online anbieten?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: '„Zusatzservice“ vs. „ausschließlich online“ unterscheiden',
              en: 'Extra option vs. online-only distinction',
              ne: 'थप सुविधा बनाम "अनलाइन मात्र" को फरक',
            },
            evidence: 'Ein gesetzliches Recht auf persönliche Abgabe auf Papier darf auf keinen Fall abgeschafft werden.',
            explain: {
              en: 'Yvonne likes digital tools as an optional extra, but refuses to abolish the right to hand in paper applications in person — so she is against "ausschließlich online" (Nein).',
              ne: 'इभोनलाई डिजिटल सेवा अतिरिक्त विकल्पका रूपमा ठीक लाग्छ, तर कागजी निवेदन बुझाउने अधिकार हटाउन पटक्कै हुँदैन भन्छिन्। त्यसैले "अनलाइन मात्र" मा उनको उत्तर Nein हो।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Thorsten dafür, dass Bürgerämter wichtige Anträge künftig ausschließlich online anbieten?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Bedingung + starkes Urteil („längst überfällig“)',
              en: 'Conditional approval ("long overdue") = Ja',
              ne: 'सर्तसहितको "अब ढिलो भइसक्यो" भन्ने समर्थन (= Ja)',
            },
            evidence: 'Vorausgesetzt, die Webseiten werden in klarer, verständlicher Sprache aufgebaut, halte ich es für längst überfällig, wichtige Anträge vollständig auf den digitalen Weg umzustellen.',
            explain: {
              en: 'Saying a complete switch to digital applications is "längst überfällig" (long overdue), provided websites use clear language, is a clear conditional Ja.',
              ne: 'वेबसाइट सरल भाषामा बनेको खण्डमा महत्वपूर्ण निवेदन पूरै डिजिटल बनाउनु धेरैअघि नै हुनुपर्ने काम हो ("längst überfällig") भनी थोर्स्टेन समर्थन गर्छन्। उत्तर Ja हो।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 5 · Regeln & Hinweise (Items 27–30)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 5,
        title: 'Regeln & Hinweise',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie die Nutzungsbedingungen für das städtische E-Bike-Abo „RadPlus“ und beantworten Sie die vier Fragen (27–30). Wählen Sie jeweils a, b oder c.',
        documents: [
          {
            docType: 'rules',
            header: 'Nutzungsbedingungen · Städtisches E-Bike-Abo „RadPlus“',
            subhead: 'Gültig für alle Abonnentinnen und Abonnenten · Stand: März',
            paragraphs: [
              {
                de: '1. Vertragsbeginn, Laufzeit und Kündigung: Die Mindestlaufzeit des E-Bike-Abos beträgt zwei volle Kalendermonate; bei der Anmeldung fällt eine einmalige Einrichtungsgebühr von 19 Euro an. Danach verlängert sich der Vertrag automatisch um jeweils einen Monat. Eine Kündigung ist mit einer Frist von vierzehn Tagen zum Monatsende ausschließlich über das Online-Kundenportal oder per E-Mail möglich; mündliche Absprachen in der Filiale gelten nicht als Kündigung.',
                marks: [
                  ['Mindestlaufzeit des E-Bike-Abos beträgt zwei volle Kalendermonate', 'clue'],
                  ['Kündigung ist mit einer Frist von vierzehn Tagen zum Monatsende ausschließlich über das Online-Kundenportal oder per E-Mail möglich', 'answer'],
                  ['mündliche Absprachen in der Filiale gelten nicht als Kündigung.', 'trap'],
                ],
              },
              {
                de: '2. Akku-Pflege, Laden und Diebstahlschutz: Bei Außentemperaturen unter 5 Grad Celsius muss der herausnehmbare Akku in der Wohnung gelagert und geladen werden, da Frost die Leistung dauerhaft schädigt. Beim Abstellen im Freien muss das E-Bike immer sowohl mit dem fest eingebauten Rahmenschloss als auch mit dem mitgelieferten Kettenschloss an einem festen Gegenstand angeschlossen werden. Nur dann greift der Diebstahlschutz mit einer Selbstbeteiligung von 100 Euro; bei ungesichertem Abstellen trägt der Kunde den vollen Wiederbeschaffungswert.',
                marks: [
                  ['muss das E-Bike immer sowohl mit dem fest eingebauten Rahmenschloss als auch mit dem mitgelieferten Kettenschloss an einem festen Gegenstand angeschlossen werden.', 'answer'],
                  ['Nur dann greift der Diebstahlschutz', 'answer'],
                ],
              },
              {
                de: '3. Wartung, Defekte und Ersatzrad: Normale Abnutzung an Reifen, Bremsen und Beleuchtung beheben unsere Partnerwerkstätten oder unser mobiler Reparaturdienst werktags innerhalb von 48 Stunden kostenfrei. Kundinnen und Kunden dürfen jedoch keinesfalls selbst das Motorgehäuse öffnen oder elektrische Teile austauschen; bei eigenmächtigen Eingriffen entfällt der kostenlose Reparaturanspruch.',
                marks: [
                  ['innerhalb von 48 Stunden kostenfrei', 'clue'],
                  ['keinesfalls selbst das Motorgehäuse öffnen', 'clue'],
                ],
              },
              {
                de: '4. Nutzung durch Dritte und Weitergabe: Das abonnierte E-Bike wird auf den Namen der Vertragsinhaberin oder des Vertragsinhabers registriert. Direkte Familienmitglieder, die im selben Haushalt leben, dürfen das Fahrrad gelegentlich ohne Aufpreis mitbenutzen. Eine Weitervermietung gegen Geld sowie das dauerhafte Überlassen an Personen außerhalb des eigenen Haushalts sind streng untersagt.',
                marks: [
                  ['Direkte Familienmitglieder, die im selben Haushalt leben, dürfen das Fahrrad gelegentlich ohne Aufpreis mitbenutzen.', 'answer'],
                  ['Weitervermietung gegen Geld', 'trap'],
                ],
              },
              {
                de: '5. Rückgabe und Reinigung: Zum Vertragsende müssen Fahrrad, Akku, Ladegerät sowie beide Originalschlüssel während der Öffnungszeiten an einer offiziellen RadPlus-Station abgegeben werden. Normaler Straßenschmutz ist im Gebrauch inbegriffen; eine professionelle Reinigung vor der Rückgabe ist nicht erforderlich. Fehlt jedoch bei der Übergabe ein Schlüssel oder das Ladegerät, berechnen wir eine Ersatzgebühr von 35 Euro pro fehlendem Teil.',
                marks: [
                  ['eine professionelle Reinigung vor der Rückgabe ist nicht erforderlich.', 'trap'],
                  ['Fehlt jedoch bei der Übergabe ein Schlüssel oder das Ladegerät, berechnen wir eine Ersatzgebühr von 35 Euro pro fehlendem Teil.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Wie kann man das E-Bike-Abo nach der Mindestlaufzeit kündigen?',
            options: [
              { key: 'a', label: 'a', text: 'Mündlich direkt bei der Rückgabe in einer Filiale.' },
              { key: 'b', label: 'b', text: 'Bis vierzehn Tage vor Monatsende über das Kundenportal oder per E-Mail.' },
              { key: 'c', label: 'c', text: 'Jederzeit zum nächsten Tag ohne Kündigungsfrist.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Formvorschrift + Frist (§1)',
              en: 'Official notice period & channel rule',
              ne: 'रद्द गर्ने समयसीमा र तरिकाको नियम',
            },
            evidence: 'Eine Kündigung ist mit einer Frist von vierzehn Tagen zum Monatsende ausschließlich über das Online-Kundenportal oder per E-Mail möglich; mündliche Absprachen in der Filiale gelten nicht als Kündigung.',
            explain: {
              en: 'Verbal agreements in a branch do not count (ruling out a), and there is a 14-day notice period before month-end (ruling out c). Cancellation must go through the portal or email (b).',
              ne: 'शाखामा मौखिक रूपमा भनेर रद्द हुँदैन (a गलत) र भोलिपल्टै रद्द गर्ने मिल्दैन (c गलत)। महिनाको अन्त्यभन्दा १४ दिनअघि अनलाइन पोर्टल वा इमेलबाट रद्द गर्नुपर्छ (b सही)।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Wann gilt der Diebstahlschutz für das gemietete E-Bike?',
            options: [
              { key: 'a', label: 'a', text: 'Immer, sobald das Fahrrad im Hof des Wohnhauses steht.' },
              { key: 'b', label: 'b', text: 'Auch dann, wenn nur das fest eingebaute Rahmenschloss benutzt wurde.' },
              { key: 'c', label: 'c', text: 'Nur wenn das Rad mit beiden Schlössern an einem festen Gegenstand angeschlossen war.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Doppelte Bedingung („sowohl … als auch“)',
              en: 'Double condition ("both ... and")',
              ne: 'दोहोरो सर्त ("दुवै तालाले बलियो वस्तुमा बाँधेको हुनुपर्ने")',
            },
            evidence: 'Beim Abstellen im Freien muss das E-Bike immer sowohl mit dem fest eingebauten Rahmenschloss als auch mit dem mitgelieferten Kettenschloss an einem festen Gegenstand angeschlossen werden. Nur dann greift der Diebstahlschutz',
            explain: {
              en: 'Using just the frame lock (trap b) is not enough. Theft protection applies ONLY ("Nur dann") when both the frame lock and chain lock secure the bike to a fixed object (c).',
              ne: 'फ्रेम ताला मात्र लगाएर पुग्दैन (b गलत)। फ्रेम ताला र चेन ताला दुवै लगाएर बलियो वस्तुमा बाँधेको बेला मात्र चोरी बीमा लागू हुन्छ (c सही)।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Wer darf das abonnierte E-Bike laut Vertrag noch fahren?',
            options: [
              { key: 'a', label: 'a', text: 'Familienmitglieder, die im selben Haushalt wohnen.' },
              { key: 'b', label: 'b', text: 'Freunde und Nachbarn gegen eine kleine Tagesgebühr.' },
              { key: 'c', label: 'c', text: 'Ausschließlich die Person, die den Vertrag unterschrieben hat.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Erlaubte Ausnahme neben dem Verbot (§4)',
              en: 'Allowed exception right next to strict ban',
              ne: 'निषेधसँगै दिइएको छुटको नियम',
            },
            evidence: 'Direkte Familienmitglieder, die im selben Haushalt leben, dürfen das Fahrrad gelegentlich ohne Aufpreis mitbenutzen.',
            explain: {
              en: 'Subletting for money (trap b) is banned, and it is NOT strictly limited to only the signer (trap c): immediate family members in the same household may ride it occasionally for free (a).',
              ne: 'पैसा लिएर अरूलाई दिन मनाही छ (b गलत) र सम्झौताकर्ता एक्लैले मात्र चलाउन मिल्ने पनि होइन (c गलत)। एउटै घरमा बस्ने परिवारका सदस्यले कहिलेकाहीँ निःशुल्क चलाउन पाउँछन् (a सही)।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Was passiert bei der Rückgabe, wenn das Ladegerät fehlt?',
            options: [
              { key: 'a', label: 'a', text: 'Der Vertrag verlängert sich automatisch um zwei weitere Monate.' },
              { key: 'b', label: 'b', text: 'Man muss das ganze Fahrrad professionell reinigen lassen.' },
              { key: 'c', label: 'c', text: 'Man zahlt eine Ersatzgebühr von fünfunddreißig Euro.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Verneinte Pflicht vs. echte Gebühr (§5)',
              en: 'Unneeded cleaning trap vs. actual replacement fee',
              ne: 'अनावश्यक सफाइको जाल बनाम वास्तविक ३५ युरो शुल्क',
            },
            evidence: 'Fehlt jedoch bei der Übergabe ein Schlüssel oder das Ladegerät, berechnen wir eine Ersatzgebühr von 35 Euro pro fehlendem Teil.',
            explain: {
              en: 'Professional cleaning is explicitly not needed (trap b), and missing accessories don’t extend the contract (trap a). A missing charger or key costs a 35-euro replacement fee (c).',
              ne: 'व्यावसायिक सफाइ चाहिँदैन (b गलत) र सम्झौता थपिने कुरा पनि छैन (a गलत)। साँचो वा चार्जर नपुगेमा प्रतिसामान ३५ युरो शुल्क तिर्नुपर्छ (c सही)।',
            },
          },
        ],
      },
    ],
  },

  schreiben: {
    minutes: 60,
    parts: [
      // ────────────────────────────────────────────────────────────────────────
      // SCHREIBEN TEIL 1 · Persönliche E-Mail (du · ~80 Wörter · 40 Punkte)
      // ────────────────────────────────────────────────────────────────────────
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
          'Sie haben vor einer Woche zum ersten Mal ein monatliches E-Bike-Abo getestet und sind damit durch die Stadt und an den See gefahren. Ihr Freund Niklas überlegt, ob er ebenfalls ein E-Bike abonnieren soll, und hat Sie um Ihren Eindruck gebeten. Schreiben Sie ihm eine E-Mail (ca. 80 Wörter) und gehen Sie auf alle drei Punkte ein.',
        bullets: [
          {
            de: 'Beschreiben Sie: Wie waren Ihre ersten Fahrten mit dem Abo-E-Bike und wie lief der Service?',
            en: 'Describe your first rides on the subscribed e-bike and how the service went.',
            ne: 'सब्सक्रिप्सन ई–बाइकमा सुरुका यात्राहरू कस्ता रहे र सेवा कस्तो लाग्यो भनेर लेख्नुहोस्।',
          },
          {
            de: 'Begründen Sie: Warum finden Sie ein E-Bike-Abo im Moment besser (oder schlechter) als einen Kauf?',
            en: 'Explain why you currently prefer an e-bike subscription over buying one (or vice versa).',
            ne: 'अहिलेको लागि किन्नुभन्दा ई–बाइक Abo किन राम्रो (वा नराम्रो) लाग्यो भनेर कारण दिनुहोस्।',
          },
          {
            de: 'Machen Sie einen konkreten Vorschlag, wann Sie sich nächste Woche für eine kleine Probefahrt treffen können.',
            en: 'Suggest a specific time next week to meet up for a short test ride.',
            ne: 'अर्को हप्ता सानो ट्रायल राइडका लागि भेट्ने ठोस समय प्रस्ताव गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung',
            en: 'All 3 bullets answered clearly with enough detail (~80 words; under 40 words risks 0 points).',
            ne: 'तीनै बुँदा स्पष्ट विवरणसहित लेखिएको (~८० शब्द; ४० शब्दभन्दा कम भए ० अंकको जोखिम)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Warm informal opening/closing plus smooth B1 links (weil, obwohl, deshalb).',
            ne: 'साथीलाई सुहाउने सुरुवात–अन्त्य र weil, obwohl, deshalb जस्ता B1 जोड्ने शब्दको सहज प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Everyday B1 words about e-bikes, renting, costs, and meeting up — consistent "du" tone.',
            ne: 'ई–बाइक, भाडा, खर्च र भेटघाटसम्बन्धी स्वाभाविक B1 शब्द र सुरुदेखि अन्त्यसम्म "du" शैली।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate verb-final word order in subordinate clauses, clean Perfekt, and correct spelling.',
            ne: 'उपवाक्यमा क्रिया अन्त्यमा, सही Perfekt र शुद्ध हिज्जे।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Lieber Niklas,

wie läuft es bei dir? Du wolltest ja wissen, wie mein neues E-Bike-Abo ist.

Die ersten Fahrten waren super! Am Sonntag bin ich zwanzig Kilometer bis an den See geradelt und kam gar nicht müde an. Die Abholung dauerte nur zehn Minuten, und das Schloss war direkt dabei.

Im Moment finde ich das Abo besser als einen Kauf, weil ich mir kein teures Rad leisten kann und Reparaturen sowie Diebstahlschutz inklusive sind.

Hast du nächsten Samstag um 11 Uhr Zeit für eine Proberunde am Stadtpark?

Liebe Grüße
Lakshmi`,
          marks: [
            ['Lieber Niklas,', 'clue'],
            ['zwanzig Kilometer bis an den See geradelt', 'answer'],
            ['weil ich mir kein teures Rad leisten kann und Reparaturen sowie Diebstahlschutz inklusive sind.', 'answer'],
            ['nächsten Samstag um 11 Uhr Zeit für eine Proberunde am Stadtpark?', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: '90 lively words in friendly "du" style covering all 3 bullets cleanly (first lake ride + fast pickup, clear cost/repair/theft reasons, concrete Saturday 11:00 meetup) with accurate B1 connectors.',
            ne: 'न्यानो "du" शैलीमा ९० स्वाभाविक शब्द छन्, तीनै बुँदा स्पष्ट पूरा भएका छन् (तालसम्मको यात्रा र छिटो सेवा, खर्च/मर्मत/बीमाको कारण, शनिबार ११ बजेको ठोस भेट) र व्याकरण शुद्ध छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Niklas,

ich habe letzte Woche ein E-Bike gemietet. Das Fahren war sehr gut und schnell. Ich bin viel durch die Stadt gefahren.

Das Abo ist besser als kaufen, weil es ist nicht so teuer und man muss keine Reparatur bezahlen.

Wenn du willst, können wir uns bald mal treffen und du kannst das Fahrrad sehen. Schreib mir einfach!

Viele Grüße
Lakshmi`,
          marks: [
            ['Das Fahren war sehr gut und schnell.', 'trap'],
            ['weil es ist nicht so teuer', 'trap'],
            ['können wir uns bald mal treffen', 'trap'],
          ],
          why: {
            en: 'Short (62 words), repeats basic adjectives ("gut", "schnell"), makes the classic B1 word-order mistake after "weil" ("weil es ist" instead of "weil es nicht so teuer ist"), and gives no specific day or time for the test ride.',
            ne: 'छोटो (६२ शब्द) छ, सरल शब्द दोहोरिएका छन्, "weil es ist" मा क्रिया अन्त्यमा नराख्दा B1 व्याकरण गल्ती भयो र अर्को हप्ता भेट्ने ठोस दिन वा समय पनि छुटेको छ।',
          },
        },
      },

      // ────────────────────────────────────────────────────────────────────────
      // SCHREIBEN TEIL 2 · Forumsbeitrag (Meinung · ~80 Wörter · 40 Punkte)
      // ────────────────────────────────────────────────────────────────────────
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
          'In einem Online-Forum diskutieren Nutzerinnen und Nutzer über das Thema „Smartphonefreie Abende – sinnvoll oder übertrieben?“. Sören schreibt dort: „Ich finde feste handyfreie Zeiten völlig unrealistisch. Abends habe ich endlich Ruhe, um Nachrichten von Freunden zu beantworten, die Tagesschau zu sehen und Termine für den nächsten Tag zu planen.“ Schreiben Sie Ihre Meinung als Forumsbeitrag (ca. 80 Wörter).',
        bullets: [
          {
            de: 'Gehen Sie direkt auf Sörens Argument im Forum ein.',
            en: 'Respond directly to Sören’s point from the forum.',
            ne: 'फोरममा सोरेनले राखेको तर्कमा सिधै प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Nennen Sie einen Vorteil und einen Nachteil von smartphonefreien Abenden.',
            en: 'State one advantage and one drawback of smartphone-free evenings.',
            ne: 'स्मार्टफोनरहित साँझको एउटा फाइदा र एउटा बेफाइदा लेख्नुहोस्।',
          },
          {
            de: 'Beschreiben Sie kurz Ihre eigene Erfahrung oder Gewohnheit am Abend.',
            en: 'Briefly share your own evening habit or experience.',
            ne: 'बेलुकाको समयमा फोन चलाउने आफ्नै बानी वा अनुभव छोटकरीमा लेख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Textsorte Forum',
            en: 'Jumps straight into the discussion — no formal letter header ("Sehr geehrte...") or sign-off.',
            ne: 'सिधै विषयबाट सुरु गर्ने — चिठीजस्तो "Sehr geehrte..." वा औपचारिक अन्त्य नराख्ने।',
          },
          {
            criterion: 'Meinung & Bezug',
            en: 'Responds explicitly to Sören ("zwar … trotzdem") and states a clear personal view.',
            ne: 'सोरेनको भनाइलाई समेट्दै ("zwar … trotzdem") आफ्नो स्पष्ट धारणा राख्ने।',
          },
          {
            criterion: 'Argumente & Beispiel',
            en: 'Includes one pro, one con, and one concrete personal evening routine.',
            ne: 'एउटा फाइदा, एउटा बेफाइदा र एउटा ठोस व्यक्तिगत अनुभव समावेश गर्ने।',
          },
          {
            criterion: 'Sprache & Korrektheit',
            en: 'Varied B1 connectors (einerseits … andererseits, deshalb, wenn) with clean grammar.',
            ne: 'einerseits… andererseits, deshalb, wenn जस्ता विविध B1 जोड्ने शब्द र शुद्ध व्याकरण।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Ich kann Sörens Meinung zwar gut nachvollziehen, trotzdem halte ich feste handyfreie Abende für eine sehr sinnvolle Idee.

Einerseits merkt man erst ohne Bildschirm, wie ruhig der Kopf wird und wie viel besser man danach schläft. Andererseits stimmt es natürlich, dass man manchmal wichtige Nachrichten verpasst oder kurz eine Bahnverbindung prüfen muss.

Ich selbst lege mein Smartphone inzwischen dreimal pro Woche ab zwanzig Uhr in den Flur und telefoniere mit meiner Familie in Nepal lieber morgens. Seitdem bin ich am nächsten Tag im Studium deutlich wacher. Deshalb empfehle ich zumindest zwei bildschirmfreie Abende pro Woche!`,
          marks: [
            ['Sörens Meinung zwar gut nachvollziehen, trotzdem', 'answer'],
            ['Einerseits merkt man erst ohne Bildschirm, wie ruhig der Kopf wird', 'answer'],
            ['Andererseits stimmt es natürlich, dass man manchmal wichtige Nachrichten verpasst', 'answer'],
            ['dreimal pro Woche ab zwanzig Uhr in den Flur', 'answer'],
            ['Deshalb empfehle ich zumindest zwei bildschirmfreie Abende pro Woche!', 'clue'],
          ],
          why: {
            en: 'Clean forum style (95 words, no letter greeting), directly addresses Sören with "zwar … trotzdem", balances pro and con with "Einerseits … Andererseits", and shares a vivid personal routine.',
            ne: 'फोरमको ठीक ढाँचामा ९५ शब्द छन्, "zwar … trotzdem" ले सोरेनको तर्कमा जवाफ दिइएको छ, "Einerseits … Andererseits" बाट फाइदा–बेफाइदा छुट्याइएको छ र आफ्नै अनुभव जोडिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Sehr geehrte Damen und Herren,

ich finde smartphonefreie Abende sehr gut. Viele Menschen schauen zu lange auf das Handy und können dann in der Nacht nicht gut schlafen. Ich lege mein Handy abends manchmal weg, trinke einen Tee und lese ein Buch. Das hilft mir immer sehr. Deshalb sollten alle Menschen am Abend weniger am Handy sein.

Mit freundlichen Grüßen`,
          marks: [
            ['Sehr geehrte Damen und Herren,', 'trap'],
            ['Deshalb sollten alle Menschen am Abend weniger am Handy sein.', 'clue'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Wrong text type (formal letter greeting and sign-off in a forum), completely ignores Sören’s point, and forgets to mention any disadvantage of phone-free evenings.',
            ne: 'अनलाइन फोरममा औपचारिक चिठीको सुरुवात–अन्त्य लेख्नु गलत ढाँचा हो। सोरेनको कुरामा कुनै प्रतिक्रिया छैन र बेफाइदाको बुँदा पनि छुटेको छ।',
          },
        },
      },

      // ────────────────────────────────────────────────────────────────────────
      // SCHREIBEN TEIL 3 · Formelle E-Mail (Sie · ~40 Wörter · 20 Punkte)
      // ────────────────────────────────────────────────────────────────────────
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
          'Die Stadtwerke haben für kommenden Dienstag um 10:00 Uhr einen Termin in Ihrer Wohnung angesetzt, um einen neuen intelligenten Stromzähler einzubauen. Zu dieser Uhrzeit haben Sie jedoch eine wichtige Prüfung an der Universität. Schreiben Sie eine kurze, höfliche E-Mail (ca. 40 Wörter) an den Kundenberater Herrn Albrecht.',
        bullets: [
          {
            de: 'Entschuldigen Sie sich höflich und nennen Sie den Grund, warum Sie den Termin verschieben müssen.',
            en: 'Apologize politely and explain why you need to move the Tuesday appointment.',
            ne: 'विनम्र रूपमा माफी माग्नुहोस् र मंगलबारको समय सार्नुपर्ने कारण लेख्नुहोस्।',
          },
          {
            de: 'Schlagen Sie einen neuen Termin (z. B. Donnerstagnachmittag) vor oder fragen Sie nach einer Alternative.',
            en: 'Propose a new slot (e.g., Thursday afternoon) or ask for an alternative.',
            ne: 'नयाँ समय (जस्तै बिहीबार दिउँसो) प्रस्ताव गर्नुहोस् वा विकल्प सोध्नुहोस्।',
          },
          {
            de: 'Verwenden Sie eine korrekte formelle Anrede, großgeschriebenes „Sie / Ihnen“ und eine Grußformel.',
            en: 'Use formal greeting, capitalized "Sie / Ihnen", and a formal sign-off.',
            ne: 'औपचारिक सम्बोधन, ठूलो अक्षरमा "Sie / Ihnen" र औपचारिक अन्त्य प्रयोग गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Register (Sie)',
            en: 'Formal opening ("Sehr geehrter Herr Albrecht,"), capitalized Sie/Ihnen/Ihr, and "Mit freundlichen Grüßen".',
            ne: '"Sehr geehrter Herr Albrecht,", ठूलो अक्षरमा Sie/Ihnen/Ihr र "Mit freundlichen Grüßen" को शुद्ध प्रयोग।',
          },
          {
            criterion: 'Inhalt komplett',
            en: 'Polite apology, clear exam reason, and concrete replacement time in ~40–55 concise words.',
            ne: 'माफी, परीक्षाको स्पष्ट कारण र नयाँ समय प्रस्ताव करिब ४०–५५ सटिक शब्दमा।',
          },
          {
            criterion: 'Höflichkeit',
            en: 'Polite phrasing ("Leider muss ich …", "Könnten wir …", "Vielen Dank für Ihr Verständnis").',
            ne: 'विनम्र भाषा ("Leider muss ich …", "Könnten wir …", "Vielen Dank für Ihr Verständnis")।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Comma after greeting, lowercase start on the next line, and spotless spelling.',
            ne: 'सम्बोधनपछि कमा, अर्को हरफ सानो अक्षरबाट सुरु र शुद्ध हिज्जे।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrter Herr Albrecht,

leider muss ich den Termin für den Zählerwechsel am Dienstag um 10:00 Uhr absagen, da ich zur gleichen Zeit eine wichtige Prüfung schreibe. Dafür bitte ich um Entschuldigung.

Könnten wir stattdessen einen neuen Termin am Donnerstagnachmittag ab 14:00 Uhr vereinbaren?

Vielen Dank für Ihr Verständnis!

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrter Herr Albrecht,', 'clue'],
            ['leider muss ich den Termin für den Zählerwechsel am Dienstag um 10:00 Uhr absagen', 'answer'],
            ['da ich zur gleichen Zeit eine wichtige Prüfung schreibe.', 'answer'],
            ['Könnten wir stattdessen einen neuen Termin am Donnerstagnachmittag ab 14:00 Uhr vereinbaren?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: '54 concise words in spotless formal "Sie" register: polite apology, clear exam reason ("da …"), Konjunktiv II request ("Könnten wir …"), and capitalized "Ihr".',
            ne: '५४ सटिक शब्दमा निर्दोष औपचारिक शैली छ: विनम्र माफी, परीक्षाको स्पष्ट कारण, "Könnten wir…" बाट नयाँ समयको प्रस्ताव र ठूलो अक्षरमा "Ihr" को शुद्ध प्रयोग छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Herr Albrecht,

ich kann am Dienstag um 10 Uhr nicht zu Hause sein, weil ich eine Prüfung habe. Bitte schicken sie den Techniker an einem anderen Tag! Danke!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Hallo Herr Albrecht,', 'trap'],
            ['Bitte schicken sie den Techniker an einem anderen Tag!', 'trap'],
            ['Liebe Grüße', 'trap'],
          ],
          why: {
            en: 'Mixes informal greetings ("Hallo", "Liebe Grüße") into a formal email, writes lowercase "sie", sounds demanding with an exclamation mark, and fails to suggest a concrete replacement day.',
            ne: 'औपचारिक इमेलमा "Hallo" र "Liebe Grüße" मिल्दैन, "sie" सानो अक्षरमा लेखियो, आदेश दिएजस्तो रूखो सुनियो र नयाँ मितिको ठोस प्रस्ताव पनि छुटेको छ।',
          },
        },
      },
    ],
  },

  sprechen: {
    prepMin: 15,
    parts: [
      // ────────────────────────────────────────────────────────────────────────
      // SPRECHEN TEIL 1 · Gemeinsam planen (prep 15m · speak ~3m)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Gemeinsam planen',
        prepMin: 15,
        speakMin: 3,
        modeLabel: { en: 'Pair planning', ne: 'जोडी योजना' },
        cardType: 'cards',
        directionsDe:
          'Ihre Deutschkurs-Gruppe möchte im Stadtteil einen kostenlosen „Technik-Hilfe-Nachmittag“ für Nachbarinnen, Nachbarn und ältere Menschen organisieren (z. B. Online-Bürgeramt, sichere Passwörter und Handy-Apps). Planen Sie die Veranstaltung gemeinsam mit Ihrer Partnerin / Ihrem Partner anhand der vier Punkte.',
        promptTitle: 'Einen kostenlosen „Technik-Hilfe-Nachmittag“ im Stadtteil planen',
        cards: [
          {
            head: '1. Wann & wo?',
            prompt: 'Welcher Tag, welche Uhrzeit und welcher Raum eignen sich am besten?',
            cue: 'Samstagnachmittag 14–17 Uhr · Stadtbibliothek / Bürgerhaus',
          },
          {
            head: '2. Themen & Stationen',
            prompt: 'Bei welchen digitalen Alltagsfragen bieten Sie konkrete Hilfe an?',
            cue: 'Online-Bürgeramt · Passwörter & 2FA · Fahrkarten-App',
          },
          {
            head: '3. Werbung & Einladung',
            prompt: 'Wie erfahren möglichst viele ältere und technikunsichere Nachbarn davon?',
            cue: 'Zettel in Bäckereien & Apotheken · Aushang im Haus',
          },
          {
            head: '4. Technik & Verpflegung',
            prompt: 'Was brauchen Sie vor Ort (WLAN, Steckdosen) und was gibt es zu trinken?',
            cue: 'WLAN-Passwort testen · Mehrfachstecker · Tee & Kekse',
          },
        ],
        partnerCues: [
          {
            speaker: 'Fabian (Partner)',
            gender: 'male',
            de: 'Tolle Idee mit dem Technik-Hilfe-Nachmittag! Sollen wir das lieber unter der Woche abends machen oder am Samstagnachmittag in der Stadtbibliothek?',
            en: 'Great idea about the tech-help afternoon! Should we do it on a weekday evening or Saturday afternoon at the city library?',
            ne: 'टेक–हेल्प दिउँसोको कार्यक्रम गज्जब छ! हप्ताको दिन साँझतिर गरौँ कि शनिबार दिउँसो पुस्तकालयमा ठीक होला?',
          },
          {
            speaker: 'Fabian (Partner)',
            gender: 'male',
            de: 'Und wie erreichen wir vor allem ältere Nachbarn, die vielleicht gar nicht in sozialen Netzwerken unterwegs sind?',
            en: 'And how do we reach older neighbors who might not use social media at all?',
            ne: 'अनि सोसल मिडिया नचलाउने पाका छिमेकीहरूसम्म यो खबर कसरी पुर्‍याउने त?',
          },
          {
            speaker: 'Fabian (Partner)',
            gender: 'male',
            de: 'Ich kann mich um die Verlängerungskabel und den WLAN-Zugang kümmern – bringst du dafür Tee und Kekse mit?',
            en: 'I can handle the extension cords and Wi-Fi access — will you bring tea and cookies?',
            ne: 'म एक्सटेन्सन तार र वाइफाइको व्यवस्था मिलाउँछु — अनि तिमी चिया र बिस्कुट ल्याउँछ्यौ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Fabian! Ich freue mich, dass wir den Technik-Hilfe-Nachmittag zusammen planen. Was meinst du: Passt der nächste Samstagnachmittag von 14 bis 17 Uhr im Gruppenraum der Stadtbibliothek?',
            marks: [
              ['Passt der nächste Samstagnachmittag von 14 bis 17 Uhr im Gruppenraum der Stadtbibliothek?', 'answer'],
            ],
          },
          {
            speaker: 'Fabian',
            gender: 'male',
            de: 'Ja, Samstag finde ich viel besser als einen Abend unter der Woche, weil wir aus dem Kurs dann alle Zeit haben und ältere Gäste im Hellen nach Hause kommen. Außerdem gibt es in der Bibliothek einen Aufzug.',
            marks: [['Samstag finde ich viel besser', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Genau! Kommen wir zu den Themen. Wie wäre es, wenn wir drei feste Tische aufbauen? An Tisch eins helfen wir bei Online-Terminen fürs Bürgeramt, an Tisch zwei richten wir sichere Passwörter ein, und an Tisch drei erklären wir digitale Zug- und Busfahrkarten.',
            marks: [
              ['Wie wäre es, wenn wir drei feste Tische aufbauen?', 'answer'],
              ['Online-Terminen fürs Bürgeramt', 'clue'],
              ['sichere Passwörter ein', 'clue'],
            ],
          },
          {
            speaker: 'Fabian',
            gender: 'male',
            de: 'Super übersichtlich! Ich übernehme gerne den Tisch zu Passwörtern und Zwei-Faktor-Schutz. Aber wie machen wir Werbung, wenn viele Senioren gar kein Instagram lesen?',
            marks: [['wie machen wir Werbung', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Da hast du völlig recht! Am besten drucken wir Plakate in großer, gut lesbarer Schrift und fragen in den Bäckereien, Apotheken und Arztpraxen hier im Viertel, ob wir sie aufhängen dürfen. Zusätzlich können wir einen Zettel im eigenen Hausflur anbringen.',
            marks: [
              ['Plakate in großer, gut lesbarer Schrift', 'answer'],
              ['in den Bäckereien, Apotheken und Arztpraxen', 'answer'],
            ],
          },
          {
            speaker: 'Fabian',
            gender: 'male',
            de: 'Perfekt! Dann gestalte ich heute Abend das Plakat. Was brauchen wir am Samstag noch an Technik und Verpflegung?',
            marks: [['an Technik und Verpflegung', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Wir sollten das WLAN im Gruppenraum vorher testen und zwei Mehrfachstecker mitbringen, falls die Akkus leer werden. Wenn du dich um die Kabel und den Raum kümmerst, bringe ich zwei Thermoskannen mit Tee, Kaffee und eine große Packung Kekse mit.',
            marks: [
              ['das WLAN im Gruppenraum vorher testen und zwei Mehrfachstecker mitbringen', 'answer'],
              ['zwei Thermoskannen mit Tee, Kaffee und eine große Packung Kekse', 'answer'],
            ],
          },
          {
            speaker: 'Fabian',
            gender: 'male',
            de: 'Abgemacht! Ich reserviere morgen früh den Raum in der Bibliothek und schicke dir danach das fertige Plakat. Bis dann!',
            marks: [['Abgemacht!', 'clue']],
          },
        ],
        examinerWatch: {
          en: 'Show real teamwork: respond to your partner’s point first ("Da hast du völlig recht!"), make polite proposals ("Wie wäre es, wenn…"), split tasks clearly, and cover all 4 cards smoothly.',
          ne: 'साँचो सहकार्य देखाउनुहोस्: पहिला साथीको कुरामा प्रतिक्रिया दिनुहोस् ("Da hast du völlig recht!"), विनम्र प्रस्ताव राख्नुहोस् ("Wie wäre es, wenn…"), काम स्पष्ट बाँड्नुहोस् र चारै बुँदा समेट्नुहोस्।',
        },
      },

      // ────────────────────────────────────────────────────────────────────────
      // SPRECHEN TEIL 2 · Ein Thema präsentieren (5 slides · prep 15m · speak ~3m)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Ein Thema präsentieren',
        prepMin: 15,
        speakMin: 3,
        modeLabel: { en: '5-slide presentation', ne: '५-स्लाइड प्रस्तुति' },
        cardType: 'slides5',
        directionsDe:
          'Halten Sie eine kurze, gut strukturierte Präsentation (ca. 3 Minuten) mithilfe der fünf Folien. Sprechen Sie frei anhand kurzer Stichwörter und verbinden Sie die einzelnen Folien flüssig.',
        promptTitle: 'Immer mehr Ämter und Dienste digital – erleichtert das unseren Alltag?',
        cards: [
          {
            head: 'Folie 1 · Thema & Aufbau',
            prompt: 'Stellen Sie Ihr Thema vor und nennen Sie kurz die vier Schritte Ihres Vortrags.',
            cue: 'Begrüßung · Thema · Ablauf',
          },
          {
            head: 'Folie 2 · Persönliche Erfahrung',
            prompt: 'Berichten Sie, welche digitalen Dienste und Sicherheitsregeln Sie selbst im Alltag nutzen.',
            cue: 'Online-Bürgeramt · Passwort-Manager · Handy-Pause abends',
          },
          {
            head: 'Folie 3 · Situation im Heimatland Nepal',
            prompt: 'Wie verbreitet sind digitale Zahlungen und Online-Ämter in Nepal?',
            cue: 'Kathmandu QR-Zahlungen & Apps · Unterschied Stadt vs. Dorf',
          },
          {
            head: 'Folie 4 · Vor- und Nachteile',
            prompt: 'Welche Vorteile hat der digitale Alltag und welche Risiken oder Probleme gibt es?',
            cue: '+ Zeit sparen, 24/7 · − Passwort-Risiko, Hürden für Ältere',
          },
          {
            head: 'Folie 5 · Eigene Meinung & Abschluss',
            prompt: 'Fassen Sie Ihre Meinung klar zusammen und bedanken Sie sich bei den Zuhörern.',
            cue: 'Fazit (digital + persönliche Hilfe) · Dank · Fragen',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, bitte beginnen Sie nun mit Ihrer Präsentation. Wir hören Ihnen gerne zu.',
            en: 'Ms. Shrestha, please start your presentation now. We are glad to listen.',
            ne: 'सुश्री श्रेष्ठ, अब कृपया आफ्नो प्रस्तुति सुरु गर्नुहोस्। हामी ध्यान दिएर सुन्दै छौँ।',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Herzlichen Dank für Ihren strukturierten Vortrag! Jetzt kommen wir zur Rückmeldung und den Fragen.',
            en: 'Thank you very much for your well-structured talk! Now let us move to feedback and questions.',
            ne: 'तपाईंको व्यवस्थित प्रस्तुतिको लागि धेरै धन्यवाद! अब प्रतिक्रिया र प्रश्नोत्तरमा जाऔँ।',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi Shrestha (Folie 1)',
            gender: 'female',
            de: 'Guten Tag zusammen! Ich möchte heute über das Thema „Immer mehr Ämter und Dienste digital – erleichtert das unseren Alltag?“ sprechen. Zuerst erzähle ich kurz von meinen persönlichen Erfahrungen, dann beschreibe ich die Situation in meinem Heimatland Nepal. Danach vergleiche ich Vor- und Nachteile und schließe mit meiner eigenen Meinung ab.',
            marks: [
              ['Ich möchte heute über das Thema', 'clue'],
              ['Zuerst erzähle ich kurz von meinen persönlichen Erfahrungen', 'clue'],
              ['schließe mit meiner eigenen Meinung ab.', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha (Folie 2)',
            gender: 'female',
            de: 'Kommen wir zu meinen persönlichen Erfahrungen. Hier in Deutschland erledige ich schon sehr viel digital: Meine Termine beim Bürgeramt habe ich online gebucht, mein Semesterticket ist auf dem Handy, und für sichere Zugänge nutze ich seit letztem Semester einen Passwort-Manager mit Zwei-Faktor-Schutz. Gleichzeitig merke ich, dass mir abends bewusste Pausen ohne Smartphone guttun, damit ich besser schlafe.',
            marks: [
              ['Kommen wir zu meinen persönlichen Erfahrungen.', 'clue'],
              ['nutze ich seit letztem Semester einen Passwort-Manager mit Zwei-Faktor-Schutz.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha (Folie 3)',
            gender: 'female',
            de: 'Jetzt möchte ich auf die Situation in meinem Heimatland Nepal eingehen. In Kathmandu hat sich die Technik in den letzten Jahren rasant entwickelt: Selbst an kleinen Obstständen oder im Café bezahlen junge Leute heute fast überall per QR-Code auf dem Handy, und auch viele staatliche Termine wie für den Reisepass bucht man online. In kleineren Bergdörfern und bei älteren Verwandten sieht es jedoch anders aus – dort bleibt stabiles Internet oft knapp, und persönliche Schalter mit geduldiger Hilfe sind weiter unverzichtbar.',
            marks: [
              ['Jetzt möchte ich auf die Situation in meinem Heimatland Nepal eingehen.', 'clue'],
              ['bezahlen junge Leute heute fast überall per QR-Code auf dem Handy', 'answer'],
              ['persönliche Schalter mit geduldiger Hilfe sind weiter unverzichtbar.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha (Folie 4)',
            gender: 'female',
            de: 'Natürlich bringt die Digitalisierung sowohl Vorteile als auch Nachteile mit sich. Ein großer Vorteil ist, dass man rund um die Uhr von zu Hause aus Anträge stellen kann und keine langen Warteschlangen im Amt hat. Auf der anderen Seite entstehen neue Risiken wie Passwortdiebstahl oder Betrug im Internet, und Menschen ohne Smartphone oder Computerkenntnisse fühlen sich schnell ausgeschlossen.',
            marks: [
              ['sowohl Vorteile als auch Nachteile', 'clue'],
              ['rund um die Uhr von zu Hause aus Anträge stellen kann', 'answer'],
              ['neue Risiken wie Passwortdiebstahl oder Betrug im Internet', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha (Folie 5)',
            gender: 'female',
            de: 'Zusammenfassend finde ich, dass digitale Ämter und Dienste unseren Alltag enorm erleichtern – vorausgesetzt, die Sicherheit stimmt und persönliche Beratungsstellen bleiben als Alternative offen. So profitieren wirklich alle Generationen. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen an mich?',
            marks: [
              ['Zusammenfassend finde ich, dass digitale Ämter und Dienste unseren Alltag enorm erleichtern', 'answer'],
              ['Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen an mich?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Aim for ~35 seconds per slide with clear transitions ("Kommen wir zu…", "Auf der anderen Seite…", "Zusammenfassend…"). Comparing Kathmandu’s QR boom with rural Nepal makes Slide 3 concrete and memorable.',
          ne: 'हरेक स्लाइडमा करिब ३५ सेकेन्ड सहजै बोल्नुहोस् र जोड्ने वाक्य ("Kommen wir zu…", "Auf der anderen Seite…", "Zusammenfassend…") प्रयोग गर्नुहोस्। काठमाडौँको क्यूआर भुक्तानी र गाउँको अवस्थाको तुलनाले स्लाइड ३ लाई दमदार बनाउँछ।',
        },
      },

      // ────────────────────────────────────────────────────────────────────────
      // SPRECHEN TEIL 3 · Über ein Thema sprechen (Feedback & Fragen · ~2m)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'Über ein Thema sprechen (Feedback & Fragen)',
        prepMin: 0,
        speakMin: 2,
        modeLabel: { en: 'Feedback & Q&A', ne: 'प्रतिक्रिया र प्रश्नोत्तर' },
        cardType: 'cards',
        directionsDe:
          'Nach der Präsentation geben Sie eine kurze, höfliche Rückmeldung und stellen eine passende Frage. Danach beantworten Sie spontan die Rückfragen Ihrer Partnerin / Ihres Partners und der Prüfenden.',
        promptTitle: 'Rückmeldung geben und spontan auf Anschlussfragen reagieren',
        cards: [
          {
            head: '1. Rückmeldung geben',
            prompt: 'Nennen Sie konkret einen Punkt, der Ihnen an der Präsentation besonders gefallen hat.',
            cue: 'Mir hat besonders gefallen, wie du … beschrieben hast.',
          },
          {
            head: '2. Rückfrage & spontane Antwort',
            prompt: 'Stellen Sie eine offene Frage zum Thema und antworten Sie flüssig mit Begründung.',
            cue: 'Das ist eine spannende Frage! Ich mache es so, dass …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Fabian (Partner)',
            gender: 'male',
            de: 'Vielen Dank für deinen tollen Vortrag, Lakshmi! Besonders spannend fand ich den Vergleich zwischen Kathmandu und den Dörfern in Nepal. Eine Frage hätte ich noch: Wie schaffst du es im Alltag, dir all deine verschiedenen Passwörter zu merken, ohne durcheinanderzukommen?',
            en: 'Thanks for your great talk, Lakshmi! I really liked the comparison between Kathmandu and rural villages in Nepal. One question: how do you keep track of all your different passwords without mixing them up?',
            ne: 'राम्रो प्रस्तुतिको लागि धन्यवाद लक्ष्मी! काठमाडौँ र नेपालका गाउँको तुलना मलाई साह्रै मन पर्‍यो। एउटा प्रश्न: यति धेरै फरक पासवर्डहरू नबिर्सीकन तिमी कसरी सम्झन्छ्यौ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Und eine kurze Frage von mir: Sollten Schulen schon früh unterrichten, wie man sicher mit Passwörtern, Daten und digitalen Formularen umgeht?',
            en: 'And a quick question from me: should schools teach early on how to handle passwords, personal data, and digital forms safely?',
            ne: 'मेरो तर्फबाट एउटा छोटो प्रश्न: के स्कुलमै सानैदेखि पासवर्ड, डेटा सुरक्षा र डिजिटल फारमको सही प्रयोग सिकाउनुपर्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Fabian (Partner)',
            gender: 'male',
            de: 'Vielen Dank für deine sehr klare Präsentation, Lakshmi! Mir hat besonders gut gefallen, wie du die QR-Zahlungen in Kathmandu beschrieben hast. Mich würde interessieren: Wie behältst du bei so vielen Online-Konten den Überblick über deine Passwörter?',
            marks: [['Mir hat besonders gut gefallen', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Danke für die nette Rückmeldung, Fabian! Das ist eine sehr gute Frage. Früher habe ich leider auch oft ähnliche Wörter benutzt, aber jetzt verwende ich einen Passwort-Manager. So muss ich mir nur noch einen einzigen langen Satz als Hauptpasswort merken, und für wichtige Konten nutze ich zusätzlich einen Bestätigungscode auf dem Handy.',
            marks: [
              ['Danke für die nette Rückmeldung', 'clue'],
              ['muss ich mir nur noch einen einzigen langen Satz als Hauptpasswort merken', 'answer'],
              ['zusätzlich einen Bestätigungscode auf dem Handy.', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Eine letzte Frage noch: Sollten Jugendliche schon in der Schule lernen, wie man sich online vor Datenklau schützt und digitale Ämter nutzt?',
            marks: [['schon in der Schule lernen', 'clue']],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, auf jeden Fall! Denn fast alle Jugendlichen haben heute ein Smartphone, lernen aber oft erst durch eigene Fehler, wie gefährlich schwache Passwörter oder falsche Links sein können. Praktische Übungen im Unterricht helfen ihnen nicht nur selbst, sondern sie können danach auch ihren Eltern oder Großeltern zu Hause helfen.',
            marks: [
              ['wie gefährlich schwache Passwörter oder falsche Links sein können.', 'answer'],
              ['können danach auch ihren Eltern oder Großeltern zu Hause helfen.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Avoid one-word answers. Start with a brief thank-you, take a natural beat ("Das ist eine sehr gute Frage."), and reply in 2–3 connected sentences with a clear reason ("denn / weil").',
          ne: 'एक शब्दमा उत्तर नदिनुहोस्। पहिला धन्यवाद दिनुहोस्, "Das ist eine sehr gute Frage." भन्दै सहज सुरुवात गर्नुहोस् र कारणसहित २–३ स्पष्ट वाक्यमा उत्तर दिनुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_13
