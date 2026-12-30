// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 15
// Theme: Datenschutz & Digitale Verwaltung (Elektronische Patientenakte, Videoüberwachung auf Plätzen, Digitale Bürgerämter, Biometrisches Bezahlen, Vereins-Datenschutzordnung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_15 = {
  id: 'b2-15',
  level: 'b2',
  title: 'Übungssatz 15 · Datenschutz & Digitale Verwaltung',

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
            prompt: 'Im Bürgeramt kann man seit diesem Monat überhaupt keine Termine mehr telefonisch vereinbaren.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wofür steht im Eingangsbereich des Bürgeramts ein neues Selbstbedienungsterminal bereit?',
            options: [
              { key: 'a', label: 'a', text: 'Für die Beantragung einer neuen Steuerklasse.' },
              { key: 'b', label: 'b', text: 'Für die Beratung bei Rentenfragen.' },
              { key: 'c', label: 'c', text: 'Für die Aufnahme biometrischer Passfotos vor Ort.' },
            ],
            answer: 'c',
          },
        ],
        clips: [
          // --- TEXT 1 (Aufgaben 1–2) ---
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Sag mal, Lakshmi, hast du der neuen elektronischen Patientenakte eigentlich widersprochen? In meiner WG meinen fast alle, dass Krankheitsdaten auf keinen Fall digital gespeichert werden sollten.',
                marks: [
                  ['der neuen elektronischen Patientenakte eigentlich widersprochen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Ich habe lange überlegt, weil mir der Schutz sensibler Diagnosen wirklich am Herzen liegt. Allerdings habe ich die Akte bewusst aktiv gelassen. In der App meiner Krankenkasse kann ich nämlich einzelne vertrauliche Befunde für andere Praxen sperren, während mein Impfpass und meine Allergien im Notfall sofort abrufbar sind.',
                marks: [
                  ['weil mir der Schutz sensibler Diagnosen wirklich am Herzen liegt', 'trap'],
                  ['Allerdings habe ich die Akte bewusst aktiv gelassen', 'answer'],
                  ['einzelne vertrauliche Befunde für andere Praxen sperren', 'clue'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Das klingt deutlich durchdachter, als ich dachte. Ich wollte gestern zum ersten Mal meine Medikamentenliste über die Kassen-App abrufen, aber das hat gar nicht geklappt. Meine Gesundheitskarte hatte ich dabei, und meine Stammapotheke arbeitet längst komplett digital. Mir fehlte schlicht die persönliche Geheimnummer für die Karte, die ich erst noch per Post bei der Kasse bestellen muss.',
                marks: [
                  ['Meine Gesundheitskarte hatte ich dabei', 'trap'],
                  ['meine Stammapotheke arbeitet längst komplett digital', 'trap'],
                  ['Mir fehlte schlicht die persönliche Geheimnummer für die Karte, die ich erst noch per Post bei der Kasse bestellen muss', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Lakshmi hat die elektronische Patientenakte wegen Datenschutzbedenken vollständig abgelehnt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Einräumung-dann-Wende-Falle',
                  en: 'Concern-then-pivot trap',
                  ne: 'सुरुमा चिन्ता जनाएर पल्टिने जाल',
                },
                evidence: 'Allerdings habe ich die Akte bewusst aktiv gelassen.',
                explain: {
                  en: 'Lakshmi cares about protecting sensitive diagnoses, but right after “Allerdings” she says she deliberately kept the file active and blocks individual records selectively.',
                  ne: 'लक्ष्मी संवेदनशील रिपोर्टको सुरक्षाप्रति सचेत छिन्, तर “Allerdings” पछि उनले फाइल जानाजानी चालु नै राखेको र चाहिएका रिपोर्ट मात्र लक गर्ने बताउँछिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Warum konnte Moritz gestern seine Medikamentenliste nicht in der App einsehen?',
                options: [
                  { key: 'a', label: 'a', text: 'Er hatte seine Gesundheitskarte zu Hause vergessen.' },
                  { key: 'b', label: 'b', text: 'Er besaß noch nicht die erforderliche Geheimnummer für seine Karte.' },
                  { key: 'c', label: 'c', text: 'Seine Apotheke unterstützt noch keine digitalen Daten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Ruled-out details trap',
                  ne: 'अस्वीकार गरिएका कारणको जाल',
                },
                evidence: 'Mir fehlte schlicht die persönliche Geheimnummer für die Karte, die ich erst noch per Post bei der Kasse bestellen muss.',
                explain: {
                  en: 'Moritz had his card with him and his pharmacy is fully digital. He only lacked the personal PIN for his health card, which he still needs to order by mail.',
                  ne: 'मोरिट्जसँग कार्ड थियो र फार्मेसी पनि पूरै डिजिटल छ। उनलाई कार्डको गोप्य पिन नम्बर मात्र नपुगेको हो जुन बिमा कम्पनीबाट हुलाकमार्फत मगाउन बाँकी छ।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Albrecht',
                gender: 'male',
                de: 'Guten Tag! Ich ziehe nächste Woche innerhalb der Stadt um und brauche außerdem einen neuen Reisepass. Muss ich für die Ummeldung meines Wohnsitzes wirklich noch persönlich am Schalter erscheinen?',
                marks: [
                  ['für die Ummeldung meines Wohnsitzes wirklich noch persönlich am Schalter erscheinen', 'clue'],
                ],
              },
              {
                speaker: 'Frau Yildiz',
                gender: 'female',
                de: 'Für die reine Ummeldung nicht mehr, Herr Albrecht. Wenn die Online-Funktion Ihres Personalausweises freigeschaltet ist, erledigen Sie den gesamten Wohnsitzwechsel bequem von zu Hause über unser Stadtportal – der Adressaufkleber kommt anschließend kostenlos per Post.',
                marks: [
                  ['Wenn die Online-Funktion Ihres Personalausweises freigeschaltet ist, erledigen Sie den gesamten Wohnsitzwechsel bequem von zu Hause über unser Stadtportal', 'answer'],
                ],
              },
              {
                speaker: 'Herr Albrecht',
                gender: 'male',
                de: 'Das spart mir enorm viel Zeit! Aber den neuen Reisepass muss ich ja hier beantragen und später wieder abholen. Soll ich für die Abholung gleich einen Termin am frühen Morgen buchen oder mir das Dokument einfach zuschicken lassen?',
                marks: [
                  ['einen Termin am frühen Morgen buchen', 'trap'],
                  ['das Dokument einfach zuschicken lassen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Yildiz',
                gender: 'female',
                de: 'Unsere Morgentermine sind leider auf vier Wochen hinaus ausgebucht, und beim Postversand müssten Sie persönlich an der Haustür unterschreiben, was für Berufstätige oft unpraktisch ist. Am unkompliziertesten nutzen Sie unsere neue Abholstation draußen vor dem Rathaus: Sobald der Pass fertig ist, erhalten Sie eine Nachricht mit Abholcode und können ihn rund um die Uhr aus dem Schließfach nehmen.',
                marks: [
                  ['Morgentermine sind leider auf vier Wochen hinaus ausgebucht', 'trap'],
                  ['beim Postversand müssten Sie persönlich an der Haustür unterschreiben', 'trap'],
                  ['Am unkompliziertesten nutzen Sie unsere neue Abholstation draußen vor dem Rathaus', 'answer'],
                  ['rund um die Uhr aus dem Schließfach nehmen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Mit freigeschalteter Online-Ausweisfunktion lässt sich ein Umzug innerhalb der Stadt komplett online melden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Bedingungs-Genauigkeit',
                  en: 'Condition-match precision',
                  ne: 'सर्त ठ्याक्कै मिल्ने प्रश्न',
                },
                evidence: 'Wenn die Online-Funktion Ihres Personalausweises freigeschaltet ist, erledigen Sie den gesamten Wohnsitzwechsel bequem von zu Hause über unser Stadtportal',
                explain: {
                  en: 'Frau Yildiz confirms that once the online ID function is enabled, the entire address change can be completed from home on the city portal.',
                  ne: 'Frau Yildiz ले परिचयपत्रको अनलाइन सुविधा चालु भए घरबाटै सहरको पोर्टलमार्फत ठेगाना परिवर्तन गर्न सकिने स्पष्ट पारेकी छन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wie rät die Sachbearbeiterin Herrn Albrecht, seinen neuen Reisepass abzuholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Über ein rund um die Uhr zugängliches Schließfach vor dem Gebäude.' },
                  { key: 'b', label: 'b', text: 'Bei einem eigens gebuchten Schaltertermin am frühen Morgen.' },
                  { key: 'c', label: 'c', text: 'Per persönlicher Zustellung direkt an der Wohnungstür.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte-Optionen-Falle',
                  en: 'Ruled-out options trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Am unkompliziertesten nutzen Sie unsere neue Abholstation draußen vor dem Rathaus ... rund um die Uhr aus dem Schließfach nehmen.',
                explain: {
                  en: 'Morning slots are booked out for four weeks and postal delivery requires signing at the door; she recommends the 24-hour pickup locker outside city hall.',
                  ne: 'बिहानको समय चार हप्तासम्म खाली छैन र हुलाकमा घरमै हस्ताक्षर गर्नुपर्छ; त्यसैले उनले २४ घण्टा खुल्ने बाहिरको लकर स्टेसन सुझाउँछिन्।',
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
                de: 'Seit einem halben Jahr testet Hannover auf dem Bahnhofsvorplatz ein neues intelligentes Kamerasystem. Unser Reporter Janek Weber hat sich die ersten Zwischenergebnisse der Stadt genauer angeschaut.',
                marks: [
                  ['ein neues intelligentes Kamerasystem', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'In sozialen Netzwerken kursierte anfangs das Gerücht, die Kameras würden sämtliche Gesichter automatisch mit Fahndungslisten der Polizei abgleichen. Das stimmt allerdings nicht: Eine automatische Gesichtserkennung ist aus rechtlichen Gründen komplett abgeschaltet. Die Software verpixelt alle Personen sofort und zählt lediglich, ob sich an Ausgängen gefährlich dichte Menschenmengen bilden.',
                marks: [
                  ['sämtliche Gesichter automatisch mit Fahndungslisten der Polizei abgleichen', 'trap'],
                  ['Eine automatische Gesichtserkennung ist aus rechtlichen Gründen komplett abgeschaltet', 'answer'],
                  ['zählt lediglich, ob sich an Ausgängen gefährlich dichte Menschenmengen bilden', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Die eigentliche Überraschung lieferte jedoch die Begleitstudie zur Sicherheit am Abend. Während die Zahl der Taschendiebstähle nahezu unverändert blieb und auch kaum weniger Fahrgäste den Platz überquerten, zeigte sich deutlich: Hellere Laternen und zusätzliche ansprechbare Ordnungskräfte beruhigten Konflikte weitaus wirksamer als jede Kamera am Mast.',
                marks: [
                  ['Zahl der Taschendiebstähle nahezu unverändert blieb', 'trap'],
                  ['kaum weniger Fahrgäste den Platz überquerten', 'trap'],
                  ['Hellere Laternen und zusätzliche ansprechbare Ordnungskräfte beruhigten Konflikte weitaus wirksamer als jede Kamera am Mast', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Das getestete Kamerasystem gleicht Gesichter auf dem Bahnhofsvorplatz automatisch mit Polizeidatenbanken ab.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gerücht-Widerlegung-Falle',
                  en: 'Debunked-rumor trap',
                  ne: 'हल्ला खण्डनको जाल',
                },
                evidence: 'Eine automatische Gesichtserkennung ist aus rechtlichen Gründen komplett abgeschaltet.',
                explain: {
                  en: 'Matching faces against police databases was only a social-media rumor. The reporter explicitly clarifies that facial recognition is switched off and faces are blurred immediately.',
                  ne: 'प्रहरीको सूचीसँग अनुहार मिलाउँछ भन्ने सामाजिक सञ्जालको हल्ला मात्र हो। रिपोर्टरले कानुनी कारणले फेस-रिकग्निसन पूरै बन्द रहेको स्पष्ट पारेका छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Welches Ergebnis der Begleitstudie hat in Hannover am meisten überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Zahl der Taschendiebstähle ging innerhalb weniger Monate stark zurück.' },
                  { key: 'b', label: 'b', text: 'Viele Reisende mieden den Bahnhofsvorplatz wegen der neuen Masten.' },
                  { key: 'c', label: 'c', text: 'Bessere Beleuchtung und sichtbares Personal halfen gegen Streit mehr als Kameras.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-result trap',
                  ne: 'उल्टो नतिजाको जाल',
                },
                evidence: 'Hellere Laternen und zusätzliche ansprechbare Ordnungskräfte beruhigten Konflikte weitaus wirksamer als jede Kamera am Mast.',
                explain: {
                  en: 'Pickpocketing stayed nearly unchanged and passenger traffic did not drop (ruling out a and b). Brighter lights and approachable staff calmed disputes far better than cameras.',
                  ne: 'पकेटमारी खासै घटेन र यात्रुको संख्या पनि घटेन। बरु उज्यालो बत्ती र बोल्न मिल्ने सुरक्षाकर्मीले क्यामेराभन्दा धेरै राम्रो काम गरेको देखियो।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Tarik',
                gender: 'male',
                de: 'Hast du gesehen, Miriam? Unser Supermarkt an der Ecke hat jetzt zwei Schnellkassen, an denen man einfach mit der Handfläche bezahlen kann. Probierst du das mal aus, um in der Mittagspause schneller durchzukommen?',
                marks: [
                  ['einfach mit der Handfläche bezahlen', 'clue'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Auf keinen Fall, Tarik! Mir ist egal, ob ich dadurch zwei Minuten in der Schlange spare. Meine biometrischen Merkmale gehören nicht in die Kundendatenbank einer Handelsgruppe – da bleibe ich lieber bei meiner ganz normalen Girokarte oder bei Bargeld.',
                marks: [
                  ['Auf keinen Fall', 'clue'],
                  ['ob ich dadurch zwei Minuten in der Schlange spare', 'trap'],
                  ['Meine biometrischen Merkmale gehören nicht in die Kundendatenbank einer Handelsgruppe', 'answer'],
                ],
              },
              {
                speaker: 'Tarik',
                gender: 'male',
                de: 'Eigentlich hast du recht. Ich habe letzten Monat ja selbst meine Rabatt-App von dieser Kette gelöscht. Mein altes Smartphone lief damit zwar völlig stabil, und die wöchentlichen Gutscheine für Obst waren gar nicht schlecht. Als ich aber im Kleingedruckten las, dass mein komplettes Einkaufsprofil an externe Werbenetzwerke weitergeleitet wird, war für mich endgültig Schluss.',
                marks: [
                  ['Mein altes Smartphone lief damit zwar völlig stabil', 'trap'],
                  ['die wöchentlichen Gutscheine für Obst waren gar nicht schlecht', 'trap'],
                  ['dass mein komplettes Einkaufsprofil an externe Werbenetzwerke weitergeleitet wird, war für mich endgültig Schluss', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Miriam lehnt es ab, ihre Handfläche beim Supermarkt für schnelleres Bezahlen speichern zu lassen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Klare-Ablehnung-Prüfung',
                  en: 'Firm-refusal verification',
                  ne: 'स्पष्ट अस्वीकार चिन्ने प्रश्न',
                },
                evidence: 'Auf keinen Fall, Tarik! ... Meine biometrischen Merkmale gehören nicht in die Kundendatenbank einer Handelsgruppe',
                explain: {
                  en: 'Miriam firmly refuses (“Auf keinen Fall”) to store her biometric traits in a retail database even if it would save two minutes in line.',
                  ne: 'लाइनमा दुई मिनेट जोगिए पनि मिरियमले आफ्नो बायोमेट्रिक विवरण सुपरमार्केटको डाटाबेसमा राख्न सिधै अस्वीकार (“Auf keinen Fall”) गर्छिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Weshalb hat Tarik die Rabatt-App des Supermarkts vor Kurzem gelöscht?',
                options: [
                  { key: 'a', label: 'a', text: 'Seine Einkaufsdaten wurden an fremde Werbepartner weitergegeben.' },
                  { key: 'b', label: 'b', text: 'Die Anwendung funktionierte auf seinem älteren Handy nicht zuverlässig.' },
                  { key: 'c', label: 'c', text: 'Die versprochenen Rabatte auf frische Lebensmittel wurden gestrichen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausgeschlossene-Mängel-Falle',
                  en: 'Cleared-issues trap',
                  ne: 'नकारिएका समस्याको जाल',
                },
                evidence: 'Als ich aber im Kleingedruckten las, dass mein komplettes Einkaufsprofil an externe Werbenetzwerke weitergeleitet wird, war für mich endgültig Schluss.',
                explain: {
                  en: 'His phone ran the app smoothly and the fruit coupons were fine. Reading that his full purchase profile was shared with external ad networks made him delete it.',
                  ne: 'उनको फोनमा एप राम्ररी चल्थ्यो र फलफूलको कुपन पनि ठीकै थियो। तर किनमेलको पूरै विवरण बाहिरी विज्ञापन नेटवर्कमा जान्छ भन्ने पढेपछि उनले एप हटाए।',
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
                de: 'Noch ein Servicehinweis für alle, die sich ehrenamtlich engagieren: Am Donnerstagabend lädt die Verbraucherzentrale zu einem offenen Praxisabend zum Thema Datenschutz im Verein ein. Beraterin Petra Hartmann fasst das Programm zusammen.',
                marks: [
                  ['Datenschutz im Verein', 'clue'],
                ],
              },
              {
                speaker: 'Frau Hartmann',
                gender: 'female',
                de: 'Viele Vereinsmitglieder befürchten vorab, sie müssten ein eigenes Notebook samt kostenpflichtiger Sicherheitssoftware mitbringen. Das ist überhaupt nicht nötig: Alle Übungsgeräte sowie kostenlose Checklisten stellen wir im Seminarraum bereit.',
                marks: [
                  ['ein eigenes Notebook samt kostenpflichtiger Sicherheitssoftware mitbringen', 'trap'],
                  ['Alle Übungsgeräte sowie kostenlose Checklisten stellen wir im Seminarraum bereit', 'answer'],
                ],
              },
              {
                speaker: 'Frau Hartmann',
                gender: 'female',
                de: 'Während wir im vergangenen Herbst noch ausführlich über Sammelklagen gegen große soziale Netzwerke gesprochen haben, konzentrieren wir uns an diesem Donnerstag auf den konkreten Vereinsalltag. Statt komplizierter Programmiertechnik üben wir Schritt für Schritt, wie man Mitgliederlisten rechtssicher führt und saubere Foto-Einwilligungen für Turniere formuliert.',
                marks: [
                  ['im vergangenen Herbst noch ausführlich über Sammelklagen gegen große soziale Netzwerke', 'trap'],
                  ['Statt komplizierter Programmiertechnik', 'trap'],
                  ['wie man Mitgliederlisten rechtssicher führt und saubere Foto-Einwilligungen für Turniere formuliert', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Wer am Praxisabend teilnehmen möchte, muss einen eigenen Laptop mit gekaufter Schutzsoftware mitbringen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Mythos-Widerlegung-Falle',
                  en: 'Debunked-requirement trap',
                  ne: 'भ्रम खण्डनको जाल',
                },
                evidence: 'Alle Übungsgeräte sowie kostenlose Checklisten stellen wir im Seminarraum bereit.',
                explain: {
                  en: 'Frau Hartmann brings up bringing a laptop with paid software only to dismiss it (“Das ist überhaupt nicht nötig”) — everything is supplied free in the room.',
                  ne: 'आफ्नै ल्यापटप र सफ्टवेयर ल्याउनुपर्छ भन्ने डर उनले सिधै खण्डन गरेकी छन् — सबै उपकरण र चेकलिस्ट त्यहीँ नि:शुल्क उपलब्ध हुन्छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was steht am Donnerstagabend im Mittelpunkt des Praxisabends?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Programmieren eigener Verschlüsselungsprogramme.' },
                  { key: 'b', label: 'b', text: 'Das Einreichen von Sammelklagen gegen Internetkonzerne.' },
                  { key: 'c', label: 'c', text: 'Der rechtssichere Umgang mit Mitgliederdaten und Foto-Einwilligungen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Vergangenheit- & Kontrast-Falle',
                  en: 'Past-topic & contrast trap',
                  ne: 'अघिल्लो वर्षको विषय र विपरीत शब्दको जाल',
                },
                evidence: 'üben wir Schritt für Schritt, wie man Mitgliederlisten rechtssicher führt und saubere Foto-Einwilligungen für Turniere formuliert.',
                explain: {
                  en: 'Class-action lawsuits were last autumn (“im vergangenen Herbst”), and coding is ruled out (“Statt komplizierter Programmiertechnik”). Thursday focuses on compliant member lists and photo consent forms.',
                  ne: 'सामूहिक मुद्दा अघिल्लो शरदको विषय थियो र प्रोग्रामिङ पर्दैन (“Statt”)। बिहीबार सदस्य सूची र फोटो सहमतिको कानुनी अभ्यास सिकाइन्छ।',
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
          'Sie hören im Radio ein Interview mit Dr. Ulrike Brandt, der Leiterin des Projekts „Digitales Bürgeramt“ einer norddeutschen Großstadt. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Seit wann ist das zentrale Online-Portal der Stadt für Bürgerinnen und Bürger im Betrieb?',
          options: [
            { key: 'a', label: 'a', text: 'Seit sechs Monaten.' },
            { key: 'b', label: 'b', text: 'Seit drei Jahren.' },
            { key: 'c', label: 'c', text: 'Seit acht Jahren.' },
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
                de: 'Willkommen bei „Stadt und Gesellschaft“. Mein Gast im Studio ist heute Doktor Ulrike Brandt, die seit genau drei Jahren das zentrale Online-Portal ihrer Stadt leitet. Frau Brandt, was hat eigentlich den Ausschlag für diese umfassende Digitalisierung der Bürgerämter gegeben – wollten Sie damit vor allem Personalstellen einsparen?',
                marks: [
                  ['seit genau drei Jahren', 'clue'],
                  ['vor allem Personalstellen einsparen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Ulrike Brandt',
                gender: 'female',
                de: 'Keineswegs, Stellenabbau stand zu keinem Zeitpunkt auf unserer Agenda, und auch Druck von großen Softwarefirmen gab es nicht. Auslöser war eine schlichte Notlage: Für einen gewöhnlichen Personalausweis oder eine Meldebescheinigung mussten Einwohnerinnen und Einwohner zeitweise bis zu neun Wochen auf einen freien Schaltertermin warten. So konnten wir unmöglich weitermachen.',
                marks: [
                  ['Stellenabbau stand zu keinem Zeitpunkt auf unserer Agenda', 'trap'],
                  ['Druck von großen Softwarefirmen gab es nicht', 'trap'],
                  ['mussten Einwohnerinnen und Einwohner zeitweise bis zu neun Wochen auf einen freien Schaltertermin warten', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Nachdem Sie die ersten vierzig Anträge ins Netz gestellt hatten, wurden die Büros vermutlich schlagartig ruhiger, oder?',
                marks: [
                  ['schlagartig ruhiger', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Ulrike Brandt',
                gender: 'female',
                de: 'Das hatten wir tatsächlich gehofft, aber es kam ganz anders. Die Papierakten verschwanden natürlich nicht über Nacht, und verblüffenderweise stieg die Zahl der telefonischen Rückfragen im ersten halben Jahr sogar deutlich an. Viele Menschen hatten ihren Antrag zwar erfolgreich online abgeschickt, riefen danach aber vorsichtshalber an, um sicherzugehen, dass ihre Unterlagen auch wirklich angekommen sind.',
                marks: [
                  ['Papierakten verschwanden natürlich nicht über Nacht', 'trap'],
                  ['stieg die Zahl der telefonischen Rückfragen im ersten halben Jahr sogar deutlich an', 'answer'],
                  ['um sicherzugehen, dass ihre Unterlagen auch wirklich angekommen sind', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Auch aus der eigenen Verwaltung hört man ja hin und wieder Kritik. Welche Einwände Ihrer Mitarbeiterinnen und Mitarbeiter beschäftigen Sie am meisten?',
                marks: [
                  ['Einwände Ihrer Mitarbeiterinnen und Mitarbeiter', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Ulrike Brandt',
                gender: 'female',
                de: 'Eines möchte ich vorweg klarstellen: Die Beschäftigten blockieren Schulungen keineswegs, im Gegenteil, die Fortbildungen sind regelmäßig ausgebucht. Auch unscharfe Handyfotos bei Anträgen haben wir technisch schnell in den Griff bekommen. Mein größtes Sorgenkind bleibt jedoch, dass die Fachprogramme einzelner Ämter – etwa Standesamt, Zulassungsstelle und Sozialamt – noch immer nicht automatisch Daten miteinander austauschen können.',
                marks: [
                  ['Die Beschäftigten blockieren Schulungen keineswegs', 'trap'],
                  ['unscharfe Handyfotos bei Anträgen haben wir technisch schnell in den Griff bekommen', 'trap'],
                  ['dass die Fachprogramme einzelner Ämter – etwa Standesamt, Zulassungsstelle und Sozialamt – noch immer nicht automatisch Daten miteinander austauschen können', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Trotz des gut laufenden Portals halten Sie ausdrücklich an offenen Sprechstunden ohne Online-Termin fest. Warum leisten Sie sich diese doppelte Struktur?',
                marks: [
                  ['an offenen Sprechstunden ohne Online-Termin fest', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Ulrike Brandt',
                gender: 'female',
                de: 'Für mich ist das eine Frage der demokratischen Gerechtigkeit. Eine Behörde darf sich ihre Kundschaft nicht aussuchen wie ein privater Online-Shop. Wer kein modernes Smartphone besitzt, sich mit amtlichem Deutsch noch schwertut oder nach einem Wohnungsverlust schnelle Hilfe braucht, darf durch digitale Hürden niemals von staatlichen Leistungen abgeschnitten werden.',
                marks: [
                  ['Wer kein modernes Smartphone besitzt, sich mit amtlichem Deutsch noch schwertut oder nach einem Wohnungsverlust schnelle Hilfe braucht, darf durch digitale Hürden niemals von staatlichen Leistungen abgeschnitten werden', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Als Brücke dazwischen haben Sie vor einem Jahr digitale Lotsenstellen in mehreren Stadtteilbibliotheken eingerichtet. Wie wird dieses Angebot angenommen?',
                marks: [
                  ['digitale Lotsenstellen in mehreren Stadtteilbibliotheken', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Ulrike Brandt',
                gender: 'female',
                de: 'Hervorragend! Natürlich treffen die Ehrenamtlichen dort keinerlei rechtliche Entscheidungen, und die klassische Buchausleihe leidet darunter auch nicht. Stattdessen beobachten wir einen tollen Lerneffekt: Viele ältere Besucherinnen und Besucher brauchen nur ein einziges Mal ruhige Begleitung neben dem Bildschirm und trauen sich beim nächsten Antrag schon vollkommen selbstständig ins Portal.',
                marks: [
                  ['treffen die Ehrenamtlichen dort keinerlei rechtliche Entscheidungen', 'trap'],
                  ['klassische Buchausleihe leidet darunter auch nicht', 'trap'],
                  ['brauchen nur ein einziges Mal ruhige Begleitung neben dem Bildschirm und trauen sich beim nächsten Antrag schon vollkommen selbstständig ins Portal', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Ein Blick fünf Jahre voraus: Wie sieht für Sie eine wirklich bürgerfreundliche und zugleich datensparsame Verwaltung der Zukunft aus?',
                marks: [
                  ['bürgerfreundliche und zugleich datensparsame Verwaltung', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Ulrike Brandt',
                gender: 'female',
                de: 'Weder will ich unsere Daten an kommerzielle Rechenzentren im Ausland auslagern noch sämtliche persönlichen Beratungsbüros durch automatische Chatbots ersetzen. Mein Ziel ist das Prinzip der einmaligen Dateneingabe mit voller Kontrolle: Bürgerinnen und Bürger müssen Nachweise nicht fünfmal einreichen, sondern geben der Behörde gezielt per Knopfdruck frei, welches Amt ein Dokument abrufen darf – und sehen im Protokoll genau, wer es geöffnet hat.',
                marks: [
                  ['Daten an kommerzielle Rechenzentren im Ausland auslagern', 'trap'],
                  ['sämtliche persönlichen Beratungsbüros durch automatische Chatbots ersetzen', 'trap'],
                  ['das Prinzip der einmaligen Dateneingabe mit voller Kontrolle', 'answer'],
                  ['geben der Behörde gezielt per Knopfdruck frei, welches Amt ein Dokument abrufen darf – und sehen im Protokoll genau, wer es geöffnet hat', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was war der eigentliche Grund für die Digitalisierung der Bürgerämter?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Stadt wollte möglichst schnell Personalstellen abbauen.' },
                  { key: 'b', label: 'b', text: 'Große Softwareunternehmen drängten auf neue Verträge.' },
                  { key: 'c', label: 'c', text: 'Bürgerinnen und Bürger mussten viel zu lange auf Termine warten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinte-Ursachen-Falle',
                  en: 'Negated-motives trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Auslöser war eine schlichte Notlage: Für einen gewöhnlichen Personalausweis oder eine Meldebescheinigung mussten Einwohnerinnen und Einwohner zeitweise bis zu neun Wochen auf einen freien Schaltertermin warten.',
                explain: {
                  en: 'She rules out staff cuts and software-vendor pressure immediately; waiting up to nine weeks for standard appointments triggered the project.',
                  ne: 'कर्मचारी कटौती र सफ्टवेयर कम्पनीको दबाब दुवैलाई उनले सिधै अस्वीकार गरिन्। मुख्य कारण सामान्य कागजका लागि नौ हप्तासम्म पालो कुर्नुपर्ने समस्या थियो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Welche unerwartete Entwicklung zeigte sich nach dem Start der ersten Online-Anträge?',
                options: [
                  { key: 'a', label: 'a', text: 'Die telefonischen Anfragen nahmen zunächst spürbar zu.' },
                  { key: 'b', label: 'b', text: 'Sämtliche Papierakten wurden innerhalb weniger Monate abgeschafft.' },
                  { key: 'c', label: 'c', text: 'In den Büros herrschte von Beginn an deutlich weniger Betrieb.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-der-Erwartung-Falle',
                  en: 'Opposite-of-expectation trap',
                  ne: 'अपेक्षाको उल्टो नतिजा जाल',
                },
                evidence: 'verblüffenderweise stieg die Zahl der telefonischen Rückfragen im ersten halben Jahr sogar deutlich an.',
                explain: {
                  en: 'Contrary to hopes of instant quiet, phone inquiries rose sharply in the first six months because applicants called to double-check that their online forms had arrived.',
                  ne: 'कार्यालय तुरुन्तै शान्त हुन्छ भन्ने आशाविपरीत सुरुको छ महिनामा अनलाइन फारम पुग्यो कि पुगेन भनेर सोध्ने फोन झन् धेरै बढे।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welches interne Problem bereitet Dr. Brandt nach wie vor die größten Sorgen?',
                options: [
                  { key: 'a', label: 'a', text: 'Beschäftigte weigern sich, an technischen Schulungen teilzunehmen.' },
                  { key: 'b', label: 'b', text: 'Die Softwaresysteme verschiedener Ämter kommunizieren nicht automatisch miteinander.' },
                  { key: 'c', label: 'c', text: 'Eingereichte Handyfotos von Dokumenten sind meistens unleserlich.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gelöste-Probleme-Falle',
                  en: 'Solved-issues distractor trap',
                  ne: 'समाधान भइसकेको समस्याको जाल',
                },
                evidence: 'Mein größtes Sorgenkind bleibt jedoch, dass die Fachprogramme einzelner Ämter – etwa Standesamt, Zulassungsstelle und Sozialamt – noch immer nicht automatisch Daten miteinander austauschen können.',
                explain: {
                  en: 'Training courses are fully booked and blurry photos were fixed quickly. The major unresolved issue is that different municipal departments’ software systems still cannot share data automatically.',
                  ne: 'तालिममा कर्मचारी उत्साहित छन् र धमिलो फोटोको समस्या समाधान भइसक्यो। अझै बाँकी ठूलो समस्या चाहिँ फरक विभागका सफ्टवेयर आपसमा नजोडिनु हो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Warum hält die Stadt weiterhin an offenen Sprechstunden ohne Online-Anmeldung fest?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil das Online-Portal aus Sicherheitsgründen oft abgeschaltet wird.' },
                  { key: 'b', label: 'b', text: 'Weil Online-Anträge teurer sind als persönliche Gespräche.' },
                  { key: 'c', label: 'c', text: 'Weil Menschen ohne passende Technik oder Sprachsicherheit nicht ausgeschlossen werden dürfen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Begründungs-Genauigkeit',
                  en: 'Core-rationale match',
                  ne: 'मुख्य तर्क चिन्ने प्रश्न',
                },
                evidence: 'Wer kein modernes Smartphone besitzt, sich mit amtlichem Deutsch noch schwertut oder nach einem Wohnungsverlust schnelle Hilfe braucht, darf durch digitale Hürden niemals von staatlichen Leistungen abgeschnitten werden.',
                explain: {
                  en: 'She frames it as democratic fairness: people without smartphones, struggling with official German, or facing housing loss must never be cut off from public services.',
                  ne: 'स्मार्टफोन नभएका, औपचारिक जर्मन बुझ्न गाह्रो हुने वा घर गुमाएका मान्छे डिजिटल अवरोधले सरकारी सेवाबाट वञ्चित हुनुहुँदैन भन्ने उनको तर्क हो।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welchen Erfolg beobachtet Dr. Brandt bei den digitalen Lotsenstellen in Bibliotheken?',
                options: [
                  { key: 'a', label: 'a', text: 'Ehrenamtliche Helfer treffen dort schnelle Entscheidungen über Anträge.' },
                  { key: 'b', label: 'b', text: 'Viele ältere Menschen nutzen das Portal nach einmaliger Hilfe bald eigenständig.' },
                  { key: 'c', label: 'c', text: 'Die klassische Ausleihe gedruckter Bücher geht dadurch spürbar zurück.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Folgen-Falle',
                  en: 'Ruled-out side-effects trap',
                  ne: 'अस्वीकार गरिएका असरको जाल',
                },
                evidence: 'Viele ältere Besucherinnen und Besucher brauchen nur ein einziges Mal ruhige Begleitung neben dem Bildschirm und trauen sich beim nächsten Antrag schon vollkommen selbstständig ins Portal.',
                explain: {
                  en: 'Volunteers make no legal decisions and book lending has not suffered; after one calm guided session, many older visitors handle their next online application independently.',
                  ne: 'स्वयंसेवकले कानुनी निर्णय गर्दैनन् र किताब सापटी लिने क्रम पनि घटेको छैन; एकपटक साथ पाएपछि धेरै ज्येष्ठ नागरिक अर्को पटक आफैँ पोर्टल चलाउँछन्।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welches Ziel verfolgt Dr. Brandt für die digitale Verwaltung der nächsten fünf Jahre?',
                options: [
                  { key: 'a', label: 'a', text: 'Einmaliges Einreichen von Nachweisen mit klarer Freigabe und Zugriffsprotokoll.' },
                  { key: 'b', label: 'b', text: 'Auslagerung aller städtischen Datenbanken an ausländische Cloud-Anbieter.' },
                  { key: 'c', label: 'c', text: 'Vollständiger Ersatz persönlicher Bürgerbüros durch automatische Chatbots.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Weder-noch-Ausschluss',
                  en: 'Rejected-extremes trap',
                  ne: 'अस्वीकार गरिएका चरम विकल्पको जाल',
                },
                evidence: 'Mein Ziel ist das Prinzip der einmaligen Dateneingabe mit voller Kontrolle: Bürgerinnen und Bürger müssen Nachweise nicht fünfmal einreichen, sondern geben der Behörde gezielt per Knopfdruck frei, welches Amt ein Dokument abrufen darf – und sehen im Protokoll genau, wer es geöffnet hat.',
                explain: {
                  en: 'She rejects foreign commercial clouds and replacing offices with chatbots; she wants “once-only” submission with citizen-controlled release and transparent access logs.',
                  ne: 'उनले विदेशी क्लाउड र च्याटबोटले कार्यालय हटाउने दुवै विचार अस्वीकार गर्दै एकपटक कागज बुझाउने, अनुमति आफैँ दिने र कसले हेर्‍यो भनेर देखिने प्रणाली लक्ष्य राखेकी छन्।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Die elektronische Patientenakte: Lebensretter oder gläserner Patient?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin (a), Dr. Philipp Sommer (b) oder Katja Neumann (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer begrüßt die Gäste zur Sendung über die elektronische Patientenakte?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Stein)' },
            { key: 'b', label: 'b', text: 'Dr. Philipp Sommer (Hausarzt)' },
            { key: 'c', label: 'c', text: 'Katja Neumann (Datenschutzjuristin)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderatorin (Frau Stein)',
                gender: 'female',
                de: 'Guten Abend bei „Debatte im Netz“. Wir sprechen heute über die elektronische Patientenakte. Bei mir sitzen der Hausarzt Doktor Philipp Sommer und die Datenschutzjuristin Katja Neumann. Herr Sommer, viele Menschen fragen sich, welchen konkreten Nutzen diese digitale Akte im Praxisalltag überhaupt bringt.',
                marks: [
                  ['welchen konkreten Nutzen diese digitale Akte im Praxisalltag überhaupt bringt', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Philipp Sommer (Hausarzt)',
                gender: 'male',
                de: 'Für mich ist der medizinische Gewinn enorm, Frau Stein. Wenn eine ältere Patientin abends mit Schwindel in die Notaufnahme kommt und eine aktuelle Medikamentenliste sofort abrufbar ist, verhindern wir gefährliche Wechselwirkungen zwischen einzelnen Präparaten – das kann im Ernstfall buchstäblich Leben retten.',
                marks: [
                  ['Wenn eine ältere Patientin abends mit Schwindel in die Notaufnahme kommt', 'clue'],
                  ['eine aktuelle Medikamentenliste sofort abrufbar ist, verhindern wir gefährliche Wechselwirkungen zwischen einzelnen Präparaten', 'answer'],
                ],
              },
              {
                speaker: 'Katja Neumann (Datenschutzjuristin)',
                gender: 'female',
                de: 'Diesen medizinischen Nutzen im Notfall bestreite ich gar nicht. Mich stört jedoch die rechtliche Konstruktion dahinter: Dass alle Versicherten automatisch eine Akte erhalten, sofern sie nicht aktiv widersprechen, höhlt aus meiner Sicht das Prinzip der freiwilligen, informierten Zustimmung aus. Gerade bei hochsensiblen Krankheitsgeschichten bräuchte es ein klares Ja statt eines stillen Einverständnisses.',
                marks: [
                  ['Diesen medizinischen Nutzen im Notfall bestreite ich gar nicht', 'trap'],
                  ['Dass alle Versicherten automatisch eine Akte erhalten, sofern sie nicht aktiv widersprechen, höhlt aus meiner Sicht das Prinzip der freiwilligen, informierten Zustimmung aus', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Stein)',
                gender: 'female',
                de: 'Da bin ich ehrlich gesagt hin- und hergerissen. Nach meinem Fahrradunfall vor zwei Jahren musste ich selbst wochenlang einen dicken Aktenordner voller Röntgenbilder und ausgedruckter Laborzettel von einem Facharzt zum nächsten schleppen, und trotzdem fehlte jedes Mal der neueste Bericht.',
                marks: [
                  ['Nach meinem Fahrradunfall vor zwei Jahren musste ich selbst wochenlang einen dicken Aktenordner voller Röntgenbilder und ausgedruckter Laborzettel von einem Facharzt zum nächsten schleppen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Philipp Sommer (Hausarzt)',
                gender: 'male',
                de: 'Genau solche Odysseen erleben wir täglich, Frau Stein! Trotzdem darf die Politik uns Praxen nicht allein lassen. In einer vollen Sprechstunde mit fünf Minuten pro Patient fehlt uns schlicht die Zeit und oft auch eine zuverlässige technische Unterstützung, um jedem Einzelnen in Ruhe die Zugriffsrechte und Sperrfunktionen zu erklären.',
                marks: [
                  ['fehlt uns schlicht die Zeit und oft auch eine zuverlässige technische Unterstützung, um jedem Einzelnen in Ruhe die Zugriffsrechte und Sperrfunktionen zu erklären', 'answer'],
                ],
              },
              {
                speaker: 'Katja Neumann (Datenschutzjuristin)',
                gender: 'female',
                de: 'Da gebe ich Ihnen völlig recht, die Aufklärung darf nicht am Empfangstresen hängen bleiben. Noch entscheidender ist aber die Kontrolle gegen Missbrauch: Wir brauchen regelmäßige, unabhängige Sicherheitsprüfungen durch externe Fachleute und empfindliche Bußgelder für jeden Fall, in dem unbefugte Personen eine Akte öffnen.',
                marks: [
                  ['Da gebe ich Ihnen völlig recht', 'trap'],
                  ['brauchen regelmäßige, unabhängige Sicherheitsprüfungen durch externe Fachleute und empfindliche Bußgelder für jeden Fall, in dem unbefugte Personen eine Akte öffnen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Philipp Sommer (Hausarzt)',
                gender: 'male',
                de: 'Strenge Sicherheitsprüfungen unterstütze ich ausdrücklich, solange sie nicht dazu führen, dass wir im hektischen Praxisalltag fünf verschiedene Passwörter eintippen müssen, bevor wir überhaupt ein Rezept öffnen können.',
                marks: [
                  ['Strenge Sicherheitsprüfungen unterstütze ich ausdrücklich', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Stein)',
                gender: 'female',
                de: 'Spannend ist in diesem Zusammenhang eine aktuelle Verbraucherumfrage, die unsere Redaktion gestern ausgewertet hat: Mehr als achtzig Prozent der Befragten sagen, sie würden der digitalen Akte deutlich eher vertrauen, wenn ein übersichtliches Protokoll jederzeit anzeigt, welche Praxis wann hineingeschaut hat.',
                marks: [
                  ['eine aktuelle Verbraucherumfrage, die unsere Redaktion gestern ausgewertet hat', 'clue'],
                  ['wenn ein übersichtliches Protokoll jederzeit anzeigt, welche Praxis wann hineingeschaut hat', 'answer'],
                ],
              },
              {
                speaker: 'Katja Neumann (Datenschutzjuristin)',
                gender: 'female',
                de: 'Transparenz schafft tatsächlich Vertrauen – vorausgesetzt, diese Protokolle sind auch für Menschen ohne Smartphone verständlich per Post abrufbar.',
                marks: [
                  ['Transparenz schafft tatsächlich Vertrauen', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Stein)',
                gender: 'female',
                de: 'Ein wichtiges Schlusswort für heute Abend. Vielen Dank an Sie beide für diese sachliche Diskussion!',
                marks: [
                  ['Vielen Dank an Sie beide', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer betont, dass abrufbare Medikamentenlisten im Notfall gefährliche Wechselwirkungen verhindern können?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Stein)' },
                  { key: 'b', label: 'b', text: 'Dr. Philipp Sommer (Hausarzt)' },
                  { key: 'c', label: 'c', text: 'Katja Neumann (Datenschutzjuristin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Einräumung-vs.-Urheber-Falle',
                  en: 'Concession vs. originator trap',
                  ne: 'सहमति जनाउने र मूल तर्क राख्ने छुट्याउने',
                },
                evidence: 'eine aktuelle Medikamentenliste sofort abrufbar ist, verhindern wir gefährliche Wechselwirkungen zwischen einzelnen Präparaten',
                explain: {
                  en: 'Katja Neumann briefly concedes the emergency benefit, but Dr. Philipp Sommer makes the point about preventing dangerous drug interactions.',
                  ne: 'Katja Neumann ले आपत्कालीन फाइदा स्वीकार त गर्छिन्, तर औषधिको खतरनाक असर रोकिने मुख्य तर्क डा. फिलिप सोमरको हो।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer kritisiert, dass das automatische Anlegen der Akte ohne vorheriges Ja die freiwillige Entscheidung schwächt?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Stein)' },
                  { key: 'b', label: 'b', text: 'Dr. Philipp Sommer (Hausarzt)' },
                  { key: 'c', label: 'c', text: 'Katja Neumann (Datenschutzjuristin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Rechtsprinzip-Zuordnung',
                  en: 'Legal-principle attribution',
                  ne: 'कानुनी तर्क पहिचान',
                },
                evidence: 'Dass alle Versicherten automatisch eine Akte erhalten, sofern sie nicht aktiv widersprechen, höhlt aus meiner Sicht das Prinzip der freiwilligen, informierten Zustimmung aus.',
                explain: {
                  en: 'Data-protection lawyer Katja Neumann argues that the opt-out design undermines voluntary, informed consent for sensitive health records.',
                  ne: 'अटोमेटिक फाइल खोल्ने नियमले स्वेच्छिक सहमतिको सिद्धान्त कमजोर पार्छ भन्ने आलोचना डेटा सुरक्षा वकिल Katja Neumann को हो।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer schildert aus eigener Erfahrung, Papierbefunde mühsam zwischen Fachärzten hin- und hergetragen zu haben?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Stein)' },
                  { key: 'b', label: 'b', text: 'Dr. Philipp Sommer (Hausarzt)' },
                  { key: 'c', label: 'c', text: 'Katja Neumann (Datenschutzjuristin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Überraschung',
                  en: 'Unexpected-host personal story',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'Nach meinem Fahrradunfall vor zwei Jahren musste ich selbst wochenlang einen dicken Aktenordner voller Röntgenbilder und ausgedruckter Laborzettel von einem Facharzt zum nächsten schleppen',
                explain: {
                  en: 'Surprisingly, the host (Frau Stein) shares her personal story of hauling a thick folder of X-rays and lab sheets after a bicycle accident.',
                  ne: 'अचम्मको कुरा, साइकल दुर्घटनापछि एक्स-रे र रिपोर्टको मोटो फाइल बोकेर हिँडेको आफ्नै अनुभव कार्यक्रम प्रस्तोता Frau Stein ले सुनाउँछिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer beklagt, dass Arztpraxen weder genügend Zeit noch Technik-Hilfe für die Patientenberatung erhalten?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Stein)' },
                  { key: 'b', label: 'b', text: 'Dr. Philipp Sommer (Hausarzt)' },
                  { key: 'c', label: 'c', text: 'Katja Neumann (Datenschutzjuristin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Agreement vs. originator trap',
                  ne: 'समर्थन र मूल गुनासो छुट्याउने जाल',
                },
                evidence: 'fehlt uns schlicht die Zeit und oft auch eine zuverlässige technische Unterstützung, um jedem Einzelnen in Ruhe die Zugriffsrechte und Sperrfunktionen zu erklären.',
                explain: {
                  en: 'Katja Neumann agrees afterwards, but family doctor Dr. Sommer raises the complaint about lacking time and reliable tech support during busy clinic hours.',
                  ne: 'Katja Neumann ले पछि समर्थन जनाएकी हुन्, तर व्यस्त क्लिनिकमा बिरामीलाई बुझाउने समय र प्राविधिक सहयोग नपुग्ने गुनासो डा. सोमरको हो।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer fordert unabhängige Sicherheitsprüfungen und strenge Geldstrafen bei unbefugtem Datenzugriff?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Stein)' },
                  { key: 'b', label: 'b', text: 'Dr. Philipp Sommer (Hausarzt)' },
                  { key: 'c', label: 'c', text: 'Katja Neumann (Datenschutzjuristin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nachhall-Zustimmung-Falle',
                  en: 'Echoed-agreement trap',
                  ne: 'अरूले दोहोर्‍याएको कुराको जाल',
                },
                evidence: 'Wir brauchen regelmäßige, unabhängige Sicherheitsprüfungen durch externe Fachleute und empfindliche Bußgelder für jeden Fall, in dem unbefugte Personen eine Akte öffnen.',
                explain: {
                  en: 'Dr. Sommer later echoes support for security audits, but Katja Neumann demands independent external audits and stiff fines for unauthorized access.',
                  ne: 'डा. सोमरले पछि सहमति मात्र जनाउँछन्, तर बाहिरी विज्ञबाट जाँच र अनाधिकृत प्रयोगमा कडा जरिवानाको माग Katja Neumann ले राखेकी हुन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer verweist auf eine Umfrage, laut der sich eine Mehrheit ein genaues Zugriffsprotokoll wünscht?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Stein)' },
                  { key: 'b', label: 'b', text: 'Dr. Philipp Sommer (Hausarzt)' },
                  { key: 'c', label: 'c', text: 'Katja Neumann (Datenschutzjuristin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Stimme-Falle',
                  en: 'Late-turn host trap',
                  ne: 'अन्तिमतिर प्रस्तोताको भनाइ जाल',
                },
                evidence: 'eine aktuelle Verbraucherumfrage, die unsere Redaktion gestern ausgewertet hat: Mehr als achtzig Prozent der Befragten sagen ... wenn ein übersichtliches Protokoll jederzeit anzeigt, welche Praxis wann hineingeschaut hat.',
                explain: {
                  en: 'Near the end of the debate, the host introduces her editorial team’s survey showing over 80% want a clear log of who opened their file.',
                  ne: 'छलफलको अन्त्यतिर प्रस्तोता Frau Stein ले ८० प्रतिशतभन्दा बढी मान्छे कसले फाइल हेर्‍यो भनेर देखिने लग चाहन्छन् भन्ने सर्वेक्षण प्रस्तुत गर्छिन्।',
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
          'Sie hören einen Vortrag des Informatik- und Datenschutzforschers Prof. Dr. Martin Lindholm über biometrische Daten im Alltag. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Prof. Dr. Lindholm seinen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer Fachmesse für Smartphone-Hersteller.' },
            { key: 'b', label: 'b', text: 'Auf einer Jahrestagung für digitalen Verbraucherschutz.' },
            { key: 'c', label: 'c', text: 'Bei einer Fortbildung für Filialleiter von Banken.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Lindholm',
                gender: 'male',
                de: 'Sehr geehrte Damen und Herren, ich freue mich sehr, heute auf Ihrer Jahrestagung für digitalen Verbraucherschutz zu sprechen. Zu Beginn möchte ich einem weit verbreiteten Irrtum widersprechen: Viele Verbraucherinnen und Verbraucher glauben, ein Fingerabdruck oder ein Gesichtsscan sei grundsätzlich sicherer als ein starkes Passwort, bloß weil man ihn nicht vergessen kann.',
                marks: [
                  ['Jahrestagung für digitalen Verbraucherschutz', 'clue'],
                  ['ein Fingerabdruck oder ein Gesichtsscan sei grundsätzlich sicherer als ein starkes Passwort, bloß weil man ihn nicht vergessen kann', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindholm',
                gender: 'male',
                de: 'Tatsächlich verwechselt diese Ansicht Bequemlichkeit mit Sicherheit. Denn biometrische Merkmale haben eine gravierende Schwachstelle, die bei jedem Datenleck sichtbar wird: Wird ein herkömmliches Passwort gestohlen, ändern Sie es in dreißig Sekunden. Wenn jedoch einmal die mathematischen Muster Ihres Gesichts oder Ihrer Fingerkuppe erbeutet werden, können Sie diese lebenslang nicht einfach zurücksetzen oder austauschen.',
                marks: [
                  ['Wird ein herkömmliches Passwort gestohlen, ändern Sie es in dreißig Sekunden', 'clue'],
                  ['Wenn jedoch einmal die mathematischen Muster Ihres Gesichts oder Ihrer Fingerkuppe erbeutet werden, können Sie diese lebenslang nicht einfach zurücksetzen oder austauschen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindholm',
                gender: 'male',
                de: 'Deshalb müssen wir technisch sehr genau unterscheiden, wo diese Daten überhaupt landen. Wenn Sie morgens Ihr eigenes Smartphone per Fingerabdruck entsperren, bleibt das biometrische Muster in einem abgeschotteten Sicherheitschip direkt im Gerät. Ganz anders sieht es aus, wenn Unternehmen oder Behörden Millionen Gesichter zentral auf entfernten Servern speichern – genau solche zentralen Sammlungen sind ein riesiges Ziel für kriminelle Angreifer.',
                marks: [
                  ['bleibt das biometrische Muster in einem abgeschotteten Sicherheitschip direkt im Gerät', 'answer'],
                  ['genau solche zentralen Sammlungen sind ein riesiges Ziel für kriminelle Angreifer', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindholm',
                gender: 'male',
                de: 'Ein zweites Problem betrifft die technische Zuverlässigkeit, die in Werbebroschüren oft als nahezu perfekt dargestellt wird. Eine große europäische Vergleichsstudie zur automatischen Gesichtserkennung belegte jedoch ernüchternde Unterschiede: Bei Menschen mit dunklerer Hautfarbe sowie bei älteren Personen produzierten mehrere getestete Systeme deutlich höhere Fehlerquoten und häufigere Fehlalarme als bei jungen hellhäutigen Männern.',
                marks: [
                  ['in Werbebroschüren oft als nahezu perfekt dargestellt', 'trap'],
                  ['Bei Menschen mit dunklerer Hautfarbe sowie bei älteren Personen produzierten mehrere getestete Systeme deutlich höhere Fehlerquoten und häufigere Fehlalarme', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindholm',
                gender: 'male',
                de: 'Noch folgenreicher als einzelne technische Fehler ist der psychologische Effekt im öffentlichen Raum. Sobald Bürgerinnen und Bürger wissen, dass Bahnhöfe und Marktplätze dauerhaft biometrisch erfasst werden, verändern viele unbewusst ihr Verhalten: Sie meiden politische Kundgebungen, scheuen unbequeme Meinungsäußerungen und passen sich aus reiner Vorsicht an. Juristen nennen dieses schleichende Phänomen den Einschüchterungseffekt.',
                marks: [
                  ['verändern viele unbewusst ihr Verhalten: Sie meiden politische Kundgebungen, scheuen unbequeme Meinungsäußerungen und passen sich aus reiner Vorsicht an', 'answer'],
                  ['Einschüchterungseffekt', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindholm',
                gender: 'male',
                de: 'Bei aller Kritik wäre es aber falsch, Biometrie pauschal zu verteufeln. Während ich den Einsatz zur Anwesenheitskontrolle im Hörsaal oder für personalisierte Werbetafeln klar ablehne, sehe ich im Bereich der Barrierefreiheit einen großen Fortschritt: Menschen mit starken motorischen Einschränkungen oder Gedächtnisproblemen können sich per lokalem Finger- oder Irisscan endlich sicher anmelden, ohne mühsam lange Zeichenfolgen eintippen zu müssen.',
                marks: [
                  ['zur Anwesenheitskontrolle im Hörsaal oder für personalisierte Werbetafeln klar ablehne', 'trap'],
                  ['Menschen mit starken motorischen Einschränkungen oder Gedächtnisproblemen können sich per lokalem Finger- oder Irisscan endlich sicher anmelden', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindholm',
                gender: 'male',
                de: 'Welche einfache Faustregel hilft Ihnen nun schon heute im ganz normalen Alltag? Natürlich muss niemand sein Smartphone im Stadtzentrum abschalten oder überall dieselbe vierstellige Geheimzahl verwenden. Ich rate stattdessen zu einer klaren Grenze: Nutzen Sie biometrisches Entsperren ruhig lokal auf Ihrem eigenen, gut geschützten Gerät, lehnen Sie aber jede zentrale biometrische Registrierung für Rabattprogramme oder Einkaufskassen konsequent ab.',
                marks: [
                  ['muss niemand sein Smartphone im Stadtzentrum abschalten', 'trap'],
                  ['überall dieselbe vierstellige Geheimzahl verwenden', 'trap'],
                  ['Nutzen Sie biometrisches Entsperren ruhig lokal auf Ihrem eigenen, gut geschützten Gerät, lehnen Sie aber jede zentrale biometrische Registrierung für Rabattprogramme oder Einkaufskassen konsequent ab', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindholm',
                gender: 'male',
                de: 'Auch der Gesetzgeber bleibt gefragt: Freiwilligkeit steht oft nur auf dem Papier, wenn alternative Bezahl- oder Zugangswege stillschweigend verteuert oder abgebaut werden. Echte Wahlfreiheit existiert nur dort, wo analoge oder datensparsame Optionen ohne Nachteile bestehen bleiben.',
                marks: [
                  ['Echte Wahlfreiheit existiert nur dort, wo analoge oder datensparsame Optionen ohne Nachteile bestehen bleiben', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindholm',
                gender: 'male',
                de: 'Ein weltweites Komplettverbot sämtlicher Sensoren halte ich also nicht für den richtigen Weg. Entscheidend für eine freie digitale Gesellschaft ist vielmehr ein klarer Grundsatz: Technische Bequemlichkeit darf niemals stillschweigend an die Stelle einer echten, jederzeit widerrufbaren Zustimmung treten. Ich danke Ihnen herzlich für Ihre Aufmerksamkeit.',
                marks: [
                  ['Ein weltweites Komplettverbot sämtlicher Sensoren halte ich also nicht für den richtigen Weg', 'trap'],
                  ['Technische Bequemlichkeit darf niemals stillschweigend an die Stelle einer echten, jederzeit widerrufbaren Zustimmung treten', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Welcher verbreiteten Annahme widerspricht Prof. Dr. Lindholm zu Beginn seines Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass Fingerabdrücke oder Gesichtsscans automatisch sicherer seien als gute Passwörter.' },
                  { key: 'b', label: 'b', text: 'Dass sich Fingerabdrücke im Laufe des Lebens regelmäßig verändern.' },
                  { key: 'c', label: 'c', text: 'Dass Smartphones keine langen Passwörter speichern können.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Irrtums-Korrektur-Falle',
                  en: 'Myth-correction check',
                  ne: 'भ्रम सच्याउने प्रश्न',
                },
                evidence: 'Viele Verbraucherinnen und Verbraucher glauben, ein Fingerabdruck oder ein Gesichtsscan sei grundsätzlich sicherer als ein starkes Passwort, bloß weil man ihn nicht vergessen kann.',
                explain: {
                  en: 'Right at the start, he counters the widespread belief that fingerprints or face scans are automatically safer than strong passwords just because you cannot forget them.',
                  ne: 'सुरुमै उनले बिर्सन नसकिने भएकै कारण फिंगरप्रिन्ट वा फेस स्क्यान बलियो पासवर्डभन्दा सधैँ सुरक्षित हुन्छ भन्ने आम धारणाको खण्डन गर्छन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Worin besteht das grundlegende Risiko, wenn biometrische Daten gestohlen werden?',
                options: [
                  { key: 'a', label: 'a', text: 'Betroffene müssen eine hohe Gebühr für neue Ausweise bezahlen.' },
                  { key: 'b', label: 'b', text: 'Banken sperren aus Vorsicht dauerhaft alle Konten der Person.' },
                  { key: 'c', label: 'c', text: 'Körpermerkmale lassen sich im Gegensatz zu Passwörtern nicht einfach auswechseln.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Vergleichs-Kernpunkt',
                  en: 'Key-contrast match',
                  ne: 'तुलनाको मूल बुँदा चिन्ने',
                },
                evidence: 'Wenn jedoch einmal die mathematischen Muster Ihres Gesichts oder Ihrer Fingerkuppe erbeutet werden, können Sie diese lebenslang nicht einfach zurücksetzen oder austauschen.',
                explain: {
                  en: 'While a leaked password can be changed in 30 seconds, stolen facial or fingerprint templates can never be reset or replaced for life.',
                  ne: 'चोरिएको पासवर्ड ३० सेकेन्डमै फेर्न सकिन्छ, तर अनुहार वा औँठाछापको नमुना एकपटक चोरिए जिन्दगीभर बदल्न मिल्दैन।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Warum unterscheidet der Referent scharf zwischen lokalem Handy-Entsperren und zentralen Servern?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil lokale Sensoren auf Smartphones deutlich genauer arbeiten.' },
                  { key: 'b', label: 'b', text: 'Weil lokale Daten das Gerät nicht verlassen, zentrale Datenbanken aber Hacker anziehen.' },
                  { key: 'c', label: 'c', text: 'Weil zentrale Server nur ohne Internetverbindung funktionieren.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Speicherort-Unterschied',
                  en: 'Local-vs.-central storage distinction',
                  ne: 'स्थानीय र केन्द्रीय भण्डारणको फरक',
                },
                evidence: 'bleibt das biometrische Muster in einem abgeschotteten Sicherheitschip direkt im Gerät. ... genau solche zentralen Sammlungen sind ein riesiges Ziel für kriminelle Angreifer.',
                explain: {
                  en: 'A phone’s isolated security chip keeps biometric templates on the device itself, whereas central databases holding millions of profiles are prime targets for hackers.',
                  ne: 'फोनको सुरक्षित चिपमा डेटा आफ्नै डिभाइसभित्र रहन्छ, तर लाखौँ मान्छेको डेटा एकै ठाउँमा राख्ने केन्द्रीय सर्भर ह्याकरको मुख्य निसाना बन्छ।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Was ergab die europäische Vergleichsstudie zur automatischen Gesichtserkennung?',
                options: [
                  { key: 'a', label: 'a', text: 'Bei Menschen mit dunklerer Hautfarbe und Älteren traten spürbar mehr Fehler auf.' },
                  { key: 'b', label: 'b', text: 'Die Systeme erreichten die in Werbebroschüren versprochene Fehlerfreiheit.' },
                  { key: 'c', label: 'c', text: 'Junge Männer wurden von den Kameras am häufigsten verwechselt.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gruppen-Vertauschung-Falle',
                  en: 'Group-reversal trap',
                  ne: 'समूह उल्ट्याउने जाल',
                },
                evidence: 'Bei Menschen mit dunklerer Hautfarbe sowie bei älteren Personen produzierten mehrere getestete Systeme deutlich höhere Fehlerquoten und häufigere Fehlalarme',
                explain: {
                  en: 'Contrary to brochures (ruling out b), error rates and false alarms were significantly higher for people with darker skin tones and older adults than for young light-skinned men (ruling out c).',
                  ne: 'विज्ञापनको दाबीविपरीत गहिरो छाला र पाका उमेरका मान्छेमा प्रणालीले धेरै गल्ती र गलत अलार्म देखाएको अध्ययनले पुष्टि गर्‍यो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Welche gesellschaftliche Folge befürchtet Prof. Dr. Lindholm bei biometrischer Dauerüberwachung?',
                options: [
                  { key: 'a', label: 'a', text: 'Geschäfte auf Marktplätzen verlieren fast alle Stammkunden.' },
                  { key: 'b', label: 'b', text: 'Bahnhöfe müssen ihre Öffnungszeiten stark einschränken.' },
                  { key: 'c', label: 'c', text: 'Menschen ziehen sich aus Angst vor Beobachtung von Demonstrationen und Kritik zurück.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nicht-gesagt-Falle',
                  en: 'Invented-consequence trap',
                  ne: 'पाठमै नभएको असरको जाल',
                },
                evidence: 'verändern viele unbewusst ihr Verhalten: Sie meiden politische Kundgebungen, scheuen unbequeme Meinungsäußerungen und passen sich aus reiner Vorsicht an.',
                explain: {
                  en: 'He describes the “chilling effect” (“Einschüchterungseffekt”): people avoid political rallies and uncomfortable opinions out of caution when constantly monitored.',
                  ne: 'लगातार निगरानीको डरले मान्छे राजनीतिक सभामा जान र खुलस्त आलोचना गर्न हिचकिचाउने (“Einschüchterungseffekt”) असर उनको मुख्य चिन्ता हो।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Welches Anwendungsbeispiel für Biometrie bewertet der Referent ausdrücklich positiv?',
                options: [
                  { key: 'a', label: 'a', text: 'Die automatische Anwesenheitskontrolle von Studierenden im Hörsaal.' },
                  { key: 'b', label: 'b', text: 'Die barrierefreie Anmeldung für Menschen mit motorischen oder Gedächtniseinschränkungen.' },
                  { key: 'c', label: 'c', text: 'Die Anpassung digitaler Werbetafeln an vorbeigehende Passanten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnte-Beispiele-Falle',
                  en: 'Rejected-uses trap',
                  ne: 'अस्वीकार गरिएका उदाहरणको जाल',
                },
                evidence: 'Menschen mit starken motorischen Einschränkungen oder Gedächtnisproblemen können sich per lokalem Finger- oder Irisscan endlich sicher anmelden',
                explain: {
                  en: 'He explicitly rejects lecture-hall attendance tracking and targeted billboards, but praises local biometric login as a major accessibility gain for people with motor or memory difficulties.',
                  ne: 'उनले कक्षा हाजिरी र विज्ञापन बोर्डलाई सिधै अस्वीकार गर्छन्, तर हात चलाउन वा लामो कोड सम्झन गाह्रो हुने मान्छेका लागि स्थानीय स्क्यान उपयोगी भएको मान्छन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welche praktische Regel empfiehlt Prof. Dr. Lindholm Verbraucherinnen und Verbrauchern im Alltag?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Smartphone in öffentlichen Bereichen grundsätzlich auszuschalten.' },
                  { key: 'b', label: 'b', text: 'Für alle Dienste eine einzige leicht merkbare vierstellige Zahl zu wählen.' },
                  { key: 'c', label: 'c', text: 'Biometrie nur lokal auf dem eigenen Gerät zu nutzen, nicht aber bei Kassen oder Rabattprogrammen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinte-Tipps-Falle',
                  en: 'Negated-advice trap',
                  ne: 'नकारिएका सल्लाहको जाल',
                },
                evidence: 'Nutzen Sie biometrisches Entsperren ruhig lokal auf Ihrem eigenen, gut geschützten Gerät, lehnen Sie aber jede zentrale biometrische Registrierung für Rabattprogramme oder Einkaufskassen konsequent ab.',
                explain: {
                  en: 'He says nobody needs to turn off their phone downtown or reuse one 4-digit PIN; instead, keep biometric unlock local and refuse central registration at shops or loyalty schemes.',
                  ne: 'सहरमा फोन बन्द गर्नु वा एउटै चार अंकको पिन राख्नु पर्दैन; आफ्नै फोनमा स्थानीय अनलक चलाउने तर पसल र छुट कार्यक्रममा केन्द्रीय दर्ता अस्वीकार गर्ने उनको सल्लाह हो।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Was ist die zentrale Schlussbotschaft des Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Komfort darf niemals unbemerkt eine echte, widerrufbare Einwilligung verdrängen.' },
                  { key: 'b', label: 'b', text: 'Sämtliche biometrischen Sensoren sollten weltweit sofort verboten werden.' },
                  { key: 'c', label: 'c', text: 'Analoge Bezahlwege werden trotz aller Gesetze bald verschwinden.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Extrem-Schlussfolgerung-Falle',
                  en: 'Extreme-conclusion trap',
                  ne: 'चरम निष्कर्षको जाल',
                },
                evidence: 'Technische Bequemlichkeit darf niemals stillschweigend an die Stelle einer echten, jederzeit widerrufbaren Zustimmung treten.',
                explain: {
                  en: 'He rejects a total global ban on sensors; his core takeaway is that technical convenience must never silently replace genuine, revocable consent.',
                  ne: 'उनले विश्वव्यापी पूर्ण प्रतिबन्धको पक्ष लिएका छैनन्; प्राविधिक सुविधाले कहिल्यै वास्तविक र फिर्ता लिन मिल्ने सहमतिको ठाउँ लिनुहुँदैन भन्ने मुख्य निष्कर्ष हो।',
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
          'Sie lesen in einem Gesundheits- und Netzpolitik-Blog vier Beiträge zum Thema „Die elektronische Patientenakte: Fortschritt für die Gesundheit oder Risiko für die Privatsphäre?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person muss wegen mehrerer chronischer Erkrankungen regelmäßig verschiedene Fachärzte aufsuchen?',
          options: [
            { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
            { key: 'b', label: 'b', text: 'Jonas Bergmann' },
            { key: 'c', label: 'c', text: 'Wolfgang Krause' },
            { key: 'd', label: 'd', text: 'Dr. Samira Al-Mansoor' },
          ],
          answer: 'c',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Elektronische Patientenakte im Alltag',
            cards: [
              {
                key: 'a',
                title: 'Lakshmi Shrestha (26, Pflegefachkraft im Krankenhaus)',
                meta: 'Gesundheitsblog · vor 2 Stunden',
                de: 'In meinen Nachtschichten auf der Notaufnahmestation erlebe ich jede Woche, wie rasch fehlende Angaben zu Allergien oder Blutverdünnern lebensgefährlich werden können, wenn jemand benommen eingeliefert wird. Dass die elektronische Patientenakte solche Kerninfos blitzschnell sichtbar macht, rettet im Zweifel wertvolle Minuten. Gleichzeitig wünsche ich mir leicht verständliche Informationsblätter in mehreren Sprachen, damit alle Patientinnen und Patienten genau wissen, wie sie einzelne Einträge verbergen können. Im Klinikalltag ärgere ich mich allerdings noch oft über instabile Krankenhaus-IT, die bei Schichtübergaben regelmäßig abstürzt.',
                marks: [
                  ['wie rasch fehlende Angaben zu Allergien oder Blutverdünnern lebensgefährlich werden können', 'answer'],
                  ['leicht verständliche Informationsblätter in mehreren Sprachen, damit alle Patientinnen und Patienten genau wissen, wie sie einzelne Einträge verbergen können', 'answer'],
                  ['instabile Krankenhaus-IT, die bei Schichtübergaben regelmäßig abstürzt', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Jonas Bergmann (31, IT-Sicherheitsberater)',
                meta: 'Gesundheitsblog · gestern',
                de: 'Das technische Verschlüsselungskonzept auf dem Papier klingt durchaus respektabel, doch in der Praxis entsteht ein hochinteressantes Ziel für Erpressungstrojaner, sobald Millionen Krankengeschichten zentral abrufbar sind. Entscheidend ist für mich weniger die Theorie der Verschlüsselung als vielmehr die lückenhafte Rechtevergabe im hektischen Alltag vieler Praxen, wo mehrere Angestellte gelegentlich denselben Zugang teilen. Persönlich lasse ich sensible Einträge aus einer früheren Psychotherapie daher erst dann digital ablegen, wenn unabhängige Sicherheitsgutachten regelmäßig und für alle einsehbar veröffentlicht werden.',
                marks: [
                  ['Das technische Verschlüsselungskonzept auf dem Papier klingt durchaus respektabel', 'trap'],
                  ['weniger die Theorie der Verschlüsselung als vielmehr die lückenhafte Rechtevergabe im hektischen Alltag vieler Praxen', 'answer'],
                  ['sensible Einträge aus einer früheren Psychotherapie daher erst dann digital ablegen, wenn unabhängige Sicherheitsgutachten regelmäßig und für alle einsehbar veröffentlicht werden', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Wolfgang Krause (67, Rentner mit Diabetes und Herzschwäche)',
                meta: 'Gesundheitsblog · vor 2 Tagen',
                de: 'Weil ich wegen meiner chronischen Erkrankungen regelmäßig vier verschiedene Fachärzte aufsuchen muss, war ich jahrelang mit einem schweren Ordner voller Laborwerte unterwegs – und genau der wichtigste Befund blieb natürlich oft zu Hause liegen. Dank der digitalen Akte erspare ich mir inzwischen doppelte Blutabnahmen, weil der Kardiologe sofort sieht, was der Hausarzt letzte Woche gemessen hat. Ohne die geduldige Hilfe meiner Tochter hätte ich die App meiner Krankenkasse allerdings nie eingerichtet: Die Anmeldung mit Ausweis-Chip und zwei verschiedenen Geheimnummern war unnötig kompliziert.',
                marks: [
                  ['wegen meiner chronischen Erkrankungen regelmäßig vier verschiedene Fachärzte aufsuchen muss', 'clue'],
                  ['erspare ich mir inzwischen doppelte Blutabnahmen', 'answer'],
                  ['Ohne die geduldige Hilfe meiner Tochter hätte ich die App meiner Krankenkasse allerdings nie eingerichtet: Die Anmeldung mit Ausweis-Chip und zwei verschiedenen Geheimnummern war unnötig kompliziert', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Dr. Samira Al-Mansoor (41, niedergelassene Hausärztin)',
                meta: 'Gesundheitsblog · vor 3 Tagen',
                de: 'Endlich erreichen uns Entlassungsbriefe aus den Kliniken deutlich schneller als über das veraltete Faxgerät, das bei uns jahrelang Papierstaus produzierte – das ist ein spürbarer Fortschritt. Weniger begeistert bin ich jedoch vom unstrukturierten Datenberg: Wenn ich zehn eingescannte PDF-Dateien ohne klare Stichworte selbst durchsuchen und einsortieren muss, fehlen mir genau diese Minuten im direkten Gespräch mit meinen Patientinnen. Langfristig bereitet mir zudem Sorge, dass kommerzielle Gesundheitsplattformen künftig politischen Druck machen könnten, um Zugang zu den gesammelten Behandlungsdaten zu erhalten.',
                marks: [
                  ['Entlassungsbriefe aus den Kliniken deutlich schneller als über das veraltete Faxgerät', 'answer'],
                  ['selbst durchsuchen und einsortieren muss, fehlen mir genau diese Minuten im direkten Gespräch mit meinen Patientinnen', 'answer'],
                  ['dass kommerzielle Gesundheitsplattformen künftig politischen Druck machen könnten, um Zugang zu den gesammelten Behandlungsdaten zu erhalten', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer beklagt, dass das manuelle Durchsuchen ungeordneter Dokumente Zeit für Gespräche mit Patientinnen raubt?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Jonas Bergmann' },
              { key: 'c', label: 'c', text: 'Wolfgang Krause' },
              { key: 'd', label: 'd', text: 'Dr. Samira Al-Mansoor' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Zeitverlust-Verwechslung (a vs. d)',
              en: 'Time-loss angle split',
              ne: 'समयको समस्या छुट्याउने जाल',
            },
            evidence: 'Wenn ich zehn eingescannte PDF-Dateien ohne klare Stichworte selbst durchsuchen und einsortieren muss, fehlen mir genau diese Minuten im direkten Gespräch mit meinen Patientinnen.',
            explain: {
              en: 'Lakshmi mentions hospital IT crashing during shift handovers, whereas Dr. Al-Mansoor specifically complains that sorting unstructured PDF scans steals consultation time.',
              ne: 'लक्ष्मीले अस्पतालको IT क्र्यास हुने कुरा गर्छिन्, तर अव्यवस्थित PDF छान्दा बिरामीसँग बोल्ने समय घट्ने गुनासो डा. समिरा अल-मन्सुरको हो।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer speichert vertrauliche psychotherapeutische Befunde vorerst nicht digital, solange öffentliche Prüfberichte fehlen?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Jonas Bergmann' },
              { key: 'c', label: 'c', text: 'Wolfgang Krause' },
              { key: 'd', label: 'd', text: 'Dr. Samira Al-Mansoor' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Verbergen-vs.-Verzicht-Falle (a vs. b)',
              en: 'Hiding-guide vs. personal-refusal trap',
              ne: 'लुकाउने जानकारी र आफ्नै अस्वीकार छुट्याउने',
            },
            evidence: 'Persönlich lasse ich sensible Einträge aus einer früheren Psychotherapie daher erst dann digital ablegen, wenn unabhängige Sicherheitsgutachten regelmäßig und für alle einsehbar veröffentlicht werden.',
            explain: {
              en: 'Lakshmi wants multilingual guides on hiding entries, while Jonas Bergmann personally withholds his own psychotherapy notes until independent security reports are published.',
              ne: 'लक्ष्मी अरूलाई बुझाउने गाइड माग्छिन्; सार्वजनिक सुरक्षा रिपोर्ट नआएसम्म आफ्नै साइकोथेरापी रिपोर्ट डिजिटल नराख्ने व्यक्ति Jonas Bergmann हुन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer weiß aus dem Klinikdienst, wie kritisch fehlende Hinweise zu Allergien bei Notfallaufnahmen sind?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Jonas Bergmann' },
              { key: 'c', label: 'c', text: 'Wolfgang Krause' },
              { key: 'd', label: 'd', text: 'Dr. Samira Al-Mansoor' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Medizin-Rollen-Falle (a vs. d)',
              en: 'Hospital-nurse vs. family-doctor trap',
              ne: 'अस्पताल नर्स र पारिवारिक डाक्टर छुट्याउने',
            },
            evidence: 'In meinen Nachtschichten auf der Notaufnahmestation erlebe ich jede Woche, wie rasch fehlende Angaben zu Allergien oder Blutverdünnern lebensgefährlich werden können',
            explain: {
              en: 'Nurse Lakshmi Shrestha sees every week on night shifts in the emergency room how dangerous missing allergy or blood-thinner data can be.',
              ne: 'इमर्जेन्सी वार्डको रात्रिकालीन ड्युटीमा एलर्जी र औषधिको जानकारी नहुँदा ज्यान जोखिममा पर्ने अनुभव नर्स लक्ष्मी श्रेष्ठको हो।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer benötigte familiäre Unterstützung, weil das Einrichten der Krankenkassen-App zu umständlich war?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Jonas Bergmann' },
              { key: 'c', label: 'c', text: 'Wolfgang Krause' },
              { key: 'd', label: 'd', text: 'Dr. Samira Al-Mansoor' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Technik-Hürde-Suche',
              en: 'Setup-hurdle match',
              ne: 'एप सेटअप झन्झट पहिचान',
            },
            evidence: 'Ohne die geduldige Hilfe meiner Tochter hätte ich die App meiner Krankenkasse allerdings nie eingerichtet: Die Anmeldung mit Ausweis-Chip und zwei verschiedenen Geheimnummern war unnötig kompliziert.',
            explain: {
              en: 'Wolfgang Krause says he could never have set up his insurer’s app without his daughter’s patient help because the NFC ID and double-PIN registration was overly complex.',
              ne: 'छोरीको सहयोगबिना चिप र दुईवटा पिन चाहिने झन्झटिलो बिमा एप कहिल्यै सेटअप गर्न नसक्ने कुरा Wolfgang Krause ले लेखेका छन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer befürchtet, dass gewinnorientierte Firmen später Zugriff auf die gesammelten Gesundheitsdaten verlangen könnten?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Jonas Bergmann' },
              { key: 'c', label: 'c', text: 'Wolfgang Krause' },
              { key: 'd', label: 'd', text: 'Dr. Samira Al-Mansoor' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Gefahren-Unterschied (Hacker vs. Konzerne)',
              en: 'Ransomware vs. commercial-access split',
              ne: 'ह्याकर र व्यापारिक कम्पनीको डर छुट्याउने',
            },
            evidence: 'Langfristig bereitet mir zudem Sorge, dass kommerzielle Gesundheitsplattformen künftig politischen Druck machen könnten, um Zugang zu den gesammelten Behandlungsdaten zu erhalten.',
            explain: {
              en: 'Jonas warns about criminal ransomware, whereas Dr. Al-Mansoor worries commercial health platforms will lobby politically for access to collected treatment data.',
              ne: 'Jonas ह्याकरको डर देखाउँछन्, तर भविष्यमा व्यापारिक स्वास्थ्य प्लेटफर्मले डेटा माग्न राजनीतिक दबाब देलान् भन्ने चिन्ता डा. अल-मन्सुरको हो।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer fordert verständliche Erklärungen in verschiedenen Sprachen zum gezielten Sperren einzelner Einträge?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Jonas Bergmann' },
              { key: 'c', label: 'c', text: 'Wolfgang Krause' },
              { key: 'd', label: 'd', text: 'Dr. Samira Al-Mansoor' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Paraphrase-Erkennung',
              en: 'Paraphrase recognition',
              ne: 'समान अर्थ पहिचान',
            },
            evidence: 'Gleichzeitig wünsche ich mir leicht verständliche Informationsblätter in mehreren Sprachen, damit alle Patientinnen und Patienten genau wissen, wie sie einzelne Einträge verbergen können.',
            explain: {
              en: 'Lakshmi calls for easy-to-understand multilingual leaflets showing every patient how to hide specific entries.',
              ne: 'सबै बिरामीले चाहिएका विवरण कसरी लुकाउने भनेर बुझ्न धेरै भाषामा सरल सूचनापत्र चाहिन्छ भन्ने माग लक्ष्मी श्रेष्ठको हो।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer hebt hervor, dass durch die gemeinsame Einsicht unnötige Mehrfachuntersuchungen entfallen?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Jonas Bergmann' },
              { key: 'c', label: 'c', text: 'Wolfgang Krause' },
              { key: 'd', label: 'd', text: 'Dr. Samira Al-Mansoor' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Konkretes-Beispiel-Paraphrase',
              en: 'Concrete-example paraphrase',
              ne: 'ठोस उदाहरणको समान अर्थ',
            },
            evidence: 'Dank der digitalen Akte erspare ich mir inzwischen doppelte Blutabnahmen, weil der Kardiologe sofort sieht, was der Hausarzt letzte Woche gemessen hat.',
            explain: {
              en: 'Wolfgang Krause notes he avoids duplicate blood tests because his cardiologist immediately sees his GP’s lab results from the week before.',
              ne: 'मुटुरोग विशेषज्ञले अघिल्लो हप्ताको रगत जाँच रिपोर्ट सिधै देख्ने भएकाले दोहोरो जाँच जोगिएको अनुभव Wolfgang Krause को हो।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer sieht das größere Sicherheitsproblem in nachlässigen Zugangsregeln im Praxisbetrieb statt in der Verschlüsselungstheorie?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Jonas Bergmann' },
              { key: 'c', label: 'c', text: 'Wolfgang Krause' },
              { key: 'd', label: 'd', text: 'Dr. Samira Al-Mansoor' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weniger-als-vielmehr-Falle',
              en: '“Less X than Y” precision',
              ne: 'मुख्य कमजोरी छुट्याउने प्रश्न',
            },
            evidence: 'Entscheidend ist für mich weniger die Theorie der Verschlüsselung als vielmehr die lückenhafte Rechtevergabe im hektischen Alltag vieler Praxen, wo mehrere Angestellte gelegentlich denselben Zugang teilen.',
            explain: {
              en: 'Jonas calls the theoretical encryption respectable and pinpoints sloppy permission management in busy practices (staff sharing one login) as the real weak spot.',
              ne: 'सैद्धान्तिक इन्क्रिप्सनभन्दा व्यस्त क्लिनिकमा धेरै कर्मचारीले एउटै लगइन चलाउने कमजोर पहुँच नियम मुख्य जोखिम भएको Jonas Bergmann ले बताएका छन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer begrüßt es, dass Krankenhausberichte deutlich zügiger eintreffen als früher per Fax?',
            options: [
              { key: 'a', label: 'a', text: 'Lakshmi Shrestha' },
              { key: 'b', label: 'b', text: 'Jonas Bergmann' },
              { key: 'c', label: 'c', text: 'Wolfgang Krause' },
              { key: 'd', label: 'd', text: 'Dr. Samira Al-Mansoor' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Lob-trotz-Kritik-Check',
              en: 'Praise-amid-criticism check',
              ne: 'आलोचनाबीचको प्रशंसा चिन्ने',
            },
            evidence: 'Endlich erreichen uns Entlassungsbriefe aus den Kliniken deutlich schneller als über das veraltete Faxgerät, das bei uns jahrelang Papierstaus produzierte – das ist ein spürbarer Fortschritt.',
            explain: {
              en: 'Despite her worries about PDF sorting and commercial platforms, Dr. Al-Mansoor explicitly praises getting hospital discharge letters much faster than by fax.',
              ne: 'अरू आलोचना भए पनि अस्पतालको डिस्चार्ज रिपोर्ट पुरानो फ्याक्सभन्दा छिटो आउनुलाई डा. समिरा अल-मन्सुरले स्पष्ट प्रगति भनेकी छन्।',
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
          'Sie lesen in einem Wirtschaftsmagazin einen Artikel über die Digitalisierung deutscher Bürgerämter. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Über Jahrzehnte hinweg gehörte das Ziehen einer gedruckten Wartenummer zum festen Ritual jedes Behördengangs.“ → passt vor den Kontrast „Inzwischen jedoch …“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Vom Wartenummern-Saal zur Smartphone-App: Wie Bürgerämter digitaler werden',
            subhead: 'Immer mehr Städte bauen Online-Portale für Ausweise, Wohnsitzwechsel und Urkunden aus – doch der Wandel hakt oft hinter den Kulissen',
            paragraphs: [
              {
                de: 'Über Jahrzehnte hinweg gehörte das Ziehen einer gedruckten Wartenummer zum festen Ritual jedes Behördengangs. Inzwischen jedoch bieten immer mehr Kommunen zentrale Serviceportale an, über die sich Anwohnerparkausweise, Geburtsurkunden oder Gewerbeanmeldungen rund um die Uhr beantragen lassen. [10] Laut einer bundesweiten Studie nutzen bislang tatsächlich weniger als ein Viertel der Bürgerinnen und Bürger die digitalen Angebote regelmäßig.',
                marks: [
                  ['zentrale Serviceportale an, über die sich Anwohnerparkausweise, Geburtsurkunden oder Gewerbeanmeldungen rund um die Uhr beantragen lassen', 'clue'],
                  ['nutzen bislang tatsächlich weniger als ein Viertel der Bürgerinnen und Bürger die digitalen Angebote regelmäßig', 'clue'],
                ],
              },
              {
                de: 'Ein wesentlicher Grund für diese Zurückhaltung liegt im umständlichen Anmeldeverfahren vieler Portale. Um sich rechtsverbindlich auszuweisen, benötigen Nutzende neben der Online-Funktion ihres Personalausweises meist eine zusätzliche App und den lange aufbewahrten Brief mit der sechsstelligen Geheimnummer. [11] Genau an dieser technischen Hürde brechen viele Antragsteller frustriert ab und greifen am Ende doch wieder zum Telefon.',
                marks: [
                  ['den lange aufbewahrten Brief mit der sechsstelligen Geheimnummer', 'clue'],
                  ['Genau an dieser technischen Hürde brechen viele Antragsteller frustriert ab', 'answer'],
                ],
              },
              {
                de: 'Hinter den Schaltern zeigen sich zudem die Folgen des föderalen Aufbaus der Verwaltung. Da sechzehn Bundesländer und tausende eigenständige Gemeinden oft eigene Fachverfahren einkaufen, existieren hunderte kaum kompatible Insellösungen nebeneinander. [12] Stattdessen entwickeln Nachbarstädte mit ähnlichen Aufgaben häufig kostspielige Doppelstrukturen, die später nur mühsam gepflegt werden können.',
                marks: [
                  ['hunderte kaum kompatible Insellösungen nebeneinander', 'clue'],
                  ['Stattdessen entwickeln Nachbarstädte mit ähnlichen Aufgaben häufig kostspielige Doppelstrukturen', 'answer'],
                ],
              },
              {
                de: 'Besonders ärgerlich wird diese Zersplitterung für die Beschäftigten, wenn ein digital gestarteter Vorgang intern wieder auf Papier landet. Nicht selten schickt eine Familie ihren Kita-Antrag sauber ausgefüllt über das Internet, woraufhin eine Sachbearbeiterin das PDF ausdrucken, abstempeln und für ein zweites Register erneut einscannen muss. [13] Ein solcher Medienbruch frisst nicht nur kostbare Arbeitszeit, sondern erhöht auch die Fehleranfälligkeit bei der Datenübertragung.',
                marks: [
                  ['das PDF ausdrucken, abstempeln und für ein zweites Register erneut einscannen muss', 'clue'],
                  ['Ein solcher Medienbruch frisst nicht nur kostbare Arbeitszeit', 'answer'],
                ],
              },
              {
                de: 'Dass es deutlich klüger geht, beweisen inzwischen mehrere kommunale Verbundprojekte nach dem Prinzip „Einer für alle“. Dabei entwickelt ein einziges Bundesland einen datensparsamen Online-Dienst – etwa für die elektronische Wohnsitzanmeldung – und stellt die fertige Software über standardisierte Schnittstellen allen interessierten Kommunen zur Mitnutzung bereit. [14] Davon profitieren vor allem kleinere Gemeinden, denen schlicht das eigene IT-Personal für komplexe Eigenentwicklungen fehlt.',
                marks: [
                  ['stellt die fertige Software über standardisierte Schnittstellen allen interessierten Kommunen zur Mitnutzung bereit', 'clue'],
                  ['Davon profitieren vor allem kleinere Gemeinden, denen schlicht das eigene IT-Personal für komplexe Eigenentwicklungen fehlt', 'answer'],
                ],
              },
              {
                de: 'Gleichzeitig warnen Verwaltungsforscher vor dem Irrglauben, eine moderne Stadt könne künftig komplett auf persönliche Ansprechpartner verzichten. Bei komplexen Lebenslagen – etwa nach einem Todesfall oder bei ungeklärten Aufenthaltsfragen – ersetzt kein Webformular ein einfühlsames Gespräch am Schreibtisch. [15] So gewinnt die Verwaltung endlich genau jene Ruhe zurück, die für schwierige Einzelfälle am dringendsten gebraucht wird.',
                marks: [
                  ['ersetzt kein Webformular ein einfühlsames Gespräch am Schreibtisch', 'clue'],
                  ['So gewinnt die Verwaltung endlich genau jene Ruhe zurück', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Von einer echten Arbeitserleichterung kann unter solchen Bedingungen im Büroalltag kaum die Rede sein.',
              },
              {
                key: 'b',
                de: 'Wer diesen Brief nach Jahren nicht sofort findet, muss zunächst persönlich einen neuen Zugangscode beantragen.',
              },
              {
                key: 'c',
                de: 'Bereits im neunzehnten Jahrhundert transportierten staatliche Postkutschen versiegelte Urkunden zwischen den Provinzen.',
              },
              {
                key: 'd',
                de: 'Erst wenn einfache Routineanträge reibungslos digital laufen, bleiben den Beschäftigten genug Stunden für persönliche Beratung.',
              },
              {
                key: 'e',
                de: 'Die technische Verfügbarkeit allein garantiert allerdings noch lange keinen durchschlagenden Erfolg im Alltag.',
              },
              {
                key: 'f',
                de: 'Zugleich beklagen traditionelle Schreibwarenhändler, dass immer weniger Kundinnen hochwertige Füllfederhalter kaufen.',
              },
              {
                key: 'g',
                de: 'Ein einheitliches Baukastensystem, auf das alle Rathäuser problemlos zugreifen könnten, fehlt daher vielerorts noch.',
              },
              {
                key: 'h',
                de: 'Auf diese Weise müssen nicht hunderte Rathäuser dasselbe Formular immer wieder von Grund auf neu programmieren.',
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
              de: 'Kontrast-Brücke („allerdings … tatsächlich“)',
              en: 'Contrast-bridge cohesion check',
              ne: 'विपरीत वाक्य-जडान जाँच',
            },
            evidence: 'rund um die Uhr beantragen lassen. [10] Laut einer bundesweiten Studie nutzen bislang tatsächlich weniger als ein Viertel der Bürgerinnen und Bürger die digitalen Angebote regelmäßig.',
            explain: {
              en: 'Sentence e (“Die technische Verfügbarkeit allein garantiert allerdings noch lange keinen … Erfolg”) pivots from growing portals to the low (<25%) regular adoption rate.',
              ne: 'वाक्य e ले प्राविधिक उपलब्धताले मात्र सफलता सुनिश्चित नहुने भन्दै लगत्तै आउने एक चौथाइभन्दा कम प्रयोगको तथ्यांकसँग पुल जोड्छ।',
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
            answer: 'b',
            trapTag: {
              de: 'Referenz-Anker („diesen Brief“ → „diese Hürde“)',
              en: 'Pronoun-anchor chain',
              ne: 'सर्वनाम-संकेत मिलान',
            },
            evidence: 'den lange aufbewahrten Brief mit der sechsstelligen Geheimnummer. [11] Genau an dieser technischen Hürde brechen viele Antragsteller frustriert ab',
            explain: {
              en: 'Sentence b picks up “diesen Brief” directly from the previous sentence and explains the extra hurdle of requesting a new code in person, setting up “Genau an dieser technischen Hürde”.',
              ne: 'वाक्य b को “diesen Brief” ले अघिल्लो चिठीलाई समाउँछ र नयाँ कोड माग्नुपर्ने झन्झट देखाउँदै लगत्तैको “dieser technischen Hürde” सँग जोडिन्छ।',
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
              de: 'Konnektor-Kette („daher“ → „Stattdessen“)',
              en: 'Connector-chain lock',
              ne: 'संयोजक शृंखला मिलान',
            },
            evidence: 'hunderte kaum kompatible Insellösungen nebeneinander. [12] Stattdessen entwickeln Nachbarstädte mit ähnlichen Aufgaben häufig kostspielige Doppelstrukturen',
            explain: {
              en: 'Sentence g (“fehlt daher vielerorts noch”) explains the missing unified toolkit, which directly unlocks “Stattdessen entwickeln Nachbarstädte … Doppelstrukturen”.',
              ne: 'वाक्य g ले साझा प्रणालीको अभाव देखाउँछ, जसले लगत्तै आउने “Stattdessen” (त्यसको सट्टा दोहोरो खर्च) सँग ठ्याक्कै अर्थ जोड्छ।',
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
            answer: 'a',
            trapTag: {
              de: 'Rückbezug-Prüfung („unter solchen Bedingungen“)',
              en: 'Backward-reference lock',
              ne: 'अघिल्लो सन्दर्भ संकेत जाँच',
            },
            evidence: 'das PDF ausdrucken, abstempeln und für ein zweites Register erneut einscannen muss. [13] Ein solcher Medienbruch frisst nicht nur kostbare Arbeitszeit',
            explain: {
              en: 'Sentence a (“unter solchen Bedingungen im Büroalltag”) directly evaluates the absurd print-stamp-rescan routine right before summarizing “Ein solcher Medienbruch”.',
              ne: 'वाक्य a ले प्रिन्ट गरेर फेरि स्क्यान गर्नुपर्ने अवस्थाले काम हल्का नहुने टिप्पणी गर्छ र लगत्तैको “Ein solcher Medienbruch” सँग जोडिन्छ।',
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
              de: 'Folge-Brücke („Auf diese Weise“ → „Davon“)',
              en: 'Cause-effect bridge',
              ne: 'कारण-परिणाम पुल जाँच',
            },
            evidence: 'stellt die fertige Software über standardisierte Schnittstellen allen interessierten Kommunen zur Mitnutzung bereit. [14] Davon profitieren vor allem kleinere Gemeinden',
            explain: {
              en: 'Sentence h (“Auf diese Weise müssen nicht hunderte Rathäuser … neu programmieren”) explains the payoff of shared software, which “Davon profitieren vor allem kleinere Gemeinden” directly extends.',
              ne: 'वाक्य h ले साझा सफ्टवेयरबाट सयौँ नगरपालिकाले फेरि कोड लेख्न नपर्ने बताउँछ, जसलाई लगत्तैको “Davon profitieren…” ले अगाडि बढाउँछ।',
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
              de: 'Ablenker-Ausschluss (c & f)',
              en: 'Off-topic distractor check',
              ne: 'अप्रासंगिक वाक्य (c र f) हटाउने',
            },
            evidence: 'ersetzt kein Webformular ein einfühlsames Gespräch am Schreibtisch. [15] So gewinnt die Verwaltung endlich genau jene Ruhe zurück, die für schwierige Einzelfälle am dringendsten gebraucht wird.',
            explain: {
              en: 'Sentence d bridges digital routine forms with freeing up staff hours for personal counseling, leading cleanly into “So gewinnt die Verwaltung endlich genau jene Ruhe zurück”. Sentences c (19th-century coaches) and f (fountain pens) do not fit anywhere.',
              ne: 'वाक्य d ले नियमित फारम डिजिटल हुँदा व्यक्तिगत परामर्शको समय बच्ने देखाउँदै अन्तिम वाक्यसँग जोड्छ। वाक्य c र f विषयबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über Videoüberwachung auf öffentlichen Plätzen. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Zwischen Sicherheit und Überwachung: Kameras auf öffentlichen Plätzen',
            subhead: 'Kommunen investieren Millionen in moderne Videotechnik für Bahnhöfe und Parks – doch Kriminologen, Polizei und Bürgerrechtler ziehen sehr unterschiedliche Bilanzen',
            paragraphs: [
              {
                de: 'In zahlreichen mittelgroßen Städten prägen schwenkbare Kamerakuppeln an Bahnhöfen, Unterführungen und zentralen Marktplätzen inzwischen ganz selbstverständlich das Straßenbild. Obwohl die Gesamtzahl schwerer Gewaltdelikte vielerorts schon über Jahre hinweg stagnierte und die Versicherungsbeiträge der Kommunen unverändert blieben, gaben Stadträte immer neue Überwachungsanlagen in Auftrag. Ausschlaggebend war vor allem ein wachsendes Unsicherheitsgefühl vieler Einwohnerinnen an schlecht ausgeleuchteten Verkehrsknotenpunkten – und der Wunsch der Lokalpolitik, rasch ein weithin sichtbares Zeichen für Ordnung zu setzen.',
                marks: [
                  ['Obwohl die Gesamtzahl schwerer Gewaltdelikte vielerorts schon über Jahre hinweg stagnierte', 'trap'],
                  ['Ausschlaggebend war vor allem ein wachsendes Unsicherheitsgefühl vieler Einwohnerinnen an schlecht ausgeleuchteten Verkehrsknotenpunkten – und der Wunsch der Lokalpolitik, rasch ein weithin sichtbares Zeichen für Ordnung zu setzen', 'answer'],
                ],
              },
              {
                de: 'Die Kriminologin Prof. Dr. Beate Falk wertet seit mehr als einem Jahrzehnt Polizeistatistiken aus ganz Europa aus und urteilt deutlich nüchterner als viele Wahlprogramme. Videoaufnahmen seien zweifellos wertvoll, wenn es darum geht, Täter im Nachhinein zu identifizieren oder Diebstähle in überschaubaren Parkhäusern einzudämmen. Gegen spontane Schlägereien unter Alkoholeinfluss auf offenen Plätzen zeigten Kameras hingegen kaum vorbeugende Wirkung, weil hitzige Konflikte selten rational abgewogen werden.',
                marks: [
                  ['urteilt deutlich nüchterner als viele Wahlprogramme', 'clue'],
                  ['wertvoll, wenn es darum geht, Täter im Nachhinein zu identifizieren oder Diebstähle in überschaubaren Parkhäusern einzudämmen', 'answer'],
                  ['Gegen spontane Schlägereien unter Alkoholeinfluss auf offenen Plätzen zeigten Kameras hingegen kaum vorbeugende Wirkung', 'clue'],
                ],
              },
              {
                de: 'Wie wirkungsvoll unauffällige städtebauliche Maßnahmen sein können, demonstrierte das zweijährige Modellprojekt „Helle Plätze“ in einer Stadt im Ruhrgebiet. Zwar ließen sich Schmierereien an Hauswänden dadurch nicht vollständig verhindern, und auch die regulären Polizeistreifen blieben im Dienst. Doch allein der Rückschnitt dichter Hecken, helle energiesparende Straßenlaternen und ein bis Mitternacht geöffneter Kiosk senkten abendliche Ruhestörungen drastisch und sorgten dafür, dass sich Passantinnen nach Einbruch der Dunkelheit deutlich wohler fühlten.',
                marks: [
                  ['ließen sich Schmierereien an Hauswänden dadurch nicht vollständig verhindern', 'trap'],
                  ['der Rückschnitt dichter Hecken, helle energiesparende Straßenlaternen und ein bis Mitternacht geöffneter Kiosk senkten abendliche Ruhestörungen drastisch', 'answer'],
                ],
              },
              {
                de: 'Für besonders heftige Debatten sorgen derzeit jedoch nicht klassische Aufzeichnungen, sondern sogenannte intelligente Videosysteme mit automatischer Verhaltensanalyse. Landesdatenschutzbeauftragte kritisieren dabei weniger die gesetzlich vorgeschriebenen Hinweisschilder an den Platzrändern als vielmehr die unsichtbare Logik der Algorithmen: Sobald eine Software pauschal jedes längere Verweilen, plötzliches Rennen oder ungewohnte Bewegungsmuster als verdächtig markiert, droht eine schleichende Verhaltensprofilierung unbescholtener Bürger.',
                marks: [
                  ['weniger die gesetzlich vorgeschriebenen Hinweisschilder an den Platzrändern', 'trap'],
                  ['Sobald eine Software pauschal jedes längere Verweilen, plötzliches Rennen oder ungewohnte Bewegungsmuster als verdächtig markiert, droht eine schleichende Verhaltensprofilierung unbescholtener Bürger', 'answer'],
                ],
              },
              {
                de: 'Einen bemerkenswerten Kontrollmechanismus hat vor drei Jahren die Hansestadt Lübeck mit ihrem unabhängigen „Transparenz-Beirat“ geschaffen. Vertreterinnen von Bürgerrechtsinitiativen, Stadtrat und Polizei überprüfen dort alle vierundzwanzig Monate gemeinsam jeden einzelnen Kamerastandort anhand belastbarer Kriminalitätszahlen und bauen Anlagen konsequent wieder ab, wenn kein messbarer Sicherheitsgewinn nachweisbar ist. Während die Polizei bei konkreten Ermittlungen selbstverständlich ihre fachliche Hoheit behält, verhindert dieses Verfahren, dass einmal installierte Kameras stillschweigend für immer hängen bleiben.',
                marks: [
                  ['überprüfen dort alle vierundzwanzig Monate gemeinsam jeden einzelnen Kamerastandort anhand belastbarer Kriminalitätszahlen und bauen Anlagen konsequent wieder ab, wenn kein messbarer Sicherheitsgewinn nachweisbar ist', 'answer'],
                  ['Während die Polizei bei konkreten Ermittlungen selbstverständlich ihre fachliche Hoheit behält', 'trap'],
                ],
              },
              {
                de: 'Am Ende verdeutlicht die Bestandsaufnahme, dass einfache Parolen dem Thema nicht gerecht werden. Eine demokratische Stadt darf weder berechtigte Sicherheitsängste der Bevölkerung abtun noch den öffentlichen Raum flächendeckend unter Dauerbeobachtung stellen. Nur wenn Videotechnik streng zweckgebunden, zeitlich befristet und mit kurzen Löschfristen eingesetzt wird – flankiert von belebten, gut beleuchteten Plätzen –, bleiben Freiheit und Sicherheit in einem gesunden Gleichgewicht.',
                marks: [
                  ['weder berechtigte Sicherheitsängste der Bevölkerung abtun noch den öffentlichen Raum flächendeckend unter Dauerbeobachtung stellen', 'clue'],
                  ['wenn Videotechnik streng zweckgebunden, zeitlich befristet und mit kurzen Löschfristen eingesetzt wird – flankiert von belebten, gut beleuchteten Plätzen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Was gab laut dem ersten Absatz in vielen Städten den Hauptanstoß für neue Überwachungskameras?',
            options: [
              { key: 'a', label: 'a', text: 'Ein landesweit sprunghafter Anstieg schwerer Gewaltverbrechen.' },
              { key: 'b', label: 'b', text: 'Ängste der Bevölkerung an dunklen Plätzen und der politische Wunsch nach sichtbarem Handeln.' },
              { key: 'c', label: 'c', text: 'Stark gestiegene Versicherungsforderungen gegenüber den Kommunen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Obwohl-Falle',
              en: '“Although” concession trap',
              ne: '“Obwohl” विपरीत जाल',
            },
            evidence: 'Ausschlaggebend war vor allem ein wachsendes Unsicherheitsgefühl vieler Einwohnerinnen an schlecht ausgeleuchteten Verkehrsknotenpunkten – und der Wunsch der Lokalpolitik, rasch ein weithin sichtbares Zeichen für Ordnung zu setzen.',
            explain: {
              en: 'Violent crime stagnated and insurance premiums stayed unchanged (ruling out a and c). The real driver was residents feeling unsafe in dark hubs plus local politics wanting a visible signal.',
              ne: 'जघन्य अपराध स्थिर थियो र बिमा शुल्क पनि बढेन। मुख्य कारण अँध्यारा चोकमा बासिन्दाको असुरक्षा भाव र स्थानीय राजनीतिज्ञको देखिने काम देखाउने चाहना थियो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Wie bewertet die Kriminologin Prof. Dr. Beate Falk die Wirkung von Videokameras?',
            options: [
              { key: 'a', label: 'a', text: 'Sie helfen bei nachträglicher Aufklärung und in Parkhäusern, verhindern aber kaum spontane Gewalt.' },
              { key: 'b', label: 'b', text: 'Sie stoppen vor allem alkoholbedingte Schlägereien auf offenen Plätzen sehr zuverlässig.' },
              { key: 'c', label: 'c', text: 'Sie sind für polizeiliche Ermittlungen nach einer Tat praktisch nutzlos.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Nuancen-Trennung (Nachher vs. Vorher)',
              en: 'After-the-fact vs. prevention split',
              ne: 'घटनापछि र घटनाअघिको असर छुट्याउने',
            },
            evidence: 'Videoaufnahmen seien zweifellos wertvoll, wenn es darum geht, Täter im Nachhinein zu identifizieren oder Diebstähle in überschaubaren Parkhäusern einzudämmen. Gegen spontane Schlägereien unter Alkoholeinfluss auf offenen Plätzen zeigten Kameras hingegen kaum vorbeugende Wirkung',
            explain: {
              en: 'Prof. Falk distinguishes clearly: footage helps identify suspects afterwards and curbs parking-garage theft, but barely prevents impulsive alcohol-fueled fights.',
              ne: 'Prof. Falk ले घटनापछि दोषी चिन्न र पार्किङको चोरी रोक्न क्यामेरा उपयोगी भए पनि मदिरापछिको आकस्मिक झगडा रोक्न खासै नसक्ने बताएकी छन्।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welches Ergebnis erzielte das Modellprojekt „Helle Plätze“ im Ruhrgebiet?',
            options: [
              { key: 'a', label: 'a', text: 'Hauswände blieben erstmals vollständig frei von Schmierereien.' },
              { key: 'b', label: 'b', text: 'Die Polizei konnte ihre Streifengänge im Viertel komplett einstellen.' },
              { key: 'c', label: 'c', text: 'Mehr Licht, offene Sichtachsen und ein spät geöffneter Kiosk senkten abendliche Störungen deutlich.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Teil-Negation-Falle („nicht vollständig“)',
              en: 'Partial-negation distractor trap',
              ne: 'आंशिक नकारको जाल',
            },
            evidence: 'der Rückschnitt dichter Hecken, helle energiesparende Straßenlaternen und ein bis Mitternacht geöffneter Kiosk senkten abendliche Ruhestörungen drastisch',
            explain: {
              en: 'Graffiti was not completely stopped and police patrols remained active. Trimming hedges, bright LEDs, and a midnight kiosk sharply cut evening disturbances.',
              ne: 'भित्तामा लेख्ने क्रम पूरै रोकिएन र प्रहरी गस्ती पनि यथावत् रह्यो। झाडी छाँट्ने, उज्यालो बत्ती र मध्यरातसम्म खुल्ने पसलले साँझको उपद्रो ह्वात्तै घटायो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Was kritisieren Datenschutzbeauftragte an intelligenten Videosystemen am stärksten?',
            options: [
              { key: 'a', label: 'a', text: 'Dass auf den Plätzen zu kleine Hinweisschilder montiert werden.' },
              { key: 'b', label: 'b', text: 'Dass automatische Software alltägliches Verhalten Unschuldiger als verdächtig einstufen kann.' },
              { key: 'c', label: 'c', text: 'Dass die Wartung der Kameras zu viel Strom verbraucht.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weniger-als-vielmehr-Falle',
              en: '“Less about X than Y” trap',
              ne: 'मुख्य आपत्ति छुट्याउने जाल',
            },
            evidence: 'kritisieren dabei weniger die gesetzlich vorgeschriebenen Hinweisschilder an den Platzrändern als vielmehr die unsichtbare Logik der Algorithmen: Sobald eine Software pauschal jedes längere Verweilen, plötzliches Rennen oder ungewohnte Bewegungsmuster als verdächtig markiert, droht eine schleichende Verhaltensprofilierung unbescholtener Bürger.',
            explain: {
              en: 'Warning signs are not their main concern (“weniger … als vielmehr”). They fear automated pattern detection flags innocent citizens’ normal behavior as suspicious.',
              ne: 'उनीहरूको मुख्य आपत्ति सूचना पाटीप्रति होइन, बरु एल्गोरिदमले निर्दोष मान्छेको सामान्य बसाइ वा दौडाइलाई शंकास्पद ठान्ने जोखिमप्रति हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Was ist das Besondere am „Transparenz-Beirat“ in Lübeck?',
            options: [
              { key: 'a', label: 'a', text: 'Ein gemischtes Gremium prüft Kamerastandorte regelmäßig und lässt wirkungslose Geräte abbauen.' },
              { key: 'b', label: 'b', text: 'Bürgerinitiativen übernehmen dort sämtliche polizeilichen Ermittlungsaufgaben.' },
              { key: 'c', label: 'c', text: 'Einmal angebrachte Kameras bleiben aus Kostengründen mindestens zehn Jahre bestehen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Absolutheits-Falle („sämtliche Ermittlungsaufgaben“)',
              en: 'All-or-nothing trap',
              ne: 'अतिशयोक्ति जाल',
            },
            evidence: 'überprüfen dort alle vierundzwanzig Monate gemeinsam jeden einzelnen Kamerastandort anhand belastbarer Kriminalitätszahlen und bauen Anlagen konsequent wieder ab, wenn kein messbarer Sicherheitsgewinn nachweisbar ist.',
            explain: {
              en: 'Every 24 months, civic groups, city council, and police audit every camera site and dismantle ineffective ones — while police keep full command over investigations.',
              ne: 'हरेक २४ महिनामा नागरिक समूह, नगर र प्रहरीले प्रत्येक क्यामेरा जाँच गरेर फाइदा नदेखिएका क्यामेरा हटाउँछन् (अनुसन्धान अधिकार प्रहरीसँगै रहन्छ)।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welche Position vertritt der Autor beziehungsweise die Autorin im Schlussabsatz?',
            options: [
              { key: 'a', label: 'a', text: 'Sicherheitsängste der Bevölkerung werden medial übertrieben und rechtfertigen nie Kameras.' },
              { key: 'b', label: 'b', text: 'Öffentliche Plätze sollten möglichst lückenlos und dauerhaft gefilmt werden.' },
              { key: 'c', label: 'c', text: 'Kameras sollten nur eng begrenzt und mit klaren Löschfristen neben guter Stadtgestaltung genutzt werden.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weder-noch-Balance',
              en: 'Neither-nor balanced conclusion',
              ne: 'सन्तुलित निष्कर्ष चिन्ने प्रश्न',
            },
            evidence: 'Nur wenn Videotechnik streng zweckgebunden, zeitlich befristet und mit kurzen Löschfristen eingesetzt wird – flankiert von belebten, gut beleuchteten Plätzen –, bleiben Freiheit und Sicherheit in einem gesunden Gleichgewicht.',
            explain: {
              en: 'The closing paragraph rejects both ignoring safety fears and blanket surveillance, arguing for strictly scoped, time-limited cameras with short deletion rules paired with lively, well-lit squares.',
              ne: 'लेखक दुवै चरम धारणा अस्वीकार गर्दै निश्चित उद्देश्य, छोटो मेटाउने अवधि र उज्यालो सहरी डिजाइनको सन्तुलनमा जोड दिन्छन्।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollte biometrisches Bezahlen per Handfläche oder Gesichtserkennung im Einzelhandel zum Standard werden?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag b).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand warnt davor, dass gestohlene Körpermerkmale im Gegensatz zu Bankkarten nicht einfach gesperrt werden können.',
          options: [],
          answer: 'b (Ralf, 59)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Biometrisches Bezahlen per Handfläche und Gesicht',
            cards: [
              {
                key: 'a',
                title: 'Nora (24)',
                meta: 'Kommentar a',
                de: 'Ich finde die Idee im stressigen Alltag ehrlich gesagt super praktisch. Wie oft stehe ich nach dem Sport beim Bäcker, habe das Portemonnaie in der anderen Tasche gelassen oder mein Handy-Akku ist genau vor der Kasse leer! Solange niemand zur Teilnahme gezwungen wird, sehe ich keinen Grund, diesen Komfort zu verbieten.',
                marks: [
                  ['habe das Portemonnaie in der anderen Tasche gelassen oder mein Handy-Akku ist genau vor der Kasse leer', 'answer'],
                  ['Solange niemand zur Teilnahme gezwungen wird', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Ralf (59)',
                meta: 'Kommentar b · Beispiel (0)',
                de: 'Bei einer gestohlenen Kreditkarte rufe ich die Sperrhotline an und bekomme drei Tage später eine neue Nummer. Werden hingegen meine Handvenen- oder Gesichtsdaten aus einer Firmendatenbank entwendet, sind diese sensiblen Körpermerkmale auf Lebenszeit verbrannt – kein noch so schnelles Kassensystem wiegt dieses Risiko auf.',
                marks: [
                  ['sind diese sensiblen Körpermerkmale auf Lebenszeit verbrannt', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Selin (33)',
                meta: 'Kommentar c',
                de: 'Am Anfang heißt es immer großzügig, alles sei völlig freiwillig. Doch wir wissen genau, wie der Handel funktioniert: Zuerst locken exklusive Rabatte an den biometrischen Schnellkassen, und zwei Jahre später werden normale Kassen mit Personal abgebaut, bis die Kundschaft faktisch kaum noch eine echte Wahl hat.',
                marks: [
                  ['alles sei völlig freiwillig', 'trap'],
                  ['Zuerst locken exklusive Rabatte an den biometrischen Schnellkassen, und zwei Jahre später werden normale Kassen mit Personal abgebaut, bis die Kundschaft faktisch kaum noch eine echte Wahl hat', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Matthias (48)',
                meta: 'Kommentar d',
                de: 'Ich habe das System neulich in einem Pilotmarkt aus Neugier getestet – und bin grandios gescheitert. Nach einer kurzen Radfahrt im Regen erkannte der Scanner meine leicht feuchten Finger partout nicht, hinter mir staute sich eine genervte Schlange, und am Ende rettete mich nur ein ganz gewöhnlicher Zehn-Euro-Schein aus der Jackentasche.',
                marks: [
                  ['erkannte der Scanner meine leicht feuchten Finger partout nicht', 'answer'],
                  ['rettete mich nur ein ganz gewöhnlicher Zehn-Euro-Schein aus der Jackentasche', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Bettina (62)',
                meta: 'Kommentar e',
                de: 'Mir geht es beim Bezahlen nicht nur um Tempo. Mit echtem Bargeld lernen meine Enkelkinder ganz greifbar, was ein Einkauf kostet und wann das Taschengeld aufgebraucht ist. Außerdem geht es keinen Handelskonzern etwas an, welche Medikamente, Zeitschriften oder Lebensmittel ich an welchem Wochentag kaufe.',
                marks: [
                  ['Mit echtem Bargeld lernen meine Enkelkinder ganz greifbar, was ein Einkauf kostet', 'answer'],
                  ['geht es keinen Handelskonzern etwas an, welche Medikamente, Zeitschriften oder Lebensmittel ich an welchem Wochentag kaufe', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Kevin (29)',
                meta: 'Kommentar f',
                de: 'Mich nerven im Supermarkt ganz andere Dinge als die Bezahlmethode: An diesen neuen Selbstbedienungskassen schlägt die Kontrollwaage jedes Mal laut Alarm, sobald mein schwerer Stoffbeutel etwas verrutscht. Die Märkte sollten lieber wieder mehr freundliche Auszubildende einstellen, statt alles auf die Kundschaft abzuwälzen.',
                marks: [
                  ['schlägt die Kontrollwaage jedes Mal laut Alarm', 'trap'],
                  ['mehr freundliche Auszubildende einstellen', 'trap'],
                ],
              },
              {
                key: 'g',
                title: 'Dr. Tobias Lang (44)',
                meta: 'Kommentar g',
                de: 'Aus verbraucherrechtlicher Sicht ließe sich biometrisches Bezahlen nur unter einer strengen technischen Bedingung verantworten: Die verschlüsselten biometrischen Vergleichsdaten dürften ausschließlich lokal auf einer eigenen Chipkarte der Kundin liegen und niemals zentral auf den Servern eines Einzelhandelskonzerns gespeichert werden.',
                marks: [
                  ['nur unter einer strengen technischen Bedingung verantworten', 'clue'],
                  ['ausschließlich lokal auf einer eigenen Chipkarte der Kundin liegen und niemals zentral auf den Servern eines Einzelhandelskonzerns gespeichert werden', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Mina (21)',
                meta: 'Kommentar h',
                de: 'Vor zehn Jahren gab es genau dieselbe Aufregung, als das kontaktlose Bezahlen mit Karte eingeführt wurde, und heute nutzt es fast jeder ohne Probleme. Wenn die strengen europäischen Datenschutzbehörden die Technik vor der Zulassung sauber prüfen und regelmäßig kontrollieren, sollten wir Neuem etwas gelassener begegnen.',
                marks: [
                  ['Vor zehn Jahren gab es genau dieselbe Aufregung, als das kontaktlose Bezahlen mit Karte eingeführt wurde', 'answer'],
                  ['die strengen europäischen Datenschutzbehörden die Technik vor der Zulassung sauber prüfen', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer befürchtet, dass scheinbar freiwillige Biometrie-Kassen Kundinnen schrittweise über Rabatte und Personalabbau unter Druck setzen?',
            options: [
              { key: 'a', label: 'a', text: 'Nora' },
              { key: 'b', label: 'b', text: 'Ralf' },
              { key: 'c', label: 'c', text: 'Selin' },
              { key: 'd', label: 'd', text: 'Matthias' },
              { key: 'e', label: 'e', text: 'Bettina' },
              { key: 'f', label: 'f', text: 'Kevin' },
              { key: 'g', label: 'g', text: 'Dr. Tobias Lang' },
              { key: 'h', label: 'h', text: 'Mina' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Freiwilligkeit-Stichwort-Falle (a vs. c)',
              en: 'Voluntary-use angle split',
              ne: 'स्वेच्छिक प्रयोगको फरक तर्क',
            },
            evidence: 'Zuerst locken exklusive Rabatte an den biometrischen Schnellkassen, und zwei Jahre später werden normale Kassen mit Personal abgebaut, bis die Kundschaft faktisch kaum noch eine echte Wahl hat.',
            explain: {
              en: 'Nora assumes participation stays voluntary, while Selin (c) warns that exclusive discounts and fewer staffed tills will gradually erode genuine choice.',
              ne: 'Nora ले यो स्वेच्छिक रहन्छ ठान्छिन्, तर Selin (c) ले सुरुमा छुट दिएर पछि सामान्य काउन्टर हटाउँदै ग्राहकलाई बाध्य पारिने डर देखाएकी छन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer würde biometrisches Bezahlen nur akzeptieren, wenn die Kundin ihre Daten verschlüsselt auf einer eigenen Karte behält?',
            options: [
              { key: 'a', label: 'a', text: 'Nora' },
              { key: 'b', label: 'b', text: 'Ralf' },
              { key: 'c', label: 'c', text: 'Selin' },
              { key: 'd', label: 'd', text: 'Matthias' },
              { key: 'e', label: 'e', text: 'Bettina' },
              { key: 'f', label: 'f', text: 'Kevin' },
              { key: 'g', label: 'g', text: 'Dr. Tobias Lang' },
              { key: 'h', label: 'h', text: 'Mina' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Bedingte-Zustimmung-Check',
              en: 'Conditional-approval match',
              ne: 'सर्तसहितको स्वीकृति पहिचान',
            },
            evidence: 'Die verschlüsselten biometrischen Vergleichsdaten dürften ausschließlich lokal auf einer eigenen Chipkarte der Kundin liegen und niemals zentral auf den Servern eines Einzelhandelskonzerns gespeichert werden.',
            explain: {
              en: 'Dr. Tobias Lang (g) sets one strict condition: encrypted biometric templates must stay locally on the customer’s own smartcard, never on retail servers.',
              ne: 'डा. टोबियास लाङ (g) ले डेटा कम्पनीको सर्भरमा नभई ग्राहकको आफ्नै चिपकार्डमा इन्क्रिप्ट भएर बसे मात्र यो स्वीकार्य हुने सर्त राखेका छन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer schätzt biometrisches Bezahlen als praktische Lösung, wenn man Geldbeutel oder aufgeladenes Smartphone vergessen hat?',
            options: [
              { key: 'a', label: 'a', text: 'Nora' },
              { key: 'b', label: 'b', text: 'Ralf' },
              { key: 'c', label: 'c', text: 'Selin' },
              { key: 'd', label: 'd', text: 'Matthias' },
              { key: 'e', label: 'e', text: 'Bettina' },
              { key: 'f', label: 'f', text: 'Kevin' },
              { key: 'g', label: 'g', text: 'Dr. Tobias Lang' },
              { key: 'h', label: 'h', text: 'Mina' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Pro-Position-Unterschied (a vs. h)',
              en: 'Everyday-convenience vs. historical-trust split',
              ne: 'दैनिक सुविधा र ऐतिहासिक भरोसा छुट्याउने',
            },
            evidence: 'Wie oft stehe ich nach dem Sport beim Bäcker, habe das Portemonnaie in der anderen Tasche gelassen oder mein Handy-Akku ist genau vor der Kasse leer!',
            explain: {
              en: 'Nora (a) highlights the everyday convenience of paying at the bakery when she left her wallet in another bag or her phone battery died.',
              ne: 'वालेट अर्को झोलामा छुटेको वा फोनको ब्याट्री सकिएको बेला सजिलो हुने व्यावहारिक फाइदा Nora (a) ले बताएकी छन्।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer schildert eine konkrete Panne am Scanner, die sich erst mit einem Geldschein lösen ließ?',
            options: [
              { key: 'a', label: 'a', text: 'Nora' },
              { key: 'b', label: 'b', text: 'Ralf' },
              { key: 'c', label: 'c', text: 'Selin' },
              { key: 'd', label: 'd', text: 'Matthias' },
              { key: 'e', label: 'e', text: 'Bettina' },
              { key: 'f', label: 'f', text: 'Kevin' },
              { key: 'g', label: 'g', text: 'Dr. Tobias Lang' },
              { key: 'h', label: 'h', text: 'Mina' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Bargeld-Stichwort-Falle (d vs. e)',
              en: 'Cash-mention split (anecdote vs. principle)',
              ne: 'नगद प्रसंग छुट्याउने जाल',
            },
            evidence: 'Nach einer kurzen Radfahrt im Regen erkannte der Scanner meine leicht feuchten Finger partout nicht ... rettete mich nur ein ganz gewöhnlicher Zehn-Euro-Schein aus der Jackentasche.',
            explain: {
              en: 'Both Matthias and Bettina mention cash, but Matthias (d) recounts a concrete checkout failure with wet fingers saved by a €10 bill.',
              ne: 'दुवैले नगदको कुरा गर्छन्, तर पानीले भिजेको औँला स्क्यानरले नचिनेर १० युरोको नोटले काम चलाएको घटना Matthias (d) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer erinnert an frühere Bedenken beim kontaktlosen Bezahlen und vertraut auf europäische Kontrollen?',
            options: [
              { key: 'a', label: 'a', text: 'Nora' },
              { key: 'b', label: 'b', text: 'Ralf' },
              { key: 'c', label: 'c', text: 'Selin' },
              { key: 'd', label: 'd', text: 'Matthias' },
              { key: 'e', label: 'e', text: 'Bettina' },
              { key: 'f', label: 'f', text: 'Kevin' },
              { key: 'g', label: 'g', text: 'Dr. Tobias Lang' },
              { key: 'h', label: 'h', text: 'Mina' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Historischer-Vergleich-Check',
              en: 'Historical-comparison match',
              ne: 'पुरानो प्रसंग तुलना पहिचान',
            },
            evidence: 'Vor zehn Jahren gab es genau dieselbe Aufregung, als das kontaktlose Bezahlen mit Karte eingeführt wurde ... Wenn die strengen europäischen Datenschutzbehörden die Technik vor der Zulassung sauber prüfen',
            explain: {
              en: 'Mina (h) compares today’s uproar to contactless card fears ten years ago and trusts strict European data-protection authorities to vet and audit the tech.',
              ne: 'Mina (h) ले १० वर्षअघि कन्ट्याक्टलेस कार्ड आउँदाको हल्ला सम्झाउँदै कडा युरोपेली नियामक निकायमाथि भरोसा राख्नुपर्ने बताउँछिन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer verteidigt Bargeld sowohl für den Umgang von Kindern mit Geld als auch zum Schutz privater Einkaufsgewohnheiten?',
            options: [
              { key: 'a', label: 'a', text: 'Nora' },
              { key: 'b', label: 'b', text: 'Ralf' },
              { key: 'c', label: 'c', text: 'Selin' },
              { key: 'd', label: 'd', text: 'Matthias' },
              { key: 'e', label: 'e', text: 'Bettina' },
              { key: 'f', label: 'f', text: 'Kevin' },
              { key: 'g', label: 'g', text: 'Dr. Tobias Lang' },
              { key: 'h', label: 'h', text: 'Mina' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Ablenker-Falle (Kevin f)',
              en: 'Off-topic distractor check',
              ne: 'प्रसंगबाहिरको कमेन्ट (f) बाट जोगिने',
            },
            evidence: 'Mit echtem Bargeld lernen meine Enkelkinder ganz greifbar, was ein Einkauf kostet ... Außerdem geht es keinen Handelskonzern etwas an, welche Medikamente, Zeitschriften oder Lebensmittel ich an welchem Wochentag kaufe.',
            explain: {
              en: 'Bettina (e) gives both arguments for cash: helping grandchildren grasp money value and keeping personal purchases private. (Kevin f is the unused distractor about self-checkout scales.)',
              ne: 'नातिनातिनालाई पैसाको मूल्य बुझाउन र व्यक्तिगत किनमेल गोप्य राख्न नगद चाहिन्छ भन्ने Bettina (e) हुन्। (Kevin f सेल्फ-चेकआउट तराजुबारे भएकाले बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus der Datenschutzordnung eines Sportvereins. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Datenschutzordnung des Stadtsportvereins Nord (Auszug)',
            subhead: 'Verbindliche Regelungen zum Umgang mit Mitgliederdaten, Aufnahmen und Vereinskommunikation',
            paragraphs: [
              {
                de: '(28) · Beim Eintritt in den Verein werden ausschließlich jene personenbezogenen Angaben erhoben, die für die Mitgliederverwaltung, den Beitragseinzug sowie die Spielberechtigung bei Fachverbänden erforderlich sind – insbesondere Name, Anschrift, Geburtsdatum und Bankverbindung. Eine Weitergabe an gewerbliche Werbepartner ist strikt ausgeschlossen. Nach Beendigung der Mitgliedschaft werden sämtliche Daten spätestens nach zwei Jahren automatisch gelöscht, sofern keine gesetzlichen steuerrechtlichen Aufbewahrungsfristen von zehn Jahren entgegenstehen.',
                marks: [
                  ['ausschließlich jene personenbezogenen Angaben erhoben, die für die Mitgliederverwaltung, den Beitragseinzug sowie die Spielberechtigung bei Fachverbänden erforderlich sind', 'answer'],
                  ['Weitergabe an gewerbliche Werbepartner ist strikt ausgeschlossen', 'trap'],
                  ['spätestens nach zwei Jahren automatisch gelöscht', 'answer'],
                ],
              },
              {
                de: '(29) · Fotos und kurze Videoaufnahmen von Wettkämpfen, Vereinsfesten oder Jugendtrainings dürfen nur dann auf der Vereinswebseite oder in öffentlichen Kanälen veröffentlicht werden, wenn die abgebildeten Personen – bei Jugendlichen unter sechzehn Jahren deren Erziehungsberechtigte – vorab schriftlich zugestimmt haben. Diese Zustimmung ist freiwillig und kann jederzeit formlos mit Wirkung für die Zukunft zurückgezogen werden; entsprechende Bilder werden anschließend binnen vierzehn Tagen entfernt.',
                marks: [
                  ['Fotos und kurze Videoaufnahmen von Wettkämpfen, Vereinsfesten oder Jugendtrainings', 'answer'],
                  ['vorab schriftlich zugestimmt haben', 'answer'],
                  ['jederzeit formlos mit Wirkung für die Zukunft zurückgezogen werden', 'answer'],
                ],
              },
              {
                de: '(30) · Für die Organisation von Trainingsgruppen, Spielplänen und Fahrgemeinschaften nutzen Übungsleitende verbindlich den verschlüsselten Vereins-Messenger; der Versand von Mitgliederlisten über private Chatdienste ist nicht zulässig. Sollte dennoch eine gespeicherte Liste verloren gehen oder eine E-Mail mit vertraulichen Mitgliederdaten versehentlich an falsche Empfänger gesendet werden, ist der Datenschutzbeauftragte des Vereins innerhalb von vierundzwanzig Stunden zu informieren, damit die gesetzliche Meldung an die Aufsichtsbehörde fristgerecht innerhalb von zweiundsiebzig Stunden erfolgen kann.',
                marks: [
                  ['nutzen Übungsleitende verbindlich den verschlüsselten Vereins-Messenger', 'answer'],
                  ['eine gespeicherte Liste verloren gehen', 'trap'],
                  ['ist der Datenschutzbeauftragte des Vereins innerhalb von vierundzwanzig Stunden zu informieren, damit die gesetzliche Meldung an die Aufsichtsbehörde fristgerecht innerhalb von zweiundsiebzig Stunden erfolgen kann', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Gebühren und Ersatzfristen bei Verlust des Mitgliedsausweises' },
              { key: 'b', de: 'Weitergabe von Kontodaten an Werbepartner bei Beitragsrückständen' },
              { key: 'c', de: 'Einwilligung und Widerruf bei Foto- und Videoaufnahmen' },
              { key: 'd', de: 'Nutzungszeiten und Sicherheitsregeln für den vereinseigenen Kraftraum' },
              { key: 'e', de: 'Erhebung, Zweckbindung und Löschfristen von Mitgliederdaten' },
              { key: 'f', de: 'Haftung des Vereinsvorstands für Sachschäden in der Sporthalle' },
              { key: 'g', de: 'Ausleihe von Vereinskameras und Technik an externe Gäste' },
              { key: 'h', de: 'Sichere Vereinskommunikation und Meldepflicht bei Datenpannen' },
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
              de: 'Gegenteil-Falle („Werbepartner“)',
              en: 'Opposite-rule trap (ad partners)',
              ne: 'उल्टो नियमको जाल (विज्ञापन साझेदार)',
            },
            evidence: 'ausschließlich jene personenbezogenen Angaben erhoben, die für die Mitgliederverwaltung ... erforderlich sind ... spätestens nach zwei Jahren automatisch gelöscht',
            explain: {
              en: 'Paragraph (28) specifies what member data is collected, limits its purpose strictly to club administration, and sets 2-year deletion rules (heading e). Heading b reverses the text, which strictly forbids sharing data with ad partners.',
              ne: 'अनुच्छेद (28) ले सदस्य डेटा संकलन, सीमित उद्देश्य र २ वर्षमा मेटाउने नियम (शीर्षक e) बताउँछ। शीर्षक b उल्टो जाल हो, किनकि विज्ञापन साझेदारलाई डेटा दिन कडा निषेध छ।',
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
            answer: 'c',
            trapTag: {
              de: 'Stichwort-Falle („Foto / Kamera“)',
              en: 'Keyword-overlap trap (photos vs. lending cameras)',
              ne: 'फोटो र क्यामेरा शब्दमा झुक्किने जाल',
            },
            evidence: 'Fotos und kurze Videoaufnahmen ... vorab schriftlich zugestimmt haben. Diese Zustimmung ist freiwillig und kann jederzeit formlos mit Wirkung für die Zukunft zurückgezogen werden',
            explain: {
              en: 'Heading c accurately summarizes both halves of (29): written consent before publishing photos/videos and the right to revoke it anytime. Heading g invents lending club cameras.',
              ne: 'शीर्षक c ले अनुच्छेद (29) का दुवै भाग — फोटो/भिडियो प्रकाशनको लिखित सहमति र जुनसुकै बेला फिर्ता लिन मिल्ने अधिकार — ठ्याक्कै समेट्छ।',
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
            answer: 'h',
            trapTag: {
              de: 'Einzelwort-Falle („Verlust“)',
              en: 'Single-word trap (loss of ID card)',
              ne: '“Verlust” शब्दको जाल',
            },
            evidence: 'nutzen Übungsleitende verbindlich den verschlüsselten Vereins-Messenger ... ist der Datenschutzbeauftragte des Vereins innerhalb von vierundzwanzig Stunden zu informieren, damit die gesetzliche Meldung an die Aufsichtsbehörde fristgerecht innerhalb von zweiundsiebzig Stunden erfolgen kann.',
            explain: {
              en: 'Paragraph (30) covers mandatory encrypted club messaging plus the 24h/72h reporting chain after data leaks (heading h). Heading a latches onto “verloren” and invents membership-card replacement fees.',
              ne: 'अनुच्छेद (30) ले इन्क्रिप्टेड मेसेन्जर र डेटा चुहावट भए २४/७२ घण्टाभित्र रिपोर्ट गर्ने नियम (शीर्षक h) बताउँछ। शीर्षक a “हराउनु” शब्दमा झुक्याउने जाल हो।',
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
          'Sie schreiben einen Forumsbeitrag für ein Online-Debattenportal zum Thema „Vollständig digitale Verwaltung und Behördengänge per App – Fortschritt für alle?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zu einer vollständig digitalen Verwaltung und Behördengängen per App.',
            en: 'State your opinion on fully digital public administration and handling official errands via app.',
            ne: 'पूरै डिजिटल प्रशासन र एपमार्फत सरकारी काम गर्ने प्रणालीबारे आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum manche Menschen digitalen Behördenangeboten skeptisch gegenüberstehen oder dabei ausgeschlossen werden.',
            en: 'Give reasons why some people remain skeptical of digital public services or get left behind.',
            ne: 'कोही मान्छे डिजिटल सरकारी सेवाप्रति किन शंकालु छन् वा किन पछि पर्छन् भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie Möglichkeiten, wie Behörden digitale Dienste sicher und für alle zugänglich gestalten können.',
            en: 'Suggest ways public authorities can make digital services both secure and accessible for everyone.',
            ne: 'सरकारी निकायले डिजिटल सेवालाई कसरी सुरक्षित र सबैको पहुँचयोग्य बनाउन सक्छन् उपाय लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser Maßnahmen.',
            en: 'Explain the advantages of those measures.',
            ne: 'ती उपायका फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 points developed thoroughly with concrete examples and balanced reasoning. Under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस उदाहरण र सन्तुलित तर्कसहित पूरा गरिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clear 4-paragraph essay layout linked with B2 connectors (“Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको बनावट र “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate verb-final placement in subordinate clauses (“weil”, “obwohl”, “damit”, “sodass”), clean case endings, and reliable passive/infinitive forms.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सटीक वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B2 civic-tech vocabulary (“Behördengänge”, “Datensparsamkeit”, “Barrierefreiheit”, “digitale Teilhabe”, “Anlaufstelle”) instead of repeating “gut / einfach / Problem”.',
            ne: '“gut / einfach / Problem” नदोहोर्‍याई “Behördengänge”, “Datensparsamkeit”, “Barrierefreiheit” जस्ता विविध B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der aktuellen Debatte über eine vollständig digitale Verwaltung sehe ich Behördengänge per App grundsätzlich als großen Fortschritt, lehne jedoch eine reine Digitalpflicht entschieden ab. Wer Dokumente wie Meldebescheinigungen oder Parkausweise rund um die Uhr von zu Hause beantragen kann, spart wertvolle Arbeitszeit und vermeidet wochenlanges Warten auf freie Schaltertermine.

Dass dennoch viele Menschen skeptisch bleiben oder sogar ausgeschlossen werden, hat nachvollziehbare Gründe. Einerseits fürchten zahlreiche Bürgerinnen und Bürger Datenlecks sowie eine undurchsichtige Weitergabe ihrer persönlichen Angaben zwischen verschiedenen Ämtern; andererseits überfordern komplizierte Anmeldeverfahren mit Ausweis-App und Geheimnummern vor allem ältere Personen, Menschen mit geringem Einkommen ohne modernes Smartphone oder Zuwanderer mit Sprachbarrieren.

Um digitale Verwaltung wirklich gerecht zu gestalten, sollten Behörden daher klare Sicherheits- und Zugangsstandards kombinieren. Dazu gehören einfache, mehrsprachige Oberflächen, ein einsehbares Zugriffsprotokoll für jede Akte sowie offene Bürgerbüros und digitale Hilfsangebote in Bibliotheken als dauerhafte Alternative.

Der entscheidende Vorteil dieser doppelten Strategie liegt darin, dass Vertrauen in den Staat wächst und echte digitale Teilhabe entsteht. Wenn Technik entlastet, ohne jemanden auszugrenzen, profitieren schließlich sowohl die Bürgerinnen und Bürger als auch die überlasteten Ämter. Zusammenfassend überzeugt moderne Verwaltung erst dann, wenn Komfort, Datenschutz und Barrierefreiheit Hand in Hand gehen.`,
          marks: [
            ['sehe ich Behördengänge per App grundsätzlich als großen Fortschritt, lehne jedoch eine reine Digitalpflicht entschieden ab', 'answer'],
            ['spart wertvolle Arbeitszeit und vermeidet wochenlanges Warten auf freie Schaltertermine', 'clue'],
            ['Einerseits fürchten zahlreiche Bürgerinnen und Bürger Datenlecks', 'answer'],
            ['andererseits überfordern komplizierte Anmeldeverfahren', 'answer'],
            ['sollten Behörden daher klare Sicherheits- und Zugangsstandards kombinieren', 'clue'],
            ['einfache, mehrsprachige Oberflächen, ein einsehbares Zugriffsprotokoll für jede Akte sowie offene Bürgerbüros', 'answer'],
            ['Der entscheidende Vorteil dieser doppelten Strategie liegt darin, dass Vertrauen in den Staat wächst und echte digitale Teilhabe entsteht', 'answer'],
            ['Zusammenfassend überzeugt moderne Verwaltung erst dann, wenn Komfort, Datenschutz und Barrierefreiheit Hand in Hand gehen', 'clue'],
          ],
          why: {
            en: '192 words. Gives each of the 4 bullets a dedicated, balanced paragraph, opens with a nuanced stance (pro app, against mandatory digital-only), weaves in B2 connectors (“Einerseits … andererseits”, “daher”, “Zusammenfassend”) and strong topic vocabulary (“Datenschutz”, “Barrierefreiheit”, “digitale Teilhabe”).',
            ne: '१९२ शब्द। चारै बुँदालाई सन्तुलित चार अनुच्छेदमा राखिएको छ, सुरुमै सन्तुलित अडान (एपको समर्थन तर अनिवार्य डिजिटलको विरोध) छ, र B2 संयोजक तथा सटीक शब्दावलीले लेख उच्च स्तरको बनेको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde es sehr gut, wenn man Behörden am Handy machen kann. Heute haben alle Leute wenig Zeit und im Amt muss man immer lange warten. Deshalb sind Apps eine tolle Sache.

Aber manche Leute finden das nicht gut. Ältere Menschen haben oft kein gutes Handy oder wissen nicht, wie das Internet geht. Außerdem haben viele Leute Angst vor Hackern, weil die Daten im Computer sind.

Die Stadt sollte einfach bessere Apps bauen und mehr Hilfe anbieten. Das ist gut, weil dann mehr Menschen die Apps nutzen und alles viel schneller klappt. Ich hoffe, dass bald alles digital ist.`,
          marks: [
            ['Ich finde es sehr gut, wenn man Behörden am Handy machen kann', 'trap'],
            ['Ältere Menschen haben oft kein gutes Handy oder wissen nicht, wie das Internet geht', 'clue'],
            ['einfach bessere Apps bauen und mehr Hilfe anbieten', 'trap'],
            ['Das ist gut, weil dann mehr Menschen die Apps nutzen', 'trap'],
          ],
          why: {
            en: 'Only 99 words (well below the 150-word B2 minimum). Repeats simple A2/B1 words (“sehr gut”, “Leute”, “Sache”), uses awkward phrasing (“Behörden am Handy machen”), gives vague ideas for bullets 3 and 4, and lacks genuine B2 linking structures.',
            ne: 'जम्मा ९९ शब्द मात्र छ (१५० को B2 सीमाभन्दा निकै कम)। “sehr gut / Leute / Sache” बारम्बार दोहोरिएको छ, “Behörden am Handy machen” अस्वाभाविक छ, र बुँदा ३–४ सतही छन्।',
          },
        },
        protocol: [
          {
            label: { en: '1. Budget 4 paragraphs', ne: '१. ४ अनुच्छेदको योजना बनाउनुहोस्' },
            en: 'Aim for ~42–48 words per bullet so you land cleanly between 165 and 190 words with zero omitted points.',
            ne: 'हरेक बुँदालाई ~४२–४८ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १६५–१९० शब्द सजिलै पुगोस्।',
          },
          {
            label: { en: '2. Show B2 nuance', ne: '२. सन्तुलित B2 तर्क देखाउनुहोस्' },
            en: 'Instead of pure black-and-white slogans, weigh benefits against exclusions using “Einerseits … andererseits”, “jedoch”, and “daher”.',
            ne: 'एकपक्षीय नाराको सट्टा “Einerseits … andererseits”, “jedoch” र “daher” चलाएर फाइदा र जोखिम दुवै तौल्नुहोस्।',
          },
          {
            label: { en: '3. Check verbs & count', ne: '३. क्रिया र शब्दसंख्या जाँच्नुहोस्' },
            en: 'Reserve 5 minutes to count words (>150), check verb-final order in “dass / weil / wenn”-clauses, and review noun capitalization.',
            ne: 'अन्तिम ५ मिनेटमा शब्द संख्या (>१५०), सहायक वाक्यको अन्तिम क्रिया र नामको ठूलो अक्षर दोहोर्‍याएर जाँच्नुहोस्।',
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
          'Sie sind seit zwei Jahren Mitglied im Sportstudio „AktivFit Zentrum“. Seit letzter Woche erhalten Sie plötzlich Werbe-E-Mails und Anrufe einer fremden Firma für Nahrungsergänzungsmittel („VitalPlus“). Auf Ihre Nachfrage erklärte deren Mitarbeiter, er habe Ihre Kontaktdaten von Ihrem Sportstudio erhalten – obwohl Sie einer Weitergabe niemals zugestimmt haben. Schreiben Sie eine formelle Beschwerde-E-Mail an den Datenschutzbeauftragten des Studios, Herrn Markus Lindner. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie um eine schriftliche Bestätigung der Erledigung innerhalb einer konkreten Frist (z. B. vierzehn Tage).',
            en: 'Ask for written confirmation within a concrete deadline (e.g. 14 days). (Scrambled — put this 4th, right before signing off!)',
            ne: 'निश्चित म्याद (जस्तै १४ दिन) भित्र लिखित पुष्टि माग्नुहोस्। (क्रम नमिलेको कार्ड — इमेलको अन्त्यमा राख्नुहोस्!)',
          },
          {
            de: 'Fordern Sie die sofortige Löschung Ihrer Daten bei Dritten sowie Auskunft darüber, welche Angaben weitergegeben wurden.',
            en: 'Demand immediate deletion of your data at third parties plus disclosure of what details were shared. (Put this 3rd!)',
            ne: 'तेस्रो पक्षबाट आफ्नो डेटा तुरुन्त मेटाउन र के-के विवरण दिइएको थियो जानकारी माग्नुहोस्। (तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (unerwünschte Werbung einer Fremdfirma ohne Ihre Einwilligung).',
            en: 'State why you are writing (unwanted ads from an outside firm without your consent). (Put this 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको मुख्य कारण (आफ्नो सहमतिबिना बाहिरी कम्पनीबाट विज्ञापन आएको) खुलाउनुहोस्। (पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Schildern Sie kurz den genauen Vorfall und begründen Sie, warum Sie dies als Verstoß gegen den Datenschutz bewerten.',
            en: 'Briefly describe the exact incident and explain why it breaches data protection. (Put this 2nd!)',
            ne: 'घटनाको छोटो विवरण र यो किन डेटा सुरक्षा नियमको उल्लंघन हो स्पष्ट लेख्नुहोस्। (दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled cards addressed accurately (occasion, incident + breach, deletion + disclosure demand, concrete deadline). Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (विषय, घटना र उल्लंघन, डेटा मेटाउने र जानकारी माग, ठोस म्याद) पूरा समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Unscrambled into logical formal complaint sequence (Betreff → Anrede → Anlass → Vorfall → Forderung → Frist → Grußformel) with firm yet polite Sie-tone.',
            ne: 'तर्कसंगत औपचारिक क्रममा मिलाउने (Betreff → विषय → घटना → माग → म्याद → बिदाइ) र दृढ तर शिष्ट Sie भाषा।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, clean subordinate clauses and passive/nominal constructions.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछि सानो अक्षर र शुद्ध वाक्य बनावट।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Accurate B2 consumer-rights wording (“Einwilligung”, “Weitergabe personenbezogener Daten”, “Auskunft”, “Löschung”, “schriftliche Bestätigung”).',
            ne: 'सटीक उपभोक्ता-अधिकार शब्दावली (“Einwilligung”, “Weitergabe”, “Auskunft”, “Löschung”, “schriftliche Bestätigung”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Unzulässige Weitergabe meiner Kundendaten – Forderung nach Auskunft und Löschung

Sehr geehrter Herr Lindner,

ich wende mich heute als langjähriges Mitglied Ihres Sportstudios wegen einer unerwünschten Weitergabe meiner persönlichen Kontaktdaten an Sie.

Seit vergangener Woche erhalte ich regelmäßig Werbe-E-Mails sowie Telefonanrufe der Firma „VitalPlus“. Ein Mitarbeiter bestätigte mir auf Nachfrage ausdrücklich, meine Daten vom „AktivFit Zentrum“ erhalten zu haben. Da ich beim Vertragsabschluss keinerlei Einwilligung zur Nutzung zu Werbezwecken erteilt habe, stellt dieser Vorgang aus meiner Sicht einen klaren Verstoß gegen den Datenschutz dar.

Ich fordere Sie daher auf, unverzüglich die vollständige Löschung meiner Daten bei Dritten zu veranlassen und mir Auskunft darüber zu erteilen, welche Angaben konkret weitergegeben wurden.

Bitte senden Sie mir innerhalb von vierzehn Tagen eine schriftliche Bestätigung über die getroffenen Maßnahmen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Unzulässige Weitergabe meiner Kundendaten – Forderung nach Auskunft und Löschung', 'clue'],
            ['ich wende mich heute als langjähriges Mitglied Ihres Sportstudios wegen einer unerwünschten Weitergabe meiner persönlichen Kontaktdaten an Sie', 'answer'],
            ['Da ich beim Vertragsabschluss keinerlei Einwilligung zur Nutzung zu Werbezwecken erteilt habe, stellt dieser Vorgang aus meiner Sicht einen klaren Verstoß gegen den Datenschutz dar', 'answer'],
            ['unverzüglich die vollständige Löschung meiner Daten bei Dritten zu veranlassen und mir Auskunft darüber zu erteilen, welche Angaben konkret weitergegeben wurden', 'answer'],
            ['innerhalb von vierzehn Tagen eine schriftliche Bestätigung über die getroffenen Maßnahmen', 'answer'],
          ],
          why: {
            en: '131 words. Cleanly unscrambles the 4 cards (Card 3 → Card 4 → Card 2 → Card 1), opens with a sharp Betreff and formal salutation, stays firm yet respectful (“Ich fordere Sie daher auf …”, “Bitte senden Sie mir …”), covers both deletion and disclosure, and sets a clear 14-day deadline.',
            ne: '१३१ शब्द। छरिएका ४ कार्डलाई सही क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff र औपचारिक सम्बोधन छ, दृढ तर शिष्ट भाषामा डेटा मेटाउने र जानकारी दुवै मागिएको छ, र १४ दिनको स्पष्ट म्याद तोकिएको छ।',
          },
        },
        model65: {
          score: '25 / 40',
          text: `Hallo Herr Lindner,

bitte schreiben Sie mir bald eine Bestätigung! Sie müssen sofort alle meine Daten wegmachen. Ich schreibe Ihnen wegen komischer Werbung von VitalPlus. Die rufen mich dauernd an und sagen, sie haben meine Nummer von Ihrem Studio. Das ist eine echte Frechheit und total verboten, weil ich das nie wollte. Kümmern Sie sich schnell darum!

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Herr Lindner', 'trap'],
            ['bitte schreiben Sie mir bald eine Bestätigung', 'trap'],
            ['alle meine Daten wegmachen', 'trap'],
            ['Ich schreibe Ihnen wegen komischer Werbung von VitalPlus', 'clue'],
            ['eine echte Frechheit', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 60 words (perilously close to the 50-word zero-point cutoff). Copies the scrambled card order (demanding confirmation before explaining the problem), uses casual “Hallo / Viele Grüße”, sounds colloquial and aggressive (“wegmachen”, “Frechheit”), omits the Auskunft (disclosure) request, and gives no concrete deadline (“bald”).',
            ne: 'जम्मा ६० शब्द (५० को शून्य-अंक सीमाको एकदम नजिक)। छरिएकै क्रममा लेख्दा घटना नबताउँदै पुष्टि मागिएको छ, “Hallo / Viele Grüße” र “Frechheit / wegmachen” अनौपचारिक छ, के डेटा गयो भन्ने जानकारी माग छुटेको छ, र ठोस म्याद छैन।',
          },
        },
        protocol: [
          {
            label: { en: '1. Unscramble first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 scrambled cards before drafting: 1 Occasion → 2 Incident & breach → 3 Concrete demands → 4 Deadline & closing.',
            ne: 'लेख्नुअघि छरिएका ४ कार्डमा क्रम लेख्नुहोस्: १ विषय → २ घटना र उल्लंघन → ३ ठोस माग → ४ म्याद र अन्त्य।',
          },
          {
            label: { en: '2. Stay firm, not rude', ne: '२. दृढ तर शिष्ट रहनुहोस्' },
            en: 'For formal complaints, replace emotional slang (“Frechheit”) with objective legal tone (“stellt einen klaren Verstoß dar”, “Ich fordere Sie daher auf …”).',
            ne: 'औपचारिक उजुरीमा रिस देखाउने शब्दको सट्टा “stellt einen klaren Verstoß dar”, “Ich fordere Sie daher auf …” जस्तो सभ्य र दृढ भाषा चलाउनुहोस्।',
          },
          {
            label: { en: '3. Hit both demands', ne: '३. दुवै माग पूरा गर्नुहोस्' },
            en: 'Check double bullets carefully — here Card 2 asks for BOTH deletion at third parties AND disclosure of which details were shared.',
            ne: 'एउटै कार्डमा दुई कुरा मागेको बेला नछुटाउनुहोस् — यहाँ तेस्रो पक्षबाट मेटाउने र के विवरण गयो जानकारी दुवै लेख्नुपर्छ।',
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
        promptTitle: 'Thema: Datenschutz im digitalen Alltag – sichere Passwörter, datensparsame Messenger, Bargeld oder bewusste App-Auswahl?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, persönliche Daten im digitalen Alltag zu schützen.',
            cue: 'Sichere Passwörter · datensparsame Messenger · Bargeld · bewusste App-Auswahl',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Funktionsweise, Aufwand, Kosten und Nutzen im Alltag).',
            cue: 'Fokus: Passwort-Manager mit Zwei-Faktor-Anmeldung',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen dieser gewählten Lösung sachlich gegeneinander ab.',
            cue: 'Einerseits (für jedes Konto einzigartig, bequem) … andererseits (ein starkes Hauptpasswort nötig, Umstellung)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Danke für deinen klaren Vortrag! Hast du bei einem Passwort-Manager nicht Angst, dass ein Angreifer sofort Zugang zu allen deinen Konten hätte, falls er einmal das Hauptpasswort knackt?',
            en: 'Thanks for your clear talk! With a password manager, aren’t you afraid an attacker would instantly get into all your accounts if they ever cracked the master password?',
            ne: 'स्पष्ट प्रस्तुतिको लागि धन्यवाद! पासवर्ड म्यानेजरमा कसैले मुख्य पासवर्ड थाहा पाए सबै खाता एकैचोटि खुल्ने डर लाग्दैन?',
          },
          {
            speaker: 'Prüferin (Frau Baumann)',
            gender: 'female',
            de: 'Glauben Sie, dass wirksamer Datenschutz im Alltag vor allem Aufgabe der einzelnen Nutzerinnen und Nutzer ist, oder müssten Staat und Hersteller deutlich mehr Verantwortung übernehmen?',
            en: 'Do you think effective everyday data protection is mainly up to individual users, or should the state and manufacturers take much more responsibility?',
            ne: 'दैनिक जीवनमा डेटा सुरक्षाको मुख्य जिम्मा प्रयोगकर्ताकै हो कि सरकार र प्रविधि कम्पनीले अझ धेरै जिम्मेवारी लिनुपर्छ जस्तो लाग्छ?',
          },
          {
            speaker: 'Prüfer (Herr Seifert)',
            gender: 'male',
            de: 'Sie haben vorhin auch Bargeld erwähnt. Welche Rolle spielt das Bezahlen mit Scheinen und Münzen für Sie persönlich heute noch im Vergleich zu digitalen Apps?',
            en: 'You also mentioned cash earlier. What role does paying with banknotes and coins still play for you personally compared to digital apps?',
            ne: 'तपाईंले अघि नगदको पनि कुरा गर्नुभयो। आजकल डिजिटल एपको तुलनामा तपाईं आफैँलाई नगदमा पैसा तिर्ने बानी कत्तिको महत्त्वपूर्ण लाग्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Datenschutz im digitalen Alltag“ näher beleuchten. Weil wir fast täglich über Smartphones, Online-Konten und Karten Datenspuren hinterlassen, stehen uns mehrere praktische Schutzmöglichkeiten offen: Man kann für jedes Konto starke, einzigartige Passwörter anlegen, auf datensparsame Messenger umsteigen, kleinere Alltagsbeträge bewusst mit Bargeld zahlen oder bei der App-Auswahl genau prüfen, welche Berechtigungen eine Anwendung wirklich benötigt.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema', 'clue'],
              ['starke, einzigartige Passwörter anlegen, auf datensparsame Messenger umsteigen, kleinere Alltagsbeträge bewusst mit Bargeld zahlen oder bei der App-Auswahl genau prüfen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich den Einsatz eines Passwort-Managers in Verbindung mit einer Zwei-Faktor-Anmeldung, weil ich diese Lösung selbst seit zwei Jahren nutze. Dabei erstellt das Programm für jeden Online-Shop, jedes E-Mail-Konto und jedes Behördenportal automatisch ein langes, zufälliges Passwort und speichert alle Einträge verschlüsselt in einem digitalen Tresor. Man selbst muss sich nur noch ein einziges, sehr sicheres Hauptpasswort merken. Gute Open-Source-Programme sind sogar kostenlos, und die Ersteinrichtung dauert an einem ruhigen Nachmittag kaum eine Stunde.',
            marks: [
              ['Genauer vorstellen möchte ich den Einsatz eines Passwort-Managers in Verbindung mit einer Zwei-Faktor-Anmeldung', 'clue'],
              ['erstellt das Programm für jeden Online-Shop, jedes E-Mail-Konto und jedes Behördenportal automatisch ein langes, zufälliges Passwort', 'answer'],
              ['Gute Open-Source-Programme sind sogar kostenlos', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Methode. Ein riesiger Vorteil besteht darin, dass man endlich keine unsicheren Lieblingspasswörter mehrfach verwendet: Selbst wenn ein kleiner Online-Shop gehackt wird, bleiben Bankkonto und E-Mail-Postfach geschützt. Auf der anderen Seite erfordert die Umstellung zunächst etwas Disziplin, und man trägt eine hohe Verantwortung für das Hauptpasswort – vergisst man es ohne Sicherheitskopie, verliert man rasch den Zugang zum gesamten Tresor. Zusammenfassend ist der Passwort-Manager für mich der wirksamste erste Schritt zu mehr digitaler Sicherheit. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Methode', 'clue'],
              ['dass man endlich keine unsicheren Lieblingspasswörter mehrfach verwendet', 'answer'],
              ['Auf der anderen Seite erfordert die Umstellung zunächst etwas Disziplin', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Danke für deinen klaren Vortrag! Hast du bei einem Passwort-Manager nicht Angst, dass ein Angreifer sofort Zugang zu allen deinen Konten hätte, falls er einmal das Hauptpasswort knackt?',
            marks: [
              ['falls er einmal das Hauptpasswort knackt', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist ein sehr berechtigter Einwand, Daniel, über den ich anfangs auch nachgedacht habe. Genau deshalb kombiniere ich den Tresor mit zwei Sicherheitsstufen: Mein Hauptpasswort besteht aus einem langen, erfundenen Satz mit Sonderzeichen, und für neue Geräte brauche ich zusätzlich einen Bestätigungscode auf meinem Smartphone. Außerdem liegt meine verschlüsselte Datei nicht einfach offen auf irgendeinem fremden Server, sondern geschützt mit einer lokalen Sicherungskopie.',
            marks: [
              ['Das ist ein sehr berechtigter Einwand', 'clue'],
              ['aus einem langen, erfundenen Satz mit Sonderzeichen, und für neue Geräte brauche ich zusätzlich einen Bestätigungscode', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Baumann)',
            gender: 'female',
            de: 'Glauben Sie, dass wirksamer Datenschutz im Alltag vor allem Aufgabe der einzelnen Nutzerinnen und Nutzer ist, oder müssten Staat und Hersteller deutlich mehr Verantwortung übernehmen?',
            marks: [
              ['Staat und Hersteller deutlich mehr Verantwortung übernehmen', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Nach meiner Überzeugung greift es viel zu kurz, die gesamte Verantwortung auf die Verbraucher abzuwälzen. Niemand hat im Alltag Zeit, jede zwanzigseitige Datenschutzerklärung im Kleingedruckten zu lesen. Deshalb brauchen wir klare gesetzliche Vorgaben, damit neue Geräte und Apps ab Werk datensparsam voreingestellt sind – und die individuelle Aufmerksamkeit sollte diesen Grundschutz lediglich sinnvoll ergänzen.',
            marks: [
              ['greift es viel zu kurz, die gesamte Verantwortung auf die Verbraucher abzuwälzen', 'answer'],
              ['damit neue Geräte und Apps ab Werk datensparsam voreingestellt sind', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot down keywords only during your 15-minute prep so you maintain eye contact instead of reading full sentences. Clearly signpost each card (“Genauer vorstellen möchte ich …”, “Kommen wir nun zu den Vor- und Nachteilen …”) and answer both partner and examiner follow-up questions in 2–4 structured sentences.',
          ne: '१५ मिनेटको तयारीमा मुख्य शब्द मात्र टिप्नुहोस् ताकि नपढीकन आँखा जुधाएर बोल्न सकियोस्। हरेक खण्ड स्पष्ट बोलेर जोड्नुहोस् र साथी तथा परीक्षक दुवैका प्रश्नमा २–४ सुसंगत वाक्यमा जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 concise keyword blocks for your Teil 1 talk and keep 7 minutes for Teil 2 debate points.',
            ne: 'भाग १ का ४ बुँदाका मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost every shift', ne: '२. हरेक मोड स्पष्ट जनाउनुहोस्' },
            en: 'Mark transitions aloud (“Genauer vorstellen möchte ich …”, “Auf der anderen Seite …”, “Zusammenfassend …”) so examiners tick off structure easily.',
            ne: 'हरेक खण्ड बदलिँदा स्पष्ट संकेत शब्द बोल्नुहोस् ताकि परीक्षकले संरचना सजिलै पछ्याउन सकून्।',
          },
          {
            label: { en: '3. Nail Q&A calmly', ne: '३. प्रश्नोत्तर शान्त भएर सम्हाल्नुहोस्' },
            en: 'Acknowledge the question (“Das ist ein sehr berechtigter Einwand …”) before adding a concrete example or balanced stance.',
            ne: '“Das ist ein sehr berechtigter Einwand …” बाट सुरु गरेर ठोस उदाहरण वा सन्तुलित तर्कसहित जवाफ दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollten öffentliche Plätze und Bahnhöfe flächendeckend mit automatischer Gesichtserkennung überwacht werden?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob flächendeckende automatische Gesichtserkennung im öffentlichen Raum eingeführt werden sollte.',
            cue: 'Meiner Überzeugung nach … / Ich stehe einer flächendeckenden Einführung sehr kritisch gegenüber …',
          },
          {
            head: '2. Sicherheit & Aufklärung (Pro)',
            prompt: 'Schnelleres Auffinden gesuchter Straftäter oder vermisster Personen · Entlastung überlasteter Polizeikräfte an großen Bahnhöfen.',
            cue: 'Gefahrenabwehr & Ermittlungserfolg',
          },
          {
            head: '3. Grundrechte & Fehlerquote (Kontra)',
            prompt: 'Dauerhafte Überwachung Unschuldiger · Fehlalarme und Diskriminierung · Einschüchterung bei Demonstrationen.',
            cue: 'Freiheitsrechte & Missbrauchsrisiko',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Sicherheitsbedenken Ihres Partners auf und einigen Sie sich in der letzten Minute auf eine praktikable Lösung.',
            cue: 'Könnten wir uns auf folgenden Mittelweg einigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Aber wenn automatische Gesichtserkennung an einem riesigen Hauptbahnhof dabei hilft, einen gefährlichen Straftäter zu stoppen oder ein vermisstes Kind rasch zu finden, wiegt ein gerettetes Leben doch schwerer als der Datenschutz, oder?',
            en: 'But if automated facial recognition at a huge main station helps stop a dangerous offender or quickly find a missing child, doesn’t saving a life outweigh data protection?',
            ne: 'तर ठूलो मुख्य स्टेसनमा अटोमेटिक फेस-रिकग्निसनले खतरनाक अपराधी समात्न वा हराएको बच्चा छिटो भेट्टाउन सघाउँछ भने ज्यान जोगाउने कुरा डेटा सुरक्षाभन्दा ठूलो होइन र?',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Viele sagen doch ganz pragmatisch: Wer keine Straftaten begeht und sich ordentlich verhält, hat doch überhaupt nichts zu verbergen, wenn eine Kamera das Gesicht kurz abgleicht.',
            en: 'Many people say quite pragmatically: anyone who commits no crimes and behaves properly has nothing to hide if a camera briefly scans their face.',
            ne: 'धेरै मान्छे सीधा भन्छन् नि — अपराध नगर्ने र ठीकसँग हिँड्ने मान्छेले क्यामेराले अनुहार स्क्यान गर्दा किन डराउनुपर्‍यो र?',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Und schau dir mal die Personallage bei der Polizei an: Die Beamten schaffen es schlicht nicht, hunderte Monitore gleichzeitig im Blick zu behalten – genau da könnte moderne Software doch enorm entlasten.',
            en: 'And look at police staffing: officers simply cannot watch hundreds of monitors at once — that is exactly where modern software could take huge pressure off them.',
            ne: 'अनि प्रहरीको जनशक्ति अवस्था हेर न — कर्मचारीले सयौँ स्क्रिन एकैपटक हेर्न भ्याउँदैनन्, त्यहीँ आधुनिक सफ्टवेयरले ठूलो बोझ हल्का पार्न सक्छ नि।',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt mit unserer Streitfrage beginnen. Ich spreche mich klar gegen eine flächendeckende automatische Gesichtserkennung auf öffentlichen Plätzen und Bahnhöfen aus. Wenn jeder Mensch auf dem Weg zur Arbeit oder zu einer friedlichen Demonstration permanent biometrisch gescannt wird, geraten Millionen unbescholtene Bürgerinnen und Bürger unter Generalverdacht – das passt meiner Meinung nach nicht zu einer freien Gesellschaft.',
            marks: [
              ['Ich spreche mich klar gegen eine flächendeckende automatische Gesichtserkennung auf öffentlichen Plätzen und Bahnhöfen aus', 'answer'],
              ['geraten Millionen unbescholtene Bürgerinnen und Bürger unter Generalverdacht', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Deine Sorge um die Freiheitsrechte verstehe ich grundsätzlich, Lakshmi, aber ich sehe die Sicherheitslage etwas anders. An riesigen Verkehrsknotenpunkten mit tausenden Reisenden pro Stunde kann die Polizei kaum jeden Winkel persönlich überwachen. Wenn eine Software hilft, einen gewalttätigen Gesuchten oder ein vermisstes Kind innerhalb von Minuten zu finden, wäre das doch ein enormer Schutz für alle.',
            marks: [
              ['Deine Sorge um die Freiheitsrechte verstehe ich grundsätzlich', 'clue'],
              ['einen gewalttätigen Gesuchten oder ein vermisstes Kind innerhalb von Minuten zu finden', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du zweifellos ein ernstes Anliegen an – natürlich wollen wir beide, dass Bahnhöfe sicher sind. Allerdings zeigen europäische Praxistests, dass automatische Gesichtserkennung gerade bei großen Menschenmengen und wechselndem Licht erschreckend viele Fehlalarme auslöst, besonders bei älteren Personen oder Menschen mit dunklerer Hautfarbe. Stell dir vor, völlig unschuldige Pendler werden regelmäßig vor aller Augen kontrolliert, nur weil ein Algorithmus sie verwechselt hat.',
            marks: [
              ['Da sprichst du zweifellos ein ernstes Anliegen an', 'clue'],
              ['dass automatische Gesichtserkennung gerade bei großen Menschenmengen und wechselndem Licht erschreckend viele Fehlalarme auslöst', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Stimmt, solche Verwechslungen wären für Betroffene wirklich unangenehm und müssten technisch ausgeschlossen werden. Trotzdem fragen sich viele Pendlerinnen abends am Bahnhof, ob der Nutzen nicht überwiegt – schließlich hat jemand, der sich an die Gesetze hält, im Alltag doch eigentlich nichts zu verbergen.',
            marks: [
              ['hat jemand, der sich an die Gesetze hält, im Alltag doch eigentlich nichts zu verbergen', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Gerade diesem Argument möchte ich widersprechen: Privatsphäre dient nicht dem Verstecken von Verbrechen, sondern schützt das Recht, sich frei und unbeobachtet durch die Stadt zu bewegen. Könnten wir uns aber auf folgenden realistischen Kompromiss einigen? Keine automatische Echtzeit-Gesichtserkennung im normalen Alltag; stattdessen investieren Städte in helle Beleuchtung und sichtbare Ansprechpartner an Bahnhöfen. Klassische Videoaufzeichnungen an echten Brennpunkten bleiben erlaubt, werden aber automatisch nach achtundvierzig Stunden gelöscht und dürfen nur bei schweren Straftaten mit richterlichem Beschluss gezielt ausgewertet werden.',
            marks: [
              ['Privatsphäre dient nicht dem Verstecken von Verbrechen', 'answer'],
              ['Könnten wir uns aber auf folgenden realistischen Kompromiss einigen', 'clue'],
              ['Keine automatische Echtzeit-Gesichtserkennung im normalen Alltag', 'answer'],
              ['automatisch nach achtundvierzig Stunden gelöscht und dürfen nur bei schweren Straftaten mit richterlichem Beschluss gezielt ausgewertet werden', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Das ist tatsächlich ein sehr überzeugender Mittelweg, Lakshmi! Damit behalten die Ermittler bei schweren Taten wirksame Beweise in der Hand und stärken das Sicherheitsgefühl durch Licht und Personal, ohne den gesamten öffentlichen Raum dauerhaft biometrisch zu erfassen. Mit diesem gemeinsamen Ergebnis bin ich absolut einverstanden.',
            marks: [
              ['Das ist tatsächlich ein sehr überzeugender Mittelweg', 'clue'],
              ['Mit diesem gemeinsamen Ergebnis bin ich absolut einverstanden', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Goethe B2 rewards real back-and-forth interaction: react directly to your partner’s last argument (“Da sprichst du zweifellos ein ernstes Anliegen an …”, “Gerade diesem Argument möchte ich widersprechen …”) before countering or proposing a concrete, balanced compromise.',
          ne: 'साथीको भर्खरैको तर्क समातेर (“Da sprichst du zweifellos ein ernstes Anliegen an …”, “Gerade diesem Argument möchte ich widersprechen …”) प्रतिक्रिया दिई अन्त्यमा व्यावहारिक सम्झौता निकाले B2 Interaction मा उत्कृष्ट अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both sides', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'During prep, write 2 core points for your side, 2 objections your partner is likely to raise, and 1 workable compromise.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया बुँदा, साथीले उठाउन सक्ने २ आपत्ति र १ व्यावहारिक बीचको समाधान टिप्नुहोस्।',
          },
          {
            label: { en: '2. Keep turns crisp', ne: '२. पालो छोटो र सटीक राख्नुहोस्' },
            en: 'Speak 30–40 seconds per turn: acknowledge your partner’s concern first, then present one sharp counterpoint.',
            ne: 'हरेक पालो ३०–४० सेकेन्ड बोल्नुहोस्: पहिला साथीको कुरा बुझेको जनाउनुहोस् अनि एउटा धारिलो प्रतिवाद राख्नुहोस्।',
          },
          {
            label: { en: '3. Seal a compromise', ne: '३. साझा निष्कर्षमा टुंग्याउनुहोस्' },
            en: 'Around minute 4, invite agreement with “Könnten wir uns auf folgenden Kompromiss einigen …” so both candidates finish cleanly.',
            ne: 'चौथो मिनेटतिर “Könnten wir uns auf folgenden Kompromiss einigen …” भनेर दुवै जनाको सहमतिमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_15
