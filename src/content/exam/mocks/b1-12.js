// Goethe-Zertifikat B1 — Complete Official-Length Examination (Übungssatz 12 · Geld & Finanzen).
// 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen — 100% original exam-calibrated B1 German.

export const MOCK_B1_12 = {
  id: 'b1-12',
  level: 'b1',
  title: 'Übungssatz 12 · Geld & Finanzen',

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
            prompt: 'Die Bankfiliale am Marktplatz schließt heute schon um vierzehn Uhr.',
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Warum ist der Geldautomat im Eingangsbereich heute nicht nutzbar?',
            options: [
              { key: 'a', text: 'Wegen einer Software-Aktualisierung.' },
              { key: 'b', text: 'Weil kein Bargeld mehr im Automaten ist.' },
              { key: 'c', text: 'Weil die Filiale komplett umgebaut wird.' },
            ],
            answer: 'a',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Herr Vogt (Stadtbank Dortmund)',
                gender: 'male',
                de: 'Guten Tag, Frau Krüger, hier spricht Thomas Vogt von der Stadtbank Dortmund. Ich rufe kurz wegen Ihres Girokontos an, weil Sie nächsten Monat achtundzwanzig Jahre alt werden.',
                marks: [
                  ['wegen Ihres Girokontos', 'clue'],
                  ['nächsten Monat achtundzwanzig Jahre alt', 'clue'],
                ],
              },
              {
                speaker: 'Herr Vogt (Stadtbank Dortmund)',
                gender: 'male',
                de: 'Normalerweise berechnen wir ab diesem Alter eine monatliche Kontoführungsgebühr von fünf Euro neunzig. Da Sie aber noch an der Fachhochschule eingeschrieben sind, bleibt Ihr Konto weiterhin komplett gebührenfrei, wenn Sie uns bis Freitag Ihre aktuelle Studienbescheinigung über die Banking-App schicken.',
                marks: [
                  ['Normalerweise berechnen wir ab diesem Alter eine monatliche Kontoführungsgebühr von fünf Euro neunzig', 'trap'],
                  ['bleibt Ihr Konto weiterhin komplett gebührenfrei', 'answer'],
                  ['Ihre aktuelle Studienbescheinigung über die Banking-App schicken', 'answer'],
                ],
              },
              {
                speaker: 'Herr Vogt (Stadtbank Dortmund)',
                gender: 'male',
                de: 'Bitte senden Sie dafür keine Papierkopie per Post und kommen Sie auch nicht extra am Schalter vorbei – unsere Hauptfiliale am Westenhellweg wird diese Woche ohnehin renoviert. Das Foto in der App genügt völlig. Vielen Dank und alles Gute schon mal zum Geburtstag!',
                marks: [
                  ['keine Papierkopie per Post', 'trap'],
                  ['nicht extra am Schalter vorbei', 'trap'],
                  ['Das Foto in der App genügt völlig.', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Frau Krüger muss ab dem nächsten Monat auf jeden Fall Kontoführungsgebühren bezahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Regel-Ausnahme-Falle',
                  en: 'Normal-Rule vs. Exception Trap',
                  ne: 'सामान्य नियम र अपवादको जाल',
                },
                evidence: 'bleibt Ihr Konto weiterhin komplett gebührenfrei, wenn Sie uns bis Freitag Ihre aktuelle Studienbescheinigung über die Banking-App schicken',
                explain: {
                  en: 'The 5.90 € fee only applies normally at age 28. Because she is still enrolled as a student, her account stays completely free as long as she sends her current enrollment certificate.',
                  ne: '२८ वर्ष पुगेपछि सामान्य अवस्थामा ५.९० युरो शुल्क लाग्छ, तर उनी अझै विद्यार्थी भएकाले प्रमाणपत्र पठाए खाता पूरै निःशुल्क रहन्छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wie soll Frau Krüger den Nachweis bei der Bank einreichen?',
                options: [
                  { key: 'a', label: 'a', text: 'Persönlich am Schalter in der Hauptfiliale.' },
                  { key: 'b', label: 'b', text: 'Als ausgedruckte Kopie per Post.' },
                  { key: 'c', label: 'c', text: 'Digital über die App der Bank.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinungs-Falle',
                  en: 'Negated-Channel Trap',
                  ne: 'नगर्नू भनेको विकल्पको जाल',
                },
                evidence: 'Ihre aktuelle Studienbescheinigung über die Banking-App schicken',
                explain: {
                  en: 'Herr Vogt asks her to send a photo via the banking app and explicitly rules out both paper mail ("keine Papierkopie per Post") and visiting the counter ("nicht extra am Schalter vorbei").',
                  ne: 'बैंकका कर्मचारीले एपबाटै फोटो पठाउन भनेका छन्, हुलाकबाट पठाउन र शाखामा जान स्पष्ट मनाही गरेका छन्।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Radiomoderatorin',
                gender: 'female',
                de: 'Ein Tipp für alle Sparfüchse in unserer Sendung „Mainz am Mittag“: Diesen Samstag eröffnet in der Neustadt der erste städtische „Leihladen Süd“. Dort kann man Werkzeuge, Campingzelte und sogar ein Lastenrad ausleihen, statt teure Sachen neu zu kaufen.',
                marks: [
                  ['Leihladen Süd', 'clue'],
                  ['Werkzeuge, Campingzelte und sogar ein Lastenrad ausleihen', 'clue'],
                ],
              },
              {
                speaker: 'Verbraucherreporter',
                gender: 'male',
                de: 'Genau, und das Modell ist wirklich alltagstauglich: Für alle, die in Mainz gemeldet sind, kostet die Mitgliedschaft keinen Cent im Monat. Man meldet sich einmal mit dem Personalausweis an und darf bis zu drei Gegenstände für eine Woche mitnehmen.',
                marks: [
                  ['Für alle, die in Mainz gemeldet sind, kostet die Mitgliedschaft keinen Cent im Monat.', 'answer'],
                  ['mit dem Personalausweis', 'clue'],
                ],
              },
              {
                speaker: 'Verbraucherreporter',
                gender: 'male',
                de: 'Nur bei besonders teuren Geräten wie Bohrmaschinen oder Nähmaschinen hinterlegt man bei der Abholung eine Kaution von zwanzig Euro, die es bei der Rückgabe komplett zurückgibt. Einen Einkommensnachweis oder eine extra Versicherung verlangt der Verein dagegen nicht.',
                marks: [
                  ['hinterlegt man bei der Abholung eine Kaution von zwanzig Euro, die es bei der Rückgabe komplett zurückgibt', 'answer'],
                  ['Einkommensnachweis oder eine extra Versicherung verlangt der Verein dagegen nicht', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Einwohnerinnen und Einwohner aus Mainz können den neuen Leihladen ohne monatliche Gebühr nutzen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Kostenlos-Bestätigung',
                  en: 'Zero-Cost Paraphrase Check',
                  ne: 'निःशुल्क सदस्यता जाँच',
                },
                evidence: 'Für alle, die in Mainz gemeldet sind, kostet die Mitgliedschaft keinen Cent im Monat.',
                explain: {
                  en: '"Kostet keinen Cent im Monat" directly confirms there is no monthly membership fee for Mainz residents.',
                  ne: '"kostet … keinen Cent im Monat" ले माइनजका बासिन्दाका लागि मासिक शुल्क शून्य छ भन्ने स्पष्ट पुष्टि गर्छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was muss man beim Ausleihen von teuren Geräten hinterlegen?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine rückzahlbare Kaution von zwanzig Euro.' },
                  { key: 'b', label: 'b', text: 'Einen aktuellen Einkommensnachweis.' },
                  { key: 'c', label: 'c', text: 'Eine Bescheinigung der eigenen Versicherung.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Wort-Echo-Falle',
                  en: 'Negated-Keyword Trap',
                  ne: 'नचाहिने कागजको जाल',
                },
                evidence: 'hinterlegt man bei der Abholung eine Kaution von zwanzig Euro, die es bei der Rückgabe komplett zurückgibt',
                explain: {
                  en: 'You leave a refundable 20 € deposit at pickup. Income proof and extra insurance are both mentioned only to say they are NOT required.',
                  ne: 'महँगो सामान लैजाँदा २० युरो धरौटी राख्नुपर्छ जुन फिर्ता आउँछ। आम्दानी प्रमाण र अतिरिक्त बिमा चाहिँदैन भनेर स्पष्ट भनिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Anja',
                gender: 'female',
                de: 'Hey Kevin, unsere Jahresabrechnung vom Stromanbieter lag heute endlich im Briefkasten. Setz dich lieber kurz hin!',
                marks: [
                  ['Jahresabrechnung vom Stromanbieter', 'clue'],
                ],
              },
              {
                speaker: 'Kevin',
                gender: 'male',
                de: 'Oh nein, sag jetzt nicht, dass wir wieder zweihundert Euro nachzahlen müssen! Ich war diesen Winter so oft im Homeoffice, das reißt echt ein Loch in unsere WG-Kasse.',
                marks: [
                  ['zweihundert Euro nachzahlen', 'trap'],
                ],
              },
              {
                speaker: 'Anja',
                gender: 'female',
                de: 'Entspann dich, genau das Gegenteil ist passiert! Seit wir im Frühjahr den alten Kühlschrank durch ein gebrauchtes Spargerät ersetzt haben, ist unser Verbrauch stark gesunken – wir bekommen sogar ein Guthaben von einhundertfünfundvierzig Euro zurück!',
                marks: [
                  ['genau das Gegenteil ist passiert', 'clue'],
                  ['wir bekommen sogar ein Guthaben von einhundertfünfundvierzig Euro zurück', 'answer'],
                ],
              },
              {
                speaker: 'Kevin',
                gender: 'male',
                de: 'Echt jetzt? Wahnsinn! Sollen wir davon eine kleine Pizza-Party für die Nachbarn schmeißen oder endlich eine neue Kaffeemaschine holen?',
                marks: [
                  ['Pizza-Party', 'trap'],
                  ['neue Kaffeemaschine', 'trap'],
                ],
              },
              {
                speaker: 'Anja',
                gender: 'female',
                de: 'Unsere alte Kaffeemaschine brüht doch noch super. Legen wir den Betrag lieber als Reserve für die nächste Heizkostenabrechnung im Winter zurück, dann geraten wir später nicht in Stress.',
                marks: [
                  ['Legen wir den Betrag lieber als Reserve für die nächste Heizkostenabrechnung im Winter zurück', 'answer'],
                ],
              },
              {
                speaker: 'Kevin',
                gender: 'male',
                de: 'Hast recht, das ist deutlich vernünftiger. Ich überweise das Geld gleich auf unser gemeinsames WG-Sparkonto.',
                marks: [
                  ['Hast recht, das ist deutlich vernünftiger.', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Anja und Kevin müssen für den Strom im vergangenen Jahr Geld nachzahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Befürchtung-vs.-Realität-Falle',
                  en: 'Worry vs. Fact Trap',
                  ne: 'अनुमान र वास्तविकताको जाल',
                },
                evidence: 'wir bekommen sogar ein Guthaben von einhundertfünfundvierzig Euro zurück',
                explain: {
                  en: 'Kevin only fears a 200 € extra bill ("nachzahlen"). Anja immediately corrects him: they actually get a 145 € credit refund back.',
                  ne: 'केभिनले २०० युरो थप तिर्नुपर्छ कि भनेर डराएका मात्र हुन्। आन्जाले उल्टै १४५ युरो फिर्ता ("Guthaben") आउने कुरा बताउँछिन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Wofür wollen die beiden das Geld aus der Stromabrechnung verwenden?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie möchten eine Pizza-Party für ihre Nachbarn bezahlen.' },
                  { key: 'b', label: 'b', text: 'Sie möchten es für die nächste Heizkostenabrechnung zurücklegen.' },
                  { key: 'c', label: 'c', text: 'Sie möchten eine neue Kaffeemaschine für die Küche kaufen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnte-Vorschläge-Falle',
                  en: 'Rejected-Ideas Trap',
                  ne: 'अस्वीकृत प्रस्तावको जाल',
                },
                evidence: 'Legen wir den Betrag lieber als Reserve für die nächste Heizkostenabrechnung im Winter zurück',
                explain: {
                  en: 'Kevin suggests a party or a coffee machine, but Anja proposes saving it for next winter’s heating bill — and Kevin agrees ("Hast recht").',
                  ne: 'केभिनले पार्टी र कफी मेसिनको कुरा गरे पनि आन्जाले जाडोको हिटर बिलका लागि जोगाएर राख्ने सल्लाह दिन्छिन् र केभिन मान्छन्।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Ansage (Secondhand-Kaufhaus)',
                gender: 'female',
                de: 'Herzlich willkommen beim telefonischen Infodienst des Secondhand-Kaufhauses „Schatzkammer Altona“ in Hamburg. Unsere Verkaufsräume sind von Dienstag bis Samstag jeweils von zehn bis achtzehn Uhr für Sie geöffnet.',
                marks: [
                  ['Schatzkammer Altona', 'clue'],
                ],
              },
              {
                speaker: 'Ansage (Secondhand-Kaufhaus)',
                gender: 'female',
                de: 'Bitte beachten Sie unseren neuen Zahlungsservice: Anders als früher gibt es seit Januar keinen Mindestbetrag von fünfzehn Euro mehr. Sie können jetzt an allen Kassen ohne Mindestbetrag sowohl bar als auch bequem mit Karte oder Smartphone bezahlen.',
                marks: [
                  ['keinen Mindestbetrag von fünfzehn Euro mehr', 'trap'],
                  ['an allen Kassen ohne Mindestbetrag sowohl bar als auch bequem mit Karte oder Smartphone bezahlen', 'answer'],
                ],
              },
              {
                speaker: 'Ansage (Secondhand-Kaufhaus)',
                gender: 'female',
                de: 'Zum Semesterstart bieten wir diesen Samstag zwanzig Prozent Rabatt für Studierende auf Schreibtische, Bücherregale und gebrauchte Lampen. Ausgenommen von der Aktion sind allerdings sämtliche elektrischen Küchengeräte wie Mixer oder Mikrowellen. Bei Vorlage Ihres gültigen Ausweises wird der Rabatt direkt abgezogen.',
                marks: [
                  ['auf Schreibtische, Bücherregale und gebrauchte Lampen', 'trap'],
                  ['Ausgenommen von der Aktion sind allerdings sämtliche elektrischen Küchengeräte', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Im Secondhand-Kaufhaus kann man inzwischen auch kleine Beträge mit Karte bezahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Früher-vs.-Jetzt-Prüfung',
                  en: 'Old-Limit Removed Check',
                  ne: 'पुरानो सीमा हटेको जाँच',
                },
                evidence: 'Sie können jetzt an allen Kassen ohne Mindestbetrag sowohl bar als auch bequem mit Karte oder Smartphone bezahlen.',
                explain: {
                  en: 'The old 15 € minimum was dropped in January, so customers can now pay any small amount by card or smartphone at every register.',
                  ne: 'पहिलेको १५ युरोको न्यूनतम सीमा जनवरीदेखि हटिसकेको छ, त्यसैले अहिले सानो रकम पनि कार्ड वा मोबाइलबाट तिर्न मिल्छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Worauf gilt am Samstag der Rabatt für Studierende nicht?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf Schreibtische und Bücherregale.' },
                  { key: 'b', label: 'b', text: 'Auf gebrauchte Lampen.' },
                  { key: 'c', label: 'c', text: 'Auf elektrische Küchengeräte.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgenommen-Falle',
                  en: 'Excluded-Item Trap',
                  ne: 'छुटमा नपर्ने सामानको जाल',
                },
                evidence: 'Ausgenommen von der Aktion sind allerdings sämtliche elektrischen Küchengeräte',
                explain: {
                  en: 'Watch the word "nicht" in the question and "Ausgenommen" ("excluded") in the audio: desks, shelves, and lamps ARE discounted, while electrical kitchen appliances are excluded.',
                  ne: 'प्रश्नमा "nicht" र अडियोमा "Ausgenommen" (समावेश नभएको) मा ध्यान दिनुहोस्: टेबल, दराज र बत्तीमा छुट छ, तर विद्युतीय भान्साका उपकरणमा छैन।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Mist, Daria, schau mal auf das Schild! Hier an der Theke steht ja wieder groß „Nur Barzahlung“ – und ich habe nur noch einen Euro achtzig in Münzen dabei. Ich flitze schnell zum Geldautomaten im Kiosk nebenan.',
                marks: [
                  ['Hier an der Theke steht ja wieder groß „Nur Barzahlung“', 'answer'],
                  ['nur noch einen Euro achtzig in Münzen', 'clue'],
                  ['zum Geldautomaten im Kiosk nebenan', 'trap'],
                ],
              },
              {
                speaker: 'Daria',
                gender: 'female',
                de: 'Bloß nicht! Das ist ein privater Automat, der verlangt fast sechs Euro Gebühr fürs Abheben! Da kannst du lieber gegenüber im Supermarkt beim Einkaufen kostenlos Geld an der Kasse mitnehmen.',
                marks: [
                  ['verlangt fast sechs Euro Gebühr', 'trap'],
                  ['gegenüber im Supermarkt beim Einkaufen kostenlos Geld an der Kasse mitnehmen', 'trap'],
                ],
              },
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Stimmt, sechs Euro Gebühr wären absurd für ein Brot und zwei Kaffee. Aber in sieben Minuten fährt schon unsere Straßenbahn!',
                marks: [
                  ['in sieben Minuten fährt schon unsere Straßenbahn', 'clue'],
                ],
              },
              {
                speaker: 'Daria',
                gender: 'female',
                de: 'Mach dir keinen Kopf. Ich strecke dir die acht Euro fünfzig einfach kurz in bar vor, und du überweist sie mir heute Abend per App. Dann schaffen wir die Bahn ganz entspannt.',
                marks: [
                  ['Ich strecke dir die acht Euro fünfzig einfach kurz in bar vor, und du überweist sie mir heute Abend per App.', 'answer'],
                ],
              },
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Super, du rettest mich! Ich schicke dir das Geld gleich in der Bahn zurück.',
                marks: [
                  ['du rettest mich', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Lukas bezahlt seinen Einkauf in der Bäckerei mit seiner Bankkarte.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Zahlungsmittel-Falle',
                  en: 'Cash-Only Counter Trap',
                  ne: 'नगद मात्र चल्ने पसलको जाल',
                },
                evidence: 'Hier an der Theke steht ja wieder groß „Nur Barzahlung“ – und ich habe nur noch einen Euro achtzig in Münzen dabei.',
                explain: {
                  en: 'The bakery accepts cash only ("Nur Barzahlung"), so Lukas cannot pay with his bank card at the counter.',
                  ne: 'बेकरीमा नगद मात्र चल्छ ("Nur Barzahlung"), त्यसैले लुकासले काउन्टरमा कार्डबाट तिर्न मिल्दैन।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Wie lösen Lukas und Daria das Problem am schnellsten?',
                options: [
                  { key: 'a', label: 'a', text: 'Daria legt das Bargeld aus und Lukas überweist es ihr später.' },
                  { key: 'b', label: 'b', text: 'Lukas hebt am Automaten im Kiosk nebenan Bargeld ab.' },
                  { key: 'c', label: 'c', text: 'Beide kaufen zuerst im Supermarkt gegenüber ein.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Endgültige-Lösung-Falle',
                  en: 'Final-Decision Trap',
                  ne: 'अन्तिम निर्णय पहिचान जाल',
                },
                evidence: 'Ich strecke dir die acht Euro fünfzig einfach kurz in bar vor, und du überweist sie mir heute Abend per App.',
                explain: {
                  en: 'The kiosk ATM is too expensive and the supermarket takes too long before their tram. Daria covers the 8.50 € in cash ("vorstrecken" = auslegen) and Lukas pays her back via banking app.',
                  ne: 'किओस्कको एटिएम महँगो छ र सुपरमार्केट जाँदा ट्राम छुट्छ। त्यसैले दारियाले नगद तिरिदिन्छिन् र लुकासले पछि एपबाट फिर्ता पठाउँछन्।',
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
          'Sie hören nun eine Begrüßung und Einführung in einem städtischen Beratungszentrum für junge Erwachsene in Bochum. Dieser Text wird nur EINMAL abgespielt. Lesen Sie zuerst die Aufgaben 11 bis 15 und kreuzen Sie danach jeweils die richtige Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Für wen ist der heutige Informationsnachmittag besonders gedacht?',
          options: [
            { key: 'a', text: 'Für Rentnerinnen und Rentner.' },
            { key: 'b', text: 'Für junge Erwachsene beim Start ins eigene Budget.' },
            { key: 'c', text: 'Für selbstständige Firmengründer.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Führung / Durchsage',
            turns: [
              {
                speaker: 'Frau Seidel',
                gender: 'female',
                de: 'Guten Tag und herzlich willkommen im Finanz-Startpunkt der Verbraucherzentrale Bochum! Mein Name ist Brigitte Seidel. Unser heutiger Informationsnachmittag richtet sich besonders an Auszubildende, Studierende und junge Berufstätige, die zum ersten Mal ein eigenes Budget verwalten.',
                marks: [
                  ['Finanz-Startpunkt der Verbraucherzentrale Bochum', 'clue'],
                  ['zum ersten Mal ein eigenes Budget verwalten', 'clue'],
                ],
              },
              {
                speaker: 'Frau Seidel',
                gender: 'female',
                de: 'Gleich hier im Erdgeschoss befindet sich unser offener Beratungsbereich. Für alle Besucherinnen und Besucher unter siebenundzwanzig Jahren ist das Prüfen von Kontoauszügen auf versteckte Bankgebühren sowie der Vergleich von Mobilfunkverträgen komplett kostenfrei. Erst wenn unsere Rechtsanwältin ein formelles Schreiben an eine Firma aufsetzen muss, fällt eine kleine Pauschale von fünfzehn Euro an.',
                marks: [
                  ['unter siebenundzwanzig Jahren', 'clue'],
                  ['das Prüfen von Kontoauszügen auf versteckte Bankgebühren sowie der Vergleich von Mobilfunkverträgen komplett kostenfrei', 'answer'],
                  ['formelles Schreiben an eine Firma aufsetzen muss, fällt eine kleine Pauschale von fünfzehn Euro an', 'trap'],
                ],
              },
              {
                speaker: 'Frau Seidel',
                gender: 'female',
                de: 'Auf der ersten Etage dreht sich alles um das Thema Versicherungen. Viele junge Menschen schließen zuerst teure Versicherungen für das Smartphone oder das Reisegepäck ab, die man eigentlich kaum braucht. Viel dringender als alles andere ist neben der gesetzlichen Krankenversicherung eine private Haftpflichtversicherung: Sie kostet oft nur vierzig bis fünfzig Euro im Jahr, schützt Sie aber, falls Sie versehentlich einen großen Schaden in der Mietwohnung oder beim Radfahren verursachen.',
                marks: [
                  ['teure Versicherungen für das Smartphone oder das Reisegepäck', 'trap'],
                  ['Viel dringender als alles andere ist neben der gesetzlichen Krankenversicherung eine private Haftpflichtversicherung', 'answer'],
                ],
              },
              {
                speaker: 'Frau Seidel',
                gender: 'female',
                de: 'Besonders beliebt sind unsere kostenlosen Abendkurse im zweiten Stock. Montags zeigen wir die Grundlagen der ersten Steuererklärung, und donnerstags schauen wir uns Mietverträge an. Immer am Mittwochabend um achtzehn Uhr findet unsere Haushaltsbuch-Werkstatt statt: Dort erstellen die Teilnehmenden ganz ohne teure Finanz-Apps einen einfachen Monatsplan auf Papier oder in einer freien Tabelle, damit am Monatsende noch Geld übrig bleibt.',
                marks: [
                  ['Montags zeigen wir die Grundlagen der ersten Steuererklärung', 'trap'],
                  ['Immer am Mittwochabend um achtzehn Uhr findet unsere Haushaltsbuch-Werkstatt statt', 'clue'],
                  ['erstellen die Teilnehmenden ganz ohne teure Finanz-Apps einen einfachen Monatsplan', 'answer'],
                ],
              },
              {
                speaker: 'Frau Seidel',
                gender: 'female',
                de: 'An unserer großen Infowand im Flur warnen wir außerdem vor beliebten Zahlungsfallen beim Online-Einkauf. Gerade das spätere Bezahlen per Ratenzahlung klingt verlockend, weil man sofort bestellen kann. Die größte Gefahr dabei ist nicht etwa eine längere Lieferzeit, sondern dass man bei mehreren kleinen Raten sehr schnell den Überblick über seine offenen Rechnungen verliert und am Ende hohe Mahngebühren zahlt.',
                marks: [
                  ['nicht etwa eine längere Lieferzeit', 'trap'],
                  ['dass man bei mehreren kleinen Raten sehr schnell den Überblick über seine offenen Rechnungen verliert', 'answer'],
                ],
              },
              {
                speaker: 'Frau Seidel',
                gender: 'female',
                de: 'Ein kurzer organisatorischer Hinweis noch zu unserem beliebten Repair-Café: Da im Keller heute die Wasserleitungen repariert werden, findet das gemeinsame Reparieren von Toastern, Lampen und Laptops heute ausnahmsweise oben im Raum dreihundertzwei statt. Die Arbeitszeit unserer ehrenamtlichen Helferinnen und Helfer ist natürlich vollkommen kostenlos – Sie zahlen nur dann etwas, wenn ein spezielles Ersatzteil wie ein neues Kabel oder ein Akku extra bestellt werden muss.',
                marks: [
                  ['im Raum dreihundertzwei', 'trap'],
                  ['Arbeitszeit unserer ehrenamtlichen Helferinnen und Helfer ist natürlich vollkommen kostenlos', 'trap'],
                  ['Sie zahlen nur dann etwas, wenn ein spezielles Ersatzteil wie ein neues Kabel oder ein Akku extra bestellt werden muss.', 'answer'],
                ],
              },
              {
                speaker: 'Frau Seidel',
                gender: 'female',
                de: 'Am Ende der Führung erhalten Sie am Ausgang noch unsere kostenlose Checkliste „Erste eigene Wohnung ohne Kostenfallen“. Wenn Sie keine weiteren Fragen haben, gehen wir jetzt gemeinsam zur ersten Station!',
                marks: [
                  ['Checkliste', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was kostet für junge Besucherinnen und Besucher unter 27 Jahren nichts?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein formelles Schreiben durch eine Rechtsanwältin.' },
                  { key: 'b', label: 'b', text: 'Das Prüfen von Bankgebühren und Mobilfunkverträgen.' },
                  { key: 'c', label: 'c', text: 'Der Abschluss einer privaten Krankenversicherung.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Kostenlos-vs.-Gebühr-Falle',
                  en: 'Free vs. Paid Service Trap',
                  ne: 'निःशुल्क र सशुल्क सेवा छुट्याउने जाल',
                },
                evidence: 'das Prüfen von Kontoauszügen auf versteckte Bankgebühren sowie der Vergleich von Mobilfunkverträgen komplett kostenfrei',
                explain: {
                  en: 'Checking bank statements for hidden fees and comparing mobile phone contracts are completely free under age 27. A formal lawyer letter costs 15 €.',
                  ne: '२७ वर्षमुनिकालाई बैंक शुल्क र मोबाइल सम्झौता जाँच पूरै निःशुल्क छ। वकिलको औपचारिक पत्रका लागि मात्र १५ युरो लाग्छ।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Welche freiwillige Versicherung hält Frau Seidel neben der Krankenversicherung für am wichtigsten?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine spezielle Versicherung für das Smartphone.' },
                  { key: 'b', label: 'b', text: 'Eine Reisegepäckversicherung für den Urlaub.' },
                  { key: 'c', label: 'c', text: 'Eine private Haftpflichtversicherung.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Unwichtig-vs.-Dringend-Falle',
                  en: 'Unnecessary vs. Urgent Trap',
                  ne: 'अनावश्यक र अत्यावश्यक बिमाको जाल',
                },
                evidence: 'Viel dringender als alles andere ist neben der gesetzlichen Krankenversicherung eine private Haftpflichtversicherung',
                explain: {
                  en: 'Frau Seidel says smartphone and travel-luggage policies are rarely needed, whereas private liability insurance ("private Haftpflichtversicherung") is far more urgent.',
                  ne: 'मोबाइल र ब्यागको बिमा खासै चाहिँदैन, तर स्वास्थ्य बिमापछिको सबैभन्दा महत्त्वपूर्ण बिमा निजी दायित्व बिमा ("private Haftpflichtversicherung") हो भन्छिन्।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was machen die Teilnehmenden in der Haushaltsbuch-Werkstatt am Mittwochabend?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie erstellen einen einfachen Monatsplan für ihre Ausgaben.' },
                  { key: 'b', label: 'b', text: 'Sie füllen gemeinsam ihre erste Steuererklärung aus.' },
                  { key: 'c', label: 'c', text: 'Sie testen kostenpflichtige Finanz-Apps auf dem Handy.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Wochentag-Misch-Falle',
                  en: 'Weekday-Swap Trap',
                  ne: 'बार साट्ने जाल',
                },
                evidence: 'erstellen die Teilnehmenden ganz ohne teure Finanz-Apps einen einfachen Monatsplan',
                explain: {
                  en: 'Wednesday’s workshop builds a simple monthly budget without paid apps. Tax returns are on Monday, and rental contracts are on Thursday.',
                  ne: 'बुधबारको कार्यशालामा महँगो एपबिनै सरल मासिक खर्च योजना बनाइन्छ। कर विवरण सोमबार र घरभाडा सम्झौता बिहीबार हुन्छ।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Worin sieht Frau Seidel die größte Gefahr bei Ratenzahlungen im Internet?',
                options: [
                  { key: 'a', label: 'a', text: 'Die bestellte Ware wird deutlich später geliefert.' },
                  { key: 'b', label: 'b', text: 'Man verliert das Recht auf kostenlose Rücksendung.' },
                  { key: 'c', label: 'c', text: 'Man verliert leicht den Überblick über offene Rechnungen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nicht-Sondern-Falle',
                  en: 'Not-A-But-B Trap',
                  ne: 'यो होइन बरु त्यो जाल',
                },
                evidence: 'dass man bei mehreren kleinen Raten sehr schnell den Überblick über seine offenen Rechnungen verliert',
                explain: {
                  en: 'She explicitly rules out slower delivery ("nicht etwa eine längere Lieferzeit") and points to losing track of multiple small unpaid bills.',
                  ne: 'सामान ढिलो आउने कुरा होइन, धेरै साना किस्ताले बाँकी बिलहरूको हिसाब बिर्सिने खतरा सबैभन्दा ठूलो हो भन्छिन्।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wann müssen Besucherinnen und Besucher im Repair-Café etwas bezahlen?',
                options: [
                  { key: 'a', label: 'a', text: 'Für jede Arbeitsstunde der freiwilligen Helfer.' },
                  { key: 'b', label: 'b', text: 'Wenn ein neues Ersatzteil bestellt werden muss.' },
                  { key: 'c', label: 'c', text: 'Für die Nutzung des Raums im dritten Stock.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausnahme-Bedingungs-Falle',
                  en: 'Exception-Condition Trap',
                  ne: 'अपवाद शर्त पहिचान जाल',
                },
                evidence: 'Sie zahlen nur dann etwas, wenn ein spezielles Ersatzteil wie ein neues Kabel oder ein Akku extra bestellt werden muss.',
                explain: {
                  en: 'Volunteer labor and the room are completely free; visitors only pay when a replacement part ("Ersatzteil") such as a cable or battery has to be ordered.',
                  ne: 'स्वयंसेवकको काम र कोठा निःशुल्क हो; नयाँ तार वा ब्याट्रीजस्तो पार्टपुर्जा मगाउनुपरे मात्र पैसा लाग्छ।',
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
          'Sie hören ein Gespräch zwischen zwei ehemaligen Studienfreunden, die sich in einem Regionalzug von Ulm nach Stuttgart unterhalten. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 22 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Philipp und Merve treffen sich während einer Zugfahrt nach Stuttgart.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Merve',
                gender: 'female',
                de: 'Hallo Philipp! Ist der Platz neben dir noch frei? Was für ein Zufall, dich im Regionalzug nach Stuttgart zu treffen! Und schicker neuer Wollmantel – hast du etwa eine Gehaltserhöhung bekommen?',
                marks: [
                  ['im Regionalzug nach Stuttgart', 'clue'],
                  ['Gehaltserhöhung', 'trap'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Hi Merve, setz dich gern! Schön wär’s mit der Gehaltserhöhung. Nein, ich habe den Mantel letzte Woche auf einem Secondhand-Kiloverkauf in Ulm für achtundzwanzig Euro ergattert. Im normalen Kaufhaus hätte so ein Stück locker zweihundert Euro gekostet.',
                marks: [
                  ['auf einem Secondhand-Kiloverkauf in Ulm für achtundzwanzig Euro ergattert', 'answer'],
                  ['Im normalen Kaufhaus', 'trap'],
                ],
              },
              {
                speaker: 'Merve',
                gender: 'female',
                de: 'Achtundzwanzig Euro? Der sieht aus wie brandneu! Ich achte seit einem halben Jahr, seit ich meine eigene kleine Wohnung habe, auch viel strenger auf meine Ausgaben. Am Anfang war mein Konto immer schon am zwanzigsten des Monats leer – wegen lauter kleiner Kartenzahlungen beim Bäcker oder im Café.',
                marks: [
                  ['lauter kleiner Kartenzahlungen', 'clue'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Das Problem kenne ich nur zu gut! Beim schnellen Auflegen der Karte spürt man gar nicht mehr, wie viel Geld weggeht. Was hast du dagegen gemacht?',
                marks: [
                  ['Was hast du dagegen gemacht?', 'clue'],
                ],
              },
              {
                speaker: 'Merve',
                gender: 'female',
                de: 'Einen total simplen Trick: Jeden Montagmorgen hebe ich ein festes Bargeld-Budget für Lebensmittel und Freizeit ab. Wenn das Portemonnaie am Freitag fast leer ist, koche ich eben Nudeln statt auswärts zu essen. Seitdem spare ich jeden Monat rund neunzig Euro!',
                marks: [
                  ['Jeden Montagmorgen hebe ich ein festes Bargeld-Budget für Lebensmittel und Freizeit ab.', 'clue'],
                  ['Seitdem spare ich jeden Monat rund neunzig Euro!', 'answer'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Neunzig Euro im Monat sind richtig viel! Wie machst du das eigentlich mit der Mobilität? Hast du noch das alte Auto deines Bruders?',
                marks: [
                  ['das alte Auto deines Bruders', 'trap'],
                ],
              },
              {
                speaker: 'Merve',
                gender: 'female',
                de: 'Das habe ich mir früher nur ab und zu ausgeliehen, aber er braucht es jetzt selbst für die Arbeit. Seit Januar bin ich Mitglied bei einem Carsharing-Anbieter gleich um die Ecke. Weil ich höchstens zweimal im Monat fahre, ist Carsharing viel billiger als ein eigenes Auto mit Versicherung und Parkplatz.',
                marks: [
                  ['Seit Januar bin ich Mitglied bei einem Carsharing-Anbieter gleich um die Ecke. Weil ich höchstens zweimal im Monat fahre', 'answer'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Klingt extrem vernünftig. Ich habe letzten Monat auch endlich aufgeräumt und meine teure Filialbank gekündigt, nachdem sie die Kontogebühr auf fast neun Euro erhöht hat. Bei meiner neuen Direktbank zahle ich null Euro – und das Beste war der kostenlose Kontowechselservice: Die Bank hat meinen Vermieter und meinen Arbeitgeber automatisch über die neue IBAN informiert.',
                marks: [
                  ['Die Bank hat meinen Vermieter und meinen Arbeitgeber automatisch über die neue IBAN informiert.', 'answer'],
                ],
              },
              {
                speaker: 'Merve',
                gender: 'female',
                de: 'Oh, gut zu wissen, davor hatte ich bisher immer Respekt! Sag mal, hast du eigentlich dein gestohlenes Fahrrad aus dem Frühjahr ersetzt bekommen? Das war doch ziemlich teuer.',
                marks: [
                  ['dein gestohlenes Fahrrad', 'clue'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Ach, hör auf – leider überhaupt nicht! Ich hatte damals noch gar keine Hausratversicherung abgeschlossen, deshalb bin ich komplett auf dem Schaden sitzen geblieben. Zwei Monate lang hat mir mein Mitbewohner sein Ersatzrad geliehen, bis ich ein solides gebrauchtes Rad über Kleinanzeigen gefunden habe.',
                marks: [
                  ['Ich hatte damals noch gar keine Hausratversicherung abgeschlossen, deshalb bin ich komplett auf dem Schaden sitzen geblieben.', 'answer'],
                ],
              },
              {
                speaker: 'Merve',
                gender: 'female',
                de: 'Wie ärgerlich! Aber gut, dass du jetzt wieder mobil bist. Und was führt dich heute eigentlich nach Stuttgart? Ich muss leider erst noch um halb fünf zum Zahnarzt.',
                marks: [
                  ['Ich muss leider erst noch um halb fünf zum Zahnarzt.', 'answer'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Ich besuche um achtzehn Uhr einen kostenlosen Vortrag in der Stadtbibliothek zum Thema „Steuern und Sparen für junge Berufstätige“. Falls du nach deinem Zahnarzttermin noch Lust hast: Komm doch einfach mit! Ich habe gestern online vorsichtshalber schon einen zweiten Platz auf meinen Namen mitreserviert.',
                marks: [
                  ['Ich habe gestern online vorsichtshalber schon einen zweiten Platz auf meinen Namen mitreserviert.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Philipp hat seinen neuen Wintermantel regulär in einem Kaufhaus gekauft.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Vergleichs-Falle',
                  en: 'Price-Comparison Trap',
                  ne: 'दाम तुलनाको जाल',
                },
                evidence: 'ich habe den Mantel letzte Woche auf einem Secondhand-Kiloverkauf in Ulm für achtundzwanzig Euro ergattert',
                explain: {
                  en: 'He bought the coat for 28 € at a second-hand kilo sale in Ulm; he only mentions the department store ("Kaufhaus") to say how much a new one would have cost.',
                  ne: 'उनले उल्मको सेकेन्डह्यान्ड किलो सेलमा २८ युरोमा किनेका हुन्; सामान्य पसलको नाम त नयाँको दाम तुलना गर्न मात्र लिएका हुन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Seit Merve jede Woche ein festes Bargeld-Budget abhebt, gibt sie im Monat weniger Geld aus.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Ursache-Wirkung-Match',
                  en: 'Cause-Effect Match',
                  ne: 'कारण र परिणाम मिलान',
                },
                evidence: 'Jeden Montagmorgen hebe ich ein festes Bargeld-Budget für Lebensmittel und Freizeit ab. Wenn das Portemonnaie am Freitag fast leer ist, koche ich eben Nudeln statt auswärts zu essen. Seitdem spare ich jeden Monat rund neunzig Euro!',
                explain: {
                  en: 'Withdrawing a fixed weekly cash budget every Monday morning helps her save around 90 € every month ("gibt weniger aus").',
                  ne: 'हरेक सोमबार निश्चित नगद बजेट झिक्ने बानीले उनी महिनामा करिब ९० युरो बचत गर्छिन्।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Merve nutzt seit Januar ein Carsharing-Angebot, weil sie selten ein Auto braucht.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Häufigkeits-Paraphrase',
                  en: 'Frequency Paraphrase (höchstens 2× = selten)',
                  ne: 'कम प्रयोगको समानार्थी मिलान',
                },
                evidence: 'Seit Januar bin ich Mitglied bei einem Carsharing-Anbieter gleich um die Ecke. Weil ich höchstens zweimal im Monat fahre, ist Carsharing viel billiger als ein eigenes Auto',
                explain: {
                  en: 'She joined a neighborhood car-sharing club in January because driving at most twice a month ("höchstens zweimal im Monat" = selten) makes it far cheaper than owning a car.',
                  ne: 'महिनामा बढीमा दुईपटक मात्र गाडी चाहिने भएकाले उनी जनवरीदेखि कारसेयरिङ सदस्य बनेकी छन्।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Beim Wechsel zu seiner Online-Bank musste Philipp seinen Vermieter selbst informieren.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Selbst-vs.-Automatisch-Falle',
                  en: 'DIY vs. Automatic-Service Trap',
                  ne: 'आफैँ गर्ने र स्वतः हुने जाल',
                },
                evidence: 'Die Bank hat meinen Vermieter und meinen Arbeitgeber automatisch über die neue IBAN informiert.',
                explain: {
                  en: 'Philipp did NOT have to notify anyone himself — the free account-switch service notified both his landlord and employer automatically.',
                  ne: 'फिलिप आफैँले खबर गर्नु परेन — बैंकको निःशुल्क सेवाले नै घरधनी र रोजगारदातालाई स्वतः नयाँ IBAN पठाइदियो।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Nach dem Fahrraddiebstahl bekam Philipp das Geld von seiner Versicherung zurück.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Fehlender-Schutz-Falle',
                  en: 'Uninsured-Loss Trap',
                  ne: 'बिमा नभएको अवस्थाको जाल',
                },
                evidence: 'Ich hatte damals noch gar keine Hausratversicherung abgeschlossen, deshalb bin ich komplett auf dem Schaden sitzen geblieben.',
                explain: {
                  en: 'He had no household contents insurance ("Hausratversicherung") at that time and had to bear the full loss himself ("auf dem Schaden sitzen geblieben").',
                  ne: 'त्यतिबेला उनको घरसामान बिमा नै थिएन, त्यसैले पूरै नोक्सान आफैँ बेहोर्नुपर्‍यो।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Merve hat heute Nachmittag einen Zahnarzttermin in Stuttgart.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Direktangabe',
                  en: 'Direct Schedule Fact',
                  ne: 'सीधा समय विवरण',
                },
                evidence: 'Ich muss leider erst noch um halb fünf zum Zahnarzt.',
                explain: {
                  en: 'On the train to Stuttgart, Merve explicitly mentions her dentist appointment at 16:30 ("halb fünf").',
                  ne: 'स्टुटगार्ट जाँदै गर्दा मेर्भेले दिउँसो ४:३० ("halb fünf") मा दाँतको डाक्टरकहाँ जानुपर्ने कुरा सिधै बताउँछिन्।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Wenn Merve mit zum Vortrag kommen will, muss sie sich vorher selbst online anmelden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Bereits-Erledigt-Falle',
                  en: 'Already-Booked Trap',
                  ne: 'पहिले नै बुक भइसकेको जाल',
                },
                evidence: 'Ich habe gestern online vorsichtshalber schon einen zweiten Platz auf meinen Namen mitreserviert.',
                explain: {
                  en: 'Merve does not need to register herself — Philipp already booked a second seat online under his name just in case.',
                  ne: 'मेर्भेले आफैँ नाम दर्ता गर्नुपर्दैन — फिलिपले हिजै अनलाइनमा अर्को सिट पनि पहिल्यै बुक गरिसकेका छन्।',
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
          'Sie hören nun eine Radiodiskussion in der Sendung „Klartext Finanzen“ zum Thema „Zukunft ohne Münzen und Scheine – sollte Bargeld abgeschafft werden?“. Sie hören die Sendung zweimal. Entscheiden Sie für jede Aussage (23 bis 30), wer sie äußert: die Moderatorin (a), Herr Paulsen (b) oder Frau Dr. Schubert (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'In Deutschland zahlen heute viel mehr Menschen mit Karte oder Handy als noch vor zehn Jahren.',
          options: [
            { key: 'a', text: 'Moderatorin Julia Brenner' },
            { key: 'b', text: 'Henrik Paulsen' },
            { key: 'c', text: 'Dr. Anke Schubert' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderatorin (Julia Brenner)',
                gender: 'female',
                de: 'Willkommen bei „Klartext Finanzen“! In Deutschland zahlen heute deutlich mehr Menschen mit Karte oder Smartphone als noch vor zehn Jahren. Manche fragen sich deshalb: Brauchen wir überhaupt noch Münzen und Scheine? Darüber diskutiere ich heute mit Henrik Paulsen, dem Inhaber einer Bäckereikette mit sechs Filialen, und mit Dr. Anke Schubert vom Verbraucherschutzbund. Schön, dass Sie da sind!',
                marks: [
                  ['zahlen heute deutlich mehr Menschen mit Karte oder Smartphone als noch vor zehn Jahren', 'clue'],
                ],
              },
              {
                speaker: 'Henrik Paulsen',
                gender: 'male',
                de: 'Guten Tag! Viele Kunden denken ja, Bargeld sei für Geschäfte völlig umsonst. In Wahrheit kostet uns der Umgang mit Scheinen und Münzen enorm viel Geld und Arbeitszeit: Jeden Abend zählen unsere Mitarbeitenden fast vierzig Minuten lang die Kassen, und dazu kommen die hohen Gebühren für sichere Geldtransporte zur Bank.',
                marks: [
                  ['kostet uns der Umgang mit Scheinen und Münzen enorm viel Geld und Arbeitszeit', 'answer'],
                  ['zählen unsere Mitarbeitenden fast vierzig Minuten lang die Kassen, und dazu kommen die hohen Gebühren für sichere Geldtransporte', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Anke Schubert',
                gender: 'female',
                de: 'Aus Sicht eines Betriebs verstehe ich das, Herr Paulsen. Aber für Verbraucherinnen und Verbraucher hat Bargeld eine Eigenschaft, die keine Karte bieten kann: Wer bar bezahlt, bleibt vollständig anonym und hinterlässt keine digitalen Datenspuren darüber, wann er welche Medikamente oder Zeitungen kauft.',
                marks: [
                  ['Wer bar bezahlt, bleibt vollständig anonym und hinterlässt keine digitalen Datenspuren', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Julia Brenner)',
                gender: 'female',
                de: 'Das deckt sich erstaunlich genau mit unserer Hörerumfrage vor der Sendung. Über sechzig Prozent unserer Zuhörerinnen und Zuhörer haben angegeben, dass sie im Supermarkt zwar meistens zur Karte greifen, aber für Notfälle unbedingt Scheine im Geldbeutel behalten möchten.',
                marks: [
                  ['Über sechzig Prozent unserer Zuhörerinnen und Zuhörer haben angegeben', 'clue'],
                  ['im Supermarkt zwar meistens zur Karte greifen, aber für Notfälle unbedingt Scheine im Geldbeutel behalten möchten', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Anke Schubert',
                gender: 'female',
                de: 'Ganz genau! Und diese Sorge ist alles andere als übertrieben. Erinnern Sie sich an die bundesweite Software-Störung vor zwei Jahren, als tagelang kaum ein Kartengerät funktionierte? Bei Stromausfällen oder technischen Störungen im Netz bleibt Bargeld schlicht die zuverlässigste Zahlungsmöglichkeit.',
                marks: [
                  ['Bei Stromausfällen oder technischen Störungen im Netz bleibt Bargeld schlicht die zuverlässigste Zahlungsmöglichkeit.', 'answer'],
                ],
              },
              {
                speaker: 'Henrik Paulsen',
                gender: 'male',
                de: 'Deshalb fordere ich auch kein gesetzliches Verbot von Bargeld. Was mich allerdings wirklich ärgert, sind Schilder in Cafés oder Kiosken wie „Kartenzahlung erst ab fünfzehn Euro“. Solche Mindestbeträge sind heute kaum noch zu begründen, weil die Gebühren für Händler inzwischen winzig geworden sind – oft deutlich unter einem Prozent.',
                marks: [
                  ['Solche Mindestbeträge sind heute kaum noch zu begründen, weil die Gebühren für Händler inzwischen winzig geworden sind', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Julia Brenner)',
                gender: 'female',
                de: 'Ein Thema, das uns Eltern oft schreiben, ist das Taschengeld. Frau Dr. Schubert, wie lernen Kinder eigentlich den Umgang mit Geld, wenn im Alltag nur noch das Handy ans Lesegerät gehalten wird?',
                marks: [
                  ['wie lernen Kinder eigentlich den Umgang mit Geld', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Anke Schubert',
                gender: 'female',
                de: 'Das ist ein ganz wichtiger Punkt! Kinder im Grundschulalter begreifen den Wert von Geld am besten, wenn sie echte Münzen und Scheine in der Hand halten und physisch sehen, wie das Taschengeld beim Kaufen weniger wird. Erst ab der weiterführenden Schule ist ein kostenloses Jugendkonto eine sinnvolle Ergänzung.',
                marks: [
                  ['Kinder im Grundschulalter begreifen den Wert von Geld am besten, wenn sie echte Münzen und Scheine in der Hand halten', 'answer'],
                ],
              },
              {
                speaker: 'Henrik Paulsen',
                gender: 'male',
                de: 'Bei Jugendlichen und Erwachsenen sehe ich beim digitalen Zahlen aber auch einen handfesten Sparvorteil: Jede Ausgabe landet automatisch und nach Kategorien sortiert in der Banking-App. Wer sein Monatsbudget im Blick behalten will, muss endlich keine Papierbelege mehr sammeln.',
                marks: [
                  ['Jede Ausgabe landet automatisch und nach Kategorien sortiert in der Banking-App. Wer sein Monatsbudget im Blick behalten will, muss endlich keine Papierbelege mehr sammeln.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Julia Brenner)',
                gender: 'female',
                de: 'Interessant ist auch der Blick ins Ausland: Selbst in Schweden, das jahrelang als Vorbild für eine fast bargeldlose Gesellschaft galt, empfehlen Behörden und Zentralbank den Bürgerinnen und Bürgern inzwischen wieder ausdrücklich, eine kleine Bargeldreserve für Krisen zu Hause aufzubewahren.',
                marks: [
                  ['Selbst in Schweden', 'clue'],
                  ['empfehlen Behörden und Zentralbank den Bürgerinnen und Bürgern inzwischen wieder ausdrücklich, eine kleine Bargeldreserve für Krisen zu Hause aufzubewahren', 'answer'],
                ],
              },
              {
                speaker: 'Henrik Paulsen',
                gender: 'male',
                de: 'Das zeigt doch, dass eine kluge Mischung der beste Weg ist. Mein Wunsch wäre einfach, dass jedes Geschäft neben Bargeld mindestens eine gängige digitale Zahlungsmethode anbieten muss.',
                marks: [
                  ['eine kluge Mischung', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Anke Schubert',
                gender: 'female',
                de: 'Da sind wir uns erstaunlich einig! Entscheidend bleibt echte Wahlfreiheit: Niemand darf gezwungen werden, ausschließlich bar oder ausschließlich digital zu zahlen.',
                marks: [
                  ['echte Wahlfreiheit', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Julia Brenner)',
                gender: 'female',
                de: 'Echte Wahlfreiheit ist ein wunderbares Schlusswort. Herzlichen Dank an Frau Dr. Schubert und Herrn Paulsen für diese sachliche Runde – und Ihnen allen eine gute Woche!',
                marks: [
                  ['wunderbares Schlusswort', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Bargeld verursacht für Geschäfte durch das Zählen und Transporte spürbare Kosten und Arbeitszeit.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Julia Brenner' },
                  { key: 'b', label: 'b', text: 'Henrik Paulsen' },
                  { key: 'c', label: 'c', text: 'Dr. Anke Schubert' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Sprecher-Zuordnung',
                  en: 'Speaker Attribution',
                  ne: 'बोल्ने व्यक्ति पहिचान',
                },
                evidence: 'kostet uns der Umgang mit Scheinen und Münzen enorm viel Geld und Arbeitszeit: Jeden Abend zählen unsere Mitarbeitenden fast vierzig Minuten lang die Kassen, und dazu kommen die hohen Gebühren für sichere Geldtransporte zur Bank.',
                explain: {
                  en: 'Bakery owner Henrik Paulsen explains right away that cash is not free for shops due to evening counting and bank transport fees.',
                  ne: 'बेकरी मालिक हेनरिक पाउल्सेनले साँझ पैसा गन्ने समय र बैंक पुर्‍याउने खर्चले पसललाई नगद महँगो पर्छ भनेर सुरुमै बताउँछन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Nur beim Bezahlen mit Bargeld hinterlässt man beim Einkaufen keine digitalen Datenspuren.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Julia Brenner' },
                  { key: 'b', label: 'b', text: 'Henrik Paulsen' },
                  { key: 'c', label: 'c', text: 'Dr. Anke Schubert' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenargument-Zuordnung',
                  en: 'Counter-Argument Attribution',
                  ne: 'प्रतिवाद पहिचान',
                },
                evidence: 'Wer bar bezahlt, bleibt vollständig anonym und hinterlässt keine digitalen Datenspuren',
                explain: {
                  en: 'Consumer advocate Dr. Anke Schubert makes the privacy argument: cash is the only payment option that leaves no digital data trail.',
                  ne: 'उपभोक्ता अधिकारकर्मी डा. आङ्के सुबर्टले नगदमा तिर्दा मात्र गोपनीयता रहन्छ र डिजिटल डेटा छाप बस्दैन भन्छिन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Die Mehrheit der Befragten nutzt im Alltag die Karte, will für Notfälle aber Bargeld behalten.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Julia Brenner' },
                  { key: 'b', label: 'b', text: 'Henrik Paulsen' },
                  { key: 'c', label: 'c', text: 'Dr. Anke Schubert' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Umfrage-Falle',
                  en: 'Host-Survey Trap',
                  ne: 'सञ्चालकको सर्वेक्षण भनाइ पहिचान',
                },
                evidence: 'Über sechzig Prozent unserer Zuhörerinnen und Zuhörer haben angegeben, dass sie im Supermarkt zwar meistens zur Karte greifen, aber für Notfälle unbedingt Scheine im Geldbeutel behalten möchten.',
                explain: {
                  en: 'Moderatorin Julia Brenner shares the pre-show listener poll showing over 60% pay by card at the supermarket yet still keep cash for emergencies.',
                  ne: 'सञ्चालक जुलिया ब्रेनरले नै ६०% भन्दा बढी श्रोताले दैनिक कार्ड चलाए पनि आपतकालका लागि नगद राख्न चाहन्छन् भन्ने सर्वेक्षण सुनाएकी छन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Bei Stromausfällen oder Netzstörungen bleibt Bargeld das verlässlichste Zahlungsmittel.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Julia Brenner' },
                  { key: 'b', label: 'b', text: 'Henrik Paulsen' },
                  { key: 'c', label: 'c', text: 'Dr. Anke Schubert' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Begriffs-Paraphrase',
                  en: 'Synonym Match (zuverlässigste = verlässlichste)',
                  ne: 'समानार्थी पहिचान',
                },
                evidence: 'Bei Stromausfällen oder technischen Störungen im Netz bleibt Bargeld schlicht die zuverlässigste Zahlungsmöglichkeit.',
                explain: {
                  en: 'Dr. Anke Schubert recalls the nationwide card-terminal outage two years ago and calls cash the most reliable fallback when power or networks fail.',
                  ne: 'डा. आङ्के सुबर्टले बत्ती जाँदा वा प्राविधिक गडबडी हुँदा नगद नै सबैभन्दा भरपर्दो माध्यम हो भन्छिन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Mindestbeträge für Kartenzahlungen sind heute kaum noch zu rechtfertigen, da die Gebühren sehr niedrig sind.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Julia Brenner' },
                  { key: 'b', label: 'b', text: 'Henrik Paulsen' },
                  { key: 'c', label: 'c', text: 'Dr. Anke Schubert' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Händler-Perspektive',
                  en: 'Merchant Viewpoint Match',
                  ne: 'व्यापारीको तर्क पहिचान',
                },
                evidence: 'Solche Mindestbeträge sind heute kaum noch zu begründen, weil die Gebühren für Händler inzwischen winzig geworden sind',
                explain: {
                  en: 'Henrik Paulsen criticizes "card only from 15 €" signs because merchant card fees have shrunk to less than one percent ("winzig").',
                  ne: 'हेनरिक पाउल्सेनले पसलको शुल्क निकै कम भइसकेकाले १५ युरोको न्यूनतम सीमा राख्नु उचित छैन भन्छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Grundschulkinder verstehen den Wert von Geld am leichtesten mit echten Münzen und Scheinen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Julia Brenner' },
                  { key: 'b', label: 'b', text: 'Henrik Paulsen' },
                  { key: 'c', label: 'c', text: 'Dr. Anke Schubert' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Frage-vs.-Antwort-Falle',
                  en: 'Question vs. Answer Trap',
                  ne: 'प्रश्न र उत्तर छुट्याउने जाल',
                },
                evidence: 'Kinder im Grundschulalter begreifen den Wert von Geld am besten, wenn sie echte Münzen und Scheine in der Hand halten',
                explain: {
                  en: 'Julia Brenner only asks the pocket-money question; Dr. Anke Schubert gives this view about primary-school kids grasping money best with physical coins and notes.',
                  ne: 'सञ्चालकले प्रश्न मात्र सोधेकी हुन्; साना केटाकेटीले वास्तविक सिक्का र नोटबाट पैसाको मूल्य राम्ररी बुझ्छन् भन्ने उत्तर डा. आङ्के सुबर्टको हो।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Mit digitalen Zahlungen behält man seine Ausgaben einfacher im Blick, ohne Papierbelege zu sammeln.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Julia Brenner' },
                  { key: 'b', label: 'b', text: 'Henrik Paulsen' },
                  { key: 'c', label: 'c', text: 'Dr. Anke Schubert' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Vorteils-Zuordnung',
                  en: 'Benefit Attribution',
                  ne: 'फाइदाको तर्क पहिचान',
                },
                evidence: 'Jede Ausgabe landet automatisch und nach Kategorien sortiert in der Banking-App. Wer sein Monatsbudget im Blick behalten will, muss endlich keine Papierbelege mehr sammeln.',
                explain: {
                  en: 'Henrik Paulsen highlights automatic categorization in banking apps so adults don’t need to collect paper receipts anymore.',
                  ne: 'हेनरिक पाउल्सेनले बैंकिङ एपमा खर्च स्वतः वर्गीकरण हुने भएकाले कागजी रसिद जम्मा गरिरहनु पर्दैन भन्छन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Sogar in Ländern mit fast rein digitalem Zahlungsverkehr raten Behörden inzwischen wieder zu etwas Bargeld zu Hause.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Julia Brenner' },
                  { key: 'b', label: 'b', text: 'Henrik Paulsen' },
                  { key: 'c', label: 'c', text: 'Dr. Anke Schubert' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Fakt-Falle',
                  en: 'Host-Fact Trap',
                  ne: 'सञ्चालकको तथ्य पहिचान',
                },
                evidence: 'Selbst in Schweden, das jahrelang als Vorbild für eine fast bargeldlose Gesellschaft galt, empfehlen Behörden und Zentralbank den Bürgerinnen und Bürgern inzwischen wieder ausdrücklich, eine kleine Bargeldreserve für Krisen zu Hause aufzubewahren.',
                explain: {
                  en: 'Moderatorin Julia Brenner brings in the example of Sweden, where authorities now recommend keeping a small emergency cash reserve at home again.',
                  ne: 'स्विडेनजस्तो लगभग नगदरहित देशका निकायले पनि घरमा अलिअलि नगद राख्न सल्लाह दिएका छन् भन्ने तथ्य सञ्चालक जुलिया ब्रेनरले नै राखेकी हुन्।',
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
          'Lesen Sie den folgenden Blogbeitrag über ein einmonatiges Spar-Experiment eines Studenten. Entscheiden Sie anschließend, ob die Aussagen 1 bis 6 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Moritz studiert in Kiel und probiert einen Monat lang ein strenges Spar-Experiment aus.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'sparfuchs-tagebuch.de/monat-mit-300-euro',
            subhead: 'Von Moritz Lehner · 12. März · Kategorie: Studentenbudget & Alltag',
            paragraphs: [
              {
                de: 'Hallo ihr Lieben! Ich studiere Informatik in Kiel und bin Ende Januar ziemlich erschrocken, als ich meinen Kontoauszug öffnete. Mein Girokonto stand fast zweihundert Euro im Minus, und meine Bank berechnete mir dafür über elf Prozent Überziehungszinsen. Also startete ich für den Februar ein Experiment: Nach Miete und Semesterticket wollte ich einen ganzen Monat lang mit genau dreihundert Euro für Essen, Freizeit und Alltag auskommen.',
                marks: [
                  ['Mein Girokonto stand fast zweihundert Euro im Minus, und meine Bank berechnete mir dafür über elf Prozent Überziehungszinsen.', 'answer'],
                  ['mit genau dreihundert Euro', 'clue'],
                ],
              },
              {
                de: 'Als Erstes druckte ich alle Ausgaben vom Januar aus und markierte sie mit bunten Stiften. Das Ergebnis hat mich echt umgehauen: Ich hatte weder ein neues Smartphone noch teure Elektronik gekauft – stattdessen summierten sich winzige Alltagsausgaben wie Brezeln vom Bäcker, Kaffee zum Mitnehmen und Liefergebühren auf fast einhundertachtzig Euro!',
                marks: [
                  ['weder ein neues Smartphone noch teure Elektronik gekauft', 'answer'],
                  ['summierten sich winzige Alltagsausgaben', 'clue'],
                ],
              },
              {
                de: 'Deshalb begann ich mit einer radikalen Abo-Aufräumaktion. Zwei Video-Streamingdienste und ein Fitnessstudio, das ich seit Oktober nicht mehr von innen gesehen hatte, kündigte ich noch am selben Abend – das sparte sofort vierundfünfzig Euro pro Monat. Nur mein Musik-Abo durfte bleiben, weil ich mir einen Familientarif mit meinen Geschwistern teile.',
                marks: [
                  ['kündigte ich noch am selben Abend', 'trap'],
                  ['Nur mein Musik-Abo durfte bleiben, weil ich mir einen Familientarif mit meinen Geschwistern teile.', 'answer'],
                ],
              },
              {
                de: 'Beim Einkaufen habe ich den kleinen, teuren Laden neben dem Wohnheim komplett gemieden. Stattdessen plante ich jeden Sonntag vier einfache Gerichte und ging mit fester Einkaufsliste zum Discounter. Außerdem entdeckte ich eine App, über die Bäckereien und Supermärkte kurz vor Feierabend übrig gebliebene Ware für ein Drittel des normalen Preises abgeben. Zu meiner Überraschung machte das gemeinsame Kochen mit meiner Mitbewohnerin Tessa sogar viel mehr Spaß als Essen vom Lieferdienst.',
                marks: [
                  ['entdeckte ich eine App, über die Bäckereien und Supermärkte kurz vor Feierabend übrig gebliebene Ware für ein Drittel des normalen Preises abgeben', 'answer'],
                  ['gemeinsame Kochen mit meiner Mitbewohnerin Tessa', 'clue'],
                ],
              },
              {
                de: 'Die härteste Probe kam in der dritten Woche, als plötzlich die Rolle an meinem alten Schreibtischstuhl abbrach. Früher hätte ich sofort im Internet ein neues Modell für einhundertzwanzig Euro bestellt. Diesmal schaute ich zuerst auf eine regionale Kleinanzeigen-Plattform und fand nur zwei Straßen weiter einen stabilen Bürostuhl aus Holz für ganze fünfzehn Euro in bar – nur das Hochtragen in den vierten Stock ohne Aufzug war ziemlich anstrengend!',
                marks: [
                  ['neues Modell für einhundertzwanzig Euro', 'trap'],
                  ['fand nur zwei Straßen weiter einen stabilen Bürostuhl aus Holz für ganze fünfzehn Euro in bar', 'answer'],
                ],
              },
              {
                de: 'Und wie sieht meine Bilanz am ersten März aus? Am Ende des Monats hatte ich tatsächlich nur zweihundertfünfundsechzig Euro ausgegeben – fünfunddreißig Euro weniger als geplant! So extrem streng möchte ich zwar nicht für immer leben, denn ab und zu gönne ich mir gern ein Konzert oder einen Abend im Café. Aber feste Fixkosten regelmäßig zu prüfen und niemals wieder ins Minus zu rutschen, das nehme ich dauerhaft mit.',
                marks: [
                  ['nur zweihundertfünfundsechzig Euro ausgegeben – fünfunddreißig Euro weniger als geplant!', 'answer'],
                  ['nicht für immer leben', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Vor seinem Spar-Experiment war Moritz’ Konto im Minus und kostete ihn hohe Zinsen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Direkte-Bestätigung',
              en: 'Direct Financial Fact Check',
              ne: 'सीधा आर्थिक तथ्य जाँच',
            },
            evidence: 'Mein Girokonto stand fast zweihundert Euro im Minus, und meine Bank berechnete mir dafür über elf Prozent Überziehungszinsen.',
            explain: {
              en: 'His bank account was nearly 200 € overdrawn ("im Minus") and his bank charged over 11% overdraft interest ("Überziehungszinsen").',
              ne: 'उनको खाता करिब २०० युरो माइनसमा थियो र बैंकले ११ प्रतिशतभन्दा बढी ओभरड्राफ्ट ब्याज लगाएको थियो।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Sein Geldmangel im Januar entstand vor allem durch den Kauf teurer Elektronik.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Weder-Noch-Falle',
              en: 'Neither-Nor Trap',
              ne: 'न यो न त्यो जाल',
            },
            evidence: 'Ich hatte weder ein neues Smartphone noch teure Elektronik gekauft – stattdessen summierten sich winzige Alltagsausgaben',
            explain: {
              en: 'He explicitly rules out buying electronics ("weder … noch teure Elektronik"); it was tiny daily purchases like pretzels, coffee, and delivery fees that added up.',
              ne: 'उनले महँगो इलेक्ट्रोनिक्स किनेका थिएनन् ("weder … noch"); बरु बेकरी, कफी र डेलिभरी शुल्कजस्ता साना दैनिक खर्च थुप्रिएका थिए।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Moritz kündigte während seines Experiments ausnahmslos alle laufenden Abonnements.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Absolutheits-Falle (alle)',
              en: 'All-or-Nothing Trap ("ausnahmslos alle")',
              ne: '"सबै बिना अपवाद" शब्दको जाल',
            },
            evidence: 'Nur mein Musik-Abo durfte bleiben, weil ich mir einen Familientarif mit meinen Geschwistern teile.',
            explain: {
              en: 'Watch extreme words like "ausnahmslos alle": he canceled streaming and the gym, but kept his shared family music subscription.',
              ne: '"ausnahmslos alle" (सबै बिना अपवाद) जाल हो: उनले भिडियो र जिम रद्द गरे पनि दाइदिदीसँग बाँडेको म्युजिक सब्स्क्रिप्सन राखिराखे।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Über eine App besorgte sich Moritz kurz vor Ladenschluss deutlich günstigere Lebensmittel.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Preis-Paraphrase',
              en: 'Price-Fraction Paraphrase',
              ne: 'मूल्य अंश मिलान',
            },
            evidence: 'entdeckte ich eine App, über die Bäckereien und Supermärkte kurz vor Feierabend übrig gebliebene Ware für ein Drittel des normalen Preises abgeben',
            explain: {
              en: 'Getting leftover food from bakeries and supermarkets just before closing ("kurz vor Feierabend") for one-third of the regular price clearly means much cheaper groceries.',
              ne: 'पसल बन्द हुनुअगाडि सामान्य दामको एक तिहाइमै बाँकी खाना पाउने एप प्रयोग गर्नु नै निकै सस्तोमा खाद्यान्न किन्नु हो।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Als sein Schreibtischstuhl kaputtging, kaufte er in der Nachbarschaft einen günstigen gebrauchten Stuhl.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Früher-vs.-Diesmal-Match',
              en: 'Old-Habit vs. New-Action Match',
              ne: 'पुरानो बानी र नयाँ कदम मिलान',
            },
            evidence: 'Diesmal schaute ich zuerst auf eine regionale Kleinanzeigen-Plattform und fand nur zwei Straßen weiter einen stabilen Bürostuhl aus Holz für ganze fünfzehn Euro in bar',
            explain: {
              en: 'Instead of ordering a new 120 € chair like before, he found a sturdy used wooden desk chair just two streets away for 15 €.',
              ne: 'पहिलेझैँ १२० युरोमा नयाँ अर्डर नगरी उनले दुई गल्ली परै १५ युरोमा बलियो सेकेन्डह्यान्ड कुर्सी किने।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Am Monatsende überschritt Moritz sein festgesetztes Budget von dreihundert Euro knapp.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Mehr-vs.-Weniger-Falle',
              en: 'Over vs. Under Budget Trap',
              ne: 'बजेट नाघेको र कम भएको जाल',
            },
            evidence: 'Am Ende des Monats hatte ich tatsächlich nur zweihundertfünfundsechzig Euro ausgegeben – fünfunddreißig Euro weniger als geplant!',
            explain: {
              en: 'He did not go over budget ("überschritt") — he spent 265 €, which was 35 € LESS than his 300 € limit.',
              ne: 'उनले ३०० युरोको बजेट नाघेनन् — बरु २६५ युरो मात्र खर्च गरेर योजनाभन्दा ३५ युरो कममा महिना कटाए।',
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
          prompt: 'Wo befindet sich das Secondhand-Kaufhaus „Zweitwerk“?',
          options: [
            { key: 'a', text: 'In einem Einkaufszentrum am Stadtrand.' },
            { key: 'b', text: 'Mitten in der Fußgängerzone von Oldenburg.' },
            { key: 'c', text: 'Auf einem alten Fabrikgelände in Bremen.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Secondhand mitten in der Fußgängerzone – warum Gebrauchtwaren boomen',
            subhead: 'Nordwest-Wirtschaftsblatt · Konsum & Handel',
            paragraphs: [
              {
                de: 'Lange Zeit lagen Secondhandläden versteckt in dunklen Nebenstraßen oder engen Kellerräumen. Heute sieht das Bild in vielen deutschen Städten ganz anders aus: Moderne, helle Secondhand-Kaufhäuser wie das „Zweitwerk“ mitten in der Oldenburger Fußgängerzone ziehen täglich Studierende, junge Familien und Rentner gleichermaßen an. In den vergangenen drei Jahren sind die Verkaufszahlen für gebrauchte Kleidung, Geschirr und Haushaltsgeräte kräftig gewachsen.',
                marks: [
                  ['Moderne, helle Secondhand-Kaufhäuser wie das „Zweitwerk“ mitten in der Oldenburger Fußgängerzone', 'answer'],
                  ['Verkaufszahlen für gebrauchte Kleidung, Geschirr und Haushaltsgeräte kräftig gewachsen', 'answer'],
                ],
              },
              {
                de: 'Filialleiterin Claudia Behrens kennt die Gründe ihrer Kundschaft genau. Zwar achten viele Haushalte wegen gestiegener Lebenshaltungskosten stärker auf jeden Euro, aber längst nicht alle kommen bloß zum Sparen. Fast ebenso viele Käuferinnen und Käufer lehnen kurzlebige Billigmode ab und suchen bewusst nach langlebiger Qualität, um Ressourcen und Klima zu schonen.',
                marks: [
                  ['wegen gestiegener Lebenshaltungskosten stärker auf jeden Euro', 'answer'],
                  ['suchen bewusst nach langlebiger Qualität, um Ressourcen und Klima zu schonen', 'answer'],
                ],
              },
              {
                de: 'Anders als auf privaten Flohmärkten wird im „Zweitwerk“ jedes elektrische Kleingerät vor dem Verkauf in einer eigenen Werkstatt geprüft und mit zwölf Monaten Garantie versehen. Und wer gut erhaltene Winterjacken oder Fahrräder abgibt, spendet sie nicht automatisch: Nach dem Verkauf erhalten die früheren Besitzer auf Wunsch entweder einen Einkaufsgutschein oder die Hälfte des Verkaufspreises in bar.',
                marks: [
                  ['jedes elektrische Kleingerät vor dem Verkauf in einer eigenen Werkstatt geprüft', 'clue'],
                ],
              },
              {
                de: 'Trotz der riesigen Nachfrage stößt das Konzept an eine unerwartete Grenze. Weder mangelt es an kauffreudigen Kunden noch an abgegebenen Waren – die Lager sind voll. Doch das sorgfältige Prüfen, Reinigen und Sortieren tausender Einzelstücke pro Woche erfordert enorm viel geschultes Personal und Zeit, sodass sich nicht beliebig schnell neue Filialen eröffnen lassen.',
                marks: [
                  ['Weder mangelt es an kauffreudigen Kunden noch an abgegebenen Waren', 'trap'],
                  ['das sorgfältige Prüfen, Reinigen und Sortieren tausender Einzelstücke pro Woche erfordert enorm viel geschultes Personal und Zeit', 'answer'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Konto ohne Filiale – worauf man bei Bankgebühren achten sollte',
            subhead: 'Verbraucher-Journal · Geld & Recht',
            paragraphs: [
              {
                de: 'Viele Bankkundinnen und Bankkunden in Deutschland fanden in letzter Zeit unerfreuliche Post im Briefkasten: Zahlreiche klassische Filialbanken haben ihre monatlichen Kontoführungsgebühren angehoben und verlangen inzwischen extra Geld für jede Papierüberweisung oder sogar für die Girocard. Verbraucherschützer schätzen, dass ein gezielter Kontowechsel einem einzelnen Haushalt leicht bis zu einhundertvierzig Euro im Jahr sparen kann.',
                marks: [
                  ['klassische Filialbanken haben ihre monatlichen Kontoführungsgebühren angehoben', 'clue'],
                ],
              },
              {
                de: 'Reine Online-Direktbanken werben zwar häufig noch mit einem kostenlosen Girokonto, doch Fachleute raten dringend zu einem genauen Blick ins Kleingedruckte. Denn bei etlichen Angeboten bleibt das Konto nur dann gebührenfrei, wenn jeden Monat mindestens siebenhundert Euro Gehalt oder BAföG eingehen – liegt der Geldeingang darunter, wird plötzlich doch eine Grundgebühr abgebucht.',
                marks: [
                  ['bleibt das Konto nur dann gebührenfrei, wenn jeden Monat mindestens siebenhundert Euro Gehalt oder BAföG eingehen', 'answer'],
                ],
              },
              {
                de: 'Eine weitere unterschätzte Kostenfalle lauert beim Bargeldabheben. Wer innerhalb Deutschlands spontan einen Automaten einer fremden Bank benutzt, zahlt schnell vier bis sechs Euro für eine einzige Abhebung. Wer dagegen beim regulären Lebensmitteleinkauf an der Supermarktkasse ab zehn Euro Einkaufswert kostenlos bis zu zweihundert Euro Bargeld mitnimmt, umgeht diese Gebühren mühelos.',
                marks: [
                  ['einen Automaten einer fremden Bank benutzt, zahlt schnell vier bis sechs Euro', 'trap'],
                  ['beim regulären Lebensmitteleinkauf an der Supermarktkasse ab zehn Euro Einkaufswert kostenlos bis zu zweihundert Euro Bargeld mitnimmt', 'answer'],
                ],
              },
              {
                de: 'Viele Menschen zögern trotzdem vor einem Bankwechsel, weil sie den Papierkram mit Vermietern, Arbeitgebern und Versicherungen scheuen. Dabei hilft in Deutschland ein klares Gesetz: Über die gesetzliche Kontowechselhilfe sind die alte und die neue Bank verpflichtet, auf Wunsch sämtliche Daueraufträge zu übertragen und alle Zahlungspartner innerhalb weniger Tage kostenlos zu benachrichtigen.',
                marks: [
                  ['sind die alte und die neue Bank verpflichtet, auf Wunsch sämtliche Daueraufträge zu übertragen und alle Zahlungspartner innerhalb weniger Tage kostenlos zu benachrichtigen', 'answer'],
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
              { key: 'a', label: 'a', text: 'Um den wachsenden Erfolg moderner Secondhand-Kaufhäuser in Innenstädten.' },
              { key: 'b', label: 'b', text: 'Um das Verschwinden privater Flohmärkte in Norddeutschland.' },
              { key: 'c', label: 'c', text: 'Um neue gesetzliche Regeln für den Verkauf von Billigmode.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Globalverstehen-Thema',
              en: 'Main-Idea Check',
              ne: 'मुख्य विषय पहिचान',
            },
            evidence: 'Moderne, helle Secondhand-Kaufhäuser wie das „Zweitwerk“ mitten in der Oldenburger Fußgängerzone ziehen täglich Studierende, junge Familien und Rentner gleichermaßen an. In den vergangenen drei Jahren sind die Verkaufszahlen für gebrauchte Kleidung, Geschirr und Haushaltsgeräte kräftig gewachsen.',
            explain: {
              en: 'Text 1 is all about the rise of bright, modern second-hand department stores right in city centers and how their business model works.',
              ne: 'पाठ १ सहरको बीचमा खुलेका आधुनिक सेकेन्डह्यान्ड स्टोरहरूको बढ्दो लोकप्रियता र कार्यशैलीबारे केन्द्रित छ।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Warum kaufen laut Claudia Behrens heute so viele Menschen im „Zweitwerk“ ein?',
            options: [
              { key: 'a', label: 'a', text: 'Ausschließlich, weil sie sich keine neuen Produkte mehr leisten können.' },
              { key: 'b', label: 'b', text: 'Weil dort vor allem ungetragene Markenkleidung verkauft wird.' },
              { key: 'c', label: 'c', text: 'Sowohl zum Sparen als auch wegen langlebiger Qualität und Nachhaltigkeit.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Sowohl-Als-Auch-Falle',
              en: 'Single-Reason vs. Dual-Reason Trap',
              ne: 'एउटा मात्र कारण होइन भन्ने जाल',
            },
            evidence: 'Zwar achten viele Haushalte wegen gestiegener Lebenshaltungskosten stärker auf jeden Euro, aber längst nicht alle kommen bloß zum Sparen. Fast ebenso viele Käuferinnen und Käufer lehnen kurzlebige Billigmode ab und suchen bewusst nach langlebiger Qualität, um Ressourcen und Klima zu schonen.',
            explain: {
              en: 'Option a ("Ausschließlich") is wrong: shoppers come both to save money amid rising prices AND to find durable quality while protecting the climate.',
              ne: '"Ausschließlich" (मात्र) गलत हो: मान्छेहरू पैसा बचाउन मात्र होइन, टिकाउ गुणस्तर र वातावरण जोगाउन पनि त्यहाँ किनमेल गर्छन्।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Welches Problem bremst das schnelle Wachstum des Kaufhauses?',
            options: [
              { key: 'a', label: 'a', text: 'Es werden zu wenige gut erhaltene Waren abgegeben.' },
              { key: 'b', label: 'b', text: 'Das Prüfen und Sortieren der Waren braucht sehr viel Personal und Zeit.' },
              { key: 'c', label: 'c', text: 'Die Kundschaft wünscht sich längere Öffnungszeiten am Sonntag.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weder-Noch-Falle',
              en: 'Neither-Nor Obstacle Trap',
              ne: 'असली बाधा पहिचान जाल',
            },
            evidence: 'Doch das sorgfältige Prüfen, Reinigen und Sortieren tausender Einzelstücke pro Woche erfordert enorm viel geschultes Personal und Zeit, sodass sich nicht beliebig schnell neue Filialen eröffnen lassen.',
            explain: {
              en: 'Both customer demand and donated goods are plentiful; the real bottleneck is the staff time needed to inspect, clean, and sort thousands of individual items.',
              ne: 'ग्राहक र सामान दुवै प्रशस्त छन्; असली समस्या त हजारौँ सामान जाँच्न, सफा गर्न र छान्न धेरै दक्ष कर्मचारी र समय लाग्नु हो।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Worauf sollte man laut Text 2 bei scheinbar kostenlosen Online-Konten achten?',
            options: [
              { key: 'a', label: 'a', text: 'Ob die Bank eine Filiale in der eigenen Stadt betreibt.' },
              { key: 'b', label: 'b', text: 'Ob man für jede Online-Überweisung extra zahlen muss.' },
              { key: 'c', label: 'c', text: 'Ob jeden Monat ein bestimmter Mindestbetrag auf dem Konto eingehen muss.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kleingedrucktes-Falle',
              en: 'Fine-Print Condition Trap',
              ne: 'लुकेको शर्तको जाल',
            },
            evidence: 'Denn bei etlichen Angeboten bleibt das Konto nur dann gebührenfrei, wenn jeden Monat mindestens siebenhundert Euro Gehalt oder BAföG eingehen',
            explain: {
              en: 'Many "free" online accounts only waive monthly fees if at least 700 € arrives on the account each month ("Mindestbetrag").',
              ne: 'धेरै निःशुल्क भनिएका अनलाइन खातामा हरेक महिना कम्तीमा ७०० युरो आम्दानी नआए शुल्क काटिने शर्त हुन्छ।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Wie lassen sich hohe Gebühren beim Bargeldabheben im Inland leicht vermeiden?',
            options: [
              { key: 'a', label: 'a', text: 'Indem man beim Einkaufen an der Supermarktkasse kostenlos Bargeld mitnimmt.' },
              { key: 'b', label: 'b', text: 'Indem man nur Beträge unter zehn Euro am Automaten abhebt.' },
              { key: 'c', label: 'c', text: 'Indem man grundsätzlich Automaten fremder Banken nutzt.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Gegenteil-Auswahl-Falle',
              en: 'Reversed-Tip Trap',
              ne: 'उल्टो सुझावको जाल',
            },
            evidence: 'Wer dagegen beim regulären Lebensmitteleinkauf an der Supermarktkasse ab zehn Euro Einkaufswert kostenlos bis zu zweihundert Euro Bargeld mitnimmt, umgeht diese Gebühren mühelos.',
            explain: {
              en: 'Using a foreign bank’s ATM is the trap (4–6 € fee). Withdrawing up to 200 € for free at the supermarket checkout during regular shopping avoids those fees.',
              ne: 'अर्को बैंकको एटिएमबाट ४–६ युरो काटिन्छ। त्यसको सट्टा सुपरमार्केटको काउन्टरमा किनमेल गर्दा सित्तैमा नगद झिक्न मिल्छ।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Was erleichtert in Deutschland den Wechsel zu einer günstigeren Bank?',
            options: [
              { key: 'a', label: 'a', text: 'Arbeitgeber müssen alle Formulare für ihre Beschäftigten ausfüllen.' },
              { key: 'b', label: 'b', text: 'Die Banken müssen Daueraufträge und Zahlungspartner auf Wunsch kostenlos umstellen.' },
              { key: 'c', label: 'c', text: 'Alte Konten werden nach einem Monat automatisch gekündigt.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zuständigkeits-Falle',
              en: 'Who-Does-It Trap',
              ne: 'जिम्मेवार पक्ष छुट्याउने जाल',
            },
            evidence: 'Über die gesetzliche Kontowechselhilfe sind die alte und die neue Bank verpflichtet, auf Wunsch sämtliche Daueraufträge zu übertragen und alle Zahlungspartner innerhalb weniger Tage kostenlos zu benachrichtigen.',
            explain: {
              en: 'By law ("Kontowechselhilfe"), the old and new banks themselves must move standing orders and notify landlords/employers for free when asked.',
              ne: 'जर्मनीको कानुनअनुसार पुरानो र नयाँ बैंक आफैँले ग्राहकको अनुरोधमा स्थायी भुक्तानी सार्न र सम्बन्धित पक्षलाई निःशुल्क खबर गर्नुपर्छ।',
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
          prompt: 'Ihr älterer Nachbar möchte verstehen, wie er Überweisungen sicher am Computer erledigt, und sucht eine kostenlose Einführung.',
          answer: 'd',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Sparen, Teilen, Secondhand & Finanzen',
            cards: [
              {
                key: 'a',
                title: 'Werkzeug-Bibliothek „LeihBar“',
                de: 'Bohrmaschine, Schleifgerät oder Trittleiter nur für ein Wochenende nötig? Bei uns leihen Mitglieder gegen 15 € Jahresbeitrag über 300 Qualitätswerkzeuge kostenlos für jeweils sieben Tage aus. Abholung mittwochs und samstags in der Weststadt.',
                marks: [
                  ['Bohrmaschine, Schleifgerät oder Trittleiter', 'answer'],
                  ['gegen 15 € Jahresbeitrag über 300 Qualitätswerkzeuge kostenlos für jeweils sieben Tage aus', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Kleidertausch-Party im Jugendkulturhaus',
                de: 'Schrank voll, Budget leer? Bring am Sonntag (14–18 Uhr) bis zu fünf saubere Kleidungsstücke für Erwachsene mit und nimm ebenso viele neue Lieblingsstücke kostenlos wieder mit! Eintritt 3 € inklusive Kaffee. Keine Kinderkleidung, kein Verkauf gegen Geld.',
                marks: [
                  ['Kleidungsstücke für Erwachsene', 'trap'],
                  ['Keine Kinderkleidung, kein Verkauf gegen Geld.', 'trap'],
                ],
              },
              {
                key: 'c',
                title: 'Finanzberatung „Klarblick“ (Privatkunden)',
                de: 'Unabhängige Prüfung Ihrer bestehenden Versicherungen (Haftpflicht, Hausrat, Berufsunfähigkeit) und Sparverträge. Wir verkaufen keine eigenen Produkte, sondern beraten neutral gegen festes Stundenhonorar (85 €/Std.). Termine nach Vereinbarung.',
                marks: [
                  ['Unabhängige Prüfung Ihrer bestehenden Versicherungen', 'answer'],
                  ['verkaufen keine eigenen Produkte, sondern beraten neutral gegen festes Stundenhonorar', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Senioren-Digitaltreff – Online-Banking ohne Angst',
                de: 'Jeden Dienstagvormittag (10:00–11:30 Uhr) erklären ehrenamtliche Helfer im Stadtteilzentrum kostenlos und Schritt für Schritt, wie Online-Überweisungen, TAN-Verfahren und Betrugsschutz am Computer funktionieren.',
                marks: [
                  ['kostenlos und Schritt für Schritt, wie Online-Überweisungen', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Studentenwerk – Steuer-Workshop für Nebenjobs',
                de: 'Werkstudent, Minijob oder Ferienarbeit? In unserem zweistündigen Abendseminar am Donnerstag (18:30 Uhr) erfahren Studierende kostenlos, wann sich eine freiwillige Steuererklärung lohnt und wie sie Geld vom Finanzamt zurückbekommen.',
                marks: [
                  ['erfahren Studierende kostenlos', 'answer'],
                  ['wann sich eine freiwillige Steuererklärung lohnt und wie sie Geld vom Finanzamt zurückbekommen', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Gebraucht-Fahrradmarkt am Rathausplatz',
                de: 'Jeden ersten Samstag im Monat von 9:00 bis 13:00 Uhr: Privatpersonen und lokale Werkstätten verkaufen geprüfte Damen-, Herren- und Kinderfahrräder ab 60 €. Kostenloser Sicherheits-Check (Bremsen & Licht) direkt vor Ort!',
                marks: [
                  ['verkaufen geprüfte Damen-, Herren- und Kinderfahrräder ab 60 €', 'answer'],
                  ['Kostenloser Sicherheits-Check (Bremsen & Licht)', 'clue'],
                ],
              },
              {
                key: 'g',
                title: 'Secondhand-Boutique „Edelstoff“',
                de: 'Hochwertige Marken-Abendkleidung und Designer-Handtaschen aus zweiter Hand. Ankauf gegen Barzahlung ausschließlich nach Terminvereinbarung; wir nehmen keine Kinder- oder Alltagskleidung an. Geöffnet Di–Fr 11–18 Uhr.',
                marks: [
                  ['Ankauf gegen Barzahlung', 'trap'],
                  ['wir nehmen keine Kinder- oder Alltagskleidung an.', 'trap'],
                ],
              },
              {
                key: 'h',
                title: 'Carsharing „StadtMobil“ – Campus-Tarif',
                de: 'Kein eigenes Auto, aber manchmal Möbel transportieren oder Ausflüge planen? Mit unserem Sondertarif zahlen Auszubildende und Studierende unter 26 Jahren keine monatliche Grundgebühr, sondern nur gefahrene Stunden und Kilometer – inklusive Benzin und Versicherung.',
                marks: [
                  ['Auszubildende und Studierende unter 26 Jahren keine monatliche Grundgebühr', 'answer'],
                  ['nur gefahrene Stunden und Kilometer', 'answer'],
                ],
              },
              {
                key: 'i',
                title: 'Repair-Café Nord – Reparieren statt wegwerfen',
                de: 'Wasserkocher streikt, Toaster heizt nicht mehr oder Jeans hat ein Loch? Jeden zweiten Freitag (16–19 Uhr) helfen erfahrene Techniker und Schneider kostenlos beim Reparieren. Werkzeug und Nähmaschinen stehen bereit; freiwillige Spende für Kaffee willkommen.',
                marks: [
                  ['Wasserkocher streikt', 'clue'],
                  ['helfen erfahrene Techniker und Schneider kostenlos beim Reparieren', 'answer'],
                ],
              },
              {
                key: 'j',
                title: 'Schuldner- & Budgetberatung der Caritas',
                de: 'Rechnungen stapeln sich oder der Dispokredit wächst über den Kopf? Unsere staatlich anerkannten Beraterinnen helfen streng vertraulich und vollkommen kostenfrei dabei, einen realistischen Haushalts- und Rückzahlungsplan aufzustellen.',
                marks: [
                  ['Haushalts- und Rückzahlungsplan', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Ihr Mitbewohner arbeitet neben dem Studium im Café und möchte kostenlos erfahren, ob er mit einer Steuererklärung Geld zurückbekommen kann.',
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
              de: 'Zielgruppen-Volltreffer',
              en: 'Exact Target-Group Match',
              ne: 'लक्षित समूह मिलान',
            },
            evidence: 'erfahren Studierende kostenlos, wann sich eine freiwillige Steuererklärung lohnt und wie sie Geld vom Finanzamt zurückbekommen.',
            explain: {
              en: 'Ad e is a free evening seminar by the Studentenwerk specifically teaching working students how to get tax money back.',
              ne: 'विज्ञापन e विद्यार्थीहरूकै लागि निःशुल्क साँझको सेमिनार हो, जहाँ साइड जब गर्नेले कर फिर्ता कसरी लिने भनेर सिकाइन्छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Eine 22-jährige Studentin braucht nur selten ein Auto für kleine Transporte und sucht ein Carsharing-Angebot ohne monatliche Fixkosten.',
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
              de: 'Tarif-Kriterien-Match',
              en: 'Age & Zero-Base-Fee Match',
              ne: 'उमेर र शून्य मासिक शुल्क मिलान',
            },
            evidence: 'Mit unserem Sondertarif zahlen Auszubildende und Studierende unter 26 Jahren keine monatliche Grundgebühr, sondern nur gefahrene Stunden und Kilometer',
            explain: {
              en: 'Ad h waives the monthly fixed fee ("keine monatliche Grundgebühr") for students under 26, so she only pays when she actually drives.',
              ne: 'विज्ञापन h मा २६ वर्षमुनिका विद्यार्थीलाई मासिक स्थिर शुल्क लाग्दैन, चलाएको घण्टा र किलोमिटर मात्र तिरे पुग्छ।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Sie möchten ein neues Bücherregal aufhängen, wollen aber keine teure Bohrmaschine kaufen, sondern sich günstig eine ausleihen.',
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
              de: 'Schlüsselwort-Match',
              en: 'Direct Tool-Library Match',
              ne: 'सीधा औजार भाडा मिलान',
            },
            evidence: 'Bohrmaschine, Schleifgerät oder Trittleiter nur für ein Wochenende nötig? Bei uns leihen Mitglieder gegen 15 € Jahresbeitrag über 300 Qualitätswerkzeuge kostenlos für jeweils sieben Tage aus.',
            explain: {
              en: 'Ad a (Werkzeug-Bibliothek „LeihBar“) lends drills ("Bohrmaschine") and over 300 tools for a low 15 € annual membership.',
              ne: 'विज्ञापन a औजार लाइब्रेरी हो जहाँ वर्षको १५ युरो तिरेर ड्रिल मेसिनसहित ३०० भन्दा बढी औजार सापटी लिन पाइन्छ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Der Wasserkocher Ihrer Freundin funktioniert nicht mehr richtig und sie möchte ihn mit fachkundiger Hilfe kostenlos reparieren.',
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
              de: 'Direkt-Problem-Match',
              en: 'Direct Repair Match',
              ne: 'सीधा मर्मत सेवा मिलान',
            },
            evidence: 'Wasserkocher streikt, Toaster heizt nicht mehr oder Jeans hat ein Loch? Jeden zweiten Freitag (16–19 Uhr) helfen erfahrene Techniker und Schneider kostenlos beim Reparieren.',
            explain: {
              en: 'Ad i (Repair-Café Nord) explicitly names kettles ("Wasserkocher") and provides free expert repair help every second Friday.',
              ne: 'विज्ञापन i मा पानी तताउने भाँडो ("Wasserkocher") जस्ता सामान अनुभवी प्राविधिकको सहयोगमा निःशुल्क मर्मत गर्न मिल्ने लेखिएको छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Ihr Bruder möchte seine bestehenden Versicherungen neutral überprüfen lassen und ist bereit, für eine unabhängige Beratung ohne Verkaufsinteresse zu bezahlen.',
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
              de: 'Bezahlte-Neutralität-Match',
              en: 'Paid Neutral-Advice Match',
              ne: 'शुल्कसहितको निष्पक्ष सल्लाह मिलान',
            },
            evidence: 'Unabhängige Prüfung Ihrer bestehenden Versicherungen (Haftpflicht, Hausrat, Berufsunfähigkeit) und Sparverträge. Wir verkaufen keine eigenen Produkte, sondern beraten neutral gegen festes Stundenhonorar (85 €/Std.).',
            explain: {
              en: 'Ad c matches every detail: fee-based (85 €/hr) independent review of existing insurance contracts without selling any products of their own.',
              ne: 'विज्ञापन c मा आफ्नै पोलिसी नबेची घण्टाको ८५ युरो शुल्क लिएर पुराना बिमा निष्पक्ष जाँच गर्ने सेवा ठ्याक्कै मिल्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Ihre Cousine möchte die zu klein gewordene Kinderkleidung ihres Sohnes gegen Bargeld verkaufen.',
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
              en: 'Zero-Match Trap (b & g both exclude kids’ clothes)',
              ne: 'शून्य उत्तरको जाल (कुनै विज्ञापन मिल्दैन)',
            },
            evidence: 'Keine Kinderkleidung, kein Verkauf gegen Geld.',
            explain: {
              en: 'This is the mandatory "0" (no match)! Ad b swaps adult clothes only ("Keine Kinderkleidung, kein Verkauf gegen Geld"), and ad g buys luxury evening wear in cash but also explicitly rejects kids’ clothes ("wir nehmen keine Kinder- oder Alltagskleidung an").',
              ne: 'यही हो अनिवार्य "0" (कुनै मिल्दैन) प्रश्न! विज्ञापन b मा बच्चाको लुगा र नगद बिक्री दुवै हुँदैन, अनि g मा पनि बच्चाको लुगा लिइँदैन भनिएको छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ein Freund sucht für den täglichen Arbeitsweg ein günstiges, technisch geprüftes gebrauchtes Fahrrad.',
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
              de: 'Qualitäts-Kriterium-Match',
              en: 'Inspected-Used-Item Match',
              ne: 'जाँचिएको पुरानो सामान मिलान',
            },
            evidence: 'Privatpersonen und lokale Werkstätten verkaufen geprüfte Damen-, Herren- und Kinderfahrräder ab 60 €. Kostenloser Sicherheits-Check (Bremsen & Licht) direkt vor Ort!',
            explain: {
              en: 'Ad f sells affordable checked used bicycles starting at 60 € with a free brake and light safety check right on site.',
              ne: 'विज्ञापन f मा ६० युरोदेखि नै जाँचिएका सेकेन्डह्यान्ड साइकल र ब्रेक-बत्तीको निःशुल्क सुरक्षा जाँच उपलब्ध छ।',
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
          'In der Zeitschrift „Alltag & Wirtschaft“ wird die Frage diskutiert: „Sollte ein eigenes Schulfach ‚Finanzen & Alltagswissen‘ an allen Schulen Pflicht werden?“ Lesen Sie die sieben Lesermeinungen (20 bis 26) und entscheiden Sie jeweils: Ist diese Person für ein eigenes Pflichtfach „Finanzen“ in der Schule? Wählen Sie „Ja“ oder „Nein“.',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Martin für ein eigenes Pflichtfach „Finanzen“ in der Schule?',
          answer: 'Ja',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Pflichtfach „Finanzen & Alltagswissen“ in der Schule?',
            cards: [
              {
                key: '20',
                title: 'Petra, 49, Augsburg',
                de: 'In meiner täglichen Arbeit bei der Verbraucherberatung sitze ich jede Woche Neunzehnjährigen gegenüber, die in teuren Handyverträgen, überzogenen Konten und unnötigen Versicherungen feststecken. Niemand hat ihnen rechtzeitig gezeigt, wie man Zinsen vergleicht oder Verträge kündigt. Ein verpflichtendes Schulfach Finanzen für alle Jugendlichen ist deshalb längst überfällig!',
                marks: [
                  ['Ein verpflichtendes Schulfach Finanzen für alle Jugendlichen ist deshalb längst überfällig!', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Lukas, 32, Dresden',
                de: 'Natürlich ist es wichtig, dass junge Menschen sicher mit Geld umgehen lernen – da bin ich sofort dabei. Aber als Lehrer sehe ich jeden Tag, wie voll die Stundenpläne ohnehin schon sind. Ein ganz eigenes Pflichtfach braucht es dafür überhaupt nicht: Haushaltsbudgets, Kredite und Steuern lassen sich problemlos in den bestehenden Mathe- und Gemeinschaftskundeunterricht einbauen.',
                marks: [
                  ['Natürlich ist es wichtig, dass junge Menschen sicher mit Geld umgehen lernen', 'trap'],
                  ['Ein ganz eigenes Pflichtfach braucht es dafür überhaupt nicht', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Stefan, 58, Wiesbaden',
                de: 'Meiner Ansicht nach sollte die Schule nicht auch noch jede Aufgabe der Eltern übernehmen. Wie man Taschengeld einteilt und auf ein Fahrrad spart, lernt man am besten zu Hause in der Familie. Außerdem besteht bei einem eigenen Schulfach die Gefahr, dass Banken und Versicherungen Werbematerial als angebliches Lehrmaterial in die Klassenzimmer schicken.',
                marks: [
                  ['sollte die Schule nicht auch noch jede Aufgabe der Eltern übernehmen.', 'answer'],
                  ['Gefahr, dass Banken und Versicherungen Werbematerial', 'clue'],
                ],
              },
              {
                key: '23',
                title: 'Lakshmi Shrestha, 20, München',
                de: 'Als ich aus Kathmandu nach Deutschland gekommen bin, war ich anfangs völlig überfordert von Bankgebühren, Mietkaution, Haftpflichtversicherung und Steuerklasse. Überraschenderweise sagten mir selbst viele deutsche Kommilitonen, dass sie nach dem Abitur kaum mehr darüber wussten als ich! Deshalb unterstütze ich die Einführung eines eigenen Pflichtfachs vor dem Schulabschluss ausdrücklich.',
                marks: [
                  ['überfordert von Bankgebühren, Mietkaution, Haftpflichtversicherung', 'clue'],
                  ['unterstütze ich die Einführung eines eigenen Pflichtfachs vor dem Schulabschluss ausdrücklich.', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Nadine, 26, Bremen',
                de: 'Kurz nach meiner Ausbildung habe ich aus Unsicherheit einen teuren Sparvertrag unterschrieben und jahrelang hohe Kontogebühren bezahlt, einfach weil ich mich nicht traute nachzufragen. Hätte ich in der Schule verbindlich gelernt, wie man ein Haushaltsbuch führt und Versicherungen vergleicht, wären mir hunderte Euro Lehrgeld erspart geblieben. Also ein klares Ja von mir!',
                marks: [
                  ['Hätte ich in der Schule verbindlich gelernt', 'clue'],
                  ['Also ein klares Ja von mir!', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Kamil, 36, Essen',
                de: 'Auf dem Papier klingt die Idee gut, aber wer soll dieses Fach eigentlich qualifiziert unterrichten? Die meisten Lehrkräfte sind keine Finanzfachleute, und Steuerregeln oder Banking-Apps ändern sich ohnehin alle paar Jahre. Freiwillige Projekttage mit unabhängigen Verbraucherschützern bringen viel mehr als ein starres Pflichtfach mit Klassenarbeiten.',
                marks: [
                  ['Auf dem Papier klingt die Idee gut', 'trap'],
                  ['Freiwillige Projekttage mit unabhängigen Verbraucherschützern bringen viel mehr als ein starres Pflichtfach', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Ines, 41, Leipzig',
                de: 'Nicht jedes Kind wächst in einem Haushalt auf, in dem am Esstisch offen über Verträge, Sparen und Altersvorsorge gesprochen wird. Wenn das Thema allein den Familien überlassen bleibt, werden soziale Unterschiede noch größer. Nur wenn das Fach für alle verpflichtend im Lehrplan steht, bekommen alle Schülerinnen und Schüler dieselbe faire Startchance.',
                marks: [
                  ['Nur wenn das Fach für alle verpflichtend im Lehrplan steht, bekommen alle Schülerinnen und Schüler dieselbe faire Startchance.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Petra für ein eigenes Pflichtfach „Finanzen“ in der Schule?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Klare-Forderung',
              en: 'Clear Support ("längst überfällig")',
              ne: 'स्पष्ट समर्थन',
            },
            evidence: 'Ein verpflichtendes Schulfach Finanzen für alle Jugendlichen ist deshalb längst überfällig!',
            explain: {
              en: 'Petra calls a compulsory finance school subject "long overdue" ("längst überfällig") based on the young clients she sees in debt.',
              ne: 'पेट्राले अनिवार्य वित्त विषय "धेरै पहिल्यै आउनुपर्थ्यो" ("längst überfällig") भन्दै स्पष्ट समर्थन गर्छिन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Lukas für ein eigenes Pflichtfach „Finanzen“ in der Schule?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Thema-Ja-Fach-Nein-Falle',
              en: 'Topic-Yes / Separate-Subject-No Trap',
              ne: 'विषय राम्रो तर छुट्टै कक्षा चाहिँदैन भन्ने जाल',
            },
            evidence: 'Ein ganz eigenes Pflichtfach braucht es dafür überhaupt nicht: Haushaltsbudgets, Kredite und Steuern lassen sich problemlos in den bestehenden Mathe- und Gemeinschaftskundeunterricht einbauen.',
            explain: {
              en: 'Classic Teil 4 pivot: Lukas agrees financial knowledge matters, then says a separate mandatory subject is unnecessary because math and civics can cover it.',
              ne: 'क्लासिक Teil 4 जाल: पैसाको ज्ञान महत्त्वपूर्ण छ भने पनि छुट्टै अनिवार्य विषय चाहिँदैन, गणित र सामाजिकमा मिसाउन सकिन्छ भन्छन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Stefan für ein eigenes Pflichtfach „Finanzen“ in der Schule?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Zuständigkeits-Ablehnung',
              en: 'Parents’-Role Rejection',
              ne: 'अभिभावकको जिम्मा भनेर अस्वीकार',
            },
            evidence: 'Meiner Ansicht nach sollte die Schule nicht auch noch jede Aufgabe der Eltern übernehmen.',
            explain: {
              en: 'Stefan believes money habits belong in the family and fears banks might sneak promotional material into classrooms.',
              ne: 'स्टेफानले पैसाको बानी घरपरिवारमै सिकाउनुपर्छ र स्कुलमा बैंकहरूको प्रचार पस्ने खतरा हुन्छ भन्दै अस्वीकार गर्छन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Lakshmi für ein eigenes Pflichtfach „Finanzen“ in der Schule?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Ausdrückliche-Zustimmung',
              en: 'Explicit Support',
              ne: 'खुला समर्थन',
            },
            evidence: 'Deshalb unterstütze ich die Einführung eines eigenen Pflichtfachs vor dem Schulabschluss ausdrücklich.',
            explain: {
              en: 'Lakshmi explicitly supports introducing a mandatory subject before graduation ("unterstütze ich … ausdrücklich") after seeing even local classmates struggle with bank fees and insurance.',
              ne: 'जर्मन साथीहरूलाई समेत बैंक शुल्क र बिमा थाहा नभएको देखेपछि लक्ष्मीले अनिवार्य विषयको खुलेर समर्थन गरेकी छन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Nadine für ein eigenes Pflichtfach „Finanzen“ in der Schule?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Erfahrungs-Zustimmung',
              en: 'Personal-Experience Yes',
              ne: 'आफ्नै अनुभवबाट समर्थन',
            },
            evidence: 'Hätte ich in der Schule verbindlich gelernt, wie man ein Haushaltsbuch führt und Versicherungen vergleicht, wären mir hunderte Euro Lehrgeld erspart geblieben. Also ein klares Ja von mir!',
            explain: {
              en: 'Nadine wishes she had learned budgeting and insurance comparison in school to avoid expensive mistakes, ending with "ein klares Ja".',
              ne: 'नादिनले स्कुलमै अनिवार्य पढेको भए सयौँ युरो खेर जाँदैनथ्यो भन्दै "ein klares Ja" (स्पष्ट समर्थन) दिएकी छन्।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Kamil für ein eigenes Pflichtfach „Finanzen“ in der Schule?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Theorie-vs.-Alternative-Falle',
              en: 'Good-on-Paper vs. Better-Alternative Trap',
              ne: 'कागजमा राम्रो तर अर्को विकल्प राम्रो भन्ने जाल',
            },
            evidence: 'Freiwillige Projekttage mit unabhängigen Verbraucherschützern bringen viel mehr als ein starres Pflichtfach mit Klassenarbeiten.',
            explain: {
              en: 'Kamil rejects a rigid mandatory graded subject ("starres Pflichtfach") and favors voluntary project days with neutral consumer advocates instead.',
              ne: 'कामिलले परीक्षासहितको कडा अनिवार्य विषयको साटो स्वैच्छिक प्रोजेक्ट दिन धेरै उपयोगी हुन्छ भन्दै विरोध गर्छन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Ines für ein eigenes Pflichtfach „Finanzen“ in der Schule?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Chancengleichheits-Argument',
              en: 'Fairness-Based Yes',
              ne: 'समान अवसरको तर्कबाट समर्थन',
            },
            evidence: 'Nur wenn das Fach für alle verpflichtend im Lehrplan steht, bekommen alle Schülerinnen und Schüler dieselbe faire Startchance.',
            explain: {
              en: 'Ines argues that only making it compulsory in the curriculum gives every student an equal start, regardless of family background.',
              ne: 'इनेसले सबै विद्यार्थीलाई समान सुरुवाती मौका दिन यो विषय अनिवार्य पाठ्यक्रममै राख्नुपर्छ भनी समर्थन गर्छिन्।',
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
          'Lesen Sie die folgenden Nutzungs- und Tarifbedingungen des Carsharing-Anbieters „KiezAuto“. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Nutzungs- und Tarifbedingungen · Carsharing „KiezAuto“',
            subhead: 'Stadtweiter Mobilitätsverbund · Gültig ab Januar',
            paragraphs: [
              {
                de: '1. Anmeldung und Kaution: Teilnehmen können alle Personen ab 21 Jahren, die seit mindestens zwölf Monaten einen gültigen EU-Führerschein besitzen. Nach der Online-Registrierung erfolgt einmalig eine Ausweisprüfung per Videoanruf oder im Kundenbüro. Im Standardtarif fällt grundsätzlich keine Sicherheitsleistung an; ausschließlich Fahrerinnen und Fahrer unter 23 Jahren hinterlegen eine einmalige Kaution von 100 Euro, die bei einer Kündigung vollständig zurückgezahlt wird.',
                marks: [
                  ['Im Standardtarif fällt grundsätzlich keine Sicherheitsleistung an', 'trap'],
                  ['ausschließlich Fahrerinnen und Fahrer unter 23 Jahren hinterlegen eine einmalige Kaution von 100 Euro', 'answer'],
                ],
              },
              {
                de: '2. Buchung und Stornierung: Fahrzeuge lassen sich über die App bis zu vier Wochen im Voraus oder spontan fünf Minuten vor Abfahrt reservieren. Das Stornieren einer Reservierung ist bis vierundzwanzig Stunden vor dem gebuchten Start völlig kostenlos. Bei einer Absage zwischen vierundzwanzig Stunden und einer Stunde vor Fahrtbeginn berechnen wir die Hälfte der Zeitgebühr; bei einer vorzeitigen Rückgabe des Autos wird die gebuchte Zeitgebühr nicht erstattet, Kilometerkosten fallen jedoch nur für tatsächlich gefahrene Strecken an.',
                marks: [
                  ['Das Stornieren einer Reservierung ist bis vierundzwanzig Stunden vor dem gebuchten Start völlig kostenlos.', 'answer'],
                  ['berechnen wir die Hälfte der Zeitgebühr', 'trap'],
                ],
              },
              {
                de: '3. Tanken, Laden und Sauberkeit: Kraftstoff und Ladestrom sind immer vollständig im Kilometerpreis enthalten – im Handschuhfach liegt dafür eine Tankkarte bereit, deren PIN in der App angezeigt wird. Sinkt der Tankstand unter ein Viertel, muss das Fahrzeug vor der Rückgabe vollgetankt werden. Als Dankeschön gilt: Wer ein fast leeres Auto volltankt, erhält eine Fahrtgutschrift von fünf Euro auf die nächste Monatsrechnung. Das Rauchen sowie der Transport ungesicherter Tiere ohne Transportbox sind im Fahrzeug untersagt.',
                marks: [
                  ['Kraftstoff und Ladestrom sind immer vollständig im Kilometerpreis enthalten', 'trap'],
                  ['Wer ein fast leeres Auto volltankt, erhält eine Fahrtgutschrift von fünf Euro auf die nächste Monatsrechnung.', 'answer'],
                ],
              },
              {
                de: '4. Versicherung und Schäden: Alle Fahrten sind haftpflicht- und vollkaskoversichert, wobei im selbst verschuldeten Schadensfall eine Selbstbeteiligung von 1.000 Euro gilt. Gegen ein optionales Sicherheitspaket von 48 Euro pro Jahr lässt sich diese Selbstbeteiligung auf 250 Euro senken. Jeder neue Kratzer oder Schaden muss noch vor dem Starten des Motors fotografiert und über die App gemeldet werden – eine Meldung erst nach Fahrtende reicht nicht aus, da sonst die letzte nutzende Person haftbar gemacht werden kann.',
                marks: [
                  ['Jeder neue Kratzer oder Schaden muss noch vor dem Starten des Motors fotografiert und über die App gemeldet werden', 'answer'],
                  ['eine Meldung erst nach Fahrtende reicht nicht aus', 'trap'],
                ],
              },
              {
                de: '5. Rückgabe und Verspätung: Das Fahrzeug muss am Ende der Buchung wieder auf dem festen Stellplatz seiner Heimatstation abgestellt werden; der Schlüssel gehört zurück in die Halterung im Armaturenbrett. Sollten Sie wegen Staus später ankommen, verlängern Sie Ihre Buchung bitte rechtzeitig vor Ablauf in der App zum regulären Stundentarif. Bei einer unangekündigten Verspätung von mehr als fünfzehn Minuten erheben wir eine Verspätungsgebühr von 25 Euro sowie eventuelle Kosten für wartende Folgefahrende.',
                marks: [
                  ['verlängern Sie Ihre Buchung bitte rechtzeitig vor Ablauf in der App', 'clue'],
                  ['Verspätungsgebühr von 25 Euro', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Wer muss bei der Anmeldung bei „KiezAuto“ eine Kaution von 100 Euro hinterlegen?',
            options: [
              { key: 'a', label: 'a', text: 'Alle neuen Mitglieder im Standardtarif.' },
              { key: 'b', label: 'b', text: 'Ausschließlich Fahrerinnen und Fahrer unter 23 Jahren.' },
              { key: 'c', label: 'c', text: 'Alle Personen, die ihren Ausweis per Videoanruf prüfen lassen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Altersausnahme-Falle',
              en: 'Age-Specific Exception Trap',
              ne: 'उमेरको अपवाद पहिचान जाल',
            },
            evidence: 'ausschließlich Fahrerinnen und Fahrer unter 23 Jahren hinterlegen eine einmalige Kaution von 100 Euro',
            explain: {
              en: 'Standard members normally pay no deposit at all; strictly drivers under 23 ("ausschließlich … unter 23 Jahren") pay the refundable 100 € deposit.',
              ne: 'सामान्य सदस्यलाई धरौटी लाग्दैन; २३ वर्षमुनिका चालकले मात्र १०० युरो धरौटी राख्नुपर्छ।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Was gilt, wenn man ein gebuchtes Fahrzeug zwei Tage vor Fahrtbeginn storniert?',
            options: [
              { key: 'a', label: 'a', text: 'Man muss die Hälfte der Zeitgebühr bezahlen.' },
              { key: 'b', label: 'b', text: 'Man verliert die hinterlegte Kaution vollständig.' },
              { key: 'c', label: 'c', text: 'Die Stornierung kostet überhaupt nichts.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zeitfrist-Rechnung (2 Tage > 24 Std.)',
              en: 'Deadline-Math Check (2 days > 24 h)',
              ne: 'समयसीमा हिसाब (२ दिन > २४ घण्टा)',
            },
            evidence: 'Das Stornieren einer Reservierung ist bis vierundzwanzig Stunden vor dem gebuchten Start völlig kostenlos.',
            explain: {
              en: 'Two days ahead is 48 hours, which is well before the 24-hour cutoff — so canceling is completely free ("völlig kostenlos"). Half-fee only applies inside the final 24 hours.',
              ne: 'दुई दिनअगाडि भनेको ४८ घण्टा हो जुन २४ घण्टाको सीमाभन्दा धेरै पहिले पर्छ, त्यसैले रद्द गर्दा एक पैसा पनि लाग्दैन।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Was bekommt man, wenn man ein fast leeres Fahrzeug vor der Rückgabe volltankt?',
            options: [
              { key: 'a', label: 'a', text: 'Eine Gutschrift von fünf Euro auf die nächste Monatsrechnung.' },
              { key: 'b', label: 'b', text: 'Die Benzinkosten in bar im Kundenbüro erstattet.' },
              { key: 'c', label: 'c', text: 'Eine kostenlose Verlängerung der Buchung um eine Stunde.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bonus-Detail-Check',
              en: 'Credit-Reward Detail Check',
              ne: 'बोनस विवरण जाँच',
            },
            evidence: 'Wer ein fast leeres Auto volltankt, erhält eine Fahrtgutschrift von fünf Euro auf die nächste Monatsrechnung.',
            explain: {
              en: 'Fuel is paid with the in-car fuel card anyway, and drivers who fill up a nearly empty tank receive a 5 € credit on their next monthly bill.',
              ne: 'इन्धन त गाडीकै कार्डबाट तिरिन्छ, अनि झन्डै खाली गाडीमा तेल भरिदिँदा अर्को महिनाको बिलमा ५ युरो छुट पाइन्छ।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Was müssen Nutzerinnen und Nutzer tun, wenn sie vor Fahrtbeginn einen neuen Kratzer entdecken?',
            options: [
              { key: 'a', label: 'a', text: 'Den Schaden erst nach der Rückgabe kurz per E-Mail melden.' },
              { key: 'b', label: 'b', text: 'Sofort das Sicherheitspaket für 48 Euro pro Jahr dazubuchen.' },
              { key: 'c', label: 'c', text: 'Den Schaden vor dem Starten fotografieren und in der App melden.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Vorher-vs.-Nachher-Falle',
              en: 'Before-vs.-After Timing Trap',
              ne: 'सुरुअघि र पछि बीचको जाल',
            },
            evidence: 'Jeder neue Kratzer oder Schaden muss noch vor dem Starten des Motors fotografiert und über die App gemeldet werden – eine Meldung erst nach Fahrtende reicht nicht aus',
            explain: {
              en: 'Any new scratch must be photographed and reported in the app BEFORE starting the engine ("vor dem Starten des Motors"); reporting it after the trip is explicitly rejected.',
              ne: 'नयाँ कोतार वा क्षति इन्जिन सुरु गर्नुअगाडि नै ("vor dem Starten des Motors") फोटो खिचेर एपमा रिपोर्ट गर्नुपर्छ; पछि रिपोर्ट गरेर पुग्दैन।',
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
          'Sie achten seit einem Monat viel stärker auf Ihre Ausgaben, kaufen vieles Secondhand und teilen Geräte mit Nachbarn. Schreiben Sie Ihrem Freund Tobias eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Beschreiben Sie, wie Sie im Alltag konkret Geld sparen und welche Erfahrungen Sie damit machen.',
            en: 'Describe how you save money in daily life and what your experience has been so far.',
            ne: 'दैनिक जीवनमा कसरी पैसा बचत गर्दै हुनुहुन्छ र त्यसको अनुभव कस्तो भइरहेको छ लेख्नुहोस्।',
          },
          {
            de: 'Begründen Sie, warum Ihnen ein bewusster Umgang mit Geld gerade jetzt wichtig ist.',
            en: 'Explain why handling money carefully matters to you right now.',
            ne: 'अहिले पैसाको होसियारीपूर्वक प्रयोग गर्नु तपाईंलाई किन महत्त्वपूर्ण छ कारण दिनुहोस्।',
          },
          {
            de: 'Schlagen Sie Tobias vor, am Samstag gemeinsam über einen großen Flohmarkt zu gehen.',
            en: 'Suggest going to a big flea market together with Tobias on Saturday.',
            ne: 'शनिबार सँगै ठूलो सेकेन्डह्यान्ड बजार (फ्लोमार्केट) घुम्न जाने प्रस्ताव राख्नुहोस्।',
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
            en: 'Logical paragraph split with natural B1 connectors (außerdem, statt … zu, weil, deshalb).',
            ne: 'स्पष्ट अनुच्छेद र स्वाभाविक B1 जोड्ने शब्द (außerdem, statt … zu, weil) को प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Concrete money and saving words (Haushaltsbuch, Ausgabe, Secondhand, teilen, Flohmarkt) instead of repeating "gut/billig".',
            ne: '"gut/billig" दोहोर्‍याउनुको सट्टा सान्दर्भिक शब्द (Haushaltsbuch, Ausgabe, Secondhand, Flohmarkt)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate verb-final word order in subordinate clauses, clean infinitive clauses ("statt … zu"), and clear invitation.',
            ne: 'सहायक वाक्यको अन्त्यमा क्रिया, शुद्ध "statt … zu" प्रयोग र स्पष्ट निमन्त्रणा वाक्य।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Lieber Tobias,

ich muss dir unbedingt erzählen, wie gut ich seit letztem Monat mit meinem Geld auskomme! Ich notiere jetzt jede Ausgabe in einem kleinen Haushaltsbuch und kaufe Kleidung sowie Küchensachen meistens Secondhand. Außerdem teile ich mir mit meiner Nachbarin eine Bohrmaschine, statt teure Geräte selbst zu kaufen – das klappt überraschend problemlos.

Gerade jetzt ist mir das Sparen besonders wichtig, weil ich im Sommer meine Familie in Nepal besuchen möchte und Flugtickets leider sehr teuer sind.

Hast du am Samstag um zehn Uhr Lust, mit mir über den großen Flohmarkt am Hafen zu bummeln?

Liebe Grüße
Lakshmi`,
          marks: [
            ['Lieber Tobias,', 'clue'],
            ['Ich notiere jetzt jede Ausgabe in einem kleinen Haushaltsbuch und kaufe Kleidung sowie Küchensachen meistens Secondhand. Außerdem teile ich mir mit meiner Nachbarin eine Bohrmaschine, statt teure Geräte selbst zu kaufen', 'answer'],
            ['weil ich im Sommer meine Familie in Nepal besuchen möchte und Flugtickets leider sehr teuer sind.', 'answer'],
            ['Hast du am Samstag um zehn Uhr Lust, mit mir über den großen Flohmarkt am Hafen zu bummeln?', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 97 words: hits every bullet with concrete habits and real experience, keeps natural warm du-register, uses clean verb-final word order ("wie gut ich … auskomme", "weil … teuer sind") plus "statt … zu", and names an exact Saturday time and place.',
            ne: '९७ शब्दमा पूरा ४०/४० अंक: तीनै बुँदा ठोस उदाहरण र अनुभवसहित समेटिएको छ, साथीसँगको शैली मिलेको छ, "weil" र "statt … zu" को व्याकरण शुद्ध छ र शनिबारको निश्चित समय-स्थानसहित निमन्त्रणा छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Tobias,

wie geht es dir? Ich spare jetzt jeden Monat viel Geld, weil ich gehe nicht mehr oft in teure Läden. Secondhand ist sehr gut und billig. Ich will Geld sparen, weil ich brauche Geld für mein Studium und später für eine Reise. Es macht auch Spaß.

Kommst du am Wochenende mit mir auf einen Flohmarkt? Das wäre sehr schön.

Tschüss
Lakshmi`,
          marks: [
            ['weil ich gehe nicht mehr oft', 'trap'],
            ['Secondhand ist sehr gut und billig.', 'trap'],
            ['weil ich brauche Geld', 'trap'],
            ['am Wochenende mit mir auf einen Flohmarkt?', 'clue'],
          ],
          why: {
            en: 'Drops to 26/40 (63 words): omits sharing items with neighbors and concrete saving habits, repeats basic words ("sehr gut", "billig"), puts the verb in position 2 twice after "weil" ("weil ich gehe", "weil ich brauche"), and says "am Wochenende" instead of Saturday.',
            ne: '६३ शब्दमा २६/४० अंक: छिमेकीसँग सामान बाँड्ने कुरा र ठोस अनुभव छुटेको छ, साधारण शब्द दोहोरिएका छन्, "weil" पछि क्रिया अन्त्यमा नगएको गल्ती दुईपटक छ र शनिबारको निश्चित समय छैन।',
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
          'In einem Online-Verbraucherforum wird das Thema diskutiert: „Bargeld abschaffen – sollte man in Zukunft nur noch mit Karte oder Smartphone bezahlen?“. Sie lesen folgenden Beitrag von Markus: „Mit Karte oder Smartphone geht an der Kasse alles viel schneller, und man muss keine schweren Münzen mehr mit sich herumtragen. Deshalb brauchen wir bald gar kein Bargeld mehr.“ Schreiben Sie nun Ihre eigene Meinung ins Forum (circa 80 Wörter):',
        bullets: [
          {
            de: 'Gehen Sie kurz auf Markus’ Beitrag ein.',
            en: 'Briefly react to Markus’s post.',
            ne: 'मार्कुसको विचारमा छोटो प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Sagen Sie klar Ihre eigene Meinung zur Abschaffung von Bargeld.',
            en: 'State your own clear view on abolishing cash.',
            ne: 'नगद हटाउने विषयमा आफ्नो स्पष्ट मत राख्नुहोस्।',
          },
          {
            de: 'Begründen Sie Ihre Ansicht mit mindestens einem konkreten Beispiel aus dem Alltag.',
            en: 'Support your view with at least one concrete everyday example.',
            ne: 'दैनिक जीवनको कम्तीमा एउटा ठोस उदाहरणसहित आफ्नो तर्क दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Direct reply to Markus, clear stance, concrete everyday example, ~80 words, no letter greeting needed.',
            ne: 'मार्कुसको कुरामा सीधा प्रतिक्रिया, स्पष्ट मत, ठोस उदाहरण र करिब ८० शब्द (चिठीको सुरुवात चाहिँदैन)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Smooth argument flow with contrast and reason links (zwar … Trotzdem, Meiner Meinung nach, Außerdem, Deshalb).',
            ne: '"zwar … Trotzdem", "Meiner Meinung nach", "Außerdem" बाट स्पष्ट तर्क प्रवाह।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Accurate B1 money vocabulary (abschaffen, Ausgaben kontrollieren, Budget, Stromausfall, Zahlungsmittel) without copying Markus.',
            ne: 'मार्कुसको वाक्य नक्कल नगरी उपयुक्त B1 शब्द (abschaffen, kontrollieren, Stromausfall, Zahlungsmittel)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Clean subordinate clauses ("dass", "Wenn", "wie viel"), infinitive with "zu", and accurate verb placement.',
            ne: 'शुद्ध सहायक वाक्य ("dass", "Wenn", "wie viel"), "zu"-वाक्य र सही क्रिया स्थान।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Markus hat zwar recht, dass das Bezahlen mit Karte oder Smartphone an der Kasse oft schneller geht. Trotzdem bin ich klar dagegen, Bargeld komplett abzuschaffen.

Meiner Meinung nach hilft Bargeld vielen Menschen im Alltag enorm dabei, die eigenen Ausgaben besser zu kontrollieren. Wenn ich zum Beispiel am Wochenanfang ein festes Budget in Scheinen abhebe, merke ich sofort, wie viel Geld noch übrig ist.

Außerdem funktioniert Bargeld auch dann zuverlässig, wenn es einen Stromausfall oder technische Störungen gibt. Deshalb sollten Münzen und Scheine neben digitalen Zahlungsmitteln unbedingt erhalten bleiben.`,
          marks: [
            ['Markus hat zwar recht, dass', 'answer'],
            ['Trotzdem bin ich klar dagegen, Bargeld komplett abzuschaffen.', 'answer'],
            ['Wenn ich zum Beispiel am Wochenanfang ein festes Budget in Scheinen abhebe, merke ich sofort, wie viel Geld noch übrig ist.', 'answer'],
            ['wenn es einen Stromausfall oder technische Störungen gibt.', 'clue'],
            ['Deshalb sollten Münzen und Scheine neben digitalen Zahlungsmitteln unbedingt erhalten bleiben.', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 88 words: replies directly to Markus using "zwar … Trotzdem", states an unmistakable stance, backs it up with two vivid everyday examples (weekly cash budget + power outages), and avoids unnecessary email greetings.',
            ne: '८८ शब्दमा पूरा ४०/४० अंक: मार्कुसको भनाइमा "zwar … Trotzdem" बाट प्रतिक्रिया दिई स्पष्ट मत, साप्ताहिक नगद बजेट र बत्ती जाँदाको ठोस उदाहरण अनि शुद्ध व्याकरण प्रस्तुत छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo zusammen,

ich finde dieses Thema sehr interessant und wichtig für alle. Mit Karte zahlen ist sehr gut und modern, aber Bargeld ist auch gut im Geschäft. Viele ältere Menschen zahlen gern bar, weil sie haben Angst vor Technik. Ich zahle manchmal mit Karte und manchmal mit Bargeld. Beides hat gute Seiten und schlechte Seiten. Man muss das selbst entscheiden.

Viele Grüße`,
          marks: [
            ['Hallo zusammen,', 'trap'],
            ['ist sehr gut und modern, aber Bargeld ist auch gut', 'trap'],
            ['weil sie haben Angst vor Technik.', 'trap'],
            ['Beides hat gute Seiten und schlechte Seiten.', 'trap'],
          ],
          why: {
            en: 'Only 26/40 (62 words): never mentions Markus, adds email greeting/closing that don’t fit a forum post, gives no clear stance ("ist gut … ist auch gut"), and puts the verb in position 2 after "weil" ("weil sie haben").',
            ne: '६२ शब्दमा २६/४० अंक: मार्कुसको नाम र भनाइमा प्रतिक्रिया छैन, फोरममा नचाहिने चिठीको सुरुवात-अन्त्य राखिएको छ, स्पष्ट मत छैन र "weil sie haben" मा क्रियाको स्थान गलत छ।',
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
          'Laut Ihrem letzten Kontoauszug bei der Südwest-Bank wurde überraschend eine monatliche Kontoführungsgebühr von 6,90 Euro von Ihrem Konto abgebucht, obwohl Ihr Studentenkonto eigentlich kostenlos ist. Schreiben Sie eine kurze formelle E-Mail an Ihre Bankberaterin Frau Bergmann (circa 40 Wörter):',
        bullets: [
          {
            de: 'Erklären Sie kurz das Problem mit der abgebuchten Gebühr.',
            en: 'Briefly explain the problem with the charged fee.',
            ne: 'काटिएको शुल्कबारे समस्या छोटकरीमा बताउनुहोस्।',
          },
          {
            de: 'Bitten Sie höflich um Prüfung und Rückerstattung des Betrags.',
            en: 'Politely ask her to check the issue and refund the amount.',
            ne: 'यो जाँच गरेर पैसा फिर्ता गरिदिन विनम्र अनुरोध गर्नुहोस्।',
          },
          {
            de: 'Weisen Sie darauf hin, dass Ihre aktuelle Studienbescheinigung im Anhang ist.',
            en: 'Point out that your current student enrollment certificate is attached.',
            ne: 'हालको विद्यार्थी प्रमाणपत्र इमेलको एट्याचमेन्टमा पठाएको जानकारी दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 points covered cleanly with exact formal greeting ("Sehr geehrte Frau …") and closing ("Mit freundlichen Grüßen" + full name).',
            ne: 'तीनै बुँदा स्पष्ट पूरा, सही औपचारिक सुरुवात-अन्त्य र पूरा नाम।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Concise, polite two-paragraph business email around 45–55 words.',
            ne: '४५–५५ शब्दभित्र छरितो र शिष्ट औपचारिक इमेल।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Accurate banking terms (Kontoauszug, Kontoführungsgebühr, prüfen, zurückerstatten, im Anhang) without casual tone.',
            ne: 'उपयुक्त बैंकिङ शब्द (Kontoauszug, Kontoführungsgebühr, zurückerstatten, im Anhang)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Clean passive ("wurden … abgebucht"), "obwohl"-clause with verb at end, polite Konjunktiv II ("Könnten Sie …"), capitalized "Sie".',
            ne: 'शुद्ध Passiv, अन्त्यमा क्रिया भएको "obwohl"-वाक्य, विनम्र "Könnten Sie …" र ठूलो अक्षरको "Sie"।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrte Frau Bergmann,

laut meinem letzten Kontoauszug wurden 6,90 Euro Kontoführungsgebühr abgebucht, obwohl mein Studentenkonto kostenlos sein sollte.

Könnten Sie diesen Fehler bitte kurz prüfen und mir den Betrag zurückerstatten? Meine aktuelle Studienbescheinigung für dieses Semester finden Sie im Anhang dieser E-Mail.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrte Frau Bergmann,', 'clue'],
            ['wurden 6,90 Euro Kontoführungsgebühr abgebucht, obwohl mein Studentenkonto kostenlos sein sollte.', 'answer'],
            ['Könnten Sie diesen Fehler bitte kurz prüfen und mir den Betrag zurückerstatten?', 'answer'],
            ['Meine aktuelle Studienbescheinigung für dieses Semester finden Sie im Anhang dieser E-Mail.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Spotless 20/20 in 48 words: exact formal Sie-register, accurate Passiv + "obwohl" clause, soft Konjunktiv II request ("Könnten Sie … prüfen und … zurückerstatten?"), clear attachment note, and full signature.',
            ne: '४८ शब्दमा पूरा २०/२० अंक: सही औपचारिक शैली, शुद्ध Passiv र "obwohl" वाक्य, "Könnten Sie …?" को विनम्र अनुरोध, एट्याचमेन्टको स्पष्ट जानकारी र पूरा नाम छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Frau Bergmann,

Ihre Bank hat 6,90 Euro von meinem Konto genommen, weil das ist falsch! Ich bin noch Studentin und will keine Gebühren zahlen. Bitte überweisen Sie mir das Geld schnell zurück!

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Bergmann,', 'trap'],
            ['weil das ist falsch!', 'trap'],
            ['Bitte überweisen Sie mir das Geld schnell zurück!', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 13/20 (36 words): "Hallo" and "Viele Grüße" break formal register, skips bullet 3 (attached student certificate) completely, sounds pushy with exclamation marks, and gets verb order wrong after "weil".',
            ne: '३६ शब्दमा १३/२० अंक: "Hallo" र "Viele Grüße" औपचारिक शैलीमा मिल्दैन, तेस्रो बुँदा (प्रमाणपत्र एट्याचमेन्ट) पूरै छुटेको छ, आदेशजस्तो शैली छ र "weil das ist" मा क्रियाको क्रम गलत छ।',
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
        promptTitle: 'Einen Info-Abend „Günstig leben in Deutschland“ für neue Studierende organisieren',
        directionsDe:
          'Zu Beginn des Semesters ziehen viele neue internationale Studierende in Ihr Wohnheim. Sie und Ihr Partner / Ihre Partnerin möchten einen praktischen Info-Abend zum Thema „Günstig leben & richtig sparen“ organisieren. Planen Sie gemeinsam alle vier Punkte und treffen Sie klare Absprachen:',
        cards: [
          {
            head: 'Wann & wo?',
            prompt: 'An welchem Abend und in welchem Raum soll der Info-Abend stattfinden?',
            cue: 'Stichwort: Donnerstag 18:30 Uhr · Gemeinschaftsraum Erdgeschoss',
          },
          {
            head: 'Welche Themen?',
            prompt: 'Welche praktischen Geldtipps sind für Neuankömmlinge am wichtigsten?',
            cue: 'Stichwort: kostenloses Girokonto, Haftpflicht, Secondhand-Läden',
          },
          {
            head: 'Wer bereitet was vor?',
            prompt: 'Wie teilen Sie die kurzen Beiträge und eine Checkliste untereinander auf?',
            cue: 'Stichwort: Bank/Versicherung vs. Sparen/Flohmärkte + Handout',
          },
          {
            head: 'Kosten & Getränke?',
            prompt: 'Wie gestalten Sie den Abend gemütlich, ohne viel Geld auszugeben?',
            cue: 'Stichwort: kostenloser Eintritt · selbst gekochter Tee & Gebäck',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super, dass wir den Info-Abend für die neuen Studierenden im Wohnheim planen. Sollen wir das Treffen am Samstagvormittag um neun Uhr in einem Café in der Innenstadt machen?',
            en: 'Hi Lakshmi! Great that we’re planning the info evening for the new students in the dorm. Should we hold it Saturday morning at 9:00 in a downtown café?',
            ne: 'हाई लक्ष्मी! होस्टेलका नयाँ विद्यार्थीका लागि जानकारी साँझ योजना बनाउनु गजबको कुरा हो। शनिबार बिहान ९ बजे सहरको कुनै क्याफेमा राख्ने हो?',
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Stimmt, Donnerstagabend im Wohnheim ist viel praktischer und kostet nichts! Welche Themen sollten wir ansprechen? Ich dachte, wir reden vor allem über Aktien und Geldanlage.',
            en: 'True, Thursday evening at the dorm is much more practical and costs nothing! What topics should we cover? I thought we could talk mainly about stocks and investing.',
            ne: 'हो त, बिहीबार साँझ होस्टेलमै गर्दा सजिलो र निःशुल्क हुन्छ! अनि के-के विषय राख्ने? सेयर बजार र लगानीबारे मुख्य कुरा गरौँ कि भन्ने सोचेको थिएँ।',
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Da hast du völlig recht – zuerst brauchen alle echte Alltagstipps. Wie teilen wir die Vorbereitung auf, und was machen wir mit Getränken und Snacks?',
            en: 'You’re completely right — first everyone needs real everyday tips. How should we split the prep, and what about drinks and snacks?',
            ne: 'तिमीले ठीक भन्यौ — पहिले त दैनिक जीवनका व्यावहारिक टिप्स चाहिन्छ। तयारी कसरी बाँड्ने अनि चिया-खाजाको के व्यवस्था गर्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super, dass wir den Info-Abend für die neuen Studierenden im Wohnheim planen. Sollen wir das Treffen am Samstagvormittag um neun Uhr in einem Café in der Innenstadt machen?',
            marks: [
              ['Samstagvormittag um neun Uhr', 'trap'],
              ['in einem Café in der Innenstadt', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Janek! Samstag um neun schlafen die meisten Studierenden bestimmt noch aus, und im Café müsste jeder etwas Teures bestellen – das passt ja gar nicht zu einem Spar-Abend. Wie wäre es stattdessen am Donnerstag um achtzehn Uhr dreißig im Gemeinschaftsraum im Erdgeschoss? Der Raum ist kostenlos und alle wohnen direkt im Haus.',
            marks: [
              ['passt ja gar nicht zu einem Spar-Abend', 'clue'],
              ['am Donnerstag um achtzehn Uhr dreißig im Gemeinschaftsraum im Erdgeschoss', 'answer'],
              ['Der Raum ist kostenlos', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Gutes Argument, Donnerstag im Gemeinschaftsraum ist perfekt! Ich dachte, wir könnten inhaltlich vor allem über Aktien und langfristige Geldanlage sprechen. Was meinst du?',
            marks: [
              ['vor allem über Aktien', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Für jemanden, der gerade erst nach Deutschland gekommen ist, sind Aktien am Anfang glaube ich noch zu weit weg. Ich fände es viel hilfreicher, wenn wir drei konkrete Alltagsthemen erklären: erstens gebührenfreie Studentenkonten, zweitens warum eine günstige private Haftpflichtversicherung so wichtig ist, und drittens gute Secondhand-Läden, Flohmärkte und Lebensmittel-Spar-Apps im Viertel.',
            marks: [
              ['Ich fände es viel hilfreicher, wenn', 'clue'],
              ['gebührenfreie Studentenkonten', 'answer'],
              ['günstige private Haftpflichtversicherung', 'answer'],
              ['Secondhand-Läden, Flohmärkte und Lebensmittel-Spar-Apps', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Stimmt, damit sparen die Neuen sofort echtes Geld! Wie teilen wir die Arbeit auf und was bieten wir zu trinken an?',
            marks: [
              ['teilen wir die Arbeit auf', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich kann gern den Teil zu Secondhand-Adressen, Flohmärkten und Haushaltsbuch übernehmen und eine kurze Ein-Seiten-Checkliste ausdrucken. Könntest du die Infos zu kostenlosen Bankkonten und Versicherungen vorstellen und das Plakat im Hausflur aufhängen? Für die gemütliche Stimmung koche ich zwei große Kannen Tee, und du bringst einfach günstige Kekse vom Discounter mit. Passt das für dich?',
            marks: [
              ['Secondhand-Adressen, Flohmärkten und Haushaltsbuch übernehmen', 'answer'],
              ['Könntest du die Infos zu kostenlosen Bankkonten und Versicherungen vorstellen', 'clue'],
              ['zwei große Kannen Tee', 'answer'],
              ['Passt das für dich?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Examiners look for active back-and-forth: politely reject Janek’s café/Saturday and stocks ideas with clear reasons, offer practical alternatives, and close by assigning exact tasks to both partners.',
          ne: 'परीक्षकले साँचो संवाद हेर्छन्: यानेकको क्याफे र सेयर बजारको प्रस्तावलाई शिष्ट कारणसहित बदलेर व्यावहारिक विकल्प दिनुहोस् र अन्त्यमा दुवैको काम स्पष्ट बाँड्नुहोस्।',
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
        promptTitle: 'Mit Bargeld oder bargeldlos bezahlen – was ist besser?',
        directionsDe:
          'Bereiten Sie in 15 Minuten eine kurze Präsentation (ca. 3 Minuten) mithilfe der fünf Folien vor. Notieren Sie nur Stichwörter und sprechen Sie im Prüfungsgespräch möglichst frei zu Ihrem Partner und den Prüfenden.',
        cards: [
          {
            head: 'Thema & Struktur',
            prompt: 'Stellen Sie Ihr Thema vor und nennen Sie kurz die Schritte Ihrer Präsentation.',
            cue: 'Begrüßung · Bar vs. Karte/Handy · Gliederung',
          },
          {
            head: 'Persönliche Erfahrung',
            prompt: 'Wie bezahlen Sie selbst im Alltag beim Einkaufen, im Café oder unterwegs?',
            cue: 'Supermarkt mit Karte · Wochenbudget in bar für Bäcker & Snacks',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Wie bezahlen die Menschen meistens in Ihrem Heimatland Nepal?',
            cue: 'Kathmandu: QR-Code-Apps (eSewa, Fonepay) · Märkte & Land: Bargeld',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Welche wichtigen Vor- und Nachteile haben Bargeld und bargeldloses Bezahlen?',
            cue: 'Karte/App: schnell & bequem · Bar: Ausgabenkontrolle & ohne Strom',
          },
          {
            head: 'Meinung & Abschluss',
            prompt: 'Fassen Sie Ihre persönliche Meinung zusammen, bedanken Sie sich und laden Sie zu Fragen ein.',
            cue: 'Wahlfreiheit behalten · Dank · „Haben Sie noch Fragen?“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Wir kommen nun zu Teil zwei der Prüfung. Frau Shrestha, bitte beginnen Sie mit Ihrer Präsentation. Sie haben etwa drei Minuten Zeit.',
            en: 'We now come to Part 2 of the exam. Ms. Shrestha, please begin your presentation. You have about three minutes.',
            ne: 'अब हामी परीक्षाको भाग २ मा आयौँ। सुश्री श्रेष्ठ, कृपया आफ्नो प्रस्तुति सुरु गर्नुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Nutzen Sie Ihre Notizen gern als Stütze, aber sprechen Sie bitte möglichst frei. Bitte schön!',
            en: 'Feel free to use your notes as support, but please speak as freely as possible. Go ahead!',
            ne: 'आफ्नो नोटलाई सहाराको रूपमा हेर्नुहोस्, तर सकेसम्म खुलेर बोल्नुहोस्। सुरु गर्नुहोस्!',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Ich möchte heute über das Thema „Mit Bargeld oder bargeldlos bezahlen – was ist besser?“ sprechen. Zuerst berichte ich kurz von meinen eigenen Erfahrungen im Alltag. Danach erzähle ich, wie man in meinem Heimatland Nepal meistens bezahlt, vergleiche die wichtigsten Vor- und Nachteile und sage zum Schluss meine persönliche Meinung.',
            marks: [
              ['Ich möchte heute über das Thema', 'clue'],
              ['Zuerst berichte ich', 'clue'],
              ['Heimatland Nepal', 'answer'],
              ['zum Schluss meine persönliche Meinung.', 'clue'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Was meine persönlichen Erfahrungen betrifft, nutze ich hier in Deutschland bewusst beides. Im großen Supermarkt oder beim Fahrkartenkauf zahle ich fast immer kontaktlos mit der Bankkarte, weil es schnell geht und ich die Beträge direkt in meiner Banking-App sehe. Gleichzeitig hebe ich mir jede Woche ein festes Bargeld-Budget für Bäckereien, Cafés und kleine Ausgaben ab, damit ich nicht unbemerkt zu viel ausgebe.',
            marks: [
              ['Was meine persönlichen Erfahrungen betrifft,', 'clue'],
              ['Im großen Supermarkt oder beim Fahrkartenkauf zahle ich fast immer kontaktlos mit der Bankkarte', 'answer'],
              ['hebe ich mir jede Woche ein festes Bargeld-Budget', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal hat sich das Bezahlen in den letzten Jahren rasant verändert. In größeren Städten wie Kathmandu oder Pokhara bezahlen vor allem junge Leute heute fast überall blitzschnell per Smartphone und QR-Code – über Apps wie eSewa oder Fonepay, sogar im kleinen Teeladen oder im Taxi! Auf traditionellen Wochenmärkten und in ländlichen Bergregionen mit schwachem Handynetz bleibt Bargeld aber weiterhin unverzichtbar.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['In größeren Städten wie Kathmandu oder Pokhara bezahlen vor allem junge Leute heute fast überall blitzschnell per Smartphone und QR-Code', 'answer'],
              ['in ländlichen Bergregionen mit schwachem Handynetz bleibt Bargeld aber weiterhin unverzichtbar.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Beide Methoden haben deutliche Vor- und Nachteile. Ein großer Vorteil beim bargeldlosen Bezahlen ist, dass man nicht nach passendem Kleingeld suchen muss und alle Ausgaben digital nachvollziehen kann. Andererseits verliert man durch schnelles Tippen leicht das Gefühl für Geld, und bei einem Stromausfall oder einer Netzstörung streikt das Lesegerät. Bargeld bietet dagegen volle Kostenkontrolle und schützt die Privatsphäre, allerdings kann man Scheine leichter verlieren und in kleinen Läden nervt manchmal das Zählen.',
            marks: [
              ['Ein großer Vorteil beim bargeldlosen Bezahlen ist,', 'clue'],
              ['alle Ausgaben digital nachvollziehen kann', 'answer'],
              ['bei einem Stromausfall oder einer Netzstörung streikt das Lesegerät', 'answer'],
              ['volle Kostenkontrolle und schützt die Privatsphäre', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach sollten wir auf keinen Fall eine der beiden Möglichkeiten abschaffen. Am besten ist echte Wahlfreiheit: Wer schnell digital zahlen möchte, sollte das überall ohne Mindestbetrag tun können, und wer lieber bar bezahlt, muss ebenfalls willkommen sein. Damit bin ich am Ende meiner Präsentation. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
            marks: [
              ['Meiner Meinung nach sollten wir auf keinen Fall eine der beiden Möglichkeiten abschaffen.', 'answer'],
              ['echte Wahlfreiheit', 'answer'],
              ['Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Keep each slide tight (~35 seconds each) and use explicit transitions ("Was meine persönlichen Erfahrungen betrifft…", "In meinem Heimatland Nepal…", "Andererseits…"). Real-world detail on Nepal’s QR apps makes Slide 3 stand out naturally.',
          ne: 'हरेक स्लाइडमा करिब ३५ सेकेन्डको सन्तुलन राख्नुहोस् र स्लाइड बदल्दा स्पष्ट जोड्ने वाक्य प्रयोग गर्नुहोस्। नेपालको QR-Code एप र ग्रामीण क्षेत्रको वास्तविक उदाहरणले प्रस्तुति जीवन्त बनाउँछ।',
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
        promptTitle: 'Auf Fragen antworten, Rückmeldung geben und nachfragen',
        directionsDe:
          'Nach Ihrer Präsentation reagieren Sie spontan auf Rückfragen Ihres Partners und der Prüfenden. Danach geben Sie eine kurze, konkrete Rückmeldung zum Vortrag Ihres Partners (Thema: „Dinge ausleihen statt kaufen – lohnt sich die Sharing Economy?“) und stellen eine passende Frage.',
        cards: [
          {
            head: '1. Spontan auf Fragen antworten',
            prompt: 'Beantworten Sie die Fragen Ihres Partners und der Prüfenden direkt und mit einem kurzen Grund oder Beispiel.',
            cue: '„Vielen Dank für deine Frage! Ja, mich hat wirklich überrascht, dass …“',
          },
          {
            head: '2. Feedback & Rückfrage geben',
            prompt: 'Loben Sie ein konkretes Detail aus dem Vortrag Ihres Partners und stellen Sie eine interessierte Anschlussfrage.',
            cue: '„Deine Präsentation fand ich sehr klar, besonders … Mich würde noch interessieren: …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Danke für deinen spannenden Vortrag, Lakshmi! Besonders interessant fand ich, dass man in Kathmandu sogar im kleinen Teeladen per QR-Code zahlt. Hat es dich überrascht, dass man in Deutschland noch so oft „Nur Barzahlung“ sieht?',
            en: 'Thanks for your engaging talk, Lakshmi! I found it really interesting that people in Kathmandu even pay by QR code at small tea shops. Did it surprise you to still see "Cash Only" so often in Germany?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद लक्ष्मी! काठमाडौँको सानो चिया पसलमा समेत QR-Code चल्छ भन्ने कुरा एकदम रमाइलो लाग्यो। जर्मनीमा अझै धेरै ठाउँमा "नगद मात्र" लेखेको देख्दा तिमीलाई अचम्म लाग्यो?',
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Vielen Dank! Frau Shrestha, glauben Sie, dass in Deutschland in fünfzehn Jahren überhaupt noch jemand mit Münzen und Scheinen bezahlt?',
            en: 'Thank you! Ms. Shrestha, do you think anyone in Germany will still pay with coins and bills in fifteen years?',
            ne: 'धन्यवाद! सुश्री श्रेष्ठ, के तपाईंलाई लाग्छ कि १५ वर्षपछि पनि जर्मनीमा कोही सिक्का र नोटले पैसा तिर्नेछ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Danke für deinen spannenden Vortrag, Lakshmi! Besonders interessant fand ich, dass man in Kathmandu sogar im kleinen Teeladen per QR-Code zahlt. Hat es dich überrascht, dass man in Deutschland noch so oft „Nur Barzahlung“ sieht?',
            marks: [
              ['Hat es dich überrascht, dass man in Deutschland noch so oft „Nur Barzahlung“ sieht?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Danke für dein freundliches Feedback, Janek! Ja, das hat mich am Anfang tatsächlich sehr überrascht! In den ersten Wochen stand ich zweimal beim Bäcker und einmal im Imbiss ohne Bargeld da und musste ganz schön improvisieren. Inzwischen habe ich immer einen kleinen Zwanzig-Euro-Schein als Reserve in der Tasche, und ich verstehe auch besser, warum vielen Deutschen Datenschutz dabei so wichtig ist.',
            marks: [
              ['Danke für dein freundliches Feedback', 'clue'],
              ['das hat mich am Anfang tatsächlich sehr überrascht', 'answer'],
              ['immer einen kleinen Zwanzig-Euro-Schein als Reserve', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Und zu Ihrer Frage, Herr Prüfer: Ich glaube schon, dass digitale Zahlungen in fünfzehn Jahren noch viel weiter verbreitet sind als heute. Trotzdem wird Bargeld meiner Meinung nach nicht völlig verschwinden – gerade für kleine Beträge auf Flohmärkten, als Taschengeld für Kinder oder als sichere Notfallreserve werden viele Menschen weiterhin Scheine und Münzen schätzen.',
            marks: [
              ['Trotzdem wird Bargeld meiner Meinung nach nicht völlig verschwinden', 'answer'],
              ['auf Flohmärkten, als Taschengeld für Kinder oder als sichere Notfallreserve', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Janek, deinen Vortrag über die Sharing Economy fand ich übrigens richtig anschaulich! Besonders gut hat mir dein Beispiel mit der Werkzeug-Bibliothek gefallen, weil man eine Bohrmaschine im ganzen Jahr ja wirklich nur ein paar Minuten braucht. Mich würde noch interessieren: Würdest du über so eine Plattform auch teure Sachen wie eine Kamera oder ein Fahrrad mit Fremden teilen, oder hättest du Sorge wegen möglicher Schäden?',
            marks: [
              ['richtig anschaulich', 'clue'],
              ['Besonders gut hat mir dein Beispiel mit der Werkzeug-Bibliothek gefallen', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['Würdest du über so eine Plattform auch teure Sachen wie eine Kamera oder ein Fahrrad mit Fremden teilen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Skip flat praise like "Dein Vortrag war schön." Name one specific detail from your partner’s talk ("dein Beispiel mit der Werkzeug-Bibliothek"), explain briefly why you liked it, and end with an open follow-up question.',
          ne: '"Dein Vortrag war schön" जस्तो सामान्य तारिफ मात्र नगर्नुहोस्। साथीको प्रस्तुतिको एउटा ठोस उदाहरण उल्लेख गरेर किन मन पर्‍यो भन्नुहोस् र अन्त्यमा खुला प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_12
