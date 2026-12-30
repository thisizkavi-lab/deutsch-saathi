// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 13
// Theme: Schule, Prüfungen & Leistungsbewertung (Noten abschaffen?, Handyverbot an Schulen, Ganztagsschule, Berufsorientierung statt Abitur-Zwang, Prüfungsordnung VHS)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_13 = {
  id: 'b2-13',
  level: 'b2',
  title: 'Übungssatz 13 · Schule, Prüfungen & Leistungsbewertung',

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
            prompt: 'Die Lernberatung am Gymnasium ist während der Osterferien täglich geöffnet.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wofür brauchen Schülerinnen und Schüler eine vorherige Anmeldung?',
            options: [
              { key: 'a', label: 'a', text: 'Für das Ausleihen von Wörterbüchern im Leseraum.' },
              { key: 'b', label: 'b', text: 'Für die Nutzung der ruhigen Einzelarbeitsplätze.' },
              { key: 'c', label: 'c', text: 'Für die kostenlosen Prüfungssimulationen in Mathematik.' },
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
                speaker: 'Timo',
                gender: 'male',
                de: 'Na, Hannah, wie fandest du gestern den ersten Zeugnisabend an der neuen Realschule? Unsere Kinder haben in der fünften Klasse ja gar keine Ziffernnoten mehr bekommen, sondern nur diese vierseitigen Lernentwicklungsberichte.',
                marks: [
                  ['gar keine Ziffernnoten mehr bekommen, sondern nur diese vierseitigen Lernentwicklungsberichte', 'clue'],
                ],
              },
              {
                speaker: 'Hannah',
                gender: 'female',
                de: 'Ehrlich gesagt war meine eigene Familie anfangs ziemlich skeptisch und meinte, ohne Zahlen fehle der Maßstab. Ich persönlich finde die ausführlichen Berichte aber großartig. Bei einer bloßen Drei in Deutsch wusste man früher nie, wo es eigentlich hakt. Jetzt sehe ich genau, dass Lea wunderbar frei erzählen kann, aber bei der Zeichensetzung gezielt üben sollte.',
                marks: [
                  ['war meine eigene Familie anfangs ziemlich skeptisch', 'trap'],
                  ['Ich persönlich finde die ausführlichen Berichte aber großartig', 'answer'],
                  ['dass Lea wunderbar frei erzählen kann, aber bei der Zeichensetzung gezielt üben sollte', 'clue'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Die Idee an sich verstehe ich schon, und die Lehrkräfte haben sich für die persönlichen Elterngespräche wirklich viel Zeit genommen. Auch zusätzliche Gebühren für die gedruckten Mappen mussten wir nicht zahlen. Mich stört allerdings gewaltig, dass die Texte voller verschachtelter Fachbegriffe aus der Pädagogik stecken – ohne Erklärungen verstehe ich manchmal kaum, ob mein Sohn das Lernziel nun erreicht hat oder nicht.',
                marks: [
                  ['die Lehrkräfte haben sich für die persönlichen Elterngespräche wirklich viel Zeit genommen', 'trap'],
                  ['zusätzliche Gebühren für die gedruckten Mappen mussten wir nicht zahlen', 'trap'],
                  ['dass die Texte voller verschachtelter Fachbegriffe aus der Pädagogik stecken – ohne Erklärungen verstehe ich manchmal kaum, ob mein Sohn das Lernziel nun erreicht hat oder nicht', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Hannah begrüßt es, dass ihre Tochter in der fünften Klasse schriftliche Lernberichte statt Ziffernnoten erhält.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Fremdmeinung-vs.-Ich-Falle',
                  en: 'Others’ doubts vs. own stance trap',
                  ne: 'अरूको शंका र आफ्नै धारणा छुट्याउने जाल',
                },
                evidence: 'Ich persönlich finde die ausführlichen Berichte aber großartig.',
                explain: {
                  en: 'Only Hannah’s relatives were skeptical at first; Hannah herself strongly supports the detailed written reports because they pinpoint concrete strengths and gaps.',
                  ne: 'सुरुमा त Hannah को परिवार मात्र शंकालु थियो; Hannah आफैँले चाहिँ विस्तृत लिखित प्रतिवेदन एकदमै राम्रो छ भनेर समर्थन गर्छिन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was kritisiert Timo an den neuen Lernentwicklungsberichten?',
                options: [
                  { key: 'a', label: 'a', text: 'Die zusätzlichen Kosten für die gedruckten Zeugnismappen.' },
                  { key: 'b', label: 'b', text: 'Die schwer verständliche Fachsprache in den Bewertungen.' },
                  { key: 'c', label: 'c', text: 'Die zu knapp bemessene Zeit für persönliche Elterngespräche.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Kritik-Falle',
                  en: 'Ruled-out complaints trap',
                  ne: 'नकारिएका गुनासोको जाल',
                },
                evidence: 'dass die Texte voller verschachtelter Fachbegriffe aus der Pädagogik stecken – ohne Erklärungen verstehe ich manchmal kaum, ob mein Sohn das Lernziel nun erreicht hat oder nicht.',
                explain: {
                  en: 'Timo praises the generous time for parent talks and says there were no extra folder fees; his real complaint is the dense pedagogical jargon.',
                  ne: 'Timo ले शिक्षकले अभिभावक भेटमा प्रशस्त समय दिएको र फाइलको थप पैसा नलागेको बताए। उनको वास्तविक गुनासो बुझ्न गाह्रो प्राविधिक भाषाप्रति हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Mansour',
                gender: 'male',
                de: 'Guten Tag, Frau Dietrich. Ich habe gerade das neue Rundschreiben zur Smartphone-Regel gelesen. Stimmt es wirklich, dass unsere Kinder ihre Handys jetzt überhaupt nicht mehr mit auf den Schulweg nehmen dürfen?',
                marks: [
                  ['überhaupt nicht mehr mit auf den Schulweg nehmen dürfen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dietrich',
                gender: 'female',
                de: 'Da kann ich Sie sofort beruhigen, Herr Mansour. Auf dem Weg zur Schule und nachmittags im Schulbus dürfen die Jugendlichen ihre Telefone selbstverständlich weiter dabeihaben. Das Verbot gilt ausschließlich auf dem Schulgelände: Vor der ersten Stunde werden alle Geräte ausgeschaltet und in abschließbaren Fächern im Klassenraum aufbewahrt.',
                marks: [
                  ['Auf dem Weg zur Schule und nachmittags im Schulbus dürfen die Jugendlichen ihre Telefone selbstverständlich weiter dabeihaben', 'answer'],
                  ['Das Verbot gilt ausschließlich auf dem Schulgelände', 'clue'],
                ],
              },
              {
                speaker: 'Herr Mansour',
                gender: 'male',
                de: 'Gut, das beruhigt mich schon. Aber was mache ich, wenn es während des Unterrichts zu Hause einen dringenden familiären Notfall gibt? Kann ich meinem Sohn über seine Smartwatch schreiben oder die Klassenlehrerin direkt anrufen?',
                marks: [
                  ['über seine Smartwatch schreiben', 'trap'],
                  ['die Klassenlehrerin direkt anrufen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dietrich',
                gender: 'female',
                de: 'Smartwatches mit Nachrichtenfunktion müssen ebenfalls ausgeschaltet bleiben, und unsere Lehrkräfte schalten ihre Diensttelefone während des Unterrichts auf lautlos. Im Notfall rufen Sie einfach direkt im Schulsekretariat an – unsere Mitarbeiterinnen informieren Ihr Kind innerhalb weniger Minuten persönlich im Klassenzimmer.',
                marks: [
                  ['Smartwatches mit Nachrichtenfunktion müssen ebenfalls ausgeschaltet bleiben', 'trap'],
                  ['schalten ihre Diensttelefone während des Unterrichts auf lautlos', 'trap'],
                  ['Im Notfall rufen Sie einfach direkt im Schulsekretariat an – unsere Mitarbeiterinnen informieren Ihr Kind innerhalb weniger Minuten persönlich im Klassenzimmer', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Die neue Schulregel verbietet es den Jugendlichen, ihr Smartphone auf dem Schulweg mitzuführen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Geltungsbereich-Falle',
                  en: 'Scope-boundary trap',
                  ne: 'नियम लागू हुने सीमाको जाल',
                },
                evidence: 'Auf dem Weg zur Schule und nachmittags im Schulbus dürfen die Jugendlichen ihre Telefone selbstverständlich weiter dabeihaben. Das Verbot gilt ausschließlich auf dem Schulgelände',
                explain: {
                  en: 'The ban applies solely on school grounds; students are explicitly allowed to carry their phones on the commute and school bus.',
                  ne: 'प्रतिबन्ध स्कुल परिसरभित्र मात्र लागू हुन्छ; स्कुल आउने-जाने बाटो र बसमा फोन बोक्न पूरै अनुमति छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wie können Eltern ihr Kind bei einem dringenden Notfall während des Unterrichts erreichen?',
                options: [
                  { key: 'a', label: 'a', text: 'Durch einen Anruf im Schulsekretariat.' },
                  { key: 'b', label: 'b', text: 'Über eine kurze Nachricht auf der Smartwatch des Kindes.' },
                  { key: 'c', label: 'c', text: 'Über einen direkten Anruf auf dem Handy der Klassenlehrkraft.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte-Wege-Falle',
                  en: 'Ruled-out channels trap',
                  ne: 'बन्द गरिएका माध्यमको जाल',
                },
                evidence: 'Im Notfall rufen Sie einfach direkt im Schulsekretariat an – unsere Mitarbeiterinnen informieren Ihr Kind innerhalb weniger Minuten persönlich im Klassenzimmer.',
                explain: {
                  en: 'Smartwatches must stay switched off and teachers mute work phones in class; parents must call the school office, which notifies the student directly.',
                  ne: 'स्मार्टवाच बन्द राख्नुपर्छ र शिक्षकको फोन साइलेन्ट हुन्छ; आपत पर्दा स्कुलको प्रशासन कार्यालय (Schulsekretariat) मा फोन गर्नुपर्छ।',
                },
              },
            ],
          },

          // --- TEXT 3 (Aufgaben 5–6) ---
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'In Bremen zieht eine gebundene Ganztagsschule derzeit Delegationen aus dem ganzen Bundesgebiet an. Unsere Bildungsreporterin Lena Scholz hat sich angesehen, warum dort weder Kinder noch örtliche Vereine klagen.',
                marks: [
                  ['gebundene Ganztagsschule', 'clue'],
                ],
              },
              {
                speaker: 'Lena Scholz',
                gender: 'female',
                de: 'Auf den ersten Blick wirkt der Schultag bis sechzehn Uhr lang, doch die klassische Trennung von Unterricht und Hausaufgaben gibt es hier kaum noch. Statt abends allein am Küchentisch zu verzweifeln, bearbeiten die Schülerinnen und Schüler fast sämtliche Übungsaufgaben schon am frühen Nachmittag in betreuten Lernbüros direkt an der Schule.',
                marks: [
                  ['wirkt der Schultag bis sechzehn Uhr lang', 'trap'],
                  ['bearbeiten die Schülerinnen und Schüler fast sämtliche Übungsaufgaben schon am frühen Nachmittag in betreuten Lernbüros direkt an der Schule', 'answer'],
                ],
              },
              {
                speaker: 'Lena Scholz',
                gender: 'female',
                de: 'Besonders gespannt war die Nachbarschaft auf die Reaktion der Sport- und Musikvereine, die anfangs einen massiven Mitgliederschwund befürchtet hatten. Zwar ist das warme Mittagessen weiterhin kostenpflichtig und der reguläre Unterricht endet natürlich nicht schon um dreizehn Uhr, aber die Vereine atmen inzwischen erleichtert auf: Ihre Trainerinnen und Chorleiter kommen jetzt nachmittags fest als Kooperationspartner aufs Schulgelände und erreichen sogar Kinder, die früher nie im Verein waren.',
                marks: [
                  ['das warme Mittagessen weiterhin kostenpflichtig', 'trap'],
                  ['endet natürlich nicht schon um dreizehn Uhr', 'trap'],
                  ['Ihre Trainerinnen und Chorleiter kommen jetzt nachmittags fest als Kooperationspartner aufs Schulgelände', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Die Jugendlichen der Bremer Ganztagsschule erledigen den Großteil ihrer Übungsaufgaben bereits während der Schulzeit.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Paraphrase-Bestätigung',
                  en: 'Paraphrased-fact confirmation',
                  ne: 'अर्थ मिल्ने सही तथ्य पहिचान',
                },
                evidence: 'bearbeiten die Schülerinnen und Schüler fast sämtliche Übungsaufgaben schon am frühen Nachmittag in betreuten Lernbüros direkt an der Schule.',
                explain: {
                  en: 'Instead of struggling with homework at home, students finish almost all practice tasks in supervised study rooms during the early afternoon at school.',
                  ne: 'घरमा एक्लै गृहकार्य गर्नुको सट्टा विद्यार्थीले दिउँसो स्कुलकै गाइडेड अध्ययन कक्ष (Lernbüros) मा लगभग सबै अभ्यास सिध्याउँछन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Warum sind die örtlichen Sport- und Musikvereine mit dem Modell inzwischen sehr zufrieden?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil der Unterricht jetzt wieder einheitlich um dreizehn Uhr endet.' },
                  { key: 'b', label: 'b', text: 'Weil die Stadt für alle Vereinsmitglieder das Mittagessen bezahlt.' },
                  { key: 'c', label: 'c', text: 'Weil ihre Übungsleiter eigene Angebote nachmittags direkt an der Schule durchführen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Widerlegte-Details-Falle',
                  en: 'Explicitly-negated details trap',
                  ne: 'खण्डन गरिएका विवरणको जाल',
                },
                evidence: 'Ihre Trainerinnen und Chorleiter kommen jetzt nachmittags fest als Kooperationspartner aufs Schulgelände und erreichen sogar Kinder, die früher nie im Verein waren.',
                explain: {
                  en: 'Lunch is still paid and classes do not end at 1 p.m. Clubs are relieved because their coaches and choir leaders run afternoon programs directly on campus.',
                  ne: 'दिउँसोको खाना अझै सशुल्क छ र कक्षा १ बजे सकिँदैन। क्लबका प्रशिक्षकले दिउँसो स्कुलभित्रै कार्यक्रम चलाउन पाएर नयाँ बच्चा समेट्न सकेकाले उनीहरू खुसी छन्।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Sag mal, Lakshmi, nächste Woche habe ich meine erste große mündliche Prüfung in Geschichte und mein Herz rast schon beim bloßen Gedanken daran. Soll ich am Abend vorher am besten bis spät in die Nacht noch einmal alle Karteikarten durchpauken?',
                marks: [
                  ['am Abend vorher am besten bis spät in die Nacht noch einmal alle Karteikarten durchpauken', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Bitte mach genau diesen Fehler nicht, Philipp! Vor meinem ersten Kolloquium habe ich genau das getan, kaum geschlafen und saß dann am nächsten Morgen völlig blockiert vor der Kommission. Spätestens um achtzehn Uhr solltest du am Vorabend alle Unterlagen weglegen, eine Runde spazieren gehen und rechtzeitig schlafen.',
                marks: [
                  ['Bitte mach genau diesen Fehler nicht', 'answer'],
                  ['Spätestens um achtzehn Uhr solltest du am Vorabend alle Unterlagen weglegen', 'clue'],
                ],
              },
              {
                speaker: 'Philipp',
                gender: 'male',
                de: 'Okay, das merke ich mir. Und wie hast du dich in den Tagen davor so sicher gemacht? Hast du deinen Vortrag Wort für Wort auswendig gelernt oder einfach stundenlang still in der Bibliothek nachgelesen?',
                marks: [
                  ['Wort für Wort auswendig gelernt', 'trap'],
                  ['stundenlang still in der Bibliothek nachgelesen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Vom stillen Nachlesen merke ich mir leider kaum etwas, und auswendig gelernte Texte sind gefährlich – vergisst man ein einziges Wort, verliert man komplett den Faden. Am allermeisten geholfen hat mir, drei Tage lang vor zwei Freundinnen jeweils fünf Minuten frei zu meinen Stichpunkten zu sprechen und mir danach ehrliche Rückfragen stellen zu lassen.',
                marks: [
                  ['Vom stillen Nachlesen merke ich mir leider kaum etwas', 'trap'],
                  ['auswendig gelernte Texte sind gefährlich', 'trap'],
                  ['Am allermeisten geholfen hat mir, drei Tage lang vor zwei Freundinnen jeweils fünf Minuten frei zu meinen Stichpunkten zu sprechen und mir danach ehrliche Rückfragen stellen zu lassen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Lakshmi empfiehlt Philipp, am Abend vor der Prüfung bis spät in die Nacht seine Karteikarten zu wiederholen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Warnung-vs.-Empfehlung-Falle',
                  en: 'Warning vs. advice trap',
                  ne: 'चेतावनी र सुझाव उल्ट्याउने जाल',
                },
                evidence: 'Bitte mach genau diesen Fehler nicht, Philipp! ... Spätestens um achtzehn Uhr solltest du am Vorabend alle Unterlagen weglegen',
                explain: {
                  en: 'Lakshmi explicitly warns Philipp against late-night cramming (“mach genau diesen Fehler nicht”) and tells him to put all notes away by 6 p.m.',
                  ne: 'लक्ष्मीले राति अबेरसम्म घोकिरहने गल्ती पटक्कै नगर्न चेतावनी दिँदै बेलुका ६ बजे नै किताब थन्क्याउन सल्लाह दिन्छिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Welche Vorbereitungsmethode hat Lakshmi bei mündlichen Prüfungen am wirksamsten geholfen?',
                options: [
                  { key: 'a', label: 'a', text: 'Das mehrstündige stille Lesen von Zusammenfassungen in der Bibliothek.' },
                  { key: 'b', label: 'b', text: 'Das freie Vortragen anhand von Stichpunkten vor Freundinnen samt Rückfragen.' },
                  { key: 'c', label: 'c', text: 'Das wörtliche Auswendiglernen eines komplett geschriebenen Vortragstextes.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verworfene-Techniken-Falle',
                  en: 'Rejected-methods trap',
                  ne: 'अस्वीकार गरिएका तरिकाको जाल',
                },
                evidence: 'Am allermeisten geholfen hat mir, drei Tage lang vor zwei Freundinnen jeweils fünf Minuten frei zu meinen Stichpunkten zu sprechen und mir danach ehrliche Rückfragen stellen zu lassen.',
                explain: {
                  en: 'Silent reading barely sticks and word-for-word memorization risks losing the thread; practicing 5-minute free talks from keywords with two friends helped most.',
                  ne: 'चुपचाप पढ्दा याद नहुने र शब्द-शब्द घोक्दा बीचमै अड्किने डर हुने भएकाले साथीअगाडि मुख्य बुँदा हेरेर ५ मिनेट स्वतन्त्र बोल्ने र प्रश्नोत्तर गर्ने अभ्यास सबैभन्दा उपयोगी भयो।',
                },
              },
            ],
          },

          // --- TEXT 5 (Aufgaben 9–10) ---
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Zum Abschluss noch ein Hinweis für Schülerinnen und Schüler ab der achten Klasse sowie ihre Familien: Am kommenden Freitagnachmittag öffnet das städtische Berufsbildungszentrum seine Türen zum „Tag der offenen Werkstätten“. Projektleiter Frank Böttcher stellt das Konzept vor.',
                marks: [
                  ['Tag der offenen Werkstätten', 'clue'],
                ],
              },
              {
                speaker: 'Herr Böttcher',
                gender: 'male',
                de: 'Viele Jugendliche scheuen klassische Ausbildungsmessen, weil sie glauben, dort sofort eine perfekte Bewerbungsmappe und gute Zeugnisse vorlegen zu müssen. Bei uns läuft das bewusst anders: Niemand fragt nach Noten oder Lebensläufen. Die Jugendlichen gehen direkt an die Werkbänke, können unter Anleitung Platinen löten, kleine Programme testen oder Holzverbindungen bauen und ganz entspannt mit Auszubildenden ins Gespräch kommen.',
                marks: [
                  ['sofort eine perfekte Bewerbungsmappe und gute Zeugnisse vorlegen zu müssen', 'trap'],
                  ['Niemand fragt nach Noten oder Lebensläufen. Die Jugendlichen gehen direkt an die Werkbänke, können unter Anleitung Platinen löten, kleine Programme testen oder Holzverbindungen bauen', 'answer'],
                ],
              },
              {
                speaker: 'Herr Böttcher',
                gender: 'male',
                de: 'Verbindliche Einstellungstests gibt es selbstverständlich nicht, und unser beliebter Stand für kostenlose Bewerbungsfotos war schon im vergangenen Jahr ein Renner. Ganz neu im Programm sind diesmal moderierte Gesprächsrunden speziell für Eltern: Dort zeigen Betriebe und Kammern anschaulich, welche Karrierewege und Verdienstmöglichkeiten eine duale Ausbildung heute auch ohne Abitur eröffnet.',
                marks: [
                  ['Verbindliche Einstellungstests gibt es selbstverständlich nicht', 'trap'],
                  ['Stand für kostenlose Bewerbungsfotos war schon im vergangenen Jahr ein Renner', 'trap'],
                  ['Ganz neu im Programm sind diesmal moderierte Gesprächsrunden speziell für Eltern', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Beim „Tag der offenen Werkstätten“ können Jugendliche Berufe praktisch testen, ohne Zeugnisse mitzubringen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Erwartung-widerlegt-Bestätigung',
                  en: 'Expectation-vs.-reality check',
                  ne: 'अपेक्षा र वास्तविकता छुट्याउने प्रश्न',
                },
                evidence: 'Niemand fragt nach Noten oder Lebensläufen. Die Jugendlichen gehen direkt an die Werkbänke, können unter Anleitung Platinen löten, kleine Programme testen oder Holzverbindungen bauen',
                explain: {
                  en: 'No grades, certificates, or résumés are asked for; teens head straight to the workbenches to try hands-on technical and craft tasks.',
                  ne: 'त्यहाँ कुनै मार्कसिट वा बायोडाटा माग्दैनन्; विद्यार्थी सिधै वर्कबेन्चमा गएर व्यावहारिक सीप अभ्यास गर्न पाउँछन्।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Welches Angebot steht in diesem Jahr zum ersten Mal auf dem Programm?',
                options: [
                  { key: 'a', label: 'a', text: 'Eigene Informationsrunden für Eltern über Perspektiven nach einer Ausbildung.' },
                  { key: 'b', label: 'b', text: 'Ein kostenfreier Fotostand für professionelle Bewerbungsbilder.' },
                  { key: 'c', label: 'c', text: 'Schriftliche Eignungstests für technische Ausbildungsberufe.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Schon-letztes-Jahr-Falle',
                  en: 'Already-last-year trap',
                  ne: 'पोहोरै भइसकेको कार्यक्रमको जाल',
                },
                evidence: 'Ganz neu im Programm sind diesmal moderierte Gesprächsrunden speziell für Eltern: Dort zeigen Betriebe und Kammern anschaulich, welche Karrierewege und Verdienstmöglichkeiten eine duale Ausbildung heute auch ohne Abitur eröffnet.',
                explain: {
                  en: 'Aptitude tests are ruled out and the free photo booth already existed last year. Brand new this year are moderated parent sessions on dual-training career paths.',
                  ne: 'लिखित परीक्षण हुँदैन र फोटो बुथ त पोहोरै थियो। यसपालि बिल्कुल नयाँ कार्यक्रम भनेको अभिभावकका लागि तालिमपछिका अवसर देखाउने छलफल हो।',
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
          'Sie hören im Radio ein Interview mit der Schulleiterin Dr. Kerstin Falkenberg über Leistungsbewertung ohne klassische Ziffernnoten. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Seit wie vielen Jahren verzichtet die Schule von Dr. Falkenberg bis Klasse acht auf Ziffernnoten?',
          options: [
            { key: 'a', label: 'a', text: 'Seit sechs Jahren.' },
            { key: 'b', label: 'b', text: 'Seit zwei Jahren.' },
            { key: 'c', label: 'c', text: 'Seit zwölf Jahren.' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Interview',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Herzlich willkommen bei „Bildung heute“. Mein Gast im Studio ist Dr. Kerstin Falkenberg, Leiterin der Elisabeth-Selbert-Gesamtschule. Seit genau sechs Jahren verzichtet Ihre Schule bis zur achten Klasse vollständig auf klassische Ziffernnoten von eins bis sechs. Was hat damals eigentlich den Ausschlag gegeben – ein Drängen der Elternschaft nach schwachen Mathe-Ergebnissen oder eine Sparvorgabe aus dem Ministerium?',
                marks: [
                  ['Seit genau sechs Jahren', 'clue'],
                  ['Drängen der Elternschaft nach schwachen Mathe-Ergebnissen', 'trap'],
                  ['Sparvorgabe aus dem Ministerium', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Falkenberg',
                gender: 'female',
                de: 'Weder noch. Das Ministerium hat uns lediglich den rechtlichen Spielraum gelassen, und viele Eltern waren anfangs sogar eher vorsichtig. Auslöser war eine wiederkehrende Beobachtung in unseren eigenen Klassenräumen: Sobald eine Vier oder Fünf drohte, versuchten Jugendliche ihre Wissenslücken geschickt zu verbergen, statt offen Fragen zu stellen. Angst vor schlechten Ziffern blockierte genau das ehrliche Lernen, das wir eigentlich fördern wollten.',
                marks: [
                  ['Weder noch', 'trap'],
                  ['Sobald eine Vier oder Fünf drohte, versuchten Jugendliche ihre Wissenslücken geschickt zu verbergen, statt offen Fragen zu stellen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wenn es keine Zahlen auf dem Zeugnis gibt, wie erfahren Jugendliche und Familien dann überhaupt, wo sie fachlich stehen? Arbeiten Sie mit wöchentlichen Ranglisten im digitalen Klassenbuch oder mit kurzen Sprachnachrichten nach jeder Stunde?',
                marks: [
                  ['wöchentlichen Ranglisten im digitalen Klassenbuch', 'trap'],
                  ['kurzen Sprachnachrichten nach jeder Stunde', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Falkenberg',
                gender: 'female',
                de: 'Ranglisten würden ja nur den ungesunden Vergleich verschärfen, und ständige Sprachnachrichten wären im Alltag kaum zu bewältigen. Wir nutzen stattdessen übersichtliche Kompetenzraster in jedem Fach, die genau zeigen, welche Fähigkeiten bereits sicher sitzen. Ergänzt werden diese Raster zweimal im Jahr durch dreißigminütige Lernentwicklungsgespräche, in denen Jugendliche, Eltern und Lehrkraft gemeinsam realistische Ziele für die nächsten Monate festlegen.',
                marks: [
                  ['Ranglisten würden ja nur den ungesunden Vergleich verschärfen', 'trap'],
                  ['Wir nutzen stattdessen übersichtliche Kompetenzraster in jedem Fach', 'answer'],
                  ['zweimal im Jahr durch dreißigminütige Lernentwicklungsgespräche, in denen Jugendliche, Eltern und Lehrkraft gemeinsam realistische Ziele für die nächsten Monate festlegen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Kritiker behaupten oft, dass ohne Zifferndruck gerade Kinder mit Lernschwierigkeiten den Anschluss verlieren. Wie erleben Sie diese Gruppe im Schulalltag?',
                marks: [
                  ['Kinder mit Lernschwierigkeiten', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Falkenberg',
                gender: 'female',
                de: 'Bei uns erleben wir genau das Gegenteil. Natürlich haben diese Kinder genauso viele Pflichtstunden wie alle anderen und schreiben später exakt dieselben zentralen Abschlussprüfungen. Aber im Kompetenzraster wird sichtbar, wenn jemand drei neue Aufgabentypen gemeistert hat – selbst wenn der Weg zur Spitze noch weit ist. Wer kleine Fortschritte schwarz auf weiß sieht, bleibt motiviert und gibt deutlich seltener frustriert auf.',
                marks: [
                  ['genauso viele Pflichtstunden wie alle anderen und schreiben später exakt dieselben zentralen Abschlussprüfungen', 'trap'],
                  ['Wer kleine Fortschritte schwarz auf weiß sieht, bleibt motiviert und gibt deutlich seltener frustriert auf', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Das klingt fast zu reibungslos. Gab es denn bei der Einführung keine handfesten Probleme im Kollegium – etwa mangelnde Computer oder Widerstand gegen den engen Austausch mit Familien?',
                marks: [
                  ['mangelnde Computer oder Widerstand gegen den engen Austausch mit Familien', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Falkenberg',
                gender: 'female',
                de: 'Oh doch, wir haben anfangs kräftig Lehrgeld gezahlt! Die technische Ausstattung stand schnell bereit, und den engeren Kontakt zu den Familien schätzten fast alle Kolleginnen. Was wir aber völlig unterschätzt hatten, war der enorme Zeitaufwand beim Formulieren individueller Rückmeldungen: Statt eine Zahl einzutragen, saßen manche Lehrkräfte abends doppelt so lange am Schreibtisch, bis wir kluge Textbausteine und feste Teamstunden dafür eingerichtet haben.',
                marks: [
                  ['Die technische Ausstattung stand schnell bereit', 'trap'],
                  ['den engeren Kontakt zu den Familien schätzten fast alle Kolleginnen', 'trap'],
                  ['war der enorme Zeitaufwand beim Formulieren individueller Rückmeldungen: Statt eine Zahl einzutragen, saßen manche Lehrkräfte abends doppelt so lange am Schreibtisch', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Ab der neunten Klasse führen Sie dann wegen der offiziellen Abschlusszeugnisse doch wieder reguläre Noten ein. Erleben die Jugendlichen diesen Übergang als Kulturschock?',
                marks: [
                  ['Ab der neunten Klasse', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Falkenberg',
                gender: 'female',
                de: 'Überhaupt nicht, das zeigen unsere Auswertungen sehr eindeutig. Weder melden Familien ihre Kinder plötzlich massenhaft bei privaten Nachhilfeinstituten an, noch verweigern die Jugendlichen Klassenarbeiten. Im Gegenteil: Bei den landesweiten Vergleichsarbeiten in Klasse neun schneiden unsere Klassen im Schnitt genauso stark ab wie vergleichbare Regelschulen, gehen aber spürbar gelassener mit Fehlern um.',
                marks: [
                  ['Weder melden Familien ihre Kinder plötzlich massenhaft bei privaten Nachhilfeinstituten an, noch verweigern die Jugendlichen Klassenarbeiten', 'trap'],
                  ['Bei den landesweiten Vergleichsarbeiten in Klasse neun schneiden unsere Klassen im Schnitt genauso stark ab wie vergleichbare Regelschulen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Schluss eine Grundsatzfrage: Sollten Ihrer Meinung nach sämtliche Schulen und Abschlussprüfungen in Deutschland Ziffernnoten abschaffen?',
                marks: [
                  ['sämtliche Schulen und Abschlussprüfungen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Falkenberg',
                gender: 'female',
                de: 'So absolut würde ich das nicht fordern. Dass nur kleine Privatschulen neue Wege gehen können, widerlegen wir zwar jeden Tag, aber für Bewerbungen und Hochschulzugänge braucht es am Ende der Schulzeit durchaus vergleichbare Maßstäbe. Entscheidend ist nicht der ideologische Streit für oder gegen Zahlen, sondern eine ehrliche, regelmäßige Rückmeldekultur, die Stärken und nächste Lernschritte klarmacht – notfalls auch ergänzend zu klassischen Noten.',
                marks: [
                  ['So absolut würde ich das nicht fordern', 'trap'],
                  ['Dass nur kleine Privatschulen neue Wege gehen können, widerlegen wir zwar jeden Tag', 'trap'],
                  ['eine ehrliche, regelmäßige Rückmeldekultur, die Stärken und nächste Lernschritte klarmacht – notfalls auch ergänzend zu klassischen Noten', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was war der eigentliche Grund für die Abschaffung der Ziffernnoten bis Klasse acht?',
                options: [
                  { key: 'a', label: 'a', text: 'Heftige Beschwerden der Eltern wegen schlechter Mathematik-Ergebnisse.' },
                  { key: 'b', label: 'b', text: 'Eine verbindliche Sparmaßnahme des zuständigen Kultusministeriums.' },
                  { key: 'c', label: 'c', text: 'Die Erfahrung, dass Angst vor schlechten Noten offenes Nachfragen verhinderte.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weder-noch-Falle',
                  en: 'Neither-nor elimination trap',
                  ne: 'दुवै अनुमान नकार्ने जाल',
                },
                evidence: 'Sobald eine Vier oder Fünf drohte, versuchten Jugendliche ihre Wissenslücken geschickt zu verbergen, statt offen Fragen zu stellen.',
                explain: {
                  en: 'She rejects both parent pressure and ministry cutbacks (“Weder noch”); fear of poor grades made students hide knowledge gaps instead of asking honest questions.',
                  ne: 'उनले अभिभावकको दबाब र मन्त्रालयको बचत नियम दुवै अस्वीकार गरिन्; नराम्रो नम्बरको डरले विद्यार्थीले कमजोरी लुकाउन थालेको अनुभव मुख्य कारण थियो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wie informiert die Schule Schülerinnen, Schüler und Eltern über den Leistungsstand?',
                options: [
                  { key: 'a', label: 'a', text: 'Mithilfe fachlicher Kompetenzraster und halbjährlicher Entwicklungsgespräche.' },
                  { key: 'b', label: 'b', text: 'Über wöchentliche Ranglisten im digitalen Klassenbuch.' },
                  { key: 'c', label: 'c', text: 'Durch kurze Sprachnachrichten der Lehrkräfte nach jeder Unterrichtsstunde.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderator-Suggestivfalle',
                  en: 'Host-suggestion distractor trap',
                  ne: 'प्रस्तोताको अनुमानित विकल्प जाल',
                },
                evidence: 'Wir nutzen stattdessen übersichtliche Kompetenzraster in jedem Fach ... Ergänzt werden diese Raster zweimal im Jahr durch dreißigminütige Lernentwicklungsgespräche, in denen Jugendliche, Eltern und Lehrkraft gemeinsam realistische Ziele für die nächsten Monate festlegen.',
                explain: {
                  en: 'She rejects rankings and constant voice memos; instead, subject competence grids and semi-annual 30-minute learning conferences guide students and parents.',
                  ne: 'उनले र्‍याङ्किङ र भ्वाइस म्यासेज अस्वीकार गर्दै विषयगत दक्षता तालिका (Kompetenzraster) र वर्षको दुई पटक हुने सिकाइ छलफल प्रयोग गर्ने बताइन्।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welchen Vorteil sieht Dr. Falkenberg bei dem System für schwächere Lernende?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie müssen insgesamt weniger Pflichtstunden pro Woche absolvieren.' },
                  { key: 'b', label: 'b', text: 'Sie nehmen kleine Fortschritte klarer wahr und verlieren seltener den Mut.' },
                  { key: 'c', label: 'c', text: 'Sie erhalten am Schulende deutlich vereinfachte Abschlussprüfungen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gleichheits-Ausschluss-Falle',
                  en: 'Unchanged-requirements trap',
                  ne: 'नबदलिएका नियमको जाल',
                },
                evidence: 'Wer kleine Fortschritte schwarz auf weiß sieht, bleibt motiviert und gibt deutlich seltener frustriert auf.',
                explain: {
                  en: 'Class hours and final exams remain identical; seeing small concrete steps documented in writing keeps struggling learners motivated.',
                  ne: 'कक्षाको समय र अन्तिम जाँच सबैको बराबर छ; साना प्रगति स्पष्ट लिखित रूपमा देखिँदा कमजोर विद्यार्थीले हार मान्न छाड्छन्।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Welche Schwierigkeit trat im Kollegium während der Umstellung tatsächlich auf?',
                options: [
                  { key: 'a', label: 'a', text: 'Viele Lehrkräfte lehnten die häufigeren Gespräche mit Eltern ab.' },
                  { key: 'b', label: 'b', text: 'Das Schreiben persönlicher Rückmeldungen bedeutete anfangs sehr viel Mehrarbeit.' },
                  { key: 'c', label: 'c', text: 'Es mangelte lange Zeit an funktionierenden Computern in der Schule.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Entkräftete-Vermutungen-Falle',
                  en: 'Disproved-guesses trap',
                  ne: 'गलत ठहरिएका अनुमानको जाल',
                },
                evidence: 'Was wir aber völlig unterschätzt hatten, war der enorme Zeitaufwand beim Formulieren individueller Rückmeldungen: Statt eine Zahl einzutragen, saßen manche Lehrkräfte abends doppelt so lange am Schreibtisch',
                explain: {
                  en: 'Computers were ready and teachers welcomed closer family contact; the underestimated challenge was the heavy evening workload of drafting personal reports.',
                  ne: 'कम्प्युटर तयार थिए र शिक्षकलाई अभिभावक भेट मन परेको थियो; वास्तविक समस्या व्यक्तिगत प्रतिवेदन लेख्दा दोब्बर समय लाग्नु थियो।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wie verläuft laut der Schulleiterin der Übergang zu regulären Noten ab Klasse neun?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Klassen erreichen bei zentralen Tests vergleichbare Ergebnisse wie Regelschulen.' },
                  { key: 'b', label: 'b', text: 'Zahlreiche Eltern melden ihre Kinder aus Sorge bei privaten Nachhilfeschulen an.' },
                  { key: 'c', label: 'c', text: 'Ein Großteil der Jugendlichen weigert sich, schriftliche Klassenarbeiten zu schreiben.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinte-Szenarien-Falle',
                  en: 'Negated-fears trap',
                  ne: 'नकारिएका डरको जाल',
                },
                evidence: 'Bei den landesweiten Vergleichsarbeiten in Klasse neun schneiden unsere Klassen im Schnitt genauso stark ab wie vergleichbare Regelschulen',
                explain: {
                  en: 'Neither tutoring surges nor test refusals occur; in state-wide 9th-grade benchmark tests, her students score just as strongly as peers from regular schools.',
                  ne: 'न निजी ट्युसनको बाढी आयो न त जाँच बहिष्कार भयो; कक्षा ९ को राज्यस्तरीय परीक्षामा उनीहरूका विद्यार्थी अरू नियमित स्कुलसरह नै सफल हुन्छन्।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welches Fazit zieht Dr. Falkenberg am Ende des Gesprächs?',
                options: [
                  { key: 'a', label: 'a', text: 'Abschlussprüfungen sollten deutschlandweit komplett ohne Noten auskommen.' },
                  { key: 'b', label: 'b', text: 'Innovative Bewertungsformen funktionieren dauerhaft nur an kleinen Privatschulen.' },
                  { key: 'c', label: 'c', text: 'Entscheidend ist eine klare Rückmeldekultur, notfalls auch neben klassischen Noten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nuancierte-Position-Check',
                  en: 'Nuanced-conclusion check',
                  ne: 'सन्तुलित निष्कर्ष पहिचान',
                },
                evidence: 'Entscheidend ist nicht der ideologische Streit für oder gegen Zahlen, sondern eine ehrliche, regelmäßige Rückmeldekultur, die Stärken und nächste Lernschritte klarmacht – notfalls auch ergänzend zu klassischen Noten.',
                explain: {
                  en: 'She rejects an absolute ban on final grades and disproves the private-school myth, stressing an honest feedback culture even alongside grades.',
                  ne: 'उनले अन्तिम जाँचमा नम्बर पूरै हटाउने र निजी स्कुलमा मात्र चल्ने दुवै अतिवाद खारेज गर्दै स्पष्ट प्रतिक्रिया संस्कृति मुख्य कुरा भएको बताइन्।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Berufsorientierung statt Abitur-Zwang“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin (a), der Handwerksmeister Jörg Breitenbach (b) oder die Bildungssoziologin Dr. Miriam Özdemir (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Runde und weist auf die hohe Zahl unbesetzter Ausbildungsstellen hin?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
            { key: 'b', label: 'b', text: 'Jörg Breitenbach (Handwerksmeister)' },
            { key: 'c', label: 'c', text: 'Dr. Miriam Özdemir (Bildungssoziologin)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Guten Abend zu unserer Debattenrunde „Schule und Zukunft“. Mehr als die Hälfte eines Jahrgangs strebt heute das Abitur an, während deutschlandweit zehntausende Ausbildungsstellen unbesetzt bleiben. Darüber spreche ich mit dem Elektro-Handwerksmeister Jörg Breitenbach und der Bildungssoziologin Dr. Miriam Özdemir. Frau Dr. Özdemir, warum hält sich der Drang zum Gymnasium so hartnäckig?',
                marks: [
                  ['zehntausende Ausbildungsstellen unbesetzt bleiben', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Miriam Özdemir',
                gender: 'female',
                de: 'Aus unseren Befragungen wissen wir, dass dieser Trend weniger an den Jugendlichen selbst liegt als an den Sicherheitsbedürfnissen ihrer Eltern. Viele Mütter und Väter glauben bis heute, nur ein akademischer Titel schütze zuverlässig vor Arbeitslosigkeit und sozialem Abstieg – selbst wenn ihre Kinder eigentlich ganz andere Talente haben.',
                marks: [
                  ['dieser Trend weniger an den Jugendlichen selbst liegt als an den Sicherheitsbedürfnissen ihrer Eltern', 'answer'],
                  ['nur ein akademischer Titel schütze zuverlässig vor Arbeitslosigkeit und sozialem Abstieg', 'clue'],
                ],
              },
              {
                speaker: 'Jörg Breitenbach',
                gender: 'male',
                de: 'Und genau dieses verzerrte Bild wird an vielen Gymnasien leider noch verstärkt. Ich erlebe es jedes Jahr: Studienmessen und Hochschultage sind fest im Stundenplan verankert, aber moderne Handwerks- und Industriebetriebe kommen im Unterricht praktisch gar nicht vor. Wie soll eine Sechzehnjährige einen technischen Beruf wählen, wenn sie noch nie eine echte Werkstatt von innen gesehen hat?',
                marks: [
                  ['aber moderne Handwerks- und Industriebetriebe kommen im Unterricht praktisch gar nicht vor', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Das erinnert mich tatsächlich stark an meine eigene Schulzeit vor zwanzig Jahren. Damals wollte ich nach der zehnten Klasse eigentlich eine Ausbildung zur Tischlerin anfangen, aber mein Umfeld hat mir so lange zugeredet, dass ich mich schließlich dem Druck gebeugt und halbherzig ein Studium begonnen habe, das ich nach drei Semestern wieder abgebrochen habe.',
                marks: [
                  ['Das erinnert mich tatsächlich stark an meine eigene Schulzeit', 'clue'],
                  ['dass ich mich schließlich dem Druck gebeugt und halbherzig ein Studium begonnen habe', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Miriam Özdemir',
                gender: 'female',
                de: 'Ein klassisches Beispiel, Frau Albers! Trotzdem möchte ich die Verantwortung für den Fachkräftemangel keinesfalls allein den Schulen zuschieben. Wenn Betriebe über fehlende Bewerbungen klagen, müssen sie auch ehrlich auf ihre eigenen Ausbildungsbedingungen schauen: Zu wenig geplante Einarbeitung, unbezahlte Überstunden oder veraltete Hierarchien schrecken junge Menschen heute genauso ab wie ein fehlender Praktikumstag.',
                marks: [
                  ['die Verantwortung für den Fachkräftemangel keinesfalls allein den Schulen zuschieben', 'answer'],
                  ['müssen sie auch ehrlich auf ihre eigenen Ausbildungsbedingungen schauen', 'clue'],
                ],
              },
              {
                speaker: 'Jörg Breitenbach',
                gender: 'male',
                de: 'Die Kritik nehme ich für unsere Branche durchaus an, da müssen wir besser werden. Wo Betriebe fair ausbilden, zeigt sich aber längst ein toller Gegentrend: In meinem eigenen Betrieb habe ich in den letzten fünf Jahren vier junge Studienabbrecher eingestellt, die dank ihrer Vorbildung eine verkürzte Lehre erfolgreich abgeschlossen haben und heute schon eigene Baustellen leiten.',
                marks: [
                  ['Die Kritik nehme ich für unsere Branche durchaus an', 'trap'],
                  ['vier junge Studienabbrecher eingestellt, die dank ihrer Vorbildung eine verkürzte Lehre erfolgreich abgeschlossen haben', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Miriam Özdemir',
                gender: 'female',
                de: 'Das ist ein starkes Signal, weil es zeigt, dass ein Umweg kein Makel ist. Wir brauchen in Deutschland dringend eine Kultur, in der ein Wechsel von der Hochschule in die Praxis als kluge Korrektur gilt und nicht als persönliches Scheitern.',
                marks: [
                  ['ein Wechsel von der Hochschule in die Praxis als kluge Korrektur gilt', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Albers)',
                gender: 'female',
                de: 'Und genau hier tut sich bildungspolitisch gerade einiges: Bei meiner Recherche vor der Sendung bin ich auf mehrere neue Modellprogramme gestoßen, bei denen Jugendliche in vier Jahren einen vollwertigen Berufsabschluss direkt mit der Fachhochschulreife kombinieren können – so bleiben am Ende wirklich alle Türen offen.',
                marks: [
                  ['neue Modellprogramme gestoßen, bei denen Jugendliche in vier Jahren einen vollwertigen Berufsabschluss direkt mit der Fachhochschulreife kombinieren können', 'answer'],
                ],
              },
              {
                speaker: 'Jörg Breitenbach',
                gender: 'male',
                de: 'Solche Doppelqualifikationen unterstütze ich sofort – Hauptsache, Jugendliche entscheiden nach ihren Stärken und nicht aus Angst vor Statusverlust.',
                marks: [
                  ['Solche Doppelqualifikationen unterstütze ich sofort', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Miriam Özdemir',
                gender: 'female',
                de: 'Dem kann ich mich nur anschließen: Echte Chancengleichheit beginnt dort, wo berufliche und akademische Wege endlich auf Augenhöhe anerkannt werden.',
                marks: [
                  ['auf Augenhöhe anerkannt werden', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer führt den starken Trend zum Abitur vor allem auf das Sicherheitsbedürfnis der Eltern zurück?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Jörg Breitenbach (Handwerksmeister)' },
                  { key: 'c', label: 'c', text: 'Dr. Miriam Özdemir (Bildungssoziologin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Frage-vs.-Antwort-Falle',
                  en: 'Questioner vs. explainer trap',
                  ne: 'प्रश्न सोध्ने र कारण दिने छुट्याउने जाल',
                },
                evidence: 'dass dieser Trend weniger an den Jugendlichen selbst liegt als an den Sicherheitsbedürfnissen ihrer Eltern.',
                explain: {
                  en: 'The host raises the question, while sociologist Dr. Özdemir explains that parents’ desire for career security drives the push toward Abitur.',
                  ne: 'प्रस्तोताले प्रश्न मात्र सोधेकी हुन्; यो प्रवृत्ति आमाबाबुको सुरक्षाको चिन्ताले बढेको कुरा समाजशास्त्री Dr. Özdemir ले बताउँछिन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer bemängelt, dass handwerkliche und technische Betriebe im Gymnasialunterricht kaum vorkommen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Jörg Breitenbach (Handwerksmeister)' },
                  { key: 'c', label: 'c', text: 'Dr. Miriam Özdemir (Bildungssoziologin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Rollenzuordnung-Genauigkeit',
                  en: 'Direct critique attribution',
                  ne: 'स्पष्ट आलोचना चिन्ने प्रश्न',
                },
                evidence: 'aber moderne Handwerks- und Industriebetriebe kommen im Unterricht praktisch gar nicht vor.',
                explain: {
                  en: 'Master electrician Jörg Breitenbach criticizes that university fairs are built into timetables while craft and industrial firms are almost invisible at Gymnasien.',
                  ne: 'कलेज मेला कक्षाको तालिकामा राखिने तर सीपमूलक र औद्योगिक कारखानाको परिचय नै नदिइने गुनासो Jörg Breitenbach को हो।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer erzählt aus eigener Erfahrung, sich in der Jugend dem Druck zu einem Studium gebeugt zu haben?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Jörg Breitenbach (Handwerksmeister)' },
                  { key: 'c', label: 'c', text: 'Dr. Miriam Özdemir (Bildungssoziologin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Überraschung',
                  en: 'Unexpected-host personal story',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'Damals wollte ich nach der zehnten Klasse eigentlich eine Ausbildung zur Tischlerin anfangen, aber mein Umfeld hat mir so lange zugeredet, dass ich mich schließlich dem Druck gebeugt und halbherzig ein Studium begonnen habe',
                explain: {
                  en: 'Surprisingly, the moderator Frau Albers shares her own past: she wanted to train as a carpenter but gave in to pressure and started a degree she later quit.',
                  ne: 'अचम्मको कुरा, प्रस्तोता Frau Albers आफैँले सानोमा सिकर्मी तालिम गर्न चाहे पनि दबाबले कलेज पढेर बीचमै छाडेको अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer fordert Betriebe auf, neben den Schulen auch ihre eigenen Ausbildungsbedingungen zu verbessern?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Jörg Breitenbach (Handwerksmeister)' },
                  { key: 'c', label: 'c', text: 'Dr. Miriam Özdemir (Bildungssoziologin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Urheber-vs.-Akzeptanz-Falle',
                  en: 'Originator vs. acknowledger trap',
                  ne: 'मुख्य आलोचक र स्वीकार गर्ने व्यक्ति छुट्याउने जाल',
                },
                evidence: 'möchte ich die Verantwortung für den Fachkräftemangel keinesfalls allein den Schulen zuschieben. ... müssen sie auch ehrlich auf ihre eigenen Ausbildungsbedingungen schauen',
                explain: {
                  en: 'Breitenbach accepts the point afterward, but Dr. Özdemir is the one who challenges companies to improve onboarding, overtime, and workplace culture.',
                  ne: 'Breitenbach ले पछि यो कुरा स्वीकार त गर्छन्, तर स्कुललाई मात्र दोष नदिई कम्पनीहरूले आफ्नै तालिम वातावरण सुधार्नुपर्छ भन्ने माग Dr. Özdemir को हो।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer berichtet von ehemaligen Studierenden, die eine verkürzte Ausbildung im Betrieb erfolgreich beendet haben?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Jörg Breitenbach (Handwerksmeister)' },
                  { key: 'c', label: 'c', text: 'Dr. Miriam Özdemir (Bildungssoziologin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Praxisbeispiel-Zuordnung',
                  en: 'Concrete company-example match',
                  ne: 'व्यावहारिक उदाहरण छुट्याउने प्रश्न',
                },
                evidence: 'In meinem eigenen Betrieb habe ich in den letzten fünf Jahren vier junge Studienabbrecher eingestellt, die dank ihrer Vorbildung eine verkürzte Lehre erfolgreich abgeschlossen haben',
                explain: {
                  en: 'Jörg Breitenbach describes hiring four university dropouts over five years who finished shortened apprenticeships and now lead sites in his business.',
                  ne: 'कलेज छाडेका चार युवालाई छोटो तालिममा राखेर अहिले साइट नेतृत्व गर्ने बनाएको आफ्नै अनुभव Jörg Breitenbach ले सुनाउँछन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer macht auf neue Angebote aufmerksam, die Berufsabschluss und Fachhochschulreife miteinander verbinden?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Albers)' },
                  { key: 'b', label: 'b', text: 'Jörg Breitenbach (Handwerksmeister)' },
                  { key: 'c', label: 'c', text: 'Dr. Miriam Özdemir (Bildungssoziologin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Später-Impuls-Falle',
                  en: 'Late host-contribution trap',
                  ne: 'अन्तिमतिर प्रस्तोताले थपेको जानकारी जाल',
                },
                evidence: 'bin ich auf mehrere neue Modellprogramme gestoßen, bei denen Jugendliche in vier Jahren einen vollwertigen Berufsabschluss direkt mit der Fachhochschulreife kombinieren können',
                explain: {
                  en: 'Breitenbach immediately endorses them, yet it is the moderator Frau Albers who introduces the four-year dual-qualification programs from her research.',
                  ne: 'Breitenbach ले त्यसको समर्थन मात्र गर्छन्; व्यावसायिक सीप र कलेज प्रवेश योग्यता सँगै पाइने चारवर्षे कार्यक्रमको जानकारी प्रस्तोता Frau Albers ले ल्याउँछिन्।',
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
          'Sie hören einen Vortrag des Lernpsychologen Prof. Dr. Matthias Lehnert über Prüfungsstress, nachhaltiges Lernen und faire Leistungsbewertung in der Schule. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Prof. Dr. Lehnert seinen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer Berufsmesse für Auszubildende.' },
            { key: 'b', label: 'b', text: 'Bei einer Elternversammlung einer Grundschule.' },
            { key: 'c', label: 'c', text: 'Auf einem Kongress für Schulentwicklung und Lernpsychologie.' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Lehnert',
                gender: 'male',
                de: 'Sehr geehrte Damen und Herren, vielen Dank für die Einladung zu diesem Kongress für Schulentwicklung und Lernpsychologie. Wenn wir über Prüfungen sprechen, stoßen wir sofort auf ein hartnäckiges Missverständnis: Keineswegs ist jede Form von Nervosität vor einer Klassenarbeit schädlich, und längst nicht nur leistungsschwache Schülerinnen leiden darunter. Im Gegenteil – eine leichte, kontrollierbare Anspannung schärft die Aufmerksamkeit und hilft dem Gehirn, Wissen gezielt abzurufen.',
                marks: [
                  ['Kongress für Schulentwicklung und Lernpsychologie', 'clue'],
                  ['Keineswegs ist jede Form von Nervosität vor einer Klassenarbeit schädlich', 'trap'],
                  ['eine leichte, kontrollierbare Anspannung schärft die Aufmerksamkeit und hilft dem Gehirn, Wissen gezielt abzurufen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lehnert',
                gender: 'male',
                de: 'Problematisch wird Prüfungsdruck erst dann, wenn die Art der Leistungsüberprüfung falsche Lernstrategien belohnt. In vielen Fächern dominieren bis heute Tests, bei denen isolierte Definitionen unter engem Zeitdruck wiedergegeben werden müssen. Dabei zeigen unsere Gedächtnisstudien deutlich: Wer Stoff kurzfristig ohne echtes Verständnis einpaukt, verliert bei der kleinsten unerwarteten Fragestellung unter Zeitdruck rasch den Überblick und schneidet deutlich unter seinen eigentlichen Möglichkeiten ab.',
                marks: [
                  ['Wer Stoff kurzfristig ohne echtes Verständnis einpaukt, verliert bei der kleinsten unerwarteten Fragestellung unter Zeitdruck rasch den Überblick', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lehnert',
                gender: 'male',
                de: 'Verschärft wird dieses Problem durch die typische Ballung großer Klausuren in den letzten sechs Wochen vor den Zeugnissen. Wenn Schülerinnen innerhalb von vierzehn Tagen fünf umfangreiche Arbeiten schreiben müssen, geht es nicht um gestrichene Klassenfahrten oder technische Auswertungen, sondern um etwas viel Ernsteres: Tiefes, nachhaltiges Durchdringen der Themen wird durch bloßes taktisches Abarbeiten von Prüfungsterminen verdrängt.',
                marks: [
                  ['geht es nicht um gestrichene Klassenfahrten oder technische Auswertungen', 'trap'],
                  ['Tiefes, nachhaltiges Durchdringen der Themen wird durch bloßes taktisches Abarbeiten von Prüfungsterminen verdrängt', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lehnert',
                gender: 'male',
                de: 'Deshalb setzen immer mehr innovative Schulen ergänzend auf alternative Prüfungsformen wie langfristige Projektportfolios oder mündliche Fachpräsentationen. Damit halbiert sich zwar keineswegs der Korrekturaufwand für Lehrkräfte, und grundlegende schriftliche Kompetenzen bleiben selbstverständlich unverzichtbar. Der große Gewinn liegt jedoch darin, dass Jugendliche dabei selbstständiges Problemlösen, faire Teamarbeit und das kritische Reflektieren eigener Fehler trainieren.',
                marks: [
                  ['halbiert sich zwar keineswegs der Korrekturaufwand für Lehrkräfte', 'trap'],
                  ['grundlegende schriftliche Kompetenzen bleiben selbstverständlich unverzichtbar', 'trap'],
                  ['dass Jugendliche dabei selbstständiges Problemlösen, faire Teamarbeit und das kritische Reflektieren eigener Fehler trainieren', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lehnert',
                gender: 'male',
                de: 'Besonders aufschlussreich war zudem eine dreijährige Begleitstudie an zwölf Gesamtschulen in Nordrhein-Westfalen. Dort verglichen wir Klassen mit klassischen benoteten Zwischentests mit Gruppen, die stattdessen wöchentlich zehnminütige, unbenotete Lernchecks absolvierten. Entgegen mancher Befürchtung lernten diese Gruppen nicht etwa weniger – im Gegenteil: Gerade das angstfreie regelmäßige Überprüfen steigerte die späteren Ergebnisse in der zentralen Abschlussprüfung spürbar, und zwar über alle Leistungsstufen hinweg.',
                marks: [
                  ['lernten diese Gruppen nicht etwa weniger', 'trap'],
                  ['Gerade das angstfreie regelmäßige Überprüfen steigerte die späteren Ergebnisse in der zentralen Abschlussprüfung spürbar', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lehnert',
                gender: 'male',
                de: 'Eine zentrale Rolle spielt neben der Schule allerdings auch die Reaktion im Elternhaus. Es kommt zwar selten vor, dass Eltern schwache Noten mit Geld belohnen, und der Kontakt zur Lehrkraft ist meistens schnell gesucht. Ein weit verbreiteter Fehler liegt jedoch darin, eine Fünf als persönliches Versagen des Kindes zu werten, statt ruhig gemeinsam zu untersuchen, welche Lernmethode diesmal nicht funktioniert hat.',
                marks: [
                  ['selten vor, dass Eltern schwache Noten mit Geld belohnen', 'trap'],
                  ['Kontakt zur Lehrkraft ist meistens schnell gesucht', 'trap'],
                  ['eine Fünf als persönliches Versagen des Kindes zu werten, statt ruhig gemeinsam zu untersuchen, welche Lernmethode diesmal nicht funktioniert hat', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lehnert',
                gender: 'male',
                de: 'Was können Schulen ganz konkret tun, um Jugendlichen die Angst vor großen Abschlussprüfungen zu nehmen? Wochenend-Pflichtkurse erzeugen meist nur Erschöpfung, und mündliche Prüfungsanteile abzuschaffen wäre ein Rückschritt. Bewährt hat sich ein überraschend einfaches Konzept: Schon Monate vor dem Termin sollten klare Bewertungsraster offen ausliegen und mindestens zwei realistische Probeklausuren völlig ohne Einfluss auf die Zeugnisnote durchgeführt werden.',
                marks: [
                  ['Wochenend-Pflichtkurse erzeugen meist nur Erschöpfung', 'trap'],
                  ['mündliche Prüfungsanteile abzuschaffen wäre ein Rückschritt', 'trap'],
                  ['klare Bewertungsraster offen ausliegen und mindestens zwei realistische Probeklausuren völlig ohne Einfluss auf die Zeugnisnote durchgeführt werden', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lehnert',
                gender: 'male',
                de: 'Natürlich werden digitale Diagnoseprogramme in Zukunft helfen, einzelne Wissenslücken rascher zu erkennen, aber menschliche Pädagoginnen und einfühlsame Gespräche werden sie niemals vollständig ersetzen. Genauso wenig plädiere ich dafür, Leistung im Schulalltag gar nicht mehr zu erfassen.',
                marks: [
                  ['menschliche Pädagoginnen und einfühlsame Gespräche werden sie niemals vollständig ersetzen', 'trap'],
                  ['Genauso wenig plädiere ich dafür, Leistung im Schulalltag gar nicht mehr zu erfassen', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Lehnert',
                gender: 'male',
                de: 'Gute Leistungsbewertung hat letztlich eine klare pädagogische Aufgabe: Sie darf kein bloßes Aussortieren sein, sondern muss Lernfortschritte sichtbar machen und jungen Menschen konkreten Mut für den nächsten Entwicklungsschritt geben. Herzlichen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['muss Lernfortschritte sichtbar machen und jungen Menschen konkreten Mut für den nächsten Entwicklungsschritt geben', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Was stellt Prof. Dr. Lehnert zu Beginn seines Vortrags über Prüfungsnervosität klar?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein leichtes Maß an Anspannung kann Aufmerksamkeit und Abruf sogar unterstützen.' },
                  { key: 'b', label: 'b', text: 'Schon geringe Aufregung schadet dem Gedächtnis bei jeder Klassenarbeit.' },
                  { key: 'c', label: 'c', text: 'Vor allem leistungsschwächere Jugendliche erleben Stress vor Prüfungen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Mythos-Korrektur-Falle',
                  en: 'Debunked-myth trap',
                  ne: 'भ्रम खण्डनको जाल',
                },
                evidence: 'eine leichte, kontrollierbare Anspannung schärft die Aufmerksamkeit und hilft dem Gehirn, Wissen gezielt abzurufen.',
                explain: {
                  en: 'He refutes that all nervousness is harmful or limited to weak students; mild, controllable tension sharpens focus and knowledge recall.',
                  ne: 'सबै डर खराब हुने वा कमजोर विद्यार्थीलाई मात्र लाग्ने भ्रम काट्दै उनले हल्का दबाबले ध्यान र सम्झने शक्ति झन् बढाउने बताए।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Warum bleiben manche Jugendliche bei klassischen Auswendiglern-Tests hinter ihrem Potenzial zurück?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil moderne Schulbücher kaum noch Fachbegriffe enthalten.' },
                  { key: 'b', label: 'b', text: 'Weil Lehrkräfte zu wenig Zeit für den normalen Fachunterricht haben.' },
                  { key: 'c', label: 'c', text: 'Weil kurzfristig gepauktes Wissen ohne Verständnis unter Zeitdruck rasch zerfällt.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nicht-erwähnte-Ursachen-Falle',
                  en: 'Unmentioned-causes trap',
                  ne: 'पाठमै नभएको कारणको जाल',
                },
                evidence: 'Wer Stoff kurzfristig ohne echtes Verständnis einpaukt, verliert bei der kleinsten unerwarteten Fragestellung unter Zeitdruck rasch den Überblick',
                explain: {
                  en: 'Cramming isolated definitions without true comprehension collapses as soon as an unexpected question appears under time pressure.',
                  ne: 'नबुझीकन हतारमा घोकेको कुरा परीक्षाको समयसीमामा अलिकति फरक प्रश्न आउनेबित्तिकै बिर्सिने र नतिजा बिग्रिने उनले बताए।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Was bemängelt der Referent an der Häufung vieler Klausuren kurz vor den Zeugnissen?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass geplante Klassenfahrten deshalb häufig gestrichen werden.' },
                  { key: 'b', label: 'b', text: 'Dass nachhaltiges Verstehen vom bloßen Abarbeiten von Terminen verdrängt wird.' },
                  { key: 'c', label: 'c', text: 'Dass digitale Auswertungsprogramme dabei regelmäßig überlastet sind.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausdrücklich-ausgeschlossen-Falle',
                  en: 'Explicitly-excluded points trap',
                  ne: 'स्पष्ट अस्वीकार गरिएका बुँदाको जाल',
                },
                evidence: 'Tiefes, nachhaltiges Durchdringen der Themen wird durch bloßes taktisches Abarbeiten von Prüfungsterminen verdrängt.',
                explain: {
                  en: 'He dismisses cancelled trips and technical issues (“geht es nicht um …”); the real harm is tactical cramming replacing deep learning.',
                  ne: 'उनले भ्रमण रद्द वा प्राविधिक समस्यालाई मुख्य विषय नमानेको बताए; खास समस्या गहिरो सिकाइको सट्टा मिति टार्ने हतार बढ्नु हो।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Welchen Vorteil hebt der Forscher bei Projektportfolios und Fachpräsentationen hervor?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Korrekturzeit für die Lehrkräfte sinkt dadurch sofort um die Hälfte.' },
                  { key: 'b', label: 'b', text: 'Die Jugendlichen üben eigenständiges Problemlösen, Teamarbeit und Fehlerreflexion.' },
                  { key: 'c', label: 'c', text: 'Schriftliche Grundfertigkeiten müssen danach kaum noch geprüft werden.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zwar-aber-Kontrast-Falle',
                  en: 'Concession-contrast trap',
                  ne: '“zwar … jedoch” मोडको जाल',
                },
                evidence: 'dass Jugendliche dabei selbstständiges Problemlösen, faire Teamarbeit und das kritische Reflektieren eigener Fehler trainieren.',
                explain: {
                  en: 'Grading time does not halve and written skills stay indispensable; the real benefit is practicing problem solving, teamwork, and reflection.',
                  ne: 'कपी जाँच्ने समय आधा घट्दैन र लिखित सीप पनि अनिवार्य रहन्छ; वास्तविक फाइदा समस्या समाधान, टिमवर्क र गल्ती समीक्षा गर्ने अभ्यास हो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Zu welchem Ergebnis kam die Begleitstudie in Nordrhein-Westfalen zu unbenoteten Lernchecks?',
                options: [
                  { key: 'a', label: 'a', text: 'Ohne benotete Zwischentests lernten die Klassen deutlich weniger Stoff.' },
                  { key: 'b', label: 'b', text: 'Nur besonders leistungsstarke Schülerinnen profitierten von dem Modell.' },
                  { key: 'c', label: 'c', text: 'Regelmäßige kurze Lernchecks ohne Note verbesserten die späteren Abschlussleistungen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Befürchtung-vs.-Ergebnis-Falle',
                  en: 'Fear vs. finding trap',
                  ne: 'डर र वास्तविक नतिजा बीचको जाल',
                },
                evidence: 'Gerade das angstfreie regelmäßige Überprüfen steigerte die späteren Ergebnisse in der zentralen Abschlussprüfung spürbar, und zwar über alle Leistungsstufen hinweg.',
                explain: {
                  en: 'Contrary to fears, ungraded weekly 10-minute checks boosted final state exam scores across all achievement levels.',
                  ne: 'डरको विपरीत, नम्बर नजोडिने साप्ताहिक १० मिनेटका अभ्यास जाँचले सबै तहका विद्यार्थीको अन्तिम परीक्षा नतिजा उल्लेख्य सुधार गर्‍यो।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Welchen typischen Fehler beobachtet Prof. Dr. Lehnert bei vielen Eltern nach einer schlechten Note?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie deuten die Note als persönliches Versagen statt Lernstrategien zu prüfen.' },
                  { key: 'b', label: 'b', text: 'Sie vermeiden jedes klärende Gespräch mit den zuständigen Lehrkräften.' },
                  { key: 'c', label: 'c', text: 'Sie versuchen fehlende Motivation vor allem durch Geldprämien auszugleichen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Selten-vs.-Verbreitet-Falle',
                  en: 'Rare vs. widespread trap',
                  ne: 'विरलै हुने र सामान्य गल्ती छुट्याउने जाल',
                },
                evidence: 'Ein weit verbreiteter Fehler liegt jedoch darin, eine Fünf als persönliches Versagen des Kindes zu werten, statt ruhig gemeinsam zu untersuchen, welche Lernmethode diesmal nicht funktioniert hat.',
                explain: {
                  en: 'Cash rewards are rare and parents usually contact teachers quickly; the common mistake is treating a poor grade as personal failure rather than reviewing study strategies.',
                  ne: 'पैसा दिने चलन कमै छ र शिक्षकसँग कुरा पनि छिटै हुन्छ; सामान्य गल्ती भनेको सिकाइ तरिका जाँच्नुको सट्टा बच्चालाई असफल ठान्नु हो।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Was empfiehlt der Referent Schulen zur besseren Vorbereitung auf zentrale Abschlussprüfungen?',
                options: [
                  { key: 'a', label: 'a', text: 'Offengelegte Bewertungskriterien und unbenotete Probeklausuren lange vor dem Termin.' },
                  { key: 'b', label: 'b', text: 'Den Verzicht auf mündliche Prüfungsteile zur Vermeidung von Redeangst.' },
                  { key: 'c', label: 'c', text: 'Verpflichtende Zusatzkurse an den Wochenenden kurz vor den Prüfungen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abgelehnte-Vorschläge-Falle',
                  en: 'Rejected-measures trap',
                  ne: 'अस्वीकार गरिएका उपायको जाल',
                },
                evidence: 'Schon Monate vor dem Termin sollten klare Bewertungsraster offen ausliegen und mindestens zwei realistische Probeklausuren völlig ohne Einfluss auf die Zeugnisnote durchgeführt werden.',
                explain: {
                  en: 'Weekend courses cause exhaustion and dropping oral exams is a step backward; he advises transparent grading rubrics and at least two ungraded mock exams months ahead.',
                  ne: 'शनिबार-आइतबारको अतिरिक्त कक्षाले थकाइ बढाउँछ र मौखिक जाँच हटाउनु गलत हो; बरु पहिले नै मूल्यांकन आधार देखाएर नम्बर नजोडिने अभ्यास परीक्षा लिनु राम्रो हुन्छ।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welche zentrale Botschaft formuliert Prof. Dr. Lehnert zum Abschluss seines Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Schulen sollten künftig ganz auf jede Form von Leistungsdiagnostik verzichten.' },
                  { key: 'b', label: 'b', text: 'Digitale Diagnoseprogramme werden menschliche Lehrkräfte bald vollständig ablösen.' },
                  { key: 'c', label: 'c', text: 'Faire Bewertung soll Fortschritte zeigen und zum Weiterlernen ermutigen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Extremposition-Falle',
                  en: 'Extreme-takeaway trap',
                  ne: 'अतिवादी निष्कर्षको जाल',
                },
                evidence: 'Sie darf kein bloßes Aussortieren sein, sondern muss Lernfortschritte sichtbar machen und jungen Menschen konkreten Mut für den nächsten Entwicklungsschritt geben.',
                explain: {
                  en: 'He opposes abandoning measurement or replacing human teachers with software; good assessment should make progress visible and encourage the next learning step.',
                  ne: 'उनले मूल्यांकन पूरै हटाउने वा शिक्षकको सट्टा सफ्टवेयर राख्ने दुवै कुरा अस्वीकार गर्दै सही मूल्यांकनले प्रगति देखाएर अघि बढ्ने हिम्मत दिनुपर्ने बताए।',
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
          'Sie lesen in einem Bildungsblog vier Beiträge zum Thema „Ganztagsschule im Alltag – Entlastung oder Überforderung?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person studiert heute selbst auf Lehramt und blickt auf eigene Erfahrungen an einer Ganztagsschule zurück?',
          options: [
            { key: 'a', label: 'a', text: 'Sabine Kramer' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Thomas Weigel' },
            { key: 'd', label: 'd', text: 'Emre Kaya' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Ganztagsschule im Alltag – Entlastung oder Überforderung?',
            cards: [
              {
                key: 'a',
                title: 'Sabine Kramer (42, Mutter zweier Grundschulkinder und Krankenschwester)',
                meta: 'Schulforum · vor 2 Stunden',
                de: 'Ohne das verlässliche Ganztagsangebot bis sechzehn Uhr könnte ich meinen Beruf im Krankenhaus schlicht nicht weiter ausüben. Früher musste ich im Schichtdienst ständig Nachbarn anrufen, sobald unerwartet eine Stunde ausfiel. Jetzt weiß ich, dass meine beiden Kinder gut aufgehoben sind und erst nach dem gemeinsamen Nachmittagsprogramm nach Hause kommen. Ein echter Kritikpunkt bleibt für mich jedoch die Schulmensa: Der monatliche Beitrag für das warme Mittagessen wurde in zwei Jahren zweimal erhöht, während die Qualität der Gerichte leider stark schwankt und das Essen oft lauwarm serviert wird.',
                marks: [
                  ['Ohne das verlässliche Ganztagsangebot bis sechzehn Uhr könnte ich meinen Beruf im Krankenhaus schlicht nicht weiter ausüben', 'answer'],
                  ['Der monatliche Beitrag für das warme Mittagessen wurde in zwei Jahren zweimal erhöht, während die Qualität der Gerichte leider stark schwankt', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (20, Lehramtsstudentin und ehemalige Ganztagsschülerin)',
                meta: 'Schulforum · gestern',
                de: 'Ich habe selbst sechs Jahre lang eine Ganztagsschule besucht und studiere heute genau deshalb auf Lehramt. Am wertvollsten fand ich immer die betreuten Lernzeiten am frühen Nachmittag: Viele meiner damaligen Mitschülerinnen hatten Eltern, die abends lange arbeiteten oder bei schwierigen Mathe- und Deutschaufgaben sprachlich nicht helfen konnten – durch das gemeinsame Üben in der Schule hatten alle fairere Startchancen. Gleichzeitig warne ich aus eigener Erfahrung vor schlecht umgesetzten Konzepten: Wenn der längere Tag bloß mit noch mehr Frontalunterricht vollgestopft wird statt mit Bewegung, Pausen und kreativen Werkstätten, sind Kinder am Nachmittag völlig ausgelaugt.',
                marks: [
                  ['Ich habe selbst sechs Jahre lang eine Ganztagsschule besucht und studiere heute genau deshalb auf Lehramt', 'clue'],
                  ['Viele meiner damaligen Mitschülerinnen hatten Eltern, die abends lange arbeiteten oder bei schwierigen Mathe- und Deutschaufgaben sprachlich nicht helfen konnten – durch das gemeinsame Üben in der Schule hatten alle fairere Startchancen', 'answer'],
                  ['Wenn der längere Tag bloß mit noch mehr Frontalunterricht vollgestopft wird statt mit Bewegung, Pausen und kreativen Werkstätten, sind Kinder am Nachmittag völlig ausgelaugt', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Thomas Weigel (51, Musiklehrer an einer Gesamtschule)',
                meta: 'Schulforum · vor 3 Tagen',
                de: 'Pädagogisch eröffnet mir der Ganztag wunderbare Spielräume, die im engen Fünfundvierzig-Minuten-Takt früher unmöglich waren. Mit meiner Schulband und der Theatergruppe kann ich endlich fächerübergreifende Aufführungen ohne ständige Hektik vorbereiten. Ernüchternd ist allerdings die Realität vieler älterer Schulgebäude: Uns fehlen schlicht gemütliche Rückzugsräume und ruhige Leseecken, in denen Kinder zwischen Unterricht und Nachmittagsprogramm einmal durchatmen können. Außerdem steht in kaum einem Dienstplan ausreichend bezahlte Planungszeit, damit wir Lehrkräfte uns regelmäßig mit den externen Sozialpädagoginnen abstimmen können.',
                marks: [
                  ['kann ich endlich fächerübergreifende Aufführungen ohne ständige Hektik vorbereiten', 'answer'],
                  ['fehlen schlicht gemütliche Rückzugsräume und ruhige Leseecken, in denen Kinder zwischen Unterricht und Nachmittagsprogramm einmal durchatmen können', 'answer'],
                  ['kaum einem Dienstplan ausreichend bezahlte Planungszeit, damit wir Lehrkräfte uns regelmäßig mit den externen Sozialpädagoginnen abstimmen können', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Emre Kaya (16, Zehntklässler an einer gebundenen Ganztagsschule)',
                meta: 'Schulforum · vor 5 Tagen',
                de: 'Seit der siebten Klasse bin ich an drei Tagen pro Woche bis halb vier in der Schule. Ehrlich gesagt hat das einen riesigen Pluspunkt, den ich nicht mehr missen möchte: Weil wir fast alle Übungsblätter schon in der Lernzeit fertigstellen, habe ich abends zu Hause endlich wirklich Feierabend und muss nicht mehr um zwanzig Uhr über Hausaufgaben sitzen. Trotzdem vermisse ich manchmal die spontane Freizeit am Nachmittag. Zu meinem Handballtraining im Verein schaffe ich es dienstags oft erst auf den letzten Drücker, und für eigene Projekte neben der Schule bleibt unter der Woche deutlich weniger Luft.',
                marks: [
                  ['Weil wir fast alle Übungsblätter schon in der Lernzeit fertigstellen, habe ich abends zu Hause endlich wirklich Feierabend und muss nicht mehr um zwanzig Uhr über Hausaufgaben sitzen', 'answer'],
                  ['Zu meinem Handballtraining im Verein schaffe ich es dienstags oft erst auf den letzten Drücker, und für eigene Projekte neben der Schule bleibt unter der Woche deutlich weniger Luft', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer beklagt, dass viele Schulgebäude räumlich nicht für erholsame Pausen am langen Nachmittag ausgelegt sind?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine Kramer' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weigel' },
              { key: 'd', label: 'd', text: 'Emre Kaya' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Pausen-Stichwort-Falle (b vs. c)',
              en: 'Shared-keyword split (breaks vs. rooms)',
              ne: 'विश्राम र कोठाको अभाव छुट्याउने जाल',
            },
            evidence: 'Ernüchternd ist allerdings die Realität vieler älterer Schulgebäude: Uns fehlen schlicht gemütliche Rückzugsräume und ruhige Leseecken, in denen Kinder zwischen Unterricht und Nachmittagsprogramm einmal durchatmen können.',
            explain: {
              en: 'Lakshmi mentions breaks in passing, but music teacher Thomas Weigel specifically criticizes older school buildings for lacking quiet retreat rooms and reading corners.',
              ne: 'लक्ष्मीले ब्रेकको नाम मात्र लिन्छिन्, तर पुराना भवनमा दिउँसो आराम गर्ने शान्त कोठा र पढ्ने कुना नभएको गुनासो Thomas Weigel को हो।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Für wen ist die Nachmittagsbetreuung die Voraussetzung dafür, den eigenen Beruf zuverlässig ausüben zu können?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine Kramer' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weigel' },
              { key: 'd', label: 'd', text: 'Emre Kaya' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Eltern-Arbeit-Falle (a vs. b)',
              en: 'Working-parents split',
              ne: 'कामकाजी अभिभावकको प्रसंग छुट्याउने जाल',
            },
            evidence: 'Ohne das verlässliche Ganztagsangebot bis sechzehn Uhr könnte ich meinen Beruf im Krankenhaus schlicht nicht weiter ausüben.',
            explain: {
              en: 'Lakshmi refers to classmates’ working parents in general, whereas nurse Sabine Kramer states she could not keep her hospital shift job without care until 4 p.m.',
              ne: 'लक्ष्मीले साथीका आमाबाबुको सामान्य कुरा गरेकी हुन्; नर्स Sabine Kramer ले चाहिँ दिउँसो ४ बजेसम्मको हेरचाहबिना आफ्नै जागिर चलाउन नसक्ने बताउँछिन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer bedauert, dass wegen des langen Schultags weniger Zeit für den eigenen Sportverein und private Hobbys bleibt?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine Kramer' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weigel' },
              { key: 'd', label: 'd', text: 'Emre Kaya' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Bewegung-vs.-Verein-Falle',
              en: 'School movement vs. outside club trap',
              ne: 'स्कुलको खेल र बाहिरी क्लब छुट्याउने जाल',
            },
            evidence: 'Zu meinem Handballtraining im Verein schaffe ich es dienstags oft erst auf den letzten Drücker, und für eigene Projekte neben der Schule bleibt unter der Woche deutlich weniger Luft.',
            explain: {
              en: 'Emre Kaya regrets barely making Tuesday handball club training on time and having less weekday breathing room for personal projects.',
              ne: 'मंगलबार क्लबको ह्यान्डबल अभ्यासमा बल्लतल्ल पुग्ने र आफ्नै रुचिका कामलाई समय नपुग्ने गुनासो Emre Kaya को हो।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer sieht in betreuten Lernzeiten am Nachmittag einen wichtigen Beitrag zu gerechteren Bildungschancen?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine Kramer' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weigel' },
              { key: 'd', label: 'd', text: 'Emre Kaya' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Lernzeit-Perspektive (b vs. d)',
              en: 'Study-hour angle split',
              ne: 'अध्ययन समयको फरक दृष्टिकोण',
            },
            evidence: 'Viele meiner damaligen Mitschülerinnen hatten Eltern, die abends lange arbeiteten oder bei schwierigen Mathe- und Deutschaufgaben sprachlich nicht helfen konnten – durch das gemeinsame Üben in der Schule hatten alle fairere Startchancen.',
            explain: {
              en: 'Emre likes study hours for free evenings, whereas Lakshmi stresses social fairness when parents work late or face language barriers with math and German homework.',
              ne: 'Emre लाई बेलुका फुर्सद मिल्ने भएर मन पर्छ; आमाबाबुले घरमा सघाउन नसक्ने बच्चालाई पनि समान अवसर मिल्छ भन्ने तर्क लक्ष्मी श्रेष्ठको हो।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer bemängelt steigende Preise und eine unbeständige Qualität beim Mittagessen in der Schule?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine Kramer' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weigel' },
              { key: 'd', label: 'd', text: 'Emre Kaya' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Alltagsdetail-Suche',
              en: 'Specific-complaint match',
              ne: 'विशेष गुनासो पहिचान',
            },
            evidence: 'Der monatliche Beitrag für das warme Mittagessen wurde in zwei Jahren zweimal erhöht, während die Qualität der Gerichte leider stark schwankt und das Essen oft lauwarm serviert wird.',
            explain: {
              en: 'Sabine Kramer reports two fee hikes in two years for the school canteen while food quality fluctuates and arrives lukewarm.',
              ne: 'दुई वर्षमा दुई पटक खानाको शुल्क बढे पनि गुणस्तर घटबढ हुने र खाना चिसै पाइने गुनासो Sabine Kramer को हो।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer lobt, dass größere künstlerische Gemeinschaftsprojekte ohne engen Takt umgesetzt werden können?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine Kramer' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weigel' },
              { key: 'd', label: 'd', text: 'Emre Kaya' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kreativität-Stichwort-Falle (b vs. c)',
              en: 'Creativity keyword split',
              ne: 'सिर्जनात्मक कामको फरक प्रसंग',
            },
            evidence: 'Mit meiner Schulband und der Theatergruppe kann ich endlich fächerübergreifende Aufführungen ohne ständige Hektik vorbereiten.',
            explain: {
              en: 'Thomas Weigel values having room beyond 45-minute bells to rehearse cross-subject band and theater performances without constant rush.',
              ne: '४५ मिनेटको घण्टीको हतारबिना स्कुल ब्यान्ड र नाटक समूहका ठूला प्रस्तुति तयार गर्न पाइने कुराको तारिफ Thomas Weigel ले गरेका छन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer freut sich darüber, abends nach der Rückkehr kaum noch Schulaufgaben erledigen zu müssen?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine Kramer' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weigel' },
              { key: 'd', label: 'd', text: 'Emre Kaya' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Hausaufgaben-Nutzen-Match',
              en: 'Homework-free evening match',
              ne: 'बेलुका गृहकार्यको बोझ नहुने अनुभव',
            },
            evidence: 'Weil wir fast alle Übungsblätter schon in der Lernzeit fertigstellen, habe ich abends zu Hause endlich wirklich Feierabend und muss nicht mehr um zwanzig Uhr über Hausaufgaben sitzen.',
            explain: {
              en: 'Emre calls having real evenings off without sitting over homework at 8 p.m. a huge plus he would not give up.',
              ne: 'दिउँसै अभ्यास सकिने भएकाले बेलुका ८ बजेसम्म गृहकार्यमा बस्नु नपर्नु ठूलो फाइदा हो भन्ने धारणा Emre Kaya को हो।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer kritisiert Konzepte, bei denen der Nachmittag bloß mit zusätzlichem Frontalunterricht gefüllt wird?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine Kramer' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weigel' },
              { key: 'd', label: 'd', text: 'Emre Kaya' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Qualitätswarnung-Erkennung',
              en: 'Implementation-warning match',
              ne: 'कार्यान्वयनको चेतावनी चिन्ने प्रश्न',
            },
            evidence: 'Wenn der längere Tag bloß mit noch mehr Frontalunterricht vollgestopft wird statt mit Bewegung, Pausen und kreativen Werkstätten, sind Kinder am Nachmittag völlig ausgelaugt.',
            explain: {
              en: 'Lakshmi warns that packing the extended day with more front-of-class lecturing instead of movement, breaks, and creative workshops leaves children exhausted.',
              ne: 'लामो दिनलाई खेलकुद, विश्राम र सिर्जनात्मक कामको सट्टा झन् धेरै व्याख्यानमूलक कक्षाले भरे बच्चाहरू पूरै थाक्छन् भन्ने चेतावनी लक्ष्मी श्रेष्ठको हो।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer bedauert fehlende bezahlte Zeit für die Absprache zwischen Lehrkräften und externen Fachkräften?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine Kramer' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Thomas Weigel' },
              { key: 'd', label: 'd', text: 'Emre Kaya' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Organisationsdetail-Match',
              en: 'Staff-coordination detail match',
              ne: 'शिक्षक समन्वयको विवरण चिन्ने प्रश्न',
            },
            evidence: 'Außerdem steht in kaum einem Dienstplan ausreichend bezahlte Planungszeit, damit wir Lehrkräfte uns regelmäßig mit den externen Sozialpädagoginnen abstimmen können.',
            explain: {
              en: 'Thomas Weigel points out that timetables rarely include paid planning hours for teachers to coordinate regularly with external social workers.',
              ne: 'शिक्षक र बाहिरका सामाजिक परामर्शदाताबीच नियमित सल्लाह गर्न पर्याप्त तलबसहितको योजना समय नहुने गुनासो Thomas Weigel को हो।',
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
          'Sie lesen in einem Bildungsmagazin einen Artikel über zeitgemäße Berufsorientierung an Schulen. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Kaum haben Jugendliche ihr Abschlusszeugnis in der Hand, stehen sie vor einer der wichtigsten Entscheidungen ihres Lebens.“ → eröffnet die Problemstellung vor „Doch viele fühlen sich …“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Vom reinen Pauken zur echten Berufsorientierung: Warum Schulen den Übergang ins Arbeitsleben neu denken',
            subhead: 'Immer mehr Jugendliche fühlen sich nach dem Abschluss orientierungslos – neue Praxisprojekte, Betriebspraktika und Berufsberatungen sollen gegensteuern',
            paragraphs: [
              {
                de: 'Kaum haben Jugendliche ihr Abschlusszeugnis in der Hand, stehen sie vor einer der wichtigsten Entscheidungen ihres Lebens. Doch viele fühlen sich angesichts von über dreihundert anerkannten Ausbildungsberufen und mehr als zwanzigtausend Studiengängen schlicht überfordert. [10] Die Folge sind hohe Abbruchquoten sowohl im ersten Studienjahr als auch in den ersten Monaten einer betrieblichen Lehre.',
                marks: [
                  ['angesichts von über dreihundert anerkannten Ausbildungsberufen und mehr als zwanzigtausend Studiengängen schlicht überfordert', 'clue'],
                  ['Die Folge sind hohe Abbruchquoten', 'clue'],
                ],
              },
              {
                de: 'Besonders deutlich zeigt sich diese Lücke bislang an vielen Gymnasien, die traditionell stark auf ein anschließendes Universitätsstudium ausgerichtet waren. Wer dort kurz vor dem Abitur steht, beherrscht zwar Gedichtanalysen und Integralrechnung, kennt aber oft kaum die konkreten Arbeitsabläufe in mittelständischen Unternehmen. [11] Dabei bieten gerade duale Ausbildungen und praxisintegrierte Studiengänge heute hervorragende Aufstiegschancen und rasche finanzielle Unabhängigkeit.',
                marks: [
                  ['kennt aber oft kaum die konkreten Arbeitsabläufe in mittelständischen Unternehmen', 'clue'],
                  ['Dabei bieten gerade duale Ausbildungen und praxisintegrierte Studiengänge heute hervorragende Aufstiegschancen', 'answer'],
                ],
              },
              {
                de: 'Einige Bundesländer reagieren inzwischen mit verbindlichen Praxisbausteinen bereits ab der achten Klasse. Statt bloß an einem einzelnen Vormittag Werbebroschüren in einer Sporthalle einzusammeln, besuchen Jugendliche in kleinen Gruppen echte Werkstätten, Pflegestationen, Labore und IT-Büros. [12] Nach jedem Besuch werten sie im Klassenverband systematisch aus, welche Tätigkeiten ihnen lagen und welche gar nicht zu ihren Interessen passten.',
                marks: [
                  ['besuchen Jugendliche in kleinen Gruppen echte Werkstätten, Pflegestationen, Labore und IT-Büros', 'clue'],
                  ['Nach jedem Besuch werten sie im Klassenverband systematisch aus', 'answer'],
                ],
              },
              {
                de: 'Als mindestens genauso wirksam erweisen sich persönliche Gespräche mit sogenannten Ausbildungsbotschaftern – also jungen Menschen, die selbst gerade im zweiten oder dritten Lehrjahr stecken. Im Gegensatz zu offiziellen Vorträgen von Personalchefs sprechen sie die Sprache der Jugendlichen und berichten ungeschminkt über Arbeitszeiten, Berufsschule und Verdienst. [13] Solche Begegnungen auf Augenhöhe bauen Vorurteile gegenüber praktischen Berufen deutlich schneller ab als jedes Hochglanzplakat.',
                marks: [
                  ['sprechen sie die Sprache der Jugendlichen und berichten ungeschminkt über Arbeitszeiten, Berufsschule und Verdienst', 'clue'],
                  ['Solche Begegnungen auf Augenhöhe bauen Vorurteile gegenüber praktischen Berufen deutlich schneller ab', 'clue'],
                ],
              },
              {
                de: 'Gleichzeitig betonen Bildungsforscher, dass Berufsorientierung nicht allein bei den Jugendlichen ansetzen darf. Studien belegen immer wieder, dass Mütter und Väter die mit Abstand einflussreichsten Ratgeber bei der Berufswahl bleiben – sich aber oft auf eigene Erfahrungen aus den neunziger Jahren stützen. [14] Moderne Schulen laden deshalb gezielt auch Familien zu Informationsabenden ein, um über veränderte Berufsbilder und Weiterbildungswege aufzuklären.',
                marks: [
                  ['sich aber oft auf eigene Erfahrungen aus den neunziger Jahren stützen', 'clue'],
                  ['laden deshalb gezielt auch Familien zu Informationsabenden ein', 'answer'],
                ],
              },
              {
                de: 'Am Ende geht es bei einer klugen Berufsorientierung keineswegs darum, Jugendliche schon mit vierzehn Jahren endgültig auf einen einzigen Lebensweg festzulegen. Vielmehr sollen junge Menschen lernen, eigene Stärken realistisch einzuschätzen und tragfähige Entscheidungen zu treffen. [15] Wer diesen Prozess frühzeitig begleitet, verhindert nicht nur frustrierende Fehlstarts, sondern stärkt zugleich das Selbstvertrauen einer ganzen Generation.',
                marks: [
                  ['eigene Stärken realistisch einzuschätzen und tragfähige Entscheidungen zu treffen', 'clue'],
                  ['verhindert nicht nur frustrierende Fehlstarts, sondern stärkt zugleich das Selbstvertrauen', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Dadurch trauen sich Schülerinnen und Schüler endlich, auch jene kritischen Fragen zu stellen, die sie vor Erwachsenen oft zurückhalten.',
              },
              {
                key: 'b',
                de: 'Viele leistungsstarke Jugendliche ziehen eine berufliche Ausbildung daher überhaupt nicht ernsthaft in Betracht.',
              },
              {
                key: 'c',
                de: 'In Großbritannien diskutieren manche Schulleitungen hingegen erneut über strengere Vorschriften bei der einheitlichen Schulkleidung.',
              },
              {
                key: 'd',
                de: 'Auch ein späterer Kurswechsel darf dabei als wertvolle Lernerfahrung gelten und nicht als persönlicher Makel.',
              },
              {
                key: 'e',
                de: 'Ohne rechtzeitige Orientierung treffen erschreckend viele ihre Wahl letztlich aus dem Bauch heraus oder schlicht nach dem Vorbild des Freundeskreises.',
              },
              {
                key: 'f',
                de: 'Viele neue digitale und handwerkliche Karrieren sind ihnen schlicht unbekannt oder werden fälschlicherweise als Sackgasse eingeschätzt.',
              },
              {
                key: 'g',
                de: 'Zudem steigen an zahlreichen staatlichen Hochschulen derzeit die Preise für warme Mittagsmenüs in den Mensen spürbar an.',
              },
              {
                key: 'h',
                de: 'Dort schauen sie nicht nur über die Schulter, sondern lösen unter Anleitung erste kleine Arbeitsaufträge aus dem echten Berufsalltag.',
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
              de: 'Ursache-Folge-Brücke',
              en: 'Cause-to-effect bridge',
              ne: 'कारण-परिणाम जोड्ने पुल',
            },
            evidence: 'schlicht überfordert. [10] Die Folge sind hohe Abbruchquoten sowohl im ersten Studienjahr als auch in den ersten Monaten einer betrieblichen Lehre.',
            explain: {
              en: 'Sentence e explains what happens when teens feel overwhelmed (guessing by gut feeling or copying friends), directly setting up “Die Folge sind hohe Abbruchquoten”.',
              ne: 'वाक्य e ले अलमलिएका युवाले अन्दाजमा वा साथीको देखासिकीमा विषय छान्ने बताउँछ, जसले लगत्तैको “Die Folge sind hohe Abbruchquoten” सँग कारण-परिणाम जोड्छ।',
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
              de: 'Konnektor-Brücke („daher … Dabei“)',
              en: 'Connector chain (“daher … Dabei”)',
              ne: 'संयोजक शृंखला मिलान',
            },
            evidence: 'kennt aber oft kaum die konkreten Arbeitsabläufe in mittelständischen Unternehmen. [11] Dabei bieten gerade duale Ausbildungen und praxisintegrierte Studiengänge heute hervorragende Aufstiegschancen',
            explain: {
              en: 'Sentence b (“daher”) concludes that many strong Gymnasium students never seriously consider vocational training, unlocking the contrast “Dabei bieten gerade duale Ausbildungen …”.',
              ne: 'वाक्य b को “daher” ले राम्रा विद्यार्थीले व्यावसायिक तालिमबारे सोच्दै नसोच्ने निष्कर्ष दिन्छ र लगत्तैको “Dabei” विरोध वाक्यलाई खोल्छ।',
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
            answer: 'h',
            trapTag: {
              de: 'Ortsbezug-Anker („Dort“)',
              en: 'Place-reference anchor (“Dort”)',
              ne: 'स्थान-संकेत शब्द (“Dort”) मिलान',
            },
            evidence: 'besuchen Jugendliche in kleinen Gruppen echte Werkstätten, Pflegestationen, Labore und IT-Büros. [12] Nach jedem Besuch werten sie im Klassenverband systematisch aus',
            explain: {
              en: '“Dort” in sentence h points straight back to the workshops, wards, labs, and IT offices where students try small real-world tasks before evaluating each visit.',
              ne: 'वाक्य h को “Dort” ले अघिल्लो वाक्यका वर्कसप, अस्पताल र प्रयोगशालालाई जनाउँछ जहाँ विद्यार्थीले साना काम आफैँ अभ्यास गर्छन्।',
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
              de: 'Folge-Verknüpfung („Dadurch … Solche Begegnungen“)',
              en: 'Result-connector lock',
              ne: 'परिणाम-संयोजक मिलान',
            },
            evidence: 'sprechen sie die Sprache der Jugendlichen und berichten ungeschminkt über Arbeitszeiten, Berufsschule und Verdienst. [13] Solche Begegnungen auf Augenhöhe bauen Vorurteile gegenüber praktischen Berufen deutlich schneller ab',
            explain: {
              en: 'Because young trainees speak candidly in teens’ own language, “Dadurch” in sentence a explains that students finally dare to ask honest questions they hide from older adults.',
              ne: 'युवा प्रशिक्षार्थीले खुलस्त कुरा गर्ने भएकाले वाक्य a को “Dadurch” ले विद्यार्थीले ठूला मान्छेसँग सोध्न धक मान्ने प्रश्न सजिलै सोध्न सक्ने बताउँछ।',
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
            answer: 'f',
            trapTag: {
              de: 'Pronomen-Anker („ihnen“ = Mütter & Väter)',
              en: 'Pronoun anchor (“ihnen” = parents)',
              ne: 'सर्वनाम संकेत (“ihnen” = आमाबाबु)',
            },
            evidence: 'Mütter und Väter die mit Abstand einflussreichsten Ratgeber bei der Berufswahl bleiben – sich aber oft auf eigene Erfahrungen aus den neunziger Jahren stützen. [14] Moderne Schulen laden deshalb gezielt auch Familien zu Informationsabenden ein',
            explain: {
              en: '“ihnen” in sentence f refers directly to mothers and fathers relying on 1990s impressions, explaining why schools now invite families (“deshalb”) to info evenings.',
              ne: 'वाक्य f को “ihnen” ले ९० को दशकको अनुभवमा अड्किएका आमाबाबुलाई जनाउँछ, जसका कारण स्कुलले अहिले अभिभावकलाई पनि जानकारी साँझमा बोलाउँछन्।',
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
              de: 'Ablenker-Ausschluss (c & g)',
              en: 'Off-topic distractor elimination',
              ne: 'अप्रासंगिक वाक्य (c र g) हटाउने जाँच',
            },
            evidence: 'eigene Stärken realistisch einzuschätzen und tragfähige Entscheidungen zu treffen. [15] Wer diesen Prozess frühzeitig begleitet, verhindert nicht nur frustrierende Fehlstarts',
            explain: {
              en: 'Sentence d extends the idea of not locking 14-year-olds into one fixed path by framing a later change of direction as valuable learning. Sentences c (UK uniforms) and g (uni cafeterias) are off-topic distractors.',
              ne: 'वाक्य d ले पछि बाटो बदल्नुपर्दा पनि त्यसलाई कमजोरी होइन सिकाइ मान्नुपर्ने थप्छ। वाक्य c र g प्रसंगबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Wochenzeitung einen Artikel über moderne Prüfungsformen an deutschen Schulen. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Abschied vom roten Korrekturstift? Wie Schulen nach gerechteren Prüfungen suchen',
            subhead: 'Zentralabitur, Projektportfolios und künstliche Intelligenz stellen klassische Klausuren auf die Probe – doch jede Reform bringt neue Zielkonflikte',
            paragraphs: [
              {
                de: 'Kaum ein Ritual prägt den Schulalltag seit über einem Jahrhundert so stark wie die neunzigminütige Klassenarbeit auf kariertem Papier. Lange bevor textgenerierende KI-Programme in Kinderzimmern auftauchten oder Elternvereine kürzere Arbeitszeiten forderten, geriet dieses Format in der Bildungsforschung in die Kritik. Wiederholte Studien zeigten nämlich, dass identische Aufsätze je nach Bundesland und Lehrkraft um bis zu zwei volle Notenstufen unterschiedlich bewertet wurden – und dass eng getaktete Prüfungen oft kurzfristiges Auswendiglernen stärker belohnen als tiefes Problemverständnis.',
                marks: [
                  ['Lange bevor textgenerierende KI-Programme in Kinderzimmern auftauchten oder Elternvereine kürzere Arbeitszeiten forderten', 'trap'],
                  ['dass identische Aufsätze je nach Bundesland und Lehrkraft um bis zu zwei volle Notenstufen unterschiedlich bewertet wurden – und dass eng getaktete Prüfungen oft kurzfristiges Auswendiglernen stärker belohnen als tiefes Problemverständnis', 'answer'],
                ],
              },
              {
                de: 'Seit künstliche Intelligenz innerhalb von Sekunden fehlerfreie Referate und Gedichtanalysen verfasst, stehen klassische Hausarbeiten erst recht unter Druck. Der Berliner Bildungsforscher Dr. Jonas Albrecht warnt dennoch vor Kurzschlussreaktionen: Digitale Werkzeuge pauschal zu verbieten sei ebenso weltfremd, wie das eigene Schreiben ganz aufzugeben. Sein Vorschlag lautet vielmehr, schriftliche Hausarbeiten grundsätzlich mit einem zehnminütigen mündlichen Verteidigungsgespräch zu koppeln, in dem Jugendliche ihre Argumentation frei begründen und Rückfragen souverän beantworten müssen.',
                marks: [
                  ['Digitale Werkzeuge pauschal zu verbieten sei ebenso weltfremd, wie das eigene Schreiben ganz aufzugeben', 'trap'],
                  ['schriftliche Hausarbeiten grundsätzlich mit einem zehnminütigen mündlichen Verteidigungsgespräch zu koppeln, in dem Jugendliche ihre Argumentation frei begründen', 'answer'],
                ],
              },
              {
                de: 'Wie sich selbst reguläre Klausuren modernisieren lassen, erprobt seit zwei Jahren ein Stuttgarter Gymnasium mit sogenannten „Open-Book-Prüfungen“ in Geschichte und Biologie. Dabei dürfen Schülerinnen ihre Lehrbücher und eigenen Mitschriften offen auf dem Tisch nutzen. Entgegen spöttischen Befürchtungen führte dies keineswegs zu einer Welle geschenkter Bestnoten, und die Schreibzeit musste ebenfalls nicht verkürzt werden. Weil bloßes Abschreiben von Jahreszahlen nutzlos wurde, entwickelten die Fachschaften anspruchsvolle Fallstudien, die vernetztes Denken verlangten und das reine Auswendiglernen spürbar zurückdrängten.',
                marks: [
                  ['führte dies keineswegs zu einer Welle geschenkter Bestnoten', 'trap'],
                  ['die Schreibzeit musste ebenfalls nicht verkürzt werden', 'trap'],
                  ['entwickelten die Fachschaften anspruchsvolle Fallstudien, die vernetztes Denken verlangten und das reine Auswendiglernen spürbar zurückdrängten', 'answer'],
                ],
              },
              {
                de: 'Dennoch melden Hochschulen und größere Ausbildungsbetriebe deutliche Bedenken an, sobald über eine vollständige Abschaffung vergleichbarer Abschlussnoten diskutiert wird. Ihre Skepsis richtet sich weniger gegen die Leistungsbereitschaft junger Menschen als vielmehr gegen das Risiko neuer Ungerechtigkeit: Ohne überregionale, klar nachvollziehbare Maßstäbe drohten Bewerberinnen von weniger bekannten Schulen bei der Studienplatzvergabe benachteiligt zu werden, während familiäre Kontakte und der bloße Ruf einer Schule wieder an Gewicht gewinnen könnten.',
                marks: [
                  ['richtet sich weniger gegen die Leistungsbereitschaft junger Menschen', 'trap'],
                  ['Ohne überregionale, klar nachvollziehbare Maßstäbe drohten Bewerberinnen von weniger bekannten Schulen bei der Studienplatzvergabe benachteiligt zu werden', 'answer'],
                ],
              },
              {
                de: 'Einen vielbeachteten Mittelweg geht daher ein Verbund aus vierzehn Schulen in Schleswig-Holstein mit dem „Lernentwicklungs-Portfolio“. Über ein ganzes Schuljahr hinweg sammeln Jugendliche dort ausgewählte Werkstücke, Experimentierprotokolle sowie kurze Reflexionen darüber, wie sie ursprüngliche Denkfehler korrigiert haben. Auf prüfbare Standards verzichtet das Modell keineswegs: In den Kernfächern schließen die Halbjahre weiterhin mit transparenten Kriterienrastern ab, sodass Eltern und Jugendliche jederzeit genau nachvollziehen können, wie die Gesamtbewertung zustande kommt.',
                marks: [
                  ['sammeln Jugendliche dort ausgewählte Werkstücke, Experimentierprotokolle sowie kurze Reflexionen darüber, wie sie ursprüngliche Denkfehler korrigiert haben', 'answer'],
                  ['schließen die Halbjahre weiterhin mit transparenten Kriterienrastern ab', 'clue'],
                ],
              },
              {
                de: 'Unterm Strich verdeutlicht die Debatte, dass einfache Parolen weder den Jugendlichen noch den Lehrkräften helfen. Wer stur an Prüfungsritualen des neunzehnten Jahrhunderts festhält, prüft an der modernen Arbeitswelt vorbei; wer dagegen auf jeden objektiven Maßstab verzichtet, gefährdet die Fairness beim Übergang in Beruf und Studium. Zukunftsfähige Schulen verbinden klare, nachvollziehbare Bewertungsstandards mit vielfältigen Formaten, die echtes Verstehen und eigenständiges Problemlösen sichtbar machen.',
                marks: [
                  ['Wer stur an Prüfungsritualen des neunzehnten Jahrhunderts festhält, prüft an der modernen Arbeitswelt vorbei; wer dagegen auf jeden objektiven Maßstab verzichtet, gefährdet die Fairness', 'clue'],
                  ['verbinden klare, nachvollziehbare Bewertungsstandards mit vielfältigen Formaten, die echtes Verstehen und eigenständiges Problemlösen sichtbar machen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Warum gerieten klassische Klassenarbeiten laut dem ersten Absatz schon vor dem Aufkommen von KI in die Kritik?',
            options: [
              { key: 'a', label: 'a', text: 'Weil Elternverbände seit Jahren deutlich kürzere Prüfungszeiten durchsetzen wollten.' },
              { key: 'b', label: 'b', text: 'Weil Bewertungen stark schwankten und bloßes Auswendiglernen zu sehr belohnt wurde.' },
              { key: 'c', label: 'c', text: 'Weil textgenerierende Programme bereits vor Jahrzehnten Aufsätze verfälschten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zeitvorgriff-Falle („Lange bevor …“)',
              en: 'Timeline-inversion trap',
              ne: '“Lange bevor” समय-जाल',
            },
            evidence: 'dass identische Aufsätze je nach Bundesland und Lehrkraft um bis zu zwei volle Notenstufen unterschiedlich bewertet wurden – und dass eng getaktete Prüfungen oft kurzfristiges Auswendiglernen stärker belohnen als tiefes Problemverständnis.',
            explain: {
              en: 'AI and parent demands came later (“Lange bevor”). Research already criticized inconsistent grading across teachers/states and over-rewarding short-term memorization.',
              ne: 'AI र अभिभावकको माग धेरै पछि आएका हुन्। पहिले नै एउटै निबन्धमा फरक शिक्षकले फरक नम्बर दिने र बुझाइभन्दा रटानलाई प्राथमिकता दिने कमजोरी देखिएको थियो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Wie möchte der Bildungsforscher Dr. Jonas Albrecht auf den Einsatz von KI bei Hausarbeiten reagieren?',
            options: [
              { key: 'a', label: 'a', text: 'Schriftliche Arbeiten sollen durch ein kurzes mündliches Gespräch zur Begründung ergänzt werden.' },
              { key: 'b', label: 'b', text: 'Digitale Schreibwerkzeuge sollten im gesamten Schulbereich ausnahmslos verboten werden.' },
              { key: 'c', label: 'c', text: 'Jugendliche sollten zugunsten mündlicher Tests gar keine Hausarbeiten mehr schreiben.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Abgelehnte-Extreme-Falle',
              en: 'Rejected-extremes trap',
              ne: 'अस्वीकार गरिएका अतिवादी विकल्पको जाल',
            },
            evidence: 'Sein Vorschlag lautet vielmehr, schriftliche Hausarbeiten grundsätzlich mit einem zehnminütigen mündlichen Verteidigungsgespräch zu koppeln, in dem Jugendliche ihre Argumentation frei begründen',
            explain: {
              en: 'Albrecht rejects both blanket bans and abandoning writing; he recommends pairing take-home papers with a 10-minute oral defense.',
              ne: 'उनले प्रविधिमाथि प्रतिबन्ध लगाउने र लेखन नै छाड्ने दुवै अतिवाद अस्वीकार गर्दै लिखित कामसँगै १० मिनेटको मौखिक व्याख्या थप्न सुझाउँछन्।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welche Wirkung hatten die „Open-Book-Prüfungen“ am Stuttgarter Gymnasium?',
            options: [
              { key: 'a', label: 'a', text: 'Fast alle Schülerinnen und Schüler erhielten ohne Anstrengung Bestnoten.' },
              { key: 'b', label: 'b', text: 'Die verfügbare Arbeitszeit pro Klausur musste drastisch gekürzt werden.' },
              { key: 'c', label: 'c', text: 'Anspruchsvolle Fallaufgaben drängten das reine Auswendiglernen spürbar zurück.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Widerlegte-Befürchtungen-Falle',
              en: 'Disproved-fears trap',
              ne: 'गलत ठहरिएका शंकाको जाल',
            },
            evidence: 'entwickelten die Fachschaften anspruchsvolle Fallstudien, die vernetztes Denken verlangten und das reine Auswendiglernen spürbar zurückdrängten.',
            explain: {
              en: 'There was no wave of free top grades and no time cut; teachers wrote analytical case studies that rewarded connected thinking instead of rote memorization.',
              ne: 'सजिलै उत्कृष्ट नम्बर आउने वा समय घटाउनुपर्ने अवस्था आएन; बरु किताब खोल्न पाइने भएपछि गहिरो विश्लेषण चाहिने केस स्टडीले रटान घटायो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Welche Gefahr sehen Hochschulen und Ausbildungsbetriebe bei einer kompletten Abschaffung vergleichbarer Noten?',
            options: [
              { key: 'a', label: 'a', text: 'Dass Bewerberinnen von weniger bekannten Schulen bei der Auswahl benachteiligt werden.' },
              { key: 'b', label: 'b', text: 'Dass junge Erwachsene grundsätzlich keine Lust mehr auf Leistung zeigen.' },
              { key: 'c', label: 'c', text: 'Dass alle Schulen künftig dieselben Lehrbücher verwenden müssten.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Weniger-gegen-vs.-Vielmehr-Falle',
              en: '“Less about X than about Y” trap',
              ne: 'मुख्य चिन्ता छुट्याउने जाल',
            },
            evidence: 'Ohne überregionale, klar nachvollziehbare Maßstäbe drohten Bewerberinnen von weniger bekannten Schulen bei der Studienplatzvergabe benachteiligt zu werden',
            explain: {
              en: 'They do not doubt youth motivation; they warn that without comparable benchmarks, school reputation and family connections would unfairly outweigh merit.',
              ne: 'उनीहरूको शंका विद्यार्थीको मिहिनेतप्रति होइन; तुलनात्मक मापदण्ड नहुँदा कम चिनिएका स्कुलका विद्यार्थी पछि पर्ने र भनसुन हाबी हुने डर छ।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Was gehört zum Konzept des „Lernentwicklungs-Portfolios“ in Schleswig-Holstein?',
            options: [
              { key: 'a', label: 'a', text: 'Der vollständige Verzicht auf nachvollziehbare Maßstäbe in allen Kernfächern.' },
              { key: 'b', label: 'b', text: 'Die Dokumentation eigener Arbeiten und korrigierter Fehler kombiniert mit klaren Bewertungsrastern.' },
              { key: 'c', label: 'c', text: 'Die ausschließliche Bewertung durch externe Prüferinnen am Ende der Schulzeit.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Keineswegs-Verneinung-Falle',
              en: 'Negated-extreme distractor trap',
              ne: '“keineswegs” नकार शब्दको जाल',
            },
            evidence: 'sammeln Jugendliche dort ausgewählte Werkstücke, Experimentierprotokolle sowie kurze Reflexionen darüber, wie sie ursprüngliche Denkfehler korrigiert haben. ... schließen die Halbjahre weiterhin mit transparenten Kriterienrastern ab',
            explain: {
              en: 'Students collect work samples, lab logs, and error reflections across the year, while core subjects still conclude with transparent criterion rubrics.',
              ne: 'विद्यार्थीले वर्षभरि आफ्ना काम, प्रयोग विवरण र सुधारेका गल्तीको समीक्षा संकलन गर्छन्, अनि मुख्य विषयमा स्पष्ट मूल्यांकन तालिका कायम रहन्छ।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welche Schlussfolgerung zieht der Artikel am Ende zur Zukunft schulischer Prüfungen?',
            options: [
              { key: 'a', label: 'a', text: 'Schulen sollten aus Fairnessgründen strikt an traditionellen Klassenarbeiten festhalten.' },
              { key: 'b', label: 'b', text: 'Objektive Leistungsmaßstäbe passen nicht mehr in eine moderne Schule.' },
              { key: 'c', label: 'c', text: 'Zeitgemäße Prüfungen kombinieren transparente Standards mit praxisnahen Aufgabenformaten.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weder-noch-Fazit',
              en: 'Balanced-conclusion check',
              ne: 'सन्तुलित निष्कर्ष पहिचान',
            },
            evidence: 'Zukunftsfähige Schulen verbinden klare, nachvollziehbare Bewertungsstandards mit vielfältigen Formaten, die echtes Verstehen und eigenständiges Problemlösen sichtbar machen.',
            explain: {
              en: 'The conclusion rejects clinging to 19th-century drills as well as ditching objective criteria, urging a blend of transparent standards and varied real-world formats.',
              ne: 'लेखकले पुरानै रटान प्रणालीमा अड्किने र सबै मापदण्ड त्याग्ने दुवै अतिवाद अस्वीकार गर्दै पारदर्शी स्तर र विविध व्यावहारिक ढाँचाको संयोजन सुझाउँछन्।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollten private Smartphones auf dem gesamten Schulgelände verboten werden?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag c).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand spricht sich für ein striktes Verbot aus, weil heimliche Fotoaufnahmen auf dem Schulgelände Mobbing begünstigen.',
          options: [],
          answer: 'c (Herbert, 64)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Sollten private Smartphones an Schulen komplett verboten werden?',
            cards: [
              {
                key: 'a',
                title: 'Miriam (38)',
                meta: 'Kommentar a',
                de: 'An unserer Realschule sammeln wir die Geräte seit Herbst morgens in abschließbaren Handy-Garagen ein, und der Unterschied auf dem Schulhof ist unglaublich. Plötzlich spielen die Kinder in der großen Pause wieder Tischtennis, lachen laut miteinander und reden endlich wieder von Angesicht zu Angesicht, statt schweigend in der Ecke auf Bildschirme zu starren.',
                marks: [
                  ['in abschließbaren Handy-Garagen ein', 'clue'],
                  ['Plötzlich spielen die Kinder in der großen Pause wieder Tischtennis, lachen laut miteinander und reden endlich wieder von Angesicht zu Angesicht', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lukas (17)',
                meta: 'Kommentar b',
                de: 'Während des Unterrichts gehört das Handy natürlich stumm in die Tasche, da lenkt jedes Aufleuchten ab. Ein pauschales Verbot auf dem gesamten Gelände bis zum Schulschluss finde ich aber gerade für ältere Jahrgänge realitätsfremd: Wir schauen in Freistunden nach dem digitalen Vertretungsplan, teilen Mitschriften und organisieren unsere Zugverbindungen für den Heimweg.',
                marks: [
                  ['Während des Unterrichts gehört das Handy natürlich stumm in die Tasche', 'trap'],
                  ['Wir schauen in Freistunden nach dem digitalen Vertretungsplan, teilen Mitschriften und organisieren unsere Zugverbindungen für den Heimweg', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Herbert (64)',
                meta: 'Kommentar c · Beispiel (0)',
                de: 'Als pensionierter Schulleiter habe ich selbst erlebt, wie verheerend heimlich gefilmte Szenen auf dem Flur oder in Umkleiden für schüchterne Jugendliche sind. Ein klares Smartphone-Verbot auf dem gesamten Gelände ist der wirksamste Schutz vor digitalem Mobbing und gibt Kindern einen sicheren Raum zurück.',
                marks: [
                  ['heimlich gefilmte Szenen auf dem Flur oder in Umkleiden', 'clue'],
                  ['der wirksamste Schutz vor digitalem Mobbing', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Samira (29)',
                meta: 'Kommentar d',
                de: 'Ein reines Verbot bekämpft nur die Symptome und verschiebt das Problem einfach auf den Nachmittag zu Hause. Statt Geräte bloß wegzusperren, bräuchten Schulen verbindliche Medien-Workshops, in denen Jugendliche lernen, Benachrichtigungsfallen zu durchschauen, Privatsphäre-Einstellungen zu prüfen und ihre eigene Bildschirmzeit selbstbewusst zu begrenzen.',
                marks: [
                  ['verschiebt das Problem einfach auf den Nachmittag zu Hause', 'clue'],
                  ['bräuchten Schulen verbindliche Medien-Workshops, in denen Jugendliche lernen, Benachrichtigungsfallen zu durchschauen, Privatsphäre-Einstellungen zu prüfen und ihre eigene Bildschirmzeit selbstbewusst zu begrenzen', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Kerstin (47)',
                meta: 'Kommentar e',
                de: 'Grundsätzlich verstehe ich den Wunsch nach Ruhe im Schulhaus, aber mich ärgert eine offensichtliche Doppelmoral: Während Schülerinnen bei jedem Blick aufs Display sofort ermahnt werden, tippen manche Lehrkräfte während der Pausenaufsicht ungeniert private Nachrichten. Wenn eine solche Regel glaubwürdig wirken soll, muss sie sichtbar für alle Erwachsenen im Gebäude genauso gelten.',
                marks: [
                  ['eine offensichtliche Doppelmoral', 'clue'],
                  ['muss sie sichtbar für alle Erwachsenen im Gebäude genauso gelten', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Dennis (41)',
                meta: 'Kommentar f',
                de: 'Was mich bei dem ganzen Smartphone-Thema privat am meisten nervt, sind die hohen Folgekosten für Familien. Allein im letzten Jahr musste ich für unseren Sohn zweimal ein gesprungenes Display reparieren lassen, nachdem ihm das Gerät auf dem Rückweg vom Fußballtraining aus der Jackentasche gefallen war, und die monatlichen Datentarife werden auch nicht günstiger.',
                marks: [
                  ['die hohen Folgekosten für Familien', 'trap'],
                  ['zweimal ein gesprungenes Display reparieren lassen', 'trap'],
                ],
              },
              {
                key: 'g',
                title: 'Nadia (21)',
                meta: 'Kommentar g',
                de: 'An meiner früheren Schule wurde in der neunten Klasse ein handyfreies Jahr getestet, und ich war anfangs total genervt davon. Schon nach drei Wochen habe ich jedoch überrascht gemerkt, wie gut mir diese Pause tat: Ohne den ständigen Druck, sofort auf Gruppenchats zu antworten, konnte ich mich im Unterricht spürbar besser konzentrieren und war nachmittags viel weniger gestresst.',
                marks: [
                  ['ich war anfangs total genervt davon', 'trap'],
                  ['Ohne den ständigen Druck, sofort auf Gruppenchats zu antworten, konnte ich mich im Unterricht spürbar besser konzentrieren und war nachmittags viel weniger gestresst', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Prof. Dr. Martin Wegner (55)',
                meta: 'Kommentar h',
                de: 'Aus schulrechtlicher Sicht scheitern strenge Verbote in der Praxis fast immer dann, wenn jede Lehrkraft nach eigenem Geschmack Ausnahmen erlaubt oder wegschaut. Eine Regel entfaltet erst dann Wirkung, wenn Schulkonferenz, Eltern und Schülervertretung gemeinsam einheitliche Vorgaben samt klarer Aufbewahrungslösung beschließen und diese verlässlich durchsetzen.',
                marks: [
                  ['wenn jede Lehrkraft nach eigenem Geschmack Ausnahmen erlaubt oder wegschaut', 'clue'],
                  ['wenn Schulkonferenz, Eltern und Schülervertretung gemeinsam einheitliche Vorgaben samt klarer Aufbewahrungslösung beschließen und diese verlässlich durchsetzen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer lehnt ein totales Verbot auf dem Gelände ab, weil ältere Jugendliche das Gerät für schulische Organisation und den Heimweg brauchen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Herbert' },
              { key: 'd', label: 'd', text: 'Samira' },
              { key: 'e', label: 'e', text: 'Kerstin' },
              { key: 'f', label: 'f', text: 'Dennis' },
              { key: 'g', label: 'g', text: 'Nadia' },
              { key: 'h', label: 'h', text: 'Prof. Dr. Martin Wegner' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Unterricht-vs.-Freistunde-Falle',
              en: 'Class vs. free-period nuance',
              ne: 'कक्षा र खाली घण्टी बीचको फरक',
            },
            evidence: 'Ein pauschales Verbot auf dem gesamten Gelände bis zum Schulschluss finde ich aber gerade für ältere Jahrgänge realitätsfremd: Wir schauen in Freistunden nach dem digitalen Vertretungsplan, teilen Mitschriften und organisieren unsere Zugverbindungen für den Heimweg.',
            explain: {
              en: 'Lukas (b) agrees phones should be muted during lessons, but argues older students need them during free periods for substitute schedules, notes, and train connections.',
              ne: 'कक्षामा फोन साइलेन्ट राख्न सहमत भए पनि ठूला कक्षाका विद्यार्थीलाई रुटिन हेर्न, नोट साट्न र घर फर्किने रेल हेर्न फोन चाहिन्छ भन्ने धारणा Lukas (b) को हो।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer verlangt, dass eine Smartphone-Regel aus Gründen der Glaubwürdigkeit auch für die Lehrkräfte verbindlich sein muss?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Herbert' },
              { key: 'd', label: 'd', text: 'Samira' },
              { key: 'e', label: 'e', text: 'Kerstin' },
              { key: 'f', label: 'f', text: 'Dennis' },
              { key: 'g', label: 'g', text: 'Nadia' },
              { key: 'h', label: 'h', text: 'Prof. Dr. Martin Wegner' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Lehrkräfte-Stichwort-Falle (e vs. h)',
              en: 'Teachers keyword split',
              ne: 'शिक्षकको भूमिका छुट्याउने जाल',
            },
            evidence: 'Während Schülerinnen bei jedem Blick aufs Display sofort ermahnt werden, tippen manche Lehrkräfte während der Pausenaufsicht ungeniert private Nachrichten. Wenn eine solche Regel glaubwürdig wirken soll, muss sie sichtbar für alle Erwachsenen im Gebäude genauso gelten.',
            explain: {
              en: 'Kerstin (e) criticizes the double standard of scolding students while teachers text privately during break supervision, demanding identical rules for adults.',
              ne: 'विद्यार्थीलाई गाली गर्ने तर शिक्षकले ब्रेकमा आफैँ म्यासेज पठाउने दोहोरो मापदण्ड गलत हो र नियम ठूला मान्छेलाई पनि उस्तै लागू हुनुपर्छ भन्ने Kerstin (e) हुन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer berichtet aus dem Schulalltag, dass feste Aufbewahrungsfächer das soziale Miteinander in den Pausen belebt haben?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Herbert' },
              { key: 'd', label: 'd', text: 'Samira' },
              { key: 'e', label: 'e', text: 'Kerstin' },
              { key: 'f', label: 'f', text: 'Dennis' },
              { key: 'g', label: 'g', text: 'Nadia' },
              { key: 'h', label: 'h', text: 'Prof. Dr. Martin Wegner' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Aufbewahrung-Stichwort-Falle (a vs. h)',
              en: 'Storage-lockers keyword split',
              ne: 'लकर शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'sammeln wir die Geräte seit Herbst morgens in abschließbaren Handy-Garagen ein ... Plötzlich spielen die Kinder in der großen Pause wieder Tischtennis, lachen laut miteinander und reden endlich wieder von Angesicht zu Angesicht',
            explain: {
              en: 'Prof. Wegner recommends storage in principle, whereas Miriam (a) describes her school’s actual lockable “Handy-Garagen” bringing table tennis and face-to-face laughter back to recess.',
              ne: 'Prof. Wegner ले नीतिगत सुझाव मात्र दिन्छन्; फोन लकर राखेपछि ब्रेकमा बच्चाहरू फेरि टेबलटेनिस खेल्न र खुलेर कुरा गर्न थालेको प्रत्यक्ष अनुभव Miriam (a) को हो।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer betont, dass eine Handy-Regelung nur funktioniert, wenn alle Beteiligten sie gemeinsam beschließen und einheitlich anwenden?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Herbert' },
              { key: 'd', label: 'd', text: 'Samira' },
              { key: 'e', label: 'e', text: 'Kerstin' },
              { key: 'f', label: 'f', text: 'Dennis' },
              { key: 'g', label: 'g', text: 'Nadia' },
              { key: 'h', label: 'h', text: 'Prof. Dr. Martin Wegner' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Konsequenz-Fokus (e vs. h)',
              en: 'Role-model vs. uniform enforcement',
              ne: 'व्यक्तिगत उदाहरण र एकरूप नियम छुट्याउने',
            },
            evidence: 'Eine Regel entfaltet erst dann Wirkung, wenn Schulkonferenz, Eltern und Schülervertretung gemeinsam einheitliche Vorgaben samt klarer Aufbewahrungslösung beschließen und diese verlässlich durchsetzen.',
            explain: {
              en: 'Prof. Wegner (h) argues bans fail whenever teachers make ad-hoc exceptions; school councils, parents, and student reps must adopt and apply one uniform rule together.',
              ne: 'हरेक शिक्षकले आफूखुसी छुट दिए नियम असफल हुन्छ, त्यसैले सबै पक्ष मिलेर एउटै स्पष्ट नियम बनाएर कडाइसाथ लागू गर्नुपर्छ भन्ने धारणा Prof. Wegner (h) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer hält praktische Kurse zum bewussten Umgang mit Apps und Privatsphäre für wirksamer als reine Verbote?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Herbert' },
              { key: 'd', label: 'd', text: 'Samira' },
              { key: 'e', label: 'e', text: 'Kerstin' },
              { key: 'f', label: 'f', text: 'Dennis' },
              { key: 'g', label: 'g', text: 'Nadia' },
              { key: 'h', label: 'h', text: 'Prof. Dr. Martin Wegner' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Verbotskritik-Unterschied (b vs. d)',
              en: 'Logistics vs. media-literacy critique',
              ne: 'व्यावहारिक काम र मिडिया साक्षरता छुट्याउने',
            },
            evidence: 'Statt Geräte bloß wegzusperren, bräuchten Schulen verbindliche Medien-Workshops, in denen Jugendliche lernen, Benachrichtigungsfallen zu durchschauen, Privatsphäre-Einstellungen zu prüfen und ihre eigene Bildschirmzeit selbstbewusst zu begrenzen.',
            explain: {
              en: 'Samira (d) says bans only push issues into the afternoon and calls for mandatory workshops teaching notification awareness, privacy settings, and self-control.',
              ne: 'प्रतिबन्धले समस्या दिउँसो घरतिर मात्र सार्छ, बरु एपको नोटिफिकेसन जाल र प्राइभेसी सेटिङ बुझाउने अनिवार्य वर्कसप चाहिन्छ भन्ने Samira (d) हुन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer war zunächst gegen ein handyfreies Schuljahr, erlebte dadurch aber persönlich weniger Stress und bessere Konzentration?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Lukas' },
              { key: 'c', label: 'c', text: 'Herbert' },
              { key: 'd', label: 'd', text: 'Samira' },
              { key: 'e', label: 'e', text: 'Kerstin' },
              { key: 'f', label: 'f', text: 'Dennis' },
              { key: 'g', label: 'g', text: 'Nadia' },
              { key: 'h', label: 'h', text: 'Prof. Dr. Martin Wegner' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Ablenker-Falle (Dennis f)',
              en: 'Off-topic distractor check (f)',
              ne: 'प्रसंगबाहिरको कमेन्ट (f) बाट जोगिने',
            },
            evidence: 'ich war anfangs total genervt davon. Schon nach drei Wochen habe ich jedoch überrascht gemerkt ... Ohne den ständigen Druck, sofort auf Gruppenchats zu antworten, konnte ich mich im Unterricht spürbar besser konzentrieren und war nachmittags viel weniger gestresst.',
            explain: {
              en: 'Nadia (g) was annoyed at first by her school’s phone-free year, yet after three weeks felt sharper focus and less afternoon stress. (Dennis f is the unused distractor about cracked screens and data bills.)',
              ne: 'सुरुमा झर्को लागे पनि तीन हप्तामै ग्रुपच्याटको दबाब घटेर एकाग्रता बढेको र तनाव कम भएको आफ्नै अनुभव Nadia (g) को हो। (Dennis f स्क्रिन मर्मत खर्चबारे भएकाले बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus der Prüfungsordnung einer Städtischen Volkshochschule (VHS). Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Prüfungsordnung der Städtischen Volkshochschule (VHS) für Sprach- und Abschlussprüfungen (Auszug)',
            subhead: 'Verbindliche Vorschriften zur Verhinderung, Durchführung, Einsichtnahme und Bewertung',
            paragraphs: [
              {
                de: '(28) · Kann eine angemeldete Person die Prüfung wegen akuter Erkrankung nicht antreten, ist das Prüfungsamt zwingend vor Beginn des Prüfungstermins telefonisch oder per E-Mail zu benachrichtigen. Ein aussagekräftiges ärztliches Attest muss spätestens innerhalb von drei Werktagen im Original oder als beglaubigter Scan nachgereicht werden. Nur bei fristgerechtem Nachweis wird die bereits entrichtete Prüfungsgebühr ohne Bearbeitungsabzug auf den nächstmöglichen regulären Termin angerechnet; bei unentschuldigtem Fernbleiben verfällt der gezahlte Betrag vollständig.',
                marks: [
                  ['wegen akuter Erkrankung nicht antreten', 'answer'],
                  ['ärztliches Attest muss spätestens innerhalb von drei Werktagen', 'clue'],
                  ['wird die bereits entrichtete Prüfungsgebühr ohne Bearbeitungsabzug auf den nächstmöglichen regulären Termin angerechnet', 'answer'],
                  ['bei unentschuldigtem Fernbleiben verfällt der gezahlte Betrag vollständig', 'clue'],
                ],
              },
              {
                de: '(29) · Alle Prüfungsteilnehmenden müssen zwanzig Minuten vor Prüfungsbeginn ein gültiges amtliches Lichtbilddokument zur Identitätskontrolle vorlegen. Smartphones, Smartwatches, Kopfhörer sowie elektronische Übersetzungsgeräte sind vor dem Betreten des Saales vollständig auszuschalten und gegen eine nummerierte Marke bei der Aufsicht abzugeben. Auf dem Arbeitstisch sind ausschließlich einfache Stifte, eine nicht elektronische Armbanduhr sowie eine durchsichtige Wasserflasche zulässig; jeder Versuch der Täuschung führt zum sofortigen Ausschluss.',
                marks: [
                  ['gültiges amtliches Lichtbilddokument zur Identitätskontrolle vorlegen', 'answer'],
                  ['Smartphones, Smartwatches, Kopfhörer sowie elektronische Übersetzungsgeräte sind vor dem Betreten des Saales vollständig auszuschalten und gegen eine nummerierte Marke bei der Aufsicht abzugeben', 'answer'],
                  ['eine durchsichtige Wasserflasche zulässig', 'trap'],
                  ['jeder Versuch der Täuschung führt zum sofortigen Ausschluss', 'clue'],
                ],
              },
              {
                de: '(30) · Die schriftlichen Prüfungsergebnisse werden in der Regel vier Wochen nach dem Prüfungstag per Post sowie im geschützten Online-Portal bekannt gegeben. Nach Erhalt des Bescheids haben Teilnehmende innerhalb von vierzehn Tagen das Recht, nach vorheriger schriftlicher Terminvereinbarung persönlich Einsicht in ihre korrigierten Prüfungsbögen zu nehmen; das Abfotografieren oder Kopieren der Aufgabenhefte ist dabei nicht gestattet. Ein begründeter schriftlicher Widerspruch gegen die Bewertung muss spätestens binnen vier Wochen nach Zugang des Ergebnisses beim Prüfungsamt eingehen.',
                marks: [
                  ['schriftlichen Prüfungsergebnisse werden in der Regel vier Wochen nach dem Prüfungstag', 'answer'],
                  ['im geschützten Online-Portal', 'trap'],
                  ['persönlich Einsicht in ihre korrigierten Prüfungsbögen zu nehmen', 'answer'],
                  ['Ein begründeter schriftlicher Widerspruch gegen die Bewertung muss spätestens binnen vier Wochen', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Ermäßigte Prüfungsgebühren für Auszubildende und Studierende' },
              { key: 'b', de: 'Bekanntgabe der Ergebnisse, Einsichtnahme und Widerspruchsfrist' },
              { key: 'c', de: 'Ausstellung einer kostenpflichtigen Zweitschrift bei Verlust des Zertifikats' },
              { key: 'd', de: 'Rücktritt wegen Krankheit und Anrechnung der Prüfungsgebühr' },
              { key: 'e', de: 'Verpflegung in der Cafeteria und Pausenregelung zwischen Prüfungsteilen' },
              { key: 'f', de: 'Datenschutz bei der digitalen Anmeldung über das VHS-Online-Portal' },
              { key: 'g', de: 'Ausweispflicht, zugelassene Hilfsmittel und Umgang mit elektronischen Geräten' },
              { key: 'h', de: 'Auswahl externer Prüferinnen für mündliche Paarprüfungen' },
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
            answer: 'd',
            trapTag: {
              de: 'Einzelwort-Falle („Prüfungsgebühr“)',
              en: 'Single-word trap (exam fees)',
              ne: 'एउटा शब्दमा झुक्किने जाल (परीक्षा शुल्क)',
            },
            evidence: 'wegen akuter Erkrankung nicht antreten ... ärztliches Attest muss spätestens innerhalb von drei Werktagen ... wird die bereits entrichtete Prüfungsgebühr ohne Bearbeitungsabzug auf den nächstmöglichen regulären Termin angerechnet',
            explain: {
              en: 'Section (28) regulates withdrawing due to illness (medical note within 3 working days) and crediting the exam fee to the next date, matching heading d. Heading a falsely invents student discounts.',
              ne: 'अनुच्छेद (28) ले बिरामी भएर जाँच दिन नसक्दा डाक्टरको प्रमाणपत्र बुझाउने र परीक्षा शुल्क अर्को मितिमा सार्ने नियम बताउँछ, जुन शीर्षक d सँग मिल्छ। शीर्षक a मा छुटको कुरा लेखिएको छ जुन पाठमा छैन।',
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
            answer: 'g',
            trapTag: {
              de: 'Nebendetail-Falle („Wasserflasche“)',
              en: 'Side-detail trap (water bottle / cafeteria)',
              ne: 'सानो विवरणमा झुक्किने जाल (पानीको बोतल)',
            },
            evidence: 'gültiges amtliches Lichtbilddokument zur Identitätskontrolle vorlegen. Smartphones, Smartwatches, Kopfhörer sowie elektronische Übersetzungsgeräte sind vor dem Betreten des Saales vollständig auszuschalten ... Auf dem Arbeitstisch sind ausschließlich einfache Stifte, eine nicht elektronische Armbanduhr sowie eine durchsichtige Wasserflasche zulässig',
            explain: {
              en: 'Heading g covers every piece of section (29): photo ID check, handing in electronic devices, and allowed desk items. Heading e latches onto “water bottle” and invents cafeteria breaks.',
              ne: 'शीर्षक g ले अनुच्छेद (29) का सबै मुख्य कुरा समेट्छ: परिचयपत्र जाँच, विद्युतीय उपकरण बुझाउने नियम र डेस्कमा राख्न पाइने सामग्री। शीर्षक e पानीको बोतल देखेर झुक्याउने जाल हो।',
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
            answer: 'b',
            trapTag: {
              de: 'Online-Portal-Falle (b vs. f)',
              en: 'Portal-keyword trap',
              ne: 'अनलाइन पोर्टल शब्दको जाल',
            },
            evidence: 'Die schriftlichen Prüfungsergebnisse werden in der Regel vier Wochen nach dem Prüfungstag ... persönlich Einsicht in ihre korrigierten Prüfungsbögen zu nehmen ... Ein begründeter schriftlicher Widerspruch gegen die Bewertung muss spätestens binnen vier Wochen',
            explain: {
              en: 'Section (30) covers releasing results after 4 weeks, inspecting marked exam papers within 14 days, and the 4-week appeal deadline (heading b). Heading f is a trap triggered by “Online-Portal”.',
              ne: 'अनुच्छेद (30) ले ४ हप्तापछि नतिजा प्रकाशन, १४ दिनभित्र कपी हेर्ने अधिकार र ४ हप्ताको पुनरावेदन म्याद समेट्छ (शीर्षक b)। शीर्षक f “Online-Portal” शब्द देखेर झुक्याउने जाल हो।',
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
          'Sie schreiben einen Forumsbeitrag für ein Bildungsportal zum Thema „Schulnoten abschaffen und durch schriftliche Rückmeldungen ersetzen?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung dazu, ob klassische Schulnoten abgeschafft und durch schriftliche Rückmeldungen ersetzt werden sollten.',
            en: 'State your own opinion on whether traditional school grades should be replaced with written feedback.',
            ne: 'स्कुलका पारम्परिक अंक हटाएर लिखित प्रतिक्रिया राख्ने विषयमा आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum Ziffernnoten von vielen Schülerinnen, Schülern und Eltern kritisch gesehen werden.',
            en: 'Give reasons why many students and parents view numeric grades critically.',
            ne: 'धेरै विद्यार्थी र अभिभावकले अंक प्रणालीको किन आलोचना गर्छन् भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie andere Möglichkeiten, Leistungen in der Schule fair zu beurteilen.',
            en: 'Name alternative ways to assess student performance fairly at school.',
            ne: 'स्कुलमा विद्यार्थीको क्षमता निष्पक्ष रूपमा मूल्यांकन गर्ने अरू उपायहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser anderen Beurteilungsformen.',
            en: 'Explain the advantages of those alternative assessment methods.',
            ne: 'ती वैकल्पिक मूल्यांकन तरिकाका फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 points developed with concrete examples and balanced reasoning. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस उदाहरण र सन्तुलित तर्कसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clear 4-paragraph structure with strong B2 connectors (“Einerseits … andererseits”, “Darüber hinaus”, “Zwar … doch zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको बनावट र “Einerseits … andererseits”, “Darüber hinaus”, “Zwar … doch zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate verb-final word order in subordinate clauses (“dass”, “sodass”, “um … zu”), clean case endings, and reliable passive/infinitive forms.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सही वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Varied B2 education vocabulary (“Ziffernnoten”, “Leistungsdruck”, “Kompetenzraster”, “Rückmeldekultur”) instead of repeating “gut / schlecht / Stress”.',
            ne: '“gut / schlecht / Stress” नदोहोर्‍याई “Ziffernnoten”, “Leistungsdruck”, “Kompetenzraster”, “Rückmeldekultur” जस्ता विविध B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der anhaltenden Debatte über zeitgemäße Leistungsbewertung spreche ich mich dafür aus, klassische Ziffernnoten zumindest bis zur achten Klasse durch verständliche schriftliche Rückmeldungen zu ersetzen. Eine einzelne Zahl auf dem Zeugnis verrät schließlich kaum, welche Stärken ein Kind besitzt und wo genau Unterstützung nötig ist.

Dass viele Schülerinnen, Schüler und Eltern Ziffernnoten kritisch betrachten, hat nachvollziehbare Gründe. Einerseits erzeugen drohende Fünfen oder Sechsen enormen Leistungsdruck und Prüfungsangst, sodass Kinder Fehler eher verstecken statt offen nachzufragen; andererseits gelten Bewertungen zwischen verschiedenen Lehrkräften und Bundesländern häufig als kaum vergleichbar und wenig transparent.

Als wirksame Alternativen bieten sich fachliche Kompetenzraster, halbjährliche Lernentwicklungsgespräche mit Eltern und Jugendlichen sowie langfristige Projektportfolios an. Darüber hinaus könnten Präsentationen und mündliche Fachgespräche stärker einbezogen werden, um neben bloßem Faktenwissen auch Teamfähigkeit und selbstständiges Problemlösen fair zu erfassen.

Der große Vorteil dieser Bewertungsformen besteht darin, dass selbst kleine Fortschritte konkret sichtbar werden und Lernende gezielte Tipps für den nächsten Schritt erhalten. Zwar bleiben vergleichbare Maßstäbe für spätere Abschlusszeugnisse sinnvoll, doch zusammenfassend fördert eine wertschätzende Rückmeldekultur die Lernfreude deutlich nachhaltiger als bloßer Zifferndruck.`,
          marks: [
            ['spreche ich mich dafür aus, klassische Ziffernnoten zumindest bis zur achten Klasse durch verständliche schriftliche Rückmeldungen zu ersetzen', 'answer'],
            ['welche Stärken ein Kind besitzt und wo genau Unterstützung nötig ist', 'clue'],
            ['Einerseits erzeugen drohende Fünfen oder Sechsen enormen Leistungsdruck und Prüfungsangst', 'answer'],
            ['andererseits gelten Bewertungen zwischen verschiedenen Lehrkräften und Bundesländern häufig als kaum vergleichbar', 'answer'],
            ['fachliche Kompetenzraster, halbjährliche Lernentwicklungsgespräche mit Eltern und Jugendlichen sowie langfristige Projektportfolios', 'answer'],
            ['Darüber hinaus könnten Präsentationen und mündliche Fachgespräche stärker einbezogen werden', 'clue'],
            ['dass selbst kleine Fortschritte konkret sichtbar werden und Lernende gezielte Tipps für den nächsten Schritt erhalten', 'answer'],
            ['doch zusammenfassend fördert eine wertschätzende Rückmeldekultur die Lernfreude deutlich nachhaltiger als bloßer Zifferndruck', 'clue'],
          ],
          why: {
            en: '173 words. Covers each of the 4 bullets in its own balanced paragraph, takes a nuanced stance (written feedback through Grade 8 while keeping comparable benchmarks for final certificates), links arguments with rich B2 structures (“Einerseits … andererseits”, “Darüber hinaus”, “Zwar … doch zusammenfassend”), and uses precise school vocabulary.',
            ne: '१७३ शब्द। चारै बुँदालाई छुट्टाछुट्टै सन्तुलित अनुच्छेदमा समेटिएको छ, कक्षा ८ सम्म लिखित प्रतिक्रिया र अन्तिम प्रमाणपत्रमा तुलनात्मक मापदण्ड राख्ने परिपक्व धारणा छ, र उच्चस्तरीय B2 संयोजक अनि सटीक शब्दावली प्रयोग भएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde, dass man Schulnoten abschaffen sollte, weil Noten für Kinder oft nicht gut sind. Viele Schüler haben zu viel Stress vor Tests und die Eltern werden traurig, wenn die Note schlecht ist.

Außerdem vergleichen Lehrer die Schüler immer mit Zahlen von eins bis sechs und das ist manchmal unfair.

Man kann auch andere Sachen in der Schule machen. Zum Beispiel können Lehrer einen kleinen Brief schreiben oder mit den Kindern sprechen. Das ist viel besser, weil dann alle Kinder weniger Angst haben und lieber in die Schule gehen. Ich hoffe, dass es bald keine Noten mehr gibt.`,
          marks: [
            ['weil Noten für Kinder oft nicht gut sind', 'trap'],
            ['Viele Schüler haben zu viel Stress', 'clue'],
            ['Man kann auch andere Sachen in der Schule machen', 'trap'],
            ['Das ist viel besser, weil dann alle Kinder weniger Angst haben', 'trap'],
          ],
          why: {
            en: 'Only 98 words (well below the 150-word B2 target), repeats simple A2/B1 words (“gut”, “schlecht”, “Stress”, “Sachen”), relies almost exclusively on basic “weil”-clauses, and sketches bullets 3 and 4 only superficially.',
            ne: 'जम्मा ९८ शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), “gut / schlecht / Stress / Sachen” जस्ता साधारण शब्द दोहोरिएका छन्, लगभग सबै वाक्य साधारण “weil” मा सीमित छन्, र बुँदा ३–४ सतही छन्।',
          },
        },
        protocol: [
          {
            label: { en: '1. Map 4 paragraphs', ne: '१. ४ अनुच्छेदको योजना बनाउनुहोस्' },
            en: 'Give each of the 4 bullets its own ~40–45 word paragraph so you comfortably reach 165–185 words with full content marks.',
            ne: 'चारै बुँदालाई ४०–४५ शब्दका छुट्टाछुट्टै अनुच्छेद छुट्याउनुहोस् ताकि विषयवस्तु नछुटी १६५–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Use B2 connectors', ne: '२. B2 संयोजक प्रयोग गर्नुहोस्' },
            en: 'Upgrade simple “und / aber / weil” sentences with “Einerseits … andererseits”, “Darüber hinaus”, “sodass”, and “Zwar … doch”.',
            ne: 'साधारण “und / aber / weil” को सट्टा “Einerseits … andererseits”, “Darüber hinaus”, “sodass” र “Zwar … doch” चलाउनुहोस्।',
          },
          {
            label: { en: '3. Proofread endings', ne: '३. अन्त्यमा व्याकरण जाँच्नुहोस्' },
            en: 'Reserve 5 minutes to count words (>150), check subordinate-clause verbs at the end, and verify noun capitalization.',
            ne: 'अन्तिम ५ मिनेट शब्द संख्या (>१५०), सहायक वाक्यको अन्तिम क्रिया र नामको ठूलो अक्षर जाँच्न राख्नुहोस्।',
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
          'Sie besuchen ein Berufskolleg und sind für die schriftliche Abschlussprüfung im Fach Mathematik am Donnerstag, dem 14. Mai, um 9:00 Uhr angemeldet. Soeben hat die zuständige Berufskammer jedoch Ihre verbindliche staatliche Praxisprüfung aus organisatorischen Gründen genau auf denselben Vormittag verlegt. Schreiben Sie eine formelle E-Mail an die Leiterin des Prüfungsamtes, Frau Dr. Petra Bergmann, und bitten Sie um einen Ausweichtermin. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie höflich um eine baldige Rückmeldung und um Verständnis für Ihr Anliegen.',
            en: 'Politely ask for an early reply and understanding for your request. (Scrambled — put this 4th, right before signing off!)',
            ne: 'चाँडै जवाफ र आफ्नो समस्याप्रति समझदारीका लागि शिष्ट अनुरोध गर्नुहोस्। (क्रम नमिलेको कार्ड — चौथोमा राख्नुहोस्!)',
          },
          {
            de: 'Schlagen Sie ein konkretes Vorgehen vor und bieten Sie an, den offiziellen Nachweis über den anderen Prüfungstermin einzureichen.',
            en: 'Propose a concrete next step and offer to submit the official confirmation of the clashing exam. (Put this 3rd, after explaining the clash!)',
            ne: 'ठोस समाधान प्रस्ताव गर्नुहोस् र अर्को परीक्षाको आधिकारिक प्रमाण बुझाउने कुरा लेख्नुहोस्। (कारण बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (schriftliche Abschlussprüfung am 14. Mai).',
            en: 'State the reason you are writing (written final math exam on May 14). (Put this 1st, right after the greeting!)',
            ne: 'इमेल लेख्नुको मुख्य कारण (१४ मेको गणित अन्तिम परीक्षा) सुरुमै खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Erklären Sie genau, wie es zu der Terminüberschneidung gekommen ist.',
            en: 'Explain clearly how the scheduling clash happened. (Put this 2nd, right after the occasion!)',
            ne: 'दुई परीक्षाको मिति कसरी जुध्न पुग्यो स्पष्ट कारण बताउनुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled prompt cards addressed with clear exam details. Under 50 words (<50%) triggers 0 points.',
            ne: 'चारै छरिएका कार्ड (विषय, कारण, ठोस प्रस्ताव, समझदारी) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम लेखे सिधै ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Logically reordered formal email (Betreff → Anrede → Anlass → Grund → konkreter Vorschlag → Bitte um Verständnis → Grußformel) using polite Konjunktiv II.',
            ne: 'छरिएका कार्डलाई औपचारिक क्रममा मिलाउने (Betreff → विषय → कारण → प्रस्ताव → समझदारी → बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and clean subordinate clauses.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Formal institutional phrasing (“Terminüberschneidung”, “Ausweichtermin”, “Nachschreibetermin”, “offizielles Einladungsschreiben einreichen”).',
            ne: 'औपचारिक प्रशासनिक शब्दावली (“Terminüberschneidung”, “Ausweichtermin”, “Nachschreibetermin”, “einreichen”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Bitte um Ausweichtermin wegen Terminüberschneidung – Abschlussprüfung Mathematik am 14. Mai

Sehr geehrte Frau Dr. Bergmann,

ich wende mich heute wegen der schriftlichen Abschlussprüfung im Fach Mathematik am Donnerstag, dem 14. Mai, um neun Uhr an Sie. Leider liegt bei mir eine unvermeidbare Terminüberschneidung vor, sodass ich um einen Ausweichtermin bitten muss.

Der Grund dafür ist, dass die zuständige Berufskammer meine verbindliche staatliche Praxisprüfung kurzfristig aus organisatorischen Gründen genau auf denselben Vormittag verlegt hat. Da eine Verschiebung dieser Kammerprüfung nicht möglich ist, kann ich beide Termine unmöglich wahrnehmen.

Ich möchte Ihnen daher vorschlagen, das offizielle Einladungsschreiben der Kammer noch heute per E-Mail einzureichen und meine Mathematikprüfung am regulären Nachschreibetermin Ende Mai abzulegen.

Für die Umstände entschuldige ich mich und bitte herzlich um eine baldige Rückmeldung sowie Ihr Verständnis.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Bitte um Ausweichtermin wegen Terminüberschneidung – Abschlussprüfung Mathematik am 14. Mai', 'clue'],
            ['ich wende mich heute wegen der schriftlichen Abschlussprüfung im Fach Mathematik am Donnerstag, dem 14. Mai, um neun Uhr an Sie', 'answer'],
            ['dass die zuständige Berufskammer meine verbindliche staatliche Praxisprüfung kurzfristig aus organisatorischen Gründen genau auf denselben Vormittag verlegt hat', 'answer'],
            ['das offizielle Einladungsschreiben der Kammer noch heute per E-Mail einzureichen und meine Mathematikprüfung am regulären Nachschreibetermin Ende Mai abzulegen', 'answer'],
            ['bitte herzlich um eine baldige Rückmeldung sowie Ihr Verständnis', 'answer'],
          ],
          why: {
            en: '134 words. Reorders the 4 scrambled cards cleanly (Card 3 → Card 4 → Card 2 → Card 1), opens with a sharp Betreff and exact title (“Sehr geehrte Frau Dr. Bergmann,”), explains the uncontrollable chamber reschedule diplomatically, offers immediate written proof plus the official make-up date, and closes formally.',
            ne: '१३४ शब्द। छरिएका ४ कार्डलाई सही क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff र पदवीसहितको सम्बोधन छ, तुरुन्त आधिकारिक प्रमाण पठाउने र नियमित वैकल्पिक मितिमा जाँच दिने ठोस प्रस्ताव राखिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Bergmann,

bitte antworten Sie mir schnell und haben Sie Verständnis. Ich kann vielleicht nächste Woche irgendwann die Prüfung nachschreiben und bringe einen Zettel mit. Ich schreibe wegen der Mathe-Prüfung am 14. Mai. Ich habe nämlich am selben Tag noch eine andere Prüfung von der Kammer. Deswegen müssen Sie mir einen neuen Termin geben.

Liebe Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Bergmann', 'trap'],
            ['bitte antworten Sie mir schnell und haben Sie Verständnis', 'trap'],
            ['vielleicht nächste Woche irgendwann', 'trap'],
            ['Ich schreibe wegen der Mathe-Prüfung am 14. Mai', 'clue'],
            ['Deswegen müssen Sie mir einen neuen Termin geben', 'trap'],
            ['Liebe Grüße', 'trap'],
          ],
          why: {
            en: 'Only 58 words (close to the 50-word zero-point cutoff!). Follows the scrambled card order blindly (demanding a fast reply before mentioning the exam), drops “Dr.” with casual “Hallo / Liebe Grüße”, sounds demanding (“müssen Sie mir …”), and stays vague (“irgendwann”, “einen Zettel”).',
            ne: 'जम्मा ५८ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक!)। छरिएकै क्रममा लेख्दा परीक्षाबारे नबताउँदै छिटो जवाफ मागिएको छ, “Dr.” हटाएर अनौपचारिक “Hallo / Liebe Grüße” चलाइएको छ, “müssen Sie mir” आदेशात्मक छ, र मिति अस्पष्ट (“irgendwann”) छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Unscramble before writing', ne: '१. लेख्नुअघि कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 cards first: 1 Occasion → 2 Exact reason → 3 Concrete solution + proof → 4 Polite closing request.',
            ne: 'लेख्नुअघि चारै कार्डको क्रम तय गर्नुहोस्: १ विषय → २ स्पष्ट कारण → ३ ठोस समाधान र प्रमाण → ४ शिष्ट अनुरोध।',
          },
          {
            label: { en: '2. Keep institutional register', ne: '२. औपचारिक शैली कायम राख्नुहोस्' },
            en: 'Include “Betreff:”, full title (“Sehr geehrte Frau Dr. …”), lowercase word after the comma, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, पूरा पदवी (“Sehr geehrte Frau Dr. …”), अल्पविरामपछि सानो अक्षर र अन्त्यमा “Mit freundlichen Grüßen” + पूरा नाम लेख्नुहोस्।',
          },
          {
            label: { en: '3. Sound cooperative', ne: '३. सहयोगात्मक भाषा चलाउनुहोस्' },
            en: 'Replace pushy “müssen Sie” with polite Konjunktiv II (“Ich möchte Ihnen vorschlagen …” / “wäre ich Ihnen sehr dankbar”) and name an exact document + exam slot.',
            ne: '“müssen Sie” जस्तो कडा भाषाको सट्टा शिष्ट प्रस्ताव राख्नुहोस् र आधिकारिक कागजात अनि स्पष्ट वैकल्पिक मिति खुलाउनुहोस्।',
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
        promptTitle: 'Thema: Wege nach dem Schulabschluss – Universitätsstudium, duale Ausbildung, Freiwilligendienst oder Auslandsjahr?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Wege, die Jugendlichen direkt nach dem Schulabschluss offenstehen.',
            cue: 'Universitätsstudium · duale Ausbildung · Freiwilligendienst · Auslandsjahr',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Aufbau, Dauer, Vergütung und Arbeitsalltag).',
            cue: 'Fokus: z. B. duale Berufsausbildung in Betrieb und Berufsschule',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen dieser gewählten Option sachlich gegeneinander ab.',
            cue: 'Einerseits (frühe Praxis, eigenes Gehalt) … andererseits (frühe Festlegung, enger Arbeitsalltag)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Danke für deinen spannenden Vortrag! Bereuen es viele Jugendliche nicht später, direkt eine Ausbildung gemacht zu haben, wenn sie in Führungspositionen aufsteigen möchten, wo oft ein Studium verlangt wird?',
            en: 'Thanks for your engaging talk! Don’t many young people regret choosing vocational training right away if they later want leadership roles that often expect a university degree?',
            ne: 'तिम्रो रोचक प्रस्तुतिको लागि धन्यवाद! पछि नेतृत्व तहमा जान डिग्री खोजिने हुँदा स्कुललगत्तै सीपमूलक तालिम रोज्ने धेरै युवालाई पछुतो हुँदैन र?',
          },
          {
            speaker: 'Prüferin (Frau Dr. Weber)',
            gender: 'female',
            de: 'Wie werden Universitätsstudium und praktische Berufsausbildung bei Eltern und Schulen in Ihrem Heimatland im Vergleich zu Deutschland bewertet?',
            en: 'How are university degrees and practical vocational training viewed by parents and schools in your home country compared with Germany?',
            ne: 'जर्मनीको तुलनामा तपाईंको देशका अभिभावक र स्कुलले कलेज डिग्री र व्यावहारिक व्यावसायिक तालिमलाई कसरी हेर्छन्?',
          },
          {
            speaker: 'Prüfer (Herr Lindner)',
            gender: 'male',
            de: 'Sollten Schulen Ihrer Meinung nach schon vor dem Abschluss ein mehrwöchiges Pflichtpraktikum in einem praktischen Betrieb vorschreiben?',
            en: 'In your view, should schools require a multi-week compulsory internship at a practical workplace before graduation?',
            ne: 'तपाईंको विचारमा स्कुलले पास हुनुअघि नै कुनै कार्यस्थलमा केही हप्ताको अनिवार्य इन्टर्नसिप लागू गर्नुपर्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Wege nach dem Schulabschluss“ beleuchten. Nach der letzten Abschlussprüfung stehen junge Menschen vor einer breiten Palette an Möglichkeiten: Viele schreiben sich direkt für ein klassisches Universitätsstudium ein, andere starten sofort eine duale Berufsausbildung, und wieder andere nutzen zunächst ein Freiwilliges Soziales Jahr oder ein Auslandsjahr als Au-pair beziehungsweise beim Work-and-Travel, um erst einmal praktische Lebenserfahrung zu sammeln.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema', 'clue'],
              ['ein klassisches Universitätsstudium ein, andere starten sofort eine duale Berufsausbildung, und wieder andere nutzen zunächst ein Freiwilliges Soziales Jahr oder ein Auslandsjahr', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich die duale Ausbildung, weil sie weltweit für ihre enge Verbindung von Theorie und Praxis geschätzt wird. Sie dauert in der Regel zwei bis dreieinhalb Jahre und kombiniert zwei feste Lernorte: An drei oder vier Tagen pro Woche arbeiten die Auszubildenden direkt im Betrieb an echten Kundenprojekten, während sie an ein bis zwei Tagen beziehungsweise im Blockunterricht die Berufsschule besuchen. Schon ab dem ersten Monat erhalten sie dabei eine feste monatliche Ausbildungsvergütung.',
            marks: [
              ['Genauer vorstellen möchte ich die duale Ausbildung', 'clue'],
              ['arbeiten die Auszubildenden direkt im Betrieb an echten Kundenprojekten, während sie an ein bis zwei Tagen beziehungsweise im Blockunterricht die Berufsschule besuchen', 'answer'],
              ['eine feste monatliche Ausbildungsvergütung', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieses Weges. Ein riesiger Vorteil besteht darin, dass man früh finanziell unabhängig wird, im Team konkrete Verantwortung übernimmt und sehr häufig direkt vom Ausbildungsbetrieb übernommen wird. Auf der anderen Seite erfordert die Entscheidung eine relativ frühe Festlegung auf ein bestimmtes Berufsfeld, die Arbeitswoche lässt deutlich weniger zeitliche Freiheit als ein Studium, und manche Branchen kämpfen noch immer gegen Vorurteile im gesellschaftlichen Ansehen. Zusammenfassend gibt es keinen einzigen Königsweg nach der Schule – entscheidend ist, dass junge Menschen nach ihren persönlichen Stärken wählen können. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Rückfragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieses Weges', 'clue'],
              ['dass man früh finanziell unabhängig wird, im Team konkrete Verantwortung übernimmt und sehr häufig direkt vom Ausbildungsbetrieb übernommen wird', 'answer'],
              ['Auf der anderen Seite erfordert die Entscheidung eine relativ frühe Festlegung auf ein bestimmtes Berufsfeld', 'answer'],
              ['ich freue mich jetzt auf Ihre Rückfragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Danke für deinen spannenden Vortrag! Bereuen es viele Jugendliche nicht später, direkt eine Ausbildung gemacht zu haben, wenn sie in Führungspositionen aufsteigen möchten, wo oft ein Studium verlangt wird?',
            marks: [
              ['wenn sie in Führungspositionen aufsteigen möchten', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr wichtige Frage, Janek, denn genau diese Sorge schreckt viele Familien ab. Tatsächlich ist das deutsche System heute aber überraschend durchlässig: Nach einer abgeschlossenen Lehre kann man den Meisterbrief oder den staatlich geprüften Techniker erwerben, ein eigenes Unternehmen gründen oder sogar ohne klassisches Abitur berufsbegleitend studieren. Gerade Personalabteilungen schätzen Führungskräfte enorm, die die Praxis von der Pike auf kennen.',
            marks: [
              ['Das ist eine sehr wichtige Frage', 'clue'],
              ['den Meisterbrief oder den staatlich geprüften Techniker erwerben, ein eigenes Unternehmen gründen oder sogar ohne klassisches Abitur berufsbegleitend studieren', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Dr. Weber)',
            gender: 'female',
            de: 'Wie werden Universitätsstudium und praktische Berufsausbildung bei Eltern und Schulen in Ihrem Heimatland im Vergleich zu Deutschland bewertet?',
            marks: [
              ['in Ihrem Heimatland im Vergleich zu Deutschland bewertet', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In Nepal genießen akademische Abschlüsse – vor allem in Medizin, Ingenieurwesen und Informatik – traditionell ein sehr viel höheres gesellschaftliches Prestige als handwerkliche Ausbildungen. Viele Eltern setzen ihre Kinder nach dem Schulabschluss unter großen Druck, sofort ein Studium zu beginnen, auch wenn der Arbeitsmarkt gar nicht genug Stellen für alle Absolventinnen bietet. Inzwischen gewinnen jedoch technische Fachschulen und praxisnahe Lehrgänge langsam an Anerkennung, und das deutsche duale Modell gilt bei uns oft als inspirierendes Vorbild.',
            marks: [
              ['genießen akademische Abschlüsse – vor allem in Medizin, Ingenieurwesen und Informatik – traditionell ein sehr viel höheres gesellschaftliches Prestige', 'answer'],
              ['gewinnen jedoch technische Fachschulen und praxisnahe Lehrgänge langsam an Anerkennung', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Write short keyword cues during your 15-minute prep rather than full sentences. Signpost every section clearly (“Genauer vorstellen möchte ich …”, “Kommen wir nun zu den Vor- und Nachteilen …”), and answer both partner and examiner follow-ups with concrete examples.',
          ne: '१५ मिनेटको तयारीमा पूरै वाक्य नलेखेर मुख्य शब्द मात्र टिप्नुहोस्। हरेक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी अनि परीक्षक दुवैको प्रश्नमा ठोस उदाहरणसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Budget 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes jotting 4 short keyword blocks for Teil 1, saving 7 minutes to outline your Teil 2 debate arguments.',
            ne: 'भाग १ का ४ मुख्य बुँदा टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost each step', ne: '२. हरेक खण्ड स्पष्ट जोड्नुहोस्' },
            en: 'Use audible signposts (“Ein riesiger Vorteil besteht darin …”, “Auf der anderen Seite …”, “Zusammenfassend …”) so examiners track your structure effortlessly.',
            ne: '“Ein riesiger Vorteil …”, “Auf der anderen Seite …”, “Zusammenfassend …” जस्ता स्पष्ट संकेत शब्दले संरचना देखाउनुहोस्।',
          },
          {
            label: { en: '3. Answer Q&A confidently', ne: '३. प्रश्नोत्तर आत्मविश्वासले दिनुहोस्' },
            en: 'Acknowledge each question warmly (“Das ist eine sehr wichtige Frage …”) and respond in 2–3 concrete, natural sentences.',
            ne: 'प्रश्नको सहज स्वागत गरेर (“Das ist eine sehr wichtige Frage …”) ठोस उदाहरणसहित २–३ स्पष्ट वाक्यमा जवाफ दिनुहोस्।',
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
        promptTitle: 'Streitfrage: Sollten private Smartphones auf dem gesamten Schulgelände bis einschließlich Klasse 10 verboten werden?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob ein generelles Smartphone-Verbot bis Klasse zehn sinnvoll ist.',
            cue: 'Meiner Überzeugung nach … / Ich stehe einem pauschalen Verbot skeptisch gegenüber …',
          },
          {
            head: '2. Konzentration & Schutz (Pro)',
            prompt: 'Weniger Ablenkung im Unterricht · Schutz vor heimlichen Aufnahmen und Cybermobbing · mehr Bewegung und echte Gespräche in Pausen.',
            cue: 'Lernruhe & soziales Miteinander',
          },
          {
            head: '3. Medienkompetenz & Alltag (Kontra)',
            prompt: 'Selbstkontrolle lernt man nicht durch bloße Verbote · Erreichbarkeit auf dem Schulweg für Buspendler · digitale Recherche im Unterricht.',
            cue: 'Eigenverantwortung & Organisation',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Bedenken Ihres Partners auf und einigen Sie sich in der letzten Minute auf eine praktikable Schulregel.',
            cue: 'Wie wäre folgender Kompromiss …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Aber wenn wir Smartphones bis Klasse zehn komplett verbieten, lernen Jugendliche doch nie eigenverantwortlich mit ihren Geräten umzugehen – und hängen nachmittags nur umso länger am Bildschirm!',
            en: 'But if we ban smartphones completely up to Grade 10, teens never learn to handle their devices responsibly — and just spend even longer on screens in the afternoon!',
            ne: 'तर कक्षा १० सम्म फोन पूरै निषेध गर्‍यौँ भने किशोरकिशोरीले जिम्मेवार भएर फोन चलाउन कहिल्यै सिक्दैनन् — अनि दिउँसो घर गएर झन् धेरै स्क्रिनमा झुन्डिन्छन् नि!',
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Und was ist mit Schülerinnen aus ländlichen Orten, die mit dem Bus fahren? Wenn ein Bus ausfällt oder der Unterricht früher endet, müssen sie doch ihre Eltern erreichen können.',
            en: 'And what about students commuting by bus from rural villages? If a bus is cancelled or school ends early, they need to be able to reach their parents.',
            ne: 'अनि गाउँबाट बस चढेर आउने विद्यार्थीको कुरा के त? बस रद्द भयो वा कक्षा चाँडो सकियो भने आमाबाबुलाई खबर गर्नुपर्दैन र?',
          },
          {
            speaker: 'Prüfer (Herr Lindner)',
            gender: 'male',
            de: 'Wer soll denn ein striktes Verbot in jeder Pause kontrollieren, ohne dass Lehrkräfte zu einer Art Vollzeit-Handypolizei werden?',
            en: 'Who is actually supposed to police a strict ban during every single break without turning teachers into full-time phone police?',
            ne: 'शिक्षकहरूलाई पूरै समय फोनको प्रहरीजस्तो नबनाई हरेक ब्रेकमा कडा प्रतिबन्ध कसले अनुगमन गर्ने त?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt mit unserer Streitfrage starten. Ich spreche mich klar dafür aus, private Smartphones bis einschließlich Klasse zehn auf dem Schulgelände nicht zuzulassen. Schon das bloße Vibrieren in der Hosentasche reißt Kinder aus der Konzentration. Außerdem schützt eine handyfreie Schule wirksam vor heimlichen Fotos auf dem Pausenhof und bringt endlich wieder echte Gespräche und Bewegung in die Pausen zurück.',
            marks: [
              ['Ich spreche mich klar dafür aus, private Smartphones bis einschließlich Klasse zehn auf dem Schulgelände nicht zuzulassen', 'answer'],
              ['schützt eine handyfreie Schule wirksam vor heimlichen Fotos auf dem Pausenhof', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Den Schutz vor Cybermobbing nehme ich absolut ernst, das ist ein starkes Argument. Trotzdem bezweifle ich, dass ein pauschales Verbot das Problem wirklich löst. Wenn wir Geräte bis zur zehnten Klasse einfach wegsperren, lernen Jugendliche überhaupt keine digitale Selbstkontrolle – und sobald sie das Schultor verlassen, schauen sie nachmittags nur noch intensiver aufs Display.',
            marks: [
              ['Den Schutz vor Cybermobbing nehme ich absolut ernst, das ist ein starkes Argument', 'clue'],
              ['lernen Jugendliche überhaupt keine digitale Selbstkontrolle', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen wichtigen Punkt an – Medienkompetenz ist natürlich unverzichtbar. Allerdings funktioniert Medienerziehung nach meiner Erfahrung viel besser im gezielten Fachunterricht mit schuleigenen Tablets als nebenbei über private Messenger-Apps, die gezielt auf Dauerablenkung programmiert sind. Gerade sechs Stunden bildschirmfreie Ruhe am Vormittag entlasten viele Jugendliche enorm.',
            marks: [
              ['Da sprichst du einen wichtigen Punkt an', 'clue'],
              ['funktioniert Medienerziehung nach meiner Erfahrung viel besser im gezielten Fachunterricht mit schuleigenen Tablets', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Schuleigene Tablets für den Unterricht sind tatsächlich fairer als Privatgeräte. Trotzdem sehe ich noch ein ganz praktisches Problem im Alltag: Viele Kinder pendeln mit Bus und Bahn aus den Nachbarorten. Wenn nachmittags Stunden ausfallen oder ein Zug Verspätung hat, müssen Eltern und Jugendliche sich doch schnell abstimmen können.',
            marks: [
              ['Schuleigene Tablets für den Unterricht sind tatsächlich fairer', 'clue'],
              ['Viele Kinder pendeln mit Bus und Bahn aus den Nachbarorten', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das leuchtet mir absolut ein – auf dem Schulweg muss die Erreichbarkeit gesichert bleiben. Wie wäre folgender Kompromiss: Bis Klasse zehn bleiben private Smartphones ab Betreten des Schulhofs ausgeschaltet in der Tasche oder in abschließbaren Klassenfächern; während des Unterrichts laufen Notfälle über das Sekretariat. Direkt am Hauptausgang richten wir aber eine klar markierte Info-Zone ein, in der Pendler nach Schulschluss sofort Buszeiten prüfen und Eltern schreiben können, und parallel finden feste Medien-Workshops auf Schultablets statt.',
            marks: [
              ['Das leuchtet mir absolut ein', 'clue'],
              ['Wie wäre folgender Kompromiss', 'clue'],
              ['bleiben private Smartphones ab Betreten des Schulhofs ausgeschaltet in der Tasche oder in abschließbaren Klassenfächern', 'answer'],
              ['eine klar markierte Info-Zone ein, in der Pendler nach Schulschluss sofort Buszeiten prüfen und Eltern schreiben können, und parallel finden feste Medien-Workshops auf Schultablets statt', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Janek)',
            gender: 'male',
            de: 'Mit dieser Lösung bin ich voll und ganz einverstanden! So schützen wir Konzentration, Pausen und Privatsphäre, ohne die Erreichbarkeit von Pendlern zu gefährden oder auf echte Medienbildung zu verzichten. Halten wir diesen Mittelweg als gemeinsames Ergebnis fest.',
            marks: [
              ['Mit dieser Lösung bin ich voll und ganz einverstanden', 'clue'],
              ['Halten wir diesen Mittelweg als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Earn top B2 Interaction scores by directly acknowledging your partner’s objection (“Da sprichst du einen wichtigen Punkt an …”, “Das leuchtet mir absolut ein …”) before countering or building a balanced compromise together.',
          ne: 'साथीको आपत्तिलाई सीधै स्वीकार गरेर (“Da sprichst du einen wichtigen Punkt an …”, “Das leuchtet mir absolut ein …”) तर्क अघि बढाए र अन्त्यमा व्यावहारिक सम्झौता निकाले B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both sides', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Jot 2 strong reasons for your stance, 2 objections your partner may raise, and 1 realistic middle-ground rule during prep.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ व्यावहारिक बीचको नियम टिप्नुहोस्।',
          },
          {
            label: { en: '2. Keep turns lively', ne: '२. पालोमा सक्रिय संवाद गर्नुहोस्' },
            en: 'Aim for 30–40 seconds per turn: validate your partner’s concern first, then add your own counterpoint smoothly.',
            ne: 'हरेक पालो ३०–४० सेकेन्ड बोल्नुहोस्: पहिले साथीको कुरा बुझेको जनाएर अनि आफ्नो तर्क जोड्नुहोस्।',
          },
          {
            label: { en: '3. Seal the compromise', ne: '३. साझा निष्कर्षमा टुंग्याउनुहोस्' },
            en: 'Around minute 4, open the compromise with “Wie wäre folgender Kompromiss …” so both speakers finish in clear agreement.',
            ne: 'चौथो मिनेटतिर “Wie wäre folgender Kompromiss …” भनेर स्पष्ट साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_13
