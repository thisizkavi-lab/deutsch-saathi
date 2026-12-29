// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 04
// Theme: Bildung & Kultur (University reform, museums & free entry, multilingualism, reading habits, youth media)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_04 = {
  id: 'b2-04',
  level: 'b2',
  title: 'Übungssatz 04 · Bildung & Kultur',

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
            prompt: 'Die Universitätsbibliothek bleibt in den Semesterferien samstags geschlossen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wofür braucht man im Lesesaal eine vorherige Reservierung?',
            options: [
              { key: 'a', label: 'a', text: 'Für alle normalen Einzelarbeitsplätze.' },
              { key: 'b', label: 'b', text: 'Für die schallisolierten Gruppenräume.' },
              { key: 'c', label: 'c', text: 'Für die Ausleihe von gedruckten Zeitschriften.' },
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
                speaker: 'Felix',
                gender: 'male',
                de: 'Hast du schon den neuen Reformplan vom Dekanat gesehen, Nora? Ab nächstem Wintersemester sollen fast alle Einführungsseminare dauerhaft online stattfinden, damit weniger Hörsäle überfüllt sind.',
                marks: [
                  ['fast alle Einführungsseminare dauerhaft online stattfinden', 'clue'],
                ],
              },
              {
                speaker: 'Nora',
                gender: 'female',
                de: 'Ja, ich habe das Papier heute Morgen durchgeblättert. Aufgezeichnete Vorlesungen finde ich beim Wiederholen vor Klausuren wirklich praktisch. Allerdings bin ich entschieden dagegen, Seminare komplett ins Netz zu verlagern. Gerade im ersten Jahr lebt das Studium von lebhaften Diskussionen im Raum, und vor schwarzen Kacheln traut sich kaum jemand nachzufragen.',
                marks: [
                  ['Aufgezeichnete Vorlesungen finde ich beim Wiederholen vor Klausuren wirklich praktisch', 'trap'],
                  ['Allerdings bin ich entschieden dagegen, Seminare komplett ins Netz zu verlagern', 'answer'],
                  ['vor schwarzen Kacheln traut sich kaum jemand nachzufragen', 'clue'],
                ],
              },
              {
                speaker: 'Felix',
                gender: 'male',
                de: 'Da gebe ich dir recht. Mich stört an dem Entwurf aber noch etwas ganz anderes. Dass die schriftlichen Prüfungen künftig etwas länger dauern sollen, finde ich sogar fair, und Zusatzkosten entstehen uns dadurch auch nicht. Aber dass künftig siebzig Prozent der Modulnote aus Gruppenprojekten kommen sollen, halte ich für unfair – am Ende hängt die eigene Note davon ab, ob die anderen wirklich mitarbeiten.',
                marks: [
                  ['Dass die schriftlichen Prüfungen künftig etwas länger dauern sollen, finde ich sogar fair', 'trap'],
                  ['Zusatzkosten entstehen uns dadurch auch nicht', 'trap'],
                  ['siebzig Prozent der Modulnote aus Gruppenprojekten kommen sollen, halte ich für unfair', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Nora befürwortet den Plan, Einführungsseminare künftig ausschließlich online anzubieten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Einräumung-dann-Wende-Falle',
                  en: 'Praise-then-pivot trap',
                  ne: 'सुरुमा तारिफ गरेर पल्टिने जाल',
                },
                evidence: 'Allerdings bin ich entschieden dagegen, Seminare komplett ins Netz zu verlagern.',
                explain: {
                  en: 'Nora only likes recorded lectures for exam review. Right after “Allerdings”, she clearly opposes moving seminars completely online.',
                  ne: 'Nora लाई परीक्षा अघि रिभाइज गर्न रेकर्डेड लेक्चर मात्र मन पर्छ। “Allerdings” पछि उनी सेमिनार पूरै अनलाइन सार्ने कुराको कडा विरोध गर्छिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was kritisiert Felix an der geplanten Studienreform am stärksten?',
                options: [
                  { key: 'a', label: 'a', text: 'Die längere Bearbeitungszeit bei schriftlichen Prüfungen.' },
                  { key: 'b', label: 'b', text: 'Die höheren Semestergebühren für digitale Technik.' },
                  { key: 'c', label: 'c', text: 'Das starke Gewicht von Gruppenarbeiten bei der Benotung.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgeschlossene-Punkte-Falle',
                  en: 'Ruled-out details trap',
                  ne: 'अस्वीकार गरिएका बुँदाको जाल',
                },
                evidence: 'Aber dass künftig siebzig Prozent der Modulnote aus Gruppenprojekten kommen sollen, halte ich für unfair',
                explain: {
                  en: 'Felix calls longer exams fair and says there are no extra fees. His real complaint is that 70% of the grade depends on group work.',
                  ne: 'Felix ले लामो जाँचलाई ठीकै भन्छन् र थप शुल्क पनि लाग्दैन भन्छन्। उनको मुख्य आपत्ति ७०% नम्बर ग्रुप प्रोजेक्टमा भर पर्ने नियमप्रति हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Seidel',
                gender: 'male',
                de: 'Entschuldigen Sie, ich habe in der Zeitung gelesen, dass der Eintritt hier im Stadtmuseum jetzt sonntags komplett frei ist. Gilt das für das gesamte Haus?',
                marks: [
                  ['der Eintritt hier im Stadtmuseum jetzt sonntags komplett frei ist', 'trap'],
                ],
              },
              {
                speaker: 'Frau Berger',
                gender: 'female',
                de: 'Nicht ganz, da gab es schon einige Missverständnisse. Immer am ersten Sonntag im Monat besuchen Sie unsere gesamte Dauerausstellung tatsächlich kostenlos und ohne Voranmeldung. Für die aktuelle Sonderausstellung zur Architektur der Nachkriegszeit fällt allerdings auch an diesen Tagen ein ermäßigter Eintritt von vier Euro an.',
                marks: [
                  ['Immer am ersten Sonntag im Monat besuchen Sie unsere gesamte Dauerausstellung tatsächlich kostenlos', 'answer'],
                  ['Für die aktuelle Sonderausstellung zur Architektur der Nachkriegszeit fällt allerdings auch an diesen Tagen ein ermäßigter Eintritt von vier Euro an', 'clue'],
                ],
              },
              {
                speaker: 'Herr Seidel',
                gender: 'male',
                de: 'Gut zu wissen! Und ich wollte nächsten Monat mit der Schulklasse meiner zwölfjährigen Tochter vorbeikommen. Sollen wir einfach an so einem freien Sonntagmorgen kommen oder lieber den Audioguide buchen?',
                marks: [
                  ['an so einem freien Sonntagmorgen kommen', 'trap'],
                  ['den Audioguide buchen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Berger',
                gender: 'female',
                de: 'An den eintrittsfreien Sonntagen ist es in den Sälen leider viel zu voll für größere Gruppen, und unser klassischer Audioguide richtet sich sprachlich eher an Erwachsene. Ich empfehle Ihnen stattdessen unseren begleiteten Schüler-Workshop am Dienstagnachmittag – für Schulklassen ist der ohnehin kostenfrei, Sie müssen ihn nur zwei Wochen vorher anmelden.',
                marks: [
                  ['viel zu voll für größere Gruppen', 'trap'],
                  ['unser klassischer Audioguide richtet sich sprachlich eher an Erwachsene', 'trap'],
                  ['Ich empfehle Ihnen stattdessen unseren begleiteten Schüler-Workshop am Dienstagnachmittag', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Am ersten Sonntag jedes Monats ist die Dauerausstellung des Stadtmuseums kostenlos zugänglich.',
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
                evidence: 'Immer am ersten Sonntag im Monat besuchen Sie unsere gesamte Dauerausstellung tatsächlich kostenlos',
                explain: {
                  en: 'The statement carefully matches the exact rule: the permanent exhibition is free on the first Sunday of each month (only the special exhibition charges €4).',
                  ne: 'यो भनाइ नियमसँग ठ्याक्कै मिल्छ: हरेक महिनाको पहिलो आइतबार स्थायी प्रदर्शनी नि:शुल्क छ (विशेष प्रदर्शनीमा मात्र ४ युरो लाग्छ)।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was empfiehlt die Mitarbeiterin für die Schulklasse von Herrn Seidels Tochter?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen Besuch am ersten Sonntagmorgen im Monat.' },
                  { key: 'b', label: 'b', text: 'Die Teilnahme an einem geführten Workshop am Dienstag.' },
                  { key: 'c', label: 'c', text: 'Einen selbstständigen Rundgang mit dem regulären Audioguide.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnte-Vorschläge-Falle',
                  en: 'Rejected-options trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Ich empfehle Ihnen stattdessen unseren begleiteten Schüler-Workshop am Dienstagnachmittag',
                explain: {
                  en: 'She rules out free Sundays (too crowded) and the standard audio guide (aimed at adults), recommending the Tuesday afternoon student workshop instead.',
                  ne: 'उनले नि:शुल्क आइतबार धेरै भीड हुने र अडियोगाइड ठूलाका लागि मात्र भएको भन्दै मंगलबार दिउँसोको गाइडेड वर्कसप सुझाउँछिन्।',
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
                de: 'Im Leipziger Westen zieht eine kleine Stadtteilbibliothek gerade bundesweit Aufmerksamkeit auf sich: Sie hat ihr Kinder- und Jugendregal komplett mehrsprachig aufgebaut. Unser Reporter Lukas Kroll hat sich dort umgesehen.',
                marks: [
                  ['komplett mehrsprachig aufgebaut', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Als das Team vor drei Jahren begann, standen zunächst nur fünf europäische Schulsprachen im Regal. Inzwischen umfasst der Bestand jedoch über zwanzig Sprachen – darunter auch Arabisch, Vietnamesisch, Türkisch und Nepali. Freiwillige Vorlesepatinnen mussten keinen einzigen Abend absagen; wegen des großen Andrangs wurden die Termine sogar verdoppelt.',
                marks: [
                  ['standen zunächst nur fünf europäische Schulsprachen im Regal', 'trap'],
                  ['Inzwischen umfasst der Bestand jedoch über zwanzig Sprachen – darunter auch Arabisch, Vietnamesisch, Türkisch und Nepali', 'answer'],
                  ['wegen des großen Andrangs wurden die Termine sogar verdoppelt', 'trap'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Am meisten überrascht hat die Bibliotheksleiterin aber eine Beobachtung an der Ausleihtheke: Während gedruckte Comics bei Jugendlichen ohnehin stark gefragt sind, nutzen vor allem viele Eltern die zweisprachigen Kinderbücher, um beim gemeinsamen Vorlesen ganz nebenbei ihr eigenes Deutsch zu verbessern.',
                marks: [
                  ['Am meisten überrascht hat die Bibliotheksleiterin', 'clue'],
                  ['gedruckte Comics bei Jugendlichen ohnehin stark gefragt sind', 'trap'],
                  ['nutzen vor allem viele Eltern die zweisprachigen Kinderbücher, um beim gemeinsamen Vorlesen ganz nebenbei ihr eigenes Deutsch zu verbessern', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Die Bibliothek verleiht bis heute ausschließlich Bücher in fünf europäischen Schulsprachen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Damals-vs.-Heute-Falle',
                  en: 'Past-vs.-now shift trap',
                  ne: 'पहिले र अहिलेको समय-फरक जाल',
                },
                evidence: 'Inzwischen umfasst der Bestand jedoch über zwanzig Sprachen – darunter auch Arabisch, Vietnamesisch, Türkisch und Nepali.',
                explain: {
                  en: 'Five European languages was only the starting point three years ago (“zunächst”). Today (“inzwischen”) it stocks over twenty languages.',
                  ne: 'पाँच युरोपेली भाषा त तीन वर्षअघिको सुरुवात मात्र थियो। अहिले (“inzwischen”) नेपालीलगायत २० भन्दा बढी भाषाका किताब छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was hat die Leiterin der Bibliothek am meisten erstaunt?',
                options: [
                  { key: 'a', label: 'a', text: 'Viele Eltern verbessern mithilfe der zweisprachigen Bücher ihr eigenes Deutsch.' },
                  { key: 'b', label: 'b', text: 'Jugendliche leihen kaum noch gedruckte Comics aus.' },
                  { key: 'c', label: 'c', text: 'Ehrenamtliche mussten viele Vorleseabende absagen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-fact trap',
                  ne: 'उल्टो तथ्यको जाल',
                },
                evidence: 'nutzen vor allem viele Eltern die zweisprachigen Kinderbücher, um beim gemeinsamen Vorlesen ganz nebenbei ihr eigenes Deutsch zu verbessern.',
                explain: {
                  en: 'Comics are in high demand and reading nights doubled, so b and c are opposites. Her surprise is parents learning German while reading aloud to their kids.',
                  ne: 'कमिक्सको माग धेरै छ र रिडिङ सेसन दोब्बर भयो, त्यसैले b र c उल्टो हुन्। आमाबाबुले बच्चासँग पढ्दै आफ्नै जर्मन सुधारेको देखेर उनी छक्क परिन्।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Sag mal, Lakshmi, trägst du etwa immer noch dicke Fachbücher im Rucksack mit dir herum? Ich dachte, du wärst komplett auf Hörbücher umgestiegen.',
                marks: [
                  ['komplett auf Hörbücher umgestiegen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Nur bei Romanen auf dem Weg in der Straßenbahn, Jonas! Sobald ich für ein Seminar lerne, brauche ich nach wie vor gedruckte Fachbücher, in denen ich am Rand Notizen machen und schnell zwischen Kapiteln hin- und herblättern kann. Aber was ist eigentlich aus deinem großen E-Book-Abo geworden?',
                marks: [
                  ['Nur bei Romanen auf dem Weg in der Straßenbahn', 'clue'],
                  ['brauche ich nach wie vor gedruckte Fachbücher', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Das habe ich letzte Woche tatsächlich gekündigt. Mein Lesegerät läuft noch einwandfrei, und der monatliche Preis war eigentlich völlig in Ordnung. Aber mir ist aufgefallen, dass ich bei tausenden Titeln ständig nach zehn Seiten abbreche und das nächste Buch anfange – am Ende habe ich monatelang keinen einzigen Roman mehr zu Ende gelesen.',
                marks: [
                  ['Mein Lesegerät läuft noch einwandfrei', 'trap'],
                  ['der monatliche Preis war eigentlich völlig in Ordnung', 'trap'],
                  ['ständig nach zehn Seiten abbreche und das nächste Buch anfange – am Ende habe ich monatelang keinen einzigen Roman mehr zu Ende gelesen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Für ihr Studium verwendet Lakshmi weiterhin gedruckte Fachbücher.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Kontext-Trennung (Freizeit vs. Studium)',
                  en: 'Context split (leisure vs. study)',
                  ne: 'सन्दर्भ छुट्याउने (मनोरञ्जन बनाम पढाइ)',
                },
                evidence: 'Sobald ich für ein Seminar lerne, brauche ich nach wie vor gedruckte Fachbücher',
                explain: {
                  en: 'Lakshmi listens to novels as audiobooks on the tram, but clearly states she still relies on printed textbooks for seminar study.',
                  ne: 'Lakshmi ले बाटोमा उपन्यास मात्र अडियोबुकमा सुन्छिन्, तर सेमिनारको पढाइका लागि अझै पनि छापिएका किताब नै चलाउँछिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum hat Jonas sein E-Book-Abonnement gekündigt?',
                options: [
                  { key: 'a', label: 'a', text: 'Sein digitales Lesegerät funktioniert nicht mehr richtig.' },
                  { key: 'b', label: 'b', text: 'Die monatliche Gebühr ist ihm zu teuer geworden.' },
                  { key: 'c', label: 'c', text: 'Er hat durch die riesige Auswahl kaum noch ein Buch beendet.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgeschlossene-Gründe-Falle',
                  en: 'Eliminated-causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'dass ich bei tausenden Titeln ständig nach zehn Seiten abbreche und das nächste Buch anfange – am Ende habe ich monatelang keinen einzigen Roman mehr zu Ende gelesen.',
                explain: {
                  en: 'Jonas explicitly clears his device (“läuft einwandfrei”) and the fee (“völlig in Ordnung”). Too much choice made him quit books after ten pages.',
                  ne: 'Jonas को डिभाइस ठीक छ र शुल्क पनि ठीकै थियो। हजारौँ किताब देखेर १० पानामै छाड्दै अर्को सुरु गर्ने बानीले उनले एउटा पनि उपन्यास सक्न छाडे।',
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
                de: 'Zum Schluss noch ein Veranstaltungstipp für Jugendliche zwischen vierzehn und achtzehn Jahren: Das Medienzentrum lädt am kommenden Samstag zur offenen Jugendmedien-Werkstatt ein. Projektleiterin Vera Lindemann erklärt, was die Teilnehmenden erwartet.',
                marks: [
                  ['Jugendmedien-Werkstatt', 'clue'],
                ],
              },
              {
                speaker: 'Frau Lindemann',
                gender: 'female',
                de: 'Viele Jugendliche glauben, man brauche für unseren Workshop teure Kameras oder ein eigenes Schnittprogramm. Das stimmt natürlich nicht: Sämtliche Tablets, Mikrofone und Stative stellen wir vor Ort kostenlos bereit, man muss nur Neugier mitbringen.',
                marks: [
                  ['brauche für unseren Workshop teure Kameras oder ein eigenes Schnittprogramm', 'trap'],
                  ['Sämtliche Tablets, Mikrofone und Stative stellen wir vor Ort kostenlos bereit', 'answer'],
                ],
              },
              {
                speaker: 'Frau Lindemann',
                gender: 'female',
                de: 'Während es im letzten Jahr noch um das Layout einer gedruckten Schülerzeitung ging, dreht sich am Samstagnachmittag alles um den kritischen Umgang mit Nachrichten-Feeds. Statt viraler Tanzclips üben wir ganz praktisch, wie man manipulierte Schlagzeilen und mit künstlicher Intelligenz erzeugte Bilder zuverlässig entlarvt.',
                marks: [
                  ['im letzten Jahr noch um das Layout einer gedruckten Schülerzeitung', 'trap'],
                  ['Statt viraler Tanzclips', 'trap'],
                  ['wie man manipulierte Schlagzeilen und mit künstlicher Intelligenz erzeugte Bilder zuverlässig entlarvt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Teilnehmende der Jugendmedien-Werkstatt müssen ihre eigene Kameraausrüstung mitbringen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Mythos-Widerlegung-Falle',
                  en: 'Debunked-assumption trap',
                  ne: 'भ्रम खण्डनको जाल',
                },
                evidence: 'Sämtliche Tablets, Mikrofone und Stative stellen wir vor Ort kostenlos bereit',
                explain: {
                  en: 'She mentions bringing expensive cameras only to debunk it (“Das stimmt natürlich nicht”) — all devices are supplied free on site.',
                  ne: 'महँगो क्यामेरा चाहिन्छ भन्ने कुरा भ्रम मात्र हो भनेर उनले काटेकी छन् — सबै ट्याबलेट र माइक त्यहीँ नि:शुल्क दिइन्छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Worum geht es im Workshop am Samstagnachmittag hauptsächlich?',
                options: [
                  { key: 'a', label: 'a', text: 'Um das Drehen möglichst erfolgreicher Tanzvideos.' },
                  { key: 'b', label: 'b', text: 'Um das Erkennen verfälschter Meldungen und künstlicher Bilder.' },
                  { key: 'c', label: 'c', text: 'Um die Gestaltung einer gedruckten Schülerzeitung.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Vorjahres- & Kontrast-Falle',
                  en: 'Last-year & contrast trap',
                  ne: 'पोहोरको विषय र विपरीत शब्दको जाल',
                },
                evidence: 'üben wir ganz praktisch, wie man manipulierte Schlagzeilen und mit künstlicher Intelligenz erzeugte Bilder zuverlässig entlarvt.',
                explain: {
                  en: 'The printed school newspaper was last year (“im letzten Jahr”), and dance clips are ruled out (“Statt viraler Tanzclips”). This Saturday focuses on spotting fake headlines and AI images.',
                  ne: 'छापिएको पत्रिका पोहोरको विषय थियो र डान्स क्लिप हुँदैन (“Statt”)। यसपालि नक्कली हेडलाइन र AI बाट बनाइएका तस्बिर चिन्ने अभ्यास हुन्छ।',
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
          'Sie hören im Radio ein Interview mit dem Museumsdirektor Dr. Martin Hofstetter über kostenlosen Eintritt in staatliche Museen. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange lief das Modellprojekt zum freien Museumseintritt in der Stadt bereits?',
          options: [
            { key: 'a', label: 'a', text: 'Seit sechs Monaten.' },
            { key: 'b', label: 'b', text: 'Seit zwei Jahren.' },
            { key: 'c', label: 'c', text: 'Seit fünf Jahren.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Interview',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Willkommen bei „Kultur im Gespräch“. Mein Gast heute ist Dr. Martin Hofstetter, Direktor der Städtischen Kunstsammlungen. Vor genau zwei Jahren hat Ihre Stadt den Eintritt für Dauerausstellungen abgeschafft. Was hat eigentlich den Ausschlag für dieses Experiment gegeben – etwa volle Stadtkassen?',
                marks: [
                  ['Vor genau zwei Jahren', 'clue'],
                  ['volle Stadtkassen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Hofstetter',
                gender: 'male',
                de: 'Schön wär’s, aber von prall gefüllten Kassen kann keine Rede sein, und auch eine Vorgabe aus Brüssel gab es nicht. Den Anstoß gab eine repräsentative Umfrage unter unseren Bürgerinnen und Bürgern: Fast siebzig Prozent der Familien mit geringerem Einkommen gaben an, dass die Eintrittspreise die größte Hürde für einen Museumsbesuch seien. Da wussten wir, dass wir etwas ändern müssen.',
                marks: [
                  ['von prall gefüllten Kassen kann keine Rede sein', 'trap'],
                  ['Vorgabe aus Brüssel gab es nicht', 'trap'],
                  ['Fast siebzig Prozent der Familien mit geringerem Einkommen gaben an, dass die Eintrittspreise die größte Hürde für einen Museumsbesuch seien', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Und wie hat sich das Verhalten des Publikums im ersten Jahr verändert? Kommen nun vor allem größere Reisegruppen, die stundenlang durch die Säle ziehen?',
                marks: [
                  ['größere Reisegruppen, die stundenlang durch die Säle ziehen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Hofstetter',
                gender: 'male',
                de: 'Ganz im Gegenteil – das hat selbst unsere erfahrensten Kuratorinnen verblüfft. Die durchschnittliche Verweildauer pro Besuch ist sogar gesunken. Statt sich an einem Nachmittag erschöpft durch vier Stockwerke zu quälen, schauen viele Menschen jetzt einfach dreißig Minuten in der Mittagspause für drei Gemälde vorbei und kommen dafür im selben Monat mehrfach wieder.',
                marks: [
                  ['Die durchschnittliche Verweildauer pro Besuch ist sogar gesunken', 'clue'],
                  ['schauen viele Menschen jetzt einfach dreißig Minuten in der Mittagspause für drei Gemälde vorbei und kommen dafür im selben Monat mehrfach wieder', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Klingt großartig, aber unter Ihren Kolleginnen und Kollegen aus anderen Häusern gibt es heftige Kritik. Manche befürchten Vandalismus oder leere Kassen im Museumsshop. Teilen Sie diese Sorgen?',
                marks: [
                  ['Vandalismus oder leere Kassen im Museumsshop', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Hofstetter',
                gender: 'male',
                de: 'Beschädigungen an Kunstwerken haben wir überhaupt nicht erlebt, und unser Buchladen setzt sogar mehr um als früher. Einen Einwand nehme ich allerdings sehr ernst: Wenn sich die Besucherzahlen nahezu verdoppeln, steigen die laufenden Ausgaben für zusätzliches Aufsichtspersonal, häufigere Reinigung und eine stabile Klimatisierung der empfindlichen Räume erheblich an. Diese Folgekosten darf die Politik nicht übersehen.',
                marks: [
                  ['Beschädigungen an Kunstwerken haben wir überhaupt nicht erlebt', 'trap'],
                  ['unser Buchladen setzt sogar mehr um als früher', 'trap'],
                  ['steigen die laufenden Ausgaben für zusätzliches Aufsichtspersonal, häufigere Reinigung und eine stabile Klimatisierung der empfindlichen Räume erheblich an', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Deshalb schlagen Sie vor, dass große internationale Touristengruppen künftig weiterhin einen kleinen Beitrag zahlen sollen. Widerspricht das nicht der Idee von Kultur für alle?',
                marks: [
                  ['internationale Touristengruppen', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Hofstetter',
                gender: 'male',
                de: 'Ich finde diese Unterscheidung ausgesprochen fair. Die Bewohnerinnen und Bewohner unserer Region finanzieren den Unterhalt der Museen ja bereits Monat für Monat über ihre Steuern mit. Kommerzielle Reiseveranstalter hingegen verdienen an Führungen durch unser Haus – da ist eine moderate Pauschale für Sonderausstellungen absolut zumutbar, ohne einzelne Privatbesucher auszugrenzen.',
                marks: [
                  ['Die Bewohnerinnen und Bewohner unserer Region finanzieren den Unterhalt der Museen ja bereits Monat für Monat über ihre Steuern mit', 'answer'],
                  ['eine moderate Pauschale für Sonderausstellungen absolut zumutbar', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Sie haben vorhin erwähnt, dass der freie Eintritt vor allem das jüngere Publikum verändert hat. Was genau beobachten Sie bei Studierenden und Auszubildenden?',
                marks: [
                  ['bei Studierenden und Auszubildenden', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Hofstetter',
                gender: 'male',
                de: 'Früher sahen wir Zwanzigjährige fast nur bei Pflichtexkursionen der Uni. Seit keine Eintrittskarte mehr nötig ist, entdecken junge Erwachsene unser Haus als offenen Treffpunkt: Sie sitzen nach Feierabend im Lichthof, besuchen spontane Abendgespräche und verabreden sich dort mit Freunden, fast wie in einem öffentlichen Wohnzimmer.',
                marks: [
                  ['Früher sahen wir Zwanzigjährige fast nur bei Pflichtexkursionen der Uni', 'trap'],
                  ['entdecken junge Erwachsene unser Haus als offenen Treffpunkt: Sie sitzen nach Feierabend im Lichthof, besuchen spontane Abendgespräche', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Zum Abschluss: Wie lässt sich dieses Modell langfristig finanzieren, wenn die öffentlichen Haushalte knapp bleiben?',
                marks: [
                  ['langfristig finanzieren', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Hofstetter',
                gender: 'male',
                de: 'Aus meiner Sicht braucht es eine kluge Mischung statt einer radikalen Lösung. Reines Sponsoring durch Großkonzerne macht Kultur zu abhängig, und die Rückkehr zu zwölf Euro Eintritt schließt wieder Menschen aus. Bewährt hat sich die Zweiteilung: Die ständige Sammlung bleibt für alle dauerhaft gratis, während wir über kostenpflichtige große Wechselausstellungen, das Museumscafé und den Buchshop stabile Eigeneinnahmen erzielen.',
                marks: [
                  ['Reines Sponsoring durch Großkonzerne macht Kultur zu abhängig', 'trap'],
                  ['Rückkehr zu zwölf Euro Eintritt schließt wieder Menschen aus', 'trap'],
                  ['Die ständige Sammlung bleibt für alle dauerhaft gratis, während wir über kostenpflichtige große Wechselausstellungen, das Museumscafé und den Buchshop stabile Eigeneinnahmen erzielen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was war der eigentliche Auslöser für den kostenlosen Museumseintritt?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein unerwarteter finanzieller Überschuss im städtischen Haushalt.' },
                  { key: 'b', label: 'b', text: 'Eine Befragung zu den Hürden für einkommensschwächere Familien.' },
                  { key: 'c', label: 'c', text: 'Eine neue Kulturrichtlinie der Europäischen Union.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinte-Ursachen-Falle',
                  en: 'Negated-causes trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Den Anstoß gab eine repräsentative Umfrage unter unseren Bürgerinnen und Bürgern: Fast siebzig Prozent der Familien mit geringerem Einkommen gaben an, dass die Eintrittspreise die größte Hürde für einen Museumsbesuch seien.',
                explain: {
                  en: 'He dismisses full city coffers and EU rules immediately; the real trigger was a citizen survey showing ticket prices kept lower-income families away.',
                  ne: 'सहरमा धेरै पैसा भएको र EU को नियम दुवैलाई उनले सिधै नकारे। मुख्य कारण कम आय भएका परिवारलाई टिकट भाउ बाधक बनेको देखाउने सर्वेक्षण थियो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wie hat sich das Besuchsverhalten im ersten Jahr verändert?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Gäste bleiben kürzer, kommen dafür aber häufiger vorbei.' },
                  { key: 'b', label: 'b', text: 'Die meisten Besucher verbringen einen ganzen Nachmittag in allen Stockwerken.' },
                  { key: 'c', label: 'c', text: 'Vor allem angemeldete Reisegruppen bestimmen das Bild in den Sälen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gegenteil-der-Erwartung-Falle',
                  en: 'Opposite-of-guess trap',
                  ne: 'अपेक्षाको उल्टो जाल',
                },
                evidence: 'Die durchschnittliche Verweildauer pro Besuch ist sogar gesunken. Statt sich an einem Nachmittag erschöpft durch vier Stockwerke zu quälen, schauen viele Menschen jetzt einfach dreißig Minuten in der Mittagspause für drei Gemälde vorbei und kommen dafür im selben Monat mehrfach wieder.',
                explain: {
                  en: 'Average stay length actually dropped: people drop in for 30 minutes at lunch and return multiple times in the same month.',
                  ne: 'मान्छे पहिलाजस्तो घण्टौँ बस्नुको सट्टा लन्च ब्रेकमा ३० मिनेट मात्र छिर्छन्, तर एउटै महिनामा धेरै पटक फर्केर आउँछन्।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welches Problem infolge des freien Eintritts nimmt Dr. Hofstetter ernst?',
                options: [
                  { key: 'a', label: 'a', text: 'Zunehmende Beschädigungen an den ausgestellten Werken.' },
                  { key: 'b', label: 'b', text: 'Sinkende Einnahmen im angeschlossenen Museumsshop.' },
                  { key: 'c', label: 'c', text: 'Höhere laufende Kosten für Personal, Reinigung und Raumklima.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Widerlegte-Sorgen-Falle',
                  en: 'Dismissed-worries trap',
                  ne: 'खण्डन गरिएका चिन्ताको जाल',
                },
                evidence: 'steigen die laufenden Ausgaben für zusätzliches Aufsichtspersonal, häufigere Reinigung und eine stabile Klimatisierung der empfindlichen Räume erheblich an.',
                explain: {
                  en: 'There was zero vandalism and bookshop sales rose; the serious burden is higher ongoing spending on guards, cleaning, and climate control.',
                  ne: 'कलाकृतिमा कुनै नोक्सानी भएन र किताब पसलको बिक्री झन् बढ्यो। उनको वास्तविक चिन्ता गार्ड, सरसफाइ र तापक्रम नियन्त्रणको बढ्दो खर्च हो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie begründet Dr. Hofstetter einen Kostenbeitrag für kommerzielle Reisegruppen?',
                options: [
                  { key: 'a', label: 'a', text: 'Reisegruppen blockieren oft die kleineren Ausstellungsräume.' },
                  { key: 'b', label: 'b', text: 'Einheimische zahlen das Museum bereits über ihre Steuern mit.' },
                  { key: 'c', label: 'c', text: 'Ausländische Gäste interessieren sich vor allem für Sonderausstellungen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Eigene-Begründung-Falle',
                  en: 'Stated-rationale trap',
                  ne: 'स्पष्ट तर्क चिन्ने प्रश्न',
                },
                evidence: 'Die Bewohnerinnen und Bewohner unserer Region finanzieren den Unterhalt der Museen ja bereits Monat für Monat über ihre Steuern mit.',
                explain: {
                  en: 'He points out that local residents already fund the museums monthly through taxes, whereas commercial tour operators profit from guided tours.',
                  ne: 'स्थानीय बासिन्दाले त हरेक महिना करमार्फत म्युजियम चलाउन पैसा तिरिरहेका छन्, जबकि टुर कम्पनीले यहाँबाट नाफा कमाउँछन्।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was beobachtet Dr. Hofstetter seit der Reform bei jungen Erwachsenen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie nutzen das Museum als offenen Ort für Begegnungen und Gespräche.' },
                  { key: 'b', label: 'b', text: 'Sie erscheinen fast ausschließlich im Rahmen von Pflichtseminaren.' },
                  { key: 'c', label: 'c', text: 'Sie melden sich häufiger als freiwillige Aufsichtskräfte.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Früher-vs.-Seitdem-Falle',
                  en: 'Before-vs.-after trap',
                  ne: 'पहिले र अहिलेको फरक जाल',
                },
                evidence: 'Seit keine Eintrittskarte mehr nötig ist, entdecken junge Erwachsene unser Haus als offenen Treffpunkt: Sie sitzen nach Feierabend im Lichthof, besuchen spontane Abendgespräche',
                explain: {
                  en: 'Mandatory uni excursions were the old pattern (“Früher”). Now young adults treat the museum atrium and evening talks as a social meeting space.',
                  ne: 'पहिले (“Früher”) कलेजको अनिवार्य भ्रमणमा मात्र आउँथे; अहिले साँझपख साथीभाइ भेट्ने र कार्यक्रममा सहभागी हुने खुला ठाउँका रूपमा आउँछन्।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welches Finanzierungsmodell schlägt der Direktor für die Zukunft vor?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine vollständige Finanzierung durch private Großsponsoren.' },
                  { key: 'b', label: 'b', text: 'Die schrittweise Rückkehr zu regulären Eintrittspreisen für alle.' },
                  { key: 'c', label: 'c', text: 'Freier Zugang zur Dauerausstellung kombiniert mit bezahlten Sonderausstellungen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Extreme-Falle',
                  en: 'Rejected-extremes trap',
                  ne: 'अस्वीकार गरिएका अतिवादी विकल्पको जाल',
                },
                evidence: 'Die ständige Sammlung bleibt für alle dauerhaft gratis, während wir über kostenpflichtige große Wechselausstellungen, das Museumscafé und den Buchshop stabile Eigeneinnahmen erzielen.',
                explain: {
                  en: 'He rejects relying purely on corporate sponsors (too dependent) and returning to €12 tickets (excludes people), backing free permanent galleries plus paid special shows and café/shop income.',
                  ne: 'उनले ठूला कम्पनीको भर पर्नु र फेरि १२ युरो टिकट लगाउनु दुवै अस्वीकार गर्दै स्थायी प्रदर्शनी नि:शुल्क र विशेष प्रदर्शनी तथा क्याफेबाट आम्दानी गर्ने मिश्रित मोडल सुझाउँछन्।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Mehrsprachigkeit im Alltag und in der Schule“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: der Moderator (a), Prof. Dr. Sabine Kästner (b) oder der Schulleiter Kenan Yılmaz (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer begrüßt die Gäste zur Diskussion über gelebte Mehrsprachigkeit?',
          options: [
            { key: 'a', label: 'a', text: 'Moderator (Herr Baumann)' },
            { key: 'b', label: 'b', text: 'Prof. Dr. Sabine Kästner (Sprachwissenschaftlerin)' },
            { key: 'c', label: 'c', text: 'Kenan Yılmaz (Schulleiter)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderator (Herr Baumann)',
                gender: 'male',
                de: 'Guten Abend zu unserer Diskussionsrunde „Sprache macht Zukunft“. Bei mir im Studio sind die Sprachwissenschaftlerin Prof. Dr. Sabine Kästner und Kenan Yılmaz, Leiter einer großen Gesamtschule. Herr Yılmaz, viele Eltern sorgen sich noch immer, dass zwei Familiensprachen Kinder im Fach Deutsch überfordern. Was erleben Sie in der Praxis?',
                marks: [
                  ['zwei Familiensprachen Kinder im Fach Deutsch überfordern', 'trap'],
                ],
              },
              {
                speaker: 'Kenan Yılmaz (Schulleiter)',
                gender: 'male',
                de: 'Diese Befürchtung begegnet mir bei fast jedem Elternabend, aber unsere Schuldaten bestätigen sie schlicht nicht. Wenn ein Kind zu Hause sicher Türkisch, Polnisch oder Nepali spricht, bremst das die Entwicklung im Deutschen überhaupt nicht – im Gegenteil: Kinder mit stabilem Wortschatz in ihrer Erstsprache erschließen sich grammatische Muster im Deutschen oft sogar zügiger.',
                marks: [
                  ['bremst das die Entwicklung im Deutschen überhaupt nicht', 'answer'],
                  ['erschließen sich grammatische Muster im Deutschen oft sogar zügiger', 'clue'],
                ],
              },
              {
                speaker: 'Moderator (Herr Baumann)',
                gender: 'male',
                de: 'Das klingt ermutigend, obwohl es früher ganz anders lief. Ich erinnere mich noch sehr genau an meine eigene Grundschulzeit in den Neunzigern: Da habe ich mich geschämt, wenn meine Mutter auf dem Schulhof Kroatisch mit mir sprach, und habe meine Familiensprache im Unterricht komplett verschwiegen, um bloß nicht aufzufallen.',
                marks: [
                  ['Ich erinnere mich noch sehr genau an meine eigene Grundschulzeit', 'clue'],
                  ['habe meine Familiensprache im Unterricht komplett verschwiegen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Sabine Kästner',
                gender: 'female',
                de: 'Genau solche Erfahrungen zeigen, wie wichtig Wertschätzung ist, Herr Baumann. Trotzdem warne ich vor überstürzten Reformen von oben. Bevor Kultusministerien neue mehrsprachige Lehrpläne vorschreiben, müssen die Lehrkräfte erst einmal gründlich fortgebildet werden. Viele Kolleginnen und Kollegen stehen vor Klassen mit zehn Erstsprachen und wurden im Studium kein einziges Semester darauf vorbereitet.',
                marks: [
                  ['Bevor Kultusministerien neue mehrsprachige Lehrpläne vorschreiben, müssen die Lehrkräfte erst einmal gründlich fortgebildet werden', 'answer'],
                ],
              },
              {
                speaker: 'Kenan Yılmaz (Schulleiter)',
                gender: 'male',
                de: 'Da stimme ich Ihnen zu, Fortbildung ist wichtig – aber wir sollten nicht jahrelang auf perfekte Ministeriumskonzepte warten. Bei uns an der Schule funktioniert etwas viel Einfacheres wunderbar: Wir laden regelmäßig mehrsprachige Eltern und Großeltern ein, in Projektstunden gemeinsam zweisprachige Geschichten vorzulesen. Die Kinder platzen vor Stolz, wenn ihre Sprache plötzlich im Klassenzimmer zählt.',
                marks: [
                  ['Fortbildung ist wichtig', 'trap'],
                  ['Wir laden regelmäßig mehrsprachige Eltern und Großeltern ein, in Projektstunden gemeinsam zweisprachige Geschichten vorzulesen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Herr Baumann)',
                gender: 'male',
                de: 'Und wie blicken Sie auf den klassischen Fremdsprachenunterricht, also Englisch ab der ersten Klasse? Manche Bundesländer diskutieren ja wieder strengere Leistungsnachweise schon in der Grundschule.',
                marks: [
                  ['Englisch ab der ersten Klasse', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Sabine Kästner',
                gender: 'female',
                de: 'Davon halte ich gar nichts. Kinder lernen spielerisch über Lieder, Geschichten und Neugier. Sobald wir Englisch schon in der ersten oder zweiten Klasse mit strikten Noten und Vokabeltests verknüpfen, erzeugen wir unnötige Sprechangst und ersticken genau jene Freude, die langfristig zum Spracherfolg führt.',
                marks: [
                  ['Davon halte ich gar nichts', 'clue'],
                  ['Sobald wir Englisch schon in der ersten oder zweiten Klasse mit strikten Noten und Vokabeltests verknüpfen, erzeugen wir unnötige Sprechangst', 'answer'],
                ],
              },
              {
                speaker: 'Kenan Yılmaz (Schulleiter)',
                gender: 'male',
                de: 'Für die ersten beiden Jahre sehe ich das ähnlich, auch wenn wir ab der vierten Klasse natürlich verlässliche Rückmeldungen brauchen, um den Übergang aufs Gymnasium fair zu begleiten.',
                marks: [
                  ['Für die ersten beiden Jahre sehe ich das ähnlich', 'trap'],
                ],
              },
              {
                speaker: 'Moderator (Herr Baumann)',
                gender: 'male',
                de: 'Was in dieser Debatte oft untergeht, ist übrigens die wirtschaftliche Seite. Ich habe vor der Sendung aktuelle Zahlen der Handelskammer gesichtet: Mittelständische Betriebe suchen inzwischen ganz gezielt nach Bewerberinnen und Bewerbern, die neben Deutsch und Englisch eine weitere, seltenere Sprachkombination mitbringen – gerade für internationale Lieferketten und Kundenkontakte.',
                marks: [
                  ['Mittelständische Betriebe suchen inzwischen ganz gezielt nach Bewerberinnen und Bewerbern, die neben Deutsch und Englisch eine weitere, seltenere Sprachkombination mitbringen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Sabine Kästner',
                gender: 'female',
                de: 'Und genau deshalb ist jede gelebte Familiensprache ein echter Schatz – vorausgesetzt, Schulen und Gesellschaft begreifen sie endlich als Kompetenz und nicht als Defizit.',
                marks: [
                  ['als Kompetenz und nicht als Defizit', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer widerspricht der Sorge, dass Familiensprachen Kinder beim Deutschlernen ausbremsen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Baumann)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Sabine Kästner (Sprachwissenschaftlerin)' },
                  { key: 'c', label: 'c', text: 'Kenan Yılmaz (Schulleiter)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Expertenrolle-Falle',
                  en: 'Expected-expert swap trap',
                  ne: 'पेशा हेरेर अन्दाज गर्ने जाल',
                },
                evidence: 'Wenn ein Kind zu Hause sicher Türkisch, Polnisch oder Nepali spricht, bremst das die Entwicklung im Deutschen überhaupt nicht',
                explain: {
                  en: 'You might guess the linguistics professor, but school principal Kenan Yılmaz cites his own school data to refute this worry.',
                  ne: 'भाषाविज्ञले भनिन् जस्तो लाग्न सक्छ, तर प्रधानाध्यापक Kenan Yılmaz आफैँले स्कुलको डाटा देखाएर यो डर गलत भएको बताउँछन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer berichtet, die eigene Familiensprache in der Kindheit in der Schule versteckt zu haben?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Baumann)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Sabine Kästner (Sprachwissenschaftlerin)' },
                  { key: 'c', label: 'c', text: 'Kenan Yılmaz (Schulleiter)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderator-Überraschung',
                  en: 'Unexpected-host personal story',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'Ich erinnere mich noch sehr genau an meine eigene Grundschulzeit in den Neunzigern: Da habe ich mich geschämt ... und habe meine Familiensprache im Unterricht komplett verschwiegen',
                explain: {
                  en: 'Surprisingly, the host (Herr Baumann) shares his own childhood memory of hiding Croatian at primary school.',
                  ne: 'अचम्मको कुरा, कार्यक्रम प्रस्तोता Herr Baumann आफैँले सानोमा स्कुलमा क्रोएसियन भाषा लुकाएको अनुभव सुनाउँछन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer verlangt eine bessere Weiterbildung der Lehrkräfte vor neuen Sprachprogrammen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Baumann)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Sabine Kästner (Sprachwissenschaftlerin)' },
                  { key: 'c', label: 'c', text: 'Kenan Yılmaz (Schulleiter)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Agreement vs. originator trap',
                  ne: 'सहमति जनाउने र मूल विचार राख्ने छुट्याउने जाल',
                },
                evidence: 'Bevor Kultusministerien neue mehrsprachige Lehrpläne vorschreiben, müssen die Lehrkräfte erst einmal gründlich fortgebildet werden.',
                explain: {
                  en: 'Although the principal agrees briefly, it is Prof. Kästner who demands thorough teacher training before ministries roll out new curricula.',
                  ne: 'प्रधानाध्यापकले सहमति त जनाउँछन्, तर नयाँ पाठ्यक्रम अघि शिक्षकलाई तालिम दिनुपर्छ भन्ने मुख्य माग Prof. Kästner को हो।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer spricht sich gegen strenge Englisch-Benotung schon zu Beginn der Grundschule aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Baumann)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Sabine Kästner (Sprachwissenschaftlerin)' },
                  { key: 'c', label: 'c', text: 'Kenan Yılmaz (Schulleiter)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Frage-vs.-Meinung-Falle',
                  en: 'Topic-introducer vs. stance-holder trap',
                  ne: 'प्रश्न सोध्ने र विचार राख्ने छुट्याउने जाल',
                },
                evidence: 'Davon halte ich gar nichts. ... Sobald wir Englisch schon in der ersten oder zweiten Klasse mit strikten Noten und Vokabeltests verknüpfen, erzeugen wir unnötige Sprechangst',
                explain: {
                  en: 'The host only raises the question. Prof. Kästner firmly rejects early grading because it creates fear of speaking.',
                  ne: 'प्रस्तोताले प्रश्न मात्र उठाएका हुन्। Prof. Kästner ले सुरुमै कडा नम्बर दिँदा बोल्ने डर बढ्छ भन्दै विरोध गर्छिन्।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer bindet mehrsprachige Familienangehörige aktiv in Vorleseaktionen ein?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Baumann)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Sabine Kästner (Sprachwissenschaftlerin)' },
                  { key: 'c', label: 'c', text: 'Kenan Yılmaz (Schulleiter)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Praxis-Beispiel-Zuordnung',
                  en: 'School-practice attribution',
                  ne: 'व्यावहारिक उदाहरण चिन्ने प्रश्न',
                },
                evidence: 'Wir laden regelmäßig mehrsprachige Eltern und Großeltern ein, in Projektstunden gemeinsam zweisprachige Geschichten vorzulesen.',
                explain: {
                  en: 'Principal Kenan Yılmaz describes inviting multilingual parents and grandparents to read bilingual stories in project lessons.',
                  ne: 'प्रधानाध्यापक Kenan Yılmaz ले आमाबाबु र हजुरबुबा-हजुरआमालाई कक्षामा दुई भाषाका कथा सुनाउन बोलाउने अभ्यास बताउँछन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer betont das wachsende Interesse von Firmen an seltenen Sprachkombinationen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator (Herr Baumann)' },
                  { key: 'b', label: 'b', text: 'Prof. Dr. Sabine Kästner (Sprachwissenschaftlerin)' },
                  { key: 'c', label: 'c', text: 'Kenan Yılmaz (Schulleiter)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Stimme-Falle',
                  en: 'Late-turn attribution trap',
                  ne: 'अन्तिमतिरको पालो छुटाउने जाल',
                },
                evidence: 'Mittelständische Betriebe suchen inzwischen ganz gezielt nach Bewerberinnen und Bewerbern, die neben Deutsch und Englisch eine weitere, seltenere Sprachkombination mitbringen',
                explain: {
                  en: 'Near the end of the discussion, the host brings in chamber-of-commerce data showing mid-sized firms actively look for rare language combinations.',
                  ne: 'छलफलको अन्त्यतिर प्रस्तोता आफैँले वाणिज्य संघको तथ्यांक दिँदै कम्पनीहरूले दुर्लभ भाषा संयोजन जान्ने उम्मेदवार खोज्ने गरेको बताउँछन्।',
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
          'Sie hören einen Vortrag des Medien- und Bildungsforschers Prof. Dr. Henrik Lindner über kurze Videos, Podcasts und das Leseverhalten junger Menschen. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Vor welchem Publikum hält Prof. Dr. Lindner seinen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Vor Grundschülerinnen und Grundschülern.' },
            { key: 'b', label: 'b', text: 'Bei einer Tagung für Bildung und Medienkultur.' },
            { key: 'c', label: 'c', text: 'Auf einer Buchmesse für Kinderbuchverlage.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Lindner',
                gender: 'male',
                de: 'Sehr geehrte Damen und Herren, herzlich willkommen zu meinem Beitrag auf dieser Tagung für Bildung und Medienkultur. Gleich zu Beginn möchte ich eine weit verbreitete Klage zurechtrücken: Es stimmt keineswegs, dass Jugendliche heute insgesamt weniger Text lesen als die Generation vor dreißig Jahren.',
                marks: [
                  ['Tagung für Bildung und Medienkultur', 'clue'],
                  ['Es stimmt keineswegs, dass Jugendliche heute insgesamt weniger Text lesen', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindner',
                gender: 'male',
                de: 'Im Gegenteil: Über Chatnachrichten, Foren und Bildunterschriften nehmen junge Menschen täglich tausende Wörter auf. Was jedoch dramatisch zurückgegangen ist, ist das zusammenhängende, konzentrierte Lesen längerer Texte über zwanzig oder dreißig Minuten am Stück.',
                marks: [
                  ['nehmen junge Menschen täglich tausende Wörter auf', 'clue'],
                  ['dramatisch zurückgegangen ist, ist das zusammenhängende, konzentrierte Lesen längerer Texte', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindner',
                gender: 'male',
                de: 'Ein wichtiger Grund dafür ist der Boom kurzer Erklärvideos, die komplexe Themen aus Geschichte oder Physik in dreißig Sekunden zusammenfassen. Solche Clips wecken zwar Interesse, erzeugen im Gehirn aber oft eine tückische Illusion des Verstehens: Beim zügigen Weiterscrollen fühlt man sich bestens informiert, kann aber eine Stunde später kaum noch erklären, wie die Argumente eigentlich zusammenhängen.',
                marks: [
                  ['wecken zwar Interesse', 'trap'],
                  ['erzeugen im Gehirn aber oft eine tückische Illusion des Verstehens', 'answer'],
                  ['kann aber eine Stunde später kaum noch erklären, wie die Argumente eigentlich zusammenhängen', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindner',
                gender: 'male',
                de: 'Deutlich günstiger schneiden in unseren Untersuchungen ausführliche Wissens- und Erzählpodcasts ab. Obwohl sie ebenfalls digital genutzt werden, trainieren sie wieder die Geduld, einem vierzigminütigen Gedankengang ohne ständige visuelle Ablenkung zu folgen – eine Fähigkeit, die gerade für Sprachlernende und Studierende enorm wertvoll ist.',
                marks: [
                  ['ausführliche Wissens- und Erzählpodcasts', 'clue'],
                  ['trainieren sie wieder die Geduld, einem vierzigminütigen Gedankengang ohne ständige visuelle Ablenkung zu folgen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindner',
                gender: 'male',
                de: 'Einen spannenden Vergleich zwischen Bildschirm und Papier lieferte zudem unsere Hamburger Hochschulstudie von 2024. Dabei lasen zwei Studierendengruppen denselben wissenschaftlichen Aufsatz – einmal als PDF auf dem Tablet, einmal gedruckt. Zwar erkannten beide Gruppen einzelne Fakten ähnlich gut, doch beim Nachzeichnen der logischen Argumentationskette schnitt die Papiergruppe signifikant besser ab.',
                marks: [
                  ['erkannten beide Gruppen einzelne Fakten ähnlich gut', 'trap'],
                  ['beim Nachzeichnen der logischen Argumentationskette schnitt die Papiergruppe signifikant besser ab', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindner',
                gender: 'male',
                de: 'Was folgt daraus für Schulen und Hochschulen? Viele Bildungseinrichtungen begehen derzeit denselben Fehler: Sie investieren hohe Summen in Klassensätze neuer Tablets, ohne gleichzeitig ihre Unterrichtsmethoden anzupassen oder kritisches Quellenprüfen systematisch zu üben. Reine Geräteausstattung macht noch keinen guten Unterricht.',
                marks: [
                  ['investieren hohe Summen in Klassensätze neuer Tablets, ohne gleichzeitig ihre Unterrichtsmethoden anzupassen oder kritisches Quellenprüfen systematisch zu üben', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindner',
                gender: 'male',
                de: 'Trotz aller Sorgen gibt es auch ermutigende Gegenbewegungen mitten in den sozialen Netzwerken. Online-Lesekreise und Buchempfehlungen unter dem Schlagwort „BookTok“ mögen manchen Kritikern oberflächlich erscheinen. Die Verkaufszahlen belegen jedoch klar, dass genau diese Kanäle tausende Jugendliche wieder in Buchhandlungen und zu dicken Romanen zurückführen.',
                marks: [
                  ['mögen manchen Kritikern oberflächlich erscheinen', 'trap'],
                  ['dass genau diese Kanäle tausende Jugendliche wieder in Buchhandlungen und zu dicken Romanen zurückführen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindner',
                gender: 'male',
                de: 'Für Studierende, die vor wichtigen Prüfungen stehen, empfehle ich daher eine ganz einfache, alltagstaugliche Übung: Statt stundenlang nebenbei am Bildschirm zu sitzen, sollte man täglich zwei Blöcke von fünfundzwanzig Minuten komplett ohne Smartphone im Raum lesen und anschließend die Kernpunkte kurz handschriftlich zusammenfassen.',
                marks: [
                  ['zwei Blöcke von fünfundzwanzig Minuten komplett ohne Smartphone im Raum lesen und anschließend die Kernpunkte kurz handschriftlich zusammenfassen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lindner',
                gender: 'male',
                de: 'Ein generelles Verbot digitaler Medien wäre also völlig weltfremd. Entscheidend ist nicht ein Kampf zwischen Buch und Bildschirm, sondern eine Bildung, die jungen Menschen bewusst beibringt, wann schnelles Suchen sinnvoll ist und wann bewusstes Entschleunigen notwendig wird. Vielen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['Ein generelles Verbot digitaler Medien wäre also völlig weltfremd', 'trap'],
                  ['eine Bildung, die jungen Menschen bewusst beibringt, wann schnelles Suchen sinnvoll ist und wann bewusstes Entschleunigen notwendig wird', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Was stellt Prof. Dr. Lindner zu Beginn über das Leseverhalten Jugendlicher richtig?',
                options: [
                  { key: 'a', label: 'a', text: 'Jugendliche lesen heute insgesamt kaum noch geschriebene Wörter.' },
                  { key: 'b', label: 'b', text: 'Vor allem das ausdauernde Lesen längerer Texte hat stark abgenommen.' },
                  { key: 'c', label: 'c', text: 'Die Generation vor dreißig Jahren las deutlich häufiger in Foren.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Differenzierungs-Falle',
                  en: 'Nuance-distinction trap',
                  ne: 'सूक्ष्म फरक छुट्याउने जाल',
                },
                evidence: 'Was jedoch dramatisch zurückgegangen ist, ist das zusammenhängende, konzentrierte Lesen längerer Texte über zwanzig oder dreißig Minuten am Stück.',
                explain: {
                  en: 'He rejects the claim that teens read fewer words overall (they read thousands via chats). What dropped sharply is sustained reading of longer texts.',
                  ne: 'अहिलेका युवा कम शब्द पढ्छन् भन्ने कुरा उनले काटे। घटेको कुरा चाहिँ २०-३० मिनेट लगातार लामो पाठ एकाग्र भएर पढ्ने बानी हो।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Welches Risiko sieht der Referent bei sehr kurzen Lernvideos?',
                options: [
                  { key: 'a', label: 'a', text: 'Zuschauer glauben etwas verstanden zu haben, behalten aber kaum Zusammenhänge.' },
                  { key: 'b', label: 'b', text: 'Die Videos wecken bei Schülerinnen und Schülern keinerlei Interesse.' },
                  { key: 'c', label: 'c', text: 'Sie enthalten in Geschichte und Physik meistens falsche Zahlen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zwar-aber-Falle',
                  en: 'Concession-contrast trap',
                  ne: '“zwar … aber” मोडको जाल',
                },
                evidence: 'erzeugen im Gehirn aber oft eine tückische Illusion des Verstehens: Beim zügigen Weiterscrollen fühlt man sich bestens informiert, kann aber eine Stunde später kaum noch erklären, wie die Argumente eigentlich zusammenhängen.',
                explain: {
                  en: 'Short clips do spark interest (“wecken zwar Interesse”), but create an illusion of understanding where viewers cannot recall how ideas connect.',
                  ne: 'छोटा भिडियोले रुचि त जगाउँछन्, तर बुझेजस्तो भ्रम (“Illusion des Verstehens”) दिन्छन् — एक घण्टापछि तर्क कसरी जोडिन्छ भन्न सकिँदैन।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Warum bewertet Prof. Dr. Lindner ausführliche Podcasts positiv?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie ersetzen gedruckte Lehrbücher vollständig.' },
                  { key: 'b', label: 'b', text: 'Sie liefern besonders eindrucksvolle visuelle Grafiken.' },
                  { key: 'c', label: 'c', text: 'Sie fördern die Geduld für längere Gedankengänge ohne Bildablenkung.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Sinn-Verdrehung-Falle',
                  en: 'Meaning-flip trap',
                  ne: 'अर्थ उल्ट्याउने जाल',
                },
                evidence: 'trainieren sie wieder die Geduld, einem vierzigminütigen Gedankengang ohne ständige visuelle Ablenkung zu folgen',
                explain: {
                  en: 'Podcasts have no visual distraction (killing b) and train patience to follow a 40-minute argument.',
                  ne: 'लामा पडकास्टमा दृश्यको अलमल हुँदैन र ४० मिनेटसम्म एउटै तर्क पछ्याउने धैर्य बढाउँछन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Was zeigte die Hamburger Hochschulstudie von 2024?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Tablet-Gruppe merkte sich einzelne Fakten deutlich schlechter.' },
                  { key: 'b', label: 'b', text: 'Beim Verstehen des logischen Aufbaus war die Papiergruppe überlegen.' },
                  { key: 'c', label: 'c', text: 'Studierende lehnten digitale PDF-Texte grundsätzlich ab.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Fakten-vs.-Struktur-Falle',
                  en: 'Facts-vs.-structure trap',
                  ne: 'तथ्य र संरचना बीचको जाल',
                },
                evidence: 'Zwar erkannten beide Gruppen einzelne Fakten ähnlich gut, doch beim Nachzeichnen der logischen Argumentationskette schnitt die Papiergruppe signifikant besser ab.',
                explain: {
                  en: 'Both groups recalled isolated facts equally well (ruling out a); paper readers clearly beat tablet readers on tracing the logical chain of arguments.',
                  ne: 'एक्लै तथ्य सम्झन दुवै समूह उस्तै थिए, तर तर्कको शृंखला (Argumentationskette) बुझ्नमा कागजमा पढ्ने समूह धेरै अगाडि देखियो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Welchen Fehler kritisiert der Forscher an vielen Schulen und Hochschulen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie kaufen neue Geräte, vernachlässigen aber passende Lehrmethoden.' },
                  { key: 'b', label: 'b', text: 'Sie geben zu wenig Geld für schnelle Internetverbindungen aus.' },
                  { key: 'c', label: 'c', text: 'Sie verbieten Studierenden den Einsatz eigener Notebooks.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Nicht-gesagt-Falle',
                  en: 'Plausible-invention trap',
                  ne: 'पाठमै नभएको अनुमानित जाल',
                },
                evidence: 'Sie investieren hohe Summen in Klassensätze neuer Tablets, ohne gleichzeitig ihre Unterrichtsmethoden anzupassen oder kritisches Quellenprüfen systematisch zu üben.',
                explain: {
                  en: 'He criticizes buying sets of tablets without updating teaching methods or training source verification.',
                  ne: 'स्कुल-कलेजले ट्याबलेट किन्न मात्र पैसा खर्च गर्छन् तर पढाउने तरिका बदल्दैनन् र स्रोत जाँच्न सिकाउँदैनन् भन्ने उनको आलोचना हो।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wie schätzt der Referent Online-Buchtrends wie „BookTok“ ein?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie schaden kleineren Buchhandlungen durch oberflächliche Kritik.' },
                  { key: 'b', label: 'b', text: 'Sie interessieren fast ausschließlich ältere Leserinnen und Leser.' },
                  { key: 'c', label: 'c', text: 'Sie bringen tatsächlich viele Jugendliche wieder zu gedruckten Romanen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Fremdmeinung-Falle',
                  en: 'Quoted-critics trap',
                  ne: 'अरू आलोचकको भनाइको जाल',
                },
                evidence: 'Die Verkaufszahlen belegen jedoch klar, dass genau diese Kanäle tausende Jugendliche wieder in Buchhandlungen und zu dicken Romanen zurückführen.',
                explain: {
                  en: '“Superficial” is only what some critics say; Prof. Lindner highlights sales data proving these trends bring thousands of teens back to bookstores and thick novels.',
                  ne: 'सतही भन्नु अरू आलोचकको कुरा मात्र हो; बिक्री तथ्यांकले यी च्यानलबाट हजारौँ युवा फेरि किताब पसल र उपन्यासतिर फर्केको प्रमाणित गर्छ।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welche konkrete Lernroutine empfiehlt Prof. Dr. Lindner vor Prüfungen?',
                options: [
                  { key: 'a', label: 'a', text: 'Vier Stunden täglich am Stück Zusammenfassungen am Laptop tippen.' },
                  { key: 'b', label: 'b', text: 'Zwei handyfreie Lesephasen pro Tag mit kurzen Notizen per Hand.' },
                  { key: 'c', label: 'c', text: 'Lerninhalte ausschließlich über Hörbücher und Podcasts wiederholen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Detail-Verzerrung-Falle',
                  en: 'Method-distortion trap',
                  ne: 'तरिका बङ्ग्याउने जाल',
                },
                evidence: 'sollte man täglich zwei Blöcke von fünfundzwanzig Minuten komplett ohne Smartphone im Raum lesen und anschließend die Kernpunkte kurz handschriftlich zusammenfassen.',
                explain: {
                  en: 'He advises two daily 25-minute reading blocks with no smartphone in the room, followed by short handwritten summaries.',
                  ne: 'उनले दिनमा दुई पटक २५-२५ मिनेट फोनबिना पढ्ने र अन्त्यमा मुख्य बुँदा हातैले छोटकरीमा लेख्ने बानी सुझाउँछन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Was ist die zentrale Schlussfolgerung des Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Bildung sollte lehren, wann schnelles Suchen und wann tiefes Lesen passt.' },
                  { key: 'b', label: 'b', text: 'Digitale Medien sollten im Bildungsbereich weitgehend verboten werden.' },
                  { key: 'c', label: 'c', text: 'Das gedruckte Buch wird in wenigen Jahren durch Podcasts abgelöst.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Extrem-These-Falle',
                  en: 'Extreme-conclusion trap',
                  ne: 'अतिवादी निष्कर्षको जाल',
                },
                evidence: 'Entscheidend ist nicht ein Kampf zwischen Buch und Bildschirm, sondern eine Bildung, die jungen Menschen bewusst beibringt, wann schnelles Suchen sinnvoll ist und wann bewusstes Entschleunigen notwendig wird.',
                explain: {
                  en: 'He calls bans unrealistic (“völlig weltfremd”); education should teach students when to search fast and when to slow down for deep reading.',
                  ne: 'डिजिटल माध्यममा प्रतिबन्ध लगाउनु अव्यावहारिक हुन्छ; कहिले छिटो खोज्ने र कहिले बिस्तारै गहिरिएर पढ्ने भनेर सिकाउनु मुख्य कुरा हो।',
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
          'Sie lesen in einem Hochschul-Blog vier Beiträge zum Thema „Brauchen unsere Universitäten eine gründliche Reform?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person hat bereits ein Semester an einer Hochschule im Ausland verbracht?',
          options: [
            { key: 'a', label: 'a', text: 'Katrin' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Prof. Dr. Volker Hennig' },
            { key: 'd', label: 'd', text: 'Dario' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d)',
            cards: [
              {
                key: 'a',
                title: 'Katrin (23, Informatikstudentin)',
                meta: 'Hochschulforum · vor 3 Stunden',
                de: 'Manchmal fühlt sich mein Bachelorstudium eher an wie die Oberstufe als wie echte Wissenschaft. Durch starre Modulpläne und volle Anwesenheitslisten bleibt kaum Spielraum, einmal über den Tellerrand zu schauen und freiwillig eine Vorlesung in Philosophie oder Medienrecht zu besuchen. Ein Auslandssemester habe ich bislang leider nicht untergebracht, weil die Prüfungszeiträume kaum flexibel sind. Positiv hervorheben muss ich allerdings unser digitales Prüfungsarchiv: Dass wir alte Klausuren samt Musterlösungen rund um die Uhr abrufen können, spart in der heißen Lernphase enorm viel Stress.',
                marks: [
                  ['starre Modulpläne und volle Anwesenheitslisten', 'clue'],
                  ['freiwillig eine Vorlesung in Philosophie oder Medienrecht zu besuchen', 'answer'],
                  ['Ein Auslandssemester habe ich bislang leider nicht untergebracht', 'trap'],
                  ['unser digitales Prüfungsarchiv: Dass wir alte Klausuren samt Musterlösungen rund um die Uhr abrufen können', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (25, Masterstudentin der Kulturwissenschaften)',
                meta: 'Hochschulforum · gestern',
                de: 'Nach meinem Auslandssemester in Wien bin ich noch überzeugter davon, wie prägend kleine Forschungsseminare sind. Wenn man mit zwölf Kommilitoninnen intensiv diskutiert und direktes Feedback vom Lehrstuhl bekommt, lernt man in einem Semester mehr als in drei Massenveranstaltungen. Frustrierend fand ich jedoch die monatelange Bürokratie, bis meine im Ausland erworbenen Leistungspunkte endlich anerkannt wurden. Außerdem wird oft übersehen, wie sehr die steigenden Mieten das Studium verändern: Fast alle in meinem Freundeskreis arbeiten zwanzig Stunden pro Woche nebenbei und überschreiten deshalb zwangsläufig die Regelstudienzeit.',
                marks: [
                  ['Nach meinem Auslandssemester in Wien', 'clue'],
                  ['wie prägend kleine Forschungsseminare sind. Wenn man mit zwölf Kommilitoninnen intensiv diskutiert und direktes Feedback vom Lehrstuhl bekommt', 'answer'],
                  ['die monatelange Bürokratie, bis meine im Ausland erworbenen Leistungspunkte endlich anerkannt wurden', 'answer'],
                  ['die steigenden Mieten das Studium verändern: Fast alle in meinem Freundeskreis arbeiten zwanzig Stunden pro Woche nebenbei und überschreiten deshalb zwangsläufig die Regelstudienzeit', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Prof. Dr. Volker Hennig (58, Dozent für Geschichte)',
                meta: 'Hochschulforum · vor 2 Tagen',
                de: 'In jeder Reformdebatte fließen Millionen in neue Campus-Apps und digitale Lernplattformen, als würden technische Spielereien allein das Niveau heben. Aus meiner Sicht bräuchten wir vor allem deutlich kleinere Seminargruppen, in denen persönliche Betreuung wieder möglich ist. Ein noch größeres Strukturproblem sind jedoch die kurzen, befristeten Arbeitsverträge für unseren wissenschaftlichen Mittelbau: Wer ständig um die nächste Stellenverlängerung bangt und Forschungsanträge schreiben muss, hat schlicht zu wenig Luft, um Seminarunterlagen sorgfältig vorzubereiten.',
                marks: [
                  ['Millionen in neue Campus-Apps und digitale Lernplattformen', 'trap'],
                  ['vor allem deutlich kleinere Seminargruppen, in denen persönliche Betreuung wieder möglich ist', 'answer'],
                  ['die kurzen, befristeten Arbeitsverträge für unseren wissenschaftlichen Mittelbau', 'answer'],
                  ['hat schlicht zu wenig Luft, um Seminarunterlagen sorgfältig vorzubereiten', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Dario (21, Dualer Student im Maschinenbau)',
                meta: 'Hochschulforum · vor 4 Tagen',
                de: 'Ich habe zunächst zwei Semester an einer klassischen Universität studiert, aber nach Monaten trockener Theorie ohne Bezug zur Berufswelt komplett die Motivation verloren. Der Wechsel in ein duales Studium war für mich die beste Entscheidung: Alle drei Monate wechseln wir zwischen Hochschule und Partnerbetrieb, setzen Formeln sofort in der Werkstatt um und erhalten ein festes Monatsgehalt. Einen Haken hat dieses straffe Modell allerdings doch – lange Semesterferien für eigene Leseprojekte oder Auslandsreisen gibt es bei uns praktisch nicht.',
                marks: [
                  ['nach Monaten trockener Theorie ohne Bezug zur Berufswelt komplett die Motivation verloren. Der Wechsel in ein duales Studium', 'answer'],
                  ['erhalten ein festes Monatsgehalt', 'clue'],
                  ['lange Semesterferien für eigene Leseprojekte oder Auslandsreisen gibt es bei uns praktisch nicht', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer beklagt, dass unsichere Arbeitsverträge junger Lehrender zulasten der Unterrichtsvorbereitung gehen?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Volker Hennig' },
              { key: 'd', label: 'd', text: 'Dario' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Paraphrase-Erkennung',
              en: 'Paraphrase recognition',
              ne: 'अर्थ-परिवर्तन चिन्ने प्रश्न',
            },
            evidence: 'die kurzen, befristeten Arbeitsverträge für unseren wissenschaftlichen Mittelbau: Wer ständig um die nächste Stellenverlängerung bangt ... hat schlicht zu wenig Luft, um Seminarunterlagen sorgfältig vorzubereiten.',
            explain: {
              en: 'Prof. Hennig explains that short fixed-term contracts leave junior academic staff too little time to prepare seminar materials well.',
              ne: 'Prof. Hennig ले छोटो अवधिको अस्थायी करारले गर्दा युवा शिक्षकहरूसँग सेमिनार तयारी गर्ने समय नपुग्ने गुनासो गरेका छन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Für wen war fehlender Praxisbezug der Auslöser für den Wechsel des Studienmodells?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Volker Hennig' },
              { key: 'd', label: 'd', text: 'Dario' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Studienkritik-Verwechslung',
              en: 'General-critique vs. switch trap',
              ne: 'सामान्य आलोचना र विषय-परिवर्तन बीचको जाल',
            },
            evidence: 'nach Monaten trockener Theorie ohne Bezug zur Berufswelt komplett die Motivation verloren. Der Wechsel in ein duales Studium war für mich die beste Entscheidung',
            explain: {
              en: 'Katrin also criticizes her study structure, but only Dario actually switched from a traditional university to a dual program over dry theory.',
              ne: 'Katrin ले पनि पढाइको आलोचना गर्छिन्, तर प्रयोगात्मक अभ्यास नपुगेर कोर्स नै बदल्ने व्यक्ति Dario हुन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer ärgert sich über langwierige Verwaltungsprozesse bei im Ausland absolvierten Kursen?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Volker Hennig' },
              { key: 'd', label: 'd', text: 'Dario' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ausland-Stichwort-Falle',
              en: 'Keyword-overlap trap (Ausland)',
              ne: '“Ausland” शब्दमा झुक्किने जाल',
            },
            evidence: 'Frustrierend fand ich jedoch die monatelange Bürokratie, bis meine im Ausland erworbenen Leistungspunkte endlich anerkannt wurden.',
            explain: {
              en: 'Katrin mentions a semester abroad only to say she has not done one yet. Lakshmi actually struggled with months of paperwork to get her Vienna credits recognized.',
              ne: 'Katrin ले विदेश जाने मौका नपाएको मात्र भन्छिन्; विदेशमा पढेको क्रेडिट मान्यता पाउन महिनौँ प्रशासनिक झन्झट भोग्ने लक्ष्मी श्रेष्ठ हुन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer wünscht sich mehr Spielraum, Lehrveranstaltungen anderer Fachrichtungen zu besuchen?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Volker Hennig' },
              { key: 'd', label: 'd', text: 'Dario' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Freizeit-vs.-Fächerwahl-Falle',
              en: 'Free-time vs. cross-subject trap',
              ne: 'फुर्सद र अरू विषय छान्ने स्वतन्त्रताको जाल',
            },
            evidence: 'bleibt kaum Spielraum, einmal über den Tellerrand zu schauen und freiwillig eine Vorlesung in Philosophie oder Medienrecht zu besuchen.',
            explain: {
              en: 'Katrin regrets that rigid module plans leave no room to attend lectures in philosophy or media law outside her computer science major.',
              ne: 'कठोर सेड्युलले गर्दा आफ्नो मुख्य विषयबाहेक दर्शनशास्त्र वा मिडिया कानुनको कक्षा लिन नपाएको कुरा Katrin ले लेखेकी छन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer hält bessere persönliche Begleitung in kleineren Gruppen für wichtiger als neue Digitaltechnik?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Volker Hennig' },
              { key: 'd', label: 'd', text: 'Dario' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Digital-Stichwort-Falle',
              en: 'Digital-keyword trap',
              ne: 'डिजिटल शब्दको जाल',
            },
            evidence: 'In jeder Reformdebatte fließen Millionen in neue Campus-Apps und digitale Lernplattformen ... Aus meiner Sicht bräuchten wir vor allem deutlich kleinere Seminargruppen, in denen persönliche Betreuung wieder möglich ist.',
            explain: {
              en: 'Both Lakshmi and Prof. Hennig value small groups, but only Prof. Hennig contrasts personal mentoring directly against spending millions on campus apps.',
              ne: 'साना समूहको तारिफ दुवैले गर्छन्, तर नयाँ डिजिटल एपभन्दा व्यक्तिगत मार्गदर्शन महत्त्वपूर्ण हो भनेर तुलना गर्ने Prof. Hennig हुन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer stellt einen Zusammenhang zwischen hohen Wohnkosten, Erwerbsarbeit und längerer Studiendauer her?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Volker Hennig' },
              { key: 'd', label: 'd', text: 'Dario' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Geld-Stichwort-Falle',
              en: 'Salary-vs.-rent trap',
              ne: 'तलब र कोठाभाडा बीचको जाल',
            },
            evidence: 'wie sehr die steigenden Mieten das Studium verändern: Fast alle in meinem Freundeskreis arbeiten zwanzig Stunden pro Woche nebenbei und überschreiten deshalb zwangsläufig die Regelstudienzeit.',
            explain: {
              en: 'Dario mentions getting a monthly salary in his dual program, whereas Lakshmi links rising rents to 20-hour side jobs that push students past standard study length.',
              ne: 'Dario ले तलब पाउने कुरा गर्छन्, तर बढ्दो कोठाभाडाले गर्दा पार्ट-टाइम काम गर्नुपरेको र पढाइ लम्बिएको कुरा लक्ष्मी श्रेष्ठले उठाएकी छन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer empfindet den Mangel an längeren freien Phasen zwischen den Semestern als Nachteil?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Volker Hennig' },
              { key: 'd', label: 'd', text: 'Dario' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Zeitdruck-Verwechslung',
              en: 'Time-pressure confusion trap',
              ne: 'समयको चापमा झुक्किने जाल',
            },
            evidence: 'Einen Haken hat dieses straffe Modell allerdings doch – lange Semesterferien für eigene Leseprojekte oder Auslandsreisen gibt es bei uns praktisch nicht.',
            explain: {
              en: 'Dario calls the near absence of long semester breaks for personal reading or travel the clear downside (“Haken”) of his dual study program.',
              ne: 'सेमेस्टर बीचमा लामो बिदा नहुनु आफ्नो डुअल स्टडी मोडलको कमजोरी (“Haken”) भएको Dario ले स्वीकार गरेका छन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer lobt eine digitale Sammlung, die bei der Vorbereitung auf Klausuren hilft?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Volker Hennig' },
              { key: 'd', label: 'd', text: 'Dario' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Digital-Kritik-vs.-Lob-Falle',
              en: 'Digital criticism vs. praise trap',
              ne: 'डिजिटल आलोचना र प्रशंसा छुट्याउने जाल',
            },
            evidence: 'Positiv hervorheben muss ich allerdings unser digitales Prüfungsarchiv: Dass wir alte Klausuren samt Musterlösungen rund um die Uhr abrufen können, spart in der heißen Lernphase enorm viel Stress.',
            explain: {
              en: 'While Prof. Hennig is skeptical of digital tools, Katrin praises her university’s 24/7 digital archive of past exams and model solutions.',
              ne: 'Prof. Hennig डिजिटल प्लेटफर्मप्रति शंकालु छन्, तर Katrin ले पुराना प्रश्न र उत्तर पाइने डिजिटल आर्काइभको खुलेर तारिफ गरेकी छन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer betont aus eigener Erfahrung den hohen Lerneffekt kleiner, dialogorientierter Kurse?',
            options: [
              { key: 'a', label: 'a', text: 'Katrin' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Prof. Dr. Volker Hennig' },
              { key: 'd', label: 'd', text: 'Dario' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Wunsch-vs.-Erfahrung-Falle',
              en: 'Wish vs. lived-experience trap',
              ne: 'चाहना र आफ्नै अनुभव छुट्याउने जाल',
            },
            evidence: 'Wenn man mit zwölf Kommilitoninnen intensiv diskutiert und direktes Feedback vom Lehrstuhl bekommt, lernt man in einem Semester mehr als in drei Massenveranstaltungen.',
            explain: {
              en: 'Prof. Hennig calls for smaller groups in general, whereas Lakshmi speaks from her own Vienna experience of discussing intensively with twelve fellow students.',
              ne: 'Prof. Hennig ले सामान्य सुझाव मात्र दिएका छन्; बाह्र जना साथीसँग छलफल गरेर तीनवटा ठूला कक्षाभन्दा धेरै सिकेको आफ्नै अनुभव लक्ष्मी श्रेष्ठको हो।',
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
          'Sie lesen in einer Kulturzeitschrift einen Artikel über das Lesen gedruckter Bücher im digitalen Alltag. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Schon vor zwanzig Jahren sagten manche Beobachter das baldige Ende der gedruckten Literatur voraus.“ → passt vor den Kontrast „Tatsächlich jedoch …“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Papier zwischen Bildschirmen: Warum das gedruckte Buch bleibt',
            subhead: 'Trotz Smartphones, E-Readern und Streaming behaupten sich kleine Buchhandlungen und gedruckte Titel überraschend stabil',
            paragraphs: [
              {
                de: 'Schon vor zwanzig Jahren sagten manche Beobachter das baldige Ende der gedruckten Literatur voraus. Tatsächlich jedoch verzeichnet der deutschsprachige Buchhandel heute keineswegs einen freien Fall, sondern erstaunlich stabile Absatzzahlen bei Romanen und Sachbüchern. [10] Besonders unter Leserinnen und Lesern zwischen sechzehn und dreißig Jahren wächst das Bedürfnis, abends bewusst ein Gerät aus der Hand zu legen und in einem physischen Buch zu blättern.',
                marks: [
                  ['erstaunlich stabile Absatzzahlen bei Romanen und Sachbüchern', 'clue'],
                  ['Besonders unter Leserinnen und Lesern zwischen sechzehn und dreißig Jahren wächst das Bedürfnis', 'clue'],
                ],
              },
              {
                de: 'Psychologen und Leseforscher erklären diese Treue zum Papier nicht bloß mit Nostalgie. Wenn wir eine gedruckte Seite aufschlagen, entsteht eine feste räumliche Landkarte im Gedächtnis: Man erinnert sich noch Wochen später daran, ob ein wichtiger Gedanke links oben oder rechts unten im Kapitel stand. [11] Genau diese körperliche Orientierung fehlt vielen Menschen beim endlosen Scrollen auf leuchtenden Displays.',
                marks: [
                  ['feste räumliche Landkarte im Gedächtnis', 'clue'],
                  ['Genau diese körperliche Orientierung fehlt vielen Menschen', 'answer'],
                ],
              },
              {
                de: 'Zugleich hat sich die Rolle der unabhängigen Buchhandlungen in vielen Stadtvierteln grundlegend gewandelt. Gegen riesige Online-Versandhäuser, die jedes gewünschte Werk über Nacht liefern, können kleine Läden weder beim Lagerbestand noch beim Tempo konkurrieren. [12] Stattdessen setzen engagierte Inhaberinnen gezielt auf persönliche Beratung, liebevoll kuratierte Thementische und abendliche Lesungen mit lokalen Autorinnen.',
                marks: [
                  ['können kleine Läden weder beim Lagerbestand noch beim Tempo konkurrieren', 'clue'],
                  ['Stattdessen setzen engagierte Inhaberinnen gezielt auf persönliche Beratung', 'answer'],
                ],
              },
              {
                de: 'Wer einen solchen Laden betritt, sucht selten nach dem einen Titel, den er längst im Kopf hatte. Vielmehr genießen Kundinnen das zufällige Entdecken neben dem eigentlichen Wunschbuch – ein Effekt, den Empfehlungsalgorithmen im Internet kaum nachbilden können. [13] Gerade deshalb entwickeln sich viele Kiezbuchhandlungen zunehmend zu lebendigen Kulturtreffpunkten, in denen Nachbarn über Literatur und Zeitgeschehen ins Gespräch kommen.',
                marks: [
                  ['Empfehlungsalgorithmen im Internet kaum nachbilden können', 'clue'],
                  ['Gerade deshalb entwickeln sich viele Kiezbuchhandlungen zunehmend zu lebendigen Kulturtreffpunkten', 'clue'],
                ],
              },
              {
                de: 'Allerdings bedeutet die Stärke des gedruckten Buches keineswegs, dass digitale Formate überflüssig geworden wären. Für Menschen mit Sehbeeinträchtigungen, die Schriftgrößen flexibel vergrößern müssen, oder für Berufspendler mit schwerem Gepäck bieten E-Reader unschlagbare Vorteile. [14] In vielen Haushalten stehen deshalb längst das klassische Bücherregal, das Hörbuch-Abo und der schlanke E-Reader friedlich nebeneinander.',
                marks: [
                  ['bieten E-Reader unschlagbare Vorteile', 'clue'],
                  ['stehen deshalb längst das klassische Bücherregal, das Hörbuch-Abo und der schlanke E-Reader friedlich nebeneinander', 'answer'],
                ],
              },
              {
                de: 'Entscheidend für die Zukunft der Lesekultur bleibt letztlich nicht das Medium, sondern die frühzeitige Förderung im Alltag. Kinder, in deren Umgebung regelmäßig vorgelesen wird und Bücher sichtbar herumliegen, greifen später ganz selbstverständlich zu längeren Texten. [15] So zeigt sich, dass das gedruckte Buch nicht aus Gewohnheit überlebt, sondern weil es in einer beschleunigten Welt einen geschützten Raum für ungestörte Konzentration bietet.',
                marks: [
                  ['greifen später ganz selbstverständlich zu längeren Texten', 'clue'],
                  ['einen geschützten Raum für ungestörte Konzentration bietet', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Über den reinen Preis oder schiere Größe lässt sich dieser Wettbewerb für sie also kaum gewinnen.',
              },
              {
                key: 'b',
                de: 'Dennoch klagen viele Schulbuchverlage darüber, dass kommunale Budgets für neue Lehrmittel sinken.',
              },
              {
                key: 'c',
                de: 'Vor allem junge Erwachsene sorgen dabei überraschend häufig für frischen Aufwind in den Regalen.',
              },
              {
                key: 'd',
                de: 'Die meisten Vielleser entscheiden daher pragmatisch je nach Situation, welches Format gerade besser passt.',
              },
              {
                key: 'e',
                de: 'Zudem verrät die Dicke der noch ungelesenen Seiten ganz unmittelbar, wie weit man in der Geschichte vorangeschritten ist.',
              },
              {
                key: 'f',
                de: 'Bereits im Mittelalter wurden wertvolle Handschriften in Klöstern über Monate hinweg kunstvoll abgeschrieben.',
              },
              {
                key: 'g',
                de: 'Öffentliche Bibliotheken und kostenlose Vorleseangebote in Kitas legen dafür einen unverzichtbaren Grundstein.',
              },
              {
                key: 'h',
                de: 'Während digitale Vorschläge meist nur Ähnliches zum bisherigen Kauf zeigen, öffnen echte Gespräche völlig neue Perspektiven.',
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
            answer: 'c',
            trapTag: {
              de: 'Themenbrücke-Kontrolle',
              en: 'Topic-bridge cohesion check',
              ne: 'वाक्य-जडान पुल जाँच',
            },
            evidence: 'stabile Absatzzahlen bei Romanen und Sachbüchern. [10] Besonders unter Leserinnen und Lesern zwischen sechzehn und dreißig Jahren wächst das Bedürfnis',
            explain: {
              en: 'Sentence c (“Vor allem junge Erwachsene …”) connects stable book sales (“dabei”) directly to the following sentence about 16-to-30-year-olds.',
              ne: 'वाक्य c (“Vor allem junge Erwachsene …”) ले अघिल्लो स्थिर बिक्रीलाई लगत्तै आउने १६ देखि ३० वर्षका पाठकसँग ठ्याक्कै जोड्छ।',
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
            answer: 'e',
            trapTag: {
              de: 'Referenz-Falle („diese körperliche Orientierung“)',
              en: 'Pronoun-anchor trap',
              ne: 'सर्वनाम-संकेत जाल',
            },
            evidence: 'feste räumliche Landkarte im Gedächtnis ... [11] Genau diese körperliche Orientierung fehlt vielen Menschen',
            explain: {
              en: 'Sentence e adds a second physical cue (feeling the thickness of unread pages), which sets up “Genau diese körperliche Orientierung” right after [11].',
              ne: 'वाक्य e ले नपढेका पानाको मोटाइबाट प्रगति थाहा हुने अर्को भौतिक अनुभूति थप्छ, जुन लगत्तैको “diese körperliche Orientierung” सँग मिल्छ।',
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
            answer: 'a',
            trapTag: {
              de: 'Konnektor-Kette (weder … noch → also → Stattdessen)',
              en: 'Connector-chain lock',
              ne: 'संयोजक शृंखला मिलान',
            },
            evidence: 'können kleine Läden weder beim Lagerbestand noch beim Tempo konkurrieren. [12] Stattdessen setzen engagierte Inhaberinnen gezielt auf persönliche Beratung',
            explain: {
              en: 'Sentence a (“dieser Wettbewerb … für sie … also”) sums up why small bookshops cannot win on size or price, unlocking “Stattdessen” right after.',
              ne: 'वाक्य a को “dieser Wettbewerb” र “also” ले साना पसलले मूल्य र आकारमा प्रतिस्पर्धा गर्न नसक्ने निष्कर्ष दिँदै लगत्तैको “Stattdessen” खोल्छ।',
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
              de: 'Kontrast-Erweiterung (Algorithmen vs. echte Gespräche)',
              en: 'Contrast continuation check',
              ne: 'तुलनात्मक निरन्तरता जाँच',
            },
            evidence: 'ein Effekt, den Empfehlungsalgorithmen im Internet kaum nachbilden können. [13] Gerade deshalb entwickeln sich viele Kiezbuchhandlungen zunehmend zu lebendigen Kulturtreffpunkten',
            explain: {
              en: 'Sentence h contrasts online recommendation algorithms against real conversations, which leads smoothly into “Gerade deshalb … Kulturtreffpunkten … ins Gespräch kommen”.',
              ne: 'वाक्य h ले अनलाइन एल्गोरिदम र वास्तविक कुराकानीको तुलना गर्छ, जसले लगत्तै आउने सांस्कृतिक भेटघाट र गफगाफको वाक्यसँग पुल जोड्छ।',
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
            answer: 'd',
            trapTag: {
              de: 'Schlussfolgerungs-Brücke (daher → deshalb)',
              en: 'Cause-effect sequence check',
              ne: 'कारण-परिणाम क्रम जाँच',
            },
            evidence: 'bieten E-Reader unschlagbare Vorteile. [14] In vielen Haushalten stehen deshalb längst das klassische Bücherregal, das Hörbuch-Abo und der schlanke E-Reader friedlich nebeneinander.',
            explain: {
              en: 'Sentence d explains that avid readers pick whichever format fits the moment, explaining why bookshelves, audiobooks, and e-readers sit side by side.',
              ne: 'वाक्य d ले धेरै पढ्ने मान्छेले परिस्थितिअनुसार उपयुक्त माध्यम छान्ने बताउँछ, जसले घरमा किताब, अडियोबुक र इ-रिडर सँगै रहने कारण खुलाउँछ।',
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
            answer: 'g',
            trapTag: {
              de: 'Ablenker-Ausschluss (b & f)',
              en: 'Off-track distractor check',
              ne: 'अप्रासंगिक वाक्य हटाउने जाँच',
            },
            evidence: 'Kinder, in deren Umgebung regelmäßig vorgelesen wird ... [15] So zeigt sich, dass das gedruckte Buch nicht aus Gewohnheit überlebt',
            explain: {
              en: 'Sentence g (“dafür”) refers back to early reading support for children via public libraries and daycare story hours. Sentences b (school budgets) and f (medieval monks) do not fit anywhere.',
              ne: 'वाक्य g को “dafür” ले बालबालिकाको पढ्ने बानी बसाल्न पुस्तकालय र डेकेयरको भूमिकालाई जोड्छ। वाक्य b र f प्रसंगबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über den Wandel deutscher Museen. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Vom stillen Tempel zum offenen Labor: Wie sich Museen neu erfinden',
            subhead: 'Digitale Technik, späte Öffnungszeiten und Mitsprache aus der Nachbarschaft verändern den Kulturbetrieb – nicht ohne Widerspruch',
            paragraphs: [
              {
                de: 'Jahrzehntelang folgten viele regionale Geschichts- und Kunstmuseen einem unveränderten Muster: Hinter schweren Türen reihten sich beleuchtete Glasvitrinen aneinander, ergänzt durch winzige Schildchen in akademischem Fachdeutsch. Lange bevor die Energiepreise stiegen oder Streamingdienste das Abendprogramm veränderten, stagnierten vielerorts die Besucherzahlen. Interne Auswertungen zeigten deutlich, dass sich besonders Menschen ohne akademischen Hintergrund von der steifen Atmosphäre und der schwer verständlichen Sprache schlicht nicht angesprochen fühlten.',
                marks: [
                  ['Lange bevor die Energiepreise stiegen oder Streamingdienste das Abendprogramm veränderten', 'trap'],
                  ['dass sich besonders Menschen ohne akademischen Hintergrund von der steifen Atmosphäre und der schwer verständlichen Sprache schlicht nicht angesprochen fühlten', 'answer'],
                ],
              },
              {
                de: 'Inzwischen experimentieren zahlreiche Häuser mit digitalen Hilfsmitteln, von interaktiven Wandkarten bis hin zu Datenbrillen, die zerstörte historische Gebäude direkt im Ausstellungsraum wieder sichtbar machen. Die Berliner Kuratorin Elena Vogt blickt dennoch nüchtern auf den Technik-Hype: Solche Werkzeuge seien dann ein Gewinn, wenn sie historische Zusammenhänge anschaulich entschlüsseln. Sobald Besucher jedoch nur noch auf Bildschirme starren und kaum noch einen Blick auf das echte Originalobjekt werfen, habe die Ausstellung ihr eigentliches Ziel verfehlt.',
                marks: [
                  ['blickt dennoch nüchtern auf den Technik-Hype', 'clue'],
                  ['dann ein Gewinn, wenn sie historische Zusammenhänge anschaulich entschlüsseln', 'answer'],
                  ['kaum noch einen Blick auf das echte Originalobjekt werfen', 'clue'],
                ],
              },
              {
                de: 'Weit unaufgeregter, aber erstaunlich wirksam erwies sich eine andere Neuerung an der städtischen Kunsthalle: die Einführung des sogenannten „Kultur-Donnerstags“ mit verlängerten Öffnungszeiten bis einundzwanzig Uhr und freiem Eintritt ab siebzehn Uhr. Zwar veränderte sich der Umsatz im Souvenirshop dadurch kaum, doch erstmals kamen zahlreiche Berufstätige und Auszubildende direkt nach Feierabend in die Säle – Gruppen, die tagsüber zwischen neun und siebzehn Uhr gar keine Chance auf einen Besuch hatten.',
                marks: [
                  ['veränderte sich der Umsatz im Souvenirshop dadurch kaum', 'trap'],
                  ['erstmals kamen zahlreiche Berufstätige und Auszubildende direkt nach Feierabend in die Säle', 'answer'],
                ],
              },
              {
                de: 'Doch nicht überall stößt der Umbruch auf Begeisterung. Mehrere erfahrene Kunsthistoriker warnen in Fachzeitschriften vor einer schleichenden „Eventisierung“ der Kultur. Ihre Sorge richtet sich weniger gegen ein jüngeres Publikum als vielmehr gegen die Verteilung knapper Fördergelder: Wenn ein wachsender Teil des Budgets in aufwendige Lichtshows, DJ-Abende und Marketing fließt, drohen die unsichtbaren Kernaufgaben – etwa die Restaurierung empfindlicher Gemälde und langfristige Provenienzforschung – ins Hintertreffen zu geraten.',
                marks: [
                  ['weniger gegen ein jüngeres Publikum', 'trap'],
                  ['drohen die unsichtbaren Kernaufgaben – etwa die Restaurierung empfindlicher Gemälde und langfristige Provenienzforschung – ins Hintertreffen zu geraten', 'answer'],
                ],
              },
              {
                de: 'Wie sich Offenheit und inhaltliche Tiefe verbinden lassen, demonstriert seit zwei Jahren das „Bürger-Kuratorium“ eines Stadtmuseums in Dresden. Zwanzig zufällig ausgeloste Bewohnerinnen und Bewohner aus ganz unterschiedlichen Vierteln beraten dort gemeinsam mit Fachleuten, welche Alltagsgegenstände der letzten fünfzig Jahre in die neue Dauerausstellung gehören – vom ersten handgeschriebenen Kochbuch einer Gastarbeiterfamilie bis zum alten Jugendclub-Plakat. Die Fachkuratoren behalten zwar die wissenschaftliche Verantwortung, profitieren aber von Perspektiven, die in klassischen Sammlungen jahrzehntelang fehlten.',
                marks: [
                  ['Zwanzig zufällig ausgeloste Bewohnerinnen und Bewohner aus ganz unterschiedlichen Vierteln beraten dort gemeinsam mit Fachleuten, welche Alltagsgegenstände der letzten fünfzig Jahre in die neue Dauerausstellung gehören', 'answer'],
                  ['Die Fachkuratoren behalten zwar die wissenschaftliche Verantwortung', 'trap'],
                ],
              },
              {
                de: 'Am Ende zeigt der Blick auf beide Seiten, dass falsche Gegensätze niemandem helfen. Ein zeitgemäßes Museum muss weder zum lauten Freizeitpark verkommen noch als exklusiver Rückzugsort für wenige Kenner verharren. Gelingt es den Häusern, soziale Schwellen mutig abzubauen und gleichzeitig ruhige Räume für konzentriertes Betrachten zu bewahren, bleiben sie lebendige Orte der gesellschaftlichen Selbstverständigung.',
                marks: [
                  ['weder zum lauten Freizeitpark verkommen noch als exklusiver Rückzugsort für wenige Kenner verharren', 'clue'],
                  ['soziale Schwellen mutig abzubauen und gleichzeitig ruhige Räume für konzentriertes Betrachten zu bewahren', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Warum blieben laut dem ersten Absatz in vielen Regionalmuseen früher Besucher aus?',
            options: [
              { key: 'a', label: 'a', text: 'Wegen drastisch gestiegener Energie- und Heizkosten.' },
              { key: 'b', label: 'b', text: 'Weil Atmosphäre und Fachtexte auf viele Menschen abschreckend wirkten.' },
              { key: 'c', label: 'c', text: 'Weil Streamingdienste bereits vor Jahrzehnten zu starke Konkurrenz machten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zeitvorgriff-Falle („Lange bevor …“)',
              en: 'Before-that timeline trap',
              ne: '“Lange bevor” समय-जाल',
            },
            evidence: 'dass sich besonders Menschen ohne akademischen Hintergrund von der steifen Atmosphäre und der schwer verständlichen Sprache schlicht nicht angesprochen fühlten.',
            explain: {
              en: 'Energy prices and streaming arrived much later (“Lange bevor”). Visitors stayed away because the stiff atmosphere and academic labels failed to appeal to non-academics.',
              ne: 'ऊर्जा खर्च र स्ट्रिमिङ त धेरै पछि आएका हुन्। औपचारिक वातावरण र बुझ्न गाह्रो प्राविधिक भाषाले गर्दा आम मान्छे तानिएनन्।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Wie beurteilt die Kuratorin Elena Vogt digitale Hilfsmittel wie Datenbrillen?',
            options: [
              { key: 'a', label: 'a', text: 'Sie sind sinnvoll, solange sie den Blick auf echte Originale unterstützen statt ersetzen.' },
              { key: 'b', label: 'b', text: 'Sie sollten in historischen Ausstellungen aus Prinzip abgeschafft werden.' },
              { key: 'c', label: 'c', text: 'Sie sind das wichtigste Mittel, um Originalobjekte vor Beschädigung zu schützen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bedingungs-Genauigkeit („wenn … sobald jedoch“)',
              en: 'Conditional-stance check',
              ne: 'सर्तसहितको धारणा जाँच',
            },
            evidence: 'Solche Werkzeuge seien dann ein Gewinn, wenn sie historische Zusammenhänge anschaulich entschlüsseln. Sobald Besucher jedoch nur noch auf Bildschirme starren und kaum noch einen Blick auf das echte Originalobjekt werfen, habe die Ausstellung ihr eigentliches Ziel verfehlt.',
            explain: {
              en: 'Vogt neither bans digital tools nor praises them blindly: they help if they explain context without pulling attention away from the authentic object.',
              ne: 'Elena Vogt प्रविधिको पूरै विरोधी होइनन्; ऐतिहासिक सन्दर्भ बुझाउन सघाए ठीक छ, तर वास्तविक कलाकृति नै छाडेर स्क्रिन मात्र हेर्नु गलत हो भन्छिन्।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welche Wirkung hatte der „Kultur-Donnerstag“ an der städtischen Kunsthalle?',
            options: [
              { key: 'a', label: 'a', text: 'Der Verkauf im Souvenirshop stieg sprunghaft an.' },
              { key: 'b', label: 'b', text: 'Die regulären Tagesöffnungszeiten konnten verkürzt werden.' },
              { key: 'c', label: 'c', text: 'Er ermöglichte Berufstätigen und Auszubildenden erstmals Besuche nach Feierabend.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kaum-Veränderung-Falle',
              en: 'Minimal-change distractor trap',
              ne: 'नगन्य परिवर्तनको जाल',
            },
            evidence: 'erstmals kamen zahlreiche Berufstätige und Auszubildende direkt nach Feierabend in die Säle – Gruppen, die tagsüber zwischen neun und siebzehn Uhr gar keine Chance auf einen Besuch hatten.',
            explain: {
              en: 'Gift-shop revenue barely moved (“kaum”), and daytime hours weren’t cut. The real payoff was reaching workers and apprentices after 5 p.m.',
              ne: 'पसलको बिक्री खासै बढेन। साँच्चैको उपलब्धि त दिउँसो ९–५ काममा व्यस्त हुने जागिरे र प्रशिक्षार्थीहरू बेलुका आउन सक्नु भयो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Was befürchten kritische Kunsthistoriker angesichts moderner Eventformate?',
            options: [
              { key: 'a', label: 'a', text: 'Dass zu viele junge Menschen die historischen Säle betreten.' },
              { key: 'b', label: 'b', text: 'Dass Geld für Restaurierung und Forschung hinter den Kulissen fehlt.' },
              { key: 'c', label: 'c', text: 'Dass Kunstzeitschriften weniger über neue Ausstellungen berichten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weniger-gegen-vs.-Vielmehr-Falle',
              en: '“Less about X than about Y” trap',
              ne: 'मुख्य कारण छुट्याउने जाल',
            },
            evidence: 'Ihre Sorge richtet sich weniger gegen ein jüngeres Publikum als vielmehr gegen die Verteilung knapper Fördergelder: ... drohen die unsichtbaren Kernaufgaben – etwa die Restaurierung empfindlicher Gemälde und langfristige Provenienzforschung – ins Hintertreffen zu geraten.',
            explain: {
              en: 'They do not object to younger visitors (“weniger gegen …”); they worry event budgets drain funds from conservation and provenance research.',
              ne: 'उनीहरूको चिन्ता युवा दर्शकप्रति होइन, बरु लाइट शो र इभेन्टमा बजेट जाँदा चित्र संरक्षण र अनुसन्धानमा पैसा घट्ने डर हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Was kennzeichnet das „Bürger-Kuratorium“ in Dresden?',
            options: [
              { key: 'a', label: 'a', text: 'Ausgeloste Einwohner helfen bei der Auswahl von Alltagsobjekten für die Ausstellung.' },
              { key: 'b', label: 'b', text: 'Die Fachkuratoren geben ihre gesamte wissenschaftliche Verantwortung an Laien ab.' },
              { key: 'c', label: 'c', text: 'Nur Familien mit historischen Gemälden dürfen sich für die Gruppe bewerben.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Absolutheits-Falle („gesamte Verantwortung“)',
              en: 'All-or-nothing trap',
              ne: 'अतिशयोक्ति जाल',
            },
            evidence: 'Zwanzig zufällig ausgeloste Bewohnerinnen und Bewohner aus ganz unterschiedlichen Vierteln beraten dort gemeinsam mit Fachleuten, welche Alltagsgegenstände der letzten fünfzig Jahre in die neue Dauerausstellung gehören',
            explain: {
              en: 'Twenty randomly drawn residents advise experts on everyday objects from the past 50 years, while professional curators keep scientific oversight.',
              ne: 'गोलाप्रथाबाट छानिएका २० स्थानीय बासिन्दाले विज्ञसँग मिलेर पछिल्लो ५० वर्षका दैनिक वस्तु छान्न सघाउँछन् (वैज्ञानिक जिम्मा विज्ञसँगै रहन्छ)।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welche Haltung vertritt der Autor bzw. die Autorin im Schlussabsatz?',
            options: [
              { key: 'a', label: 'a', text: 'Museen sollten vor allem unterhaltsame Freizeitangebote ausbauen.' },
              { key: 'b', label: 'b', text: 'Museen sollten streng für Fachpublikum reserviert bleiben.' },
              { key: 'c', label: 'c', text: 'Museen sollten sich breiter öffnen und zugleich Raum für ruhiges Betrachten schützen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weder-noch-Balance',
              en: 'Neither-nor balanced stance',
              ne: 'सन्तुलित निष्कर्ष चिन्ने प्रश्न',
            },
            evidence: 'Gelingt es den Häusern, soziale Schwellen mutig abzubauen und gleichzeitig ruhige Räume für konzentriertes Betrachten zu bewahren, bleiben sie lebendige Orte der gesellschaftlichen Selbstverständigung.',
            explain: {
              en: 'The writer rejects both extremes (theme park vs. elitist retreat) and urges museums to lower barriers while keeping calm spaces for focused viewing.',
              ne: 'लेखक दुवै अतिवाद (मनोरञ्जन पार्क वा सीमित विज्ञको अड्डा) अस्वीकार गर्दै सबैका लागि खुला र शान्त अवलोकन गर्ने ठाउँ जोगाउनुपर्ने बताउँछन्।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollten Nachrichten und Politik über Kurzvideo-Apps an Jugendliche vermittelt werden?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag b).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand befürchtet, dass sechzigsekündige Clips komplexe politische Themen unvermeidlich zu stark vereinfachen.',
          options: [],
          answer: 'b (Bernd, 54)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h',
            cards: [
              {
                key: 'a',
                title: 'Hanna (19)',
                meta: 'Kommentar a',
                de: 'Ich finde es richtig, dass seriöse Redaktionen auf Kurzvideo-Plattformen aktiv sind. Kaum jemand in meinem Alter abonniert heute noch eine gedruckte Tageszeitung. Wenn öffentlich-rechtliche Kanäle dort sauber recherchierte Clips mit klaren Quellenangaben posten, erreichen sie endlich Menschen, die sonst nur Gerüchte mitbekommen würden.',
                marks: [
                  ['seriöse Redaktionen auf Kurzvideo-Plattformen aktiv sind', 'clue'],
                  ['mit klaren Quellenangaben posten, erreichen sie endlich Menschen, die sonst nur Gerüchte mitbekommen würden', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Bernd (54)',
                meta: 'Kommentar b · Beispiel (0)',
                de: 'Außenpolitik, Haushaltsdebatten oder Klimaabkommen lassen sich einfach nicht in sechzig Sekunden erklären, ohne entscheidende Zusammenhänge wegzulassen. Wer komplexe Konflikte in schnelle Schnitte presst, verwechselt politische Aufklärung mit bloßer Unterhaltung.',
                marks: [
                  ['nicht in sechzig Sekunden erklären, ohne entscheidende Zusammenhänge wegzulassen', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Nadia (31)',
                meta: 'Kommentar c',
                de: 'Verbote an Schulen lösen das Problem nicht, denn nachmittags schauen Jugendliche ohnehin auf ihr Handy. Viel wichtiger wäre ein festes Unterrichtsfach Medienbildung, in dem Schülerinnen praktisch lernen, wie Empfehlungsalgorithmen funktionieren und wie man persönliche Meinung klar von geprüften Fakten trennt.',
                marks: [
                  ['Verbote an Schulen lösen das Problem nicht', 'trap'],
                  ['wie Empfehlungsalgorithmen funktionieren und wie man persönliche Meinung klar von geprüften Fakten trennt', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Timo (17)',
                meta: 'Kommentar d',
                de: 'Bei mir hat so ein kurzes Video neulich genau das Gegenteil von Oberflächlichkeit bewirkt: Ein lokaler Kanal hat in vierzig Sekunden erklärt, warum unsere Stadt das Jugendticket umbauen will. Danach habe ich zum ersten Mal selbst das offizielle Protokoll des Stadtrats im Internet nachgelesen.',
                marks: [
                  ['in vierzig Sekunden erklärt, warum unsere Stadt das Jugendticket umbauen will', 'clue'],
                  ['Danach habe ich zum ersten Mal selbst das offizielle Protokoll des Stadtrats im Internet nachgelesen', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Sabine (46)',
                meta: 'Kommentar e',
                de: 'Mir geht es gar nicht so sehr um die Inhalte, sondern um die reine Bildschirmzeit im Familienalltag. Seit wir vereinbart haben, dass ab zwanzig Uhr alle Smartphones im Flur liegen bleiben, schlafen unsere beiden Kinder spürbar ruhiger und wir reden beim Abendessen wieder richtig miteinander.',
                marks: [
                  ['reine Bildschirmzeit im Familienalltag', 'trap'],
                  ['ab zwanzig Uhr alle Smartphones im Flur liegen bleiben', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Lukas (26)',
                meta: 'Kommentar f',
                de: 'Als freier Journalist sehe ich die Plattformen inzwischen sehr kritisch. Die dortigen Algorithmen belohnen Empörung, schrille Überschriften und möglichst schnelle Urteile. Selbst gründliche Reporter geraten unter Druck, Themen reißerisch zuzuspitzen, weil sachliche Einordnungen sonst schlicht im Feed verschwinden.',
                marks: [
                  ['Die dortigen Algorithmen belohnen Empörung, schrille Überschriften', 'clue'],
                  ['geraten unter Druck, Themen reißerisch zuzuspitzen, weil sachliche Einordnungen sonst schlicht im Feed verschwinden', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Amira (22)',
                meta: 'Kommentar g',
                de: 'Dass junge Leute kurze Formate mögen, ist völlig legitim. Mich stört jedoch, dass staatlich finanzierte Sender ihre Beiträge auf kommerziellen Netzwerken privater Konzerne veröffentlichen und sich deren Regeln unterwerfen. Sinnvoller wäre eine gemeinsame, werbefreie europäische Jugendplattform in öffentlicher Hand.',
                marks: [
                  ['auf kommerziellen Netzwerken privater Konzerne veröffentlichen', 'clue'],
                  ['eine gemeinsame, werbefreie europäische Jugendplattform in öffentlicher Hand', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Klaus (63)',
                meta: 'Kommentar h',
                de: 'Als früher das Fernsehen in fast jedes Wohnzimmer einzog, malten viele Pädagogen schon einmal den Untergang der politischen Kultur an die Wand. Jede Generation findet eben ihre eigenen Kanäle. Solange Qualitätsjournalismus präsent bleibt und sich sprachlich anpasst, sehe ich keinen Grund zur Panik.',
                marks: [
                  ['Als früher das Fernsehen in fast jedes Wohnzimmer einzog', 'answer'],
                  ['Solange Qualitätsjournalismus präsent bleibt und sich sprachlich anpasst, sehe ich keinen Grund zur Panik', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer fordert, dass Jugendliche im Unterricht lernen, Algorithmen und Fakten von bloßen Meinungen zu unterscheiden?',
            options: [
              { key: 'a', label: 'a', text: 'Hanna' },
              { key: 'b', label: 'b', text: 'Bernd' },
              { key: 'c', label: 'c', text: 'Nadia' },
              { key: 'd', label: 'd', text: 'Timo' },
              { key: 'e', label: 'e', text: 'Sabine' },
              { key: 'f', label: 'f', text: 'Lukas' },
              { key: 'g', label: 'g', text: 'Amira' },
              { key: 'h', label: 'h', text: 'Klaus' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Algorithmus-Doppelung (c vs. f)',
              en: 'Shared-keyword split (algorithms)',
              ne: '“Algorithmus” शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'ein festes Unterrichtsfach Medienbildung, in dem Schülerinnen praktisch lernen, wie Empfehlungsalgorithmen funktionieren und wie man persönliche Meinung klar von geprüften Fakten trennt.',
            explain: {
              en: 'Both Nadia (c) and Lukas (f) mention algorithms, but Nadia calls for a school media-literacy subject teaching students to separate opinions from verified facts.',
              ne: 'Nadia र Lukas दुवैले एल्गोरिदमको कुरा गर्छन्, तर स्कुलको कक्षामै तथ्य र विचार छुट्याउन सिकाउनुपर्छ भन्ने Nadia (c) हुन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer warnt davor, dass die Plattform-Logik selbst seriöse Journalistinnen zu reißerischen Überschriften drängt?',
            options: [
              { key: 'a', label: 'a', text: 'Hanna' },
              { key: 'b', label: 'b', text: 'Bernd' },
              { key: 'c', label: 'c', text: 'Nadia' },
              { key: 'd', label: 'd', text: 'Timo' },
              { key: 'e', label: 'e', text: 'Sabine' },
              { key: 'f', label: 'f', text: 'Lukas' },
              { key: 'g', label: 'g', text: 'Amira' },
              { key: 'h', label: 'h', text: 'Klaus' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Redaktions-Stichwort-Falle (a vs. f)',
              en: 'Journalist-angle split',
              ne: 'पत्रकारिता प्रसंग छुट्याउने जाल',
            },
            evidence: 'Selbst gründliche Reporter geraten unter Druck, Themen reißerisch zuzuspitzen, weil sachliche Einordnungen sonst schlicht im Feed verschwinden.',
            explain: {
              en: 'Freelance journalist Lukas (f) explains that outrage-driven feeds pressure even careful reporters to sensationalize headlines.',
              ne: 'स्वतन्त्र पत्रकार Lukas (f) ले एल्गोरिदमका कारण गम्भीर रिपोर्टर पनि सनसनीपूर्ण शीर्षक राख्न बाध्य भएको गुनासो गरेका छन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer begrüßt Nachrichten-Clips auf Kurzvideo-Apps, weil sie junge Zielgruppen abseits klassischer Zeitungen erreichen?',
            options: [
              { key: 'a', label: 'a', text: 'Hanna' },
              { key: 'b', label: 'b', text: 'Bernd' },
              { key: 'c', label: 'c', text: 'Nadia' },
              { key: 'd', label: 'd', text: 'Timo' },
              { key: 'e', label: 'e', text: 'Sabine' },
              { key: 'f', label: 'f', text: 'Lukas' },
              { key: 'g', label: 'g', text: 'Amira' },
              { key: 'h', label: 'h', text: 'Klaus' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Pro-Haltung-Unterschied (a vs. d)',
              en: 'General support vs. single anecdote',
              ne: 'सामान्य समर्थन र व्यक्तिगत घटना छुट्याउने',
            },
            evidence: 'Kaum jemand in meinem Alter abonniert heute noch eine gedruckte Tageszeitung. Wenn öffentlich-rechtliche Kanäle dort sauber recherchierte Clips mit klaren Quellenangaben posten, erreichen sie endlich Menschen, die sonst nur Gerüchte mitbekommen würden.',
            explain: {
              en: 'Hanna (a) argues that almost nobody her age subscribes to print newspapers, so well-sourced public-broadcast clips reach young people who would otherwise only see rumors.',
              ne: 'आफ्नो उमेरका मान्छेले छापिएको पत्रिका नपढ्ने भएकाले भरपर्दो स्रोतसहितका छोटा भिडियो आवश्यक छन् भन्ने धारणा Hanna (a) को हो।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer plädiert für eine eigene öffentliche Jugendplattform statt der Nutzung privater Konzern-Apps?',
            options: [
              { key: 'a', label: 'a', text: 'Hanna' },
              { key: 'b', label: 'b', text: 'Bernd' },
              { key: 'c', label: 'c', text: 'Nadia' },
              { key: 'd', label: 'd', text: 'Timo' },
              { key: 'e', label: 'e', text: 'Sabine' },
              { key: 'f', label: 'f', text: 'Lukas' },
              { key: 'g', label: 'g', text: 'Amira' },
              { key: 'h', label: 'h', text: 'Klaus' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Öffentlich-rechtlich-Falle (a vs. g)',
              en: 'Public-broadcaster split',
              ne: 'सार्वजनिक मिडियाको फरक तर्क',
            },
            evidence: 'Mich stört jedoch, dass staatlich finanzierte Sender ihre Beiträge auf kommerziellen Netzwerken privater Konzerne veröffentlichen ... Sinnvoller wäre eine gemeinsame, werbefreie europäische Jugendplattform in öffentlicher Hand.',
            explain: {
              en: 'Amira (g) accepts short videos in principle, but opposes posting public-funded content on commercial networks and proposes a public ad-free European youth platform.',
              ne: 'Amira (g) ले निजी कम्पनीको एपमा निर्भर हुनुको सट्टा सार्वजनिक स्वामित्वको विज्ञापन-मुक्त युरोपेली युवा प्लेटफर्म बनाउन सुझाएकी छन्।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wen hat ein kurzer Clip über Lokalpolitik dazu gebracht, sich tiefergehend aus einer Originalquelle zu informieren?',
            options: [
              { key: 'a', label: 'a', text: 'Hanna' },
              { key: 'b', label: 'b', text: 'Bernd' },
              { key: 'c', label: 'c', text: 'Nadia' },
              { key: 'd', label: 'd', text: 'Timo' },
              { key: 'e', label: 'e', text: 'Sabine' },
              { key: 'f', label: 'f', text: 'Lukas' },
              { key: 'g', label: 'g', text: 'Amira' },
              { key: 'h', label: 'h', text: 'Klaus' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Konkretes-Erlebnis-Suche',
              en: 'Personal-anecdote match',
              ne: 'व्यक्तिगत अनुभव पहिचान',
            },
            evidence: 'Ein lokaler Kanal hat in vierzig Sekunden erklärt, warum unsere Stadt das Jugendticket umbauen will. Danach habe ich zum ersten Mal selbst das offizielle Protokoll des Stadtrats im Internet nachgelesen.',
            explain: {
              en: 'Timo (d) describes how a 40-second local clip about the youth transit ticket led him to read the official city council minutes online.',
              ne: 'स्थानीय युथ टिकटबारे ४० सेकेन्डको भिडियो हेरेपछि पहिलो पटक नगर परिषद्को आधिकारिक कागजात आफैँ पढेको अनुभव Timo (d) को हो।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer verweist auf historische Ängste gegenüber früheren Medien und rät zu Gelassenheit?',
            options: [
              { key: 'a', label: 'a', text: 'Hanna' },
              { key: 'b', label: 'b', text: 'Bernd' },
              { key: 'c', label: 'c', text: 'Nadia' },
              { key: 'd', label: 'd', text: 'Timo' },
              { key: 'e', label: 'e', text: 'Sabine' },
              { key: 'f', label: 'f', text: 'Lukas' },
              { key: 'g', label: 'g', text: 'Amira' },
              { key: 'h', label: 'h', text: 'Klaus' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Ablenker-Falle (Sabine e)',
              en: 'Off-topic distractor check',
              ne: 'प्रसंगबाहिरको कमेन्ट (e) बाट जोगिने',
            },
            evidence: 'Als früher das Fernsehen in fast jedes Wohnzimmer einzog, malten viele Pädagogen schon einmal den Untergang der politischen Kultur an die Wand. ... sehe ich keinen Grund zur Panik.',
            explain: {
              en: 'Klaus (h) compares today’s fear of short videos to past panic when television entered living rooms and advises staying calm. (Sabine e is the unused distractor about dinner-table screen limits.)',
              ne: 'Klaus (h) ले पहिले टिभी आउँदा पनि यस्तै डर देखाइएको सम्झाउँदै आत्तिनु नपर्ने बताउँछन्। (Sabine e घरको फोन नियमबारे भएकाले बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus der Benutzungsordnung einer Universitäts- und Landesbibliothek. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Benutzungsordnung der Universitäts- und Landesbibliothek (Auszug)',
            subhead: 'Verbindliche Regelungen für Studierende, Lehrende und externe Nutzende',
            paragraphs: [
              {
                de: '(28) · Medien aus dem regulären Freihandbestand werden grundsätzlich für vier Wochen ausgeliehen. Sofern keine Vormerkung durch eine andere Person vorliegt, lässt sich die Leihfrist bis zu dreimal eigenständig im Online-Konto verlängern. Wird ein entliehenes Medium nach Ablauf der Frist nicht rechtzeitig zurückgegeben, entstehen gestaffelte Versäumnisgebühren; ab einem offenen Betrag von fünfundzwanzig Euro wird das Benutzerkonto bis zum vollständigen Ausgleich automatisch für weitere Ausleihen gesperrt.',
                marks: [
                  ['grundsätzlich für vier Wochen ausgeliehen', 'answer'],
                  ['die Leihfrist bis zu dreimal eigenständig im Online-Konto verlängern', 'answer'],
                  ['entstehen gestaffelte Versäumnisgebühren', 'answer'],
                  ['das Benutzerkonto bis zum vollständigen Ausgleich automatisch für weitere Ausleihen gesperrt', 'clue'],
                ],
              },
              {
                de: '(29) · Handschriften, frühe Drucke vor dem Jahr 1850 sowie empfindliche Kartenwerke dürfen das Haus nicht verlassen und werden ausschließlich im Sonderlesesaal bereitgestellt. In diesem Bereich sind das Mitbringen von Taschen, Mänteln und Tintenstiften sowie das Fotografieren mit Blitzlicht streng untersagt. Bei besonders fragilen Dokumenten verpflichtet das Aufsichtspersonal die Nutzenden zudem zum Tragen der vor Ort ausgegebenen Baumwollhandschuhe.',
                marks: [
                  ['Handschriften, frühe Drucke vor dem Jahr 1850 sowie empfindliche Kartenwerke', 'answer'],
                  ['Mitbringen von Taschen, Mänteln', 'trap'],
                  ['Fotografieren mit Blitzlicht streng untersagt', 'answer'],
                  ['Tragen der vor Ort ausgegebenen Baumwollhandschuhe', 'clue'],
                ],
              },
              {
                de: '(30) · Für gemeinsame Seminarprojekte stehen im zweiten Obergeschoss zwölf abgeschlossene Arbeitskabinen zur Verfügung, die ausschließlich von Gruppen ab mindestens drei eingeschriebenen Studierenden gebucht werden dürfen. Pro Gruppe ist eine tägliche Buchungsdauer von höchstens drei Stunden zulässig. Erscheint die angemeldete Gruppe nicht innerhalb von fünfzehn Minuten nach Beginn des gebuchten Zeitfensters an der Infotheke, verfällt der Anspruch und der Raum wird für Wartende freigegeben.',
                marks: [
                  ['zwölf abgeschlossene Arbeitskabinen zur Verfügung', 'clue'],
                  ['ausschließlich von Gruppen ab mindestens drei eingeschriebenen Studierenden gebucht werden dürfen', 'answer'],
                  ['tägliche Buchungsdauer von höchstens drei Stunden zulässig', 'answer'],
                  ['verfällt der Anspruch und der Raum wird für Wartende freigegeben', 'clue'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Beantragung eines Bibliotheksausweises für externe Gäste' },
              { key: 'b', de: 'Besondere Schutzvorschriften für historische Bestände' },
              { key: 'c', de: 'Zugang zum Hochschul-WLAN und Nutzung öffentlicher Rechner' },
              { key: 'd', de: 'Erstattung von Gebühren bei technischen Störungen im Online-Konto' },
              { key: 'e', de: 'Verhalten im Brandfall und Benutzung der Garderobenschränke' },
              { key: 'f', de: 'Ausleihfristen, Verlängerungen und Mahngebühren' },
              { key: 'g', de: 'Reservierung und Nutzung von Gruppenarbeitsräumen' },
              { key: 'h', de: 'Druck- und Kopiertarife für studentische Abschlussarbeiten' },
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
            answer: 'f',
            trapTag: {
              de: 'Einzelwort-Falle („Gebühren / Online-Konto“)',
              en: 'Single-word trap (fees / online account)',
              ne: 'एउटा शब्दमा झुक्किने जाल (शुल्क / अनलाइन खाता)',
            },
            evidence: 'für vier Wochen ausgeliehen ... die Leihfrist bis zu dreimal eigenständig im Online-Konto verlängern ... entstehen gestaffelte Versäumnisgebühren',
            explain: {
              en: 'Paragraph (28) covers all three pieces of heading f: loan periods (4 weeks), up to 3 renewals, and overdue fees (“Versäumnisgebühren”). Heading d is a trap — no fee refunds for tech glitches are mentioned.',
              ne: 'अनुच्छेद (28) ले शीर्षक f का तीनै कुरा समेट्छ: ४ हप्ताको ऋण अवधि, ३ पटक म्याद थप र जरिवाना शुल्क। शीर्षक d मा प्राविधिक गडबडीको पैसा फिर्ता गर्ने कुरा लेखिएको छ जुन पाठमा छैन।',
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
              de: 'Nebendetail-Falle („Taschen & Mäntel“)',
              en: 'Side-detail trap (coats & lockers)',
              ne: 'सानो विवरणमा झुक्किने जाल',
            },
            evidence: 'Handschriften, frühe Drucke vor dem Jahr 1850 sowie empfindliche Kartenwerke dürfen das Haus nicht verlassen ... Fotografieren mit Blitzlicht streng untersagt ... Baumwollhandschuhe.',
            explain: {
              en: 'Heading b covers the entire rule block: protecting rare manuscripts, pre-1850 prints, and fragile maps via special room rules and cotton gloves. Heading e latches onto bags/coats and invents fire safety.',
              ne: 'शीर्षक b ले पूरै नियम समेट्छ: हस्तलिखित ग्रन्थ, १८५० अघिका किताब र नक्सा जोगाउन फ्लास निषेध र पन्जा लगाउने नियम। शीर्षक e झोला-कोट शब्द देखेर झुक्याउने जाल हो।',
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
              de: 'Gesamt-Thema-Abdeckung',
              en: 'Full-section coverage match',
              ne: 'पूरै अनुच्छेद समेट्ने शीर्षक',
            },
            evidence: 'zwölf abgeschlossene Arbeitskabinen ... ausschließlich von Gruppen ab mindestens drei eingeschriebenen Studierenden gebucht werden dürfen. Pro Gruppe ist eine tägliche Buchungsdauer von höchstens drei Stunden zulässig.',
            explain: {
              en: 'Paragraph (30) deals strictly with booking and using group study cabins (minimum 3 students, max 3 hours, 15-minute check-in window), matching heading g exactly.',
              ne: 'अनुच्छेद (30) ले समूहमा पढ्ने कोठा बुकिङ र प्रयोगका नियम (कम्तीमा ३ विद्यार्थी, बढीमा ३ घण्टा, १५ मिनेटभित्र उपस्थित हुनुपर्ने) बताउँछ, जुन शीर्षक g सँग ठ्याक्कै मिल्छ।',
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
          'Sie schreiben einen Forumsbeitrag für ein Kulturportal zum Thema „Kostenloser Eintritt in öffentliche Museen“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zum kostenlosen Eintritt in öffentlichen Museen.',
            en: 'State your own opinion on free admission to public museums.',
            ne: 'सार्वजनिक म्युजियममा नि:शुल्क प्रवेशबारे आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum manche Menschen selten oder nie ein Museum besuchen.',
            en: 'Give reasons why some people rarely or never visit a museum.',
            ne: 'कोही मान्छे किन विरलै वा कहिल्यै म्युजियम जाँदैनन् भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie weitere Möglichkeiten, kulturelle Angebote für ein breiteres Publikum attraktiver zu machen.',
            en: 'Name other ways to make cultural institutions more appealing to a wider public.',
            ne: 'सांस्कृतिक कार्यक्रम र म्युजियमलाई अझ धेरै मान्छेका लागि आकर्षक बनाउने अरू उपायहरू लेख्नुहोस्।',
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
            en: 'All 4 points developed with concrete examples and clear reasoning. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस उदाहरण र तर्कसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clear 4-paragraph structure with smooth B2 connectors (“Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको बनावट र “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Reliable verb-final order in subordinate clauses (“weil”, “obwohl”, “sodass”), clean case endings, and accurate passive or infinitive clauses.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सही वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Varied B2 culture vocabulary (“kulturelle Teilhabe”, “Hemmschwelle abbauen”, “Abendöffnungszeiten”) instead of repeating “gut / teuer / interessant”.',
            ne: '“gut / teuer / interessant” नदोहोर्‍याई “kulturelle Teilhabe”, “Hemmschwelle abbauen” जस्ता विविध B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der aktuellen Diskussion über kulturelle Teilhabe befürworte ich einen kostenlosen Eintritt in die Dauerausstellungen öffentlicher Museen ausdrücklich. Da diese Häuser ohnehin überwiegend aus Steuergeldern finanziert werden, sollten Kunst und Geschichte nicht vom Einkommen der Besucherinnen und Besucher abhängen.

Dass dennoch viele Menschen selten oder nie ein Museum betreten, liegt jedoch nicht allein an den Ticketpreisen. Einerseits schreckt die oft steife Atmosphäre mit schwer verständlichen Fachtexten Personen ab, die kaum Berührung mit Kunst haben; andererseits erschweren enge Öffnungszeiten zwischen neun und siebzehn Uhr Berufstätigen einen spontanen Besuch.

Neben freien Eintrittstagen gibt es deshalb weitere wirksame Wege, Kultur breiter zu öffnen. Museen könnten beispielsweise mindestens einmal pro Woche bis spät abends öffnen, verständliche mehrsprachige Begleittexte anbieten oder Stadtteilführungen gemeinsam mit Vereinen und Schulen organisieren.

Der entscheidende Vorteil dieser Maßnahmen liegt darin, dass sie soziale Hemmschwellen dauerhaft abbauen und ganz neue Zielgruppen ansprechen. Wenn Familien, Studierende und Berufstätige Museen als lebendige Orte der Begegnung erleben, wächst langfristig auch die gesellschaftliche Bereitschaft, Kultur öffentlich zu fördern. Zusammenfassend lohnt sich ein offener Zugang für die gesamte Stadt.`,
          marks: [
            ['befürworte ich einen kostenlosen Eintritt in die Dauerausstellungen öffentlicher Museen ausdrücklich', 'answer'],
            ['Da diese Häuser ohnehin überwiegend aus Steuergeldern finanziert werden', 'clue'],
            ['Einerseits schreckt die oft steife Atmosphäre mit schwer verständlichen Fachtexten Personen ab', 'answer'],
            ['andererseits erschweren enge Öffnungszeiten zwischen neun und siebzehn Uhr Berufstätigen einen spontanen Besuch', 'answer'],
            ['Neben freien Eintrittstagen gibt es deshalb weitere wirksame Wege', 'clue'],
            ['bis spät abends öffnen, verständliche mehrsprachige Begleittexte anbieten oder Stadtteilführungen gemeinsam mit Vereinen und Schulen organisieren', 'answer'],
            ['Der entscheidende Vorteil dieser Maßnahmen liegt darin, dass sie soziale Hemmschwellen dauerhaft abbauen', 'answer'],
            ['Zusammenfassend lohnt sich ein offener Zugang für die gesamte Stadt', 'clue'],
          ],
          why: {
            en: '173 words. Dedicates one well-balanced paragraph to each of the 4 bullets, pairs strong B2 connectors (“Da …”, “Einerseits … andererseits”, “Neben … deshalb”, “Zusammenfassend”) with sharp topic vocabulary (“kulturelle Teilhabe”, “Hemmschwellen abbauen”), and finishes with a clear takeaway.',
            ne: '१७३ शब्द। चारै बुँदालाई एक-एक सन्तुलित अनुच्छेद दिइएको छ, “Einerseits … andererseits” र “Zusammenfassend” जस्ता B2 संयोजक र सटीक शब्दावलीले लेखलाई बलियो बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde es sehr gut, wenn Museen kostenlos sind. Kultur ist wichtig für alle Menschen und heute sind viele Tickets zu teuer für Familien und Studenten.

Viele Leute gehen selten ins Museum, weil sie keine Zeit haben oder denken, dass alte Bilder langweilig sind. Manche Leute schauen lieber Filme zu Hause oder gehen ins Kino.

Man kann auch andere Sachen machen. Zum Beispiel können Museen mehr Werbung im Internet machen oder ein schönes Café öffnen. Das ist gut, weil dann mehr junge Leute kommen und Spaß haben. Ich hoffe, mehr Städte machen Museen gratis.`,
          marks: [
            ['Ich finde es sehr gut', 'trap'],
            ['weil sie keine Zeit haben oder denken, dass alte Bilder langweilig sind', 'clue'],
            ['Man kann auch andere Sachen machen', 'trap'],
            ['Das ist gut, weil dann mehr junge Leute kommen und Spaß haben', 'trap'],
          ],
          why: {
            en: 'Only 94 words (far short of the 150-word B2 goal), repeats basic A2/B1 words (“sehr gut”, “Leute”, “Sachen”), leaves bullets 3 and 4 vague, and relies on simple “weil”-clauses without B2 linking structures.',
            ne: 'जम्मा ९४ शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), “gut / Leute / Sachen” बारम्बार दोहोरिएको छ, बुँदा ३ र ४ सतही छन्, र वाक्य बनावट B1 तहभन्दा माथि उठेको छैन।',
          },
        },
        protocol: [
          {
            label: { en: '1. Plan 4 paragraphs', ne: '१. ४ अनुच्छेदको खाका बनाउनुहोस्' },
            en: 'Assign ~40–45 words to each bullet right away so you hit 165–180 words naturally without missing a single point.',
            ne: 'सुरुमै हरेक बुँदालाई ~४०–४५ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १६५–१८० शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Upgrade connectors', ne: '२. B2 संयोजक थप्नुहोस्' },
            en: 'Replace flat “und / aber / weil” chains with “Da …”, “Einerseits … andererseits”, “Darüber hinaus”, and “Zusammenfassend”.',
            ne: 'साधारण “und / aber / weil” को सट्टा “Da …”, “Einerseits … andererseits”, “Darüber hinaus” र “Zusammenfassend” चलाउनुहोस्।',
          },
          {
            label: { en: '3. Audit endings', ne: '३. क्रिया र शब्दसंख्या जाँच्नुहोस्' },
            en: 'Spend the last 5 minutes counting words (>150), checking verb-final position in subordinate clauses, and verifying noun capitalization.',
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
          'Sie studieren an einer deutschen Hochschule und besuchen das Hauptseminar „Mehrsprachigkeit in Europa“ bei Herrn Prof. Dr. Stefan Reuter. Eigentlich müssen Sie bis kommenden Mittwoch Ihre Seminar-Hausarbeit einreichen. Wegen eines Wasserschadens ist der Sprachwissenschafts-Trakt der Bibliothek jedoch seit gestern für zehn Tage gesperrt, sodass Ihnen zentrale Quellen fehlen. Schreiben Sie eine formelle E-Mail an Herrn Prof. Dr. Reuter. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um Verständnis für Ihre Anfrage.',
            en: 'Politely ask for understanding for your request. (Scrambled — put this 4th, right before signing off!)',
            ne: 'आफ्नो अनुरोधप्रति शिष्टतापूर्वक समझदारी माग्नुहोस्। (क्रम नमिलेको कार्ड — इमेलको अन्त्यमा राख्नुहोस्!)',
          },
          {
            de: 'Machen Sie einen konkreten Vorschlag für einen neuen Abgabetermin und das weitere Vorgehen.',
            en: 'Propose a concrete new deadline and next steps. (Put this 3rd, right after explaining the cause!)',
            ne: 'नयाँ म्याद र अगाडि के गर्ने ठोस प्रस्ताव राख्नुहोस्। (कारण बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (Abgabe der Hausarbeit am kommenden Mittwoch).',
            en: 'State why you are writing (term paper due next Wednesday). (Put this 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको मुख्य कारण (बुधबार बुझाउनुपर्ने पेपर) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie den Grund, warum Sie die Arbeit nicht rechtzeitig fertigstellen können.',
            en: 'Explain why you cannot finish the paper on time. (Put this 2nd, right after the occasion!)',
            ne: 'समयमै काम किन नसकिने भयो स्पष्ट कारण लेख्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled prompt cards answered clearly with realistic academic details. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (विषय, कारण, ठोस प्रस्ताव, समझदारी) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reordered logically (Betreff → Anrede → Anlass → Grund → konkreter Vorschlag → Bitte um Verständnis → Grußformel) using polite Konjunktiv II.',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रममा मिलाउने (Betreff → विषय → कारण → प्रस्ताव → समझदारी → बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and accurate word order.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Formal academic email wording (“Abgabefrist”, “Fristverlängerung”, “Gliederung vorab einreichen”, “um Ihr Verständnis bitten”).',
            ne: 'औपचारिक शैक्षिक शब्दावली (“Abgabefrist”, “Fristverlängerung”, “vorab einreichen”, “um Ihr Verständnis bitten”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Bitte um Fristverlängerung – Hausarbeit im Seminar „Mehrsprachigkeit in Europa“

Sehr geehrter Herr Prof. Dr. Reuter,

ich wende mich heute wegen der Abgabe meiner Hausarbeit im Seminar „Mehrsprachigkeit in Europa“ an Sie, die planmäßig am kommenden Mittwoch fällig ist. Leider sehe ich mich gezwungen, Sie um eine kurze Fristverlängerung zu bitten.

Der Grund dafür ist der gestrige Wasserschaden im sprachwissenschaftlichen Trakt der Universitätsbibliothek. Da dieser Bereich voraussichtlich für zehn Tage gesperrt bleibt, kann ich mehrere zentrale Fachpublikationen für mein Schlusskapitel derzeit nicht einsehen.

Ich würde Ihnen daher vorschlagen, bereits am Mittwoch meine fertige Gliederung sowie das Literaturverzeichnis einzureichen und die vollständige Arbeit spätestens zehn Tage später nachzureichen.

Für die entstandenen Umstände möchte ich mich entschuldigen und herzlich um Ihr Verständnis bitten.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Bitte um Fristverlängerung – Hausarbeit im Seminar „Mehrsprachigkeit in Europa“', 'clue'],
            ['ich wende mich heute wegen der Abgabe meiner Hausarbeit im Seminar „Mehrsprachigkeit in Europa“ an Sie', 'answer'],
            ['Der Grund dafür ist der gestrige Wasserschaden im sprachwissenschaftlichen Trakt der Universitätsbibliothek', 'answer'],
            ['Ich würde Ihnen daher vorschlagen, bereits am Mittwoch meine fertige Gliederung sowie das Literaturverzeichnis einzureichen', 'answer'],
            ['die vollständige Arbeit spätestens zehn Tage später nachzureichen', 'clue'],
            ['herzlich um Ihr Verständnis bitten', 'answer'],
          ],
          why: {
            en: '127 words. Unscrambles the 4 note cards cleanly (Card 3 → Card 4 → Card 2 → Card 1), opens with a clear Betreff and proper academic title, uses diplomatic Konjunktiv II (“würde Ihnen daher vorschlagen”), and offers a concrete interim deliverable on Wednesday plus an exact 10-day finish date.',
            ne: '१२७ शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff र प्राध्यापकको सही सम्बोधन छ, शिष्ट Konjunktiv II र बुधबार खाका बुझाएर १० दिनपछि पूरै पेपर दिने ठोस योजना छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Herr Reuter,

bitte haben Sie Verständnis für mein Problem. Ich kann meine Hausarbeit irgendwann später schicken. Ich schreibe Ihnen wegen Mittwoch. In der Bibliothek gibt es nämlich ein Wasserproblem und ich finde meine Bücher nicht. Deshalb müssen Sie mir einfach mehr Zeit geben, dann schicke ich alles per E-Mail.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Herr Reuter', 'trap'],
            ['bitte haben Sie Verständnis für mein Problem', 'trap'],
            ['irgendwann später schicken', 'trap'],
            ['Ich schreibe Ihnen wegen Mittwoch', 'clue'],
            ['müssen Sie mir einfach mehr Zeit geben', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 53 words (dangerously close to the 50-word zero-point cutoff!). Blindly copies the scrambled card order (apologizing before stating what the email is about), uses casual “Hallo / Viele Grüße” with a professor, omits the title “Prof. Dr.”, sounds pushy (“müssen Sie mir …”), and gives no concrete date (“irgendwann später”).',
            ne: 'जम्मा ५३ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक!)। छरिएकै क्रममा लेख्दा के समस्या हो नबताउँदै समझदारी मागिएको छ, प्राध्यापकलाई “Hallo / Viele Grüße” चलाइएको छ, “müssen Sie mir” आदेशात्मक सुनिन्छ, र नयाँ मिति अस्पष्ट (“irgendwann später”) छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Reorder cards first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Always number the 4 scrambled cards (1 Occasion → 2 Reason → 3 Concrete proposal → 4 Polite closing) before writing.',
            ne: 'लेख्नुअघि छरिएका ४ कार्डमा क्रम लेख्नुहोस् (१ विषय → २ कारण → ३ ठोस प्रस्ताव → ४ शिष्ट अन्त्य)।',
          },
          {
            label: { en: '2. Match formal titles', ne: '२. औपचारिक सम्बोधन मिलाउनुहोस्' },
            en: 'Keep “Betreff:”, full title (“Sehr geehrter Herr Prof. Dr. …”), lowercase word after the comma, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, पूरा पदवी (“Sehr geehrter Herr Prof. Dr. …”), अल्पविरामपछि सानो अक्षर र अन्त्यमा “Mit freundlichen Grüßen” + पूरा नाम राख्नुहोस्।',
          },
          {
            label: { en: '3. Propose exact dates', ne: '३. ठोस मिति प्रस्ताव गर्नुहोस्' },
            en: 'Avoid vague promises like “später” — offer an interim step plus a concrete deadline using polite Konjunktiv II.',
            ne: '“später” जस्तो अस्पष्ट कुरा नलेख्नुहोस् — शिष्ट Konjunktiv II मा ठोस मिति र मध्यवर्ती योजना प्रस्ताव गर्नुहोस्।',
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
        promptTitle: 'Thema: Fremdsprachen im Erwachsenenalter wirksam lernen',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, neben Beruf oder Studium eine Fremdsprache zu lernen.',
            cue: 'Sprachkurs · Lern-App · Sprach-Tandem · Auslandsaufenthalt',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Ablauf, Aufwand, Kosten und Alltagstauglichkeit).',
            cue: 'Fokus: z. B. Sprach-Tandem mit Muttersprachlern',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen dieser gewählten Möglichkeit sachlich gegeneinander ab.',
            cue: 'Einerseits (echte Gespräche, gratis) … andererseits (keine systematische Grammatik)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Danke für deinen spannenden Vortrag! Wie findest du eigentlich eine zuverlässige Tandem-Partnerin, die nicht schon nach zwei Treffen wieder absagt?',
            en: 'Thanks for your engaging talk! How do you actually find a reliable tandem partner who doesn’t cancel after just two meetings?',
            ne: 'तपाईंको रोचक प्रस्तुतिको लागि धन्यवाद! दुई पटक भेटेपछि नभाग्ने भरपर्दो ट्यान्डम पार्टनर कसरी खोज्नुहुन्छ नि?',
          },
          {
            speaker: 'Prüferin (Frau Keller)',
            gender: 'female',
            de: 'Glauben Sie, dass künstliche Intelligenz und Übersetzungs-Apps das aktive Erlernen von Fremdsprachen langfristig überflüssig machen werden?',
            en: 'Do you think artificial intelligence and translation apps will make actively learning foreign languages unnecessary in the long run?',
            ne: 'तपाईंको विचारमा AI र अनुवाद एपले गर्दा भविष्यमा विदेशी भाषा आफैँ सिकिरहन नपर्ने अवस्था आउला?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Fremdsprachen im Erwachsenenalter wirksam lernen“ beleuchten. In einer vernetzten Arbeits- und Studienwelt gibt es dafür ganz unterschiedliche Wege: Man kann klassische Abendkurse an der Volkshochschule besuchen, täglich zwanzig Minuten mit einer Sprach-App trainieren, ein Auslandssemester einlegen oder sich eine Sprach-Tandempartnerin suchen.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema', 'clue'],
              ['klassische Abendkurse an der Volkshochschule besuchen, täglich zwanzig Minuten mit einer Sprach-App trainieren, ein Auslandssemester einlegen oder sich eine Sprach-Tandempartnerin suchen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich das Sprach-Tandem, weil ich damit selbst hervorragende Erfahrungen gemacht habe. Dabei treffen sich zwei Personen mit unterschiedlichen Erstsprachen – zum Beispiel Deutsch und Nepali oder Englisch – einmal pro Woche im Café oder per Videogespräch. Eine halbe Stunde wird ausschließlich in der einen Sprache geredet, die zweite Hälfte in der anderen, und man korrigiert sich gegenseitig freundlich bei Fehlern.',
            marks: [
              ['Genauer vorstellen möchte ich das Sprach-Tandem', 'clue'],
              ['Eine halbe Stunde wird ausschließlich in der einen Sprache geredet, die zweite Hälfte in der anderen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Methode. Ein riesiger Vorteil besteht darin, dass das Tandem kostenlos ist und man echtes, lebendiges Alltagsdeutsch statt steifer Lehrbuchsätze übt; außerdem verliert man schnell die Hemmung vor dem freien Sprechen. Auf der anderen Seite ersetzen Tandempartner keine ausgebildeten Lehrkräfte: Wer komplexe Grammatik oder formelles Schreiben für Prüfungen braucht, stößt damit allein an Grenzen. Zusammenfassend eignet sich das Tandem ideal als Ergänzung zu einem Kurs. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Rückfragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Methode', 'clue'],
              ['dass das Tandem kostenlos ist und man echtes, lebendiges Alltagsdeutsch statt steifer Lehrbuchsätze übt', 'answer'],
              ['Auf der anderen Seite ersetzen Tandempartner keine ausgebildeten Lehrkräfte', 'answer'],
              ['ich freue mich jetzt auf Ihre Rückfragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Danke für deinen spannenden Vortrag! Wie findest du eigentlich eine zuverlässige Tandem-Partnerin, die nicht schon nach zwei Treffen wieder absagt?',
            marks: [
              ['eine zuverlässige Tandem-Partnerin', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr gute Frage, denn das Problem kenne ich gut! Am besten funktioniert es über die offiziellen Tandem-Börsen der Hochschulen statt über anonyme Apps. Außerdem vereinbare ich schon beim ersten Treffen einen festen wöchentlichen Termin und ein kleines Gesprächsthema – diese Verbindlichkeit hält beide Seiten bei der Stange.',
            marks: [
              ['Das ist eine sehr gute Frage', 'clue'],
              ['über die offiziellen Tandem-Börsen der Hochschulen', 'answer'],
              ['einen festen wöchentlichen Termin und ein kleines Gesprächsthema', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Write only keywords during your 15-minute prep — reading full sentences drops your Delivery score fast. Announce every structural step clearly (“Genauer vorstellen möchte ich …”, “Kommen wir zu den Vor- und Nachteilen …”) and answer Q&A with a concrete example.',
          ne: '१५ मिनेटको तयारीमा मुख्य शब्द मात्र टिप्नुहोस् — पूरै वाक्य हेरेर पढे अंक घट्छ। हरेक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र प्रश्नोत्तरमा ठोस उदाहरणसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Budget 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Use 8 minutes to jot 4 short keyword lists for Teil 1 and keep 7 minutes free to prepare your Teil 2 debate arguments.',
            ne: 'भाग १ का ४ बुँदाको मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost clearly', ne: '२. स्पष्ट संकेत शब्द बोल्नुहोस्' },
            en: 'Link every card aloud so examiners can tick off your structure effortlessly without interrupting.',
            ne: 'प्रत्येक कार्डलाई स्पष्ट संकेत शब्दले जोड्नुहोस् ताकि परीक्षकले सजिलै संरचना पछ्याउन सकून्।',
          },
          {
            label: { en: '3. Handle Q&A warmly', ne: '३. प्रश्नोत्तर सहजै सम्हाल्नुहोस्' },
            en: 'Open with “Das ist eine sehr gute Frage …” and give 2–3 focused sentences instead of a one-word reply.',
            ne: '“Das ist eine sehr gute Frage …” बाट सुरु गरेर एक-दुई शब्दको सट्टा २–३ स्पष्ट वाक्यमा जवाफ दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollten Hochschulen alle Vorlesungen verpflichtend auch als Video-Aufzeichnung bereitstellen?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob eine Aufzeichnungspflicht für Vorlesungen sinnvoll ist oder nicht.',
            cue: 'Meiner Überzeugung nach … / Ich stehe einer Pflicht kritisch gegenüber …',
          },
          {
            head: '2. Chancengleichheit (Pro)',
            prompt: 'Studierende mit Nebenjob, Krankheit, Pflegeaufgaben oder Sprachbarrieren können Inhalte in eigenem Tempo nacharbeiten.',
            cue: 'Flexibilität & Barrierefreiheit',
          },
          {
            head: '3. Campusleben & Datenschutz (Kontra)',
            prompt: 'Gefahr leerer Hörsäle · geringerer direkter Austausch · Sorge von Lehrenden und Studierenden vor dauerhafter Aufzeichnung.',
            cue: 'Präsenzkultur & Datenschutz',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Bedenken Ihres Partners auf und einigen Sie sich in der letzten Minute auf eine praktikable Regelung.',
            cue: 'Könnten wir uns auf folgenden Mittelweg einigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Aber wenn jede Vorlesung automatisch online abrufbar ist, kommt doch bald niemand mehr morgens um acht in den Hörsaal! Dann stirbt das ganze Campusleben aus.',
            en: 'But if every lecture is automatically online, soon nobody will show up at 8 a.m. in the lecture hall! The whole campus community will die out.',
            ne: 'तर हरेक लेक्चर अनलाइनमै पाइने भए बिहान ८ बजे हलमा कोही आउँदैन नि! अनि कलेजको क्याम्पस लाइफ नै सकिन्छ।',
          },
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Und was ist mit dem Datenschutz? Viele Studierende trauen sich gar keine kritische Zwischenfrage mehr zu stellen, wenn ihre Stimme für Jahre im Netz gespeichert bleibt.',
            en: 'And what about privacy? Many students won’t dare ask a critical question if their voice stays stored online for years.',
            ne: 'अनि प्राइभेसीको कुरा के त? आफ्नो आवाज वर्षौँसम्म इन्टरनेटमा रहने भए धेरै विद्यार्थीले प्रश्न सोध्नै डराउँछन् नि।',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt mit unserer Streitfrage starten. Ich spreche mich klar dafür aus, dass Hochschulen große Vorlesungen grundsätzlich auch als Aufzeichnung anbieten. Für Studierende, die zwanzig Stunden pro Woche arbeiten müssen, kleine Kinder betreuen oder Deutsch als Fremdsprache noch verfestigen, ist die Möglichkeit zum Zurückspulen eine enorme Erleichterung.',
            marks: [
              ['Ich spreche mich klar dafür aus, dass Hochschulen große Vorlesungen grundsätzlich auch als Aufzeichnung anbieten', 'answer'],
              ['die Möglichkeit zum Zurückspulen eine enorme Erleichterung', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Den sozialen Gedanken kann ich zwar gut nachvollziehen, aber bei einer generellen Pflicht sehe ich ein großes Risiko. Wenn alle Inhalte bequem vom Sofa aus abrufbar sind, bleiben die Hörsäle bald halb leer. Gerade der spontane Austausch vor und nach der Vorlesung macht das Studium doch erst lebendig.',
            marks: [
              ['Den sozialen Gedanken kann ich zwar gut nachvollziehen, aber', 'clue'],
              ['bleiben die Hörsäle bald halb leer', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen wichtigen Punkt an – niemand möchte einen ausgestorbenen Campus. Allerdings zeigen Erfahrungen vieler Universitäten, dass Studierende trotz Videos weiterhin zu guten Vorlesungen kommen, solange dort aktiv diskutiert wird. Wer hingegen krank im Bett liegt oder Schichtdienst hat, verpasst sonst den gesamten Anschluss.',
            marks: [
              ['Da sprichst du einen wichtigen Punkt an', 'clue'],
              ['Allerdings zeigen Erfahrungen vieler Universitäten', 'clue'],
              ['Wer hingegen krank im Bett liegt oder Schichtdienst hat, verpasst sonst den gesamten Anschluss', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Stimmt, bei Krankheit ist das ein starkes Argument. Trotzdem bereitet mir der Datenschutz Sorgen: Viele Kommilitonen trauen sich keine kritischen Fragen mehr zu stellen, wenn jede Wortmeldung dauerhaft gespeichert und vielleicht sogar weitergeleitet wird.',
            marks: [
              ['bereitet mir der Datenschutz Sorgen', 'clue'],
              ['wenn jede Wortmeldung dauerhaft gespeichert', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das überzeugt mich absolut – offene Fragen dürfen nie aus Angst vor Kameras verstummen. Wie wäre folgender Kompromiss: Bei großen Einführungsvorlesungen werden nur die Folien und der Vortrag der Dozierenden aufgenommen, Fragerunden am Ende werden pausiert, und die Videos liegen geschützt im internen Portal bis zum Ende des jeweiligen Semesters. Kleine Diskussionsseminare bleiben komplett aufzeichnungsfrei.',
            marks: [
              ['Das überzeugt mich absolut', 'clue'],
              ['Wie wäre folgender Kompromiss', 'clue'],
              ['nur die Folien und der Vortrag der Dozierenden aufgenommen, Fragerunden am Ende werden pausiert', 'answer'],
              ['Kleine Diskussionsseminare bleiben komplett aufzeichnungsfrei', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Mit dieser Lösung bin ich völlig einverstanden! So schützen wir den Datenschutz und die freie Debatte in Seminaren, helfen aber gleichzeitig allen, die Vorlesungen flexibel nachholen müssen. Halten wir das als gemeinsames Ergebnis fest.',
            marks: [
              ['Mit dieser Lösung bin ich völlig einverstanden', 'clue'],
              ['Halten wir das als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Goethe B2 awards top Interaction points when you directly pick up your partner’s last objection (“Da sprichst du einen wichtigen Punkt an …”, “Das überzeugt mich absolut …”) before countering or proposing a nuanced compromise.',
          ne: 'साथीको भर्खरैको तर्क समातेर (“Da sprichst du einen wichtigen Punkt an …”, “Das überzeugt mich absolut …”) जवाफ फर्काए र अन्त्यमा व्यावहारिक सम्झौता निकाले B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both sides', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Jot 2 strong reasons for your stance, 2 partner objections you expect, and 1 middle-ground compromise during prep.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ बीचको समाधान टिप्नुहोस्।',
          },
          {
            label: { en: '2. Bounce every turn', ne: '२. हरेक पालो जोडेर फर्काउनुहोस्' },
            en: 'Keep turns to 30–40 seconds, acknowledge your partner’s point first, then add your counterpoint.',
            ne: 'एक पालो ३०–४० सेकेन्ड मात्र बोल्नुहोस्: पहिला साथीको कुरा बुझेको जनाउनुहोस् अनि आफ्नो तर्क राख्नुहोस्।',
          },
          {
            label: { en: '3. Close together', ne: '३. सँगै निष्कर्ष निकाल्नुहोस्' },
            en: 'Around minute 4, invite agreement with “Wie wäre folgender Kompromiss …” so both speakers finish decisively.',
            ne: 'चौथो मिनेटतिर “Wie wäre folgender Kompromiss …” भनेर स्पष्ट साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_04
