// Goethe-Zertifikat B1 — Complete Official-Length Examination (Übungssatz 20 · Konsum, Secondhand & Reparieren).
// 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen — 100% original exam-calibrated B1 German.

export const MOCK_B1_20 = {
  id: 'b1-20',
  level: 'b1',
  title: 'Übungssatz 20 · Konsum, Secondhand & Reparieren',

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
          'Sie hören nun fünf kurze Alltags- und Ansagetexte rund um Flohmarkt, Secondhand und Reparieren. Jeder Text wird zweimal abgespielt. Lösen Sie zu jedem Text zwei Aufgaben: Entscheiden Sie zuerst, ob die Aussage richtig oder falsch ist, und wählen Sie danach die passende Lösung (a, b oder c).',
        beispiel: [
          {
            num: '0',
            format: 'rf',
            prompt: 'Der Nachbarschafts-Flohmarkt im Westpark findet trotz Bauarbeiten am Parkplatz statt.',
            answer: 'Richtig',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Wo können Verkäuferinnen und Verkäufer heute Morgen ihre Kisten abladen?',
            options: [
              { key: 'a', text: 'Direkt auf der großen Spielwiese.' },
              { key: 'b', text: 'In der kurzen Ladezone am Südeingang.' },
              { key: 'c', text: 'Im Parkhaus gegenüber dem Rathaus.' },
            ],
            answer: 'b',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Durchsage (Flohmarkt Hafenplatz)',
                gender: 'female',
                de: 'Liebe Besucherinnen und Besucher des Stadtteil-Flohmarkts am Hafenplatz, herzlich willkommen! Trotz der dunklen Wolken heute Morgen bleibt es laut Wetterdienst trocken, deshalb endet unser Markt nicht früher um vierzehn Uhr, sondern bleibt wie geplant bis siebzehn Uhr geöffnet.',
                marks: [
                  ['Flohmarkts am Hafenplatz', 'clue'],
                  ['endet unser Markt nicht früher um vierzehn Uhr, sondern bleibt wie geplant bis siebzehn Uhr geöffnet.', 'answer'],
                ],
              },
              {
                speaker: 'Durchsage (Flohmarkt Hafenplatz)',
                gender: 'female',
                de: 'Nur die Tische für gebrauchtes Kinderspielzeug wurden vorsichtshalber unter das überdachte Zelt in der Platzmitte verlegt. Wenn Sie etwas verloren haben, wenden Sie sich bitte an das blaue Informationszelt neben der Bühne.',
                marks: [
                  ['Tische für gebrauchtes Kinderspielzeug wurden vorsichtshalber unter das überdachte Zelt', 'trap'],
                  ['blaue Informationszelt neben der Bühne', 'trap'],
                ],
              },
              {
                speaker: 'Durchsage (Flohmarkt Hafenplatz)',
                gender: 'female',
                de: 'Und noch ein Hinweis zum Umweltschutz: Einwegbecher aus Pappe geben wir auf dem gesamten Gelände nicht aus. Für Kaffee oder Tee erhalten Sie gegen zwei Euro Pfand stabile Mehrwegbecher am roten Bäckereistand direkt am Haupteingang. Viel Freude beim Stöbern!',
                marks: [
                  ['Einwegbecher aus Pappe geben wir auf dem gesamten Gelände nicht aus.', 'trap'],
                  ['gegen zwei Euro Pfand stabile Mehrwegbecher am roten Bäckereistand direkt am Haupteingang.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Der Flohmarkt am Hafenplatz schließt heute wegen des Wetters schon um 14:00 Uhr.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Uhrzeit-Verneinungs-Falle',
                  en: 'Negated-Early-Closing Trap',
                  ne: 'छिटो बन्द हुने भ्रमको जाल',
                },
                evidence: 'deshalb endet unser Markt nicht früher um vierzehn Uhr, sondern bleibt wie geplant bis siebzehn Uhr geöffnet.',
                explain: {
                  en: 'Even though dark clouds appeared, the forecast stays dry, so the market does NOT end at 14:00 and stays open until 17:00 as planned.',
                  ne: 'बिहान बादल लागे पनि पानी नपर्ने भएकाले बजार २ बजे बन्द हुँदैन, पहिलेकै योजनाअनुसार बेलुका ५ बजेसम्म खुला रहन्छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wo bekommen die Gäste Mehrwegbecher für Kaffee oder Tee?',
                options: [
                  { key: 'a', label: 'a', text: 'Am blauen Informationszelt neben der Bühne.' },
                  { key: 'b', label: 'b', text: 'Am roten Bäckereistand direkt am Haupteingang.' },
                  { key: 'c', label: 'c', text: 'Kostenlos an jedem Spielzeugstand in der Platzmitte.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Stand-Verwechslungs-Falle',
                  en: 'Booth-Swap Trap',
                  ne: 'स्टल साट्ने जाल',
                },
                evidence: 'erhalten Sie gegen zwei Euro Pfand stabile Mehrwegbecher am roten Bäckereistand direkt am Haupteingang.',
                explain: {
                  en: 'Reusable cups (with a 2-Euro deposit) are given out at the red bakery stand right by the main entrance. The blue info tent is for lost items, and paper cups are not offered at all.',
                  ne: '२ युरो धरौटीमा पुनः प्रयोग हुने कप मुख्य गेटकै रातो बेकरी स्टलमा पाइन्छ। नीलो सूचना टेन्ट हराएको सामानका लागि मात्र हो।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Krol (Änderungsatelier)',
                gender: 'male',
                de: 'Guten Tag, Frau Sommer, hier spricht Marek Krol vom Änderungsatelier in der Gartenstraße. Sie hatten uns am Dienstag Ihren dunkelblauen Wintermantel wegen des kaputten Reißverschlusses gebracht.',
                marks: [
                  ['dunkelblauen Wintermantel wegen des kaputten Reißverschlusses', 'clue'],
                ],
              },
              {
                speaker: 'Herr Krol (Änderungsatelier)',
                gender: 'male',
                de: 'Ursprünglich dachte ich, wir müssten bis nächste Woche auf eine Ersatzlieferung warten, aber ich habe in unserem Lager genau den passenden Metallreißverschluss gefunden. Ihr Mantel ist also schon komplett fertig genäht und liegt ab sofort zur Abholung bereit.',
                marks: [
                  ['bis nächste Woche auf eine Ersatzlieferung warten', 'trap'],
                  ['Ihr Mantel ist also schon komplett fertig genäht und liegt ab sofort zur Abholung bereit.', 'answer'],
                ],
              },
              {
                speaker: 'Herr Krol (Änderungsatelier)',
                gender: 'male',
                de: 'Eine kleine Bitte noch vor Ihrem Besuch: Unser Kartenlesegerät hat heute leider eine technische Störung, und Rechnungen per Überweisung stellen wir nur für Geschäftskunden aus. Bringen Sie für die vierundzwanzig Euro Reparaturkosten deshalb bitte Bargeld mit. Bis bald!',
                marks: [
                  ['Kartenlesegerät hat heute leider eine technische Störung', 'trap'],
                  ['Rechnungen per Überweisung stellen wir nur für Geschäftskunden aus.', 'trap'],
                  ['Bringen Sie für die vierundzwanzig Euro Reparaturkosten deshalb bitte Bargeld mit.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Frau Sommer kann ihren reparierten Wintermantel schon jetzt abholen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Ursprüngliche-Annahme-Falle',
                  en: 'Initial-Delay vs. Ready-Now Trap',
                  ne: 'सुरुको ढिलाइ र अहिले तयार भएको फरक',
                },
                evidence: 'Ihr Mantel ist also schon komplett fertig genäht und liegt ab sofort zur Abholung bereit.',
                explain: {
                  en: 'At first Herr Krol thought he would have to wait for a spare zipper until next week, but he found one in stock and already finished the coat ("liegt ab sofort zur Abholung bereit").',
                  ne: 'सुरुमा अर्को हप्तासम्म कुर्नुपर्छ भन्ने लागेको थियो, तर पसलमै मिल्ने चेन भेटिएकाले कोट अहिले नै तयार छ र लिन आउन मिल्छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wie soll Frau Sommer die Reparatur heute bezahlen?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit Bankkarte direkt im Änderungsatelier.' },
                  { key: 'b', label: 'b', text: 'Per Überweisung nach einer schriftlichen Rechnung.' },
                  { key: 'c', label: 'c', text: 'Mit Bargeld bei der Abholung des Mantels.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zahlungsart-Ausschluss-Falle',
                  en: 'Payment-Method Exclusion Trap',
                  ne: 'भुक्तानी तरिका छुट्याउने जाल',
                },
                evidence: 'Bringen Sie für die vierundzwanzig Euro Reparaturkosten deshalb bitte Bargeld mit.',
                explain: {
                  en: 'The card terminal is broken today, and bank-transfer invoices are only for business clients, so she should bring 24 Euro in cash ("Bargeld").',
                  ne: 'कार्ड मेसिन आज बिग्रेको छ र बैंक ट्रान्सफर बिल व्यावसायिक ग्राहकलाई मात्र दिइन्छ, त्यसैले २४ युरो नगद (Bargeld) ल्याउन भनिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Hallo Dennis! Ich räum gerade meine Küche auf und will ein paar alte Romane und meinen kaputten Toaster ins kostenlose Tauschregal am Bürgerhaus stellen. Kommst du kurz mit?',
                marks: [
                  ['kaputten Toaster ins kostenlose Tauschregal am Bürgerhaus stellen', 'clue'],
                ],
              },
              {
                speaker: 'Dennis',
                gender: 'male',
                de: 'Deine Romane und saubere Tassen kannst du dort gern hineinlegen, aber stopp beim Toaster! Elektrogeräte darf man in das offene Tauschregal aus Sicherheitsgründen überhaupt nicht hineinstellen, schon gar nicht, wenn sie defekt sind.',
                marks: [
                  ['Deine Romane und saubere Tassen kannst du dort gern hineinlegen', 'trap'],
                  ['Elektrogeräte darf man in das offene Tauschregal aus Sicherheitsgründen überhaupt nicht hineinstellen', 'answer'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Oh, gut, dass du mir das sagst! Soll ich ihn dann einfach unten in unsere normale graue Mülltonne werfen?',
                marks: [
                  ['normale graue Mülltonne werfen', 'trap'],
                ],
              },
              {
                speaker: 'Dennis',
                gender: 'male',
                de: 'Bloß nicht in den Hausmüll! Bring den Toaster lieber am Donnerstagnachmittag ins Repair-Café im Jugendzentrum. Oft ist nur ein Kabel locker, und die Helfer dort reparieren ihn kostenlos mit dir zusammen.',
                marks: [
                  ['Bloß nicht in den Hausmüll!', 'trap'],
                  ['Bring den Toaster lieber am Donnerstagnachmittag ins Repair-Café im Jugendzentrum.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Miriam darf ihren defekten Toaster in das offene Tauschregal am Bürgerhaus legen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Erlaubt-vs.-Verboten-Falle',
                  en: 'Allowed vs. Banned Item Trap',
                  ne: 'राख्न मिल्ने र नमिल्ने सामानको जाल',
                },
                evidence: 'Elektrogeräte darf man in das offene Tauschregal aus Sicherheitsgründen überhaupt nicht hineinstellen',
                explain: {
                  en: 'Books and clean cups are fine, but Dennis stops her because electrical appliances are strictly forbidden in the open exchange shelf for safety reasons.',
                  ne: 'किताब र सफा कप राख्न मिल्छ, तर सुरक्षाका कारण विद्युतीय उपकरण त साटासाट दराजमा राख्नै पाइँदैन भनी डेनिसले रोक्छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was rät Dennis Miriam, mit dem kaputten Toaster zu tun?',
                options: [
                  { key: 'a', label: 'a', text: 'Ihn am Donnerstag im Repair-Café im Jugendzentrum prüfen zu lassen.' },
                  { key: 'b', label: 'b', text: 'Ihn vorsichtig in der normalen grauen Mülltonne zu entsorgen.' },
                  { key: 'c', label: 'c', text: 'Ihn gegen neue Romane im Bürgerhaus einzutauschen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verworfenes-Beispiel-Falle',
                  en: 'Rejected-Option Trap',
                  ne: 'अस्वीकार गरिएको विकल्पको जाल',
                },
                evidence: 'Bring den Toaster lieber am Donnerstagnachmittag ins Repair-Café im Jugendzentrum.',
                explain: {
                  en: 'Dennis warns her not to throw it in household waste ("Bloß nicht in den Hausmüll!") and recommends taking it to the youth center’s Repair-Café on Thursday afternoon.',
                  ne: 'डेनिसले घरको फोहोरमा नफाल्न भन्छन् र बिहीबार दिउँसो युवा केन्द्रको रिपेयर-क्याफेमा लैजान सल्लाह दिन्छन्।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Ein Tipp für alle, deren Kleiderschrank vor dem Herbst aus allen Nähten platzt: Am Samstag lädt die Stadtbibliothek zur großen Kleidertausch-Börse ein. Bei mir ist Organisatorin Sonja Brandt. Frau Brandt, braucht man dafür einen Bibliotheksausweis oder muss man Eintritt zahlen?',
                marks: [
                  ['Kleidertausch-Börse', 'clue'],
                  ['Bibliotheksausweis oder muss man Eintritt zahlen', 'trap'],
                ],
              },
              {
                speaker: 'Sonja Brandt',
                gender: 'female',
                de: 'Weder noch! Der Eintritt ist für alle völlig kostenlos, und ein Bibliotheksausweis ist ebenfalls nicht nötig. Jede Besucherin kann bis zu fünf frisch gewaschene Teile abgeben und sich dafür neue Lieblingssachen aussuchen.',
                marks: [
                  ['Der Eintritt ist für alle völlig kostenlos, und ein Bibliotheksausweis ist ebenfalls nicht nötig.', 'answer'],
                  ['bis zu fünf frisch gewaschene Teile', 'clue'],
                ],
              },
              {
                speaker: 'Sonja Brandt',
                gender: 'female',
                de: 'Dicke Wintermäntel, Jeans und Kinderjacken sind bei uns sehr gefragt. Aus Hygienegründen bitten wir aber um Verständnis: Unterwäsche, Socken sowie kaputte oder fleckige Kleidung nehmen wir an der Annahme grundsätzlich nicht an.',
                marks: [
                  ['Dicke Wintermäntel, Jeans und Kinderjacken sind bei uns sehr gefragt.', 'trap'],
                  ['Unterwäsche, Socken sowie kaputte oder fleckige Kleidung nehmen wir an der Annahme grundsätzlich nicht an.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Die Teilnahme an der Kleidertausch-Börse in der Stadtbibliothek ist kostenlos.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Weder-Noch-Bestätigung',
                  en: 'Neither-Nor Confirmation',
                  ne: '"Weder noch" बाट शुल्क नलाग्ने पुष्टि',
                },
                evidence: 'Der Eintritt ist für alle völlig kostenlos, und ein Bibliotheksausweis ist ebenfalls nicht nötig.',
                explain: {
                  en: 'Sonja Brandt replies "Weder noch!" (neither) — admission is completely free for everyone, and no library card is required.',
                  ne: 'सोन्या ब्रान्टले "Weder noch!" (दुवै चाहिँदैन) भन्दै प्रवेश सबैका लागि निःशुल्क रहेको र लाइब्रेरी कार्ड पनि नचाहिने बताउँछिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Welche Sachen darf man bei der Tauschbörse nicht abgeben?',
                options: [
                  { key: 'a', label: 'a', text: 'Gebrauchte Jeans und dicke Wintermäntel.' },
                  { key: 'b', label: 'b', text: 'Unterwäsche, Socken und beschädigte Kleidung.' },
                  { key: 'c', label: 'c', text: 'Gut erhaltene Kinderjacken für den Herbst.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Erwünscht-vs.-Ausgeschlossen-Falle',
                  en: 'Wanted vs. Excluded Items Trap',
                  ne: 'चाहिने र निषेधित लुगा छुट्याउने जाल',
                },
                evidence: 'Unterwäsche, Socken sowie kaputte oder fleckige Kleidung nehmen wir an der Annahme grundsätzlich nicht an.',
                explain: {
                  en: 'Option b matches the excluded list: underwear, socks, and damaged ("kaputte") or stained garments are refused for hygiene reasons, whereas coats, jeans, and kids’ jackets are popular.',
                  ne: 'b सही छ: सरसफाइका कारण भित्री वस्त्र, मोजा र च्यातिएका वा दाग लागेका लुगा स्वीकार गरिँदैनन्। कोट, जिन्स र बच्चाको ज्याकेट त निकै चल्छन्।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Durchsage (Kaufhaus Zweite Chance)',
                gender: 'female',
                de: 'Herzlich willkommen im gemeinnützigen Kaufhaus Zweite Chance! Heute feiern wir unseren Aktionstag rund um geprüfte Technik und Gebrauchtmöbel.',
                marks: [
                  ['Kaufhaus Zweite Chance', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage (Kaufhaus Zweite Chance)',
                gender: 'female',
                de: 'Viele Kundinnen fragen uns, ob gebrauchte Elektrogeräte ohne jede Sicherheit verkauft werden. Bei uns nicht: Alle fachmännisch getesteten Küchengeräte im zweiten Stock erhalten Sie mit einem vollen Jahr Garantie auf Funktion und Sicherheit.',
                marks: [
                  ['ohne jede Sicherheit verkauft werden', 'trap'],
                  ['Alle fachmännisch getesteten Küchengeräte im zweiten Stock erhalten Sie mit einem vollen Jahr Garantie', 'answer'],
                ],
              },
              {
                speaker: 'Durchsage (Kaufhaus Zweite Chance)',
                gender: 'female',
                de: 'Und falls Sie im ersten Stock ein Sofa oder einen Schrank entdecken, der nicht in Ihr Auto passt: Kostenlos liefern wir leider nicht, aber Sie müssen auch keinen eigenen Transporter mieten. Am Serviceschalter im Erdgeschoss buchen Sie ganz bequem unseren Lieferdienst innerhalb der Stadt für pauschal fünfzehn Euro.',
                marks: [
                  ['Kostenlos liefern wir leider nicht', 'trap'],
                  ['keinen eigenen Transporter mieten', 'trap'],
                  ['Am Serviceschalter im Erdgeschoss buchen Sie ganz bequem unseren Lieferdienst innerhalb der Stadt für pauschal fünfzehn Euro.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Auf getestete Küchengeräte aus dem zweiten Stock gibt das Kaufhaus ein Jahr Garantie.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Vorurteil-vs.-Regel',
                  en: 'Doubt vs. Guarantee Check',
                  ne: 'शङ्का र वास्तविक ग्यारेन्टी जाँच',
                },
                evidence: 'Alle fachmännisch getesteten Küchengeräte im zweiten Stock erhalten Sie mit einem vollen Jahr Garantie',
                explain: {
                  en: 'The announcement directly counters the worry about buying without coverage: all tested kitchen appliances on the second floor come with a full one-year warranty.',
                  ne: 'ग्यारेन्टी हुँदैन कि भन्ने शङ्का हटाउँदै दोस्रो तलाका जाँच गरिएका सबै भान्सा उपकरणमा पूरा एक वर्षको ग्यारेन्टी पाइन्छ भनी घोषणा गरिन्छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Wie können Kundinnen und Kunden große Möbel nach Hause bringen lassen?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Kaufhaus liefert alle Möbel im Stadtgebiet kostenlos.' },
                  { key: 'b', label: 'b', text: 'Sie müssen unbedingt einen eigenen Transporter mieten.' },
                  { key: 'c', label: 'c', text: 'Sie können im Erdgeschoss einen Lieferdienst gegen Gebühr buchen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Preis-und-Service-Falle',
                  en: 'Free vs. Flat-Fee Delivery Trap',
                  ne: 'निःशुल्क र शुल्कसहितको डेलिभरी जाल',
                },
                evidence: 'Am Serviceschalter im Erdgeschoss buchen Sie ganz bequem unseren Lieferdienst innerhalb der Stadt für pauschal fünfzehn Euro.',
                explain: {
                  en: 'Delivery is not free, nor do shoppers need their own van — they can book the store’s city delivery service at the ground-floor service desk for a flat fee of 15 Euro.',
                  ne: 'डेलिभरी निःशुल्क होइन र आफैँ गाडी भाडामा लिनु पनि पर्दैन; भुइँतलाको सेवा काउन्टरमा १५ युरो तिरेर सहरभित्र डेलिभरी बुक गर्न मिल्छ।',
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
          'Sie hören nun eine Einführung und Führung für neue Mitglieder in einer Werkzeugbibliothek. Dieser Text wird nur EINMAL abgespielt. Lesen Sie zuerst die Aufgaben 11 bis 15 und kreuzen Sie danach jeweils die richtige Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Für wen findet die heutige Führung in der Werkzeugbibliothek „LeihWerk“ statt?',
          options: [
            { key: 'a', text: 'Für neue Mitglieder der Werkzeugbibliothek.' },
            { key: 'b', text: 'Für Handwerksbetriebe aus dem Industriegebiet.' },
            { key: 'c', text: 'Für Schülerinnen einer Berufsschule.' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Führung / Werkzeugbibliothek',
            turns: [
              {
                speaker: 'Herr Baumann (LeihWerk Nürnberg)',
                gender: 'male',
                de: 'Schönen guten Abend und herzlich willkommen in der Werkzeugbibliothek LeihWerk hier in Nürnberg! Mein Name ist Stefan Baumann, und ich zeige heute allen neuen Mitgliedern, wie unsere Ausleihe funktioniert, damit Sie schon ab morgen Bohrmaschine, Nähmaschine oder Heckenschere ausleihen können.',
                marks: [
                  ['Werkzeugbibliothek LeihWerk hier in Nürnberg', 'clue'],
                  ['allen neuen Mitgliedern', 'clue'],
                ],
              },
              {
                speaker: 'Herr Baumann (LeihWerk Nürnberg)',
                gender: 'male',
                de: 'Wir starten gleich hier vor unseren großen Werkzeugregalen. Viele fragen zuerst nach den Kosten, weil sie die teuren Tagespreise aus dem Baumarkt kennen. Bei uns zahlen Sie lediglich Ihren Jahresbeitrag von dreißig Euro, und dafür ist das Ausleihen fast aller regulären Werkzeuge das ganze Jahr über ohne zusätzliche Leihgebühr enthalten. Nur Verbrauchsmaterial wie Schleifpapier oder Schrauben zahlen Sie extra, und Handwerker für Hausbesuche vermitteln wir nicht.',
                marks: [
                  ['teuren Tagespreise aus dem Baumarkt', 'trap'],
                  ['dafür ist das Ausleihen fast aller regulären Werkzeuge das ganze Jahr über ohne zusätzliche Leihgebühr enthalten.', 'answer'],
                  ['Nur Verbrauchsmaterial wie Schleifpapier oder Schrauben zahlen Sie extra', 'trap'],
                ],
              },
              {
                speaker: 'Herr Baumann (LeihWerk Nürnberg)',
                gender: 'male',
                de: 'Besonders am Wochenende sind beliebte Geräte wie unser Teppichreiniger oder der schwere Bohrhammer schnell vergriffen. Wenn Sie spontan vorbeikommen, stehen Sie manchmal vor einem leeren Fach, und unser Telefon ist während des hektischen Betriebs leider nicht besetzt. Am sichersten reservieren Sie solche Wunschgeräte bis zu vierzehn Tage im Voraus über Ihr persönliches Online-Konto.',
                marks: [
                  ['spontan vorbeikommen', 'trap'],
                  ['Telefon ist während des hektischen Betriebs leider nicht besetzt.', 'trap'],
                  ['reservieren Sie solche Wunschgeräte bis zu vierzehn Tage im Voraus über Ihr persönliches Online-Konto.', 'answer'],
                ],
              },
              {
                speaker: 'Herr Baumann (LeihWerk Nürnberg)',
                gender: 'male',
                de: 'Jedes Gerät dürfen Sie regulär sieben Tage lang zu Hause behalten. Vor der Rückgabe brauchen Sie keine komplizierte Wartung zu machen – niemand erwartet, dass Sie Motoren ölen oder abgenutzte Sägeblätter selbst tauschen. Bitte entfernen Sie aber groben Staub und Schmutz vom Gehäuse und prüfen Sie kurz, ob Ladegerät, Akku und alle Aufsätze wieder vollständig im Koffer liegen.',
                marks: [
                  ['regulär sieben Tage lang', 'trap'],
                  ['niemand erwartet, dass Sie Motoren ölen oder abgenutzte Sägeblätter selbst tauschen.', 'trap'],
                  ['entfernen Sie aber groben Staub und Schmutz vom Gehäuse und prüfen Sie kurz, ob Ladegerät, Akku und alle Aufsätze wieder vollständig im Koffer liegen.', 'answer'],
                ],
              },
              {
                speaker: 'Herr Baumann (LeihWerk Nürnberg)',
                gender: 'male',
                de: 'Nun kommen wir an unserer offenen Holzwerkstatt vorbei, in die wir heute allerdings nur durch das Fenster blicken können. Unsere große Tischkreissäge wurde zwar gestern gewartet, läuft heute aber wieder einwandfrei, und der Strom ist natürlich auch an. Der Grund für die geschlossene Tür ist unser verpflichtender Sicherheitskurs für Einsteiger, der genau jetzt drinnen stattfindet.',
                marks: [
                  ['Tischkreissäge wurde zwar gestern gewartet, läuft heute aber wieder einwandfrei', 'trap'],
                  ['Strom ist natürlich auch an', 'trap'],
                  ['verpflichtender Sicherheitskurs für Einsteiger, der genau jetzt drinnen stattfindet.', 'answer'],
                ],
              },
              {
                speaker: 'Herr Baumann (LeihWerk Nürnberg)',
                gender: 'male',
                de: 'Gleich sind wir am Ende unseres kurzen Rundgangs. Bevor Sie nach Hause gehen, benötigen Sie natürlich noch Ihren persönlichen Bibliotheksausweis samt Sicherheitsheft. Per Post schicken wir die Karten aus Kostengründen nicht, und im Werkzeuglager im Keller sind sie auch nicht hinterlegt.',
                marks: [
                  ['Per Post schicken wir die Karten aus Kostengründen nicht', 'trap'],
                  ['Werkzeuglager im Keller sind sie auch nicht hinterlegt.', 'trap'],
                ],
              },
              {
                speaker: 'Herr Baumann (LeihWerk Nürnberg)',
                gender: 'male',
                de: 'Kommen Sie jetzt einfach mit mir eine Treppe höher zu unserem Empfangstresen direkt neben der Kaffeeecke! Dort unterschreiben Sie kurz unsere Verleihregeln, erhalten sofort Ihren fertigen Ausweis und können sich gern noch einen kostenlosen Kaffee nehmen.',
                marks: [
                  ['Empfangstresen direkt neben der Kaffeeecke', 'answer'],
                  ['erhalten sofort Ihren fertigen Ausweis', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was ist im Jahresbeitrag der Werkzeugbibliothek „LeihWerk“ enthalten?',
                options: [
                  { key: 'a', label: 'a', text: 'Verbrauchsmaterial wie Schleifpapier und Schrauben.' },
                  { key: 'b', label: 'b', text: 'Die Vermittlung von Handwerkern für Hausbesuche.' },
                  { key: 'c', label: 'c', text: 'Das Ausleihen fast aller normalen Werkzeuge ohne Zusatzgebühr.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Inklusive-vs.-Extra-Falle',
                  en: 'Included vs. Extra-Cost Trap',
                  ne: 'समावेश र अतिरिक्त खर्चको जाल',
                },
                evidence: 'dafür ist das Ausleihen fast aller regulären Werkzeuge das ganze Jahr über ohne zusätzliche Leihgebühr enthalten.',
                explain: {
                  en: 'The 30-Euro annual fee covers borrowing almost all standard tools with no extra rental charge. Consumables like sandpaper and screws cost extra, and they do not arrange home repair technicians.',
                  ne: 'वार्षिक ३० युरो सदस्यतामै लगभग सबै नियमित औजार अतिरिक्त शुल्कबिनै सापट लिन पाइन्छ। खाक्सी र स्क्रू छुट्टै तिर्नुपर्छ।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wie sollten Mitglieder beliebte Geräte wie den Teppichreiniger reservieren?',
                options: [
                  { key: 'a', label: 'a', text: 'Bis zu zwei Wochen vorher über ihr Online-Konto.' },
                  { key: 'b', label: 'b', text: 'Telefonisch während der regulären Öffnungszeiten.' },
                  { key: 'c', label: 'c', text: 'Spontan direkt an der Theke am Samstagmorgen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Kanal-Ausschluss-Falle',
                  en: 'Channel-Exclusion Trap',
                  ne: 'सम्पर्क माध्यम छुट्याउने जाल',
                },
                evidence: 'reservieren Sie solche Wunschgeräte bis zu vierzehn Tage im Voraus über Ihr persönliches Online-Konto.',
                explain: {
                  en: 'Fourteen days ("vierzehn Tage") means two weeks in advance via the personal online account. The phone is unstaffed during opening hours, and walking in spontaneously risks empty shelves.',
                  ne: '"vierzehn Tage" भनेकै दुई हप्ता अगाडि अनलाइन खाताबाट बुक गर्ने हो। खुल्ने समयमा फोन उठ्दैन र सिधै जाँदा सामान नहुन सक्छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Worauf müssen Mitglieder achten, bevor sie ein Werkzeug zurückgeben?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie müssen den Motor ölen und neue Sägeblätter einsetzen.' },
                  { key: 'b', label: 'b', text: 'Sie sollten groben Schmutz entfernen und das Zubehör prüfen.' },
                  { key: 'c', label: 'c', text: 'Sie müssen jedes Gerät spätestens nach zwei Tagen abgeben.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Pflicht-vs.-Kein-Muss-Falle',
                  en: 'Required vs. Not-Expected Trap',
                  ne: 'गर्नुपर्ने र नपर्ने कामको जाल',
                },
                evidence: 'entfernen Sie aber groben Staub und Schmutz vom Gehäuse und prüfen Sie kurz, ob Ladegerät, Akku und alle Aufsätze wieder vollständig im Koffer liegen.',
                explain: {
                  en: 'Members only need to wipe off rough dust/dirt and check that charger, battery, and attachments are back in the case. Nobody expects them to oil motors or change blades, and the loan period is seven days.',
                  ne: 'सदस्यले धुलो-फोहोर हल्का सफा गरेर चार्जर, ब्याट्री र सबै पार्ट्स बक्समा छन् कि छैनन् जाँच्नुपर्छ। तेल हाल्न वा ब्लेड फेर्न पर्दैन।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Warum darf die Gruppe heute nicht in die Holzwerkstatt hineingehen?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil dort gerade ein Sicherheitskurs für Einsteiger läuft.' },
                  { key: 'b', label: 'b', text: 'Weil die große Tischkreissäge heute kaputt ist.' },
                  { key: 'c', label: 'c', text: 'Weil der Strom wegen einer Prüfung abgeschaltet wurde.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Ruled-Out-Cause Trap',
                  ne: 'अस्वीकार गरिएका कारणको जाल',
                },
                evidence: 'Der Grund für die geschlossene Tür ist unser verpflichtender Sicherheitskurs für Einsteiger, der genau jetzt drinnen stattfindet.',
                explain: {
                  en: 'The door is closed because a mandatory beginner safety course is happening inside right now. The saw works fine after yesterday’s servicing, and power is on.',
                  ne: 'अहिले भित्र नयाँ सदस्यका लागि अनिवार्य सुरक्षा तालिम चलिरहेकाले ढोका बन्द छ। आरा मेसिन ठिक छ र बिजुली पनि चालु छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wo bekommen die neuen Mitglieder ihren persönlichen Bibliotheksausweis?',
                options: [
                  { key: 'a', label: 'a', text: 'In ein paar Tagen per Post nach Hause.' },
                  { key: 'b', label: 'b', text: 'Unten im großen Werkzeuglager im Keller.' },
                  { key: 'c', label: 'c', text: 'Oben am Empfangstresen neben der Kaffeeecke.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Orts-Ausschluss-Falle',
                  en: 'Ruled-Out-Location Trap',
                  ne: 'नभएको स्थानबाट झुक्क्याउने जाल',
                },
                evidence: 'eine Treppe höher zu unserem Empfangstresen direkt neben der Kaffeeecke! Dort unterschreiben Sie kurz unsere Verleihregeln, erhalten sofort Ihren fertigen Ausweis',
                explain: {
                  en: 'Cards are neither mailed nor stored in the basement; members get them immediately upstairs at the reception desk next to the coffee corner.',
                  ne: 'कार्ड हुलाकबाट पठाइँदैन र बेसमेन्टमा पनि राखिँदैन; माथि कफी कुनासँगैको रिसेप्सन काउन्टरमा तुरुन्तै दिइन्छ।',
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
          'Sie hören ein Gespräch zwischen zwei Freunden, die sich in einem Café in Freiburg treffen und über Handy-Reparatur und Repair-Cafés sprechen. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 22 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Jana und Karim treffen sich in einem Café in Freiburg.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Jana',
                gender: 'female',
                de: 'Schön, dass es heute hier im Café am Freiburger Münsterplatz geklappt hat, Karim! Mensch, dein Handy glänzt ja wie aus dem Laden – hast du dir etwa doch das brandneue Modell gekauft?',
                marks: [
                  ['Café am Freiburger Münsterplatz', 'clue'],
                  ['hast du dir etwa doch das brandneue Modell gekauft', 'trap'],
                ],
              },
              {
                speaker: 'Karim',
                gender: 'male',
                de: 'Hi Jana! Nein, überhaupt nicht – das ist immer noch mein altes Smartphone, das ich schon seit über drei Jahren nutze. Vor zwei Wochen ist es mir allerdings blöd auf eine Steintreppe gefallen, sodass das Glas gesprungen war, und der Akku hielt sowieso kaum noch einen halben Tag durch.',
                marks: [
                  ['Nein, überhaupt nicht – das ist immer noch mein altes Smartphone, das ich schon seit über drei Jahren nutze.', 'answer'],
                  ['Akku hielt sowieso kaum noch einen halben Tag durch.', 'clue'],
                ],
              },
              {
                speaker: 'Jana',
                gender: 'female',
                de: 'Oh je, da denken ja die meisten Leute sofort an ein neues Gerät über ihren Handyvertrag. Warum hast du es stattdessen reparieren lassen?',
                marks: [
                  ['neues Gerät über ihren Handyvertrag', 'clue'],
                ],
              },
              {
                speaker: 'Karim',
                gender: 'male',
                de: 'Ein vergleichbares neues Modell hätte rund siebenhundert Euro gekostet! Für den neuen Bildschirm und einen frischen Akku zusammen habe ich dagegen nur hundertzehn Euro gezahlt. Außerdem musste ich nicht stundenlang alle Banking-Apps und Kontakte neu einrichten.',
                marks: [
                  ['Ein vergleichbares neues Modell hätte rund siebenhundert Euro gekostet!', 'answer'],
                  ['Für den neuen Bildschirm und einen frischen Akku zusammen habe ich dagegen nur hundertzehn Euro gezahlt.', 'answer'],
                ],
              },
              {
                speaker: 'Jana',
                gender: 'female',
                de: 'Hundertzehn Euro statt siebenhundert, das ist echt ein riesiger Unterschied! Hast du dich selbst mit einem Video aus dem Internet drangewagt?',
                marks: [
                  ['selbst mit einem Video aus dem Internet drangewagt', 'trap'],
                ],
              },
              {
                speaker: 'Karim',
                gender: 'male',
                de: 'Kurz hatte ich tatsächlich überlegt, mir ein Reparatur-Set zu bestellen. Aber bei verklebten Smartphones kann man leicht ein winziges Kabel zerreißen, darum habe ich es lieber in eine kleine unabhängige Werkstatt neben der Universität gebracht. Nach drei Stunden war alles blitzsauber erledigt.',
                marks: [
                  ['Kurz hatte ich tatsächlich überlegt, mir ein Reparatur-Set zu bestellen.', 'trap'],
                  ['habe ich es lieber in eine kleine unabhängige Werkstatt neben der Universität gebracht.', 'answer'],
                ],
              },
              {
                speaker: 'Jana',
                gender: 'female',
                de: 'Super schnell! Und sind deine Urlaubsfotos und Nachrichten dabei heil geblieben, oder wurde der Speicher gelöscht?',
                marks: [
                  ['Speicher gelöscht', 'trap'],
                ],
              },
              {
                speaker: 'Karim',
                gender: 'male',
                de: 'Der Techniker hat mich fairerweise vorher gewarnt, lieber eine Sicherungskopie auf meinem Laptop anzulegen. Das habe ich auch am Abend zuvor gemacht, und zum Glück ist bei der Reparatur kein einziges Foto verloren gegangen.',
                marks: [
                  ['vorher gewarnt, lieber eine Sicherungskopie auf meinem Laptop anzulegen. Das habe ich auch am Abend zuvor gemacht', 'answer'],
                  ['kein einziges Foto verloren gegangen.', 'answer'],
                ],
              },
              {
                speaker: 'Jana',
                gender: 'female',
                de: 'Das macht mir richtig Mut! Meine Kopfhörer haben nämlich seit letzter Woche einen Wackelkontakt, und ich wollte sie schon weglegen. Dabei habe ich letzten Monat selbst erst erlebt, wie toll Reparieren sein kann: Da habe ich meine alte Kaffeemaschine im Repair-Café im Stadtteilzentrum wieder zum Laufen gebracht.',
                marks: [
                  ['Kopfhörer haben nämlich seit letzter Woche einen Wackelkontakt', 'clue'],
                  ['habe ich meine alte Kaffeemaschine im Repair-Café im Stadtteilzentrum wieder zum Laufen gebracht.', 'answer'],
                ],
              },
              {
                speaker: 'Karim',
                gender: 'male',
                de: 'Echt, das klingt spannend! Was verlangen die dort eigentlich als Stundenlohn für die Hilfe?',
                marks: [
                  ['Stundenlohn für die Hilfe', 'trap'],
                ],
              },
              {
                speaker: 'Jana',
                gender: 'female',
                de: 'Überhaupt keinen festen Stundenlohn! Die Elektrikerinnen und Tüftler arbeiten dort völlig ehrenamtlich und kostenlos. Nur wenn ein neues Ersatzteil eingebaut werden muss, bezahlt man den Einkaufspreis, und die meisten Gäste werfen am Ende eine freiwillige kleine Spende in die Kasse für Kaffee und Werkzeug.',
                marks: [
                  ['Überhaupt keinen festen Stundenlohn! Die Elektrikerinnen und Tüftler arbeiten dort völlig ehrenamtlich und kostenlos.', 'answer'],
                  ['freiwillige kleine Spende in die Kasse', 'clue'],
                ],
              },
              {
                speaker: 'Karim',
                gender: 'male',
                de: 'Das ist ja eine geniale Initiative! Wann findet das nächste Treffen statt?',
                marks: [
                  ['nächste Treffen', 'clue'],
                ],
              },
              {
                speaker: 'Jana',
                gender: 'female',
                de: 'Schon an diesem Samstag ab vierzehn Uhr. Ich nehme meine Kopfhörer mit – willst du einfach mitkommen und dir das mal anschauen?',
                marks: [
                  ['Schon an diesem Samstag ab vierzehn Uhr.', 'trap'],
                ],
              },
              {
                speaker: 'Karim',
                gender: 'male',
                de: 'Ach, schade, ausgerechnet diesen Samstag helfe ich meiner Schwester beim Umzug in ihre neue Wohnung! Lass uns aber unbedingt beim nächsten Termin im kommenden Monat zusammen hingehen – mein alter Wasserkocher tropft nämlich auch ein bisschen.',
                marks: [
                  ['ausgerechnet diesen Samstag helfe ich meiner Schwester beim Umzug', 'answer'],
                  ['beim nächsten Termin im kommenden Monat zusammen hingehen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Karim hat sich vor zwei Wochen ein nagelneues Smartphone gekauft.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Vermutungs-Echo-Falle',
                  en: 'False-Guess Trap',
                  ne: 'गलत अनुमानको शब्दजाल',
                },
                evidence: 'Nein, überhaupt nicht – das ist immer noch mein altes Smartphone, das ich schon seit über drei Jahren nutze.',
                explain: {
                  en: 'Jana guesses it is a new phone, and Karim immediately clarifies it is still his three-year-old smartphone that he just had repaired.',
                  ne: 'यानाले नयाँ फोन हो कि भनेर सोध्दा करिमले होइन, तीन वर्ष पुरानै फोन मर्मत गराएको हुँ भनी स्पष्ट पार्छन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Die Reparatur von Display und Akku war viel billiger als ein neues Gerät.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Preisvergleich-Match',
                  en: 'Price-Comparison Match',
                  ne: 'मूल्य तुलना मिलान',
                },
                evidence: 'Ein vergleichbares neues Modell hätte rund siebenhundert Euro gekostet! Für den neuen Bildschirm und einen frischen Akku zusammen habe ich dagegen nur hundertzehn Euro gezahlt.',
                explain: {
                  en: 'A comparable new phone would have cost around 700 Euro, while repairing screen and battery together cost only 110 Euro.',
                  ne: 'नयाँ मोडल करिब ७०० युरो पर्थ्यो, तर स्क्रिन र ब्याट्री दुवै बनाउँदा जम्मा ११० युरो मात्र लाग्यो।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Karim hat sein Smartphone mithilfe eines Online-Videos selbst repariert.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Überlegung-vs.-Handlung-Falle',
                  en: 'Considered vs. Actual Action Trap',
                  ne: 'सोचेको र वास्तवमा गरेको कामको जाल',
                },
                evidence: 'habe ich es lieber in eine kleine unabhängige Werkstatt neben der Universität gebracht.',
                explain: {
                  en: 'He briefly considered ordering a DIY kit, but found glued phones too risky and took it to an independent repair shop near the university.',
                  ne: 'उनले आफैँ बनाउने कुरा एकछिन सोचे पनि जोखिम हुने भएकाले युनिभर्सिटी नजिकको स्वतन्त्र मर्मत पसलमा लगेका थिए।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Karim hat vor der Reparatur eine Sicherungskopie gemacht und alle Fotos behalten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Doppel-Detail-Match',
                  en: 'Two-Fact Confirmation',
                  ne: 'दुवै तथ्यको पुष्टि',
                },
                evidence: 'lieber eine Sicherungskopie auf meinem Laptop anzulegen. Das habe ich auch am Abend zuvor gemacht, und zum Glück ist bei der Reparatur kein einziges Foto verloren gegangen.',
                explain: {
                  en: 'Both parts match: he backed up his data to his laptop the night before, and not a single photo was lost.',
                  ne: 'दुवै कुरा मिल्छन्: अघिल्लो साँझ ल्यापटपमा ब्याकअप राखेका थिए र मर्मतमा एउटै फोटो हराएन।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Jana hat im vergangenen Monat im Repair-Café ihre Kaffeemaschine wieder repariert.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Erfahrungs-Match',
                  en: 'Past-Experience Match',
                  ne: 'विगतको अनुभव मिलान',
                },
                evidence: 'habe ich meine alte Kaffeemaschine im Repair-Café im Stadtteilzentrum wieder zum Laufen gebracht.',
                explain: {
                  en: 'Jana mentions fixing her old coffee machine ("wieder zum Laufen gebracht") at the neighborhood Repair-Café last month.',
                  ne: 'यानाले अघिल्लो महिना रिपेयर-क्याफेमा आफ्नो पुरानो कफी मेसिन फेरि चल्ने बनाएको बताउँछिन्।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Für die Arbeit der Helfer im Repair-Café muss man einen festen Stundenlohn zahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Spende-vs.-Stundenlohn-Falle',
                  en: 'Donation vs. Hourly-Fee Trap',
                  ne: 'स्वेच्छिक दान र निश्चित ज्यालाको जाल',
                },
                evidence: 'Überhaupt keinen festen Stundenlohn! Die Elektrikerinnen und Tüftler arbeiten dort völlig ehrenamtlich und kostenlos.',
                explain: {
                  en: 'There is no hourly wage at all; volunteers help completely free, and guests simply leave a small voluntary donation if they wish.',
                  ne: 'घण्टाको निश्चित शुल्क लाग्दैन; स्वयंसेवकहरूले निःशुल्क सघाउँछन् र पाहुनाले चाहेमा सानो स्वेच्छिक दान मात्र राख्छन्।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Jana und Karim besuchen schon an diesem Samstag gemeinsam das Repair-Café.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Termin-Absage-Falle',
                  en: 'Postponed-Date Trap',
                  ne: 'सरेको मितिको जाल',
                },
                evidence: 'ausgerechnet diesen Samstag helfe ich meiner Schwester beim Umzug in ihre neue Wohnung! Lass uns aber unbedingt beim nächsten Termin im kommenden Monat zusammen hingehen',
                explain: {
                  en: 'Karim cannot make it this Saturday because he is helping his sister move; they agree to go together next month instead.',
                  ne: 'यो शनिबार करिम बहिनीको डेरा सार्न सघाउन व्यस्त छन्, त्यसैले उनीहरू अर्को महिनाको मितिमा सँगै जाने भन्छन्।',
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
          'Sie hören nun eine Radiodiskussion zum Thema „Billige Mode für alle – oder schadet Fast Fashion unserer Umwelt und unserem Kleiderschrank?“. Sie hören die Sendung zweimal. Entscheiden Sie für jede Aussage (23 bis 30), wer sie äußert: Moderator Daniel Vogt (a), Katja Neumann (b) oder Prof. Tobias Richter (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Im Durchschnitt kauft jede Person in Deutschland etwa sechzig neue Kleidungsstücke pro Jahr.',
          options: [
            { key: 'a', text: 'Moderator Daniel Vogt' },
            { key: 'b', text: 'Katja Neumann' },
            { key: 'c', text: 'Prof. Tobias Richter' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderator (Daniel Vogt)',
                gender: 'male',
                de: 'Willkommen bei „Klartext Konsum“ auf Radio Südwest! Im Durchschnitt kauft jede Person in Deutschland rund sechzig neue Kleidungsstücke pro Jahr. Ist billige Mode ein Gewinn für alle oder ein riesiges Umweltproblem? Darüber diskutiere ich heute mit Katja Neumann, die in Köln einen Secondhand-Laden betreibt, und mit Professor Tobias Richter, Wirtschaftsforscher für Handel und Konsum. Schön, dass Sie da sind!',
                marks: [
                  ['rund sechzig neue Kleidungsstücke pro Jahr', 'clue'],
                  ['Secondhand-Laden betreibt', 'clue'],
                ],
              },
              {
                speaker: 'Katja Neumann',
                gender: 'female',
                de: 'Guten Tag! Ich sehe die Folgen von Fast Fashion jede Woche in meinem Laden: Leute bringen uns kistenweise Kleidungsstücke, die nach dem Kauf kaum oder gar nicht getragen wurden – an vielen hängt sogar noch das ursprüngliche Preisschild! Extrem niedrige Preise verführen einfach zu ständigen Spontankäufen.',
                marks: [
                  ['Kleidungsstücke, die nach dem Kauf kaum oder gar nicht getragen wurden', 'answer'],
                  ['hängt sogar noch das ursprüngliche Preisschild', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Tobias Richter',
                gender: 'male',
                de: 'Das stimmt zwar für einen Teil der Käufer, Frau Neumann, aber man darf Menschen mit kleinem Einkommen keine pauschalen Vorwürfe machen. Für eine Familie mit wachsenden Kindern sind fair produzierte Bio-Pullover für neunzig Euro schlicht nicht bezahlbar – günstige Ketten schließen da leider eine echte finanzielle Lücke.',
                marks: [
                  ['Für eine Familie mit wachsenden Kindern sind fair produzierte Bio-Pullover für neunzig Euro schlicht nicht bezahlbar', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Daniel Vogt)',
                gender: 'male',
                de: 'Trotzdem sind die ökologischen Folgen enorm, Herr Professor Richter: Laut einer aktuellen Umweltstudie verbraucht die Textilproduktion gewaltige Mengen Wasser und verursacht rund zehn Prozent der weltweiten klimaschädlichen Emissionen.',
                marks: [
                  ['verbraucht die Textilproduktion gewaltige Mengen Wasser und verursacht rund zehn Prozent der weltweiten klimaschädlichen Emissionen.', 'answer'],
                ],
              },
              {
                speaker: 'Katja Neumann',
                gender: 'female',
                de: 'Und genau deswegen müssen Familien gar nicht zwischen teurer Öko-Mode und billigem Wegwerf-Shirt wählen! Gute Secondhand-Geschäfte, Kinderflohmärkte und Tauschbörsen bieten robuste Qualitätsjacken für einen kleinen Bruchteil des Neupreises – das schont gleichzeitig den Geldbeutel und die Natur.',
                marks: [
                  ['Gute Secondhand-Geschäfte, Kinderflohmärkte und Tauschbörsen bieten robuste Qualitätsjacken für einen kleinen Bruchteil des Neupreises', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Tobias Richter',
                gender: 'male',
                de: 'Secondhand ist sicher ein sinnvoller Baustein, aber allein auf den guten Willen einzelner Käufer zu hoffen, verändert die globale Modebranche nicht. Wir brauchen klare gesetzliche Regeln, damit Hersteller unverkaufte Ware nicht mehr vernichten dürfen und verbindliche Mindeststandards für Haltbarkeit einhalten müssen.',
                marks: [
                  ['allein auf den guten Willen einzelner Käufer zu hoffen, verändert die globale Modebranche nicht.', 'clue'],
                  ['Wir brauchen klare gesetzliche Regeln, damit Hersteller unverkaufte Ware nicht mehr vernichten dürfen und verbindliche Mindeststandards für Haltbarkeit einhalten müssen.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Daniel Vogt)',
                gender: 'male',
                de: 'Frau Neumann, erleben Sie im Alltag noch, dass junge Kundinnen gebrauchte Kleidung als altmodisch ablehnen?',
                marks: [
                  ['gebrauchte Kleidung als altmodisch ablehnen', 'clue'],
                ],
              },
              {
                speaker: 'Katja Neumann',
                gender: 'female',
                de: 'Ganz im Gegenteil! Gerade Jugendliche und Studierende kommen heute sehr bewusst zu uns, weil sie einen eigenen, individuellen Stil suchen und nicht genau dasselbe Massen-Hemd tragen wollen wie alle anderen in der Straßenbahn.',
                marks: [
                  ['Gerade Jugendliche und Studierende kommen heute sehr bewusst zu uns, weil sie einen eigenen, individuellen Stil suchen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Daniel Vogt)',
                gender: 'male',
                de: 'Übrigens gibt es neben dem Secondhand-Handel noch eine spannende Entwicklung in mehreren Städten: Einige Kommunen bieten inzwischen Reparaturgutscheine an und erstatten Bürgerinnen einen Teil der Kosten, wenn sie Schuhe oder Mäntel beim Schneider ausbessern lassen.',
                marks: [
                  ['Einige Kommunen bieten inzwischen Reparaturgutscheine an und erstatten Bürgerinnen einen Teil der Kosten, wenn sie Schuhe oder Mäntel beim Schneider ausbessern lassen.', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Tobias Richter',
                gender: 'male',
                de: 'Solche Zuschüsse für Handwerksbetriebe begrüße ich sehr! Und mein ganz praktischer Alltagstipp für alle Hörerinnen lautet: Warten Sie vor jeder Online-Bestellung erst einmal achtundvierzig Stunden ab – nach zwei Tagen merkt man fast immer, dass man die fünfte Jacke eigentlich gar nicht braucht.',
                marks: [
                  ['Warten Sie vor jeder Online-Bestellung erst einmal achtundvierzig Stunden ab – nach zwei Tagen merkt man fast immer, dass man die fünfte Jacke eigentlich gar nicht braucht.', 'answer'],
                ],
              },
              {
                speaker: 'Katja Neumann',
                gender: 'female',
                de: 'Eine wunderbare Regel – weniger Pakete, mehr Platz im Schrank und am Ende deutlich mehr Freude an den Stücken, die man wirklich liebt.',
                marks: [
                  ['mehr Freude an den Stücken, die man wirklich liebt.', 'clue'],
                ],
              },
              {
                speaker: 'Moderator (Daniel Vogt)',
                gender: 'male',
                de: 'Herzlichen Dank an Katja Neumann und Professor Tobias Richter für diese anregende Runde! Alle Tipps zu Tauschbörsen in Ihrer Region finden Sie auf unserer Webseite.',
                marks: [
                  ['Tipps zu Tauschbörsen in Ihrer Region', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Viele billige Kleidungsstücke werden nach dem Kauf fast gar nicht angezogen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Daniel Vogt' },
                  { key: 'b', label: 'b', text: 'Katja Neumann' },
                  { key: 'c', label: 'c', text: 'Prof. Tobias Richter' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Praxis-Beobachtung',
                  en: 'Shop-Experience Match',
                  ne: 'पसलको अनुभव पहिचान',
                },
                evidence: 'Leute bringen uns kistenweise Kleidungsstücke, die nach dem Kauf kaum oder gar nicht getragen wurden',
                explain: {
                  en: 'Secondhand shop owner Katja Neumann reports boxes of clothes that were barely or never worn ("kaum oder gar nicht getragen wurden"), often still with price tags on.',
                  ne: 'सेकेन्डह्यान्ड पसलकी सञ्चालिका कात्या नोइमानले किनेपछि लगभग नलगाइएका लुगाहरू कार्टुनभरि आउँछन् भन्छिन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Familien mit begrenztem Budget können sich teure Öko-Kleidung oft nicht leisten.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Daniel Vogt' },
                  { key: 'b', label: 'b', text: 'Katja Neumann' },
                  { key: 'c', label: 'c', text: 'Prof. Tobias Richter' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Budget-Argument',
                  en: 'Budget-Argument Attribution',
                  ne: 'बजेटसम्बन्धी तर्क पहिचान',
                },
                evidence: 'Für eine Familie mit wachsenden Kindern sind fair produzierte Bio-Pullover für neunzig Euro schlicht nicht bezahlbar',
                explain: {
                  en: 'Prof. Tobias Richter argues not to blame low-income shoppers, noting that 90-Euro organic sweaters are simply unaffordable ("schlicht nicht bezahlbar") for families with growing children.',
                  ne: 'प्रो. तोबियास रिख्तरले कम आम्दानी भएका परिवारले ९० युरोको अर्गानिक स्वेटर किन्नै नसक्ने तर्क राख्छन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Die Herstellung von Kleidung sorgt weltweit für einen großen Teil der Klimabelastung.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Daniel Vogt' },
                  { key: 'b', label: 'b', text: 'Katja Neumann' },
                  { key: 'c', label: 'c', text: 'Prof. Tobias Richter' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Studien-Falle',
                  en: 'Host-Study Attribution',
                  ne: 'सञ्चालकले भनेको अध्ययन पहिचान',
                },
                evidence: 'Laut einer aktuellen Umweltstudie verbraucht die Textilproduktion gewaltige Mengen Wasser und verursacht rund zehn Prozent der weltweiten klimaschädlichen Emissionen.',
                explain: {
                  en: 'Listen closely to the host! Moderator Daniel Vogt cites the environmental study showing textile production causes about 10% of global climate-harming emissions.',
                  ne: 'सञ्चालकमा ध्यान दिनुहोस्! कपडा उत्पादनले विश्वको करिब १० प्रतिशत जलवायु हानिकारक ग्यास निकाल्छ भन्ने अध्ययन सञ्चालक ड्यानियल भोग्टले सुनाएका हुन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Hochwertige Secondhand-Ware ist eine günstige Alternative zu teurer Bio-Mode.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Daniel Vogt' },
                  { key: 'b', label: 'b', text: 'Katja Neumann' },
                  { key: 'c', label: 'c', text: 'Prof. Tobias Richter' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gegenargument-Zuordnung',
                  en: 'Counter-Argument Match',
                  ne: 'प्रतितर्क पहिचान',
                },
                evidence: 'Gute Secondhand-Geschäfte, Kinderflohmärkte und Tauschbörsen bieten robuste Qualitätsjacken für einen kleinen Bruchteil des Neupreises',
                explain: {
                  en: 'Katja Neumann counters the cost argument by pointing out that secondhand shops, kids’ flea markets, and swaps sell sturdy jackets for a small fraction of the new price.',
                  ne: 'कात्या नोइमानले राम्रा सेकेन्डह्यान्ड पसल र साटासाट बजारमा बलियो गुणस्तरको ज्याकेट नयाँको सानो अंश मूल्यमै पाइन्छ भन्छिन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Ohne strenge Gesetze für Hersteller wird sich die Modeindustrie kaum verbessern.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Daniel Vogt' },
                  { key: 'b', label: 'b', text: 'Katja Neumann' },
                  { key: 'c', label: 'c', text: 'Prof. Tobias Richter' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Politik-Forderung',
                  en: 'Regulation-Call Match',
                  ne: 'कानुनी नियमको माग पहिचान',
                },
                evidence: 'allein auf den guten Willen einzelner Käufer zu hoffen, verändert die globale Modebranche nicht. Wir brauchen klare gesetzliche Regeln',
                explain: {
                  en: 'Prof. Tobias Richter stresses that individual goodwill alone won’t change the industry — clear laws banning destruction of unsold goods and setting durability standards are needed.',
                  ne: 'ग्राहकको सद्भावले मात्र हुँदैन, उत्पादकका लागि स्पष्ट कानुनी नियम र टिकाउ मापदण्ड चाहिन्छ भनेर प्रो. तोबियास रिख्तर भन्छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Junge Menschen kaufen heute gern gebraucht, weil sie einen eigenen Stil suchen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Daniel Vogt' },
                  { key: 'b', label: 'b', text: 'Katja Neumann' },
                  { key: 'c', label: 'c', text: 'Prof. Tobias Richter' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Frage-vs.-Antwort-Falle',
                  en: 'Question vs. Answer Trap',
                  ne: 'प्रश्न र उत्तर छुट्याउने जाल',
                },
                evidence: 'Gerade Jugendliche und Studierende kommen heute sehr bewusst zu uns, weil sie einen eigenen, individuellen Stil suchen',
                explain: {
                  en: 'The host asks if young people find secondhand old-fashioned; Katja Neumann rejects that and explains teenagers and students actively seek an individual style.',
                  ne: 'सञ्चालकले प्रश्न मात्र सोधेका हुन्; युवा र विद्यार्थी आफ्नै छुट्टै शैली खोज्न सेकेन्डह्यान्ड पसल आउँछन् भन्ने जवाफ कात्या नोइमानको हो।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Manche Städte geben Zuschüsse, wenn man Mäntel oder Schuhe reparieren lässt.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Daniel Vogt' },
                  { key: 'b', label: 'b', text: 'Katja Neumann' },
                  { key: 'c', label: 'c', text: 'Prof. Tobias Richter' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Hinweis-Falle',
                  en: 'Host-Example Trap',
                  ne: 'सञ्चालकको उदाहरण पहिचान',
                },
                evidence: 'Einige Kommunen bieten inzwischen Reparaturgutscheine an und erstatten Bürgerinnen einen Teil der Kosten, wenn sie Schuhe oder Mäntel beim Schneider ausbessern lassen.',
                explain: {
                  en: 'Moderator Daniel Vogt introduces municipal repair vouchers ("Reparaturgutscheine"); Prof. Richter only welcomes the idea afterward.',
                  ne: 'केही सहरले कोट वा जुत्ता मर्मत गर्दा अनुदान (Reparaturgutscheine) दिन्छन् भन्ने कुरा सञ्चालक ड्यानियल भोग्टले ल्याएका हुन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Vor dem Bestellen im Internet sollte man erst zwei Tage abwarten und nachdenken.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Daniel Vogt' },
                  { key: 'b', label: 'b', text: 'Katja Neumann' },
                  { key: 'c', label: 'c', text: 'Prof. Tobias Richter' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zahlen-Synonym (48 Stunden = 2 Tage)',
                  en: 'Time-Conversion Match (48h = 2 days)',
                  ne: 'समय रूपान्तरण मिलान (४८ घण्टा = २ दिन)',
                },
                evidence: 'Warten Sie vor jeder Online-Bestellung erst einmal achtundvierzig Stunden ab – nach zwei Tagen merkt man fast immer, dass man die fünfte Jacke eigentlich gar nicht braucht.',
                explain: {
                  en: 'Prof. Tobias Richter gives the practical tip of waiting 48 hours ("achtundvierzig Stunden" = two days) before placing any online order.',
                  ne: 'अनलाइन अर्डर गर्नुअघि ४८ घण्टा अर्थात् दुई दिन पर्खेर सोच्नुपर्छ भन्ने व्यावहारिक सल्लाह प्रो. तोबियास रिख्तरले दिएका हुन्।',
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
          'Lesen Sie den folgenden Blogbeitrag über ein Jahr ohne den Kauf neuer Kleidung. Entscheiden Sie anschließend, ob die Aussagen 1 bis 6 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Hannah hat zwölf Monate lang keine fabrikneue Kleidung gekauft.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'weniger-ist-mehr-blog.de/ein-jahr-ohne-neue-kleidung',
            subhead: 'Von Hannah Lindner · 19. Oktober · Kategorie: Bewusster Konsum & Alltag',
            paragraphs: [
              {
                de: 'Hallo ihr Lieben! Heute vor genau zwölf Monaten habe ich ein persönliches Experiment gestartet: ein ganzes Jahr lang keine einzige fabrikneue Hose, Jacke oder Bluse kaufen. Als ich meinen Freunden davon erzählte, vermuteten viele sofort, ich sei plötzlich pleite oder hätte meinen Job verloren. Das stimmte überhaupt nicht – mein Gehalt reichte völlig aus. Der echte Auslöser war mein Umzug in eine kleinere Wohnung in Leipzig: Beim Einpacken füllte meine Kleidung sechs riesige Kartons, obwohl ich davon höchstens ein Drittel regelmäßig trug.',
                marks: [
                  ['vermuteten viele sofort, ich sei plötzlich pleite oder hätte meinen Job verloren. Das stimmte überhaupt nicht', 'answer'],
                  ['Der echte Auslöser war mein Umzug in eine kleinere Wohnung in Leipzig', 'clue'],
                ],
              },
              {
                de: 'Damit der Versuch im Alltag machbar blieb, stellte ich mir klare, faire Regeln auf. Fabrikneue Ware aus Geschäften oder Online-Shops war komplett tabu. Erlaubt blieben dagegen notwendige Socken und Unterwäsche, das Reparieren kaputter Lieblingsteile, der Kleidertausch im Freundeskreis sowie gebrauchte Stücke aus Secondhand-Läden, falls wirklich etwas Wichtiges fehlte.',
                marks: [
                  ['Fabrikneue Ware aus Geschäften oder Online-Shops war komplett tabu.', 'trap'],
                  ['Erlaubt blieben dagegen notwendige Socken und Unterwäsche, das Reparieren kaputter Lieblingsteile, der Kleidertausch im Freundeskreis sowie gebrauchte Stücke aus Secondhand-Läden', 'answer'],
                ],
              },
              {
                de: 'Die härteste Probe kam im Mai, als mich meine Kollegin zu ihrer schicken Sommerhochzeit einlud. Zwei Tage lang schaute ich nervös auf Mode-Webseiten und war kurz davor, meine Regel für ein elegantes Kleid zu brechen. Im letzten Moment fragte ich aber meine Nachbarin Mara, die mir begeistert ein wunderschönes dunkelgrünes Kleid lieh – ich musste keinen einzigen Cent ausgeben und bekam auf der Feier so viele Komplimente wie selten zuvor.',
                marks: [
                  ['war kurz davor, meine Regel für ein elegantes Kleid zu brechen.', 'trap'],
                  ['fragte ich aber meine Nachbarin Mara, die mir begeistert ein wunderschönes dunkelgrünes Kleid lieh', 'answer'],
                ],
              },
              {
                de: 'Ganz nebenbei entdeckte ich in diesem Jahr ein neues Hobby, das ich mir früher nie zugetraut hätte. Als an meiner Lieblingsjeans eine Naht aufging und ein Mantelknopf verschwand, besuchte ich einen kurzen Näh-Workshop im Repair-Café um die Ecke. Dort lernte ich endlich, kleine Löcher ordentlich zu flicken, Knöpfe fest anzunähen und sogar Ärmel selbst zu kürzen.',
                marks: [
                  ['besuchte ich einen kurzen Näh-Workshop im Repair-Café um die Ecke.', 'clue'],
                  ['lernte ich endlich, kleine Löcher ordentlich zu flicken, Knöpfe fest anzunähen und sogar Ärmel selbst zu kürzen.', 'answer'],
                ],
              },
              {
                de: 'Am meisten überraschte mich jedoch ein Effekt, den ich morgens vor dem Spiegel spürte. Anfangs hatte ich befürchtet, dass meine Outfits schnell langweilig würden und ich ewig überlegen müsste, was zusammenpasst. Doch das Gegenteil trat ein: Weil mein Schrank übersichtlich war und fast nur noch echte Lieblingsteile enthielt, ging das Anziehen morgens viel schneller als früher. Nebenbei sparte ich über achthundert Euro.',
                marks: [
                  ['Anfangs hatte ich befürchtet, dass meine Outfits schnell langweilig würden und ich ewig überlegen müsste', 'trap'],
                  ['ging das Anziehen morgens viel schneller als früher.', 'answer'],
                ],
              },
              {
                de: 'Jetzt ist das Jahr offiziell vorbei – stürme ich morgen also sofort ins nächste Einkaufszentrum? Ganz sicher nicht! Zwar möchte ich mir im Frühjahr ein Paar wirklich robuste neue Wanderschuhe leisten, weil ich keine passenden gebrauchten finde. Trotzdem habe ich mir fest vorgenommen, auch in Zukunft höchstens fünf neue Teile pro Jahr zu kaufen und weiter regelmäßig Kleidertausch-Abende zu besuchen.',
                marks: [
                  ['stürme ich morgen also sofort ins nächste Einkaufszentrum? Ganz sicher nicht!', 'clue'],
                  ['habe ich mir fest vorgenommen, auch in Zukunft höchstens fünf neue Teile pro Jahr zu kaufen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Hannah startete ihr Kauf-Experiment, weil sie damals plötzlich Geldprobleme hatte.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Gerücht-vs.-Auslöser-Falle',
              en: 'False-Guess vs. Real-Trigger Trap',
              ne: 'गलत अनुमान र वास्तविक कारणको जाल',
            },
            evidence: 'vermuteten viele sofort, ich sei plötzlich pleite oder hätte meinen Job verloren. Das stimmte überhaupt nicht – mein Gehalt reichte völlig aus.',
            explain: {
              en: 'Friends guessed she was broke, but she immediately says that was completely false — the real trigger was seeing six overflowing boxes of unworn clothes during her move.',
              ne: 'साथीहरूले पैसा सकियो कि भनेर अनुमान गरेका थिए, तर त्यो गलत थियो; डेरा सर्दा नलगाइएका लुगाले भरिएका ६ कार्टुन देखेपछि उनले यो प्रयोग सुरु गरेकी हुन्।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Nach ihren eigenen Regeln durfte Hannah während des Jahres Kleidung reparieren oder Secondhand kaufen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Ausnahmen-Match',
              en: 'Permitted-Exceptions Match',
              ne: 'अनुमति दिइएको नियम मिलान',
            },
            evidence: 'Erlaubt blieben dagegen notwendige Socken und Unterwäsche, das Reparieren kaputter Lieblingsteile, der Kleidertausch im Freundeskreis sowie gebrauchte Stücke aus Secondhand-Läden',
            explain: {
              en: 'Only brand-new items from shops/online stores were banned; mending damaged favorites, swapping with friends, and buying secondhand remained allowed.',
              ne: 'नयाँ लुगा मात्र निषेध थियो; फाटेको सिउने, साथीसँग साट्ने र सेकेन्डह्यान्ड पसलबाट किन्ने छुट थियो।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Für die Hochzeit ihrer Kollegin kaufte Hannah ausnahmsweise ein neues Kleid im Internet.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Beinahe-Handlung-Falle',
              en: 'Almost-Did-It Trap',
              ne: '"लगभग गरिसकेकी" भन्ने जाल',
            },
            evidence: 'Im letzten Moment fragte ich aber meine Nachbarin Mara, die mir begeistert ein wunderschönes dunkelgrünes Kleid lieh',
            explain: {
              en: 'She was close to breaking her rule ("war kurz davor"), yet at the last moment she borrowed a dark-green dress from her neighbor Mara instead of buying one.',
              ne: 'उनी नियम तोड्ने नजिक पुगेकी थिइन्, तर अन्तिम समयमा छिमेकी मारासँग हरियो लुगा सापट लिएर काम चलाइन्।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'In einem Workshop im Repair-Café lernte Hannah, kleinere Schäden an Kleidung selbst zu beheben.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Fähigkeits-Match',
              en: 'New-Skill Match',
              ne: 'नयाँ सीप सिकेको मिलान',
            },
            evidence: 'besuchte ich einen kurzen Näh-Workshop im Repair-Café um die Ecke. Dort lernte ich endlich, kleine Löcher ordentlich zu flicken, Knöpfe fest anzunähen und sogar Ärmel selbst zu kürzen.',
            explain: {
              en: 'At a short sewing workshop in the neighborhood Repair-Café, she learned to patch small holes, sew on buttons firmly, and even shorten sleeves herself.',
              ne: 'रिपेयर-क्याफेको छोटो सिलाइ वर्कसपमा उनले प्वाल टाल्न, टाँक सिउन र बाहुला छोट्याउन आफैँ सिकिन्।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Mit weniger Kleidung im Schrank dauerte das Aussuchen am Morgen länger als zuvor.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Befürchtung-vs.-Realität-Falle',
              en: 'Fear vs. Reality Trap',
              ne: 'डर र वास्तविक नतिजाको जाल',
            },
            evidence: 'Doch das Gegenteil trat ein: Weil mein Schrank übersichtlich war und fast nur noch echte Lieblingsteile enthielt, ging das Anziehen morgens viel schneller als früher.',
            explain: {
              en: 'She initially feared it would take forever to pick outfits, but the opposite happened: getting dressed became much faster ("viel schneller als früher").',
              ne: 'सुरुमा समय धेरै लाग्ला भन्ने डर थियो, तर उल्टो भयो: दराज सफा र छानिएका लुगा मात्र हुँदा बिहान लगाउन झन् छिटो भयो।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Auch nach dem Experiment möchte Hannah pro Jahr nur sehr wenige neue Kleidungsstücke kaufen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Zukunftsplan-Match',
              en: 'Future-Habit Match',
              ne: 'भविष्यको योजना मिलान',
            },
            evidence: 'habe ich mir fest vorgenommen, auch in Zukunft höchstens fünf neue Teile pro Jahr zu kaufen',
            explain: {
              en: 'Aside from sturdy hiking boots she needs, she firmly plans to buy at most five new items per year ("höchstens fünf neue Teile") and keep attending swap nights.',
              ne: 'एउटा बलियो जुत्ताबाहेक भविष्यमा पनि वर्षमा बढीमा पाँचवटा मात्र नयाँ लुगा किन्ने उनको पक्का योजना छ।',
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
          prompt: 'Worum geht es im ersten Presseartikel?',
          options: [
            { key: 'a', text: 'Um neue Stromtarife für Privathaushalte.' },
            { key: 'b', text: 'Um das europäische Recht auf Reparatur für Alltagsgeräte.' },
            { key: 'c', text: 'Um steigende Preise in großen Möbelhäusern.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Recht auf Reparatur – Warum kaputte Geräte künftig länger leben sollen',
            subhead: 'Süddeutsche Verbraucherschau · Technik & Umwelt',
            paragraphs: [
              {
                de: 'Wenn eine Waschmaschine nach drei Jahren plötzlich streikte oder das Display eines Smartphones brach, landeten die Geräte in den vergangenen Jahren meist direkt auf dem Elektroschrott. Oft lag das gar nicht daran, dass Verbraucherinnen den Umweltschutz ignorierten oder keine Werkstätten fanden. Der eigentliche Grund war viel nüchterner: Passende Ersatzteile waren entweder gar nicht erhältlich oder kosteten fast so viel wie eine fabrikneue Maschine.',
                marks: [
                  ['Verbraucherinnen den Umweltschutz ignorierten oder keine Werkstätten fanden', 'trap'],
                  ['Passende Ersatzteile waren entweder gar nicht erhältlich oder kosteten fast so viel wie eine fabrikneue Maschine.', 'answer'],
                ],
              },
              {
                de: 'Genau das soll das neue europäische „Recht auf Reparatur“ spürbar verändern. Hersteller von Alltagsgeräten wie Waschmaschinen, Geschirrspülern, Staubsaugern und Smartphones werden künftig verpflichtet, bis zu zehn Jahre lang bezahlbare Ersatzteile sowie verständliche Reparaturanleitungen bereitzustellen. Wichtig dabei: Nicht nur die eigenen Werkstätten der Marken, sondern auch unabhängige freie Betriebe müssen diese Bauteile zu fairen Bedingungen bestellen können.',
                marks: [
                  ['bis zu zehn Jahre lang bezahlbare Ersatzteile sowie verständliche Reparaturanleitungen bereitzustellen.', 'answer'],
                  ['auch unabhängige freie Betriebe müssen diese Bauteile zu fairen Bedingungen bestellen können.', 'answer'],
                ],
              },
              {
                de: 'Zusätzlich schafft das Gesetz einen direkten Anreiz für Kundinnen und Kunden: Wer während der gesetzlichen Gewährleistung ein defektes Produkt reparieren lässt, statt ein neues Ersatzgerät zu verlangen, erhält zwölf zusätzliche Monate Garantie geschenkt. Außerdem entsteht eine offene europäische Online-Plattform, auf der Bürger schnell geprüfte Reparaturbetriebe und deren Preise vergleichen können.',
                marks: [
                  ['erhält zwölf zusätzliche Monate Garantie geschenkt.', 'trap'],
                  ['geprüfte Reparaturbetriebe und deren Preise vergleichen können.', 'trap'],
                ],
              },
              {
                de: 'Verbraucherzentralen und Umweltverbände begrüßen diesen Schritt als wichtiges Signal gegen wachsende Müllberge. Gleichzeitig weisen sie auf eine deutliche Lücke hin: Viele kleine Elektronikartikel wie günstige Kopfhörer, einfache Kaffeemaschinen oder elektrische Zahnbürsten fallen noch nicht unter die strengen Vorgaben und sind oft so fest verklebt, dass sich das Gehäuse kaum ohne Schaden öffnen lässt.',
                marks: [
                  ['Verbraucherzentralen und Umweltverbände begrüßen diesen Schritt', 'clue'],
                  ['Viele kleine Elektronikartikel wie günstige Kopfhörer, einfache Kaffeemaschinen oder elektrische Zahnbürsten fallen noch nicht unter die strengen Vorgaben', 'answer'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Mehrweg statt Müllberg – Wie neue Pfandsysteme den Alltag verändern',
            subhead: 'Rheinische Rundschau · Konsum & Stadtleben',
            paragraphs: [
              {
                de: 'Dass leere Getränkeflaschen in Deutschland gegen Pfand zurück in den Supermarkt wandern, gehört längst zur täglichen Routine – über fünfundneunzig Prozent landen wieder im Kreislauf. Bei Kaffee zum Mitnehmen, Salaten oder warmen Mittagsgerichten wuchsen die Einweg-Abfallberge dagegen jahrelang rasant an. Seit der bundesweiten Mehrwegangebotspflicht müssen nun jedoch alle größeren Cafés, Bäckereien und Lieferdienste wiederverwendbare Pfandbehälter anbieten.',
                marks: [
                  ['bundesweiten Mehrwegangebotspflicht', 'clue'],
                  ['wiederverwendbare Pfandbehälter anbieten.', 'clue'],
                ],
              },
              {
                de: 'Frühere lokale Versuche mit eigenen Mehrwegbechern waren oft rasch eingeschlafen. Weder gingen die Becher beim Transport schnell kaputt noch kostete der Kaffee darin mehr Geld. Das Hauptproblem war schlicht die fehlende Bequemlichkeit: Weil fast jede Bäckerei ein eigenes Modell nutzte, konnten Kundinnen den Becher nur in genau derselben Filiale zurückgeben und ließen das System bald wieder liegen.',
                marks: [
                  ['Weder gingen die Becher beim Transport schnell kaputt noch kostete der Kaffee darin mehr Geld.', 'trap'],
                  ['konnten Kundinnen den Becher nur in genau derselben Filiale zurückgeben', 'answer'],
                ],
              },
              {
                de: 'Moderne stadtweite Pfandnetzwerke lösen genau diese Hürde. In Städten wie Freiburg, Tübingen oder Hamburg arbeiten hunderte Imbisse, Mensen und Supermärkte mit einheitlichen Boxen aus stabilem Kunststoff oder Edelstahl. Gegen fünf Euro Pfand nimmt man sein Mittagessen mit und wirft die leere Schale später flexibel bei irgendeinem teilnehmenden Partner oder an einem zentralen Rückgabeautomaten ein, wo sie hygienisch gespült wird.',
                marks: [
                  ['Gegen fünf Euro Pfand', 'trap'],
                  ['wirft die leere Schale später flexibel bei irgendeinem teilnehmenden Partner oder an einem zentralen Rückgabeautomaten ein', 'answer'],
                ],
              },
              {
                de: 'Die teilnehmenden Gastronomen ziehen insgesamt eine positive Bilanz, berichten aber von einem unerwarteten Alltagsproblem: Viele Kunden vergessen schlicht, die hochwertigen Schalen rasch abzugeben, und horten sie monatelang im eigenen Küchenschrank. Fehlen die Behälter im Umlauf, müssen Betriebe teuer nachbestellen. Deshalb testen erste Städte nun freundliche Erinnerungsfunktionen per App oder ein etwas höheres Pfand.',
                marks: [
                  ['Viele Kunden vergessen schlicht, die hochwertigen Schalen rasch abzugeben, und horten sie monatelang im eigenen Küchenschrank.', 'answer'],
                  ['freundliche Erinnerungsfunktionen per App', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: 'Warum wurden kaputte Haushaltsgeräte laut Text 1 bisher oft einfach weggeworfen?',
            options: [
              { key: 'a', label: 'a', text: 'Weil sich fast niemand für Umweltschutz interessierte.' },
              { key: 'b', label: 'b', text: 'Weil es in Deutschland keine Reparaturwerkstätten mehr gab.' },
              { key: 'c', label: 'c', text: 'Weil Ersatzteile fehlten oder fast so teuer waren wie ein neues Gerät.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Nicht-Grund-vs.-Echter-Grund-Falle',
              en: 'Ruled-Out vs. Real-Reason Trap',
              ne: 'गलत र वास्तविक कारण छुट्याउने जाल',
            },
            evidence: 'Passende Ersatzteile waren entweder gar nicht erhältlich oder kosteten fast so viel wie eine fabrikneue Maschine.',
            explain: {
              en: 'Lack of eco-awareness and missing shops are both ruled out; the real reason was unavailable spare parts or repair costs nearly matching a brand-new machine.',
              ne: 'वातावरणप्रति बेवास्ता वा पसल नभएको कारण होइन; पार्टपुर्जा नपाइनु वा नयाँ मेसिनजत्तिकै महँगो पर्नु मुख्य कारण थियो।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Wozu verpflichtet das neue europäische „Recht auf Reparatur“ die Hersteller?',
            options: [
              { key: 'a', label: 'a', text: 'Sie müssen jahrelang Ersatzteile und Anleitungen auch an freie Werkstätten liefern.' },
              { key: 'b', label: 'b', text: 'Sie müssen jedes defekte Gerät kostenlos gegen ein neues Modell austauschen.' },
              { key: 'c', label: 'c', text: 'Sie dürfen Reparaturen künftig nur noch in ihren eigenen Markenwerkstätten erlauben.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Nicht-Nur-Sondern-Auch-Falle',
              en: 'Open-Access Rule Match',
              ne: 'स्वतन्त्र वर्कसपलाई समेत खुला नियम मिलान',
            },
            evidence: 'bis zu zehn Jahre lang bezahlbare Ersatzteile sowie verständliche Reparaturanleitungen bereitzustellen. Wichtig dabei: Nicht nur die eigenen Werkstätten der Marken, sondern auch unabhängige freie Betriebe müssen diese Bauteile zu fairen Bedingungen bestellen können.',
            explain: {
              en: 'Manufacturers must supply affordable spare parts and clear guides for up to ten years, and independent workshops — not just brand factories — must be able to order them.',
              ne: 'उत्पादकले १० वर्षसम्म उचित मूल्यमा पार्टपुर्जा र मर्मत पुस्तिका ब्रान्डका मात्र होइन स्वतन्त्र पसललाई समेत उपलब्ध गराउनुपर्छ।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Welchen Kritikpunkt nennen Verbraucherschützer noch an dem neuen Gesetz?',
            options: [
              { key: 'a', label: 'a', text: 'Nach einer Reparatur verkürzt sich die Garantiezeit für Kunden.' },
              { key: 'b', label: 'b', text: 'Viele kleine Elektrogeräte sind weiter ausgenommen und kaum zu öffnen.' },
              { key: 'c', label: 'c', text: 'Bürger können keine Werkstattpreise im Internet vergleichen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Lob-vs.-Lücke-Falle',
              en: 'Strength vs. Loophole Trap',
              ne: 'राम्रो पक्ष र कमजोरी छुट्याउने जाल',
            },
            evidence: 'Viele kleine Elektronikartikel wie günstige Kopfhörer, einfache Kaffeemaschinen oder elektrische Zahnbürsten fallen noch nicht unter die strengen Vorgaben und sind oft so fest verklebt, dass sich das Gehäuse kaum ohne Schaden öffnen lässt.',
            explain: {
              en: 'Warranties actually get 12 months longer and an EU comparison platform is being built; the gap critics point out is that small glued gadgets like earbuds and simple coffee makers remain excluded.',
              ne: 'ग्यारेन्टी झन् १२ महिना बढ्छ र अनलाइन तुलना पोर्टल पनि बन्छ; मुख्य कमजोरी त हेडफोन र साना उपकरण अझै बाहिर पर्नु र कडा गरी टाँसिनु हो।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Warum hatten frühere Pfandbecher-Versuche laut Text 2 oft wenig Erfolg?',
            options: [
              { key: 'a', label: 'a', text: 'Weil die Becher unterwegs zu leicht kaputtgingen.' },
              { key: 'b', label: 'b', text: 'Weil man sie nur in genau derselben Bäckerei zurückgeben konnte.' },
              { key: 'c', label: 'c', text: 'Weil Getränke im Mehrwegbecher deutlich mehr kosteten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weder-Noch-Ausschluss-Falle',
              en: 'Neither-Nor Exclusion Trap',
              ne: '"Weder … noch" ले काटेका विकल्पको जाल',
            },
            evidence: 'Weil fast jede Bäckerei ein eigenes Modell nutzte, konnten Kundinnen den Becher nur in genau derselben Filiale zurückgeben',
            explain: {
              en: 'Text 2 explicitly rules out fragile cups and higher coffee prices ("Weder … noch"); the real barrier was having to return each cup to the exact same branch.',
              ne: 'कप सजिलै टुट्ने वा कफी महँगो हुने कारण थिएन; हरेक बेकरीको आफ्नै कप भएकाले त्यही शाखामा मात्र फिर्ता गर्नुपर्दा झन्झट भएको थियो।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Was macht die neuen stadtweiten Mehrweg-Netzwerke so praktisch?',
            options: [
              { key: 'a', label: 'a', text: 'Kunden müssen dafür keinerlei Pfand bezahlen.' },
              { key: 'b', label: 'b', text: 'Alle Schalen werden zu Hause behalten und nie gespült.' },
              { key: 'c', label: 'c', text: 'Man kann die Behälter flexibel bei vielen verschiedenen Partnern abgeben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Flexibilitäts-Match',
              en: 'Shared-Return Match',
              ne: 'साझा फिर्ता सञ्जाल मिलान',
            },
            evidence: 'wirft die leere Schale später flexibel bei irgendeinem teilnehmenden Partner oder an einem zentralen Rückgabeautomaten ein',
            explain: {
              en: 'Customers still pay 5 Euro deposit and partners wash the boxes hygienically; the big advantage is dropping empty boxes off flexibly at any participating partner or return kiosk.',
              ne: '५ युरो धरौटी लाग्छ र सफा पखाल्ने काम पनि त्यहीँ हुन्छ; सबैभन्दा ठूलो सुविधा त जुनसुकै सहभागी पसल वा मेसिनमा फिर्ता गर्न मिल्नु हो।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Welches Alltagsproblem beobachten Gastronomen bei den neuen Pfandschalen?',
            options: [
              { key: 'a', label: 'a', text: 'Viele Gäste behalten die Boxen zu lange im eigenen Küchenschrank.' },
              { key: 'b', label: 'b', text: 'Kaum ein Supermarkt möchte an einem stadtweiten Netz teilnehmen.' },
              { key: 'c', label: 'c', text: 'Die Rückgabeautomaten beschädigen die Boxen aus Edelstahl.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Umlauf-Problem-Match',
              en: 'Hoarding-Problem Match',
              ne: 'घरमै थुपार्ने समस्या मिलान',
            },
            evidence: 'Viele Kunden vergessen schlicht, die hochwertigen Schalen rasch abzugeben, und horten sie monatelang im eigenen Küchenschrank.',
            explain: {
              en: 'Customers forget to return the sturdy boxes and hoard them in their kitchen cupboards for months ("horten sie monatelang im eigenen Küchenschrank"), forcing businesses to reorder.',
              ne: 'धेरै ग्राहकले बक्स छिटो फिर्ता गर्न बिर्सेर महिनौँसम्म आफ्नै भान्साको दराजमा थुपारेर राख्ने समस्या देखिएको छ।',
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
          prompt: 'Ein Student möchte seinen alten Schreibtischstuhl kostenlos gegen ein kleines Bücherregal tauschen.',
          answer: 'd',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Secondhand, Tauschen & Reparieren',
            cards: [
              {
                key: 'a',
                title: 'KlamottenKreis – Secondhand-Laden für Kinder & Jugendliche',
                de: 'Gepflegte Kinderkleidung von Größe 62 bis 164, wetterfeste Regenjacken, Gummistiefel und geprüfte Schulranzen zum halben Preis! Jeden Dienstagnachmittag kaufen wir gut erhaltene, zu klein gewordene Kindersachen gegen Bargeld oder Gutschein an. Geöffnet Mo–Sa 9:30–18:00 Uhr.',
                marks: [
                  ['wetterfeste Regenjacken, Gummistiefel und geprüfte Schulranzen', 'answer'],
                  ['kaufen wir gut erhaltene, zu klein gewordene Kindersachen gegen Bargeld oder Gutschein an.', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Repair-Café Weststadt – Hilfe zur Selbsthilfe für Kleingeräte',
                de: 'Wegwerfen war gestern! Jeden ersten Samstag im Monat (14:00–17:30 Uhr) im Nachbarschaftshaus helfen ehrenamtliche Techniker kostenlos dabei, Schreibtischlampen, Mixer, Toaster und Nähmaschinen gemeinsam mit Ihnen zu reparieren. Werkzeug ist vorhanden. Hinweis: keine Großgeräte wie Waschmaschinen!',
                marks: [
                  ['Jeden ersten Samstag im Monat (14:00–17:30 Uhr)', 'clue'],
                  ['ehrenamtliche Techniker kostenlos dabei, Schreibtischlampen, Mixer, Toaster und Nähmaschinen gemeinsam mit Ihnen zu reparieren.', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'RadRetter Mobil – Fahrrad-Werkstatt kommt direkt zu Ihnen',
                de: 'Platter Reifen vor dem Büro oder kaputte Bremse vor der Haustür? Unsere mobile Fahrradwerkstatt fährt montags bis freitags (8:00–18:00 Uhr) direkt zu Ihrem Arbeitsplatz oder nach Hause im gesamten Stadtgebiet. Faire Festpreise, Ersatzschläuche und Lichtanlagen immer an Bord.',
                marks: [
                  ['Platter Reifen vor dem Büro', 'clue'],
                  ['montags bis freitags (8:00–18:00 Uhr) direkt zu Ihrem Arbeitsplatz oder nach Hause', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'TauschBörse Wohnen – Möbel kostenlos tauschen statt wegwerfen',
                de: 'Neue WG oder frischer Wind im Zimmer? Auf unserer kostenlosen Stadtteil-Pinnwand und beim monatlichen Tauschmarkt wechseln Stühle, Schreibtische, Lampen und Bücherregale ganz ohne Geld den Besitzer.',
                marks: [
                  ['Stühle, Schreibtische, Lampen und Bücherregale ganz ohne Geld', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Schuh- und Lederwerkstatt Meister Klein',
                de: 'Gute Schuhe wirft man nicht weg! Seit 1988 erneuern wir abgelaufene Sohlen und Absätze an Leder- und Wanderstiefeln und reparieren defekte Reißverschlüsse oder Nähte an Aktentaschen und Rucksäcken – sauber und meist innerhalb von drei Werktagen.',
                marks: [
                  ['erneuern wir abgelaufene Sohlen und Absätze an Leder- und Wanderstiefeln', 'answer'],
                  ['reparieren defekte Reißverschlüsse oder Nähte an Aktentaschen', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Vintage-Kilo-Markt – Freizeitmode nach Gewicht (nur sonntags!)',
                de: 'Einmal im Monat ausschließlich am Sonntag (11:00–18:00 Uhr) in der Alten Markthalle: Jeans, Freizeitjacken und Pullover aus den 80er- und 90er-Jahren für 39 Euro pro Kilo. Wichtiger Hinweis: keine Business-Mode, keine Herrenanzüge und kein Verkauf unter der Woche.',
                marks: [
                  ['ausschließlich am Sonntag (11:00–18:00 Uhr)', 'trap'],
                  ['keine Business-Mode, keine Herrenanzüge und kein Verkauf unter der Woche.', 'trap'],
                ],
              },
              {
                key: 'g',
                title: 'LeihGala – Festliche Abendkleidung & Anzüge mieten',
                de: 'Hochzeit, Ball oder wichtiges Vorstellungsgespräch? Bei uns leihen Sie elegante Abendkleider und klassische Herrenanzüge für vier Tage ab 35 Euro inklusive professioneller Reinigung. Anprobe Mo–Sa. Achtung: ausschließlich Verleih, kein Verkauf!',
                marks: [
                  ['leihen Sie elegante Abendkleider und klassische Herrenanzüge für vier Tage ab 35 Euro inklusive professioneller Reinigung.', 'answer'],
                  ['ausschließlich Verleih, kein Verkauf!', 'trap'],
                ],
              },
              {
                key: 'h',
                title: 'RefurbTech – Geprüfte Gebraucht-Laptops & Handys mit Garantie',
                de: 'Nachhaltige Technik zum halben Neupreis! Alle generalüberholten Notebooks, Tablets und Smartphones werden von unseren Technikern geprüft, gründlich gereinigt und mit neuem Akku sowie 24 Monaten Garantie verkauft. Besonders beliebt bei Studierenden.',
                marks: [
                  ['generalüberholten Notebooks, Tablets und Smartphones', 'clue'],
                  ['mit neuem Akku sowie 24 Monaten Garantie verkauft.', 'answer'],
                ],
              },
              {
                key: 'i',
                title: 'NähTreff „Faden & Knopf“ – Offener Flick-Abend im Bürgerzentrum',
                de: 'Jeden Donnerstag von 18:00 bis 20:30 Uhr stellen wir Nähmaschinen, Nadeln und Garn bereit, damit Sie Löcher in Ihrer eigenen Kleidung unter Anleitung selbst flicken können. Bitte beachten: kein Kleiderverkauf vor Ort.',
                marks: [
                  ['Löcher in Ihrer eigenen Kleidung unter Anleitung selbst flicken', 'trap'],
                  ['kein Kleiderverkauf vor Ort.', 'trap'],
                ],
              },
              {
                key: 'j',
                title: 'BücherSchrank 24 – Offener Büchertausch am Marktplatz',
                de: 'Lesestoff rund um die Uhr und völlig gratis! Nehmen Sie jederzeit Romane, Krimis oder Kochbücher mit und stellen Sie gut erhaltene Bücher aus Ihrem Regal hinein – ganz ohne Ausweis oder Anmeldung. Bitte keine Zeitungen oder kaputten Bände.',
                marks: [
                  ['Romane, Krimis oder Kochbücher', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Ihr Nachbar möchte am Samstag mit fachkundiger, kostenloser Hilfe lernen, wie er seine kaputte Schreibtischlampe und seinen Mixer repariert.',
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
              de: 'Geräte-und-Tag-Match',
              en: 'Appliance & Saturday Match',
              ne: 'उपकरण र शनिबार समय मिलान',
            },
            evidence: 'Jeden ersten Samstag im Monat (14:00–17:30 Uhr) im Nachbarschaftshaus helfen ehrenamtliche Techniker kostenlos dabei, Schreibtischlampen, Mixer, Toaster und Nähmaschinen gemeinsam mit Ihnen zu reparieren.',
            explain: {
              en: 'Ad b meets every first Saturday and volunteer technicians help visitors repair desk lamps and blenders together for free.',
              ne: 'विज्ञापन b मा महिनाको पहिलो शनिबार स्वयंसेवक प्राविधिकले निःशुल्क रूपमा टेबल बत्ती र मिक्सर सँगै मर्मत गर्न सिकाउँछन्।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Eine Bekannte sucht günstig eine Regenjacke und einen Schulranzen für ihren achtjährigen Sohn und möchte gleichzeitig zu klein gewordene Kinderkleidung verkaufen.',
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
              de: 'Kauf-und-Ankauf-Match',
              en: 'Buy & Sell-Back Match',
              ne: 'किन्न र बेच्न दुवै मिल्ने विज्ञापन',
            },
            evidence: 'wetterfeste Regenjacken, Gummistiefel und geprüfte Schulranzen zum halben Preis! Jeden Dienstagnachmittag kaufen wir gut erhaltene, zu klein gewordene Kindersachen gegen Bargeld oder Gutschein an.',
            explain: {
              en: 'Ad a sells half-price kids’ rain jackets and school bags (sizes 62–164) and also buys back outgrown kids’ clothing every Tuesday afternoon.',
              ne: 'विज्ञापन a मा आधा मूल्यमा बच्चाको रेनकोट र स्कुल झोला पाइन्छ र मङ्गलबार साना भइसकेका लुगा पनि किनिन्छ।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Ihre Freundin ist auf eine festliche Hochzeit eingeladen, will kein teures Abendkleid kaufen und möchte stattdessen eines inklusive Reinigung ausleihen.',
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
              de: 'Leih-Service-Match',
              en: 'Rental + Cleaning Match',
              ne: 'भाडा र सफाइ सुविधा मिलान',
            },
            evidence: 'Bei uns leihen Sie elegante Abendkleider und klassische Herrenanzüge für vier Tage ab 35 Euro inklusive professioneller Reinigung.',
            explain: {
              en: 'Ad g rents out evening dresses for four days starting at 35 Euro with professional dry cleaning included.',
              ne: 'विज्ञापन g मा ३५ युरोदेखि चार दिनका लागि पार्टी लुगा व्यावसायिक सफाइसहितै भाडामा पाइन्छ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Ihre Kollegin hat vor dem Büro einen platten Fahrradreifen und sucht einen Dienst, der ihr Rad werktags direkt am Arbeitsplatz repariert.',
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
              de: 'Mobil-Service-Match',
              en: 'On-Site Mobile-Service Match',
              ne: 'कार्यस्थलमै आउने सेवा मिलान',
            },
            evidence: 'Unsere mobile Fahrradwerkstatt fährt montags bis freitags (8:00–18:00 Uhr) direkt zu Ihrem Arbeitsplatz oder nach Hause im gesamten Stadtgebiet.',
            explain: {
              en: 'Ad c is a mobile bike workshop that drives straight to your workplace Monday through Friday with spare inner tubes on board.',
              ne: 'विज्ञापन c को मोबाइल साइकल मर्मत टोली सोमबारदेखि शुक्रबारसम्म सिधै अफिस वा घरमै आएर टायर बनाइदिन्छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Ihr Bruder sucht einen Secondhand-Laden, in dem er am Montagvormittag günstig einen getragenen Herrenanzug für ein Vorstellungsgespräch kaufen kann.',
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
              en: 'Zero-Match Trap (f & g both fail)',
              ne: 'शून्य उत्तरको जाल (कुनै विज्ञापन मिल्दैन)',
            },
            evidence: 'ausschließlich Verleih, kein Verkauf!',
            explain: {
              en: 'This is the mandatory "0" (no match)! Ad g has men’s suits on Mondays, but ONLY rents them ("ausschließlich Verleih, kein Verkauf!"); ad f sells secondhand clothes, but only on Sundays and has no business suits ("keine Herrenanzüge und kein Verkauf unter der Woche."); ad a is only for children/teens.',
              ne: 'यही हो अनिवार्य "0" (कुनै मिल्दैन) प्रश्न! विज्ञापन g मा सुट भए पनि भाडामा मात्र पाइन्छ, किन्न मिल्दैन ("kein Verkauf!"); विज्ञापन f आइतबार मात्र खुल्छ र सुट पाइँदैन; अनि a बच्चाको मात्र हो।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Ihr Onkel möchte an seinen geliebten Wanderstiefeln neue Sohlen anbringen lassen und gleichzeitig den defekten Reißverschluss seiner Aktentasche reparieren lassen.',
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
              de: 'Schuh-und-Taschen-Match',
              en: 'Boots & Briefcase Match',
              ne: 'जुत्ता र झोला दुवै मर्मत मिलान',
            },
            evidence: 'erneuern wir abgelaufene Sohlen und Absätze an Leder- und Wanderstiefeln und reparieren defekte Reißverschlüsse oder Nähte an Aktentaschen',
            explain: {
              en: 'Ad e specifically replaces worn soles on hiking boots and repairs broken zippers on briefcases within three working days.',
              ne: 'विज्ञापन e को छाला तथा जुत्ता पसलमा हाइकिङ बुटको सोल फेर्ने र ब्रिफकेसको चेन बनाउने दुवै काम हुन्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ein Student sucht für die Uni ein günstiges gebrauchtes Notebook mit neuem Akku und zwei Jahren Garantie.',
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
              de: 'Technik-und-Garantie-Match',
              en: 'Refurbished + 24-Month Warranty Match',
              ne: 'नयाँ ब्याट्री र २४ महिने ग्यारेन्टी मिलान',
            },
            evidence: 'Alle generalüberholten Notebooks, Tablets und Smartphones werden von unseren Technikern geprüft, gründlich gereinigt und mit neuem Akku sowie 24 Monaten Garantie verkauft.',
            explain: {
              en: 'Ad h sells refurbished notebooks at half the new price with a fresh battery and 24 months (2 years) warranty.',
              ne: 'विज्ञापन h मा जाँच गरिएका पुराना ल्यापटप नयाँ ब्याट्री र २४ महिना (२ वर्ष) ग्यारेन्टीसहित आधा मूल्यमै बेचिन्छ।',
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
          'In einem Verbrauchermagazin wird die Frage diskutiert: „Sollten Menschen den größten Teil ihrer Kleidung künftig Secondhand kaufen?“ Lesen Sie die sieben Lesermeinungen (20 bis 26) und entscheiden Sie jeweils: Ist diese Person dafür? Wählen Sie „Ja“ oder „Nein“.',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Thomas dafür, dass Menschen den größten Teil ihrer Kleidung künftig Secondhand kaufen?',
          answer: 'Ja',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Den größten Teil der Kleidung Secondhand kaufen?',
            cards: [
              {
                key: '20',
                title: 'Beate, 51, Kiel',
                de: 'Früher war ich skeptisch, ob getragene Kleidung ordentlich genug fürs Büro aussieht. Seit ich aber gut sortierte Secondhand-Läden und Online-Börsen entdeckt habe, stammt fast mein ganzer Kleiderschrank aus zweiter Hand. Die Stoffe sind oft viel stabiler als bei billiger Neuware, und ich spare enorm viel Geld. Deshalb finde ich, wir sollten künftig den Großteil unserer Kleidung Secondhand kaufen.',
                marks: [
                  ['Früher war ich skeptisch', 'trap'],
                  ['Deshalb finde ich, wir sollten künftig den Großteil unserer Kleidung Secondhand kaufen.', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Steffen, 39, Dortmund',
                de: 'Gebrauchte Bücher oder Möbel kaufe ich sehr gern, denn Umweltschutz ist mir wichtig. Bei Kleidung habe ich allerdings ein praktisches Problem: Mit fast zwei Metern Körpergröße und Schuhgröße 47 suche ich in Secondhand-Geschäften stundenlang vergebens nach passenden Sachen. Als Hauptlösung für die meisten Kleidungsstücke funktioniert das für mich leider überhaupt nicht.',
                marks: [
                  ['Gebrauchte Bücher oder Möbel kaufe ich sehr gern', 'trap'],
                  ['Als Hauptlösung für die meisten Kleidungsstücke funktioniert das für mich leider überhaupt nicht.', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Miriam, 26, Mainz',
                de: 'Als Textilstudentin weiß ich genau, wie viel Wasser und Chemie allein in einem einzigen neuen T-Shirt stecken. Auf der Welt existiert längst genug Kleidung für die nächsten Jahrzehnte! Wer den größten Teil seiner Garderobe gebraucht statt neu kauft, entlastet das Klima sofort – genau diesen Weg sollten wir alle gehen.',
                marks: [
                  ['Auf der Welt existiert längst genug Kleidung für die nächsten Jahrzehnte!', 'clue'],
                  ['genau diesen Weg sollten wir alle gehen.', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Lakshmi Shrestha, 21, Leipzig',
                de: 'Als ich aus Kathmandu für meine Ausbildung nach Deutschland kam, waren mir fabrikneue Wintermäntel viel zu teuer. In einem gemeinnützigen Secondhand-Laden habe ich dann einen fast ungetragenen Wollmantel für fünfundzwanzig Euro gefunden und dabei gleich nette Leute aus dem Viertel kennengelernt. Ich unterstütze es voll und ganz, Kleidung überwiegend aus zweiter Hand zu kaufen.',
                marks: [
                  ['fast ungetragenen Wollmantel für fünfundzwanzig Euro gefunden', 'clue'],
                  ['Ich unterstütze es voll und ganz, Kleidung überwiegend aus zweiter Hand zu kaufen.', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Holger, 62, Regensburg',
                de: 'Ich gebe zu, dass wir heute viel zu viel billige Mode konsumieren. Trotzdem mag ich das Gefühl einfach nicht, Hemden oder Hosen anzuziehen, die vorher fremde Menschen getragen haben. Statt auf Secondhand als Standard zu setzen, kaufe ich lieber sehr selten, dafür aber neu und hochwertig und trage meine Sachen zehn Jahre lang.',
                marks: [
                  ['wir heute viel zu viel billige Mode konsumieren.', 'trap'],
                  ['Statt auf Secondhand als Standard zu setzen, kaufe ich lieber sehr selten, dafür aber neu und hochwertig', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Nadine, 34, Bremen',
                de: 'Für Kinder-Gummistiefel schaue ich ab und zu auf den Flohmarkt, das macht Spaß. Aber neben Vollzeitjob und zwei kleinen Kindern habe ich abends keine Zeit, mich durch hunderte private Online-Anzeigen zu klicken, Maße abzufragen und fehlende Umtauschrechte in Kauf zu nehmen. Für den Großteil unseres Kleiderbedarfs ist Secondhand im Alltag schlicht zu aufwendig.',
                marks: [
                  ['Für Kinder-Gummistiefel schaue ich ab und zu auf den Flohmarkt, das macht Spaß.', 'trap'],
                  ['Für den Großteil unseres Kleiderbedarfs ist Secondhand im Alltag schlicht zu aufwendig.', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Tarek, 29, Stuttgart',
                de: 'Dass Secondhand schäbig oder altmodisch sei, ist ein veraltetes Vorurteil. Gebrauchte Jeans und Jacken sind bereits mehrfach gewaschen, laufen nicht mehr ein und kosten meist die Hälfte. Wenn wir wirklich weniger Textilmüll produzieren wollen, bin ich eindeutig dafür, den größten Teil unserer Kleidung gebraucht zu kaufen.',
                marks: [
                  ['veraltetes Vorurteil', 'clue'],
                  ['bin ich eindeutig dafür, den größten Teil unserer Kleidung gebraucht zu kaufen.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Beate dafür, den größten Teil der Kleidung künftig Secondhand zu kaufen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Früher-Heute-Wandel',
              en: 'Past-Doubt vs. Current-Support Trap',
              ne: 'पहिलेको शङ्का र अहिलेको समर्थन',
            },
            evidence: 'Deshalb finde ich, wir sollten künftig den Großteil unserer Kleidung Secondhand kaufen.',
            explain: {
              en: 'Beate used to be skeptical, but now buys almost her whole wardrobe secondhand and clearly supports making it the main way to shop.',
              ne: 'बियाते पहिले शङ्कालु थिइन्, तर अहिले धेरैजसो लुगा सेकेन्डह्यान्ड नै किन्छिन् र यही तरिका अपनाउनुपर्छ भनी समर्थन गर्छिन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Steffen dafür, den größten Teil der Kleidung künftig Secondhand zu kaufen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Anderes-Produkt-Falle',
              en: 'Other-Category-Yes Trap',
              ne: 'अरू सामानमा समर्थन तर लुगामा अस्वीकार',
            },
            evidence: 'Als Hauptlösung für die meisten Kleidungsstücke funktioniert das für mich leider überhaupt nicht.',
            explain: {
              en: 'Steffen likes used books and furniture, but because of his tall build and large shoe size he says secondhand does not work at all as the main source for clothes.',
              ne: 'स्टेफेन पुरानो किताब र फर्निचर किन्छन्, तर अग्लो कद र ठूलो जुत्ताको साइजका कारण लुगामा यो मुख्य विकल्प चल्दैन भन्छन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Miriam dafür, den größten Teil der Kleidung künftig Secondhand zu kaufen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Umwelt-Zustimmung',
              en: 'Climate-Reason Support',
              ne: 'वातावरणीय कारणले स्पष्ट समर्थन',
            },
            evidence: 'Wer den größten Teil seiner Garderobe gebraucht statt neu kauft, entlastet das Klima sofort – genau diesen Weg sollten wir alle gehen.',
            explain: {
              en: 'Miriam emphasizes how much water and chemicals new clothes use and says we should all follow the path of buying most clothes secondhand.',
              ne: 'मिरियामले नयाँ कपडामा धेरै पानी र रसायन खर्च हुने भएकाले सबैले सेकेन्डह्यान्ड बाटो नै रोज्नुपर्छ भन्छिन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Lakshmi Shrestha dafür, den größten Teil der Kleidung künftig Secondhand zu kaufen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Erfahrungs-Zustimmung',
              en: 'Personal-Experience Support',
              ne: 'व्यक्तिगत अनुभवबाट पूर्ण समर्थन',
            },
            evidence: 'Ich unterstütze es voll und ganz, Kleidung überwiegend aus zweiter Hand zu kaufen.',
            explain: {
              en: 'Having found an almost new wool coat for 25 Euro and met nice neighbors, Lakshmi fully supports ("unterstütze es voll und ganz") buying clothes mainly secondhand.',
              ne: '२५ युरोमै लगभग नयाँ ऊनी कोट भेटेको अनुभव सुनाउँदै लक्ष्मीले धेरैजसो लुगा सेकेन्डह्यान्ड किन्ने कुरामा पूर्ण समर्थन गर्छिन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Holger dafür, den größten Teil der Kleidung künftig Secondhand zu kaufen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Kritik-am-Konsum-Falle',
              en: 'Anti-Fast-Fashion ≠ Pro-Secondhand Trap',
              ne: 'फास्ट फेसनको विरोध तर सेकेन्डह्यान्ड अस्वीकार',
            },
            evidence: 'Statt auf Secondhand als Standard zu setzen, kaufe ich lieber sehr selten, dafür aber neu und hochwertig',
            explain: {
              en: 'Even though Holger dislikes cheap fast fashion, he feels uncomfortable wearing strangers’ clothes and prefers buying rare, high-quality new pieces instead of making secondhand standard.',
              ne: 'होल्गर सस्तो फेसनको विरोधी भए पनि अरूले लगाएको लुगा लगाउन मन नपर्ने भएकाले कम तर नयाँ र टिकाउ लुगा किन्ने पक्षमा छन्।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Nadine dafür, den größten Teil der Kleidung künftig Secondhand zu kaufen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Gelegentlich-vs.-Großteil-Falle',
              en: 'Occasional vs. Majority Trap',
              ne: 'कहिलेकाहीँ र धेरैजसोको फरक जाल',
            },
            evidence: 'Für den Großteil unseres Kleiderbedarfs ist Secondhand im Alltag schlicht zu aufwendig.',
            explain: {
              en: 'Nadine enjoys occasional flea markets for kids’ boots, yet rejects secondhand for the majority of daily clothing ("schlicht zu aufwendig") due to time pressure and lack of returns.',
              ne: 'नाडिन कहिलेकाहीँ बच्चाको बुट खोज्न गए पनि समय अभावका कारण धेरैजसो लुगा सेकेन्डह्यान्ड किन्न झन्झटिलो हुने भन्दै अस्वीकार गर्छिन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Tarek dafür, den größten Teil der Kleidung künftig Secondhand zu kaufen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Vorurteil-Entkräftung',
              en: 'Prejudice-Rejection Support',
              ne: 'पुरानो धारणा काटेर समर्थन',
            },
            evidence: 'bin ich eindeutig dafür, den größten Teil unserer Kleidung gebraucht zu kaufen.',
            explain: {
              en: 'Tarek dismisses old prejudices, praises pre-washed half-price jeans, and states he is clearly in favor ("eindeutig dafür").',
              ne: 'तारेकले पुराना पूर्वाग्रह गलत भएको बताउँदै कपडाको फोहोर घटाउन सेकेन्डह्यान्ड किन्ने पक्षमा स्पष्ट समर्थन गर्छन्।',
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
          'Lesen Sie die folgende Verleihordnung der gemeinnützigen Werkzeugbibliothek „WerkRaum Süd“. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Verleihordnung & Nutzungsbedingungen der Werkzeugbibliothek „WerkRaum Süd“',
            subhead: 'Gemeinnütziger Verein WerkRaum Süd e. V. · Gültig ab Mai',
            paragraphs: [
              {
                de: '1. Mitgliedschaft und Anmeldung: Mitglied werden können alle Personen ab 18 Jahren mit Wohnsitz in der Stadt gegen Vorlage eines gültigen Personalausweises und einer aktuellen Meldebestätigung. Jugendliche im Alter von 16 und 17 Jahren dürfen ebenfalls Mitglied werden und einfache Handwerkzeuge ausleihen, sofern sie bei der Anmeldung eine schriftliche Einverständniserklärung eines Erziehungsberechtigten vorlegen. Der reguläre Jahresbeitrag beträgt 36 Euro; Auszubildende, Studierende und Rentnerinnen zahlen ermäßigt 18 Euro.',
                marks: [
                  ['alle Personen ab 18 Jahren', 'trap'],
                  ['Jugendliche im Alter von 16 und 17 Jahren dürfen ebenfalls Mitglied werden und einfache Handwerkzeuge ausleihen, sofern sie bei der Anmeldung eine schriftliche Einverständniserklärung eines Erziehungsberechtigten vorlegen.', 'answer'],
                  ['reguläre Jahresbeitrag beträgt 36 Euro', 'trap'],
                ],
              },
              {
                de: '2. Ausleihdauer und Verlängerung: Jedes Mitglied darf höchstens drei Werkzeuge gleichzeitig für eine reguläre Leihdauer von sieben Kalendertagen mitnehmen. Eine einmalige kostenlose Verlängerung um weitere sieben Tage ist per E-Mail oder im Online-Konto bis spätestens 24 Stunden vor dem Rückgabedatum möglich – vorausgesetzt, dass keine Reservierung eines anderen Mitglieds vorliegt. Nach Ablauf der Frist kann ein Gerät nicht mehr automatisch verlängert werden.',
                marks: [
                  ['höchstens drei Werkzeuge gleichzeitig', 'trap'],
                  ['bis spätestens 24 Stunden vor dem Rückgabedatum möglich – vorausgesetzt, dass keine Reservierung eines anderen Mitglieds vorliegt.', 'answer'],
                  ['Nach Ablauf der Frist kann ein Gerät nicht mehr automatisch verlängert werden.', 'trap'],
                ],
              },
              {
                de: '3. Sorgfalt, Reinigung und Verbrauchsmaterial: Sämtliche Werkzeuge werden voll funktionsfähig ausgegeben und müssen besenrein und sauber samt allem Zubehör zurückgebracht werden. Verbrauchsmaterialien wie Schleifpapier, Bohrer oder Klebesticks werden nicht mitverliehen, können aber am Tresen zum günstigen Einkaufspreis erworben werden. Ausgeliehene Geräte dürfen nicht an Dritte außerhalb des eigenen Haushalts weitergegeben werden.',
                marks: [
                  ['besenrein und sauber samt allem Zubehör zurückgebracht werden.', 'clue'],
                  ['dürfen nicht an Dritte außerhalb des eigenen Haushalts weitergegeben werden.', 'trap'],
                ],
              },
              {
                de: '4. Verspätete Rückgabe und Schäden: Bei verspäteter Rückgabe fällt eine Säumnisgebühr von zwei Euro pro Gerät und Öffnungstag an. Geht ein Werkzeug trotz normaler, sachgemäßer Nutzung kaputt, übernimmt der Verein die Reparaturkosten – das Mitglied muss den Defekt lediglich bei der Rückgabe ehrlich melden, damit das Gerät gesperrt und repariert werden kann. Nur bei Verlust oder grober Fahrlässigkeit muss der Wiederbeschaffungswert ersetzt werden.',
                marks: [
                  ['Säumnisgebühr von zwei Euro pro Gerät und Öffnungstag', 'trap'],
                  ['Geht ein Werkzeug trotz normaler, sachgemäßer Nutzung kaputt, übernimmt der Verein die Reparaturkosten – das Mitglied muss den Defekt lediglich bei der Rückgabe ehrlich melden', 'answer'],
                  ['Nur bei Verlust oder grober Fahrlässigkeit', 'trap'],
                ],
              },
              {
                de: '5. Sicherheit und Haftung: Vor der erstmaligen Ausleihe motorbetriebener Geräte wie Kreissägen, Winkelschleifern oder Nähmaschinen ist eine kostenlose zehnminütige Sicherheitseinweisung am Tresen verpflichtend. Passende Schutzbrillen und Gehörschutz werden zusammen mit dem Gerät gratis verliehen. Die Nutzung der Werkzeuge ist ausschließlich für private Zwecke bestimmt; gewerbliche Handwerksbetriebe sind von der Ausleihe ausgeschlossen.',
                marks: [
                  ['Vor der erstmaligen Ausleihe motorbetriebener Geräte wie Kreissägen, Winkelschleifern oder Nähmaschinen ist eine kostenlose zehnminütige Sicherheitseinweisung am Tresen verpflichtend.', 'answer'],
                  ['Schutzbrillen und Gehörschutz werden zusammen mit dem Gerät gratis verliehen.', 'trap'],
                  ['gewerbliche Handwerksbetriebe sind von der Ausleihe ausgeschlossen.', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Was gilt für 16-Jährige, die sich bei „WerkRaum Süd“ anmelden möchten?',
            options: [
              { key: 'a', label: 'a', text: 'Sie müssen den vollen Jahresbeitrag von 36 Euro bezahlen.' },
              { key: 'b', label: 'b', text: 'Sie brauchen eine schriftliche Erlaubnis eines Erziehungsberechtigten.' },
              { key: 'c', label: 'c', text: 'Sie dürfen erst ab dem 18. Geburtstag Mitglied werden.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Alters-Ausnahme-Falle',
              en: 'Age-Condition Trap',
              ne: 'उमेरको अपवाद शर्तको जाल',
            },
            evidence: 'Jugendliche im Alter von 16 und 17 Jahren dürfen ebenfalls Mitglied werden und einfache Handwerkzeuge ausleihen, sofern sie bei der Anmeldung eine schriftliche Einverständniserklärung eines Erziehungsberechtigten vorlegen.',
            explain: {
              en: '16- and 17-year-olds may join and borrow basic hand tools as long as they bring a parent/guardian’s written consent ("schriftliche Einverständniserklärung").',
              ne: '१६ र १७ वर्षका किशोरकिशोरीले अभिभावकको लिखित मञ्जुरीनामा ल्याए सदस्य बनेर साधारण हात-औजार सापट लिन पाउँछन्।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Unter welcher Bedingung darf die Leihfrist eines Werkzeugs kostenlos verlängert werden?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn man mindestens 24 Stunden vorher anfragt und keine Reservierung vorliegt.' },
              { key: 'b', label: 'b', text: 'Immer automatisch, auch wenn das Rückgabedatum schon vorbei ist.' },
              { key: 'c', label: 'c', text: 'Nur wenn man bisher erst ein einziges Werkzeug ausgeliehen hat.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Doppel-Bedingungs-Match',
              en: 'Dual-Condition Match',
              ne: 'दुवै शर्त पूरा हुने मिलान',
            },
            evidence: 'Eine einmalige kostenlose Verlängerung um weitere sieben Tage ist per E-Mail oder im Online-Konto bis spätestens 24 Stunden vor dem Rückgabedatum möglich – vorausgesetzt, dass keine Reservierung eines anderen Mitglieds vorliegt.',
            explain: {
              en: 'Both conditions must hold: request at least 24 hours before the due date AND no other member has reserved the device. After the deadline, automatic renewal is not possible.',
              ne: 'फिर्ता मितिभन्दा कम्तीमा २४ घण्टाअघि अनुरोध गर्नुपर्छ र अरू कसैले रिजर्भ नगरेको हुनुपर्छ। म्याद नाघेपछि स्वतः थपिँदैन।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Was passiert, wenn ein Werkzeug bei normalem Gebrauch kaputtgeht?',
            options: [
              { key: 'a', label: 'a', text: 'Das Mitglied muss immer den vollen Neupreis bezahlen.' },
              { key: 'b', label: 'b', text: 'Das Mitglied zahlt zwei Euro pro Öffnungstag als Reparaturstrafe.' },
              { key: 'c', label: 'c', text: 'Der Verein trägt die Reparaturkosten, wenn das Mitglied den Schaden ehrlich meldet.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Normal-vs.-Fahrlässigkeit-Falle',
              en: 'Normal Use vs. Negligence Trap',
              ne: 'सामान्य प्रयोग र लापरबाही छुट्याउने जाल',
            },
            evidence: 'Geht ein Werkzeug trotz normaler, sachgemäßer Nutzung kaputt, übernimmt der Verein die Reparaturkosten – das Mitglied muss den Defekt lediglich bei der Rückgabe ehrlich melden',
            explain: {
              en: 'If a tool breaks under normal proper use, the association covers repairs as long as the member reports the defect honestly. Replacement cost applies only to loss or gross negligence, and 2 Euro is the late fee.',
              ne: 'सामान्य प्रयोगमै औजार बिग्रेमा फिर्ता गर्दा इमानदारीपूर्वक जानकारी दिए पुग्छ, मर्मत खर्च संस्थाले नै व्यहोर्छ। हर्जाना त हराउँदा वा गम्भीर लापरबाहीमा मात्र हो।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Was ist Pflicht, bevor man erstmals ein motorbetriebenes Werkzeug ausleiht?',
            options: [
              { key: 'a', label: 'a', text: 'Man muss eigene Schutzbrillen und Gehörschutz mitbringen.' },
              { key: 'b', label: 'b', text: 'Man nimmt am Tresen kostenlos an einer kurzen Sicherheitseinweisung teil.' },
              { key: 'c', label: 'c', text: 'Man muss einen eigenen Handwerksbetrieb nachweisen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Pflicht-vs.-Ausschluss-Falle',
              en: 'Mandatory Briefing vs. Excluded Use Trap',
              ne: 'अनिवार्य सुरक्षा जानकारी र निषेधित प्रयोगको जाल',
            },
            evidence: 'Vor der erstmaligen Ausleihe motorbetriebener Geräte wie Kreissägen, Winkelschleifern oder Nähmaschinen ist eine kostenlose zehnminütige Sicherheitseinweisung am Tresen verpflichtend.',
            explain: {
              en: 'A free 10-minute safety briefing at the counter is required before borrowing powered tools for the first time. Safety gear is loaned for free, and commercial businesses are excluded.',
              ne: 'पहिलोपटक मोटर चल्ने औजार लैजानुअघि काउन्टरमा १० मिनेटको निःशुल्क सुरक्षा जानकारी लिनु अनिवार्य छ। चस्मा-कवर निःशुल्क पाइन्छ र व्यापारिक प्रयोग निषेध छ।',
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
          'Ihr Fahrrad war letzte Woche kaputt, und Sie haben es am Samstag in einem Repair-Café gemeinsam mit einem ehrenamtlichen Helfer repariert. Schreiben Sie Ihrer Freundin Tessa eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Beschreiben Sie, was mit Ihrem Fahrrad passiert ist und wie Ihnen im Repair-Café geholfen wurde.',
            en: 'Describe what happened to your bicycle and how you were helped at the Repair-Café.',
            ne: 'तपाईंको साइकलमा के भयो र रिपेयर-क्याफेमा कसरी मद्दत मिल्यो वर्णन गर्नुहोस्।',
          },
          {
            de: 'Erzählen Sie, was Sie bei der Reparatur Neues gelernt haben.',
            en: 'Tell her what new skill you learned during the repair.',
            ne: 'मर्मत गर्दा के नयाँ कुरा सिक्नुभयो सुनाउनुहोस्।',
          },
          {
            de: 'Schlagen Sie Tessa vor, am nächsten Samstag gemeinsam ins Repair-Café zu gehen.',
            en: 'Suggest going to the Repair-Café together with Tessa next Saturday.',
            ne: 'अर्को शनिबार टेसासँग सँगै रिपेयर-क्याफे जाने प्रस्ताव राख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets covered concretely, warm du-greeting and closing, ~80 words (under 40 words = 0 points).',
            ne: 'तीनै बुँदा ठोस विवरणसहित पूरा, साथीको आत्मीय सुरुवात-अन्त्य, करिब ८० शब्द (४० शब्दभन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Smooth paragraph breaks and B1 connectors (Statt ... zu, Dort, Dabei, wie man ...).',
            ne: 'स्पष्ट अनुच्छेद र स्वाभाविक B1 जोड्ने संरचना (Statt ... zu, Dort, Dabei, wie man ...)।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Concrete bike & repair terms (Kette gerissen, Rücklicht, Ehrenamtlicher, spannen, anschließen) instead of repeating "kaputt/gut".',
            ne: '"kaputt/gut" दोहोर्‍याउनुको सट्टा ठोस साइकल र मर्मत शब्दावली (Kette gerissen, Rücklicht, Ehrenamtlicher, spannen)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Clean Perfekt narration, infinitive clause ("Statt ... zu bezahlen"), indirect question ("wie man ... spannt und ... anschließt").',
            ne: 'शुद्ध Perfekt काल, "Statt ... zu" संरचना र क्रिया अन्त्यमा भएको अप्रत्यक्ष वाक्य।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Liebe Tessa,

du glaubst nicht, wie toll mein Samstag war! Letzte Woche ist bei meinem Fahrrad plötzlich die Kette gerissen und das Rücklicht hat nicht mehr funktioniert. Statt viel Geld in einer Werkstatt zu bezahlen, bin ich ins Repair-Café gegangen. Dort hat ein freundlicher Ehrenamtlicher das Rad gemeinsam mit mir repariert.

Dabei habe ich gelernt, wie man eine Fahrradkette richtig spannt und ein lockeres Lichtkabel selbst wieder anschließt. Jetzt traue ich mich endlich an kleine Reparaturen heran!

Hast du Lust, nächsten Samstag um 14 Uhr zusammen hinzugehen? Dein Toaster wartet doch auch noch!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Liebe Tessa,', 'clue'],
            ['ist bei meinem Fahrrad plötzlich die Kette gerissen und das Rücklicht hat nicht mehr funktioniert.', 'answer'],
            ['hat ein freundlicher Ehrenamtlicher das Rad gemeinsam mit mir repariert.', 'answer'],
            ['Dabei habe ich gelernt, wie man eine Fahrradkette richtig spannt und ein lockeres Lichtkabel selbst wieder anschließt.', 'answer'],
            ['Hast du Lust, nächsten Samstag um 14 Uhr zusammen hinzugehen?', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 96 words: covers all three bullets vividly (specific bike defects + volunteer help, exact repair skills learned, clear invitation with day and time next Saturday), uses warm du-tone, and nails B1 structures ("Statt … zu bezahlen", "wie man … spannt und … anschließt").',
            ne: '९६ शब्दमा पूरा ४०/४० अंक: तीनै बुँदा स्पष्ट उदाहरणसहित पूरा छन् (चेन चुँडिएको र बत्ती बिग्रेको, सिकेको सीप र अर्को शनिबार २ बजे जाने निम्तो), साथीको आत्मीय शैली र शुद्ध B1 व्याकरण छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Tessa,

wie geht es dir? Mein Fahrrad war letzte Woche kaputt und ich konnte nicht mehr fahren. Dann bin ich am Samstag ins Repair-Café gegangen und ein Mann hat mein Fahrrad ganz gut repariert. Ich habe dort sehr viel Neues gelernt, weil die Leute waren sehr freundlich.

Wollen wir bald einmal zusammen dorthin gehen? Das macht sicher Spaß.

Bis bald
Lakshmi`,
          marks: [
            ['war letzte Woche kaputt', 'trap'],
            ['Ich habe dort sehr viel Neues gelernt,', 'trap'],
            ['weil die Leute waren sehr freundlich.', 'trap'],
            ['Wollen wir bald einmal zusammen dorthin gehen?', 'trap'],
          ],
          why: {
            en: 'Drops to 26/40 (62 words): never specifies what broke on the bike or what she actually learned ("sehr viel Neues" stays empty), breaks verb-final word order after "weil" ("weil die Leute waren"), and says vague "bald einmal" instead of suggesting next Saturday.',
            ne: 'साइकलमा के बिग्रियो र खास के सिकियो भन्ने खुलाइएको छैन, "weil die Leute waren" मा क्रिया अन्त्यमा राखिएको छैन र अर्को शनिबारको सट्टा अस्पष्ट "bald einmal" लेखिएको छ।',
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
          'In einem Online-Forum diskutieren Nutzerinnen und Nutzer das Thema „Secondhand kaufen statt neu — Trend oder echte Lösung gegen Müll?“. Sie lesen folgenden Beitrag von Oliver: „Secondhand ist doch nur ein kurzer Modetrend für junge Leute. Gebrauchte Sachen gehen sowieso schneller kaputt, und am Ende kaufen alle trotzdem wieder billige Neuware.“ Schreiben Sie nun Ihre eigene Meinung ins Forum (circa 80 Wörter):',
        bullets: [
          {
            de: 'Gehen Sie kurz auf Olivers Beitrag ein.',
            en: 'Briefly react to Oliver’s post.',
            ne: 'ओलिभरको विचारमा छोटो प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Begründen Sie klar Ihre eigene Meinung zum Secondhand-Kaufen.',
            en: 'Give clear reasons for your own opinion on buying secondhand.',
            ne: 'सेकेन्डह्यान्ड किन्ने विषयमा कारणसहित आफ्नो स्पष्ट विचार राख्नुहोस्।',
          },
          {
            de: 'Nennen Sie ein konkretes Alltagsbeispiel, bei dem gebrauchte Produkte besonders sinnvoll sind.',
            en: 'Give a concrete everyday example where secondhand items make special sense.',
            ne: 'पुराना सामान विशेष उपयोगी हुने दैनिक जीवनको एउटा ठोस उदाहरण दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Direct reaction to Oliver, clear personal stance with reasons, concrete everyday example, ~80 words, no letter greeting.',
            ne: 'ओलिभरको कुरामा सीधा प्रतिक्रिया, कारणसहित स्पष्ट मत, दैनिक जीवनको ठोस उदाहरण र करिब ८० शब्द (चिठीको सुरुवात चाहिँदैन)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Logical contrast and build-up using B1 connectors (denn, Trotzdem, Meiner Meinung nach, weil, erstens … zweitens).',
            ne: '"denn", "Trotzdem", "Meiner Meinung nach", "erstens … zweitens" बाट सुसंगत तर्क।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Accurate B1 consumer vocabulary (Rohstoffe, unnötigen Müll, hochwertig, robust, Neuware, Müllberge).',
            ne: 'उपभोक्ता र वातावरणसम्बन्धी B1 शब्दावली (Rohstoffe, hochwertig, robust, Neuware, Müllberge)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Correct passive/subordinate clauses ("genutzt werden", "verbraucht werden"), relative clause ("der … war"), accurate comparisons.',
            ne: 'शुद्ध कर्मवाच्य र सहायक वाक्य ("weil … genutzt werden"), सम्बन्धवाचक वाक्य ("der … war")।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Olivers Skepsis kann ich teilweise verstehen, denn gebrauchte Produkte sehen manchmal nicht mehr perfekt aus. Trotzdem halte ich Secondhand keineswegs nur für einen kurzen Trend.

Meiner Meinung nach ist Secondhand eine echte Lösung gegen unnötigen Müll, weil intakte Gegenstände deutlich länger genutzt werden und weniger neue Rohstoffe verbraucht werden.

Besonders sinnvoll finde ich das bei Kinderkleidung, Möbeln oder Fahrrädern. Ich selbst habe letztes Jahr einen hochwertigen Wintermantel im Secondhand-Laden gefunden, der erstens halb so teuer war und zweitens viel robuster ist als billige Neuware. Wenn mehr Menschen so einkaufen, sinken unsere Müllberge spürbar.`,
          marks: [
            ['Olivers Skepsis kann ich teilweise verstehen, denn', 'answer'],
            ['Trotzdem halte ich Secondhand keineswegs nur für einen kurzen Trend.', 'clue'],
            ['Meiner Meinung nach ist Secondhand eine echte Lösung gegen unnötigen Müll, weil intakte Gegenstände deutlich länger genutzt werden', 'answer'],
            ['Besonders sinnvoll finde ich das bei Kinderkleidung, Möbeln oder Fahrrädern. Ich selbst habe letztes Jahr einen hochwertigen Wintermantel im Secondhand-Laden gefunden', 'answer'],
          ],
          why: {
            en: 'Full 40/40 in 93 words: directly engages Oliver’s doubt with balanced nuance ("teilweise verstehen … Trotzdem"), gives an ecological reason with passive voice, adds a vivid personal example (winter coat: half price + sturdier than cheap new goods), and skips unneeded letter greetings.',
            ne: '९३ शब्दमा पूरा ४०/४० अंक: ओलिभरको शङ्कामा सन्तुलित प्रतिक्रिया, फोहोर र कच्चा पदार्थ बचतको स्पष्ट तर्क, ऊनी कोटको ठोस उदाहरण अनि अनावश्यक चिठीको ढाँचाबिनै शुद्ध B1 संरचना छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Liebe Leserinnen und Leser,

ich finde das Thema Secondhand sehr wichtig für unsere Umwelt heute. Viele Menschen kaufen leider zu viel neu und werfen dann alles einfach weg. Das ist nicht gut für die Natur und kostet viel Geld. Deshalb finde ich Secondhand wirklich gut und sinnvoll, wenn man darauf achtet. Jeder sollte ein bisschen weniger Müll machen.

Viele Grüße`,
          marks: [
            ['Liebe Leserinnen und Leser,', 'trap'],
            ['Das ist nicht gut für die Natur', 'trap'],
            ['Jeder sollte ein bisschen weniger Müll machen.', 'clue'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 26/40 (60 words): never mentions Oliver or responds to his claim that used goods break faster, uses unnecessary email greeting and sign-off, repeats generic A2 phrases ("nicht gut", "wirklich gut"), and misses the required concrete everyday example.',
            ne: 'ओलिभरको नाम र पुराना सामान छिटो बिग्रिन्छन् भन्ने तर्कमा जवाफ छैन, अनावश्यक चिठीको सुरुवात-अन्त्य छ र दैनिक जीवनको ठोस उदाहरण छुटेको छ।',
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
          'Sie haben im „Leihladen Süd“ eine Bohrmaschine ausgeliehen und sollten sie heute zurückbringen. Wegen unerwarteter Überstunden bei der Arbeit schaffen Sie es heute leider nicht mehr. Schreiben Sie Herrn Braun vom Leihladen Süd eine kurze formelle E-Mail (circa 40 Wörter):',
        bullets: [
          {
            de: 'Entschuldigen Sie sich höflich dafür, dass Sie die Bohrmaschine einen Tag später zurückgeben.',
            en: 'Apologize politely for returning the borrowed drill one day late.',
            ne: 'सापट लिएको ड्रिल मेसिन एक दिन ढिलो फिर्ता गर्नुपरेकोमा शिष्ट माफी माग्नुहोस्।',
          },
          {
            de: 'Nennen Sie kurz den Grund für die Verspätung (Überstunden bei der Arbeit).',
            en: 'Briefly state the reason for the delay (overtime at work).',
            ne: 'ढिलाइको कारण (अफिसमा थप समय काम गर्नुपरेको) छोटकरीमा बताउनुहोस्।',
          },
          {
            de: 'Bestätigen Sie die genaue Uhrzeit, zu der Sie das Gerät morgen zurückbringen.',
            en: 'Confirm the exact time you will return the drill tomorrow.',
            ne: 'भोलि मेसिन फिर्ता ल्याउने ठ्याक्कै समय स्पष्ट उल्लेख गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets covered clearly, proper formal salutation ("Sehr geehrter Herr Braun,") and formal sign-off with full name.',
            ne: 'तीनै बुँदा स्पष्ट पूरा, सही औपचारिक सुरुवात ("Sehr geehrter Herr Braun,") र पूरा नामसहित औपचारिक अन्त्य।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Polite, focused two-paragraph message staying right around 45–58 words.',
            ne: '४५–५८ शब्दभित्र छरितो र विनम्र दुई अनुच्छेदको संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Natural formal wording (unerwartet Überstunden, geliehene Bohrmaschine, pünktlich, Verständnis).',
            ne: 'उपयुक्त औपचारिक शब्दहरू (unerwartet Überstunden, geliehene Bohrmaschine, Verständnis)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Clean verb-final "weil" and "dass" clauses, consistent capitalized "Sie / Ihr".',
            ne: 'अन्त्यमा क्रिया भएको "weil" र "dass" वाक्य अनि ठूलो अक्षरको "Sie / Ihr"।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrter Herr Braun,

leider schaffe ich es heute nicht mehr zum Leihladen Süd, weil ich bei der Arbeit unerwartet Überstunden machen musste. Bitte entschuldigen Sie, dass ich die geliehene Bohrmaschine einen Tag später zurückgebe.

Morgen bringe ich das Gerät vollständig und pünktlich um 16:30 Uhr vorbei. Vielen Dank für Ihr Verständnis!

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrter Herr Braun,', 'clue'],
            ['weil ich bei der Arbeit unerwartet Überstunden machen musste.', 'answer'],
            ['Bitte entschuldigen Sie, dass ich die geliehene Bohrmaschine einen Tag später zurückgebe.', 'answer'],
            ['Morgen bringe ich das Gerät vollständig und pünktlich um 16:30 Uhr vorbei.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Spotless 20/20 (57 words): exact formal salutation, clear reason with verb-final "weil", polite apology with "dass", exact return time tomorrow (16:30), warm formal thanks, and full name.',
            ne: '५७ शब्दमा पूरा २०/२० अंक: शुद्ध औपचारिक सुरुवात, "weil" बाट ओभरटाइमको कारण, "dass" सहित शिष्ट माफी, भोलि १६:३० बजेको ठ्याक्कै समय र पूरा नामसहित अन्त्य छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Herr Braun,

ich kann die Bohrmaschine heute nicht bringen, weil ich musste lange arbeiten. Ich komme dann einfach morgen irgendwann am Nachmittag vorbei und gebe sie ab.

Liebe Grüße
Lakshmi`,
          marks: [
            ['Hallo Herr Braun,', 'trap'],
            ['weil ich musste lange arbeiten.', 'trap'],
            ['morgen irgendwann am Nachmittag', 'trap'],
            ['Liebe Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 13/20 (31 words): informal "Hallo" and "Liebe Grüße" break Sie-register (and drops surname), completely omits an apology, breaks "weil" verb-final order ("weil ich musste"), and fails to give an exact return time.',
            ne: '"Hallo" र "Liebe Grüße" औपचारिक शैलीमा मिल्दैन (थर पनि छुटेको छ), माफी मागेको छैन, "weil ich musste" मा क्रियाको क्रम गलत छ र भोलिको ठ्याक्कै समय दिइएको छैन।',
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
        promptTitle: 'Einen Kleider- und Büchertausch-Nachmittag im Wohnheim organisieren',
        directionsDe:
          'Viele Bewohnerinnen und Bewohner in Ihrem Studierenden- und Azubi-Wohnheim haben Kleidung und Bücher, die sie nicht mehr brauchen. Sie und Ihr Partner / Ihre Partnerin möchten einen gemeinsamen Kleider- und Büchertausch-Nachmittag organisieren. Planen Sie zusammen alle vier Punkte und treffen Sie klare Absprachen:',
        cards: [
          {
            head: 'Wann & wo im Wohnheim?',
            prompt: 'An welchem Tag, zu welcher Uhrzeit und in welchem Raum soll der Tausch stattfinden?',
            cue: 'Stichwort: Samstagnachmittag 14:00–17:00 Uhr · Gemeinschaftsraum im Erdgeschoss',
          },
          {
            head: 'Regeln & Aufbau?',
            prompt: 'Wie viele Sachen darf man mitbringen, und wie sortieren Sie Tische für Kleidung und Bücher?',
            cue: 'Stichwort: max. 5 saubere Teile · getrennte Tische nach Größen & Genres',
          },
          {
            head: 'Werbung & Verpflegung?',
            prompt: 'Wie erfahren alle im Wohnheim davon, und was bieten Sie zu trinken und zu essen an?',
            cue: 'Stichwort: Plakate im Flur + Wohnheim-Gruppe · Tee, Kaffee & selbstgebackener Kuchen',
          },
          {
            head: 'Übrige Sachen & Aufgaben?',
            prompt: 'Was passiert mit nicht getauschten Sachen, und wer übernimmt welche Vorbereitung?',
            cue: 'Stichwort: Spende an Sozialkaufhaus & offenen Bücherschrank · klare Aufgabenverteilung',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super, dass wir den Kleider- und Büchertausch im Wohnheim zusammen planen. Ich dachte, wir machen das einfach am Dienstagabend von zwanzig bis zweiundzwanzig Uhr oben in der kleinen Küche. Was meinst du?',
            en: 'Hi Lakshmi! Great that we’re planning the clothes and book swap in the dorm together. I thought we could just do it Tuesday evening from 8 to 10 p.m. upstairs in the small kitchen. What do you think?',
            ne: 'हाई लक्ष्मी! होस्टेलमा लुगा र किताब साटासाट कार्यक्रम सँगै योजना बनाउन पाउँदा रमाइलो लाग्यो। मङ्गलबार राति ८ देखि १० बजेसम्म माथिको सानो भान्सामा गर्ने कि? तिमी के भन्छ्यौ?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Da hast du recht, Samstagnachmittag im großen Gemeinschaftsraum passt viel besser! Aber sollen wir alle Sachen einfach auf einen großen Haufen legen, damit es wenig Arbeit macht?',
            en: 'You’re right, Saturday afternoon in the big common room works much better! Should we just put all items in one big pile so it’s less work?',
            ne: 'हो त, शनिबार दिउँसो ठूलो साझा कोठामा राख्नु धेरै राम्रो हुन्छ! अनि कम मिहिनेत लागोस् भनेर सबै सामान एउटै थुप्रोमा राख्ने हो?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Sortierte Tische sind wirklich übersichtlicher! Und wie machen wir Werbung, sorgen für Snacks und was passiert mit den Sachen, die am Ende übrig bleiben?',
            en: 'Sorted tables really are clearer! And how do we spread the word, arrange snacks, and handle whatever items are left over at the end?',
            ne: 'छुट्याएर टेबलमा राख्दा साँच्चै सजिलो हुन्छ! अनि प्रचार कसरी गर्ने, खाजाको प्रबन्ध के गर्ने र अन्त्यमा बचेका सामान के गर्ने नि?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super, dass wir den Kleider- und Büchertausch im Wohnheim zusammen planen. Ich dachte, wir machen das einfach am Dienstagabend von zwanzig bis zweiundzwanzig Uhr oben in der kleinen Küche. Was meinst du?',
            marks: [
              ['am Dienstagabend von zwanzig bis zweiundzwanzig Uhr oben in der kleinen Küche.', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Jonas! Am Dienstagabend sind viele nach der Arbeit oder der Vorlesung zu müde, und die kleine Küche wäre auch viel zu eng für alle. Wie wäre es stattdessen am kommenden Samstag von vierzehn bis siebzehn Uhr im großen Gemeinschaftsraum im Erdgeschoss? Dort haben wir genug Platz und gutes Tageslicht zum Anprobieren.',
            marks: [
              ['die kleine Küche wäre auch viel zu eng für alle.', 'clue'],
              ['Wie wäre es stattdessen am kommenden Samstag von vierzehn bis siebzehn Uhr im großen Gemeinschaftsraum im Erdgeschoss?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Stimmt, Samstag im Erdgeschoss ist viel entspannter! Sollen wir alle Kleidungsstücke und Bücher einfach auf einen großen Tisch legen, dann müssen wir kaum vorbereiten?',
            marks: [
              ['einfach auf einen großen Tisch legen', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Auf einem großen Haufen findet leider niemand etwas Passendes. Ich fände es viel besser, wenn jede Person höchstens fünf saubere, heile Teile mitbringt und wir vier getrennte Tische aufstellen: links Kleidung sortiert nach Größen, rechts Romane, Fachbücher und Sprachlernbücher. Einen großen Spiegel aus dem Flur können wir auch danebenstellen.',
            marks: [
              ['Ich fände es viel besser, wenn', 'clue'],
              ['höchstens fünf saubere, heile Teile mitbringt', 'answer'],
              ['vier getrennte Tische aufstellen: links Kleidung sortiert nach Größen, rechts Romane, Fachbücher und Sprachlernbücher.', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Super Idee, so macht das Stöbern richtig Spaß! Wie machen wir Werbung, was gibt es zu trinken, und was machen wir am Schluss mit den übrigen Sachen?',
            marks: [
              ['Werbung', 'clue'],
              ['mit den übrigen Sachen', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Für eine gemütliche Stimmung kochen wir einfach eine große Kanne Kaffee und Tee und bitten zwei Nachbarn um einen selbstgebackenen Kuchen. Alle Sachen, die um siebzehn Uhr übrig bleiben, werfen wir natürlich nicht weg: Die Kleidung bringen wir am Montag ins Sozialkaufhaus, und die Bücher kommen in den offenen Bücherschrank am Marktplatz. Ich reserviere morgen den Gemeinschaftsraum und gestalte Plakate für den Flur und unsere Wohnheim-Chatgruppe. Könntest du die Tische organisieren und dich um Kaffee, Tee und Tassen kümmern?',
            marks: [
              ['große Kanne Kaffee und Tee', 'answer'],
              ['Die Kleidung bringen wir am Montag ins Sozialkaufhaus, und die Bücher kommen in den offenen Bücherschrank am Marktplatz.', 'answer'],
              ['reserviere morgen den Gemeinschaftsraum und gestalte Plakate', 'answer'],
              ['Könntest du die Tische organisieren und dich um Kaffee, Tee und Tassen kümmern?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Great B1 planning means real negotiation: gently explain why Tuesday night in a tiny kitchen and a messy pile won’t work, propose practical alternatives, decide a sustainable fate for leftovers, and close with a clear task split.',
          ne: 'राम्रो B1 योजनामा साँच्चैको संवाद हुनुपर्छ: मङ्गलबार राति र एउटै थुप्रो किन मिल्दैन विनम्र कारण दिनुहोस्, व्यावहारिक विकल्प राख्नुहोस्, बचेको सामान दान गर्ने योजना बनाउनुहोस् र अन्त्यमा काम स्पष्ट बाँड्नुहोस्।',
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
        promptTitle: 'Reparieren und Secondhand statt neu kaufen',
        directionsDe:
          'Bereiten Sie in 15 Minuten eine kurze Präsentation (ca. 3 Minuten) zum Thema „Reparieren und Secondhand statt neu kaufen“ mithilfe der fünf Folien vor. Notieren Sie nur Stichwörter und sprechen Sie möglichst frei zu Ihrem Partner und den Prüfenden.',
        cards: [
          {
            head: 'Persönliche Erfahrung',
            prompt: 'Stellen Sie das Thema vor und erzählen Sie von Ihren eigenen Erfahrungen mit Reparieren oder Secondhand.',
            cue: 'Begrüßung · Thema · Wintermantel im Secondhand-Laden & Fahrrad im Repair-Café',
          },
          {
            head: 'Situation in Nepal',
            prompt: 'Welche Rolle spielen Reparieren und gebrauchte Sachen im Alltag in Nepal?',
            cue: 'Schneider, Schuhmacher & Handy-Werkstätten normal · neue Thrift-Läden in Kathmandu',
          },
          {
            head: 'Vor- und Nachteile (Pro & Kontra)',
            prompt: 'Welche wichtigen Vorteile und Nachteile haben Reparieren und Secondhand-Kauf?',
            cue: 'Pro: Geld sparen, weniger Müll · Kontra: mehr Zeitaufwand, fehlende Größen/Ersatzteile',
          },
          {
            head: 'Eigene Meinung',
            prompt: 'Welche Haltung vertreten Sie persönlich zu nachhaltigem Konsum?',
            cue: 'Erst prüfen, reparieren oder gebraucht suchen · Repair-Cafés & faire Ersatzteilpreise fördern',
          },
          {
            head: 'Fazit & Abschluss',
            prompt: 'Fassen Sie Ihre Hauptaussage kurz zusammen, danken Sie den Zuhörern und laden Sie zu Fragen ein.',
            cue: 'Kleine Schritte schützen Umwelt & Budget · Dank · „Haben Sie noch Fragen?“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Wir kommen nun zu Teil zwei Ihrer Prüfung. Bitte präsentieren Sie Ihr Thema mithilfe Ihrer fünf Folien. Sie haben ungefähr drei Minuten Zeit.',
            en: 'We now come to Part 2 of your exam. Please present your topic using your five slides. You have about three minutes.',
            ne: 'अब हामी परीक्षाको भाग २ मा पुग्यौँ। कृपया आफ्ना पाँच स्लाइडको मद्दतले विषय प्रस्तुत गर्नुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Blicken Sie beim Sprechen gern sowohl Ihren Partner als auch uns an. Bitte beginnen Sie, sobald Sie bereit sind.',
            en: 'Feel free to look at both your partner and us while speaking. Please begin whenever you are ready.',
            ne: 'बोल्दा आफ्नो साथी र हामी दुवैतिर हेरेर सहज रूपमा बोल्नुहोस्। तयार हुनुहुन्छ भने सुरु गर्नुहोस्।',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Ich spreche heute über das Thema „Reparieren und Secondhand statt neu kaufen“. Zuerst erzähle ich kurz von meinen persönlichen Erfahrungen, dann berichte ich über die Situation in meinem Heimatland Nepal, vergleiche Pro und Kontra und schließe mit meiner Meinung und einem Fazit ab. Ich selbst habe in Deutschland erst gemerkt, wie gut Secondhand und Repair-Cafés funktionieren: Meinen warmen Wintermantel habe ich für fünfundzwanzig Euro gebraucht gekauft, und letzte Woche habe ich im Repair-Café zum ersten Mal meine Fahrradkette selbst wieder gerichtet.',
            marks: [
              ['Ich spreche heute über das Thema „Reparieren und Secondhand statt neu kaufen“.', 'clue'],
              ['Meinen warmen Wintermantel habe ich für fünfundzwanzig Euro gebraucht gekauft', 'answer'],
              ['im Repair-Café zum ersten Mal meine Fahrradkette selbst wieder gerichtet.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Nun komme ich zur Situation in meinem Heimatland Nepal. Dort gehört das Reparieren seit Generationen ganz selbstverständlich zum Alltag. In fast jeder Straße in Kathmandu oder Patan gibt es kleine Schneider, Schuhmacher und Elektronik-Werkstätten, die kaputte Schuhe, Reißverschlüsse, Uhren oder Handys schnell und günstig wieder brauchbar machen. Gebrauchte Kleidung war früher eher innerhalb der Familie üblich, aber in den letzten Jahren eröffnen besonders in Kathmandu immer mehr moderne Secondhand-Läden, die vor allem bei Studierenden sehr beliebt sind.',
            marks: [
              ['Situation in meinem Heimatland Nepal.', 'clue'],
              ['In fast jeder Straße in Kathmandu oder Patan gibt es kleine Schneider, Schuhmacher und Elektronik-Werkstätten', 'answer'],
              ['eröffnen besonders in Kathmandu immer mehr moderne Secondhand-Läden', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'Natürlich hat dieses Thema sowohl klare Vorteile als auch einige Nachteile. Ein großer Vorteil ist, dass man viel Geld spart, wertvolle Rohstoffe schont und deutlich weniger Elektroschrott und Kleidermüll erzeugt. Außerdem lernt man beim Reparieren praktische Fähigkeiten fürs Leben. Auf der anderen Seite braucht das Suchen nach passenden Größen auf Flohmärkten oder in Secondhand-Läden oft mehr Zeit, und bei manchen modernen Elektrogeräten sind Ersatzteile leider schwer zu bekommen oder fast so teuer wie ein Neukauf.',
            marks: [
              ['Ein großer Vorteil ist,', 'clue'],
              ['viel Geld spart, wertvolle Rohstoffe schont und deutlich weniger Elektroschrott und Kleidermüll erzeugt.', 'answer'],
              ['Auf der anderen Seite braucht das Suchen nach passenden Größen', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Deshalb bin ich persönlich klar der Meinung, dass wir vor jedem Neukauf zuerst prüfen sollten, ob sich ein Gegenstand reparieren, ausleihen oder gebraucht kaufen lässt. Natürlich braucht man manchmal trotzdem etwas Neues, etwa gute Arbeitsschuhe oder wichtige Sicherheitsausrüstung. Gleichzeitig wünsche ich mir, dass Städte mehr kostenlose Repair-Cafés unterstützen und Hersteller gesetzlich verpflichtet werden, bezahlbare Ersatzteile anzubieten.',
            marks: [
              ['Deshalb bin ich persönlich klar der Meinung, dass', 'clue'],
              ['vor jedem Neukauf zuerst prüfen sollten, ob sich ein Gegenstand reparieren, ausleihen oder gebraucht kaufen lässt.', 'answer'],
              ['Städte mehr kostenlose Repair-Cafés unterstützen und Hersteller gesetzlich verpflichtet werden, bezahlbare Ersatzteile anzubieten.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Zusammenfassend lässt sich sagen: Reparieren und Secondhand sind längst kein Notbehelf mehr, sondern ein kluger, moderner Weg, um unseren Geldbeutel und unseren Planeten gleichzeitig zu schützen. Schon kleine Gewohnheiten im Alltag machen zusammen einen großen Unterschied. Damit bin ich am Ende meines Vortrags. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
            marks: [
              ['Zusammenfassend lässt sich sagen:', 'clue'],
              ['um unseren Geldbeutel und unseren Planeten gleichzeitig zu schützen.', 'answer'],
              ['Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Pace yourself to ~35 seconds per slide across all five slides. Clear transitions ("Nun komme ich zur Situation…", "Auf der anderen Seite…", "Zusammenfassend lässt sich sagen…") plus authentic Kathmandu repair examples make a B1 presentation stand out immediately.',
          ne: 'पाँचवटै स्लाइडमा करिब ३५–३५ सेकेन्डको सन्तुलन राख्नुहोस्। स्पष्ट जोड्ने वाक्यहरू र काठमाडौँका स्थानीय सिलाइ-मर्मत पसलको वास्तविक उदाहरणले B1 प्रस्तुतिलाई एकदमै प्रभावशाली बनाउँछ।',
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
        promptTitle: 'Feedback geben, nachfragen und spontan antworten',
        directionsDe:
          'Nach Ihrer Präsentation beantworten Sie spontan Rückfragen Ihres Partners und der Prüfenden. Danach geben Sie eine kurze, konkrete Rückmeldung zur Präsentation Ihres Partners (Thema: „Lohnt sich der Einkauf in Unverpackt-Läden im Alltag?“) und stellen ihm eine passende Frage.',
        cards: [
          {
            head: '1. Spontan auf Rückfragen antworten',
            prompt: 'Beantworten Sie Fragen zu Ihrem Vortrag klar, höflich und mit einem kurzen praktischen Beispiel.',
            cue: '„Vielen Dank für deine Frage! In so einem Fall finde ich …“',
          },
          {
            head: '2. Konkretes Lob & Frage zu Unverpackt-Läden',
            prompt: 'Loben Sie ein bestimmtes Detail aus Jonas’ Vortrag über Unverpackt-Läden und stellen Sie eine offene Frage.',
            cue: '„Besonders gut gefallen hat mir … Mich würde noch interessieren, …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Vielen Dank für deinen interessanten Vortrag, Lakshmi! Besonders spannend fand ich deinen Bericht über die vielen kleinen Schneider und Werkstätten in Kathmandu. Was machst du aber, wenn die Reparatur eines Elektrogeräts fast genauso teuer ist wie ein neues Modell?',
            en: 'Thanks for your interesting talk, Lakshmi! I found your report on the many small tailors and repair shops in Kathmandu really fascinating. What do you do, though, when fixing an electrical appliance costs almost as much as a new model?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद लक्ष्मी! काठमाडौँका साना सिलाइ र मर्मत पसलहरूको कुरा एकदमै रोचक लाग्यो। तर कुनै विद्युतीय सामान मर्मत गर्दा नयाँजत्तिकै महँगो पर्न आयो भने तिमी के गर्छ्यौ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha! Sollten Schulen Ihrer Meinung nach wieder praktische Kurse wie Nähen oder einfache Reparaturen anbieten, damit junge Menschen weniger wegwerfen?',
            en: 'Thank you, Ms. Shrestha! In your opinion, should schools offer practical classes like sewing or simple repairs again so young people throw less away?',
            ne: 'धन्यवाद, श्रेष्ठ जी! तपाईंको विचारमा युवाहरूले कम सामान फालून् भनेर स्कुलहरूमा सिलाइ वा सामान्य मर्मतजस्ता व्यावहारिक कक्षा फेरि राख्नुपर्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Vielen Dank für deinen interessanten Vortrag, Lakshmi! Besonders spannend fand ich deinen Bericht über die vielen kleinen Schneider und Werkstätten in Kathmandu. Was machst du aber, wenn die Reparatur eines Elektrogeräts fast genauso teuer ist wie ein neues Modell?',
            marks: [
              ['wenn die Reparatur eines Elektrogeräts fast genauso teuer ist wie ein neues Modell?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Danke für dein liebes Feedback, Jonas! Wenn eine Fachwerkstatt zu teuer wäre, gehe ich zuerst ins Repair-Café, weil man dort oft nur ein günstiges Ersatzteil zahlen muss. Und falls ein Gerät wirklich nicht mehr zu retten ist, kaufe ich lieber ein geprüftes Gebrauchtgerät mit Garantie, statt einfach das billigste Neugerät zu bestellen.',
            marks: [
              ['Danke für dein liebes Feedback, Jonas!', 'clue'],
              ['gehe ich zuerst ins Repair-Café, weil man dort oft nur ein günstiges Ersatzteil zahlen muss.', 'answer'],
              ['kaufe ich lieber ein geprüftes Gebrauchtgerät mit Garantie', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Und zu Ihrer Frage: Ja, ich halte praktische Kurse in der Schule für ausgesprochen sinnvoll! Wenn Kinder und Jugendliche schon früh lernen, wie man einen Knopf annäht, einen Fahrradreifen flickt oder ein einfaches Kabel prüft, fühlen sie sich später viel selbstständiger und werfen funktionierende Sachen nicht sofort in den Müll.',
            marks: [
              ['halte praktische Kurse in der Schule für ausgesprochen sinnvoll!', 'answer'],
              ['wie man einen Knopf annäht, einen Fahrradreifen flickt oder ein einfaches Kabel prüft', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Jonas, dein Vortrag über Unverpackt-Läden hat mir übrigens richtig gut gefallen! Besonders hilfreich fand ich deinen praktischen Tipp, für Nudeln, Nüsse und Gewürze einfach leichte Stoffbeutel statt schwerer Schraubgläser mitzunehmen, damit der Rucksack nicht so schwer wird. Mich würde noch interessieren: Glaubst du, dass ganz normale Supermärkte ebenfalls mehr unverpackte Stationen anbieten sollten, damit noch mehr Menschen plastikfrei einkaufen können?',
            marks: [
              ['Besonders hilfreich fand ich deinen praktischen Tipp, für Nudeln, Nüsse und Gewürze einfach leichte Stoffbeutel statt schwerer Schraubgläser mitzunehmen', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['dass ganz normale Supermärkte ebenfalls mehr unverpackte Stationen anbieten sollten', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Avoid empty compliments like "Dein Vortrag war gut." Name one specific detail from Jonas’s packaging-free shop talk (cloth bags vs. heavy glass jars), then ask an open question he can expand on naturally.',
          ne: '"Dein Vortrag war gut" जस्तो सामान्य तारिफ मात्र नगर्नुहोस्। योनासको बिनाप्याकिङ पसलसम्बन्धी प्रस्तुतिबाट मन परेको एउटा ठोस बुँदा औँल्याउनुहोस् र त्यसपछि खुला प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_20
