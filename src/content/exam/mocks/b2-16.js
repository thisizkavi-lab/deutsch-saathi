// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 16
// Theme: Globalisierung & Faire Lieferketten (Lieferkettengesetz, Rohstoffe für Batterien, Produktion zurück nach Europa, Fair-Trade-Siegel im Supermarkt, Einkaufs-Richtlinie)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_16 = {
  id: 'b2-16',
  level: 'b2',
  title: 'Übungssatz 16 · Globalisierung & Faire Lieferketten',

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
            prompt: 'Der Weltladen im Stadtzentrum verkauft ab nächstem Monat ausschließlich unverpackte Lebensmittel.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Woher stammen die neuen Baumwolltaschen im Sortiment des Weltladens?',
            options: [
              { key: 'a', label: 'a', text: 'Aus einer Weberei in Nordportugal.' },
              { key: 'b', label: 'b', text: 'Aus einer Frauenkooperative in Nepal.' },
              { key: 'c', label: 'c', text: 'Aus recycelten Stoffen einer Berufsschule.' },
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
                speaker: 'Timo',
                gender: 'male',
                de: 'Hast du schon die Ankündigung der Geschäftsleitung gelesen, Miriam? Ab kommendem Montag stellt unsere Betriebskantine komplett auf fair gehandelten Kaffee, Bio-Gewürze und geprüfte Zulieferer um. In meiner Abteilung fürchten viele, dass das Mittagessen dadurch bald doppelt so viel kostet.',
                marks: [
                  ['dass das Mittagessen dadurch bald doppelt so viel kostet', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Da kann ich dich beruhigen, ich war gestern bei der Infoveranstaltung des Betriebsrats. Der Arbeitgeber übernimmt den Aufpreis für die warmen Gerichte komplett, sodass jedes Tagesmenü weiterhin bei fünf Euro fünfzig bleibt. Nur bei den speziellen Limonaden im Automaten auf dem Flur steigen die Preise um zwanzig Cent.',
                marks: [
                  ['Der Arbeitgeber übernimmt den Aufpreis für die warmen Gerichte komplett, sodass jedes Tagesmenü weiterhin bei fünf Euro fünfzig bleibt', 'answer'],
                  ['Nur bei den speziellen Limonaden im Automaten auf dem Flur steigen die Preise um zwanzig Cent', 'clue'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Das ist wirklich eine gute Nachricht! Dass es mittags nur noch zwei statt vier Gerichte gibt, finde ich sogar vernünftig gegen Lebensmittelverschwendung, und zwei Minuten länger an der Kasse zu warten macht mir auch nichts aus. Mich ärgert allerdings, dass auf dem Speiseplan neuerdings gar nicht mehr steht, von welchen Höfen das Gemüse genau stammt – da steht überall nur noch pauschal das Wort regional.',
                marks: [
                  ['nur noch zwei statt vier Gerichte gibt, finde ich sogar vernünftig', 'trap'],
                  ['zwei Minuten länger an der Kasse zu warten macht mir auch nichts aus', 'trap'],
                  ['dass auf dem Speiseplan neuerdings gar nicht mehr steht, von welchen Höfen das Gemüse genau stammt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Durch den Lieferantenwechsel werden die warmen Mittagsgerichte in der Kantine deutlich teurer.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gerücht-vs.-Fakt-Falle',
                  en: 'Rumor-vs.-fact trap',
                  ne: 'हल्ला र वास्तविक तथ्यको जाल',
                },
                evidence: 'Der Arbeitgeber übernimmt den Aufpreis für die warmen Gerichte komplett, sodass jedes Tagesmenü weiterhin bei fünf Euro fünfzig bleibt.',
                explain: {
                  en: 'Timo mentions his coworkers’ fear of doubled prices, but Miriam corrects it: the employer covers the extra cost on hot meals so lunch stays at €5.50 (only vending-machine sodas rise by 20 cents).',
                  ne: 'Timo ले साथीहरूको डर सुनाउँछन्, तर Miriam ले सच्याउँछिन्: तातो खानाको थप खर्च कम्पनीले बेहोर्ने भएकाले लन्च ५.५० युरोमै रहन्छ (भेन्डिङ मेसिनको लेमोनेड मात्र २० सेन्ट बढ्छ)।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was kritisiert Timo an der neuen Kantine am stärksten?',
                options: [
                  { key: 'a', label: 'a', text: 'Die verringerte Auswahl an warmen Tagesgerichten.' },
                  { key: 'b', label: 'b', text: 'Die fehlende genaue Herkunftsangabe beim angebotenen Gemüse.' },
                  { key: 'c', label: 'c', text: 'Die etwas längeren Wartezeiten an der Kasse.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Punkte-Falle',
                  en: 'Ruled-out complaints trap',
                  ne: 'अस्वीकार गरिएका गुनासाको जाल',
                },
                evidence: 'Mich ärgert allerdings, dass auf dem Speiseplan neuerdings gar nicht mehr steht, von welchen Höfen das Gemüse genau stammt',
                explain: {
                  en: 'Timo calls the smaller menu sensible and says a two-minute wait does not bother him. His real annoyance is that the menu no longer lists which exact farms supply the vegetables.',
                  ne: 'Timo ले कम परिकार हुनुलाई ठीकै भन्छन् र २ मिनेट पर्खन पनि समस्या मान्दैनन्। उनको मुख्य गुनासो तरकारी कुन फार्मबाट आयो भन्ने स्पष्ट विवरण नलेखिएकोमा हो।',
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
                de: 'Entschuldigen Sie, auf dieser Winterjacke hängt Ihr großes grünes Blattsymbol mit der Aufschrift Grüne Linie. Bedeutet das, dass die Näherinnen in den Fabriken kontrollierte faire Löhne bekommen haben?',
                marks: [
                  ['dass die Näherinnen in den Fabriken kontrollierte faire Löhne bekommen haben', 'trap'],
                ],
              },
              {
                speaker: 'Frau Koster',
                gender: 'female',
                de: 'Gut, dass Sie genau nachfragen, denn viele Kundinnen verwechseln das tatsächlich. Unser eigenes Hausetikett bestätigt ausschließlich, dass der Oberstoff aus recyceltem Polyester besteht, überprüft aber keine Löhne oder Arbeitszeiten in der Näherei. Wenn Sie unabhängig geprüfte soziale Standards suchen, achten Sie bitte innen im Futter auf das staatliche Siegel Grüner Knopf.',
                marks: [
                  ['Unser eigenes Hausetikett bestätigt ausschließlich, dass der Oberstoff aus recyceltem Polyester besteht, überprüft aber keine Löhne oder Arbeitszeiten in der Näherei', 'answer'],
                  ['auf das staatliche Siegel Grüner Knopf', 'clue'],
                ],
              },
              {
                speaker: 'Herr Brandt',
                gender: 'male',
                de: 'Vielen Dank für die offene Antwort! Und noch eine Frage: Bei meiner alten Jacke klemmt nur der Reißverschluss. Soll ich sie lieber in Ihre Gutscheinbox hier an der Kasse legen oder draußen in den Sammelcontainer werfen?',
                marks: [
                  ['in Ihre Gutscheinbox hier an der Kasse legen', 'trap'],
                  ['draußen in den Sammelcontainer werfen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Koster',
                gender: 'female',
                de: 'Ehrlich gesagt würde ich Ihnen von beidem abraten. Aus unserer Box gehen viele getragene Stücke in die industrielle Weiterverwertung, und der Container um die Ecke ist ohnehin ständig überfüllt. Bringen Sie die Jacke lieber am Samstag ins städtische Reparaturcafé neben dem Rathaus – dort setzt man einen neuen Reißverschluss gegen reine Materialkosten ein, und sie hält noch drei weitere Winter.',
                marks: [
                  ['würde ich Ihnen von beidem abraten', 'clue'],
                  ['Bringen Sie die Jacke lieber am Samstag ins städtische Reparaturcafé neben dem Rathaus – dort setzt man einen neuen Reißverschluss gegen reine Materialkosten ein', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Das hauseigene Etikett des Bekleidungsgeschäfts garantiert geprüfte faire Löhne in der Näherei.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Öko-vs.-Sozial-Siegel-Falle',
                  en: 'Material-vs.-wages label trap',
                  ne: 'सामग्री र ज्याला छुट्याउने जाल',
                },
                evidence: 'Unser eigenes Hausetikett bestätigt ausschließlich, dass der Oberstoff aus recyceltem Polyester besteht, überprüft aber keine Löhne oder Arbeitszeiten in der Näherei.',
                explain: {
                  en: 'The store’s own green label only verifies recycled polyester fabric; it does not audit wages or working hours (for that, shoppers need the “Grüner Knopf” seal).',
                  ne: 'पसलको आफ्नै हरियो लेबलले कपडा रिसाइकल पोलिएस्टरको हो भन्ने मात्र जनाउँछ; सिलाइ कारखानाको ज्याला वा कामको समय यसले जाँच गर्दैन।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was empfiehlt die Verkäuferin Herrn Brandt für seine alte Winterjacke?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie gegen einen Rabattgutschein an der Kasse abzugeben.' },
                  { key: 'b', label: 'b', text: 'Sie in den öffentlichen Kleidercontainer um die Ecke zu bringen.' },
                  { key: 'c', label: 'c', text: 'Den kaputten Reißverschluss im örtlichen Reparaturcafé erneuern zu lassen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Vorschläge-Falle',
                  en: 'Rejected-options trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Bringen Sie die Jacke lieber am Samstag ins städtische Reparaturcafé neben dem Rathaus – dort setzt man einen neuen Reißverschluss gegen reine Materialkosten ein',
                explain: {
                  en: 'She advises against both the store voucher box and the overflowing street container, recommending a cheap zipper replacement at Saturday’s municipal repair café.',
                  ne: 'उनले पसलको बक्स र भरिएको कन्टेनर दुवै नचलाउन सल्लाह दिँदै शनिबार नगरको रिपेयर क्याफेमा चेन फेरेर फेरि लगाउन सुझाउँछिन्।',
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
                de: 'Im Hamburger Hafen sorgt eine junge Kaffeerösterei gerade für Aufsehen: Über einen Code auf jeder Packung lässt sich jede Bohne bis zur einzelnen Erntegruppe zurückverfolgen. Unser Reporter Daniel Vogt hat den Betrieb besucht.',
                marks: [
                  ['bis zur einzelnen Erntegruppe zurückverfolgen', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Als Gründerin Eva Lindner vor vier Jahren begann, bezog sie ihre Rohbohnen zunächst nur von zwei kleinen Partnerdörfern. Inzwischen arbeitet die Rösterei jedoch direkt und ganz ohne Zwischenhändler mit vierzehn eigenständigen Kooperativen in Äthiopien, Kolumbien und Nepal zusammen. Die Gastronomiebetriebe sind der Rösterei treu geblieben, und auch Privatkundinnen zahlen anstandslos zwei Euro mehr pro Packung.',
                marks: [
                  ['zunächst nur von zwei kleinen Partnerdörfern', 'trap'],
                  ['Inzwischen arbeitet die Rösterei jedoch direkt und ganz ohne Zwischenhändler mit vierzehn eigenständigen Kooperativen', 'answer'],
                  ['zahlen anstandslos zwei Euro mehr pro Packung', 'trap'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Am meisten überrascht hat die Gründerin aber ein ganz anderer Effekt der digitalen Rückverfolgbarkeit: Die Anbauerinnen vor Ort nutzen die gemeinsamen Ernte- und Röstprotokolle inzwischen aktiv selbst, um Bodenqualität und Trocknungsmethoden gezielt zu vergleichen und ihre nächste Ernte spürbar zu verbessern.',
                marks: [
                  ['Am meisten überrascht hat die Gründerin', 'clue'],
                  ['Die Anbauerinnen vor Ort nutzen die gemeinsamen Ernte- und Röstprotokolle inzwischen aktiv selbst, um Bodenqualität und Trocknungsmethoden gezielt zu vergleichen und ihre nächste Ernte spürbar zu verbessern', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Die Hamburger Rösterei bezieht ihren Kaffee inzwischen direkt von vierzehn Kooperativen ohne Zwischenhändler.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Damals-vs.-Heute-Präzision',
                  en: 'Past-vs.-now accuracy check',
                  ne: 'पहिले र अहिलेको सही विवरण जाँच',
                },
                evidence: 'Inzwischen arbeitet die Rösterei jedoch direkt und ganz ohne Zwischenhändler mit vierzehn eigenständigen Kooperativen',
                explain: {
                  en: 'Four years ago it started with two villages, and today (“inzwischen”) it works directly with fourteen cooperatives without middlemen — matching the statement.',
                  ne: 'चार वर्षअघि दुई गाउँबाट सुरु भएको भए पनि अहिले (“inzwischen”) बिचौलियाबिना सिधै १४ सहकारीसँग काम गरिरहेको छ, जुन भनाइसँग ठ्याक्कै मिल्छ।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was hat die Gründerin der Rösterei am meisten erstaunt?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Kaffeeanbauerinnen verwenden die digitalen Daten zur Verbesserung ihrer nächsten Ernte.' },
                  { key: 'b', label: 'b', text: 'Privatkundinnen weigern sich, zwei Euro mehr für fairen Kaffee zu zahlen.' },
                  { key: 'c', label: 'c', text: 'Zahlreiche Restaurants haben ihre langfristigen Bestellungen gekündigt.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-fact trap',
                  ne: 'उल्टो तथ्यको जाल',
                },
                evidence: 'Die Anbauerinnen vor Ort nutzen die gemeinsamen Ernte- und Röstprotokolle inzwischen aktiv selbst, um Bodenqualität und Trocknungsmethoden gezielt zu vergleichen und ihre nächste Ernte spürbar zu verbessern.',
                explain: {
                  en: 'Restaurants stayed loyal and shoppers gladly pay €2 more (ruling out b and c). What amazed the founder is growers using the shared batch data to improve future harvests.',
                  ne: 'रेस्टुरेन्टहरू टिकेका छन् र ग्राहकले २ युरो बढी तिरेकै छन् (b र c गलत)। किसानले नै डिजिटल डाटा प्रयोग गरेर अर्को बाली सुधार गर्नु उनको लागि सबैभन्दा अचम्मको कुरा भयो।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Sag mal, Lakshmi, benutzt du wirklich immer noch dein fünf Jahre altes modulares Handy? Ich dachte, nach deinem Berufseinstieg hättest du dir sofort das neueste Spitzenmodell gekauft.',
                marks: [
                  ['sofort das neueste Spitzenmodell gekauft', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Kurz habe ich wegen der Kamera für meine Bergtouren tatsächlich überlegt, Lukas. Aber neulich habe ich den schwachen Akku einfach mit einem kleinen Schraubenzieher in fünf Minuten selbst gewechselt. Solange das Gerät flüssig läuft, möchte ich nicht unnötig neuen Rohstoffabbau für Kobalt und Lithium ankurbeln. Übrigens – du bestellst deine Ladekabel ja gar nicht mehr auf den großen Billigportalen, oder?',
                marks: [
                  ['Kurz habe ich wegen der Kamera für meine Bergtouren tatsächlich überlegt', 'trap'],
                  ['habe ich den schwachen Akku einfach mit einem kleinen Schraubenzieher in fünf Minuten selbst gewechselt. Solange das Gerät flüssig läuft, möchte ich nicht unnötig neuen Rohstoffabbau für Kobalt und Lithium ankurbeln', 'answer'],
                ],
              },
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Nein, damit habe ich endgültig aufgehört. Die Lieferung kam zwar immer blitzschnell an, und bei der kostenlosen Rücksendung gab es auch nie Ärger. Aber nachdem mir zwei extrem billige Netzteile nach wenigen Monaten überhitzt und durchgebrannt sind, hatte ich eine ganze Schublade voller Elektroschrott und habe am Ende mehr bezahlt als für ein einziges geprüftes Qualitätskabel.',
                marks: [
                  ['Die Lieferung kam zwar immer blitzschnell an', 'trap'],
                  ['bei der kostenlosen Rücksendung gab es auch nie Ärger', 'trap'],
                  ['zwei extrem billige Netzteile nach wenigen Monaten überhitzt und durchgebrannt sind, hatte ich eine ganze Schublade voller Elektroschrott', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Lakshmi behält ihr älteres Smartphone, weil sie den Akku selbst tauschen konnte und Rohstoffe sparen will.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Kurze-Überlegung-Falle',
                  en: 'Brief-temptation trap',
                  ne: 'क्षणिक सोचमा झुक्किने जाल',
                },
                evidence: 'habe ich den schwachen Akku einfach mit einem kleinen Schraubenzieher in fünf Minuten selbst gewechselt. Solange das Gerät flüssig läuft, möchte ich nicht unnötig neuen Rohstoffabbau für Kobalt und Lithium ankurbeln.',
                explain: {
                  en: 'Although Lakshmi briefly thought about a better camera, she kept her modular phone after replacing its battery herself to avoid extra cobalt and lithium mining.',
                  ne: 'Lakshmi ले क्यामेराको लागि एकछिन नयाँ फोन सोचेकी थिइन्, तर आफैँ ब्याट्री फेरेर खनिज बचत गर्न पुरानै फोन चलाइरहेकी छन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum kauft Lukas keine extrem günstigen Ladegeräte mehr auf großen Online-Portalen?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Lieferzeiten waren für seinen Alltag viel zu lang.' },
                  { key: 'b', label: 'b', text: 'Die billigen Geräte gingen rasch kaputt und erzeugten unnötigen Elektroschrott.' },
                  { key: 'c', label: 'c', text: 'Er musste hohe Gebühren für den Rückversand defekter Kabel zahlen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Ruled-out reasons trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'nachdem mir zwei extrem billige Netzteile nach wenigen Monaten überhitzt und durchgebrannt sind, hatte ich eine ganze Schublade voller Elektroschrott',
                explain: {
                  en: 'Lukas explicitly says delivery was fast and free returns worked fine. He stopped because cheap adapters quickly overheated, burned out, and piled up as e-waste.',
                  ne: 'डेलिभरी छिटो थियो र नि:शुल्क फिर्ता पनि सजिलो थियो। सस्ता चार्जर छिटै तातेर बिग्रिने र ई-फोहोर थुप्रिने भएर उनले किन्न छाडे।',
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
                de: 'Zum Schluss ein Veranstaltungstipp fürs Wochenende: Die Initiative Fairer Handel lädt am Samstag zur offenen Stadtführung Weltreise im Einkaufswagen ein. Bildungsreferentin Katrin Seifert verrät uns, was Interessierte erwartet.',
                marks: [
                  ['Stadtführung Weltreise im Einkaufswagen', 'clue'],
                ],
              },
              {
                speaker: 'Frau Seifert',
                gender: 'female',
                de: 'Viele Bürgerinnen glauben vorab, sie müssten wirtschaftliche Vorkenntnisse haben oder ihre eigenen Kassenbons der letzten Woche mitbringen. Das ist überhaupt nicht nötig: Sämtliche Produktproben, Weltkarten und Informationsblätter stellen wir kostenlos bereit, und jede interessierte Person kann spontan vorbeikommen.',
                marks: [
                  ['ihre eigenen Kassenbons der letzten Woche mitbringen', 'trap'],
                  ['Das ist überhaupt nicht nötig: Sämtliche Produktproben, Weltkarten und Informationsblätter stellen wir kostenlos bereit', 'answer'],
                ],
              },
              {
                speaker: 'Frau Seifert',
                gender: 'female',
                de: 'Während wir uns im vergangenen Frühjahr noch ausschließlich der Kakaoernte in Westafrika gewidmet haben, besuchen wir diesmal eine Bäckerei, eine Apotheke und einen Fahrradladen. Statt mit erhobenem Zeigefinger Verzicht zu predigen, spüren wir gemeinsam den versteckten globalen Lieferketten ganz normaler Alltagsdinge wie Vanille, Fahrradreifen und Akkus nach.',
                marks: [
                  ['im vergangenen Frühjahr noch ausschließlich der Kakaoernte in Westafrika', 'trap'],
                  ['Statt mit erhobenem Zeigefinger Verzicht zu predigen', 'trap'],
                  ['spüren wir gemeinsam den versteckten globalen Lieferketten ganz normaler Alltagsdinge wie Vanille, Fahrradreifen und Akkus nach', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Für die Teilnahme an der Stadtführung müssen Besucherinnen eigene Einkaufsbelege mitbringen.',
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
                evidence: 'Das ist überhaupt nicht nötig: Sämtliche Produktproben, Weltkarten und Informationsblätter stellen wir kostenlos bereit',
                explain: {
                  en: 'Frau Seifert brings up grocery receipts only to refute the misconception (“Das ist überhaupt nicht nötig”) — all materials are supplied free.',
                  ne: 'आफ्नै किनमेलको बिल ल्याउनुपर्छ भन्ने कुरा भ्रम मात्र हो (“überhaupt nicht nötig”) — सबै नमुना र जानकारी त्यहीँ नि:शुल्क दिइन्छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Worum geht es bei der Stadtführung „Weltreise im Einkaufswagen“ am Samstag hauptsächlich?',
                options: [
                  { key: 'a', label: 'a', text: 'Ausschließlich um die Arbeitsbedingungen auf Kakaoplantagen in Westafrika.' },
                  { key: 'b', label: 'b', text: 'Um strenge Appelle zum vollständigen Verzicht auf importierte Waren.' },
                  { key: 'c', label: 'c', text: 'Um die oft übersehenen globalen Lieferwege gewöhnlicher Alltagsprodukte.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Vorjahres- & Kontrast-Falle',
                  en: 'Past-event & contrast trap',
                  ne: 'पुरानो कार्यक्रम र विपरीत शब्दको जाल',
                },
                evidence: 'spüren wir gemeinsam den versteckten globalen Lieferketten ganz normaler Alltagsdinge wie Vanille, Fahrradreifen und Akkus nach.',
                explain: {
                  en: 'West African cocoa was last spring’s topic (“im vergangenen Frühjahr”), and lecturing on austerity is rejected (“Statt …”). This Saturday traces hidden supply chains of everyday goods.',
                  ne: 'कोको खेती त पोहोर वसन्तको विषय थियो र उपदेश दिने होइन (“Statt”)। यसपालि भ्यानिला, साइकल टायर र ब्याट्रीजस्ता दैनिक वस्तुको लुकेको सप्लाइ चेन बुझ्ने कार्यक्रम हो।',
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
          'Sie hören im Radio ein Interview mit Sabine Albrecht, Einkaufsleiterin eines mittelständischen Maschinenbauunternehmens, über ihre Erfahrungen mit dem Lieferkettengesetz. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange überprüft das Unternehmen von Frau Albrecht seine direkten Zulieferer schon systematisch?',
          options: [
            { key: 'a', label: 'a', text: 'Seit sechs Monaten.' },
            { key: 'b', label: 'b', text: 'Seit drei Jahren.' },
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
                de: 'Willkommen bei Wirtschaft im Fokus. Mein Gast ist heute Sabine Albrecht, Leiterin des strategischen Einkaufs bei einem süddeutschen Werkzeughersteller mit zwölfhundert Beschäftigten. Frau Albrecht, Ihr Haus prüft seine direkten Zulieferer bereits seit genau drei Jahren systematisch. Was war damals eigentlich der entscheidende Anstoß – ein unangenehmer Skandal in den Medien?',
                marks: [
                  ['seit genau drei Jahren systematisch', 'clue'],
                  ['ein unangenehmer Skandal in den Medien', 'trap'],
                ],
              },
              {
                speaker: 'Sabine Albrecht',
                gender: 'female',
                de: 'Zum Glück nein – einen Skandal gab es bei uns nie, und auch staatliche Strafen drohten uns damals noch gar nicht, weil wir unter der alten Mitarbeiterzahl lagen. Ausgelöst haben den Schritt zwei große europäische Automobilhersteller, die unsere Spezialteile abnehmen: Sie machten dokumentierte Sozial- und Umweltprüfungen zur klaren Bedingung, um unsere langfristigen Lieferverträge zu verlängern.',
                marks: [
                  ['einen Skandal gab es bei uns nie', 'trap'],
                  ['staatliche Strafen drohten uns damals noch gar nicht', 'trap'],
                  ['Sie machten dokumentierte Sozial- und Umweltprüfungen zur klaren Bedingung, um unsere langfristigen Lieferverträge zu verlängern', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Und als Sie dann zum ersten Mal Ihre gesamte Lieferkette bis zu den Rohstoffen aufgezeichnet haben: Was hat Sie persönlich am meisten überrascht?',
                marks: [
                  ['am meisten überrascht', 'clue'],
                ],
              },
              {
                speaker: 'Sabine Albrecht',
                gender: 'female',
                de: 'Ich hatte anfangs befürchtet, dass unsere direkten Partnerfirmen jede Auskunft verweigern oder sofort die Preise verdoppeln würden. Beides trat nicht ein. Wirklich erstaunt hat mich vielmehr, wie wenig wir selbst über die hinteren Stufen wussten: Zwischen einer Metallhütte und unserer deutschen Montagehalle standen teilweise fünf verschiedene Zwischenhändler, von denen vorher niemand in unserer Einkaufsabteilung gehört hatte.',
                marks: [
                  ['dass unsere direkten Partnerfirmen jede Auskunft verweigern oder sofort die Preise verdoppeln würden. Beides trat nicht ein', 'trap'],
                  ['Zwischen einer Metallhütte und unserer deutschen Montagehalle standen teilweise fünf verschiedene Zwischenhändler, von denen vorher niemand in unserer Einkaufsabteilung gehört hatte', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'In Wirtschaftsverbänden wird das Lieferkettengesetz heftig kritisiert. Teilen Sie die Forderung, das Gesetz komplett abzuschaffen, weil die Standards zu hoch seien?',
                marks: [
                  ['das Gesetz komplett abzuschaffen, weil die Standards zu hoch seien', 'trap'],
                ],
              },
              {
                speaker: 'Sabine Albrecht',
                gender: 'female',
                de: 'Überhaupt nicht – faire Arbeitssicherheit und der Schutz vor Kinderarbeit sind doch keine überzogenen Luxuswünsche, sondern Grundregeln. Was mich im Arbeitsalltag aber enorm belastet, ist die doppelte Bürokratie: Ein kleiner Zulieferer in Indien oder Polen muss derzeit für zehn europäische Auftraggeber zehn unterschiedlich aufgebaute Fragebögen ausfüllen, obwohl am Ende genau dieselben Sicherheitsnachweise abgefragt werden.',
                marks: [
                  ['keine überzogenen Luxuswünsche, sondern Grundregeln', 'trap'],
                  ['Ein kleiner Zulieferer in Indien oder Polen muss derzeit für zehn europäische Auftraggeber zehn unterschiedlich aufgebaute Fragebögen ausfüllen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Mal ganz konkret: Was passiert, wenn eine unabhängige Prüfung bei einem Werk in Südostasien mangelhafte Schutzkleidung oder überlange Schichten aufdeckt? Kündigen Sie dem Betrieb sofort?',
                marks: [
                  ['Kündigen Sie dem Betrieb sofort', 'trap'],
                ],
              },
              {
                speaker: 'Sabine Albrecht',
                gender: 'female',
                de: 'Genau davor warne ich ausdrücklich! Wenn wir über Nacht aussteigen und die Aufträge abziehen, verlieren hunderte Beschäftigte ihren Lebensunterhalt, und in der Fabrik ändert sich kein einziger Missstand. Stattdessen vereinbaren wir einen verbindlichen zwölfmonatigen Verbesserungsplan, beteiligen uns an Schulungen für Arbeitssicherheit und lassen den Fortschritt danach erneut unabhängig prüfen.',
                marks: [
                  ['Wenn wir über Nacht aussteigen und die Aufträge abziehen, verlieren hunderte Beschäftigte ihren Lebensunterhalt', 'trap'],
                  ['Stattdessen vereinbaren wir einen verbindlichen zwölfmonatigen Verbesserungsplan, beteiligen uns an Schulungen für Arbeitssicherheit und lassen den Fortschritt danach erneut unabhängig prüfen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Hat die ganze Arbeit Ihrem Unternehmen neben dem guten Gewissen auch handfeste geschäftliche Vorteile gebracht, etwa niedrigere Frachtkosten oder steuerliche Vergünstigungen?',
                marks: [
                  ['niedrigere Frachtkosten oder steuerliche Vergünstigungen', 'trap'],
                ],
              },
              {
                speaker: 'Sabine Albrecht',
                gender: 'female',
                de: 'Steuerrabatte oder günstigere Schiffstarife gab es dafür natürlich nicht. Aber die enge Transparenz hat uns in der letzten Krisenphase buchstäblich gerettet: Weil wir unsere Vorlieferanten persönlich kannten, erfuhren wir Wochen früher von drohenden Rohstoffengpässen und konnten rechtzeitig auf Ausweichbetriebe umstellen, während bei Wettbewerbern die Bänder stillstanden.',
                marks: [
                  ['Steuerrabatte oder günstigere Schiffstarife gab es dafür natürlich nicht', 'trap'],
                  ['erfuhren wir Wochen früher von drohenden Rohstoffengpässen und konnten rechtzeitig auf Ausweichbetriebe umstellen, während bei Wettbewerbern die Bänder stillstanden', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Abschluss: Welchen Wunsch haben Sie an die Politik für die Weiterentwicklung der europäischen Regeln?',
                marks: [
                  ['Welchen Wunsch haben Sie an die Politik', 'clue'],
                ],
              },
              {
                speaker: 'Sabine Albrecht',
                gender: 'female',
                de: 'Weder eine Rücknahme des Gesetzes noch direkte Geldgeschenke an große Konzerne bringen uns weiter. Wirklich hilfreich wäre ein gemeinsames europäisches Register, in dem anerkannte Betriebsprüfungen einmal hinterlegt und von allen Einkäufern genutzt werden können – ergänzt durch lokale Beratungsstellen in den Produktionsländern, die kleinen Werkstätten bei der Umstellung helfen.',
                marks: [
                  ['Weder eine Rücknahme des Gesetzes noch direkte Geldgeschenke an große Konzerne bringen uns weiter', 'trap'],
                  ['ein gemeinsames europäisches Register, in dem anerkannte Betriebsprüfungen einmal hinterlegt und von allen Einkäufern genutzt werden können – ergänzt durch lokale Beratungsstellen in den Produktionsländern', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was war der eigentliche Auslöser dafür, dass Frau Albrechts Firma ihre Lieferketten prüfte?',
                options: [
                  { key: 'a', label: 'a', text: 'Große Kunden aus der Autoindustrie verlangten Nachweise für neue Verträge.' },
                  { key: 'b', label: 'b', text: 'Ein öffentlicher Skandal über Missstände bei einem Zulieferer.' },
                  { key: 'c', label: 'c', text: 'Die drohende Verhängung hoher staatlicher Bußgelder.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinte-Ursachen-Falle',
                  en: 'Negated-causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Sie machten dokumentierte Sozial- und Umweltprüfungen zur klaren Bedingung, um unsere langfristigen Lieferverträge zu verlängern.',
                explain: {
                  en: 'She rules out both media scandals and state fines. Two major European carmakers required social and environmental audits to renew contracts.',
                  ne: 'उनले मिडिया स्क्यान्डल र सरकारी जरिवाना दुवै नभएको स्पष्ट पारिन्। दीर्घकालीन करार नवीकरण गर्न दुई ठूला युरोपेली अटो कम्पनीले अडिट सर्त राखेका थिए।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was erstaunte Frau Albrecht bei der ersten genauen Analyse der Lieferkette am meisten?',
                options: [
                  { key: 'a', label: 'a', text: 'Direkte Geschäftspartner lehnten jede Offenlegung kategorisch ab.' },
                  { key: 'b', label: 'b', text: 'Die Einkaufspreise für Metallteile verdoppelten sich umgehend.' },
                  { key: 'c', label: 'c', text: 'Wie viele unbekannte Zwischenhändler zwischen Rohstoffquelle und Werk lagen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Befürchtung-vs.-Realität-Falle',
                  en: 'Expected-fear vs. reality trap',
                  ne: 'सुरुको डर र वास्तविक नतिजाको जाल',
                },
                evidence: 'Zwischen einer Metallhütte und unserer deutschen Montagehalle standen teilweise fünf verschiedene Zwischenhändler, von denen vorher niemand in unserer Einkaufsabteilung gehört hatte.',
                explain: {
                  en: 'Refusals and doubled prices were only her initial fears that did not happen. What truly surprised her was discovering up to five unknown middlemen between smelters and their factory.',
                  ne: 'जानकारी नदिने र भाउ दोब्बर हुने त सुरुको डर मात्र थियो जुन भएन। खास अचम्म त धातु प्रशोधन कारखाना र जर्मन असेंबली हल बीचमा पाँच जनासम्म अपरिचित बिचौलिया देख्दा लाग्यो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welchen Punkt am aktuellen Lieferkettengesetz kritisiert Frau Albrecht vor allem?',
                options: [
                  { key: 'a', label: 'a', text: 'Die gesetzlichen Anforderungen an Arbeitssicherheit seien grundsätzlich zu streng.' },
                  { key: 'b', label: 'b', text: 'Zulieferer müssen für verschiedene Abnehmer mehrfach ähnliche Fragebögen bearbeiten.' },
                  { key: 'c', label: 'c', text: 'Das Gesetz betreffe ausschließlich Unternehmen außerhalb Europas.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Grundsatz-vs.-Umsetzung-Falle',
                  en: 'Principle-vs.-paperwork trap',
                  ne: 'सिद्धान्त र कागजी झन्झट छुट्याउने जाल',
                },
                evidence: 'Ein kleiner Zulieferer in Indien oder Polen muss derzeit für zehn europäische Auftraggeber zehn unterschiedlich aufgebaute Fragebögen ausfüllen',
                explain: {
                  en: 'She defends worker safety as basic rules, not luxury demands; her frustration is duplicated bureaucracy where small suppliers fill out ten separate questionnaires for ten buyers.',
                  ne: 'उनले श्रमिक सुरक्षाको नियमलाई आधारभूत नै मान्छिन्; उनको मुख्य आलोचना एउटै आपूर्तिकर्ताले १० ग्राहकका लागि १० थरी फारम भर्नुपर्ने दोहोरो झन्झटप्रति हो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie reagiert ihr Unternehmen, wenn bei einem asiatischen Partnerbetrieb Mängel entdeckt werden?',
                options: [
                  { key: 'a', label: 'a', text: 'Es erarbeitet gemeinsam einen befristeten Verbesserungsplan mit Nachkontrolle.' },
                  { key: 'b', label: 'b', text: 'Es beendet die Geschäftsbeziehung noch am selben Tag ohne Ausnahme.' },
                  { key: 'c', label: 'c', text: 'Es überlässt die Lösung vollständig den örtlichen Behörden.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Sofort-Kündigung-Falle',
                  en: 'Immediate-exit trap',
                  ne: 'तुरुन्तै ठेक्का तोड्ने जाल',
                },
                evidence: 'Stattdessen vereinbaren wir einen verbindlichen zwölfmonatigen Verbesserungsplan, beteiligen uns an Schulungen für Arbeitssicherheit und lassen den Fortschritt danach erneut unabhängig prüfen.',
                explain: {
                  en: 'She strongly warns against walking away overnight because workers lose their livelihoods. Instead, they sign a binding 12-month improvement plan with training and re-audits.',
                  ne: 'रातारात ठेक्का तोड्दा कामदारको रोजीरोटी खोसिन्छ भनेर उनी सचेत गराउँछिन्। बरु १२ महिने सुधार योजना, तालिम र फेरि स्वतन्त्र जाँच गर्ने नीति छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welchen unerwarteten wirtschaftlichen Nutzen hatte die genauere Kenntnis der Lieferkette?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Unternehmen erhielt deutliche steuerliche Erleichterungen vom Staat.' },
                  { key: 'b', label: 'b', text: 'Die Seefrachtkosten für internationale Container sanken erheblich.' },
                  { key: 'c', label: 'c', text: 'Drohende Engpässe wurden früh erkannt und Produktionsstopps vermieden.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Vorgegebene-Köder-Falle',
                  en: 'Interviewer-bait trap',
                  ne: 'प्रस्तोताले दिएको गलत अनुमानको जाल',
                },
                evidence: 'erfuhren wir Wochen früher von drohenden Rohstoffengpässen und konnten rechtzeitig auf Ausweichbetriebe umstellen, während bei Wettbewerbern die Bänder stillstanden.',
                explain: {
                  en: 'She dismisses tax breaks and cheaper freight immediately; knowing sub-suppliers personally gave weeks of early warning during shortages so production never stalled.',
                  ne: 'कर छुट र सस्तो ढुवानी दुवै नपाएको उनले बताइन्। साँच्चैको फाइदा त कच्चा पदार्थ अभाव हप्तौँअघि थाहा पाएर समयमै वैकल्पिक व्यवस्था गर्न सक्नु भयो।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Was wünscht sich die Einkaufsleiterin für die kommenden Jahre von der Politik?',
                options: [
                  { key: 'a', label: 'a', text: 'Die rasche Abschaffung europäischer Lieferkettenregeln.' },
                  { key: 'b', label: 'b', text: 'Ein gemeinsames Prüfregister sowie Beratungsangebote in den Herkunftsländern.' },
                  { key: 'c', label: 'c', text: 'Direkte staatliche Geldzuschüsse an europäische Großkonzerne.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Weder-noch-Falle',
                  en: 'Neither-nor elimination trap',
                  ne: '“weder … noch” बाट काटिएका विकल्पको जाल',
                },
                evidence: 'ein gemeinsames europäisches Register, in dem anerkannte Betriebsprüfungen einmal hinterlegt und von allen Einkäufern genutzt werden können – ergänzt durch lokale Beratungsstellen in den Produktionsländern',
                explain: {
                  en: 'She rejects repealing the law and corporate cash handouts (“Weder … noch …”), proposing a shared European audit registry plus local advisory centers in producer countries.',
                  ne: 'उनले कानुन खारेज गर्ने र ठूला कम्पनीलाई नगद अनुदान दिने दुवै अस्वीकार गर्दै साझा युरोपेली अडिट रजिस्ट्री र उत्पादन देशमा स्थानीय परामर्श केन्द्रको माग गर्छिन्।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Produktion zurück nach Europa – Chance oder Illusion?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin (a), der Unternehmer Stefan Kowalski (b) oder die Wirtschaftsgeografin Prof. Dr. Hanna Bergmann (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Diskussionsrunde zur Rückverlagerung industrieller Fertigung nach Europa?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
            { key: 'b', label: 'b', text: 'Stefan Kowalski (Outdoor-Unternehmer)' },
            { key: 'c', label: 'c', text: 'Prof. Dr. Hanna Bergmann (Wirtschaftsgeografin)' },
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
                de: 'Guten Abend zu unserer Gesprächsrunde Weltmarkt im Wandel. Bei mir im Studio sitzen Stefan Kowalski, Geschäftsführer eines mittelständischen Herstellers von Outdoor-Bekleidung, und Professorin Hanna Bergmann, Wirtschaftsgeografin an der Universität Köln. Herr Kowalski, immer mehr Betriebe denken laut darüber nach, Fabriken aus Übersee zurückzuholen. Haben Sie diesen Schritt schon gewagt?',
                marks: [
                  ['Weltmarkt im Wandel', 'clue'],
                  ['Fabriken aus Übersee zurückzuholen', 'clue'],
                ],
              },
              {
                speaker: 'Stefan Kowalski (Outdoor-Unternehmer)',
                gender: 'male',
                de: 'Teilweise ja, und zwar aus purer Notwendigkeit. Als vor zwei Jahren unsere gesamte Winterkollektion wochenlang wegen blockierter Seewege auf einem Frachter feststeckte und erst im März eintraf, hat uns das fast ein ganzes Geschäftsjahr gekostet. Seither lassen wir rund dreißig Prozent unserer Jacken wieder in Partnerbetrieben in Polen und Portugal nähen, weil wir dort innerhalb weniger Tage nachliefern können.',
                marks: [
                  ['wegen blockierter Seewege auf einem Frachter feststeckte', 'clue'],
                  ['lassen wir rund dreißig Prozent unserer Jacken wieder in Partnerbetrieben in Polen und Portugal nähen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Hanna Bergmann',
                gender: 'female',
                de: 'Einzelne Produktlinien näher an den Absatzmarkt zu holen kann durchaus sinnvoll sein, Herr Kowalski. Ich warne jedoch vor der politischen Illusion, Europa könne schlicht alle Fabriken komplett zurückholen und sich selbst versorgen. Dafür fehlen uns erstens entscheidende Rohstoffe im Boden und zweitens schlicht Millionen von Fachkräften in der Fertigung. Klüger als Abschottung ist eine breite Verteilung der Zulieferer auf mehrere Weltregionen.',
                marks: [
                  ['Ich warne jedoch vor der politischen Illusion, Europa könne schlicht alle Fabriken komplett zurückholen und sich selbst versorgen. Dafür fehlen uns erstens entscheidende Rohstoffe im Boden und zweitens schlicht Millionen von Fachkräften', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Winter)',
                gender: 'female',
                de: 'Bei manchen lebenswichtigen Gütern spüren die Menschen die Abhängigkeit aber ganz unmittelbar. Ich habe es letzten Winter selbst in unserer Apotheke erlebt: Drei Wochen lang musste ich durch die halbe Stadt telefonieren, um einen ganz gewöhnlichen Fiebersaft für meinen kleinen Sohn aufzutreiben, weil der Wirkstoff weltweit fast nur noch in zwei Werken in Übersee hergestellt wird.',
                marks: [
                  ['Ich habe es letzten Winter selbst in unserer Apotheke erlebt', 'clue'],
                  ['Drei Wochen lang musste ich durch die halbe Stadt telefonieren, um einen ganz gewöhnlichen Fiebersaft für meinen kleinen Sohn aufzutreiben', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Hanna Bergmann',
                gender: 'female',
                de: 'Bei unverzichtbaren Arzneimitteln und medizinischem Grundbedarf stimme ich Ihnen absolut zu – dort brauchen wir europäische Sicherheitsreserven. In vielen anderen Branchen überschätzen wir aber oft die Bereitschaft des Marktes, dauerhaft deutlich höhere Preise zu akzeptieren.',
                marks: [
                  ['Bei unverzichtbaren Arzneimitteln und medizinischem Grundbedarf stimme ich Ihnen absolut zu', 'trap'],
                  ['die Bereitschaft des Marktes, dauerhaft deutlich höhere Preise zu akzeptieren', 'trap'],
                ],
              },
              {
                speaker: 'Stefan Kowalski (Outdoor-Unternehmer)',
                gender: 'male',
                de: 'Genau diese schmerzhafte Erfahrung machen wir täglich im Einzelhandel! In Umfragen schwärmen achtzig Prozent der Befragten von fairer europäischer Produktion und kurzen Wegen. Stehen dieselben Käuferinnen aber vor dem Regal und sehen, dass die in Portugal genähte Regenjacke vierzig Euro mehr kostet als das Importmodell daneben, greift die Mehrheit an der Kasse trotzdem zur günstigeren Variante.',
                marks: [
                  ['In Umfragen schwärmen achtzig Prozent der Befragten von fairer europäischer Produktion', 'clue'],
                  ['sehen, dass die in Portugal genähte Regenjacke vierzig Euro mehr kostet als das Importmodell daneben, greift die Mehrheit an der Kasse trotzdem zur günstigeren Variante', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Winter)',
                gender: 'female',
                de: 'Frau Professorin Bergmann, wenn komplette Selbstversorgung unrealistisch bleibt – wie kann die europäische Industrie ihre Rohstoff-Abhängigkeit denn trotzdem nachhaltig verringern?',
                marks: [
                  ['ihre Rohstoff-Abhängigkeit denn trotzdem nachhaltig verringern', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Hanna Bergmann',
                gender: 'female',
                de: 'Der größte ungenutzte Schatz liegt buchstäblich in unseren eigenen Kellern und Schubladen. Wenn wir die Rücknahme und das hochmoderne Recycling von alten Smartphones, Elektromotoren und Batterien in Europa gezielt ausbauen, gewinnen wir riesige Mengen Kupfer, Kobalt und seltene Metalle direkt vor Ort zurück. Eine echte Kreislaufwirtschaft macht uns widerstandsfähiger, ohne den internationalen Handel abzuschneiden.',
                marks: [
                  ['Wenn wir die Rücknahme und das hochmoderne Recycling von alten Smartphones, Elektromotoren und Batterien in Europa gezielt ausbauen, gewinnen wir riesige Mengen Kupfer, Kobalt und seltene Metalle direkt vor Ort zurück', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Winter)',
                gender: 'female',
                de: 'Einen Aspekt möchte ich zum Schluss noch einbringen, der in europäischen Debatten oft zu kurz kommt. Ich habe vor der Sendung eine aktuelle Analyse des Entwicklungsministeriums gelesen: Ziehen europäische Firmen ihre Aufträge abrupt aus Süd- und Südostasien ab, gefährdet das dort zehntausende reguläre, sozialversicherungspflichtige Arbeitsplätze, auf die ganze Familien angewiesen sind.',
                marks: [
                  ['Ziehen europäische Firmen ihre Aufträge abrupt aus Süd- und Südostasien ab, gefährdet das dort zehntausende reguläre, sozialversicherungspflichtige Arbeitsplätze', 'answer'],
                ],
              },
              {
                speaker: 'Stefan Kowalski (Outdoor-Unternehmer)',
                gender: 'male',
                de: 'Da haben Sie vollkommen recht – genau deshalb bleiben unsere langfristigen Partner in Asien fester Teil unserer Planung, nur eben besser ausbalanciert mit unseren europäischen Werkstätten.',
                marks: [
                  ['besser ausbalanciert mit unseren europäischen Werkstätten', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer verlagert nach langen Lieferverzögerungen einen Teil der Produktion zurück nach Europa?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Stefan Kowalski (Outdoor-Unternehmer)' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Hanna Bergmann (Wirtschaftsgeografin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Praxis-Bericht-Zuordnung',
                  en: 'Business-experience match',
                  ne: 'व्यवसायीको वास्तविक अनुभव चिन्ने प्रश्न',
                },
                evidence: 'Als vor zwei Jahren unsere gesamte Winterkollektion wochenlang wegen blockierter Seewege auf einem Frachter feststeckte ... lassen wir rund dreißig Prozent unserer Jacken wieder in Partnerbetrieben in Polen und Portugal nähen',
                explain: {
                  en: 'Outdoor manufacturer Stefan Kowalski describes moving 30% of jacket sewing to Poland and Portugal after a delayed cargo ship nearly ruined a financial year.',
                  ne: 'जहाज अड्किएर जाडोको कपडा ढिला पुगेपछि ३०% ज्याकेट सिलाइ पोल्यान्ड र पोर्चुगल सारेको अनुभव व्यवसायी Stefan Kowalski ले सुनाउँछन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer hält eine vollständige Rückholung aller Fabriken wegen fehlender Rohstoffe und Arbeitskräfte für unrealistisch?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Stefan Kowalski (Outdoor-Unternehmer)' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Hanna Bergmann (Wirtschaftsgeografin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Skepsis-Zuordnung',
                  en: 'Expert-skepticism attribution',
                  ne: 'विज्ञको चेतावनी चिन्ने प्रश्न',
                },
                evidence: 'Ich warne jedoch vor der politischen Illusion, Europa könne schlicht alle Fabriken komplett zurückholen und sich selbst versorgen. Dafür fehlen uns erstens entscheidende Rohstoffe im Boden und zweitens schlicht Millionen von Fachkräften',
                explain: {
                  en: 'Prof. Hanna Bergmann calls total industrial self-sufficiency a political illusion because Europe lacks both key underground minerals and millions of manufacturing workers.',
                  ne: 'युरोपमा खनिज र लाखौँ दक्ष कामदार दुवै नपुग्ने भएकाले सबै कारखाना फर्काउने कुरा भ्रम मात्र हो भनेर Prof. Bergmann ले चेतावनी दिन्छिन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer schildert persönliche Schwierigkeiten bei der Suche nach einem fehlenden Medikament?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Stefan Kowalski (Outdoor-Unternehmer)' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Hanna Bergmann (Wirtschaftsgeografin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Überraschung',
                  en: 'Unexpected-host personal story',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'Ich habe es letzten Winter selbst in unserer Apotheke erlebt: Drei Wochen lang musste ich durch die halbe Stadt telefonieren, um einen ganz gewöhnlichen Fiebersaft für meinen kleinen Sohn aufzutreiben',
                explain: {
                  en: 'Although Prof. Bergmann later agrees about essential medicines, it is the host (Frau Winter) who shares her personal three-week hunt for her son’s fever syrup.',
                  ne: 'Prof. Bergmann ले पछि औषधिबारे सहमति त जनाउँछिन्, तर छोराको ज्वरोको झोल औषधि खोज्न तीन हप्ता फोन घुमाएको आफ्नै अनुभव प्रस्तोता Frau Winter को हो।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer beobachtet einen klaren Widerspruch zwischen Kundenumfragen und dem tatsächlichen Kaufverhalten?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Stefan Kowalski (Outdoor-Unternehmer)' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Hanna Bergmann (Wirtschaftsgeografin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Preis-Stichwort-Falle (b vs. c)',
                  en: 'Shared price-topic split',
                  ne: 'मूल्यको प्रसंगमा दुई अतिथि छुट्याउने जाल',
                },
                evidence: 'In Umfragen schwärmen achtzig Prozent der Befragten von fairer europäischer Produktion ... greift die Mehrheit an der Kasse trotzdem zur günstigeren Variante.',
                explain: {
                  en: 'Prof. Bergmann mentions price limits briefly, whereas Stefan Kowalski details the gap between 80% positive survey answers and shoppers choosing the cheaper import at checkout.',
                  ne: 'Prof. Bergmann ले मूल्यको सामान्य प्रसंग मात्र निकाल्छिन्, तर सर्वेक्षणमा ८०% ले प्रशंसा गरे पनि काउन्टरमा सस्तो आयातित ज्याकेट नै छान्छन् भन्ने ठोस अनुभव Kowalski को हो।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer setzt auf verstärktes Recycling alter Elektrogeräte, um Metalle direkt in Europa zurückzugewinnen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Stefan Kowalski (Outdoor-Unternehmer)' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Hanna Bergmann (Wirtschaftsgeografin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Frage-vs.-Lösung-Falle',
                  en: 'Questioner vs. solution-giver trap',
                  ne: 'प्रश्न सोध्ने र समाधान दिने छुट्याउने जाल',
                },
                evidence: 'Wenn wir die Rücknahme und das hochmoderne Recycling von alten Smartphones, Elektromotoren und Batterien in Europa gezielt ausbauen, gewinnen wir riesige Mengen Kupfer, Kobalt und seltene Metalle direkt vor Ort zurück.',
                explain: {
                  en: 'The host asks how to cut dependence; Prof. Bergmann proposes expanding take-back and high-tech recycling of old phones, motors, and batteries inside Europe.',
                  ne: 'प्रस्तोताले उपाय सोधेपछि Prof. Bergmann ले पुराना फोन, मोटर र ब्याट्री रिसाइकल गरेर युरोपमै तामा र कोबाल्ट निकाल्ने समाधान दिन्छिन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer weist darauf hin, dass ein abrupter Rückzug europäischer Auftraggeber Arbeitsplätze in Asien bedroht?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Stefan Kowalski (Outdoor-Unternehmer)' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Hanna Bergmann (Wirtschaftsgeografin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Stimme-Falle',
                  en: 'Late-turn attribution trap',
                  ne: 'अन्तिमतिरको पालो छुटाउने जाल',
                },
                evidence: 'Ziehen europäische Firmen ihre Aufträge abrupt aus Süd- und Südostasien ab, gefährdet das dort zehntausende reguläre, sozialversicherungspflichtige Arbeitsplätze',
                explain: {
                  en: 'Near the end, the host cites a development-ministry study warning that sudden order pullouts endanger tens of thousands of formal jobs in South and Southeast Asia.',
                  ne: 'अन्त्यतिर प्रस्तोता आफैँले विकास मन्त्रालयको प्रतिवेदन उल्लेख गर्दै अचानक अर्डर फिर्ता लिँदा एसियामा दशौँ हजार नियमित रोजगारी संकटमा पर्ने बताउँछिन्।',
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
          'Sie hören einen Vortrag des Rohstoff- und Nachhaltigkeitsforschers Dr. Jonas Mehler über Batterierohstoffe, globale Verantwortung und die Energiewende. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Dr. Jonas Mehler seinen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer Aktionärsversammlung eines Autoherstellers.' },
            { key: 'b', label: 'b', text: 'Auf einer Protestkundgebung im Überseehafen.' },
            { key: 'c', label: 'c', text: 'Auf einem öffentlichen Fachsymposium zur Energiewende.' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Dr. Jonas Mehler',
                gender: 'male',
                de: 'Sehr geehrte Damen und Herren, vielen Dank für die Einladung zu diesem öffentlichen Fachsymposium zur Energiewende. Zu Beginn meines Vortrags über Batterierohstoffe möchte ich ein hartnäckiges Missverständnis ausräumen: Oft hört man, die Umstellung auf Batterien verschlinge am Ende sogar mehr endliche Rohstoffe als Erdöl und Kohle. Das greift zu kurz, denn fossile Brennstoffe werden einmal verbrannt und verschwinden unwiederbringlich in der Atmosphäre, während Metalle wie Lithium, Nickel und Kobalt in der Batterie erhalten bleiben und grundsätzlich wiedergewonnen werden können.',
                marks: [
                  ['öffentlichen Fachsymposium zur Energiewende', 'clue'],
                  ['die Umstellung auf Batterien verschlinge am Ende sogar mehr endliche Rohstoffe als Erdöl und Kohle', 'trap'],
                  ['während Metalle wie Lithium, Nickel und Kobalt in der Batterie erhalten bleiben und grundsätzlich wiedergewonnen werden können', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Jonas Mehler',
                gender: 'male',
                de: 'Trotzdem dürfen wir die ökologischen und sozialen Probleme beim heutigen Abbau keinesfalls kleinreden. Schauen wir zuerst auf die trockenen Salzseen in den Hochebenen der südamerikanischen Anden, wo ein Großteil des weltweiten Lithiums gewonnen wird. Anders als oft vermutet, ist dort nicht der Straßenlärm oder ein Mangel an Arbeitskräften das Hauptproblem, sondern der enorme Wasserverbrauch: In einer der trockensten Regionen der Erde fürchten örtliche Viehzüchter und Kleinbauern, dass der sinkende Grundwasserspiegel ihren Feldern und Tieren die Lebensgrundlage entzieht.',
                marks: [
                  ['nicht der Straßenlärm oder ein Mangel an Arbeitskräften das Hauptproblem', 'trap'],
                  ['der enorme Wasserverbrauch: In einer der trockensten Regionen der Erde fürchten örtliche Viehzüchter und Kleinbauern, dass der sinkende Grundwasserspiegel ihren Feldern und Tieren die Lebensgrundlage entzieht', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Jonas Mehler',
                gender: 'male',
                de: 'Ein zweites Brennpunktthema ist der Kobaltabbau in Zentralafrika. Während große industrielle Minen zunehmend strenge Sicherheitsauflagen einhalten, stammen noch immer rund fünfzehn bis zwanzig Prozent aus ungeschütztem Kleinstbergbau, teilweise leider auch mit Kinderarbeit. Dennoch warnen Menschenrechtsgruppen und auch unser Institut ausdrücklich vor einem pauschalen Boykott der gesamten Region: Ein abrupter Kaufstopp würde hunderttausende arme Familien über Nacht ihrer einzigen Einkommensquelle berauben. Wirksamer ist es, kleine Kooperativen zu formalisieren, Schutzkleidung zu finanzieren und Schulprogramme vor Ort abzusichern.',
                marks: [
                  ['warnen Menschenrechtsgruppen und auch unser Institut ausdrücklich vor einem pauschalen Boykott', 'clue'],
                  ['Ein abrupter Kaufstopp würde hunderttausende arme Familien über Nacht ihrer einzigen Einkommensquelle berauben', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Jonas Mehler',
                gender: 'male',
                de: 'Erfreulicherweise bewegt sich gleichzeitig auf der technischen Seite enorm viel. Viele neue Elektroautos im Massenmarkt sowie große Solarspeicher setzen inzwischen auf Lithium-Eisenphosphat-Batterien, die komplett ohne das problematische Kobalt und auch ohne Nickel auskommen. Zudem gehen erste Natrium-Ionen-Akkus auf Basis von gewöhnlichem Kochsalz in Serie – ihre Reichweite ist zwar etwas geringer als bei Spitzenmodellen, doch für kompakte Stadtfahrzeuge und Heimspeicher entspannen sie die Rohstofflage spürbar.',
                marks: [
                  ['die komplett ohne das problematische Kobalt und auch ohne Nickel auskommen', 'answer'],
                  ['ihre Reichweite ist zwar etwas geringer', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Jonas Mehler',
                gender: 'male',
                de: 'Ein weiterer Meilenstein für mehr Transparenz ist der digitale europäische Batteriepass, der ab dem Jahr zweitausendsiebenundzwanzig für alle größeren Fahrzeug- und Industriebatterien verbindlich wird. Entgegen manchen Gerüchten handelt es sich dabei weder um ein Verkaufsverbot für außereuropäische Hersteller noch um einen Ersatz für die technische Hauptuntersuchung. Vielmehr speichert der Pass fälschungssicher die Herkunft der Rohstoffe, die Klimabilanz der Herstellung sowie den aktuellen Zustand der Zellen, damit Werkstätten und Recyclingbetriebe Akkus gezielt reparieren oder sortenrein zerlegen können.',
                marks: [
                  ['weder um ein Verkaufsverbot für außereuropäische Hersteller noch um einen Ersatz für die technische Hauptuntersuchung', 'trap'],
                  ['speichert der Pass fälschungssicher die Herkunft der Rohstoffe, die Klimabilanz der Herstellung sowie den aktuellen Zustand der Zellen, damit Werkstätten und Recyclingbetriebe Akkus gezielt reparieren oder sortenrein zerlegen können', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Jonas Mehler',
                gender: 'male',
                de: 'Bevor eine Fahrzeugbatterie überhaupt im chemischen Recycling landet, lohnt sich zudem ein zweites Leben. Wenn ein Autoakku nach acht bis zehn Jahren auf achtzig Prozent seiner ursprünglichen Leistung sinkt, merken Autofahrer zwar eine kürzere Reichweite, doch als Schrott gilt der Speicher keineswegs. Zusammengeschaltet neben Windparks oder großen Solaranlagen gleichen diese gebrauchten Batterien noch einmal fast ein Jahrzehnt lang zuverlässig Schwankungen im Stromnetz aus.',
                marks: [
                  ['als Schrott gilt der Speicher keineswegs', 'trap'],
                  ['Zusammengeschaltet neben Windparks oder großen Solaranlagen gleichen diese gebrauchten Batterien noch einmal fast ein Jahrzehnt lang zuverlässig Schwankungen im Stromnetz aus', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Jonas Mehler',
                gender: 'male',
                de: 'Bei aller Begeisterung für neue Zellchemie und Recycling dürfen wir jedoch eine unbequeme Wahrheit auf unseren Straßen nicht ausblenden: Der Trend zu immer schwereren und wuchtigeren Geländewagen macht einen Großteil der technischen Fortschritte sofort wieder zunichte. Ein luxuriöses Drei-Tonnen-Fahrzeug benötigt rund dreimal so viel Batteriematerial wie ein sparsamer Kleinwagen. Wer Rohstoffe ernsthaft schonen will, kommt am entschlossenen Ausbau von Bahn, Bussen und geteilter Mobilität nicht vorbei.',
                marks: [
                  ['Der Trend zu immer schwereren und wuchtigeren Geländewagen macht einen Großteil der technischen Fortschritte sofort wieder zunichte', 'answer'],
                  ['benötigt rund dreimal so viel Batteriematerial wie ein sparsamer Kleinwagen', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Jonas Mehler',
                gender: 'male',
                de: 'Lassen Sie mich zum Schluss noch den Blick auf die globale Gerechtigkeit richten. Jahrzehntelang lief das alte Muster immer gleich ab: Länder in Afrika oder Südamerika exportierten billiges, unverarbeitetes Erz, während die lukrative Veredelung und Batteriefertigung fast ausschließlich in den Industrienationen stattfand. Ein kompletter Rohstoffabbau nur innerhalb Europas ist weder realistisch noch erstrebenswert.',
                marks: [
                  ['Ein kompletter Rohstoffabbau nur innerhalb Europas ist weder realistisch noch erstrebenswert', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Jonas Mehler',
                gender: 'male',
                de: 'Zukunftsfähig wird die Energiewende nur durch faire Rohstoffpartnerschaften auf Augenhöhe: Europäische Staaten und Unternehmen sollten gezielt in Weiterverarbeitungsanlagen, Umwelttechnik und Berufsausbildung direkt in den Rohstoffländern mitinvestieren, damit die wirtschaftliche Wertschöpfung auch den Menschen vor Ort zugutekommt. Ich danke Ihnen herzlich für Ihre Aufmerksamkeit.',
                marks: [
                  ['faire Rohstoffpartnerschaften auf Augenhöhe: Europäische Staaten und Unternehmen sollten gezielt in Weiterverarbeitungsanlagen, Umwelttechnik und Berufsausbildung direkt in den Rohstoffländern mitinvestieren', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Was stellt Dr. Mehler zu Beginn seines Vortrags über Batterierohstoffe richtig?',
                options: [
                  { key: 'a', label: 'a', text: 'Batterien verbrauchen dauerhaft mehr unwiederbringliche Ressourcen als Kohle und Öl.' },
                  { key: 'b', label: 'b', text: 'Anders als verbrannte fossile Energiequellen bleiben Batteriemetalle grundsätzlich wiedergewinnbar.' },
                  { key: 'c', label: 'c', text: 'Der weltweite Bedarf an Lithium geht seit einigen Jahren stetig zurück.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Mythos-Korrektur-Falle',
                  en: 'Debunked-comparison trap',
                  ne: 'भ्रम सच्याउने जाल',
                },
                evidence: 'fossile Brennstoffe werden einmal verbrannt und verschwinden unwiederbringlich in der Atmosphäre, während Metalle wie Lithium, Nickel und Kobalt in der Batterie erhalten bleiben und grundsätzlich wiedergewonnen werden können.',
                explain: {
                  en: 'He corrects the myth that batteries consume more irreplaceable resources than oil/coal: burned fossil fuels vanish forever, while metals stay inside batteries and can be recovered.',
                  ne: 'तेल र कोइला बलेपछि सदाका लागि सकिन्छन्, तर लिथियम, निकेल र कोबाल्ट ब्याट्रीभित्रै रहने भएकाले फेरि निकाल्न सकिन्छ भनी उनले भ्रम सच्याउँछन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Worin sieht der Referent das zentrale Problem beim Lithiumabbau in den Anden?',
                options: [
                  { key: 'a', label: 'a', text: 'Der hohe Wasserverbrauch bedroht Felder und Viehzucht der örtlichen Bevölkerung.' },
                  { key: 'b', label: 'b', text: 'Der starke Lkw-Lärm vertreibt Touristinnen aus den Nachbarstädten.' },
                  { key: 'c', label: 'c', text: 'Es finden sich in der Region nicht genügend Arbeitskräfte für die Anlagen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinte-Ursachen-Falle',
                  en: 'Negated-issues trap',
                  ne: 'नकारिएका समस्याको जाल',
                },
                evidence: 'der enorme Wasserverbrauch: In einer der trockensten Regionen der Erde fürchten örtliche Viehzüchter und Kleinbauern, dass der sinkende Grundwasserspiegel ihren Feldern und Tieren die Lebensgrundlage entzieht.',
                explain: {
                  en: 'Road noise and labor shortages are ruled out right away; the real conflict in the dry Andes is heavy water use lowering groundwater needed by local farmers and herders.',
                  ne: 'सडकको हल्ला र कामदारको कमी मुख्य समस्या होइनन्; सुख्खा एन्डिज क्षेत्रमा अत्यधिक पानी खपतले स्थानीय किसान र पशुपालकको जीवनयापन संकटमा परेको छ।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Warum lehnt Dr. Mehler einen vollständigen Boykott von Kobalt aus Zentralafrika ab?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil dort inzwischen fast alle Minen vollautomatisch arbeiten.' },
                  { key: 'b', label: 'b', text: 'Weil Kinderarbeit im Kleinstbergbau bereits vollständig abgeschafft wurde.' },
                  { key: 'c', label: 'c', text: 'Weil ein plötzlicher Kaufstopp vielen armen Familien die einzige Existenzgrundlage nehmen würde.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Reversed-fact trap',
                  ne: 'उल्टो तथ्यको जाल',
                },
                evidence: 'Ein abrupter Kaufstopp würde hunderttausende arme Familien über Nacht ihrer einzigen Einkommensquelle berauben.',
                explain: {
                  en: 'Informal digging and child labor still occur, so a and b are false. He opposes a blanket boycott because stopping purchases overnight strips hundreds of thousands of poor families of their only income.',
                  ne: 'असुरक्षित खानी र बालश्रम अझै छ (a र b गलत)। तर पूरै बहिष्कार गर्दा लाखौँ गरिब परिवारको एकमात्र आयस्रोत रातारात गुम्ने भएकाले उनी सुधार र औपचारिकीकरणको पक्षमा छन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Welchen Vorteil hebt der Forscher bei neueren Batterietypen wie Eisenphosphat- oder Natrium-Akkus hervor?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie bieten auf langen Strecken eine deutlich höhere Reichweite als bisherige Modelle.' },
                  { key: 'b', label: 'b', text: 'Sie verzichten auf besonders kritische Metalle wie Kobalt und Nickel.' },
                  { key: 'c', label: 'c', text: 'Sie müssen nach ihrem Gebrauch gar nicht mehr entsorgt werden.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Einschränkungs-Verdrehung',
                  en: 'Flipped-limitation trap',
                  ne: 'सीमालाई उल्ट्याएर बनाइएको जाल',
                },
                evidence: 'setzen inzwischen auf Lithium-Eisenphosphat-Batterien, die komplett ohne das problematische Kobalt und auch ohne Nickel auskommen.',
                explain: {
                  en: 'He actually notes sodium-ion range is slightly lower (“etwas geringer”), killing a. The big gain is eliminating critical metals like cobalt and nickel.',
                  ne: 'उनले सोडियम ब्याट्रीको रेन्ज अलि कम हुने बताएकाले a गलत छ। मुख्य फाइदा त कोबाल्ट र निकेलजस्ता संवेदनशील धातुबिनै बन्नु हो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Welche Aufgabe hat der ab 2027 vorgeschriebene digitale europäische Batteriepass?',
                options: [
                  { key: 'a', label: 'a', text: 'Er dokumentiert Herkunft, Klimabilanz und Zustand der Zellen für Reparatur und Recycling.' },
                  { key: 'b', label: 'b', text: 'Er verhindert den Verkauf von Elektrofahrzeugen außereuropäischer Firmen.' },
                  { key: 'c', label: 'c', text: 'Er ersetzt künftig die regelmäßige technische Prüfung von Autos.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Weder-noch-Falle',
                  en: 'Debunked-rumors trap',
                  ne: 'नकारिएका हल्लाको जाल',
                },
                evidence: 'speichert der Pass fälschungssicher die Herkunft der Rohstoffe, die Klimabilanz der Herstellung sowie den aktuellen Zustand der Zellen, damit Werkstätten und Recyclingbetriebe Akkus gezielt reparieren oder sortenrein zerlegen können.',
                explain: {
                  en: 'He dismisses import bans and replacing vehicle inspections (“weder … noch …”). The passport logs raw-material origin, carbon footprint, and cell health for repair and recycling.',
                  ne: 'यो न विदेशी गाडीमा प्रतिबन्ध हो न प्राविधिक जाँचको विकल्प। यसले मर्मत र रिसाइक्लिङका लागि कच्चा पदार्थको स्रोत, कार्बन हिसाब र ब्याट्रीको अवस्था सुरक्षित राख्छ।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wie werden gebrauchte Autoakkus idealerweise genutzt, bevor sie zerlegt werden?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie werden sofort eingeschmolzen, sobald ihre Leistung auf achtzig Prozent fällt.' },
                  { key: 'b', label: 'b', text: 'Sie werden als neue Hauptbatterien in schwere Fernlastwagen eingebaut.' },
                  { key: 'c', label: 'c', text: 'Sie dienen fast zehn Jahre lang als feste Stromspeicher für Wind- und Sonnenparks.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Schrott-Widerlegung-Falle',
                  en: 'Not-trash clarification trap',
                  ne: 'कबाडी होइन भन्ने स्पष्टीकरणको जाल',
                },
                evidence: 'Zusammengeschaltet neben Windparks oder großen Solaranlagen gleichen diese gebrauchten Batterien noch einmal fast ein Jahrzehnt lang zuverlässig Schwankungen im Stromnetz aus.',
                explain: {
                  en: 'At 80% capacity they are far from trash (“keineswegs”). Linked next to wind and solar farms, they stabilize power grids for almost another decade before chemical recycling.',
                  ne: '८०% क्षमतामा झरे पनि ती ब्याट्री खेर जाँदैनन्; हावा र सौर्य ऊर्जा प्लान्टसँगै करिब १० वर्षसम्म बिजुली सञ्चय गर्न काम लाग्छन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Was kritisiert Dr. Mehler an der aktuellen Entwicklung auf dem Fahrzeugmarkt?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass öffentliche Ladestationen nach wie vor viel zu teuer seien.' },
                  { key: 'b', label: 'b', text: 'Dass immer schwerere und größere Autos den Bedarf an Batterierohstoffen unnötig aufblähen.' },
                  { key: 'c', label: 'c', text: 'Dass der Bau von Zügen und Bussen mehr Metall verschlingt als private Pkw.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Kernkritik-Präzision',
                  en: 'Core-criticism precision',
                  ne: 'मुख्य आलोचना चिन्ने प्रश्न',
                },
                evidence: 'Der Trend zu immer schwereren und wuchtigeren Geländewagen macht einen Großteil der technischen Fortschritte sofort wieder zunichte. Ein luxuriöses Drei-Tonnen-Fahrzeug benötigt rund dreimal so viel Batteriematerial wie ein sparsamer Kleinwagen.',
                explain: {
                  en: 'He points out that massive 3-ton SUVs use triple the battery materials of a compact car, wiping out efficiency gains unless public transit and smaller vehicles are prioritized.',
                  ne: 'तीन टनका ठूला गाडीले सानो कारभन्दा तीन गुणा बढी ब्याट्री कच्चा पदार्थ खाने भएकाले प्रविधिको फाइदा नै गुमेको उनको आलोचना हो।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welche zentrale Schlussfolgerung zieht Dr. Mehler am Ende seines Vortrags zur globalen Rohstoffpolitik?',
                options: [
                  { key: 'a', label: 'a', text: 'Europa sollte faire Partnerschaften eingehen und Weiterverarbeitung auch in den Rohstoffländern fördern.' },
                  { key: 'b', label: 'b', text: 'Sämtliche Batterierohstoffe sollten künftig ausschließlich innerhalb Europas abgebaut werden.' },
                  { key: 'c', label: 'c', text: 'Die Umstellung auf Elektrofahrzeuge sollte um mindestens zwanzig Jahre verschoben werden.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte-Alternative-Falle',
                  en: 'Rejected-alternative trap',
                  ne: 'अस्वीकार गरिएको विकल्पको जाल',
                },
                evidence: 'faire Rohstoffpartnerschaften auf Augenhöhe: Europäische Staaten und Unternehmen sollten gezielt in Weiterverarbeitungsanlagen, Umwelttechnik und Berufsausbildung direkt in den Rohstoffländern mitinvestieren',
                explain: {
                  en: 'He rejects mining everything solely inside Europe as neither realistic nor desirable, advocating equal partnerships that invest in local refining, clean tech, and training in producer countries.',
                  ne: 'सबै खनिज युरोपमै खन्ने कुरा अव्यावहारिक भएकाले कच्चा पदार्थ निकाल्ने देशमै प्रशोधन, वातावरण प्रविधि र तालिममा समान साझेदारी लगानी गर्नुपर्ने उनको निष्कर्ष छ।',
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
          'Sie lesen in einem Verbraucher-Blog vier Beiträge zum Thema „Wie glaubwürdig sind Fair-Trade-Siegel im Supermarkt?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person hat bereits selbst nebenbei in einem Weltladen mitgearbeitet?',
          options: [
            { key: 'a', label: 'a', text: 'Nadine' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Thomas Weber' },
            { key: 'd', label: 'd', text: 'Dr. Eva Lindholm' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Fair-Trade-Siegel im Supermarkt',
            cards: [
              {
                key: 'a',
                title: 'Nadine (29, Ernährungswissenschaftlerin)',
                meta: 'Verbraucherforum · vor 4 Stunden',
                de: 'Wer heute durch einen großen Supermarkt läuft, steht vor einem verwirrenden Dschungel aus über vierzig verschiedenen Nachhaltigkeits-Logos. Besonders ärgerlich finde ich die vielen ähnlich aussehenden Eigenmarken-Stempel einzelner Konzerne, hinter denen oft nur vage Selbstverpflichtungen stecken. Dennoch verteidige ich etablierte unabhängige Siegel wie Fairtrade oder Naturland: Garantiert gezahlte Mindestpreise schützen kleine Kaffeebauern spürbar vor plötzlichen Preisstürzen auf dem Weltmarkt. Eines sollten Käuferinnen allerdings nie verwechseln: Ein faires Siegel auf einer Tafel Schokolade sagt rein gar nichts darüber aus, wie viel Zucker enthalten ist oder ob ein Produkt ernährungsphysiologisch sinnvoll ist.',
                marks: [
                  ['die vielen ähnlich aussehenden Eigenmarken-Stempel einzelner Konzerne, hinter denen oft nur vage Selbstverpflichtungen stecken', 'answer'],
                  ['Garantiert gezahlte Mindestpreise schützen kleine Kaffeebauern', 'clue'],
                  ['Ein faires Siegel auf einer Tafel Schokolade sagt rein gar nichts darüber aus, wie viel Zucker enthalten ist oder ob ein Produkt ernährungsphysiologisch sinnvoll ist', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (26, Wirtschaftsstudentin)',
                meta: 'Verbraucherforum · gestern',
                de: 'Ich bin in einer Region aufgewachsen, in der viele Familien vom Tee- und Gewürzanbau leben, und habe schon früh gesehen, wie hilflos kleine Höfe schwankenden Weltmarktpreisen ausgeliefert sind. Während meiner studentischen Mitarbeit in einem Weltladen habe ich gelernt, wie konkret Fair-Trade-Prämien vor Ort wirken: Mit diesen zusätzlichen Mitteln bauen Genossenschaften in Eigenregie neue Trinkwasserleitungen, Lagerhäuser oder feste Schuldächer. Ein ernstes Problem wird in der Werbung aber selten angesprochen: Die hohen jährlichen Gebühren für offizielle Prüfverfahren schließen ausgerechnet die kleinsten und ärmsten Familiengemeinschaften oft komplett von der Zertifizierung aus.',
                marks: [
                  ['Während meiner studentischen Mitarbeit in einem Weltladen', 'clue'],
                  ['Mit diesen zusätzlichen Mitteln bauen Genossenschaften in Eigenregie neue Trinkwasserleitungen, Lagerhäuser oder feste Schuldächer', 'answer'],
                  ['Die hohen jährlichen Gebühren für offizielle Prüfverfahren schließen ausgerechnet die kleinsten und ärmsten Familiengemeinschaften oft komplett von der Zertifizierung aus', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Thomas Weber (47, Filialleiter eines Supermarkts)',
                meta: 'Verbraucherforum · vor 2 Tagen',
                de: 'In meiner Filiale erlebe ich täglich, dass das Vorurteil, faire Produkte seien bloße Ladenhüter für eine winzige Minderheit, längst nicht mehr stimmt. Als wir im vergangenen Jahr fair gehandelte Bananen, Reis und Kaffee aus dem untersten Regalbrett genau auf Augenhöhe umgeräumt haben, stieg der Absatz ohne einen einzigen zusätzlichen Werbezettel um fast ein Drittel. Bedauerlich finde ich allerdings die Entwicklung seit der spürbaren Lebensmittelteuerung: Viele Stammkundinnen mit knappem Haushaltsbudget greifen trotz bester Absichten wieder gezwungenermaßen zu günstigen Standardmarken.',
                marks: [
                  ['Als wir im vergangenen Jahr fair gehandelte Bananen, Reis und Kaffee aus dem untersten Regalbrett genau auf Augenhöhe umgeräumt haben, stieg der Absatz ohne einen einzigen zusätzlichen Werbezettel um fast ein Drittel', 'answer'],
                  ['Viele Stammkundinnen mit knappem Haushaltsbudget greifen trotz bester Absichten wieder gezwungenermaßen zu günstigen Standardmarken', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Dr. Eva Lindholm (54, Handelsexpertin)',
                meta: 'Verbraucherforum · vor 5 Tagen',
                de: 'Bei aller Sympathie für engagierte Einkaufsinitiativen muss man nüchtern bleiben: Freiwillige Siegel im Regal machen auch nach dreißig Jahren nur einen kleinen einstelligen Prozentanteil am gesamten Welthandel aus und reichen ohne verbindliche gesetzliche Spielregeln schlicht nicht aus. Ich halte es zudem für verfehlt, die volle moralische Verantwortung allein auf einzelne Verbraucherinnen abzuwälzen, die nach Feierabend erschöpft vor dem Supermarktregal stehen. Dennoch verdient die Fair-Trade-Bewegung großen Respekt, denn sie hat über Jahrzehnte transparente Prüfmethoden und Rückverfolgbarkeit entwickelt, auf denen heutige europäische Lieferkettengesetze überhaupt erst aufbauen können.',
                marks: [
                  ['Freiwillige Siegel im Regal machen auch nach dreißig Jahren nur einen kleinen einstelligen Prozentanteil am gesamten Welthandel aus und reichen ohne verbindliche gesetzliche Spielregeln schlicht nicht aus', 'answer'],
                  ['halte es zudem für verfehlt, die volle moralische Verantwortung allein auf einzelne Verbraucherinnen abzuwälzen', 'answer'],
                  ['sie hat über Jahrzehnte transparente Prüfmethoden und Rückverfolgbarkeit entwickelt, auf denen heutige europäische Lieferkettengesetze überhaupt erst aufbauen können', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer ist überzeugt, dass freiwillige Siegel ohne verbindliche Gesetze nur einen kleinen Teil des Welthandels erreichen?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weber' },
              { key: 'd', label: 'd', text: 'Dr. Eva Lindholm' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Siegel-Kritik-Verwechslung',
              en: 'Seal-critique overlap trap',
              ne: 'सिल आलोचनामा झुक्किने जाल',
            },
            evidence: 'Freiwillige Siegel im Regal machen auch nach dreißig Jahren nur einen kleinen einstelligen Prozentanteil am gesamten Welthandel aus und reichen ohne verbindliche gesetzliche Spielregeln schlicht nicht aus.',
            explain: {
              en: 'Dr. Eva Lindholm (d) points out that voluntary labels still cover only a single-digit share of world trade and are insufficient without binding laws.',
              ne: 'स्वेच्छिक सिलहरूले विश्व व्यापारको सानो हिस्सा मात्र ओगट्ने भएकाले बाध्यकारी कानुनबिना पुग्दैन भन्ने धारणा Dr. Eva Lindholm (d) को हो।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer ärgert sich über zahlreiche ähnlich gestaltete Konzern-Logos mit schwachen Vorgaben?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weber' },
              { key: 'd', label: 'd', text: 'Dr. Eva Lindholm' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Paraphrase-Erkennung',
              en: 'Paraphrase recognition',
              ne: 'अर्थ-परिवर्तन चिन्ने प्रश्न',
            },
            evidence: 'Besonders ärgerlich finde ich die vielen ähnlich aussehenden Eigenmarken-Stempel einzelner Konzerne, hinter denen oft nur vage Selbstverpflichtungen stecken.',
            explain: {
              en: 'Nadine (a) criticizes the confusing jungle of look-alike corporate house stamps backed only by vague self-commitments.',
              ne: 'ठूला कम्पनीका उस्तै देखिने तर कमजोर मापदण्ड भएका आफ्नै लोगोप्रति Nadine (a) ले असन्तुष्टि जनाएकी छन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer hat im eigenen Berufsalltag erlebt, dass eine auffälligere Platzierung im Laden den Umsatz fairer Waren steigert?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weber' },
              { key: 'd', label: 'd', text: 'Dr. Eva Lindholm' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Regal-Stichwort-Falle (c vs. d)',
              en: 'Shelf-keyword split',
              ne: 'र्‍याक शब्दमा झुक्किने जाल',
            },
            evidence: 'Als wir im vergangenen Jahr fair gehandelte Bananen, Reis und Kaffee aus dem untersten Regalbrett genau auf Augenhöhe umgeräumt haben, stieg der Absatz ohne einen einzigen zusätzlichen Werbezettel um fast ein Drittel.',
            explain: {
              en: 'Store manager Thomas Weber (c) reports that moving fair-trade items from the bottom shelf to eye level raised sales by nearly a third.',
              ne: 'सुपरमार्केट प्रबन्धक Thomas Weber (c) ले तल्लो र्‍याकबाट आँखाको सिधा उचाइमा सार्दा बिक्री झन्डै एक तिहाइ बढेको अनुभव सुनाएका छन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer bemängelt, dass teure Zertifizierungsgebühren gerade besonders kleine Erzeugerbetriebe ausgrenzen können?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weber' },
              { key: 'd', label: 'd', text: 'Dr. Eva Lindholm' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kleinbauern-Stichwort-Falle (a vs. b)',
              en: 'Small-farmer overlap trap',
              ne: 'साना किसान शब्दमा झुक्किने जाल',
            },
            evidence: 'Die hohen jährlichen Gebühren für offizielle Prüfverfahren schließen ausgerechnet die kleinsten und ärmsten Familiengemeinschaften oft komplett von der Zertifizierung aus.',
            explain: {
              en: 'Nadine mentions small coffee farmers benefiting from minimum prices, while Lakshmi (b) points out that high annual audit fees lock out the very smallest family cooperatives.',
              ne: 'Nadine ले साना किसानलाई न्यूनतम मूल्यले बचाउने कुरा गर्छिन्, तर महँगो वार्षिक प्रमाणीकरण शुल्कले अति साना परिवार समूह नै बाहिरिन्छन् भन्ने आलोचना लक्ष्मी श्रेष्ठ (b) को हो।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer weist darauf hin, dass ein Fair-Trade-Logo nichts über den gesundheitlichen Wert eines Lebensmittels verrät?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weber' },
              { key: 'd', label: 'd', text: 'Dr. Eva Lindholm' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Fachperspektive-Zuordnung',
              en: 'Nutritionist-angle match',
              ne: 'पोषणविद्को दृष्टिकोण पहिचान',
            },
            evidence: 'Ein faires Siegel auf einer Tafel Schokolade sagt rein gar nichts darüber aus, wie viel Zucker enthalten ist oder ob ein Produkt ernährungsphysiologisch sinnvoll ist.',
            explain: {
              en: 'Nutritionist Nadine (a) reminds shoppers that a fair-trade label on chocolate says nothing about sugar content or nutritional value.',
              ne: 'चकलेटमा फेयर-ट्रेड सिल हुँदैमा चिनी कम वा स्वास्थ्यवर्द्धक हुन्छ भन्ने ग्यारेन्टी हुँदैन भनी पोषणविद् Nadine (a) ले सचेत गराएकी छन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer hebt hervor, dass heutige Gesetze auf den Prüfmethoden der Fair-Trade-Bewegung aufbauen?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weber' },
              { key: 'd', label: 'd', text: 'Dr. Eva Lindholm' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Prüfung-Stichwort-Falle (b vs. d)',
              en: 'Auditing-keyword split',
              ne: 'जाँच प्रक्रिया शब्दको जाल',
            },
            evidence: 'sie hat über Jahrzehnte transparente Prüfmethoden und Rückverfolgbarkeit entwickelt, auf denen heutige europäische Lieferkettengesetze überhaupt erst aufbauen können.',
            explain: {
              en: 'While Lakshmi criticizes certification fees, Dr. Lindholm (d) praises the Fair-Trade movement for pioneering auditing and traceability tools that European laws now build on.',
              ne: 'लक्ष्मीले शुल्कको आलोचना गर्छिन्, तर आजको युरोपेली सप्लाइ चेन कानुन फेयर-ट्रेड आन्दोलनले विकास गरेको पारदर्शी जाँच विधिमा टिकेको छ भन्ने Dr. Lindholm (d) हुन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer beobachtet, dass höhere Lebensmittelpreise preisbewusste Käuferinnen wieder zu Standardware drängen?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weber' },
              { key: 'd', label: 'd', text: 'Dr. Eva Lindholm' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Preis-Stichwort-Falle (a vs. c)',
              en: 'Price-context split',
              ne: 'मूल्यको सन्दर्भ छुट्याउने जाल',
            },
            evidence: 'Viele Stammkundinnen mit knappem Haushaltsbudget greifen trotz bester Absichten wieder gezwungenermaßen zu günstigen Standardmarken.',
            explain: {
              en: 'Nadine talks about world-market farm prices; supermarket manager Thomas Weber (c) observes budget-strapped shoppers returning to cheaper standard brands during food inflation.',
              ne: 'Nadine ले विश्व बजारको किसान मूल्यको कुरा गर्छिन्; महँगी बढेपछि सीमित बजेट भएका ग्राहक फेरि सस्तो ब्रान्डतिर फर्केको अनुभव Thomas Weber (c) को हो।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer beschreibt, wie zusätzliche Prämien aus dem fairen Handel konkrete Infrastruktur im Dorf finanzieren?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weber' },
              { key: 'd', label: 'd', text: 'Dr. Eva Lindholm' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Nutzen-Unterschied (a vs. b)',
              en: 'Minimum price vs. community premium',
              ne: 'न्यूनतम मूल्य र सामुदायिक प्रिमियम छुट्याउने',
            },
            evidence: 'Mit diesen zusätzlichen Mitteln bauen Genossenschaften in Eigenregie neue Trinkwasserleitungen, Lagerhäuser oder feste Schuldächer.',
            explain: {
              en: 'Lakshmi Shrestha (b) explains how Fair-Trade premiums let cooperatives independently build drinking-water pipes, warehouses, and sturdy school roofs.',
              ne: 'फेयर-ट्रेड प्रिमियमबाट सहकारीहरूले खानेपानी पाइप, गोदाम र बलियो स्कुलको छाना बनाउने गरेको कुरा लक्ष्मी श्रेष्ठ (b) ले बताएकी छन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer lehnt es ab, die gesamte Verantwortung für gerechten Handel allein den einzelnen Kundinnen zuzuschieben?',
            options: [
              { key: 'a', label: 'a', text: 'Nadine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weber' },
              { key: 'd', label: 'd', text: 'Dr. Eva Lindholm' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Verbraucher-Appell-Falle',
              en: 'Responsibility-shift check',
              ne: 'जिम्मेवारीको सीमा चिन्ने प्रश्न',
            },
            evidence: 'Ich halte es zudem für verfehlt, die volle moralische Verantwortung allein auf einzelne Verbraucherinnen abzuwälzen, die nach Feierabend erschöpft vor dem Supermarktregal stehen.',
            explain: {
              en: 'Dr. Eva Lindholm (d) explicitly says it is wrong to unload full moral responsibility onto tired individual shoppers standing in front of a supermarket shelf.',
              ne: 'कामबाट थाकेर सुपरमार्केट पुगेका एक्ला उपभोक्ताको काँधमा मात्र पूरै नैतिक जिम्मेवारी थोपर्नु गलत हो भन्ने Dr. Eva Lindholm (d) को मत छ।',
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
          'Sie lesen in einem Wirtschaftsmagazin einen Artikel über die Bedeutung der Containerschifffahrt für globale Lieferketten. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Bis weit ins zwanzigste Jahrhundert hinein war das Be- und Entladen eines Frachtschiffs knochenharte Handarbeit.“ → leitet den Vergleich mit dem genormten Stahlcontainer ein.',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Stahlkästen auf Weltreise: Wie der Container unseren Alltag globalisierte',
            subhead: 'Kaum eine Erfindung prägt moderne Lieferketten so stark wie der genormte Frachtcontainer – doch seine Effizienz hat auch Schattenseiten',
            paragraphs: [
              {
                de: 'Bis weit ins zwanzigste Jahrhundert hinein war das Be- und Entladen eines Frachtschiffs knochenharte Handarbeit: Tage- oder wochenlang trugen Hafenarbeiter Säcke, Fässer und Holzkisten Stück für Stück an Land. Mit der Einführung genormter Stahlcontainer im Jahr 1956 schrumpfte dieser Vorgang auf wenige Minuten, in denen riesige Kräne dreißig Tonnen direkt vom Schiff auf Bahn oder Lkw heben. [10] Erst diese drastische Verbilligung machte es wirtschaftlich attraktiv, einzelne Bauteile quer über drei Kontinente hin- und herzuschicken.',
                marks: [
                  ['dreißig Tonnen direkt vom Schiff auf Bahn oder Lkw heben', 'clue'],
                  ['Erst diese drastische Verbilligung machte es wirtschaftlich attraktiv', 'answer'],
                ],
              },
              {
                de: 'Auf dieser Grundlage stellten tausende Fabriken weltweit auf das sogenannte Just-in-time-Prinzip um. Statt große Hallen voller Ersatzteile vorzuhalten, ließen sich Konzerne exakt jene Schrauben, Chips und Stoffe auf die Stunde genau anliefern, die am selben Nachmittag verbaut wurden. [11] Doch sobald ein einziger Seekanal blockiert ist oder ein großer Überseehafen wegen eines Taifuns schließt, stehen tausende Kilometer entfernt ganze Montagelinien still.',
                marks: [
                  ['exakt jene Schrauben, Chips und Stoffe auf die Stunde genau anliefern', 'clue'],
                  ['Doch sobald ein einziger Seekanal blockiert ist', 'answer'],
                ],
              },
              {
                de: 'Während die bunten Metallboxen im Stadtbild auf Güterzügen und Autobahnen allgegenwärtig sind, bleibt der Arbeitsalltag auf den Weltmeeren für die meisten Menschen unsichtbar. Moderne Riesenfrachter transportieren heute über zwanzigtausend Container gleichzeitig, werden aber oft von kaum mehr als zwei Dutzend Besatzungsmitgliedern gesteuert. [12] Gewerkschaften fordern deshalb weltweit verbindliche Ruhezeiten und einen verlässlichen Internetzugang an Bord, damit die Beschäftigten Kontakt zu ihren Familien halten können.',
                marks: [
                  ['kaum mehr als zwei Dutzend Besatzungsmitgliedern gesteuert', 'clue'],
                  ['Gewerkschaften fordern deshalb weltweit verbindliche Ruhezeiten', 'answer'],
                ],
              },
              {
                de: 'Zugleich wächst der politische Druck, die ökologische Bilanz der globalen Seefracht grundlegend zu verbessern. Zwar stößt ein Frachtschiff pro transportierter Tonne und Kilometer deutlich weniger Kohlendioxid aus als ein Frachtflugzeug oder ein Fernlastwagen. [13] Seit Kurzem testen erste Reedereien deshalb alternative Antriebe mit grünem Methanol, elektrischen Landstromanschlüssen im Hafen und computergesteuerten Zugsegeln.',
                marks: [
                  ['Zwar stößt ein Frachtschiff pro transportierter Tonne und Kilometer deutlich weniger Kohlendioxid aus', 'clue'],
                  ['testen erste Reedereien deshalb alternative Antriebe mit grünem Methanol', 'answer'],
                ],
              },
              {
                de: 'Nach den jüngsten Lieferengpässen überdenken nun auch viele europäische Industrieunternehmen ihre extreme Abhängigkeit von einzelnen Seehäfen und entfernten Knotenpunkten. Niemand erwartet ernsthaft ein Ende des internationalen Handels, denn hochspezialisierte Technik und Rohstoffe bleiben global verflochten. [14] Diese doppelte Absicherung kostet zwar etwas mehr Geld im laufenden Betrieb, schützt aber weitaus verlässlicher vor plötzlichen Ausfällen.',
                marks: [
                  ['hochspezialisierte Technik und Rohstoffe bleiben global verflochten', 'clue'],
                  ['Diese doppelte Absicherung kostet zwar etwas mehr Geld', 'answer'],
                ],
              },
              {
                de: 'Letztlich steht der unscheinbare Stahlkasten sinnbildlich für Chancen und Risiken einer eng vernetzten Weltwirtschaft. Er verbindet Ernten, Werkstätten und Haushalte über Ozeane hinweg schneller, als es sich frühere Generationen vorstellen konnten. [15] Nur wenn soziale Standards an Bord und klimafreundliche Antriebe zur festen Regel werden, bleibt der weltweite Seehandel langfristig zukunftsfähig.',
                marks: [
                  ['verbindet Ernten, Werkstätten und Haushalte über Ozeane hinweg', 'clue'],
                  ['soziale Standards an Bord und klimafreundliche Antriebe zur festen Regel werden', 'answer'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Dennoch verbrauchen die riesigen Schiffsmotoren noch immer überwiegend billiges Schweröl, das große Mengen Schwefel und Ruß freisetzt.',
              },
              {
                key: 'b',
                de: 'Solange alle Häfen reibungslos arbeiten, spart diese straffe Taktung enorme Lagerkosten ein.',
              },
              {
                key: 'c',
                de: 'Historische Segelschiffe benötigten im achtzehnten Jahrhundert oft mehrere Monate für eine einzige Überfahrt nach Indien.',
              },
              {
                key: 'd',
                de: 'Entscheidend für die kommenden Jahrzehnte wird sein, dass Schnelligkeit nicht länger über faire Arbeitsbedingungen und saubere Meere gestellt wird.',
              },
              {
                key: 'e',
                de: 'Dadurch sanken die reinen Transportkosten für Kleidung, Elektronik und Kaffee auf einen Bruchteil früherer Beträge.',
              },
              {
                key: 'f',
                de: 'Im internationalen Flugverkehr gelten dagegen besonders strenge Gewichtsgrenzen für das Handgepäck von Privatreisenden.',
              },
              {
                key: 'g',
                de: 'Während extrem kurzer Liegezeiten im Hafen bleibt den Seeleuten daher oft kaum Gelegenheit, das Schiff überhaupt für ein paar Stunden zu verlassen.',
              },
              {
                key: 'h',
                de: 'Viele Unternehmen verteilen ihre Bestellungen jedoch inzwischen bewusst auf mehrere Regionen und bauen wieder größere Sicherheitslager auf.',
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
              de: 'Referenz-Anker („diese drastische Verbilligung“)',
              en: 'Reference-phrase lock',
              ne: 'संकेत-वाक्यांश मिलान',
            },
            evidence: 'dreißig Tonnen direkt vom Schiff auf Bahn oder Lkw heben. [10] Erst diese drastische Verbilligung machte es wirtschaftlich attraktiv',
            explain: {
              en: 'Sentence e introduces the steep drop in transport costs (“sanken die reinen Transportkosten … auf einen Bruchteil”), which directly unlocks “Erst diese drastische Verbilligung” right after [10].',
              ne: 'वाक्य e ले ढुवानी खर्च निकै घटेको बताउँछ, जुन लगत्तै आउने “Erst diese drastische Verbilligung” सँग ठ्याक्कै जोडिन्छ।',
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
              de: 'Kontrast-Brücke („Solange … Doch sobald …“)',
              en: 'Conditional-contrast bridge',
              ne: '“Solange … Doch sobald” संयोजक पुल',
            },
            evidence: 'auf die Stunde genau anliefern, die am selben Nachmittag verbaut wurden. [11] Doch sobald ein einziger Seekanal blockiert ist',
            explain: {
              en: 'Sentence b explains the upside of tight scheduling (“diese straffe Taktung spart Lagerkosten … Solange alle Häfen reibungslos arbeiten”), setting up the contrast “Doch sobald …” after [11].',
              ne: 'वाक्य b ले बन्दरगाह सहज चलेसम्म भण्डारण खर्च बच्ने फाइदा बताउँछ, जसले लगत्तै आउने “Doch sobald …” को विपरीत परिस्थिति खोल्छ।',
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
              de: 'Ursache-Folge-Kette (daher → deshalb)',
              en: 'Cause-effect link (crews & rest)',
              ne: 'कारण-परिणाम शृंखला जाँच',
            },
            evidence: 'von kaum mehr als zwei Dutzend Besatzungsmitgliedern gesteuert. [12] Gewerkschaften fordern deshalb weltweit verbindliche Ruhezeiten',
            explain: {
              en: 'Sentence g links tiny crews and ultra-short port stops to sailors barely getting shore leave, explaining why unions (“deshalb”) demand binding rest times and onboard internet.',
              ne: 'वाक्य g ले बन्दरगाहमा जहाज थोरै समय मात्र रोकिने हुँदा नाविकले बाहिर निस्कन नपाउने समस्या बताउँछ, जसको परिणामस्वरूप युनियनले विश्राम समय मागेको हो।',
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
              de: 'Zwar-Dennoch-Klammer',
              en: 'Concession-contrast pair',
              ne: '“Zwar … Dennoch” जोडी जाँच',
            },
            evidence: 'Zwar stößt ein Frachtschiff pro transportierter Tonne und Kilometer deutlich weniger Kohlendioxid aus ... [13] Seit Kurzem testen erste Reedereien deshalb alternative Antriebe',
            explain: {
              en: '“Zwar …” before [13] demands a contrasting problem; sentence a (“Dennoch … billiges Schweröl”) provides the sulfur/soot issue that motivates “deshalb alternative Antriebe” right after.',
              ne: '[13] अघिको “Zwar …” पछि विपरीत समस्या चाहिन्छ; वाक्य a को “Dennoch …” ले सस्तो भारी इन्धनको प्रदूषण बताउँदै वैकल्पिक इन्जिन परीक्षणको कारण जोड्छ।',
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
              de: 'Zwei-Maßnahmen-Anker („doppelte Absicherung“)',
              en: 'Two-part anchor (“double safeguard”)',
              ne: '“दोहोरो सुरक्षा” संकेत मिलान',
            },
            evidence: 'hochspezialisierte Technik und Rohstoffe bleiben global verflochten. [14] Diese doppelte Absicherung kostet zwar etwas mehr Geld',
            explain: {
              en: 'Sentence h names exactly TWO safeguards — spreading orders across multiple regions AND rebuilding safety warehouses — which matches “Diese doppelte Absicherung” immediately after [14].',
              ne: 'वाक्य h ले ठ्याक्कै दुई उपाय भन्छ — धेरै क्षेत्रमा अर्डर बाँड्ने र सुरक्षा गोदाम बनाउने — जुन लगत्तै आउने “Diese doppelte Absicherung” सँग मिल्छ।',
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
              ne: 'प्रसंगबाहिरका वाक्य हटाउने जाँच',
            },
            evidence: 'verbindet Ernten, Werkstätten und Haushalte über Ozeane hinweg ... [15] Nur wenn soziale Standards an Bord und klimafreundliche Antriebe zur festen Regel werden',
            explain: {
              en: 'Sentence d pairs fair working conditions and clean oceans, seamlessly preparing the final sentence on onboard social standards and green propulsion. Sentences c (18th-century sailing ships) and f (airline carry-on baggage) fit nowhere.',
              ne: 'वाक्य d ले निष्पक्ष श्रम अवस्था र सफा समुद्रको कुरा गर्छ, जसले अन्तिम वाक्यसँग पुल जोड्छ। वाक्य c र f विषयबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über einen Fahrradhersteller, der Teile seiner Produktion nach Europa zurückverlagert hat. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Zurück vor die eigene Tür? Was passiert, wenn Fabriken nach Europa heimkehren',
            subhead: 'Ein süddeutscher Fahrradproduzent verlagert einen Teil seiner Fertigung aus Asien nach Deutschland und Portugal – eine nüchterne Bilanz nach drei Jahren',
            paragraphs: [
              {
                de: 'Als der mittelständische Fahrradhersteller VeloNord vor drei Jahren ankündigte, das Schweißen seiner Aluminiumrahmen aus Fernost zurück nach Süddeutschland und Portugal zu holen, erntete die Firma zunächst skeptisches Kopfschütteln. Lange bevor neue politische Debatten über Einfuhrzölle Fahrt aufnahmen – und keineswegs, weil asiatische Partnerwerke schlechte Qualität geliefert hätten –, hatte ein handfestes Logistikdesaster den Ausschlag gegeben: Wegen monatelanger Engpässe in der Seefracht trafen dringend erwartete Rahmen erst mit acht Monaten Verspätung ein, sodass tausende vorbestellte Räder in der wichtigsten Frühjahrssaison unausgeliefert blieben.',
                marks: [
                  ['Lange bevor neue politische Debatten über Einfuhrzölle Fahrt aufnahmen – und keineswegs, weil asiatische Partnerwerke schlechte Qualität geliefert hätten', 'trap'],
                  ['trafen dringend erwartete Rahmen erst mit acht Monaten Verspätung ein, sodass tausende vorbestellte Räder in der wichtigsten Frühjahrssaison unausgeliefert blieben', 'answer'],
                ],
              },
              {
                de: 'Die größte wirtschaftliche Hürde lag auf der Hand: Die Stundenlöhne in deutschen und portugiesischen Werkhallen liegen um ein Vielfaches höher als in südostasiatischen Industriegebieten. Produktionsleiterin Katja Brenner verzichtete jedoch ausdrücklich darauf, auf staatliche Dauersubventionen zu hoffen oder bei der Bezahlung der Fachkräfte zu sparen. Durch moderne Schweißroboter, deutlich kürzere Transportwege und den Wegfall ganzer feuchtigkeitsgeschädigter Schiffsladungen schmolz der Preisunterschied pro Rahmen letztlich auf kalkulierbare zwölf Prozent zusammen.',
                marks: [
                  ['verzichtete jedoch ausdrücklich darauf, auf staatliche Dauersubventionen zu hoffen oder bei der Bezahlung der Fachkräfte zu sparen', 'trap'],
                  ['Durch moderne Schweißroboter, deutlich kürzere Transportwege und den Wegfall ganzer feuchtigkeitsgeschädigter Schiffsladungen schmolz der Preisunterschied pro Rahmen letztlich auf kalkulierbare zwölf Prozent zusammen', 'answer'],
                ],
              },
              {
                de: 'Mit einer ganz anderen Schwierigkeit hatte im Unternehmen allerdings niemand gerechnet, als die neuen Fertigungslinien anliefen. Stromkosten ließen sich durch eine eigene Solaranlage auf dem Hallendach gut abfedern, und die Nachfrage der Kundschaft blieb hoch. Doch bei unscheinbaren Kleinteilen wie Präzisionsfedern für Gangschaltungen, speziellen Bremsventilen und Schrauben fehlten plötzlich regionale Vorlieferanten – ganze Zulieferer-Netzwerke waren nämlich in den vergangenen dreißig Jahren vollständig aus Europa abgewandert.',
                marks: [
                  ['Stromkosten ließen sich durch eine eigene Solaranlage auf dem Hallendach gut abfedern, und die Nachfrage der Kundschaft blieb hoch', 'trap'],
                  ['bei unscheinbaren Kleinteilen wie Präzisionsfedern für Gangschaltungen, speziellen Bremsventilen und Schrauben fehlten plötzlich regionale Vorlieferanten', 'answer'],
                ],
              },
              {
                de: 'Im unabhängigen Fachhandel stößt die europäische Linie inzwischen auf deutlich mehr Zuspruch als ursprünglich erhofft. Zwar müssen die Kundinnen im Laden rund siebzig Euro mehr für ein vergleichbares Tourenrad bezahlen, doch besonders die Fahrradwerkstätten schätzen einen praktischen Vorteil im Alltag: Benötigt ein Händler einen Ersatzrahmen nach einem Unfall oder Garantiefall, liegt das Bauteil innerhalb von fünf Arbeitstagen auf dem Werkstatttisch statt erst nach vier Monaten Seereise.',
                marks: [
                  ['rund siebzig Euro mehr für ein vergleichbares Tourenrad bezahlen', 'clue'],
                  ['liegt das Bauteil innerhalb von fünf Arbeitstagen auf dem Werkstatttisch statt erst nach vier Monaten Seereise', 'answer'],
                ],
              },
              {
                de: 'Bemerkenswert ist zudem, wie VeloNord mit seinem langjährigen Partnerwerk in Taiwan umging. Statt die Zusammenarbeit nach zwanzig Jahren abrupt abzubrechen und dort Arbeitsplätze zu vernichten, wurde die Aufgabenverteilung gemeinsam neu geordnet: Schwere, sperrige Standardrahmen entstehen heute nah am europäischen Markt, während der hochspezialisierte Partner in Taiwan weiterhin anspruchsvolle Carbongabeln und Steuerelektronik für E-Bikes entwickelt und liefert.',
                marks: [
                  ['Statt die Zusammenarbeit nach zwanzig Jahren abrupt abzubrechen', 'trap'],
                  ['Schwere, sperrige Standardrahmen entstehen heute nah am europäischen Markt, während der hochspezialisierte Partner in Taiwan weiterhin anspruchsvolle Carbongabeln und Steuerelektronik für E-Bikes entwickelt und liefert', 'answer'],
                ],
              },
              {
                de: 'Nach drei Jahren fällt das Fazit deshalb nüchtern, aber ermutigend aus. Eine völlige Abkehr vom Welthandel ist ebenso wenig realistisch wie die frühere blinde Jagd nach dem weltweit niedrigsten Stücklohn. Erfolgreich arbeiten künftig jene Betriebe, die regionale Kernfertigung klug mit verlässlichen internationalen Partnerschaften dort verbinden, wo echtes Spezialwissen gewachsen ist.',
                marks: [
                  ['Eine völlige Abkehr vom Welthandel ist ebenso wenig realistisch wie die frühere blinde Jagd nach dem weltweit niedrigsten Stücklohn', 'clue'],
                  ['die regionale Kernfertigung klug mit verlässlichen internationalen Partnerschaften dort verbinden, wo echtes Spezialwissen gewachsen ist', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Was veranlasste VeloNord vor drei Jahren dazu, die Rahmenfertigung teilweise nach Europa zurückzuholen?',
            options: [
              { key: 'a', label: 'a', text: 'Wiederholte schwere Qualitätsmängel in asiatischen Partnerfabriken.' },
              { key: 'b', label: 'b', text: 'Neu beschlossene europäische Strafzölle auf Fahrradimporte.' },
              { key: 'c', label: 'c', text: 'Eine achtmonatige Lieferverzögerung, durch die das Frühjahrsgeschäft platzte.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zeitvorgriff- & Verneinungs-Falle',
              en: 'Timeline & negation trap',
              ne: 'समय र नकारिएको कारणको जाल',
            },
            evidence: 'trafen dringend erwartete Rahmen erst mit acht Monaten Verspätung ein, sodass tausende vorbestellte Räder in der wichtigsten Frühjahrssaison unausgeliefert blieben.',
            explain: {
              en: 'Tariff debates came later (“Lange bevor”) and Asian quality was not the issue (“keineswegs”). An 8-month sea-freight delay left thousands of pre-ordered bikes undelivered during peak spring.',
              ne: 'भन्सार बहस पछि आएको हो र एसियाली गुणस्तर पनि नराम्रो थिएन। मुख्य कारण ८ महिना जहाज ढिला हुँदा वसन्त सिजनको बिक्री नै चौपट हुनु थियो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Wie gelang es Produktionsleiterin Katja Brenner, die höheren europäischen Lohnkosten weitgehend auszugleichen?',
            options: [
              { key: 'a', label: 'a', text: 'Durch Robotertechnik, kürzere Transportwege und weniger beschädigte Lieferungen.' },
              { key: 'b', label: 'b', text: 'Durch langfristige staatliche Zuschüsse für jeden geschweißten Rahmen.' },
              { key: 'c', label: 'c', text: 'Durch deutliche Lohnkürzungen bei den Fachkräften in Süddeutschland.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Verzichts-Falle („verzichtete darauf …“)',
              en: 'Explicitly-avoided-methods trap',
              ne: 'नअपनाइएका उपायको जाल',
            },
            evidence: 'Durch moderne Schweißroboter, deutlich kürzere Transportwege und den Wegfall ganzer feuchtigkeitsgeschädigter Schiffsladungen schmolz der Preisunterschied pro Rahmen letztlich auf kalkulierbare zwölf Prozent zusammen.',
            explain: {
              en: 'Brenner avoided permanent state subsidies and wage cuts; welding robots, short transport routes, and zero moisture-damaged shipments narrowed the cost gap to 12%.',
              ne: 'उनले सरकारी अनुदान वा तलब कटौती गरिनन्; वेल्डिङ रोबोट, छोटो ढुवानी र समुद्री ओसले नबिग्रिने सामानले लागत अन्तर १२% मा झार्‍यो।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welches unerwartete Hindernis tauchte beim Start der neuen europäischen Fertigung auf?',
            options: [
              { key: 'a', label: 'a', text: 'Die Strompreise ließen sich wegen fehlender Dachflächen nicht senken.' },
              { key: 'b', label: 'b', text: 'In Europa fehlten spezialisierte Zulieferer für kleine Präzisionsbauteile.' },
              { key: 'c', label: 'c', text: 'Die Nachfrage nach Tourenrädern brach unmittelbar nach dem Umbau ein.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ausgeschlossene-Probleme-Falle',
              en: 'Ruled-out-problems trap',
              ne: 'नकारिएका बाधाको जाल',
            },
            evidence: 'bei unscheinbaren Kleinteilen wie Präzisionsfedern für Gangschaltungen, speziellen Bremsventilen und Schrauben fehlten plötzlich regionale Vorlieferanten – ganze Zulieferer-Netzwerke waren nämlich in den vergangenen dreißig Jahren vollständig aus Europa abgewandert.',
            explain: {
              en: 'Rooftop solar eased power costs and demand stayed strong. The surprise bottleneck was missing regional suppliers for tiny precision springs, brake valves, and screws.',
              ne: 'छानाको सोलारले बिजुली खर्च सम्हाल्यो र माग पनि बलियो रह्यो। खास अड्को चाहिँ स-साना गियर स्प्रिङ र ब्रेक भल्भ बनाउने युरोपेली सप्लायर नै नपाइनु भयो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Welchen Vorteil schätzen Fahrradwerkstätten besonders an den in Europa gefertigten Rahmen?',
            options: [
              { key: 'a', label: 'a', text: 'Die Räder können im Laden siebzig Euro günstiger verkauft werden.' },
              { key: 'b', label: 'b', text: 'Die Rahmen müssen nach Unfällen überhaupt nicht mehr ausgetauscht werden.' },
              { key: 'c', label: 'c', text: 'Ersatzrahmen werden innerhalb weniger Tage statt erst nach Monaten geliefert.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Preisrichtung-Verdrehung',
              en: 'Price-direction flip trap',
              ne: 'मूल्यको दिशा उल्ट्याउने जाल',
            },
            evidence: 'Benötigt ein Händler einen Ersatzrahmen nach einem Unfall oder Garantiefall, liegt das Bauteil innerhalb von fünf Arbeitstagen auf dem Werkstatttisch statt erst nach vier Monaten Seereise.',
            explain: {
              en: 'The bikes cost €70 MORE (not less, killing a). Workshops love getting warranty or crash replacement frames in five working days instead of waiting four months by ship.',
              ne: 'साइकल ७० युरो सस्तो होइन महँगो पर्छ (a गलत)। तर दुर्घटना वा वारेन्टीमा नयाँ फ्रेम ४ महिनाको सट्टा ५ दिनमै आइपुग्नु पसलहरूको ठूलो फाइदा हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Wie entwickelte sich die Beziehung zum bisherigen Partnerbetrieb in Taiwan?',
            options: [
              { key: 'a', label: 'a', text: 'Beide Seiten teilten die Produktion nach Stärken neu auf und arbeiten weiter zusammen.' },
              { key: 'b', label: 'b', text: 'VeloNord kündigte dem Werk fristlos und beendete alle Bestellungen.' },
              { key: 'c', label: 'c', text: 'Das taiwanische Werk übernahm die gesamte Fertigung der schweren Aluminiumrahmen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Rollen-Vertauschung-Falle',
              en: 'Role-swap trap',
              ne: 'जिम्मेवारी साटासाट गर्ने जाल',
            },
            evidence: 'Schwere, sperrige Standardrahmen entstehen heute nah am europäischen Markt, während der hochspezialisierte Partner in Taiwan weiterhin anspruchsvolle Carbongabeln und Steuerelektronik für E-Bikes entwickelt und liefert.',
            explain: {
              en: 'Rather than breaking off ties, VeloNord moved bulky aluminum frames to Europe while keeping its Taiwanese partner for high-tech carbon forks and e-bike control electronics.',
              ne: 'सम्बन्ध तोड्नुको सट्टा गह्रौँ आल्मुनियम फ्रेम युरोप सार्दै ताइवानको पार्टनरबाट कार्बन फोर्क र ई-बाइक इलेक्ट्रोनिक्स निरन्तर मगाउने गरी काम बाँडियो।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welche Schlussfolgerung zieht der Artikel nach drei Jahren über die Rückverlagerung von Fabriken?',
            options: [
              { key: 'a', label: 'a', text: 'Europäische Firmen sollten sich rasch vollständig vom Welthandel abkoppeln.' },
              { key: 'b', label: 'b', text: 'Am aussichtsreichsten ist eine kluge Mischung aus regionaler Fertigung und internationalen Partnern.' },
              { key: 'c', label: 'c', text: 'Unternehmen sollten weiterhin ausschließlich dort produzieren, wo die Löhne am niedrigsten sind.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Extrem-Position-Falle',
              en: 'Rejected-extremes trap',
              ne: 'अस्वीकार गरिएका चरम धारणाको जाल',
            },
            evidence: 'Erfolgreich arbeiten künftig jene Betriebe, die regionale Kernfertigung klug mit verlässlichen internationalen Partnerschaften dort verbinden, wo echtes Spezialwissen gewachsen ist.',
            explain: {
              en: 'The author calls both full deglobalization and chasing the lowest wage unrealistic, favoring a balanced blend of regional core production and trusted specialized partners abroad.',
              ne: 'विश्व व्यापार पूरै छाड्नु र सस्तो ज्याला मात्र खोज्नु दुवै अव्यावहारिक भएकाले क्षेत्रीय उत्पादन र अन्तर्राष्ट्रिय विशेषज्ञ साझेदारीको सन्तुलित मिश्रण नै उत्तम हुने निष्कर्ष छ।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollten Supermärkte und Onlineshops verpflichtet werden, Herkunft und Arbeitsbedingungen jedes Produkts per Fairness-Ampel anzuzeigen?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag c).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand bezweifelt, dass eine einfache dreifarbige Ampel komplexe internationale Lieferketten wirklich abbilden kann.',
          options: [],
          answer: 'c (Volker, 58)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Herkunfts- und Fairness-Ampel im Handel',
            cards: [
              {
                key: 'a',
                title: 'Miriam (24)',
                meta: 'Kommentar a',
                de: 'Ich wäre sofort für so eine klare Farbkarte am Regal. Wenn ich nach einer langen Schicht schnell noch einkaufe, habe ich schlicht keine Zeit, QR-Codes einzuscannen oder zwanzigseitige Nachhaltigkeitsberichte auf dem Handy zu studieren. Eine schlichte Ampel in Rot, Gelb oder Grün würde es mir erlauben, zwei Paar Jeans oder zwei Kaffeepackungen innerhalb von fünf Sekunden fair miteinander zu vergleichen.',
                marks: [
                  ['habe ich schlicht keine Zeit, QR-Codes einzuscannen oder zwanzigseitige Nachhaltigkeitsberichte auf dem Handy zu studieren', 'clue'],
                  ['Eine schlichte Ampel in Rot, Gelb oder Grün würde es mir erlauben, zwei Paar Jeans oder zwei Kaffeepackungen innerhalb von fünf Sekunden fair miteinander zu vergleichen', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Jörg (49)',
                meta: 'Kommentar b',
                de: 'Als Mitinhaber eines kleinen Gewürz- und Backwarenhandels sehe ich eine sofortige Pflicht für jedes einzelne Produkt sehr skeptisch. Mittelständische Importeure drohen im Papierkram zu ersticken, wenn sie jede kleinste Zutat bis zum letzten Feld dokumentieren müssen. Mein pragmatischer Vorschlag: Man sollte die Ampel zunächst nur für wenige besonders risikoreiche Warengruppen wie Bekleidung, Kakao und Elektronik einführen.',
                marks: [
                  ['Mittelständische Importeure drohen im Papierkram zu ersticken', 'clue'],
                  ['Man sollte die Ampel zunächst nur für wenige besonders risikoreiche Warengruppen wie Bekleidung, Kakao und Elektronik einführen', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Volker (58)',
                meta: 'Kommentar c · Beispiel (0)',
                de: 'Ein einziges Smartphone enthält Bauteile aus über dreißig Ländern und hunderten Vorstufen. Ich bezweifle stark, dass eine simple dreifarbige Ampel solch verschachtelte globale Lieferketten ehrlich abbilden kann, ohne falsche Sicherheit vorzutäuschen.',
                marks: [
                  ['dass eine simple dreifarbige Ampel solch verschachtelte globale Lieferketten ehrlich abbilden kann', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Samira (33)',
                meta: 'Kommentar d',
                de: 'Beim wöchentlichen Einkauf achte ich persönlich vor allem darauf, möglichst wenig Plastikmüll mit nach Hause zu schleppen. Deshalb nehme ich auf den Wochenmarkt meine eigenen Schraubgläser und Stoffbeutel mit – seitdem ist unser gelber Abfallsack in der Küche nur noch halb so voll wie früher.',
                marks: [
                  ['möglichst wenig Plastikmüll mit nach Hause zu schleppen', 'trap'],
                  ['meine eigenen Schraubgläser und Stoffbeutel', 'trap'],
                ],
              },
              {
                key: 'e',
                title: 'Florian (21)',
                meta: 'Kommentar e',
                de: 'Transparenz ist gut, löst aber allein das Preisproblem nicht. Wenn ein rot markiertes T-Shirt sechs Euro kostet und das grün geprüfte daneben neunundzwanzig Euro, können sich viele Auszubildende und Studierende die faire Variante trotz schlechten Gewissens schlicht nicht leisten. Neben einer Ampel bräuchte es deshalb auch steuerliche Vorteile für nachhaltig gefertigte Alltagswaren.',
                marks: [
                  ['Wenn ein rot markiertes T-Shirt sechs Euro kostet und das grün geprüfte daneben neunundzwanzig Euro', 'clue'],
                  ['können sich viele Auszubildende und Studierende die faire Variante trotz schlechten Gewissens schlicht nicht leisten', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Renate (64)',
                meta: 'Kommentar f',
                de: 'Man sollte die Macht kluger Information nicht unterschätzen! Nachdem unsere örtliche Verbraucherzentrale im vergangenen Jahr eine einfache Fairness-Übersicht für Kaffeemarken veröffentlicht hatte, sind mehrere Nachbarn und unser gesamter Sportverein geschlossen auf eine besser bewertete Sorte umgestiegen. Tatsächlich haben zwei Supermärkte im Viertel daraufhin ihr Fair-Trade-Regal deutlich vergrößert.',
                marks: [
                  ['mehrere Nachbarn und unser gesamter Sportverein geschlossen auf eine besser bewertete Sorte umgestiegen', 'clue'],
                  ['Tatsächlich haben zwei Supermärkte im Viertel daraufhin ihr Fair-Trade-Regal deutlich vergrößert', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Kenan (37)',
                meta: 'Kommentar g',
                de: 'Wenn Konzerne ihre eigene Farbbewertung selbst beantragen und mit schwachen Selbstauskünften schmücken dürfen, wird die Ampel blitzschnell zur reinen Werbefassade. Wirklich Vertrauen gewinnt eine solche Kennzeichnung nur dann, wenn eine unabhängige staatliche Stelle regelmäßig unangekündigte Stichproben vornimmt und entdeckte Verstöße öffentlich nennt.',
                marks: [
                  ['mit schwachen Selbstauskünften schmücken dürfen', 'trap'],
                  ['wenn eine unabhängige staatliche Stelle regelmäßig unangekündigte Stichproben vornimmt und entdeckte Verstöße öffentlich nennt', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Ines (42)',
                meta: 'Kommentar h',
                de: 'In der Diskussion wird fast immer nur über die Käuferseite gesprochen, dabei hilft eine verpflichtende Fairness-Ampel genauso den ehrlichen Produzenten. Kleine und mittelgroße Marken, die seit Jahren anständige Löhne zahlen, erhalten damit endlich eine faire Chance im Wettbewerb gegen riesige Billigketten, die schlechte Arbeitsbedingungen bisher hinter Hochglanzwerbung verstecken konnten.',
                marks: [
                  ['Kleine und mittelgroße Marken, die seit Jahren anständige Löhne zahlen, erhalten damit endlich eine faire Chance im Wettbewerb gegen riesige Billigketten', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer hält die Kennzeichnung nur dann für glaubwürdig, wenn unabhängige Behörden unangekündigte Kontrollen durchführen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Volker' },
              { key: 'd', label: 'd', text: 'Samira' },
              { key: 'e', label: 'e', text: 'Florian' },
              { key: 'f', label: 'f', text: 'Renate' },
              { key: 'g', label: 'g', text: 'Kenan' },
              { key: 'h', label: 'h', text: 'Ines' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Kontroll-Bedingung',
              en: 'Oversight-condition match',
              ne: 'स्वतन्त्र अनुगमन सर्त पहिचान',
            },
            evidence: 'Wirklich Vertrauen gewinnt eine solche Kennzeichnung nur dann, wenn eine unabhängige staatliche Stelle regelmäßig unangekündigte Stichproben vornimmt und entdeckte Verstöße öffentlich nennt.',
            explain: {
              en: 'Kenan (g) warns against self-reporting PR and insists trust requires unannounced spot checks by an independent state body plus public naming of violations.',
              ne: 'स्वतन्त्र सरकारी निकायले बिनासूचना आकस्मिक जाँच गरेर गल्ती सार्वजनिक गरे मात्र लेबलमा विश्वास हुन्छ भन्ने धारणा Kenan (g) को हो।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer befürwortet ein einfaches Farbsystem, weil im Alltag die Zeit zum Lesen langer Berichte fehlt?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Volker' },
              { key: 'd', label: 'd', text: 'Samira' },
              { key: 'e', label: 'e', text: 'Florian' },
              { key: 'f', label: 'f', text: 'Renate' },
              { key: 'g', label: 'g', text: 'Kenan' },
              { key: 'h', label: 'h', text: 'Ines' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Alltags-Zeitmangel-Anker',
              en: 'Everyday time-pressure match',
              ne: 'दैनिक समय अभावको संकेत',
            },
            evidence: 'habe ich schlicht keine Zeit, QR-Codes einzuscannen oder zwanzigseitige Nachhaltigkeitsberichte auf dem Handy zu studieren. Eine schlichte Ampel in Rot, Gelb oder Grün würde es mir erlauben, zwei Paar Jeans oder zwei Kaffeepackungen innerhalb von fünf Sekunden fair miteinander zu vergleichen.',
            explain: {
              en: 'Miriam (a) notes she has no time after a long shift to read 20-page reports and wants a 5-second red/yellow/green comparison.',
              ne: 'लामो ड्युटीपछि २० पानाको रिपोर्ट पढ्ने फुर्सद नहुने भएकाले ५ सेकेन्डमै तुलना गर्न मिल्ने सरल रङ प्रणाली चाहिन्छ भन्ने Miriam (a) हुन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer gibt zu bedenken, dass Menschen mit kleinem Einkommen trotz Kennzeichnung oft zur billigeren Ware greifen müssen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Volker' },
              { key: 'd', label: 'd', text: 'Samira' },
              { key: 'e', label: 'e', text: 'Florian' },
              { key: 'f', label: 'f', text: 'Renate' },
              { key: 'g', label: 'g', text: 'Kenan' },
              { key: 'h', label: 'h', text: 'Ines' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Preis-Hürde-Zuordnung',
              en: 'Affordability-barrier match',
              ne: 'आर्थिक क्षमताको बाधा पहिचान',
            },
            evidence: 'Wenn ein rot markiertes T-Shirt sechs Euro kostet und das grün geprüfte daneben neunundzwanzig Euro, können sich viele Auszubildende und Studierende die faire Variante trotz schlechten Gewissens schlicht nicht leisten.',
            explain: {
              en: 'Florian (e) compares a €6 red-labeled shirt with a €29 green one, pointing out that apprentices and students often simply cannot afford the fair choice.',
              ne: '६ युरो र २९ युरोको टिसर्ट तुलना गर्दै कम आय भएका विद्यार्थी र प्रशिक्षार्थीले चाहेर पनि महँगो फेयर सामान किन्न नसक्ने कुरा Florian (e) ले उठाएका छन्।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer schlägt vor, die Prüfpflicht zunächst auf wenige besonders kritische Produktgruppen zu beschränken?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Volker' },
              { key: 'd', label: 'd', text: 'Samira' },
              { key: 'e', label: 'e', text: 'Florian' },
              { key: 'f', label: 'f', text: 'Renate' },
              { key: 'g', label: 'g', text: 'Kenan' },
              { key: 'h', label: 'h', text: 'Ines' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Unternehmer-Perspektive (b vs. h)',
              en: 'Business-perspective split',
              ne: 'दुई व्यवसायीको फरक दृष्टिकोण',
            },
            evidence: 'Mein pragmatischer Vorschlag: Man sollte die Ampel zunächst nur für wenige besonders risikoreiche Warengruppen wie Bekleidung, Kakao und Elektronik einführen.',
            explain: {
              en: 'Both Jörg (b) and Ines (h) talk about small/mid-sized firms, but Jörg proposes limiting the label initially to high-risk goods like clothing, cocoa, and electronics.',
              ne: 'Jörg र Ines दुवैले साना व्यवसायीको कुरा गर्छन्, तर सुरुमा कपडा, कोको र इलेक्ट्रोनिक्सजस्ता जोखिमपूर्ण वस्तुमा मात्र लागू गर्न सुझाउने Jörg (b) हुन्।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer sieht in der Ampel einen fairen Wettbewerbsvorteil für kleinere, anständig zahlende Anbieter?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Volker' },
              { key: 'd', label: 'd', text: 'Samira' },
              { key: 'e', label: 'e', text: 'Florian' },
              { key: 'f', label: 'f', text: 'Renate' },
              { key: 'g', label: 'g', text: 'Kenan' },
              { key: 'h', label: 'h', text: 'Ines' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Wettbewerb-Fokus-Erkennung',
              en: 'Fair-competition angle match',
              ne: 'निष्पक्ष प्रतिस्पर्धाको तर्क पहिचान',
            },
            evidence: 'Kleine und mittelgroße Marken, die seit Jahren anständige Löhne zahlen, erhalten damit endlich eine faire Chance im Wettbewerb gegen riesige Billigketten',
            explain: {
              en: 'Ines (h) highlights that a mandatory traffic light helps honest small and medium brands compete fairly against giant discount chains.',
              ne: 'राम्रो ज्याला दिने साना र मझौला ब्रान्डले ठूला सस्तो चेनसँग निष्पक्ष प्रतिस्पर्धा गर्ने मौका पाउँछन् भन्ने तर्क Ines (h) को हो।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer berichtet aus eigener Erfahrung, dass ein gemeinsamer Produktwechsel das Angebot im Supermarkt vergrößert hat?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Jörg' },
              { key: 'c', label: 'c', text: 'Volker' },
              { key: 'd', label: 'd', text: 'Samira' },
              { key: 'e', label: 'e', text: 'Florian' },
              { key: 'f', label: 'f', text: 'Renate' },
              { key: 'g', label: 'g', text: 'Kenan' },
              { key: 'h', label: 'h', text: 'Ines' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Ablenker-Falle (Samira d)',
              en: 'Off-topic distractor check',
              ne: 'प्रसंगबाहिरको कमेन्ट (d) बाट जोगिने',
            },
            evidence: 'sind mehrere Nachbarn und unser gesamter Sportverein geschlossen auf eine besser bewertete Sorte umgestiegen. Tatsächlich haben zwei Supermärkte im Viertel daraufhin ihr Fair-Trade-Regal deutlich vergrößert.',
            explain: {
              en: 'Renate (f) describes neighbors and her sports club switching coffee brands together, prompting two neighborhood supermarkets to expand their fair-trade shelves. (Samira d is the unused distractor about avoiding plastic bags.)',
              ne: 'छिमेकी र स्पोर्ट्स क्लब सबै मिलेर राम्रो कफी ब्रान्डमा सरेपछि दुई स्थानीय सुपरमार्केटले फेयर-ट्रेड र्‍याक बढाएको अनुभव Renate (f) को हो। (Samira d प्लास्टिक झोलाबारे भएकाले बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus der Einkaufs-Richtlinie eines kommunalen Versorgungsunternehmens für faire und nachhaltige Beschaffung. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Einkaufs-Richtlinie für faire und nachhaltige Beschaffung (Auszug)',
            subhead: 'Verbindliche Vorgaben für alle Fachabteilungen bei Ausschreibungen, Dienstkleidung, IT-Geräten und Lieferantenprüfungen',
            paragraphs: [
              {
                de: '(28) · Bei jeder Neuanschaffung von Arbeits- und Schutzkleidung, Textilien für den Empfang sowie bedruckten Stofftaschen müssen anbietende Firmen die Einhaltung der Kernarbeitsnormen der Internationalen Arbeitsorganisation schriftlich nachweisen. Als gültiger Beleg werden ausschließlich anerkannte, unabhängig geprüfte Prüfsiegel wie der Grüne Knopf, Fairtrade Textile oder der Global Organic Textile Standard akzeptiert. Reine Eigenerklärungen eines Herstellers ohne externe Kontrolle genügen bei öffentlichen Aufträgen ab einem Bestellwert von fünftausend Euro nicht mehr.',
                marks: [
                  ['Arbeits- und Schutzkleidung, Textilien für den Empfang', 'answer'],
                  ['Einhaltung der Kernarbeitsnormen der Internationalen Arbeitsorganisation schriftlich nachweisen', 'answer'],
                  ['ausschließlich anerkannte, unabhängig geprüfte Prüfsiegel', 'clue'],
                  ['Reine Eigenerklärungen eines Herstellers ohne externe Kontrolle genügen', 'clue'],
                ],
              },
              {
                de: '(29) · Für die Beschaffung von Laptops, Bildschirmen, Druckern und Mobilgeräten darf nicht mehr allein der niedrigste Anschaffungspreis den Zuschlag entscheiden. Jede Vergabestelle verpflichtet sich zu einer ganzheitlichen Lebenszyklus-Bewertung, in die der prognostizierte Stromverbrauch über fünf Nutzungsjahre, die gesicherte Verfügbarkeit von Ersatzakkus und Verschleißteilen sowie eine Mindestgarantie von sechsunddreißig Monaten mit mindestens vierzig Prozent Gewicht einfließen. Geräte mit fest verklebten Akkus sind nur in begründeten Ausnahmefällen zulässig.',
                marks: [
                  ['nicht mehr allein der niedrigste Anschaffungspreis den Zuschlag entscheiden', 'clue'],
                  ['ganzheitlichen Lebenszyklus-Bewertung, in die der prognostizierte Stromverbrauch über fünf Nutzungsjahre, die gesicherte Verfügbarkeit von Ersatzakkus und Verschleißteilen sowie eine Mindestgarantie', 'answer'],
                  ['Geräte mit fest verklebten Akkus sind nur in begründeten Ausnahmefällen zulässig', 'answer'],
                ],
              },
              {
                de: '(30) · Beschäftigte, direkte Zulieferer sowie externe Hinweisgebende können begründete Hinweise auf Arbeitsrechts- oder Umweltverstöße entlang der Lieferkette rund um die Uhr und auf Wunsch anonym über das eingerichtete digitale Hinweisportal melden. Bestätigt eine unabhängige Untersuchung den Verdacht, erhält der betroffene Vertragspartner eine verbindliche Frist von neunzig Kalendertagen zur nachweislichen Behebung der Mängel. Bleibt eine wirksame Korrektur wiederholt aus, wird der Anbieter für bis zu zwei Jahre von allen künftigen Ausschreibungen ausgeschlossen.',
                marks: [
                  ['begründete Hinweise auf Arbeitsrechts- oder Umweltverstöße entlang der Lieferkette rund um die Uhr und auf Wunsch anonym über das eingerichtete digitale Hinweisportal melden', 'answer'],
                  ['verbindliche Frist von neunzig Kalendertagen zur nachweislichen Behebung der Mängel', 'clue'],
                  ['für bis zu zwei Jahre von allen künftigen Ausschreibungen ausgeschlossen', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Kleiderordnung und Reinigungspflicht für dienstliche Arbeitskleidung' },
              { key: 'b', de: 'Bewertung von Lebensdauer, Energiebedarf und Reparierbarkeit bei Technik' },
              { key: 'c', de: 'Reisekostenabrechnung und Wahl klimafreundlicher Verkehrsmittel auf Dienstreisen' },
              { key: 'd', de: 'Fristen für die Rechnungsprüfung und Auszahlung an Zulieferer' },
              { key: 'e', de: 'Nachweis sozialer Standards bei Textilien und Dienstkleidung' },
              { key: 'f', de: 'Datenschutzvorgaben bei der Entsorgung alter Dienstcomputer' },
              { key: 'g', de: 'Schulungspflichten für neue Auszubildende in der Einkaufsabteilung' },
              { key: 'h', de: 'Meldeverfahren bei Verstößen und Folgen für vertragsbrüchige Lieferanten' },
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
              de: 'Einzelwort-Falle („Arbeitskleidung“)',
              en: 'Single-word trap (workwear)',
              ne: 'एउटा शब्दमा झुक्किने जाल (कामको पोसाक)',
            },
            evidence: 'Bei jeder Neuanschaffung von Arbeits- und Schutzkleidung, Textilien für den Empfang ... Einhaltung der Kernarbeitsnormen der Internationalen Arbeitsorganisation schriftlich nachweisen. Als gültiger Beleg werden ausschließlich anerkannte, unabhängig geprüfte Prüfsiegel',
            explain: {
              en: 'Paragraph (28) requires independently certified proof of ILO labor standards when ordering workwear and textiles, matching heading e. Heading a latches onto “Arbeitskleidung” but invents dress code and laundry rules.',
              ne: 'अनुच्छेद (28) ले पोसाक र कपडा किन्दा ILO श्रम मापदण्डको स्वतन्त्र प्रमाणपत्र चाहिने बताउँछ, जुन शीर्षक e सँग मिल्छ। शीर्षक a मा लेखिएको धुलाइ नियम पाठमा छैन।',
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
              de: 'Themenfeld-Falle („Dienstcomputer“)',
              en: 'Same-topic trap (IT disposal vs. buying)',
              ne: 'उस्तै विषयको जाल (कम्प्युटर फाल्ने र किन्ने बीचको फरक)',
            },
            evidence: 'ganzheitlichen Lebenszyklus-Bewertung, in die der prognostizierte Stromverbrauch über fünf Nutzungsjahre, die gesicherte Verfügbarkeit von Ersatzakkus und Verschleißteilen sowie eine Mindestgarantie ... Geräte mit fest verklebten Akkus sind nur in begründeten Ausnahmefällen zulässig.',
            explain: {
              en: 'Paragraph (29) specifies lifecycle evaluation for IT purchases — five-year energy use, spare-battery availability, and repairability — matching heading b. Heading f is a trap about data privacy during disposal.',
              ne: 'अनुच्छेद (29) ले आईटी उपकरण किन्दा ५ वर्षको बिजुली खपत, स्पेयर ब्याट्री र मर्मत योग्यता हेर्ने नियम बताउँछ (शीर्षक b)। शीर्षक f पुरानो कम्प्युटर फाल्दाको डाटा सुरक्षाबारे गलत जाल हो।',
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
              de: 'Frist-Stichwort-Falle (d vs. h)',
              en: 'Deadline-keyword trap (invoices vs. sanctions)',
              ne: '“Frist” शब्दमा झुक्किने जाल',
            },
            evidence: 'Hinweise auf Arbeitsrechts- oder Umweltverstöße entlang der Lieferkette rund um die Uhr und auf Wunsch anonym über das eingerichtete digitale Hinweisportal melden. ... für bis zu zwei Jahre von allen künftigen Ausschreibungen ausgeschlossen.',
            explain: {
              en: 'Paragraph (30) governs anonymous violation reporting via the digital portal, a 90-day fix deadline, and up to a 2-year tender ban — matching heading h. Heading d misuses “Fristen” for invoice payments.',
              ne: 'अनुच्छेद (30) ले अनलाइन पोर्टलमार्फत उल्लङ्घन उजुरी गर्ने प्रक्रिया र नसुधारे २ वर्षसम्म टेन्डरमा रोक लगाउने नियम बताउँछ (शीर्षक h)। शीर्षक d बिल भुक्तानीको म्यादबारे जाल हो।',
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
          'Sie schreiben einen Forumsbeitrag für ein Wirtschafts- und Verbraucherportal zum Thema „Faire Lieferketten – wie viel Verantwortung tragen Verbraucherinnen und Verbraucher beim Einkauf?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung dazu, wie viel Verantwortung Verbraucherinnen und Verbraucher für faire Lieferketten tragen.',
            en: 'State your opinion on how much responsibility consumers carry for fair supply chains.',
            ne: 'निष्पक्ष सप्लाइ चेनका लागि उपभोक्ताको जिम्मेवारी कति हुन्छ भन्नेबारे आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum vielen Menschen ein konsequent fairer Einkauf im Alltag schwerfällt.',
            en: 'Give reasons why consistently buying fair products is difficult for many people in everyday life.',
            ne: 'दैनिक जीवनमा सधैँ फेयर सामान किन्न धेरै मान्छेलाई किन गाह्रो पर्छ भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie weitere Möglichkeiten, wie faire Arbeitsbedingungen in globalen Lieferketten gefördert werden können.',
            en: 'Name other ways fair working conditions in global supply chains can be promoted.',
            ne: 'विश्वव्यापी सप्लाइ चेनमा उचित श्रम अवस्था प्रवर्द्धन गर्ने अरू उपायहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser weiteren Möglichkeiten.',
            en: 'Explain the advantages of those other approaches.',
            ne: 'ती अरू उपायका फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 points developed with concrete examples and clear reasoning. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस उदाहरण र तर्कसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clear 4-paragraph structure with smooth B2 connectors (“zwar … aber”, “Einerseits … andererseits”, “Über … hinaus”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको बनावट र “zwar … aber”, “Einerseits … andererseits”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Reliable verb-final order in subordinate clauses (“dass”, “weil”, “obwohl”), clean case endings, and accurate infinitive clauses.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सही वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Varied B2 trade vocabulary (“Lieferketten”, “Kaufentscheidung”, “Transparenz-Siegel”, “Mindeststandards”) instead of repeating “gut / schlecht / Leute / Sachen”.',
            ne: '“gut / schlecht / Leute / Sachen” नदोहोर्‍याई “Lieferketten”, “Kaufentscheidung”, “Mindeststandards” जस्ता विविध B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der Debatte über faire globale Lieferketten vertrete ich die Ansicht, dass Verbraucherinnen und Verbraucher zwar eine wichtige, aber keineswegs die alleinige Verantwortung tragen. Durch bewusste Kaufentscheidungen können wir durchaus Signale an den Markt senden, jedoch stoßen Einzelne rasch an strukturelle Grenzen.

Dass ein konsequent fairer Einkauf im Alltag vielen Menschen schwerfällt, hat nachvollziehbare Gründe. Einerseits überfordert der unübersichtliche Dschungel aus hunderten kaum prüfbaren Nachhaltigkeits-Logos selbst gut informierte Kundinnen und Kunden; andererseits zwingen steigende Lebenshaltungskosten viele Familien mit knappem Budget, schlicht zum günstigsten Angebot im Regal zu greifen.

Über den privaten Einkaufskorb hinaus braucht es daher wirksamere Hebel auf politischer und unternehmerischer Ebene. Verbindliche europäische Lieferkettengesetze, einheitliche staatlich kontrollierte Transparenz-Siegel sowie faire Einkaufsrichtlinien für öffentliche Kantinen, Kliniken und Behörden können deutlich größere Warenströme erreichen als individuelle Konsumappelle.

Der entscheidende Vorteil dieser Maßnahmen liegt darin, dass sie ehrliche Unternehmen vor unfairem Preisdruck schützen und verlässliche Mindeststandards für alle Marktteilnehmenden schaffen. Gleichzeitig entlasten sie Verbraucherinnen und Verbraucher von ständiger Detektivarbeit beim Einkaufen. Zusammenfassend gelingen gerechte Lieferketten nur im Zusammenspiel von kluger Politik, verantwortungsvollen Firmen und bewusstem Konsum.`,
          marks: [
            ['dass Verbraucherinnen und Verbraucher zwar eine wichtige, aber keineswegs die alleinige Verantwortung tragen', 'answer'],
            ['Einerseits überfordert der unübersichtliche Dschungel aus hunderten kaum prüfbaren Nachhaltigkeits-Logos', 'answer'],
            ['andererseits zwingen steigende Lebenshaltungskosten viele Familien mit knappem Budget', 'answer'],
            ['Über den privaten Einkaufskorb hinaus braucht es daher wirksamere Hebel', 'clue'],
            ['Verbindliche europäische Lieferkettengesetze, einheitliche staatlich kontrollierte Transparenz-Siegel sowie faire Einkaufsrichtlinien', 'answer'],
            ['Der entscheidende Vorteil dieser Maßnahmen liegt darin, dass sie ehrliche Unternehmen vor unfairem Preisdruck schützen', 'answer'],
            ['Zusammenfassend gelingen gerechte Lieferketten nur im Zusammenspiel', 'clue'],
          ],
          why: {
            en: '175 words. Dedicates one balanced paragraph to each of the 4 bullets, weaves strong B2 connectors (“zwar … aber”, “Einerseits … andererseits”, “Über … hinaus”, “Zusammenfassend”) with precise trade vocabulary (“Kaufentscheidungen”, “Mindeststandards”, “Einkaufsrichtlinien”), and ends with a nuanced synthesis.',
            ne: '१७५ शब्द। चारै बुँदालाई एक-एक सन्तुलित अनुच्छेद दिइएको छ, “Einerseits … andererseits” र “Zusammenfassend” जस्ता B2 संयोजक तथा सटीक व्यापारिक शब्दावलीले लेखलाई प्रभावशाली बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde, Verbraucher haben viel Verantwortung beim Einkaufen. Wenn niemand schlechte Sachen kauft, dann müssen die Firmen etwas ändern und bessere Löhne zahlen.

Viele Leute kaufen aber keine fairen Produkte, weil sie sehr teuer sind und man im Supermarkt nicht immer genug Geld oder Zeit hat. Manchmal versteht man auch die vielen kleinen Logos nicht gut.

Die Politik kann auch helfen und einfach mehr Gesetze machen oder mehr Werbung für Fair Trade zeigen. Das ist gut, weil es dann für alle einfacher wird und den Arbeitern im Ausland besser geht.`,
          marks: [
            ['Wenn niemand schlechte Sachen kauft', 'trap'],
            ['weil sie sehr teuer sind und man im Supermarkt nicht immer genug Geld oder Zeit hat', 'clue'],
            ['einfach mehr Gesetze machen', 'trap'],
            ['Das ist gut, weil es dann für alle einfacher wird', 'trap'],
          ],
          why: {
            en: 'Only 90 words (well short of the 150-word B2 requirement), repeats simple A2/B1 words (“Sachen”, “Leute”, “gut”), leaves bullets 3 and 4 vague (“einfach mehr Gesetze machen”), and relies on flat “weil”-clauses without B2 linking structures.',
            ne: 'जम्मा ९० शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), “Sachen / Leute / gut” जस्ता साधारण शब्द दोहोरिएका छन्, बुँदा ३ र ४ सतही छन्, र B2 स्तरको संयोजक संरचना देखिँदैन।',
          },
        },
        protocol: [
          {
            label: { en: '1. Plan 4 paragraphs', ne: '१. ४ अनुच्छेदको खाका बनाउनुहोस्' },
            en: 'Assign ~40–45 words to each bullet upfront so you comfortably reach 165–185 words without skipping any content point.',
            ne: 'सुरुमै हरेक बुँदालाई ~४०–४५ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १६५–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Upgrade connectors', ne: '२. B2 संयोजक थप्नुहोस्' },
            en: 'Replace basic “und / aber / weil” chains with “zwar … jedoch”, “Einerseits … andererseits”, “Über … hinaus”, and “Zusammenfassend”.',
            ne: 'साधारण “und / aber / weil” को सट्टा “zwar … jedoch”, “Einerseits … andererseits” र “Zusammenfassend” चलाउनुहोस्।',
          },
          {
            label: { en: '3. Audit endings', ne: '३. क्रिया र शब्दसंख्या जाँच्नुहोस्' },
            en: 'Use the last 5 minutes to count words (>150), check verb-final order in subordinate clauses, and verify noun capitalization.',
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
          'Sie arbeiten im Projektteam eines mittelständischen Unternehmens (Nordlicht Logistik GmbH). Ihnen ist aufgefallen, dass in den Teeküchen und Druckerräumen bisher ausschließlich unzertifizierter Standardkaffee und herkömmliches Frischfaser-Kopierpapier bestellt werden. Schreiben Sie eine formelle E-Mail an die Leiterin der Einkaufsabteilung, Frau Claudia Hartmann, mit einem Vorschlag zur Umstellung auf fair zertifizierten Bürokaffee und Recyclingpapier. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie um ein kurzes Gespräch oder eine Rückmeldung zu Ihrem Vorschlag.',
            en: 'Ask for a brief meeting or reply to your proposal. (Scrambled — put this 4th, right before signing off!)',
            ne: 'आफ्नो प्रस्तावबारे छोटो भेटघाट वा जवाफको अनुरोध गर्नुहोस्। (क्रम नमिलेको कार्ड — इमेलको अन्त्यमा राख्नुहोस्!)',
          },
          {
            de: 'Schlagen Sie ein konkretes Vorgehen vor (dreimonatige Testphase und Preisvergleich zweier zertifizierter Anbieter).',
            en: 'Propose concrete next steps (a three-month trial and price comparison of two certified suppliers). (Put this 3rd, right after the reasons!)',
            ne: 'ठोस कार्ययोजना प्रस्ताव गर्नुहोस् (३ महिने परीक्षण र दुई प्रमाणित आपूर्तिकर्ताको मूल्य तुलना)। (कारणपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (aktueller Einkauf von Bürokaffee und Kopierpapier).',
            en: 'State why you are writing (current purchasing of office coffee and copy paper). (Put this 1st, right after the greeting!)',
            ne: 'इमेल लेख्नुको मुख्य कारण (हालको अफिस कफी र कागज खरिद) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Begründen Sie, warum eine Umstellung auf fair zertifizierten Kaffee und Recyclingpapier für das Unternehmen sinnvoll ist.',
            en: 'Explain why switching to fair-trade coffee and recycled paper makes sense for the company. (Put this 2nd, right after the occasion!)',
            ne: 'फेयर-ट्रेड कफी र रिसाइकल कागजमा सर्नु कम्पनीका लागि किन फाइदाजनक छ कारण लेख्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled cards addressed concretely in a realistic workplace context. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (विषय, कारण, ठोस कार्ययोजना, भेटघाट अनुरोध) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reordered logically (Betreff → Anrede → Anlass → Begründung → konkretes Vorgehen → Bitte um Rückmeldung → Grußformel) using diplomatic Konjunktiv II.',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रममा मिलाउने र शिष्ट Konjunktiv II (“würde ich Ihnen gern vorschlagen”) चलाउने।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and clean sentence syntax.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Professional business register (“Anregung”, “Umstellung”, “Nachhaltigkeitsprofil”, “Testphase”, “Preisvergleich”).',
            ne: 'औपचारिक कार्यालयीय शब्दावली (“Anregung”, “Umstellung”, “Nachhaltigkeitsprofil”, “Testphase”, “Preisvergleich”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Vorschlag zur Umstellung auf fair zertifizierten Bürokaffee und Recyclingpapier

Sehr geehrte Frau Hartmann,

ich wende mich heute mit einer Anregung zum laufenden Einkauf von Bürokaffee und Kopierpapier an Sie. In unseren Teeküchen und Druckerräumen verwenden wir bislang überwiegend herkömmliche Standardprodukte ohne unabhängige Sozial- oder Umweltzertifizierung.

Eine schrittweise Umstellung auf fair gehandelten Kaffee und Recyclingpapier mit dem Siegel „Blauer Engel“ wäre aus meiner Sicht sehr sinnvoll: Sie stärkt glaubwürdig unser öffentliches Nachhaltigkeitsprofil, verbessert die Arbeitsbedingungen in den Anbauländern und spart zugleich Wasser sowie Energie bei der Papierherstellung.

Daher würde ich Ihnen gern eine dreimonatige Testphase auf unserer Etage vorschlagen. Einen konkreten Preisvergleich zweier regionaler zertifizierter Anbieter habe ich bereits zusammengestellt und füge ihn bei.

Über eine kurze Rückmeldung oder einen Gesprächstermin in der kommenden Woche würde ich mich sehr freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Vorschlag zur Umstellung auf fair zertifizierten Bürokaffee und Recyclingpapier', 'clue'],
            ['ich wende mich heute mit einer Anregung zum laufenden Einkauf von Bürokaffee und Kopierpapier an Sie', 'answer'],
            ['Sie stärkt glaubwürdig unser öffentliches Nachhaltigkeitsprofil, verbessert die Arbeitsbedingungen in den Anbauländern und spart zugleich Wasser sowie Energie', 'answer'],
            ['Daher würde ich Ihnen gern eine dreimonatige Testphase auf unserer Etage vorschlagen', 'answer'],
            ['Einen konkreten Preisvergleich zweier regionaler zertifizierter Anbieter habe ich bereits zusammengestellt', 'clue'],
            ['Über eine kurze Rückmeldung oder einen Gesprächstermin in der kommenden Woche würde ich mich sehr freuen', 'answer'],
          ],
          why: {
            en: '135 words. Logically unscrambles all 4 note cards (Card 3 → Card 4 → Card 2 → Card 1), uses a clear subject line and polite workplace Konjunktiv II (“wäre aus meiner Sicht”, “würde ich Ihnen gern … vorschlagen”), backs up the pitch with business and sustainability reasons, and attaches a concrete price comparison for a 3-month trial.',
            ne: '१३५ शब्द। छरिएका ४ कार्डलाई तर्कसंगत औपचारिक क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff र शिष्ट Konjunktiv II छ, कम्पनी र वातावरण दुवैका फाइदा देखाइएको छ, र ३ महिने परीक्षण तथा मूल्य तुलनासमेत संलग्न गरिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Hartmann,

können wir nächste Woche kurz reden? Sie sollten sofort fairen Kaffee und Ökopapier für alle Büros bestellen, egal was es kostet. Ich schreibe Ihnen wegen unserer Kaffeeküche und der Drucker. Fairer Kaffee ist nämlich viel besser für die Menschen und für die Natur, deshalb müssen wir das jetzt schnell ändern.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Hartmann', 'trap'],
            ['können wir nächste Woche kurz reden', 'trap'],
            ['Sie sollten sofort fairen Kaffee und Ökopapier für alle Büros bestellen, egal was es kostet', 'trap'],
            ['Ich schreibe Ihnen wegen unserer Kaffeeküche und der Drucker', 'clue'],
            ['deshalb müssen wir das jetzt schnell ändern', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 56 words (dangerously close to the 50-word zero-point cutoff!). Copies the scrambled card order blindly (asking for a meeting before stating the topic), uses casual “Hallo / Viele Grüße” to a department head, sounds pushy (“egal was es kostet”, “müssen wir …”), and skips the concrete trial and price comparison.',
            ne: 'जम्मा ५६ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक!)। छरिएकै क्रममा लेख्दा विषय खुलाउनुअघि नै भेट्न मागिएको छ, विभाग प्रमुखलाई “Hallo / Viele Grüße” चलाइएको छ, भाषा आदेशात्मक छ, र ३ महिने परीक्षण तथा मूल्य तुलनाको ठोस प्रस्ताव छुटेको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Reorder cards first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 scrambled cards before writing (1 Occasion → 2 Business reasons → 3 Concrete proposal → 4 Meeting/reply request).',
            ne: 'लेख्नुअघि छरिएका ४ कार्डको क्रम मिलाउनुहोस् (१ विषय → २ कारण → ३ ठोस प्रस्ताव → ४ भेटघाट/जवाफ अनुरोध)।',
          },
          {
            label: { en: '2. Keep business tone', ne: '२. औपचारिक कार्यालयीय भाषा राख्नुहोस्' },
            en: 'Include “Betreff:”, “Sehr geehrte Frau …,”, lowercase first word after the comma, diplomatic Konjunktiv II, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, “Sehr geehrte Frau …,”, अल्पविरामपछि सानो अक्षर, शिष्ट Konjunktiv II र अन्त्यमा “Mit freundlichen Grüßen” + पूरा नाम राख्नुहोस्।',
          },
          {
            label: { en: '3. Sound practical', ne: '३. व्यावहारिक योजना देखाउनुहोस्' },
            en: 'Purchasing managers care about cost and feasibility — proposing a limited trial and supplier price comparison earns top Task Fulfillment points.',
            ne: 'खरिद प्रमुखले खर्च र व्यावहारिकता हेर्छन् — सीमित परीक्षण अवधि र मूल्य तुलना प्रस्ताव गर्दा पूरा अंक आउँछ।',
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
        promptTitle: 'Thema: Globale Produkte im Alltag – lokale Herstellung, Fair-Trade-Siegel, bewusster Verzicht oder längere Nutzungsdauer?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, im Alltag verantwortungsbewusster mit global hergestellten Produkten umzugehen.',
            cue: 'Lokale Herstellung · Fair-Trade-Siegel · bewusster Verzicht · längere Nutzungsdauer',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (konkrete Umsetzung im Alltag, Aufwand, Kosten und Beispiele).',
            cue: 'Fokus: längere Nutzungsdauer und Reparieren',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen dieser gewählten Möglichkeit sachlich gegeneinander ab.',
            cue: 'Einerseits (Rohstoffe und Geld sparen) … andererseits (Zeitaufwand, verklebte Elektronik)',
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
            de: 'Danke für deinen anschaulichen Vortrag! Bei Jacken oder Schuhen leuchtet mir das Reparieren sofort ein – aber wie machst du das bei Smartphones oder Laptops, bei denen Hersteller die Bauteile absichtlich fest verkleben?',
            en: 'Thanks for your clear talk! Repairing makes total sense for jackets or shoes — but how do you handle smartphones or laptops where makers deliberately glue parts together?',
            ne: 'तिम्रो स्पष्ट प्रस्तुतिको लागि धन्यवाद! ज्याकेट वा जुत्ता मर्मत गर्ने कुरा त ठीक छ, तर कम्पनीले नै भित्रका पार्टपुर्जा टाँसेर बनाउने फोन वा ल्यापटपमा चाहिँ के गर्छौ नि?',
          },
          {
            speaker: 'Prüferin (Frau Richter)',
            gender: 'female',
            de: 'Manche Ökonomen befürchten, dass weniger Neukäufe und eine längere Nutzung von Waren Arbeitsplätze in asiatischen Produktionsländern gefährden könnten. Wie schätzen Sie dieses Risiko ein?',
            en: 'Some economists worry that buying fewer new goods and using items longer could threaten jobs in Asian producing countries. How do you view that risk?',
            ne: 'केही अर्थशास्त्रीहरू नयाँ सामान कम किन्दा र पुरानै लामो समय चलाउँदा एसियाली उत्पादन देशका कामदारको रोजगारी संकटमा पर्छ कि भनेर चिन्ता गर्छन्। यसलाई तपाईं कसरी हेर्नुहुन्छ?',
          },
          {
            speaker: 'Prüfer (Herr Sommer)',
            gender: 'male',
            de: 'Welche Rolle könnten Städte oder Schulen Ihrer Meinung nach übernehmen, damit Reparieren und fairer Konsum für junge Menschen selbstverständlicher werden?',
            en: 'In your view, what role could cities or schools play so that repairing and fair consumption become more natural for young people?',
            ne: 'तपाईंको विचारमा युवाहरूका लागि मर्मत र सचेत उपभोग सामान्य बानी बनाउन सहर वा स्कुलहरूले कस्तो भूमिका खेल्न सक्छन्?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Globale Produkte im Alltag“ beleuchten. Fast alles, was wir täglich nutzen – vom Kaffee am Morgen bis zum Laptop im Büro – stammt aus weltweiten Lieferketten. Wer verantwortungsbewusster konsumieren möchte, hat dafür vier zentrale Möglichkeiten: Man kann Produkte aus lokaler Herstellung bevorzugen, gezielt auf geprüfte Fair-Trade-Siegel achten, durch bewussten Verzicht weniger neu kaufen oder vorhandene Gegenstände deutlich länger nutzen und reparieren.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema „Globale Produkte im Alltag“ beleuchten', 'clue'],
              ['Produkte aus lokaler Herstellung bevorzugen, gezielt auf geprüfte Fair-Trade-Siegel achten, durch bewussten Verzicht weniger neu kaufen oder vorhandene Gegenstände deutlich länger nutzen und reparieren', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich die längere Nutzungsdauer in Verbindung mit regelmäßiger Reparatur, weil diese Option praktisch in jedem Haushalt sofort funktioniert. Konkret bedeutet das, beim Einkauf lieber zeitlose, robuste Qualität statt kurzlebiger Modetrends zu wählen, defekte Reißverschlüsse oder Schuhsohlen in kleinen Werkstätten ausbessern zu lassen und Geräte wie Smartphones oder Fahrräder über fünf bis sieben Jahre hinweg zu pflegen. Ich selbst nutze beispielsweise seit fünf Jahren ein modulares Telefon, bei dem ich den Akku kürzlich einfach selbst getauscht habe.',
            marks: [
              ['Genauer vorstellen möchte ich die längere Nutzungsdauer in Verbindung mit regelmäßiger Reparatur', 'clue'],
              ['defekte Reißverschlüsse oder Schuhsohlen in kleinen Werkstätten ausbessern zu lassen und Geräte wie Smartphones oder Fahrräder über fünf bis sieben Jahre hinweg zu pflegen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieses Ansatzes. Ein enormer Vorteil besteht darin, dass jedes gesparte Neugerät direkt Rohstoffe, Energie und Transportwege entlang der gesamten globalen Lieferkette einspart – und gleichzeitig schont man spürbar den eigenen Geldbeutel. Auf der anderen Seite kostet die Suche nach Ersatzteilen oder einer guten Schneiderei im hektischen Alltag oft wertvolle Zeit, und bei günstigen Elektrogeräten lohnt sich eine Reparatur finanziell leider oft kaum noch. Zusammenfassend ist eine längere Nutzungsdauer für mich der wirksamste erste Schritt, besonders wenn man sie bei Lebensmitteln wie Kaffee oder Kakao mit fairen Siegeln kombiniert. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieses Ansatzes', 'clue'],
              ['dass jedes gesparte Neugerät direkt Rohstoffe, Energie und Transportwege entlang der gesamten globalen Lieferkette einspart', 'answer'],
              ['Auf der anderen Seite kostet die Suche nach Ersatzteilen oder einer guten Schneiderei im hektischen Alltag oft wertvolle Zeit', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Danke für deinen anschaulichen Vortrag! Bei Jacken oder Schuhen leuchtet mir das Reparieren sofort ein – aber wie machst du das bei Smartphones oder Laptops, bei denen Hersteller die Bauteile absichtlich fest verkleben?',
            marks: [
              ['bei denen Hersteller die Bauteile absichtlich fest verkleben', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist tatsächlich die größte Hürde im Elektronikbereich! Deshalb schaue ich inzwischen schon vor dem Kauf gezielt auf unabhängige Reparierbarkeits-Bewertungen und auf eine garantierte Versorgung mit Ersatzakkus. Außerdem hoffe ich sehr auf die neuen europäischen Regeln zum Recht auf Reparatur, denn erst wenn Hersteller gesetzlich gezwungen sind, verschraubte statt verklebte Gehäuse zu bauen, wird Reparieren auch bei günstigen Geräten wieder normal.',
            marks: [
              ['Das ist tatsächlich die größte Hürde im Elektronikbereich', 'clue'],
              ['schon vor dem Kauf gezielt auf unabhängige Reparierbarkeits-Bewertungen und auf eine garantierte Versorgung mit Ersatzakkus', 'answer'],
              ['die neuen europäischen Regeln zum Recht auf Reparatur', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Richter)',
            gender: 'female',
            de: 'Manche Ökonomen befürchten, dass weniger Neukäufe und eine längere Nutzung von Waren Arbeitsplätze in asiatischen Produktionsländern gefährden könnten. Wie schätzen Sie dieses Risiko ein?',
            marks: [
              ['Arbeitsplätze in asiatischen Produktionsländern gefährden könnten', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Diesen Einwand nehme ich sehr ernst, denn niemand möchte, dass Beschäftigte etwa in Südasien plötzlich ohne Arbeit dastehen. Allerdings entstehen bei langlebigen Qualitätsprodukten zwar weniger Wegwerf-Stückzahlen, dafür aber anspruchsvollere, besser bezahlte Tätigkeiten in der sorgfältigen Fertigung, bei Ersatzteilen und im Wartungsservice. Entscheidend ist also ein schrittweiser Übergang weg von extrem billiger Massenware hin zu besser bezahlter Wertarbeit statt eines plötzlichen Boykotts.',
            marks: [
              ['Diesen Einwand nehme ich sehr ernst', 'clue'],
              ['anspruchsvollere, besser bezahlte Tätigkeiten in der sorgfältigen Fertigung, bei Ersatzteilen und im Wartungsservice', 'answer'],
              ['ein schrittweiser Übergang weg von extrem billiger Massenware hin zu besser bezahlter Wertarbeit', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot only short bullet keywords during your 15-minute prep — reading full sentences hurts your Fluency score. Clearly announce every transition (“Genauer vorstellen möchte ich …”, “Kommen wir zu den Vor- und Nachteilen …”) and answer BOTH partner and examiner follow-ups with nuanced, concrete points.',
          ne: '१५ मिनेटको तयारीमा मुख्य शब्द मात्र टिप्नुहोस् — पूरै वाक्य हेरेर पढे प्रवाह (Fluency) मा अंक घट्छ। हरेक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी तथा परीक्षक दुवैका प्रश्नमा ठोस र सन्तुलित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Budget 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 keyword lists for your Teil 1 talk and reserve 7 minutes to outline your Teil 2 debate arguments.',
            ne: 'भाग १ का ४ बुँदाको मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost clearly', ne: '२. स्पष्ट संकेत शब्द बोल्नुहोस्' },
            en: 'Use crisp B2 transitions aloud between overview, focus option, pros/cons, and conclusion so examiners can follow effortlessly.',
            ne: 'परिचय, मुख्य विकल्प, फाइदा-बेफाइदा र निष्कर्ष बीच स्पष्ट B2 संकेत शब्द बोलेर जोड्नुहोस्।',
          },
          {
            label: { en: '3. Answer both Q&As', ne: '३. दुवै प्रश्नको ठोस उत्तर दिनुहोस्' },
            en: 'Acknowledge each question first (“Das ist tatsächlich die größte Hürde …”, “Diesen Einwand nehme ich sehr ernst …”), then give 2–3 structured sentences.',
            ne: 'प्रश्न स्वीकारेर (“Diesen Einwand nehme ich sehr ernst …”) सुरु गर्नुहोस् र २–३ स्पष्ट वाक्यमा सन्तुलित जवाफ दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollten europäische Unternehmen gesetzlich verpflichtet werden, die Arbeitsbedingungen ihrer gesamten globalen Lieferkette zu prüfen?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn eindeutig Stellung, ob eine gesetzliche Prüfpflicht für die gesamte Lieferkette richtig ist oder nicht.',
            cue: 'Meiner Überzeugung nach … / Ich sehe eine starre Pflicht kritisch …',
          },
          {
            head: '2. Menschenrechte & Fairness (Pro)',
            prompt: 'Schutz vor Kinderarbeit und lebensgefährlichen Fabriken · freiwillige Zusagen reichen nicht · fairer Wettbewerb für ehrliche Betriebe.',
            cue: 'Verbindliche Spielregeln & Verantwortung',
          },
          {
            head: '3. Bürokratie & Rückzugsrisiko (Kontra)',
            prompt: 'Überforderung mittelständischer Betriebe durch endlose Formulare · Gefahr, dass Firmen sich komplett aus ärmeren Ländern zurückziehen.',
            cue: 'Machbarkeit & Wettbewerbsfähigkeit',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Nehmen Sie die Bedenken Ihres Partners ernst und entwickeln Sie in der letzten Minute eine praktikable Lösung für beide Seiten.',
            cue: 'Könnten wir uns auf folgenden Mittelweg einigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Aber mal ehrlich: Ein mittelständischer Betrieb mit zweihundert Mitarbeitenden kann doch unmöglich jeden kleinen Rohstofflieferanten am anderen Ende der Welt kontrollieren! Der erstickt doch komplett in Papierkram.',
            en: 'Honestly though: a mid-sized firm with two hundred staff cannot possibly inspect every tiny raw-material supplier halfway across the globe! It would drown in paperwork.',
            ne: 'तर साँच्चै भन्नुपर्दा २०० कर्मचारी भएको मझौला कम्पनीले संसारको अर्को कुनाको हरेक सानो कच्चा पदार्थ आपूर्तिकर्तालाई कसरी जाँच्न सक्छ र? कागजी झन्झटमै डुब्छ नि!',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Und hast du bedacht, was passiert, wenn die Strafen zu streng sind? Dann ziehen europäische Firmen ihre Aufträge einfach komplett aus ärmeren Ländern ab – und den Arbeiterinnen vor Ort geht es am Ende noch schlechter.',
            en: 'And have you thought about what happens if penalties are too harsh? European firms will simply pull their orders out of poorer countries completely — leaving local workers even worse off.',
            ne: 'अनि जरिवाना धेरै कडा भयो भने के हुन्छ सोचेकी छौ? युरोपेली कम्पनीले गरिब देशबाट पूरै अर्डर फिर्ता लिन्छन् — अनि त्यहाँका कामदारको हालत झन् खराब हुन्छ नि।',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Wäre es nicht viel klüger, auf freiwillige Branchenabkommen und gut informierte Verbraucher zu setzen, statt jedes Unternehmen mit strengen Paragrafen zu bevormunden?',
            en: 'Wouldn’t it be much smarter to rely on voluntary industry agreements and well-informed consumers instead of policing every company with strict legal clauses?',
            ne: 'हरेक कम्पनीलाई कडा कानुनले बाँध्नुको सट्टा स्वेच्छिक उद्योग सम्झौता र सचेत उपभोक्तामा भर पर्नु अझ बुद्धिमानी हुँदैन र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt mit unserer Streitfrage beginnen. Ich bin klar dafür, dass europäische Unternehmen gesetzlich verpflichtet werden, die Arbeitsbedingungen in ihren globalen Lieferketten zu überprüfen. Jahrzehntelange Erfahrung hat gezeigt, dass rein freiwillige Versprechen katastrophale Fabrikunfälle, Hungerlöhne und Kinderarbeit nicht gestoppt haben. Erst verbindliche Regeln sorgen dafür, dass ehrliche Betriebe im Preiswettbewerb nicht länger benachteiligt werden.',
            marks: [
              ['Ich bin klar dafür, dass europäische Unternehmen gesetzlich verpflichtet werden, die Arbeitsbedingungen in ihren globalen Lieferketten zu überprüfen', 'answer'],
              ['dass rein freiwillige Versprechen katastrophale Fabrikunfälle, Hungerlöhne und Kinderarbeit nicht gestoppt haben', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Das moralische Ziel teile ich absolut, Lakshmi – niemand will Ausbeutung gutheißen. Trotzdem halte ich eine lückenlose Prüfpflicht bis zur letzten Rohstoffmine für völlig praxisfern. Ein mittelständischer Betrieb mit zweihundert Beschäftigten hat gar nicht das Personal, um hunderte indirekte Vorlieferanten in Übersee zu kontrollieren, und erstickt am Ende in endlosen Fragebögen.',
            marks: [
              ['Das moralische Ziel teile ich absolut', 'clue'],
              ['hunderte indirekte Vorlieferanten in Übersee zu kontrollieren, und erstickt am Ende in endlosen Fragebögen', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen sehr berechtigten Punkt an – sinnlose Doppel-Bürokratie hilft am Ende keinem einzigen Arbeiter. Aber ein Gesetz verlangt ja nicht, dass jeder kleine Betrieb allein eigene Inspektoren um die Welt schickt. Gerade große Konzerne mit tausenden Beschäftigten verfügen längst über riesige Einkaufsabteilungen, und Prüfberichte könnten problemlos branchenweit geteilt werden.',
            marks: [
              ['Da sprichst du einen sehr berechtigten Punkt an', 'clue'],
              ['Prüfberichte könnten problemlos branchenweit geteilt werden', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Geteilte Berichte klingen schon vernünftiger. Aber mir macht noch ein zweites Risiko Sorgen: Wenn ein europäisches Gesetz bei jedem Verstoß sofort harte Strafen verhängt, ziehen sich viele Firmen aus Angst vor Klagen einfach komplett aus ärmeren Ländern zurück. Dann verlieren tausende Familien dort ihren einzigen regulären Job, während außereuropäische Konkurrenten ohne jede Kontrolle übernehmen.',
            marks: [
              ['mir macht noch ein zweites Risiko Sorgen', 'clue'],
              ['ziehen sich viele Firmen aus Angst vor Klagen einfach komplett aus ärmeren Ländern zurück', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Diesen Einwand finde ich enorm wichtig – ein übereilter Rückzug darf niemals das Ergebnis sein. Wie wäre deshalb folgender Kompromiss: Wir führen eine einheitliche europäische Prüfpflicht nach Unternehmensgröße gestaffelt ein, bauen eine gemeinsame digitale Datenbank auf, damit jeder Zulieferer nur einmal geprüft wird, und verankern das Prinzip Bleiben und Verbessern. Firmen werden also nicht bestraft, wenn sie einen Missstand entdecken, sondern nur, wenn sie gemeinsam mit lokalen Partnern keinen verbindlichen Verbesserungsplan umsetzen.',
            marks: [
              ['Diesen Einwand finde ich enorm wichtig', 'clue'],
              ['Wie wäre deshalb folgender Kompromiss', 'clue'],
              ['nach Unternehmensgröße gestaffelt ein, bauen eine gemeinsame digitale Datenbank auf', 'answer'],
              ['verankern das Prinzip Bleiben und Verbessern', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Mit diesem Mittelweg kann ich mich wirklich anfreunden! Eine gemeinsame Prüfdatenbank entlastet den Mittelstand enorm, und das Prinzip Bleiben und Verbessern schützt die Menschenrechte, ohne Arbeitsplätze im globalen Süden über Nacht zu zerstören. Halten wir das genau so als gemeinsames Ergebnis fest.',
            marks: [
              ['Mit diesem Mittelweg kann ich mich wirklich anfreunden', 'clue'],
              ['Halten wir das genau so als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Goethe B2 awards top Interaction points when you directly validate your partner’s latest objection (“Da sprichst du einen sehr berechtigten Punkt an …”, “Diesen Einwand finde ich enorm wichtig …”) before countering and steering the final minute toward a concrete, balanced compromise.',
          ne: 'साथीको भर्खरैको आपत्तिलाई मान्यता दिएर (“Da sprichst du einen sehr berechtigten Punkt an …”, “Diesen Einwand finde ich enorm wichtig …”) जवाफ फर्काए र अन्त्यमा व्यावहारिक सम्झौता निकाले B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both sides', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Jot 2 strong reasons for your stance, 2 counter-arguments you expect from your partner, and 1 workable compromise during prep.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ बीचको समाधान टिप्नुहोस्।',
          },
          {
            label: { en: '2. Bounce every turn', ne: '२. हरेक पालो जोडेर फर्काउनुहोस्' },
            en: 'Keep each turn to 30–40 seconds: acknowledge your partner’s point first, then add your counterpoint cleanly.',
            ne: 'एक पालो ३०–४० सेकेन्ड मात्र बोल्नुहोस्: पहिला साथीको कुरा बुझेको जनाउनुहोस् अनि आफ्नो तर्क राख्नुहोस्।',
          },
          {
            label: { en: '3. Close together', ne: '३. सँगै निष्कर्ष निकाल्नुहोस्' },
            en: 'Around minute 4, invite agreement with “Wie wäre deshalb folgender Kompromiss …” so both speakers finish decisively.',
            ne: 'चौथो मिनेटतिर “Wie wäre deshalb folgender Kompromiss …” भनेर स्पष्ट साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_16
